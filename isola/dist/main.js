import{$ as BA,C as fr,D as c0,E as l0,F as uA,G as dA,H as hA,I as mA,J as pA,K as gA,L as f0,M as vA,N as xA,O as vi,Q as yA,V as wA,X as EA,Z as A0,_ as bA,a as ve,aa as IA,b as bt,ba as CA,c as zr,d as sA,da as Ba,ea as u0,f as vo,fa as xi,ga as d0,h as Go,ha as SA,i as co,ia as MA,j as hn,ja as yi,ka as QA,la as wi,n as mi,o as mn,p as iA,q as pi,r as cA,s as lA,t as lr,u as Ea,v as ba,w as zn,x as vt,y as AA,z as _r}from"./chunk-DCPAZWPM.js";import{a as gi,b as i0,c as fA}from"./chunk-X7KWXU54.js";import{$ as Gf,A as Io,Aa as qf,Ab as Dn,B as xa,Ba as Ft,Bb as nA,C as or,Ca as li,D as Mf,Da as fi,E as Qf,Ea as Co,Eb as rA,F as Rf,Fa as So,G as kf,H as Tf,Ha as Vf,I as Df,Ia as Ai,Ib as aA,J as zf,Ja as ir,Jb as s0,K as _f,Ka as qt,Kb as Je,L as o0,La as Kf,M as Lf,Ma as Yf,Na as wa,Oa as jf,Pa as gs,S as nr,T as rr,Ta as Po,U as Ao,V as Ff,W as Hf,X as Nf,Xa as Jf,Ya as Xf,Z as Pf,_ as n0,a as kr,aa as St,ab as $f,b as Tr,ba as Fe,bb as r0,c as xf,ca as ar,cb as Zf,d as yf,db as eA,eb as ui,f as t0,fa as pt,fb as tA,g as lt,ga as sr,h as wf,ha as Uf,hb as di,i as Ef,ia as jt,ib as Gt,j as bf,ja as j,jb as a0,k as Bf,ka as dt,l as If,la as io,m as Cf,ma as ci,n as ps,na as st,nb as cr,o as kn,pa as ya,q as Tn,qa as At,sa as ft,t as Pt,ta as Wf,ua as Ue,v as ii,va as Of,w as so,wa as _e,x as Sf,xa as at,y as Dr,ya as Ce,yb as oA,z as Ko,zb as hi}from"./chunk-JKHL53TB.js";import"./chunk-WOT6VMZA.js";function RA(e,t,n=!0){let o=e.geometry,s=o.attributes._flower_root,i=o.index;if(!s||!i)return null;let a=[],l=[],u=new Map,h=o.attributes.position,A=new j;for(let w=0;w<i.count;w+=3){let B=i.getX(w),g=Math.floor(s.getX(B)/12)*128+Math.floor(s.getZ(B)/12),y=u.get(g);y||(y={box:new dt,indices:[],ordinal:[],far:[],starts:[]},u.set(g,y));let b=t?.get(B);if(b){for(let r=0;r<b.length;r+=3)l.push(w),y.starts.push(w);y.far.push(...b),a.push(...b)}y.ordinal.push(w);for(let r=w;r<w+3;r++){let x=i.getX(r);y.box.expandByPoint(A.fromBufferAttribute(h,x)),y.indices.push(x)}}if(u.size<2)return null;let c=a.length?Uint32Array.from(l):null;c&&o.setIndex(new Ue(new i.array.constructor(a),1));let f=e.matrixWorld.getMaxScaleOnAxis(),p=[];for(let[w,B]of u){let g=new at;for(let[I,C]of Object.entries(o.attributes))g.setAttribute(I,C);let y=B.indices.length,b=new i.array.constructor(y+B.far.length);b.set(B.indices),b.set(B.far,y),g.setIndex(new Ue(b,1)),g.setDrawRange(0,y),g.boundingBox=B.box,g.boundingSphere=B.box.getBoundingSphere(new io);let r=B.box.clone().applyMatrix4(e.matrixWorld).getSize(A);g.boundingSphere.radius=(r.length()*.5+.52)/f;let x=new Ce(g,e.material);x.name=e.name+"_field_"+w,x.position.copy(e.position),x.quaternion.copy(e.quaternion),x.scale.copy(e.scale),x.updateMatrix(),x.matrixAutoUpdate=!1,x.customDepthMaterial=e.customDepthMaterial,x.castShadow=e.castShadow,x.receiveShadow=e.receiveShadow,x.renderOrder=e.renderOrder,x.userData=e.userData,e.parent.add(x);let E=B.box.clone().applyMatrix4(e.matrixWorld);p.push({mesh:x,ordinal:Uint32Array.from(B.ordinal),offset:y,region:E,far:B.starts.length?Uint32Array.from(B.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let d=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function v(w,B){let g=0,y=w.length;for(;g<y;){let b=g+y>>>1;w[b]<B?g=b+1:y=b}return g*3}function m(w){let B=n?o.drawRange.count:1/0,g=w.position.distanceTo(d.center)>d.radius+21;e.visible=g,g&&c&&o.setDrawRange(0,v(c,B));for(let y of p){let{mesh:b,ordinal:r,offset:x,region:E,far:I}=y;if(g){y.small=!!I,b.visible=!1;continue}y.small=I&&E.distanceToPoint(w.position)>(n?y.small?10:13:y.small?15:19);let C=v(y.small?I:r,B);b.geometry.setDrawRange(y.small?x:0,C),b.visible=C!==0}}return{meshes:p.map(w=>w.mesh),update:m}}var vs=2*Math.PI,{sin:Yo,cos:Ia}=Math,Lr=e=>e-Math.floor(e),Ca=e=>Math.min(1,Math.max(0,e));function jp(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);let o=new Float32Array(n.buffer),s=[];for(let i=0;i<o.length;i+=8)s.push({x:o[i],y:o[i+1],z:o[i+2],n:o[i+3],dx:o[i+4],h:o[i+5],dz:o[i+6],yellow:o[i+7]<0?void 0:o[i+7]>0});return s}async function kA(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,s=jp(n.userData.plants),i=new j,a=e.matrixWorld.clone().invert(),l=s.length*86,u=new Float32Array(l*3),h=new Float32Array(l*3),A=new Uint16Array(l*2),c=new Uint16Array(l),f=new Uint8Array(l),p=new Uint8Array(l),d=new Uint8Array(l),v=new Uint32Array(s.length*3*80),m=0,w=0,B=0;function g(b,r,x){v[w++]=b,v[w++]=r,v[w++]=x}for(let b of s){let re=function(te,ye,Ae,ke,q,fe,be,De){let Qe=m++;return i.set(te,ye,Ae).applyMatrix4(a),u[Qe*3]=i.x,u[Qe*3+1]=i.y,u[Qe*3+2]=i.z,h[Qe*3]=r,h[Qe*3+1]=x,h[Qe*3+2]=E,A[2*Qe]=Math.round(65535*Ca(fe)),A[2*Qe+1]=Math.round(65535*Ca(be)),c[Qe]=Math.round(65535*Ca(ke)),f[Qe]=q,d[Qe]=H,p[Qe]=Math.round(255*Ca(De/1.5)),Qe},Z=function(te,ye,Ae,ke,q){let fe=re(te,ye,Ae,ke,0,0,q,.74);re(te,ye,Ae,ke,0,1,q,1.08),$>=0&&(g($,$+1,fe),g(fe,$+1,fe+1)),(q===0||q===.61||q===.95||q===1)&&oe.push(fe),$=fe},me=function(te,ye,Ae,ke,q,fe,be,De){let Qe=Ia(te),de=Yo(te),Be=ye*Qe-Ae*de,Re=ye*de+Ae*Qe,je=Be*ue+ke*le;return re(K+P*(T*je-M*Re),O+P*(ke*ue-Be*le),X+P*(M*je+T*Re),1,q,fe,be,De)};B&&!(B%32)&&await t(),B++;let{x:r,y:x,z:E}=b,I=Lr(Yo(21.92*r+43.17*E)*31415.926),C=Lr(I*23.47),Q=Lr(I*137.16),R=Lr(I*317.13)*vs,T=Ia(R),M=Yo(R),S=Yo(1.13*r+.62*E)*Yo(.84*E-.45*r),k=I<.1+.15*Math.max(0,S)?3:I>.96+.1*Math.min(0,S)?4:b.yellow??C>.5?2:1,_=k===4,L=k===2,F=k===3,D=b.n&&b.h/b.n>.13&&b.h/b.n<.65,N=(D?b.h/b.n:.32+.1*C)*(.96+.28*(Q-.42)+.068*S+(_?.19:L?-.04:F?-.08:0)),P=(.046+.018*C)*Ca(N*3.8+.14)*(_?.66:F?.77:L?.87:1),H=Math.round(255*Ca(N*2.45)),U=D?Math.min(.76,.57*N/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,G=D?b.dx*U/b.n:.07*T,W=D?b.dz*U/b.n:.07*M,V=(_?.07:.022)+.012*C,K=r+G+T*V,O=x+N,X=E+W+M*V,ee=m,ce=[],oe=[];o.set(ee,ce);let $=-1;for(let te of[0,.32,.61,.82]){let ye=te*te,Ae=te*(1.16-.16*te),ke=_?.028*ye:V*ye,q=r+G*Ae+T*ke,fe=x+te*N,be=E+W*Ae+M*ke;if(Z(q,fe,be,ye,te),te===0||te>.7)continue;let De=R+(te<.5?2.56:-.42)+Q*.8,Qe=Ia(De),de=Yo(De),Be=(te<.5?.096:.072)*(.71+.49*C),Re=(tt,nt,Lt,Rt)=>re(q+(Qe*tt-de*nt)*Be,fe+Lt*Be,be+(de*tt+Qe*nt)*Be,ye,6,.5+nt*1.98,tt,Rt),je=Re(0,0,0,.67),Pe=Re(.51,-.24,.37,.87),Ze=Re(.52,0,.31,1.18),et=Re(.55,.22,.4,.74),ct=Re(1,0,.73+Q*.19,1.21);ce.push(je,Pe,ct,je,ct,et),g(je,Pe,Ze),g(je,Ze,et),g(Pe,ct,Ze),g(Ze,ct,et)}_&&(Z(K-.073*T,O+.002,X-.073*M,.86,.91),Z(K-.046*T,O+.026,X-.046*M,.96,.95),Z(K-.022*T,O+.014,X-.022*M,.995,.98)),Z(K,O,X,1,1);for(let te=1;te<oe.length;te++){let ye=oe[te-1],Ae=oe[te];ce.push(ye,ye+1,Ae,Ae,ye+1,Ae+1)}let pe=_?1.85+.28*C:.108+.5*Lr(I*52.1),ue=Ia(pe),le=Yo(pe),he=me(0,0,0,-.145,7,.5,0,.68),ze=m;for(let te=0;te<5;te++)me(te*vs/5,.306,0,.066,7,te/4,1,.89+.19*Yo(te*3+R));for(let te=0;te<5;te++)g(he,ze+te,ze+(te+1)%5);let Le=_||L||F?5:8,Te=_?1.25:L?.71:F?.28:.31+.12*Q,ie=me(0,0,0,0,k,.5,0,.73),ge=[];for(let te=0;te<Le;te++){let ye=I*vs+vs*te/Le,Ae=.91+.167*Lr(I*27+9.13*te),ke=(F?.335:_?.548:L?.5:.271)*Ae,q=Te*(.77+.47*Lr(te*4.31+17*I)),fe=.99+.161*Ia(ye+R-.45)+.103*Yo(te*71.3+I),be=(Pe,Ze,et,ct)=>me(ye,Pe*Ae,Ze*ke,et,k,.5+.5*Ze,Pe,ct*fe),De=be(.43,-.89,.39*q,.85),Qe=be(.45,.91,.42*q,.98),de=be(.748,-1,.8*q+.09,1.12),Be=be(.787,.98,.82*q+.073,.96),Re=be(.96,-.491,q+.032,1.18),je=be(1,.4,.906*q,1.02);if(ge.push(de,je),L||_){let Pe=be(.591,0,.34*q,.81);g(ie,De,Pe),g(ie,Pe,Qe),g(De,de,Pe),g(de,Re,Pe),g(Pe,Re,je),g(Pe,je,Be),g(Pe,Be,Qe)}else g(ie,De,Qe),g(De,de,Re),g(De,Re,Qe),g(Qe,Re,je),g(Qe,je,Be)}for(let te=0;te<ge.length;te++)ce.push(ie,ge[te],ge[(te+1)%ge.length]);let ae=me(0,0,0,0,5,.5,.5,.48),ne=me(0,0,0,_?.53:L?.302:.244,5,.5,.5,1.19),Ie=m,Me=_?5:L?6:8,Se=_?.107:L?.163:.193+.022*C,Ne=_?.344:L?.192:.122;for(let te=0;te<Me;te++){let ye=vs*te/Me;me(ye,Se,0,Ne+.025*(te%2),5,.5+.5*Ia(ye),.5+.5*Yo(ye),.89+.137*Yo(ye))}for(let te=0;te<Me;te++){let ye=Ie+te,Ae=Ie+(te+1)%Me;g(ne,ye,Ae),g(ae,Ae,ye)}}if(m>l||w>v.length)throw Error("Flower field exceeded its bounds");let y=(b,r,x,E=!1)=>n.setAttribute(b,new Ue(r.subarray(0,m*x),x,E));return y("position",u,3),y("_flower_root",h,3),y("uv",A,2,!0),y("_flower_flex",c,1,!0),y("flowerForm",f,1),y("flowerWind",d,1,!0),y("flowerTone",p,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ue(m<=65535?Uint16Array.from(v.subarray(0,w)):v.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var TA=`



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
`;var{cos:Ei,sin:Sa,abs:DA,PI:Jp}=Math,_n=-1.921;function zA(e,t,n){function l(A,c,f,p,d,v,m=.004){let w=ve(...A),B=ve(...c).sub(w),g=B.length();B.normalize();let y=(DA(B.y)>.92?ve(0,0,1):ve(0,1,0)).cross(B).normalize(),b=B.clone().cross(y),r=f/2,x=p/2,E=m,I=[[-r,-x+E],[-r+E,-x],[r-E,-x],[r,-x+E],[r,x-E],[r-E,x],[-r+E,x],[-r,x-E]],C=Sa(8*v)*.246,Q=Ei(7*v)*.726,R=(M,S)=>{let[k,_]=I[S%8],L=w.clone().addScaledVector(B,g*M).addScaledVector(y,k).addScaledVector(b,_),F=L.z<.798?.63:1,D=.53+.29*(1+_/x)+.18*DA(k)/r+.06*Ei(v);return t(L,d,F*D,g*(M-.5)+C,Q+.73*_+.64*k,-42,v)},T=e.mark().vertex;for(let M=0;M<8;M++)R(0,M),R(1,M);for(let M=0;M<8;M++){let S=T+M*2,k=T+(M+1)%8*2;e.face(S,k,S+1,k+1,!1),M>0&&M<7&&(e.face(T,k,S,void 0,!1),e.face(T+1,S+1,k+1,void 0,!1))}for(let M=0;M<16;M+=4){let S=T+M,k=T+(M+4)%16;e.farFace(S,k,S+1,k+1)}e.farFace(T,T+12,T+4,T+8),e.farFace(T+1,T+5,T+13,T+9)}function u(A,c,f,p){e.grid(3,8,(d,v)=>{let m=bt*d,w=p*(1-.93*v*v*v),B=ve(A+w*Ei(m),c+w*Sa(m),f+p*(1.71*v-1.56*v*v)-.001);t(B,v===1?5650464:v>0?13215074:5390387,.95+.31*Sa(m))},!1)}let h=_n;for(let A of[-1,1]){let c=h+A*.322;l([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),l([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),l([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),u(c,.252,.793,.007)}l([h-.482,.413,.888],[h+.482,.413,.888],.328,.028,7557691,4),l([h-.478,.504,.769],[h+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let c=h+A*.474;l([c,.497,.747],[c,.497,1.023],.036,.177,8476727,A+4),l([c,.59,.74],[c,.59,1.028],.058,.03,9727815,A+7)}l([h-.492,.459,1.038],[h+.492,.459,1.038],.038,.084,8476727,3),l([h-.492,.544,1.038],[h+.492,.544,1.038],.038,.084,8476727,6),l([h-.5,.421,1.042],[h+.5,.421,1.042],.049,.021,6767919,8),l([h-.512,.59,1.043],[h+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let c of[.461,.536])u(h+A*.466,c,1.057,.006);e.grid(5,21,(A,c)=>{let f=.562+.008*Sa(Jp*c)+.004*Sa(27*A+4*c)+.003*Ei(28*c+A),p=ve(h+(A-.5)*.932,f,1.026-.247*c);t(p,n(4732704,6309936,c),.64+.18*Sa(13*A+6*c),2*A-1,c,-85,0)},[3,2])}var{cos:it,sin:Ge,abs:bi,PI:uo}=Math,Xp=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],h0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],$p=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ma(e,t,n,o){return s=>{let i=1-s;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*s).addScaledVector(n,3*i*s*s).addScaledVector(o,s*s*s)}}function _A(e,t=[]){let n=[],o=new At,s=new At,i=[{vertex:0,near:0,far:0}],a=(g,y,b)=>o.set(g).lerp(s.set(y),b),l=ve(0,0,0),u=0,h=0;function A(g,y,b=1,r=0,x=0,E=0,I=0){let C=e.point(l.set(g.x+u,g.y-h,g.z),y,b);return n.push(Math.round(127*r),Math.round(127*x),E,Math.round(125*Ge(I*19.3))),C}function c(g,y,b,r,x){let E,I,C;e.grid(r,4,(Q,R,T)=>{if(!T){E=g(R);let _=g(R+.001).sub(g(R-.001)).normalize();I=_.clone().cross(ve(1,0,.47)).normalize(),C=_.cross(I)}let M=bt*Q,S=y+(b-y)*R,k=E.clone().addScaledVector(I,S*it(M)).addScaledVector(C,S*Ge(M));A(k,a(4608817,9349972,R),.86+.26*it(M+.5),2*Q-1,R,0,x)},[1,r>7?4:3])}function f(g,y,b,r,x,E,I=!1){let C=it(y),Q=Ge(y),R=.59*Ge(E*7),T=Ge(E*3.4)>.26,M=I?T?5276754:9675598:T?7379288:10990417,S=I?4:b>.105?7:5,k=I?2:4;e.grid(S,k,(_,L)=>{let F=2*_-1,D=bi(F),z=Ge(uo*(.005+.99*L)),N=.96+.046*Ge(L*27+E)+.043*Ge(L*35+F),P=I?1+.13*Ge(11*L+E)+.086*it(7*L):1,H=r*P*z**(I?.62:.86)*(.54+.97*L)*F*N,U=L*b,G=.218*b*Ge(E*4)*L*L,W=R+.53*Ge(E*6+.7)*L+.128*Ge(7*L+E),V=H*it(W)+G,K=x*L+b*(.26*Ge(L*uo*.97)-.095*L*L)+H*Ge(W)+r*z*(.163*D+.132*Ge(L*8+E)*F),O=g.clone().add(ve(C*U-Q*V,K,Q*U+C*V));O.z=Math.max(.818,O.z);let X=T?1129520:1327920,re=(.192+.73*L)*(.93+.15*Ge(E)),ee=.61+.28*L+.23*it(y),ce=(I?.98:1.06)*ee*(1-.22*F+.14*D+.09*Ge(L*7+E))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,a(X,M,re),ce,F,L,42,E)},[k,Math.ceil(S/2)])}function p(g,y,b){let[r,x,E,I,C,Q,R,T,M,S]=g,k=S>1,_=ve(_n+r,x,E),L=ve(I,C,Q).normalize(),F=ve(0,1,0).cross(L).normalize(),D=L.clone().cross(F),z=O=>F.clone().multiplyScalar(it(O)).addScaledVector(D,Ge(O)),N=(O,X,re)=>_.clone().addScaledVector(L,R*X).addScaledVector(z(O),R*re),P=b*3.81,H=y.clone().lerp(_,.43).add(ve(.03*Ge(b),.024,-.019*it(b*4))),U=Ma(y,H,N(0,-1.06,0),_);c(U,.0039,.0027,8,b);let G=Math.atan2(E-y.z,_n+r-y.x);for(let O=0;O<(k?1:3);O++){let X=.229+O*.176+.026*Ge(b),re=.096+.021*it(b*7+O)-.017*O,ee=G+(O%2?1:-1)*(1.14+.45*it(b+O));f(U(X),ee,re,re*(.298-.022*O),.034-.005*O+.022*it(b*6+O),b+2.16*O)}for(let O=0;O<5;O++){let X=P+O*bt/5,re=z(X-uo/2);e.grid(4,2,(ee,ce)=>{let oe=2*ee-1,$=-.195+.255*ce+(k?.56*ce*ce:-.082*ce*ce),Z=.036+(k?.388:.516)*Ge(ce*1.78),pe=N(X,$,Z).addScaledVector(re,R*.15*oe*(.04+Ge(ce*uo)));A(pe,a(3167288,9083457,ce),ee===.5?1.14:.81,oe,ce,0,X)},!1)}let[W,V,K]=Xp[T];for(let O=0;O<M;O++){let X=P+2.49*O,re=P+O*bt/M+.078*it(X*6),ee=z(re-uo/2),ce=z(re),oe=.973+.064*it(X*3),$=(k?.317:Ge(uo/M)*.99)*(.94+.14*Ge(X*7)),Z=S+.11*Ge(X*4)+.103*(O%2),pe=.129*it(X*5);e.grid(k?4:8,k?4:8,(ue,le)=>{let me=2*ue-1,he=bi(me),ze=me*me,Le=$*(.049+Ge(uo*(.009+.958*le))**.59)*(.61+.798*le),Te=le*le*le,ie=.045*(1-he)**3,ge=.021*it(me*6+X)+.011*Ge(me*14+X*4)-ie,ae=.038+oe*le+Te*(ge-.044*ze),ne=.012+le*(.14+Z*le)+Te*(pe+.063*Ge(me*6+X)-.19)+ze*Le*(.33+.14*it(X))+.119*Le*me*(Ge(X*8)+.61)+.011*le*Ge(9*me+X*3);k&&(ae=.032+.38*Ge(2.55*le),ne=.012+le*1.04-.079*Te*ze);let Ie=_.clone().addScaledVector(ce,R*ae).addScaledVector(ee,R*Le*me).addScaledVector(L,R*ne),Me=le<.5?a(W,V,Math.min(1,2.3*le)):a(V,K,2*le-1),Se=(.86+.052*le+.081*it(re))*(.96+.129*me+.087*it(2*uo*me+X)*le-.172*he**4);A(Ie,Me,Se,me,le,85,X)},k?[2,2]:[4,3])}if(k){e.grid(3,8,(O,X)=>{let re=N(O*bt,.788+.279*X,.245*it(uo*.5*X));A(re,a(W,V,X),.69+.26*X)},[2,3]);return}e.grid(4,12,(O,X)=>{let re=O*bt,ee=N(re,.026+.172*Ge(uo*.5*X),.186*it(uo*.5*X));A(ee,a(9782044,T===0?16761134:16230950,X),.76+.42*X+.12*Ge(re),2*O-1,X,127,P)},[3,2]);for(let O=0;O<15;O++){let X=P+O*bt/15+.066*Ge(O*7),re=.029+.008*it(X*8),ee=N(X,.145+.044*Ge(X*7),.234+.035*it(X*7+P)),ce=N(X,.032,.14),oe=z(X-uo/2),$=ee.clone().addScaledVector(L,R*.034),Z=ee.clone().addScaledVector(L,-R*.034),pe=A(ce.clone().addScaledVector(oe,-R*.013),11883814),ue=A(ce.clone().addScaledVector(oe,R*.013),11883814),le=A(ee.clone().addScaledVector(oe,-R*.013),16766055),me=A(ee.clone().addScaledVector(oe,R*.013),16766055);e.face(pe,ue,le,me,!1);let he=A($,16772225,1.34),ze=A(Z,12938258),Le=O%3===1?16759848:16765510;for(let Te=0;Te<4;Te++)A(ee.clone().addScaledVector(z(X+Te*uo/2),re*R),Le,.98+.14*Ge(X+Te));for(let Te=0;Te<4;Te++){let ie=ze+1+Te,ge=ze+1+(Te+1)%4;e.face(ie,ge,he,void 0,!1),e.face(ge,ie,ze,void 0,!1)}}}function d(g,y,b){let[r,x,E]=y,I=Math.atan2(E,r),C=ve(g.x+r,x,g.z+E),Q=Ma(g,g.clone().add(ve(.065*r,.104,.017)),C.clone().add(ve(-.36*r,.027,-.26*E)),C);c(Q,.004,.0021,5,b);for(let R=0;R<6;R++){let T=R*2.4+b,M=R>>1,S=.387+.227*M+.037*(R%2),k=.113+.023*it(T)-.009*M,_=.052-.011*M+.038*Ge(4*T),L=I+(R%2?1:-1)*(.765+.481*it(T)+.26*M)+.298*Ge(b);f(Q(S),L,k,k*(.287+.059*it(3*T)),_,T)}f(C,I+.132*Ge(b),.097+.028*Ge(b*8),.03,.016+.027*it(b),b)}function v(g){for(let{x:b,z:r,seed:x,shoots:E,heads:I,buds:C}of g){i.push(e.mark());let Q=ve(_n+b,.541,r),R=Ma(Q,ve(Q.x,.584,r+.011),ve(Q.x-.025*Ge(x),.617,r),ve(Q.x+.025*it(x),.655,r+.026));c(R,.0061,.0042,5,x);for(let T=0;T<E.length;T++){let M=x+T*.896,S=Q.clone().add(ve(.043*it(M*3),0,.048*Ge(M)));d(S,E[T],M)}for(let T=0;T<C.length;T++)p([...C[T],5,1.18],R(.46+T*.16),x+2.35+T);for(let T=0;T<I.length;T++)p(I[T],R(.52+.148*T),x+.91*T)}for(let b=0;b<8;b++){let r=b*2.48+(g===h0?.9:1.8),x=ve(_n-.397+.112*b,.548,.969+.019*Ge(r)),E=x.clone().add(ve(.026*it(r),.097+.025*Ge(r*23),.051)),I=Ma(x,x.clone().add(ve(0,.059,.01)),E.clone().add(ve(.021,0,-.03)),E);c(I,.0029,.0023,4,r);for(let C=0;C<5;C++){let Q=r+C*2.379;f(I(.641+.089*C),1.57+2.49*it(Q),.096+.022*Ge(Q),.032,.017+.013*it(Q*3),Q,!0)}}i.push(e.mark());let y=g===h0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,r,x,E]of y){let I=ve(_n+b,.548,.951),C=ve(I.x+.332*x,.623,1.094),Q=Ma(I,I.clone().add(ve(.014,.151,.061)),C.clone().add(ve(-.005,.046,0)),C),R=ve(I.x+x,r,1.104+.021*it(E)),T=Ma(C,C.clone().add(ve(.017,.48*(r-.623),.021)),R.clone().add(ve(.035*Ge(E),.031,.013)),R);c(Q,.003,.0026,6,E),c(T,.0026,.0013,6,E);for(let S=0;S<3;S++){let k=E+2.4*S;f(Q(.31+.189*S),1.57+Ge(k),.094+.019*Ge(k),.033,.006+.026*it(k),k)}let M=Math.ceil((.66-r)*29);for(let S=0;S<=M;S++){let k=S/M,_=T(k),L=E+3.71*S,F=(.054+.014*it(L))*(1-.32*k),D=S===M?.21*Ge(L):(S%2?1:-1)*(.794+.35*Ge(L)),z=-.143+.63*it(L*3);e.grid(5,4,(N,P)=>{let H=2*N-1,U=H*.413*F*Ge(uo*(.005+.99*P))**.66*(1.36-.767*P),G=F*P-.29*bi(U),W=ve(_.x+Ge(D)*G+it(D)*U,_.y-it(D)*G+Ge(D)*U,_.z+.28*F*Ge(uo*P)+.24*bi(U)+z*U+.25*G),K=S>=M-2?10795347:it(L)>.49?7442767:6133577;A(W,a(1654311,K,.36+.63*P),.834-.197*H+.127*Ge(L*7),H,P,42,L)},[4,3])}}zA(e,A,a)}v(h0),u=5.838-_n,h=.043,v($p);let m=e.finish("Kitchen wildflowers"),w=m.geometry,B=new Int8Array(4*w.attributes.position.count);B.set(n,i[1].vertex*4);for(let g=0;g<t.length;g+=5)B.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*Ge(t[g+4]*19.3))],t[g]*4);return w.setAttribute("floret",new Of(B,4,!0)),Zp(m,i,e.mark()),m}function Zp(e,t,n){let o=e.geometry,s=o.attributes.position,i=ve(0,0,0),a=new st,l=new Co;for(let y=0;y<t.length;y++){let b=t[y],r=(t[y+1]??n).vertex;b.box=new dt;for(let x=b.vertex;x<r;x++)b.box.expandByPoint(i.fromBufferAttribute(s,x));b.box.expandByScalar(.195)}let u=null;e.onBeforeShadow=()=>{let y=e.userData.lod;y.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(u=o.index,o.setIndex(y.far))},e.onAfterShadow=()=>{u&&o.setIndex(u),u=null};let{near:h,far:A}=e.userData.lod,c=t[1].near-t[1].far,f=new Ue(new h.array.constructor(A.count+c),1);f.array.set(h.array.subarray(0,t[1].near)),f.array.set(A.array.subarray(t[1].far),t[1].near);for(let y of[...t,n])y.mixed=y.far?y.far+c:0;let p=ve(_n,.705,.924),d=ve(5.838,.662,.924),v=ve(0,0,0),m=!1,w=!1,B=ve(4.666,1.216,-8.097),g=(y,b)=>i.copy(y).applyMatrix4(e.matrixWorld).distanceToSquared(v)>b*b;e.onBeforeRender=(y,b,r)=>{if(o.drawRange.start||o.drawRange.count!==1/0||r.isArrayCamera||o.index!==h&&o.index!==A)return;let x=o.index===h?"near":"far";v.setFromMatrixPosition(r.matrixWorld),x==="near"&&g(p,6)&&g(d,6)&&(x=g(B,6)?"far":"mixed",o.setIndex(x==="far"?A:f),w=!0),a.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let E=0,I=t.length;for(;E<I&&!l.intersectsBox(t[E].box);)E++;for(;I>E+1&&!l.intersectsBox(t[I-1].box);)I--;if(!E&&I===t.length)return;let C=(t[E]??n)[x];o.setDrawRange(C,(t[I]??n)[x]-C),m=!0},e.onAfterRender=()=>{w&&o.setIndex(h),w=!1,m&&o.setDrawRange(0,1/0),m=!1}}function LA(e){e.uniforms.uGardenBrush=co(),e.uniforms.uTimber=vo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=hn+Go+`varying vec4 vFloret;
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
    }`)}var{sin:He,cos:Mt,pow:FA,PI:Fr}=Math,xs={x:1.466,y:2.511,z:-8.026,pitch:.36};function NA([e,,t],n,o=null){let s=zr({lod:!0}),i=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([u,h,A,c,f,p],d)=>{function v(g){let y=.135+h*g,b=f*(He(5*g)*g+.24*He(10*g));return ve(e+.156*(1-g)**5+y*Mt(u)-b*He(u),0,t+y*He(u)+b*Mt(u))}function m(g,y,b,r,x){s.grid(x?12:25,x?10:22,(E,I)=>{let C=2*E-1,Q=g(I),R=He(15*I+d*13)*He(Fr*I),T=He(12*E+.6*He(5*I+d)+d)*(1-C*C),M=C*b*(1.12-I*.8)*(1+.07*R);Q.x-=M*He(y),Q.z+=M*Mt(y);let S=FA(1-I,x?1.7:5.2),k=FA(Math.max(0,1-C*C),.92),_=r*(.8*S+.17*(1-I))+.04*R,L=k*(_+.098)*(1+.055*T)-.086-.19*I**3;Q.y=n(Q.x,Q.z)+L;let F=L<.084+.035*T+.041*R&&I>.29,D=.94+.084*T+.055*He(49*E+d+3*I)+.083*R,z=o?F?14014367:16775662:F?9602121:8807239;s.point(Q,z,D*(.72+.32*k+.043*C)),i.push(.02+.067*d+E*b*.59+.009*He(7*I+d),.05+.89*I-.017*T)})}m(v,u,c,A,!1);let w=v(.3+.047*He(17*d)),B=u+p;d%2===0&&m(g=>w.clone().add(ve(Mt(B)*1.29*g+f*He(7*g)*g,0,He(B)*1.29*g+.08*He(5*g))),B,.178,.287,!0)});let l=s.finish("Exposed tree roots");return o&&(l.geometry.setAttribute("uv",new _e(i,2)),l.material.map=o),l}var e2=[.12,.42,.68,.88,.99,1,.86,.4],t2=[.1,.42,.74,.93,.97,.78,.46,.02];function PA(e,t,n,o,s,i,a,l,u,h=!1){let A=h?e2:t2,c=A.length-1;e.grid(c,4,(f,p,d,v)=>{let m=2*f-1,w=Math.abs(m),B=h?0:.05*He(p*23+u)+.04*He(p*37+m*2),g=A[v]*(1+B*w),y=p*p*p,b=h?p+y*(.05*w-.075*(1-w)**2+.02*He(m*7+u)):p-.03*w*p,r=h?(.52*m*m*g+p*p)*.64+y*(.1*He(m*4+u)-.16*w*w)+.06*He(u*3)*m:(.3*w*g+p*p)*.64+.1*w*He(p*15+u+m*2)*g,x=n.clone().addScaledVector(o,b).addScaledVector(s,m*g).addScaledVector(i,r);t(e.point(x,m0(a,l,p),(h?.98+.05*m:1.04-.09*m-.05*w)*(.78+.3*p)),m,p,h?85:42,u)},[4,h?5:4])}var o2=new At,n2=new At,m0=(e,t,n)=>o2.set(e).lerp(n2.set(t),Math.min(1,n*1.55)),HA=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function r2(e,t,n,o,s,i,a,l,u,h){e.grid(HA.length-1,2,(A,c,f,p)=>{let[d,v]=HA[p],m=2*A-1,w=f===1?Math.max(0,d):d,B=.2*He(Fr*Math.max(0,d))-.17*d*d,g=n.clone().addScaledVector(s,a*w).addScaledVector(o,a*v*m).addScaledVector(i,a*(B-.24*v*Math.abs(m)));t(e.point(g,m0(l,u,.18+.62*v*Math.abs(m)+.3*Math.max(0,d)),(f===1?1.26:.88+.14*m)*(.86+.12*Mt(h*5))),m,Math.max(0,d),42,h)},[2,3])}function a2(e,t,n,o,s,i,a,l=5){let u=o.clone().normalize(),h=ve(0,1,0).cross(u).normalize(),A=u.clone().cross(h);for(let f=0;f<l;f++){let p=bt*f/l+a,d=s*(l===5?.54:.31),v=h.clone().multiplyScalar(Mt(p)).addScaledVector(A,He(p)).multiplyScalar(s*(1+.13*He(f*13+a))),m=A.clone().multiplyScalar(Mt(p)*d).addScaledVector(h,-He(p)*d);PA(e,t,n,v,m,u.clone().multiplyScalar(s*(.39+.26*Mt(5*f+a))),...i,a+f*2.4,!0)}let c=(f,p,d)=>n.clone().addScaledVector(u,s*p).addScaledVector(h,s*d*Mt(f)).addScaledVector(A,s*d*He(f));e.grid(3,8,(f,p)=>{let d=f*bt;t(e.point(c(d,.02+.17*He(Fr*.5*p),.19*Mt(Fr*.5*p)),m0(10115614,15905340,p),.78+.36*p+.1*He(d)),2*f-1,p,127,a)},[2,3]);for(let f=0;f<11;f++){let p=f*bt/11+a,d=.17+.05*He(f*7),v=.27+.04*Mt(f*5+a),m=e.point(c(p,d-.03,v-.045),14257954,.9),w=e.point(c(p-.13,d+.02,v),16764764,1),B=e.point(c(p+.13,d+.02,v),15773754,1),g=e.point(c(p,d+.05,v+.045),16770442,1.1);e.face(m,w,B,g,!1)}}function GA(){let e=zr({lod:!0}),t=[],n=(i,a,l,u,h)=>t.push(i,a,l,u,h),o=[14268539,16773589],s=[12546915,15314325];for(let[i,a,l,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=ve(i,1.137,-8.051+.034*He(u));for(let c=0;c<18;c++){let f=u+c*2.4,p=.095+.07*(.5+.5*He(c*4+u)),d=ve(p*He(f)+l*.5,a*(.48+.48*Mt(c*3.7))+.055,p*Mt(f)-.042),v=A.clone().addScaledVector(d,.31);e.tube(A,v,.0038,.0024,6844732,4,!1);let m=.029+.012*(.5+.5*He(c*2.3+u));PA(e,n,v,d,ve(m*Mt(f),.012*He(c),-m*He(f)),ve(.002,-.105,-.029),c%3?4807993:4875079,c%3?9281112:9218677,f)}for(let c of h){let f=A.clone().add(ve(l*.36+.055*Mt(c),.141,-.06+.033*He(c))),p=f.clone().add(ve(.073*He(c)+l,a+.053*Mt(4*c),-.084+.063*Mt(c)));e.tube(A,f,.004,.003,7963731,5,!1),e.tube(f,p,.003,.002,9543773,5,!1),sA(e,f,c,.017,.054,.083,5598023,10200425,.019);let d=u===3||u===5||u===7||u===15;a2(e,n,p,ve(.72*He(c),.61+.44*He(3*c),-.87),.037+.011*Mt(7*c),d?s:o,c,d?5:8)}}for(let[i,a,l,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=c=>ve(i+l*c+.024*He(c*6+i*4),1.205+.035*He(Fr*Math.min(1,c*5))-a*c,-8.185-.095*Math.min(1,c*5)-.012*He(c*7+i*9)),A=h(0);for(let c=1;c<=u;c++){let f=c/u,p=h(f),d=c*2.4+i*31,v=c%2?1:-1;e.tube(A,p,.0034-.0016*f,.0032-.0018*f,7039551,4,!1);let m=(.066-.026*f)*(1+.16*He(d)),w=v*(.62+.34*He(d*1.7))*(1-.45*(c===u)),B=ve(Mt(w),-He(w),.16*He(d*2.3)).normalize(),g=ve(.25*v*Mt(d),.34+.16*He(d*3),-1).normalize(),y=g.clone().cross(B).normalize();y.y>0&&y.negate();let b=p.clone().addScaledVector(B,v*(.026-.012*f)).add(ve(0,.006,-.012-.006*He(d)));r2(e,n,b,B,y,g,m,f>.8?6586943:c%2?2902581:4088640,f>.8?11846760:c%2?6061385:9415004,d),A=p}}return _A(e,t)}function UA(){let e=zr({lod:!0}),t=5260085,n=8743241;function o(A,c,f,p,d,v,m,w=0){let B=[];for(let y of[-1,1])for(let b of[-1,1])for(let r of[-1,1]){let x=b*d*.5,E=r*v*.5;B.push(ve(A+y*p*.5,c+x*Mt(w)-E*He(w),f+E*Mt(w)+x*He(w)))}function g(y,b,r,x,E){let I=e.point(B[y],m,E),C=e.point(B[b],m,E);e.face(I,C,e.point(B[r],m,E),e.point(B[x],m,E))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let s=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let c of[-1,1]){let f=A+c*.857,p=2.815+.011*He(6*f);for(let d=0;d<5;d++){let v=d*13+f,m=f+(d-2)*.099,w=p+.009*Mt(v*4),B=1.277+.012*He(v*7);o(m,w+B*.5,-7.854,.097,B,.061,s[(d+(c===1?2:0))%5]);for(let g=0;g<7;g++){let y=m+.043*He(7*g+v),b=w+(g%2?1.276:0),r=(g%2?-1:1)*(.062+.057*He(3*g+v)),x=-7.8856,E=e.point(ve(y-.008,b,x),11442037),I=e.point(ve(y+.006,b,x),11836280);e.face(E,I,e.point(ve(y+.003,b+r,x),9011560))}}for(let d of[.19,1.071]){let v=p+d;o(f,v,-7.901,.5,.079,.039,7633766),o(f,v+.038,-7.926,.5,.009,.009,10921346),o(f-c*.117,v,-7.926,.31,.028,.011,t),e.tube(ve(f-c*.267,v-.038,-7.92),ve(f-c*.267,v+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(f-c*m,v,-7.935,.01,.01,.005,10059869,0,4)}}let i=xs.x;for(let A of[-1,1]){let c=i+.643*A;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-xs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let c=i+(A-4.5)*.165,f=.011*Mt(A*1.35)-.016*He(A*Fr/9);o(c,xs.y+f*.4,xs.z,.163,.044,.598+.016*He(A*3),[8744275,9599835,9008734][A%3],-xs.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);let a=2.377,l=-8.098,u={x:a,z:l,plate:e.mark().vertex};o(a,2.027,-7.824,.105,.239,.064,t),u.arm=e.mark().vertex,o(a,2.082,-7.962,.032,.034,.341,t),e.tube(ve(a,2.08,l),ve(a,1.961,l),.012,.012,t),u.hood=e.mark().vertex,e.tube(ve(a,1.89,l),ve(a,1.993,l),.167,.029,6969410,8),u.glass=e.mark().vertex,e.tube(ve(a,1.626,l),ve(a,1.895,l),.096,.126,14797206,8),u.cage=e.mark().vertex;for(let A=0;A<8;A++){let c=A*Fr/4;e.tube(ve(a+.096*Mt(c),1.627,l+.096*He(c)),ve(a+.126*Mt(c),1.89,l+.126*He(c)),.009,.009,t,5)}u.foot=e.mark().vertex,e.tube(ve(a,1.581,l),ve(a,1.645,l),.048,.119,t,8),u.end=e.mark().vertex;let h=e.finish("Weathered shutters, rain board and lantern");return h.material.userData.lantern=u,h}var Bi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],WA=[3.215,3.375],s2=.112;var pn=e=>e.toFixed(4),OA=({foot:e,lean:t})=>`vec2(${pn(e[0])}, ${pn(e[2])}) + vec2(${pn(t[0])}, ${pn(t[1])}) * (p.y - ${pn(e[1])})`,qA=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${OA(Bi[1])} : ${OA(Bi[0])}); float r = length(d), up = p.y - (second > .5 ? ${pn(Bi[1].ground)} : ${pn(Bi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${pn(s2)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${pn(WA[0])}, p.y) * step(p.y, ${pn(WA[1])}) * smoothstep(.081, .085, r);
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
`;var Ii=1e-4,Ar=48;function VA(e,t){let n=new Int16Array(e*4);for(let o=0;o<e;o++)n[o*4+3]=1;return t.forEach(({ids:o,at:s},i)=>{let a=o.map(s),l=0,u=0;for(let[B,g]of a)l=Math.max(l,B),u=Math.max(u,g);let h=new Float32Array(Ar).fill(-1),A=new Float32Array(Ar).fill(9),c=new Float32Array(Ar).fill(-9),f=(B,g)=>Math.min(Ar-1,Math.max(0,Math.floor(B/g*Ar)));for(let[B,g]of a){let y=f(B,l),b=f(g,u);h[y]=Math.max(h[y],g),A[b]=Math.min(A[b],B),c[b]=Math.max(c[b],B)}let p=B=>B.map((g,y)=>{let b=[B[y-1],g,B[y+1]].filter(r=>r!==void 0&&Math.abs(r-g)<.03);return b.reduce((r,x)=>r+x,0)/b.length}),d=p(h),v=p(A),m=p(c),w=(B,g,y)=>{let b=Math.min(Ar-1,Math.max(0,g/y*Ar-.5)),r=Math.floor(b),x=Math.min(Ar-1,r+1);return Math.abs(B[r]-B[x])>.05?B[f(g,y)]:B[r]+(B[x]-B[r])*(b-r)};a.forEach(([B,g],y)=>{let b=Math.max(0,Math.min(w(d,B,l)-g,B-w(v,g,u),w(m,g,u)-B)),r=o[y]*4;n[r]=B/Ii,n[r+1]=g/Ii,n[r+2]=b/Ii,n[r+3]=i+2})}),n}var i2=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${qA}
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
`;function KA(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,s)=>{t?.call(e,o,s),o.uniforms.uTimber=vo(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ii}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+i2+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Hr,cos:Qa,PI:JA,min:Nr,max:Pr,abs:Ra,hypot:p0,asin:c2,floor:l2}=Math,g0=JA*2,ka=(e,t,n)=>{let o=Nr(1,Pr(0,(n-e)/(t-e)));return o*o*(3-2*o)},Jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},f2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ci=e=>{let t=Nr(21.9999,Pr(0,(e+2.75)/.25)),n=l2(t),o=t-n,s=h=>f2[Nr(22,Pr(0,h))],[i,a,l,u]=[s(n-1),s(n),s(n+1),s(n+2)];return a+.5*o*(l-i+o*(2*i-5*a+4*l-u+o*(3*(a-l)+u-i)))},ur=[[.6,.57,.49],[.68,.62,.52]],v0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...ur],[-1.256,-.09,.02,...ur],[-.844,.06,-.04,...ur],[-.378,-.03,.03,...ur],[-.187,.08,.02,...ur],[.529,-.05,-.04,...ur],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...ur],[2.023,.02,-.05,...ur],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Ln={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},A2=(e,t,n)=>{let o=e-Jt.mid[0],s=n-Jt.mid[1],i=o*Jt.along[0]+s*Jt.along[1];return[i,o*Jt.across[0]+s*Jt.across[1]-Jt.off,t-Ci(i)]},Si=(e,t,n)=>[Jt.mid[0]+e*Jt.along[0]+(t+Jt.off)*Jt.across[0],n+Ci(e),Jt.mid[1]+e*Jt.along[1]+(t+Jt.off)*Jt.across[1]];function XA(e,t){let n=e.attributes.position,o=n.count,s=new Uint8Array(o),i=new Uint8Array(o*4).fill(255),a=[];for(let l=0;l<o;l++){let[u,h,A]=A2(n.getX(l),n.getY(l),n.getZ(l));if(Ra(u)>2.6||A<-.2||A>.075||Ra(h)>.11)continue;let c=v0[0];for(let g of v0)Ra(g[0]-u)<Ra(c[0]-u)&&(c=g);let f=Ra(u-c[0]),p=t(l),d=u>2.262||u<-2.475,v=(!p||d)&&p0(h,A)<(d?.024:.0175),m=!p&&f<.034&&A>.004;if(v||m){s[l]=1;let g=Nr(1,.0028/Pr(1e-4,p0(h,A))),y=f<(d?.3:.17)?c[0]+Math.sign(u-c[0])*Nr(f,.016):u;n.setXYZ(l,...Si(y,h*g,A*g))}else{let g=(1-ka(.013,.062,f))*(1-ka(-.08,-.165,A));if(g>0){let y=Pr(-Ln.nip,Nr(Ln.nip,h*.16));n.setXYZ(l,...Si(u,h+(y-h)*g,A))}}!p&&f<(Ra(u)>2.45?.07:.3)&&a.push(l);let w=Pr((1-ka(.03,.046,f))*(1-ka(-.078,-.112,A)),s[l]?1:1-ka(.018,.03,p0(h,A)));if(w<=0||f>.3)continue;let B=c[h>0?3:4];for(let g=0;g<3;g++)i[l*4+g]=255*Math.sqrt(B[g]);i[l*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ue(i,4,!0)),n.needsUpdate=!0,{strays:a,gone:s,thin:l=>{let u=l.array,h=[];for(let A=0;A<u.length;A+=3)s[u[A]]&&s[u[A+1]]&&s[u[A+2]]||h.push(u[A],u[A+1],u[A+2]);return new Ue(new u.constructor(h),1)}}}var YA=0,jA=1,u2=2,d2=3;function h2(){let e=mi(),t=Ln.r,n=a=>{let l=a?14:6;v0.forEach(([A,c,f],p)=>{e.id=p;let d=1+.05*Hr(p*5.1),v=Qa(c),m=Hr(c),w=Qa(f),B=Hr(f);e.shift=([b,r,x])=>{let E=b*v-x*m,I=b*m+x*v;return Si(A+E,r*w-I*B,r*B+I*w+Ci(A)-Ci(A+E))};let g=Ln.head*d,y=a?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[Ln.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[Ln.crotch,t]];e.net(y.length-1,l,(b,r,x,E)=>{let[I,C]=y[E],Q=b*g0;e.put([C*Qa(Q),C*Hr(Q),I],b,I,YA)}),a&&e.net(3,l,(b,r,x,E)=>{let I=b*g0,C=t+[2e-4,.001,.001,2e-4][E];e.put([C*Qa(I),C*Hr(I),[.0108,.011,.0182,.0184][E]],b,E/3,u2)});for(let b of[-1,1]){let r=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],x=(E,I)=>{let C=Ln.crotch+(Ln.foot*d-Ln.crotch)*E,Q=t*(1-.1*E)*(E>.9?Math.sqrt(Pr(.1,1-((E-.9)/.108)**2)):1),R=.004+.003*ka(.55,1,E),T=c2(Nr(.94,.003/Q)),M=T+(JA-2*T)*I;return[Q*Qa(M),b*(R+Q*Hr(M)-.003),C]};e.net(r.length-1,a?10:4,(E,I,C,Q)=>e.put(x(r[Q],E),.5+b*(.05+.4*E),x(r[Q],E)[2],YA)),e.net(r.length-1,1,(E,I,C,Q)=>e.put(x(r[Q],E),E,x(r[Q],E)[2],jA)),a&&e.net(1,10,(E,I)=>{let C=x(1,E),Q=x(1,.5);e.put(I?[0,(C[1]+Q[1])/2,C[2]-8e-4]:C,E,I,jA)})}}),e.shift=A=>A,e.id=20;let u=a?150:40,h=a?9:4;e.net(u,h,(A,c)=>{let f=Jt.end*(2*c-1),p=A*g0;e.put(Si(f,Jt.r*Qa(p),Jt.r*Hr(p)),A,f,d2)})};n(!0);let o=e.index.length;n(!1);let s=e.mesh("","",null,"","").geometry,i=s.index.array;return{geometry:s,near:new Ue(i.slice(0,o),1),far:new Ue(i.slice(o),1)}}var m2=`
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
`;function $A(e){let{geometry:t,near:n,far:o}=h2(),s=new ft({side:lt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),s.name="line-pegs",e(s);let i=s.onBeforeCompile,a=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(u,h)=>{i.call(s,u,h),u.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),u.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+m2+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},s.customProgramCacheKey=()=>a()+"|line-pegs";let l=new Ce(t,s);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Mi=.5,dr=8;function p2(e,t,n){let[o,s,i]=t,a=Array.from({length:Math.ceil((n-s)/Mi)},()=>[]);for(let c=0;c<e.count;c++){let f=e.getY(c);if(f<=s||f>=n)continue;let p=e.getX(c),d=e.getZ(c);Math.hypot(p-o,d-i)<4&&a[Math.floor((f-s)/Mi)]?.push(p,d)}let l=[],u=o,h=i,A=1;return a.forEach((c,f)=>{for(let p=0;p<4;p++){let d=[];for(let w=0;w<c.length;w+=2)Math.hypot(c[w]-u,c[w+1]-h)<A*1.45+.08&&d.push(c[w],c[w+1]);if(d.length<16)return;let v=w=>{let B=d.filter((g,y)=>y%2===w).sort((g,y)=>g-y);return(B[Math.floor(B.length*.03)]+B[Math.floor(B.length*.97)])/2};u=v(0),h=v(1);let m=[];for(let w=0;w<d.length;w+=2)m.push(Math.hypot(d[w]-u,d[w+1]-h));A=m.sort((w,B)=>w-B)[m.length>>1]}l.push([u,s+(f+.5)*Mi,h,A])}),l}function ZA(e,t,n){let o=p2(e,t,n);if(o.length<4)return null;let[s,i]=[o[0],o[o.length-1]];o.unshift([s[0],s[1]-1,s[2],s[3]*1.15]),o.push([i[0],i[1]+Mi,i[2],i[3]*.8]);let a=[],l=[];return o.forEach(([u,h,A,c],f)=>{for(let p=0;p<dr;p++){let d=p/dr*Math.PI*2;if(a.push(u+c*Math.cos(d),h,A+c*Math.sin(d)),!f)continue;let v=(f-1)*dr+p,m=(f-1)*dr+(p+1)%dr;l.push(v,v+dr,m,m,v+dr,m+dr)}}),t1("Trunk shade",a,l)}function e1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],s=new Set;for(let{patch:h,binding:A}of e){let{nx:c,ny:f}=h,p=n.length/3,d=new Set;for(let{id:v,keys:m,blend:w}of A)s.add(v),w>.3&&d.add(m[0]);n.push(...h.rest);for(let v=0;v<f-1;v++)for(let m=0;m<c-1;m++){let w=v*c+m;d.has(w)&&o.push(p+w,p+w+c,p+w+1,p+w+1,p+w+c,p+w+c+1)}}let i=t.length/3,a=[[],[]],l=1/0,u=-1/0;for(let h=0;h<i;h++)l=Math.min(l,t[h*3]),u=Math.max(u,t[h*3]);for(let h=0;h<i;h++){let A=t[h*3];!s.has(h)&&(A-l<.16||u-A<.16)&&a[A-l<.16?0:1].push(h)}for(let h of a){if(h.length<8)continue;let A=B=>{let g=h.map(y=>t[y*3+B]).sort((y,b)=>y-b);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[c,f]=A(0),[,,p,d]=A(1),[v,m]=A(2),w=n.length/3;for(let B of[p,d])n.push(c,B,v,f,B,v,f,B,m,c,B,m);for(let B=0;B<4;B++){let g=(B+1)%4;o.push(w+B,w+B+4,w+g,w+g,w+B+4,w+g+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return t1("Laundry shade",n,o)}function t1(e,t,n){let o=new at;o.setAttribute("position",new _e(t,3)),o.setIndex(n);let s=new Ce(o,new ft({colorWrite:!1,depthWrite:!1,side:lt}));return s.name=e,s.castShadow=!0,s.userData.shadowStatic=!0,s}function o1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var n1=`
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
`;var Qo={};Qo.supported=!0;Qo.ready=Promise.resolve();function Mo(e){if(!e)throw new Error("Assertion failed")}function Qi(e){return(e&1)!==0?~(e>>>1):e>>>1}Qo.decodeVertexBuffer=(e,t,n,o,s)=>{Mo(o[0]===160||o[0]===161);let i=o[0]&15,a=Math.min(8192/n&-16,256),l=new Uint8Array(a*n),u=i===0?n:n+n/4,h=o.length-u,A=o.slice(h,h+n),c=i===0?null:o.slice(h+n,h+u),f=1,p=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let v=0;v<t;v+=a){let m=Math.min(t-v,a),w=(m+15&-16)>>>4,B=(w+3&-4)>>>2,g=f;f+=i===0?0:n/4,l.fill(0);for(let y=0;y<n;y++){let b=y*m,r=i===0?0:o[g+(y>>>2)]>>>((y&3)<<1)&3;if(r===2)continue;if(r===3){l.set(o.subarray(f,f+m),b),f+=m;continue}let x=f;f+=B;for(let E=0;E<w;E++){let I=o[x+(E>>>2)]>>>((E&3)<<1)&3,C=p[i===0?0:r+1][I],Q=b+(E<<4);if(C!==0)if(C===1){let R=f;f+=2;for(let T=0;T<16;T++){let M=T&7,S=o[R+(T>>>3)]>>>M&1;S===1&&(S=o[f++]),l[Q+T]=S}}else if(C===2){let R=f;f+=4;for(let T=0;T<16;T++){let M=6-((T&3)<<1),S=o[R+(T>>>2)]>>>M&3;S===3&&(S=o[f++]),l[Q+T]=S}}else if(C===4){let R=f;f+=8;for(let T=0;T<16;T++){let M=4-((T&1)<<2),S=o[R+(T>>>1)]>>>M&15;S===15&&(S=o[f++]),l[Q+T]=S}}else l.set(o.subarray(f,f+16),Q),f+=16}}for(let y=0;y<m;y++){let b=v+y;for(let r=0;r<n;r+=4){let x=i===0?0:c[r>>>2]&3;if(Mo(x!==3),x===0)for(let E=r;E<r+4;E++){let I=Qi(l[E*m+y]),C=A[E]+I&255,Q=b*n+E;e[Q]=A[E]=C}else if(x===1)for(let E=r;E<r+4;E+=2){let I=Qi(l[E*m+y]+(l[(E+1)*m+y]<<8)),C=A[E]+(A[E+1]<<8);C=C+I&65535;let Q=b*n+E;e[Q]=A[E]=C&255,e[Q+1]=A[E+1]=C>>>8}else if(x===2){let E=r,I=l[E*m+y]+(l[(E+1)*m+y]<<8)+(l[(E+2)*m+y]<<16)+(l[(E+3)*m+y]<<24),C=A[E]+(A[E+1]<<8)+(A[E+2]<<16)+(A[E+3]<<24),Q=c[r>>>2]>>>4;C=C^(I>>>Q|I<<32-Q);let R=b*n+E;e[R]=A[E]=C&255,e[R+1]=A[E+1]=C>>>8&255,e[R+2]=A[E+2]=C>>>16&255,e[R+3]=A[E+3]=C>>>24}}}}let d=Math.max(u,i===0?32:24);if(Mo(f==o.length-d),s==="OCTAHEDRAL"){Mo(n===4||n===8);let v=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),m=n===4?127:32767;for(let w=0;w<4*t;w+=4){let B=v[w+0],g=v[w+1],y=v[w+2];B/=y,g/=y;let b=1-Math.abs(B)-Math.abs(g),r=Math.max(-b,0);B-=B>=0?r:-r,g-=g>=0?r:-r;let x=m/Math.hypot(B,g,b);v[w+0]=Math.round(B*x),v[w+1]=Math.round(g*x),v[w+2]=Math.round(b*x)}}else if(s==="QUATERNION"){Mo(n===8);let v=new Int16Array(e.buffer);for(let m=0;m<4*t;m+=4){let w=v[m+3],B=w&3,g=Math.SQRT1_2/(w|3),y=v[m+0]*g,b=v[m+1]*g,r=v[m+2]*g,x=Math.sqrt(Math.max(0,1-y**2-b**2-r**2));v[m+(B+1)%4]=Math.round(y*32767),v[m+(B+2)%4]=Math.round(b*32767),v[m+(B+3)%4]=Math.round(r*32767),v[m+(B+0)%4]=Math.round(x*32767)}}else if(s==="EXPONENTIAL"){Mo((n&3)===0);let v=new Int32Array(e.buffer),m=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let B=v[w],g=B>>24,y=B<<8>>8;m[w]=2**g*y}}else if(s==="COLOR"){Mo(n===4||n===8);let v=(1<<n*2)-1,m=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let B=0;B<t*4;B+=4){let g=m[B+0],y=w[B+1],b=w[B+2],r=m[B+3],E=(1<<31-Math.clz32(r)+1)-1,I=g+y-b,C=g+b,Q=g-y-b,R=r&E>>1;R=R<<1|R&1;let T=v/E;m[B+0]=Math.round(I*T),m[B+1]=Math.round(C*T),m[B+2]=Math.round(Q*T),m[B+3]=Math.round(R*T)}}};function Ut(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Qo.decodeIndexBuffer=(e,t,n,o)=>{Mo(o[0]===225),Mo(t%3===0),Mo(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let i=t/3,a=1,l=a+i,u=o.length-16;function h(){let m=0;for(let w=0;;w+=7){let B=o[l++];if(m|=(B&127)<<w,B<128)return m}}let A=0,c=0,f=new Uint32Array(32),p=new Uint32Array(16);function d(m){return c+=Qi(m)}let v=0;for(let m=0;m<i;m++){let w=o[a++],B=w>>>4,g=w&15;if(B<15){let y=f[(B<<1)+0],b=f[(B<<1)+1],r=-1;if(g===0)r=A++,Ut(p,r);else if(g<13)r=p[g];else if(g===13)r=--c,Ut(p,r);else if(g===14)r=++c,Ut(p,r);else if(g===15){let x=h();r=d(x),Ut(p,r)}Ut(f,b),Ut(f,r),Ut(f,r),Ut(f,y),s[v++]=y,s[v++]=b,s[v++]=r}else{let y=-1,b=-1,r=-1;if(g<14){let x=o[u+g],E=x>>>4,I=x&15;y=A++,E===0?b=A++:b=p[E-1],I===0?r=A++:r=p[I-1],Ut(p,y),E===0&&Ut(p,b),I===0&&Ut(p,r)}else{let x=o[l++];x===0&&(A=0);let E=x>>>4,I=x&15;g===14?y=A++:y=d(h()),E===0?b=A++:E===15?b=d(h()):b=p[E-1],I===0?r=A++:I===15?r=d(h()):r=p[I-1],Ut(p,y),(E===0||E===15)&&Ut(p,b),(I===0||I===15)&&Ut(p,r)}Ut(f,y),Ut(f,b),Ut(f,b),Ut(f,r),Ut(f,r),Ut(f,y),s[v++]=y,s[v++]=b,s[v++]=r}}};Qo.decodeIndexSequence=(e,t,n,o)=>{Mo(o[0]===209),Mo(n===2||n===4);let s;n===2?s=new Uint16Array(e.buffer):s=new Uint32Array(e.buffer);let i=1;function a(){let u=0;for(let h=0;;h+=7){let A=o[i++];if(u|=(A&127)<<h,A<128)return u}}let l=new Uint32Array(2);for(let u=0;u<t;u++){let h=a(),A=h&1,c=Qi(h>>>1);s[u]=l[A]+=c}};Qo.decodeGltfBuffer=(e,t,n,o,s,i)=>{let a={ATTRIBUTES:Qo.decodeVertexBuffer,TRIANGLES:Qo.decodeIndexBuffer,INDICES:Qo.decodeIndexSequence};Mo(a[s]!==void 0),a[s](e,t,n,o,i)};Qo.decodeGltfBufferAsync=(e,t,n,o,s)=>{let i=new Uint8Array(e*t);return Qo.decodeGltfBuffer(i,e,t,n,o,s),Promise.resolve(i)};function r1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!g2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function g2(e,t){return t.every((n,o)=>{let s=t[(o+1)%t.length];return(s[0]-n[0])*(e[1]-n[1])-(s[1]-n[1])*(e[0]-n[0])>=-1e-7})}var a1=`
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
`;var Ri=`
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
`;var ys={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var x2=1.5,s1=[378,137],i1=[.85,.15],y2=2.35,w2=[31,47,71],ki=e=>e.toFixed(5),E2="float skyRate(float v){ float r = "+ki(ys.rateStops[0][1])+`;
`+ys.rateStops.slice(1).map(([e,t],n)=>{let[o]=ys.rateStops[n];return` r = mix(r, ${ki(t)}, clamp((v - ${ki(o)}) / ${ki(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,x0=`uniform float uSkyShift, uSkyNear;
`+E2+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,y0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Ti=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],c1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,b2=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,B2=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${c1(Ti[0][1])};
  ${Ti.slice(1).map(([e,t],n)=>`c = mix(c, ${c1(t)}, clamp((t - ${Ti[n][0].toFixed(2)}) / ${(e-Ti[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function l1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:s,visibleSunOn:i,billow:a=!0,still:l=!1}){let u=new Ce(new cr(2900,48,32),new ft({side:t0,fog:!1,depthWrite:!1}));u.material.defines={USE_UV:""};let h={value:0};u.material.onBeforeCompile=M=>{M.uniforms.uAirTile=mn.air,M.uniforms.uAirDrift=h,M.uniforms.uVisibleSun=s,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=b2+B2+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},u.material.customProgramCacheKey=()=>"sky-dome",u.renderOrder=2,e.add(u);let A=new Dn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M)});n&&(A.userData.halved=!0),A.colorSpace=Ao,A.wrapS=ps;let c={value:0},f={value:0},p={value:new j},d=null;a&&(d=new Dn().load("./sky_billow.png?v="+t),d.wrapS=ps,d.wrapT=kn,d.minFilter=Pt,d.generateMipmaps=!1);let v=2500,m=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),B=v*.747*(m-w),g=new ft({map:A,side:t0,fog:!1,depthWrite:!1,transparent:!0});g.onBeforeCompile=M=>{M.uniforms.uVisibleSun=s,M.uniforms.uVisibleSunOn=i,M.uniforms.uSkyShift=c,M.uniforms.uSkyNear=f,d&&(M.uniforms.uSkyBillow=p,M.uniforms.uSkyBillowMap={value:d}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=Ri+`varying vec3 vSkyDirection;
`+x0+y0+(d?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let y=new Ce(new Gt(v,v,B,96,1,!0),g);y.position.y=v*.747*w+B/2,y.renderOrder=-2,y.onBeforeRender=(M,S,k)=>{let _=k.matrixWorld.elements;f.value=1-St.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(y);let b=u.geometry.index.array,r=u.geometry.parameters.widthSegments*6,x=13.5*r,E=b.slice(x,x+2*r);b.copyWithin(x,x+2*r),b.set(E.subarray(r),b.length-2*r),b.set(E.subarray(0,r),b.length-r),u.material.onBeforeRender=(M,S,k,_)=>{let L=k.matrixWorld.elements,F=0;if(A.version&&y.visible&&g.visible&&g.opacity===1&&y.layers.test(k.layers)&&k.isPerspectiveCamera&&k.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let D=k.projectionMatrix.elements;F=L[13]<0||D[2]||D[6]?1:2}_.setDrawRange(0,_.index.count-r*F)};let I=0,C=Math.PI*2,Q=y2*ys.billowPeak/Math.sqrt(1.5);function R(M){I=M;let S=i1[0]*Math.sin(C*I/s1[0])+i1[1]*Math.sin(C*I/s1[1]);c.value=x2/360*S,h.value=I/9e3,p.value.set(...w2.map(k=>Q*Math.sin(C*I/k)))}function T(M){l||R(I+M)}return{panoTex:A,billowTex:d,dome:u,band:y,shift:c,near:f,update:T,setTime:R,get t(){return I}}}var Fn=.02,Ta=9.8,f1=new j(.84,.24,.485).normalize(),I2=`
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
  }`,C2=`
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
  }`,A1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,S2=`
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
  }`,M2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${A1}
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
  }`,Q2=`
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
  }`,R2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,k2=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,T2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,D2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${A1}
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
  }`;function u1({scene:e,camera:t,rand:n=Math.random}){let o=(oe,$)=>oe+($-oe)*n(),s=0,i=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:f1},uSea:{value:Fn},uWet:{value:1}},$=new Ce(new at,new Ft({uniforms:oe,vertexShader:I2,fragmentShader:C2,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,leap:null}}),a=i[0].mesh,l=!1;function u(oe){oe.material.map&&(oe.material.map.colorSpace=Ao);for(let $ of i)$.mesh.geometry=oe.geometry,$.u.uMap.value=oe.material.map;l=!0}let h=new Gt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:f1},uC:{value:new j}},$=new Ce(h,new Ft({uniforms:oe,vertexShader:S2,fragmentShader:M2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1}}),c=new di(.5,40).rotateX(-Math.PI/2),f=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},$=new Ce(c,new Ft({uniforms:oe,vertexShader:T2,fragmentShader:D2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1,r:.5}}),p=new So(1,1),d=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},$=new Ce(p,new Ft({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:k2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:oe,t0:-1e9,life:1.3,p:new j,size:.4}}),v=160,m=new at,w=new Float32Array(v*12),B=[];for(let oe=0;oe<v;oe++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let $=oe*4;B.push($,$+1,$+2,$,$+2,$+3)}m.setAttribute("position",new Ue(w,3)),m.setIndex(B),m.userData.dynamic=!0;let g=new Ue(new Float32Array(v*12),3),y=new Ue(new Float32Array(v*12),3),b=new Ue(new Float32Array(v*4).fill(-1e9),1),r=new Ue(new Float32Array(v*4),1);m.setAttribute("aP0",g),m.setAttribute("aV0",y),m.setAttribute("aT0",b),m.setAttribute("aSize",r);let x={uT:{value:0},uPx:{value:.001},uSea:{value:Fn}},E=new Ce(m,new Ft({uniforms:x,vertexShader:Q2,fragmentShader:R2,transparent:!0,depthWrite:!1,side:lt,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let I=0,C=-1;function Q(oe,$,Z,pe=s){let ue=I;I=(I+1)%v;for(let le=ue*4;le<ue*4+4;le++)g.setXYZ(le,oe.x,oe.y,oe.z),y.setXYZ(le,$.x,$.y,$.z),b.setX(le,pe),r.setX(le,Z);g.needsUpdate=y.needsUpdate=b.needsUpdate=r.needsUpdate=!0,C=Math.max(C,pe+1.7)}let R=null,T=0,M=[-1e9,-1e9,-1e9,-1e9];function S(oe){R=oe}let k=oe=>oe.reduce(($,Z)=>s-Z.t0>Z.life?Z:s-$.t0>s-Z.t0?$:Z,oe[0]),_=new j,L=new j;function F(oe,$,Z,pe,ue=0){let le=Z?1+.6*ue:.45,me=Z?.8:.4,he=k(A);he.t0=s,he.life=me,he.mesh.position.set(oe,Fn-.01,$),he.mesh.visible=!0,he.u.uR0.value=Z?.08:.04,he.u.uR1.value=Z?.15*le:.08,he.u.uH.value=Z?o(.4,.52)*le:o(.22,.3),he.u.uSeed.value=n(),he.u.uC.value.set(oe,Fn,$);let ze=k(f);ze.t0=s,ze.life=Z?3.2:2,ze.r=Z?.55*le:.3,ze.mesh.position.set(oe,Fn+.004,$),ze.mesh.visible=!0,ze.u.uSeed.value=n(),ze.u.uC.value.set(oe,Fn,$);let Le=Math.round(Z?o(22,34)*Math.min(le,1.4):o(8,12)),Te=he.u.uR1.value;for(let ie=0;ie<Le;ie++){let ge=o(0,Math.PI*2),ae=o(55,80)*Math.PI/180,ne=Z?o(1.5,3):o(1.1,2.2);_.set(oe+Math.cos(ge)*Te*.8,Fn+o(.02,.12),$+Math.sin(ge)*Te*.8),L.set(Math.cos(ge)*Math.cos(ae)*ne+pe.x*.15,Math.sin(ae)*ne,Math.sin(ge)*Math.cos(ae)*ne+pe.z*.15),Q(_,L,o(.015,.03),s+(Z?.06:0)+o(0,.05))}if(Z)for(let ie=0;ie<3;ie++){let ge=k(d);ge.t0=s+.05*ie,ge.life=o(1,1.5),ge.size=o(.35,.6)*le,ge.p.set(oe+o(-.15,.15),Fn+o(.1,.25),$+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(R){let ie=T;T=(T+1)%4,R[ie].set(oe,$,0,Z?1:.6),M[ie]=s}}let D=new jt,z=new jt,N=new st,P=new j(0,1,0),H=new j(0,0,1),U=new j,G=new j,W=new j;function V(oe,$,Z=o(0,Math.PI*2)){let pe=l&&i.find(Ie=>!Ie.leap);if(!pe)return!1;let ue=o(.5,.66),le=o(.4,.75),me=.55*ue,he=le+me,ze=Math.sqrt(2*he/Ta),Le=2*ze,Te=Ta*ze,ie=o(1.7,2.6),ge=ie/Le,ae=(Te-Math.sqrt(Te*Te-2*Ta*me))/Ta,ne=n()<.55?o(.6,1):o(0,.3);return pe.leap={t0:s,L:ue,dur:Le,vy:Te,vh:ge,dir:new j(Math.cos(Z),0,Math.sin(Z)),x0:oe,z0:$,depth:me,tOut:ae,tIn:Le-ae,roll:(n()<.5?-1:1)*(.15+.75*ne),slap:ne,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},pe.mesh.scale.setScalar(ue),pe.mesh.visible=!0,!0}let K=[];function O(oe){if(!l)return!1;let $=s,Z=o(0,Math.PI*2),pe=null;for(let ue of oe){let le=ue===pe;pe=ue,le||(Z=o(0,Math.PI*2)),K.push({at:$,x:ue.x+(le?o(-1.6,1.6):0),z:ue.z+(le?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=le?o(.25,1.1):o(.4,2.2)}return!0}function X(oe,$,Z){return Z.set(oe.x0+oe.dir.x*oe.vh*$,Fn-oe.depth+oe.vy*$-.5*Ta*$*$,oe.z0+oe.dir.z*oe.vh*$)}function re(oe,$){let Z=oe.leap,pe=s-Z.t0,ue=oe.u;if(pe>Z.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}X(Z,pe,oe.mesh.position);let le=Math.max(0,pe-.05);G.set(Z.dir.x*Z.vh,Z.vy-Ta*le,Z.dir.z*Z.vh),N.lookAt(G,U,P),D.setFromRotationMatrix(N);let me=Math.min(1,Math.max(0,(pe-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));D.multiply(z.setFromAxisAngle(H,Z.roll*(me*me*(3-2*me)))),oe.mesh.quaternion.copy(D);let he=pe-Z.tOut,ze=pe<Z.tOut?1:Math.exp(-Math.max(0,he)/.12);Z.phase+=$*(pe<Z.tOut?8:5)*6.2832,ue.uPhase.value=Z.phase,ue.uAmp.value=.1*ze+.012,ue.uFlex.value=Z.kick*.5*(.15*ee(.55,.95,me)-.1*Math.exp(-Math.max(0,he)/.1)*(pe>Z.tOut?1:0)),he>0&&he<.22&&n()<Math.min(1,$*50)&&(oe.mesh.localToWorld(W.set(0,0,-.42)),Q(W,G.clone().multiplyScalar(.5).add(L.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&pe>=Z.tOut&&(Z.crossed=1,X(Z,Z.tOut,_),F(_.x,_.z,!1,G)),Z.crossed===1&&pe>=Z.tIn&&(Z.crossed=2,X(Z,Z.tIn,_),F(_.x,_.z,!0,G,Z.slap))}function ee(oe,$,Z){let pe=Math.min(1,Math.max(0,(Z-oe)/($-oe)));return pe*pe*(3-2*pe)}function ce(oe){s+=oe;for(let $=K.length-1;$>=0;$--)if(s>=K[$].at){let Z=K.splice($,1)[0];V(Z.x,Z.z,Z.a)}for(let $ of i)$.leap&&re($,oe);for(let $ of A){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of f){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of d){let Z=(s-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(E.visible=s<C,x.uT.value=s,E.visible&&(x.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let $=0;$<4;$++){let Z=s-M[$];Z>4.5?R[$].w=0:R[$].z=Z}}return{fish:a,fishes:i.map(oe=>oe.mesh),setModel:u,setRipples:S,start:V,school:O,update:ce,splash:F,parts:{crowns:A,foams:f,mists:d,drops:E},get active(){return K.length>0||i.some(oe=>oe.leap)},get ready(){return l}}}var{sin:Da,cos:ws,PI:za,min:Gr,max:Ur,hypot:z2,abs:m1}=Math,w0=2*za,_2=(e,t,n)=>e+(t-e)*n;var xo=6,_a=7,d1=[.9,1.02,1.08,1.04,.92,.66],L2=.088,h1={full:[0,3,1,4,0,2,5,xo,xo,xo,xo,xo,_a,_a],light:[0,3,1,4,2,xo,xo,xo,_a,_a]},F2=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],H2=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],N2=(e,t)=>{let n=e.length-1,o=Gr(n-1e-6,Ur(0,t*n)),s=Math.floor(o),i=o-s,a=l=>e[Ur(0,Gr(n,l))];return[0,1].map(l=>{let u=a(s-1)[l],h=a(s)[l],A=a(s+1)[l],c=a(s+2)[l];return .5*(2*h+(A-u)*i+(2*u-5*h+4*A-c)*i*i+(3*h-u-3*A+c)*i*i*i)})};function P2(e,t,n){let o=N2(t?H2:F2,n),s=(l,u)=>Ur(0,1-m1(n-l)/u),i=Ur(0,Gr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*s(.5,.09):.1*s(.34,.07)-.05*s(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*ws(n*w0*11)+(e===2?0:.1*s(.5,.06)):.016*ws(n*w0*14)+.055*s(.41,.05)-.045*s(.56,.1))),e===5&&(a-=t?.05:.03*s(.4,.2)),[o[0]*a,o[1]*a]}function G2(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,l,u,h,A)=>(a.pos.push(...l),a.nor.push(...u),a.part.push(...h),a.ink.push(...A),a.pos.length/3-1);e.forEach((a,l)=>{let u=l*7%10/10,h=(c,f)=>c.forEach(([p,d,v,m,w],B)=>{let g=c[Ur(0,B-1)],y=c[Gr(c.length-1,B+1)],b=-(y[1]-g[1])/(m1(y[0]-g[0])+1e-6);for(let r=0;r<f;r++){let x=r/f*w0,E=z2(1,b),I=o(t,[d*ws(x),m+v*Da(x),p],[ws(x)/E,Da(x)/E,b/E],[l,0,u,a],w);if(B){let C=I-f,Q=I-r+(r+1)%f;t.index.push(C,Q-f,I,Q-f,Q,I)}}}),A=(c,f,p)=>c.forEach((d,v)=>{let m=o(t,[d[0]-f,d[1],d[2]],[0,1,0],[l,0,u,a],p);o(t,[d[0]+f,d[1]+f,d[2]],[0,1,0],[l,0,u,a],p),v&&t.index.push(m-2,m-1,m,m-1,m+1,m)});if(a<6){let c=L2*d1[a],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],p=f.map(v=>v*.42),d=d1[a];h([[-.03,3e-4,3e-4,0,p],[-.0285,.0026,.0024,0,p],[-.024,.0033,.003,0,p],[-.0205,.0024,.0024,0,p],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,p],[.014,.0036,.0034,-4e-4,p],[.026,.0026,.0025,-.0012,p],[.035,4e-4,4e-4,-.002,p]].map(([v,m,w,B,g])=>[v*d,m*d,w*d,B*d,g]),8);for(let v of[-1,1]){A([[v*.0014,.002,-.0275],[v*.007,.006,-.0385],[v*.012,.0085,-.048]].map(m=>m.map(w=>w*d)),42e-5*d,[.1,.075,.055]),A([[v*.0118,.0084,-.0476],[v*.013,.009,-.05]].map(m=>m.map(w=>w*d)),.0011*d,[.16,.1,.05]);for(let m of[-.016,-.009,-.003])A([[v*.003,-.003,m],[v*.009,-.004,m-.003],[v*.012,-.013,m-.001]].map(w=>w.map(B=>B*d)),4e-4*d,[.08,.06,.045])}for(let v of[-1,1])for(let m of[1,0]){let B=[.34,.72,1],g=m?5e-4:-.0085,y=o(t,[v*.0028*d,.0016,g*d],[0,1,0],[l,v*(1+m),0,a],[0,0,0]),b=B.map(r=>Array.from({length:27},(x,E)=>{let[I,C]=P2(a,m,E/26).map(R=>R*r),Q=.055*Da(Gr(1,I)*za)+(m?0:.01);return o(t,[v*(.0028*d+I*c),.0016+Q*c,g*d-C*c],[-v*.16*ws(Gr(1,I)*za),1,0],[l,v*(1+m),r,a],[I,C,E/26])}));for(let r=0;r<26;r++){t.index.push(y,b[0][r],b[0][r+1]);for(let x of[0,1])t.index.push(b[x][r],b[x+1][r],b[x][r+1],b[x][r+1],b[x+1][r],b[x+1][r+1])}}}else if(a===xo){let c=[.016,.014,.013],f=[.62,.37,.03],p=[.72,.68,.58];h([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,p],[.0168,.0052,.005,-.0024,p],[.019,4e-4,4e-4,-.0032,p]],10);for(let d of[-1,1]){A([[d*.0012,.0016,-.0168],[d*.0036,.0052,-.0205],[d*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((v,m)=>A([[d*.0045,-.004,v],[d*.0085,-.0075,v+.001+.002*m],[d*.0075,-.0125,v+.003+.003*m]],m===2?.0013:7e-4,m===2?[.42,.22,.02]:c));for(let v of[0,1])s(l,d,v,v?.0125:.0185,v?.0052:.0068,[d*.0052,.0062,v?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],f=[.02,.2,.52],p=[.012,.022,.03],d=[.03,.16,.12],v=[[-.033,4e-4,4e-4,0,d],[-.032,.0048,.0036,0,d],[-.0285,.0062,.0046,0,d],[-.025,.005,.004,0,d],[-.0238,.0022,.0022,0,p],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,p]];for(let m=0;m<=18;m++){let w=m/18;v.push([w*.078,_2(.0032,.0021,w**.6)*(1+.22*Ur(0,w-.8)*5),.0024,-.0016*Da(w*za*.9)-.004*w*w,m%2?f:m%4?[.016,.11,.3]:p])}v.push([.08,3e-4,3e-4,-.004,p]),h(v,8);for(let m of[-1,1]){A([[m*.001,-.004,.078],[m*.0026,-.0042,.0865]],9e-4,p);for(let w of[0,1])s(l,m,w,.064,w?.0185:.015,[m*.003,.0062,w?-.005:-.015],a,w?-.1:.1)}}});function s(a,l,u,h,A,c,f,p){let d=f===xo?7:12,v=-1;for(let m=0;m<=d;m++){let w=m/d,B=A*(f===xo?Da(za*(.08+.88*w))**.7:Gr(1,.22+3.2*w)**.7*(1-Ur(0,(w-.72)/.28)**2.2)**.5*(u?1-.25*w:.78+.22*w)),g=-p*h*w,y=[.38,-.62].map(b=>o(n,[c[0]+l*w*h,c[1]+.04*h*Da(w*za),c[2]+g-b*B],[0,1,0],[a,l*(1+u),w,f],[w*h,b*B,b>0?0:1]));v>=0&&n.index.push(v,v+1,y[0],v+1,y[1],y[0]),v=y[0]}}let i=a=>{let l=new at;for(let[u,h,A]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(u,new _e(A,h));return l.setIndex(a.index),l.boundingSphere=new io(new j,1e4),l};return{solid:i(t),clear:i(n)}}var U2=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,p1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,W2=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,O2=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${p1}
${W2}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),q2=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${p1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function g1({scene:e,phone:t=!1}){let n=t?h1.light:h1.full,o=n.length,s=Array.from({length:o},()=>new pt),i=Array.from({length:o},()=>new pt),a={value:0},{solid:l,clear:u}=G2(n),h={flyAt:{value:s},flyHow:{value:i},flyClock:a},A=(v,m,w)=>{let B=new Ce(v,new Ft({uniforms:h,vertexShader:U2(o),fragmentShader:m,side:lt,fog:!1,...w}));return B.frustumCulled=!1,B.visible=!1,B.matrixAutoUpdate=!1,e.add(B),B},c=A(l,O2,{}),f=A(u,q2,{transparent:!0,depthWrite:!1});c.name="insects",f.name="insect_wings",f.renderOrder=3;let p=v=>n.flatMap((m,w)=>(v==="butterfly"?m<6:m===v)?[w]:[]);function d(v,m,w,B,g,y,b,r,x=1){s[v].set(m,w,B,g),i[v].set(y,b,r,x)}return{mesh:c,wings:f,roll:n,of:p,pose:d,at:s,how:i,clock:a,held:!1,away:v=>{i[v].w=0},show(){c.visible=i.some(v=>v.w>0),f.visible=n.some((v,m)=>v>=xo&&i[m].w>0)}}}var V2=e=>Math.min(1,Math.max(0,e));function gn(e){let t=V2(e);return t*t*(3-2*t)}function v1(e,t,n,o,s=.02){let i=n-s;if(!e||i<-.05||i>.055)return n;let a=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,u=Math.floor(a),h=Math.floor(l),A=e.N;if(u<2||u>=A-3||h<2||h>=A-3)return n;let c=a-u,f=l-h,p=0;for(let v=0,m=u-2+A*(h-2);v<6;v++,m+=A){let w=v===0?1-f:v===1?4-3*f:v===2?6-2*f:v===3?4+2*f:v===4?1+3*f:f,B=e.h;p+=w*((1-c)*B[m]+(4-3*c)*B[m+1]+(6-2*c)*B[m+2]+(4+2*c)*B[m+3]+(1+3*c)*B[m+4]+c*B[m+5])}let d=p/256-n;return n+Math.max(-.011,Math.min(.011,d))*gn((.054-i)/.035)*gn((i+.05)/.031)*gn((.036-Math.abs(d))/.02)}function Di(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-gn((n-1.16)/1.81)*(1-.68*gn((o-.22)/.69))}function x1(e,t){let n=gn((t-13.55)/1.67),o=10.6-.29*gn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function y1(e,t){return Math.max(11.85-t,t-15.66,x1(e,t))}function w1(e,t){return gn((t-11.65)/1.3)*gn((15.7-t)/.45)*(1-gn(x1(e,t)/.31))}function E1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var ht={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},E0=`
const vec2 pierCentre=vec2(${ht.centre}), pierAxis=vec2(${ht.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${ht.end[0]}*pair,abs(q.y)-mix(${ht.middle},${ht.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${ht.mooring}))*.76);
}
`,b0=E0+`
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
`,b1=`
${b0}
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
`;var{sin:Ro,cos:hr,PI:I0,min:K2,max:Y2,abs:C0,hypot:B1,sqrt:C1}=Math,La=2*I0,j2=(e,t,n)=>e+(t-e)*n,zi=[36,52],vn=.02,S0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],J2=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],X2=(e,t)=>{let n=e-ht.centre[0],o=t-ht.centre[1];return C0(n*ht.axis[0]+o*ht.axis[1])<5.5&&C0(o*ht.axis[0]-n*ht.axis[1])<2.4},I1=[-.72,-.17];function S1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let s of S0){let i=[];for(let a=0;a<9e3&&i.length<s.pads;a++){let l=n()*La,u=s.r*C1(n()),h=s.at[0]+hr(l)*u*1.25,A=s.at[1]+Ro(l)*u,c=n()*La,f=n(),p=e(h,A);if(p==null||p<I1[0]||p>I1[1]||J2.some(([v,m,w])=>B1(h-v,A-m)<w)||X2(h,A))continue;let d=.085+.085*f**1.3;i.some(v=>B1(v[0]-h,v[2]-A)<.98*(v[3]+d))||i.push([h,p,A,d,c,f])}o.push(...i)}return{pads:o}}function M1(e,{level:t,time:n},o=!1){let s=S1(e).pads,i=[],a=[],l=[],u=[],h=o?16:22,A=(v,m,w)=>(i.push(...v),a.push(m[0],m[1]),l.push(...w),i.length/3-1);for(let[v,,m,w,B,g]of s){let y=g>.82?.02:.004,b=[0,.5,.86,1],r=i.length/3;b.forEach((x,E)=>{for(let I=0;I<=h;I++){let C=B+.2+(La-.4)*I/h,Q=1+.03*Ro(C*5+g*30)+.02*Ro(C*9),R=w*x*(E?Q:0),T=E?1:0;A([v+hr(C)*R*T,vn+.007+y*x**4*(1+.5*Ro(C*3+g*9))+.0025*x*x*Ro(C*4+g*20),m+Ro(C)*R*T],[v,m],[g*.9,(C-B)/La,x])}});for(let x=0;x<b.length-1;x++)for(let E=0;E<h;E++){let I=r+x*(h+1)+E;x&&u.push(I,I+1,I+h+1),u.push(I+1,I+h+2,I+h+1)}}let c=s.filter((v,m)=>m%4===1&&v[5]<.8);c.forEach(([v,,m,w,B,g],y)=>{let b=B+3,r=v+hr(b)*w*1.05,x=m+Ro(b)*w*1.05,E=.07+.02*(g*7.3%1),I=y%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([Q,R,T,M,S],k)=>{for(let _=0;_<Q;_++){let L=B+(_+k*.37)/Q*La,F=E*R,D=j2(1.35,T,I),z=hr(L),N=Ro(L),P=i.length/3;for(let H=0;H<=3;H++)for(let U=-1;U<=1;U++){let G=H/3,W=M/.024*.3*E*Ro(I0*K2(1,.12+G*.8))**.8*(H===3?.1:1)*U,V=F*Ro(D)*G+F*.22*G*G-F*.16*(1-C0(U))*Ro(I0*G);A([r+z*(F*hr(D)*G+.006)-N*W,vn+.012+.004*k+V,x+N*(F*hr(D)*G+.006)+z*W],[v,m],[S+g*.9,U,G])}for(let H=0;H<3;H++)for(let U=0;U<2;U++){let G=P+H*3+U;u.push(G,G+1,G+3,G+1,G+4,G+3)}}}),I===1)for(let Q=0;Q<14;Q++){let R=Q*2.4,T=.004+.016*C1(Q/14),M=hr(R),S=Ro(R),k=vn+.03+.014*(1-Q/20),_=i.length/3;A([r+M*T*.5-S*.002,vn+.018,x+S*T*.5+M*.002],[v,m],[3,0,0]),A([r+M*T*.5+S*.002,vn+.018,x+S*T*.5-M*.002],[v,m],[3,0,0]),A([r+M*T*1.3,k,x+S*T*1.3],[v,m],[3,0,1]),u.push(_,_+1,_+2)}});let f=new at;f.setAttribute("position",new _e(i,3)),f.setAttribute("floats",new _e(a,2)),f.setAttribute("made",new _e(l,3)),f.setIndex(u),f.computeVertexNormals();{let v=f.attributes.normal;for(let m=0;m<v.count;m++)v.getY(m)<0&&v.setXYZ(m,-v.getX(m),-v.getY(m),-v.getZ(m))}let p=new ft({side:lt});p.name="water_lilies",p.customProgramCacheKey=()=>"water-lilies",p.onBeforeCompile=v=>{Object.assign(v.uniforms,{lilyLevel:t,lilyTime:n}),v.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${vn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(vn-.05).toFixed(3)}, floats.y), smoothstep(${zi[0].toFixed(1)}, ${zi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),v.fragmentShader=`varying vec3 vLily;
`+v.fragmentShader.replace("#include <color_fragment>",$2)};let d=new Ce(f,p);return d.name="water_lilies",d.userData.pads=s.length,d.userData.flowers=c.length,f.computeBoundingSphere(),d}var B0={toward:[-.866,-.5],run:1.02};function Q1(e,{level:t},n=!1){let o=n?9:14,s=[],i=[],a=[];for(let[A,,c,f,p]of S1(e).pads){let d=Y2(.03,vn-e(A,c)),v=d*B0.run;for(let[m,w,B,g,y,b]of[[-.012,-.008,1.02,1.2,0,.34],[B0.toward[0]*v,B0.toward[1]*v,.84,1.1+.35*d,d/1.33,.52*Math.exp(-d*.9)]]){let r=s.length/3,x=A+m,E=c+w,I=(C,Q,R)=>{s.push(x+hr(Q)*f*C,vn+.0035,E+Ro(Q)*f*C),i.push(y,R)};I(0,0,b);for(let[C,Q]of[[B*.82,b],[B*g,0]])for(let R=0;R<o;R++)I(C,p+R/o*La,Q);for(let C=0;C<o;C++){let Q=r+1+C,R=r+1+(C+1)%o;a.push(r,R,Q,Q,R,Q+o,R,R+o,Q+o)}}}let l=new at;l.setAttribute("position",new _e(s,3)),l.setAttribute("shade",new _e(i,2)),l.setIndex(a),l.computeBoundingSphere();let u=new Ft({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:lt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${vn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(zi[0]*.7).toFixed(1)}, ${zi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),h=new Ce(l,u);return h.name="lily_shade",h.renderOrder=2,h}var $2=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Hn=.02,M0=new j(14,0,0),Fa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function R1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ha=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function _i(e,t={},{side:n=lt,blending:o=wf}={}){return new Ft({uniforms:{uColor:{value:new At},uColor2:{value:new At},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function k1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:s=!1,seed:i=Math.random()*1e9|0}){let a=R1(i),l=(Y,J)=>Y+(J-Y)*a(),u=0,h=new j,A=new j;function c(Y,J,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let we=Math.atan2(h.x,h.z)+(a()-.5)*se,Ee=l(Y,J);return new j(t.position.x+Math.sin(we)*Ee,0,t.position.z+Math.cos(we)*Ee)}let f=g1({scene:e,phone:s}),p=f.of("butterfly").map(Y=>({id:Y,ph:a()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:a()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),d=[],v={x0:-14,x1:38,z0:-20,z1:18},m=()=>!1;function w(Y,J,se){for(let we=0;we<30;we++){let Ee=Y?new j(Y.x+l(-se,se),0,Y.z+l(-se,se)):new j(l(v.x0,v.x1),0,l(v.z0,v.z1));if(!(Y&&Math.hypot(Ee.x-Y.x,Ee.z-Y.z)<J)&&n(Ee.x,Ee.z)>.25&&!m(Ee.x,Ee.z))return Ee}return null}let B=!1,g=!1,y=l(15,35);function b(Y){let J=p[0],se=Y?new j(Y.x,0,Y.z):w(c(5,8,.3),0,1.5);return se?(J.pos.set(se.x,n(se.x,se.z)+J.h,se.z),J.goal=w(se,1,3),g=!0,!0):!1}let r=(Y,J)=>(Y[0]-J[0])**2+(Y[1]-J[1])**2+(Y[2]-J[2])**2;function x(Y,J){let se=d.filter(we=>we[3]>1&&!p.some(Ee=>Ee!==Y&&Ee.perch&&r(Ee.perch,we)<.06));return se.length?(Y.perch=J||se[Math.floor(a()*se.length)],Y.sat=0,Y.stay=l(9,26),!0):!1}function E(Y,J,se,we){let Ee=Y.perch,We=A.set(Ee[0]-Y.pos.x,0,Ee[2]-Y.pos.z),$e=We.length(),kt=Ee[1]+.012;if(Y.sat){Y.sat+=J,Y.pos.lerp(A.set(Ee[0],kt,Ee[2]),Math.min(1,J*5));let Ct=.16+1.3*Ha(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));Y.open+=(Ct-Y.open)*Math.min(1,J*3.2),(Y.sat>Y.stay||t.position.distanceToSquared(Y.pos)<.12)&&(Y.perch=null,Y.rest=0,Y.goal=w(Y.pos,2,6)||w()||Y.goal,Y.vel.set(0,0,.6))}else{let Ct=Math.min(1.1,.25+$e*.9),po=Math.atan2(We.z,We.x)+Math.min(1,$e)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));Y.vel.lerp(A.set(Math.cos(po)*Ct,0,Math.sin(po)*Ct),Math.min(1,J*4)),$e<.25?(Y.pos.x+=(Ee[0]-Y.pos.x)*Math.min(1,J*3.5),Y.pos.z+=(Ee[2]-Y.pos.z)*Math.min(1,J*3.5)):Y.pos.addScaledVector(Y.vel,J);let Tt=kt+Math.min(.7,$e*.6)+.06*Math.sin(se*3.1)*Math.min(1,$e);Y.pos.y+=(Tt-Y.pos.y)*Math.min(1,J*3),Y.vel.lengthSq()>1e-4&&$e>.12&&(Y.yaw=Math.atan2(-Y.vel.x,-Y.vel.z)),Y.open=.22+1.02*(.5+.5*Math.sin(se*24)),$e<.02&&Math.abs(kt-Y.pos.y)<.02&&(Y.sat=.001)}f.pose(Y.id,Y.pos.x,Y.pos.y,Y.pos.z,Y.yaw,.03*Math.sin(se*1.3),Y.sat?.22:.1,Y.open,we)}let I=f.of(xo).map(Y=>({id:Y,from:null,to:null,t0:0,fly:1,hold:1,ph:a()*9,yaw:0}));function C(Y){let J=Y.to||d[Math.floor(a()*d.length)],se=null;for(let we=0;we<14;we++){let Ee=d[Math.floor(a()*d.length)],We=r(Ee,J);We>.004&&!I.some($e=>$e.to===Ee)&&(!se||We<r(se,J)&&a()<.85)&&(se=Ee)}Y.from=J,Y.to=se||J,Y.t0=u,Y.fly=.7+Math.sqrt(r(Y.from,Y.to))/.85,Y.hold=l(1.2,5)}function Q(){if(!d.length||o&&!R){I.forEach(Y=>f.away(Y.id));return}for(let Y of I){(!Y.to||u-Y.t0>Y.fly+Y.hold)&&C(Y);let J=Math.min(1,(u-Y.t0)/Y.fly),se=Ha(0,1,J),we=Math.sin(J*Math.PI),Ee=u*1.7+Y.ph,We=[0,1,2].map(Ct=>Y.to[Ct]-Y.from[Ct]),$e=J>=1,kt=$e?.9*Math.sin(Ee*.8):0;if(J<.85&&We[0]*We[0]+We[2]*We[2]>1e-4){let Ct=Math.atan2(-We[0],-We[2]);Y.yaw+=Math.atan2(Math.sin(Ct-Y.yaw),Math.cos(Ct-Y.yaw))*.12}f.pose(Y.id,Y.from[0]+We[0]*se+.05*we*Math.sin(Ee*3.1),Y.from[1]+We[1]*se+.012+we*(.07+.05*Math.sin(Ee*2.3)),Y.from[2]+We[2]*se+.05*we*Math.cos(Ee*2.7),Y.yaw+kt,.1*we*Math.sin(Ee*3.1),$e?.35+.08*Math.sin(Ee*4):-.12,$e?0:1)}}let R=!1;function T(Y){if(B||(B=!0,p.forEach(J=>{let se=w();se&&(J.pos.set(se.x,n(se.x,se.z)+.85,se.z),J.goal=w(se,2,8))})),o&&!g){p.forEach(J=>f.away(J.id));return}if(!o&&u>=y){let J=p[Math.floor(a()*p.length)],se=w(c(4,9,.5),0,1.5);se&&(J.goal=se),y=u+l(30,70)}p.forEach((J,se)=>{if(!J.goal)return;let we=u+J.ph,Ee=!o||J===p[0]||J.stay>1e5?1:0;if(J.perch){E(J,Y,we,Ee);return}let We=A.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),$e=We.length();if($e<.6&&(J.rest+=Y,J.rest>l(.5,3))){if(d.length&&a()<.3&&x(J))return;J.goal=a()<.75?w(J.pos,2,7)||J.goal:w()||J.goal,J.rest=0}let kt=Math.atan2(We.z,We.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+se),Ct=($e<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(J.vel.lerp(new j(Math.cos(kt)*Ct,0,Math.sin(kt)*Ct),Math.min(1,Y*3)),m(J.pos.x,J.pos.z)){let Wt=w();Wt&&(J.pos.set(Wt.x,n(Wt.x,Wt.z)+J.h,Wt.z),J.goal=w(Wt,2,8)||Wt)}else m(J.pos.x+J.vel.x*Y,J.pos.z+J.vel.z*Y)?(J.vel.multiplyScalar(-.6),J.goal=w(J.pos,2,7)||w()||J.goal):J.pos.addScaledVector(J.vel,Y);m(J.goal.x,J.goal.z)&&(J.goal=w(J.pos,2,7)||w()||J.goal);let po=Math.sin(we*24)*(Math.sin(we*.7+se)>-.55?1:.12),Tt=n(J.pos.x,J.pos.z);!(Tt>.1)&&J.goal&&(J.goal=w(J.pos,0,4)||w()),J.pos.y+=(Math.max(Tt,.02)+J.h+.3*Math.sin(we*.8+se)+.08*po-J.pos.y)*Math.min(1,Y*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*po),f.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(we*1.7),.12,J.open,Ee)})}let M=f.of(_a).map(Y=>({id:Y,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),S=null,k=l(8,18);function _(){t.getWorldDirection(h);let Y=S0.filter(({at:[J,se]})=>{let we=J-t.position.x,Ee=se-t.position.z,We=Math.hypot(we,Ee);return We>2&&We<24&&(we*h.x+Ee*h.z)/We>.3});if(Y.length){let{at:[J,se]}=Y[Math.floor(a()*Y.length)];return new j(J,Hn,se)}for(let J=0;J<24;J++){let se=c(3,16,1.1),we=n(se.x,se.z);if(we>-.25&&we<.18)return se.y=Math.max(we,Hn),se}return null}function L(Y){let J=Y||_();if(!J)return!1;let se=a()<.6?1:2;return S={t0:u,dur:l(26,48),c:J,n:se},M.forEach((we,Ee)=>{we.from.set(J.x+l(-1,1),J.y+l(.9,1.4),J.z+l(-1,1)),we.to.copy(we.from),we.t0=u,we.hold=l(.6,2),we.pos.copy(we.from),Ee>=se&&f.away(we.id)}),!0}function F(){if(!S){!o&&u>=k&&!L()&&(k=u+10);return}let Y=u-S.t0;if(Y>S.dur){S=null,M.forEach(J=>f.away(J.id)),k=u+l(14,40);return}M.forEach((J,se)=>{if(se>=S.n)return;let we=(u-J.t0)/.45;if(we>=1&&u-J.t0>.45+J.hold){J.from.copy(J.pos);let kt=S.c;J.to.set(kt.x+l(-2.2,2.2),0,kt.z+l(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Hn)+l(.85,1.5),Y>S.dur-2&&(J.to.y+=6),J.t0=u,J.hold=l(.5,2.2)}let Ee=Ha(0,1,Math.min(1,we));J.pos.lerpVectors(J.from,J.to,Ee),J.pos.y+=.02*Math.sin(u*7+se);let We=J.to.clone().sub(J.from);if(We.lengthSq()>1e-6){let kt=Math.atan2(-We.x,-We.z);J.yaw+=Math.atan2(Math.sin(kt-J.yaw),Math.cos(kt-J.yaw))*.2}let $e=we>0&&we<1?Math.sin(we*Math.PI):0;f.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(u*2.1+se)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,Y/.8,(S.dur-Y)/.8)))})}let D=u1({scene:e,camera:t,rand:a}),z=l(4,7),N=new Co,P=new st,H=new j(10,Hn+.4,0),U=(Y,J)=>{let se=n(Y,J);return se===0||se<-.2},G=[0,1,2,3,4,5,6,7].map(Y=>[7*Math.cos(Y*Math.PI/4),7*Math.sin(Y*Math.PI/4)]),W=[10.75,15.08],V=Y=>U(Y.x,Y.z)&&Math.hypot(Y.x-W[0],Y.z-W[1])>20&&G.every(([J,se])=>n(Y.x+J,Y.z+se)<.05),K=Y=>[0,1,2,3,4,5,6,7].some(J=>{let se=J*Math.PI/4;return[11,16,21].some(we=>n(Y.x+Math.cos(se)*we,Y.z+Math.sin(se)*we)>.05)});function O(){for(let Y=0;Y<80;Y++){let J=new j(l(-40,62),Hn+.4,l(-38,48)),se=J.distanceTo(t.position);if(N.containsPoint(J)&&se>8&&se<H.distanceTo(t.position)+4&&V(J)&&K(J))return J}for(let Y=0;Y<24;Y++){let J=c(12,40,.8);if(V(J))return J}return null}function X(Y){t.updateMatrixWorld(),P.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),N.setFromProjectionMatrix(P);let J=Y||O();if(!J)return!1;let se=a()<.35?1:a()<.55?2:3,we=[J];for(let Ee=1;Ee<se;Ee++)we.push(a()<.45?we[Ee-1]:O()||we[Ee-1]);return D.school(we)}let re=!1;function ee(Y){if(re=Y,Y)for(let J of[...D.fishes,...Object.values(D.parts).flat().map(se=>se.mesh)])J&&(J.visible=!1)}function ce(Y){re||(D.update(Y),!D.active&&!o&&u>=z&&(z=u+(X()?l(12,22):2)))}let oe=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let Y=_i(oe),J=new Ce(new So(.13,.21),Y);return J.visible=!1,e.add(J),{l:J,m:Y,st:null}}),Z=l(4,10);function pe(Y){let J=$.find(We=>!We.st);if(!J)return;let se=l(0,Math.PI*2),we=Fa.r*Math.sqrt(a()),Ee=Y||new j(Fa.c.x+Math.cos(se)*we,l(Fa.y0,Fa.y1),Fa.c.z+Math.sin(se)*we);J.st={t0:u,p0:Ee.clone(),fall:l(.55,.85),sway:l(.25,.5),per:l(1.3,2.2),ph:l(0,6),spin:l(2,5),drift:new Fe(l(.15,.45),l(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(a()<.6?"#7d9a3c":a()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(Ee)}function ue(){!o&&u>=Z&&(t.position.distanceTo(Fa.c)<70&&pe(),Z=u+l(6,16)),$.forEach(Y=>{let J=Y.st;if(!J)return;let se=u-J.t0;if(J.landed<0){let we=J.p0.y-J.fall*se,Ee=J.p0.x+J.drift.x*se+J.sway*Math.sin(se*6.283/J.per+J.ph),We=J.p0.z+J.drift.y*se+J.sway*.6*Math.cos(se*6.283/J.per+J.ph),$e=n(Ee,We)+.03;Y.l.position.set(Ee,Math.max(we,$e),We),Y.l.rotation.set(se*J.spin,se*J.spin*.7+J.ph,.9*Math.sin(se*6.283/J.per+J.ph)),we<=$e&&(J.landed=u,Y.l.rotation.set(-Math.PI/2+l(-.3,.3),0,l(0,6)))}else{let we=(u-J.landed)/6;Y.m.uniforms.uAlpha.value=1-Ha(.5,1,we),we>1&&(Y.st=null,Y.l.visible=!1,Y.m.uniforms.uAlpha.value=1)}})}let le=1.45;function me(){let Y=[],J=[],se=[],we=[],Ee=[],We=rt=>new At(rt),$e=We("#f3f4f2"),kt=We("#a4adb5"),Ct=We("#e9bd3c"),po=We("#1c1c1c");function Tt(rt,Nt,go,Yt){return Y.push(rt[0],rt[1],rt[2]),J.push(Nt.r,Nt.g,Nt.b),se.push(go),we.push(Yt[0],Yt[1],Yt[2]),Y.length/3-1}function no(rt,Nt,go,Yt,Ot,tr,dn=12,Qr=10,Xc=0){let qp=Y.length/3;for(let Rr=0;Rr<=Qr;Rr++){let ga=Rr/Qr*Math.PI,Rn=Math.cos(ga),va=Math.sin(ga);for(let $c=0;$c<=dn;$c++){let gf=$c/dn*Math.PI*2,Zc=va*Math.cos(gf),e0=va*Math.sin(gf),Vp=typeof tr=="function"?tr(Zc,e0,Rn):tr,vf=1-Xc*Math.max(0,-Rn);Tt([Zc*Yt*vf,Nt+e0*Ot*vf,rt+Rn*go],Vp,-9,[Zc/Yt,e0/Ot,Rn/go].map((Kp,zx,Yp)=>Kp/Math.hypot(...Yp)))}}for(let Rr=0;Rr<Qr;Rr++)for(let ga=0;ga<dn;ga++){let Rn=qp+Rr*(dn+1)+ga,va=Rn+dn+1;Ee.push(Rn,va,Rn+1,Rn+1,va,va+1)}}no(0,0,.26,.062,.06,(rt,Nt)=>Nt>.35&&Math.abs(rt)<.85?kt:$e,12,10,.45),no(.265,.04,.06,.042,.045,(rt,Nt,go)=>go>.2&&Nt>.25&&Math.abs(rt)>.55&&Math.abs(rt)<.85?po:$e,8,6),no(.345,.03,.05,.012,.016,Ct,6,5);{let rt=Y.length/3,Nt=[0,1,0];Tt([0,.012,-.18],$e,-9,Nt),Tt([-.065,.006,-.33],$e,-9,Nt),Tt([.065,.006,-.33],$e,-9,Nt),Tt([0,.006,-.315],$e,-9,Nt),Ee.push(rt,rt+1,rt+3,rt,rt+3,rt+2)}let Wt=le/2,No=.36,Jc=rt=>rt<No?.06+.04*rt/No:.1-.62*(rt-No),Op=rt=>rt<No?-.12+.005*rt/No:-.115-.3*(rt-No);for(let rt of[1,-1]){let Nt=Y.length/3,go=14;for(let Yt=0;Yt<=go;Yt++){let Ot=.05+(Wt-.05)*Yt/go,tr=Jc(Ot),dn=Op(Ot),Qr=Math.max(0,(Ot-(Wt-.16))/.16),Xc=dn+(tr-dn)*Math.pow(Qr,1.5)*.92;Tt([rt*Ot,.03,tr],$e,rt*Ot,[0,1,0]),Tt([rt*Ot,.03,Xc],$e,rt*Ot,[0,1,0])}for(let Yt=0;Yt<go;Yt++){let Ot=Nt+2*Yt;Ee.push(Ot,Ot+1,Ot+2,Ot+1,Ot+3,Ot+2)}}for(let rt=0;rt<Ee.length;rt+=3){let[Nt,go,Yt]=[Ee[rt],Ee[rt+1],Ee[rt+2]];if(se[Nt]===-9)continue;let Ot=Y[go*3]-Y[Nt*3],tr=Y[go*3+2]-Y[Nt*3+2],dn=Y[Yt*3]-Y[Nt*3],Qr=Y[Yt*3+2]-Y[Nt*3+2];tr*dn-Ot*Qr<0&&(Ee[rt+1]=Yt,Ee[rt+2]=go)}let Mr=new at;return Mr.setAttribute("position",new _e(Y,3)),Mr.setAttribute("color",new _e(J,3)),Mr.setAttribute("span",new _e(se,1)),Mr.setAttribute("normal",new _e(we,3)),Mr.setIndex(Ee),Mr.boundingSphere=new io(new j,1),Mr}let he=`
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
    }`,Le=me(),Te=5,ie=new Ft({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:he,fragmentShader:ze,side:lt,fog:!1}),ge=new qt;ge.visible=!1,e.add(ge);let ae=Array.from({length:Te},()=>{let Y=ie.clone(),J=new Ce(Le,Y);return J.frustumCulled=!1,ge.add(J),{g:J,m:Y,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:a()*6.28}}),ne=null,Ie=l(6,12),Me=new j,Se=new j,Ne=new j,te=new j,ye=new j,Ae=new j,ke=new st,q=new j(0,1,0),fe=new jt,be=new j(0,0,1);function De(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let Y=M0.clone().sub(t.position).setY(0);Y.lengthSq()<1&&Y.copy(h),Y.normalize();let J=new j(-Y.z,0,Y.x),se=M0.clone().addScaledVector(Y,l(80,110)).addScaledVector(J,l(-5,15)).setY(0),we=a()<.35,Ee=M0.clone().addScaledVector(J,we?l(2,16):l(24,34)).addScaledVector(Y,l(-8,8)).setY(0),We=2+Math.floor(a()*(Te-2)),$e=se.distanceTo(Ee),kt=J.clone().multiplyScalar(.12).addScaledVector(Y,-1).normalize(),Ct=l(3.4,4.4),po=l(5,9);ne={t0:u,n:We,from:se,mid:Ee,L1:$e,on:kt,speed:Ct,hold:po,h0:l(12,16),h1:l(9,13),dur:po+3+($e+60)/Ct},ae.forEach((Tt,no)=>{Tt.g.visible=no<We,Tt.r=l(5,10),Tt.w=(a()<.75?1:-1)*l(6.5,8.5)/Tt.r,Tt.ph=l(0,6.28),Tt.y=l(-2,2),Tt.bout=u+l(0,6),Tt.boutLen=l(1.6,3.2),Tt.off=[l(-6,6),l(-6,6)]}),ge.visible=!0}function Qe(Y,J,se){let we=J-ne.hold,Ee=.3*J+(we<=0?0:we<6?ne.speed*we*we/12:ne.speed*(we-3)),We=Ee<ne.L1?ne.from.clone().lerp(ne.mid,Ee/ne.L1):ne.mid.clone().addScaledVector(ne.on,Ee-ne.L1),$e=Math.min(1,Ee/ne.L1),kt=ne.h0+(ne.h1-ne.h0)*$e*$e*(3-2*$e),Ct=Y.ph+Y.w*J;return se.set(We.x+Y.off[0]+Y.r*Math.cos(Ct),kt+Y.y+.8*Math.sin(J*.4+Y.ph),We.z+Y.off[1]+Y.r*Math.sin(Ct))}function de(){if(!ne)if(!o&&u>=Ie)De();else return;let Y=u-ne.t0;if(Y>ne.dur){ne=null,ge.visible=!1,Ie=u+l(25,50);return}for(let J=0;J<ne.n;J++){let se=ae[J];Qe(se,Y,se.g.position),Qe(se,Y-.1,Me),Qe(se,Y+.1,Se),Ae.subVectors(Se,Me).multiplyScalar(5),Ne.copy(Se).add(Me).addScaledVector(se.g.position,-2).multiplyScalar(100),ke.lookAt(Ae,ye,q),se.g.quaternion.setFromRotationMatrix(ke),te.setFromMatrixColumn(ke,0),se.g.quaternion.multiply(fe.setFromAxisAngle(be,-Math.atan2(Ne.dot(te),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+l(3,9),se.boutLen=l(1.4,3));let we=Ha(se.bout,se.bout+.3,u)*(1-Ha(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),Ee=(u-se.bout)*2.6*6.283+se.flapPh,We=Math.sin(Ee);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+J)+we*.48*We,se.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(Ee-.7)-.05)}}let Be=new qt,Re=new Ft({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),je=new Ce(new Gt(.038,.04,.17,14,1,!1),Re),Pe=new Ce(new Gt(.016,.038,.045,14,1,!0),Re);Pe.position.y=.1075;let Ze=new Ce(new Gt(.015,.016,.05,12,1,!0),Re);Ze.position.y=.155;let et=new Ce(new Gt(.0135,.0125,.03,10),new ft({color:"#9a7350"}));et.position.y=.185;let ct=new Ce(new Gt(.018,.018,.12,10),new ft({color:"#e8dcc0"}));ct.position.y=0;let tt=new Ce(new Gt(.0195,.0195,.008,10),new ft({color:"#a8423a"})),nt=new qt;nt.add(ct,tt,je,Pe,Ze,et),nt.rotation.z=Math.PI/2-.12,Be.add(nt);let Rt=_i(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:Ef}),oo=new Ce(new So(.4,.4),Rt);oo.visible=!1,Be.scale.setScalar(2.6),e.add(Be,oo),Be.visible=!1;let Ho=0,fs=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,Mn=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,da=[0,1].map(()=>{let Y=_i(Mn);Y.uniforms.uColor2.value.setRGB(a(),0,0);let J=new Ce(new So(1,1).rotateX(-Math.PI/2),Y);return J.visible=!1,e.add(J),{r:J,m:Y}}),As=_i(fs),An=new Ce(new So(2.2,2.2).rotateX(-Math.PI/2),As);An.visible=!1,e.add(An);let Qn=null,er=0,us=l(5,10),ha=[-1e9,-1e9],ma=[new Fe,new Fe];function Yc(Y){Qn=Y,D.setRipples(Y)}let ds=new j(35,Hn,23);function hs(Y){if(o||(Ho+=Y),o&&!Be.userData.shown){Be.visible=!1,oo.visible=!1,An.visible=!1,da.forEach(no=>{no.r.visible=!1});return}let J=Ho*.004,se=ds.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),we=ds.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),Ee=2*6.283*Math.cos(J*6.283),We=1.2*12.566*Math.cos(J*12.566+.7);Be.visible=!0;let $e=2*Math.PI/5.2,kt=2*Math.PI/2.3,Ct=2*Math.PI/3.7;if(Be.position.set(se,Hn+.005+.01*Math.sin(u*$e)+.003*Math.sin(u*kt+1),we),Be.rotation.set(.012*Math.sin(u*$e+1.4),Math.atan2(-We,Ee)+.6*Math.sin(u*.05),.03*Math.sin(u*Ct+.5)),An.visible=!0,An.position.set(se,Hn+.006,we),An.rotation.y=Be.rotation.y,As.uniforms.uAlpha.value=1,u>=us&&(er=1-er,ha[er]=u,us=u+l(7,14),ma[er].set(se,we),Qn&&Qn[4+er].set(se,we,.5,.25)),Qn)for(let no of[0,1]){let Wt=u-ha[no];Wt>4?Qn[4+no].w=0:Qn[4+no].z=.5+Wt}for(let no of[0,1]){let Wt=u-ha[no],No=da[no];if(No.r.visible=Wt>=0&&Wt<4,No.r.visible){let Jc=.45+.42*Wt;No.r.position.set(ma[no].x,Hn+.005,ma[no].y),No.r.scale.setScalar(Jc/.8*2),No.m.uniforms.uAlpha.value=.6*Math.min(1,Wt*3)*(1-Wt/4)}}let po=Math.max(0,Math.sin(u*.9))**24,Tt=t.position.distanceTo(Be.position);oo.visible=po>.02&&Tt<160,oo.visible&&(oo.position.copy(Be.position).y+=.13,oo.quaternion.copy(t.quaternion),oo.scale.setScalar((.6+.4*po)*Math.max(1,Tt/25)),Rt.uniforms.uAlpha.value=po)}let un=null,ms=!1;function pa(){let Y=t.position,J=(!o||ms)&&!re&&Y.x>6&&Y.x<39&&Y.y<9&&Math.abs(Y.z)<18;if(!un&&J){let se=R1(361),we=[];for(let We=0;We<(s?44:92);We++){let $e=12+17*se(),kt=15*se()-8,Ct=n($e,kt);Ct>.2&&we.push($e,Ct+.33,kt)}if(!we.length)return;let Ee=new at;Ee.setAttribute("position",new _e(we,3)),Ee.computeBoundingSphere(),Ee.boundingSphere.radius+=2.5,un=new $f(Ee,new Ft({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),un.name="meadow_seeds",e.add(un)}un&&(un.visible=J,un.material.uniforms.seconds.value=u)}function gt(Y){f.held||(f.clock.value=u%512,T(Y),Q(),F(),f.show())}function Sr(Y){o||(u+=Y),pa(),gt(Y),ce(o?0:Y),ue(),de(),hs(Y)}function jc(Y,J){Y==="seeds"?(ms=!0,pa()):Y==="butterflies"?b(J&&new j(...J)):Y==="bees"?R=!0:Y==="settle"?p.forEach((se,we)=>{let Ee=d.filter(We=>We[3]>1)[we*9+3];Ee&&(g=!0,se.goal=new j(...Ee),se.pos.set(Ee[0],Ee[1]+.012,Ee[2]),se.yaw=we*2.1,x(se,Ee),se.sat=.001,se.stay=1e6,se.pos.y=Ee[1])}):Y==="dragonflies"?L(J&&new j(...J)):Y==="fish"?X(J&&new j(...J)):Y==="leaf"?pe(J&&new j(...J)):Y==="flock"?De():Y==="bottle"&&(Be.userData.shown=!0,J&&(Ho=J[0]*250))}function si(Y){u+=Y,pa(),gt(Y),ce(Y),ue(),de(),hs(0)}return{update:Sr,show:jc,step:si,setRipples:Yc,setQuiet:ee,setKeepOut(Y){m=Y},setPerches(Y){d=Y},insects:f,get t(){return u},leap:D,parts:{flies:p,darters:M,bees:I,fish:D.fish,leaves:$,flock:ge,bottle:Be},get bottleAt(){return Be.position.toArray().map(Y=>+Y.toFixed(2))}}}function Q0(e,t){if(!t)return!1;let{x:n,y:o,z:s}=e.position,i=t(n,s);return i>.04&&o-i>.8&&o-i<4.4}var Es=new j;function Z2(e,t,n){let{x:o,y:s,z:i}=e;if(s<Math.max(.04,n(o,i))+.68)return!1;if(!t)return!0;let a=t.trunk;if(a&&Math.hypot(o-a.x,i-a.z)<(s>a.top-3?6.8:a.r+.35))return!1;for(let l of t.lines){let u=l.bx-l.ax,h=l.bz-l.az,A=St.clamp(((o-l.ax)*u+(i-l.az)*h)/(u*u+h*h||1),0,1);if(Math.hypot(o-l.ax-u*A,i-l.az-h*A)<l.r+.35)return!1}for(let{inv:l,bb:u}of t.boxes)if(Es.copy(e).applyMatrix4(l),Es.x>u.min.x&&Es.x<u.max.x&&Es.z>u.min.z&&Es.z<u.max.z)return!1;return!0}function T1(e,t,n,o,s){if(!Q0(e,t))return null;let i=e.position,a=e.getWorldDirection(new j);if(Math.abs(a.y)>.78)return null;let l=St.clamp(a.y*2.6,-.66,.52);a.setY(0).normalize();let u=new j(-a.z,0,a.x),h=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...h.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],c=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let f of[h,A,c])for(let p of[o,-o]){let d=f.map(([y,b,r])=>i.clone().addScaledVector(a,b*s).addScaledVector(u,y*p*s).setY(i.y+l+r)),v=new tA(d),m=v.getLength(),w=Math.ceil(m/.22),B=!0,g=new j;for(let y=0;y<=w;y++)if(v.getPointAt(y/w,g),g.distanceTo(i)<2.25||!Z2(g,n,t)){B=!1;break}if(B)return{curve:v,length:m,kind:f===c?"skim":"orbit"}}return null}function D1(e,t){let n=[],o=[],s=new j,i=f=>.6436*(f.x+1.75)-.7654*(f.z+4.387),a=-1/0;if(e.traverse(f=>{if(!f.isMesh||!f.geometry.attributes.position?.array)return;let p=f.material?.name||"";if(p===t.materials.roofPaint1||p===t.materials.roofPaint2){f.updateWorldMatrix(!0,!1);let d=f.geometry.attributes.position,v=f.matrixWorld,m=v.elements,w=m[1]===0&&m[9]===0;if(n.push({p:d,world:v,upright:w}),w)for(let B=0;B<d.count;B++)a=Math.max(a,d.getY(B)*m[5]+m[13]);else for(let B=0;B<d.count;B++)a=Math.max(a,s.fromBufferAttribute(d,B).applyMatrix4(v).y)}else p.startsWith(t.prefixes.houseChimney)&&(f.updateWorldMatrix(!0,!1),o.push(i(new dt().setFromObject(f).getCenter(s))))}),!Number.isFinite(a))return null;let l=[],u=[],h=a-.08,A=1/0,c=-1/0;for(let{p:f,world:p,upright:d}of n){let v=p.elements;for(let m=0;m<f.count;m++){if(d&&f.getY(m)*v[5]+v[13]<=h||(s.fromBufferAttribute(f,m).applyMatrix4(p),s.y<=h))continue;let w=i(s);l.push({x:s.x,y:s.y,z:s.z,a:w}),A=Math.min(A,w),c=Math.max(c,w)}}for(let f=A+.8;f<=c-.8;f+=.3){if(o.some(m=>Math.abs(m-f)<1))continue;let p=new j,d=0,v=-1/0;for(let m of l)Math.abs(m.a-f)>=.06||(p.add(m),v=Math.max(v,m.y),d++);d&&u.push(p.divideScalar(d).setY(v))}return{spots:u,yaw:Math.atan2(.7654,.6436)}}var eg=new j(.84,.24,.485).normalize(),Wr=1.9,xn=(e,t,n)=>e+(t-e)*n,Bt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},tg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,og=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Nn(e,t=0,n=e){return new Ft({uniforms:{uKey:{value:eg},uCol:{value:new At(e)},uCol2:{value:new At(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:tg,fragmentShader:og,side:lt})}function ng(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],s=[],i=t.length;for(let l=0;l<e.length-1;l++){let u=e[l],h=e[l+1],A=h[2]-u[2],c=h[3]-u[3],f=Math.hypot(A,c);for(let p of[0,.21,.54,.82,1]){let d=u[0]+p*(h[0]-u[0]),v=u[1]+p*(h[1]-u[1]),m=Math.sin(p*Math.PI),w=Bt(6,14,l),B=(1-m)*(.75+3.5*w),g=u[2]+p*A+B*c/f,y=u[3]+p*c-B*A/f,b=Math.min(1,(l+p)/2,(16-l-p)/1.5);for(let r=0;r<i;r++){let x=t[r],E=r<=i/2,I=Math.sin(Math.PI*x),C=(E?1:-1)*5.2*Math.sqrt(I)*(1-x)**2,Q=4.4*I+C+m*(.58+w*.41)*x,R=3.2*Math.sin(d*.042)-.034*d,T=Bt(.82,1,x)*(.5-p)*(.04+.21*w),M=n.length/3;if(n.push((d+(g-d)*x+A*T)*.001,(R+b*Q)*.001,(v+(y-v)*x+c*T)*.001),o.push(l+p,x),p>0){let S=r===i-1?M-r:M+1;s.push(M-i,S-i,M,M,S-i,S)}}}}let a=new at;return a.setAttribute("position",new _e(n,3)),a.setAttribute("uv",new _e(o,2)),a.setIndex(s),a.computeVertexNormals(),a.boundingSphere=new io(new j,.16),a}var rg=`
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
  }`;function ag(){let e=new So(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let s=2*n.getX(o)-1,i=n.getY(o),a=.051+.009*Math.abs(s)-.002*Math.cos(8*Math.PI*s);t.setXYZ(o,s*(.011+.011*i),.004*s*s-.003*i*(1-i),i*a)}return e.computeVertexNormals(),e}function sg(){let e=[],t=[],n=[];for(let s of[-1,1])for(let i=0;i<=20;i++){let a=i/20,l=Math.sqrt(1-(2*a-1)**2)*(1.22-.71*a);for(let u=0;u<=10;u++){let h=u/5-1,A=-.032+.105*a,c=h*l*.68+.21-.24*a,f=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*a*a)+.0048*l*(1-h*h);e.push(s*f*Math.cos(c),f*Math.sin(c),A),t.push(a,u/10);let p=t.length/2-1;i&&u&&n.push(p-12,p-1,p,p-12,p,p-11)}}let o=new at;return o.setAttribute("position",new _e(e,3)),o.setAttribute("uv",new _e(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function z1({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:s=()=>!0,still:i=!1,seed:a=Math.random()*1e9|0}){let l=a>>>0,u=()=>{l=l+1831565813>>>0;let ae=l;return ae=Math.imul(ae^ae>>>15,ae|1),ae^=ae+Math.imul(ae^ae>>>7,ae|61),((ae^ae>>>14)>>>0)/4294967296},h=(ae,ne)=>ae+(ne-ae)*u(),A="#f4b410",c="#ffe39b",f=new qt,p=new qt,d=new qt,v=new qt;f.add(p);let m=new Ce(new cr(1,28,20),Nn(A,1,c));m.scale.set(.034,.034,.062),p.add(m),p.position.set(0,.05,0),d.position.set(0,.028,-.048),p.add(d);let w=new Ce(new cr(1,24,18),Nn(A,2));w.scale.set(.028,.027,.03),d.add(w);let B=new Ce(new a0(.0095,.02,16),Nn("#e9ab88",6));B.rotation.x=-Math.PI/2,B.position.set(0,-.003,-.036),d.add(B);let g=[];for(let ae of[-1,1]){let ne=new Ce(new cr(.0063,18,14),Nn("#0b0908",5));ne.position.set(ae*.0205,.004,-.0148),d.add(ne),g.push(ne)}let y=new Ce(sg(),Nn(A,7));p.add(y);let b=ng(),r=Nn(A,3),x=new pt;r.uniforms.uPose={value:x},r.vertexShader=rg;let E=[-1,1].map(ae=>{let ne=new Ce(b,r);return ne.position.set(ae*.016,.011,-.015),ne.scale.x=ae,p.add(ne),ne});v.position.set(0,.008,.05),p.add(v),v.add(new Ce(ag(),Nn("#111",4)));let I=Nn("#a98478"),C=new Gt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),Q=Nn("#2a2220"),R=[-1,1].map(ae=>{let ne=new Ce(new Gt(.0024,.0028,.032,6),I);ne.position.set(ae*.012,.016,.002),f.add(ne);for(let[Ie,Me]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Se=new Ce(C,I);Se.scale.set(1,1,Me),Se.position.set(0,-.0145,0),Se.rotation.set(0,Ie+ae*.08,0,"YXZ");let Ne=new Ce(new a0(.0011,.004,5).rotateX(-Math.PI/2-.35),Q);Ne.position.set(0,-2e-4,-1),Ne.scale.set(1,1,1/Me),Se.add(Ne),ne.add(Se)}return ne});f.scale.setScalar(Wr),f.visible=!1,e.add(f);function T(ae,ne,Ie=0){let Me=ne*ae,Se=Bt(-.28,.92,Ie)*ae;x.set(ae,Me,(-.13-.46*Ie-.17*ne)*ae,Se);for(let Ne of E)Ne.visible=ae>.002;y.scale.x=1-.32*Bt(.04,.61,ae),y.visible=ae<.65}let M=null,S=[],k=0;function _(ae){M={...ae,p:ae.c.clone()}}function L(ae,ne){S=ae.map(Ie=>Ie.clone().setY(Ie.y+F)),k=ne}let F=(.0022-.0015)*Wr+3e-4;function D(ae){let ne=M.bins.reduce((Me,Se)=>Math.abs(Se.a-ae)<Math.abs(Me.a-ae)?Se:Me,M.bins[0]),Ie=Math.max(...M.bins.filter(Me=>Math.abs(Me.a-ne.a)<=.07).map(Me=>Me.y));return M.c.clone().addScaledVector(M.along,ne.a).addScaledVector(M.front,ne.f).setY(Ie+F)}let z=()=>{let ae=M.bins.map(ne=>ne.a);return[Math.min(...ae)+.15,Math.max(...ae)-.15]},N=0,P="away",H={},U=h(18,35),G=!1,W=new j,V=new j,K=(ae,ne,Ie,Me,Se)=>Se.set(0,0,0).addScaledVector(ae,(1-Me)*(1-Me)).addScaledVector(ne,2*Me*(1-Me)).addScaledVector(Ie,Me*Me),O=()=>Math.atan2(-M.front.x,-M.front.z);function X(ae,ne,Ie,Me,Se){let Ne=ne.clone().lerp(ae,.45);Ne.y=Math.max(ne.y,ae.y)+1,P="in",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:Se,from:ae.clone(),ctrl:Ne,spot:ne,yaw:Ie,where:Me,crouch:Me==="roof"?.22:0},f.visible=!0}function re(){if(!M)return!1;let[ae,ne]=z(),Ie=D(h(ae,ne)),Me=M.front.clone().applyAxisAngle(new j(0,1,0),h(-1.2,1.2)),Se=Ie.clone().addScaledVector(Me,h(14,20));return Se.y+=h(3,6),X(Se,Ie,O()+h(-.6,.6),"bench",h(2.6,3.4)),!0}function ee(ae,ne,Ie){P="perch",H={t0:N,dur:Ie==="roof"?h(120,240):h(9,16),spot:ae.clone(),yaw:ne,where:Ie,hop:null,nextAct:N+h(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ce(){let ae=S[Math.floor(u()*S.length)].clone();X(H.spot,ae,k+(u()<.5?0:Math.PI)+h(-.4,.4),"roof",h(2.4,3))}function oe(){let ae=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),h(-.8,.8)),ne=H.spot.clone().addScaledVector(ae,h(24,32));ne.y+=h(5,9);let Ie=H.spot.clone().lerp(ne,.35);Ie.y=H.spot.y+.6,P="out",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:h(2.8,3.6),from:H.spot.clone(),ctrl:Ie,to:ne,crouch:.22}}function $(ae){let ne=ae/H.crouch;p.rotation.z=0;let Me=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;f.rotation.y=H.fromYaw+Math.atan2(Math.sin(Me),Math.cos(Me))*Bt(0,1,ne),f.position.copy(H.from);for(let Se of R)Se.visible=!0;f.position.y-=.02*Math.sin(ne*Math.PI),p.rotation.set(.42-.35*ne,0,0),d.rotation.set(-.38*(1-ne),H.look*(1-ne),H.tilt*(1-ne)),v.rotation.set(-.05+.1*ne,0,0),T(.55*ne,.65*ne)}function Z(ae,ne,Ie,Me){let Se=(ae+.12)%.62,Ne=ae*Math.PI*2*5/.62+.82,te=Bt(0,.12,Se)*(1-Bt(.414,.55,Se)),ye=H.crouch?1-Bt(0,.065,ae):0,Ae=Me?Bt(.825,.91,ne):0,ke=Me?Bt(.94,1,ne):0,q=(ae-.825*H.dur)*30,fe=xn(xn(Math.sin(Ne),.65,ye),.56+.43*Math.sin(q),Ae),be=xn(Math.cos(Ne),.43*Math.cos(q),Ae)*(1-ye),De=xn(xn(te,.55,ye),1,Ae)*(1-ke),Qe=P==="visit"?Bt(.18,.235,ne)*(1-Bt(.28,.335,ne)):0;T(xn(De,.94,Qe),xn(fe,.21,Qe),be*(1-Qe));let de=.05*Math.sin(2*Math.PI*Se/.62-.78);if(f.position.y+=de*(1-Ae)*Bt(0,.1,ae),Ie.lengthSq()>1e-10&&(f.rotation.y=Math.atan2(-Ie.x,-Ie.z)),Ae){let Re=H.yaw-f.rotation.y;f.rotation.y+=Math.atan2(Math.sin(Re),Math.cos(Re))*Bt(.845,.984,ne)}let Be=xn(.05-.13*(1-te),.86-.44*ke,Ae);p.rotation.set(Be,0,0),v.rotation.set(xn(.05,.33-.38*ke,Ae),0,0),v.scale.x=1+.43*Ae*(1-ke);for(let Re of R)Re.visible=Me&&ne>.902;d.rotation.set((-.65+.27*ke)*Ae,0,0)}let pe=7,ue=0,le=new j,me=new j,he=new j;function ze(){let ae=T1(t,n,o,u()<.5?1:-1,h(.93,1.13));return ae?(P="visit",H={...ae,t0:N,dur:ae.length/h(4.7,5.7),dodge:0},f.visible=!0,!0):!1}function Le(ae,ne){let Ie=Math.min(1,ae/H.dur),Me=H.curve,Se=Ie+.034*Math.sin(4*Math.PI*Ie);Me.getPointAt(Se,f.position),Me.getPointAt(Math.max(0,Se-.018),le),Me.getPointAt(Math.min(1,Se+.018),me),V.subVectors(me,le).normalize(),le.subVectors(f.position,le).normalize(),me.sub(f.position).normalize();let Ne=St.clamp(2.3*(le.z*me.x-le.x*me.z),-.8,.8),te=Math.hypot(t.position.x-f.position.x,t.position.z-f.position.z),ye=(1-Bt(.9,2.3,te))*Math.max(0,t.position.y+1.7-f.position.y);H.dodge+=(Math.min(2.6,ye)-H.dodge)*(1-Math.exp(-ne*9)),f.position.y+=H.dodge,Z(ae,Ie,V,!1);let Ae=Ne*Bt(0,.08,Ie)*(1-Bt(.88,1,Ie));p.rotation.z=Ae,p.rotation.x+=Math.asin(St.clamp(V.y,-.65,.65))*.81,v.rotation.y=.27*Ae,v.scale.x=1+.42*Math.abs(Ae);let ke=(1-Bt(3,6,te))*Bt(0,.7,ae);he.subVectors(t.position,f.position).normalize(),d.rotation.y=.76*ke*(V.z*he.x-V.x*he.z),d.rotation.z=-Ae*.71,d.rotation.x=-.22*V.y+ke*.33*he.y,f.scale.setScalar(Wr*Bt(0,.075,Ie)*(1-Bt(.9,1,Ie))),Ie>=1&&(f.visible=!1,f.scale.setScalar(Wr),P="away",U=N+h(8,17),pe=N+h(50,90))}function Te(ae){if(i||(N+=ae),i&&!G){f.visible=!1;return}if(P==="away"){if(!i&&M&&N>=pe&&N>=ue&&s()&&(ue=N+3,ze())){Le(0,0);return}!i&&N>=U&&!re()&&(U=N+10);return}let ne=N-H.t0,Ie=(ne+.13*Math.sin(.83*ne))%4.7,Me=P==="perch"?Bt(2.33,2.4,Ie)*(1-Bt(2.4,2.51,Ie)):0;w.material.uniforms.uBlink.value=Me;for(let Se of g)Se.scale.y=1-.85*Me;if(P==="visit"){Le(ne,ae);return}if(P==="in"){if(ne<H.crouch){$(ne);return}let Se=Math.min(1,(ne-H.crouch)/H.dur),Ne=1-Math.pow(1-Se,1.6);K(H.from,H.ctrl,H.spot,Ne,W),K(H.from,H.ctrl,H.spot,Math.min(1,Ne+.02),V),V.sub(W),f.position.copy(W),Z(ne-H.crouch,Se,V,!0),Se>=1&&ee(H.spot,H.yaw,H.where);return}if(P==="perch"){if(v.scale.x=1,R.forEach(Ae=>{Ae.visible=!0}),N>=H.nextAct){let Ae=u();if(Ae<.45)H.lookTo=h(-1,1);else if(Ae<.62)H.tiltTo=h(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let ke=H.spot.clone().sub(M.c).dot(M.along)+h(.1,.22)*(u()<.5?-1:1),[q,fe]=z();ke>q&&ke<fe&&(H.hop={t0:N,from:H.spot.clone(),to:D(ke),turn:u()<.3?Math.PI*(u()<.5?1:-1)*.5:0})}else H.hop={t0:N,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(u()<.5?1:-1)*h(.3,1)};else H.tailK=1;H.nextAct=N+h(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,ae*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,ae*10),H.tailK=Math.max(0,H.tailK-ae*5);let Se=0,Ne=0;if(H.hop){let Ae=(N-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(f.position.lerpVectors(H.hop.from,H.hop.to,Ae),Se=.05*Math.sin(Ae*Math.PI),Ne=.35*Math.sin(Ae*Math.PI),f.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(f.position.copy(H.spot),f.rotation.y=H.yaw),f.position.y+=Se,p.position.y=.05+.003*Math.sin(N*2.2),T(Ne,.3*Ne),p.rotation.set(.42+.03*Math.sin(N*2.2),0,0),d.rotation.set(-.38+.05*Math.sin(N*1.3),H.look,H.tilt),v.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=ne%8.4,ke=(de,Be)=>1-Bt(0,Be,Math.abs(Ae-de)),q=ke(1.28,.19)+.81*ke(1.69,.16),fe=Bt(1.9,2.24,Ae)*(1-Bt(3.23,3.61,Ae)),be=ke(5.28,.45),De=fe*(1-Bt(3,14,t.position.distanceTo(H.spot)));he.subVectors(t.position,f.position).normalize();let Qe=Math.atan2(-he.x,-he.z)-H.yaw;p.rotation.x-=.91*q,p.position.y-=.01*q,d.rotation.x-=.36*q,d.rotation.y=xn(d.rotation.y,St.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),De),d.rotation.z+=.32*fe,v.rotation.x-=.31*q,p.rotation.z=.095*be*Math.sin(Ae*41),be&&T(be*(.27+.095*Math.sin(Ae*38)),.44)}let te=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),ye=H.where==="roof"&&ne>14&&N>pe&&s()&&Q0(t,n);!i&&!H.hop&&(ne>H.dur||te||ye)&&(H.where==="bench"&&S.length?ce():oe());return}if(P==="out"){if(ne<H.crouch){$(ne);return}let Se=Math.min(1,(ne-H.crouch)/H.dur),Ne=Math.pow(Se,1.3);K(H.from,H.ctrl,H.to,Ne,W),K(H.from,H.ctrl,H.to,Math.min(1,Ne+.02),V),V.sub(W),f.position.copy(W),Z(ne-H.crouch,Se,V,!1),f.scale.setScalar(Wr*Math.min(1,(1-Se)*6)),Se>=1&&(P="away",f.visible=!1,f.scale.setScalar(Wr),U=N+h(45,110),ue=N+5)}}function ie(ae="perch",ne=0){if(G=!0,f.visible=!0,f.scale.setScalar(Wr),ae==="visit")return ze()?(H.t0=N-ne*H.dur,Te(0),!0):(f.visible=!1,P="away",!1);M&&(ae==="in"?(re(),H.t0=N-ne*H.dur):ae==="roof"&&S.length?(ee(S[Math.floor(S.length/2)],k,"roof"),H.dur=1e9):ae==="toroof"?(ee(D(0),O()-.5,"bench"),ce(),H.t0=N-ne*(H.dur+H.crouch)):(ee(D(0),O()-.5,"bench"),H.dur=1e9),Te(0))}function ge(ae){N+=ae,Te(0)}return{update:Te,show:ie,step:ge,setPerch:_,setRoof:L,root:f,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return S}}}var _1=`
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
`;function Li(e,t){let[n,o]=t.transition,s=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*s*s*(3-2*s))}function ig(e,t,n){let o=n.originalGround,s=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(s)),l=Math.min(o.N-2,Math.floor(i)),u=s-a,h=i-l,A=o.h[l*o.N+a],c=o.h[l*o.N+a+1],f=o.h[(l+1)*o.N+a],p=o.h[(l+1)*o.N+a+1];return(A+(c-A)*u)*(1-h)+(f+(p-f)*u)*h}function L1(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(n.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let u=new t.Vector3(0,a,0);if(l.parent){let h=l.parent.matrixWorld.clone().invert();u.applyMatrix3(new t.Matrix3().setFromMatrix4(h))}l.position.add(u),i==="WEB_HM_tree_og"&&l.traverse(h=>{if(h.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let c=h.geometry.attributes[A];if(c){for(let f=0;f<c.count;f++)c.setY(f,c.getY(f)+a);c.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let s=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),u=i.geometry.attributes.position;for(let h=0;h<u.count;h++){if(s.fromBufferAttribute(u,h).applyMatrix4(i.matrixWorld),a)s.y=Li(s.y,n);else{let A=ig(s.x,s.z,n);s.y+=Li(A,n)-A}s.applyMatrix4(l),u.setXYZ(h,s.x,s.y,s.z)}u.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function F1(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function s(l,u,h,A,c,f){t.beginPath(),t.moveTo(l,u),t.lineTo(h,A),t.lineWidth=c,t.strokeStyle=f,t.stroke()}function i(l,u,h,A,c){let f=Math.hypot(h-l,A-u),p=(o()-.5)*c*.79;t.save(),t.translate(l,u),t.rotate(Math.atan2(A-u,h-l));let d=m=>p*4*m*(1-m),v=47+o()*24;for(let m of[-1,1]){let w=m<0?1.21:.85,B=c*(.84+.26*o()),g=r=>B*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let x=r/20;t.lineTo(x*f,d(x)+m*g(x)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(f*.5,p*2,-1,0);let y=t.createLinearGradient(0,0,f,0),b=(r,x,E)=>"rgb("+v*w*r+","+v*w*x+","+v*w*E+")";y.addColorStop(0,b(1.34,1.96,1.05)),y.addColorStop(.56,b(1.9,2.36,1.09)),y.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=y,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let x=o()*.8,E=m*c*o()*.8;s(x*f,d(x)+E,(x+.25)*f,d(x+.25)+E+m*c*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let x=r*.15;t.beginPath(),t.moveTo(x*f,d(x)),t.quadraticCurveTo((x+.073)*f,d(x)+m*g(x)*.65,(x+.26)*f,d(x+.26)+m*g(x+.26)),t.lineWidth=.93,t.strokeStyle=m>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(f*.5,p*2,f*.88,d(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let u=(o()-.5)*29,h=l%3===0?2:3,A=c=>96+u*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)s(A(c),c,A(c-4),c-4,2.9,"#826533");for(let c=0;c<h;c++)for(let f of[-1,1]){let p=163-65*c/(h-1)-o()*16;i(A(p),p,96+f*(70+o()*14-10*c),p-18-o()*30-10*c,15+o()*8)}i(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let a=new ui(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=Ao,a.userData.bled=!0,a}var H1=`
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
`;var{sin:Na,cos:Pa,PI:R0,abs:N1,max:bs,sqrt:P1}=Math,cg=2*R0,k0=(e,t=.04)=>.5*(e+P1(e*e+t));function Fi({lobes:e,deep:t,lean:n=0,off:o,big:s}){let i=s?[0,1,2,3].map(a=>{let l=e[0]+a*1.62+.5*Na(e[1]+a*2),u=a?.16+.34*N1(Na(e[2]+a*1.7)):.93,h=P1(1-u*u);return[h*Pa(l),u,h*Na(l),(a?.84:.93)+.08*Na(e[1]*3+a*2.3)]}):[];return(a,l)=>{let u=Pa(l),h=Na(l),A=s?.86:.92,c=bs(0,u)**A,f=1+t[0]*.7*Pa(2*a+e[0])+.5*t[1]*Pa(3*a+e[1]+h)+(s?t[2]*.5*Pa(5*a+e[2]+2*h):0),p=c*Pa(a)*f+o[0]*.6*bs(0,h)*(1-bs(0,h)**3),d=Math.sign(h)*N1(h)**A,v=c*Na(a)*f+o[1]*.6*bs(0,h)*(1-bs(0,h)**3);for(let[m,w,B,g]of i){let y=k0(p*m+d*w+v*B-g)*.8;p-=m*y,d-=w*y,v-=B*y}return[p,d*(1+n*p*.55),v]}}function Hi(e,t,n,o,s,i,a=1){let l=(A,c,f)=>s(...e(A,c),f);for(let A=0;A<n;A++)for(let c=0;c<t;c++)l((c+A%2*.5)/t*cg,-.34+(R0/2+.34)*(A/n)**a,A);l(0,R0/2,n);for(let A=0;A+1<n;A++)for(let c=0;c<t;c++){let f=(c+1)%t,p=o+A*t;A%2?i.push(p+c,p+t+c,p+t+f,p+c,p+t+f,p+f):i.push(p+c,p+t+c,p+f,p+f,p+t+c,p+t+f)}let u=o+(n-1)*t,h=o+n*t;for(let A=0;A<t;A++)i.push(u+A,h,u+(A+1)%t)}var Ga=`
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
`;var lg=(e,t,n)=>Math.max(t,Math.min(n,e)),Ni=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function G1(e,t,n,o,[s,i,a],l,u,h){let A=Math.max(s,a),c=A>.23?26:A>.1?16:8,f=A>.23?9:A>.1?6:4,p=[];for(let m=0;m<6;m++){let w=bt*(m+.7*Ni(u,m))/5,B=m===5?.95:.08+.5*Ni(u,m+11),g=Math.sqrt(1-B*B);p.push([ve(g*Math.cos(w),B,g*Math.sin(w)),m===5?.76+.1*Ni(u,31):.74+.16*Ni(u,m+23)+.36*(B-.08)])}let d=ve(0,0,0);return{start:e.grid(f,c,(m,w)=>{let B=-m*bt,g=-.52+w*(Math.PI/2+.52);d.set(Math.cos(g)*Math.cos(B),Math.sin(g),Math.cos(g)*Math.sin(B)),d.multiplyScalar(1+.045*Math.sin(2*B+u)+.03*Math.sin(3*B+2.3*u));for(let[b,r]of p)d.addScaledVector(b,-.86*k0(d.dot(b)-r,.024));let y=ve(t+d.x*s,n+d.y*i,o+d.z*a);e.point(y,l,.58+.42*lg(h(y)/(.05+.24*A),0,1))}),cols:c,rows:f}}function U1(e,t){let n=e.attributes.normal,o=ve(0,0,0),s=ve(0,0,0),i=a=>{o.set(0,0,0);for(let l of a)o.add(s.fromBufferAttribute(n,l));o.normalize();for(let l of a)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:a,cols:l,rows:u}of t){for(let h=0;h<u;h++)i([a+h*(l+1),a+h*(l+1)+l]);i(Array.from({length:l+1},(h,A)=>a+u*(l+1)+A))}}var W1=hn+`varying float vStone; uniform float bankTime;
`+Ga,O1=e=>`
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
  }`,q1=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function V1(e,t,n,o,s){let i=zr(),a=[],l=661,u=()=>(l=l*16807%2147483647)/2147483647,h=(m,w)=>t(e.x+m,e.z+w);function A(m,w,B){let g=h(m,w)-B*.18,y=[11377027,8685185,7240060,12431511,7895157,9668989],b=B*(.8+.6*u()),r=y[Math.floor(u()*6)];a.push(G1(i,m,g,w,[B*1.15,B*.76,b],r,a.length,x=>x.y-h(x.x,x.z)))}for(let m of[-1,1]){for(let w=0;w<72;w++){let B=m*(.54+u()**.65*4.3),g=1.55+u()*2.2-.07*B*B,y=(.045+u()**3*.42)*Math.min(1,Math.abs(B)*.68),b=h(g,B)-n;w%3===0&&b<.05&&b>-.22&&A(g,B,y)}l=m<0?1887925979:1140348009}for(let m=0;m<48;m++){let w=-1.5+u()*3.6,B=(u()-.5)*1.6,g=.024+u()*.052;(w>-.45||B>.06)&&w>1.6&&h(w,B)-n<.05&&A(w,B,g)}let c=i.finish("East bank");U1(c.geometry,a),c.position.set(e.x,0,e.z);let f=c.material;o(f);let p=f.onBeforeCompile,d=f.customProgramCacheKey.bind(f),v=new Float32Array(c.geometry.attributes.position.count);return a.forEach(({start:m,cols:w,rows:B},g)=>v.fill(-1-g/256,m,m+(B+1)*(w+1))),c.geometry.setAttribute("laid",new Ue(v,1)),f.onBeforeCompile=(m,w)=>{p.call(f,m,w),m.uniforms.bankTime=s,m.uniforms.uGardenBrush=co(),m.fragmentShader=m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${O1(n)}`),m.fragmentShader=W1+m.fragmentShader,m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
      ${q1}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),m.vertexShader=`attribute float laid; varying float vStone;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},f.customProgramCacheKey=()=>d()+"-stones",c}var fg=`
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
`,Uo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function K1(e,t,n,o){let s=zr({lod:!0}),{sin:i,cos:a,hypot:l}=Math,u=(D,z)=>t(e.x+D,e.z+z),h=[-1.435,-.37],A=[-.94,-.3],c=(D,z)=>u(D,z)+.024+.004*i(25*D+10*z)+.005*i(16*z-9*D)+.003*a(39*z+D);function f(D,z){let N=Uo.f+Uo.halfF*(2*z-1)+.03*(2*D-1)+.014*i(D*13+z*4),P=Uo.r+Uo.halfR*(2*D-1)-.03*(2*z-1)+.012*i(17*z+D*3);return ve(N,c(N,P),P)}let p=[];s.grid(24,36,(D,z)=>{let N=f(D,z),P=N.x,H=N.z,U=(W,V,K)=>Math.max(0,Math.min(1,(K-l(P-W,H-V))/(.39*K))),G=.48*U(...h,.29)+.54*U(...A,.117)+.47*U(n.kit.f,n.kit.r-.095,.37)+.6*U(-1.405,-.89,.187);s.point(N,16048049,(1-G)*(.91+.07*i(24*P+H*12)+.04*i(22*H-5*P))),p.push(D,z)});for(let D of[0,1])for(let z=0;z<49;z++){let N=f((z+.5)/49,D),P=(2*D-1)*(.043+.013*i(z*17));s.grid(2,1,(H,U)=>{let G=N.x+U*P,W=N.z+(H-.5)*.017+.01*i(z)*U;s.point(ve(G,c(G,W)-.012*U,W),z%3?14796439:12878945,1-.23*U)})}function d(D,z){let N=-.103+.62*D+.017*i(z*5.2+D*3),P=(z-.5)*4.14+.053*a(D*12),H=Math.max(0,Math.abs(P)-1.57),U=.008*i(25*D+z*4)+.004*a(53*D-z*9),G=.253+.117*N*N+U,W=.272+.148*N*N+U,V=i(Math.max(-1.57,Math.min(1.57,P)))*(G+.034*H),K=n.log.axisY+W*a(P)+N*Math.tan(n.log.pitch);return ve(V,K,N)}let v=[],m=s.grid(36,32,(D,z,N,P)=>{let H=Math.min(P,36-P),U=Math.min(N,32-N),G=H===2||U===2?16771253:H===4?14722638:U<2||H<2?3761253:5344144;s.point(d(D,z),G,.81+.18*a((z-.5)*4.14)+.096*i(D*25+4*z)+.048*a(D*76))});for(let D=0;D<=36;D++)for(let z=0;z<=32;z++)v[m+D*33+z]=[z/32-3,D/36];for(let D of[0,1])for(let z=0;z<30;z++){let N=d((z+.5)/30,D);s.grid(2,1,(P,H)=>{s.point(N.clone().add(ve(.008*H*a(z),-H*(.041+.01*i(z*5)),.012*(P-.5)+.008*i(z)*H)),z%3?15125917:8432293,.88-.2*H)})}let[w,B]=h,g=c(w,B),y=(u(w+.18,B)-u(w-.18,B))/.36,b=(u(w,B+.18)-u(w,B-.18))/.36;function r(D,z,N){let P=z*a(D),H=z*1.065*i(D);return ve(w+P,g+N+P*y+H*b,B+H)}s.grid(16,40,(D,z,N,P)=>{let H=bt*D,U=.233*z*(1+.029*i(3*H)+.016*a(5*H)),G=.016+z*z*(.023+.019*i(2*H+.6)+.017*i(H*3));s.point(r(H,U,G),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*i(11*H)+.13*z)),v[s.mark().vertex-1]=[.233*z-9,1.2*D]});let x=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],E=0;s.grid(x.length-1,36,(D,z,N,P)=>{let[H,U]=x[P],G=-bt*D;!N&&P&&(E+=l(H-x[P-1][0],U-x[P-1][1]));let W=s.point(r(G,H*(1+.027*i(3*G)),U+.003*a(2*G)),P===1||P===2?9913399:15251816,.89+.085*i(G*19)+.08*a(G*5)+.1*z);P>2&&(v[W]=[E-8.7,1.2*D])});for(let D of[-1,1])s.grid(7,2,(z,N)=>{let P=2.53+D*N*.42;s.point(r(P,.115+.021*(z-.5)+.062*N,.061-.017*N+.009*i(5*N)),11227201,.9+.17*i(N*4))});let[I,C]=A,Q=c(I,C)-.003,R=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];s.grid(R.length-1,24,(D,z,N,P)=>{let[H,U]=R[P],G=-bt*D;s.point(ve(I+H*a(G),Q+U,C+H*i(G)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*a(G)+.06*i(G):.72+.3*a(G))}),s.grid(12,7,(D,z)=>{let N=z*3.6-.24,P=D*bt,H=.037+.009*a(P);s.point(ve(I+.009*i(P),Q+.057+H*a(N),C+.054+H*i(N)),16771013,.86+.16*a(P))}),Ag(s,n),ug(s,n.kit,c,v);let T=-1.405,M=-.89;dg(s,T,c(T,M)-.003,M);let S=s.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let k=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);k.set(p),v.forEach((D,z)=>k.set(D,2*z)),S.geometry.setAttribute("blanket",new Ue(k,2));let _=S.material;o(_);let L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(D,z)=>{L.call(_,D,z),D.uniforms.uTimber=vo(),D.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),D.fragmentShader=`varying vec2 vBlanket;
`+Go+fg+D.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>F()+"-blanket",S}function Ag(e,{net:t,log:n}){let{sin:o,cos:s}=Math,i=ve(s(t.up),o(t.up),0),a=ve(0,o(n.pitch),s(n.pitch));a.addScaledVector(i,-a.dot(i)).normalize();let l=i.clone().cross(a),u=ve(t.butt.f,t.butt.y,t.butt.r),h=f=>u.clone().addScaledVector(i,f);e.tube(u,h(t.handle+.045),.017,.012,9791547),e.tube(u,h(.23),.021,.02,6636586);for(let f of[.01,.215,.87,.925,.952])e.tube(h(f),h(f+.012),.022,.022,14265703);let A=t.hoop*.5,c=h(t.handle+A);e.grid(48,8,(f,p,d,v)=>{let m=bt*p,w=bt*f,B=A+.014*s(w),g=c.clone().addScaledVector(i,B*s(m)).addScaledVector(a,B*o(m)).addScaledVector(l,.014*o(w));e.point(g,v%4===0?15057795:10843200,.87+.21*o(w)+.08*s(3*w))});for(let f of[-1,1])for(let p=0;p<14;p++){let d=(p-6.5)/7,v=Math.sqrt(1-d*d);e.grid(16,1,(m,w)=>{let B=(2*w-1)*v,g=d+(m-.5)*.014,y=.218*(1-B*B-d*d),b=c.clone().addScaledVector(i,A*.7071*(B+g)).addScaledVector(a,A*.7071*(B-g)*f);b.y-=y,e.point(b,f===1?12098153:8874570,.94-.9*y)})}}function ug(e,t,n,o){let{sin:s,cos:i}=Math,a=t.yaw+.27,l=t.f+.012,u=t.r-.095,h=n(l,u),A=(m,w,B)=>{let g=m*i(a)-B*s(a),y=m*s(a)+B*i(a);return ve(l+g,h+w+g*Math.tan(t.tiltF)+y*Math.tan(t.tiltR),u+y)},c=0;function f(m,w,B,g,y,b,r,x=0){let E=[],I=[g,y,b],C=I.indexOf(Math.max(g,y,b)),Q=r!==p&&++c;for(let R of[-.5,.5])for(let T of[-.5,.5])for(let M of[-.5,.5])E.push(A(m+R*g*i(x)-T*y*s(x),w+T*y*i(x)+R*g*s(x),B+M*b));for(let[R,T,M,S,k]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[R,T,M,S].map(_=>{let L=e.point(E[_],r,k),F=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((D,z)=>D*I[z]);return Q&&(o[L]=[F[C]-20-c*.37%5,F[0]+F[1]+F[2]-F[C]+c*.119]),L}))}let p=13542229,d=9852985,v=14064221;f(0,.078,0,.302,.16,.51,7357482),f(0,.164,0,.296,.013,.494,5321250);for(let m of[-1,1]){for(let w=0;w<3;w++)f(.15*m,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);f(.15*m,.217,0,.025,.012,.524,v),f(0,.114,.255*m,.3,.212,.023,d),f(0,.217,.255*m,.3,.014,.025,v),f(.191,.362,m*.249,.041,.298,.028,v,-.23),f(-.163,.105,m*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,m*.218),A(-.172,w,m*.218),.006,.006,p,6);f(.145,.22,.175*m,.038,.025,.056,p)}f(.202,.362,0,.024,.3,.518,d,-.23),f(.221,.508,0,.052,.02,.52,v,-.23),f(-.17,.169,0,.018,.061,.052,p),f(-.182,.173,0,.012,.023,.031,7755321),f(-.012,.2,.018,.276,.058,.013,v);for(let[m,w,B]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,y,b,r]of[[.171,.012,.059,v],[.183,.068,.048,B],[.251,.01,.059,v],[.261,.002,.013,5714463]])e.tube(A(m,g,w),A(m,g+y,w),b,b,r,12);for(let m=0;m<3;m++){let w=m*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,v,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,m===1?14719551:12273200)}}function dg(e,t,n,o){let{sin:s,cos:i}=Math,a=15785138,l=3693920,u=7619623,h=[[.09,0,l],[.117,.01,l],[.132,.036,a],[.139,.107,a],[.125,.172,a],[.096,.197,a],[.102,.201,l],[.101,.21,l],[.09,.216,a],[.062,.23,a],[0,.235,a]];e.grid(h.length-1,28,(A,c,f,p)=>{let[d,v,m]=h[p],w=-A*bt;e.point(ve(t+d*i(w),n+v,o+d*s(w)),m,.91+.16*i(w)+.07*s(2*w))}),e.tube(ve(t,n+.228,o),ve(t,n+.256,o),.015,.019,u),e.blob(t,n+.261,o,.035,.015,.035,u),e.grid(12,12,(A,c)=>{let f=A*bt,p=.052-.032*c+.006*c**12;e.point(ve(t-.091-.144*c+.69*p*s(f),n+.073+.13*c-.021*s(bt*c)+.73*p*s(f),o+p*i(f)),c>.95?l:a,.92+.14*s(f))}),e.tube(ve(t-.235,n+.203,o),ve(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,c)=>{let f=Math.PI*c,p=bt*A,d=c>.33&&c<.67,v=d?.017:.006;e.point(ve(t+i(p)*v,n+.15+(.209+v*s(p))*s(f),o+(.132+v*s(p))*i(f)),d?u:l,.91+.22*s(p))})}var lo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},jo={creel:{f:-.05,r:-(lo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},T0=(e,t,n)=>Math.max(t,Math.min(n,e));function Y1(e,t,n,o,s,i,a=.09){let l=Math.cos(o),u=Math.sin(o),h=[];for(let[v,m]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=v*i/2,B=m*s/2;h.push({lf:w,lr:B,g:e(t+w*l-B*u,n+w*u+B*l)})}let A=(h[1].g+h[2].g-(h[0].g+h[3].g))/(2*i),c=(h[2].g+h[3].g-(h[0].g+h[1].g))/(2*s),f=T0(Math.atan(A),-a,a),p=T0(Math.atan(c),-a,a),d=-1/0;for(let v of h)d=Math.max(d,v.g-(v.lf*Math.tan(f)+v.lr*Math.tan(p)));return{f:t,r:n,y:d,yaw:o,tiltF:f,tiltR:p}}function j1(e,t=.02){let n=lo.log,o={},s=(c,f)=>{let p=-1/0;for(let d=0;d<=8;d++){let v=c+(f-c)*d/8;p=Math.max(p,e(0,v))}return p},i=s(-n.len/2,0),a=s(0,n.len/2),l=i+n.axisUp-n.sink,u=a+n.axisUp-n.sink,h=Math.atan2(u-l,n.len/2),A=(l+u)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:h,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Y1(e,jo.creel.f,jo.creel.r,jo.creel.yaw,lo.creel.w,lo.creel.d),o.kit=Y1(e,jo.kit.f,jo.kit.r,jo.kit.yaw,lo.kit.w,lo.kit.d);{let c=lo.net,f=-(n.len/2-c.hoop/2+.13),p=n.r+c.handleR,d=c.rests,v=Math.hypot(d,p),m=d,w=e(-m,f),B=A-w;for(let r=0;r<6;r++)m=Math.sqrt(Math.max(.01,v*v-B*B)),w=e(-m,f),B=A-w;let g=Math.atan2(B,m),y=Math.asin(T0(p/v,-1,1)),b=g+y;o.net={butt:{f:-m,r:f,y:w},up:b,toward:1,hoop:c.hoop,handle:c.handle,reach:d,contact:{f:-m+d*Math.cos(b),y:w+d*Math.sin(b)}}}{let c=lo.rod,f=.62,p={f:.35,r:f},d={f:1.4,r:f+.28},v=e(p.f,p.r),m=e(d.f,d.r),w={f:p.f-.05,r:p.r-.01,y:v+c.butt},B={f:d.f,r:d.r,y:m+c.rest},g=Math.hypot(B.f-w.f,B.r-w.r),y=B.y-w.y,b=Math.atan2(y,g),r=Math.atan2(B.r-w.r,B.f-w.f),x=Math.hypot(g,y)/c.len,E=C=>{let Q=C*c.len,R=Math.max(0,C-x),T=.06*R*R/(1-x)**2;return{f:w.f+Math.cos(b)*Math.cos(r)*Q,r:w.r+Math.cos(b)*Math.sin(r)*Q,y:w.y+Math.sin(b)*Q-T}};o.rod={butt:w,pitch:b,az:r,atRest:x,len:c.len,at:E,tip:E(1)},o.rests=[p,d].map((C,Q)=>{let R=Math.hypot(C.f-w.f,C.r-w.r)/Math.cos(b)/c.len,T=E(R),M=Q?m:v;return{f:T.f,r:T.r,g:M,u:R,h:T.y-M-(Q?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-c.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:Et,cos:ro,PI:yo,min:Is,max:qr,abs:Cs}=Math,Wo=yo*2,yn=(e,t,n)=>new j(e,t,n),Bs=(e,t,n)=>e+(t-e)*n,Or=(e,t,n)=>{let o=Is(1,qr(0,(n-e)/(t-e)));return o*o*(3-2*o)},J1=0,X1=1,Pi=3,D0=4,hg=5,$1=6,z0=7,pr=lo.log.len/2,mg=lo.log.r,pg=e=>-pr+.03+.014*Et(2*e+.6)+.008*Et(5*e+2),gg=e=>pr-.026+.01*Et(4*e)+.006*Et(9*e+1);function Z1(e,t){let n=qr(0,ro(t)),o=qr(0,-ro(t)),s=qr(0,e),i=Or(2.35,2.05,Cs(t))*Or(-.2,-.12,e)*Or(.62,.56,e),a=1-.75*i,l=qr(Or(-.012,.012,pg(t)-e),Or(-.012,.012,e-gg(t)));return mg+.01*s+.08*s*s+.014*n*Or(-.45,-.1,e)+.024*o*o-.01*l-.009*i*Or(.35,.9,Cs(t))+a*(.005*Et(3*t+1.3+e*2.1)+.003*Et(5*t-e*3.4)+(1-l)*.005*Et(t*23+2.2*Et(e*7+t*2))*(.4+.6*Et(e*11+t*5)**2))}var _0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},mr=e=>{let t=e/_0.rim;return Bs(.176,.214,t)+.064*Et(yo*Is(1,t**.8))**.9-.006};function vg(e){let t=mi(),n=e.log.pitch,o=yn(0,Et(n),ro(n)),s=yn(0,ro(n),-Et(n)),i=yn(0,e.log.axisY,0),a=(g,y,b)=>{let r=i.clone().addScaledVector(o,g).addScaledVector(s,b*ro(y));return r.x+=b*Et(y),[r.x,r.y,r.z]},l=e.creel,u=yn(ro(l.yaw),Math.tan(l.tiltF),Et(l.yaw)).normalize(),h=yn(-Et(l.yaw),Math.tan(l.tiltR),ro(l.yaw)).normalize(),A=h.clone().cross(u).normalize(),c=u.clone().cross(A).normalize(),f=c.clone().cross(A),p=(g,y,b)=>{let r=yn(l.f,l.y,l.r).addScaledVector(c,y*ro(g)).addScaledVector(A,b).addScaledVector(f,y*Et(g));return[r.x,r.y,r.z]},d=Math.atan2(-f.x*.85-f.z*-.3,-c.x*.85-c.z*-.3),v=g=>{let y=(Q,R,T)=>{let M=t.count;return t.net(Q,R,T),M};t.id=0,y(g?40:8,g?68:16,(Q,R)=>{let T=Bs(-pr,pr,R),M=Q*Wo-yo;t.put(a(T,M,Z1(T,M)),T,M,J1)});for(let Q of[-1,1])t.id=Q<0?0:1,t.net(g?3:1,g?48:16,(R,T)=>{let M=R*Wo*-Q-yo,S=Z1(Q*pr,M)*T;t.put(a(Q*(pr+.0012*(1-T)*Et(M*3)),M,S),S*Et(M),S*ro(M),X1)});{let Q=[-.34,2.36,.19],R=yn(...a(-.42,2.36,.6)).sub(yn(...a(...Q))).normalize(),T=a(...Q),M=g?16:6;t.id=2,t.turned(T,[R.x,R.y,R.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],J1,M,S=>1+.05*Et(3*S+1)),t.id=3,t.turned(T,[R.x,R.y,R.z],[[.15,.036],[.1515,.018],[.151,2e-4]],X1+.5,M)}let{rim:x,stakes:E,rows:I}=_0;t.id=0,t.net(g?6:3,g?28:12,(Q,R)=>{let T=Bs(.004,x,R);t.put(p(-Q*Wo,mr(T)-.0085,T),Q,R,g?hg:Pi+.5)});let C=Q=>x+.01+_0.lid*(1-(Q/.222)**2);if(!g)t.net(3,12,(Q,R)=>{let T=.226*(1-R);t.put(p(-Q*Wo,T,C(T)),Q,R,Pi+.5)});else{let Q=(x-.016)/I,R=2,T=2,M=(_,L,F,D,z,N)=>{t.id=_,t.net(R,D,(P,H)=>{let U=P*Wo,G=ro(yo*(E*P+_)),W=(H-.5)*yo,[V,K,O,X]=F,re=N*G;t.put(p(-U,V(K)+(O?re+.0052*ro(W):z*Et(W)*.5),K+(O?Et(W)*z*.56:0)+(O?0:re+.005*ro(W))),P*V(K)*Wo,H,Pi+.49*(.5+.5*G))})};for(let _=0;_<I;_++)M(_,0,[mr,.01+Q*(_+.5),1,0],E*T,Q,.0042);for(let _=0;_<E;_++){let L=-_/E*Wo;t.id=_,t.cord(Array.from({length:6},(F,D)=>{let z=.004+(x-.004)*D/5;return p(L,mr(z),z)}),.004,D0,4)}for(let[_,L,F,D]of[[mr(x)-.001,x+.001,.0068,15],[.224,x+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(N,P)=>{let H=P/72*Wo,U=H*D+z*Wo/3;return p(-H,_+F*.72*ro(U),L+F*.72*Et(U))}),F*.78,D0,3);for(let _=0;_<12;_++){let L=.216-_*.0172;t.id=60+_,t.net(2,E*T,(F,D)=>{let z=F*Wo,N=ro(yo*(E*F+_)),P=(D-.5)*yo,H=qr(.002,L+Et(P)*.0098);t.put(p(-z,H,C(L)+.0034*N*Is(1,L/.06)+.0046*ro(P)+(L-H)*.3),F*L*Wo,D,Pi+.49*(.5+.5*N))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(L,F)=>{let D=F/32,z=.01+.056*Et(yo*D)**.62,N=(D-.5)*.17,P=D*26+_*yo,H=d+yo/2,U=.0052*ro(P),G=C(Cs(N))-.008+z+.0052*Et(P);return p(H+Math.atan2(U,N),Math.hypot(N,U),G)}),.0052,D0,5);let S=(_,L,F,D)=>{t.id=D;let z=_.length-1,N=0,P=_.map(H=>yn(...H));t.net(z,5,(H,U,G,W)=>{let V=P[Is(z,W+1)].clone().sub(P[qr(0,W-1)]).normalize(),K=yn(l.f,l.y+.2,l.r),O=P[W].clone().sub(K);O.addScaledVector(V,-O.dot(V)).normalize();let X=V.clone().cross(O);!G&&W&&(N+=P[W].distanceTo(P[W-1]));let[re,ee]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][G],ce=P[W].clone().addScaledVector(X,re*L).addScaledVector(O,ee);t.put([ce.x,ce.y,ce.z],N,re,F)})},k=[];for(let _=0;_<=26;_++){let L=Bs(-.222,.222,_/26);k.push(p(L<0?d+yo:d,Cs(L),C(Cs(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=x-_;k.push(p(d,mr(Is(L,x))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}S(k,.0135,$1,0);{let _=x-.063,L=mr(_)+.015,F=.0205/L,D=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(D.map(([z,N])=>p(d+z,L,_+N)),.0021,z0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([z,N])=>p(d+z,L+.0022,_+N)),.0014,z0,5)}S(Array.from({length:41},(_,L)=>{let F=L/40,D=d+Bs(-1.62,1.5,F),z=x-.017-.225*Et(yo*F)**.75-.018*F;return p(D,mr(z)+.011+.006*Et(yo*F),z)}),.0125,$1,1);for(let[_,L]of[[d-1.62,x-.017],[d+1.5,x-.035]])t.id=1,t.cord(Array.from({length:17},(F,D)=>{let z=D/16*Wo;return p(_+ro(z)*.0165/.22,mr(L)+.0125,L+Et(z)*.0165)}),.0023,z0,6)}};v(!0);let m=t.index.length;v(!1);let w=t.mesh("","",null,"","").geometry,B=w.index.array;return{geometry:w,near:new Ue(B.slice(0,m),1),far:new Ue(B.slice(m),1)}}function eu(e,t,n){let{geometry:o,near:s,far:i}=vg(t),a=new ft({side:lt,fog:!0});o.setIndex(s),a.name="log-and-creel",n(a);let l=a.onBeforeCompile,u=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(A,c)=>{l.call(a,A,c),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+xg+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},a.customProgramCacheKey=()=>u()+"|log-and-creel";let h=new Ce(o,a);return h.name="The log and the creel",h.position.set(e.x,0,e.z),h.castShadow=!0,h.receiveShadow=!1,h.userData.lod={near:s,far:i,on:"near"},h}var xg=`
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
    float to = -${(pr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(pr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var It={x:42.45,z:-12.6},wn={x0:It.x-4.5,x1:It.x+9.5,z0:It.z-12,z1:It.z+12},tu=lo.log.len/2,Jo={f:.42,r:.32,w:.28},L0={f:2.6,r:.15,w:.45},Ss=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,yg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${It.x.toFixed(3)}, ${It.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-tu).toFixed(3)}), vec2(0.0, ${tu.toFixed(3)})) - ${(lo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ss(jo.creel)}), dKit = length(q - ${Ss(jo.kit)});
  float dPath = stationSeg(q, vec2(${Jo.f}, 0.0), vec2(${L0.f}, ${L0.r})) - ${L0.w};
  vec2 rug = abs(q - ${Ss(Uo)}) - vec2(${Uo.halfF}, ${Uo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Jo.f}, ${-Jo.r}), vec2(${Jo.f}, ${Jo.r})) - ${Jo.w},
              min(dRug,min(dCreel - ${(lo.creel.w/2+.02).toFixed(3)}, dKit - ${(lo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,F0=(e,t,n,o,s,i)=>{let a=s-n,l=i-o,u=Math.max(0,Math.min(1,((e-n)*a+(t-o)*l)/(a*a+l*l)));return Math.hypot(e-n-a*u,t-o-l*u)};function wg(e,t){let n=F0(e,t,Jo.f,-Jo.r,Jo.f,Jo.r)-Jo.w,o=F0(e,t,-.21,.55,2.3,-.09)-.18,s=F0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,s)+.08)/.5)))}var Eg="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",ou="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",nu="// STATION_ROOT_SCALE";function ru({scene:e,light:t,water:n=.02,time:o={value:0}}){let s=(y,b,r)=>new j(It.x+y,b,It.z+r),i=[],l=Math.ceil((wn.x1-wn.x0)/.5),u=Math.ceil((wn.z1-wn.z0)/.5),h=Array.from({length:l*u},()=>[]),A=(y,b)=>[Math.floor((y-wn.x0)/.5),Math.floor((b-wn.z0)/.5)];function c(y){let b=y.geometry.attributes.position,r=y.geometry.index;if(!b)return;y.updateWorldMatrix(!0,!1);let x=[new j,new j,new j],E=r?r.count:b.count;for(let I=0;I<E;I+=3){for(let F=0;F<3;F++)x[F].fromBufferAttribute(b,r?r.getX(I+F):I+F).applyMatrix4(y.matrixWorld);let C=Math.min(x[0].x,x[1].x,x[2].x),Q=Math.max(x[0].x,x[1].x,x[2].x),R=Math.min(x[0].z,x[1].z,x[2].z),T=Math.max(x[0].z,x[1].z,x[2].z);if(Q<wn.x0||C>wn.x1||T<wn.z0||R>wn.z1)continue;let M=i.length;i.push(x.map(F=>[F.x,F.y,F.z]));let[S,k]=A(C,R),[_,L]=A(Q,T);for(let F=Math.max(0,S);F<=Math.min(l-1,_);F++)for(let D=Math.max(0,k);D<=Math.min(u-1,L);D++)h[D*l+F].push(M)}}function f(y,b,r=!1){let[x,E]=A(y,b);if(x<0||E<0||x>=l||E>=u)return r?n:null;let I=-1/0,C=1/0,Q=n;for(let R of h[E*l+x]){let[T,M,S]=i[R],k=(M[2]-S[2])*(T[0]-S[0])+(S[0]-M[0])*(T[2]-S[2]);if(Math.abs(k)>1e-12){let _=((M[2]-S[2])*(y-S[0])+(S[0]-M[0])*(b-S[2]))/k,L=((S[2]-T[2])*(y-S[0])+(T[0]-S[0])*(b-S[2]))/k,F=1-_-L;_>=-1e-6&&L>=-1e-6&&F>=-1e-6&&(I=Math.max(I,_*T[1]+L*M[1]+F*S[1]))}if(r)for(let _ of i[R]){let L=(_[0]-y)**2+(_[2]-b)**2;L<C&&(C=L,Q=_[1])}}return I>-1/0?I:r?Q:null}let p=(y,b)=>f(y,b,!0),d=(y,b=16777215)=>{let r=new ft({map:y,color:b,side:lt,fog:!0});return t(r),r},v=(y,b)=>{let r=[],x=[],E=[],I=[],C=new j,Q=new ar;for(let S of b)S.updateMatrixWorld(!0),S.traverse(k=>{if(!k.isMesh)return;let{position:_,normal:L}=k.geometry.attributes,F=r.length/3,D=k.material.color;Q.getNormalMatrix(k.matrixWorld);for(let z=0;z<_.count;z++)r.push(...C.fromBufferAttribute(_,z).applyMatrix4(k.matrixWorld)),x.push(...C.fromBufferAttribute(L,z).applyMatrix3(Q).normalize()),E.push(D.r,D.g,D.b);for(let z of k.geometry.index.array)I.push(F+z);k.geometry.dispose()});let R=new at;R.setIndex(I),R.setAttribute("position",new _e(r,3)),R.setAttribute("normal",new _e(x,3)),R.setAttribute("color",new _e(E,3));let T=d(null);T.vertexColors=!0;let M=new Ce(R,T);return M.name=y,M},m=new qt;m.name="fishing_station";async function w(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let y=j1((F,D)=>p(It.x+F,It.z+D),n);m.add(g.seat=eu(It,y,t));let b=fA({material:F=>new ft({...F,fog:!0}),light:t});b.draw((F,D)=>{let z=y.rod.at(F);return D.set(It.x+z.f,z.y,It.z+z.r)});let r=new qt,x=new ft({color:7230779}),E=y.rod.az,I=new j(-Math.sin(E),0,Math.cos(E));for(let F of y.rests){let D=s(F.f,F.g+F.h,F.r),z=new Ce(new Gt(.011,.014,F.h+.1,6),x);z.position.copy(D).add(new j(0,-(F.h+.1)/2,0)),r.add(z);for(let N of[-1,1]){let P=new j(0,1,0).addScaledVector(I,N*.75).normalize(),H=new Ce(new Gt(.006,.009,.07,5),x);H.position.copy(D).addScaledVector(P,.035),H.quaternion.setFromUnitVectors(new j(0,1,0),P),r.add(H)}}let C=new Xf(new at().setFromPoints(y.line.pts.map(F=>s(F.f,F.y,F.r))),new Jf({color:15920868,transparent:!0,opacity:.8,fog:!0})),Q=new qt,R=new Ce(new cr(1,18,12),new ft({color:16052195}));R.scale.set(.03,.065,.03),R.position.y=0;let T=new Ce(new Gt(.006,.009,.075,8),new ft({color:14704687}));T.position.y=.1,Q.add(R,T),Q.position.copy(s(y.float.f,y.float.y,y.float.r));let M=b.group.children[0];b.group.remove(M);let S=v("rod_fittings",[b.group,Q]),k=v("rod_rests",[r]);for(let F of[M,S,k])F.castShadow=!0;M.frustumCulled=!0,m.add(M,S,k,C),g.resting=[M,S,C];let _=[],L=[];for(let F of i){let D=F.map(z=>wg(z[0]-It.x,z[2]-It.z));if(!(Math.max(...D)<.01&&!F.some(z=>Math.abs(z[0]-It.x)<2.2&&Math.abs(z[2]-It.z)<2.1)))for(let z=0;z<3;z++)_.push(F[z][0],F[z][1]+.012,F[z][2]),L.push(D[z])}if(_.length){let F=new at;F.setAttribute("position",new _e(_,3)),F.setAttribute("aWorn",new _e(L,1)),F.computeVertexNormals();let D=new ft({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(D);let z=D.onBeforeCompile,N=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(H,U)=>{z.call(D,H,U),H.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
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
            vec2 matEdge = max(abs(q-${Ss(Uo)}) - vec2(${Uo.halfF},${Uo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ss(jo.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>N()+"|worn";let P=new Ce(F,D);P.renderOrder=1,m.add(P)}return g.picnic=K1(It,p,y,t),m.add(V1(It,p,n,t,o),g.picnic),e.add(m),g.picnic.updateWorldMatrix(!0,!1),g.layout=y,console.info(`station: seat ${y.seat.y.toFixed(2)} m (${(y.seat.y-p(It.x,It.z)).toFixed(2)} over the turf), log pitched ${(y.log.pitch*57.3).toFixed(1)} deg, net at ${(y.net.up*57.3).toFixed(0)} deg, rod ${(y.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),y}function B(y,b=()=>null){let r=0,x=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let Q=I.onBeforeCompile,R=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(T,M)=>{Q.call(I,T,M);for(let[S,k]of C){if(!T.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",I.name||I.type,S);continue}T.vertexShader=T.vertexShader.replace(S,S+k)}T.vertexShader=yg+T.vertexShader,C[0][0]===nu&&T.fragmentShader?.includes("vEntryRest")&&(T.fragmentShader=T.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${It.x}, ${It.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>R()+"|station",I.needsUpdate=!0,r++},E=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return y.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let Q of[I.material,b(I.material)])x(Q,[[nu,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Eg," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(x(I.material,[[ou,E]]),x(I.customDepthMaterial,[[ou,E]]))}),r}let g={sampleGround:c,build:w,clearMeadow:B,ground:p,turfAt:f,group:m,layout:null,resting:[],SEAT:It,footprint:{...It,rug:Uo,creel:jo.creel}};return g}var au=`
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
`;var{sin:su,cos:H0,tan:bg,abs:Bg,min:Gi,max:Ig}=Math,Dt=(e,t,n)=>new j(e,t,n),Ua=.3176,Ui=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),iu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Pn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},gr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Vt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Gn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Cg=90,Sg=lr;function cu(e=Dt(1,1,1),t=!1,n=()=>Vt.foot){let{piece:o,bolt:s,mesh:i}=Ea(e,t,Cg),a=Dt(1,0,0),l=Dt(0,H0(Ua),-su(Ua));Ui.forEach((c,f)=>o(1+f,Dt(-c.l+.004*f,c.y,c.z),Dt(c.l-.003*f,c.y,c.z),Dt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(p,d,v,m)=>{let w=m>.3?f<2:m<-.3?f>0:!1,B=(d+c.t)/(2*c.t);return(w?1-.72*Gi(1,B*1.8):1)*(d>0?.72:1)}})),iu.forEach((c,f)=>o(4+f,Dt(-c.l,c.y,c.z),Dt(c.l,c.y,c.z),l,c.w,c.t,{r:.014,rows:f?26:46,dark:(p,d,v,m)=>m<-.3&&f<2?.62:m>.3&&f>0?.8:1}));for(let c of[-1,1]){let f=bg(Ua),p=d=>Dt(c*Pn.x,d,Pn.z0-f*1.013*d);o(c>0?7:8,p(Pn.y[0]),p(Pn.y[1]),a,Pn.w,Pn.t,{rows:14,r:.013,dark:(d,v,m,w,B)=>((Pn.y[0]+Pn.y[1])/2+m*H0(Ua)<-.1?.72:1)*(B<-.3||B>.3?1:.94)}),o(c>0?9:10,Dt(c*gr.x,gr.y,gr.z[0]),Dt(c*gr.x,gr.y,gr.z[1]),a,gr.w,gr.t,{rows:8,dark:()=>.62}),Vt.z.forEach(([d,v],m)=>{let w=b=>Dt(c*Vt.x,b,d+v*(Vt.from-b)),B=()=>{let b=Vt.foot;for(let r=0;r<4;r++)b=Ig(Vt.foot-.6,Gi(Vt.foot,n(c*Vt.x,d+v*(Vt.from-b))-.05));return b},g=B(),y=w(Vt.top).distanceTo(w(g))/2;o(11+m*2+(c>0?0:1),w(Vt.top),w(g),a,Vt.w,Vt.t,{rows:8,r:.013,dark:(b,r,x)=>.66+.34*Gi(1,(x+y)/.1)})}),o(c>0?15:16,Dt(c*Gn.x,Gn.y,Gn.z[0]),Dt(c*Gn.x,Gn.y,Gn.z[1]),a,Gn.w,Gn.t,{rows:7,r:.01,caps:[0,0],dark:(d,v,m)=>.7+.3*Gi(1,(.2875-Bg(m)-.055)/.05)})}let u=0,h=Dt(0,su(Ua),H0(Ua));for(let c of[-1,1]){for(let[f,p]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let d of p)s(Dt(c*(.872+.006*Sg(u)),Ui[f].y+Ui[f].t-4e-4,Ui[f].z+d),Dt(0,1,0),u++);iu.forEach((f,p)=>{for(let d of p<2?[-.055,.055]:[0])s(Dt(c*Pn.x,f.y,f.z).addScaledVector(l,d).addScaledVector(h,f.t-4e-4),h,u++)});for(let f of[-.288])for(let[p,d]of Vt.z)s(Dt(c*(Vt.x+Vt.w-4e-4),f,p+d*(Vt.from-f)),Dt(c,0,0),u++);for(let f of[-.119,.426])s(Dt(c*(Vt.x+Vt.w-4e-4),Gn.y,f),Dt(c,0,0),u++)}let A=i();return A.computeBoundingSphere(),A.boundingBox=new dt(Dt(-1.081,-.841,-.567),Dt(1.08,.839,.564)).applyMatrix4(new st().makeScale(1/e.x,1/e.y,1/e.z)),A}var lu=ba+`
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
`;function fu(e,t,n,o,s){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+lu+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Wi(e,t,n){let{x:o,z:s,plate:i,arm:a,hood:l,glass:u,cage:h,foot:A,end:c}=t;e.userData.lantern=t;let f=e.onBeforeCompile,p=e.customProgramCacheKey.bind(e),d="-lantern-"+JSON.stringify(t),v=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>p()+d,e.onBeforeCompile=(m,w)=>{f(m,w),m.uniforms.uGardenBrush=co(),m.vertexShader=`varying vec4 vLantern;
`+m.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${i} && gl_VertexID<${c}){
        float part=gl_VertexID<${a}?1.:gl_VertexID<${l}?2.:gl_VertexID<${u}?3.:
                   gl_VertexID<${h}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),m.fragmentShader=`varying vec4 vLantern;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${s.toFixed(5)});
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
      #include <opaque_fragment>`)}}var{abs:Vr,sin:Wa,cos:Au,pow:uu,max:Ms}=Math;function du(e){let t=0;for(let n=0;n<e.count;n++){if(Vr(e.getY(n))>.002)continue;let o=e.getX(n),s=e.getZ(n),i=vt.x[o<0?0:1],a=vt.z[s<0?0:1];Vr(o-i)>.17||Vr(s-a)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,a+(s<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function hu(e,t,n){let a=[],l=[],u=[];function h(d,v,m,w,B){let g=d*e*.5,y=v*n*.5,b=Vr(g),r=Vr(y),x=.082,E=Ms(0,b-e*.5+x),I=Ms(0,r-n*.5+x),C=1-x/Ms(x,Math.sqrt(E*E+I*I)),Q=Math.exp(-10*(g-.034)*(g-.034)),R=uu(Ms(0,v),6),T=(N,P)=>Ms(0,1-Vr(g-N)/P),M=R*(.023*T(-.49,.094)+.012*T(-.254,.042)+.027*T(.49,.061)+.009*T(.394,.092)),S=.0029*Wa(17*g+7*y)+.002*Wa(4*g-22*y+.7),k=uu(Vr(d),6),_=t*.5-w+S-.007*Q-.003*R-M*B,L=.0023*Au(32*g+3*y)+.003*Wa(12*g+7*y),F=g-d*(m+E*C)-d*k*(.006+.008*Au(14*y)+.002*Wa(19*y+_*74)),D=y-v*(m+I*C)-R*(.006+.01*Q+L+M*B*.69);a.push(F,_,D);let z=(.94+.027*Wa(16*g+3*v)+.034*Wa(3*g-8*y)+Q*.106)*(1-.27*M/.024)*(1+.092*B);return l.push(.52*z,.437*z,.32*z),a.length/3-1}for(let d=0;d<=16;d++)for(let v=0;v<=36;v++){let m=h(2*v/36-1,2*d/16-1,.034,0,0);!v||!d||(v===1&&d===1||v===36&&d===16?u.push(m-37-1,m-1,m,m-37-1,m,m-37):u.push(m-37-1,m-1,m-37,m-37,m-1,m))}let A=[];for(let d=0;d<36;d++)A.push(d);for(let d=0;d<16;d++)A.push(d*37+36);for(let d=36;d>0;d--)A.push(592+d);for(let d=16;d>0;d--)A.push(d*37);let c=A;for(let[d,v,m]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(B=>h(2*(B%37)/36-1,2*Math.floor(B/37)/16-1,d,v,m));for(let B=0;B<w.length;B++){let g=(B+1)%w.length;u.push(c[B],c[g],w[B],c[g],w[g],w[B])}c=w}let f=h(0,0,0,t,0);for(let d=0;d<c.length;d++)u.push(c[d],c[(d+1)%c.length],f);let p=new at;return p.setAttribute("position",new _e(a,3)),p.setAttribute("color",new _e(l,3)),p.setIndex(u),p.computeVertexNormals(),p}function mu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=co(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var pu=`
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
}`;var Mg=`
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
}`,Qg=`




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
}`;function Oi(e,t,n,o,s,i=null,a=!1){let l=a&&e.userData?.lantern;e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uGardenSun:t,uGardenLive:s,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(u.uniforms.uTimber=vo(),u.vertexShader=`varying vec3 vPlank;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),u.fragmentShader=Go+pu+Qg+Mg+`varying vec3 vPlank;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${l?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(u.uniforms.uGardenBrush=co()),i&&(u.uniforms.uSillFlowerDetail={value:i},u.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v537-"+!!i+"-"+a,l&&Wi(e,l,!1)}var Rg=`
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
`;function gu(e,t,n,o){let s=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{s(a),e.isMeshDepthMaterial||LA(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=Rg+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var kg=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Tg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Dg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),zg=new Set(["tree"]),Xt=new Set(kg.filter(e=>!Tg.has(e)&&(!zg.has(e)||Dg.has(e)))),vu=[...Xt].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var Kr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,vr=16,Xo={rect:{value:Array.from({length:vr},()=>new pt(0,0,-1,-1))},wall:{value:new Float32Array(vr).fill(-9)},kind:{value:new Float32Array(vr)},n:0};function xu(e,t=!1,n=-3.52,o=1.47){if(Xo.n>=vr)return;let s=e.max.x-e.min.x,i=e.max.z-e.min.z,a=Xo.n++;i<s?(Xo.rect.value[a].set(e.min.x,e.min.y,e.max.x,e.max.y),Xo.wall.value[a]=e.min.z>n?0:1):(Xo.rect.value[a].set(-e.max.z,e.min.y,-e.min.z,e.max.y),Xo.wall.value[a]=e.min.x<o?2:3),Xo.kind.value[a]=t?1:0}var yu=`uniform vec4 uHwOpen[${vr}]; uniform float uHwOpenWall[${vr}], uHwOpenKind[${vr}];
`,wu=`{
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
    for(int i=0;i<${vr};i++){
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
}`,Eu=`{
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
}`,bu=`{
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
}`,Bu=`{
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
}`,_g=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,Lg=`{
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
}`;function Iu(e,t){let n=new Fe(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0]));e.onBeforeCompile=o=>{o.uniforms.uTimber=vo(),o.uniforms.uDoorSize={value:n},o.vertexShader=`varying vec3 vDoorEye;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),o.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+Go+Kr+_g+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Lg)},e.customProgramCacheKey=()=>"door-light-v469"}var Cu=Xt.has("house");function Su(e,t,n,o,s,i,a=!1){let l=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear();e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:l(a?[103,106,98]:Cu?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:Cu?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),u.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),u.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Kr+s+u.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Bu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+a}var ko=.05,Un=800,Oa=720,qa=-12,Qs=-20,{smoothstep:Mu}=St;function Rs(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function ks(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Qu(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(Un*Oa*2);function s(h,A,c,f,p){let d=(h-qa)/ko-.5,v=(A-Qs)/ko-.5;for(let m=Math.max(0,Math.ceil(v-11));m<=Math.min(Oa-1,v+11);m++)for(let w=Math.max(0,Math.ceil(d-11));w<=Math.min(Un-1,d+11);w++){let B=(w-d)*ko,g=(m-v)*ko,y=B*c+g*f,b=g*c-B*f,r=1-y*y*20-b*b*64,x=1-y*y*3.45-b*b*5.4,E=2*(m*Un+w);r>0&&(o[E]+=p*r*r),x>0&&(o[E+1]+=p*x*x)}}for(let[h,A]of e.entries()){let c=0,f=A.slice(1).map(([v,m],w)=>{let[B,g]=A[w],y=v-B,b=m-g,r=Math.hypot(y,b);return c+=r,{x:B,z:g,u:y/r,v:b/r,start:c-r,end:c}}),p=[132,48,138][h],d=[4.3,3.1,1.35][h];for(let v=0;v<p;v++){let m=v%9===0,w=(n()+n()+n()-1.5)*.78+(m?(v%2?1:-1)*1.13:0),B=6.283*n(),g=.51+.21*n(),y=v%2?1:-1,b=0,r=c-n()**2*d;for(let x=n()*g;x<r;x+=g+.11*(n()-.5)){for(;x>f[b].end;)b++;let E=f[b],I=x-E.start,C=h===1?0:1-Mu(x,.15,2.2),Q=ks(x,h)+.3*C,R=w+.19*Math.sin(B+x*1.12)+.13*(n()-.5),T=Rs(x,h)+Q*R+y*(.068+.042*n()),M=E.x+I*E.u-T*E.v,S=E.z+I*E.v+T*E.u;s(M,S,E.u,E.v,(m?.72:1)*(1-Mu(x,r-.85,r))),y=-y}}}let i=new Uint8Array(o.length);for(let h=0;h<o.length;h+=2)o[h+1]&&(i[h]=Math.round(255*(1-Math.exp(-.154*o[h]))),i[h+1]=Math.round(255*(1-Math.exp(-.027*o[h+1]))));for(let h=Math.floor((11-Qs)/ko);h<Oa;h++){let A=Qs+(h+.5)*ko;for(let c=Math.floor((9-qa)/ko);c<(12-qa)/ko;c++){let f=qa+(c+.5)*ko,p=w1(f,A);if(!p)continue;let d=2*(h*Un+c);i[d]=Math.max(i[d],Math.round(255*.73*p)),i[d+1]=Math.max(i[d+1],Math.round(255*.84*Math.sqrt(p)))}}o=null;let a=new Po(i,Un,Oa,or);a.minFilter=a.magFilter=Pt,a.needsUpdate=!0;let l=new pt(qa,Qs,ko*Un,ko*Oa);function u(h,A,c=0){let f=(h-qa)/ko-.5,p=(A-Qs)/ko-.5,d=Math.floor(f),v=Math.floor(p);if(d<0||v<0||d>=Un-1||v>=Oa-1)return 0;let m=(v*Un+d)*2+c,w=m+2*Un;return((i[m]*(1-f+d)+i[m+2]*(f-d))*(1-p+v)+(i[w]*(1-f+d)+i[w+2]*(f-d))*(p-v))/255}return{texture:a,frame:l,sample:u}}var Ru=Xt.has("ground"),ku=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Tu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Du=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Fg(e,{N:t,x0:n,z0:o,cw:s,ch:i}){let l=7.839999999999999;for(let u of[ku,Du,Tu])for(let h=1;h<u.length;h++){let[A,c]=u[h-1],[f,p]=u[h],d=f-A,v=p-c,m=d*d+v*v,w=Math.max(0,Math.floor((Math.min(A,f)-2.8-n)/s)),B=Math.min(t-1,Math.ceil((Math.max(A,f)+2.8-n)/s)),g=Math.max(0,Math.floor((Math.min(c,p)-2.8-o)/i)),y=Math.min(t-1,Math.ceil((Math.max(c,p)+2.8-o)/i));for(let b=g;b<=y;b++){let r=o+b*i-c;for(let x=w;x<=B;x++){let E=n+x*s-A,I=Math.max(0,Math.min(1,(E*d+r*v)/m)),C=E-I*d,Q=r-I*v,R=C*C+Q*Q;if(R>=l)continue;let T=(b*t+x)*4;e[T]=Math.max(e[T],Math.round(255*(1-Va(1.6,2.8,Math.sqrt(R)))))}}}}var Va=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Hg(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function N0(e,t,n,o=0,s=0){let{N:i,x0:a,z0:l,cw:u,ch:h}=e;function A(d,v,m,w){let B=new Int32Array(i),g=new Float64Array(i),y=Math.floor(d*m+w);for(let b=0;b<i;b++){let r=(d+b*v)*m+w,x=Math.floor(r),E=r-x;B[b]=x-y,g[b]=E*E*(3-2*E)}return{first:y,index:B,weight:g,n:B[i-1]+2}}let c=A(a,u,t,o),f=A(l,h,n,s),p=new Float64Array(c.n*f.n);for(let d=0;d<f.n;d++)for(let v=0;v<c.n;v++)p[v+d*c.n]=Hg(c.first+v,f.first+d);return(d,v)=>{let m=c.index[d]+f.index[v]*c.n,w=c.weight[d],B=f.weight[v],g=p[m]*(1-w)+p[m+1]*w,y=p[m+c.n]*(1-w)+p[m+c.n+1]*w;return g*(1-B)+y*B}}function Ng({N:e,cw:t,ch:n,h:o},s,i,a){let l=(t+n)*.25,u=Math.max(t,n);for(let h=0,A=0;h<e;h++)for(let c=0;c<e;c++,A++){let f=a[A]-i[A],p=Math.abs(f),d=f-Math.sign(f)*Math.min(l,p*.5);if(p<2*u&&c>0&&c<e-1&&h>0&&h<e-1){let v=(o[A+1]-o[A-1])/(2*t),m=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(v*v+m*m);if(w>.001){let B=Math.max(-p,Math.min(p,(s-o[A])/w));d+=(B-d)*(1-Va(u,2*u,p))}}a[A]=Math.max(-8,Math.min(8,d))}return a}function zu(e,t=.02,n={}){let{N:o,x0:s,z0:i,cw:a,ch:l,h:u}=e,h=Math.hypot(a,l),A=b=>{let r=new Float32Array(o*o);for(let x=0;x<o*o;x++)r[x]=b(x)?1e9:0;for(let x=0;x<o;x++)for(let E=0;E<o;E++){let I=x*o+E;if(!r[I])continue;let C=r[I];E>0&&(C=Math.min(C,r[I-1]+a)),x>0&&(C=Math.min(C,r[I-o]+l),E>0&&(C=Math.min(C,r[I-o-1]+h)),E<o-1&&(C=Math.min(C,r[I-o+1]+h))),r[I]=C}for(let x=o-1;x>=0;x--)for(let E=o-1;E>=0;E--){let I=x*o+E;if(!r[I])continue;let C=r[I];E<o-1&&(C=Math.min(C,r[I+1]+a)),x<o-1&&(C=Math.min(C,r[I+o]+l),E<o-1&&(C=Math.min(C,r[I+o+1]+h)),E>0&&(C=Math.min(C,r[I+o-1]+h))),r[I]=C}return r},c=A(b=>u[b]>t),f=A(b=>!(u[b]>t)),p=Ng(e,t,c,f),d=new Uint8Array(o*o*4);Fg(d,e);let v=N0(e,.075,.15,1.3,2.1),m=N0(e,.17,.3,5,9),w=Xt.has("band")?N0(e,.3,.3):null;for(let b=0;b<o;b++)for(let r=0;r<o;r++){let x=b*o+r,E=s+r*a,I=i+b*l,C=Math.max(r-1,0),Q=Math.min(r+1,o-1),R=Math.max(b-1,0),T=Math.min(b+1,o-1),M=(u[b*o+Q]-u[b*o+C])/((Q-C)*a),S=(u[T*o+r]-u[R*o+r])/((T-R)*l),k=Math.sqrt(M*M+1+S*S),_=(-M*.84+.242-S*.485)/k,L=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),F=.62*(v(r,b)-.5)+.38*(m(r,b)-.5);if(F=Math.tanh(4*F)*.5,L*=1+.3*F,w){let W=Math.hypot(15.3,5.4),V=((E-11.5)*15.3+(I- -7.7)*5.4)/(W*W),K=-5.4/W,O=15.3/W,X=(E-11.5)*K+(I- -7.7)*O+2.5*(w(r,b)-.5),re=Va(-1,1.5,X)*(1-Va(4,14,X))*Va(-.1,.1,V)*(1-Va(.92,1.12,V));L*=1-.52*re}let D=Math.min(1,Math.max(0,.5+(L-1)/.84));d[x*4+1]=Math.round(Math.min(c[x]/6,1)*255),d[x*4+2]=Math.round(D*255),d[x*4+3]=Math.round((.5+p[x]/16)*255)}let B=new Po(d,o,o,Io,so);B.magFilter=Pt,B.minFilter=Pt,B.generateMipmaps=!1,B.wrapS=B.wrapT=kn,B.flipY=!1,B.needsUpdate=!0;let g=new pt(s-.5*a,i-.5*l,o*a,o*l),y=Qu([qi,Vi,Ki]);return{tex:B,wear:y,uniforms:{uBedTile:mn.bed,uTread:{value:y.texture},uTreadFrame:{value:y.frame},uTreeFoot:{value:new Fe(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new pt},uStoneHalf:{value:new Fe},uHomeFrame:{value:new pt},uHomeHalf:{value:new Fe},uGround:{value:B},uGroundBox:{value:g}}}}function P0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],s=e[n],i=e[n+1],a=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(i[0]-s[0],i[1]-s[1])/.8));for(let u=0;u<l;u++){let h=u/l,A=h*h,c=A*h;t.push([0,1].map(f=>.5*(2*s[f]+(-o[f]+i[f])*h+(2*o[f]-5*s[f]+4*i[f]-a[f])*A+(-o[f]+3*s[f]-3*i[f]+a[f])*c)))}}return t.push(e[e.length-1]),t}var G0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),qi=P0(ku),Vi=P0(Du),Ki=P0(Tu),Cy=G0(qi),Sy=G0(Vi),My=G0(Ki),Ts=vu,Yr=hn+`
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
`;var To={half:55,near:200,far:700},_u={tan:.012,max:.5},Yi=e=>e.toFixed(4),Ds="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Do=Ts+hn+`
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
 float shK=4096./uShSize.x,texM=${Yi(2*To.half)}/uShSize.x,rFar=${Yi(_u.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${Yi(To.far-To.near)}*${Yi(_u.tan)}/texM;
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
`,Pg=`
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
`;function $o(e,t,n,o,{wind:s=!1,turf:i=!1,glass:a=!1,roof:l=!1,bark:u=!1,soft:h=!1,stiff:A=!1,skim:c=!1,trim:f=!1,leafy:p=!1,houseCentre:d=null,bank:v=null,ground:m=null}={}){let w=!!e.userData.glints,B=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=y=>{B(y),(i||u||f)&&(y.uniforms.uGardenBrush=co()),l&&(y.uniforms.uLimeTile=mn.lime),y.vertexShader=y.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(y.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(y.uniforms.uHouseCentre={value:d},y.uniforms.uTimber=vo()),i&&m&&Object.assign(y.uniforms,m.uniforms),i&&m&&v&&Object.assign(y.uniforms,{uSea:v.level,uBankTime:v.time});let b=i&&m&&!s;y.vertexShader=(b?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ds+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(s?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+y.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${s?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${b?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||c)&&(y.vertexShader=`uniform vec3 uSceneSun;
`+y.vertexShader),u&&(y.vertexShader=`varying vec3 vWoodRest;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),y.fragmentShader=`varying vec3 vWoodRest;
`+Pg+y.fragmentShader);let r=i&&m?`uniform mat4 uShMatrix;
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
`:"",E=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${i||u||p||w?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   float sceneVisibility=mix(1.,${i&&m?"apronShadow(vSceneGround)":c?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${i&&m?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&m&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive); }`:p?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
   ${f?`{ vec3 tn=normalize(vSceneNormal);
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
    ${Xt.has("house")?Eu:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${bu}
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
  `,I=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";y.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?Go+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Kr+pi+cA:"")+`
`+Do+(i&&m?Yr:"")+(i&&m&&v?b1:"")+r+x+y.fragmentShader.replace(I,E+I)},e.customProgramCacheKey=()=>g()+"-scene-light-v414-"+(l?"hw-":"")+(A?"stiff-":"")+(c?"skim-":"")+(p?"leafy-":"")+(w?"glints-":"")+[s,i,a,l,u,h,f,!!m,!!(i&&m&&v)].join("-"),e.needsUpdate=!0}function Lu(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:Ka,min:$t,max:jr,sqrt:Fu}=Math,xr={x:2.229,z:1.014,w:1.4,d:.62},ji=xr;function wo(e,t,n,o){let s=jr(Ka(e)-n,0),i=jr(Ka(t)-o,0);return Fu(s*s+i*i)}function Gg(e,t){let{x:[n,o],z:[s,i]}=vt,a=wo(e-(n+o)*.5,t-(s+i)*.5,(o-n)*.5,(i-s)*.5),l=wo(e-ji.x,t-ji.z,ji.w*.5+.045,ji.d*.5+.048),u=wo(e-1.466,t+8.19,.94,.54),h=.048+wo(e-1.466,t+8.708,1.036,.298),A=$t(Ka(e+1.921),Ka(e-5.838)),c=.074+wo(A,t-.927,.524,.208);return $t(a,l,u,h,c)}function zs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let s=o[0]*e+o[8]*n+o[12]-1.466,i=o[2]*e+o[10]*n+o[14]+8.38,a=$t(1,wo(s,i,1.04,.485)/.53);return $t(0,.026-(t+o[13]))*(1-a*a*(3-2*a))}function Hu(e,t,n,o,s,i,a,l){if(t>=.6)return zs(e,t,n,o);let u=s(e,n);if(u>=.25)return 0;let h=u-t,A=$t(1,(.25-u)/.1),c=A*A*(3-2*A);if(i){let f=1-.54*c;for(let p=a;p<a+2;p++){let d=i.getX(p),v=i.getZ(p),m=i.getY(p);(d*l.x)**2+(v*l.z)**2>.11**2||i.setXYZ(p,d*f,m+$t(0,-.016/l.y-m)*c,v*f)}}return(h-jr(.012,$t(.023,h)))*c}function _s(e,t,n,o){let s=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(s=Gg(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(s=$t(s,.96*jr(0,y1(e,t)))),t<-10&&e<0&&e>-17){let i=e+7.86,a=t+19.78;s=$t(s,wo(.849*i+.529*a,.529*i-.849*a,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let i=e-26.71,a=t+2.185,l=Ka(.788*i+.6157*a),u=Ka(.6157*i-.788*a);s=$t(s,wo(l-.882,u-.338,.112,.111),.249+wo(l,u,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(s=$t(s,wo(e-8.956,t+8.255,.109,.105),wo(e-14.102,t+7.162,.109,.105))),o&&e>34){let i=e-o.x,a=t-o.z;s=$t(s,wo(i,a,.27,.75),wo(i-o.rug.f,a-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),wo(i-o.creel.f,a-o.creel.r,.34,.34))}return s}function U0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Nu(e,t,n,o,s){let i=e.attributes.position,a=e.attributes._height??e.attributes._height4,l=o?.tex?.image,u=o?.uniforms.uGroundBox.value,h=l?.data,A=l?.width,c=l?.height,f=t.x,p=t.z;return(d,v,m,w,B,g=0)=>{let y=_s(d,m,n,s),b=1/0;if(h&&v<.6){let T=(d-u.x)*A/u.z-1,M=(m-u.y)*c/u.w-1,S=Math.floor(T),k=Math.floor(M),_=T-S,L=M-k;if(S>=0&&S<A-1&&k>=0&&k<c-1){let F=4*(S+k*A)+3,D=F+4*A,z=h[F]+(h[F+4]-h[F])*_,N=h[D]+(h[D+4]-h[D])*_,P=8-(z+(N-z)*L)*(16/255);if(P<2.3){if(P<.044)return 0;let H=Di(d,m),U=U0(d,m),G=.075+.403*H-(.6-.36*H)*U,W=P-G;if(W<.133)return 0;y=$t(y,W*(.85+.15*$t(1,W/.75))),b=.22+.205*U+.54*P}else y=$t(y,P)}}if(y<.035)return 0;if(y>5.84||(y-.39)*g>.68)return 32767;let r=0,x=0;for(let T=w;T<w+B;T++){let M=i.getX(T)*f,S=i.getZ(T)*p;r=jr(r,M*M+S*S),x=jr(x,a.getX(T))}let E=Fu(r),I=.367*x,C=y-.022,Q=E+I,R=C<Q?C/Q:(C-I)/jr(1e-4,E);return b<1/0&&(x>b&&(R=$t(R,b/x)),x*$t(1,R)<.115)||R<.081?0:$t(32767,Math.floor(R*(32767/8)))}}var{smoothstep:Jr}=St,Ji=[];for(let[e,t]of[qi,Vi,Ki].entries()){let n=0;for(let o=1;o<t.length;o++){let[s,i]=t[o-1],a=t[o][0]-s,l=t[o][1]-i,u=Math.hypot(a,l);Ji.push({x:s,z:i,along:n,route:e,len:u,u:a/u,v:l/u}),n+=u}}function Pu(e,t){let n=t===1?1:Jr(e,1.14,2.4),o=t===0?Jr(e,13,16):t===1?Jr(e,14,16):Jr(e,10,12);return n*(1-o)}function Ug(e,t){let n=2,o,s,i;for(let c of Ji){let f=e-c.x,p=t-c.z;if(Math.abs(f)>2||Math.abs(p)>2)continue;let d=f*c.u+p*c.v,v=p*c.u-f*c.v,m=Math.max(0,Math.min(d,c.len)),w=(d-m)**2+v*v;w>=n||(n=w,o=c,s=m,i=v)}if(!o)return 0;let a=o.route,l=o.along+s,u=Math.abs((i<0?-1:1)*Math.sqrt(n)-Rs(l,a))/ks(l,a),h=1-Jr(u,.22,1.13),A=Jr(u,.75,1.16)*(1-Jr(u,1.16,1.86));return Pu(l,a)*(-.072*h+A*(.023+.012*Math.sin(l*4.3)))}function Wg(e,t,n,o){e.updateWorldMatrix(!0,!1);let s=e.geometry,i=s.attributes.position,a=s.index.array,l=e.matrixWorld,u=new j(0,1,0).transformDirection(l),h=new j().setFromMatrixScale(l);if(u.y<.999)throw Error("Expected upright island");let A=new Float32Array(i.count*3),c=new Uint8Array(i.count),f=new j,p=new Map;for(let d=0;d<i.count;d++){if(f.fromBufferAttribute(i,d).applyMatrix4(l),f.y<.09&&f.y>-.04){let v=v1(n,f.x,f.y,f.z,o);v!==f.y&&(i.setY(d,i.getY(d)+(v-f.y)/h.y),f.y=v)}if(f.x>-12&&f.x<28&&f.z>-19&&f.z<16&&f.y>.14){let v=Ug(f.x,f.z)+zs(f.x,f.y,f.z,t);v!==0&&(i.setY(d,i.getY(d)+v/h.y),f.y+=v,c[d]=1)}n&&f.y<.17&&f.y>-.058&&(f.z>13&&f.z<18&&f.x>8&&f.x<14||f.z<-16&&f.z>-21&&f.x>-11&&f.x<-6)&&(c[d]=1),f.toArray(A,d*3)}i.needsUpdate=!0;for(let d=0;d<a.length;d+=3){if(!(c[a[d]]||c[a[d+1]]||c[a[d+2]]))continue;let v=3*a[d],m=3*a[d+1],w=3*a[d+2],B=A[v],g=A[v+2],y=A[m]-B,b=A[m+2]-g,r=A[w]-B,x=A[w+2]-g,E=y*x-b*r;if(Math.abs(E)<1e-7)continue;let I={i:v,j:m,l:w,x:B,z:g,u:y,v:b,a:r,b:x,det:E};for(let C=Math.floor(B+Math.min(0,y,r));C<=B+Math.max(0,y,r);C++)for(let Q=Math.floor(g+Math.min(0,b,x));Q<=g+Math.max(0,b,x);Q++){let R=128*C+Q;p.has(R)||p.set(R,[]),p.get(R).push(I)}}return(d,v)=>{for(let m of p.get(Math.floor(d)*128+Math.floor(v))||[]){let w=d-m.x,B=v-m.z,g=(w*m.b-B*m.a)/m.det,y=(B*m.u-w*m.v)/m.det;if(g>=-1e-5&&y>=-1e-5&&g+y<=1.00001){let b=A[m.i+1],r=A[m.j+1]-b,x=A[m.l+1]-b;return{y:b+g*r+y*x,sx:(r*m.b-x*m.v)/m.det,sz:(x*m.u-r*m.a)/m.det}}}}}function Gu(e,t,n,o){let s=Wg(e,t,n,o),i=1366,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],u=[],h=[],A=[],c=[],f=new At,p=0;function d(E,I,C,Q,R,T,M){let S=s(E,I);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;f.set(M);let k=Math.cos(R),_=Math.sin(R);for(let G=0,W=1+5*(C>.12?9:6);G<W;G++)a();let L=Math.imul(Math.round(E*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,F=()=>(L=Math.imul(L,1664525)+1013904223>>>0)/4294967296,D=C>.12,z=D?22:C>=.049?13:7,N=D?6:C>=.049?4:2,P=l.length/3,H=++p*.618034%1,U=Fi({lobes:[F()*6.28,F()*6.28,F()*6.28],deep:[.05+.09*F(),.03+.05*F(),.04*F()],lean:(F()-.5)*.5,off:[(F()-.5)*.3,(F()-.5)*.3],big:D});Hi(U,z,N,P,(G,W,V,K)=>{let O=k*C*G-_*Q*V,X=_*C*G+k*Q*V,re=S.y+S.sx*O+S.sz*X,ee=K===0?s(E+O,I+X):null;l.push(E+O,ee?Math.min(ee.y,re)-.012-.05*C:re+T*W,I+X),u.push(f.r,f.g,f.b),A.push(C),c.push(H,W)},h)}let v=[11310198,12493958,12034437,9865077,14401427,11702640];for(let E of Ji){let I=a()*E.len,C=E.along+I,Q=E.route;if(Pu(C,Q)<.78||a()<.25)continue;let R=a()<.5?-1:1,T=Rs(C,Q)+R*ks(C,Q)*(.62+a()*.51),M=E.x+E.u*I-E.v*T,S=E.z+E.v*I+E.u*T,k=Math.atan2(E.v,E.u),_=a()<.39?.122+a()*.1:.052+a()*.05;d(M,S,_,_*(.51+.31*a()),k+a()*2-1,.01+.11*_,v[Math.floor(a()*5)])}let m=h.length,w=l.length/3,B=0;if(n){let C=function(Q,R,T,M,S,k){let _=Math.cos(T),L=Math.sin(T);for(let F=0;F<S;F++){let D=F?M*(.09+.49*a()**2):M,z=F?(a()-.5)*k:0,N=F?(a()-.5)*(.34+.65*D):0,P=Q+_*z-L*N,H=R+L*z+_*N,U=s(P,H);if(!U||U.y<o-.23*D||U.y>o+.04||I.some(([V,K,O])=>(P-V)**2+(H-K)**2<(.88*(D+O))**2))continue;I.push([P,H,D]);let G=.002+D*(.21+.24*a()),W=E[Math.floor(a()*E.length)];d(P,H,D,D*(.55+.33*a()),T+.9*(a()-.5),G,W)}};i=941;let E=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),i=409,B=h.length;for(let Q of Ji){if(Q.route===1)continue;let R=Q.route===0?13.6:10.2,T=ks(Q.along,Q.route);if(!(Q.along<R))for(let M=0;M<2;M++){let S=a()*Q.len,k=M%2?1:-1,_=a()<.34,L=_?.085+.1*a():.026+.045*a(),F=Rs(Q.along+S,Q.route)+k*T*(.66+.42*a()),D=Q.x+Q.u*S-Q.v*F,z=Q.z+Q.v*S+Q.u*F,N=s(D,z);if(!(!N||N.y<o+.012||I.some(([P,H,U])=>(D-P)**2+(z-H)**2<(L+U)**2))){I.push([D,z,L]),d(D,z,L,L*(.55+.3*a()),a()*6,.01+.17*L,v[Math.floor(a()*5)]);for(let P=0;P<1+(_?1:0);P++){let H=6.28*a(),U=L*1.3+.22*a(),G=.01+.022*a();d(D+U*Math.cos(H),z+U*Math.sin(H),G,G*(.55+.4*a()),a()*5,.005+.3*G,v[Math.floor(a()*6)])}}}}}let g=new at;g.setAttribute("position",new _e(l,3)),g.setAttribute("color",new _e(u,3)),g.setAttribute("girth",new _e(A,1)),g.setAttribute("worn",new _e(c,2)),g.setIndex(h),g.computeVertexNormals();let y=new Ce(g,new ft({vertexColors:!0,side:lt}));y.name="path_shale",y.userData.shingleTriangles=(h.length-m)/3,y.userData.landingTriangles=B?(h.length-B)/3:0;let b=h.length>m;b&&(y.onBeforeRender=(E,I,C)=>{let{x:Q,y:R,z:T}=C.position,M=(Q-11)**2+(T-15)**2+R*R<36**2||(Q+9)**2+(T+18)**2+R*R<36**2;g.setDrawRange(0,M?h.length:m)});let r=b?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",x=y.material;return x.customProgramCacheKey=()=>"worn-path-"+w,x.onBeforeCompile=E=>{E.uniforms.uGardenBrush=co(),E.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),E.fragmentShader=hn+`varying vec3 vWorn,vWornAt,vWornN;
`+Ga+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);

      diffuseColor.rgb=mix(rock,rock*vec3(1.42,1.30,1.10)+vec3(.030,.024,.014),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},y}function Uu(e,t,n,o,s){let i=[],a=[],l=[],u=[],h=[-1,1],A=2477,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function f(p,d){let v=Di(p,d),m=U0(p,d);if(v>.46||c()+.92*v>1.13*m-.28||_s(p,d,n,o)<.63)return;let w=e(p-.18,d)-e(p+.18,d),B=e(p,d-.18)-e(p,d+.18),g=Math.atan2(B,w),y=g+.8*(c()-.5),b=Math.cos(g),r=Math.sin(g),x=.62+.25*m+.36*c(),E=new At(6260064),I=new At(13752944).lerp(new At(10009956),c());for(let C=0;C<4;C++){let Q=y+(C-1.5)*.69+.46*(c()-.5),R=Math.cos(Q),T=Math.sin(Q),M=(c()-.5)*.11,S=.039+.043*(C%2),k=p-b*S-r*M,_=d-r*S+b*M,L=e(k,_)-.017,F=x*(.094+.097*c()),D=x*(.154+.184*c()),z=x*(.009+.007*c()),N=(.95+.2*c())*F,P=Math.min(.57,Math.sqrt(2.2*N)),H=I.clone().multiplyScalar(.85+.32*c()),U=E.clone().lerp(H,.26),G=E.clone().lerp(H,.61),W=i.length/3,V=C%2?.6:-.6,K=(O,X,re,ee,ce)=>{let oe=re+V*O*(1-ce)*.28;i.push(k+R*O-T*oe,L+X+V*re,_+T*O+R*oe);let $=re<0?.89:1.06;a.push(ee.r*$,ee.g*$,ee.b),l.push(k,L,_,ce*P)};for(let O of h)K(0,0,O*z*.12,E,0);for(let O of h)K(.23*D,.41*F,O*z*.89,U,.33);for(let O of h)K(.56*D,.755*F,O*z*.53,G,.66);K(D,N,0,H,1);for(let O=W;O<W+4;O+=2)u.push(O,O+2,O+1,O+1,O+2,O+3);u.push(W+4,W+6,W+5)}}if(s){let{N:p,x0:d,z0:v,cw:m,ch:w,h:B}=s,g=.0225;for(let y=0;y<p-1;y++)for(let b=0;b<p-1;b++){let r=b+p*y,x=B[r],E=B[r+1],I=B[r+p],C=d+(b+.5)*m,Q=v+(y+.5)*w;x<g!=E<g&&f(C+m*(g-x)/(E-x),Q),x<g!=I<g&&f(C,Q+w*(g-x)/(I-x))}}return W0(i,a,l,u,t,"path_grass")}function W0(e,t,n,o,s,i,a=null){let l=new at;l.setAttribute("position",new _e(e,3)),l.setAttribute("color",new _e(t,3)),l.setAttribute("baseAndT",new _e(n,4)),l.setIndex(o);let u=new Float32Array(e.length);for(let c=1;c<u.length;c+=3)u[c]=1;l.setAttribute("normal",new Ue(u,3));let h=new ft({side:lt,vertexColors:!0});h.customProgramCacheKey=()=>a?"verge-near":"verge",h.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(c.uniforms,{field:s.uTex,fieldMin:s.uMin,fieldSize:s.uSize,lean:s.uLean}),c.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed=mix(transformed,base,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ce(l,h);return A.name=i,A}var{min:V0,max:Og,abs:Xi,sin:O0,cos:q0,sqrt:qg,PI:Vg}=Math;function Kg(e,t){return Xi(e-xr.x)<xr.w/2+.12&&t>0||Xi(e-1.466)<1.16&&t<-7?0:t>0&&V0(Xi(e+1.921),Xi(e-5.838))<.62?.55:1}function Wu(e,t,n,o=!1){let s=[],i=[],a=[],l=[],u=new st().fromArray(n).invert(),h=4127,A=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,c=new j,f=new j,p=[new At(4550730),new At(9682278)],d=[new At(6717498),new At(12898406)],v=[new At(9075524),new At(15519882)];function m(x,E,I,C,Q,R,T,M,[S,k],_){let L=s.length/3,F=-Q,D=C,z=.86+.28*A(),N=(P,H)=>{let U=M*P*P,G=T*H*(P<.01?.45:1),W=S.clone().lerp(k,P**1.2);s.push(x+C*U+F*G,E+R*P*(1-.13*P*M/R),I+Q*U+D*G);let V=z*(H<0?.9:1.05)*(.62+.38*V0(1,P*2.4));i.push(W.r*V,W.g*V,W.b*V),a.push(x,E,I,P*_)};N(0,-1),N(0,1),N(.42,-1),N(.42,1),N(.78,-.62),N(.78,.62),N(1,0);for(let P=L;P<L+4;P+=2)l.push(P,P+2,P+1,P+1,P+2,P+3);l.push(L+4,L+6,L+5)}let{x:[w,B],z:[g,y]}=vt;for(let[x,E,I,C,Q,R,T]of[[w,y,1,0,0,1,B-w],[w,g,1,0,0,-1,B-w],[w,g,0,1,-1,0,y-g],[B,g,0,1,1,0,y-g]])for(let M=-.04;M<T+.04;M+=.06+.085*A()){let S=.5+.5*O0(M*2.1+x*3+E)*q0(M*.83+E*2+1),k=.015+.1*A()*A(),_=x+I*M+Q*k,L=E+C*M+R*k,F=Kg(_,L),D=A(),z=A()<.13,N=A()<.1,P=A();if(!F||D>.34+.8*S)continue;c.set(_,0,L).applyMatrix4(u);let H=e(c.x,c.z)+zs(c.x,e(c.x,c.z),c.z,n)-.03,U=F*(.17+.32*S*(.45+.55*A())),G=o?3:z?4:5;for(let W=0;W<G;W++){let V=((W+.5)/G-.5)*Vg*.92+(A()-.5)*.35,K=Q*q0(V)+I*O0(V),O=R*q0(V)+C*O0(V);f.set(K,0,O).transformDirection(u);let X=N&&W===1,re=U*(X?1.45:.62+.55*A())*(z?.62:1),ee=X?.0045:z?.03+.014*A():.014+.013*A();m(c.x+(A()-.5)*.05*f.z,H,c.z-(A()-.5)*.05*f.x,f.x,f.z,re,ee*(o?1.35:1),re*(X?.22:z?.95:.34+.5*A()),X?v:P+.3*A()>.58?d:p,V0(.42,qg(Og(.02,re))*.62))}}let b=W0(s,i,a,l,t,"wall_grass"),r=b.geometry.index;return b.userData.lod={near:r,far:new Ue(new r.array.constructor(0),1),on:"near"},b}var Ou=1,qu=e=>e.toArray?e.toArray():e,Yg=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],$i=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},Vu=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],K0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function jg(e,t,n){return K0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Ku(e,t,n,o){let s=(l,u)=>$i(Yg(qu(e[u].p),qu(e[l].p))),i=s(t,n);if(o===0&&e[t].parent>=0&&K0(e,t)===n){let l=s(e[t].parent,t);i=$i([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}if(o===1&&e[n].kids.length){let l=s(n,K0(e,n));i=$i([i[0]+l[0],i[1]+l[1],i[2]+l[2]])}let a=$i(Vu(i,Math.abs(i[1])<.95?[0,1,0]:[1,0,0]));return{t:i,u:a,w:Vu(i,a)}}var Yu=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Zi=`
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
}`;function ju({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:s,sun:i,shadow:a,shadowFrag:l,tree:u,time:h,paint:A,trunk:c,wind:f,sceneSun:p,sceneLive:d}){let{nodes:v,L:m}=e,w=new j(0,1,0),B=i.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),g=(ie,ge)=>{let ae=ie.clone().normalize(),ne=new j().crossVectors(Math.abs(ae.y)<.95?w:new j(1,0,0),ae).normalize(),Ie=new j().crossVectors(ae,ne),Me=new Map,Se=Ne=>Math.floor(Ne.dot(ne)/ge)*4096+Math.floor(Ne.dot(Ie)/ge);for(let Ne of m){let te=Se(Ne.c),ye=Ne.c.dot(ae),Ae=Me.get(te);(Ae===void 0||ye>Ae)&&Me.set(te,ye)}return Ne=>{let te=0,ye=0,Ae=Math.floor(Ne.dot(ne)/ge),ke=Math.floor(Ne.dot(Ie)/ge);for(let q=-1;q<=1;q++)for(let fe=-1;fe<=1;fe++){let be=Me.get((Ae+q)*4096+ke+fe);if(be!==void 0){let De=q||fe?.5:1;te+=be*De,ye+=De}}return ye?Math.max(0,te/ye-Ne.dot(ae)):0}},y=g(B,.35),b=g(new j(.1,1,.05),.45),r=s.map(ie=>({c:new j(...ie.c),r:new j(...ie.r)})),x=ie=>{let ge=-1e9,ae=w.clone();for(let ne of r){let Ie=ie.clone().sub(ne.c).divide(ne.r),Me=1-Ie.length();Me>ge&&(ge=Me,ae=Ie.divide(ne.r).normalize())}return ae},E=ie=>Object.assign(ie.uniforms,{uSunG:{value:B},uTrunkSway:u.uTrunk,uTreeBase:u.uBase,uTreeHeight:u.uHeight,uGTime:h,uWindDir:{value:f.dir},uWindAdv:{get value(){return f.adv}},uRock:u.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),I=[],C=[],Q=[],R=[],T=[],M=[],S=[],k=[],_=[];m.forEach((ie,ge)=>{let ae=new j().crossVectors(ie.n,ie.t).normalize(),ne=ie.s*.4,Ie=ie.s*.55,Me=Math.exp(-.5*y(ie.c)),Se=Math.exp(-.42*b(ie.c)),Ne=x(ie.c),te=v[ie.k].p,ye=Yu(ie.k),Ae=ie.cell%4/4,ke=(ie.cell/4|0)/4,q=.01,fe=ge*4;for(let[be,De,Qe,de]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(ie.c.x+ae.x*be*ne+ie.t.x*De*Ie,ie.c.y+ae.y*be*ne+ie.t.y*De*Ie,ie.c.z+ae.z*be*ne+ie.t.z*De*Ie),C.push(Ae+q+Qe*(.25-2*q),ke+q+(1-de)*(.25-2*q)),Q.push(Me,Se),R.push(ie.c.x,ie.c.y,ie.c.z),T.push(ie.seed),M.push(ie.n.x,ie.n.y,ie.n.z),S.push(Ne.x,Ne.y,Ne.z),k.push(te.x,te.y,te.z,ye);_.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let L=new at;L.setAttribute("position",new _e(I,3)),L.setAttribute("uv",new _e(C,2)),L.setAttribute("aLight",new _e(Q,2)),L.setAttribute("aLeaf",new _e(R,3)),L.setAttribute("aSeed",new _e(T,1)),L.setAttribute("aLeafN",new _e(M,3)),L.setAttribute("aHull",new _e(S,3)),L.setAttribute("aClus",new _e(k,4)),L.setIndex(_),L.computeBoundingSphere();let F=new ft({map:t,alphaTest:.5,side:lt});F.onBeforeCompile=ie=>{E(ie),ie.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Zi}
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
`+l+ie.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let D=new Ce(L,F);D.name="GrownLeaves",D.castShadow=!0,D.renderOrder=1;let z=(ie,ge)=>{let ae=new ir({depthPacking:nr});return ae.onBeforeCompile=ne=>{E(ne),ne.vertexShader=ie(ne.vertexShader)},ae.customProgramCacheKey=()=>ge,ae};D.customDepthMaterial=z(ie=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Zi}
`+ie.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let N=[],P=[],H=[],U=[],G=[],W=[],V=[],K=[],O=new Float32Array(v.length);for(let ie=1;ie<v.length;ie++)O[ie]=O[v[ie].parent]+v[ie].p.distanceTo(v[v[ie].parent].p);let X=c.uv.v0+c.uv.dv*(v[0].p.y-c.cutY),re=c.uv.dv,ee=c.uv.u0+.5,ce=new Int32Array(v.length).fill(-1);for(let ie=e.hangFrom;ie<v.length;ie++){let ge=ie;for(;ge>=e.hangFrom;)ge=v[ge].parent;ce[ie]=ge}let oe=(ie,ge)=>[Math.exp(-.5*y(ie)),Math.exp(-.42*b(ie)),ge],$=(ie,ge,ae,ne,Ie,Me,Se)=>{let[Ne,te]=oe(ie,ae);for(let ye=0;ye<=ne;ye++){let Ae=ye/ne*Math.PI*2,ke=[0,1,2].map(q=>ge.u[q]*Math.cos(Ae)+ge.w[q]*Math.sin(Ae));Se.push(N.length/3),N.push(ie.x+ke[0]*ae,ie.y+ke[1]*ae,ie.z+ke[2]*ae),P.push(...ke),H.push(ee+Ou*ye/ne,Ie),U.push(ee+Ou*ye/ne,Ie),G.push(0),W.push(Ne,te,ae),V.push(...Me)}};for(let ie=1;ie<v.length;ie++){let ge=v[ie],ae=ge.parent,ne=v[ae];if(ge.p.distanceTo(ne.p)<1e-4)continue;let Ie=jg(v,ae,ie),Me=Math.max(Ie,ge.r),Se=Me>.15?16:Me>.08?12:Me>.03?6:4,Ne=[],te=[],ye=ce[ie]>=0?[v[ce[ie]].p.x,v[ce[ie]].p.y,v[ce[ie]].p.z,Yu(ce[ie])]:[0,0,0,0];$(ne.p,Ku(v,ae,ie,0),Ie,Se,X+re*O[ae],ye,Ne),$(ge.p,Ku(v,ae,ie,1),ge.kids.length?ge.r:ge.r*.12,Se,X+re*O[ie],ye,te);for(let Ae=0;Ae<Se;Ae++)K.push(Ne[Ae],te[Ae],Ne[Ae+1],Ne[Ae+1],te[Ae],te[Ae+1])}let Z=e.junction,pe=N.length/3;if(Z){let ie=new j;for(let ge=0;ge<Z.count;ge++){ie.fromArray(Z.P,ge*3);let[ae,ne]=oe(ie,.25);N.push(Z.P[ge*3],Z.P[ge*3+1],Z.P[ge*3+2]),P.push(Z.N[ge*3],Z.N[ge*3+1],Z.N[ge*3+2]),H.push(Z.UV[ge*2],Z.UV[ge*2+1]),U.push(Z.UV2[ge*2],Z.UV2[ge*2+1]),G.push(Z.W[ge]),W.push(ae,ne,.25),V.push(0,0,0,0)}for(let ge of Z.I)K.push(pe+ge)}let ue=new at;ue.setAttribute("position",new _e(N,3)),ue.setAttribute("normal",new _e(P,3)),ue.setAttribute("uv",new _e(H,2)),ue.setAttribute("aUv2",new _e(U,2)),ue.setAttribute("aBlend",new _e(G,1)),ue.setAttribute("aLight",new _e(W,3)),ue.setAttribute("aRock",new _e(V,4)),ue.setIndex(K),ue.computeBoundingSphere();let le=new ft({map:n||Object.assign(new Po(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});le.onBeforeCompile=ie=>{E(ie),Object.assign(ie.uniforms,{uSceneSun:p,uSceneLive:d,uForkY:{value:v[0].p.y}}),ie.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Zi}
`+ie.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),ie.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+l+ie.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},le.customProgramCacheKey=()=>"grown-bark-2";let me=new Ce(ue,le);me.name="GrownBark",me.castShadow=!0,me.customDepthMaterial=z(ie=>`attribute vec4 aRock;
${Zi}
`+ie.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let he=new Gt(.27,.42,1,10,1,!0),[ze,Le]=[new j(...c.base),v[0].p],Te=new Ce(he,new ft({colorWrite:!1,depthWrite:!1}));Te.position.copy(ze).lerp(Le,.5),Te.scale.set(1,ze.distanceTo(Le),1),Te.quaternion.setFromUnitVectors(w,Le.clone().sub(ze).normalize()),Te.castShadow=!0,Te.name="GrownTrunkShadow";for(let ie of[me,D,Te])ie.userData.shadowDynamic=!0;return console.info(`tree: grown, ${v.length} nodes (${v.length-e.hangFrom} hanging), ${m.length} leaves, ${K.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[me,D,Te]}var Jg=843534932,Xg=80,$g=20,Zg=18,e3=18;function Ju(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Jg)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),s=[0,1,2].map(p=>t.getFloat32(12+p*4,!0)),i=p=>t.getFloat32(40+p*4,!0),a=t.getUint32(32,!0),l=t.getUint32(36,!0),u={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:i(0),v0:i(1),dv:i(2)},treeBox:[[i(3),i(4),i(5)],[i(6),i(7),i(8)]],nodes:[],L:[],junction:null},{nodes:h,L:A}=u,c=Xg;for(let p=0;p<n;p++,c+=$g){let d={p:new j(t.getFloat32(c,!0),t.getFloat32(c+4,!0),t.getFloat32(c+8,!0)),r:t.getFloat32(c+12,!0),parent:t.getInt32(c+16,!0),kids:[]};h.push(d),d.parent>=0&&h[d.parent].kids.push(p)}let f=p=>t.getInt8(c+p)/127;for(let p=0;p<o;p++,c+=Zg)A.push({c:new j(s[0]+t.getInt16(c,!0)/1e3,s[1]+t.getInt16(c+2,!0)/1e3,s[2]+t.getInt16(c+4,!0)/1e3),n:new j(f(6),f(7),f(8)).normalize(),t:new j(f(9),f(10),f(11)).normalize(),s:.1+t.getUint8(c+12)/255*.4,cell:t.getUint8(c+13),seed:t.getUint8(c+14)/255,k:t.getUint16(c+16,!0)});if(a){let p=u.junction={count:a,P:new Float32Array(a*3),N:new Float32Array(a*3),UV:new Float32Array(a*2),UV2:new Float32Array(a*2),W:new Float32Array(a),I:new Uint16Array(l)};for(let d=0;d<a;d++,c+=e3){for(let v=0;v<3;v++)p.P[d*3+v]=s[v]+t.getInt16(c+v*2,!0)/1e3,p.N[d*3+v]=t.getInt8(c+6+v)/127;p.W[d]=t.getUint8(c+9)/255;for(let v=0;v<2;v++)p.UV[d*2+v]=t.getInt16(c+10+v*2,!0)/2048,p.UV2[d*2+v]=t.getInt16(c+14+v*2,!0)/2048}for(let d=0;d<l;d++,c+=2)p.I[d]=t.getUint16(c,!0)}return u.origin=s,u}var Xr={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var o3=Xt.has("house"),Xu={front:4.24,rear:4.28};function $u(e,t,n,o,s,i,a){let l=h=>new t.Color(...h.map(A=>A/255)).convertSRGBToLinear(),u={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:mn.lime,uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite,uHwOpen:Xo.rect,uHwOpenWall:Xo.wall,uHwOpenKind:Xo.kind};e.onBeforeCompile=h=>{Object.assign(h.uniforms,u),h.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+pi+Kr+yu+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+h.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${wu}


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${o3?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Xu.rear},${Xu.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var n3={z:.958,top:4.55},r3={z:.99,top:4.538};function Zu({v:e,tri:t,rod:n,grain:o,mark:s}){let i=zn[0],a=(i.x[0]+i.x[1])/2,l=9794382,u=7096885,h=5850422,A=12161886,c=(m,w,B,g,y)=>{t(m,w,B,y),t(m,B,g,y)};function f(m,w,B,g,y,b,r,x,E,I,C=!1){let Q=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,k])=>{let _=S*y/2,L=k*b/2,F=m(w+_,B+L,g+M);return F.uv=C?[L+B,_+w+M,.8]:[_+w,L+B+M,.8],F}),R=Q(0),T=Q(r);o(M=>M.uv),c(...T,x),c(...R.slice().reverse(),E);for(let M=0;M<4;M++){let S=(M+1)%4;c(R[M],R[S],T[S],T[M],M===2?I:E)}o(null)}function p(m,w){let B=-6.91+.558*w,g=4.218,y=.683*w,b=(R,T=0)=>{let M=.043-T;return[m(B-M,g+T,R),m(B+M,g+T,R),m(B+M,g+.144,R),m(B-M,g+.144,R)]},r=b(.01),x=b(.244),E=b(.25,.005);for(let R of[0,1,3]){let T=(R+1)%4;o(M=>[M.z+y,(R?M.y:M.x)+.59*y,.8]),c(r[R],r[T],x[T],x[R],u),c(x[R],x[T],E[T],E[R],l)}let I=.33*Math.sin(w*2.64);o(R=>{let T=R.x-a-B,M=T/.038+I;return[y+1.6*T,.37*y+.87*(R.y-g)-.016*M*M,.9]});let C=E[0],Q=E[3];for(let R=1;R<=4;R++){let T=E[0].clone().lerp(E[1],R/4),M=E[3].clone().lerp(E[2],R/4);c(C,T,M,Q,l),C=T,Q=M}o(null)}function d(){let m=(r,x,E)=>e(a+r,x,i.hinge[1]+E),B={x:a+-1.11,z:i.hinge[1]+.235,plate:s()};f(m,-1.11,1.58,.031,.094,.224,.052,h,4470061,A),B.arm=s(),n(m(-1.11,1.65,.054),m(-1.11,1.7,.235),.015,h),n(m(-1.11,1.7,.235),m(-1.11,1.636,.235),.012,A);let g=(r,x,E)=>m(-1.11+E*Math.cos(r*Math.PI/3),x,.235+E*Math.sin(r*Math.PI/3)),y=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function b(r,x){for(let E=r;E<x;E++){let[I,C]=y[E],[Q,R]=y[E+1];for(let T=0;T<6;T++)c(g(T,I,C),g(T,Q,R),g(T+1,Q,R),g(T+1,I,C),[h,A,T%2?16764800:16770722,h,7823428,A][E])}}B.hood=s(),b(3,6),B.glass=s(),b(2,3),B.cage=s();for(let r=0;r<6;r++)n(g(r,1.33,.095),g(r,1.556,.122),.007,h);B.foot=s(),b(0,2),B.end=s();for(let r=0;r<23;r++)p(m,r);return v(e,n3),B}function v(m,{z:w,top:B}){let g=-5.355,y=0;for(;g<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(y*2.39)),8.285-g),r=B+.006*Math.sin(y*1.73),x=.004*Math.sin(y*3.1+.6);f(m,g+b/2,(r+B-.08)/2,w-.03+x,b+.001,r-B+.08,.03,[10324588,10982517,9732452][y%3],8219731,11574396),g+=b,y++}f(m,1.465,B-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:d,rear:()=>v((m,w,B)=>e(2.93-m,w,-7.025-B),r3)}}function ed(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),s=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>s&&o>4.3&&e.setY(t,s)}}var Wn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ya={v:.508,height:.056,run:.42};function td(e){let{position:t,uv:n}=e.attributes,o=e.index,s=new Set,i=new Set;for(let l=0;l<o.count;l+=3){let u=[o.getX(l),o.getX(l+1),o.getX(l+2)],h=u.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);u.forEach(A=>(h?s:i).add(A))}let a=0;for(let l of s)if(!i.has(l)){let u=t.getX(l),h=t.getY(l),A=t.getZ(l),c=h+.8167*Math.abs(A+3.5125)-8.057,f=Math.min(1,Math.max(0,u<0?-4.98-u:u-7.91)/.4);n.setXY(l,A*Ya.run,Ya.v+Ya.height*Math.min(1,Math.max(0,f>.9?.5+c*3.2:f*.5))),a++}return{count:a,shared:s.size-a}}function od(e){let{position:t,uv:n}=e.attributes,o=e.index,s=f=>{let p=t.getX(f),d=t.getY(f),v=t.getZ(f);return(p<Wn.x[0]||p>Wn.x[1])&&d>Wn.y[0]&&d<Wn.y[1]&&v>Wn.z[0]&&v<Wn.z[1]},i=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,a=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,l=new Set,u=new Set,h=0,A=0;for(let f=0;f<o.count;f+=3){let p=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(p.every(i)){for(let v=1;v<3;v++)o.setX(f+v,p[0]);h++}if(p.every(a)){for(let v=1;v<3;v++)o.setX(f+v,p[0]);A++}let d=p.every(s)?l:u;p.forEach(v=>d.add(v))}let c=0;for(let f of l)if(!u.has(f)){let p=t.getX(f),d=t.getY(f),v=t.getZ(f);n.setXY(f,(p+v)*Ya.run,Ya.v+Ya.height*(d-Wn.y[0])/(Wn.y[1]-Wn.y[0])),c++}return{count:c,shared:l.size-c,planks:h,ribbons:A}}function nd(e,t,n,o,s,i=[]){let a=(b,r,x)=>new e.Vector3(b,r,x),l=[],u=[],h=[],A=[],c=null,f;function p(b,r,x,E){let I=new e.Color(E);for(let C of[b,r,x]){C.formNormal&&A.push([l.length/3,C.formNormal]),l.push(C.x,C.y,C.z);let Q=C.formTint||I;u.push(Q.r,Q.g,Q.b),c?h.push(...c(C)):h.push(0,0,0)}}function d(b,r,x,E){let I=r.clone().sub(b).normalize(),C=I.clone().cross(Math.abs(I.z)<.9?a(0,0,1):a(0,1,0)).normalize(),Q=I.clone().cross(C),R=T=>C.clone().multiplyScalar(x*Math.cos(T*Math.PI/3)).addScaledVector(Q,x*Math.sin(T*Math.PI/3));for(let T=0;T<6;T++){let M=R(T),S=R(T+1),k=b.clone().add(M),_=r.clone().add(M),L=b.clone().add(S),F=r.clone().add(S);p(k,L,_,E),p(L,F,_,E),p(r,_,F,E)}}function v(b,r){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(l,3)),x.setAttribute("color",new e.Float32BufferAttribute(u,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();for(let[C,Q]of A)x.attributes.normal.setXYZ(C,Q.x,Q.y,Q.z);A.length=0;let E=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(b===s&&(x.setAttribute("mill",new e.Float32BufferAttribute(h,3)),E.customProgramCacheKey=()=>"painted-sills",E.onBeforeCompile=C=>{C.uniforms.uTimber=vo(),C.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),C.fragmentShader=Go+`varying vec3 vMill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${f?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),b!==s&&(E.userData.glints=!0),n(E),b===s&&f&&Wi(E,f,!0),b!==s){let C=E.onBeforeCompile,Q=E.customProgramCacheKey.bind(E);E.onBeforeCompile=(R,T)=>{C(R,T),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},E.customProgramCacheKey=()=>Q()+"-lever-catch"}let I=new e.Mesh(x,E);return I.name=r,I.userData.doorHardware=b!==s,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,b.add(I),l.length=u.length=h.length=0,I}for(let[b,r]of[o,t].entries()){if(!r)continue;let x=zn[b],E=x.x[1]-x.x[0],I=x.y[1]-x.y[0],C=(Q,R,T)=>a(x.x[0]+E*Q,x.y[1]-I*R,T);for(let Q of[!1,!0]){let F=function(N,P){let H;N.forEach(([U,G,W,V,K],O)=>{let X=N[Math.max(0,O-1)],re=N[Math.min(N.length-1,O+1)],ee=Math.atan2(X[0]-re[0],re[2]-X[2]),ce=a(re[0]-X[0],re[1]-X[1],R*(re[2]-X[2])),oe=(re[3]-X[3])/Math.max(1e-4,ce.length());ce.normalize();let $=[],Z=Q?12947025:12883546;function pe(ue){let le=Math.max(0,Math.cos(ue-1.07));return new e.Color(Z).multiplyScalar(K*(.6+.31*Math.sin(ue)+.66*le**16+.26*Math.cos(3*ue+.5)**8))}for(let ue=0;ue<P;ue++){let le=ue*2*Math.PI/P,me=V*Math.cos(le),he=V*Math.sin(le),ze=a(_.x+U+me*Math.cos(ee),_.y+G+he,T+R*(W+me*Math.sin(ee)));if(O>=9){let Le=a(Math.cos(le)*Math.cos(ee),Math.sin(le),R*Math.cos(le)*Math.sin(ee));ze.formNormal=Le.addScaledVector(ce,-Le.dot(ce)-oe).normalize(),ze.formTint=pe(le)}$.push(ze)}if(H)for(let ue=0;ue<P;ue++){let le=(ue+1)%P,me=O>9?Z:pe((ue+.5)*2*Math.PI/P);V>0&&p(H[ue],$[ue],$[le],me),p(H[ue],$[le],H[le],me)}H=$})},R=Q?-x.side:x.side,T=Q?x.inner:x.hinge[1],M=(N,P,H)=>C(N,P,T+R*H),S=Q?9856308:10975296,k=Q?4599331:6899249,_=M(.823,.454,0),L=(N,P,H)=>{let[U,G]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][N%8];return a(_.x+U*(.023-P),_.y+G*(.074-P)-.009,T+R*H)};for(let N=0;N<8;N++){let P=L(N,0,.001),H=L(N+1,0,.001),U=L(N,.003,.005),G=L(N+1,.003,.005);p(P,H,U,S),p(U,H,G,N<3?k:S),p(U,G,M(.823,.454,.005),k)}F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let N of[.454-.052/I,.454+.069/I])d(M(.823,N,0),M(.823,N,.008),.005,S),d(M(.82,N-6e-4,.0082),M(.826,N+6e-4,.0082),72e-5,k);let D=.454+.044/I;d(M(.823,D,.005),M(.823,D,.006),.0058,2431252),p(M(.823,D,.006),M(.818,D+.007,.006),M(.828,D+.007,.006),2431252);let z=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let N=0;N<4;N++)d(z[N],z[(N+1)%4],.008,N<2?k:S)}for(let Q of[.17,.83]){let R=(M,S,k)=>C(M,Q+S/I,x.hinge[1]+x.side*k),T=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<T.length;M++){let S=T[M],k=T[(M+1)%T.length];p(R(.063,0,.017),R(...S,.014),R(...k,.014),M<4?6047028:5455405),p(R(...S,0),R(...k,0),R(...k,.014),3155234),p(R(...S,0),R(...k,.014),R(...S,.014),M<4?9729101:3155234)}for(let M of[.061,.137,.25]){d(R(M,0,.014),R(M,0,.019),.011,5322530),d(R(M,0,.019),R(M,0,.023),.009,11700563),d(R(M,0,.023),R(M,0,.024),.0068,14858102);let S=.0028*Math.sin(38*M);d(R(M-.004,-S,.0241),R(M+.004,S,.0241),96e-5,5255716)}d(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}v(r,x.id+"_lever")}let m=b=>{let r=b.geometry.boundingBox;return r.max.x-r.min.x<r.max.z-r.min.z?"gable":r.min.z>-3.52?"front":"rear"},w=0;function B(b,r,x,{door:E,pair:I,wall:C,underEave:Q,sunk:R=0}){let T=r/2,M=x/2,S=E?.092:.066,k=[4601385,11045210,7760717,11835493,5589042];function _(z,N,P,H,U,G,W,V=k){let K=U/2,O=Math.min(.011,K*.42),X=[[-K,G],[-K,W-O],[-K+O,W],[K-O,W],[K,W-O],[K,G]],re=++w*.381;function ee($){return X.map(([Z,pe])=>{let ue=z?b(N+Z,P+$,pe):b(N+$,P+Z,pe);return ue.boardUV=[$+re,Z+pe*.46+re*.37,1],ue})}let ce=ee((z?-1:1)*H/2),oe=ee((z?1:-1)*H/2);c=$=>$.boardUV;for(let $=0;$<5;$++)p(ce[$],ce[$+1],oe[$],V[$]),p(oe[$],ce[$+1],oe[$+1],V[$]),$>0&&$<5&&(p(ce[0],ce[$],ce[$+1],6047541),p(oe[0],oe[$],oe[$+1],7559744));c=null}let L=[3615524,7821113,5325358,8874305,4272676],F=T+(E?.006:-.025),D=2*(F+S);for(let z of[-1,1]){let N=z*(F+S/2);_(!0,N,0,x,S,-.028,.053-R),_(!0,z*(F+.008),0,x,.016,.049,.067,L);for(let P of[M-.072,.082-M])d(b(N,P,.05),b(N,P,.058),.007,5193004)}if(Q)C==="front"?(_(!1,0,M+.028,D,.056,-.026,.065),w+=2,_(!1,0,M+.064,D+.056,.022,.008,.094,L)):(w+=3,_(!1,0,M+.069,D+.104,.022,.008,.118,L));else{if(_(!1,0,M+.031,D,.062,-.026,.064),_(!1,0,M+.069,D+.044,.018,-.019,.077,L),_(!1,0,M+.095,D+.106,.034,-.025,E?.16:.108),I&&_(!0,0,0,x,.082,-.012,.063),E||I)return;_(!1,0,M+.117,D+.119,.013,.008,.116,L)}for(let z of[-M*.685,M*.67]){let N=F-.011;d(b(N,z-.042,.071),b(N,z+.042,.071),.012,5784622),d(b(N,z+.028,.071),b(N,z+.043,.071),.013,12095838)}if(C==="front"){_(!1,0,-M-.026,D,.055,-.026,.053);return}_(!1,0,-M-.063,D-.071,.072,-.032,.054,L),_(!1,0,-M-.015,D+.102,.049,-.036,.157),_(!1,0,-M-.047,D+.067,.017,.021,.135,L);for(let z of[-1,1]){let N=z*(T-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],H=W=>P.map(([V,K])=>b(N+W*.025,V-M,K)),U=H(-1),G=H(1);for(let W=1;W<U.length;W++)p(U[W-1],G[W-1],U[W],5323305),p(G[W],G[W-1],U[W],6769974),W>1&&(p(U[0],U[W-1],U[W],5654063),p(G[0],G[W-1],G[W],8480330))}}let g=Zu({v:a,tri:p,rod:d,grain:b=>{c=b},mark:()=>l.length/3}),y={};for(let b of[...i].sort((r,x)=>m(r).localeCompare(m(x)))){let k=function(L,F,D,z,N){let P=D*.5,H=[[-z,-.003],[-z,N-.005],[-z*.65,N],[z*.65,N],[z,N-.005],[z,-.003]],U=H.map(([V,K])=>L?S(F+V,-P,K):S(-P,F+V,K)),G=H.map(([V,K])=>L?S(F+V,P,K):S(P,F+V,K)),W=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)p(U[V],U[V+1],G[V],W[V]),p(G[V],U[V+1],G[V+1],W[V])},r=m(b),x=y[r]??={start:l.length/3,count:0};if(!x.count&&(r==="front"&&o||r==="rear"&&t)){r==="front"?f=g.porch():g.rear();let L=zn[r==="front"?0:1];B((F,D,z)=>a((L.x[0]+L.x[1])/2+L.side*F,(L.y[0]+L.y[1])/2+D,L.hinge[1]+L.side*z),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:r==="rear"?.035:0})}let E=b.geometry.boundingBox,I=E.getCenter(a()),C=E.getSize(a()),Q=C.z>C.x,R=Q?a(Math.sign(I.x-1.47),0,0):a(0,0,Math.sign(I.z+3.52)),T=a(0,1,0).cross(R),M=Math.max(C.x,C.z),S=(L,F,D)=>I.clone().addScaledVector(T,L).addScaledVector(R,D).setY(I.y+F);d(S(-.038,.005,.036),S(.022,.005,.036),.009,6705206),d(S(.018,.005,.036),S(.03,.028,.04),.01,11962696),k(!0,0,.94*C.y,.016*M,.026),k(!1,0,.91*M,.009*C.y,.02);for(let L of[-1,1])k(!0,L*.452*M,.94*C.y,.012*M,.022),k(!1,L*.462*C.y,.92*M,.008*C.y,.023);r==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&B((L,F,D)=>S(L-M*.5,F,D),2*M,C.y,{pair:!0}):B(S,M,C.y,{wall:r,underEave:!Q&&I.y>2.4}),x.count=l.length/3-x.start}l.length&&(v(s,"window_beads").userData.sashRanges=y)}var{sin:Ls,cos:Y0,PI:a3,hypot:sd,abs:rd,min:s3,max:id,floor:ec}=Math,ja=2*a3,Ja=[10,-1],tc={near:320,far:520,last:46},i3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],ad=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],c3=[28,14,7],l3=(e,t,n)=>{let o=s3(1,id(0,(n-e)/(t-e)));return o*o*(3-2*o)};function f3(e,t){if(i3.some(([s,i,a])=>sd(e-s,t-i)<a))return 0;let n=e-ht.centre[0],o=t-ht.centre[1];return rd(n*ht.axis[0]+o*ht.axis[1])<3.4&&rd(o*ht.axis[0]-n*ht.axis[1])<.95?0:l3(-.42,.55,.62*Ls(.41*e+.57*t+1.1)+.38*Ls(1.13*t-.74*e+2.3))}function cd(e,t,n=()=>!1,o=!1,s=()=>!1){let i=4580,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,l=[],u=[],h=[],A=[],c=[],f=new Map,p=new At,d=(x,E)=>ec(x)*512+ec(E),v=(x,E,I)=>{for(let C=-1;C<=1;C++)for(let Q=-1;Q<=1;Q++)for(let[R,T,M]of f.get(d(x+C,E+Q))||[])if(sd(x-R,E-T)<.86*(I+M))return!0;return!1},m=0,w=0,B=0;function g(x,E,I){let C=e(x,E);if(C==null||C<t-.055-.3*I||C>t+.075||n(x,E,I)||v(x,E,I))return!1;let Q=d(x,E);f.has(Q)||f.set(Q,[]),f.get(Q).push([x,E,I]);let R=I>.14,T=c3[R?0:I>.045?1:2]-(o&&I>.045?R?6:2:0),M=R?o?6:9:I>.045?3:2,S=a()*ja,k=.6+.34*a(),_=I*(R?.36+.3*a():.34+.3*a()),L=[a()*ja,a()*ja,a()*ja],F=[.04+.08*a(),.03+.05*a(),.05*a()],D=(a()-.5)*.7,z=[(a()-.5)*.34,(a()-.5)*.34],N=Y0(S),P=Ls(S),H=l.length/3,U=p.set(ad[ec(a()*ad.length)]).multiplyScalar(.82+.3*a()).toArray(),G=(m+B)*.618034%1;return s(x,E,I)?(B++,!0):(Hi(Fi({lobes:L,deep:F,lean:D,off:z,big:R}),T,M,H,(W,V,K)=>{let O=I*W,X=I*k*K;l.push(x+N*O-P*X,C+_*V,E+P*O+N*X),u.push(...U),h.push(I),A.push(G,V)},c,R?1:.9),m++,I>.14&&w++,!0)}let y=null;for(let x=0;x<ja;){let E=Y0(x),I=Ls(x),C=y===null?12:id(12,y-3),Q=C;for(;Q<60;){let F=e(Ja[0]+E*Q,Ja[1]+I*Q);if(F==null||F<t)break;C=Q,Q+=.4}if(Q>=60){x+=.02,y=null;continue}for(let F=0;F<7;F++){let D=(C+Q)/2,z=e(Ja[0]+E*D,Ja[1]+I*D);z!=null&&z>=t?C=D:Q=D}y=C;let R=Ja[0]+E*C,T=Ja[1]+I*C,M=f3(R,T),S=.3+.34*a();if(x+=S/C,a()>.72*M)continue;let k=(F,D)=>[R-I*F+E*D,T+E*F+I*D],_=a();if(M>.3&&_<.12){let F=.15+.19*a()**1.5,D=k(0,.1+.55*a());if(g(...D,F))for(let z=0;z<3;z++){let N=a()*ja,P=.03+.07*a()**2;g(D[0]+Y0(N)*(F+P)*1.02,D[1]+Ls(N)*(F+P)*1.02,P)}}let L=ec((o?.5:1)*(1+3.4*M));for(let F=0;F<L;F++)g(...k((a()-.5)*.9,-.32+1.15*(a()+a())/2),(o?.03:.018)+.1*a()**2.4)}let b=new at;for(let[x,E,I]of[["position",l,3],["color",u,3],["girth",h,1],["worn",A,2]])b.setAttribute(x,new _e(E,I));b.setIndex(c),b.computeVertexNormals();let r=new Ce(b,new ft({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=m,r.userData.boulders=w,A3(r.material,t),r}function A3(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${tc.near}., ${tc.far}., away * max(1. / girth, ${(tc.far/tc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+Ga+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function ld(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let s=new Map,i=[],a=new Int32Array(o.count);for(let g=0;g<o.count;g++){let y=[o.getX(g),o.getY(g),o.getZ(g)],b=y.map(r=>Math.round(r*1e4)).join();s.has(b)||(s.set(b,i.length),i.push(y)),a[g]=s.get(b)}let l=i.length,u=(g,y)=>g<y?g*l+y:y*l+g,h=new Map;for(let g=0;g<n.count;g+=3)for(let y=0;y<3;y++){let b=a[n.getX(g+y)],r=a[n.getX(g+(y+1)%3)];b!==r&&h.set(u(b,r),(h.get(u(b,r))||0)+1)}let A=[...h].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/l),g%l]),c=[...new Set(A.flat())],f=new Map;for(let[g,y]of A){let b=i[g],r=i[y].map((I,C)=>I-b[C]),x=Math.hypot(...r);if(x<2*.004)continue;let E=[];for(let I of c){let C=[i[I][0]-b[0],i[I][1]-b[1],i[I][2]-b[2]],Q=(C[0]*r[0]+C[1]*r[1]+C[2]*r[2])/x/x;Q*x<.004||(1-Q)*x<.004||Math.hypot(C[0]-Q*r[0],C[1]-Q*r[1],C[2]-Q*r[2])<.001&&E.push(I)}E.length&&f.set(u(g,y),E)}if(!f.size)return 0;let p=[],d=[...a],v=[],m=g=>i[d[g]],w=g=>{for(let y=0;y<3;y++){let b=g[y],r=g[(y+1)%3],x=g[(y+2)%3],E=m(b),I=m(r),C=f.get(u(d[b],d[r]))||f.get(g.cut?.[y]);if(!C)continue;let Q=I.map((z,N)=>z-E[N]),R=Q[0]**2+Q[1]**2+Q[2]**2,T=z=>((i[z][0]-E[0])*Q[0]+(i[z][1]-E[1])*Q[1]+(i[z][2]-E[2])*Q[2])/R,M=C.map(z=>[T(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,N)=>z[0]-N[0]);if(!M.length)continue;let[S,k]=M[M.length>>1],_=o.count+p.length,L=g.cut?.[y]??u(d[b],d[r]);p.push([b,r,S]),d.push(k);let F=[b,_,x],D=[_,r,x];F.cut=[L,void 0,g.cut?.[(y+2)%3]],D.cut=[L,g.cut?.[(y+1)%3],void 0],w(F),w(D);return}v.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)w([n.getX(g),n.getX(g+1),n.getX(g+2)]);let B=o.count+p.length;for(let[g,y]of Object.entries(e.attributes)){let b=y.itemSize,r=new t(new y.array.constructor(B*b),b,y.normalized);for(let x=0;x<o.count;x++)for(let E=0;E<b;E++)r.setComponent(x,E,y.getComponent(x,E));p.forEach(([x,E,I],C)=>{let Q=o.count+C;for(let R=0;R<b;R++)r.setComponent(Q,R,g==="position"?i[d[Q]][R]:r.getComponent(x,R)*(1-I)+r.getComponent(E,R)*I)}),e.setAttribute(g,r)}return e.setIndex(new t(new(B>65535?Uint32Array:Uint16Array)(v),1)),p.length}function fd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,s=Int32Array.from({length:n.count},(A,c)=>c),i=A=>{for(;s[A]!==A;)A=s[A]=s[s[A]];return A};for(let A=0;A<n.count;A++){let c=[n.getX(A),n.getY(A),n.getZ(A)].map(f=>Math.round(f*1e3)).join();o.has(c)?s[i(A)]=i(o.get(c)):o.set(c,A)}for(let A=0;A<t.count;A+=3){let c=i(t.getX(A));s[i(t.getX(A+1))]=c,s[i(t.getX(A+2))]=c}let a=new Map;for(let A=0;A<t.count;A+=3){let c=i(t.getX(A)),f=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);f.n++;for(let p=0;p<3;p++){let d=t.getX(A+p);[n.getX(d),n.getY(d),n.getZ(d)].forEach((v,m)=>{f.lo[m]=Math.min(f.lo[m],v),f.hi[m]=Math.max(f.hi[m],v)})}}let l=A=>{let c=a.get(A),[f,p,d]=c.hi.map((v,m)=>v-c.lo[m]);return c.n<=24&&f<.4&&d<.4&&f>.1&&d>.1&&p>4},u=[];for(let A=0;A<t.count;A+=3)l(i(t.getX(A)))||u.push(t.getX(A),t.getX(A+1),t.getX(A+2));let h=(t.count-u.length)/3;return h&&e.setIndex(new t.constructor(new t.array.constructor(u),1)),h}var Ad={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var j0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var oc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var yr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var xe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function J0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),ud(e)}function ud(e){return(e.parent?e.parent.matrixWorld.clone().invert():new st).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new dt().setFromObject(e)}async function dd(e,t){let n=e.geometry,{position:o,normal:s,tangent:i}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return J0(e);e.updateWorldMatrix(!0,!1);let a=e.matrixWorld,l=new ar().getNormalMatrix(a),u=new j,h=new dt;for(let A=0;A<o.count;A++)A%8192||await t(),u.fromBufferAttribute(o,A).applyMatrix4(a),o.setXYZ(A,u.x,u.y,u.z),h.expandByPoint(u.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[s,i])if(A){for(let c=0;c<A.count;c++)c%8192||await t(),u.fromBufferAttribute(A,c),A===s?u.applyNormalMatrix(l):u.transformDirection(a),A.setXYZ(c,u.x,u.y,u.z);A.needsUpdate=!0}return n.boundingBox=h,n.boundingSphere=h.getBoundingSphere(new io),ud(e)}var nc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,hd=[],md=e=>{hd.push(e)},Zt=e=>{for(let t of hd)t(e);nc&&window.parent.postMessage({isola:"v1",...e},location.origin)},g3={opening:!1};function pd(e,t,n){return new Promise(o=>{let s=null,i=!1,a=()=>{clearTimeout(l),removeEventListener("message",u),o(s)},l=setTimeout(()=>{i||a()},2500);function u(h){h.origin!==location.origin||!h.data||(h.data.isola==="ack"?(i=!0,g3.opening=!!h.data.opening):h.data.isola==="go"&&(h.data.world instanceof Blob&&(s=h.data.world),a()))}addEventListener("message",u),Zt({type:"hello",glb:e,build:t,bytes:n})})}function gd(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let s=Array.from({length:32},()=>new j),i=new Uint8Array(32),a=new j,l=new Ue(new Float32Array(o.count*3),3);for(let d=0;d<o.count;d++){let v=Math.round(31*o.getX(d));if(v<0||v>31)return null;o.getY(d)<.99&&(s[v].add(a.fromBufferAttribute(n,d).applyMatrix4(e.matrixWorld)),i[v]++)}if(i.some(d=>d!==8))return null;let u=new j(.006,0,.06),h=new Float32Array(32),A=new j,c=0,f=0,p=0;for(let d=0;d<s.length;d++){let v=Math.max(0,(d-2)/29),m=4*v*(1-v);s[d].multiplyScalar(1/i[d]).addScaledVector(u,St.smoothstep(v,.9,1)),d&&(a.subVectors(s[d],s[d-1]),h[d]=h[d-1]+a.length(),a.normalize(),A.addScaledVector(a,v-f),c+=a.y*(m-p)),f=v,p=m}if(Math.abs(c)<.01)return null;for(let d=0;d<o.count;d++){let v=Math.round(31*o.getX(d));l.setXYZ(d,Math.max(0,(v-2)/29),h[v],o.getY(d))}return t.setAttribute("cord",l),{eye:s[2],sag:A.divideScalar(c),tie:u}}var vd=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,xd=`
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
`;var{sin:Xa,cos:rc,PI:Fs,abs:Oo,min:eo,max:Ht,hypot:Hs,floor:$0,sign:v3}=Math,xt=(e,t,n)=>new j(e,t,n),yd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},x3=1,y3=2,wd=3,w3=4,Ed=5,E3=6,bd=7,Bd=8,Id=9,Cd=10,b3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],B3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},$a=e=>e<=0?0:e>=12?13:e+.5,I3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Sd=(e,t,n,o,s)=>t+.5*s*(n-e+s*(2*e-5*t+4*n-o+s*(3*(t-n)+o-e))),Ps=(e,t)=>{if(e<0){let o=Ps(0,t),s=Ps(1,t);return o.map((i,a)=>2*i-s[a])}if(e>12){let o=Ps(12,t),s=Ps(11,t);return o.map((i,a)=>2*i-s[a])}if(e===0||e===12){let o=B3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=b3[Oo(e-6)][t];return[I3[e],n[0],n[1]]},C3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ps(o-1,t))),Zo=(e,t)=>{let n=eo(12.99999,Ht(0,t*13)),o=eo(11,Ht(0,n<1.5?0:$0(n-.5))),s=$a(o),i=$a(o+1),a=i-s,l=(n-s)/a,u=C3[e],h=(A,c)=>{let f=A?$a(A)-$a(A-1):1.5,p=A<12?$a(A+1)-$a(A):1.5,d=(u[A+1][c]-u[A][c])/f,v=(u[A+2][c]-u[A+1][c])/p;return(d*p+v*f)/(f+p)};return[0,1,2].map(A=>{let c=u[o+1][A],f=u[o+2][A],p=h(o,A)*a,d=h(o+1,A)*a,v=l*l,m=v*l;return(2*m-3*v+1)*c+(m-2*v+l)*p+(3*v-2*m)*f+(m-v)*d})},S3=(e,t)=>e<0?Zo(0,t).map((n,o)=>2*n-Zo(1,t)[o]):e>6?Zo(6,t).map((n,o)=>2*n-Zo(5,t)[o]):Zo(e,t),On=(e,t)=>{let n=eo(5,$0(t)),o=t-n,s=[-1,0,1,2].map(i=>S3(n+i,e));return[0,1,2].map(i=>Sd(s[0][i],s[1][i],s[2][i],s[3][i],o))},Gs=(e,t)=>{let o=On(Ht(0,e-.004),t),s=On(eo(1,e+.004),t),i=On(e,Ht(0,t-.05)),a=On(e,eo(6,t+.05)),l=xt(s[0]-o[0],s[2]-o[2],s[1]-o[1]);return xt(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},X0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;Zo(4,s)[0]<e?t=s:n=s}return(t+n)/2},$r=.027,ac=(e,t,n=$r)=>{let o=On(e,t),s=Gs(e,t);return xt(o[0]-s.x*n,o[2]-s.y*n,Ht(.004,o[1]-s.z*n))},Ns=e=>{let t=0,n=1;for(let o=0;o<24;o++){let s=(t+n)/2;Zo(6,s)[0]<e?t=s:n=s}return Zo(6,(t+n)/2)},Eo={x:.48,w:.05,y:.058,t:.0175};function Md(e=!1){let{put:t,index:n,mesh:o}=Ea(xt(1,1,1),e,900),[s,i]=yd.c,[a,l]=yd.axis,u=(B,g)=>g?xt(B.x*a-B.z*l,B.y,B.x*l+B.z*a):xt(s+B.x*a-B.z*l,.02+B.y,i+B.x*l+B.z*a),h=(B,g,y,b,r)=>r?n.push(B,y,g,B,b,y):n.push(B,g,y,B,y,b),A=(B,g)=>B*20+g,c=(B,g,y=0)=>{let b=Ht(0,eo(1,(Ns(Ht(-1.2,eo(1.2,B)))[2]-g)/.2)),r=g<Eo.y-.01?.3*Ht(0,1-Ht(0,Oo(Oo(B)-Eo.x)-Eo.w)/.07):0,x=.26*Ht(0,eo(1,(Oo(B)-.8)/.25));return Ht(.25,1-.38*b-r-x*(.4+.6*b))},f=e?26:46,p=.0062;for(let B of[1,-1])for(let g=0;g<6;g++)for(let y of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],r=[],x=y?[...b.map(E=>[E,-$r-p*.8*(1-E),0]),[1,-$r-p*.8,1]]:[[0,-.001,1],[0,p-.0014,1],...b.map(E=>[E+(E?0:.02),p*(1-E),0])];for(let[E,I,C]of x){let Q=[];for(let R=0;R<=f;R++){let T=R/f,M=T,S=eo(6,g+E),k=On(M,S),_=Gs(M,S),L=eo(1,eo(M,1-M)*14),F=y?I:I*L,D=xt(k[0]+_.x*F,k[2]+_.y*F,Ht(y?.003:0,k[1]+_.z*F)),z=xt(0,1,0).addScaledVector(_,-_.y).normalize(),N=y?C?z.clone():_.clone().multiplyScalar(-1):C?z.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();N.normalize(),D.z*=B,N.z*=B;let P=k[0],H=(E-.5)*2,U=Hs(...Zo(g+1,M).map((G,W)=>G-Zo(g,M)[W]))/2;Q.push(t(u(D),u(N,1),[P,H*U,C?1:0,A(y?y3:x3,g+(B<0?6:0))],[U,1,1.2,y?c(P,k[2])*(C?.62:1):C?.5:1]))}r.push(Q)}for(let E=0;E+1<r.length;E++){if(!y&&E===1)continue;let I=y&&E===r.length-2?B>0:B>0!=!!y;for(let C=0;C<f;C++)h(r[E][C],r[E+1][C],r[E+1][C+1],r[E][C+1],I)}}function d(B,g,y,b,r,{r:x=.004,caps:E=[1,1],shade:I=()=>1,h:C=null}={}){let Q=e?1:2,R=4*(Q+1),T=[],M=[];for(let D=0;D<=g;D++)M.push(y(D/g));let S=0,k=M.map(([D,z],N)=>{let P=M[Ht(0,N-1)][0],H=M[eo(g,N+1)][0],U=H.clone().sub(P).normalize(),G=z.clone().addScaledVector(U,-z.dot(U)).normalize();return[D,U,G,U.clone().cross(G)]}),_=M.reduce((D,z,N)=>D+(N?z[0].distanceTo(M[N-1][0]):0),0),L=(D,z)=>{let[N,P,H,U]=k[D],[G,W]=C?C(D/g):[b,r],V=[],K=eo(x,G*.8,W*.8),O=z?K*.45:0;for(let X=0;X<4;X++)for(let re=0;re<=Q;re++){let ee=(X+re/Q)*Fs/2,ce=[1,-1,-1,1][X],oe=[1,1,-1,-1][X],$=rc(ee),Z=Xa(ee),pe=ce*(G-K-O)+$*K,ue=oe*(W-K-O)+Z*K,le=N.clone().addScaledVector(H,pe).addScaledVector(U,ue),me=H.clone().multiplyScalar($).addScaledVector(U,Z).addScaledVector(P,z*.8).normalize();V.push(t(u(le),u(me,1),[S-_/2,pe,ue,B],[G,W,_/2,I(le,me)]))}return V},F=eo(.0035,_/g*.3);for(let D=0;D<=g;D++)if(D&&(S+=M[D][0].distanceTo(M[D-1][0])),D===0&&E[0])T.push(L(0,-1)),k[0][0]=k[0][0].clone().addScaledVector(k[0][1],F),T.push(L(0,0));else if(D===g&&E[1]){let z=k[g][0].clone();k[g][0]=z.clone().addScaledVector(k[g][1],-F),T.push(L(g,0)),k[g][0]=z,T.push(L(g,1))}else T.push(L(D,0));for(let D=0;D+1<T.length;D++)for(let z=0;z<R;z++)h(T[D][z],T[D][(z+1)%R],T[D+1][(z+1)%R],T[D+1][z]);for(let D of[0,1])if(E[D]){let z=T[D?T.length-1:0],[N,P]=k[D?g:0],H=P.clone().multiplyScalar(D?1:-1),U=t(u(N),u(H,1),[(D?1:-1)*_/2,0,0,B],[b,r,_/2,I(N,H)]);for(let G=0;G<R;G++)D?n.push(U,z[G],z[(G+1)%R]):n.push(U,z[(G+1)%R],z[G])}}let v=xt(0,0,1),m=xt(0,1,0);{let B=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=B.length-1,y=x=>{let E=eo(g-1e-6,x*g),I=$0(E),C=E-I,Q=T=>B[Ht(0,eo(g,T))];return[0,1].map(T=>Sd(Q(I-1)[T],Q(I)[T],Q(I+1)[T],Q(I+2)[T],C))},b=x=>.026+.012*Ht(0,eo(1,(Oo(x)-.8)/.3)),r=x=>{let E=y(Ht(0,x-.01)),I=y(eo(1,x+.01)),C=Hs(I[0]-E[0],I[1]-E[1]);return[-(I[1]-E[1])/C,(I[0]-E[0])/C]};d(A(bd,0),e?40:70,x=>{let E=y(x),I=r(x),C=b(E[0]);return[xt(E[0]+I[0]*C,E[1]+I[1]*C,0),v]},.0175,.03,{r:.006,h:x=>[.0175+.002*Ht(0,Oo(x-.5)*2-.93)/.07,b(y(x)[0])]});for(let x of[1,-1])d(A(bd,x>0?1:2),9,E=>{let I=x>0?1:0,C=E*5.9+.05,Q=On(I,C);return[xt(Q[0]-x*(.04-.006*E),Q[2]+.012*(1-E),0),v]},.023,.016,{r:.004,shade:E=>c(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((B,g)=>{let y=X0(B);d(A(wd,g),e?18:30,b=>{let r=b*2-1,x=Oo(r)*5.88,E=ac(y,x,$r+.0085);if(x<.9){let I=ac(y,.9,$r+.0085);E.y=Ht(E.y,I.y)}return E.z*=v3(r)||1,Oo(r)<.02&&(E.z=0),[E,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>c(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([B,g],y)=>{let b=r=>-.0585+.078*r*r+.002*Xa(y*2.1);d(A(w3,y),e?6:12,r=>{let x=(r*2-1)*g;return[xt(x+.008*Xa(y*3),b(x),B*(1-.1*(x/g)**2)),v]},.048,.0065,{r:.0035,shade:(r,x)=>c(r.x,r.y+.03)*(x.y<-.3?.5:1)*(1-.22*Ht(0,(Oo(r.z)-.2)/.06))})});for(let B of[1,-1])d(A(wd,B>0?10:11),e?10:18,g=>{let y=(g*2-1)*.74,b=X0(y),r=3,x=6;for(let I=0;I<18;I++){let C=(r+x)/2;On(b,C)[2]<.029?r=C:x=C}let E=ac(b,r,$r+.021);return E.y=.029,E.z*=B,[E,m]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let B of[1,-1]){let g=X0(B*Eo.x),y=4,b=6;for(let x=0;x<18;x++){let E=(y+b)/2;On(g,E)[2]<Eo.y?y=E:b=E}let r=ac(g,y,$r+.004).z;d(A(Bd,B>0?1:0),12,x=>[xt(B*Eo.x,Eo.y+.003*rc((x-.5)*Fs),(x*2-1)*r),xt(1,0,0)],Eo.w,Eo.t,{r:.006,shade:(x,E)=>(E.y<-.3?.42:1)*(1-.34*Ht(0,(Oo(x.z)-.28)/.13))});for(let x of[1,-1]){let E=Ns(B*Eo.x);d(A(Bd,2+(B>0?2:0)+(x>0?1:0)),6,I=>{let C=I*Fs/2,Q=E[2]-Eo.y-.012;return[xt(B*Eo.x,Eo.y+Eo.t+.004+Q*(1-rc(C))*.92,x*(r-.004-.07*(1-Xa(C))+.01*I)),xt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*Xa(I*Fs)],shade:()=>.86})}}for(let B of[1,-1]){let g=(y,b,r)=>{let x=y,E=Zo(6,x),I=Gs(x,5.9),C=Hs(I.x,I.z)||1,Q=xt(I.x/C,0,I.z/C);return xt(E[0]+Q.x*b,E[2]+r,Ht(.012,E[1]+Q.z*b)*B)};d(A(Ed,B>0?0:1),e?30:54,y=>{let b=Gs(y,5.9),r=Hs(b.x,b.z)||1;return[g(y,-.0145,.0275),xt(b.x/r,.12,B*b.z/r)]},.0295,.0265,{r:.007,shade:(y,b)=>{let r=b.z*B<-.3;return b.y<-.4?.5:r?.74:1}}),d(A(E3,B>0?0:1),e?30:54,y=>{let b=Gs(y,5.8),r=Hs(b.x,b.z)||1;return[g(y,.0065,-.0165),xt(0,1,0).addScaledVector(xt(b.x/r,0,B*b.z/r),-.12)]},.0125,.0085,{r:.006,shade:(y,b)=>b.y<-.4?.72:1})}for(let[B,g,y]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,r=e?4:8,x=C=>Ht(.003,Ns(B*C)[1]-.03),E=(C,Q)=>Ns(B*C)[2]+.03+.008*(1-Q*Q),I=[];for(let C=0;C<=b;C++){let Q=g+(y-g)*C/b,R=[];for(let T=0;T<=r;T++){let M=T/r*2-1,S=C===0?.035*(1-M*M):.035*(1-M*M)*(1-C/b)**2;R.push(t(u(xt(B*(Q+S),E(Q,M),M*x(Q))),u(xt(0,1,.06*M).normalize(),1),[B*(Q+S),M*x(Q),0,A(Id,B>0?0:1)],[x(Q),1,1.3,1-.3*Ht(0,Oo(M)-.72)/.28]))}I.push(R)}for(let C=0;C<b;C++)for(let Q=0;Q<r;Q++)h(I[C][Q],I[C][Q+1],I[C+1][Q+1],I[C+1][Q],B<0);d(A(Id,B>0?2:3),e?6:12,C=>{let Q=C*2-1;return[xt(B*(g+.035*(1-Q*Q)),E(g,Q)-.01,Q*(x(g)+.006)),m]},.0125,.007,{r:.004,shade:(C,Q)=>Q.y<-.3?.5:.95})}for(let B of[1,-1]){let y=Ns(.15),b=y[2]+.054,r=B*(y[1]-.016);d(A(Ed,B>0?2:3),4,E=>[xt(.15+(E-.5)*.17,b+.0045,r),v],.023,.0085,{r:.005});let x=E=>{let I=(E-.5)*1.36*Fs;return xt(.15+.024*Xa(I)*(1+.1*Oo(E-.5)*2),b+.052-.03*rc(I),r)};d(A(Cd,0),e?9:16,E=>[x(E),v],.0052,.0046,{r:.0044}),d(A(Cd,1),2,E=>[xt(.15,b+.008+.016*E,r),v],.0064,.0064,{r:.006})}return o()}var Qd=`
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
`;var yt={c:{value:new j(0,.02,0)},axis:{value:new Fe(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Rd(e,t={value:.02}){yt.level=t,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let o=0,s=[1,0];for(let i of n.polygon)for(let a of n.polygon){let l=a[0]-i[0],u=a[1]-i[1],h=l*l+u*u;h>o&&(o=h,s=[l,u])}yt.axis.value.set(s[0],s[1]).normalize(),yt.ready=!0}).catch(()=>{})}var Za=e=>2*Math.PI/e;function kd(e,t=yt.level.value){yt.heave.value=t-.02+.02*Math.sin(e*Za(4.3))+.008*Math.sin(e*Za(3.1)+1.3),yt.roll.value=.021*Math.sin(e*Za(4.7)+.7)+.009*Math.sin(e*Za(3.3)),yt.pitch.value=.012*Math.sin(e*Za(3.9)+2)+.005*Math.sin(e*Za(5)+.4)}function Td(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&gd(t),s={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:s}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=yt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?vd:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(n?"":ba+Qd)+a.fragmentShader.replace("#include <opaque_fragment>",(o?xd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:qn,cos:sc,PI:M3,abs:Us,min:Dd,max:zd}=Math,En=(e,t,n)=>new j(e,t,n),Z0=M3*2,Kn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},bn={t:.335,w:.083,y:[.118,.283]},Vn={t:.372,w:.078,y:[.34,.418]},wr={r:.086,top:.876,foot:-1.25},Zr={r:.097,top:.868,tie:.735},el={s:.092,t:.052,foot:-1.15},zo={s:.128,w:.04,y:[.04,.116],t:.7},_d=200,tl=150,ol=100,Q3=()=>{let e=[],[t,n]=Kn.s,o=29,s=t,i=Array.from({length:o},(u,h)=>.15+.062*lr(h+3)),a=Array.from({length:o-1},(u,h)=>.007+.01*lr(h+71)),l=(n-t-a.reduce((u,h)=>u+h,0))/i.reduce((u,h)=>u+h,0);return i.forEach((u,h)=>{e.push({s:s+u*l/2,w:u*l/2,k:h}),s+=u*l+(a[h]||0)}),e};function Ld(e=!1){let{piece:t,bolt:n,put:o,index:s,mesh:i}=Ea(En(1,1,1),e,_d),[a,l]=ht.centre,[u,h]=ht.axis,A=En(u,0,h),c=En(-h,0,u),f=En(0,1,0),p=(g,y,b)=>En(a+u*g-h*y,b,l+h*g+u*y),d=1;for(let g of[-1,1])t(d++,p(Kn.s[0]+.035,g*bn.t,(bn.y[0]+bn.y[1])/2),p(Kn.s[1]-.04,g*bn.t,(bn.y[0]+bn.y[1])/2),f,(bn.y[1]-bn.y[0])/2,bn.w,{rows:14,r:.012,dark:(y,b)=>y>.02?.62:b*g>0?.8:.92});d=10;for(let{s:g,w:y,k:b}of Q3()){let r=I=>lr(b*7+I)-.5,x=Kn.top-Kn.thick/2+.004*r(1),E=Kn.t;t(d++,p(g+.006*r(2),-E+.02*r(3),x+.003*r(4)),p(g-.006*r(2),E+.02*r(5),x-.003*r(4)),A,y,Kn.thick/2,{rows:9,r:.009,dark:(I,C,Q,R)=>Us(Q)>E-.014?.5:(Us(R)>.5?.5:1)*(C>0?.55:1)*(1-.3*zd(0,Dd(1,(Us(Q)-.25)/.05)))})}d=50;for(let g of[-1,1]){let y=g<0?.42:-.36,b=(Vn.y[0]+Vn.y[1])/2;for(let[r,x]of[[Kn.s[0]-.012,y-.004],[y+.004,Kn.s[1]+.012]]){let E=lr(d*3)-.5;t(d++,p(r,g*Vn.t+.006*E,b),p(x,g*Vn.t-.006*E,b+.003*E),c,Vn.w,(Vn.y[1]-Vn.y[0])/2,{rows:16,r:.013,dark:(C,Q)=>Q>.01?.66:1});let I=Math.round((x-r)/.85);for(let C=0;C<I;C++)n(p(r+(x-r)*(C+.5)/I+.05*(lr(d*5+C)-.5),g*Vn.t,Vn.y[1]-6e-4),f,d*9+C-450)}}d=60;for(let g of[-1,1])for(let y of[-1,1])t(d++,p(g*ht.end[0],y*ht.end[1],el.foot),p(g*ht.end[0],y*ht.end[1],bn.y[0]+.004),A,el.s,el.t,{rows:6,r:.012,dark:(b,r,x)=>x>.52?.62:1});for(let g of[-1,1])t(d++,p(g*zo.s,-zo.t-.012*g,(zo.y[0]+zo.y[1])/2),p(g*zo.s,zo.t-.01*g,(zo.y[0]+zo.y[1])/2),A,zo.w,(zo.y[1]-zo.y[0])/2,{rows:9,r:.01,dark:(y,b,r)=>Us(r)<.44?.52:1});let v=60;for(let g of[-1,1])for(let y of[-1,1])n(p(g*(zo.s+zo.w-4e-4),y*ht.middle,.078),A.clone().multiplyScalar(g),v++);d=ol;let m=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,y)=>t(d++,p(0,g*ht.middle,wr.foot),p(m[y][0],g*ht.middle+m[y][1],wr.top-.02*y),A,wr.r,wr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,r,x)=>{let E=(wr.foot+wr.top)/2+x;return E<.42&&E>.1&&r*g<0?.74:1}}));let[w,B]=ht.mooring;t(d++,p(w,B,wr.foot),p(w-.004,B+.006,Zr.top),A,Zr.r,Zr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,y,b)=>{let r=(wr.foot+Zr.top)/2+b;return Us(r-Zr.tie+.03)<.075?.66:1}});{let y=e?40:76,b=e?5:8,r=Zr.r*.985+.0135*.82,x=2.62,E=Math.atan2(.48-B,2.645-w),I=[],C=0,Q=null,R=null;for(let S=0;S<=y;S++){let k=S/y,_=E-k*x*Z0,L=En(w+sc(_)*(r+.004*qn(k*40)),B+qn(_)*(r+.004*qn(k*40)),Zr.tie-.003-k*x*.0135*1.92+.004*qn(_*2+1));I.push(L)}{let S=I[y],k=E-x*Z0,_=En(sc(k),qn(k),0),L=En(qn(k),-sc(k),0);for(let F=1;F<=10;F++){let D=F/10;I.push(S.clone().addScaledVector(_,.016*qn(D*2.4)).addScaledVector(L,.04*qn(D*1.6)).add(En(0,0,-.19*D*(.45+.55*D))))}}let T=[];I.forEach((S,k)=>{let _=p(S.x,S.y,S.z),L=I[Dd(k+1,I.length-1)],F=I[zd(k-1,0)],D=p(L.x,L.y,L.z).sub(p(F.x,F.y,F.z)).normalize(),z=En(0,0,0);R=(R||f.clone()).addScaledVector(D,-(R||f).dot(D)).normalize(),z.crossVectors(D,R),Q&&(C+=_.distanceTo(Q)),Q=_;let N=k===I.length-1,P=k>I.length-3?1.22:1;for(let H=0;H<b;H++){let U=H/b*Z0,G=R.clone().multiplyScalar(sc(U)).addScaledVector(z,qn(U));T.push(o(_.clone().addScaledVector(G,.0135*(N?.55:P)),G,[C,U,0,tl],[.0135,.0135,1,k<y?.86:1]))}});for(let S=0;S+1<I.length;S++)for(let k=0;k<b;k++){let _=T[S*b+k],L=T[S*b+(k+1)%b],F=T[(S+1)*b+k],D=T[(S+1)*b+(k+1)%b];s.push(_,L,F,L,D,F)}let M=(I.length-1)*b;for(let S=1;S+1<b;S++)s.push(T[M],T[M+S+1],T[M+S])}return i()}var R3=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${_d-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.170,.165,.150),vec3(.150,.074,.034),.75*rust); return c*(1.-.66*rim);
  }
  if(id>${tl-.5}&&id<${tl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${ol-.5}&&id<${ol+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Fd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+E0+ba+R3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function Hd(e,t){let{geometry:n}=e,{position:o,normal:s}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,l=.31,u=a+l,h=0;for(let A=0;A<o.count;A++){let c=o.getY(A)*i[5]+i[13];if(c>u||c<a-.002)continue;let f=o.getX(A)*i[0]+o.getZ(A)*i[8]+i[12],p=o.getX(A)*i[2]+o.getZ(A)*i[10]+i[14],d=a-t(f,p)+.045;if(!(d<=0||d>.61)){if(o.setY(A,o.getY(A)-d*(u-c)/(l*i[5])),s){let v=s.getX(A),m=s.getY(A)/(1+d/l),w=s.getZ(A),B=1/Math.max(1e-4,Math.sqrt(v*v+m*m+w*w));s.setXYZ(A,v*B,m*B,w*B)}h++}}return h&&(o.needsUpdate=!0,s&&(s.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),h}function Nd(e,t,n,o,s,i){let a=e.position,l=e._root3q,u=o.elements,h=a.array,A=l.array;if(!(h instanceof Int16Array&&a.normalized&&A instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,f=a.offset||0,p=n.x/32767,d=n.y/32767,v=n.z/32767,m=u[0]/32767,w=u[5]/32767,B=u[10]/32767,g=s<=2.04?[2.04]:[1,4,8];function y(b,r,x,E,I,C,Q){for(let R=b;R<r;R++){let T=t[R],M=t[R+1];if(T===M)continue;let S=A[T*4+3]*(8/32767);if(!S)continue;let k=u[12]+A[T*4]*m,_=u[13]+A[T*4+1]*w,L=u[14]+A[T*4+2]*B,F=(A[4*T]+32768>>11)*32+(A[4*T+2]+32768>>11),D=x[F];if(!D){D=new Float64Array(2+g.length*4);for(let V=0;V<D.length;V+=2)D[V]=1/0,D[V+1]=-1/0;x[F]=D,D.number=E.push(D)-1}Q[R-b]=D.number,I[0]=Math.min(I[0],k),I[2]=Math.min(I[2],L),C[0]=Math.max(C[0],k),C[2]=Math.max(C[2],L);let z=0,N=0,P=0,H=0,U=0,G=0;for(let V=T*c+f,K=M*c+f;V<K;V+=c){let O=h[V],X=h[V+2];z=Math.min(z,O),N=Math.max(N,O),P=Math.min(P,X),H=Math.max(H,X);let re=h[V+1];U=Math.min(U,re),G=Math.max(G,re)}let W=d*Math.min(1,S);D[0]=Math.min(D[0],_+U*W),D[1]=Math.max(D[1],_+G*W);for(let V=0;V<g.length;V++){let K=Math.min(S,g[V]),O=2+V*4;D[O]=Math.min(D[O],k+z*p*K),D[O+1]=Math.max(D[O+1],k+N*p*K),D[O+2]=Math.min(D[O+2],L+P*v*K),D[O+3]=Math.max(D[O+3],L+H*v*K)}}}return(b,r)=>{let x=[],E=g.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],Q=new Uint16Array(r-b);y(b,r,[],x,I,C,Q);for(let R of x)for(let T=0;T<g.length;T++){let M=new dt,S=2+T*4;M.min.set(R[S]-.39,R[0]-.19,R[S+2]-.39),M.max.set(R[S+1]+.39,R[1]+.02,R[S+3]+.39),E[T].push(M)}return{min:I,max:C,groups:E,knobs:i,tileOf:Q}}}function Pd(e,t,n,o=()=>null,s=()=>[],i=null,a=()=>null,l=()=>null){let u=new st,h=new Co,A=[],c=new st,f=new Co,p=new j,d=new Fe,v=0,m=vi(new st);function w(){for(;A.length;)A.pop().isolaOccluded=!1}function B(r,x=!1){if(i)for(let E of i.bodies)E.mesh.isolaRanges=!x&&r>0&&E.shown?.[r-1]||null;for(let E of t)E.mesh.isolaRanges=r>0&&E.runs?.[r-1]?.live?E.runs[r-1]:null}let g=e.onBeforeRender,y=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(r,x,E){g.apply(this,arguments),v++;let I=n.bladeView!==!1&&!n.lodRangeOff&&E.isPerspectiveCamera&&!E.isArrayCamera;I&&h.setFromProjectionMatrix(u.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));let C=I&&n.houseHides!==!1?o(E):null,Q=I&&n.bankHides!==!1?l(E):null,R=Q?C?{hides:S=>Q.hides(S)||C.hides(S)}:Q:C,T=I&&i?a(E):null;for(let S of t){let{mesh:k,c:_,width:L}=S;if(!_.cells)continue;let F=(S.runs||=[])[v-1]||={starts:new Int32Array(_.cells.first.length),counts:new Int32Array(_.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!k.visible||k.isolaOccluded)&&(vA(S,_.cells.groups[L],I&&k.frustumCulled?h:null,k.frustumCulled?R:null,F),!F.count&&I&&k.frustumCulled&&(k.isolaOccluded=!0,A.push(k)))}let M=null;if(i)for(let S of i.bodies){let{mesh:k}=S,_=S.shown||=[];I&&S.frame&&S.frame!==M&&(M=S.frame,f.setFromProjectionMatrix(c.copy(S.frame).invert().premultiply(u)),r?.getDrawingBufferSize&&n.roomLevels!==!1?(p.setFromMatrixPosition(E.matrixWorld).applyMatrix4(S.frame),p.grain=yA/(.5*E.projectionMatrix.elements[5]*r.getDrawingBufferSize(d).y)):p.grain=0);let L=I&&n.bodyRuns!==!1&&k.visible&&!k.isolaOccluded?i.pass(S,v-1,S.frame?f:h,S.indoors?T:S.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,S.frame?p:null):null;_[v-1]=L,L&&!L.count&&!k.children.length&&(k.isolaOccluded=!0,A.push(k))}if(C?.solid)for(let{mesh:S,drift:k}of s())S.visible&&!S.isolaOccluded&&S.geometry.boundingBox&&C.hides(m.local(S,k))&&(S.isolaOccluded=!0,A.push(S));B(v,!0)},e.onAfterShadows=function(){w(),B(v),y&&y.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),v=Math.max(0,v-1),B(v)},()=>{w(),v=0,B(0)}}var k3=.35,T3=.7,Ws={top:7.75,fall:.812,ridge:-3.52};function D3(e=0){let t=k3+e,[n,o]=vt.x,[s,i]=vt.z,a=Math.SQRT1_2,l=Math.hypot(1,Ws.fall),u=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,i-t],[0,0,-1,-s-t],[0,-1,0,-.05]];for(let h of[1,-1])for(let A of[1,-1]){let c=h>0?o-t:n+t,f=A>0?i-t:s+t;u.push([h*a,0,A*a,a*(h*c+A*f-T3)])}for(let h of[1,-1])u.push([0,1/l,h*Ws.fall/l,(Ws.top-1.3*e+h*Ws.fall*Ws.ridge)/l]);return u}var z3=.55;function nl(e,t=0){let n=t?null:nl(e,z3),o=new ar().setFromMatrix4(e),s=new j().setFromMatrixPosition(e),i=new j,a=D3(t).map(([w,B,g,y])=>(i.set(w,B,g).applyMatrix3(o),[i.x,i.y,i.z,y+i.dot(s)])),l=a.length,u=new Float64Array(l),h=Float64Array.from(a.flat()),A=e.clone().invert(),c=0,f=0,p=0;function d(w){if(i.copy(w).applyMatrix4(A),i.x>vt.x[0]-.1&&i.x<vt.x[1]+.1&&i.z>vt.z[0]-.1&&i.z<vt.z[1]+.1)return!1;n?.from(w),c=w.x,f=w.y,p=w.z;for(let B=0;B<l;B++)u[B]=a[B][0]*c+a[B][1]*f+a[B][2]*p-a[B][3];return!0}function v(w,B,g){let y=0,b=1;for(let r=0,x=0;r<l;r++,x+=4){let E=u[r],I=h[x]*w+h[x+1]*B+h[x+2]*g-h[x+3];if(E>0){if(I>=0)return!1;let C=E/(E-I);C>y&&(y=C)}else if(I>0){let C=E/(E-I);C<b&&(b=C)}if(y>=b)return!1}return!0}function m({min:w,max:B}){if(!v((w.x+B.x)/2,(w.y+B.y)/2,(w.z+B.z)/2))return!1;for(let g=0;g<8;g++)if(!v(g&1?B.x:w.x,g&2?B.y:w.y,g&4?B.z:w.z))return!1;return!0}return{from:d,hides:m,through:v,solid:!0,self:n}}var Os=-3.52,Gd=.812,ic=.28,_3=.015,{abs:L3,floor:Ud,max:F3,min:Wd,round:Od}=Math;function H3(e){let t=vt.x[0]+.12,n=vt.x[1]-.12,o=Wd(Os-vt.z[0],vt.z[1]-Os)-.12,s=Od((n-t)/ic),i=Od((o-.06)/ic),a=new j,l=[],u=[],h=[0,1].map(()=>new Float32Array((s+1)*(i+1)).fill(1/0));for(let[A,c]of e)for(let f=0;f<A.count;f++){a.fromBufferAttribute(A,f).applyMatrix4(c);let p=L3(a.z-Os),d=Ud((a.x-t)/ic),v=Ud((p-.06)/ic),m=a.y+Gd*p,w=h[a.z>Os?1:0];for(let B of[d,d+1])for(let g of[v,v+1])B>=0&&B<=s&&g>=0&&g<=i&&(w[g*(s+1)+B]=Wd(w[g*(s+1)+B],m))}return h.forEach((A,c)=>{let f=l.length/3,p=0;for(let d of A)d<1/0&&(p=F3(p,d));if(p)for(let d=0;d<=i;d++)for(let v=0;v<=s;v++){let m=A[d*(s+1)+v],w=.06+(o-.06)*d/i;if(l.push(t+(n-t)*v/s,(m<1/0?m:p-.25)-Gd*w-_3,Os+(c?w:-w)),v&&d){let B=f+d*(s+1)+v;u.push(B,B-1,B-s-1,B-1,B-s-2,B-s-1)}}}),{pos:l,index:u}}function qd(e,t,n){let o=new st().copy(n.matrixWorld).invert(),s=[];e.traverse(h=>{let A=h.material?.name,c=h.isMesh&&h.geometry.attributes.position;c&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(h.updateWorldMatrix(!0,!1),s.push([c,o.clone().multiply(h.matrixWorld)]))});let{pos:i,index:a}=H3(s);if(!a.length)return null;let l=new at;l.setAttribute("position",new _e(i,3)),l.setAttribute("normal",new _e(i.map((h,A)=>A%3===1?1:0),3)),l.setIndex(a);let u=new Ce(l,new ft({color:3809557,side:lt}));return u.name="The boards under the tiles",u.userData.houseWarp=u.userData.keepPainted=!0,n.add(u),u}var rl=128,jd=2400,Vd=2;function N3(e,t=jd){let n=e.geometry,o=n?.attributes.position,s=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(s)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var P3=new st;function Kd(e,t,n,o=e.geometry.attributes.position,s=null){let i=(s?P3.multiplyMatrices(s,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,u=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,h=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,c=[];for(let f=0;f<a;f+=rl*3){let p=new dt,{min:d,max:v}=p;for(let m=f,w=Math.min(a,f+rl*3);m<w;m++){let B=(t?t[m]:m)*u+h,g=l[B]*A,y=l[B+1]*A,b=l[B+2]*A,r=i[0]*g+i[4]*y+i[8]*b+i[12],x=i[1]*g+i[5]*y+i[9]*b+i[13],E=i[2]*g+i[6]*y+i[10]*b+i[14];r<d.x&&(d.x=r),r>v.x&&(v.x=r),x<d.y&&(d.y=x),x>v.y&&(v.y=x),E<d.z&&(d.z=E),E>v.z&&(v.z=E)}c.push(p.expandByScalar(n))}return c}function Jd(){let e=[],t=new WeakSet,n=[],o={};function s(h,A=.02,c=!1){if(t.has(h)||!N3(h,c?1:jd))return null;t.add(h),h.updateWorldMatrix(!0,!1);let f=h.geometry,p=new Map,d=h.matrixWorld.clone(),v=c?.isMatrix4?n.find(w=>w.equals(c))||n[n.push(c.clone())-1]:null;for(let w of new Set([f.index,h.userData.lod?.near,h.userData.lod?.far,...(h.userData.lod?.fine||[]).map(B=>B.index)])){if(w===void 0||w&&!w.array)continue;let B=Kd(h,w?w.array:null,A,void 0,v),g=new dt;for(let y of B)g.union(y),v&&(y.room=!0,y.slack=Math.max(0,A-.02));p.set(w||o,{boxes:B,all:g,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:f.attributes.position.count})}let m={mesh:h,g:f,at:d,levels:p,runs:[],stray:A,indoors:!!c,frame:v,house:!!h.userData.houseWarp,own:h.onBeforeRender!==ya.prototype.onBeforeRender,most:Math.max(...[...p.values()].map(w=>w.boxes.length))};return e.push(m),m}function i(h,A=null){let c=e.find(v=>v.mesh===h),f=h.userData.lod,p=h.geometry.attributes.position;if(!c||!f||!c.at.equals(h.matrixWorld))return;let d=A?{array:A,itemSize:3,count:A.length/3}:p;if(d.isInterleavedBufferAttribute?d.data.array:d.array){for(let v of[f.near,f.far,...(f.fine||[]).map(m=>m.index)])if(v?.array&&!c.levels.has(v)){let m=Kd(h,v.array,c.stray,d,c.frame),w=new dt;for(let B of m)w.union(B),c.frame&&(B.room=!0,B.slack=Math.max(0,c.stray-.02));c.levels.set(v,{boxes:m,all:w,bytes:v.array.BYTES_PER_ELEMENT,count:v.count}),m.length>c.most&&(c.most=m.length,c.runs.length=0)}}}function a(h,A,{whole:c,ranges:f,boxes:p,levels:d},v){let m=e.find(g=>g.mesh===h);if(!m||!m.frame||m.own||!m.levels.has(h.geometry.index))return!1;let w=[],B=new dt;for(let g=0;g<p.length;g+=6){let y=new dt;y.min.fromArray(p,g),y.max.fromArray(p,g+3),y.expandByScalar(m.stray),y.room=!0,y.slack=Math.max(0,m.stray-.02),w.push(y),B.union(y)}return m.levels.set(A,{boxes:w,all:B,bytes:A.array.BYTES_PER_ELEMENT,count:c,ranges:f,levels:d,errors:v}),w.length>m.most&&(m.most=w.length,m.runs.length=0),h.geometry.setIndex(A),h.geometry.setDrawRange(0,c),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function u(h,A,c,f,p=null){let{mesh:d,g:v,at:m}=h,w=d.geometry===v?h.levels.get(v.index||o):null;if(!w||!d.frustumCulled||!m.equals(d.matrixWorld))return null;let{boxes:B,bytes:g,count:y}=w,b=h.runs[A]||={starts:new Int32Array(h.most),counts:new Int32Array(h.most),count:0,drawn:0};if(b.count=b.drawn=0,!c.intersectsBox(w.all))return b;if(h.own)return B.some(R=>c.intersectsBox(R)&&!(f&&f.hides(R)))?null:l;if(w.ranges){let{ranges:R,levels:T,errors:M}=w,S=0,k=-1;for(let _=0;_<B.length;_++){let L=B[_];if(!c.intersectsBox(L)||f&&f.hides(L))continue;let F=0;if(p){let N=Math.max(L.min.x-p.x,0,p.x-L.max.x),P=Math.max(L.min.y-p.y,0,p.y-L.max.y),H=Math.max(L.min.z-p.z,0,p.z-L.max.z),U=Math.sqrt(N*N+P*P+H*H)*p.grain;for(;F<M.length&&M[F]<=U;)F++}let D=R[(_*T+F)*2],z=R[(_*T+F)*2+1];z&&(D===k?b.counts[S-1]+=z:(b.starts[S]=D*g,b.counts[S++]=z),k=D+z,b.drawn+=z)}return b.count=S,b}let r=Math.max(0,v.drawRange.start),x=Math.min(y,r+v.drawRange.count),E=rl*3,I=0,C=-Vd-2,Q=0;for(let R=Math.floor(r/E),T=Math.min(B.length,Math.ceil(x/E));R<T;R++){if(!c.intersectsBox(B[R])||f&&f.hides(B[R]))continue;let M=Math.max(r,R*E),S=Math.min(x,(R+1)*E);I&&R-C<=Vd+1?b.counts[I-1]+=S-Q:(b.starts[I]=M*g,b.counts[I++]=S-M),C=R,Q=S}b.count=I;for(let R=0;R<I;R++)b.drawn+=b.counts[R];return b}return{add:s,has:h=>e.some(A=>A.mesh===h),levelsOf:i,graded:a,pass:u,bodies:e}}var Yd={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function cc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Yd[e.name])return Yd[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var G3=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n;function Xd(e,t,n){let o=new e.Vector3,s=new e.Vector3,i=new Map,a=n.onBeforeRender;n.onBeforeRender=function(h,A,c,f){a.call(this,h,A,c,f),o.setFromMatrixPosition(c.matrixWorld),i.clear()};let l=h=>{let A=i.get(h);if(A===void 0){let c=h.boundingSphere||h.geometry.boundingSphere;A=c?G3(o,s.copy(c.center).applyMatrix4(h.matrixWorld),c.radius*h.matrixWorld.getMaxScaleOnAxis()):1/0,i.set(h,A)}return A},u=(h,A)=>{if(h.groupOrder!==A.groupOrder)return h.groupOrder-A.groupOrder;if(h.renderOrder!==A.renderOrder)return h.renderOrder-A.renderOrder;let c=l(h.object),f=l(A.object);return c===f?h.material.id-A.material.id||h.id-A.id:c<f?-1:1};return t.setOpaqueSort(u),u}var{abs:lc,atan2:fc,ceil:$d,cos:al,floor:qs,max:es,min:U3,PI:sl,sin:il,sqrt:Zd}=Math,Ac=(e,t)=>Zd(e*e+t*t),_o=300,Er=.5,W3=84,Vs=$d(W3/Er),O3=.06,q3=.1,cl=.06;function eh(e,t=.02){let{N:n,x0:o,z0:s,cw:i,ch:a,h:l}=e,u=new Float32Array(_o*Vs),h=new Float32Array(_o),A=NaN,c=0,f=0,p=0,d=2*sl/_o,v=0,m=!0,w=(y,b)=>{let r=qs((y-o)/i-.5),x=qs((b-s)/a-.5);if(r<0||x<0||r>=n-1||x>=n-1)return-9;let E=x*n+r;return U3(l[E],l[E+1],l[E+n],l[E+n+1])};function B(y){if(!(y.y<t-.2))return!1;if(lc(y.x-A)+lc(y.y-c)+lc(y.z-f)<cl)return!0;A=y.x,c=y.y,f=y.z;let b=o+n*i,r=s+n*a;if(v=qs(Ac(es(o-A,0,A-b),es(s-f,0,f-r))/Er)*Er,m=v<4,p=-sl,d=2*sl/_o,!m){let x=fc((s+r)/2-f,(o+b)/2-A),E=al(x),I=il(x),C=0;for(let Q of[o-A,b-A])for(let R of[s-f,r-f])C=es(C,lc(fc(E*R-I*Q,E*Q+I*R)));p=x-C,d=2*C/(_o-1)}for(let x=0;x<_o;x++){let E=al(p+x*d),I=il(p+x*d),C=-1/0,Q=!0;h[x]=0;for(let R=0,T=x*Vs;R<Vs;R++,T++){let M=w(A+E*(v+(R+.5)*Er),f+I*(v+(R+.5)*Er));M<t+O3?(C=-1/0,Q=!1):(C=es(C,(M-q3-c)/(v+(R+1)*Er)),Q&&m&&(h[x]=v+(R+1)*Er)),u[T]=C}}return!0}function g({min:y,max:b}){let r=es(y.x-A,0,A-b.x),x=es(y.z-f,0,f-b.z),E=Ac(r,x)-cl,I=qs((E-v)/Er)-2;if(I<0||I>=Vs)return!1;let C=(y.x+b.x)/2-A,Q=(y.z+b.z)/2-f,R=fc(Q,C),T=Ac(b.x-y.x,b.z-y.z)/2,M=Ac(C,Q);if(M<2*T)return!1;let S=T/Zd(M*M-T*T),k=M+T,_=(b.y-c+cl)/E,L=m?R-p:fc(il(R-p-d*_o/2),al(R-p-d*_o/2))+d*_o/2,F=qs((L-S)/d)-1,D=$d((L+S)/d)+1;if(!m&&(F<0||D>=_o))return!1;for(let z=F;z<=D;z++){let N=(z%_o+_o)%_o;if(!(u[N*Vs+I]>_)||h[N]&&k>h[N]-1)return!1}return!0}return{from:B,hides:g}}var th=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],V3=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],K3=[7,4,9,9,4,11,4,0,11,11,0,13],uc=[th,V3,K3];function oh(e,t){let n=0,o=e.length*16;for(;n<o;){let s=n+o>>1;e[s>>4]>t?o=s:n=s+1}return n*3}function nh(e,t,n){let o=e.index.array,s=o.length/48;if(!s||s>65536||!Number.isInteger(s))return null;let i=new Uint32Array(s),a=new Float32Array(s);for(let f=0;f<s;f++){let p=f*48,d=o[p];for(let m=1;m<48;m++)if(o[p+m]!==d+th[m])return null;let v=Math.min(4095,Math.max(0,t(d)*4096|0));i[f]=v<<16|f}i.sort();for(let f=0;f<s;f++)a[f]=t(o[(i[f]&65535)*48]);let l=oh(a,n),u=l/48,h=[],A=0;for(let f of uc)h.push(A),A+=u*f.length;let c=new o.constructor(A);for(let f=0;f<u;f++){let p=o[(i[f]&65535)*48];uc.forEach((d,v)=>{for(let m=0;m<d.length;m++)c[h[v]+f*d.length+m]=p+d[m]})}return e.setIndex(new e.index.constructor(c,1)),{split:l,seeds:a,at:h}}function ll(e,{split:t,seeds:n,at:o},s,i,a){let l=oh(n,s)/48,u=a?2:Math.min(2,Math.floor(i)),h=uc[u].length,A=u<2&&l*48===t?Math.floor(l*(i-u)):0;e.setDrawRange(o[u]+A*h,(l-A)*h+(A?A*uc[u+1].length:0))}function rh(e,t){let n=e.index.array,o=n.length/3,s=new Float32Array(o);for(let A=0;A<o;A++)s[A]=t(n[A*3]);let i=4096,a=new Uint32Array(i+1),l=A=>Math.min(i-1,Math.max(0,A*i|0));for(let A=0;A<o;A++)a[l(s[A])+1]++;for(let A=0;A<i;A++)a[A+1]+=a[A];let u=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),h=new Float32Array(o);for(let A=0;A<o;A++){let c=a[l(s[A])]++;u[c*3]=n[A*3],u[c*3+1]=n[A*3+1],u[c*3+2]=n[A*3+2],h[c]=s[A]}return e.setIndex(new Ue(u,1)),h}var ah=(e,t)=>{let n=0,o=e.length;for(;n<o;){let s=n+o>>1;e[s]>t?o=s:n=s+1}return n*3},ts=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function sh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:s=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,l=null,u=e,h=n,A=null,c=0;function f(v,m,w=!1){let B=v.geometry.index.count;if(A=w?nh(v.geometry,m,e):null,l=A?null:rh(v.geometry,m),a=v,p(u,h),A){let g=null,y=v.geometry;v.onBeforeShadow=()=>{g={...y.drawRange},ll(y,A,u,1,!0)},v.onAfterShadow=()=>{g&&y.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${B/3} triangles sorted by seed; the main pass draws ${(v.geometry.drawRange.count/B*100).toFixed(0)} %`)}function p(v,m,w=!1){i.uLeafKeep.value=v,i.uLeafScale.value=m,A?ll(a.geometry,A,v,c,w):a&&a.geometry.setDrawRange(0,ah(l,v))}function d(v,m=0){if(c=s?ts(10,17,v)+ts(18,30,v):ts(Math.max(10,.017*m),Math.max(18,.034*m),v)+ts(Math.max(28,.049*m),Math.max(52,.096*m),v),s){let w=ts(s.from,s.to,v);u=e+(s.keep-e)*w,h=Math.min(Math.sqrt(.76/u),n)}return u}return{uniforms:i,attach:f,update:d,main:()=>p(u,h),mirror:()=>p(Math.min(t,u*(t/e)),s?h:o,!0),keep:e}}function ih({near:e=1,far:t=.3,from:n=40,to:o=90}){let s=[];function i(l,u){let h=rh(l.geometry,u);l.geometry.computeBoundingSphere(),s.push({o:l,seeds:h})}function a(l){for(let{o:u,seeds:h}of s){let A=u.geometry.boundingSphere.center.clone().applyMatrix4(u.matrixWorld),c=Math.hypot(l.position.x-A.x,l.position.z-A.z)-u.geometry.boundingSphere.radius*u.getWorldScale(new j).x;u.geometry.setDrawRange(0,ah(h,e+(t-e)*ts(n,o,c)))}}return{attach:i,update:a}}var ch=!1;function Yn(e){ch||(ch=!0,Zt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function lh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function fh(e){addEventListener("error",()=>{lh()&&Yn("The island could not load.")}),addEventListener("unhandledrejection",()=>{lh()&&Yn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Yn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Ah(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var Y3=2.823529411764706,j3=2,J3=130,fl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function uh(e,t,n=0,o=65536){let{nb:s,cnt:i,pat:a,root:l,phase:u,pos:h,hf:A,col:c}=e,f=new Uint32Array(s+1),p=new Map,d=new Map;for(let b=0;b<s;b++)f[b+1]=f[b]+i[b];let v=b=>a[b]*16+i[b],m=(b,r)=>(b+512)*1024+r+512,w=b=>[l[b*3]*1,l[b*3+2]*.68];for(let b=0;b<s;b++)if(u[b]<t){let[r,x]=w(b),E=m(Math.floor(r/256),Math.floor(x/256)),I=p.get(E);I||p.set(E,I=[]),I.push(b),I=d.get(v(b)),I||d.set(v(b),I=[]),I.push(b)}let B=new Float32Array(s);for(let b=0;b<s;b++)if(u[b]<t){let r=255;for(let x=f[b];x<f[b+1];x++)r=Math.min(r,A[x*4]);B[b]=r*Y3}let g=(b,r,x)=>{let E=l[b*3+1]*.033,I=Math.floor(r/256),C=Math.floor(x/256),Q=0,R=0;for(let T=I-1;T<=I+1;T++)for(let M=C-1;M<=C+1;M++)for(let S of p.get(m(T,M))||[]){if(B[S]>600)continue;let k=l[S*3]*1-r,_=l[S*3+2]*.68-x,L=1/(k*k+_*_+900);Q+=L*(l[S*3+1]*.033-B[S]),R+=L}return R?E-Q/R:0},y=0;for(let b=0;b<s;b++){if(u[b]<t||u[b]>=o)continue;let[r,x]=w(b),E=fl(n+b),I=fl(n+b+1540483477),C=E*6.283185307179586,Q=380+380*I,R=r+Q*Math.cos(C),T=x+Q*Math.sin(C),M=v(b),S=-1,k=1/0,_=Math.floor(R/256),L=Math.floor(T/256),F=g(b,r,x);if(F>J3)continue;for(let G=0;G<=3&&(G-1)*256<k;G++)for(let W=_-G;W<=_+G;W++)for(let V=L-G;V<=L+G;V++)if(Math.max(Math.abs(W-_),Math.abs(V-L))===G)for(let K of p.get(m(W,V))||[]){if(v(K)!==M)continue;let O=Math.hypot(l[K*3]*1-R,l[K*3+2]*.68-T)+j3*Math.abs(B[K]-F);O<k&&(k=O,S=K)}if(S<0){let G=d.get(M);if(!G)continue;S=G[Math.floor(I*G.length)]}let D=(fl(n+b+461845907)-.5)*.9,z=Math.cos(D),N=Math.sin(D),P=f[b]*4,H=f[S]*4,U=i[b]*4;for(let G=0;G<U;G+=4){let W=h[H+G],V=h[H+G+2];h[P+G]=Math.round(z*W+N*V),h[P+G+1]=h[H+G+1],h[P+G+2]=Math.round(z*V-N*W),A[P+G]=A[H+G],c[P+G]=c[H+G],c[P+G+1]=c[H+G+1],c[P+G+2]=c[H+G+2]}y++}return y}var hl="ISOLA_meadow_codec",X3=843271497,ul=11,dc=1<<ul,dh=1<<23,hc=64,dl=hc+88,$3=0,Z3=1,ev=11,tv=12,ov=13,nv=14,rv=24,gh=32,vh=gh+128,xh=vh+64,yh=xh+48,hh=yh+8;var mh=e=>e>>>1^-(e&1),av=255/720,wh=8192,ml=32768,sv=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function mc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function gc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function pc(e,t,n,o,s){let i=gc(e,t,n,s),a=n-.5-i*o,l=n+.5-i*o,u=a>e[t]?a:e[t],h=l<e[t+1]?l:e[t+1];return u<h?(e[t]=u,e[t+1]=h,!0):(e[t]=a,e[t+1]=l,!1)}var iv=(e,t)=>e>>t&1&&e>>t+1===0;function Al(e,t,n,o,s,i,a){let l=new Float64Array(2),u=!1;for(let h=0;h<n;h++){if(iv(a,h))continue;if(!u){mc(l,0,e[(t+h)*4+o]),u=!0;continue}let A=e[(t+h)*4+o],c=gc(l,0,A,i),f=Math.round(c*s+l[0]),p=Math.round(c*s+l[1]);if(A!==f&&(A!==p||p===f)||!pc(l,0,A,s,i))return 0}return 1}function cv(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let s=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(s|=1<<i);return s}function lv(e,t,n,o){let{nb:s,cnt:i,pat:a,root:l}=n,u=0,h=0,A=0;for(let f=0;f<s;f++){let p=i[f]=e.res($3,8,i[f]);a[f]=e.res(Z3+(p<9?p:9),0,a[f]),u=l[f*3]=e.res(ev,u,l[f*3]),h=l[f*3+1]=e.res(tv,h,l[f*3+1]),A=l[f*3+2]=e.res(ov,A,l[f*3+2])}let c=new Uint32Array(s+1);for(let f=0;f<s;f++)c[f+1]=c[f]+i[f];ph(e,n,o,c,!0),t&&ph(t,n,o,c,!1)}function ph(e,t,n,o,s){let{nb:i,cnt:a,pat:l,phase:u,pos:h,hf:A,col:c}=t,f=e.enc,p=n.w,d=n.cw,v=n.cs,m=[n.step[0],n.step[2],n.step[1]],w=m.map(C=>1/C),B=new Float64Array(24),g=new Float64Array(32),y=new Float64Array(6),b=new Float64Array(3),r=[];for(let C of Object.keys(p)){let Q=new Float64Array(256);p[C].forEach((R,T)=>{R&&R.forEach((M,S)=>M.forEach((k,_)=>{Q[(T*4+S)*8+_]=k}))}),r[C]=Q}let x=128,E=128,I=128;for(let C=0;C<i;C++){if(u[C]<wh!==s)continue;let Q=o[C],R=a[C],T=l[C],M=T===0&&R===8?0:1,S=r[T],k=d[T],_=e.res(nv+(R<9?R:9),3,f?cv(A,Q,R):0),L=e.res(rv+M,5,f?Al(h,Q,R,0,m[0],w[0],_)|Al(h,Q,R,1,m[1],w[1],_)<<1|Al(h,Q,R,2,m[2],w[2],_)<<2:0),F=0,D=0,z=0,N=!1;for(let U=0;U<R;U++){let G=(Q+U)*4,W=_>>U&1,V=W&&_>>U+1===0,K=gh+(M*8+(U<7?U:7))*8;if(V)h[G]=e.res(K+6,-F,h[G]),h[G+2]=e.res(K+6,-z,h[G+2]),h[G+1]=e.res(K+6,-D,h[G+1]);else{if(U===0)b[0]=0,b[1]=0,b[2]=0;else if(S){let ee=B[0],ce=B[1],oe=B[2],$=U*32;for(let Z=1;Z<U;Z++){let pe=g[Z*4],ue=g[Z*4+1],le=g[Z*4+2],me=S[$+Z-1],he=S[$+8+Z-1];ee+=me*pe-he*le,oe+=me*le+he*pe,ce+=S[$+16+Z-1]*ue+S[$+24+Z-1]*g[Z*4+3]}b[0]=ee,b[1]=ce,b[2]=oe}else b[0]=B[(U-1)*3],b[1]=B[(U-1)*3+1],b[2]=B[(U-1)*3+2];for(let ee=0;ee<3;ee++){let ce=G+ee;if(N&&L>>ee&1){let oe=m[ee],$=e.res(K+3+ee,gc(y,ee*2,b[ee],w[ee]),f?gc(y,ee*2,h[ce],w[ee]):0),Z=$*oe+y[ee*2],pe=$*oe+y[ee*2+1],ue=Math.round(Z),le=Math.round(pe);if(ue===le)h[ce]=ue;else{let me=(ue+.5-Z)/(pe-Z),he=me<0?0:me>=1?7:Math.floor(me*8);h[ce]=ue+e.res(yh+he,0,h[ce]-ue)}}else h[ce]=e.res(K+ee,Math.round(b[ee]),h[ce])}}let O=h[G],X=h[G+1],re=h[G+2];if(B[U*3]=O,B[U*3+1]=X,B[U*3+2]=re,U){let ee=O-B[0],ce=re-B[2];g[U*4]=ee,g[U*4+1]=X-B[1],g[U*4+2]=ce,g[U*4+3]=Math.sqrt(ee*ee+ce*ce)}W&&(F+=O,D+=X,z+=re),!V&&(N?(L&1&&pc(y,0,O,m[0],w[0]),L&2&&pc(y,2,X,m[1],w[1]),L&4&&pc(y,4,re,m[2],w[2])):(mc(y,0,O),mc(y,2,X),mc(y,4,re),N=!0))}let P=-1;for(let U=0;U<R;U++){let G=(Q+U)*4,W=_>>U&1,V=vh+(M*8+(U<7?U:7))*4,K;if(W&&P>=0)K=e.res(V,P,A[G]);else{let O=-1,X=-1;for(let ee=U-1;ee>=0;ee--){let ce=A[(Q+ee)*4];if(ce>0&&ce<255){O=ee;break}X<0&&(X=ee)}let re=O>=0?1:2;if(O<0&&(O=X),O>=0){let ee=Math.round(A[(Q+O)*4]+av*(B[U*3+1]-B[O*3+1]));ee=ee<0?0:ee>255?255:ee,K=e.res(V+re,ee,A[G])}else K=e.res(V+3,0,A[G])}A[G]=K,W&&P<0&&(P=K)}let H=Q*4;for(let U=0;U<R;U++){let G=(Q+U)*4,W=M*8+(U<7?U:7),V=xh+W*3,K=k&&k[U],O,X,re;if(U===0)O=E,X=x,re=I;else if(K){let pe=c[H],ue=c[H+1],le=c[H+2],me=K[0],he=K[1],ze=K[2];X=pe+me[U-1],O=ue+he[U-1],re=le+ze[U-1];for(let Le=1;Le<U;Le++){let Te=H+Le*4;X+=me[Le-1]*(c[Te]-pe),O+=he[Le-1]*(c[Te+1]-ue),re+=ze[Le-1]*(c[Te+2]-le)}}else X=c[G-4],O=c[G-3],re=c[G-2];let ee=e.res(V+1,Math.round(O),c[G+1]),ce=ee-O,oe=v[W],$=e.res(V,Math.round(X+oe[0]*ce),c[G]),Z=e.res(V+2,Math.round(re+oe[1]*ce),c[G+2]);c[G]=$,c[G+1]=ee,c[G+2]=Z,U===0&&(x=$,E=ee,I=Z)}}}function Eh(e){let t=0,n=()=>{let a=0,l=0,u;do u=e[t++],a+=(u&127)*2**l,l+=7;while(u&128);return a},o=new Uint32Array(hh*dl),s=new Uint8Array(hh*dc),i=n();for(let a=0;a<i;a++){let l=n(),u=n(),h=0,A=0;for(let c=0;c<u;c++){h+=n();let f=n();o[l*dl+h]=f|A<<16,s.fill(h,l*dc+A,l*dc+A+f),A+=f}}return{fc:o,lut:s}}var vc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,s=o&dc-1,i=this.lut[t<<ul|s],a=this.fc[t*dl+i];if(o=(a&65535)*(o>>>ul)+s-(a>>>16),o<dh){let h=this.buf;do o=(o<<8|h[this.p++])>>>0;while(o<dh)}if(this.x=o,i<hc)return n+mh(i);let l=i-hc,u=l>>2;return n+mh(((4|l&3)<<u|this.raw(u))+hc-4)}};function bh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==X3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return s.body=8+o,s}function fv(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Bh(e,t,n,o,s,i=!1){let a=fv(n.nb,n.nv);for(let l=0;l<n.nb;l++)a.phase[l]=sv(n.b0+l);return lv(new vc(e,o.rans,o.bits),s?new vc(e,s.rans,s.bits):null,a,t),i&&!s&&uh(a,wh,n.b0,i===!0?65536:i),Av(a)}var Ih={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Av(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),s=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],s[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:s.buffer,pattern:i.buffer}}function pl(e,t,n,o){let s=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,a={rans:s.subarray(i,i+o.aRans),bits:s.subarray(i+o.aRans,i+o.aRans+o.aBits)},l=null;if(n){let u=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:u.subarray(o.b,o.b+o.bRans),bits:u.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:l}}function gl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function uv(e){let t={},n=[];for(let[o,[s,i,a]]of Object.entries(Ih)){let l=s*i,u=a==="b",h=new Uint8Array((u?e.nb:e.nv)*l);n.push({name:o,dst:h,stride:l,blade:u}),t[o]=h.buffer}return{views:t,put(o,s){let i=e.segments[o];for(let{name:a,dst:l,stride:u,blade:h}of n)l.set(new Uint8Array(s[a]),(h?i.b0:i.v0)*u)}}}var Ch=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function dv(e,t,{workerUrl:n,workers:o=4,twins:s=!1}={}){let i=bh(e),a=i.segments,l=Math.min(a.length,o),u=uv(i),h=async()=>{let c=Eh(gl(i,e));for(let[f,p]of a.entries()){await new Promise(m=>setTimeout(m,0));let{a:d,b:v}=pl(i,e,t,p);u.put(f,Bh(c,i.params,p,d,v,s))}return{header:i,views:u.views}};if(!n||l<1||typeof Worker>"u")return h();let A=[];try{await new Promise((c,f)=>{let p=0,d=0,v=m=>{if(p>=a.length)return;let w=p++,{a:B,b:g}=pl(i,e,t,a[w]),y={i:w,seg:a[w],params:i.params,twins:s,a:Ch(B),b:Ch(g)};m.tables||(y.tables=gl(i,e).slice(),m.tables=!0),m.postMessage(y,[y.a.rans.buffer,y.a.bits.buffer,...y.b?[y.b.rans.buffer,y.b.bits.buffer]:[],...y.tables?[y.tables.buffer]:[]])};for(let m=0;m<l;m++){let w=new Worker(n,{type:"module"});w.onmessage=({data:B})=>{if(B.error){f(new Error("meadow worker: "+B.error));return}try{u.put(B.i,B.views)}catch(g){f(g);return}++d===a.length?c():v(w)},w.onerror=B=>f(B.error||new Error("meadow worker: "+(B.message||"failed to start"))),A.push(w),v(w)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),h()}finally{for(let c of A)c.terminate()}return{header:i,views:u.views}}var xc=class{constructor(t,n){this.name=hl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[hl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let s=performance.now();return dv(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-s,i))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Sh(e,t,n,o){let s=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let u=e.getX(l);s[l+1]=s[l]+u,i[l]=Math.round(t.getX(l)*65535),(!n||i[l]<32768||i[l]===65535)&&(a+=u)}return{fileStart:s,bph:i,capacity:a}}async function Mh(e,t,n,o,s=!1){let i=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!l?.normalized||i.itemSize!==3||a.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||l.isInterleavedBufferAttribute||i.count!==a.count||i.count!==l.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let u=i.array,h=a.array,A=l.array,c=t.length-1,f=t[c],p=s||f===i.count,d=p?u:new Int16Array(3*f),v=p?h:new Uint8Array(4*f);function m(w,B){let g=3*t[w],y=4*t[w];for(let b=w;b<B;b++){let r=4*t[b+1];for(let x=4*n[b];y<r;x+=4)d[g++]=u[x],d[g++]=u[x+1],d[g++]=u[x+2],v[y++]=h[x],v[y++]=h[x+1],v[y++]=h[x+2],v[y++]=A[x]}}for(let w=0;w<c;w+=8192)w&&await o(),m(w,Math.min(w+8192,c));return{position:new Ue(d.subarray(0,3*f),3,!0),paint(w,B,g){let y=new jf(v.subarray(4*B,4*g),4);w.setAttribute("color",new gs(y,3,0,!0)),w.setAttribute("_height4",new gs(y,1,3,!0))}}}var hv=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:s,transfer:i}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(s,i)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},mv=0,Qh=2,pv=1,Rh=2,gv=0,vv=1,xv=10,yv=0,Dh=9,zh=15,_h=16,Lh=22,Fh=37,Hh=43,Nh=76,Ph=83,Gh=97,Uh=100,Wh=103,Oh=109,qh=165,Vh=166,wv=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Ks=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},mw=new Uint8Array([0]),ho=[171,75,84,88,32,50,48,187,13,10,26,10];function kh(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Ev(e){let t=new Uint8Array(e.buffer,e.byteOffset,ho.length);if(t[0]!==ho[0]||t[1]!==ho[1]||t[2]!==ho[2]||t[3]!==ho[3]||t[4]!==ho[4]||t[5]!==ho[5]||t[6]!==ho[6]||t[7]!==ho[7]||t[8]!==ho[8]||t[9]!==ho[9]||t[10]!==ho[10]||t[11]!==ho[11])throw new Error("Missing KTX 2.0 identifier.");let n=new wv,o=17*Uint32Array.BYTES_PER_ELEMENT,s=new Ks(e,ho.length,o,!0);n.vkFormat=s._nextUint32(),n.typeSize=s._nextUint32(),n.pixelWidth=s._nextUint32(),n.pixelHeight=s._nextUint32(),n.pixelDepth=s._nextUint32(),n.layerCount=s._nextUint32(),n.faceCount=s._nextUint32();let i=s._nextUint32();n.supercompressionScheme=s._nextUint32();let a=s._nextUint32(),l=s._nextUint32(),u=s._nextUint32(),h=s._nextUint32(),A=s._nextUint64(),c=s._nextUint64(),f=new Ks(e,ho.length+o,3*i*8,!0);for(let _=0;_<i;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new Ks(e,a,l,!0),d={vendorId:p._skip(4)._nextUint16(),descriptorType:p._nextUint16(),versionNumber:p._nextUint16(),descriptorBlockSize:p._nextUint16(),colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},v=(d.descriptorBlockSize/4-6)/4;for(let _=0;_<v;_++){let L={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&L.channelType?(L.sampleLower=p._nextInt32(),L.sampleUpper=p._nextInt32()):(L.sampleLower=p._nextUint32(),L.sampleUpper=p._nextUint32()),d.samples[_]=L}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(d);let m=new Ks(e,u,h,!0);for(;m._offset<h;){let _=m._nextUint32(),L=m._scan(_),F=kh(L),D=m._scan(_-L.byteLength);n.keyValue[F]=F.match(/^ktx/i)?kh(D):D,m._offset%4&&m._skip(4-m._offset%4)}if(c<=0)return n;let w=new Ks(e,A,c,!0),B=w._nextUint16(),g=w._nextUint16(),y=w._nextUint32(),b=w._nextUint32(),r=w._nextUint32(),x=w._nextUint32(),E=[];for(let _=0;_<i;_++)E.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,C=I+y,Q=C+b,R=Q+r,T=new Uint8Array(e.buffer,e.byteOffset+I,y),M=new Uint8Array(e.buffer,e.byteOffset+C,b),S=new Uint8Array(e.buffer,e.byteOffset+Q,r),k=new Uint8Array(e.buffer,e.byteOffset+R,x);return n.globalData={endpointCount:B,selectorCount:g,imageDescs:E,endpointsData:T,selectorsData:M,tablesData:S,extendedData:k},n}var vl,jn,Il,xl={env:{emscripten_notify_memory_growth:function(e){Il=new Uint8Array(jn.exports.memory.buffer)}}},bv=class{init(){return vl||(vl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Th).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,xl)).then(this._init):WebAssembly.instantiate(Buffer.from(Th,"base64"),xl).then(this._init),vl)}_init(e){jn=e.instance,xl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!jn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=jn.exports.malloc(n);Il.set(e,o),t=t||Number(jn.exports.ZSTD_findDecompressedSize(o,n));let s=jn.exports.malloc(t),i=jn.exports.ZSTD_decompress(s,t,o,n),a=Il.slice(s,s+i);return jn.exports.free(o),jn.exports.free(s),a}},Th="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",yl=new WeakMap,wl=0,El,ea=class Ys extends oA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new hv,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new hi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new hi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let s=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,s]).then(([i,a])=>{let l=Ys.BasisWorker.toString(),u=["/* constants */","let _EngineFormat = "+JSON.stringify(Ys.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Ys.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Ys.BasisFormat),"/* basis_transcoder.js */",i,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([u])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let h=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),h})}),wl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),wl++}return this.transcoderPending}load(t,n,o,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let i=new hi(this.manager);i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials),i.load(t,a=>{if(yl.has(a))return yl.get(a).promise.then(n).catch(s);this._createTexture(a).then(l=>n?n(l):null).catch(s)},o,s)}_createTextureFrom(t,n){let{faces:o,width:s,height:i,format:a,type:l,error:u,dfdFlags:h}=t;if(l==="error")return Promise.reject(u);let A;if(n.faceCount===6)A=new eA(o,a,so);else{let c=o[0].mipmaps;A=n.layerCount>1?new Zf(c,s,i,n.layerCount,a,so):new r0(c,s,i,a,so)}return A.minFilter=o[0].mipmaps.length===1?Pt:ii,A.magFilter=Pt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Kh(n),A.premultiplyAlpha=!!(h&pv),A}async _createTexture(t,n={}){let o=Ev(new Uint8Array(t));if(o.vkFormat!==yv)return Iv(o);let s=n,i=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:s},[t])).then(a=>this._createTextureFrom(a.data,o));return yl.set(t,{promise:i}),i}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),wl--,this}};ea.BasisFormat={ETC1S:0,UASTC_4x4:1};ea.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};ea.EngineFormat={RGBAFormat:Io,RGBA_ASTC_4x4_Format:_f,RGBA_BPTC_Format:Lf,RGBA_ETC2_EAC_Format:zf,RGBA_PVRTC_4BPPV1_Format:kf,RGBA_S3TC_DXT5_Format:Qf,RGB_ETC1_Format:Tf,RGB_ETC2_Format:Df,RGB_PVRTC_4BPPV1_Format:Rf,RGBA_S3TC_DXT1_Format:Mf};ea.BasisWorker=function(){let e,t,n,o=_EngineFormat,s=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(d){let v=d.data;switch(v.type){case"init":e=v.config,a(v.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:m,buffers:w,width:B,height:g,hasAlpha:y,format:b,dfdFlags:r}=l(v.buffer);self.postMessage({type:"transcode",id:v.id,faces:m,width:B,height:g,hasAlpha:y,format:b,dfdFlags:r},w)}catch(m){console.error(m),self.postMessage({type:"error",id:v.id,error:m.message})}});break}});function a(d){t=new Promise(v=>{n={wasmBinary:d,onRuntimeInitialized:v},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let v=new n.KTX2File(new Uint8Array(d));function m(){v.close(),v.delete()}if(!v.isValid())throw m(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=v.isUASTC()?i.UASTC_4x4:i.ETC1S,B=v.getWidth(),g=v.getHeight(),y=v.getLayers()||1,b=v.getLevels(),r=v.getFaces(),x=v.getHasAlpha(),E=v.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=c(w,B,g,x);if(!B||!g||!b)throw m(),new Error("THREE.KTX2Loader:	Invalid texture");if(!v.startTranscoding())throw m(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],R=[];for(let T=0;T<r;T++){let M=[];for(let S=0;S<b;S++){let k=[],_,L;for(let D=0;D<y;D++){let z=v.getImageLevelInfo(S,D,T);T===0&&S===0&&D===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(_=z.origWidth,L=z.origHeight):(_=z.width,L=z.height);let N=new Uint8Array(v.getImageTranscodedSizeInBytes(S,D,0,I));if(!v.transcodeImage(N,S,D,T,I,0,-1,-1))throw m(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(N)}let F=p(k);M.push({data:F,width:_,height:L}),R.push(F.buffer)}Q.push({mipmaps:M,width:B,height:g,format:C})}return m(),{faces:Q,buffers:R,width:B,height:g,hasAlpha:x,format:C,dfdFlags:E}}let u=[{if:"astcSupported",basisFormat:[i.UASTC_4x4],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.BC1,s.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC_4x4],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],h=u.sort(function(d,v){return d.priorityETC1S-v.priorityETC1S}),A=u.sort(function(d,v){return d.priorityUASTC-v.priorityUASTC});function c(d,v,m,w){let B,g,y=d===i.ETC1S?h:A;for(let b=0;b<y.length;b++){let r=y[b];if(e[r.if]&&r.basisFormat.includes(d)&&!(w&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(f(v)&&f(m))))return B=r.transcoderFormat[w?1:0],g=r.engineFormat[w?1:0],{transcoderFormat:B,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),B=s.RGBA32,g=o.RGBAFormat,{transcoderFormat:B,engineFormat:g}}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function p(d){if(d.length===1)return d[0];let v=0;for(let B=0;B<d.length;B++){let g=d[B];v+=g.byteLength}let m=new Uint8Array(v),w=0;for(let B=0;B<d.length;B++){let g=d[B];m.set(g,w),w+=g.byteLength}return m}};var Bv=new Set([Io,or,xa]),bl={[Oh]:Io,[Gh]:Io,[Fh]:Io,[Hh]:Io,[Wh]:or,[Ph]:or,[_h]:or,[Lh]:or,[Uh]:xa,[Nh]:xa,[zh]:xa,[Dh]:xa,[Vh]:o0,[qh]:o0},Bl={[Oh]:Dr,[Gh]:Ko,[Fh]:so,[Hh]:so,[Wh]:Dr,[Ph]:Ko,[_h]:so,[Lh]:so,[Uh]:Dr,[Nh]:Ko,[zh]:so,[Dh]:so,[Vh]:so,[qh]:so};async function Iv(e){let{vkFormat:t}=e;if(bl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Qh&&(El||(El=new Promise(async i=>{let a=new bv;await a.init(),i(a)})),n=await El);let o=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),l=Math.max(1,e.pixelHeight>>i),u=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,h=e.levels[i],A;if(e.supercompressionScheme===mv)A=h.levelData;else if(e.supercompressionScheme===Qh)A=n.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let c;Bl[t]===Dr?c=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Bl[t]===Ko?c=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):c=A,o.push({data:c,width:a,height:l,depth:u})}let s;if(Bv.has(bl[t]))s=e.pixelDepth===0?new Po(o[0].data,e.pixelWidth,e.pixelHeight):new Uf(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new r0(o,e.pixelWidth,e.pixelHeight)}return s.mipmaps=o,s.type=Bl[t],s.format=bl[t],s.colorSpace=Kh(e),s.needsUpdate=!0,Promise.resolve(s)}function Kh(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===vv?t.transferFunction===Rh?Ao:Ff:t.colorPrimaries===xv?t.transferFunction===Rh?Hf:Nf:t.colorPrimaries===gv?rr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),rr)}var br=e=>+(e/1048576).toFixed(1),yc="isola-visit";function Yh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Cv(e){let t=new Set,n=0,o={};return e.traverse(s=>{if(!s.isMesh||!s.geometry)return;let i=s.geometry,a=0;for(let u of Object.values(i.attributes)){let h=u.isInterleavedBufferAttribute?u.data:u;t.has(h)||(t.add(h),a+=(u.isInterleavedBufferAttribute?h.stride*h.count:u.count*u.itemSize)*Yh(u))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*Yh(i.index)),n+=a;let l=s.name.replace(/_c\d+(_c\d+)?$/,"")||s.material&&s.material.name||"?";o[l]=(o[l]||0)+a}),{bytes:n,by:o}}function Sv(e,t=[]){let n=new Set,o=0,s=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let l=a.image,u=l.width||0,h=l.height||0;if(!u||!h)return;let A=u*h*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=A,s.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:u,h,mb:br(A)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let u of l){for(let h of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(u[h]);if(u.uniforms)for(let h of Object.values(u.uniforms))i(h&&h.value)}});for(let a of t)i(a);return s.sort((a,l)=>l.mb-a.mb),{bytes:o,list:s}}function jh(e){let{renderer:t,scene:n}=e,o=[],s=!1,i=null;try{let A=localStorage.getItem(yc);(A==="loading"||A==="ready")&&(i="died while "+A),localStorage.setItem(yc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(yc,"left")}catch{}});let a=null,l=-1e9,u=(A=!0)=>{let c=performance.now();(A||!a||c-l>1e4)&&(a={geo:Cv(n),tex:Sv(n,e.extraTextures||[])},l=c);let{geo:f,tex:p}=a,d=(e.targets?e.targets():[]).map(r=>({...r,mb:br(r.w*r.h*r.bpp)})),v=+d.reduce((r,x)=>r+x.mb,0).toFixed(1),m=o.slice().sort((r,x)=>r-x),w=m.length?{median:+m[m.length>>1].toFixed(1),p90:+m[Math.floor(m.length*.9)].toFixed(1),n:m.length}:null,B=performance.memory?br(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},y=r=>g[r]===void 0?null:Math.round(g[r]-g.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:br(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((r,x)=>x[1]-r[1]).slice(0,12).map(([r,x])=>[r,br(x)])),texturesMB:br(p.bytes),textures:p.list.slice(0,12),targetsMB:v,targets:d,totalMB:+(br(f.bytes)+br(p.bytes)+v+(B||0)).toFixed(0),heapMB:B,frame:w,programs:(t.info.programs||[]).length,load:{fetched:y("fetched"),parsed:y("parsed"),meadow:y("meadow"),visited:y("visited"),ready:y("ready"),meadowFetched:y("meadowFetched"),meadowReady:y("meadowReady")},ready:s,lastVisit:i}};window.STATS=()=>u(!0);let h=null;if(e.overlay){h=document.createElement("pre"),h.id="stats",h.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(h);let A=()=>{let c=u(!1),f=c.tier||{};h.textContent=[`${c.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){s=!0;try{localStorage.setItem(yc,"ready")}catch{}},snapshot:u}}function Jh({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let s={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function i(p){let v=p.geometry.attributes.position;p.updateWorldMatrix(!0,!1);let m=new j,w=new dt().setFromObject(p),B={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){m.fromBufferAttribute(v,g).applyMatrix4(p.matrixWorld);let y=Math.min(111,Math.max(0,Math.floor((m.x-B.x0)/B.cw))),r=Math.min(111,Math.max(0,Math.floor((m.z-B.z0)/B.ch)))*112+y;m.y>B.h[r]&&(B.h[r]=m.y)}for(let g=0;g<6;g++){let y=B.h.slice();for(let b=0;b<112;b++)for(let r=0;r<112;r++){let x=b*112+r;if(y[x]>-1e8)continue;let E=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let Q=r+I,R=b+C;if(Q<0||R<0||Q>=112||R>=112)continue;let T=y[R*112+Q];T>E&&(E=T)}E>-1e8&&(B.h[x]=E)}}for(let g=0;g<12544;g++)B.h[g]<-1e8&&(B.h[g]=0);s.grid=B}function a(p,d){let v=s.grid;if(!v)return 0;let m=(p-v.x0)/v.cw-.5,w=(d-v.z0)/v.ch-.5;if(m<-1||w<-1||m>v.N||w>v.N)return 0;let B=Math.min(v.N-2,Math.max(0,Math.floor(m))),g=Math.min(v.N-2,Math.max(0,Math.floor(w))),y=Math.min(1,Math.max(0,m-B)),b=Math.min(1,Math.max(0,w-g)),r=v.h,x=v.N,E=r[g*x+B]*(1-y)+r[g*x+B+1]*y,I=r[(g+1)*x+B]*(1-y)+r[(g+1)*x+B+1]*y;return E*(1-b)+I*b}let l=new j,u=new j;function h(p,d,v){p.updateWorldMatrix(!0,!1),p.geometry.computeBoundingBox();let m=new j;p.matrixWorld.decompose(new j,new jt,m);let w=p.geometry.boundingBox.clone();w.min.x-=d/m.x,w.max.x+=d/m.x,w.min.y-=d/m.y,w.max.y+=d/m.y,w.min.z-=d/m.z,w.max.z+=d/m.z,s.boxes.push({mat:p.matrixWorld.clone(),inv:p.matrixWorld.clone().invert(),bb:w,tag:v})}function A(p,d){p.updateWorldMatrix(!0,!1);let v=p.geometry.attributes.position,m=new j,w=[],B=0,g=0,y=-1e9;for(let T=0;T<v.count;T+=Math.max(1,Math.floor(v.count/2e3)))m.fromBufferAttribute(v,T).applyMatrix4(p.matrixWorld),w.push([m.x,m.z]),B+=m.x,g+=m.z,y=Math.max(y,m.y);B/=w.length,g/=w.length;let b=0,r=0,x=0;for(let[T,M]of w)b+=(T-B)**2,r+=(T-B)*(M-g),x+=(M-g)**2;let E=.5*Math.atan2(2*r,b-x),I=Math.cos(E),C=Math.sin(E),Q=1e9,R=-1e9;for(let[T,M]of w){let S=(T-B)*I+(M-g)*C;Q=Math.min(Q,S),R=Math.max(R,S)}s.lines.push({ax:B+I*Q,az:g+C*Q,bx:B+I*R,bz:g+C*R,r:d,top:y+d})}function c(p,d){let v=p.dot(d);v<0&&p.addScaledVector(d,-v)}function f(p){let d=e.position;for(let w of s.boxes){if(l.copy(d).applyMatrix4(w.inv),!w.bb.containsPoint(l))continue;let B=[l.x-w.bb.min.x,w.bb.max.x-l.x,1/0,w.bb.max.y-l.y,l.z-w.bb.min.z,w.bb.max.z-l.z],g=0;for(let y=1;y<6;y++)B[y]<B[g]&&(g=y);g===0?l.x=w.bb.min.x:g===1?l.x=w.bb.max.x:g===3?l.y=w.bb.max.y:g===4?l.z=w.bb.min.z:l.z=w.bb.max.z,d.copy(l.applyMatrix4(w.mat)),p&&(u.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(w.mat),c(p,u))}for(let w of s.lines){if(d.y>w.top)continue;let B=w.bx-w.ax,g=w.bz-w.az,y=B*B+g*g||1,b=Math.min(1,Math.max(0,((d.x-w.ax)*B+(d.z-w.az)*g)/y)),r=d.x-(w.ax+b*B),x=d.z-(w.az+b*g),E=Math.hypot(r,x);if(E<w.r){let I=w.r/Math.max(E,1e-4);d.x=w.ax+b*B+r*I,d.z=w.az+b*g+x*I,p&&E>1e-4&&c(p,u.set(r/E,0,x/E))}}let v=s.trunk;if(v&&d.y<v.top){let w=d.x-v.x,B=d.z-v.z,g=Math.hypot(w,B);if(g<v.r){let y=v.r/Math.max(g,1e-4);d.x=v.x+w*y,d.z=v.z+B*y,p&&g>1e-4&&c(p,u.set(w/g,0,B/g))}}let m=Math.max(1.2,a(d.x,d.z)+s.eye);d.y<m&&(d.y=m,p&&p.y<0&&(p.y=0))}return{COLLIDE:s,groundY:a,registerBox:h,registerLine:A,buildGroundGrid:i,collideCamera:f}}function Xh({camera:e,controls:t,canvas:n,hud:o,stickEl:s,turnEl:i,collideCamera:a,fov0:l,touchFirst:u,onHeroKey:h,groundY:A=null,locked:c=()=>!1}){let f=o,p=0,d={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function v(){let L=new j;e.getWorldDirection(L),d.pitch=Math.asin(St.clamp(L.y,-1,1)),d.yaw=Math.atan2(-L.x,-L.z),d.roll=0,d.vel.set(0,0,0),d.lookX=d.lookY=0}let m={f:0,r:0},w=!1;function B(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,f.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=L=>{L.pointerId===d.dragId&&(d.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(c()||!d.on||L.button>1)&&(L.pointerType==="touch"&&B(),!d.drag)){d.drag=!0,d.dragId=L.pointerId,d.lastX=L.clientX,d.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(c()||!d.on||!d.drag||L.pointerId!==d.dragId)return;let F=L.pointerType==="touch"?.003:.0016,D=z=>Math.max(-150,Math.min(150,z));d.lookX-=D(L.clientX-d.lastX)*F,d.lookY-=D(L.clientY-d.lastY)*F,d.lastX=L.clientX,d.lastY=L.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",L=>{L.preventDefault(),d.drag&&g({pointerId:d.dragId})});let y=s.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function r(L){let F=L.clientX-b.cx,D=L.clientY-b.cy,z=Math.hypot(F,D),N=Math.min(z/b.R,1),P=z>0?F/z:0,H=z>0?D/z:0,U=N<.12?0:(N-.12)/.88;m.r=P*U,m.f=-H*U,y.style.transform=`translate(${(P*N*b.R).toFixed(1)}px, ${(H*N*b.R).toFixed(1)}px)`}function x(L){L&&L.pointerId!==b.id||(b.id=-1,m.f=m.r=0,s.classList.remove("live"),y.style.transform="")}s.addEventListener("pointerdown",L=>{if(c()||b.id>=0)return;B();let F=s.getBoundingClientRect();b.cx=F.left+F.width/2,b.cy=F.top+F.height/2,b.id=L.pointerId,s.classList.add("live");try{s.setPointerCapture(L.pointerId)}catch{}r(L),L.preventDefault()}),s.addEventListener("pointermove",L=>{L.pointerId===b.id&&r(L)}),s.addEventListener("pointerup",x),s.addEventListener("pointercancel",x),s.addEventListener("lostpointercapture",x),u&&B();function E(L){if(c())return;let D=L>0&&Math.abs(d.lookX)+Math.abs(d.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),z=d.lookX*D,N=d.lookY*D;d.lookX-=z,d.lookY-=N,d.yaw+=z,d.pitch=St.clamp(d.pitch+N,-1.25,1.25);let P=d.yaw,H=d.pitch,U=Math.cos(H),G=d.ground&&d.ground.update(e.position,L),W=!!(G&&G.walk),V=W?T.set(-Math.sin(P),0,-Math.cos(P)):T.set(-Math.sin(P)*U,Math.sin(H),-Math.cos(P)*U),K=M.set(Math.cos(P),0,-Math.sin(P)),O=S.set(0,0,0);Q.w&&O.add(V),Q.s&&O.sub(V),Q.d&&O.add(K),Q.a&&O.sub(K),(m.f||m.r)&&O.addScaledVector(V,m.f).addScaledVector(K,m.r);let X=O.lengthSq()>0,re=A?A(e.position.x,e.position.z):0,ee=re>.15?1-Math.min(1,Math.max(0,(e.position.y-re-6)/14)):0,ce=G?G.speed:18,oe=ce+(Math.min(ce,9)-ce)*ee;if(X){let Z=O.length();O.multiplyScalar(oe*Math.min(Z,1)/Z)}let $=X?4:6;if(X&&(p+=L,p>=.65&&f.classList.add("used")),d.vel.lerp(O,1-Math.exp(-L*$)),!X&&d.vel.lengthSq()<1e-4&&d.vel.set(0,0,0),e.position.addScaledVector(d.vel,L),W)d.ground.constrain(e.position,d.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,d.vel.y<0&&(d.vel.y=0));let Z=e.position.x-14.5,pe=e.position.z,ue=Math.hypot(Z,pe);ue>300&&(e.position.x=14.5+Z*300/ue,e.position.z=pe*300/ue)}d.roll=0,e.rotation.set(H,P,0,"YXZ"),W||a(d.vel),t.target.copy(e.position).addScaledVector(V,60)}let I=new Set(["w","a","s","d"]);function C(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(c()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||C(L.target))return;let F=L.key.toLowerCase();if(F==="h"){d.ground?.guiding||h();return}I.has(F)&&(Q[F]=!0,f.querySelector(`[data-key="${F}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let F=L.key.toLowerCase();I.has(F)&&(Q[F]=!1,f.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let Q={w:!1,a:!1,s:!1,d:!1};function R(){for(let L in Q)Q[L]=!1;f.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),d.drag=!1,document.body.classList.remove("dragging"),d.lookX=d.lookY=0,d.vel.set(0,0,0),x()}addEventListener("blur",R),addEventListener("focusin",L=>{C(L.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let T=new j,M=new j,S=new j;function k(L){if(c()||!(Q.w||Q.a||Q.s||Q.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),M.set(-T.z,0,T.x);let F=Math.max(t.getDistance(),8)*.2*L;S.set(0,0,0),Q.w&&S.addScaledVector(T,F),Q.s&&S.addScaledVector(T,-F),Q.d&&S.addScaledVector(M,F),Q.a&&S.addScaledVector(M,-F),e.position.add(S),t.target.add(S);let D=t.target.x-14.5,z=t.target.z,N=Math.hypot(D,z);if(N>260){let P=260/N,H=new j(D*(P-1),0,z*(P-1));t.target.add(H),e.position.add(H)}}function _(){return Q.w||Q.a||Q.s||Q.d||!!(m.f||m.r)||d.drag||d.vel.lengthSq()>1e-4||Math.abs(d.lookX)+Math.abs(d.lookY)>1e-4}return{FLY:d,MOVE:m,KEYS:Q,syncFromCamera:v,fly:E,walk:k,releaseMovement:R,enableTouch:B,active:_,get touchActive(){return w}}}function $h({renderer:e,q:t,touchFirst:n,dev:o,knobs:s,mirrorTarget:i,onDprChange:a,light:l=!1,hooks:u={}}){let h=n||t.get("tier")==="phone"||l;h&&(s.shadow=2048),o&&t.get("shadow")&&(s.shadow=+t.get("shadow"));let A=S=>Math.min(S,l?1:h?1.5:2),c=A(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,p=f(),d=h?2e6:42e5,v=S=>{let k=innerWidth*innerHeight*S*S;return k>d?S*Math.sqrt(d/k):S},m={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:h?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function B(){e.setDrawingBufferSize(innerWidth,innerHeight,v(p)),a()}function g(S){p=S,B()}let y,b=!1;function r(){clearTimeout(y),b=!1,y=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function x(){return b?(b=!1,B(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=A(devicePixelRatio),p=Math.min(f(),w),r(),E()},{once:!0})}E();function I(S){let k=[];if(S.dpr!==void 0){if(S.dpr>=p)return null;let _=w;w=S.dpr,g(Math.min(p,w)),k.push(()=>{w=_,g(Math.min(f(),w))})}if(S.mirror){let _=i();if(!_)return null;let L=_.width;_.setSize(S.mirror,S.mirror),k.push(()=>_.setSize(L,L))}if(S.shadow){let _=s.shadow;s.shadow=Math.min(s.shadow||4096,S.shadow),k.push(()=>{s.shadow=_})}if(S.mirrorHalf){let _=s.mirrorHalf;s.mirrorHalf=!0,k.push(()=>{s.mirrorHalf=_})}if(S.shadowHold){let _=s.shadowHold;s.shadowHold=!0,k.push(()=>{s.shadowHold=_})}if(S.kuwHalf&&u.kuwHalf){let _=u.kuwHalf(!0);k.push(()=>u.kuwHalf(_))}if(S.samples!==void 0&&u.samples){let _=u.samples(S.samples);k.push(()=>u.samples(_))}if(S.bladeNear!==void 0&&u.bladeNear){let _=u.bladeNear(S.bladeNear);k.push(()=>u.bladeNear(_))}return m.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let _ of k)_();m.applied.splice(m.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let C=2e3,Q=1e4;function R(S){return S.sort((k,_)=>k-_),S[Math.floor(S.length*.1)]}if(m.on&&typeof requestAnimationFrame=="function"){let S=[],k=0,_=performance.now(),L=F=>{let D=F-_;_=F,D>0&&D<200&&(S.push(D),k+=D),k>=C&&S.length>=30&&(m.period=Math.min(m.period,R(S)),S.length=0,k=0),!m.readyAt&&performance.now()-m.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(F=>{_=F,requestAnimationFrame(L)})}function T(S,k,_=20){if(S>=200||(m.dts.push(S),m.span+=S,m.span<C||m.dts.length<30))return;let L=m.dts;m.dts=[],m.span=0,m.period=Math.min(m.period,R(L));let F=Math.max(1.5*m.period,_),D=0;for(let N of L)N>F&&D++;if(m.late=D/L.length,m.late>.2){if(m.calm=0,k-m.lastDown<4e3&&m.lastStepUp<m.lastDown)return;for(;m.step<m.ladder.length;){let N=m.step++,P=I(m.ladder[N]);if(P){m.undo.push({i:N,undo:P}),m.lastDown=k;break}}return}m.calm=m.late<.02?m.calm+C:0;let z=m.undo[m.undo.length-1];m.calm<Q||!z||(m.ups[z.i]||0)>=2||(m.undo.pop(),z.undo(),m.step=z.i,m.ups[z.i]=(m.ups[z.i]||0)+1,m.calm=0,m.lastStepUp=k)}return{memory:h,light:l,TIER:m,get dpr(){return p},fitDpr:v,applyDpr:g,tierApply:I,tierStep:T,wholeLadder:()=>{for(let S of m.ladder)I(S);m.step=m.ladder.length},requestResize:r,resizeForFrame:x,get resizePending(){return b}}}function Zh(e){let n=new Uint8Array(131072),o=30263;function s(c,f){let p=new Float32Array(c*f);for(let d=0;d<p.length;d++)o=Math.imul(o,1664525)+1013904223>>>0,p[d]=o/4294967296-.5;return(d,v)=>{let m=d*c/256,w=v*f/256,B=Math.floor(m),g=Math.floor(w),y=m-B,b=w-g,r=x=>p[x*c+B]*(1-y)+p[x*c+(B+1)%c]*y;return r(g)*(1-b)+r((g+1)%f)*b}}let i=s(256,256),a=s(108,132),l=s(36,95),u=s(21,18),h=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let f=0;f<256;f++){let p=2*(c*256+f),d=l(f,c);n[p]=h(.54*i(f,c)+.67*a(f,c)+.38*d),n[p+1]=h(1.08*u(f,c)+.46*d)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function em({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new sr(2,2,{minFilter:Pt,magFilter:Pt,colorSpace:Ao,samples:t});o.depthTexture=new Ai(2,2),o.depthTexture.type=Sf;let s=new wa,i=new Vf(-1,1,1,-1,0,1),a=new Ft({uniforms:{tPaper:{value:Zh(Je)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uFast:{value:0},uRes:{value:new Fe(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});s.add(new Ce(new So(2,2),a));let l=n,u,h;function A(){let r=l?Pt:Tn,x={type:Ko,minFilter:r,magFilter:r,depthBuffer:!1,generateMipmaps:!1};u?.dispose(),h?.dispose(),u=new sr(2,2,{...x,minFilter:Tn,magFilter:Tn}),h=new sr(2,2,x)}A();let c=new Ft({glslVersion:n0,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:`varying vec2 vUv;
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
      }`}),f=new Ft({glslVersion:n0,uniforms:{tA:{value:null},uStep:{value:new Fe}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),p=new wa,d=new wa;p.add(new Ce(new So(2,2),c)),d.add(new Ce(new So(2,2),f));let v=(()=>{let r=e.getContext();return!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float"))})();v||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function m(){let r=e.getPixelRatio(),x=Math.floor(innerWidth*r),E=Math.floor(innerHeight*r);o.setSize(x,E);let I=l?.5:1;u.setSize(Math.ceil(x*I),Math.ceil(E*I)),h.setSize(u.width,u.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(x,E)}m();function w(r,x,E){a.uniforms.uNear.value=x.near,a.uniforms.uFar.value=x.far,e.setRenderTarget(o),e.render(r,x);let I=v&&!E.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(I){let C=c.uniforms;C.tA.value=o.texture,C.uStep.value.set(1/o.width,0),e.setRenderTarget(u),e.render(p,i),f.uniforms.tA.value=u.texture,f.uniforms.uStep.value.set(0,1/u.height),e.setRenderTarget(h),e.render(d,i),a.uniforms.tBox.value=h.texture}a.uniforms.uFast.value=I?1:0,e.setRenderTarget(null),e.render(s,i)}async function B(r,x){let E=e.getRenderTarget();try{e.setRenderTarget(o);let I=e.compileAsync(r,x),C=v&&Promise.all([p,d].map(R=>e.compileAsync(R,i)));e.setRenderTarget(null);let Q=e.compileAsync(s,i);await Promise.all([I,C,Q])}finally{e.setRenderTarget(E)}}function g(r){o.samples!==r&&(o.samples=r,o.dispose())}function y(r){l!==!!r&&(l=!!r,A(),m())}return{material:a,resize:m,render:w,prepare:B,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:u.width,h:u.height,bpp:16}],setSamples:g,setKuwaharaHalf:y,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function wc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function tm(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),s=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,s);return i<=8?1:1-wc(8,32,i)*(1-wc(.06,.16,(t.y-.02)/i))}function om(e,t,n,o){let s=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!s?.data||!i||t.y>10||t.y<.5)return n;let{width:a,height:l,data:u}=s,h=(t.x-i.x)*a/i.z-1,A=(t.z-i.y)*l/i.w-1;if(!(h>=-.5&&A>=-.5&&h<a-1&&A<l-1))return n;let c=Math.max(0,h),f=Math.max(0,A),p=Math.floor(c),d=Math.floor(f),v=c-p,m=f-d,w=4*(p+d*a)+3,B=w+4*a,g=u[w]+(u[w+4]-u[w])*v,y=u[B]+(u[B+4]-u[B])*v,b=8-(g+(y-g)*m)*(16/255),r=wc(2.9,6.3,b)*(1-wc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var js=class e extends Ce{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new li;let o=this,s=n.color!==void 0?new At(n.color):new At(8355711),i=n.textureWidth||512,a=n.textureHeight||512,l=n.clipBias||0,u=n.shader||e.ReflectorShader,h=n.multisample!==void 0?n.multisample:4,A=new fi,c=new j,f=new j,p=new j,d=new st,v=new j(0,0,-1),m=new pt,w=new j,B=new j,g=new pt,y=new st,b=new st,r=this.camera,x=new sr(i,a,{samples:h,type:Ko}),E=new st;this.projectionInverse=E,n.soft&&(x.texture.generateMipmaps=!0,x.texture.minFilter=ii,x.depthTexture=new Ai(i,a));let I=new Ft({name:u.name!==void 0?u.name:"unspecified",uniforms:qf.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});I.uniforms.tDiffuse.value=x.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(C,Q,R){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),p.setFromMatrixPosition(R.matrixWorld),d.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(d),w.subVectors(f,p),w.dot(c)>0))return;if(w.reflect(c).negate(),w.add(f),d.extractRotation(R.matrixWorld),v.set(0,0,-1),v.applyMatrix4(d),v.add(p),B.subVectors(f,v),B.reflect(c).negate(),B.add(f),r.position.copy(w),o.holdAll){r.updateMatrixWorld(),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b),y.multiply(r.matrixWorldInverse),y.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(d),r.up.reflect(c),r.lookAt(B),r.far=R.far,r.updateMatrixWorld(),r.projectionMatrix.copy(R.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let L=r.projectionMatrix.elements,F=o.margin;L[0]/=F,L[5]/=F,L[8]/=F,L[9]/=F}{let L=r.projectionMatrix.elements,F=L[14]/(L[10]-1),D=6e4;L[10]=-(D+F)/(D-F),L[14]=-2*D*F/(D-F)}b.copy(r.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(r.projectionMatrix),y.multiply(r.matrixWorldInverse),y.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(c,f),A.applyMatrix4(r.matrixWorldInverse),m.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let T=r.projectionMatrix;if(g.x=(Math.sign(m.x)+T.elements[8])/T.elements[0],g.y=(Math.sign(m.y)+T.elements[9])/T.elements[5],g.z=-1,g.w=(1+T.elements[10])/T.elements[14],m.multiplyScalar(2/m.dot(g)),T.elements[2]=m.x,T.elements[6]=m.y,T.elements[10]=m.z+1-l,T.elements[14]=m.w,o.holdTexture)return;E.copy(T).invert(),o.visible=!1;let M=C.getRenderTarget(),S=C.xr.enabled,k=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(x),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(Q,r),C.xr.enabled=S,C.shadowMap.autoUpdate=k,C.setRenderTarget(M);let _=R.viewport;_!==void 0&&C.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),o.material.dispose()}}};js.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function nm(e){let t=null,n=!1,o=!1,s=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=s=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(s=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),s},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),i=l+(s?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function rm(e,t,n,o,s=!1){return e&&n>=0&&n<(t?330:s?125:o?63:32)}function am({renderer:e,camera:t,scene:n,memoryTier:o,time:s,shadow:i,boatWaterline:a,sun:l,dev:u=[],ground:h=null,mirror:{MIRROR:A,MIRROR_KEEP:c,LOD:f,knobs:p,applyBladeLod:d,skip:v=[],leaf:m=null,holdFrame:w=null,lods:B=null}}){let g=new js(new di(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let k=e.getContext();!k.getExtension("EXT_color_buffer_float")&&!k.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=so)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let y=g.material;y.uniforms.uTime=s,Object.assign(y.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),y.uniforms.uBoatPointCount={value:0},y.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},y.uniforms.uBoatCenter={value:new Fe},a.then(k=>{Mv(k).forEach((_,L)=>y.uniforms.uBoatPlanes.value[L].set(..._)),y.uniforms.uBoatCenter.value.set(...k.center),y.uniforms.uBoatPointCount.value=k.polygon.length}).catch(k=>console.error(k));let b=g.getRenderTarget(),r=nm(e.getContext()),x=-1/0;Object.assign(y.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new Fe(1,1)},uMirrorSize:{value:new Fe(b.width,b.height)},uSoft:{value:new Fe(.008,1)}}),y.uniforms.uSun=l;let E=Array.from({length:6},()=>new pt(0,0,0,0));y.uniforms.uRip={value:E},y.uniforms.uGlitter={value:new pt(.1,.35,.1,.6)},Object.assign(y.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),y.uniforms.uCamF={value:new Fe(0,-1)},y.uniforms.uVfov={value:St.degToRad(t.fov)},y.uniforms.uCamPitch={value:0},h&&Object.assign(y.uniforms,h.uniforms,{uBedTile:mn.bed}),o&&(y.defines=Object.assign(y.defines||{},{CHEAP_WATER:""}));for(let k of u)y.defines=Object.assign(y.defines||{},{["WDEV_"+k.toUpperCase()]:""});g.updateMatrixWorld(!0),y.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},y.polygonOffset=!1,h&&(y.blending=bf,y.blendSrcAlpha=Bf,y.blendDstAlpha=If),y.vertexShader=`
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
      radius+=vec2(1.52/${(2*To.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,y.fragmentShader=`
    ${Do}
    ${h?`#define WATER_GROUND
`+Yr+lA:""}
    ${a1}
    ${b0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ds}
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
          const float BOX = ${(2*To.half).toFixed(1)};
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
    }`;{let k=g.onBeforeRender,_=new Co,L=new st,F=[];g.drawMirror=function(...z){if(p.noMirror)return;let N=p.mirrorHoldMode!=="texture";g.holdAll=C&&N,g.holdDirection=p.mirrorHoldMode==="direction",g.holdTexture=C&&!N;let P=()=>{k.apply(this,z);let G=g.camera.projectionMatrix.elements;y.uniforms.uMirrorRad.value.set(G[0]/2,G[5]/2),y.uniforms.uMirrorSize.value.set(b.width,b.height)};if(C){(!g.holdAll||g.holdDirection)&&P();return}Q.copy(t.matrixWorld),R.copy(t.projectionMatrix),x=performance.now(),B&&B.mirror(),A.value=1;let H=c.value;p.mirrorKeep===void 0&&(c.value=om(h,t.position,H,o));let U=p.mirrorKeep===void 0?tm(h,t.position):0;d(t,c.value,f.value>=.5,p.lodRangeOff,!0,U),m&&m.mirror();for(let G of v)F.push(G.visible),G.visible=!1;try{P()}finally{A.value=0,c.value=H;for(let G=v.length-1;G>=0;G--)v[G].visible=F.pop();m&&m.main(),B&&B.main(),d(t,1,f.value>=.5,p.lodRangeOff)}};let D=n.onAfterShadows;n.onAfterShadows=function(z,N,P){D&&D.apply(this,arguments),!(P!==t||!g.visible)&&(L.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_.setFromProjectionMatrix(L),(!g.frustumCulled||_.intersectsObject(g))&&g.drawMirror(z,N,P))},g.onBeforeRender=function(z,N,P){P===t&&r.begin(performance.now())},g.onAfterRender=function(z,N,P){P===t&&r.end()}}g.renderOrder=1,n.add(g);let I=new j,C=!1,Q=new st,R=new st,T=()=>p.mirrorHold!==void 0&&p.mirrorHold!==null?!!p.mirrorHold:(p.mirrorHalf!==void 0?p.mirrorHalf:o)&&!p.mirrorEveryFrame&&!!(w?w():(M++&1)===1),M=0;function S(k,_,L=!1,F=null){let D=F?Math.hypot(k.position.x-F.x,k.position.z-F.z):1/0,z=L?0:St.smoothstep(D,3.2,6.4);_.value=g.position.y=.02+z*(E1(y.uniforms.uTime.value)-.02),g.updateMatrixWorld(),y.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),k.updateWorldMatrix(!0,!1);let N=Q.equals(k.matrixWorld)&&R.equals(k.projectionMatrix),P=r.update(N),H=performance.now()-x;p.mirrorHold!=null||p.mirrorEveryFrame||p.mirrorHalf===!1?C=T()&&(p.mirrorHold!=null||N):C=rm(N,P,H,o,T()),!(C&&p.mirrorHoldMode!=="texture")&&(k.getWorldDirection(I),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),g.material.uniforms.uVfov.value=St.degToRad(k.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),g.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:g,updateCamera:S,ripples:E}}function Mv({polygon:e,center:t}){return e.map(([n,o],s)=>{let[i,a]=e[(s+1)%e.length],l=Math.hypot(i-n,a-o);if(!l)return[0,0,1];let u=(a-o)/l,h=(n-i)/l;return[u,h,u*(n-t[0])+h*(o-t[1])]})}var sm=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),Cl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},qo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in Cl);function Sl(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in Cl){let l=Cl[t],u=o.rows,h=o.ids,A=(c,f)=>u[h.getX(c)*20+l+f];return{count:h.count,getX:c=>A(c,0),getY:c=>A(c,1),getZ:c=>A(c,2)}}let s=e.attributes[t+"q"],i=e.userData.quantGpu&&e.userData.quantGpu[t];if(!s||!i)return null;let a=(l,u)=>i.c[u]+i.h[u]*s.getComponent(l,u);return{count:s.count,getX:l=>a(l,0),getY:l=>a(l,1),getZ:l=>a(l,2)}}var Ec=new Map;async function im(e,t,n){let o=e.userData.treeTable,s=e.attributes._tree_id;if(!o||!s)return;let i=Ec.get(o);if(!i){let a=t.getObjectByName(o),l=a&&(a.geometry||a.children[0]?.geometry);if(!l){console.warn("tree table missing: "+o);return}let u=m=>{let w=m==="_BROOT"?"position":m.toLowerCase(),B=l.attributes[w]||l.attributes[w+"q"],g=l.userData.quant&&l.userData.quant[m==="_BROOT"?"POSITION":m]||l.userData.quantGpu&&l.userData.quantGpu[w],y=B.isInterleavedBufferAttribute?B.data.array:B.array,b=y instanceof Int16Array;return{count:B.count,n:B.itemSize,get:(r,x)=>b?g.c[x]+g.h[x]*B.getComponent(r,x):B.getComponent(r,x)}},h=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(u),A=h[0].count,c=new Float32Array(A*20);for(let m=0;m<A;m++){n&&!(m%2048)&&await n();let w=m*20;for(let B of h)for(let g=0;g<B.n;g++)c[w++]=B.get(m,g)}let f=1024,p=Math.ceil(A*5/f),d=new Float32Array(f*p*4);d.set(c.subarray(0,Math.min(c.length,f*p*4)));let v=new Po(d,f,p,Io,Dr);v.magFilter=v.minFilter=Tn,v.needsUpdate=!0,i={rows:c,tex:v,n:A,uniforms:{uTreeTab:{value:v},uTreeTabW:{value:f}}},Ec.set(o,i),a.visible=!1,a.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${f}x${p} float texels`)}e.userData.treeRows={rows:i.rows,ids:s}}function cm(e,t){let n=e.userData.treeRows&&Ec.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let s=0;s<n.n;s++)n.rows[s*20+19]=t[s],s*20+19<o.length&&(o[s*20+19]=t[s]);return n.tex.needsUpdate=!0,!0}var ta=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Ml(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...Ec.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[s,i]of Object.entries(o)){let a=t[s];a&&(n["u"+i+"C"]={value:a.c.length===1?a.c[0]:new j(...a.c)},n["u"+i+"H"]={value:a.h.length===1?a.h[0]:new j(...a.h)})}return{__define:"TREE_Q",...n}}var bc=.008333333333333333,Ql=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function lm(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Am(){return{remainder:0,trunk:lm(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>lm(.53+.3*Ql(t),.3+.12*Ql(t+9),.95+.35*Ql(t+3),2.2))}}function fm(e,t,n,o){let s=Math.hypot(...t),i=e.drag*s/(1+s*s/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function um(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=bc;)fm(e.trunk,n,null,bc),e.branches.forEach((s,i)=>fm(s,o[i],e.trunk.a,bc)),e.remainder-=bc}var Js={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var dm=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,hm=`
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
`;function mm({wind:e,collide:t,treeDrop:n,names:o,build:s}){let i=null,a={base:3,height:17,cx:24,cz:3,tmp:new Fe,bbox:null,dynamics:Am(),uTrunk:{value:new Fe},uBranch:{value:Array.from({length:6},()=>new Fe)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Fe},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let B=e();B.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let y=Array.from({length:6},(b,r)=>{let x=r*2.39996323;return B.at(this.cx+Math.cos(x)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(x)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});um(this.dynamics,w,g,y),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((b,r)=>b.fromArray(this.dynamics.branches[r].d))}},l={centers:{value:Js.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:Js.radii.map(w=>new j(...w))},right:{value:new j(...Js.right)},depth:{value:new j(...Js.depth)}},u=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function h(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let B=performance.now(),g=w.image.width,y=w.image.height,b=document.createElement("canvas");b.width=g,b.height=y;let r=b.getContext("2d",{willReadFrequently:!0});r.drawImage(w.image,0,0);let x=r.getImageData(0,0,g,y),E=x.data,I=g*y,C=new Float32Array(I),Q=0,R=0,T=0,M=0;for(let F=0;F<I;F++){let D=E[F*4],z=E[F*4+1],N=E[F*4+2],P=(Math.max(D,z,N)-Math.min(D,z,N))/255,H=Math.min(Math.max((P-.05)/.07,0),1),U=H*H*(3-2*H);C[F]=U,U>.95&&(Q+=D,R+=z,T+=N,M++)}let S=Q/Math.max(M,1),k=R/Math.max(M,1),_=T/Math.max(M,1),L=228;for(let F=0;F<I;F++){let D=C[F],z=F*4;if(D<.5)E[z]=S,E[z+1]=k,E[z+2]=_;else if(D<1)for(let N=0;N<3;N++)E[z+N]=Math.min(255,Math.max(0,(E[z+N]-(1-D)*L)/D));E[z+3]=Math.round(D*255)}r.putImageData(x,0,0),w.image=b,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${I}, backdrop -> (${S|0},${k|0},${_|0}), ${(performance.now()-B).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new pt(0,0,1,1)}};{let w=Xr;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),i=new Promise((B,g)=>new Dn().load("./tree-crown-mask.png?v="+s,y=>{y.minFilter=Pt,y.magFilter=Pt,y.generateMipmaps=!1,y.wrapS=kn,y.wrapT=kn,y.colorSpace=rr,B(y)},void 0,g)).catch(B=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",B);let g=document.createElement("canvas");g.width=g.height=1;let y=g.getContext("2d");y.fillStyle="rgb(255,128,0)",y.fillRect(0,0,1,1);let b=new ui(g);return b.colorSpace=rr,b})}let c=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
  `,f=`varying float vGirth; varying vec3 vSnag;
`,p=`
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
    }`;async function m(w,B,g,y=null,b=null){let r=null,x=null;if(w.traverse(te=>{if(!te.isMesh)return;let ye=te.material?.name||"";ye.includes(o.bark)&&qo(te.geometry,"_sroot")?r=te:ye.includes(o.leaf)&&qo(te.geometry,"_leaf_pivot")&&(x=te)}),!r||!x||!A.mask.value||!g)return null;let E=ta(r.geometry),I=ta(x.geometry);if(!E||!I)return null;let C=performance.now(),Q=A.mask.value.image,R=Q.width,T=Q.height,M=document.createElement("canvas");M.width=R,M.height=T;let S=M.getContext("2d",{willReadFrequently:!0});S.drawImage(Q,0,0);let k=S.getImageData(0,0,R,T).data,_=A.box.value,L=a.uCentre.value,F=te=>Math.min(Math.max(te,0),1),D=(te,ye)=>{let Ae=F((te-_.x)*_.z),ke=F((ye-_.y)*_.w),q=Math.min(R-1,Math.floor(Ae*R)),fe=Math.min(T-1,Math.floor((1-ke)*T));return k[(fe*R+q)*4]/255},z=(te,ye)=>{let Ae=F((te-_.x)*_.z)*R-.5,ke=(1-F((ye-_.y)*_.w))*T-.5,q=Math.floor(Ae),fe=Math.floor(ke),be=Ae-q,De=ke-fe,Qe=(de,Be)=>k[(Math.min(T-1,Math.max(0,Be))*R+Math.min(R-1,Math.max(0,de)))*4]/255;return(Qe(q,fe)*(1-be)+Qe(q+1,fe)*be)*(1-De)+(Qe(q,fe+1)*(1-be)+Qe(q+1,fe+1)*be)*De},N=(te,ye,Ae)=>{let ke=F((Ae-te)/(ye-te));return ke*ke*(3-2*ke)},P=te=>te+(te-L.x)*.18,H=(te,ye)=>{let Ae=ye-L.y,ke=1-N(-2,.5,te-L.x);return ye+(Ae*.18+Ae*.35*ke)},U=.25,G=2,W=_.x-1,V=_.y-1,K=L.y-8,O=Math.ceil(18/U),X=Math.ceil(20/U),re=Math.ceil(16/U),ee=new Uint8Array(O*X*re),ce=new Uint8Array(ee.length),oe=x.geometry.attributes._tree_id,$=new Uint32Array(g.n1);for(let te=0;te<oe.count;te+=3)$[oe.getX(te)]++;let Z=new Uint32Array(g.nu),pe=0;for(let te=0;te<$.length;te++){if(b&&!(te%2048)&&await b(),!$[te]||y&&y(te))continue;let ye=te*20,Ae=I[ye+18];if(Ae>B)continue;let ke=I[ye+12],q=I[ye+13],fe=P(ke);if(Ae>B*N(.1,.35,D(fe,q)))continue;let be=g.unitOf1[te],De=H(ke,I[ye+14]);be===65535?pe+=$[te]:Z[be]+=$[te];let Qe=Math.floor((fe-W)/U),de=Math.floor((q-V)/U),Be=Math.floor((De-K)/U);if(Qe>=0&&de>=0&&Be>=0&&Qe<O&&de<X&&Be<re){let Re=(Be*X+de)*O+Qe;if(ce[Re])continue;ce[Re]=1}for(let Re=-G;Re<=G;Re++)for(let je=-G;je<=G;je++)for(let Pe=-G;Pe<=G;Pe++){if(Re*Re+je*je+Pe*Pe>G*G+1)continue;let Ze=Qe+Re,et=de+je,ct=Be+Pe;Ze<0||et<0||ct<0||Ze>=O||et>=X||ct>=re||(ee[(ct*X+et)*O+Ze]|=Re*Re+je*je+Pe*Pe<2?3:1)}}let ue=r.geometry.attributes.position,le=r.geometry.attributes._tree_id,me=ue.count,he=new Float32Array(g.nu*3),ze=new Int16Array(g.nu).fill(-1);for(let te=0;te<me;te++){let ye=le.getX(te),Ae=g.unitOf0[ye];Ae===65535||g.girth[ye]<=ze[Ae]||(ze[Ae]=g.girth[ye],he[Ae*3]=ue.getX(te),he[Ae*3+1]=ue.getY(te),he[Ae*3+2]=ue.getZ(te))}let Le=(te,ye,Ae,ke,q)=>{let fe=Math.abs(E[te+6])>1;return Math.hypot(Ae-(fe?E[te+6]:he[ye*3]),ke-(fe?E[te+7]:he[ye*3+1]),q-(fe?E[te+8]:he[ye*3+2]))},Te=new Float32Array(me),ie=new Float32Array(g.nu),ge=new Uint32Array(g.nu),ae=new Uint32Array(g.nu),ne=new Uint8Array(g.nu),Ie=new Uint8Array(g.nu),Me=_.y+4.5;for(let te=0;te<me;te++){b&&te%8192===0&&await b();let ye=le.getX(te),Ae=g.unitOf0[ye];if(Ae===65535)continue;let ke=ye*20,q=E[ke+11]>=.5;ge[Ae]++,Ie[Ae]||(Ie[Ae]=1,q&&E[ke+7]>Me&&z(E[ke+6],E[ke+7])<.4&&(ne[Ae]=1));let fe=ue.getX(te),be=ue.getY(te),De=ue.getZ(te);if(be<Me)continue;let Qe=P(fe),de=H(fe,De),Be=Math.floor((Qe-W)/U),Re=Math.floor((be-V)/U),je=Math.floor((de-K)/U),Pe=Be>=0&&Re>=0&&je>=0&&Be<O&&Re<X&&je<re,Ze=Pe?ee[(je*X+Re)*O+Be]:0,et=!Ze,ct=Te[te]=Le(ke,Ae,fe,be,De);if(Ze>1&&ct>ie[Ae]&&(ie[Ae]=ct),D(Qe,be)<.45){ae[Ae]++;continue}q&&et&&ae[Ae]++}let Se=new Float32Array(g.nu),Ne=new Uint32Array(g.nu).fill(4294967295);for(let te=0;te<g.n0;te++)g.unitOf0[te]!==65535&&(Ne[g.unitOf0[te]]=te*20);for(let te=0;te<g.nu;te++){let ye=Ne[te],Ae=g.parent[te]===65535?4294967295:Ne[g.parent[te]];ye!==4294967295&&Ae!==4294967295&&(Se[te]=Le(Ae,g.parent[te],E[ye+6],E[ye+7],E[ye+8]))}return{total:ge,out:ae,rootOut:ne,far:Te,leafy:ie,on:Se,drawn:Z,drawnNone:pe,ms:Math.round(performance.now()-C)}}return{Tree:a,TREE_VOLUME:l,CROWN:A,LEAF_CUTOUT:u,LEAF_SHAPE_DECL:c,BARK_DECL:f,BARK_SHAPE:d,LEAF_SHAPE:v,bleedLeafAtlas:h,judgeTwigs:m,BARK_GIRTH:p,ready:()=>i.then(w=>{A.mask.value=w})}}var Lo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Bc=["all","cross","off"],pm="cross",Rv=1314017364,kv=288;function gm(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Rv)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),s=t.getUint32(16,!0),i=[0,1,2].map(p=>t.getFloat32(20+4*p,!0)),a=[0,1].map(p=>Array.from({length:8},(d,v)=>{let m=32+p*128+v*16;return[t.getUint32(m,!0),t.getFloat32(m+4,!0),t.getFloat32(m+8,!0),t.getFloat32(m+12,!0)]})),l=kv,u=p=>{let d=new Uint16Array(e,l,p);return l+=2*p,d},h=u(n),A=u(o),c=u(s),f=new Uint8Array(e,l,s);return l+=s,{n0:n,n1:o,nu:s,flat:i,samples:a,unitOf0:h,unitOf1:A,parent:c,flags:f,girth:new Uint8Array(e,l,n)}}function vm(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,s)=>e.samples[s].every(([i,a,l,u])=>Math.abs(o[i*20+6]-a)<.002&&Math.abs(o[i*20+7]-l)<.002&&Math.abs(o[i*20+8]-u)<.002))}function Tv(e,t,n,o=.5,s=5){let i=t==="all"?Lo.ALL:t==="cross"?Lo.CROSS:0,a=new Uint8Array(e.nu),l=h=>!!n&&(n.rootOut[h]||n.total[h]>0&&n.out[h]>o*n.total[h])&&(!n.drawn||n.drawn[h]<=s);for(let h=0;h<e.nu;h++)e.flags[h]&Lo.SECONDARY||(a[h]=e.flags[h]&i||l(h)?1:0);let u=new Uint8Array(e.nu);for(let h=0;h<e.nu;h++)!(e.flags[h]&Lo.SECONDARY)&&!a[h]&&e.parent[h]!==Lo.NONE&&(u[e.parent[h]]=1);for(let h=0;h<e.nu;h++)e.flags[h]&Lo.SECONDARY&&(a[h]=l(h)&&!u[h]?1:0);return a}function Dv(e,t,n,o=.3,s=25){if(!t?.far)return n;for(let i=0;i<e.nu;i++){let a=e.parent[i];!n[i]&&a!==Lo.NONE&&t.drawn[i]<=s&&t.on[i]>t.leafy[a]+o&&(n[i]=1)}return n}function zv(e,t,n,o){if(!t?.far)return null;let{far:s,on:i}=t,a=Float32Array.from(t.leafy),l=new Uint8Array(s.length);for(let u=0;u<e.nu;u++){let h=e.parent[u];!n[u]&&h!==Lo.NONE&&t.leafy[u]>0&&i[u]>a[h]&&(a[h]=i[u])}for(let u=0;u<l.length;u++){let h=e.unitOf0[o[u]];h!==Lo.NONE&&s[u]>a[h]+.05&&(l[u]=1)}return l}function Rl(e,t,n,o,s=null){let i=e,a=new i.constructor(i.length),l=0,u=A=>{let c=n[t[A]];return c!==Lo.NONE&&o[c]===1},h=A=>s!==null&&s[i[A]]+s[i[A+1]]+s[i[A+2]]>0;for(let A=0;A<i.length;A+=3)!u(i[A])&&!u(i[A+1])&&!u(i[A+2])&&!h(A)&&(a[l++]=i[A],a[l++]=i[A+1],a[l++]=i[A+2]);return a.slice(0,l)}function xm({data:e,bark:t,leaf:n,leafLod:o,leafRows:s,judge:i=()=>null,keepFull:a=!1}){let l=y=>{if(!y.isInterleavedBufferAttribute)return y.array;let b=new y.data.array.constructor(y.count);for(let r=0;r<y.count;r++)b[r]=y.getX(r);return b},u=l(t.geometry.attributes._tree_id),h=n?l(n.geometry.attributes._tree_id):null,A=t.userData.lod,c=t.geometry.index.constructor,f={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},p={bark:f.near.length/3,barkFar:f.far?f.far.length/3:0,leaf:f.leaf?f.leaf.length/3:0},d=null,v={},m=new Map,w=y=>m.has(y)?m.get(y):m.set(y,i(y)).get(y),B=y=>s[h[y]*20+18];if(a)for(let y of Bc)w(y);function g(y){if(y===d||!f)return v;let b=performance.now();d=y;let r=w(y),x=Dv(e,r,Tv(e,y,r)),E=y==="all"?Lo.ALL:y==="cross"?Lo.CROSS:0,I=zv(e,r,x,u),C=new c(Rl(f.near,u,e.unitOf0,x,I),1),Q=t.userData.lod;Q?(Q.near=C,f.far&&(Q.far=new c(Rl(f.far,u,e.unitOf0,x,I),1)),t.geometry.setIndex(Q.on==="far"&&Q.far?Q.far:Q.near)):t.geometry.setIndex(C);let R=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Rl(f.leaf,h,e.unitOf1,x),1)),R=n.geometry.index.count/3,o&&o.attach(n,B,!0));let T=m.get("off")||r,M=T?T.drawnNone:0,S=M;if(T)for(let D=0;D<e.nu;D++)M+=T.drawn[D],x[D]||(S+=T.drawn[D]);let k=0,_=0,L=0,F=0;for(let D=0;D<e.nu;D++){if(e.flags[D]&Lo.SECONDARY){F+=x[D];continue}k++,_+=x[D],x[D]&&!(e.flags[D]&E)&&L++}return Object.assign(v,{mode:y,shoots:k,shootsDropped:_,judged:L,secondariesDropped:F,bark:[p.bark,C.count/3],barkFar:Q&&f.far?[p.barkFar,Q.far.count/3]:null,leaf:n?[p.leaf,R]:null,leavesDrawn:T?+(S/Math.max(M,1)).toFixed(3):null,ms:Math.round(performance.now()-b),judgeMs:r?r.ms:0}),a||(f=null),v}return{apply:g,get mode(){return d},out:v,stats:y=>m.get(y)||null}}var Ic=8;function ym({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let s=Array.from({length:Ic},()=>new pt(0,0,-1e4,0)),i={uPart:{value:s},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new pt(1,1,-1,-1)}},a=-1e9,l=NaN,u=NaN,h=()=>{for(let c of s)c.set(0,0,-1e4,0);a=-1e9};function A(c,f){if(i.uPartNow.value=f,Math.hypot(c.x-l,c.z-u)>2.5&&h(),l=c.x,u=c.z,c.y-e(c.x,c.z)>2.6)s[0].w=0;else{if(f-a>t&&s[0].w>0&&Math.hypot(c.x-s[1].x,c.z-s[1].y)>.05){for(let d=Ic-1;d>1;d--)s[d].copy(s[d-1]);s[1].set(c.x,c.z,f,1),a=f}s[0].set(c.x,c.z,f,1)}let p=i.uPartBox.value;p.set(1e9,1e9,-1e9,-1e9);for(let d of s)d.w>0&&f-d.z<o&&(p.x=Math.min(p.x,d.x-n),p.y=Math.min(p.y,d.y-n),p.z=Math.max(p.z,d.x+n),p.w=Math.max(p.w,d.y+n))}return{uniforms:i,update:A,clear:h,on:i.uPartOn}}var wm=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Ic}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Ic-1}; i++) {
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
`;function Em({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:s,knobs:i}){let a=new qt,l={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new rA("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let p=f.shadow.camera;p.left=-To.half,p.right=To.half,p.top=To.half,p.bottom=-To.half,p.near=To.near,p.far=To.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let d=new ya;d.position.set(8,2,0),a.add(d),f.target=d,a.add(f),a.add(new nA("#f4f2e8","#aeb492",.45)),l.light=f,u(.5)}function u(f){l.t=f;let p=(f-.5)*Math.PI*.85,d=l.base.clone().applyAxisAngle(new j(0,1,0),p);t.value.copy(d).negate(),l.light.position.copy(d.multiplyScalar(-420)).add(l.light.target.position)}function h(f){n.value=f?1:0,o.value=f?1:0,f?e.add(a):e.remove(a)}function A(){if(!l.light)return;let f=i.shadow||4096;if(f!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(f,f),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let p=4096/f;l.light.shadow.bias=-8e-5*p,l.light.shadow.normalBias=.055*p}}function c(){l.light&&(l.light.shadow.map&&(s.map.value=l.light.shadow.map.texture,s.matrix.value.copy(l.light.shadow.matrix),s.size.value.copy(l.light.shadow.mapSize)),s.on.value=a.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:a,placeSun:u,setLiveLight:h,updateShadowMapSize:A,updateShadowUniforms:c}}var Cc=e=>e.userData.castIndex||e.geometry.index;function bm({renderer:e,light:t,knobs:n}){let o=e.shadowMap,s=o.render,i=e.getContext(),a=new qt,l=new WeakSet,u=new WeakMap,h=[],A=[],c=[],f=[],p=[],d=[],v=null,m=!0,w=[],B=new io,g=new j,y=new st,b=new j,r=!0,x=null,E=2,I=.1,C=3;function Q(U,G,W,V,K=!1){let O=U.geometry;if(!O||U.isInstancedMesh||U.isBatchedMesh||U.isSkinnedMesh||U.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!G.camera.isOrthographicCamera))return null;B.copy(O.boundingSphere).applyMatrix4(U.matrixWorld);let X=G.camera,re=W*X.zoom/(X.right-X.left),ee=V*X.zoom/(X.top-X.bottom),ce=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=ce||K&&!U.customDepthMaterial?.52:E+I*B.radius,$,Z;if((ce||K)&&O.boundingBox&&!O.boundingBox.isEmpty()){y.multiplyMatrices(G.matrix,U.matrixWorld);let he=y.elements;O.boundingBox.getCenter(g).applyMatrix4(y),O.boundingBox.getSize(b).multiplyScalar(.5),$=(Math.abs(he[0])*b.x+Math.abs(he[4])*b.y+Math.abs(he[8])*b.z)*W+oe*re,Z=(Math.abs(he[1])*b.x+Math.abs(he[5])*b.y+Math.abs(he[9])*b.z)*V+oe*ee}else g.copy(B.center).applyMatrix4(G.matrix),$=(B.radius+oe)*re,Z=(B.radius+oe)*ee;let pe=Math.max(0,Math.floor(g.x*W-$)-C),ue=Math.min(W,Math.ceil(g.x*W+$)+C),le=Math.max(0,Math.floor(g.y*V-Z)-C),me=Math.min(V,Math.ceil(g.y*V+Z)+C);return isFinite(pe+le+ue+me)?ue>pe&&me>le?[pe,le,ue,me]:[0,0,0,0]:null}let R=U=>(U[2]-U[0])*(U[3]-U[1]);function T(U,G){U[0]=Math.min(U[0],G[0]),U[1]=Math.min(U[1],G[1]),U[2]=Math.max(U[2],G[2]),U[3]=Math.max(U[3],G[3])}function M(U,G){if(!w.length)return 0;if(w.length===1)return R(w[0])/(U*G);let W=w[0].slice(),V=0;for(let K of w)T(W,K),V+=R(K);return w.length>1&&R(W)<=V&&(w.length=1,w[0]=W,V=R(W)),V/(U*G)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},k=()=>{},_=U=>!!(U.userData.shadowDynamic||U.customDepthMaterial&&!U.userData.shadowStatic||U.isSkinnedMesh||U.morphTargetInfluences||l.has(U));function L(U){h.length=A.length=f.length=p.length=0;let G=t.shadow;p.push(G.mapSize.x,G.mapSize.y);for(let W of G.matrix.elements)p.push(W);U.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let V=u.get(W);if(V&&!l.has(W)&&!W.matrixWorld.equals(V.matrix)&&l.add(W),_(W)){f.push(W);return}h.push(W);let K=W.geometry,O=Array.isArray(W.material)?W.material:[W.material];V&&V.index!==Cc(W)&&A.push(W),p.push(W,K,K.drawRange.start,K.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let X of O)p.push(X,X.visible,X.side,X.shadowSide,X.alphaTest,X.map,X.alphaMap)}),S.staticCasters=h.length,S.dynamicCasters=f.length}let F=U=>U.isMesh&&!U.isInstancedMesh&&!U.isBatchedMesh&&!Array.isArray(U.material)&&!U.material.displacementMap&&(!U.customDepthMaterial||U.customDepthMaterial.userData.warped);function D(U,G,W){let V=null;for(let K of A){let O=K.userData.lod,X=u.get(K).index,re=Cc(K);if(!F(K)||!O||!O.far||!(X===O.far&&re===O.near||X===O.near&&re===O.far))return null;let ee=Q(K,U,G,W,!0);if(!ee||!R(ee))return null;V?T(V,ee):V=ee}return V&&R(V)<.5*G*W?V:null}let z=()=>{if(p.length!==d.length)return!0;for(let U=0;U<p.length;U++)if(p[U]!==d[U])return!0;return!1},N=(U,G)=>{let W=new sr(U,G,{minFilter:Tn,magFilter:Tn});return W.texture.name="sun.shadowCache",W},P=(U,G)=>{let W=e.info.render,V=W.triangles,K=W.calls;U(),G.tris=W.triangles-V,G.calls=W.calls-K};return o.render=function(U,G,W){let V=n.shadowCache===!1||this.type===yf;if(V&&v&&(v.dispose(),v=null,d.length=0),V||!this.enabled||!this.autoUpdate&&!this.needsUpdate||U.length!==1||U[0]!==t)return s.call(this,U,G,W);let K=t.shadow,O=K.mapSize.x,X=K.mapSize.y,re=e.getRenderTarget(),ee=e.getActiveCubeFace(),ce=e.getActiveMipmapLevel();if(K.map||(K.map=N(O,X),K.map.texture.name=t.name+".shadowMap",K.camera.updateProjectionMatrix()),K.updateMatrices(t),(!v||v.width!==O||v.height!==X)&&(v&&v.dispose(),v=N(O,X),m=!0,S.reason="size"),L(G),z()&&(m=!0,S.reason=S.reason||"casters"),m||A.length){let le=m||n.shadowPartial===!1?null:D(K,O,X);if(le){let[he,ze,Le,Te]=le;v.scissor.set(he,ze,Le-he,Te-ze),v.scissorTest=!0;for(let ie of h){let ge=F(ie)&&Q(ie,K,O,X,!0);ge&&(ge[0]>=Le||ge[1]>=Te||ge[2]<=he||ge[3]<=ze)&&c.push(ie)}}let me=K.map;K.map=v;for(let he of f)he.castShadow=!1;for(let he of c)he.castShadow=!1;try{this.needsUpdate=!0,P(()=>s.call(this,U,G,W),S.build)}finally{for(let he of f)he.castShadow=!0;for(let he of c)he.castShadow=!0;c.length=0,K.map=me,v.scissorTest=!1}for(let he of h){let ze=u.get(he);ze?(ze.matrix.copy(he.matrixWorld),ze.index=Cc(he)):u.set(he,{matrix:he.matrixWorld.clone(),index:Cc(he)})}d.length=0;for(let he of p)d.push(he);m=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",le?w.push(le):r=!0}let oe=r||n.shadowPartial===!1||K.map!==x?1:M(O,X),$=oe>.5;x=K.map,S.copied=$?1:oe,e.setRenderTarget(K.map);let Z=e.properties,pe=e.state;if(pe.setScissorTest(!1),pe.bindFramebuffer(i.READ_FRAMEBUFFER,Z.get(v).__webglFramebuffer),pe.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.get(K.map).__webglFramebuffer),$)i.blitFramebuffer(0,0,O,X,0,0,O,X,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);else for(let le of w)i.blitFramebuffer(le[0],le[1],le[2],le[3],le[0],le[1],le[2],le[3],i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);pe.bindFramebuffer(i.READ_FRAMEBUFFER,null),pe.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),w.length=0,r=!1;for(let le of f){let me=Q(le,K,O,X);if(!me){r=!0;break}R(me)&&w.push(me)}a.children=f;let ue=e.clear;e.clear=k;try{this.needsUpdate=!0,P(()=>s.call(this,U,a,W),S.frame)}finally{e.clear=ue,a.children=[]}e.setRenderTarget(re,ee,ce),this.needsUpdate=!1},{stats:S,invalidate:(U="invalidate")=>{m=!0,S.reason=U},get cache(){return v}}}function Bm(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements,i=s[0]/o[0],a=s[4]/o[5];if(!(-s[8]+i*o[8]+a*o[9]>Math.abs(i)+Math.abs(a)))return!1;let u=0;for(let A of n.uBranch.value)u=Math.max(u,A.length());let h=5+2*n.uTrunk.value.length()+4*u;return s[12]>n.bbox.max.x+h}var Im={type:"change"},kl={type:"start"},Cm={type:"end"},Sc=new ci,Sm=new fi,_v=Math.cos(70*St.DEG2RAD),Mc=class extends Gf{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kr.ROTATE,MIDDLE:kr.DOLLY,RIGHT:kr.PAN},this.touches={ONE:Tr.ROTATE,TWO:Tr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(q){q.addEventListener("keydown",ae),this._domElementKeyEvents=q},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ae),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(Im),o.update(),i=s.NONE},this.update=(function(){let q=new j,fe=new jt().setFromUnitVectors(t.up,new j(0,1,0)),be=fe.clone().invert(),De=new j,Qe=new jt,de=new j,Be=2*Math.PI;return function(je=null){let Pe=o.object.position;q.copy(Pe).sub(o.target),q.applyQuaternion(fe),l.setFromVector3(q),o.autoRotate&&i===s.NONE&&R(C(je)),o.enableDamping?(l.theta+=u.theta*o.dampingFactor,l.phi+=u.phi*o.dampingFactor):(l.theta+=u.theta,l.phi+=u.phi);let Ze=o.minAzimuthAngle,et=o.maxAzimuthAngle;isFinite(Ze)&&isFinite(et)&&(Ze<-Math.PI?Ze+=Be:Ze>Math.PI&&(Ze-=Be),et<-Math.PI?et+=Be:et>Math.PI&&(et-=Be),Ze<=et?l.theta=Math.max(Ze,Math.min(et,l.theta)):l.theta=l.theta>(Ze+et)/2?Math.max(Ze,l.theta):Math.min(et,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let ct=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)l.radius=D(l.radius);else{let tt=l.radius;l.radius=D(l.radius*h),ct=tt!=l.radius}if(q.setFromSpherical(l),q.applyQuaternion(be),Pe.copy(o.target).add(q),o.object.lookAt(o.target),o.enableDamping===!0?(u.theta*=1-o.dampingFactor,u.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(u.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let tt=null;if(o.object.isPerspectiveCamera){let nt=q.length();tt=D(nt*h);let Lt=nt-tt;o.object.position.addScaledVector(y,Lt),o.object.updateMatrixWorld(),ct=!!Lt}else if(o.object.isOrthographicCamera){let nt=new j(b.x,b.y,0);nt.unproject(o.object);let Lt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/h)),o.object.updateProjectionMatrix(),ct=Lt!==o.object.zoom;let Rt=new j(b.x,b.y,0);Rt.unproject(o.object),o.object.position.sub(Rt).add(nt),o.object.updateMatrixWorld(),tt=q.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;tt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(tt).add(o.object.position):(Sc.origin.copy(o.object.position),Sc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Sc.direction))<_v?t.lookAt(o.target):(Sm.setFromNormalAndCoplanarPoint(o.object.up,o.target),Sc.intersectPlane(Sm,o.target))))}else if(o.object.isOrthographicCamera){let tt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/h)),tt!==o.object.zoom&&(o.object.updateProjectionMatrix(),ct=!0)}return h=1,r=!1,ct||De.distanceToSquared(o.object.position)>a||8*(1-Qe.dot(o.object.quaternion))>a||de.distanceToSquared(o.target)>a?(o.dispatchEvent(Im),De.copy(o.object.position),Qe.copy(o.object.quaternion),de.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Me),o.domElement.removeEventListener("pointerdown",ue),o.domElement.removeEventListener("pointercancel",me),o.domElement.removeEventListener("wheel",Le),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",me),o.domElement.getRootNode().removeEventListener("keydown",ie,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",ae),o._domElementKeyEvents=null)};let o=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},i=s.NONE,a=1e-6,l=new s0,u=new s0,h=1,A=new j,c=new Fe,f=new Fe,p=new Fe,d=new Fe,v=new Fe,m=new Fe,w=new Fe,B=new Fe,g=new Fe,y=new j,b=new Fe,r=!1,x=[],E={},I=!1;function C(q){return q!==null?2*Math.PI/60*o.autoRotateSpeed*q:2*Math.PI/60/60*o.autoRotateSpeed}function Q(q){let fe=Math.abs(q*.01);return Math.pow(.95,o.zoomSpeed*fe)}function R(q){u.theta-=q}function T(q){u.phi-=q}let M=(function(){let q=new j;return function(be,De){q.setFromMatrixColumn(De,0),q.multiplyScalar(-be),A.add(q)}})(),S=(function(){let q=new j;return function(be,De){o.screenSpacePanning===!0?q.setFromMatrixColumn(De,1):(q.setFromMatrixColumn(De,0),q.crossVectors(o.object.up,q)),q.multiplyScalar(be),A.add(q)}})(),k=(function(){let q=new j;return function(be,De){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let de=o.object.position;q.copy(de).sub(o.target);let Be=q.length();Be*=Math.tan(o.object.fov/2*Math.PI/180),M(2*be*Be/Qe.clientHeight,o.object.matrix),S(2*De*Be/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(M(be*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),S(De*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(q){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?h/=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function L(q){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?h*=q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(q,fe){if(!o.zoomToCursor)return;r=!0;let be=o.domElement.getBoundingClientRect(),De=q-be.left,Qe=fe-be.top,de=be.width,Be=be.height;b.x=De/de*2-1,b.y=-(Qe/Be)*2+1,y.set(b.x,b.y,1).unproject(o.object).sub(o.object.position).normalize()}function D(q){return Math.max(o.minDistance,Math.min(o.maxDistance,q))}function z(q){c.set(q.clientX,q.clientY)}function N(q){F(q.clientX,q.clientX),w.set(q.clientX,q.clientY)}function P(q){d.set(q.clientX,q.clientY)}function H(q){f.set(q.clientX,q.clientY),p.subVectors(f,c).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*p.x/fe.clientHeight),T(2*Math.PI*p.y/fe.clientHeight),c.copy(f),o.update()}function U(q){B.set(q.clientX,q.clientY),g.subVectors(B,w),g.y>0?_(Q(g.y)):g.y<0&&L(Q(g.y)),w.copy(B),o.update()}function G(q){v.set(q.clientX,q.clientY),m.subVectors(v,d).multiplyScalar(o.panSpeed),k(m.x,m.y),d.copy(v),o.update()}function W(q){F(q.clientX,q.clientY),q.deltaY<0?L(Q(q.deltaY)):q.deltaY>0&&_(Q(q.deltaY)),o.update()}function V(q){let fe=!1;switch(q.code){case o.keys.UP:q.ctrlKey||q.metaKey||q.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:q.ctrlKey||q.metaKey||q.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:q.ctrlKey||q.metaKey||q.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:q.ctrlKey||q.metaKey||q.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):k(-o.keyPanSpeed,0),fe=!0;break}fe&&(q.preventDefault(),o.update())}function K(q){if(x.length===1)c.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),De=.5*(q.pageY+fe.y);c.set(be,De)}}function O(q){if(x.length===1)d.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),De=.5*(q.pageY+fe.y);d.set(be,De)}}function X(q){let fe=Ae(q),be=q.pageX-fe.x,De=q.pageY-fe.y,Qe=Math.sqrt(be*be+De*De);w.set(0,Qe)}function re(q){o.enableZoom&&X(q),o.enablePan&&O(q)}function ee(q){o.enableZoom&&X(q),o.enableRotate&&K(q)}function ce(q){if(x.length==1)f.set(q.pageX,q.pageY);else{let be=Ae(q),De=.5*(q.pageX+be.x),Qe=.5*(q.pageY+be.y);f.set(De,Qe)}p.subVectors(f,c).multiplyScalar(o.rotateSpeed);let fe=o.domElement;R(2*Math.PI*p.x/fe.clientHeight),T(2*Math.PI*p.y/fe.clientHeight),c.copy(f)}function oe(q){if(x.length===1)v.set(q.pageX,q.pageY);else{let fe=Ae(q),be=.5*(q.pageX+fe.x),De=.5*(q.pageY+fe.y);v.set(be,De)}m.subVectors(v,d).multiplyScalar(o.panSpeed),k(m.x,m.y),d.copy(v)}function $(q){let fe=Ae(q),be=q.pageX-fe.x,De=q.pageY-fe.y,Qe=Math.sqrt(be*be+De*De);B.set(0,Qe),g.set(0,Math.pow(B.y/w.y,o.zoomSpeed)),_(g.y),w.copy(B);let de=(q.pageX+fe.x)*.5,Be=(q.pageY+fe.y)*.5;F(de,Be)}function Z(q){o.enableZoom&&$(q),o.enablePan&&oe(q)}function pe(q){o.enableZoom&&$(q),o.enableRotate&&ce(q)}function ue(q){o.enabled!==!1&&(x.length===0&&(o.domElement.setPointerCapture(q.pointerId),o.domElement.addEventListener("pointermove",le),o.domElement.addEventListener("pointerup",me)),!te(q)&&(Se(q),q.pointerType==="touch"?ne(q):he(q)))}function le(q){o.enabled!==!1&&(q.pointerType==="touch"?Ie(q):ze(q))}function me(q){switch(Ne(q),x.length){case 0:o.domElement.releasePointerCapture(q.pointerId),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",me),o.dispatchEvent(Cm),i=s.NONE;break;case 1:let fe=x[0],be=E[fe];ne({pointerId:fe,pageX:be.x,pageY:be.y});break}}function he(q){let fe;switch(q.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case kr.DOLLY:if(o.enableZoom===!1)return;N(q),i=s.DOLLY;break;case kr.ROTATE:if(q.ctrlKey||q.metaKey||q.shiftKey){if(o.enablePan===!1)return;P(q),i=s.PAN}else{if(o.enableRotate===!1)return;z(q),i=s.ROTATE}break;case kr.PAN:if(q.ctrlKey||q.metaKey||q.shiftKey){if(o.enableRotate===!1)return;z(q),i=s.ROTATE}else{if(o.enablePan===!1)return;P(q),i=s.PAN}break;default:i=s.NONE}i!==s.NONE&&o.dispatchEvent(kl)}function ze(q){switch(i){case s.ROTATE:if(o.enableRotate===!1)return;H(q);break;case s.DOLLY:if(o.enableZoom===!1)return;U(q);break;case s.PAN:if(o.enablePan===!1)return;G(q);break}}function Le(q){o.enabled===!1||o.enableZoom===!1||i!==s.NONE||(q.preventDefault(),o.dispatchEvent(kl),W(Te(q)),o.dispatchEvent(Cm))}function Te(q){let fe=q.deltaMode,be={clientX:q.clientX,clientY:q.clientY,deltaY:q.deltaY};switch(fe){case 1:be.deltaY*=16;break;case 2:be.deltaY*=100;break}return q.ctrlKey&&!I&&(be.deltaY*=10),be}function ie(q){q.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(q){q.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function ae(q){o.enabled===!1||o.enablePan===!1||V(q)}function ne(q){switch(ye(q),x.length){case 1:switch(o.touches.ONE){case Tr.ROTATE:if(o.enableRotate===!1)return;K(q),i=s.TOUCH_ROTATE;break;case Tr.PAN:if(o.enablePan===!1)return;O(q),i=s.TOUCH_PAN;break;default:i=s.NONE}break;case 2:switch(o.touches.TWO){case Tr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;re(q),i=s.TOUCH_DOLLY_PAN;break;case Tr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ee(q),i=s.TOUCH_DOLLY_ROTATE;break;default:i=s.NONE}break;default:i=s.NONE}i!==s.NONE&&o.dispatchEvent(kl)}function Ie(q){switch(ye(q),i){case s.TOUCH_ROTATE:if(o.enableRotate===!1)return;ce(q),o.update();break;case s.TOUCH_PAN:if(o.enablePan===!1)return;oe(q),o.update();break;case s.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(q),o.update();break;case s.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;pe(q),o.update();break;default:i=s.NONE}}function Me(q){o.enabled!==!1&&q.preventDefault()}function Se(q){x.push(q.pointerId)}function Ne(q){delete E[q.pointerId];for(let fe=0;fe<x.length;fe++)if(x[fe]==q.pointerId){x.splice(fe,1);return}}function te(q){for(let fe=0;fe<x.length;fe++)if(x[fe]==q.pointerId)return!0;return!1}function ye(q){let fe=E[q.pointerId];fe===void 0&&(fe=new Fe,E[q.pointerId]=fe),fe.set(q.pageX,q.pageY)}function Ae(q){let fe=q.pointerId===x[0]?x[1]:x[0];return E[fe]}o.domElement.addEventListener("contextmenu",Me),o.domElement.addEventListener("pointerdown",ue),o.domElement.addEventListener("pointercancel",me),o.domElement.addEventListener("wheel",Le,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ie,{passive:!0,capture:!0}),this.update()}};var Lv=18/36;function Qc(e){return 2*Math.atan(Lv/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Qc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Tl=-.135;function Fv(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Tl+t*(-.2068-Tl))*n}var Mm=.122,rE={w:3840,h:1600,ax:3840*(.5-Tl),ay:1600*(.5+Mm)};function Qm({canvas:e}){let t=new li(Qc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Mm};function o(){t.setViewOffset(innerWidth,innerHeight,Fv(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let s=new j(3,4.45,120),i=new j(8,4.45,0);t.position.copy(s);let a=new Mc(t,e);a.target.copy(i),a.enableDamping=!0,a.dampingFactor=.06,a.minDistance=6,a.maxDistance=320,a.maxPolarAngle=Math.PI*.495;let l=null,u=()=>{};function h(v){l=v.FLY,u=()=>v.syncFromCamera()}function A(v,m,w,B,g,y){return t.position.set(v,m,w),t.lookAt(B,g,y),u(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function c(v){if(l.on=v==="fly",l.on)a.update(),u(),a.enabled=!1;else{let w=new j;t.getWorldDirection(w),a.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=l.fov0,o(),a.enabled=!0,a.update()}let m=document.getElementById("c-cam");m&&m.value!==v&&(m.value=v)}function f(){a.enabled=!1,t.position.copy(s),a.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=Qc(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,u();let v=document.getElementById("c-cam");v&&(v.value="fly")}let p=1.33;function d(){f(),t.position.lerpVectors(i,s,p),a.target.copy(i)}return{camera:t,controls:a,heroFov:Qc,HORIZON:n,applyHorizon:o,HERO_POS:s,HERO_TARGET:i,DEFAULT_PULLBACK:p,LOOKAT:A,setCamMode:c,restoreHero:f,restoreDefault:d,bindFly:h}}var Rc=class{constructor({nx:t,ny:n,positions:o,pins:s}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let a of s)this.inv[a]=0;this.pins=s,this.constraints=[],this.accumulator=0,this.time=0;let i=(a,l,u)=>{let h=Math.hypot(...[0,1,2].map(A=>o[a*3+A]-o[l*3+A]));this.constraints.push({a,b:l,length:h,compliance:u,lambda:0})};for(let a=0;a<n;a++)for(let l=0;l<t;l++){let u=a*t+l;l+1<t&&i(u,u+1,1e-8),a+1<n&&i(u,u+t,1e-8),l+1<t&&a+1<n&&(i(u,u+t+1,5e-8),i(u+1,u+t,5e-8)),l+2<t&&i(u,u+2,2e-4),a+2<n&&i(u,u+2*t,2e-4)}this.tethers=[];for(let a=0;a<this.inv.length;a++){let l=s[0],u=1/0;for(let h of s){let A=Math.hypot(...[0,1,2].map(c=>o[a*3+c]-o[h*3+c]));A<u&&(u=A,l=h)}this.tethers.push({pin:l,length:u*1.015})}}step(t,n,o=-1/0){let s=.008333333333333333;for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=s;)this.substep(s,n,o),this.accumulator-=s}substep(t,n,o){let{x:s,previous:i,velocity:a,inv:l,rest:u}=this;i.set(s),this.time+=t;for(let h=0;h<l.length;h++){let A=h*3;if(!l[h]){for(let U=0;U<3;U++)s[A+U]=u[A+U],a[A+U]=0;continue}let c=Math.floor(h/this.nx),f=h%this.nx,p=(h-(f>0?1:0))*3,d=(h+(f+1<this.nx?1:0))*3,v=(h-(c>0?this.nx:0))*3,m=(h+(c+1<this.ny?this.nx:0))*3,w=i[d]-i[p],B=i[d+1]-i[p+1],g=i[d+2]-i[p+2],y=i[m]-i[v],b=i[m+1]-i[v+1],r=i[m+2]-i[v+2],x=B*r-g*b,E=g*y-w*r,I=w*b-B*y,C=Math.hypot(x,E,I)||1;x/=C,E/=C,I/=C;let Q=n(i[A],i[A+1],i[A+2]),R=Q[0]-a[A],T=-a[A+1],M=Q[1]-a[A+2],S=R*x+T*E+M*I,k=Math.max(0,Math.min(1,(3.5-Math.hypot(...Q))/1.5)),_=1+3*k*k*(3-2*k),L=Math.hypot(...Q),F=u[A]*.72+u[A+2]*.61,D=k*Math.min(1.3,L*1.35)*(.72*Math.sin(this.time*2.6+F+u[A+1]*.65)+.28*Math.sin(this.time*4.3+F*1.7-u[A+1]*1.2)),z=S+D,N=Math.max(-28,Math.min(28,1.05*_*z*Math.abs(z))),P=(.06+.18*Math.min(10,Math.hypot(R,T,M)))*(1+1.8*k),H=[N*x+P*(R-S*x),N*E+P*(T-S*E)-9.81,N*I+P*(M-S*I)];for(let U=0;U<3;U++)a[A+U]=(a[A+U]+H[U]*t)*Math.exp(-.7*t),s[A+U]+=a[A+U]*t}for(let h of this.constraints)h.lambda=0;for(let h=0;h<28;h++){for(let A of this.constraints){let c=A.a*3,f=A.b*3,p=l[A.a],d=l[A.b];if(p+d===0)continue;let v=s[f]-s[c],m=s[f+1]-s[c+1],w=s[f+2]-s[c+2],B=Math.hypot(v,m,w)||1e-9,g=A.compliance/(t*t),y=(-(B-A.length)-g*A.lambda)/(p+d+g);A.lambda+=y;let b=y/B;s[c]-=p*b*v,s[c+1]-=p*b*m,s[c+2]-=p*b*w,s[f]+=d*b*v,s[f+1]+=d*b*m,s[f+2]+=d*b*w}for(let A=0;A<l.length;A++)if(l[A]){let c=A*3,{pin:f,length:p}=this.tethers[A],d=f*3,v=s[c]-u[d],m=s[c+1]-u[d+1],w=s[c+2]-u[d+2],B=Math.hypot(v,m,w);if(B>p){let g=p/B;s[c]=u[d]+v*g,s[c+1]=u[d+1]+m*g,s[c+2]=u[d+2]+w*g}s[c+1]=Math.max(s[c+1],o)}}for(let h=0;h<l.length;h++)if(l[h])for(let A=0;A<3;A++){let c=h*3+A;a[c]=(s[c]-i[c])/t}}maxStretch(){return Math.max(...this.constraints.filter(t=>t.compliance<1e-6).map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Hv(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),s=new Int32Array(4*o.length),i=new Float64Array(s.length),a=new Float64Array(o.length);for(let l=0;l<o.length;l++){let u=n[l];o[l]=u.id,a[l]=u.blend,s.set(u.keys,l*4),i.set(u.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:s,weights:i,blend:a}})}var Nv=1/30;function Rm(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let s=this.bind(o);for(;!s.next().done;);},async prepare(o,s){let i=this.bind(o),a=performance.now();for(;!i.next().done;)performance.now()-a<4||(await s(),a=performance.now())},*bind(o){let s=o.geometry,i=s.attributes.position,a=Float32Array.from(i.array),l=i.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<l;S++)a[S*3+1]=-i.getZ(S),a[S*3+2]=i.getY(S);let u=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),h=new e.Vector3(1,0,0).transformDirection(u),A=new e.Vector3(h.z,0,-h.x),c=S=>.208+.12*S*S,f=new Uint8Array(l),p=Int32Array.from({length:l},(S,k)=>k),d=S=>{for(;p[S]!==S;)p[S]=p[p[S]],S=p[S];return S},v=(S,k)=>{f[S]&&f[k]&&(p[d(S)]=d(k))},m=new Map;for(let S=0;S<l;S++){S%2048||(yield);let k=a[S*3],_=a[S*3+2];if(f[S]=Math.abs(k)<.858&&_<c(k)-.012,!f[S])continue;let L=k>.704?1:0,F=Math.round(k*1e4),D=Math.round(a[S*3+1]*1e4),z=Math.round(_*1e4),N=Math.abs(F)<5e4&&Math.abs(D)<5e4&&Math.abs(z)<5e4?(((F+5e4)*100001+(D+5e4))*100001+(z+5e4))*2+L:`${F},${D},${z},${L}`;m.has(N)?v(S,m.get(N)):m.set(N,S)}let w=s.index?.array||Uint32Array.from({length:l},(S,k)=>k);for(let S=0;S<w.length;S+=3)for(let k=0;k<3;k++){!k&&!(S%6144)&&(yield);let _=w[S+k],L=w[S+(k+1)%3];a[_*3]>.704==a[L*3]>.704&&v(_,L)}let B=new Map;for(let S=0;S<l;S++){if(S%4096||(yield),!f[S])continue;let k=d(S);B.has(k)||B.set(k,[]),B.get(k).push(S)}let g=[...B.values()].filter(S=>S.length>150),y=.004,b=.003,r=new Map,x=new Uint8Array(l),E=(S,k,_)=>Math.abs(S)<5e4&&Math.abs(k)<5e4&&Math.abs(_)<5e4?((S+5e4)*100001+(k+5e4))*100001+(_+5e4):`${S},${k},${_}`,I=0;for(let S=0;S<g.length;S++)for(let k of g[S]){I++%1024||(yield),x[k]=1;let _=E(Math.floor(a[k*3]/y),Math.floor(a[k*3+1]/y),Math.floor(a[k*3+2]/y));r.has(_)||r.set(_,[]),r.get(_).push({id:k,garment:S})}for(let S=0;S<l;S++)if(f[S]&&!x[S]){I++%384||(yield);let k=a[S*3],_=a[S*3+1],L=a[S*3+2],F=Math.floor(k/y),D=Math.floor(_/y),z=Math.floor(L/y),N=-1,P=b*b;for(let H=-1;H<=1;H++)for(let U=-1;U<=1;U++)for(let G=-1;G<=1;G++)for(let W of r.get(E(F+H,D+U,z+G))||[]){let V=W.id*3,K=k-a[V],O=_-a[V+1],X=L-a[V+2],re=K*K+O*O+X*X;re<P&&(P=re,N=W.garment)}N>=0&&g[N].push(S)}yield,J0(o),s.computeBoundingSphere(),o.boundingSphere=s.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(l).fill(-1);g.forEach((S,k)=>{for(let _ of S)C[_]=k});let Q=this.line=XA(s,S=>C[S]>=0);s.index&&s.setIndex(Q.thin(s.index)),this.position=s.attributes.position,this.normal=s.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let S of g){let k=1/0,_=-1/0,L=1/0;for(let W of S)k=Math.min(k,a[W*3]),_=Math.max(_,a[W*3]),L=Math.min(L,a[W*3+2]);let F=u.getMaxScaleOnAxis(),D=(_-k)*F,z=Math.max(5,Math.ceil(D/.09)+1),N=Math.max(5,Math.ceil((c((k+_)/2)-L)*F/.09)+1),P=[],H=new e.Vector3;for(let W=0;W<N;W++)for(let V=0;V<z;V++){let K=k+(_-k)*V/(z-1),O=W/(N-1);H.set(K,0,c(K)+(L-c(K))*O).applyMatrix4(u),P.push(...H.toArray())}let U=new Rc({nx:z,ny:N,positions:P,pins:[0,z-1]}),G=[];for(let W of S){I++%1024||(yield);let V=a[W*3],K=a[W*3+2],O=Math.max(0,Math.min(z-1.00001,(V-k)/(_-k)*(z-1))),X=Math.max(0,Math.min(N-1.00001,(c(V)-K)/(c(V)-L)*(N-1))),re=Math.floor(O),ee=Math.floor(X),ce=O-re,oe=X-ee,$=[ee*z+re,ee*z+re+1,(ee+1)*z+re,(ee+1)*z+re+1],Z=[(1-ce)*(1-oe),ce*(1-oe),(1-ce)*oe,ce*oe],pe=(c(V)-K)*F,ue=Math.min(1,Math.max(0,(pe-.03)/.09));G.push({id:W,keys:$,weights:Z,blend:ue})}this.garments.push({patch:U,binding:G,normal:A}),R.push({ids:S,w:(_-k)*F,x:(k+_)/2,at:W=>[(a[W*3]-k)*F,(c(a[W*3])-a[W*3+2])*F]})}yield;let T=VA(l,R.sort((S,k)=>S.x-k.x)),M=R.map(S=>{let k=Math.ceil(S.w*100)+1,_=new Float64Array(k),L=new Uint16Array(k);for(let F of S.ids)if(T[F*4+1]<900){let z=Math.min(k-1,Math.floor(T[F*4]/100));_[z]+=T[F*4+2],L[z]++}return F=>{let D=F*100-.5,z=Math.floor(D),N=P=>{for(let H=0;H<9;H++)for(let U of[P-H,P+H])if(U>=0&&U<k&&L[U])return _[U]/L[U];return 0};return N(z)+(N(z+1)-N(z))*(D-z)}});for(let S of Q.strays){let k=-1,_=null,L=.1;R.forEach((F,D)=>{let z=F.at(S),N=Math.max(-z[0],z[0]-F.w,0);(N<L||N===L&&k>=0&&F.w<R[k].w)&&(L=N,k=D,_=[Math.min(F.w,Math.max(0,z[0])),Math.max(0,z[1])])}),k>=0&&(T[S*4]=_[0]*1e4,T[S*4+1]=_[1]*1e4,T[S*4+2]=M[k](_[0]),T[S*4+3]=k+2)}s.setAttribute("aCloth",new e.BufferAttribute(T,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,k)=>S+k.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let s;try{s=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let i=this.mesh.geometry,a=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(A,c)=>c);s.onmessage=A=>{let c=A.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let f=new Float32Array(c.data),p=this.affected.length*6;if(!this.to)this.from=new Float32Array(p),this.to=new Float32Array(p),this.from.set(f);else{let m=this.from,w=this.to,B=this.alpha;for(let g=0;g<p;g++)m[g]+=(w[g]-m[g])*B}let d=performance.now(),v=this.lastResultAt?(d-this.lastResultAt)/1e3:0;this.lastResultAt=d,this.to.set(f),this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=c.data,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},s.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),u=Hv(this),h=[a.buffer,l.buffer];for(let A of u)h.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);s.postMessage({type:"init",rest:l,index:a,garments:u,dir:o.dir,top:o.top},h),this.worker=s,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){if(this.pendingDt=Math.min(this.pendingDt+o,Nv),this.workerReady&&!this.inFlight){let[a,l]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:a,adv:l,buffer:u},u?[u]:[]),this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),this.seen&&!this.seen())return;let a=this.from,l=this.to,u=this.alpha,h=this.position.array,A=this.normal.array,c=this.affected;for(let f=0;f<c.length;f++){let p=c[f]*3,d=f*6;h[p]=a[d]+(l[d]-a[d])*u,h[p+1]=a[d+1]+(l[d+1]-a[d+1])*u,h[p+2]=a[d+2]+(l[d+2]-a[d+2])*u;let v=a[d+3]+(l[d+3]-a[d+3])*u,m=a[d+4]+(l[d+4]-a[d+4])*u,w=a[d+5]+(l[d+5]-a[d+5])*u,B=Math.sqrt(v*v+m*m+w*w)||1;A[p]=v/B,A[p+1]=m/B,A[p+2]=w/B}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let s=this.position.array,i=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(o,t);for(let{id:u,keys:h,weights:A,blend:c}of l)for(let f=0;f<3;f++){let p=0;for(let d=0;d<4;d++)p+=(a.x[h[d]*3+f]-a.rest[h[d]*3+f])*A[d];s[u*3+f]=this.rest[u*3+f]+p*c,i[u*3+f]=this.restNormal[u*3+f]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}}function km({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let s={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},i=e;function a(w,B){let g=Math.sin(w*127.1+B*311.7)*43758.5453;return g-Math.floor(g)}let l=new Float64Array(256*6).fill(NaN);function u(w,B,g){l[w]=B,l[w+1]=g,l[w+2]=a(B,g),l[w+3]=a(B+1,g),l[w+4]=a(B,g+1),l[w+5]=a(B+1,g+1)}function h(w,B){let g=Math.floor(w),y=Math.floor(B),b=w-g,r=B-y;b=b*b*(3-2*b),r=r*r*(3-2*r);let x=((y&15)*16+(g&15))*6;(l[x]!==g||l[x+1]!==y)&&u(x,g,y);let E=l[x+2],I=l[x+3],C=l[x+4],Q=l[x+5];return(E*(1-b)+I*b)*(1-r)+(C*(1-b)+Q*b)*r}let A=Wf.toHalfFloat;function c(){let w=0,B=0;for(;w===0;)w=Math.random();for(;B===0;)B=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*B)}let f={x:NaN,y:NaN,z:NaN},p={dir:new Fe(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let g=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+g*Math.sqrt(w)*c(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,s.spd.value=this.U,s.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,B,g,y){return f.x=w,f.y=B,f.z=g,this.atPoint(f,y)},atPoint({x:w,y:B,z:g},y){let b=this.dir,r=w*b.x+g*b.y-this.adv,x=-w*b.y+g*b.x,E=h(r*.04,x*.1),I=h(r*.17+7.3,x*.24-3.1),C=.45+1*E+.35*(I-.5),Q=.55+.45*Math.min(Math.max((B-i+.4)/5,0),1),R=this.U*C*Q,T=(I-.5)*.45,M=Math.cos(T),S=Math.sin(T);return y.x=R*(b.x*M-b.y*S),y.y=R*(b.x*S+b.y*M),y}},d={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Fe,uMin:{value:new Fe},uSize:{value:new Fe(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let B=this.W*this.H;this.d=new Float32Array(B*2),this.v=new Float32Array(B*2),this.w0=new Float32Array(B);for(let g=0;g<this.H;g++)for(let y=0;y<this.W;y++)this.w0[g*this.W+y]=2*Math.PI*(1.15+.09*(h(y*.11,g*.13)-.5));this.data=new Uint16Array(B*4),this.tex=new Po(this.data,this.W,this.H,Io,Ko),this.tex.minFilter=this.tex.magFilter=Pt,this.tex.wrapS=this.tex.wrapT=kn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:B,H:g,d:y,v:b,w0:r,data:x,tmp:E}=this,I=this.uSize.value.x/B,C=this.uSize.value.y/g,Q=this.uMin.value.x,R=this.uMin.value.y,T=.38,M=.7,S=.16,k=3;f.y=i+.4;for(let _=0;_<g;_++){f.z=R+(_+.5)*C;for(let L=0;L<B;L++){let F=_*B+L,D=F*2;f.x=Q+(L+.5)*I,p.atPoint(f,E);let z=Math.sqrt(E.x*E.x+E.y*E.y),N=r[F],P=L>0?D-2:D,H=L<B-1?D+2:D,U=_>0?D-2*B:D,G=_<g-1?D+2*B:D,W=y[P]+y[H]+y[U]+y[G]-4*y[D],V=y[P+1]+y[H+1]+y[U+1]+y[G+1]-4*y[D+1],K=M*z*E.x-N*N*y[D]-2*T*N*b[D]+k*W,O=M*z*E.y-N*N*y[D+1]-2*T*N*b[D+1]+k*V;b[D]+=K*w,b[D+1]+=O*w,y[D]+=b[D]*w,y[D+1]+=b[D+1]*w;let X=Math.sqrt(y[D]*y[D]+y[D+1]*y[D+1]);X>S&&(y[D]*=S/X,y[D+1]*=S/X),x[F*4]=A(y[D]),x[F*4+1]=A(y[D+1]),x[F*4+2]=A(z)}}this.tex.needsUpdate=!0}},v=new Fe,m=Rm(Je,(w,B,g)=>(p.at(w,B,g,v),[v.x,v.y]),n?null:{url:t,dir:p.dir.toArray(),top:i,state:()=>[p.U,p.adv]});return{WIND:s,Wind:p,Grass:d,Cloth:m}}function Tm({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),s=n&&n.querySelector(".pct"),i=-1,a=0,l=0,u=0,h="loading",A=p=>{if(!Number.isFinite(p))return;a=Math.max(a,Math.min(1,p));let d=a===1?100:Math.min(99,Math.round(a*100));d!==i&&(i=d,n?.report?.(d),o&&(o.style.transform="scaleX("+d/100+")"),s&&(s.textContent=d+"%"),n&&n.setAttribute("aria-valuenow",String(d)))},c=p=>{Number.isFinite(p)&&(l=Math.max(l,p),A(l))},f=p=>{clearInterval(u),u=setInterval(()=>{if(a>=p-5e-4){clearInterval(u);return}A(Math.max(l,a+(p-a)*.08))},120)};return A(.02),e(p=>{if(p.type==="progress"&&p.total)c(.02+.43*Math.min(1,p.loaded/p.total));else if(p.type==="stage"){let d={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[p.stage];d&&typeof p.frac=="number"?(clearInterval(u),c(d[0]+(d[1]-d[0])*Math.min(1,p.frac))):d&&(c(d[0]),f(p.stage==="warming"?.855:d[1]))}else p.type==="ready"&&(clearInterval(u),c(1))}),addEventListener("message",p=>{p.origin!==location.origin||p.source!==window.parent||!p.data||h==="done"||p.data.isola==="progress"&&typeof p.data.f=="number"&&c(Math.min(.99,p.data.f))}),{ready(){h!=="done"&&(h="done",clearInterval(u),t())},get state(){return h}}}var Pv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Dm=e=>Math.atan2(Math.sin(e),Math.cos(e)),zm=1.9;function _m({camera:e,canvas:t,FLY:n,moving:o,groundY:s,trunk:i,onChange:a,enabled:l}){let u={eye:.62,yawOff:null,pitch:.035},h=()=>{if(u.yawOff!==null)return u.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},A=null,c=[],f="free",p=null,d=new aA,v=new Fe,m=new j;function w(z){z.updateWorldMatrix(!0,!1);let N=z.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone(),H=N.attributes.position,U=-1/0,G=new j,W=(P.max.x-P.min.x)*.2,V=(P.min.z+P.max.z)/2;if(H&&H.array)for(let re=0;re<H.count;re++)G.fromBufferAttribute(H,re),Math.abs(G.x)<W&&G.z>V&&G.y>U&&(U=G.y);Number.isFinite(U)||(U=P.min.y+(P.max.y-P.min.y)*.4);let K=z.matrixWorld.clone(),O=new j(0,U,V+(P.max.z-V)*.15).applyMatrix4(K),X=new j().setFromMatrixColumn(K,2);X.y=0,X.normalize(),A={mat:K,inv:K.clone().invert(),bb:P,seat:O,fwd:X}}function B(z,N=0){z.updateWorldMatrix(!0,!1);let P=z.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();N&&H.expandByScalar(-N),c.push({inv:z.matrixWorld.clone().invert(),bb:H})}let g=new j,y=new j,b=new dt,r=new ci,x=new j;function E(z,N,P,H,U){if(g.copy(P.origin).applyMatrix4(z),y.copy(P.direction).transformDirection(z),b.copy(N),H){let G=new j().setFromMatrixColumn(U,0).length(),W=new j().setFromMatrixColumn(U,1).length(),V=new j().setFromMatrixColumn(U,2).length();b.min.x-=H/G,b.max.x+=H/G,b.min.y-=H/W,b.max.y+=H/W,b.min.z-=H/V,b.max.z+=H/V}return r.set(g,y),r.intersectBox(b,x)?x.applyMatrix4(z.clone().invert()).distanceTo(P.origin):1/0}function I(z,N,P){if(!A||!l())return!1;let H=t.getBoundingClientRect();v.set((z-H.left)/H.width*2-1,-((N-H.top)/H.height)*2+1),e.updateMatrixWorld(),d.setFromCamera(v,e);let U=d.ray,G=A.seat.distanceTo(U.origin),W=H.height/2/Math.tan(e.fov*Math.PI/360),V=Math.max(.05,(P?14:4)*G/W),K=E(A.inv,A.bb,U,V,A.mat);if(!Number.isFinite(K))return!1;for(let O of c)if(E(O.inv,O.bb,U,0,null)<K-.3)return!1;if(i()){let O=i(),X=U.origin.x-O.x,re=U.origin.z-O.z,ee=U.direction.x,ce=U.direction.z,oe=ee*ee+ce*ce,$=2*(X*ee+re*ce),Z=X*X+re*re-.6*.6,pe=$*$-4*oe*Z;if(oe>1e-9&&pe>0){let ue=(-$-Math.sqrt(pe))/(2*oe);if(ue>0&&ue<K-.3&&U.origin.y+U.direction.y*ue<O.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(m.set(0,u.eye,0)),yaw:Dm(Math.atan2(-A.fwd.x,-A.fwd.z)+h()),pitch:u.pitch}}function Q(){let z=m.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),N=A.seat.clone().applyMatrix4(A.inv),P=z.clone().transformDirection(A.inv),H=new j;A.mat.decompose(new j,new jt,H);let U=1/0;for(let V of["x","z"])Math.abs(P[V])>1e-6&&(U=Math.min(U,((P[V]>0?A.bb.max[V]+zm/H[V]:A.bb.min[V]-zm/H[V])-N[V])/P[V]));let G=N.addScaledVector(P,U).applyMatrix4(A.mat).addScaledVector(z,.35),W=i();if(W){let V=G.x-W.x,K=G.z-W.z,O=Math.hypot(V,K);if(O<W.r+.2){let X=(W.r+.2)/Math.max(O,.001);G.x=W.x+V*X,G.z=W.z+K*X}}return G.y=Math.max(1.2,s(G.x,G.z)+1.8),{pos:G,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function R(z,N,P){p={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:N,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function T(z){if(!A||f==="in"||f==="seated")return;let N=C(),P=e.position.distanceTo(N.pos);f="in",a(!0),R(N,z?0:Math.min(4.2,1.5+P/45),"seated"),z&&S(0)}function M(){f!=="seated"&&f!=="in"||(f="out",a(!1),R(Q(),1,"free"))}function S(z){if(f!=="free"){if((f==="seated"||f==="in")&&o()&&M(),n.vel.set(0,0,0),p){p.t+=z;let N=p.T>0?Pv(p.t/p.T):1,P=p.from,H=p.to;e.position.lerpVectors(P.pos,H.pos,N),e.position.y+=p.lift*Math.sin(Math.PI*N),n.yaw=P.yaw+Dm(H.yaw-P.yaw)*N,n.pitch=P.pitch+(H.pitch-P.pitch)*N,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N>=1&&(f=p.next,p=null);return}f==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let k=null,_=0,L=0,F=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(k={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let N=k;if(k=null,!N||z.pointerId!==N.id)return;let P=z.pointerType!=="mouse",H=P?12:6;Math.hypot(z.clientX-N.x,z.clientY-N.y)>H||performance.now()-N.t>600||f==="free"&&I(z.clientX,z.clientY,P)&&T(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){F&&D(!1);return}let N=z.clientX,P=z.clientY,H=()=>{_=performance.now(),D(f==="free"&&I(N,P,!1))};clearTimeout(L),performance.now()-_>60?H():L=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>D(!1));function D(z){z!==F&&(F=z,document.body.classList.toggle("over-bench",z))}return{addBench:w,addOccluder:B,tick:S,sit:T,stand:M,holds:()=>f!=="free",release(){f!=="free"&&(f="free",p=null,a(!1))},get state(){return f},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:s(A.seat.x,A.seat.z)}},LOOK:u}}function Lm(e,t){let n=e.matrixWorld.clone().invert(),o=new st,s=vi(n),i=new Co,a=new dt,l=new j,u=new j,h=[],A=new WeakMap;function c(m){if(!m.isPerspectiveCamera||m.isArrayCamera||!e.visible)return 0;m.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,m.matrixWorld),l.setFromMatrixPosition(o);let w=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!w||l.y<.2||l.y>3.2)return 0;let B=t.z[w>0?1:0];if(Math.abs(l.z-B)>5)return 0;o.multiply(m.projectionMatrixInverse);for(let g=0;g<4;g++)if(u.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(u.z-B)*w<.1||(u.sub(l),u.z*w>=0)||(u.multiplyScalar((B-.4*w-l.z)/u.z).add(l),!(u.x>t.x[0]+.6&&u.x<t.x[1]-.6&&u.y>-.35&&u.y<3.3)))return 0;return w}function f(m){m?.visible&&(m.visible=!1,h.push(m))}function p(m,w){if(!m.visible||m.castShadow||!m.geometry.boundingBox)return;let B=A.get(m);B||(m.updateWorldMatrix(!0,!1),B=m.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,m.matrixWorld)),A.set(m,B)),(w>0?B.max.z<t.z[1]-1.5:B.min.z>t.z[0]+1.5)&&f(m)}function d(m,w,B,g,y){let b=c(m);if(b){if(f(w),y){o.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let r=t.z[b>0?1:0],x=(E,I)=>{!E.visible||!E.geometry.boundingBox||(a.copy(s.local(E,I)),b>0?a.min.z=Math.max(a.min.z,r-.45):a.max.z=Math.min(a.max.z,r+.45),(a.isEmpty()||!i.intersectsBox(a))&&s.omit(E))};for(let{mesh:E,drift:I}of y)x(E,I);for(let E of B)x(E.mesh,1.05);for(let E of g)for(let I of E.meshes)x(I,1.05);return}for(let r of B)p(r.mesh,b);for(let r of g)for(let x of r.meshes)p(x,b)}}function v(){for(s.end();h.length;)h.pop().visible=!0}return{covered:c,begin:d,end:v}}var Gv="6.0.21",Uv="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Fm(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Um=typeof window>"u";function Wv(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),s=n?parseInt(n[1],10):void 0,i=o?parseInt(o[1],10):void 0;return s!==void 0&&i!==void 0?s>=7&&i>s?i:s:s??i}var Jn=(()=>{if(Um)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),s=t==="iPad"||t==="MacIntel"&&n>0,i=/android/i.test(e),a=Wv(e,o||s);return{isIpad:s,isMobile:i||o||s,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Hm=34962;function Ov(e,t,n){if(!n)return[t];let o="801621810",s="8016218135",i="80162181161",a=Jn?.isIpad?[["a7",i,12],["a8",s,15],["a8x",s,15],["a9",s,15],["a9x",s,15],["a10",s,15],["a10x",s,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",i,12],["a8",s,12],["a9",s,15],["a10",s,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Jn?.iOSVersion!==void 0&&Jn.iOSVersion>=14)){let l=Yv(e);if(l==="80162181255")a=a.filter(([,,u])=>u>=14);else{let u=a.filter(([,h])=>h===l);u.length&&(a=u)}}return a=Kv(a,Jn?.iOSVersion,!!Jn?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var qv=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Vv(e,t){let n=qv.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Kv(e,t,n){if(!t)return e;let o=Vv(t,n);return o?e.filter(([s])=>{if(s.startsWith("m"))return!0;let i=/^a(\d+)/.exec(s);return i?parseInt(i[1],10)>=o:!0}):e}function Yv(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let s=e.createBuffer();e.bindBuffer(Hm,s),e.bufferData(Hm,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(s),a.join("")}function jv(e,t,n){return t==="apple gpu"?Ov(e,t,n):[t]}function Xs(e){"@babel/helpers - typeof";return Xs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Xs(e)}function Jv(e,t){if(Xs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Xs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Xv(e){var t=Jv(e,"string");return Xs(t)=="symbol"?t:t+""}function $v(e,t,n){return(t=Xv(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Nm=class extends Error{constructor(...e){super(...e),$v(this,"name","OutdatedBenchmarksError")}};function Zv(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Dl=[],Pm=[];function ex(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,s=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(s-1);)o--,s--;let i=0;for(;i<o&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(o-=i,s-=i,o===0)return s;let a,l=0,u,h,A=0,c=0;for(;A<o;)Pm[A]=e.charCodeAt(i+A),Dl[A]=++A;for(;c<s;)for(a=t.charCodeAt(i+c),u=c++,l=c,A=0;A<o;A++)h=a===Pm[A]?u:u+1,u=Dl[A],l=Dl[A]=u>l?h>l?l+1:h:h>u?u+1:h;return l}function tx(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function ox(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function nx(e){return e!=null}var Wm=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:s=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${Gv}/dist/benchmarks`}={})=>{let a={},l=!1;if(Um)return{tier:0,type:"SSR"};let{isIpad:u=!!Jn?.isIpad,isMobile:h=!!Jn?.isMobile,screenSize:A=window.screen,loadBenchmarks:c=async r=>{let[x,...E]=await fetch(`${i}/${r}`).then(I=>I.json());if(parseInt(x.split(".")[0],10)<4)throw new Nm("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:f}=n,p=r=>{let x=h?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of x)if(r.includes(E))return E};async function d(r){let x=p(r);if(!x)return;let E=`${h?"m":"d"}-${x}${u?"-ipad":""}.json`,I=a[E]=a[E]??c(E),C;try{C=await I}catch(P){if(P instanceof Nm)throw P;l=!0;return}let Q=Zv(r),R=C.filter(([,P])=>P===Q);R.length||(R=C.filter(([P])=>P.includes(r)));let T=R.length;if(T===0)return;let M=tx(r),[S,,,,k]=T>1?R.map(P=>[P,ex(M,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:R[0],_=Number.MAX_VALUE,L,{devicePixelRatio:F}=window,D=A.width*F*A.height*F;for(let P of k){let[H,U]=P,G=H*U,W=Math.abs(D-G);W<_&&(_=W,L=P)}if(!L)return;let[,,z,N]=L;return[_,z,S,N]}let v=(r,x,E,I,C)=>({device:C,fps:I,gpu:E,isMobile:h,tier:r,type:x}),m,w="";if(f)f=Fm(f),m=[f];else{let r=o||ox(Jn?.isSafari12,s);if(!r)return v(0,"WEBGL_UNSUPPORTED");let x=Jn?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(f=x?r.getParameter(x.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!f)return v(1,"FALLBACK");w=f,f=Fm(f),m=jv(r,f,h)}if(!h&&f==="apple gpu")return v(Gm(60,t),"BENCHMARK","apple m-series",60);let B=(await Promise.all(m.map(d))).filter(nx).sort(([r=Number.MAX_VALUE,x],[E=Number.MAX_VALUE,I])=>r===E?x-I:r-E);if(!B.length){let r=f.replace(/,/g,""),x=Uv.find(E=>r.includes(E));return x?v(0,"BLOCKLISTED",x):l?v(1,"BENCHMARK_FETCH_FAILED",`${f} (${w})`):v(1,"FALLBACK",`${f} (${w})`)}let[,g,y,b]=B[0];return g===-1?v(0,"BLOCKLISTED",y,g,b):v(Gm(g,h?e:t),"BENCHMARK",y,g,b)};function Gm(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var zl=5e4,Om=e=>e.isInterleavedBufferAttribute?e.data:e,_l=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function qm(e,t){let n=new Set;for(let s of t){for(let i of Object.values(s.geometry.attributes))n.add(Om(i));s.geometry.index&&n.add(s.geometry.index)}let o=[];return e.traverse(s=>{s.isMesh&&s.geometry&&Object.values(s.geometry.attributes).some(i=>n.has(Om(i)))&&o.push(s)}),o}function Vm(e,t,{workerUrl:n,ratio:o=.2,error:s=.03,far:i=null,farOnly:a=[],keep:l=new Set}){return new Promise((u,h)=>{let A;try{A=new Worker(n,{type:"module"})}catch(m){h(m);return}let c=[],f=performance.now(),p=0,d=(m,w,B,g)=>{let y=m.geometry,b=y.index,r=y.attributes.position;if(!b||!b.array||!r||y.groups.length)return;let x=r.count,E=new Float32Array(x*3);for(let C=0;C<x;C++)E[C*3]=r.getX(C),E[C*3+1]=r.getY(C),E[C*3+2]=r.getZ(C);let I=new Uint32Array(b.array);c.push({id:p,o:m,level:w,before:I.length/3,n:x}),A.postMessage({id:p++,index:I,positions:E,target:Math.max(3,Math.floor(I.length*B/3)*3),error:g/_l(m),lock:w==="near"},[I.buffer,E.buffer])};for(let m of e)d(m,"near",m.userData.lightenRatio||o,m.userData.lightenError||s),i&&d(m,"far",i.ratio,i.error);if(i)for(let m of a)d(m,"far",i.ratio,i.error);if(!c.length){A.terminate(),u([]);return}let v=new Map;A.onerror=m=>{A.terminate(),h(m.error||new Error(m.message))},A.onmessage=({data:{id:m,index:w}})=>{if(v.set(m,w),v.size<c.length)return;A.terminate();for(let y of t)y.geometry.dispose();let B=new Map;for(let y of c){let b=v.get(y.id),r=new Ue(y.n<=65536?new Uint16Array(b):b,1),x=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});y.level==="near"?(y.o.geometry.setIndex(r),x.near=r):x.far=r;let E=B.get(y.o)||B.set(y.o,[y.o.name,y.before,y.before,y.before]).get(y.o);E[y.level==="near"?2:3]=b.length/3}for(let y of t)l.has(y.geometry)||Ba(y,new Set);let g=[...B.values()];g.forEach(y=>y.push(Math.round(performance.now()-f))),u(g)}})}function Km(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,s=new Float32Array(o*3);for(let i=0;i<o;i++)s[i*3]=n.getX(i),s[i*3+1]=n.getY(i),s[i*3+2]=n.getZ(i);return{o:t,positions:s,index:new Uint32Array(t.geometry.index.array),n:o,scale:_l(t)}})}function Ym(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:s=null}){return new Promise((i,a)=>{let l;try{l=new Worker(t,{type:"module"})}catch(f){a(f);return}let u=performance.now(),h=new Map,A=[];for(let f of e)if(f.before=f.index.length/3,A.push({j:f,ratio:n,error:o}),s)for(let p of s.errors)A.push({j:f,ratio:0,error:p,fine:!0});let c=A.length;if(!c){l.terminate(),i([]);return}l.onerror=f=>{l.terminate(),a(f.error||new Error(f.message))},l.onmessage=({data:{id:f,index:p}})=>{let{j:d,error:v,fine:m}=A[f],w=new Ue(d.n<=65536?new Uint16Array(p):p,1),B=h.get(d)||h.set(d,[d.o.name,d.before,0]).get(d),g=d.o.userData.lod||(d.o.userData.lod={near:d.o.geometry.index,far:null,on:"near"});if(m?((B.fine||={})[v]=p.length/3,p.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:w}),g.fine.sort((y,b)=>y.error-b.error))):(g.far=w,B[2]=p.length/3),--c===0){if(l.terminate(),s)for(let{o:b}of e){let{near:r,fine:x}=b.userData.lod;x&&rx(b,s.moving.includes(b)?x.at(-1).index:r)}let y=[...h.values()];y.forEach(b=>b.push(Math.round(performance.now()-u))),i(y)}},A.forEach(({j:f,ratio:p,error:d},v)=>{let m=A[v+1]?.j!==f,w=m?f.index:f.index.slice(),B=m?f.positions:f.positions.slice();l.postMessage({id:v,index:w,positions:B,target:Math.max(3,Math.floor(f.before*p)*3),error:d/f.scale,lock:!1},[w.buffer,B.buffer]),m&&(f.index=f.positions=null)})})}function Ll(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,s=i=>{let a=new Float32Array(o*i.itemSize);for(let l=0,u=0;l<o;l++)for(let h=0;h<i.itemSize;h++)a[u++]=i.getComponent(l,h);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:s(n.attributes.position),scale:_l(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:s(n.attributes[i])}))}})}function Fl(e,t=3e3,n=()=>!1){let o=new Map,s=[];return e.traverse(i=>{i.isMesh&&o.set(i.geometry,(o.get(i.geometry)||0)+1)}),e.traverse(i=>{let a=i.geometry;!i.isMesh||!i.frustumCulled||/grass/.test(i.name)||i.isSkinnedMesh||i.isInstancedMesh||i.isBatchedMesh||a.isInstancedBufferGeometry||Array.isArray(i.material)||!a.index||(i.userData.lod?.near||a.index).count<t*3||a.groups.length||a.morphAttributes.position||a.drawRange.start||a.drawRange.count!==1/0||i.onBeforeRender!==ya.prototype.onBeforeRender||o.get(a)>1||a.userData.dynamic||i.userData.dynamic||i.userData.lod?.fine||Object.values(a.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Pf)||n(i)||s.push(i)}),s}function jm(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((s,i)=>{if(!e.length){s([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){i(c);return}let l=[],u=performance.now(),h=0,A=()=>{let{o:c,index:f,positions:p,attributes:d,scale:v}=e[h];a.postMessage({mesh:{index:f,positions:p,attributes:d,scale:v,errors:n,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),i(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let f=e[h],p=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},d=p.near.count,v=[f.o.name,f.index.length/3,d/3];c.forEach((m,w)=>{m.length>d/1.5||(d=m.length,v.push(d/3),(p.fine||=[]).push({error:n[w],index:new Ue(f.n<=65536?new Uint16Array(m):m,1)}))}),l.push(v),o(f),f.index=f.positions=f.attributes=null,++h<e.length?A():(a.terminate(),l.ms=Math.round(performance.now()-u),s(l))},A()})}function rx(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function oa({at:e=80,back:t=65}){let n=[],o=new j,s=new j;function i(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let a=!1;function l(f){a=!1;for(let p of n){let d=p.userData.lod;if(!d||!d.far)continue;o.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(s);let v=o.distanceTo(f.position)-p.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z);d.on==="near"&&v>e?(p.geometry.setIndex(d.far),d.on="far",a=!0):d.on==="far"&&v<t&&(p.geometry.setIndex(d.near),d.on="near",a=!0)}}function u(f){return l(f),a}function h(){for(let f of n){let p=f.userData.lod;p&&p.far&&p.on==="near"&&f.geometry.setIndex(p.far)}}function A(){for(let f of n){let p=f.userData.lod;if(p&&p.far&&p.on==="near"){let d=p.drawn||p.near;f.geometry.index!==d&&f.geometry.setIndex(d)}}}function c(f,p,d=1/3){for(let v of n){let m=v.userData.lod;if(!m.fine)continue;o.copy(v.geometry.boundingSphere.center).applyMatrix4(v.matrixWorld),v.getWorldScale(s);let w=o.distanceTo(f.position)-v.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z),B=m.on==="far"?m.far:m.near;for(let{error:g,index:y}of m.fine)y.count<B.count&&w>(m.drawn===y?.9:1)*g*p/d&&(B=y);m.drawn=B,v.geometry.index!==B&&v.geometry.setIndex(B)}}return{add:i,update:u,meshes:n,mirror:h,main:A,eye:c}}var Zn=typeof WebAssembly=="object"&&i0.supported,la=Zn?i0:Qo;Zn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Cn="v620",on="v399",fp,ax=new Promise(e=>{fp=e}),mt=new URLSearchParams(location.search).has("dev");mt&&document.body.classList.add("dev");var Ap=Promise.resolve(Ad).then(r1),ot=new URLSearchParams(location.search),ua=matchMedia("(hover: none) and (pointer: coarse)").matches,ut={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Bc.includes(ot.get("treeprune"))?ot.get("treeprune"):pm};window.KNOBS=ut;ut.slim=hA;var Ye=(()=>{try{return new Kf({powerPreference:ua?"high-performance":"default",antialias:ot.has("aa"),preserveDrawingBuffer:ot.has("capture")})}catch(e){throw Yn("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:up,GLB_URL:dp,GLB_ABS:ql,GLB_BYTES:$m,MEADOW_URL:sx,MEADOW_ABS:hp,MEADOW_SOURCE:nf,MEADOW_REST_URL:ix,MEADOW_REST_ABS:mp}=MA(ot,mt,ua&&Zn);window.WORLD_URL=up;iA(Ye,{size:ua?512:1024});var Oc=Tm({onReport:md,onEnd:()=>{sn.readyAt||(sn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),nc?1800:300)}}),cx=performance.now(),pp=(async()=>{let e=nc?await pd(ql,Cn,$m):null;return yi({url:dp,abs:ql,blob:e,size:$m,cache:!up&&!mt&&!e?"background":!1},(t,n)=>Zt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Yn("The island could not load."),null));fh(Ye);Ye.shadowMap.enabled=!0;Ye.shadowMap.type=xf;var Xn=!ua&&!ot.get("tier")&&!ot.has("capture")?await Wm({glContext:Ye.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,rf=!!(Xn&&Xn.type==="BENCHMARK"&&Xn.tier<=1),lx=rf||!Zn;Zn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Xn&&console.info(`gpu: ${Xn.gpu||"?"} rank ${Xn.tier} (${Xn.type})${Xn.fps?" (~"+Xn.fps+" fps in the table)":""}${rf?" - the light tier":""}`);var gp=!1,ln=$h({renderer:Ye,q:ot,touchFirst:ua,dev:mt,knobs:ut,mirrorTarget:()=>Sn&&Sn.getRenderTarget(),onDprChange:()=>{gp&&an.resize()},light:lx,hooks:{samples:e=>{let t=an.samples;return an.setSamples(e),t},kuwHalf:e=>{let t=an.kuwaharaHalf;return an.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Gc.value;return Gc.value=e,l0({near:e,far:df.value,from:ri.value.x,to:ri.value.y,feet:hf.value}),t}}}),qe=ln.memory,sn=ln.TIER;window.TIER=sn;window.applyDpr=ln.applyDpr;Object.assign(Ye.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ye.setDrawingBufferSize(innerWidth,innerHeight,ln.fitDpr(ln.dpr));addEventListener("resize",ln.requestResize);Ye.toneMapping=Cf;Ye.outputColorSpace=Ao;document.getElementById("app").appendChild(Ye.domElement);var Xe=new wa;ot.has("noorder")||Xd(Je,Ye,Xe);var Vl=null,Fo=Jd(),fx=Pd(Xe,fr,ut,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Jl?.from(e.position)?Jl:null},()=>Mp,Fo,e=>ut.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Vl?.from(e.position)?Vl:null);Xe.background=new At("#8b95ab");Xe.fog=new Yf("#98a0b2",900,3400);var vp={value:null},qc={value:new j(.84,.242,.485).normalize()},af={value:1},fa=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Cn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),i=(u,h)=>{let A=new Int16Array(t,h,u.count),c=new Float32Array(u.count);for(let f=0;f<u.count;f++)c[f]=A[f]/s.scale;return{N:u.N,x0:u.x0,z0:u.z0,cw:u.cw,ch:u.ch,h:c}},a=4+o,l=a+s.island.count*2;return{island:i(s.island,a),ground:i(s.ground,l),profile:s.profile}}).catch(e=>{throw Yn("The island could not load."),e});Vl=eh(fa.island);var ia={...fa.profile,originalGround:fa.ground},bo=Ru?zu(fa.island,.02,{trunk:Xr.trunk_base_world}):null,xp=ia.offsets[xe.nodes.house],Oe={state:"idle",pending:!1,door:null,load:()=>{}},Kt={value:1};for(let e of Object.values(oc.views))for(let t of["eye","target"])e[t][1]+=xp;var ca=[],Vc={value:new Dn().load("./interior-warm.webp?v="+on)};qe&&(Vc.value.userData.halved=!0);ca.push(Vc.value);Vc.value.colorSpace=Ao;var Kc=ot.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Ax=!qe&&(!Kc||mt||ot.has("capture")),$n=l1({scene:Xe,build:on,phone:qe&&!(mt&&ot.get("phonesky")==="0"),visibleSun:qc,visibleSunOn:af,billow:Ax,still:Kc,halve:e=>{qe?xi(e,1024):mt&&ot.get("sky")==="half"&&xi(e,1024)}});ca.push($n.panoTex);$n.billowTex&&ca.push($n.billowTex);vp.value=$n.panoTex;window.SKY=$n;var yp=Qm({canvas:Ye.domElement}),{camera:Ke,controls:sf,heroFov:wp,HORIZON:ux,applyHorizon:Ep,LOOKAT:cf,setCamMode:bp,restoreHero:lf,restoreDefault:Bp}=yp,ff=e=>(...t)=>(Aa.release(),e(...t));window.LOOKAT=ff(cf);window.restoreHero=ff(lf);window.restoreDefault=ff(Bp);var{COLLIDE:mo,groundY:fo,registerBox:Zm,registerLine:dx,buildGroundGrid:hx,collideCamera:Ip}=Jh({camera:Ke,grid:fa.island}),Af=ym({groundY:fo});window.COLLIDE=mo;window.groundY=fo;var cn=Xh({camera:Ke,controls:sf,groundY:fo,locked:()=>Oe.pending,canvas:Ye.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Aa.holds()||Ip(e)},fov0:wp(innerWidth/innerHeight),touchFirst:ua,onHeroKey:()=>{Aa.release(),lf()}});yp.bindFly(cn);var{FLY:fn,MOVE:Kl,fly:Cp,walk:Sp}=cn;await new Promise(e=>setTimeout(e,0));var as=k1({scene:Xe,camera:Ke,groundY:fo,still:Kc,lightTier:qe});window.LIFE=as;await new Promise(e=>setTimeout(e,0));var Pc=z1({scene:Xe,camera:Ke,groundY:fo,obstacles:mo,still:Kc,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!to?.busy&&Oc.state==="done"});window.SONGBIRD=Pc;window.MOVE=Kl;var Aa=_m({camera:Ke,canvas:Ye.domElement,FLY:fn,groundY:fo,trunk:()=>mo.trunk,moving:()=>cn.KEYS.w||cn.KEYS.a||cn.KEYS.s||cn.KEYS.d||!!(Kl.f||Kl.r),enabled:()=>Oc.state==="done"&&fn.on&&!Oe.pending,onChange:e=>document.body.classList.toggle("seated",e)});mt&&(window.OPENING=Oc,window.SEAT=Aa);var na=[],oi=[],Yl=[],jl,Mp=[],Jl=null,rs=oa({at:38,back:32}),Xl=oa({at:54,back:51}),Qp=oa(qe?{at:45,back:40}:{at:90,back:80}),Bn=qe&&Zn&&!ot.has("fulldetail")?[]:null,$s=qe&&Zn&&!ot.has("fulldetail"),ra=!qe&&Zn&&!(mt&&ot.get("mirrorlod")==="0")?[]:null,mx=[.003,.01],$l=ra?oa({at:1/0,back:-1/0}):null,uf=qe&&!ot.has("fullmeadow"),In=[],Sn=null,ni=null,Rp=Li(2.45,ia),{WIND:Bo,Wind:ls,Grass:rn,Cloth:wt}=km({islandTop:Rp,clothWorkerUrl:new URL("./cloth-worker.js?v="+Cn,import.meta.url).href,syncCloth:ot.has("syncCloth"),field:qe?[96,48]:[160,80]}),kp=mm({wind:()=>ls,collide:mo,treeDrop:ia.offsets[xe.nodes.tree],names:xe.substrings,build:on});await kp.ready();var{Tree:Qt,TREE_VOLUME:kc,CROWN:aa,LEAF_CUTOUT:Hl,LEAF_SHAPE_DECL:Nl,BARK_DECL:px,BARK_SHAPE:gx,BARK_GIRTH:vx,LEAF_SHAPE:ep,bleedLeafAtlas:tp,judgeTwigs:xx}=kp,yx=fetch("./tree-prune.bin?v="+on).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?gm(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),op={value:new At(.269,.1863,.1262)},cs=null,tn=sh(qe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),df={value:qe?.06:.25},ri={value:new Fe(qe?6:5,qe?60:38)},Gc={value:qe?.3:1},Tp={value:qe?2.04:1e3},hf={value:qe?.46:0};l0({near:Gc.value,far:df.value,from:ri.value.x,to:ri.value.y,feet:hf.value});var Fc=qe?ih({near:.6,far:.3,from:40,to:90}):null,Ir=qe?oa({at:80,back:65}):null,Dp=qe?oa({at:1/0,back:-1/0}):null,Zs=null;window.CROWN=aa;var Cr={level:{value:.02}};Rd(Ap,Cr.level);var Tc=new dt,zt=qc,_t={map:{value:null},matrix:{value:new st},size:{value:new Fe(2048,2048)},on:{value:0},lite:{value:qe&&!ot.has("fulldetail")&&!(mt&&ot.get("shlite")==="0")?1:0}},zp={value:0},Uc={value:1},mf={value:qe?.35:.25},Wc={c:{value:new j},h:{value:new j(1,1,1)}},nn={c:{value:new pt(0,0,1,0)},half:{value:new Fe(0,0)},hc:{value:new pt(0,0,1,0)},hh:{value:new Fe(0,0)}};function wx(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],s=e.x+1.75,i=e.z+4.387,a=s*n[0]+i*n[1],l=s*o[0]+i*o[1],u=t.max.y-t.min.y,h=Math.min(1,Math.max(0,(e.y-t.min.y)/u)),A=(g,y,b)=>{let r=Math.min(1,Math.max(0,(b-g)/(y-g)));return r*r*(3-2*r)},c=a/6.87,f=l/4.63,p=g=>Math.min(1.2,Math.max(-1.2,g)),d=-.16*(1-c*c)*A(.45,1,h)+.045*Math.sin(c*5.1+1.3)*A(.4,.62,h),v=.055*h*(.6+.4*Math.sin(c*2.3+.7))*p(f),m=.04*h*(.6+.4*Math.sin(f*2.9+2.1))*p(c),w=o[0]*v+n[0]*m+.018*Math.sin(e.y*1.7+a*.9)*h,B=o[1]*v+n[1]*m+.018*Math.sin(e.y*1.3+l*1.1)*h;return new j(w,d,B)}var Ex={value:yr.points.slice(0,-1).map((e,t)=>new pt(...e,...yr.points[t+1]))},bx=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ds}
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
  const float ISLAND_TOP = ${Rp.toFixed(2)};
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
`,np=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Bx=`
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
  #endif`,Ix="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Br(e,t,n=!1,o=[1,1,1],s=!1,i=!1,a=!1,l=null){let[u,h,A]=o.map(c=>c.toFixed(4));t==="tree"&&l&&(e.defines=Object.assign(e.defines||{},{[l.__define]:""})),e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=co()),c.uniforms.uWt=Bo.t,t==="blade"&&(c.uniforms.uWindMean=Bo.spd,c.uniforms.uGustDir=Bo.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&l)for(let[f,p]of Object.entries(l))f!=="__define"&&(c.uniforms[f]=p);c.uniforms.uMirror=zp,c.uniforms.uLod=Uc,c.uniforms.uLodFar=df,c.uniforms.uLodNear=Gc,c.uniforms.uLodFeet=hf,c.uniforms.uLodRamp=ri,c.uniforms.uWidenMax=Tp,c.uniforms.uMirrorKeep=mf,c.uniforms.uMirrorScale=mA,c.uniforms.uStepC=nn.c,c.uniforms.uStepHalf=nn.half,c.uniforms.uHouseC=nn.hc,c.uniforms.uHouseHalf=nn.hh,bo&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,bo.uniforms),c.vertexShader=Ts+Yr+c.vertexShader,c.fragmentShader=Ts+Yr+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=au+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=_1+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="petal"&&n&&(c.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+c.vertexShader),t==="petal"&&i&&(c.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.fragmentShader.replace("#include <map_fragment>",""),c.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.vertexShader,c.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+c.vertexShader),t==="blade"&&s&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&i&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=Wc.c,c.uniforms.uRootH=Wc.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=rn.uLean,c.uniforms.uGrassFlut=rn.uFlut,c.uniforms.uGrassTex=rn.uTex,c.uniforms.uGrassMin=rn.uMin,c.uniforms.uGrassSize=rn.uSize,c.uniforms.uTrunk=Qt.uTrunk,c.uniforms.uBranch=Qt.uBranch,c.uniforms.uTreeBase=Qt.uBase,c.uniforms.uTreeH=Qt.uHeight,c.uniforms.uFlutter=Qt.uFlutter,c.uniforms.uTreeC=Qt.uCentre,c.uniforms.uTreeW=Qt.uWidth,c.uniforms.uLeafScale=tn.uniforms.uLeafScale,c.uniforms.uShMatrix=_t.matrix,c.uniforms.uShMap=_t.map,c.uniforms.uShSize=_t.size,c.uniforms.uShOn=_t.on,c.uniforms.uShLite=_t.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,Af.uniforms),c.vertexShader=`#define HAS_PART
`+wm()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=zt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+np+c.vertexShader,c.fragmentShader=np+`uniform vec3 uBladeSun;
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Ex,c.uniforms.uRearEntryBounds={value:new pt(Math.min(...yr.points.map(f=>f[0]))-.6,Math.min(...yr.points.map(f=>f[1]))-.6,Math.max(...yr.points.map(f=>f[0]))+.6,Math.max(...yr.points.map(f=>f[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&bo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${TA}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=Do+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Bx}
         ${Ix}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),c.vertexShader=bx+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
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

        vBladeAlong=length(transformed*vec3(${u}, ${h}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${h};
        #endif
        transformed += _root3 / vec3(${u}, ${h}, ${A});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${u},${h},${A});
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
                 vec2 dsp = dspW / vec2(${u}, ${A});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${c0[0].toFixed(1)}, ${c0[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${A};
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
                 vec2 dsp = dspW / vec2(${u}, ${A});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Cx(e,t,n){let o=e.geometry,s=o.attributes._height,i=o.attributes.position;if(s&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,u=i.count,h=[];for(let v=0;v<8;v++){let m=t[v],w=t[v+1];h.push(m&&w?[m[0],m[1],w[0],w[1]]:[0,0,0,0])}let A=(v,m,w)=>{let B=Math.min(Math.max((w-v)/(m-v),0),1);return B*B*(3-2*B)},c=1/n.y,f=performance.now(),p=i.array,d=s.array;for(let v=0;v<u;v++){let m=p[v*3],w=p[v*3+1],B=p[v*3+2],g=l[0]*m+l[4]*w+l[8]*B+l[12],y=l[2]*m+l[6]*w+l[10]*B+l[14],b=Math.min(Math.max(d[v],0),1),r=1e3;for(let[k,_,L,F]of h){let D=L-k,z=F-_,N=Math.min(Math.max(((g-k)*D+(y-_)*z)/Math.max(D*D+z*z,1e-5),0),1),P=g-(k+N*D),H=y-(_+N*z);r=Math.min(r,Math.hypot(P,H))}let x=1-A(.3,1.05,r),E=b*.72*.78*x;b*=1-.78*x;let I=g+1.75014,C=y+4.38657,Q=I*.6436-C*.7654,R=-I*.7654-C*.6436,T=Math.max(Math.abs(Q)-6.45,0),M=Math.max(Math.abs(R)-4.26,0),S=1-A(.25,2.4,Math.hypot(T,M));E+=b*.72*.43*S,b*=1-.43*S,p[v*3+1]=w-E*c,d[v]=b}i.needsUpdate=!0,s.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${u} verts in ${(performance.now()-f).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let a=o.attributes.color;if(a&&a.array instanceof Float32Array){let l=new Uint8Array(a.count*a.itemSize);for(let u=0;u<l.length;u++)l[u]=Math.round(Math.min(Math.max(a.array[u],0),1)*255);o.setAttribute("color",new Ue(l,a.itemSize,!0))}}function Sx(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,s=o.attributes.position,i=n.array,a=new j,l=t.map(h=>{let A=new at;for(let[f,p]of Object.entries(o.attributes))A.setAttribute(f,p);A.setIndex(new Ue(i.subarray(h.start,h.start+h.count),1));let c=new dt;if(o.userData.meadowRepack&&h.min&&h.max)c.min.set(...h.min).divide(e.scale),c.max.set(...h.max).divide(e.scale);else for(let f=h.start;f<h.start+h.count;f++)c.expandByPoint(a.fromBufferAttribute(s,i[f]));return A.boundingBox=c,A.boundingSphere=c.getBoundingSphere(new io),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let h of Object.keys(o.attributes))o.deleteAttribute(h);let u=[e];for(let h=1;h<l.length;h++){let A=new Ce(l[h],e.material);A.name=e.name+"_c"+h,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),na.push(A),u.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),u}async function rp(e){let t=performance.now(),n=await dd(e,Vo);return mt&&(Ve.bake=Ve.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var ai=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));la.useWorkers?.(ai);var Zl=1,Mx=()=>{Zl++===0&&la.useWorkers?.(ai);let e=!0;return()=>{e&&--Zl===0&&la.useWorkers?.(0),e=!1}},_p=new MessageChannel,Lp=[];_p.port1.onmessage=()=>Lp.shift()();var en=()=>new Promise(e=>{Lp.push(e),_p.port2.postMessage(0)}),ef=0,Vo=async e=>{performance.now()-ef<4||(e&&Zt(e),await en(),ef=performance.now())},Ve={t0:cx};if(mt){let e=(t,n,o)=>{let s=t[n];s&&(t[n]=function(...i){let a=performance.now();Ve[o+"First"]||(Ve[o+"First"]=a),Ve[o+"N"]=(Ve[o+"N"]||0)+1;let l=s.apply(this,i);return l&&l.then?l.then(u=>(Ve[o+"Last"]=performance.now(),u)):l})};e(la,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ss=new gi().setMeshoptDecoder(la),sa=/island_world_phone/.test(dp)?new ea().setWorkerLimit(ai).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ye):null;sa&&(ss.setKTX2Loader(sa),sa.init());var ao=ot.get("fish")!=="0"?ru({scene:Xe,time:Bo.t,light:e=>$o(e,zt,_t,Kt)}):null,tf=[],Pl=[],to=null,Hc=await pp;pp=null;Zt({type:"stage",stage:"decoding"});Ve.fetched=performance.now();var Qx=mt&&ot.has("meadowrest")&&!nf&&!uf,Fp=()=>Promise.all([yi({url:sx,abs:hp,cache:"background"},()=>{}),Qx?yi({url:ix,abs:mp,cache:"background"},()=>{}):null]);async function ap([e,t],n){Ve.meadowFetched=performance.now();let o={rest:t,twins:t?0:uf?ml:65536,workerUrl:new URL("./meadow-worker.js?v="+Cn,import.meta.url).href,workers:n},s=nf?ss:new gi().register(i=>o.plugin=new xc(i,o));try{let i=await s.parseAsync(e,"./");return o.plugin&&(Ve.meadowDecode=Math.round(o.plugin.ms)),Ve.meadowParsed=performance.now(),i}finally{o.rest=null}}var Dc,is=Hc&&Fp();is&&is.catch(()=>{});Hc&&ss.parse(Hc,"./",async e=>{Hc=null,Ve.parsed=performance.now(),!nf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!ot.has("interior")&&!navigator.connection?.saveData&&(Dc=is.then(r=>ap(r,1)),Dc.catch(()=>{}),is=null),await ax,Zt({type:"stage",stage:"building",frac:0}),await en();let t=e.scene;e=null,L1(t,Je,ia);let n=t.getObjectByName(xe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,s=new Map;{let r=[];t.traverse(x=>{x.isMesh&&x.userData.lodOf!==void 0&&r.push(x)});for(let x of r){let E=s.get(x.userData.lodOf)||{};E[x.userData.lodLevel]=x.geometry.index,s.set(x.userData.lodOf,E),x.removeFromParent()}r.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let i=r=>{let x=r;for(;x.parent;)x=x.parent;return x},a=async r=>{if(!r.isMesh)return;let x=r.geometry.userData&&r.geometry.userData.quant;if(x&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let G=performance.now();for(let[K,O]of Object.entries(x)){let X=performance.now(),re=K==="POSITION"?"position":K==="TEXCOORD_0"?"uv":K.startsWith("TEXCOORD_")?"uv"+K.slice(9):K.toLowerCase(),ee=r.geometry.attributes[re];if(!ee)continue;let ce=ee.isInterleavedBufferAttribute?ee.data.array:ee.array;if(!(ce instanceof Int16Array))continue;if(sm.has(K)){r.geometry.setAttribute(re+"q",ee),r.geometry.deleteAttribute(re),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[re]={c:O.c.slice(),h:O.h.slice()};continue}let oe=ee.itemSize,$=ee.count,Z=new Float32Array($*oe),pe=ee.isInterleavedBufferAttribute?ee.data.stride:oe,ue=ee.isInterleavedBufferAttribute?ee.offset:0,le=O.c,me=O.h.map(he=>he/32767);for(let he=0;he<$;he+=16384){he&&await Vo();let ze=Math.min($,he+16384);for(let Le=he,Te=ue+he*pe;Le<ze;Le++,Te+=pe)for(let ie=0;ie<oe;ie++){let ge=ce[Te+ie];Z[Le*oe+ie]=le[ie]+me[ie]*(ge<-32767?-32767:ge)}}r.geometry.setAttribute(re,new Ue(Z,oe)),mt&&(Ve.dequantDetail=Ve.dequantDetail||[]).push([r.name,K,+(performance.now()-X).toFixed(1),ee.isInterleavedBufferAttribute?"IL":"BA"])}let W=r.material?.name;if(W===xe.materials.houseRoofBoards&&du(r.geometry.attributes.position),W===xe.materials.houseRoofBoards&&(od(r.geometry),td(r.geometry)),(W===xe.materials.houseRoofBoards||W===xe.materials.houseRoofEdgeTrim||W?.startsWith(xe.prefixes.housePlaster))&&ed(r.geometry.attributes.position),W?.startsWith(xe.prefixes.housePlaster)){let K=fd(r.geometry);mt&&K&&(Ve.posts=K),ld(r.geometry,Ue)}let V=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),mt&&(Ve.dequant=Ve.dequant||[]).push([r.name,Math.round(performance.now()-G),"sphere",Math.round(performance.now()-V)])}if(r.geometry.attributes._tree_id&&await im(r.geometry,i(r),Vo),r.name.startsWith(xe.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(xe.substrings.clothes)){let G=r.geometry.attributes.normal;if(G&&!(G.array instanceof Float32Array)){let W=new Float32Array(G.count*3);for(let V=0;V<G.count;V++)for(let K=0;K<3;K++)W[V*3+K]=G.getComponent(V,K);r.geometry.setAttribute("normal",new Ue(W,3))}}if(r.name.includes(xe.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let G=r.matrixWorld.elements,W=r.scale;r.geometry=cu(W,qe,(V,K)=>fo(G[0]*V/W.x+G[8]*K/W.z+G[12],G[2]*V/W.x+G[10]*K/W.z+G[14])-G[13])}r.name.includes(xe.substrings.clothes)&&Hd(r,fo),r.material?.name===xe.materials.pier&&(r.geometry.dispose(),r.geometry=Ld(qe)),r.material?.name===xe.materials.boat&&(r.geometry.dispose(),r.geometry=Md(qe));let E=r.material,I=E&&(E.emissiveMap||E.map)||null;I&&(I.colorSpace=Ao,r.userData.uniformPlaster=!!E?.name?.startsWith(xe.prefixes.housePlaster),E?.name?.startsWith(xe.prefixes.housePart)&&(I.anisotropy=Math.min(8,Ye.capabilities.getMaxAnisotropy()))),Xt.has("warp")&&E?.name?.startsWith(xe.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Tc.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let C=!!r.geometry.attributes.color,Q=!!E?.name?.includes(xe.substrings.bark),R=!!E?.name?.includes(xe.substrings.leaf),T=!!E?.name?.endsWith(xe.substrings.oil)&&(Q||R);T&&R&&!Xt.has("tree")&&(I=F1());let M=R,S=!M&&E&&E.name&&E.name.includes(xe.substrings.petal);if(r.name===xe.nodes.water){ni=am({renderer:Ye,camera:Ke,scene:Xe,memoryTier:qe,time:Bo.t,shadow:_t,boatWaterline:Ap,sun:zt,dev:mt&&ot.get("wdev")?ot.get("wdev").split(","):[],ground:bo,mirror:{MIRROR:zp,MIRROR_KEEP:mf,LOD:Uc,knobs:ut,applyBladeLod:f0,skip:In,leaf:tn,holdFrame:()=>(of&1)===1,lods:Ir||$l}}),Sn=ni.mesh,as.setRipples(ni.ripples),r.visible=!1;return}let k=new ft({map:I,vertexColors:M||Q?C:C&&!I,side:lt,fog:!0});k.name=E?.name||"",E?.name===xe.materials.pier&&Fd(k,Cr.level),E?.name===xe.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),E?.userData.tint&&k.color.setRGB(...E.userData.tint),E?.name===xe.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let _=E?.name===xe.materials.housePaintRetint||E?.name===xe.materials.houseRearDoor;if((_||E?.name?.startsWith(xe.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),xu(r.geometry.boundingBox,_)),E?.name===xe.materials.houseRearDoor){let G=r.geometry.attributes.uv;for(let W=0;W<G.count;W++)G.setX(W,1-G.getX(W));G.needsUpdate=!0}if(_&&Iu(k,zn[E.name===xe.materials.houseRearDoor?1:0]),(E?.name===xe.materials.boat||E?.name===xe.materials.rope)&&Td(k,r,E.name===xe.materials.rope),!I&&!C&&E&&k.color.copy(E.emissive&&E.emissive.getHex()?E.emissive:E.color),(S||M)&&(r.renderOrder=1),M&&(r.userData.treeCards=!0),Q&&(r.userData.treeBark=!0),M&&(k.alphaTest=.5,k.transparent=!1,C||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),I||console.warn("tree cards: no atlas texture in the GLB")),E?.name?.startsWith(xe.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let G=o1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0),k.onBeforeCompile=W=>{W.uniforms.uWindowSky=vp,W.uniforms.uSkyShift=$n.shift,W.uniforms.uSkyNear=$n.near,W.uniforms.uVisibleSun=qc,W.uniforms.uVisibleSunOn=af;let V=oc.materials[E.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new Fe(V.reflection,V.blur)},W.uniforms.uRoomPaint=Vc,W.uniforms.uDrape={value:G},W.uniforms.uRoomSettings={value:new Fe(V.interior||0,V.roomVariation||0)},W.uniforms.uBlindOpening={value:V.blindOpening||0},W.uniforms.uFrontDaylight={value:V.frontDaylight||0},W.uniforms.uRoomSun=zt,W.uniforms.uFrontGlazing={value:V.frontGlazing||0},W.uniforms.uSideCurtains={value:V.sideCurtains||0},W.uniforms.uGlazingLift={value:V.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Ri+x0+y0+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${Xt.has("house")?`{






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
            ${n1}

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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&$u(k,Je,j0,zt,_t,Do,Kt);let L=!!E?.name?.startsWith(xe.prefixes.houseChimney),F=!!E?.name?.startsWith(xe.prefixes.houseFlashing);(L||F)&&Su(k,Je,zt,_t,Do,Kt,F);let D=r.name.includes(xe.substrings.bench);D&&fu(k,zt,_t,Do,Kt);let z=!!E?.name?.startsWith(xe.prefixes.houseGarden);if(z&&Oi(k,zt,_t,Do,Kt,null,E.name===xe.materials.doorStep),E?.name?.startsWith(xe.materials.houseSillFlowers)&&(r.visible=!1),r.material=k,r.userData.basic=k,r.userData.oilTree=T,r.userData.keepPainted=z||D||L||F||r.userData.uniformPlaster||C&&!I||S||!T&&(Q||R),na.push(r),Lu(r.name,E?.name)){if(r.castShadow=!(qe&&(Q||r.name.includes(xe.substrings.clothes))),r.receiveShadow=!0,qe&&(Q||r.name.includes(xe.substrings.clothes))&&In.push(r),qe&&Q&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),qe&&r.name.includes(xe.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(xe.substrings.house)?(Zm(r,mo.pad,"house"),Aa.addOccluder(r)):r.name.includes(xe.substrings.bench)&&Zm(r,1.9),r.name.includes(xe.substrings.bench)){let G=new j(1,0,0).transformDirection(r.matrixWorld),W=new j(0,0,1).transformDirection(r.matrixWorld),V=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),K=r.geometry.attributes.position,O=new j,X=-1e9;for(let ee=0;ee<K.count;ee++)X=Math.max(X,O.fromBufferAttribute(K,ee).applyMatrix4(r.matrixWorld).y);let re=new Map;for(let ee=0;ee<K.count;ee++){if(O.fromBufferAttribute(K,ee).applyMatrix4(r.matrixWorld),O.y<X-.12)continue;let ce=O.clone().sub(V).dot(G),oe=Math.round(ce/.05),$=re.get(oe);(!$||O.y>$.y)&&re.set(oe,{a:oe*.05,y:O.y,f:O.clone().sub(V).dot(W)})}Pc.setPerch({c:V,along:G,front:W,bins:[...re.values()].sort((ee,ce)=>ee.a-ce.a)})}else r.name.includes(xe.substrings.clothes)&&dx(r,1.8);r.name.includes(xe.substrings.bench)&&Aa.addBench(r)}else r.receiveShadow=!0;if(T&&R&&(r.receiveShadow=!0),r.name===xe.nodes.meadow||r.parent?.name===xe.nodes.meadow){let fe=function(de,Be){let Re=1/0,je=1/0,Pe=1/0,Ze=-1/0,et=-1/0,ct=-1/0;for(let tt=de*3;tt<Be*3;tt+=3){let nt=Ie[tt],Lt=Ie[tt+1],Rt=Ie[tt+2];Re=Math.min(Re,nt),je=Math.min(je,Lt),Pe=Math.min(Pe,Rt),Ze=Math.max(Ze,nt),et=Math.max(et,Lt),ct=Math.max(ct,Rt)}return{min:[Re,je,Pe],max:[Ze,et,ct]}},G=i(r).getObjectByName(xe.nodes.meadowTable),W=G&&(G.geometry||G.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let V=r.geometry,K=V.userData||{};Zt({type:"stage",stage:"expanding"});let O=K.patterns||[],X={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},re=!!V.attributes.color,ee=X.root.count,ce=V.attributes.position.count,oe=performance.now();G.updateWorldMatrix(!0,!1);let $=(G.geometry?G:G.children[0]).matrixWorld,Z=new j,pe=O.map(de=>de.length/3),ue=O.map(de=>de.join()===uA?dA:de),le=Nu(V,r.scale,o,bo,ao?.footprint),me=uf,{fileStart:he,bph:ze,capacity:Le}=await Sh(X.cnt,X.ph,me,Vo),Te=new Int16Array(Le*4),ie=re?null:new Uint8Array(Le*3),ge=new Uint16Array(Le),ae=0,ne=new Uint32Array(ee+1),Ie=new Float32Array(ee*3);for(let de=0;de<ee;de++){(de&16383)===0&&de&&await Vo({type:"stage",stage:"expanding",frac:.6*de/ee});let Be=Math.round(X.root.getX(de)*32767),Re=Math.round(X.root.getY(de)*32767),je=Math.round(X.root.getZ(de)*32767);Z.set(Be,Re,je).divideScalar(32767).applyMatrix4($),Ie[de*3]=Z.x,Ie[de*3+1]=Z.y,Ie[de*3+2]=Z.z;let Pe=he[de+1]-he[de],Ze=ze[de];if(ne[de]=ae,ze[de]=Ze===65535?0:Ze,me&&ze[de]>=ml)continue;let et=le(Z.x,Z.y,Z.z,he[de],Pe,ze[de]/65535),ct=et?Pe:me?0:Pe&1;if(!ct)continue;let tt=et?Hu(Z.x,Z.y,Z.z,o,fo,V.attributes.position,he[de],r.scale):0,nt=Re+Math.round(tt*(32767/$.elements[5]));for(let Lt=0;Lt<ct;Lt++){let Rt=(ae+Lt)*4;Te[Rt]=Be,Te[Rt+1]=nt,Te[Rt+2]=je,Te[Rt+3]=et,ge[ae+Lt]=Ze}if(ie){let Lt=Math.round(X.col.getX(de)*255),Rt=Math.round(X.col.getY(de)*255),oo=Math.round(X.col.getZ(de)*255);for(let Ho=0;Ho<ct;Ho++)ie[(ae+Ho)*3]=Lt,ie[(ae+Ho)*3+1]=Rt,ie[(ae+Ho)*3+2]=oo}ae+=ct}ne[ee]=ae,he[ee]!==ce&&console.warn("meadow repack: vertex count mismatch",he[ee],ce);let Me=de=>ne[de+1]>ne[de]&&Te[ne[de]*4+3]!==0;{let de=new j,Be=new jt,Re=new j;$.decompose(de,Be,Re),Math.abs(Be.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Wc.c.value.copy(de),Wc.h.value.copy(Re)}V.attributes._height&&!V.attributes._height4&&(V.setAttribute("_height4",V.attributes._height),V.deleteAttribute("_height"));let Se={},Ne=de=>{let Be=de.isInterleavedBufferAttribute?de.data.array:de.array,Re=de.itemSize,je=de.isInterleavedBufferAttribute?de.data.stride:Re,Pe=de.isInterleavedBufferAttribute?de.offset:0,Ze=new Be.constructor(ae*Re);for(let et=0;et<ee;et++){let ct=ne[et+1]-ne[et];if(!ct)continue;let tt=ne[et]*Re,nt=he[et]*je+Pe;for(let Lt=0;Lt<ct;Lt++,tt+=Re,nt+=je)for(let Rt=0;Rt<Re;Rt++)Ze[tt+Rt]=Be[nt+Rt]}return new Ue(Ze,Re,de.normalized)},te=await Mh(V.attributes,ne,he,Vo,!me);if(te)Se.position=te.position;else for(let[de,Be]of Object.entries(V.attributes))Se[de]=ae<ce?Ne(Be):Be;me&&await Vo(),Se._root3q=new Ue(Te.subarray(0,ae*4),4,!0),Se._phase=new Ue(ge.subarray(0,ae),1,!0),ie&&(Se.color=new Ue(ie.subarray(0,ae*3),3,!0));let ye=(de,Be,Re)=>de.isInterleavedBufferAttribute?new gs(de.data,de.itemSize,de.offset+Be*de.data.stride,de.normalized):new Ue(de.array.subarray(Be*de.itemSize,Re*de.itemSize),de.itemSize,de.normalized),Ae=W.userData||{},ke=Nd(Se,ne,r.scale,$,Tp.value,ut),q=Ae.bladeChunks&&Ae.bladeChunks.length?Ae.bladeChunks:[{bladeStart:0,bladeCount:ee}],be=[];for(let de=0;de<q.length;de++){let Be=q[de],Re=Be.bladeStart+Be.bladeCount,{min:je,max:Pe}=fe(Be.bladeStart,Re),Ze=Be.max?[0,1,2].map(nt=>Math.max(Be.max[nt]-Pe[nt],je[nt]-Be.min[nt],0)):[1,1,1],et=Math.ceil(Be.bladeCount/4),ct=me?ne:he,tt=Be.bladeStart;for(;tt<Re;){let nt=tt,Lt=0;for(;nt<Re&&nt-tt<et;){let gt=ct[nt+1]-ct[nt];if(Lt+gt>65535)break;Lt+=gt,nt++}nt===tt&&(nt=tt+1);let Rt=1048576,oo=ke(tt,nt),{tileOf:Ho}=oo,fs=new Float64Array(nt-tt),Mn=0,da=0,As=0;for(let gt=tt;gt<nt;gt++)Me(gt)&&(fs[Mn++]=(Ho[gt-tt]*65536+ze[gt])*Rt+(gt-tt),da+=pe[X.pat.getX(gt)]||0,As+=ue[X.pat.getX(gt)]?.length||0);fs.subarray(0,Mn).sort();let An=new Uint16Array(da*3+As),Qn=new Float32Array(Mn),er=new Uint32Array(Mn),us=new Uint32Array(Mn),ha=da*3,ma=ne[tt],Yc=ne[nt],ds=0,hs=0,un=ha;oo.first=new Uint32Array(oo.groups[0].length+1).fill(Mn),delete oo.tileOf;for(let gt=0;gt<Mn;gt++){let Sr=tt+fs[gt]%Rt,jc=ze[Sr];for(;hs<=Ho[Sr-tt];)oo.first[hs++]=gt;let si=O[X.pat.getX(Sr)],Y=ne[Sr]-ma;for(let se=0;se<si.length;se++)An[ds++]=Y+si[se];Qn[gt]=Math.fround(jc/65535),er[gt]=ds;let J=ue[X.pat.getX(Sr)];for(let se=0;se<J.length;se++)An[un++]=Y+J[se];us[gt]=un}let{min:ms,max:pa}=fe(tt,nt);for(let gt=0;gt<3;gt++)ms[gt]-=Ze[gt],pa[gt]+=Ze[gt];be.push({vA:ma,vB:Yc,index:An,min:ms,max:pa,lodR1:Qn,lodEnd:er,slimEnd:us,whole:ha,cells:oo}),tt=nt}await Vo({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/q.length})}G.removeFromParent(),W.dispose(),Ve.meadow=performance.now(),console.info(`meadow repack: ${ee} blades, ${ae+" of "+ce+(me?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${be.length} sub-chunks (uint16) expanded in ${(performance.now()-oe).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let De=new j;r.matrixWorld.decompose(new j,new jt,De),k.vertexColors=!0,k.needsUpdate=!0,Br(k,"blade",!0,De.toArray(),!0,!0,!0);let Qe=[];be.forEach((de,Be)=>{let Re=new at;for(let[Ze,et]of Object.entries(Se))Re.setAttribute(Ze,ye(et,de.vA,de.vB));te&&te.paint(Re,de.vA,de.vB),Re.setIndex(new Ue(de.index,1)),de.index=null;let je=new dt;je.min.set(...de.min).divide(r.scale),je.max.set(...de.max).divide(r.scale),Re.boundingBox=je,Re.boundingSphere=je.getBoundingSphere(new io),Re.userData=V.userData;let Pe;Be===0?(Pe=r,r.geometry=Re):(Pe=new Ce(Re,r.material),Pe.name=r.name+"_c"+Be,Pe.userData=r.userData,Pe.castShadow=r.castShadow,Pe.receiveShadow=r.receiveShadow,r.parent.add(Pe),Pe.position.copy(r.position),Pe.quaternion.copy(r.quaternion),Pe.scale.copy(r.scale),na.push(Pe)),Qe.push(Pe),fr.push({mesh:Pe,c:de})}),V.dispose(),console.info(`blades: ${Qe.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:E?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===xe.nodes.meadowTable||r.parent?.name===xe.nodes.meadowTable){r.visible=!1;return}let N=(E?.name||"").startsWith(xe.prefixes.housePart);if(C&&!I&&!z&&!N){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new jt,G),Cx(r,yr.points,G),Br(k,"blade",!!r.geometry.attributes._height,G.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Sx(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(S){r.updateWorldMatrix(!0,!1);let G=new j;r.matrixWorld.decompose(new j,new jt,G);let W=await kA(r,Vo);if(W){if(k.map=null,k.transparent=!1,Br(k,"petal",!0,G.toArray(),!1,!0),Fc){let O=r.geometry.attributes._flower_root;Fc.attach(r,X=>{let re=Math.sin(O.getX(X)*12.9898+O.getZ(X)*78.233)*43758.5453;return re-Math.floor(re)})}let V=new ir({depthPacking:nr,side:lt});Br(V,"petal",!0,G.toArray(),!1,!0),V.customProgramCacheKey=()=>"petal-depth-v369a",r.customDepthMaterial=V,r.castShadow=!qe;let K=RA(r,W,!!Fc);K&&(oi.push(K),na.push(...K.meshes)),qe&&In.push(r,...K?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(r.parent&&r.parent.name===xe.nodes.island&&I&&!S){if(bo){let G=Gu(r,o,fa.island,Cr.level.value);$o(G.material,zt,_t,Kt,{leafy:!0}),Xe.add(G)}ao&&ao.sampleGround(r),mo.grid||setTimeout(()=>{mo.grid||hx(r)},1500)}else if(r.name===xe.nodes.tree||Q){let G=await rp(r);Qt.init(G),tf.push(r);{let K=r.geometry.attributes.position,O=G.min.y+.04*(G.max.y-G.min.y),X=0,re=0,ee=0;for(let ce=0;ce<K.count;ce++)K.getY(ce)<=O&&(X+=K.getX(ce),re+=K.getZ(ce),ee++);mo.trunk={x:ee?X/ee:Qt.cx,z:ee?re/ee:Qt.cz,r:2.2,top:Qt.base+.55*Qt.height},console.log(`tree: root (${mo.trunk.x.toFixed(2)}, ${mo.trunk.z.toFixed(2)}) from ${ee} verts, crown centre (${Qt.cx.toFixed(2)}, ${Qt.cz.toFixed(2)}), ${Qt.height.toFixed(1)} m tall`)}let W=Ml(r.geometry);Br(k,"tree",!1,[1,1,1],!1,!1,!1,W);let V=new ir({depthPacking:nr,side:lt});if(Br(V,"tree",!1,[1,1,1],!1,!1,!1,W),V.customProgramCacheKey=()=>"wood-depth-v166",Q&&qo(r.geometry,"_sroot")){let K=(O,X)=>{let re=O.onBeforeCompile;O.onBeforeCompile=ee=>{re&&re(ee),ee.uniforms.uCrownMask=aa.mask,ee.uniforms.uCrownBox=aa.box,ee.uniforms.uLeafKeep=tn.uniforms.uLeafKeep,ee.uniforms.uBarkFlat=op,ee.vertexShader=Nl+px+ee.vertexShader.replace("#include <project_vertex>",gx+vx+"#include <project_vertex>"),X&&(ee.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+dm+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+hm))}};K(k,!0),K(V,!1),V.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=V}else if(M){let G=await rp(r);Qt.init(G),tf.push(r);let W=Ml(r.geometry);Br(k,"tree",qo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W),T&&R&&tp(I);let V=k.onBeforeCompile;if(k.onBeforeCompile=K=>{if(V&&V(K),T){K.uniforms.uOilSun=zt,K.uniforms.uOilLive=Kt,K.uniforms.uCanopyC=kc.centers,K.uniforms.uCanopyR=kc.radii,K.uniforms.uCanopyRight=kc.right,K.uniforms.uCanopyDepth=kc.depth;let O=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,re=qo(r.geometry,"_leaf_pivot")?ep:"";re&&(K.uniforms.uCrownMask=aa.mask,K.uniforms.uCrownBox=aa.box,K.uniforms.uLeafKeep=tn.uniforms.uLeafKeep);let ee=qo(r.geometry,"_leaf_seed");K.vertexShader=X+(re?Nl:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+K.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${re}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${qo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             #include <project_vertex>`),K.fragmentShader=Do+O+H1+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+K.fragmentShader.replace("#include <map_fragment>",Hl).replace("#include <opaque_fragment>",`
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
#endif`)},T){let K=new ir({depthPacking:nr,map:I,alphaTest:.5,side:lt});Br(K,"tree",qo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,W);let O=K.onBeforeCompile;K.onBeforeCompile=X=>{O(X),qo(r.geometry,"_leaf_pivot")&&(X.uniforms.uCrownMask=aa.mask,X.uniforms.uCrownBox=aa.box,X.uniforms.uLeafKeep=tn.uniforms.uLeafKeep,X.vertexShader=Nl+X.vertexShader.replace("#include <project_vertex>",ep+`
#include <project_vertex>`)),X.fragmentShader=X.fragmentShader.replace("#include <map_fragment>",Hl)},K.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=K}k.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${C?"COLOR_0":"none"}, canopy ${Qt.height.toFixed(1)} m x ${Qt.uWidth.value.toFixed(1)} m`)}else r.name.includes(xe.substrings.clothes)&&(r.userData.shadowDynamic=!0,KA(k),wt.pending=r);let P=C&&!I&&!z&&!(E?.name||"").startsWith(xe.prefixes.housePart)||S,H=r.userData.uniformPlaster||L||F||D||z||M||P;H||$o(k,zt,_t,Kt,{wind:r.name===xe.nodes.tree||Q,turf:r.parent?.name===xe.nodes.island,glass:!!E?.name?.startsWith(xe.prefixes.houseWindow),roof:E?.name===xe.materials.roofPaint1||E?.name===xe.materials.roofPaint2,bark:Q,soft:r.name.includes(xe.substrings.clothes),stiff:qe&&r.name.includes(xe.substrings.clothes),skim:E?.name===xe.materials.boat||E?.name===xe.materials.pier,trim:E?.name===xe.materials.houseRoofEdgeTrim,houseCentre:new j(...j0.center),ground:r.parent?.name===xe.nodes.island?bo:null,bank:{level:Cr.level,time:Bo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:E?.name,cast:r.castShadow,receive:r.receiveShadow,response:M?"translucent canopy":P?"meadow":H?"authored sun/fill":"shared sun/fill"};let U=r.geometry.userData.lod&&s.get(r.geometry.userData.lod.id);U&&Ir?U.near?r.userData.lodPending={near:U.near,far:U.far||null}:U.far&&(r.userData.lod={near:r.geometry.index,far:U.far,on:"near"},Ir.add(r)):Bn&&!U&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=zl*3&&Bn.push(r),ra&&!P&&!M&&!S&&r.geometry.index&&r.geometry.index.count>=zl*3&&ra.push(r)},l=[];t.traverse(r=>{r.isMesh&&l.push(r)});let u=[],h=performance.now();for(let r=0;r<l.length;r++){let x=l[r];performance.now()-h>4&&(Zt({type:"stage",stage:"building",frac:r/l.length}),await en(),h=performance.now()),ef=performance.now();let E=performance.now();await a(x),mt&&u.push([x.name,Math.round(performance.now()-E)])}mt&&(Ve.visits=u.sort((r,x)=>x[1]-r[1]).slice(0,8)),Ve.visited=performance.now(),Xe.add(t),Yl.push(t),Oe.doors=(()=>{let r=t.getObjectByName(xe.nodes.house);return r?zn.map(x=>r.localToWorld(new j(...x.at))):[]})(),n&&(Oe.view=Lm(n,vt)),Oe.door=Oe.doors[0]||null;{let r=t.getObjectByName(xe.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let x=r.matrixWorld.clone().invert(),E=new j;as.setKeepOut((I,C)=>(E.set(I,r.matrixWorld.elements[13],C).applyMatrix4(x),E.x>-5.3&&E.x<8.32&&E.z>-8.18&&E.z<1.16))}}let A,c=!1;Oe.prefetch=()=>{if(c||ot.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;c=!0;let r=SA($s);A=caches.open("isola-world").then(async x=>{if(await x.match(r))return null;let E=await fetch(r,{priority:"low"});if(!E.ok)return null;let I=0,C=$s?2462296:2175484,R=await(E.body&&typeof TransformStream=="function"?new Response(E.body.pipeThrough(new TransformStream({transform(T,M){I+=T.byteLength,Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress||0,.55*Math.min(I/C,1))),M.enqueue(T)}}))):E).blob();return R.size!==($s?2462296:2175484)?null:(x.put(r,new Response(R)).catch(()=>{}),R)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Oe.load=async()=>{if(Oe.state!=="idle"||ot.has("nohouse"))return;Oe.state="loading",Oe.t0=performance.now();let r=Oe.T={};Oe.progress=0;let x=A;A=null;let E,I=ss;try{if(E=Mx(),$s){let Q=new ea().setWorkerLimit(ai).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ye);I=new gi().setMeshoptDecoder(la).setKTX2Loader(Q)}let{loadInterior:C}=await import("./interior-GJKCF46V.js");await C({approaching:x,yieldTask:en,THREE:Je,scene:Xe,loader:I,phone:$s,still:Fo,levelsWorker:ot.has("nolevels")?null:new URL("./simplify-worker.js?v="+Cn,import.meta.url).href,onProgress:Q=>{Oe.T===r&&Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress,Q))},root:t,collide:mo,memoryTier:qe,marks:r,lookat:cf,pose:ot.get("interior"),renderer:Ye,camera:Ke,fly:fn,clipAlso:[xe.nodes.meadow,xe.nodes.island],roof:{box:Tc,names:xe}}),Oe.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Oe.t0)} ms`),Oe.pending&&(_r().show("100%",null),window.HOUSE_WALK.enter())}catch(C){Oe.state="failed",_r().hide(),console.error("the house failed to load",C)}finally{Oe.pending&&(Oe.pending=!1,cn.releaseMovement()),E?.(),I!==ss&&I.ktx2Loader.dispose()}},ot.has("interior")&&Oe.load();let f=()=>{--Zl===0&&la.useWorkers?.(0),sa&&sa.dispose()},p=async()=>{let r=E=>Zt({type:"stage",stage:"warming",frac:E}),x;for(let E=0;E<2;E++)try{r(.035),x=await(Dc||(is||Fp()).then(I=>ap(I,ai)));break}catch(I){console.warn("meadow load",I),await Promise.allSettled([wi(hp),wi(mp)])}finally{Dc=is=null}if(f(),!x){Ah("The meadow could not load.");return}{r(.09);let E=x.scene;x=null,E.userData.terrainProfile!==ia.version&&console.warn("meadow: terrain profile "+E.userData.terrainProfile+" vs the core's "+ia.version);let I=[];E.traverse(C=>{C.isMesh&&I.push(C)});for(let C of I)await Vo(),await a(C);if(r(.19),ao&&ao.clearMeadow(E,pA),Ba(E,new Set),fr.length&&!ot.has("capture")){E.updateMatrixWorld(!0);let C=fr[0].mesh,Q=gA().filter(R=>R!==C.material).map(R=>wA(C,R));await A0(Je,Ye,Xe,E,Q,"meadow",null,R=>r(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Xe.add(E),Yl.push(E),Ve.meadowReady=performance.now(),QA().then(C=>{C&&console.info(`cache: ${C} old world file${C>1?"s":""} removed`)})}};{let r=await yx,x=null,E=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(x=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&qo(I.geometry,"_leaf_pivot")&&(E=I)}),x&&r&&vm(r,ta(x.geometry),E&&ta(E.geometry)))if(op.value.setRGB(...r.flat),cm(x.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),x.geometry.userData.pruned===(qe?"phone":"full")){if(Ve.treePrune={mode:"baked"},E){let I=Sl(E.geometry,"_leaf_seed");tn.attach(E,C=>I.getX(C),!0)}}else{let I=R=>xx(t,tn.keep,r,R==="off"?null:T=>{let M=r.unitOf1[T];return M!==65535&&(r.flags[M]&(R==="all"?1:2))!==0},Vo),C=new Map;for(let R of mt?Bc:[ut.treePrune])await en(),C.set(R,await I(R));await en(),cs=xm({data:r,bark:x,leaf:E,leafLod:tn,leafRows:E&&ta(E.geometry),judge:R=>C.get(R),keepFull:mt});let Q=cs.apply(ut.treePrune);Ve.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(x&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),E){let I=Sl(E.geometry,"_leaf_seed");tn.attach(E,C=>I.getX(C))}if(mt&&(window.CROWN_PRUNE=cs),x&&!x.castShadow){let I=ZA(x.geometry.attributes.position,Xr.trunk_base_world,10.5);I&&(Xe.add(I),In.push(I))}}Ve.twigs=performance.now(),await en();let d=D1(t,xe);if(d){if(Xt.has("warp"))for(let r of d.spots)r.add(wx(r,Tc));Pc.setRoof(d.spots,d.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===xe.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(xe.nodes.house),x=null;if(t.traverse(E=>{E.isMesh&&E.material?.name===xe.materials.doorStep&&(x=E)}),r){r.updateWorldMatrix(!0,!1);let E,I,C=[];r.traverse(z=>{z.material?.name?.startsWith(xe.prefixes.houseWindow)&&z.geometry.attributes.position.count===4&&C.push(z),z.material?.name===xe.materials.houseRearDoor&&(E=z),z.material?.name===xe.materials.housePaintRetint&&(I=z)}),qd(t,xe,r);let Q=GA(),R=UA(),T=new ar().setFromMatrix4(r.matrixWorld).invert();for(let z of[Q,R])Oi(z.material,zt,_t,Do,Kt,null,z===R),z.userData.houseWarp=!0,z.castShadow=!0,z.userData.keepPainted=!0,r.add(z),rs.add(z);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new ir({depthPacking:nr,side:lt});for(let z of[Q.material,Q.customDepthMaterial])gu(z,rn,Bo.t,T);nd(Je,E,z=>$o(z,zt,_t,Kt),I,r,C);let{w:M,d:S}=xr,k=r.localToWorld(new j(xr.x,0,xr.z)),_=new j(1,0,0).transformDirection(r.matrixWorld),L=new j(0,0,1).transformDirection(r.matrixWorld),F=new Fe(_.x,_.z).normalize();nn.c.value.set(k.x,k.z,F.x,F.y),nn.half.value.set(M/2+.06,S/2+.06),bo&&(bo.uniforms.uStoneFrame.value.copy(nn.c.value),bo.uniforms.uStoneHalf.value.set(M/2,S/2));let D=r.localToWorld(new j((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(nn.hc.value.set(D.x,D.z,F.x,F.y),nn.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),bo&&(bo.uniforms.uHomeFrame.value.copy(nn.hc.value),bo.uniforms.uHomeHalf.value.copy(nn.hh.value)),x){x.updateWorldMatrix(!0,!1);let z=x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone(),N=r.matrixWorld.clone().invert().multiply(x.matrixWorld),P=z.attributes.position,H=new j,U=new j,G=[],W=-1e9,V=1e9;for(let O=0;O<P.count;O+=3){let X=0,re=0;for(let ce=0;ce<3;ce++)H.fromBufferAttribute(P,O+ce).applyMatrix4(N),X+=H.x/3,re+=H.z/3;if(!(X>1.3&&X<3.16&&re>.62&&re<1.56)){G.push(O);continue}for(let ce=0;ce<3;ce++)U.fromBufferAttribute(P,O+ce).applyMatrix4(x.matrixWorld),W=Math.max(W,U.y),V=Math.min(V,U.y)}if(W>-1e8){let O=new at;for(let[oe,$]of Object.entries(z.attributes)){let Z=new $.array.constructor(G.length*3*$.itemSize);G.forEach((pe,ue)=>Z.set($.array.subarray(pe*$.itemSize,(pe+3)*$.itemSize),ue*3*$.itemSize)),O.setAttribute(oe,new Ue(Z,$.itemSize,$.normalized))}x.geometry.dispose(),x.geometry=O,V-=.23;let X=W-V,re=hu(M,X,S);re.applyMatrix4(new st().makeBasis(_,new j(0,1,0),L).setPosition(k.x,V+X/2,k.z)),re.applyMatrix4(x.matrixWorld.clone().invert());let ee=x.material.clone();Oi(ee,zt,_t,Do,Kt),mu(ee);let ce=new Ce(re,ee);ce.name="IQ_door_step_stone",ce.castShadow=x.castShadow,ce.receiveShadow=x.receiveShadow,ce.userData={...x.userData},ce.position.copy(x.position),ce.quaternion.copy(x.quaternion),ce.scale.copy(x.scale),x.parent.add(ce)}let K=zn.find(O=>O.tint&&O.frame===xe.materials.doorStep);if(K){let O=x.geometry.index?x.geometry.toNonIndexed():x.geometry,X=O.attributes.position,re=r.matrixWorld.clone().invert().multiply(x.matrixWorld),ee=new j,ce=[],oe=[];for(let $=0;$<X.count;$+=3){let Z=0,pe=0,ue=0,le=1e9;for(let he=0;he<3;he++)ee.fromBufferAttribute(X,$+he).applyMatrix4(re),Z+=ee.x/3,pe+=ee.y/3,ue+=ee.z/3,le=Math.min(le,ee.y);(Z>K.x[0]-.08&&Z<K.x[1]+.08&&ue>K.hinge[1]-.105&&ue<K.hinge[1]+.035&&le>K.y[0]-.025&&pe>K.y[0]+.01?oe:ce).push($)}if(oe.length){let $=me=>{let he=new at;for(let[ze,Le]of Object.entries(O.attributes)){let Te=new Le.array.constructor(me.length*3*Le.itemSize);me.forEach((ie,ge)=>Te.set(Le.array.subarray(ie*Le.itemSize,(ie+3)*Le.itemSize),ge*3*Le.itemSize)),he.setAttribute(ze,new Ue(Te,Le.itemSize,Le.normalized))}return he},Z=$(ce),pe=$(oe);for(let me of[Z,pe])me.computeBoundingSphere(),me.computeBoundingBox();O!==x.geometry&&O.dispose(),x.geometry.dispose(),x.geometry=Z;let ue=x.material.clone();ue.onBeforeCompile=x.material.onBeforeCompile,ue.customProgramCacheKey=x.material.customProgramCacheKey,ue.color.multiply(new At(...K.tint)),ue.name=x.material.name+"_frame";let le=new Ce(pe,ue);le.name="IQ_rear_door_frame",le.castShadow=x.castShadow,le.receiveShadow=x.receiveShadow,le.userData={...x.userData},le.position.copy(x.position),le.quaternion.copy(x.quaternion),le.scale.copy(x.scale),x.parent.add(le)}}}}}console.info("shadow-audit-v166 "+JSON.stringify(na.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(xe.nodes.island),x=new dt().setFromObject(r||t);rn.init(x)}if(window.S=Xe,window.RENDERER=Ye,window.CAM=Ke,window.CTRL=sf,window.PHYS={Wind:ls,Grass:rn,Tree:Qt,Cloth:wt,Part:Af},Gp(!0),Ve.halve0=performance.now(),qe){let r=[];u0(Xe,x=>r.push(x),ca);for(let x of r)xi(x,1024)&&await Vo()}Ve.halve=performance.now();let v=Bn&&Bn.length?qm(Xe,Bn):[],m=ra&&ra.length?Km(ra):null,w=r=>!!r.material?.name?.includes(xe.substrings.bark),B=r=>r.name===xe.nodes.island||r.parent?.name===xe.nodes.island||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===wt.mesh||r===wt.pending;if(Ir&&Zn&&!ot.has("fulldetail")){Zs=Ll(Fl(Xe,3e3,B));for(let{o:r}of Zs)w(r)&&(r.userData.keepThin=0)}jl=xA(na,xe),Mp=[...jl,...oi.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))];{let r=t.getObjectByName(xe.nodes.house);r&&(r.updateWorldMatrix(!0,!1),Jl=nl(r.matrixWorld))}Xe.traverse(r=>{let x=cc(r,xe);x&&Fo.add(r,x)});let g=Ba(Xe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...v.map(r=>r.geometry)]));if(console.info(`memory: ${(g/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ve.release=performance.now(),Xt.has("warp")){let r=Tc,x={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},E=C=>{Object.assign(C.uniforms,x);let Q=/uniform mat4 uShMatrix/.test(C.vertexShader)&&/vShCoord\s*=/.test(C.vertexShader);C.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},I=C=>{if(C.userData.warped)return;C.userData.warped=!0;let Q=C.onBeforeCompile,R=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(T,M)=>{Q&&Q(T,M),E(T)},C.customProgramCacheKey=()=>R()+"-warp",C.needsUpdate=!0};Xe.traverse(C=>{if(!(!C.isMesh||!C.userData.houseWarp)){for(let Q of Array.isArray(C.material)?C.material:[C.material])I(Q);C.castShadow&&(C.customDepthMaterial?I(C.customDepthMaterial):(C.customDepthMaterial=new ir({depthPacking:nr}),I(C.customDepthMaterial),C.userData.shadowStatic=!0))}})}let y=na.find(r=>r.userData.treeBark)?.material.map,b=NA(Xr.trunk_base_world,fo,y);if($o(b.material,zt,_t,Kt,{bark:!0}),b.castShadow=!0,b.userData.shadowStatic=!0,Xe.add(b),Fo.add(b,.05),rs.add(b),bo&&Xt.has("grass")){let r=Uu(fo,rn,o,ao?.footprint,fa.island);$o(r.material,zt,_t,Kt,{leafy:!0}),Xe.add(r),Fo.add(r,cc(r,xe));let x=o&&Wu(fo,rn,o,qe);x&&($o(x.material,zt,_t,Kt,{turf:!0}),Xe.add(x),Qp.add(x),Fo.add(x,cc(x,xe)));{let E=cd(fo,Cr.level.value,(I,C,Q)=>_s(I,C,o,ao?.footprint)<Q,qe);$o(E.material,zt,_t,Kt),Xe.add(E),Fo.add(E,.05),qe&&In.push(E)}{let E=M1(fo,{level:Cr.level,time:Bo.t},qe);$o(E.material,zt,_t,Kt,{leafy:!0}),Xe.add(E),E.userData.lod={near:E.geometry.index,far:new Ue(new E.geometry.index.array.constructor(0),1),on:"near"},Xl.add(E),In.push(E);let I=Q1(fo,{level:Cr.level},qe);I.userData.lod={near:I.geometry.index,far:E.userData.lod.far,on:"near"},Xe.add(I),Xl.add(I),In.push(I)}}if(Xt.has("tree")){let[r,x,E,I]=await Promise.all([fetch("./tree-grown.bin?v="+on).then(k=>k.arrayBuffer()).then(Ju),fetch("./tree-masses.json?v="+on).then(k=>k.json()),fetch("./tree-paint-value.json?v="+on).then(k=>k.json()),new Dn().loadAsync("./tree-paint-value.png?v="+on)]);I.colorSpace=rr,I.minFilter=Pt,I.generateMipmaps=!1;let C=Xr.trunk_base_world,Q=r.cutY,R=null,T=null;if(Xe.traverse(k=>{if(k.userData.treeCards&&(R=R||k.material.map,k.visible=!1,k.castShadow=!1),k.userData.treeBark){T=T||k.material.map;let _=k.material,L=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(D,z)=>{L&&L(D,z),D.vertexShader=`varying float vCutY;
`+D.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),D.fragmentShader=`varying float vCutY;
`+D.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>F()+"-cut",_.needsUpdate=!0,k.castShadow=!1}}),!R){R=sa?await sa.loadAsync("./tree-leaf-atlas.ktx2?v="+on):await new Dn().loadAsync("./tree-leaf-atlas.webp?v="+on),R.flipY=!1,R.colorSpace=Ao,R.wrapS=R.wrapT=ps,R.needsUpdate=!0,tp(R);let[k,_]=r.treeBox;Qt.init(new dt(new j(...k),new j(..._))),mo.trunk&&(mo.trunk.x=C[0],mo.trunk.z=C[2])}let M=E.base,S={tex:I,box:new pt(M[0]+E.x0,M[1]+E.y0,1/(E.x1-E.x0),1/(E.y1-E.y0))};for(let k of ju({grown:r,atlas:R,barkMap:T,leafCutout:Hl,domes:x.masses,sun:zt,shadow:_t,shadowFrag:Do,tree:Qt,time:Bo.t,paint:S,trunk:{cutY:Q,uv:r.run,base:C},wind:ls,sceneSun:zt,sceneLive:Kt}))Xe.add(k)}(async()=>{Zt({type:"stage",stage:"warming"});let r=Promise.resolve(null);ao&&(r=ao.build().catch(M=>(console.error("station failed",M),null)));try{await p()}catch(M){console.error("meadow",M),Yn("The meadow could not load.");return}let x=await r;ao&&x&&(rs.add(ao.picnic),rs.add(ao.seat)),await en();try{await an.prepare(Xe,Ke)}catch(M){console.warn("compileAsync",M)}Ve.compiled=performance.now();let E=[];if(u0(Xe,M=>{!M.isDataTexture&&!M.isVideoTexture&&!M.isCubeTexture&&M.version&&M.image?.width&&M.image?.height&&M.image.complete!==!1&&E.push(M)}),await bA(Ye,E,M=>Zt({type:"stage",stage:"warming",frac:.415+.15*M})),Ve.uploaded=performance.now(),Ve.programs=await IA(Ye,en),Ve.bindings=performance.now(),!ot.has("capture")){let M=l.filter(S=>S.visible&&!S.isSkinnedMesh&&!S.geometry.userData.dynamic&&!Array.isArray(S.material)&&S.geometry.attributes.position?.count>=16e3);if(M.length){let S=k=>Zt({type:"stage",stage:"warming",frac:.565+.185*k});await A0(Je,Ye,Xe,new qt,M,"island",null,S).catch(k=>console.warn("island staging",k))}}Ve.staged=performance.now(),Zt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(M=>requestAnimationFrame(M));let I=performance.now();pf(),Ve.warm=[Math.round(performance.now()-I)],Zt({type:"stage",stage:"warming",frac:.94});let C=BA(Ye.getContext());if(wt.pending){let M=wt.pending;await wt.prepare(M,en),wt.pending=null;let S=$A(_=>$o(_,zt,_t,Kt));if(Xe.add(S),rs.add(S),qe&&(S.castShadow=!1,In.push(S)),!M.castShadow){let _=e1(wt);_&&(Xe.add(_),In.push(_))}let k=M.userData.lodPending;if(k&&Ir){M.userData.lodPending=null;for(let _ of["near","far"])k[_]&&(k[_]=wt.line.thin(k[_]));M.userData.lod={near:k.near,far:k.far,on:"near"},M.geometry.setIndex(k.near),Ir.add(M)}}await C,Zt({type:"stage",stage:"warming",frac:1}),await en(),Ve.warmed=performance.now(),d0(Xe,Ye,ca),setTimeout(()=>d0(Xe,Ye,ca),15e3),Ve.ready=performance.now(),!ot.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let M=document.querySelector("meta[name=rooms]")?.getAttribute("content");M&&!ot.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:M,fetchPriority:"low"}))},4e3),ao&&x&&import("./host-QPXGQFEA.js").then(({createSeat:M})=>{to=M({renderer:Ye,camera:Ke,scene:Xe,station:ao,sea:Sn,pano:$n.panoTex,onChange:S=>{as.setQuiet(S),S||(Ke.fov=fn.fov0,Ke.updateProjectionMatrix(),cn.releaseMovement(),cn.syncFromCamera())}}),mt&&(window.FISHSEAT=to),to&&ot.get("fish")==="seat"&&to.sit()}).catch(M=>console.warn("the fishing seat did not load",M)),ao&&mt&&(window.STATION=ao);let Q=(M,S)=>Math.round(Ve[S]-Ve[M]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ve;let R=document.getElementById("loading");if(R.style.opacity=0,setTimeout(()=>R.remove(),700),Zt({type:"ready"}),Np.ready(),Oc.ready(),mt&&ot.get("off")){let M=new Set(ot.get("off").split(","));if(M.has("post")&&Pp(!1),M.has("mirror")&&(ut.noMirror=!0),M.has("shadow")&&(Ye.shadowMap.enabled=!1),M.has("meadow"))for(let{mesh:S}of fr)S.visible=!1;M.has("tree")&&Xe.traverse(S=>{S.isMesh&&S.geometry.attributes._tree_id&&(S.visible=!1)}),M.has("water")&&Sn&&(Sn.visible=!1),console.info("off: "+[...M].join(", "))}if(ss.loadAsync("./fish.glb?v="+on).then(M=>{let S=null;M.scene.traverse(k=>{k.isMesh&&!S&&(S=k)}),S&&as.leap.setModel(S)}).catch(M=>console.warn("fish.glb did not load; no fish leaps",M)),m){for(let M of m)Fo.has(M.o)&&(M.corners=M.positions.slice());Ve.lightenPending=!0,Ym(m,{workerUrl:new URL("./simplify-worker.js?v="+Cn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:mx,moving:ra.filter(M=>M.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||M===wt.mesh||M===wt.pending)}}).then(M=>{Ve.mirrorFar=M;for(let S of m)S.o.userData.lod&&$l.add(S.o),S.corners&&(Fo.levelsOf(S.o,S.corners),S.corners=null);console.info("mirror levels (desktop): "+M.map(S=>`${S[0]} ${S[1]} -> ${S[2]}`).join("; ")+` in ${M[0]?M[0][3]:0} ms`)},M=>console.warn("mirror levels failed; the mirror keeps every triangle",M)).finally(()=>{Ve.lightenPending=!1})}let T=()=>{if(!Zs)return;let M=Fl(Xe,3e3,k=>B(k)||Zs.some(_=>_.o===k)).filter(k=>k.geometry.attributes.position.array),S=wt.mesh?.userData.lod?[wt.mesh]:[];jm([...Zs,...Ll([...M,...S])],{workerUrl:new URL("./simplify-worker.js?v="+Cn,import.meta.url).href,each:k=>{k.o.userData.lod.fine&&Dp.add(k.o),Fo.has(k.o)&&Fo.levelsOf(k.o,k.positions)}}).then(k=>{Ve.eyeLevels=k,console.info("eye levels (phone): "+k.map(_=>_.join(" ")).join("; ")+` in ${k.ms} ms`)},k=>console.warn("no eye levels; the near ones stay",k))};if(Bn?.length||T(),Bn&&Bn.length){Ve.lightenPending=!0;let M=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;Vm(Bn,v,{workerUrl:new URL("./simplify-worker.js?v="+Cn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([M])}).then(S=>{Ve.lightened=S;for(let k of Bn)k.userData.lod&&(Ir.add(k),Fo.levelsOf(k));console.info("lightened (phone): "+S.map(k=>`${k[0]} ${k[1]} -> ${k[2]} near / ${k[3]} far tris`).join("; ")+` in ${S[0]?S[0][4]:0} ms`)},S=>{console.warn("lightening failed; the phone keeps every triangle",S),Ba(Xe,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{Ve.lightenPending=!1,Ve.lighten=performance.now(),T()})}if(sn.readyAt||(sn.readyAt=performance.now()),qe){let M=new Co,S=new st,k=new io;wt.seen=()=>{let _=wt.mesh;return!_||_.castShadow||!_.visible?!!_&&_.castShadow:(_.geometry.boundingSphere||_.geometry.computeBoundingSphere(),k.copy(_.geometry.boundingSphere).applyMatrix4(_.matrixWorld),k.radius+=1,S.multiplyMatrices(Ke.projectionMatrix,Ke.matrixWorldInverse),M.setFromProjectionMatrix(S),M.intersectsSphere(k))}}ot.get("tier")==="phone"&&ln.wholeLadder()})()},e=>{wi(ql),console.error("island_world.glb failed to parse",e),Yn("The island could not load.")});var Hp=!0,an=em({renderer:Ye,samples:mt&&+ot.get("msaa")||(qe&&!rf?4:2),halfKuwahara:!1});gp=!0;EA(an.target);mt&&(window.POST=an);var Np=jh({renderer:Ye,scene:Xe,extraTextures:ca,build:Cn,overlay:ot.has("stats"),tier:()=>({memory:qe,touch:document.body.classList.contains("touch"),applied:sn.applied,ladderOn:sn.on}),load:()=>Ve,targets:()=>{let e=Ye.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...an.targets()),Sn){let n=Sn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ei.light&&ei.light.shadow.map&&t.push({name:"shadow",w:ei.light.shadow.mapSize.x,h:ei.light.shadow.mapSize.y,bpp:8}),Nc.cache&&t.push({name:"shadow cache",w:Nc.cache.width,h:Nc.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Bo.on=!1);Bp();function Pp(e){Hp=e}var{SUN:ei,placeSun:Rx,setLiveLight:Gp,updateShadowMapSize:kx,updateShadowUniforms:Tx}=Em({scene:Xe,oilSun:zt,plasterLive:Kt,visibleSunOn:af,shadow:_t,knobs:ut}),Nc=bm({renderer:Ye,light:ei.light,knobs:ut});mt&&(window.SHADOW_CACHE=Nc);{let e=Ye.shadowMap,t=e.render,n=Qt,o=new Fe,s=n.uBranch.value.map(()=>new Fe);e.render=function(...i){if(!(qe&&ut.shadowHold&&ut.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=n.uFlutter.value,l=[yt.heave.value,yt.roll.value,yt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((u,h)=>{s[h].copy(u),u.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((u,h)=>u.copy(s[h])),n.uFlutter.value=a,[yt.heave.value,yt.roll.value,yt.pitch.value]=l}}}if(mt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:St,camera:Ke,FLY:fn,setCamMode:bp,restoreHero:lf,LOOKAT:cf,HOME_DROP:xp,postMat:an.material,Wind:ls,WIND:Bo,placeSun:Rx,HORIZON:ux,applyHorizon:Ep,COLLIDE:mo,groundY:fo,windowVariants:oc,TERRAIN_PROFILE:ia,setPainterly:Pp,setLiveLight:Gp,VISIBLE_SUN:qc,BUILD:Cn})}var Dx=document.getElementById("fps"),Gl=0,Ul=performance.now(),ti=performance.now(),os=0,zc=0,ns=ua;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ti=performance.now()},{passive:!0});var sp=0,Wl=performance.now(),Ol=new j;function Up(){if(!Oe.door||Oe.state==="ready"||Oe.pending||ot.has("nohouse"))return;Ke.getWorldDirection(Ol);let e=!1;for(let t of Oe.doors){let n=t.x-Ke.position.x,o=t.z-Ke.position.z,s=Math.hypot(n,o);s>30||Math.abs(Ke.position.y-t.y)>3||(Oe.state==="idle"&&s<20&&Oe.prefetch(),s<4.5&&n*Ol.x+o*Ol.z>.35*s&&(e=!0))}Oe.byDoor=e,e?_r().show(Oe.state==="failed"?"try again":AA.in,()=>{fn.on||bp("fly"),cn.releaseMovement(),Oe.pending=!0,_r().show("0%",null),Oe.state==="failed"&&(Oe.state="idle"),Oe.load()}):_r().hide()}var _c=CA(Ye.getContext()),ip={position:new j,rotation:new jt,projection:new st,w:0,h:0,remember(){this.position.copy(Ke.position),this.rotation.copy(Ke.quaternion),this.projection.copy(Ke.projectionMatrix),this.w=Ye.domElement.width,this.h=Ye.domElement.height},unchanged(){return this.w===Ye.domElement.width&&this.h===Ye.domElement.height&&this.position.distanceToSquared(Ke.position)<1e-8&&1-Math.abs(this.rotation.dot(Ke.quaternion))<1e-10&&this.projection.equals(Ke.projectionMatrix)}};Ye.setAnimationLoop(e=>{if(!Ve.ready)return;let t=_c.ready(),n=performance.now(),o=Oe.pending&&Oe.state==="loading";if(o&&(_r().show(Math.min(99,Math.round(100*Oe.progress))+"%",null),(!t||!ln.resizePending)&&ip.unchanged()&&(_c.slow||Oe.view?.covered(Ke)))){zc=os=0,Wl=n;return}cn.active()&&(ti=n);let s=!(to&&to.busy)&&n-ti>(ns?2e4:2e3),i=ut.dragFps!==!1&&n-ti<400,l=s&&window.HOUSE_WALK?.cat?.inAction()?ns?1e3/30:1e3/60:ns?1e3/20:1e3/30,u=o?1e3/12:s?l:ns&&!i?1e3/30:0;if(mt&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(n-ti),touch:ns}),e>0||(e=n),u||(os=0),u){if(e<os-4)return;os=e-os>u?e+u:os+u}let h=performance.now(),A=zc?e-zc:h-Wl;zc=e;let c=A/1e3,f=Math.min(c,s?1/15:1/30),p=Math.min(c,.1);sn.on&&sn.readyAt&&h-sn.readyAt>3e3&&!s&&!o&&ln.tierStep(A,h,ns?40:20),sn.readyAt&&Np.frame(A),Wl=h,Bo.on&&(sp+=f,ls.step(f),rn.step(f),Qt.step(f),wt.step(f)),Bo.t.value=sp,$n.update(p),as.update(p),Pc.update(p),t&&Wp(),to&&to.busy?to.tick(p):(fn.on?Cp(p):Sp(p),Up(),Aa.tick(p)),Af.update(Ke.position,h/1e3),h-Ul>=500&&(Dx.textContent=`${Math.round(Gl*1e3/(h-Ul))} fps \xB7 wind ${ls.U.toFixed(1)} m/s`,Gl=0,Ul=h),!fn.on&&!(to&&to.busy)&&(sf.update(),Ip(null)),to&&to.near(Ke.position),t&&(Gl++,pf(e),Oe.state==="loading"||Oe.state==="idle"&&Oe.byDoor?(ip.remember(),_c.submitted()):_c.clear())});var Lc=!0,cp=-1,lp=0,of=0;function Wp(){ln.resizeForFrame()&&(Ke.aspect=innerWidth/innerHeight,fn.fov0=wp(Ke.aspect),to?.busy||(Ke.fov=fn.fov0),Ep())}function pf(e=performance.now()){ln.resizePending&&Wp(),window.HOUSE_WALK?.cat?.advance(e),cs&&ut.treePrune!==cs.mode&&cs.apply(ut.treePrune),of++;let t=.5*Ye.domElement.height*Math.abs(Ke.projectionMatrix.elements[5]),n=tn.update(Math.hypot(Ke.position.x-Qt.cx,Ke.position.z-Qt.cz),t);if(tn.main(),qe){Fc.update(Ke);let l=Ir.update(Ke),u=performance.now();(ut.shadowHold&&ut.shadowEveryFrame!==!0?l||Math.abs(n-cp)>.05||u-lp>4e3:ut.shadowEveryFrame!==!1||(of&1)===1)&&(Lc=!0,cp=n,lp=u),Ye.shadowMap.autoUpdate=!1,Ye.shadowMap.needsUpdate=Lc,Lc=!1}rs.update(Ke)&&(Lc=!0),ut.eyeLevel!==!1&&($l||Dp)?.eye(Ke,t,ut.eyePx),Qp.update(Ke),Xl.update(Ke);for(let l of oi)l.update(Ke);ni&&ni.updateCamera(Ke,Cr.level,to?.busy,to&&ao.SEAT),kx(),Tx(),kd(Bo.t.value),Uc.value=ut.lodOff?0:1,ut.mirrorKeep!==void 0&&(mf.value=ut.mirrorKeep),f0(Ke,1,Uc.value>=.5,ut.lodRangeOff);let o=window.HOUSE_WALK,s=(o?o.byClosedWall:Oe.byDoor)&&ut.doorView!==!1&&Oe.view,i=ut.roomView!==!1&&o?.windows,a=to?.seated&&!qe&&Ye.shadowMap.autoUpdate&&ut.bankShadows!==!1&&Bm(Ke,zt.value,Qt);try{if(a)for(let u of tf)u.castShadow&&(Pl.push(u),u.castShadow=!1);let l=ut.sightLines===!1?null:jl;s&&s.begin(Ke,Sn,fr,oi,l),i&&i.begin(Ke,o.doors,Ye.shadowMap,Yl,Sn,fr,oi,ut.roomInMirror?null:In,ut.roomRanges!==!1,l,Oe.view),Hp?an.render(Xe,Ke,ut):Ye.render(Xe,Ke)}finally{for(;Pl.length;)Pl.pop().castShadow=!0;fx(),i&&i.end(),s&&s.end()}}window.RENDER_ONCE=pf;mt&&(window.BODIES=Fo);window.STEP=e=>{fn.on?Cp(e):Sp(e),Up()};window.HOUSE=Oe;fp();
