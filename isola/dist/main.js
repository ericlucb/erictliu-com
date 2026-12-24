import{$ as A0,C as sr,D as i0,E as c0,F as cA,G as lA,H as fA,I as AA,J as uA,K as dA,L as l0,M as hA,N as mA,O as vi,Q as pA,S as gA,U as f0,V as vA,W as xA,X as yA,Y as wA,_ as ga,a as xe,aa as xi,b as Et,ba as u0,c as kr,ca as EA,d as oA,da as bA,ea as yi,f as vo,fa as BA,ga as wi,h as No,i as io,j as hn,n as mi,o as mn,p as nA,q as pi,r as rA,s as aA,t as ar,u as ma,v as pa,w as kn,x as xt,y as iA,z as Tr}from"./chunk-MBVTMG3E.js";import{a as gi,b as s0,c as sA}from"./chunk-IJ7MPS7P.js";import{$ as Ct,$a as Yf,A as Bo,Aa as Ft,Ab as Zf,B as ha,Ba as li,C as Zn,Ca as fi,D as Bf,Da as Io,Db as eA,E as If,Ea as Fo,F as Cf,G as Sf,Ga as Uf,H as Mf,Ha as Ai,Hb as tA,I as Qf,Ia as nr,Ib as a0,J as Rf,Ja as Ot,Jb as Ze,K as kf,Ka as Wf,L as o0,La as Of,M as Tf,Ma as us,Na as qf,Oa as ds,S as er,Sa as Ho,T as tr,U as fo,V as Df,W as zf,Wa as Vf,X as _f,Xa as Kf,Z as Lf,_ as Ff,a as Cr,aa as Ne,ab as n0,b as Sr,ba as or,bb as jf,c as mf,cb as Jf,d as pf,db as ui,ea as pt,eb as Xf,f as t0,fa as Rr,g as it,ga as Hf,gb as di,h as gf,ha as Yt,hb as Pt,i as vf,ia as j,ib as r0,j as xf,ja as vt,k as yf,ka as so,l as wf,la as ii,m as Ef,ma as rt,mb as rr,n as As,o as Qn,oa as ci,pa as lt,q as Mr,ra as ct,sa as Nf,t as Ht,ta as Ue,ua as Pf,v as si,va as ze,w as ao,wa as nt,x as bf,xa as Ce,xb as $f,y as Qr,yb as hi,z as Ko,za as Gf,zb as Rn}from"./chunk-VSMEHJLT.js";import"./chunk-WOT6VMZA.js";function IA(e,t,n=!0){let o=e.geometry,a=o.attributes._flower_root,c=o.index;if(!a||!c)return null;let s=[],i=[],u=new Map,x=o.attributes.position,A=new j;for(let w=0;w<c.count;w+=3){let b=c.getX(w),d=Math.floor(a.getX(b)/12)*128+Math.floor(a.getZ(b)/12),r=u.get(d);r||(r={box:new vt,indices:[],ordinal:[],far:[],starts:[]},u.set(d,r));let v=t?.get(b);if(v){for(let m=0;m<v.length;m+=3)i.push(w),r.starts.push(w);r.far.push(...v),s.push(...v)}r.ordinal.push(w);for(let m=w;m<w+3;m++){let E=c.getX(m);r.box.expandByPoint(A.fromBufferAttribute(x,E)),r.indices.push(E)}}if(u.size<2)return null;let l=s.length?Uint32Array.from(i):null;l&&o.setIndex(new Ue(new c.array.constructor(s),1));let f=e.matrixWorld.getMaxScaleOnAxis(),p=[];for(let[w,b]of u){let d=new nt;for(let[I,C]of Object.entries(o.attributes))d.setAttribute(I,C);let r=b.indices.length,v=new c.array.constructor(r+b.far.length);v.set(b.indices),v.set(b.far,r),d.setIndex(new Ue(v,1)),d.setDrawRange(0,r),d.boundingBox=b.box,d.boundingSphere=b.box.getBoundingSphere(new so);let m=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);d.boundingSphere.radius=(m.length()*.5+.52)/f;let E=new Ce(d,e.material);E.name=e.name+"_field_"+w,E.position.copy(e.position),E.quaternion.copy(e.quaternion),E.scale.copy(e.scale),E.updateMatrix(),E.matrixAutoUpdate=!1,E.customDepthMaterial=e.customDepthMaterial,E.castShadow=e.castShadow,E.receiveShadow=e.receiveShadow,E.renderOrder=e.renderOrder,E.userData=e.userData,e.parent.add(E);let B=b.box.clone().applyMatrix4(e.matrixWorld);p.push({mesh:E,ordinal:Uint32Array.from(b.ordinal),offset:r,region:B,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function y(w,b){let d=0,r=w.length;for(;d<r;){let v=d+r>>>1;w[v]<b?d=v+1:r=v}return d*3}function g(w){let b=n?o.drawRange.count:1/0,d=w.position.distanceTo(h.center)>h.radius+21;e.visible=d,d&&l&&o.setDrawRange(0,y(l,b));for(let r of p){let{mesh:v,ordinal:m,offset:E,region:B,far:I}=r;if(d){r.small=!!I,v.visible=!1;continue}r.small=I&&B.distanceToPoint(w.position)>(n?r.small?10:13:r.small?15:19);let C=y(r.small?I:m,b);v.geometry.setDrawRange(r.small?E:0,C),v.visible=C!==0}}return{meshes:p.map(w=>w.mesh),update:g}}var hs=2*Math.PI,{sin:Yo,cos:va}=Math,Dr=e=>e-Math.floor(e),xa=e=>Math.min(1,Math.max(0,e));function Gp(e){let t=atob(e),n=new Uint8Array(t.length);for(let c=0;c<t.length;c++)n[c]=t.charCodeAt(c);let o=new Float32Array(n.buffer),a=[];for(let c=0;c<o.length;c+=8)a.push({x:o[c],y:o[c+1],z:o[c+2],n:o[c+3],dx:o[c+4],h:o[c+5],dz:o[c+6],yellow:o[c+7]<0?void 0:o[c+7]>0});return a}async function CA(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,a=Gp(n.userData.plants),c=new j,s=e.matrixWorld.clone().invert(),i=a.length*86,u=new Float32Array(i*3),x=new Float32Array(i*3),A=new Uint16Array(i*2),l=new Uint16Array(i),f=new Uint8Array(i),p=new Uint8Array(i),h=new Uint8Array(i),y=new Uint32Array(a.length*3*80),g=0,w=0,b=0;function d(v,m,E){y[w++]=v,y[w++]=m,y[w++]=E}for(let v of a){let oe=function(te,ye,ue,ke,O,Ae,Be,ie){let ve=g++;return c.set(te,ye,ue).applyMatrix4(s),u[ve*3]=c.x,u[ve*3+1]=c.y,u[ve*3+2]=c.z,x[ve*3]=m,x[ve*3+1]=E,x[ve*3+2]=B,A[2*ve]=Math.round(65535*xa(Ae)),A[2*ve+1]=Math.round(65535*xa(Be)),l[ve]=Math.round(65535*xa(ke)),f[ve]=O,h[ve]=_,p[ve]=Math.round(255*xa(ie/1.5)),ve},Z=function(te,ye,ue,ke,O){let Ae=oe(te,ye,ue,ke,0,0,O,.74);oe(te,ye,ue,ke,0,1,O,1.08),$>=0&&(d($,$+1,Ae),d(Ae,$+1,Ae+1)),(O===0||O===.61||O===.95||O===1)&&ee.push(Ae),$=Ae},ge=function(te,ye,ue,ke,O,Ae,Be,ie){let ve=va(te),Re=Yo(te),Me=ye*ve-ue*Re,De=ye*Re+ue*ve,Xe=Me*de+ke*le;return oe(X+G*(R*Xe-M*De),q+G*(ke*de-Me*le),Y+G*(M*Xe+R*De),1,O,Ae,Be,ie)};b&&!(b%32)&&await t(),b++;let{x:m,y:E,z:B}=v,I=Dr(Yo(21.92*m+43.17*B)*31415.926),C=Dr(I*23.47),S=Dr(I*137.16),Q=Dr(I*317.13)*hs,R=va(Q),M=Yo(Q),k=Yo(1.13*m+.62*B)*Yo(.84*B-.45*m),N=I<.1+.15*Math.max(0,k)?3:I>.96+.1*Math.min(0,k)?4:v.yellow??C>.5?2:1,L=N===4,z=N===2,F=N===3,T=v.n&&v.h/v.n>.13&&v.h/v.n<.65,P=(T?v.h/v.n:.32+.1*C)*(.96+.28*(S-.42)+.068*k+(L?.19:z?-.04:F?-.08:0)),G=(.046+.018*C)*xa(P*3.8+.14)*(L?.66:F?.77:z?.87:1),_=Math.round(255*xa(P*2.45)),H=T?Math.min(.76,.57*P/Math.max(.001,Math.hypot(v.dx,v.dz)/v.n)):0,U=T?v.dx*H/v.n:.07*R,W=T?v.dz*H/v.n:.07*M,V=(L?.07:.022)+.012*C,X=m+U+R*V,q=E+P,Y=B+W+M*V,ce=g,fe=[],ee=[];o.set(ce,fe);let $=-1;for(let te of[0,.32,.61,.82]){let ye=te*te,ue=te*(1.16-.16*te),ke=L?.028*ye:V*ye,O=m+U*ue+R*ke,Ae=E+te*P,Be=B+W*ue+M*ke;if(Z(O,Ae,Be,ye,te),te===0||te>.7)continue;let ie=Q+(te<.5?2.56:-.42)+S*.8,ve=va(ie),Re=Yo(ie),Me=(te<.5?.096:.072)*(.71+.49*C),De=(ut,dt,no,ro)=>oe(O+(ve*ut-Re*dt)*Me,Ae+no*Me,Be+(Re*ut+ve*dt)*Me,ye,6,.5+dt*1.98,ut,ro),Xe=De(0,0,0,.67),qe=De(.51,-.24,.37,.87),et=De(.52,0,.31,1.18),We=De(.55,.22,.4,.74),Ve=De(1,0,.73+S*.19,1.21);fe.push(Xe,qe,Ve,Xe,Ve,We),d(Xe,qe,et),d(Xe,et,We),d(qe,Ve,et),d(et,Ve,We)}L&&(Z(X-.073*R,q+.002,Y-.073*M,.86,.91),Z(X-.046*R,q+.026,Y-.046*M,.96,.95),Z(X-.022*R,q+.014,Y-.022*M,.995,.98)),Z(X,q,Y,1,1);for(let te=1;te<ee.length;te++){let ye=ee[te-1],ue=ee[te];fe.push(ye,ye+1,ue,ue,ye+1,ue+1)}let me=L?1.85+.28*C:.108+.5*Dr(I*52.1),de=va(me),le=Yo(me),pe=ge(0,0,0,-.145,7,.5,0,.68),Te=g;for(let te=0;te<5;te++)ge(te*hs/5,.306,0,.066,7,te/4,1,.89+.19*Yo(te*3+Q));for(let te=0;te<5;te++)d(pe,Te+te,Te+(te+1)%5);let _e=L||z||F?5:8,Le=L?1.25:z?.71:F?.28:.31+.12*S,ae=ge(0,0,0,0,N,.5,0,.73),he=[];for(let te=0;te<_e;te++){let ye=I*hs+hs*te/_e,ue=.91+.167*Dr(I*27+9.13*te),ke=(F?.335:L?.548:z?.5:.271)*ue,O=Le*(.77+.47*Dr(te*4.31+17*I)),Ae=.99+.161*va(ye+Q-.45)+.103*Yo(te*71.3+I),Be=(qe,et,We,Ve)=>ge(ye,qe*ue,et*ke,We,N,.5+.5*et,qe,Ve*Ae),ie=Be(.43,-.89,.39*O,.85),ve=Be(.45,.91,.42*O,.98),Re=Be(.748,-1,.8*O+.09,1.12),Me=Be(.787,.98,.82*O+.073,.96),De=Be(.96,-.491,O+.032,1.18),Xe=Be(1,.4,.906*O,1.02);if(he.push(Re,Xe),z||L){let qe=Be(.591,0,.34*O,.81);d(ae,ie,qe),d(ae,qe,ve),d(ie,Re,qe),d(Re,De,qe),d(qe,De,Xe),d(qe,Xe,Me),d(qe,Me,ve)}else d(ae,ie,ve),d(ie,Re,De),d(ie,De,ve),d(ve,De,Xe),d(ve,Xe,Me)}for(let te=0;te<he.length;te++)fe.push(ae,he[te],he[(te+1)%he.length]);let ne=ge(0,0,0,0,5,.5,.5,.48),re=ge(0,0,0,L?.53:z?.302:.244,5,.5,.5,1.19),Ie=g,Se=L?5:z?6:8,Qe=L?.107:z?.163:.193+.022*C,He=L?.344:z?.192:.122;for(let te=0;te<Se;te++){let ye=hs*te/Se;ge(ye,Qe,0,He+.025*(te%2),5,.5+.5*va(ye),.5+.5*Yo(ye),.89+.137*Yo(ye))}for(let te=0;te<Se;te++){let ye=Ie+te,ue=Ie+(te+1)%Se;d(re,ye,ue),d(ne,ue,ye)}}if(g>i||w>y.length)throw Error("Flower field exceeded its bounds");let r=(v,m,E,B=!1)=>n.setAttribute(v,new Ue(m.subarray(0,g*E),E,B));return r("position",u,3),r("_flower_root",x,3),r("uv",A,2,!0),r("_flower_flex",l,1,!0),r("flowerForm",f,1),r("flowerWind",h,1,!0),r("flowerTone",p,1,!0),n.deleteAttribute("normal"),n.setIndex(new Ue(g<=65535?Uint16Array.from(y.subarray(0,w)):y.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var SA=`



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
`;var{cos:Ei,sin:ya,abs:MA,PI:Up}=Math,Tn=-1.921;function QA(e,t,n){function i(A,l,f,p,h,y,g=.004){let w=xe(...A),b=xe(...l).sub(w),d=b.length();b.normalize();let r=(MA(b.y)>.92?xe(0,0,1):xe(0,1,0)).cross(b).normalize(),v=b.clone().cross(r),m=f/2,E=p/2,B=g,I=[[-m,-E+B],[-m+B,-E],[m-B,-E],[m,-E+B],[m,E-B],[m-B,E],[-m+B,E],[-m,E-B]],C=ya(8*y)*.246,S=Ei(7*y)*.726,Q=(M,k)=>{let[N,L]=I[k%8],z=w.clone().addScaledVector(b,d*M).addScaledVector(r,N).addScaledVector(v,L),F=z.z<.798?.63:1,T=.53+.29*(1+L/E)+.18*MA(N)/m+.06*Ei(y);return t(z,h,F*T,d*(M-.5)+C,S+.73*L+.64*N,-42,y)},R=e.mark().vertex;for(let M=0;M<8;M++)Q(0,M),Q(1,M);for(let M=0;M<8;M++){let k=R+M*2,N=R+(M+1)%8*2;e.face(k,N,k+1,N+1,!1),M>0&&M<7&&(e.face(R,N,k,void 0,!1),e.face(R+1,k+1,N+1,void 0,!1))}for(let M=0;M<16;M+=4){let k=R+M,N=R+(M+4)%16;e.farFace(k,N,k+1,N+1)}e.farFace(R,R+12,R+4,R+8),e.farFace(R+1,R+5,R+13,R+9)}function u(A,l,f,p){e.grid(3,8,(h,y)=>{let g=Et*h,w=p*(1-.93*y*y*y),b=xe(A+w*Ei(g),l+w*ya(g),f+p*(1.71*y-1.56*y*y)-.001);t(b,y===1?5650464:y>0?13215074:5390387,.95+.31*ya(g))},!1)}let x=Tn;for(let A of[-1,1]){let l=x+A*.322;i([l,.239,.746],[l,.436,.746],.049,.093,6571570,2),i([l,.386,.738],[l,.386,1.062],.062,.034,7557691,5),i([l,.267,.77],[l,.379,.997],.041,.036,7557691,6),u(l,.252,.793,.007)}i([x-.482,.413,.888],[x+.482,.413,.888],.328,.028,7557691,4),i([x-.478,.504,.769],[x+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let l=x+A*.474;i([l,.497,.747],[l,.497,1.023],.036,.177,8476727,A+4),i([l,.59,.74],[l,.59,1.028],.058,.03,9727815,A+7)}i([x-.492,.459,1.038],[x+.492,.459,1.038],.038,.084,8476727,3),i([x-.492,.544,1.038],[x+.492,.544,1.038],.038,.084,8476727,6),i([x-.5,.421,1.042],[x+.5,.421,1.042],.049,.021,6767919,8),i([x-.512,.59,1.043],[x+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let l of[.461,.536])u(x+A*.466,l,1.057,.006);e.grid(5,21,(A,l)=>{let f=.562+.008*ya(Up*l)+.004*ya(27*A+4*l)+.003*Ei(28*l+A),p=xe(x+(A-.5)*.932,f,1.026-.247*l);t(p,n(4732704,6309936,l),.64+.18*ya(13*A+6*l),2*A-1,l,-85,0)},[3,2])}var{cos:st,sin:Pe,abs:bi,PI:Ao}=Math,Wp=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],d0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Op=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function wa(e,t,n,o){return a=>{let c=1-a;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*a).addScaledVector(n,3*c*a*a).addScaledVector(o,a*a*a)}}function RA(e,t=[]){let n=[],o=new lt,a=new lt,c=[{vertex:0,near:0,far:0}],s=(d,r,v)=>o.set(d).lerp(a.set(r),v),i=xe(0,0,0),u=0,x=0;function A(d,r,v=1,m=0,E=0,B=0,I=0){let C=e.point(i.set(d.x+u,d.y-x,d.z),r,v);return n.push(Math.round(127*m),Math.round(127*E),B,Math.round(125*Pe(I*19.3))),C}function l(d,r,v,m,E){let B,I,C;e.grid(m,4,(S,Q,R)=>{if(!R){B=d(Q);let L=d(Q+.001).sub(d(Q-.001)).normalize();I=L.clone().cross(xe(1,0,.47)).normalize(),C=L.cross(I)}let M=Et*S,k=r+(v-r)*Q,N=B.clone().addScaledVector(I,k*st(M)).addScaledVector(C,k*Pe(M));A(N,s(4608817,9349972,Q),.86+.26*st(M+.5),2*S-1,Q,0,E)},[1,m>7?4:3])}function f(d,r,v,m,E,B,I=!1){let C=st(r),S=Pe(r),Q=.59*Pe(B*7),R=Pe(B*3.4)>.26,M=I?R?5276754:9675598:R?7379288:10990417,k=I?4:v>.105?7:5,N=I?2:4;e.grid(k,N,(L,z)=>{let F=2*L-1,T=bi(F),D=Pe(Ao*(.005+.99*z)),P=.96+.046*Pe(z*27+B)+.043*Pe(z*35+F),G=I?1+.13*Pe(11*z+B)+.086*st(7*z):1,_=m*G*D**(I?.62:.86)*(.54+.97*z)*F*P,H=z*v,U=.218*v*Pe(B*4)*z*z,W=Q+.53*Pe(B*6+.7)*z+.128*Pe(7*z+B),V=_*st(W)+U,X=E*z+v*(.26*Pe(z*Ao*.97)-.095*z*z)+_*Pe(W)+m*D*(.163*T+.132*Pe(z*8+B)*F),q=d.clone().add(xe(C*H-S*V,X,S*H+C*V));q.z=Math.max(.818,q.z);let Y=R?1129520:1327920,oe=(.192+.73*z)*(.93+.15*Pe(B)),ce=.61+.28*z+.23*st(r),fe=(I?.98:1.06)*ce*(1-.22*F+.14*T+.09*Pe(z*7+B))*(.58+.51*Math.min(1,Math.max(0,(q.y-.54)*6.9)));A(q,s(Y,M,oe),fe,F,z,42,B)},[N,Math.ceil(k/2)])}function p(d,r,v){let[m,E,B,I,C,S,Q,R,M,k]=d,N=k>1,L=xe(Tn+m,E,B),z=xe(I,C,S).normalize(),F=xe(0,1,0).cross(z).normalize(),T=z.clone().cross(F),D=q=>F.clone().multiplyScalar(st(q)).addScaledVector(T,Pe(q)),P=(q,Y,oe)=>L.clone().addScaledVector(z,Q*Y).addScaledVector(D(q),Q*oe),G=v*3.81,_=r.clone().lerp(L,.43).add(xe(.03*Pe(v),.024,-.019*st(v*4))),H=wa(r,_,P(0,-1.06,0),L);l(H,.0039,.0027,8,v);let U=Math.atan2(B-r.z,Tn+m-r.x);for(let q=0;q<(N?1:3);q++){let Y=.229+q*.176+.026*Pe(v),oe=.096+.021*st(v*7+q)-.017*q,ce=U+(q%2?1:-1)*(1.14+.45*st(v+q));f(H(Y),ce,oe,oe*(.298-.022*q),.034-.005*q+.022*st(v*6+q),v+2.16*q)}for(let q=0;q<5;q++){let Y=G+q*Et/5,oe=D(Y-Ao/2);e.grid(4,2,(ce,fe)=>{let ee=2*ce-1,$=-.195+.255*fe+(N?.56*fe*fe:-.082*fe*fe),Z=.036+(N?.388:.516)*Pe(fe*1.78),me=P(Y,$,Z).addScaledVector(oe,Q*.15*ee*(.04+Pe(fe*Ao)));A(me,s(3167288,9083457,fe),ce===.5?1.14:.81,ee,fe,0,Y)},!1)}let[W,V,X]=Wp[R];for(let q=0;q<M;q++){let Y=G+2.49*q,oe=G+q*Et/M+.078*st(Y*6),ce=D(oe-Ao/2),fe=D(oe),ee=.973+.064*st(Y*3),$=(N?.317:Pe(Ao/M)*.99)*(.94+.14*Pe(Y*7)),Z=k+.11*Pe(Y*4)+.103*(q%2),me=.129*st(Y*5);e.grid(N?4:8,N?4:8,(de,le)=>{let ge=2*de-1,pe=bi(ge),Te=ge*ge,_e=$*(.049+Pe(Ao*(.009+.958*le))**.59)*(.61+.798*le),Le=le*le*le,ae=.045*(1-pe)**3,he=.021*st(ge*6+Y)+.011*Pe(ge*14+Y*4)-ae,ne=.038+ee*le+Le*(he-.044*Te),re=.012+le*(.14+Z*le)+Le*(me+.063*Pe(ge*6+Y)-.19)+Te*_e*(.33+.14*st(Y))+.119*_e*ge*(Pe(Y*8)+.61)+.011*le*Pe(9*ge+Y*3);N&&(ne=.032+.38*Pe(2.55*le),re=.012+le*1.04-.079*Le*Te);let Ie=L.clone().addScaledVector(fe,Q*ne).addScaledVector(ce,Q*_e*ge).addScaledVector(z,Q*re),Se=le<.5?s(W,V,Math.min(1,2.3*le)):s(V,X,2*le-1),Qe=(.86+.052*le+.081*st(oe))*(.96+.129*ge+.087*st(2*Ao*ge+Y)*le-.172*pe**4);A(Ie,Se,Qe,ge,le,85,Y)},N?[2,2]:[4,3])}if(N){e.grid(3,8,(q,Y)=>{let oe=P(q*Et,.788+.279*Y,.245*st(Ao*.5*Y));A(oe,s(W,V,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(q,Y)=>{let oe=q*Et,ce=P(oe,.026+.172*Pe(Ao*.5*Y),.186*st(Ao*.5*Y));A(ce,s(9782044,R===0?16761134:16230950,Y),.76+.42*Y+.12*Pe(oe),2*q-1,Y,127,G)},[3,2]);for(let q=0;q<15;q++){let Y=G+q*Et/15+.066*Pe(q*7),oe=.029+.008*st(Y*8),ce=P(Y,.145+.044*Pe(Y*7),.234+.035*st(Y*7+G)),fe=P(Y,.032,.14),ee=D(Y-Ao/2),$=ce.clone().addScaledVector(z,Q*.034),Z=ce.clone().addScaledVector(z,-Q*.034),me=A(fe.clone().addScaledVector(ee,-Q*.013),11883814),de=A(fe.clone().addScaledVector(ee,Q*.013),11883814),le=A(ce.clone().addScaledVector(ee,-Q*.013),16766055),ge=A(ce.clone().addScaledVector(ee,Q*.013),16766055);e.face(me,de,le,ge,!1);let pe=A($,16772225,1.34),Te=A(Z,12938258),_e=q%3===1?16759848:16765510;for(let Le=0;Le<4;Le++)A(ce.clone().addScaledVector(D(Y+Le*Ao/2),oe*Q),_e,.98+.14*Pe(Y+Le));for(let Le=0;Le<4;Le++){let ae=Te+1+Le,he=Te+1+(Le+1)%4;e.face(ae,he,pe,void 0,!1),e.face(he,ae,Te,void 0,!1)}}}function h(d,r,v){let[m,E,B]=r,I=Math.atan2(B,m),C=xe(d.x+m,E,d.z+B),S=wa(d,d.clone().add(xe(.065*m,.104,.017)),C.clone().add(xe(-.36*m,.027,-.26*B)),C);l(S,.004,.0021,5,v);for(let Q=0;Q<6;Q++){let R=Q*2.4+v,M=Q>>1,k=.387+.227*M+.037*(Q%2),N=.113+.023*st(R)-.009*M,L=.052-.011*M+.038*Pe(4*R),z=I+(Q%2?1:-1)*(.765+.481*st(R)+.26*M)+.298*Pe(v);f(S(k),z,N,N*(.287+.059*st(3*R)),L,R)}f(C,I+.132*Pe(v),.097+.028*Pe(v*8),.03,.016+.027*st(v),v)}function y(d){for(let{x:v,z:m,seed:E,shoots:B,heads:I,buds:C}of d){c.push(e.mark());let S=xe(Tn+v,.541,m),Q=wa(S,xe(S.x,.584,m+.011),xe(S.x-.025*Pe(E),.617,m),xe(S.x+.025*st(E),.655,m+.026));l(Q,.0061,.0042,5,E);for(let R=0;R<B.length;R++){let M=E+R*.896,k=S.clone().add(xe(.043*st(M*3),0,.048*Pe(M)));h(k,B[R],M)}for(let R=0;R<C.length;R++)p([...C[R],5,1.18],Q(.46+R*.16),E+2.35+R);for(let R=0;R<I.length;R++)p(I[R],Q(.52+.148*R),E+.91*R)}for(let v=0;v<8;v++){let m=v*2.48+(d===d0?.9:1.8),E=xe(Tn-.397+.112*v,.548,.969+.019*Pe(m)),B=E.clone().add(xe(.026*st(m),.097+.025*Pe(m*23),.051)),I=wa(E,E.clone().add(xe(0,.059,.01)),B.clone().add(xe(.021,0,-.03)),B);l(I,.0029,.0023,4,m);for(let C=0;C<5;C++){let S=m+C*2.379;f(I(.641+.089*C),1.57+2.49*st(S),.096+.022*Pe(S),.032,.017+.013*st(S*3),S,!0)}}c.push(e.mark());let r=d===d0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[v,m,E,B]of r){let I=xe(Tn+v,.548,.951),C=xe(I.x+.332*E,.623,1.094),S=wa(I,I.clone().add(xe(.014,.151,.061)),C.clone().add(xe(-.005,.046,0)),C),Q=xe(I.x+E,m,1.104+.021*st(B)),R=wa(C,C.clone().add(xe(.017,.48*(m-.623),.021)),Q.clone().add(xe(.035*Pe(B),.031,.013)),Q);l(S,.003,.0026,6,B),l(R,.0026,.0013,6,B);for(let k=0;k<3;k++){let N=B+2.4*k;f(S(.31+.189*k),1.57+Pe(N),.094+.019*Pe(N),.033,.006+.026*st(N),N)}let M=Math.ceil((.66-m)*29);for(let k=0;k<=M;k++){let N=k/M,L=R(N),z=B+3.71*k,F=(.054+.014*st(z))*(1-.32*N),T=k===M?.21*Pe(z):(k%2?1:-1)*(.794+.35*Pe(z)),D=-.143+.63*st(z*3);e.grid(5,4,(P,G)=>{let _=2*P-1,H=_*.413*F*Pe(Ao*(.005+.99*G))**.66*(1.36-.767*G),U=F*G-.29*bi(H),W=xe(L.x+Pe(T)*U+st(T)*H,L.y-st(T)*U+Pe(T)*H,L.z+.28*F*Pe(Ao*G)+.24*bi(H)+D*H+.25*U),X=k>=M-2?10795347:st(z)>.49?7442767:6133577;A(W,s(1654311,X,.36+.63*G),.834-.197*_+.127*Pe(z*7),_,G,42,z)},[4,3])}}QA(e,A,s)}y(d0),u=5.838-Tn,x=.043,y(Op);let g=e.finish("Kitchen wildflowers"),w=g.geometry,b=new Int8Array(4*w.attributes.position.count);b.set(n,c[1].vertex*4);for(let d=0;d<t.length;d+=5)b.set([Math.round(127*t[d+1]),Math.round(127*Math.min(1,t[d+2])),t[d+3],Math.round(125*Pe(t[d+4]*19.3))],t[d]*4);return w.setAttribute("floret",new Pf(b,4,!0)),qp(g,c,e.mark()),g}function qp(e,t,n){let o=e.geometry,a=o.attributes.position,c=xe(0,0,0),s=new rt,i=new Io;for(let r=0;r<t.length;r++){let v=t[r],m=(t[r+1]??n).vertex;v.box=new vt;for(let E=v.vertex;E<m;E++)v.box.expandByPoint(c.fromBufferAttribute(a,E));v.box.expandByScalar(.195)}let u=null;e.onBeforeShadow=()=>{let r=e.userData.lod;r.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(u=o.index,o.setIndex(r.far))},e.onAfterShadow=()=>{u&&o.setIndex(u),u=null};let{near:x,far:A}=e.userData.lod,l=t[1].near-t[1].far,f=new Ue(new x.array.constructor(A.count+l),1);f.array.set(x.array.subarray(0,t[1].near)),f.array.set(A.array.subarray(t[1].far),t[1].near);for(let r of[...t,n])r.mixed=r.far?r.far+l:0;let p=xe(Tn,.705,.924),h=xe(5.838,.662,.924),y=xe(0,0,0),g=!1,w=!1,b=xe(4.666,1.216,-8.097),d=(r,v)=>c.copy(r).applyMatrix4(e.matrixWorld).distanceToSquared(y)>v*v;e.onBeforeRender=(r,v,m)=>{if(o.drawRange.start||o.drawRange.count!==1/0||m.isArrayCamera||o.index!==x&&o.index!==A)return;let E=o.index===x?"near":"far";y.setFromMatrixPosition(m.matrixWorld),E==="near"&&d(p,6)&&d(h,6)&&(E=d(b,6)?"far":"mixed",o.setIndex(E==="far"?A:f),w=!0),s.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(s);let B=0,I=t.length;for(;B<I&&!i.intersectsBox(t[B].box);)B++;for(;I>B+1&&!i.intersectsBox(t[I-1].box);)I--;if(!B&&I===t.length)return;let C=(t[B]??n)[E];o.setDrawRange(C,(t[I]??n)[E]-C),g=!0},e.onAfterRender=()=>{w&&o.setIndex(x),w=!1,g&&o.setDrawRange(0,1/0),g=!1}}function kA(e){e.uniforms.uGardenBrush=io(),e.uniforms.uTimber=vo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=hn+No+`varying vec4 vFloret;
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
    }`)}var{sin:Fe,cos:St,pow:TA,PI:zr}=Math,ms={x:1.466,y:2.511,z:-8.026,pitch:.36};function zA([e,,t],n,o=null){let a=kr({lod:!0}),c=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([u,x,A,l,f,p],h)=>{function y(d){let r=.135+x*d,v=f*(Fe(5*d)*d+.24*Fe(10*d));return xe(e+.156*(1-d)**5+r*St(u)-v*Fe(u),0,t+r*Fe(u)+v*St(u))}function g(d,r,v,m,E){a.grid(E?12:25,E?10:22,(B,I)=>{let C=2*B-1,S=d(I),Q=Fe(15*I+h*13)*Fe(zr*I),R=Fe(12*B+.6*Fe(5*I+h)+h)*(1-C*C),M=C*v*(1.12-I*.8)*(1+.07*Q);S.x-=M*Fe(r),S.z+=M*St(r);let k=TA(1-I,E?1.7:5.2),N=TA(Math.max(0,1-C*C),.92),L=m*(.8*k+.17*(1-I))+.04*Q,z=N*(L+.098)*(1+.055*R)-.086-.19*I**3;S.y=n(S.x,S.z)+z;let F=z<.084+.035*R+.041*Q&&I>.29,T=.94+.084*R+.055*Fe(49*B+h+3*I)+.083*Q,D=o?F?14014367:16775662:F?9602121:8807239;a.point(S,D,T*(.72+.32*N+.043*C)),c.push(.02+.067*h+B*v*.59+.009*Fe(7*I+h),.05+.89*I-.017*R)})}g(y,u,l,A,!1);let w=y(.3+.047*Fe(17*h)),b=u+p;h%2===0&&g(d=>w.clone().add(xe(St(b)*1.29*d+f*Fe(7*d)*d,0,Fe(b)*1.29*d+.08*Fe(5*d))),b,.178,.287,!0)});let i=a.finish("Exposed tree roots");return o&&(i.geometry.setAttribute("uv",new ze(c,2)),i.material.map=o),i}var Vp=[.12,.42,.68,.88,.99,1,.86,.4],Kp=[.1,.42,.74,.93,.97,.78,.46,.02];function _A(e,t,n,o,a,c,s,i,u,x=!1){let A=x?Vp:Kp,l=A.length-1;e.grid(l,4,(f,p,h,y)=>{let g=2*f-1,w=Math.abs(g),b=x?0:.05*Fe(p*23+u)+.04*Fe(p*37+g*2),d=A[y]*(1+b*w),r=p*p*p,v=x?p+r*(.05*w-.075*(1-w)**2+.02*Fe(g*7+u)):p-.03*w*p,m=x?(.52*g*g*d+p*p)*.64+r*(.1*Fe(g*4+u)-.16*w*w)+.06*Fe(u*3)*g:(.3*w*d+p*p)*.64+.1*w*Fe(p*15+u+g*2)*d,E=n.clone().addScaledVector(o,v).addScaledVector(a,g*d).addScaledVector(c,m);t(e.point(E,h0(s,i,p),(x?.98+.05*g:1.04-.09*g-.05*w)*(.78+.3*p)),g,p,x?85:42,u)},[4,x?5:4])}var Yp=new lt,jp=new lt,h0=(e,t,n)=>Yp.set(e).lerp(jp.set(t),Math.min(1,n*1.55)),DA=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Jp(e,t,n,o,a,c,s,i,u,x){e.grid(DA.length-1,2,(A,l,f,p)=>{let[h,y]=DA[p],g=2*A-1,w=f===1?Math.max(0,h):h,b=.2*Fe(zr*Math.max(0,h))-.17*h*h,d=n.clone().addScaledVector(a,s*w).addScaledVector(o,s*y*g).addScaledVector(c,s*(b-.24*y*Math.abs(g)));t(e.point(d,h0(i,u,.18+.62*y*Math.abs(g)+.3*Math.max(0,h)),(f===1?1.26:.88+.14*g)*(.86+.12*St(x*5))),g,Math.max(0,h),42,x)},[2,3])}function Xp(e,t,n,o,a,c,s,i=5){let u=o.clone().normalize(),x=xe(0,1,0).cross(u).normalize(),A=u.clone().cross(x);for(let f=0;f<i;f++){let p=Et*f/i+s,h=a*(i===5?.54:.31),y=x.clone().multiplyScalar(St(p)).addScaledVector(A,Fe(p)).multiplyScalar(a*(1+.13*Fe(f*13+s))),g=A.clone().multiplyScalar(St(p)*h).addScaledVector(x,-Fe(p)*h);_A(e,t,n,y,g,u.clone().multiplyScalar(a*(.39+.26*St(5*f+s))),...c,s+f*2.4,!0)}let l=(f,p,h)=>n.clone().addScaledVector(u,a*p).addScaledVector(x,a*h*St(f)).addScaledVector(A,a*h*Fe(f));e.grid(3,8,(f,p)=>{let h=f*Et;t(e.point(l(h,.02+.17*Fe(zr*.5*p),.19*St(zr*.5*p)),h0(10115614,15905340,p),.78+.36*p+.1*Fe(h)),2*f-1,p,127,s)},[2,3]);for(let f=0;f<11;f++){let p=f*Et/11+s,h=.17+.05*Fe(f*7),y=.27+.04*St(f*5+s),g=e.point(l(p,h-.03,y-.045),14257954,.9),w=e.point(l(p-.13,h+.02,y),16764764,1),b=e.point(l(p+.13,h+.02,y),15773754,1),d=e.point(l(p,h+.05,y+.045),16770442,1.1);e.face(g,w,b,d,!1)}}function LA(){let e=kr({lod:!0}),t=[],n=(c,s,i,u,x)=>t.push(c,s,i,u,x),o=[14268539,16773589],a=[12546915,15314325];for(let[c,s,i,u,x]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=xe(c,1.137,-8.051+.034*Fe(u));for(let l=0;l<18;l++){let f=u+l*2.4,p=.095+.07*(.5+.5*Fe(l*4+u)),h=xe(p*Fe(f)+i*.5,s*(.48+.48*St(l*3.7))+.055,p*St(f)-.042),y=A.clone().addScaledVector(h,.31);e.tube(A,y,.0038,.0024,6844732,4,!1);let g=.029+.012*(.5+.5*Fe(l*2.3+u));_A(e,n,y,h,xe(g*St(f),.012*Fe(l),-g*Fe(f)),xe(.002,-.105,-.029),l%3?4807993:4875079,l%3?9281112:9218677,f)}for(let l of x){let f=A.clone().add(xe(i*.36+.055*St(l),.141,-.06+.033*Fe(l))),p=f.clone().add(xe(.073*Fe(l)+i,s+.053*St(4*l),-.084+.063*St(l)));e.tube(A,f,.004,.003,7963731,5,!1),e.tube(f,p,.003,.002,9543773,5,!1),oA(e,f,l,.017,.054,.083,5598023,10200425,.019);let h=u===3||u===5||u===7||u===15;Xp(e,n,p,xe(.72*Fe(l),.61+.44*Fe(3*l),-.87),.037+.011*St(7*l),h?a:o,l,h?5:8)}}for(let[c,s,i,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let x=l=>xe(c+i*l+.024*Fe(l*6+c*4),1.205+.035*Fe(zr*Math.min(1,l*5))-s*l,-8.185-.095*Math.min(1,l*5)-.012*Fe(l*7+c*9)),A=x(0);for(let l=1;l<=u;l++){let f=l/u,p=x(f),h=l*2.4+c*31,y=l%2?1:-1;e.tube(A,p,.0034-.0016*f,.0032-.0018*f,7039551,4,!1);let g=(.066-.026*f)*(1+.16*Fe(h)),w=y*(.62+.34*Fe(h*1.7))*(1-.45*(l===u)),b=xe(St(w),-Fe(w),.16*Fe(h*2.3)).normalize(),d=xe(.25*y*St(h),.34+.16*Fe(h*3),-1).normalize(),r=d.clone().cross(b).normalize();r.y>0&&r.negate();let v=p.clone().addScaledVector(b,y*(.026-.012*f)).add(xe(0,.006,-.012-.006*Fe(h)));Jp(e,n,v,b,r,d,g,f>.8?6586943:l%2?2902581:4088640,f>.8?11846760:l%2?6061385:9415004,h),A=p}}return RA(e,t)}function FA(){let e=kr({lod:!0}),t=5260085,n=8743241;function o(A,l,f,p,h,y,g,w=0){let b=[];for(let r of[-1,1])for(let v of[-1,1])for(let m of[-1,1]){let E=v*h*.5,B=m*y*.5;b.push(xe(A+r*p*.5,l+E*St(w)-B*Fe(w),f+B*St(w)+E*Fe(w)))}function d(r,v,m,E,B){let I=e.point(b[r],g,B),C=e.point(b[v],g,B);e.face(I,C,e.point(b[m],g,B),e.point(b[E],g,B))}d(0,2,4,6,1),d(1,5,3,7,.68),d(0,1,2,3,.61),d(4,6,5,7,.84),d(2,3,6,7,1.23),d(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let l of[-1,1]){let f=A+l*.857,p=2.815+.011*Fe(6*f);for(let h=0;h<5;h++){let y=h*13+f,g=f+(h-2)*.099,w=p+.009*St(y*4),b=1.277+.012*Fe(y*7);o(g,w+b*.5,-7.854,.097,b,.061,a[(h+(l===1?2:0))%5]);for(let d=0;d<7;d++){let r=g+.043*Fe(7*d+y),v=w+(d%2?1.276:0),m=(d%2?-1:1)*(.062+.057*Fe(3*d+y)),E=-7.8856,B=e.point(xe(r-.008,v,E),11442037),I=e.point(xe(r+.006,v,E),11836280);e.face(B,I,e.point(xe(r+.003,v+m,E),9011560))}}for(let h of[.19,1.071]){let y=p+h;o(f,y,-7.901,.5,.079,.039,7633766),o(f,y+.038,-7.926,.5,.009,.009,10921346),o(f-l*.117,y,-7.926,.31,.028,.011,t),e.tube(xe(f-l*.267,y-.038,-7.92),xe(f-l*.267,y+.038,-7.92),.014,.014,t,7);for(let g of[0,.19])e.blob(f-l*g,y,-7.935,.01,.01,.005,10059869,0,4)}}let c=ms.x;for(let A of[-1,1]){let l=c+.643*A;o(l,2.33,-7.837,.063,.394,.081,6902584),o(l,2.449,-8.046,.058,.062,.47,8020550,-ms.pitch),o(l,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let l=c+(A-4.5)*.165,f=.011*St(A*1.35)-.016*Fe(A*zr/9);o(l,ms.y+f*.4,ms.z,.163,.044,.598+.016*Fe(A*3),[8744275,9599835,9008734][A%3],-ms.pitch)}o(c,2.373,-8.289,1.683,.079,.054,7757896),o(c,2.417,-8.302,1.695,.019,.058,10127725);let s=2.377,i=-8.098,u={x:s,z:i,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),u.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(xe(s,2.08,i),xe(s,1.961,i),.012,.012,t),u.hood=e.mark().vertex,e.tube(xe(s,1.89,i),xe(s,1.993,i),.167,.029,6969410,8),u.glass=e.mark().vertex,e.tube(xe(s,1.626,i),xe(s,1.895,i),.096,.126,14797206,8),u.cage=e.mark().vertex;for(let A=0;A<8;A++){let l=A*zr/4;e.tube(xe(s+.096*St(l),1.627,i+.096*Fe(l)),xe(s+.126*St(l),1.89,i+.126*Fe(l)),.009,.009,t,5)}u.foot=e.mark().vertex,e.tube(xe(s,1.581,i),xe(s,1.645,i),.048,.119,t,8),u.end=e.mark().vertex;let x=e.finish("Weathered shutters, rain board and lantern");return x.material.userData.lantern=u,x}var Bi=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],HA=[3.215,3.375],$p=.112;var pn=e=>e.toFixed(4),NA=({foot:e,lean:t})=>`vec2(${pn(e[0])}, ${pn(e[2])}) + vec2(${pn(t[0])}, ${pn(t[1])}) * (p.y - ${pn(e[1])})`,PA=`
uniform sampler2D uTimber;
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${NA(Bi[1])} : ${NA(Bi[0])}); float r = length(d), up = p.y - (second > .5 ? ${pn(Bi[1].ground)} : ${pn(Bi[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${pn($p)} || p.y > 3.62) return c;

  vec2 t = vec2(-d.y, d.x) / max(dot(d, d), .0004) / 6.2831853, gx = vec2(dx.y, dot(t, dx.xz)), gy = vec2(dy.y, dot(t, dy.xz)), q = vec2(p.y + second * 3.7, turn);
  float round_ = turn + .5, inLash = step(${pn(HA[0])}, p.y) * step(p.y, ${pn(HA[1])}) * smoothstep(.081, .085, r);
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
`;var Ii=1e-4,ir=48;function GA(e,t){let n=new Int16Array(e*4);for(let o=0;o<e;o++)n[o*4+3]=1;return t.forEach(({ids:o,at:a},c)=>{let s=o.map(a),i=0,u=0;for(let[b,d]of s)i=Math.max(i,b),u=Math.max(u,d);let x=new Float32Array(ir).fill(-1),A=new Float32Array(ir).fill(9),l=new Float32Array(ir).fill(-9),f=(b,d)=>Math.min(ir-1,Math.max(0,Math.floor(b/d*ir)));for(let[b,d]of s){let r=f(b,i),v=f(d,u);x[r]=Math.max(x[r],d),A[v]=Math.min(A[v],b),l[v]=Math.max(l[v],b)}let p=b=>b.map((d,r)=>{let v=[b[r-1],d,b[r+1]].filter(m=>m!==void 0&&Math.abs(m-d)<.03);return v.reduce((m,E)=>m+E,0)/v.length}),h=p(x),y=p(A),g=p(l),w=(b,d,r)=>{let v=Math.min(ir-1,Math.max(0,d/r*ir-.5)),m=Math.floor(v),E=Math.min(ir-1,m+1);return Math.abs(b[m]-b[E])>.05?b[f(d,r)]:b[m]+(b[E]-b[m])*(v-m)};s.forEach(([b,d],r)=>{let v=Math.max(0,Math.min(w(h,b,i)-d,b-w(y,d,u),w(g,d,u)-b)),m=o[r]*4;n[m]=b/Ii,n[m+1]=d/Ii,n[m+2]=v/Ii,n[m+3]=c+2})}),n}var Zp=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${PA}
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
`;function UA(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.uniforms.uTimber=vo(),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ii}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Zp+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:_r,cos:Ea,PI:qA,min:Lr,max:Fr,abs:ba,hypot:m0,asin:e2,floor:t2}=Math,p0=qA*2,Ba=(e,t,n)=>{let o=Lr(1,Fr(0,(n-e)/(t-e)));return o*o*(3-2*o)},jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},o2=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ci=e=>{let t=Lr(21.9999,Fr(0,(e+2.75)/.25)),n=t2(t),o=t-n,a=x=>o2[Lr(22,Fr(0,x))],[c,s,i,u]=[a(n-1),a(n),a(n+1),a(n+2)];return s+.5*o*(i-c+o*(2*c-5*s+4*i-u+o*(3*(s-i)+u-c)))},cr=[[.6,.57,.49],[.68,.62,.52]],g0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...cr],[-1.256,-.09,.02,...cr],[-.844,.06,-.04,...cr],[-.378,-.03,.03,...cr],[-.187,.08,.02,...cr],[.529,-.05,-.04,...cr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...cr],[2.023,.02,-.05,...cr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Dn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},n2=(e,t,n)=>{let o=e-jt.mid[0],a=n-jt.mid[1],c=o*jt.along[0]+a*jt.along[1];return[c,o*jt.across[0]+a*jt.across[1]-jt.off,t-Ci(c)]},Si=(e,t,n)=>[jt.mid[0]+e*jt.along[0]+(t+jt.off)*jt.across[0],n+Ci(e),jt.mid[1]+e*jt.along[1]+(t+jt.off)*jt.across[1]];function VA(e,t){let n=e.attributes.position,o=n.count,a=new Uint8Array(o),c=new Uint8Array(o*4).fill(255),s=[];for(let i=0;i<o;i++){let[u,x,A]=n2(n.getX(i),n.getY(i),n.getZ(i));if(ba(u)>2.6||A<-.2||A>.075||ba(x)>.11)continue;let l=g0[0];for(let d of g0)ba(d[0]-u)<ba(l[0]-u)&&(l=d);let f=ba(u-l[0]),p=t(i),h=u>2.262||u<-2.475,y=(!p||h)&&m0(x,A)<(h?.024:.0175),g=!p&&f<.034&&A>.004;if(y||g){a[i]=1;let d=Lr(1,.0028/Fr(1e-4,m0(x,A))),r=f<(h?.3:.17)?l[0]+Math.sign(u-l[0])*Lr(f,.016):u;n.setXYZ(i,...Si(r,x*d,A*d))}else{let d=(1-Ba(.013,.062,f))*(1-Ba(-.08,-.165,A));if(d>0){let r=Fr(-Dn.nip,Lr(Dn.nip,x*.16));n.setXYZ(i,...Si(u,x+(r-x)*d,A))}}!p&&f<(ba(u)>2.45?.07:.3)&&s.push(i);let w=Fr((1-Ba(.03,.046,f))*(1-Ba(-.078,-.112,A)),a[i]?1:1-Ba(.018,.03,m0(x,A)));if(w<=0||f>.3)continue;let b=l[x>0?3:4];for(let d=0;d<3;d++)c[i*4+d]=255*Math.sqrt(b[d]);c[i*4+3]=255*(1-w)}return e.setAttribute("aDye",new Ue(c,4,!0)),n.needsUpdate=!0,{strays:s,gone:a,thin:i=>{let u=i.array,x=[];for(let A=0;A<u.length;A+=3)a[u[A]]&&a[u[A+1]]&&a[u[A+2]]||x.push(u[A],u[A+1],u[A+2]);return new Ue(new u.constructor(x),1)}}}var WA=0,OA=1,r2=2,a2=3;function s2(){let e=mi(),t=Dn.r,n=s=>{let i=s?14:6;g0.forEach(([A,l,f],p)=>{e.id=p;let h=1+.05*_r(p*5.1),y=Ea(l),g=_r(l),w=Ea(f),b=_r(f);e.shift=([v,m,E])=>{let B=v*y-E*g,I=v*g+E*y;return Si(A+B,m*w-I*b,m*b+I*w+Ci(A)-Ci(A+B))};let d=Dn.head*h,r=s?[[d,1e-4],[d-6e-4,.004],[d-.0024,.0073],[d-.0054,.0094],[d-.0086,.0098],[d-.0118,.0088],[d-.0142,.007],[d-.0162,.0064],[d-.0184,.0067],[d-.022,.008],[.019,t],[.015,t],[Dn.crotch,t]]:[[d,1e-4],[d-.004,.0088],[d-.01,.0096],[d-.016,.0064],[Dn.crotch,t]];e.net(r.length-1,i,(v,m,E,B)=>{let[I,C]=r[B],S=v*p0;e.put([C*Ea(S),C*_r(S),I],v,I,WA)}),s&&e.net(3,i,(v,m,E,B)=>{let I=v*p0,C=t+[2e-4,.001,.001,2e-4][B];e.put([C*Ea(I),C*_r(I),[.0108,.011,.0182,.0184][B]],v,B/3,r2)});for(let v of[-1,1]){let m=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(B,I)=>{let C=Dn.crotch+(Dn.foot*h-Dn.crotch)*B,S=t*(1-.1*B)*(B>.9?Math.sqrt(Fr(.1,1-((B-.9)/.108)**2)):1),Q=.004+.003*Ba(.55,1,B),R=e2(Lr(.94,.003/S)),M=R+(qA-2*R)*I;return[S*Ea(M),v*(Q+S*_r(M)-.003),C]};e.net(m.length-1,s?10:4,(B,I,C,S)=>e.put(E(m[S],B),.5+v*(.05+.4*B),E(m[S],B)[2],WA)),e.net(m.length-1,1,(B,I,C,S)=>e.put(E(m[S],B),B,E(m[S],B)[2],OA)),s&&e.net(1,10,(B,I)=>{let C=E(1,B),S=E(1,.5);e.put(I?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,B,I,OA)})}}),e.shift=A=>A,e.id=20;let u=s?150:40,x=s?9:4;e.net(u,x,(A,l)=>{let f=jt.end*(2*l-1),p=A*p0;e.put(Si(f,jt.r*Ea(p),jt.r*_r(p)),A,f,a2)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,c=a.index.array;return{geometry:a,near:new Ue(c.slice(0,o),1),far:new Ue(c.slice(o),1)}}var i2=`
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
`;function KA(e){let{geometry:t,near:n,far:o}=s2(),a=new ct({side:it,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let c=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(u,x)=>{c.call(a,u,x),u.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),u.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+i2+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>s()+"|line-pegs";let i=new Ce(t,a);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var Mi=.5,lr=8;function c2(e,t,n){let[o,a,c]=t,s=Array.from({length:Math.ceil((n-a)/Mi)},()=>[]);for(let l=0;l<e.count;l++){let f=e.getY(l);if(f<=a||f>=n)continue;let p=e.getX(l),h=e.getZ(l);Math.hypot(p-o,h-c)<4&&s[Math.floor((f-a)/Mi)]?.push(p,h)}let i=[],u=o,x=c,A=1;return s.forEach((l,f)=>{for(let p=0;p<4;p++){let h=[];for(let w=0;w<l.length;w+=2)Math.hypot(l[w]-u,l[w+1]-x)<A*1.45+.08&&h.push(l[w],l[w+1]);if(h.length<16)return;let y=w=>{let b=h.filter((d,r)=>r%2===w).sort((d,r)=>d-r);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};u=y(0),x=y(1);let g=[];for(let w=0;w<h.length;w+=2)g.push(Math.hypot(h[w]-u,h[w+1]-x));A=g.sort((w,b)=>w-b)[g.length>>1]}i.push([u,a+(f+.5)*Mi,x,A])}),i}function YA(e,t,n){let o=c2(e,t,n);if(o.length<4)return null;let[a,c]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([c[0],c[1]+Mi,c[2],c[3]*.8]);let s=[],i=[];return o.forEach(([u,x,A,l],f)=>{for(let p=0;p<lr;p++){let h=p/lr*Math.PI*2;if(s.push(u+l*Math.cos(h),x,A+l*Math.sin(h)),!f)continue;let y=(f-1)*lr+p,g=(f-1)*lr+(p+1)%lr;i.push(y,y+lr,g,g,y+lr,g+lr)}}),JA("Trunk shade",s,i)}function jA({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],a=new Set;for(let{patch:x,binding:A}of e){let{nx:l,ny:f}=x,p=n.length/3,h=new Set;for(let{id:y,keys:g,blend:w}of A)a.add(y),w>.3&&h.add(g[0]);n.push(...x.rest);for(let y=0;y<f-1;y++)for(let g=0;g<l-1;g++){let w=y*l+g;h.has(w)&&o.push(p+w,p+w+l,p+w+1,p+w+1,p+w+l,p+w+l+1)}}let c=t.length/3,s=[[],[]],i=1/0,u=-1/0;for(let x=0;x<c;x++)i=Math.min(i,t[x*3]),u=Math.max(u,t[x*3]);for(let x=0;x<c;x++){let A=t[x*3];!a.has(x)&&(A-i<.16||u-A<.16)&&s[A-i<.16?0:1].push(x)}for(let x of s){if(x.length<8)continue;let A=b=>{let d=x.map(r=>t[r*3+b]).sort((r,v)=>r-v);return[d[Math.floor(d.length*.05)],d[Math.floor(d.length*.95)],d[0],d[d.length-1]]},[l,f]=A(0),[,,p,h]=A(1),[y,g]=A(2),w=n.length/3;for(let b of[p,h])n.push(l,b,y,f,b,y,f,b,g,l,b,g);for(let b=0;b<4;b++){let d=(b+1)%4;o.push(w+b,w+b+4,w+d,w+d,w+b+4,w+d+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return JA("Laundry shade",n,o)}function JA(e,t,n){let o=new nt;o.setAttribute("position",new ze(t,3)),o.setIndex(n);let a=new Ce(o,new ct({colorWrite:!1,depthWrite:!1,side:it}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function XA(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var $A=`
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
`;var So={};So.supported=!0;So.ready=Promise.resolve();function Co(e){if(!e)throw new Error("Assertion failed")}function Qi(e){return(e&1)!==0?~(e>>>1):e>>>1}So.decodeVertexBuffer=(e,t,n,o,a)=>{Co(o[0]===160||o[0]===161);let c=o[0]&15,s=Math.min(8192/n&-16,256),i=new Uint8Array(s*n),u=c===0?n:n+n/4,x=o.length-u,A=o.slice(x,x+n),l=c===0?null:o.slice(x+n,x+u),f=1,p=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let y=0;y<t;y+=s){let g=Math.min(t-y,s),w=(g+15&-16)>>>4,b=(w+3&-4)>>>2,d=f;f+=c===0?0:n/4,i.fill(0);for(let r=0;r<n;r++){let v=r*g,m=c===0?0:o[d+(r>>>2)]>>>((r&3)<<1)&3;if(m===2)continue;if(m===3){i.set(o.subarray(f,f+g),v),f+=g;continue}let E=f;f+=b;for(let B=0;B<w;B++){let I=o[E+(B>>>2)]>>>((B&3)<<1)&3,C=p[c===0?0:m+1][I],S=v+(B<<4);if(C!==0)if(C===1){let Q=f;f+=2;for(let R=0;R<16;R++){let M=R&7,k=o[Q+(R>>>3)]>>>M&1;k===1&&(k=o[f++]),i[S+R]=k}}else if(C===2){let Q=f;f+=4;for(let R=0;R<16;R++){let M=6-((R&3)<<1),k=o[Q+(R>>>2)]>>>M&3;k===3&&(k=o[f++]),i[S+R]=k}}else if(C===4){let Q=f;f+=8;for(let R=0;R<16;R++){let M=4-((R&1)<<2),k=o[Q+(R>>>1)]>>>M&15;k===15&&(k=o[f++]),i[S+R]=k}}else i.set(o.subarray(f,f+16),S),f+=16}}for(let r=0;r<g;r++){let v=y+r;for(let m=0;m<n;m+=4){let E=c===0?0:l[m>>>2]&3;if(Co(E!==3),E===0)for(let B=m;B<m+4;B++){let I=Qi(i[B*g+r]),C=A[B]+I&255,S=v*n+B;e[S]=A[B]=C}else if(E===1)for(let B=m;B<m+4;B+=2){let I=Qi(i[B*g+r]+(i[(B+1)*g+r]<<8)),C=A[B]+(A[B+1]<<8);C=C+I&65535;let S=v*n+B;e[S]=A[B]=C&255,e[S+1]=A[B+1]=C>>>8}else if(E===2){let B=m,I=i[B*g+r]+(i[(B+1)*g+r]<<8)+(i[(B+2)*g+r]<<16)+(i[(B+3)*g+r]<<24),C=A[B]+(A[B+1]<<8)+(A[B+2]<<16)+(A[B+3]<<24),S=l[m>>>2]>>>4;C=C^(I>>>S|I<<32-S);let Q=v*n+B;e[Q]=A[B]=C&255,e[Q+1]=A[B+1]=C>>>8&255,e[Q+2]=A[B+2]=C>>>16&255,e[Q+3]=A[B+3]=C>>>24}}}}let h=Math.max(u,c===0?32:24);if(Co(f==o.length-h),a==="OCTAHEDRAL"){Co(n===4||n===8);let y=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let w=0;w<4*t;w+=4){let b=y[w+0],d=y[w+1],r=y[w+2];b/=r,d/=r;let v=1-Math.abs(b)-Math.abs(d),m=Math.max(-v,0);b-=b>=0?m:-m,d-=d>=0?m:-m;let E=g/Math.hypot(b,d,v);y[w+0]=Math.round(b*E),y[w+1]=Math.round(d*E),y[w+2]=Math.round(v*E)}}else if(a==="QUATERNION"){Co(n===8);let y=new Int16Array(e.buffer);for(let g=0;g<4*t;g+=4){let w=y[g+3],b=w&3,d=Math.SQRT1_2/(w|3),r=y[g+0]*d,v=y[g+1]*d,m=y[g+2]*d,E=Math.sqrt(Math.max(0,1-r**2-v**2-m**2));y[g+(b+1)%4]=Math.round(r*32767),y[g+(b+2)%4]=Math.round(v*32767),y[g+(b+3)%4]=Math.round(m*32767),y[g+(b+0)%4]=Math.round(E*32767)}}else if(a==="EXPONENTIAL"){Co((n&3)===0);let y=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let b=y[w],d=b>>24,r=b<<8>>8;g[w]=2**d*r}}else if(a==="COLOR"){Co(n===4||n===8);let y=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let d=g[b+0],r=w[b+1],v=w[b+2],m=g[b+3],B=(1<<31-Math.clz32(m)+1)-1,I=d+r-v,C=d+v,S=d-r-v,Q=m&B>>1;Q=Q<<1|Q&1;let R=y/B;g[b+0]=Math.round(I*R),g[b+1]=Math.round(C*R),g[b+2]=Math.round(S*R),g[b+3]=Math.round(Q*R)}}};function Gt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}So.decodeIndexBuffer=(e,t,n,o)=>{Co(o[0]===225),Co(t%3===0),Co(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let c=t/3,s=1,i=s+c,u=o.length-16;function x(){let g=0;for(let w=0;;w+=7){let b=o[i++];if(g|=(b&127)<<w,b<128)return g}}let A=0,l=0,f=new Uint32Array(32),p=new Uint32Array(16);function h(g){return l+=Qi(g)}let y=0;for(let g=0;g<c;g++){let w=o[s++],b=w>>>4,d=w&15;if(b<15){let r=f[(b<<1)+0],v=f[(b<<1)+1],m=-1;if(d===0)m=A++,Gt(p,m);else if(d<13)m=p[d];else if(d===13)m=--l,Gt(p,m);else if(d===14)m=++l,Gt(p,m);else if(d===15){let E=x();m=h(E),Gt(p,m)}Gt(f,v),Gt(f,m),Gt(f,m),Gt(f,r),a[y++]=r,a[y++]=v,a[y++]=m}else{let r=-1,v=-1,m=-1;if(d<14){let E=o[u+d],B=E>>>4,I=E&15;r=A++,B===0?v=A++:v=p[B-1],I===0?m=A++:m=p[I-1],Gt(p,r),B===0&&Gt(p,v),I===0&&Gt(p,m)}else{let E=o[i++];E===0&&(A=0);let B=E>>>4,I=E&15;d===14?r=A++:r=h(x()),B===0?v=A++:B===15?v=h(x()):v=p[B-1],I===0?m=A++:I===15?m=h(x()):m=p[I-1],Gt(p,r),(B===0||B===15)&&Gt(p,v),(I===0||I===15)&&Gt(p,m)}Gt(f,r),Gt(f,v),Gt(f,v),Gt(f,m),Gt(f,m),Gt(f,r),a[y++]=r,a[y++]=v,a[y++]=m}}};So.decodeIndexSequence=(e,t,n,o)=>{Co(o[0]===209),Co(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let c=1;function s(){let u=0;for(let x=0;;x+=7){let A=o[c++];if(u|=(A&127)<<x,A<128)return u}}let i=new Uint32Array(2);for(let u=0;u<t;u++){let x=s(),A=x&1,l=Qi(x>>>1);a[u]=i[A]+=l}};So.decodeGltfBuffer=(e,t,n,o,a,c)=>{let s={ATTRIBUTES:So.decodeVertexBuffer,TRIANGLES:So.decodeIndexBuffer,INDICES:So.decodeIndexSequence};Co(s[a]!==void 0),s[a](e,t,n,o,c)};So.decodeGltfBufferAsync=(e,t,n,o,a)=>{let c=new Uint8Array(e*t);return So.decodeGltfBuffer(c,e,t,n,o,a),Promise.resolve(c)};function ZA(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!l2(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function l2(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var e1=`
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
`;var ps={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var A2=1.5,t1=[378,137],o1=[.85,.15],u2=2.35,d2=[31,47,71],ki=e=>e.toFixed(5),h2="float skyRate(float v){ float r = "+ki(ps.rateStops[0][1])+`;
`+ps.rateStops.slice(1).map(([e,t],n)=>{let[o]=ps.rateStops[n];return` r = mix(r, ${ki(t)}, clamp((v - ${ki(o)}) / ${ki(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,v0=`uniform float uSkyShift, uSkyNear;
`+h2+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,x0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Ti=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],n1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,m2=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,p2=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${n1(Ti[0][1])};
  ${Ti.slice(1).map(([e,t],n)=>`c = mix(c, ${n1(t)}, clamp((t - ${Ti[n][0].toFixed(2)}) / ${(e-Ti[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`;function r1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:a,visibleSunOn:c,billow:s=!0,still:i=!1}){let u=new Ce(new rr(2900,48,32),new ct({side:t0,fog:!1,depthWrite:!1}));u.material.defines={USE_UV:""};let x={value:0};u.material.onBeforeCompile=M=>{M.uniforms.uAirTile=mn.air,M.uniforms.uAirDrift=x,M.uniforms.uVisibleSun=a,M.vertexShader=`varying vec3 vDomeDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),M.fragmentShader=m2+p2+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},u.material.customProgramCacheKey=()=>"sky-dome",u.renderOrder=2,e.add(u);let A=new Rn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,M=>{o&&!n&&o(M)});n&&(A.userData.halved=!0),A.colorSpace=fo,A.wrapS=As;let l={value:0},f={value:0},p={value:new j},h=null;s&&(h=new Rn().load("./sky_billow.png?v="+t),h.wrapS=As,h.wrapT=Qn,h.minFilter=Ht,h.generateMipmaps=!1);let y=2500,g=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),b=y*.747*(g-w),d=new ct({map:A,side:t0,fog:!1,depthWrite:!1,transparent:!0});d.onBeforeCompile=M=>{M.uniforms.uVisibleSun=a,M.uniforms.uVisibleSunOn=c,M.uniforms.uSkyShift=l,M.uniforms.uSkyNear=f,h&&(M.uniforms.uSkyBillow=p,M.uniforms.uSkyBillowMap={value:h}),M.vertexShader=`varying vec3 vSkyDirection;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),M.fragmentShader=Ri+`varying vec3 vSkyDirection;
`+v0+x0+(h?`#define SKY_BILLOW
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
       diffuseColor.a *= smoothstep(0.02, 0.16, vMapUv.y);   // bottom seam too`)};let r=new Ce(new Pt(y,y,b,96,1,!0),d);r.position.y=y*.747*w+b/2,r.renderOrder=-2,r.onBeforeRender=(M,k,N)=>{let L=N.matrixWorld.elements;f.value=1-Ct.smoothstep(Math.hypot(L[12]-14,L[14]),45,100)},e.add(r);let v=u.geometry.index.array,m=u.geometry.parameters.widthSegments*6,E=13.5*m,B=v.slice(E,E+2*m);v.copyWithin(E,E+2*m),v.set(B.subarray(m),v.length-2*m),v.set(B.subarray(0,m),v.length-m),u.material.onBeforeRender=(M,k,N,L)=>{let z=N.matrixWorld.elements,F=0;if(A.version&&r.visible&&d.visible&&d.opacity===1&&r.layers.test(N.layers)&&N.isPerspectiveCamera&&N.near<5&&z[12]**2+z[14]**2<1e6&&z[13]>-100&&z[13]<500){let T=N.projectionMatrix.elements;F=z[13]<0||T[2]||T[6]?1:2}L.setDrawRange(0,L.index.count-m*F)};let I=0,C=Math.PI*2,S=u2*ps.billowPeak/Math.sqrt(1.5);function Q(M){I=M;let k=o1[0]*Math.sin(C*I/t1[0])+o1[1]*Math.sin(C*I/t1[1]);l.value=A2/360*k,x.value=I/9e3,p.value.set(...d2.map(N=>S*Math.sin(C*I/N)))}function R(M){i||Q(I+M)}return{panoTex:A,billowTex:h,dome:u,band:r,shift:l,near:f,update:R,setTime:Q,get t(){return I}}}var zn=.02,Ia=9.8,a1=new j(.84,.24,.485).normalize(),g2=`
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
  }`,v2=`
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
  }`,s1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,x2=`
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
  }`,y2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${s1}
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
  }`,w2=`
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
  }`,E2=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,b2=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,B2=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,I2=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${s1}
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
  }`;function i1({scene:e,camera:t,rand:n=Math.random}){let o=(ee,$)=>ee+($-ee)*n(),a=0,c=[0,1,2].map(()=>{let ee={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:a1},uSea:{value:zn},uWet:{value:1}},$=new Ce(new nt,new Ft({uniforms:ee,vertexShader:g2,fragmentShader:v2,side:it,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:ee,leap:null}}),s=c[0].mesh,i=!1;function u(ee){ee.material.map&&(ee.material.map.colorSpace=fo);for(let $ of c)$.mesh.geometry=ee.geometry,$.u.uMap.value=ee.material.map;i=!0}let x=new Pt(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let ee={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:a1},uC:{value:new j}},$=new Ce(x,new Ft({uniforms:ee,vertexShader:x2,fragmentShader:y2,transparent:!0,depthWrite:!1,side:it,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:ee,t0:-1e9,life:1}}),l=new di(.5,40).rotateX(-Math.PI/2),f=Array.from({length:6},()=>{let ee={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},$=new Ce(l,new Ft({uniforms:ee,vertexShader:B2,fragmentShader:I2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:ee,t0:-1e9,life:1,r:.5}}),p=new Fo(1,1),h=Array.from({length:8},()=>{let ee={uAge:{value:0},uOpacity:{value:.2}},$=new Ce(p,new Ft({uniforms:ee,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:b2,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:ee,t0:-1e9,life:1.3,p:new j,size:.4}}),y=160,g=new nt,w=new Float32Array(y*12),b=[];for(let ee=0;ee<y;ee++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],ee*12);let $=ee*4;b.push($,$+1,$+2,$,$+2,$+3)}g.setAttribute("position",new Ue(w,3)),g.setIndex(b),g.userData.dynamic=!0;let d=new Ue(new Float32Array(y*12),3),r=new Ue(new Float32Array(y*12),3),v=new Ue(new Float32Array(y*4).fill(-1e9),1),m=new Ue(new Float32Array(y*4),1);g.setAttribute("aP0",d),g.setAttribute("aV0",r),g.setAttribute("aT0",v),g.setAttribute("aSize",m);let E={uT:{value:0},uPx:{value:.001},uSea:{value:zn}},B=new Ce(g,new Ft({uniforms:E,vertexShader:w2,fragmentShader:E2,transparent:!0,depthWrite:!1,side:it,fog:!1}));B.frustumCulled=!1,B.visible=!1,e.add(B);let I=0,C=-1;function S(ee,$,Z,me=a){let de=I;I=(I+1)%y;for(let le=de*4;le<de*4+4;le++)d.setXYZ(le,ee.x,ee.y,ee.z),r.setXYZ(le,$.x,$.y,$.z),v.setX(le,me),m.setX(le,Z);d.needsUpdate=r.needsUpdate=v.needsUpdate=m.needsUpdate=!0,C=Math.max(C,me+1.7)}let Q=null,R=0,M=[-1e9,-1e9,-1e9,-1e9];function k(ee){Q=ee}let N=ee=>ee.reduce(($,Z)=>a-Z.t0>Z.life?Z:a-$.t0>a-Z.t0?$:Z,ee[0]),L=new j,z=new j;function F(ee,$,Z,me,de=0){let le=Z?1+.6*de:.45,ge=Z?.8:.4,pe=N(A);pe.t0=a,pe.life=ge,pe.mesh.position.set(ee,zn-.01,$),pe.mesh.visible=!0,pe.u.uR0.value=Z?.08:.04,pe.u.uR1.value=Z?.15*le:.08,pe.u.uH.value=Z?o(.4,.52)*le:o(.22,.3),pe.u.uSeed.value=n(),pe.u.uC.value.set(ee,zn,$);let Te=N(f);Te.t0=a,Te.life=Z?3.2:2,Te.r=Z?.55*le:.3,Te.mesh.position.set(ee,zn+.004,$),Te.mesh.visible=!0,Te.u.uSeed.value=n(),Te.u.uC.value.set(ee,zn,$);let _e=Math.round(Z?o(22,34)*Math.min(le,1.4):o(8,12)),Le=pe.u.uR1.value;for(let ae=0;ae<_e;ae++){let he=o(0,Math.PI*2),ne=o(55,80)*Math.PI/180,re=Z?o(1.5,3):o(1.1,2.2);L.set(ee+Math.cos(he)*Le*.8,zn+o(.02,.12),$+Math.sin(he)*Le*.8),z.set(Math.cos(he)*Math.cos(ne)*re+me.x*.15,Math.sin(ne)*re,Math.sin(he)*Math.cos(ne)*re+me.z*.15),S(L,z,o(.015,.03),a+(Z?.06:0)+o(0,.05))}if(Z)for(let ae=0;ae<3;ae++){let he=N(h);he.t0=a+.05*ae,he.life=o(1,1.5),he.size=o(.35,.6)*le,he.p.set(ee+o(-.15,.15),zn+o(.1,.25),$+o(-.15,.15)),he.u.uOpacity.value=o(.05,.1)}if(Q){let ae=R;R=(R+1)%4,Q[ae].set(ee,$,0,Z?1:.6),M[ae]=a}}let T=new Yt,D=new Yt,P=new rt,G=new j(0,1,0),_=new j(0,0,1),H=new j,U=new j,W=new j;function V(ee,$,Z=o(0,Math.PI*2)){let me=i&&c.find(Ie=>!Ie.leap);if(!me)return!1;let de=o(.5,.66),le=o(.4,.75),ge=.55*de,pe=le+ge,Te=Math.sqrt(2*pe/Ia),_e=2*Te,Le=Ia*Te,ae=o(1.7,2.6),he=ae/_e,ne=(Le-Math.sqrt(Le*Le-2*Ia*ge))/Ia,re=n()<.55?o(.6,1):o(0,.3);return me.leap={t0:a,L:de,dur:_e,vy:Le,vh:he,dir:new j(Math.cos(Z),0,Math.sin(Z)),x0:ee,z0:$,depth:ge,tOut:ne,tIn:_e-ne,roll:(n()<.5?-1:1)*(.15+.75*re),slap:re,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},me.mesh.scale.setScalar(de),me.mesh.visible=!0,!0}let X=[];function q(ee){if(!i)return!1;let $=a,Z=o(0,Math.PI*2),me=null;for(let de of ee){let le=de===me;me=de,le||(Z=o(0,Math.PI*2)),X.push({at:$,x:de.x+(le?o(-1.6,1.6):0),z:de.z+(le?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=le?o(.25,1.1):o(.4,2.2)}return!0}function Y(ee,$,Z){return Z.set(ee.x0+ee.dir.x*ee.vh*$,zn-ee.depth+ee.vy*$-.5*Ia*$*$,ee.z0+ee.dir.z*ee.vh*$)}function oe(ee,$){let Z=ee.leap,me=a-Z.t0,de=ee.u;if(me>Z.dur+.25){ee.leap=null,ee.mesh.visible=!1;return}Y(Z,me,ee.mesh.position);let le=Math.max(0,me-.05);U.set(Z.dir.x*Z.vh,Z.vy-Ia*le,Z.dir.z*Z.vh),P.lookAt(U,H,G),T.setFromRotationMatrix(P);let ge=Math.min(1,Math.max(0,(me-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));T.multiply(D.setFromAxisAngle(_,Z.roll*(ge*ge*(3-2*ge)))),ee.mesh.quaternion.copy(T);let pe=me-Z.tOut,Te=me<Z.tOut?1:Math.exp(-Math.max(0,pe)/.12);Z.phase+=$*(me<Z.tOut?8:5)*6.2832,de.uPhase.value=Z.phase,de.uAmp.value=.1*Te+.012,de.uFlex.value=Z.kick*.5*(.15*ce(.55,.95,ge)-.1*Math.exp(-Math.max(0,pe)/.1)*(me>Z.tOut?1:0)),pe>0&&pe<.22&&n()<Math.min(1,$*50)&&(ee.mesh.localToWorld(W.set(0,0,-.42)),S(W,U.clone().multiplyScalar(.5).add(z.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&me>=Z.tOut&&(Z.crossed=1,Y(Z,Z.tOut,L),F(L.x,L.z,!1,U)),Z.crossed===1&&me>=Z.tIn&&(Z.crossed=2,Y(Z,Z.tIn,L),F(L.x,L.z,!0,U,Z.slap))}function ce(ee,$,Z){let me=Math.min(1,Math.max(0,(Z-ee)/($-ee)));return me*me*(3-2*me)}function fe(ee){a+=ee;for(let $=X.length-1;$>=0;$--)if(a>=X[$].at){let Z=X.splice($,1)[0];V(Z.x,Z.z,Z.a)}for(let $ of c)$.leap&&oe($,ee);for(let $ of A){let Z=(a-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of f){let Z=(a-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of h){let Z=(a-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(B.visible=a<C,E.uT.value=a,B.visible&&(E.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),Q)for(let $=0;$<4;$++){let Z=a-M[$];Z>4.5?Q[$].w=0:Q[$].z=Z}}return{fish:s,fishes:c.map(ee=>ee.mesh),setModel:u,setRipples:k,start:V,school:q,update:fe,splash:F,parts:{crowns:A,foams:f,mists:h,drops:B},get active(){return X.length>0||c.some(ee=>ee.leap)},get ready(){return i}}}var{sin:Ca,cos:gs,PI:Sa,min:Hr,max:Nr,hypot:C2,abs:f1}=Math,y0=2*Sa,S2=(e,t,n)=>e+(t-e)*n;var xo=6,Ma=7,c1=[.9,1.02,1.08,1.04,.92,.66],M2=.088,l1={full:[0,3,1,4,0,2,5,xo,xo,xo,xo,xo,Ma,Ma],light:[0,3,1,4,2,xo,xo,xo,Ma,Ma]},Q2=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],R2=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],k2=(e,t)=>{let n=e.length-1,o=Hr(n-1e-6,Nr(0,t*n)),a=Math.floor(o),c=o-a,s=i=>e[Nr(0,Hr(n,i))];return[0,1].map(i=>{let u=s(a-1)[i],x=s(a)[i],A=s(a+1)[i],l=s(a+2)[i];return .5*(2*x+(A-u)*c+(2*u-5*x+4*A-l)*c*c+(3*x-u-3*A+l)*c*c*c)})};function T2(e,t,n){let o=k2(t?R2:Q2,n),a=(i,u)=>Nr(0,1-f1(n-i)/u),c=Nr(0,Hr(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(s+=c*(t?.022*gs(n*y0*11)+(e===2?0:.1*a(.5,.06)):.016*gs(n*y0*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(s-=t?.05:.03*a(.4,.2)),[o[0]*s,o[1]*s]}function D2(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,i,u,x,A)=>(s.pos.push(...i),s.nor.push(...u),s.part.push(...x),s.ink.push(...A),s.pos.length/3-1);e.forEach((s,i)=>{let u=i*7%10/10,x=(l,f)=>l.forEach(([p,h,y,g,w],b)=>{let d=l[Nr(0,b-1)],r=l[Hr(l.length-1,b+1)],v=-(r[1]-d[1])/(f1(r[0]-d[0])+1e-6);for(let m=0;m<f;m++){let E=m/f*y0,B=C2(1,v),I=o(t,[h*gs(E),g+y*Ca(E),p],[gs(E)/B,Ca(E)/B,v/B],[i,0,u,s],w);if(b){let C=I-f,S=I-m+(m+1)%f;t.index.push(C,S-f,I,S-f,S,I)}}}),A=(l,f,p)=>l.forEach((h,y)=>{let g=o(t,[h[0]-f,h[1],h[2]],[0,1,0],[i,0,u,s],p);o(t,[h[0]+f,h[1]+f,h[2]],[0,1,0],[i,0,u,s],p),y&&t.index.push(g-2,g-1,g,g-1,g+1,g)});if(s<6){let l=M2*c1[s],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],p=f.map(y=>y*.42),h=c1[s];x([[-.03,3e-4,3e-4,0,p],[-.0285,.0026,.0024,0,p],[-.024,.0033,.003,0,p],[-.0205,.0024,.0024,0,p],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,p],[.014,.0036,.0034,-4e-4,p],[.026,.0026,.0025,-.0012,p],[.035,4e-4,4e-4,-.002,p]].map(([y,g,w,b,d])=>[y*h,g*h,w*h,b*h,d]),8);for(let y of[-1,1]){A([[y*.0014,.002,-.0275],[y*.007,.006,-.0385],[y*.012,.0085,-.048]].map(g=>g.map(w=>w*h)),42e-5*h,[.1,.075,.055]),A([[y*.0118,.0084,-.0476],[y*.013,.009,-.05]].map(g=>g.map(w=>w*h)),.0011*h,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])A([[y*.003,-.003,g],[y*.009,-.004,g-.003],[y*.012,-.013,g-.001]].map(w=>w.map(b=>b*h)),4e-4*h,[.08,.06,.045])}for(let y of[-1,1])for(let g of[1,0]){let b=[.34,.72,1],d=g?5e-4:-.0085,r=o(t,[y*.0028*h,.0016,d*h],[0,1,0],[i,y*(1+g),0,s],[0,0,0]),v=b.map(m=>Array.from({length:27},(E,B)=>{let[I,C]=T2(s,g,B/26).map(Q=>Q*m),S=.055*Ca(Hr(1,I)*Sa)+(g?0:.01);return o(t,[y*(.0028*h+I*l),.0016+S*l,d*h-C*l],[-y*.16*gs(Hr(1,I)*Sa),1,0],[i,y*(1+g),m,s],[I,C,B/26])}));for(let m=0;m<26;m++){t.index.push(r,v[0][m],v[0][m+1]);for(let E of[0,1])t.index.push(v[E][m],v[E+1][m],v[E][m+1],v[E][m+1],v[E+1][m],v[E+1][m+1])}}}else if(s===xo){let l=[.016,.014,.013],f=[.62,.37,.03],p=[.72,.68,.58];x([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,p],[.0168,.0052,.005,-.0024,p],[.019,4e-4,4e-4,-.0032,p]],10);for(let h of[-1,1]){A([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((y,g)=>A([[h*.0045,-.004,y],[h*.0085,-.0075,y+.001+.002*g],[h*.0075,-.0125,y+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:l));for(let y of[0,1])a(i,h,y,y?.0125:.0185,y?.0052:.0068,[h*.0052,.0062,y?-.001:-.004],s,.28)}}else{let l=[.1,.3,.06],f=[.02,.2,.52],p=[.012,.022,.03],h=[.03,.16,.12],y=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,p],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,p]];for(let g=0;g<=18;g++){let w=g/18;y.push([w*.078,S2(.0032,.0021,w**.6)*(1+.22*Nr(0,w-.8)*5),.0024,-.0016*Ca(w*Sa*.9)-.004*w*w,g%2?f:g%4?[.016,.11,.3]:p])}y.push([.08,3e-4,3e-4,-.004,p]),x(y,8);for(let g of[-1,1]){A([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,p);for(let w of[0,1])a(i,g,w,.064,w?.0185:.015,[g*.003,.0062,w?-.005:-.015],s,w?-.1:.1)}}});function a(s,i,u,x,A,l,f,p){let h=f===xo?7:12,y=-1;for(let g=0;g<=h;g++){let w=g/h,b=A*(f===xo?Ca(Sa*(.08+.88*w))**.7:Hr(1,.22+3.2*w)**.7*(1-Nr(0,(w-.72)/.28)**2.2)**.5*(u?1-.25*w:.78+.22*w)),d=-p*x*w,r=[.38,-.62].map(v=>o(n,[l[0]+i*w*x,l[1]+.04*x*Ca(w*Sa),l[2]+d-v*b],[0,1,0],[s,i*(1+u),w,f],[w*x,v*b,v>0?0:1]));y>=0&&n.index.push(y,y+1,r[0],y+1,r[1],r[0]),y=r[0]}}let c=s=>{let i=new nt;for(let[u,x,A]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])i.setAttribute(u,new ze(A,x));return i.setIndex(s.index),i.boundingSphere=new so(new j,1e4),i};return{solid:c(t),clear:c(n)}}var z2=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,A1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,_2=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,L2=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${A1}
${_2}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),F2=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${A1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function u1({scene:e,phone:t=!1}){let n=t?l1.light:l1.full,o=n.length,a=Array.from({length:o},()=>new pt),c=Array.from({length:o},()=>new pt),s={value:0},{solid:i,clear:u}=D2(n),x={flyAt:{value:a},flyHow:{value:c},flyClock:s},A=(y,g,w)=>{let b=new Ce(y,new Ft({uniforms:x,vertexShader:z2(o),fragmentShader:g,side:it,fog:!1,...w}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},l=A(i,L2,{}),f=A(u,F2,{transparent:!0,depthWrite:!1});l.name="insects",f.name="insect_wings",f.renderOrder=3;let p=y=>n.flatMap((g,w)=>(y==="butterfly"?g<6:g===y)?[w]:[]);function h(y,g,w,b,d,r,v,m,E=1){a[y].set(g,w,b,d),c[y].set(r,v,m,E)}return{mesh:l,wings:f,roll:n,of:p,pose:h,at:a,how:c,clock:s,held:!1,away:y=>{c[y].w=0},show(){l.visible=c.some(y=>y.w>0),f.visible=n.some((y,g)=>y>=xo&&c[g].w>0)}}}var H2=e=>Math.min(1,Math.max(0,e));function gn(e){let t=H2(e);return t*t*(3-2*t)}function d1(e,t,n,o,a=.02){let c=n-a;if(!e||c<-.05||c>.055)return n;let s=(t-e.x0)/e.cw-.5,i=(o-e.z0)/e.ch-.5,u=Math.floor(s),x=Math.floor(i),A=e.N;if(u<2||u>=A-3||x<2||x>=A-3)return n;let l=s-u,f=i-x,p=0;for(let y=0,g=u-2+A*(x-2);y<6;y++,g+=A){let w=y===0?1-f:y===1?4-3*f:y===2?6-2*f:y===3?4+2*f:y===4?1+3*f:f,b=e.h;p+=w*((1-l)*b[g]+(4-3*l)*b[g+1]+(6-2*l)*b[g+2]+(4+2*l)*b[g+3]+(1+3*l)*b[g+4]+l*b[g+5])}let h=p/256-n;return n+Math.max(-.011,Math.min(.011,h))*gn((.054-c)/.035)*gn((c+.05)/.031)*gn((.036-Math.abs(h))/.02)}function Di(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-gn((n-1.16)/1.81)*(1-.68*gn((o-.22)/.69))}function h1(e,t){let n=gn((t-13.55)/1.67),o=10.6-.29*gn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function m1(e,t){return Math.max(11.85-t,t-15.66,h1(e,t))}function p1(e,t){return gn((t-11.65)/1.3)*gn((15.7-t)/.45)*(1-gn(h1(e,t)/.31))}function g1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var ht={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},w0=`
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
`,E0=w0+`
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
`,v1=`
${E0}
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
`;var{sin:Mo,cos:fr,PI:B0,min:N2,max:P2,abs:I0,hypot:x1,sqrt:w1}=Math,Qa=2*B0,G2=(e,t,n)=>e+(t-e)*n,zi=[36,52],vn=.02,C0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],U2=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],W2=(e,t)=>{let n=e-ht.centre[0],o=t-ht.centre[1];return I0(n*ht.axis[0]+o*ht.axis[1])<5.5&&I0(o*ht.axis[0]-n*ht.axis[1])<2.4},y1=[-.72,-.17];function E1(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of C0){let c=[];for(let s=0;s<9e3&&c.length<a.pads;s++){let i=n()*Qa,u=a.r*w1(n()),x=a.at[0]+fr(i)*u*1.25,A=a.at[1]+Mo(i)*u,l=n()*Qa,f=n(),p=e(x,A);if(p==null||p<y1[0]||p>y1[1]||U2.some(([y,g,w])=>x1(x-y,A-g)<w)||W2(x,A))continue;let h=.085+.085*f**1.3;c.some(y=>x1(y[0]-x,y[2]-A)<.98*(y[3]+h))||c.push([x,p,A,h,l,f])}o.push(...c)}return{pads:o}}function b1(e,{level:t,time:n},o=!1){let a=E1(e).pads,c=[],s=[],i=[],u=[],x=o?16:22,A=(y,g,w)=>(c.push(...y),s.push(g[0],g[1]),i.push(...w),c.length/3-1);for(let[y,,g,w,b,d]of a){let r=d>.82?.02:.004,v=[0,.5,.86,1],m=c.length/3;v.forEach((E,B)=>{for(let I=0;I<=x;I++){let C=b+.2+(Qa-.4)*I/x,S=1+.03*Mo(C*5+d*30)+.02*Mo(C*9),Q=w*E*(B?S:0),R=B?1:0;A([y+fr(C)*Q*R,vn+.007+r*E**4*(1+.5*Mo(C*3+d*9))+.0025*E*E*Mo(C*4+d*20),g+Mo(C)*Q*R],[y,g],[d*.9,(C-b)/Qa,E])}});for(let E=0;E<v.length-1;E++)for(let B=0;B<x;B++){let I=m+E*(x+1)+B;E&&u.push(I,I+1,I+x+1),u.push(I+1,I+x+2,I+x+1)}}let l=a.filter((y,g)=>g%4===1&&y[5]<.8);l.forEach(([y,,g,w,b,d],r)=>{let v=b+3,m=y+fr(v)*w*1.05,E=g+Mo(v)*w*1.05,B=.07+.02*(d*7.3%1),I=r%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,Q,R,M,k],N)=>{for(let L=0;L<S;L++){let z=b+(L+N*.37)/S*Qa,F=B*Q,T=G2(1.35,R,I),D=fr(z),P=Mo(z),G=c.length/3;for(let _=0;_<=3;_++)for(let H=-1;H<=1;H++){let U=_/3,W=M/.024*.3*B*Mo(B0*N2(1,.12+U*.8))**.8*(_===3?.1:1)*H,V=F*Mo(T)*U+F*.22*U*U-F*.16*(1-I0(H))*Mo(B0*U);A([m+D*(F*fr(T)*U+.006)-P*W,vn+.012+.004*N+V,E+P*(F*fr(T)*U+.006)+D*W],[y,g],[k+d*.9,H,U])}for(let _=0;_<3;_++)for(let H=0;H<2;H++){let U=G+_*3+H;u.push(U,U+1,U+3,U+1,U+4,U+3)}}}),I===1)for(let S=0;S<14;S++){let Q=S*2.4,R=.004+.016*w1(S/14),M=fr(Q),k=Mo(Q),N=vn+.03+.014*(1-S/20),L=c.length/3;A([m+M*R*.5-k*.002,vn+.018,E+k*R*.5+M*.002],[y,g],[3,0,0]),A([m+M*R*.5+k*.002,vn+.018,E+k*R*.5-M*.002],[y,g],[3,0,0]),A([m+M*R*1.3,N,E+k*R*1.3],[y,g],[3,0,1]),u.push(L,L+1,L+2)}});let f=new nt;f.setAttribute("position",new ze(c,3)),f.setAttribute("floats",new ze(s,2)),f.setAttribute("made",new ze(i,3)),f.setIndex(u),f.computeVertexNormals();{let y=f.attributes.normal;for(let g=0;g<y.count;g++)y.getY(g)<0&&y.setXYZ(g,-y.getX(g),-y.getY(g),-y.getZ(g))}let p=new ct({side:it});p.name="water_lilies",p.customProgramCacheKey=()=>"water-lilies",p.onBeforeCompile=y=>{Object.assign(y.uniforms,{lilyLevel:t,lilyTime:n}),y.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+y.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${vn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(vn-.05).toFixed(3)}, floats.y), smoothstep(${zi[0].toFixed(1)}, ${zi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),y.fragmentShader=`varying vec3 vLily;
`+y.fragmentShader.replace("#include <color_fragment>",O2)};let h=new Ce(f,p);return h.name="water_lilies",h.userData.pads=a.length,h.userData.flowers=l.length,f.computeBoundingSphere(),h}var b0={toward:[-.866,-.5],run:1.02};function B1(e,{level:t},n=!1){let o=n?9:14,a=[],c=[],s=[];for(let[A,,l,f,p]of E1(e).pads){let h=P2(.03,vn-e(A,l)),y=h*b0.run;for(let[g,w,b,d,r,v]of[[-.012,-.008,1.02,1.2,0,.34],[b0.toward[0]*y,b0.toward[1]*y,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let m=a.length/3,E=A+g,B=l+w,I=(C,S,Q)=>{a.push(E+fr(S)*f*C,vn+.0035,B+Mo(S)*f*C),c.push(r,Q)};I(0,0,v);for(let[C,S]of[[b*.82,v],[b*d,0]])for(let Q=0;Q<o;Q++)I(C,p+Q/o*Qa,S);for(let C=0;C<o;C++){let S=m+1+C,Q=m+1+(C+1)%o;s.push(m,Q,S,S,Q,S+o,Q,Q+o,S+o)}}}let i=new nt;i.setAttribute("position",new ze(a,3)),i.setAttribute("shade",new ze(c,2)),i.setIndex(s),i.computeBoundingSphere();let u=new Ft({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:it,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${vn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(zi[0]*.7).toFixed(1)}, ${zi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),x=new Ce(i,u);return x.name="lily_shade",x.renderOrder=2,x}var O2=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var _n=.02,S0=new j(14,0,0),Ra={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function I1(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ka=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function _i(e,t={},{side:n=it,blending:o=gf}={}){return new Ft({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function C1({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,seed:c=Math.random()*1e9|0}){let s=I1(c),i=(K,J)=>K+(J-K)*s(),u=0,x=new j,A=new j;function l(K,J,se=.7){t.getWorldDirection(x),x.y=0,x.lengthSq()<1e-6&&x.set(0,0,-1),x.normalize();let we=Math.atan2(x.x,x.z)+(s()-.5)*se,be=i(K,J);return new j(t.position.x+Math.sin(we)*be,0,t.position.z+Math.cos(we)*be)}let f=u1({scene:e,phone:a}),p=f.of("butterfly").map(K=>({id:K,ph:s()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:s()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),h=[],y={x0:-14,x1:38,z0:-20,z1:18},g=()=>!1;function w(K,J,se){for(let we=0;we<30;we++){let be=K?new j(K.x+i(-se,se),0,K.z+i(-se,se)):new j(i(y.x0,y.x1),0,i(y.z0,y.z1));if(!(K&&Math.hypot(be.x-K.x,be.z-K.z)<J)&&n(be.x,be.z)>.25&&!g(be.x,be.z))return be}return null}let b=!1,d=!1,r=i(15,35);function v(K){let J=p[0],se=K?new j(K.x,0,K.z):w(l(5,8,.3),0,1.5);return se?(J.pos.set(se.x,n(se.x,se.z)+J.h,se.z),J.goal=w(se,1,3),d=!0,!0):!1}let m=(K,J)=>(K[0]-J[0])**2+(K[1]-J[1])**2+(K[2]-J[2])**2;function E(K,J){let se=h.filter(we=>we[3]>1&&!p.some(be=>be!==K&&be.perch&&m(be.perch,we)<.06));return se.length?(K.perch=J||se[Math.floor(s()*se.length)],K.sat=0,K.stay=i(9,26),!0):!1}function B(K,J,se,we){let be=K.perch,Ge=A.set(be[0]-K.pos.x,0,be[2]-K.pos.z),$e=Ge.length(),Qt=be[1]+.012;if(K.sat){K.sat+=J,K.pos.lerp(A.set(be[0],Qt,be[2]),Math.min(1,J*5));let It=.16+1.3*ka(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));K.open+=(It-K.open)*Math.min(1,J*3.2),(K.sat>K.stay||t.position.distanceToSquared(K.pos)<.12)&&(K.perch=null,K.rest=0,K.goal=w(K.pos,2,6)||w()||K.goal,K.vel.set(0,0,.6))}else{let It=Math.min(1.1,.25+$e*.9),po=Math.atan2(Ge.z,Ge.x)+Math.min(1,$e)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));K.vel.lerp(A.set(Math.cos(po)*It,0,Math.sin(po)*It),Math.min(1,J*4)),$e<.25?(K.pos.x+=(be[0]-K.pos.x)*Math.min(1,J*3.5),K.pos.z+=(be[2]-K.pos.z)*Math.min(1,J*3.5)):K.pos.addScaledVector(K.vel,J);let Rt=Qt+Math.min(.7,$e*.6)+.06*Math.sin(se*3.1)*Math.min(1,$e);K.pos.y+=(Rt-K.pos.y)*Math.min(1,J*3),K.vel.lengthSq()>1e-4&&$e>.12&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*Math.sin(se*24)),$e<.02&&Math.abs(Qt-K.pos.y)<.02&&(K.sat=.001)}f.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.03*Math.sin(se*1.3),K.sat?.22:.1,K.open,we)}let I=f.of(xo).map(K=>({id:K,from:null,to:null,t0:0,fly:1,hold:1,ph:s()*9,yaw:0}));function C(K){let J=K.to||h[Math.floor(s()*h.length)],se=null;for(let we=0;we<14;we++){let be=h[Math.floor(s()*h.length)],Ge=m(be,J);Ge>.004&&!I.some($e=>$e.to===be)&&(!se||Ge<m(se,J)&&s()<.85)&&(se=be)}K.from=J,K.to=se||J,K.t0=u,K.fly=.7+Math.sqrt(m(K.from,K.to))/.85,K.hold=i(1.2,5)}function S(){if(!h.length||o&&!Q){I.forEach(K=>f.away(K.id));return}for(let K of I){(!K.to||u-K.t0>K.fly+K.hold)&&C(K);let J=Math.min(1,(u-K.t0)/K.fly),se=ka(0,1,J),we=Math.sin(J*Math.PI),be=u*1.7+K.ph,Ge=[0,1,2].map(It=>K.to[It]-K.from[It]),$e=J>=1,Qt=$e?.9*Math.sin(be*.8):0;if(J<.85&&Ge[0]*Ge[0]+Ge[2]*Ge[2]>1e-4){let It=Math.atan2(-Ge[0],-Ge[2]);K.yaw+=Math.atan2(Math.sin(It-K.yaw),Math.cos(It-K.yaw))*.12}f.pose(K.id,K.from[0]+Ge[0]*se+.05*we*Math.sin(be*3.1),K.from[1]+Ge[1]*se+.012+we*(.07+.05*Math.sin(be*2.3)),K.from[2]+Ge[2]*se+.05*we*Math.cos(be*2.7),K.yaw+Qt,.1*we*Math.sin(be*3.1),$e?.35+.08*Math.sin(be*4):-.12,$e?0:1)}}let Q=!1;function R(K){if(b||(b=!0,p.forEach(J=>{let se=w();se&&(J.pos.set(se.x,n(se.x,se.z)+.85,se.z),J.goal=w(se,2,8))})),o&&!d){p.forEach(J=>f.away(J.id));return}if(!o&&u>=r){let J=p[Math.floor(s()*p.length)],se=w(l(4,9,.5),0,1.5);se&&(J.goal=se),r=u+i(30,70)}p.forEach((J,se)=>{if(!J.goal)return;let we=u+J.ph,be=!o||J===p[0]||J.stay>1e5?1:0;if(J.perch){B(J,K,we,be);return}let Ge=A.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),$e=Ge.length();if($e<.6&&(J.rest+=K,J.rest>i(.5,3))){if(h.length&&s()<.3&&E(J))return;J.goal=s()<.75?w(J.pos,2,7)||J.goal:w()||J.goal,J.rest=0}let Qt=Math.atan2(Ge.z,Ge.x)+1.1*Math.sin(we*.9)+.6*Math.sin(we*2.3+se),It=($e<.6?.35:1.1)*(.75+.35*Math.sin(we*3.1));if(J.vel.lerp(new j(Math.cos(Qt)*It,0,Math.sin(Qt)*It),Math.min(1,K*3)),g(J.pos.x,J.pos.z)){let Ut=w();Ut&&(J.pos.set(Ut.x,n(Ut.x,Ut.z)+J.h,Ut.z),J.goal=w(Ut,2,8)||Ut)}else g(J.pos.x+J.vel.x*K,J.pos.z+J.vel.z*K)?(J.vel.multiplyScalar(-.6),J.goal=w(J.pos,2,7)||w()||J.goal):J.pos.addScaledVector(J.vel,K);g(J.goal.x,J.goal.z)&&(J.goal=w(J.pos,2,7)||w()||J.goal);let po=Math.sin(we*24)*(Math.sin(we*.7+se)>-.55?1:.12),Rt=n(J.pos.x,J.pos.z);!(Rt>.1)&&J.goal&&(J.goal=w(J.pos,0,4)||w()),J.pos.y+=(Math.max(Rt,.02)+J.h+.3*Math.sin(we*.8+se)+.08*po-J.pos.y)*Math.min(1,K*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*po),f.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(we*1.7),.12,J.open,be)})}let M=f.of(Ma).map(K=>({id:K,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),k=null,N=i(8,18);function L(){t.getWorldDirection(x);let K=C0.filter(({at:[J,se]})=>{let we=J-t.position.x,be=se-t.position.z,Ge=Math.hypot(we,be);return Ge>2&&Ge<24&&(we*x.x+be*x.z)/Ge>.3});if(K.length){let{at:[J,se]}=K[Math.floor(s()*K.length)];return new j(J,_n,se)}for(let J=0;J<24;J++){let se=l(3,16,1.1),we=n(se.x,se.z);if(we>-.25&&we<.18)return se.y=Math.max(we,_n),se}return null}function z(K){let J=K||L();if(!J)return!1;let se=s()<.6?1:2;return k={t0:u,dur:i(26,48),c:J,n:se},M.forEach((we,be)=>{we.from.set(J.x+i(-1,1),J.y+i(.9,1.4),J.z+i(-1,1)),we.to.copy(we.from),we.t0=u,we.hold=i(.6,2),we.pos.copy(we.from),be>=se&&f.away(we.id)}),!0}function F(){if(!k){!o&&u>=N&&!z()&&(N=u+10);return}let K=u-k.t0;if(K>k.dur){k=null,M.forEach(J=>f.away(J.id)),N=u+i(14,40);return}M.forEach((J,se)=>{if(se>=k.n)return;let we=(u-J.t0)/.45;if(we>=1&&u-J.t0>.45+J.hold){J.from.copy(J.pos);let Qt=k.c;J.to.set(Qt.x+i(-2.2,2.2),0,Qt.z+i(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),_n)+i(.85,1.5),K>k.dur-2&&(J.to.y+=6),J.t0=u,J.hold=i(.5,2.2)}let be=ka(0,1,Math.min(1,we));J.pos.lerpVectors(J.from,J.to,be),J.pos.y+=.02*Math.sin(u*7+se);let Ge=J.to.clone().sub(J.from);if(Ge.lengthSq()>1e-6){let Qt=Math.atan2(-Ge.x,-Ge.z);J.yaw+=Math.atan2(Math.sin(Qt-J.yaw),Math.cos(Qt-J.yaw))*.2}let $e=we>0&&we<1?Math.sin(we*Math.PI):0;f.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(u*2.1+se)*(1-$e),-.3*$e,1,Math.max(0,Math.min(1,K/.8,(k.dur-K)/.8)))})}let T=i1({scene:e,camera:t,rand:s}),D=i(4,7),P=new Io,G=new rt,_=new j(10,_n+.4,0),H=(K,J)=>{let se=n(K,J);return se===0||se<-.2},U=[0,1,2,3,4,5,6,7].map(K=>[7*Math.cos(K*Math.PI/4),7*Math.sin(K*Math.PI/4)]),W=[10.75,15.08],V=K=>H(K.x,K.z)&&Math.hypot(K.x-W[0],K.z-W[1])>20&&U.every(([J,se])=>n(K.x+J,K.z+se)<.05),X=K=>[0,1,2,3,4,5,6,7].some(J=>{let se=J*Math.PI/4;return[11,16,21].some(we=>n(K.x+Math.cos(se)*we,K.z+Math.sin(se)*we)>.05)});function q(){for(let K=0;K<80;K++){let J=new j(i(-40,62),_n+.4,i(-38,48)),se=J.distanceTo(t.position);if(P.containsPoint(J)&&se>8&&se<_.distanceTo(t.position)+4&&V(J)&&X(J))return J}for(let K=0;K<24;K++){let J=l(12,40,.8);if(V(J))return J}return null}function Y(K){t.updateMatrixWorld(),G.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(G);let J=K||q();if(!J)return!1;let se=s()<.35?1:s()<.55?2:3,we=[J];for(let be=1;be<se;be++)we.push(s()<.45?we[be-1]:q()||we[be-1]);return T.school(we)}let oe=!1;function ce(K){if(oe=K,K)for(let J of[...T.fishes,...Object.values(T.parts).flat().map(se=>se.mesh)])J&&(J.visible=!1)}function fe(K){oe||(T.update(K),!T.active&&!o&&u>=D&&(D=u+(Y()?i(12,22):2)))}let ee=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let K=_i(ee),J=new Ce(new Fo(.13,.21),K);return J.visible=!1,e.add(J),{l:J,m:K,st:null}}),Z=i(4,10);function me(K){let J=$.find(Ge=>!Ge.st);if(!J)return;let se=i(0,Math.PI*2),we=Ra.r*Math.sqrt(s()),be=K||new j(Ra.c.x+Math.cos(se)*we,i(Ra.y0,Ra.y1),Ra.c.z+Math.sin(se)*we);J.st={t0:u,p0:be.clone(),fall:i(.55,.85),sway:i(.25,.5),per:i(1.3,2.2),ph:i(0,6),spin:i(2,5),drift:new Ne(i(.15,.45),i(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(s()<.6?"#7d9a3c":s()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(be)}function de(){!o&&u>=Z&&(t.position.distanceTo(Ra.c)<70&&me(),Z=u+i(6,16)),$.forEach(K=>{let J=K.st;if(!J)return;let se=u-J.t0;if(J.landed<0){let we=J.p0.y-J.fall*se,be=J.p0.x+J.drift.x*se+J.sway*Math.sin(se*6.283/J.per+J.ph),Ge=J.p0.z+J.drift.y*se+J.sway*.6*Math.cos(se*6.283/J.per+J.ph),$e=n(be,Ge)+.03;K.l.position.set(be,Math.max(we,$e),Ge),K.l.rotation.set(se*J.spin,se*J.spin*.7+J.ph,.9*Math.sin(se*6.283/J.per+J.ph)),we<=$e&&(J.landed=u,K.l.rotation.set(-Math.PI/2+i(-.3,.3),0,i(0,6)))}else{let we=(u-J.landed)/6;K.m.uniforms.uAlpha.value=1-ka(.5,1,we),we>1&&(K.st=null,K.l.visible=!1,K.m.uniforms.uAlpha.value=1)}})}let le=1.45;function ge(){let K=[],J=[],se=[],we=[],be=[],Ge=ot=>new lt(ot),$e=Ge("#f3f4f2"),Qt=Ge("#a4adb5"),It=Ge("#e9bd3c"),po=Ge("#1c1c1c");function Rt(ot,Lt,go,Kt){return K.push(ot[0],ot[1],ot[2]),J.push(Lt.r,Lt.g,Lt.b),se.push(go),we.push(Kt[0],Kt[1],Kt[2]),K.length/3-1}function to(ot,Lt,go,Kt,Wt,$n,dn=12,Br=10,Xc=0){let Fp=K.length/3;for(let Ir=0;Ir<=Br;Ir++){let ua=Ir/Br*Math.PI,Mn=Math.cos(ua),da=Math.sin(ua);for(let $c=0;$c<=dn;$c++){let df=$c/dn*Math.PI*2,Zc=da*Math.cos(df),e0=da*Math.sin(df),Hp=typeof $n=="function"?$n(Zc,e0,Mn):$n,hf=1-Xc*Math.max(0,-Mn);Rt([Zc*Kt*hf,Lt+e0*Wt*hf,ot+Mn*go],Hp,-9,[Zc/Kt,e0/Wt,Mn/go].map((Np,Ix,Pp)=>Np/Math.hypot(...Pp)))}}for(let Ir=0;Ir<Br;Ir++)for(let ua=0;ua<dn;ua++){let Mn=Fp+Ir*(dn+1)+ua,da=Mn+dn+1;be.push(Mn,da,Mn+1,Mn+1,da,da+1)}}to(0,0,.26,.062,.06,(ot,Lt)=>Lt>.35&&Math.abs(ot)<.85?Qt:$e,12,10,.45),to(.265,.04,.06,.042,.045,(ot,Lt,go)=>go>.2&&Lt>.25&&Math.abs(ot)>.55&&Math.abs(ot)<.85?po:$e,8,6),to(.345,.03,.05,.012,.016,It,6,5);{let ot=K.length/3,Lt=[0,1,0];Rt([0,.012,-.18],$e,-9,Lt),Rt([-.065,.006,-.33],$e,-9,Lt),Rt([.065,.006,-.33],$e,-9,Lt),Rt([0,.006,-.315],$e,-9,Lt),be.push(ot,ot+1,ot+3,ot,ot+3,ot+2)}let Ut=le/2,Lo=.36,Jc=ot=>ot<Lo?.06+.04*ot/Lo:.1-.62*(ot-Lo),Lp=ot=>ot<Lo?-.12+.005*ot/Lo:-.115-.3*(ot-Lo);for(let ot of[1,-1]){let Lt=K.length/3,go=14;for(let Kt=0;Kt<=go;Kt++){let Wt=.05+(Ut-.05)*Kt/go,$n=Jc(Wt),dn=Lp(Wt),Br=Math.max(0,(Wt-(Ut-.16))/.16),Xc=dn+($n-dn)*Math.pow(Br,1.5)*.92;Rt([ot*Wt,.03,$n],$e,ot*Wt,[0,1,0]),Rt([ot*Wt,.03,Xc],$e,ot*Wt,[0,1,0])}for(let Kt=0;Kt<go;Kt++){let Wt=Lt+2*Kt;be.push(Wt,Wt+1,Wt+2,Wt+1,Wt+3,Wt+2)}}for(let ot=0;ot<be.length;ot+=3){let[Lt,go,Kt]=[be[ot],be[ot+1],be[ot+2]];if(se[Lt]===-9)continue;let Wt=K[go*3]-K[Lt*3],$n=K[go*3+2]-K[Lt*3+2],dn=K[Kt*3]-K[Lt*3],Br=K[Kt*3+2]-K[Lt*3+2];$n*dn-Wt*Br<0&&(be[ot+1]=Kt,be[ot+2]=go)}let br=new nt;return br.setAttribute("position",new ze(K,3)),br.setAttribute("color",new ze(J,3)),br.setAttribute("span",new ze(se,1)),br.setAttribute("normal",new ze(we,3)),br.setIndex(be),br.boundingSphere=new so(new j,1),br}let pe=`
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
    }`,_e=ge(),Le=5,ae=new Ft({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:pe,fragmentShader:Te,side:it,fog:!1}),he=new Ot;he.visible=!1,e.add(he);let ne=Array.from({length:Le},()=>{let K=ae.clone(),J=new Ce(_e,K);return J.frustumCulled=!1,he.add(J),{g:J,m:K,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:s()*6.28}}),re=null,Ie=i(6,12),Se=new j,Qe=new j,He=new j,te=new j,ye=new j,ue=new j,ke=new rt,O=new j(0,1,0),Ae=new Yt,Be=new j(0,0,1);function ie(){t.getWorldDirection(x),x.y=0,x.lengthSq()<1e-6&&x.set(0,0,-1),x.normalize();let K=S0.clone().sub(t.position).setY(0);K.lengthSq()<1&&K.copy(x),K.normalize();let J=new j(-K.z,0,K.x),se=S0.clone().addScaledVector(K,i(80,110)).addScaledVector(J,i(-5,15)).setY(0),we=s()<.35,be=S0.clone().addScaledVector(J,we?i(2,16):i(24,34)).addScaledVector(K,i(-8,8)).setY(0),Ge=2+Math.floor(s()*(Le-2)),$e=se.distanceTo(be),Qt=J.clone().multiplyScalar(.12).addScaledVector(K,-1).normalize(),It=i(3.4,4.4),po=i(5,9);re={t0:u,n:Ge,from:se,mid:be,L1:$e,on:Qt,speed:It,hold:po,h0:i(12,16),h1:i(9,13),dur:po+3+($e+60)/It},ne.forEach((Rt,to)=>{Rt.g.visible=to<Ge,Rt.r=i(5,10),Rt.w=(s()<.75?1:-1)*i(6.5,8.5)/Rt.r,Rt.ph=i(0,6.28),Rt.y=i(-2,2),Rt.bout=u+i(0,6),Rt.boutLen=i(1.6,3.2),Rt.off=[i(-6,6),i(-6,6)]}),he.visible=!0}function ve(K,J,se){let we=J-re.hold,be=.3*J+(we<=0?0:we<6?re.speed*we*we/12:re.speed*(we-3)),Ge=be<re.L1?re.from.clone().lerp(re.mid,be/re.L1):re.mid.clone().addScaledVector(re.on,be-re.L1),$e=Math.min(1,be/re.L1),Qt=re.h0+(re.h1-re.h0)*$e*$e*(3-2*$e),It=K.ph+K.w*J;return se.set(Ge.x+K.off[0]+K.r*Math.cos(It),Qt+K.y+.8*Math.sin(J*.4+K.ph),Ge.z+K.off[1]+K.r*Math.sin(It))}function Re(){if(!re)if(!o&&u>=Ie)ie();else return;let K=u-re.t0;if(K>re.dur){re=null,he.visible=!1,Ie=u+i(25,50);return}for(let J=0;J<re.n;J++){let se=ne[J];ve(se,K,se.g.position),ve(se,K-.1,Se),ve(se,K+.1,Qe),ue.subVectors(Qe,Se).multiplyScalar(5),He.copy(Qe).add(Se).addScaledVector(se.g.position,-2).multiplyScalar(100),ke.lookAt(ue,ye,O),se.g.quaternion.setFromRotationMatrix(ke),te.setFromMatrixColumn(ke,0),se.g.quaternion.multiply(Ae.setFromAxisAngle(Be,-Math.atan2(He.dot(te),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+i(3,9),se.boutLen=i(1.4,3));let we=ka(se.bout,se.bout+.3,u)*(1-ka(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),be=(u-se.bout)*2.6*6.283+se.flapPh,Ge=Math.sin(be);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+J)+we*.48*Ge,se.m.uniforms.uHand.value=-.22+we*(.3*Math.sin(be-.7)-.05)}}let Me=new Ot,De=new Ft({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),Xe=new Ce(new Pt(.038,.04,.17,14,1,!1),De),qe=new Ce(new Pt(.016,.038,.045,14,1,!0),De);qe.position.y=.1075;let et=new Ce(new Pt(.015,.016,.05,12,1,!0),De);et.position.y=.155;let We=new Ce(new Pt(.0135,.0125,.03,10),new ct({color:"#9a7350"}));We.position.y=.185;let Ve=new Ce(new Pt(.018,.018,.12,10),new ct({color:"#e8dcc0"}));Ve.position.y=0;let ut=new Ce(new Pt(.0195,.0195,.008,10),new ct({color:"#a8423a"})),dt=new Ot;dt.add(Ve,ut,Xe,qe,et,We),dt.rotation.z=Math.PI/2-.12,Me.add(dt);let ro=_i(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:vf}),_o=new Ce(new Fo(.4,.4),ro);_o.visible=!1,Me.scale.setScalar(2.6),e.add(Me,_o),Me.visible=!1;let Vo=0,as=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,ei=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,fa=[0,1].map(()=>{let K=_i(ei);K.uniforms.uColor2.value.setRGB(s(),0,0);let J=new Ce(new Fo(1,1).rotateX(-Math.PI/2),K);return J.visible=!1,e.add(J),{r:J,m:K}}),ss=_i(as),In=new Ce(new Fo(2.2,2.2).rotateX(-Math.PI/2),ss);In.visible=!1,e.add(In);let Cn=null,Xn=0,is=i(5,10),cs=[-1e9,-1e9],Aa=[new Ne,new Ne];function ti(K){Cn=K,T.setRipples(K)}let ls=new j(35,_n,23);function fs(K){if(o||(Vo+=K),o&&!Me.userData.shown){Me.visible=!1,_o.visible=!1,In.visible=!1,fa.forEach(to=>{to.r.visible=!1});return}let J=Vo*.004,se=ls.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),we=ls.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),be=2*6.283*Math.cos(J*6.283),Ge=1.2*12.566*Math.cos(J*12.566+.7);Me.visible=!0;let $e=2*Math.PI/5.2,Qt=2*Math.PI/2.3,It=2*Math.PI/3.7;if(Me.position.set(se,_n+.005+.01*Math.sin(u*$e)+.003*Math.sin(u*Qt+1),we),Me.rotation.set(.012*Math.sin(u*$e+1.4),Math.atan2(-Ge,be)+.6*Math.sin(u*.05),.03*Math.sin(u*It+.5)),In.visible=!0,In.position.set(se,_n+.006,we),In.rotation.y=Me.rotation.y,ss.uniforms.uAlpha.value=1,u>=is&&(Xn=1-Xn,cs[Xn]=u,is=u+i(7,14),Aa[Xn].set(se,we),Cn&&Cn[4+Xn].set(se,we,.5,.25)),Cn)for(let to of[0,1]){let Ut=u-cs[to];Ut>4?Cn[4+to].w=0:Cn[4+to].z=.5+Ut}for(let to of[0,1]){let Ut=u-cs[to],Lo=fa[to];if(Lo.r.visible=Ut>=0&&Ut<4,Lo.r.visible){let Jc=.45+.42*Ut;Lo.r.position.set(Aa[to].x,_n+.005,Aa[to].y),Lo.r.scale.setScalar(Jc/.8*2),Lo.m.uniforms.uAlpha.value=.6*Math.min(1,Ut*3)*(1-Ut/4)}}let po=Math.max(0,Math.sin(u*.9))**24,Rt=t.position.distanceTo(Me.position);_o.visible=po>.02&&Rt<160,_o.visible&&(_o.position.copy(Me.position).y+=.13,_o.quaternion.copy(t.quaternion),_o.scale.setScalar((.6+.4*po)*Math.max(1,Rt/25)),ro.uniforms.uAlpha.value=po)}let un=null,gt=!1;function Sn(){let K=t.position,J=(!o||gt)&&!oe&&K.x>6&&K.x<39&&K.y<9&&Math.abs(K.z)<18;if(!un&&J){let se=I1(361),we=[];for(let Ge=0;Ge<(a?44:92);Ge++){let $e=12+17*se(),Qt=15*se()-8,It=n($e,Qt);It>.2&&we.push($e,It+.33,Qt)}if(!we.length)return;let be=new nt;be.setAttribute("position",new ze(we,3)),be.computeBoundingSphere(),be.boundingSphere.radius+=2.5,un=new Yf(be,new Ft({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),un.name="meadow_seeds",e.add(un)}un&&(un.visible=J,un.material.uniforms.seconds.value=u)}function oi(K){f.held||(f.clock.value=u%512,R(K),S(),F(),f.show())}function ni(K){o||(u+=K),Sn(),oi(K),fe(o?0:K),de(),Re(),fs(K)}function ri(K,J){K==="seeds"?(gt=!0,Sn()):K==="butterflies"?v(J&&new j(...J)):K==="bees"?Q=!0:K==="settle"?p.forEach((se,we)=>{let be=h.filter(Ge=>Ge[3]>1)[we*9+3];be&&(d=!0,se.goal=new j(...be),se.pos.set(be[0],be[1]+.012,be[2]),se.yaw=we*2.1,E(se,be),se.sat=.001,se.stay=1e6,se.pos.y=be[1])}):K==="dragonflies"?z(J&&new j(...J)):K==="fish"?Y(J&&new j(...J)):K==="leaf"?me(J&&new j(...J)):K==="flock"?ie():K==="bottle"&&(Me.userData.shown=!0,J&&(Vo=J[0]*250))}function ai(K){u+=K,Sn(),oi(K),fe(K),de(),Re(),fs(0)}return{update:ni,show:ri,step:ai,setRipples:ti,setQuiet:ce,setKeepOut(K){g=K},setPerches(K){h=K},insects:f,get t(){return u},leap:T,parts:{flies:p,darters:M,bees:I,fish:T.fish,leaves:$,flock:he,bottle:Me},get bottleAt(){return Me.position.toArray().map(K=>+K.toFixed(2))}}}function M0(e,t){if(!t)return!1;let{x:n,y:o,z:a}=e.position,c=t(n,a);return c>.04&&o-c>.8&&o-c<4.4}var vs=new j;function q2(e,t,n){let{x:o,y:a,z:c}=e;if(a<Math.max(.04,n(o,c))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,c-s.z)<(a>s.top-3?6.8:s.r+.35))return!1;for(let i of t.lines){let u=i.bx-i.ax,x=i.bz-i.az,A=Ct.clamp(((o-i.ax)*u+(c-i.az)*x)/(u*u+x*x||1),0,1);if(Math.hypot(o-i.ax-u*A,c-i.az-x*A)<i.r+.35)return!1}for(let{inv:i,bb:u}of t.boxes)if(vs.copy(e).applyMatrix4(i),vs.x>u.min.x&&vs.x<u.max.x&&vs.z>u.min.z&&vs.z<u.max.z)return!1;return!0}function S1(e,t,n,o,a){if(!M0(e,t))return null;let c=e.position,s=e.getWorldDirection(new j);if(Math.abs(s.y)>.78)return null;let i=Ct.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let u=new j(-s.z,0,s.x),x=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...x.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],l=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let f of[x,A,l])for(let p of[o,-o]){let h=f.map(([r,v,m])=>c.clone().addScaledVector(s,v*a).addScaledVector(u,r*p*a).setY(c.y+i+m)),y=new Xf(h),g=y.getLength(),w=Math.ceil(g/.22),b=!0,d=new j;for(let r=0;r<=w;r++)if(y.getPointAt(r/w,d),d.distanceTo(c)<2.25||!q2(d,n,t)){b=!1;break}if(b)return{curve:y,length:g,kind:f===l?"skim":"orbit"}}return null}function M1(e,t){let n=[],o=[],a=new j,c=f=>.6436*(f.x+1.75)-.7654*(f.z+4.387),s=-1/0;if(e.traverse(f=>{if(!f.isMesh||!f.geometry.attributes.position?.array)return;let p=f.material?.name||"";if(p===t.materials.roofPaint1||p===t.materials.roofPaint2){f.updateWorldMatrix(!0,!1);let h=f.geometry.attributes.position,y=f.matrixWorld,g=y.elements,w=g[1]===0&&g[9]===0;if(n.push({p:h,world:y,upright:w}),w)for(let b=0;b<h.count;b++)s=Math.max(s,h.getY(b)*g[5]+g[13]);else for(let b=0;b<h.count;b++)s=Math.max(s,a.fromBufferAttribute(h,b).applyMatrix4(y).y)}else p.startsWith(t.prefixes.houseChimney)&&(f.updateWorldMatrix(!0,!1),o.push(c(new vt().setFromObject(f).getCenter(a))))}),!Number.isFinite(s))return null;let i=[],u=[],x=s-.08,A=1/0,l=-1/0;for(let{p:f,world:p,upright:h}of n){let y=p.elements;for(let g=0;g<f.count;g++){if(h&&f.getY(g)*y[5]+y[13]<=x||(a.fromBufferAttribute(f,g).applyMatrix4(p),a.y<=x))continue;let w=c(a);i.push({x:a.x,y:a.y,z:a.z,a:w}),A=Math.min(A,w),l=Math.max(l,w)}}for(let f=A+.8;f<=l-.8;f+=.3){if(o.some(g=>Math.abs(g-f)<1))continue;let p=new j,h=0,y=-1/0;for(let g of i)Math.abs(g.a-f)>=.06||(p.add(g),y=Math.max(y,g.y),h++);h&&u.push(p.divideScalar(h).setY(y))}return{spots:u,yaw:Math.atan2(.7654,.6436)}}var V2=new j(.84,.24,.485).normalize(),Pr=1.9,xn=(e,t,n)=>e+(t-e)*n,bt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},K2=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Y2=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Ln(e,t=0,n=e){return new Ft({uniforms:{uKey:{value:V2},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:K2,fragmentShader:Y2,side:it})}function j2(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],a=[],c=t.length;for(let i=0;i<e.length-1;i++){let u=e[i],x=e[i+1],A=x[2]-u[2],l=x[3]-u[3],f=Math.hypot(A,l);for(let p of[0,.21,.54,.82,1]){let h=u[0]+p*(x[0]-u[0]),y=u[1]+p*(x[1]-u[1]),g=Math.sin(p*Math.PI),w=bt(6,14,i),b=(1-g)*(.75+3.5*w),d=u[2]+p*A+b*l/f,r=u[3]+p*l-b*A/f,v=Math.min(1,(i+p)/2,(16-i-p)/1.5);for(let m=0;m<c;m++){let E=t[m],B=m<=c/2,I=Math.sin(Math.PI*E),C=(B?1:-1)*5.2*Math.sqrt(I)*(1-E)**2,S=4.4*I+C+g*(.58+w*.41)*E,Q=3.2*Math.sin(h*.042)-.034*h,R=bt(.82,1,E)*(.5-p)*(.04+.21*w),M=n.length/3;if(n.push((h+(d-h)*E+A*R)*.001,(Q+v*S)*.001,(y+(r-y)*E+l*R)*.001),o.push(i+p,E),p>0){let k=m===c-1?M-m:M+1;a.push(M-c,k-c,M,M,k-c,k)}}}}let s=new nt;return s.setAttribute("position",new ze(n,3)),s.setAttribute("uv",new ze(o,2)),s.setIndex(a),s.computeVertexNormals(),s.boundingSphere=new so(new j,.16),s}var J2=`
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
  }`;function X2(){let e=new Fo(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let a=2*n.getX(o)-1,c=n.getY(o),s=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);t.setXYZ(o,a*(.011+.011*c),.004*a*a-.003*c*(1-c),c*s)}return e.computeVertexNormals(),e}function $2(){let e=[],t=[],n=[];for(let a of[-1,1])for(let c=0;c<=20;c++){let s=c/20,i=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let u=0;u<=10;u++){let x=u/5-1,A=-.032+.105*s,l=x*i*.68+.21-.24*s,f=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*s*s)+.0048*i*(1-x*x);e.push(a*f*Math.cos(l),f*Math.sin(l),A),t.push(s,u/10);let p=t.length/2-1;c&&u&&n.push(p-12,p-1,p,p-12,p,p-11)}}let o=new nt;return o.setAttribute("position",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function Q1({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:a=()=>!0,still:c=!1,seed:s=Math.random()*1e9|0}){let i=s>>>0,u=()=>{i=i+1831565813>>>0;let ne=i;return ne=Math.imul(ne^ne>>>15,ne|1),ne^=ne+Math.imul(ne^ne>>>7,ne|61),((ne^ne>>>14)>>>0)/4294967296},x=(ne,re)=>ne+(re-ne)*u(),A="#f4b410",l="#ffe39b",f=new Ot,p=new Ot,h=new Ot,y=new Ot;f.add(p);let g=new Ce(new rr(1,28,20),Ln(A,1,l));g.scale.set(.034,.034,.062),p.add(g),p.position.set(0,.05,0),h.position.set(0,.028,-.048),p.add(h);let w=new Ce(new rr(1,24,18),Ln(A,2));w.scale.set(.028,.027,.03),h.add(w);let b=new Ce(new r0(.0095,.02,16),Ln("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),h.add(b);let d=[];for(let ne of[-1,1]){let re=new Ce(new rr(.0063,18,14),Ln("#0b0908",5));re.position.set(ne*.0205,.004,-.0148),h.add(re),d.push(re)}let r=new Ce($2(),Ln(A,7));p.add(r);let v=j2(),m=Ln(A,3),E=new pt;m.uniforms.uPose={value:E},m.vertexShader=J2;let B=[-1,1].map(ne=>{let re=new Ce(v,m);return re.position.set(ne*.016,.011,-.015),re.scale.x=ne,p.add(re),re});y.position.set(0,.008,.05),p.add(y),y.add(new Ce(X2(),Ln("#111",4)));let I=Ln("#a98478"),C=new Pt(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=Ln("#2a2220"),Q=[-1,1].map(ne=>{let re=new Ce(new Pt(.0024,.0028,.032,6),I);re.position.set(ne*.012,.016,.002),f.add(re);for(let[Ie,Se]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Qe=new Ce(C,I);Qe.scale.set(1,1,Se),Qe.position.set(0,-.0145,0),Qe.rotation.set(0,Ie+ne*.08,0,"YXZ");let He=new Ce(new r0(.0011,.004,5).rotateX(-Math.PI/2-.35),S);He.position.set(0,-2e-4,-1),He.scale.set(1,1,1/Se),Qe.add(He),re.add(Qe)}return re});f.scale.setScalar(Pr),f.visible=!1,e.add(f);function R(ne,re,Ie=0){let Se=re*ne,Qe=bt(-.28,.92,Ie)*ne;E.set(ne,Se,(-.13-.46*Ie-.17*re)*ne,Qe);for(let He of B)He.visible=ne>.002;r.scale.x=1-.32*bt(.04,.61,ne),r.visible=ne<.65}let M=null,k=[],N=0;function L(ne){M={...ne,p:ne.c.clone()}}function z(ne,re){k=ne.map(Ie=>Ie.clone().setY(Ie.y+F)),N=re}let F=(.0022-.0015)*Pr+3e-4;function T(ne){let re=M.bins.reduce((Se,Qe)=>Math.abs(Qe.a-ne)<Math.abs(Se.a-ne)?Qe:Se,M.bins[0]),Ie=Math.max(...M.bins.filter(Se=>Math.abs(Se.a-re.a)<=.07).map(Se=>Se.y));return M.c.clone().addScaledVector(M.along,re.a).addScaledVector(M.front,re.f).setY(Ie+F)}let D=()=>{let ne=M.bins.map(re=>re.a);return[Math.min(...ne)+.15,Math.max(...ne)-.15]},P=0,G="away",_={},H=x(18,35),U=!1,W=new j,V=new j,X=(ne,re,Ie,Se,Qe)=>Qe.set(0,0,0).addScaledVector(ne,(1-Se)*(1-Se)).addScaledVector(re,2*Se*(1-Se)).addScaledVector(Ie,Se*Se),q=()=>Math.atan2(-M.front.x,-M.front.z);function Y(ne,re,Ie,Se,Qe){let He=re.clone().lerp(ne,.45);He.y=Math.max(re.y,ne.y)+1,G="in",_={t0:P,fromYaw:_.yaw,look:_.look,tilt:_.tilt,dur:Qe,from:ne.clone(),ctrl:He,spot:re,yaw:Ie,where:Se,crouch:Se==="roof"?.22:0},f.visible=!0}function oe(){if(!M)return!1;let[ne,re]=D(),Ie=T(x(ne,re)),Se=M.front.clone().applyAxisAngle(new j(0,1,0),x(-1.2,1.2)),Qe=Ie.clone().addScaledVector(Se,x(14,20));return Qe.y+=x(3,6),Y(Qe,Ie,q()+x(-.6,.6),"bench",x(2.6,3.4)),!0}function ce(ne,re,Ie){G="perch",_={t0:P,dur:Ie==="roof"?x(120,240):x(9,16),spot:ne.clone(),yaw:re,where:Ie,hop:null,nextAct:P+x(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function fe(){let ne=k[Math.floor(u()*k.length)].clone();Y(_.spot,ne,N+(u()<.5?0:Math.PI)+x(-.4,.4),"roof",x(2.4,3))}function ee(){let ne=_.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),x(-.8,.8)),re=_.spot.clone().addScaledVector(ne,x(24,32));re.y+=x(5,9);let Ie=_.spot.clone().lerp(re,.35);Ie.y=_.spot.y+.6,G="out",_={t0:P,fromYaw:_.yaw,look:_.look,tilt:_.tilt,dur:x(2.8,3.6),from:_.spot.clone(),ctrl:Ie,to:re,crouch:.22}}function $(ne){let re=ne/_.crouch;p.rotation.z=0;let Se=Math.atan2(_.from.x-_.ctrl.x,_.from.z-_.ctrl.z)-_.fromYaw;f.rotation.y=_.fromYaw+Math.atan2(Math.sin(Se),Math.cos(Se))*bt(0,1,re),f.position.copy(_.from);for(let Qe of Q)Qe.visible=!0;f.position.y-=.02*Math.sin(re*Math.PI),p.rotation.set(.42-.35*re,0,0),h.rotation.set(-.38*(1-re),_.look*(1-re),_.tilt*(1-re)),y.rotation.set(-.05+.1*re,0,0),R(.55*re,.65*re)}function Z(ne,re,Ie,Se){let Qe=(ne+.12)%.62,He=ne*Math.PI*2*5/.62+.82,te=bt(0,.12,Qe)*(1-bt(.414,.55,Qe)),ye=_.crouch?1-bt(0,.065,ne):0,ue=Se?bt(.825,.91,re):0,ke=Se?bt(.94,1,re):0,O=(ne-.825*_.dur)*30,Ae=xn(xn(Math.sin(He),.65,ye),.56+.43*Math.sin(O),ue),Be=xn(Math.cos(He),.43*Math.cos(O),ue)*(1-ye),ie=xn(xn(te,.55,ye),1,ue)*(1-ke),ve=G==="visit"?bt(.18,.235,re)*(1-bt(.28,.335,re)):0;R(xn(ie,.94,ve),xn(Ae,.21,ve),Be*(1-ve));let Re=.05*Math.sin(2*Math.PI*Qe/.62-.78);if(f.position.y+=Re*(1-ue)*bt(0,.1,ne),Ie.lengthSq()>1e-10&&(f.rotation.y=Math.atan2(-Ie.x,-Ie.z)),ue){let De=_.yaw-f.rotation.y;f.rotation.y+=Math.atan2(Math.sin(De),Math.cos(De))*bt(.845,.984,re)}let Me=xn(.05-.13*(1-te),.86-.44*ke,ue);p.rotation.set(Me,0,0),y.rotation.set(xn(.05,.33-.38*ke,ue),0,0),y.scale.x=1+.43*ue*(1-ke);for(let De of Q)De.visible=Se&&re>.902;h.rotation.set((-.65+.27*ke)*ue,0,0)}let me=7,de=0,le=new j,ge=new j,pe=new j;function Te(){let ne=S1(t,n,o,u()<.5?1:-1,x(.93,1.13));return ne?(G="visit",_={...ne,t0:P,dur:ne.length/x(4.7,5.7),dodge:0},f.visible=!0,!0):!1}function _e(ne,re){let Ie=Math.min(1,ne/_.dur),Se=_.curve,Qe=Ie+.034*Math.sin(4*Math.PI*Ie);Se.getPointAt(Qe,f.position),Se.getPointAt(Math.max(0,Qe-.018),le),Se.getPointAt(Math.min(1,Qe+.018),ge),V.subVectors(ge,le).normalize(),le.subVectors(f.position,le).normalize(),ge.sub(f.position).normalize();let He=Ct.clamp(2.3*(le.z*ge.x-le.x*ge.z),-.8,.8),te=Math.hypot(t.position.x-f.position.x,t.position.z-f.position.z),ye=(1-bt(.9,2.3,te))*Math.max(0,t.position.y+1.7-f.position.y);_.dodge+=(Math.min(2.6,ye)-_.dodge)*(1-Math.exp(-re*9)),f.position.y+=_.dodge,Z(ne,Ie,V,!1);let ue=He*bt(0,.08,Ie)*(1-bt(.88,1,Ie));p.rotation.z=ue,p.rotation.x+=Math.asin(Ct.clamp(V.y,-.65,.65))*.81,y.rotation.y=.27*ue,y.scale.x=1+.42*Math.abs(ue);let ke=(1-bt(3,6,te))*bt(0,.7,ne);pe.subVectors(t.position,f.position).normalize(),h.rotation.y=.76*ke*(V.z*pe.x-V.x*pe.z),h.rotation.z=-ue*.71,h.rotation.x=-.22*V.y+ke*.33*pe.y,f.scale.setScalar(Pr*bt(0,.075,Ie)*(1-bt(.9,1,Ie))),Ie>=1&&(f.visible=!1,f.scale.setScalar(Pr),G="away",H=P+x(8,17),me=P+x(50,90))}function Le(ne){if(c||(P+=ne),c&&!U){f.visible=!1;return}if(G==="away"){if(!c&&M&&P>=me&&P>=de&&a()&&(de=P+3,Te())){_e(0,0);return}!c&&P>=H&&!oe()&&(H=P+10);return}let re=P-_.t0,Ie=(re+.13*Math.sin(.83*re))%4.7,Se=G==="perch"?bt(2.33,2.4,Ie)*(1-bt(2.4,2.51,Ie)):0;w.material.uniforms.uBlink.value=Se;for(let Qe of d)Qe.scale.y=1-.85*Se;if(G==="visit"){_e(re,ne);return}if(G==="in"){if(re<_.crouch){$(re);return}let Qe=Math.min(1,(re-_.crouch)/_.dur),He=1-Math.pow(1-Qe,1.6);X(_.from,_.ctrl,_.spot,He,W),X(_.from,_.ctrl,_.spot,Math.min(1,He+.02),V),V.sub(W),f.position.copy(W),Z(re-_.crouch,Qe,V,!0),Qe>=1&&ce(_.spot,_.yaw,_.where);return}if(G==="perch"){if(y.scale.x=1,Q.forEach(ue=>{ue.visible=!0}),P>=_.nextAct){let ue=u();if(ue<.45)_.lookTo=x(-1,1);else if(ue<.62)_.tiltTo=x(-.45,.45);else if(ue<.85&&!_.hop)if(_.where==="bench"){let ke=_.spot.clone().sub(M.c).dot(M.along)+x(.1,.22)*(u()<.5?-1:1),[O,Ae]=D();ke>O&&ke<Ae&&(_.hop={t0:P,from:_.spot.clone(),to:T(ke),turn:u()<.3?Math.PI*(u()<.5?1:-1)*.5:0})}else _.hop={t0:P,from:_.spot.clone(),to:_.spot.clone(),turn:Math.PI*(u()<.5?1:-1)*x(.3,1)};else _.tailK=1;_.nextAct=P+x(.35,1.4)}_.look+=(_.lookTo-_.look)*Math.min(1,ne*14),_.tilt+=(_.tiltTo-_.tilt)*Math.min(1,ne*10),_.tailK=Math.max(0,_.tailK-ne*5);let Qe=0,He=0;if(_.hop){let ue=(P-_.hop.t0)/.24;ue>=1?(_.spot.copy(_.hop.to),_.yaw+=_.hop.turn,_.hop=null):(f.position.lerpVectors(_.hop.from,_.hop.to,ue),Qe=.05*Math.sin(ue*Math.PI),He=.35*Math.sin(ue*Math.PI),f.rotation.y=_.yaw+_.hop.turn*ue)}if(_.hop||(f.position.copy(_.spot),f.rotation.y=_.yaw),f.position.y+=Qe,p.position.y=.05+.003*Math.sin(P*2.2),R(He,.3*He),p.rotation.set(.42+.03*Math.sin(P*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(P*1.3),_.look,_.tilt),y.rotation.set(-.05-.45*Math.sin(_.tailK*Math.PI),0,0),!_.hop){let ue=re%8.4,ke=(Re,Me)=>1-bt(0,Me,Math.abs(ue-Re)),O=ke(1.28,.19)+.81*ke(1.69,.16),Ae=bt(1.9,2.24,ue)*(1-bt(3.23,3.61,ue)),Be=ke(5.28,.45),ie=Ae*(1-bt(3,14,t.position.distanceTo(_.spot)));pe.subVectors(t.position,f.position).normalize();let ve=Math.atan2(-pe.x,-pe.z)-_.yaw;p.rotation.x-=.91*O,p.position.y-=.01*O,h.rotation.x-=.36*O,h.rotation.y=xn(h.rotation.y,Ct.clamp(Math.atan2(Math.sin(ve),Math.cos(ve)),-1,1),ie),h.rotation.z+=.32*Ae,y.rotation.x-=.31*O,p.rotation.z=.095*Be*Math.sin(ue*41),Be&&R(Be*(.27+.095*Math.sin(ue*38)),.44)}let te=t.position.distanceTo(_.spot)<(_.where==="roof"?9:3.2),ye=_.where==="roof"&&re>14&&P>me&&a()&&M0(t,n);!c&&!_.hop&&(re>_.dur||te||ye)&&(_.where==="bench"&&k.length?fe():ee());return}if(G==="out"){if(re<_.crouch){$(re);return}let Qe=Math.min(1,(re-_.crouch)/_.dur),He=Math.pow(Qe,1.3);X(_.from,_.ctrl,_.to,He,W),X(_.from,_.ctrl,_.to,Math.min(1,He+.02),V),V.sub(W),f.position.copy(W),Z(re-_.crouch,Qe,V,!1),f.scale.setScalar(Pr*Math.min(1,(1-Qe)*6)),Qe>=1&&(G="away",f.visible=!1,f.scale.setScalar(Pr),H=P+x(45,110),de=P+5)}}function ae(ne="perch",re=0){if(U=!0,f.visible=!0,f.scale.setScalar(Pr),ne==="visit")return Te()?(_.t0=P-re*_.dur,Le(0),!0):(f.visible=!1,G="away",!1);M&&(ne==="in"?(oe(),_.t0=P-re*_.dur):ne==="roof"&&k.length?(ce(k[Math.floor(k.length/2)],N,"roof"),_.dur=1e9):ne==="toroof"?(ce(T(0),q()-.5,"bench"),fe(),_.t0=P-re*(_.dur+_.crouch)):(ce(T(0),q()-.5,"bench"),_.dur=1e9),Le(0))}function he(ne){P+=ne,Le(0)}return{update:Le,show:ae,step:he,setPerch:L,setRoof:z,root:f,get state(){return G},get where(){return G==="away"?void 0:_.where||_.kind},get roofSpots(){return k}}}var R1=`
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
`;function Li(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function Z2(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),c=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(a)),i=Math.min(o.N-2,Math.floor(c)),u=a-s,x=c-i,A=o.h[i*o.N+s],l=o.h[i*o.N+s+1],f=o.h[(i+1)*o.N+s],p=o.h[(i+1)*o.N+s+1];return(A+(l-A)*u)*(1-x)+(f+(p-f)*u)*x}function k1(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[c,s]of Object.entries(n.offsets)){let i=e.getObjectByName(c);if(!i)throw Error("Missing grounded landmark: "+c);let u=new t.Vector3(0,s,0);if(i.parent){let x=i.parent.matrixWorld.clone().invert();u.applyMatrix3(new t.Matrix3().setFromMatrix4(x))}i.position.add(u),c==="WEB_HM_tree_og"&&i.traverse(x=>{if(x.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let l=x.geometry.attributes[A];if(l){for(let f=0;f<l.count;f++)l.setY(f,l.getY(f)+s);l.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(c=>{if(!c.isMesh)return;let s=c.material.name==="WEB_island_mat",i=c.matrixWorld.clone().invert(),u=c.geometry.attributes.position;for(let x=0;x<u.count;x++){if(a.fromBufferAttribute(u,x).applyMatrix4(c.matrixWorld),s)a.y=Li(a.y,n);else{let A=Z2(a.x,a.z,n);a.y+=Li(A,n)-A}a.applyMatrix4(i),u.setXYZ(x,a.x,a.y,a.z)}u.needsUpdate=!0,s&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function T1(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(i,u,x,A,l,f){t.beginPath(),t.moveTo(i,u),t.lineTo(x,A),t.lineWidth=l,t.strokeStyle=f,t.stroke()}function c(i,u,x,A,l){let f=Math.hypot(x-i,A-u),p=(o()-.5)*l*.79;t.save(),t.translate(i,u),t.rotate(Math.atan2(A-u,x-i));let h=g=>p*4*g*(1-g),y=47+o()*24;for(let g of[-1,1]){let w=g<0?1.21:.85,b=l*(.84+.26*o()),d=m=>b*Math.pow(Math.sin(Math.PI*m),.69)*(1.19-.46*m);t.beginPath(),t.moveTo(0,0);for(let m=1;m<=20;m++){let E=m/20;t.lineTo(E*f,h(E)+g*d(E)*(m%2?.91+o()*.075:1))}t.quadraticCurveTo(f*.5,p*2,-1,0);let r=t.createLinearGradient(0,0,f,0),v=(m,E,B)=>"rgb("+y*w*m+","+y*w*E+","+y*w*B+")";r.addColorStop(0,v(1.34,1.96,1.05)),r.addColorStop(.56,v(1.9,2.36,1.09)),r.addColorStop(1,v(2.55,2.78,1.23)),t.fillStyle=r,t.fill(),t.save(),t.clip();for(let m=0;m<17;m++){let E=o()*.8,B=g*l*o()*.8;a(E*f,h(E)+B,(E+.25)*f,h(E+.25)+B+g*l*.4,.8+o()*5,m%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let m=1;m<5;m++){let E=m*.15;t.beginPath(),t.moveTo(E*f,h(E)),t.quadraticCurveTo((E+.073)*f,h(E)+g*d(E)*.65,(E+.26)*f,h(E+.26)+g*d(E+.26)),t.lineWidth=.93,t.strokeStyle=g>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(f*.5,p*2,f*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let i=0;i<16;i++){t.save(),t.translate(i%4*192,Math.floor(i/4)*192);let u=(o()-.5)*29,x=i%3===0?2:3,A=l=>96+u*Math.sin((186-l)*.018);for(let l=186;l>83;l-=4)a(A(l),l,A(l-4),l-4,2.9,"#826533");for(let l=0;l<x;l++)for(let f of[-1,1]){let p=163-65*l/(x-1)-o()*16;c(A(p),p,96+f*(70+o()*14-10*l),p-18-o()*30-10*l,15+o()*8)}c(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new ui(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=fo,s.userData.bled=!0,s}var D1=`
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
`;var{sin:Ta,cos:Da,PI:Q0,abs:z1,max:xs,sqrt:_1}=Math,eg=2*Q0,R0=(e,t=.04)=>.5*(e+_1(e*e+t));function Fi({lobes:e,deep:t,lean:n=0,off:o,big:a}){let c=a?[0,1,2,3].map(s=>{let i=e[0]+s*1.62+.5*Ta(e[1]+s*2),u=s?.16+.34*z1(Ta(e[2]+s*1.7)):.93,x=_1(1-u*u);return[x*Da(i),u,x*Ta(i),(s?.84:.93)+.08*Ta(e[1]*3+s*2.3)]}):[];return(s,i)=>{let u=Da(i),x=Ta(i),A=a?.86:.92,l=xs(0,u)**A,f=1+t[0]*.7*Da(2*s+e[0])+.5*t[1]*Da(3*s+e[1]+x)+(a?t[2]*.5*Da(5*s+e[2]+2*x):0),p=l*Da(s)*f+o[0]*.6*xs(0,x)*(1-xs(0,x)**3),h=Math.sign(x)*z1(x)**A,y=l*Ta(s)*f+o[1]*.6*xs(0,x)*(1-xs(0,x)**3);for(let[g,w,b,d]of c){let r=R0(p*g+h*w+y*b-d)*.8;p-=g*r,h-=w*r,y-=b*r}return[p,h*(1+n*p*.55),y]}}function Hi(e,t,n,o,a,c,s=1){let i=(A,l,f)=>a(...e(A,l),f);for(let A=0;A<n;A++)for(let l=0;l<t;l++)i((l+A%2*.5)/t*eg,-.34+(Q0/2+.34)*(A/n)**s,A);i(0,Q0/2,n);for(let A=0;A+1<n;A++)for(let l=0;l<t;l++){let f=(l+1)%t,p=o+A*t;A%2?c.push(p+l,p+t+l,p+t+f,p+l,p+t+f,p+f):c.push(p+l,p+t+l,p+f,p+f,p+t+l,p+t+f)}let u=o+(n-1)*t,x=o+n*t;for(let A=0;A<t;A++)c.push(u+A,x,u+(A+1)%t)}var za=`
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
`;var tg=(e,t,n)=>Math.max(t,Math.min(n,e)),Ni=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function L1(e,t,n,o,[a,c,s],i,u,x){let A=Math.max(a,s),l=A>.23?26:A>.1?16:8,f=A>.23?9:A>.1?6:4,p=[];for(let g=0;g<6;g++){let w=Et*(g+.7*Ni(u,g))/5,b=g===5?.95:.08+.5*Ni(u,g+11),d=Math.sqrt(1-b*b);p.push([xe(d*Math.cos(w),b,d*Math.sin(w)),g===5?.76+.1*Ni(u,31):.74+.16*Ni(u,g+23)+.36*(b-.08)])}let h=xe(0,0,0);return{start:e.grid(f,l,(g,w)=>{let b=-g*Et,d=-.52+w*(Math.PI/2+.52);h.set(Math.cos(d)*Math.cos(b),Math.sin(d),Math.cos(d)*Math.sin(b)),h.multiplyScalar(1+.045*Math.sin(2*b+u)+.03*Math.sin(3*b+2.3*u));for(let[v,m]of p)h.addScaledVector(v,-.86*R0(h.dot(v)-m,.024));let r=xe(t+h.x*a,n+h.y*c,o+h.z*s);e.point(r,i,.58+.42*tg(x(r)/(.05+.24*A),0,1))}),cols:l,rows:f}}function F1(e,t){let n=e.attributes.normal,o=xe(0,0,0),a=xe(0,0,0),c=s=>{o.set(0,0,0);for(let i of s)o.add(a.fromBufferAttribute(n,i));o.normalize();for(let i of s)n.setXYZ(i,o.x,o.y,o.z)};for(let{start:s,cols:i,rows:u}of t){for(let x=0;x<u;x++)c([s+x*(i+1),s+x*(i+1)+i]);c(Array.from({length:i+1},(x,A)=>s+u*(i+1)+A))}}var H1=hn+`varying float vStone; uniform float bankTime;
`+za,N1=e=>`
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
  }`,P1=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function G1(e,t,n,o,a){let c=kr(),s=[],i=661,u=()=>(i=i*16807%2147483647)/2147483647,x=(g,w)=>t(e.x+g,e.z+w);function A(g,w,b){let d=x(g,w)-b*.18,r=[11377027,8685185,7240060,12431511,7895157,9668989],v=b*(.8+.6*u()),m=r[Math.floor(u()*6)];s.push(L1(c,g,d,w,[b*1.15,b*.76,v],m,s.length,E=>E.y-x(E.x,E.z)))}for(let g of[-1,1]){for(let w=0;w<72;w++){let b=g*(.54+u()**.65*4.3),d=1.55+u()*2.2-.07*b*b,r=(.045+u()**3*.42)*Math.min(1,Math.abs(b)*.68),v=x(d,b)-n;w%3===0&&v<.1&&v>-.22&&A(d,b,r)}i=g<0?1887925979:1140348009}for(let g=0;g<48;g++){let w=-1.5+u()*3.6,b=(u()-.5)*1.6,d=.024+u()*.052;(w>-.45||b>.06)&&A(w,b,d)}let l=c.finish("East bank");F1(l.geometry,s),l.position.set(e.x,0,e.z);let f=l.material;o(f);let p=f.onBeforeCompile,h=f.customProgramCacheKey.bind(f),y=new Float32Array(l.geometry.attributes.position.count);return s.forEach(({start:g,cols:w,rows:b},d)=>y.fill(-1-d/256,g,g+(b+1)*(w+1))),l.geometry.setAttribute("laid",new Ue(y,1)),f.onBeforeCompile=(g,w)=>{p.call(f,g,w),g.uniforms.bankTime=a,g.uniforms.uGardenBrush=io(),g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${N1(n)}`),g.fragmentShader=H1+g.fragmentShader,g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
      ${P1}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),g.vertexShader=`attribute float laid; varying float vStone;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},f.customProgramCacheKey=()=>h()+"-stones",l}var og=`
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
`,Po={f:-1.21,r:-.865,halfF:.568,halfR:.824};function U1(e,t,n,o){let a=kr({lod:!0}),{sin:c,cos:s,hypot:i}=Math,u=(T,D)=>t(e.x+T,e.z+D),x=[-1.435,-.37],A=[-.94,-.3],l=(T,D)=>u(T,D)+.024+.004*c(25*T+10*D)+.005*c(16*D-9*T)+.003*s(39*D+T);function f(T,D){let P=Po.f+Po.halfF*(2*D-1)+.03*(2*T-1)+.014*c(T*13+D*4),G=Po.r+Po.halfR*(2*T-1)-.03*(2*D-1)+.012*c(17*D+T*3);return xe(P,l(P,G),G)}let p=[];a.grid(24,36,(T,D)=>{let P=f(T,D),G=P.x,_=P.z,H=(W,V,X)=>Math.max(0,Math.min(1,(X-i(G-W,_-V))/(.39*X))),U=.48*H(...x,.29)+.54*H(...A,.117)+.47*H(n.kit.f,n.kit.r-.095,.37)+.6*H(-1.405,-.89,.187);a.point(P,16048049,(1-U)*(.91+.07*c(24*G+_*12)+.04*c(22*_-5*G))),p.push(T,D)});for(let T of[0,1])for(let D=0;D<49;D++){let P=f((D+.5)/49,T),G=(2*T-1)*(.043+.013*c(D*17));a.grid(2,1,(_,H)=>{let U=P.x+H*G,W=P.z+(_-.5)*.017+.01*c(D)*H;a.point(xe(U,l(U,W)-.012*H,W),D%3?14796439:12878945,1-.23*H)})}function h(T,D){let P=-.103+.62*T+.017*c(D*5.2+T*3),G=(D-.5)*4.14+.053*s(T*12),_=Math.max(0,Math.abs(G)-1.57),H=.008*c(25*T+D*4)+.004*s(53*T-D*9),U=.253+.117*P*P+H,W=.272+.148*P*P+H,V=c(Math.max(-1.57,Math.min(1.57,G)))*(U+.034*_),X=n.log.axisY+W*s(G)+P*Math.tan(n.log.pitch);return xe(V,X,P)}let y=[],g=a.grid(36,32,(T,D,P,G)=>{let _=Math.min(G,36-G),H=Math.min(P,32-P),U=_===2||H===2?16771253:_===4?14722638:H<2||_<2?3761253:5344144;a.point(h(T,D),U,.81+.18*s((D-.5)*4.14)+.096*c(T*25+4*D)+.048*s(T*76))});for(let T=0;T<=36;T++)for(let D=0;D<=32;D++)y[g+T*33+D]=[D/32-3,T/36];for(let T of[0,1])for(let D=0;D<30;D++){let P=h((D+.5)/30,T);a.grid(2,1,(G,_)=>{a.point(P.clone().add(xe(.008*_*s(D),-_*(.041+.01*c(D*5)),.012*(G-.5)+.008*c(D)*_)),D%3?15125917:8432293,.88-.2*_)})}let[w,b]=x,d=l(w,b),r=(u(w+.18,b)-u(w-.18,b))/.36,v=(u(w,b+.18)-u(w,b-.18))/.36;function m(T,D,P){let G=D*s(T),_=D*1.065*c(T);return xe(w+G,d+P+G*r+_*v,b+_)}a.grid(16,40,(T,D,P,G)=>{let _=Et*T,H=.233*D*(1+.029*c(3*_)+.016*s(5*_)),U=.016+D*D*(.023+.019*c(2*_+.6)+.017*c(_*3));a.point(m(_,H,U),G===16?13080658:15779444,(G%2?.84:1)*(.88+.08*c(11*_)+.13*D)),y[a.mark().vertex-1]=[.233*D-9,1.2*T]});let E=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],B=0;a.grid(E.length-1,36,(T,D,P,G)=>{let[_,H]=E[G],U=-Et*T;!P&&G&&(B+=i(_-E[G-1][0],H-E[G-1][1]));let W=a.point(m(U,_*(1+.027*c(3*U)),H+.003*s(2*U)),G===1||G===2?9913399:15251816,.89+.085*c(U*19)+.08*s(U*5)+.1*D);G>2&&(y[W]=[B-8.7,1.2*T])});for(let T of[-1,1])a.grid(7,2,(D,P)=>{let G=2.53+T*P*.42;a.point(m(G,.115+.021*(D-.5)+.062*P,.061-.017*P+.009*c(5*P)),11227201,.9+.17*c(P*4))});let[I,C]=A,S=l(I,C)-.003,Q=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];a.grid(Q.length-1,24,(T,D,P,G)=>{let[_,H]=Q[G],U=-Et*T;a.point(xe(I+_*s(U),S+H,C+_*c(U)),G>=7?9783584:G>=3&&G<=5?3431268:16773072,G<7?.94+.13*s(U)+.06*c(U):.72+.3*s(U))}),a.grid(12,7,(T,D)=>{let P=D*3.6-.24,G=T*Et,_=.037+.009*s(G);a.point(xe(I+.009*c(G),S+.057+_*s(P),C+.054+_*c(P)),16771013,.86+.16*s(G))}),ng(a,n),rg(a,n.kit,l,y);let R=-1.405,M=-.89;ag(a,R,l(R,M)-.003,M);let k=a.finish("Tea on the fishing bank");k.position.set(e.x,0,e.z),k.castShadow=!0;let N=new Float32Array(k.geometry.attributes.position.count*2).fill(-1);N.set(p),y.forEach((T,D)=>N.set(T,2*D)),k.geometry.setAttribute("blanket",new Ue(N,2));let L=k.material;o(L);let z=L.onBeforeCompile,F=L.customProgramCacheKey.bind(L);return L.onBeforeCompile=(T,D)=>{z.call(L,T,D),T.uniforms.uTimber=vo(),T.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),T.fragmentShader=`varying vec2 vBlanket;
`+No+og+T.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},L.customProgramCacheKey=()=>F()+"-blanket",k}function ng(e,{net:t,log:n}){let{sin:o,cos:a}=Math,c=xe(a(t.up),o(t.up),0),s=xe(0,o(n.pitch),a(n.pitch));s.addScaledVector(c,-s.dot(c)).normalize();let i=c.clone().cross(s),u=xe(t.butt.f,t.butt.y,t.butt.r),x=f=>u.clone().addScaledVector(c,f);e.tube(u,x(t.handle+.045),.017,.012,9791547),e.tube(u,x(.23),.021,.02,6636586);for(let f of[.01,.215,.87,.925,.952])e.tube(x(f),x(f+.012),.022,.022,14265703);let A=t.hoop*.5,l=x(t.handle+A);e.grid(48,8,(f,p,h,y)=>{let g=Et*p,w=Et*f,b=A+.014*a(w),d=l.clone().addScaledVector(c,b*a(g)).addScaledVector(s,b*o(g)).addScaledVector(i,.014*o(w));e.point(d,y%4===0?15057795:10843200,.87+.21*o(w)+.08*a(3*w))});for(let f of[-1,1])for(let p=0;p<14;p++){let h=(p-6.5)/7,y=Math.sqrt(1-h*h);e.grid(16,1,(g,w)=>{let b=(2*w-1)*y,d=h+(g-.5)*.014,r=.218*(1-b*b-h*h),v=l.clone().addScaledVector(c,A*.7071*(b+d)).addScaledVector(s,A*.7071*(b-d)*f);v.y-=r,e.point(v,f===1?12098153:8874570,.94-.9*r)})}}function rg(e,t,n,o){let{sin:a,cos:c}=Math,s=t.yaw+.27,i=t.f+.012,u=t.r-.095,x=n(i,u),A=(g,w,b)=>{let d=g*c(s)-b*a(s),r=g*a(s)+b*c(s);return xe(i+d,x+w+d*Math.tan(t.tiltF)+r*Math.tan(t.tiltR),u+r)},l=0;function f(g,w,b,d,r,v,m,E=0){let B=[],I=[d,r,v],C=I.indexOf(Math.max(d,r,v)),S=m!==p&&++l;for(let Q of[-.5,.5])for(let R of[-.5,.5])for(let M of[-.5,.5])B.push(A(g+Q*d*c(E)-R*r*a(E),w+R*r*c(E)+Q*d*a(E),b+M*v));for(let[Q,R,M,k,N]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[Q,R,M,k].map(L=>{let z=e.point(B[L],m,N),F=[L&4?.5:-.5,L&2?.5:-.5,L&1?.5:-.5].map((T,D)=>T*I[D]);return S&&(o[z]=[F[C]-20-l*.37%5,F[0]+F[1]+F[2]-F[C]+l*.119]),z}))}let p=13542229,h=9852985,y=14064221;f(0,.078,0,.302,.16,.51,7357482),f(0,.164,0,.296,.013,.494,5321250);for(let g of[-1,1]){for(let w=0;w<3;w++)f(.15*g,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);f(.15*g,.217,0,.025,.012,.524,y),f(0,.114,.255*g,.3,.212,.023,h),f(0,.217,.255*g,.3,.014,.025,y),f(.191,.362,g*.249,.041,.298,.028,y,-.23),f(-.163,.105,g*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(A(-.166,w,g*.218),A(-.172,w,g*.218),.006,.006,p,6);f(.145,.22,.175*g,.038,.025,.056,p)}f(.202,.362,0,.024,.3,.518,h,-.23),f(.221,.508,0,.052,.02,.52,y,-.23),f(-.17,.169,0,.018,.061,.052,p),f(-.182,.173,0,.012,.023,.031,7755321),f(-.012,.2,.018,.276,.058,.013,y);for(let[g,w,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[d,r,v,m]of[[.171,.012,.059,y],[.183,.068,.048,b],[.251,.01,.059,y],[.261,.002,.013,5714463]])e.tube(A(g,d,w),A(g,d+r,w),v,v,m,12);for(let g=0;g<3;g++){let w=g*.075-.075;e.tube(A(w,.199,.056),A(w,.199,.216),.006,.006,y,5),e.tube(A(w,.199,.081),A(w,.199,.135),.009,.031,16178867),e.tube(A(w,.199,.135),A(w,.199,.173),.031,.008,g===1?14719551:12273200)}}function ag(e,t,n,o){let{sin:a,cos:c}=Math,s=15785138,i=3693920,u=7619623,x=[[.09,0,i],[.117,.01,i],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,i],[.101,.21,i],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(x.length-1,28,(A,l,f,p)=>{let[h,y,g]=x[p],w=-A*Et;e.point(xe(t+h*c(w),n+y,o+h*a(w)),g,.91+.16*c(w)+.07*a(2*w))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,u),e.blob(t,n+.261,o,.035,.015,.035,u),e.grid(12,12,(A,l)=>{let f=A*Et,p=.052-.032*l+.006*l**12;e.point(xe(t-.091-.144*l+.69*p*a(f),n+.073+.13*l-.021*a(Et*l)+.73*p*a(f),o+p*c(f)),l>.95?i:s,.92+.14*a(f))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,l)=>{let f=Math.PI*l,p=Et*A,h=l>.33&&l<.67,y=h?.017:.006;e.point(xe(t+c(p)*y,n+.15+(.209+y*a(p))*a(f),o+(.132+y*a(p))*c(f)),h?u:i,.91+.22*a(p))})}var co={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},jo={creel:{f:-.05,r:-(co.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},k0=(e,t,n)=>Math.max(t,Math.min(n,e));function W1(e,t,n,o,a,c,s=.09){let i=Math.cos(o),u=Math.sin(o),x=[];for(let[y,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=y*c/2,b=g*a/2;x.push({lf:w,lr:b,g:e(t+w*i-b*u,n+w*u+b*i)})}let A=(x[1].g+x[2].g-(x[0].g+x[3].g))/(2*c),l=(x[2].g+x[3].g-(x[0].g+x[1].g))/(2*a),f=k0(Math.atan(A),-s,s),p=k0(Math.atan(l),-s,s),h=-1/0;for(let y of x)h=Math.max(h,y.g-(y.lf*Math.tan(f)+y.lr*Math.tan(p)));return{f:t,r:n,y:h,yaw:o,tiltF:f,tiltR:p}}function O1(e,t=.02){let n=co.log,o={},a=(l,f)=>{let p=-1/0;for(let h=0;h<=8;h++){let y=l+(f-l)*h/8;p=Math.max(p,e(0,y))}return p},c=a(-n.len/2,0),s=a(0,n.len/2),i=c+n.axisUp-n.sink,u=s+n.axisUp-n.sink,x=Math.atan2(u-i,n.len/2),A=(i+u)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:x,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=W1(e,jo.creel.f,jo.creel.r,jo.creel.yaw,co.creel.w,co.creel.d),o.kit=W1(e,jo.kit.f,jo.kit.r,jo.kit.yaw,co.kit.w,co.kit.d);{let l=co.net,f=-(n.len/2-l.hoop/2+.13),p=n.r+l.handleR,h=l.rests,y=Math.hypot(h,p),g=h,w=e(-g,f),b=A-w;for(let m=0;m<6;m++)g=Math.sqrt(Math.max(.01,y*y-b*b)),w=e(-g,f),b=A-w;let d=Math.atan2(b,g),r=Math.asin(k0(p/y,-1,1)),v=d+r;o.net={butt:{f:-g,r:f,y:w},up:v,toward:1,hoop:l.hoop,handle:l.handle,reach:h,contact:{f:-g+h*Math.cos(v),y:w+h*Math.sin(v)}}}{let l=co.rod,f=.62,p={f:.35,r:f},h={f:1.4,r:f+.28},y=e(p.f,p.r),g=e(h.f,h.r),w={f:p.f-.05,r:p.r-.01,y:y+l.butt},b={f:h.f,r:h.r,y:g+l.rest},d=Math.hypot(b.f-w.f,b.r-w.r),r=b.y-w.y,v=Math.atan2(r,d),m=Math.atan2(b.r-w.r,b.f-w.f),E=Math.hypot(d,r)/l.len,B=C=>{let S=C*l.len,Q=Math.max(0,C-E),R=.06*Q*Q/(1-E)**2;return{f:w.f+Math.cos(v)*Math.cos(m)*S,r:w.r+Math.cos(v)*Math.sin(m)*S,y:w.y+Math.sin(v)*S-R}};o.rod={butt:w,pitch:v,az:m,atRest:E,len:l.len,at:B,tip:B(1)},o.rests=[p,h].map((C,S)=>{let Q=Math.hypot(C.f-w.f,C.r-w.r)/Math.cos(v)/l.len,R=B(Q),M=S?g:y;return{f:R.f,r:R.r,g:M,u:Q,h:R.y-M-(S?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-l.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:ft,cos:Nt,PI:uo,min:ys,max:Ur,abs:ws}=Math,Go=uo*2,yo=(e,t,n)=>new j(e,t,n),_a=(e,t,n)=>e+(t-e)*n,Gr=(e,t,n)=>{let o=ys(1,Ur(0,(n-e)/(t-e)));return o*o*(3-2*o)},q1=0,V1=1,sg=2,Pi=3,T0=4,ig=5,K1=6,D0=7,Gi=co.log.len/2,cg=co.log.r,lg=e=>-.43+.075*ft(2*e+.6)+.045*ft(5*e+2)+.022*ft(11*e),fg=e=>.625+.03*ft(4*e)+.02*ft(9*e+1);function z0(e,t){let n=Ur(0,Nt(t)),o=Ur(0,-Nt(t)),a=Ur(0,e),c=Gr(2.35,2.05,ws(t))*Gr(-.2,-.12,e)*Gr(.62,.56,e),s=1-.75*c,i=Ur(Gr(-.012,.012,lg(t)-e),Gr(-.012,.012,e-fg(t)));return cg+.01*a+.08*a*a+.014*n*Gr(-.45,-.1,e)+.024*o*o-.01*i-.009*c*Gr(.35,.9,ws(t))+s*(.005*ft(3*t+1.3+e*2.1)+.003*ft(5*t-e*3.4)+(1-i)*.005*ft(t*23+2.2*ft(e*7+t*2))*(.4+.6*ft(e*11+t*5)**2))}var _0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Ar=e=>{let t=e/_0.rim;return _a(.176,.214,t)+.064*ft(uo*ys(1,t**.8))**.9-.006};function Ag(e){let t=mi(),n=e.log.pitch,o=yo(0,ft(n),Nt(n)),a=yo(0,Nt(n),-ft(n)),c=yo(0,e.log.axisY,0),s=(d,r,v)=>{let m=c.clone().addScaledVector(o,d).addScaledVector(a,v*Nt(r));return m.x+=v*ft(r),[m.x,m.y,m.z]},i=e.creel,u=yo(Nt(i.yaw),Math.tan(i.tiltF),ft(i.yaw)).normalize(),x=yo(-ft(i.yaw),Math.tan(i.tiltR),Nt(i.yaw)).normalize(),A=x.clone().cross(u).normalize(),l=u.clone().cross(A).normalize(),f=l.clone().cross(A),p=(d,r,v)=>{let m=yo(i.f,i.y,i.r).addScaledVector(l,r*Nt(d)).addScaledVector(A,v).addScaledVector(f,r*ft(d));return[m.x,m.y,m.z]},h=Math.atan2(-f.x*.85-f.z*-.3,-l.x*.85-l.z*-.3),y=d=>{let r=(S,Q,R)=>{let M=t.count;return t.net(S,Q,R),M};t.id=0,r(d?40:8,d?68:16,(S,Q)=>{let R=_a(-Gi,Gi,Q),M=S*Go-uo;t.put(s(R,M,z0(R,M)),R,M,q1)});for(let S of[-1,1])t.id=S<0?0:1,t.net(d?3:1,d?48:16,(Q,R)=>{let M=Q*Go*-S-uo,k=z0(S*Gi,M)*R;t.put(s(S*(Gi+.0012*(1-R)*ft(M*3)),M,k),k*ft(M),k*Nt(M),V1)});{let S=[-.34,2.36,.19],Q=yo(...s(-.42,2.36,.6)).sub(yo(...s(...S))).normalize(),R=s(...S),M=d?16:6;t.id=2,t.turned(R,[Q.x,Q.y,Q.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],q1,M,k=>1+.05*ft(3*k+1)),t.id=3,t.turned(R,[Q.x,Q.y,Q.z],[[.15,.036],[.1515,.018],[.151,2e-4]],V1+.5,M)}[[-.555,1.02,.058],[-.49,1.3,.044],[-.61,1.42,.034]].forEach(([S,Q,R],M)=>{t.id=M;let k=yo(...s(S,Q,z0(S,Q)-.006)),N=yo(ft(Q),Nt(Q)*Nt(n),-Nt(Q)*ft(n)),L=yo(.94,.34,0).normalize(),z=o,F=d?16:6,T=(D,P,G)=>{let _=1+.06*ft(D*5+M),H=k.clone().addScaledVector(z,Nt(D)*R*P*_).addScaledVector(L,ft(D)*R*.82*P*_).addScaledVector(yo(0,1,0),G*R);return[H.x,H.y,H.z]};t.net(d?7:2,F,(D,P,G,_)=>{let H=d?[[0,.2],[.35,.19],[.7,.13],[.92,.05],[1,0],[.96,-.07],[.6,-.1],[0,-.24]]:[[0,.2],[1,0],[0,-.24]],[U,W]=H[_];t.put(T(_a(-.25,uo+.25,D),U,W),U,_/(H.length-1),sg)})});let{rim:E,stakes:B,rows:I}=_0;t.id=0,t.net(d?6:3,d?28:12,(S,Q)=>{let R=_a(.004,E,Q);t.put(p(-S*Go,Ar(R)-.0085,R),S,Q,d?ig:Pi+.5)});let C=S=>E+.01+_0.lid*(1-(S/.222)**2);if(!d)t.net(3,12,(S,Q)=>{let R=.226*(1-Q);t.put(p(-S*Go,R,C(R)),S,Q,Pi+.5)});else{let S=(E-.016)/I,Q=2,R=2,M=(L,z,F,T,D,P)=>{t.id=L,t.net(Q,T,(G,_)=>{let H=G*Go,U=Nt(uo*(B*G+L)),W=(_-.5)*uo,[V,X,q,Y]=F,oe=P*U;t.put(p(-H,V(X)+(q?oe+.0052*Nt(W):D*ft(W)*.5),X+(q?ft(W)*D*.56:0)+(q?0:oe+.005*Nt(W))),G*V(X)*Go,_,Pi+.49*(.5+.5*U))})};for(let L=0;L<I;L++)M(L,0,[Ar,.01+S*(L+.5),1,0],B*R,S,.0042);for(let L=0;L<B;L++){let z=-L/B*Go;t.id=L,t.cord(Array.from({length:6},(F,T)=>{let D=.004+(E-.004)*T/5;return p(z,Ar(D),D)}),.004,T0,4)}for(let[L,z,F,T]of[[Ar(E)-.001,E+.001,.0068,15],[.224,E+.014,.0056,14]])for(let D=0;D<3;D++)t.id=40+D,t.cord(Array.from({length:73},(P,G)=>{let _=G/72*Go,H=_*T+D*Go/3;return p(-_,L+F*.72*Nt(H),z+F*.72*ft(H))}),F*.78,T0,3);for(let L=0;L<12;L++){let z=.216-L*.0172;t.id=60+L,t.net(2,B*R,(F,T)=>{let D=F*Go,P=Nt(uo*(B*F+L)),G=(T-.5)*uo,_=Ur(.002,z+ft(G)*.0098);t.put(p(-D,_,C(z)+.0034*P*ys(1,z/.06)+.0046*Nt(G)+(z-_)*.3),F*z*Go,T,Pi+.49*(.5+.5*P))})}for(let L=0;L<2;L++)t.id=80+L,t.cord(Array.from({length:33},(z,F)=>{let T=F/32,D=.01+.056*ft(uo*T)**.62,P=(T-.5)*.17,G=T*26+L*uo,_=h+uo/2,H=.0052*Nt(G),U=C(ws(P))-.008+D+.0052*ft(G);return p(_+Math.atan2(H,P),Math.hypot(P,H),U)}),.0052,T0,5);let k=(L,z,F,T)=>{t.id=T;let D=L.length-1,P=0,G=L.map(_=>yo(..._));t.net(D,5,(_,H,U,W)=>{let V=G[ys(D,W+1)].clone().sub(G[Ur(0,W-1)]).normalize(),X=yo(i.f,i.y+.2,i.r),q=G[W].clone().sub(X);q.addScaledVector(V,-q.dot(V)).normalize();let Y=V.clone().cross(q);!U&&W&&(P+=G[W].distanceTo(G[W-1]));let[oe,ce]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][U],fe=G[W].clone().addScaledVector(Y,oe*z).addScaledVector(q,ce);t.put([fe.x,fe.y,fe.z],P,oe,F)})},N=[];for(let L=0;L<=26;L++){let z=_a(-.222,.222,L/26);N.push(p(z<0?h+uo:h,ws(z),C(ws(z))+.0105))}for(let L of[-.017,0,.02,.045,.073,.099,.121]){let z=E-L;N.push(p(h,Ar(ys(z,E))+(L<.005?.015:.0118)+(L>.11?.003:0),z))}k(N,.0135,K1,0);{let L=E-.063,z=Ar(L)+.015,F=.0205/z,T=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(T.map(([D,P])=>p(h+D,z,L+P)),.0021,D0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([D,P])=>p(h+D,z+.0022,L+P)),.0014,D0,5)}k(Array.from({length:41},(L,z)=>{let F=z/40,T=h+_a(-1.62,1.5,F),D=E-.017-.225*ft(uo*F)**.75-.018*F;return p(T,Ar(D)+.011+.006*ft(uo*F),D)}),.0125,K1,1);for(let[L,z]of[[h-1.62,E-.017],[h+1.5,E-.035]])t.id=1,t.cord(Array.from({length:17},(F,T)=>{let D=T/16*Go;return p(L+Nt(D)*.0165/.22,Ar(z)+.0125,z+ft(D)*.0165)}),.0023,D0,6)}};y(!0);let g=t.index.length;y(!1);let w=t.mesh("","",null,"","").geometry,b=w.index.array;return{geometry:w,near:new Ue(b.slice(0,g),1),far:new Ue(b.slice(g),1)}}function Y1(e,t,n){let{geometry:o,near:a,far:c}=Ag(t),s=new ct({side:it,fog:!0});o.setIndex(a),s.name="log-and-creel",n(s);let i=s.onBeforeCompile,u=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(A,l)=>{i.call(s,A,l),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+ug+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>u()+"|log-and-creel";let x=new Ce(o,s);return x.name="The log and the creel",x.position.set(e.x,0,e.z),x.castShadow=!0,x.receiveShadow=!1,x.userData.lod={near:a,far:c,on:"near"},x}var ug=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

vec2 cwPlate(vec2 p) {
  p += vec2(.045 * cwNoise(p * vec2(9., 22.)), .012 * cwNoise(p * vec2(13., 40.) + 7.)); vec2 q = p * vec2(7.5, 34.), i = floor(q); float a = 9., b = 9., who = 0.;
  for (int k = -1; k < 2; k++) for (int j = -1; j < 2; j++) { vec2 g = i + vec2(float(k), float(j)), o = g + .5 + .78 * (vec2(cwHash(g), cwHash(g + 19.)) - .5) - q; float d = length(o * vec2(.86, 1.)); if (d < a) { b = a; a = d; who = cwHash(g + 41.); } else if (d < b) b = d; }
  return vec2(smoothstep(.02, .34, b - a), who);
}
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -.43 + .075 * sin(2. * a + .6) + .045 * sin(5. * a + 2.) + .022 * sin(11. * a), from_ = .625 + .030 * sin(4. * a) + .020 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged; if (stub > .5) edge = -.2;
    float bare = smoothstep(-px, px, edge);
    vec2 h = cwPlate(q), sunward = vec2(.485, .84 * cos(a) - .242 * sin(a)) * .0045; float lift = h.x - cwPlate(q + sunward).x, crumb = cwNoise(q * vec2(150., 420.)), flake = cwNoise(q * vec2(34., 240.) + h.y * 9.);
    c = mix(vec3(.070, .042, .024), mix(vec3(.250, .155, .082), vec3(.380, .262, .155), h.y), mix(.62, h.x, near)); c *= .74 + .30 * crumb + .26 * flake; c *= 1. + .62 * lift * near;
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
    for (int k = 0; k < 4; k++) { float f = float(k), b = 6.2832 * cwHash(vec2(f, id + 1.)), off = abs(mod(t - b + 3.1416 + .16 * (cwNoise(vec2(r * 26., f + id * 9.)) - .5), 6.2832) - 3.1416) * r, reach = .45 + .60 * cwHash(vec2(f, id + 7.)), wide = .0017 * smoothstep(reach, .10, rr) * smoothstep(.02, .16, rr); c *= 1. - .70 * (1. - smoothstep(wide, wide + .0007 + px, off)) * step(.0002, wide); }
    float bark = smoothstep(r0 - .013, r0 - .013 + px + .0006, length(w) + .0035 * sin(t * 13.)); if (part < .25) c = mix(c, id > .5 ? vec3(.180, .112, .062) * (.6 + .7 * cwNoise(w * 210.)) : c * .72, bark); return c;
  }
  if (kind < 2.5) { float r = m.x, under = step(.60, m.y), band = r + .03 * cwNoise(p.xz * 90.); c = mix(vec3(.150, .075, .035), vec3(.330, .175, .070), smoothstep(.18, .42, band)); c = mix(c, vec3(.200, .100, .045), smoothstep(.50, .56, band) * (1. - smoothstep(.62, .70, band))); c = mix(c, vec3(.640, .500, .300), smoothstep(.80, .90, band)); c = mix(c, vec3(.560, .450, .300), under); return c * (.88 + .22 * cwNoise(p.xz * 420.)); }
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
`;var Bt={x:42.45,z:-12.6},yn={x0:Bt.x-4.5,x1:Bt.x+9.5,z0:Bt.z-12,z1:Bt.z+12},j1=co.log.len/2,Jo={f:.42,r:.32,w:.28},L0={f:2.6,r:.15,w:.45},Es=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,dg=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Bt.x.toFixed(3)}, ${Bt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-j1).toFixed(3)}), vec2(0.0, ${j1.toFixed(3)})) - ${(co.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Es(jo.creel)}), dKit = length(q - ${Es(jo.kit)});
  float dPath = stationSeg(q, vec2(${Jo.f}, 0.0), vec2(${L0.f}, ${L0.r})) - ${L0.w};
  vec2 rug = abs(q - ${Es(Po)}) - vec2(${Po.halfF}, ${Po.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Jo.f}, ${-Jo.r}), vec2(${Jo.f}, ${Jo.r})) - ${Jo.w},
              min(dRug,min(dCreel - ${(co.creel.w/2+.02).toFixed(3)}, dKit - ${(co.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,F0=(e,t,n,o,a,c)=>{let s=a-n,i=c-o,u=Math.max(0,Math.min(1,((e-n)*s+(t-o)*i)/(s*s+i*i)));return Math.hypot(e-n-s*u,t-o-i*u)};function hg(e,t){let n=F0(e,t,Jo.f,-Jo.r,Jo.f,Jo.r)-Jo.w,o=F0(e,t,-.21,.55,2.3,-.09)-.18,a=F0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,a)+.08)/.5)))}var mg="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",J1="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",X1="// STATION_ROOT_SCALE";function $1({scene:e,light:t,water:n=.02,time:o={value:0}}){let a=(r,v,m)=>new j(Bt.x+r,v,Bt.z+m),c=[],i=Math.ceil((yn.x1-yn.x0)/.5),u=Math.ceil((yn.z1-yn.z0)/.5),x=Array.from({length:i*u},()=>[]),A=(r,v)=>[Math.floor((r-yn.x0)/.5),Math.floor((v-yn.z0)/.5)];function l(r){let v=r.geometry.attributes.position,m=r.geometry.index;if(!v)return;r.updateWorldMatrix(!0,!1);let E=[new j,new j,new j],B=m?m.count:v.count;for(let I=0;I<B;I+=3){for(let F=0;F<3;F++)E[F].fromBufferAttribute(v,m?m.getX(I+F):I+F).applyMatrix4(r.matrixWorld);let C=Math.min(E[0].x,E[1].x,E[2].x),S=Math.max(E[0].x,E[1].x,E[2].x),Q=Math.min(E[0].z,E[1].z,E[2].z),R=Math.max(E[0].z,E[1].z,E[2].z);if(S<yn.x0||C>yn.x1||R<yn.z0||Q>yn.z1)continue;let M=c.length;c.push(E.map(F=>[F.x,F.y,F.z]));let[k,N]=A(C,Q),[L,z]=A(S,R);for(let F=Math.max(0,k);F<=Math.min(i-1,L);F++)for(let T=Math.max(0,N);T<=Math.min(u-1,z);T++)x[T*i+F].push(M)}}function f(r,v,m=!1){let[E,B]=A(r,v);if(E<0||B<0||E>=i||B>=u)return m?n:null;let I=-1/0,C=1/0,S=n;for(let Q of x[B*i+E]){let[R,M,k]=c[Q],N=(M[2]-k[2])*(R[0]-k[0])+(k[0]-M[0])*(R[2]-k[2]);if(Math.abs(N)>1e-12){let L=((M[2]-k[2])*(r-k[0])+(k[0]-M[0])*(v-k[2]))/N,z=((k[2]-R[2])*(r-k[0])+(R[0]-k[0])*(v-k[2]))/N,F=1-L-z;L>=-1e-6&&z>=-1e-6&&F>=-1e-6&&(I=Math.max(I,L*R[1]+z*M[1]+F*k[1]))}if(m)for(let L of c[Q]){let z=(L[0]-r)**2+(L[2]-v)**2;z<C&&(C=z,S=L[1])}}return I>-1/0?I:m?S:null}let p=(r,v)=>f(r,v,!0),h=(r,v=16777215)=>{let m=new ct({map:r,color:v,side:it,fog:!0});return t(m),m},y=(r,v)=>{let m=[],E=[],B=[],I=[],C=new j,S=new or;for(let k of v)k.updateMatrixWorld(!0),k.traverse(N=>{if(!N.isMesh)return;let{position:L,normal:z}=N.geometry.attributes,F=m.length/3,T=N.material.color;S.getNormalMatrix(N.matrixWorld);for(let D=0;D<L.count;D++)m.push(...C.fromBufferAttribute(L,D).applyMatrix4(N.matrixWorld)),E.push(...C.fromBufferAttribute(z,D).applyMatrix3(S).normalize()),B.push(T.r,T.g,T.b);for(let D of N.geometry.index.array)I.push(F+D);N.geometry.dispose()});let Q=new nt;Q.setIndex(I),Q.setAttribute("position",new ze(m,3)),Q.setAttribute("normal",new ze(E,3)),Q.setAttribute("color",new ze(B,3));let R=h(null);R.vertexColors=!0;let M=new Ce(Q,R);return M.name=r,M},g=new Ot;g.name="fishing_station";async function w(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let r=O1((F,T)=>p(Bt.x+F,Bt.z+T),n);g.add(d.seat=Y1(Bt,r,t));let v=sA({material:F=>new ct({...F,fog:!0}),light:t});v.draw((F,T)=>{let D=r.rod.at(F);return T.set(Bt.x+D.f,D.y,Bt.z+D.r)});let m=new Ot,E=new ct({color:7230779}),B=r.rod.az,I=new j(-Math.sin(B),0,Math.cos(B));for(let F of r.rests){let T=a(F.f,F.g+F.h,F.r),D=new Ce(new Pt(.011,.014,F.h+.1,6),E);D.position.copy(T).add(new j(0,-(F.h+.1)/2,0)),m.add(D);for(let P of[-1,1]){let G=new j(0,1,0).addScaledVector(I,P*.75).normalize(),_=new Ce(new Pt(.006,.009,.07,5),E);_.position.copy(T).addScaledVector(G,.035),_.quaternion.setFromUnitVectors(new j(0,1,0),G),m.add(_)}}let C=new Kf(new nt().setFromPoints(r.line.pts.map(F=>a(F.f,F.y,F.r))),new Vf({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=new Ot,Q=new Ce(new rr(1,18,12),new ct({color:16052195}));Q.scale.set(.03,.065,.03),Q.position.y=0;let R=new Ce(new Pt(.006,.009,.075,8),new ct({color:14704687}));R.position.y=.1,S.add(Q,R),S.position.copy(a(r.float.f,r.float.y,r.float.r));let M=v.group.children[0];v.group.remove(M);let k=y("rod_fittings",[v.group,S]),N=y("rod_rests",[m]);for(let F of[M,k,N])F.castShadow=!0;M.frustumCulled=!0,g.add(M,k,N,C),d.resting=[M,k,C];let L=[],z=[];for(let F of c){let T=F.map(D=>hg(D[0]-Bt.x,D[2]-Bt.z));if(!(Math.max(...T)<.01&&!F.some(D=>Math.abs(D[0]-Bt.x)<2.2&&Math.abs(D[2]-Bt.z)<2.1)))for(let D=0;D<3;D++)L.push(F[D][0],F[D][1]+.012,F[D][2]),z.push(T[D])}if(L.length){let F=new nt;F.setAttribute("position",new ze(L,3)),F.setAttribute("aWorn",new ze(z,1)),F.computeVertexNormals();let T=new ct({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(T);let D=T.onBeforeCompile,P=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(_,H)=>{D.call(T,_,H),_.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),_.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+_.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Bt.x},${Bt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Es(Po)}) - vec2(${Po.halfF},${Po.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Es(jo.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},T.customProgramCacheKey=()=>P()+"|worn";let G=new Ce(F,T);G.renderOrder=1,g.add(G)}return d.picnic=U1(Bt,p,r,t),g.add(G1(Bt,p,n,t,o),d.picnic),e.add(g),d.picnic.updateWorldMatrix(!0,!1),d.layout=r,console.info(`station: seat ${r.seat.y.toFixed(2)} m (${(r.seat.y-p(Bt.x,Bt.z)).toFixed(2)} over the turf), log pitched ${(r.log.pitch*57.3).toFixed(1)} deg, net at ${(r.net.up*57.3).toFixed(0)} deg, rod ${(r.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),r}function b(r,v=()=>null){let m=0,E=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let S=I.onBeforeCompile,Q=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(R,M)=>{S.call(I,R,M);for(let[k,N]of C){if(!R.vertexShader.includes(k)){console.warn("station: meadow anchor missing in",I.name||I.type,k);continue}R.vertexShader=R.vertexShader.replace(k,k+N)}R.vertexShader=dg+R.vertexShader,C[0][0]===X1&&R.fragmentShader?.includes("vEntryRest")&&(R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Bt.x}, ${Bt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>Q()+"|station",I.needsUpdate=!0,m++},B=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return r.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let S of[I.material,v(I.material)])E(S,[[X1,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[mg," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(E(I.material,[[J1,B]]),E(I.customDepthMaterial,[[J1,B]]))}),m}let d={sampleGround:l,build:w,clearMeadow:b,ground:p,turfAt:f,group:g,layout:null,resting:[],SEAT:Bt,footprint:{...Bt,rug:Po,creel:jo.creel}};return d}var Z1=`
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
`;var{sin:eu,cos:H0,tan:pg,abs:gg,min:Ui,max:vg}=Math,Tt=(e,t,n)=>new j(e,t,n),La=.3176,Wi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),tu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Fn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},ur={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Hn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},xg=90,yg=ar;function ou(e=Tt(1,1,1),t=!1,n=()=>qt.foot){let{piece:o,bolt:a,mesh:c}=ma(e,t,xg),s=Tt(1,0,0),i=Tt(0,H0(La),-eu(La));Wi.forEach((l,f)=>o(1+f,Tt(-l.l+.004*f,l.y,l.z),Tt(l.l-.003*f,l.y,l.z),Tt(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(p,h,y,g)=>{let w=g>.3?f<2:g<-.3?f>0:!1,b=(h+l.t)/(2*l.t);return(w?1-.72*Ui(1,b*1.8):1)*(h>0?.72:1)}})),tu.forEach((l,f)=>o(4+f,Tt(-l.l,l.y,l.z),Tt(l.l,l.y,l.z),i,l.w,l.t,{r:.014,rows:f?26:46,dark:(p,h,y,g)=>g<-.3&&f<2?.62:g>.3&&f>0?.8:1}));for(let l of[-1,1]){let f=pg(La),p=h=>Tt(l*Fn.x,h,Fn.z0-f*1.013*h);o(l>0?7:8,p(Fn.y[0]),p(Fn.y[1]),s,Fn.w,Fn.t,{rows:14,r:.013,dark:(h,y,g,w,b)=>((Fn.y[0]+Fn.y[1])/2+g*H0(La)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(l>0?9:10,Tt(l*ur.x,ur.y,ur.z[0]),Tt(l*ur.x,ur.y,ur.z[1]),s,ur.w,ur.t,{rows:8,dark:()=>.62}),qt.z.forEach(([h,y],g)=>{let w=v=>Tt(l*qt.x,v,h+y*(qt.from-v)),b=()=>{let v=qt.foot;for(let m=0;m<4;m++)v=vg(qt.foot-.6,Ui(qt.foot,n(l*qt.x,h+y*(qt.from-v))-.05));return v},d=b(),r=w(qt.top).distanceTo(w(d))/2;o(11+g*2+(l>0?0:1),w(qt.top),w(d),s,qt.w,qt.t,{rows:8,r:.013,dark:(v,m,E)=>.66+.34*Ui(1,(E+r)/.1)})}),o(l>0?15:16,Tt(l*Hn.x,Hn.y,Hn.z[0]),Tt(l*Hn.x,Hn.y,Hn.z[1]),s,Hn.w,Hn.t,{rows:7,r:.01,caps:[0,0],dark:(h,y,g)=>.7+.3*Ui(1,(.2875-gg(g)-.055)/.05)})}let u=0,x=Tt(0,eu(La),H0(La));for(let l of[-1,1]){for(let[f,p]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of p)a(Tt(l*(.872+.006*yg(u)),Wi[f].y+Wi[f].t-4e-4,Wi[f].z+h),Tt(0,1,0),u++);tu.forEach((f,p)=>{for(let h of p<2?[-.055,.055]:[0])a(Tt(l*Fn.x,f.y,f.z).addScaledVector(i,h).addScaledVector(x,f.t-4e-4),x,u++)});for(let f of[-.288])for(let[p,h]of qt.z)a(Tt(l*(qt.x+qt.w-4e-4),f,p+h*(qt.from-f)),Tt(l,0,0),u++);for(let f of[-.119,.426])a(Tt(l*(qt.x+qt.w-4e-4),Hn.y,f),Tt(l,0,0),u++)}let A=c();return A.computeBoundingSphere(),A.boundingBox=new vt(Tt(-1.081,-.841,-.567),Tt(1.08,.839,.564)).applyMatrix4(new rt().makeScale(1/e.x,1/e.y,1/e.z)),A}var nu=pa+`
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
`;function ru(e,t,n,o,a){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),c.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+nu+o+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Oi(e,t,n){let{x:o,z:a,plate:c,arm:s,hood:i,glass:u,cage:x,foot:A,end:l}=t;e.userData.lantern=t;let f=e.onBeforeCompile,p=e.customProgramCacheKey.bind(e),h="-lantern-"+JSON.stringify(t),y=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>p()+h,e.onBeforeCompile=(g,w)=>{f(g,w),g.uniforms.uGardenBrush=io(),g.vertexShader=`varying vec4 vLantern;
`+g.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${c} && gl_VertexID<${l}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${i}?2.:gl_VertexID<${u}?3.:
                   gl_VertexID<${x}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),g.fragmentShader=`varying vec4 vLantern;
`+g.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${a.toFixed(5)});
        const float height=${n?".215":".245"};
        float sun=${n?"sceneFacing(vSceneNormal,sceneKey)*sceneVisibility":"facing*visibility"};
        vec3 eye=normalize(vLantern.xyz);


        vec3 facet=cross(dFdx(p),dFdy(p));
        vec3 n=facet*inversesqrt(max(1e-25,dot(facet,facet))), ray=reflect(-eye,n);
        vec2 axis=n.xz*inversesqrt(max(dot(n.xz,n.xz),1e-6));
        float across=dot(p.xz,vec2(-axis.y,axis.x));

        float halfWidth=abs(dot(axis,p.xz))*${y};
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
      #include <opaque_fragment>`)}}var{abs:Wr,sin:Fa,cos:au,pow:su,max:bs}=Math;function iu(e){let t=0;for(let n=0;n<e.count;n++){if(Wr(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),c=xt.x[o<0?0:1],s=xt.z[a<0?0:1];Wr(o-c)>.17||Wr(a-s)>.13||(e.setX(n,c+(o<0?.082:-.082)),e.setZ(n,s+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function cu(e,t,n){let s=[],i=[],u=[];function x(h,y,g,w,b){let d=h*e*.5,r=y*n*.5,v=Wr(d),m=Wr(r),E=.082,B=bs(0,v-e*.5+E),I=bs(0,m-n*.5+E),C=1-E/bs(E,Math.sqrt(B*B+I*I)),S=Math.exp(-10*(d-.034)*(d-.034)),Q=su(bs(0,y),6),R=(P,G)=>bs(0,1-Wr(d-P)/G),M=Q*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),k=.0029*Fa(17*d+7*r)+.002*Fa(4*d-22*r+.7),N=su(Wr(h),6),L=t*.5-w+k-.007*S-.003*Q-M*b,z=.0023*au(32*d+3*r)+.003*Fa(12*d+7*r),F=d-h*(g+B*C)-h*N*(.006+.008*au(14*r)+.002*Fa(19*r+L*74)),T=r-y*(g+I*C)-Q*(.006+.01*S+z+M*b*.69);s.push(F,L,T);let D=(.94+.027*Fa(16*d+3*y)+.034*Fa(3*d-8*r)+S*.106)*(1-.27*M/.024)*(1+.092*b);return i.push(.52*D,.437*D,.32*D),s.length/3-1}for(let h=0;h<=16;h++)for(let y=0;y<=36;y++){let g=x(2*y/36-1,2*h/16-1,.034,0,0);!y||!h||(y===1&&h===1||y===36&&h===16?u.push(g-37-1,g-1,g,g-37-1,g,g-37):u.push(g-37-1,g-1,g-37,g-37,g-1,g))}let A=[];for(let h=0;h<36;h++)A.push(h);for(let h=0;h<16;h++)A.push(h*37+36);for(let h=36;h>0;h--)A.push(592+h);for(let h=16;h>0;h--)A.push(h*37);let l=A;for(let[h,y,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=A.map(b=>x(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,h,y,g));for(let b=0;b<w.length;b++){let d=(b+1)%w.length;u.push(l[b],l[d],w[b],l[d],w[d],w[b])}l=w}let f=x(0,0,0,t,0);for(let h=0;h<l.length;h++)u.push(l[h],l[(h+1)%l.length],f);let p=new nt;return p.setAttribute("position",new ze(s,3)),p.setAttribute("color",new ze(i,3)),p.setIndex(u),p.computeVertexNormals(),p}function lu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=io(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var fu=`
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
}`;var wg=`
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
}`,Eg=`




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
}`;function qi(e,t,n,o,a,c=null,s=!1){let i=s&&e.userData?.lantern;e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(u.uniforms.uTimber=vo(),u.vertexShader=`varying vec3 vPlank;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),u.fragmentShader=No+fu+Eg+wg+`varying vec3 vPlank;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${i?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),s&&(u.uniforms.uGardenBrush=io()),c&&(u.uniforms.uSillFlowerDetail={value:c},u.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${c?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v537-"+!!c+"-"+s,i&&Oi(e,i,!1)}var bg=`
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
`;function Au(e,t,n,o){let a=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{a(s),e.isMeshDepthMaterial||kA(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=bg+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var Bg=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Ig=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Cg=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),Sg=new Set(["tree"]),Jt=new Set(Bg.filter(e=>!Ig.has(e)&&(!Sg.has(e)||Cg.has(e)))),uu=[...Jt].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var Or=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,dr=16,Xo={rect:{value:Array.from({length:dr},()=>new pt(0,0,-1,-1))},wall:{value:new Float32Array(dr).fill(-9)},kind:{value:new Float32Array(dr)},n:0};function du(e,t=!1,n=-3.52,o=1.47){if(Xo.n>=dr)return;let a=e.max.x-e.min.x,c=e.max.z-e.min.z,s=Xo.n++;c<a?(Xo.rect.value[s].set(e.min.x,e.min.y,e.max.x,e.max.y),Xo.wall.value[s]=e.min.z>n?0:1):(Xo.rect.value[s].set(-e.max.z,e.min.y,-e.min.z,e.max.y),Xo.wall.value[s]=e.min.x<o?2:3),Xo.kind.value[s]=t?1:0}var hu=`uniform vec4 uHwOpen[${dr}]; uniform float uHwOpenWall[${dr}], uHwOpenKind[${dr}];
`,mu=`{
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
    for(int i=0;i<${dr};i++){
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
}`,pu=`{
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
}`,gu=`{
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
}`,vu=`{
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
}`,Mg=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,Qg=`{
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
}`;function xu(e,t){let n=new Ne(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0]));e.onBeforeCompile=o=>{o.uniforms.uTimber=vo(),o.uniforms.uDoorSize={value:n},o.vertexShader=`varying vec3 vDoorEye;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),o.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+No+Or+Mg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Qg)},e.customProgramCacheKey=()=>"door-light-v469"}var yu=Jt.has("house");function wu(e,t,n,o,a,c,s=!1){let i=u=>new t.Color(...u.map(x=>x/255)).convertSRGBToLinear();e.onBeforeCompile=u=>{Object.assign(u.uniforms,{uChimneySun:n,uChimneyLive:c,uChimneyLit:{value:i(s?[103,106,98]:yu?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(s?[43,47,43]:yu?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),u.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),u.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Or+a+u.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":vu}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var Qo=.05,Nn=800,Ha=720,Na=-12,Bs=-20,{smoothstep:Eu}=Ct;function Is(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function Cs(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function bu(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(Nn*Ha*2);function a(x,A,l,f,p){let h=(x-Na)/Qo-.5,y=(A-Bs)/Qo-.5;for(let g=Math.max(0,Math.ceil(y-11));g<=Math.min(Ha-1,y+11);g++)for(let w=Math.max(0,Math.ceil(h-11));w<=Math.min(Nn-1,h+11);w++){let b=(w-h)*Qo,d=(g-y)*Qo,r=b*l+d*f,v=d*l-b*f,m=1-r*r*20-v*v*64,E=1-r*r*3.45-v*v*5.4,B=2*(g*Nn+w);m>0&&(o[B]+=p*m*m),E>0&&(o[B+1]+=p*E*E)}}for(let[x,A]of e.entries()){let l=0,f=A.slice(1).map(([y,g],w)=>{let[b,d]=A[w],r=y-b,v=g-d,m=Math.hypot(r,v);return l+=m,{x:b,z:d,u:r/m,v:v/m,start:l-m,end:l}}),p=[132,48,138][x],h=[4.3,3.1,1.35][x];for(let y=0;y<p;y++){let g=y%9===0,w=(n()+n()+n()-1.5)*.78+(g?(y%2?1:-1)*1.13:0),b=6.283*n(),d=.51+.21*n(),r=y%2?1:-1,v=0,m=l-n()**2*h;for(let E=n()*d;E<m;E+=d+.11*(n()-.5)){for(;E>f[v].end;)v++;let B=f[v],I=E-B.start,C=x===1?0:1-Eu(E,.15,2.2),S=Cs(E,x)+.3*C,Q=w+.19*Math.sin(b+E*1.12)+.13*(n()-.5),R=Is(E,x)+S*Q+r*(.068+.042*n()),M=B.x+I*B.u-R*B.v,k=B.z+I*B.v+R*B.u;a(M,k,B.u,B.v,(g?.72:1)*(1-Eu(E,m-.85,m))),r=-r}}}let c=new Uint8Array(o.length);for(let x=0;x<o.length;x+=2)o[x+1]&&(c[x]=Math.round(255*(1-Math.exp(-.154*o[x]))),c[x+1]=Math.round(255*(1-Math.exp(-.027*o[x+1]))));for(let x=Math.floor((11-Bs)/Qo);x<Ha;x++){let A=Bs+(x+.5)*Qo;for(let l=Math.floor((9-Na)/Qo);l<(12-Na)/Qo;l++){let f=Na+(l+.5)*Qo,p=p1(f,A);if(!p)continue;let h=2*(x*Nn+l);c[h]=Math.max(c[h],Math.round(255*.73*p)),c[h+1]=Math.max(c[h+1],Math.round(255*.84*Math.sqrt(p)))}}o=null;let s=new Ho(c,Nn,Ha,Zn);s.minFilter=s.magFilter=Ht,s.needsUpdate=!0;let i=new pt(Na,Bs,Qo*Nn,Qo*Ha);function u(x,A,l=0){let f=(x-Na)/Qo-.5,p=(A-Bs)/Qo-.5,h=Math.floor(f),y=Math.floor(p);if(h<0||y<0||h>=Nn-1||y>=Ha-1)return 0;let g=(y*Nn+h)*2+l,w=g+2*Nn;return((c[g]*(1-f+h)+c[g+2]*(f-h))*(1-p+y)+(c[w]*(1-f+h)+c[w+2]*(f-h))*(p-y))/255}return{texture:s,frame:i,sample:u}}var Bu=Jt.has("ground"),Iu=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Cu=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Su=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Rg(e,{N:t,x0:n,z0:o,cw:a,ch:c}){let i=7.839999999999999;for(let u of[Iu,Su,Cu])for(let x=1;x<u.length;x++){let[A,l]=u[x-1],[f,p]=u[x],h=f-A,y=p-l,g=h*h+y*y,w=Math.max(0,Math.floor((Math.min(A,f)-2.8-n)/a)),b=Math.min(t-1,Math.ceil((Math.max(A,f)+2.8-n)/a)),d=Math.max(0,Math.floor((Math.min(l,p)-2.8-o)/c)),r=Math.min(t-1,Math.ceil((Math.max(l,p)+2.8-o)/c));for(let v=d;v<=r;v++){let m=o+v*c-l;for(let E=w;E<=b;E++){let B=n+E*a-A,I=Math.max(0,Math.min(1,(B*h+m*y)/g)),C=B-I*h,S=m-I*y,Q=C*C+S*S;if(Q>=i)continue;let R=(v*t+E)*4;e[R]=Math.max(e[R],Math.round(255*(1-Pa(1.6,2.8,Math.sqrt(Q)))))}}}}var Pa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function kg(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function N0(e,t,n,o=0,a=0){let{N:c,x0:s,z0:i,cw:u,ch:x}=e;function A(h,y,g,w){let b=new Int32Array(c),d=new Float64Array(c),r=Math.floor(h*g+w);for(let v=0;v<c;v++){let m=(h+v*y)*g+w,E=Math.floor(m),B=m-E;b[v]=E-r,d[v]=B*B*(3-2*B)}return{first:r,index:b,weight:d,n:b[c-1]+2}}let l=A(s,u,t,o),f=A(i,x,n,a),p=new Float64Array(l.n*f.n);for(let h=0;h<f.n;h++)for(let y=0;y<l.n;y++)p[y+h*l.n]=kg(l.first+y,f.first+h);return(h,y)=>{let g=l.index[h]+f.index[y]*l.n,w=l.weight[h],b=f.weight[y],d=p[g]*(1-w)+p[g+1]*w,r=p[g+l.n]*(1-w)+p[g+l.n+1]*w;return d*(1-b)+r*b}}function Tg({N:e,cw:t,ch:n,h:o},a,c,s){let i=(t+n)*.25,u=Math.max(t,n);for(let x=0,A=0;x<e;x++)for(let l=0;l<e;l++,A++){let f=s[A]-c[A],p=Math.abs(f),h=f-Math.sign(f)*Math.min(i,p*.5);if(p<2*u&&l>0&&l<e-1&&x>0&&x<e-1){let y=(o[A+1]-o[A-1])/(2*t),g=(o[A+e]-o[A-e])/(2*n),w=Math.sqrt(y*y+g*g);if(w>.001){let b=Math.max(-p,Math.min(p,(a-o[A])/w));h+=(b-h)*(1-Pa(u,2*u,p))}}s[A]=Math.max(-8,Math.min(8,h))}return s}function Mu(e,t=.02,n={}){let{N:o,x0:a,z0:c,cw:s,ch:i,h:u}=e,x=Math.hypot(s,i),A=v=>{let m=new Float32Array(o*o);for(let E=0;E<o*o;E++)m[E]=v(E)?1e9:0;for(let E=0;E<o;E++)for(let B=0;B<o;B++){let I=E*o+B;if(!m[I])continue;let C=m[I];B>0&&(C=Math.min(C,m[I-1]+s)),E>0&&(C=Math.min(C,m[I-o]+i),B>0&&(C=Math.min(C,m[I-o-1]+x)),B<o-1&&(C=Math.min(C,m[I-o+1]+x))),m[I]=C}for(let E=o-1;E>=0;E--)for(let B=o-1;B>=0;B--){let I=E*o+B;if(!m[I])continue;let C=m[I];B<o-1&&(C=Math.min(C,m[I+1]+s)),E<o-1&&(C=Math.min(C,m[I+o]+i),B<o-1&&(C=Math.min(C,m[I+o+1]+x)),B>0&&(C=Math.min(C,m[I+o-1]+x))),m[I]=C}return m},l=A(v=>u[v]>t),f=A(v=>!(u[v]>t)),p=Tg(e,t,l,f),h=new Uint8Array(o*o*4);Rg(h,e);let y=N0(e,.075,.15,1.3,2.1),g=N0(e,.17,.3,5,9),w=Jt.has("band")?N0(e,.3,.3):null;for(let v=0;v<o;v++)for(let m=0;m<o;m++){let E=v*o+m,B=a+m*s,I=c+v*i,C=Math.max(m-1,0),S=Math.min(m+1,o-1),Q=Math.max(v-1,0),R=Math.min(v+1,o-1),M=(u[v*o+S]-u[v*o+C])/((S-C)*s),k=(u[R*o+m]-u[Q*o+m])/((R-Q)*i),N=Math.sqrt(M*M+1+k*k),L=(-M*.84+.242-k*.485)/N,z=Math.min(Math.max(1+.85*(L/.242-1),.75),1.3),F=.62*(y(m,v)-.5)+.38*(g(m,v)-.5);if(F=Math.tanh(4*F)*.5,z*=1+.3*F,w){let W=Math.hypot(15.3,5.4),V=((B-11.5)*15.3+(I- -7.7)*5.4)/(W*W),X=-5.4/W,q=15.3/W,Y=(B-11.5)*X+(I- -7.7)*q+2.5*(w(m,v)-.5),oe=Pa(-1,1.5,Y)*(1-Pa(4,14,Y))*Pa(-.1,.1,V)*(1-Pa(.92,1.12,V));z*=1-.52*oe}let T=Math.min(1,Math.max(0,.5+(z-1)/.84));h[E*4+1]=Math.round(Math.min(l[E]/6,1)*255),h[E*4+2]=Math.round(T*255),h[E*4+3]=Math.round((.5+p[E]/16)*255)}let b=new Ho(h,o,o,Bo,ao);b.magFilter=Ht,b.minFilter=Ht,b.generateMipmaps=!1,b.wrapS=b.wrapT=Qn,b.flipY=!1,b.needsUpdate=!0;let d=new pt(a-.5*s,c-.5*i,o*s,o*i),r=bu([Vi,Ki,Yi]);return{tex:b,wear:r,uniforms:{uBedTile:mn.bed,uTread:{value:r.texture},uTreadFrame:{value:r.frame},uTreeFoot:{value:new Ne(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new pt},uStoneHalf:{value:new Ne},uHomeFrame:{value:new pt},uHomeHalf:{value:new Ne},uGround:{value:b},uGroundBox:{value:d}}}}function P0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],a=e[n],c=e[n+1],s=e[Math.min(n+2,e.length-1)],i=Math.max(1,Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/.8));for(let u=0;u<i;u++){let x=u/i,A=x*x,l=A*x;t.push([0,1].map(f=>.5*(2*a[f]+(-o[f]+c[f])*x+(2*o[f]-5*a[f]+4*c[f]-s[f])*A+(-o[f]+3*a[f]-3*c[f]+s[f])*l)))}}return t.push(e[e.length-1]),t}var G0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),Vi=P0(Iu),Ki=P0(Su),Yi=P0(Cu),gy=G0(Vi),vy=G0(Ki),xy=G0(Yi),Ss=uu,qr=hn+`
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
    k*=mix(.09+.13*fringe,1.,smoothstep(.79,3.76+2.73*fringe,d2));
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
`;var Ro={half:55,near:200,far:700},Qu={tan:.012,max:.5},ji=e=>e.toFixed(4),Ms="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",ko=Ss+hn+`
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
 float shK=4096./uShSize.x,texM=${ji(2*Ro.half)}/uShSize.x,rFar=${ji(Qu.max)}/texM;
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


 float w=mix(dmin,dz/n,.25)*${ji(Ro.far-Ro.near)}*${ji(Qu.tan)}/texM;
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
`,Dg=`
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
`;function $o(e,t,n,o,{wind:a=!1,turf:c=!1,glass:s=!1,roof:i=!1,bark:u=!1,soft:x=!1,stiff:A=!1,skim:l=!1,trim:f=!1,leafy:p=!1,houseCentre:h=null,bank:y=null,ground:g=null}={}){let w=e.onBeforeCompile,b=e.customProgramCacheKey.bind(e);e.onBeforeCompile=d=>{w(d),(c||u||f)&&(d.uniforms.uGardenBrush=io()),i&&(d.uniforms.uLimeTile=mn.lime),d.vertexShader=d.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(d.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(d.uniforms.uHouseCentre={value:h},d.uniforms.uTimber=vo()),c&&g&&Object.assign(d.uniforms,g.uniforms),c&&g&&y&&Object.assign(d.uniforms,{uSea:y.level,uBankTime:y.time});let r=c&&g&&!a;d.vertexShader=(r?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ms+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+d.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${r?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||l)&&(d.vertexShader=`uniform vec3 uSceneSun;
`+d.vertexShader),u&&(d.vertexShader=`varying vec3 vWoodRest;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),d.fragmentShader=`varying vec3 vWoodRest;
`+Dg+d.fragmentShader);let v=c&&g?`uniform mat4 uShMatrix;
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
`:"",m=l?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",E=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   float sceneVisibility=mix(1.,${c&&g?"apronShadow(vSceneGround)":l?"timberShadow()":"meadowShadow()"},uSceneLive);
   ${c?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${c&&g?"outgoingLight=gardenContact(groundDirt(groundPaint(outgoingLight,vSceneGround),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${c&&g&&y?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:x?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive); }`:p?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${c?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${c?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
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
    ${Jt.has("house")?pu:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${gu}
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
  `,B=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";d.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?No+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+Or+pi+rA:"")+`
`+ko+(c&&g?qr:"")+(c&&g&&y?v1:"")+v+m+d.fragmentShader.replace(B,E+B)},e.customProgramCacheKey=()=>b()+"-scene-light-v414-"+(i?"hw-":"")+(A?"stiff-":"")+(l?"skim-":"")+(p?"leafy-":"")+[a,c,s,i,u,x,f,!!g,!!(c&&g&&y)].join("-"),e.needsUpdate=!0}function Ru(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var{abs:Ga,min:Xt,max:Vr,sqrt:ku}=Math,hr={x:2.229,z:1.014,w:1.4,d:.62},Ji=hr;function wo(e,t,n,o){let a=Vr(Ga(e)-n,0),c=Vr(Ga(t)-o,0);return ku(a*a+c*c)}function zg(e,t){let{x:[n,o],z:[a,c]}=xt,s=wo(e-(n+o)*.5,t-(a+c)*.5,(o-n)*.5,(c-a)*.5),i=wo(e-Ji.x,t-Ji.z,Ji.w*.5+.045,Ji.d*.5+.048),u=wo(e-1.466,t+8.19,.94,.54),x=.048+wo(e-1.466,t+8.708,1.036,.298),A=Xt(Ga(e+1.921),Ga(e-5.838)),l=.074+wo(A,t-.927,.524,.208);return Xt(s,i,u,x,l)}function Qs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let a=o[0]*e+o[8]*n+o[12]-1.466,c=o[2]*e+o[10]*n+o[14]+8.38,s=Xt(1,wo(a,c,1.04,.485)/.53);return Xt(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function Tu(e,t,n,o,a,c,s,i){if(t>=.6)return Qs(e,t,n,o);let u=a(e,n);if(u>=.25)return 0;let x=u-t,A=Xt(1,(.25-u)/.1),l=A*A*(3-2*A);if(c){let f=1-.54*l;for(let p=s;p<s+2;p++){let h=c.getX(p),y=c.getZ(p),g=c.getY(p);(h*i.x)**2+(y*i.z)**2>.11**2||c.setXYZ(p,h*f,g+Xt(0,-.016/i.y-g)*l,y*f)}}return(x-Vr(.012,Xt(.023,x)))*l}function Rs(e,t,n,o){let a=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(a=zg(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(a=Xt(a,.96*Vr(0,m1(e,t)))),t<-10&&e<0&&e>-17){let c=e+7.86,s=t+19.78;a=Xt(a,wo(.849*c+.529*s,.529*c-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let c=e-26.71,s=t+2.185,i=Ga(.788*c+.6157*s),u=Ga(.6157*c-.788*s);a=Xt(a,wo(i-.882,u-.338,.112,.111),.249+wo(i,u,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(a=Xt(a,wo(e-8.956,t+8.255,.109,.105),wo(e-14.102,t+7.162,.109,.105))),o&&e>34){let c=e-o.x,s=t-o.z;a=Xt(a,wo(c,s,.27,.75),wo(c-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),wo(c-o.creel.f,s-o.creel.r,.34,.34))}return a}function U0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Du(e,t,n,o,a){let c=e.attributes.position,s=e.attributes._height??e.attributes._height4,i=o?.tex?.image,u=o?.uniforms.uGroundBox.value,x=i?.data,A=i?.width,l=i?.height,f=t.x,p=t.z;return(h,y,g,w,b,d=0)=>{let r=Rs(h,g,n,a),v=1/0;if(x&&y<.6){let R=(h-u.x)*A/u.z-1,M=(g-u.y)*l/u.w-1,k=Math.floor(R),N=Math.floor(M),L=R-k,z=M-N;if(k>=0&&k<A-1&&N>=0&&N<l-1){let F=4*(k+N*A)+3,T=F+4*A,D=x[F]+(x[F+4]-x[F])*L,P=x[T]+(x[T+4]-x[T])*L,G=8-(D+(P-D)*z)*(16/255);if(G<2.3){if(G<.044)return 0;let _=Di(h,g),H=U0(h,g),U=.075+.403*_-(.6-.36*_)*H,W=G-U;if(W<.133)return 0;r=Xt(r,W*(.85+.15*Xt(1,W/.75))),v=.22+.205*H+.54*G}else r=Xt(r,G)}}if(r<.035)return 0;if(r>5.84||(r-.39)*d>.68)return 32767;let m=0,E=0;for(let R=w;R<w+b;R++){let M=c.getX(R)*f,k=c.getZ(R)*p;m=Vr(m,M*M+k*k),E=Vr(E,s.getX(R))}let B=ku(m),I=.367*E,C=r-.022,S=B+I,Q=C<S?C/S:(C-I)/Vr(1e-4,B);return v<1/0&&(E>v&&(Q=Xt(Q,v/E)),E*Xt(1,Q)<.115)||Q<.081?0:Xt(32767,Math.floor(Q*(32767/8)))}}var{smoothstep:Kr}=Ct,Xi=[];for(let[e,t]of[Vi,Ki,Yi].entries()){let n=0;for(let o=1;o<t.length;o++){let[a,c]=t[o-1],s=t[o][0]-a,i=t[o][1]-c,u=Math.hypot(s,i);Xi.push({x:a,z:c,along:n,route:e,len:u,u:s/u,v:i/u}),n+=u}}function zu(e,t){let n=t===1?1:Kr(e,1.14,2.4),o=t===0?Kr(e,13,16):t===1?Kr(e,14,16):Kr(e,10,12);return n*(1-o)}function _g(e,t){let n=2,o,a,c;for(let l of Xi){let f=e-l.x,p=t-l.z;if(Math.abs(f)>2||Math.abs(p)>2)continue;let h=f*l.u+p*l.v,y=p*l.u-f*l.v,g=Math.max(0,Math.min(h,l.len)),w=(h-g)**2+y*y;w>=n||(n=w,o=l,a=g,c=y)}if(!o)return 0;let s=o.route,i=o.along+a,u=Math.abs((c<0?-1:1)*Math.sqrt(n)-Is(i,s))/Cs(i,s),x=1-Kr(u,.22,1.13),A=Kr(u,.75,1.16)*(1-Kr(u,1.16,1.86));return zu(i,s)*(-.072*x+A*(.023+.012*Math.sin(i*4.3)))}function Lg(e,t,n,o){e.updateWorldMatrix(!0,!1);let a=e.geometry,c=a.attributes.position,s=a.index.array,i=e.matrixWorld,u=new j(0,1,0).transformDirection(i),x=new j().setFromMatrixScale(i);if(u.y<.999)throw Error("Expected upright island");let A=new Float32Array(c.count*3),l=new Uint8Array(c.count),f=new j,p=new Map;for(let h=0;h<c.count;h++){if(f.fromBufferAttribute(c,h).applyMatrix4(i),f.y<.09&&f.y>-.04){let y=d1(n,f.x,f.y,f.z,o);y!==f.y&&(c.setY(h,c.getY(h)+(y-f.y)/x.y),f.y=y)}if(f.x>-12&&f.x<28&&f.z>-19&&f.z<16&&f.y>.14){let y=_g(f.x,f.z)+Qs(f.x,f.y,f.z,t);y!==0&&(c.setY(h,c.getY(h)+y/x.y),f.y+=y,l[h]=1)}n&&f.y<.17&&f.y>-.058&&(f.z>13&&f.z<18&&f.x>8&&f.x<14||f.z<-16&&f.z>-21&&f.x>-11&&f.x<-6)&&(l[h]=1),f.toArray(A,h*3)}c.needsUpdate=!0;for(let h=0;h<s.length;h+=3){if(!(l[s[h]]||l[s[h+1]]||l[s[h+2]]))continue;let y=3*s[h],g=3*s[h+1],w=3*s[h+2],b=A[y],d=A[y+2],r=A[g]-b,v=A[g+2]-d,m=A[w]-b,E=A[w+2]-d,B=r*E-v*m;if(Math.abs(B)<1e-7)continue;let I={i:y,j:g,l:w,x:b,z:d,u:r,v,a:m,b:E,det:B};for(let C=Math.floor(b+Math.min(0,r,m));C<=b+Math.max(0,r,m);C++)for(let S=Math.floor(d+Math.min(0,v,E));S<=d+Math.max(0,v,E);S++){let Q=128*C+S;p.has(Q)||p.set(Q,[]),p.get(Q).push(I)}}return(h,y)=>{for(let g of p.get(Math.floor(h)*128+Math.floor(y))||[]){let w=h-g.x,b=y-g.z,d=(w*g.b-b*g.a)/g.det,r=(b*g.u-w*g.v)/g.det;if(d>=-1e-5&&r>=-1e-5&&d+r<=1.00001){let v=A[g.i+1],m=A[g.j+1]-v,E=A[g.l+1]-v;return{y:v+d*m+r*E,sx:(m*g.b-E*g.v)/g.det,sz:(E*g.u-m*g.a)/g.det}}}}}function _u(e,t,n,o){let a=Lg(e,t,n,o),c=1366,s=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,i=[],u=[],x=[],A=[],l=[],f=new lt,p=0;function h(B,I,C,S,Q,R,M){let k=a(B,I);if(!k||Math.abs(k.sx)+Math.abs(k.sz)>.65)return;f.set(M);let N=Math.cos(Q),L=Math.sin(Q);for(let U=0,W=1+5*(C>.12?9:6);U<W;U++)s();let z=Math.imul(Math.round(B*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,F=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,T=C>.12,D=T?22:C>=.049?13:7,P=T?6:C>=.049?4:2,G=i.length/3,_=++p*.618034%1,H=Fi({lobes:[F()*6.28,F()*6.28,F()*6.28],deep:[.05+.09*F(),.03+.05*F(),.04*F()],lean:(F()-.5)*.5,off:[(F()-.5)*.3,(F()-.5)*.3],big:T});Hi(H,D,P,G,(U,W,V,X)=>{let q=N*C*U-L*S*V,Y=L*C*U+N*S*V,oe=k.y+k.sx*q+k.sz*Y,ce=X===0?a(B+q,I+Y):null;i.push(B+q,ce?Math.min(ce.y,oe)-.012-.05*C:oe+R*W,I+Y),u.push(f.r,f.g,f.b),A.push(C),l.push(_,W)},x)}let y=[11310198,12493958,12034437,9865077,14401427,11702640];for(let B of Xi){let I=s()*B.len,C=B.along+I,S=B.route;if(zu(C,S)<.78||s()<.25)continue;let Q=s()<.5?-1:1,R=Is(C,S)+Q*Cs(C,S)*(.62+s()*.51),M=B.x+B.u*I-B.v*R,k=B.z+B.v*I+B.u*R,N=Math.atan2(B.v,B.u),L=s()<.39?.122+s()*.1:.052+s()*.05;h(M,k,L,L*(.51+.31*s()),N+s()*2-1,.01+.11*L,y[Math.floor(s()*5)])}let g=x.length,w=i.length/3,b=0;if(n){let C=function(S,Q,R,M,k,N){let L=Math.cos(R),z=Math.sin(R);for(let F=0;F<k;F++){let T=F?M*(.09+.49*s()**2):M,D=F?(s()-.5)*N:0,P=F?(s()-.5)*(.34+.65*T):0,G=S+L*D-z*P,_=Q+z*D+L*P,H=a(G,_);if(!H||H.y<o-.23*T||H.y>o+.04||I.some(([V,X,q])=>(G-V)**2+(_-X)**2<(.88*(T+q))**2))continue;I.push([G,_,T]);let U=.002+T*(.21+.24*s()),W=B[Math.floor(s()*B.length)];h(G,_,T,T*(.55+.33*s()),R+.9*(s()-.5),U,W)}};c=941;let B=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),c=409,b=x.length;for(let S of Xi){if(S.route===1)continue;let Q=S.route===0?13.6:10.2,R=Cs(S.along,S.route);if(!(S.along<Q))for(let M=0;M<2;M++){let k=s()*S.len,N=M%2?1:-1,L=s()<.34,z=L?.085+.1*s():.026+.045*s(),F=Is(S.along+k,S.route)+N*R*(.66+.42*s()),T=S.x+S.u*k-S.v*F,D=S.z+S.v*k+S.u*F,P=a(T,D);if(!(!P||P.y<o+.012||I.some(([G,_,H])=>(T-G)**2+(D-_)**2<(z+H)**2))){I.push([T,D,z]),h(T,D,z,z*(.55+.3*s()),s()*6,.01+.17*z,y[Math.floor(s()*5)]);for(let G=0;G<1+(L?1:0);G++){let _=6.28*s(),H=z*1.3+.22*s(),U=.01+.022*s();h(T+H*Math.cos(_),D+H*Math.sin(_),U,U*(.55+.4*s()),s()*5,.005+.3*U,y[Math.floor(s()*6)])}}}}}let d=new nt;d.setAttribute("position",new ze(i,3)),d.setAttribute("color",new ze(u,3)),d.setAttribute("girth",new ze(A,1)),d.setAttribute("worn",new ze(l,2)),d.setIndex(x),d.computeVertexNormals();let r=new Ce(d,new ct({vertexColors:!0,side:it}));r.name="path_shale",r.userData.shingleTriangles=(x.length-g)/3,r.userData.landingTriangles=b?(x.length-b)/3:0;let v=x.length>g;v&&(r.onBeforeRender=(B,I,C)=>{let{x:S,y:Q,z:R}=C.position,M=(S-11)**2+(R-15)**2+Q*Q<36**2||(S+9)**2+(R+18)**2+Q*Q<36**2;d.setDrawRange(0,M?x.length:g)});let m=v?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",E=r.material;return E.customProgramCacheKey=()=>"worn-path-"+w,E.onBeforeCompile=B=>{B.uniforms.uGardenBrush=io(),B.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${m}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),B.fragmentShader=hn+`varying vec3 vWorn,vWornAt,vWornN;
`+za+B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);

      diffuseColor.rgb=mix(rock,rock*vec3(1.42,1.30,1.10)+vec3(.030,.024,.014),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},r}function Lu(e,t,n,o,a){let c=[],s=[],i=[],u=[],x=[-1,1],A=2477,l=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function f(p,h){let y=Di(p,h),g=U0(p,h);if(y>.46||l()+.92*y>1.13*g-.28||Rs(p,h,n,o)<.63)return;let w=e(p-.18,h)-e(p+.18,h),b=e(p,h-.18)-e(p,h+.18),d=Math.atan2(b,w),r=d+.8*(l()-.5),v=Math.cos(d),m=Math.sin(d),E=.62+.25*g+.36*l(),B=new lt(6260064),I=new lt(13752944).lerp(new lt(10009956),l());for(let C=0;C<4;C++){let S=r+(C-1.5)*.69+.46*(l()-.5),Q=Math.cos(S),R=Math.sin(S),M=(l()-.5)*.11,k=.039+.043*(C%2),N=p-v*k-m*M,L=h-m*k+v*M,z=e(N,L)-.017,F=E*(.094+.097*l()),T=E*(.154+.184*l()),D=E*(.009+.007*l()),P=(.95+.2*l())*F,G=Math.min(.57,Math.sqrt(2.2*P)),_=I.clone().multiplyScalar(.85+.32*l()),H=B.clone().lerp(_,.26),U=B.clone().lerp(_,.61),W=c.length/3,V=C%2?.6:-.6,X=(q,Y,oe,ce,fe)=>{let ee=oe+V*q*(1-fe)*.28;c.push(N+Q*q-R*ee,z+Y+V*oe,L+R*q+Q*ee);let $=oe<0?.89:1.06;s.push(ce.r*$,ce.g*$,ce.b),i.push(N,z,L,fe*G)};for(let q of x)X(0,0,q*D*.12,B,0);for(let q of x)X(.23*T,.41*F,q*D*.89,H,.33);for(let q of x)X(.56*T,.755*F,q*D*.53,U,.66);X(T,P,0,_,1);for(let q=W;q<W+4;q+=2)u.push(q,q+2,q+1,q+1,q+2,q+3);u.push(W+4,W+6,W+5)}}if(a){let{N:p,x0:h,z0:y,cw:g,ch:w,h:b}=a,d=.0225;for(let r=0;r<p-1;r++)for(let v=0;v<p-1;v++){let m=v+p*r,E=b[m],B=b[m+1],I=b[m+p],C=h+(v+.5)*g,S=y+(r+.5)*w;E<d!=B<d&&f(C+g*(d-E)/(B-E),S),E<d!=I<d&&f(C,S+w*(d-E)/(I-E))}}return W0(c,s,i,u,t,"path_grass")}function W0(e,t,n,o,a,c,s=null){let i=new nt;i.setAttribute("position",new ze(e,3)),i.setAttribute("color",new ze(t,3)),i.setAttribute("baseAndT",new ze(n,4)),i.setIndex(o);let u=new Float32Array(e.length);for(let l=1;l<u.length;l+=3)u[l]=1;i.setAttribute("normal",new Ue(u,3));let x=new ct({side:it,vertexColors:!0});x.customProgramCacheKey=()=>s?"verge-near":"verge",x.onBeforeCompile=l=>{l.fragmentShader&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(l.uniforms,{field:a.uTex,fieldMin:a.uMin,fieldSize:a.uSize,lean:a.uLean}),l.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+l.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${s?`      transformed=mix(transformed,base,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ce(i,x);return A.name=c,A}var{min:V0,max:Fg,abs:$i,sin:O0,cos:q0,sqrt:Hg,PI:Ng}=Math;function Pg(e,t){return $i(e-hr.x)<hr.w/2+.12&&t>0||$i(e-1.466)<1.16&&t<-7?0:t>0&&V0($i(e+1.921),$i(e-5.838))<.62?.55:1}function Fu(e,t,n,o=!1){let a=[],c=[],s=[],i=[],u=new rt().fromArray(n).invert(),x=4127,A=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,l=new j,f=new j,p=[new lt(4550730),new lt(9682278)],h=[new lt(6717498),new lt(12898406)],y=[new lt(9075524),new lt(15519882)];function g(E,B,I,C,S,Q,R,M,[k,N],L){let z=a.length/3,F=-S,T=C,D=.86+.28*A(),P=(G,_)=>{let H=M*G*G,U=R*_*(G<.01?.45:1),W=k.clone().lerp(N,G**1.2);a.push(E+C*H+F*U,B+Q*G*(1-.13*G*M/Q),I+S*H+T*U);let V=D*(_<0?.9:1.05)*(.62+.38*V0(1,G*2.4));c.push(W.r*V,W.g*V,W.b*V),s.push(E,B,I,G*L)};P(0,-1),P(0,1),P(.42,-1),P(.42,1),P(.78,-.62),P(.78,.62),P(1,0);for(let G=z;G<z+4;G+=2)i.push(G,G+2,G+1,G+1,G+2,G+3);i.push(z+4,z+6,z+5)}let{x:[w,b],z:[d,r]}=xt;for(let[E,B,I,C,S,Q,R]of[[w,r,1,0,0,1,b-w],[w,d,1,0,0,-1,b-w],[w,d,0,1,-1,0,r-d],[b,d,0,1,1,0,r-d]])for(let M=-.04;M<R+.04;M+=.06+.085*A()){let k=.5+.5*O0(M*2.1+E*3+B)*q0(M*.83+B*2+1),N=.015+.1*A()*A(),L=E+I*M+S*N,z=B+C*M+Q*N,F=Pg(L,z),T=A(),D=A()<.13,P=A()<.1,G=A();if(!F||T>.34+.8*k)continue;l.set(L,0,z).applyMatrix4(u);let _=e(l.x,l.z)+Qs(l.x,e(l.x,l.z),l.z,n)-.03,H=F*(.17+.32*k*(.45+.55*A())),U=o?3:D?4:5;for(let W=0;W<U;W++){let V=((W+.5)/U-.5)*Ng*.92+(A()-.5)*.35,X=S*q0(V)+I*O0(V),q=Q*q0(V)+C*O0(V);f.set(X,0,q).transformDirection(u);let Y=P&&W===1,oe=H*(Y?1.45:.62+.55*A())*(D?.62:1),ce=Y?.0045:D?.03+.014*A():.014+.013*A();g(l.x+(A()-.5)*.05*f.z,_,l.z-(A()-.5)*.05*f.x,f.x,f.z,oe,ce*(o?1.35:1),oe*(Y?.22:D?.95:.34+.5*A()),Y?y:G+.3*A()>.58?h:p,V0(.42,Hg(Fg(.02,oe))*.62))}}let v=W0(a,c,s,i,t,"wall_grass"),m=v.geometry.index;return v.userData.lod={near:m,far:new Ue(new m.array.constructor(0),1),on:"near"},v}var Hu=1,Nu=e=>e.toArray?e.toArray():e,Gg=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Zi=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},Pu=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],K0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function Ug(e,t,n){return K0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function Gu(e,t,n,o){let a=(i,u)=>Zi(Gg(Nu(e[u].p),Nu(e[i].p))),c=a(t,n);if(o===0&&e[t].parent>=0&&K0(e,t)===n){let i=a(e[t].parent,t);c=Zi([c[0]+i[0],c[1]+i[1],c[2]+i[2]])}if(o===1&&e[n].kids.length){let i=a(n,K0(e,n));c=Zi([c[0]+i[0],c[1]+i[1],c[2]+i[2]])}let s=Zi(Pu(c,Math.abs(c[1])<.95?[0,1,0]:[1,0,0]));return{t:c,u:s,w:Pu(c,s)}}var Uu=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},ec=`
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
}`;function Wu({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:a,sun:c,shadow:s,shadowFrag:i,tree:u,time:x,paint:A,trunk:l,wind:f,sceneSun:p,sceneLive:h}){let{nodes:y,L:g}=e,w=new j(0,1,0),b=c.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),d=(ae,he)=>{let ne=ae.clone().normalize(),re=new j().crossVectors(Math.abs(ne.y)<.95?w:new j(1,0,0),ne).normalize(),Ie=new j().crossVectors(ne,re),Se=new Map,Qe=He=>Math.floor(He.dot(re)/he)*4096+Math.floor(He.dot(Ie)/he);for(let He of g){let te=Qe(He.c),ye=He.c.dot(ne),ue=Se.get(te);(ue===void 0||ye>ue)&&Se.set(te,ye)}return He=>{let te=0,ye=0,ue=Math.floor(He.dot(re)/he),ke=Math.floor(He.dot(Ie)/he);for(let O=-1;O<=1;O++)for(let Ae=-1;Ae<=1;Ae++){let Be=Se.get((ue+O)*4096+ke+Ae);if(Be!==void 0){let ie=O||Ae?.5:1;te+=Be*ie,ye+=ie}}return ye?Math.max(0,te/ye-He.dot(ne)):0}},r=d(b,.35),v=d(new j(.1,1,.05),.45),m=a.map(ae=>({c:new j(...ae.c),r:new j(...ae.r)})),E=ae=>{let he=-1e9,ne=w.clone();for(let re of m){let Ie=ae.clone().sub(re.c).divide(re.r),Se=1-Ie.length();Se>he&&(he=Se,ne=Ie.divide(re.r).normalize())}return ne},B=ae=>Object.assign(ae.uniforms,{uSunG:{value:b},uTrunkSway:u.uTrunk,uTreeBase:u.uBase,uTreeHeight:u.uHeight,uGTime:x,uWindDir:{value:f.dir},uWindAdv:{get value(){return f.adv}},uRock:u.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),I=[],C=[],S=[],Q=[],R=[],M=[],k=[],N=[],L=[];g.forEach((ae,he)=>{let ne=new j().crossVectors(ae.n,ae.t).normalize(),re=ae.s*.4,Ie=ae.s*.55,Se=Math.exp(-.5*r(ae.c)),Qe=Math.exp(-.42*v(ae.c)),He=E(ae.c),te=y[ae.k].p,ye=Uu(ae.k),ue=ae.cell%4/4,ke=(ae.cell/4|0)/4,O=.01,Ae=he*4;for(let[Be,ie,ve,Re]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(ae.c.x+ne.x*Be*re+ae.t.x*ie*Ie,ae.c.y+ne.y*Be*re+ae.t.y*ie*Ie,ae.c.z+ne.z*Be*re+ae.t.z*ie*Ie),C.push(ue+O+ve*(.25-2*O),ke+O+(1-Re)*(.25-2*O)),S.push(Se,Qe),Q.push(ae.c.x,ae.c.y,ae.c.z),R.push(ae.seed),M.push(ae.n.x,ae.n.y,ae.n.z),k.push(He.x,He.y,He.z),N.push(te.x,te.y,te.z,ye);L.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)});let z=new nt;z.setAttribute("position",new ze(I,3)),z.setAttribute("uv",new ze(C,2)),z.setAttribute("aLight",new ze(S,2)),z.setAttribute("aLeaf",new ze(Q,3)),z.setAttribute("aSeed",new ze(R,1)),z.setAttribute("aLeafN",new ze(M,3)),z.setAttribute("aHull",new ze(k,3)),z.setAttribute("aClus",new ze(N,4)),z.setIndex(L),z.computeBoundingSphere();let F=new ct({map:t,alphaTest:.5,side:it});F.onBeforeCompile=ae=>{B(ae),ae.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${ec}
`+ae.vertexShader.replace("#include <project_vertex>",`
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
      #include <project_vertex>`),ae.fragmentShader=`varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
`+i+ae.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let T=new Ce(z,F);T.name="GrownLeaves",T.castShadow=!0,T.renderOrder=1;let D=(ae,he)=>{let ne=new nr({depthPacking:er});return ne.onBeforeCompile=re=>{B(re),re.vertexShader=ae(re.vertexShader)},ne.customProgramCacheKey=()=>he,ne};T.customDepthMaterial=D(ae=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${ec}
`+ae.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let P=[],G=[],_=[],H=[],U=[],W=[],V=[],X=[],q=new Float32Array(y.length);for(let ae=1;ae<y.length;ae++)q[ae]=q[y[ae].parent]+y[ae].p.distanceTo(y[y[ae].parent].p);let Y=l.uv.v0+l.uv.dv*(y[0].p.y-l.cutY),oe=l.uv.dv,ce=l.uv.u0+.5,fe=new Int32Array(y.length).fill(-1);for(let ae=e.hangFrom;ae<y.length;ae++){let he=ae;for(;he>=e.hangFrom;)he=y[he].parent;fe[ae]=he}let ee=(ae,he)=>[Math.exp(-.5*r(ae)),Math.exp(-.42*v(ae)),he],$=(ae,he,ne,re,Ie,Se,Qe)=>{let[He,te]=ee(ae,ne);for(let ye=0;ye<=re;ye++){let ue=ye/re*Math.PI*2,ke=[0,1,2].map(O=>he.u[O]*Math.cos(ue)+he.w[O]*Math.sin(ue));Qe.push(P.length/3),P.push(ae.x+ke[0]*ne,ae.y+ke[1]*ne,ae.z+ke[2]*ne),G.push(...ke),_.push(ce+Hu*ye/re,Ie),H.push(ce+Hu*ye/re,Ie),U.push(0),W.push(He,te,ne),V.push(...Se)}};for(let ae=1;ae<y.length;ae++){let he=y[ae],ne=he.parent,re=y[ne];if(he.p.distanceTo(re.p)<1e-4)continue;let Ie=Ug(y,ne,ae),Se=Math.max(Ie,he.r),Qe=Se>.15?16:Se>.08?12:Se>.03?6:4,He=[],te=[],ye=fe[ae]>=0?[y[fe[ae]].p.x,y[fe[ae]].p.y,y[fe[ae]].p.z,Uu(fe[ae])]:[0,0,0,0];$(re.p,Gu(y,ne,ae,0),Ie,Qe,Y+oe*q[ne],ye,He),$(he.p,Gu(y,ne,ae,1),he.kids.length?he.r:he.r*.12,Qe,Y+oe*q[ae],ye,te);for(let ue=0;ue<Qe;ue++)X.push(He[ue],te[ue],He[ue+1],He[ue+1],te[ue],te[ue+1])}let Z=e.junction,me=P.length/3;if(Z){let ae=new j;for(let he=0;he<Z.count;he++){ae.fromArray(Z.P,he*3);let[ne,re]=ee(ae,.25);P.push(Z.P[he*3],Z.P[he*3+1],Z.P[he*3+2]),G.push(Z.N[he*3],Z.N[he*3+1],Z.N[he*3+2]),_.push(Z.UV[he*2],Z.UV[he*2+1]),H.push(Z.UV2[he*2],Z.UV2[he*2+1]),U.push(Z.W[he]),W.push(ne,re,.25),V.push(0,0,0,0)}for(let he of Z.I)X.push(me+he)}let de=new nt;de.setAttribute("position",new ze(P,3)),de.setAttribute("normal",new ze(G,3)),de.setAttribute("uv",new ze(_,2)),de.setAttribute("aUv2",new ze(H,2)),de.setAttribute("aBlend",new ze(U,1)),de.setAttribute("aLight",new ze(W,3)),de.setAttribute("aRock",new ze(V,4)),de.setIndex(X),de.computeBoundingSphere();let le=new ct({map:n||Object.assign(new Ho(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});le.onBeforeCompile=ae=>{B(ae),Object.assign(ae.uniforms,{uSceneSun:p,uSceneLive:h,uForkY:{value:y[0].p.y}}),ae.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${ec}
`+ae.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),ae.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+i+ae.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},le.customProgramCacheKey=()=>"grown-bark-2";let ge=new Ce(de,le);ge.name="GrownBark",ge.castShadow=!0,ge.customDepthMaterial=D(ae=>`attribute vec4 aRock;
${ec}
`+ae.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let pe=new Pt(.27,.42,1,10,1,!0),[Te,_e]=[new j(...l.base),y[0].p],Le=new Ce(pe,new ct({colorWrite:!1,depthWrite:!1}));Le.position.copy(Te).lerp(_e,.5),Le.scale.set(1,Te.distanceTo(_e),1),Le.quaternion.setFromUnitVectors(w,_e.clone().sub(Te).normalize()),Le.castShadow=!0,Le.name="GrownTrunkShadow";for(let ae of[ge,T,Le])ae.userData.shadowDynamic=!0;return console.info(`tree: grown, ${y.length} nodes (${y.length-e.hangFrom} hanging), ${g.length} leaves, ${X.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[ge,T,Le]}var Wg=843534932,Og=80,qg=20,Vg=18,Kg=18;function Ou(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Wg)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),a=[0,1,2].map(p=>t.getFloat32(12+p*4,!0)),c=p=>t.getFloat32(40+p*4,!0),s=t.getUint32(32,!0),i=t.getUint32(36,!0),u={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:c(0),v0:c(1),dv:c(2)},treeBox:[[c(3),c(4),c(5)],[c(6),c(7),c(8)]],nodes:[],L:[],junction:null},{nodes:x,L:A}=u,l=Og;for(let p=0;p<n;p++,l+=qg){let h={p:new j(t.getFloat32(l,!0),t.getFloat32(l+4,!0),t.getFloat32(l+8,!0)),r:t.getFloat32(l+12,!0),parent:t.getInt32(l+16,!0),kids:[]};x.push(h),h.parent>=0&&x[h.parent].kids.push(p)}let f=p=>t.getInt8(l+p)/127;for(let p=0;p<o;p++,l+=Vg)A.push({c:new j(a[0]+t.getInt16(l,!0)/1e3,a[1]+t.getInt16(l+2,!0)/1e3,a[2]+t.getInt16(l+4,!0)/1e3),n:new j(f(6),f(7),f(8)).normalize(),t:new j(f(9),f(10),f(11)).normalize(),s:.1+t.getUint8(l+12)/255*.4,cell:t.getUint8(l+13),seed:t.getUint8(l+14)/255,k:t.getUint16(l+16,!0)});if(s){let p=u.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(i)};for(let h=0;h<s;h++,l+=Kg){for(let y=0;y<3;y++)p.P[h*3+y]=a[y]+t.getInt16(l+y*2,!0)/1e3,p.N[h*3+y]=t.getInt8(l+6+y)/127;p.W[h]=t.getUint8(l+9)/255;for(let y=0;y<2;y++)p.UV[h*2+y]=t.getInt16(l+10+y*2,!0)/2048,p.UV2[h*2+y]=t.getInt16(l+14+y*2,!0)/2048}for(let h=0;h<i;h++,l+=2)p.I[h]=t.getUint16(l,!0)}return u.origin=a,u}var Yr={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var jg=Jt.has("house"),qu={front:4.24,rear:4.28};function Vu(e,t,n,o,a,c,s){let i=x=>new t.Color(...x.map(A=>A/255)).convertSRGBToLinear(),u={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:mn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:Xo.rect,uHwOpenWall:Xo.wall,uHwOpenKind:Xo.kind};e.onBeforeCompile=x=>{Object.assign(x.uniforms,u),x.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),x.fragmentShader=x.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis)*(1.-smoothstep(22.,42.,1./gl_FragCoord.w)));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(texture2D(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),x.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+pi+Or+hu+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+x.fragmentShader.replace("#include <opaque_fragment>",`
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
      float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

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

      ${mu}


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${jg?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${qu.rear},${qu.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Jg={z:.958,top:4.55},Xg={z:.99,top:4.538};function Ku({v:e,tri:t,rod:n,grain:o,mark:a}){let c=kn[0],s=(c.x[0]+c.x[1])/2,i=9794382,u=7096885,x=5850422,A=12161886,l=(g,w,b,d,r)=>{t(g,w,b,r),t(g,b,d,r)};function f(g,w,b,d,r,v,m,E,B,I,C=!1){let S=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,N])=>{let L=k*r/2,z=N*v/2,F=g(w+L,b+z,d+M);return F.uv=C?[z+b,L+w+M,.8]:[L+w,z+b+M,.8],F}),Q=S(0),R=S(m);o(M=>M.uv),l(...R,E),l(...Q.slice().reverse(),B);for(let M=0;M<4;M++){let k=(M+1)%4;l(Q[M],Q[k],R[k],R[M],M===2?I:B)}o(null)}function p(g,w){let b=-6.91+.558*w,d=4.218,r=.683*w,v=(Q,R=0)=>{let M=.043-R;return[g(b-M,d+R,Q),g(b+M,d+R,Q),g(b+M,d+.144,Q),g(b-M,d+.144,Q)]},m=v(.01),E=v(.244),B=v(.25,.005);for(let Q of[0,1,3]){let R=(Q+1)%4;o(M=>[M.z+r,(Q?M.y:M.x)+.59*r,.8]),l(m[Q],m[R],E[R],E[Q],u),l(E[Q],E[R],B[R],B[Q],i)}let I=.33*Math.sin(w*2.64);o(Q=>{let R=Q.x-s-b,M=R/.038+I;return[r+1.6*R,.37*r+.87*(Q.y-d)-.016*M*M,.9]});let C=B[0],S=B[3];for(let Q=1;Q<=4;Q++){let R=B[0].clone().lerp(B[1],Q/4),M=B[3].clone().lerp(B[2],Q/4);l(C,R,M,S,i),C=R,S=M}o(null)}function h(){let g=(m,E,B)=>e(s+m,E,c.hinge[1]+B),b={x:s+-1.11,z:c.hinge[1]+.235,plate:a()};f(g,-1.11,1.58,.031,.094,.224,.052,x,4470061,A),b.arm=a(),n(g(-1.11,1.65,.054),g(-1.11,1.7,.235),.015,x),n(g(-1.11,1.7,.235),g(-1.11,1.636,.235),.012,A);let d=(m,E,B)=>g(-1.11+B*Math.cos(m*Math.PI/3),E,.235+B*Math.sin(m*Math.PI/3)),r=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function v(m,E){for(let B=m;B<E;B++){let[I,C]=r[B],[S,Q]=r[B+1];for(let R=0;R<6;R++)l(d(R,I,C),d(R,S,Q),d(R+1,S,Q),d(R+1,I,C),[x,A,R%2?16764800:16770722,x,7823428,A][B])}}b.hood=a(),v(3,6),b.glass=a(),v(2,3),b.cage=a();for(let m=0;m<6;m++)n(d(m,1.33,.095),d(m,1.556,.122),.007,x);b.foot=a(),v(0,2),b.end=a();for(let m=0;m<23;m++)p(g,m);return y(e,Jg),b}function y(g,{z:w,top:b}){let d=-5.355,r=0;for(;d<8.285;){let v=Math.min(.36+.13*(.5+.5*Math.sin(r*2.39)),8.285-d),m=b+.006*Math.sin(r*1.73),E=.004*Math.sin(r*3.1+.6);f(g,d+v/2,(m+b-.08)/2,w-.03+E,v+.001,m-b+.08,.03,[10324588,10982517,9732452][r%3],8219731,11574396),d+=v,r++}f(g,1.465,b-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>y((g,w,b)=>e(2.93-g,w,-7.025-b),Xg)}}function Yu(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ua={v:.508,height:.056,run:.42};function ju(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,c=new Set;for(let i=0;i<o.count;i+=3){let u=[o.getX(i),o.getX(i+1),o.getX(i+2)],x=u.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);u.forEach(A=>(x?a:c).add(A))}let s=0;for(let i of a)if(!c.has(i)){let u=t.getX(i),x=t.getY(i),A=t.getZ(i),l=x+.8167*Math.abs(A+3.5125)-8.057,f=Math.min(1,Math.max(0,u<0?-4.98-u:u-7.91)/.4);n.setXY(i,A*Ua.run,Ua.v+Ua.height*Math.min(1,Math.max(0,f>.9?.5+l*3.2:f*.5))),s++}return{count:s,shared:a.size-s}}function Ju(e){let{position:t,uv:n}=e.attributes,o=e.index,a=f=>{let p=t.getX(f),h=t.getY(f),y=t.getZ(f);return(p<Pn.x[0]||p>Pn.x[1])&&h>Pn.y[0]&&h<Pn.y[1]&&y>Pn.z[0]&&y<Pn.z[1]},c=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,s=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,i=new Set,u=new Set,x=0,A=0;for(let f=0;f<o.count;f+=3){let p=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(p.every(c)){for(let y=1;y<3;y++)o.setX(f+y,p[0]);x++}if(p.every(s)){for(let y=1;y<3;y++)o.setX(f+y,p[0]);A++}let h=p.every(a)?i:u;p.forEach(y=>h.add(y))}let l=0;for(let f of i)if(!u.has(f)){let p=t.getX(f),h=t.getY(f),y=t.getZ(f);n.setXY(f,(p+y)*Ua.run,Ua.v+Ua.height*(h-Pn.y[0])/(Pn.y[1]-Pn.y[0])),l++}return{count:l,shared:i.size-l,planks:x,ribbons:A}}function Xu(e,t,n,o,a,c=[]){let s=(v,m,E)=>new e.Vector3(v,m,E),i=[],u=[],x=[],A=[],l=null,f;function p(v,m,E,B){let I=new e.Color(B);for(let C of[v,m,E]){C.formNormal&&A.push([i.length/3,C.formNormal]),i.push(C.x,C.y,C.z);let S=C.formTint||I;u.push(S.r,S.g,S.b),l?x.push(...l(C)):x.push(0,0,0)}}function h(v,m,E,B){let I=m.clone().sub(v).normalize(),C=I.clone().cross(Math.abs(I.z)<.9?s(0,0,1):s(0,1,0)).normalize(),S=I.clone().cross(C),Q=R=>C.clone().multiplyScalar(E*Math.cos(R*Math.PI/3)).addScaledVector(S,E*Math.sin(R*Math.PI/3));for(let R=0;R<6;R++){let M=Q(R),k=Q(R+1),N=v.clone().add(M),L=m.clone().add(M),z=v.clone().add(k),F=m.clone().add(k);p(N,z,L,B),p(z,F,L,B),p(m,L,F,B)}}function y(v,m){let E=new e.BufferGeometry;E.setAttribute("position",new e.Float32BufferAttribute(i,3)),E.setAttribute("color",new e.Float32BufferAttribute(u,3)),E.computeVertexNormals(),E.computeBoundingBox(),E.computeBoundingSphere();for(let[C,S]of A)E.attributes.normal.setXYZ(C,S.x,S.y,S.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(v===a&&(E.setAttribute("mill",new e.Float32BufferAttribute(x,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=C=>{C.uniforms.uTimber=vo(),C.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),C.fragmentShader=No+`varying vec3 vMill;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${f?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),n(B),v===a&&f&&Oi(B,f,!0),v!==a){let C=B.onBeforeCompile,S=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(Q,R)=>{C(Q,R),Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>S()+"-lever-catch"}let I=new e.Mesh(E,B);return I.name=m,I.userData.doorHardware=v!==a,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,v.add(I),i.length=u.length=x.length=0,I}for(let[v,m]of[o,t].entries()){if(!m)continue;let E=kn[v],B=E.x[1]-E.x[0],I=E.y[1]-E.y[0],C=(S,Q,R)=>s(E.x[0]+B*S,E.y[1]-I*Q,R);for(let S of[!1,!0]){let F=function(P,G){let _;P.forEach(([H,U,W,V,X],q)=>{let Y=P[Math.max(0,q-1)],oe=P[Math.min(P.length-1,q+1)],ce=Math.atan2(Y[0]-oe[0],oe[2]-Y[2]),fe=s(oe[0]-Y[0],oe[1]-Y[1],Q*(oe[2]-Y[2])),ee=(oe[3]-Y[3])/Math.max(1e-4,fe.length());fe.normalize();let $=[],Z=S?12947025:12883546;function me(de){let le=Math.max(0,Math.cos(de-1.07));return new e.Color(Z).multiplyScalar(X*(.6+.31*Math.sin(de)+.66*le**16+.26*Math.cos(3*de+.5)**8))}for(let de=0;de<G;de++){let le=de*2*Math.PI/G,ge=V*Math.cos(le),pe=V*Math.sin(le),Te=s(L.x+H+ge*Math.cos(ce),L.y+U+pe,R+Q*(W+ge*Math.sin(ce)));if(q>=9){let _e=s(Math.cos(le)*Math.cos(ce),Math.sin(le),Q*Math.cos(le)*Math.sin(ce));Te.formNormal=_e.addScaledVector(fe,-_e.dot(fe)-ee).normalize(),Te.formTint=me(le)}$.push(Te)}if(_)for(let de=0;de<G;de++){let le=(de+1)%G,ge=q>9?Z:me((de+.5)*2*Math.PI/G);V>0&&p(_[de],$[de],$[le],ge),p(_[de],$[le],_[le],ge)}_=$})},Q=S?-E.side:E.side,R=S?E.inner:E.hinge[1],M=(P,G,_)=>C(P,G,R+Q*_),k=S?9856308:10975296,N=S?4599331:6899249,L=M(.823,.454,0),z=(P,G,_)=>{let[H,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return s(L.x+H*(.023-G),L.y+U*(.074-G)-.009,R+Q*_)};for(let P=0;P<8;P++){let G=z(P,0,.001),_=z(P+1,0,.001),H=z(P,.003,.005),U=z(P+1,.003,.005);p(G,_,H,k),p(H,_,U,P<3?N:k),p(H,U,M(.823,.454,.005),N)}F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/I,.454+.069/I])h(M(.823,P,0),M(.823,P,.008),.005,k),h(M(.82,P-6e-4,.0082),M(.826,P+6e-4,.0082),72e-5,N);let T=.454+.044/I;h(M(.823,T,.005),M(.823,T,.006),.0058,2431252),p(M(.823,T,.006),M(.818,T+.007,.006),M(.828,T+.007,.006),2431252);let D=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let P=0;P<4;P++)h(D[P],D[(P+1)%4],.008,P<2?N:k)}for(let S of[.17,.83]){let Q=(M,k,N)=>C(M,S+k/I,E.hinge[1]+E.side*N),R=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<R.length;M++){let k=R[M],N=R[(M+1)%R.length];p(Q(.063,0,.017),Q(...k,.014),Q(...N,.014),M<4?6047028:5455405),p(Q(...k,0),Q(...N,0),Q(...N,.014),3155234),p(Q(...k,0),Q(...N,.014),Q(...k,.014),M<4?9729101:3155234)}for(let M of[.061,.137,.25]){h(Q(M,0,.014),Q(M,0,.019),.011,5322530),h(Q(M,0,.019),Q(M,0,.023),.009,11700563),h(Q(M,0,.023),Q(M,0,.024),.0068,14858102);let k=.0028*Math.sin(38*M);h(Q(M-.004,-k,.0241),Q(M+.004,k,.0241),96e-5,5255716)}h(Q(.018,-.059,.016),Q(.018,.059,.016),.015,4469796)}y(m,E.id+"_lever")}let g=v=>{let m=v.geometry.boundingBox;return m.max.x-m.min.x<m.max.z-m.min.z?"gable":m.min.z>-3.52?"front":"rear"},w=0;function b(v,m,E,{door:B,pair:I,wall:C,underEave:S,sunk:Q=0}){let R=m/2,M=E/2,k=B?.092:.066,N=[4601385,11045210,7760717,11835493,5589042];function L(D,P,G,_,H,U,W,V=N){let X=H/2,q=Math.min(.011,X*.42),Y=[[-X,U],[-X,W-q],[-X+q,W],[X-q,W],[X,W-q],[X,U]],oe=++w*.381;function ce($){return Y.map(([Z,me])=>{let de=D?v(P+Z,G+$,me):v(P+$,G+Z,me);return de.boardUV=[$+oe,Z+me*.46+oe*.37,1],de})}let fe=ce((D?-1:1)*_/2),ee=ce((D?1:-1)*_/2);l=$=>$.boardUV;for(let $=0;$<5;$++)p(fe[$],fe[$+1],ee[$],V[$]),p(ee[$],fe[$+1],ee[$+1],V[$]),$>0&&$<5&&(p(fe[0],fe[$],fe[$+1],6047541),p(ee[0],ee[$],ee[$+1],7559744));l=null}let z=[3615524,7821113,5325358,8874305,4272676],F=R+(B?.006:-.025),T=2*(F+k);for(let D of[-1,1]){let P=D*(F+k/2);L(!0,P,0,E,k,-.028,.053-Q),L(!0,D*(F+.008),0,E,.016,.049,.067,z);for(let G of[M-.072,.082-M])h(v(P,G,.05),v(P,G,.058),.007,5193004)}if(S)C==="front"?(L(!1,0,M+.028,T,.056,-.026,.065),w+=2,L(!1,0,M+.064,T+.056,.022,.008,.094,z)):(w+=3,L(!1,0,M+.069,T+.104,.022,.008,.118,z));else{if(L(!1,0,M+.031,T,.062,-.026,.064),L(!1,0,M+.069,T+.044,.018,-.019,.077,z),L(!1,0,M+.095,T+.106,.034,-.025,B?.16:.108),I&&L(!0,0,0,E,.082,-.012,.063),B||I)return;L(!1,0,M+.117,T+.119,.013,.008,.116,z)}for(let D of[-M*.685,M*.67]){let P=F-.011;h(v(P,D-.042,.071),v(P,D+.042,.071),.012,5784622),h(v(P,D+.028,.071),v(P,D+.043,.071),.013,12095838)}if(C==="front"){L(!1,0,-M-.026,T,.055,-.026,.053);return}L(!1,0,-M-.063,T-.071,.072,-.032,.054,z),L(!1,0,-M-.015,T+.102,.049,-.036,.157),L(!1,0,-M-.047,T+.067,.017,.021,.135,z);for(let D of[-1,1]){let P=D*(R-.053),G=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],_=W=>G.map(([V,X])=>v(P+W*.025,V-M,X)),H=_(-1),U=_(1);for(let W=1;W<H.length;W++)p(H[W-1],U[W-1],H[W],5323305),p(U[W],U[W-1],H[W],6769974),W>1&&(p(H[0],H[W-1],H[W],5654063),p(U[0],U[W-1],U[W],8480330))}}let d=Ku({v:s,tri:p,rod:h,grain:v=>{l=v},mark:()=>i.length/3}),r={};for(let v of[...c].sort((m,E)=>g(m).localeCompare(g(E)))){let N=function(z,F,T,D,P){let G=T*.5,_=[[-D,-.003],[-D,P-.005],[-D*.65,P],[D*.65,P],[D,P-.005],[D,-.003]],H=_.map(([V,X])=>z?k(F+V,-G,X):k(-G,F+V,X)),U=_.map(([V,X])=>z?k(F+V,G,X):k(G,F+V,X)),W=z?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)p(H[V],H[V+1],U[V],W[V]),p(U[V],H[V+1],U[V+1],W[V])},m=g(v),E=r[m]??={start:i.length/3,count:0};if(!E.count&&(m==="front"&&o||m==="rear"&&t)){m==="front"?f=d.porch():d.rear();let z=kn[m==="front"?0:1];b((F,T,D)=>s((z.x[0]+z.x[1])/2+z.side*F,(z.y[0]+z.y[1])/2+T,z.hinge[1]+z.side*D),z.x[1]-z.x[0],z.y[1]-z.y[0],{door:!0,sunk:m==="rear"?.035:0})}let B=v.geometry.boundingBox,I=B.getCenter(s()),C=B.getSize(s()),S=C.z>C.x,Q=S?s(Math.sign(I.x-1.47),0,0):s(0,0,Math.sign(I.z+3.52)),R=s(0,1,0).cross(Q),M=Math.max(C.x,C.z),k=(z,F,T)=>I.clone().addScaledVector(R,z).addScaledVector(Q,T).setY(I.y+F);h(k(-.038,.005,.036),k(.022,.005,.036),.009,6705206),h(k(.018,.005,.036),k(.03,.028,.04),.01,11962696),N(!0,0,.94*C.y,.016*M,.026),N(!1,0,.91*M,.009*C.y,.02);for(let z of[-1,1])N(!0,z*.452*M,.94*C.y,.012*M,.022),N(!1,z*.462*C.y,.92*M,.008*C.y,.023);m==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&b((z,F,T)=>k(z-M*.5,F,T),2*M,C.y,{pair:!0}):b(k,M,C.y,{wall:m,underEave:!S&&I.y>2.4}),E.count=i.length/3-E.start}i.length&&(y(a,"window_beads").userData.sashRanges=r)}var{sin:ks,cos:Y0,PI:$g,hypot:ed,abs:$u,min:Zg,max:td,floor:tc}=Math,Wa=2*$g,Oa=[10,-1],oc={near:320,far:520,last:46},e3=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Zu=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],t3=[28,14,7],o3=(e,t,n)=>{let o=Zg(1,td(0,(n-e)/(t-e)));return o*o*(3-2*o)};function n3(e,t){if(e3.some(([a,c,s])=>ed(e-a,t-c)<s))return 0;let n=e-ht.centre[0],o=t-ht.centre[1];return $u(n*ht.axis[0]+o*ht.axis[1])<3.4&&$u(o*ht.axis[0]-n*ht.axis[1])<.95?0:o3(-.42,.55,.62*ks(.41*e+.57*t+1.1)+.38*ks(1.13*t-.74*e+2.3))}function od(e,t,n=()=>!1,o=!1,a=()=>!1){let c=4580,s=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296,i=[],u=[],x=[],A=[],l=[],f=new Map,p=new lt,h=(E,B)=>tc(E)*512+tc(B),y=(E,B,I)=>{for(let C=-1;C<=1;C++)for(let S=-1;S<=1;S++)for(let[Q,R,M]of f.get(h(E+C,B+S))||[])if(ed(E-Q,B-R)<.86*(I+M))return!0;return!1},g=0,w=0,b=0;function d(E,B,I){let C=e(E,B);if(C==null||C<t-.055-.3*I||C>t+.075||n(E,B,I)||y(E,B,I))return!1;let S=h(E,B);f.has(S)||f.set(S,[]),f.get(S).push([E,B,I]);let Q=I>.14,R=t3[Q?0:I>.045?1:2]-(o&&I>.045?Q?6:2:0),M=Q?o?6:9:I>.045?3:2,k=s()*Wa,N=.6+.34*s(),L=I*(Q?.36+.3*s():.34+.3*s()),z=[s()*Wa,s()*Wa,s()*Wa],F=[.04+.08*s(),.03+.05*s(),.05*s()],T=(s()-.5)*.7,D=[(s()-.5)*.34,(s()-.5)*.34],P=Y0(k),G=ks(k),_=i.length/3,H=p.set(Zu[tc(s()*Zu.length)]).multiplyScalar(.82+.3*s()).toArray(),U=(g+b)*.618034%1;return a(E,B,I)?(b++,!0):(Hi(Fi({lobes:z,deep:F,lean:T,off:D,big:Q}),R,M,_,(W,V,X)=>{let q=I*W,Y=I*N*X;i.push(E+P*q-G*Y,C+L*V,B+G*q+P*Y),u.push(...H),x.push(I),A.push(U,V)},l,Q?1:.9),g++,I>.14&&w++,!0)}let r=null;for(let E=0;E<Wa;){let B=Y0(E),I=ks(E),C=r===null?12:td(12,r-3),S=C;for(;S<60;){let F=e(Oa[0]+B*S,Oa[1]+I*S);if(F==null||F<t)break;C=S,S+=.4}if(S>=60){E+=.02,r=null;continue}for(let F=0;F<7;F++){let T=(C+S)/2,D=e(Oa[0]+B*T,Oa[1]+I*T);D!=null&&D>=t?C=T:S=T}r=C;let Q=Oa[0]+B*C,R=Oa[1]+I*C,M=n3(Q,R),k=.3+.34*s();if(E+=k/C,s()>.72*M)continue;let N=(F,T)=>[Q-I*F+B*T,R+B*F+I*T],L=s();if(M>.3&&L<.12){let F=.15+.19*s()**1.5,T=N(0,.1+.55*s());if(d(...T,F))for(let D=0;D<3;D++){let P=s()*Wa,G=.03+.07*s()**2;d(T[0]+Y0(P)*(F+G)*1.02,T[1]+ks(P)*(F+G)*1.02,G)}}let z=tc((o?.5:1)*(1+3.4*M));for(let F=0;F<z;F++)d(...N((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let v=new nt;for(let[E,B,I]of[["position",i,3],["color",u,3],["girth",x,1],["worn",A,2]])v.setAttribute(E,new ze(B,I));v.setIndex(l),v.computeVertexNormals();let m=new Ce(v,new ct({vertexColors:!0}));return m.name="shore_stones",m.userData.stones=g,m.userData.boulders=w,r3(m.material,t),m}function r3(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${oc.near}., ${oc.far}., away * max(1. / girth, ${(oc.far/oc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+za+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function nd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,c=[],s=new Int32Array(o.count);for(let d=0;d<o.count;d++){let r=[o.getX(d),o.getY(d),o.getZ(d)],v=r.map(m=>Math.round(m*1e4)).join();a.has(v)||(a.set(v,c.length),c.push(r)),s[d]=a.get(v)}let i=c.length,u=(d,r)=>d<r?d*i+r:r*i+d,x=new Map;for(let d=0;d<n.count;d+=3)for(let r=0;r<3;r++){let v=s[n.getX(d+r)],m=s[n.getX(d+(r+1)%3)];v!==m&&x.set(u(v,m),(x.get(u(v,m))||0)+1)}let A=[...x].filter(([,d])=>d===1).map(([d])=>[Math.floor(d/i),d%i]),l=[...new Set(A.flat())],f=new Map;for(let[d,r]of A){let v=c[d],m=c[r].map((I,C)=>I-v[C]),E=Math.hypot(...m);if(E<2*.004)continue;let B=[];for(let I of l){let C=[c[I][0]-v[0],c[I][1]-v[1],c[I][2]-v[2]],S=(C[0]*m[0]+C[1]*m[1]+C[2]*m[2])/E/E;S*E<.004||(1-S)*E<.004||Math.hypot(C[0]-S*m[0],C[1]-S*m[1],C[2]-S*m[2])<.001&&B.push(I)}B.length&&f.set(u(d,r),B)}if(!f.size)return 0;let p=[],h=[...s],y=[],g=d=>c[h[d]],w=d=>{for(let r=0;r<3;r++){let v=d[r],m=d[(r+1)%3],E=d[(r+2)%3],B=g(v),I=g(m),C=f.get(u(h[v],h[m]))||f.get(d.cut?.[r]);if(!C)continue;let S=I.map((D,P)=>D-B[P]),Q=S[0]**2+S[1]**2+S[2]**2,R=D=>((c[D][0]-B[0])*S[0]+(c[D][1]-B[1])*S[1]+(c[D][2]-B[2])*S[2])/Q,M=C.map(D=>[R(D),D]).filter(([D])=>D>1e-4&&D<1-1e-4).sort((D,P)=>D[0]-P[0]);if(!M.length)continue;let[k,N]=M[M.length>>1],L=o.count+p.length,z=d.cut?.[r]??u(h[v],h[m]);p.push([v,m,k]),h.push(N);let F=[v,L,E],T=[L,m,E];F.cut=[z,void 0,d.cut?.[(r+2)%3]],T.cut=[z,d.cut?.[(r+1)%3],void 0],w(F),w(T);return}y.push(d[0],d[1],d[2])};for(let d=0;d<n.count;d+=3)w([n.getX(d),n.getX(d+1),n.getX(d+2)]);let b=o.count+p.length;for(let[d,r]of Object.entries(e.attributes)){let v=r.itemSize,m=new t(new r.array.constructor(b*v),v,r.normalized);for(let E=0;E<o.count;E++)for(let B=0;B<v;B++)m.setComponent(E,B,r.getComponent(E,B));p.forEach(([E,B,I],C)=>{let S=o.count+C;for(let Q=0;Q<v;Q++)m.setComponent(S,Q,d==="position"?c[h[S]][Q]:m.getComponent(E,Q)*(1-I)+m.getComponent(B,Q)*I)}),e.setAttribute(d,m)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(y),1)),p.length}function rd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(A,l)=>l),c=A=>{for(;a[A]!==A;)A=a[A]=a[a[A]];return A};for(let A=0;A<n.count;A++){let l=[n.getX(A),n.getY(A),n.getZ(A)].map(f=>Math.round(f*1e3)).join();o.has(l)?a[c(A)]=c(o.get(l)):o.set(l,A)}for(let A=0;A<t.count;A+=3){let l=c(t.getX(A));a[c(t.getX(A+1))]=l,a[c(t.getX(A+2))]=l}let s=new Map;for(let A=0;A<t.count;A+=3){let l=c(t.getX(A)),f=s.get(l)||s.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);f.n++;for(let p=0;p<3;p++){let h=t.getX(A+p);[n.getX(h),n.getY(h),n.getZ(h)].forEach((y,g)=>{f.lo[g]=Math.min(f.lo[g],y),f.hi[g]=Math.max(f.hi[g],y)})}}let i=A=>{let l=s.get(A),[f,p,h]=l.hi.map((y,g)=>y-l.lo[g]);return l.n<=24&&f<.4&&h<.4&&f>.1&&h>.1&&p>4},u=[];for(let A=0;A<t.count;A+=3)i(c(t.getX(A)))||u.push(t.getX(A),t.getX(A+1),t.getX(A+2));let x=(t.count-u.length)/3;return x&&e.setIndex(new t.constructor(new t.array.constructor(u),1)),x}var ad={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var j0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var nc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var mr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var Ee={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function J0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),sd(e)}function sd(e){return(e.parent?e.parent.matrixWorld.clone().invert():new rt).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new vt().setFromObject(e)}async function id(e,t){let n=e.geometry,{position:o,normal:a,tangent:c}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return J0(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,i=new or().getNormalMatrix(s),u=new j,x=new vt;for(let A=0;A<o.count;A++)A%8192||await t(),u.fromBufferAttribute(o,A).applyMatrix4(s),o.setXYZ(A,u.x,u.y,u.z),x.expandByPoint(u.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[a,c])if(A){for(let l=0;l<A.count;l++)l%8192||await t(),u.fromBufferAttribute(A,l),A===a?u.applyNormalMatrix(i):u.transformDirection(s),A.setXYZ(l,u.x,u.y,u.z);A.needsUpdate=!0}return n.boundingBox=x,n.boundingSphere=x.getBoundingSphere(new so),sd(e)}var rc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,cd=[],ld=e=>{cd.push(e)},$t=e=>{for(let t of cd)t(e);rc&&window.parent.postMessage({isola:"v1",...e},location.origin)},f3={opening:!1};function fd(e,t,n){return new Promise(o=>{let a=null,c=!1,s=()=>{clearTimeout(i),removeEventListener("message",u),o(a)},i=setTimeout(()=>{c||s()},2500);function u(x){x.origin!==location.origin||!x.data||(x.data.isola==="ack"?(c=!0,f3.opening=!!x.data.opening):x.data.isola==="go"&&(x.data.world instanceof Blob&&(a=x.data.world),s()))}addEventListener("message",u),$t({type:"hello",glb:e,build:t,bytes:n})})}function Ad(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new j),c=new Uint8Array(32),s=new j,i=new Ue(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let y=Math.round(31*o.getX(h));if(y<0||y>31)return null;o.getY(h)<.99&&(a[y].add(s.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),c[y]++)}if(c.some(h=>h!==8))return null;let u=new j(.006,0,.06),x=new Float32Array(32),A=new j,l=0,f=0,p=0;for(let h=0;h<a.length;h++){let y=Math.max(0,(h-2)/29),g=4*y*(1-y);a[h].multiplyScalar(1/c[h]).addScaledVector(u,Ct.smoothstep(y,.9,1)),h&&(s.subVectors(a[h],a[h-1]),x[h]=x[h-1]+s.length(),s.normalize(),A.addScaledVector(s,y-f),l+=s.y*(g-p)),f=y,p=g}if(Math.abs(l)<.01)return null;for(let h=0;h<o.count;h++){let y=Math.round(31*o.getX(h));i.setXYZ(h,Math.max(0,(y-2)/29),x[y],o.getY(h))}return t.setAttribute("cord",i),{eye:a[2],sag:A.divideScalar(l),tie:u}}var ud=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,dd=`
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
`;var{sin:qa,cos:ac,PI:Ts,abs:Uo,min:Zt,max:_t,hypot:Ds,floor:$0,sign:A3}=Math,yt=(e,t,n)=>new j(e,t,n),hd={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},u3=1,d3=2,md=3,h3=4,pd=5,m3=6,gd=7,vd=8,xd=9,yd=10,p3=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],g3={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Va=e=>e<=0?0:e>=12?13:e+.5,v3=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],wd=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),_s=(e,t)=>{if(e<0){let o=_s(0,t),a=_s(1,t);return o.map((c,s)=>2*c-a[s])}if(e>12){let o=_s(12,t),a=_s(11,t);return o.map((c,s)=>2*c-a[s])}if(e===0||e===12){let o=g3[e?1:-1][t];return[o[0],.0175,o[1]]}let n=p3[Uo(e-6)][t];return[v3[e],n[0],n[1]]},x3=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>_s(o-1,t))),Zo=(e,t)=>{let n=Zt(12.99999,_t(0,t*13)),o=Zt(11,_t(0,n<1.5?0:$0(n-.5))),a=Va(o),c=Va(o+1),s=c-a,i=(n-a)/s,u=x3[e],x=(A,l)=>{let f=A?Va(A)-Va(A-1):1.5,p=A<12?Va(A+1)-Va(A):1.5,h=(u[A+1][l]-u[A][l])/f,y=(u[A+2][l]-u[A+1][l])/p;return(h*p+y*f)/(f+p)};return[0,1,2].map(A=>{let l=u[o+1][A],f=u[o+2][A],p=x(o,A)*s,h=x(o+1,A)*s,y=i*i,g=y*i;return(2*g-3*y+1)*l+(g-2*y+i)*p+(3*y-2*g)*f+(g-y)*h})},y3=(e,t)=>e<0?Zo(0,t).map((n,o)=>2*n-Zo(1,t)[o]):e>6?Zo(6,t).map((n,o)=>2*n-Zo(5,t)[o]):Zo(e,t),Gn=(e,t)=>{let n=Zt(5,$0(t)),o=t-n,a=[-1,0,1,2].map(c=>y3(n+c,e));return[0,1,2].map(c=>wd(a[0][c],a[1][c],a[2][c],a[3][c],o))},Ls=(e,t)=>{let o=Gn(_t(0,e-.004),t),a=Gn(Zt(1,e+.004),t),c=Gn(e,_t(0,t-.05)),s=Gn(e,Zt(6,t+.05)),i=yt(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return yt(s[0]-c[0],s[2]-c[2],s[1]-c[1]).cross(i).normalize().multiplyScalar(-1)},X0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;Zo(4,a)[0]<e?t=a:n=a}return(t+n)/2},jr=.027,sc=(e,t,n=jr)=>{let o=Gn(e,t),a=Ls(e,t);return yt(o[0]-a.x*n,o[2]-a.y*n,_t(.004,o[1]-a.z*n))},zs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;Zo(6,a)[0]<e?t=a:n=a}return Zo(6,(t+n)/2)},Eo={x:.48,w:.05,y:.058,t:.0175};function Ed(e=!1){let{put:t,index:n,mesh:o}=ma(yt(1,1,1),e,900),[a,c]=hd.c,[s,i]=hd.axis,u=(b,d)=>d?yt(b.x*s-b.z*i,b.y,b.x*i+b.z*s):yt(a+b.x*s-b.z*i,.02+b.y,c+b.x*i+b.z*s),x=(b,d,r,v,m)=>m?n.push(b,r,d,b,v,r):n.push(b,d,r,b,r,v),A=(b,d)=>b*20+d,l=(b,d,r=0)=>{let v=_t(0,Zt(1,(zs(_t(-1.2,Zt(1.2,b)))[2]-d)/.2)),m=d<Eo.y-.01?.3*_t(0,1-_t(0,Uo(Uo(b)-Eo.x)-Eo.w)/.07):0,E=.26*_t(0,Zt(1,(Uo(b)-.8)/.25));return _t(.25,1-.38*v-m-E*(.4+.6*v))},f=e?26:46,p=.0062;for(let b of[1,-1])for(let d=0;d<6;d++)for(let r of[0,1]){let v=e?[0,.5,1]:[0,.33,.67,1],m=[],E=r?[...v.map(B=>[B,-jr-p*.8*(1-B),0]),[1,-jr-p*.8,1]]:[[0,-.001,1],[0,p-.0014,1],...v.map(B=>[B+(B?0:.02),p*(1-B),0])];for(let[B,I,C]of E){let S=[];for(let Q=0;Q<=f;Q++){let R=Q/f,M=R,k=Zt(6,d+B),N=Gn(M,k),L=Ls(M,k),z=Zt(1,Zt(M,1-M)*14),F=r?I:I*z,T=yt(N[0]+L.x*F,N[2]+L.y*F,_t(r?.003:0,N[1]+L.z*F)),D=yt(0,1,0).addScaledVector(L,-L.y).normalize(),P=r?C?D.clone():L.clone().multiplyScalar(-1):C?D.clone().multiplyScalar(-1).addScaledVector(L,.35):L.clone();P.normalize(),T.z*=b,P.z*=b;let G=N[0],_=(B-.5)*2,H=Ds(...Zo(d+1,M).map((U,W)=>U-Zo(d,M)[W]))/2;S.push(t(u(T),u(P,1),[G,_*H,C?1:0,A(r?d3:u3,d+(b<0?6:0))],[H,1,1.2,r?l(G,N[2])*(C?.62:1):C?.5:1]))}m.push(S)}for(let B=0;B+1<m.length;B++){if(!r&&B===1)continue;let I=r&&B===m.length-2?b>0:b>0!=!!r;for(let C=0;C<f;C++)x(m[B][C],m[B+1][C],m[B+1][C+1],m[B][C+1],I)}}function h(b,d,r,v,m,{r:E=.004,caps:B=[1,1],shade:I=()=>1,h:C=null}={}){let S=e?1:2,Q=4*(S+1),R=[],M=[];for(let T=0;T<=d;T++)M.push(r(T/d));let k=0,N=M.map(([T,D],P)=>{let G=M[_t(0,P-1)][0],_=M[Zt(d,P+1)][0],H=_.clone().sub(G).normalize(),U=D.clone().addScaledVector(H,-D.dot(H)).normalize();return[T,H,U,H.clone().cross(U)]}),L=M.reduce((T,D,P)=>T+(P?D[0].distanceTo(M[P-1][0]):0),0),z=(T,D)=>{let[P,G,_,H]=N[T],[U,W]=C?C(T/d):[v,m],V=[],X=Zt(E,U*.8,W*.8),q=D?X*.45:0;for(let Y=0;Y<4;Y++)for(let oe=0;oe<=S;oe++){let ce=(Y+oe/S)*Ts/2,fe=[1,-1,-1,1][Y],ee=[1,1,-1,-1][Y],$=ac(ce),Z=qa(ce),me=fe*(U-X-q)+$*X,de=ee*(W-X-q)+Z*X,le=P.clone().addScaledVector(_,me).addScaledVector(H,de),ge=_.clone().multiplyScalar($).addScaledVector(H,Z).addScaledVector(G,D*.8).normalize();V.push(t(u(le),u(ge,1),[k-L/2,me,de,b],[U,W,L/2,I(le,ge)]))}return V},F=Zt(.0035,L/d*.3);for(let T=0;T<=d;T++)if(T&&(k+=M[T][0].distanceTo(M[T-1][0])),T===0&&B[0])R.push(z(0,-1)),N[0][0]=N[0][0].clone().addScaledVector(N[0][1],F),R.push(z(0,0));else if(T===d&&B[1]){let D=N[d][0].clone();N[d][0]=D.clone().addScaledVector(N[d][1],-F),R.push(z(d,0)),N[d][0]=D,R.push(z(d,1))}else R.push(z(T,0));for(let T=0;T+1<R.length;T++)for(let D=0;D<Q;D++)x(R[T][D],R[T][(D+1)%Q],R[T+1][(D+1)%Q],R[T+1][D]);for(let T of[0,1])if(B[T]){let D=R[T?R.length-1:0],[P,G]=N[T?d:0],_=G.clone().multiplyScalar(T?1:-1),H=t(u(P),u(_,1),[(T?1:-1)*L/2,0,0,b],[v,m,L/2,I(P,_)]);for(let U=0;U<Q;U++)T?n.push(H,D[U],D[(U+1)%Q]):n.push(H,D[(U+1)%Q],D[U])}}let y=yt(0,0,1),g=yt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],d=b.length-1,r=E=>{let B=Zt(d-1e-6,E*d),I=$0(B),C=B-I,S=R=>b[_t(0,Zt(d,R))];return[0,1].map(R=>wd(S(I-1)[R],S(I)[R],S(I+1)[R],S(I+2)[R],C))},v=E=>.026+.012*_t(0,Zt(1,(Uo(E)-.8)/.3)),m=E=>{let B=r(_t(0,E-.01)),I=r(Zt(1,E+.01)),C=Ds(I[0]-B[0],I[1]-B[1]);return[-(I[1]-B[1])/C,(I[0]-B[0])/C]};h(A(gd,0),e?40:70,E=>{let B=r(E),I=m(E),C=v(B[0]);return[yt(B[0]+I[0]*C,B[1]+I[1]*C,0),y]},.0175,.03,{r:.006,h:E=>[.0175+.002*_t(0,Uo(E-.5)*2-.93)/.07,v(r(E)[0])]});for(let E of[1,-1])h(A(gd,E>0?1:2),9,B=>{let I=E>0?1:0,C=B*5.9+.05,S=Gn(I,C);return[yt(S[0]-E*(.04-.006*B),S[2]+.012*(1-B),0),y]},.023,.016,{r:.004,shade:B=>l(B.x,B.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,d)=>{let r=X0(b);h(A(md,d),e?18:30,v=>{let m=v*2-1,E=Uo(m)*5.88,B=sc(r,E,jr+.0085);if(E<.9){let I=sc(r,.9,jr+.0085);B.y=_t(B.y,I.y)}return B.z*=A3(m)||1,Uo(m)<.02&&(B.z=0),[B,yt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:v=>l(v.x,v.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,d],r)=>{let v=m=>-.0585+.078*m*m+.002*qa(r*2.1);h(A(h3,r),e?6:12,m=>{let E=(m*2-1)*d;return[yt(E+.008*qa(r*3),v(E),b*(1-.1*(E/d)**2)),y]},.048,.0065,{r:.0035,shade:(m,E)=>l(m.x,m.y+.03)*(E.y<-.3?.5:1)*(1-.22*_t(0,(Uo(m.z)-.2)/.06))})});for(let b of[1,-1])h(A(md,b>0?10:11),e?10:18,d=>{let r=(d*2-1)*.74,v=X0(r),m=3,E=6;for(let I=0;I<18;I++){let C=(m+E)/2;Gn(v,C)[2]<.029?m=C:E=C}let B=sc(v,m,jr+.021);return B.y=.029,B.z*=b,[B,g]},.0125,.0065,{r:.003,shade:d=>l(d.x,d.y)});for(let b of[1,-1]){let d=X0(b*Eo.x),r=4,v=6;for(let E=0;E<18;E++){let B=(r+v)/2;Gn(d,B)[2]<Eo.y?r=B:v=B}let m=sc(d,r,jr+.004).z;h(A(vd,b>0?1:0),12,E=>[yt(b*Eo.x,Eo.y+.003*ac((E-.5)*Ts),(E*2-1)*m),yt(1,0,0)],Eo.w,Eo.t,{r:.006,shade:(E,B)=>(B.y<-.3?.42:1)*(1-.34*_t(0,(Uo(E.z)-.28)/.13))});for(let E of[1,-1]){let B=zs(b*Eo.x);h(A(vd,2+(b>0?2:0)+(E>0?1:0)),6,I=>{let C=I*Ts/2,S=B[2]-Eo.y-.012;return[yt(b*Eo.x,Eo.y+Eo.t+.004+S*(1-ac(C))*.92,E*(m-.004-.07*(1-qa(C))+.01*I)),yt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*qa(I*Ts)],shade:()=>.86})}}for(let b of[1,-1]){let d=(r,v,m)=>{let E=r,B=Zo(6,E),I=Ls(E,5.9),C=Ds(I.x,I.z)||1,S=yt(I.x/C,0,I.z/C);return yt(B[0]+S.x*v,B[2]+m,_t(.012,B[1]+S.z*v)*b)};h(A(pd,b>0?0:1),e?30:54,r=>{let v=Ls(r,5.9),m=Ds(v.x,v.z)||1;return[d(r,-.0145,.0275),yt(v.x/m,.12,b*v.z/m)]},.0295,.0265,{r:.007,shade:(r,v)=>{let m=v.z*b<-.3;return v.y<-.4?.5:m?.74:1}}),h(A(m3,b>0?0:1),e?30:54,r=>{let v=Ls(r,5.8),m=Ds(v.x,v.z)||1;return[d(r,.0065,-.0165),yt(0,1,0).addScaledVector(yt(v.x/m,0,b*v.z/m),-.12)]},.0125,.0085,{r:.006,shade:(r,v)=>v.y<-.4?.72:1})}for(let[b,d,r]of[[1,.945,1.225],[-1,.93,1.262]]){let v=e?5:9,m=e?4:8,E=C=>_t(.003,zs(b*C)[1]-.03),B=(C,S)=>zs(b*C)[2]+.03+.008*(1-S*S),I=[];for(let C=0;C<=v;C++){let S=d+(r-d)*C/v,Q=[];for(let R=0;R<=m;R++){let M=R/m*2-1,k=C===0?.035*(1-M*M):.035*(1-M*M)*(1-C/v)**2;Q.push(t(u(yt(b*(S+k),B(S,M),M*E(S))),u(yt(0,1,.06*M).normalize(),1),[b*(S+k),M*E(S),0,A(xd,b>0?0:1)],[E(S),1,1.3,1-.3*_t(0,Uo(M)-.72)/.28]))}I.push(Q)}for(let C=0;C<v;C++)for(let S=0;S<m;S++)x(I[C][S],I[C][S+1],I[C+1][S+1],I[C+1][S],b<0);h(A(xd,b>0?2:3),e?6:12,C=>{let S=C*2-1;return[yt(b*(d+.035*(1-S*S)),B(d,S)-.01,S*(E(d)+.006)),g]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let b of[1,-1]){let r=zs(.15),v=r[2]+.054,m=b*(r[1]-.016);h(A(pd,b>0?2:3),4,B=>[yt(.15+(B-.5)*.17,v+.0045,m),y],.023,.0085,{r:.005});let E=B=>{let I=(B-.5)*1.36*Ts;return yt(.15+.024*qa(I)*(1+.1*Uo(B-.5)*2),v+.052-.03*ac(I),m)};h(A(yd,0),e?9:16,B=>[E(B),y],.0052,.0046,{r:.0044}),h(A(yd,1),2,B=>[yt(.15,v+.008+.016*B,m),y],.0064,.0064,{r:.006})}return o()}var bd=`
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
`;var wt={c:{value:new j(0,.02,0)},axis:{value:new Ne(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Bd(e,t={value:.02}){wt.level=t,e.then(n=>{wt.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let c of n.polygon)for(let s of n.polygon){let i=s[0]-c[0],u=s[1]-c[1],x=i*i+u*u;x>o&&(o=x,a=[i,u])}wt.axis.value.set(a[0],a[1]).normalize(),wt.ready=!0}).catch(()=>{})}var Ka=e=>2*Math.PI/e;function Id(e,t=wt.level.value){wt.heave.value=t-.02+.02*Math.sin(e*Ka(4.3))+.008*Math.sin(e*Ka(3.1)+1.3),wt.roll.value=.021*Math.sin(e*Ka(4.7)+.7)+.009*Math.sin(e*Ka(3.3)),wt.pitch.value=.012*Math.sin(e*Ka(3.9)+2)+.005*Math.sin(e*Ka(5)+.4)}function Cd(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Ad(t),a={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=s=>{c&&c.call(e,s),Object.assign(s.uniforms,{uBoatC:wt.c,uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch,uBoatInv:a}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=wt.level);let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?ud:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=i+(n?"":pa+bd)+s.fragmentShader.replace("#include <opaque_fragment>",(o?dd:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:Un,cos:ic,PI:w3,abs:Fs,min:Sd,max:Md}=Math,wn=(e,t,n)=>new j(e,t,n),Z0=w3*2,On={s:[-2.735,2.7],t:.446,top:.342,thick:.058},En={t:.335,w:.083,y:[.118,.283]},Wn={t:.372,w:.078,y:[.34,.418]},pr={r:.086,top:.876,foot:-1.25},Jr={r:.097,top:.868,tie:.735},el={s:.092,t:.052,foot:-1.15},To={s:.128,w:.04,y:[.04,.116],t:.7},Qd=200,tl=150,ol=100,E3=()=>{let e=[],[t,n]=On.s,o=29,a=t,c=Array.from({length:o},(u,x)=>.15+.062*ar(x+3)),s=Array.from({length:o-1},(u,x)=>.007+.01*ar(x+71)),i=(n-t-s.reduce((u,x)=>u+x,0))/c.reduce((u,x)=>u+x,0);return c.forEach((u,x)=>{e.push({s:a+u*i/2,w:u*i/2,k:x}),a+=u*i+(s[x]||0)}),e};function Rd(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:c}=ma(wn(1,1,1),e,Qd),[s,i]=ht.centre,[u,x]=ht.axis,A=wn(u,0,x),l=wn(-x,0,u),f=wn(0,1,0),p=(d,r,v)=>wn(s+u*d-x*r,v,i+x*d+u*r),h=1;for(let d of[-1,1])t(h++,p(On.s[0]+.035,d*En.t,(En.y[0]+En.y[1])/2),p(On.s[1]-.04,d*En.t,(En.y[0]+En.y[1])/2),f,(En.y[1]-En.y[0])/2,En.w,{rows:14,r:.012,dark:(r,v)=>r>.02?.62:v*d>0?.8:.92});h=10;for(let{s:d,w:r,k:v}of E3()){let m=I=>ar(v*7+I)-.5,E=On.top-On.thick/2+.004*m(1),B=On.t;t(h++,p(d+.006*m(2),-B+.02*m(3),E+.003*m(4)),p(d-.006*m(2),B+.02*m(5),E-.003*m(4)),A,r,On.thick/2,{rows:9,r:.009,dark:(I,C,S,Q)=>Fs(S)>B-.014?.5:(Fs(Q)>.5?.5:1)*(C>0?.55:1)*(1-.3*Md(0,Sd(1,(Fs(S)-.25)/.05)))})}h=50;for(let d of[-1,1]){let r=d<0?.42:-.36,v=(Wn.y[0]+Wn.y[1])/2;for(let[m,E]of[[On.s[0]-.012,r-.004],[r+.004,On.s[1]+.012]]){let B=ar(h*3)-.5;t(h++,p(m,d*Wn.t+.006*B,v),p(E,d*Wn.t-.006*B,v+.003*B),l,Wn.w,(Wn.y[1]-Wn.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let I=Math.round((E-m)/.85);for(let C=0;C<I;C++)n(p(m+(E-m)*(C+.5)/I+.05*(ar(h*5+C)-.5),d*Wn.t,Wn.y[1]-6e-4),f,h*9+C-450)}}h=60;for(let d of[-1,1])for(let r of[-1,1])t(h++,p(d*ht.end[0],r*ht.end[1],el.foot),p(d*ht.end[0],r*ht.end[1],En.y[0]+.004),A,el.s,el.t,{rows:6,r:.012,dark:(v,m,E)=>E>.52?.62:1});for(let d of[-1,1])t(h++,p(d*To.s,-To.t-.012*d,(To.y[0]+To.y[1])/2),p(d*To.s,To.t-.01*d,(To.y[0]+To.y[1])/2),A,To.w,(To.y[1]-To.y[0])/2,{rows:9,r:.01,dark:(r,v,m)=>Fs(m)<.44?.52:1});let y=60;for(let d of[-1,1])for(let r of[-1,1])n(p(d*(To.s+To.w-4e-4),r*ht.middle,.078),A.clone().multiplyScalar(d),y++);h=ol;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((d,r)=>t(h++,p(0,d*ht.middle,pr.foot),p(g[r][0],d*ht.middle+g[r][1],pr.top-.02*r),A,pr.r,pr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(v,m,E)=>{let B=(pr.foot+pr.top)/2+E;return B<.42&&B>.1&&m*d<0?.74:1}}));let[w,b]=ht.mooring;t(h++,p(w,b,pr.foot),p(w-.004,b+.006,Jr.top),A,Jr.r,Jr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(d,r,v)=>{let m=(pr.foot+Jr.top)/2+v;return Fs(m-Jr.tie+.03)<.075?.66:1}});{let r=e?40:76,v=e?5:8,m=Jr.r*.985+.0135*.82,E=2.62,B=Math.atan2(.48-b,2.645-w),I=[],C=0,S=null,Q=null;for(let k=0;k<=r;k++){let N=k/r,L=B-N*E*Z0,z=wn(w+ic(L)*(m+.004*Un(N*40)),b+Un(L)*(m+.004*Un(N*40)),Jr.tie-.003-N*E*.0135*1.92+.004*Un(L*2+1));I.push(z)}{let k=I[r],N=B-E*Z0,L=wn(ic(N),Un(N),0),z=wn(Un(N),-ic(N),0);for(let F=1;F<=10;F++){let T=F/10;I.push(k.clone().addScaledVector(L,.016*Un(T*2.4)).addScaledVector(z,.04*Un(T*1.6)).add(wn(0,0,-.19*T*(.45+.55*T))))}}let R=[];I.forEach((k,N)=>{let L=p(k.x,k.y,k.z),z=I[Sd(N+1,I.length-1)],F=I[Md(N-1,0)],T=p(z.x,z.y,z.z).sub(p(F.x,F.y,F.z)).normalize(),D=wn(0,0,0);Q=(Q||f.clone()).addScaledVector(T,-(Q||f).dot(T)).normalize(),D.crossVectors(T,Q),S&&(C+=L.distanceTo(S)),S=L;let P=N===I.length-1,G=N>I.length-3?1.22:1;for(let _=0;_<v;_++){let H=_/v*Z0,U=Q.clone().multiplyScalar(ic(H)).addScaledVector(D,Un(H));R.push(o(L.clone().addScaledVector(U,.0135*(P?.55:G)),U,[C,H,0,tl],[.0135,.0135,1,N<r?.86:1]))}});for(let k=0;k+1<I.length;k++)for(let N=0;N<v;N++){let L=R[k*v+N],z=R[k*v+(N+1)%v],F=R[(k+1)*v+N],T=R[(k+1)*v+(N+1)%v];a.push(L,z,F,z,T,F)}let M=(I.length-1)*v;for(let k=1;k+1<v;k++)a.push(R[M],R[M+k+1],R[M+k])}return c()}var b3=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Qd-.5}){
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
`;function kd(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+w0+pa+b3+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v481"}function Td(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let s=1.538,i=.31,u=s+i,x=0;for(let A=0;A<o.count;A++){let l=o.getY(A)*c[5]+c[13];if(l>u||l<s-.002)continue;let f=o.getX(A)*c[0]+o.getZ(A)*c[8]+c[12],p=o.getX(A)*c[2]+o.getZ(A)*c[10]+c[14],h=s-t(f,p)+.045;if(!(h<=0||h>.61)){if(o.setY(A,o.getY(A)-h*(u-l)/(i*c[5])),a){let y=a.getX(A),g=a.getY(A)/(1+h/i),w=a.getZ(A),b=1/Math.max(1e-4,Math.sqrt(y*y+g*g+w*w));a.setXYZ(A,y*b,g*b,w*b)}x++}}return x&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),x}function Dd(e,t,n,o,a,c){let s=e.position,i=e._root3q,u=o.elements,x=s.array,A=i.array;if(!(x instanceof Int16Array&&s.normalized&&A instanceof Int16Array))return()=>null;let l=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,f=s.offset||0,p=n.x/32767,h=n.y/32767,y=n.z/32767,g=u[0]/32767,w=u[5]/32767,b=u[10]/32767,d=a<=2.04?[2.04]:[1,4,8];function r(v,m,E,B,I,C,S){for(let Q=v;Q<m;Q++){let R=t[Q],M=t[Q+1];if(R===M)continue;let k=A[R*4+3]*(8/32767);if(!k)continue;let N=u[12]+A[R*4]*g,L=u[13]+A[R*4+1]*w,z=u[14]+A[R*4+2]*b,F=(A[4*R]+32768>>11)*32+(A[4*R+2]+32768>>11),T=E[F];if(!T){T=new Float64Array(2+d.length*4);for(let V=0;V<T.length;V+=2)T[V]=1/0,T[V+1]=-1/0;E[F]=T,T.number=B.push(T)-1}S[Q-v]=T.number,I[0]=Math.min(I[0],N),I[2]=Math.min(I[2],z),C[0]=Math.max(C[0],N),C[2]=Math.max(C[2],z);let D=0,P=0,G=0,_=0,H=0,U=0;for(let V=R*l+f,X=M*l+f;V<X;V+=l){let q=x[V],Y=x[V+2];D=Math.min(D,q),P=Math.max(P,q),G=Math.min(G,Y),_=Math.max(_,Y);let oe=x[V+1];H=Math.min(H,oe),U=Math.max(U,oe)}let W=h*Math.min(1,k);T[0]=Math.min(T[0],L+H*W),T[1]=Math.max(T[1],L+U*W);for(let V=0;V<d.length;V++){let X=Math.min(k,d[V]),q=2+V*4;T[q]=Math.min(T[q],N+D*p*X),T[q+1]=Math.max(T[q+1],N+P*p*X),T[q+2]=Math.min(T[q+2],z+G*y*X),T[q+3]=Math.max(T[q+3],z+_*y*X)}}}return(v,m)=>{let E=[],B=d.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(m-v);r(v,m,[],E,I,C,S);for(let Q of E)for(let R=0;R<d.length;R++){let M=new vt,k=2+R*4;M.min.set(Q[k]-.39,Q[0]-.19,Q[k+2]-.39),M.max.set(Q[k+1]+.39,Q[1]+.02,Q[k+3]+.39),B[R].push(M)}return{min:I,max:C,groups:B,knobs:c,tileOf:S}}}function zd(e,t,n,o=()=>null,a=()=>[],c=null,s=()=>null,i=()=>null){let u=new rt,x=new Io,A=[],l=new rt,f=new Io,p=0,h=vi(new rt);function y(){for(;A.length;)A.pop().isolaOccluded=!1}function g(r,v=!1){if(c)for(let m of c.bodies)m.mesh.isolaRanges=!v&&r>0&&m.shown?.[r-1]||null;for(let m of t)m.mesh.isolaRanges=r>0&&m.runs?.[r-1]?.live?m.runs[r-1]:null}let w=e.onBeforeRender,b=e.onAfterShadows,d=e.onAfterRender;return e.onBeforeRender=function(r,v,m){w.apply(this,arguments),p++;let E=n.bladeView!==!1&&!n.lodRangeOff&&m.isPerspectiveCamera&&!m.isArrayCamera;E&&x.setFromProjectionMatrix(u.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));let B=E&&n.houseHides!==!1?o(m):null,I=E&&n.bankHides!==!1?i(m):null,C=I?B?{hides:R=>I.hides(R)||B.hides(R)}:I:B,S=E&&c?s(m):null;for(let R of t){let{mesh:M,c:k,width:N}=R;if(!k.cells)continue;let L=(R.runs||=[])[p-1]||={starts:new Int32Array(k.cells.first.length),counts:new Int32Array(k.cells.first.length),count:0,live:!1};L.live=!n.lodRangeOff,!(!L.live||!M.visible||M.isolaOccluded)&&(hA(R,k.cells.groups[N],E&&M.frustumCulled?x:null,M.frustumCulled?C:null,L),!L.count&&E&&M.frustumCulled&&(M.isolaOccluded=!0,A.push(M)))}let Q=null;if(c)for(let R of c.bodies){let{mesh:M}=R,k=R.shown||=[];E&&R.frame&&R.frame!==Q&&(Q=R.frame,f.setFromProjectionMatrix(l.copy(R.frame).invert().premultiply(u)));let N=E&&n.bodyRuns!==!1&&M.visible&&!M.isolaOccluded?c.pass(R,p-1,R.frame?f:x,R.indoors?S:R.house&&B?.solid?n.houseSelf===!1?null:B.self||null:B):null;k[p-1]=N,N&&!N.count&&!M.children.length&&(M.isolaOccluded=!0,A.push(M))}if(B?.solid)for(let{mesh:R,drift:M}of a())R.visible&&!R.isolaOccluded&&R.geometry.boundingBox&&B.hides(h.local(R,M))&&(R.isolaOccluded=!0,A.push(R));g(p,!0)},e.onAfterShadows=function(){y(),g(p),b&&b.apply(this,arguments)},e.onAfterRender=function(){d&&d.apply(this,arguments),p=Math.max(0,p-1),g(p)},()=>{y(),p=0,g(0)}}var B3=.35,I3=.7,Hs={top:7.75,fall:.812,ridge:-3.52};function C3(e=0){let t=B3+e,[n,o]=xt.x,[a,c]=xt.z,s=Math.SQRT1_2,i=Math.hypot(1,Hs.fall),u=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,c-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let x of[1,-1])for(let A of[1,-1]){let l=x>0?o-t:n+t,f=A>0?c-t:a+t;u.push([x*s,0,A*s,s*(x*l+A*f-I3)])}for(let x of[1,-1])u.push([0,1/i,x*Hs.fall/i,(Hs.top-1.3*e+x*Hs.fall*Hs.ridge)/i]);return u}var S3=.55;function nl(e,t=0){let n=t?null:nl(e,S3),o=new or().setFromMatrix4(e),a=new j().setFromMatrixPosition(e),c=new j,s=C3(t).map(([w,b,d,r])=>(c.set(w,b,d).applyMatrix3(o),[c.x,c.y,c.z,r+c.dot(a)])),i=s.length,u=new Float64Array(i),x=Float64Array.from(s.flat()),A=e.clone().invert(),l=0,f=0,p=0;function h(w){if(c.copy(w).applyMatrix4(A),c.x>xt.x[0]-.1&&c.x<xt.x[1]+.1&&c.z>xt.z[0]-.1&&c.z<xt.z[1]+.1)return!1;n?.from(w),l=w.x,f=w.y,p=w.z;for(let b=0;b<i;b++)u[b]=s[b][0]*l+s[b][1]*f+s[b][2]*p-s[b][3];return!0}function y(w,b,d){let r=0,v=1;for(let m=0,E=0;m<i;m++,E+=4){let B=u[m],I=x[E]*w+x[E+1]*b+x[E+2]*d-x[E+3];if(B>0){if(I>=0)return!1;let C=B/(B-I);C>r&&(r=C)}else if(I>0){let C=B/(B-I);C<v&&(v=C)}if(r>=v)return!1}return!0}function g({min:w,max:b}){if(!y((w.x+b.x)/2,(w.y+b.y)/2,(w.z+b.z)/2))return!1;for(let d=0;d<8;d++)if(!y(d&1?b.x:w.x,d&2?b.y:w.y,d&4?b.z:w.z))return!1;return!0}return{from:h,hides:g,through:y,solid:!0,self:n}}var Ns=-3.52,_d=.812,cc=.28,M3=.015,{abs:Q3,floor:Ld,max:R3,min:Fd,round:Hd}=Math;function k3(e){let t=xt.x[0]+.12,n=xt.x[1]-.12,o=Fd(Ns-xt.z[0],xt.z[1]-Ns)-.12,a=Hd((n-t)/cc),c=Hd((o-.06)/cc),s=new j,i=[],u=[],x=[0,1].map(()=>new Float32Array((a+1)*(c+1)).fill(1/0));for(let[A,l]of e)for(let f=0;f<A.count;f++){s.fromBufferAttribute(A,f).applyMatrix4(l);let p=Q3(s.z-Ns),h=Ld((s.x-t)/cc),y=Ld((p-.06)/cc),g=s.y+_d*p,w=x[s.z>Ns?1:0];for(let b of[h,h+1])for(let d of[y,y+1])b>=0&&b<=a&&d>=0&&d<=c&&(w[d*(a+1)+b]=Fd(w[d*(a+1)+b],g))}return x.forEach((A,l)=>{let f=i.length/3,p=0;for(let h of A)h<1/0&&(p=R3(p,h));if(p)for(let h=0;h<=c;h++)for(let y=0;y<=a;y++){let g=A[h*(a+1)+y],w=.06+(o-.06)*h/c;if(i.push(t+(n-t)*y/a,(g<1/0?g:p-.25)-_d*w-M3,Ns+(l?w:-w)),y&&h){let b=f+h*(a+1)+y;u.push(b,b-1,b-a-1,b-1,b-a-2,b-a-1)}}}),{pos:i,index:u}}function Nd(e,t,n){let o=new rt().copy(n.matrixWorld).invert(),a=[];e.traverse(x=>{let A=x.material?.name,l=x.isMesh&&x.geometry.attributes.position;l&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(x.updateWorldMatrix(!0,!1),a.push([l,o.clone().multiply(x.matrixWorld)]))});let{pos:c,index:s}=k3(a);if(!s.length)return null;let i=new nt;i.setAttribute("position",new ze(c,3)),i.setAttribute("normal",new ze(c.map((x,A)=>A%3===1?1:0),3)),i.setIndex(s);let u=new Ce(i,new ct({color:3809557,side:it}));return u.name="The boards under the tiles",u.userData.houseWarp=u.userData.keepPainted=!0,n.add(u),u}var rl=128,Wd=2400,Pd=2;function T3(e,t=Wd){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var D3=new rt;function Gd(e,t,n,o=e.geometry.attributes.position,a=null){let c=(a?D3.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,u=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,x=o.offset||0,A=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,l=[];for(let f=0;f<s;f+=rl*3){let p=new vt,{min:h,max:y}=p;for(let g=f,w=Math.min(s,f+rl*3);g<w;g++){let b=(t?t[g]:g)*u+x,d=i[b]*A,r=i[b+1]*A,v=i[b+2]*A,m=c[0]*d+c[4]*r+c[8]*v+c[12],E=c[1]*d+c[5]*r+c[9]*v+c[13],B=c[2]*d+c[6]*r+c[10]*v+c[14];m<h.x&&(h.x=m),m>y.x&&(y.x=m),E<h.y&&(h.y=E),E>y.y&&(y.y=E),B<h.z&&(h.z=B),B>y.z&&(y.z=B)}l.push(p.expandByScalar(n))}return l}function Od(){let e=[],t=new WeakSet,n={};function o(i,u=.02,x=!1){if(t.has(i)||!T3(i,x?1:Wd))return null;t.add(i),i.updateWorldMatrix(!0,!1);let A=i.geometry,l=new Map,f=i.matrixWorld.clone(),p=x?.isMatrix4?x.clone():null;for(let y of new Set([A.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=Gd(i,y?y.array:null,u,void 0,p),w=new vt;for(let b of g)w.union(b),p&&(b.room=!0,b.slack=Math.max(0,u-.02));l.set(y||n,{boxes:g,all:w,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:A.attributes.position.count})}let h={mesh:i,g:A,at:f,levels:l,runs:[],stray:u,indoors:!!x,frame:p,house:!!i.userData.houseWarp,own:i.onBeforeRender!==ci.prototype.onBeforeRender,most:Math.max(...[...l.values()].map(y=>y.boxes.length))};return e.push(h),h}function a(i,u=null){let x=e.find(p=>p.mesh===i),A=i.userData.lod,l=i.geometry.attributes.position;if(!x||!A||!x.at.equals(i.matrixWorld))return;let f=u?{array:u,itemSize:3,count:u.length/3}:l;if(f.isInterleavedBufferAttribute?f.data.array:f.array){for(let p of[A.near,A.far,...(A.fine||[]).map(h=>h.index)])if(p?.array&&!x.levels.has(p)){let h=Gd(i,p.array,x.stray,f,x.frame),y=new vt;for(let g of h)y.union(g),x.frame&&(g.room=!0,g.slack=Math.max(0,x.stray-.02));x.levels.set(p,{boxes:h,all:y,bytes:p.array.BYTES_PER_ELEMENT,count:p.count}),h.length>x.most&&(x.most=h.length,x.runs.length=0)}}}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function s(i,u,x,A){let{mesh:l,g:f,at:p}=i,h=l.geometry===f?i.levels.get(f.index||n):null;if(!h||!l.frustumCulled||!p.equals(l.matrixWorld))return null;let{boxes:y,bytes:g,count:w}=h,b=i.runs[u]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0};if(b.count=b.drawn=0,!x.intersectsBox(h.all))return b;if(i.own)return y.some(I=>x.intersectsBox(I)&&!(A&&A.hides(I)))?null:c;let d=Math.max(0,f.drawRange.start),r=Math.min(w,d+f.drawRange.count),v=rl*3,m=0,E=-Pd-2,B=0;for(let I=Math.floor(d/v),C=Math.min(y.length,Math.ceil(r/v));I<C;I++){if(!x.intersectsBox(y[I])||A&&A.hides(y[I]))continue;let S=Math.max(d,I*v),Q=Math.min(r,(I+1)*v);m&&I-E<=Pd+1?b.counts[m-1]+=Q-B:(b.starts[m]=S*g,b.counts[m++]=Q-S),E=I,B=Q}b.count=m;for(let I=0;I<m;I++)b.drawn+=b.counts[I];return b}return{add:o,has:i=>e.some(u=>u.mesh===i),levelsOf:a,pass:s,bodies:e}}var Ud={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function lc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Ud[e.name])return Ud[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:fc,atan2:Ac,ceil:qd,cos:al,floor:Ps,max:Ya,min:z3,PI:sl,sin:il,sqrt:Vd}=Math,uc=(e,t)=>Vd(e*e+t*t),Do=300,gr=.5,_3=84,Gs=qd(_3/gr),L3=.06,F3=.1,cl=.06;function Kd(e,t=.02){let{N:n,x0:o,z0:a,cw:c,ch:s,h:i}=e,u=new Float32Array(Do*Gs),x=new Float32Array(Do),A=NaN,l=0,f=0,p=0,h=2*sl/Do,y=0,g=!0,w=(r,v)=>{let m=Ps((r-o)/c-.5),E=Ps((v-a)/s-.5);if(m<0||E<0||m>=n-1||E>=n-1)return-9;let B=E*n+m;return z3(i[B],i[B+1],i[B+n],i[B+n+1])};function b(r){if(!(r.y<t-.2))return!1;if(fc(r.x-A)+fc(r.y-l)+fc(r.z-f)<cl)return!0;A=r.x,l=r.y,f=r.z;let v=o+n*c,m=a+n*s;if(y=Ps(uc(Ya(o-A,0,A-v),Ya(a-f,0,f-m))/gr)*gr,g=y<4,p=-sl,h=2*sl/Do,!g){let E=Ac((a+m)/2-f,(o+v)/2-A),B=al(E),I=il(E),C=0;for(let S of[o-A,v-A])for(let Q of[a-f,m-f])C=Ya(C,fc(Ac(B*Q-I*S,B*S+I*Q)));p=E-C,h=2*C/(Do-1)}for(let E=0;E<Do;E++){let B=al(p+E*h),I=il(p+E*h),C=-1/0,S=!0;x[E]=0;for(let Q=0,R=E*Gs;Q<Gs;Q++,R++){let M=w(A+B*(y+(Q+.5)*gr),f+I*(y+(Q+.5)*gr));M<t+L3?(C=-1/0,S=!1):(C=Ya(C,(M-F3-l)/(y+(Q+1)*gr)),S&&g&&(x[E]=y+(Q+1)*gr)),u[R]=C}}return!0}function d({min:r,max:v}){let m=Ya(r.x-A,0,A-v.x),E=Ya(r.z-f,0,f-v.z),B=uc(m,E)-cl,I=Ps((B-y)/gr)-2;if(I<0||I>=Gs)return!1;let C=(r.x+v.x)/2-A,S=(r.z+v.z)/2-f,Q=Ac(S,C),R=uc(v.x-r.x,v.z-r.z)/2,M=uc(C,S);if(M<2*R)return!1;let k=R/Vd(M*M-R*R),N=M+R,L=(v.y-l+cl)/B,z=g?Q-p:Ac(il(Q-p-h*Do/2),al(Q-p-h*Do/2))+h*Do/2,F=Ps((z-k)/h)-1,T=qd((z+k)/h)+1;if(!g&&(F<0||T>=Do))return!1;for(let D=F;D<=T;D++){let P=(D%Do+Do)%Do;if(!(u[P*Gs+I]>L)||x[P]&&N>x[P]-1)return!1}return!0}return{from:b,hides:d}}var Yd=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],H3=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],N3=[7,4,9,9,4,11,4,0,11,11,0,13],dc=[Yd,H3,N3];function jd(e,t){let n=0,o=e.length*16;for(;n<o;){let a=n+o>>1;e[a>>4]>t?o=a:n=a+1}return n*3}function Jd(e,t,n){let o=e.index.array,a=o.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let c=new Uint32Array(a),s=new Float32Array(a);for(let f=0;f<a;f++){let p=f*48,h=o[p];for(let g=1;g<48;g++)if(o[p+g]!==h+Yd[g])return null;let y=Math.min(4095,Math.max(0,t(h)*4096|0));c[f]=y<<16|f}c.sort();for(let f=0;f<a;f++)s[f]=t(o[(c[f]&65535)*48]);let i=jd(s,n),u=i/48,x=[],A=0;for(let f of dc)x.push(A),A+=u*f.length;let l=new o.constructor(A);for(let f=0;f<u;f++){let p=o[(c[f]&65535)*48];dc.forEach((h,y)=>{for(let g=0;g<h.length;g++)l[x[y]+f*h.length+g]=p+h[g]})}return e.setIndex(new e.index.constructor(l,1)),{split:i,seeds:s,at:x}}function ll(e,{split:t,seeds:n,at:o},a,c,s){let i=jd(n,a)/48,u=s?2:Math.min(2,Math.floor(c)),x=dc[u].length,A=u<2&&i*48===t?Math.floor(i*(c-u)):0;e.setDrawRange(o[u]+A*x,(i-A)*x+(A?A*dc[u+1].length:0))}function Xd(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let A=0;A<o;A++)a[A]=t(n[A*3]);let c=4096,s=new Uint32Array(c+1),i=A=>Math.min(c-1,Math.max(0,A*c|0));for(let A=0;A<o;A++)s[i(a[A])+1]++;for(let A=0;A<c;A++)s[A+1]+=s[A];let u=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),x=new Float32Array(o);for(let A=0;A<o;A++){let l=s[i(a[A])]++;u[l*3]=n[A*3],u[l*3+1]=n[A*3+1],u[l*3+2]=n[A*3+2],x[l]=a[A]}return e.setIndex(new Ue(u,1)),x}var $d=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},ja=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Zd({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,i=null,u=e,x=n,A=null,l=0;function f(y,g,w=!1){let b=y.geometry.index.count;if(A=w?Jd(y.geometry,g,e):null,i=A?null:Xd(y.geometry,g),s=y,p(u,x),A){let d=null,r=y.geometry;y.onBeforeShadow=()=>{d={...r.drawRange},ll(r,A,u,1,!0)},y.onAfterShadow=()=>{d&&r.setDrawRange(d.start,d.count),d=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/b*100).toFixed(0)} %`)}function p(y,g,w=!1){c.uLeafKeep.value=y,c.uLeafScale.value=g,A?ll(s.geometry,A,y,l,w):s&&s.geometry.setDrawRange(0,$d(i,y))}function h(y,g=0){if(l=a?ja(10,17,y)+ja(18,30,y):ja(Math.max(10,.017*g),Math.max(18,.034*g),y)+ja(Math.max(28,.049*g),Math.max(52,.096*g),y),a){let w=ja(a.from,a.to,y);u=e+(a.keep-e)*w,x=Math.min(Math.sqrt(.76/u),n)}return u}return{uniforms:c,attach:f,update:h,main:()=>p(u,x),mirror:()=>p(Math.min(t,u*(t/e)),a?x:o,!0),keep:e}}function eh({near:e=1,far:t=.3,from:n=40,to:o=90}){let a=[];function c(i,u){let x=Xd(i.geometry,u);i.geometry.computeBoundingSphere(),a.push({o:i,seeds:x})}function s(i){for(let{o:u,seeds:x}of a){let A=u.geometry.boundingSphere.center.clone().applyMatrix4(u.matrixWorld),l=Math.hypot(i.position.x-A.x,i.position.z-A.z)-u.geometry.boundingSphere.radius*u.getWorldScale(new j).x;u.geometry.setDrawRange(0,$d(x,e+(t-e)*ja(n,o,l)))}}return{attach:c,update:s}}var th=!1;function qn(e){th||(th=!0,$t({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function oh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function nh(e){addEventListener("error",()=>{oh()&&qn("The island could not load.")}),addEventListener("unhandledrejection",()=>{oh()&&qn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),qn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function rh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var P3=2.823529411764706,G3=2,U3=130,fl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function ah(e,t,n=0,o=65536){let{nb:a,cnt:c,pat:s,root:i,phase:u,pos:x,hf:A,col:l}=e,f=new Uint32Array(a+1),p=new Map,h=new Map;for(let v=0;v<a;v++)f[v+1]=f[v]+c[v];let y=v=>s[v]*16+c[v],g=(v,m)=>(v+512)*1024+m+512,w=v=>[i[v*3]*1,i[v*3+2]*.68];for(let v=0;v<a;v++)if(u[v]<t){let[m,E]=w(v),B=g(Math.floor(m/256),Math.floor(E/256)),I=p.get(B);I||p.set(B,I=[]),I.push(v),I=h.get(y(v)),I||h.set(y(v),I=[]),I.push(v)}let b=new Float32Array(a);for(let v=0;v<a;v++)if(u[v]<t){let m=255;for(let E=f[v];E<f[v+1];E++)m=Math.min(m,A[E*4]);b[v]=m*P3}let d=(v,m,E)=>{let B=i[v*3+1]*.033,I=Math.floor(m/256),C=Math.floor(E/256),S=0,Q=0;for(let R=I-1;R<=I+1;R++)for(let M=C-1;M<=C+1;M++)for(let k of p.get(g(R,M))||[]){if(b[k]>600)continue;let N=i[k*3]*1-m,L=i[k*3+2]*.68-E,z=1/(N*N+L*L+900);S+=z*(i[k*3+1]*.033-b[k]),Q+=z}return Q?B-S/Q:0},r=0;for(let v=0;v<a;v++){if(u[v]<t||u[v]>=o)continue;let[m,E]=w(v),B=fl(n+v),I=fl(n+v+1540483477),C=B*6.283185307179586,S=380+380*I,Q=m+S*Math.cos(C),R=E+S*Math.sin(C),M=y(v),k=-1,N=1/0,L=Math.floor(Q/256),z=Math.floor(R/256),F=d(v,m,E);if(F>U3)continue;for(let U=0;U<=3&&(U-1)*256<N;U++)for(let W=L-U;W<=L+U;W++)for(let V=z-U;V<=z+U;V++)if(Math.max(Math.abs(W-L),Math.abs(V-z))===U)for(let X of p.get(g(W,V))||[]){if(y(X)!==M)continue;let q=Math.hypot(i[X*3]*1-Q,i[X*3+2]*.68-R)+G3*Math.abs(b[X]-F);q<N&&(N=q,k=X)}if(k<0){let U=h.get(M);if(!U)continue;k=U[Math.floor(I*U.length)]}let T=(fl(n+v+461845907)-.5)*.9,D=Math.cos(T),P=Math.sin(T),G=f[v]*4,_=f[k]*4,H=c[v]*4;for(let U=0;U<H;U+=4){let W=x[_+U],V=x[_+U+2];x[G+U]=Math.round(D*W+P*V),x[G+U+1]=x[_+U+1],x[G+U+2]=Math.round(D*V-P*W),A[G+U]=A[_+U],l[G+U]=l[_+U],l[G+U+1]=l[_+U+1],l[G+U+2]=l[_+U+2]}r++}return r}var hl="ISOLA_meadow_codec",W3=843271497,ul=11,hc=1<<ul,sh=1<<23,mc=64,dl=mc+88,O3=0,q3=1,V3=11,K3=12,Y3=13,j3=14,J3=24,fh=32,Ah=fh+128,uh=Ah+64,dh=uh+48,ih=dh+8;var ch=e=>e>>>1^-(e&1),X3=255/720,hh=16384,ml=32768,$3=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function pc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function vc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function gc(e,t,n,o,a){let c=vc(e,t,n,a),s=n-.5-c*o,i=n+.5-c*o,u=s>e[t]?s:e[t],x=i<e[t+1]?i:e[t+1];return u<x?(e[t]=u,e[t+1]=x,!0):(e[t]=s,e[t+1]=i,!1)}var Z3=(e,t)=>e>>t&1&&e>>t+1===0;function Al(e,t,n,o,a,c,s){let i=new Float64Array(2),u=!1;for(let x=0;x<n;x++){if(Z3(s,x))continue;if(!u){pc(i,0,e[(t+x)*4+o]),u=!0;continue}let A=e[(t+x)*4+o],l=vc(i,0,A,c),f=Math.round(l*a+i[0]),p=Math.round(l*a+i[1]);if(A!==f&&(A!==p||p===f)||!gc(i,0,A,a,c))return 0}return 1}function ev(e,t,n){let o=255;for(let c=0;c<n;c++)e[(t+c)*4]<o&&(o=e[(t+c)*4]);let a=0;for(let c=0;c<n;c++)e[(t+c)*4]===o&&(a|=1<<c);return a}function tv(e,t,n,o){let{nb:a,cnt:c,pat:s,root:i}=n,u=0,x=0,A=0;for(let f=0;f<a;f++){let p=c[f]=e.res(O3,8,c[f]);s[f]=e.res(q3+(p<9?p:9),0,s[f]),u=i[f*3]=e.res(V3,u,i[f*3]),x=i[f*3+1]=e.res(K3,x,i[f*3+1]),A=i[f*3+2]=e.res(Y3,A,i[f*3+2])}let l=new Uint32Array(a+1);for(let f=0;f<a;f++)l[f+1]=l[f]+c[f];lh(e,n,o,l,!0),t&&lh(t,n,o,l,!1)}function lh(e,t,n,o,a){let{nb:c,cnt:s,pat:i,phase:u,pos:x,hf:A,col:l}=t,f=e.enc,p=n.w,h=n.cw,y=n.cs,g=[n.step[0],n.step[2],n.step[1]],w=g.map(C=>1/C),b=new Float64Array(24),d=new Float64Array(32),r=new Float64Array(6),v=new Float64Array(3),m=[];for(let C of Object.keys(p)){let S=new Float64Array(256);p[C].forEach((Q,R)=>{Q&&Q.forEach((M,k)=>M.forEach((N,L)=>{S[(R*4+k)*8+L]=N}))}),m[C]=S}let E=128,B=128,I=128;for(let C=0;C<c;C++){if(u[C]<hh!==a)continue;let S=o[C],Q=s[C],R=i[C],M=R===0&&Q===8?0:1,k=m[R],N=h[R],L=e.res(j3+(Q<9?Q:9),3,f?ev(A,S,Q):0),z=e.res(J3+M,5,f?Al(x,S,Q,0,g[0],w[0],L)|Al(x,S,Q,1,g[1],w[1],L)<<1|Al(x,S,Q,2,g[2],w[2],L)<<2:0),F=0,T=0,D=0,P=!1;for(let H=0;H<Q;H++){let U=(S+H)*4,W=L>>H&1,V=W&&L>>H+1===0,X=fh+(M*8+(H<7?H:7))*8;if(V)x[U]=e.res(X+6,-F,x[U]),x[U+2]=e.res(X+6,-D,x[U+2]),x[U+1]=e.res(X+6,-T,x[U+1]);else{if(H===0)v[0]=0,v[1]=0,v[2]=0;else if(k){let ce=b[0],fe=b[1],ee=b[2],$=H*32;for(let Z=1;Z<H;Z++){let me=d[Z*4],de=d[Z*4+1],le=d[Z*4+2],ge=k[$+Z-1],pe=k[$+8+Z-1];ce+=ge*me-pe*le,ee+=ge*le+pe*me,fe+=k[$+16+Z-1]*de+k[$+24+Z-1]*d[Z*4+3]}v[0]=ce,v[1]=fe,v[2]=ee}else v[0]=b[(H-1)*3],v[1]=b[(H-1)*3+1],v[2]=b[(H-1)*3+2];for(let ce=0;ce<3;ce++){let fe=U+ce;if(P&&z>>ce&1){let ee=g[ce],$=e.res(X+3+ce,vc(r,ce*2,v[ce],w[ce]),f?vc(r,ce*2,x[fe],w[ce]):0),Z=$*ee+r[ce*2],me=$*ee+r[ce*2+1],de=Math.round(Z),le=Math.round(me);if(de===le)x[fe]=de;else{let ge=(de+.5-Z)/(me-Z),pe=ge<0?0:ge>=1?7:Math.floor(ge*8);x[fe]=de+e.res(dh+pe,0,x[fe]-de)}}else x[fe]=e.res(X+ce,Math.round(v[ce]),x[fe])}}let q=x[U],Y=x[U+1],oe=x[U+2];if(b[H*3]=q,b[H*3+1]=Y,b[H*3+2]=oe,H){let ce=q-b[0],fe=oe-b[2];d[H*4]=ce,d[H*4+1]=Y-b[1],d[H*4+2]=fe,d[H*4+3]=Math.sqrt(ce*ce+fe*fe)}W&&(F+=q,T+=Y,D+=oe),!V&&(P?(z&1&&gc(r,0,q,g[0],w[0]),z&2&&gc(r,2,Y,g[1],w[1]),z&4&&gc(r,4,oe,g[2],w[2])):(pc(r,0,q),pc(r,2,Y),pc(r,4,oe),P=!0))}let G=-1;for(let H=0;H<Q;H++){let U=(S+H)*4,W=L>>H&1,V=Ah+(M*8+(H<7?H:7))*4,X;if(W&&G>=0)X=e.res(V,G,A[U]);else{let q=-1,Y=-1;for(let ce=H-1;ce>=0;ce--){let fe=A[(S+ce)*4];if(fe>0&&fe<255){q=ce;break}Y<0&&(Y=ce)}let oe=q>=0?1:2;if(q<0&&(q=Y),q>=0){let ce=Math.round(A[(S+q)*4]+X3*(b[H*3+1]-b[q*3+1]));ce=ce<0?0:ce>255?255:ce,X=e.res(V+oe,ce,A[U])}else X=e.res(V+3,0,A[U])}A[U]=X,W&&G<0&&(G=X)}let _=S*4;for(let H=0;H<Q;H++){let U=(S+H)*4,W=M*8+(H<7?H:7),V=uh+W*3,X=N&&N[H],q,Y,oe;if(H===0)q=B,Y=E,oe=I;else if(X){let me=l[_],de=l[_+1],le=l[_+2],ge=X[0],pe=X[1],Te=X[2];Y=me+ge[H-1],q=de+pe[H-1],oe=le+Te[H-1];for(let _e=1;_e<H;_e++){let Le=_+_e*4;Y+=ge[_e-1]*(l[Le]-me),q+=pe[_e-1]*(l[Le+1]-de),oe+=Te[_e-1]*(l[Le+2]-le)}}else Y=l[U-4],q=l[U-3],oe=l[U-2];let ce=e.res(V+1,Math.round(q),l[U+1]),fe=ce-q,ee=y[W],$=e.res(V,Math.round(Y+ee[0]*fe),l[U]),Z=e.res(V+2,Math.round(oe+ee[1]*fe),l[U+2]);l[U]=$,l[U+1]=ce,l[U+2]=Z,H===0&&(E=$,B=ce,I=Z)}}}function mh(e){let t=0,n=()=>{let s=0,i=0,u;do u=e[t++],s+=(u&127)*2**i,i+=7;while(u&128);return s},o=new Uint32Array(ih*dl),a=new Uint8Array(ih*hc),c=n();for(let s=0;s<c;s++){let i=n(),u=n(),x=0,A=0;for(let l=0;l<u;l++){x+=n();let f=n();o[i*dl+x]=f|A<<16,a.fill(x,i*hc+A,i*hc+A+f),A+=f}}return{fc:o,lut:a}}var xc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&hc-1,c=this.lut[t<<ul|a],s=this.fc[t*dl+c];if(o=(s&65535)*(o>>>ul)+a-(s>>>16),o<sh){let x=this.buf;do o=(o<<8|x[this.p++])>>>0;while(o<sh)}if(this.x=o,c<mc)return n+ch(c);let i=c-mc,u=i>>2;return n+ch(((4|i&3)<<u|this.raw(u))+mc-4)}};function ph(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==W3)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function ov(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function gh(e,t,n,o,a,c=!1){let s=ov(n.nb,n.nv);for(let i=0;i<n.nb;i++)s.phase[i]=$3(n.b0+i);return tv(new xc(e,o.rans,o.bits),a?new xc(e,a.rans,a.bits):null,s,t),c&&!a&&ah(s,hh,n.b0,c===!0?65536:c),nv(s)}var vh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function nv(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],a[s*4]=e.cnt[s],c[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:c.buffer}}function pl(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+o.a,s={rans:a.subarray(c,c+o.aRans),bits:a.subarray(c+o.aRans,c+o.aRans+o.aBits)},i=null;if(n){let u=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:u.subarray(o.b,o.b+o.bRans),bits:u.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:i}}function gl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function rv(e){let t={},n=[];for(let[o,[a,c,s]]of Object.entries(vh)){let i=a*c,u=s==="b",x=new Uint8Array((u?e.nb:e.nv)*i);n.push({name:o,dst:x,stride:i,blade:u}),t[o]=x.buffer}return{views:t,put(o,a){let c=e.segments[o];for(let{name:s,dst:i,stride:u,blade:x}of n)i.set(new Uint8Array(a[s]),(x?c.b0:c.v0)*u)}}}var xh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function av(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let c=ph(e),s=c.segments,i=Math.min(s.length,o),u=rv(c),x=async()=>{let l=mh(gl(c,e));for(let[f,p]of s.entries()){await new Promise(g=>setTimeout(g,0));let{a:h,b:y}=pl(c,e,t,p);u.put(f,gh(l,c.params,p,h,y,a))}return{header:c,views:u.views}};if(!n||i<1||typeof Worker>"u")return x();let A=[];try{await new Promise((l,f)=>{let p=0,h=0,y=g=>{if(p>=s.length)return;let w=p++,{a:b,b:d}=pl(c,e,t,s[w]),r={i:w,seg:s[w],params:c.params,twins:a,a:xh(b),b:xh(d)};g.tables||(r.tables=gl(c,e).slice(),g.tables=!0),g.postMessage(r,[r.a.rans.buffer,r.a.bits.buffer,...r.b?[r.b.rans.buffer,r.b.bits.buffer]:[],...r.tables?[r.tables.buffer]:[]])};for(let g=0;g<i;g++){let w=new Worker(n,{type:"module"});w.onmessage=({data:b})=>{if(b.error){f(new Error("meadow worker: "+b.error));return}try{u.put(b.i,b.views)}catch(d){f(d);return}++h===s.length?l():y(w)},w.onerror=b=>f(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(w),y(w)}})}catch(l){return console.warn("meadow: decoding on the main thread ("+l.message+")"),x()}finally{for(let l of A)l.terminate()}return{header:c,views:u.views}}var yc=class{constructor(t,n){this.name=hl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[hl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return av(o,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-a,c))})),this.decoded.then(o=>o.views[n.stream])):null}};async function yh(e,t,n,o){let a=new Uint32Array(e.count+1),c=new Uint16Array(e.count),s=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let u=e.getX(i);a[i+1]=a[i]+u,c[i]=Math.round(t.getX(i)*65535),(!n||c[i]<32768||c[i]===65535)&&(s+=u)}return{fileStart:a,bph:c,capacity:s}}async function wh(e,t,n,o,a=!1){let c=e.position,s=e.color,i=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!s?.normalized||!i?.normalized||c.itemSize!==3||s.itemSize!==3||i.itemSize!==4||c.data?.stride!==4||s.data?.stride!==4||c.offset||s.offset||i.isInterleavedBufferAttribute||c.count!==s.count||c.count!==i.count||!(c.array instanceof Int16Array&&s.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let u=c.array,x=s.array,A=i.array,l=t.length-1,f=t[l],p=a||f===c.count,h=p?u:new Int16Array(3*f),y=p?x:new Uint8Array(4*f);function g(w,b){let d=3*t[w],r=4*t[w];for(let v=w;v<b;v++){let m=4*t[v+1];for(let E=4*n[v];r<m;E+=4)h[d++]=u[E],h[d++]=u[E+1],h[d++]=u[E+2],y[r++]=x[E],y[r++]=x[E+1],y[r++]=x[E+2],y[r++]=A[E]}}for(let w=0;w<l;w+=8192)w&&await o(),g(w,Math.min(w+8192,l));return{position:new Ue(h.subarray(0,3*f),3,!0),paint(w,b,d){let r=new qf(y.subarray(4*b,4*d),4);w.setAttribute("color",new ds(r,3,0,!0)),w.setAttribute("_height4",new ds(r,1,3,!0))}}}var sv=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:a,transfer:c}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(a,c)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},iv=0,Eh=2,cv=1,bh=2,lv=0,fv=1,Av=10,uv=0,Ch=9,Sh=15,Mh=16,Qh=22,Rh=37,kh=43,Th=76,Dh=83,zh=97,_h=100,Lh=103,Fh=109,Hh=165,Nh=166,dv=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Us=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},rw=new Uint8Array([0]),ho=[171,75,84,88,32,50,48,187,13,10,26,10];function Bh(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function hv(e){let t=new Uint8Array(e.buffer,e.byteOffset,ho.length);if(t[0]!==ho[0]||t[1]!==ho[1]||t[2]!==ho[2]||t[3]!==ho[3]||t[4]!==ho[4]||t[5]!==ho[5]||t[6]!==ho[6]||t[7]!==ho[7]||t[8]!==ho[8]||t[9]!==ho[9]||t[10]!==ho[10]||t[11]!==ho[11])throw new Error("Missing KTX 2.0 identifier.");let n=new dv,o=17*Uint32Array.BYTES_PER_ELEMENT,a=new Us(e,ho.length,o,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let c=a._nextUint32();n.supercompressionScheme=a._nextUint32();let s=a._nextUint32(),i=a._nextUint32(),u=a._nextUint32(),x=a._nextUint32(),A=a._nextUint64(),l=a._nextUint64(),f=new Us(e,ho.length+o,3*c*8,!0);for(let L=0;L<c;L++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new Us(e,s,i,!0),h={vendorId:p._skip(4)._nextUint16(),descriptorType:p._nextUint16(),versionNumber:p._nextUint16(),descriptorBlockSize:p._nextUint16(),colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(h.descriptorBlockSize/4-6)/4;for(let L=0;L<y;L++){let z={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&z.channelType?(z.sampleLower=p._nextInt32(),z.sampleUpper=p._nextInt32()):(z.sampleLower=p._nextUint32(),z.sampleUpper=p._nextUint32()),h.samples[L]=z}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let g=new Us(e,u,x,!0);for(;g._offset<x;){let L=g._nextUint32(),z=g._scan(L),F=Bh(z),T=g._scan(L-z.byteLength);n.keyValue[F]=F.match(/^ktx/i)?Bh(T):T,g._offset%4&&g._skip(4-g._offset%4)}if(l<=0)return n;let w=new Us(e,A,l,!0),b=w._nextUint16(),d=w._nextUint16(),r=w._nextUint32(),v=w._nextUint32(),m=w._nextUint32(),E=w._nextUint32(),B=[];for(let L=0;L<c;L++)B.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=A+w._offset,C=I+r,S=C+v,Q=S+m,R=new Uint8Array(e.buffer,e.byteOffset+I,r),M=new Uint8Array(e.buffer,e.byteOffset+C,v),k=new Uint8Array(e.buffer,e.byteOffset+S,m),N=new Uint8Array(e.buffer,e.byteOffset+Q,E);return n.globalData={endpointCount:b,selectorCount:d,imageDescs:B,endpointsData:R,selectorsData:M,tablesData:k,extendedData:N},n}var vl,Vn,Il,xl={env:{emscripten_notify_memory_growth:function(e){Il=new Uint8Array(Vn.exports.memory.buffer)}}},mv=class{init(){return vl||(vl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Ih).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,xl)).then(this._init):WebAssembly.instantiate(Buffer.from(Ih,"base64"),xl).then(this._init),vl)}_init(e){Vn=e.instance,xl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Vn)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=Vn.exports.malloc(n);Il.set(e,o),t=t||Number(Vn.exports.ZSTD_findDecompressedSize(o,n));let a=Vn.exports.malloc(t),c=Vn.exports.ZSTD_decompress(a,t,o,n),s=Il.slice(a,a+c);return Vn.exports.free(o),Vn.exports.free(a),s}},Ih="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",yl=new WeakMap,wl=0,El,Xr=class Ws extends $f{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new sv,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new hi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new hi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let a=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([c,s])=>{let i=Ws.BasisWorker.toString(),u=["/* constants */","let _EngineFormat = "+JSON.stringify(Ws.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Ws.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Ws.BasisFormat),"/* basis_transcoder.js */",c,"/* worker */",i.substring(i.indexOf("{")+1,i.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([u])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let x=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return x.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),x})}),wl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),wl++}return this.transcoderPending}load(t,n,o,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let c=new hi(this.manager);c.setResponseType("arraybuffer"),c.setWithCredentials(this.withCredentials),c.load(t,s=>{if(yl.has(s))return yl.get(s).promise.then(n).catch(a);this._createTexture(s).then(i=>n?n(i):null).catch(a)},o,a)}_createTextureFrom(t,n){let{faces:o,width:a,height:c,format:s,type:i,error:u,dfdFlags:x}=t;if(i==="error")return Promise.reject(u);let A;if(n.faceCount===6)A=new Jf(o,s,ao);else{let l=o[0].mipmaps;A=n.layerCount>1?new jf(l,a,c,n.layerCount,s,ao):new n0(l,a,c,s,ao)}return A.minFilter=o[0].mipmaps.length===1?Ht:si,A.magFilter=Ht,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Ph(n),A.premultiplyAlpha=!!(x&cv),A}async _createTexture(t,n={}){let o=hv(new Uint8Array(t));if(o.vkFormat!==uv)return gv(o);let a=n,c=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(s=>this._createTextureFrom(s.data,o));return yl.set(t,{promise:c}),c}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),wl--,this}};Xr.BasisFormat={ETC1S:0,UASTC_4x4:1};Xr.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Xr.EngineFormat={RGBAFormat:Bo,RGBA_ASTC_4x4_Format:kf,RGBA_BPTC_Format:Tf,RGBA_ETC2_EAC_Format:Rf,RGBA_PVRTC_4BPPV1_Format:Sf,RGBA_S3TC_DXT5_Format:If,RGB_ETC1_Format:Mf,RGB_ETC2_Format:Qf,RGB_PVRTC_4BPPV1_Format:Cf,RGBA_S3TC_DXT1_Format:Bf};Xr.BasisWorker=function(){let e,t,n,o=_EngineFormat,a=_TranscoderFormat,c=_BasisFormat;self.addEventListener("message",function(h){let y=h.data;switch(y.type){case"init":e=y.config,s(y.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:g,buffers:w,width:b,height:d,hasAlpha:r,format:v,dfdFlags:m}=i(y.buffer);self.postMessage({type:"transcode",id:y.id,faces:g,width:b,height:d,hasAlpha:r,format:v,dfdFlags:m},w)}catch(g){console.error(g),self.postMessage({type:"error",id:y.id,error:g.message})}});break}});function s(h){t=new Promise(y=>{n={wasmBinary:h,onRuntimeInitialized:y},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function i(h){let y=new n.KTX2File(new Uint8Array(h));function g(){y.close(),y.delete()}if(!y.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=y.isUASTC()?c.UASTC_4x4:c.ETC1S,b=y.getWidth(),d=y.getHeight(),r=y.getLayers()||1,v=y.getLevels(),m=y.getFaces(),E=y.getHasAlpha(),B=y.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=l(w,b,d,E);if(!b||!d||!v)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!y.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],Q=[];for(let R=0;R<m;R++){let M=[];for(let k=0;k<v;k++){let N=[],L,z;for(let T=0;T<r;T++){let D=y.getImageLevelInfo(k,T,R);R===0&&k===0&&T===0&&(D.origWidth%4!==0||D.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),v>1?(L=D.origWidth,z=D.origHeight):(L=D.width,z=D.height);let P=new Uint8Array(y.getImageTranscodedSizeInBytes(k,T,0,I));if(!y.transcodeImage(P,k,T,R,I,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(P)}let F=p(N);M.push({data:F,width:L,height:z}),Q.push(F.buffer)}S.push({mipmaps:M,width:b,height:d,format:C})}return g(),{faces:S,buffers:Q,width:b,height:d,hasAlpha:E,format:C,dfdFlags:B}}let u=[{if:"astcSupported",basisFormat:[c.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[c.ETC1S,c.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],x=u.sort(function(h,y){return h.priorityETC1S-y.priorityETC1S}),A=u.sort(function(h,y){return h.priorityUASTC-y.priorityUASTC});function l(h,y,g,w){let b,d,r=h===c.ETC1S?x:A;for(let v=0;v<r.length;v++){let m=r[v];if(e[m.if]&&m.basisFormat.includes(h)&&!(w&&m.transcoderFormat.length<2)&&!(m.needsPowerOfTwo&&!(f(y)&&f(g))))return b=m.transcoderFormat[w?1:0],d=m.engineFormat[w?1:0],{transcoderFormat:b,engineFormat:d}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=a.RGBA32,d=o.RGBAFormat,{transcoderFormat:b,engineFormat:d}}function f(h){return h<=2?!0:(h&h-1)===0&&h!==0}function p(h){if(h.length===1)return h[0];let y=0;for(let b=0;b<h.length;b++){let d=h[b];y+=d.byteLength}let g=new Uint8Array(y),w=0;for(let b=0;b<h.length;b++){let d=h[b];g.set(d,w),w+=d.byteLength}return g}};var pv=new Set([Bo,Zn,ha]),bl={[Fh]:Bo,[zh]:Bo,[Rh]:Bo,[kh]:Bo,[Lh]:Zn,[Dh]:Zn,[Mh]:Zn,[Qh]:Zn,[_h]:ha,[Th]:ha,[Sh]:ha,[Ch]:ha,[Nh]:o0,[Hh]:o0},Bl={[Fh]:Qr,[zh]:Ko,[Rh]:ao,[kh]:ao,[Lh]:Qr,[Dh]:Ko,[Mh]:ao,[Qh]:ao,[_h]:Qr,[Th]:Ko,[Sh]:ao,[Ch]:ao,[Nh]:ao,[Hh]:ao};async function gv(e){let{vkFormat:t}=e;if(bl[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Eh&&(El||(El=new Promise(async c=>{let s=new mv;await s.init(),c(s)})),n=await El);let o=[];for(let c=0;c<e.levels.length;c++){let s=Math.max(1,e.pixelWidth>>c),i=Math.max(1,e.pixelHeight>>c),u=e.pixelDepth?Math.max(1,e.pixelDepth>>c):0,x=e.levels[c],A;if(e.supercompressionScheme===iv)A=x.levelData;else if(e.supercompressionScheme===Eh)A=n.decode(x.levelData,x.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let l;Bl[t]===Qr?l=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Bl[t]===Ko?l=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):l=A,o.push({data:l,width:s,height:i,depth:u})}let a;if(pv.has(bl[t]))a=e.pixelDepth===0?new Ho(o[0].data,e.pixelWidth,e.pixelHeight):new Hf(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new n0(o,e.pixelWidth,e.pixelHeight)}return a.mipmaps=o,a.type=Bl[t],a.format=bl[t],a.colorSpace=Ph(e),a.needsUpdate=!0,Promise.resolve(a)}function Ph(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===fv?t.transferFunction===bh?fo:Df:t.colorPrimaries===Av?t.transferFunction===bh?zf:_f:t.colorPrimaries===lv?tr:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),tr)}var vr=e=>+(e/1048576).toFixed(1),wc="isola-visit";function Gh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function vv(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let c=a.geometry,s=0;for(let u of Object.values(c.attributes)){let x=u.isInterleavedBufferAttribute?u.data:u;t.has(x)||(t.add(x),s+=(u.isInterleavedBufferAttribute?x.stride*x.count:u.count*u.itemSize)*Gh(u))}c.index&&!t.has(c.index)&&(t.add(c.index),s+=c.index.count*Gh(c.index)),n+=s;let i=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[i]=(o[i]||0)+s}),{bytes:n,by:o}}function xv(e,t=[]){let n=new Set,o=0,a=[],c=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let i=s.image,u=i.width||0,x=i.height||0;if(!u||!x)return;let A=u*x*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=A,a.push({name:s.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:u,h:x,mb:vr(A)})};e.traverse(s=>{let i=s.material?[].concat(s.material):[];for(let u of i){for(let x of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(u[x]);if(u.uniforms)for(let x of Object.values(u.uniforms))c(x&&x.value)}});for(let s of t)c(s);return a.sort((s,i)=>i.mb-s.mb),{bytes:o,list:a}}function Uh(e){let{renderer:t,scene:n}=e,o=[],a=!1,c=null;try{let A=localStorage.getItem(wc);(A==="loading"||A==="ready")&&(c="died while "+A),localStorage.setItem(wc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(wc,"left")}catch{}});let s=null,i=-1e9,u=(A=!0)=>{let l=performance.now();(A||!s||l-i>1e4)&&(s={geo:vv(n),tex:xv(n,e.extraTextures||[])},i=l);let{geo:f,tex:p}=s,h=(e.targets?e.targets():[]).map(m=>({...m,mb:vr(m.w*m.h*m.bpp)})),y=+h.reduce((m,E)=>m+E.mb,0).toFixed(1),g=o.slice().sort((m,E)=>m-E),w=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,b=performance.memory?vr(performance.memory.usedJSHeapSize):null,d=e.load?e.load():{},r=m=>d[m]===void 0?null:Math.round(d[m]-d.t0),v=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[v.width,v.height],css:[innerWidth,innerHeight],geometryMB:vr(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((m,E)=>E[1]-m[1]).slice(0,12).map(([m,E])=>[m,vr(E)])),texturesMB:vr(p.bytes),textures:p.list.slice(0,12),targetsMB:y,targets:h,totalMB:+(vr(f.bytes)+vr(p.bytes)+y+(b||0)).toFixed(0),heapMB:b,frame:w,programs:(t.info.programs||[]).length,load:{fetched:r("fetched"),parsed:r("parsed"),meadow:r("meadow"),visited:r("visited"),ready:r("ready"),meadowFetched:r("meadowFetched"),meadowReady:r("meadowReady")},ready:a,lastVisit:c}};window.STATS=()=>u(!0);let x=null;if(e.overlay){x=document.createElement("pre"),x.id="stats",x.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(x);let A=()=>{let l=u(!1),f=l.tier||{};x.textContent=[`${l.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(wc,"ready")}catch{}},snapshot:u}}function Wh({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function c(p){let y=p.geometry.attributes.position;p.updateWorldMatrix(!0,!1);let g=new j,w=new vt().setFromObject(p),b={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let d=0;d<y.count;d++){g.fromBufferAttribute(y,d).applyMatrix4(p.matrixWorld);let r=Math.min(111,Math.max(0,Math.floor((g.x-b.x0)/b.cw))),m=Math.min(111,Math.max(0,Math.floor((g.z-b.z0)/b.ch)))*112+r;g.y>b.h[m]&&(b.h[m]=g.y)}for(let d=0;d<6;d++){let r=b.h.slice();for(let v=0;v<112;v++)for(let m=0;m<112;m++){let E=v*112+m;if(r[E]>-1e8)continue;let B=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=m+I,Q=v+C;if(S<0||Q<0||S>=112||Q>=112)continue;let R=r[Q*112+S];R>B&&(B=R)}B>-1e8&&(b.h[E]=B)}}for(let d=0;d<12544;d++)b.h[d]<-1e8&&(b.h[d]=0);a.grid=b}function s(p,h){let y=a.grid;if(!y)return 0;let g=(p-y.x0)/y.cw-.5,w=(h-y.z0)/y.ch-.5;if(g<-1||w<-1||g>y.N||w>y.N)return 0;let b=Math.min(y.N-2,Math.max(0,Math.floor(g))),d=Math.min(y.N-2,Math.max(0,Math.floor(w))),r=Math.min(1,Math.max(0,g-b)),v=Math.min(1,Math.max(0,w-d)),m=y.h,E=y.N,B=m[d*E+b]*(1-r)+m[d*E+b+1]*r,I=m[(d+1)*E+b]*(1-r)+m[(d+1)*E+b+1]*r;return B*(1-v)+I*v}let i=new j,u=new j;function x(p,h,y){p.updateWorldMatrix(!0,!1),p.geometry.computeBoundingBox();let g=new j;p.matrixWorld.decompose(new j,new Yt,g);let w=p.geometry.boundingBox.clone();w.min.x-=h/g.x,w.max.x+=h/g.x,w.min.y-=h/g.y,w.max.y+=h/g.y,w.min.z-=h/g.z,w.max.z+=h/g.z,a.boxes.push({mat:p.matrixWorld.clone(),inv:p.matrixWorld.clone().invert(),bb:w,tag:y})}function A(p,h){p.updateWorldMatrix(!0,!1);let y=p.geometry.attributes.position,g=new j,w=[],b=0,d=0,r=-1e9;for(let R=0;R<y.count;R+=Math.max(1,Math.floor(y.count/2e3)))g.fromBufferAttribute(y,R).applyMatrix4(p.matrixWorld),w.push([g.x,g.z]),b+=g.x,d+=g.z,r=Math.max(r,g.y);b/=w.length,d/=w.length;let v=0,m=0,E=0;for(let[R,M]of w)v+=(R-b)**2,m+=(R-b)*(M-d),E+=(M-d)**2;let B=.5*Math.atan2(2*m,v-E),I=Math.cos(B),C=Math.sin(B),S=1e9,Q=-1e9;for(let[R,M]of w){let k=(R-b)*I+(M-d)*C;S=Math.min(S,k),Q=Math.max(Q,k)}a.lines.push({ax:b+I*S,az:d+C*S,bx:b+I*Q,bz:d+C*Q,r:h,top:r+h})}function l(p,h){let y=p.dot(h);y<0&&p.addScaledVector(h,-y)}function f(p){let h=e.position;for(let w of a.boxes){if(i.copy(h).applyMatrix4(w.inv),!w.bb.containsPoint(i))continue;let b=[i.x-w.bb.min.x,w.bb.max.x-i.x,1/0,w.bb.max.y-i.y,i.z-w.bb.min.z,w.bb.max.z-i.z],d=0;for(let r=1;r<6;r++)b[r]<b[d]&&(d=r);d===0?i.x=w.bb.min.x:d===1?i.x=w.bb.max.x:d===3?i.y=w.bb.max.y:d===4?i.z=w.bb.min.z:i.z=w.bb.max.z,h.copy(i.applyMatrix4(w.mat)),p&&(u.set(d===0?-1:d===1?1:0,d===3?1:0,d===4?-1:d===5?1:0).transformDirection(w.mat),l(p,u))}for(let w of a.lines){if(h.y>w.top)continue;let b=w.bx-w.ax,d=w.bz-w.az,r=b*b+d*d||1,v=Math.min(1,Math.max(0,((h.x-w.ax)*b+(h.z-w.az)*d)/r)),m=h.x-(w.ax+v*b),E=h.z-(w.az+v*d),B=Math.hypot(m,E);if(B<w.r){let I=w.r/Math.max(B,1e-4);h.x=w.ax+v*b+m*I,h.z=w.az+v*d+E*I,p&&B>1e-4&&l(p,u.set(m/B,0,E/B))}}let y=a.trunk;if(y&&h.y<y.top){let w=h.x-y.x,b=h.z-y.z,d=Math.hypot(w,b);if(d<y.r){let r=y.r/Math.max(d,1e-4);h.x=y.x+w*r,h.z=y.z+b*r,p&&d>1e-4&&l(p,u.set(w/d,0,b/d))}}let g=Math.max(1.2,s(h.x,h.z)+a.eye);h.y<g&&(h.y=g,p&&p.y<0&&(p.y=0))}return{COLLIDE:a,groundY:s,registerBox:x,registerLine:A,buildGroundGrid:c,collideCamera:f}}function Oh({camera:e,controls:t,canvas:n,hud:o,stickEl:a,turnEl:c,collideCamera:s,fov0:i,touchFirst:u,onHeroKey:x,groundY:A=null,locked:l=()=>!1}){let f=o,p=0,h={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i};function y(){let z=new j;e.getWorldDirection(z),h.pitch=Math.asin(Ct.clamp(z.y,-1,1)),h.yaw=Math.atan2(-z.x,-z.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let g={f:0,r:0},w=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,f.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let d=z=>{z.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",z=>{if(!(l()||!h.on||z.button>1)&&(z.pointerType==="touch"&&b(),!h.drag)){h.drag=!0,h.dragId=z.pointerId,h.lastX=z.clientX,h.lastY=z.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(z.pointerId)}catch{}}}),addEventListener("pointermove",z=>{if(l()||!h.on||!h.drag||z.pointerId!==h.dragId)return;let F=z.pointerType==="touch"?.003:.0016,T=D=>Math.max(-150,Math.min(150,D));h.lookX-=T(z.clientX-h.lastX)*F,h.lookY-=T(z.clientY-h.lastY)*F,h.lastX=z.clientX,h.lastY=z.clientY}),addEventListener("pointerup",d),addEventListener("pointercancel",d),n.addEventListener("lostpointercapture",d),n.addEventListener("contextmenu",z=>{z.preventDefault(),h.drag&&d({pointerId:h.dragId})});let r=a.querySelector(".knob"),v={id:-1,cx:0,cy:0,R:40};function m(z){let F=z.clientX-v.cx,T=z.clientY-v.cy,D=Math.hypot(F,T),P=Math.min(D/v.R,1),G=D>0?F/D:0,_=D>0?T/D:0,H=P<.12?0:(P-.12)/.88;g.r=G*H,g.f=-_*H,r.style.transform=`translate(${(G*P*v.R).toFixed(1)}px, ${(_*P*v.R).toFixed(1)}px)`}function E(z){z&&z.pointerId!==v.id||(v.id=-1,g.f=g.r=0,a.classList.remove("live"),r.style.transform="")}a.addEventListener("pointerdown",z=>{if(l()||v.id>=0)return;b();let F=a.getBoundingClientRect();v.cx=F.left+F.width/2,v.cy=F.top+F.height/2,v.id=z.pointerId,a.classList.add("live");try{a.setPointerCapture(z.pointerId)}catch{}m(z),z.preventDefault()}),a.addEventListener("pointermove",z=>{z.pointerId===v.id&&m(z)}),a.addEventListener("pointerup",E),a.addEventListener("pointercancel",E),a.addEventListener("lostpointercapture",E),u&&b();function B(z){if(l())return;let T=z>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!L()?1:1-Math.exp(-z*14),D=h.lookX*T,P=h.lookY*T;h.lookX-=D,h.lookY-=P,h.yaw+=D,h.pitch=Ct.clamp(h.pitch+P,-1.25,1.25);let G=h.yaw,_=h.pitch,H=Math.cos(_),U=h.ground&&h.ground.update(e.position,z),W=!!(U&&U.walk),V=W?R.set(-Math.sin(G),0,-Math.cos(G)):R.set(-Math.sin(G)*H,Math.sin(_),-Math.cos(G)*H),X=M.set(Math.cos(G),0,-Math.sin(G)),q=k.set(0,0,0);S.w&&q.add(V),S.s&&q.sub(V),S.d&&q.add(X),S.a&&q.sub(X),(g.f||g.r)&&q.addScaledVector(V,g.f).addScaledVector(X,g.r);let Y=q.lengthSq()>0,oe=A?A(e.position.x,e.position.z):0,ce=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,fe=U?U.speed:18,ee=fe+(Math.min(fe,9)-fe)*ce;if(Y){let Z=q.length();q.multiplyScalar(ee*Math.min(Z,1)/Z)}let $=Y?4:6;if(Y&&(p+=z,p>=.65&&f.classList.add("used")),h.vel.lerp(q,1-Math.exp(-z*$)),!Y&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,z),W)h.ground.constrain(e.position,h.vel,z);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let Z=e.position.x-14.5,me=e.position.z,de=Math.hypot(Z,me);de>300&&(e.position.x=14.5+Z*300/de,e.position.z=me*300/de)}h.roll=0,e.rotation.set(_,G,0,"YXZ"),W||s(h.vel),t.target.copy(e.position).addScaledVector(V,60)}let I=new Set(["w","a","s","d"]);function C(z){return z instanceof Element&&!!z.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",z=>{if(l()||z.repeat||z.isComposing||z.metaKey||z.ctrlKey||z.altKey||C(z.target))return;let F=z.key.toLowerCase();if(F==="h"){h.ground?.guiding||x();return}I.has(F)&&(S[F]=!0,f.querySelector(`[data-key="${F}"]`).classList.add("held"),z.preventDefault())}),addEventListener("keyup",z=>{let F=z.key.toLowerCase();I.has(F)&&(S[F]=!1,f.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function Q(){for(let z in S)S[z]=!1;f.querySelectorAll(".held").forEach(z=>z.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),E()}addEventListener("blur",Q),addEventListener("focusin",z=>{C(z.target)&&Q()}),addEventListener("visibilitychange",()=>{document.hidden&&Q()});let R=new j,M=new j,k=new j;function N(z){if(l()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),M.set(-R.z,0,R.x);let F=Math.max(t.getDistance(),8)*.2*z;k.set(0,0,0),S.w&&k.addScaledVector(R,F),S.s&&k.addScaledVector(R,-F),S.d&&k.addScaledVector(M,F),S.a&&k.addScaledVector(M,-F),e.position.add(k),t.target.add(k);let T=t.target.x-14.5,D=t.target.z,P=Math.hypot(T,D);if(P>260){let G=260/P,_=new j(T*(G-1),0,D*(G-1));t.target.add(_),e.position.add(_)}}function L(){return S.w||S.a||S.s||S.d||!!(g.f||g.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:g,KEYS:S,syncFromCamera:y,fly:B,walk:N,releaseMovement:Q,enableTouch:b,active:L,get touchActive(){return w}}}function qh({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:c,onDprChange:s,light:i=!1,hooks:u={}}){let x=n||t.get("tier")==="phone"||i;x&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let A=k=>Math.min(k,i?1:x?1.5:2),l=A(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,p=f(),h=x?2e6:42e5,y=k=>{let N=innerWidth*innerHeight*k*k;return N>h?k*Math.sqrt(h/N):k},g={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:x?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,y(p)),s()}function d(k){p=k,b()}let r,v=!1;function m(){clearTimeout(r),v=!1,r=setTimeout(()=>{v=innerWidth>0&&innerHeight>0},100)}function E(){return v?(v=!1,b(),!0):!1}function B(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=A(devicePixelRatio),p=Math.min(f(),w),m(),B()},{once:!0})}B();function I(k){let N=[];if(k.dpr!==void 0){if(k.dpr>=p)return null;let L=w;w=k.dpr,d(Math.min(p,w)),N.push(()=>{w=L,d(Math.min(f(),w))})}if(k.mirror){let L=c();if(!L)return null;let z=L.width;L.setSize(k.mirror,k.mirror),N.push(()=>L.setSize(z,z))}if(k.shadow){let L=a.shadow;a.shadow=Math.min(a.shadow||4096,k.shadow),N.push(()=>{a.shadow=L})}if(k.mirrorHalf){let L=a.mirrorHalf;a.mirrorHalf=!0,N.push(()=>{a.mirrorHalf=L})}if(k.shadowHold){let L=a.shadowHold;a.shadowHold=!0,N.push(()=>{a.shadowHold=L})}if(k.kuwHalf&&u.kuwHalf){let L=u.kuwHalf(!0);N.push(()=>u.kuwHalf(L))}if(k.samples!==void 0&&u.samples){let L=u.samples(k.samples);N.push(()=>u.samples(L))}if(k.bladeNear!==void 0&&u.bladeNear){let L=u.bladeNear(k.bladeNear);N.push(()=>u.bladeNear(L))}return g.applied.push(k),console.info("tier: "+JSON.stringify(k)+" (late frames)"),()=>{for(let L of N)L();g.applied.splice(g.applied.lastIndexOf(k),1),console.info("tier: back from "+JSON.stringify(k))}}let C=2e3,S=1e4;function Q(k){return k.sort((N,L)=>N-L),k[Math.floor(k.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let k=[],N=0,L=performance.now(),z=F=>{let T=F-L;L=F,T>0&&T<200&&(k.push(T),N+=T),N>=C&&k.length>=30&&(g.period=Math.min(g.period,Q(k)),k.length=0,N=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(z)};requestAnimationFrame(F=>{L=F,requestAnimationFrame(z)})}function R(k,N,L=20){if(k>=200||(g.dts.push(k),g.span+=k,g.span<C||g.dts.length<30))return;let z=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,Q(z));let F=Math.max(1.5*g.period,L),T=0;for(let P of z)P>F&&T++;if(g.late=T/z.length,g.late>.2){if(g.calm=0,N-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let P=g.step++,G=I(g.ladder[P]);if(G){g.undo.push({i:P,undo:G}),g.lastDown=N;break}}return}g.calm=g.late<.02?g.calm+C:0;let D=g.undo[g.undo.length-1];g.calm<S||!D||(g.ups[D.i]||0)>=2||(g.undo.pop(),D.undo(),g.step=D.i,g.ups[D.i]=(g.ups[D.i]||0)+1,g.calm=0,g.lastStepUp=N)}return{memory:x,light:i,TIER:g,get dpr(){return p},fitDpr:y,applyDpr:d,tierApply:I,tierStep:R,wholeLadder:()=>{for(let k of g.ladder)I(k);g.step=g.ladder.length},requestResize:m,resizeForFrame:E,get resizePending(){return v}}}function Vh(e){let n=new Uint8Array(131072),o=30263;function a(l,f){let p=new Float32Array(l*f);for(let h=0;h<p.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,p[h]=o/4294967296-.5;return(h,y)=>{let g=h*l/256,w=y*f/256,b=Math.floor(g),d=Math.floor(w),r=g-b,v=w-d,m=E=>p[E*l+b]*(1-r)+p[E*l+(b+1)%l]*r;return m(d)*(1-v)+m((d+1)%f)*v}}let c=a(256,256),s=a(108,132),i=a(36,95),u=a(21,18),x=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let f=0;f<256;f++){let p=2*(l*256+f),h=i(f,l);n[p]=x(.54*c(f,l)+.67*s(f,l)+.38*h),n[p+1]=x(1.08*u(f,l)+.46*h)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Kh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Rr(2,2,{minFilter:Ht,magFilter:Ht,colorSpace:fo,samples:t});o.depthTexture=new Ai(2,2),o.depthTexture.type=bf;let a=new us,c=new Uf(-1,1,1,-1,0,1),s=new Ft({uniforms:{tPaper:{value:Vh(Ze)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uVStep:{value:new Ne},uFast:{value:0},uRes:{value:new Ne(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth, tPaper;
      uniform sampler2D tBox;
      uniform vec2 uVStep;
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
        float r = uRadius;
        vec3 mean[4]; vec3 sq[4]; float vr[4];
        for (int k = 0; k < 4; k++){ mean[k] = vec3(0.0); sq[k] = vec3(0.0); vr[k] = 0.0; }
        vec2 off[4];
        off[0] = vec2(-r, -r); off[1] = vec2(0.0, -r);
        off[2] = vec2(-r, 0.0); off[3] = vec2(0.0, 0.0);
        float n = (r + 1.0) * (r + 1.0);
        if (uMix > .001) {
        if (uFast > 0.5) {











          for (int side = 0; side < 2; side++){
            vec2 origin = vUv + vec2(side == 0 ? -2. : 2., -2.) * px;
            vec4 rows[10];
            for(int i=0;i<5;i++) rows[i]=texture2D(tBox,origin+float(i-2)*uVStep);
            int offset = uFast > 2.5 ? 5 : uFast > 1.5 ? 2 : 4;
            for(int i=0;i<5;i++){
              if(i+offset>=5) rows[i+offset]=texture2D(tBox,origin+vec2(0.,4.*px.y)+float(i-2)*uVStep);
            }
            for(int j=0;j<2;j++){
              int k=side+2*j;
              vec4 sumRow=vec4(0.);
              for(int i=0;i<5;i++) sumRow+=rows[i+j*offset];
              mean[k]=sumRow.rgb*.2;
              float a=sumRow.a;
              for(int i=0;i<5;i++){
                vec3 d=rows[i+j*offset].rgb-mean[k];
                a+=dot(d,d);
              }
              vr[k]=a*.2;
            }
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
        vec3 raw = texture2D(tDiffuse,vUv).rgb;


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
        float dz=texture2D(tDepth,vUv).r;
        float zLin=uNear*uFar/(uFar-dz*(uFar-uNear));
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
      }`});a.add(new Ce(new Fo(2,2),s));let i=n,u;function x(){let d=i?Ht:Mr,r={type:Ko,minFilter:d,magFilter:d,depthBuffer:!1,generateMipmaps:!1};u&&u.dispose(),u=new Rr(2,2,r)}x();let A=new Ft({glslVersion:Lf,uniforms:{tA:{value:null},uStep:{value:new Ne}},vertexShader:`varying vec2 vUv;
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
      }`}),l=new us;l.add(new Ce(new Fo(2,2),A));let f=(()=>{let d=e.getContext();return!!(d.getExtension("EXT_color_buffer_float")||d.getExtension("EXT_color_buffer_half_float"))})();f||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let d=e.getPixelRatio(),r=Math.floor(innerWidth*d),v=Math.floor(innerHeight*d);o.setSize(r,v);let m=i?.5:1;u.setSize(Math.ceil(r*m),Math.ceil(v*m)),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(r,v)}p();function h(d,r,v){s.uniforms.uNear.value=r.near,s.uniforms.uFar.value=r.far,e.setRenderTarget(o),e.render(d,r);let m=f&&!v.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(m){let E=A.uniforms;E.tA.value=o.texture,E.uStep.value.set(1/o.width,0),e.setRenderTarget(u),e.render(l,c),s.uniforms.tBox.value=u.texture,s.uniforms.uVStep.value.set(0,1/u.height)}s.uniforms.uFast.value=m?i?o.height%2?3:2:1:0,e.setRenderTarget(null),e.render(a,c)}async function y(d,r){let v=e.getRenderTarget();try{e.setRenderTarget(o);let m=e.compileAsync(d,r),E=f&&e.compileAsync(l,c);e.setRenderTarget(null);let B=e.compileAsync(a,c);await Promise.all([m,E,B])}finally{e.setRenderTarget(v)}}function g(d){o.samples!==d&&(o.samples=d,o.dispose())}function w(d){i!==!!d&&(i=!!d,x(),p())}return{material:s,resize:p,render:h,prepare:y,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:u.width,h:u.height,bpp:8}],setSamples:g,setKuwaharaHalf:w,get kuwaharaHalf(){return i},get samples(){return o.samples},get target(){return o}}}function Ec(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Yh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),c=Math.hypot(o,a);return c<=8?1:1-Ec(8,32,c)*(1-Ec(.06,.16,(t.y-.02)/c))}function jh(e,t,n,o){let a=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!a?.data||!c||t.y>10||t.y<.5)return n;let{width:s,height:i,data:u}=a,x=(t.x-c.x)*s/c.z-1,A=(t.z-c.y)*i/c.w-1;if(!(x>=-.5&&A>=-.5&&x<s-1&&A<i-1))return n;let l=Math.max(0,x),f=Math.max(0,A),p=Math.floor(l),h=Math.floor(f),y=l-p,g=f-h,w=4*(p+h*s)+3,b=w+4*s,d=u[w]+(u[w+4]-u[w])*y,r=u[b]+(u[b+4]-u[b])*y,v=8-(d+(r-d)*g)*(16/255),m=Ec(2.9,6.3,v)*(1-Ec(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*m}var Os=class e extends Ce{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new li;let o=this,a=n.color!==void 0?new lt(n.color):new lt(8355711),c=n.textureWidth||512,s=n.textureHeight||512,i=n.clipBias||0,u=n.shader||e.ReflectorShader,x=n.multisample!==void 0?n.multisample:4,A=new fi,l=new j,f=new j,p=new j,h=new rt,y=new j(0,0,-1),g=new pt,w=new j,b=new j,d=new pt,r=new rt,v=new rt,m=this.camera,E=new Rr(c,s,{samples:x,type:Ko}),B=new rt;this.projectionInverse=B,n.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=si,E.depthTexture=new Ai(c,s));let I=new Ft({name:u.name!==void 0?u.name:"unspecified",uniforms:Gf.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});I.uniforms.tDiffuse.value=E.texture,I.uniforms.color.value=a,I.uniforms.textureMatrix.value=r,this.material=I,this.onBeforeRender=function(C,S,Q){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),p.setFromMatrixPosition(Q.matrixWorld),h.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(h),w.subVectors(f,p),w.dot(l)>0))return;if(w.reflect(l).negate(),w.add(f),h.extractRotation(Q.matrixWorld),y.set(0,0,-1),y.applyMatrix4(h),y.add(p),b.subVectors(f,y),b.reflect(l).negate(),b.add(f),m.position.copy(w),o.holdAll){m.updateMatrixWorld(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(v),r.multiply(m.matrixWorldInverse),r.multiply(o.matrixWorld);return}if(m.up.set(0,1,0),m.up.applyMatrix4(h),m.up.reflect(l),m.lookAt(b),m.far=Q.far,m.updateMatrixWorld(),m.projectionMatrix.copy(Q.projectionMatrix),m.projectionMatrix.elements[8]*=-1,o.margin>1){let z=m.projectionMatrix.elements,F=o.margin;z[0]/=F,z[5]/=F,z[8]/=F,z[9]/=F}{let z=m.projectionMatrix.elements,F=z[14]/(z[10]-1),T=6e4;z[10]=-(T+F)/(T-F),z[14]=-2*T*F/(T-F)}v.copy(m.projectionMatrix),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(m.projectionMatrix),r.multiply(m.matrixWorldInverse),r.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(l,f),A.applyMatrix4(m.matrixWorldInverse),g.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let R=m.projectionMatrix;if(d.x=(Math.sign(g.x)+R.elements[8])/R.elements[0],d.y=(Math.sign(g.y)+R.elements[9])/R.elements[5],d.z=-1,d.w=(1+R.elements[10])/R.elements[14],g.multiplyScalar(2/g.dot(d)),R.elements[2]=g.x,R.elements[6]=g.y,R.elements[10]=g.z+1-i,R.elements[14]=g.w,o.holdTexture)return;B.copy(R).invert(),o.visible=!1;let M=C.getRenderTarget(),k=C.xr.enabled,N=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(E),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,m),C.xr.enabled=k,C.shadowMap.autoUpdate=N,C.setRenderTarget(M);let L=Q.viewport;L!==void 0&&C.state.viewport(L),o.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),o.material.dispose()}}};Os.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Jh(e){let t=null,n=!1,o=!1,a=!1,c=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=a=!1,c=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(i){t||i<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),c=i+(a?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Xh(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function $h({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:c,boatWaterline:s,sun:i,dev:u=[],ground:x=null,mirror:{MIRROR:A,MIRROR_KEEP:l,LOD:f,knobs:p,applyBladeLod:h,skip:y=[],leaf:g=null,holdFrame:w=null,lods:b=null}}){let d=new Os(new di(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});d.margin=o?1.12:1;{let N=e.getContext();!N.getExtension("EXT_color_buffer_float")&&!N.getExtension("EXT_color_buffer_half_float")&&(d.getRenderTarget().texture.type=ao)}d.rotation.x=-Math.PI/2,d.position.set(14.5,.02,0);let r=d.material;r.uniforms.uTime=a,Object.assign(r.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),r.uniforms.uBoatPointCount={value:0},r.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},r.uniforms.uBoatCenter={value:new Ne},s.then(N=>{yv(N).forEach((L,z)=>r.uniforms.uBoatPlanes.value[z].set(...L)),r.uniforms.uBoatCenter.value.set(...N.center),r.uniforms.uBoatPointCount.value=N.polygon.length}).catch(N=>console.error(N));let v=d.getRenderTarget(),m=Jh(e.getContext()),E=-1/0;Object.assign(r.uniforms,{tMirrorDepth:{value:v.depthTexture},uMirrorProjInv:{value:d.projectionInverse},uMirrorRad:{value:new Ne(1,1)},uMirrorSize:{value:new Ne(v.width,v.height)},uSoft:{value:new Ne(.008,1)}}),r.uniforms.uSun=i;let B=Array.from({length:6},()=>new pt(0,0,0,0));r.uniforms.uRip={value:B},r.uniforms.uGlitter={value:new pt(.1,.35,.1,.6)},Object.assign(r.uniforms,{uBoatAxis:wt.axis,uBoatHeave:wt.heave,uBoatRoll:wt.roll,uBoatPitch:wt.pitch}),r.uniforms.uCamF={value:new Ne(0,-1)},r.uniforms.uVfov={value:Ct.degToRad(t.fov)},r.uniforms.uCamPitch={value:0},x&&Object.assign(r.uniforms,x.uniforms,{uBedTile:mn.bed}),o&&(r.defines=Object.assign(r.defines||{},{CHEAP_WATER:""}));for(let N of u)r.defines=Object.assign(r.defines||{},{["WDEV_"+N.toUpperCase()]:""});d.updateMatrixWorld(!0),r.uniforms.uSeaWorldInverse={value:d.matrixWorld.clone().invert()},r.polygonOffset=!1,x&&(r.blending=xf,r.blendSrcAlpha=yf,r.blendDstAlpha=wf),r.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${x?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${x?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Ro.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,r.fragmentShader=`
    ${ko}
    ${x?`#define WATER_GROUND
`+qr+aA:""}
    ${e1}
    ${E0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ms}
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
          const float BOX = ${(2*Ro.half).toFixed(1)};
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
    }`;{let N=d.onBeforeRender,L=new Io,z=new rt,F=[];d.drawMirror=function(...D){if(p.noMirror)return;let P=p.mirrorHoldMode!=="texture";d.holdAll=C&&P,d.holdDirection=p.mirrorHoldMode==="direction",d.holdTexture=C&&!P;let G=()=>{N.apply(this,D);let U=d.camera.projectionMatrix.elements;r.uniforms.uMirrorRad.value.set(U[0]/2,U[5]/2),r.uniforms.uMirrorSize.value.set(v.width,v.height)};if(C){(!d.holdAll||d.holdDirection)&&G();return}S.copy(t.matrixWorld),Q.copy(t.projectionMatrix),E=performance.now(),b&&b.mirror(),A.value=1;let _=l.value;p.mirrorKeep===void 0&&(l.value=jh(x,t.position,_,o));let H=p.mirrorKeep===void 0?Yh(x,t.position):0;h(t,l.value,f.value>=.5,p.lodRangeOff,!0,H),g&&g.mirror();for(let U of y)F.push(U.visible),U.visible=!1;try{G()}finally{A.value=0,l.value=_;for(let U=y.length-1;U>=0;U--)y[U].visible=F.pop();g&&g.main(),b&&b.main(),h(t,1,f.value>=.5,p.lodRangeOff)}};let T=n.onAfterShadows;n.onAfterShadows=function(D,P,G){T&&T.apply(this,arguments),!(G!==t||!d.visible)&&(z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L.setFromProjectionMatrix(z),(!d.frustumCulled||L.intersectsObject(d))&&d.drawMirror(D,P,G))},d.onBeforeRender=function(D,P,G){G===t&&m.begin(performance.now())},d.onAfterRender=function(D,P,G){G===t&&m.end()}}d.renderOrder=1,n.add(d);let I=new j,C=!1,S=new rt,Q=new rt,R=()=>p.mirrorHold!==void 0&&p.mirrorHold!==null?!!p.mirrorHold:(p.mirrorHalf!==void 0?p.mirrorHalf:o)&&!p.mirrorEveryFrame&&!!(w?w():(M++&1)===1),M=0;function k(N,L,z=!1,F=null){let T=F?Math.hypot(N.position.x-F.x,N.position.z-F.z):1/0,D=z?0:Ct.smoothstep(T,3.2,6.4);L.value=d.position.y=.02+D*(g1(r.uniforms.uTime.value)-.02),d.updateMatrixWorld(),r.uniforms.uSeaWorldInverse.value.copy(d.matrixWorld).invert(),N.updateWorldMatrix(!0,!1);let P=S.equals(N.matrixWorld)&&Q.equals(N.projectionMatrix),G=m.update(P),_=performance.now()-E;p.mirrorHold!=null||p.mirrorEveryFrame||p.mirrorHalf===!1?C=R()&&(p.mirrorHold!=null||P):C=Xh(P,G,_,o,R()),!(C&&p.mirrorHoldMode!=="texture")&&(N.getWorldDirection(I),d.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),d.material.uniforms.uVfov.value=Ct.degToRad(N.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),d.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:d,updateCamera:k,ripples:B}}function yv({polygon:e,center:t}){return e.map(([n,o],a)=>{let[c,s]=e[(a+1)%e.length],i=Math.hypot(c-n,s-o);if(!i)return[0,0,1];let u=(s-o)/i,x=(n-c)/i;return[u,x,u*(n-t[0])+x*(o-t[1])]})}var Zh=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),Cl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Wo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in Cl);function Sl(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in Cl){let i=Cl[t],u=o.rows,x=o.ids,A=(l,f)=>u[x.getX(l)*20+i+f];return{count:x.count,getX:l=>A(l,0),getY:l=>A(l,1),getZ:l=>A(l,2)}}let a=e.attributes[t+"q"],c=e.userData.quantGpu&&e.userData.quantGpu[t];if(!a||!c)return null;let s=(i,u)=>c.c[u]+c.h[u]*a.getComponent(i,u);return{count:a.count,getX:i=>s(i,0),getY:i=>s(i,1),getZ:i=>s(i,2)}}var bc=new Map;async function em(e,t,n){let o=e.userData.treeTable,a=e.attributes._tree_id;if(!o||!a)return;let c=bc.get(o);if(!c){let s=t.getObjectByName(o),i=s&&(s.geometry||s.children[0]?.geometry);if(!i){console.warn("tree table missing: "+o);return}let u=g=>{let w=g==="_BROOT"?"position":g.toLowerCase(),b=i.attributes[w]||i.attributes[w+"q"],d=i.userData.quant&&i.userData.quant[g==="_BROOT"?"POSITION":g]||i.userData.quantGpu&&i.userData.quantGpu[w],r=b.isInterleavedBufferAttribute?b.data.array:b.array,v=r instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(m,E)=>v?d.c[E]+d.h[E]*b.getComponent(m,E):b.getComponent(m,E)}},x=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(u),A=x[0].count,l=new Float32Array(A*20);for(let g=0;g<A;g++){n&&!(g%2048)&&await n();let w=g*20;for(let b of x)for(let d=0;d<b.n;d++)l[w++]=b.get(g,d)}let f=1024,p=Math.ceil(A*5/f),h=new Float32Array(f*p*4);h.set(l.subarray(0,Math.min(l.length,f*p*4)));let y=new Ho(h,f,p,Bo,Qr);y.magFilter=y.minFilter=Mr,y.needsUpdate=!0,c={rows:l,tex:y,n:A,uniforms:{uTreeTab:{value:y},uTreeTabW:{value:f}}},bc.set(o,c),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${f}x${p} float texels`)}e.userData.treeRows={rows:c.rows,ids:a}}function tm(e,t){let n=e.userData.treeRows&&bc.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let a=0;a<n.n;a++)n.rows[a*20+19]=t[a],a*20+19<o.length&&(o[a*20+19]=t[a]);return n.tex.needsUpdate=!0,!0}var $r=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Ml(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...bc.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[a,c]of Object.entries(o)){let s=t[a];s&&(n["u"+c+"C"]={value:s.c.length===1?s.c[0]:new j(...s.c)},n["u"+c+"H"]={value:s.h.length===1?s.h[0]:new j(...s.h)})}return{__define:"TREE_Q",...n}}var Bc=.008333333333333333,Ql=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function om(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function rm(){return{remainder:0,trunk:om(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>om(.53+.3*Ql(t),.3+.12*Ql(t+9),.95+.35*Ql(t+3),2.2))}}function nm(e,t,n,o){let a=Math.hypot(...t),c=e.drag*a/(1+a*a/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=c*t[i]-s*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function am(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Bc;)nm(e.trunk,n,null,Bc),e.branches.forEach((a,c)=>nm(a,o[c],e.trunk.a,Bc)),e.remainder-=Bc}var qs={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var sm=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,im=`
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
`;function cm({wind:e,collide:t,treeDrop:n,names:o,build:a}){let c=null,s={base:3,height:17,cx:24,cz:3,tmp:new Ne,bbox:null,dynamics:rm(),uTrunk:{value:new Ne},uBranch:{value:Array.from({length:6},()=>new Ne)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ne},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let d=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let r=Array.from({length:6},(v,m)=>{let E=m*2.39996323;return b.at(this.cx+Math.cos(E)*this.uWidth.value*.3,this.base+this.height*(.42+m*.095),this.cz+Math.sin(E)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});am(this.dynamics,w,d,r),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((v,m)=>v.fromArray(this.dynamics.branches[m].d))}},i={centers:{value:qs.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:qs.radii.map(w=>new j(...w))},right:{value:new j(...qs.right)},depth:{value:new j(...qs.depth)}},u=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function x(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let b=performance.now(),d=w.image.width,r=w.image.height,v=document.createElement("canvas");v.width=d,v.height=r;let m=v.getContext("2d",{willReadFrequently:!0});m.drawImage(w.image,0,0);let E=m.getImageData(0,0,d,r),B=E.data,I=d*r,C=new Float32Array(I),S=0,Q=0,R=0,M=0;for(let F=0;F<I;F++){let T=B[F*4],D=B[F*4+1],P=B[F*4+2],G=(Math.max(T,D,P)-Math.min(T,D,P))/255,_=Math.min(Math.max((G-.05)/.07,0),1),H=_*_*(3-2*_);C[F]=H,H>.95&&(S+=T,Q+=D,R+=P,M++)}let k=S/Math.max(M,1),N=Q/Math.max(M,1),L=R/Math.max(M,1),z=228;for(let F=0;F<I;F++){let T=C[F],D=F*4;if(T<.5)B[D]=k,B[D+1]=N,B[D+2]=L;else if(T<1)for(let P=0;P<3;P++)B[D+P]=Math.min(255,Math.max(0,(B[D+P]-(1-T)*z)/T));B[D+3]=Math.round(T*255)}m.putImageData(E,0,0),w.image=v,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${I}, backdrop -> (${k|0},${N|0},${L|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new pt(0,0,1,1)}};{let w=Yr;A.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),c=new Promise((b,d)=>new Rn().load("./tree-crown-mask.png?v="+a,r=>{r.minFilter=Ht,r.magFilter=Ht,r.generateMipmaps=!1,r.wrapS=Qn,r.wrapT=Qn,r.colorSpace=tr,b(r)},void 0,d)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let d=document.createElement("canvas");d.width=d.height=1;let r=d.getContext("2d");r.fillStyle="rgb(255,128,0)",r.fillRect(0,0,1,1);let v=new ui(d);return v.colorSpace=tr,v})}let l=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,y=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function g(w,b,d,r=null,v=null){let m=null,E=null;if(w.traverse(te=>{if(!te.isMesh)return;let ye=te.material?.name||"";ye.includes(o.bark)&&Wo(te.geometry,"_sroot")?m=te:ye.includes(o.leaf)&&Wo(te.geometry,"_leaf_pivot")&&(E=te)}),!m||!E||!A.mask.value||!d)return null;let B=$r(m.geometry),I=$r(E.geometry);if(!B||!I)return null;let C=performance.now(),S=A.mask.value.image,Q=S.width,R=S.height,M=document.createElement("canvas");M.width=Q,M.height=R;let k=M.getContext("2d",{willReadFrequently:!0});k.drawImage(S,0,0);let N=k.getImageData(0,0,Q,R).data,L=A.box.value,z=s.uCentre.value,F=te=>Math.min(Math.max(te,0),1),T=(te,ye)=>{let ue=F((te-L.x)*L.z),ke=F((ye-L.y)*L.w),O=Math.min(Q-1,Math.floor(ue*Q)),Ae=Math.min(R-1,Math.floor((1-ke)*R));return N[(Ae*Q+O)*4]/255},D=(te,ye)=>{let ue=F((te-L.x)*L.z)*Q-.5,ke=(1-F((ye-L.y)*L.w))*R-.5,O=Math.floor(ue),Ae=Math.floor(ke),Be=ue-O,ie=ke-Ae,ve=(Re,Me)=>N[(Math.min(R-1,Math.max(0,Me))*Q+Math.min(Q-1,Math.max(0,Re)))*4]/255;return(ve(O,Ae)*(1-Be)+ve(O+1,Ae)*Be)*(1-ie)+(ve(O,Ae+1)*(1-Be)+ve(O+1,Ae+1)*Be)*ie},P=(te,ye,ue)=>{let ke=F((ue-te)/(ye-te));return ke*ke*(3-2*ke)},G=te=>te+(te-z.x)*.18,_=(te,ye)=>{let ue=ye-z.y,ke=1-P(-2,.5,te-z.x);return ye+(ue*.18+ue*.35*ke)},H=.25,U=2,W=L.x-1,V=L.y-1,X=z.y-8,q=Math.ceil(18/H),Y=Math.ceil(20/H),oe=Math.ceil(16/H),ce=new Uint8Array(q*Y*oe),fe=new Uint8Array(ce.length),ee=E.geometry.attributes._tree_id,$=new Uint32Array(d.n1);for(let te=0;te<ee.count;te+=3)$[ee.getX(te)]++;let Z=new Uint32Array(d.nu),me=0;for(let te=0;te<$.length;te++){if(v&&!(te%2048)&&await v(),!$[te]||r&&r(te))continue;let ye=te*20,ue=I[ye+18];if(ue>b)continue;let ke=I[ye+12],O=I[ye+13],Ae=G(ke);if(ue>b*P(.1,.35,T(Ae,O)))continue;let Be=d.unitOf1[te],ie=_(ke,I[ye+14]);Be===65535?me+=$[te]:Z[Be]+=$[te];let ve=Math.floor((Ae-W)/H),Re=Math.floor((O-V)/H),Me=Math.floor((ie-X)/H);if(ve>=0&&Re>=0&&Me>=0&&ve<q&&Re<Y&&Me<oe){let De=(Me*Y+Re)*q+ve;if(fe[De])continue;fe[De]=1}for(let De=-U;De<=U;De++)for(let Xe=-U;Xe<=U;Xe++)for(let qe=-U;qe<=U;qe++){if(De*De+Xe*Xe+qe*qe>U*U+1)continue;let et=ve+De,We=Re+Xe,Ve=Me+qe;et<0||We<0||Ve<0||et>=q||We>=Y||Ve>=oe||(ce[(Ve*Y+We)*q+et]|=De*De+Xe*Xe+qe*qe<2?3:1)}}let de=m.geometry.attributes.position,le=m.geometry.attributes._tree_id,ge=de.count,pe=new Float32Array(d.nu*3),Te=new Int16Array(d.nu).fill(-1);for(let te=0;te<ge;te++){let ye=le.getX(te),ue=d.unitOf0[ye];ue===65535||d.girth[ye]<=Te[ue]||(Te[ue]=d.girth[ye],pe[ue*3]=de.getX(te),pe[ue*3+1]=de.getY(te),pe[ue*3+2]=de.getZ(te))}let _e=(te,ye,ue,ke,O)=>{let Ae=Math.abs(B[te+6])>1;return Math.hypot(ue-(Ae?B[te+6]:pe[ye*3]),ke-(Ae?B[te+7]:pe[ye*3+1]),O-(Ae?B[te+8]:pe[ye*3+2]))},Le=new Float32Array(ge),ae=new Float32Array(d.nu),he=new Uint32Array(d.nu),ne=new Uint32Array(d.nu),re=new Uint8Array(d.nu),Ie=new Uint8Array(d.nu),Se=L.y+4.5;for(let te=0;te<ge;te++){v&&te%8192===0&&await v();let ye=le.getX(te),ue=d.unitOf0[ye];if(ue===65535)continue;let ke=ye*20,O=B[ke+11]>=.5;he[ue]++,Ie[ue]||(Ie[ue]=1,O&&B[ke+7]>Se&&D(B[ke+6],B[ke+7])<.4&&(re[ue]=1));let Ae=de.getX(te),Be=de.getY(te),ie=de.getZ(te);if(Be<Se)continue;let ve=G(Ae),Re=_(Ae,ie),Me=Math.floor((ve-W)/H),De=Math.floor((Be-V)/H),Xe=Math.floor((Re-X)/H),qe=Me>=0&&De>=0&&Xe>=0&&Me<q&&De<Y&&Xe<oe,et=qe?ce[(Xe*Y+De)*q+Me]:0,We=!et,Ve=Le[te]=_e(ke,ue,Ae,Be,ie);if(et>1&&Ve>ae[ue]&&(ae[ue]=Ve),T(ve,Be)<.45){ne[ue]++;continue}O&&We&&ne[ue]++}let Qe=new Float32Array(d.nu),He=new Uint32Array(d.nu).fill(4294967295);for(let te=0;te<d.n0;te++)d.unitOf0[te]!==65535&&(He[d.unitOf0[te]]=te*20);for(let te=0;te<d.nu;te++){let ye=He[te],ue=d.parent[te]===65535?4294967295:He[d.parent[te]];ye!==4294967295&&ue!==4294967295&&(Qe[te]=_e(ue,d.parent[te],B[ye+6],B[ye+7],B[ye+8]))}return{total:he,out:ne,rootOut:re,far:Le,leafy:ae,on:Qe,drawn:Z,drawnNone:me,ms:Math.round(performance.now()-C)}}return{Tree:s,TREE_VOLUME:i,CROWN:A,LEAF_CUTOUT:u,LEAF_SHAPE_DECL:l,BARK_DECL:f,BARK_SHAPE:h,LEAF_SHAPE:y,bleedLeafAtlas:x,judgeTwigs:g,BARK_GIRTH:p,ready:()=>c.then(w=>{A.mask.value=w})}}var zo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},Ic=["all","cross","off"],lm="cross",Ev=1314017364,bv=288;function fm(e){let t=new DataView(e);if(t.getUint32(0,!0)!==Ev)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),a=t.getUint32(16,!0),c=[0,1,2].map(p=>t.getFloat32(20+4*p,!0)),s=[0,1].map(p=>Array.from({length:8},(h,y)=>{let g=32+p*128+y*16;return[t.getUint32(g,!0),t.getFloat32(g+4,!0),t.getFloat32(g+8,!0),t.getFloat32(g+12,!0)]})),i=bv,u=p=>{let h=new Uint16Array(e,i,p);return i+=2*p,h},x=u(n),A=u(o),l=u(a),f=new Uint8Array(e,i,a);return i+=a,{n0:n,n1:o,nu:a,flat:c,samples:s,unitOf0:x,unitOf1:A,parent:l,flags:f,girth:new Uint8Array(e,i,n)}}function Am(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,a)=>e.samples[a].every(([c,s,i,u])=>Math.abs(o[c*20+6]-s)<.002&&Math.abs(o[c*20+7]-i)<.002&&Math.abs(o[c*20+8]-u)<.002))}function Bv(e,t,n,o=.5,a=5){let c=t==="all"?zo.ALL:t==="cross"?zo.CROSS:0,s=new Uint8Array(e.nu),i=x=>!!n&&(n.rootOut[x]||n.total[x]>0&&n.out[x]>o*n.total[x])&&(!n.drawn||n.drawn[x]<=a);for(let x=0;x<e.nu;x++)e.flags[x]&zo.SECONDARY||(s[x]=e.flags[x]&c||i(x)?1:0);let u=new Uint8Array(e.nu);for(let x=0;x<e.nu;x++)!(e.flags[x]&zo.SECONDARY)&&!s[x]&&e.parent[x]!==zo.NONE&&(u[e.parent[x]]=1);for(let x=0;x<e.nu;x++)e.flags[x]&zo.SECONDARY&&(s[x]=i(x)&&!u[x]?1:0);return s}function Iv(e,t,n,o=.3,a=25){if(!t?.far)return n;for(let c=0;c<e.nu;c++){let s=e.parent[c];!n[c]&&s!==zo.NONE&&t.drawn[c]<=a&&t.on[c]>t.leafy[s]+o&&(n[c]=1)}return n}function Cv(e,t,n,o){if(!t?.far)return null;let{far:a,on:c}=t,s=Float32Array.from(t.leafy),i=new Uint8Array(a.length);for(let u=0;u<e.nu;u++){let x=e.parent[u];!n[u]&&x!==zo.NONE&&t.leafy[u]>0&&c[u]>s[x]&&(s[x]=c[u])}for(let u=0;u<i.length;u++){let x=e.unitOf0[o[u]];x!==zo.NONE&&a[u]>s[x]+.05&&(i[u]=1)}return i}function Rl(e,t,n,o,a=null){let c=e,s=new c.constructor(c.length),i=0,u=A=>{let l=n[t[A]];return l!==zo.NONE&&o[l]===1},x=A=>a!==null&&a[c[A]]+a[c[A+1]]+a[c[A+2]]>0;for(let A=0;A<c.length;A+=3)!u(c[A])&&!u(c[A+1])&&!u(c[A+2])&&!x(A)&&(s[i++]=c[A],s[i++]=c[A+1],s[i++]=c[A+2]);return s.slice(0,i)}function um({data:e,bark:t,leaf:n,leafLod:o,leafRows:a,judge:c=()=>null,keepFull:s=!1}){let i=r=>{if(!r.isInterleavedBufferAttribute)return r.array;let v=new r.data.array.constructor(r.count);for(let m=0;m<r.count;m++)v[m]=r.getX(m);return v},u=i(t.geometry.attributes._tree_id),x=n?i(n.geometry.attributes._tree_id):null,A=t.userData.lod,l=t.geometry.index.constructor,f={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},p={bark:f.near.length/3,barkFar:f.far?f.far.length/3:0,leaf:f.leaf?f.leaf.length/3:0},h=null,y={},g=new Map,w=r=>g.has(r)?g.get(r):g.set(r,c(r)).get(r),b=r=>a[x[r]*20+18];if(s)for(let r of Ic)w(r);function d(r){if(r===h||!f)return y;let v=performance.now();h=r;let m=w(r),E=Iv(e,m,Bv(e,r,m)),B=r==="all"?zo.ALL:r==="cross"?zo.CROSS:0,I=Cv(e,m,E,u),C=new l(Rl(f.near,u,e.unitOf0,E,I),1),S=t.userData.lod;S?(S.near=C,f.far&&(S.far=new l(Rl(f.far,u,e.unitOf0,E,I),1)),t.geometry.setIndex(S.on==="far"&&S.far?S.far:S.near)):t.geometry.setIndex(C);let Q=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Rl(f.leaf,x,e.unitOf1,E),1)),Q=n.geometry.index.count/3,o&&o.attach(n,b,!0));let R=g.get("off")||m,M=R?R.drawnNone:0,k=M;if(R)for(let T=0;T<e.nu;T++)M+=R.drawn[T],E[T]||(k+=R.drawn[T]);let N=0,L=0,z=0,F=0;for(let T=0;T<e.nu;T++){if(e.flags[T]&zo.SECONDARY){F+=E[T];continue}N++,L+=E[T],E[T]&&!(e.flags[T]&B)&&z++}return Object.assign(y,{mode:r,shoots:N,shootsDropped:L,judged:z,secondariesDropped:F,bark:[p.bark,C.count/3],barkFar:S&&f.far?[p.barkFar,S.far.count/3]:null,leaf:n?[p.leaf,Q]:null,leavesDrawn:R?+(k/Math.max(M,1)).toFixed(3):null,ms:Math.round(performance.now()-v),judgeMs:m?m.ms:0}),s||(f=null),y}return{apply:d,get mode(){return h},out:y,stats:r=>g.get(r)||null}}var Cc=8;function dm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:Cc},()=>new pt(0,0,-1e4,0)),c={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new pt(1,1,-1,-1)}},s=-1e9,i=NaN,u=NaN,x=()=>{for(let l of a)l.set(0,0,-1e4,0);s=-1e9};function A(l,f){if(c.uPartNow.value=f,Math.hypot(l.x-i,l.z-u)>2.5&&x(),i=l.x,u=l.z,l.y-e(l.x,l.z)>2.6)a[0].w=0;else{if(f-s>t&&a[0].w>0&&Math.hypot(l.x-a[1].x,l.z-a[1].y)>.05){for(let h=Cc-1;h>1;h--)a[h].copy(a[h-1]);a[1].set(l.x,l.z,f,1),s=f}a[0].set(l.x,l.z,f,1)}let p=c.uPartBox.value;p.set(1e9,1e9,-1e9,-1e9);for(let h of a)h.w>0&&f-h.z<o&&(p.x=Math.min(p.x,h.x-n),p.y=Math.min(p.y,h.y-n),p.z=Math.max(p.z,h.x+n),p.w=Math.max(p.w,h.y+n))}return{uniforms:c,update:A,clear:x,on:c.uPartOn}}var hm=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Cc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Cc-1}; i++) {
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
`;function mm({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:c}){let s=new Ot,i={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new eA("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let p=f.shadow.camera;p.left=-Ro.half,p.right=Ro.half,p.top=Ro.half,p.bottom=-Ro.half,p.near=Ro.near,p.far=Ro.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let h=new ci;h.position.set(8,2,0),s.add(h),f.target=h,s.add(f),s.add(new Zf("#f4f2e8","#aeb492",.45)),i.light=f,u(.5)}function u(f){i.t=f;let p=(f-.5)*Math.PI*.85,h=i.base.clone().applyAxisAngle(new j(0,1,0),p);t.value.copy(h).negate(),i.light.position.copy(h.multiplyScalar(-420)).add(i.light.target.position)}function x(f){n.value=f?1:0,o.value=f?1:0,f?e.add(s):e.remove(s)}function A(){if(!i.light)return;let f=c.shadow||4096;if(f!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(f,f),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let p=4096/f;i.light.shadow.bias=-8e-5*p,i.light.shadow.normalBias=.055*p}}function l(){i.light&&(i.light.shadow.map&&(a.map.value=i.light.shadow.map.texture,a.matrix.value.copy(i.light.shadow.matrix),a.size.value.copy(i.light.shadow.mapSize)),a.on.value=s.parent===e&&i.light.shadow.map?1:0)}return{SUN:i,sunRig:s,placeSun:u,setLiveLight:x,updateShadowMapSize:A,updateShadowUniforms:l}}var Sc=e=>e.userData.castIndex||e.geometry.index;function pm({renderer:e,light:t,knobs:n}){let o=e.shadowMap,a=o.render,c=e.getContext(),s=new Ot,i=new WeakSet,u=new WeakMap,x=[],A=[],l=[],f=[],p=[],h=[],y=null,g=!0,w=[],b=new so,d=new j,r=new rt,v=new j,m=!0,E=null,B=2,I=.1,C=3;function S(H,U,W,V,X=!1){let q=H.geometry;if(!q||H.isInstancedMesh||H.isBatchedMesh||H.isSkinnedMesh||H.morphTargetInfluences||(!q.boundingSphere&&q.attributes.position?.array&&q.computeBoundingSphere(),!q.boundingSphere||!isFinite(q.boundingSphere.radius)||!U.camera.isOrthographicCamera))return null;b.copy(q.boundingSphere).applyMatrix4(H.matrixWorld);let Y=U.camera,oe=W*Y.zoom/(Y.right-Y.left),ce=V*Y.zoom/(Y.top-Y.bottom),fe=q.attributes._flower_root&&q.attributes.flowerWind?.normalized,ee=fe||X&&!H.customDepthMaterial?.52:B+I*b.radius,$,Z;if((fe||X)&&q.boundingBox&&!q.boundingBox.isEmpty()){r.multiplyMatrices(U.matrix,H.matrixWorld);let pe=r.elements;q.boundingBox.getCenter(d).applyMatrix4(r),q.boundingBox.getSize(v).multiplyScalar(.5),$=(Math.abs(pe[0])*v.x+Math.abs(pe[4])*v.y+Math.abs(pe[8])*v.z)*W+ee*oe,Z=(Math.abs(pe[1])*v.x+Math.abs(pe[5])*v.y+Math.abs(pe[9])*v.z)*V+ee*ce}else d.copy(b.center).applyMatrix4(U.matrix),$=(b.radius+ee)*oe,Z=(b.radius+ee)*ce;let me=Math.max(0,Math.floor(d.x*W-$)-C),de=Math.min(W,Math.ceil(d.x*W+$)+C),le=Math.max(0,Math.floor(d.y*V-Z)-C),ge=Math.min(V,Math.ceil(d.y*V+Z)+C);return isFinite(me+le+de+ge)?de>me&&ge>le?[me,le,de,ge]:[0,0,0,0]:null}let Q=H=>(H[2]-H[0])*(H[3]-H[1]);function R(H,U){H[0]=Math.min(H[0],U[0]),H[1]=Math.min(H[1],U[1]),H[2]=Math.max(H[2],U[2]),H[3]=Math.max(H[3],U[3])}function M(H,U){if(!w.length)return 0;if(w.length===1)return Q(w[0])/(H*U);let W=w[0].slice(),V=0;for(let X of w)R(W,X),V+=Q(X);return w.length>1&&Q(W)<=V&&(w.length=1,w[0]=W,V=Q(W)),V/(H*U)}let k={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},N=()=>{},L=H=>!!(H.userData.shadowDynamic||H.customDepthMaterial&&!H.userData.shadowStatic||H.isSkinnedMesh||H.morphTargetInfluences||i.has(H));function z(H){x.length=A.length=f.length=p.length=0;let U=t.shadow;p.push(U.mapSize.x,U.mapSize.y);for(let W of U.matrix.elements)p.push(W);H.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let V=u.get(W);if(V&&!i.has(W)&&!W.matrixWorld.equals(V.matrix)&&i.add(W),L(W)){f.push(W);return}x.push(W);let X=W.geometry,q=Array.isArray(W.material)?W.material:[W.material];V&&V.index!==Sc(W)&&A.push(W),p.push(W,X,X.drawRange.start,X.drawRange.count,W.frustumCulled,W.customDepthMaterial);for(let Y of q)p.push(Y,Y.visible,Y.side,Y.shadowSide,Y.alphaTest,Y.map,Y.alphaMap)}),k.staticCasters=x.length,k.dynamicCasters=f.length}let F=H=>H.isMesh&&!H.isInstancedMesh&&!H.isBatchedMesh&&!Array.isArray(H.material)&&!H.material.displacementMap&&(!H.customDepthMaterial||H.customDepthMaterial.userData.warped);function T(H,U,W){let V=null;for(let X of A){let q=X.userData.lod,Y=u.get(X).index,oe=Sc(X);if(!F(X)||!q||!q.far||!(Y===q.far&&oe===q.near||Y===q.near&&oe===q.far))return null;let ce=S(X,H,U,W,!0);if(!ce||!Q(ce))return null;V?R(V,ce):V=ce}return V&&Q(V)<.5*U*W?V:null}let D=()=>{if(p.length!==h.length)return!0;for(let H=0;H<p.length;H++)if(p[H]!==h[H])return!0;return!1},P=(H,U)=>{let W=new Rr(H,U,{minFilter:Mr,magFilter:Mr});return W.texture.name="sun.shadowCache",W},G=(H,U)=>{let W=e.info.render,V=W.triangles,X=W.calls;H(),U.tris=W.triangles-V,U.calls=W.calls-X};return o.render=function(H,U,W){let V=n.shadowCache===!1||this.type===pf;if(V&&y&&(y.dispose(),y=null,h.length=0),V||!this.enabled||!this.autoUpdate&&!this.needsUpdate||H.length!==1||H[0]!==t)return a.call(this,H,U,W);let X=t.shadow,q=X.mapSize.x,Y=X.mapSize.y,oe=e.getRenderTarget(),ce=e.getActiveCubeFace(),fe=e.getActiveMipmapLevel();if(X.map||(X.map=P(q,Y),X.map.texture.name=t.name+".shadowMap",X.camera.updateProjectionMatrix()),X.updateMatrices(t),(!y||y.width!==q||y.height!==Y)&&(y&&y.dispose(),y=P(q,Y),g=!0,k.reason="size"),z(U),D()&&(g=!0,k.reason=k.reason||"casters"),g||A.length){let le=g||n.shadowPartial===!1?null:T(X,q,Y);if(le){let[pe,Te,_e,Le]=le;y.scissor.set(pe,Te,_e-pe,Le-Te),y.scissorTest=!0;for(let ae of x){let he=F(ae)&&S(ae,X,q,Y,!0);he&&(he[0]>=_e||he[1]>=Le||he[2]<=pe||he[3]<=Te)&&l.push(ae)}}let ge=X.map;X.map=y;for(let pe of f)pe.castShadow=!1;for(let pe of l)pe.castShadow=!1;try{this.needsUpdate=!0,G(()=>a.call(this,H,U,W),k.build)}finally{for(let pe of f)pe.castShadow=!0;for(let pe of l)pe.castShadow=!0;l.length=0,X.map=ge,y.scissorTest=!1}for(let pe of x){let Te=u.get(pe);Te?(Te.matrix.copy(pe.matrixWorld),Te.index=Sc(pe)):u.set(pe,{matrix:pe.matrixWorld.clone(),index:Sc(pe)})}h.length=0;for(let pe of p)h.push(pe);g=!1,k.builds++,k.builtAt=performance.now(),k.lastReason=k.reason||"indices",k.reason="",le?w.push(le):m=!0}let ee=m||n.shadowPartial===!1||X.map!==E?1:M(q,Y),$=ee>.5;E=X.map,k.copied=$?1:ee,e.setRenderTarget(X.map);let Z=e.properties,me=e.state;if(me.setScissorTest(!1),me.bindFramebuffer(c.READ_FRAMEBUFFER,Z.get(y).__webglFramebuffer),me.bindFramebuffer(c.DRAW_FRAMEBUFFER,Z.get(X.map).__webglFramebuffer),$)c.blitFramebuffer(0,0,q,Y,0,0,q,Y,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let le of w)c.blitFramebuffer(le[0],le[1],le[2],le[3],le[0],le[1],le[2],le[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);me.bindFramebuffer(c.READ_FRAMEBUFFER,null),me.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),w.length=0,m=!1;for(let le of f){let ge=S(le,X,q,Y);if(!ge){m=!0;break}Q(ge)&&w.push(ge)}s.children=f;let de=e.clear;e.clear=N;try{this.needsUpdate=!0,G(()=>a.call(this,H,s,W),k.frame)}finally{e.clear=de,s.children=[]}e.setRenderTarget(oe,ce,fe),this.needsUpdate=!1},{stats:k,invalidate:(H="invalidate")=>{g=!0,k.reason=H},get cache(){return y}}}function gm(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,c=a[0]/o[0],s=a[4]/o[5];if(!(-a[8]+c*o[8]+s*o[9]>Math.abs(c)+Math.abs(s)))return!1;let u=0;for(let A of n.uBranch.value)u=Math.max(u,A.length());let x=5+2*n.uTrunk.value.length()+4*u;return a[12]>n.bbox.max.x+x}var vm={type:"change"},kl={type:"start"},xm={type:"end"},Mc=new ii,ym=new fi,Sv=Math.cos(70*Ct.DEG2RAD),Qc=class extends Ff{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cr.ROTATE,MIDDLE:Cr.DOLLY,RIGHT:Cr.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return i.phi},this.getAzimuthalAngle=function(){return i.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(O){O.addEventListener("keydown",ne),this._domElementKeyEvents=O},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ne),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(vm),o.update(),c=a.NONE},this.update=(function(){let O=new j,Ae=new Yt().setFromUnitVectors(t.up,new j(0,1,0)),Be=Ae.clone().invert(),ie=new j,ve=new Yt,Re=new j,Me=2*Math.PI;return function(Xe=null){let qe=o.object.position;O.copy(qe).sub(o.target),O.applyQuaternion(Ae),i.setFromVector3(O),o.autoRotate&&c===a.NONE&&Q(C(Xe)),o.enableDamping?(i.theta+=u.theta*o.dampingFactor,i.phi+=u.phi*o.dampingFactor):(i.theta+=u.theta,i.phi+=u.phi);let et=o.minAzimuthAngle,We=o.maxAzimuthAngle;isFinite(et)&&isFinite(We)&&(et<-Math.PI?et+=Me:et>Math.PI&&(et-=Me),We<-Math.PI?We+=Me:We>Math.PI&&(We-=Me),et<=We?i.theta=Math.max(et,Math.min(We,i.theta)):i.theta=i.theta>(et+We)/2?Math.max(et,i.theta):Math.min(We,i.theta)),i.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,i.phi)),i.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Ve=!1;if(o.zoomToCursor&&m||o.object.isOrthographicCamera)i.radius=T(i.radius);else{let ut=i.radius;i.radius=T(i.radius*x),Ve=ut!=i.radius}if(O.setFromSpherical(i),O.applyQuaternion(Be),qe.copy(o.target).add(O),o.object.lookAt(o.target),o.enableDamping===!0?(u.theta*=1-o.dampingFactor,u.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(u.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&m){let ut=null;if(o.object.isPerspectiveCamera){let dt=O.length();ut=T(dt*x);let no=dt-ut;o.object.position.addScaledVector(r,no),o.object.updateMatrixWorld(),Ve=!!no}else if(o.object.isOrthographicCamera){let dt=new j(v.x,v.y,0);dt.unproject(o.object);let no=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/x)),o.object.updateProjectionMatrix(),Ve=no!==o.object.zoom;let ro=new j(v.x,v.y,0);ro.unproject(o.object),o.object.position.sub(ro).add(dt),o.object.updateMatrixWorld(),ut=O.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ut!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ut).add(o.object.position):(Mc.origin.copy(o.object.position),Mc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(Mc.direction))<Sv?t.lookAt(o.target):(ym.setFromNormalAndCoplanarPoint(o.object.up,o.target),Mc.intersectPlane(ym,o.target))))}else if(o.object.isOrthographicCamera){let ut=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/x)),ut!==o.object.zoom&&(o.object.updateProjectionMatrix(),Ve=!0)}return x=1,m=!1,Ve||ie.distanceToSquared(o.object.position)>s||8*(1-ve.dot(o.object.quaternion))>s||Re.distanceToSquared(o.target)>s?(o.dispatchEvent(vm),ie.copy(o.object.position),ve.copy(o.object.quaternion),Re.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Se),o.domElement.removeEventListener("pointerdown",de),o.domElement.removeEventListener("pointercancel",ge),o.domElement.removeEventListener("wheel",_e),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",ge),o.domElement.getRootNode().removeEventListener("keydown",ae,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",ne),o._domElementKeyEvents=null)};let o=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=a.NONE,s=1e-6,i=new a0,u=new a0,x=1,A=new j,l=new Ne,f=new Ne,p=new Ne,h=new Ne,y=new Ne,g=new Ne,w=new Ne,b=new Ne,d=new Ne,r=new j,v=new Ne,m=!1,E=[],B={},I=!1;function C(O){return O!==null?2*Math.PI/60*o.autoRotateSpeed*O:2*Math.PI/60/60*o.autoRotateSpeed}function S(O){let Ae=Math.abs(O*.01);return Math.pow(.95,o.zoomSpeed*Ae)}function Q(O){u.theta-=O}function R(O){u.phi-=O}let M=(function(){let O=new j;return function(Be,ie){O.setFromMatrixColumn(ie,0),O.multiplyScalar(-Be),A.add(O)}})(),k=(function(){let O=new j;return function(Be,ie){o.screenSpacePanning===!0?O.setFromMatrixColumn(ie,1):(O.setFromMatrixColumn(ie,0),O.crossVectors(o.object.up,O)),O.multiplyScalar(Be),A.add(O)}})(),N=(function(){let O=new j;return function(Be,ie){let ve=o.domElement;if(o.object.isPerspectiveCamera){let Re=o.object.position;O.copy(Re).sub(o.target);let Me=O.length();Me*=Math.tan(o.object.fov/2*Math.PI/180),M(2*Be*Me/ve.clientHeight,o.object.matrix),k(2*ie*Me/ve.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(M(Be*(o.object.right-o.object.left)/o.object.zoom/ve.clientWidth,o.object.matrix),k(ie*(o.object.top-o.object.bottom)/o.object.zoom/ve.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function L(O){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?x/=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function z(O){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?x*=O:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(O,Ae){if(!o.zoomToCursor)return;m=!0;let Be=o.domElement.getBoundingClientRect(),ie=O-Be.left,ve=Ae-Be.top,Re=Be.width,Me=Be.height;v.x=ie/Re*2-1,v.y=-(ve/Me)*2+1,r.set(v.x,v.y,1).unproject(o.object).sub(o.object.position).normalize()}function T(O){return Math.max(o.minDistance,Math.min(o.maxDistance,O))}function D(O){l.set(O.clientX,O.clientY)}function P(O){F(O.clientX,O.clientX),w.set(O.clientX,O.clientY)}function G(O){h.set(O.clientX,O.clientY)}function _(O){f.set(O.clientX,O.clientY),p.subVectors(f,l).multiplyScalar(o.rotateSpeed);let Ae=o.domElement;Q(2*Math.PI*p.x/Ae.clientHeight),R(2*Math.PI*p.y/Ae.clientHeight),l.copy(f),o.update()}function H(O){b.set(O.clientX,O.clientY),d.subVectors(b,w),d.y>0?L(S(d.y)):d.y<0&&z(S(d.y)),w.copy(b),o.update()}function U(O){y.set(O.clientX,O.clientY),g.subVectors(y,h).multiplyScalar(o.panSpeed),N(g.x,g.y),h.copy(y),o.update()}function W(O){F(O.clientX,O.clientY),O.deltaY<0?z(S(O.deltaY)):O.deltaY>0&&L(S(O.deltaY)),o.update()}function V(O){let Ae=!1;switch(O.code){case o.keys.UP:O.ctrlKey||O.metaKey||O.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):N(0,o.keyPanSpeed),Ae=!0;break;case o.keys.BOTTOM:O.ctrlKey||O.metaKey||O.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):N(0,-o.keyPanSpeed),Ae=!0;break;case o.keys.LEFT:O.ctrlKey||O.metaKey||O.shiftKey?Q(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):N(o.keyPanSpeed,0),Ae=!0;break;case o.keys.RIGHT:O.ctrlKey||O.metaKey||O.shiftKey?Q(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):N(-o.keyPanSpeed,0),Ae=!0;break}Ae&&(O.preventDefault(),o.update())}function X(O){if(E.length===1)l.set(O.pageX,O.pageY);else{let Ae=ue(O),Be=.5*(O.pageX+Ae.x),ie=.5*(O.pageY+Ae.y);l.set(Be,ie)}}function q(O){if(E.length===1)h.set(O.pageX,O.pageY);else{let Ae=ue(O),Be=.5*(O.pageX+Ae.x),ie=.5*(O.pageY+Ae.y);h.set(Be,ie)}}function Y(O){let Ae=ue(O),Be=O.pageX-Ae.x,ie=O.pageY-Ae.y,ve=Math.sqrt(Be*Be+ie*ie);w.set(0,ve)}function oe(O){o.enableZoom&&Y(O),o.enablePan&&q(O)}function ce(O){o.enableZoom&&Y(O),o.enableRotate&&X(O)}function fe(O){if(E.length==1)f.set(O.pageX,O.pageY);else{let Be=ue(O),ie=.5*(O.pageX+Be.x),ve=.5*(O.pageY+Be.y);f.set(ie,ve)}p.subVectors(f,l).multiplyScalar(o.rotateSpeed);let Ae=o.domElement;Q(2*Math.PI*p.x/Ae.clientHeight),R(2*Math.PI*p.y/Ae.clientHeight),l.copy(f)}function ee(O){if(E.length===1)y.set(O.pageX,O.pageY);else{let Ae=ue(O),Be=.5*(O.pageX+Ae.x),ie=.5*(O.pageY+Ae.y);y.set(Be,ie)}g.subVectors(y,h).multiplyScalar(o.panSpeed),N(g.x,g.y),h.copy(y)}function $(O){let Ae=ue(O),Be=O.pageX-Ae.x,ie=O.pageY-Ae.y,ve=Math.sqrt(Be*Be+ie*ie);b.set(0,ve),d.set(0,Math.pow(b.y/w.y,o.zoomSpeed)),L(d.y),w.copy(b);let Re=(O.pageX+Ae.x)*.5,Me=(O.pageY+Ae.y)*.5;F(Re,Me)}function Z(O){o.enableZoom&&$(O),o.enablePan&&ee(O)}function me(O){o.enableZoom&&$(O),o.enableRotate&&fe(O)}function de(O){o.enabled!==!1&&(E.length===0&&(o.domElement.setPointerCapture(O.pointerId),o.domElement.addEventListener("pointermove",le),o.domElement.addEventListener("pointerup",ge)),!te(O)&&(Qe(O),O.pointerType==="touch"?re(O):pe(O)))}function le(O){o.enabled!==!1&&(O.pointerType==="touch"?Ie(O):Te(O))}function ge(O){switch(He(O),E.length){case 0:o.domElement.releasePointerCapture(O.pointerId),o.domElement.removeEventListener("pointermove",le),o.domElement.removeEventListener("pointerup",ge),o.dispatchEvent(xm),c=a.NONE;break;case 1:let Ae=E[0],Be=B[Ae];re({pointerId:Ae,pageX:Be.x,pageY:Be.y});break}}function pe(O){let Ae;switch(O.button){case 0:Ae=o.mouseButtons.LEFT;break;case 1:Ae=o.mouseButtons.MIDDLE;break;case 2:Ae=o.mouseButtons.RIGHT;break;default:Ae=-1}switch(Ae){case Cr.DOLLY:if(o.enableZoom===!1)return;P(O),c=a.DOLLY;break;case Cr.ROTATE:if(O.ctrlKey||O.metaKey||O.shiftKey){if(o.enablePan===!1)return;G(O),c=a.PAN}else{if(o.enableRotate===!1)return;D(O),c=a.ROTATE}break;case Cr.PAN:if(O.ctrlKey||O.metaKey||O.shiftKey){if(o.enableRotate===!1)return;D(O),c=a.ROTATE}else{if(o.enablePan===!1)return;G(O),c=a.PAN}break;default:c=a.NONE}c!==a.NONE&&o.dispatchEvent(kl)}function Te(O){switch(c){case a.ROTATE:if(o.enableRotate===!1)return;_(O);break;case a.DOLLY:if(o.enableZoom===!1)return;H(O);break;case a.PAN:if(o.enablePan===!1)return;U(O);break}}function _e(O){o.enabled===!1||o.enableZoom===!1||c!==a.NONE||(O.preventDefault(),o.dispatchEvent(kl),W(Le(O)),o.dispatchEvent(xm))}function Le(O){let Ae=O.deltaMode,Be={clientX:O.clientX,clientY:O.clientY,deltaY:O.deltaY};switch(Ae){case 1:Be.deltaY*=16;break;case 2:Be.deltaY*=100;break}return O.ctrlKey&&!I&&(Be.deltaY*=10),Be}function ae(O){O.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",he,{passive:!0,capture:!0}))}function he(O){O.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",he,{passive:!0,capture:!0}))}function ne(O){o.enabled===!1||o.enablePan===!1||V(O)}function re(O){switch(ye(O),E.length){case 1:switch(o.touches.ONE){case Sr.ROTATE:if(o.enableRotate===!1)return;X(O),c=a.TOUCH_ROTATE;break;case Sr.PAN:if(o.enablePan===!1)return;q(O),c=a.TOUCH_PAN;break;default:c=a.NONE}break;case 2:switch(o.touches.TWO){case Sr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;oe(O),c=a.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ce(O),c=a.TOUCH_DOLLY_ROTATE;break;default:c=a.NONE}break;default:c=a.NONE}c!==a.NONE&&o.dispatchEvent(kl)}function Ie(O){switch(ye(O),c){case a.TOUCH_ROTATE:if(o.enableRotate===!1)return;fe(O),o.update();break;case a.TOUCH_PAN:if(o.enablePan===!1)return;ee(O),o.update();break;case a.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(O),o.update();break;case a.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;me(O),o.update();break;default:c=a.NONE}}function Se(O){o.enabled!==!1&&O.preventDefault()}function Qe(O){E.push(O.pointerId)}function He(O){delete B[O.pointerId];for(let Ae=0;Ae<E.length;Ae++)if(E[Ae]==O.pointerId){E.splice(Ae,1);return}}function te(O){for(let Ae=0;Ae<E.length;Ae++)if(E[Ae]==O.pointerId)return!0;return!1}function ye(O){let Ae=B[O.pointerId];Ae===void 0&&(Ae=new Ne,B[O.pointerId]=Ae),Ae.set(O.pageX,O.pageY)}function ue(O){let Ae=O.pointerId===E[0]?E[1]:E[0];return B[Ae]}o.domElement.addEventListener("contextmenu",Se),o.domElement.addEventListener("pointerdown",de),o.domElement.addEventListener("pointercancel",ge),o.domElement.addEventListener("wheel",_e,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ae,{passive:!0,capture:!0}),this.update()}};var Mv=18/36;function Rc(e){return 2*Math.atan(Mv/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Rc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Tl=-.135;function Qv(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Tl+t*(-.2068-Tl))*n}var wm=.122,Kw={w:3840,h:1600,ax:3840*(.5-Tl),ay:1600*(.5+wm)};function Em({canvas:e}){let t=new li(Rc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:wm};function o(){t.setViewOffset(innerWidth,innerHeight,Qv(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let a=new j(3,4.45,120),c=new j(8,4.45,0);t.position.copy(a);let s=new Qc(t,e);s.target.copy(c),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let i=null,u=()=>{};function x(y){i=y.FLY,u=()=>y.syncFromCamera()}function A(y,g,w,b,d,r){return t.position.set(y,g,w),t.lookAt(b,d,r),u(),{eye:t.position.toArray(),yaw:i.yaw,pitch:i.pitch}}function l(y){if(i.on=y==="fly",i.on)s.update(),u(),s.enabled=!1;else{let w=new j;t.getWorldDirection(w),s.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=i.fov0,o(),s.enabled=!0,s.update()}let g=document.getElementById("c-cam");g&&g.value!==y&&(g.value=y)}function f(){s.enabled=!1,t.position.copy(a),s.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=i.fov0=Rc(t.aspect),o(),t.updateProjectionMatrix(),i.on=!0,u();let y=document.getElementById("c-cam");y&&(y.value="fly")}let p=1.33;function h(){f(),t.position.lerpVectors(c,a,p),s.target.copy(c)}return{camera:t,controls:s,heroFov:Rc,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:c,DEFAULT_PULLBACK:p,LOOKAT:A,setCamMode:l,restoreHero:f,restoreDefault:h,bindFly:x}}var kc=class{constructor({nx:t,ny:n,positions:o,pins:a}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let s of a)this.inv[s]=0;this.pins=a,this.constraints=[],this.accumulator=0,this.time=0;let c=(s,i,u)=>{let x=Math.hypot(...[0,1,2].map(A=>o[s*3+A]-o[i*3+A]));this.constraints.push({a:s,b:i,length:x,compliance:u,lambda:0})};for(let s=0;s<n;s++)for(let i=0;i<t;i++){let u=s*t+i;i+1<t&&c(u,u+1,1e-8),s+1<n&&c(u,u+t,1e-8),i+1<t&&s+1<n&&(c(u,u+t+1,5e-8),c(u+1,u+t,5e-8)),i+2<t&&c(u,u+2,2e-4),s+2<n&&c(u,u+2*t,2e-4)}this.tethers=[];for(let s=0;s<this.inv.length;s++){let i=a[0],u=1/0;for(let x of a){let A=Math.hypot(...[0,1,2].map(l=>o[s*3+l]-o[x*3+l]));A<u&&(u=A,i=x)}this.tethers.push({pin:i,length:u*1.015})}}step(t,n,o=-1/0){let a=.008333333333333333;for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=a;)this.substep(a,n,o),this.accumulator-=a}substep(t,n,o){let{x:a,previous:c,velocity:s,inv:i,rest:u}=this;c.set(a),this.time+=t;for(let x=0;x<i.length;x++){let A=x*3;if(!i[x]){for(let H=0;H<3;H++)a[A+H]=u[A+H],s[A+H]=0;continue}let l=Math.floor(x/this.nx),f=x%this.nx,p=(x-(f>0?1:0))*3,h=(x+(f+1<this.nx?1:0))*3,y=(x-(l>0?this.nx:0))*3,g=(x+(l+1<this.ny?this.nx:0))*3,w=c[h]-c[p],b=c[h+1]-c[p+1],d=c[h+2]-c[p+2],r=c[g]-c[y],v=c[g+1]-c[y+1],m=c[g+2]-c[y+2],E=b*m-d*v,B=d*r-w*m,I=w*v-b*r,C=Math.hypot(E,B,I)||1;E/=C,B/=C,I/=C;let S=n(c[A],c[A+1],c[A+2]),Q=S[0]-s[A],R=-s[A+1],M=S[1]-s[A+2],k=Q*E+R*B+M*I,N=Math.max(0,Math.min(1,(3.5-Math.hypot(...S))/1.5)),L=1+3*N*N*(3-2*N),z=Math.hypot(...S),F=u[A]*.72+u[A+2]*.61,T=N*Math.min(1.3,z*1.35)*(.72*Math.sin(this.time*2.6+F+u[A+1]*.65)+.28*Math.sin(this.time*4.3+F*1.7-u[A+1]*1.2)),D=k+T,P=Math.max(-28,Math.min(28,1.05*L*D*Math.abs(D))),G=(.06+.18*Math.min(10,Math.hypot(Q,R,M)))*(1+1.8*N),_=[P*E+G*(Q-k*E),P*B+G*(R-k*B)-9.81,P*I+G*(M-k*I)];for(let H=0;H<3;H++)s[A+H]=(s[A+H]+_[H]*t)*Math.exp(-.7*t),a[A+H]+=s[A+H]*t}for(let x of this.constraints)x.lambda=0;for(let x=0;x<28;x++){for(let A of this.constraints){let l=A.a*3,f=A.b*3,p=i[A.a],h=i[A.b];if(p+h===0)continue;let y=a[f]-a[l],g=a[f+1]-a[l+1],w=a[f+2]-a[l+2],b=Math.hypot(y,g,w)||1e-9,d=A.compliance/(t*t),r=(-(b-A.length)-d*A.lambda)/(p+h+d);A.lambda+=r;let v=r/b;a[l]-=p*v*y,a[l+1]-=p*v*g,a[l+2]-=p*v*w,a[f]+=h*v*y,a[f+1]+=h*v*g,a[f+2]+=h*v*w}for(let A=0;A<i.length;A++)if(i[A]){let l=A*3,{pin:f,length:p}=this.tethers[A],h=f*3,y=a[l]-u[h],g=a[l+1]-u[h+1],w=a[l+2]-u[h+2],b=Math.hypot(y,g,w);if(b>p){let d=p/b;a[l]=u[h]+y*d,a[l+1]=u[h+1]+g*d,a[l+2]=u[h+2]+w*d}a[l+1]=Math.max(a[l+1],o)}}for(let x=0;x<i.length;x++)if(i[x])for(let A=0;A<3;A++){let l=x*3+A;s[l]=(a[l]-c[l])/t}}maxStretch(){return Math.max(...this.constraints.filter(t=>t.compliance<1e-6).map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Rv(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),a=new Int32Array(4*o.length),c=new Float64Array(a.length),s=new Float64Array(o.length);for(let i=0;i<o.length;i++){let u=n[i];o[i]=u.id,s[i]=u.blend,a.set(u.keys,i*4),c.set(u.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:a,weights:c,blend:s}})}var kv=1/30;function bm(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let a=this.bind(o);for(;!a.next().done;);},async prepare(o,a){let c=this.bind(o),s=performance.now();for(;!c.next().done;)performance.now()-s<4||(await a(),s=performance.now())},*bind(o){let a=o.geometry,c=a.attributes.position,s=Float32Array.from(c.array),i=c.count;o.updateWorldMatrix(!0,!1);for(let k=0;k<i;k++)s[k*3+1]=-c.getZ(k),s[k*3+2]=c.getY(k);let u=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),x=new e.Vector3(1,0,0).transformDirection(u),A=new e.Vector3(x.z,0,-x.x),l=k=>.208+.12*k*k,f=new Uint8Array(i),p=Int32Array.from({length:i},(k,N)=>N),h=k=>{for(;p[k]!==k;)p[k]=p[p[k]],k=p[k];return k},y=(k,N)=>{f[k]&&f[N]&&(p[h(k)]=h(N))},g=new Map;for(let k=0;k<i;k++){k%2048||(yield);let N=s[k*3],L=s[k*3+2];if(f[k]=Math.abs(N)<.858&&L<l(N)-.012,!f[k])continue;let z=N>.704?1:0,F=Math.round(N*1e4),T=Math.round(s[k*3+1]*1e4),D=Math.round(L*1e4),P=Math.abs(F)<5e4&&Math.abs(T)<5e4&&Math.abs(D)<5e4?(((F+5e4)*100001+(T+5e4))*100001+(D+5e4))*2+z:`${F},${T},${D},${z}`;g.has(P)?y(k,g.get(P)):g.set(P,k)}let w=a.index?.array||Uint32Array.from({length:i},(k,N)=>N);for(let k=0;k<w.length;k+=3)for(let N=0;N<3;N++){!N&&!(k%6144)&&(yield);let L=w[k+N],z=w[k+(N+1)%3];s[L*3]>.704==s[z*3]>.704&&y(L,z)}let b=new Map;for(let k=0;k<i;k++){if(k%4096||(yield),!f[k])continue;let N=h(k);b.has(N)||b.set(N,[]),b.get(N).push(k)}let d=[...b.values()].filter(k=>k.length>150),r=.004,v=.003,m=new Map,E=new Uint8Array(i),B=(k,N,L)=>Math.abs(k)<5e4&&Math.abs(N)<5e4&&Math.abs(L)<5e4?((k+5e4)*100001+(N+5e4))*100001+(L+5e4):`${k},${N},${L}`,I=0;for(let k=0;k<d.length;k++)for(let N of d[k]){I++%1024||(yield),E[N]=1;let L=B(Math.floor(s[N*3]/r),Math.floor(s[N*3+1]/r),Math.floor(s[N*3+2]/r));m.has(L)||m.set(L,[]),m.get(L).push({id:N,garment:k})}for(let k=0;k<i;k++)if(f[k]&&!E[k]){I++%384||(yield);let N=s[k*3],L=s[k*3+1],z=s[k*3+2],F=Math.floor(N/r),T=Math.floor(L/r),D=Math.floor(z/r),P=-1,G=v*v;for(let _=-1;_<=1;_++)for(let H=-1;H<=1;H++)for(let U=-1;U<=1;U++)for(let W of m.get(B(F+_,T+H,D+U))||[]){let V=W.id*3,X=N-s[V],q=L-s[V+1],Y=z-s[V+2],oe=X*X+q*q+Y*Y;oe<G&&(G=oe,P=W.garment)}P>=0&&d[P].push(k)}yield,J0(o),a.computeBoundingSphere(),o.boundingSphere=a.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(i).fill(-1);d.forEach((k,N)=>{for(let L of k)C[L]=N});let S=this.line=VA(a,k=>C[k]>=0);a.index&&a.setIndex(S.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let Q=[];for(let k of d){let N=1/0,L=-1/0,z=1/0;for(let W of k)N=Math.min(N,s[W*3]),L=Math.max(L,s[W*3]),z=Math.min(z,s[W*3+2]);let F=u.getMaxScaleOnAxis(),T=(L-N)*F,D=Math.max(5,Math.ceil(T/.09)+1),P=Math.max(5,Math.ceil((l((N+L)/2)-z)*F/.09)+1),G=[],_=new e.Vector3;for(let W=0;W<P;W++)for(let V=0;V<D;V++){let X=N+(L-N)*V/(D-1),q=W/(P-1);_.set(X,0,l(X)+(z-l(X))*q).applyMatrix4(u),G.push(..._.toArray())}let H=new kc({nx:D,ny:P,positions:G,pins:[0,D-1]}),U=[];for(let W of k){I++%1024||(yield);let V=s[W*3],X=s[W*3+2],q=Math.max(0,Math.min(D-1.00001,(V-N)/(L-N)*(D-1))),Y=Math.max(0,Math.min(P-1.00001,(l(V)-X)/(l(V)-z)*(P-1))),oe=Math.floor(q),ce=Math.floor(Y),fe=q-oe,ee=Y-ce,$=[ce*D+oe,ce*D+oe+1,(ce+1)*D+oe,(ce+1)*D+oe+1],Z=[(1-fe)*(1-ee),fe*(1-ee),(1-fe)*ee,fe*ee],me=(l(V)-X)*F,de=Math.min(1,Math.max(0,(me-.03)/.09));U.push({id:W,keys:$,weights:Z,blend:de})}this.garments.push({patch:H,binding:U,normal:A}),Q.push({ids:k,w:(L-N)*F,x:(N+L)/2,at:W=>[(s[W*3]-N)*F,(l(s[W*3])-s[W*3+2])*F]})}yield;let R=GA(i,Q.sort((k,N)=>k.x-N.x)),M=Q.map(k=>{let N=Math.ceil(k.w*100)+1,L=new Float64Array(N),z=new Uint16Array(N);for(let F of k.ids)if(R[F*4+1]<900){let D=Math.min(N-1,Math.floor(R[F*4]/100));L[D]+=R[F*4+2],z[D]++}return F=>{let T=F*100-.5,D=Math.floor(T),P=G=>{for(let _=0;_<9;_++)for(let H of[G-_,G+_])if(H>=0&&H<N&&z[H])return L[H]/z[H];return 0};return P(D)+(P(D+1)-P(D))*(T-D)}});for(let k of S.strays){let N=-1,L=null,z=.1;Q.forEach((F,T)=>{let D=F.at(k),P=Math.max(-D[0],D[0]-F.w,0);(P<z||P===z&&N>=0&&F.w<Q[N].w)&&(z=P,N=T,L=[Math.min(F.w,Math.max(0,D[0])),Math.max(0,D[1])])}),N>=0&&(R[k*4]=L[0]*1e4,R[k*4+1]=L[1]*1e4,R[k*4+2]=M[N](L[0]),R[k*4+3]=N+2)}a.setAttribute("aCloth",new e.BufferAttribute(R,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((k,N)=>k+N.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let a;try{a=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let c=this.mesh.geometry,s=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(A,l)=>l);a.onmessage=A=>{let l=A.data;if(l.type==="ready"){this.affected=l.affected,this.normal.array.set(l.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(l.type==="result"){let f=new Float32Array(l.data),p=this.affected.length*6;if(!this.to)this.from=new Float32Array(p),this.to=new Float32Array(p),this.from.set(f);else{let g=this.from,w=this.to,b=this.alpha;for(let d=0;d<p;d++)g[d]+=(w[d]-g[d])*b}let h=performance.now(),y=this.lastResultAt?(h-this.lastResultAt)/1e3:0;this.lastResultAt=h,this.to.set(f),this.alpha=0,this.blendDt=Math.max(l.dt||0,Math.min(y,.25),.001),this.buffer=l.data,this.inFlight=!1,this.lastMaxStretch=l.maxStretch}},a.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),u=Rv(this),x=[s.buffer,i.buffer];for(let A of u)x.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);a.postMessage({type:"init",rest:i,index:s,garments:u,dir:o.dir,top:o.top},x),this.worker=a,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){if(this.pendingDt=Math.min(this.pendingDt+o,kv),this.workerReady&&!this.inFlight){let[s,i]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:s,adv:i,buffer:u},u?[u]:[]),this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),this.seen&&!this.seen())return;let s=this.from,i=this.to,u=this.alpha,x=this.position.array,A=this.normal.array,l=this.affected;for(let f=0;f<l.length;f++){let p=l[f]*3,h=f*6;x[p]=s[h]+(i[h]-s[h])*u,x[p+1]=s[h+1]+(i[h+1]-s[h+1])*u,x[p+2]=s[h+2]+(i[h+2]-s[h+2])*u;let y=s[h+3]+(i[h+3]-s[h+3])*u,g=s[h+4]+(i[h+4]-s[h+4])*u,w=s[h+5]+(i[h+5]-s[h+5])*u,b=Math.sqrt(y*y+g*g+w*w)||1;A[p]=y/b,A[p+1]=g/b,A[p+2]=w/b}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,c=this.normal.array;for(let{patch:s,binding:i}of this.garments){s.step(o,t);for(let{id:u,keys:x,weights:A,blend:l}of i)for(let f=0;f<3;f++){let p=0;for(let h=0;h<4;h++)p+=(s.x[x[h]*3+f]-s.rest[x[h]*3+f])*A[h];a[u*3+f]=this.rest[u*3+f]+p*l,c[u*3+f]=this.restNormal[u*3+f]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}}}function Bm({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8}},c=e;function s(w,b){let d=Math.sin(w*127.1+b*311.7)*43758.5453;return d-Math.floor(d)}let i=new Float64Array(256*6).fill(NaN);function u(w,b,d){i[w]=b,i[w+1]=d,i[w+2]=s(b,d),i[w+3]=s(b+1,d),i[w+4]=s(b,d+1),i[w+5]=s(b+1,d+1)}function x(w,b){let d=Math.floor(w),r=Math.floor(b),v=w-d,m=b-r;v=v*v*(3-2*v),m=m*m*(3-2*m);let E=((r&15)*16+(d&15))*6;(i[E]!==d||i[E+1]!==r)&&u(E,d,r);let B=i[E+2],I=i[E+3],C=i[E+4],S=i[E+5];return(B*(1-v)+I*v)*(1-m)+(C*(1-v)+S*v)*m}let A=Nf.toHalfFloat;function l(){let w=0,b=0;for(;w===0;)w=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*b)}let f={x:NaN,y:NaN,z:NaN},p={dir:new Ne(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let d=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+d*Math.sqrt(w)*l(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,a.spd.value=this.U},at(w,b,d,r){return f.x=w,f.y=b,f.z=d,this.atPoint(f,r)},atPoint({x:w,y:b,z:d},r){let v=this.dir,m=w*v.x+d*v.y-this.adv,E=-w*v.y+d*v.x,B=x(m*.04,E*.1),I=x(m*.17+7.3,E*.24-3.1),C=.45+1*B+.35*(I-.5),S=.55+.45*Math.min(Math.max((b-c+.4)/5,0),1),Q=this.U*C*S,R=(I-.5)*.45,M=Math.cos(R),k=Math.sin(R);return r.x=Q*(v.x*M-v.y*k),r.y=Q*(v.x*k+v.y*M),r}},h={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new Ne,uMin:{value:new Ne},uSize:{value:new Ne(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let d=0;d<this.H;d++)for(let r=0;r<this.W;r++)this.w0[d*this.W+r]=2*Math.PI*(1.15+.09*(x(r*.11,d*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new Ho(this.data,this.W,this.H,Bo,Ko),this.tex.minFilter=this.tex.magFilter=Ht,this.tex.wrapS=this.tex.wrapT=Qn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:b,H:d,d:r,v,w0:m,data:E,tmp:B}=this,I=this.uSize.value.x/b,C=this.uSize.value.y/d,S=this.uMin.value.x,Q=this.uMin.value.y,R=.38,M=.7,k=.16,N=3;f.y=c+.4;for(let L=0;L<d;L++){f.z=Q+(L+.5)*C;for(let z=0;z<b;z++){let F=L*b+z,T=F*2;f.x=S+(z+.5)*I,p.atPoint(f,B);let D=Math.sqrt(B.x*B.x+B.y*B.y),P=m[F],G=z>0?T-2:T,_=z<b-1?T+2:T,H=L>0?T-2*b:T,U=L<d-1?T+2*b:T,W=r[G]+r[_]+r[H]+r[U]-4*r[T],V=r[G+1]+r[_+1]+r[H+1]+r[U+1]-4*r[T+1],X=M*D*B.x-P*P*r[T]-2*R*P*v[T]+N*W,q=M*D*B.y-P*P*r[T+1]-2*R*P*v[T+1]+N*V;v[T]+=X*w,v[T+1]+=q*w,r[T]+=v[T]*w,r[T+1]+=v[T+1]*w;let Y=Math.sqrt(r[T]*r[T]+r[T+1]*r[T+1]);Y>k&&(r[T]*=k/Y,r[T+1]*=k/Y),E[F*4]=A(r[T]),E[F*4+1]=A(r[T+1]),E[F*4+2]=A(D)}}this.tex.needsUpdate=!0}},y=new Ne,g=bm(Ze,(w,b,d)=>(p.at(w,b,d,y),[y.x,y.y]),n?null:{url:t,dir:p.dir.toArray(),top:c,state:()=>[p.U,p.adv]});return{WIND:a,Wind:p,Grass:h,Cloth:g}}function Im({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),c=-1,s=0,i=0,u=0,x="loading",A=p=>{if(!Number.isFinite(p))return;s=Math.max(s,Math.min(1,p));let h=s===1?100:Math.min(99,Math.round(s*100));h!==c&&(c=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),a&&(a.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},l=p=>{Number.isFinite(p)&&(i=Math.max(i,p),A(i))},f=p=>{clearInterval(u),u=setInterval(()=>{if(s>=p-5e-4){clearInterval(u);return}A(Math.max(i,s+(p-s)*.08))},120)};return A(.02),e(p=>{if(p.type==="progress"&&p.total)l(.02+.43*Math.min(1,p.loaded/p.total));else if(p.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[p.stage];h&&typeof p.frac=="number"?(clearInterval(u),l(h[0]+(h[1]-h[0])*Math.min(1,p.frac))):h&&(l(h[0]),f(p.stage==="warming"?.855:h[1]))}else p.type==="ready"&&(clearInterval(u),l(1))}),addEventListener("message",p=>{p.origin!==location.origin||p.source!==window.parent||!p.data||x==="done"||p.data.isola==="progress"&&typeof p.data.f=="number"&&l(Math.min(.99,p.data.f))}),{ready(){x!=="done"&&(x="done",clearInterval(u),t())},get state(){return x}}}var Tv=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Cm=e=>Math.atan2(Math.sin(e),Math.cos(e)),Sm=1.9;function Mm({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:c,onChange:s,enabled:i}){let u={eye:.62,yawOff:null,pitch:.035},x=()=>{if(u.yawOff!==null)return u.yawOff;let D=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*D*D*(3-2*D)},A=null,l=[],f="free",p=null,h=new tA,y=new Ne,g=new j;function w(D){D.updateWorldMatrix(!0,!1);let P=D.geometry;P.boundingBox||P.computeBoundingBox();let G=P.boundingBox.clone(),_=P.attributes.position,H=-1/0,U=new j,W=(G.max.x-G.min.x)*.2,V=(G.min.z+G.max.z)/2;if(_&&_.array)for(let oe=0;oe<_.count;oe++)U.fromBufferAttribute(_,oe),Math.abs(U.x)<W&&U.z>V&&U.y>H&&(H=U.y);Number.isFinite(H)||(H=G.min.y+(G.max.y-G.min.y)*.4);let X=D.matrixWorld.clone(),q=new j(0,H,V+(G.max.z-V)*.15).applyMatrix4(X),Y=new j().setFromMatrixColumn(X,2);Y.y=0,Y.normalize(),A={mat:X,inv:X.clone().invert(),bb:G,seat:q,fwd:Y}}function b(D,P=0){D.updateWorldMatrix(!0,!1);let G=D.geometry;G.boundingBox||G.computeBoundingBox();let _=G.boundingBox.clone();P&&_.expandByScalar(-P),l.push({inv:D.matrixWorld.clone().invert(),bb:_})}let d=new j,r=new j,v=new vt,m=new ii,E=new j;function B(D,P,G,_,H){if(d.copy(G.origin).applyMatrix4(D),r.copy(G.direction).transformDirection(D),v.copy(P),_){let U=new j().setFromMatrixColumn(H,0).length(),W=new j().setFromMatrixColumn(H,1).length(),V=new j().setFromMatrixColumn(H,2).length();v.min.x-=_/U,v.max.x+=_/U,v.min.y-=_/W,v.max.y+=_/W,v.min.z-=_/V,v.max.z+=_/V}return m.set(d,r),m.intersectBox(v,E)?E.applyMatrix4(D.clone().invert()).distanceTo(G.origin):1/0}function I(D,P,G){if(!A||!i())return!1;let _=t.getBoundingClientRect();y.set((D-_.left)/_.width*2-1,-((P-_.top)/_.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(y,e);let H=h.ray,U=A.seat.distanceTo(H.origin),W=_.height/2/Math.tan(e.fov*Math.PI/360),V=Math.max(.05,(G?14:4)*U/W),X=B(A.inv,A.bb,H,V,A.mat);if(!Number.isFinite(X))return!1;for(let q of l)if(B(q.inv,q.bb,H,0,null)<X-.3)return!1;if(c()){let q=c(),Y=H.origin.x-q.x,oe=H.origin.z-q.z,ce=H.direction.x,fe=H.direction.z,ee=ce*ce+fe*fe,$=2*(Y*ce+oe*fe),Z=Y*Y+oe*oe-.6*.6,me=$*$-4*ee*Z;if(ee>1e-9&&me>0){let de=(-$-Math.sqrt(me))/(2*ee);if(de>0&&de<X-.3&&H.origin.y+H.direction.y*de<q.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(g.set(0,u.eye,0)),yaw:Cm(Math.atan2(-A.fwd.x,-A.fwd.z)+x()),pitch:u.pitch}}function S(){let D=g.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),P=A.seat.clone().applyMatrix4(A.inv),G=D.clone().transformDirection(A.inv),_=new j;A.mat.decompose(new j,new Yt,_);let H=1/0;for(let V of["x","z"])Math.abs(G[V])>1e-6&&(H=Math.min(H,((G[V]>0?A.bb.max[V]+Sm/_[V]:A.bb.min[V]-Sm/_[V])-P[V])/G[V]));let U=P.addScaledVector(G,H).applyMatrix4(A.mat).addScaledVector(D,.35),W=c();if(W){let V=U.x-W.x,X=U.z-W.z,q=Math.hypot(V,X);if(q<W.r+.2){let Y=(W.r+.2)/Math.max(q,.001);U.x=W.x+V*Y,U.z=W.z+X*Y}}return U.y=Math.max(1.2,a(U.x,U.z)+1.8),{pos:U,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function Q(D,P,G){p={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:D,t:0,T:P,next:G,lift:G==="seated"?Math.min(3,e.position.distanceTo(D.pos)*.06):0}}function R(D){if(!A||f==="in"||f==="seated")return;let P=C(),G=e.position.distanceTo(P.pos);f="in",s(!0),Q(P,D?0:Math.min(4.2,1.5+G/45),"seated"),D&&k(0)}function M(){f!=="seated"&&f!=="in"||(f="out",s(!1),Q(S(),1,"free"))}function k(D){if(f!=="free"){if((f==="seated"||f==="in")&&o()&&M(),n.vel.set(0,0,0),p){p.t+=D;let P=p.T>0?Tv(p.t/p.T):1,G=p.from,_=p.to;e.position.lerpVectors(G.pos,_.pos,P),e.position.y+=p.lift*Math.sin(Math.PI*P),n.yaw=G.yaw+Cm(_.yaw-G.yaw)*P,n.pitch=G.pitch+(_.pitch-G.pitch)*P,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),P>=1&&(f=p.next,p=null);return}f==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let N=null,L=0,z=0,F=!1;t.addEventListener("pointerdown",D=>{D.isPrimary&&D.button===0&&(N={id:D.pointerId,x:D.clientX,y:D.clientY,t:performance.now()})}),addEventListener("pointerup",D=>{let P=N;if(N=null,!P||D.pointerId!==P.id)return;let G=D.pointerType!=="mouse",_=G?12:6;Math.hypot(D.clientX-P.x,D.clientY-P.y)>_||performance.now()-P.t>600||f==="free"&&I(D.clientX,D.clientY,G)&&R(!1)}),t.addEventListener("pointermove",D=>{if(D.pointerType!=="mouse"||D.buttons){F&&T(!1);return}let P=D.clientX,G=D.clientY,_=()=>{L=performance.now(),T(f==="free"&&I(P,G,!1))};clearTimeout(z),performance.now()-L>60?_():z=setTimeout(_,60)}),t.addEventListener("pointerleave",()=>T(!1));function T(D){D!==F&&(F=D,document.body.classList.toggle("over-bench",D))}return{addBench:w,addOccluder:b,tick:k,sit:R,stand:M,holds:()=>f!=="free",release(){f!=="free"&&(f="free",p=null,s(!1))},get state(){return f},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:u}}function Qm(e,t){let n=e.matrixWorld.clone().invert(),o=new rt,a=vi(n),c=new Io,s=new vt,i=new j,u=new j,x=[],A=new WeakMap;function l(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,g.matrixWorld),i.setFromMatrixPosition(o);let w=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!w||i.y<.2||i.y>3.2)return 0;let b=t.z[w>0?1:0];if(Math.abs(i.z-b)>5)return 0;o.multiply(g.projectionMatrixInverse);for(let d=0;d<4;d++)if(u.set(d&1?1:-1,d&2?1:-1,-1).applyMatrix4(o),(u.z-b)*w<.1||(u.sub(i),u.z*w>=0)||(u.multiplyScalar((b-.4*w-i.z)/u.z).add(i),!(u.x>t.x[0]+.6&&u.x<t.x[1]-.6&&u.y>-.35&&u.y<3.3)))return 0;return w}function f(g){g?.visible&&(g.visible=!1,x.push(g))}function p(g,w){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let b=A.get(g);b||(g.updateWorldMatrix(!0,!1),b=g.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,g.matrixWorld)),A.set(g,b)),(w>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&f(g)}function h(g,w,b,d,r){let v=l(g);if(v){if(f(w),r){o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(o);let m=t.z[v>0?1:0],E=(B,I)=>{!B.visible||!B.geometry.boundingBox||(s.copy(a.local(B,I)),v>0?s.min.z=Math.max(s.min.z,m-.45):s.max.z=Math.min(s.max.z,m+.45),(s.isEmpty()||!c.intersectsBox(s))&&a.omit(B))};for(let{mesh:B,drift:I}of r)E(B,I);for(let B of b)E(B.mesh,1.05);for(let B of d)for(let I of B.meshes)E(I,1.05);return}for(let m of b)p(m.mesh,v);for(let m of d)for(let E of m.meshes)p(E,v)}}function y(){for(a.end();x.length;)x.pop().visible=!0}return{covered:l,begin:h,end:y}}var Dv="6.0.21",zv="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Rm(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var _m=typeof window>"u";function _v(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,c=o?parseInt(o[1],10):void 0;return a!==void 0&&c!==void 0?a>=7&&c>a?c:a:a??c}var Kn=(()=>{if(_m)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&n>0,c=/android/i.test(e),s=_v(e,o||a);return{isIpad:a,isMobile:c||o||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),km=34962;function Lv(e,t,n){if(!n)return[t];let o="801621810",a="8016218135",c="80162181161",s=Kn?.isIpad?[["a7",c,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",c,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Kn?.iOSVersion!==void 0&&Kn.iOSVersion>=14)){let i=Pv(e);if(i==="80162181255")s=s.filter(([,,u])=>u>=14);else{let u=s.filter(([,x])=>x===i);u.length&&(s=u)}}return s=Nv(s,Kn?.iOSVersion,!!Kn?.isIpad),s.map(([i])=>`apple ${i} gpu`)}var Fv=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Hv(e,t){let n=Fv.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function Nv(e,t,n){if(!t)return e;let o=Hv(t,n);return o?e.filter(([a])=>{if(a.startsWith("m"))return!0;let c=/^a(\d+)/.exec(a);return c?parseInt(c[1],10)>=o:!0}):e}function Pv(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let a=e.createBuffer();e.bindBuffer(km,a),e.bufferData(km,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(a),s.join("")}function Gv(e,t,n){return t==="apple gpu"?Lv(e,t,n):[t]}function Vs(e){"@babel/helpers - typeof";return Vs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Vs(e)}function Uv(e,t){if(Vs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Vs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Wv(e){var t=Uv(e,"string");return Vs(t)=="symbol"?t:t+""}function Ov(e,t,n){return(t=Wv(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Tm=class extends Error{constructor(...e){super(...e),Ov(this,"name","OutdatedBenchmarksError")}};function qv(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Dl=[],Dm=[];function Vv(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,a=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(a-1);)o--,a--;let c=0;for(;c<o&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(o-=c,a-=c,o===0)return a;let s,i=0,u,x,A=0,l=0;for(;A<o;)Dm[A]=e.charCodeAt(c+A),Dl[A]=++A;for(;l<a;)for(s=t.charCodeAt(c+l),u=l++,i=l,A=0;A<o;A++)x=s===Dm[A]?u:u+1,u=Dl[A],i=Dl[A]=u>i?x>i?i+1:x:x>u?u+1:x;return i}function Kv(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function Yv(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function jv(e){return e!=null}var Lm=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${Dv}/dist/benchmarks`}={})=>{let s={},i=!1;if(_m)return{tier:0,type:"SSR"};let{isIpad:u=!!Kn?.isIpad,isMobile:x=!!Kn?.isMobile,screenSize:A=window.screen,loadBenchmarks:l=async m=>{let[E,...B]=await fetch(`${c}/${m}`).then(I=>I.json());if(parseInt(E.split(".")[0],10)<4)throw new Tm("Detect GPU benchmark data is out of date. Please update to version 4x");return B}}=n,{renderer:f}=n,p=m=>{let E=x?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let B of E)if(m.includes(B))return B};async function h(m){let E=p(m);if(!E)return;let B=`${x?"m":"d"}-${E}${u?"-ipad":""}.json`,I=s[B]=s[B]??l(B),C;try{C=await I}catch(G){if(G instanceof Tm)throw G;i=!0;return}let S=qv(m),Q=C.filter(([,G])=>G===S);Q.length||(Q=C.filter(([G])=>G.includes(m)));let R=Q.length;if(R===0)return;let M=Kv(m),[k,,,,N]=R>1?Q.map(G=>[G,Vv(M,G[2])]).sort(([,G],[,_])=>G-_)[0][0]:Q[0],L=Number.MAX_VALUE,z,{devicePixelRatio:F}=window,T=A.width*F*A.height*F;for(let G of N){let[_,H]=G,U=_*H,W=Math.abs(T-U);W<L&&(L=W,z=G)}if(!z)return;let[,,D,P]=z;return[L,D,k,P]}let y=(m,E,B,I,C)=>({device:C,fps:I,gpu:B,isMobile:x,tier:m,type:E}),g,w="";if(f)f=Rm(f),g=[f];else{let m=o||Yv(Kn?.isSafari12,a);if(!m)return y(0,"WEBGL_UNSUPPORTED");let E=Kn?.isFirefox?null:m.getExtension("WEBGL_debug_renderer_info");if(f=E?m.getParameter(E.UNMASKED_RENDERER_WEBGL):m.getParameter(m.RENDERER),!f)return y(1,"FALLBACK");w=f,f=Rm(f),g=Gv(m,f,x)}if(!x&&f==="apple gpu")return y(zm(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(g.map(h))).filter(jv).sort(([m=Number.MAX_VALUE,E],[B=Number.MAX_VALUE,I])=>m===B?E-I:m-B);if(!b.length){let m=f.replace(/,/g,""),E=zv.find(B=>m.includes(B));return E?y(0,"BLOCKLISTED",E):i?y(1,"BENCHMARK_FETCH_FAILED",`${f} (${w})`):y(1,"FALLBACK",`${f} (${w})`)}let[,d,r,v]=b[0];return d===-1?y(0,"BLOCKLISTED",r,d,v):y(zm(d,x?e:t),"BENCHMARK",r,d,v)};function zm(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var zl=5e4,Fm=e=>e.isInterleavedBufferAttribute?e.data:e,Hm=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function Nm(e,t){let n=new Set;for(let a of t){for(let c of Object.values(a.geometry.attributes))n.add(Fm(c));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(c=>n.has(Fm(c)))&&o.push(a)}),o}function Pm(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:c=null,farOnly:s=[],keep:i=new Set}){return new Promise((u,x)=>{let A;try{A=new Worker(n,{type:"module"})}catch(g){x(g);return}let l=[],f=performance.now(),p=0,h=(g,w,b,d)=>{let r=g.geometry,v=r.index,m=r.attributes.position;if(!v||!v.array||!m||r.groups.length)return;let E=m.count,B=new Float32Array(E*3);for(let C=0;C<E;C++)B[C*3]=m.getX(C),B[C*3+1]=m.getY(C),B[C*3+2]=m.getZ(C);let I=new Uint32Array(v.array);l.push({id:p,o:g,level:w,before:I.length/3,n:E}),A.postMessage({id:p++,index:I,positions:B,target:Math.max(3,Math.floor(I.length*b/3)*3),error:d/Hm(g),lock:w==="near"},[I.buffer,B.buffer])};for(let g of e)h(g,"near",g.userData.lightenRatio||o,g.userData.lightenError||a),c&&h(g,"far",c.ratio,c.error);if(c)for(let g of s)h(g,"far",c.ratio,c.error);if(!l.length){A.terminate(),u([]);return}let y=new Map;A.onerror=g=>{A.terminate(),x(g.error||new Error(g.message))},A.onmessage=({data:{id:g,index:w}})=>{if(y.set(g,w),y.size<l.length)return;A.terminate();for(let r of t)r.geometry.dispose();let b=new Map;for(let r of l){let v=y.get(r.id),m=new Ue(r.n<=65536?new Uint16Array(v):v,1),E=r.o.userData.lod||(r.o.userData.lod={near:r.o.geometry.index,far:null,on:"near"});r.level==="near"?(r.o.geometry.setIndex(m),E.near=m):E.far=m;let B=b.get(r.o)||b.set(r.o,[r.o.name,r.before,r.before,r.before]).get(r.o);B[r.level==="near"?2:3]=v.length/3}for(let r of t)i.has(r.geometry)||ga(r,new Set);let d=[...b.values()];d.forEach(r=>r.push(Math.round(performance.now()-f))),u(d)}})}function Gm(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let c=0;c<o;c++)a[c*3]=n.getX(c),a[c*3+1]=n.getY(c),a[c*3+2]=n.getZ(c);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:Hm(t)}})}function Um(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null}){return new Promise((c,s)=>{let i;try{i=new Worker(t,{type:"module"})}catch(f){s(f);return}let u=performance.now(),x=new Map,A=[];for(let f of e)if(f.before=f.index.length/3,A.push({j:f,ratio:n,error:o}),a)for(let p of a.errors)A.push({j:f,ratio:0,error:p,fine:!0});let l=A.length;if(!l){i.terminate(),c([]);return}i.onerror=f=>{i.terminate(),s(f.error||new Error(f.message))},i.onmessage=({data:{id:f,index:p}})=>{let{j:h,error:y,fine:g}=A[f],w=new Ue(h.n<=65536?new Uint16Array(p):p,1),b=x.get(h)||x.set(h,[h.o.name,h.before,0]).get(h),d=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(g?((b.fine||={})[y]=p.length/3,p.length<d.near.count/2&&((d.fine||=[]).push({error:y,index:w}),d.fine.sort((r,v)=>r.error-v.error))):(d.far=w,b[2]=p.length/3),--l===0){if(i.terminate(),a)for(let{o:v}of e){let{near:m,fine:E}=v.userData.lod;E&&Jv(v,a.moving.includes(v)?E.at(-1).index:m)}let r=[...x.values()];r.forEach(v=>v.push(Math.round(performance.now()-u))),c(r)}},A.forEach(({j:f,ratio:p,error:h},y)=>{let g=A[y+1]?.j!==f,w=g?f.index:f.index.slice(),b=g?f.positions:f.positions.slice();i.postMessage({id:y,index:w,positions:b,target:Math.max(3,Math.floor(f.before*p)*3),error:h/f.scale,lock:!1},[w.buffer,b.buffer]),g&&(f.index=f.positions=null)})})}function Jv(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Ja({at:e=80,back:t=65}){let n=[],o=new j,a=new j;function c(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let s=!1;function i(f){s=!1;for(let p of n){let h=p.userData.lod;if(!h||!h.far)continue;o.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let y=o.distanceTo(f.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);h.on==="near"&&y>e?(p.geometry.setIndex(h.far),h.on="far",s=!0):h.on==="far"&&y<t&&(p.geometry.setIndex(h.near),h.on="near",s=!0)}}function u(f){return i(f),s}function x(){for(let f of n){let p=f.userData.lod;p&&p.far&&p.on==="near"&&f.geometry.setIndex(p.far)}}function A(){for(let f of n){let p=f.userData.lod;if(p&&p.far&&p.on==="near"){let h=p.drawn||p.near;f.geometry.index!==h&&f.geometry.setIndex(h)}}}function l(f,p,h=1/3){for(let y of n){let g=y.userData.lod;if(!g.fine)continue;o.copy(y.geometry.boundingSphere.center).applyMatrix4(y.matrixWorld),y.getWorldScale(a);let w=o.distanceTo(f.position)-y.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),b=g.near;for(let{error:d,index:r}of g.fine)w>(g.drawn===r?.9:1)*d*p/h&&(b=r);g.drawn=b,y.geometry.index!==b&&y.geometry.setIndex(b)}}return{add:c,update:u,meshes:n,mirror:x,main:A,eye:l}}var Er=typeof WebAssembly=="object"&&s0.supported,sa=Er?s0:So;Er||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var wr="v595",nn="v399",np,Xv=new Promise(e=>{np=e}),mt=new URLSearchParams(location.search).has("dev");mt&&document.body.classList.add("dev");var rp=Promise.resolve(ad).then(ZA),at=new URLSearchParams(location.search),la=matchMedia("(hover: none) and (pointer: coarse)").matches,At={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:Ic.includes(at.get("treeprune"))?at.get("treeprune"):lm};window.KNOBS=At;At.slim=fA;var Je=(()=>{try{return new Wf({powerPreference:la?"high-performance":"default",antialias:at.has("aa"),preserveDrawingBuffer:at.has("capture")})}catch(e){throw qn("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:ap,GLB_URL:sp,GLB_ABS:Ul,GLB_BYTES:qm,MEADOW_URL:$v,MEADOW_ABS:ip,MEADOW_SOURCE:Zl,MEADOW_REST_URL:Zv,MEADOW_REST_ABS:cp}=bA(at,mt,la&&Er);window.WORLD_URL=ap;nA(Je,{size:la?512:1024});var Vc=Im({onReport:ld,onEnd:()=>{cn.readyAt||(cn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),rc?1800:300)}}),ex=performance.now(),lp=(async()=>{let e=rc?await fd(Ul,wr,qm):null;return yi({url:sp,abs:Ul,blob:e,size:qm,cache:!ap&&!mt&&!e?"background":!1},(t,n)=>$t({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),qn("The island could not load."),null));nh(Je);Je.shadowMap.enabled=!0;Je.shadowMap.type=mf;var jn=!la&&!at.get("tier")&&!at.has("capture")?await Lm({glContext:Je.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,ef=!!(jn&&jn.type==="BENCHMARK"&&jn.tier<=1),tx=ef||!Er;Er||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");jn&&console.info(`gpu: ${jn.gpu||"?"} rank ${jn.tier} (${jn.type})${jn.fps?" (~"+jn.fps+" fps in the table)":""}${ef?" - the light tier":""}`);var fp=!1,fn=qh({renderer:Je,q:at,touchFirst:la,dev:mt,knobs:At,mirrorTarget:()=>Bn&&Bn.getRenderTarget(),onDprChange:()=>{fp&&sn.resize()},light:tx,hooks:{samples:e=>{let t=sn.samples;return sn.setSamples(e),t},kuwHalf:e=>{let t=sn.kuwaharaHalf;return sn.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Wc.value;return Wc.value=e,c0({near:e,far:lf.value,from:$s.value.x,to:$s.value.y,feet:ff.value}),t}}}),Ke=fn.memory,cn=fn.TIER;window.TIER=cn;window.applyDpr=fn.applyDpr;Object.assign(Je.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Je.setDrawingBufferSize(innerWidth,innerHeight,fn.fitDpr(fn.dpr));addEventListener("resize",fn.requestResize);Je.toneMapping=Ef;Je.outputColorSpace=fo;document.getElementById("app").appendChild(Je.domElement);var tt=new us,Wl=null,tn=Od(),ox=zd(tt,sr,At,e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Kl?.from(e.position)?Kl:null},()=>wp,tn,e=>At.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Wl?.from(e.position)?Wl:null);tt.background=new lt("#8b95ab");tt.fog=new Of("#98a0b2",900,3400);var Ap={value:null},Kc={value:new j(.84,.242,.485).normalize()},tf={value:1},ia=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+wr)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),c=(u,x)=>{let A=new Int16Array(t,x,u.count),l=new Float32Array(u.count);for(let f=0;f<u.count;f++)l[f]=A[f]/a.scale;return{N:u.N,x0:u.x0,z0:u.z0,cw:u.cw,ch:u.ch,h:l}},s=4+o,i=s+a.island.count*2;return{island:c(a.island,s),ground:c(a.ground,i),profile:a.profile}}).catch(e=>{throw qn("The island could not load."),e});Wl=Kd(ia.island);var ra={...ia.profile,originalGround:ia.ground},bo=Bu?Mu(ia.island,.02,{trunk:Yr.trunk_base_world}):null,up=ra.offsets[Ee.nodes.house],Oe={state:"idle",pending:!1,door:null,load:()=>{}},Vt={value:1};for(let e of Object.values(nc.views))for(let t of["eye","target"])e[t][1]+=up;var aa=[],Yc={value:new Rn().load("./interior-warm.webp?v="+nn)};Ke&&(Yc.value.userData.halved=!0);aa.push(Yc.value);Yc.value.colorSpace=fo;var jc=at.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,nx=!Ke&&(!jc||mt||at.has("capture")),Jn=r1({scene:tt,build:nn,phone:Ke&&!(mt&&at.get("phonesky")==="0"),visibleSun:Kc,visibleSunOn:tf,billow:nx,still:jc,halve:e=>{Ke?xi(e,1024):mt&&at.get("sky")==="half"&&xi(e,1024)}});aa.push(Jn.panoTex);Jn.billowTex&&aa.push(Jn.billowTex);Ap.value=Jn.panoTex;window.SKY=Jn;var dp=Em({canvas:Je.domElement}),{camera:Ye,controls:of,heroFov:hp,HORIZON:rx,applyHorizon:mp,LOOKAT:nf,setCamMode:pp,restoreHero:rf,restoreDefault:gp}=dp,af=e=>(...t)=>(ca.release(),e(...t));window.LOOKAT=af(nf);window.restoreHero=af(rf);window.restoreDefault=af(gp);var{COLLIDE:mo,groundY:lo,registerBox:Vm,registerLine:ax,buildGroundGrid:sx,collideCamera:vp}=Wh({camera:Ye,grid:ia.island}),sf=dm({groundY:lo});window.COLLIDE=mo;window.groundY=lo;var ln=Oh({camera:Ye,controls:of,groundY:lo,locked:()=>Oe.pending,canvas:Je.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ca.holds()||vp(e)},fov0:hp(innerWidth/innerHeight),touchFirst:la,onHeroKey:()=>{ca.release(),rf()}});dp.bindFly(ln);var{FLY:An,MOVE:Ol,fly:xp,walk:yp}=ln;await new Promise(e=>setTimeout(e,0));var es=C1({scene:tt,camera:Ye,groundY:lo,still:jc,lightTier:Ke});window.LIFE=es;await new Promise(e=>setTimeout(e,0));var Gc=Q1({scene:tt,camera:Ye,groundY:lo,obstacles:mo,still:jc,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!eo?.busy&&Vc.state==="done"});window.SONGBIRD=Gc;window.MOVE=Ol;var ca=Mm({camera:Ye,canvas:Je.domElement,FLY:An,groundY:lo,trunk:()=>mo.trunk,moving:()=>ln.KEYS.w||ln.KEYS.a||ln.KEYS.s||ln.KEYS.d||!!(Ol.f||Ol.r),enabled:()=>Vc.state==="done"&&An.on&&!Oe.pending,onChange:e=>document.body.classList.toggle("seated",e)});mt&&(window.OPENING=Vc,window.SEAT=ca);var Zr=[],Js=[],ql=[],Vl,wp=[],Kl=null,Za=Ja({at:38,back:32}),Yl=Ja({at:54,back:51}),Ep=Ja(Ke?{at:45,back:40}:{at:90,back:80}),Yn=Ke&&Er&&!at.has("fulldetail")?[]:null,Ks=Ke&&Er&&!at.has("fulldetail"),ea=!Ke&&Er&&!(mt&&at.get("mirrorlod")==="0")?[]:null,ix=[.003,.01],Uc=ea?Ja({at:1/0,back:-1/0}):null,cf=Ke&&!at.has("fullmeadow"),bn=[],Bn=null,Xs=null,bp=Li(2.45,ra),{WIND:qo,Wind:rs,Grass:an,Cloth:kt}=Bm({islandTop:bp,clothWorkerUrl:new URL("./cloth-worker.js?v="+wr,import.meta.url).href,syncCloth:at.has("syncCloth"),field:Ke?[96,48]:[160,80]}),Bp=cm({wind:()=>rs,collide:mo,treeDrop:ra.offsets[Ee.nodes.tree],names:Ee.substrings,build:nn});await Bp.ready();var{Tree:Mt,TREE_VOLUME:Tc,CROWN:ta,LEAF_CUTOUT:_l,LEAF_SHAPE_DECL:Ll,BARK_DECL:cx,BARK_SHAPE:lx,BARK_GIRTH:fx,LEAF_SHAPE:Km,bleedLeafAtlas:Ym,judgeTwigs:Ax}=Bp,ux=fetch("./tree-prune.bin?v="+nn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?fm(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),jm={value:new lt(.269,.1863,.1262)},ns=null,on=Zd(Ke?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),lf={value:Ke?.06:.25},$s={value:new Ne(Ke?6:5,Ke?60:38)},Wc={value:Ke?.3:1},Ip={value:Ke?2.04:1e3},ff={value:Ke?.46:0};c0({near:Wc.value,far:lf.value,from:$s.value.x,to:$s.value.y,feet:ff.value});var Hc=Ke?eh({near:.6,far:.3,from:40,to:90}):null,oa=Ke?Ja({at:80,back:65}):null;window.CROWN=ta;var yr={level:{value:.02}};Bd(rp,yr.level);var Dc=new vt,Dt=Kc,zt={map:{value:null},matrix:{value:new rt},size:{value:new Ne(2048,2048)},on:{value:0},lite:{value:Ke&&!at.has("fulldetail")&&!(mt&&at.get("shlite")==="0")?1:0}},Cp={value:0},Oc={value:1},Af={value:Ke?.35:.25},qc={c:{value:new j},h:{value:new j(1,1,1)}},rn={c:{value:new pt(0,0,1,0)},half:{value:new Ne(0,0)},hc:{value:new pt(0,0,1,0)},hh:{value:new Ne(0,0)}};function dx(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,c=e.z+4.387,s=a*n[0]+c*n[1],i=a*o[0]+c*o[1],u=t.max.y-t.min.y,x=Math.min(1,Math.max(0,(e.y-t.min.y)/u)),A=(d,r,v)=>{let m=Math.min(1,Math.max(0,(v-d)/(r-d)));return m*m*(3-2*m)},l=s/6.87,f=i/4.63,p=d=>Math.min(1.2,Math.max(-1.2,d)),h=-.16*(1-l*l)*A(.45,1,x)+.045*Math.sin(l*5.1+1.3)*A(.4,.62,x),y=.055*x*(.6+.4*Math.sin(l*2.3+.7))*p(f),g=.04*x*(.6+.4*Math.sin(f*2.9+2.1))*p(l),w=o[0]*y+n[0]*g+.018*Math.sin(e.y*1.7+s*.9)*x,b=o[1]*y+n[1]*g+.018*Math.sin(e.y*1.3+i*1.1)*x;return new j(w,h,b)}var hx={value:mr.points.slice(0,-1).map((e,t)=>new pt(...e,...mr.points[t+1]))},mx=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ms}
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
  const float ISLAND_TOP = ${bp.toFixed(2)};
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
`,Jm=`varying float vBladeSide, vBladeNear, vBladeAlong; varying vec3 vBladeW;
`,px=`
  #ifndef BLADE_FAR
  if (vBladeNear > .001) {
    float e = abs(vBladeSide - .5) * 2.;



    float keepW = mix(.84, .13, smoothstep(.02, .36, vBladeAlong)) * mix(.42, 1., smoothstep(-.005, .055, vBladeAlong));


    float fw = max(fwidth(e), .002), kw = mix(1. + 1.5 * fw, keepW, vBladeNear), a = 1. - smoothstep(kw - 1.5 * fw, kw, e);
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
  #endif`;function xr(e,t,n=!1,o=[1,1,1],a=!1,c=!1,s=!1,i=null){let[u,x,A]=o.map(l=>l.toFixed(4));t==="tree"&&i&&(e.defines=Object.assign(e.defines||{},{[i.__define]:""})),e.onBeforeCompile=l=>{if((t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=io()),l.uniforms.uWt=qo.t,t==="tree"&&i)for(let[f,p]of Object.entries(i))f!=="__define"&&(l.uniforms[f]=p);l.uniforms.uMirror=Cp,l.uniforms.uLod=Oc,l.uniforms.uLodFar=lf,l.uniforms.uLodNear=Wc,l.uniforms.uLodFeet=ff,l.uniforms.uLodRamp=$s,l.uniforms.uWidenMax=Ip,l.uniforms.uMirrorKeep=Af,l.uniforms.uMirrorScale=AA,l.uniforms.uStepC=rn.c,l.uniforms.uStepHalf=rn.half,l.uniforms.uHouseC=rn.hc,l.uniforms.uHouseHalf=rn.hh,bo&&(t==="blade"||t==="petal")&&(Object.assign(l.uniforms,bo.uniforms),l.vertexShader=Ss+qr+l.vertexShader,l.fragmentShader=Ss+qr+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=Z1+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=R1+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="petal"&&n&&(l.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+l.vertexShader),t==="petal"&&c&&(l.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+l.fragmentShader.replace("#include <map_fragment>",""),l.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+l.vertexShader,l.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+l.vertexShader),t==="blade"&&a&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&c&&s?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=qc.c,l.uniforms.uRootH=qc.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&c&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=an.uLean,l.uniforms.uGrassFlut=an.uFlut,l.uniforms.uGrassTex=an.uTex,l.uniforms.uGrassMin=an.uMin,l.uniforms.uGrassSize=an.uSize,l.uniforms.uTrunk=Mt.uTrunk,l.uniforms.uBranch=Mt.uBranch,l.uniforms.uTreeBase=Mt.uBase,l.uniforms.uTreeH=Mt.uHeight,l.uniforms.uFlutter=Mt.uFlutter,l.uniforms.uTreeC=Mt.uCentre,l.uniforms.uTreeW=Mt.uWidth,l.uniforms.uLeafScale=on.uniforms.uLeafScale,l.uniforms.uShMatrix=zt.matrix,l.uniforms.uShMap=zt.map,l.uniforms.uShSize=zt.size,l.uniforms.uShOn=zt.on,l.uniforms.uShLite=zt.lite,(t==="blade"||t==="petal")&&(Object.assign(l.uniforms,sf.uniforms),l.vertexShader=`#define HAS_PART
`+hm()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=Dt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Jm+l.vertexShader,l.fragmentShader=Jm+`uniform vec3 uBladeSun;
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=hx,l.uniforms.uRearEntryBounds={value:new pt(Math.min(...mr.points.map(f=>f[0]))-.6,Math.min(...mr.points.map(f=>f[1]))-.6,Math.max(...mr.points.map(f=>f[0]))+.6,Math.max(...mr.points.map(f=>f[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
`+l.vertexShader,l.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+l.fragmentShader.replace("#include <alphatest_fragment>",`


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
        ${t==="petal"?`${SA}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),l.fragmentShader=ko+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${px}
         `:""} { float msh = meadowShadow(); diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),l.vertexShader=mx+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${u}, ${x}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${x};
        #endif
        transformed += _root3 / vec3(${u}, ${x}, ${A});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${u},${x},${A});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${x};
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
                 transformed.y-=hf*.72*.78*compressed/${x};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${x};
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${i0[0].toFixed(1)}, ${i0[1].toFixed(1)}, lodDist)), uLod);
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






                 vec2 leanW = lean * sh * uGrassLean * (1.04 + 0.68 * r2);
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${x};
                 vec2 dsp = dspW / vec2(${u}, ${A});`}
             transformed.x += dsp.x;
             transformed.z += dsp.y;`}
        vShCoord = uShMatrix * vec4((modelMatrix * vec4(transformed, 1.0)).xyz + vec3(shDab.x, 0., shDab.y), 1.0);
        #ifdef BLADE_NEAR
        vBladeW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vBladeSide = float(gl_VertexID & 1);
        vBladeNear = uMirror < 0.5 ? 1.0 - smoothstep(2.8, 6.4, distance(cameraPosition, vBladeW)) : 0.0;
        #endif
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function gx(e,t,n){let o=e.geometry,a=o.attributes._height,c=o.attributes.position;if(a&&!o.userData.bladeRestBaked){let i=e.matrixWorld.elements,u=c.count,x=[];for(let y=0;y<8;y++){let g=t[y],w=t[y+1];x.push(g&&w?[g[0],g[1],w[0],w[1]]:[0,0,0,0])}let A=(y,g,w)=>{let b=Math.min(Math.max((w-y)/(g-y),0),1);return b*b*(3-2*b)},l=1/n.y,f=performance.now(),p=c.array,h=a.array;for(let y=0;y<u;y++){let g=p[y*3],w=p[y*3+1],b=p[y*3+2],d=i[0]*g+i[4]*w+i[8]*b+i[12],r=i[2]*g+i[6]*w+i[10]*b+i[14],v=Math.min(Math.max(h[y],0),1),m=1e3;for(let[N,L,z,F]of x){let T=z-N,D=F-L,P=Math.min(Math.max(((d-N)*T+(r-L)*D)/Math.max(T*T+D*D,1e-5),0),1),G=d-(N+P*T),_=r-(L+P*D);m=Math.min(m,Math.hypot(G,_))}let E=1-A(.3,1.05,m),B=v*.72*.78*E;v*=1-.78*E;let I=d+1.75014,C=r+4.38657,S=I*.6436-C*.7654,Q=-I*.7654-C*.6436,R=Math.max(Math.abs(S)-6.45,0),M=Math.max(Math.abs(Q)-4.26,0),k=1-A(.25,2.4,Math.hypot(R,M));B+=v*.72*.43*k,v*=1-.43*k,p[y*3+1]=w-B*l,h[y]=v}c.needsUpdate=!0,a.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${u} verts in ${(performance.now()-f).toFixed(0)} ms`)}for(let i of["normal","uv","_flower_flex"])o.attributes[i]&&o.deleteAttribute(i);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let i=new Uint8Array(s.count*s.itemSize);for(let u=0;u<i.length;u++)i[u]=Math.round(Math.min(Math.max(s.array[u],0),1)*255);o.setAttribute("color",new Ue(i,s.itemSize,!0))}}function vx(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,a=o.attributes.position,c=n.array,s=new j,i=t.map(x=>{let A=new nt;for(let[f,p]of Object.entries(o.attributes))A.setAttribute(f,p);A.setIndex(new Ue(c.subarray(x.start,x.start+x.count),1));let l=new vt;if(o.userData.meadowRepack&&x.min&&x.max)l.min.set(...x.min).divide(e.scale),l.max.set(...x.max).divide(e.scale);else for(let f=x.start;f<x.start+x.count;f++)l.expandByPoint(s.fromBufferAttribute(a,c[f]));return A.boundingBox=l,A.boundingSphere=l.getBoundingSphere(new so),A.userData=o.userData,A});e.geometry=i[0],o.setIndex(null);for(let x of Object.keys(o.attributes))o.deleteAttribute(x);let u=[e];for(let x=1;x<i.length;x++){let A=new Ce(i[x],e.material);A.name=e.name+"_c"+x,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),Zr.push(A),u.push(A)}return console.info(`blades: split into ${i.length} frustum-culled chunks`),u}async function Xm(e){let t=performance.now(),n=await id(e,Oo);return mt&&(je.bake=je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var Zs=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));sa.useWorkers?.(Zs);var jl=1,xx=()=>{jl++===0&&sa.useWorkers?.(Zs);let e=!0;return()=>{e&&--jl===0&&sa.useWorkers?.(0),e=!1}},Sp=new MessageChannel,Mp=[];Sp.port1.onmessage=()=>Mp.shift()();var en=()=>new Promise(e=>{Mp.push(e),Sp.port2.postMessage(0)}),Jl=0,Oo=async e=>{performance.now()-Jl<4||(e&&$t(e),await en(),Jl=performance.now())},je={t0:ex};if(mt){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...c){let s=performance.now();je[o+"First"]||(je[o+"First"]=s),je[o+"N"]=(je[o+"N"]||0)+1;let i=a.apply(this,c);return i&&i.then?i.then(u=>(je[o+"Last"]=performance.now(),u)):i})};e(sa,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ts=new gi().setMeshoptDecoder(sa),na=/island_world_phone/.test(sp)?new Xr().setWorkerLimit(Zs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Je):null;na&&(ts.setKTX2Loader(na),na.init());var oo=at.get("fish")!=="0"?$1({scene:tt,time:qo.t,light:e=>$o(e,Dt,zt,Vt)}):null,Xl=[],Fl=[],eo=null,Nc=await lp;lp=null;$t({type:"stage",stage:"decoding"});je.fetched=performance.now();var yx=mt&&at.has("meadowrest")&&!Zl&&!cf,Qp=()=>Promise.all([yi({url:$v,abs:ip,cache:"background"},()=>{}),yx?yi({url:Zv,abs:cp,cache:"background"},()=>{}):null]);async function $m([e,t],n){je.meadowFetched=performance.now();let o={rest:t,twins:t?0:cf?ml:65536,workerUrl:new URL("./meadow-worker.js?v="+wr,import.meta.url).href,workers:n},a=Zl?ts:new gi().register(c=>o.plugin=new yc(c,o));try{let c=await a.parseAsync(e,"./");return o.plugin&&(je.meadowDecode=Math.round(o.plugin.ms)),je.meadowParsed=performance.now(),c}finally{o.rest=null}}var zc,os=Nc&&Qp();os&&os.catch(()=>{});Nc&&ts.parse(Nc,"./",async e=>{Nc=null,je.parsed=performance.now(),!Zl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!at.has("interior")&&!navigator.connection?.saveData&&(zc=os.then(r=>$m(r,1)),zc.catch(()=>{}),os=null),await Xv,$t({type:"stage",stage:"building",frac:0}),await en();let t=e.scene;e=null,k1(t,Ze,ra);let n=t.getObjectByName(Ee.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a=new Map;{let r=[];t.traverse(v=>{v.isMesh&&v.userData.lodOf!==void 0&&r.push(v)});for(let v of r){let m=a.get(v.userData.lodOf)||{};m[v.userData.lodLevel]=v.geometry.index,a.set(v.userData.lodOf,m),v.removeFromParent()}r.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let c=r=>{let v=r;for(;v.parent;)v=v.parent;return v},s=async r=>{if(!r.isMesh)return;let v=r.geometry.userData&&r.geometry.userData.quant;if(v&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let _=performance.now();for(let[W,V]of Object.entries(v)){let X=performance.now(),q=W==="POSITION"?"position":W==="TEXCOORD_0"?"uv":W.startsWith("TEXCOORD_")?"uv"+W.slice(9):W.toLowerCase(),Y=r.geometry.attributes[q];if(!Y)continue;let oe=Y.isInterleavedBufferAttribute?Y.data.array:Y.array;if(!(oe instanceof Int16Array))continue;if(Zh.has(W)){r.geometry.setAttribute(q+"q",Y),r.geometry.deleteAttribute(q),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[q]={c:V.c.slice(),h:V.h.slice()};continue}let ce=Y.itemSize,fe=Y.count,ee=new Float32Array(fe*ce),$=Y.isInterleavedBufferAttribute?Y.data.stride:ce,Z=Y.isInterleavedBufferAttribute?Y.offset:0,me=V.c,de=V.h.map(le=>le/32767);for(let le=0;le<fe;le+=16384){le&&await Oo();let ge=Math.min(fe,le+16384);for(let pe=le,Te=Z+le*$;pe<ge;pe++,Te+=$)for(let _e=0;_e<ce;_e++){let Le=oe[Te+_e];ee[pe*ce+_e]=me[_e]+de[_e]*(Le<-32767?-32767:Le)}}r.geometry.setAttribute(q,new Ue(ee,ce)),mt&&(je.dequantDetail=je.dequantDetail||[]).push([r.name,W,+(performance.now()-X).toFixed(1),Y.isInterleavedBufferAttribute?"IL":"BA"])}let H=r.material?.name;if(H===Ee.materials.houseRoofBoards&&iu(r.geometry.attributes.position),H===Ee.materials.houseRoofBoards&&(Ju(r.geometry),ju(r.geometry)),(H===Ee.materials.houseRoofBoards||H===Ee.materials.houseRoofEdgeTrim||H?.startsWith(Ee.prefixes.housePlaster))&&Yu(r.geometry.attributes.position),H?.startsWith(Ee.prefixes.housePlaster)){let W=rd(r.geometry);mt&&W&&(je.posts=W),nd(r.geometry,Ue)}let U=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),mt&&(je.dequant=je.dequant||[]).push([r.name,Math.round(performance.now()-_),"sphere",Math.round(performance.now()-U)])}if(r.geometry.attributes._tree_id&&await em(r.geometry,c(r),Oo),r.name.startsWith(Ee.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(Ee.substrings.clothes)){let _=r.geometry.attributes.normal;if(_&&!(_.array instanceof Float32Array)){let H=new Float32Array(_.count*3);for(let U=0;U<_.count;U++)for(let W=0;W<3;W++)H[U*3+W]=_.getComponent(U,W);r.geometry.setAttribute("normal",new Ue(H,3))}}if(r.name.includes(Ee.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let _=r.matrixWorld.elements,H=r.scale;r.geometry=ou(H,Ke,(U,W)=>lo(_[0]*U/H.x+_[8]*W/H.z+_[12],_[2]*U/H.x+_[10]*W/H.z+_[14])-_[13])}r.name.includes(Ee.substrings.clothes)&&Td(r,lo),r.material?.name===Ee.materials.pier&&(r.geometry.dispose(),r.geometry=Rd(Ke)),r.material?.name===Ee.materials.boat&&(r.geometry.dispose(),r.geometry=Ed(Ke));let m=r.material,E=m&&(m.emissiveMap||m.map)||null;E&&(E.colorSpace=fo,r.userData.uniformPlaster=!!m?.name?.startsWith(Ee.prefixes.housePlaster),m?.name?.startsWith(Ee.prefixes.housePart)&&(E.anisotropy=Math.min(8,Je.capabilities.getMaxAnisotropy()))),Jt.has("warp")&&m?.name?.startsWith(Ee.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Dc.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let B=!!r.geometry.attributes.color,I=!!m?.name?.includes(Ee.substrings.bark),C=!!m?.name?.includes(Ee.substrings.leaf),S=!!m?.name?.endsWith(Ee.substrings.oil)&&(I||C);S&&C&&!Jt.has("tree")&&(E=T1());let Q=C,R=!Q&&m&&m.name&&m.name.includes(Ee.substrings.petal);if(r.name===Ee.nodes.water){Xs=$h({renderer:Je,camera:Ye,scene:tt,memoryTier:Ke,time:qo.t,shadow:zt,boatWaterline:rp,sun:Dt,dev:mt&&at.get("wdev")?at.get("wdev").split(","):[],ground:bo,mirror:{MIRROR:Cp,MIRROR_KEEP:Af,LOD:Oc,knobs:At,applyBladeLod:l0,skip:bn,leaf:on,holdFrame:()=>($l&1)===1,lods:oa||Uc}}),Bn=Xs.mesh,es.setRipples(Xs.ripples),r.visible=!1;return}let M=new ct({map:E,vertexColors:Q||I?B:B&&!E,side:it,fog:!0});M.name=m?.name||"",m?.name===Ee.materials.pier&&kd(M,yr.level),m?.name===Ee.materials.housePaintRetint&&M.color.setRGB(.86,.82,.76),m?.userData.tint&&M.color.setRGB(...m.userData.tint),m?.name===Ee.materials.houseRearDoor&&M.color.setRGB(4.5,2.9,1.9);let k=m?.name===Ee.materials.housePaintRetint||m?.name===Ee.materials.houseRearDoor;if((k||m?.name?.startsWith(Ee.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),du(r.geometry.boundingBox,k)),m?.name===Ee.materials.houseRearDoor){let _=r.geometry.attributes.uv;for(let H=0;H<_.count;H++)_.setX(H,1-_.getX(H));_.needsUpdate=!0}if(k&&xu(M,kn[m.name===Ee.materials.houseRearDoor?1:0]),(m?.name===Ee.materials.boat||m?.name===Ee.materials.rope)&&Cd(M,r,m.name===Ee.materials.rope),!E&&!B&&m&&M.color.copy(m.emissive&&m.emissive.getHex()?m.emissive:m.color),(R||Q)&&(r.renderOrder=1),Q&&(r.userData.treeCards=!0),I&&(r.userData.treeBark=!0),Q&&(M.alphaTest=.5,M.transparent=!1,B||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),E||console.warn("tree cards: no atlas texture in the GLB")),m?.name?.startsWith(Ee.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let _=XA(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(M.polygonOffset=!0,M.polygonOffsetFactor=1,M.polygonOffsetUnits=0),M.onBeforeCompile=H=>{H.uniforms.uWindowSky=Ap,H.uniforms.uSkyShift=Jn.shift,H.uniforms.uSkyNear=Jn.near,H.uniforms.uVisibleSun=Kc,H.uniforms.uVisibleSunOn=tf;let U=nc.materials[m.name]||{reflection:1,blur:1};H.uniforms.uGlazing={value:new Ne(U.reflection,U.blur)},H.uniforms.uRoomPaint=Yc,H.uniforms.uDrape={value:_},H.uniforms.uRoomSettings={value:new Ne(U.interior||0,U.roomVariation||0)},H.uniforms.uBlindOpening={value:U.blindOpening||0},H.uniforms.uFrontDaylight={value:U.frontDaylight||0},H.uniforms.uRoomSun=Dt,H.uniforms.uFrontGlazing={value:U.frontGlazing||0},H.uniforms.uSideCurtains={value:U.sideCurtains||0},H.uniforms.uGlazingLift={value:U.lift||0},H.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),H.fragmentShader=Ri+v0+x0+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+H.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${Jt.has("house")?`{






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
            ${$A}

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
          #include <opaque_fragment>`)},M.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&Vu(M,Ze,j0,Dt,zt,ko,Vt);let N=!!m?.name?.startsWith(Ee.prefixes.houseChimney),L=!!m?.name?.startsWith(Ee.prefixes.houseFlashing);(N||L)&&wu(M,Ze,Dt,zt,ko,Vt,L);let z=r.name.includes(Ee.substrings.bench);z&&ru(M,Dt,zt,ko,Vt);let F=!!m?.name?.startsWith(Ee.prefixes.houseGarden);if(F&&qi(M,Dt,zt,ko,Vt,null,m.name===Ee.materials.doorStep),m?.name?.startsWith(Ee.materials.houseSillFlowers)&&(r.visible=!1),r.material=M,r.userData.basic=M,r.userData.oilTree=S,r.userData.keepPainted=F||z||N||L||r.userData.uniformPlaster||B&&!E||R||!S&&(I||C),Zr.push(r),Ru(r.name,m?.name)){if(r.castShadow=!(Ke&&(I||r.name.includes(Ee.substrings.clothes))),r.receiveShadow=!0,Ke&&(I||r.name.includes(Ee.substrings.clothes))&&bn.push(r),Ke&&I&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),Ke&&r.name.includes(Ee.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(Ee.substrings.house)?(Vm(r,mo.pad,"house"),ca.addOccluder(r)):r.name.includes(Ee.substrings.bench)&&Vm(r,1.9),r.name.includes(Ee.substrings.bench)){let _=new j(1,0,0).transformDirection(r.matrixWorld),H=new j(0,0,1).transformDirection(r.matrixWorld),U=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),W=r.geometry.attributes.position,V=new j,X=-1e9;for(let Y=0;Y<W.count;Y++)X=Math.max(X,V.fromBufferAttribute(W,Y).applyMatrix4(r.matrixWorld).y);let q=new Map;for(let Y=0;Y<W.count;Y++){if(V.fromBufferAttribute(W,Y).applyMatrix4(r.matrixWorld),V.y<X-.12)continue;let oe=V.clone().sub(U).dot(_),ce=Math.round(oe/.05),fe=q.get(ce);(!fe||V.y>fe.y)&&q.set(ce,{a:ce*.05,y:V.y,f:V.clone().sub(U).dot(H)})}Gc.setPerch({c:U,along:_,front:H,bins:[...q.values()].sort((Y,oe)=>Y.a-oe.a)})}else r.name.includes(Ee.substrings.clothes)&&ax(r,1.8);r.name.includes(Ee.substrings.bench)&&ca.addBench(r)}else r.receiveShadow=!0;if(S&&C&&(r.receiveShadow=!0),r.name===Ee.nodes.meadow||r.parent?.name===Ee.nodes.meadow){let ke=function(ie,ve){let Re=1/0,Me=1/0,De=1/0,Xe=-1/0,qe=-1/0,et=-1/0;for(let We=ie*3;We<ve*3;We+=3){let Ve=ne[We],ut=ne[We+1],dt=ne[We+2];Re=Math.min(Re,Ve),Me=Math.min(Me,ut),De=Math.min(De,dt),Xe=Math.max(Xe,Ve),qe=Math.max(qe,ut),et=Math.max(et,dt)}return{min:[Re,Me,De],max:[Xe,qe,et]}},_=c(r).getObjectByName(Ee.nodes.meadowTable),H=_&&(_.geometry||_.children[0]?.geometry);if(!H){console.warn("meadow repack: no WEB_meadow_table");return}let U=r.geometry,W=U.userData||{};$t({type:"stage",stage:"expanding"});let V=W.patterns||[],X={root:H.attributes.position,col:H.attributes.color||null,ph:H.attributes._phase,cnt:H.attributes._count,pat:H.attributes._pattern},q=!!U.attributes.color,Y=X.root.count,oe=U.attributes.position.count,ce=performance.now();_.updateWorldMatrix(!0,!1);let fe=(_.geometry?_:_.children[0]).matrixWorld,ee=new j,$=V.map(ie=>ie.length/3),Z=V.map(ie=>ie.join()===cA?lA:ie),me=Du(U,r.scale,o,bo,oo?.footprint),de=cf,{fileStart:le,bph:ge,capacity:pe}=await yh(X.cnt,X.ph,de,Oo),Te=new Int16Array(pe*4),_e=q?null:new Uint8Array(pe*3),Le=new Uint16Array(pe),ae=0,he=new Uint32Array(Y+1),ne=new Float32Array(Y*3);for(let ie=0;ie<Y;ie++){(ie&16383)===0&&ie&&await Oo({type:"stage",stage:"expanding",frac:.6*ie/Y});let ve=Math.round(X.root.getX(ie)*32767),Re=Math.round(X.root.getY(ie)*32767),Me=Math.round(X.root.getZ(ie)*32767);ee.set(ve,Re,Me).divideScalar(32767).applyMatrix4(fe),ne[ie*3]=ee.x,ne[ie*3+1]=ee.y,ne[ie*3+2]=ee.z;let De=le[ie+1]-le[ie],Xe=ge[ie];if(he[ie]=ae,ge[ie]=Xe===65535?0:Xe,de&&ge[ie]>=ml)continue;let qe=me(ee.x,ee.y,ee.z,le[ie],De,ge[ie]/65535),et=qe?De:de?0:De&1;if(!et)continue;let We=qe?Tu(ee.x,ee.y,ee.z,o,lo,U.attributes.position,le[ie],r.scale):0,Ve=Re+Math.round(We*(32767/fe.elements[5]));for(let ut=0;ut<et;ut++){let dt=(ae+ut)*4;Te[dt]=ve,Te[dt+1]=Ve,Te[dt+2]=Me,Te[dt+3]=qe,Le[ae+ut]=Xe}if(_e){let ut=Math.round(X.col.getX(ie)*255),dt=Math.round(X.col.getY(ie)*255),no=Math.round(X.col.getZ(ie)*255);for(let ro=0;ro<et;ro++)_e[(ae+ro)*3]=ut,_e[(ae+ro)*3+1]=dt,_e[(ae+ro)*3+2]=no}ae+=et}he[Y]=ae,le[Y]!==oe&&console.warn("meadow repack: vertex count mismatch",le[Y],oe);let re=ie=>he[ie+1]>he[ie]&&Te[he[ie]*4+3]!==0;{let ie=new j,ve=new Yt,Re=new j;fe.decompose(ie,ve,Re),Math.abs(ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),qc.c.value.copy(ie),qc.h.value.copy(Re)}U.attributes._height&&!U.attributes._height4&&(U.setAttribute("_height4",U.attributes._height),U.deleteAttribute("_height"));let Ie={},Se=ie=>{let ve=ie.isInterleavedBufferAttribute?ie.data.array:ie.array,Re=ie.itemSize,Me=ie.isInterleavedBufferAttribute?ie.data.stride:Re,De=ie.isInterleavedBufferAttribute?ie.offset:0,Xe=new ve.constructor(ae*Re);for(let qe=0;qe<Y;qe++){let et=he[qe+1]-he[qe];if(!et)continue;let We=he[qe]*Re,Ve=le[qe]*Me+De;for(let ut=0;ut<et;ut++,We+=Re,Ve+=Me)for(let dt=0;dt<Re;dt++)Xe[We+dt]=ve[Ve+dt]}return new Ue(Xe,Re,ie.normalized)},Qe=await wh(U.attributes,he,le,Oo,!de);if(Qe)Ie.position=Qe.position;else for(let[ie,ve]of Object.entries(U.attributes))Ie[ie]=ae<oe?Se(ve):ve;de&&await Oo(),Ie._root3q=new Ue(Te.subarray(0,ae*4),4,!0),Ie._phase=new Ue(Le.subarray(0,ae),1,!0),_e&&(Ie.color=new Ue(_e.subarray(0,ae*3),3,!0));let He=(ie,ve,Re)=>ie.isInterleavedBufferAttribute?new ds(ie.data,ie.itemSize,ie.offset+ve*ie.data.stride,ie.normalized):new Ue(ie.array.subarray(ve*ie.itemSize,Re*ie.itemSize),ie.itemSize,ie.normalized),te=H.userData||{},ye=Dd(Ie,he,r.scale,fe,Ip.value,At),ue=te.bladeChunks&&te.bladeChunks.length?te.bladeChunks:[{bladeStart:0,bladeCount:Y}],O=[];for(let ie=0;ie<ue.length;ie++){let ve=ue[ie],Re=ve.bladeStart+ve.bladeCount,{min:Me,max:De}=ke(ve.bladeStart,Re),Xe=ve.max?[0,1,2].map(Ve=>Math.max(ve.max[Ve]-De[Ve],Me[Ve]-ve.min[Ve],0)):[1,1,1],qe=Math.ceil(ve.bladeCount/4),et=de?he:le,We=ve.bladeStart;for(;We<Re;){let Ve=We,ut=0;for(;Ve<Re&&Ve-We<qe;){let gt=et[Ve+1]-et[Ve];if(ut+gt>65535)break;ut+=gt,Ve++}Ve===We&&(Ve=We+1);let dt=1048576,no=ye(We,Ve),{tileOf:ro}=no,_o=new Float64Array(Ve-We),Vo=0,as=0,ei=0;for(let gt=We;gt<Ve;gt++)re(gt)&&(_o[Vo++]=(ro[gt-We]*65536+ge[gt])*dt+(gt-We),as+=$[X.pat.getX(gt)]||0,ei+=Z[X.pat.getX(gt)]?.length||0);_o.subarray(0,Vo).sort();let fa=new Uint16Array(as*3+ei),ss=new Float32Array(Vo),In=new Uint32Array(Vo),Cn=new Uint32Array(Vo),Xn=as*3,is=he[We],cs=he[Ve],Aa=0,ti=0,ls=Xn;no.first=new Uint32Array(no.groups[0].length+1).fill(Vo),delete no.tileOf;for(let gt=0;gt<Vo;gt++){let Sn=We+_o[gt]%dt,oi=ge[Sn];for(;ti<=ro[Sn-We];)no.first[ti++]=gt;let ni=V[X.pat.getX(Sn)],ri=he[Sn]-is;for(let K=0;K<ni.length;K++)fa[Aa++]=ri+ni[K];ss[gt]=Math.fround(oi/65535),In[gt]=Aa;let ai=Z[X.pat.getX(Sn)];for(let K=0;K<ai.length;K++)fa[ls++]=ri+ai[K];Cn[gt]=ls}let{min:fs,max:un}=ke(We,Ve);for(let gt=0;gt<3;gt++)fs[gt]-=Xe[gt],un[gt]+=Xe[gt];O.push({vA:is,vB:cs,index:fa,min:fs,max:un,lodR1:ss,lodEnd:In,slimEnd:Cn,whole:Xn,cells:no}),We=Ve}await Oo({type:"stage",stage:"expanding",frac:.6+.4*(ie+1)/ue.length})}_.removeFromParent(),H.dispose(),je.meadow=performance.now(),console.info(`meadow repack: ${Y} blades, ${ae+" of "+oe+(de?" verts (phone: half the blades)":" verts")}, ${V.length} patterns, ${O.length} sub-chunks (uint16) expanded in ${(performance.now()-ce).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let Ae=new j;r.matrixWorld.decompose(new j,new Yt,Ae),M.vertexColors=!0,M.needsUpdate=!0,xr(M,"blade",!0,Ae.toArray(),!0,!0,!0);let Be=[];O.forEach((ie,ve)=>{let Re=new nt;for(let[Xe,qe]of Object.entries(Ie))Re.setAttribute(Xe,He(qe,ie.vA,ie.vB));Qe&&Qe.paint(Re,ie.vA,ie.vB),Re.setIndex(new Ue(ie.index,1)),ie.index=null;let Me=new vt;Me.min.set(...ie.min).divide(r.scale),Me.max.set(...ie.max).divide(r.scale),Re.boundingBox=Me,Re.boundingSphere=Me.getBoundingSphere(new so),Re.userData=U.userData;let De;ve===0?(De=r,r.geometry=Re):(De=new Ce(Re,r.material),De.name=r.name+"_c"+ve,De.userData=r.userData,De.castShadow=r.castShadow,De.receiveShadow=r.receiveShadow,r.parent.add(De),De.position.copy(r.position),De.quaternion.copy(r.quaternion),De.scale.copy(r.scale),Zr.push(De)),Be.push(De),sr.push({mesh:De,c:ie})}),U.dispose(),console.info(`blades: ${Be.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:m?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===Ee.nodes.meadowTable||r.parent?.name===Ee.nodes.meadowTable){r.visible=!1;return}let T=(m?.name||"").startsWith(Ee.prefixes.housePart);if(B&&!E&&!F&&!T){r.updateWorldMatrix(!0,!1);let _=new j;r.matrixWorld.decompose(new j,new Yt,_),gx(r,mr.points,_),xr(M,"blade",!!r.geometry.attributes._height,_.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),vx(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(R){r.updateWorldMatrix(!0,!1);let _=new j;r.matrixWorld.decompose(new j,new Yt,_);let H=await CA(r,Oo);if(H){if(M.map=null,M.transparent=!1,xr(M,"petal",!0,_.toArray(),!1,!0),Hc){let V=r.geometry.attributes._flower_root;Hc.attach(r,X=>{let q=Math.sin(V.getX(X)*12.9898+V.getZ(X)*78.233)*43758.5453;return q-Math.floor(q)})}let U=new nr({depthPacking:er,side:it});xr(U,"petal",!0,_.toArray(),!1,!0),U.customProgramCacheKey=()=>"petal-depth-v369a",r.customDepthMaterial=U,r.castShadow=!Ke;let W=IA(r,H,!!Hc);W&&(Js.push(W),Zr.push(...W.meshes)),Ke&&bn.push(r,...W?.meshes||[])}else M.alphaTest=.5,M.forceSinglePass=!0}else if(r.parent&&r.parent.name===Ee.nodes.island&&E&&!R){if(bo){let _=_u(r,o,ia.island,yr.level.value);$o(_.material,Dt,zt,Vt,{leafy:!0}),tt.add(_)}oo&&oo.sampleGround(r),mo.grid||setTimeout(()=>{mo.grid||sx(r)},1500)}else if(r.name===Ee.nodes.tree||I){let _=await Xm(r);Mt.init(_),Xl.push(r);{let W=r.geometry.attributes.position,V=_.min.y+.04*(_.max.y-_.min.y),X=0,q=0,Y=0;for(let oe=0;oe<W.count;oe++)W.getY(oe)<=V&&(X+=W.getX(oe),q+=W.getZ(oe),Y++);mo.trunk={x:Y?X/Y:Mt.cx,z:Y?q/Y:Mt.cz,r:2.2,top:Mt.base+.55*Mt.height},console.log(`tree: root (${mo.trunk.x.toFixed(2)}, ${mo.trunk.z.toFixed(2)}) from ${Y} verts, crown centre (${Mt.cx.toFixed(2)}, ${Mt.cz.toFixed(2)}), ${Mt.height.toFixed(1)} m tall`)}let H=Ml(r.geometry);xr(M,"tree",!1,[1,1,1],!1,!1,!1,H);let U=new nr({depthPacking:er,side:it});if(xr(U,"tree",!1,[1,1,1],!1,!1,!1,H),U.customProgramCacheKey=()=>"wood-depth-v166",I&&Wo(r.geometry,"_sroot")){let W=(V,X)=>{let q=V.onBeforeCompile;V.onBeforeCompile=Y=>{q&&q(Y),Y.uniforms.uCrownMask=ta.mask,Y.uniforms.uCrownBox=ta.box,Y.uniforms.uLeafKeep=on.uniforms.uLeafKeep,Y.uniforms.uBarkFlat=jm,Y.vertexShader=Ll+cx+Y.vertexShader.replace("#include <project_vertex>",lx+fx+"#include <project_vertex>"),X&&(Y.fragmentShader=`uniform vec3 uBarkFlat; varying float vGirth;
`+sm+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+im))}};W(M,!0),W(U,!1),U.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=U}else if(Q){let _=await Xm(r);Mt.init(_),Xl.push(r);let H=Ml(r.geometry);xr(M,"tree",Wo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,H),S&&C&&Ym(E);let U=M.onBeforeCompile;if(M.onBeforeCompile=W=>{if(U&&U(W),S){W.uniforms.uOilSun=Dt,W.uniforms.uOilLive=Vt,W.uniforms.uCanopyC=Tc.centers,W.uniforms.uCanopyR=Tc.radii,W.uniforms.uCanopyRight=Tc.right,W.uniforms.uCanopyDepth=Tc.depth;let V=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`,q=Wo(r.geometry,"_leaf_pivot")?Km:"";q&&(W.uniforms.uCrownMask=ta.mask,W.uniforms.uCrownBox=ta.box,W.uniforms.uLeafKeep=on.uniforms.uLeafKeep);let Y=Wo(r.geometry,"_leaf_seed");W.vertexShader=X+(q?Ll:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed;
`+W.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${q}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Wo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${Y?"_leaf_seed":"0.5"};
             #include <project_vertex>`),W.fragmentShader=ko+V+D1+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed; varying float vLightBias;
            `+W.fragmentShader.replace("#include <map_fragment>",_l).replace("#include <opaque_fragment>",`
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


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}W.fragmentShader=W.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},S){let W=new nr({depthPacking:er,map:E,alphaTest:.5,side:it});xr(W,"tree",Wo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,H);let V=W.onBeforeCompile;W.onBeforeCompile=X=>{V(X),Wo(r.geometry,"_leaf_pivot")&&(X.uniforms.uCrownMask=ta.mask,X.uniforms.uCrownBox=ta.box,X.uniforms.uLeafKeep=on.uniforms.uLeafKeep,X.vertexShader=Ll+X.vertexShader.replace("#include <project_vertex>",Km+`
#include <project_vertex>`)),X.fragmentShader=X.fragmentShader.replace("#include <map_fragment>",_l)},W.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=W}M.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${B?"COLOR_0":"none"}, canopy ${Mt.height.toFixed(1)} m x ${Mt.uWidth.value.toFixed(1)} m`)}else r.name.includes(Ee.substrings.clothes)&&(r.userData.shadowDynamic=!0,UA(M),kt.pending=r);let D=B&&!E&&!F&&!(m?.name||"").startsWith(Ee.prefixes.housePart)||R,P=r.userData.uniformPlaster||N||L||z||F||Q||D;P||$o(M,Dt,zt,Vt,{wind:r.name===Ee.nodes.tree||I,turf:r.parent?.name===Ee.nodes.island,glass:!!m?.name?.startsWith(Ee.prefixes.houseWindow),roof:m?.name===Ee.materials.roofPaint1||m?.name===Ee.materials.roofPaint2,bark:I,soft:r.name.includes(Ee.substrings.clothes),stiff:Ke&&r.name.includes(Ee.substrings.clothes),skim:m?.name===Ee.materials.boat||m?.name===Ee.materials.pier,trim:m?.name===Ee.materials.houseRoofEdgeTrim,houseCentre:new j(...j0.center),ground:r.parent?.name===Ee.nodes.island?bo:null,bank:{level:yr.level,time:qo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:m?.name,cast:r.castShadow,receive:r.receiveShadow,response:Q?"translucent canopy":D?"meadow":P?"authored sun/fill":"shared sun/fill"};let G=r.geometry.userData.lod&&a.get(r.geometry.userData.lod.id);G&&oa?G.near?r.userData.lodPending={near:G.near,far:G.far||null}:G.far&&(r.userData.lod={near:r.geometry.index,far:G.far,on:"near"},oa.add(r)):Yn&&!G&&!D&&!Q&&!R&&r.geometry.index&&r.geometry.index.count>=zl*3&&Yn.push(r),ea&&!D&&!Q&&!R&&r.geometry.index&&r.geometry.index.count>=zl*3&&ea.push(r)},i=[];t.traverse(r=>{r.isMesh&&i.push(r)});let u=[],x=performance.now();for(let r=0;r<i.length;r++){let v=i[r];performance.now()-x>4&&($t({type:"stage",stage:"building",frac:r/i.length}),await en(),x=performance.now()),Jl=performance.now();let m=performance.now();await s(v),mt&&u.push([v.name,Math.round(performance.now()-m)])}mt&&(je.visits=u.sort((r,v)=>v[1]-r[1]).slice(0,8)),je.visited=performance.now(),tt.add(t),ql.push(t),Oe.doors=(()=>{let r=t.getObjectByName(Ee.nodes.house);return r?kn.map(v=>r.localToWorld(new j(...v.at))):[]})(),n&&(Oe.view=Qm(n,xt)),Oe.door=Oe.doors[0]||null;{let r=t.getObjectByName(Ee.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let v=r.matrixWorld.clone().invert(),m=new j;es.setKeepOut((E,B)=>(m.set(E,r.matrixWorld.elements[13],B).applyMatrix4(v),m.x>-5.3&&m.x<8.32&&m.z>-8.18&&m.z<1.16))}}let A,l=!1;Oe.prefetch=()=>{if(l||at.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;l=!0;let r=EA(Ks);A=caches.open("isola-world").then(async v=>{if(await v.match(r))return null;let m=await fetch(r,{priority:"low"});if(!m.ok)return null;let E=0,B=Ks?2475592:2188772,C=await(m.body&&typeof TransformStream=="function"?new Response(m.body.pipeThrough(new TransformStream({transform(S,Q){E+=S.byteLength,Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress||0,.55*Math.min(E/B,1))),Q.enqueue(S)}}))):m).blob();return C.size!==(Ks?2475592:2188772)?null:(v.put(r,new Response(C)).catch(()=>{}),C)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},Oe.load=async()=>{if(Oe.state!=="idle"||at.has("nohouse"))return;Oe.state="loading",Oe.t0=performance.now();let r=Oe.T={};Oe.progress=0;let v=A;A=null;let m,E=ts;try{if(m=xx(),Ks){let I=new Xr().setWorkerLimit(Zs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Je);E=new gi().setMeshoptDecoder(sa).setKTX2Loader(I)}let{loadInterior:B}=await import("./interior-SHO5F2U6.js");await B({approaching:v,yieldTask:en,THREE:Ze,scene:tt,loader:E,phone:Ks,still:tn,onProgress:I=>{Oe.T===r&&Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress,I))},root:t,collide:mo,memoryTier:Ke,marks:r,lookat:nf,pose:at.get("interior"),renderer:Je,camera:Ye,fly:An,clipAlso:[Ee.nodes.meadow,Ee.nodes.island],roof:{box:Dc,names:Ee}}),Oe.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Oe.t0)} ms`),Oe.pending&&(Tr().show("100%",null),window.HOUSE_WALK.enter())}catch(B){Oe.state="failed",Tr().hide(),console.error("the house failed to load",B)}finally{Oe.pending&&(Oe.pending=!1,ln.releaseMovement()),m?.(),E!==ts&&E.ktx2Loader.dispose()}},at.has("interior")&&Oe.load();let f=()=>{--jl===0&&sa.useWorkers?.(0),na&&na.dispose()},p=async()=>{let r=m=>$t({type:"stage",stage:"warming",frac:m}),v;for(let m=0;m<2;m++)try{r(.035),v=await(zc||(os||Qp()).then(E=>$m(E,Zs)));break}catch(E){console.warn("meadow load",E),await Promise.allSettled([wi(ip),wi(cp)])}finally{zc=os=null}if(f(),!v){rh("The meadow could not load.");return}{r(.09);let m=v.scene;v=null,m.userData.terrainProfile!==ra.version&&console.warn("meadow: terrain profile "+m.userData.terrainProfile+" vs the core's "+ra.version);let E=[];m.traverse(B=>{B.isMesh&&E.push(B)});for(let B of E)await Oo(),await s(B);if(r(.19),oo&&oo.clearMeadow(m,uA),ga(m,new Set),sr.length&&!at.has("capture")){m.updateMatrixWorld(!0);let B=sr[0].mesh,I=dA().filter(C=>C!==B.material).map(C=>pA(B,C));await f0(Ze,Je,tt,m,I,"meadow",null,C=>r(.19+.19*C)).catch(C=>console.warn("meadow staging",C))}tt.add(m),ql.push(m),je.meadowReady=performance.now(),BA().then(B=>{B&&console.info(`cache: ${B} old world file${B>1?"s":""} removed`)})}};{let r=await ux,v=null,m=null;if(t.traverse(E=>{E.isMesh&&E.userData.treeBark&&E.geometry.attributes._tree_id&&(v=E),E.isMesh&&E.userData.treeCards&&E.geometry.index&&Wo(E.geometry,"_leaf_pivot")&&(m=E)}),v&&r&&Am(r,$r(v.geometry),m&&$r(m.geometry)))if(jm.value.setRGB(...r.flat),tm(v.geometry,Float32Array.from(r.girth,E=>E>=255?1:E/1e3)),v.geometry.userData.pruned===(Ke?"phone":"full")){if(je.treePrune={mode:"baked"},m){let E=Sl(m.geometry,"_leaf_seed");on.attach(m,B=>E.getX(B),!0)}}else{let E=C=>Ax(t,on.keep,r,C==="off"?null:S=>{let Q=r.unitOf1[S];return Q!==65535&&(r.flags[Q]&(C==="all"?1:2))!==0},Oo),B=new Map;for(let C of mt?Ic:[At.treePrune])await en(),B.set(C,await E(C));await en(),ns=um({data:r,bark:v,leaf:m,leafLod:on,leafRows:m&&$r(m.geometry),judge:C=>B.get(C),keepFull:mt});let I=ns.apply(At.treePrune);je.treePrune=I,console.info(`crown (${I.mode}): ${I.shootsDropped} of ${I.shoots} shoots out (${I.judged} judged bare or outside), bark ${I.bark[0]} -> ${I.bark[1]} tris${I.barkFar?`, its far level ${I.barkFar[0]} -> ${I.barkFar[1]}`:""}, leaves ${I.leaf?I.leaf[0]+" -> "+I.leaf[1]:"-"} tris (drawn ${I.leavesDrawn}) in ${I.ms} ms`)}else if(v&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),m){let E=Sl(m.geometry,"_leaf_seed");on.attach(m,B=>E.getX(B))}if(mt&&(window.CROWN_PRUNE=ns),v&&!v.castShadow){let E=YA(v.geometry.attributes.position,Yr.trunk_base_world,10.5);E&&(tt.add(E),bn.push(E))}}je.twigs=performance.now(),await en();let h=M1(t,Ee);if(h){if(Jt.has("warp"))for(let r of h.spots)r.add(dx(r,Dc));Gc.setRoof(h.spots,h.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===Ee.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(Ee.nodes.house),v=null;if(t.traverse(m=>{m.isMesh&&m.material?.name===Ee.materials.doorStep&&(v=m)}),r){r.updateWorldMatrix(!0,!1);let m,E,B=[];r.traverse(F=>{F.material?.name?.startsWith(Ee.prefixes.houseWindow)&&F.geometry.attributes.position.count===4&&B.push(F),F.material?.name===Ee.materials.houseRearDoor&&(m=F),F.material?.name===Ee.materials.housePaintRetint&&(E=F)}),Nd(t,Ee,r);let I=LA(),C=FA(),S=new or().setFromMatrix4(r.matrixWorld).invert();for(let F of[I,C])qi(F.material,Dt,zt,ko,Vt,null,F===C),F.userData.houseWarp=!0,F.castShadow=!0,F.userData.keepPainted=!0,r.add(F),Za.add(F);I.geometry.boundingSphere.radius+=.09,I.customDepthMaterial=new nr({depthPacking:er,side:it});for(let F of[I.material,I.customDepthMaterial])Au(F,an,qo.t,S);Xu(Ze,m,F=>$o(F,Dt,zt,Vt),E,r,B);let{w:Q,d:R}=hr,M=r.localToWorld(new j(hr.x,0,hr.z)),k=new j(1,0,0).transformDirection(r.matrixWorld),N=new j(0,0,1).transformDirection(r.matrixWorld),L=new Ne(k.x,k.z).normalize();rn.c.value.set(M.x,M.z,L.x,L.y),rn.half.value.set(Q/2+.06,R/2+.06),bo&&(bo.uniforms.uStoneFrame.value.copy(rn.c.value),bo.uniforms.uStoneHalf.value.set(Q/2,R/2));let z=r.localToWorld(new j((xt.x[0]+xt.x[1])/2,0,(xt.z[0]+xt.z[1])/2));if(rn.hc.value.set(z.x,z.z,L.x,L.y),rn.hh.value.set((xt.x[1]-xt.x[0])/2-.42,(xt.z[1]-xt.z[0])/2-.42),bo&&(bo.uniforms.uHomeFrame.value.copy(rn.hc.value),bo.uniforms.uHomeHalf.value.copy(rn.hh.value)),v){v.updateWorldMatrix(!0,!1);let F=v.geometry.index?v.geometry.toNonIndexed():v.geometry.clone(),T=r.matrixWorld.clone().invert().multiply(v.matrixWorld),D=F.attributes.position,P=new j,G=new j,_=[],H=-1e9,U=1e9;for(let V=0;V<D.count;V+=3){let X=0,q=0;for(let oe=0;oe<3;oe++)P.fromBufferAttribute(D,V+oe).applyMatrix4(T),X+=P.x/3,q+=P.z/3;if(!(X>1.3&&X<3.16&&q>.62&&q<1.56)){_.push(V);continue}for(let oe=0;oe<3;oe++)G.fromBufferAttribute(D,V+oe).applyMatrix4(v.matrixWorld),H=Math.max(H,G.y),U=Math.min(U,G.y)}if(H>-1e8){let V=new nt;for(let[ce,fe]of Object.entries(F.attributes)){let ee=new fe.array.constructor(_.length*3*fe.itemSize);_.forEach(($,Z)=>ee.set(fe.array.subarray($*fe.itemSize,($+3)*fe.itemSize),Z*3*fe.itemSize)),V.setAttribute(ce,new Ue(ee,fe.itemSize,fe.normalized))}v.geometry.dispose(),v.geometry=V,U-=.23;let X=H-U,q=cu(Q,X,R);q.applyMatrix4(new rt().makeBasis(k,new j(0,1,0),N).setPosition(M.x,U+X/2,M.z)),q.applyMatrix4(v.matrixWorld.clone().invert());let Y=v.material.clone();qi(Y,Dt,zt,ko,Vt),lu(Y);let oe=new Ce(q,Y);oe.name="IQ_door_step_stone",oe.castShadow=v.castShadow,oe.receiveShadow=v.receiveShadow,oe.userData={...v.userData},oe.position.copy(v.position),oe.quaternion.copy(v.quaternion),oe.scale.copy(v.scale),v.parent.add(oe)}let W=kn.find(V=>V.tint&&V.frame===Ee.materials.doorStep);if(W){let V=v.geometry.index?v.geometry.toNonIndexed():v.geometry,X=V.attributes.position,q=r.matrixWorld.clone().invert().multiply(v.matrixWorld),Y=new j,oe=[],ce=[];for(let fe=0;fe<X.count;fe+=3){let ee=0,$=0,Z=0,me=1e9;for(let le=0;le<3;le++)Y.fromBufferAttribute(X,fe+le).applyMatrix4(q),ee+=Y.x/3,$+=Y.y/3,Z+=Y.z/3,me=Math.min(me,Y.y);(ee>W.x[0]-.08&&ee<W.x[1]+.08&&Z>W.hinge[1]-.105&&Z<W.hinge[1]+.035&&me>W.y[0]-.025&&$>W.y[0]+.01?ce:oe).push(fe)}if(ce.length){let fe=de=>{let le=new nt;for(let[ge,pe]of Object.entries(V.attributes)){let Te=new pe.array.constructor(de.length*3*pe.itemSize);de.forEach((_e,Le)=>Te.set(pe.array.subarray(_e*pe.itemSize,(_e+3)*pe.itemSize),Le*3*pe.itemSize)),le.setAttribute(ge,new Ue(Te,pe.itemSize,pe.normalized))}return le},ee=fe(oe),$=fe(ce);for(let de of[ee,$])de.computeBoundingSphere(),de.computeBoundingBox();V!==v.geometry&&V.dispose(),v.geometry.dispose(),v.geometry=ee;let Z=v.material.clone();Z.onBeforeCompile=v.material.onBeforeCompile,Z.customProgramCacheKey=v.material.customProgramCacheKey,Z.color.multiply(new lt(...W.tint)),Z.name=v.material.name+"_frame";let me=new Ce($,Z);me.name="IQ_rear_door_frame",me.castShadow=v.castShadow,me.receiveShadow=v.receiveShadow,me.userData={...v.userData},me.position.copy(v.position),me.quaternion.copy(v.quaternion),me.scale.copy(v.scale),v.parent.add(me)}}}}}console.info("shadow-audit-v166 "+JSON.stringify(Zr.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(Ee.nodes.island),v=new vt().setFromObject(r||t);an.init(v)}if(window.S=tt,window.RENDERER=Je,window.CAM=Ye,window.CTRL=of,window.PHYS={Wind:rs,Grass:an,Tree:Mt,Cloth:kt,Part:sf},Dp(!0),je.halve0=performance.now(),Ke){let r=[];A0(tt,v=>r.push(v),aa);for(let v of r)xi(v,1024)&&await Oo()}je.halve=performance.now();let y=Yn&&Yn.length?Nm(tt,Yn):[],g=ea&&ea.length?Gm(ea):null;Vl=mA(Zr,Ee),wp=[...Vl,...Js.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))];{let r=t.getObjectByName(Ee.nodes.house);r&&(r.updateWorldMatrix(!0,!1),Kl=nl(r.matrixWorld))}tt.traverse(r=>{let v=lc(r,Ee);v&&tn.add(r,v)});let w=ga(tt,new Set([(kt.mesh||kt.pending)&&(kt.mesh||kt.pending).geometry,...y.map(r=>r.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),je.release=performance.now(),Jt.has("warp")){let r=Dc,v={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},m=B=>{Object.assign(B.uniforms,v);let I=/uniform mat4 uShMatrix/.test(B.vertexShader)&&/vShCoord\s*=/.test(B.vertexShader);B.vertexShader=`uniform vec3 uHB0, uHB1;
`+B.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${I?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},E=B=>{if(B.userData.warped)return;B.userData.warped=!0;let I=B.onBeforeCompile,C=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(S,Q)=>{I&&I(S,Q),m(S)},B.customProgramCacheKey=()=>C()+"-warp",B.needsUpdate=!0};tt.traverse(B=>{if(!(!B.isMesh||!B.userData.houseWarp)){for(let I of Array.isArray(B.material)?B.material:[B.material])E(I);B.castShadow&&(B.customDepthMaterial?E(B.customDepthMaterial):(B.customDepthMaterial=new nr({depthPacking:er}),E(B.customDepthMaterial),B.userData.shadowStatic=!0))}})}let b=Zr.find(r=>r.userData.treeBark)?.material.map,d=zA(Yr.trunk_base_world,lo,b);if($o(d.material,Dt,zt,Vt,{bark:!0}),d.castShadow=!0,d.userData.shadowStatic=!0,tt.add(d),tn.add(d,.05),Za.add(d),bo&&Jt.has("grass")){let r=Lu(lo,an,o,oo?.footprint,ia.island);$o(r.material,Dt,zt,Vt,{leafy:!0}),tt.add(r),tn.add(r,lc(r,Ee));let v=o&&Fu(lo,an,o,Ke);v&&($o(v.material,Dt,zt,Vt,{turf:!0}),tt.add(v),Ep.add(v),tn.add(v,lc(v,Ee)));{let m=od(lo,yr.level.value,(E,B,I)=>Rs(E,B,o,oo?.footprint)<I,Ke);$o(m.material,Dt,zt,Vt),tt.add(m),tn.add(m,.05),Ke&&bn.push(m)}{let m=b1(lo,{level:yr.level,time:qo.t},Ke);$o(m.material,Dt,zt,Vt,{leafy:!0}),tt.add(m),m.userData.lod={near:m.geometry.index,far:new Ue(new m.geometry.index.array.constructor(0),1),on:"near"},Yl.add(m),bn.push(m);let E=B1(lo,{level:yr.level},Ke);E.userData.lod={near:E.geometry.index,far:m.userData.lod.far,on:"near"},tt.add(E),Yl.add(E),bn.push(E)}}if(Jt.has("tree")){let[r,v,m,E]=await Promise.all([fetch("./tree-grown.bin?v="+nn).then(M=>M.arrayBuffer()).then(Ou),fetch("./tree-masses.json?v="+nn).then(M=>M.json()),fetch("./tree-paint-value.json?v="+nn).then(M=>M.json()),new Rn().loadAsync("./tree-paint-value.png?v="+nn)]);E.colorSpace=tr,E.minFilter=Ht,E.generateMipmaps=!1;let B=Yr.trunk_base_world,I=r.cutY,C=null,S=null;if(tt.traverse(M=>{if(M.userData.treeCards&&(C=C||M.material.map,M.visible=!1,M.castShadow=!1),M.userData.treeBark){S=S||M.material.map;let k=M.material,N=k.onBeforeCompile,L=k.customProgramCacheKey.bind(k);k.onBeforeCompile=(z,F)=>{N&&N(z,F),z.vertexShader=`varying float vCutY;
`+z.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),z.fragmentShader=`varying float vCutY;
`+z.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+I.toFixed(3)+") discard;")},k.customProgramCacheKey=()=>L()+"-cut",k.needsUpdate=!0,M.castShadow=!1}}),!C){C=na?await na.loadAsync("./tree-leaf-atlas.ktx2?v="+nn):await new Rn().loadAsync("./tree-leaf-atlas.webp?v="+nn),C.flipY=!1,C.colorSpace=fo,C.wrapS=C.wrapT=As,C.needsUpdate=!0,Ym(C);let[M,k]=r.treeBox;Mt.init(new vt(new j(...M),new j(...k))),mo.trunk&&(mo.trunk.x=B[0],mo.trunk.z=B[2])}let Q=m.base,R={tex:E,box:new pt(Q[0]+m.x0,Q[1]+m.y0,1/(m.x1-m.x0),1/(m.y1-m.y0))};for(let M of Wu({grown:r,atlas:C,barkMap:S,leafCutout:_l,domes:v.masses,sun:Dt,shadow:zt,shadowFrag:ko,tree:Mt,time:qo.t,paint:R,trunk:{cutY:I,uv:r.run,base:B},wind:rs,sceneSun:Dt,sceneLive:Vt}))tt.add(M)}(async()=>{$t({type:"stage",stage:"warming"});let r=Promise.resolve(null);oo&&(r=oo.build().catch(S=>(console.error("station failed",S),null)));try{await p()}catch(S){console.error("meadow",S),qn("The meadow could not load.");return}let v=await r;oo&&v&&(Za.add(oo.picnic),Za.add(oo.seat)),await en();try{await sn.prepare(tt,Ye)}catch(S){console.warn("compileAsync",S)}je.compiled=performance.now();let m=[];if(A0(tt,S=>{!S.isDataTexture&&!S.isVideoTexture&&!S.isCubeTexture&&S.version&&S.image?.width&&S.image?.height&&S.image.complete!==!1&&m.push(S)}),await vA(Je,m,S=>$t({type:"stage",stage:"warming",frac:.415+.15*S})),je.uploaded=performance.now(),je.programs=await yA(Je,en),je.bindings=performance.now(),!at.has("capture")){let S=i.filter(Q=>Q.visible&&!Q.isSkinnedMesh&&!Q.geometry.userData.dynamic&&!Array.isArray(Q.material)&&Q.geometry.attributes.position?.count>=16e3);if(S.length){let Q=R=>$t({type:"stage",stage:"warming",frac:.565+.185*R});await f0(Ze,Je,tt,new Ot,S,"island",null,Q).catch(R=>console.warn("island staging",R))}}je.staged=performance.now(),$t({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(S=>requestAnimationFrame(S));let E=performance.now();uf(),je.warm=[Math.round(performance.now()-E)],$t({type:"stage",stage:"warming",frac:.94});let B=xA(Je.getContext());if(kt.pending){let S=kt.pending;await kt.prepare(S,en),kt.pending=null;let Q=KA(M=>$o(M,Dt,zt,Vt));if(tt.add(Q),Za.add(Q),Ke&&(Q.castShadow=!1,bn.push(Q)),!S.castShadow){let M=jA(kt);M&&(tt.add(M),bn.push(M))}let R=S.userData.lodPending;if(R&&oa){S.userData.lodPending=null;for(let M of["near","far"])R[M]&&(R[M]=kt.line.thin(R[M]));S.userData.lod={near:R.near,far:R.far,on:"near"},S.geometry.setIndex(R.near),oa.add(S)}}await B,$t({type:"stage",stage:"warming",frac:1}),await en(),je.warmed=performance.now(),u0(tt,Je,aa),setTimeout(()=>u0(tt,Je,aa),15e3),je.ready=performance.now(),!at.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let S=document.querySelector("meta[name=rooms]")?.getAttribute("content");S&&!at.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:S,fetchPriority:"low"}))},4e3),oo&&v&&import("./host-35MK3TIC.js").then(({createSeat:S})=>{eo=S({renderer:Je,camera:Ye,scene:tt,station:oo,sea:Bn,pano:Jn.panoTex,onChange:Q=>{es.setQuiet(Q),Q||(Ye.fov=An.fov0,Ye.updateProjectionMatrix(),ln.releaseMovement(),ln.syncFromCamera())}}),mt&&(window.FISHSEAT=eo),eo&&at.get("fish")==="seat"&&eo.sit()}).catch(S=>console.warn("the fishing seat did not load",S)),oo&&mt&&(window.STATION=oo);let I=(S,Q)=>Math.round(je[Q]-je[S]);console.info(`load: fetch ${I("t0","fetched")} ms, parse ${I("fetched","parsed")} ms, build ${I("parsed","visited")} ms, finish ${I("visited","ready")} ms (warm-up included)`),window.T_LOAD=je;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),$t({type:"ready"}),kp.ready(),Vc.ready(),mt&&at.get("off")){let S=new Set(at.get("off").split(","));if(S.has("post")&&Tp(!1),S.has("mirror")&&(At.noMirror=!0),S.has("shadow")&&(Je.shadowMap.enabled=!1),S.has("meadow"))for(let{mesh:Q}of sr)Q.visible=!1;S.has("tree")&&tt.traverse(Q=>{Q.isMesh&&Q.geometry.attributes._tree_id&&(Q.visible=!1)}),S.has("water")&&Bn&&(Bn.visible=!1),console.info("off: "+[...S].join(", "))}if(ts.loadAsync("./fish.glb?v="+nn).then(S=>{let Q=null;S.scene.traverse(R=>{R.isMesh&&!Q&&(Q=R)}),Q&&es.leap.setModel(Q)}).catch(S=>console.warn("fish.glb did not load; no fish leaps",S)),g){for(let S of g)tn.has(S.o)&&(S.corners=S.positions.slice());je.lightenPending=!0,Um(g,{workerUrl:new URL("./simplify-worker.js?v="+wr,import.meta.url).href,ratio:.04,error:.4,fine:{errors:ix,moving:ea.filter(S=>S.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||S===kt.mesh||S===kt.pending)}}).then(S=>{je.mirrorFar=S;for(let Q of g)Q.o.userData.lod&&Uc.add(Q.o),Q.corners&&(tn.levelsOf(Q.o,Q.corners),Q.corners=null);console.info("mirror levels (desktop): "+S.map(Q=>`${Q[0]} ${Q[1]} -> ${Q[2]}`).join("; ")+` in ${S[0]?S[0][3]:0} ms`)},S=>console.warn("mirror levels failed; the mirror keeps every triangle",S)).finally(()=>{je.lightenPending=!1})}if(Yn&&Yn.length){je.lightenPending=!0;let S=(kt.mesh||kt.pending)&&(kt.mesh||kt.pending).geometry;Pm(Yn,y,{workerUrl:new URL("./simplify-worker.js?v="+wr,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([S])}).then(Q=>{je.lightened=Q;for(let R of Yn)R.userData.lod&&(oa.add(R),tn.levelsOf(R));console.info("lightened (phone): "+Q.map(R=>`${R[0]} ${R[1]} -> ${R[2]} near / ${R[3]} far tris`).join("; ")+` in ${Q[0]?Q[0][4]:0} ms`)},Q=>{console.warn("lightening failed; the phone keeps every triangle",Q),ga(tt,new Set([(kt.mesh||kt.pending)&&(kt.mesh||kt.pending).geometry]))}).finally(()=>{je.lightenPending=!1,je.lighten=performance.now()})}if(cn.readyAt||(cn.readyAt=performance.now()),Ke){let S=new Io,Q=new rt,R=new so;kt.seen=()=>{let M=kt.mesh;return!M||M.castShadow||!M.visible?!!M&&M.castShadow:(M.geometry.boundingSphere||M.geometry.computeBoundingSphere(),R.copy(M.geometry.boundingSphere).applyMatrix4(M.matrixWorld),R.radius+=1,Q.multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse),S.setFromProjectionMatrix(Q),S.intersectsSphere(R))}}at.get("tier")==="phone"&&fn.wholeLadder()})()},e=>{wi(Ul),console.error("island_world.glb failed to parse",e),qn("The island could not load.")});var Rp=!0,sn=Kh({renderer:Je,samples:mt&&+at.get("msaa")||(Ke&&!ef?4:2),halfKuwahara:!1});fp=!0;gA(sn.target);mt&&(window.POST=sn);var kp=Uh({renderer:Je,scene:tt,extraTextures:aa,build:wr,overlay:at.has("stats"),tier:()=>({memory:Ke,touch:document.body.classList.contains("touch"),applied:cn.applied,ladderOn:cn.on}),load:()=>je,targets:()=>{let e=Je.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...sn.targets()),Bn){let n=Bn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ys.light&&Ys.light.shadow.map&&t.push({name:"shadow",w:Ys.light.shadow.mapSize.x,h:Ys.light.shadow.mapSize.y,bpp:8}),Pc.cache&&t.push({name:"shadow cache",w:Pc.cache.width,h:Pc.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(qo.on=!1);gp();function Tp(e){Rp=e}var{SUN:Ys,placeSun:wx,setLiveLight:Dp,updateShadowMapSize:Ex,updateShadowUniforms:bx}=mm({scene:tt,oilSun:Dt,plasterLive:Vt,visibleSunOn:tf,shadow:zt,knobs:At}),Pc=pm({renderer:Je,light:Ys.light,knobs:At});mt&&(window.SHADOW_CACHE=Pc);{let e=Je.shadowMap,t=e.render,n=Mt,o=new Ne,a=n.uBranch.value.map(()=>new Ne);e.render=function(...c){if(!(Ke&&At.shadowHold&&At.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let s=n.uFlutter.value,i=[wt.heave.value,wt.roll.value,wt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((u,x)=>{a[x].copy(u),u.set(0,0)}),n.uFlutter.value=0,wt.heave.value=wt.roll.value=wt.pitch.value=0;try{return t.apply(this,c)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((u,x)=>u.copy(a[x])),n.uFlutter.value=s,[wt.heave.value,wt.roll.value,wt.pitch.value]=i}}}if(mt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Ct,camera:Ye,FLY:An,setCamMode:pp,restoreHero:rf,LOOKAT:nf,HOME_DROP:up,postMat:sn.material,Wind:rs,WIND:qo,placeSun:wx,HORIZON:rx,applyHorizon:mp,COLLIDE:mo,groundY:lo,windowVariants:nc,TERRAIN_PROFILE:ra,setPainterly:Tp,setLiveLight:Dp,VISIBLE_SUN:Kc,BUILD:wr})}var Bx=document.getElementById("fps"),Hl=0,Nl=performance.now(),js=performance.now(),Xa=0,_c=0,$a=la;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{js=performance.now()},{passive:!0});var Zm=0,Pl=performance.now(),Gl=new j;function zp(){if(!Oe.door||Oe.state==="ready"||Oe.pending||at.has("nohouse"))return;Ye.getWorldDirection(Gl);let e=!1;for(let t of Oe.doors){let n=t.x-Ye.position.x,o=t.z-Ye.position.z,a=Math.hypot(n,o);a>30||Math.abs(Ye.position.y-t.y)>3||(Oe.state==="idle"&&a<20&&Oe.prefetch(),a<4.5&&n*Gl.x+o*Gl.z>.35*a&&(e=!0))}Oe.byDoor=e,e?Tr().show(Oe.state==="failed"?"try again":iA.in,()=>{An.on||pp("fly"),ln.releaseMovement(),Oe.pending=!0,Tr().show("0%",null),Oe.state==="failed"&&(Oe.state="idle"),Oe.load()}):Tr().hide()}var Lc=wA(Je.getContext()),ep={position:new j,rotation:new Yt,projection:new rt,w:0,h:0,remember(){this.position.copy(Ye.position),this.rotation.copy(Ye.quaternion),this.projection.copy(Ye.projectionMatrix),this.w=Je.domElement.width,this.h=Je.domElement.height},unchanged(){return this.w===Je.domElement.width&&this.h===Je.domElement.height&&this.position.distanceToSquared(Ye.position)<1e-8&&1-Math.abs(this.rotation.dot(Ye.quaternion))<1e-10&&this.projection.equals(Ye.projectionMatrix)}};Je.setAnimationLoop(e=>{if(!je.ready)return;let t=Lc.ready(),n=performance.now(),o=Oe.pending&&Oe.state==="loading";if(o&&(Tr().show(Math.min(99,Math.round(100*Oe.progress))+"%",null),(!t||!fn.resizePending)&&ep.unchanged()&&(Lc.slow||Oe.view?.covered(Ye)))){_c=Xa=0,Pl=n;return}ln.active()&&(js=n);let a=!(eo&&eo.busy)&&n-js>($a?2e4:2e3),c=At.dragFps!==!1&&n-js<400,i=a&&window.HOUSE_WALK?.cat?.inAction()?$a?1e3/30:1e3/60:$a?1e3/20:1e3/30,u=o?1e3/12:a?i:$a&&!c?1e3/30:0;if(mt&&(window.__rest={idle:a,minInterval:u,sinceInput:Math.round(n-js),touch:$a}),e>0||(e=n),u||(Xa=0),u){if(e<Xa-4)return;Xa=e-Xa>u?e+u:Xa+u}let x=performance.now(),A=_c?e-_c:x-Pl;_c=e;let l=A/1e3,f=Math.min(l,a?1/15:1/30),p=Math.min(l,.1);cn.on&&cn.readyAt&&x-cn.readyAt>3e3&&!a&&!o&&fn.tierStep(A,x,$a?40:20),cn.readyAt&&kp.frame(A),Pl=x,qo.on&&(Zm+=f,rs.step(f),an.step(f),Mt.step(f),kt.step(f)),qo.t.value=Zm,Jn.update(p),es.update(p),Gc.update(p),t&&_p(),eo&&eo.busy?eo.tick(p):(An.on?xp(p):yp(p),zp(),ca.tick(p)),sf.update(Ye.position,x/1e3),x-Nl>=500&&(Bx.textContent=`${Math.round(Hl*1e3/(x-Nl))} fps \xB7 wind ${rs.U.toFixed(1)} m/s`,Hl=0,Nl=x),!An.on&&!(eo&&eo.busy)&&(of.update(),vp(null)),eo&&eo.near(Ye.position),t&&(Hl++,uf(e),Oe.state==="loading"||Oe.state==="idle"&&Oe.byDoor?(ep.remember(),Lc.submitted()):Lc.clear())});var Fc=!0,tp=-1,op=0,$l=0;function _p(){fn.resizeForFrame()&&(Ye.aspect=innerWidth/innerHeight,An.fov0=hp(Ye.aspect),eo?.busy||(Ye.fov=An.fov0),mp())}function uf(e=performance.now()){fn.resizePending&&_p(),window.HOUSE_WALK?.cat?.advance(e),ns&&At.treePrune!==ns.mode&&ns.apply(At.treePrune),$l++;let t=.5*Je.domElement.height*Math.abs(Ye.projectionMatrix.elements[5]),n=on.update(Math.hypot(Ye.position.x-Mt.cx,Ye.position.z-Mt.cz),t);if(on.main(),Ke){Hc.update(Ye);let i=oa.update(Ye),u=performance.now();(At.shadowHold&&At.shadowEveryFrame!==!0?i||Math.abs(n-tp)>.05||u-op>4e3:At.shadowEveryFrame!==!1||($l&1)===1)&&(Fc=!0,tp=n,op=u),Je.shadowMap.autoUpdate=!1,Je.shadowMap.needsUpdate=Fc,Fc=!1}Uc&&At.eyeLevel!==!1&&Uc.eye(Ye,t,At.eyePx),Za.update(Ye)&&(Fc=!0),Ep.update(Ye),Yl.update(Ye);for(let i of Js)i.update(Ye);Xs&&Xs.updateCamera(Ye,yr.level,eo?.busy,eo&&oo.SEAT),Ex(),bx(),Id(qo.t.value),Oc.value=At.lodOff?0:1,At.mirrorKeep!==void 0&&(Af.value=At.mirrorKeep),l0(Ye,1,Oc.value>=.5,At.lodRangeOff);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Oe.byDoor)&&At.doorView!==!1&&Oe.view,c=At.roomView!==!1&&o?.windows,s=eo?.seated&&!Ke&&Je.shadowMap.autoUpdate&&At.bankShadows!==!1&&gm(Ye,Dt.value,Mt);try{if(s)for(let u of Xl)u.castShadow&&(Fl.push(u),u.castShadow=!1);let i=At.sightLines===!1?null:Vl;a&&a.begin(Ye,Bn,sr,Js,i),c&&c.begin(Ye,o.doors,Je.shadowMap,ql,Bn,sr,Js,At.roomInMirror?null:bn,At.roomRanges!==!1,i,Oe.view),Rp?sn.render(tt,Ye,At):Je.render(tt,Ye)}finally{for(;Fl.length;)Fl.pop().castShadow=!0;ox(),c&&c.end(),a&&a.end()}}window.RENDER_ONCE=uf;mt&&(window.BODIES=tn);window.STEP=e=>{An.on?xp(e):yp(e),zp()};window.HOUSE=Oe;np();
