import{$ as kA,C as jo,D as h0,E as m0,F as p0,G as wA,H as EA,I as bi,J as bA,K as BA,L as IA,M as g0,N as CA,O as SA,P as Bi,R as MA,W as QA,Y as RA,_ as v0,a as ve,aa as TA,b as bt,ba as DA,c as Nr,ca as zA,d as mA,ea as Qa,f as xo,fa as x0,ga as Ii,h as Go,ha as y0,i as lo,ia as _A,j as pn,ja as LA,ka as Ci,la as FA,ma as Si,n as yi,o as gn,p as pA,q as wi,r as gA,s as vA,t as hr,u as Sa,v as Ma,w as Hn,x as vt,y as yA,z as Pr}from"./chunk-P7ICHWCC.js";import{a as Ei,b as d0,c as xA}from"./chunk-ODVZUPLM.js";import{$ as jf,A as Co,Aa as Zf,Ab as Fn,B as Ba,Ba as Lt,Bb as AA,C as ir,Ca as hi,D as Ff,Da as mi,E as Hf,Ea as So,Eb as uA,F as Nf,Fa as Mo,G as Pf,Gb as dA,H as Gf,Ha as eA,I as Uf,Ia as pi,J as Wf,Ja as ur,Jb as A0,K as Of,Ka as Vt,Kb as hA,L as i0,La as tA,Lb as u0,M as qf,Ma as oA,Mb as Je,Na as Ca,Oa as nA,Pa as Ln,S as cr,T as lr,Ta as Po,U as uo,V as Vf,W as Kf,X as Yf,Xa as rA,Ya as aA,Z as ui,_ as c0,a as Lr,aa as St,ab as sA,b as Fr,ba as Le,bb as l0,c as Mf,ca as fr,cb as iA,d as Qf,db as cA,eb as gi,f as s0,fa as pt,fb as lA,g as lt,ga as Ar,h as Rf,ha as Jf,hb as vi,i as kf,ia as Xt,ib as Ut,j as Tf,ja as Y,jb as f0,k as Df,ka as ht,l as zf,la as $t,m as _f,ma as di,n as ys,na as nt,nb as dr,o as zn,pa as Ia,q as _n,qa as At,sa as ft,t as Gt,ta as Xf,ua as Ge,v as Ai,va as $f,w as co,wa as _e,x as Lf,xa as st,y as Hr,ya as Ce,yb as fA,z as Yo,zb as xi}from"./chunk-TTEOL5T4.js";import"./chunk-WOT6VMZA.js";function HA(e,t,n=!0){let o=e.geometry,i=o.attributes._flower_root,c=o.index;if(!i||!c)return null;let a=[],A=[],u=new Map,h=o.attributes.position,f=new Y;for(let y=0;y<c.count;y+=3){let B=c.getX(y),g=Math.floor(i.getX(B)/12)*128+Math.floor(i.getZ(B)/12),w=u.get(g);w||(w={box:new ht,indices:[],ordinal:[],far:[],starts:[]},u.set(g,w));let b=t?.get(B);if(b){for(let r=0;r<b.length;r+=3)A.push(y),w.starts.push(y);w.far.push(...b),a.push(...b)}w.ordinal.push(y);for(let r=y;r<y+3;r++){let v=c.getX(r);w.box.expandByPoint(f.fromBufferAttribute(h,v)),w.indices.push(v)}}if(u.size<2)return null;let s=a.length?Uint32Array.from(A):null;s&&o.setIndex(new Ge(new c.array.constructor(a),1));let l=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[y,B]of u){let g=new st;for(let[I,C]of Object.entries(o.attributes))g.setAttribute(I,C);let w=B.indices.length,b=new c.array.constructor(w+B.far.length);b.set(B.indices),b.set(B.far,w),g.setIndex(new Ge(b,1)),g.setDrawRange(0,w),g.boundingBox=B.box,g.boundingSphere=B.box.getBoundingSphere(new $t);let r=B.box.clone().applyMatrix4(e.matrixWorld).getSize(f);g.boundingSphere.radius=(r.length()*.5+.52)/l;let v=new Ce(g,e.material);v.name=e.name+"_field_"+y,v.position.copy(e.position),v.quaternion.copy(e.quaternion),v.scale.copy(e.scale),v.updateMatrix(),v.matrixAutoUpdate=!1,v.customDepthMaterial=e.customDepthMaterial,v.castShadow=e.castShadow,v.receiveShadow=e.receiveShadow,v.renderOrder=e.renderOrder,v.userData=e.userData,e.parent.add(v);let E=B.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:v,ordinal:Uint32Array.from(B.ordinal),offset:w,region:E,far:B.starts.length?Uint32Array.from(B.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(y,B){let g=0,w=y.length;for(;g<w;){let b=g+w>>>1;y[b]<B?g=b+1:w=b}return g*3}function p(y){let B=n?o.drawRange.count:1/0,g=y.position.distanceTo(d.center)>d.radius+21;e.visible=g,g&&s&&o.setDrawRange(0,x(s,B));for(let w of m){let{mesh:b,ordinal:r,offset:v,region:E,far:I}=w;if(g){w.small=!!I,b.visible=!1;continue}w.small=I&&E.distanceToPoint(y.position)>(n?w.small?10:13:w.small?15:19);let C=x(w.small?I:r,B);b.geometry.setDrawRange(w.small?v:0,C),b.visible=C!==0}}return{meshes:m.map(y=>y.mesh),update:p}}var ws=2*Math.PI,{sin:Jo,cos:Ra}=Math,Gr=e=>e-Math.floor(e),ka=e=>Math.min(1,Math.max(0,e));function c2(e){let t=atob(e),n=new Uint8Array(t.length);for(let c=0;c<t.length;c++)n[c]=t.charCodeAt(c);let o=new Float32Array(n.buffer),i=[];for(let c=0;c<o.length;c+=8)i.push({x:o[c],y:o[c+1],z:o[c+2],n:o[c+3],dx:o[c+4],h:o[c+5],dz:o[c+6],yellow:o[c+7]<0?void 0:o[c+7]>0});return i}async function NA(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,i=c2(n.userData.plants),c=new Y,a=e.matrixWorld.clone().invert(),A=i.length*86,u=new Float32Array(A*3),h=new Float32Array(A*3),f=new Uint16Array(A*2),s=new Uint16Array(A),l=new Uint8Array(A),m=new Uint8Array(A),d=new Uint8Array(A),x=new Uint32Array(i.length*3*80),p=0,y=0,B=0;function g(b,r,v){x[y++]=b,x[y++]=r,x[y++]=v}for(let b of i){let re=function(te,ye,Ae,ke,q,fe,be,De){let Qe=p++;return c.set(te,ye,Ae).applyMatrix4(a),u[Qe*3]=c.x,u[Qe*3+1]=c.y,u[Qe*3+2]=c.z,h[Qe*3]=r,h[Qe*3+1]=v,h[Qe*3+2]=E,f[2*Qe]=Math.round(65535*ka(fe)),f[2*Qe+1]=Math.round(65535*ka(be)),s[Qe]=Math.round(65535*ka(ke)),l[Qe]=q,d[Qe]=H,m[Qe]=Math.round(255*ka(De/1.5)),Qe},Z=function(te,ye,Ae,ke,q){let fe=re(te,ye,Ae,ke,0,0,q,.74);re(te,ye,Ae,ke,0,1,q,1.08),$>=0&&(g($,$+1,fe),g(fe,$+1,fe+1)),(q===0||q===.61||q===.95||q===1)&&oe.push(fe),$=fe},me=function(te,ye,Ae,ke,q,fe,be,De){let Qe=Ra(te),de=Jo(te),Be=ye*Qe-Ae*de,Re=ye*de+Ae*Qe,je=Be*ue+ke*le;return re(K+P*(T*je-M*Re),O+P*(ke*ue-Be*le),X+P*(M*je+T*Re),1,q,fe,be,De)};B&&!(B%32)&&await t(),B++;let{x:r,y:v,z:E}=b,I=Gr(Jo(21.92*r+43.17*E)*31415.926),C=Gr(I*23.47),Q=Gr(I*137.16),R=Gr(I*317.13)*ws,T=Ra(R),M=Jo(R),S=Jo(1.13*r+.62*E)*Jo(.84*E-.45*r),k=I<.1+.15*Math.max(0,S)?3:I>.96+.1*Math.min(0,S)?4:b.yellow??C>.5?2:1,_=k===4,L=k===2,F=k===3,D=b.n&&b.h/b.n>.13&&b.h/b.n<.65,N=(D?b.h/b.n:.32+.1*C)*(.96+.28*(Q-.42)+.068*S+(_?.19:L?-.04:F?-.08:0)),P=(.046+.018*C)*ka(N*3.8+.14)*(_?.66:F?.77:L?.87:1),H=Math.round(255*ka(N*2.45)),G=D?Math.min(.76,.57*N/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,U=D?b.dx*G/b.n:.07*T,W=D?b.dz*G/b.n:.07*M,V=(_?.07:.022)+.012*C,K=r+U+T*V,O=v+N,X=E+W+M*V,ee=p,ce=[],oe=[];o.set(ee,ce);let $=-1;for(let te of[0,.32,.61,.82]){let ye=te*te,Ae=te*(1.16-.16*te),ke=_?.028*ye:V*ye,q=r+U*Ae+T*ke,fe=v+te*N,be=E+W*Ae+M*ke;if(Z(q,fe,be,ye,te),te===0||te>.7)continue;let De=R+(te<.5?2.56:-.42)+Q*.8,Qe=Ra(De),de=Jo(De),Be=(te<.5?.096:.072)*(.71+.49*C),Re=(ot,rt,jt,Rt)=>re(q+(Qe*ot-de*rt)*Be,fe+jt*Be,be+(de*ot+Qe*rt)*Be,ye,6,.5+rt*1.98,ot,Rt),je=Re(0,0,0,.67),Pe=Re(.51,-.24,.37,.87),et=Re(.52,0,.31,1.18),tt=Re(.55,.22,.4,.74),ct=Re(1,0,.73+Q*.19,1.21);ce.push(je,Pe,ct,je,ct,tt),g(je,Pe,et),g(je,et,tt),g(Pe,ct,et),g(et,ct,tt)}_&&(Z(K-.073*T,O+.002,X-.073*M,.86,.91),Z(K-.046*T,O+.026,X-.046*M,.96,.95),Z(K-.022*T,O+.014,X-.022*M,.995,.98)),Z(K,O,X,1,1);for(let te=1;te<oe.length;te++){let ye=oe[te-1],Ae=oe[te];ce.push(ye,ye+1,Ae,Ae,ye+1,Ae+1)}let pe=_?1.85+.28*C:.108+.5*Gr(I*52.1),ue=Ra(pe),le=Jo(pe),he=me(0,0,0,-.145,7,.5,0,.68),ze=p;for(let te=0;te<5;te++)me(te*ws/5,.306,0,.066,7,te/4,1,.89+.19*Jo(te*3+R));for(let te=0;te<5;te++)g(he,ze+te,ze+(te+1)%5);let Fe=_||L||F?5:8,Te=_?1.25:L?.71:F?.28:.31+.12*Q,ie=me(0,0,0,0,k,.5,0,.73),ge=[];for(let te=0;te<Fe;te++){let ye=I*ws+ws*te/Fe,Ae=.91+.167*Gr(I*27+9.13*te),ke=(F?.335:_?.548:L?.5:.271)*Ae,q=Te*(.77+.47*Gr(te*4.31+17*I)),fe=.99+.161*Ra(ye+R-.45)+.103*Jo(te*71.3+I),be=(Pe,et,tt,ct)=>me(ye,Pe*Ae,et*ke,tt,k,.5+.5*et,Pe,ct*fe),De=be(.43,-.89,.39*q,.85),Qe=be(.45,.91,.42*q,.98),de=be(.748,-1,.8*q+.09,1.12),Be=be(.787,.98,.82*q+.073,.96),Re=be(.96,-.491,q+.032,1.18),je=be(1,.4,.906*q,1.02);if(ge.push(de,je),L||_){let Pe=be(.591,0,.34*q,.81);g(ie,De,Pe),g(ie,Pe,Qe),g(De,de,Pe),g(de,Re,Pe),g(Pe,Re,je),g(Pe,je,Be),g(Pe,Be,Qe)}else g(ie,De,Qe),g(De,de,Re),g(De,Re,Qe),g(Qe,Re,je),g(Qe,je,Be)}for(let te=0;te<ge.length;te++)ce.push(ie,ge[te],ge[(te+1)%ge.length]);let ae=me(0,0,0,0,5,.5,.5,.48),ne=me(0,0,0,_?.53:L?.302:.244,5,.5,.5,1.19),Ie=p,Me=_?5:L?6:8,Se=_?.107:L?.163:.193+.022*C,Ne=_?.344:L?.192:.122;for(let te=0;te<Me;te++){let ye=ws*te/Me;me(ye,Se,0,Ne+.025*(te%2),5,.5+.5*Ra(ye),.5+.5*Jo(ye),.89+.137*Jo(ye))}for(let te=0;te<Me;te++){let ye=Ie+te,Ae=Ie+(te+1)%Me;g(ne,ye,Ae),g(ae,Ae,ye)}}if(p>A||y>x.length)throw Error("Flower field exceeded its bounds");let w=(b,r,v,E=!1)=>n.setAttribute(b,new Ge(r.subarray(0,p*v),v,E));return w("position",u,3),w("_flower_root",h,3),w("uv",f,2,!0),w("_flower_flex",s,1,!0),w("flowerForm",l,1),w("flowerWind",d,1,!0),w("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ge(p<=65535?Uint16Array.from(x.subarray(0,y)):x.subarray(0,y),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var PA=`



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
`;var{cos:Mi,sin:Ta,abs:GA,PI:l2}=Math,Nn=-1.921;function UA(e,t,n){function A(f,s,l,m,d,x,p=.004){let y=ve(...f),B=ve(...s).sub(y),g=B.length();B.normalize();let w=(GA(B.y)>.92?ve(0,0,1):ve(0,1,0)).cross(B).normalize(),b=B.clone().cross(w),r=l/2,v=m/2,E=p,I=[[-r,-v+E],[-r+E,-v],[r-E,-v],[r,-v+E],[r,v-E],[r-E,v],[-r+E,v],[-r,v-E]],C=Ta(8*x)*.246,Q=Mi(7*x)*.726,R=(M,S)=>{let[k,_]=I[S%8],L=y.clone().addScaledVector(B,g*M).addScaledVector(w,k).addScaledVector(b,_),F=L.z<.798?.63:1,D=.53+.29*(1+_/v)+.18*GA(k)/r+.06*Mi(x);return t(L,d,F*D,g*(M-.5)+C,Q+.73*_+.64*k,-42,x)},T=e.mark().vertex;for(let M=0;M<8;M++)R(0,M),R(1,M);for(let M=0;M<8;M++){let S=T+M*2,k=T+(M+1)%8*2;e.face(S,k,S+1,k+1,!1),M>0&&M<7&&(e.face(T,k,S,void 0,!1),e.face(T+1,S+1,k+1,void 0,!1))}for(let M=0;M<16;M+=4){let S=T+M,k=T+(M+4)%16;e.farFace(S,k,S+1,k+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function u(f,s,l,m){e.grid(3,8,(d,x)=>{let p=bt*d,y=m*(1-.93*x*x*x),B=ve(f+y*Mi(p),s+y*Ta(p),l+m*(1.71*x-1.56*x*x)-.001);t(B,x===1?5650464:x>0?13215074:5390387,.95+.31*Ta(p))},!1)}let h=Nn;for(let f of[-1,1]){let s=h+f*.322;A([s,.239,.746],[s,.436,.746],.049,.093,6571570,2),A([s,.386,.738],[s,.386,1.062],.062,.034,7557691,5),A([s,.267,.77],[s,.379,.997],.041,.036,7557691,6),u(s,.252,.793,.007)}A([h-.482,.413,.888],[h+.482,.413,.888],.328,.028,7557691,4),A([h-.478,.504,.769],[h+.478,.504,.769],.031,.153,6571570,1);for(let f of[-1,1]){let s=h+f*.474;A([s,.497,.747],[s,.497,1.023],.036,.177,8476727,f+4),A([s,.59,.74],[s,.59,1.028],.058,.03,9727815,f+7)}A([h-.492,.459,1.038],[h+.492,.459,1.038],.038,.084,8476727,3),A([h-.492,.544,1.038],[h+.492,.544,1.038],.038,.084,8476727,6),A([h-.5,.421,1.042],[h+.5,.421,1.042],.049,.021,6767919,8),A([h-.512,.59,1.043],[h+.512,.59,1.043],.058,.03,9727815,7);for(let f of[-1,1])for(let s of[.461,.536])u(h+f*.466,s,1.057,.006);e.grid(5,21,(f,s)=>{let l=.562+.008*Ta(l2*s)+.004*Ta(27*f+4*s)+.003*Mi(28*s+f),m=ve(h+(f-.5)*.932,l,1.026-.247*s);t(m,n(4732704,6309936,s),.64+.18*Ta(13*f+6*s),2*f-1,s,-85,0)},[3,2])}var{cos:it,sin:Ue,abs:Qi,PI:ho}=Math,f2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],w0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],A2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Da(e,t,n,o){return i=>{let c=1-i;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*i).addScaledVector(n,3*c*i*i).addScaledVector(o,i*i*i)}}function WA(e,t=[]){let n=[],o=new At,i=new At,c=[{vertex:0,near:0,far:0}],a=(g,w,b)=>o.set(g).lerp(i.set(w),b),A=ve(0,0,0),u=0,h=0;function f(g,w,b=1,r=0,v=0,E=0,I=0){let C=e.point(A.set(g.x+u,g.y-h,g.z),w,b);return n.push(Math.round(127*r),Math.round(127*v),E,Math.round(125*Ue(I*19.3))),C}function s(g,w,b,r,v){let E,I,C;e.grid(r,4,(Q,R,T)=>{if(!T){E=g(R);let _=g(R+.001).sub(g(R-.001)).normalize();I=_.clone().cross(ve(1,0,.47)).normalize(),C=_.cross(I)}let M=bt*Q,S=w+(b-w)*R,k=E.clone().addScaledVector(I,S*it(M)).addScaledVector(C,S*Ue(M));f(k,a(4608817,9349972,R),.86+.26*it(M+.5),2*Q-1,R,0,v)},[1,r>7?4:3])}function l(g,w,b,r,v,E,I=!1){let C=it(w),Q=Ue(w),R=.59*Ue(E*7),T=Ue(E*3.4)>.26,M=I?T?5276754:9675598:T?7379288:10990417,S=I?4:b>.105?7:5,k=I?2:4;e.grid(S,k,(_,L)=>{let F=2*_-1,D=Qi(F),z=Ue(ho*(.005+.99*L)),N=.96+.046*Ue(L*27+E)+.043*Ue(L*35+F),P=I?1+.13*Ue(11*L+E)+.086*it(7*L):1,H=r*P*z**(I?.62:.86)*(.54+.97*L)*F*N,G=L*b,U=.218*b*Ue(E*4)*L*L,W=R+.53*Ue(E*6+.7)*L+.128*Ue(7*L+E),V=H*it(W)+U,K=v*L+b*(.26*Ue(L*ho*.97)-.095*L*L)+H*Ue(W)+r*z*(.163*D+.132*Ue(L*8+E)*F),O=g.clone().add(ve(C*G-Q*V,K,Q*G+C*V));O.z=Math.max(.818,O.z);let X=T?1129520:1327920,re=(.192+.73*L)*(.93+.15*Ue(E)),ee=.61+.28*L+.23*it(w),ce=(I?.98:1.06)*ee*(1-.22*F+.14*D+.09*Ue(L*7+E))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));f(O,a(X,M,re),ce,F,L,42,E)},[k,Math.ceil(S/2)])}function m(g,w,b){let[r,v,E,I,C,Q,R,T,M,S]=g,k=S>1,_=ve(Nn+r,v,E),L=ve(I,C,Q).normalize(),F=ve(0,1,0).cross(L).normalize(),D=L.clone().cross(F),z=O=>F.clone().multiplyScalar(it(O)).addScaledVector(D,Ue(O)),N=(O,X,re)=>_.clone().addScaledVector(L,R*X).addScaledVector(z(O),R*re),P=b*3.81,H=w.clone().lerp(_,.43).add(ve(.03*Ue(b),.024,-.019*it(b*4))),G=Da(w,H,N(0,-1.06,0),_);s(G,.0039,.0027,8,b);let U=Math.atan2(E-w.z,Nn+r-w.x);for(let O=0;O<(k?1:3);O++){let X=.229+O*.176+.026*Ue(b),re=.096+.021*it(b*7+O)-.017*O,ee=U+(O%2?1:-1)*(1.14+.45*it(b+O));l(G(X),ee,re,re*(.298-.022*O),.034-.005*O+.022*it(b*6+O),b+2.16*O)}for(let O=0;O<5;O++){let X=P+O*bt/5,re=z(X-ho/2);e.grid(4,2,(ee,ce)=>{let oe=2*ee-1,$=-.195+.255*ce+(k?.56*ce*ce:-.082*ce*ce),Z=.036+(k?.388:.516)*Ue(ce*1.78),pe=N(X,$,Z).addScaledVector(re,R*.15*oe*(.04+Ue(ce*ho)));f(pe,a(3167288,9083457,ce),ee===.5?1.14:.81,oe,ce,0,X)},!1)}let[W,V,K]=f2[T];for(let O=0;O<M;O++){let X=P+2.49*O,re=P+O*bt/M+.078*it(X*6),ee=z(re-ho/2),ce=z(re),oe=.973+.064*it(X*3),$=(k?.317:Ue(ho/M)*.99)*(.94+.14*Ue(X*7)),Z=S+.11*Ue(X*4)+.103*(O%2),pe=.129*it(X*5);e.grid(k?4:8,k?4:8,(ue,le)=>{let me=2*ue-1,he=Qi(me),ze=me*me,Fe=$*(.049+Ue(ho*(.009+.958*le))**.59)*(.61+.798*le),Te=le*le*le,ie=.045*(1-he)**3,ge=.021*it(me*6+X)+.011*Ue(me*14+X*4)-ie,ae=.038+oe*le+Te*(ge-.044*ze),ne=.012+le*(.14+Z*le)+Te*(pe+.063*Ue(me*6+X)-.19)+ze*Fe*(.33+.14*it(X))+.119*Fe*me*(Ue(X*8)+.61)+.011*le*Ue(9*me+X*3);k&&(ae=.032+.38*Ue(2.55*le),ne=.012+le*1.04-.079*Te*ze);let Ie=_.clone().addScaledVector(ce,R*ae).addScaledVector(ee,R*Fe*me).addScaledVector(L,R*ne),Me=le<.5?a(W,V,Math.min(1,2.3*le)):a(V,K,2*le-1),Se=(.86+.052*le+.081*it(re))*(.96+.129*me+.087*it(2*ho*me+X)*le-.172*he**4);f(Ie,Me,Se,me,le,85,X)},k?[2,2]:[4,3])}if(k){e.grid(3,8,(O,X)=>{let re=N(O*bt,.788+.279*X,.245*it(ho*.5*X));f(re,a(W,V,X),.69+.26*X)},[2,3]);return}e.grid(4,12,(O,X)=>{let re=O*bt,ee=N(re,.026+.172*Ue(ho*.5*X),.186*it(ho*.5*X));f(ee,a(9782044,T===0?16761134:16230950,X),.76+.42*X+.12*Ue(re),2*O-1,X,127,P)},[3,2]);for(let O=0;O<15;O++){let X=P+O*bt/15+.066*Ue(O*7),re=.029+.008*it(X*8),ee=N(X,.145+.044*Ue(X*7),.234+.035*it(X*7+P)),ce=N(X,.032,.14),oe=z(X-ho/2),$=ee.clone().addScaledVector(L,R*.034),Z=ee.clone().addScaledVector(L,-R*.034),pe=f(ce.clone().addScaledVector(oe,-R*.013),11883814),ue=f(ce.clone().addScaledVector(oe,R*.013),11883814),le=f(ee.clone().addScaledVector(oe,-R*.013),16766055),me=f(ee.clone().addScaledVector(oe,R*.013),16766055);e.face(pe,ue,le,me,!1);let he=f($,16772225,1.34),ze=f(Z,12938258),Fe=O%3===1?16759848:16765510;for(let Te=0;Te<4;Te++)f(ee.clone().addScaledVector(z(X+Te*ho/2),re*R),Fe,.98+.14*Ue(X+Te));for(let Te=0;Te<4;Te++){let ie=ze+1+Te,ge=ze+1+(Te+1)%4;e.face(ie,ge,he,void 0,!1),e.face(ge,ie,ze,void 0,!1)}}}function d(g,w,b){let[r,v,E]=w,I=Math.atan2(E,r),C=ve(g.x+r,v,g.z+E),Q=Da(g,g.clone().add(ve(.065*r,.104,.017)),C.clone().add(ve(-.36*r,.027,-.26*E)),C);s(Q,.004,.0021,5,b);for(let R=0;R<6;R++){let T=R*2.4+b,M=R>>1,S=.387+.227*M+.037*(R%2),k=.113+.023*it(T)-.009*M,_=.052-.011*M+.038*Ue(4*T),L=I+(R%2?1:-1)*(.765+.481*it(T)+.26*M)+.298*Ue(b);l(Q(S),L,k,k*(.287+.059*it(3*T)),_,T)}l(C,I+.132*Ue(b),.097+.028*Ue(b*8),.03,.016+.027*it(b),b)}function x(g){for(let{x:b,z:r,seed:v,shoots:E,heads:I,buds:C}of g){c.push(e.mark());let Q=ve(Nn+b,.541,r),R=Da(Q,ve(Q.x,.584,r+.011),ve(Q.x-.025*Ue(v),.617,r),ve(Q.x+.025*it(v),.655,r+.026));s(R,.0061,.0042,5,v);for(let T=0;T<E.length;T++){let M=v+T*.896,S=Q.clone().add(ve(.043*it(M*3),0,.048*Ue(M)));d(S,E[T],M)}for(let T=0;T<C.length;T++)m([...C[T],5,1.18],R(.46+T*.16),v+2.35+T);for(let T=0;T<I.length;T++)m(I[T],R(.52+.148*T),v+.91*T)}for(let b=0;b<8;b++){let r=b*2.48+(g===w0?.9:1.8),v=ve(Nn-.397+.112*b,.548,.969+.019*Ue(r)),E=v.clone().add(ve(.026*it(r),.097+.025*Ue(r*23),.051)),I=Da(v,v.clone().add(ve(0,.059,.01)),E.clone().add(ve(.021,0,-.03)),E);s(I,.0029,.0023,4,r);for(let C=0;C<5;C++){let Q=r+C*2.379;l(I(.641+.089*C),1.57+2.49*it(Q),.096+.022*Ue(Q),.032,.017+.013*it(Q*3),Q,!0)}}c.push(e.mark());let w=g===w0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,r,v,E]of w){let I=ve(Nn+b,.548,.951),C=ve(I.x+.332*v,.623,1.094),Q=Da(I,I.clone().add(ve(.014,.151,.061)),C.clone().add(ve(-.005,.046,0)),C),R=ve(I.x+v,r,1.104+.021*it(E)),T=Da(C,C.clone().add(ve(.017,.48*(r-.623),.021)),R.clone().add(ve(.035*Ue(E),.031,.013)),R);s(Q,.003,.0026,6,E),s(T,.0026,.0013,6,E);for(let S=0;S<3;S++){let k=E+2.4*S;l(Q(.31+.189*S),1.57+Ue(k),.094+.019*Ue(k),.033,.006+.026*it(k),k)}let M=Math.ceil((.66-r)*29);for(let S=0;S<=M;S++){let k=S/M,_=T(k),L=E+3.71*S,F=(.054+.014*it(L))*(1-.32*k),D=S===M?.21*Ue(L):(S%2?1:-1)*(.794+.35*Ue(L)),z=-.143+.63*it(L*3);e.grid(5,4,(N,P)=>{let H=2*N-1,G=H*.413*F*Ue(ho*(.005+.99*P))**.66*(1.36-.767*P),U=F*P-.29*Qi(G),W=ve(_.x+Ue(D)*U+it(D)*G,_.y-it(D)*U+Ue(D)*G,_.z+.28*F*Ue(ho*P)+.24*Qi(G)+z*G+.25*U),K=S>=M-2?10795347:it(L)>.49?7442767:6133577;f(W,a(1654311,K,.36+.63*P),.834-.197*H+.127*Ue(L*7),H,P,42,L)},[4,3])}}UA(e,f,a)}x(w0),u=5.838-Nn,h=.043,x(A2);let p=e.finish("Kitchen wildflowers"),y=p.geometry,B=new Int8Array(4*y.attributes.position.count);B.set(n,c[1].vertex*4);for(let g=0;g<t.length;g+=5)B.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*Ue(t[g+4]*19.3))],t[g]*4);return y.setAttribute("floret",new $f(B,4,!0)),u2(p,c,e.mark()),p}function u2(e,t,n){let o=e.geometry,i=o.attributes.position,c=ve(0,0,0),a=new nt,A=new So;for(let w=0;w<t.length;w++){let b=t[w],r=(t[w+1]??n).vertex;b.box=new ht;for(let v=b.vertex;v<r;v++)b.box.expandByPoint(c.fromBufferAttribute(i,v));b.box.expandByScalar(.195)}let u=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(u=o.index,o.setIndex(w.far))},e.onAfterShadow=()=>{u&&o.setIndex(u),u=null};let{near:h,far:f}=e.userData.lod,s=t[1].near-t[1].far,l=new Ge(new h.array.constructor(f.count+s),1);l.array.set(h.array.subarray(0,t[1].near)),l.array.set(f.array.subarray(t[1].far),t[1].near);for(let w of[...t,n])w.mixed=w.far?w.far+s:0;let m=ve(Nn,.705,.924),d=ve(5.838,.662,.924),x=ve(0,0,0),p=!1,y=!1,B=ve(4.666,1.216,-8.097),g=(w,b)=>c.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(x)>b*b;e.onBeforeRender=(w,b,r)=>{if(o.drawRange.start||o.drawRange.count!==1/0||r.isArrayCamera||o.index!==h&&o.index!==f)return;let v=o.index===h?"near":"far";x.setFromMatrixPosition(r.matrixWorld),v==="near"&&g(m,6)&&g(d,6)&&(v=g(B,6)?"far":"mixed",o.setIndex(v==="far"?f:l),y=!0),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),A.setFromProjectionMatrix(a);let E=0,I=t.length;for(;E<I&&!A.intersectsBox(t[E].box);)E++;for(;I>E+1&&!A.intersectsBox(t[I-1].box);)I--;if(!E&&I===t.length)return;let C=(t[E]??n)[v];o.setDrawRange(C,(t[I]??n)[v]-C),p=!0},e.onAfterRender=()=>{y&&o.setIndex(h),y=!1,p&&o.setDrawRange(0,1/0),p=!1}}function OA(e){e.uniforms.uGardenBrush=lo(),e.uniforms.uTimber=xo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=pn+Go+`varying vec4 vFloret;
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
    }`)}var{sin:He,cos:Mt,pow:qA,PI:Ur}=Math,Es={x:1.466,y:2.511,z:-8.026,pitch:.36};function KA([e,,t],n,o=null){let i=Nr({lod:!0}),c=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([u,h,f,s,l,m],d)=>{function x(g){let w=.135+h*g,b=l*(He(5*g)*g+.24*He(10*g));return ve(e+.156*(1-g)**5+w*Mt(u)-b*He(u),0,t+w*He(u)+b*Mt(u))}function p(g,w,b,r,v){i.grid(v?12:25,v?10:22,(E,I)=>{let C=2*E-1,Q=g(I),R=He(15*I+d*13)*He(Ur*I),T=He(12*E+.6*He(5*I+d)+d)*(1-C*C),M=C*b*(1.12-I*.8)*(1+.07*R);Q.x-=M*He(w),Q.z+=M*Mt(w);let S=qA(1-I,v?1.7:5.2),k=qA(Math.max(0,1-C*C),.92),_=r*(.8*S+.17*(1-I))+.04*R,L=k*(_+.098)*(1+.055*T)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let F=L<.084+.035*T+.041*R&&I>.29,D=.94+.084*T+.055*He(49*E+d+3*I)+.083*R,z=o?F?14014367:16775662:F?9602121:8807239;i.point(Q,z,D*(.72+.32*k+.043*C)),c.push(.02+.067*d+E*b*.59+.009*He(7*I+d),.05+.89*I-.017*T)})}p(x,u,s,f,!1);let y=x(.3+.047*He(17*d)),B=u+m;d%2===0&&p(g=>y.clone().add(ve(Mt(B)*1.29*g+l*He(7*g)*g,0,He(B)*1.29*g+.08*He(5*g))),B,.178,.287,!0)});let A=i.finish("Exposed tree roots");return o&&(A.geometry.setAttribute("uv",new _e(c,2)),A.material.map=o),A}var d2=[.12,.42,.68,.88,.99,1,.86,.4],h2=[.1,.42,.74,.93,.97,.78,.46,.02];function YA(e,t,n,o,i,c,a,A,u,h=!1){let f=h?d2:h2,s=f.length-1;e.grid(s,4,(l,m,d,x)=>{let p=2*l-1,y=Math.abs(p),B=h?0:.05*He(m*23+u)+.04*He(m*37+p*2),g=f[x]*(1+B*y),w=m*m*m,b=h?m+w*(.05*y-.075*(1-y)**2+.02*He(p*7+u)):m-.03*y*m,r=h?(.52*p*p*g+m*m)*.64+w*(.1*He(p*4+u)-.16*y*y)+.06*He(u*3)*p:(.3*y*g+m*m)*.64+.1*y*He(m*15+u+p*2)*g,v=n.clone().addScaledVector(o,b).addScaledVector(i,p*g).addScaledVector(c,r);t(e.point(v,E0(a,A,m),(h?.98+.05*p:1.04-.09*p-.05*y)*(.78+.3*m)),p,m,h?85:42,u)},[4,h?5:4])}var m2=new At,p2=new At,E0=(e,t,n)=>m2.set(e).lerp(p2.set(t),Math.min(1,n*1.55)),VA=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function g2(e,t,n,o,i,c,a,A,u,h){e.grid(VA.length-1,2,(f,s,l,m)=>{let[d,x]=VA[m],p=2*f-1,y=l===1?Math.max(0,d):d,B=.2*He(Ur*Math.max(0,d))-.17*d*d,g=n.clone().addScaledVector(i,a*y).addScaledVector(o,a*x*p).addScaledVector(c,a*(B-.24*x*Math.abs(p)));t(e.point(g,E0(A,u,.18+.62*x*Math.abs(p)+.3*Math.max(0,d)),(l===1?1.26:.88+.14*p)*(.86+.12*Mt(h*5))),p,Math.max(0,d),42,h)},[2,3])}function v2(e,t,n,o,i,c,a,A=5){let u=o.clone().normalize(),h=ve(0,1,0).cross(u).normalize(),f=u.clone().cross(h);for(let l=0;l<A;l++){let m=bt*l/A+a,d=i*(A===5?.54:.31),x=h.clone().multiplyScalar(Mt(m)).addScaledVector(f,He(m)).multiplyScalar(i*(1+.13*He(l*13+a))),p=f.clone().multiplyScalar(Mt(m)*d).addScaledVector(h,-He(m)*d);YA(e,t,n,x,p,u.clone().multiplyScalar(i*(.39+.26*Mt(5*l+a))),...c,a+l*2.4,!0)}let s=(l,m,d)=>n.clone().addScaledVector(u,i*m).addScaledVector(h,i*d*Mt(l)).addScaledVector(f,i*d*He(l));e.grid(3,8,(l,m)=>{let d=l*bt;t(e.point(s(d,.02+.17*He(Ur*.5*m),.19*Mt(Ur*.5*m)),E0(10115614,15905340,m),.78+.36*m+.1*He(d)),2*l-1,m,127,a)},[2,3]);for(let l=0;l<11;l++){let m=l*bt/11+a,d=.17+.05*He(l*7),x=.27+.04*Mt(l*5+a),p=e.point(s(m,d-.03,x-.045),14257954,.9),y=e.point(s(m-.13,d+.02,x),16764764,1),B=e.point(s(m+.13,d+.02,x),15773754,1),g=e.point(s(m,d+.05,x+.045),16770442,1.1);e.face(p,y,B,g,!1)}}function jA(){let e=Nr({lod:!0}),t=[],n=(c,a,A,u,h)=>t.push(c,a,A,u,h),o=[14268539,16773589],i=[12546915,15314325];for(let[c,a,A,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=ve(c,1.137,-8.051+.034*He(u));for(let s=0;s<18;s++){let l=u+s*2.4,m=.095+.07*(.5+.5*He(s*4+u)),d=ve(m*He(l)+A*.5,a*(.48+.48*Mt(s*3.7))+.055,m*Mt(l)-.042),x=f.clone().addScaledVector(d,.31);e.tube(f,x,.0038,.0024,6844732,4,!1);let p=.029+.012*(.5+.5*He(s*2.3+u));YA(e,n,x,d,ve(p*Mt(l),.012*He(s),-p*He(l)),ve(.002,-.105,-.029),s%3?4807993:4875079,s%3?9281112:9218677,l)}for(let s of h){let l=f.clone().add(ve(A*.36+.055*Mt(s),.141,-.06+.033*He(s))),m=l.clone().add(ve(.073*He(s)+A,a+.053*Mt(4*s),-.084+.063*Mt(s)));e.tube(f,l,.004,.003,7963731,5,!1),e.tube(l,m,.003,.002,9543773,5,!1),mA(e,l,s,.017,.054,.083,5598023,10200425,.019);let d=u===3||u===5||u===7||u===15;v2(e,n,m,ve(.72*He(s),.61+.44*He(3*s),-.87),.037+.011*Mt(7*s),d?i:o,s,d?5:8)}}for(let[c,a,A,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=s=>ve(c+A*s+.024*He(s*6+c*4),1.205+.035*He(Ur*Math.min(1,s*5))-a*s,-8.185-.095*Math.min(1,s*5)-.012*He(s*7+c*9)),f=h(0);for(let s=1;s<=u;s++){let l=s/u,m=h(l),d=s*2.4+c*31,x=s%2?1:-1;e.tube(f,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let p=(.066-.026*l)*(1+.16*He(d)),y=x*(.62+.34*He(d*1.7))*(1-.45*(s===u)),B=ve(Mt(y),-He(y),.16*He(d*2.3)).normalize(),g=ve(.25*x*Mt(d),.34+.16*He(d*3),-1).normalize(),w=g.clone().cross(B).normalize();w.y>0&&w.negate();let b=m.clone().addScaledVector(B,x*(.026-.012*l)).add(ve(0,.006,-.012-.006*He(d)));g2(e,n,b,B,w,g,p,l>.8?6586943:s%2?2902581:4088640,l>.8?11846760:s%2?6061385:9415004,d),f=m}}return WA(e,t)}function JA(){let e=Nr({lod:!0}),t=5260085,n=8743241;function o(f,s,l,m,d,x,p,y=0){let B=[];for(let w of[-1,1])for(let b of[-1,1])for(let r of[-1,1]){let v=b*d*.5,E=r*x*.5;B.push(ve(f+w*m*.5,s+v*Mt(y)-E*He(y),l+E*Mt(y)+v*He(y)))}function g(w,b,r,v,E){let I=e.point(B[w],p,E),C=e.point(B[b],p,E);e.face(I,C,e.point(B[r],p,E),e.point(B[v],p,E))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let i=[8685940,8292471,8555900,7898229,8884603];for(let f of[4.6655,-1.6345])for(let s of[-1,1]){let l=f+s*.857,m=2.815+.011*He(6*l);for(let d=0;d<5;d++){let x=d*13+l,p=l+(d-2)*.099,y=m+.009*Mt(x*4),B=1.277+.012*He(x*7);o(p,y+B*.5,-7.854,.097,B,.061,i[(d+(s===1?2:0))%5]);for(let g=0;g<7;g++){let w=p+.043*He(7*g+x),b=y+(g%2?1.276:0),r=(g%2?-1:1)*(.062+.057*He(3*g+x)),v=-7.8856,E=e.point(ve(w-.008,b,v),11442037),I=e.point(ve(w+.006,b,v),11836280);e.face(E,I,e.point(ve(w+.003,b+r,v),9011560))}}for(let d of[.19,1.071]){let x=m+d;o(l,x,-7.901,.5,.079,.039,7633766),o(l,x+.038,-7.926,.5,.009,.009,10921346),o(l-s*.117,x,-7.926,.31,.028,.011,t),e.tube(ve(l-s*.267,x-.038,-7.92),ve(l-s*.267,x+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(l-s*p,x,-7.935,.01,.01,.005,10059869,0,4)}}let c=Es.x;for(let f of[-1,1]){let s=c+.643*f;o(s,2.33,-7.837,.063,.394,.081,6902584),o(s,2.449,-8.046,.058,.062,.47,8020550,-Es.pitch),o(s,2.321,-8.036,.064,.063,.428,n,.56)}for(let f=0;f<10;f++){let s=c+(f-4.5)*.165,l=.011*Mt(f*1.35)-.016*He(f*Ur/9);o(s,Es.y+l*.4,Es.z,.163,.044,.598+.016*He(f*3),[8744275,9599835,9008734][f%3],-Es.pitch)}o(c,2.373,-8.289,1.683,.079,.054,7757896),o(c,2.417,-8.302,1.695,.019,.058,10127725);let a=2.377,A=-8.098,u={x:a,z:A,plate:e.mark().vertex};o(a,2.027,-7.824,.105,.239,.064,t),u.arm=e.mark().vertex,o(a,2.082,-7.962,.032,.034,.341,t),e.tube(ve(a,2.08,A),ve(a,1.961,A),.012,.012,t),u.hood=e.mark().vertex,e.tube(ve(a,1.89,A),ve(a,1.993,A),.167,.029,6969410,8),u.glass=e.mark().vertex,e.tube(ve(a,1.626,A),ve(a,1.895,A),.096,.126,14797206,8),u.cage=e.mark().vertex;for(let f=0;f<8;f++){let s=f*Ur/4;e.tube(ve(a+.096*Mt(s),1.627,A+.096*He(s)),ve(a+.126*Mt(s),1.89,A+.126*He(s)),.009,.009,t,5)}u.foot=e.mark().vertex,e.tube(ve(a,1.581,A),ve(a,1.645,A),.048,.119,t,8),u.end=e.mark().vertex;let h=e.finish("Weathered shutters, rain board and lantern");return h.material.userData.lantern=u,h}var Ri=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],XA=[3.215,3.375],x2=.112;var vn=e=>e.toFixed(4),$A=({foot:e,lean:t})=>`vec2(${vn(e[0])}, ${vn(e[2])}) + vec2(${vn(t[0])}, ${vn(t[1])}) * (p.y - ${vn(e[1])})`,ZA=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${$A(Ri[1])} : ${$A(Ri[0])}); float r = length(d), up = p.y - (second > .5 ? ${vn(Ri[1].ground)} : ${vn(Ri[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${vn(x2)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${vn(XA[0])}, p.y) * step(p.y, ${vn(XA[1])}) * smoothstep(.081, .085, r);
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
`;var ki=1e-4,mr=48;function e1(e,t){let n=new Int16Array(e*4);for(let o=0;o<e;o++)n[o*4+3]=1;return t.forEach(({ids:o,at:i},c)=>{let a=o.map(i),A=0,u=0;for(let[B,g]of a)A=Math.max(A,B),u=Math.max(u,g);let h=new Float32Array(mr).fill(-1),f=new Float32Array(mr).fill(9),s=new Float32Array(mr).fill(-9),l=(B,g)=>Math.min(mr-1,Math.max(0,Math.floor(B/g*mr)));for(let[B,g]of a){let w=l(B,A),b=l(g,u);h[w]=Math.max(h[w],g),f[b]=Math.min(f[b],B),s[b]=Math.max(s[b],B)}let m=B=>B.map((g,w)=>{let b=[B[w-1],g,B[w+1]].filter(r=>r!==void 0&&Math.abs(r-g)<.03);return b.reduce((r,v)=>r+v,0)/b.length}),d=m(h),x=m(f),p=m(s),y=(B,g,w)=>{let b=Math.min(mr-1,Math.max(0,g/w*mr-.5)),r=Math.floor(b),v=Math.min(mr-1,r+1);return Math.abs(B[r]-B[v])>.05?B[l(g,w)]:B[r]+(B[v]-B[r])*(b-r)};a.forEach(([B,g],w)=>{let b=Math.max(0,Math.min(y(d,B,A)-g,B-y(x,g,u),y(p,g,u)-B)),r=o[w]*4;n[r]=B/ki,n[r+1]=g/ki,n[r+2]=b/ki,n[r+3]=c+2})}),n}var y2=`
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
`;function t1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,i)=>{t?.call(e,o,i),o.uniforms.uTimber=xo(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${ki}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+y2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Wr,cos:za,PI:r1,min:Or,max:qr,abs:_a,hypot:b0,asin:w2,floor:E2}=Math,B0=r1*2,La=(e,t,n)=>{let o=Or(1,qr(0,(n-e)/(t-e)));return o*o*(3-2*o)},Zt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},b2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ti=e=>{let t=Or(21.9999,qr(0,(e+2.75)/.25)),n=E2(t),o=t-n,i=h=>b2[Or(22,qr(0,h))],[c,a,A,u]=[i(n-1),i(n),i(n+1),i(n+2)];return a+.5*o*(A-c+o*(2*c-5*a+4*A-u+o*(3*(a-A)+u-c)))},pr=[[.6,.57,.49],[.68,.62,.52]],I0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...pr],[-1.256,-.09,.02,...pr],[-.844,.06,-.04,...pr],[-.378,-.03,.03,...pr],[-.187,.08,.02,...pr],[.529,-.05,-.04,...pr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...pr],[2.023,.02,-.05,...pr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Pn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},B2=(e,t,n)=>{let o=e-Zt.mid[0],i=n-Zt.mid[1],c=o*Zt.along[0]+i*Zt.along[1];return[c,o*Zt.across[0]+i*Zt.across[1]-Zt.off,t-Ti(c)]},Di=(e,t,n)=>[Zt.mid[0]+e*Zt.along[0]+(t+Zt.off)*Zt.across[0],n+Ti(e),Zt.mid[1]+e*Zt.along[1]+(t+Zt.off)*Zt.across[1]];function a1(e,t){let n=e.attributes.position,o=n.count,i=new Uint8Array(o),c=new Uint8Array(o*4).fill(255),a=[];for(let A=0;A<o;A++){let[u,h,f]=B2(n.getX(A),n.getY(A),n.getZ(A));if(_a(u)>2.6||f<-.2||f>.075||_a(h)>.11)continue;let s=I0[0];for(let g of I0)_a(g[0]-u)<_a(s[0]-u)&&(s=g);let l=_a(u-s[0]),m=t(A),d=u>2.262||u<-2.475,x=(!m||d)&&b0(h,f)<(d?.024:.0175),p=!m&&l<.034&&f>.004;if(x||p){i[A]=1;let g=Or(1,.0028/qr(1e-4,b0(h,f))),w=l<(d?.3:.17)?s[0]+Math.sign(u-s[0])*Or(l,.016):u;n.setXYZ(A,...Di(w,h*g,f*g))}else{let g=(1-La(.013,.062,l))*(1-La(-.08,-.165,f));if(g>0){let w=qr(-Pn.nip,Or(Pn.nip,h*.16));n.setXYZ(A,...Di(u,h+(w-h)*g,f))}}!m&&l<(_a(u)>2.45?.07:.3)&&a.push(A);let y=qr((1-La(.03,.046,l))*(1-La(-.078,-.112,f)),i[A]?1:1-La(.018,.03,b0(h,f)));if(y<=0||l>.3)continue;let B=s[h>0?3:4];for(let g=0;g<3;g++)c[A*4+g]=255*Math.sqrt(B[g]);c[A*4+3]=255*(1-y)}return e.setAttribute("aDye",new Ge(c,4,!0)),n.needsUpdate=!0,{strays:a,gone:i,thin:A=>{let u=A.array,h=[];for(let f=0;f<u.length;f+=3)i[u[f]]&&i[u[f+1]]&&i[u[f+2]]||h.push(u[f],u[f+1],u[f+2]);return new Ge(new u.constructor(h),1)}}}var o1=0,n1=1,I2=2,C2=3;function S2(){let e=yi(),t=Pn.r,n=a=>{let A=a?14:6;I0.forEach(([f,s,l],m)=>{e.id=m;let d=1+.05*Wr(m*5.1),x=za(s),p=Wr(s),y=za(l),B=Wr(l);e.shift=([b,r,v])=>{let E=b*x-v*p,I=b*p+v*x;return Di(f+E,r*y-I*B,r*B+I*y+Ti(f)-Ti(f+E))};let g=Pn.head*d,w=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[Pn.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[Pn.crotch,t]];e.net(w.length-1,A,(b,r,v,E)=>{let[I,C]=w[E],Q=b*B0;e.put([C*za(Q),C*Wr(Q),I],b,I,o1)}),a&&e.net(3,A,(b,r,v,E)=>{let I=b*B0,C=t+[2e-4,.001,.001,2e-4][E];e.put([C*za(I),C*Wr(I),[.0108,.011,.0182,.0184][E]],b,E/3,I2)});for(let b of[-1,1]){let r=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],v=(E,I)=>{let C=Pn.crotch+(Pn.foot*d-Pn.crotch)*E,Q=t*(1-.1*E)*(E>.9?Math.sqrt(qr(.1,1-((E-.9)/.108)**2)):1),R=.004+.003*La(.55,1,E),T=w2(Or(.94,.003/Q)),M=T+(r1-2*T)*I;return[Q*za(M),b*(R+Q*Wr(M)-.003),C]};e.net(r.length-1,a?10:4,(E,I,C,Q)=>e.put(v(r[Q],E),.5+b*(.05+.4*E),v(r[Q],E)[2],o1)),e.net(r.length-1,1,(E,I,C,Q)=>e.put(v(r[Q],E),E,v(r[Q],E)[2],n1)),a&&e.net(1,10,(E,I)=>{let C=v(1,E),Q=v(1,.5);e.put(I?[0,(C[1]+Q[1])/2,C[2]-8e-4]:C,E,I,n1)})}}),e.shift=f=>f,e.id=20;let u=a?150:40,h=a?9:4;e.net(u,h,(f,s)=>{let l=Zt.end*(2*s-1),m=f*B0;e.put(Di(l,Zt.r*za(m),Zt.r*Wr(m)),f,l,C2)})};n(!0);let o=e.index.length;n(!1);let i=e.mesh("","",null,"","").geometry,c=i.index.array;return{geometry:i,near:new Ge(c.slice(0,o),1),far:new Ge(c.slice(o),1)}}var M2=`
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
`;function s1(e){let{geometry:t,near:n,far:o}=S2(),i=new ft({side:lt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),i.name="line-pegs",e(i);let c=i.onBeforeCompile,a=i.customProgramCacheKey.bind(i);i.onBeforeCompile=(u,h)=>{c.call(i,u,h),u.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),u.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+M2+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},i.customProgramCacheKey=()=>a()+"|line-pegs";let A=new Ce(t,i);return A.name="The line and its pegs",A.castShadow=!0,A.receiveShadow=!1,A.userData.keepPainted=!0,A.userData.lod={near:n,far:o,on:"near"},A}var zi=.5,gr=8;function Q2(e,t,n){let[o,i,c]=t,a=Array.from({length:Math.ceil((n-i)/zi)},()=>[]);for(let s=0;s<e.count;s++){let l=e.getY(s);if(l<=i||l>=n)continue;let m=e.getX(s),d=e.getZ(s);Math.hypot(m-o,d-c)<4&&a[Math.floor((l-i)/zi)]?.push(m,d)}let A=[],u=o,h=c,f=1;return a.forEach((s,l)=>{for(let m=0;m<4;m++){let d=[];for(let y=0;y<s.length;y+=2)Math.hypot(s[y]-u,s[y+1]-h)<f*1.45+.08&&d.push(s[y],s[y+1]);if(d.length<16)return;let x=y=>{let B=d.filter((g,w)=>w%2===y).sort((g,w)=>g-w);return(B[Math.floor(B.length*.03)]+B[Math.floor(B.length*.97)])/2};u=x(0),h=x(1);let p=[];for(let y=0;y<d.length;y+=2)p.push(Math.hypot(d[y]-u,d[y+1]-h));f=p.sort((y,B)=>y-B)[p.length>>1]}A.push([u,i+(l+.5)*zi,h,f])}),A}function i1(e,t,n){let o=Q2(e,t,n);if(o.length<4)return null;let[i,c]=[o[0],o[o.length-1]];o.unshift([i[0],i[1]-1,i[2],i[3]*1.15]),o.push([c[0],c[1]+zi,c[2],c[3]*.8]);let a=[],A=[];return o.forEach(([u,h,f,s],l)=>{for(let m=0;m<gr;m++){let d=m/gr*Math.PI*2;if(a.push(u+s*Math.cos(d),h,f+s*Math.sin(d)),!l)continue;let x=(l-1)*gr+m,p=(l-1)*gr+(m+1)%gr;A.push(x,x+gr,p,p,x+gr,p+gr)}}),l1("Trunk shade",a,A)}function c1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],i=new Set;for(let{patch:h,binding:f}of e){let{nx:s,ny:l}=h,m=n.length/3,d=new Set;for(let{id:x,keys:p,blend:y}of f)i.add(x),y>.3&&d.add(p[0]);n.push(...h.rest);for(let x=0;x<l-1;x++)for(let p=0;p<s-1;p++){let y=x*s+p;d.has(y)&&o.push(m+y,m+y+s,m+y+1,m+y+1,m+y+s,m+y+s+1)}}let c=t.length/3,a=[[],[]],A=1/0,u=-1/0;for(let h=0;h<c;h++)A=Math.min(A,t[h*3]),u=Math.max(u,t[h*3]);for(let h=0;h<c;h++){let f=t[h*3];!i.has(h)&&(f-A<.16||u-f<.16)&&a[f-A<.16?0:1].push(h)}for(let h of a){if(h.length<8)continue;let f=B=>{let g=h.map(w=>t[w*3+B]).sort((w,b)=>w-b);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[s,l]=f(0),[,,m,d]=f(1),[x,p]=f(2),y=n.length/3;for(let B of[m,d])n.push(s,B,x,l,B,x,l,B,p,s,B,p);for(let B=0;B<4;B++){let g=(B+1)%4;o.push(y+B,y+B+4,y+g,y+g,y+B+4,y+g+4)}o.push(y+4,y+7,y+5,y+5,y+7,y+6)}return l1("Laundry shade",n,o)}function l1(e,t,n){let o=new st;o.setAttribute("position",new _e(t,3)),o.setIndex(n);let i=new Ce(o,new ft({colorWrite:!1,depthWrite:!1,side:lt}));return i.name=e,i.castShadow=!0,i.userData.shadowStatic=!0,i}function f1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var A1=`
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
`;var Ro={};Ro.supported=!0;Ro.ready=Promise.resolve();function Qo(e){if(!e)throw new Error("Assertion failed")}function _i(e){return(e&1)!==0?~(e>>>1):e>>>1}Ro.decodeVertexBuffer=(e,t,n,o,i)=>{Qo(o[0]===160||o[0]===161);let c=o[0]&15,a=Math.min(8192/n&-16,256),A=new Uint8Array(a*n),u=c===0?n:n+n/4,h=o.length-u,f=o.slice(h,h+n),s=c===0?null:o.slice(h+n,h+u),l=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=a){let p=Math.min(t-x,a),y=(p+15&-16)>>>4,B=(y+3&-4)>>>2,g=l;l+=c===0?0:n/4,A.fill(0);for(let w=0;w<n;w++){let b=w*p,r=c===0?0:o[g+(w>>>2)]>>>((w&3)<<1)&3;if(r===2)continue;if(r===3){A.set(o.subarray(l,l+p),b),l+=p;continue}let v=l;l+=B;for(let E=0;E<y;E++){let I=o[v+(E>>>2)]>>>((E&3)<<1)&3,C=m[c===0?0:r+1][I],Q=b+(E<<4);if(C!==0)if(C===1){let R=l;l+=2;for(let T=0;T<16;T++){let M=T&7,S=o[R+(T>>>3)]>>>M&1;S===1&&(S=o[l++]),A[Q+T]=S}}else if(C===2){let R=l;l+=4;for(let T=0;T<16;T++){let M=6-((T&3)<<1),S=o[R+(T>>>2)]>>>M&3;S===3&&(S=o[l++]),A[Q+T]=S}}else if(C===4){let R=l;l+=8;for(let T=0;T<16;T++){let M=4-((T&1)<<2),S=o[R+(T>>>1)]>>>M&15;S===15&&(S=o[l++]),A[Q+T]=S}}else A.set(o.subarray(l,l+16),Q),l+=16}}for(let w=0;w<p;w++){let b=x+w;for(let r=0;r<n;r+=4){let v=c===0?0:s[r>>>2]&3;if(Qo(v!==3),v===0)for(let E=r;E<r+4;E++){let I=_i(A[E*p+w]),C=f[E]+I&255,Q=b*n+E;e[Q]=f[E]=C}else if(v===1)for(let E=r;E<r+4;E+=2){let I=_i(A[E*p+w]+(A[(E+1)*p+w]<<8)),C=f[E]+(f[E+1]<<8);C=C+I&65535;let Q=b*n+E;e[Q]=f[E]=C&255,e[Q+1]=f[E+1]=C>>>8}else if(v===2){let E=r,I=A[E*p+w]+(A[(E+1)*p+w]<<8)+(A[(E+2)*p+w]<<16)+(A[(E+3)*p+w]<<24),C=f[E]+(f[E+1]<<8)+(f[E+2]<<16)+(f[E+3]<<24),Q=s[r>>>2]>>>4;C=C^(I>>>Q|I<<32-Q);let R=b*n+E;e[R]=f[E]=C&255,e[R+1]=f[E+1]=C>>>8&255,e[R+2]=f[E+2]=C>>>16&255,e[R+3]=f[E+3]=C>>>24}}}}let d=Math.max(u,c===0?32:24);if(Qo(l==o.length-d),i==="OCTAHEDRAL"){Qo(n===4||n===8);let x=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let y=0;y<4*t;y+=4){let B=x[y+0],g=x[y+1],w=x[y+2];B/=w,g/=w;let b=1-Math.abs(B)-Math.abs(g),r=Math.max(-b,0);B-=B>=0?r:-r,g-=g>=0?r:-r;let v=p/Math.hypot(B,g,b);x[y+0]=Math.round(B*v),x[y+1]=Math.round(g*v),x[y+2]=Math.round(b*v)}}else if(i==="QUATERNION"){Qo(n===8);let x=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let y=x[p+3],B=y&3,g=Math.SQRT1_2/(y|3),w=x[p+0]*g,b=x[p+1]*g,r=x[p+2]*g,v=Math.sqrt(Math.max(0,1-w**2-b**2-r**2));x[p+(B+1)%4]=Math.round(w*32767),x[p+(B+2)%4]=Math.round(b*32767),x[p+(B+3)%4]=Math.round(r*32767),x[p+(B+0)%4]=Math.round(v*32767)}}else if(i==="EXPONENTIAL"){Qo((n&3)===0);let x=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let y=0;y<n*t/4;y++){let B=x[y],g=B>>24,w=B<<8>>8;p[y]=2**g*w}}else if(i==="COLOR"){Qo(n===4||n===8);let x=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),y=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let B=0;B<t*4;B+=4){let g=p[B+0],w=y[B+1],b=y[B+2],r=p[B+3],E=(1<<31-Math.clz32(r)+1)-1,I=g+w-b,C=g+b,Q=g-w-b,R=r&E>>1;R=R<<1|R&1;let T=x/E;p[B+0]=Math.round(I*T),p[B+1]=Math.round(C*T),p[B+2]=Math.round(Q*T),p[B+3]=Math.round(R*T)}}};function Wt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Ro.decodeIndexBuffer=(e,t,n,o)=>{Qo(o[0]===225),Qo(t%3===0),Qo(n===2||n===4);let i;n===2?i=new Uint16Array(e.buffer):i=new Uint32Array(e.buffer);let c=t/3,a=1,A=a+c,u=o.length-16;function h(){let p=0;for(let y=0;;y+=7){let B=o[A++];if(p|=(B&127)<<y,B<128)return p}}let f=0,s=0,l=new Uint32Array(32),m=new Uint32Array(16);function d(p){return s+=_i(p)}let x=0;for(let p=0;p<c;p++){let y=o[a++],B=y>>>4,g=y&15;if(B<15){let w=l[(B<<1)+0],b=l[(B<<1)+1],r=-1;if(g===0)r=f++,Wt(m,r);else if(g<13)r=m[g];else if(g===13)r=--s,Wt(m,r);else if(g===14)r=++s,Wt(m,r);else if(g===15){let v=h();r=d(v),Wt(m,r)}Wt(l,b),Wt(l,r),Wt(l,r),Wt(l,w),i[x++]=w,i[x++]=b,i[x++]=r}else{let w=-1,b=-1,r=-1;if(g<14){let v=o[u+g],E=v>>>4,I=v&15;w=f++,E===0?b=f++:b=m[E-1],I===0?r=f++:r=m[I-1],Wt(m,w),E===0&&Wt(m,b),I===0&&Wt(m,r)}else{let v=o[A++];v===0&&(f=0);let E=v>>>4,I=v&15;g===14?w=f++:w=d(h()),E===0?b=f++:E===15?b=d(h()):b=m[E-1],I===0?r=f++:I===15?r=d(h()):r=m[I-1],Wt(m,w),(E===0||E===15)&&Wt(m,b),(I===0||I===15)&&Wt(m,r)}Wt(l,w),Wt(l,b),Wt(l,b),Wt(l,r),Wt(l,r),Wt(l,w),i[x++]=w,i[x++]=b,i[x++]=r}}};Ro.decodeIndexSequence=(e,t,n,o)=>{Qo(o[0]===209),Qo(n===2||n===4);let i;n===2?i=new Uint16Array(e.buffer):i=new Uint32Array(e.buffer);let c=1;function a(){let u=0;for(let h=0;;h+=7){let f=o[c++];if(u|=(f&127)<<h,f<128)return u}}let A=new Uint32Array(2);for(let u=0;u<t;u++){let h=a(),f=h&1,s=_i(h>>>1);i[u]=A[f]+=s}};Ro.decodeGltfBuffer=(e,t,n,o,i,c)=>{let a={ATTRIBUTES:Ro.decodeVertexBuffer,TRIANGLES:Ro.decodeIndexBuffer,INDICES:Ro.decodeIndexSequence};Qo(a[i]!==void 0),a[i](e,t,n,o,c)};Ro.decodeGltfBufferAsync=(e,t,n,o,i)=>{let c=new Uint8Array(e*t);return Ro.decodeGltfBuffer(c,e,t,n,o,i),Promise.resolve(c)};function u1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!R2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function R2(e,t){return t.every((n,o)=>{let i=t[(o+1)%t.length];return(i[0]-n[0])*(e[1]-n[1])-(i[1]-n[1])*(e[0]-n[0])>=-1e-7})}var d1=`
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
`;var Li=`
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
`;var bs={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var T2=1.5,h1=[378,137],m1=[.85,.15],D2=2.35,z2=[31,47,71],Fi=e=>e.toFixed(5),_2="float skyRate(float v){ float r = "+Fi(bs.rateStops[0][1])+`;
`+bs.rateStops.slice(1).map(([e,t],n)=>{let[o]=bs.rateStops[n];return` r = mix(r, ${Fi(t)}, clamp((v - ${Fi(o)}) / ${Fi(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,C0=`uniform float uSkyShift, uSkyNear;
`+_2+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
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
`,Hi=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],p1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,L2=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,F2=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${p1(Hi[0][1])};
  ${Hi.slice(1).map(([e,t],n)=>`c = mix(c, ${p1(t)}, clamp((t - ${Hi[n][0].toFixed(2)}) / ${(e-Hi[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function g1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:i,visibleSunOn:c,billow:a=!0,still:A=!1}){let u=new Ce(new dr(2900,48,32),new ft({side:s0,fog:!1,depthWrite:!1}));u.material.defines={USE_UV:""};let h={value:0};u.material.onBeforeCompile=M=>{M.uniforms.uAirTile=gn.air,M.uniforms.uAirDrift=h,M.uniforms.uVisibleSun=i,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=L2+F2+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},u.material.customProgramCacheKey=()=>"sky-dome",u.renderOrder=2,e.add(u);let f=new Fn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M)});n&&(f.userData.halved=!0),f.colorSpace=uo,f.wrapS=ys;let s={value:0},l={value:0},m={value:new Y},d=null;a&&(d=new Fn().load("./sky_billow.png?v="+t),d.wrapS=ys,d.wrapT=zn,d.minFilter=Gt,d.generateMipmaps=!1);let x=2500,p=Math.tan(28.74*Math.PI/180),y=Math.tan(-12.196*Math.PI/180),B=x*.747*(p-y),g=new ft({map:f,side:s0,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=M=>{M.uniforms.uVisibleSun=i,M.uniforms.uVisibleSunOn=c,M.uniforms.uSkyShift=s,M.uniforms.uSkyNear=l,d&&(M.uniforms.uSkyBillow=m,M.uniforms.uSkyBillowMap={value:d}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=Li+`varying vec3 vSkyDirection;
`+C0+S0+(d?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let w=new Ce(new Ut(x,x,B,96,1,!0),g);w.position.y=x*.747*y+B/2,w.renderOrder=-2,w.onBeforeRender=(M,S,k)=>{let _=k.matrixWorld.elements;l.value=1-St.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(w);let b=u.geometry.index.array,r=u.geometry.parameters.widthSegments*6,v=13.5*r,E=b.slice(v,v+2*r);b.copyWithin(v,v+2*r),b.set(E.subarray(r),b.length-2*r),b.set(E.subarray(0,r),b.length-r),u.material.onBeforeRender=(M,S,k,_)=>{let L=k.matrixWorld.elements,F=0;if(f.version&&w.visible&&g.visible&&g.opacity===1&&w.layers.test(k.layers)&&k.isPerspectiveCamera&&k.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=k.projectionMatrix.elements;F=L[13]<0||D[2]||D[6]?1:2}_.setDrawRange(0,_.index.count-r*F)};let I=0,C=Math.PI*2,Q=D2*bs.billowPeak/Math.sqrt(1.5);function R(M){I=M;let S=m1[0]*Math.sin(C*I/h1[0])+m1[1]*Math.sin(C*I/h1[1]);s.value=T2/360*S,h.value=I/9e3,m.value.set(...z2.map(k=>Q*Math.sin(C*I/k)))}function T(M){A||R(I+M)}return{panoTex:f,billowTex:d,dome:u,band:w,shift:s,near:l,update:T,setTime:R,get t(){return I}}}var Gn=.02,Fa=9.8,v1=new Y(.84,.24,.485).normalize(),H2=`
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
  }`,N2=`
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
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,P2=`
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
  }`,G2=`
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
  }`,U2=`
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
  }`,W2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,O2=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,q2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,V2=`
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
  }`;function y1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,$)=>oe+($-oe)*n(),i=0,c=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:v1},uSea:{value:Gn},uWet:{value:1}},$=new Ce(new st,new Lt({uniforms:oe,vertexShader:H2,fragmentShader:N2,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,leap:null}}),a=c[0].mesh,A=!1;function u(oe){oe.material.map&&(oe.material.map.colorSpace=uo);for(let $ of c)$.mesh.geometry=oe.geometry,$.u.uMap.value=oe.material.map;A=!0}let h=new Ut(1,1,1,48,8,!0),f=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:v1},uC:{value:new Y}},$=new Ce(h,new Lt({uniforms:oe,vertexShader:P2,fragmentShader:G2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1}}),s=new vi(.5,40).rotateX(-Math.PI/2),l=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Y}},$=new Ce(s,new Lt({uniforms:oe,vertexShader:q2,fragmentShader:V2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1,r:.5}}),m=new Mo(1,1),d=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},$=new Ce(m,new Lt({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:O2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1.3,p:new Y,size:.4}}),x=160,p=new st,y=new Float32Array(x*12),B=[];for(let oe=0;oe<x;oe++){y.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let $=oe*4;B.push($,$+1,$+2,$,$+2,$+3)}p.setAttribute("position",new Ge(y,3)),p.setIndex(B),p.userData.dynamic=!0;let g=new Ge(new Float32Array(x*12),3),w=new Ge(new Float32Array(x*12),3),b=new Ge(new Float32Array(x*4).fill(-1e9),1),r=new Ge(new Float32Array(x*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",w),p.setAttribute("aT0",b),p.setAttribute("aSize",r);let v={uT:{value:0},uPx:{value:.001},uSea:{value:Gn}},E=new Ce(p,new Lt({uniforms:v,vertexShader:U2,fragmentShader:W2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let I=0,C=-1;function Q(oe,$,Z,pe=i){let ue=I;I=(I+1)%x;for(let le=ue*4;le<ue*4+4;le++)g.setXYZ(le,oe.x,oe.y,oe.z),w.setXYZ(le,$.x,$.y,$.z),b.setX(le,pe),r.setX(le,Z);g.needsUpdate=w.needsUpdate=b.needsUpdate=r.needsUpdate=!0,C=Math.max(C,pe+1.7)}let R=null,T=0,M=[-1e9,-1e9,-1e9,-1e9];function S(oe){R=oe}let k=oe=>oe.reduce(($,Z)=>i-Z.t0>Z.life?Z:i-$.t0>i-Z.t0?$:Z,oe[0]),_=new Y,L=new Y;function F(oe,$,Z,pe,ue=0){let le=Z?1+.6*ue:.45,me=Z?.8:.4,he=k(f);he.t0=i,he.life=me,he.mesh.position.set(oe,Gn-.01,$),he.mesh.visible=!0,he.u.uR0.value=Z?.08:.04,he.u.uR1.value=Z?.15*le:.08,he.u.uH.value=Z?o(.4,.52)*le:o(.22,.3),he.u.uSeed.value=n(),he.u.uC.value.set(oe,Gn,$);let ze=k(l);ze.t0=i,ze.life=Z?3.2:2,ze.r=Z?.55*le:.3,ze.mesh.position.set(oe,Gn+.004,$),ze.mesh.visible=!0,ze.u.uSeed.value=n(),ze.u.uC.value.set(oe,Gn,$);let Fe=Math.round(Z?o(22,34)*Math.min(le,1.4):o(8,12)),Te=he.u.uR1.value;for(let ie=0;ie<Fe;ie++){let ge=o(0,Math.PI*2),ae=o(55,80)*Math.PI/180,ne=Z?o(1.5,3):o(1.1,2.2);_.set(oe+Math.cos(ge)*Te*.8,Gn+o(.02,.12),$+Math.sin(ge)*Te*.8),L.set(Math.cos(ge)*Math.cos(ae)*ne+pe.x*.15,Math.sin(ae)*ne,Math.sin(ge)*Math.cos(ae)*ne+pe.z*.15),Q(_,L,o(.015,.03),i+(Z?.06:0)+o(0,.05))}if(Z)for(let ie=0;ie<3;ie++){let ge=k(d);ge.t0=i+.05*ie,ge.life=o(1,1.5),ge.size=o(.35,.6)*le,ge.p.set(oe+o(-.15,.15),Gn+o(.1,.25),$+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(R){let ie=T;T=(T+1)%4,R[ie].set(oe,$,0,Z?1:.6),M[ie]=i}}let D=new Xt,z=new Xt,N=new nt,P=new Y(0,1,0),H=new Y(0,0,1),G=new Y,U=new Y,W=new Y;function V(oe,$,Z=o(0,Math.PI*2)){let pe=A&&c.find(Ie=>!Ie.leap);if(!pe)return!1;let ue=o(.5,.66),le=o(.4,.75),me=.55*ue,he=le+me,ze=Math.sqrt(2*he/Fa),Fe=2*ze,Te=Fa*ze,ie=o(1.7,2.6),ge=ie/Fe,ae=(Te-Math.sqrt(Te*Te-2*Fa*me))/Fa,ne=n()<.55?o(.6,1):o(0,.3);return pe.leap={t0:i,L:ue,dur:Fe,vy:Te,vh:ge,dir:new Y(Math.cos(Z),0,Math.sin(Z)),x0:oe,z0:$,depth:me,tOut:ae,tIn:Fe-ae,roll:(n()<.5?-1:1)*(.15+.75*ne),slap:ne,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},pe.mesh.scale.setScalar(ue),pe.mesh.visible=!0,!0}let K=[];function O(oe){if(!A)return!1;let $=i,Z=o(0,Math.PI*2),pe=null;for(let ue of oe){let le=ue===pe;pe=ue,le||(Z=o(0,Math.PI*2)),K.push({at:$,x:ue.x+(le?o(-1.6,1.6):0),z:ue.z+(le?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=le?o(.25,1.1):o(.4,2.2)}return!0}function X(oe,$,Z){return Z.set(oe.x0+oe.dir.x*oe.vh*$,Gn-oe.depth+oe.vy*$-.5*Fa*$*$,oe.z0+oe.dir.z*oe.vh*$)}function re(oe,$){let Z=oe.leap,pe=i-Z.t0,ue=oe.u;if(pe>Z.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}X(Z,pe,oe.mesh.position);let le=Math.max(0,pe-.05);U.set(Z.dir.x*Z.vh,Z.vy-Fa*le,Z.dir.z*Z.vh),N.lookAt(U,G,P),D.setFromRotationMatrix(N);let me=Math.min(1,Math.max(0,(pe-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));D.multiply(z.setFromAxisAngle(H,Z.roll*(me*me*(3-2*me)))),oe.mesh.quaternion.copy(D);let he=pe-Z.tOut,ze=pe<Z.tOut?1:Math.exp(-Math.max(0,he)/.12);Z.phase+=$*(pe<Z.tOut?8:5)*6.2832,ue.uPhase.value=Z.phase,ue.uAmp.value=.1*ze+.012,ue.uFlex.value=Z.kick*.5*(.15*ee(.55,.95,me)-.1*Math.exp(-Math.max(0,he)/.1)*(pe>Z.tOut?1:0)),he>0&&he<.22&&n()<Math.min(1,$*50)&&(oe.mesh.localToWorld(W.set(0,0,-.42)),Q(W,U.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&pe>=Z.tOut&&(Z.crossed=1,X(Z,Z.tOut,_),F(_.x,_.z,!1,U)),Z.crossed===1&&pe>=Z.tIn&&(Z.crossed=2,X(Z,Z.tIn,_),F(_.x,_.z,!0,U,Z.slap))}function ee(oe,$,Z){let pe=Math.min(1,Math.max(0,(Z-oe)/($-oe)));return pe*pe*(3-2*pe)}function ce(oe){i+=oe;for(let $=K.length-1;$>=0;$--)if(i>=K[$].at){let Z=K.splice($,1)[0];V(Z.x,Z.z,Z.a)}for(let $ of c)$.leap&&re($,oe);for(let $ of f){let Z=(i-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of l){let Z=(i-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of d){let Z=(i-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(E.visible=i<C,v.uT.value=i,E.visible&&(v.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let $=0;$<4;$++){let Z=i-M[$];Z>4.5?R[$].w=0:R[$].z=Z}}return{fish:a,fishes:c.map(oe=>oe.mesh),setModel:u,setRipples:S,start:V,school:O,update:ce,splash:F,parts:{crowns:f,foams:l,mists:d,drops:E},get active(){return K.length>0||c.some(oe=>oe.leap)},get ready(){return A}}}var{sin:Ha,cos:Bs,PI:Na,min:Vr,max:Kr,hypot:K2,abs:b1}=Math,M0=2*Na,Y2=(e,t,n)=>e+(t-e)*n;var yo=6,Pa=7,w1=[.9,1.02,1.08,1.04,.92,.66],j2=.088,E1={full:[0,3,1,4,0,2,5,yo,yo,yo,yo,yo,Pa,Pa],light:[0,3,1,4,2,yo,yo,yo,Pa,Pa]},J2=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],X2=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],$2=(e,t)=>{let n=e.length-1,o=Vr(n-1e-6,Kr(0,t*n)),i=Math.floor(o),c=o-i,a=A=>e[Kr(0,Vr(n,A))];return[0,1].map(A=>{let u=a(i-1)[A],h=a(i)[A],f=a(i+1)[A],s=a(i+2)[A];return .5*(2*h+(f-u)*c+(2*u-5*h+4*f-s)*c*c+(3*h-u-3*f+s)*c*c*c)})};function Z2(e,t,n){let o=$2(t?X2:J2,n),i=(A,u)=>Kr(0,1-b1(n-A)/u),c=Kr(0,Vr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*i(.5,.09):.1*i(.34,.07)-.05*i(.46,.12)),e>=2&&e<=4&&(a+=c*(t?.022*Bs(n*M0*11)+(e===2?0:.1*i(.5,.06)):.016*Bs(n*M0*14)+.055*i(.41,.05)-.045*i(.56,.1))),e===5&&(a-=t?.05:.03*i(.4,.2)),[o[0]*a,o[1]*a]}function eg(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,A,u,h,f)=>(a.pos.push(...A),a.nor.push(...u),a.part.push(...h),a.ink.push(...f),a.pos.length/3-1);e.forEach((a,A)=>{let u=A*7%10/10,h=(s,l)=>s.forEach(([m,d,x,p,y],B)=>{let g=s[Kr(0,B-1)],w=s[Vr(s.length-1,B+1)],b=-(w[1]-g[1])/(b1(w[0]-g[0])+1e-6);for(let r=0;r<l;r++){let v=r/l*M0,E=K2(1,b),I=o(t,[d*Bs(v),p+x*Ha(v),m],[Bs(v)/E,Ha(v)/E,b/E],[A,0,u,a],y);if(B){let C=I-l,Q=I-r+(r+1)%l;t.index.push(C,Q-l,I,Q-l,Q,I)}}}),f=(s,l,m)=>s.forEach((d,x)=>{let p=o(t,[d[0]-l,d[1],d[2]],[0,1,0],[A,0,u,a],m);o(t,[d[0]+l,d[1]+l,d[2]],[0,1,0],[A,0,u,a],m),x&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(a<6){let s=j2*w1[a],l=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],m=l.map(x=>x*.42),d=w1[a];h([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,l],[-.008,.0054,.0052,6e-4,l],[-.001,.004,.004,0,l],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([x,p,y,B,g])=>[x*d,p*d,y*d,B*d,g]),8);for(let x of[-1,1]){f([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(p=>p.map(y=>y*d)),42e-5*d,[.1,.075,.055]),f([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(p=>p.map(y=>y*d)),.0011*d,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])f([[x*.003,-.003,p],[x*.009,-.004,p-.003],[x*.012,-.013,p-.001]].map(y=>y.map(B=>B*d)),4e-4*d,[.08,.06,.045])}for(let x of[-1,1])for(let p of[1,0]){let B=[.34,.72,1],g=p?5e-4:-.0085,w=o(t,[x*.0028*d,.0016,g*d],[0,1,0],[A,x*(1+p),0,a],[0,0,0]),b=B.map(r=>Array.from({length:27},(v,E)=>{let[I,C]=Z2(a,p,E/26).map(R=>R*r),Q=.055*Ha(Vr(1,I)*Na)+(p?0:.01);return o(t,[x*(.0028*d+I*s),.0016+Q*s,g*d-C*s],[-x*.16*Bs(Vr(1,I)*Na),1,0],[A,x*(1+p),r,a],[I,C,E/26])}));for(let r=0;r<26;r++){t.index.push(w,b[0][r],b[0][r+1]);for(let v of[0,1])t.index.push(b[v][r],b[v+1][r],b[v][r+1],b[v][r+1],b[v+1][r],b[v+1][r+1])}}}else if(a===yo){let s=[.016,.014,.013],l=[.62,.37,.03],m=[.72,.68,.58];h([[-.018,3e-4,3e-4,-.001,s],[-.0172,.0034,.0032,-.001,s],[-.0135,.0043,.0042,-6e-4,s],[-.0112,.004,.004,0,l],[-.0085,.0068,.0066,8e-4,l],[-.0062,.0077,.0075,.001,s],[-.001,.0076,.0074,8e-4,s],[.0015,.0066,.0064,4e-4,l],[.004,.008,.0076,2e-4,l],[.0058,.0085,.0081,0,s],[.011,.0084,.0079,-8e-4,s],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let d of[-1,1]){f([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,s),[-.008,-.004,.001].forEach((x,p)=>f([[d*.0045,-.004,x],[d*.0085,-.0075,x+.001+.002*p],[d*.0075,-.0125,x+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:s));for(let x of[0,1])i(A,d,x,x?.0125:.0185,x?.0052:.0068,[d*.0052,.0062,x?-.001:-.004],a,.28)}}else{let s=[.1,.3,.06],l=[.02,.2,.52],m=[.012,.022,.03],d=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,s],[-.014,.0062,.0068,8e-4,s],[-.007,.0052,.0056,4e-4,s],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let y=p/18;x.push([y*.078,Y2(.0032,.0021,y**.6)*(1+.22*Kr(0,y-.8)*5),.0024,-.0016*Ha(y*Na*.9)-.004*y*y,p%2?l:p%4?[.016,.11,.3]:m])}x.push([.08,3e-4,3e-4,-.004,m]),h(x,8);for(let p of[-1,1]){f([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let y of[0,1])i(A,p,y,.064,y?.0185:.015,[p*.003,.0062,y?-.005:-.015],a,y?-.1:.1)}}});function i(a,A,u,h,f,s,l,m){let d=l===yo?7:12,x=-1;for(let p=0;p<=d;p++){let y=p/d,B=f*(l===yo?Ha(Na*(.08+.88*y))**.7:Vr(1,.22+3.2*y)**.7*(1-Kr(0,(y-.72)/.28)**2.2)**.5*(u?1-.25*y:.78+.22*y)),g=-m*h*y,w=[.38,-.62].map(b=>o(n,[s[0]+A*y*h,s[1]+.04*h*Ha(y*Na),s[2]+g-b*B],[0,1,0],[a,A*(1+u),y,l],[y*h,b*B,b>0?0:1]));x>=0&&n.index.push(x,x+1,w[0],x+1,w[1],w[0]),x=w[0]}}let c=a=>{let A=new st;for(let[u,h,f]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])A.setAttribute(u,new _e(f,h));return A.setIndex(a.index),A.boundingSphere=new $t(new Y,1e4),A};return{solid:c(t),clear:c(n)}}var tg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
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
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,og=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,ng=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${B1}
${og}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),rg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${B1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function I1({scene:e,phone:t=!1}){let n=t?E1.light:E1.full,o=n.length,i=Array.from({length:o},()=>new pt),c=Array.from({length:o},()=>new pt),a={value:0},{solid:A,clear:u}=eg(n),h={flyAt:{value:i},flyHow:{value:c},flyClock:a},f=(x,p,y)=>{let B=new Ce(x,new Lt({uniforms:h,vertexShader:tg(o),fragmentShader:p,side:lt,fog:!1,...y}));return B.frustumCulled=!1,B.visible=!1,B.matrixAutoUpdate=!1,e.add(B),B},s=f(A,ng,{}),l=f(u,rg,{transparent:!0,depthWrite:!1});s.name="insects",l.name="insect_wings",l.renderOrder=3;let m=x=>n.flatMap((p,y)=>(x==="butterfly"?p<6:p===x)?[y]:[]);function d(x,p,y,B,g,w,b,r,v=1){i[x].set(p,y,B,g),c[x].set(w,b,r,v)}return{mesh:s,wings:l,roll:n,of:m,pose:d,at:i,how:c,clock:a,held:!1,away:x=>{c[x].w=0},show(){s.visible=c.some(x=>x.w>0),l.visible=n.some((x,p)=>x>=yo&&c[p].w>0)}}}var ag=e=>Math.min(1,Math.max(0,e));function xn(e){let t=ag(e);return t*t*(3-2*t)}function C1(e,t,n,o,i=.02){let c=n-i;if(!e||c<-.05||c>.055)return n;let a=(t-e.x0)/e.cw-.5,A=(o-e.z0)/e.ch-.5,u=Math.floor(a),h=Math.floor(A),f=e.N;if(u<2||u>=f-3||h<2||h>=f-3)return n;let s=a-u,l=A-h,m=0;for(let x=0,p=u-2+f*(h-2);x<6;x++,p+=f){let y=x===0?1-l:x===1?4-3*l:x===2?6-2*l:x===3?4+2*l:x===4?1+3*l:l,B=e.h;m+=y*((1-s)*B[p]+(4-3*s)*B[p+1]+(6-2*s)*B[p+2]+(4+2*s)*B[p+3]+(1+3*s)*B[p+4]+s*B[p+5])}let d=m/256-n;return n+Math.max(-.011,Math.min(.011,d))*xn((.054-c)/.035)*xn((c+.05)/.031)*xn((.036-Math.abs(d))/.02)}function Ni(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-xn((n-1.16)/1.81)*(1-.68*xn((o-.22)/.69))}function S1(e,t){let n=xn((t-13.55)/1.67),o=10.6-.29*xn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function M1(e,t){return Math.max(11.85-t,t-15.66,S1(e,t))}function Q1(e,t){return xn((t-11.65)/1.3)*xn((15.7-t)/.45)*(1-xn(S1(e,t)/.31))}function R1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var mt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},Q0=`
const vec2 pierCentre=vec2(${mt.centre}), pierAxis=vec2(${mt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${mt.end[0]}*pair,abs(q.y)-mix(${mt.middle},${mt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${mt.mooring}))*.76);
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
`;var{sin:ko,cos:vr,PI:T0,min:sg,max:ig,abs:D0,hypot:T1,sqrt:z1}=Math,Ga=2*T0,cg=(e,t,n)=>e+(t-e)*n,Pi=[36,52],yn=.02,z0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],lg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],fg=(e,t)=>{let n=e-mt.centre[0],o=t-mt.centre[1];return D0(n*mt.axis[0]+o*mt.axis[1])<5.5&&D0(o*mt.axis[0]-n*mt.axis[1])<2.4},D1=[-.72,-.17];function _1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let i of z0){let c=[];for(let a=0;a<9e3&&c.length<i.pads;a++){let A=n()*Ga,u=i.r*z1(n()),h=i.at[0]+vr(A)*u*1.25,f=i.at[1]+ko(A)*u,s=n()*Ga,l=n(),m=e(h,f);if(m==null||m<D1[0]||m>D1[1]||lg.some(([x,p,y])=>T1(h-x,f-p)<y)||fg(h,f))continue;let d=.085+.085*l**1.3;c.some(x=>T1(x[0]-h,x[2]-f)<.98*(x[3]+d))||c.push([h,m,f,d,s,l])}o.push(...c)}return{pads:o}}function L1(e,{level:t,time:n},o=!1){let i=_1(e).pads,c=[],a=[],A=[],u=[],h=o?16:22,f=(x,p,y)=>(c.push(...x),a.push(p[0],p[1]),A.push(...y),c.length/3-1);for(let[x,,p,y,B,g]of i){let w=g>.82?.02:.004,b=[0,.5,.86,1],r=c.length/3;b.forEach((v,E)=>{for(let I=0;I<=h;I++){let C=B+.2+(Ga-.4)*I/h,Q=1+.03*ko(C*5+g*30)+.02*ko(C*9),R=y*v*(E?Q:0),T=E?1:0;f([x+vr(C)*R*T,yn+.007+w*v**4*(1+.5*ko(C*3+g*9))+.0025*v*v*ko(C*4+g*20),p+ko(C)*R*T],[x,p],[g*.9,(C-B)/Ga,v])}});for(let v=0;v<b.length-1;v++)for(let E=0;E<h;E++){let I=r+v*(h+1)+E;v&&u.push(I,I+1,I+h+1),u.push(I+1,I+h+2,I+h+1)}}let s=i.filter((x,p)=>p%4===1&&x[5]<.8);s.forEach(([x,,p,y,B,g],w)=>{let b=B+3,r=x+vr(b)*y*1.05,v=p+ko(b)*y*1.05,E=.07+.02*(g*7.3%1),I=w%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,R,T,M,S],k)=>{for(let _=0;_<Q;_++){let L=B+(_+k*.37)/Q*Ga,F=E*R,D=cg(1.35,T,I),z=vr(L),N=ko(L),P=c.length/3;for(let H=0;H<=3;H++)for(let G=-1;G<=1;G++){let U=H/3,W=M/.024*.3*E*ko(T0*sg(1,.12+U*.8))**.8*(H===3?.1:1)*G,V=F*ko(D)*U+F*.22*U*U-F*.16*(1-D0(G))*ko(T0*U);f([r+z*(F*vr(D)*U+.006)-N*W,yn+.012+.004*k+V,v+N*(F*vr(D)*U+.006)+z*W],[x,p],[S+g*.9,G,U])}for(let H=0;H<3;H++)for(let G=0;G<2;G++){let U=P+H*3+G;u.push(U,U+1,U+3,U+1,U+4,U+3)}}}),I===1)for(let Q=0;Q<14;Q++){let R=Q*2.4,T=.004+.016*z1(Q/14),M=vr(R),S=ko(R),k=yn+.03+.014*(1-Q/20),_=c.length/3;f([r+M*T*.5-S*.002,yn+.018,v+S*T*.5+M*.002],[x,p],[3,0,0]),f([r+M*T*.5+S*.002,yn+.018,v+S*T*.5-M*.002],[x,p],[3,0,0]),f([r+M*T*1.3,k,v+S*T*1.3],[x,p],[3,0,1]),u.push(_,_+1,_+2)}});let l=new st;l.setAttribute("position",new _e(c,3)),l.setAttribute("floats",new _e(a,2)),l.setAttribute("made",new _e(A,3)),l.setIndex(u),l.computeVertexNormals();{let x=l.attributes.normal;for(let p=0;p<x.count;p++)x.getY(p)<0&&x.setXYZ(p,-x.getX(p),-x.getY(p),-x.getZ(p))}let m=new ft({side:lt});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${yn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(yn-.05).toFixed(3)}, floats.y), smoothstep(${Pi[0].toFixed(1)}, ${Pi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",Ag)};let d=new Ce(l,m);return d.name="water_lilies",d.userData.pads=i.length,d.userData.flowers=s.length,l.computeBoundingSphere(),d}var k0={toward:[-.866,-.5],run:1.02};function F1(e,{level:t},n=!1){let o=n?9:14,i=[],c=[],a=[];for(let[f,,s,l,m]of _1(e).pads){let d=ig(.03,yn-e(f,s)),x=d*k0.run;for(let[p,y,B,g,w,b]of[[-.012,-.008,1.02,1.2,0,.34],[k0.toward[0]*x,k0.toward[1]*x,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let r=i.length/3,v=f+p,E=s+y,I=(C,Q,R)=>{i.push(v+vr(Q)*l*C,yn+.0035,E+ko(Q)*l*C),c.push(w,R)};I(0,0,b);for(let[C,Q]of[[B*.82,b],[B*g,0]])for(let R=0;R<o;R++)I(C,m+R/o*Ga,Q);for(let C=0;C<o;C++){let Q=r+1+C,R=r+1+(C+1)%o;a.push(r,R,Q,Q,R,Q+o,R,R+o,Q+o)}}}let A=new st;A.setAttribute("position",new _e(i,3)),A.setAttribute("shade",new _e(c,2)),A.setIndex(a),A.computeBoundingSphere();let u=new Lt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:lt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${yn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Pi[0]*.7).toFixed(1)}, ${Pi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new Ce(A,u);return h.name="lily_shade",h.renderOrder=2,h}var Ag=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Un=.02,_0=new Y(14,0,0),Ua={c:new Y(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function H1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Wa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Gi(e,t={},{side:n=lt,blending:o=Rf}={}){return new Lt({uniforms:{uColor:{value:new At},uColor2:{value:new At},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function N1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:i=!1,seed:c=Math.random()*1e9|0}){let a=H1(c),A=(j,J)=>j+(J-j)*a(),u=0,h=new Y,f=new Y;function s(j,J,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let we=Math.atan2(h.x,h.z)+(a()-.5)*se,Ee=A(j,J);return new Y(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let l=I1({scene:e,phone:i}),m=l.of("butterfly").map(j=>({id:j,ph:a()*10,pos:new Y,vel:new Y,goal:null,rest:0,h:.85,yaw:a()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),d=[],x={x0:-14,x1:38,z0:-20,z1:18},p=()=>!1;function y(j,J,se){for(let we=0;we<30;we++){let Ee=j?new Y(j.x+A(-se,se),0,j.z+A(-se,se)):new Y(A(x.x0,x.x1),0,A(x.z0,x.z1));if(!(j&&Math.hypot(Ee.x-j.x,Ee.z-j.z)<J)&&n(Ee.x,Ee.z)>.25&&!p(Ee.x,Ee.z))return Ee}return null}let B=!1,g=!1,w=A(15,35);function b(j){let J=m[0],se=j?new Y(j.x,0,j.z):y(s(5,8,.3),0,1.5);return se?(J.pos.set(se.x,n(se.x,se.z)+J.h,se.z),J.goal=y(se,1,3),g=!0,!0):!1}let r=(j,J)=>(j[0]-J[0])**2+(j[1]-J[1])**2+(j[2]-J[2])**2;function v(j,J){let se=d.filter(we=>we[3]>1&&!m.some(Ee=>Ee!==j&&Ee.perch&&r(Ee.perch,we)<.06));return se.length?(j.perch=J||se[Math.floor(a()*se.length)],j.sat=0,j.stay=A(9,26),!0):!1}function E(j,J,se,we){let Ee=j.perch,We=f.set(Ee[0]-j.pos.x,0,Ee[2]-j.pos.z),$e=We.length(),kt=Ee[1]+.012;if(j.sat){j.sat+=J,j.pos.lerp(f.set(Ee[0],kt,Ee[2]),Math.min(1,J*5));let Ct=.16+1.3*Wa(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));j.open+=(Ct-j.open)*Math.min(1,J*3.2),(j.sat>j.stay||t.position.distanceToSquared(j.pos)<.12)&&(j.perch=null,j.rest=0,j.goal=y(j.pos,2,6)||y()||j.goal,j.vel.set(0,0,.6))}else{let Ct=Math.min(1.1,.25+$e*.9),go=Math.atan2(We.z,We.x)+Math.min(1,$e)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));j.vel.lerp(f.set(Math.cos(go)*Ct,0,Math.sin(go)*Ct),Math.min(1,J*4)),$e<.25?(j.pos.x+=(Ee[0]-j.pos.x)*Math.min(1,J*3.5),j.pos.z+=(Ee[2]-j.pos.z)*Math.min(1,J*3.5)):j.pos.addScaledVector(j.vel,J);let Tt=kt+Math.min(.7,$e*.6)+.06*Math.sin(se*3.1)*Math.min(1,$e);j.pos.y+=(Tt-j.pos.y)*Math.min(1,J*3),j.vel.lengthSq()>1e-4&&$e>.12&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*Math.sin(se*24)),$e<.02&&Math.abs(kt-j.pos.y)<.02&&(j.sat=.001)}l.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.03*Math.sin(se*1.3),j.sat?.22:.1,j.open,we)}let I=l.of(yo).map(j=>({id:j,from:null,to:null,t0:0,fly:1,hold:1,ph:a()*9,yaw:0}));function C(j){let J=j.to||d[Math.floor(a()*d.length)],se=null;for(let we=0;we<14;we++){let Ee=d[Math.floor(a()*d.length)],We=r(Ee,J);We>.004&&!I.some($e=>$e.to===Ee)&&(!se||We<r(se,J)&&a()<.85)&&(se=Ee)}j.from=J,j.to=se||J,j.t0=u,j.fly=.7+Math.sqrt(r(j.from,j.to))/.85,j.hold=A(1.2,5)}function Q(){if(!d.length||o&&!R){I.forEach(j=>l.away(j.id));return}for(let j of I){(!j.to||u-j.t0>j.fly+j.hold)&&C(j);let J=Math.min(1,(u-j.t0)/j.fly),se=Wa(0,1,J),we=Math.sin(J*Math.PI),Ee=u*1.7+j.ph,We=[0,1,2].map(Ct=>j.to[Ct]-j.from[Ct]),$e=J>=1,kt=$e?.9*Math.sin(Ee*.8):0;if(J<.85&&We[0]*We[0]+We[2]*We[2]>1e-4){let Ct=Math.atan2(-We[0],-We[2]);j.yaw+=Math.atan2(Math.sin(Ct-j.yaw),Math.cos(Ct-j.yaw))*.12}l.pose(j.id,j.from[0]+We[0]*se+.05*we*Math.sin(Ee*3.1),j.from[1]+We[1]*se+.012+we*(.07+.05*Math.sin(Ee*2.3)),j.from[2]+We[2]*se+.05*we*Math.cos(Ee*2.7),j.yaw+kt,.1*we*Math.sin(Ee*3.1),$e?.35+.08*Math.sin(Ee*4):-.12,$e?0:1)}}let R=!1;function T(j){if(B||(B=!0,m.forEach(J=>{let se=y();se&&(J.pos.set(se.x,n(se.x,se.z)+.85,se.z),J.goal=y(se,2,8))})),o&&!g){m.forEach(J=>l.away(J.id));return}if(!o&&u>=w){let J=m[Math.floor(a()*m.length)],se=y(s(4,9,.5),0,1.5);se&&(J.goal=se),w=u+A(30,70)}m.forEach((J,se)=>{if(!J.goal)return;let we=u+J.ph,Ee=!o||J===m[0]||J.stay>1e5?1:0;if(J.perch){E(J,j,we,Ee);return}let We=f.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),$e=We.length();if($e<.6&&(J.rest+=j,J.rest>A(.5,3))){if(d.length&&a()<.3&&v(J))return;J.goal=a()<.75?y(J.pos,2,7)||J.goal:y()||J.goal,J.rest=0}let kt=Math.atan2(We.z,We.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+se),Ct=($e<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(J.vel.lerp(new Y(Math.cos(kt)*Ct,0,Math.sin(kt)*Ct),Math.min(1,j*3)),p(J.pos.x,J.pos.z)){let Ot=y();Ot&&(J.pos.set(Ot.x,n(Ot.x,Ot.z)+J.h,Ot.z),J.goal=y(Ot,2,8)||Ot)}else p(J.pos.x+J.vel.x*j,J.pos.z+J.vel.z*j)?(J.vel.multiplyScalar(-.6),J.goal=y(J.pos,2,7)||y()||J.goal):J.pos.addScaledVector(J.vel,j);p(J.goal.x,J.goal.z)&&(J.goal=y(J.pos,2,7)||y()||J.goal);let go=Math.sin(we*24)*(Math.sin(we*.7+se)>-.55?1:.12),Tt=n(J.pos.x,J.pos.z);!(Tt>.1)&&J.goal&&(J.goal=y(J.pos,0,4)||y()),J.pos.y+=(Math.max(Tt,.02)+J.h+.3*Math.sin(we*.8+se)+.08*go-J.pos.y)*Math.min(1,j*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*go),l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(we*1.7),.12,J.open,Ee)})}let M=l.of(Pa).map(j=>({id:j,pos:new Y,yaw:0,from:new Y,to:new Y,t0:0,hold:0})),S=null,k=A(8,18);function _(){t.getWorldDirection(h);let j=z0.filter(({at:[J,se]})=>{let we=J-t.position.x,Ee=se-t.position.z,We=Math.hypot(we,Ee);return We>2&&We<24&&(we*h.x+Ee*h.z)/We>.3});if(j.length){let{at:[J,se]}=j[Math.floor(a()*j.length)];return new Y(J,Un,se)}for(let J=0;J<24;J++){let se=s(3,16,1.1),we=n(se.x,se.z);if(we>-.25&&we<.18)return se.y=Math.max(we,Un),se}return null}function L(j){let J=j||_();if(!J)return!1;let se=a()<.6?1:2;return S={t0:u,dur:A(26,48),c:J,n:se},M.forEach((we,Ee)=>{we.from.set(J.x+A(-1,1),J.y+A(.9,1.4),J.z+A(-1,1)),we.to.copy(we.from),we.t0=u,we.hold=A(.6,2),we.pos.copy(we.from),Ee>=se&&l.away(we.id)}),!0}function F(){if(!S){!o&&u>=k&&!L()&&(k=u+10);return}let j=u-S.t0;if(j>S.dur){S=null,M.forEach(J=>l.away(J.id)),k=u+A(14,40);return}M.forEach((J,se)=>{if(se>=S.n)return;let we=(u-J.t0)/.45;if(we>=1&&u-J.t0>.45+J.hold){J.from.copy(J.pos);let kt=S.c;J.to.set(kt.x+A(-2.2,2.2),0,kt.z+A(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Un)+A(.85,1.5),j>S.dur-2&&(J.to.y+=6),J.t0=u,J.hold=A(.5,2.2)}let Ee=Wa(0,1,Math.min(1,we));J.pos.lerpVectors(J.from,J.to,Ee),J.pos.y+=.02*Math.sin(u*7+se);let We=J.to.clone().sub(J.from);if(We.lengthSq()>1e-6){let kt=Math.atan2(-We.x,-We.z);J.yaw+=Math.atan2(Math.sin(kt-J.yaw),Math.cos(kt-J.yaw))*.2}let $e=we>0&&we<1?Math.sin(we*Math.PI):0;l.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(u*2.1+se)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,j/.8,(S.dur-j)/.8)))})}let D=y1({scene:e,camera:t,rand:a}),z=A(4,7),N=new So,P=new nt,H=new Y(10,Un+.4,0),G=(j,J)=>{let se=n(j,J);return se===0||se<-.2},U=[0,1,2,3,4,5,6,7].map(j=>[7*Math.cos(j*Math.PI/4),7*Math.sin(j*Math.PI/4)]),W=[10.75,15.08],V=j=>G(j.x,j.z)&&Math.hypot(j.x-W[0],j.z-W[1])>20&&U.every(([J,se])=>n(j.x+J,j.z+se)<.05),K=j=>[0,1,2,3,4,5,6,7].some(J=>{let se=J*Math.PI/4;return[11,16,21].some(we=>n(j.x+Math.cos(se)*we,j.z+Math.sin(se)*we)>.05)});function O(){for(let j=0;j<80;j++){let J=new Y(A(-40,62),Un+.4,A(-38,48)),se=J.distanceTo(t.position);if(N.containsPoint(J)&&se>8&&se<H.distanceTo(t.position)+4&&V(J)&&K(J))return J}for(let j=0;j<24;j++){let J=s(12,40,.8);if(V(J))return J}return null}function X(j){t.updateMatrixWorld(),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),N.setFromProjectionMatrix(P);let J=j||O();if(!J)return!1;let se=a()<.35?1:a()<.55?2:3,we=[J];for(let Ee=1;Ee<se;Ee++)we.push(a()<.45?we[Ee-1]:O()||we[Ee-1]);return D.school(we)}let re=!1;function ee(j){if(re=j,j)for(let J of[...D.fishes,...Object.values(D.parts).flat().map(se=>se.mesh)])J&&(J.visible=!1)}function ce(j){re||(D.update(j),!D.active&&!o&&u>=z&&(z=u+(X()?A(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let j=Gi(oe),J=new Ce(new Mo(.13,.21),j);return J.visible=!1,e.add(J),{l:J,m:j,st:null}}),Z=A(4,10);function pe(j){let J=$.find(We=>!We.st);if(!J)return;let se=A(0,Math.PI*2),we=Ua.r*Math.sqrt(a()),Ee=j||new Y(Ua.c.x+Math.cos(se)*we,A(Ua.y0,Ua.y1),Ua.c.z+Math.sin(se)*we);J.st={t0:u,p0:Ee.clone(),fall:A(.55,.85),sway:A(.25,.5),per:A(1.3,2.2),ph:A(0,6),spin:A(2,5),drift:new Le(A(.15,.45),A(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(a()<.6?"#7d9a3c":a()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(Ee)}function ue(){!o&&u>=Z&&(t.position.distanceTo(Ua.c)<70&&pe(),Z=u+A(6,16)),$.forEach(j=>{let J=j.st;if(!J)return;let se=u-J.t0;if(J.landed<0){let we=J.p0.y-J.fall*se,Ee=J.p0.x+J.drift.x*se+J.sway*Math.sin(se*6.283/J.per+J.ph),We=J.p0.z+J.drift.y*se+J.sway*.6*Math.cos(se*6.283/J.per+J.ph),$e=n(Ee,We)+.03;j.l.position.set(Ee,Math.max(we,$e),We),j.l.rotation.set(se*J.spin,se*J.spin*.7+J.ph,.9*Math.sin(se*6.283/J.per+J.ph)),we<=$e&&(J.landed=u,j.l.rotation.set(-Math.PI/2+A(-.3,.3),0,A(0,6)))}else{let we=(u-J.landed)/6;j.m.uniforms.uAlpha.value=1-Wa(.5,1,we),we>1&&(j.st=null,j.l.visible=!1,j.m.uniforms.uAlpha.value=1)}})}let le=1.45;function me(){let j=[],J=[],se=[],we=[],Ee=[],We=at=>new At(at),$e=We("#f3f4f2"),kt=We("#a4adb5"),Ct=We("#e9bd3c"),go=We("#1c1c1c");function Tt(at,Nt,vo,Jt){return j.push(at[0],at[1],at[2]),J.push(Nt.r,Nt.g,Nt.b),se.push(vo),we.push(Jt[0],Jt[1],Jt[2]),j.length/3-1}function ao(at,Nt,vo,Jt,qt,sr,mn=12,zr=10,o0=0){let r2=j.length/3;for(let _r=0;_r<=zr;_r++){let Ea=_r/zr*Math.PI,Dn=Math.cos(Ea),ba=Math.sin(Ea);for(let n0=0;n0<=mn;n0++){let Cf=n0/mn*Math.PI*2,r0=ba*Math.cos(Cf),a0=ba*Math.sin(Cf),a2=typeof sr=="function"?sr(r0,a0,Dn):sr,Sf=1-o0*Math.max(0,-Dn);Tt([r0*Jt*Sf,Nt+a0*qt*Sf,at+Dn*vo],a2,-9,[r0/Jt,a0/qt,Dn/vo].map((s2,$x,i2)=>s2/Math.hypot(...i2)))}}for(let _r=0;_r<zr;_r++)for(let Ea=0;Ea<mn;Ea++){let Dn=r2+_r*(mn+1)+Ea,ba=Dn+mn+1;Ee.push(Dn,ba,Dn+1,Dn+1,ba,ba+1)}}ao(0,0,.26,.062,.06,(at,Nt)=>Nt>.35&&Math.abs(at)<.85?kt:$e,12,10,.45),ao(.265,.04,.06,.042,.045,(at,Nt,vo)=>vo>.2&&Nt>.25&&Math.abs(at)>.55&&Math.abs(at)<.85?go:$e,8,6),ao(.345,.03,.05,.012,.016,Ct,6,5);{let at=j.length/3,Nt=[0,1,0];Tt([0,.012,-.18],$e,-9,Nt),Tt([-.065,.006,-.33],$e,-9,Nt),Tt([.065,.006,-.33],$e,-9,Nt),Tt([0,.006,-.315],$e,-9,Nt),Ee.push(at,at+1,at+3,at,at+3,at+2)}let Ot=le/2,No=.36,t0=at=>at<No?.06+.04*at/No:.1-.62*(at-No),n2=at=>at<No?-.12+.005*at/No:-.115-.3*(at-No);for(let at of[1,-1]){let Nt=j.length/3,vo=14;for(let Jt=0;Jt<=vo;Jt++){let qt=.05+(Ot-.05)*Jt/vo,sr=t0(qt),mn=n2(qt),zr=Math.max(0,(qt-(Ot-.16))/.16),o0=mn+(sr-mn)*Math.pow(zr,1.5)*.92;Tt([at*qt,.03,sr],$e,at*qt,[0,1,0]),Tt([at*qt,.03,o0],$e,at*qt,[0,1,0])}for(let Jt=0;Jt<vo;Jt++){let qt=Nt+2*Jt;Ee.push(qt,qt+1,qt+2,qt+1,qt+3,qt+2)}}for(let at=0;at<Ee.length;at+=3){let[Nt,vo,Jt]=[Ee[at],Ee[at+1],Ee[at+2]];if(se[Nt]===-9)continue;let qt=j[vo*3]-j[Nt*3],sr=j[vo*3+2]-j[Nt*3+2],mn=j[Jt*3]-j[Nt*3],zr=j[Jt*3+2]-j[Nt*3+2];sr*mn-qt*zr<0&&(Ee[at+1]=Jt,Ee[at+2]=vo)}let Dr=new st;return Dr.setAttribute("position",new _e(j,3)),Dr.setAttribute("color",new _e(J,3)),Dr.setAttribute("span",new _e(se,1)),Dr.setAttribute("normal",new _e(we,3)),Dr.setIndex(Ee),Dr.boundingSphere=new $t(new Y,1),Dr}let he=`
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
    }`,ze=`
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
    }`,Fe=me(),Te=5,ie=new Lt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Y(.84,.24,.485).normalize()}},vertexShader:he,fragmentShader:ze,side:lt,fog:!1}),ge=new Vt;ge.visible=!1,e.add(ge);let ae=Array.from({length:Te},()=>{let j=ie.clone(),J=new Ce(Fe,j);return J.frustumCulled=!1,ge.add(J),{g:J,m:j,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:a()*6.28}}),ne=null,Ie=A(6,12),Me=new Y,Se=new Y,Ne=new Y,te=new Y,ye=new Y,Ae=new Y,ke=new nt,q=new Y(0,1,0),fe=new Xt,be=new Y(0,0,1);function De(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let j=_0.clone().sub(t.position).setY(0);j.lengthSq()<1&&j.copy(h),j.normalize();let J=new Y(-j.z,0,j.x),se=_0.clone().addScaledVector(j,A(80,110)).addScaledVector(J,A(-5,15)).setY(0),we=a()<.35,Ee=_0.clone().addScaledVector(J,we?A(2,16):A(24,34)).addScaledVector(j,A(-8,8)).setY(0),We=2+Math.floor(a()*(Te-2)),$e=se.distanceTo(Ee),kt=J.clone().multiplyScalar(.12).addScaledVector(j,-1).normalize(),Ct=A(3.4,4.4),go=A(5,9);ne={t0:u,n:We,from:se,mid:Ee,L1:$e,on:kt,speed:Ct,hold:go,h0:A(12,16),h1:A(9,13),dur:go+3+($e+60)/Ct},ae.forEach((Tt,ao)=>{Tt.g.visible=ao<We,Tt.r=A(5,10),Tt.w=(a()<.75?1:-1)*A(6.5,8.5)/Tt.r,Tt.ph=A(0,6.28),Tt.y=A(-2,2),Tt.bout=u+A(0,6),Tt.boutLen=A(1.6,3.2),Tt.off=[A(-6,6),A(-6,6)]}),ge.visible=!0}function Qe(j,J,se){let we=J-ne.hold,Ee=.3*J+(we<=0?0:we<6?ne.speed*we*we/12:ne.speed*(we-3)),We=Ee<ne.L1?ne.from.clone().lerp(ne.mid,Ee/ne.L1):ne.mid.clone().addScaledVector(ne.on,Ee-ne.L1),$e=Math.min(1,Ee/ne.L1),kt=ne.h0+(ne.h1-ne.h0)*$e*$e*(3-2*$e),Ct=j.ph+j.w*J;return se.set(We.x+j.off[0]+j.r*Math.cos(Ct),kt+j.y+.8*Math.sin(J*.4+j.ph),We.z+j.off[1]+j.r*Math.sin(Ct))}function de(){if(!ne)if(!o&&u>=Ie)De();else return;let j=u-ne.t0;if(j>ne.dur){ne=null,ge.visible=!1,Ie=u+A(25,50);return}for(let J=0;J<ne.n;J++){let se=ae[J];Qe(se,j,se.g.position),Qe(se,j-.1,Me),Qe(se,j+.1,Se),Ae.subVectors(Se,Me).multiplyScalar(5),Ne.copy(Se).add(Me).addScaledVector(se.g.position,-2).multiplyScalar(100),ke.lookAt(Ae,ye,q),se.g.quaternion.setFromRotationMatrix(ke),te.setFromMatrixColumn(ke,0),se.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(Ne.dot(te),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+A(3,9),se.boutLen=A(1.4,3));let we=Wa(se.bout,se.bout+.3,u)*(1-Wa(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),Ee=(u-se.bout)*2.6*6.283+se.flapPh,We=Math.sin(Ee);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+J)+we*.48*We,se.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let Be=new Vt,Re=new Lt({uniforms:{uSun:{value:new Y(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),je=new Ce(new Ut(.038,.04,.17,14,1,!1),Re),Pe=new Ce(new Ut(.016,.038,.045,14,1,!0),Re);Pe.position.y=.1075;let et=new Ce(new Ut(.015,.016,.05,12,1,!0),Re);et.position.y=.155;let tt=new Ce(new Ut(.0135,.0125,.03,10),new ft({color:"#9a7350"}));tt.position.y=.185;let ct=new Ce(new Ut(.018,.018,.12,10),new ft({color:"#e8dcc0"}));ct.position.y=0;let ot=new Ce(new Ut(.0195,.0195,.008,10),new ft({color:"#a8423a"})),rt=new Vt;rt.add(ct,ot,je,Pe,et,tt),rt.rotation.z=Math.PI/2-.12,Be.add(rt);let Rt=Gi(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:kf}),Ht=new Ce(new Mo(.4,.4),Rt);Ht.visible=!1,Be.scale.setScalar(2.6),e.add(Be,Ht),Be.visible=!1;let rr=0,Ko=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,kn=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,va=[0,1].map(()=>{let j=Gi(kn);j.uniforms.uColor2.value.setRGB(a(),0,0);let J=new Ce(new Mo(1,1).rotateX(-Math.PI/2),j);return J.visible=!1,e.add(J),{r:J,m:j}}),ms=Gi(Ko),dn=new Ce(new Mo(2.2,2.2).rotateX(-Math.PI/2),ms);dn.visible=!1,e.add(dn);let Tn=null,ar=0,ps=A(5,10),xa=[-1e9,-1e9],ya=[new Le,new Le];function Zc(j){Tn=j,D.setRipples(j)}let gs=new Y(35,Un,23);function vs(j){if(o||(rr+=j),o&&!Be.userData.shown){Be.visible=!1,Ht.visible=!1,dn.visible=!1,va.forEach(ao=>{ao.r.visible=!1});return}let J=rr*.004,se=gs.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),we=gs.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),Ee=2*6.283*Math.cos(J*6.283),We=1.2*12.566*Math.cos(J*12.566+.7);Be.visible=!0;let $e=2*Math.PI/5.2,kt=2*Math.PI/2.3,Ct=2*Math.PI/3.7;if(Be.position.set(se,Un+.005+.01*Math.sin(u*$e)+.003*Math.sin(u*kt+1),we),Be.rotation.set(.012*Math.sin(u*$e+1.4),Math.atan2(-We,Ee)+.6*Math.sin(u*.05),.03*Math.sin(u*Ct+.5)),dn.visible=!0,dn.position.set(se,Un+.006,we),dn.rotation.y=Be.rotation.y,ms.uniforms.uAlpha.value=1,u>=ps&&(ar=1-ar,xa[ar]=u,ps=u+A(7,14),ya[ar].set(se,we),Tn&&Tn[4+ar].set(se,we,.5,.25)),Tn)for(let ao of[0,1]){let Ot=u-xa[ao];Ot>4?Tn[4+ao].w=0:Tn[4+ao].z=.5+Ot}for(let ao of[0,1]){let Ot=u-xa[ao],No=va[ao];if(No.r.visible=Ot>=0&&Ot<4,No.r.visible){let t0=.45+.42*Ot;No.r.position.set(ya[ao].x,Un+.005,ya[ao].y),No.r.scale.setScalar(t0/.8*2),No.m.uniforms.uAlpha.value=.6*Math.min(1,Ot*3)*(1-Ot/4)}}let go=Math.max(0,Math.sin(u*.9))**24,Tt=t.position.distanceTo(Be.position);Ht.visible=go>.02&&Tt<160,Ht.visible&&(Ht.position.copy(Be.position).y+=.13,Ht.quaternion.copy(t.quaternion),Ht.scale.setScalar((.6+.4*go)*Math.max(1,Tt/25)),Rt.uniforms.uAlpha.value=go)}let hn=null,xs=!1;function wa(){let j=t.position,J=(!o||xs)&&!re&&j.x>6&&j.x<39&&j.y<9&&Math.abs(j.z)<18;if(!hn&&J){let se=H1(361),we=[];for(let We=0;We<(i?44:92);We++){let $e=12+17*se(),kt=15*se()-8,Ct=n($e,kt);Ct>.2&&we.push($e,Ct+.33,kt)}if(!we.length)return;let Ee=new st;Ee.setAttribute("position",new _e(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,hn=new sA(Ee,new Lt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),hn.name="meadow_seeds",e.add(hn)}hn&&(hn.visible=J,hn.material.uniforms.seconds.value=u)}function gt(j){l.held||(l.clock.value=u%512,T(j),Q(),F(),l.show())}function Tr(j){o||(u+=j),wa(),gt(j),ce(o?0:j),ue(),de(),vs(j)}function e0(j,J){j==="seeds"?(xs=!0,wa()):j==="butterflies"?b(J&&new Y(...J)):j==="bees"?R=!0:j==="settle"?m.forEach((se,we)=>{let Ee=d.filter(We=>We[3]>1)[we*9+3];Ee&&(g=!0,se.goal=new Y(...Ee),se.pos.set(Ee[0],Ee[1]+.012,Ee[2]),se.yaw=we*2.1,v(se,Ee),se.sat=.001,se.stay=1e6,se.pos.y=Ee[1])}):j==="dragonflies"?L(J&&new Y(...J)):j==="fish"?X(J&&new Y(...J)):j==="leaf"?pe(J&&new Y(...J)):j==="flock"?De():j==="bottle"&&(Be.userData.shown=!0,J&&(rr=J[0]*250))}function fi(j){u+=j,wa(),gt(j),ce(j),ue(),de(),vs(0)}return{update:Tr,show:e0,step:fi,setRipples:Zc,setQuiet:ee,setKeepOut(j){p=j},setPerches(j){d=j},insects:l,get t(){return u},leap:D,parts:{flies:m,darters:M,bees:I,fish:D.fish,leaves:$,flock:ge,bottle:Be},get bottleAt(){return Be.position.toArray().map(j=>+j.toFixed(2))}}}function L0(e,t){if(!t)return!1;let{x:n,y:o,z:i}=e.position,c=t(n,i);return c>.04&&o-c>.8&&o-c<4.4}var Is=new Y;function ug(e,t,n){let{x:o,y:i,z:c}=e;if(i<Math.max(.04,n(o,c))+.68)return!1;if(!t)return!0;let a=t.trunk;if(a&&Math.hypot(o-a.x,c-a.z)<(i>a.top-3?6.8:a.r+.35))return!1;for(let A of t.lines){let u=A.bx-A.ax,h=A.bz-A.az,f=St.clamp(((o-A.ax)*u+(c-A.az)*h)/(u*u+h*h||1),0,1);if(Math.hypot(o-A.ax-u*f,c-A.az-h*f)<A.r+.35)return!1}for(let{inv:A,bb:u}of t.boxes)if(Is.copy(e).applyMatrix4(A),Is.x>u.min.x&&Is.x<u.max.x&&Is.z>u.min.z&&Is.z<u.max.z)return!1;return!0}function P1(e,t,n,o,i){if(!L0(e,t))return null;let c=e.position,a=e.getWorldDirection(new Y);if(Math.abs(a.y)>.78)return null;let A=St.clamp(a.y*2.6,-.66,.52);a.setY(0).normalize();let u=new Y(-a.z,0,a.x),h=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],f=[[-8,.5,2.1],[-5,3.4,.85],...h.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],s=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let l of[h,f,s])for(let m of[o,-o]){let d=l.map(([w,b,r])=>c.clone().addScaledVector(a,b*i).addScaledVector(u,w*m*i).setY(c.y+A+r)),x=new lA(d),p=x.getLength(),y=Math.ceil(p/.22),B=!0,g=new Y;for(let w=0;w<=y;w++)if(x.getPointAt(w/y,g),g.distanceTo(c)<2.25||!ug(g,n,t)){B=!1;break}if(B)return{curve:x,length:p,kind:l===s?"skim":"orbit"}}return null}function G1(e,t){let n=[],o=[],i=new Y,c=l=>.6436*(l.x+1.75)-.7654*(l.z+4.387),a=-1/0;if(e.traverse(l=>{if(!l.isMesh||!l.geometry.attributes.position?.array)return;let m=l.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){l.updateWorldMatrix(!0,!1);let d=l.geometry.attributes.position,x=l.matrixWorld,p=x.elements,y=p[1]===0&&p[9]===0;if(n.push({p:d,world:x,upright:y}),y)for(let B=0;B<d.count;B++)a=Math.max(a,d.getY(B)*p[5]+p[13]);else for(let B=0;B<d.count;B++)a=Math.max(a,i.fromBufferAttribute(d,B).applyMatrix4(x).y)}else m.startsWith(t.prefixes.houseChimney)&&(l.updateWorldMatrix(!0,!1),o.push(c(new ht().setFromObject(l).getCenter(i))))}),!Number.isFinite(a))return null;let A=[],u=[],h=a-.08,f=1/0,s=-1/0;for(let{p:l,world:m,upright:d}of n){let x=m.elements;for(let p=0;p<l.count;p++){if(d&&l.getY(p)*x[5]+x[13]<=h||(i.fromBufferAttribute(l,p).applyMatrix4(m),i.y<=h))continue;let y=c(i);A.push({x:i.x,y:i.y,z:i.z,a:y}),f=Math.min(f,y),s=Math.max(s,y)}}for(let l=f+.8;l<=s-.8;l+=.3){if(o.some(p=>Math.abs(p-l)<1))continue;let m=new Y,d=0,x=-1/0;for(let p of A)Math.abs(p.a-l)>=.06||(m.add(p),x=Math.max(x,p.y),d++);d&&u.push(m.divideScalar(d).setY(x))}return{spots:u,yaw:Math.atan2(.7654,.6436)}}var dg=new Y(.84,.24,.485).normalize(),Yr=1.9,wn=(e,t,n)=>e+(t-e)*n,Bt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},hg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,mg=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Wn(e,t=0,n=e){return new Lt({uniforms:{uKey:{value:dg},uCol:{value:new At(e)},uCol2:{value:new At(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:hg,fragmentShader:mg,side:lt})}function pg(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],i=[],c=t.length;for(let A=0;A<e.length-1;A++){let u=e[A],h=e[A+1],f=h[2]-u[2],s=h[3]-u[3],l=Math.hypot(f,s);for(let m of[0,.21,.54,.82,1]){let d=u[0]+m*(h[0]-u[0]),x=u[1]+m*(h[1]-u[1]),p=Math.sin(m*Math.PI),y=Bt(6,14,A),B=(1-p)*(.75+3.5*y),g=u[2]+m*f+B*s/l,w=u[3]+m*s-B*f/l,b=Math.min(1,(A+m)/2,(16-A-m)/1.5);for(let r=0;r<c;r++){let v=t[r],E=r<=c/2,I=Math.sin(Math.PI*v),C=(E?1:-1)*5.2*Math.sqrt(I)*(1-v)**2,Q=4.4*I+C+p*(.58+y*.41)*v,R=3.2*Math.sin(d*.042)-.034*d,T=Bt(.82,1,v)*(.5-m)*(.04+.21*y),M=n.length/3;if(n.push((d+(g-d)*v+f*T)*.001,(R+b*Q)*.001,(x+(w-x)*v+s*T)*.001),o.push(A+m,v),m>0){let S=r===c-1?M-r:M+1;i.push(M-c,S-c,M,M,S-c,S)}}}}let a=new st;return a.setAttribute("position",new _e(n,3)),a.setAttribute("uv",new _e(o,2)),a.setIndex(i),a.computeVertexNormals(),a.boundingSphere=new $t(new Y,.16),a}var gg=`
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
  }`;function vg(){let e=new Mo(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let i=2*n.getX(o)-1,c=n.getY(o),a=.051+.009*Math.abs(i)-.002*Math.cos(8*Math.PI*i);t.setXYZ(o,i*(.011+.011*c),.004*i*i-.003*c*(1-c),c*a)}return e.computeVertexNormals(),e}function xg(){let e=[],t=[],n=[];for(let i of[-1,1])for(let c=0;c<=20;c++){let a=c/20,A=Math.sqrt(1-(2*a-1)**2)*(1.22-.71*a);for(let u=0;u<=10;u++){let h=u/5-1,f=-.032+.105*a,s=h*A*.68+.21-.24*a,l=Math.max(.035*Math.sqrt(Math.max(0,1-(f/.062)**2)),.028-.021*a*a)+.0048*A*(1-h*h);e.push(i*l*Math.cos(s),l*Math.sin(s),f),t.push(a,u/10);let m=t.length/2-1;c&&u&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new st;return o.setAttribute("position",new _e(e,3)),o.setAttribute("uv",new _e(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function U1({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:i=()=>!0,still:c=!1,seed:a=Math.random()*1e9|0}){let A=a>>>0,u=()=>{A=A+1831565813>>>0;let ae=A;return ae=Math.imul(ae^ae>>>15,ae|1),ae^=ae+Math.imul(ae^ae>>>7,ae|61),((ae^ae>>>14)>>>0)/4294967296},h=(ae,ne)=>ae+(ne-ae)*u(),f="#f4b410",s="#ffe39b",l=new Vt,m=new Vt,d=new Vt,x=new Vt;l.add(m);let p=new Ce(new dr(1,28,20),Wn(f,1,s));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),d.position.set(0,.028,-.048),m.add(d);let y=new Ce(new dr(1,24,18),Wn(f,2));y.scale.set(.028,.027,.03),d.add(y);let B=new Ce(new f0(.0095,.02,16),Wn("#e9ab88",6));B.rotation.x=-Math.PI/2,B.position.set(0,-.003,-.036),d.add(B);let g=[];for(let ae of[-1,1]){let ne=new Ce(new dr(.0063,18,14),Wn("#0b0908",5));ne.position.set(ae*.0205,.004,-.0148),d.add(ne),g.push(ne)}let w=new Ce(xg(),Wn(f,7));m.add(w);let b=pg(),r=Wn(f,3),v=new pt;r.uniforms.uPose={value:v},r.vertexShader=gg;let E=[-1,1].map(ae=>{let ne=new Ce(b,r);return ne.position.set(ae*.016,.011,-.015),ne.scale.x=ae,m.add(ne),ne});x.position.set(0,.008,.05),m.add(x),x.add(new Ce(vg(),Wn("#111",4)));let I=Wn("#a98478"),C=new Ut(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=Wn("#2a2220"),R=[-1,1].map(ae=>{let ne=new Ce(new Ut(.0024,.0028,.032,6),I);ne.position.set(ae*.012,.016,.002),l.add(ne);for(let[Ie,Me]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Se=new Ce(C,I);Se.scale.set(1,1,Me),Se.position.set(0,-.0145,0),Se.rotation.set(0,Ie+ae*.08,0,"YXZ");let Ne=new Ce(new f0(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);Ne.position.set(0,-2e-4,-1),Ne.scale.set(1,1,1/Me),Se.add(Ne),ne.add(Se)}return ne});l.scale.setScalar(Yr),l.visible=!1,e.add(l);function T(ae,ne,Ie=0){let Me=ne*ae,Se=Bt(-.28,.92,Ie)*ae;v.set(ae,Me,(-.13-.46*Ie-.17*ne)*ae,Se);for(let Ne of E)Ne.visible=ae>.002;w.scale.x=1-.32*Bt(.04,.61,ae),w.visible=ae<.65}let M=null,S=[],k=0;function _(ae){M={...ae,p:ae.c.clone()}}function L(ae,ne){S=ae.map(Ie=>Ie.clone().setY(Ie.y+F)),k=ne}let F=(.0022-.0015)*Yr+3e-4;function D(ae){let ne=M.bins.reduce((Me,Se)=>Math.abs(Se.a-ae)<Math.abs(Me.a-ae)?Se:Me,M.bins[0]),Ie=Math.max(...M.bins.filter(Me=>Math.abs(Me.a-ne.a)<=.07).map(Me=>Me.y));return M.c.clone().addScaledVector(M.along,ne.a).addScaledVector(M.front,ne.f).setY(Ie+F)}let z=()=>{let ae=M.bins.map(ne=>ne.a);return[Math.min(...ae)+.15,Math.max(...ae)-.15]},N=0,P="away",H={},G=h(18,35),U=!1,W=new Y,V=new Y,K=(ae,ne,Ie,Me,Se)=>Se.set(0,0,0).addScaledVector(ae,(1-Me)*(1-Me)).addScaledVector(ne,2*Me*(1-Me)).addScaledVector(Ie,Me*Me),O=()=>Math.atan2(-M.front.x,-M.front.z);function X(ae,ne,Ie,Me,Se){let Ne=ne.clone().lerp(ae,.45);Ne.y=Math.max(ne.y,ae.y)+1,P="in",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Se,from:ae.clone(),ctrl:Ne,spot:ne,yaw:Ie,where:Me,crouch:Me==="roof"?.22:0},l.visible=!0}function re(){if(!M)return!1;let[ae,ne]=z(),Ie=D(h(ae,ne)),Me=M.front.clone().applyAxisAngle(new Y(0,1,0),h(-1.2,1.2)),Se=Ie.clone().addScaledVector(Me,h(14,20));return Se.y+=h(3,6),X(Se,Ie,O()+h(-.6,.6),"bench",h(2.6,3.4)),!0}function ee(ae,ne,Ie){P="perch",H={t0:N,dur:Ie==="roof"?h(120,240):h(9,16),spot:ae.clone(),yaw:ne,where:Ie,hop:null,nextAct:N+h(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ce(){let ae=S[Math.floor(u()*S.length)].clone();X(H.spot,ae,k+(u()<.5?0:Math.PI)+h(-.4,.4),"roof",h(2.4,3))}function oe(){let ae=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new Y(0,1,0),h(-.8,.8)),ne=H.spot.clone().addScaledVector(ae,h(24,32));ne.y+=h(5,9);let Ie=H.spot.clone().lerp(ne,.35);Ie.y=H.spot.y+.6,P="out",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:h(2.8,3.6),from:H.spot.clone(),ctrl:Ie,to:ne,crouch:.22}}function $(ae){let ne=ae/H.crouch;m.rotation.z=0;let Me=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;l.rotation.y=H.fromYaw+Math.atan2(Math.sin(Me),Math.cos(Me))*Bt(0,1,ne),l.position.copy(H.from);for(let Se of R)Se.visible=!0;l.position.y-=.02*Math.sin(ne*Math.PI),m.rotation.set(.42-.35*ne,0,0),d.rotation.set(-.38*(1-ne),H.look*(1-ne),H.tilt*(1-ne)),x.rotation.set(-.05+.1*ne,0,0),T(.55*ne,.65*ne)}function Z(ae,ne,Ie,Me){let Se=(ae+.12)%.62,Ne=ae*Math.PI*2*5/.62+.82,te=Bt(0,.12,Se)*(1-Bt(.414,.55,Se)),ye=H.crouch?1-Bt(0,.065,ae):0,Ae=Me?Bt(.825,.91,ne):0,ke=Me?Bt(.94,1,ne):0,q=(ae-.825*H.dur)*30,fe=wn(wn(Math.sin(Ne),.65,ye),.56+.43*Math.sin(q),Ae),be=wn(Math.cos(Ne),.43*Math.cos(q),Ae)*(1-ye),De=wn(wn(te,.55,ye),1,Ae)*(1-ke),Qe=P==="visit"?Bt(.18,.235,ne)*(1-Bt(.28,.335,ne)):0;T(wn(De,.94,Qe),wn(fe,.21,Qe),be*(1-Qe));let de=.05*Math.sin(2*Math.PI*Se/.62-.78);if(l.position.y+=de*(1-Ae)*Bt(0,.1,ae),Ie.lengthSq()>1e-10&&(l.rotation.y=Math.atan2(-Ie.x,-Ie.z)),Ae){let Re=H.yaw-l.rotation.y;l.rotation.y+=Math.atan2(Math.sin(Re),Math.cos(Re))*Bt(.845,.984,ne)}let Be=wn(.05-.13*(1-te),.86-.44*ke,Ae);m.rotation.set(Be,0,0),x.rotation.set(wn(.05,.33-.38*ke,Ae),0,0),x.scale.x=1+.43*Ae*(1-ke);for(let Re of R)Re.visible=Me&&ne>.902;d.rotation.set((-.65+.27*ke)*Ae,0,0)}let pe=7,ue=0,le=new Y,me=new Y,he=new Y;function ze(){let ae=P1(t,n,o,u()<.5?1:-1,h(.93,1.13));return ae?(P="visit",H={...ae,t0:N,dur:ae.length/h(4.7,5.7),dodge:0},l.visible=!0,!0):!1}function Fe(ae,ne){let Ie=Math.min(1,ae/H.dur),Me=H.curve,Se=Ie+.034*Math.sin(4*Math.PI*Ie);Me.getPointAt(Se,l.position),Me.getPointAt(Math.max(0,Se-.018),le),Me.getPointAt(Math.min(1,Se+.018),me),V.subVectors(me,le).normalize(),le.subVectors(l.position,le).normalize(),me.sub(l.position).normalize();let Ne=St.clamp(2.3*(le.z*me.x-le.x*me.z),-.8,.8),te=Math.hypot(t.position.x-l.position.x,t.position.z-l.position.z),ye=(1-Bt(.9,2.3,te))*Math.max(0,t.position.y+1.7-l.position.y);H.dodge+=(Math.min(2.6,ye)-H.dodge)*(1-Math.exp(-ne*9)),l.position.y+=H.dodge,Z(ae,Ie,V,!1);let Ae=Ne*Bt(0,.08,Ie)*(1-Bt(.88,1,Ie));m.rotation.z=Ae,m.rotation.x+=Math.asin(St.clamp(V.y,-.65,.65))*.81,x.rotation.y=.27*Ae,x.scale.x=1+.42*Math.abs(Ae);let ke=(1-Bt(3,6,te))*Bt(0,.7,ae);he.subVectors(t.position,l.position).normalize(),d.rotation.y=.76*ke*(V.z*he.x-V.x*he.z),d.rotation.z=-Ae*.71,d.rotation.x=-.22*V.y+ke*.33*he.y,l.scale.setScalar(Yr*Bt(0,.075,Ie)*(1-Bt(.9,1,Ie))),Ie>=1&&(l.visible=!1,l.scale.setScalar(Yr),P="away",G=N+h(8,17),pe=N+h(50,90))}function Te(ae){if(c||(N+=ae),c&&!U){l.visible=!1;return}if(P==="away"){if(!c&&M&&N>=pe&&N>=ue&&i()&&(ue=N+3,ze())){Fe(0,0);return}!c&&N>=G&&!re()&&(G=N+10);return}let ne=N-H.t0,Ie=(ne+.13*Math.sin(.83*ne))%4.7,Me=P==="perch"?Bt(2.33,2.4,Ie)*(1-Bt(2.4,2.51,Ie)):0;y.material.uniforms.uBlink.value=Me;for(let Se of g)Se.scale.y=1-.85*Me;if(P==="visit"){Fe(ne,ae);return}if(P==="in"){if(ne<H.crouch){$(ne);return}let Se=Math.min(1,(ne-H.crouch)/H.dur),Ne=1-Math.pow(1-Se,1.6);K(H.from,H.ctrl,H.spot,Ne,W),K(H.from,H.ctrl,H.spot,Math.min(1,Ne+.02),V),V.sub(W),l.position.copy(W),Z(ne-H.crouch,Se,V,!0),Se>=1&&ee(H.spot,H.yaw,H.where);return}if(P==="perch"){if(x.scale.x=1,R.forEach(Ae=>{Ae.visible=!0}),N>=H.nextAct){let Ae=u();if(Ae<.45)H.lookTo=h(-1,1);else if(Ae<.62)H.tiltTo=h(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let ke=H.spot.clone().sub(M.c).dot(M.along)+h(.1,.22)*(u()<.5?-1:1),[q,fe]=z();ke>q&&ke<fe&&(H.hop={t0:N,from:H.spot.clone(),to:D(ke),turn:u()<.3?Math.PI*(u()<.5?1:-1)*.5:0})}else H.hop={t0:N,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(u()<.5?1:-1)*h(.3,1)};else H.tailK=1;H.nextAct=N+h(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,ae*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,ae*10),H.tailK=Math.max(0,H.tailK-ae*5);let Se=0,Ne=0;if(H.hop){let Ae=(N-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(l.position.lerpVectors(H.hop.from,H.hop.to,Ae),Se=.05*Math.sin(Ae*Math.PI),Ne=.35*Math.sin(Ae*Math.PI),l.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(l.position.copy(H.spot),l.rotation.y=H.yaw),l.position.y+=Se,m.position.y=.05+.003*Math.sin(N*2.2),T(Ne,.3*Ne),m.rotation.set(.42+.03*Math.sin(N*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(N*1.3),H.look,H.tilt),x.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=ne%8.4,ke=(de,Be)=>1-Bt(0,Be,Math.abs(Ae-de)),q=ke(1.28,.19)+.81*ke(1.69,.16),fe=Bt(1.9,2.24,Ae)*(1-Bt(3.23,3.61,Ae)),be=ke(5.28,.45),De=fe*(1-Bt(3,14,t.position.distanceTo(H.spot)));he.subVectors(t.position,l.position).normalize();let Qe=Math.atan2(-he.x,-he.z)-H.yaw;m.rotation.x-=.91*q,m.position.y-=.01*q,d.rotation.x-=.36*q,d.rotation.y=wn(d.rotation.y,St.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),De),d.rotation.z+=.32*fe,x.rotation.x-=.31*q,m.rotation.z=.095*be*Math.sin(Ae*41),be&&T(be*(.27+.095*Math.sin(Ae*38)),.44)}let te=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ye=H.where==="roof"&&ne>14&&N>pe&&i()&&L0(t,n);!c&&!H.hop&&(ne>H.dur||te||ye)&&(H.where==="bench"&&S.length?ce():oe());return}if(P==="out"){if(ne<H.crouch){$(ne);return}let Se=Math.min(1,(ne-H.crouch)/H.dur),Ne=Math.pow(Se,1.3);K(H.from,H.ctrl,H.to,Ne,W),K(H.from,H.ctrl,H.to,Math.min(1,Ne+.02),V),V.sub(W),l.position.copy(W),Z(ne-H.crouch,Se,V,!1),l.scale.setScalar(Yr*Math.min(1,(1-Se)*6)),Se>=1&&(P="away",l.visible=!1,l.scale.setScalar(Yr),G=N+h(45,110),ue=N+5)}}function ie(ae="perch",ne=0){if(U=!0,l.visible=!0,l.scale.setScalar(Yr),ae==="visit")return ze()?(H.t0=N-ne*H.dur,Te(0),!0):(l.visible=!1,P="away",!1);M&&(ae==="in"?(re(),H.t0=N-ne*H.dur):ae==="roof"&&S.length?(ee(S[Math.floor(S.length/2)],k,"roof"),H.dur=1e9):ae==="toroof"?(ee(D(0),O()-.5,"bench"),ce(),H.t0=N-ne*(H.dur+H.crouch)):(ee(D(0),O()-.5,"bench"),H.dur=1e9),Te(0))}function ge(ae){N+=ae,Te(0)}return{update:Te,show:ie,step:ge,setPerch:_,setRoof:L,root:l,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return S}}}var W1=`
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
`;function Ui(e,t){let[n,o]=t.transition,i=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*i*i*(3-2*i))}function yg(e,t,n){let o=n.originalGround,i=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),c=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(i)),A=Math.min(o.N-2,Math.floor(c)),u=i-a,h=c-A,f=o.h[A*o.N+a],s=o.h[A*o.N+a+1],l=o.h[(A+1)*o.N+a],m=o.h[(A+1)*o.N+a+1];return(f+(s-f)*u)*(1-h)+(l+(m-l)*u)*h}function O1(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[c,a]of Object.entries(n.offsets)){let A=e.getObjectByName(c);if(!A)throw Error("Missing grounded landmark: "+c);let u=new t.Vector3(0,a,0);if(A.parent){let h=A.parent.matrixWorld.clone().invert();u.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}A.position.add(u),c==="WEB_HM_tree_og"&&A.traverse(h=>{if(h.isMesh)for(let f of["_broot","_sroot","_leaf_pivot"]){let s=h.geometry.attributes[f];if(s){for(let l=0;l<s.count;l++)s.setY(l,s.getY(l)+a);s.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let i=new t.Vector3;o.traverse(c=>{if(!c.isMesh)return;let a=c.material.name==="WEB_island_mat",A=c.matrixWorld.clone().invert(),u=c.geometry.attributes.position;for(let h=0;h<u.count;h++){if(i.fromBufferAttribute(u,h).applyMatrix4(c.matrixWorld),a)i.y=Ui(i.y,n);else{let f=yg(i.x,i.z,n);i.y+=Ui(f,n)-f}i.applyMatrix4(A),u.setXYZ(h,i.x,i.y,i.z)}u.needsUpdate=!0,a&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function q1(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function i(A,u,h,f,s,l){t.beginPath(),t.moveTo(A,u),t.lineTo(h,f),t.lineWidth=s,t.strokeStyle=l,t.stroke()}function c(A,u,h,f,s){let l=Math.hypot(h-A,f-u),m=(o()-.5)*s*.79;t.save(),t.translate(A,u),t.rotate(Math.atan2(f-u,h-A));let d=p=>m*4*p*(1-p),x=47+o()*24;for(let p of[-1,1]){let y=p<0?1.21:.85,B=s*(.84+.26*o()),g=r=>B*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let v=r/20;t.lineTo(v*l,d(v)+p*g(v)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(l*.5,m*2,-1,0);let w=t.createLinearGradient(0,0,l,0),b=(r,v,E)=>"rgb("+x*y*r+","+x*y*v+","+x*y*E+")";w.addColorStop(0,b(1.34,1.96,1.05)),w.addColorStop(.56,b(1.9,2.36,1.09)),w.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=w,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let v=o()*.8,E=p*s*o()*.8;i(v*l,d(v)+E,(v+.25)*l,d(v+.25)+E+p*s*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let v=r*.15;t.beginPath(),t.moveTo(v*l,d(v)),t.quadraticCurveTo((v+.073)*l,d(v)+p*g(v)*.65,(v+.26)*l,d(v+.26)+p*g(v+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(l*.5,m*2,l*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let A=0;A<16;A++){t.save(),t.translate(A%4*192,Math.floor(A/4)*192);let u=(o()-.5)*29,h=A%3===0?2:3,f=s=>96+u*Math.sin((186-s)*.018);for(let s=186;s>83;s-=4)i(f(s),s,f(s-4),s-4,2.9,"#826533");for(let s=0;s<h;s++)for(let l of[-1,1]){let m=163-65*s/(h-1)-o()*16;c(f(m),m,96+l*(70+o()*14-10*s),m-18-o()*30-10*s,15+o()*8)}c(f(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let a=new gi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=uo,a.userData.bled=!0,a}var V1=`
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
`;var{sin:Oa,cos:qa,PI:F0,abs:K1,max:Cs,sqrt:Y1}=Math,wg=2*F0,H0=(e,t=.04)=>.5*(e+Y1(e*e+t));function Wi({lobes:e,deep:t,lean:n=0,off:o,big:i}){let c=i?[0,1,2,3].map(a=>{let A=e[0]+a*1.62+.5*Oa(e[1]+a*2),u=a?.16+.34*K1(Oa(e[2]+a*1.7)):.93,h=Y1(1-u*u);return[h*qa(A),u,h*Oa(A),(a?.84:.93)+.08*Oa(e[1]*3+a*2.3)]}):[];return(a,A)=>{let u=qa(A),h=Oa(A),f=i?.86:.92,s=Cs(0,u)**f,l=1+t[0]*.7*qa(2*a+e[0])+.5*t[1]*qa(3*a+e[1]+h)+(i?t[2]*.5*qa(5*a+e[2]+2*h):0),m=s*qa(a)*l+o[0]*.6*Cs(0,h)*(1-Cs(0,h)**3),d=Math.sign(h)*K1(h)**f,x=s*Oa(a)*l+o[1]*.6*Cs(0,h)*(1-Cs(0,h)**3);for(let[p,y,B,g]of c){let w=H0(m*p+d*y+x*B-g)*.8;m-=p*w,d-=y*w,x-=B*w}return[m,d*(1+n*m*.55),x]}}function Oi(e,t,n,o,i,c,a=1){let A=(f,s,l)=>i(...e(f,s),l);for(let f=0;f<n;f++)for(let s=0;s<t;s++)A((s+f%2*.5)/t*wg,-.34+(F0/2+.34)*(f/n)**a,f);A(0,F0/2,n);for(let f=0;f+1<n;f++)for(let s=0;s<t;s++){let l=(s+1)%t,m=o+f*t;f%2?c.push(m+s,m+t+s,m+t+l,m+s,m+t+l,m+l):c.push(m+s,m+t+s,m+l,m+l,m+t+s,m+t+l)}let u=o+(n-1)*t,h=o+n*t;for(let f=0;f<t;f++)c.push(u+f,h,u+(f+1)%t)}var Va=`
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
`;var Eg=(e,t,n)=>Math.max(t,Math.min(n,e)),qi=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function j1(e,t,n,o,[i,c,a],A,u,h){let f=Math.max(i,a),s=f>.23?26:f>.1?16:8,l=f>.23?9:f>.1?6:4,m=[];for(let p=0;p<6;p++){let y=bt*(p+.7*qi(u,p))/5,B=p===5?.95:.08+.5*qi(u,p+11),g=Math.sqrt(1-B*B);m.push([ve(g*Math.cos(y),B,g*Math.sin(y)),p===5?.76+.1*qi(u,31):.74+.16*qi(u,p+23)+.36*(B-.08)])}let d=ve(0,0,0);return{start:e.grid(l,s,(p,y)=>{let B=-p*bt,g=-.52+y*(Math.PI/2+.52);d.set(Math.cos(g)*Math.cos(B),Math.sin(g),Math.cos(g)*Math.sin(B)),d.multiplyScalar(1+.045*Math.sin(2*B+u)+.03*Math.sin(3*B+2.3*u));for(let[b,r]of m)d.addScaledVector(b,-.86*H0(d.dot(b)-r,.024));let w=ve(t+d.x*i,n+d.y*c,o+d.z*a);e.point(w,A,.58+.42*Eg(h(w)/(.05+.24*f),0,1))}),cols:s,rows:l}}function J1(e,t){let n=e.attributes.normal,o=ve(0,0,0),i=ve(0,0,0),c=a=>{o.set(0,0,0);for(let A of a)o.add(i.fromBufferAttribute(n,A));o.normalize();for(let A of a)n.setXYZ(A,o.x,o.y,o.z)};for(let{start:a,cols:A,rows:u}of t){for(let h=0;h<u;h++)c([a+h*(A+1),a+h*(A+1)+A]);c(Array.from({length:A+1},(h,f)=>a+u*(A+1)+f))}}var X1=pn+`varying float vStone; uniform float bankTime;
`+Va,$1=e=>`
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
  }`;function eu(e,t,n,o,i){let c=Nr(),a=[],A=661,u=()=>(A=A*16807%2147483647)/2147483647,h=(p,y)=>t(e.x+p,e.z+y);function f(p,y,B){let g=h(p,y)-B*.18,w=[11377027,8685185,7240060,12431511,7895157,9668989],b=B*(.8+.6*u()),r=w[Math.floor(u()*6)];a.push(j1(c,p,g,y,[B*1.15,B*.76,b],r,a.length,v=>v.y-h(v.x,v.z)))}for(let p of[-1,1]){for(let y=0;y<72;y++){let B=p*(.54+u()**.65*4.3),g=1.55+u()*2.2-.07*B*B,w=(.045+u()**3*.42)*Math.min(1,Math.abs(B)*.68),b=h(g,B)-n;y%3===0&&b<.05&&b>-.22&&f(g,B,w)}A=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let y=-1.5+u()*3.6,B=(u()-.5)*1.6,g=.024+u()*.052;(y>-.45||B>.06)&&y>1.6&&h(y,B)-n<.05&&f(y,B,g)}let s=c.finish("East bank");J1(s.geometry,a),s.position.set(e.x,0,e.z);let l=s.material;o(l);let m=l.onBeforeCompile,d=l.customProgramCacheKey.bind(l),x=new Float32Array(s.geometry.attributes.position.count);return a.forEach(({start:p,cols:y,rows:B},g)=>x.fill(-1-g/256,p,p+(B+1)*(y+1))),s.geometry.setAttribute("laid",new Ge(x,1)),l.onBeforeCompile=(p,y)=>{m.call(l,p,y),p.uniforms.bankTime=i,p.uniforms.uGardenBrush=lo(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${$1(n)}`),p.fragmentShader=X1+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${Z1}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},l.customProgramCacheKey=()=>d()+"-stones",s}var bg=`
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
`,Uo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function tu(e,t,n,o){let i=Nr({lod:!0}),{sin:c,cos:a,hypot:A}=Math,u=(D,z)=>t(e.x+D,e.z+z),h=[-1.435,-.37],f=[-.94,-.3],s=(D,z)=>u(D,z)+.024+.004*c(25*D+10*z)+.005*c(16*z-9*D)+.003*a(39*z+D);function l(D,z){let N=Uo.f+Uo.halfF*(2*z-1)+.03*(2*D-1)+.014*c(D*13+z*4),P=Uo.r+Uo.halfR*(2*D-1)-.03*(2*z-1)+.012*c(17*z+D*3);return ve(N,s(N,P),P)}let m=[];i.grid(24,36,(D,z)=>{let N=l(D,z),P=N.x,H=N.z,G=(W,V,K)=>Math.max(0,Math.min(1,(K-A(P-W,H-V))/(.39*K))),U=.48*G(...h,.29)+.54*G(...f,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);i.point(N,16048049,(1-U)*(.91+.07*c(24*P+H*12)+.04*c(22*H-5*P))),m.push(D,z)});for(let D of[0,1])for(let z=0;z<49;z++){let N=l((z+.5)/49,D),P=(2*D-1)*(.043+.013*c(z*17));i.grid(2,1,(H,G)=>{let U=N.x+G*P,W=N.z+(H-.5)*.017+.01*c(z)*G;i.point(ve(U,s(U,W)-.012*G,W),z%3?14796439:12878945,1-.23*G)})}function d(D,z){let N=-.103+.62*D+.017*c(z*5.2+D*3),P=(z-.5)*4.14+.053*a(D*12),H=Math.max(0,Math.abs(P)-1.57),G=.008*c(25*D+z*4)+.004*a(53*D-z*9),U=.253+.117*N*N+G,W=.272+.148*N*N+G,V=c(Math.max(-1.57,Math.min(1.57,P)))*(U+.034*H),K=n.log.axisY+W*a(P)+N*Math.tan(n.log.pitch);return ve(V,K,N)}let x=[],p=i.grid(36,32,(D,z,N,P)=>{let H=Math.min(P,36-P),G=Math.min(N,32-N),U=H===2||G===2?16771253:H===4?14722638:G<2||H<2?3761253:5344144;i.point(d(D,z),U,.81+.18*a((z-.5)*4.14)+.096*c(D*25+4*z)+.048*a(D*76))});for(let D=0;D<=36;D++)for(let z=0;z<=32;z++)x[p+D*33+z]=[z/32-3,D/36];for(let D of[0,1])for(let z=0;z<30;z++){let N=d((z+.5)/30,D);i.grid(2,1,(P,H)=>{i.point(N.clone().add(ve(.008*H*a(z),-H*(.041+.01*c(z*5)),.012*(P-.5)+.008*c(z)*H)),z%3?15125917:8432293,.88-.2*H)})}let[y,B]=h,g=s(y,B),w=(u(y+.18,B)-u(y-.18,B))/.36,b=(u(y,B+.18)-u(y,B-.18))/.36;function r(D,z,N){let P=z*a(D),H=z*1.065*c(D);return ve(y+P,g+N+P*w+H*b,B+H)}i.grid(16,40,(D,z,N,P)=>{let H=bt*D,G=.233*z*(1+.029*c(3*H)+.016*a(5*H)),U=.016+z*z*(.023+.019*c(2*H+.6)+.017*c(H*3));i.point(r(H,G,U),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*c(11*H)+.13*z)),x[i.mark().vertex-1]=[.233*z-9,1.2*D]});let v=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],E=0;i.grid(v.length-1,36,(D,z,N,P)=>{let[H,G]=v[P],U=-bt*D;!N&&P&&(E+=A(H-v[P-1][0],G-v[P-1][1]));let W=i.point(r(U,H*(1+.027*c(3*U)),G+.003*a(2*U)),P===1||P===2?9913399:15251816,.89+.085*c(U*19)+.08*a(U*5)+.1*z);P>2&&(x[W]=[E-8.7,1.2*D])});for(let D of[-1,1])i.grid(7,2,(z,N)=>{let P=2.53+D*N*.42;i.point(r(P,.115+.021*(z-.5)+.062*N,.061-.017*N+.009*c(5*N)),11227201,.9+.17*c(N*4))});let[I,C]=f,Q=s(I,C)-.003,R=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];i.grid(R.length-1,24,(D,z,N,P)=>{let[H,G]=R[P],U=-bt*D;i.point(ve(I+H*a(U),Q+G,C+H*c(U)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*a(U)+.06*c(U):.72+.3*a(U))}),i.grid(12,7,(D,z)=>{let N=z*3.6-.24,P=D*bt,H=.037+.009*a(P);i.point(ve(I+.009*c(P),Q+.057+H*a(N),C+.054+H*c(N)),16771013,.86+.16*a(P))}),Bg(i,n),Ig(i,n.kit,s,x);let T=-1.405,M=-.89;Cg(i,T,s(T,M)-.003,M);let S=i.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let k=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);k.set(m),x.forEach((D,z)=>k.set(D,2*z)),S.geometry.setAttribute("blanket",new Ge(k,2));let _=S.material;o(_);let L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(D,z)=>{L.call(_,D,z),D.uniforms.uTimber=xo(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Go+bg+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>F()+"-blanket",S}function Bg(e,{net:t,log:n}){let{sin:o,cos:i}=Math,c=ve(i(t.up),o(t.up),0),a=ve(0,o(n.pitch),i(n.pitch));a.addScaledVector(c,-a.dot(c)).normalize();let A=c.clone().cross(a),u=ve(t.butt.f,t.butt.y,t.butt.r),h=l=>u.clone().addScaledVector(c,l);e.tube(u,h(t.handle+.045),.017,.012,9791547),e.tube(u,h(.23),.021,.02,6636586);for(let l of[.01,.215,.87,.925,.952])e.tube(h(l),h(l+.012),.022,.022,14265703);let f=t.hoop*.5,s=h(t.handle+f);e.grid(48,8,(l,m,d,x)=>{let p=bt*m,y=bt*l,B=f+.014*i(y),g=s.clone().addScaledVector(c,B*i(p)).addScaledVector(a,B*o(p)).addScaledVector(A,.014*o(y));e.point(g,x%4===0?15057795:10843200,.87+.21*o(y)+.08*i(3*y))});for(let l of[-1,1])for(let m=0;m<14;m++){let d=(m-6.5)/7,x=Math.sqrt(1-d*d);e.grid(16,1,(p,y)=>{let B=(2*y-1)*x,g=d+(p-.5)*.014,w=.218*(1-B*B-d*d),b=s.clone().addScaledVector(c,f*.7071*(B+g)).addScaledVector(a,f*.7071*(B-g)*l);b.y-=w,e.point(b,l===1?12098153:8874570,.94-.9*w)})}}function Ig(e,t,n,o){let{sin:i,cos:c}=Math,a=t.yaw+.27,A=t.f+.012,u=t.r-.095,h=n(A,u),f=(p,y,B)=>{let g=p*c(a)-B*i(a),w=p*i(a)+B*c(a);return ve(A+g,h+y+g*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),u+w)},s=0;function l(p,y,B,g,w,b,r,v=0){let E=[],I=[g,w,b],C=I.indexOf(Math.max(g,w,b)),Q=r!==m&&++s;for(let R of[-.5,.5])for(let T of[-.5,.5])for(let M of[-.5,.5])E.push(f(p+R*g*c(v)-T*w*i(v),y+T*w*c(v)+R*g*i(v),B+M*b));for(let[R,T,M,S,k]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[R,T,M,S].map(_=>{let L=e.point(E[_],r,k),F=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((D,z)=>D*I[z]);return Q&&(o[L]=[F[C]-20-s*.37%5,F[0]+F[1]+F[2]-F[C]+s*.119]),L}))}let m=13542229,d=9852985,x=14064221;l(0,.078,0,.302,.16,.51,7357482),l(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let y=0;y<3;y++)l(.15*p,.038+y*.07,0,.022,.068,.52,[9918519,11627583,11100219][y]);l(.15*p,.217,0,.025,.012,.524,x),l(0,.114,.255*p,.3,.212,.023,d),l(0,.217,.255*p,.3,.014,.025,x),l(.191,.362,p*.249,.041,.298,.028,x,-.23),l(-.163,.105,p*.218,.008,.193,.027,5850170);for(let y of[.038,.165])e.tube(f(-.166,y,p*.218),f(-.172,y,p*.218),.006,.006,m,6);l(.145,.22,.175*p,.038,.025,.056,m)}l(.202,.362,0,.024,.3,.518,d,-.23),l(.221,.508,0,.052,.02,.52,x,-.23),l(-.17,.169,0,.018,.061,.052,m),l(-.182,.173,0,.012,.023,.031,7755321),l(-.012,.2,.018,.276,.058,.013,x);for(let[p,y,B]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,w,b,r]of[[.171,.012,.059,x],[.183,.068,.048,B],[.251,.01,.059,x],[.261,.002,.013,5714463]])e.tube(f(p,g,y),f(p,g+w,y),b,b,r,12);for(let p=0;p<3;p++){let y=p*.075-.075;e.tube(f(y,.199,.056),f(y,.199,.216),.006,.006,x,5),e.tube(f(y,.199,.081),f(y,.199,.135),.009,.031,16178867),e.tube(f(y,.199,.135),f(y,.199,.173),.031,.008,p===1?14719551:12273200)}}function Cg(e,t,n,o){let{sin:i,cos:c}=Math,a=15785138,A=3693920,u=7619623,h=[[.09,0,A],[.117,.01,A],[.132,.036,a],[.139,.107,a],[.125,.172,a],[.096,.197,a],[.102,.201,A],[.101,.21,A],[.09,.216,a],[.062,.23,a],[0,.235,a]];e.grid(h.length-1,28,(f,s,l,m)=>{let[d,x,p]=h[m],y=-f*bt;e.point(ve(t+d*c(y),n+x,o+d*i(y)),p,.91+.16*c(y)+.07*i(2*y))}),e.tube(ve(t,n+.228,o),ve(t,n+.256,o),.015,.019,u),e.blob(t,n+.261,o,.035,.015,.035,u),e.grid(12,12,(f,s)=>{let l=f*bt,m=.052-.032*s+.006*s**12;e.point(ve(t-.091-.144*s+.69*m*i(l),n+.073+.13*s-.021*i(bt*s)+.73*m*i(l),o+m*c(l)),s>.95?A:a,.92+.14*i(l))}),e.tube(ve(t-.235,n+.203,o),ve(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(f,s)=>{let l=Math.PI*s,m=bt*f,d=s>.33&&s<.67,x=d?.017:.006;e.point(ve(t+c(m)*x,n+.15+(.209+x*i(m))*i(l),o+(.132+x*i(m))*c(l)),d?u:A,.91+.22*i(m))})}var fo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},Xo={creel:{f:-.05,r:-(fo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},N0=(e,t,n)=>Math.max(t,Math.min(n,e));function ou(e,t,n,o,i,c,a=.09){let A=Math.cos(o),u=Math.sin(o),h=[];for(let[x,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let y=x*c/2,B=p*i/2;h.push({lf:y,lr:B,g:e(t+y*A-B*u,n+y*u+B*A)})}let f=(h[1].g+h[2].g-(h[0].g+h[3].g))/(2*c),s=(h[2].g+h[3].g-(h[0].g+h[1].g))/(2*i),l=N0(Math.atan(f),-a,a),m=N0(Math.atan(s),-a,a),d=-1/0;for(let x of h)d=Math.max(d,x.g-(x.lf*Math.tan(l)+x.lr*Math.tan(m)));return{f:t,r:n,y:d,yaw:o,tiltF:l,tiltR:m}}function nu(e,t=.02){let n=fo.log,o={},i=(s,l)=>{let m=-1/0;for(let d=0;d<=8;d++){let x=s+(l-s)*d/8;m=Math.max(m,e(0,x))}return m},c=i(-n.len/2,0),a=i(0,n.len/2),A=c+n.axisUp-n.sink,u=a+n.axisUp-n.sink,h=Math.atan2(u-A,n.len/2),f=(A+u)/2;o.log={f:0,r:0,y:f-n.axisUp,pitch:h,axisY:f},o.seat={f:0,r:0,y:f+n.r},o.creel=ou(e,Xo.creel.f,Xo.creel.r,Xo.creel.yaw,fo.creel.w,fo.creel.d),o.kit=ou(e,Xo.kit.f,Xo.kit.r,Xo.kit.yaw,fo.kit.w,fo.kit.d);{let s=fo.net,l=-(n.len/2-s.hoop/2+.13),m=n.r+s.handleR,d=s.rests,x=Math.hypot(d,m),p=d,y=e(-p,l),B=f-y;for(let r=0;r<6;r++)p=Math.sqrt(Math.max(.01,x*x-B*B)),y=e(-p,l),B=f-y;let g=Math.atan2(B,p),w=Math.asin(N0(m/x,-1,1)),b=g+w;o.net={butt:{f:-p,r:l,y},up:b,toward:1,hoop:s.hoop,handle:s.handle,reach:d,contact:{f:-p+d*Math.cos(b),y:y+d*Math.sin(b)}}}{let s=fo.rod,l=.62,m={f:.35,r:l},d={f:1.4,r:l+.28},x=e(m.f,m.r),p=e(d.f,d.r),y={f:m.f-.05,r:m.r-.01,y:x+s.butt},B={f:d.f,r:d.r,y:p+s.rest},g=Math.hypot(B.f-y.f,B.r-y.r),w=B.y-y.y,b=Math.atan2(w,g),r=Math.atan2(B.r-y.r,B.f-y.f),v=Math.hypot(g,w)/s.len,E=C=>{let Q=C*s.len,R=Math.max(0,C-v),T=.06*R*R/(1-v)**2;return{f:y.f+Math.cos(b)*Math.cos(r)*Q,r:y.r+Math.cos(b)*Math.sin(r)*Q,y:y.y+Math.sin(b)*Q-T}};o.rod={butt:y,pitch:b,az:r,atRest:v,len:s.len,at:E,tip:E(1)},o.rests=[m,d].map((C,Q)=>{let R=Math.hypot(C.f-y.f,C.r-y.r)/Math.cos(b)/s.len,T=E(R),M=Q?p:x;return{f:T.f,r:T.r,g:M,u:R,h:T.y-M-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-s.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Et,cos:so,PI:wo,min:Ms,max:Jr,abs:Qs}=Math,Wo=wo*2,En=(e,t,n)=>new Y(e,t,n),Ss=(e,t,n)=>e+(t-e)*n,jr=(e,t,n)=>{let o=Ms(1,Jr(0,(n-e)/(t-e)));return o*o*(3-2*o)},ru=0,au=1,Vi=3,P0=4,Sg=5,su=6,G0=7,yr=fo.log.len/2,Mg=fo.log.r,Qg=e=>-yr+.03+.014*Et(2*e+.6)+.008*Et(5*e+2),Rg=e=>yr-.026+.01*Et(4*e)+.006*Et(9*e+1);function iu(e,t){let n=Jr(0,so(t)),o=Jr(0,-so(t)),i=Jr(0,e),c=jr(2.35,2.05,Qs(t))*jr(-.2,-.12,e)*jr(.62,.56,e),a=1-.75*c,A=Jr(jr(-.012,.012,Qg(t)-e),jr(-.012,.012,e-Rg(t)));return Mg+.01*i+.08*i*i+.014*n*jr(-.45,-.1,e)+.024*o*o-.01*A-.009*c*jr(.35,.9,Qs(t))+a*(.005*Et(3*t+1.3+e*2.1)+.003*Et(5*t-e*3.4)+(1-A)*.005*Et(t*23+2.2*Et(e*7+t*2))*(.4+.6*Et(e*11+t*5)**2))}var U0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},xr=e=>{let t=e/U0.rim;return Ss(.176,.214,t)+.064*Et(wo*Ms(1,t**.8))**.9-.006};function kg(e){let t=yi(),n=e.log.pitch,o=En(0,Et(n),so(n)),i=En(0,so(n),-Et(n)),c=En(0,e.log.axisY,0),a=(g,w,b)=>{let r=c.clone().addScaledVector(o,g).addScaledVector(i,b*so(w));return r.x+=b*Et(w),[r.x,r.y,r.z]},A=e.creel,u=En(so(A.yaw),Math.tan(A.tiltF),Et(A.yaw)).normalize(),h=En(-Et(A.yaw),Math.tan(A.tiltR),so(A.yaw)).normalize(),f=h.clone().cross(u).normalize(),s=u.clone().cross(f).normalize(),l=s.clone().cross(f),m=(g,w,b)=>{let r=En(A.f,A.y,A.r).addScaledVector(s,w*so(g)).addScaledVector(f,b).addScaledVector(l,w*Et(g));return[r.x,r.y,r.z]},d=Math.atan2(-l.x*.85-l.z*-.3,-s.x*.85-s.z*-.3),x=g=>{let w=(Q,R,T)=>{let M=t.count;return t.net(Q,R,T),M};t.id=0,w(g?40:8,g?68:16,(Q,R)=>{let T=Ss(-yr,yr,R),M=Q*Wo-wo;t.put(a(T,M,iu(T,M)),T,M,ru)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(g?3:1,g?48:16,(R,T)=>{let M=R*Wo*-Q-wo,S=iu(Q*yr,M)*T;t.put(a(Q*(yr+.0012*(1-T)*Et(M*3)),M,S),S*Et(M),S*so(M),au)});{let Q=[-.34,2.36,.19],R=En(...a(-.42,2.36,.6)).sub(En(...a(...Q))).normalize(),T=a(...Q),M=g?16:6;t.id=2,t.turned(T,[R.x,R.y,R.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],ru,M,S=>1+.05*Et(3*S+1)),t.id=3,t.turned(T,[R.x,R.y,R.z],[[.15,.036],[.1515,.018],[.151,2e-4]],au+.5,M)}let{rim:v,stakes:E,rows:I}=U0;t.id=0,t.net(g?6:3,g?28:12,(Q,R)=>{let T=Ss(.004,v,R);t.put(m(-Q*Wo,xr(T)-.0085,T),Q,R,g?Sg:Vi+.5)});let C=Q=>v+.01+U0.lid*(1-(Q/.222)**2);if(!g)t.net(3,12,(Q,R)=>{let T=.226*(1-R);t.put(m(-Q*Wo,T,C(T)),Q,R,Vi+.5)});else{let Q=(v-.016)/I,R=2,T=2,M=(_,L,F,D,z,N)=>{t.id=_,t.net(R,D,(P,H)=>{let G=P*Wo,U=so(wo*(E*P+_)),W=(H-.5)*wo,[V,K,O,X]=F,re=N*U;t.put(m(-G,V(K)+(O?re+.0052*so(W):z*Et(W)*.5),K+(O?Et(W)*z*.56:0)+(O?0:re+.005*so(W))),P*V(K)*Wo,H,Vi+.49*(.5+.5*U))})};for(let _=0;_<I;_++)M(_,0,[xr,.01+Q*(_+.5),1,0],E*T,Q,.0042);for(let _=0;_<E;_++){let L=-_/E*Wo;t.id=_,t.cord(Array.from({length:6},(F,D)=>{let z=.004+(v-.004)*D/5;return m(L,xr(z),z)}),.004,P0,4)}for(let[_,L,F,D]of[[xr(v)-.001,v+.001,.0068,15],[.224,v+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(N,P)=>{let H=P/72*Wo,G=H*D+z*Wo/3;return m(-H,_+F*.72*so(G),L+F*.72*Et(G))}),F*.78,P0,3);for(let _=0;_<12;_++){let L=.216-_*.0172;t.id=60+_,t.net(2,E*T,(F,D)=>{let z=F*Wo,N=so(wo*(E*F+_)),P=(D-.5)*wo,H=Jr(.002,L+Et(P)*.0098);t.put(m(-z,H,C(L)+.0034*N*Ms(1,L/.06)+.0046*so(P)+(L-H)*.3),F*L*Wo,D,Vi+.49*(.5+.5*N))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(L,F)=>{let D=F/32,z=.01+.056*Et(wo*D)**.62,N=(D-.5)*.17,P=D*26+_*wo,H=d+wo/2,G=.0052*so(P),U=C(Qs(N))-.008+z+.0052*Et(P);return m(H+Math.atan2(G,N),Math.hypot(N,G),U)}),.0052,P0,5);let S=(_,L,F,D)=>{t.id=D;let z=_.length-1,N=0,P=_.map(H=>En(...H));t.net(z,5,(H,G,U,W)=>{let V=P[Ms(z,W+1)].clone().sub(P[Jr(0,W-1)]).normalize(),K=En(A.f,A.y+.2,A.r),O=P[W].clone().sub(K);O.addScaledVector(V,-O.dot(V)).normalize();let X=V.clone().cross(O);!U&&W&&(N+=P[W].distanceTo(P[W-1]));let[re,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][U],ce=P[W].clone().addScaledVector(X,re*L).addScaledVector(O,ee);t.put([ce.x,ce.y,ce.z],N,re,F)})},k=[];for(let _=0;_<=26;_++){let L=Ss(-.222,.222,_/26);k.push(m(L<0?d+wo:d,Qs(L),C(Qs(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=v-_;k.push(m(d,xr(Ms(L,v))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}S(k,.0135,su,0);{let _=v-.063,L=xr(_)+.015,F=.0205/L,D=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(D.map(([z,N])=>m(d+z,L,_+N)),.0021,G0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([z,N])=>m(d+z,L+.0022,_+N)),.0014,G0,5)}S(Array.from({length:41},(_,L)=>{let F=L/40,D=d+Ss(-1.62,1.5,F),z=v-.017-.225*Et(wo*F)**.75-.018*F;return m(D,xr(z)+.011+.006*Et(wo*F),z)}),.0125,su,1);for(let[_,L]of[[d-1.62,v-.017],[d+1.5,v-.035]])t.id=1,t.cord(Array.from({length:17},(F,D)=>{let z=D/16*Wo;return m(_+so(z)*.0165/.22,xr(L)+.0125,L+Et(z)*.0165)}),.0023,G0,6)}};x(!0);let p=t.index.length;x(!1);let y=t.mesh("","",null,"","").geometry,B=y.index.array;return{geometry:y,near:new Ge(B.slice(0,p),1),far:new Ge(B.slice(p),1)}}function cu(e,t,n){let{geometry:o,near:i,far:c}=kg(t),a=new ft({side:lt,fog:!0});o.setIndex(i),a.name="log-and-creel",n(a);let A=a.onBeforeCompile,u=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(f,s)=>{A.call(a,f,s),f.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),f.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Tg+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},a.customProgramCacheKey=()=>u()+"|log-and-creel";let h=new Ce(o,a);return h.name="The log and the creel",h.position.set(e.x,0,e.z),h.castShadow=!0,h.receiveShadow=!1,h.userData.lod={near:i,far:c,on:"near"},h}var Tg=`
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
    float to = -${(yr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(yr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var It={x:42.45,z:-12.6},bn={x0:It.x-4.5,x1:It.x+9.5,z0:It.z-12,z1:It.z+12},lu=fo.log.len/2,$o={f:.42,r:.32,w:.28},W0={f:2.6,r:.15,w:.45},Rs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Dg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${It.x.toFixed(3)}, ${It.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-lu).toFixed(3)}), vec2(0.0, ${lu.toFixed(3)})) - ${(fo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Rs(Xo.creel)}), dKit = length(q - ${Rs(Xo.kit)});
  float dPath = stationSeg(q, vec2(${$o.f}, 0.0), vec2(${W0.f}, ${W0.r})) - ${W0.w};
  vec2 rug = abs(q - ${Rs(Uo)}) - vec2(${Uo.halfF}, ${Uo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${$o.f}, ${-$o.r}), vec2(${$o.f}, ${$o.r})) - ${$o.w},
              min(dRug,min(dCreel - ${(fo.creel.w/2+.02).toFixed(3)}, dKit - ${(fo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,O0=(e,t,n,o,i,c)=>{let a=i-n,A=c-o,u=Math.max(0,Math.min(1,((e-n)*a+(t-o)*A)/(a*a+A*A)));return Math.hypot(e-n-a*u,t-o-A*u)};function zg(e,t){let n=O0(e,t,$o.f,-$o.r,$o.f,$o.r)-$o.w,o=O0(e,t,-.21,.55,2.3,-.09)-.18,i=O0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,i)+.08)/.5)))}var _g="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",fu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Au="// STATION_ROOT_SCALE";function uu({scene:e,light:t,water:n=.02,time:o={value:0}}){let i=(w,b,r)=>new Y(It.x+w,b,It.z+r),c=[],A=Math.ceil((bn.x1-bn.x0)/.5),u=Math.ceil((bn.z1-bn.z0)/.5),h=Array.from({length:A*u},()=>[]),f=(w,b)=>[Math.floor((w-bn.x0)/.5),Math.floor((b-bn.z0)/.5)];function s(w){let b=w.geometry.attributes.position,r=w.geometry.index;if(!b)return;w.updateWorldMatrix(!0,!1);let v=[new Y,new Y,new Y],E=r?r.count:b.count;for(let I=0;I<E;I+=3){for(let F=0;F<3;F++)v[F].fromBufferAttribute(b,r?r.getX(I+F):I+F).applyMatrix4(w.matrixWorld);let C=Math.min(v[0].x,v[1].x,v[2].x),Q=Math.max(v[0].x,v[1].x,v[2].x),R=Math.min(v[0].z,v[1].z,v[2].z),T=Math.max(v[0].z,v[1].z,v[2].z);if(Q<bn.x0||C>bn.x1||T<bn.z0||R>bn.z1)continue;let M=c.length;c.push(v.map(F=>[F.x,F.y,F.z]));let[S,k]=f(C,R),[_,L]=f(Q,T);for(let F=Math.max(0,S);F<=Math.min(A-1,_);F++)for(let D=Math.max(0,k);D<=Math.min(u-1,L);D++)h[D*A+F].push(M)}}function l(w,b,r=!1){let[v,E]=f(w,b);if(v<0||E<0||v>=A||E>=u)return r?n:null;let I=-1/0,C=1/0,Q=n;for(let R of h[E*A+v]){let[T,M,S]=c[R],k=(M[2]-S[2])*(T[0]-S[0])+(S[0]-M[0])*(T[2]-S[2]);if(Math.abs(k)>1e-12){let _=((M[2]-S[2])*(w-S[0])+(S[0]-M[0])*(b-S[2]))/k,L=((S[2]-T[2])*(w-S[0])+(T[0]-S[0])*(b-S[2]))/k,F=1-_-L;_>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,_*T[1]+L*M[1]+F*S[1]))}if(r)for(let _ of c[R]){let L=(_[0]-w)**2+(_[2]-b)**2;L<C&&(C=L,Q=_[1])}}return I>-1/0?I:r?Q:null}let m=(w,b)=>l(w,b,!0),d=(w,b=16777215)=>{let r=new ft({map:w,color:b,side:lt,fog:!0});return t(r),r},x=(w,b)=>{let r=[],v=[],E=[],I=[],C=new Y,Q=new fr;for(let S of b)S.updateMatrixWorld(!0),S.traverse(k=>{if(!k.isMesh)return;let{position:_,normal:L}=k.geometry.attributes,F=r.length/3,D=k.material.color;Q.getNormalMatrix(k.matrixWorld);for(let z=0;z<_.count;z++)r.push(...C.fromBufferAttribute(_,z).applyMatrix4(k.matrixWorld)),v.push(...C.fromBufferAttribute(L,z).applyMatrix3(Q).normalize()),E.push(D.r,D.g,D.b);for(let z of k.geometry.index.array)I.push(F+z);k.geometry.dispose()});let R=new st;R.setIndex(I),R.setAttribute("position",new _e(r,3)),R.setAttribute("normal",new _e(v,3)),R.setAttribute("color",new _e(E,3));let T=d(null);T.vertexColors=!0;let M=new Ce(R,T);return M.name=w,M},p=new Vt;p.name="fishing_station";async function y(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let w=nu((F,D)=>m(It.x+F,It.z+D),n);p.add(g.seat=cu(It,w,t));let b=xA({material:F=>new ft({...F,fog:!0}),light:t});b.draw((F,D)=>{let z=w.rod.at(F);return D.set(It.x+z.f,z.y,It.z+z.r)});let r=new Vt,v=new ft({color:7230779}),E=w.rod.az,I=new Y(-Math.sin(E),0,Math.cos(E));for(let F of w.rests){let D=i(F.f,F.g+F.h,F.r),z=new Ce(new Ut(.011,.014,F.h+.1,6),v);z.position.copy(D).add(new Y(0,-(F.h+.1)/2,0)),r.add(z);for(let N of[-1,1]){let P=new Y(0,1,0).addScaledVector(I,N*.75).normalize(),H=new Ce(new Ut(.006,.009,.07,5),v);H.position.copy(D).addScaledVector(P,.035),H.quaternion.setFromUnitVectors(new Y(0,1,0),P),r.add(H)}}let C=new aA(new st().setFromPoints(w.line.pts.map(F=>i(F.f,F.y,F.r))),new rA({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=new Vt,R=new Ce(new dr(1,18,12),new ft({color:16052195}));R.scale.set(.03,.065,.03),R.position.y=0;let T=new Ce(new Ut(.006,.009,.075,8),new ft({color:14704687}));T.position.y=.1,Q.add(R,T),Q.position.copy(i(w.float.f,w.float.y,w.float.r));let M=b.group.children[0];b.group.remove(M);let S=x("rod_fittings",[b.group,Q]),k=x("rod_rests",[r]);for(let F of[M,S,k])F.castShadow=!0;M.frustumCulled=!0,p.add(M,S,k,C),g.resting=[M,S,C];let _=[],L=[];for(let F of c){let D=F.map(z=>zg(z[0]-It.x,z[2]-It.z));if(!(Math.max(...D)<.01&&!F.some(z=>Math.abs(z[0]-It.x)<2.2&&Math.abs(z[2]-It.z)<2.1)))for(let z=0;z<3;z++)_.push(F[z][0],F[z][1]+.012,F[z][2]),L.push(D[z])}if(_.length){let F=new st;F.setAttribute("position",new _e(_,3)),F.setAttribute("aWorn",new _e(L,1)),F.computeVertexNormals();let D=new ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(D);let z=D.onBeforeCompile,N=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(H,G)=>{z.call(D,H,G),H.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),H.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${It.x},${It.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Rs(Uo)}) - vec2(${Uo.halfF},${Uo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Rs(Xo.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>N()+"|worn";let P=new Ce(F,D);P.renderOrder=1,p.add(P)}return g.picnic=tu(It,m,w,t),p.add(eu(It,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=w,console.info(`station: seat ${w.seat.y.toFixed(2)} m (${(w.seat.y-m(It.x,It.z)).toFixed(2)} over the turf), log pitched ${(w.log.pitch*57.3).toFixed(1)} deg, net at ${(w.net.up*57.3).toFixed(0)} deg, rod ${(w.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),w}function B(w,b=()=>null){let r=0,v=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,R=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(T,M)=>{Q.call(I,T,M);for(let[S,k]of C){if(!T.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",I.name||I.type,S);continue}T.vertexShader=T.vertexShader.replace(S,S+k)}T.vertexShader=Dg+T.vertexShader,C[0][0]===Au&&T.fragmentShader?.includes("vEntryRest")&&(T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${It.x}, ${It.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>R()+"|station",I.needsUpdate=!0,r++},E=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return w.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let Q of[I.material,b(I.material)])v(Q,[[Au,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[_g," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(v(I.material,[[fu,E]]),v(I.customDepthMaterial,[[fu,E]]))}),r}let g={sampleGround:s,build:y,clearMeadow:B,ground:m,turfAt:l,group:p,layout:null,resting:[],SEAT:It,footprint:{...It,rug:Uo,creel:Xo.creel}};return g}var du=`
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
`;var{sin:hu,cos:q0,tan:Lg,abs:Fg,min:Ki,max:Hg}=Math,Dt=(e,t,n)=>new Y(e,t,n),Ka=.3176,Yi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),mu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),On={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},wr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Kt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},qn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Ng=90,Pg=hr;function pu(e=Dt(1,1,1),t=!1,n=()=>Kt.foot){let{piece:o,bolt:i,mesh:c}=Sa(e,t,Ng),a=Dt(1,0,0),A=Dt(0,q0(Ka),-hu(Ka));Yi.forEach((s,l)=>o(1+l,Dt(-s.l+.004*l,s.y,s.z),Dt(s.l-.003*l,s.y,s.z),Dt(0,0,1),s.w,s.t,{r:.014,rows:26,dark:(m,d,x,p)=>{let y=p>.3?l<2:p<-.3?l>0:!1,B=(d+s.t)/(2*s.t);return(y?1-.72*Ki(1,B*1.8):1)*(d>0?.72:1)}})),mu.forEach((s,l)=>o(4+l,Dt(-s.l,s.y,s.z),Dt(s.l,s.y,s.z),A,s.w,s.t,{r:.014,rows:l?26:46,dark:(m,d,x,p)=>p<-.3&&l<2?.62:p>.3&&l>0?.8:1}));for(let s of[-1,1]){let l=Lg(Ka),m=d=>Dt(s*On.x,d,On.z0-l*1.013*d);o(s>0?7:8,m(On.y[0]),m(On.y[1]),a,On.w,On.t,{rows:14,r:.013,dark:(d,x,p,y,B)=>((On.y[0]+On.y[1])/2+p*q0(Ka)<-.1?.72:1)*(B<-.3||B>.3?1:.94)}),o(s>0?9:10,Dt(s*wr.x,wr.y,wr.z[0]),Dt(s*wr.x,wr.y,wr.z[1]),a,wr.w,wr.t,{rows:8,dark:()=>.62}),Kt.z.forEach(([d,x],p)=>{let y=b=>Dt(s*Kt.x,b,d+x*(Kt.from-b)),B=()=>{let b=Kt.foot;for(let r=0;r<4;r++)b=Hg(Kt.foot-.6,Ki(Kt.foot,n(s*Kt.x,d+x*(Kt.from-b))-.05));return b},g=B(),w=y(Kt.top).distanceTo(y(g))/2;o(11+p*2+(s>0?0:1),y(Kt.top),y(g),a,Kt.w,Kt.t,{rows:8,r:.013,dark:(b,r,v)=>.66+.34*Ki(1,(v+w)/.1)})}),o(s>0?15:16,Dt(s*qn.x,qn.y,qn.z[0]),Dt(s*qn.x,qn.y,qn.z[1]),a,qn.w,qn.t,{rows:7,r:.01,caps:[0,0],dark:(d,x,p)=>.7+.3*Ki(1,(.2875-Fg(p)-.055)/.05)})}let u=0,h=Dt(0,hu(Ka),q0(Ka));for(let s of[-1,1]){for(let[l,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of m)i(Dt(s*(.872+.006*Pg(u)),Yi[l].y+Yi[l].t-4e-4,Yi[l].z+d),Dt(0,1,0),u++);mu.forEach((l,m)=>{for(let d of m<2?[-.055,.055]:[0])i(Dt(s*On.x,l.y,l.z).addScaledVector(A,d).addScaledVector(h,l.t-4e-4),h,u++)});for(let l of[-.288])for(let[m,d]of Kt.z)i(Dt(s*(Kt.x+Kt.w-4e-4),l,m+d*(Kt.from-l)),Dt(s,0,0),u++);for(let l of[-.119,.426])i(Dt(s*(Kt.x+Kt.w-4e-4),qn.y,l),Dt(s,0,0),u++)}let f=c();return f.computeBoundingSphere(),f.boundingBox=new ht(Dt(-1.081,-.841,-.567),Dt(1.08,.839,.564)).applyMatrix4(new nt().makeScale(1/e.x,1/e.y,1/e.z)),f}var gu=Ma+`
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
`;function vu(e,t,n,o,i){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:i,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function ji(e,t,n){let{x:o,z:i,plate:c,arm:a,hood:A,glass:u,cage:h,foot:f,end:s}=t;e.userData.lantern=t;let l=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),d="-lantern-"+JSON.stringify(t),x=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+d,e.onBeforeCompile=(p,y)=>{l(p,y),p.uniforms.uGardenBrush=lo(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${c} && gl_VertexID<${s}){
        float part=gl_VertexID<${a}?1.:gl_VertexID<${A}?2.:gl_VertexID<${u}?3.:
                   gl_VertexID<${h}?4.:gl_VertexID<${f}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),p.fragmentShader=`varying vec4 vLantern;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${i.toFixed(5)});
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
      #include <opaque_fragment>`)}}var{abs:Xr,sin:Ya,cos:xu,pow:yu,max:ks}=Math;function wu(e){let t=0;for(let n=0;n<e.count;n++){if(Xr(e.getY(n))>.002)continue;let o=e.getX(n),i=e.getZ(n),c=vt.x[o<0?0:1],a=vt.z[i<0?0:1];Xr(o-c)>.17||Xr(i-a)>.13||(e.setX(n,c+(o<0?.082:-.082)),e.setZ(n,a+(i<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Eu(e,t,n){let a=[],A=[],u=[];function h(d,x,p,y,B){let g=d*e*.5,w=x*n*.5,b=Xr(g),r=Xr(w),v=.082,E=ks(0,b-e*.5+v),I=ks(0,r-n*.5+v),C=1-v/ks(v,Math.sqrt(E*E+I*I)),Q=Math.exp(-10*(g-.034)*(g-.034)),R=yu(ks(0,x),6),T=(N,P)=>ks(0,1-Xr(g-N)/P),M=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),S=.0029*Ya(17*g+7*w)+.002*Ya(4*g-22*w+.7),k=yu(Xr(d),6),_=t*.5-y+S-.007*Q-.003*R-M*B,L=.0023*xu(32*g+3*w)+.003*Ya(12*g+7*w),F=g-d*(p+E*C)-d*k*(.006+.008*xu(14*w)+.002*Ya(19*w+_*74)),D=w-x*(p+I*C)-R*(.006+.01*Q+L+M*B*.69);a.push(F,_,D);let z=(.94+.027*Ya(16*g+3*x)+.034*Ya(3*g-8*w)+Q*.106)*(1-.27*M/.024)*(1+.092*B);return A.push(.52*z,.437*z,.32*z),a.length/3-1}for(let d=0;d<=16;d++)for(let x=0;x<=36;x++){let p=h(2*x/36-1,2*d/16-1,.034,0,0);!x||!d||(x===1&&d===1||x===36&&d===16?u.push(p-37-1,p-1,p,p-37-1,p,p-37):u.push(p-37-1,p-1,p-37,p-37,p-1,p))}let f=[];for(let d=0;d<36;d++)f.push(d);for(let d=0;d<16;d++)f.push(d*37+36);for(let d=36;d>0;d--)f.push(592+d);for(let d=16;d>0;d--)f.push(d*37);let s=f;for(let[d,x,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let y=f.map(B=>h(2*(B%37)/36-1,2*Math.floor(B/37)/16-1,d,x,p));for(let B=0;B<y.length;B++){let g=(B+1)%y.length;u.push(s[B],s[g],y[B],s[g],y[g],y[B])}s=y}let l=h(0,0,0,t,0);for(let d=0;d<s.length;d++)u.push(s[d],s[(d+1)%s.length],l);let m=new st;return m.setAttribute("position",new _e(a,3)),m.setAttribute("color",new _e(A,3)),m.setIndex(u),m.computeVertexNormals(),m}function bu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=lo(),o.vertexShader=`varying vec3 vStone;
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
}`;var Gg=`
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
}`,Ug=`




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
}`;function Ji(e,t,n,o,i,c=null,a=!1){let A=a&&e.userData?.lantern;e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uGardenSun:t,uGardenLive:i,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(u.uniforms.uTimber=xo(),u.vertexShader=`varying vec3 vPlank;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),u.fragmentShader=Go+Bu+Ug+Gg+`varying vec3 vPlank;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${A?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(u.uniforms.uGardenBrush=lo()),c&&(u.uniforms.uSillFlowerDetail={value:c},u.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),u.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+u.fragmentShader),u.vertexShader=u.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),u.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+u.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),u.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+u.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v537-"+!!c+"-"+a,A&&ji(e,A,!1)}var Wg=`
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
`;function Iu(e,t,n,o){let i=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{i(a),e.isMeshDepthMaterial||OA(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=Wg+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var Og=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],qg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Vg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),Kg=new Set(["tree"]),eo=new Set(Og.filter(e=>!qg.has(e)&&(!Kg.has(e)||Vg.has(e)))),Cu=[...eo].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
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
`,Er=16,Zo={rect:{value:Array.from({length:Er},()=>new pt(0,0,-1,-1))},wall:{value:new Float32Array(Er).fill(-9)},kind:{value:new Float32Array(Er)},n:0};function Su(e,t=!1,n=-3.52,o=1.47){if(Zo.n>=Er)return;let i=e.max.x-e.min.x,c=e.max.z-e.min.z,a=Zo.n++;c<i?(Zo.rect.value[a].set(e.min.x,e.min.y,e.max.x,e.max.y),Zo.wall.value[a]=e.min.z>n?0:1):(Zo.rect.value[a].set(-e.max.z,e.min.y,-e.min.z,e.max.y),Zo.wall.value[a]=e.min.x<o?2:3),Zo.kind.value[a]=t?1:0}var Mu=`uniform vec4 uHwOpen[${Er}]; uniform float uHwOpenWall[${Er}], uHwOpenKind[${Er}];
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
    for(int i=0;i<${Er};i++){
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
}`,Yg=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,jg=`{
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
}`;function Du(e,t){let n=new Le(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0]));e.onBeforeCompile=o=>{o.uniforms.uTimber=xo(),o.uniforms.uDoorSize={value:n},o.vertexShader=`varying vec3 vDoorEye;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),o.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+Go+$r+Yg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+jg)},e.customProgramCacheKey=()=>"door-light-v469"}var zu=eo.has("house");function _u(e,t,n,o,i,c,a=!1){let A=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uChimneySun:n,uChimneyLive:c,uChimneyLit:{value:A(a?[103,106,98]:zu?[152,120,92]:[169,155,128])},uChimneyShade:{value:A(a?[43,47,43]:zu?[54,41,26]:[49,54,45])},uChimneyMedian:{value:A(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),u.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),u.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+$r+i+u.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Tu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+a}var To=.05,Vn=800,ja=720,Ja=-12,Ts=-20,{smoothstep:Lu}=St;function Ds(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function zs(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Fu(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(Vn*ja*2);function i(h,f,s,l,m){let d=(h-Ja)/To-.5,x=(f-Ts)/To-.5;for(let p=Math.max(0,Math.ceil(x-11));p<=Math.min(ja-1,x+11);p++)for(let y=Math.max(0,Math.ceil(d-11));y<=Math.min(Vn-1,d+11);y++){let B=(y-d)*To,g=(p-x)*To,w=B*s+g*l,b=g*s-B*l,r=1-w*w*20-b*b*64,v=1-w*w*3.45-b*b*5.4,E=2*(p*Vn+y);r>0&&(o[E]+=m*r*r),v>0&&(o[E+1]+=m*v*v)}}for(let[h,f]of e.entries()){let s=0,l=f.slice(1).map(([x,p],y)=>{let[B,g]=f[y],w=x-B,b=p-g,r=Math.hypot(w,b);return s+=r,{x:B,z:g,u:w/r,v:b/r,start:s-r,end:s}}),m=[132,48,138][h],d=[4.3,3.1,1.35][h];for(let x=0;x<m;x++){let p=x%9===0,y=(n()+n()+n()-1.5)*.78+(p?(x%2?1:-1)*1.13:0),B=6.283*n(),g=.51+.21*n(),w=x%2?1:-1,b=0,r=s-n()**2*d;for(let v=n()*g;v<r;v+=g+.11*(n()-.5)){for(;v>l[b].end;)b++;let E=l[b],I=v-E.start,C=h===1?0:1-Lu(v,.15,2.2),Q=zs(v,h)+.3*C,R=y+.19*Math.sin(B+v*1.12)+.13*(n()-.5),T=Ds(v,h)+Q*R+w*(.068+.042*n()),M=E.x+I*E.u-T*E.v,S=E.z+I*E.v+T*E.u;i(M,S,E.u,E.v,(p?.72:1)*(1-Lu(v,r-.85,r))),w=-w}}}let c=new Uint8Array(o.length);for(let h=0;h<o.length;h+=2)o[h+1]&&(c[h]=Math.round(255*(1-Math.exp(-.154*o[h]))),c[h+1]=Math.round(255*(1-Math.exp(-.027*o[h+1]))));for(let h=Math.floor((11-Ts)/To);h<ja;h++){let f=Ts+(h+.5)*To;for(let s=Math.floor((9-Ja)/To);s<(12-Ja)/To;s++){let l=Ja+(s+.5)*To,m=Q1(l,f);if(!m)continue;let d=2*(h*Vn+s);c[d]=Math.max(c[d],Math.round(255*.73*m)),c[d+1]=Math.max(c[d+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let a=new Po(c,Vn,ja,ir);a.minFilter=a.magFilter=Gt,a.needsUpdate=!0;let A=new pt(Ja,Ts,To*Vn,To*ja);function u(h,f,s=0){let l=(h-Ja)/To-.5,m=(f-Ts)/To-.5,d=Math.floor(l),x=Math.floor(m);if(d<0||x<0||d>=Vn-1||x>=ja-1)return 0;let p=(x*Vn+d)*2+s,y=p+2*Vn;return((c[p]*(1-l+d)+c[p+2]*(l-d))*(1-m+x)+(c[y]*(1-l+d)+c[y+2]*(l-d))*(m-x))/255}return{texture:a,frame:A,sample:u}}var Hu=eo.has("ground"),Nu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Pu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Gu=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Jg(e,{N:t,x0:n,z0:o,cw:i,ch:c}){let A=7.839999999999999;for(let u of[Nu,Gu,Pu])for(let h=1;h<u.length;h++){let[f,s]=u[h-1],[l,m]=u[h],d=l-f,x=m-s,p=d*d+x*x,y=Math.max(0,Math.floor((Math.min(f,l)-2.8-n)/i)),B=Math.min(t-1,Math.ceil((Math.max(f,l)+2.8-n)/i)),g=Math.max(0,Math.floor((Math.min(s,m)-2.8-o)/c)),w=Math.min(t-1,Math.ceil((Math.max(s,m)+2.8-o)/c));for(let b=g;b<=w;b++){let r=o+b*c-s;for(let v=y;v<=B;v++){let E=n+v*i-f,I=Math.max(0,Math.min(1,(E*d+r*x)/p)),C=E-I*d,Q=r-I*x,R=C*C+Q*Q;if(R>=A)continue;let T=(b*t+v)*4;e[T]=Math.max(e[T],Math.round(255*(1-Xa(1.6,2.8,Math.sqrt(R)))))}}}}var Xa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Xg(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function V0(e,t,n,o=0,i=0){let{N:c,x0:a,z0:A,cw:u,ch:h}=e;function f(d,x,p,y){let B=new Int32Array(c),g=new Float64Array(c),w=Math.floor(d*p+y);for(let b=0;b<c;b++){let r=(d+b*x)*p+y,v=Math.floor(r),E=r-v;B[b]=v-w,g[b]=E*E*(3-2*E)}return{first:w,index:B,weight:g,n:B[c-1]+2}}let s=f(a,u,t,o),l=f(A,h,n,i),m=new Float64Array(s.n*l.n);for(let d=0;d<l.n;d++)for(let x=0;x<s.n;x++)m[x+d*s.n]=Xg(s.first+x,l.first+d);return(d,x)=>{let p=s.index[d]+l.index[x]*s.n,y=s.weight[d],B=l.weight[x],g=m[p]*(1-y)+m[p+1]*y,w=m[p+s.n]*(1-y)+m[p+s.n+1]*y;return g*(1-B)+w*B}}function $g({N:e,cw:t,ch:n,h:o},i,c,a){let A=(t+n)*.25,u=Math.max(t,n);for(let h=0,f=0;h<e;h++)for(let s=0;s<e;s++,f++){let l=a[f]-c[f],m=Math.abs(l),d=l-Math.sign(l)*Math.min(A,m*.5);if(m<2*u&&s>0&&s<e-1&&h>0&&h<e-1){let x=(o[f+1]-o[f-1])/(2*t),p=(o[f+e]-o[f-e])/(2*n),y=Math.sqrt(x*x+p*p);if(y>.001){let B=Math.max(-m,Math.min(m,(i-o[f])/y));d+=(B-d)*(1-Xa(u,2*u,m))}}a[f]=Math.max(-8,Math.min(8,d))}return a}function Uu(e,t=.02,n={}){let{N:o,x0:i,z0:c,cw:a,ch:A,h:u}=e,h=Math.hypot(a,A),f=b=>{let r=new Float32Array(o*o);for(let v=0;v<o*o;v++)r[v]=b(v)?1e9:0;for(let v=0;v<o;v++)for(let E=0;E<o;E++){let I=v*o+E;if(!r[I])continue;let C=r[I];E>0&&(C=Math.min(C,r[I-1]+a)),v>0&&(C=Math.min(C,r[I-o]+A),E>0&&(C=Math.min(C,r[I-o-1]+h)),E<o-1&&(C=Math.min(C,r[I-o+1]+h))),r[I]=C}for(let v=o-1;v>=0;v--)for(let E=o-1;E>=0;E--){let I=v*o+E;if(!r[I])continue;let C=r[I];E<o-1&&(C=Math.min(C,r[I+1]+a)),v<o-1&&(C=Math.min(C,r[I+o]+A),E<o-1&&(C=Math.min(C,r[I+o+1]+h)),E>0&&(C=Math.min(C,r[I+o-1]+h))),r[I]=C}return r},s=f(b=>u[b]>t),l=f(b=>!(u[b]>t)),m=$g(e,t,s,l),d=new Uint8Array(o*o*4);Jg(d,e);let x=V0(e,.075,.15,1.3,2.1),p=V0(e,.17,.3,5,9),y=eo.has("band")?V0(e,.3,.3):null;for(let b=0;b<o;b++)for(let r=0;r<o;r++){let v=b*o+r,E=i+r*a,I=c+b*A,C=Math.max(r-1,0),Q=Math.min(r+1,o-1),R=Math.max(b-1,0),T=Math.min(b+1,o-1),M=(u[b*o+Q]-u[b*o+C])/((Q-C)*a),S=(u[T*o+r]-u[R*o+r])/((T-R)*A),k=Math.sqrt(M*M+1+S*S),_=(-M*.84+.242-S*.485)/k,L=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),F=.62*(x(r,b)-.5)+.38*(p(r,b)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,y){let W=Math.hypot(15.3,5.4),V=((E-11.5)*15.3+(I- -7.7)*5.4)/(W*W),K=-5.4/W,O=15.3/W,X=(E-11.5)*K+(I- -7.7)*O+2.5*(y(r,b)-.5),re=Xa(-1,1.5,X)*(1-Xa(4,14,X))*Xa(-.1,.1,V)*(1-Xa(.92,1.12,V));L*=1-.52*re}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));d[v*4+1]=Math.round(Math.min(s[v]/6,1)*255),d[v*4+2]=Math.round(D*255),d[v*4+3]=Math.round((.5+m[v]/16)*255)}let B=new Po(d,o,o,Co,co);B.magFilter=Gt,B.minFilter=Gt,B.generateMipmaps=!1,B.wrapS=B.wrapT=zn,B.flipY=!1,B.needsUpdate=!0;let g=new pt(i-.5*a,c-.5*A,o*a,o*A),w=Fu([Xi,$i,Zi]);return{tex:B,wear:w,uniforms:{uBedTile:gn.bed,uTread:{value:w.texture},uTreadFrame:{value:w.frame},uTreeFoot:{value:new Le(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new pt},uStoneHalf:{value:new Le},uHomeFrame:{value:new pt},uHomeHalf:{value:new Le},uGround:{value:B},uGroundBox:{value:g}}}}function K0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],i=e[n],c=e[n+1],a=e[Math.min(n+2,e.length-1)],A=Math.max(1,Math.ceil(Math.hypot(c[0]-i[0],c[1]-i[1])/.8));for(let u=0;u<A;u++){let h=u/A,f=h*h,s=f*h;t.push([0,1].map(l=>.5*(2*i[l]+(-o[l]+c[l])*h+(2*o[l]-5*i[l]+4*c[l]-a[l])*f+(-o[l]+3*i[l]-3*c[l]+a[l])*s)))}}return t.push(e[e.length-1]),t}var Y0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),Xi=K0(Nu),$i=K0(Gu),Zi=K0(Pu),Oy=Y0(Xi),qy=Y0($i),Vy=Y0(Zi),_s=Cu,Zr=pn+`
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
`;var Do={half:55,near:200,far:700},Wu={tan:.012,max:.5},ec=e=>e.toFixed(4),Ls="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",zo=_s+pn+`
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
 float shK=4096./uShSize.x,texM=${ec(2*Do.half)}/uShSize.x,rFar=${ec(Wu.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${ec(Do.far-Do.near)}*${ec(Wu.tan)}/texM;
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
`,Zg=`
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
`;function en(e,t,n,o,{wind:i=!1,turf:c=!1,glass:a=!1,roof:A=!1,bark:u=!1,soft:h=!1,stiff:f=!1,skim:s=!1,trim:l=!1,leafy:m=!1,houseCentre:d=null,bank:x=null,ground:p=null}={}){let y=!!e.userData.glints,B=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{B(w),(c||u||l)&&(w.uniforms.uGardenBrush=lo()),A&&(w.uniforms.uLimeTile=gn.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),l&&(w.uniforms.uHouseCentre={value:d},w.uniforms.uTimber=xo()),c&&p&&Object.assign(w.uniforms,p.uniforms),c&&p&&x&&Object.assign(w.uniforms,{uSea:x.level,uBankTime:x.time});let b=c&&p&&!i;w.vertexShader=(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ls+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(A?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(i?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${A?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${i?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${A?".012":s?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${f?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(f||s)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),u&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),w.fragmentShader=`varying vec3 vWoodRest;
`+Zg+w.fragmentShader);let r=c&&p?`uniform mat4 uShMatrix;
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
`:"",v=s?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",E=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${c||u||m||y?"":`shFaces=${A?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${c&&p?"apronShadow(vSceneGround)":s?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${c?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${c&&p?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${c&&p&&x?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
    ${eo.has("house")?Ru:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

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
  `,I=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(l?Go+" uniform vec3 uHouseCentre;":"")+(A?" varying vec3 vRoofLocal, vSlopeNormal;"+$r+wi+gA:"")+`
`+zo+(c&&p?Zr:"")+(c&&p&&x?k1:"")+r+v+w.fragmentShader.replace(I,E+I)},e.customProgramCacheKey=()=>g()+"-scene-light-v414-"+(A?"hw-":"")+(f?"stiff-":"")+(s?"skim-":"")+(m?"leafy-":"")+(y?"glints-":"")+[i,c,a,A,u,h,l,!!p,!!(c&&p&&x)].join("-"),e.needsUpdate=!0}function Ou(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:$a,min:to,max:ea,sqrt:qu}=Math,br={x:2.229,z:1.014,w:1.4,d:.62},tc=br;function Eo(e,t,n,o){let i=ea($a(e)-n,0),c=ea($a(t)-o,0);return qu(i*i+c*c)}function e3(e,t){let{x:[n,o],z:[i,c]}=vt,a=Eo(e-(n+o)*.5,t-(i+c)*.5,(o-n)*.5,(c-i)*.5),A=Eo(e-tc.x,t-tc.z,tc.w*.5+.045,tc.d*.5+.048),u=Eo(e-1.466,t+8.19,.94,.54),h=.048+Eo(e-1.466,t+8.708,1.036,.298),f=to($a(e+1.921),$a(e-5.838)),s=.074+Eo(f,t-.927,.524,.208);return to(a,A,u,h,s)}function Fs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let i=o[0]*e+o[8]*n+o[12]-1.466,c=o[2]*e+o[10]*n+o[14]+8.38,a=to(1,Eo(i,c,1.04,.485)/.53);return to(0,.026-(t+o[13]))*(1-a*a*(3-2*a))}function Vu(e,t,n,o,i,c,a,A){if(t>=.6)return Fs(e,t,n,o);let u=i(e,n);if(u>=.25)return 0;let h=u-t,f=to(1,(.25-u)/.1),s=f*f*(3-2*f);if(c){let l=1-.54*s;for(let m=a;m<a+2;m++){let d=c.getX(m),x=c.getZ(m),p=c.getY(m);(d*A.x)**2+(x*A.z)**2>.11**2||c.setXYZ(m,d*l,p+to(0,-.016/A.y-p)*s,x*l)}}return(h-ea(.012,to(.023,h)))*s}function Hs(e,t,n,o){let i=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(i=e3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(i=to(i,.96*ea(0,M1(e,t)))),t<-10&&e<0&&e>-17){let c=e+7.86,a=t+19.78;i=to(i,Eo(.849*c+.529*a,.529*c-.849*a,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let c=e-26.71,a=t+2.185,A=$a(.788*c+.6157*a),u=$a(.6157*c-.788*a);i=to(i,Eo(A-.882,u-.338,.112,.111),.249+Eo(A,u,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(i=to(i,Eo(e-8.956,t+8.255,.109,.105),Eo(e-14.102,t+7.162,.109,.105))),o&&e>34){let c=e-o.x,a=t-o.z;i=to(i,Eo(c,a,.27,.75),Eo(c-o.rug.f,a-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Eo(c-o.creel.f,a-o.creel.r,.34,.34))}return i}function j0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Ku(e,t,n,o,i){let c=e.attributes.position,a=e.attributes._height??e.attributes._height4,A=o?.tex?.image,u=o?.uniforms.uGroundBox.value,h=A?.data,f=A?.width,s=A?.height,l=t.x,m=t.z;return(d,x,p,y,B,g=0)=>{let w=Hs(d,p,n,i),b=1/0;if(h&&x<.6){let T=(d-u.x)*f/u.z-1,M=(p-u.y)*s/u.w-1,S=Math.floor(T),k=Math.floor(M),_=T-S,L=M-k;if(S>=0&&S<f-1&&k>=0&&k<s-1){let F=4*(S+k*f)+3,D=F+4*f,z=h[F]+(h[F+4]-h[F])*_,N=h[D]+(h[D+4]-h[D])*_,P=8-(z+(N-z)*L)*(16/255);if(P<2.3){if(P<.044)return 0;let H=Ni(d,p),G=j0(d,p),U=.075+.403*H-(.6-.36*H)*G,W=P-U;if(W<.133)return 0;w=to(w,W*(.85+.15*to(1,W/.75))),b=.22+.205*G+.54*P}else w=to(w,P)}}if(w<.035)return 0;if(w>5.84||(w-.39)*g>.68)return 32767;let r=0,v=0;for(let T=y;T<y+B;T++){let M=c.getX(T)*l,S=c.getZ(T)*m;r=ea(r,M*M+S*S),v=ea(v,a.getX(T))}let E=qu(r),I=.367*v,C=w-.022,Q=E+I,R=C<Q?C/Q:(C-I)/ea(1e-4,E);return b<1/0&&(v>b&&(R=to(R,b/v)),v*to(1,R)<.115)||R<.081?0:to(32767,Math.floor(R*(32767/8)))}}var{smoothstep:ta}=St,oc=[];for(let[e,t]of[Xi,$i,Zi].entries()){let n=0;for(let o=1;o<t.length;o++){let[i,c]=t[o-1],a=t[o][0]-i,A=t[o][1]-c,u=Math.hypot(a,A);oc.push({x:i,z:c,along:n,route:e,len:u,u:a/u,v:A/u}),n+=u}}function Yu(e,t){let n=t===1?1:ta(e,1.14,2.4),o=t===0?ta(e,13,16):t===1?ta(e,14,16):ta(e,10,12);return n*(1-o)}function t3(e,t){let n=2,o,i,c;for(let s of oc){let l=e-s.x,m=t-s.z;if(Math.abs(l)>2||Math.abs(m)>2)continue;let d=l*s.u+m*s.v,x=m*s.u-l*s.v,p=Math.max(0,Math.min(d,s.len)),y=(d-p)**2+x*x;y>=n||(n=y,o=s,i=p,c=x)}if(!o)return 0;let a=o.route,A=o.along+i,u=Math.abs((c<0?-1:1)*Math.sqrt(n)-Ds(A,a))/zs(A,a),h=1-ta(u,.22,1.13),f=ta(u,.75,1.16)*(1-ta(u,1.16,1.86));return Yu(A,a)*(-.072*h+f*(.023+.012*Math.sin(A*4.3)))}function o3(e,t,n,o){e.updateWorldMatrix(!0,!1);let i=e.geometry,c=i.attributes.position,a=i.index.array,A=e.matrixWorld,u=new Y(0,1,0).transformDirection(A),h=new Y().setFromMatrixScale(A);if(u.y<.999)throw Error("Expected upright island");let f=new Float32Array(c.count*3),s=new Uint8Array(c.count),l=new Y,m=new Map;for(let d=0;d<c.count;d++){if(l.fromBufferAttribute(c,d).applyMatrix4(A),l.y<.09&&l.y>-.04){let x=C1(n,l.x,l.y,l.z,o);x!==l.y&&(c.setY(d,c.getY(d)+(x-l.y)/h.y),l.y=x)}if(l.x>-12&&l.x<28&&l.z>-19&&l.z<16&&l.y>.14){let x=t3(l.x,l.z)+Fs(l.x,l.y,l.z,t);x!==0&&(c.setY(d,c.getY(d)+x/h.y),l.y+=x,s[d]=1)}n&&l.y<.17&&l.y>-.058&&(l.z>13&&l.z<18&&l.x>8&&l.x<14||l.z<-16&&l.z>-21&&l.x>-11&&l.x<-6)&&(s[d]=1),l.toArray(f,d*3)}c.needsUpdate=!0;for(let d=0;d<a.length;d+=3){if(!(s[a[d]]||s[a[d+1]]||s[a[d+2]]))continue;let x=3*a[d],p=3*a[d+1],y=3*a[d+2],B=f[x],g=f[x+2],w=f[p]-B,b=f[p+2]-g,r=f[y]-B,v=f[y+2]-g,E=w*v-b*r;if(Math.abs(E)<1e-7)continue;let I={i:x,j:p,l:y,x:B,z:g,u:w,v:b,a:r,b:v,det:E};for(let C=Math.floor(B+Math.min(0,w,r));C<=B+Math.max(0,w,r);C++)for(let Q=Math.floor(g+Math.min(0,b,v));Q<=g+Math.max(0,b,v);Q++){let R=128*C+Q;m.has(R)||m.set(R,[]),m.get(R).push(I)}}return(d,x)=>{for(let p of m.get(Math.floor(d)*128+Math.floor(x))||[]){let y=d-p.x,B=x-p.z,g=(y*p.b-B*p.a)/p.det,w=(B*p.u-y*p.v)/p.det;if(g>=-1e-5&&w>=-1e-5&&g+w<=1.00001){let b=f[p.i+1],r=f[p.j+1]-b,v=f[p.l+1]-b;return{y:b+g*r+w*v,sx:(r*p.b-v*p.v)/p.det,sz:(v*p.u-r*p.a)/p.det}}}}}function ju(e,t,n,o){let i=o3(e,t,n,o),c=1366,a=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,A=[],u=[],h=[],f=[],s=[],l=new At,m=0;function d(E,I,C,Q,R,T,M){let S=i(E,I);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;l.set(M);let k=Math.cos(R),_=Math.sin(R);for(let U=0,W=1+5*(C>.12?9:6);U<W;U++)a();let L=Math.imul(Math.round(E*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,F=()=>(L=Math.imul(L,1664525)+1013904223>>>0)/4294967296,D=C>.12,z=D?22:C>=.049?13:7,N=D?6:C>=.049?4:2,P=A.length/3,H=++m*.618034%1,G=Wi({lobes:[F()*6.28,F()*6.28,F()*6.28],deep:[.05+.09*F(),.03+.05*F(),.04*F()],lean:(F()-.5)*.5,off:[(F()-.5)*.3,(F()-.5)*.3],big:D});Oi(G,z,N,P,(U,W,V,K)=>{let O=k*C*U-_*Q*V,X=_*C*U+k*Q*V,re=S.y+S.sx*O+S.sz*X,ee=K===0?i(E+O,I+X):null;A.push(E+O,ee?Math.min(ee.y,re)-.012-.05*C:re+T*W,I+X),u.push(l.r,l.g,l.b),f.push(C),s.push(H,W)},h)}let x=[11310198,12493958,12034437,9865077,14401427,11702640];for(let E of oc){let I=a()*E.len,C=E.along+I,Q=E.route;if(Yu(C,Q)<.78||a()<.25)continue;let R=a()<.5?-1:1,T=Ds(C,Q)+R*zs(C,Q)*(.62+a()*.51),M=E.x+E.u*I-E.v*T,S=E.z+E.v*I+E.u*T,k=Math.atan2(E.v,E.u),_=a()<.39?.122+a()*.1:.052+a()*.05;d(M,S,_,_*(.51+.31*a()),k+a()*2-1,.01+.11*_,x[Math.floor(a()*5)])}let p=h.length,y=A.length/3,B=0;if(n){let C=function(Q,R,T,M,S,k){let _=Math.cos(T),L=Math.sin(T);for(let F=0;F<S;F++){let D=F?M*(.09+.49*a()**2):M,z=F?(a()-.5)*k:0,N=F?(a()-.5)*(.34+.65*D):0,P=Q+_*z-L*N,H=R+L*z+_*N,G=i(P,H);if(!G||G.y<o-.23*D||G.y>o+.04||I.some(([V,K,O])=>(P-V)**2+(H-K)**2<(.88*(D+O))**2))continue;I.push([P,H,D]);let U=.002+D*(.21+.24*a()),W=E[Math.floor(a()*E.length)];d(P,H,D,D*(.55+.33*a()),T+.9*(a()-.5),U,W)}};c=941;let E=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),c=409,B=h.length;for(let Q of oc){if(Q.route===1)continue;let R=Q.route===0?13.6:10.2,T=zs(Q.along,Q.route);if(!(Q.along<R))for(let M=0;M<2;M++){let S=a()*Q.len,k=M%2?1:-1,_=a()<.34,L=_?.085+.1*a():.026+.045*a(),F=Ds(Q.along+S,Q.route)+k*T*(.66+.42*a()),D=Q.x+Q.u*S-Q.v*F,z=Q.z+Q.v*S+Q.u*F,N=i(D,z);if(!(!N||N.y<o+.012||I.some(([P,H,G])=>(D-P)**2+(z-H)**2<(L+G)**2))){I.push([D,z,L]),d(D,z,L,L*(.55+.3*a()),a()*6,.01+.17*L,x[Math.floor(a()*5)]);for(let P=0;P<1+(_?1:0);P++){let H=6.28*a(),G=L*1.3+.22*a(),U=.01+.022*a();d(D+G*Math.cos(H),z+G*Math.sin(H),U,U*(.55+.4*a()),a()*5,.005+.3*U,x[Math.floor(a()*6)])}}}}}let g=new st;g.setAttribute("position",new _e(A,3)),g.setAttribute("color",new _e(u,3)),g.setAttribute("girth",new _e(f,1)),g.setAttribute("worn",new _e(s,2)),g.setIndex(h),g.computeVertexNormals();let w=new Ce(g,new ft({vertexColors:!0,side:lt}));w.name="path_shale",w.userData.shingleTriangles=(h.length-p)/3,w.userData.landingTriangles=B?(h.length-B)/3:0;let b=h.length>p;b&&(w.onBeforeRender=(E,I,C)=>{let{x:Q,y:R,z:T}=C.position,M=(Q-11)**2+(T-15)**2+R*R<36**2||(Q+9)**2+(T+18)**2+R*R<36**2;g.setDrawRange(0,M?h.length:p)});let r=b?`
    if(gl_VertexID>=${y}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",v=w.material;return v.customProgramCacheKey=()=>"worn-path-"+y,v.onBeforeCompile=E=>{E.uniforms.uGardenBrush=lo(),E.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),E.fragmentShader=pn+`varying vec3 vWorn,vWornAt,vWornN;
`+Va+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);

      diffuseColor.rgb=mix(rock,rock*vec3(1.42,1.30,1.10)+vec3(.030,.024,.014),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},w}function Ju(e,t,n,o,i){let c=[],a=[],A=[],u=[],h=[-1,1],f=2477,s=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;function l(m,d){let x=Ni(m,d),p=j0(m,d);if(x>.46||s()+.92*x>1.13*p-.28||Hs(m,d,n,o)<.63)return;let y=e(m-.18,d)-e(m+.18,d),B=e(m,d-.18)-e(m,d+.18),g=Math.atan2(B,y),w=g+.8*(s()-.5),b=Math.cos(g),r=Math.sin(g),v=.62+.25*p+.36*s(),E=new At(6260064),I=new At(13752944).lerp(new At(10009956),s());for(let C=0;C<4;C++){let Q=w+(C-1.5)*.69+.46*(s()-.5),R=Math.cos(Q),T=Math.sin(Q),M=(s()-.5)*.11,S=.039+.043*(C%2),k=m-b*S-r*M,_=d-r*S+b*M,L=e(k,_)-.017,F=v*(.094+.097*s()),D=v*(.154+.184*s()),z=v*(.009+.007*s()),N=(.95+.2*s())*F,P=Math.min(.57,Math.sqrt(2.2*N)),H=I.clone().multiplyScalar(.85+.32*s()),G=E.clone().lerp(H,.26),U=E.clone().lerp(H,.61),W=c.length/3,V=C%2?.6:-.6,K=(O,X,re,ee,ce)=>{let oe=re+V*O*(1-ce)*.28;c.push(k+R*O-T*oe,L+X+V*re,_+T*O+R*oe);let $=re<0?.89:1.06;a.push(ee.r*$,ee.g*$,ee.b),A.push(k,L,_,ce*P)};for(let O of h)K(0,0,O*z*.12,E,0);for(let O of h)K(.23*D,.41*F,O*z*.89,G,.33);for(let O of h)K(.56*D,.755*F,O*z*.53,U,.66);K(D,N,0,H,1);for(let O=W;O<W+4;O+=2)u.push(O,O+2,O+1,O+1,O+2,O+3);u.push(W+4,W+6,W+5)}}if(i){let{N:m,x0:d,z0:x,cw:p,ch:y,h:B}=i,g=.0225;for(let w=0;w<m-1;w++)for(let b=0;b<m-1;b++){let r=b+m*w,v=B[r],E=B[r+1],I=B[r+m],C=d+(b+.5)*p,Q=x+(w+.5)*y;v<g!=E<g&&l(C+p*(g-v)/(E-v),Q),v<g!=I<g&&l(C,Q+y*(g-v)/(I-v))}}return J0(c,a,A,u,t,"path_grass")}function J0(e,t,n,o,i,c,a=null){let A=new st;A.setAttribute("position",new _e(e,3)),A.setAttribute("color",new _e(t,3)),A.setAttribute("baseAndT",new _e(n,4)),A.setIndex(o);let u=new Float32Array(e.length);for(let s=1;s<u.length;s+=3)u[s]=1;A.setAttribute("normal",new Ge(u,3));let h=new ft({side:lt,vertexColors:!0});h.customProgramCacheKey=()=>a?"verge-near":"verge",h.onBeforeCompile=s=>{s.fragmentShader&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(s.uniforms,{field:i.uTex,fieldMin:i.uMin,fieldSize:i.uSize,lean:i.uLean}),s.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+s.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${a?`      transformed=mix(transformed,base,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let f=new Ce(A,h);return f.name=c,f}var{min:Z0,max:n3,abs:nc,sin:X0,cos:$0,sqrt:r3,PI:a3}=Math;function s3(e,t){return nc(e-br.x)<br.w/2+.12&&t>0||nc(e-1.466)<1.16&&t<-7?0:t>0&&Z0(nc(e+1.921),nc(e-5.838))<.62?.55:1}function Xu(e,t,n,o=!1){let i=[],c=[],a=[],A=[],u=new nt().fromArray(n).invert(),h=4127,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,s=new Y,l=new Y,m=[new At(4550730),new At(9682278)],d=[new At(6717498),new At(12898406)],x=[new At(9075524),new At(15519882)];function p(v,E,I,C,Q,R,T,M,[S,k],_){let L=i.length/3,F=-Q,D=C,z=.86+.28*f(),N=(P,H)=>{let G=M*P*P,U=T*H*(P<.01?.45:1),W=S.clone().lerp(k,P**1.2);i.push(v+C*G+F*U,E+R*P*(1-.13*P*M/R),I+Q*G+D*U);let V=z*(H<0?.9:1.05)*(.62+.38*Z0(1,P*2.4));c.push(W.r*V,W.g*V,W.b*V),a.push(v,E,I,P*_)};N(0,-1),N(0,1),N(.42,-1),N(.42,1),N(.78,-.62),N(.78,.62),N(1,0);for(let P=L;P<L+4;P+=2)A.push(P,P+2,P+1,P+1,P+2,P+3);A.push(L+4,L+6,L+5)}let{x:[y,B],z:[g,w]}=vt;for(let[v,E,I,C,Q,R,T]of[[y,w,1,0,0,1,B-y],[y,g,1,0,0,-1,B-y],[y,g,0,1,-1,0,w-g],[B,g,0,1,1,0,w-g]])for(let M=-.04;M<T+.04;M+=.06+.085*f()){let S=.5+.5*X0(M*2.1+v*3+E)*$0(M*.83+E*2+1),k=.015+.1*f()*f(),_=v+I*M+Q*k,L=E+C*M+R*k,F=s3(_,L),D=f(),z=f()<.13,N=f()<.1,P=f();if(!F||D>.34+.8*S)continue;s.set(_,0,L).applyMatrix4(u);let H=e(s.x,s.z)+Fs(s.x,e(s.x,s.z),s.z,n)-.03,G=F*(.17+.32*S*(.45+.55*f())),U=o?3:z?4:5;for(let W=0;W<U;W++){let V=((W+.5)/U-.5)*a3*.92+(f()-.5)*.35,K=Q*$0(V)+I*X0(V),O=R*$0(V)+C*X0(V);l.set(K,0,O).transformDirection(u);let X=N&&W===1,re=G*(X?1.45:.62+.55*f())*(z?.62:1),ee=X?.0045:z?.03+.014*f():.014+.013*f();p(s.x+(f()-.5)*.05*l.z,H,s.z-(f()-.5)*.05*l.x,l.x,l.z,re,ee*(o?1.35:1),re*(X?.22:z?.95:.34+.5*f()),X?x:P+.3*f()>.58?d:m,Z0(.42,r3(n3(.02,re))*.62))}}let b=J0(i,c,a,A,t,"wall_grass"),r=b.geometry.index;return b.userData.lod={near:r,far:new Ge(new r.array.constructor(0),1),on:"near"},b}var $u=1,Zu=e=>e.toArray?e.toArray():e,i3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],rc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},ed=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],el=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function c3(e,t,n){return el(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function td(e,t,n,o){let i=(A,u)=>rc(i3(Zu(e[u].p),Zu(e[A].p))),c=i(t,n);if(o===0&&e[t].parent>=0&&el(e,t)===n){let A=i(e[t].parent,t);c=rc([c[0]+A[0],c[1]+A[1],c[2]+A[2]])}if(o===1&&e[n].kids.length){let A=i(n,el(e,n));c=rc([c[0]+A[0],c[1]+A[1],c[2]+A[2]])}let a=rc(ed(c,Math.abs(c[1])<.95?[0,1,0]:[1,0,0]));return{t:c,u:a,w:ed(c,a)}}var od=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},ac=`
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
}`;function nd({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:i,sun:c,shadow:a,shadowFrag:A,tree:u,time:h,paint:f,trunk:s,wind:l,sceneSun:m,sceneLive:d}){let{nodes:x,L:p}=e,y=new Y(0,1,0),B=c.value.clone().normalize().lerp(new Y(.92,.6,-.1).normalize(),.45).normalize(),g=(ie,ge)=>{let ae=ie.clone().normalize(),ne=new Y().crossVectors(Math.abs(ae.y)<.95?y:new Y(1,0,0),ae).normalize(),Ie=new Y().crossVectors(ae,ne),Me=new Map,Se=Ne=>Math.floor(Ne.dot(ne)/ge)*4096+Math.floor(Ne.dot(Ie)/ge);for(let Ne of p){let te=Se(Ne.c),ye=Ne.c.dot(ae),Ae=Me.get(te);(Ae===void 0||ye>Ae)&&Me.set(te,ye)}return Ne=>{let te=0,ye=0,Ae=Math.floor(Ne.dot(ne)/ge),ke=Math.floor(Ne.dot(Ie)/ge);for(let q=-1;q<=1;q++)for(let fe=-1;fe<=1;fe++){let be=Me.get((Ae+q)*4096+ke+fe);if(be!==void 0){let De=q||fe?.5:1;te+=be*De,ye+=De}}return ye?Math.max(0,te/ye-Ne.dot(ae)):0}},w=g(B,.35),b=g(new Y(.1,1,.05),.45),r=i.map(ie=>({c:new Y(...ie.c),r:new Y(...ie.r)})),v=ie=>{let ge=-1e9,ae=y.clone();for(let ne of r){let Ie=ie.clone().sub(ne.c).divide(ne.r),Me=1-Ie.length();Me>ge&&(ge=Me,ae=Ie.divide(ne.r).normalize())}return ae},E=ie=>Object.assign(ie.uniforms,{uSunG:{value:B},uTrunkSway:u.uTrunk,uTreeBase:u.uBase,uTreeHeight:u.uHeight,uGTime:h,uWindDir:{value:l.dir},uWindAdv:{get value(){return l.adv}},uRock:u.uFlutter,uPaintV:{value:f.tex},uPaintBox:{value:f.box},uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),I=[],C=[],Q=[],R=[],T=[],M=[],S=[],k=[],_=[];p.forEach((ie,ge)=>{let ae=new Y().crossVectors(ie.n,ie.t).normalize(),ne=ie.s*.4,Ie=ie.s*.55,Me=Math.exp(-.5*w(ie.c)),Se=Math.exp(-.42*b(ie.c)),Ne=v(ie.c),te=x[ie.k].p,ye=od(ie.k),Ae=ie.cell%4/4,ke=(ie.cell/4|0)/4,q=.01,fe=ge*4;for(let[be,De,Qe,de]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(ie.c.x+ae.x*be*ne+ie.t.x*De*Ie,ie.c.y+ae.y*be*ne+ie.t.y*De*Ie,ie.c.z+ae.z*be*ne+ie.t.z*De*Ie),C.push(Ae+q+Qe*(.25-2*q),ke+q+(1-de)*(.25-2*q)),Q.push(Me,Se),R.push(ie.c.x,ie.c.y,ie.c.z),T.push(ie.seed),M.push(ie.n.x,ie.n.y,ie.n.z),S.push(Ne.x,Ne.y,Ne.z),k.push(te.x,te.y,te.z,ye);_.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new st;L.setAttribute("position",new _e(I,3)),L.setAttribute("uv",new _e(C,2)),L.setAttribute("aLight",new _e(Q,2)),L.setAttribute("aLeaf",new _e(R,3)),L.setAttribute("aSeed",new _e(T,1)),L.setAttribute("aLeafN",new _e(M,3)),L.setAttribute("aHull",new _e(S,3)),L.setAttribute("aClus",new _e(k,4)),L.setIndex(_),L.computeBoundingSphere();let F=new ft({map:t,alphaTest:.5,side:lt});F.onBeforeCompile=ie=>{E(ie),ie.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${ac}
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
`+A+ie.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ce(L,F);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let z=(ie,ge)=>{let ae=new ur({depthPacking:cr});return ae.onBeforeCompile=ne=>{E(ne),ne.vertexShader=ie(ne.vertexShader)},ae.customProgramCacheKey=()=>ge,ae};D.customDepthMaterial=z(ie=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${ac}
`+ie.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let N=[],P=[],H=[],G=[],U=[],W=[],V=[],K=[],O=new Float32Array(x.length);for(let ie=1;ie<x.length;ie++)O[ie]=O[x[ie].parent]+x[ie].p.distanceTo(x[x[ie].parent].p);let X=s.uv.v0+s.uv.dv*(x[0].p.y-s.cutY),re=s.uv.dv,ee=s.uv.u0+.5,ce=new Int32Array(x.length).fill(-1);for(let ie=e.hangFrom;ie<x.length;ie++){let ge=ie;for(;ge>=e.hangFrom;)ge=x[ge].parent;ce[ie]=ge}let oe=(ie,ge)=>[Math.exp(-.5*w(ie)),Math.exp(-.42*b(ie)),ge],$=(ie,ge,ae,ne,Ie,Me,Se)=>{let[Ne,te]=oe(ie,ae);for(let ye=0;ye<=ne;ye++){let Ae=ye/ne*Math.PI*2,ke=[0,1,2].map(q=>ge.u[q]*Math.cos(Ae)+ge.w[q]*Math.sin(Ae));Se.push(N.length/3),N.push(ie.x+ke[0]*ae,ie.y+ke[1]*ae,ie.z+ke[2]*ae),P.push(...ke),H.push(ee+$u*ye/ne,Ie),G.push(ee+$u*ye/ne,Ie),U.push(0),W.push(Ne,te,ae),V.push(...Me)}};for(let ie=1;ie<x.length;ie++){let ge=x[ie],ae=ge.parent,ne=x[ae];if(ge.p.distanceTo(ne.p)<1e-4)continue;let Ie=c3(x,ae,ie),Me=Math.max(Ie,ge.r),Se=Me>.15?16:Me>.08?12:Me>.03?6:4,Ne=[],te=[],ye=ce[ie]>=0?[x[ce[ie]].p.x,x[ce[ie]].p.y,x[ce[ie]].p.z,od(ce[ie])]:[0,0,0,0];$(ne.p,td(x,ae,ie,0),Ie,Se,X+re*O[ae],ye,Ne),$(ge.p,td(x,ae,ie,1),ge.kids.length?ge.r:ge.r*.12,Se,X+re*O[ie],ye,te);for(let Ae=0;Ae<Se;Ae++)K.push(Ne[Ae],te[Ae],Ne[Ae+1],Ne[Ae+1],te[Ae],te[Ae+1])}let Z=e.junction,pe=N.length/3;if(Z){let ie=new Y;for(let ge=0;ge<Z.count;ge++){ie.fromArray(Z.P,ge*3);let[ae,ne]=oe(ie,.25);N.push(Z.P[ge*3],Z.P[ge*3+1],Z.P[ge*3+2]),P.push(Z.N[ge*3],Z.N[ge*3+1],Z.N[ge*3+2]),H.push(Z.UV[ge*2],Z.UV[ge*2+1]),G.push(Z.UV2[ge*2],Z.UV2[ge*2+1]),U.push(Z.W[ge]),W.push(ae,ne,.25),V.push(0,0,0,0)}for(let ge of Z.I)K.push(pe+ge)}let ue=new st;ue.setAttribute("position",new _e(N,3)),ue.setAttribute("normal",new _e(P,3)),ue.setAttribute("uv",new _e(H,2)),ue.setAttribute("aUv2",new _e(G,2)),ue.setAttribute("aBlend",new _e(U,1)),ue.setAttribute("aLight",new _e(W,3)),ue.setAttribute("aRock",new _e(V,4)),ue.setIndex(K),ue.computeBoundingSphere();let le=new ft({map:n||Object.assign(new Po(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});le.onBeforeCompile=ie=>{E(ie),Object.assign(ie.uniforms,{uSceneSun:m,uSceneLive:d,uForkY:{value:x[0].p.y}}),ie.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${ac}
`+ie.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),ie.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+A+ie.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},le.customProgramCacheKey=()=>"grown-bark-2";let me=new Ce(ue,le);me.name="GrownBark",me.castShadow=!0,me.customDepthMaterial=z(ie=>`attribute vec4 aRock;
${ac}
`+ie.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let he=new Ut(.27,.42,1,10,1,!0),[ze,Fe]=[new Y(...s.base),x[0].p],Te=new Ce(he,new ft({colorWrite:!1,depthWrite:!1}));Te.position.copy(ze).lerp(Fe,.5),Te.scale.set(1,ze.distanceTo(Fe),1),Te.quaternion.setFromUnitVectors(y,Fe.clone().sub(ze).normalize()),Te.castShadow=!0,Te.name="GrownTrunkShadow";for(let ie of[me,D,Te])ie.userData.shadowDynamic=!0;return console.info(`tree: grown, ${x.length} nodes (${x.length-e.hangFrom} hanging), ${p.length} leaves, ${K.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[me,D,Te]}var l3=843534932,f3=80,A3=20,u3=18,d3=18;function rd(e){let t=new DataView(e);if(t.getUint32(0,!0)!==l3)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),i=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),c=m=>t.getFloat32(40+m*4,!0),a=t.getUint32(32,!0),A=t.getUint32(36,!0),u={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:c(0),v0:c(1),dv:c(2)},treeBox:[[c(3),c(4),c(5)],[c(6),c(7),c(8)]],nodes:[],L:[],junction:null},{nodes:h,L:f}=u,s=f3;for(let m=0;m<n;m++,s+=A3){let d={p:new Y(t.getFloat32(s,!0),t.getFloat32(s+4,!0),t.getFloat32(s+8,!0)),r:t.getFloat32(s+12,!0),parent:t.getInt32(s+16,!0),kids:[]};h.push(d),d.parent>=0&&h[d.parent].kids.push(m)}let l=m=>t.getInt8(s+m)/127;for(let m=0;m<o;m++,s+=u3)f.push({c:new Y(i[0]+t.getInt16(s,!0)/1e3,i[1]+t.getInt16(s+2,!0)/1e3,i[2]+t.getInt16(s+4,!0)/1e3),n:new Y(l(6),l(7),l(8)).normalize(),t:new Y(l(9),l(10),l(11)).normalize(),s:.1+t.getUint8(s+12)/255*.4,cell:t.getUint8(s+13),seed:t.getUint8(s+14)/255,k:t.getUint16(s+16,!0)});if(a){let m=u.junction={count:a,P:new Float32Array(a*3),N:new Float32Array(a*3),UV:new Float32Array(a*2),UV2:new Float32Array(a*2),W:new Float32Array(a),I:new Uint16Array(A)};for(let d=0;d<a;d++,s+=d3){for(let x=0;x<3;x++)m.P[d*3+x]=i[x]+t.getInt16(s+x*2,!0)/1e3,m.N[d*3+x]=t.getInt8(s+6+x)/127;m.W[d]=t.getUint8(s+9)/255;for(let x=0;x<2;x++)m.UV[d*2+x]=t.getInt16(s+10+x*2,!0)/2048,m.UV2[d*2+x]=t.getInt16(s+14+x*2,!0)/2048}for(let d=0;d<A;d++,s+=2)m.I[d]=t.getUint16(s,!0)}return u.origin=i,u}var oa={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var m3=eo.has("house"),ad={front:4.24,rear:4.28};function sd(e,t,n,o,i,c,a){let A=h=>new t.Color(...h.map(f=>f/255)).convertSRGBToLinear(),u={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:A(n.lit_srgb)},uFrontLit:{value:A(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:A(n.shade_srgb)},uRearShade:{value:A(n.rear_shade_srgb)},uPlasterMedian:{value:A(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:A([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:gn.lime,uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite,uHwOpen:Zo.rect,uHwOpenWall:Zo.wall,uHwOpenKind:Zo.kind};e.onBeforeCompile=h=>{Object.assign(h.uniforms,u),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+wi+$r+Mu+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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
      ${m3?`{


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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var p3={z:.958,top:4.55},g3={z:.99,top:4.538};function id({v:e,tri:t,rod:n,grain:o,mark:i}){let c=Hn[0],a=(c.x[0]+c.x[1])/2,A=9794382,u=7096885,h=5850422,f=12161886,s=(p,y,B,g,w)=>{t(p,y,B,w),t(p,B,g,w)};function l(p,y,B,g,w,b,r,v,E,I,C=!1){let Q=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,k])=>{let _=S*w/2,L=k*b/2,F=p(y+_,B+L,g+M);return F.uv=C?[L+B,_+y+M,.8]:[_+y,L+B+M,.8],F}),R=Q(0),T=Q(r);o(M=>M.uv),s(...T,v),s(...R.slice().reverse(),E);for(let M=0;M<4;M++){let S=(M+1)%4;s(R[M],R[S],T[S],T[M],M===2?I:E)}o(null)}function m(p,y){let B=-6.91+.558*y,g=4.218,w=.683*y,b=(R,T=0)=>{let M=.043-T;return[p(B-M,g+T,R),p(B+M,g+T,R),p(B+M,g+.144,R),p(B-M,g+.144,R)]},r=b(.01),v=b(.244),E=b(.25,.005);for(let R of[0,1,3]){let T=(R+1)%4;o(M=>[M.z+w,(R?M.y:M.x)+.59*w,.8]),s(r[R],r[T],v[T],v[R],u),s(v[R],v[T],E[T],E[R],A)}let I=.33*Math.sin(y*2.64);o(R=>{let T=R.x-a-B,M=T/.038+I;return[w+1.6*T,.37*w+.87*(R.y-g)-.016*M*M,.9]});let C=E[0],Q=E[3];for(let R=1;R<=4;R++){let T=E[0].clone().lerp(E[1],R/4),M=E[3].clone().lerp(E[2],R/4);s(C,T,M,Q,A),C=T,Q=M}o(null)}function d(){let p=(r,v,E)=>e(a+r,v,c.hinge[1]+E),B={x:a+-1.11,z:c.hinge[1]+.235,plate:i()};l(p,-1.11,1.58,.031,.094,.224,.052,h,4470061,f),B.arm=i(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,h),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,f);let g=(r,v,E)=>p(-1.11+E*Math.cos(r*Math.PI/3),v,.235+E*Math.sin(r*Math.PI/3)),w=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function b(r,v){for(let E=r;E<v;E++){let[I,C]=w[E],[Q,R]=w[E+1];for(let T=0;T<6;T++)s(g(T,I,C),g(T,Q,R),g(T+1,Q,R),g(T+1,I,C),[h,f,T%2?16764800:16770722,h,7823428,f][E])}}B.hood=i(),b(3,6),B.glass=i(),b(2,3),B.cage=i();for(let r=0;r<6;r++)n(g(r,1.33,.095),g(r,1.556,.122),.007,h);B.foot=i(),b(0,2),B.end=i();for(let r=0;r<23;r++)m(p,r);return x(e,p3),B}function x(p,{z:y,top:B}){let g=-5.355,w=0;for(;g<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(w*2.39)),8.285-g),r=B+.006*Math.sin(w*1.73),v=.004*Math.sin(w*3.1+.6);l(p,g+b/2,(r+B-.08)/2,y-.03+v,b+.001,r-B+.08,.03,[10324588,10982517,9732452][w%3],8219731,11574396),g+=b,w++}l(p,1.465,B-.041,y-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>x((p,y,B)=>e(2.93-p,y,-7.025-B),g3)}}function cd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),i=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>i&&o>4.3&&e.setY(t,i)}}var Kn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Za={v:.508,height:.056,run:.42};function ld(e){let{position:t,uv:n}=e.attributes,o=e.index,i=new Set,c=new Set;for(let A=0;A<o.count;A+=3){let u=[o.getX(A),o.getX(A+1),o.getX(A+2)],h=u.every(f=>(t.getX(f)<-4.95||t.getX(f)>7.87)&&t.getY(f)>4.3&&n.getY(f)>.74&&n.getY(f)<.775);u.forEach(f=>(h?i:c).add(f))}let a=0;for(let A of i)if(!c.has(A)){let u=t.getX(A),h=t.getY(A),f=t.getZ(A),s=h+.8167*Math.abs(f+3.5125)-8.057,l=Math.min(1,Math.max(0,u<0?-4.98-u:u-7.91)/.4);n.setXY(A,f*Za.run,Za.v+Za.height*Math.min(1,Math.max(0,l>.9?.5+s*3.2:l*.5))),a++}return{count:a,shared:i.size-a}}function fd(e){let{position:t,uv:n}=e.attributes,o=e.index,i=l=>{let m=t.getX(l),d=t.getY(l),x=t.getZ(l);return(m<Kn.x[0]||m>Kn.x[1])&&d>Kn.y[0]&&d<Kn.y[1]&&x>Kn.z[0]&&x<Kn.z[1]},c=l=>t.getX(l)>7.89&&t.getY(l)>.004&&t.getY(l)<.09&&t.getZ(l)>-5.85&&t.getZ(l)<-4.57,a=l=>t.getX(l)>7.88&&t.getX(l)<7.915&&t.getZ(l)>.705&&t.getZ(l)<.74&&t.getY(l)>3.9&&t.getY(l)<4.74,A=new Set,u=new Set,h=0,f=0;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)];if(m.every(c)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);h++}if(m.every(a)){for(let x=1;x<3;x++)o.setX(l+x,m[0]);f++}let d=m.every(i)?A:u;m.forEach(x=>d.add(x))}let s=0;for(let l of A)if(!u.has(l)){let m=t.getX(l),d=t.getY(l),x=t.getZ(l);n.setXY(l,(m+x)*Za.run,Za.v+Za.height*(d-Kn.y[0])/(Kn.y[1]-Kn.y[0])),s++}return{count:s,shared:A.size-s,planks:h,ribbons:f}}function Ad(e,t,n,o,i,c=[]){let a=(b,r,v)=>new e.Vector3(b,r,v),A=[],u=[],h=[],f=[],s=null,l;function m(b,r,v,E){let I=new e.Color(E);for(let C of[b,r,v]){C.formNormal&&f.push([A.length/3,C.formNormal]),A.push(C.x,C.y,C.z);let Q=C.formTint||I;u.push(Q.r,Q.g,Q.b),s?h.push(...s(C)):h.push(0,0,0)}}function d(b,r,v,E){let I=r.clone().sub(b).normalize(),C=I.clone().cross(Math.abs(I.z)<.9?a(0,0,1):a(0,1,0)).normalize(),Q=I.clone().cross(C),R=T=>C.clone().multiplyScalar(v*Math.cos(T*Math.PI/3)).addScaledVector(Q,v*Math.sin(T*Math.PI/3));for(let T=0;T<6;T++){let M=R(T),S=R(T+1),k=b.clone().add(M),_=r.clone().add(M),L=b.clone().add(S),F=r.clone().add(S);m(k,L,_,E),m(L,F,_,E),m(r,_,F,E)}}function x(b,r){let v=new e.BufferGeometry;v.setAttribute("position",new e.Float32BufferAttribute(A,3)),v.setAttribute("color",new e.Float32BufferAttribute(u,3)),v.computeVertexNormals(),v.computeBoundingBox(),v.computeBoundingSphere();for(let[C,Q]of f)v.attributes.normal.setXYZ(C,Q.x,Q.y,Q.z);f.length=0;let E=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(b===i&&(v.setAttribute("mill",new e.Float32BufferAttribute(h,3)),E.customProgramCacheKey=()=>"painted-sills",E.onBeforeCompile=C=>{C.uniforms.uTimber=xo(),C.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),C.fragmentShader=Go+`varying vec3 vMill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${l?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),b!==i&&(E.userData.glints=!0),n(E),b===i&&l&&ji(E,l,!0),b!==i){let C=E.onBeforeCompile,Q=E.customProgramCacheKey.bind(E);E.onBeforeCompile=(R,T)=>{C(R,T),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},E.customProgramCacheKey=()=>Q()+"-lever-catch"}let I=new e.Mesh(v,E);return I.name=r,I.userData.doorHardware=b!==i,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,b.add(I),A.length=u.length=h.length=0,I}for(let[b,r]of[o,t].entries()){if(!r)continue;let v=Hn[b],E=v.x[1]-v.x[0],I=v.y[1]-v.y[0],C=(Q,R,T)=>a(v.x[0]+E*Q,v.y[1]-I*R,T);for(let Q of[!1,!0]){let F=function(N,P){let H;N.forEach(([G,U,W,V,K],O)=>{let X=N[Math.max(0,O-1)],re=N[Math.min(N.length-1,O+1)],ee=Math.atan2(X[0]-re[0],re[2]-X[2]),ce=a(re[0]-X[0],re[1]-X[1],R*(re[2]-X[2])),oe=(re[3]-X[3])/Math.max(1e-4,ce.length());ce.normalize();let $=[],Z=Q?12947025:12883546;function pe(ue){let le=Math.max(0,Math.cos(ue-1.07));return new e.Color(Z).multiplyScalar(K*(.6+.31*Math.sin(ue)+.66*le**16+.26*Math.cos(3*ue+.5)**8))}for(let ue=0;ue<P;ue++){let le=ue*2*Math.PI/P,me=V*Math.cos(le),he=V*Math.sin(le),ze=a(_.x+G+me*Math.cos(ee),_.y+U+he,T+R*(W+me*Math.sin(ee)));if(O>=9){let Fe=a(Math.cos(le)*Math.cos(ee),Math.sin(le),R*Math.cos(le)*Math.sin(ee));ze.formNormal=Fe.addScaledVector(ce,-Fe.dot(ce)-oe).normalize(),ze.formTint=pe(le)}$.push(ze)}if(H)for(let ue=0;ue<P;ue++){let le=(ue+1)%P,me=O>9?Z:pe((ue+.5)*2*Math.PI/P);V>0&&m(H[ue],$[ue],$[le],me),m(H[ue],$[le],H[le],me)}H=$})},R=Q?-v.side:v.side,T=Q?v.inner:v.hinge[1],M=(N,P,H)=>C(N,P,T+R*H),S=Q?9856308:10975296,k=Q?4599331:6899249,_=M(.823,.454,0),L=(N,P,H)=>{let[G,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][N%8];return a(_.x+G*(.023-P),_.y+U*(.074-P)-.009,T+R*H)};for(let N=0;N<8;N++){let P=L(N,0,.001),H=L(N+1,0,.001),G=L(N,.003,.005),U=L(N+1,.003,.005);m(P,H,G,S),m(G,H,U,N<3?k:S),m(G,U,M(.823,.454,.005),k)}F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let N of[.454-.052/I,.454+.069/I])d(M(.823,N,0),M(.823,N,.008),.005,S),d(M(.82,N-6e-4,.0082),M(.826,N+6e-4,.0082),72e-5,k);let D=.454+.044/I;d(M(.823,D,.005),M(.823,D,.006),.0058,2431252),m(M(.823,D,.006),M(.818,D+.007,.006),M(.828,D+.007,.006),2431252);let z=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let N=0;N<4;N++)d(z[N],z[(N+1)%4],.008,N<2?k:S)}for(let Q of[.17,.83]){let R=(M,S,k)=>C(M,Q+S/I,v.hinge[1]+v.side*k),T=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<T.length;M++){let S=T[M],k=T[(M+1)%T.length];m(R(.063,0,.017),R(...S,.014),R(...k,.014),M<4?6047028:5455405),m(R(...S,0),R(...k,0),R(...k,.014),3155234),m(R(...S,0),R(...k,.014),R(...S,.014),M<4?9729101:3155234)}for(let M of[.061,.137,.25]){d(R(M,0,.014),R(M,0,.019),.011,5322530),d(R(M,0,.019),R(M,0,.023),.009,11700563),d(R(M,0,.023),R(M,0,.024),.0068,14858102);let S=.0028*Math.sin(38*M);d(R(M-.004,-S,.0241),R(M+.004,S,.0241),96e-5,5255716)}d(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}x(r,v.id+"_lever")}let p=b=>{let r=b.geometry.boundingBox;return r.max.x-r.min.x<r.max.z-r.min.z?"gable":r.min.z>-3.52?"front":"rear"},y=0;function B(b,r,v,{door:E,pair:I,wall:C,underEave:Q,sunk:R=0}){let T=r/2,M=v/2,S=E?.092:.066,k=[4601385,11045210,7760717,11835493,5589042];function _(z,N,P,H,G,U,W,V=k){let K=G/2,O=Math.min(.011,K*.42),X=[[-K,U],[-K,W-O],[-K+O,W],[K-O,W],[K,W-O],[K,U]],re=++y*.381;function ee($){return X.map(([Z,pe])=>{let ue=z?b(N+Z,P+$,pe):b(N+$,P+Z,pe);return ue.boardUV=[$+re,Z+pe*.46+re*.37,1],ue})}let ce=ee((z?-1:1)*H/2),oe=ee((z?1:-1)*H/2);s=$=>$.boardUV;for(let $=0;$<5;$++)m(ce[$],ce[$+1],oe[$],V[$]),m(oe[$],ce[$+1],oe[$+1],V[$]),$>0&&$<5&&(m(ce[0],ce[$],ce[$+1],6047541),m(oe[0],oe[$],oe[$+1],7559744));s=null}let L=[3615524,7821113,5325358,8874305,4272676],F=T+(E?.006:-.025),D=2*(F+S);for(let z of[-1,1]){let N=z*(F+S/2);_(!0,N,0,v,S,-.028,.053-R),_(!0,z*(F+.008),0,v,.016,.049,.067,L);for(let P of[M-.072,.082-M])d(b(N,P,.05),b(N,P,.058),.007,5193004)}if(Q)C==="front"?(_(!1,0,M+.028,D,.056,-.026,.065),y+=2,_(!1,0,M+.064,D+.056,.022,.008,.094,L)):(y+=3,_(!1,0,M+.069,D+.104,.022,.008,.118,L));else{if(_(!1,0,M+.031,D,.062,-.026,.064),_(!1,0,M+.069,D+.044,.018,-.019,.077,L),_(!1,0,M+.095,D+.106,.034,-.025,E?.16:.108),I&&_(!0,0,0,v,.082,-.012,.063),E||I)return;_(!1,0,M+.117,D+.119,.013,.008,.116,L)}for(let z of[-M*.685,M*.67]){let N=F-.011;d(b(N,z-.042,.071),b(N,z+.042,.071),.012,5784622),d(b(N,z+.028,.071),b(N,z+.043,.071),.013,12095838)}if(C==="front"){_(!1,0,-M-.026,D,.055,-.026,.053);return}_(!1,0,-M-.063,D-.071,.072,-.032,.054,L),_(!1,0,-M-.015,D+.102,.049,-.036,.157),_(!1,0,-M-.047,D+.067,.017,.021,.135,L);for(let z of[-1,1]){let N=z*(T-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],H=W=>P.map(([V,K])=>b(N+W*.025,V-M,K)),G=H(-1),U=H(1);for(let W=1;W<G.length;W++)m(G[W-1],U[W-1],G[W],5323305),m(U[W],U[W-1],G[W],6769974),W>1&&(m(G[0],G[W-1],G[W],5654063),m(U[0],U[W-1],U[W],8480330))}}let g=id({v:a,tri:m,rod:d,grain:b=>{s=b},mark:()=>A.length/3}),w={};for(let b of[...c].sort((r,v)=>p(r).localeCompare(p(v)))){let k=function(L,F,D,z,N){let P=D*.5,H=[[-z,-.003],[-z,N-.005],[-z*.65,N],[z*.65,N],[z,N-.005],[z,-.003]],G=H.map(([V,K])=>L?S(F+V,-P,K):S(-P,F+V,K)),U=H.map(([V,K])=>L?S(F+V,P,K):S(P,F+V,K)),W=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)m(G[V],G[V+1],U[V],W[V]),m(U[V],G[V+1],U[V+1],W[V])},r=p(b),v=w[r]??={start:A.length/3,count:0};if(!v.count&&(r==="front"&&o||r==="rear"&&t)){r==="front"?l=g.porch():g.rear();let L=Hn[r==="front"?0:1];B((F,D,z)=>a((L.x[0]+L.x[1])/2+L.side*F,(L.y[0]+L.y[1])/2+D,L.hinge[1]+L.side*z),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:r==="rear"?.035:0})}let E=b.geometry.boundingBox,I=E.getCenter(a()),C=E.getSize(a()),Q=C.z>C.x,R=Q?a(Math.sign(I.x-1.47),0,0):a(0,0,Math.sign(I.z+3.52)),T=a(0,1,0).cross(R),M=Math.max(C.x,C.z),S=(L,F,D)=>I.clone().addScaledVector(T,L).addScaledVector(R,D).setY(I.y+F);d(S(-.038,.005,.036),S(.022,.005,.036),.009,6705206),d(S(.018,.005,.036),S(.03,.028,.04),.01,11962696),k(!0,0,.94*C.y,.016*M,.026),k(!1,0,.91*M,.009*C.y,.02);for(let L of[-1,1])k(!0,L*.452*M,.94*C.y,.012*M,.022),k(!1,L*.462*C.y,.92*M,.008*C.y,.023);r==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&B((L,F,D)=>S(L-M*.5,F,D),2*M,C.y,{pair:!0}):B(S,M,C.y,{wall:r,underEave:!Q&&I.y>2.4}),v.count=A.length/3-v.start}A.length&&(x(i,"window_beads").userData.sashRanges=w)}var{sin:Ns,cos:tl,PI:v3,hypot:hd,abs:ud,min:x3,max:md,floor:sc}=Math,es=2*v3,ts=[10,-1],ic={near:320,far:520,last:46},y3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],dd=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],w3=[28,14,7],E3=(e,t,n)=>{let o=x3(1,md(0,(n-e)/(t-e)));return o*o*(3-2*o)};function b3(e,t){if(y3.some(([i,c,a])=>hd(e-i,t-c)<a))return 0;let n=e-mt.centre[0],o=t-mt.centre[1];return ud(n*mt.axis[0]+o*mt.axis[1])<3.4&&ud(o*mt.axis[0]-n*mt.axis[1])<.95?0:E3(-.42,.55,.62*Ns(.41*e+.57*t+1.1)+.38*Ns(1.13*t-.74*e+2.3))}function pd(e,t,n=()=>!1,o=!1,i=()=>!1){let c=4580,a=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,A=[],u=[],h=[],f=[],s=[],l=new Map,m=new At,d=(v,E)=>sc(v)*512+sc(E),x=(v,E,I)=>{for(let C=-1;C<=1;C++)for(let Q=-1;Q<=1;Q++)for(let[R,T,M]of l.get(d(v+C,E+Q))||[])if(hd(v-R,E-T)<.86*(I+M))return!0;return!1},p=0,y=0,B=0;function g(v,E,I){let C=e(v,E);if(C==null||C<t-.055-.3*I||C>t+.075||n(v,E,I)||x(v,E,I))return!1;let Q=d(v,E);l.has(Q)||l.set(Q,[]),l.get(Q).push([v,E,I]);let R=I>.14,T=w3[R?0:I>.045?1:2]-(o&&I>.045?R?6:2:0),M=R?o?6:9:I>.045?3:2,S=a()*es,k=.6+.34*a(),_=I*(R?.36+.3*a():.34+.3*a()),L=[a()*es,a()*es,a()*es],F=[.04+.08*a(),.03+.05*a(),.05*a()],D=(a()-.5)*.7,z=[(a()-.5)*.34,(a()-.5)*.34],N=tl(S),P=Ns(S),H=A.length/3,G=m.set(dd[sc(a()*dd.length)]).multiplyScalar(.82+.3*a()).toArray(),U=(p+B)*.618034%1;return i(v,E,I)?(B++,!0):(Oi(Wi({lobes:L,deep:F,lean:D,off:z,big:R}),T,M,H,(W,V,K)=>{let O=I*W,X=I*k*K;A.push(v+N*O-P*X,C+_*V,E+P*O+N*X),u.push(...G),h.push(I),f.push(U,V)},s,R?1:.9),p++,I>.14&&y++,!0)}let w=null;for(let v=0;v<es;){let E=tl(v),I=Ns(v),C=w===null?12:md(12,w-3),Q=C;for(;Q<60;){let F=e(ts[0]+E*Q,ts[1]+I*Q);if(F==null||F<t)break;C=Q,Q+=.4}if(Q>=60){v+=.02,w=null;continue}for(let F=0;F<7;F++){let D=(C+Q)/2,z=e(ts[0]+E*D,ts[1]+I*D);z!=null&&z>=t?C=D:Q=D}w=C;let R=ts[0]+E*C,T=ts[1]+I*C,M=b3(R,T),S=.3+.34*a();if(v+=S/C,a()>.72*M)continue;let k=(F,D)=>[R-I*F+E*D,T+E*F+I*D],_=a();if(M>.3&&_<.12){let F=.15+.19*a()**1.5,D=k(0,.1+.55*a());if(g(...D,F))for(let z=0;z<3;z++){let N=a()*es,P=.03+.07*a()**2;g(D[0]+tl(N)*(F+P)*1.02,D[1]+Ns(N)*(F+P)*1.02,P)}}let L=sc((o?.5:1)*(1+3.4*M));for(let F=0;F<L;F++)g(...k((a()-.5)*.9,-.32+1.15*(a()+a())/2),(o?.03:.018)+.1*a()**2.4)}let b=new st;for(let[v,E,I]of[["position",A,3],["color",u,3],["girth",h,1],["worn",f,2]])b.setAttribute(v,new _e(E,I));b.setIndex(s),b.computeVertexNormals();let r=new Ce(b,new ft({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=p,r.userData.boulders=y,B3(r.material,t),r}function B3(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${ic.near}., ${ic.far}., away * max(1. / girth, ${(ic.far/ic.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+Va+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function gd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let i=new Map,c=[],a=new Int32Array(o.count);for(let g=0;g<o.count;g++){let w=[o.getX(g),o.getY(g),o.getZ(g)],b=w.map(r=>Math.round(r*1e4)).join();i.has(b)||(i.set(b,c.length),c.push(w)),a[g]=i.get(b)}let A=c.length,u=(g,w)=>g<w?g*A+w:w*A+g,h=new Map;for(let g=0;g<n.count;g+=3)for(let w=0;w<3;w++){let b=a[n.getX(g+w)],r=a[n.getX(g+(w+1)%3)];b!==r&&h.set(u(b,r),(h.get(u(b,r))||0)+1)}let f=[...h].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/A),g%A]),s=[...new Set(f.flat())],l=new Map;for(let[g,w]of f){let b=c[g],r=c[w].map((I,C)=>I-b[C]),v=Math.hypot(...r);if(v<2*.004)continue;let E=[];for(let I of s){let C=[c[I][0]-b[0],c[I][1]-b[1],c[I][2]-b[2]],Q=(C[0]*r[0]+C[1]*r[1]+C[2]*r[2])/v/v;Q*v<.004||(1-Q)*v<.004||Math.hypot(C[0]-Q*r[0],C[1]-Q*r[1],C[2]-Q*r[2])<.001&&E.push(I)}E.length&&l.set(u(g,w),E)}if(!l.size)return 0;let m=[],d=[...a],x=[],p=g=>c[d[g]],y=g=>{for(let w=0;w<3;w++){let b=g[w],r=g[(w+1)%3],v=g[(w+2)%3],E=p(b),I=p(r),C=l.get(u(d[b],d[r]))||l.get(g.cut?.[w]);if(!C)continue;let Q=I.map((z,N)=>z-E[N]),R=Q[0]**2+Q[1]**2+Q[2]**2,T=z=>((c[z][0]-E[0])*Q[0]+(c[z][1]-E[1])*Q[1]+(c[z][2]-E[2])*Q[2])/R,M=C.map(z=>[T(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,N)=>z[0]-N[0]);if(!M.length)continue;let[S,k]=M[M.length>>1],_=o.count+m.length,L=g.cut?.[w]??u(d[b],d[r]);m.push([b,r,S]),d.push(k);let F=[b,_,v],D=[_,r,v];F.cut=[L,void 0,g.cut?.[(w+2)%3]],D.cut=[L,g.cut?.[(w+1)%3],void 0],y(F),y(D);return}x.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)y([n.getX(g),n.getX(g+1),n.getX(g+2)]);let B=o.count+m.length;for(let[g,w]of Object.entries(e.attributes)){let b=w.itemSize,r=new t(new w.array.constructor(B*b),b,w.normalized);for(let v=0;v<o.count;v++)for(let E=0;E<b;E++)r.setComponent(v,E,w.getComponent(v,E));m.forEach(([v,E,I],C)=>{let Q=o.count+C;for(let R=0;R<b;R++)r.setComponent(Q,R,g==="position"?c[d[Q]][R]:r.getComponent(v,R)*(1-I)+r.getComponent(E,R)*I)}),e.setAttribute(g,r)}return e.setIndex(new t(new(B>65535?Uint32Array:Uint16Array)(x),1)),m.length}function vd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,i=Int32Array.from({length:n.count},(f,s)=>s),c=f=>{for(;i[f]!==f;)f=i[f]=i[i[f]];return f};for(let f=0;f<n.count;f++){let s=[n.getX(f),n.getY(f),n.getZ(f)].map(l=>Math.round(l*1e3)).join();o.has(s)?i[c(f)]=c(o.get(s)):o.set(s,f)}for(let f=0;f<t.count;f+=3){let s=c(t.getX(f));i[c(t.getX(f+1))]=s,i[c(t.getX(f+2))]=s}let a=new Map;for(let f=0;f<t.count;f+=3){let s=c(t.getX(f)),l=a.get(s)||a.set(s,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(s);l.n++;for(let m=0;m<3;m++){let d=t.getX(f+m);[n.getX(d),n.getY(d),n.getZ(d)].forEach((x,p)=>{l.lo[p]=Math.min(l.lo[p],x),l.hi[p]=Math.max(l.hi[p],x)})}}let A=f=>{let s=a.get(f),[l,m,d]=s.hi.map((x,p)=>x-s.lo[p]);return s.n<=24&&l<.4&&d<.4&&l>.1&&d>.1&&m>4},u=[];for(let f=0;f<t.count;f+=3)A(c(t.getX(f)))||u.push(t.getX(f),t.getX(f+1),t.getX(f+2));let h=(t.count-u.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(u),1)),h}var xd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var ol={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var cc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var xe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function nl(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),yd(e)}function yd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new nt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ht().setFromObject(e)}async function wd(e,t){let n=e.geometry,{position:o,normal:i,tangent:c}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return nl(e);e.updateWorldMatrix(!0,!1);let a=e.matrixWorld,A=new fr().getNormalMatrix(a),u=new Y,h=new ht;for(let f=0;f<o.count;f++)f%8192||await t(),u.fromBufferAttribute(o,f).applyMatrix4(a),o.setXYZ(f,u.x,u.y,u.z),h.expandByPoint(u.fromBufferAttribute(o,f));o.needsUpdate=!0;for(let f of[i,c])if(f){for(let s=0;s<f.count;s++)s%8192||await t(),u.fromBufferAttribute(f,s),f===i?u.applyNormalMatrix(A):u.transformDirection(a),f.setXYZ(s,u.x,u.y,u.z);f.needsUpdate=!0}return n.boundingBox=h,n.boundingSphere=h.getBoundingSphere(new $t),yd(e)}var lc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Ed=[],bd=e=>{Ed.push(e)},oo=e=>{for(let t of Ed)t(e);lc&&window.parent.postMessage({isola:"v1",...e},location.origin)},R3={opening:!1};function Bd(e,t,n){return new Promise(o=>{let i=null,c=!1,a=()=>{clearTimeout(A),removeEventListener("message",u),o(i)},A=setTimeout(()=>{c||a()},2500);function u(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(c=!0,R3.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(i=h.data.world),a()))}addEventListener("message",u),oo({type:"hello",glb:e,build:t,bytes:n})})}function Id(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let i=Array.from({length:32},()=>new Y),c=new Uint8Array(32),a=new Y,A=new Ge(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let x=Math.round(31*o.getX(d));if(x<0||x>31)return null;o.getY(d)<.99&&(i[x].add(a.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),c[x]++)}if(c.some(d=>d!==8))return null;let u=new Y(.006,0,.06),h=new Float32Array(32),f=new Y,s=0,l=0,m=0;for(let d=0;d<i.length;d++){let x=Math.max(0,(d-2)/29),p=4*x*(1-x);i[d].multiplyScalar(1/c[d]).addScaledVector(u,St.smoothstep(x,.9,1)),d&&(a.subVectors(i[d],i[d-1]),h[d]=h[d-1]+a.length(),a.normalize(),f.addScaledVector(a,x-l),s+=a.y*(p-m)),l=x,m=p}if(Math.abs(s)<.01)return null;for(let d=0;d<o.count;d++){let x=Math.round(31*o.getX(d));A.setXYZ(d,Math.max(0,(x-2)/29),h[x],o.getY(d))}return t.setAttribute("cord",A),{eye:i[2],sag:f.divideScalar(s),tie:u}}var Cd=`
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
`;var{sin:os,cos:fc,PI:Ps,abs:Oo,min:no,max:Ft,hypot:Gs,floor:al,sign:k3}=Math,xt=(e,t,n)=>new Y(e,t,n),Md={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},T3=1,D3=2,Qd=3,z3=4,Rd=5,_3=6,kd=7,Td=8,Dd=9,zd=10,L3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],F3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},ns=e=>e<=0?0:e>=12?13:e+.5,H3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],_d=(e,t,n,o,i)=>t+.5*i*(n-e+i*(2*e-5*t+4*n-o+i*(3*(t-n)+o-e))),Ws=(e,t)=>{if(e<0){let o=Ws(0,t),i=Ws(1,t);return o.map((c,a)=>2*c-i[a])}if(e>12){let o=Ws(12,t),i=Ws(11,t);return o.map((c,a)=>2*c-i[a])}if(e===0||e===12){let o=F3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=L3[Oo(e-6)][t];return[H3[e],n[0],n[1]]},N3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ws(o-1,t))),tn=(e,t)=>{let n=no(12.99999,Ft(0,t*13)),o=no(11,Ft(0,n<1.5?0:al(n-.5))),i=ns(o),c=ns(o+1),a=c-i,A=(n-i)/a,u=N3[e],h=(f,s)=>{let l=f?ns(f)-ns(f-1):1.5,m=f<12?ns(f+1)-ns(f):1.5,d=(u[f+1][s]-u[f][s])/l,x=(u[f+2][s]-u[f+1][s])/m;return(d*m+x*l)/(l+m)};return[0,1,2].map(f=>{let s=u[o+1][f],l=u[o+2][f],m=h(o,f)*a,d=h(o+1,f)*a,x=A*A,p=x*A;return(2*p-3*x+1)*s+(p-2*x+A)*m+(3*x-2*p)*l+(p-x)*d})},P3=(e,t)=>e<0?tn(0,t).map((n,o)=>2*n-tn(1,t)[o]):e>6?tn(6,t).map((n,o)=>2*n-tn(5,t)[o]):tn(e,t),Yn=(e,t)=>{let n=no(5,al(t)),o=t-n,i=[-1,0,1,2].map(c=>P3(n+c,e));return[0,1,2].map(c=>_d(i[0][c],i[1][c],i[2][c],i[3][c],o))},Os=(e,t)=>{let o=Yn(Ft(0,e-.004),t),i=Yn(no(1,e+.004),t),c=Yn(e,Ft(0,t-.05)),a=Yn(e,no(6,t+.05)),A=xt(i[0]-o[0],i[2]-o[2],i[1]-o[1]);return xt(a[0]-c[0],a[2]-c[2],a[1]-c[1]).cross(A).normalize().multiplyScalar(-1)},rl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let i=(t+n)/2;tn(4,i)[0]<e?t=i:n=i}return(t+n)/2},na=.027,Ac=(e,t,n=na)=>{let o=Yn(e,t),i=Os(e,t);return xt(o[0]-i.x*n,o[2]-i.y*n,Ft(.004,o[1]-i.z*n))},Us=e=>{let t=0,n=1;for(let o=0;o<24;o++){let i=(t+n)/2;tn(6,i)[0]<e?t=i:n=i}return tn(6,(t+n)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function Ld(e=!1){let{put:t,index:n,mesh:o}=Sa(xt(1,1,1),e,900),[i,c]=Md.c,[a,A]=Md.axis,u=(B,g)=>g?xt(B.x*a-B.z*A,B.y,B.x*A+B.z*a):xt(i+B.x*a-B.z*A,.02+B.y,c+B.x*A+B.z*a),h=(B,g,w,b,r)=>r?n.push(B,w,g,B,b,w):n.push(B,g,w,B,w,b),f=(B,g)=>B*20+g,s=(B,g,w=0)=>{let b=Ft(0,no(1,(Us(Ft(-1.2,no(1.2,B)))[2]-g)/.2)),r=g<bo.y-.01?.3*Ft(0,1-Ft(0,Oo(Oo(B)-bo.x)-bo.w)/.07):0,v=.26*Ft(0,no(1,(Oo(B)-.8)/.25));return Ft(.25,1-.38*b-r-v*(.4+.6*b))},l=e?26:46,m=.0062;for(let B of[1,-1])for(let g=0;g<6;g++)for(let w of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],r=[],v=w?[...b.map(E=>[E,-na-m*.8*(1-E),0]),[1,-na-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...b.map(E=>[E+(E?0:.02),m*(1-E),0])];for(let[E,I,C]of v){let Q=[];for(let R=0;R<=l;R++){let T=R/l,M=T,S=no(6,g+E),k=Yn(M,S),_=Os(M,S),L=no(1,no(M,1-M)*14),F=w?I:I*L,D=xt(k[0]+_.x*F,k[2]+_.y*F,Ft(w?.003:0,k[1]+_.z*F)),z=xt(0,1,0).addScaledVector(_,-_.y).normalize(),N=w?C?z.clone():_.clone().multiplyScalar(-1):C?z.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();N.normalize(),D.z*=B,N.z*=B;let P=k[0],H=(E-.5)*2,G=Gs(...tn(g+1,M).map((U,W)=>U-tn(g,M)[W]))/2;Q.push(t(u(D),u(N,1),[P,H*G,C?1:0,f(w?D3:T3,g+(B<0?6:0))],[G,1,1.2,w?s(P,k[2])*(C?.62:1):C?.5:1]))}r.push(Q)}for(let E=0;E+1<r.length;E++){if(!w&&E===1)continue;let I=w&&E===r.length-2?B>0:B>0!=!!w;for(let C=0;C<l;C++)h(r[E][C],r[E+1][C],r[E+1][C+1],r[E][C+1],I)}}function d(B,g,w,b,r,{r:v=.004,caps:E=[1,1],shade:I=()=>1,h:C=null}={}){let Q=e?1:2,R=4*(Q+1),T=[],M=[];for(let D=0;D<=g;D++)M.push(w(D/g));let S=0,k=M.map(([D,z],N)=>{let P=M[Ft(0,N-1)][0],H=M[no(g,N+1)][0],G=H.clone().sub(P).normalize(),U=z.clone().addScaledVector(G,-z.dot(G)).normalize();return[D,G,U,G.clone().cross(U)]}),_=M.reduce((D,z,N)=>D+(N?z[0].distanceTo(M[N-1][0]):0),0),L=(D,z)=>{let[N,P,H,G]=k[D],[U,W]=C?C(D/g):[b,r],V=[],K=no(v,U*.8,W*.8),O=z?K*.45:0;for(let X=0;X<4;X++)for(let re=0;re<=Q;re++){let ee=(X+re/Q)*Ps/2,ce=[1,-1,-1,1][X],oe=[1,1,-1,-1][X],$=fc(ee),Z=os(ee),pe=ce*(U-K-O)+$*K,ue=oe*(W-K-O)+Z*K,le=N.clone().addScaledVector(H,pe).addScaledVector(G,ue),me=H.clone().multiplyScalar($).addScaledVector(G,Z).addScaledVector(P,z*.8).normalize();V.push(t(u(le),u(me,1),[S-_/2,pe,ue,B],[U,W,_/2,I(le,me)]))}return V},F=no(.0035,_/g*.3);for(let D=0;D<=g;D++)if(D&&(S+=M[D][0].distanceTo(M[D-1][0])),D===0&&E[0])T.push(L(0,-1)),k[0][0]=k[0][0].clone().addScaledVector(k[0][1],F),T.push(L(0,0));else if(D===g&&E[1]){let z=k[g][0].clone();k[g][0]=z.clone().addScaledVector(k[g][1],-F),T.push(L(g,0)),k[g][0]=z,T.push(L(g,1))}else T.push(L(D,0));for(let D=0;D+1<T.length;D++)for(let z=0;z<R;z++)h(T[D][z],T[D][(z+1)%R],T[D+1][(z+1)%R],T[D+1][z]);for(let D of[0,1])if(E[D]){let z=T[D?T.length-1:0],[N,P]=k[D?g:0],H=P.clone().multiplyScalar(D?1:-1),G=t(u(N),u(H,1),[(D?1:-1)*_/2,0,0,B],[b,r,_/2,I(N,H)]);for(let U=0;U<R;U++)D?n.push(G,z[U],z[(U+1)%R]):n.push(G,z[(U+1)%R],z[U])}}let x=xt(0,0,1),p=xt(0,1,0);{let B=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=B.length-1,w=v=>{let E=no(g-1e-6,v*g),I=al(E),C=E-I,Q=T=>B[Ft(0,no(g,T))];return[0,1].map(T=>_d(Q(I-1)[T],Q(I)[T],Q(I+1)[T],Q(I+2)[T],C))},b=v=>.026+.012*Ft(0,no(1,(Oo(v)-.8)/.3)),r=v=>{let E=w(Ft(0,v-.01)),I=w(no(1,v+.01)),C=Gs(I[0]-E[0],I[1]-E[1]);return[-(I[1]-E[1])/C,(I[0]-E[0])/C]};d(f(kd,0),e?40:70,v=>{let E=w(v),I=r(v),C=b(E[0]);return[xt(E[0]+I[0]*C,E[1]+I[1]*C,0),x]},.0175,.03,{r:.006,h:v=>[.0175+.002*Ft(0,Oo(v-.5)*2-.93)/.07,b(w(v)[0])]});for(let v of[1,-1])d(f(kd,v>0?1:2),9,E=>{let I=v>0?1:0,C=E*5.9+.05,Q=Yn(I,C);return[xt(Q[0]-v*(.04-.006*E),Q[2]+.012*(1-E),0),x]},.023,.016,{r:.004,shade:E=>s(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((B,g)=>{let w=rl(B);d(f(Qd,g),e?18:30,b=>{let r=b*2-1,v=Oo(r)*5.88,E=Ac(w,v,na+.0085);if(v<.9){let I=Ac(w,.9,na+.0085);E.y=Ft(E.y,I.y)}return E.z*=k3(r)||1,Oo(r)<.02&&(E.z=0),[E,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>s(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([B,g],w)=>{let b=r=>-.0585+.078*r*r+.002*os(w*2.1);d(f(z3,w),e?6:12,r=>{let v=(r*2-1)*g;return[xt(v+.008*os(w*3),b(v),B*(1-.1*(v/g)**2)),x]},.048,.0065,{r:.0035,shade:(r,v)=>s(r.x,r.y+.03)*(v.y<-.3?.5:1)*(1-.22*Ft(0,(Oo(r.z)-.2)/.06))})});for(let B of[1,-1])d(f(Qd,B>0?10:11),e?10:18,g=>{let w=(g*2-1)*.74,b=rl(w),r=3,v=6;for(let I=0;I<18;I++){let C=(r+v)/2;Yn(b,C)[2]<.029?r=C:v=C}let E=Ac(b,r,na+.021);return E.y=.029,E.z*=B,[E,p]},.0125,.0065,{r:.003,shade:g=>s(g.x,g.y)});for(let B of[1,-1]){let g=rl(B*bo.x),w=4,b=6;for(let v=0;v<18;v++){let E=(w+b)/2;Yn(g,E)[2]<bo.y?w=E:b=E}let r=Ac(g,w,na+.004).z;d(f(Td,B>0?1:0),12,v=>[xt(B*bo.x,bo.y+.003*fc((v-.5)*Ps),(v*2-1)*r),xt(1,0,0)],bo.w,bo.t,{r:.006,shade:(v,E)=>(E.y<-.3?.42:1)*(1-.34*Ft(0,(Oo(v.z)-.28)/.13))});for(let v of[1,-1]){let E=Us(B*bo.x);d(f(Td,2+(B>0?2:0)+(v>0?1:0)),6,I=>{let C=I*Ps/2,Q=E[2]-bo.y-.012;return[xt(B*bo.x,bo.y+bo.t+.004+Q*(1-fc(C))*.92,v*(r-.004-.07*(1-os(C))+.01*I)),xt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*os(I*Ps)],shade:()=>.86})}}for(let B of[1,-1]){let g=(w,b,r)=>{let v=w,E=tn(6,v),I=Os(v,5.9),C=Gs(I.x,I.z)||1,Q=xt(I.x/C,0,I.z/C);return xt(E[0]+Q.x*b,E[2]+r,Ft(.012,E[1]+Q.z*b)*B)};d(f(Rd,B>0?0:1),e?30:54,w=>{let b=Os(w,5.9),r=Gs(b.x,b.z)||1;return[g(w,-.0145,.0275),xt(b.x/r,.12,B*b.z/r)]},.0295,.0265,{r:.007,shade:(w,b)=>{let r=b.z*B<-.3;return b.y<-.4?.5:r?.74:1}}),d(f(_3,B>0?0:1),e?30:54,w=>{let b=Os(w,5.8),r=Gs(b.x,b.z)||1;return[g(w,.0065,-.0165),xt(0,1,0).addScaledVector(xt(b.x/r,0,B*b.z/r),-.12)]},.0125,.0085,{r:.006,shade:(w,b)=>b.y<-.4?.72:1})}for(let[B,g,w]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,r=e?4:8,v=C=>Ft(.003,Us(B*C)[1]-.03),E=(C,Q)=>Us(B*C)[2]+.03+.008*(1-Q*Q),I=[];for(let C=0;C<=b;C++){let Q=g+(w-g)*C/b,R=[];for(let T=0;T<=r;T++){let M=T/r*2-1,S=C===0?.035*(1-M*M):.035*(1-M*M)*(1-C/b)**2;R.push(t(u(xt(B*(Q+S),E(Q,M),M*v(Q))),u(xt(0,1,.06*M).normalize(),1),[B*(Q+S),M*v(Q),0,f(Dd,B>0?0:1)],[v(Q),1,1.3,1-.3*Ft(0,Oo(M)-.72)/.28]))}I.push(R)}for(let C=0;C<b;C++)for(let Q=0;Q<r;Q++)h(I[C][Q],I[C][Q+1],I[C+1][Q+1],I[C+1][Q],B<0);d(f(Dd,B>0?2:3),e?6:12,C=>{let Q=C*2-1;return[xt(B*(g+.035*(1-Q*Q)),E(g,Q)-.01,Q*(v(g)+.006)),p]},.0125,.007,{r:.004,shade:(C,Q)=>Q.y<-.3?.5:.95})}for(let B of[1,-1]){let w=Us(.15),b=w[2]+.054,r=B*(w[1]-.016);d(f(Rd,B>0?2:3),4,E=>[xt(.15+(E-.5)*.17,b+.0045,r),x],.023,.0085,{r:.005});let v=E=>{let I=(E-.5)*1.36*Ps;return xt(.15+.024*os(I)*(1+.1*Oo(E-.5)*2),b+.052-.03*fc(I),r)};d(f(zd,0),e?9:16,E=>[v(E),x],.0052,.0046,{r:.0044}),d(f(zd,1),2,E=>[xt(.15,b+.008+.016*E,r),x],.0064,.0064,{r:.006})}return o()}var Fd=`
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
`;var yt={c:{value:new Y(0,.02,0)},axis:{value:new Le(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Hd(e,t={value:.02}){yt.level=t,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let o=0,i=[1,0];for(let c of n.polygon)for(let a of n.polygon){let A=a[0]-c[0],u=a[1]-c[1],h=A*A+u*u;h>o&&(o=h,i=[A,u])}yt.axis.value.set(i[0],i[1]).normalize(),yt.ready=!0}).catch(()=>{})}var rs=e=>2*Math.PI/e;function Nd(e,t=yt.level.value){yt.heave.value=t-.02+.02*Math.sin(e*rs(4.3))+.008*Math.sin(e*rs(3.1)+1.3),yt.roll.value=.021*Math.sin(e*rs(4.7)+.7)+.009*Math.sin(e*rs(3.3)),yt.pitch.value=.012*Math.sin(e*rs(3.9)+2)+.005*Math.sin(e*rs(5)+.4)}function Pd(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Id(t),i={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=a=>{c&&c.call(e,a),Object.assign(a.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:i}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=yt.level);let A=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=A+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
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
      }`),a.fragmentShader=A+(n?"":Ma+Fd)+a.fragmentShader.replace("#include <opaque_fragment>",(o?Sd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:jn,cos:uc,PI:G3,abs:qs,min:Gd,max:Ud}=Math,Bn=(e,t,n)=>new Y(e,t,n),sl=G3*2,Xn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},In={t:.335,w:.083,y:[.118,.283]},Jn={t:.372,w:.078,y:[.34,.418]},Ir={r:.086,top:.876,foot:-1.25},ra={r:.097,top:.868,tie:.735},il={s:.092,t:.052,foot:-1.15},_o={s:.128,w:.04,y:[.04,.116],t:.7},Wd=200,cl=150,ll=100,U3=()=>{let e=[],[t,n]=Xn.s,o=29,i=t,c=Array.from({length:o},(u,h)=>.15+.062*hr(h+3)),a=Array.from({length:o-1},(u,h)=>.007+.01*hr(h+71)),A=(n-t-a.reduce((u,h)=>u+h,0))/c.reduce((u,h)=>u+h,0);return c.forEach((u,h)=>{e.push({s:i+u*A/2,w:u*A/2,k:h}),i+=u*A+(a[h]||0)}),e};function Od(e=!1){let{piece:t,bolt:n,put:o,index:i,mesh:c}=Sa(Bn(1,1,1),e,Wd),[a,A]=mt.centre,[u,h]=mt.axis,f=Bn(u,0,h),s=Bn(-h,0,u),l=Bn(0,1,0),m=(g,w,b)=>Bn(a+u*g-h*w,b,A+h*g+u*w),d=1;for(let g of[-1,1])t(d++,m(Xn.s[0]+.035,g*In.t,(In.y[0]+In.y[1])/2),m(Xn.s[1]-.04,g*In.t,(In.y[0]+In.y[1])/2),l,(In.y[1]-In.y[0])/2,In.w,{rows:14,r:.012,dark:(w,b)=>w>.02?.62:b*g>0?.8:.92});d=10;for(let{s:g,w,k:b}of U3()){let r=I=>hr(b*7+I)-.5,v=Xn.top-Xn.thick/2+.004*r(1),E=Xn.t;t(d++,m(g+.006*r(2),-E+.02*r(3),v+.003*r(4)),m(g-.006*r(2),E+.02*r(5),v-.003*r(4)),f,w,Xn.thick/2,{rows:9,r:.009,dark:(I,C,Q,R)=>qs(Q)>E-.014?.5:(qs(R)>.5?.5:1)*(C>0?.55:1)*(1-.3*Ud(0,Gd(1,(qs(Q)-.25)/.05)))})}d=50;for(let g of[-1,1]){let w=g<0?.42:-.36,b=(Jn.y[0]+Jn.y[1])/2;for(let[r,v]of[[Xn.s[0]-.012,w-.004],[w+.004,Xn.s[1]+.012]]){let E=hr(d*3)-.5;t(d++,m(r,g*Jn.t+.006*E,b),m(v,g*Jn.t-.006*E,b+.003*E),s,Jn.w,(Jn.y[1]-Jn.y[0])/2,{rows:16,r:.013,dark:(C,Q)=>Q>.01?.66:1});let I=Math.round((v-r)/.85);for(let C=0;C<I;C++)n(m(r+(v-r)*(C+.5)/I+.05*(hr(d*5+C)-.5),g*Jn.t,Jn.y[1]-6e-4),l,d*9+C-450)}}d=60;for(let g of[-1,1])for(let w of[-1,1])t(d++,m(g*mt.end[0],w*mt.end[1],il.foot),m(g*mt.end[0],w*mt.end[1],In.y[0]+.004),f,il.s,il.t,{rows:6,r:.012,dark:(b,r,v)=>v>.52?.62:1});for(let g of[-1,1])t(d++,m(g*_o.s,-_o.t-.012*g,(_o.y[0]+_o.y[1])/2),m(g*_o.s,_o.t-.01*g,(_o.y[0]+_o.y[1])/2),f,_o.w,(_o.y[1]-_o.y[0])/2,{rows:9,r:.01,dark:(w,b,r)=>qs(r)<.44?.52:1});let x=60;for(let g of[-1,1])for(let w of[-1,1])n(m(g*(_o.s+_o.w-4e-4),w*mt.middle,.078),f.clone().multiplyScalar(g),x++);d=ll;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,w)=>t(d++,m(0,g*mt.middle,Ir.foot),m(p[w][0],g*mt.middle+p[w][1],Ir.top-.02*w),f,Ir.r,Ir.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,r,v)=>{let E=(Ir.foot+Ir.top)/2+v;return E<.42&&E>.1&&r*g<0?.74:1}}));let[y,B]=mt.mooring;t(d++,m(y,B,Ir.foot),m(y-.004,B+.006,ra.top),f,ra.r,ra.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,w,b)=>{let r=(Ir.foot+ra.top)/2+b;return qs(r-ra.tie+.03)<.075?.66:1}});{let w=e?40:76,b=e?5:8,r=ra.r*.985+.0135*.82,v=2.62,E=Math.atan2(.48-B,2.645-y),I=[],C=0,Q=null,R=null;for(let S=0;S<=w;S++){let k=S/w,_=E-k*v*sl,L=Bn(y+uc(_)*(r+.004*jn(k*40)),B+jn(_)*(r+.004*jn(k*40)),ra.tie-.003-k*v*.0135*1.92+.004*jn(_*2+1));I.push(L)}{let S=I[w],k=E-v*sl,_=Bn(uc(k),jn(k),0),L=Bn(jn(k),-uc(k),0);for(let F=1;F<=10;F++){let D=F/10;I.push(S.clone().addScaledVector(_,.016*jn(D*2.4)).addScaledVector(L,.04*jn(D*1.6)).add(Bn(0,0,-.19*D*(.45+.55*D))))}}let T=[];I.forEach((S,k)=>{let _=m(S.x,S.y,S.z),L=I[Gd(k+1,I.length-1)],F=I[Ud(k-1,0)],D=m(L.x,L.y,L.z).sub(m(F.x,F.y,F.z)).normalize(),z=Bn(0,0,0);R=(R||l.clone()).addScaledVector(D,-(R||l).dot(D)).normalize(),z.crossVectors(D,R),Q&&(C+=_.distanceTo(Q)),Q=_;let N=k===I.length-1,P=k>I.length-3?1.22:1;for(let H=0;H<b;H++){let G=H/b*sl,U=R.clone().multiplyScalar(uc(G)).addScaledVector(z,jn(G));T.push(o(_.clone().addScaledVector(U,.0135*(N?.55:P)),U,[C,G,0,cl],[.0135,.0135,1,k<w?.86:1]))}});for(let S=0;S+1<I.length;S++)for(let k=0;k<b;k++){let _=T[S*b+k],L=T[S*b+(k+1)%b],F=T[(S+1)*b+k],D=T[(S+1)*b+(k+1)%b];i.push(_,L,F,L,D,F)}let M=(I.length-1)*b;for(let S=1;S+1<b;S++)i.push(T[M],T[M+S+1],T[M+S])}return c()}var W3=`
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
`+Q0+Ma+W3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function Vd(e,t){let{geometry:n}=e,{position:o,normal:i}=n.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let a=1.538,A=.31,u=a+A,h=0;for(let f=0;f<o.count;f++){let s=o.getY(f)*c[5]+c[13];if(s>u||s<a-.002)continue;let l=o.getX(f)*c[0]+o.getZ(f)*c[8]+c[12],m=o.getX(f)*c[2]+o.getZ(f)*c[10]+c[14],d=a-t(l,m)+.045;if(!(d<=0||d>.61)){if(o.setY(f,o.getY(f)-d*(u-s)/(A*c[5])),i){let x=i.getX(f),p=i.getY(f)/(1+d/A),y=i.getZ(f),B=1/Math.max(1e-4,Math.sqrt(x*x+p*p+y*y));i.setXYZ(f,x*B,p*B,y*B)}h++}}return h&&(o.needsUpdate=!0,i&&(i.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),h}function Kd(e,t,n,o,i,c){let a=e.position,A=e._root3q,u=o.elements,h=a.array,f=A.array;if(!(h instanceof Int16Array&&a.normalized&&f instanceof Int16Array))return()=>null;let s=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,l=a.offset||0,m=n.x/32767,d=n.y/32767,x=n.z/32767,p=u[0]/32767,y=u[5]/32767,B=u[10]/32767,g=i<=2.04?[2.04]:[1,4,8];function w(b,r,v,E,I,C,Q){for(let R=b;R<r;R++){let T=t[R],M=t[R+1];if(T===M)continue;let S=f[T*4+3]*(8/32767);if(!S)continue;let k=u[12]+f[T*4]*p,_=u[13]+f[T*4+1]*y,L=u[14]+f[T*4+2]*B,F=(f[4*T]+32768>>11)*32+(f[4*T+2]+32768>>11),D=v[F];if(!D){D=new Float64Array(2+g.length*4);for(let V=0;V<D.length;V+=2)D[V]=1/0,D[V+1]=-1/0;v[F]=D,D.number=E.push(D)-1}Q[R-b]=D.number,I[0]=Math.min(I[0],k),I[2]=Math.min(I[2],L),C[0]=Math.max(C[0],k),C[2]=Math.max(C[2],L);let z=0,N=0,P=0,H=0,G=0,U=0;for(let V=T*s+l,K=M*s+l;V<K;V+=s){let O=h[V],X=h[V+2];z=Math.min(z,O),N=Math.max(N,O),P=Math.min(P,X),H=Math.max(H,X);let re=h[V+1];G=Math.min(G,re),U=Math.max(U,re)}let W=d*Math.min(1,S);D[0]=Math.min(D[0],_+G*W),D[1]=Math.max(D[1],_+U*W);for(let V=0;V<g.length;V++){let K=Math.min(S,g[V]),O=2+V*4;D[O]=Math.min(D[O],k+z*m*K),D[O+1]=Math.max(D[O+1],k+N*m*K),D[O+2]=Math.min(D[O+2],L+P*x*K),D[O+3]=Math.max(D[O+3],L+H*x*K)}}}return(b,r)=>{let v=[],E=g.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],Q=new Uint16Array(r-b);w(b,r,[],v,I,C,Q);for(let R of v)for(let T=0;T<g.length;T++){let M=new ht,S=2+T*4;M.min.set(R[S]-.39,R[0]-.19,R[S+2]-.39),M.max.set(R[S+1]+.39,R[1]+.02,R[S+3]+.39),E[T].push(M)}return{min:I,max:C,groups:E,knobs:c,tileOf:Q}}}function Yd(e,t,n,o=()=>null,i=()=>[],c=null,a=()=>null,A=()=>null){let u=new nt,h=new So,f=[],s=new nt,l=new So,m=new Y,d=new Le,x=0,p=Bi(new nt);function y(){for(;f.length;)f.pop().isolaOccluded=!1}function B(r,v=!1){if(c)for(let E of c.bodies)E.mesh.isolaRanges=!v&&r>0&&E.shown?.[r-1]||null;for(let E of t)E.mesh.isolaRanges=r>0&&E.runs?.[r-1]?.live?E.runs[r-1]:null}let g=e.onBeforeRender,w=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(r,v,E){g.apply(this,arguments),x++;let I=n.bladeView!==!1&&!n.lodRangeOff&&E.isPerspectiveCamera&&!E.isArrayCamera;I&&h.setFromProjectionMatrix(u.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));let C=I&&n.houseHides!==!1?o(E):null,Q=I&&n.bankHides!==!1?A(E):null,R=Q?C?{hides:S=>Q.hides(S)||C.hides(S)}:Q:C,T=I&&c?a(E):null;for(let S of t){let{mesh:k,c:_,width:L}=S;if(!_.cells)continue;let F=(S.runs||=[])[x-1]||={starts:new Int32Array(_.cells.first.length),counts:new Int32Array(_.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!k.visible||k.isolaOccluded)&&(CA(S,_.cells.groups[L],I&&k.frustumCulled?h:null,k.frustumCulled?R:null,F),!F.count&&I&&k.frustumCulled&&(k.isolaOccluded=!0,f.push(k)))}let M=null;if(c)for(let S of c.bodies){let{mesh:k}=S,_=S.shown||=[];I&&S.frame&&S.frame!==M&&(M=S.frame,l.setFromProjectionMatrix(s.copy(S.frame).invert().premultiply(u)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(E.matrixWorld).applyMatrix4(S.frame),m.grain=MA/(.5*E.projectionMatrix.elements[5]*r.getDrawingBufferSize(d).y)):m.grain=0);let L=I&&n.bodyRuns!==!1&&k.visible&&!k.isolaOccluded?c.pass(S,x-1,S.frame?l:h,S.indoors?T:S.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,S.frame?m:null):null;_[x-1]=L,L&&!L.count&&!k.children.length&&(k.isolaOccluded=!0,f.push(k))}if(C?.solid)for(let{mesh:S,drift:k}of i())S.visible&&!S.isolaOccluded&&S.geometry.boundingBox&&C.hides(p.local(S,k))&&(S.isolaOccluded=!0,f.push(S));B(x,!0)},e.onAfterShadows=function(){y(),B(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),x=Math.max(0,x-1),B(x)},()=>{y(),x=0,B(0)}}var O3=.35,q3=.7,Vs={top:7.75,fall:.812,ridge:-3.52};function V3(e=0){let t=O3+e,[n,o]=vt.x,[i,c]=vt.z,a=Math.SQRT1_2,A=Math.hypot(1,Vs.fall),u=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,c-t],[0,0,-1,-i-t],[0,-1,0,-.05]];for(let h of[1,-1])for(let f of[1,-1]){let s=h>0?o-t:n+t,l=f>0?c-t:i+t;u.push([h*a,0,f*a,a*(h*s+f*l-q3)])}for(let h of[1,-1])u.push([0,1/A,h*Vs.fall/A,(Vs.top-1.3*e+h*Vs.fall*Vs.ridge)/A]);return u}var K3=.55;function fl(e,t=0){let n=t?null:fl(e,K3),o=new fr().setFromMatrix4(e),i=new Y().setFromMatrixPosition(e),c=new Y,a=V3(t).map(([y,B,g,w])=>(c.set(y,B,g).applyMatrix3(o),[c.x,c.y,c.z,w+c.dot(i)])),A=a.length,u=new Float64Array(A),h=Float64Array.from(a.flat()),f=e.clone().invert(),s=0,l=0,m=0;function d(y){if(c.copy(y).applyMatrix4(f),c.x>vt.x[0]-.1&&c.x<vt.x[1]+.1&&c.z>vt.z[0]-.1&&c.z<vt.z[1]+.1)return!1;n?.from(y),s=y.x,l=y.y,m=y.z;for(let B=0;B<A;B++)u[B]=a[B][0]*s+a[B][1]*l+a[B][2]*m-a[B][3];return!0}function x(y,B,g){let w=0,b=1;for(let r=0,v=0;r<A;r++,v+=4){let E=u[r],I=h[v]*y+h[v+1]*B+h[v+2]*g-h[v+3];if(E>0){if(I>=0)return!1;let C=E/(E-I);C>w&&(w=C)}else if(I>0){let C=E/(E-I);C<b&&(b=C)}if(w>=b)return!1}return!0}function p({min:y,max:B}){if(!x((y.x+B.x)/2,(y.y+B.y)/2,(y.z+B.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?B.x:y.x,g&2?B.y:y.y,g&4?B.z:y.z))return!1;return!0}return{from:d,hides:p,through:x,solid:!0,self:n}}var Ks=-3.52,jd=.812,dc=.28,Y3=.015,{abs:j3,floor:Jd,max:J3,min:Xd,round:$d}=Math;function X3(e){let t=vt.x[0]+.12,n=vt.x[1]-.12,o=Xd(Ks-vt.z[0],vt.z[1]-Ks)-.12,i=$d((n-t)/dc),c=$d((o-.06)/dc),a=new Y,A=[],u=[],h=[0,1].map(()=>new Float32Array((i+1)*(c+1)).fill(1/0));for(let[f,s]of e)for(let l=0;l<f.count;l++){a.fromBufferAttribute(f,l).applyMatrix4(s);let m=j3(a.z-Ks),d=Jd((a.x-t)/dc),x=Jd((m-.06)/dc),p=a.y+jd*m,y=h[a.z>Ks?1:0];for(let B of[d,d+1])for(let g of[x,x+1])B>=0&&B<=i&&g>=0&&g<=c&&(y[g*(i+1)+B]=Xd(y[g*(i+1)+B],p))}return h.forEach((f,s)=>{let l=A.length/3,m=0;for(let d of f)d<1/0&&(m=J3(m,d));if(m)for(let d=0;d<=c;d++)for(let x=0;x<=i;x++){let p=f[d*(i+1)+x],y=.06+(o-.06)*d/c;if(A.push(t+(n-t)*x/i,(p<1/0?p:m-.25)-jd*y-Y3,Ks+(s?y:-y)),x&&d){let B=l+d*(i+1)+x;u.push(B,B-1,B-i-1,B-1,B-i-2,B-i-1)}}}),{pos:A,index:u}}function Zd(e,t,n){let o=new nt().copy(n.matrixWorld).invert(),i=[];e.traverse(h=>{let f=h.material?.name,s=h.isMesh&&h.geometry.attributes.position;s&&(f===t.materials.roofPaint1||f===t.materials.roofPaint2)&&(s.array||s.data?.array)&&(h.updateWorldMatrix(!0,!1),i.push([s,o.clone().multiply(h.matrixWorld)]))});let{pos:c,index:a}=X3(i);if(!a.length)return null;let A=new st;A.setAttribute("position",new _e(c,3)),A.setAttribute("normal",new _e(c.map((h,f)=>f%3===1?1:0),3)),A.setIndex(a);let u=new Ce(A,new ft({color:3809557,side:lt}));return u.name="The boards under the tiles",u.userData.houseWarp=u.userData.keepPainted=!0,n.add(u),u}var Al=128,nh=2400,eh=2;function $3(e,t=nh){let n=e.geometry,o=n?.attributes.position,i=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(i)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Z3=new nt;function th(e,t,n,o=e.geometry.attributes.position,i=null){let c=(i?Z3.multiplyMatrices(i,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,A=o.isInterleavedBufferAttribute?o.data.array:o.array,u=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,h=o.offset||0,f=o.normalized?A instanceof Int16Array?1/32767:A instanceof Uint16Array?1/65535:A instanceof Int8Array?1/127:1/255:1,s=[];for(let l=0;l<a;l+=Al*3){let m=new ht,{min:d,max:x}=m;for(let p=l,y=Math.min(a,l+Al*3);p<y;p++){let B=(t?t[p]:p)*u+h,g=A[B]*f,w=A[B+1]*f,b=A[B+2]*f,r=c[0]*g+c[4]*w+c[8]*b+c[12],v=c[1]*g+c[5]*w+c[9]*b+c[13],E=c[2]*g+c[6]*w+c[10]*b+c[14];r<d.x&&(d.x=r),r>x.x&&(x.x=r),v<d.y&&(d.y=v),v>x.y&&(x.y=v),E<d.z&&(d.z=E),E>x.z&&(x.z=E)}s.push(m.expandByScalar(n))}return s}function rh(){let e=[],t=new WeakSet,n=[],o={};function i(h,f=.02,s=!1){if(t.has(h)||!$3(h,s?1:nh))return null;t.add(h),h.updateWorldMatrix(!0,!1);let l=h.geometry,m=new Map,d=h.matrixWorld.clone(),x=s?.isMatrix4?n.find(y=>y.equals(s))||n[n.push(s.clone())-1]:null;for(let y of new Set([l.index,h.userData.lod?.near,h.userData.lod?.far,...(h.userData.lod?.fine||[]).map(B=>B.index)])){if(y===void 0||y&&!y.array)continue;let B=th(h,y?y.array:null,f,void 0,x),g=new ht;for(let w of B)g.union(w),x&&(w.room=!0,w.slack=Math.max(0,f-.02));m.set(y||o,{boxes:B,all:g,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:l.attributes.position.count})}let p={mesh:h,g:l,at:d,levels:m,runs:[],stray:f,indoors:!!s,frame:x,house:!!h.userData.houseWarp,own:h.onBeforeRender!==Ia.prototype.onBeforeRender,most:Math.max(...[...m.values()].map(y=>y.boxes.length))};return e.push(p),p}function c(h,f=null){let s=e.find(x=>x.mesh===h),l=h.userData.lod,m=h.geometry.attributes.position;if(!s||!l||!s.at.equals(h.matrixWorld))return;let d=f?{array:f,itemSize:3,count:f.length/3}:m;if(d.isInterleavedBufferAttribute?d.data.array:d.array){for(let x of[l.near,l.far,...(l.fine||[]).map(p=>p.index)])if(x?.array&&!s.levels.has(x)){let p=th(h,x.array,s.stray,d,s.frame),y=new ht;for(let B of p)y.union(B),s.frame&&(B.room=!0,B.slack=Math.max(0,s.stray-.02));s.levels.set(x,{boxes:p,all:y,bytes:x.array.BYTES_PER_ELEMENT,count:x.count}),p.length>s.most&&(s.most=p.length,s.runs.length=0)}}}function a(h,f,{whole:s,ranges:l,boxes:m,levels:d},x){let p=e.find(g=>g.mesh===h);if(!p||!p.frame||p.own||!p.levels.has(h.geometry.index))return!1;let y=[],B=new ht;for(let g=0;g<m.length;g+=6){let w=new ht;w.min.fromArray(m,g),w.max.fromArray(m,g+3),w.expandByScalar(p.stray),w.room=!0,w.slack=Math.max(0,p.stray-.02),y.push(w),B.union(w)}return p.levels.set(f,{boxes:y,all:B,bytes:f.array.BYTES_PER_ELEMENT,count:s,ranges:l,levels:d,errors:x}),y.length>p.most&&(p.most=y.length,p.runs.length=0),h.geometry.setIndex(f),h.geometry.setDrawRange(0,s),!0}let A={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function u(h,f,s,l,m=null){let{mesh:d,g:x,at:p}=h,y=d.geometry===x?h.levels.get(x.index||o):null;if(!y||!d.frustumCulled||!p.equals(d.matrixWorld))return null;let{boxes:B,bytes:g,count:w}=y,b=h.runs[f]||={starts:new Int32Array(h.most),counts:new Int32Array(h.most),count:0,drawn:0};if(b.count=b.drawn=0,!s.intersectsBox(y.all))return b;if(h.own)return B.some(R=>s.intersectsBox(R)&&!(l&&l.hides(R)))?null:A;if(y.ranges){let{ranges:R,levels:T,errors:M}=y,S=0,k=-1;for(let _=0;_<B.length;_++){let L=B[_];if(!s.intersectsBox(L)||l&&l.hides(L))continue;let F=0;if(m){let N=Math.max(L.min.x-m.x,0,m.x-L.max.x),P=Math.max(L.min.y-m.y,0,m.y-L.max.y),H=Math.max(L.min.z-m.z,0,m.z-L.max.z),G=Math.sqrt(N*N+P*P+H*H)*m.grain;for(;F<M.length&&M[F]<=G;)F++}let D=R[(_*T+F)*2],z=R[(_*T+F)*2+1];z&&(D===k?b.counts[S-1]+=z:(b.starts[S]=D*g,b.counts[S++]=z),k=D+z,b.drawn+=z)}return b.count=S,b}let r=Math.max(0,x.drawRange.start),v=Math.min(w,r+x.drawRange.count),E=Al*3,I=0,C=-eh-2,Q=0;for(let R=Math.floor(r/E),T=Math.min(B.length,Math.ceil(v/E));R<T;R++){if(!s.intersectsBox(B[R])||l&&l.hides(B[R]))continue;let M=Math.max(r,R*E),S=Math.min(v,(R+1)*E);I&&R-C<=eh+1?b.counts[I-1]+=S-Q:(b.starts[I]=M*g,b.counts[I++]=S-M),C=R,Q=S}b.count=I;for(let R=0;R<I;R++)b.drawn+=b.counts[R];return b}return{add:i,has:h=>e.some(f=>f.mesh===h),levelsOf:c,graded:a,pass:u,bodies:e}}var oh={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function hc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(oh[e.name])return oh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var ev=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function ah(e,t,n){let o=new e.Vector3,i=new e.Vector3,c=new Map,a=n.onBeforeRender;n.onBeforeRender=function(h,f,s,l){a.call(this,h,f,s,l),o.setFromMatrixPosition(s.matrixWorld),c.clear()};let A=h=>{let f=c.get(h);if(f===void 0){let s=h.boundingSphere||h.geometry.boundingSphere;f=s?ev(o,i.copy(s.center).applyMatrix4(h.matrixWorld),s.radius*h.matrixWorld.getMaxScaleOnAxis()):1/0,c.set(h,f)}return f},u=(h,f)=>{if(h.groupOrder!==f.groupOrder)return h.groupOrder-f.groupOrder;if(h.renderOrder!==f.renderOrder)return h.renderOrder-f.renderOrder;let s=A(h.object),l=A(f.object);return s===l?h.material.id-f.material.id||h.id-f.id:s<l?-1:1};return t.setOpaqueSort(u),u}var{abs:mc,atan2:pc,ceil:sh,cos:ul,floor:Ys,max:as,min:tv,PI:dl,sin:hl,sqrt:ih}=Math,gc=(e,t)=>ih(e*e+t*t),Lo=300,Cr=.5,ov=84,js=sh(ov/Cr),nv=.06,rv=.1,ml=.06;function ch(e,t=.02){let{N:n,x0:o,z0:i,cw:c,ch:a,h:A}=e,u=new Float32Array(Lo*js),h=new Float32Array(Lo),f=NaN,s=0,l=0,m=0,d=2*dl/Lo,x=0,p=!0,y=(w,b)=>{let r=Ys((w-o)/c-.5),v=Ys((b-i)/a-.5);if(r<0||v<0||r>=n-1||v>=n-1)return-9;let E=v*n+r;return tv(A[E],A[E+1],A[E+n],A[E+n+1])};function B(w){if(!(w.y<t-.2))return!1;if(mc(w.x-f)+mc(w.y-s)+mc(w.z-l)<ml)return!0;f=w.x,s=w.y,l=w.z;let b=o+n*c,r=i+n*a;if(x=Ys(gc(as(o-f,0,f-b),as(i-l,0,l-r))/Cr)*Cr,p=x<4,m=-dl,d=2*dl/Lo,!p){let v=pc((i+r)/2-l,(o+b)/2-f),E=ul(v),I=hl(v),C=0;for(let Q of[o-f,b-f])for(let R of[i-l,r-l])C=as(C,mc(pc(E*R-I*Q,E*Q+I*R)));m=v-C,d=2*C/(Lo-1)}for(let v=0;v<Lo;v++){let E=ul(m+v*d),I=hl(m+v*d),C=-1/0,Q=!0;h[v]=0;for(let R=0,T=v*js;R<js;R++,T++){let M=y(f+E*(x+(R+.5)*Cr),l+I*(x+(R+.5)*Cr));M<t+nv?(C=-1/0,Q=!1):(C=as(C,(M-rv-s)/(x+(R+1)*Cr)),Q&&p&&(h[v]=x+(R+1)*Cr)),u[T]=C}}return!0}function g({min:w,max:b}){let r=as(w.x-f,0,f-b.x),v=as(w.z-l,0,l-b.z),E=gc(r,v)-ml,I=Ys((E-x)/Cr)-2;if(I<0||I>=js)return!1;let C=(w.x+b.x)/2-f,Q=(w.z+b.z)/2-l,R=pc(Q,C),T=gc(b.x-w.x,b.z-w.z)/2,M=gc(C,Q);if(M<2*T)return!1;let S=T/ih(M*M-T*T),k=M+T,_=(b.y-s+ml)/E,L=p?R-m:pc(hl(R-m-d*Lo/2),ul(R-m-d*Lo/2))+d*Lo/2,F=Ys((L-S)/d)-1,D=sh((L+S)/d)+1;if(!p&&(F<0||D>=Lo))return!1;for(let z=F;z<=D;z++){let N=(z%Lo+Lo)%Lo;if(!(u[N*js+I]>_)||h[N]&&k>h[N]-1)return!1}return!0}return{from:B,hides:g}}var lh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],av=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],sv=[7,4,9,9,4,11,4,0,11,11,0,13],vc=[lh,av,sv];function fh(e,t){let n=0,o=e.length*16;for(;n<o;){let i=n+o>>1;e[i>>4]>t?o=i:n=i+1}return n*3}function Ah(e,t,n){let o=e.index.array,i=o.length/48;if(!i||i>65536||!Number.isInteger(i))return null;let c=new Uint32Array(i),a=new Float32Array(i);for(let l=0;l<i;l++){let m=l*48,d=o[m];for(let p=1;p<48;p++)if(o[m+p]!==d+lh[p])return null;let x=Math.min(4095,Math.max(0,t(d)*4096|0));c[l]=x<<16|l}c.sort();for(let l=0;l<i;l++)a[l]=t(o[(c[l]&65535)*48]);let A=fh(a,n),u=A/48,h=[],f=0;for(let l of vc)h.push(f),f+=u*l.length;let s=new o.constructor(f);for(let l=0;l<u;l++){let m=o[(c[l]&65535)*48];vc.forEach((d,x)=>{for(let p=0;p<d.length;p++)s[h[x]+l*d.length+p]=m+d[p]})}return e.setIndex(new e.index.constructor(s,1)),{split:A,seeds:a,at:h}}function pl(e,{split:t,seeds:n,at:o},i,c,a){let A=fh(n,i)/48,u=a?2:Math.min(2,Math.floor(c)),h=vc[u].length,f=u<2&&A*48===t?Math.floor(A*(c-u)):0;e.setDrawRange(o[u]+f*h,(A-f)*h+(f?f*vc[u+1].length:0))}function uh(e,t){let n=e.index.array,o=n.length/3,i=new Float32Array(o);for(let f=0;f<o;f++)i[f]=t(n[f*3]);let c=4096,a=new Uint32Array(c+1),A=f=>Math.min(c-1,Math.max(0,f*c|0));for(let f=0;f<o;f++)a[A(i[f])+1]++;for(let f=0;f<c;f++)a[f+1]+=a[f];let u=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),h=new Float32Array(o);for(let f=0;f<o;f++){let s=a[A(i[f])]++;u[s*3]=n[f*3],u[s*3+1]=n[f*3+1],u[s*3+2]=n[f*3+2],h[s]=i[f]}return e.setIndex(new Ge(u,1)),h}var dh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let i=n+o>>1;e[i]>t?o=i:n=i+1}return n*3},ss=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function hh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:i=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,A=null,u=e,h=n,f=null,s=0;function l(x,p,y=!1){let B=x.geometry.index.count;if(f=y?Ah(x.geometry,p,e):null,A=f?null:uh(x.geometry,p),a=x,m(u,h),f){let g=null,w=x.geometry;x.onBeforeShadow=()=>{g={...w.drawRange},pl(w,f,u,1,!0)},x.onAfterShadow=()=>{g&&w.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${B/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/B*100).toFixed(0)} %`)}function m(x,p,y=!1){c.uLeafKeep.value=x,c.uLeafScale.value=p,f?pl(a.geometry,f,x,s,y):a&&a.geometry.setDrawRange(0,dh(A,x))}function d(x,p=0){if(s=i?ss(10,17,x)+ss(18,30,x):ss(Math.max(10,.017*p),Math.max(18,.034*p),x)+ss(Math.max(28,.049*p),Math.max(52,.096*p),x),i){let y=ss(i.from,i.to,x);u=e+(i.keep-e)*y,h=Math.min(Math.sqrt(.76/u),n)}return u}return{uniforms:c,attach:l,update:d,main:()=>m(u,h),mirror:()=>m(Math.min(t,u*(t/e)),i?h:o,!0),keep:e}}function mh({near:e=1,far:t=.3,from:n=40,to:o=90}){let i=[];function c(A,u){let h=uh(A.geometry,u);A.geometry.computeBoundingSphere(),i.push({o:A,seeds:h})}function a(A){for(let{o:u,seeds:h}of i){let f=u.geometry.boundingSphere.center.clone().applyMatrix4(u.matrixWorld),s=Math.hypot(A.position.x-f.x,A.position.z-f.z)-u.geometry.boundingSphere.radius*u.getWorldScale(new Y).x;u.geometry.setDrawRange(0,dh(h,e+(t-e)*ss(n,o,s)))}}return{attach:c,update:a}}var ph=!1;function $n(e){ph||(ph=!0,oo({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function gh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function vh(e){addEventListener("error",()=>{gh()&&$n("The island could not load.")}),addEventListener("unhandledrejection",()=>{gh()&&$n("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),$n("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function xh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Pt={uniform:{value:new Y(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1},iv=Pt.step.toFixed(2),cv=10,gl=8,Cn=36,Sr=12,lv=e=>e!==0&&(e&1)===0,yh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0;function fv(e,t,n,o){let i=n.length/4,c=0,a=s=>{for(let l=0;l<i;)lv(n[l*4+3])?((e[(l+6)*3+1]||e[(l+7)*3+1])&&s(l),l+=gl):l++};a(()=>c++);let A=new Int16Array(c*Cn),u=new Uint8Array(c*Sr),h=new Float32Array(c),f=0;return a(s=>{let l=f*Cn,m=f*Sr;for(let d=s;d<s+gl;d++)A[l++]=e[d*3],A[l++]=e[d*3+1],A[l++]=e[d*3+2],A[l++]=d-s&1?d-s===1?o[s]-32768:0:Math.round(t[d*4+3]*32767/255);for(let d=0;d<4;d++)A[l++]=n[s*4+d];for(let d=s;d<s+gl;d+=2)for(let x=0;x<3;x++)u[m++]=t[d*4+x]+t[d*4+4+x]+1>>1;h[f++]=o[s]/65535}),{count:c,shape:A,tint:u,own:h}}var wh="swA swB swC swD swE swF swG swH".split(" "),Eh=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${wh.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${iv}, away = smoothstep(.66 * far, far, off);
    vec4 soft = vec4(u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t), hard = max(1. - abs(vec4(0., 1., 2., 3.) - at), 0.), w = mix(soft, hard, away);
    bool other = (gl_VertexID & 1) == 1;
    vec3 a = swA.xyz, b = swC.xyz, c = swE.xyz, d = swG.xyz, a1 = swB.xyz, b1 = swD.xyz, c1 = swF.xyz, d1 = swH.xyz;
    vec3 spine = .5 * mat4x3(a + a1, b + b1, c + c1, d + d1) * w, half_ = .5 * mat4x3(a1 - a, b1 - b, c1 - c, d1 - d) * w * mix(1.22 * mix(.30, 1., smoothstep(0., .30, t)), 1., away);
    swPos = (spine + (other ? half_ : -half_)) * mix(1., 1. - smoothstep(.45 * far, .98 * far, off), step(.5, swD.w));
    _height4 = vec4(dot(vec4(swA.w, swC.w, swE.w, swG.w), w)); _phase = (swB.w * 32767. + 32768.) / 65535.;
    swTint = mat4x3(swT0.rgb, vec3(swT0.a, swT1.rg), vec3(swT1.ba, swT2.r), swT2.gba) * w;
  }
  #endif
`,bh=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function Av(e,t,n,o){let i=l=>{let m=Math.sin(n*917.3+l*78.2)*43758.5;return m-Math.floor(m)},c=1.5*(i(1)-.5),a=Math.cos(c)*(.78+.18*i(2)),A=Math.sin(c)*(.78+.18*i(2)),u=6.2832*i(3),h=.08+.11*i(4),f=.74+.24*i(5);for(let l=t;l<t+32;l+=4){let m=e[l],d=e[l+2];e[l]=a*m+A*d,e[l+1]*=f,e[l+2]=a*d-A*m}e[t+15]=32767;let s=(l,m)=>{e[t+l]=Math.max(-32767,Math.min(32767,e[t+l]+m/o[l-32]))};s(32,h*Math.cos(u)),s(33,-.012),s(34,h*Math.sin(u))}function Bh(e,t,{pairs:n=10,reach:o=Pt.reach,thick:i=!1,sync:c=!1}={}){Pt.reach=o,Pt.sync=c;let a=e.getContext(),A=new nt,u=new Map,h=new Le(1e6,1e6),f=null,s=null,l=0,m=1,d,x,p=!0,y=0;function B(v){let E=new dA,I=[];l=v;for(let C=2;C<n*2;C+=2)I.push(C-2,C-1,C,C-1,C+1,C);E.setIndex(I),E.setAttribute("position",new Ge(new Float32Array(n*6),3)),d=new A0(new Int16Array(v*Cn),Cn),x=new A0(new Uint8Array(v*Sr),Sr);for(let C of[d,x])C.setUsage(ui);wh.forEach((C,Q)=>E.setAttribute(C,new Ln(d,4,Q*4,!0))),E.setAttribute("_root3q",new Ln(d,4,32,!0));for(let C=0;C<3;C++)E.setAttribute("swT"+C,new Ln(x,4,C*4,!0));return E.instanceCount=0,E.boundingSphere=new $t,E}function g(v){return s||(s=v.clone(),s.onBeforeCompile=v.onBeforeCompile,Object.hasOwn(v,"customProgramCacheKey")&&(s.customProgramCacheKey=v.customProgramCacheKey),s.defines={...v.defines,SWARD:n-1},s.name=(v.name||"blade")+" sward",s)}function w(v){let E=v.mesh.geometry,I=E.attributes,C=I.position.count,Q=[I.position,I.color,I._root3q,I._phase].map(_=>e.isolaAttributes.get(_)?.buffer);if(Q.some(_=>!_))return null;let R=[C*6,C*4,C*8,C*2],T=R.reduce((_,L)=>_+L),M=a.createBuffer(),S=0;a.bindBuffer(a.COPY_WRITE_BUFFER,M),a.bufferData(a.COPY_WRITE_BUFFER,T,a.STREAM_READ),Q.forEach((_,L)=>{a.bindBuffer(a.COPY_READ_BUFFER,_),a.copyBufferSubData(a.COPY_READ_BUFFER,a.COPY_WRITE_BUFFER,0,S,R[L]),S+=R[L]}),a.bindBuffer(a.COPY_READ_BUFFER,null),a.bindBuffer(a.COPY_WRITE_BUFFER,null);let k=Pt.sync?null:a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0);return a.flush(),{buffer:M,wait:k,n:C,total:T,seen:y,blades:null}}function b(v){if(v.blades)return!0;if(v.wait){let C=a.clientWaitSync(v.wait,0,0);if(C!==a.ALREADY_SIGNALED&&C!==a.CONDITION_SATISFIED)return!1;a.deleteSync(v.wait)}let E=new ArrayBuffer(v.total),I=v.n;return a.bindBuffer(a.COPY_READ_BUFFER,v.buffer),a.getBufferSubData(a.COPY_READ_BUFFER,0,new Uint8Array(E)),a.bindBuffer(a.COPY_READ_BUFFER,null),a.deleteBuffer(v.buffer),v.buffer=v.wait=null,v.blades=fv(new Int16Array(E,0,I*3),new Uint8Array(E,I*6,I*4),new Int16Array(E,I*10,I*4),new Uint16Array(E,I*18,I)),p=!0,!0}function r(v,E,I){let C=t.c.value,Q=t.h.value,R=[Q.x/32767,Q.y/32767,Q.z/32767],T=Pt.reach*Pt.reach,M=Array.from({length:Math.ceil(Pt.reach*3)},()=>[]),S=0,k=0;I.forEach(({blades:_},L)=>{for(let F=0;F<_.count;F++){let D=F*Cn+32,z=C.x+R[0]*_.shape[D]-v,N=C.z+R[2]*_.shape[D+2]-E,P=z*z+N*N;if(P>=T)continue;let H=Math.sqrt(P);_.own[F]<=Math.max(bi(Math.max(0,H-1)),bi(H),bi(H+1))+1e-4&&(M[Math.floor(H*3)].push(L*65536+F),S+=i?2:1)}}),S>l&&(f.geometry.dispose(),f.geometry=B(Math.ceil(S*1.35)));for(let _ of M)for(let L of _){let F=I[L>>>16].blades,D=L&65535;for(let z=0;z<=+i;z++)d.array.set(F.shape.subarray(D*Cn,(D+1)*Cn),k*Cn),x.array.set(F.tint.subarray(D*Sr,(D+1)*Sr),k*Sr),z&&Av(d.array,k*Cn,F.own[D],R),k++}for(let[_,L]of[[d,Cn],[x,Sr]])_.clearUpdateRanges(),_.addUpdateRange(0,S*L),_.needsUpdate=!0;f.geometry.instanceCount=S,h.set(v,E),p=!1}return{get mesh(){return f},held:u,state:Pt,material:g,update(v){let E=Pt.uniform.value,I=jo[0];if(!I?.near||!I.mesh.parent)return;f||(f=new Ce(B(1024),g(I.near)),f.name="near_sward",f.renderOrder=-1,f.castShadow=!1,f.matrixAutoUpdate=!1,f.raycast=()=>{},I.mesh.parent.add(f),f.matrix.copy(I.mesh.matrix),f.updateMatrixWorld(!0),A.copy(f.matrixWorld).invert(),m=f.matrixWorld.getMaxScaleOnAxis()),f.material.clippingPlanes!==I.near.clippingPlanes&&(f.material.clippingPlanes=I.near.clippingPlanes,f.material.clipIntersection=I.near.clipIntersection,f.material.needsUpdate=!0),y++;let{x:C,y:Q,z:R}=v.position,T=Pt.reach+Pt.step,M=[],S=Pt.on,k=!1;if(Pt.on)for(let F of jo){let{min:D,max:z}=F.c,N=Math.max(D[0]-C,0,C-z[0]),P=Math.max(D[1]-Q,0,Q-z[1]),H=Math.max(D[2]-R,0,R-z[2]);if(N*N+P*P+H*H>T*T)continue;k=!0;let G=u.get(F);if(!G){if(G=w(F),!G){S=!1;continue}u.set(F,G)}G.seen=y,b(G)?M.push(G):S=!1}let _=Math.hypot(C-h.x,R-h.y);if(S&&k&&(p||_>Pt.step)){r(C,R,M);for(let[F,D]of u)u.size>cv&&D.seen!==y&&D.blades&&u.delete(F)}let L=Pt.on&&k&&Math.hypot(C-h.x,R-h.y)<1.2&&f.geometry.instanceCount>0;E.set(h.x,h.y,L?Pt.reach*Pt.reach:-1),f.visible=L,L&&(f.geometry.boundingSphere.center.set(h.x,Q-1.5,h.y).applyMatrix4(A),f.geometry.boundingSphere.radius=(Pt.reach+4)/m)}}}var uv=2.823529411764706,dv=2,hv=130,vl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Ih(e,t,n=0,o=65536){let{nb:i,cnt:c,pat:a,root:A,phase:u,pos:h,hf:f,col:s}=e,l=new Uint32Array(i+1),m=new Map,d=new Map;for(let b=0;b<i;b++)l[b+1]=l[b]+c[b];let x=b=>a[b]*16+c[b],p=(b,r)=>(b+512)*1024+r+512,y=b=>[A[b*3]*1,A[b*3+2]*.68];for(let b=0;b<i;b++)if(u[b]<t){let[r,v]=y(b),E=p(Math.floor(r/256),Math.floor(v/256)),I=m.get(E);I||m.set(E,I=[]),I.push(b),I=d.get(x(b)),I||d.set(x(b),I=[]),I.push(b)}let B=new Float32Array(i);for(let b=0;b<i;b++)if(u[b]<t){let r=255;for(let v=l[b];v<l[b+1];v++)r=Math.min(r,f[v*4]);B[b]=r*uv}let g=(b,r,v)=>{let E=A[b*3+1]*.033,I=Math.floor(r/256),C=Math.floor(v/256),Q=0,R=0;for(let T=I-1;T<=I+1;T++)for(let M=C-1;M<=C+1;M++)for(let S of m.get(p(T,M))||[]){if(B[S]>600)continue;let k=A[S*3]*1-r,_=A[S*3+2]*.68-v,L=1/(k*k+_*_+900);Q+=L*(A[S*3+1]*.033-B[S]),R+=L}return R?E-Q/R:0},w=0;for(let b=0;b<i;b++){if(u[b]<t||u[b]>=o)continue;let[r,v]=y(b),E=vl(n+b),I=vl(n+b+1540483477),C=E*6.283185307179586,Q=380+380*I,R=r+Q*Math.cos(C),T=v+Q*Math.sin(C),M=x(b),S=-1,k=1/0,_=Math.floor(R/256),L=Math.floor(T/256),F=g(b,r,v);if(F>hv)continue;for(let U=0;U<=3&&(U-1)*256<k;U++)for(let W=_-U;W<=_+U;W++)for(let V=L-U;V<=L+U;V++)if(Math.max(Math.abs(W-_),Math.abs(V-L))===U)for(let K of m.get(p(W,V))||[]){if(x(K)!==M)continue;let O=Math.hypot(A[K*3]*1-R,A[K*3+2]*.68-T)+dv*Math.abs(B[K]-F);O<k&&(k=O,S=K)}if(S<0){let U=d.get(M);if(!U)continue;S=U[Math.floor(I*U.length)]}let D=(vl(n+b+461845907)-.5)*.9,z=Math.cos(D),N=Math.sin(D),P=l[b]*4,H=l[S]*4,G=c[b]*4;for(let U=0;U<G;U+=4){let W=h[H+U],V=h[H+U+2];h[P+U]=Math.round(z*W+N*V),h[P+U+1]=h[H+U+1],h[P+U+2]=Math.round(z*V-N*W),f[P+U]=f[H+U],s[P+U]=s[H+U],s[P+U+1]=s[H+U+1],s[P+U+2]=s[H+U+2]}w++}return w}var El="ISOLA_meadow_codec",mv=843271497,yl=11,xc=1<<yl,Ch=1<<23,yc=64,wl=yc+88,pv=0,gv=1,vv=11,xv=12,yv=13,wv=14,Ev=24,Rh=32,kh=Rh+128,Th=kh+64,Dh=Th+48,Sh=Dh+8;var Mh=e=>e>>>1^-(e&1),bv=255/720,zh=8192,bl=32768,Bv=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function wc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function bc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Ec(e,t,n,o,i){let c=bc(e,t,n,i),a=n-.5-c*o,A=n+.5-c*o,u=a>e[t]?a:e[t],h=A<e[t+1]?A:e[t+1];return u<h?(e[t]=u,e[t+1]=h,!0):(e[t]=a,e[t+1]=A,!1)}var Iv=(e,t)=>e>>t&1&&e>>t+1===0;function xl(e,t,n,o,i,c,a){let A=new Float64Array(2),u=!1;for(let h=0;h<n;h++){if(Iv(a,h))continue;if(!u){wc(A,0,e[(t+h)*4+o]),u=!0;continue}let f=e[(t+h)*4+o],s=bc(A,0,f,c),l=Math.round(s*i+A[0]),m=Math.round(s*i+A[1]);if(f!==l&&(f!==m||m===l)||!Ec(A,0,f,i,c))return 0}return 1}function Cv(e,t,n){let o=255;for(let c=0;c<n;c++)e[(t+c)*4]<o&&(o=e[(t+c)*4]);let i=0;for(let c=0;c<n;c++)e[(t+c)*4]===o&&(i|=1<<c);return i}function Sv(e,t,n,o){let{nb:i,cnt:c,pat:a,root:A}=n,u=0,h=0,f=0;for(let l=0;l<i;l++){let m=c[l]=e.res(pv,8,c[l]);a[l]=e.res(gv+(m<9?m:9),0,a[l]),u=A[l*3]=e.res(vv,u,A[l*3]),h=A[l*3+1]=e.res(xv,h,A[l*3+1]),f=A[l*3+2]=e.res(yv,f,A[l*3+2])}let s=new Uint32Array(i+1);for(let l=0;l<i;l++)s[l+1]=s[l]+c[l];Qh(e,n,o,s,!0),t&&Qh(t,n,o,s,!1)}function Qh(e,t,n,o,i){let{nb:c,cnt:a,pat:A,phase:u,pos:h,hf:f,col:s}=t,l=e.enc,m=n.w,d=n.cw,x=n.cs,p=[n.step[0],n.step[2],n.step[1]],y=p.map(C=>1/C),B=new Float64Array(24),g=new Float64Array(32),w=new Float64Array(6),b=new Float64Array(3),r=[];for(let C of Object.keys(m)){let Q=new Float64Array(256);m[C].forEach((R,T)=>{R&&R.forEach((M,S)=>M.forEach((k,_)=>{Q[(T*4+S)*8+_]=k}))}),r[C]=Q}let v=128,E=128,I=128;for(let C=0;C<c;C++){if(u[C]<zh!==i)continue;let Q=o[C],R=a[C],T=A[C],M=T===0&&R===8?0:1,S=r[T],k=d[T],_=e.res(wv+(R<9?R:9),3,l?Cv(f,Q,R):0),L=e.res(Ev+M,5,l?xl(h,Q,R,0,p[0],y[0],_)|xl(h,Q,R,1,p[1],y[1],_)<<1|xl(h,Q,R,2,p[2],y[2],_)<<2:0),F=0,D=0,z=0,N=!1;for(let G=0;G<R;G++){let U=(Q+G)*4,W=_>>G&1,V=W&&_>>G+1===0,K=Rh+(M*8+(G<7?G:7))*8;if(V)h[U]=e.res(K+6,-F,h[U]),h[U+2]=e.res(K+6,-z,h[U+2]),h[U+1]=e.res(K+6,-D,h[U+1]);else{if(G===0)b[0]=0,b[1]=0,b[2]=0;else if(S){let ee=B[0],ce=B[1],oe=B[2],$=G*32;for(let Z=1;Z<G;Z++){let pe=g[Z*4],ue=g[Z*4+1],le=g[Z*4+2],me=S[$+Z-1],he=S[$+8+Z-1];ee+=me*pe-he*le,oe+=me*le+he*pe,ce+=S[$+16+Z-1]*ue+S[$+24+Z-1]*g[Z*4+3]}b[0]=ee,b[1]=ce,b[2]=oe}else b[0]=B[(G-1)*3],b[1]=B[(G-1)*3+1],b[2]=B[(G-1)*3+2];for(let ee=0;ee<3;ee++){let ce=U+ee;if(N&&L>>ee&1){let oe=p[ee],$=e.res(K+3+ee,bc(w,ee*2,b[ee],y[ee]),l?bc(w,ee*2,h[ce],y[ee]):0),Z=$*oe+w[ee*2],pe=$*oe+w[ee*2+1],ue=Math.round(Z),le=Math.round(pe);if(ue===le)h[ce]=ue;else{let me=(ue+.5-Z)/(pe-Z),he=me<0?0:me>=1?7:Math.floor(me*8);h[ce]=ue+e.res(Dh+he,0,h[ce]-ue)}}else h[ce]=e.res(K+ee,Math.round(b[ee]),h[ce])}}let O=h[U],X=h[U+1],re=h[U+2];if(B[G*3]=O,B[G*3+1]=X,B[G*3+2]=re,G){let ee=O-B[0],ce=re-B[2];g[G*4]=ee,g[G*4+1]=X-B[1],g[G*4+2]=ce,g[G*4+3]=Math.sqrt(ee*ee+ce*ce)}W&&(F+=O,D+=X,z+=re),!V&&(N?(L&1&&Ec(w,0,O,p[0],y[0]),L&2&&Ec(w,2,X,p[1],y[1]),L&4&&Ec(w,4,re,p[2],y[2])):(wc(w,0,O),wc(w,2,X),wc(w,4,re),N=!0))}let P=-1;for(let G=0;G<R;G++){let U=(Q+G)*4,W=_>>G&1,V=kh+(M*8+(G<7?G:7))*4,K;if(W&&P>=0)K=e.res(V,P,f[U]);else{let O=-1,X=-1;for(let ee=G-1;ee>=0;ee--){let ce=f[(Q+ee)*4];if(ce>0&&ce<255){O=ee;break}X<0&&(X=ee)}let re=O>=0?1:2;if(O<0&&(O=X),O>=0){let ee=Math.round(f[(Q+O)*4]+bv*(B[G*3+1]-B[O*3+1]));ee=ee<0?0:ee>255?255:ee,K=e.res(V+re,ee,f[U])}else K=e.res(V+3,0,f[U])}f[U]=K,W&&P<0&&(P=K)}let H=Q*4;for(let G=0;G<R;G++){let U=(Q+G)*4,W=M*8+(G<7?G:7),V=Th+W*3,K=k&&k[G],O,X,re;if(G===0)O=E,X=v,re=I;else if(K){let pe=s[H],ue=s[H+1],le=s[H+2],me=K[0],he=K[1],ze=K[2];X=pe+me[G-1],O=ue+he[G-1],re=le+ze[G-1];for(let Fe=1;Fe<G;Fe++){let Te=H+Fe*4;X+=me[Fe-1]*(s[Te]-pe),O+=he[Fe-1]*(s[Te+1]-ue),re+=ze[Fe-1]*(s[Te+2]-le)}}else X=s[U-4],O=s[U-3],re=s[U-2];let ee=e.res(V+1,Math.round(O),s[U+1]),ce=ee-O,oe=x[W],$=e.res(V,Math.round(X+oe[0]*ce),s[U]),Z=e.res(V+2,Math.round(re+oe[1]*ce),s[U+2]);s[U]=$,s[U+1]=ee,s[U+2]=Z,G===0&&(v=$,E=ee,I=Z)}}}function _h(e){let t=0,n=()=>{let a=0,A=0,u;do u=e[t++],a+=(u&127)*2**A,A+=7;while(u&128);return a},o=new Uint32Array(Sh*wl),i=new Uint8Array(Sh*xc),c=n();for(let a=0;a<c;a++){let A=n(),u=n(),h=0,f=0;for(let s=0;s<u;s++){h+=n();let l=n();o[A*wl+h]=l|f<<16,i.fill(h,A*xc+f,A*xc+f+l),f+=l}}return{fc:o,lut:i}}var Bc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,i=o&xc-1,c=this.lut[t<<yl|i],a=this.fc[t*wl+c];if(o=(a&65535)*(o>>>yl)+i-(a>>>16),o<Ch){let h=this.buf;do o=(o<<8|h[this.p++])>>>0;while(o<Ch)}if(this.x=o,c<yc)return n+Mh(c);let A=c-yc,u=A>>2;return n+Mh(((4|A&3)<<u|this.raw(u))+yc-4)}};function Lh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==mv)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return i.body=8+o,i}function Mv(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Fh(e,t,n,o,i,c=!1){let a=Mv(n.nb,n.nv);for(let A=0;A<n.nb;A++)a.phase[A]=Bv(n.b0+A);return Sv(new Bc(e,o.rans,o.bits),i?new Bc(e,i.rans,i.bits):null,a,t),c&&!i&&Ih(a,zh,n.b0,c===!0?65536:c),Qv(a)}var Hh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Qv(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),i=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],i[a*4]=e.cnt[a],c[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:i.buffer,pattern:c.buffer}}function Bl(e,t,n,o){let i=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+o.a,a={rans:i.subarray(c,c+o.aRans),bits:i.subarray(c+o.aRans,c+o.aRans+o.aBits)},A=null;if(n){let u=n instanceof Uint8Array?n:new Uint8Array(n);A={rans:u.subarray(o.b,o.b+o.bRans),bits:u.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:A}}function Il(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Rv(e){let t={},n=[];for(let[o,[i,c,a]]of Object.entries(Hh)){let A=i*c,u=a==="b",h=new Uint8Array((u?e.nb:e.nv)*A);n.push({name:o,dst:h,stride:A,blade:u}),t[o]=h.buffer}return{views:t,put(o,i){let c=e.segments[o];for(let{name:a,dst:A,stride:u,blade:h}of n)A.set(new Uint8Array(i[a]),(h?c.b0:c.v0)*u)}}}var Nh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function kv(e,t,{workerUrl:n,workers:o=4,twins:i=!1}={}){let c=Lh(e),a=c.segments,A=Math.min(a.length,o),u=Rv(c),h=async()=>{let s=_h(Il(c,e));for(let[l,m]of a.entries()){await new Promise(p=>setTimeout(p,0));let{a:d,b:x}=Bl(c,e,t,m);u.put(l,Fh(s,c.params,m,d,x,i))}return{header:c,views:u.views}};if(!n||A<1||typeof Worker>"u")return h();let f=[];try{await new Promise((s,l)=>{let m=0,d=0,x=p=>{if(m>=a.length)return;let y=m++,{a:B,b:g}=Bl(c,e,t,a[y]),w={i:y,seg:a[y],params:c.params,twins:i,a:Nh(B),b:Nh(g)};p.tables||(w.tables=Il(c,e).slice(),p.tables=!0),p.postMessage(w,[w.a.rans.buffer,w.a.bits.buffer,...w.b?[w.b.rans.buffer,w.b.bits.buffer]:[],...w.tables?[w.tables.buffer]:[]])};for(let p=0;p<A;p++){let y=new Worker(n,{type:"module"});y.onmessage=({data:B})=>{if(B.error){l(new Error("meadow worker: "+B.error));return}try{u.put(B.i,B.views)}catch(g){l(g);return}++d===a.length?s():x(y)},y.onerror=B=>l(B.error||new Error("meadow worker: "+(B.message||"failed to start"))),f.push(y),x(y)}})}catch(s){return console.warn("meadow: decoding on the main thread ("+s.message+")"),h()}finally{for(let s of f)s.terminate()}return{header:c,views:u.views}}var Ic=class{constructor(t,n){this.name=El,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[El];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let i=performance.now();return kv(o,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-i,c))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Ph(e,t,n,o){let i=new Uint32Array(e.count+1),c=new Uint16Array(e.count),a=0;for(let A=0;A<e.count;A++){A&&!(A&16383)&&await o();let u=e.getX(A);i[A+1]=i[A]+u,c[A]=Math.round(t.getX(A)*65535),(!n||c[A]<32768||c[A]===65535)&&(a+=u)}return{fileStart:i,bph:c,capacity:a}}async function Gh(e,t,n,o,i=!1){let c=e.position,a=e.color,A=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!a?.normalized||!A?.normalized||c.itemSize!==3||a.itemSize!==3||A.itemSize!==4||c.data?.stride!==4||a.data?.stride!==4||c.offset||a.offset||A.isInterleavedBufferAttribute||c.count!==a.count||c.count!==A.count||!(c.array instanceof Int16Array&&a.array instanceof Uint8Array&&A.array instanceof Uint8Array))return null;let u=c.array,h=a.array,f=A.array,s=t.length-1,l=t[s],m=i||l===c.count,d=m?u:new Int16Array(3*l),x=m?h:new Uint8Array(4*l);function p(y,B){let g=3*t[y],w=4*t[y];for(let b=y;b<B;b++){let r=4*t[b+1];for(let v=4*n[b];w<r;v+=4)d[g++]=u[v],d[g++]=u[v+1],d[g++]=u[v+2],x[w++]=h[v],x[w++]=h[v+1],x[w++]=h[v+2],x[w++]=f[v]}}for(let y=0;y<s;y+=8192)y&&await o(),p(y,Math.min(y+8192,s));return{position:new Ge(d.subarray(0,3*l),3,!0),paint(y,B,g){let w=new nA(x.subarray(4*B,4*g),4);y.setAttribute("color",new Ln(w,3,0,!0)),y.setAttribute("_height4",new Ln(w,1,3,!0))}}}var Tv=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:i,transfer:c}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(i,c)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Dv=0,Uh=2,zv=1,Wh=2,_v=0,Lv=1,Fv=10,Hv=0,Vh=9,Kh=15,Yh=16,jh=22,Jh=37,Xh=43,$h=76,Zh=83,em=97,tm=100,om=103,nm=109,rm=165,am=166,Nv=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Js=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},_w=new Uint8Array([0]),mo=[171,75,84,88,32,50,48,187,13,10,26,10];function Oh(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Pv(e){let t=new Uint8Array(e.buffer,e.byteOffset,mo.length);if(t[0]!==mo[0]||t[1]!==mo[1]||t[2]!==mo[2]||t[3]!==mo[3]||t[4]!==mo[4]||t[5]!==mo[5]||t[6]!==mo[6]||t[7]!==mo[7]||t[8]!==mo[8]||t[9]!==mo[9]||t[10]!==mo[10]||t[11]!==mo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Nv,o=17*Uint32Array.BYTES_PER_ELEMENT,i=new Js(e,mo.length,o,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32();let c=i._nextUint32();n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),A=i._nextUint32(),u=i._nextUint32(),h=i._nextUint32(),f=i._nextUint64(),s=i._nextUint64(),l=new Js(e,mo.length+o,3*c*8,!0);for(let _=0;_<c;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+l._nextUint64(),l._nextUint64()),uncompressedByteLength:l._nextUint64()});let m=new Js(e,a,A,!0),d={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},x=(d.descriptorBlockSize/4-6)/4;for(let _=0;_<x;_++){let L={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=m._nextInt32(),L.sampleUpper=m._nextInt32()):(L.sampleLower=m._nextUint32(),L.sampleUpper=m._nextUint32()),d.samples[_]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let p=new Js(e,u,h,!0);for(;p._offset<h;){let _=p._nextUint32(),L=p._scan(_),F=Oh(L),D=p._scan(_-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?Oh(D):D,p._offset%4&&p._skip(4-p._offset%4)}if(s<=0)return n;let y=new Js(e,f,s,!0),B=y._nextUint16(),g=y._nextUint16(),w=y._nextUint32(),b=y._nextUint32(),r=y._nextUint32(),v=y._nextUint32(),E=[];for(let _=0;_<c;_++)E.push({imageFlags:y._nextUint32(),rgbSliceByteOffset:y._nextUint32(),rgbSliceByteLength:y._nextUint32(),alphaSliceByteOffset:y._nextUint32(),alphaSliceByteLength:y._nextUint32()});let I=f+y._offset,C=I+w,Q=C+b,R=Q+r,T=new Uint8Array(e.buffer,e.byteOffset+I,w),M=new Uint8Array(e.buffer,e.byteOffset+C,b),S=new Uint8Array(e.buffer,e.byteOffset+Q,r),k=new Uint8Array(e.buffer,e.byteOffset+R,v);return n.globalData={endpointCount:B,selectorCount:g,imageDescs:E,endpointsData:T,selectorsData:M,tablesData:S,extendedData:k},n}var Cl,Zn,Dl,Sl={env:{emscripten_notify_memory_growth:function(e){Dl=new Uint8Array(Zn.exports.memory.buffer)}}},Gv=class{init(){return Cl||(Cl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+qh).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Sl)).then(this._init):WebAssembly.instantiate(Buffer.from(qh,"base64"),Sl).then(this._init),Cl)}_init(e){Zn=e.instance,Sl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Zn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=Zn.exports.malloc(n);Dl.set(e,o),t=t||Number(Zn.exports.ZSTD_findDecompressedSize(o,n));let i=Zn.exports.malloc(t),c=Zn.exports.ZSTD_decompress(i,t,o,n),a=Dl.slice(i,i+c);return Zn.exports.free(o),Zn.exports.free(i),a}},qh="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ml=new WeakMap,Ql=0,Rl,aa=class Xs extends fA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Tv,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new xi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new xi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let i=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,i]).then(([c,a])=>{let A=Xs.BasisWorker.toString(),u=["/* constants */","let _EngineFormat = "+JSON.stringify(Xs.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Xs.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Xs.BasisFormat),"/* basis_transcoder.js */",c,"/* worker */",A.substring(A.indexOf("{")+1,A.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([u])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let h=new Worker(this.workerSourceURL),f=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:f},[f]),h})}),Ql>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ql++}return this.transcoderPending}load(t,n,o,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let c=new xi(this.manager);c.setResponseType("arraybuffer"),c.setWithCredentials(this.withCredentials),c.load(t,a=>{if(Ml.has(a))return Ml.get(a).promise.then(n).catch(i);this._createTexture(a).then(A=>n?n(A):null).catch(i)},o,i)}_createTextureFrom(t,n){let{faces:o,width:i,height:c,format:a,type:A,error:u,dfdFlags:h}=t;if(A==="error")return Promise.reject(u);let f;if(n.faceCount===6)f=new cA(o,a,co);else{let s=o[0].mipmaps;f=n.layerCount>1?new iA(s,i,c,n.layerCount,a,co):new l0(s,i,c,a,co)}return f.minFilter=o[0].mipmaps.length===1?Gt:Ai,f.magFilter=Gt,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=sm(n),f.premultiplyAlpha=!!(h&zv),f}async _createTexture(t,n={}){let o=Pv(new Uint8Array(t));if(o.vkFormat!==Hv)return Wv(o);let i=n,c=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:i},[t])).then(a=>this._createTextureFrom(a.data,o));return Ml.set(t,{promise:c}),c}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ql--,this}};aa.BasisFormat={ETC1S:0,UASTC_4x4:1};aa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};aa.EngineFormat={RGBAFormat:Co,RGBA_ASTC_4x4_Format:Of,RGBA_BPTC_Format:qf,RGBA_ETC2_EAC_Format:Wf,RGBA_PVRTC_4BPPV1_Format:Pf,RGBA_S3TC_DXT5_Format:Hf,RGB_ETC1_Format:Gf,RGB_ETC2_Format:Uf,RGB_PVRTC_4BPPV1_Format:Nf,RGBA_S3TC_DXT1_Format:Ff};aa.BasisWorker=function(){let e,t,n,o=_EngineFormat,i=_TranscoderFormat,c=_BasisFormat;self.addEventListener("message",function(d){let x=d.data;switch(x.type){case"init":e=x.config,a(x.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:y,width:B,height:g,hasAlpha:w,format:b,dfdFlags:r}=A(x.buffer);self.postMessage({type:"transcode",id:x.id,faces:p,width:B,height:g,hasAlpha:w,format:b,dfdFlags:r},y)}catch(p){console.error(p),self.postMessage({type:"error",id:x.id,error:p.message})}});break}});function a(d){t=new Promise(x=>{n={wasmBinary:d,onRuntimeInitialized:x},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function A(d){let x=new n.KTX2File(new Uint8Array(d));function p(){x.close(),x.delete()}if(!x.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let y=x.isUASTC()?c.UASTC_4x4:c.ETC1S,B=x.getWidth(),g=x.getHeight(),w=x.getLayers()||1,b=x.getLevels(),r=x.getFaces(),v=x.getHasAlpha(),E=x.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=s(y,B,g,v);if(!B||!g||!b)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!x.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],R=[];for(let T=0;T<r;T++){let M=[];for(let S=0;S<b;S++){let k=[],_,L;for(let D=0;D<w;D++){let z=x.getImageLevelInfo(S,D,T);T===0&&S===0&&D===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(_=z.origWidth,L=z.origHeight):(_=z.width,L=z.height);let N=new Uint8Array(x.getImageTranscodedSizeInBytes(S,D,0,I));if(!x.transcodeImage(N,S,D,T,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(N)}let F=m(k);M.push({data:F,width:_,height:L}),R.push(F.buffer)}Q.push({mipmaps:M,width:B,height:g,format:C})}return p(),{faces:Q,buffers:R,width:B,height:g,hasAlpha:v,format:C,dfdFlags:E}}let u=[{if:"astcSupported",basisFormat:[c.UASTC_4x4],transcoderFormat:[i.ASTC_4x4,i.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[i.BC7_M5,i.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[i.BC1,i.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[i.ETC1,i.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[i.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[i.PVRTC1_4_RGB,i.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],h=u.sort(function(d,x){return d.priorityETC1S-x.priorityETC1S}),f=u.sort(function(d,x){return d.priorityUASTC-x.priorityUASTC});function s(d,x,p,y){let B,g,w=d===c.ETC1S?h:f;for(let b=0;b<w.length;b++){let r=w[b];if(e[r.if]&&r.basisFormat.includes(d)&&!(y&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(l(x)&&l(p))))return B=r.transcoderFormat[y?1:0],g=r.engineFormat[y?1:0],{transcoderFormat:B,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),B=i.RGBA32,g=o.RGBAFormat,{transcoderFormat:B,engineFormat:g}}function l(d){return d<=2?!0:(d&d-1)===0&&d!==0}function m(d){if(d.length===1)return d[0];let x=0;for(let B=0;B<d.length;B++){let g=d[B];x+=g.byteLength}let p=new Uint8Array(x),y=0;for(let B=0;B<d.length;B++){let g=d[B];p.set(g,y),y+=g.byteLength}return p}};var Uv=new Set([Co,ir,Ba]),kl={[nm]:Co,[em]:Co,[Jh]:Co,[Xh]:Co,[om]:ir,[Zh]:ir,[Yh]:ir,[jh]:ir,[tm]:Ba,[$h]:Ba,[Kh]:Ba,[Vh]:Ba,[am]:i0,[rm]:i0},Tl={[nm]:Hr,[em]:Yo,[Jh]:co,[Xh]:co,[om]:Hr,[Zh]:Yo,[Yh]:co,[jh]:co,[tm]:Hr,[$h]:Yo,[Kh]:co,[Vh]:co,[am]:co,[rm]:co};async function Wv(e){let{vkFormat:t}=e;if(kl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Uh&&(Rl||(Rl=new Promise(async c=>{let a=new Gv;await a.init(),c(a)})),n=await Rl);let o=[];for(let c=0;c<e.levels.length;c++){let a=Math.max(1,e.pixelWidth>>c),A=Math.max(1,e.pixelHeight>>c),u=e.pixelDepth?Math.max(1,e.pixelDepth>>c):0,h=e.levels[c],f;if(e.supercompressionScheme===Dv)f=h.levelData;else if(e.supercompressionScheme===Uh)f=n.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let s;Tl[t]===Hr?s=new Float32Array(f.buffer,f.byteOffset,f.byteLength/Float32Array.BYTES_PER_ELEMENT):Tl[t]===Yo?s=new Uint16Array(f.buffer,f.byteOffset,f.byteLength/Uint16Array.BYTES_PER_ELEMENT):s=f,o.push({data:s,width:a,height:A,depth:u})}let i;if(Uv.has(kl[t]))i=e.pixelDepth===0?new Po(o[0].data,e.pixelWidth,e.pixelHeight):new Jf(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new l0(o,e.pixelWidth,e.pixelHeight)}return i.mipmaps=o,i.type=Tl[t],i.format=kl[t],i.colorSpace=sm(e),i.needsUpdate=!0,Promise.resolve(i)}function sm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Lv?t.transferFunction===Wh?uo:Vf:t.colorPrimaries===Fv?t.transferFunction===Wh?Kf:Yf:t.colorPrimaries===_v?lr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),lr)}var Mr=e=>+(e/1048576).toFixed(1),Cc="isola-visit";function im(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Ov(e){let t=new Set,n=0,o={};return e.traverse(i=>{if(!i.isMesh||!i.geometry)return;let c=i.geometry,a=0;for(let u of Object.values(c.attributes)){let h=u.isInterleavedBufferAttribute?u.data:u;t.has(h)||(t.add(h),a+=(u.isInterleavedBufferAttribute?h.stride*h.count:u.count*u.itemSize)*im(u))}c.index&&!t.has(c.index)&&(t.add(c.index),a+=c.index.count*im(c.index)),n+=a;let A=i.name.replace(/_c\d+(_c\d+)?$/,"")||i.material&&i.material.name||"?";o[A]=(o[A]||0)+a}),{bytes:n,by:o}}function qv(e,t=[]){let n=new Set,o=0,i=[],c=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let A=a.image,u=A.width||0,h=A.height||0;if(!u||!h)return;let f=u*h*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=f,i.push({name:a.name||(A.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:u,h,mb:Mr(f)})};e.traverse(a=>{let A=a.material?[].concat(a.material):[];for(let u of A){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(u[h]);if(u.uniforms)for(let h of Object.values(u.uniforms))c(h&&h.value)}});for(let a of t)c(a);return i.sort((a,A)=>A.mb-a.mb),{bytes:o,list:i}}function cm(e){let{renderer:t,scene:n}=e,o=[],i=!1,c=null;try{let f=localStorage.getItem(Cc);(f==="loading"||f==="ready")&&(c="died while "+f),localStorage.setItem(Cc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Cc,"left")}catch{}});let a=null,A=-1e9,u=(f=!0)=>{let s=performance.now();(f||!a||s-A>1e4)&&(a={geo:Ov(n),tex:qv(n,e.extraTextures||[])},A=s);let{geo:l,tex:m}=a,d=(e.targets?e.targets():[]).map(r=>({...r,mb:Mr(r.w*r.h*r.bpp)})),x=+d.reduce((r,v)=>r+v.mb,0).toFixed(1),p=o.slice().sort((r,v)=>r-v),y=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,B=performance.memory?Mr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},w=r=>g[r]===void 0?null:Math.round(g[r]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Mr(l.bytes),geometryBy:Object.fromEntries(Object.entries(l.by).sort((r,v)=>v[1]-r[1]).slice(0,12).map(([r,v])=>[r,Mr(v)])),texturesMB:Mr(m.bytes),textures:m.list.slice(0,12),targetsMB:x,targets:d,totalMB:+(Mr(l.bytes)+Mr(m.bytes)+x+(B||0)).toFixed(0),heapMB:B,frame:y,programs:(t.info.programs||[]).length,load:{fetched:w("fetched"),parsed:w("parsed"),meadow:w("meadow"),visited:w("visited"),ready:w("ready"),meadowFetched:w("meadowFetched"),meadowReady:w("meadowReady")},ready:i,lastVisit:c}};window.STATS=()=>u(!0);let h=null;if(e.overlay){h=document.createElement("pre"),h.id="stats",h.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(h);let f=()=>{let s=u(!1),l=s.tier||{};h.textContent=[`${s.build}  ${l.memory?"phone tier":"desktop tier"}${l.touch?" touch":""}  dpr ${s.dpr}  ${s.canvas[0]}x${s.canvas[1]}`,`gpu  geo ${s.geometryMB} + tex ${s.texturesMB} + targets ${s.targetsMB}${s.heapMB!=null?" + heap "+s.heapMB:""} = ${s.totalMB} MB`,`frame ${s.frame?s.frame.median+" ms (p90 "+s.frame.p90+")":"-"}  programs ${s.programs}${l.applied&&l.applied.length?"  ladder "+JSON.stringify(l.applied):""}`,`load  fetch ${s.load.fetched}  parse ${s.load.parsed}  build ${s.load.visited}  ready ${s.load.ready} ms  meadow ${s.load.meadowReady} ms`,s.lastVisit?`last visit: ${s.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(f,1e3),setTimeout(f,100)}return{frame(f){f>0&&f<500&&(o.push(f),o.length>240&&o.shift())},ready(){i=!0;try{localStorage.setItem(Cc,"ready")}catch{}},snapshot:u}}function lm({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let i={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function c(m){let x=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new Y,y=new ht().setFromObject(m),B={N:112,x0:y.min.x,z0:y.min.z,cw:(y.max.x-y.min.x)/112,ch:(y.max.z-y.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){p.fromBufferAttribute(x,g).applyMatrix4(m.matrixWorld);let w=Math.min(111,Math.max(0,Math.floor((p.x-B.x0)/B.cw))),r=Math.min(111,Math.max(0,Math.floor((p.z-B.z0)/B.ch)))*112+w;p.y>B.h[r]&&(B.h[r]=p.y)}for(let g=0;g<6;g++){let w=B.h.slice();for(let b=0;b<112;b++)for(let r=0;r<112;r++){let v=b*112+r;if(w[v]>-1e8)continue;let E=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,R=b+C;if(Q<0||R<0||Q>=112||R>=112)continue;let T=w[R*112+Q];T>E&&(E=T)}E>-1e8&&(B.h[v]=E)}}for(let g=0;g<12544;g++)B.h[g]<-1e8&&(B.h[g]=0);i.grid=B}function a(m,d){let x=i.grid;if(!x)return 0;let p=(m-x.x0)/x.cw-.5,y=(d-x.z0)/x.ch-.5;if(p<-1||y<-1||p>x.N||y>x.N)return 0;let B=Math.min(x.N-2,Math.max(0,Math.floor(p))),g=Math.min(x.N-2,Math.max(0,Math.floor(y))),w=Math.min(1,Math.max(0,p-B)),b=Math.min(1,Math.max(0,y-g)),r=x.h,v=x.N,E=r[g*v+B]*(1-w)+r[g*v+B+1]*w,I=r[(g+1)*v+B]*(1-w)+r[(g+1)*v+B+1]*w;return E*(1-b)+I*b}let A=new Y,u=new Y;function h(m,d,x){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new Y;m.matrixWorld.decompose(new Y,new Xt,p);let y=m.geometry.boundingBox.clone();y.min.x-=d/p.x,y.max.x+=d/p.x,y.min.y-=d/p.y,y.max.y+=d/p.y,y.min.z-=d/p.z,y.max.z+=d/p.z,i.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:y,tag:x})}function f(m,d){m.updateWorldMatrix(!0,!1);let x=m.geometry.attributes.position,p=new Y,y=[],B=0,g=0,w=-1e9;for(let T=0;T<x.count;T+=Math.max(1,Math.floor(x.count/2e3)))p.fromBufferAttribute(x,T).applyMatrix4(m.matrixWorld),y.push([p.x,p.z]),B+=p.x,g+=p.z,w=Math.max(w,p.y);B/=y.length,g/=y.length;let b=0,r=0,v=0;for(let[T,M]of y)b+=(T-B)**2,r+=(T-B)*(M-g),v+=(M-g)**2;let E=.5*Math.atan2(2*r,b-v),I=Math.cos(E),C=Math.sin(E),Q=1e9,R=-1e9;for(let[T,M]of y){let S=(T-B)*I+(M-g)*C;Q=Math.min(Q,S),R=Math.max(R,S)}i.lines.push({ax:B+I*Q,az:g+C*Q,bx:B+I*R,bz:g+C*R,r:d,top:w+d})}function s(m,d){let x=m.dot(d);x<0&&m.addScaledVector(d,-x)}function l(m){let d=e.position;for(let y of i.boxes){if(A.copy(d).applyMatrix4(y.inv),!y.bb.containsPoint(A))continue;let B=[A.x-y.bb.min.x,y.bb.max.x-A.x,1/0,y.bb.max.y-A.y,A.z-y.bb.min.z,y.bb.max.z-A.z],g=0;for(let w=1;w<6;w++)B[w]<B[g]&&(g=w);g===0?A.x=y.bb.min.x:g===1?A.x=y.bb.max.x:g===3?A.y=y.bb.max.y:g===4?A.z=y.bb.min.z:A.z=y.bb.max.z,d.copy(A.applyMatrix4(y.mat)),m&&(u.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(y.mat),s(m,u))}for(let y of i.lines){if(d.y>y.top)continue;let B=y.bx-y.ax,g=y.bz-y.az,w=B*B+g*g||1,b=Math.min(1,Math.max(0,((d.x-y.ax)*B+(d.z-y.az)*g)/w)),r=d.x-(y.ax+b*B),v=d.z-(y.az+b*g),E=Math.hypot(r,v);if(E<y.r){let I=y.r/Math.max(E,1e-4);d.x=y.ax+b*B+r*I,d.z=y.az+b*g+v*I,m&&E>1e-4&&s(m,u.set(r/E,0,v/E))}}let x=i.trunk;if(x&&d.y<x.top){let y=d.x-x.x,B=d.z-x.z,g=Math.hypot(y,B);if(g<x.r){let w=x.r/Math.max(g,1e-4);d.x=x.x+y*w,d.z=x.z+B*w,m&&g>1e-4&&s(m,u.set(y/g,0,B/g))}}let p=Math.max(1.2,a(d.x,d.z)+i.eye);d.y<p&&(d.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:i,groundY:a,registerBox:h,registerLine:f,buildGroundGrid:c,collideCamera:l}}function fm({camera:e,controls:t,canvas:n,hud:o,stickEl:i,turnEl:c,collideCamera:a,fov0:A,touchFirst:u,onHeroKey:h,groundY:f=null,locked:s=()=>!1}){let l=o,m=0,d={on:!0,vel:new Y,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:A};function x(){let L=new Y;e.getWorldDirection(L),d.pitch=Math.asin(St.clamp(L.y,-1,1)),d.yaw=Math.atan2(-L.x,-L.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let p={f:0,r:0},y=!1;function B(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),y=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=L=>{L.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(s()||!d.on||L.button>1)&&(L.pointerType==="touch"&&B(),!d.drag)){d.drag=!0,d.dragId=L.pointerId,d.lastX=L.clientX,d.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(s()||!d.on||!d.drag||L.pointerId!==d.dragId)return;let F=L.pointerType==="touch"?.003:.0016,D=z=>Math.max(-150,Math.min(150,z));d.lookX-=D(L.clientX-d.lastX)*F,d.lookY-=D(L.clientY-d.lastY)*F,d.lastX=L.clientX,d.lastY=L.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",L=>{L.preventDefault(),d.drag&&g({pointerId:d.dragId})});let w=i.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-b.cx,D=L.clientY-b.cy,z=Math.hypot(F,D),N=Math.min(z/b.R,1),P=z>0?F/z:0,H=z>0?D/z:0,G=N<.12?0:(N-.12)/.88;p.r=P*G,p.f=-H*G,w.style.transform=`translate(${(P*N*b.R).toFixed(1)}px, ${(H*N*b.R).toFixed(1)}px)`}function v(L){L&&L.pointerId!==b.id||(b.id=-1,p.f=p.r=0,i.classList.remove("live"),w.style.transform="")}i.addEventListener("pointerdown",L=>{if(s()||b.id>=0)return;B();let F=i.getBoundingClientRect();b.cx=F.left+F.width/2,b.cy=F.top+F.height/2,b.id=L.pointerId,i.classList.add("live");try{i.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),i.addEventListener("pointermove",L=>{L.pointerId===b.id&&r(L)}),i.addEventListener("pointerup",v),i.addEventListener("pointercancel",v),i.addEventListener("lostpointercapture",v),u&&B();function E(L){if(s())return;let D=L>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),z=d.lookX*D,N=d.lookY*D;d.lookX-=z,d.lookY-=N,d.yaw+=z,d.pitch=St.clamp(d.pitch+N,-1.25,1.25);let P=d.yaw,H=d.pitch,G=Math.cos(H),U=d.ground&&d.ground.update(e.position,L),W=!!(U&&U.walk),V=W?T.set(-Math.sin(P),0,-Math.cos(P)):T.set(-Math.sin(P)*G,Math.sin(H),-Math.cos(P)*G),K=M.set(Math.cos(P),0,-Math.sin(P)),O=S.set(0,0,0);Q.w&&O.add(V),Q.s&&O.sub(V),Q.d&&O.add(K),Q.a&&O.sub(K),(p.f||p.r)&&O.addScaledVector(V,p.f).addScaledVector(K,p.r);let X=O.lengthSq()>0,re=f?f(e.position.x,e.position.z):0,ee=re>.15?1-Math.min(1,Math.max(0,(e.position.y-re-6)/14)):0,ce=U?U.speed:18,oe=ce+(Math.min(ce,9)-ce)*ee;if(X){let Z=O.length();O.multiplyScalar(oe*Math.min(Z,1)/Z)}let $=X?4:6;if(X&&(m+=L,m>=.65&&l.classList.add("used")),d.vel.lerp(O,1-Math.exp(-L*$)),!X&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,L),W)d.ground.constrain(e.position,d.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let Z=e.position.x-14.5,pe=e.position.z,ue=Math.hypot(Z,pe);ue>300&&(e.position.x=14.5+Z*300/ue,e.position.z=pe*300/ue)}d.roll=0,e.rotation.set(H,P,0,"YXZ"),W||a(d.vel),t.target.copy(e.position).addScaledVector(V,60)}let I=new Set(["w","a","s","d"]);function C(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(s()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||C(L.target))return;let F=L.key.toLowerCase();if(F==="h"){d.ground?.guiding||h();return}I.has(F)&&(Q[F]=!0,l.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(Q[F]=!1,l.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function R(){for(let L in Q)Q[L]=!1;l.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),v()}addEventListener("blur",R),addEventListener("focusin",L=>{C(L.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new Y,M=new Y,S=new Y;function k(L){if(s()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),M.set(-T.z,0,T.x);let F=Math.max(t.getDistance(),8)*.2*L;S.set(0,0,0),Q.w&&S.addScaledVector(T,F),Q.s&&S.addScaledVector(T,-F),Q.d&&S.addScaledVector(M,F),Q.a&&S.addScaledVector(M,-F),e.position.add(S),t.target.add(S);let D=t.target.x-14.5,z=t.target.z,N=Math.hypot(D,z);if(N>260){let P=260/N,H=new Y(D*(P-1),0,z*(P-1));t.target.add(H),e.position.add(H)}}function _(){return Q.w||Q.a||Q.s||Q.d||!!(p.f||p.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:p,KEYS:Q,syncFromCamera:x,fly:E,walk:k,releaseMovement:R,enableTouch:B,active:_,get touchActive(){return y}}}function Am({renderer:e,q:t,touchFirst:n,dev:o,knobs:i,mirrorTarget:c,onDprChange:a,light:A=!1,hooks:u={}}){let h=n||t.get("tier")==="phone"||A;h&&(i.shadow=2048),o&&t.get("shadow")&&(i.shadow=+t.get("shadow"));let f=S=>Math.min(S,A?1:h?1.5:2),s=f(devicePixelRatio),l=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||s,s)):s,m=l(),d=h?2e6:42e5,x=S=>{let k=innerWidth*innerHeight*S*S;return k>d?S*Math.sqrt(d/k):S},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},y=1/0;function B(){e.setDrawingBufferSize(innerWidth,innerHeight,x(m)),a()}function g(S){m=S,B()}let w,b=!1;function r(){clearTimeout(w),b=!1,w=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function v(){return b?(b=!1,B(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{s=f(devicePixelRatio),m=Math.min(l(),y),r(),E()},{once:!0})}E();function I(S){let k=[];if(S.dpr!==void 0){if(S.dpr>=m)return null;let _=y;y=S.dpr,g(Math.min(m,y)),k.push(()=>{y=_,g(Math.min(l(),y))})}if(S.mirror){let _=c();if(!_)return null;let L=_.width;_.setSize(S.mirror,S.mirror),k.push(()=>_.setSize(L,L))}if(S.shadow){let _=i.shadow;i.shadow=Math.min(i.shadow||4096,S.shadow),k.push(()=>{i.shadow=_})}if(S.mirrorHalf){let _=i.mirrorHalf;i.mirrorHalf=!0,k.push(()=>{i.mirrorHalf=_})}if(S.shadowHold){let _=i.shadowHold;i.shadowHold=!0,k.push(()=>{i.shadowHold=_})}if(S.kuwHalf&&u.kuwHalf){let _=u.kuwHalf(!0);k.push(()=>u.kuwHalf(_))}if(S.samples!==void 0&&u.samples){let _=u.samples(S.samples);k.push(()=>u.samples(_))}if(S.bladeNear!==void 0&&u.bladeNear){let _=u.bladeNear(S.bladeNear);k.push(()=>u.bladeNear(_))}return p.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let _ of k)_();p.applied.splice(p.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let C=2e3,Q=1e4;function R(S){return S.sort((k,_)=>k-_),S[Math.floor(S.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let S=[],k=0,_=performance.now(),L=F=>{let D=F-_;_=F,D>0&&D<200&&(S.push(D),k+=D),k>=C&&S.length>=30&&(p.period=Math.min(p.period,R(S)),S.length=0,k=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{_=F,requestAnimationFrame(L)})}function T(S,k,_=20){if(S>=200||(p.dts.push(S),p.span+=S,p.span<C||p.dts.length<30))return;let L=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,R(L));let F=Math.max(1.5*p.period,_),D=0;for(let N of L)N>F&&D++;if(p.late=D/L.length,p.late>.2){if(p.calm=0,k-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let N=p.step++,P=I(p.ladder[N]);if(P){p.undo.push({i:N,undo:P}),p.lastDown=k;break}}return}p.calm=p.late<.02?p.calm+C:0;let z=p.undo[p.undo.length-1];p.calm<Q||!z||(p.ups[z.i]||0)>=2||(p.undo.pop(),z.undo(),p.step=z.i,p.ups[z.i]=(p.ups[z.i]||0)+1,p.calm=0,p.lastStepUp=k)}return{memory:h,light:A,TIER:p,get dpr(){return m},fitDpr:x,applyDpr:g,tierApply:I,tierStep:T,wholeLadder:()=>{for(let S of p.ladder)I(S);p.step=p.ladder.length},requestResize:r,resizeForFrame:v,get resizePending(){return b}}}function um(e){let n=new Uint8Array(131072),o=30263;function i(s,l){let m=new Float32Array(s*l);for(let d=0;d<m.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,m[d]=o/4294967296-.5;return(d,x)=>{let p=d*s/256,y=x*l/256,B=Math.floor(p),g=Math.floor(y),w=p-B,b=y-g,r=v=>m[v*s+B]*(1-w)+m[v*s+(B+1)%s]*w;return r(g)*(1-b)+r((g+1)%l)*b}}let c=i(256,256),a=i(108,132),A=i(36,95),u=i(21,18),h=s=>Math.min(255,Math.max(0,Math.round(127.5+255*s)));for(let s=0;s<256;s++)for(let l=0;l<256;l++){let m=2*(s*256+l),d=A(l,s);n[m]=h(.54*c(l,s)+.67*a(l,s)+.38*d),n[m+1]=h(1.08*u(l,s)+.46*d)}let f=new e.DataTexture(n,256,256,e.RGFormat);return f.wrapS=f.wrapT=e.RepeatWrapping,f.minFilter=f.magFilter=e.LinearFilter,f.needsUpdate=!0,f}function dm({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Ar(2,2,{minFilter:Gt,magFilter:Gt,colorSpace:uo,samples:t});o.depthTexture=new pi(2,2),o.depthTexture.type=Lf;let i=new Ca,c=new eA(-1,1,1,-1,0,1),a=new Lt({uniforms:{tPaper:{value:um(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Le(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});i.add(new Ce(new Mo(2,2),a));let A=n,u,h;function f(){let r=A?Gt:_n,v={type:Yo,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};u?.dispose(),h?.dispose(),u=new Ar(2,2,{...v,minFilter:_n,magFilter:_n}),h=new Ar(2,2,v)}f();let s=new Lt({glslVersion:c0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:`varying vec2 vUv;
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
      }`}),l=new Lt({glslVersion:c0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:s.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Ca,d=new Ca;m.add(new Ce(new Mo(2,2),s)),d.add(new Ce(new Mo(2,2),l));let x=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let r=e.getPixelRatio(),v=Math.floor(innerWidth*r),E=Math.floor(innerHeight*r);o.setSize(v,E);let I=A?.5:1;u.setSize(Math.ceil(v*I),Math.ceil(E*I)),h.setSize(u.width,u.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(v,E)}p();function y(r,v,E){a.uniforms.uNear.value=v.near,a.uniforms.uFar.value=v.far,e.setRenderTarget(o),e.render(r,v);let I=x&&!E.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(I){let C=s.uniforms;C.tA.value=o.texture,C.uStep.value.set(1/o.width,0),e.setRenderTarget(u),e.render(m,c),l.uniforms.tA.value=u.texture,l.uniforms.uStep.value.set(0,1/u.height),e.setRenderTarget(h),e.render(d,c),a.uniforms.tBox.value=h.texture}a.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(i,c)}async function B(r,v){let E=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,v),C=x&&Promise.all([m,d].map(R=>e.compileAsync(R,c)));e.setRenderTarget(null);let Q=e.compileAsync(i,c);await Promise.all([I,C,Q])}finally{e.setRenderTarget(E)}}function g(r){o.samples!==r&&(o.samples=r,o.dispose())}function w(r){A!==!!r&&(A=!!r,f(),p())}return{material:a,resize:p,render:y,prepare:B,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:u.width,h:u.height,bpp:16}],setSamples:g,setKuwaharaHalf:w,get kuwaharaHalf(){return A},get samples(){return o.samples},get target(){return o}}}function Sc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function hm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),i=Math.max(n.y-t.z,0,t.z-n.y-n.w),c=Math.hypot(o,i);return c<=8?1:1-Sc(8,32,c)*(1-Sc(.06,.16,(t.y-.02)/c))}function mm(e,t,n,o){let i=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!i?.data||!c||t.y>10||t.y<.5)return n;let{width:a,height:A,data:u}=i,h=(t.x-c.x)*a/c.z-1,f=(t.z-c.y)*A/c.w-1;if(!(h>=-.5&&f>=-.5&&h<a-1&&f<A-1))return n;let s=Math.max(0,h),l=Math.max(0,f),m=Math.floor(s),d=Math.floor(l),x=s-m,p=l-d,y=4*(m+d*a)+3,B=y+4*a,g=u[y]+(u[y+4]-u[y])*x,w=u[B]+(u[B+4]-u[B])*x,b=8-(g+(w-g)*p)*(16/255),r=Sc(2.9,6.3,b)*(1-Sc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var $s=class e extends Ce{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new hi;let o=this,i=n.color!==void 0?new At(n.color):new At(8355711),c=n.textureWidth||512,a=n.textureHeight||512,A=n.clipBias||0,u=n.shader||e.ReflectorShader,h=n.multisample!==void 0?n.multisample:4,f=new mi,s=new Y,l=new Y,m=new Y,d=new nt,x=new Y(0,0,-1),p=new pt,y=new Y,B=new Y,g=new pt,w=new nt,b=new nt,r=this.camera,v=new Ar(c,a,{samples:h,type:Yo}),E=new nt;this.projectionInverse=E,n.soft&&(v.texture.generateMipmaps=!0,v.texture.minFilter=Ai,v.depthTexture=new pi(c,a));let I=new Lt({name:u.name!==void 0?u.name:"unspecified",uniforms:Zf.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});I.uniforms.tDiffuse.value=v.texture,I.uniforms.color.value=i,I.uniforms.textureMatrix.value=w,this.material=I,this.onBeforeRender=function(C,Q,R){if(o.holdAll&&!o.holdDirection||(l.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(R.matrixWorld),d.extractRotation(o.matrixWorld),s.set(0,0,1),s.applyMatrix4(d),y.subVectors(l,m),y.dot(s)>0))return;if(y.reflect(s).negate(),y.add(l),d.extractRotation(R.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(m),B.subVectors(l,x),B.reflect(s).negate(),B.add(l),r.position.copy(y),o.holdAll){r.updateMatrixWorld(),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(b),w.multiply(r.matrixWorldInverse),w.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(d),r.up.reflect(s),r.lookAt(B),r.far=R.far,r.updateMatrixWorld(),r.projectionMatrix.copy(R.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),D=6e4;L[10]=-(D+F)/(D-F),L[14]=-2*D*F/(D-F)}b.copy(r.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(r.projectionMatrix),w.multiply(r.matrixWorldInverse),w.multiply(o.matrixWorld),f.setFromNormalAndCoplanarPoint(s,l),f.applyMatrix4(r.matrixWorldInverse),p.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let T=r.projectionMatrix;if(g.x=(Math.sign(p.x)+T.elements[8])/T.elements[0],g.y=(Math.sign(p.y)+T.elements[9])/T.elements[5],g.z=-1,g.w=(1+T.elements[10])/T.elements[14],p.multiplyScalar(2/p.dot(g)),T.elements[2]=p.x,T.elements[6]=p.y,T.elements[10]=p.z+1-A,T.elements[14]=p.w,o.holdTexture)return;E.copy(T).invert(),o.visible=!1;let M=C.getRenderTarget(),S=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(v),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(Q,r),C.xr.enabled=S,C.shadowMap.autoUpdate=k,C.setRenderTarget(M);let _=R.viewport;_!==void 0&&C.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return v},this.dispose=function(){v.dispose(),o.material.dispose()}}};$s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function pm(e){let t=null,n=!1,o=!1,i=!1,c=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(A){return A||(o=i=!1,c=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(i=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),i},begin(A){t||A<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),c=A+(i?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function gm(e,t,n,o,i=!1){return e&&n>=0&&n<(t?330:i?125:o?63:32)}function vm({renderer:e,camera:t,scene:n,memoryTier:o,time:i,shadow:c,boatWaterline:a,sun:A,dev:u=[],ground:h=null,mirror:{MIRROR:f,MIRROR_KEEP:s,LOD:l,knobs:m,applyBladeLod:d,skip:x=[],leaf:p=null,holdFrame:y=null,lods:B=null}}){let g=new $s(new vi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let k=e.getContext();!k.getExtension("EXT_color_buffer_float")&&!k.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=co)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let w=g.material;w.uniforms.uTime=i,Object.assign(w.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),w.uniforms.uBoatPointCount={value:0},w.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Y)},w.uniforms.uBoatCenter={value:new Le},a.then(k=>{Vv(k).forEach((_,L)=>w.uniforms.uBoatPlanes.value[L].set(..._)),w.uniforms.uBoatCenter.value.set(...k.center),w.uniforms.uBoatPointCount.value=k.polygon.length}).catch(k=>console.error(k));let b=g.getRenderTarget(),r=pm(e.getContext()),v=-1/0;Object.assign(w.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Le(1,1)},uMirrorSize:{value:new Le(b.width,b.height)},uSoft:{value:new Le(.008,1)}}),w.uniforms.uSun=A;let E=Array.from({length:6},()=>new pt(0,0,0,0));w.uniforms.uRip={value:E},w.uniforms.uGlitter={value:new pt(.1,.35,.1,.6)},Object.assign(w.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),w.uniforms.uCamF={value:new Le(0,-1)},w.uniforms.uVfov={value:St.degToRad(t.fov)},w.uniforms.uCamPitch={value:0},h&&Object.assign(w.uniforms,h.uniforms,{uBedTile:gn.bed}),o&&(w.defines=Object.assign(w.defines||{},{CHEAP_WATER:""}));for(let k of u)w.defines=Object.assign(w.defines||{},{["WDEV_"+k.toUpperCase()]:""});g.updateMatrixWorld(!0),w.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},w.polygonOffset=!1,h&&(w.blending=Tf,w.blendSrcAlpha=Df,w.blendDstAlpha=zf),w.vertexShader=`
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
      radius+=vec2(1.52/${(2*Do.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,w.fragmentShader=`
    ${zo}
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
          const float BOX = ${(2*Do.half).toFixed(1)};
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
    }`;{let k=g.onBeforeRender,_=new So,L=new nt,F=[];g.drawMirror=function(...z){if(m.noMirror)return;let N=m.mirrorHoldMode!=="texture";g.holdAll=C&&N,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=C&&!N;let P=()=>{k.apply(this,z);let U=g.camera.projectionMatrix.elements;w.uniforms.uMirrorRad.value.set(U[0]/2,U[5]/2),w.uniforms.uMirrorSize.value.set(b.width,b.height)};if(C){(!g.holdAll||g.holdDirection)&&P();return}Q.copy(t.matrixWorld),R.copy(t.projectionMatrix),v=performance.now(),B&&B.mirror(),f.value=1;let H=s.value;m.mirrorKeep===void 0&&(s.value=mm(h,t.position,H,o));let G=m.mirrorKeep===void 0?hm(h,t.position):0;d(t,s.value,l.value>=.5,m.lodRangeOff,!0,G),p&&p.mirror();for(let U of x)F.push(U.visible),U.visible=!1;try{P()}finally{f.value=0,s.value=H;for(let U=x.length-1;U>=0;U--)x[U].visible=F.pop();p&&p.main(),B&&B.main(),d(t,1,l.value>=.5,m.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(z,N,P){D&&D.apply(this,arguments),!(P!==t||!g.visible)&&(L.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_.setFromProjectionMatrix(L),(!g.frustumCulled||_.intersectsObject(g))&&g.drawMirror(z,N,P))},g.onBeforeRender=function(z,N,P){P===t&&r.begin(performance.now())},g.onAfterRender=function(z,N,P){P===t&&r.end()}}g.renderOrder=1,n.add(g);let I=new Y,C=!1,Q=new nt,R=new nt,T=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(y?y():(M++&1)===1),M=0;function S(k,_,L=!1,F=null){let D=F?Math.hypot(k.position.x-F.x,k.position.z-F.z):1/0,z=L?0:St.smoothstep(D,3.2,6.4);_.value=g.position.y=.02+z*(R1(w.uniforms.uTime.value)-.02),g.updateMatrixWorld(),w.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),k.updateWorldMatrix(!0,!1);let N=Q.equals(k.matrixWorld)&&R.equals(k.projectionMatrix),P=r.update(N),H=performance.now()-v;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=T()&&(m.mirrorHold!=null||N):C=gm(N,P,H,o,T()),!(C&&m.mirrorHoldMode!=="texture")&&(k.getWorldDirection(I),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),g.material.uniforms.uVfov.value=St.degToRad(k.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),g.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:g,updateCamera:S,ripples:E}}function Vv({polygon:e,center:t}){return e.map(([n,o],i)=>{let[c,a]=e[(i+1)%e.length],A=Math.hypot(c-n,a-o);if(!A)return[0,0,1];let u=(a-o)/A,h=(n-c)/A;return[u,h,u*(n-t[0])+h*(o-t[1])]})}var xm=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),zl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},qo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in zl);function _l(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in zl){let A=zl[t],u=o.rows,h=o.ids,f=(s,l)=>u[h.getX(s)*20+A+l];return{count:h.count,getX:s=>f(s,0),getY:s=>f(s,1),getZ:s=>f(s,2)}}let i=e.attributes[t+"q"],c=e.userData.quantGpu&&e.userData.quantGpu[t];if(!i||!c)return null;let a=(A,u)=>c.c[u]+c.h[u]*i.getComponent(A,u);return{count:i.count,getX:A=>a(A,0),getY:A=>a(A,1),getZ:A=>a(A,2)}}var Mc=new Map;async function ym(e,t,n){let o=e.userData.treeTable,i=e.attributes._tree_id;if(!o||!i)return;let c=Mc.get(o);if(!c){let a=t.getObjectByName(o),A=a&&(a.geometry||a.children[0]?.geometry);if(!A){console.warn("tree table missing: "+o);return}let u=p=>{let y=p==="_BROOT"?"position":p.toLowerCase(),B=A.attributes[y]||A.attributes[y+"q"],g=A.userData.quant&&A.userData.quant[p==="_BROOT"?"POSITION":p]||A.userData.quantGpu&&A.userData.quantGpu[y],w=B.isInterleavedBufferAttribute?B.data.array:B.array,b=w instanceof Int16Array;return{count:B.count,n:B.itemSize,get:(r,v)=>b?g.c[v]+g.h[v]*B.getComponent(r,v):B.getComponent(r,v)}},h=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(u),f=h[0].count,s=new Float32Array(f*20);for(let p=0;p<f;p++){n&&!(p%2048)&&await n();let y=p*20;for(let B of h)for(let g=0;g<B.n;g++)s[y++]=B.get(p,g)}let l=1024,m=Math.ceil(f*5/l),d=new Float32Array(l*m*4);d.set(s.subarray(0,Math.min(s.length,l*m*4)));let x=new Po(d,l,m,Co,Hr);x.magFilter=x.minFilter=_n,x.needsUpdate=!0,c={rows:s,tex:x,n:f,uniforms:{uTreeTab:{value:x},uTreeTabW:{value:l}}},Mc.set(o,c),a.visible=!1,a.removeFromParent(),console.info(`tree table ${o}: ${f} records, ${l}x${m} float texels`)}e.userData.treeRows={rows:c.rows,ids:i}}function wm(e,t){let n=e.userData.treeRows&&Mc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let i=0;i<n.n;i++)n.rows[i*20+19]=t[i],i*20+19<o.length&&(o[i*20+19]=t[i]);return n.tex.needsUpdate=!0,!0}var sa=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Ll(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Mc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[i,c]of Object.entries(o)){let a=t[i];a&&(n["u"+c+"C"]={value:a.c.length===1?a.c[0]:new Y(...a.c)},n["u"+c+"H"]={value:a.h.length===1?a.h[0]:new Y(...a.h)})}return{__define:"TREE_Q",...n}}var Qc=.008333333333333333,Fl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Em(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Bm(){return{remainder:0,trunk:Em(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Em(.53+.3*Fl(t),.3+.12*Fl(t+9),.95+.35*Fl(t+3),2.2))}}function bm(e,t,n,o){let i=Math.hypot(...t),c=e.drag*i/(1+i*i/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let A=0;A<2;A++)e.a[A]=c*t[A]-a*e.d[A]-2*e.damping*e.w*e.v[A]-.24*(n?.[A]||0),e.v[A]+=e.a[A]*o,e.d[A]+=e.v[A]*o}function Im(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Qc;)bm(e.trunk,n,null,Qc),e.branches.forEach((i,c)=>bm(i,o[c],e.trunk.a,Qc)),e.remainder-=Qc}var Zs={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Cm=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,Sm=`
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
`;function Mm({wind:e,collide:t,treeDrop:n,names:o,build:i}){let c=null,a={base:3,height:17,cx:24,cz:3,tmp:new Le,bbox:null,dynamics:Bm(),uTrunk:{value:new Le},uBranch:{value:Array.from({length:6},()=>new Le)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Le},uWidth:{value:12},init(y){this.bbox?this.bbox.union(y):this.bbox=y.clone(),y=this.bbox,this.base=y.min.y,this.height=y.max.y-y.min.y,this.cx=(y.min.x+y.max.x)/2,this.cz=(y.min.z+y.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(y.max.x-y.min.x,y.max.z-y.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(y){let B=e();B.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let w=Array.from({length:6},(b,r)=>{let v=r*2.39996323;return B.at(this.cx+Math.cos(v)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(v)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Im(this.dynamics,y,g,w),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((b,r)=>b.fromArray(this.dynamics.branches[r].d))}},A={centers:{value:Zs.centers.map(y=>new Y(y[0],y[1]+n,y[2]))},radii:{value:Zs.radii.map(y=>new Y(...y))},right:{value:new Y(...Zs.right)},depth:{value:new Y(...Zs.depth)}},u=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function h(y){if(y&&y.isCompressedTexture){y.userData.bled=!0;return}if(!y||!y.image||y.userData.bled)return;let B=performance.now(),g=y.image.width,w=y.image.height,b=document.createElement("canvas");b.width=g,b.height=w;let r=b.getContext("2d",{willReadFrequently:!0});r.drawImage(y.image,0,0);let v=r.getImageData(0,0,g,w),E=v.data,I=g*w,C=new Float32Array(I),Q=0,R=0,T=0,M=0;for(let F=0;F<I;F++){let D=E[F*4],z=E[F*4+1],N=E[F*4+2],P=(Math.max(D,z,N)-Math.min(D,z,N))/255,H=Math.min(Math.max((P-.05)/.07,0),1),G=H*H*(3-2*H);C[F]=G,G>.95&&(Q+=D,R+=z,T+=N,M++)}let S=Q/Math.max(M,1),k=R/Math.max(M,1),_=T/Math.max(M,1),L=228;for(let F=0;F<I;F++){let D=C[F],z=F*4;if(D<.5)E[z]=S,E[z+1]=k,E[z+2]=_;else if(D<1)for(let N=0;N<3;N++)E[z+N]=Math.min(255,Math.max(0,(E[z+N]-(1-D)*L)/D));E[z+3]=Math.round(D*255)}r.putImageData(v,0,0),y.image=b,y.needsUpdate=!0,y.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${I}, backdrop -> (${S|0},${k|0},${_|0}), ${(performance.now()-B).toFixed(0)} ms`)}let f={mask:{value:null},box:{value:new pt(0,0,1,1)}};{let y=oa;f.box.value.set(y.x0,y.y0,1/(y.x1-y.x0),1/(y.y1-y.y0)),c=new Promise((B,g)=>new Fn().load("./tree-crown-mask.png?v="+i,w=>{w.minFilter=Gt,w.magFilter=Gt,w.generateMipmaps=!1,w.wrapS=zn,w.wrapT=zn,w.colorSpace=lr,B(w)},void 0,g)).catch(B=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",B);let g=document.createElement("canvas");g.width=g.height=1;let w=g.getContext("2d");w.fillStyle="rgb(255,128,0)",w.fillRect(0,0,1,1);let b=new gi(g);return b.colorSpace=lr,b})}let s=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    }`;async function p(y,B,g,w=null,b=null){let r=null,v=null;if(y.traverse(te=>{if(!te.isMesh)return;let ye=te.material?.name||"";ye.includes(o.bark)&&qo(te.geometry,"_sroot")?r=te:ye.includes(o.leaf)&&qo(te.geometry,"_leaf_pivot")&&(v=te)}),!r||!v||!f.mask.value||!g)return null;let E=sa(r.geometry),I=sa(v.geometry);if(!E||!I)return null;let C=performance.now(),Q=f.mask.value.image,R=Q.width,T=Q.height,M=document.createElement("canvas");M.width=R,M.height=T;let S=M.getContext("2d",{willReadFrequently:!0});S.drawImage(Q,0,0);let k=S.getImageData(0,0,R,T).data,_=f.box.value,L=a.uCentre.value,F=te=>Math.min(Math.max(te,0),1),D=(te,ye)=>{let Ae=F((te-_.x)*_.z),ke=F((ye-_.y)*_.w),q=Math.min(R-1,Math.floor(Ae*R)),fe=Math.min(T-1,Math.floor((1-ke)*T));return k[(fe*R+q)*4]/255},z=(te,ye)=>{let Ae=F((te-_.x)*_.z)*R-.5,ke=(1-F((ye-_.y)*_.w))*T-.5,q=Math.floor(Ae),fe=Math.floor(ke),be=Ae-q,De=ke-fe,Qe=(de,Be)=>k[(Math.min(T-1,Math.max(0,Be))*R+Math.min(R-1,Math.max(0,de)))*4]/255;return(Qe(q,fe)*(1-be)+Qe(q+1,fe)*be)*(1-De)+(Qe(q,fe+1)*(1-be)+Qe(q+1,fe+1)*be)*De},N=(te,ye,Ae)=>{let ke=F((Ae-te)/(ye-te));return ke*ke*(3-2*ke)},P=te=>te+(te-L.x)*.18,H=(te,ye)=>{let Ae=ye-L.y,ke=1-N(-2,.5,te-L.x);return ye+(Ae*.18+Ae*.35*ke)},G=.25,U=2,W=_.x-1,V=_.y-1,K=L.y-8,O=Math.ceil(18/G),X=Math.ceil(20/G),re=Math.ceil(16/G),ee=new Uint8Array(O*X*re),ce=new Uint8Array(ee.length),oe=v.geometry.attributes._tree_id,$=new Uint32Array(g.n1);for(let te=0;te<oe.count;te+=3)$[oe.getX(te)]++;let Z=new Uint32Array(g.nu),pe=0;for(let te=0;te<$.length;te++){if(b&&!(te%2048)&&await b(),!$[te]||w&&w(te))continue;let ye=te*20,Ae=I[ye+18];if(Ae>B)continue;let ke=I[ye+12],q=I[ye+13],fe=P(ke);if(Ae>B*N(.1,.35,D(fe,q)))continue;let be=g.unitOf1[te],De=H(ke,I[ye+14]);be===65535?pe+=$[te]:Z[be]+=$[te];let Qe=Math.floor((fe-W)/G),de=Math.floor((q-V)/G),Be=Math.floor((De-K)/G);if(Qe>=0&&de>=0&&Be>=0&&Qe<O&&de<X&&Be<re){let Re=(Be*X+de)*O+Qe;if(ce[Re])continue;ce[Re]=1}for(let Re=-U;Re<=U;Re++)for(let je=-U;je<=U;je++)for(let Pe=-U;Pe<=U;Pe++){if(Re*Re+je*je+Pe*Pe>U*U+1)continue;let et=Qe+Re,tt=de+je,ct=Be+Pe;et<0||tt<0||ct<0||et>=O||tt>=X||ct>=re||(ee[(ct*X+tt)*O+et]|=Re*Re+je*je+Pe*Pe<2?3:1)}}let ue=r.geometry.attributes.position,le=r.geometry.attributes._tree_id,me=ue.count,he=new Float32Array(g.nu*3),ze=new Int16Array(g.nu).fill(-1);for(let te=0;te<me;te++){let ye=le.getX(te),Ae=g.unitOf0[ye];Ae===65535||g.girth[ye]<=ze[Ae]||(ze[Ae]=g.girth[ye],he[Ae*3]=ue.getX(te),he[Ae*3+1]=ue.getY(te),he[Ae*3+2]=ue.getZ(te))}let Fe=(te,ye,Ae,ke,q)=>{let fe=Math.abs(E[te+6])>1;return Math.hypot(Ae-(fe?E[te+6]:he[ye*3]),ke-(fe?E[te+7]:he[ye*3+1]),q-(fe?E[te+8]:he[ye*3+2]))},Te=new Float32Array(me),ie=new Float32Array(g.nu),ge=new Uint32Array(g.nu),ae=new Uint32Array(g.nu),ne=new Uint8Array(g.nu),Ie=new Uint8Array(g.nu),Me=_.y+4.5;for(let te=0;te<me;te++){b&&te%8192===0&&await b();let ye=le.getX(te),Ae=g.unitOf0[ye];if(Ae===65535)continue;let ke=ye*20,q=E[ke+11]>=.5;ge[Ae]++,Ie[Ae]||(Ie[Ae]=1,q&&E[ke+7]>Me&&z(E[ke+6],E[ke+7])<.4&&(ne[Ae]=1));let fe=ue.getX(te),be=ue.getY(te),De=ue.getZ(te);if(be<Me)continue;let Qe=P(fe),de=H(fe,De),Be=Math.floor((Qe-W)/G),Re=Math.floor((be-V)/G),je=Math.floor((de-K)/G),Pe=Be>=0&&Re>=0&&je>=0&&Be<O&&Re<X&&je<re,et=Pe?ee[(je*X+Re)*O+Be]:0,tt=!et,ct=Te[te]=Fe(ke,Ae,fe,be,De);if(et>1&&ct>ie[Ae]&&(ie[Ae]=ct),D(Qe,be)<.45){ae[Ae]++;continue}q&&tt&&ae[Ae]++}let Se=new Float32Array(g.nu),Ne=new Uint32Array(g.nu).fill(4294967295);for(let te=0;te<g.n0;te++)g.unitOf0[te]!==65535&&(Ne[g.unitOf0[te]]=te*20);for(let te=0;te<g.nu;te++){let ye=Ne[te],Ae=g.parent[te]===65535?4294967295:Ne[g.parent[te]];ye!==4294967295&&Ae!==4294967295&&(Se[te]=Fe(Ae,g.parent[te],E[ye+6],E[ye+7],E[ye+8]))}return{total:ge,out:ae,rootOut:ne,far:Te,leafy:ie,on:Se,drawn:Z,drawnNone:pe,ms:Math.round(performance.now()-C)}}return{Tree:a,TREE_VOLUME:A,CROWN:f,LEAF_CUTOUT:u,LEAF_SHAPE_DECL:s,BARK_DECL:l,BARK_SHAPE:d,LEAF_SHAPE:x,bleedLeafAtlas:h,judgeTwigs:p,BARK_GIRTH:m,ready:()=>c.then(y=>{f.mask.value=y})}}var Fo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Rc=["all","cross","off"],Qm="cross",Yv=1314017364,jv=288;function Rm(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Yv)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),i=t.getUint32(16,!0),c=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),a=[0,1].map(m=>Array.from({length:8},(d,x)=>{let p=32+m*128+x*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),A=jv,u=m=>{let d=new Uint16Array(e,A,m);return A+=2*m,d},h=u(n),f=u(o),s=u(i),l=new Uint8Array(e,A,i);return A+=i,{n0:n,n1:o,nu:i,flat:c,samples:a,unitOf0:h,unitOf1:f,parent:s,flags:l,girth:new Uint8Array(e,A,n)}}function km(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,i)=>e.samples[i].every(([c,a,A,u])=>Math.abs(o[c*20+6]-a)<.002&&Math.abs(o[c*20+7]-A)<.002&&Math.abs(o[c*20+8]-u)<.002))}function Jv(e,t,n,o=.5,i=5){let c=t==="all"?Fo.ALL:t==="cross"?Fo.CROSS:0,a=new Uint8Array(e.nu),A=h=>!!n&&(n.rootOut[h]||n.total[h]>0&&n.out[h]>o*n.total[h])&&(!n.drawn||n.drawn[h]<=i);for(let h=0;h<e.nu;h++)e.flags[h]&Fo.SECONDARY||(a[h]=e.flags[h]&c||A(h)?1:0);let u=new Uint8Array(e.nu);for(let h=0;h<e.nu;h++)!(e.flags[h]&Fo.SECONDARY)&&!a[h]&&e.parent[h]!==Fo.NONE&&(u[e.parent[h]]=1);for(let h=0;h<e.nu;h++)e.flags[h]&Fo.SECONDARY&&(a[h]=A(h)&&!u[h]?1:0);return a}function Xv(e,t,n,o=.3,i=25){if(!t?.far)return n;for(let c=0;c<e.nu;c++){let a=e.parent[c];!n[c]&&a!==Fo.NONE&&t.drawn[c]<=i&&t.on[c]>t.leafy[a]+o&&(n[c]=1)}return n}function $v(e,t,n,o){if(!t?.far)return null;let{far:i,on:c}=t,a=Float32Array.from(t.leafy),A=new Uint8Array(i.length);for(let u=0;u<e.nu;u++){let h=e.parent[u];!n[u]&&h!==Fo.NONE&&t.leafy[u]>0&&c[u]>a[h]&&(a[h]=c[u])}for(let u=0;u<A.length;u++){let h=e.unitOf0[o[u]];h!==Fo.NONE&&i[u]>a[h]+.05&&(A[u]=1)}return A}function Hl(e,t,n,o,i=null){let c=e,a=new c.constructor(c.length),A=0,u=f=>{let s=n[t[f]];return s!==Fo.NONE&&o[s]===1},h=f=>i!==null&&i[c[f]]+i[c[f+1]]+i[c[f+2]]>0;for(let f=0;f<c.length;f+=3)!u(c[f])&&!u(c[f+1])&&!u(c[f+2])&&!h(f)&&(a[A++]=c[f],a[A++]=c[f+1],a[A++]=c[f+2]);return a.slice(0,A)}function Tm({data:e,bark:t,leaf:n,leafLod:o,leafRows:i,judge:c=()=>null,keepFull:a=!1}){let A=w=>{if(!w.isInterleavedBufferAttribute)return w.array;let b=new w.data.array.constructor(w.count);for(let r=0;r<w.count;r++)b[r]=w.getX(r);return b},u=A(t.geometry.attributes._tree_id),h=n?A(n.geometry.attributes._tree_id):null,f=t.userData.lod,s=t.geometry.index.constructor,l={near:(f?f.near:t.geometry.index).array,far:f&&f.far?f.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:l.near.length/3,barkFar:l.far?l.far.length/3:0,leaf:l.leaf?l.leaf.length/3:0},d=null,x={},p=new Map,y=w=>p.has(w)?p.get(w):p.set(w,c(w)).get(w),B=w=>i[h[w]*20+18];if(a)for(let w of Rc)y(w);function g(w){if(w===d||!l)return x;let b=performance.now();d=w;let r=y(w),v=Xv(e,r,Jv(e,w,r)),E=w==="all"?Fo.ALL:w==="cross"?Fo.CROSS:0,I=$v(e,r,v,u),C=new s(Hl(l.near,u,e.unitOf0,v,I),1),Q=t.userData.lod;Q?(Q.near=C,l.far&&(Q.far=new s(Hl(l.far,u,e.unitOf0,v,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(C);let R=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Hl(l.leaf,h,e.unitOf1,v),1)),R=n.geometry.index.count/3,o&&o.attach(n,B,!0));let T=p.get("off")||r,M=T?T.drawnNone:0,S=M;if(T)for(let D=0;D<e.nu;D++)M+=T.drawn[D],v[D]||(S+=T.drawn[D]);let k=0,_=0,L=0,F=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Fo.SECONDARY){F+=v[D];continue}k++,_+=v[D],v[D]&&!(e.flags[D]&E)&&L++}return Object.assign(x,{mode:w,shoots:k,shootsDropped:_,judged:L,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:Q&&l.far?[m.barkFar,Q.far.count/3]:null,leaf:n?[m.leaf,R]:null,leavesDrawn:T?+(S/Math.max(M,1)).toFixed(3):null,ms:Math.round(performance.now()-b),judgeMs:r?r.ms:0}),a||(l=null),x}return{apply:g,get mode(){return d},out:x,stats:w=>p.get(w)||null}}var kc=8;function Dm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let i=Array.from({length:kc},()=>new pt(0,0,-1e4,0)),c={uPart:{value:i},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new pt(1,1,-1,-1)}},a=-1e9,A=NaN,u=NaN,h=()=>{for(let s of i)s.set(0,0,-1e4,0);a=-1e9};function f(s,l){if(c.uPartNow.value=l,Math.hypot(s.x-A,s.z-u)>2.5&&h(),A=s.x,u=s.z,s.y-e(s.x,s.z)>2.6)i[0].w=0;else{if(l-a>t&&i[0].w>0&&Math.hypot(s.x-i[1].x,s.z-i[1].y)>.05){for(let d=kc-1;d>1;d--)i[d].copy(i[d-1]);i[1].set(s.x,s.z,l,1),a=l}i[0].set(s.x,s.z,l,1)}let m=c.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let d of i)d.w>0&&l-d.z<o&&(m.x=Math.min(m.x,d.x-n),m.y=Math.min(m.y,d.y-n),m.z=Math.max(m.z,d.x+n),m.w=Math.max(m.w,d.y+n))}return{uniforms:c,update:f,clear:h,on:c.uPartOn}}var zm=(e=.7,t=1.5)=>`
uniform vec4 uPart[${kc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${kc-1}; i++) {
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
`;function _m({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:i,knobs:c}){let a=new Vt,A={base:new Y(-.84,-.242,-.485).normalize(),light:null,t:.5};{let l=new uA("#ffedd2",.55);l.castShadow=!0,l.shadow.mapSize.set(4096,4096);let m=l.shadow.camera;m.left=-Do.half,m.right=Do.half,m.top=Do.half,m.bottom=-Do.half,m.near=Do.near,m.far=Do.far,l.shadow.bias=-8e-5,l.shadow.normalBias=.055;let d=new Ia;d.position.set(8,2,0),a.add(d),l.target=d,a.add(l),a.add(new AA("#f4f2e8","#aeb492",.45)),A.light=l,u(.5)}function u(l){A.t=l;let m=(l-.5)*Math.PI*.85,d=A.base.clone().applyAxisAngle(new Y(0,1,0),m);t.value.copy(d).negate(),A.light.position.copy(d.multiplyScalar(-420)).add(A.light.target.position)}function h(l){n.value=l?1:0,o.value=l?1:0,l?e.add(a):e.remove(a)}function f(){if(!A.light)return;let l=c.shadow||4096;if(l!==A.light.shadow.mapSize.x){A.light.shadow.mapSize.set(l,l),A.light.shadow.map&&(A.light.shadow.map.dispose(),A.light.shadow.map=null);let m=4096/l;A.light.shadow.bias=-8e-5*m,A.light.shadow.normalBias=.055*m}}function s(){A.light&&(A.light.shadow.map&&(i.map.value=A.light.shadow.map.texture,i.matrix.value.copy(A.light.shadow.matrix),i.size.value.copy(A.light.shadow.mapSize)),i.on.value=a.parent===e&&A.light.shadow.map?1:0)}return{SUN:A,sunRig:a,placeSun:u,setLiveLight:h,updateShadowMapSize:f,updateShadowUniforms:s}}var Tc=e=>e.userData.castIndex||e.geometry.index;function Lm({renderer:e,light:t,knobs:n}){let o=e.shadowMap,i=o.render,c=e.getContext(),a=new Vt,A=new WeakSet,u=new WeakMap,h=[],f=[],s=[],l=[],m=[],d=[],x=null,p=!0,y=[],B=new $t,g=new Y,w=new nt,b=new Y,r=!0,v=null,E=2,I=.1,C=3;function Q(G,U,W,V,K=!1){let O=G.geometry;if(!O||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!U.camera.isOrthographicCamera))return null;B.copy(O.boundingSphere).applyMatrix4(G.matrixWorld);let X=U.camera,re=W*X.zoom/(X.right-X.left),ee=V*X.zoom/(X.top-X.bottom),ce=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ce||K&&!G.customDepthMaterial?.52:E+I*B.radius,$,Z;if((ce||K)&&O.boundingBox&&!O.boundingBox.isEmpty()){w.multiplyMatrices(U.matrix,G.matrixWorld);let he=w.elements;O.boundingBox.getCenter(g).applyMatrix4(w),O.boundingBox.getSize(b).multiplyScalar(.5),$=(Math.abs(he[0])*b.x+Math.abs(he[4])*b.y+Math.abs(he[8])*b.z)*W+oe*re,Z=(Math.abs(he[1])*b.x+Math.abs(he[5])*b.y+Math.abs(he[9])*b.z)*V+oe*ee}else g.copy(B.center).applyMatrix4(U.matrix),$=(B.radius+oe)*re,Z=(B.radius+oe)*ee;let pe=Math.max(0,Math.floor(g.x*W-$)-C),ue=Math.min(W,Math.ceil(g.x*W+$)+C),le=Math.max(0,Math.floor(g.y*V-Z)-C),me=Math.min(V,Math.ceil(g.y*V+Z)+C);return isFinite(pe+le+ue+me)?ue>pe&&me>le?[pe,le,ue,me]:[0,0,0,0]:null}let R=G=>(G[2]-G[0])*(G[3]-G[1]);function T(G,U){G[0]=Math.min(G[0],U[0]),G[1]=Math.min(G[1],U[1]),G[2]=Math.max(G[2],U[2]),G[3]=Math.max(G[3],U[3])}function M(G,U){if(!y.length)return 0;if(y.length===1)return R(y[0])/(G*U);let W=y[0].slice(),V=0;for(let K of y)T(W,K),V+=R(K);return y.length>1&&R(W)<=V&&(y.length=1,y[0]=W,V=R(W)),V/(G*U)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},k=()=>{},_=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||A.has(G));function L(G){h.length=f.length=l.length=m.length=0;let U=t.shadow;m.push(U.mapSize.x,U.mapSize.y);for(let W of U.matrix.elements)m.push(W);G.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let V=u.get(W);if(V&&!A.has(W)&&!W.matrixWorld.equals(V.matrix)&&A.add(W),_(W)){l.push(W);return}h.push(W);let K=W.geometry,O=Array.isArray(W.material)?W.material:[W.material];V&&V.index!==Tc(W)&&f.push(W),m.push(W,K,K.drawRange.start,K.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let X of O)m.push(X,X.visible,X.side,X.shadowSide,X.alphaTest,X.map,X.alphaMap)}),S.staticCasters=h.length,S.dynamicCasters=l.length}let F=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function D(G,U,W){let V=null;for(let K of f){let O=K.userData.lod,X=u.get(K).index,re=Tc(K);if(!F(K)||!O||!O.far||!(X===O.far&&re===O.near||X===O.near&&re===O.far))return null;let ee=Q(K,G,U,W,!0);if(!ee||!R(ee))return null;V?T(V,ee):V=ee}return V&&R(V)<.5*U*W?V:null}let z=()=>{if(m.length!==d.length)return!0;for(let G=0;G<m.length;G++)if(m[G]!==d[G])return!0;return!1},N=(G,U)=>{let W=new Ar(G,U,{minFilter:_n,magFilter:_n});return W.texture.name="sun.shadowCache",W},P=(G,U)=>{let W=e.info.render,V=W.triangles,K=W.calls;G(),U.tris=W.triangles-V,U.calls=W.calls-K};return o.render=function(G,U,W){let V=n.shadowCache===!1||this.type===Qf;if(V&&x&&(x.dispose(),x=null,d.length=0),V||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return i.call(this,G,U,W);let K=t.shadow,O=K.mapSize.x,X=K.mapSize.y,re=e.getRenderTarget(),ee=e.getActiveCubeFace(),ce=e.getActiveMipmapLevel();if(K.map||(K.map=N(O,X),K.map.texture.name=t.name+".shadowMap",K.camera.updateProjectionMatrix()),K.updateMatrices(t),(!x||x.width!==O||x.height!==X)&&(x&&x.dispose(),x=N(O,X),p=!0,S.reason="size"),L(U),z()&&(p=!0,S.reason=S.reason||"casters"),p||f.length){let le=p||n.shadowPartial===!1?null:D(K,O,X);if(le){let[he,ze,Fe,Te]=le;x.scissor.set(he,ze,Fe-he,Te-ze),x.scissorTest=!0;for(let ie of h){let ge=F(ie)&&Q(ie,K,O,X,!0);ge&&(ge[0]>=Fe||ge[1]>=Te||ge[2]<=he||ge[3]<=ze)&&s.push(ie)}}let me=K.map;K.map=x;for(let he of l)he.castShadow=!1;for(let he of s)he.castShadow=!1;try{this.needsUpdate=!0,P(()=>i.call(this,G,U,W),S.build)}finally{for(let he of l)he.castShadow=!0;for(let he of s)he.castShadow=!0;s.length=0,K.map=me,x.scissorTest=!1}for(let he of h){let ze=u.get(he);ze?(ze.matrix.copy(he.matrixWorld),ze.index=Tc(he)):u.set(he,{matrix:he.matrixWorld.clone(),index:Tc(he)})}d.length=0;for(let he of m)d.push(he);p=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",le?y.push(le):r=!0}let oe=r||n.shadowPartial===!1||K.map!==v?1:M(O,X),$=oe>.5;v=K.map,S.copied=$?1:oe,e.setRenderTarget(K.map);let Z=e.properties,pe=e.state;if(pe.setScissorTest(!1),pe.bindFramebuffer(c.READ_FRAMEBUFFER,Z.get(x).__webglFramebuffer),pe.bindFramebuffer(c.DRAW_FRAMEBUFFER,Z.get(K.map).__webglFramebuffer),$)c.blitFramebuffer(0,0,O,X,0,0,O,X,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let le of y)c.blitFramebuffer(le[0],le[1],le[2],le[3],le[0],le[1],le[2],le[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);pe.bindFramebuffer(c.READ_FRAMEBUFFER,null),pe.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),y.length=0,r=!1;for(let le of l){let me=Q(le,K,O,X);if(!me){r=!0;break}R(me)&&y.push(me)}a.children=l;let ue=e.clear;e.clear=k;try{this.needsUpdate=!0,P(()=>i.call(this,G,a,W),S.frame)}finally{e.clear=ue,a.children=[]}e.setRenderTarget(re,ee,ce),this.needsUpdate=!1},{stats:S,invalidate:(G="invalidate")=>{p=!0,S.reason=G},get cache(){return x}}}function Fm(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements,c=i[0]/o[0],a=i[4]/o[5];if(!(-i[8]+c*o[8]+a*o[9]>Math.abs(c)+Math.abs(a)))return!1;let u=0;for(let f of n.uBranch.value)u=Math.max(u,f.length());let h=5+2*n.uTrunk.value.length()+4*u;return i[12]>n.bbox.max.x+h}var Hm={type:"change"},Nl={type:"start"},Nm={type:"end"},Dc=new di,Pm=new mi,Zv=Math.cos(70*St.DEG2RAD),zc=class extends jf{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Lr.ROTATE,MIDDLE:Lr.DOLLY,RIGHT:Lr.PAN},this.touches={ONE:Fr.ROTATE,TWO:Fr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return A.phi},this.getAzimuthalAngle=function(){return A.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(q){q.addEventListener("keydown",ae),this._domElementKeyEvents=q},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ae),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Hm),o.update(),c=i.NONE},this.update=(function(){let q=new Y,fe=new Xt().setFromUnitVectors(t.up,new Y(0,1,0)),be=fe.clone().invert(),De=new Y,Qe=new Xt,de=new Y,Be=2*Math.PI;return function(je=null){let Pe=o.object.position;q.copy(Pe).sub(o.target),q.applyQuaternion(fe),A.setFromVector3(q),o.autoRotate&&c===i.NONE&&R(C(je)),o.enableDamping?(A.theta+=u.theta*o.dampingFactor,A.phi+=u.phi*o.dampingFactor):(A.theta+=u.theta,A.phi+=u.phi);let et=o.minAzimuthAngle,tt=o.maxAzimuthAngle;isFinite(et)&&isFinite(tt)&&(et<-Math.PI?et+=Be:et>Math.PI&&(et-=Be),tt<-Math.PI?tt+=Be:tt>Math.PI&&(tt-=Be),et<=tt?A.theta=Math.max(et,Math.min(tt,A.theta)):A.theta=A.theta>(et+tt)/2?Math.max(et,A.theta):Math.min(tt,A.theta)),A.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,A.phi)),A.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(f,o.dampingFactor):o.target.add(f),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let ct=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)A.radius=D(A.radius);else{let ot=A.radius;A.radius=D(A.radius*h),ct=ot!=A.radius}if(q.setFromSpherical(A),q.applyQuaternion(be),Pe.copy(o.target).add(q),o.object.lookAt(o.target),o.enableDamping===!0?(u.theta*=1-o.dampingFactor,u.phi*=1-o.dampingFactor,f.multiplyScalar(1-o.dampingFactor)):(u.set(0,0,0),f.set(0,0,0)),o.zoomToCursor&&r){let ot=null;if(o.object.isPerspectiveCamera){let rt=q.length();ot=D(rt*h);let jt=rt-ot;o.object.position.addScaledVector(w,jt),o.object.updateMatrixWorld(),ct=!!jt}else if(o.object.isOrthographicCamera){let rt=new Y(b.x,b.y,0);rt.unproject(o.object);let jt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/h)),o.object.updateProjectionMatrix(),ct=jt!==o.object.zoom;let Rt=new Y(b.x,b.y,0);Rt.unproject(o.object),o.object.position.sub(Rt).add(rt),o.object.updateMatrixWorld(),ot=q.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ot!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ot).add(o.object.position):(Dc.origin.copy(o.object.position),Dc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Dc.direction))<Zv?t.lookAt(o.target):(Pm.setFromNormalAndCoplanarPoint(o.object.up,o.target),Dc.intersectPlane(Pm,o.target))))}else if(o.object.isOrthographicCamera){let ot=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/h)),ot!==o.object.zoom&&(o.object.updateProjectionMatrix(),ct=!0)}return h=1,r=!1,ct||De.distanceToSquared(o.object.position)>a||8*(1-Qe.dot(o.object.quaternion))>a||de.distanceToSquared(o.target)>a?(o.dispatchEvent(Hm),De.copy(o.object.position),Qe.copy(o.object.quaternion),de.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Me),o.domElement.removeEventListener("pointerdown",ue),o.domElement.removeEventListener("pointercancel",me),o.domElement.removeEventListener("wheel",Fe),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",me),o.domElement.getRootNode().removeEventListener("keydown",ie,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",ae),o._domElementKeyEvents=null)};let o=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=i.NONE,a=1e-6,A=new u0,u=new u0,h=1,f=new Y,s=new Le,l=new Le,m=new Le,d=new Le,x=new Le,p=new Le,y=new Le,B=new Le,g=new Le,w=new Y,b=new Le,r=!1,v=[],E={},I=!1;function C(q){return q!==null?2*Math.PI/60*o.autoRotateSpeed*q:2*Math.PI/60/60*o.autoRotateSpeed}function Q(q){let fe=Math.abs(q*.01);return Math.pow(.95,o.zoomSpeed*fe)}function R(q){u.theta-=q}function T(q){u.phi-=q}let M=(function(){let q=new Y;return function(be,De){q.setFromMatrixColumn(De,0),q.multiplyScalar(-be),f.add(q)}})(),S=(function(){let q=new Y;return function(be,De){o.screenSpacePanning===!0?q.setFromMatrixColumn(De,1):(q.setFromMatrixColumn(De,0),q.crossVectors(o.object.up,q)),q.multiplyScalar(be),f.add(q)}})(),k=(function(){let q=new Y;return function(be,De){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let de=o.object.position;q.copy(de).sub(o.target);let Be=q.length();Be*=Math.tan(o.object.fov/2*Math.PI/180),M(2*be*Be/Qe.clientHeight,o.object.matrix),S(2*De*Be/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(M(be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),S(De*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(q){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?h/=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(q){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?h*=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(q,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),De=q-be.left,Qe=fe-be.top,de=be.width,Be=be.height;b.x=De/de*2-1,b.y=-(Qe/Be)*2+1,w.set(b.x,b.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(q){return Math.max(o.minDistance,Math.min(o.maxDistance,q))}function z(q){s.set(q.clientX,q.clientY)}function N(q){F(q.clientX,q.clientX),y.set(q.clientX,q.clientY)}function P(q){d.set(q.clientX,q.clientY)}function H(q){l.set(q.clientX,q.clientY),m.subVectors(l,s).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*m.x/fe.clientHeight),T(2*Math.PI*m.y/fe.clientHeight),s.copy(l),o.update()}function G(q){B.set(q.clientX,q.clientY),g.subVectors(B,y),g.y>0?_(Q(g.y)):g.y<0&&L(Q(g.y)),y.copy(B),o.update()}function U(q){x.set(q.clientX,q.clientY),p.subVectors(x,d).multiplyScalar(o.panSpeed),k(p.x,p.y),d.copy(x),o.update()}function W(q){F(q.clientX,q.clientY),q.deltaY<0?L(Q(q.deltaY)):q.deltaY>0&&_(Q(q.deltaY)),o.update()}function V(q){let fe=!1;switch(q.code){case o.keys.UP:q.ctrlKey||q.metaKey||q.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:q.ctrlKey||q.metaKey||q.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:q.ctrlKey||q.metaKey||q.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:q.ctrlKey||q.metaKey||q.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(-o.keyPanSpeed,0),fe=!0;break}fe&&(q.preventDefault(),o.update())}function K(q){if(v.length===1)s.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),De=.5*(q.pageY+fe.y);s.set(be,De)}}function O(q){if(v.length===1)d.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),De=.5*(q.pageY+fe.y);d.set(be,De)}}function X(q){let fe=Ae(q),be=q.pageX-fe.x,De=q.pageY-fe.y,Qe=Math.sqrt(be*be+De*De);y.set(0,Qe)}function re(q){o.enableZoom&&X(q),o.enablePan&&O(q)}function ee(q){o.enableZoom&&X(q),o.enableRotate&&K(q)}function ce(q){if(v.length==1)l.set(q.pageX,q.pageY);else{let be=Ae(q),De=.5*(q.pageX+be.x),Qe=.5*(q.pageY+be.y);l.set(De,Qe)}m.subVectors(l,s).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*m.x/fe.clientHeight),T(2*Math.PI*m.y/fe.clientHeight),s.copy(l)}function oe(q){if(v.length===1)x.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),De=.5*(q.pageY+fe.y);x.set(be,De)}p.subVectors(x,d).multiplyScalar(o.panSpeed),k(p.x,p.y),d.copy(x)}function $(q){let fe=Ae(q),be=q.pageX-fe.x,De=q.pageY-fe.y,Qe=Math.sqrt(be*be+De*De);B.set(0,Qe),g.set(0,Math.pow(B.y/y.y,o.zoomSpeed)),_(g.y),y.copy(B);let de=(q.pageX+fe.x)*.5,Be=(q.pageY+fe.y)*.5;F(de,Be)}function Z(q){o.enableZoom&&$(q),o.enablePan&&oe(q)}function pe(q){o.enableZoom&&$(q),o.enableRotate&&ce(q)}function ue(q){o.enabled!==!1&&(v.length===0&&(o.domElement.setPointerCapture(q.pointerId),o.domElement.addEventListener("pointermove",le),o.domElement.addEventListener("pointerup",me)),!te(q)&&(Se(q),q.pointerType==="touch"?ne(q):he(q)))}function le(q){o.enabled!==!1&&(q.pointerType==="touch"?Ie(q):ze(q))}function me(q){switch(Ne(q),v.length){case 0:o.domElement.releasePointerCapture(q.pointerId),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",me),o.dispatchEvent(Nm),c=i.NONE;break;case 1:let fe=v[0],be=E[fe];ne({pointerId:fe,pageX:be.x,pageY:be.y});break}}function he(q){let fe;switch(q.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Lr.DOLLY:if(o.enableZoom===!1)return;N(q),c=i.DOLLY;break;case Lr.ROTATE:if(q.ctrlKey||q.metaKey||q.shiftKey){if(o.enablePan===!1)return;P(q),c=i.PAN}else{if(o.enableRotate===!1)return;z(q),c=i.ROTATE}break;case Lr.PAN:if(q.ctrlKey||q.metaKey||q.shiftKey){if(o.enableRotate===!1)return;z(q),c=i.ROTATE}else{if(o.enablePan===!1)return;P(q),c=i.PAN}break;default:c=i.NONE}c!==i.NONE&&o.dispatchEvent(Nl)}function ze(q){switch(c){case i.ROTATE:if(o.enableRotate===!1)return;H(q);break;case i.DOLLY:if(o.enableZoom===!1)return;G(q);break;case i.PAN:if(o.enablePan===!1)return;U(q);break}}function Fe(q){o.enabled===!1||o.enableZoom===!1||c!==i.NONE||(q.preventDefault(),o.dispatchEvent(Nl),W(Te(q)),o.dispatchEvent(Nm))}function Te(q){let fe=q.deltaMode,be={clientX:q.clientX,clientY:q.clientY,deltaY:q.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return q.ctrlKey&&!I&&(be.deltaY*=10),be}function ie(q){q.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(q){q.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function ae(q){o.enabled===!1||o.enablePan===!1||V(q)}function ne(q){switch(ye(q),v.length){case 1:switch(o.touches.ONE){case Fr.ROTATE:if(o.enableRotate===!1)return;K(q),c=i.TOUCH_ROTATE;break;case Fr.PAN:if(o.enablePan===!1)return;O(q),c=i.TOUCH_PAN;break;default:c=i.NONE}break;case 2:switch(o.touches.TWO){case Fr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;re(q),c=i.TOUCH_DOLLY_PAN;break;case Fr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(q),c=i.TOUCH_DOLLY_ROTATE;break;default:c=i.NONE}break;default:c=i.NONE}c!==i.NONE&&o.dispatchEvent(Nl)}function Ie(q){switch(ye(q),c){case i.TOUCH_ROTATE:if(o.enableRotate===!1)return;ce(q),o.update();break;case i.TOUCH_PAN:if(o.enablePan===!1)return;oe(q),o.update();break;case i.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(q),o.update();break;case i.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;pe(q),o.update();break;default:c=i.NONE}}function Me(q){o.enabled!==!1&&q.preventDefault()}function Se(q){v.push(q.pointerId)}function Ne(q){delete E[q.pointerId];for(let fe=0;fe<v.length;fe++)if(v[fe]==q.pointerId){v.splice(fe,1);return}}function te(q){for(let fe=0;fe<v.length;fe++)if(v[fe]==q.pointerId)return!0;return!1}function ye(q){let fe=E[q.pointerId];fe===void 0&&(fe=new Le,E[q.pointerId]=fe),fe.set(q.pageX,q.pageY)}function Ae(q){let fe=q.pointerId===v[0]?v[1]:v[0];return E[fe]}o.domElement.addEventListener("contextmenu",Me),o.domElement.addEventListener("pointerdown",ue),o.domElement.addEventListener("pointercancel",me),o.domElement.addEventListener("wheel",Fe,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ie,{passive:!0,capture:!0}),this.update()}};var ex=18/36;function _c(e){return 2*Math.atan(ex/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(_c(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Pl=-.135;function tx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Pl+t*(-.2068-Pl))*n}var Gm=.122,BE={w:3840,h:1600,ax:3840*(.5-Pl),ay:1600*(.5+Gm)};function Um({canvas:e}){let t=new hi(_c(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Gm};function o(){t.setViewOffset(innerWidth,innerHeight,tx(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let i=new Y(3,4.45,120),c=new Y(8,4.45,0);t.position.copy(i);let a=new zc(t,e);a.target.copy(c),a.enableDamping=!0,a.dampingFactor=.06,a.minDistance=6,a.maxDistance=320,a.maxPolarAngle=Math.PI*.495;let A=null,u=()=>{};function h(x){A=x.FLY,u=()=>x.syncFromCamera()}function f(x,p,y,B,g,w){return t.position.set(x,p,y),t.lookAt(B,g,w),u(),{eye:t.position.toArray(),yaw:A.yaw,pitch:A.pitch}}function s(x){if(A.on=x==="fly",A.on)a.update(),u(),a.enabled=!1;else{let y=new Y;t.getWorldDirection(y),a.target.copy(t.position).addScaledVector(y,60),t.rotation.z=0,t.fov=A.fov0,o(),a.enabled=!0,a.update()}let p=document.getElementById("c-cam");p&&p.value!==x&&(p.value=x)}function l(){a.enabled=!1,t.position.copy(i),a.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=A.fov0=_c(t.aspect),o(),t.updateProjectionMatrix(),A.on=!0,u();let x=document.getElementById("c-cam");x&&(x.value="fly")}let m=1.33;function d(){l(),t.position.lerpVectors(c,i,m),a.target.copy(c)}return{camera:t,controls:a,heroFov:_c,HORIZON:n,applyHorizon:o,HERO_POS:i,HERO_TARGET:c,DEFAULT_PULLBACK:m,LOOKAT:f,setCamMode:s,restoreHero:l,restoreDefault:d,bindFly:h}}var Lc=class{constructor({nx:t,ny:n,positions:o,pins:i}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let a of i)this.inv[a]=0;this.pins=i,this.constraints=[],this.accumulator=0,this.time=0;let c=(a,A,u)=>{let h=Math.hypot(...[0,1,2].map(f=>o[a*3+f]-o[A*3+f]));this.constraints.push({a,b:A,length:h,compliance:u,lambda:0})};for(let a=0;a<n;a++)for(let A=0;A<t;A++){let u=a*t+A;A+1<t&&c(u,u+1,1e-8),a+1<n&&c(u,u+t,1e-8),A+1<t&&a+1<n&&(c(u,u+t+1,5e-8),c(u+1,u+t,5e-8)),A+2<t&&c(u,u+2,2e-4),a+2<n&&c(u,u+2*t,2e-4)}this.tethers=[];for(let a=0;a<this.inv.length;a++){let A=i[0],u=1/0;for(let h of i){let f=Math.hypot(...[0,1,2].map(s=>o[a*3+s]-o[h*3+s]));f<u&&(u=f,A=h)}this.tethers.push({pin:A,length:u*1.015})}}step(t,n,o=-1/0){let i=.008333333333333333;for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=i;)this.substep(i,n,o),this.accumulator-=i}substep(t,n,o){let{x:i,previous:c,velocity:a,inv:A,rest:u}=this;c.set(i),this.time+=t;for(let h=0;h<A.length;h++){let f=h*3;if(!A[h]){for(let G=0;G<3;G++)i[f+G]=u[f+G],a[f+G]=0;continue}let s=Math.floor(h/this.nx),l=h%this.nx,m=(h-(l>0?1:0))*3,d=(h+(l+1<this.nx?1:0))*3,x=(h-(s>0?this.nx:0))*3,p=(h+(s+1<this.ny?this.nx:0))*3,y=c[d]-c[m],B=c[d+1]-c[m+1],g=c[d+2]-c[m+2],w=c[p]-c[x],b=c[p+1]-c[x+1],r=c[p+2]-c[x+2],v=B*r-g*b,E=g*w-y*r,I=y*b-B*w,C=Math.hypot(v,E,I)||1;v/=C,E/=C,I/=C;let Q=n(c[f],c[f+1],c[f+2]),R=Q[0]-a[f],T=-a[f+1],M=Q[1]-a[f+2],S=R*v+T*E+M*I,k=Math.max(0,Math.min(1,(3.5-Math.hypot(...Q))/1.5)),_=1+3*k*k*(3-2*k),L=Math.hypot(...Q),F=u[f]*.72+u[f+2]*.61,D=k*Math.min(1.3,L*1.35)*(.72*Math.sin(this.time*2.6+F+u[f+1]*.65)+.28*Math.sin(this.time*4.3+F*1.7-u[f+1]*1.2)),z=S+D,N=Math.max(-28,Math.min(28,1.05*_*z*Math.abs(z))),P=(.06+.18*Math.min(10,Math.hypot(R,T,M)))*(1+1.8*k),H=[N*v+P*(R-S*v),N*E+P*(T-S*E)-9.81,N*I+P*(M-S*I)];for(let G=0;G<3;G++)a[f+G]=(a[f+G]+H[G]*t)*Math.exp(-.7*t),i[f+G]+=a[f+G]*t}for(let h of this.constraints)h.lambda=0;for(let h=0;h<28;h++){for(let f of this.constraints){let s=f.a*3,l=f.b*3,m=A[f.a],d=A[f.b];if(m+d===0)continue;let x=i[l]-i[s],p=i[l+1]-i[s+1],y=i[l+2]-i[s+2],B=Math.hypot(x,p,y)||1e-9,g=f.compliance/(t*t),w=(-(B-f.length)-g*f.lambda)/(m+d+g);f.lambda+=w;let b=w/B;i[s]-=m*b*x,i[s+1]-=m*b*p,i[s+2]-=m*b*y,i[l]+=d*b*x,i[l+1]+=d*b*p,i[l+2]+=d*b*y}for(let f=0;f<A.length;f++)if(A[f]){let s=f*3,{pin:l,length:m}=this.tethers[f],d=l*3,x=i[s]-u[d],p=i[s+1]-u[d+1],y=i[s+2]-u[d+2],B=Math.hypot(x,p,y);if(B>m){let g=m/B;i[s]=u[d]+x*g,i[s+1]=u[d+1]+p*g,i[s+2]=u[d+2]+y*g}i[s+1]=Math.max(i[s+1],o)}}for(let h=0;h<A.length;h++)if(A[h])for(let f=0;f<3;f++){let s=h*3+f;a[s]=(i[s]-c[s])/t}}maxStretch(){return Math.max(...this.constraints.filter(t=>t.compliance<1e-6).map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function ox(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),i=new Int32Array(4*o.length),c=new Float64Array(i.length),a=new Float64Array(o.length);for(let A=0;A<o.length;A++){let u=n[A];o[A]=u.id,a[A]=u.blend,i.set(u.keys,A*4),c.set(u.weights,A*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:i,weights:c,blend:a}})}var nx=1/30;function Wm(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let i=this.bind(o);for(;!i.next().done;);},async prepare(o,i){let c=this.bind(o),a=performance.now();for(;!c.next().done;)performance.now()-a<4||(await i(),a=performance.now())},*bind(o){let i=o.geometry,c=i.attributes.position,a=Float32Array.from(c.array),A=c.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<A;S++)a[S*3+1]=-c.getZ(S),a[S*3+2]=c.getY(S);let u=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),h=new e.Vector3(1,0,0).transformDirection(u),f=new e.Vector3(h.z,0,-h.x),s=S=>.208+.12*S*S,l=new Uint8Array(A),m=Int32Array.from({length:A},(S,k)=>k),d=S=>{for(;m[S]!==S;)m[S]=m[m[S]],S=m[S];return S},x=(S,k)=>{l[S]&&l[k]&&(m[d(S)]=d(k))},p=new Map;for(let S=0;S<A;S++){S%2048||(yield);let k=a[S*3],_=a[S*3+2];if(l[S]=Math.abs(k)<.858&&_<s(k)-.012,!l[S])continue;let L=k>.704?1:0,F=Math.round(k*1e4),D=Math.round(a[S*3+1]*1e4),z=Math.round(_*1e4),N=Math.abs(F)<5e4&&Math.abs(D)<5e4&&Math.abs(z)<5e4?(((F+5e4)*100001+(D+5e4))*100001+(z+5e4))*2+L:`${F},${D},${z},${L}`;p.has(N)?x(S,p.get(N)):p.set(N,S)}let y=i.index?.array||Uint32Array.from({length:A},(S,k)=>k);for(let S=0;S<y.length;S+=3)for(let k=0;k<3;k++){!k&&!(S%6144)&&(yield);let _=y[S+k],L=y[S+(k+1)%3];a[_*3]>.704==a[L*3]>.704&&x(_,L)}let B=new Map;for(let S=0;S<A;S++){if(S%4096||(yield),!l[S])continue;let k=d(S);B.has(k)||B.set(k,[]),B.get(k).push(S)}let g=[...B.values()].filter(S=>S.length>150),w=.004,b=.003,r=new Map,v=new Uint8Array(A),E=(S,k,_)=>Math.abs(S)<5e4&&Math.abs(k)<5e4&&Math.abs(_)<5e4?((S+5e4)*100001+(k+5e4))*100001+(_+5e4):`${S},${k},${_}`,I=0;for(let S=0;S<g.length;S++)for(let k of g[S]){I++%1024||(yield),v[k]=1;let _=E(Math.floor(a[k*3]/w),Math.floor(a[k*3+1]/w),Math.floor(a[k*3+2]/w));r.has(_)||r.set(_,[]),r.get(_).push({id:k,garment:S})}for(let S=0;S<A;S++)if(l[S]&&!v[S]){I++%384||(yield);let k=a[S*3],_=a[S*3+1],L=a[S*3+2],F=Math.floor(k/w),D=Math.floor(_/w),z=Math.floor(L/w),N=-1,P=b*b;for(let H=-1;H<=1;H++)for(let G=-1;G<=1;G++)for(let U=-1;U<=1;U++)for(let W of r.get(E(F+H,D+G,z+U))||[]){let V=W.id*3,K=k-a[V],O=_-a[V+1],X=L-a[V+2],re=K*K+O*O+X*X;re<P&&(P=re,N=W.garment)}N>=0&&g[N].push(S)}yield,nl(o),i.computeBoundingSphere(),o.boundingSphere=i.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(A).fill(-1);g.forEach((S,k)=>{for(let _ of S)C[_]=k});let Q=this.line=a1(i,S=>C[S]>=0);i.index&&i.setIndex(Q.thin(i.index)),this.position=i.attributes.position,this.normal=i.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let S of g){let k=1/0,_=-1/0,L=1/0;for(let W of S)k=Math.min(k,a[W*3]),_=Math.max(_,a[W*3]),L=Math.min(L,a[W*3+2]);let F=u.getMaxScaleOnAxis(),D=(_-k)*F,z=Math.max(5,Math.ceil(D/.09)+1),N=Math.max(5,Math.ceil((s((k+_)/2)-L)*F/.09)+1),P=[],H=new e.Vector3;for(let W=0;W<N;W++)for(let V=0;V<z;V++){let K=k+(_-k)*V/(z-1),O=W/(N-1);H.set(K,0,s(K)+(L-s(K))*O).applyMatrix4(u),P.push(...H.toArray())}let G=new Lc({nx:z,ny:N,positions:P,pins:[0,z-1]}),U=[];for(let W of S){I++%1024||(yield);let V=a[W*3],K=a[W*3+2],O=Math.max(0,Math.min(z-1.00001,(V-k)/(_-k)*(z-1))),X=Math.max(0,Math.min(N-1.00001,(s(V)-K)/(s(V)-L)*(N-1))),re=Math.floor(O),ee=Math.floor(X),ce=O-re,oe=X-ee,$=[ee*z+re,ee*z+re+1,(ee+1)*z+re,(ee+1)*z+re+1],Z=[(1-ce)*(1-oe),ce*(1-oe),(1-ce)*oe,ce*oe],pe=(s(V)-K)*F,ue=Math.min(1,Math.max(0,(pe-.03)/.09));U.push({id:W,keys:$,weights:Z,blend:ue})}this.garments.push({patch:G,binding:U,normal:f}),R.push({ids:S,w:(_-k)*F,x:(k+_)/2,at:W=>[(a[W*3]-k)*F,(s(a[W*3])-a[W*3+2])*F]})}yield;let T=e1(A,R.sort((S,k)=>S.x-k.x)),M=R.map(S=>{let k=Math.ceil(S.w*100)+1,_=new Float64Array(k),L=new Uint16Array(k);for(let F of S.ids)if(T[F*4+1]<900){let z=Math.min(k-1,Math.floor(T[F*4]/100));_[z]+=T[F*4+2],L[z]++}return F=>{let D=F*100-.5,z=Math.floor(D),N=P=>{for(let H=0;H<9;H++)for(let G of[P-H,P+H])if(G>=0&&G<k&&L[G])return _[G]/L[G];return 0};return N(z)+(N(z+1)-N(z))*(D-z)}});for(let S of Q.strays){let k=-1,_=null,L=.1;R.forEach((F,D)=>{let z=F.at(S),N=Math.max(-z[0],z[0]-F.w,0);(N<L||N===L&&k>=0&&F.w<R[k].w)&&(L=N,k=D,_=[Math.min(F.w,Math.max(0,z[0])),Math.max(0,z[1])])}),k>=0&&(T[S*4]=_[0]*1e4,T[S*4+1]=_[1]*1e4,T[S*4+2]=M[k](_[0]),T[S*4+3]=k+2)}i.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,k)=>S+k.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let i;try{i=new Worker(o.url,{type:"module"})}catch(f){console.warn("cloth worker unavailable, solving on the main thread",f);return}let c=this.mesh.geometry,a=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(f,s)=>s);i.onmessage=f=>{let s=f.data;if(s.type==="ready"){this.affected=s.affected,this.normal.array.set(s.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(s.type==="result"){let l=new Float32Array(s.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(l);else{let p=this.from,y=this.to,B=this.alpha;for(let g=0;g<m;g++)p[g]+=(y[g]-p[g])*B}let d=performance.now(),x=this.lastResultAt?(d-this.lastResultAt)/1e3:0;this.lastResultAt=d,this.to.set(l),this.alpha=0,this.blendDt=Math.max(s.dt||0,Math.min(x,.25),.001),this.buffer=s.data,this.inFlight=!1,this.lastMaxStretch=s.maxStretch}},i.onerror=f=>{console.warn("cloth worker failed, solving on the main thread",f.message||f),this.worker=null,this.workerReady=!1,this.inFlight=!1};let A=Float32Array.from(this.rest),u=ox(this),h=[a.buffer,A.buffer];for(let f of u)h.push(f.keys.buffer,f.weights.buffer,f.blend.buffer,f.ids.buffer);i.postMessage({type:"init",rest:A,index:a,garments:u,dir:o.dir,top:o.top},h),this.worker=i,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){if(this.pendingDt=Math.min(this.pendingDt+o,nx),this.workerReady&&!this.inFlight){let[a,A]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:a,adv:A,buffer:u},u?[u]:[]),this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),this.seen&&!this.seen())return;let a=this.from,A=this.to,u=this.alpha,h=this.position.array,f=this.normal.array,s=this.affected;for(let l=0;l<s.length;l++){let m=s[l]*3,d=l*6;h[m]=a[d]+(A[d]-a[d])*u,h[m+1]=a[d+1]+(A[d+1]-a[d+1])*u,h[m+2]=a[d+2]+(A[d+2]-a[d+2])*u;let x=a[d+3]+(A[d+3]-a[d+3])*u,p=a[d+4]+(A[d+4]-a[d+4])*u,y=a[d+5]+(A[d+5]-a[d+5])*u,B=Math.sqrt(x*x+p*p+y*y)||1;f[m]=x/B,f[m+1]=p/B,f[m+2]=y/B}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let i=this.position.array,c=this.normal.array;for(let{patch:a,binding:A}of this.garments){a.step(o,t);for(let{id:u,keys:h,weights:f,blend:s}of A)for(let l=0;l<3;l++){let m=0;for(let d=0;d<4;d++)m+=(a.x[h[d]*3+l]-a.rest[h[d]*3+l])*f[d];i[u*3+l]=this.rest[u*3+l]+m*s,c[u*3+l]=this.restNormal[u*3+l]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}}function Om({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let i={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Y(.9207,.3903,0)}},c=e;function a(y,B){let g=Math.sin(y*127.1+B*311.7)*43758.5453;return g-Math.floor(g)}let A=new Float64Array(256*6).fill(NaN);function u(y,B,g){A[y]=B,A[y+1]=g,A[y+2]=a(B,g),A[y+3]=a(B+1,g),A[y+4]=a(B,g+1),A[y+5]=a(B+1,g+1)}function h(y,B){let g=Math.floor(y),w=Math.floor(B),b=y-g,r=B-w;b=b*b*(3-2*b),r=r*r*(3-2*r);let v=((w&15)*16+(g&15))*6;(A[v]!==g||A[v+1]!==w)&&u(v,g,w);let E=A[v+2],I=A[v+3],C=A[v+4],Q=A[v+5];return(E*(1-b)+I*b)*(1-r)+(C*(1-b)+Q*b)*r}let f=Xf.toHalfFloat;function s(){let y=0,B=0;for(;y===0;)y=Math.random();for(;B===0;)B=Math.random();return Math.sqrt(-2*Math.log(y))*Math.cos(2*Math.PI*B)}let l={x:NaN,y:NaN,z:NaN},m={dir:new Le(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(y){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*y+g*Math.sqrt(y)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*y,i.spd.value=this.U,i.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(y,B,g,w){return l.x=y,l.y=B,l.z=g,this.atPoint(l,w)},atPoint({x:y,y:B,z:g},w){let b=this.dir,r=y*b.x+g*b.y-this.adv,v=-y*b.y+g*b.x,E=h(r*.04,v*.1),I=h(r*.17+7.3,v*.24-3.1),C=.45+1*E+.35*(I-.5),Q=.55+.45*Math.min(Math.max((B-c+.4)/5,0),1),R=this.U*C*Q,T=(I-.5)*.45,M=Math.cos(T),S=Math.sin(T);return w.x=R*(b.x*M-b.y*S),w.y=R*(b.x*S+b.y*M),w}},d={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Le,uMin:{value:new Le},uSize:{value:new Le(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(y){this.box=y;let B=this.W*this.H;this.d=new Float32Array(B*2),this.v=new Float32Array(B*2),this.w0=new Float32Array(B);for(let g=0;g<this.H;g++)for(let w=0;w<this.W;w++)this.w0[g*this.W+w]=2*Math.PI*(1.15+.09*(h(w*.11,g*.13)-.5));this.data=new Uint16Array(B*4),this.tex=new Po(this.data,this.W,this.H,Co,Yo),this.tex.minFilter=this.tex.magFilter=Gt,this.tex.wrapS=this.tex.wrapT=zn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(y.min.x,y.min.z),this.uSize.value.set(y.max.x-y.min.x,y.max.z-y.min.z)},step(y){if(!this.box)return;let{W:B,H:g,d:w,v:b,w0:r,data:v,tmp:E}=this,I=this.uSize.value.x/B,C=this.uSize.value.y/g,Q=this.uMin.value.x,R=this.uMin.value.y,T=.38,M=.7,S=.16,k=3;l.y=c+.4;for(let _=0;_<g;_++){l.z=R+(_+.5)*C;for(let L=0;L<B;L++){let F=_*B+L,D=F*2;l.x=Q+(L+.5)*I,m.atPoint(l,E);let z=Math.sqrt(E.x*E.x+E.y*E.y),N=r[F],P=L>0?D-2:D,H=L<B-1?D+2:D,G=_>0?D-2*B:D,U=_<g-1?D+2*B:D,W=w[P]+w[H]+w[G]+w[U]-4*w[D],V=w[P+1]+w[H+1]+w[G+1]+w[U+1]-4*w[D+1],K=M*z*E.x-N*N*w[D]-2*T*N*b[D]+k*W,O=M*z*E.y-N*N*w[D+1]-2*T*N*b[D+1]+k*V;b[D]+=K*y,b[D+1]+=O*y,w[D]+=b[D]*y,w[D+1]+=b[D+1]*y;let X=Math.sqrt(w[D]*w[D]+w[D+1]*w[D+1]);X>S&&(w[D]*=S/X,w[D+1]*=S/X),v[F*4]=f(w[D]),v[F*4+1]=f(w[D+1]),v[F*4+2]=f(z)}}this.tex.needsUpdate=!0}},x=new Le,p=Wm(Je,(y,B,g)=>(m.at(y,B,g,x),[x.x,x.y]),n?null:{url:t,dir:m.dir.toArray(),top:c,state:()=>[m.U,m.adv]});return{WIND:i,Wind:m,Grass:d,Cloth:p}}function qm({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),i=n&&n.querySelector(".pct"),c=-1,a=0,A=0,u=0,h="loading",f=m=>{if(!Number.isFinite(m))return;a=Math.max(a,Math.min(1,m));let d=a===1?100:Math.min(99,Math.round(a*100));d!==c&&(c=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),i&&(i.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},s=m=>{Number.isFinite(m)&&(A=Math.max(A,m),f(A))},l=m=>{clearInterval(u),u=setInterval(()=>{if(a>=m-5e-4){clearInterval(u);return}f(Math.max(A,a+(m-a)*.08))},120)};return f(.02),e(m=>{if(m.type==="progress"&&m.total)s(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];d&&typeof m.frac=="number"?(clearInterval(u),s(d[0]+(d[1]-d[0])*Math.min(1,m.frac))):d&&(s(d[0]),l(m.stage==="warming"?.855:d[1]))}else m.type==="ready"&&(clearInterval(u),s(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||h==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&s(Math.min(.99,m.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(u),t())},get state(){return h}}}var rx=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Vm=e=>Math.atan2(Math.sin(e),Math.cos(e)),Km=1.9;function Ym({camera:e,canvas:t,FLY:n,moving:o,groundY:i,trunk:c,onChange:a,enabled:A}){let u={eye:.62,yawOff:null,pitch:.035},h=()=>{if(u.yawOff!==null)return u.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},f=null,s=[],l="free",m=null,d=new hA,x=new Le,p=new Y;function y(z){z.updateWorldMatrix(!0,!1);let N=z.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone(),H=N.attributes.position,G=-1/0,U=new Y,W=(P.max.x-P.min.x)*.2,V=(P.min.z+P.max.z)/2;if(H&&H.array)for(let re=0;re<H.count;re++)U.fromBufferAttribute(H,re),Math.abs(U.x)<W&&U.z>V&&U.y>G&&(G=U.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let K=z.matrixWorld.clone(),O=new Y(0,G,V+(P.max.z-V)*.15).applyMatrix4(K),X=new Y().setFromMatrixColumn(K,2);X.y=0,X.normalize(),f={mat:K,inv:K.clone().invert(),bb:P,seat:O,fwd:X}}function B(z,N=0){z.updateWorldMatrix(!0,!1);let P=z.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();N&&H.expandByScalar(-N),s.push({inv:z.matrixWorld.clone().invert(),bb:H})}let g=new Y,w=new Y,b=new ht,r=new di,v=new Y;function E(z,N,P,H,G){if(g.copy(P.origin).applyMatrix4(z),w.copy(P.direction).transformDirection(z),b.copy(N),H){let U=new Y().setFromMatrixColumn(G,0).length(),W=new Y().setFromMatrixColumn(G,1).length(),V=new Y().setFromMatrixColumn(G,2).length();b.min.x-=H/U,b.max.x+=H/U,b.min.y-=H/W,b.max.y+=H/W,b.min.z-=H/V,b.max.z+=H/V}return r.set(g,w),r.intersectBox(b,v)?v.applyMatrix4(z.clone().invert()).distanceTo(P.origin):1/0}function I(z,N,P){if(!f||!A())return!1;let H=t.getBoundingClientRect();x.set((z-H.left)/H.width*2-1,-((N-H.top)/H.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(x,e);let G=d.ray,U=f.seat.distanceTo(G.origin),W=H.height/2/Math.tan(e.fov*Math.PI/360),V=Math.max(.05,(P?14:4)*U/W),K=E(f.inv,f.bb,G,V,f.mat);if(!Number.isFinite(K))return!1;for(let O of s)if(E(O.inv,O.bb,G,0,null)<K-.3)return!1;if(c()){let O=c(),X=G.origin.x-O.x,re=G.origin.z-O.z,ee=G.direction.x,ce=G.direction.z,oe=ee*ee+ce*ce,$=2*(X*ee+re*ce),Z=X*X+re*re-.6*.6,pe=$*$-4*oe*Z;if(oe>1e-9&&pe>0){let ue=(-$-Math.sqrt(pe))/(2*oe);if(ue>0&&ue<K-.3&&G.origin.y+G.direction.y*ue<O.top)return!1}}return!0}function C(){return{pos:f.seat.clone().add(p.set(0,u.eye,0)),yaw:Vm(Math.atan2(-f.fwd.x,-f.fwd.z)+h()),pitch:u.pitch}}function Q(){let z=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),N=f.seat.clone().applyMatrix4(f.inv),P=z.clone().transformDirection(f.inv),H=new Y;f.mat.decompose(new Y,new Xt,H);let G=1/0;for(let V of["x","z"])Math.abs(P[V])>1e-6&&(G=Math.min(G,((P[V]>0?f.bb.max[V]+Km/H[V]:f.bb.min[V]-Km/H[V])-N[V])/P[V]));let U=N.addScaledVector(P,G).applyMatrix4(f.mat).addScaledVector(z,.35),W=c();if(W){let V=U.x-W.x,K=U.z-W.z,O=Math.hypot(V,K);if(O<W.r+.2){let X=(W.r+.2)/Math.max(O,.001);U.x=W.x+V*X,U.z=W.z+K*X}}return U.y=Math.max(1.2,i(U.x,U.z)+1.8),{pos:U,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function R(z,N,P){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:N,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function T(z){if(!f||l==="in"||l==="seated")return;let N=C(),P=e.position.distanceTo(N.pos);l="in",a(!0),R(N,z?0:Math.min(4.2,1.5+P/45),"seated"),z&&S(0)}function M(){l!=="seated"&&l!=="in"||(l="out",a(!1),R(Q(),1,"free"))}function S(z){if(l!=="free"){if((l==="seated"||l==="in")&&o()&&M(),n.vel.set(0,0,0),m){m.t+=z;let N=m.T>0?rx(m.t/m.T):1,P=m.from,H=m.to;e.position.lerpVectors(P.pos,H.pos,N),e.position.y+=m.lift*Math.sin(Math.PI*N),n.yaw=P.yaw+Vm(H.yaw-P.yaw)*N,n.pitch=P.pitch+(H.pitch-P.pitch)*N,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N>=1&&(l=m.next,m=null);return}l==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let k=null,_=0,L=0,F=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(k={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let N=k;if(k=null,!N||z.pointerId!==N.id)return;let P=z.pointerType!=="mouse",H=P?12:6;Math.hypot(z.clientX-N.x,z.clientY-N.y)>H||performance.now()-N.t>600||l==="free"&&I(z.clientX,z.clientY,P)&&T(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){F&&D(!1);return}let N=z.clientX,P=z.clientY,H=()=>{_=performance.now(),D(l==="free"&&I(N,P,!1))};clearTimeout(L),performance.now()-_>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(z){z!==F&&(F=z,document.body.classList.toggle("over-bench",z))}return{addBench:y,addOccluder:B,tick:S,sit:T,stand:M,holds:()=>l!=="free",release(){l!=="free"&&(l="free",m=null,a(!1))},get state(){return l},get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:i(f.seat.x,f.seat.z)}},LOOK:u}}function jm(e,t){let n=e.matrixWorld.clone().invert(),o=new nt,i=Bi(n),c=new So,a=new ht,A=new Y,u=new Y,h=[],f=new WeakMap;function s(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),A.setFromMatrixPosition(o);let y=A.z>t.z[1]?1:A.z<t.z[0]?-1:0;if(!y||A.y<.2||A.y>3.2)return 0;let B=t.z[y>0?1:0];if(Math.abs(A.z-B)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(u.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(u.z-B)*y<.1||(u.sub(A),u.z*y>=0)||(u.multiplyScalar((B-.4*y-A.z)/u.z).add(A),!(u.x>t.x[0]+.6&&u.x<t.x[1]-.6&&u.y>-.35&&u.y<3.3)))return 0;return y}function l(p){p?.visible&&(p.visible=!1,h.push(p))}function m(p,y){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let B=f.get(p);B||(p.updateWorldMatrix(!0,!1),B=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),f.set(p,B)),(y>0?B.max.z<t.z[1]-1.5:B.min.z>t.z[0]+1.5)&&l(p)}function d(p,y,B,g,w){let b=s(p);if(b){if(l(y),w){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(o);let r=t.z[b>0?1:0],v=(E,I)=>{!E.visible||!E.geometry.boundingBox||(a.copy(i.local(E,I)),b>0?a.min.z=Math.max(a.min.z,r-.45):a.max.z=Math.min(a.max.z,r+.45),(a.isEmpty()||!c.intersectsBox(a))&&i.omit(E))};for(let{mesh:E,drift:I}of w)v(E,I);for(let E of B)v(E.mesh,1.05);for(let E of g)for(let I of E.meshes)v(I,1.05);return}for(let r of B)m(r.mesh,b);for(let r of g)for(let v of r.meshes)m(v,b)}}function x(){for(i.end();h.length;)h.pop().visible=!0}return{covered:s,begin:d,end:x}}var ax="6.0.21",sx="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Jm(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var tp=typeof window>"u";function ix(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),i=n?parseInt(n[1],10):void 0,c=o?parseInt(o[1],10):void 0;return i!==void 0&&c!==void 0?i>=7&&c>i?c:i:i??c}var er=(()=>{if(tp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),i=t==="iPad"||t==="MacIntel"&&n>0,c=/android/i.test(e),a=ix(e,o||i);return{isIpad:i,isMobile:c||o||i,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Xm=34962;function cx(e,t,n){if(!n)return[t];let o="801621810",i="8016218135",c="80162181161",a=er?.isIpad?[["a7",c,12],["a8",i,15],["a8x",i,15],["a9",i,15],["a9x",i,15],["a10",i,15],["a10x",i,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",c,12],["a8",i,12],["a9",i,15],["a10",i,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(er?.iOSVersion!==void 0&&er.iOSVersion>=14)){let A=ux(e);if(A==="80162181255")a=a.filter(([,,u])=>u>=14);else{let u=a.filter(([,h])=>h===A);u.length&&(a=u)}}return a=Ax(a,er?.iOSVersion,!!er?.isIpad),a.map(([A])=>`apple ${A} gpu`)}var lx=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function fx(e,t){let n=lx.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Ax(e,t,n){if(!t)return e;let o=fx(t,n);return o?e.filter(([i])=>{if(i.startsWith("m"))return!0;let c=/^a(\d+)/.exec(i);return c?parseInt(c[1],10)>=o:!0}):e}function ux(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let i=e.createBuffer();e.bindBuffer(Xm,i),e.bufferData(Xm,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(i),a.join("")}function dx(e,t,n){return t==="apple gpu"?cx(e,t,n):[t]}function ei(e){"@babel/helpers - typeof";return ei=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ei(e)}function hx(e,t){if(ei(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ei(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function mx(e){var t=hx(e,"string");return ei(t)=="symbol"?t:t+""}function px(e,t,n){return(t=mx(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var $m=class extends Error{constructor(...e){super(...e),px(this,"name","OutdatedBenchmarksError")}};function gx(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Gl=[],Zm=[];function vx(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,i=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(i-1);)o--,i--;let c=0;for(;c<o&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(o-=c,i-=c,o===0)return i;let a,A=0,u,h,f=0,s=0;for(;f<o;)Zm[f]=e.charCodeAt(c+f),Gl[f]=++f;for(;s<i;)for(a=t.charCodeAt(c+s),u=s++,A=s,f=0;f<o;f++)h=a===Zm[f]?u:u+1,u=Gl[f],A=Gl[f]=u>A?h>A?A+1:h:h>u?u+1:h;return A}function xx(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function yx(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function wx(e){return e!=null}var op=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:i=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${ax}/dist/benchmarks`}={})=>{let a={},A=!1;if(tp)return{tier:0,type:"SSR"};let{isIpad:u=!!er?.isIpad,isMobile:h=!!er?.isMobile,screenSize:f=window.screen,loadBenchmarks:s=async r=>{let[v,...E]=await fetch(`${c}/${r}`).then(I=>I.json());if(parseInt(v.split(".")[0],10)<4)throw new $m("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:l}=n,m=r=>{let v=h?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of v)if(r.includes(E))return E};async function d(r){let v=m(r);if(!v)return;let E=`${h?"m":"d"}-${v}${u?"-ipad":""}.json`,I=a[E]=a[E]??s(E),C;try{C=await I}catch(P){if(P instanceof $m)throw P;A=!0;return}let Q=gx(r),R=C.filter(([,P])=>P===Q);R.length||(R=C.filter(([P])=>P.includes(r)));let T=R.length;if(T===0)return;let M=xx(r),[S,,,,k]=T>1?R.map(P=>[P,vx(M,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:R[0],_=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,D=f.width*F*f.height*F;for(let P of k){let[H,G]=P,U=H*G,W=Math.abs(D-U);W<_&&(_=W,L=P)}if(!L)return;let[,,z,N]=L;return[_,z,S,N]}let x=(r,v,E,I,C)=>({device:C,fps:I,gpu:E,isMobile:h,tier:r,type:v}),p,y="";if(l)l=Jm(l),p=[l];else{let r=o||yx(er?.isSafari12,i);if(!r)return x(0,"WEBGL_UNSUPPORTED");let v=er?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(l=v?r.getParameter(v.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!l)return x(1,"FALLBACK");y=l,l=Jm(l),p=dx(r,l,h)}if(!h&&l==="apple gpu")return x(ep(60,t),"BENCHMARK","apple m-series",60);let B=(await Promise.all(p.map(d))).filter(wx).sort(([r=Number.MAX_VALUE,v],[E=Number.MAX_VALUE,I])=>r===E?v-I:r-E);if(!B.length){let r=l.replace(/,/g,""),v=sx.find(E=>r.includes(E));return v?x(0,"BLOCKLISTED",v):A?x(1,"BENCHMARK_FETCH_FAILED",`${l} (${y})`):x(1,"FALLBACK",`${l} (${y})`)}let[,g,w,b]=B[0];return g===-1?x(0,"BLOCKLISTED",w,g,b):x(ep(g,h?e:t),"BENCHMARK",w,g,b)};function ep(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Ul=5e4,np=e=>e.isInterleavedBufferAttribute?e.data:e,Wl=e=>{let t=e.getWorldScale(new Y);return Math.max(t.x,t.y,t.z)||1};function rp(e,t){let n=new Set;for(let i of t){for(let c of Object.values(i.geometry.attributes))n.add(np(c));i.geometry.index&&n.add(i.geometry.index)}let o=[];return e.traverse(i=>{i.isMesh&&i.geometry&&Object.values(i.geometry.attributes).some(c=>n.has(np(c)))&&o.push(i)}),o}function ap(e,t,{workerUrl:n,ratio:o=.2,error:i=.03,far:c=null,farOnly:a=[],keep:A=new Set}){return new Promise((u,h)=>{let f;try{f=new Worker(n,{type:"module"})}catch(p){h(p);return}let s=[],l=performance.now(),m=0,d=(p,y,B,g)=>{let w=p.geometry,b=w.index,r=w.attributes.position;if(!b||!b.array||!r||w.groups.length)return;let v=r.count,E=new Float32Array(v*3);for(let C=0;C<v;C++)E[C*3]=r.getX(C),E[C*3+1]=r.getY(C),E[C*3+2]=r.getZ(C);let I=new Uint32Array(b.array);s.push({id:m,o:p,level:y,before:I.length/3,n:v}),f.postMessage({id:m++,index:I,positions:E,target:Math.max(3,Math.floor(I.length*B/3)*3),error:g/Wl(p),lock:y==="near"},[I.buffer,E.buffer])};for(let p of e)d(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||i),c&&d(p,"far",c.ratio,c.error);if(c)for(let p of a)d(p,"far",c.ratio,c.error);if(!s.length){f.terminate(),u([]);return}let x=new Map;f.onerror=p=>{f.terminate(),h(p.error||new Error(p.message))},f.onmessage=({data:{id:p,index:y}})=>{if(x.set(p,y),x.size<s.length)return;f.terminate();for(let w of t)w.geometry.dispose();let B=new Map;for(let w of s){let b=x.get(w.id),r=new Ge(w.n<=65536?new Uint16Array(b):b,1),v=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});w.level==="near"?(w.o.geometry.setIndex(r),v.near=r):v.far=r;let E=B.get(w.o)||B.set(w.o,[w.o.name,w.before,w.before,w.before]).get(w.o);E[w.level==="near"?2:3]=b.length/3}for(let w of t)A.has(w.geometry)||Qa(w,new Set);let g=[...B.values()];g.forEach(w=>w.push(Math.round(performance.now()-l))),u(g)}})}function sp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,i=new Float32Array(o*3);for(let c=0;c<o;c++)i[c*3]=n.getX(c),i[c*3+1]=n.getY(c),i[c*3+2]=n.getZ(c);return{o:t,positions:i,index:new Uint32Array(t.geometry.index.array),n:o,scale:Wl(t)}})}function ip(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:i=null}){return new Promise((c,a)=>{let A;try{A=new Worker(t,{type:"module"})}catch(l){a(l);return}let u=performance.now(),h=new Map,f=[];for(let l of e)if(l.before=l.index.length/3,f.push({j:l,ratio:n,error:o}),i)for(let m of i.errors)f.push({j:l,ratio:0,error:m,fine:!0});let s=f.length;if(!s){A.terminate(),c([]);return}A.onerror=l=>{A.terminate(),a(l.error||new Error(l.message))},A.onmessage=({data:{id:l,index:m}})=>{let{j:d,error:x,fine:p}=f[l],y=new Ge(d.n<=65536?new Uint16Array(m):m,1),B=h.get(d)||h.set(d,[d.o.name,d.before,0]).get(d),g=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(p?((B.fine||={})[x]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:y}),g.fine.sort((w,b)=>w.error-b.error))):(g.far=y,B[2]=m.length/3),--s===0){if(A.terminate(),i)for(let{o:b}of e){let{near:r,fine:v}=b.userData.lod;v&&Ex(b,i.moving.includes(b)?v.at(-1).index:r)}let w=[...h.values()];w.forEach(b=>b.push(Math.round(performance.now()-u))),c(w)}},f.forEach(({j:l,ratio:m,error:d},x)=>{let p=f[x+1]?.j!==l,y=p?l.index:l.index.slice(),B=p?l.positions:l.positions.slice();A.postMessage({id:x,index:y,positions:B,target:Math.max(3,Math.floor(l.before*m)*3),error:d/l.scale,lock:!1},[y.buffer,B.buffer]),p&&(l.index=l.positions=null)})})}function Ol(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,i=c=>{let a=new Float32Array(o*c.itemSize);for(let A=0,u=0;A<o;A++)for(let h=0;h<c.itemSize;h++)a[u++]=c.getComponent(A,h);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:i(n.attributes.position),scale:Wl(t),attributes:Object.keys(n.attributes).filter(c=>c!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(c)).map(c=>({name:c,size:n.attributes[c].itemSize,array:i(n.attributes[c])}))}})}function ql(e,t=3e3,n=()=>!1){let o=new Map,i=[];return e.traverse(c=>{c.isMesh&&o.set(c.geometry,(o.get(c.geometry)||0)+1)}),e.traverse(c=>{let a=c.geometry;!c.isMesh||!c.frustumCulled||/grass/.test(c.name)||c.isSkinnedMesh||c.isInstancedMesh||c.isBatchedMesh||a.isInstancedBufferGeometry||Array.isArray(c.material)||!a.index||(c.userData.lod?.near||a.index).count<t*3||a.groups.length||a.morphAttributes.position||a.drawRange.start||a.drawRange.count!==1/0||c.onBeforeRender!==Ia.prototype.onBeforeRender||o.get(a)>1||a.userData.dynamic||c.userData.dynamic||c.userData.lod?.fine||Object.values(a.attributes).some(A=>A.isInstancedBufferAttribute||A.usage===ui)||n(c)||i.push(c)}),i}function cp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((i,c)=>{if(!e.length){i([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(s){c(s);return}let A=[],u=performance.now(),h=0,f=()=>{let{o:s,index:l,positions:m,attributes:d,scale:x}=e[h];a.postMessage({mesh:{index:l,positions:m,attributes:d,scale:x,errors:n,keep:s.userData.keepThin??.5}})};a.onerror=s=>{a.terminate(),c(s.error||new Error(s.message))},a.onmessage=({data:s})=>{let l=e[h],m=l.o.userData.lod||={near:l.o.geometry.index,far:null,on:"near"},d=m.near.count,x=[l.o.name,l.index.length/3,d/3];s.forEach((p,y)=>{p.length>d/1.5||(d=p.length,x.push(d/3),(m.fine||=[]).push({error:n[y],index:new Ge(l.n<=65536?new Uint16Array(p):p,1)}))}),A.push(x),o(l),l.index=l.positions=l.attributes=null,++h<e.length?f():(a.terminate(),A.ms=Math.round(performance.now()-u),i(A))},f()})}function Ex(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function ia({at:e=80,back:t=65}){let n=[],o=new Y,i=new Y;function c(l){l.geometry.boundingSphere||l.geometry.computeBoundingSphere(),n.push(l)}let a=!1;function A(l){a=!1;for(let m of n){let d=m.userData.lod;if(!d||!d.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(i);let x=o.distanceTo(l.position)-m.geometry.boundingSphere.radius*Math.max(i.x,i.y,i.z);d.on==="near"&&x>e?(m.geometry.setIndex(d.far),d.on="far",a=!0):d.on==="far"&&x<t&&(m.geometry.setIndex(d.near),d.on="near",a=!0)}}function u(l){return A(l),a}function h(){for(let l of n){let m=l.userData.lod;m&&m.far&&m.on==="near"&&l.geometry.setIndex(m.far)}}function f(){for(let l of n){let m=l.userData.lod;if(m&&m.far&&m.on==="near"){let d=m.drawn||m.near;l.geometry.index!==d&&l.geometry.setIndex(d)}}}function s(l,m,d=1/3){for(let x of n){let p=x.userData.lod;if(!p.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(i);let y=o.distanceTo(l.position)-x.geometry.boundingSphere.radius*Math.max(i.x,i.y,i.z),B=p.on==="far"?p.far:p.near;for(let{error:g,index:w}of p.fine)w.count<B.count&&y>(p.drawn===w?.9:1)*g*m/d&&(B=w);p.drawn=B,x.geometry.index!==B&&x.geometry.setIndex(B)}}return{add:c,update:u,meshes:n,mirror:h,main:f,eye:s}}var nr=typeof WebAssembly=="object"&&d0.supported,ha=nr?d0:Ro;nr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Qn="v621",rn="v399",bp,bx=new Promise(e=>{bp=e}),dt=new URLSearchParams(location.search).has("dev");dt&&document.body.classList.add("dev");var Bp=Promise.resolve(xd).then(u1),Ze=new URLSearchParams(location.search),ga=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Rc.includes(Ze.get("treeprune"))?Ze.get("treeprune"):Qm};window.KNOBS=ut;ut.slim=EA;var Ye=(()=>{try{return new tA({powerPreference:ga?"high-performance":"default",antialias:Ze.has("aa"),preserveDrawingBuffer:Ze.has("capture")})}catch(e){throw $n("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:Ip,GLB_URL:Cp,GLB_ABS:Zl,GLB_BYTES:Ap,MEADOW_URL:Bx,MEADOW_ABS:Sp,MEADOW_SOURCE:uf,MEADOW_REST_URL:Ix,MEADOW_REST_ABS:Mp}=LA(Ze,dt,ga&&nr);window.WORLD_URL=Ip;pA(Ye,{size:ga?512:1024});var jc=qm({onReport:bd,onEnd:()=>{ln.readyAt||(ln.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),lc?1800:300)}}),Cx=performance.now(),Qp=(async()=>{let e=lc?await Bd(Zl,Qn,Ap):null;return Ci({url:Cp,abs:Zl,blob:e,size:Ap,cache:!Ip&&!dt&&!e?"background":!1},(t,n)=>oo({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),$n("The island could not load."),null));vh(Ye);Ye.shadowMap.enabled=!0;Ye.shadowMap.type=Mf;var tr=!ga&&!Ze.get("tier")&&!Ze.has("capture")?await op({glContext:Ye.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,df=!!(tr&&tr.type==="BENCHMARK"&&tr.tier<=1),Sx=df||!nr;nr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");tr&&console.info(`gpu: ${tr.gpu||"?"} rank ${tr.tier} (${tr.type})${tr.fps?" (~"+tr.fps+" fps in the table)":""}${df?" - the light tier":""}`);var Rp=!1,An=Am({renderer:Ye,q:Ze,touchFirst:ga,dev:dt,knobs:ut,mirrorTarget:()=>Rn&&Rn.getRenderTarget(),onDprChange:()=>{Rp&&cn.resize()},light:Sx,hooks:{samples:e=>{let t=cn.samples;return cn.setSamples(e),t},kuwHalf:e=>{let t=cn.kuwaharaHalf;return cn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Kc.value;return Kc.value=e,m0({near:e,far:wf.value,from:ii.value.x,to:ii.value.y,feet:Ef.value}),t}}}),Oe=An.memory,ln=An.TIER;window.TIER=ln;window.applyDpr=An.applyDpr;Object.assign(Ye.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ye.setDrawingBufferSize(innerWidth,innerHeight,An.fitDpr(An.dpr));addEventListener("resize",An.requestResize);Ye.toneMapping=_f;Ye.outputColorSpace=uo;document.getElementById("app").appendChild(Ye.domElement);var Xe=new Ca;Ze.has("noorder")||ah(Je,Ye,Xe);var ef=null,Ho=rh(),Mx=Yd(Xe,jo,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:rf?.from(e.position)?rf:null},()=>Gp,Ho,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>ef?.from(e.position)?ef:null);Xe.background=new At("#8b95ab");Xe.fog=new oA("#98a0b2",900,3400);var kp={value:null},Jc={value:new Y(.84,.242,.485).normalize()},hf={value:1},ma=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Qn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),c=(u,h)=>{let f=new Int16Array(t,h,u.count),s=new Float32Array(u.count);for(let l=0;l<u.count;l++)s[l]=f[l]/i.scale;return{N:u.N,x0:u.x0,z0:u.z0,cw:u.cw,ch:u.ch,h:s}},a=4+o,A=a+i.island.count*2;return{island:c(i.island,a),ground:c(i.ground,A),profile:i.profile}}).catch(e=>{throw $n("The island could not load."),e});ef=ch(ma.island);var ua={...ma.profile,originalGround:ma.ground},Bo=Hu?Uu(ma.island,.02,{trunk:oa.trunk_base_world}):null,Tp=ua.offsets[xe.nodes.house],qe={state:"idle",pending:!1,door:null,load:()=>{}},Yt={value:1};for(let e of Object.values(cc.views))for(let t of["eye","target"])e[t][1]+=Tp;var da=[],Xc={value:new Fn().load("./interior-warm.webp?v="+rn)};Oe&&(Xc.value.userData.halved=!0);da.push(Xc.value);Xc.value.colorSpace=uo;var $c=Ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Qx=!Oe&&(!$c||dt||Ze.has("capture")),or=g1({scene:Xe,build:rn,phone:Oe&&!(dt&&Ze.get("phonesky")==="0"),visibleSun:Jc,visibleSunOn:hf,billow:Qx,still:$c,halve:e=>{Oe?Ii(e,1024):dt&&Ze.get("sky")==="half"&&Ii(e,1024)}});da.push(or.panoTex);or.billowTex&&da.push(or.billowTex);kp.value=or.panoTex;window.SKY=or;var Dp=Um({canvas:Ye.domElement}),{camera:Ve,controls:mf,heroFov:zp,HORIZON:Rx,applyHorizon:_p,LOOKAT:pf,setCamMode:Lp,restoreHero:gf,restoreDefault:Fp}=Dp,vf=e=>(...t)=>(pa.release(),e(...t));window.LOOKAT=vf(pf);window.restoreHero=vf(gf);window.restoreDefault=vf(Fp);var{COLLIDE:po,groundY:Ao,registerBox:up,registerLine:kx,buildGroundGrid:Tx,collideCamera:Hp}=lm({camera:Ve,grid:ma.island}),xf=Dm({groundY:Ao});window.COLLIDE=po;window.groundY=Ao;var fn=fm({camera:Ve,controls:mf,groundY:Ao,locked:()=>qe.pending,canvas:Ye.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{pa.holds()||Hp(e)},fov0:zp(innerWidth/innerHeight),touchFirst:ga,onHeroKey:()=>{pa.release(),gf()}});Dp.bindFly(fn);var{FLY:un,MOVE:tf,fly:Np,walk:Pp}=fn;await new Promise(e=>setTimeout(e,0));var fs=N1({scene:Xe,camera:Ve,groundY:Ao,still:$c,lightTier:Oe});window.LIFE=fs;await new Promise(e=>setTimeout(e,0));var Vc=U1({scene:Xe,camera:Ve,groundY:Ao,obstacles:po,still:$c,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!ro?.busy&&jc.state==="done"});window.SONGBIRD=Vc;window.MOVE=tf;var pa=Ym({camera:Ve,canvas:Ye.domElement,FLY:un,groundY:Ao,trunk:()=>po.trunk,moving:()=>fn.KEYS.w||fn.KEYS.a||fn.KEYS.s||fn.KEYS.d||!!(tf.f||tf.r),enabled:()=>jc.state==="done"&&un.on&&!qe.pending,onChange:e=>document.body.classList.toggle("seated",e)});dt&&(window.OPENING=jc,window.SEAT=pa);var ca=[],ai=[],of=[],nf,Gp=[],rf=null,ls=ia({at:38,back:32}),af=ia({at:54,back:51}),Up=ia(Oe?{at:45,back:40}:{at:90,back:80}),Sn=Oe&&nr&&!Ze.has("fulldetail")?[]:null,ti=Oe&&nr&&!Ze.has("fulldetail"),la=!Oe&&nr&&!(dt&&Ze.get("mirrorlod")==="0")?[]:null,Dx=[.003,.01],sf=la?ia({at:1/0,back:-1/0}):null,yf=Oe&&!Ze.has("fullmeadow"),Mn=[],Rn=null,si=null,Wp=Ui(2.45,ua),{WIND:Io,Wind:hs,Grass:sn,Cloth:wt}=Om({islandTop:Wp,clothWorkerUrl:new URL("./cloth-worker.js?v="+Qn,import.meta.url).href,syncCloth:Ze.has("syncCloth"),field:Oe?[96,48]:[160,80]}),Op=Mm({wind:()=>hs,collide:po,treeDrop:ua.offsets[xe.nodes.tree],names:xe.substrings,build:rn});await Op.ready();var{Tree:Qt,TREE_VOLUME:Fc,CROWN:fa,LEAF_CUTOUT:Vl,LEAF_SHAPE_DECL:Kl,BARK_DECL:zx,BARK_SHAPE:_x,BARK_GIRTH:Lx,LEAF_SHAPE:dp,bleedLeafAtlas:hp,judgeTwigs:Fx}=Op,Hx=fetch("./tree-prune.bin?v="+rn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?Rm(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),mp={value:new At(.269,.1863,.1262)},ds=null,nn=hh(Oe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),wf={value:Oe?.06:.25},ii={value:new Le(Oe?6:5,Oe?60:38)},Kc={value:Oe?.3:1},qp={value:Oe?2.04:1e3},Ef={value:Oe?.46:0};m0({near:Kc.value,far:wf.value,from:ii.value.x,to:ii.value.y,feet:Ef.value});var Wc=Oe?mh({near:.6,far:.3,from:40,to:90}):null,Rr=Oe?ia({at:80,back:65}):null,Vp=Oe?ia({at:1/0,back:-1/0}):null,oi=null;window.CROWN=fa;var kr={level:{value:.02}};Hd(Bp,kr.level);var Hc=new ht,zt=Jc,_t={map:{value:null},matrix:{value:new nt},size:{value:new Le(2048,2048)},on:{value:0},lite:{value:Oe&&!Ze.has("fulldetail")&&!(dt&&Ze.get("shlite")==="0")?1:0}},Kp={value:0},Yc={value:1},bf={value:Oe?.35:.25},ci={c:{value:new Y},h:{value:new Y(1,1,1)}},Bf=Bh(Ye,ci,{pairs:Oe?7:10,reach:Oe?4.2:5.4,thick:Oe,sync:Ze.has("capture")});Ze.get("sward")==="0"&&(Pt.on=!1);dt&&(window.SWARD_AT=Bf);var an={c:{value:new pt(0,0,1,0)},half:{value:new Le(0,0)},hc:{value:new pt(0,0,1,0)},hh:{value:new Le(0,0)}};function Nx(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],i=e.x+1.75,c=e.z+4.387,a=i*n[0]+c*n[1],A=i*o[0]+c*o[1],u=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/u)),f=(g,w,b)=>{let r=Math.min(1,Math.max(0,(b-g)/(w-g)));return r*r*(3-2*r)},s=a/6.87,l=A/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),d=-.16*(1-s*s)*f(.45,1,h)+.045*Math.sin(s*5.1+1.3)*f(.4,.62,h),x=.055*h*(.6+.4*Math.sin(s*2.3+.7))*m(l),p=.04*h*(.6+.4*Math.sin(l*2.9+2.1))*m(s),y=o[0]*x+n[0]*p+.018*Math.sin(e.y*1.7+a*.9)*h,B=o[1]*x+n[1]*p+.018*Math.sin(e.y*1.3+A*1.1)*h;return new Y(y,d,B)}var Px={value:Br.points.slice(0,-1).map((e,t)=>new pt(...e,...Br.points[t+1]))},Gx=`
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
  const float ISLAND_TOP = ${Wp.toFixed(2)};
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
`,pp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Ux=`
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
  #endif`,Wx="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Qr(e,t,n=!1,o=[1,1,1],i=!1,c=!1,a=!1,A=null){let[u,h,f]=o.map(s=>s.toFixed(4));t==="tree"&&A&&(e.defines=Object.assign(e.defines||{},{[A.__define]:""})),e.onBeforeCompile=s=>{if((t==="blade"||t==="tree")&&(s.uniforms.uGardenBrush=lo()),s.uniforms.uWt=Io.t,t==="blade"&&(s.uniforms.uWindMean=Io.spd,s.uniforms.uGustDir=Io.gust,s.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+s.vertexShader),t==="tree"&&A)for(let[l,m]of Object.entries(A))l!=="__define"&&(s.uniforms[l]=m);s.uniforms.uMirror=Kp,s.uniforms.uLod=Yc,s.uniforms.uLodFar=wf,s.uniforms.uLodNear=Kc,s.uniforms.uLodFeet=Ef,s.uniforms.uLodRamp=ii,s.uniforms.uWidenMax=qp,s.uniforms.uMirrorKeep=bf,s.uniforms.uMirrorScale=bA,s.uniforms.uStepC=an.c,s.uniforms.uStepHalf=an.half,s.uniforms.uHouseC=an.hc,s.uniforms.uHouseHalf=an.hh,Bo&&(t==="blade"||t==="petal")&&(Object.assign(s.uniforms,Bo.uniforms),s.vertexShader=_s+Zr+s.vertexShader,s.fragmentShader=_s+Zr+s.fragmentShader),t==="tree"&&(s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(s.vertexShader=du+s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(s.vertexShader=W1+s.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(s.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+s.vertexShader),t==="petal"&&n&&(s.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+s.vertexShader),t==="petal"&&c&&(s.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+s.fragmentShader.replace("#include <map_fragment>",""),s.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+s.vertexShader,s.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+s.vertexShader),t==="blade"&&i&&(s.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+s.vertexShader),t==="blade"&&c&&a?(s.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+s.vertexShader,s.uniforms.uRootC=ci.c,s.uniforms.uRootH=ci.h,s.vertexShader=s.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),s.vertexShader=Eh+s.vertexShader,s.uniforms.uSward=Pt.uniform):t==="blade"&&c&&(s.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+s.vertexShader),s.uniforms.uGrassLean=sn.uLean,s.uniforms.uGrassFlut=sn.uFlut,s.uniforms.uGrassTex=sn.uTex,s.uniforms.uGrassMin=sn.uMin,s.uniforms.uGrassSize=sn.uSize,s.uniforms.uTrunk=Qt.uTrunk,s.uniforms.uBranch=Qt.uBranch,s.uniforms.uTreeBase=Qt.uBase,s.uniforms.uTreeH=Qt.uHeight,s.uniforms.uFlutter=Qt.uFlutter,s.uniforms.uTreeC=Qt.uCentre,s.uniforms.uTreeW=Qt.uWidth,s.uniforms.uLeafScale=nn.uniforms.uLeafScale,s.uniforms.uShMatrix=_t.matrix,s.uniforms.uShMap=_t.map,s.uniforms.uShSize=_t.size,s.uniforms.uShOn=_t.on,s.uniforms.uShLite=_t.lite,(t==="blade"||t==="petal")&&(Object.assign(s.uniforms,xf.uniforms),s.vertexShader=`#define HAS_PART
`+zm()+s.vertexShader),t==="blade"&&(s.uniforms.uBladeSun=zt,s.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+pp+s.vertexShader,s.fragmentShader=pp+`uniform vec3 uBladeSun;
`+s.fragmentShader),t!=="tree"&&(s.uniforms.uRearEntry=Px,s.uniforms.uRearEntryBounds={value:new pt(Math.min(...Br.points.map(l=>l[0]))-.6,Math.min(...Br.points.map(l=>l[1]))-.6,Math.max(...Br.points.map(l=>l[0]))+.6,Math.max(...Br.points.map(l=>l[1]))+.6)},s.vertexShader=`uniform vec4 uRearEntry[8];
`+s.vertexShader,s.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+s.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${t==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${t==="petal"&&Bo?`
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
        #include <alphatest_fragment>`),s.fragmentShader=zo+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Ux}
         ${Wx}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),s.vertexShader=Gx+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${u}, ${h}, ${f}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${u}, ${h}, ${f});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${u},${h},${f});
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
                 vec2 dsp = dspW / vec2(${u}, ${f});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${h0[0].toFixed(1)}, ${h0[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${u};
                 transformed.z += fromRoot.y / ${f};
                 #ifdef ROOT_REL
                 ${bh}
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
                 vec2 dsp = dspW / vec2(${u}, ${f});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Ox(e,t,n){let o=e.geometry,i=o.attributes._height,c=o.attributes.position;if(i&&!o.userData.bladeRestBaked){let A=e.matrixWorld.elements,u=c.count,h=[];for(let x=0;x<8;x++){let p=t[x],y=t[x+1];h.push(p&&y?[p[0],p[1],y[0],y[1]]:[0,0,0,0])}let f=(x,p,y)=>{let B=Math.min(Math.max((y-x)/(p-x),0),1);return B*B*(3-2*B)},s=1/n.y,l=performance.now(),m=c.array,d=i.array;for(let x=0;x<u;x++){let p=m[x*3],y=m[x*3+1],B=m[x*3+2],g=A[0]*p+A[4]*y+A[8]*B+A[12],w=A[2]*p+A[6]*y+A[10]*B+A[14],b=Math.min(Math.max(d[x],0),1),r=1e3;for(let[k,_,L,F]of h){let D=L-k,z=F-_,N=Math.min(Math.max(((g-k)*D+(w-_)*z)/Math.max(D*D+z*z,1e-5),0),1),P=g-(k+N*D),H=w-(_+N*z);r=Math.min(r,Math.hypot(P,H))}let v=1-f(.3,1.05,r),E=b*.72*.78*v;b*=1-.78*v;let I=g+1.75014,C=w+4.38657,Q=I*.6436-C*.7654,R=-I*.7654-C*.6436,T=Math.max(Math.abs(Q)-6.45,0),M=Math.max(Math.abs(R)-4.26,0),S=1-f(.25,2.4,Math.hypot(T,M));E+=b*.72*.43*S,b*=1-.43*S,m[x*3+1]=y-E*s,d[x]=b}c.needsUpdate=!0,i.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${u} verts in ${(performance.now()-l).toFixed(0)} ms`)}for(let A of["normal","uv","_flower_flex"])o.attributes[A]&&o.deleteAttribute(A);let a=o.attributes.color;if(a&&a.array instanceof Float32Array){let A=new Uint8Array(a.count*a.itemSize);for(let u=0;u<A.length;u++)A[u]=Math.round(Math.min(Math.max(a.array[u],0),1)*255);o.setAttribute("color",new Ge(A,a.itemSize,!0))}}function qx(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,i=o.attributes.position,c=n.array,a=new Y,A=t.map(h=>{let f=new st;for(let[l,m]of Object.entries(o.attributes))f.setAttribute(l,m);f.setIndex(new Ge(c.subarray(h.start,h.start+h.count),1));let s=new ht;if(o.userData.meadowRepack&&h.min&&h.max)s.min.set(...h.min).divide(e.scale),s.max.set(...h.max).divide(e.scale);else for(let l=h.start;l<h.start+h.count;l++)s.expandByPoint(a.fromBufferAttribute(i,c[l]));return f.boundingBox=s,f.boundingSphere=s.getBoundingSphere(new $t),f.userData=o.userData,f});e.geometry=A[0],o.setIndex(null);for(let h of Object.keys(o.attributes))o.deleteAttribute(h);let u=[e];for(let h=1;h<A.length;h++){let f=new Ce(A[h],e.material);f.name=e.name+"_c"+h,f.userData=e.userData,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,e.parent.add(f),f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),ca.push(f),u.push(f)}return console.info(`blades: split into ${A.length} frustum-culled chunks`),u}async function gp(e){let t=performance.now(),n=await wd(e,Vo);return dt&&(Ke.bake=Ke.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var li=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));ha.useWorkers?.(li);var cf=1,Vx=()=>{cf++===0&&ha.useWorkers?.(li);let e=!0;return()=>{e&&--cf===0&&ha.useWorkers?.(0),e=!1}},Yp=new MessageChannel,jp=[];Yp.port1.onmessage=()=>jp.shift()();var on=()=>new Promise(e=>{jp.push(e),Yp.port2.postMessage(0)}),lf=0,Vo=async e=>{performance.now()-lf<4||(e&&oo(e),await on(),lf=performance.now())},Ke={t0:Cx};if(dt){let e=(t,n,o)=>{let i=t[n];i&&(t[n]=function(...c){let a=performance.now();Ke[o+"First"]||(Ke[o+"First"]=a),Ke[o+"N"]=(Ke[o+"N"]||0)+1;let A=i.apply(this,c);return A&&A.then?A.then(u=>(Ke[o+"Last"]=performance.now(),u)):A})};e(ha,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var As=new Ei().setMeshoptDecoder(ha),Aa=/island_world_phone/.test(Cp)?new aa().setWorkerLimit(li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ye):null;Aa&&(As.setKTX2Loader(Aa),Aa.init());var io=Ze.get("fish")!=="0"?uu({scene:Xe,time:Io.t,light:e=>en(e,zt,_t,Yt)}):null,ff=[],Yl=[],ro=null,Oc=await Qp;Qp=null;oo({type:"stage",stage:"decoding"});Ke.fetched=performance.now();var Kx=dt&&Ze.has("meadowrest")&&!uf&&!yf,Jp=()=>Promise.all([Ci({url:Bx,abs:Sp,cache:"background"},()=>{}),Kx?Ci({url:Ix,abs:Mp,cache:"background"},()=>{}):null]);async function vp([e,t],n){Ke.meadowFetched=performance.now();let o={rest:t,twins:t?0:yf?bl:65536,workerUrl:new URL("./meadow-worker.js?v="+Qn,import.meta.url).href,workers:n},i=uf?As:new Ei().register(c=>o.plugin=new Ic(c,o));try{let c=await i.parseAsync(e,"./");return o.plugin&&(Ke.meadowDecode=Math.round(o.plugin.ms)),Ke.meadowParsed=performance.now(),c}finally{o.rest=null}}var Nc,us=Oc&&Jp();us&&us.catch(()=>{});Oc&&As.parse(Oc,"./",async e=>{Oc=null,Ke.parsed=performance.now(),!uf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ze.has("interior")&&!navigator.connection?.saveData&&(Nc=us.then(r=>vp(r,1)),Nc.catch(()=>{}),us=null),await bx,oo({type:"stage",stage:"building",frac:0}),await on();let t=e.scene;e=null,O1(t,Je,ua);let n=t.getObjectByName(xe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,i=new Map;{let r=[];t.traverse(v=>{v.isMesh&&v.userData.lodOf!==void 0&&r.push(v)});for(let v of r){let E=i.get(v.userData.lodOf)||{};E[v.userData.lodLevel]=v.geometry.index,i.set(v.userData.lodOf,E),v.removeFromParent()}r.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let c=r=>{let v=r;for(;v.parent;)v=v.parent;return v},a=async r=>{if(!r.isMesh)return;let v=r.geometry.userData&&r.geometry.userData.quant;if(v&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let U=performance.now();for(let[K,O]of Object.entries(v)){let X=performance.now(),re=K==="POSITION"?"position":K==="TEXCOORD_0"?"uv":K.startsWith("TEXCOORD_")?"uv"+K.slice(9):K.toLowerCase(),ee=r.geometry.attributes[re];if(!ee)continue;let ce=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ce instanceof Int16Array))continue;if(xm.has(K)){r.geometry.setAttribute(re+"q",ee),r.geometry.deleteAttribute(re),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[re]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,$=ee.count,Z=new Float32Array($*oe),pe=ee.isInterleavedBufferAttribute?ee.data.stride:oe,ue=ee.isInterleavedBufferAttribute?ee.offset:0,le=O.c,me=O.h.map(he=>he/32767);for(let he=0;he<$;he+=16384){he&&await Vo();let ze=Math.min($,he+16384);for(let Fe=he,Te=ue+he*pe;Fe<ze;Fe++,Te+=pe)for(let ie=0;ie<oe;ie++){let ge=ce[Te+ie];Z[Fe*oe+ie]=le[ie]+me[ie]*(ge<-32767?-32767:ge)}}r.geometry.setAttribute(re,new Ge(Z,oe)),dt&&(Ke.dequantDetail=Ke.dequantDetail||[]).push([r.name,K,+(performance.now()-X).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let W=r.material?.name;if(W===xe.materials.houseRoofBoards&&wu(r.geometry.attributes.position),W===xe.materials.houseRoofBoards&&(fd(r.geometry),ld(r.geometry)),(W===xe.materials.houseRoofBoards||W===xe.materials.houseRoofEdgeTrim||W?.startsWith(xe.prefixes.housePlaster))&&cd(r.geometry.attributes.position),W?.startsWith(xe.prefixes.housePlaster)){let K=vd(r.geometry);dt&&K&&(Ke.posts=K),gd(r.geometry,Ge)}let V=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),dt&&(Ke.dequant=Ke.dequant||[]).push([r.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-V)])}if(r.geometry.attributes._tree_id&&await ym(r.geometry,c(r),Vo),r.name.startsWith(xe.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(xe.substrings.clothes)){let U=r.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let W=new Float32Array(U.count*3);for(let V=0;V<U.count;V++)for(let K=0;K<3;K++)W[V*3+K]=U.getComponent(V,K);r.geometry.setAttribute("normal",new Ge(W,3))}}if(r.name.includes(xe.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let U=r.matrixWorld.elements,W=r.scale;r.geometry=pu(W,Oe,(V,K)=>Ao(U[0]*V/W.x+U[8]*K/W.z+U[12],U[2]*V/W.x+U[10]*K/W.z+U[14])-U[13])}r.name.includes(xe.substrings.clothes)&&Vd(r,Ao),r.material?.name===xe.materials.pier&&(r.geometry.dispose(),r.geometry=Od(Oe)),r.material?.name===xe.materials.boat&&(r.geometry.dispose(),r.geometry=Ld(Oe));let E=r.material,I=E&&(E.emissiveMap||E.map)||null;I&&(I.colorSpace=uo,r.userData.uniformPlaster=!!E?.name?.startsWith(xe.prefixes.housePlaster),E?.name?.startsWith(xe.prefixes.housePart)&&(I.anisotropy=Math.min(8,Ye.capabilities.getMaxAnisotropy()))),eo.has("warp")&&E?.name?.startsWith(xe.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Hc.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let C=!!r.geometry.attributes.color,Q=!!E?.name?.includes(xe.substrings.bark),R=!!E?.name?.includes(xe.substrings.leaf),T=!!E?.name?.endsWith(xe.substrings.oil)&&(Q||R);T&&R&&!eo.has("tree")&&(I=q1());let M=R,S=!M&&E&&E.name&&E.name.includes(xe.substrings.petal);if(r.name===xe.nodes.water){si=vm({renderer:Ye,camera:Ve,scene:Xe,memoryTier:Oe,time:Io.t,shadow:_t,boatWaterline:Bp,sun:zt,dev:dt&&Ze.get("wdev")?Ze.get("wdev").split(","):[],ground:Bo,mirror:{MIRROR:Kp,MIRROR_KEEP:bf,LOD:Yc,knobs:ut,applyBladeLod:g0,skip:Mn,leaf:nn,holdFrame:()=>(Af&1)===1,lods:Rr||sf}}),Rn=si.mesh,fs.setRipples(si.ripples),r.visible=!1;return}let k=new ft({map:I,vertexColors:M||Q?C:C&&!I,side:lt,fog:!0});k.name=E?.name||"",E?.name===xe.materials.pier&&qd(k,kr.level),E?.name===xe.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),E?.userData.tint&&k.color.setRGB(...E.userData.tint),E?.name===xe.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let _=E?.name===xe.materials.housePaintRetint||E?.name===xe.materials.houseRearDoor;if((_||E?.name?.startsWith(xe.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Su(r.geometry.boundingBox,_)),E?.name===xe.materials.houseRearDoor){let U=r.geometry.attributes.uv;for(let W=0;W<U.count;W++)U.setX(W,1-U.getX(W));U.needsUpdate=!0}if(_&&Du(k,Hn[E.name===xe.materials.houseRearDoor?1:0]),(E?.name===xe.materials.boat||E?.name===xe.materials.rope)&&Pd(k,r,E.name===xe.materials.rope),!I&&!C&&E&&k.color.copy(E.emissive&&E.emissive.getHex()?E.emissive:E.color),(S||M)&&(r.renderOrder=1),M&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),M&&(k.alphaTest=.5,k.transparent=!1,C||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),E?.name?.startsWith(xe.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let U=f1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0),k.onBeforeCompile=W=>{W.uniforms.uWindowSky=kp,W.uniforms.uSkyShift=or.shift,W.uniforms.uSkyNear=or.near,W.uniforms.uVisibleSun=Jc,W.uniforms.uVisibleSunOn=hf;let V=cc.materials[E.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Le(V.reflection,V.blur)},W.uniforms.uRoomPaint=Xc,W.uniforms.uDrape={value:U},W.uniforms.uRoomSettings={value:new Le(V.interior||0,V.roomVariation||0)},W.uniforms.uBlindOpening={value:V.blindOpening||0},W.uniforms.uFrontDaylight={value:V.frontDaylight||0},W.uniforms.uRoomSun=zt,W.uniforms.uFrontGlazing={value:V.frontGlazing||0},W.uniforms.uSideCurtains={value:V.sideCurtains||0},W.uniforms.uGlazingLift={value:V.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Li+C0+S0+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${eo.has("house")?`{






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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&sd(k,Je,ol,zt,_t,zo,Yt);let L=!!E?.name?.startsWith(xe.prefixes.houseChimney),F=!!E?.name?.startsWith(xe.prefixes.houseFlashing);(L||F)&&_u(k,Je,zt,_t,zo,Yt,F);let D=r.name.includes(xe.substrings.bench);D&&vu(k,zt,_t,zo,Yt);let z=!!E?.name?.startsWith(xe.prefixes.houseGarden);if(z&&Ji(k,zt,_t,zo,Yt,null,E.name===xe.materials.doorStep),E?.name?.startsWith(xe.materials.houseSillFlowers)&&(r.visible=!1),r.material=k,r.userData.basic=k,r.userData.oilTree=T,r.userData.keepPainted=z||D||L||F||r.userData.uniformPlaster||C&&!I||S||!T&&(Q||R),ca.push(r),Ou(r.name,E?.name)){if(r.castShadow=!(Oe&&(Q||r.name.includes(xe.substrings.clothes))),r.receiveShadow=!0,Oe&&(Q||r.name.includes(xe.substrings.clothes))&&Mn.push(r),Oe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),Oe&&r.name.includes(xe.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(xe.substrings.house)?(up(r,po.pad,"house"),pa.addOccluder(r)):r.name.includes(xe.substrings.bench)&&up(r,1.9),r.name.includes(xe.substrings.bench)){let U=new Y(1,0,0).transformDirection(r.matrixWorld),W=new Y(0,0,1).transformDirection(r.matrixWorld),V=r.geometry.boundingBox.getCenter(new Y).applyMatrix4(r.matrixWorld),K=r.geometry.attributes.position,O=new Y,X=-1e9;for(let ee=0;ee<K.count;ee++)X=Math.max(X,O.fromBufferAttribute(K,ee).applyMatrix4(r.matrixWorld).y);let re=new Map;for(let ee=0;ee<K.count;ee++){if(O.fromBufferAttribute(K,ee).applyMatrix4(r.matrixWorld),O.y<X-.12)continue;let ce=O.clone().sub(V).dot(U),oe=Math.round(ce/.05),$=re.get(oe);(!$||O.y>$.y)&&re.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(V).dot(W)})}Vc.setPerch({c:V,along:U,front:W,bins:[...re.values()].sort((ee,ce)=>ee.a-ce.a)})}else r.name.includes(xe.substrings.clothes)&&kx(r,1.8);r.name.includes(xe.substrings.bench)&&pa.addBench(r)}else r.receiveShadow=!0;if(T&&R&&(r.receiveShadow=!0),r.name===xe.nodes.meadow||r.parent?.name===xe.nodes.meadow){let fe=function(de,Be){let Re=1/0,je=1/0,Pe=1/0,et=-1/0,tt=-1/0,ct=-1/0;for(let ot=de*3;ot<Be*3;ot+=3){let rt=Ie[ot],jt=Ie[ot+1],Rt=Ie[ot+2];Re=Math.min(Re,rt),je=Math.min(je,jt),Pe=Math.min(Pe,Rt),et=Math.max(et,rt),tt=Math.max(tt,jt),ct=Math.max(ct,Rt)}return{min:[Re,je,Pe],max:[et,tt,ct]}},U=c(r).getObjectByName(xe.nodes.meadowTable),W=U&&(U.geometry||U.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let V=r.geometry,K=V.userData||{};oo({type:"stage",stage:"expanding"});let O=K.patterns||[],X={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},re=!!V.attributes.color,ee=X.root.count,ce=V.attributes.position.count,oe=performance.now();U.updateWorldMatrix(!0,!1);let $=(U.geometry?U:U.children[0]).matrixWorld,Z=new Y,pe=O.map(de=>de.length/3),ue=O.map(de=>de.join()===p0?wA:de),le=Ku(V,r.scale,o,Bo,io?.footprint),me=yf,{fileStart:he,bph:ze,capacity:Fe}=await Ph(X.cnt,X.ph,me,Vo),Te=new Int16Array(Fe*4),ie=re?null:new Uint8Array(Fe*3),ge=new Uint16Array(Fe),ae=0,ne=new Uint32Array(ee+1),Ie=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await Vo({type:"stage",stage:"expanding",frac:.6*de/ee});let Be=Math.round(X.root.getX(de)*32767),Re=Math.round(X.root.getY(de)*32767),je=Math.round(X.root.getZ(de)*32767);Z.set(Be,Re,je).divideScalar(32767).applyMatrix4($),Ie[de*3]=Z.x,Ie[de*3+1]=Z.y,Ie[de*3+2]=Z.z;let Pe=he[de+1]-he[de],et=ze[de];if(ne[de]=ae,ze[de]=et===65535?0:et,me&&ze[de]>=bl)continue;let tt=le(Z.x,Z.y,Z.z,he[de],Pe,ze[de]/65535),ct=tt?Pe:me?0:Pe&1;if(!ct)continue;let ot=tt?Vu(Z.x,Z.y,Z.z,o,Ao,V.attributes.position,he[de],r.scale):0,rt=Re+Math.round(ot*(32767/$.elements[5])),jt=yh(tt,Pe===8&&O[X.pat.getX(de)]?.join()===p0);for(let Rt=0;Rt<ct;Rt++){let Ht=(ae+Rt)*4;Te[Ht]=Be,Te[Ht+1]=rt,Te[Ht+2]=je,Te[Ht+3]=jt,ge[ae+Rt]=et}if(ie){let Rt=Math.round(X.col.getX(de)*255),Ht=Math.round(X.col.getY(de)*255),rr=Math.round(X.col.getZ(de)*255);for(let Ko=0;Ko<ct;Ko++)ie[(ae+Ko)*3]=Rt,ie[(ae+Ko)*3+1]=Ht,ie[(ae+Ko)*3+2]=rr}ae+=ct}ne[ee]=ae,he[ee]!==ce&&console.warn("meadow repack: vertex count mismatch",he[ee],ce);let Me=de=>ne[de+1]>ne[de]&&Te[ne[de]*4+3]!==0;{let de=new Y,Be=new Xt,Re=new Y;$.decompose(de,Be,Re),Math.abs(Be.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),ci.c.value.copy(de),ci.h.value.copy(Re)}V.attributes._height&&!V.attributes._height4&&(V.setAttribute("_height4",V.attributes._height),V.deleteAttribute("_height"));let Se={},Ne=de=>{let Be=de.isInterleavedBufferAttribute?de.data.array:de.array,Re=de.itemSize,je=de.isInterleavedBufferAttribute?de.data.stride:Re,Pe=de.isInterleavedBufferAttribute?de.offset:0,et=new Be.constructor(ae*Re);for(let tt=0;tt<ee;tt++){let ct=ne[tt+1]-ne[tt];if(!ct)continue;let ot=ne[tt]*Re,rt=he[tt]*je+Pe;for(let jt=0;jt<ct;jt++,ot+=Re,rt+=je)for(let Rt=0;Rt<Re;Rt++)et[ot+Rt]=Be[rt+Rt]}return new Ge(et,Re,de.normalized)},te=await Gh(V.attributes,ne,he,Vo,!me);if(te)Se.position=te.position;else for(let[de,Be]of Object.entries(V.attributes))Se[de]=ae<ce?Ne(Be):Be;me&&await Vo(),Se._root3q=new Ge(Te.subarray(0,ae*4),4,!0),Se._phase=new Ge(ge.subarray(0,ae),1,!0),ie&&(Se.color=new Ge(ie.subarray(0,ae*3),3,!0));let ye=(de,Be,Re)=>de.isInterleavedBufferAttribute?new Ln(de.data,de.itemSize,de.offset+Be*de.data.stride,de.normalized):new Ge(de.array.subarray(Be*de.itemSize,Re*de.itemSize),de.itemSize,de.normalized),Ae=W.userData||{},ke=Kd(Se,ne,r.scale,$,qp.value,ut),q=Ae.bladeChunks&&Ae.bladeChunks.length?Ae.bladeChunks:[{bladeStart:0,bladeCount:ee}],be=[];for(let de=0;de<q.length;de++){let Be=q[de],Re=Be.bladeStart+Be.bladeCount,{min:je,max:Pe}=fe(Be.bladeStart,Re),et=Be.max?[0,1,2].map(rt=>Math.max(Be.max[rt]-Pe[rt],je[rt]-Be.min[rt],0)):[1,1,1],tt=Math.ceil(Be.bladeCount/4),ct=me?ne:he,ot=Be.bladeStart;for(;ot<Re;){let rt=ot,jt=0;for(;rt<Re&&rt-ot<tt;){let gt=ct[rt+1]-ct[rt];if(jt+gt>65535)break;jt+=gt,rt++}rt===ot&&(rt=ot+1);let Rt=1048576,Ht=ke(ot,rt),{tileOf:rr}=Ht,Ko=new Float64Array(rt-ot),kn=0,va=0,ms=0;for(let gt=ot;gt<rt;gt++)Me(gt)&&(Ko[kn++]=(rr[gt-ot]*65536+ze[gt])*Rt+(gt-ot),va+=pe[X.pat.getX(gt)]||0,ms+=ue[X.pat.getX(gt)]?.length||0);Ko.subarray(0,kn).sort();let dn=new Uint16Array(va*3+ms),Tn=new Float32Array(kn),ar=new Uint32Array(kn),ps=new Uint32Array(kn),xa=va*3,ya=ne[ot],Zc=ne[rt],gs=0,vs=0,hn=xa;Ht.first=new Uint32Array(Ht.groups[0].length+1).fill(kn),delete Ht.tileOf;for(let gt=0;gt<kn;gt++){let Tr=ot+Ko[gt]%Rt,e0=ze[Tr];for(;vs<=rr[Tr-ot];)Ht.first[vs++]=gt;let fi=O[X.pat.getX(Tr)],j=ne[Tr]-ya;for(let se=0;se<fi.length;se++)dn[gs++]=j+fi[se];Tn[gt]=Math.fround(e0/65535),ar[gt]=gs;let J=ue[X.pat.getX(Tr)];for(let se=0;se<J.length;se++)dn[hn++]=j+J[se];ps[gt]=hn}let{min:xs,max:wa}=fe(ot,rt);for(let gt=0;gt<3;gt++)xs[gt]-=et[gt],wa[gt]+=et[gt];be.push({vA:ya,vB:Zc,index:dn,min:xs,max:wa,lodR1:Tn,lodEnd:ar,slimEnd:ps,whole:xa,cells:Ht}),ot=rt}await Vo({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/q.length})}U.removeFromParent(),W.dispose(),Ke.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${ae+" of "+ce+(me?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${be.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let De=new Y;r.matrixWorld.decompose(new Y,new Xt,De),k.vertexColors=!0,k.needsUpdate=!0,Qr(k,"blade",!0,De.toArray(),!0,!0,!0);let Qe=[];be.forEach((de,Be)=>{let Re=new st;for(let[et,tt]of Object.entries(Se))Re.setAttribute(et,ye(tt,de.vA,de.vB));te&&te.paint(Re,de.vA,de.vB),Re.setIndex(new Ge(de.index,1)),de.index=null;let je=new ht;je.min.set(...de.min).divide(r.scale),je.max.set(...de.max).divide(r.scale),Re.boundingBox=je,Re.boundingSphere=je.getBoundingSphere(new $t),Re.userData=V.userData;let Pe;Be===0?(Pe=r,r.geometry=Re):(Pe=new Ce(Re,r.material),Pe.name=r.name+"_c"+Be,Pe.userData=r.userData,Pe.castShadow=r.castShadow,Pe.receiveShadow=r.receiveShadow,r.parent.add(Pe),Pe.position.copy(r.position),Pe.quaternion.copy(r.quaternion),Pe.scale.copy(r.scale),ca.push(Pe)),Qe.push(Pe),jo.push({mesh:Pe,c:de})}),V.dispose(),console.info(`blades: ${Qe.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:E?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===xe.nodes.meadowTable||r.parent?.name===xe.nodes.meadowTable){r.visible=!1;return}let N=(E?.name||"").startsWith(xe.prefixes.housePart);if(C&&!I&&!z&&!N){r.updateWorldMatrix(!0,!1);let U=new Y;r.matrixWorld.decompose(new Y,new Xt,U),Ox(r,Br.points,U),Qr(k,"blade",!!r.geometry.attributes._height,U.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),qx(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(S){r.updateWorldMatrix(!0,!1);let U=new Y;r.matrixWorld.decompose(new Y,new Xt,U);let W=await NA(r,Vo);if(W){if(k.map=null,k.transparent=!1,Qr(k,"petal",!0,U.toArray(),!1,!0),Wc){let O=r.geometry.attributes._flower_root;Wc.attach(r,X=>{let re=Math.sin(O.getX(X)*12.9898+O.getZ(X)*78.233)*43758.5453;return re-Math.floor(re)})}let V=new ur({depthPacking:cr,side:lt});Qr(V,"petal",!0,U.toArray(),!1,!0),V.customProgramCacheKey=()=>"petal-depth-v369a",r.customDepthMaterial=V,r.castShadow=!Oe;let K=HA(r,W,!!Wc);K&&(ai.push(K),ca.push(...K.meshes)),Oe&&Mn.push(r,...K?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(r.parent&&r.parent.name===xe.nodes.island&&I&&!S){if(Bo){let U=ju(r,o,ma.island,kr.level.value);en(U.material,zt,_t,Yt,{leafy:!0}),Xe.add(U)}io&&io.sampleGround(r),po.grid||setTimeout(()=>{po.grid||Tx(r)},1500)}else if(r.name===xe.nodes.tree||Q){let U=await gp(r);Qt.init(U),ff.push(r);{let K=r.geometry.attributes.position,O=U.min.y+.04*(U.max.y-U.min.y),X=0,re=0,ee=0;for(let ce=0;ce<K.count;ce++)K.getY(ce)<=O&&(X+=K.getX(ce),re+=K.getZ(ce),ee++);po.trunk={x:ee?X/ee:Qt.cx,z:ee?re/ee:Qt.cz,r:2.2,top:Qt.base+.55*Qt.height},console.log(`tree: root (${po.trunk.x.toFixed(2)}, ${po.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${Qt.cx.toFixed(2)}, ${Qt.cz.toFixed(2)}), ${Qt.height.toFixed(1)} m tall`)}let W=Ll(r.geometry);Qr(k,"tree",!1,[1,1,1],!1,!1,!1,W);let V=new ur({depthPacking:cr,side:lt});if(Qr(V,"tree",!1,[1,1,1],!1,!1,!1,W),V.customProgramCacheKey=()=>"wood-depth-v166",Q&&qo(r.geometry,"_sroot")){let K=(O,X)=>{let re=O.onBeforeCompile;O.onBeforeCompile=ee=>{re&&re(ee),ee.uniforms.uCrownMask=fa.mask,ee.uniforms.uCrownBox=fa.box,ee.uniforms.uLeafKeep=nn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=mp,ee.vertexShader=Kl+zx+ee.vertexShader.replace("#include <project_vertex>",_x+Lx+"#include <project_vertex>"),X&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+Cm+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Sm))}};K(k,!0),K(V,!1),V.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=V}else if(M){let U=await gp(r);Qt.init(U),ff.push(r);let W=Ll(r.geometry);Qr(k,"tree",qo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W),T&&R&&hp(I);let V=k.onBeforeCompile;if(k.onBeforeCompile=K=>{if(V&&V(K),T){K.uniforms.uOilSun=zt,K.uniforms.uOilLive=Yt,K.uniforms.uCanopyC=Fc.centers,K.uniforms.uCanopyR=Fc.radii,K.uniforms.uCanopyRight=Fc.right,K.uniforms.uCanopyDepth=Fc.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,re=qo(r.geometry,"_leaf_pivot")?dp:"";re&&(K.uniforms.uCrownMask=fa.mask,K.uniforms.uCrownBox=fa.box,K.uniforms.uLeafKeep=nn.uniforms.uLeafKeep);let ee=qo(r.geometry,"_leaf_seed");K.vertexShader=X+(re?Kl:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+K.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${re}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${qo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),K.fragmentShader=zo+O+V1+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+K.fragmentShader.replace("#include <map_fragment>",Vl).replace("#include <opaque_fragment>",`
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
#endif`)},T){let K=new ur({depthPacking:cr,map:I,alphaTest:.5,side:lt});Qr(K,"tree",qo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W);let O=K.onBeforeCompile;K.onBeforeCompile=X=>{O(X),qo(r.geometry,"_leaf_pivot")&&(X.uniforms.uCrownMask=fa.mask,X.uniforms.uCrownBox=fa.box,X.uniforms.uLeafKeep=nn.uniforms.uLeafKeep,X.vertexShader=Kl+X.vertexShader.replace("#include <project_vertex>",dp+`
#include <project_vertex>`)),X.fragmentShader=X.fragmentShader.replace("#include <map_fragment>",Vl)},K.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=K}k.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${C?"COLOR_0":"none"}, canopy ${Qt.height.toFixed(1)} m x ${Qt.uWidth.value.toFixed(1)} m`)}else r.name.includes(xe.substrings.clothes)&&(r.userData.shadowDynamic=!0,t1(k),wt.pending=r);let P=C&&!I&&!z&&!(E?.name||"").startsWith(xe.prefixes.housePart)||S,H=r.userData.uniformPlaster||L||F||D||z||M||P;H||en(k,zt,_t,Yt,{wind:r.name===xe.nodes.tree||Q,turf:r.parent?.name===xe.nodes.island,glass:!!E?.name?.startsWith(xe.prefixes.houseWindow),roof:E?.name===xe.materials.roofPaint1||E?.name===xe.materials.roofPaint2,bark:Q,soft:r.name.includes(xe.substrings.clothes),stiff:Oe&&r.name.includes(xe.substrings.clothes),skim:E?.name===xe.materials.boat||E?.name===xe.materials.pier,trim:E?.name===xe.materials.houseRoofEdgeTrim,houseCentre:new Y(...ol.center),ground:r.parent?.name===xe.nodes.island?Bo:null,bank:{level:kr.level,time:Io.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:E?.name,cast:r.castShadow,receive:r.receiveShadow,response:M?"translucent canopy":P?"meadow":H?"authored sun/fill":"shared sun/fill"};let G=r.geometry.userData.lod&&i.get(r.geometry.userData.lod.id);G&&Rr?G.near?r.userData.lodPending={near:G.near,far:G.far||null}:G.far&&(r.userData.lod={near:r.geometry.index,far:G.far,on:"near"},Rr.add(r)):Sn&&!G&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=Ul*3&&Sn.push(r),la&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=Ul*3&&la.push(r)},A=[];t.traverse(r=>{r.isMesh&&A.push(r)});let u=[],h=performance.now();for(let r=0;r<A.length;r++){let v=A[r];performance.now()-h>4&&(oo({type:"stage",stage:"building",frac:r/A.length}),await on(),h=performance.now()),lf=performance.now();let E=performance.now();await a(v),dt&&u.push([v.name,Math.round(performance.now()-E)])}dt&&(Ke.visits=u.sort((r,v)=>v[1]-r[1]).slice(0,8)),Ke.visited=performance.now(),Xe.add(t),of.push(t),qe.doors=(()=>{let r=t.getObjectByName(xe.nodes.house);return r?Hn.map(v=>r.localToWorld(new Y(...v.at))):[]})(),n&&(qe.view=jm(n,vt)),qe.door=qe.doors[0]||null;{let r=t.getObjectByName(xe.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let v=r.matrixWorld.clone().invert(),E=new Y;fs.setKeepOut((I,C)=>(E.set(I,r.matrixWorld.elements[13],C).applyMatrix4(v),E.x>-5.3&&E.x<8.32&&E.z>-8.18&&E.z<1.16))}}let f,s=!1;qe.prefetch=()=>{if(s||Ze.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;s=!0;let r=_A(ti);f=caches.open("isola-world").then(async v=>{if(await v.match(r))return null;let E=await fetch(r,{priority:"low"});if(!E.ok)return null;let I=0,C=ti?2462296:2175484,R=await(E.body&&typeof TransformStream=="function"?new Response(E.body.pipeThrough(new TransformStream({transform(T,M){I+=T.byteLength,qe.state==="loading"&&(qe.progress=Math.max(qe.progress||0,.55*Math.min(I/C,1))),M.enqueue(T)}}))):E).blob();return R.size!==(ti?2462296:2175484)?null:(v.put(r,new Response(R)).catch(()=>{}),R)}).catch(()=>null),f.then(()=>setTimeout(()=>{f=null},15e3))},qe.load=async()=>{if(qe.state!=="idle"||Ze.has("nohouse"))return;qe.state="loading",qe.t0=performance.now();let r=qe.T={};qe.progress=0;let v=f;f=null;let E,I=As;try{if(E=Vx(),ti){let Q=new aa().setWorkerLimit(li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ye);I=new Ei().setMeshoptDecoder(ha).setKTX2Loader(Q)}let{loadInterior:C}=await import("./interior-T27WAQMW.js");await C({approaching:v,yieldTask:on,THREE:Je,scene:Xe,loader:I,phone:ti,still:Ho,levelsWorker:Ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+Qn,import.meta.url).href,onProgress:Q=>{qe.T===r&&qe.state==="loading"&&(qe.progress=Math.max(qe.progress,Q))},root:t,collide:po,memoryTier:Oe,marks:r,lookat:pf,pose:Ze.get("interior"),renderer:Ye,camera:Ve,fly:un,clipAlso:[xe.nodes.meadow,xe.nodes.island],roof:{box:Hc,names:xe}}),qe.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-qe.t0)} ms`),qe.pending&&(Pr().show("100%",null),window.HOUSE_WALK.enter())}catch(C){qe.state="failed",Pr().hide(),console.error("the house failed to load",C)}finally{qe.pending&&(qe.pending=!1,fn.releaseMovement()),E?.(),I!==As&&I.ktx2Loader.dispose()}},Ze.has("interior")&&qe.load();let l=()=>{--cf===0&&ha.useWorkers?.(0),Aa&&Aa.dispose()},m=async()=>{let r=E=>oo({type:"stage",stage:"warming",frac:E}),v;for(let E=0;E<2;E++)try{r(.035),v=await(Nc||(us||Jp()).then(I=>vp(I,li)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([Si(Sp),Si(Mp)])}finally{Nc=us=null}if(l(),!v){xh("The meadow could not load.");return}{r(.09);let E=v.scene;v=null,E.userData.terrainProfile!==ua.version&&console.warn("meadow: terrain profile "+E.userData.terrainProfile+" vs the core's "+ua.version);let I=[];E.traverse(C=>{C.isMesh&&I.push(C)});for(let C of I)await Vo(),await a(C);if(r(.19),io&&io.clearMeadow(E,BA),Qa(E,new Set),jo.length&&!Ze.has("capture")){E.updateMatrixWorld(!0);let C=jo[0].mesh,Q=[...IA(),Bf.material(C.material)].filter(R=>R!==C.material).map(R=>QA(C,R));await v0(Je,Ye,Xe,E,Q,"meadow",null,R=>r(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Xe.add(E),of.push(E),Ke.meadowReady=performance.now(),FA().then(C=>{C&&console.info(`cache: ${C} old world file${C>1?"s":""} removed`)})}};{let r=await Hx,v=null,E=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(v=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&qo(I.geometry,"_leaf_pivot")&&(E=I)}),v&&r&&km(r,sa(v.geometry),E&&sa(E.geometry)))if(mp.value.setRGB(...r.flat),wm(v.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),v.geometry.userData.pruned===(Oe?"phone":"full")){if(Ke.treePrune={mode:"baked"},E){let I=_l(E.geometry,"_leaf_seed");nn.attach(E,C=>I.getX(C),!0)}}else{let I=R=>Fx(t,nn.keep,r,R==="off"?null:T=>{let M=r.unitOf1[T];return M!==65535&&(r.flags[M]&(R==="all"?1:2))!==0},Vo),C=new Map;for(let R of dt?Rc:[ut.treePrune])await on(),C.set(R,await I(R));await on(),ds=Tm({data:r,bark:v,leaf:E,leafLod:nn,leafRows:E&&sa(E.geometry),judge:R=>C.get(R),keepFull:dt});let Q=ds.apply(ut.treePrune);Ke.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(v&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),E){let I=_l(E.geometry,"_leaf_seed");nn.attach(E,C=>I.getX(C))}if(dt&&(window.CROWN_PRUNE=ds),v&&!v.castShadow){let I=i1(v.geometry.attributes.position,oa.trunk_base_world,10.5);I&&(Xe.add(I),Mn.push(I))}}Ke.twigs=performance.now(),await on();let d=G1(t,xe);if(d){if(eo.has("warp"))for(let r of d.spots)r.add(Nx(r,Hc));Vc.setRoof(d.spots,d.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===xe.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(xe.nodes.house),v=null;if(t.traverse(E=>{E.isMesh&&E.material?.name===xe.materials.doorStep&&(v=E)}),r){r.updateWorldMatrix(!0,!1);let E,I,C=[];r.traverse(z=>{z.material?.name?.startsWith(xe.prefixes.houseWindow)&&z.geometry.attributes.position.count===4&&C.push(z),z.material?.name===xe.materials.houseRearDoor&&(E=z),z.material?.name===xe.materials.housePaintRetint&&(I=z)}),Zd(t,xe,r);let Q=jA(),R=JA(),T=new fr().setFromMatrix4(r.matrixWorld).invert();for(let z of[Q,R])Ji(z.material,zt,_t,zo,Yt,null,z===R),z.userData.houseWarp=!0,z.castShadow=!0,z.userData.keepPainted=!0,r.add(z),ls.add(z);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new ur({depthPacking:cr,side:lt});for(let z of[Q.material,Q.customDepthMaterial])Iu(z,sn,Io.t,T);Ad(Je,E,z=>en(z,zt,_t,Yt),I,r,C);let{w:M,d:S}=br,k=r.localToWorld(new Y(br.x,0,br.z)),_=new Y(1,0,0).transformDirection(r.matrixWorld),L=new Y(0,0,1).transformDirection(r.matrixWorld),F=new Le(_.x,_.z).normalize();an.c.value.set(k.x,k.z,F.x,F.y),an.half.value.set(M/2+.06,S/2+.06),Bo&&(Bo.uniforms.uStoneFrame.value.copy(an.c.value),Bo.uniforms.uStoneHalf.value.set(M/2,S/2));let D=r.localToWorld(new Y((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(an.hc.value.set(D.x,D.z,F.x,F.y),an.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),Bo&&(Bo.uniforms.uHomeFrame.value.copy(an.hc.value),Bo.uniforms.uHomeHalf.value.copy(an.hh.value)),v){v.updateWorldMatrix(!0,!1);let z=v.geometry.index?v.geometry.toNonIndexed():v.geometry.clone(),N=r.matrixWorld.clone().invert().multiply(v.matrixWorld),P=z.attributes.position,H=new Y,G=new Y,U=[],W=-1e9,V=1e9;for(let O=0;O<P.count;O+=3){let X=0,re=0;for(let ce=0;ce<3;ce++)H.fromBufferAttribute(P,O+ce).applyMatrix4(N),X+=H.x/3,re+=H.z/3;if(!(X>1.3&&X<3.16&&re>.62&&re<1.56)){U.push(O);continue}for(let ce=0;ce<3;ce++)G.fromBufferAttribute(P,O+ce).applyMatrix4(v.matrixWorld),W=Math.max(W,G.y),V=Math.min(V,G.y)}if(W>-1e8){let O=new st;for(let[oe,$]of Object.entries(z.attributes)){let Z=new $.array.constructor(U.length*3*$.itemSize);U.forEach((pe,ue)=>Z.set($.array.subarray(pe*$.itemSize,(pe+3)*$.itemSize),ue*3*$.itemSize)),O.setAttribute(oe,new Ge(Z,$.itemSize,$.normalized))}v.geometry.dispose(),v.geometry=O,V-=.23;let X=W-V,re=Eu(M,X,S);re.applyMatrix4(new nt().makeBasis(_,new Y(0,1,0),L).setPosition(k.x,V+X/2,k.z)),re.applyMatrix4(v.matrixWorld.clone().invert());let ee=v.material.clone();Ji(ee,zt,_t,zo,Yt),bu(ee);let ce=new Ce(re,ee);ce.name="IQ_door_step_stone",ce.castShadow=v.castShadow,ce.receiveShadow=v.receiveShadow,ce.userData={...v.userData},ce.position.copy(v.position),ce.quaternion.copy(v.quaternion),ce.scale.copy(v.scale),v.parent.add(ce)}let K=Hn.find(O=>O.tint&&O.frame===xe.materials.doorStep);if(K){let O=v.geometry.index?v.geometry.toNonIndexed():v.geometry,X=O.attributes.position,re=r.matrixWorld.clone().invert().multiply(v.matrixWorld),ee=new Y,ce=[],oe=[];for(let $=0;$<X.count;$+=3){let Z=0,pe=0,ue=0,le=1e9;for(let he=0;he<3;he++)ee.fromBufferAttribute(X,$+he).applyMatrix4(re),Z+=ee.x/3,pe+=ee.y/3,ue+=ee.z/3,le=Math.min(le,ee.y);(Z>K.x[0]-.08&&Z<K.x[1]+.08&&ue>K.hinge[1]-.105&&ue<K.hinge[1]+.035&&le>K.y[0]-.025&&pe>K.y[0]+.01?oe:ce).push($)}if(oe.length){let $=me=>{let he=new st;for(let[ze,Fe]of Object.entries(O.attributes)){let Te=new Fe.array.constructor(me.length*3*Fe.itemSize);me.forEach((ie,ge)=>Te.set(Fe.array.subarray(ie*Fe.itemSize,(ie+3)*Fe.itemSize),ge*3*Fe.itemSize)),he.setAttribute(ze,new Ge(Te,Fe.itemSize,Fe.normalized))}return he},Z=$(ce),pe=$(oe);for(let me of[Z,pe])me.computeBoundingSphere(),me.computeBoundingBox();O!==v.geometry&&O.dispose(),v.geometry.dispose(),v.geometry=Z;let ue=v.material.clone();ue.onBeforeCompile=v.material.onBeforeCompile,ue.customProgramCacheKey=v.material.customProgramCacheKey,ue.color.multiply(new At(...K.tint)),ue.name=v.material.name+"_frame";let le=new Ce(pe,ue);le.name="IQ_rear_door_frame",le.castShadow=v.castShadow,le.receiveShadow=v.receiveShadow,le.userData={...v.userData},le.position.copy(v.position),le.quaternion.copy(v.quaternion),le.scale.copy(v.scale),v.parent.add(le)}}}}}console.info("shadow-audit-v166 "+JSON.stringify(ca.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(xe.nodes.island),v=new ht().setFromObject(r||t);sn.init(v)}if(window.S=Xe,window.RENDERER=Ye,window.CAM=Ve,window.CTRL=mf,window.PHYS={Wind:hs,Grass:sn,Tree:Qt,Cloth:wt,Part:xf},e2(!0),Ke.halve0=performance.now(),Oe){let r=[];x0(Xe,v=>r.push(v),da);for(let v of r)Ii(v,1024)&&await Vo()}Ke.halve=performance.now();let x=Sn&&Sn.length?rp(Xe,Sn):[],p=la&&la.length?sp(la):null,y=r=>!!r.material?.name?.includes(xe.substrings.bark),B=r=>r.name===xe.nodes.island||r.parent?.name===xe.nodes.island||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===wt.mesh||r===wt.pending;if(Rr&&nr&&!Ze.has("fulldetail")){oi=Ol(ql(Xe,3e3,B));for(let{o:r}of oi)y(r)&&(r.userData.keepThin=0)}nf=SA(ca,xe),Gp=[...nf,...ai.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))];{let r=t.getObjectByName(xe.nodes.house);r&&(r.updateWorldMatrix(!0,!1),rf=fl(r.matrixWorld))}Xe.traverse(r=>{let v=hc(r,xe);v&&Ho.add(r,v)});let g=Qa(Xe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...x.map(r=>r.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ke.release=performance.now(),eo.has("warp")){let r=Hc,v={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},E=C=>{Object.assign(C.uniforms,v);let Q=/uniform mat4 uShMatrix/.test(C.vertexShader)&&/vShCoord\s*=/.test(C.vertexShader);C.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=C=>{if(C.userData.warped)return;C.userData.warped=!0;let Q=C.onBeforeCompile,R=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(T,M)=>{Q&&Q(T,M),E(T)},C.customProgramCacheKey=()=>R()+"-warp",C.needsUpdate=!0};Xe.traverse(C=>{if(!(!C.isMesh||!C.userData.houseWarp)){for(let Q of Array.isArray(C.material)?C.material:[C.material])I(Q);C.castShadow&&(C.customDepthMaterial?I(C.customDepthMaterial):(C.customDepthMaterial=new ur({depthPacking:cr}),I(C.customDepthMaterial),C.userData.shadowStatic=!0))}})}let w=ca.find(r=>r.userData.treeBark)?.material.map,b=KA(oa.trunk_base_world,Ao,w);if(en(b.material,zt,_t,Yt,{bark:!0}),b.castShadow=!0,b.userData.shadowStatic=!0,Xe.add(b),Ho.add(b,.05),ls.add(b),Bo&&eo.has("grass")){let r=Ju(Ao,sn,o,io?.footprint,ma.island);en(r.material,zt,_t,Yt,{leafy:!0}),Xe.add(r),Ho.add(r,hc(r,xe));let v=o&&Xu(Ao,sn,o,Oe);v&&(en(v.material,zt,_t,Yt,{turf:!0}),Xe.add(v),Up.add(v),Ho.add(v,hc(v,xe)));{let E=pd(Ao,kr.level.value,(I,C,Q)=>Hs(I,C,o,io?.footprint)<Q,Oe);en(E.material,zt,_t,Yt),Xe.add(E),Ho.add(E,.05),Oe&&Mn.push(E)}{let E=L1(Ao,{level:kr.level,time:Io.t},Oe);en(E.material,zt,_t,Yt,{leafy:!0}),Xe.add(E),E.userData.lod={near:E.geometry.index,far:new Ge(new E.geometry.index.array.constructor(0),1),on:"near"},af.add(E),Mn.push(E);let I=F1(Ao,{level:kr.level},Oe);I.userData.lod={near:I.geometry.index,far:E.userData.lod.far,on:"near"},Xe.add(I),af.add(I),Mn.push(I)}}if(eo.has("tree")){let[r,v,E,I]=await Promise.all([fetch("./tree-grown.bin?v="+rn).then(k=>k.arrayBuffer()).then(rd),fetch("./tree-masses.json?v="+rn).then(k=>k.json()),fetch("./tree-paint-value.json?v="+rn).then(k=>k.json()),new Fn().loadAsync("./tree-paint-value.png?v="+rn)]);I.colorSpace=lr,I.minFilter=Gt,I.generateMipmaps=!1;let C=oa.trunk_base_world,Q=r.cutY,R=null,T=null;if(Xe.traverse(k=>{if(k.userData.treeCards&&(R=R||k.material.map,k.visible=!1,k.castShadow=!1),k.userData.treeBark){T=T||k.material.map;let _=k.material,L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(D,z)=>{L&&L(D,z),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>F()+"-cut",_.needsUpdate=!0,k.castShadow=!1}}),!R){R=Aa?await Aa.loadAsync("./tree-leaf-atlas.ktx2?v="+rn):await new Fn().loadAsync("./tree-leaf-atlas.webp?v="+rn),R.flipY=!1,R.colorSpace=uo,R.wrapS=R.wrapT=ys,R.needsUpdate=!0,hp(R);let[k,_]=r.treeBox;Qt.init(new ht(new Y(...k),new Y(..._))),po.trunk&&(po.trunk.x=C[0],po.trunk.z=C[2])}let M=E.base,S={tex:I,box:new pt(M[0]+E.x0,M[1]+E.y0,1/(E.x1-E.x0),1/(E.y1-E.y0))};for(let k of nd({grown:r,atlas:R,barkMap:T,leafCutout:Vl,domes:v.masses,sun:zt,shadow:_t,shadowFrag:zo,tree:Qt,time:Io.t,paint:S,trunk:{cutY:Q,uv:r.run,base:C},wind:hs,sceneSun:zt,sceneLive:Yt}))Xe.add(k)}(async()=>{oo({type:"stage",stage:"warming"});let r=Promise.resolve(null);io&&(r=io.build().catch(M=>(console.error("station failed",M),null)));try{await m()}catch(M){console.error("meadow",M),$n("The meadow could not load.");return}let v=await r;io&&v&&(ls.add(io.picnic),ls.add(io.seat)),await on();try{await cn.prepare(Xe,Ve)}catch(M){console.warn("compileAsync",M)}Ke.compiled=performance.now();let E=[];if(x0(Xe,M=>{!M.isDataTexture&&!M.isVideoTexture&&!M.isCubeTexture&&M.version&&M.image?.width&&M.image?.height&&M.image.complete!==!1&&E.push(M)}),await kA(Ye,E,M=>oo({type:"stage",stage:"warming",frac:.415+.15*M})),Ke.uploaded=performance.now(),Ke.programs=await DA(Ye,on),Ke.bindings=performance.now(),!Ze.has("capture")){let M=A.filter(S=>S.visible&&!S.isSkinnedMesh&&!S.geometry.userData.dynamic&&!Array.isArray(S.material)&&S.geometry.attributes.position?.count>=16e3);if(M.length){let S=k=>oo({type:"stage",stage:"warming",frac:.565+.185*k});await v0(Je,Ye,Xe,new Vt,M,"island",null,S).catch(k=>console.warn("island staging",k))}}Ke.staged=performance.now(),oo({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(M=>requestAnimationFrame(M));let I=performance.now();If(),Ke.warm=[Math.round(performance.now()-I)],oo({type:"stage",stage:"warming",frac:.94});let C=TA(Ye.getContext());if(wt.pending){let M=wt.pending;await wt.prepare(M,on),wt.pending=null;let S=s1(_=>en(_,zt,_t,Yt));if(Xe.add(S),ls.add(S),Oe&&(S.castShadow=!1,Mn.push(S)),!M.castShadow){let _=c1(wt);_&&(Xe.add(_),Mn.push(_))}let k=M.userData.lodPending;if(k&&Rr){M.userData.lodPending=null;for(let _ of["near","far"])k[_]&&(k[_]=wt.line.thin(k[_]));M.userData.lod={near:k.near,far:k.far,on:"near"},M.geometry.setIndex(k.near),Rr.add(M)}}await C,oo({type:"stage",stage:"warming",frac:1}),await on(),Ke.warmed=performance.now(),y0(Xe,Ye,da),setTimeout(()=>y0(Xe,Ye,da),15e3),Ke.ready=performance.now(),!Ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let M=document.querySelector("meta[name=rooms]")?.getAttribute("content");M&&!Ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:M,fetchPriority:"low"}))},4e3),io&&v&&import("./host-USDTMHKU.js").then(({createSeat:M})=>{ro=M({renderer:Ye,camera:Ve,scene:Xe,station:io,sea:Rn,pano:or.panoTex,onChange:S=>{fs.setQuiet(S),S||(Ve.fov=un.fov0,Ve.updateProjectionMatrix(),fn.releaseMovement(),fn.syncFromCamera())}}),dt&&(window.FISHSEAT=ro),ro&&Ze.get("fish")==="seat"&&ro.sit()}).catch(M=>console.warn("the fishing seat did not load",M)),io&&dt&&(window.STATION=io);let Q=(M,S)=>Math.round(Ke[S]-Ke[M]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ke;let R=document.getElementById("loading");if(R.style.opacity=0,setTimeout(()=>R.remove(),700),oo({type:"ready"}),$p.ready(),jc.ready(),dt&&Ze.get("off")){let M=new Set(Ze.get("off").split(","));if(M.has("post")&&Zp(!1),M.has("mirror")&&(ut.noMirror=!0),M.has("shadow")&&(Ye.shadowMap.enabled=!1),M.has("meadow"))for(let{mesh:S}of jo)S.visible=!1;M.has("tree")&&Xe.traverse(S=>{S.isMesh&&S.geometry.attributes._tree_id&&(S.visible=!1)}),M.has("water")&&Rn&&(Rn.visible=!1),console.info("off: "+[...M].join(", "))}if(As.loadAsync("./fish.glb?v="+rn).then(M=>{let S=null;M.scene.traverse(k=>{k.isMesh&&!S&&(S=k)}),S&&fs.leap.setModel(S)}).catch(M=>console.warn("fish.glb did not load; no fish leaps",M)),p){for(let M of p)Ho.has(M.o)&&(M.corners=M.positions.slice());Ke.lightenPending=!0,ip(p,{workerUrl:new URL("./simplify-worker.js?v="+Qn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Dx,moving:la.filter(M=>M.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||M===wt.mesh||M===wt.pending)}}).then(M=>{Ke.mirrorFar=M;for(let S of p)S.o.userData.lod&&sf.add(S.o),S.corners&&(Ho.levelsOf(S.o,S.corners),S.corners=null);console.info("mirror levels (desktop): "+M.map(S=>`${S[0]} ${S[1]} -> ${S[2]}`).join("; ")+` in ${M[0]?M[0][3]:0} ms`)},M=>console.warn("mirror levels failed; the mirror keeps every triangle",M)).finally(()=>{Ke.lightenPending=!1})}let T=()=>{if(!oi)return;let M=ql(Xe,3e3,k=>B(k)||oi.some(_=>_.o===k)).filter(k=>k.geometry.attributes.position.array),S=wt.mesh?.userData.lod?[wt.mesh]:[];cp([...oi,...Ol([...M,...S])],{workerUrl:new URL("./simplify-worker.js?v="+Qn,import.meta.url).href,each:k=>{k.o.userData.lod.fine&&Vp.add(k.o),Ho.has(k.o)&&Ho.levelsOf(k.o,k.positions)}}).then(k=>{Ke.eyeLevels=k,console.info("eye levels (phone): "+k.map(_=>_.join(" ")).join("; ")+` in ${k.ms} ms`)},k=>console.warn("no eye levels; the near ones stay",k))};if(Sn?.length||T(),Sn&&Sn.length){Ke.lightenPending=!0;let M=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;ap(Sn,x,{workerUrl:new URL("./simplify-worker.js?v="+Qn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([M])}).then(S=>{Ke.lightened=S;for(let k of Sn)k.userData.lod&&(Rr.add(k),Ho.levelsOf(k));console.info("lightened (phone): "+S.map(k=>`${k[0]} ${k[1]} -> ${k[2]} near / ${k[3]} far tris`).join("; ")+` in ${S[0]?S[0][4]:0} ms`)},S=>{console.warn("lightening failed; the phone keeps every triangle",S),Qa(Xe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{Ke.lightenPending=!1,Ke.lighten=performance.now(),T()})}if(ln.readyAt||(ln.readyAt=performance.now()),Oe){let M=new So,S=new nt,k=new $t;wt.seen=()=>{let _=wt.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),k.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),k.radius+=1,S.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse),M.setFromProjectionMatrix(S),M.intersectsSphere(k))}}Ze.get("tier")==="phone"&&An.wholeLadder()})()},e=>{Si(Zl),console.error("island_world.glb failed to parse",e),$n("The island could not load.")});var Xp=!0,cn=dm({renderer:Ye,samples:dt&&+Ze.get("msaa")||(Oe&&!df?4:2),halfKuwahara:!1});Rp=!0;RA(cn.target);dt&&(window.POST=cn);var $p=cm({renderer:Ye,scene:Xe,extraTextures:da,build:Qn,overlay:Ze.has("stats"),tier:()=>({memory:Oe,touch:document.body.classList.contains("touch"),applied:ln.applied,ladderOn:ln.on}),load:()=>Ke,targets:()=>{let e=Ye.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...cn.targets()),Rn){let n=Rn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ni.light&&ni.light.shadow.map&&t.push({name:"shadow",w:ni.light.shadow.mapSize.x,h:ni.light.shadow.mapSize.y,bpp:8}),qc.cache&&t.push({name:"shadow cache",w:qc.cache.width,h:qc.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Io.on=!1);Fp();function Zp(e){Xp=e}var{SUN:ni,placeSun:Yx,setLiveLight:e2,updateShadowMapSize:jx,updateShadowUniforms:Jx}=_m({scene:Xe,oilSun:zt,plasterLive:Yt,visibleSunOn:hf,shadow:_t,knobs:ut}),qc=Lm({renderer:Ye,light:ni.light,knobs:ut});dt&&(window.SHADOW_CACHE=qc);{let e=Ye.shadowMap,t=e.render,n=Qt,o=new Le,i=n.uBranch.value.map(()=>new Le);e.render=function(...c){if(!(Oe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let a=n.uFlutter.value,A=[yt.heave.value,yt.roll.value,yt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((u,h)=>{i[h].copy(u),u.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return t.apply(this,c)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((u,h)=>u.copy(i[h])),n.uFlutter.value=a,[yt.heave.value,yt.roll.value,yt.pitch.value]=A}}}if(dt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Y,MathUtils:St,camera:Ve,FLY:un,setCamMode:Lp,restoreHero:gf,LOOKAT:pf,HOME_DROP:Tp,postMat:cn.material,Wind:hs,WIND:Io,placeSun:Yx,HORIZON:Rx,applyHorizon:_p,COLLIDE:po,groundY:Ao,windowVariants:cc,TERRAIN_PROFILE:ua,setPainterly:Zp,setLiveLight:e2,VISIBLE_SUN:Jc,BUILD:Qn})}var Xx=document.getElementById("fps"),jl=0,Jl=performance.now(),ri=performance.now(),is=0,Pc=0,cs=ga;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ri=performance.now()},{passive:!0});var xp=0,Xl=performance.now(),$l=new Y;function t2(){if(!qe.door||qe.state==="ready"||qe.pending||Ze.has("nohouse"))return;Ve.getWorldDirection($l);let e=!1;for(let t of qe.doors){let n=t.x-Ve.position.x,o=t.z-Ve.position.z,i=Math.hypot(n,o);i>30||Math.abs(Ve.position.y-t.y)>3||(qe.state==="idle"&&i<20&&qe.prefetch(),i<4.5&&n*$l.x+o*$l.z>.35*i&&(e=!0))}qe.byDoor=e,e?Pr().show(qe.state==="failed"?"try again":yA.in,()=>{un.on||Lp("fly"),fn.releaseMovement(),qe.pending=!0,Pr().show("0%",null),qe.state==="failed"&&(qe.state="idle"),qe.load()}):Pr().hide()}var Gc=zA(Ye.getContext()),yp={position:new Y,rotation:new Xt,projection:new nt,w:0,h:0,remember(){this.position.copy(Ve.position),this.rotation.copy(Ve.quaternion),this.projection.copy(Ve.projectionMatrix),this.w=Ye.domElement.width,this.h=Ye.domElement.height},unchanged(){return this.w===Ye.domElement.width&&this.h===Ye.domElement.height&&this.position.distanceToSquared(Ve.position)<1e-8&&1-Math.abs(this.rotation.dot(Ve.quaternion))<1e-10&&this.projection.equals(Ve.projectionMatrix)}};Ye.setAnimationLoop(e=>{if(!Ke.ready)return;let t=Gc.ready(),n=performance.now(),o=qe.pending&&qe.state==="loading";if(o&&(Pr().show(Math.min(99,Math.round(100*qe.progress))+"%",null),(!t||!An.resizePending)&&yp.unchanged()&&(Gc.slow||qe.view?.covered(Ve)))){Pc=is=0,Xl=n;return}fn.active()&&(ri=n);let i=!(ro&&ro.busy)&&n-ri>(cs?2e4:2e3),c=ut.dragFps!==!1&&n-ri<400,A=i&&window.HOUSE_WALK?.cat?.inAction()?cs?1e3/30:1e3/60:cs?1e3/20:1e3/30,u=o?1e3/12:i?A:cs&&!c?1e3/30:0;if(dt&&(window.__rest={idle:i,minInterval:u,sinceInput:Math.round(n-ri),touch:cs}),e>0||(e=n),u||(is=0),u){if(e<is-4)return;is=e-is>u?e+u:is+u}let h=performance.now(),f=Pc?e-Pc:h-Xl;Pc=e;let s=f/1e3,l=Math.min(s,i?1/15:1/30),m=Math.min(s,.1);ln.on&&ln.readyAt&&h-ln.readyAt>3e3&&!i&&!o&&An.tierStep(f,h,cs?40:20),ln.readyAt&&$p.frame(f),Xl=h,Io.on&&(xp+=l,hs.step(l),sn.step(l),Qt.step(l),wt.step(l)),Io.t.value=xp,or.update(m),fs.update(m),Vc.update(m),t&&o2(),ro&&ro.busy?ro.tick(m):(un.on?Np(m):Pp(m),t2(),pa.tick(m)),xf.update(Ve.position,h/1e3),h-Jl>=500&&(Xx.textContent=`${Math.round(jl*1e3/(h-Jl))} fps \xB7 wind ${hs.U.toFixed(1)} m/s`,jl=0,Jl=h),!un.on&&!(ro&&ro.busy)&&(mf.update(),Hp(null)),ro&&ro.near(Ve.position),t&&(jl++,If(e),qe.state==="loading"||qe.state==="idle"&&qe.byDoor?(yp.remember(),Gc.submitted()):Gc.clear())});var Uc=!0,wp=-1,Ep=0,Af=0;function o2(){An.resizeForFrame()&&(Ve.aspect=innerWidth/innerHeight,un.fov0=zp(Ve.aspect),ro?.busy||(Ve.fov=un.fov0),_p())}function If(e=performance.now()){An.resizePending&&o2(),window.HOUSE_WALK?.cat?.advance(e),ds&&ut.treePrune!==ds.mode&&ds.apply(ut.treePrune),Af++;let t=.5*Ye.domElement.height*Math.abs(Ve.projectionMatrix.elements[5]),n=nn.update(Math.hypot(Ve.position.x-Qt.cx,Ve.position.z-Qt.cz),t);if(nn.main(),Oe){Wc.update(Ve);let A=Rr.update(Ve),u=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?A||Math.abs(n-wp)>.05||u-Ep>4e3:ut.shadowEveryFrame!==!1||(Af&1)===1)&&(Uc=!0,wp=n,Ep=u),Ye.shadowMap.autoUpdate=!1,Ye.shadowMap.needsUpdate=Uc,Uc=!1}ls.update(Ve)&&(Uc=!0),ut.eyeLevel!==!1&&(sf||Vp)?.eye(Ve,t,ut.eyePx),Up.update(Ve),af.update(Ve);for(let A of ai)A.update(Ve);si&&si.updateCamera(Ve,kr.level,ro?.busy,ro&&io.SEAT),jx(),Jx(),Nd(Io.t.value),Yc.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(bf.value=ut.mirrorKeep),g0(Ve,1,Yc.value>=.5,ut.lodRangeOff),Bf.update(Ve);let o=window.HOUSE_WALK,i=(o?o.byClosedWall:qe.byDoor)&&ut.doorView!==!1&&qe.view,c=ut.roomView!==!1&&o?.windows,a=ro?.seated&&!Oe&&Ye.shadowMap.autoUpdate&&ut.bankShadows!==!1&&Fm(Ve,zt.value,Qt);try{if(a)for(let u of ff)u.castShadow&&(Yl.push(u),u.castShadow=!1);let A=ut.sightLines===!1?null:nf;i&&i.begin(Ve,Rn,jo,ai,A),c&&c.begin(Ve,o.doors,Ye.shadowMap,of,Rn,jo,ai,ut.roomInMirror?null:Mn,ut.roomRanges!==!1,A,qe.view),Xp?cn.render(Xe,Ve,ut):Ye.render(Xe,Ve)}finally{for(;Yl.length;)Yl.pop().castShadow=!0;Mx(),c&&c.end(),i&&i.end()}}window.RENDER_ONCE=If;dt&&(window.BODIES=Ho);window.STEP=e=>{un.on?Np(e):Pp(e),t2()};window.HOUSE=qe;bp();
