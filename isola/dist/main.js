import{$ as g1,A as $l,B as Zl,C as Ji,D as r1,E as a1,F as Xi,G as s1,H as i1,I as c1,J as e0,K as l1,L as f1,M as Ir,N as Ga,O as Oa,P as $i,Q as h1,R as Zi,U as m1,Z as p1,a as Xn,b as vt,ba as o0,c as ZA,ca as v1,d as Xr,da as x1,ea as y1,fa as w1,g as ve,ga as E1,h as Mt,ha as b1,i as Pa,ia as B1,j as e1,ka as Wa,l as en,la as n0,ma as ec,n as tn,na as r0,o as uo,oa as I1,p as Tn,pa as C1,qa as tc,ra as S1,sa as oc,t as Ki,u as Dn,v as t1,w as Yi,x as o1,y as n1,z as ln}from"./chunk-BXUV7ZK5.js";import{a as ji,b as Xl,c as A1,d as t0,e as u1,f as d1}from"./chunk-SPIK5QBZ.js";import{$ as Vl,A as Fo,Aa as Me,B as Ho,Bb as jA,C as _a,Ca as FA,Cb as Vi,D as kn,Da as gt,Db as Jn,E as wA,Ea as Gi,Eb as JA,F as EA,Fa as Oi,G as bA,Ga as Ao,H as BA,Ha as No,Hb as XA,I as IA,J as CA,Ja as HA,Jb as Na,K as SA,Ka as Wi,L as MA,La as Jr,M as ql,Ma as Ut,Mb as jl,N as RA,Na as NA,Nb as $A,Oa as PA,Ob as Jl,Pa as Fa,Pb as Ke,Qa as GA,Ra as jn,T as jr,U as Er,V as Eo,Va as Ro,W as QA,X as kA,Xa as OA,Y as TA,Za as WA,_ as za,_a as UA,a as Vr,aa as DA,b as Kr,ba as Tt,c as AA,ca as _e,cb as qA,d as uA,da as br,e as dA,eb as Kl,f as Ul,fb as VA,g as at,ga as pt,gb as KA,ha as Br,hb as Ui,i as hA,ia as _A,ib as YA,j as mA,ja as oo,k as pA,ka as j,kb as qi,l as gA,la as dt,lb as Qo,m as vA,ma as Yt,mb as Yl,n as xA,na as Pi,o as Us,oa as Ze,p as Kn,qa as La,qb as Ha,r as Yn,ra as lt,ta as ht,u as Gt,ua as qs,va as Le,w as Ni,wa as zA,x as po,xa as LA,y as yA,ya as ze,z as Yr,za as et}from"./chunk-Y3J2SMRY.js";import"./chunk-WOT6VMZA.js";function M1(e,t,n=!0){let o=e.geometry,a=o.attributes._flower_root,s=o.index;if(!a||!s)return null;let c=[],l=[],h=new Map,u=o.attributes.position,A=new j;for(let B=0;B<s.count;B+=3){let b=s.getX(B),v=Math.floor(a.getX(b)/12)*128+Math.floor(a.getZ(b)/12),w=h.get(v);w||(w={box:new dt,indices:[],ordinal:[],far:[],starts:[]},h.set(v,w));let E=t?.get(b);if(E){for(let r=0;r<E.length;r+=3)l.push(B),w.starts.push(B);w.far.push(...E),c.push(...E)}w.ordinal.push(B);for(let r=B;r<B+3;r++){let y=s.getX(r);w.box.expandByPoint(A.fromBufferAttribute(u,y)),w.indices.push(y)}}if(h.size<2)return null;let i=c.length?Uint32Array.from(l):null;i&&o.setIndex(new Le(new s.array.constructor(c),1));let f=e.matrixWorld.getMaxScaleOnAxis(),d=[];for(let[B,b]of h){let v=new et;for(let[C,I]of Object.entries(o.attributes))v.setAttribute(C,I);let w=b.indices.length,E=new s.array.constructor(w+b.far.length);E.set(b.indices),E.set(b.far,w),v.setIndex(new Le(E,1)),v.setDrawRange(0,w),v.boundingBox=b.box,v.boundingSphere=b.box.getBoundingSphere(new Yt);let r=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);v.boundingSphere.radius=(r.length()*.5+.52)/f;let y=new Me(v,e.material);y.name=e.name+"_field_"+B,y.position.copy(e.position),y.quaternion.copy(e.quaternion),y.scale.copy(e.scale),y.updateMatrix(),y.matrixAutoUpdate=!1,y.customDepthMaterial=e.customDepthMaterial,y.castShadow=e.castShadow,y.receiveShadow=e.receiveShadow,y.renderOrder=e.renderOrder,y.userData=e.userData,e.parent.add(y);let x=b.box.clone().applyMatrix4(e.matrixWorld);d.push({mesh:y,ordinal:Uint32Array.from(b.ordinal),offset:w,region:x,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let m=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function p(B,b){let v=0,w=B.length;for(;v<w;){let E=v+w>>>1;B[E]<b?v=E+1:w=E}return v*3}function g(B){let b=n?o.drawRange.count:1/0,v=B.position.distanceTo(m.center)>m.radius+21;e.visible=v,v&&i&&o.setDrawRange(0,p(i,b));for(let w of d){let{mesh:E,ordinal:r,offset:y,region:x,far:C}=w;if(v){w.small=!!C,E.visible=!1;continue}w.small=C&&x.distanceToPoint(B.position)>(n?w.small?10:13:w.small?15:19);let I=p(w.small?C:r,b);E.geometry.setDrawRange(w.small?y:0,I),E.visible=I!==0}}return{meshes:d.map(B=>B.mesh),update:g}}var Vs=2*Math.PI,{sin:fn,cos:Ua}=Math,$r=e=>e-Math.floor(e),qa=e=>Math.min(1,Math.max(0,e));function Sg(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),a=[];for(let s=0;s<o.length;s+=8)a.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return a}async function R1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,a=Sg(n.userData.plants),s=new j,c=e.matrixWorld.clone().invert(),l=a.length*86,h=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),i=new Uint16Array(l),f=new Uint8Array(l),d=new Uint8Array(l),m=new Uint8Array(l),p=new Uint32Array(a.length*3*80),g=0,B=0,b=0;function v(E,r,y){p[B++]=E,p[B++]=r,p[B++]=y}for(let E of a){let ee=function(re,we,Ae,ke,K,ue,Ie,Fe){let Te=g++;return s.set(re,we,Ae).applyMatrix4(c),h[Te*3]=s.x,h[Te*3+1]=s.y,h[Te*3+2]=s.z,u[Te*3]=r,u[Te*3+1]=y,u[Te*3+2]=x,A[2*Te]=Math.round(65535*qa(ue)),A[2*Te+1]=Math.round(65535*qa(Ie)),i[Te]=Math.round(65535*qa(ke)),f[Te]=K,m[Te]=H,d[Te]=Math.round(255*qa(Fe/1.5)),Te},$=function(re,we,Ae,ke,K){let ue=ee(re,we,Ae,ke,0,0,K,.74);ee(re,we,Ae,ke,0,1,K,1.08),Z>=0&&(v(Z,Z+1,ue),v(ue,Z+1,ue+1)),(K===0||K===.61||K===.95||K===1)&&oe.push(ue),Z=ue},ye=function(re,we,Ae,ke,K,ue,Ie,Fe){let Te=Ua(re),ot=fn(re),Xe=we*Te-Ae*ot,Ne=we*ot+Ae*Te,ct=Xe*me+ke*ie;return ee(V+P*(k*ct-z*Ne),O+P*(ke*me-Xe*ie),X+P*(z*ct+k*Ne),1,K,ue,Ie,Fe)};b&&!(b%32)&&await t(),b++;let{x:r,y,z:x}=E,C=$r(fn(21.92*r+43.17*x)*31415.926),I=$r(C*23.47),M=$r(C*137.16),Q=$r(C*317.13)*Vs,k=Ua(Q),z=fn(Q),S=fn(1.13*r+.62*x)*fn(.84*x-.45*r),R=C<.1+.15*Math.max(0,S)?3:C>.96+.1*Math.min(0,S)?4:E.yellow??I>.5?2:1,_=R===4,T=R===2,F=R===3,L=E.n&&E.h/E.n>.13&&E.h/E.n<.65,N=(L?E.h/E.n:.32+.1*I)*(.96+.28*(M-.42)+.068*S+(_?.19:T?-.04:F?-.08:0)),P=(.046+.018*I)*qa(N*3.8+.14)*(_?.66:F?.77:T?.87:1),H=Math.round(255*qa(N*2.45)),G=L?Math.min(.76,.57*N/Math.max(.001,Math.hypot(E.dx,E.dz)/E.n)):0,W=L?E.dx*G/E.n:.07*k,U=L?E.dz*G/E.n:.07*z,q=(_?.07:.022)+.012*I,V=r+W+k*q,O=y+N,X=x+U+z*q,ne=g,te=[],oe=[];o.set(ne,te);let Z=-1;for(let re of[0,.32,.61,.82]){let we=re*re,Ae=re*(1.16-.16*re),ke=_?.028*we:q*we,K=r+W*Ae+k*ke,ue=y+re*N,Ie=x+U*Ae+z*ke;if($(K,ue,Ie,we,re),re===0||re>.7)continue;let Fe=Q+(re<.5?2.56:-.42)+M*.8,Te=Ua(Fe),ot=fn(Fe),Xe=(re<.5?.096:.072)*(.71+.49*I),Ne=(nt,Et,ft,Pt)=>ee(K+(Te*nt-ot*Et)*Xe,ue+ft*Xe,Ie+(ot*nt+Te*Et)*Xe,we,6,.5+Et*1.98,nt,Pt),ct=Ne(0,0,0,.67),fe=Ne(.51,-.24,.37,.87),Oe=Ne(.52,0,.31,1.18),We=Ne(.55,.22,.4,.74),rt=Ne(1,0,.73+M*.19,1.21);te.push(ct,fe,rt,ct,rt,We),v(ct,fe,Oe),v(ct,Oe,We),v(fe,rt,Oe),v(Oe,rt,We)}_&&($(V-.073*k,O+.002,X-.073*z,.86,.91),$(V-.046*k,O+.026,X-.046*z,.96,.95),$(V-.022*k,O+.014,X-.022*z,.995,.98)),$(V,O,X,1,1);for(let re=1;re<oe.length;re++){let we=oe[re-1],Ae=oe[re];te.push(we,we+1,Ae,Ae,we+1,Ae+1)}let de=_?1.85+.28*I:.108+.5*$r(C*52.1),me=Ua(de),ie=fn(de),he=ye(0,0,0,-.145,7,.5,0,.68),Ce=g;for(let re=0;re<5;re++)ye(re*Vs/5,.306,0,.066,7,re/4,1,.89+.19*fn(re*3+Q));for(let re=0;re<5;re++)v(he,Ce+re,Ce+(re+1)%5);let Be=_||T||F?5:8,Se=_?1.25:T?.71:F?.28:.31+.12*M,ae=ye(0,0,0,0,R,.5,0,.73),pe=[];for(let re=0;re<Be;re++){let we=C*Vs+Vs*re/Be,Ae=.91+.167*$r(C*27+9.13*re),ke=(F?.335:_?.548:T?.5:.271)*Ae,K=Se*(.77+.47*$r(re*4.31+17*C)),ue=.99+.161*Ua(we+Q-.45)+.103*fn(re*71.3+C),Ie=(fe,Oe,We,rt)=>ye(we,fe*Ae,Oe*ke,We,R,.5+.5*Oe,fe,rt*ue),Fe=Ie(.43,-.89,.39*K,.85),Te=Ie(.45,.91,.42*K,.98),ot=Ie(.748,-1,.8*K+.09,1.12),Xe=Ie(.787,.98,.82*K+.073,.96),Ne=Ie(.96,-.491,K+.032,1.18),ct=Ie(1,.4,.906*K,1.02);if(pe.push(ot,ct),T||_){let fe=Ie(.591,0,.34*K,.81);v(ae,Fe,fe),v(ae,fe,Te),v(Fe,ot,fe),v(ot,Ne,fe),v(fe,Ne,ct),v(fe,ct,Xe),v(fe,Xe,Te)}else v(ae,Fe,Te),v(Fe,ot,Ne),v(Fe,Ne,Te),v(Te,Ne,ct),v(Te,ct,Xe)}for(let re=0;re<pe.length;re++)te.push(ae,pe[re],pe[(re+1)%pe.length]);let se=ye(0,0,0,0,5,.5,.5,.48),le=ye(0,0,0,_?.53:T?.302:.244,5,.5,.5,1.19),Ee=g,Qe=_?5:T?6:8,De=_?.107:T?.163:.193+.022*I,Re=_?.344:T?.192:.122;for(let re=0;re<Qe;re++){let we=Vs*re/Qe;ye(we,De,0,Re+.025*(re%2),5,.5+.5*Ua(we),.5+.5*fn(we),.89+.137*fn(we))}for(let re=0;re<Qe;re++){let we=Ee+re,Ae=Ee+(re+1)%Qe;v(le,we,Ae),v(se,Ae,we)}}if(g>l||B>p.length)throw Error("Flower field exceeded its bounds");let w=(E,r,y,x=!1)=>n.setAttribute(E,new Le(r.subarray(0,g*y),y,x));return w("position",h,3),w("_flower_root",u,3),w("uv",A,2,!0),w("_flower_flex",i,1,!0),w("flowerForm",f,1),w("flowerWind",m,1,!0),w("flowerTone",d,1,!0),n.deleteAttribute("normal"),n.setIndex(new Le(g<=65535?Uint16Array.from(p.subarray(0,B)):p.subarray(0,B),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var Q1=`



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
`;var Mg=.35,Rg=.7,Ks={top:7.75,fall:.812,ridge:-3.52};function Qg(e=0){let t=Mg+e,[n,o]=vt.x,[a,s]=vt.z,c=Math.SQRT1_2,l=Math.hypot(1,Ks.fall),h=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let i=u>0?o-t:n+t,f=A>0?s-t:a+t;h.push([u*c,0,A*c,c*(u*i+A*f-Rg)])}for(let u of[1,-1])h.push([0,1/l,u*Ks.fall/l,(Ks.top-1.3*e+u*Ks.fall*Ks.ridge)/l]);return h}var kg=.55;function Ys(e,t=0){let n=t?null:Ys(e,kg),o=new br().setFromMatrix4(e),a=new j().setFromMatrixPosition(e),s=new j,c=Qg(t).map(([b,v,w,E])=>(s.set(b,v,w).applyMatrix3(o),[s.x,s.y,s.z,E+s.dot(a)])),l=c.length,h=new Float64Array(l),u=Float64Array.from(c.flat()),A=e.clone().invert(),i=0,f=0,d=0;function m(b){if(s.copy(b).applyMatrix4(A),s.x>vt.x[0]-.1&&s.x<vt.x[1]+.1&&s.z>vt.z[0]-.1&&s.z<vt.z[1]+.1)return!1;n?.from(b),i=b.x,f=b.y,d=b.z;for(let v=0;v<l;v++)h[v]=c[v][0]*i+c[v][1]*f+c[v][2]*d-c[v][3];return!0}function p(b,v,w){let E=0,r=1;for(let y=0,x=0;y<l;y++,x+=4){let C=h[y],I=u[x]*b+u[x+1]*v+u[x+2]*w-u[x+3];if(C>0){if(I>=0)return!1;let M=C/(C-I);M>E&&(E=M)}else if(I>0){let M=C/(C-I);M<r&&(r=M)}if(E>=r)return!1}return!0}function g({min:b,max:v}){if(!p((b.x+v.x)/2,(b.y+v.y)/2,(b.z+v.z)/2))return!1;for(let w=0;w<8;w++)if(!p(w&1?v.x:b.x,w&2?v.y:b.y,w&4?v.z:b.z))return!1;return!0}function B({min:b,max:v}){for(let w=0,E=0;w<l;w++,E+=4)if(h[w]>0&&u[E]*(u[E]>0?b.x:v.x)+u[E+1]*(u[E+1]>0?b.y:v.y)+u[E+2]*(u[E+2]>0?b.z:v.z)-u[E+3]>=0)return!0;return!1}return{from:m,hides:g,apart:B,through:p,solid:!0,self:n}}var{cos:nc,sin:Va,abs:k1,PI:Tg}=Math,$n=-1.921;function T1(e,t,n){function l(A,i,f,d,m,p,g=.004){let B=ve(...A),b=ve(...i).sub(B),v=b.length();b.normalize();let w=(k1(b.y)>.92?ve(0,0,1):ve(0,1,0)).cross(b).normalize(),E=b.clone().cross(w),r=f/2,y=d/2,x=g,C=[[-r,-y+x],[-r+x,-y],[r-x,-y],[r,-y+x],[r,y-x],[r-x,y],[-r+x,y],[-r,y-x]],I=Va(8*p)*.246,M=nc(7*p)*.726,Q=(z,S)=>{let[R,_]=C[S%8],T=B.clone().addScaledVector(b,v*z).addScaledVector(w,R).addScaledVector(E,_),F=T.z<.798?.63:1,L=.53+.29*(1+_/y)+.18*k1(R)/r+.06*nc(p);return t(T,m,F*L,v*(z-.5)+I,M+.73*_+.64*R,-42,p)},k=e.mark().vertex;for(let z=0;z<8;z++)Q(0,z),Q(1,z);for(let z=0;z<8;z++){let S=k+z*2,R=k+(z+1)%8*2;e.face(S,R,S+1,R+1,!1),z>0&&z<7&&(e.face(k,R,S,void 0,!1),e.face(k+1,S+1,R+1,void 0,!1))}for(let z=0;z<16;z+=4){let S=k+z,R=k+(z+4)%16;e.farFace(S,R,S+1,R+1)}e.farFace(k,k+12,k+4,k+8),e.farFace(k+1,k+5,k+13,k+9)}function h(A,i,f,d){e.grid(3,8,(m,p)=>{let g=Mt*m,B=d*(1-.93*p*p*p),b=ve(A+B*nc(g),i+B*Va(g),f+d*(1.71*p-1.56*p*p)-.001);t(b,p===1?5650464:p>0?13215074:5390387,.95+.31*Va(g))},!1)}let u=$n;for(let A of[-1,1]){let i=u+A*.322;l([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),l([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),l([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),h(i,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let i=u+A*.474;l([i,.497,.747],[i,.497,1.023],.036,.177,8476727,A+4),l([i,.59,.74],[i,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let i of[.461,.536])h(u+A*.466,i,1.057,.006);e.grid(5,21,(A,i)=>{let f=.562+.008*Va(Tg*i)+.004*Va(27*A+4*i)+.003*nc(28*i+A),d=ve(u+(A-.5)*.932,f,1.026-.247*i);t(d,n(4732704,6309936,i),.64+.18*Va(13*A+6*i),2*A-1,i,-85,0)},[3,2])}var{cos:it,sin:Pe,abs:rc,PI:bo}=Math,Dg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],a0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],_g=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ka(e,t,n,o){return a=>{let s=1-a;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*a).addScaledVector(n,3*s*a*a).addScaledVector(o,a*a*a)}}function D1(e,t=[]){let n=[],o=new lt,a=new lt,s=[{vertex:0,near:0,far:0}],c=(v,w,E)=>o.set(v).lerp(a.set(w),E),l=ve(0,0,0),h=0,u=0;function A(v,w,E=1,r=0,y=0,x=0,C=0){let I=e.point(l.set(v.x+h,v.y-u,v.z),w,E);return n.push(Math.round(127*r),Math.round(127*y),x,Math.round(125*Pe(C*19.3))),I}function i(v,w,E,r,y){let x,C,I;e.grid(r,4,(M,Q,k)=>{if(!k){x=v(Q);let _=v(Q+.001).sub(v(Q-.001)).normalize();C=_.clone().cross(ve(1,0,.47)).normalize(),I=_.cross(C)}let z=Mt*M,S=w+(E-w)*Q,R=x.clone().addScaledVector(C,S*it(z)).addScaledVector(I,S*Pe(z));A(R,c(4608817,9349972,Q),.86+.26*it(z+.5),2*M-1,Q,0,y)},[1,r>7?4:3])}function f(v,w,E,r,y,x,C=!1){let I=it(w),M=Pe(w),Q=.59*Pe(x*7),k=Pe(x*3.4)>.26,z=C?k?5276754:9675598:k?7379288:10990417,S=C?4:E>.105?7:5,R=C?2:4;e.grid(S,R,(_,T)=>{let F=2*_-1,L=rc(F),D=Pe(bo*(.005+.99*T)),N=.96+.046*Pe(T*27+x)+.043*Pe(T*35+F),P=C?1+.13*Pe(11*T+x)+.086*it(7*T):1,H=r*P*D**(C?.62:.86)*(.54+.97*T)*F*N,G=T*E,W=.218*E*Pe(x*4)*T*T,U=Q+.53*Pe(x*6+.7)*T+.128*Pe(7*T+x),q=H*it(U)+W,V=y*T+E*(.26*Pe(T*bo*.97)-.095*T*T)+H*Pe(U)+r*D*(.163*L+.132*Pe(T*8+x)*F),O=v.clone().add(ve(I*G-M*q,V,M*G+I*q));O.z=Math.max(.818,O.z);let X=k?1129520:1327920,ee=(.192+.73*T)*(.93+.15*Pe(x)),ne=.61+.28*T+.23*it(w),te=(C?.98:1.06)*ne*(1-.22*F+.14*L+.09*Pe(T*7+x))*(.58+.51*Math.min(1,Math.max(0,(O.y-.54)*6.9)));A(O,c(X,z,ee),te,F,T,42,x)},[R,Math.ceil(S/2)])}function d(v,w,E){let[r,y,x,C,I,M,Q,k,z,S]=v,R=S>1,_=ve($n+r,y,x),T=ve(C,I,M).normalize(),F=ve(0,1,0).cross(T).normalize(),L=T.clone().cross(F),D=O=>F.clone().multiplyScalar(it(O)).addScaledVector(L,Pe(O)),N=(O,X,ee)=>_.clone().addScaledVector(T,Q*X).addScaledVector(D(O),Q*ee),P=E*3.81,H=w.clone().lerp(_,.43).add(ve(.03*Pe(E),.024,-.019*it(E*4))),G=Ka(w,H,N(0,-1.06,0),_);i(G,.0039,.0027,8,E);let W=Math.atan2(x-w.z,$n+r-w.x);for(let O=0;O<(R?1:3);O++){let X=.229+O*.176+.026*Pe(E),ee=.096+.021*it(E*7+O)-.017*O,ne=W+(O%2?1:-1)*(1.14+.45*it(E+O));f(G(X),ne,ee,ee*(.298-.022*O),.034-.005*O+.022*it(E*6+O),E+2.16*O)}for(let O=0;O<5;O++){let X=P+O*Mt/5,ee=D(X-bo/2);e.grid(4,2,(ne,te)=>{let oe=2*ne-1,Z=-.195+.255*te+(R?.56*te*te:-.082*te*te),$=.036+(R?.388:.516)*Pe(te*1.78),de=N(X,Z,$).addScaledVector(ee,Q*.15*oe*(.04+Pe(te*bo)));A(de,c(3167288,9083457,te),ne===.5?1.14:.81,oe,te,0,X)},!1)}let[U,q,V]=Dg[k];for(let O=0;O<z;O++){let X=P+2.49*O,ee=P+O*Mt/z+.078*it(X*6),ne=D(ee-bo/2),te=D(ee),oe=.973+.064*it(X*3),Z=(R?.317:Pe(bo/z)*.99)*(.94+.14*Pe(X*7)),$=S+.11*Pe(X*4)+.103*(O%2),de=.129*it(X*5);e.grid(R?4:8,R?4:8,(me,ie)=>{let ye=2*me-1,he=rc(ye),Ce=ye*ye,Be=Z*(.049+Pe(bo*(.009+.958*ie))**.59)*(.61+.798*ie),Se=ie*ie*ie,ae=.045*(1-he)**3,pe=.021*it(ye*6+X)+.011*Pe(ye*14+X*4)-ae,se=.038+oe*ie+Se*(pe-.044*Ce),le=.012+ie*(.14+$*ie)+Se*(de+.063*Pe(ye*6+X)-.19)+Ce*Be*(.33+.14*it(X))+.119*Be*ye*(Pe(X*8)+.61)+.011*ie*Pe(9*ye+X*3);R&&(se=.032+.38*Pe(2.55*ie),le=.012+ie*1.04-.079*Se*Ce);let Ee=_.clone().addScaledVector(te,Q*se).addScaledVector(ne,Q*Be*ye).addScaledVector(T,Q*le),Qe=ie<.5?c(U,q,Math.min(1,2.3*ie)):c(q,V,2*ie-1),De=(.86+.052*ie+.081*it(ee))*(.96+.129*ye+.087*it(2*bo*ye+X)*ie-.172*he**4);A(Ee,Qe,De,ye,ie,85,X)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(O,X)=>{let ee=N(O*Mt,.788+.279*X,.245*it(bo*.5*X));A(ee,c(U,q,X),.69+.26*X)},[2,3]);return}e.grid(4,12,(O,X)=>{let ee=O*Mt,ne=N(ee,.026+.172*Pe(bo*.5*X),.186*it(bo*.5*X));A(ne,c(9782044,k===0?16761134:16230950,X),.76+.42*X+.12*Pe(ee),2*O-1,X,127,P)},[3,2]);for(let O=0;O<15;O++){let X=P+O*Mt/15+.066*Pe(O*7),ee=.029+.008*it(X*8),ne=N(X,.145+.044*Pe(X*7),.234+.035*it(X*7+P)),te=N(X,.032,.14),oe=D(X-bo/2),Z=ne.clone().addScaledVector(T,Q*.034),$=ne.clone().addScaledVector(T,-Q*.034),de=A(te.clone().addScaledVector(oe,-Q*.013),11883814),me=A(te.clone().addScaledVector(oe,Q*.013),11883814),ie=A(ne.clone().addScaledVector(oe,-Q*.013),16766055),ye=A(ne.clone().addScaledVector(oe,Q*.013),16766055);e.face(de,me,ie,ye,!1);let he=A(Z,16772225,1.34),Ce=A($,12938258),Be=O%3===1?16759848:16765510;for(let Se=0;Se<4;Se++)A(ne.clone().addScaledVector(D(X+Se*bo/2),ee*Q),Be,.98+.14*Pe(X+Se));for(let Se=0;Se<4;Se++){let ae=Ce+1+Se,pe=Ce+1+(Se+1)%4;e.face(ae,pe,he,void 0,!1),e.face(pe,ae,Ce,void 0,!1)}}}function m(v,w,E){let[r,y,x]=w,C=Math.atan2(x,r),I=ve(v.x+r,y,v.z+x),M=Ka(v,v.clone().add(ve(.065*r,.104,.017)),I.clone().add(ve(-.36*r,.027,-.26*x)),I);i(M,.004,.0021,5,E);for(let Q=0;Q<6;Q++){let k=Q*2.4+E,z=Q>>1,S=.387+.227*z+.037*(Q%2),R=.113+.023*it(k)-.009*z,_=.052-.011*z+.038*Pe(4*k),T=C+(Q%2?1:-1)*(.765+.481*it(k)+.26*z)+.298*Pe(E);f(M(S),T,R,R*(.287+.059*it(3*k)),_,k)}f(I,C+.132*Pe(E),.097+.028*Pe(E*8),.03,.016+.027*it(E),E)}function p(v){for(let{x:E,z:r,seed:y,shoots:x,heads:C,buds:I}of v){s.push(e.mark());let M=ve($n+E,.541,r),Q=Ka(M,ve(M.x,.584,r+.011),ve(M.x-.025*Pe(y),.617,r),ve(M.x+.025*it(y),.655,r+.026));i(Q,.0061,.0042,5,y);for(let k=0;k<x.length;k++){let z=y+k*.896,S=M.clone().add(ve(.043*it(z*3),0,.048*Pe(z)));m(S,x[k],z)}for(let k=0;k<I.length;k++)d([...I[k],5,1.18],Q(.46+k*.16),y+2.35+k);for(let k=0;k<C.length;k++)d(C[k],Q(.52+.148*k),y+.91*k)}for(let E=0;E<8;E++){let r=E*2.48+(v===a0?.9:1.8),y=ve($n-.397+.112*E,.548,.969+.019*Pe(r)),x=y.clone().add(ve(.026*it(r),.097+.025*Pe(r*23),.051)),C=Ka(y,y.clone().add(ve(0,.059,.01)),x.clone().add(ve(.021,0,-.03)),x);i(C,.0029,.0023,4,r);for(let I=0;I<5;I++){let M=r+I*2.379;f(C(.641+.089*I),1.57+2.49*it(M),.096+.022*Pe(M),.032,.017+.013*it(M*3),M,!0)}}s.push(e.mark());let w=v===a0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[E,r,y,x]of w){let C=ve($n+E,.548,.951),I=ve(C.x+.332*y,.623,1.094),M=Ka(C,C.clone().add(ve(.014,.151,.061)),I.clone().add(ve(-.005,.046,0)),I),Q=ve(C.x+y,r,1.104+.021*it(x)),k=Ka(I,I.clone().add(ve(.017,.48*(r-.623),.021)),Q.clone().add(ve(.035*Pe(x),.031,.013)),Q);i(M,.003,.0026,6,x),i(k,.0026,.0013,6,x);for(let S=0;S<3;S++){let R=x+2.4*S;f(M(.31+.189*S),1.57+Pe(R),.094+.019*Pe(R),.033,.006+.026*it(R),R)}let z=Math.ceil((.66-r)*29);for(let S=0;S<=z;S++){let R=S/z,_=k(R),T=x+3.71*S,F=(.054+.014*it(T))*(1-.32*R),L=S===z?.21*Pe(T):(S%2?1:-1)*(.794+.35*Pe(T)),D=-.143+.63*it(T*3);e.grid(5,4,(N,P)=>{let H=2*N-1,G=H*.413*F*Pe(bo*(.005+.99*P))**.66*(1.36-.767*P),W=F*P-.29*rc(G),U=ve(_.x+Pe(L)*W+it(L)*G,_.y-it(L)*W+Pe(L)*G,_.z+.28*F*Pe(bo*P)+.24*rc(G)+D*G+.25*W),V=S>=z-2?10795347:it(T)>.49?7442767:6133577;A(U,c(1654311,V,.36+.63*P),.834-.197*H+.127*Pe(T*7),H,P,42,T)},[4,3])}}T1(e,A,c)}p(a0),h=5.838-$n,u=.043,p(_g);let g=e.finish("Kitchen wildflowers"),B=g.geometry,b=new Int8Array(4*B.attributes.position.count);b.set(n,s[1].vertex*4);for(let v=0;v<t.length;v+=5)b.set([Math.round(127*t[v+1]),Math.round(127*Math.min(1,t[v+2])),t[v+3],Math.round(125*Pe(t[v+4]*19.3))],t[v]*4);return B.setAttribute("floret",new zA(b,4,!0)),zg(g,s,e.mark()),g}function zg(e,t,n){let o=e.geometry,a=o.attributes.position,s=ve(0,0,0),c=new Ze,l=new Ao;for(let E=0;E<t.length;E++){let r=t[E],y=(t[E+1]??n).vertex;r.box=new dt;for(let x=r.vertex;x<y;x++)r.box.expandByPoint(s.fromBufferAttribute(a,x));r.box.expandByScalar(.195),r.wide=r.box.clone().expandByScalar(.15)}let h=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(h=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{h&&o.setIndex(h),h=null};let{near:u,far:A}=e.userData.lod,i=t[1].near-t[1].far,f=new Le(new u.array.constructor(A.count+i),1);f.array.set(u.array.subarray(0,t[1].near)),f.array.set(A.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+i:0;let d=ve($n,.705,.924),m=ve(5.838,.662,.924),p=ve(0,0,0),g=!1,B=!1,b=null,v=ve(4.666,1.216,-8.097),w=(E,r)=>s.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(p)>r*r;e.onBeforeRender=(E,r,y)=>{if(o.drawRange.start||o.drawRange.count!==1/0||y.isArrayCamera||o.index!==u&&o.index!==A)return;let x=o.index===u?"near":"far";p.setFromMatrixPosition(y.matrixWorld),x==="near"&&w(d,6)&&w(m,6)&&(x=w(v,6)?"far":"mixed",o.setIndex(x==="far"?A:f),B=!0),c.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(c);let C=0,I=t.length;b||=Ys(new Ze);let M=b.from(s.copy(p).applyMatrix4(c.copy(e.matrixWorld).invert())),Q=z=>!l.intersectsBox(z.box)||M&&b.self.hides(z.wide);for(;C<I&&Q(t[C]);)C++;for(;I>C+1&&Q(t[I-1]);)I--;if(!C&&I===t.length)return;let k=(t[C]??n)[x];o.setDrawRange(k,(t[I]??n)[x]-k),g=!0},e.onAfterRender=()=>{B&&o.setIndex(u),B=!1,g&&o.setDrawRange(0,1/0),g=!1}}function _1(e){e.uniforms.uGardenBrush=uo(),e.uniforms.uTimber=en(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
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
    }`)}var{sin:Je,cos:Lt,abs:Lg,PI:Cr}=Math,js={x:1.466,y:2.511,z:-8.026,pitch:.36},Fg=[.12,.42,.68,.88,.99,1,.86,.4],Hg=[.1,.42,.74,.93,.97,.78,.46,.02];function L1(e,t,n,o,a,s,c,l,h,u=!1){let A=u?Fg:Hg,i=A.length-1;e.grid(i,4,(f,d,m,p)=>{let g=2*f-1,B=Math.abs(g),b=u?0:.05*Je(d*23+h)+.04*Je(d*37+g*2),v=A[p]*(1+b*B),w=d*d*d,E=u?d+w*(.05*B-.075*(1-B)**2+.02*Je(g*7+h)):d-.03*B*d,r=u?(.52*g*g*v+d*d)*.64+w*(.1*Je(g*4+h)-.16*B*B)+.06*Je(h*3)*g:(.3*B*v+d*d)*.64+.1*B*Je(d*15+h+g*2)*v,y=n.clone().addScaledVector(o,E).addScaledVector(a,g*v).addScaledVector(s,r);t(e.point(y,ac(c,l,d),(u?.98+.05*g:1.04-.09*g-.05*B)*(.78+.3*d)),g,d,u?85:42,h)},[4,u?5:4])}var Ng=new lt,Pg=new lt,ac=(e,t,n)=>Ng.set(e).lerp(Pg.set(t),Math.min(1,n*1.55)),z1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Gg(e,t,n,o,a,s,c,l,h,u){e.grid(z1.length-1,2,(A,i,f,d)=>{let[m,p]=z1[d],g=2*A-1,B=f===1?Math.max(0,m):m,b=.2*Je(Cr*Math.max(0,m))-.17*m*m,v=n.clone().addScaledVector(a,c*B).addScaledVector(o,c*p*g).addScaledVector(s,c*(b-.24*p*Math.abs(g)));t(e.point(v,ac(l,h,.18+.62*p*Math.abs(g)+.3*Math.max(0,m)),(f===1?1.26:.88+.14*g)*(.86+.12*Lt(u*5))),g,Math.max(0,m),42,u)},[2,3])}function Og(e,t,n,o,a,s,c,l=5){let h=o.clone().normalize(),u=ve(0,1,0).cross(h).normalize(),A=h.clone().cross(u);for(let f=0;f<l;f++){let d=Mt*f/l+c,m=a*(l===5?.54:.31),p=u.clone().multiplyScalar(Lt(d)).addScaledVector(A,Je(d)).multiplyScalar(a*(1+.13*Je(f*13+c))),g=A.clone().multiplyScalar(Lt(d)*m).addScaledVector(u,-Je(d)*m);L1(e,t,n,p,g,h.clone().multiplyScalar(a*(.39+.26*Lt(5*f+c))),...s,c+f*2.4,!0)}let i=(f,d,m)=>n.clone().addScaledVector(h,a*d).addScaledVector(u,a*m*Lt(f)).addScaledVector(A,a*m*Je(f));e.grid(3,8,(f,d)=>{let m=f*Mt;t(e.point(i(m,.02+.17*Je(Cr*.5*d),.19*Lt(Cr*.5*d)),ac(10115614,15905340,d),.78+.36*d+.1*Je(m)),2*f-1,d,127,c)},[2,3]);for(let f=0;f<11;f++){let d=f*Mt/11+c,m=.17+.05*Je(f*7),p=.27+.04*Lt(f*5+c),g=e.point(i(d,m-.03,p-.045),14257954,.9),B=e.point(i(d-.13,m+.02,p),16764764,1),b=e.point(i(d+.13,m+.02,p),15773754,1),v=e.point(i(d,m+.05,p+.045),16770442,1.1);e.face(g,B,b,v,!1)}}function F1(){let e=Pa({lod:!0}),t=[],n=(c,l,h,u,A)=>t.push(c,l,h,u,A),o=[14268539,16773589],a=[12546915,15314325],s=1.09;e.grid(3,24,(c,l)=>{n(e.point(ve(3.71+1.91*c,s+.007*Je(Cr*l)+.0035*Je(41*c+4*l)+.003*Lt(29*l+23*c),-8.178+.332*l),ac(4140828,5915949,l),.62+.17*Je(31*c+6*l)),2*c-1,l,-85,0)},[3,3]);for(let[c,l,h,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=ve(c,1.137,-8.051+.034*Je(u)),f=ve(c,s-.004,i.z);for(let d=0;d<18;d++){let m=u+d*2.4,p=.095+.07*(.5+.5*Je(d*4+u)),g=ve(p*Je(m)+h*.5,l*(.48+.48*Lt(d*3.7))+.055,p*Lt(m)-.042),B=i.clone().addScaledVector(g,.31);e.tube(f,B,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*Je(d*2.3+u));L1(e,n,B,g,ve(b*Lt(m),.012*Je(d),-b*Je(m)),ve(.002,-.105,-.029),d%3?4807993:4875079,d%3?9281112:9218677,m)}for(let d of A){let m=i.clone().add(ve(h*.36+.055*Lt(d),.141,-.06+.033*Je(d))),p=m.clone().add(ve(.073*Je(d)+h,l+.053*Lt(4*d),-.084+.063*Lt(d)));e.tube(f,m,.004,.003,7963731,5,!1),e.tube(m,p,.003,.002,9543773,5,!1),e1(e,m,d,.017,.054,.083,5598023,10200425,.019);let g=u===3||u===5||u===7||u===15;Og(e,n,p,ve(.72*Je(d),.61+.44*Je(3*d),-.87),.037+.011*Lt(7*d),g?a:o,d,g?5:8)}}for(let[c,l,h,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=f=>ve(c+h*f+.024*Je(f*6+c*4),1.205+.035*Je(Cr*Math.min(1,f*5))-l*f,-8.185-.095*Math.min(1,f*5)-.012*Je(f*7+c*9)),i=A(0);e.tube(ve(c-.01,s-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let f=1;f<=u;f++){let d=f/u,m=A(d),p=f*2.4+c*31,g=f%2?1:-1;e.tube(i,m,.0034-.0016*d,.0032-.0018*d,7039551,4,!1);let B=(.066-.026*d)*(1+.16*Je(p)),b=g*(.62+.34*Je(p*1.7))*(1-.45*(f===u)),v=ve(Lt(b),-Je(b),.16*Je(p*2.3)).normalize(),w=ve(.25*g*Lt(p),.34+.16*Je(p*3),-1).normalize(),E=w.clone().cross(v).normalize();E.y>0&&E.negate();let r=m.clone().addScaledVector(v,g*(.026-.012*d)).add(ve(0,.006,-.012-.006*Je(p)));Gg(e,n,r,v,E,w,B,d>.8?6586943:f%2?2902581:4088640,d>.8?11846760:f%2?6061385:9415004,p),i=m}}return D1(e,t)}var s0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function H1(){let e=Pa({lod:!0}),t=5260085,n=8743241;function o(A,i,f,d,m,p,g,B=0){let b=[];for(let w of[-1,1])for(let E of[-1,1])for(let r of[-1,1]){let y=E*m*.5,x=r*p*.5;b.push(ve(A+w*d*.5,i+y*Lt(B)-x*Je(B),f+x*Lt(B)+y*Je(B)))}function v(w,E,r,y,x){let C=e.point(b[w],g,x),I=e.point(b[E],g,x);e.face(C,I,e.point(b[r],g,x),e.point(b[y],g,x))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let i of[-1,1]){let f=A+i*.857,d=2.815+.011*Je(6*f);for(let m=0;m<5;m++){let p=m*13+f,g=f+(m-2)*.099,B=d+.009*Lt(p*4),b=1.277+.012*Je(p*7);o(g,B+b*.5,-7.854,.097,b,.061,a[(m+(i===1?2:0))%5]);for(let v=0;v<7;v++){let w=g+.043*Je(7*v+p),E=B+(v%2?1.276:0),r=(v%2?-1:1)*(.062+.057*Je(3*v+p)),y=-7.8856,x=e.point(ve(w-.008,E,y),11442037),C=e.point(ve(w+.006,E,y),11836280);e.face(x,C,e.point(ve(w+.003,E+r,y),9011560))}}for(let m of[.19,1.071]){let p=d+m;o(f,p,-7.901,.5,.079,.039,7633766),o(f,p+.038,-7.926,.5,.009,.009,10921346),o(f-i*.117,p,-7.926,.31,.028,.011,t),e.tube(ve(f-i*.267,p-.038,-7.92),ve(f-i*.267,p+.038,-7.92),.014,.014,t,7);for(let g of[0,.19])e.blob(f-i*g,p,-7.935,.01,.01,.005,10059869,0,4)}}let s=js.x;for(let A of[-1,1]){let i=s+.643*A;o(i,2.33,-7.837,.063,.394,.081,6902584),o(i,2.449,-8.046,.058,.062,.47,8020550,-js.pitch),o(i,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let i=s+(A-4.5)*.165,f=.011*Lt(A*1.35)-.016*Je(A*Cr/9);o(i,js.y+f*.4,js.z,.163,.044,.598+.016*Je(A*3),[8744275,9599835,9008734][A%3],-js.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let A of s0.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let i=7,f=.021,d=[];for(let m=0;m<=i;m++){let p=m/i*Cr/2,g=.232,B=.594+g*Je(p),b=-7.826-.25*(1-Lt(p)),v=ve(0,.25*Je(p),g*Lt(p)).normalize(),w=.019+.007*Lg(2*m/i-1);d.push([-1,1].map(E=>[-1,1].map(r=>ve(A+r*f,B+E*w*v.y,b+E*w*v.z))))}for(let m=0;m<i;m++){let[p,g]=[d[m],d[m+1]],B=6440757,b=.62+.4*m/i,v=(w,E,r,y,x)=>e.face(e.point(w,B,x),e.point(E,B,x),e.point(r,B,x),e.point(y,B,x));v(p[0][0],p[0][1],g[0][0],g[0][1],1.25-b*.5),v(p[1][1],p[1][0],g[1][1],g[1][0],b),v(p[0][1],p[1][1],g[0][1],g[1][1],.88),v(p[1][0],p[0][0],g[1][0],g[0][0],.88)}}let c=2.377,l=-8.098,h={x:c,z:l,plate:e.mark().vertex};o(c,2.027,-7.824,.105,.239,.064,t),h.arm=e.mark().vertex,o(c,2.082,-7.962,.032,.034,.341,t),e.tube(ve(c,2.08,l),ve(c,1.961,l),.012,.012,t),h.hood=e.mark().vertex,e.tube(ve(c,1.89,l),ve(c,1.993,l),.167,.029,6969410,8),h.glass=e.mark().vertex,e.tube(ve(c,1.626,l),ve(c,1.895,l),.096,.126,14797206,8),h.cage=e.mark().vertex;for(let A=0;A<8;A++){let i=A*Cr/4;e.tube(ve(c+.096*Lt(i),1.627,l+.096*Je(i)),ve(c+.126*Lt(i),1.89,l+.126*Je(i)),.009,.009,t,5)}h.foot=e.mark().vertex,e.tube(ve(c,1.581,l),ve(c,1.645,l),.048,.119,t,8),h.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=h,u}var sc=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],N1=[3.215,3.375],Wg=.112;var _n=e=>e.toFixed(4),P1=({foot:e,lean:t})=>`vec2(${_n(e[0])}, ${_n(e[2])}) + vec2(${_n(t[0])}, ${_n(t[1])}) * (p.y - ${_n(e[1])})`,G1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${P1(sc[1])} : ${P1(sc[0])}); float r = length(d), up = p.y - (second > .5 ? ${_n(sc[1].ground)} : ${_n(sc[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${_n(Wg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${_n(N1[0])}, p.y) * step(p.y, ${_n(N1[1])}) * smoothstep(.081, .085, r);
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
`;var ic=1e-4,Zn=48;function O1(e,t,n=[]){let o=new Int16Array(e*4);for(let c=0;c<e;c++)o[c*4+3]=1;let a=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:c},l)=>c.forEach((h,u)=>{a[h]=l,s[h]=u})),t.forEach(({ids:c,at:l},h)=>{let u=c.map(l),A=0,i=0;for(let[r,y]of u)A=Math.max(A,r),i=Math.max(i,y);let f=new Float32Array(Zn).fill(-1),d=new Float32Array(Zn).fill(9),m=new Float32Array(Zn).fill(-9),p=(r,y)=>Math.min(Zn-1,Math.max(0,Math.floor(r/y*Zn))),g=(r,y)=>{let x=p(r,A),C=p(y,i);f[x]=Math.max(f[x],y),d[C]=Math.min(d[C],r),m[C]=Math.max(m[C],r)};for(let[r,y]of u)g(r,y);for(let r=0;r<n.length;r++){let y=n[r],x=n[r%3===2?r-2:r+1];if(y>x||a[y]!==h||a[x]!==h)continue;let[C,I]=u[s[y]],[M,Q]=u[s[x]],k=Math.ceil(2*Zn*Math.max(Math.abs(M-C)/A,Math.abs(Q-I)/i));for(let z=1;z<k;z++)g(C+(M-C)*z/k,I+(Q-I)*z/k)}let B=r=>r.map((y,x)=>{let C=[r[x-1],y,r[x+1]].filter(I=>I!==void 0&&Math.abs(I-y)<.03);return C.reduce((I,M)=>I+M,0)/C.length}),b=B(f),v=B(d),w=B(m),E=(r,y,x)=>{let C=Math.min(Zn-1,Math.max(0,y/x*Zn-.5)),I=Math.floor(C),M=Math.min(Zn-1,I+1);return Math.abs(r[I]-r[M])>.05?r[p(y,x)]:r[I]+(r[M]-r[I])*(C-I)};u.forEach(([r,y],x)=>{let C=Math.max(0,Math.min(E(b,r,A)-y,r-E(v,y,i),E(w,y,i)-r)),I=c[x]*4;o[I]=r/ic,o[I+1]=y/ic,o[I+2]=C/ic,o[I+3]=h+2})}),o}var Ug=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${G1}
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
`;function W1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,a)=>{t?.call(e,o,a),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${ic}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Ug+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Zr,cos:Ya,PI:V1,min:ea,max:ta,abs:ja,hypot:i0,asin:qg,floor:Vg}=Math,c0=V1*2,Ja=(e,t,n)=>{let o=ea(1,ta(0,(n-e)/(t-e)));return o*o*(3-2*o)},no={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Kg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],cc=e=>{let t=ea(21.9999,ta(0,(e+2.75)/.25)),n=Vg(t),o=t-n,a=u=>Kg[ea(22,ta(0,u))],[s,c,l,h]=[a(n-1),a(n),a(n+1),a(n+2)];return c+.5*o*(l-s+o*(2*s-5*c+4*l-h+o*(3*(c-l)+h-s)))},Sr=[[.6,.57,.49],[.68,.62,.52]],l0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Sr],[-1.256,-.09,.02,...Sr],[-.844,.06,-.04,...Sr],[-.378,-.03,.03,...Sr],[-.187,.08,.02,...Sr],[.529,-.05,-.04,...Sr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Sr],[2.023,.02,-.05,...Sr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],er={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Yg=(e,t,n)=>{let o=e-no.mid[0],a=n-no.mid[1],s=o*no.along[0]+a*no.along[1];return[s,o*no.across[0]+a*no.across[1]-no.off,t-cc(s)]},lc=(e,t,n)=>[no.mid[0]+e*no.along[0]+(t+no.off)*no.across[0],n+cc(e),no.mid[1]+e*no.along[1]+(t+no.off)*no.across[1]];function K1(e,t){let n=e.attributes.position,o=n.count,a=new Uint8Array(o),s=new Uint8Array(o*4).fill(255),c=[];for(let l=0;l<o;l++){let[h,u,A]=Yg(n.getX(l),n.getY(l),n.getZ(l));if(ja(h)>2.6||A<-.2||A>.075||ja(u)>.11)continue;let i=l0[0];for(let v of l0)ja(v[0]-h)<ja(i[0]-h)&&(i=v);let f=ja(h-i[0]),d=t(l),m=h>2.262||h<-2.475,p=(!d||m)&&i0(u,A)<(m?.024:.0175),g=!d&&f<.034&&A>.004;if(p||g){a[l]=1;let v=ea(1,.0028/ta(1e-4,i0(u,A))),w=f<(m?.3:.17)?i[0]+Math.sign(h-i[0])*ea(f,.016):h;n.setXYZ(l,...lc(w,u*v,A*v))}else{let v=(1-Ja(.013,.062,f))*(1-Ja(-.08,-.165,A));if(v>0){let w=ta(-er.nip,ea(er.nip,u*.16));n.setXYZ(l,...lc(h,u+(w-u)*v,A))}}!d&&f<(ja(h)>2.45?.07:.3)&&c.push(l);let B=ta((1-Ja(.03,.046,f))*(1-Ja(-.078,-.112,A)),a[l]?1:1-Ja(.018,.03,i0(u,A)));if(B<=0||f>.3)continue;let b=i[u>0?3:4];for(let v=0;v<3;v++)s[l*4+v]=255*Math.sqrt(b[v]);s[l*4+3]=255*(1-B)}return e.setAttribute("aDye",new Le(s,4,!0)),n.needsUpdate=!0,{strays:c,gone:a,thin:l=>{let h=l.array,u=[];for(let A=0;A<h.length;A+=3)a[h[A]]&&a[h[A+1]]&&a[h[A+2]]||u.push(h[A],h[A+1],h[A+2]);return new Le(new h.constructor(u),1)}}}var U1=0,q1=1,jg=2,Jg=3;function Xg(){let e=Ki(),t=er.r,n=c=>{let l=c?14:6;l0.forEach(([A,i,f],d)=>{e.id=d;let m=1+.05*Zr(d*5.1),p=Ya(i),g=Zr(i),B=Ya(f),b=Zr(f);e.shift=([E,r,y])=>{let x=E*p-y*g,C=E*g+y*p;return lc(A+x,r*B-C*b,r*b+C*B+cc(A)-cc(A+x))};let v=er.head*m,w=c?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[er.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[er.crotch,t]];e.net(w.length-1,l,(E,r,y,x)=>{let[C,I]=w[x],M=E*c0;e.put([I*Ya(M),I*Zr(M),C],E,C,U1)}),c&&e.net(3,l,(E,r,y,x)=>{let C=E*c0,I=t+[2e-4,.001,.001,2e-4][x];e.put([I*Ya(C),I*Zr(C),[.0108,.011,.0182,.0184][x]],E,x/3,jg)});for(let E of[-1,1]){let r=c?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],y=(x,C)=>{let I=er.crotch+(er.foot*m-er.crotch)*x,M=t*(1-.1*x)*(x>.9?Math.sqrt(ta(.1,1-((x-.9)/.108)**2)):1),Q=.004+.003*Ja(.55,1,x),k=qg(ea(.94,.003/M)),z=k+(V1-2*k)*C;return[M*Ya(z),E*(Q+M*Zr(z)-.003),I]};e.net(r.length-1,c?10:4,(x,C,I,M)=>e.put(y(r[M],x),.5+E*(.05+.4*x),y(r[M],x)[2],U1)),e.net(r.length-1,1,(x,C,I,M)=>e.put(y(r[M],x),x,y(r[M],x)[2],q1)),c&&e.net(1,10,(x,C)=>{let I=y(1,x),M=y(1,.5);e.put(C?[0,(I[1]+M[1])/2,I[2]-8e-4]:I,x,C,q1)})}}),e.shift=A=>A,e.id=20;let h=c?150:40,u=c?9:4;e.net(h,u,(A,i)=>{let f=no.end*(2*i-1),d=A*c0;e.put(lc(f,no.r*Ya(d),no.r*Zr(d)),A,f,Jg)})};n(!0);let o=e.index.length;n(!1);let a=e.mesh("","",null,"","").geometry,s=a.index.array;return{geometry:a,near:new Le(s.slice(0,o),1),far:new Le(s.slice(o),1)}}var $g=`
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
`;function Y1(e){let{geometry:t,near:n,far:o}=Xg(),a=new ht({side:at,fog:!0});t.setIndex(n),t.computeBoundingSphere(),a.name="line-pegs",e(a);let s=a.onBeforeCompile,c=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(h,u)=>{s.call(a,h,u),h.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),h.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+$g+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>c()+"|line-pegs";let l=new Me(t,a);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var fc=.5,Mr=8;function Zg(e,t,n){let[o,a,s]=t,c=Array.from({length:Math.ceil((n-a)/fc)},()=>[]);for(let i=0;i<e.count;i++){let f=e.getY(i);if(f<=a||f>=n)continue;let d=e.getX(i),m=e.getZ(i);Math.hypot(d-o,m-s)<4&&c[Math.floor((f-a)/fc)]?.push(d,m)}let l=[],h=o,u=s,A=1;return c.forEach((i,f)=>{for(let d=0;d<4;d++){let m=[];for(let B=0;B<i.length;B+=2)Math.hypot(i[B]-h,i[B+1]-u)<A*1.45+.08&&m.push(i[B],i[B+1]);if(m.length<16)return;let p=B=>{let b=m.filter((v,w)=>w%2===B).sort((v,w)=>v-w);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};h=p(0),u=p(1);let g=[];for(let B=0;B<m.length;B+=2)g.push(Math.hypot(m[B]-h,m[B+1]-u));A=g.sort((B,b)=>B-b)[g.length>>1]}l.push([h,a+(f+.5)*fc,u,A])}),l}function j1(e,t,n){let o=Zg(e,t,n);if(o.length<4)return null;let[a,s]=[o[0],o[o.length-1]];o.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),o.push([s[0],s[1]+fc,s[2],s[3]*.8]);let c=[],l=[];return o.forEach(([h,u,A,i],f)=>{for(let d=0;d<Mr;d++){let m=d/Mr*Math.PI*2;if(c.push(h+i*Math.cos(m),u,A+i*Math.sin(m)),!f)continue;let p=(f-1)*Mr+d,g=(f-1)*Mr+(d+1)%Mr;l.push(p,p+Mr,g,g,p+Mr,g+Mr)}}),X1("Trunk shade",c,l)}function J1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],a=new Set;for(let{patch:u,binding:A}of e){let{nx:i,ny:f}=u,d=n.length/3,m=new Set;for(let{id:p,keys:g,blend:B}of A)a.add(p),B>.3&&m.add(g[0]);n.push(...u.rest);for(let p=0;p<f-1;p++)for(let g=0;g<i-1;g++){let B=p*i+g;m.has(B)&&o.push(d+B,d+B+i,d+B+1,d+B+1,d+B+i,d+B+i+1)}}let s=t.length/3,c=[[],[]],l=1/0,h=-1/0;for(let u=0;u<s;u++)l=Math.min(l,t[u*3]),h=Math.max(h,t[u*3]);for(let u=0;u<s;u++){let A=t[u*3];!a.has(u)&&(A-l<.16||h-A<.16)&&c[A-l<.16?0:1].push(u)}for(let u of c){if(u.length<8)continue;let A=b=>{let v=u.map(w=>t[w*3+b]).sort((w,E)=>w-E);return[v[Math.floor(v.length*.05)],v[Math.floor(v.length*.95)],v[0],v[v.length-1]]},[i,f]=A(0),[,,d,m]=A(1),[p,g]=A(2),B=n.length/3;for(let b of[d,m])n.push(i,b,p,f,b,p,f,b,g,i,b,g);for(let b=0;b<4;b++){let v=(b+1)%4;o.push(B+b,B+b+4,B+v,B+v,B+b+4,B+v+4)}o.push(B+4,B+7,B+5,B+5,B+7,B+6)}return X1("Laundry shade",n,o)}function X1(e,t,n){let o=new et;o.setAttribute("position",new ze(t,3)),o.setIndex(n);let a=new Me(o,new ht({colorWrite:!1,depthWrite:!1,side:at}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function $1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Z1=`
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
`;var eu=`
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
`;var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function Ac(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,t,n,o,a)=>{Po(o[0]===160||o[0]===161);let s=o[0]&15,c=Math.min(8192/n&-16,256),l=new Uint8Array(c*n),h=s===0?n:n+n/4,u=o.length-h,A=o.slice(u,u+n),i=s===0?null:o.slice(u+n,u+h),f=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let p=0;p<t;p+=c){let g=Math.min(t-p,c),B=(g+15&-16)>>>4,b=(B+3&-4)>>>2,v=f;f+=s===0?0:n/4,l.fill(0);for(let w=0;w<n;w++){let E=w*g,r=s===0?0:o[v+(w>>>2)]>>>((w&3)<<1)&3;if(r===2)continue;if(r===3){l.set(o.subarray(f,f+g),E),f+=g;continue}let y=f;f+=b;for(let x=0;x<B;x++){let C=o[y+(x>>>2)]>>>((x&3)<<1)&3,I=d[s===0?0:r+1][C],M=E+(x<<4);if(I!==0)if(I===1){let Q=f;f+=2;for(let k=0;k<16;k++){let z=k&7,S=o[Q+(k>>>3)]>>>z&1;S===1&&(S=o[f++]),l[M+k]=S}}else if(I===2){let Q=f;f+=4;for(let k=0;k<16;k++){let z=6-((k&3)<<1),S=o[Q+(k>>>2)]>>>z&3;S===3&&(S=o[f++]),l[M+k]=S}}else if(I===4){let Q=f;f+=8;for(let k=0;k<16;k++){let z=4-((k&1)<<2),S=o[Q+(k>>>1)]>>>z&15;S===15&&(S=o[f++]),l[M+k]=S}}else l.set(o.subarray(f,f+16),M),f+=16}}for(let w=0;w<g;w++){let E=p+w;for(let r=0;r<n;r+=4){let y=s===0?0:i[r>>>2]&3;if(Po(y!==3),y===0)for(let x=r;x<r+4;x++){let C=Ac(l[x*g+w]),I=A[x]+C&255,M=E*n+x;e[M]=A[x]=I}else if(y===1)for(let x=r;x<r+4;x+=2){let C=Ac(l[x*g+w]+(l[(x+1)*g+w]<<8)),I=A[x]+(A[x+1]<<8);I=I+C&65535;let M=E*n+x;e[M]=A[x]=I&255,e[M+1]=A[x+1]=I>>>8}else if(y===2){let x=r,C=l[x*g+w]+(l[(x+1)*g+w]<<8)+(l[(x+2)*g+w]<<16)+(l[(x+3)*g+w]<<24),I=A[x]+(A[x+1]<<8)+(A[x+2]<<16)+(A[x+3]<<24),M=i[r>>>2]>>>4;I=I^(C>>>M|C<<32-M);let Q=E*n+x;e[Q]=A[x]=I&255,e[Q+1]=A[x+1]=I>>>8&255,e[Q+2]=A[x+2]=I>>>16&255,e[Q+3]=A[x+3]=I>>>24}}}}let m=Math.max(h,s===0?32:24);if(Po(f==o.length-m),a==="OCTAHEDRAL"){Po(n===4||n===8);let p=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),g=n===4?127:32767;for(let B=0;B<4*t;B+=4){let b=p[B+0],v=p[B+1],w=p[B+2];b/=w,v/=w;let E=1-Math.abs(b)-Math.abs(v),r=Math.max(-E,0);b-=b>=0?r:-r,v-=v>=0?r:-r;let y=g/Math.hypot(b,v,E);p[B+0]=Math.round(b*y),p[B+1]=Math.round(v*y),p[B+2]=Math.round(E*y)}}else if(a==="QUATERNION"){Po(n===8);let p=new Int16Array(e.buffer);for(let g=0;g<4*t;g+=4){let B=p[g+3],b=B&3,v=Math.SQRT1_2/(B|3),w=p[g+0]*v,E=p[g+1]*v,r=p[g+2]*v,y=Math.sqrt(Math.max(0,1-w**2-E**2-r**2));p[g+(b+1)%4]=Math.round(w*32767),p[g+(b+2)%4]=Math.round(E*32767),p[g+(b+3)%4]=Math.round(r*32767),p[g+(b+0)%4]=Math.round(y*32767)}}else if(a==="EXPONENTIAL"){Po((n&3)===0);let p=new Int32Array(e.buffer),g=new Float32Array(e.buffer);for(let B=0;B<n*t/4;B++){let b=p[B],v=b>>24,w=b<<8>>8;g[B]=2**v*w}}else if(a==="COLOR"){Po(n===4||n===8);let p=(1<<n*2)-1,g=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),B=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let v=g[b+0],w=B[b+1],E=B[b+2],r=g[b+3],x=(1<<31-Math.clz32(r)+1)-1,C=v+w-E,I=v+E,M=v-w-E,Q=r&x>>1;Q=Q<<1|Q&1;let k=p/x;g[b+0]=Math.round(C*k),g[b+1]=Math.round(I*k),g[b+2]=Math.round(M*k),g[b+3]=Math.round(Q*k)}}};function jt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Go.decodeIndexBuffer=(e,t,n,o)=>{Po(o[0]===225),Po(t%3===0),Po(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let s=t/3,c=1,l=c+s,h=o.length-16;function u(){let g=0;for(let B=0;;B+=7){let b=o[l++];if(g|=(b&127)<<B,b<128)return g}}let A=0,i=0,f=new Uint32Array(32),d=new Uint32Array(16);function m(g){return i+=Ac(g)}let p=0;for(let g=0;g<s;g++){let B=o[c++],b=B>>>4,v=B&15;if(b<15){let w=f[(b<<1)+0],E=f[(b<<1)+1],r=-1;if(v===0)r=A++,jt(d,r);else if(v<13)r=d[v];else if(v===13)r=--i,jt(d,r);else if(v===14)r=++i,jt(d,r);else if(v===15){let y=u();r=m(y),jt(d,r)}jt(f,E),jt(f,r),jt(f,r),jt(f,w),a[p++]=w,a[p++]=E,a[p++]=r}else{let w=-1,E=-1,r=-1;if(v<14){let y=o[h+v],x=y>>>4,C=y&15;w=A++,x===0?E=A++:E=d[x-1],C===0?r=A++:r=d[C-1],jt(d,w),x===0&&jt(d,E),C===0&&jt(d,r)}else{let y=o[l++];y===0&&(A=0);let x=y>>>4,C=y&15;v===14?w=A++:w=m(u()),x===0?E=A++:x===15?E=m(u()):E=d[x-1],C===0?r=A++:C===15?r=m(u()):r=d[C-1],jt(d,w),(x===0||x===15)&&jt(d,E),(C===0||C===15)&&jt(d,r)}jt(f,w),jt(f,E),jt(f,E),jt(f,r),jt(f,r),jt(f,w),a[p++]=w,a[p++]=E,a[p++]=r}}};Go.decodeIndexSequence=(e,t,n,o)=>{Po(o[0]===209),Po(n===2||n===4);let a;n===2?a=new Uint16Array(e.buffer):a=new Uint32Array(e.buffer);let s=1;function c(){let h=0;for(let u=0;;u+=7){let A=o[s++];if(h|=(A&127)<<u,A<128)return h}}let l=new Uint32Array(2);for(let h=0;h<t;h++){let u=c(),A=u&1,i=Ac(u>>>1);a[h]=l[A]+=i}};Go.decodeGltfBuffer=(e,t,n,o,a,s)=>{let c={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(c[a]!==void 0),c[a](e,t,n,o,s)};Go.decodeGltfBufferAsync=(e,t,n,o,a)=>{let s=new Uint8Array(e*t);return Go.decodeGltfBuffer(s,e,t,n,o,a),Promise.resolve(s)};function tu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!e3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function e3(e,t){return t.every((n,o)=>{let a=t[(o+1)%t.length];return(a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0])>=-1e-7})}var ou=`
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
`;var uc=`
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
 float halo=.19*exp(-r*r/.0048)+.25*exp(-r*r/.00105)+.046*exp(-r*r/.033);
 float elev=sun.y-ray.y;


 float beside=dot(ray,normalize(vec3(sun.z,0.,-sun.x)))+.03*sin(ray.y*17.+shift*40.), low=smoothstep(-.10,.24,elev);
 float air=exp(-beside*beside/mix(.018,.115,low)-elev*elev/mix(.012,.085,step(0.,elev)))*(.90+.10*sin(ray.y*52.+3.*beside))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.735,.43)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(1.,.80,.49),smoothstep(.05,.30,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var Js={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var o3=1.5,nu=[378,137],ru=[.85,.15],n3=2.35,r3=[31,47,71],dc=e=>e.toFixed(5),a3="float skyRate(float v){ float r = "+dc(Js.rateStops[0][1])+`;
`+Js.rateStops.slice(1).map(([e,t],n)=>{let[o]=Js.rateStops[n];return` r = mix(r, ${dc(t)}, clamp((v - ${dc(o)}) / ${dc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,f0=`uniform float uSkyShift, uSkyNear;
`+a3+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,A0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,hc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],au=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,s3=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,i3=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${au(hc[0][1])};
  ${hc.slice(1).map(([e,t],n)=>`c = mix(c, ${au(t)}, clamp((t - ${hc[n][0].toFixed(2)}) / ${(e-hc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,mc=[.16,.72];function su({scene:e,build:t,phone:n=!1,halve:o,visibleSun:a,visibleSunOn:s,billow:c=!0,still:l=!1}){let h=new Me(new Ha(2900,48,32),new ht({side:Ul,fog:!1,depthWrite:!1}));h.material.defines={USE_UV:""};let u={value:0};h.material.onBeforeCompile=T=>{T.uniforms.uAirTile=Dn.air,T.uniforms.uAirDrift=u,T.uniforms.uVisibleSun=a,T.vertexShader=`varying vec3 vDomeDirection;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),T.fragmentShader=s3+i3+T.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},h.material.customProgramCacheKey=()=>"sky-dome",h.renderOrder=2,e.add(h);let A=new Jn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,T=>{o&&!n&&o(T),x.visible=!0});n&&(A.userData.halved=!0),A.colorSpace=Eo,A.wrapS=Us;let i={value:0},f={value:0},d={value:new j},m=null;c&&(m=new Jn().load("./sky_billow.png?v="+t),m.wrapS=Us,m.wrapT=Kn,m.minFilter=Gt,m.generateMipmaps=!1);let p=2500,g=Math.tan(28.74*Math.PI/180),B=Math.tan(-12.196*Math.PI/180),b=p*.747*(g-B),v=T=>new ht({map:A,side:Ul,fog:!1,depthWrite:!1,transparent:T}),w=v(!0),E=v(!1);w.onBeforeCompile=E.onBeforeCompile=T=>{T.uniforms.uVisibleSun=a,T.uniforms.uVisibleSunOn=s,T.uniforms.uSkyShift=i,T.uniforms.uSkyNear=f,m&&(T.uniforms.uSkyBillow=d,T.uniforms.uSkyBillowMap={value:m}),T.vertexShader=`varying vec3 vSkyDirection;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),T.fragmentShader=uc+`varying vec3 vSkyDirection;
`+f0+A0+(m?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+T.fragmentShader,T.fragmentShader=T.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),T.fragmentShader=T.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${mc[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${mc[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let r=new Me(new Qo(p,p,b,96,3,!0),w),y=r.geometry,x=new Me(y.clone(),E);for(let T of[y,x.geometry]){let{position:F,uv:L}=T.attributes,D=97,N=[];[mc[1],mc[0]].forEach((P,H)=>{for(let G=(H+1)*D;G<(H+2)*D;G++)F.setY(G,(P-.5)*b),L.setY(G,P)});for(let P of T===y?[0,2]:[1])for(let H=0;H<D-1;H++){let G=P*D+H,W=G+D;N.push(G,W,G+1,W,W+1,G+1)}T.setIndex(N)}x.renderOrder=3,x.visible=!!A.version,r.add(x),r.position.y=p*.747*B+b/2,r.renderOrder=-2,r.onBeforeRender=x.onBeforeRender=(T,F,L)=>{let D=L.matrixWorld.elements;f.value=1-Tt.smoothstep(Math.hypot(D[12]-14,D[14]),45,100)},e.add(r);let C=h.geometry.index.array,I=h.geometry.parameters.widthSegments*6,M=13.5*I,Q=C.slice(M,M+2*I);C.copyWithin(M,M+2*I),C.set(Q.subarray(I),C.length-2*I),C.set(Q.subarray(0,I),C.length-I),h.material.onBeforeRender=(T,F,L,D)=>{let N=L.matrixWorld.elements,P=0;if(A.version&&r.visible&&w.visible&&w.opacity===1&&r.layers.test(L.layers)&&L.isPerspectiveCamera&&L.near<5&&N[12]**2+N[14]**2<1e6&&N[13]>-100&&N[13]<500){let H=L.projectionMatrix.elements;P=N[13]<0||H[2]||H[6]?1:2}D.setDrawRange(0,D.index.count-I*P)};let k=0,z=Math.PI*2,S=n3*Js.billowPeak/Math.sqrt(1.5);function R(T){k=T;let F=ru[0]*Math.sin(z*k/nu[0])+ru[1]*Math.sin(z*k/nu[1]);i.value=o3/360*F,u.value=k/9e3,d.value.set(...r3.map(L=>S*Math.sin(z*k/L)))}function _(T){l||R(k+T)}return{panoTex:A,billowTex:m,dome:h,band:r,mid:x,shift:i,near:f,update:_,setTime:R,get t(){return k}}}var tr=.02,Xa=9.8,iu=new j(.84,.24,.485).normalize(),c3=`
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
  }`,l3=`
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
  }`,cu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,f3=`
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
  }`,A3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${cu}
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
  }`,u3=`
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
  }`,d3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,h3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,m3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,p3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${cu}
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
  }`;function lu({scene:e,camera:t,rand:n=Math.random}){let o=(oe,Z)=>oe+(Z-oe)*n(),a=0,s=[0,1,2].map(()=>{let oe={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:iu},uSea:{value:tr},uWet:{value:1}},Z=new Me(new et,new gt({uniforms:oe,vertexShader:c3,fragmentShader:l3,side:at,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,leap:null}}),c=s[0].mesh,l=!1;function h(oe){oe.material.map&&(oe.material.map.colorSpace=Eo);for(let Z of s)Z.mesh.geometry=oe.geometry,Z.u.uMap.value=oe.material.map;l=!0}let u=new Qo(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let oe={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:iu},uC:{value:new j}},Z=new Me(u,new gt({uniforms:oe,vertexShader:f3,fragmentShader:A3,transparent:!0,depthWrite:!1,side:at,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1}}),i=new qi(.5,40).rotateX(-Math.PI/2),f=Array.from({length:6},()=>{let oe={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},Z=new Me(i,new gt({uniforms:oe,vertexShader:m3,fragmentShader:p3,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,Z.renderOrder=-1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1,r:.5}}),d=new No(1,1),m=Array.from({length:8},()=>{let oe={uAge:{value:0},uOpacity:{value:.2}},Z=new Me(d,new gt({uniforms:oe,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:h3,transparent:!0,depthWrite:!1,fog:!1}));return Z.visible=!1,Z.frustumCulled=!1,e.add(Z),{mesh:Z,u:oe,t0:-1e9,life:1.3,p:new j,size:.4}}),p=160,g=new et,B=new Float32Array(p*12),b=[];for(let oe=0;oe<p;oe++){B.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],oe*12);let Z=oe*4;b.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}g.setAttribute("position",new Le(B,3)),g.setIndex(b),g.userData.dynamic=!0;let v=new Le(new Float32Array(p*12),3),w=new Le(new Float32Array(p*12),3),E=new Le(new Float32Array(p*4).fill(-1e9),1),r=new Le(new Float32Array(p*4),1);g.setAttribute("aP0",v),g.setAttribute("aV0",w),g.setAttribute("aT0",E),g.setAttribute("aSize",r);let y={uT:{value:0},uPx:{value:.001},uSea:{value:tr}},x=new Me(g,new gt({uniforms:y,vertexShader:u3,fragmentShader:d3,transparent:!0,depthWrite:!1,side:at,fog:!1}));x.frustumCulled=!1,x.visible=!1,e.add(x);let C=0,I=-1;function M(oe,Z,$,de=a){let me=C;C=(C+1)%p;for(let ie=me*4;ie<me*4+4;ie++)v.setXYZ(ie,oe.x,oe.y,oe.z),w.setXYZ(ie,Z.x,Z.y,Z.z),E.setX(ie,de),r.setX(ie,$);v.needsUpdate=w.needsUpdate=E.needsUpdate=r.needsUpdate=!0,I=Math.max(I,de+1.7)}let Q=null,k=0,z=[-1e9,-1e9,-1e9,-1e9];function S(oe){Q=oe}let R=oe=>oe.reduce((Z,$)=>a-$.t0>$.life?$:a-Z.t0>a-$.t0?Z:$,oe[0]),_=new j,T=new j;function F(oe,Z,$,de,me=0){let ie=$?1+.6*me:.45,ye=$?.8:.4,he=R(A);he.t0=a,he.life=ye,he.mesh.position.set(oe,tr-.01,Z),he.mesh.visible=!0,he.u.uR0.value=$?.08:.04,he.u.uR1.value=$?.15*ie:.08,he.u.uH.value=$?o(.4,.52)*ie:o(.22,.3),he.u.uSeed.value=n(),he.u.uC.value.set(oe,tr,Z);let Ce=R(f);Ce.t0=a,Ce.life=$?3.2:2,Ce.r=$?.55*ie:.3,Ce.mesh.position.set(oe,tr+.004,Z),Ce.mesh.visible=!0,Ce.u.uSeed.value=n(),Ce.u.uC.value.set(oe,tr,Z);let Be=Math.round($?o(22,34)*Math.min(ie,1.4):o(8,12)),Se=he.u.uR1.value;for(let ae=0;ae<Be;ae++){let pe=o(0,Math.PI*2),se=o(55,80)*Math.PI/180,le=$?o(1.5,3):o(1.1,2.2);_.set(oe+Math.cos(pe)*Se*.8,tr+o(.02,.12),Z+Math.sin(pe)*Se*.8),T.set(Math.cos(pe)*Math.cos(se)*le+de.x*.15,Math.sin(se)*le,Math.sin(pe)*Math.cos(se)*le+de.z*.15),M(_,T,o(.015,.03),a+($?.06:0)+o(0,.05))}if($)for(let ae=0;ae<3;ae++){let pe=R(m);pe.t0=a+.05*ae,pe.life=o(1,1.5),pe.size=o(.35,.6)*ie,pe.p.set(oe+o(-.15,.15),tr+o(.1,.25),Z+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(Q){let ae=k;k=(k+1)%4,Q[ae].set(oe,Z,0,$?1:.6),z[ae]=a}}let L=new oo,D=new oo,N=new Ze,P=new j(0,1,0),H=new j(0,0,1),G=new j,W=new j,U=new j;function q(oe,Z,$=o(0,Math.PI*2)){let de=l&&s.find(Ee=>!Ee.leap);if(!de)return!1;let me=o(.5,.66),ie=o(.4,.75),ye=.55*me,he=ie+ye,Ce=Math.sqrt(2*he/Xa),Be=2*Ce,Se=Xa*Ce,ae=o(1.7,2.6),pe=ae/Be,se=(Se-Math.sqrt(Se*Se-2*Xa*ye))/Xa,le=n()<.55?o(.6,1):o(0,.3);return de.leap={t0:a,L:me,dur:Be,vy:Se,vh:pe,dir:new j(Math.cos($),0,Math.sin($)),x0:oe,z0:Z,depth:ye,tOut:se,tIn:Be-se,roll:(n()<.5?-1:1)*(.15+.75*le),slap:le,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},de.mesh.scale.setScalar(me),de.mesh.visible=!0,!0}let V=[];function O(oe){if(!l)return!1;let Z=a,$=o(0,Math.PI*2),de=null;for(let me of oe){let ie=me===de;de=me,ie||($=o(0,Math.PI*2)),V.push({at:Z,x:me.x+(ie?o(-1.6,1.6):0),z:me.z+(ie?o(-1.6,1.6):0),a:$+o(-.5,.5)}),Z+=ie?o(.25,1.1):o(.4,2.2)}return!0}function X(oe,Z,$){return $.set(oe.x0+oe.dir.x*oe.vh*Z,tr-oe.depth+oe.vy*Z-.5*Xa*Z*Z,oe.z0+oe.dir.z*oe.vh*Z)}function ee(oe,Z){let $=oe.leap,de=a-$.t0,me=oe.u;if(de>$.dur+.25){oe.leap=null,oe.mesh.visible=!1;return}X($,de,oe.mesh.position);let ie=Math.max(0,de-.05);W.set($.dir.x*$.vh,$.vy-Xa*ie,$.dir.z*$.vh),N.lookAt(W,G,P),L.setFromRotationMatrix(N);let ye=Math.min(1,Math.max(0,(de-$.tOut)/Math.max($.tIn-$.tOut,.01)));L.multiply(D.setFromAxisAngle(H,$.roll*(ye*ye*(3-2*ye)))),oe.mesh.quaternion.copy(L);let he=de-$.tOut,Ce=de<$.tOut?1:Math.exp(-Math.max(0,he)/.12);$.phase+=Z*(de<$.tOut?8:5)*6.2832,me.uPhase.value=$.phase,me.uAmp.value=.1*Ce+.012,me.uFlex.value=$.kick*.5*(.15*ne(.55,.95,ye)-.1*Math.exp(-Math.max(0,he)/.1)*(de>$.tOut?1:0)),he>0&&he<.22&&n()<Math.min(1,Z*50)&&(oe.mesh.localToWorld(U.set(0,0,-.42)),M(U,W.clone().multiplyScalar(.5).add(T.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),$.crossed===0&&de>=$.tOut&&($.crossed=1,X($,$.tOut,_),F(_.x,_.z,!1,W)),$.crossed===1&&de>=$.tIn&&($.crossed=2,X($,$.tIn,_),F(_.x,_.z,!0,W,$.slap))}function ne(oe,Z,$){let de=Math.min(1,Math.max(0,($-oe)/(Z-oe)));return de*de*(3-2*de)}function te(oe){a+=oe;for(let Z=V.length-1;Z>=0;Z--)if(a>=V[Z].at){let $=V.splice(Z,1)[0];q($.x,$.z,$.a)}for(let Z of s)Z.leap&&ee(Z,oe);for(let Z of A){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$)}for(let Z of f){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.scale.setScalar(2*Z.r*(.45+.55*(1-Math.pow(1-Math.min(1,$*3),2)))))}for(let Z of m){let $=(a-Z.t0)/Z.life;Z.mesh.visible=$>=0&&$<=1,Z.mesh.visible&&(Z.u.uAge.value=$,Z.mesh.position.copy(Z.p).y+=.12*$*Z.life,Z.mesh.quaternion.copy(t.quaternion),Z.mesh.scale.setScalar(Z.size*(.7+.6*$)))}if(x.visible=a<I,y.uT.value=a,x.visible&&(y.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),Q)for(let Z=0;Z<4;Z++){let $=a-z[Z];$>4.5?Q[Z].w=0:Q[Z].z=$}}return{fish:c,fishes:s.map(oe=>oe.mesh),setModel:h,setRipples:S,start:q,school:O,update:te,splash:F,parts:{crowns:A,foams:f,mists:m,drops:x},get active(){return V.length>0||s.some(oe=>oe.leap)},get ready(){return l}}}var Ft={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},g3=Ft.step.toFixed(2),v3=10,pc=8,on=36,An=12,Au=e=>e!==0&&(e&1)===0,uu=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,du=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function hu(e,t,n,o,a,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let c=o+Math.min(e.getY(t),e.getY(t+1))*s.y-a;if(!(c>.05&&c<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(c+.02)/s.y);return c}function mu(e,t,n){let o=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let s=3*(t[a]+n[a]-2),c=s+3,l=s-6,h=s-3,u=0,A=0;for(let f=0;f<3;f++){let d=e[s+f]+e[c+f]-e[l+f]-e[h+f],m=e[c+f]-e[s+f];u+=d*d/4,A+=m*m}let i=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let f=0;f<3;f++){let d=(e[s+f]+e[c+f])/2,m=d+i*(d-(e[l+f]+e[h+f])/2),p=.03*(e[c+f]-e[s+f]);e[s+f]=o(m-p),e[c+f]=o(m+p)}}}var x3=.27,y3=.23,u0=.22;function pu(e,t,n,o){let a=0,s=[0,0,0,0];for(let c=n;c<o;){if(!Au(t[c*4+3])){c++;continue}let l=c*3;c+=pc;let h=0,u=0,A=!1,i=0,f=0,d=0,m=0,p=0,g=0;for(let E=0;E<4;E++){let r=l+E*6,y=e[r+3]-e[r],x=e[r+4]-e[r+1],C=e[r+5]-e[r+2],I=(e[r]+e[r+3])/2,M=(e[r+1]+e[r+4])/2,Q=(e[r+2]+e[r+5])/2;s[E]=Math.sqrt(y*y+x*x+C*C),s[E]>u&&(u=s[E]),E&&(h+=Math.sqrt((I-m)**2+(M-p)**2+(Q-g)**2),y*i+x*f+C*d<0&&(A=!0)),i=y,f=x,d=C,m=I,p=M,g=Q}if(!h||!A&&u<=x3*h&&s[3]<=u0*1.6*u)continue;a++;let B=Math.min(1,y3*h/u),b=0,v=0,w=0;for(let E=0;E<4;E++){let r=l+E*6,y=(e[r+3]-e[r])*b+(e[r+4]-e[r+1])*v+(e[r+5]-e[r+2])*w<0?-1:1,x=y*.5*B*(E===3&&s[3]>u0*u?u0*u/s[3]:1);for(let C=0;C<3;C++){let I=(e[r+C]+e[r+C+3])/2,M=x*(e[r+C+3]-e[r+C]);e[r+C]=Math.round(I-M),e[r+C+3]=Math.round(I+M)}b=e[r+3]-e[r],v=e[r+4]-e[r+1],w=e[r+5]-e[r+2]}}return a}function w3(e,t,n,o){let a=n.length/4,s=0,c=i=>{for(let f=0;f<a;)Au(n[f*4+3])?((e[(f+6)*3+1]||e[(f+7)*3+1])&&i(f),f+=pc):f++};c(()=>s++);let l=new Int16Array(s*on),h=new Uint8Array(s*An),u=new Float32Array(s),A=0;return c(i=>{let f=A*on,d=A*An;for(let m=i;m<i+pc;m++)l[f++]=e[m*3],l[f++]=e[m*3+1],l[f++]=e[m*3+2],l[f++]=m-i&1?m-i===1?o[i]-32768:0:Math.round(t[m*4+3]*32767/255);for(let m=0;m<4;m++)l[f++]=n[i*4+m];for(let m=i;m<i+pc;m+=2)for(let p=0;p<3;p++)h[d++]=t[m*4+p]+t[m*4+4+p]+1>>1;u[A++]=o[i]/65535}),{count:s,shape:l,tint:h,own:u}}var gu="swA swB swC swD swE swF swG swH".split(" "),vu=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${gu.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${g3}, away = smoothstep(.66 * far, far, off);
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
`,xu=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function E3(e,t,n,o){let a=f=>{let d=Math.sin(n*917.3+f*78.2)*43758.5;return d-Math.floor(d)},s=1.5*(a(1)-.5),c=Math.cos(s)*(.78+.18*a(2)),l=Math.sin(s)*(.78+.18*a(2)),h=6.2832*a(3),u=.08+.11*a(4),A=.74+.24*a(5);for(let f=t;f<t+32;f+=4){let d=e[f],m=e[f+2];e[f]=c*d+l*m,e[f+1]*=A,e[f+2]=c*m-l*d}e[t+15]=32767;let i=(f,d)=>{e[t+f]=Math.max(-32767,Math.min(32767,e[t+f]+d/o[f-32]))};i(32,u*Math.cos(h)),i(33,-.012),i(34,u*Math.sin(h))}function b3(e,t,n){let o=.8+.09*(n*13.7%1);for(let a=t;a<t+An;a++)e[a]=Math.round(e[a]*(a%3===(t+2)%3?Math.min(1,o+.07):o))}var oa=3,un=12,Oo=1.2,B3=.9,I3=(e,t)=>e*e+t*t<Oo*Oo?0:1+Math.min(un-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*un/2)),or=[2,3],C3=e=>e<or[0]?0:e<or[1]?1:2,fu=(e,t)=>e<0?0:e===0?Oo:e>or.length?t:or[e-1],S3=(e,t,n=Oo)=>[e,e+1].flatMap(o=>{let a=(o*2/un-1)*Math.PI;return[n*Math.cos(Math.PI/un),t/Math.cos(Math.PI/un)].map(s=>[s*Math.cos(a),s*Math.sin(a)])}),M3=[[-Oo,-Oo],[-Oo,Oo],[Oo,-Oo],[Oo,Oo]];function R3(e,t,n,o,a,s,c,l=Oo){let h=t<0?M3:S3(t,a,l);return e.every(({normal:u,constant:A})=>h.some(([i,f])=>u.x*(n+i)+u.z*(o+f)+Math.max(u.y*s,u.y*c)+A>-B3))}function yu(e,t,{pairs:n=10,reach:o=Ft.reach,thick:a=!1,points:s=!1,sync:c=!1}={}){Ft.reach=o,Ft.sync=c;let l=e.getContext(),h=new Ze,u=new Ao,A=new Map,i=new _e(1e6,1e6),f=null,d=null,m=0,p=[],g=[],B=[],b,v,w=!0,E=0,r=0,y=[];function x(z){let S=[],R=new Le(new Float32Array(n*6),3);m=z;for(let T=2;T<n*2;T+=2)S.push(T-2,T-1,T,T-1,T+1,T);b=new jl(new Int16Array(z*on),on),v=new jl(new Uint8Array(z*An),An);for(let T of[b,v])T.setUsage(za);let _=new LA(S,1);return Array.from({length:un+1},()=>Array.from({length:or.length+1},()=>{let T=new Na;return T.setIndex(_),T.setAttribute("position",R),T.boundingSphere=new Yt,C(T,0,0),T}))}function C(z,S,R){let _=S*on,T=S*An;z.instanceCount=R,z.userData.from=S,z.userData.filled=r,gu.forEach((F,L)=>z.setAttribute(F,new jn(b,4,_+L*4,!0))),z.setAttribute("_root3q",new jn(b,4,_+32,!0));for(let F=0;F<3;F++)z.setAttribute("swT"+F,new jn(v,4,T+F*4,!0))}function I(z){return d||(d=z.clone(),d.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(d.customProgramCacheKey=z.customProgramCacheKey),d.defines={...z.defines,SWARD:n-1,...s?{SHADE_AT_POINTS:1}:{}},d.name=(z.name||"blade")+" sward",d)}function M(z){let S=z.mesh.geometry,R=S.attributes,_=R.position.count,T=[R.position,R.color,R._root3q,R._phase].map(H=>e.isolaAttributes.get(H)?.buffer);if(T.some(H=>!H))return null;let F=[_*6,_*4,_*8,_*2],L=F.reduce((H,G)=>H+G),D=l.createBuffer(),N=0;l.bindBuffer(l.COPY_WRITE_BUFFER,D),l.bufferData(l.COPY_WRITE_BUFFER,L,l.STREAM_READ),T.forEach((H,G)=>{l.bindBuffer(l.COPY_READ_BUFFER,H),l.copyBufferSubData(l.COPY_READ_BUFFER,l.COPY_WRITE_BUFFER,0,N,F[G]),N+=F[G]}),l.bindBuffer(l.COPY_READ_BUFFER,null),l.bindBuffer(l.COPY_WRITE_BUFFER,null);let P=Ft.sync?null:l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),{buffer:D,wait:P,n:_,total:L,seen:E,blades:null}}function Q(z){if(z.blades)return!0;if(z.wait){let _=l.clientWaitSync(z.wait,0,0);if(_!==l.ALREADY_SIGNALED&&_!==l.CONDITION_SATISFIED)return!1;l.deleteSync(z.wait)}let S=new ArrayBuffer(z.total),R=z.n;return l.bindBuffer(l.COPY_READ_BUFFER,z.buffer),l.getBufferSubData(l.COPY_READ_BUFFER,0,new Uint8Array(S)),l.bindBuffer(l.COPY_READ_BUFFER,null),l.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=w3(new Int16Array(S,0,R*3),new Uint8Array(S,R*6,R*4),new Int16Array(S,R*10,R*4),new Uint16Array(S,R*18,R)),w=!0,!0}function k(z,S,R){let _=t.c.value,T=t.h.value,F=[T.x/32767,T.y/32767,T.z/32767],L=Ft.reach*Ft.reach,D=Math.ceil(Ft.reach*3),N=Array.from({length:(un+1)*D},()=>[]),P=0,H=0;if(R.forEach(({blades:W},U)=>{for(let q=0;q<W.count;q++){let V=q*on+32,O=_.x+F[0]*W.shape[V]-z,X=_.z+F[2]*W.shape[V+2]-S,ee=O*O+X*X;if(ee>=L)continue;let ne=Math.sqrt(ee);W.own[q]<=Math.max(Xi(Math.max(0,ne-1)),Xi(ne),Xi(ne+1))+1e-4&&(N[I3(O,X)*D+Math.floor(ne*3)].push(U*65536+q),P+=a?2:1)}}),P>m){for(let W of y.flat())W.dispose();y=x(Math.ceil(P*1.35)),f.children.forEach((W,U)=>{W.geometry=y[U][0]})}let G=or.length+1;r++,B=Array((un+1)*G+1).fill(0),p=Array((un+1)*G).fill(1e9),g=Array((un+1)*G).fill(-1e9);for(let W=0;W<N.length;W++){let U=W%D,q=Math.floor(W/D)*G+C3((U+.5)/3);(U===0||U===or[0]*3||U===or[1]*3)&&(B[q]=H);for(let V of N[W]){let O=R[V>>>16].blades,X=V&65535,ee=_.y+F[1]*O.shape[X*on+33];ee<p[q]&&(p[q]=ee),ee>g[q]&&(g[q]=ee);for(let ne=0;ne<=+a;ne++)b.array.set(O.shape.subarray(X*on,(X+1)*on),H*on),v.array.set(O.tint.subarray(X*An,(X+1)*An),H*An),ne&&(E3(b.array,H*on,O.own[X],F),b3(v.array,H*An,O.own[X])),H++}}for(let[W,U]of[[b,on],[v,An]])W.clearUpdateRanges(),W.addUpdateRange(0,P*U),W.needsUpdate=!0;B[(un+1)*G]=P,i.set(z,S),w=!1}return{get mesh(){return f},held:A,state:Ft,material:I,update(z){let S=Ft.uniform.value,R=ln[0];if(!R?.near||!R.mesh.parent)return;if(!f){f=new Ut,f.name="near_sward",f.matrixAutoUpdate=!1,f.matrix.copy(R.mesh.matrix),R.mesh.parent.add(f),y=x(1024);for(let[W]of y){let U=new Me(W,I(R.near));U.name="near_sward",U.renderOrder=-1,U.castShadow=U.frustumCulled=U.matrixAutoUpdate=!1,U.raycast=()=>{},U.layers.set(oa),f.add(U)}f.updateMatrixWorld(!0)}d.clippingPlanes!==R.near.clippingPlanes&&(d.clippingPlanes=R.near.clippingPlanes,d.clipIntersection=R.near.clipIntersection,d.needsUpdate=!0),E++;let{x:_,y:T,z:F}=z.position,L=Ft.reach+Ft.step,D=[],N=Ft.on,P=!1;if(Ft.on)for(let W of ln){let{min:U,max:q}=W.c,V=Math.max(U[0]-_,0,_-q[0]),O=Math.max(U[1]-T,0,T-q[1]),X=Math.max(U[2]-F,0,F-q[2]);if(V*V+O*O+X*X>L*L)continue;P=!0;let ee=A.get(W);if(!ee){if(ee=M(W),!ee){N=!1;continue}A.set(W,ee)}ee.seen=E,Q(ee)?D.push(ee):N=!1}let H=Math.hypot(_-i.x,F-i.y);if(N&&P&&(w||H>Ft.step)){k(_,F,D);for(let[W,U]of A)A.size>v3&&U.seen!==E&&U.blades&&A.delete(W)}let G=Ft.on&&P&&Math.hypot(_-i.x,F-i.y)<1.2&&B.at(-1)>0;if(S.set(i.x,i.y,G?Ft.reach*Ft.reach:-1),f.visible=G,G){z.layers.enable(oa),z.updateMatrixWorld(),u.setFromProjectionMatrix(h.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let W=or.length+1;f.children.forEach((U,q)=>{let V=-1,O=0;for(let te=0,oe=q*W;te<W;te++,oe++)B[oe+1]>B[oe]&&(Ft.whole||R3(u.planes,q-1,i.x,i.y,fu(te+1,Ft.reach),p[oe]-.05,g[oe],fu(te,Ft.reach)))&&(V<0&&(V=te),O=te);if(U.visible=V>=0,!U.visible)return;let X=y[q][V],ee=B[q*W+V],ne=B[q*W+O+1]-ee;(X.userData.from!==ee||X.userData.filled!==r)&&C(X,ee,ne),X.instanceCount=ne,U.geometry=X})}}}}var Q3=34,$a=21,wu=2.5,Eu=2.4,k3=$a/wu+Eu;function bu(e,t,n,o,a=0){let s=e.x-t.x*$a*.45,c=e.z-t.y*$a*.45,l=[];for(let h=0;h<=$a+.01;h+=$a/10)for(let u of[-1.3,0,1.3]){let A=s+t.x*h-t.y*u,i=c+t.y*h+t.x*u;if(o(A,i))return null;u===0&&l.push(Math.max(a,n(A,i)))}return l[0]<a+.2?null:{from:new _e(s,c),ground:new j(l[0],Math.max(l[4],l[5],l[6]),l[10])}}function T3(){let e=[],t=[];[[0,.1,0],[.25,.34,.05],[.55,.48,.13],[.82,.4,.24],[1,.2,.34]].forEach(([a,s,c],l)=>{for(let h of[-1,0,1])e.push(h*s,a-.5-(h===0&&l===4?.13:0),c+(h?.1:0)*a);if(l)for(let h of[0,1]){let u=l*3+h,A=u-3;t.push(A,A+1,u,A+1,u+1,u)}});let o=new Na;return o.setAttribute("position",new ze(e,3)),o.setIndex(t),o.instanceCount=Q3,o}var D3=`
uniform vec2 uFrom, uWay; uniform vec3 uGround; uniform float uAge, uOwn; varying vec3 vPaint;
float lot(float a,float b){ return fract(sin(a*12.9898+b*78.233+uOwn*3.17)*43758.5453); }
void main(){
  float n=float(gl_InstanceID)+1., h1=lot(n,1.), h2=lot(n,2.), h3=lot(n,3.), h4=lot(n,4.);
  float age=uAge-${Eu.toFixed(1)}*h1*h1, s=${wu.toFixed(1)}*age, k=clamp(s/${$a.toFixed(1)},0.,1.);
  float size=(.052+.040*h2)*smoothstep(.0,.10,k)*(1.-smoothstep(.86,1.,k));
  gl_Position=vec4(2.,2.,2.,1.); vPaint=vec3(0.); if(size<=.0005)return;
  float ground=k<.5?mix(uGround.x,uGround.y,k*2.):mix(uGround.y,uGround.z,k*2.-1.);

  float turn=6.2831853*smoothstep(.30,.60,k), wide=.95;
  float along=s-wide*sin(turn), up=.20+1.35*smoothstep(.0,.42,k)+wide*(1.-cos(turn))*.62+.28*sin(.55*s+uOwn), side=.75*sin(.33*s+uOwn*2.);

  float a=6.2831853*h3+.9*age*(h4-.5), r=(.10+.85*sqrt(h2))*(.35+.65*k);
  side+=r*cos(a)+.10*sin(2.9*age+7.*h4); up+=.62*r*sin(a)+.07*sin(3.7*age+9.*h1);
  vec3 at=vec3(uFrom.x+uWay.x*along-uWay.y*side,ground+max(up,.05),uFrom.y+uWay.y*along+uWay.x*side);

  float p=6.28*h1+age*(1.6+2.2*h2), q=6.28*h4+age*(1.1+1.9*h3); vec3 v=position; v.z=abs(v.z);
  v.yz=mat2(cos(p),sin(p),-sin(p),cos(p))*v.yz; v.xz=mat2(cos(q),sin(q),-sin(q),cos(q))*v.xz;
  float lit=.5+.5*sin(p+1.1)*cos(q);
  vPaint=mix(vec3(.66,.130,.235),vec3(.84,.330,.40),smoothstep(.2,.8,h3)); vPaint=mix(vPaint,vec3(.90,.70,.64),step(.80,h1)); vPaint*=mix(vec3(.62,.62,.80),vec3(1.14,1.06,.96),lit)*(.86+.30*(position.y+.5));
  gl_Position=projectionMatrix*viewMatrix*vec4(at+v*size,1.);
}
`;function Bu(e){let t={uFrom:{value:new _e},uWay:{value:new _e(1,0)},uGround:{value:new j},uAge:{value:0},uOwn:{value:0}},n=new gt({uniforms:t,side:at,vertexShader:D3,fragmentShader:`varying vec3 vPaint;
void main(){ gl_FragColor=vec4(vPaint,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Me(T3(),n);o.name="petals on the wind",o.frustumCulled=o.castShadow=o.matrixAutoUpdate=o.visible=!1,o.layers.set(oa),o.raycast=()=>{},e.add(o);let a=null;return{mesh:o,get flying(){return a!==null},start(s,c,l,h){t.uFrom.value.copy(c.from),t.uGround.value.copy(c.ground),t.uWay.value.copy(l),t.uOwn.value=h,a=s},update(s){if(a===null)return;let c=s-a;if(c>k3){a=null,o.visible=!1;return}o.visible=!0,t.uAge.value=c}}}var{sin:Za,cos:Xs,PI:es,min:na,max:ra,hypot:_3,abs:Su}=Math,d0=2*es,z3=(e,t,n)=>e+(t-e)*n;var ko=6,ts=7,Iu=[.9,1.02,1.08,1.04,.92,.66],L3=.088,Cu={full:[0,3,1,4,0,2,5,ko,ko,ko,ko,ko,ts,ts],light:[0,3,1,4,2,ko,ko,ko,ts,ts]},F3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],H3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],N3=(e,t)=>{let n=e.length-1,o=na(n-1e-6,ra(0,t*n)),a=Math.floor(o),s=o-a,c=l=>e[ra(0,na(n,l))];return[0,1].map(l=>{let h=c(a-1)[l],u=c(a)[l],A=c(a+1)[l],i=c(a+2)[l];return .5*(2*u+(A-h)*s+(2*h-5*u+4*A-i)*s*s+(3*u-h-3*A+i)*s*s*s)})};function P3(e,t,n){let o=N3(t?H3:F3,n),a=(l,h)=>ra(0,1-Su(n-l)/h),s=ra(0,na(1,(o[0]-.35)/.3)),c=1;return e===1&&(c+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(c+=s*(t?.022*Xs(n*d0*11)+(e===2?0:.1*a(.5,.06)):.016*Xs(n*d0*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(c-=t?.05:.03*a(.4,.2)),[o[0]*c,o[1]*c]}function G3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(c,l,h,u,A)=>(c.pos.push(...l),c.nor.push(...h),c.part.push(...u),c.ink.push(...A),c.pos.length/3-1);e.forEach((c,l)=>{let h=l*7%10/10,u=(i,f)=>i.forEach(([d,m,p,g,B],b)=>{let v=i[ra(0,b-1)],w=i[na(i.length-1,b+1)],E=-(w[1]-v[1])/(Su(w[0]-v[0])+1e-6);for(let r=0;r<f;r++){let y=r/f*d0,x=_3(1,E),C=o(t,[m*Xs(y),g+p*Za(y),d],[Xs(y)/x,Za(y)/x,E/x],[l,0,h,c],B);if(b){let I=C-f,M=C-r+(r+1)%f;t.index.push(I,M-f,C,M-f,M,C)}}}),A=(i,f,d)=>i.forEach((m,p)=>{let g=o(t,[m[0]-f,m[1],m[2]],[0,1,0],[l,0,h,c],d);o(t,[m[0]+f,m[1]+f,m[2]],[0,1,0],[l,0,h,c],d),p&&t.index.push(g-2,g-1,g,g-1,g+1,g)});if(c<6){let i=L3*Iu[c],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][c],d=f.map(p=>p*.42),m=Iu[c];u([[-.03,3e-4,3e-4,0,d],[-.0285,.0026,.0024,0,d],[-.024,.0033,.003,0,d],[-.0205,.0024,.0024,0,d],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,d],[.014,.0036,.0034,-4e-4,d],[.026,.0026,.0025,-.0012,d],[.035,4e-4,4e-4,-.002,d]].map(([p,g,B,b,v])=>[p*m,g*m,B*m,b*m,v]),8);for(let p of[-1,1]){A([[p*.0014,.002,-.0275],[p*.007,.006,-.0385],[p*.012,.0085,-.048]].map(g=>g.map(B=>B*m)),42e-5*m,[.1,.075,.055]),A([[p*.0118,.0084,-.0476],[p*.013,.009,-.05]].map(g=>g.map(B=>B*m)),.0011*m,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])A([[p*.003,-.003,g],[p*.009,-.004,g-.003],[p*.012,-.013,g-.001]].map(B=>B.map(b=>b*m)),4e-4*m,[.08,.06,.045])}for(let p of[-1,1])for(let g of[1,0]){let b=[.34,.72,1],v=g?5e-4:-.0085,w=o(t,[p*.0028*m,.0016,v*m],[0,1,0],[l,p*(1+g),0,c],[0,0,0]),E=b.map(r=>Array.from({length:27},(y,x)=>{let[C,I]=P3(c,g,x/26).map(Q=>Q*r),M=.055*Za(na(1,C)*es)+(g?0:.01);return o(t,[p*(.0028*m+C*i),.0016+M*i,v*m-I*i],[-p*.16*Xs(na(1,C)*es),1,0],[l,p*(1+g),r,c],[C,I,x/26])}));for(let r=0;r<26;r++){t.index.push(w,E[0][r],E[0][r+1]);for(let y of[0,1])t.index.push(E[y][r],E[y+1][r],E[y][r+1],E[y][r+1],E[y+1][r],E[y+1][r+1])}}}else if(c===ko){let i=[.016,.014,.013],f=[.62,.37,.03],d=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,d],[.0168,.0052,.005,-.0024,d],[.019,4e-4,4e-4,-.0032,d]],10);for(let m of[-1,1]){A([[m*.0012,.0016,-.0168],[m*.0036,.0052,-.0205],[m*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((p,g)=>A([[m*.0045,-.004,p],[m*.0085,-.0075,p+.001+.002*g],[m*.0075,-.0125,p+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:i));for(let p of[0,1])a(l,m,p,p?.0125:.0185,p?.0052:.0068,[m*.0052,.0062,p?-.001:-.004],c,.28)}}else{let i=[.1,.3,.06],f=[.02,.2,.52],d=[.012,.022,.03],m=[.03,.16,.12],p=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,d],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,d]];for(let g=0;g<=18;g++){let B=g/18;p.push([B*.078,z3(.0032,.0021,B**.6)*(1+.22*ra(0,B-.8)*5),.0024,-.0016*Za(B*es*.9)-.004*B*B,g%2?f:g%4?[.016,.11,.3]:d])}p.push([.08,3e-4,3e-4,-.004,d]),u(p,8);for(let g of[-1,1]){A([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,d);for(let B of[0,1])a(l,g,B,.064,B?.0185:.015,[g*.003,.0062,B?-.005:-.015],c,B?-.1:.1)}}});function a(c,l,h,u,A,i,f,d){let m=f===ko?7:12,p=-1;for(let g=0;g<=m;g++){let B=g/m,b=A*(f===ko?Za(es*(.08+.88*B))**.7:na(1,.22+3.2*B)**.7*(1-ra(0,(B-.72)/.28)**2.2)**.5*(h?1-.25*B:.78+.22*B)),v=-d*u*B,w=[.38,-.62].map(E=>o(n,[i[0]+l*B*u,i[1]+.04*u*Za(B*es),i[2]+v-E*b],[0,1,0],[c,l*(1+h),B,f],[B*u,E*b,E>0?0:1]));p>=0&&n.index.push(p,p+1,w[0],p+1,w[1],w[0]),p=w[0]}}let s=c=>{let l=new et;for(let[h,u,A]of[["position",3,c.pos],["normal",3,c.nor],["part",4,c.part],["ink",3,c.ink]])l.setAttribute(h,new ze(A,u));return l.setIndex(c.index),l.boundingSphere=new Yt(new j,1e4),l};return{solid:s(t),clear:s(n)}}var O3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Mu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,W3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,U3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Mu}
${W3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),q3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Mu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ru({scene:e,phone:t=!1}){let n=t?Cu.light:Cu.full,o=n.length,a=Array.from({length:o},()=>new pt),s=Array.from({length:o},()=>new pt),c={value:0},{solid:l,clear:h}=G3(n),u={flyAt:{value:a},flyHow:{value:s},flyClock:c},A=(p,g,B)=>{let b=new Me(p,new gt({uniforms:u,vertexShader:O3(o),fragmentShader:g,side:at,fog:!1,...B}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},i=A(l,U3,{}),f=A(h,q3,{transparent:!0,depthWrite:!1});i.name="insects",f.name="insect_wings",f.renderOrder=3;let d=p=>n.flatMap((g,B)=>(p==="butterfly"?g<6:g===p)?[B]:[]);function m(p,g,B,b,v,w,E,r,y=1){a[p].set(g,B,b,v),s[p].set(w,E,r,y)}return{mesh:i,wings:f,roll:n,of:d,pose:m,at:a,how:s,clock:c,held:!1,away:p=>{s[p].w=0},show(){i.visible=s.some(p=>p.w>0),f.visible=n.some((p,g)=>p>=ko&&s[g].w>0)}}}var V3=e=>Math.min(1,Math.max(0,e));function nn(e){let t=V3(e);return t*t*(3-2*t)}function Qu(e,t,n,o,a=.02){let s=n-a;if(!e||s<-.05||s>.055)return n;let c=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,h=Math.floor(c),u=Math.floor(l),A=e.N;if(h<2||h>=A-3||u<2||u>=A-3)return n;let i=c-h,f=l-u,d=0;for(let p=0,g=h-2+A*(u-2);p<6;p++,g+=A){let B=p===0?1-f:p===1?4-3*f:p===2?6-2*f:p===3?4+2*f:p===4?1+3*f:f,b=e.h;d+=B*((1-i)*b[g]+(4-3*i)*b[g+1]+(6-2*i)*b[g+2]+(4+2*i)*b[g+3]+(1+3*i)*b[g+4]+i*b[g+5])}let m=d/256-n;return n+Math.max(-.011,Math.min(.011,m))*nn((.054-s)/.035)*nn((s+.05)/.031)*nn((.036-Math.abs(m))/.02)}function gc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-nn((n-1.16)/1.81)*(1-.68*nn((o-.22)/.69))}function ku(e,t){let n=nn((t-13.55)/1.67),o=10.6-.29*nn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function Tu(e,t){return Math.max(11.85-t,t-15.66,ku(e,t))}function K3(e,t){let n=e<10.45?1.7:4.4,o=nn((t-12.2)/.9);return ku(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*nn((t-14.05)/1.05)}function Du(e,t){return nn((t-11.65)/1.3)*nn((15.7-t)/.45)*(1-nn(K3(e,t)/.31))}function _u(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var mt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},h0=`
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
`,m0=h0+`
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
`,zu=`
${m0}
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
`;var{sin:Wo,cos:Rr,PI:g0,min:Y3,max:j3,abs:v0,hypot:Lu,sqrt:Hu}=Math,os=2*g0,J3=(e,t,n)=>e+(t-e)*n,vc=[36,52],zn=.02,x0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],X3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],$3=(e,t)=>{let n=e-mt.centre[0],o=t-mt.centre[1];return v0(n*mt.axis[0]+o*mt.axis[1])<5.5&&v0(o*mt.axis[0]-n*mt.axis[1])<2.4},Fu=[-.72,-.17];function Nu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let a of x0){let s=[];for(let c=0;c<9e3&&s.length<a.pads;c++){let l=n()*os,h=a.r*Hu(n()),u=a.at[0]+Rr(l)*h*1.25,A=a.at[1]+Wo(l)*h,i=n()*os,f=n(),d=e(u,A);if(d==null||d<Fu[0]||d>Fu[1]||X3.some(([p,g,B])=>Lu(u-p,A-g)<B)||$3(u,A))continue;let m=.085+.085*f**1.3;s.some(p=>Lu(p[0]-u,p[2]-A)<.98*(p[3]+m))||s.push([u,d,A,m,i,f])}o.push(...s)}return{pads:o}}function Pu(e,{level:t,time:n},o=!1){let a=Nu(e).pads,s=[],c=[],l=[],h=[],u=o?16:22,A=(p,g,B)=>(s.push(...p),c.push(g[0],g[1]),l.push(...B),s.length/3-1);for(let[p,,g,B,b,v]of a){let w=v>.82?.02:.004,E=[0,.5,.86,1],r=s.length/3;E.forEach((y,x)=>{for(let C=0;C<=u;C++){let I=b+.2+(os-.4)*C/u,M=1+.03*Wo(I*5+v*30)+.02*Wo(I*9),Q=B*y*(x?M:0),k=x?1:0;A([p+Rr(I)*Q*k,zn+.007+w*y**4*(1+.5*Wo(I*3+v*9))+.0025*y*y*Wo(I*4+v*20),g+Wo(I)*Q*k],[p,g],[v*.9,(I-b)/os,y])}});for(let y=0;y<E.length-1;y++)for(let x=0;x<u;x++){let C=r+y*(u+1)+x;y&&h.push(C,C+1,C+u+1),h.push(C+1,C+u+2,C+u+1)}}let i=a.filter((p,g)=>g%4===1&&p[5]<.8);i.forEach(([p,,g,B,b,v],w)=>{let E=b+3,r=p+Rr(E)*B*1.05,y=g+Wo(E)*B*1.05,x=.07+.02*(v*7.3%1),C=w%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([M,Q,k,z,S],R)=>{for(let _=0;_<M;_++){let T=b+(_+R*.37)/M*os,F=x*Q,L=J3(1.35,k,C),D=Rr(T),N=Wo(T),P=s.length/3;for(let H=0;H<=3;H++)for(let G=-1;G<=1;G++){let W=H/3,U=z/.024*.3*x*Wo(g0*Y3(1,.12+W*.8))**.8*(H===3?.1:1)*G,q=F*Wo(L)*W+F*.22*W*W-F*.16*(1-v0(G))*Wo(g0*W);A([r+D*(F*Rr(L)*W+.006)-N*U,zn+.012+.004*R+q,y+N*(F*Rr(L)*W+.006)+D*U],[p,g],[S+v*.9,G,W])}for(let H=0;H<3;H++)for(let G=0;G<2;G++){let W=P+H*3+G;h.push(W,W+1,W+3,W+1,W+4,W+3)}}}),C===1)for(let M=0;M<14;M++){let Q=M*2.4,k=.004+.016*Hu(M/14),z=Rr(Q),S=Wo(Q),R=zn+.03+.014*(1-M/20),_=s.length/3;A([r+z*k*.5-S*.002,zn+.018,y+S*k*.5+z*.002],[p,g],[3,0,0]),A([r+z*k*.5+S*.002,zn+.018,y+S*k*.5-z*.002],[p,g],[3,0,0]),A([r+z*k*1.3,R,y+S*k*1.3],[p,g],[3,0,1]),h.push(_,_+1,_+2)}});let f=new et;f.setAttribute("position",new ze(s,3)),f.setAttribute("floats",new ze(c,2)),f.setAttribute("made",new ze(l,3)),f.setIndex(h),f.computeVertexNormals();{let p=f.attributes.normal;for(let g=0;g<p.count;g++)p.getY(g)<0&&p.setXYZ(g,-p.getX(g),-p.getY(g),-p.getZ(g))}let d=new ht({side:at});d.name="water_lilies",d.customProgramCacheKey=()=>"water-lilies",d.onBeforeCompile=p=>{Object.assign(p.uniforms,{lilyLevel:t,lilyTime:n}),p.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+p.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${zn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(zn-.05).toFixed(3)}, floats.y), smoothstep(${vc[0].toFixed(1)}, ${vc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),p.fragmentShader=`varying vec3 vLily;
`+p.fragmentShader.replace("#include <color_fragment>",Z3)};let m=new Me(f,d);return m.name="water_lilies",m.userData.pads=a.length,m.userData.flowers=i.length,f.computeBoundingSphere(),m}var p0={toward:[-.866,-.5],run:1.02};function Gu(e,{level:t},n=!1){let o=n?9:14,a=[],s=[],c=[];for(let[A,,i,f,d]of Nu(e).pads){let m=j3(.03,zn-e(A,i)),p=m*p0.run;for(let[g,B,b,v,w,E]of[[-.012,-.008,1.02,1.2,0,.34],[p0.toward[0]*p,p0.toward[1]*p,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let r=a.length/3,y=A+g,x=i+B,C=(I,M,Q)=>{a.push(y+Rr(M)*f*I,zn+.0035,x+Wo(M)*f*I),s.push(w,Q)};C(0,0,E);for(let[I,M]of[[b*.82,E],[b*v,0]])for(let Q=0;Q<o;Q++)C(I,d+Q/o*os,M);for(let I=0;I<o;I++){let M=r+1+I,Q=r+1+(I+1)%o;c.push(r,Q,M,M,Q,M+o,Q,Q+o,M+o)}}}let l=new et;l.setAttribute("position",new ze(a,3)),l.setAttribute("shade",new ze(s,2)),l.setIndex(c),l.computeBoundingSphere();let h=new gt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:at,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${zn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(vc[0]*.7).toFixed(1)}, ${vc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Me(l,h);return u.name="lily_shade",u.renderOrder=2,u}var Z3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Ln=.02,y0=new j(14,0,0),ns={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Ou(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var rs=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function xc(e,t={},{side:n=at,blending:o=hA}={}){return new gt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Wu(e,t=null){let n=[],o=[],a=[],s=[];e.forEach((l,h)=>{let u=n.length/3,A=t&&new lt(t[h]);for(let i of l.index.array)s.push(i+u);if(n.push(...l.attributes.position.array),o.push(...l.attributes.normal.array),A)for(let i=0;i<l.attributes.position.count;i++)a.push(A.r,A.g,A.b)});let c=new et;for(let[l,h]of[["position",n],["normal",o],...t?[["color",a]]:[]])c.setAttribute(l,new ze(h,3));return c.setIndex(s),c}function Uu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:a=!1,wind:s=null,seed:c=Math.random()*1e9|0}){let l=Ou(c),h=(Y,J)=>Y+(J-Y)*l(),u=0,A=new j,i=new j;function f(Y,J,ce=.7){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let ge=Math.atan2(A.x,A.z)+(l()-.5)*ce,be=h(Y,J);return new j(t.position.x+Math.sin(ge)*be,0,t.position.z+Math.cos(ge)*be)}let d=Ru({scene:e,phone:a}),m=d.of("butterfly").map(Y=>({id:Y,ph:l()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),p=[],g={x0:-14,x1:38,z0:-20,z1:18},B=()=>!1;function b(Y,J,ce){for(let ge=0;ge<30;ge++){let be=Y?new j(Y.x+h(-ce,ce),0,Y.z+h(-ce,ce)):new j(h(g.x0,g.x1),0,h(g.z0,g.z1));if(!(Y&&Math.hypot(be.x-Y.x,be.z-Y.z)<J)&&n(be.x,be.z)>.25&&!B(be.x,be.z))return be}return null}let v=!1,w=!1,E=h(15,35);function r(Y){let J=m[0],ce=Y?new j(Y.x,0,Y.z):b(f(5,8,.3),0,1.5);return ce?(J.pos.set(ce.x,n(ce.x,ce.z)+J.h,ce.z),J.goal=b(ce,1,3),w=!0,!0):!1}let y=(Y,J)=>(Y[0]-J[0])**2+(Y[1]-J[1])**2+(Y[2]-J[2])**2;function x(Y,J){let ce=p.filter(ge=>ge[3]>1&&!m.some(be=>be!==Y&&be.perch&&y(be.perch,ge)<.06));return ce.length?(Y.perch=J||ce[Math.floor(l()*ce.length)],Y.sat=0,Y.stay=h(9,26),!0):!1}function C(Y,J,ce,ge){let be=Y.perch,Ue=i.set(be[0]-Y.pos.x,0,be[2]-Y.pos.z),tt=Ue.length(),_t=be[1]+.012;if(Y.sat){Y.sat+=J,Y.pos.lerp(i.set(be[0],_t,be[2]),Math.min(1,J*5));let kt=.16+1.3*rs(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));Y.open+=(kt-Y.open)*Math.min(1,J*3.2),(Y.sat>Y.stay||t.position.distanceToSquared(Y.pos)<.12)&&(Y.perch=null,Y.rest=0,Y.goal=b(Y.pos,2,6)||b()||Y.goal,Y.vel.set(0,0,.6))}else{let kt=Math.min(1.1,.25+tt*.9),So=Math.atan2(Ue.z,Ue.x)+Math.min(1,tt)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));Y.vel.lerp(i.set(Math.cos(So)*kt,0,Math.sin(So)*kt),Math.min(1,J*4)),tt<.25?(Y.pos.x+=(be[0]-Y.pos.x)*Math.min(1,J*3.5),Y.pos.z+=(be[2]-Y.pos.z)*Math.min(1,J*3.5)):Y.pos.addScaledVector(Y.vel,J);let zt=_t+Math.min(.7,tt*.6)+.06*Math.sin(ce*3.1)*Math.min(1,tt);Y.pos.y+=(zt-Y.pos.y)*Math.min(1,J*3),Y.vel.lengthSq()>1e-4&&tt>.12&&(Y.yaw=Math.atan2(-Y.vel.x,-Y.vel.z)),Y.open=.22+1.02*(.5+.5*Math.sin(ce*24)),tt<.02&&Math.abs(_t-Y.pos.y)<.02&&(Y.sat=.001)}d.pose(Y.id,Y.pos.x,Y.pos.y,Y.pos.z,Y.yaw,.03*Math.sin(ce*1.3),Y.sat?.22:.1,Y.open,ge)}let I=d.of(ko).map(Y=>({id:Y,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function M(Y){let J=Y.to||p[Math.floor(l()*p.length)],ce=null;for(let ge=0;ge<14;ge++){let be=p[Math.floor(l()*p.length)],Ue=y(be,J);Ue>.004&&!I.some(tt=>tt.to===be)&&(!ce||Ue<y(ce,J)&&l()<.85)&&(ce=be)}Y.from=J,Y.to=ce||J,Y.t0=u,Y.fly=.7+Math.sqrt(y(Y.from,Y.to))/.85,Y.hold=h(1.2,5)}function Q(){if(!p.length||o&&!k){I.forEach(Y=>d.away(Y.id));return}for(let Y of I){(!Y.to||u-Y.t0>Y.fly+Y.hold)&&M(Y);let J=Math.min(1,(u-Y.t0)/Y.fly),ce=rs(0,1,J),ge=Math.sin(J*Math.PI),be=u*1.7+Y.ph,Ue=[0,1,2].map(kt=>Y.to[kt]-Y.from[kt]),tt=J>=1,_t=tt?.9*Math.sin(be*.8):0;if(J<.85&&Ue[0]*Ue[0]+Ue[2]*Ue[2]>1e-4){let kt=Math.atan2(-Ue[0],-Ue[2]);Y.yaw+=Math.atan2(Math.sin(kt-Y.yaw),Math.cos(kt-Y.yaw))*.12}d.pose(Y.id,Y.from[0]+Ue[0]*ce+.05*ge*Math.sin(be*3.1),Y.from[1]+Ue[1]*ce+.012+ge*(.07+.05*Math.sin(be*2.3)),Y.from[2]+Ue[2]*ce+.05*ge*Math.cos(be*2.7),Y.yaw+_t,.1*ge*Math.sin(be*3.1),tt?.35+.08*Math.sin(be*4):-.12,tt?0:1)}}let k=!1;function z(Y){if(v||(v=!0,m.forEach(J=>{let ce=b();ce&&(J.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),J.goal=b(ce,2,8))})),o&&!w){m.forEach(J=>d.away(J.id));return}if(!o&&u>=E){let J=m[Math.floor(l()*m.length)],ce=b(f(4,9,.5),0,1.5);ce&&(J.goal=ce),E=u+h(30,70)}m.forEach((J,ce)=>{if(!J.goal)return;let ge=u+J.ph,be=!o||J===m[0]||J.stay>1e5?1:0;if(J.perch){C(J,Y,ge,be);return}let Ue=i.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),tt=Ue.length();if(tt<.6&&(J.rest+=Y,J.rest>h(.5,3))){if(p.length&&l()<.3&&x(J))return;J.goal=l()<.75?b(J.pos,2,7)||J.goal:b()||J.goal,J.rest=0}let _t=Math.atan2(Ue.z,Ue.x)+1.1*Math.sin(ge*.9)+.6*Math.sin(ge*2.3+ce),kt=(tt<.6?.35:1.1)*(.75+.35*Math.sin(ge*3.1));if(J.vel.lerp(new j(Math.cos(_t)*kt,0,Math.sin(_t)*kt),Math.min(1,Y*3)),B(J.pos.x,J.pos.z)){let Xt=b();Xt&&(J.pos.set(Xt.x,n(Xt.x,Xt.z)+J.h,Xt.z),J.goal=b(Xt,2,8)||Xt)}else B(J.pos.x+J.vel.x*Y,J.pos.z+J.vel.z*Y)?(J.vel.multiplyScalar(-.6),J.goal=b(J.pos,2,7)||b()||J.goal):J.pos.addScaledVector(J.vel,Y);B(J.goal.x,J.goal.z)&&(J.goal=b(J.pos,2,7)||b()||J.goal);let So=Math.sin(ge*24)*(Math.sin(ge*.7+ce)>-.55?1:.12),zt=n(J.pos.x,J.pos.z);!(zt>.1)&&J.goal&&(J.goal=b(J.pos,0,4)||b()),J.pos.y+=(Math.max(zt,.02)+J.h+.3*Math.sin(ge*.8+ce)+.08*So-J.pos.y)*Math.min(1,Y*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*So),d.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(ge*1.7),.12,J.open,be)})}let S=d.of(ts).map(Y=>({id:Y,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),R=null,_=h(8,18);function T(){t.getWorldDirection(A);let Y=x0.filter(({at:[J,ce]})=>{let ge=J-t.position.x,be=ce-t.position.z,Ue=Math.hypot(ge,be);return Ue>2&&Ue<24&&(ge*A.x+be*A.z)/Ue>.3});if(Y.length){let{at:[J,ce]}=Y[Math.floor(l()*Y.length)];return new j(J,Ln,ce)}for(let J=0;J<24;J++){let ce=f(3,16,1.1),ge=n(ce.x,ce.z);if(ge>-.25&&ge<.18)return ce.y=Math.max(ge,Ln),ce}return null}function F(Y){let J=Y||T();if(!J)return!1;let ce=l()<.6?1:2;return R={t0:u,dur:h(26,48),c:J,n:ce},S.forEach((ge,be)=>{ge.from.set(J.x+h(-1,1),J.y+h(.9,1.4),J.z+h(-1,1)),ge.to.copy(ge.from),ge.t0=u,ge.hold=h(.6,2),ge.pos.copy(ge.from),be>=ce&&d.away(ge.id)}),!0}function L(){if(!R){!o&&u>=_&&!F()&&(_=u+10);return}let Y=u-R.t0;if(Y>R.dur){R=null,S.forEach(J=>d.away(J.id)),_=u+h(14,40);return}S.forEach((J,ce)=>{if(ce>=R.n)return;let ge=(u-J.t0)/.45;if(ge>=1&&u-J.t0>.45+J.hold){J.from.copy(J.pos);let _t=R.c;J.to.set(_t.x+h(-2.2,2.2),0,_t.z+h(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Ln)+h(.85,1.5),Y>R.dur-2&&(J.to.y+=6),J.t0=u,J.hold=h(.5,2.2)}let be=rs(0,1,Math.min(1,ge));J.pos.lerpVectors(J.from,J.to,be),J.pos.y+=.02*Math.sin(u*7+ce);let Ue=J.to.clone().sub(J.from);if(Ue.lengthSq()>1e-6){let _t=Math.atan2(-Ue.x,-Ue.z);J.yaw+=Math.atan2(Math.sin(_t-J.yaw),Math.cos(_t-J.yaw))*.2}let tt=ge>0&&ge<1?Math.sin(ge*Math.PI):0;d.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(u*2.1+ce)*(1-tt),-.3*tt,1,Math.max(0,Math.min(1,Y/.8,(R.dur-Y)/.8)))})}let D=lu({scene:e,camera:t,rand:l}),N=h(4,7),P=new Ao,H=new Ze,G=new j(10,Ln+.4,0),W=(Y,J)=>{let ce=n(Y,J);return ce===0||ce<-.2},U=[0,1,2,3,4,5,6,7].map(Y=>[7*Math.cos(Y*Math.PI/4),7*Math.sin(Y*Math.PI/4)]),q=[10.75,15.08],V=Y=>W(Y.x,Y.z)&&Math.hypot(Y.x-q[0],Y.z-q[1])>20&&U.every(([J,ce])=>n(Y.x+J,Y.z+ce)<.05),O=Y=>[0,1,2,3,4,5,6,7].some(J=>{let ce=J*Math.PI/4;return[11,16,21].some(ge=>n(Y.x+Math.cos(ce)*ge,Y.z+Math.sin(ce)*ge)>.05)});function X(){for(let Y=0;Y<80;Y++){let J=new j(h(-40,62),Ln+.4,h(-38,48)),ce=J.distanceTo(t.position);if(P.containsPoint(J)&&ce>8&&ce<G.distanceTo(t.position)+4&&V(J)&&O(J))return J}for(let Y=0;Y<24;Y++){let J=f(12,40,.8);if(V(J))return J}return null}function ee(Y){t.updateMatrixWorld(),H.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(H);let J=Y||X();if(!J)return!1;let ce=l()<.35?1:l()<.55?2:3,ge=[J];for(let be=1;be<ce;be++)ge.push(l()<.45?ge[be-1]:X()||ge[be-1]);return D.school(ge)}let ne=!1;function te(Y){if(ne=Y,Y)for(let J of[...D.fishes,...Object.values(D.parts).flat().map(ce=>ce.mesh)])J&&(J.visible=!1)}function oe(Y){ne||(D.update(Y),!D.active&&!o&&u>=N&&(N=u+(ee()?h(12,22):2)))}let Z=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,$=Array.from({length:5},()=>{let Y=xc(Z),J=new Me(new No(.13,.21),Y);return J.visible=!1,e.add(J),{l:J,m:Y,st:null}}),de=h(4,10);function me(Y){let J=$.find(Ue=>!Ue.st);if(!J)return;let ce=h(0,Math.PI*2),ge=ns.r*Math.sqrt(l()),be=Y||new j(ns.c.x+Math.cos(ce)*ge,h(ns.y0,ns.y1),ns.c.z+Math.sin(ce)*ge);J.st={t0:u,p0:be.clone(),fall:h(.55,.85),sway:h(.25,.5),per:h(1.3,2.2),ph:h(0,6),spin:h(2,5),drift:new _e(h(.15,.45),h(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(be)}function ie(){!o&&u>=de&&(t.position.distanceTo(ns.c)<70&&me(),de=u+h(6,16)),$.forEach(Y=>{let J=Y.st;if(!J)return;let ce=u-J.t0;if(J.landed<0){let ge=J.p0.y-J.fall*ce,be=J.p0.x+J.drift.x*ce+J.sway*Math.sin(ce*6.283/J.per+J.ph),Ue=J.p0.z+J.drift.y*ce+J.sway*.6*Math.cos(ce*6.283/J.per+J.ph),tt=n(be,Ue)+.03;Y.l.position.set(be,Math.max(ge,tt),Ue),Y.l.rotation.set(ce*J.spin,ce*J.spin*.7+J.ph,.9*Math.sin(ce*6.283/J.per+J.ph)),ge<=tt&&(J.landed=u,Y.l.rotation.set(-Math.PI/2+h(-.3,.3),0,h(0,6)))}else{let ge=(u-J.landed)/6;Y.m.uniforms.uAlpha.value=1-rs(.5,1,ge),ge>1&&(Y.st=null,Y.l.visible=!1,Y.m.uniforms.uAlpha.value=1)}})}let ye=1.45;function he(){let Y=[],J=[],ce=[],ge=[],be=[],Ue=st=>new lt(st),tt=Ue("#f3f4f2"),_t=Ue("#a4adb5"),kt=Ue("#e9bd3c"),So=Ue("#1c1c1c");function zt(st,Wt,Mo,to){return Y.push(st[0],st[1],st[2]),J.push(Wt.r,Wt.g,Wt.b),ce.push(Mo),ge.push(to[0],to[1],to[2]),Y.length/3-1}function fo(st,Wt,Mo,to,$t,wr,Qn=12,Ur=10,Pl=0){let bg=Y.length/3;for(let qr=0;qr<=Ur;qr++){let Ta=qr/Ur*Math.PI,Vn=Math.cos(Ta),Da=Math.sin(Ta);for(let Gl=0;Gl<=Qn;Gl++){let lA=Gl/Qn*Math.PI*2,Ol=Da*Math.cos(lA),Wl=Da*Math.sin(lA),Bg=typeof wr=="function"?wr(Ol,Wl,Vn):wr,fA=1-Pl*Math.max(0,-Vn);zt([Ol*to*fA,Wt+Wl*$t*fA,st+Vn*Mo],Bg,-9,[Ol/to,Wl/$t,Vn/Mo].map((Ig,Xy,Cg)=>Ig/Math.hypot(...Cg)))}}for(let qr=0;qr<Ur;qr++)for(let Ta=0;Ta<Qn;Ta++){let Vn=bg+qr*(Qn+1)+Ta,Da=Vn+Qn+1;be.push(Vn,Da,Vn+1,Vn+1,Da,Da+1)}}fo(0,0,.26,.062,.06,(st,Wt)=>Wt>.35&&Math.abs(st)<.85?_t:tt,12,10,.45),fo(.265,.04,.06,.042,.045,(st,Wt,Mo)=>Mo>.2&&Wt>.25&&Math.abs(st)>.55&&Math.abs(st)<.85?So:tt,8,6),fo(.345,.03,.05,.012,.016,kt,6,5);{let st=Y.length/3,Wt=[0,1,0];zt([0,.012,-.18],tt,-9,Wt),zt([-.065,.006,-.33],tt,-9,Wt),zt([.065,.006,-.33],tt,-9,Wt),zt([0,.006,-.315],tt,-9,Wt),be.push(st,st+1,st+3,st,st+3,st+2)}let Xt=ye/2,Zo=.36,Nl=st=>st<Zo?.06+.04*st/Zo:.1-.62*(st-Zo),Eg=st=>st<Zo?-.12+.005*st/Zo:-.115-.3*(st-Zo);for(let st of[1,-1]){let Wt=Y.length/3,Mo=14;for(let to=0;to<=Mo;to++){let $t=.05+(Xt-.05)*to/Mo,wr=Nl($t),Qn=Eg($t),Ur=Math.max(0,($t-(Xt-.16))/.16),Pl=Qn+(wr-Qn)*Math.pow(Ur,1.5)*.92;zt([st*$t,.03,wr],tt,st*$t,[0,1,0]),zt([st*$t,.03,Pl],tt,st*$t,[0,1,0])}for(let to=0;to<Mo;to++){let $t=Wt+2*to;be.push($t,$t+1,$t+2,$t+1,$t+3,$t+2)}}for(let st=0;st<be.length;st+=3){let[Wt,Mo,to]=[be[st],be[st+1],be[st+2]];if(ce[Wt]===-9)continue;let $t=Y[Mo*3]-Y[Wt*3],wr=Y[Mo*3+2]-Y[Wt*3+2],Qn=Y[to*3]-Y[Wt*3],Ur=Y[to*3+2]-Y[Wt*3+2];wr*Qn-$t*Ur<0&&(be[st+1]=to,be[st+2]=Mo)}let Wr=new et;return Wr.setAttribute("position",new ze(Y,3)),Wr.setAttribute("color",new ze(J,3)),Wr.setAttribute("span",new ze(ce,1)),Wr.setAttribute("normal",new ze(ge,3)),Wr.setIndex(be),Wr.boundingSphere=new Yt(new j,1),Wr}let Ce=`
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
        vWing = 1.; vSpan = s / ${(ye/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,Be=`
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
    }`,Se=he(),ae=5,pe=new gt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:Ce,fragmentShader:Be,side:at,fog:!1}),se=new Ut;se.visible=!1,e.add(se);let le=Array.from({length:ae},()=>{let Y=pe.clone(),J=new Me(Se,Y);return J.frustumCulled=!1,se.add(J),{g:J,m:Y,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),Ee=null,Qe=h(6,12),De=new j,Re=new j,re=new j,we=new j,Ae=new j,ke=new j,K=new Ze,ue=new j(0,1,0),Ie=new oo,Fe=new j(0,0,1);function Te(){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let Y=y0.clone().sub(t.position).setY(0);Y.lengthSq()<1&&Y.copy(A),Y.normalize();let J=new j(-Y.z,0,Y.x),ce=y0.clone().addScaledVector(Y,h(80,110)).addScaledVector(J,h(-5,15)).setY(0),ge=l()<.35,be=y0.clone().addScaledVector(J,ge?h(2,16):h(24,34)).addScaledVector(Y,h(-8,8)).setY(0),Ue=2+Math.floor(l()*(ae-2)),tt=ce.distanceTo(be),_t=J.clone().multiplyScalar(.12).addScaledVector(Y,-1).normalize(),kt=h(3.4,4.4),So=h(5,9);Ee={t0:u,n:Ue,from:ce,mid:be,L1:tt,on:_t,speed:kt,hold:So,h0:h(12,16),h1:h(9,13),dur:So+3+(tt+60)/kt},le.forEach((zt,fo)=>{zt.g.visible=fo<Ue,zt.r=h(5,10),zt.w=(l()<.75?1:-1)*h(6.5,8.5)/zt.r,zt.ph=h(0,6.28),zt.y=h(-2,2),zt.bout=u+h(0,6),zt.boutLen=h(1.6,3.2),zt.off=[h(-6,6),h(-6,6)]}),se.visible=!0}function ot(Y,J,ce){let ge=J-Ee.hold,be=.3*J+(ge<=0?0:ge<6?Ee.speed*ge*ge/12:Ee.speed*(ge-3)),Ue=be<Ee.L1?Ee.from.clone().lerp(Ee.mid,be/Ee.L1):Ee.mid.clone().addScaledVector(Ee.on,be-Ee.L1),tt=Math.min(1,be/Ee.L1),_t=Ee.h0+(Ee.h1-Ee.h0)*tt*tt*(3-2*tt),kt=Y.ph+Y.w*J;return ce.set(Ue.x+Y.off[0]+Y.r*Math.cos(kt),_t+Y.y+.8*Math.sin(J*.4+Y.ph),Ue.z+Y.off[1]+Y.r*Math.sin(kt))}function Xe(){if(!Ee)if(!o&&u>=Qe)Te();else return;let Y=u-Ee.t0;if(Y>Ee.dur){Ee=null,se.visible=!1,Qe=u+h(25,50);return}for(let J=0;J<Ee.n;J++){let ce=le[J];ot(ce,Y,ce.g.position),ot(ce,Y-.1,De),ot(ce,Y+.1,Re),ke.subVectors(Re,De).multiplyScalar(5),re.copy(Re).add(De).addScaledVector(ce.g.position,-2).multiplyScalar(100),K.lookAt(ke,Ae,ue),ce.g.quaternion.setFromRotationMatrix(K),we.setFromMatrixColumn(K,0),ce.g.quaternion.multiply(Ie.setFromAxisAngle(Fe,-Math.atan2(re.dot(we),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),u>ce.bout+ce.boutLen&&(ce.bout=u+h(3,9),ce.boutLen=h(1.4,3));let ge=rs(ce.bout,ce.bout+.3,u)*(1-rs(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,u)),be=(u-ce.bout)*2.6*6.283+ce.flapPh,Ue=Math.sin(be);ce.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+J)+ge*.48*Ue,ce.m.uniforms.uHand.value=-.22+ge*(.3*Math.sin(be-.7)-.05)}}let Ne=new Ut,ct=new gt({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),fe=(Y,J,ce,ge,be,Ue=!1)=>new Qo(Y,J,ce,ge,1,Ue).translate(0,be,0),Oe=Wu([fe(.038,.04,.17,14,0),fe(.016,.038,.045,14,.1075,!0),fe(.015,.016,.05,12,.155,!0)]),We=Wu([fe(.018,.018,.12,10,0),fe(.0195,.0195,.008,10,0),fe(.0135,.0125,.03,10,.185)],["#e8dcc0","#a8423a","#9a7350"]),rt=new Ut;rt.add(new Me(We,new ht({vertexColors:!0})),new Me(Oe,ct)),rt.rotation.z=Math.PI/2-.12,Ne.add(rt);let Et=xc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:mA}),ft=new Me(new No(.4,.4),Et);ft.visible=!1,Ne.scale.setScalar(2.6),e.add(Ne,ft),Ne.visible=!1;let Pt=0,bt=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,Bt=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,Lo=[0,1].map(()=>{let Y=xc(Bt);Y.uniforms.uColor2.value.setRGB(l(),0,0);let J=new Me(new No(1,1).rotateX(-Math.PI/2),Y);return J.visible=!1,e.add(J),{r:J,m:Y}}),Kt=xc(bt),qt=new Me(new No(2.2,2.2).rotateX(-Math.PI/2),Kt);qt.visible=!1,e.add(qt);for(let Y of[...rt.children,qt,d.mesh,d.wings])Y.userData.soon=!0;let cn=null,wo=0,Mn=h(5,10),Pr=[-1e9,-1e9],Qa=[new _e,new _e];function Ls(Y){cn=Y,D.setRipples(Y)}let Fs=new j(35,Ln,23);function Hs(Y){if(o||(Pt+=Y),o&&!Ne.userData.shown){Ne.visible=!1,ft.visible=!1,qt.visible=!1,Lo.forEach(fo=>{fo.r.visible=!1});return}let J=Pt*.004,ce=Fs.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),ge=Fs.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),be=2*6.283*Math.cos(J*6.283),Ue=1.2*12.566*Math.cos(J*12.566+.7);Ne.visible=!0;let tt=2*Math.PI/5.2,_t=2*Math.PI/2.3,kt=2*Math.PI/3.7;if(Ne.position.set(ce,Ln+.005+.01*Math.sin(u*tt)+.003*Math.sin(u*_t+1),ge),Ne.rotation.set(.012*Math.sin(u*tt+1.4),Math.atan2(-Ue,be)+.6*Math.sin(u*.05),.03*Math.sin(u*kt+.5)),qt.visible=!0,qt.position.set(ce,Ln+.006,ge),qt.rotation.y=Ne.rotation.y,Kt.uniforms.uAlpha.value=1,u>=Mn&&(wo=1-wo,Pr[wo]=u,Mn=u+h(7,14),Qa[wo].set(ce,ge),cn&&cn[4+wo].set(ce,ge,.5,.25)),cn)for(let fo of[0,1]){let Xt=u-Pr[fo];Xt>4?cn[4+fo].w=0:cn[4+fo].z=.5+Xt}for(let fo of[0,1]){let Xt=u-Pr[fo],Zo=Lo[fo];if(Zo.r.visible=Xt>=0&&Xt<4,Zo.r.visible){let Nl=.45+.42*Xt;Zo.r.position.set(Qa[fo].x,Ln+.005,Qa[fo].y),Zo.r.scale.setScalar(Nl/.8*2),Zo.m.uniforms.uAlpha.value=.6*Math.min(1,Xt*3)*(1-Xt/4)}}let So=Math.max(0,Math.sin(u*.9))**24,zt=t.position.distanceTo(Ne.position);ft.visible=So>.02&&zt<160,ft.visible&&(ft.position.copy(Ne.position).y+=.13,ft.quaternion.copy(t.quaternion),ft.scale.setScalar((.6+.4*So)*Math.max(1,zt/25)),Et.uniforms.uAlpha.value=So)}let Rn=null,Ns=!1;function ka(){let Y=t.position,J=(!o||Ns)&&!ne&&Y.x>6&&Y.x<39&&Y.y<9&&Math.abs(Y.z)<18;if(!Rn&&J){let ce=Ou(361),ge=[];for(let Ue=0;Ue<(a?44:92);Ue++){let tt=12+17*ce(),_t=15*ce()-8,kt=n(tt,_t);kt>.2&&ge.push(tt,kt+.33,_t)}if(!ge.length)return;let be=new et;be.setAttribute("position",new ze(ge,3)),be.computeBoundingSphere(),be.boundingSphere.radius+=2.5,Rn=new qA(be,new gt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Rn.name="meadow_seeds",e.add(Rn)}Rn&&(Rn.visible=J,Rn.material.uniforms.seconds.value=u)}let Hi=Bu(e),Gr=new _e,Ps=h(9,16);function Gs(Y){let J=s?.();J&&Math.hypot(J.x,J.y)>.001?Gr.set(J.x,J.y).normalize():Gr.set(.8,.6);for(let ce=0;ce<8;ce++){let ge=bu(Y??f(3.5,6.5,.7),Gr,n,B,Ln);if(ge)return Hi.start(u,ge,Gr,h(0,6)),!0;if(Y)break}return!1}function Os(){if(!o&&u>=Ps){let Y=t.position,J=!B(Y.x,Y.z)&&Y.y<n(Y.x,Y.z)+7;Ps=u+(J&&Gs()?h(32,70):h(4,9))}Hi.update(u)}function Ws(Y){d.held||(d.clock.value=u%512,z(Y),Q(),L(),d.show())}function It(Y){o||(u+=Y),ka(),Ws(Y),oe(o?0:Y),ie(),Os(),Xe(),Hs(Y)}function Or(Y,J){Y==="seeds"?(Ns=!0,ka()):Y==="butterflies"?r(J&&new j(...J)):Y==="bees"?k=!0:Y==="settle"?m.forEach((ce,ge)=>{let be=p.filter(Ue=>Ue[3]>1)[ge*9+3];be&&(w=!0,ce.goal=new j(...be),ce.pos.set(be[0],be[1]+.012,be[2]),ce.yaw=ge*2.1,x(ce,be),ce.sat=.001,ce.stay=1e6,ce.pos.y=be[1])}):Y==="dragonflies"?F(J&&new j(...J)):Y==="fish"?ee(J&&new j(...J)):Y==="leaf"?me(J&&new j(...J)):Y==="petals"?Gs(J&&new j(...J)):Y==="flock"?Te():Y==="bottle"&&(Ne.userData.shown=!0,J&&(Pt=J[0]*250))}function Hl(Y){u+=Y,ka(),Ws(Y),oe(Y),ie(),Os(),Xe(),Hs(0)}return{update:It,show:Or,step:Hl,setRipples:Ls,setQuiet:te,setKeepOut(Y){B=Y},setPerches(Y){p=Y},insects:d,get t(){return u},leap:D,parts:{flies:m,darters:S,bees:I,fish:D.fish,leaves:$,flock:se,bottle:Ne},get bottleAt(){return Ne.position.toArray().map(Y=>+Y.toFixed(2))}}}var dn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},aa=e=>e.toFixed(3),ev=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${aa(dn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${aa(Math.exp(2.1)-1)}, a = uClock - p * ${aa(dn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${aa(dn.rise)} * (1. - exp(-2.1 * s)) / ${aa(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${aa(dn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${dn.at.map(aa).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,tv=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ov(e=dn.puffs){let t=[],n=[],o=[];for(let s=0;s<e;s++){let c=s*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(s/e,s*.618%1);o.push(c,c+1,c+2,c,c+2,c+3)}let a=new et;return a.setAttribute("position",new ze(t,3)),a.setAttribute("how",new ze(n,2)),a.setIndex(o),a}function qu({scene:e,camera:t,wind:n,still:o=!1}){let a={uFlow:{value:new j(.92,.39,1)},uClock:{value:40},uShow:{value:0}},s=new j(...dn.at),c=dn.life*300,l=new Me(ov(),new gt({uniforms:a,vertexShader:ev,fragmentShader:tv,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let h=a.uFlow.value,u={mesh:l,still:o,update:i},A=1;return u;function i(f){let d=t.position.distanceTo(s),m=u.still?0:1-Math.min(1,Math.max(0,(d-dn.near)/(dn.far-dn.near)));if(l.visible=m>0,!l.visible)return;let p=n.gust.value,g=Math.hypot(p.x,p.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,f*.25),h.set(p.x/g,p.y/g,A),a.uClock.value+=f,a.uClock.value>c*2&&(a.uClock.value-=c),a.uShow.value=m*m*(3-2*m)}}function w0(e,t){if(!t)return!1;let{x:n,y:o,z:a}=e.position,s=t(n,a);return s>.04&&o-s>.8&&o-s<4.4}var $s=new j;function nv(e,t,n){let{x:o,y:a,z:s}=e;if(a<Math.max(.04,n(o,s))+.68)return!1;if(!t)return!0;let c=t.trunk;if(c&&Math.hypot(o-c.x,s-c.z)<(a>c.top-3?6.8:c.r+.35))return!1;for(let l of t.lines){let h=l.bx-l.ax,u=l.bz-l.az,A=Tt.clamp(((o-l.ax)*h+(s-l.az)*u)/(h*h+u*u||1),0,1);if(Math.hypot(o-l.ax-h*A,s-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:h}of t.boxes)if($s.copy(e).applyMatrix4(l),$s.x>h.min.x&&$s.x<h.max.x&&$s.z>h.min.z&&$s.z<h.max.z)return!1;return!0}function Vu(e,t,n,o,a){if(!w0(e,t))return null;let s=e.position,c=e.getWorldDirection(new j);if(Math.abs(c.y)>.78)return null;let l=Tt.clamp(c.y*2.6,-.66,.52);c.setY(0).normalize();let h=new j(-c.z,0,c.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],i=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let f of[u,A,i])for(let d of[o,-o]){let m=f.map(([w,E,r])=>s.clone().addScaledVector(c,E*a).addScaledVector(h,w*d*a).setY(s.y+l+r)),p=new YA(m),g=p.getLength(),B=Math.ceil(g/.22),b=!0,v=new j;for(let w=0;w<=B;w++)if(p.getPointAt(w/B,v),v.distanceTo(s)<2.25||!nv(v,n,t)){b=!1;break}if(b)return{curve:p,length:g,kind:f===i?"skim":"orbit"}}return null}function Ku(e,t){let n=[],o=[],a=new j,s=f=>.6436*(f.x+1.75)-.7654*(f.z+4.387),c=-1/0;if(e.traverse(f=>{if(!f.isMesh||!f.geometry.attributes.position?.array)return;let d=f.material?.name||"";if(d===t.materials.roofPaint1||d===t.materials.roofPaint2){f.updateWorldMatrix(!0,!1);let m=f.geometry.attributes.position,p=f.matrixWorld,g=p.elements,B=g[1]===0&&g[9]===0;if(n.push({p:m,world:p,upright:B}),B)for(let b=0;b<m.count;b++)c=Math.max(c,m.getY(b)*g[5]+g[13]);else for(let b=0;b<m.count;b++)c=Math.max(c,a.fromBufferAttribute(m,b).applyMatrix4(p).y)}else d.startsWith(t.prefixes.houseChimney)&&(f.updateWorldMatrix(!0,!1),o.push(s(new dt().setFromObject(f).getCenter(a))))}),!Number.isFinite(c))return null;let l=[],h=[],u=c-.08,A=1/0,i=-1/0;for(let{p:f,world:d,upright:m}of n){let p=d.elements;for(let g=0;g<f.count;g++){if(m&&f.getY(g)*p[5]+p[13]<=u||(a.fromBufferAttribute(f,g).applyMatrix4(d),a.y<=u))continue;let B=s(a);l.push({x:a.x,y:a.y,z:a.z,a:B}),A=Math.min(A,B),i=Math.max(i,B)}}for(let f=A+.8;f<=i-.8;f+=.3){if(o.some(g=>Math.abs(g-f)<1))continue;let d=new j,m=0,p=-1/0;for(let g of l)Math.abs(g.a-f)>=.06||(d.add(g),p=Math.max(p,g.y),m++);m&&h.push(d.divideScalar(m).setY(p))}return{spots:h,yaw:Math.atan2(.7654,.6436)}}var rv=new j(.84,.24,.485).normalize(),sa=1.9,Fn=(e,t,n)=>e+(t-e)*n,Rt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},av=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,sv=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function nr(e,t=0,n=e){return new gt({uniforms:{uKey:{value:rv},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:av,fragmentShader:sv,side:at})}function iv(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],a=[],s=t.length;for(let l=0;l<e.length-1;l++){let h=e[l],u=e[l+1],A=u[2]-h[2],i=u[3]-h[3],f=Math.hypot(A,i);for(let d of[0,.21,.54,.82,1]){let m=h[0]+d*(u[0]-h[0]),p=h[1]+d*(u[1]-h[1]),g=Math.sin(d*Math.PI),B=Rt(6,14,l),b=(1-g)*(.75+3.5*B),v=h[2]+d*A+b*i/f,w=h[3]+d*i-b*A/f,E=Math.min(1,(l+d)/2,(16-l-d)/1.5);for(let r=0;r<s;r++){let y=t[r],x=r<=s/2,C=Math.sin(Math.PI*y),I=(x?1:-1)*5.2*Math.sqrt(C)*(1-y)**2,M=4.4*C+I+g*(.58+B*.41)*y,Q=3.2*Math.sin(m*.042)-.034*m,k=Rt(.82,1,y)*(.5-d)*(.04+.21*B),z=n.length/3;if(n.push((m+(v-m)*y+A*k)*.001,(Q+E*M)*.001,(p+(w-p)*y+i*k)*.001),o.push(l+d,y),d>0){let S=r===s-1?z-r:z+1;a.push(z-s,S-s,z,z,S-s,S)}}}}let c=new et;return c.setAttribute("position",new ze(n,3)),c.setAttribute("uv",new ze(o,2)),c.setIndex(a),c.computeVertexNormals(),c.boundingSphere=new Yt(new j,.16),c}var cv=`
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
  }`;function lv(){let e=new No(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let a=2*n.getX(o)-1,s=n.getY(o),c=.051+.009*Math.abs(a)-.002*Math.cos(8*Math.PI*a);t.setXYZ(o,a*(.011+.011*s),.004*a*a-.003*s*(1-s),s*c)}return e.computeVertexNormals(),e}function fv(){let e=[],t=[],n=[];for(let a of[-1,1])for(let s=0;s<=20;s++){let c=s/20,l=Math.sqrt(1-(2*c-1)**2)*(1.22-.71*c);for(let h=0;h<=10;h++){let u=h/5-1,A=-.032+.105*c,i=u*l*.68+.21-.24*c,f=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*c*c)+.0048*l*(1-u*u);e.push(a*f*Math.cos(i),f*Math.sin(i),A),t.push(c,h/10);let d=t.length/2-1;s&&h&&n.push(d-12,d-1,d,d-12,d,d-11)}}let o=new et;return o.setAttribute("position",new ze(e,3)),o.setAttribute("uv",new ze(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function Yu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:a=()=>!0,still:s=!1,seed:c=Math.random()*1e9|0}){let l=c>>>0,h=()=>{l=l+1831565813>>>0;let se=l;return se=Math.imul(se^se>>>15,se|1),se^=se+Math.imul(se^se>>>7,se|61),((se^se>>>14)>>>0)/4294967296},u=(se,le)=>se+(le-se)*h(),A="#f4b410",i="#ffe39b",f=new Ut,d=new Ut,m=new Ut,p=new Ut;f.add(d);let g=new Me(new Ha(1,28,20),nr(A,1,i));g.scale.set(.034,.034,.062),d.add(g),d.position.set(0,.05,0),m.position.set(0,.028,-.048),d.add(m);let B=new Me(new Ha(1,24,18),nr(A,2));B.scale.set(.028,.027,.03),m.add(B);let b=new Me(new Yl(.0095,.02,16),nr("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),m.add(b);let v=[];for(let se of[-1,1]){let le=new Me(new Ha(.0063,18,14),nr("#0b0908",5));le.position.set(se*.0205,.004,-.0148),m.add(le),v.push(le)}let w=new Me(fv(),nr(A,7));d.add(w);let E=iv(),r=nr(A,3),y=new pt;r.uniforms.uPose={value:y},r.vertexShader=cv;let x=[-1,1].map(se=>{let le=new Me(E,r);return le.position.set(se*.016,.011,-.015),le.scale.x=se,d.add(le),le});p.position.set(0,.008,.05),d.add(p),p.add(new Me(lv(),nr("#111",4)));let C=nr("#a98478"),I=new Qo(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),M=nr("#2a2220"),Q=[-1,1].map(se=>{let le=new Me(new Qo(.0024,.0028,.032,6),C);le.position.set(se*.012,.016,.002),f.add(le);for(let[Ee,Qe]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let De=new Me(I,C);De.scale.set(1,1,Qe),De.position.set(0,-.0145,0),De.rotation.set(0,Ee+se*.08,0,"YXZ");let Re=new Me(new Yl(.0011,.004,5).rotateX(-Math.PI/2-.35),M);Re.position.set(0,-2e-4,-1),Re.scale.set(1,1,1/Qe),De.add(Re),le.add(De)}return le});f.scale.setScalar(sa),f.visible=!1,e.add(f);function k(se,le,Ee=0){let Qe=le*se,De=Rt(-.28,.92,Ee)*se;y.set(se,Qe,(-.13-.46*Ee-.17*le)*se,De);for(let Re of x)Re.visible=se>.002;w.scale.x=1-.32*Rt(.04,.61,se),w.visible=se<.65}let z=null,S=[],R=0;function _(se){z={...se,p:se.c.clone()}}function T(se,le){S=se.map(Ee=>Ee.clone().setY(Ee.y+F)),R=le}let F=(.0022-.0015)*sa+3e-4;function L(se){let le=z.bins.reduce((Qe,De)=>Math.abs(De.a-se)<Math.abs(Qe.a-se)?De:Qe,z.bins[0]),Ee=Math.max(...z.bins.filter(Qe=>Math.abs(Qe.a-le.a)<=.07).map(Qe=>Qe.y));return z.c.clone().addScaledVector(z.along,le.a).addScaledVector(z.front,le.f).setY(Ee+F)}let D=()=>{let se=z.bins.map(le=>le.a);return[Math.min(...se)+.15,Math.max(...se)-.15]},N=0,P="away",H={},G=u(18,35),W=!1,U=new j,q=new j,V=(se,le,Ee,Qe,De)=>De.set(0,0,0).addScaledVector(se,(1-Qe)*(1-Qe)).addScaledVector(le,2*Qe*(1-Qe)).addScaledVector(Ee,Qe*Qe),O=()=>Math.atan2(-z.front.x,-z.front.z);function X(se,le,Ee,Qe,De){let Re=le.clone().lerp(se,.45);Re.y=Math.max(le.y,se.y)+1,P="in",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:De,from:se.clone(),ctrl:Re,spot:le,yaw:Ee,where:Qe,crouch:Qe==="roof"?.22:0},f.visible=!0}function ee(){if(!z)return!1;let[se,le]=D(),Ee=L(u(se,le)),Qe=z.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),De=Ee.clone().addScaledVector(Qe,u(14,20));return De.y+=u(3,6),X(De,Ee,O()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function ne(se,le,Ee){P="perch",H={t0:N,dur:Ee==="roof"?u(120,240):u(9,16),spot:se.clone(),yaw:le,where:Ee,hop:null,nextAct:N+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function te(){let se=S[Math.floor(h()*S.length)].clone();X(H.spot,se,R+(h()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function oe(){let se=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),le=H.spot.clone().addScaledVector(se,u(24,32));le.y+=u(5,9);let Ee=H.spot.clone().lerp(le,.35);Ee.y=H.spot.y+.6,P="out",H={t0:N,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:Ee,to:le,crouch:.22}}function Z(se){let le=se/H.crouch;d.rotation.z=0;let Qe=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;f.rotation.y=H.fromYaw+Math.atan2(Math.sin(Qe),Math.cos(Qe))*Rt(0,1,le),f.position.copy(H.from);for(let De of Q)De.visible=!0;f.position.y-=.02*Math.sin(le*Math.PI),d.rotation.set(.42-.35*le,0,0),m.rotation.set(-.38*(1-le),H.look*(1-le),H.tilt*(1-le)),p.rotation.set(-.05+.1*le,0,0),k(.55*le,.65*le)}function $(se,le,Ee,Qe){let De=(se+.12)%.62,Re=se*Math.PI*2*5/.62+.82,re=Rt(0,.12,De)*(1-Rt(.414,.55,De)),we=H.crouch?1-Rt(0,.065,se):0,Ae=Qe?Rt(.825,.91,le):0,ke=Qe?Rt(.94,1,le):0,K=(se-.825*H.dur)*30,ue=Fn(Fn(Math.sin(Re),.65,we),.56+.43*Math.sin(K),Ae),Ie=Fn(Math.cos(Re),.43*Math.cos(K),Ae)*(1-we),Fe=Fn(Fn(re,.55,we),1,Ae)*(1-ke),Te=P==="visit"?Rt(.18,.235,le)*(1-Rt(.28,.335,le)):0;k(Fn(Fe,.94,Te),Fn(ue,.21,Te),Ie*(1-Te));let ot=.05*Math.sin(2*Math.PI*De/.62-.78);if(f.position.y+=ot*(1-Ae)*Rt(0,.1,se),Ee.lengthSq()>1e-10&&(f.rotation.y=Math.atan2(-Ee.x,-Ee.z)),Ae){let Ne=H.yaw-f.rotation.y;f.rotation.y+=Math.atan2(Math.sin(Ne),Math.cos(Ne))*Rt(.845,.984,le)}let Xe=Fn(.05-.13*(1-re),.86-.44*ke,Ae);d.rotation.set(Xe,0,0),p.rotation.set(Fn(.05,.33-.38*ke,Ae),0,0),p.scale.x=1+.43*Ae*(1-ke);for(let Ne of Q)Ne.visible=Qe&&le>.902;m.rotation.set((-.65+.27*ke)*Ae,0,0)}let de=7,me=0,ie=new j,ye=new j,he=new j;function Ce(){let se=Vu(t,n,o,h()<.5?1:-1,u(.93,1.13));return se?(P="visit",H={...se,t0:N,dur:se.length/u(4.7,5.7),dodge:0},f.visible=!0,!0):!1}function Be(se,le){let Ee=Math.min(1,se/H.dur),Qe=H.curve,De=Ee+.034*Math.sin(4*Math.PI*Ee);Qe.getPointAt(De,f.position),Qe.getPointAt(Math.max(0,De-.018),ie),Qe.getPointAt(Math.min(1,De+.018),ye),q.subVectors(ye,ie).normalize(),ie.subVectors(f.position,ie).normalize(),ye.sub(f.position).normalize();let Re=Tt.clamp(2.3*(ie.z*ye.x-ie.x*ye.z),-.8,.8),re=Math.hypot(t.position.x-f.position.x,t.position.z-f.position.z),we=(1-Rt(.9,2.3,re))*Math.max(0,t.position.y+1.7-f.position.y);H.dodge+=(Math.min(2.6,we)-H.dodge)*(1-Math.exp(-le*9)),f.position.y+=H.dodge,$(se,Ee,q,!1);let Ae=Re*Rt(0,.08,Ee)*(1-Rt(.88,1,Ee));d.rotation.z=Ae,d.rotation.x+=Math.asin(Tt.clamp(q.y,-.65,.65))*.81,p.rotation.y=.27*Ae,p.scale.x=1+.42*Math.abs(Ae);let ke=(1-Rt(3,6,re))*Rt(0,.7,se);he.subVectors(t.position,f.position).normalize(),m.rotation.y=.76*ke*(q.z*he.x-q.x*he.z),m.rotation.z=-Ae*.71,m.rotation.x=-.22*q.y+ke*.33*he.y,f.scale.setScalar(sa*Rt(0,.075,Ee)*(1-Rt(.9,1,Ee))),Ee>=1&&(f.visible=!1,f.scale.setScalar(sa),P="away",G=N+u(8,17),de=N+u(50,90))}function Se(se){if(s||(N+=se),s&&!W){f.visible=!1;return}if(P==="away"){if(!s&&z&&N>=de&&N>=me&&a()&&(me=N+3,Ce())){Be(0,0);return}!s&&N>=G&&!ee()&&(G=N+10);return}let le=N-H.t0,Ee=(le+.13*Math.sin(.83*le))%4.7,Qe=P==="perch"?Rt(2.33,2.4,Ee)*(1-Rt(2.4,2.51,Ee)):0;B.material.uniforms.uBlink.value=Qe;for(let De of v)De.scale.y=1-.85*Qe;if(P==="visit"){Be(le,se);return}if(P==="in"){if(le<H.crouch){Z(le);return}let De=Math.min(1,(le-H.crouch)/H.dur),Re=1-Math.pow(1-De,1.6);V(H.from,H.ctrl,H.spot,Re,U),V(H.from,H.ctrl,H.spot,Math.min(1,Re+.02),q),q.sub(U),f.position.copy(U),$(le-H.crouch,De,q,!0),De>=1&&ne(H.spot,H.yaw,H.where);return}if(P==="perch"){if(p.scale.x=1,Q.forEach(Ae=>{Ae.visible=!0}),N>=H.nextAct){let Ae=h();if(Ae<.45)H.lookTo=u(-1,1);else if(Ae<.62)H.tiltTo=u(-.45,.45);else if(Ae<.85&&!H.hop)if(H.where==="bench"){let ke=H.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(h()<.5?-1:1),[K,ue]=D();ke>K&&ke<ue&&(H.hop={t0:N,from:H.spot.clone(),to:L(ke),turn:h()<.3?Math.PI*(h()<.5?1:-1)*.5:0})}else H.hop={t0:N,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(h()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=N+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,se*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,se*10),H.tailK=Math.max(0,H.tailK-se*5);let De=0,Re=0;if(H.hop){let Ae=(N-H.hop.t0)/.24;Ae>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(f.position.lerpVectors(H.hop.from,H.hop.to,Ae),De=.05*Math.sin(Ae*Math.PI),Re=.35*Math.sin(Ae*Math.PI),f.rotation.y=H.yaw+H.hop.turn*Ae)}if(H.hop||(f.position.copy(H.spot),f.rotation.y=H.yaw),f.position.y+=De,d.position.y=.05+.003*Math.sin(N*2.2),k(Re,.3*Re),d.rotation.set(.42+.03*Math.sin(N*2.2),0,0),m.rotation.set(-.38+.05*Math.sin(N*1.3),H.look,H.tilt),p.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let Ae=le%8.4,ke=(ot,Xe)=>1-Rt(0,Xe,Math.abs(Ae-ot)),K=ke(1.28,.19)+.81*ke(1.69,.16),ue=Rt(1.9,2.24,Ae)*(1-Rt(3.23,3.61,Ae)),Ie=ke(5.28,.45),Fe=ue*(1-Rt(3,14,t.position.distanceTo(H.spot)));he.subVectors(t.position,f.position).normalize();let Te=Math.atan2(-he.x,-he.z)-H.yaw;d.rotation.x-=.91*K,d.position.y-=.01*K,m.rotation.x-=.36*K,m.rotation.y=Fn(m.rotation.y,Tt.clamp(Math.atan2(Math.sin(Te),Math.cos(Te)),-1,1),Fe),m.rotation.z+=.32*ue,p.rotation.x-=.31*K,d.rotation.z=.095*Ie*Math.sin(Ae*41),Ie&&k(Ie*(.27+.095*Math.sin(Ae*38)),.44)}let re=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),we=H.where==="roof"&&le>14&&N>de&&a()&&w0(t,n);!s&&!H.hop&&(le>H.dur||re||we)&&(H.where==="bench"&&S.length?te():oe());return}if(P==="out"){if(le<H.crouch){Z(le);return}let De=Math.min(1,(le-H.crouch)/H.dur),Re=Math.pow(De,1.3);V(H.from,H.ctrl,H.to,Re,U),V(H.from,H.ctrl,H.to,Math.min(1,Re+.02),q),q.sub(U),f.position.copy(U),$(le-H.crouch,De,q,!1),f.scale.setScalar(sa*Math.min(1,(1-De)*6)),De>=1&&(P="away",f.visible=!1,f.scale.setScalar(sa),G=N+u(45,110),me=N+5)}}function ae(se="perch",le=0){if(W=!0,f.visible=!0,f.scale.setScalar(sa),se==="visit")return Ce()?(H.t0=N-le*H.dur,Se(0),!0):(f.visible=!1,P="away",!1);z&&(se==="in"?(ee(),H.t0=N-le*H.dur):se==="roof"&&S.length?(ne(S[Math.floor(S.length/2)],R,"roof"),H.dur=1e9):se==="toroof"?(ne(L(0),O()-.5,"bench"),te(),H.t0=N-le*(H.dur+H.crouch)):(ne(L(0),O()-.5,"bench"),H.dur=1e9),Se(0))}function pe(se){N+=se,Se(0)}return{update:Se,show:ae,step:pe,setPerch:_,setRoof:T,root:f,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return S}}}var ju=`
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
`;function yc(e,t){let[n,o]=t.transition,a=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*a*a*(3-2*a))}function Av(e,t,n){let o=n.originalGround,a=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),c=Math.min(o.N-2,Math.floor(a)),l=Math.min(o.N-2,Math.floor(s)),h=a-c,u=s-l,A=o.h[l*o.N+c],i=o.h[l*o.N+c+1],f=o.h[(l+1)*o.N+c],d=o.h[(l+1)*o.N+c+1];return(A+(i-A)*h)*(1-u)+(f+(d-f)*h)*u}function Ju(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,c]of Object.entries(n.offsets)){let l=e.getObjectByName(s);if(!l)throw Error("Missing grounded landmark: "+s);let h=new t.Vector3(0,c,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();h.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(h),s==="WEB_HM_tree_og"&&l.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let i=u.geometry.attributes[A];if(i){for(let f=0;f<i.count;f++)i.setY(f,i.getY(f)+c);i.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let a=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let c=s.material.name==="WEB_island_mat",l=s.matrixWorld.clone().invert(),h=s.geometry.attributes.position;for(let u=0;u<h.count;u++){if(a.fromBufferAttribute(h,u).applyMatrix4(s.matrixWorld),c)a.y=yc(a.y,n);else{let A=Av(a.x,a.z,n);a.y+=yc(A,n)-A}a.applyMatrix4(l),h.setXYZ(u,a.x,a.y,a.z)}h.needsUpdate=!0,c&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Xu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function a(l,h,u,A,i,f){t.beginPath(),t.moveTo(l,h),t.lineTo(u,A),t.lineWidth=i,t.strokeStyle=f,t.stroke()}function s(l,h,u,A,i){let f=Math.hypot(u-l,A-h),d=(o()-.5)*i*.79;t.save(),t.translate(l,h),t.rotate(Math.atan2(A-h,u-l));let m=g=>d*4*g*(1-g),p=47+o()*24;for(let g of[-1,1]){let B=g<0?1.21:.85,b=i*(.84+.26*o()),v=r=>b*Math.pow(Math.sin(Math.PI*r),.69)*(1.19-.46*r);t.beginPath(),t.moveTo(0,0);for(let r=1;r<=20;r++){let y=r/20;t.lineTo(y*f,m(y)+g*v(y)*(r%2?.91+o()*.075:1))}t.quadraticCurveTo(f*.5,d*2,-1,0);let w=t.createLinearGradient(0,0,f,0),E=(r,y,x)=>"rgb("+p*B*r+","+p*B*y+","+p*B*x+")";w.addColorStop(0,E(1.34,1.96,1.05)),w.addColorStop(.56,E(1.9,2.36,1.09)),w.addColorStop(1,E(2.55,2.78,1.23)),t.fillStyle=w,t.fill(),t.save(),t.clip();for(let r=0;r<17;r++){let y=o()*.8,x=g*i*o()*.8;a(y*f,m(y)+x,(y+.25)*f,m(y+.25)+x+g*i*.4,.8+o()*5,r%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let r=1;r<5;r++){let y=r*.15;t.beginPath(),t.moveTo(y*f,m(y)),t.quadraticCurveTo((y+.073)*f,m(y)+g*v(y)*.65,(y+.26)*f,m(y+.26)+g*v(y+.26)),t.lineWidth=.93,t.strokeStyle=g>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(f*.5,d*2,f*.88,m(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let h=(o()-.5)*29,u=l%3===0?2:3,A=i=>96+h*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)a(A(i),i,A(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let f of[-1,1]){let d=163-65*i/(u-1)-o()*16;s(A(d),d,96+f*(70+o()*14-10*i),d-18-o()*30-10*i,15+o()*8)}s(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let c=new Ui(e);return c.anisotropy=2,c.flipY=!1,c.colorSpace=Eo,c.userData.bled=!0,c}var $u=`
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
`,Zu=`
vec3 clumpHash(vec3 q){ q=fract(q*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yxx)*q.zyx); }
float crownClump(vec3 p,vec3 sun){
  vec3 q=p*vec3(.72,.92,.72), base=floor(q-.5); float near=9.; vec3 to=vec3(0.);
  for(int i=0;i<8;i++){ vec3 cell=base+vec3(float(i&1),float((i>>1)&1),float((i>>2)&1)), d=q-(cell+.5+.55*(clumpHash(cell)-.5)); float far=dot(d,d); if(far<near){ near=far; to=d; } }
  return clamp(1.55*dot(to,normalize(sun+vec3(0.,.75,0.)))+.05,-1.,1.);
}
`;var{sin:as,cos:ss,PI:E0,abs:ed,max:Zs,sqrt:td}=Math,uv=2*E0,b0=(e,t=.04)=>.5*(e+td(e*e+t));function wc({lobes:e,deep:t,lean:n=0,off:o,big:a}){let s=a?[0,1,2,3].map(c=>{let l=e[0]+c*1.62+.5*as(e[1]+c*2),h=c?.16+.34*ed(as(e[2]+c*1.7)):.93,u=td(1-h*h);return[u*ss(l),h,u*as(l),(c?.84:.93)+.08*as(e[1]*3+c*2.3)]}):[];return(c,l)=>{let h=ss(l),u=as(l),A=a?.86:.92,i=Zs(0,h)**A,f=1+t[0]*.7*ss(2*c+e[0])+.5*t[1]*ss(3*c+e[1]+u)+(a?t[2]*.5*ss(5*c+e[2]+2*u):0),d=i*ss(c)*f+o[0]*.6*Zs(0,u)*(1-Zs(0,u)**3),m=Math.sign(u)*ed(u)**A,p=i*as(c)*f+o[1]*.6*Zs(0,u)*(1-Zs(0,u)**3);for(let[g,B,b,v]of s){let w=b0(d*g+m*B+p*b-v)*.8;d-=g*w,m-=B*w,p-=b*w}return[d,m*(1+n*d*.55),p]}}function Ec(e,t,n,o,a,s,c=1){let l=(A,i,f)=>a(...e(A,i),f);for(let A=0;A<n;A++)for(let i=0;i<t;i++)l((i+A%2*.5)/t*uv,-.34+(E0/2+.34)*(A/n)**c,A);l(0,E0/2,n);for(let A=0;A+1<n;A++)for(let i=0;i<t;i++){let f=(i+1)%t,d=o+A*t;A%2?s.push(d+i,d+t+i,d+t+f,d+i,d+t+f,d+f):s.push(d+i,d+t+i,d+f,d+f,d+t+i,d+t+f)}let h=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)s.push(h+A,u,h+(A+1)%t)}var is=`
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
`;var dv=(e,t,n)=>Math.max(t,Math.min(n,e)),bc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function od(e,t,n,o,[a,s,c],l,h,u){let A=Math.max(a,c),i=A>.23?26:A>.1?16:8,f=A>.23?9:A>.1?6:4,d=[];for(let g=0;g<6;g++){let B=Mt*(g+.7*bc(h,g))/5,b=g===5?.95:.08+.5*bc(h,g+11),v=Math.sqrt(1-b*b);d.push([ve(v*Math.cos(B),b,v*Math.sin(B)),g===5?.76+.1*bc(h,31):.74+.16*bc(h,g+23)+.36*(b-.08)])}let m=ve(0,0,0);return{start:e.grid(f,i,(g,B)=>{let b=-g*Mt,v=-.52+B*(Math.PI/2+.52);m.set(Math.cos(v)*Math.cos(b),Math.sin(v),Math.cos(v)*Math.sin(b)),m.multiplyScalar(1+.045*Math.sin(2*b+h)+.03*Math.sin(3*b+2.3*h));for(let[E,r]of d)m.addScaledVector(E,-.86*b0(m.dot(E)-r,.024));let w=ve(t+m.x*a,n+m.y*s,o+m.z*c);e.point(w,l,.58+.42*dv(u(w)/(.05+.24*A),0,1))}),cols:i,rows:f}}function nd(e,t){let n=e.attributes.normal,o=ve(0,0,0),a=ve(0,0,0),s=c=>{o.set(0,0,0);for(let l of c)o.add(a.fromBufferAttribute(n,l));o.normalize();for(let l of c)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:c,cols:l,rows:h}of t){for(let u=0;u<h;u++)s([c+u*(l+1),c+u*(l+1)+l]);s(Array.from({length:l+1},(u,A)=>c+h*(l+1)+A))}}var rd=Tn+`varying float vStone; uniform float bankTime;
`+is,ad=e=>`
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
  }`,sd=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function id(e,t,n,o,a){let s=Pa(),c=[],l=661,h=()=>(l=l*16807%2147483647)/2147483647,u=(g,B)=>t(e.x+g,e.z+B);function A(g,B,b){let v=u(g,B)-b*.18,w=[11377027,8685185,7240060,12431511,7895157,9668989],E=b*(.8+.6*h()),r=w[Math.floor(h()*6)];c.push(od(s,g,v,B,[b*1.15,b*.76,E],r,c.length,y=>y.y-u(y.x,y.z)))}for(let g of[-1,1]){for(let B=0;B<72;B++){let b=g*(.54+h()**.65*4.3),v=1.55+h()*2.2-.07*b*b,w=(.045+h()**3*.42)*Math.min(1,Math.abs(b)*.68),E=u(v,b)-n;B%3===0&&E<.05&&E>-.22&&A(v,b,w)}l=g<0?1887925979:1140348009}for(let g=0;g<48;g++){let B=-1.5+h()*3.6,b=(h()-.5)*1.6,v=.024+h()*.052;(B>-.45||b>.06)&&B>1.6&&u(B,b)-n<.05&&A(B,b,v)}let i=s.finish("East bank");nd(i.geometry,c),i.position.set(e.x,0,e.z);let f=i.material;o(f);let d=f.onBeforeCompile,m=f.customProgramCacheKey.bind(f),p=new Float32Array(i.geometry.attributes.position.count);return c.forEach(({start:g,cols:B,rows:b},v)=>p.fill(-1-v/256,g,g+(b+1)*(B+1))),i.geometry.setAttribute("laid",new Le(p,1)),f.onBeforeCompile=(g,B)=>{d.call(f,g,B),g.uniforms.bankTime=a,g.uniforms.uGardenBrush=uo(),g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${ad(n)}`),g.fragmentShader=rd+g.fragmentShader,g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
      ${sd}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),g.vertexShader=`attribute float laid; varying float vStone;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},f.customProgramCacheKey=()=>m()+"-stones",i}var hv=`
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
`,rn={f:-1.21,r:-.865,halfF:.568,halfR:.824};function cd(e,t,n,o){let a=Pa({lod:!0}),{sin:s,cos:c,hypot:l}=Math,h=(L,D)=>t(e.x+L,e.z+D),u=[-1.435,-.37],A=[-.94,-.3],i=(L,D)=>h(L,D)+.024+.004*s(25*L+10*D)+.005*s(16*D-9*L)+.003*c(39*D+L);function f(L,D){let N=rn.f+rn.halfF*(2*D-1)+.03*(2*L-1)+.014*s(L*13+D*4),P=rn.r+rn.halfR*(2*L-1)-.03*(2*D-1)+.012*s(17*D+L*3);return ve(N,i(N,P),P)}let d=[];a.grid(24,36,(L,D)=>{let N=f(L,D),P=N.x,H=N.z,G=(U,q,V)=>Math.max(0,Math.min(1,(V-l(P-U,H-q))/(.39*V))),W=.48*G(...u,.29)+.54*G(...A,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);a.point(N,16048049,(1-W)*(.91+.07*s(24*P+H*12)+.04*s(22*H-5*P))),d.push(L,D)});for(let L of[0,1])for(let D=0;D<49;D++){let N=f((D+.5)/49,L),P=(2*L-1)*(.043+.013*s(D*17));a.grid(2,1,(H,G)=>{let W=N.x+G*P,U=N.z+(H-.5)*.017+.01*s(D)*G;a.point(ve(W,i(W,U)-.012*G,U),D%3?14796439:12878945,1-.23*G)})}function m(L,D){let N=-.103+.62*L+.017*s(D*5.2+L*3),P=(D-.5)*4.14+.053*c(L*12),H=Math.max(0,Math.abs(P)-1.57),G=.008*s(25*L+D*4)+.004*c(53*L-D*9),W=.253+.117*N*N+G,U=.272+.148*N*N+G,q=s(Math.max(-1.57,Math.min(1.57,P)))*(W+.034*H),V=n.log.axisY+U*c(P)+N*Math.tan(n.log.pitch);return ve(q,V,N)}let p=[],g=a.grid(36,32,(L,D,N,P)=>{let H=Math.min(P,36-P),G=Math.min(N,32-N),W=H===2||G===2?16771253:H===4?14722638:G<2||H<2?3761253:5344144;a.point(m(L,D),W,.81+.18*c((D-.5)*4.14)+.096*s(L*25+4*D)+.048*c(L*76))});for(let L=0;L<=36;L++)for(let D=0;D<=32;D++)p[g+L*33+D]=[D/32-3,L/36];for(let L of[0,1])for(let D=0;D<30;D++){let N=m((D+.5)/30,L);a.grid(2,1,(P,H)=>{a.point(N.clone().add(ve(.008*H*c(D),-H*(.041+.01*s(D*5)),.012*(P-.5)+.008*s(D)*H)),D%3?15125917:8432293,.88-.2*H)})}let[B,b]=u,v=i(B,b),w=(h(B+.18,b)-h(B-.18,b))/.36,E=(h(B,b+.18)-h(B,b-.18))/.36;function r(L,D,N){let P=D*c(L),H=D*1.065*s(L);return ve(B+P,v+N+P*w+H*E,b+H)}a.grid(16,40,(L,D,N,P)=>{let H=Mt*L,G=.233*D*(1+.029*s(3*H)+.016*c(5*H)),W=.016+D*D*(.023+.019*s(2*H+.6)+.017*s(H*3));a.point(r(H,G,W),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*s(11*H)+.13*D)),p[a.mark().vertex-1]=[.233*D-9,1.2*L]});let y=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],x=0;a.grid(y.length-1,36,(L,D,N,P)=>{let[H,G]=y[P],W=-Mt*L;!N&&P&&(x+=l(H-y[P-1][0],G-y[P-1][1]));let U=a.point(r(W,H*(1+.027*s(3*W)),G+.003*c(2*W)),P===1||P===2?9913399:15251816,.89+.085*s(W*19)+.08*c(W*5)+.1*D);P>2&&(p[U]=[x-8.7,1.2*L])});for(let L of[-1,1])a.grid(7,2,(D,N)=>{let P=2.53+L*N*.42;a.point(r(P,.115+.021*(D-.5)+.062*N,.061-.017*N+.009*s(5*N)),11227201,.9+.17*s(N*4))});let[C,I]=A,M=i(C,I)-.003,Q=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];a.grid(Q.length-1,24,(L,D,N,P)=>{let[H,G]=Q[P],W=-Mt*L;a.point(ve(C+H*c(W),M+G,I+H*s(W)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*c(W)+.06*s(W):.72+.3*c(W))}),a.grid(12,7,(L,D)=>{let N=D*3.6-.24,P=L*Mt,H=.037+.009*c(P);a.point(ve(C+.009*s(P),M+.057+H*c(N),I+.054+H*s(N)),16771013,.86+.16*c(P))}),mv(a,n),pv(a,n.kit,i,p);let k=-1.405,z=-.89;gv(a,k,i(k,z)-.003,z);let S=a.finish("Tea on the fishing bank");S.position.set(e.x,0,e.z),S.castShadow=!0;let R=new Float32Array(S.geometry.attributes.position.count*2).fill(-1);R.set(d),p.forEach((L,D)=>R.set(L,2*D)),S.geometry.setAttribute("blanket",new Le(R,2));let _=S.material;o(_);let T=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);return _.onBeforeCompile=(L,D)=>{T.call(_,L,D),L.uniforms.uTimber=en(),L.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),L.fragmentShader=`varying vec2 vBlanket;
`+tn+hv+L.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},_.customProgramCacheKey=()=>F()+"-blanket",S}function mv(e,{net:t,log:n}){let{sin:o,cos:a}=Math,s=ve(a(t.up),o(t.up),0),c=ve(0,o(n.pitch),a(n.pitch));c.addScaledVector(s,-c.dot(s)).normalize();let l=s.clone().cross(c),h=ve(t.butt.f,t.butt.y,t.butt.r),u=f=>h.clone().addScaledVector(s,f);e.tube(h,u(t.handle+.045),.017,.012,9791547),e.tube(h,u(.23),.021,.02,6636586);for(let f of[.01,.215,.87,.925,.952])e.tube(u(f),u(f+.012),.022,.022,14265703);let A=t.hoop*.5,i=u(t.handle+A);e.grid(48,8,(f,d,m,p)=>{let g=Mt*d,B=Mt*f,b=A+.014*a(B),v=i.clone().addScaledVector(s,b*a(g)).addScaledVector(c,b*o(g)).addScaledVector(l,.014*o(B));e.point(v,p%4===0?15057795:10843200,.87+.21*o(B)+.08*a(3*B))});for(let f of[-1,1])for(let d=0;d<14;d++){let m=(d-6.5)/7,p=Math.sqrt(1-m*m);e.grid(16,1,(g,B)=>{let b=(2*B-1)*p,v=m+(g-.5)*.014,w=.218*(1-b*b-m*m),E=i.clone().addScaledVector(s,A*.7071*(b+v)).addScaledVector(c,A*.7071*(b-v)*f);E.y-=w,e.point(E,f===1?12098153:8874570,.94-.9*w)})}}function pv(e,t,n,o){let{sin:a,cos:s}=Math,c=t.yaw+.27,l=t.f+.012,h=t.r-.095,u=n(l,h),A=(g,B,b)=>{let v=g*s(c)-b*a(c),w=g*a(c)+b*s(c);return ve(l+v,u+B+v*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),h+w)},i=0;function f(g,B,b,v,w,E,r,y=0){let x=[],C=[v,w,E],I=C.indexOf(Math.max(v,w,E)),M=r!==d&&++i;for(let Q of[-.5,.5])for(let k of[-.5,.5])for(let z of[-.5,.5])x.push(A(g+Q*v*s(y)-k*w*a(y),B+k*w*s(y)+Q*v*a(y),b+z*E));for(let[Q,k,z,S,R]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[Q,k,z,S].map(_=>{let T=e.point(x[_],r,R),F=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((L,D)=>L*C[D]);return M&&(o[T]=[F[I]-20-i*.37%5,F[0]+F[1]+F[2]-F[I]+i*.119]),T}))}let d=13542229,m=9852985,p=14064221;f(0,.078,0,.302,.16,.51,7357482),f(0,.164,0,.296,.013,.494,5321250);for(let g of[-1,1]){for(let B=0;B<3;B++)f(.15*g,.038+B*.07,0,.022,.068,.52,[9918519,11627583,11100219][B]);f(.15*g,.217,0,.025,.012,.524,p),f(0,.114,.255*g,.3,.212,.023,m),f(0,.217,.255*g,.3,.014,.025,p),f(.191,.362,g*.249,.041,.298,.028,p,-.23),f(-.163,.105,g*.218,.008,.193,.027,5850170);for(let B of[.038,.165])e.tube(A(-.166,B,g*.218),A(-.172,B,g*.218),.006,.006,d,6);f(.145,.22,.175*g,.038,.025,.056,d)}f(.202,.362,0,.024,.3,.518,m,-.23),f(.221,.508,0,.052,.02,.52,p,-.23),f(-.17,.169,0,.018,.061,.052,d),f(-.182,.173,0,.012,.023,.031,7755321),f(-.012,.2,.018,.276,.058,.013,p);for(let[g,B,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[v,w,E,r]of[[.171,.012,.059,p],[.183,.068,.048,b],[.251,.01,.059,p],[.261,.002,.013,5714463]])e.tube(A(g,v,B),A(g,v+w,B),E,E,r,12);for(let g=0;g<3;g++){let B=g*.075-.075;e.tube(A(B,.199,.056),A(B,.199,.216),.006,.006,p,5),e.tube(A(B,.199,.081),A(B,.199,.135),.009,.031,16178867),e.tube(A(B,.199,.135),A(B,.199,.173),.031,.008,g===1?14719551:12273200)}}function gv(e,t,n,o){let{sin:a,cos:s}=Math,c=15785138,l=3693920,h=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,c],[.139,.107,c],[.125,.172,c],[.096,.197,c],[.102,.201,l],[.101,.21,l],[.09,.216,c],[.062,.23,c],[0,.235,c]];e.grid(u.length-1,28,(A,i,f,d)=>{let[m,p,g]=u[d],B=-A*Mt;e.point(ve(t+m*s(B),n+p,o+m*a(B)),g,.91+.16*s(B)+.07*a(2*B))}),e.tube(ve(t,n+.228,o),ve(t,n+.256,o),.015,.019,h),e.blob(t,n+.261,o,.035,.015,.035,h),e.grid(12,12,(A,i)=>{let f=A*Mt,d=.052-.032*i+.006*i**12;e.point(ve(t-.091-.144*i+.69*d*a(f),n+.073+.13*i-.021*a(Mt*i)+.73*d*a(f),o+d*s(f)),i>.95?l:c,.92+.14*a(f))}),e.tube(ve(t-.235,n+.203,o),ve(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,i)=>{let f=Math.PI*i,d=Mt*A,m=i>.33&&i<.67,p=m?.017:.006;e.point(ve(t+s(d)*p,n+.15+(.209+p*a(d))*a(f),o+(.132+p*a(d))*s(f)),m?h:l,.91+.22*a(d))})}var go={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},hn={creel:{f:-.05,r:-(go.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},B0=(e,t,n)=>Math.max(t,Math.min(n,e));function ld(e,t,n,o,a,s,c=.09){let l=Math.cos(o),h=Math.sin(o),u=[];for(let[p,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let B=p*s/2,b=g*a/2;u.push({lf:B,lr:b,g:e(t+B*l-b*h,n+B*h+b*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*s),i=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*a),f=B0(Math.atan(A),-c,c),d=B0(Math.atan(i),-c,c),m=-1/0;for(let p of u)m=Math.max(m,p.g-(p.lf*Math.tan(f)+p.lr*Math.tan(d)));return{f:t,r:n,y:m,yaw:o,tiltF:f,tiltR:d}}function fd(e,t=.02){let n=go.log,o={},a=(i,f)=>{let d=-1/0;for(let m=0;m<=8;m++){let p=i+(f-i)*m/8;d=Math.max(d,e(0,p))}return d},s=a(-n.len/2,0),c=a(0,n.len/2),l=s+n.axisUp-n.sink,h=c+n.axisUp-n.sink,u=Math.atan2(h-l,n.len/2),A=(l+h)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=ld(e,hn.creel.f,hn.creel.r,hn.creel.yaw,go.creel.w,go.creel.d),o.kit=ld(e,hn.kit.f,hn.kit.r,hn.kit.yaw,go.kit.w,go.kit.d);{let i=go.net,f=-(n.len/2-i.hoop/2+.13),d=n.r+i.handleR,m=i.rests,p=Math.hypot(m,d),g=m,B=e(-g,f),b=A-B;for(let r=0;r<6;r++)g=Math.sqrt(Math.max(.01,p*p-b*b)),B=e(-g,f),b=A-B;let v=Math.atan2(b,g),w=Math.asin(B0(d/p,-1,1)),E=v+w;o.net={butt:{f:-g,r:f,y:B},up:E,toward:1,hoop:i.hoop,handle:i.handle,reach:m,contact:{f:-g+m*Math.cos(E),y:B+m*Math.sin(E)}}}{let i=go.rod,f=.62,d={f:.35,r:f},m={f:1.4,r:f+.28},p=e(d.f,d.r),g=e(m.f,m.r),B={f:d.f-.05,r:d.r-.01,y:p+i.butt},b={f:m.f,r:m.r,y:g+i.rest},v=Math.hypot(b.f-B.f,b.r-B.r),w=b.y-B.y,E=Math.atan2(w,v),r=Math.atan2(b.r-B.r,b.f-B.f),y=Math.hypot(v,w)/i.len,x=I=>{let M=I*i.len,Q=Math.max(0,I-y),k=.06*Q*Q/(1-y)**2;return{f:B.f+Math.cos(E)*Math.cos(r)*M,r:B.r+Math.cos(E)*Math.sin(r)*M,y:B.y+Math.sin(E)*M-k}};o.rod={butt:B,pitch:E,az:r,atRest:y,len:i.len,at:x,tip:x(1)},o.rests=[d,m].map((I,M)=>{let Q=Math.hypot(I.f-B.f,I.r-B.r)/Math.cos(E)/i.len,k=x(Q),z=M?g:p;return{f:k.f,r:k.r,g:z,u:Q,h:k.y-z-(M?.0105:.0155)}});let C=o.rod.tip;o.float={f:C.f,r:C.r,y:C.y-i.hang},o.line={pts:[C,{f:C.f,r:C.r,y:o.float.y+.14}]}}return o}var{sin:Ct,cos:ho,PI:To,min:ti,max:ca,abs:oi}=Math,an=To*2,Hn=(e,t,n)=>new j(e,t,n),ei=(e,t,n)=>e+(t-e)*n,ia=(e,t,n)=>{let o=ti(1,ca(0,(n-e)/(t-e)));return o*o*(3-2*o)},Ad=0,ud=1,Bc=3,I0=4,vv=5,dd=6,C0=7,kr=go.log.len/2,xv=go.log.r,yv=e=>-kr+.03+.014*Ct(2*e+.6)+.008*Ct(5*e+2),wv=e=>kr-.026+.01*Ct(4*e)+.006*Ct(9*e+1);function hd(e,t){let n=ca(0,ho(t)),o=ca(0,-ho(t)),a=ca(0,e),s=ia(2.35,2.05,oi(t))*ia(-.2,-.12,e)*ia(.62,.56,e),c=1-.75*s,l=ca(ia(-.012,.012,yv(t)-e),ia(-.012,.012,e-wv(t)));return xv+.01*a+.08*a*a+.014*n*ia(-.45,-.1,e)+.024*o*o-.01*l-.009*s*ia(.35,.9,oi(t))+c*(.005*Ct(3*t+1.3+e*2.1)+.003*Ct(5*t-e*3.4)+(1-l)*.005*Ct(t*23+2.2*Ct(e*7+t*2))*(.4+.6*Ct(e*11+t*5)**2))}var S0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Qr=e=>{let t=e/S0.rim;return ei(.176,.214,t)+.064*Ct(To*ti(1,t**.8))**.9-.006};function Ev(e){let t=Ki(),n=e.log.pitch,o=Hn(0,Ct(n),ho(n)),a=Hn(0,ho(n),-Ct(n)),s=Hn(0,e.log.axisY,0),c=(v,w,E)=>{let r=s.clone().addScaledVector(o,v).addScaledVector(a,E*ho(w));return r.x+=E*Ct(w),[r.x,r.y,r.z]},l=e.creel,h=Hn(ho(l.yaw),Math.tan(l.tiltF),Ct(l.yaw)).normalize(),u=Hn(-Ct(l.yaw),Math.tan(l.tiltR),ho(l.yaw)).normalize(),A=u.clone().cross(h).normalize(),i=h.clone().cross(A).normalize(),f=i.clone().cross(A),d=(v,w,E)=>{let r=Hn(l.f,l.y,l.r).addScaledVector(i,w*ho(v)).addScaledVector(A,E).addScaledVector(f,w*Ct(v));return[r.x,r.y,r.z]},m=Math.atan2(-f.x*.85-f.z*-.3,-i.x*.85-i.z*-.3),p=v=>{let w=(M,Q,k)=>{let z=t.count;return t.net(M,Q,k),z};t.id=0,w(v?40:8,v?68:16,(M,Q)=>{let k=ei(-kr,kr,Q),z=M*an-To;t.put(c(k,z,hd(k,z)),k,z,Ad)});for(let M of[-1,1])t.id=M<0?0:1,t.net(v?3:1,v?48:16,(Q,k)=>{let z=Q*an*-M-To,S=hd(M*kr,z)*k;t.put(c(M*(kr+.0012*(1-k)*Ct(z*3)),z,S),S*Ct(z),S*ho(z),ud)});{let M=[-.34,2.36,.19],Q=Hn(...c(-.42,2.36,.6)).sub(Hn(...c(...M))).normalize(),k=c(...M),z=v?16:6;t.id=2,t.turned(k,[Q.x,Q.y,Q.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Ad,z,S=>1+.05*Ct(3*S+1)),t.id=3,t.turned(k,[Q.x,Q.y,Q.z],[[.15,.036],[.1515,.018],[.151,2e-4]],ud+.5,z)}let{rim:y,stakes:x,rows:C}=S0;t.id=0,t.net(v?6:3,v?28:12,(M,Q)=>{let k=ei(.004,y,Q);t.put(d(-M*an,Qr(k)-.0085,k),M,Q,v?vv:Bc+.5)});let I=M=>y+.01+S0.lid*(1-(M/.222)**2);if(!v)t.net(3,12,(M,Q)=>{let k=.226*(1-Q);t.put(d(-M*an,k,I(k)),M,Q,Bc+.5)});else{let M=(y-.016)/C,Q=2,k=2,z=(_,T,F,L,D,N)=>{t.id=_,t.net(Q,L,(P,H)=>{let G=P*an,W=ho(To*(x*P+_)),U=(H-.5)*To,[q,V,O,X]=F,ee=N*W;t.put(d(-G,q(V)+(O?ee+.0052*ho(U):D*Ct(U)*.5),V+(O?Ct(U)*D*.56:0)+(O?0:ee+.005*ho(U))),P*q(V)*an,H,Bc+.49*(.5+.5*W))})};for(let _=0;_<C;_++)z(_,0,[Qr,.01+M*(_+.5),1,0],x*k,M,.0042);for(let _=0;_<x;_++){let T=-_/x*an;t.id=_,t.cord(Array.from({length:6},(F,L)=>{let D=.004+(y-.004)*L/5;return d(T,Qr(D),D)}),.004,I0,4)}for(let[_,T,F,L]of[[Qr(y)-.001,y+.001,.0068,15],[.224,y+.014,.0056,14]])for(let D=0;D<3;D++)t.id=40+D,t.cord(Array.from({length:73},(N,P)=>{let H=P/72*an,G=H*L+D*an/3;return d(-H,_+F*.72*ho(G),T+F*.72*Ct(G))}),F*.78,I0,3);for(let _=0;_<12;_++){let T=.216-_*.0172;t.id=60+_,t.net(2,x*k,(F,L)=>{let D=F*an,N=ho(To*(x*F+_)),P=(L-.5)*To,H=ca(.002,T+Ct(P)*.0098);t.put(d(-D,H,I(T)+.0034*N*ti(1,T/.06)+.0046*ho(P)+(T-H)*.3),F*T*an,L,Bc+.49*(.5+.5*N))})}for(let _=0;_<2;_++)t.id=80+_,t.cord(Array.from({length:33},(T,F)=>{let L=F/32,D=.01+.056*Ct(To*L)**.62,N=(L-.5)*.17,P=L*26+_*To,H=m+To/2,G=.0052*ho(P),W=I(oi(N))-.008+D+.0052*Ct(P);return d(H+Math.atan2(G,N),Math.hypot(N,G),W)}),.0052,I0,5);let S=(_,T,F,L)=>{t.id=L;let D=_.length-1,N=0,P=_.map(H=>Hn(...H));t.net(D,5,(H,G,W,U)=>{let q=P[ti(D,U+1)].clone().sub(P[ca(0,U-1)]).normalize(),V=Hn(l.f,l.y+.2,l.r),O=P[U].clone().sub(V);O.addScaledVector(q,-O.dot(q)).normalize();let X=q.clone().cross(O);!W&&U&&(N+=P[U].distanceTo(P[U-1]));let[ee,ne]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][W],te=P[U].clone().addScaledVector(X,ee*T).addScaledVector(O,ne);t.put([te.x,te.y,te.z],N,ee,F)})},R=[];for(let _=0;_<=26;_++){let T=ei(-.222,.222,_/26);R.push(d(T<0?m+To:m,oi(T),I(oi(T))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let T=y-_;R.push(d(m,Qr(ti(T,y))+(_<.005?.015:.0118)+(_>.11?.003:0),T))}S(R,.0135,dd,0);{let _=y-.063,T=Qr(_)+.015,F=.0205/T,L=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(L.map(([D,N])=>d(m+D,T,_+N)),.0021,C0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([D,N])=>d(m+D,T+.0022,_+N)),.0014,C0,5)}S(Array.from({length:41},(_,T)=>{let F=T/40,L=m+ei(-1.62,1.5,F),D=y-.017-.225*Ct(To*F)**.75-.018*F;return d(L,Qr(D)+.011+.006*Ct(To*F),D)}),.0125,dd,1);for(let[_,T]of[[m-1.62,y-.017],[m+1.5,y-.035]])t.id=1,t.cord(Array.from({length:17},(F,L)=>{let D=L/16*an;return d(_+ho(D)*.0165/.22,Qr(T)+.0125,T+Ct(D)*.0165)}),.0023,C0,6)}};p(!0);let g=t.index.length;p(!1);let B=t.mesh("","",null,"","").geometry,b=B.index.array;return{geometry:B,near:new Le(b.slice(0,g),1),far:new Le(b.slice(g),1)}}function md(e,t,n){let{geometry:o,near:a,far:s}=Ev(t),c=new ht({side:at,fog:!0});o.setIndex(a),c.name="log-and-creel",n(c);let l=c.onBeforeCompile,h=c.customProgramCacheKey.bind(c);c.onBeforeCompile=(A,i)=>{l.call(c,A,i),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+bv+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},c.customProgramCacheKey=()=>h()+"|log-and-creel";let u=new Me(o,c);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:a,far:s,on:"near"},u}var bv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(kr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(kr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var Bv=e=>.8*Math.min(1,5/Math.max(e,.1)),Qt={x:42.45,z:-12.6},Nn={x0:Qt.x-4.5,x1:Qt.x+9.5,z0:Qt.z-12,z1:Qt.z+12},pd=go.log.len/2,mn={f:.42,r:.32,w:.28},M0={f:2.6,r:.15,w:.45},ni=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Iv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Qt.x.toFixed(3)}, ${Qt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-pd).toFixed(3)}), vec2(0.0, ${pd.toFixed(3)})) - ${(go.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ni(hn.creel)}), dKit = length(q - ${ni(hn.kit)});
  float dPath = stationSeg(q, vec2(${mn.f}, 0.0), vec2(${M0.f}, ${M0.r})) - ${M0.w};
  vec2 rug = abs(q - ${ni(rn)}) - vec2(${rn.halfF}, ${rn.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${mn.f}, ${-mn.r}), vec2(${mn.f}, ${mn.r})) - ${mn.w},
              min(dRug,min(dCreel - ${(go.creel.w/2+.02).toFixed(3)}, dKit - ${(go.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,R0=(e,t,n,o,a,s)=>{let c=a-n,l=s-o,h=Math.max(0,Math.min(1,((e-n)*c+(t-o)*l)/(c*c+l*l)));return Math.hypot(e-n-c*h,t-o-l*h)};function Cv(e,t){let n=R0(e,t,mn.f,-mn.r,mn.f,mn.r)-mn.w,o=R0(e,t,-.21,.55,2.3,-.09)-.18,a=R0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,a)+.08)/.5)))}var Sv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",gd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",vd="// STATION_ROOT_SCALE";function xd({scene:e,light:t,water:n=.02,time:o={value:0}}){let a=(w,E,r)=>new j(Qt.x+w,E,Qt.z+r),s=[],l=Math.ceil((Nn.x1-Nn.x0)/.5),h=Math.ceil((Nn.z1-Nn.z0)/.5),u=Array.from({length:l*h},()=>[]),A=(w,E)=>[Math.floor((w-Nn.x0)/.5),Math.floor((E-Nn.z0)/.5)];function i(w){let E=w.geometry.attributes.position,r=w.geometry.index;if(!E)return;w.updateWorldMatrix(!0,!1);let y=[new j,new j,new j],x=r?r.count:E.count;for(let C=0;C<x;C+=3){for(let F=0;F<3;F++)y[F].fromBufferAttribute(E,r?r.getX(C+F):C+F).applyMatrix4(w.matrixWorld);let I=Math.min(y[0].x,y[1].x,y[2].x),M=Math.max(y[0].x,y[1].x,y[2].x),Q=Math.min(y[0].z,y[1].z,y[2].z),k=Math.max(y[0].z,y[1].z,y[2].z);if(M<Nn.x0||I>Nn.x1||k<Nn.z0||Q>Nn.z1)continue;let z=s.length;s.push(y.map(F=>[F.x,F.y,F.z]));let[S,R]=A(I,Q),[_,T]=A(M,k);for(let F=Math.max(0,S);F<=Math.min(l-1,_);F++)for(let L=Math.max(0,R);L<=Math.min(h-1,T);L++)u[L*l+F].push(z)}}function f(w,E,r=!1){let[y,x]=A(w,E);if(y<0||x<0||y>=l||x>=h)return r?n:null;let C=-1/0,I=1/0,M=n;for(let Q of u[x*l+y]){let[k,z,S]=s[Q],R=(z[2]-S[2])*(k[0]-S[0])+(S[0]-z[0])*(k[2]-S[2]);if(Math.abs(R)>1e-12){let _=((z[2]-S[2])*(w-S[0])+(S[0]-z[0])*(E-S[2]))/R,T=((S[2]-k[2])*(w-S[0])+(k[0]-S[0])*(E-S[2]))/R,F=1-_-T;_>=-1e-6&&T>=-1e-6&&F>=-1e-6&&(C=Math.max(C,_*k[1]+T*z[1]+F*S[1]))}if(r)for(let _ of s[Q]){let T=(_[0]-w)**2+(_[2]-E)**2;T<I&&(I=T,M=_[1])}}return C>-1/0?C:r?M:null}let d=(w,E)=>f(w,E,!0),m=(w,E=16777215)=>{let r=new ht({map:w,color:E,side:at,fog:!0});return t(r),r},p=(w,E)=>{let r=[],y=[],x=[],C=[],I=new j,M=new br;for(let S of E)S.updateMatrixWorld(!0),S.traverse(R=>{if(!R.isMesh)return;let{position:_,normal:T,color:F}=R.geometry.attributes,L=r.length/3,D=R.material.color;M.getNormalMatrix(R.matrixWorld);for(let N=0;N<_.count;N++)r.push(...I.fromBufferAttribute(_,N).applyMatrix4(R.matrixWorld)),y.push(...I.fromBufferAttribute(T,N).applyMatrix3(M).normalize()),x.push(D.r*(F?F.getX(N):1),D.g*(F?F.getY(N):1),D.b*(F?F.getZ(N):1));for(let N of R.geometry.index.array)C.push(L+N);R.geometry.dispose()});let Q=new et;Q.setIndex(C),Q.setAttribute("position",new ze(r,3)),Q.setAttribute("normal",new ze(y,3)),Q.setAttribute("color",new ze(x,3));let k=m(null);k.vertexColors=!0;let z=new Me(Q,k);return z.name=w,z},g=new Ut;g.name="fishing_station";async function B(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let w=fd((L,D)=>d(Qt.x+L,Qt.z+D),n);g.add(v.seat=md(Qt,w,t));let E=d1({material:L=>new ht({...L,fog:!0}),light:t});E.draw((L,D)=>{let N=w.rod.at(L);return D.set(Qt.x+N.f,N.y,Qt.z+N.r)});let r=new Ut,y=new ht({color:7230779}),x=w.rod.az,C=new j(-Math.sin(x),0,Math.cos(x));for(let L of w.rests){let D=a(L.f,L.g+L.h,L.r),N=new Me(new Qo(.011,.014,L.h+.1,6),y);N.position.copy(D).add(new j(0,-(L.h+.1)/2,0)),r.add(N);for(let P of[-1,1]){let H=new j(0,1,0).addScaledVector(C,P*.75).normalize(),G=new Me(new Qo(.006,.009,.07,5),y);G.position.copy(D).addScaledVector(H,.035),G.quaternion.setFromUnitVectors(new j(0,1,0),H),r.add(G)}}let I=new UA(new et().setFromPoints(w.line.pts.map(L=>a(L.f,L.y,L.r))),new WA({color:15920868,transparent:!0,opacity:.8,fog:!0})),M=a(w.line.pts[0].f,w.line.pts[0].y,w.line.pts[0].r),Q=new j;I.onBeforeRender=(L,D,N)=>{I.material.opacity=Bv(Q.setFromMatrixPosition(N.matrixWorld).distanceTo(M))};let k=new Me(u1(12),new ht({color:16777215})),z=w.line.pts[1];k.scale.setScalar(t0),k.position.copy(a(z.f,z.y-A1*t0,z.r));let S=E.group.children[0];E.group.remove(S);let R=p("rod_fittings",[E.group,k]),_=p("rod_rests",[r]);for(let L of[S,R,_])L.castShadow=!0;S.frustumCulled=!0,g.add(S,R,_,I),v.resting=[S,R,I];let T=[],F=[];for(let L of s){let D=L.map(N=>Cv(N[0]-Qt.x,N[2]-Qt.z));if(!(Math.max(...D)<.01&&!L.some(N=>Math.abs(N[0]-Qt.x)<2.2&&Math.abs(N[2]-Qt.z)<2.1)))for(let N=0;N<3;N++)T.push(L[N][0],L[N][1]+.012,L[N][2]),F.push(D[N])}if(T.length){let L=new et;L.setAttribute("position",new ze(T,3)),L.setAttribute("aWorn",new ze(F,1)),L.computeVertexNormals();let D=new ht({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(D);let N=D.onBeforeCompile,P=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(G,W)=>{N.call(D,G,W),G.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),G.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Qt.x},${Qt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ni(rn)}) - vec2(${rn.halfF},${rn.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ni(hn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},D.customProgramCacheKey=()=>P()+"|worn";let H=new Me(L,D);H.renderOrder=1,g.add(H)}return v.picnic=cd(Qt,d,w,t),g.add(id(Qt,d,n,t,o),v.picnic),e.add(g),v.picnic.updateWorldMatrix(!0,!1),v.layout=w,console.info(`station: seat ${w.seat.y.toFixed(2)} m (${(w.seat.y-d(Qt.x,Qt.z)).toFixed(2)} over the turf), log pitched ${(w.log.pitch*57.3).toFixed(1)} deg, net at ${(w.net.up*57.3).toFixed(0)} deg, rod ${(w.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),w}function b(w,E=()=>null){let r=0,y=(C,I)=>{if(!C||C.userData.station)return;C.userData.station=!0;let M=C.onBeforeCompile,Q=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(k,z)=>{M.call(C,k,z);for(let[S,R]of I){if(!k.vertexShader.includes(S)){console.warn("station: meadow anchor missing in",C.name||C.type,S);continue}k.vertexShader=k.vertexShader.replace(S,S+R)}k.vertexShader=Iv+k.vertexShader,I[0][0]===vd&&k.fragmentShader?.includes("vEntryRest")&&(k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Qt.x}, ${Qt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},C.customProgramCacheKey=()=>Q()+"|station",C.needsUpdate=!0,r++},x=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return w.traverse(C=>{if(!C.isMesh)return;let I=C.material?.name||"";if(/blade/i.test(I))for(let M of[C.material,E(C.material)])y(M,[[vd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Sv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(I)&&(y(C.material,[[gd,x]]),y(C.customDepthMaterial,[[gd,x]]))}),r}let v={sampleGround:i,build:B,clearMeadow:b,ground:d,turfAt:f,group:g,layout:null,resting:[],SEAT:Qt,footprint:{...Qt,rug:rn,creel:hn.creel}};return v}var yd=`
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
`;var{sin:wd,cos:Q0,tan:Mv,abs:Rv,min:Ic,max:Qv}=Math,Ht=(e,t,n)=>new j(e,t,n),cs=.3176,Cc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Ed=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),rr={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Tr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Zt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},ar={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},kv=90,Tv=Ir;function bd(e=Ht(1,1,1),t=!1,n=()=>Zt.foot){let{piece:o,bolt:a,mesh:s}=Ga(e,t,kv),c=Ht(1,0,0),l=Ht(0,Q0(cs),-wd(cs));Cc.forEach((i,f)=>o(1+f,Ht(-i.l+.004*f,i.y,i.z),Ht(i.l-.003*f,i.y,i.z),Ht(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(d,m,p,g)=>{let B=g>.3?f<2:g<-.3?f>0:!1,b=(m+i.t)/(2*i.t);return(B?1-.72*Ic(1,b*1.8):1)*(m>0?.72:1)}})),Ed.forEach((i,f)=>o(4+f,Ht(-i.l,i.y,i.z),Ht(i.l,i.y,i.z),l,i.w,i.t,{r:.014,rows:f?26:46,dark:(d,m,p,g)=>g<-.3&&f<2?.62:g>.3&&f>0?.8:1}));for(let i of[-1,1]){let f=Mv(cs),d=m=>Ht(i*rr.x,m,rr.z0-f*1.013*m);o(i>0?7:8,d(rr.y[0]),d(rr.y[1]),c,rr.w,rr.t,{rows:14,r:.013,dark:(m,p,g,B,b)=>((rr.y[0]+rr.y[1])/2+g*Q0(cs)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(i>0?9:10,Ht(i*Tr.x,Tr.y,Tr.z[0]),Ht(i*Tr.x,Tr.y,Tr.z[1]),c,Tr.w,Tr.t,{rows:8,dark:()=>.62}),Zt.z.forEach(([m,p],g)=>{let B=E=>Ht(i*Zt.x,E,m+p*(Zt.from-E)),b=()=>{let E=Zt.foot;for(let r=0;r<4;r++)E=Qv(Zt.foot-.6,Ic(Zt.foot,n(i*Zt.x,m+p*(Zt.from-E))-.05));return E},v=b(),w=B(Zt.top).distanceTo(B(v))/2;o(11+g*2+(i>0?0:1),B(Zt.top),B(v),c,Zt.w,Zt.t,{rows:8,r:.013,dark:(E,r,y)=>.66+.34*Ic(1,(y+w)/.1)})}),o(i>0?15:16,Ht(i*ar.x,ar.y,ar.z[0]),Ht(i*ar.x,ar.y,ar.z[1]),c,ar.w,ar.t,{rows:7,r:.01,caps:[0,0],dark:(m,p,g)=>.7+.3*Ic(1,(.2875-Rv(g)-.055)/.05)})}let h=0,u=Ht(0,wd(cs),Q0(cs));for(let i of[-1,1]){for(let[f,d]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of d)a(Ht(i*(.872+.006*Tv(h)),Cc[f].y+Cc[f].t-4e-4,Cc[f].z+m),Ht(0,1,0),h++);Ed.forEach((f,d)=>{for(let m of d<2?[-.055,.055]:[0])a(Ht(i*rr.x,f.y,f.z).addScaledVector(l,m).addScaledVector(u,f.t-4e-4),u,h++)});for(let f of[-.288])for(let[d,m]of Zt.z)a(Ht(i*(Zt.x+Zt.w-4e-4),f,d+m*(Zt.from-f)),Ht(i,0,0),h++);for(let f of[-.119,.426])a(Ht(i*(Zt.x+Zt.w-4e-4),ar.y,f),Ht(i,0,0),h++)}let A=s();return A.computeBoundingSphere(),A.boundingBox=new dt(Ht(-1.081,-.841,-.567),Ht(1.08,.839,.564)).applyMatrix4(new Ze().makeScale(1/e.x,1/e.y,1/e.z)),A}var Bd=Oa+`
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
`;function Id(e,t,n,o,a){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Bd+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Sc(e,t,n){let{x:o,z:a,plate:s,arm:c,hood:l,glass:h,cage:u,foot:A,end:i}=t;e.userData.lantern=t;let f=e.onBeforeCompile,d=e.customProgramCacheKey.bind(e),m="-lantern-v647-"+JSON.stringify(t),p=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>d()+m,e.onBeforeCompile=(g,B)=>{f(g,B),g.uniforms.uGardenBrush=uo(),g.vertexShader=`varying vec4 vLantern;
`+g.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${s} && gl_VertexID<${i}){
        float part=gl_VertexID<${c}?1.:gl_VertexID<${l}?2.:gl_VertexID<${h}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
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

        float halfWidth=abs(dot(axis,p.xz))*${p};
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
      #include <opaque_fragment>`)}}var Dv=[2.377,1.745,-8.098],_v=e=>e.toFixed(3),ls=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Dv.map(_v).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:la,sin:fs,cos:Cd,pow:Sd,max:ri}=Math;function Md(e){let t=0;for(let n=0;n<e.count;n++){if(la(e.getY(n))>.002)continue;let o=e.getX(n),a=e.getZ(n),s=vt.x[o<0?0:1],c=vt.z[a<0?0:1];la(o-s)>.17||la(a-c)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,c+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Rd(e,t,n){let c=[],l=[],h=[];function u(m,p,g,B,b){let v=m*e*.5,w=p*n*.5,E=la(v),r=la(w),y=.082,x=ri(0,E-e*.5+y),C=ri(0,r-n*.5+y),I=1-y/ri(y,Math.sqrt(x*x+C*C)),M=Math.exp(-10*(v-.034)*(v-.034)),Q=Sd(ri(0,p),6),k=(N,P)=>ri(0,1-la(v-N)/P),z=Q*(.023*k(-.49,.094)+.012*k(-.254,.042)+.027*k(.49,.061)+.009*k(.394,.092)),S=.0029*fs(17*v+7*w)+.002*fs(4*v-22*w+.7),R=Sd(la(m),6),_=t*.5-B+S-.007*M-.003*Q-z*b,T=.0023*Cd(32*v+3*w)+.003*fs(12*v+7*w),F=v-m*(g+x*I)-m*R*(.006+.008*Cd(14*w)+.002*fs(19*w+_*74)),L=w-p*(g+C*I)-Q*(.006+.01*M+T+z*b*.69);c.push(F,_,L);let D=(.94+.027*fs(16*v+3*p)+.034*fs(3*v-8*w)+M*.106)*(1-.27*z/.024)*(1+.092*b);return l.push(.52*D,.437*D,.32*D),c.length/3-1}for(let m=0;m<=16;m++)for(let p=0;p<=36;p++){let g=u(2*p/36-1,2*m/16-1,.034,0,0);!p||!m||(p===1&&m===1||p===36&&m===16?h.push(g-37-1,g-1,g,g-37-1,g,g-37):h.push(g-37-1,g-1,g-37,g-37,g-1,g))}let A=[];for(let m=0;m<36;m++)A.push(m);for(let m=0;m<16;m++)A.push(m*37+36);for(let m=36;m>0;m--)A.push(592+m);for(let m=16;m>0;m--)A.push(m*37);let i=A;for(let[m,p,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let B=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,m,p,g));for(let b=0;b<B.length;b++){let v=(b+1)%B.length;h.push(i[b],i[v],B[b],i[v],B[v],B[b])}i=B}let f=u(0,0,0,t,0);for(let m=0;m<i.length;m++)h.push(i[m],i[(m+1)%i.length],f);let d=new et;return d.setAttribute("position",new ze(c,3)),d.setAttribute("color",new ze(l,3)),d.setIndex(h),d.computeVertexNormals(),d}function Qd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=uo(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var kd=`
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
}`;var zv=`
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
}`,Lv=`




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
}`;function Mc(e,t,n,o,a,s=null,c=!1){let l=c&&e.userData?.lantern;e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(h.uniforms.uTimber=en(),h.vertexShader=`varying vec3 vPlank;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),h.fragmentShader=`uniform mat4 modelMatrix;
`+ls+tn+kd+Lv+zv+`varying vec3 vPlank;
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
        }`)),c&&(h.uniforms.uGardenBrush=uo()),s&&(h.uniforms.uSillFlowerDetail={value:s},h.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${c?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+c,l&&Sc(e,l,!1)}var Fv=`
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
`;function Td(e,t,n,o){let a=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=c=>{a(c),e.isMeshDepthMaterial||_1(c),Object.assign(c.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),c.vertexShader=Fv+c.vertexShader,c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var Hv=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Nv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Pv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),Gv=new Set(["tree"]),ro=new Set(Hv.filter(e=>!Nv.has(e)&&(!Gv.has(e)||Pv.has(e)))),Dd=[...ro].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var Aa=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,fa=16,pn={rect:{value:Array.from({length:fa},()=>new pt(0,0,-1,-1))},no:{value:new Float32Array(fa)},span:{value:Array.from({length:4},()=>new _e(0,0))},kind:{value:new Float32Array(fa)},n:0},ai=[];function _d(e,t=!1,n=-3.52,o=1.47){if(pn.n>=fa)return;let a=e.max.x-e.min.x,s=e.max.z-e.min.z,c={rect:null,wall:0,kind:t?1:0,no:pn.n++};s<a?(c.rect=[e.min.x,e.min.y,e.max.x,e.max.y],c.wall=e.min.z>n?0:1):(c.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],c.wall=e.min.x<o?2:3),ai.push(c),ai.sort((l,h)=>l.wall-h.wall||l.no-h.no),ai.forEach((l,h)=>{pn.rect.value[h].fromArray(l.rect),pn.kind.value[h]=l.kind,pn.no.value[h]=l.no}),pn.span.value.forEach((l,h)=>l.set(ai.filter(u=>u.wall<h).length,ai.filter(u=>u.wall<=h).length))}var zd=`uniform vec4 uHwOpen[${fa}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${fa}], uHwOpenKind[${fa}];
`,Ld=`{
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
}`,Fd=`{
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
}`,Hd=`{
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
}`,Nd=`{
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
}`,Ov=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,Wv=`{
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
}`;function Pd(e,t){let n=new _e(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=a=>{a.uniforms.uTimber=en(),a.uniforms.uDoorSize={value:n},a.vertexShader=`varying vec3 vDoorEye;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),a.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?ls:"")+tn+Aa+Ov+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Wv+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var Gd=ro.has("house");function Od(e,t,n,o,a,s,c=!1){let l=h=>new t.Color(...h.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=h=>{Object.assign(h.uniforms,{uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:l(c?[103,106,98]:Gd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(c?[43,47,43]:Gd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(c?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),h.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),h.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Aa+a+h.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${c?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${c?"":Nd}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+c}var Wd=`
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
`;var Uo=.05,sr=800,As=720,us=-12,si=-20,{smoothstep:Ud}=Tt;function ii(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function ci(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function qd(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(sr*As*2);function a(u,A,i,f,d){let m=(u-us)/Uo-.5,p=(A-si)/Uo-.5;for(let g=Math.max(0,Math.ceil(p-11));g<=Math.min(As-1,p+11);g++)for(let B=Math.max(0,Math.ceil(m-11));B<=Math.min(sr-1,m+11);B++){let b=(B-m)*Uo,v=(g-p)*Uo,w=b*i+v*f,E=v*i-b*f,r=1-w*w*20-E*E*64,y=1-w*w*3.45-E*E*5.4,x=2*(g*sr+B);r>0&&(o[x]+=d*r*r),y>0&&(o[x+1]+=d*y*y)}}for(let[u,A]of e.entries()){let i=0,f=A.slice(1).map(([p,g],B)=>{let[b,v]=A[B],w=p-b,E=g-v,r=Math.hypot(w,E);return i+=r,{x:b,z:v,u:w/r,v:E/r,start:i-r,end:i}}),d=[132,48,138][u],m=[4.3,3.1,1.35][u];for(let p=0;p<d;p++){let g=p%9===0,B=(n()+n()+n()-1.5)*.78+(g?(p%2?1:-1)*1.13:0),b=6.283*n(),v=.51+.21*n(),w=p%2?1:-1,E=0,r=i-n()**2*m;for(let y=n()*v;y<r;y+=v+.11*(n()-.5)){for(;y>f[E].end;)E++;let x=f[E],C=y-x.start,I=u===1?0:1-Ud(y,.15,2.2),M=ci(y,u)+.3*I,Q=B+.19*Math.sin(b+y*1.12)+.13*(n()-.5),k=ii(y,u)+M*Q+w*(.068+.042*n()),z=x.x+C*x.u-k*x.v,S=x.z+C*x.v+k*x.u;a(z,S,x.u,x.v,(g?.72:1)*(1-Ud(y,r-.85,r))),w=-w}}}let s=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(s[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),s[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-si)/Uo);u<As;u++){let A=si+(u+.5)*Uo;for(let i=Math.floor((9-us)/Uo);i<(12-us)/Uo;i++){let f=us+(i+.5)*Uo,d=Du(f,A);if(!d)continue;let m=2*(u*sr+i);s[m]=Math.max(s[m],Math.round(255*.73*d)),s[m+1]=Math.max(s[m+1],Math.round(255*.84*Math.sqrt(d)))}}o=null;let c=new Ro(s,sr,As,kn);c.minFilter=c.magFilter=Gt,c.needsUpdate=!0;let l=new pt(us,si,Uo*sr,Uo*As);function h(u,A,i=0){let f=(u-us)/Uo-.5,d=(A-si)/Uo-.5,m=Math.floor(f),p=Math.floor(d);if(m<0||p<0||m>=sr-1||p>=As-1)return 0;let g=(p*sr+m)*2+i,B=g+2*sr;return((s[g]*(1-f+m)+s[g+2]*(f-m))*(1-d+p)+(s[B]*(1-f+m)+s[B+2]*(f-m))*(d-p))/255}return{texture:c,frame:l,sample:h}}var Vd=ro.has("ground"),Kd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Yd=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],jd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Uv(e,{N:t,x0:n,z0:o,cw:a,ch:s}){let l=7.839999999999999;for(let h of[Kd,jd,Yd])for(let u=1;u<h.length;u++){let[A,i]=h[u-1],[f,d]=h[u],m=f-A,p=d-i,g=m*m+p*p,B=Math.max(0,Math.floor((Math.min(A,f)-2.8-n)/a)),b=Math.min(t-1,Math.ceil((Math.max(A,f)+2.8-n)/a)),v=Math.max(0,Math.floor((Math.min(i,d)-2.8-o)/s)),w=Math.min(t-1,Math.ceil((Math.max(i,d)+2.8-o)/s));for(let E=v;E<=w;E++){let r=o+E*s-i;for(let y=B;y<=b;y++){let x=n+y*a-A,C=Math.max(0,Math.min(1,(x*m+r*p)/g)),I=x-C*m,M=r-C*p,Q=I*I+M*M;if(Q>=l)continue;let k=(E*t+y)*4;e[k]=Math.max(e[k],Math.round(255*(1-ds(1.6,2.8,Math.sqrt(Q)))))}}}}var ds=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function qv(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function k0(e,t,n,o=0,a=0){let{N:s,x0:c,z0:l,cw:h,ch:u}=e;function A(m,p,g,B){let b=new Int32Array(s),v=new Float64Array(s),w=Math.floor(m*g+B);for(let E=0;E<s;E++){let r=(m+E*p)*g+B,y=Math.floor(r),x=r-y;b[E]=y-w,v[E]=x*x*(3-2*x)}return{first:w,index:b,weight:v,n:b[s-1]+2}}let i=A(c,h,t,o),f=A(l,u,n,a),d=new Float64Array(i.n*f.n);for(let m=0;m<f.n;m++)for(let p=0;p<i.n;p++)d[p+m*i.n]=qv(i.first+p,f.first+m);return(m,p)=>{let g=i.index[m]+f.index[p]*i.n,B=i.weight[m],b=f.weight[p],v=d[g]*(1-B)+d[g+1]*B,w=d[g+i.n]*(1-B)+d[g+i.n+1]*B;return v*(1-b)+w*b}}function Vv({N:e,cw:t,ch:n,h:o},a,s,c){let l=(t+n)*.25,h=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let i=0;i<e;i++,A++){let f=c[A]-s[A],d=Math.abs(f),m=f-Math.sign(f)*Math.min(l,d*.5);if(d<2*h&&i>0&&i<e-1&&u>0&&u<e-1){let p=(o[A+1]-o[A-1])/(2*t),g=(o[A+e]-o[A-e])/(2*n),B=Math.sqrt(p*p+g*g);if(B>.001){let b=Math.max(-d,Math.min(d,(a-o[A])/B));m+=(b-m)*(1-ds(h,2*h,d))}}c[A]=Math.max(-8,Math.min(8,m))}return c}function Jd(e,t=.02,n={}){let{N:o,x0:a,z0:s,cw:c,ch:l,h}=e,u=Math.hypot(c,l),A=E=>{let r=new Float32Array(o*o);for(let y=0;y<o*o;y++)r[y]=E(y)?1e9:0;for(let y=0;y<o;y++)for(let x=0;x<o;x++){let C=y*o+x;if(!r[C])continue;let I=r[C];x>0&&(I=Math.min(I,r[C-1]+c)),y>0&&(I=Math.min(I,r[C-o]+l),x>0&&(I=Math.min(I,r[C-o-1]+u)),x<o-1&&(I=Math.min(I,r[C-o+1]+u))),r[C]=I}for(let y=o-1;y>=0;y--)for(let x=o-1;x>=0;x--){let C=y*o+x;if(!r[C])continue;let I=r[C];x<o-1&&(I=Math.min(I,r[C+1]+c)),y<o-1&&(I=Math.min(I,r[C+o]+l),x<o-1&&(I=Math.min(I,r[C+o+1]+u)),x>0&&(I=Math.min(I,r[C+o-1]+u))),r[C]=I}return r},i=A(E=>h[E]>t),f=A(E=>!(h[E]>t)),d=Vv(e,t,i,f),m=new Uint8Array(o*o*4);Uv(m,e);let p=k0(e,.075,.15,1.3,2.1),g=k0(e,.17,.3,5,9),B=ro.has("band")?k0(e,.3,.3):null;for(let E=0;E<o;E++)for(let r=0;r<o;r++){let y=E*o+r,x=a+r*c,C=s+E*l,I=Math.max(r-1,0),M=Math.min(r+1,o-1),Q=Math.max(E-1,0),k=Math.min(E+1,o-1),z=(h[E*o+M]-h[E*o+I])/((M-I)*c),S=(h[k*o+r]-h[Q*o+r])/((k-Q)*l),R=Math.sqrt(z*z+1+S*S),_=(-z*.84+.242-S*.485)/R,T=Math.min(Math.max(1+.85*(_/.242-1),.75),1.3),F=.62*(p(r,E)-.5)+.38*(g(r,E)-.5);if(F=Math.tanh(4*F)*.5,T*=1+.3*F,B){let U=Math.hypot(15.3,5.4),q=((x-11.5)*15.3+(C- -7.7)*5.4)/(U*U),V=-5.4/U,O=15.3/U,X=(x-11.5)*V+(C- -7.7)*O+2.5*(B(r,E)-.5),ee=ds(-1,1.5,X)*(1-ds(4,14,X))*ds(-.1,.1,q)*(1-ds(.92,1.12,q));T*=1-.52*ee}let L=Math.min(1,Math.max(0,.5+(T-1)/.84));m[y*4+1]=Math.round(Math.min(i[y]/6,1)*255),m[y*4+2]=Math.round(L*255),m[y*4+3]=Math.round((.5+d[y]/16)*255)}let b=new Ro(m,o,o,Ho,po);b.magFilter=Gt,b.minFilter=Gt,b.generateMipmaps=!1,b.wrapS=b.wrapT=Kn,b.flipY=!1,b.needsUpdate=!0;let v=new pt(a-.5*c,s-.5*l,o*c,o*l),w=qd([Rc,Qc,kc]);return{tex:b,wear:w,uniforms:{uTurf:{value:null},uBedTile:Dn.bed,uTread:{value:w.texture},uTreadFrame:{value:w.frame},uTreeFoot:{value:new _e(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new pt},uStoneHalf:{value:new _e},uHomeFrame:{value:new pt},uHomeHalf:{value:new _e},uGround:{value:b},uGroundBox:{value:v}}}}function T0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],a=e[n],s=e[n+1],c=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(s[0]-a[0],s[1]-a[1])/.8));for(let h=0;h<l;h++){let u=h/l,A=u*u,i=A*u;t.push([0,1].map(f=>.5*(2*a[f]+(-o[f]+s[f])*u+(2*o[f]-5*a[f]+4*s[f]-c[f])*A+(-o[f]+3*a[f]-3*s[f]+c[f])*i)))}}return t.push(e[e.length-1]),t}var D0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),Rc=T0(Kd),Qc=T0(jd),kc=T0(Yd),rE=D0(Rc),aE=D0(Qc),sE=D0(kc),Dr=Dd,ir=Tn+`
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox;
uniform sampler2D uTurf;



float sodLay(vec2 p,float soft){
  vec2 i=floor(p),f=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55);
  float a=(h.x-.5)*2.6,ca=cos(a),sa=sin(a);
  f-=(h.yz-.5)*.26; f=vec2(ca*f.x-sa*f.y,sa*f.x+ca*f.y);
  float t=clamp((f.y+.44)/.88,0.,1.),bend=(h.y-.5)*.34*t*t;
  return (1.-smoothstep(-soft,soft,abs(f.x-bend)-.150*(1.-t)*(.75+.5*h.z)))*(.30+.70*t)*(.72+.28*h.x);
}
vec3 turfSod(vec3 c,vec2 p,float worn,float w){
  float d=distance(cameraPosition.xz,p),k=(1.-smoothstep(4.,10.,d))*(1.-smoothstep(.55,.90,worn));
  if(k<.01)return c;
  float v=max(sodLay(vec2(.92*p.x-.39*p.y,.39*p.x+.92*p.y)/.050,.05+w/.050),max(.80*sodLay(vec2(.62*p.x+.78*p.y,-.78*p.x+.62*p.y)/.036+7.3,.05+w/.036),.55*sodLay(vec2(-.35*p.x+.94*p.y,-.94*p.x-.35*p.y)/.068+3.1,.05+w/.068)));
  k*=1.-smoothstep(.008,.026,w);

  float bare=smoothstep(.06,.30,worn);
  return c*mix(vec3(1.),mix(mix(vec3(.60,.70,.72),vec3(.36,.56,.46),bare),mix(vec3(1.62,1.46,1.02),vec3(1.70,1.86,1.25),bare),v),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  c=turfSod(c,p,worn,pixel);
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(.0,.40,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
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

  float fringe=(1.-smoothstep(4.,9.,distance(cameraPosition.xz,xz)))*step(.12,rim)*step(rim,.80);
  if(fringe>.01) rim-=fringe*(.26*max(sodLay(vec2(.81*xz.x-.59*xz.y,.59*xz.x+.81*xz.y)/.062+5.7,.05+footprint/.062),.8*sodLay(vec2(.45*xz.x+.89*xz.y,-.89*xz.x+.45*xz.y)/.047+2.9,.05+footprint/.047))-.07);
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);

  float lip=calm*nearDirt*smoothstep(.45,.45+line,rim)*(1.-smoothstep(.47,.74,rim+.10*(crumbs.r-.5)));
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
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);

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
`;var qo={half:55,near:200,far:700},Xd={tan:.012,max:.5},Tc=e=>e.toFixed(4),li="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Zd=`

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
 float shK=4096./uShSize.x,texM=${Tc(2*qo.half)}/uShSize.x,rFar=${Tc(Xd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Tc(qo.far-qo.near)}*${Tc(Xd.tan)}/texM;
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
`,vo=Dr+Tn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Zd}vec3 sceneShadeTint(float lit){
#ifdef LOOK_SHADE

 return mix(vec3(1.),vec3(.90,.99,1.26),.65*(1.-clamp(lit,0.,1.)));
#else
 return vec3(1.);
#endif
}
float meadowShadow();

float shFaces=1.;

float shNear=0.;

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
 if(shNear<.5||uShLite<.5)return sceneSoft(c,slope);
 #endif
 return scenePcf(c,slope,1.);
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
`,Kv=`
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
`,Yv=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0028, .0075, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((1.5 + .9 * root) * rise, -.30, .34) * (.45 + .55 * lit);
  return mix(c, c * vec3(.40, .35, .37), near * max(seam * .86, check * .50));
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 6. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(1.7 * lip, -.16, .24) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,$d="vec3(.97815,0.,.20791)",fi=`
#ifdef SHADE_AT_POINTS
${Dr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Zd}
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
`;function Pn(e,t,n,o,{wind:a=!1,turf:s=!1,glass:c=!1,roof:l=!1,bark:h=!1,soft:u=!1,stiff:A=!1,skim:i=!1,trim:f=!1,leafy:d=!1,houseCentre:m=null,bank:p=null,ground:g=null}={}){let B=!!e.userData.glints,b=e.onBeforeCompile,v=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{b(w),(s||h||f)&&(w.uniforms.uGardenBrush=uo()),l&&(w.uniforms.uLimeTile=Dn.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(w.uniforms.uHouseCentre={value:m},w.uniforms.uTimber=en()),s&&g&&Object.assign(w.uniforms,g.uniforms),s&&g&&p&&Object.assign(w.uniforms,{uSea:p.level,uBankTime:p.time});let E=i&&p;E&&Object.assign(w.uniforms,{uSkimSea:p.level,uSkimTime:p.time});let r=s&&g&&!a;w.vertexShader=(r?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+li+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${r?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||i)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),h&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),w.fragmentShader=`varying vec3 vWoodRest;
`+Kv+Yv+w.fragmentShader);let y=s&&g?`uniform mat4 uShMatrix;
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
`:"",x=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",C=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${h?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||h||d||B?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&g?"apronShadow(vSceneGround)":i?"timberShadow()":h||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${s&&g?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&g&&p?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${$d})*sign(dot(sceneKey,${$d}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:d?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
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
    ${ro.has("house")?Fd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Hd}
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
   ${E?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,I=c?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?tn+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+$i+Aa+Yi+o1:"")+`
`+vo+(s&&g?ir:"")+(s&&g&&p?zu:"")+(E?Wd:"")+y+x+w.fragmentShader.replace(I,C+I)},e.customProgramCacheKey=()=>v()+"-scene-light-v713-"+(l?"hw-":"")+(A?"stiff-":"")+(i?"skim-":"")+(d?"leafy-":"")+(B?"glints-":"")+[a,s,c,l,h,u,f,!!g,!!(s&&g&&p)].join("-"),e.needsUpdate=!0}function eh(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var th=vo.slice(vo.indexOf("vec3 sceneTurfTint("),vo.indexOf("float sceneFacing("));var{abs:hs,min:ao,max:ua,sqrt:oh}=Math,Gn={x:2.229,z:1.014,w:1.4,d:.62},Dc=Gn;function Do(e,t,n,o){let a=ua(hs(e)-n,0),s=ua(hs(t)-o,0);return oh(a*a+s*s)}function jv(e,t){let{x:[n,o],z:[a,s]}=vt,c=Do(e-(n+o)*.5,t-(a+s)*.5,(o-n)*.5,(s-a)*.5),l=Do(e-Dc.x,t-Dc.z,Dc.w*.5+.045,Dc.d*.5+.048),h=Do(e-1.466,t+8.19,.94,.54),u=.048+Do(e-1.466,t+8.708,1.036,.298),A=ao(hs(e+1.921),hs(e-5.838)),i=.074+Do(A,t-.927,.524,.208);return ao(c,l,h,u,i)}function ms(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let a=o[0]*e+o[8]*n+o[12]-1.466,s=o[2]*e+o[10]*n+o[14]+8.38,c=ao(1,Do(a,s,1.04,.485)/.53);return ao(0,.026-(t+o[13]))*(1-c*c*(3-2*c))}function nh(e,t,n,o,a,s,c,l){if(t>=.6)return ms(e,t,n,o);let h=a(e,n);if(h>=.25)return 0;let u=h-t,A=ao(1,(.25-h)/.1),i=A*A*(3-2*A);if(s){let f=1-.54*i;for(let d=c;d<c+2;d++){let m=s.getX(d),p=s.getZ(d),g=s.getY(d);(m*l.x)**2+(p*l.z)**2>.11**2||s.setXYZ(d,m*f,g+ao(0,-.016/l.y-g)*i,p*f)}}return(u-ua(.012,ao(.023,u)))*i}function ps(e,t,n,o){let a=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(a=jv(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(a=ao(a,.96*ua(0,Tu(e,t)))),t<-10&&e<0&&e>-17){let s=e+7.86,c=t+19.78;a=ao(a,Do(.849*s+.529*c,.529*s-.849*c,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let s=e-26.71,c=t+2.185,l=hs(.788*s+.6157*c),h=hs(.6157*s-.788*c);a=ao(a,Do(l-.882,h-.338,.112,.111),.249+Do(l,h,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(a=ao(a,Do(e-8.956,t+8.255,.109,.105),Do(e-14.102,t+7.162,.109,.105))),o&&e>34){let s=e-o.x,c=t-o.z;a=ao(a,Do(s,c,.27,.75),Do(s-o.rug.f,c-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Do(s-o.creel.f,c-o.creel.r,.34,.34))}return a}function _0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function rh(e,t,n,o,a){let s=e.attributes.position,c=e.attributes._height??e.attributes._height4,l=o?.tex?.image,h=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,i=l?.height,f=t.x,d=t.z;return(m,p,g,B,b,v=0)=>{let w=ps(m,g,n,a),E=1/0;if(u&&p<.6){let k=(m-h.x)*A/h.z-1,z=(g-h.y)*i/h.w-1,S=Math.floor(k),R=Math.floor(z),_=k-S,T=z-R;if(S>=0&&S<A-1&&R>=0&&R<i-1){let F=4*(S+R*A)+3,L=F+4*A,D=u[F]+(u[F+4]-u[F])*_,N=u[L]+(u[L+4]-u[L])*_,P=8-(D+(N-D)*T)*(16/255);if(P<2.3){if(P<.044)return 0;let H=gc(m,g),G=_0(m,g),W=.075+.403*H-(.6-.36*H)*G,U=P-W;if(U<.133)return 0;w=ao(w,U*(.85+.15*ao(1,U/.75))),E=.22+.205*G+.54*P}else w=ao(w,P)}}if(w<.035)return 0;if(w>5.84||(w-.39)*v>.68)return 32767;let r=0,y=0;for(let k=B;k<B+b;k++){let z=s.getX(k)*f,S=s.getZ(k)*d;r=ua(r,z*z+S*S),y=ua(y,c.getX(k))}let x=oh(r),C=.367*y,I=w-.022,M=x+C,Q=I<M?I/M:(I-C)/ua(1e-4,x);return E<1/0&&(y>E&&(Q=ao(Q,E/y)),y*ao(1,Q)<.115)||Q<.081?0:ao(32767,Math.floor(Q*(32767/8)))}}var{smoothstep:da}=Tt,_c=[];for(let[e,t]of[Rc,Qc,kc].entries()){let n=0;for(let o=1;o<t.length;o++){let[a,s]=t[o-1],c=t[o][0]-a,l=t[o][1]-s,h=Math.hypot(c,l);_c.push({x:a,z:s,along:n,route:e,len:h,u:c/h,v:l/h}),n+=h}}function sh(e,t){let n=t===1?1:da(e,1.14,2.4),o=t===0?da(e,13,16):t===1?da(e,14,16):da(e,10,12);return n*(1-o)}function Jv(e,t){let n=2,o,a,s;for(let i of _c){let f=e-i.x,d=t-i.z;if(Math.abs(f)>2||Math.abs(d)>2)continue;let m=f*i.u+d*i.v,p=d*i.u-f*i.v,g=Math.max(0,Math.min(m,i.len)),B=(m-g)**2+p*p;B>=n||(n=B,o=i,a=g,s=p)}if(!o)return 0;let c=o.route,l=o.along+a,h=Math.abs((s<0?-1:1)*Math.sqrt(n)-ii(l,c))/ci(l,c),u=1-da(h,.22,1.13),A=da(h,.75,1.16)*(1-da(h,1.16,1.86));return sh(l,c)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function Xv(e,t,n,o){e.updateWorldMatrix(!0,!1);let a=e.geometry,s=a.attributes.position,c=a.index.array,l=e.matrixWorld,h=new j(0,1,0).transformDirection(l),u=new j().setFromMatrixScale(l);if(h.y<.999)throw Error("Expected upright island");let A=new Float32Array(s.count*3),i=new Uint8Array(s.count),f=new j,d=new Map;for(let m=0;m<s.count;m++){if(f.fromBufferAttribute(s,m).applyMatrix4(l),f.y<.09&&f.y>-.04){let p=Qu(n,f.x,f.y,f.z,o);p!==f.y&&(s.setY(m,s.getY(m)+(p-f.y)/u.y),f.y=p)}if(f.x>-12&&f.x<28&&f.z>-19&&f.z<16&&f.y>.14){let p=Jv(f.x,f.z)+ms(f.x,f.y,f.z,t);p!==0&&(s.setY(m,s.getY(m)+p/u.y),f.y+=p,i[m]=1)}n&&f.y<.17&&f.y>-.058&&(f.z>13&&f.z<18&&f.x>8&&f.x<14||f.z<-16&&f.z>-21&&f.x>-11&&f.x<-6)&&(i[m]=1),f.toArray(A,m*3)}s.needsUpdate=!0;for(let m=0;m<c.length;m+=3){if(!(i[c[m]]||i[c[m+1]]||i[c[m+2]]))continue;let p=3*c[m],g=3*c[m+1],B=3*c[m+2],b=A[p],v=A[p+2],w=A[g]-b,E=A[g+2]-v,r=A[B]-b,y=A[B+2]-v,x=w*y-E*r;if(Math.abs(x)<1e-7)continue;let C={i:p,j:g,l:B,x:b,z:v,u:w,v:E,a:r,b:y,det:x};for(let I=Math.floor(b+Math.min(0,w,r));I<=b+Math.max(0,w,r);I++)for(let M=Math.floor(v+Math.min(0,E,y));M<=v+Math.max(0,E,y);M++){let Q=128*I+M;d.has(Q)||d.set(Q,[]),d.get(Q).push(C)}}return(m,p)=>{for(let g of d.get(Math.floor(m)*128+Math.floor(p))||[]){let B=m-g.x,b=p-g.z,v=(B*g.b-b*g.a)/g.det,w=(b*g.u-B*g.v)/g.det;if(v>=-1e-5&&w>=-1e-5&&v+w<=1.00001){let E=A[g.i+1],r=A[g.j+1]-E,y=A[g.l+1]-E;return{y:E+v*r+w*y,sx:(r*g.b-y*g.v)/g.det,sz:(y*g.u-r*g.a)/g.det}}}}}function ah([e,t,n],o){let a=Math.atan2(n,e),s=1+.075*Math.cos(3*a+o)+.035*Math.cos(5*a+2.3*o);return[e*s,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*s]}function $v(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let a=0;a<16;a++)n=Math.max(n,e(a/16*2*Math.PI,o)+.007);return Math.min(t,n)}function ih(e,t,n,o){let a=Xv(e,t,n,o),s=1366,c=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],i=[],f=new lt,d=0;function m(x,C,I,M,Q,k,z,S=!1){let R=a(x,C);if(!R||Math.abs(R.sx)+Math.abs(R.sz)>.65)return;f.set(z);let _=Math.cos(Q),T=Math.sin(Q);for(let q=0,V=1+5*(I>.12?9:6);q<V;q++)c();let F=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(C*991),19349663)|1,L=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,D=I>.12,N=D?22:I>=.049?13:7,P=D?6:I>=.049?4:2,H=l.length/3,G=++d*.618034%1,W=wc({lobes:[L()*6.28,L()*6.28,L()*6.28],deep:[.05+.09*L(),.03+.05*L(),.04*L()],lean:(L()-.5)*.5,off:[(L()-.5)*.3,(L()-.5)*.3],big:D}),U=6.28*G;S&&(R.y+=$v((q,V)=>{let[O,X,ee]=ah(W(q,V),U),ne=_*I*O-T*M*ee,te=T*I*O+_*M*ee,oe=a(x+ne,C+te);return oe?oe.y-(R.y+R.sx*ne+R.sz*te+k*X):-1})),Ec(S?(q,V)=>ah(W(q,V),U):W,N,P,H,(q,V,O,X)=>{let ee=_*I*q-T*M*O,ne=T*I*q+_*M*O,te=R.y+R.sx*ee+R.sz*ne,oe=X===0?a(x+ee,C+ne):null;l.push(x+ee,oe?Math.min(oe.y,te)-.012-.05*I:te+k*V,C+ne),h.push(f.r,f.g,f.b),A.push(S?-I:I),i.push(G,S?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(X/P)**.62)):V)},u,S?.62:1)}let p=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of _c){let C=c()*x.len,I=x.along+C,M=x.route;if(sh(I,M)<.78||c()<.25)continue;let Q=c()<.5?-1:1,k=ii(I,M)+Q*ci(I,M)*(.62+c()*.51),z=x.x+x.u*C-x.v*k,S=x.z+x.v*C+x.u*k,R=Math.atan2(x.v,x.u),_=c()<.39?.122+c()*.1:.052+c()*.05;m(z,S,_*1.12,_*(.8+.26*c()),R+c()*2-1,.009+.055*_,p[Math.floor(c()*5)],!0)}let g=u.length,B=l.length/3,b=0;if(n){let I=function(M,Q,k,z,S,R){let _=Math.cos(k),T=Math.sin(k);for(let F=0;F<S;F++){let L=F?z*(.09+.49*c()**2):z,D=F?(c()-.5)*R:0,N=F?(c()-.5)*(.34+.65*L):0,P=M+_*D-T*N,H=Q+T*D+_*N,G=a(P,H);if(!G||G.y<o-.23*L||G.y>o+.04||C.some(([q,V,O])=>(P-q)**2+(H-V)**2<(.88*(L+O))**2))continue;C.push([P,H,L]);let W=.002+L*(.21+.24*c()),U=x[Math.floor(c()*x.length)];m(P,H,L,L*(.55+.33*c()),k+.9*(c()-.5),W,U)}};s=941;let x=[8552050,9073496,6643286,9535601,11244652,12692878],C=[];I(9.49,15.72,-.89,.108,18,1.37),I(10.1,15.43,-.76,.037,10,.79),I(11.73,14.64,.34,.065,13,1),I(12.45,15.28,.79,.15,17,1.32),I(12.01,15.11,.66,.048,8,.66),I(-9.76,-17.37,-.7,.106,12,.92),I(-8.09,-18.62,-.58,.096,13,1.17),s=409,b=u.length;for(let M of _c){if(M.route===1)continue;let Q=M.route===0?13.6:10.2,k=ci(M.along,M.route);if(!(M.along<Q))for(let z=0;z<2;z++){let S=c()*M.len,R=z%2?1:-1,_=c()<.34,T=_?.085+.1*c():.026+.045*c(),F=ii(M.along+S,M.route)+R*k*(.66+.42*c()),L=M.x+M.u*S-M.v*F,D=M.z+M.v*S+M.u*F,N=a(L,D);if(!(!N||N.y<o+.012||C.some(([P,H,G])=>(L-P)**2+(D-H)**2<(T+G)**2))){C.push([L,D,T]),m(L,D,T,T*(.55+.3*c()),c()*6,.01+.17*T,p[Math.floor(c()*5)]);for(let P=0;P<1+(_?1:0);P++){let H=6.28*c(),G=T*1.3+.22*c(),W=.01+.022*c();m(L+G*Math.cos(H),D+G*Math.sin(H),W,W*(.55+.4*c()),c()*5,.005+.3*W,p[Math.floor(c()*6)])}}}}}let v=new et;v.setAttribute("position",new ze(l,3)),v.setAttribute("color",new ze(h,3)),v.setAttribute("girth",new ze(A,1)),v.setAttribute("worn",new ze(i,2)),v.setIndex(u),v.computeVertexNormals();let w=new Me(v,new ht({vertexColors:!0,side:at}));w.name="path_shale",w.userData.shingleTriangles=(u.length-g)/3,w.userData.landingTriangles=b?(u.length-b)/3:0;let E=u.length>g;E&&(w.userData.early=!0,w.onBeforeRender=(x,C,I)=>{let{x:M,y:Q,z:k}=I.position,z=(M-11)**2+(k-15)**2+Q*Q<36**2||(M+9)**2+(k+18)**2+Q*Q<36**2;v.setDrawRange(0,z?u.length:g)});let r=E?`
    if(gl_VertexID>=${B}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",y=w.material;return y.customProgramCacheKey=()=>"worn-path-"+B,y.onBeforeCompile=x=>{x.uniforms.uGardenBrush=uo(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${r}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=Tn+`varying vec3 vWorn,vWornAt,vWornN;
`+is+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);


      if(vWorn.z<0.){
        vec3 n_=normalize(vWornN); float to=dot(n_.xz,vec2(.866,.500))/max(length(n_.xz),.05)*smoothstep(.02,.22,length(n_.xz)), away=smoothstep(.25,-.65,to), in_=vWorn.y+mix(.03,.12,away)*(wash.r-.5);
        float seam=(1.-smoothstep(.02,mix(.07,.17,away),in_))*mix(.42,.72,away), lip=smoothstep(.05,.14,in_)*(1.-smoothstep(.16,.44,in_)), id_=vWorn.x*61.;
        float broad=wsNoise(vec3(vWornAt.xz*13.,id_)), hollow=smoothstep(.40,.74,broad*.62+wash.b*.42), grown=smoothstep(.70,.78,wsNoise(vec3(vWornAt.xz*46.,id_+4.))*.62+broad*.42);
        rock=rock*mix(vec3(1.05,.98,.88),vec3(1.14,1.02,.80),fract(vWorn.x*5.7))*(.84+.34*broad);
        rock=mix(rock,vec3(.50,.375,.225)*(.74+.52*wash.g),.30+.45*hollow*smoothstep(.1,.5,in_));
        rock=mix(rock,vec3(.335,.350,.235)*(.8+.4*wash.g),.55*grown*smoothstep(.16,.40,in_)*step(.45,fract(vWorn.x*9.1)));
        rock*=1.+lip*mix(.06,-.10,away)-.20*(1.-away)*(1.-smoothstep(.04,.16,in_)); rock=mix(rock,rock*vec3(1.08,.98,.78),(1.-smoothstep(.2,.5,in_))*(1.-away));
        rock*=mix(vec3(1.04,.99,.86),vec3(1.24,1.21,1.12),smoothstep(.16,.42,in_)); { float v=dot(rock,vec3(.2126,.7152,.0722)); rock*=(min(v,.25)+.30*max(0.,v-.25))/max(v,.01); }
        rock=mix(rock,vec3(.215,.140,.074),seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},w}function ch(e,t,n,o,a){let s=[],c=[],l=[],h=[],u=[-1,1],A=2477,i=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function f(d,m){let p=gc(d,m),g=_0(d,m);if(p>.46||i()+.92*p>1.13*g-.28||ps(d,m,n,o)<.63)return;let B=e(d-.18,m)-e(d+.18,m),b=e(d,m-.18)-e(d,m+.18),v=Math.atan2(b,B),w=v+.8*(i()-.5),E=Math.cos(v),r=Math.sin(v),y=.62+.25*g+.36*i(),x=new lt(6260064),C=new lt(13752944).lerp(new lt(10009956),i());for(let I=0;I<4;I++){let M=w+(I-1.5)*.69+.46*(i()-.5),Q=Math.cos(M),k=Math.sin(M),z=(i()-.5)*.11,S=.039+.043*(I%2),R=d-E*S-r*z,_=m-r*S+E*z,T=e(R,_)-.017,F=y*(.094+.097*i()),L=y*(.154+.184*i()),D=y*(.009+.007*i()),N=(.95+.2*i())*F,P=Math.min(.57,Math.sqrt(2.2*N)),H=C.clone().multiplyScalar(.85+.32*i()),G=x.clone().lerp(H,.26),W=x.clone().lerp(H,.61),U=s.length/3,q=I%2?.6:-.6,V=(O,X,ee,ne,te)=>{let oe=ee+q*O*(1-te)*.28;s.push(R+Q*O-k*oe,T+X+q*ee,_+k*O+Q*oe);let Z=ee<0?.89:1.06;c.push(ne.r*Z,ne.g*Z,ne.b),l.push(R,T,_,te*P)};for(let O of u)V(0,0,O*D*.12,x,0);for(let O of u)V(.23*L,.41*F,O*D*.89,G,.33);for(let O of u)V(.56*L,.755*F,O*D*.53,W,.66);V(L,N,0,H,1);for(let O=U;O<U+4;O+=2)h.push(O,O+2,O+1,O+1,O+2,O+3);h.push(U+4,U+6,U+5)}}if(a){let{N:d,x0:m,z0:p,cw:g,ch:B,h:b}=a,v=.0225;for(let w=0;w<d-1;w++)for(let E=0;E<d-1;E++){let r=E+d*w,y=b[r],x=b[r+1],C=b[r+d],I=m+(E+.5)*g,M=p+(w+.5)*B;y<v!=x<v&&f(I+g*(v-y)/(x-y),M),y<v!=C<v&&f(I,M+B*(v-y)/(C-y))}}return z0(s,c,l,h,t,"path_grass")}function z0(e,t,n,o,a,s,c=null){let l=new et;l.setAttribute("position",new ze(e,3)),l.setAttribute("color",new ze(t,3)),l.setAttribute("baseAndT",new ze(n,4)),l.setIndex(o);let h=new Float32Array(e.length);for(let i=1;i<h.length;i+=3)h[i]=1;l.setAttribute("normal",new Le(h,3));let u=new ht({side:at,vertexColors:!0});u.customProgramCacheKey=()=>c?"verge-near":"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${c?`      transformed=mix(transformed,base,smoothstep(${c[0].toFixed(1)},${c[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Me(l,u);return A.name=s,A}var{min:Fc,max:Zv,abs:gs,sin:zc,cos:Lc,sqrt:lh,PI:fh}=Math,ex=.62;function Ah(e,t){return gs(e-Gn.x)<Gn.w/2+.2&&t>0||gs(e-1.466)<1.16&&t<-7?0:t>0&&Fc(gs(e+1.921),gs(e-5.838))<.62?.55:1}function uh(e,t,n,o=!1){let a=[],s=[],c=[],l=[],h=new Ze().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,i=new j,f=new j,d=[new lt(6063680),new lt(10011234)],m=[new lt(7310652),new lt(11979872)],p=[new lt(9075524),new lt(15519882)];function g(y,x,C,I,M,Q,k,z,[S,R],_){let T=a.length/3,F=-M,L=I,D=.86+.28*A(),N=(G,W)=>{let U=z*G*G,q=k*W*(G<.01?.45:1),V=S.clone().lerp(R,G**1.2);a.push(y+I*U+F*q,x+Q*G*(1-.13*G*z/Q),C+M*U+L*q);let O=D*(W<0?.9:1.05)*(.78+.22*Fc(1,G*2.4));s.push(V.r*O,V.g*O,V.b*O),c.push(y,x,C,G*_)},P=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[G,W]of P)N(G,-W),N(G,W);N(1,0);let H=T+P.length*2-2;for(let G=T;G<H;G+=2)l.push(G,G+2,G+1,G+1,G+2,G+3);l.push(H,H+2,H+1)}let{x:[B,b],z:[v,w]}=vt;for(let[y,x,C,I,M,Q,k]of[[B,w,1,0,0,1,b-B],[B,v,1,0,0,-1,b-B],[B,v,0,1,-1,0,w-v],[b,v,0,1,1,0,w-v]])for(let z=-.04;z<k+.04;z+=.06+.085*A()){let S=.5+.5*zc(z*2.1+y*3+x)*Lc(z*.83+x*2+1),R=.015+.1*A()*A(),_=y+C*z+M*R,T=x+I*z+Q*R,F=Ah(_,T),L=A()>.34+.8*S,D=A()<.13,N=A()<.1,P=A();if(!F)continue;i.set(_,0,T).applyMatrix4(h);let H=e(i.x,i.z)+ms(i.x,e(i.x,i.z),i.z,n)-.03,G=L?.1+.07*A():F*(.17+.28*S*(.45+.55*A())),W=o||L?3:D?4:5;for(let U=0;U<W;U++){let q=((U+.5)/W-.5)*fh*.92+(A()-.5)*.35,V=M*Lc(q)+C*zc(q),O=Q*Lc(q)+I*zc(q);f.set(V,0,O).transformDirection(h);let X=N&&U===1,ee=G*(X?1.45:.62+.55*A())*(D?.62:1),ne=X?.0045:D?.03+.014*A():.014+.013*A();g(i.x+(A()-.5)*.05*f.z,H,i.z-(A()-.5)*.05*f.x,f.x,f.z,ee,ne*(o?D?.8:1.25:1),ee*(X?.22:D?.95:.34+.5*A()),X?p:P+.3*A()>.58?m:d,Fc(.42,lh(Zv(.02,ee))*.62))}}for(let[y,x,C,I,M,Q,k]of[[B,w,1,0,0,1,b-B],[B,v,1,0,0,-1,b-B],[B,v,0,1,-1,0,w-v],[b,v,0,1,1,0,w-v]]){let z=Math.round(k*(o?30:34));for(let S=0;S<z;S++){let R=-.5+(k+1)*A(),_=.1+ex*A(),T=y+C*R+M*_,F=x+I*R+Q*_,L=2*fh*A(),D=A(),N=A(),P=A();if(!Ah(T,F)||Q>0&&gs(T-Gn.x)<Gn.w/2+.4+.5*_||Q<0&&gs(T-1.466)<1.3)continue;i.set(T,0,F).applyMatrix4(h);let H=e(i.x,i.z),G=H+ms(i.x,H,i.z,n)-.03,W=(.13+.17*N)*(.7+.55*_);f.set(Lc(L),0,zc(L)),g(i.x,G,i.z,f.x,f.z,W,(.015+.014*N)*(o?1.4:1),W*(.25+.45*P),D>.55?m:d,Fc(.42,lh(W)*.62))}}let E=z0(a,s,c,l,t,"wall_grass"),r=E.geometry.index;return E.userData.lod={near:r,far:new Le(new r.array.constructor(0),1),on:"near"},E}var dh=1,hh=e=>e.toArray?e.toArray():e,tx=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Hc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},mh=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],L0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function ox(e,t,n){return L0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function ph(e,t,n,o){let a=(l,h)=>Hc(tx(hh(e[h].p),hh(e[l].p))),s=a(t,n);if(o===0&&e[t].parent>=0&&L0(e,t)===n){let l=a(e[t].parent,t);s=Hc([s[0]+l[0],s[1]+l[1],s[2]+l[2]])}if(o===1&&e[n].kids.length){let l=a(n,L0(e,n));s=Hc([s[0]+l[0],s[1]+l[1],s[2]+l[2]])}let c=Hc(mh(s,Math.abs(s[1])<.95?[0,1,0]:[1,0,0]));return{t:s,u:c,w:mh(s,c)}}var gh=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Nc=`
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
}`;function vh({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:a,sun:s,shadow:c,shadowFrag:l,tree:h,time:u,paint:A,trunk:i,wind:f,sceneSun:d,sceneLive:m}){let{nodes:p,L:g}=e,B=new j(0,1,0),b=s.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),v=(ae,pe)=>{let se=ae.clone().normalize(),le=new j().crossVectors(Math.abs(se.y)<.95?B:new j(1,0,0),se).normalize(),Ee=new j().crossVectors(se,le),Qe=new Map,De=Re=>Math.floor(Re.dot(le)/pe)*4096+Math.floor(Re.dot(Ee)/pe);for(let Re of g){let re=De(Re.c),we=Re.c.dot(se),Ae=Qe.get(re);(Ae===void 0||we>Ae)&&Qe.set(re,we)}return Re=>{let re=0,we=0,Ae=Math.floor(Re.dot(le)/pe),ke=Math.floor(Re.dot(Ee)/pe);for(let K=-1;K<=1;K++)for(let ue=-1;ue<=1;ue++){let Ie=Qe.get((Ae+K)*4096+ke+ue);if(Ie!==void 0){let Fe=K||ue?.5:1;re+=Ie*Fe,we+=Fe}}return we?Math.max(0,re/we-Re.dot(se)):0}},w=v(b,.35),E=v(new j(.1,1,.05),.45),r=a.map(ae=>({c:new j(...ae.c),r:new j(...ae.r)})),y=ae=>{let pe=-1e9,se=B.clone();for(let le of r){let Ee=ae.clone().sub(le.c).divide(le.r),Qe=1-Ee.length();Qe>pe&&(pe=Qe,se=Ee.divide(le.r).normalize())}return se},x=ae=>Object.assign(ae.uniforms,{uSunG:{value:b},uTrunkSway:h.uTrunk,uTreeBase:h.uBase,uTreeHeight:h.uHeight,uGTime:u,uWindDir:{value:f.dir},uWindAdv:{get value(){return f.adv}},uRock:h.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),C=[],I=[],M=[],Q=[],k=[],z=[],S=[],R=[],_=[];g.forEach((ae,pe)=>{let se=new j().crossVectors(ae.n,ae.t).normalize(),le=ae.s*.4,Ee=ae.s*.55,Qe=Math.exp(-.5*w(ae.c)),De=Math.exp(-.42*E(ae.c)),Re=y(ae.c),re=p[ae.k].p,we=gh(ae.k),Ae=ae.cell%4/4,ke=(ae.cell/4|0)/4,K=.01,ue=pe*4;for(let[Ie,Fe,Te,ot]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])C.push(ae.c.x+se.x*Ie*le+ae.t.x*Fe*Ee,ae.c.y+se.y*Ie*le+ae.t.y*Fe*Ee,ae.c.z+se.z*Ie*le+ae.t.z*Fe*Ee),I.push(Ae+K+Te*(.25-2*K),ke+K+(1-ot)*(.25-2*K)),M.push(Qe,De),Q.push(ae.c.x,ae.c.y,ae.c.z),k.push(ae.seed),z.push(ae.n.x,ae.n.y,ae.n.z),S.push(Re.x,Re.y,Re.z),R.push(re.x,re.y,re.z,we);_.push(ue,ue+1,ue+2,ue,ue+2,ue+3)});let T=new et;T.setAttribute("position",new ze(C,3)),T.setAttribute("uv",new ze(I,2)),T.setAttribute("aLight",new ze(M,2)),T.setAttribute("aLeaf",new ze(Q,3)),T.setAttribute("aSeed",new ze(k,1)),T.setAttribute("aLeafN",new ze(z,3)),T.setAttribute("aHull",new ze(S,3)),T.setAttribute("aClus",new ze(R,4)),T.setIndex(_),T.computeBoundingSphere();let F=new ht({map:t,alphaTest:.5,side:at});F.onBeforeCompile=ae=>{x(ae),ae.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Nc}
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
`+l+ae.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let L=new Me(T,F);L.name="GrownLeaves",L.castShadow=!0,L.renderOrder=1;let D=(ae,pe)=>{let se=new Jr({depthPacking:jr});return se.onBeforeCompile=le=>{x(le),le.vertexShader=ae(le.vertexShader)},se.customProgramCacheKey=()=>pe,se};L.customDepthMaterial=D(ae=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Nc}
`+ae.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let N=[],P=[],H=[],G=[],W=[],U=[],q=[],V=[],O=new Float32Array(p.length);for(let ae=1;ae<p.length;ae++)O[ae]=O[p[ae].parent]+p[ae].p.distanceTo(p[p[ae].parent].p);let X=i.uv.v0+i.uv.dv*(p[0].p.y-i.cutY),ee=i.uv.dv,ne=i.uv.u0+.5,te=new Int32Array(p.length).fill(-1);for(let ae=e.hangFrom;ae<p.length;ae++){let pe=ae;for(;pe>=e.hangFrom;)pe=p[pe].parent;te[ae]=pe}let oe=(ae,pe)=>[Math.exp(-.5*w(ae)),Math.exp(-.42*E(ae)),pe],Z=(ae,pe,se,le,Ee,Qe,De)=>{let[Re,re]=oe(ae,se);for(let we=0;we<=le;we++){let Ae=we/le*Math.PI*2,ke=[0,1,2].map(K=>pe.u[K]*Math.cos(Ae)+pe.w[K]*Math.sin(Ae));De.push(N.length/3),N.push(ae.x+ke[0]*se,ae.y+ke[1]*se,ae.z+ke[2]*se),P.push(...ke),H.push(ne+dh*we/le,Ee),G.push(ne+dh*we/le,Ee),W.push(0),U.push(Re,re,se),q.push(...Qe)}};for(let ae=1;ae<p.length;ae++){let pe=p[ae],se=pe.parent,le=p[se];if(pe.p.distanceTo(le.p)<1e-4)continue;let Ee=ox(p,se,ae),Qe=Math.max(Ee,pe.r),De=Qe>.15?16:Qe>.08?12:Qe>.03?6:4,Re=[],re=[],we=te[ae]>=0?[p[te[ae]].p.x,p[te[ae]].p.y,p[te[ae]].p.z,gh(te[ae])]:[0,0,0,0];Z(le.p,ph(p,se,ae,0),Ee,De,X+ee*O[se],we,Re),Z(pe.p,ph(p,se,ae,1),pe.kids.length?pe.r:pe.r*.12,De,X+ee*O[ae],we,re);for(let Ae=0;Ae<De;Ae++)V.push(Re[Ae],re[Ae],Re[Ae+1],Re[Ae+1],re[Ae],re[Ae+1])}let $=e.junction,de=N.length/3;if($){let ae=new j;for(let pe=0;pe<$.count;pe++){ae.fromArray($.P,pe*3);let[se,le]=oe(ae,.25);N.push($.P[pe*3],$.P[pe*3+1],$.P[pe*3+2]),P.push($.N[pe*3],$.N[pe*3+1],$.N[pe*3+2]),H.push($.UV[pe*2],$.UV[pe*2+1]),G.push($.UV2[pe*2],$.UV2[pe*2+1]),W.push($.W[pe]),U.push(se,le,.25),q.push(0,0,0,0)}for(let pe of $.I)V.push(de+pe)}let me=new et;me.setAttribute("position",new ze(N,3)),me.setAttribute("normal",new ze(P,3)),me.setAttribute("uv",new ze(H,2)),me.setAttribute("aUv2",new ze(G,2)),me.setAttribute("aBlend",new ze(W,1)),me.setAttribute("aLight",new ze(U,3)),me.setAttribute("aRock",new ze(q,4)),me.setIndex(V),me.computeBoundingSphere();let ie=new ht({map:n||Object.assign(new Ro(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ie.onBeforeCompile=ae=>{x(ae),Object.assign(ae.uniforms,{uSceneSun:d,uSceneLive:m,uForkY:{value:p[0].p.y}}),ae.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Nc}
`+ae.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),ae.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+l+ae.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},ie.customProgramCacheKey=()=>"grown-bark-2";let ye=new Me(me,ie);ye.name="GrownBark",ye.castShadow=!0,ye.customDepthMaterial=D(ae=>`attribute vec4 aRock;
${Nc}
`+ae.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let he=new Qo(.27,.42,1,10,1,!0),[Ce,Be]=[new j(...i.base),p[0].p],Se=new Me(he,new ht({colorWrite:!1,depthWrite:!1}));Se.position.copy(Ce).lerp(Be,.5),Se.scale.set(1,Ce.distanceTo(Be),1),Se.quaternion.setFromUnitVectors(B,Be.clone().sub(Ce).normalize()),Se.castShadow=!0,Se.name="GrownTrunkShadow";for(let ae of[ye,L,Se])ae.userData.shadowDynamic=!0;return console.info(`tree: grown, ${p.length} nodes (${p.length-e.hangFrom} hanging), ${g.length} leaves, ${V.length/3} bark triangles (${$?$.I.length/3:0} the fork's)`),[ye,L,Se]}var nx=843534932,rx=80,ax=20,sx=18,ix=18;function xh(e){let t=new DataView(e);if(t.getUint32(0,!0)!==nx)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),a=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),s=d=>t.getFloat32(40+d*4,!0),c=t.getUint32(32,!0),l=t.getUint32(36,!0),h={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:s(0),v0:s(1),dv:s(2)},treeBox:[[s(3),s(4),s(5)],[s(6),s(7),s(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=h,i=rx;for(let d=0;d<n;d++,i+=ax){let m={p:new j(t.getFloat32(i,!0),t.getFloat32(i+4,!0),t.getFloat32(i+8,!0)),r:t.getFloat32(i+12,!0),parent:t.getInt32(i+16,!0),kids:[]};u.push(m),m.parent>=0&&u[m.parent].kids.push(d)}let f=d=>t.getInt8(i+d)/127;for(let d=0;d<o;d++,i+=sx)A.push({c:new j(a[0]+t.getInt16(i,!0)/1e3,a[1]+t.getInt16(i+2,!0)/1e3,a[2]+t.getInt16(i+4,!0)/1e3),n:new j(f(6),f(7),f(8)).normalize(),t:new j(f(9),f(10),f(11)).normalize(),s:.1+t.getUint8(i+12)/255*.4,cell:t.getUint8(i+13),seed:t.getUint8(i+14)/255,k:t.getUint16(i+16,!0)});if(c){let d=h.junction={count:c,P:new Float32Array(c*3),N:new Float32Array(c*3),UV:new Float32Array(c*2),UV2:new Float32Array(c*2),W:new Float32Array(c),I:new Uint16Array(l)};for(let m=0;m<c;m++,i+=ix){for(let p=0;p<3;p++)d.P[m*3+p]=a[p]+t.getInt16(i+p*2,!0)/1e3,d.N[m*3+p]=t.getInt8(i+6+p)/127;d.W[m]=t.getUint8(i+9)/255;for(let p=0;p<2;p++)d.UV[m*2+p]=t.getInt16(i+10+p*2,!0)/2048,d.UV2[m*2+p]=t.getInt16(i+14+p*2,!0)/2048}for(let m=0;m<l;m++,i+=2)d.I[m]=t.getUint16(i,!0)}return h.origin=a,h}var vs={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var yh=`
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
`;var lx=ro.has("house"),wh={front:4.24,rear:4.28};function Eh(e,t,n,o,a,s,c){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),h={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:c,uLimeTile:Dn.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:pn.rect,uHwOpenSpan:pn.span,uHwOpenNo:pn.no,uHwOpenKind:pn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,h),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+$i+Yi+Aa+zd+ls+yh+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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


      float long_=wall>.5?.5*meld:1.-.5*meld;
      vec3 key=normalize(mix(vec3(.840,.242,.485),uPlasterSun,uPlasterLive));
      float facing=smoothstep(-.04,.72,dot(n,key));


      float behind=step(.5*(uWearBounds.y+uWearBounds.w),vPlasterLocal.y);
      facing=mix(facing,mix(smoothstep(-.04,.72,dot(square,key)),smoothstep(-.04,.72,dot(corner45,key)),meld),behind);





      vec2 toEdge=.5*(uWearBounds.zw-uWearBounds.xy)-abs(vPlasterLocal.xy-.5*(uWearBounds.xy+uWearBounds.zw));
      float turn=(1.-smoothstep(.10,.50,toEdge.x))*(1.-smoothstep(.10,.50,toEdge.y));


      float skim=1.-smoothstep(.20,.45,abs(dot(square,key))), texel=1./(length(vec3(uShMatrix[0].x,uShMatrix[1].x,uShMatrix[2].x))*float(textureSize(uShMap,0).x));
      plasterSh=vShCoord+uShMatrix*vec4(n*max(.025,4.*texel*skim)+corner45*.12*turn,0.);
      shFaces=facing; shNear=1.; float visibility=mix(1.,meadowShadow(vec3(0.,0.,min(1.,4.*turn))),uPlasterLive);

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
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85*yard);


      float wash_=wall*(1.-meld)*(1.-smoothstep(20.,42.,1./gl_FragCoord.w)), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      if(distant>0.){
        vec2 plaster=vec2(mix(q.x,q.y,vWallAxis),vPlasterLocal.z);
        float bloom=hwNoise(plaster*vec2(.62,1.1)+.35*plaster.y);
        float scuff=hwNoise(plaster*vec2(1.8,4.36)-plaster.y*1.43+.42*bloom);
        float edgeWear=(.31+.66*foot)*(scuff-.5);
        float brush=.195*(bloom-.5)+.087*(scuff-.5)+.14*edgeWear;
        pigment*=1.+distant*brush*(1.-meld)*mix(.43,1.,vWallAxis);
      }
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      ${Ld}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;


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

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_*yard);


      { float near_=yard*(1.-smoothstep(20.,42.,1./gl_FragCoord.w))*max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${lx?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${wh.rear},${wh.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var fx={z:.958,top:4.55},Ax={z:.99,top:4.538};function bh({v:e,tri:t,rod:n,grain:o,mark:a}){let s=Xn[0],c=(s.x[0]+s.x[1])/2,l=9794382,h=7096885,u=5850422,A=12161886,i=(g,B,b,v,w)=>{t(g,B,b,w),t(g,b,v,w)};function f(g,B,b,v,w,E,r,y,x,C,I=!1){let M=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([S,R])=>{let _=S*w/2,T=R*E/2,F=g(B+_,b+T,v+z);return F.uv=I?[T+b,_+B+z,.8]:[_+B,T+b+z,.8],F}),Q=M(0),k=M(r);o(z=>z.uv),i(...k,y),i(...Q.slice().reverse(),x);for(let z=0;z<4;z++){let S=(z+1)%4;i(Q[z],Q[S],k[S],k[z],z===2?C:x)}o(null)}function d(g,B){let b=-6.91+.558*B,v=4.218,w=.683*B,E=(Q,k=0)=>{let z=.043-k;return[g(b-z,v+k,Q),g(b+z,v+k,Q),g(b+z,v+.144,Q),g(b-z,v+.144,Q)]},r=E(.01),y=E(.244),x=E(.25,.005);for(let Q of[0,1,3]){let k=(Q+1)%4;o(z=>[z.z+w,(Q?z.y:z.x)+.59*w,.8]),i(r[Q],r[k],y[k],y[Q],h),i(y[Q],y[k],x[k],x[Q],l)}let C=.33*Math.sin(B*2.64);o(Q=>{let k=Q.x-c-b,z=k/.038+C;return[w+1.6*k,.37*w+.87*(Q.y-v)-.016*z*z,.9]});let I=x[0],M=x[3];for(let Q=1;Q<=4;Q++){let k=x[0].clone().lerp(x[1],Q/4),z=x[3].clone().lerp(x[2],Q/4);i(I,k,z,M,l),I=k,M=z}o(null)}function m(){let g=(r,y,x)=>e(c+r,y,s.hinge[1]+x),b={x:c+-1.11,z:s.hinge[1]+.235,plate:a()};f(g,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=a(),n(g(-1.11,1.65,.054),g(-1.11,1.7,.235),.015,u),n(g(-1.11,1.7,.235),g(-1.11,1.636,.235),.012,A);let v=(r,y,x)=>g(-1.11+x*Math.cos(r*Math.PI/3),y,.235+x*Math.sin(r*Math.PI/3)),w=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function E(r,y){for(let x=r;x<y;x++){let[C,I]=w[x],[M,Q]=w[x+1];for(let k=0;k<6;k++)i(v(k,C,I),v(k,M,Q),v(k+1,M,Q),v(k+1,C,I),[u,A,k%2?16764800:16770722,u,7823428,A][x])}}b.hood=a(),E(3,6),b.glass=a(),E(2,3),b.cage=a();for(let r=0;r<6;r++)n(v(r,1.33,.095),v(r,1.556,.122),.007,u);b.foot=a(),E(0,2),b.end=a();for(let r=0;r<23;r++)d(g,r);return p(e,fx),b}function p(g,{z:B,top:b}){let v=-5.355,w=0;for(;v<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(w*2.39)),8.285-v),r=b+.006*Math.sin(w*1.73),y=.004*Math.sin(w*3.1+.6);f(g,v+E/2,(r+b-.08)/2,B-.03+y,E+.001,r-b+.08,.03,[10324588,10982517,9732452][w%3],8219731,11574396),v+=E,w++}f(g,1.465,b-.041,B-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:m,rear:()=>p((g,B,b)=>e(2.93-g,B,-7.025-b),Ax)}}function Bh(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),a=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>a&&o>4.3&&e.setY(t,a)}}var cr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},xs={v:.508,height:.056,run:.42};function Ih(e){let{position:t,uv:n}=e.attributes,o=e.index,a=new Set,s=new Set;for(let l=0;l<o.count;l+=3){let h=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=h.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);h.forEach(A=>(u?a:s).add(A))}let c=0;for(let l of a)if(!s.has(l)){let h=t.getX(l),u=t.getY(l),A=t.getZ(l),i=u+.8167*Math.abs(A+3.5125)-8.057,f=Math.min(1,Math.max(0,h<0?-4.98-h:h-7.91)/.4);n.setXY(l,A*xs.run,xs.v+xs.height*Math.min(1,Math.max(0,f>.9?.5+i*3.2:f*.5))),c++}return{count:c,shared:a.size-c}}function Ch(e){let{position:t,uv:n}=e.attributes,o=e.index,a=f=>{let d=t.getX(f),m=t.getY(f),p=t.getZ(f);return(d<cr.x[0]||d>cr.x[1])&&m>cr.y[0]&&m<cr.y[1]&&p>cr.z[0]&&p<cr.z[1]},s=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,c=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,l=new Set,h=new Set,u=0,A=0;for(let f=0;f<o.count;f+=3){let d=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(d.every(s)){for(let p=1;p<3;p++)o.setX(f+p,d[0]);u++}if(d.every(c)){for(let p=1;p<3;p++)o.setX(f+p,d[0]);A++}let m=d.every(a)?l:h;d.forEach(p=>m.add(p))}let i=0;for(let f of l)if(!h.has(f)){let d=t.getX(f),m=t.getY(f),p=t.getZ(f);n.setXY(f,(d+p)*xs.run,xs.v+xs.height*(m-cr.y[0])/(cr.y[1]-cr.y[0])),i++}return{count:i,shared:l.size-i,planks:u,ribbons:A}}function Sh(e,t,n,o,a,s=[]){let c=(r,y,x)=>new e.Vector3(r,y,x),l=[],h=[],u=[],A=[],i=null,f,d=null;function m(r,y,x,C){let I=new e.Color(C),M=l.length/3;d?.all&&d.push(M,M+1,M+2);for(let Q of[r,y,x]){Q.formNormal&&A.push([l.length/3,Q.formNormal]),l.push(Q.x,Q.y,Q.z);let k=Q.formTint||I;h.push(k.r,k.g,k.b),i?u.push(...i(Q)):u.push(0,0,0)}}function p(r,y,x,C){let I=y.clone().sub(r).normalize(),M=I.clone().cross(Math.abs(I.z)<.9?c(0,0,1):c(0,1,0)).normalize(),Q=I.clone().cross(M),k=z=>M.clone().multiplyScalar(x*Math.cos(z*Math.PI/3)).addScaledVector(Q,x*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let S=k(z),R=k(z+1),_=r.clone().add(S),T=y.clone().add(S),F=r.clone().add(R),L=y.clone().add(R);m(_,F,T,C),m(F,L,T,C),m(y,T,L,C)}}function g(r,y){let x=new e.BufferGeometry;x.setAttribute("position",new e.Float32BufferAttribute(l,3)),x.setAttribute("color",new e.Float32BufferAttribute(h,3)),x.computeVertexNormals(),x.computeBoundingBox(),x.computeBoundingSphere();for(let[M,Q]of A)x.attributes.normal.setXYZ(M,Q.x,Q.y,Q.z);A.length=0;let C=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(r===a&&(x.setAttribute("mill",new e.Float32BufferAttribute(u,3)),C.customProgramCacheKey=()=>"painted-sills",C.onBeforeCompile=M=>{M.uniforms.uTimber=en(),M.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),M.fragmentShader=tn+`varying vec3 vMill;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${f?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),r!==a&&(C.userData.glints=!0),n(C),r===a&&f&&Sc(C,f,!0),r!==a){let M=C.onBeforeCompile,Q=C.customProgramCacheKey.bind(C);C.onBeforeCompile=(k,z)=>{M(k,z),k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},C.customProgramCacheKey=()=>Q()+"-lever-catch"}let I=new e.Mesh(x,C);return I.name=y,I.userData.doorHardware=r!==a,I.userData.houseWarp=!0,I.userData.keepPainted=!0,I.receiveShadow=!0,r.add(I),d&&(I.userData.broad=d),d=null,l.length=h.length=u.length=0,I}for(let[r,y]of[o,t].entries()){if(!y)continue;let x=Xn[r],C=x.x[1]-x.x[0],I=x.y[1]-x.y[0];d=[];let M=(Q,k,z)=>c(x.x[0]+C*Q,x.y[1]-I*k,z);for(let Q of[!1,!0]){let L=function(P,H){let G,W=[];P.forEach(([q,V,O,X,ee],ne)=>{let te=P[Math.max(0,ne-1)],oe=P[Math.min(P.length-1,ne+1)],Z=Math.atan2(te[0]-oe[0],oe[2]-te[2]),$=c(oe[0]-te[0],oe[1]-te[1],k*(oe[2]-te[2])),de=(oe[3]-te[3])/Math.max(1e-4,$.length());$.normalize();let me=[],ie=Q?12947025:12883546;function ye(he){let Ce=Math.max(0,Math.cos(he-1.07));return new e.Color(ie).multiplyScalar(ee*(.6+.31*Math.sin(he)+.66*Ce**16+.26*Math.cos(3*he+.5)**8))}for(let he=0;he<H;he++){let Ce=he*2*Math.PI/H,Be=X*Math.cos(Ce),Se=X*Math.sin(Ce),ae=c(T.x+q+Be*Math.cos(Z),T.y+V+Se,z+k*(O+Be*Math.sin(Z)));if(ne>=9){let pe=c(Math.cos(Ce)*Math.cos(Z),Math.sin(Ce),k*Math.cos(Ce)*Math.sin(Z));ae.formNormal=pe.addScaledVector($,-pe.dot($)-de).normalize(),ae.formTint=ye(Ce)}me.push(ae)}if(W.push([]),G)for(let he=0;he<H;he++){let Ce=l.length/3;ne===1&&(W[0][he]=Ce),W[ne][he]=Ce+1;let Be=(he+1)%H,Se=ne>9?ie:ye((he+.5)*2*Math.PI/H);X>0&&m(G[he],me[he],me[Be],Se),m(G[he],me[Be],G[Be],Se)}G=me});let U=[1,9,13,15,17,20,P.length-1];for(let q=1;q<U.length;q++)for(let V=0;V<H;V+=6){let O=W[U[q-1]],X=W[U[q]],ee=(V+6)%H;d.push(O[V],X[V],X[ee],O[V],X[ee],O[ee])}},k=Q?-x.side:x.side,z=Q?x.inner:x.hinge[1],S=(P,H,G)=>M(P,H,z+k*G),R=Q?9856308:10975296,_=Q?4599331:6899249,T=S(.823,.454,0),F=(P,H,G)=>{let[W,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return c(T.x+W*(.023-H),T.y+U*(.074-H)-.009,z+k*G)};d.all=!0;for(let P=0;P<8;P++){let H=F(P,0,.001),G=F(P+1,0,.001),W=F(P,.003,.005),U=F(P+1,.003,.005);m(H,G,W,R),m(W,G,U,P<3?_:R),m(W,U,S(.823,.454,.005),_)}d.all=!1,L([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/I,.454+.069/I])p(S(.823,P,0),S(.823,P,.008),.005,R),p(S(.82,P-6e-4,.0082),S(.826,P+6e-4,.0082),72e-5,_);let D=.454+.044/I;p(S(.823,D,.005),S(.823,D,.006),.0058,2431252),m(S(.823,D,.006),S(.818,D+.007,.006),S(.828,D+.007,.006),2431252),d.all=!0;let N=[S(.5,.151,.009),S(.555,.198,.009),S(.5,.245,.009),S(.445,.198,.009)];for(let P=0;P<4;P++)p(N[P],N[(P+1)%4],.008,P<2?_:R);d.all=!1}d.all=!0;for(let Q of[.17,.83]){let k=(S,R,_)=>M(S,Q+R/I,x.hinge[1]+x.side*_),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let S=0;S<z.length;S++){let R=z[S],_=z[(S+1)%z.length];m(k(.063,0,.017),k(...R,.014),k(..._,.014),S<4?6047028:5455405),m(k(...R,0),k(..._,0),k(..._,.014),3155234),m(k(...R,0),k(..._,.014),k(...R,.014),S<4?9729101:3155234)}d.all=!1;for(let S of[.061,.137,.25]){p(k(S,0,.014),k(S,0,.019),.011,5322530),p(k(S,0,.019),k(S,0,.023),.009,11700563),p(k(S,0,.023),k(S,0,.024),.0068,14858102);let R=.0028*Math.sin(38*S);p(k(S-.004,-R,.0241),k(S+.004,R,.0241),96e-5,5255716)}d.all=!0,p(k(.018,-.059,.016),k(.018,.059,.016),.015,4469796)}g(y,x.id+"_lever")}let B=r=>{let y=r.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},b=0;function v(r,y,x,{door:C,pair:I,wall:M,underEave:Q,sunk:k=0}){let z=y/2,S=x/2,R=C?.092:.066,_=[4601385,11045210,7760717,11835493,5589042];function T(N,P,H,G,W,U,q,V=_){let O=W/2,X=Math.min(.011,O*.42),ee=[[-O,U],[-O,q-X],[-O+X,q],[O-X,q],[O,q-X],[O,U]],ne=++b*.381;function te($){return ee.map(([de,me])=>{let ie=N?r(P+de,H+$,me):r(P+$,H+de,me);return ie.boardUV=[$+ne,de+me*.46+ne*.37,1],ie})}let oe=te((N?-1:1)*G/2),Z=te((N?1:-1)*G/2);i=$=>$.boardUV;for(let $=0;$<5;$++)m(oe[$],oe[$+1],Z[$],V[$]),m(Z[$],oe[$+1],Z[$+1],V[$]),$>0&&$<5&&(m(oe[0],oe[$],oe[$+1],6047541),m(Z[0],Z[$],Z[$+1],7559744));i=null}let F=[3615524,7821113,5325358,8874305,4272676],L=z+(C?.006:-.025),D=2*(L+R);for(let N of[-1,1]){let P=N*(L+R/2);T(!0,P,0,x,R,-.028,.053-k),T(!0,N*(L+.008),0,x,.016,.049,.067,F);for(let H of[S-.072,.082-S])p(r(P,H,.05),r(P,H,.058),.007,5193004)}if(Q)M==="front"?(T(!1,0,S+.028,D,.056,-.026,.065),b+=2,T(!1,0,S+.064,D+.056,.022,.008,.094,F)):(b+=3,T(!1,0,S+.069,D+.104,.022,.008,.118,F));else{if(T(!1,0,S+.031,D,.062,-.026,.064),T(!1,0,S+.069,D+.044,.018,-.019,.077,F),T(!1,0,S+.095,D+.106,.034,-.025,C?.16:.108),I&&T(!0,0,0,x,.082,-.012,.063),C||I)return;T(!1,0,S+.117,D+.119,.013,.008,.116,F)}for(let N of[-S*.685,S*.67]){let P=L-.011;p(r(P,N-.042,.071),r(P,N+.042,.071),.012,5784622),p(r(P,N+.028,.071),r(P,N+.043,.071),.013,12095838)}if(M==="front"){T(!1,0,-S-.026,D,.055,-.026,.053);return}T(!1,0,-S-.063,D-.071,.072,-.032,.054,F),T(!1,0,-S-.015,D+.102,.049,-.036,.157),T(!1,0,-S-.047,D+.067,.017,.021,.135,F);for(let N of[-1,1]){let P=N*(z-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=q=>H.map(([V,O])=>r(P+q*.025,V-S,O)),W=G(-1),U=G(1);for(let q=1;q<W.length;q++)m(W[q-1],U[q-1],W[q],5323305),m(U[q],U[q-1],W[q],6769974),q>1&&(m(W[0],W[q-1],W[q],5654063),m(U[0],U[q-1],U[q],8480330))}}let w=bh({v:c,tri:m,rod:p,grain:r=>{i=r},mark:()=>l.length/3}),E={};for(let r of[...s].sort((y,x)=>B(y).localeCompare(B(x)))){let _=function(F,L,D,N,P){let H=D*.5,G=[[-N,-.003],[-N,P-.005],[-N*.65,P],[N*.65,P],[N,P-.005],[N,-.003]],W=G.map(([V,O])=>F?R(L+V,-H,O):R(-H,L+V,O)),U=G.map(([V,O])=>F?R(L+V,H,O):R(H,L+V,O)),q=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let V=0;V<5;V++)m(W[V],W[V+1],U[V],q[V]),m(U[V],W[V+1],U[V+1],q[V])},y=B(r),x=E[y]??={start:l.length/3,count:0};if(!x.count&&(y==="front"&&o||y==="rear"&&t)){y==="front"?f=w.porch():w.rear();let F=Xn[y==="front"?0:1];v((L,D,N)=>c((F.x[0]+F.x[1])/2+F.side*L,(F.y[0]+F.y[1])/2+D,F.hinge[1]+F.side*N),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:y==="rear"?.035:0})}let C=r.geometry.boundingBox,I=C.getCenter(c()),M=C.getSize(c()),Q=M.z>M.x,k=Q?c(Math.sign(I.x-1.47),0,0):c(0,0,Math.sign(I.z+3.52)),z=c(0,1,0).cross(k),S=Math.max(M.x,M.z),R=(F,L,D)=>I.clone().addScaledVector(z,F).addScaledVector(k,D).setY(I.y+L);p(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),p(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),_(!0,0,.94*M.y,.016*S,.026),_(!1,0,.91*S,.009*M.y,.02);for(let F of[-1,1])_(!0,F*.452*S,.94*M.y,.012*S,.022),_(!1,F*.462*M.y,.92*S,.008*M.y,.023);y==="rear"&&I.y<2.4&&I.x>3?I.x<4.666&&v((F,L,D)=>R(F-S*.5,L,D),2*S,M.y,{pair:!0}):v(R,S,M.y,{wall:y,underEave:!Q&&I.y>2.4}),x.count=l.length/3-x.start}l.length&&(g(a,"window_beads").userData.sashRanges=E)}var{sin:Ai,cos:F0,PI:ux,hypot:Qh,abs:Mh,min:dx,max:kh,floor:Pc}=Math,ys=2*ux,ws=[10,-1],Gc={near:320,far:520,last:46},hx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Rh=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],mx=[28,14,7],px=(e,t,n)=>{let o=dx(1,kh(0,(n-e)/(t-e)));return o*o*(3-2*o)};function gx(e,t){if(hx.some(([a,s,c])=>Qh(e-a,t-s)<c))return 0;let n=e-mt.centre[0],o=t-mt.centre[1];return Mh(n*mt.axis[0]+o*mt.axis[1])<3.4&&Mh(o*mt.axis[0]-n*mt.axis[1])<.95?0:px(-.42,.55,.62*Ai(.41*e+.57*t+1.1)+.38*Ai(1.13*t-.74*e+2.3))}function Th(e,t,n=()=>!1,o=!1,a=()=>!1){let s=4580,c=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,l=[],h=[],u=[],A=[],i=[],f=new Map,d=new lt,m=(y,x)=>Pc(y)*512+Pc(x),p=(y,x,C)=>{for(let I=-1;I<=1;I++)for(let M=-1;M<=1;M++)for(let[Q,k,z]of f.get(m(y+I,x+M))||[])if(Qh(y-Q,x-k)<.86*(C+z))return!0;return!1},g=0,B=0,b=0;function v(y,x,C){let I=e(y,x);if(I==null||I<t-.055-.3*C||I>t+.075||n(y,x,C)||p(y,x,C))return!1;let M=m(y,x);f.has(M)||f.set(M,[]),f.get(M).push([y,x,C]);let Q=C>.14,k=mx[Q?0:C>.045?1:2]-(o&&C>.045?Q?6:2:0),z=Q?o?6:9:C>.045?3:2,S=c()*ys,R=.6+.34*c(),_=C*(Q?.36+.3*c():.34+.3*c()),T=[c()*ys,c()*ys,c()*ys],F=[.04+.08*c(),.03+.05*c(),.05*c()],L=(c()-.5)*.7,D=[(c()-.5)*.34,(c()-.5)*.34],N=F0(S),P=Ai(S),H=l.length/3,G=d.set(Rh[Pc(c()*Rh.length)]).multiplyScalar(.82+.3*c()).toArray(),W=(g+b)*.618034%1;return a(y,x,C)?(b++,!0):(Ec(wc({lobes:T,deep:F,lean:L,off:D,big:Q}),k,z,H,(U,q,V)=>{let O=C*U,X=C*R*V;l.push(y+N*O-P*X,I+_*q,x+P*O+N*X),h.push(...G),u.push(C),A.push(W,q)},i,Q?1:.9),g++,C>.14&&B++,!0)}let w=null;for(let y=0;y<ys;){let x=F0(y),C=Ai(y),I=w===null?12:kh(12,w-3),M=I;for(;M<60;){let F=e(ws[0]+x*M,ws[1]+C*M);if(F==null||F<t)break;I=M,M+=.4}if(M>=60){y+=.02,w=null;continue}for(let F=0;F<7;F++){let L=(I+M)/2,D=e(ws[0]+x*L,ws[1]+C*L);D!=null&&D>=t?I=L:M=L}w=I;let Q=ws[0]+x*I,k=ws[1]+C*I,z=gx(Q,k),S=.3+.34*c();if(y+=S/I,c()>.72*z)continue;let R=(F,L)=>[Q-C*F+x*L,k+x*F+C*L],_=c();if(z>.3&&_<.12){let F=.15+.19*c()**1.5,L=R(0,.1+.55*c());if(v(...L,F))for(let D=0;D<3;D++){let N=c()*ys,P=.03+.07*c()**2;v(L[0]+F0(N)*(F+P)*1.02,L[1]+Ai(N)*(F+P)*1.02,P)}}let T=Pc((o?.5:1)*(1+3.4*z));for(let F=0;F<T;F++)v(...R((c()-.5)*.9,-.32+1.15*(c()+c())/2),(o?.03:.018)+.1*c()**2.4)}let E=new et;for(let[y,x,C]of[["position",l,3],["color",h,3],["girth",u,1],["worn",A,2]])E.setAttribute(y,new ze(x,C));E.setIndex(i),E.computeVertexNormals();let r=new Me(E,new ht({vertexColors:!0}));return r.name="shore_stones",r.userData.stones=g,r.userData.boulders=B,vx(r.material,t),r}function vx(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Gc.near}., ${Gc.far}., away * max(1. / girth, ${(Gc.far/Gc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+is+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function Dh(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let a=new Map,s=[],c=new Int32Array(o.count);for(let v=0;v<o.count;v++){let w=[o.getX(v),o.getY(v),o.getZ(v)],E=w.map(r=>Math.round(r*1e4)).join();a.has(E)||(a.set(E,s.length),s.push(w)),c[v]=a.get(E)}let l=s.length,h=(v,w)=>v<w?v*l+w:w*l+v,u=new Map;for(let v=0;v<n.count;v+=3)for(let w=0;w<3;w++){let E=c[n.getX(v+w)],r=c[n.getX(v+(w+1)%3)];E!==r&&u.set(h(E,r),(u.get(h(E,r))||0)+1)}let A=[...u].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/l),v%l]),i=[...new Set(A.flat())],f=new Map;for(let[v,w]of A){let E=s[v],r=s[w].map((C,I)=>C-E[I]),y=Math.hypot(...r);if(y<2*.004)continue;let x=[];for(let C of i){let I=[s[C][0]-E[0],s[C][1]-E[1],s[C][2]-E[2]],M=(I[0]*r[0]+I[1]*r[1]+I[2]*r[2])/y/y;M*y<.004||(1-M)*y<.004||Math.hypot(I[0]-M*r[0],I[1]-M*r[1],I[2]-M*r[2])<.001&&x.push(C)}x.length&&f.set(h(v,w),x)}if(!f.size)return 0;let d=[],m=[...c],p=[],g=v=>s[m[v]],B=v=>{for(let w=0;w<3;w++){let E=v[w],r=v[(w+1)%3],y=v[(w+2)%3],x=g(E),C=g(r),I=f.get(h(m[E],m[r]))||f.get(v.cut?.[w]);if(!I)continue;let M=C.map((D,N)=>D-x[N]),Q=M[0]**2+M[1]**2+M[2]**2,k=D=>((s[D][0]-x[0])*M[0]+(s[D][1]-x[1])*M[1]+(s[D][2]-x[2])*M[2])/Q,z=I.map(D=>[k(D),D]).filter(([D])=>D>1e-4&&D<1-1e-4).sort((D,N)=>D[0]-N[0]);if(!z.length)continue;let[S,R]=z[z.length>>1],_=o.count+d.length,T=v.cut?.[w]??h(m[E],m[r]);d.push([E,r,S]),m.push(R);let F=[E,_,y],L=[_,r,y];F.cut=[T,void 0,v.cut?.[(w+2)%3]],L.cut=[T,v.cut?.[(w+1)%3],void 0],B(F),B(L);return}p.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)B([n.getX(v),n.getX(v+1),n.getX(v+2)]);let b=o.count+d.length;for(let[v,w]of Object.entries(e.attributes)){let E=w.itemSize,r=new t(new w.array.constructor(b*E),E,w.normalized);for(let y=0;y<o.count;y++)for(let x=0;x<E;x++)r.setComponent(y,x,w.getComponent(y,x));d.forEach(([y,x,C],I)=>{let M=o.count+I;for(let Q=0;Q<E;Q++)r.setComponent(M,Q,v==="position"?s[m[M]][Q]:r.getComponent(y,Q)*(1-C)+r.getComponent(x,Q)*C)}),e.setAttribute(v,r)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(p),1)),d.length}function _h(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,a=Int32Array.from({length:n.count},(A,i)=>i),s=A=>{for(;a[A]!==A;)A=a[A]=a[a[A]];return A};for(let A=0;A<n.count;A++){let i=[n.getX(A),n.getY(A),n.getZ(A)].map(f=>Math.round(f*1e3)).join();o.has(i)?a[s(A)]=s(o.get(i)):o.set(i,A)}for(let A=0;A<t.count;A+=3){let i=s(t.getX(A));a[s(t.getX(A+1))]=i,a[s(t.getX(A+2))]=i}let c=new Map;for(let A=0;A<t.count;A+=3){let i=s(t.getX(A)),f=c.get(i)||c.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);f.n++;for(let d=0;d<3;d++){let m=t.getX(A+d);[n.getX(m),n.getY(m),n.getZ(m)].forEach((p,g)=>{f.lo[g]=Math.min(f.lo[g],p),f.hi[g]=Math.max(f.hi[g],p)})}}let l=A=>{let i=c.get(A),[f,d,m]=i.hi.map((p,g)=>p-i.lo[g]);return i.n<=24&&f<.4&&m<.4&&f>.1&&m>.1&&d>4},h=[];for(let A=0;A<t.count;A+=3)l(s(t.getX(A)))||h.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-h.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(h),1)),u}var zh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var H0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Oc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var _r={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var xe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function N0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Lh(e)}function Lh(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ze).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new dt().setFromObject(e)}async function Fh(e,t){let n=e.geometry,{position:o,normal:a,tangent:s}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return N0(e);e.updateWorldMatrix(!0,!1);let c=e.matrixWorld,l=new br().getNormalMatrix(c),h=new j,u=new dt;for(let A=0;A<o.count;A++)A%8192||await t(),h.fromBufferAttribute(o,A).applyMatrix4(c),o.setXYZ(A,h.x,h.y,h.z),u.expandByPoint(h.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[a,s])if(A){for(let i=0;i<A.count;i++)i%8192||await t(),h.fromBufferAttribute(A,i),A===a?h.applyNormalMatrix(l):h.transformDirection(c),A.setXYZ(i,h.x,h.y,h.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Yt),Lh(e)}var Wc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Hh=[],Nh=e=>{Hh.push(e)},so=e=>{for(let t of Hh)t(e);Wc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Bx={opening:!1};function Ph(e,t,n){return new Promise(o=>{let a=null,s=!1,c=()=>{clearTimeout(l),removeEventListener("message",h),o(a)},l=setTimeout(()=>{s||c()},2500);function h(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,Bx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),c()))}addEventListener("message",h),so({type:"hello",glb:e,build:t,bytes:n})})}function Gh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let a=Array.from({length:32},()=>new j),s=new Uint8Array(32),c=new j,l=new Le(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let p=Math.round(31*o.getX(m));if(p<0||p>31)return null;o.getY(m)<.99&&(a[p].add(c.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),s[p]++)}if(s.some(m=>m!==8))return null;let h=new j(.006,0,.06),u=new Float32Array(32),A=new j,i=0,f=0,d=0;for(let m=0;m<a.length;m++){let p=Math.max(0,(m-2)/29),g=4*p*(1-p);a[m].multiplyScalar(1/s[m]).addScaledVector(h,Tt.smoothstep(p,.9,1)),m&&(c.subVectors(a[m],a[m-1]),u[m]=u[m-1]+c.length(),c.normalize(),A.addScaledVector(c,p-f),i+=c.y*(g-d)),f=p,d=g}if(Math.abs(i)<.01)return null;for(let m=0;m<o.count;m++){let p=Math.round(31*o.getX(m));l.setXYZ(m,Math.max(0,(p-2)/29),u[p],o.getY(m))}return t.setAttribute("cord",l),{eye:a[2],sag:A.divideScalar(i),tie:h}}var Oh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Wh=`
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
`;var{sin:Es,cos:Uc,PI:ui,abs:sn,min:io,max:Ot,hypot:di,floor:G0,sign:Ix}=Math,xt=(e,t,n)=>new j(e,t,n),Uh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Cx=1,Sx=2,qh=3,Mx=4,Vh=5,Rx=6,Kh=7,Yh=8,jh=9,Jh=10,Qx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],kx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},bs=e=>e<=0?0:e>=12?13:e+.5,Tx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Xh=(e,t,n,o,a)=>t+.5*a*(n-e+a*(2*e-5*t+4*n-o+a*(3*(t-n)+o-e))),mi=(e,t)=>{if(e<0){let o=mi(0,t),a=mi(1,t);return o.map((s,c)=>2*s-a[c])}if(e>12){let o=mi(12,t),a=mi(11,t);return o.map((s,c)=>2*s-a[c])}if(e===0||e===12){let o=kx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Qx[sn(e-6)][t];return[Tx[e],n[0],n[1]]},Dx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>mi(o-1,t))),gn=(e,t)=>{let n=io(12.99999,Ot(0,t*13)),o=io(11,Ot(0,n<1.5?0:G0(n-.5))),a=bs(o),s=bs(o+1),c=s-a,l=(n-a)/c,h=Dx[e],u=(A,i)=>{let f=A?bs(A)-bs(A-1):1.5,d=A<12?bs(A+1)-bs(A):1.5,m=(h[A+1][i]-h[A][i])/f,p=(h[A+2][i]-h[A+1][i])/d;return(m*d+p*f)/(f+d)};return[0,1,2].map(A=>{let i=h[o+1][A],f=h[o+2][A],d=u(o,A)*c,m=u(o+1,A)*c,p=l*l,g=p*l;return(2*g-3*p+1)*i+(g-2*p+l)*d+(3*p-2*g)*f+(g-p)*m})},_x=(e,t)=>e<0?gn(0,t).map((n,o)=>2*n-gn(1,t)[o]):e>6?gn(6,t).map((n,o)=>2*n-gn(5,t)[o]):gn(e,t),lr=(e,t)=>{let n=io(5,G0(t)),o=t-n,a=[-1,0,1,2].map(s=>_x(n+s,e));return[0,1,2].map(s=>Xh(a[0][s],a[1][s],a[2][s],a[3][s],o))},pi=(e,t)=>{let o=lr(Ot(0,e-.004),t),a=lr(io(1,e+.004),t),s=lr(e,Ot(0,t-.05)),c=lr(e,io(6,t+.05)),l=xt(a[0]-o[0],a[2]-o[2],a[1]-o[1]);return xt(c[0]-s[0],c[2]-s[2],c[1]-s[1]).cross(l).normalize().multiplyScalar(-1)},P0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;gn(4,a)[0]<e?t=a:n=a}return(t+n)/2},ha=.027,qc=(e,t,n=ha)=>{let o=lr(e,t),a=pi(e,t);return xt(o[0]-a.x*n,o[2]-a.y*n,Ot(.004,o[1]-a.z*n))},hi=e=>{let t=0,n=1;for(let o=0;o<24;o++){let a=(t+n)/2;gn(6,a)[0]<e?t=a:n=a}return gn(6,(t+n)/2)},_o={x:.48,w:.05,y:.058,t:.0175};function $h(e=!1){let{put:t,index:n,mesh:o}=Ga(xt(1,1,1),e,900),[a,s]=Uh.c,[c,l]=Uh.axis,h=(b,v)=>v?xt(b.x*c-b.z*l,b.y,b.x*l+b.z*c):xt(a+b.x*c-b.z*l,.02+b.y,s+b.x*l+b.z*c),u=(b,v,w,E,r)=>r?n.push(b,w,v,b,E,w):n.push(b,v,w,b,w,E),A=(b,v)=>b*20+v,i=(b,v,w=0)=>{let E=Ot(0,io(1,(hi(Ot(-1.2,io(1.2,b)))[2]-v)/.2)),r=v<_o.y-.01?.3*Ot(0,1-Ot(0,sn(sn(b)-_o.x)-_o.w)/.07):0,y=.26*Ot(0,io(1,(sn(b)-.8)/.25));return Ot(.25,1-.38*E-r-y*(.4+.6*E))},f=e?26:46,d=.0062;for(let b of[1,-1])for(let v=0;v<6;v++)for(let w of[0,1]){let E=e?[0,.5,1]:[0,.33,.67,1],r=[],y=w?[...E.map(x=>[x,-ha-d*.8*(1-x),0]),[1,-ha-d*.8,1]]:[[0,-.001,1],[0,d-.0014,1],...E.map(x=>[x+(x?0:.02),d*(1-x),0])];for(let[x,C,I]of y){let M=[];for(let Q=0;Q<=f;Q++){let k=Q/f,z=k,S=io(6,v+x),R=lr(z,S),_=pi(z,S),T=io(1,io(z,1-z)*14),F=w?C:C*T,L=xt(R[0]+_.x*F,R[2]+_.y*F,Ot(w?.003:0,R[1]+_.z*F)),D=xt(0,1,0).addScaledVector(_,-_.y).normalize(),N=w?I?D.clone():_.clone().multiplyScalar(-1):I?D.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();N.normalize(),L.z*=b,N.z*=b;let P=R[0],H=(x-.5)*2,G=di(...gn(v+1,z).map((W,U)=>W-gn(v,z)[U]))/2;M.push(t(h(L),h(N,1),[P,H*G,I?1:0,A(w?Sx:Cx,v+(b<0?6:0))],[G,1,1.2,w?i(P,R[2])*(I?.62:1):I?.5:1]))}r.push(M)}for(let x=0;x+1<r.length;x++){if(!w&&x===1)continue;let C=w&&x===r.length-2?b>0:b>0!=!!w;for(let I=0;I<f;I++)u(r[x][I],r[x+1][I],r[x+1][I+1],r[x][I+1],C)}}function m(b,v,w,E,r,{r:y=.004,caps:x=[1,1],shade:C=()=>1,h:I=null}={}){let M=e?1:2,Q=4*(M+1),k=[],z=[];for(let L=0;L<=v;L++)z.push(w(L/v));let S=0,R=z.map(([L,D],N)=>{let P=z[Ot(0,N-1)][0],H=z[io(v,N+1)][0],G=H.clone().sub(P).normalize(),W=D.clone().addScaledVector(G,-D.dot(G)).normalize();return[L,G,W,G.clone().cross(W)]}),_=z.reduce((L,D,N)=>L+(N?D[0].distanceTo(z[N-1][0]):0),0),T=(L,D)=>{let[N,P,H,G]=R[L],[W,U]=I?I(L/v):[E,r],q=[],V=io(y,W*.8,U*.8),O=D?V*.45:0;for(let X=0;X<4;X++)for(let ee=0;ee<=M;ee++){let ne=(X+ee/M)*ui/2,te=[1,-1,-1,1][X],oe=[1,1,-1,-1][X],Z=Uc(ne),$=Es(ne),de=te*(W-V-O)+Z*V,me=oe*(U-V-O)+$*V,ie=N.clone().addScaledVector(H,de).addScaledVector(G,me),ye=H.clone().multiplyScalar(Z).addScaledVector(G,$).addScaledVector(P,D*.8).normalize();q.push(t(h(ie),h(ye,1),[S-_/2,de,me,b],[W,U,_/2,C(ie,ye)]))}return q},F=io(.0035,_/v*.3);for(let L=0;L<=v;L++)if(L&&(S+=z[L][0].distanceTo(z[L-1][0])),L===0&&x[0])k.push(T(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],F),k.push(T(0,0));else if(L===v&&x[1]){let D=R[v][0].clone();R[v][0]=D.clone().addScaledVector(R[v][1],-F),k.push(T(v,0)),R[v][0]=D,k.push(T(v,1))}else k.push(T(L,0));for(let L=0;L+1<k.length;L++)for(let D=0;D<Q;D++)u(k[L][D],k[L][(D+1)%Q],k[L+1][(D+1)%Q],k[L+1][D]);for(let L of[0,1])if(x[L]){let D=k[L?k.length-1:0],[N,P]=R[L?v:0],H=P.clone().multiplyScalar(L?1:-1),G=t(h(N),h(H,1),[(L?1:-1)*_/2,0,0,b],[E,r,_/2,C(N,H)]);for(let W=0;W<Q;W++)L?n.push(G,D[W],D[(W+1)%Q]):n.push(G,D[(W+1)%Q],D[W])}}let p=xt(0,0,1),g=xt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=b.length-1,w=y=>{let x=io(v-1e-6,y*v),C=G0(x),I=x-C,M=k=>b[Ot(0,io(v,k))];return[0,1].map(k=>Xh(M(C-1)[k],M(C)[k],M(C+1)[k],M(C+2)[k],I))},E=y=>.026+.012*Ot(0,io(1,(sn(y)-.8)/.3)),r=y=>{let x=w(Ot(0,y-.01)),C=w(io(1,y+.01)),I=di(C[0]-x[0],C[1]-x[1]);return[-(C[1]-x[1])/I,(C[0]-x[0])/I]};m(A(Kh,0),e?40:70,y=>{let x=w(y),C=r(y),I=E(x[0]);return[xt(x[0]+C[0]*I,x[1]+C[1]*I,0),p]},.0175,.03,{r:.006,h:y=>[.0175+.002*Ot(0,sn(y-.5)*2-.93)/.07,E(w(y)[0])]});for(let y of[1,-1])m(A(Kh,y>0?1:2),9,x=>{let C=y>0?1:0,I=x*5.9+.05,M=lr(C,I);return[xt(M[0]-y*(.04-.006*x),M[2]+.012*(1-x),0),p]},.023,.016,{r:.004,shade:x=>i(x.x,x.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,v)=>{let w=P0(b);m(A(qh,v),e?18:30,E=>{let r=E*2-1,y=sn(r)*5.88,x=qc(w,y,ha+.0085);if(y<.9){let C=qc(w,.9,ha+.0085);x.y=Ot(x.y,C.y)}return x.z*=Ix(r)||1,sn(r)<.02&&(x.z=0),[x,xt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:E=>i(E.x,E.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,v],w)=>{let E=r=>-.0585+.078*r*r+.002*Es(w*2.1);m(A(Mx,w),e?6:12,r=>{let y=(r*2-1)*v;return[xt(y+.008*Es(w*3),E(y),b*(1-.1*(y/v)**2)),p]},.048,.0065,{r:.0035,shade:(r,y)=>i(r.x,r.y+.03)*(y.y<-.3?.5:1)*(1-.22*Ot(0,(sn(r.z)-.2)/.06))})});for(let b of[1,-1])m(A(qh,b>0?10:11),e?10:18,v=>{let w=(v*2-1)*.74,E=P0(w),r=3,y=6;for(let C=0;C<18;C++){let I=(r+y)/2;lr(E,I)[2]<.029?r=I:y=I}let x=qc(E,r,ha+.021);return x.y=.029,x.z*=b,[x,g]},.0125,.0065,{r:.003,shade:v=>i(v.x,v.y)});for(let b of[1,-1]){let v=P0(b*_o.x),w=4,E=6;for(let y=0;y<18;y++){let x=(w+E)/2;lr(v,x)[2]<_o.y?w=x:E=x}let r=qc(v,w,ha+.004).z;m(A(Yh,b>0?1:0),12,y=>[xt(b*_o.x,_o.y+.003*Uc((y-.5)*ui),(y*2-1)*r),xt(1,0,0)],_o.w,_o.t,{r:.006,shade:(y,x)=>(x.y<-.3?.42:1)*(1-.34*Ot(0,(sn(y.z)-.28)/.13))});for(let y of[1,-1]){let x=hi(b*_o.x);m(A(Yh,2+(b>0?2:0)+(y>0?1:0)),6,C=>{let I=C*ui/2,M=x[2]-_o.y-.012;return[xt(b*_o.x,_o.y+_o.t+.004+M*(1-Uc(I))*.92,y*(r-.004-.07*(1-Es(I))+.01*C)),xt(1,0,0)]},.0095,.009,{r:.003,h:C=>[.0095,.007+.009*Es(C*ui)],shade:()=>.86})}}for(let b of[1,-1]){let v=(w,E,r)=>{let y=w,x=gn(6,y),C=pi(y,5.9),I=di(C.x,C.z)||1,M=xt(C.x/I,0,C.z/I);return xt(x[0]+M.x*E,x[2]+r,Ot(.012,x[1]+M.z*E)*b)};m(A(Vh,b>0?0:1),e?30:54,w=>{let E=pi(w,5.9),r=di(E.x,E.z)||1;return[v(w,-.0145,.0275),xt(E.x/r,.12,b*E.z/r)]},.0295,.0265,{r:.007,shade:(w,E)=>{let r=E.z*b<-.3;return E.y<-.4?.5:r?.74:1}}),m(A(Rx,b>0?0:1),e?30:54,w=>{let E=pi(w,5.8),r=di(E.x,E.z)||1;return[v(w,.0065,-.0165),xt(0,1,0).addScaledVector(xt(E.x/r,0,b*E.z/r),-.12)]},.0125,.0085,{r:.006,shade:(w,E)=>E.y<-.4?.72:1})}for(let[b,v,w]of[[1,.945,1.225],[-1,.93,1.262]]){let E=e?5:9,r=e?4:8,y=I=>Ot(.003,hi(b*I)[1]-.03),x=(I,M)=>hi(b*I)[2]+.03+.008*(1-M*M),C=[];for(let I=0;I<=E;I++){let M=v+(w-v)*I/E,Q=[];for(let k=0;k<=r;k++){let z=k/r*2-1,S=I===0?.035*(1-z*z):.035*(1-z*z)*(1-I/E)**2;Q.push(t(h(xt(b*(M+S),x(M,z),z*y(M))),h(xt(0,1,.06*z).normalize(),1),[b*(M+S),z*y(M),0,A(jh,b>0?0:1)],[y(M),1,1.3,1-.3*Ot(0,sn(z)-.72)/.28]))}C.push(Q)}for(let I=0;I<E;I++)for(let M=0;M<r;M++)u(C[I][M],C[I][M+1],C[I+1][M+1],C[I+1][M],b<0);m(A(jh,b>0?2:3),e?6:12,I=>{let M=I*2-1;return[xt(b*(v+.035*(1-M*M)),x(v,M)-.01,M*(y(v)+.006)),g]},.0125,.007,{r:.004,shade:(I,M)=>M.y<-.3?.5:.95})}for(let b of[1,-1]){let w=hi(.15),E=w[2]+.054,r=b*(w[1]-.016);m(A(Vh,b>0?2:3),4,x=>[xt(.15+(x-.5)*.17,E+.0045,r),p],.023,.0085,{r:.005});let y=x=>{let C=(x-.5)*1.36*ui;return xt(.15+.024*Es(C)*(1+.1*sn(x-.5)*2),E+.052-.03*Uc(C),r)};m(A(Jh,0),e?9:16,x=>[y(x),p],.0052,.0046,{r:.0044}),m(A(Jh,1),2,x=>[xt(.15,E+.008+.016*x,r),p],.0064,.0064,{r:.006})}return o()}var Zh=`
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
`;var yt={c:{value:new j(0,.02,0)},axis:{value:new _e(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function em(e,t={value:.02}){yt.level=t,e.then(n=>{yt.c.value.set(n.center[0],.02,n.center[1]);let o=0,a=[1,0];for(let s of n.polygon)for(let c of n.polygon){let l=c[0]-s[0],h=c[1]-s[1],u=l*l+h*h;u>o&&(o=u,a=[l,h])}yt.axis.value.set(a[0],a[1]).normalize(),yt.ready=!0}).catch(()=>{})}var Bs=e=>2*Math.PI/e;function tm(e,t=yt.level.value){yt.heave.value=t-.02+.02*Math.sin(e*Bs(4.3))+.008*Math.sin(e*Bs(3.1)+1.3),yt.roll.value=.021*Math.sin(e*Bs(4.7)+.7)+.009*Math.sin(e*Bs(3.3)),yt.pitch.value=.012*Math.sin(e*Bs(3.9)+2)+.005*Math.sin(e*Bs(5)+.4)}function om(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Gh(t),a={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=c=>{s&&s.call(e,c),Object.assign(c.uniforms,{uBoatC:yt.c,uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch,uBoatInv:a}),o&&Object.assign(c.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(c.uniforms.uBoatSea=yt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";c.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Oh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),c.fragmentShader=l+(n?"":Oa+Zh)+c.fragmentShader.replace("#include <opaque_fragment>",(o?Wh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:fr,cos:Vc,PI:zx,abs:gi,min:nm,max:rm}=Math,On=(e,t,n)=>new j(e,t,n),O0=zx*2,ur={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Wn={t:.335,w:.083,y:[.118,.283]},Ar={t:.372,w:.078,y:[.34,.418]},zr={r:.086,top:.876,foot:-1.25},ma={r:.097,top:.868,tie:.735},W0={s:.092,t:.052,foot:-1.15},Vo={s:.128,w:.04,y:[.04,.116],t:.7},am=200,U0=150,q0=100,Lx=()=>{let e=[],[t,n]=ur.s,o=29,a=t,s=Array.from({length:o},(h,u)=>.15+.062*Ir(u+3)),c=Array.from({length:o-1},(h,u)=>.007+.01*Ir(u+71)),l=(n-t-c.reduce((h,u)=>h+u,0))/s.reduce((h,u)=>h+u,0);return s.forEach((h,u)=>{e.push({s:a+h*l/2,w:h*l/2,k:u}),a+=h*l+(c[u]||0)}),e};function sm(e=!1){let{piece:t,bolt:n,put:o,index:a,mesh:s}=Ga(On(1,1,1),e,am),[c,l]=mt.centre,[h,u]=mt.axis,A=On(h,0,u),i=On(-u,0,h),f=On(0,1,0),d=(v,w,E)=>On(c+h*v-u*w,E,l+u*v+h*w),m=1;for(let v of[-1,1])t(m++,d(ur.s[0]+.035,v*Wn.t,(Wn.y[0]+Wn.y[1])/2),d(ur.s[1]-.04,v*Wn.t,(Wn.y[0]+Wn.y[1])/2),f,(Wn.y[1]-Wn.y[0])/2,Wn.w,{rows:14,r:.012,dark:(w,E)=>w>.02?.62:E*v>0?.8:.92});m=10;for(let{s:v,w,k:E}of Lx()){let r=C=>Ir(E*7+C)-.5,y=ur.top-ur.thick/2+.004*r(1),x=ur.t;t(m++,d(v+.006*r(2),-x+.02*r(3),y+.003*r(4)),d(v-.006*r(2),x+.02*r(5),y-.003*r(4)),A,w,ur.thick/2,{rows:9,r:.009,dark:(C,I,M,Q)=>gi(M)>x-.014?.5:(gi(Q)>.5?.5:1)*(I>0?.55:1)*(1-.3*rm(0,nm(1,(gi(M)-.25)/.05)))})}m=50;for(let v of[-1,1]){let w=v<0?.42:-.36,E=(Ar.y[0]+Ar.y[1])/2;for(let[r,y]of[[ur.s[0]-.012,w-.004],[w+.004,ur.s[1]+.012]]){let x=Ir(m*3)-.5;t(m++,d(r,v*Ar.t+.006*x,E),d(y,v*Ar.t-.006*x,E+.003*x),i,Ar.w,(Ar.y[1]-Ar.y[0])/2,{rows:16,r:.013,dark:(I,M)=>M>.01?.66:1});let C=Math.round((y-r)/.85);for(let I=0;I<C;I++)n(d(r+(y-r)*(I+.5)/C+.05*(Ir(m*5+I)-.5),v*Ar.t,Ar.y[1]-6e-4),f,m*9+I-450)}}m=60;for(let v of[-1,1])for(let w of[-1,1])t(m++,d(v*mt.end[0],w*mt.end[1],W0.foot),d(v*mt.end[0],w*mt.end[1],Wn.y[0]+.004),A,W0.s,W0.t,{rows:6,r:.012,dark:(E,r,y)=>y>.52?.62:1});for(let v of[-1,1])t(m++,d(v*Vo.s,-Vo.t-.012*v,(Vo.y[0]+Vo.y[1])/2),d(v*Vo.s,Vo.t-.01*v,(Vo.y[0]+Vo.y[1])/2),A,Vo.w,(Vo.y[1]-Vo.y[0])/2,{rows:9,r:.01,dark:(w,E,r)=>gi(r)<.44?.52:1});let p=60;for(let v of[-1,1])for(let w of[-1,1])n(d(v*(Vo.s+Vo.w-4e-4),w*mt.middle,.078),A.clone().multiplyScalar(v),p++);m=q0;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,w)=>t(m++,d(0,v*mt.middle,zr.foot),d(g[w][0],v*mt.middle+g[w][1],zr.top-.02*w),A,zr.r,zr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(E,r,y)=>{let x=(zr.foot+zr.top)/2+y;return x<.42&&x>.1&&r*v<0?.74:1}}));let[B,b]=mt.mooring;t(m++,d(B,b,zr.foot),d(B-.004,b+.006,ma.top),A,ma.r,ma.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,w,E)=>{let r=(zr.foot+ma.top)/2+E;return gi(r-ma.tie+.03)<.075?.66:1}});{let w=e?40:76,E=e?5:8,r=ma.r*.985+.0135*.82,y=2.62,x=Math.atan2(.48-b,2.645-B),C=[],I=0,M=null,Q=null;for(let S=0;S<=w;S++){let R=S/w,_=x-R*y*O0,T=On(B+Vc(_)*(r+.004*fr(R*40)),b+fr(_)*(r+.004*fr(R*40)),ma.tie-.003-R*y*.0135*1.92+.004*fr(_*2+1));C.push(T)}{let S=C[w],R=x-y*O0,_=On(Vc(R),fr(R),0),T=On(fr(R),-Vc(R),0);for(let F=1;F<=10;F++){let L=F/10;C.push(S.clone().addScaledVector(_,.016*fr(L*2.4)).addScaledVector(T,.04*fr(L*1.6)).add(On(0,0,-.19*L*(.45+.55*L))))}}let k=[];C.forEach((S,R)=>{let _=d(S.x,S.y,S.z),T=C[nm(R+1,C.length-1)],F=C[rm(R-1,0)],L=d(T.x,T.y,T.z).sub(d(F.x,F.y,F.z)).normalize(),D=On(0,0,0);Q=(Q||f.clone()).addScaledVector(L,-(Q||f).dot(L)).normalize(),D.crossVectors(L,Q),M&&(I+=_.distanceTo(M)),M=_;let N=R===C.length-1,P=R>C.length-3?1.22:1;for(let H=0;H<E;H++){let G=H/E*O0,W=Q.clone().multiplyScalar(Vc(G)).addScaledVector(D,fr(G));k.push(o(_.clone().addScaledVector(W,.0135*(N?.55:P)),W,[I,G,0,U0],[.0135,.0135,1,R<w?.86:1]))}});for(let S=0;S+1<C.length;S++)for(let R=0;R<E;R++){let _=k[S*E+R],T=k[S*E+(R+1)%E],F=k[(S+1)*E+R],L=k[(S+1)*E+(R+1)%E];a.push(_,T,F,T,L,F)}let z=(C.length-1)*E;for(let S=1;S+1<E;S++)a.push(k[z],k[z+S+1],k[z+S])}return s()}var Fx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${am-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${U0-.5}&&id<${U0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${q0-.5}&&id<${q0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function im(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+h0+Oa+Fx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function cm(e,t){let{geometry:n}=e,{position:o,normal:a}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let c=1.538,l=.31,h=c+l,u=0;for(let A=0;A<o.count;A++){let i=o.getY(A)*s[5]+s[13];if(i>h||i<c-.002)continue;let f=o.getX(A)*s[0]+o.getZ(A)*s[8]+s[12],d=o.getX(A)*s[2]+o.getZ(A)*s[10]+s[14],m=c-t(f,d)+.045;if(!(m<=0||m>.61)){if(o.setY(A,o.getY(A)-m*(h-i)/(l*s[5])),a){let p=a.getX(A),g=a.getY(A)/(1+m/l),B=a.getZ(A),b=1/Math.max(1e-4,Math.sqrt(p*p+g*g+B*B));a.setXYZ(A,p*b,g*b,B*b)}u++}}return u&&(o.needsUpdate=!0,a&&(a.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function lm(e,t,n,o,a,s){let c=e.position,l=e._root3q,h=o.elements,u=c.array,A=l.array;if(!(u instanceof Int16Array&&c.normalized&&A instanceof Int16Array))return()=>null;let i=c.isInterleavedBufferAttribute?c.data.stride:c.itemSize,f=c.offset||0,d=n.x/32767,m=n.y/32767,p=n.z/32767,g=h[0]/32767,B=h[5]/32767,b=h[10]/32767,v=a<=2.04?[2.04]:[1,4,8];function w(E,r,y,x,C,I,M){for(let Q=E;Q<r;Q++){let k=t[Q],z=t[Q+1];if(k===z)continue;let S=A[k*4+3]*(8/32767);if(!S)continue;let R=h[12]+A[k*4]*g,_=h[13]+A[k*4+1]*B,T=h[14]+A[k*4+2]*b,F=(A[4*k]+32768>>11)*32+(A[4*k+2]+32768>>11),L=y[F];if(!L){L=new Float64Array(2+v.length*4);for(let q=0;q<L.length;q+=2)L[q]=1/0,L[q+1]=-1/0;y[F]=L,L.number=x.push(L)-1}M[Q-E]=L.number,C[0]=Math.min(C[0],R),C[2]=Math.min(C[2],T),I[0]=Math.max(I[0],R),I[2]=Math.max(I[2],T);let D=0,N=0,P=0,H=0,G=0,W=0;for(let q=k*i+f,V=z*i+f;q<V;q+=i){let O=u[q],X=u[q+2];D=Math.min(D,O),N=Math.max(N,O),P=Math.min(P,X),H=Math.max(H,X);let ee=u[q+1];G=Math.min(G,ee),W=Math.max(W,ee)}let U=m*Math.min(1,S);L[0]=Math.min(L[0],_+G*U),L[1]=Math.max(L[1],_+W*U);for(let q=0;q<v.length;q++){let V=Math.min(S,v[q]),O=2+q*4;L[O]=Math.min(L[O],R+D*d*V),L[O+1]=Math.max(L[O+1],R+N*d*V),L[O+2]=Math.min(L[O+2],T+P*p*V),L[O+3]=Math.max(L[O+3],T+H*p*V)}}}return(E,r)=>{let y=[],x=v.map(()=>[]),C=[1/0,0,1/0],I=[-1/0,0,-1/0],M=new Uint16Array(r-E);w(E,r,[],y,C,I,M);for(let Q of y)for(let k=0;k<v.length;k++){let z=new dt,S=2+k*4;z.min.set(Q[S]-.39,Q[0]-.19,Q[S+2]-.39),z.max.set(Q[S+1]+.39,Q[1]+.02,Q[S+3]+.39),x[k].push(z)}return{min:C,max:I,groups:x,knobs:s,tileOf:M}}}var fm={path_shale:.08,path_grass:.07,rod_fittings:.08},vi=[],V0=new Yt;function Am(e){return vi.length=0,e.traverse(t=>{t.isMesh&&fm[t.name]&&vi.push(t)}),vi}function Hx(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),V0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),V0.center.distanceTo(t)-V0.radius>fm[e.name]*n}function um(e,t,n,o=()=>null,a=()=>[],s=null,c=()=>null,l=()=>null){let h=new Ze,u=new Ao,A=[],i=new Ze,f=new Ao,d=new j,m=new _e,p=0,g=[];function B(x,C,I,M){let Q=g[p-1]||={at:new Ze().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return C&&Q.look&&Q.at.equals(x)&&Q.block===I&&Q.bank===M&&(!I||I.solid)||(Q.n++,Q.at.copy(x),Q.look=C,Q.block=I,Q.bank=M),Q.n}let b=Zi(new Ze);function v(){for(;A.length;)A.pop().isolaOccluded=!1}function w(x,C=!1){if(s)for(let I of s.bodies)I.mesh.isolaRanges=!C&&x>0&&I.shown?.[x-1]||null;for(let I of t)I.mesh.isolaRanges=x>0&&I.runs?.[x-1]?.live?I.runs[x-1]:null}let E=e.onBeforeRender,r=e.onAfterShadows,y=e.onAfterRender;return e.onBeforeRender=function(x,C,I){E.apply(this,arguments),p++;let M=n.bladeView!==!1&&!n.lodRangeOff&&I.isPerspectiveCamera&&!I.isArrayCamera;M&&u.setFromProjectionMatrix(h.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse));let Q=M&&n.houseHides!==!1?o(I):null,k=M&&n.bankHides!==!1?l(I):null,z=k?Q?{hides:T=>k.hides(T)||Q.hides(T)}:k:Q,S=M&&s?c(I):null,R=B(h,M,Q,k);for(let T of t){let{mesh:F,c:L,width:D}=T;if(!L.cells)continue;let N=(T.runs||=[])[p-1]||={starts:new Int32Array(L.cells.first.length),counts:new Int32Array(L.cells.first.length),count:0,live:!1};if(N.live=!n.lodRangeOff,!N.live||!F.visible||F.isolaOccluded)continue;let P=L.cells.groups[D];(N.sight!==R||N.boxes!==P||N.culled!==F.frustumCulled||!l1(N.pass,T.pass))&&(f1(T,P,M&&F.frustumCulled?u:null,F.frustumCulled?z:null,N),N.sight=R,N.boxes=P,N.culled=F.frustumCulled,N.pass=T.pass),!N.count&&M&&F.frustumCulled&&(F.isolaOccluded=!0,A.push(F))}let _=null;if(s)for(let T of s.bodies){let{mesh:F}=T,L=T.shown||=[];M&&T.frame&&T.frame!==_&&(_=T.frame,f.setFromProjectionMatrix(i.copy(T.frame).invert().premultiply(h)),x?.getDrawingBufferSize&&n.roomLevels!==!1?(d.setFromMatrixPosition(I.matrixWorld).applyMatrix4(T.frame),d.grain=m1.px/(.5*I.projectionMatrix.elements[5]*x.getDrawingBufferSize(m).y)):d.grain=0),M&&F.userData.early&&F.visible&&F.onBeforeRender(x,C,I);let D=M&&n.bodyRuns!==!1&&F.visible&&!F.isolaOccluded?s.pass(T,p-1,T.frame?f:u,T.indoors?S:T.house&&Q?.solid?n.houseSelf===!1?null:Q.self||null:Q,T.frame?d:null,S||Q&&!Q.solid?0:R):null;L[p-1]=D,D&&!D.count&&(F.isolaOccluded=!0,A.push(F))}if(M&&vi.length&&x?.getDrawingBufferSize&&n.faint!==!1){d.setFromMatrixPosition(I.matrixWorld);let T=.5*Math.abs(I.projectionMatrix.elements[5])*(x.getRenderTarget()?.height||x.getDrawingBufferSize(m).y);for(let F of vi)F.visible&&!F.isolaOccluded&&Hx(F,d,T)&&(F.isolaOccluded=!0,A.push(F))}if(Q?.solid)for(let{mesh:T,drift:F}of a())T.visible&&!T.isolaOccluded&&T.geometry.boundingBox&&Q.hides(b.local(T,F))&&(T.isolaOccluded=!0,A.push(T));w(p,!0)},e.onAfterShadows=function(){v(),w(p),r&&r.apply(this,arguments)},e.onAfterRender=function(){y&&y.apply(this,arguments),p=Math.max(0,p-1),w(p)},()=>{v(),p=0,w(0)}}function Kc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=a.length-1,c=new(n>65535?Uint32Array:Uint16Array)(n),l=[],h=(u,A)=>{for(let{bytes:i,size:f}of o)for(let d=0,m=u*f,p=A*f;d<f;d++)if(i[m+d]!==i[p+d])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:f,size:d}of o)for(let m=u*d,p=m+d;m<p;m++)A=Math.imul(A^f[m],16777619);let i=(A^A>>>15)&s;for(;a[i]>=0&&!h(u,l[a[i]]);)i=i+1&s;a[i]<0&&(a[i]=l.length,l.push(u)),c[u]=a[i]}if(l.length>n*.9)return e;for(let[u,A]of t){let i=new A.array.constructor(l.length*A.itemSize);l.forEach((f,d)=>i.set(A.array.subarray(f*A.itemSize,(f+1)*A.itemSize),d*A.itemSize)),e.setAttribute(u,new Le(i,A.itemSize,A.normalized))}return e.setIndex(new Le(c,1)),e}var xi=-3.52,dm=.812,Yc=.28,Nx=.015,{abs:Px,floor:hm,max:Gx,min:mm,round:pm}=Math;function Ox(e){let t=vt.x[0]+.12,n=vt.x[1]-.12,o=mm(xi-vt.z[0],vt.z[1]-xi)-.12,a=pm((n-t)/Yc),s=pm((o-.06)/Yc),c=new j,l=[],h=[],u=[0,1].map(()=>new Float32Array((a+1)*(s+1)).fill(1/0));for(let[A,i]of e)for(let f=0;f<A.count;f++){c.fromBufferAttribute(A,f).applyMatrix4(i);let d=Px(c.z-xi),m=hm((c.x-t)/Yc),p=hm((d-.06)/Yc),g=c.y+dm*d,B=u[c.z>xi?1:0];for(let b of[m,m+1])for(let v of[p,p+1])b>=0&&b<=a&&v>=0&&v<=s&&(B[v*(a+1)+b]=mm(B[v*(a+1)+b],g))}return u.forEach((A,i)=>{let f=l.length/3,d=0;for(let m of A)m<1/0&&(d=Gx(d,m));if(d)for(let m=0;m<=s;m++)for(let p=0;p<=a;p++){let g=A[m*(a+1)+p],B=.06+(o-.06)*m/s;if(l.push(t+(n-t)*p/a,(g<1/0?g:d-.25)-dm*B-Nx,xi+(i?B:-B)),p&&m){let b=f+m*(a+1)+p;h.push(b,b-1,b-a-1,b-1,b-a-2,b-a-1)}}}),{pos:l,index:h}}function gm(e,t,n){let o=new Ze().copy(n.matrixWorld).invert(),a=[];e.traverse(u=>{let A=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([i,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:c}=Ox(a);if(!c.length)return null;let l=new et;l.setAttribute("position",new ze(s,3)),l.setAttribute("normal",new ze(s.map((u,A)=>A%3===1?1:0),3)),l.setIndex(c);let h=new Me(l,new ht({color:3809557,side:at}));return h.name="The boards under the tiles",h.userData.houseWarp=h.userData.keepPainted=!0,n.add(h),h}var Wx=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:a,z:s},constant:c})=>o*(o>0?t.x:n.x)+a*(a>0?t.y:n.y)+s*(s>0?t.z:n.z)+c>=1e-6),K0=128,wm=2400,vm=2;function Ux(e,t=wm){let n=e.geometry,o=n?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var qx=new Ze;function xm(e,t,n,o=e.geometry.attributes.position,a=null){let s=(a?qx.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,c=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,h=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,i=[];for(let f=0;f<c;f+=K0*3){let d=new dt,{min:m,max:p}=d;for(let g=f,B=Math.min(c,f+K0*3);g<B;g++){let b=(t?t[g]:g)*h+u,v=l[b]*A,w=l[b+1]*A,E=l[b+2]*A,r=s[0]*v+s[4]*w+s[8]*E+s[12],y=s[1]*v+s[5]*w+s[9]*E+s[13],x=s[2]*v+s[6]*w+s[10]*E+s[14];r<m.x&&(m.x=r),r>p.x&&(p.x=r),y<m.y&&(m.y=y),y>p.y&&(p.y=y),x<m.z&&(m.z=x),x>p.z&&(p.z=x)}i.push(d.expandByScalar(n))}return i}function Em(){let e=[],t=new WeakSet,n=[],o={};function a(i,f=.02,d=!1){if(t.has(i)||!Ux(i,d||i.userData.houseWarp?1:wm))return null;t.add(i),i.updateWorldMatrix(!0,!1);let m=i.geometry,p=new Map,g=i.matrixWorld.clone(),B=d?.isMatrix4?n.find(v=>v.equals(d))||n[n.push(d.clone())-1]:null;for(let v of new Set([m.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(w=>w.index)])){if(v===void 0||v&&!v.array)continue;let w=xm(i,v?v.array:null,f,void 0,B),E=new dt;for(let r of w)E.union(r),B&&(r.room=!0,r.slack=Math.max(0,f-.02));p.set(v||o,{boxes:w,all:E,bytes:v?v.array.BYTES_PER_ELEMENT:1,count:v?v.count:m.attributes.position.count})}let b={mesh:i,g:m,at:g,levels:p,runs:[],stray:f,indoors:!!d,frame:B,house:!!i.userData.houseWarp,own:i.onBeforeRender!==La.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...p.values()].map(v=>v.boxes.length))};return e.push(b),b}function s(i,f=null){let d=e.find(B=>B.mesh===i),m=i.userData.lod,p=i.geometry.attributes.position;if(!d||!m||!d.at.equals(i.matrixWorld))return;let g=f?{array:f,itemSize:3,count:f.length/3}:p;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let B of[m.near,m.far,...(m.fine||[]).map(b=>b.index)])if(B?.array&&!d.levels.has(B)){let b=xm(i,B.array,d.stray,g,d.frame),v=new dt;for(let w of b)v.union(w),d.frame&&(w.room=!0,w.slack=Math.max(0,d.stray-.02));d.levels.set(B,{boxes:b,all:v,bytes:B.array.BYTES_PER_ELEMENT,count:B.count}),b.length>d.most&&(d.most=b.length,d.runs.length=0)}}}function c(i,f,{whole:d,ranges:m,boxes:p,levels:g},B){let b=e.find(E=>E.mesh===i);if(!b||!b.frame||b.own||!b.levels.has(i.geometry.index))return!1;let v=[],w=new dt;for(let E=0;E<p.length;E+=6){let r=new dt;r.min.fromArray(p,E),r.max.fromArray(p,E+3),r.expandByScalar(b.stray),r.room=!0,r.slack=Math.max(0,b.stray-.02),v.push(r),w.union(r)}return b.levels.set(f,{boxes:v,all:w,bytes:f.array.BYTES_PER_ELEMENT,count:d,ranges:m,levels:g,errors:B}),v.length>b.most&&(b.most=v.length,b.runs.length=0),i.geometry.setIndex(f),i.geometry.setDrawRange(0,d),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function h(i,f,d,m,p=null,g=0){let{mesh:B,g:b,at:v}=i,w=B.geometry===b?i.levels.get(b.index||o):null;if(!w||!B.frustumCulled||!v.equals(B.matrixWorld))return null;let{count:E}=w,r=i.runs[f]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},y=Math.max(0,b.drawRange.start),x=Math.min(E,y+b.drawRange.count),C=p?p.grain:0;return g&&r.sight===g&&r.level===w&&r.block===m&&r.grain===C&&r.from===y&&r.upto===x?r.said:(r.sight=g,r.level=w,r.block=m,r.grain=C,r.from=y,r.upto=x,r.said=u(i,w,r,d,m,p,y,x))}function u(i,f,d,m,p,g,B,b){let{boxes:v,bytes:w}=f;if(d.count=d.drawn=0,!m.intersectsBox(f.all))return d;let E=Wx(m,f.all);if(p?.apart?.(f.all)&&(p=null),i.own)return v.some(I=>(E||m.intersectsBox(I))&&!(p&&p.hides(I)))?null:l;if(f.ranges){let{ranges:I,levels:M,errors:Q}=f,k=0,z=-1;for(let S=0;S<v.length;S++){let R=v[S];if(!(E||m.intersectsBox(R))||p&&p.hides(R))continue;let _=0;if(g){let L=Math.max(R.min.x-g.x,0,g.x-R.max.x),D=Math.max(R.min.y-g.y,0,g.y-R.max.y),N=Math.max(R.min.z-g.z,0,g.z-R.max.z),P=Math.sqrt(L*L+D*D+N*N)*g.grain;for(;_<Q.length&&Q[_]<=P;)_++}let T=I[(S*M+_)*2],F=I[(S*M+_)*2+1];F&&(T===z?d.counts[k-1]+=F:(d.starts[k]=T*w,d.counts[k++]=F),z=T+F,d.drawn+=F)}return d.count=k,d}let r=K0*3,y=0,x=-vm-2,C=0;for(let I=Math.floor(B/r),M=Math.min(v.length,Math.ceil(b/r));I<M;I++){if(!(E||m.intersectsBox(v[I]))||p&&p.hides(v[I]))continue;let Q=Math.max(B,I*r),k=Math.min(b,(I+1)*r);y&&I-x<=vm+1?d.counts[y-1]+=k-C:(d.starts[y]=Q*w,d.counts[y++]=k-Q),x=I,C=k}d.count=y;for(let I=0;I<y;I++)d.drawn+=d.counts[I];return d}return{add:a,boxesNow:i=>e.find(d=>d.mesh===i&&!d.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(f=>f.mesh===i),levelsOf:s,graded:c,pass:h,bodies:e}}var ym={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function jc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(ym[e.name])return ym[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Vx=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,Y0=new Map,bm=(e,t)=>{e&&t&&e!==t&&Y0.set(e,t)};function Bm(e,t){let n=[],o=0;for(let a=0;a<e.length;a+=3){let s=e[a],c=e[a+1],l=e[a+2];t(s)+t(c)+t(l)>=0?(e[o++]=s,e[o++]=c,e[o++]=l):n.push(s,c,l)}return e.set(n,o),o}function Im(e,t,{FrontSide:n,DoubleSide:o}){let a=e.onBeforeRender,s=e.onAfterRender;t.userData.under=o,e.userData.early=!0,e.onBeforeRender=function(c,l,h,...u){a.call(this,c,l,h,...u),t.side=h.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...c){t.side=n,s.apply(this,c)}}function Cm(e,t,n){let o=new e.Vector3,a=new e.Vector3,s=new Map,c=n.onBeforeRender;n.onBeforeRender=function(u,A,i,f){c.call(this,u,A,i,f),o.setFromMatrixPosition(i.matrixWorld),s.clear()};let l=u=>{let A=s.get(u);if(A===void 0){let i=u.boundingSphere||u.geometry.boundingSphere;A=i?Vx(o,a.copy(i.center).applyMatrix4(u.matrixWorld),i.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,Y0.has(u)&&(A=Math.max(A,l(Y0.get(u))*1.0001+.001)),s.set(u,A)}return A},h=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let i=l(u.object),f=l(A.object);return i===f?u.material.id-A.material.id||u.id-A.id:i<f?-1:1};return t.setOpaqueSort(h),h}var{abs:Jc,atan2:Xc,ceil:Sm,cos:j0,floor:yi,max:Is,min:Kx,PI:J0,sin:X0,sqrt:Mm}=Math,$c=(e,t)=>Mm(e*e+t*t),Ko=300,Lr=.5,Yx=84,wi=Sm(Yx/Lr),jx=.06,Jx=.1,$0=.06,Xx=0;function Rm(e,t=.02){let{N:n,x0:o,z0:a,cw:s,ch:c,h:l}=e,h=new Float32Array(Ko*wi),u=new Float32Array(Ko),A=NaN,i=0,f=0,d=0,m=2*J0/Ko,p=0,g=!0,B=0,b=(r,y)=>{let x=yi((r-o)/s-.5),C=yi((y-a)/c-.5);if(x<0||C<0||x>=n-1||C>=n-1)return-9;let I=C*n+x;return Kx(l[I],l[I+1],l[I+n],l[I+n+1])};function v(r){if(!(r.y<t-.2))return!1;if(Jc(r.x-A)+Jc(r.y-i)+Jc(r.z-f)<$0)return!0;A=r.x,i=r.y,f=r.z,B=++Xx;let y=o+n*s,x=a+n*c;if(p=yi($c(Is(o-A,0,A-y),Is(a-f,0,f-x))/Lr)*Lr,g=p<4,d=-J0,m=2*J0/Ko,!g){let C=Xc((a+x)/2-f,(o+y)/2-A),I=j0(C),M=X0(C),Q=0;for(let k of[o-A,y-A])for(let z of[a-f,x-f])Q=Is(Q,Jc(Xc(I*z-M*k,I*k+M*z)));d=C-Q,m=2*Q/(Ko-1)}for(let C=0;C<Ko;C++){let I=j0(d+C*m),M=X0(d+C*m),Q=-1/0,k=!0;u[C]=0;for(let z=0,S=C*wi;z<wi;z++,S++){let R=b(A+I*(p+(z+.5)*Lr),f+M*(p+(z+.5)*Lr));R<t+jx?(Q=-1/0,k=!1):(Q=Is(Q,(R-Jx-i)/(p+(z+1)*Lr)),k&&g&&(u[C]=p+(z+1)*Lr)),h[S]=Q}}return!0}function w(r){return r.bank>>1!==B&&(r.bank=B*2+(E(r)?1:0)),(r.bank&1)===1}function E({min:r,max:y}){let x=Is(r.x-A,0,A-y.x),C=Is(r.z-f,0,f-y.z),I=$c(x,C)-$0,M=yi((I-p)/Lr)-2;if(M<0||M>=wi)return!1;let Q=(r.x+y.x)/2-A,k=(r.z+y.z)/2-f,z=Xc(k,Q),S=$c(y.x-r.x,y.z-r.z)/2,R=$c(Q,k);if(R<2*S)return!1;let _=S/Mm(R*R-S*S),T=R+S,F=(y.y-i+$0)/I,L=g?z-d:Xc(X0(z-d-m*Ko/2),j0(z-d-m*Ko/2))+m*Ko/2,D=yi((L-_)/m)-1,N=Sm((L+_)/m)+1;if(!g&&(D<0||N>=Ko))return!1;for(let P=D;P<=N;P++){let H=(P%Ko+Ko)%Ko;if(!(h[H*wi+M]>F)||u[H]&&T>u[H]-1)return!1}return!0}return{from:v,hides:w}}var Qm=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],$x=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Zx=[7,4,9,9,4,11,4,0,11,11,0,13],Zc=[Qm,$x,Zx];function km(e,t){let n=0,o=e.length*16;for(;n<o;){let a=n+o>>1;e[a>>4]>t?o=a:n=a+1}return n*3}function Tm(e,t,n){let o=e.index.array,a=o.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let s=new Uint32Array(a),c=new Float32Array(a);for(let f=0;f<a;f++){let d=f*48,m=o[d];for(let g=1;g<48;g++)if(o[d+g]!==m+Qm[g])return null;let p=Math.min(4095,Math.max(0,t(m)*4096|0));s[f]=p<<16|f}s.sort();for(let f=0;f<a;f++)c[f]=t(o[(s[f]&65535)*48]);let l=km(c,n),h=l/48,u=[],A=0;for(let f of Zc)u.push(A),A+=h*f.length;let i=new o.constructor(A);for(let f=0;f<h;f++){let d=o[(s[f]&65535)*48];Zc.forEach((m,p)=>{for(let g=0;g<m.length;g++)i[u[p]+f*m.length+g]=d+m[g]})}return e.setIndex(new e.index.constructor(i,1)),{split:l,seeds:c,at:u}}function Z0(e,{split:t,seeds:n,at:o},a,s,c){let l=km(n,a)/48,h=c?2:Math.min(2,Math.floor(s)),u=Zc[h].length,A=h<2&&l*48===t?Math.floor(l*(s-h)):0;e.setDrawRange(o[h]+A*u,(l-A)*u+(A?A*Zc[h+1].length:0))}function Dm(e,t){let n=e.index.array,o=n.length/3,a=new Float32Array(o);for(let A=0;A<o;A++)a[A]=t(n[A*3]);let s=4096,c=new Uint32Array(s+1),l=A=>Math.min(s-1,Math.max(0,A*s|0));for(let A=0;A<o;A++)c[l(a[A])+1]++;for(let A=0;A<s;A++)c[A+1]+=c[A];let h=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let i=c[l(a[A])]++;h[i*3]=n[A*3],h[i*3+1]=n[A*3+1],h[i*3+2]=n[A*3+2],u[i]=a[A]}return e.setIndex(new Le(h,1)),u}var _m=(e,t)=>{let n=0,o=e.length;for(;n<o;){let a=n+o>>1;e[a]>t?o=a:n=a+1}return n*3},Cs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function zm({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:a=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},c=null,l=null,h=e,u=n,A=null,i=0;function f(p,g,B=!1){let b=p.geometry.index.count;if(A=B?Tm(p.geometry,g,e):null,l=A?null:Dm(p.geometry,g),c=p,d(h,u),A){let v=null,w=p.geometry;p.onBeforeShadow=()=>{v={...w.drawRange},Z0(w,A,h,1,!0)},p.onAfterShadow=()=>{v&&w.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(p.geometry.drawRange.count/b*100).toFixed(0)} %`)}function d(p,g,B=!1){s.uLeafKeep.value=p,s.uLeafScale.value=g,A?Z0(c.geometry,A,p,i,B):c&&c.geometry.setDrawRange(0,_m(l,p))}function m(p,g=0){if(i=a?Cs(10,17,p)+Cs(18,30,p):Cs(Math.max(10,.017*g),Math.max(18,.034*g),p)+Cs(Math.max(28,.049*g),Math.max(52,.096*g),p),a){let B=Cs(a.from,a.to,p);h=e+(a.keep-e)*B,u=Math.min(Math.sqrt(.76/h),n)}return h}return{uniforms:s,attach:f,update:m,main:()=>d(h,u),mirror:()=>d(Math.min(t,h*(t/e)),a?u:o,!0),keep:e}}function Lm({near:e=1,far:t=.3,from:n=40,to:o=90}){let a=[];function s(l,h){let u=Dm(l.geometry,h);l.geometry.computeBoundingSphere(),a.push({o:l,seeds:u})}function c(l){for(let{o:h,seeds:u}of a){let A=h.geometry.boundingSphere.center.clone().applyMatrix4(h.matrixWorld),i=Math.hypot(l.position.x-A.x,l.position.z-A.z)-h.geometry.boundingSphere.radius*h.getWorldScale(new j).x;h.geometry.setDrawRange(0,_m(u,e+(t-e)*Cs(n,o,i)))}}return{attach:s,update:c}}var Fm=!1;function dr(e){Fm||(Fm=!0,so({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Hm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Nm(e){addEventListener("error",()=>{Hm()&&dr("The island could not load.")}),addEventListener("unhandledrejection",()=>{Hm()&&dr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),dr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Pm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var el=8;function Gm({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let a=Array.from({length:el},()=>new pt(0,0,-1e4,0)),s={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new pt(1,1,-1,-1)}},c=-1e9,l=NaN,h=NaN,u=()=>{for(let i of a)i.set(0,0,-1e4,0);c=-1e9};function A(i,f){if(s.uPartNow.value=f,Math.hypot(i.x-l,i.z-h)>2.5&&u(),l=i.x,h=i.z,i.y-e(i.x,i.z)>2.6)a[0].w=0;else{if(f-c>t&&a[0].w>0&&Math.hypot(i.x-a[1].x,i.z-a[1].y)>.05){for(let m=el-1;m>1;m--)a[m].copy(a[m-1]);a[1].set(i.x,i.z,f,1),c=f}a[0].set(i.x,i.z,f,1)}let d=s.uPartBox.value;d.set(1e9,1e9,-1e9,-1e9);for(let m of a)m.w>0&&f-m.z<o&&(d.x=Math.min(d.x,m.x-n),d.y=Math.min(d.y,m.y-n),d.z=Math.max(d.z,m.x+n),d.w=Math.max(d.w,m.y+n))}return{uniforms:s,update:A,clear:u,on:s.uPartOn}}var tl=(e=.7,t=1.5)=>`
uniform vec4 uPart[${el}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${el-1}; i++) {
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
`;var Vt=1,ol=2.2,e5=e=>Math.pow(ol/Math.max(e,ol),1.45),t5={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},Om={desk:1800,phone:1e3},o5=e=>t5[e].map(([t,n],o,a)=>{let s=o?a[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Om[e]*e5(s))}});function Wm(e,t,n,o=320){let a=new Uint16Array(o*o*2),s=qs.toHalfFloat;for(let l=0,h=0;l<o;l++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,i=e.y+(l+.5)/o*e.w,f=t(A,i);a[h++]=s(f),a[h++]=s(f>.02?Math.max(-.5,Math.min(1,n(A,i))):-.5)}let c=new Ro(a,o,o,kn,Fo);return c.magFilter=c.minFilter=Gt,c.generateMipmaps=!1,c.needsUpdate=!0,c.name="turf-map",c}var n5=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Vt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${ol.toFixed(1)}/max(d,${ol.toFixed(1)}),1.45);
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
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

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.0,.62,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach));
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),mix(.45,1.,thick)); c+=vec3(.100,.085,.016)*t*t*(.5+.5*h.y); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.62,.56,.06)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=c*sceneTurfLight(lit)*sceneTurfTint(lit);
}
`,r5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function a5(e,t,n,o,a,s){let c=n.at(-1).to,l=Math.floor((e.x-c)/Vt),h=Math.floor((e.x+c)/Vt),u=Math.floor((e.z-c)/Vt),A=Math.floor((e.z+c)/Vt),i=[];for(let f=l;f<=h;f++)for(let d=u;d<=A;d++){let m=f*Vt,p=d*Vt,g=o(m,p),B=a(m,p);if(B<g)continue;let b=Math.max(m-e.x,0,e.x-m-Vt),v=Math.max(p-e.z,0,e.z-p-Vt),w=Math.max(g-e.y,0,e.y-B),E=Math.hypot(b,w,v);E>=c||t&&!t.every(({normal:r,constant:y})=>r.x*(m+(r.x>0?Vt+.2:-.2))+r.y*(r.y>0?B+.35:g)+r.z*(p+(r.z>0?Vt+.2:-.2))+y>0)||i.push({x:m,z:p,d:E,level:n.findIndex(r=>E<r.to)})}i.sort((f,d)=>f.d-d.d);for(let f of i)s(f);return i.length}function Um(e,t,n,o){t.uTurf.value=n;let a=o5(e),s=new Ut,c=new Ze,l=new Ao,h=new _e;s.name="fine_turf";let u=new gt({side:at,defines:{SHADE_AT_POINTS:1},vertexShader:Dr+ir+tl()+fi+th+n5,fragmentShader:r5,uniforms:{...t,uMost:{value:Om[e]},uReach:{value:a.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,i=qs.fromHalfFloat,f=new Map,d=(E,r)=>Math.round(E/Vt)*4096+Math.round(r/Vt);{let E=n.image.data;for(let r=0;r<A;r++)for(let y=0;y<A;y++){let x=(r*A+y)*2,C=i(E[x]);if(i(E[x+1])<=0||C<.05)continue;let I=o.x+(y+.5)/A*o.z,M=o.y+(r+.5)/A*o.w,Q=d(Math.floor(I/Vt)*Vt,Math.floor(M/Vt)*Vt),k=f.get(Q);k?(k[0]=Math.min(k[0],C),k[1]=Math.max(k[1],C)):f.set(Q,[C,C])}}let m=(E,r)=>f.get(d(E,r))?.[0]??1,p=(E,r)=>f.get(d(E,r))?.[1]??0,g=a.map(E=>{let r=new Na,y=[],x=[],C=Math.ceil(Math.PI*((E.to/Vt+1.5)**2-Math.max(0,E.from/Vt-1)**2));for(let Q=0;Q<E.pairs;Q++){let k=Q/(E.pairs-1);y.push(k,-1,0,k,1,0),Q&&(x.push(Q*2-2,Q*2-1,Q*2),Q<E.pairs-1&&x.push(Q*2-1,Q*2+1,Q*2))}r.setAttribute("position",new ze(y,3)),r.setIndex(x);let I=new OA(new Float32Array(C*4),4,!1,E.blades);I.setUsage(za),r.setAttribute("aSquare",I),r.instanceCount=0;let M=new Me(r,u);return M.name="fine_turf",M.frustumCulled=M.castShadow=M.matrixAutoUpdate=!1,M.raycast=()=>{},M.renderOrder=-1,M.layers.set(oa),s.add(M),{m:M,g:r,squares:I,most:C,count:0,blades:E.blades}}),B=()=>{for(let E of g)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)},b=new Map,v=(E,r)=>{let y=d(E,r),x=b.get(y);return x||b.set(y,x=new dt(new j(E-.15,m(E,r)-.05,r-.15),new j(E+Vt+.15,p(E,r)+.5,r+Vt+.15))),x},w={group:s,levels:a,material:u,on:!0,squares:0,update(E,r){if(s.visible=w.on&&E.position.y<24,!!s.visible){E.layers.enable(oa),E.updateMatrixWorld(),l.setFromProjectionMatrix(c.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),r.getDrawingBufferSize(h),u.uniforms.uPx.value=2/(E.projectionMatrix.elements[5]*h.y);for(let y of g)y.count=0;w.squares=a5(E.position,l.planes,a,m,p,({x:y,z:x,level:C})=>{let I=g[C];if(I.count>=I.most)return;let M=Math.sin(y*12.9898+x*78.233)*43758.5453;I.squares.array.set([y,x,M-Math.floor(M),I.blades],I.count++*4)}),B()}},cut(E){if(!(!E||!s.visible)){w.squares=0;for(let r of g){let y=r.squares.array,x=0;for(let C=0;C<r.count;C++){let I=C*4;E.hides(v(y[I],y[I+1]))||(x!==C&&y.copyWithin(x*4,I,I+4),x++)}r.count=x,w.squares+=x}B()}}};return w}var s5=2.823529411764706,i5=2,c5=130,ef=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function qm(e,t,n=0,o=65536){let{nb:a,cnt:s,pat:c,root:l,phase:h,pos:u,hf:A,col:i}=e,f=new Uint32Array(a+1),d=new Map,m=new Map;for(let E=0;E<a;E++)f[E+1]=f[E]+s[E];let p=E=>c[E]*16+s[E],g=(E,r)=>(E+512)*1024+r+512,B=E=>[l[E*3]*1,l[E*3+2]*.68];for(let E=0;E<a;E++)if(h[E]<t){let[r,y]=B(E),x=g(Math.floor(r/256),Math.floor(y/256)),C=d.get(x);C||d.set(x,C=[]),C.push(E),C=m.get(p(E)),C||m.set(p(E),C=[]),C.push(E)}let b=new Float32Array(a);for(let E=0;E<a;E++)if(h[E]<t){let r=255;for(let y=f[E];y<f[E+1];y++)r=Math.min(r,A[y*4]);b[E]=r*s5}let v=(E,r,y)=>{let x=l[E*3+1]*.033,C=Math.floor(r/256),I=Math.floor(y/256),M=0,Q=0;for(let k=C-1;k<=C+1;k++)for(let z=I-1;z<=I+1;z++)for(let S of d.get(g(k,z))||[]){if(b[S]>600)continue;let R=l[S*3]*1-r,_=l[S*3+2]*.68-y,T=1/(R*R+_*_+900);M+=T*(l[S*3+1]*.033-b[S]),Q+=T}return Q?x-M/Q:0},w=0;for(let E=0;E<a;E++){if(h[E]<t||h[E]>=o)continue;let[r,y]=B(E),x=ef(n+E),C=ef(n+E+1540483477),I=x*6.283185307179586,M=380+380*C,Q=r+M*Math.cos(I),k=y+M*Math.sin(I),z=p(E),S=-1,R=1/0,_=Math.floor(Q/256),T=Math.floor(k/256),F=v(E,r,y);if(F>c5)continue;for(let W=0;W<=3&&(W-1)*256<R;W++)for(let U=_-W;U<=_+W;U++)for(let q=T-W;q<=T+W;q++)if(Math.max(Math.abs(U-_),Math.abs(q-T))===W)for(let V of d.get(g(U,q))||[]){if(p(V)!==z)continue;let O=Math.hypot(l[V*3]*1-Q,l[V*3+2]*.68-k)+i5*Math.abs(b[V]-F);O<R&&(R=O,S=V)}if(S<0){let W=m.get(z);if(!W)continue;S=W[Math.floor(C*W.length)]}let L=(ef(n+E+461845907)-.5)*.9,D=Math.cos(L),N=Math.sin(L),P=f[E]*4,H=f[S]*4,G=s[E]*4;for(let W=0;W<G;W+=4){let U=u[H+W],q=u[H+W+2];u[P+W]=Math.round(D*U+N*q),u[P+W+1]=u[H+W+1],u[P+W+2]=Math.round(D*q-N*U),A[P+W]=A[H+W],i[P+W]=i[H+W],i[P+W+1]=i[H+W+1],i[P+W+2]=i[H+W+2]}w++}return w}var rf="ISOLA_meadow_codec",l5=843271497,of=11,nl=1<<of,Vm=1<<23,rl=64,nf=rl+88,f5=0,A5=1,u5=11,d5=12,h5=13,m5=14,p5=24,Jm=32,Xm=Jm+128,$m=Xm+64,Zm=$m+48,Km=Zm+8;var Ym=e=>e>>>1^-(e&1),g5=255/720,ep=8192,af=32768,v5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function al(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function il(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function sl(e,t,n,o,a){let s=il(e,t,n,a),c=n-.5-s*o,l=n+.5-s*o,h=c>e[t]?c:e[t],u=l<e[t+1]?l:e[t+1];return h<u?(e[t]=h,e[t+1]=u,!0):(e[t]=c,e[t+1]=l,!1)}var x5=(e,t)=>e>>t&1&&e>>t+1===0;function tf(e,t,n,o,a,s,c){let l=new Float64Array(2),h=!1;for(let u=0;u<n;u++){if(x5(c,u))continue;if(!h){al(l,0,e[(t+u)*4+o]),h=!0;continue}let A=e[(t+u)*4+o],i=il(l,0,A,s),f=Math.round(i*a+l[0]),d=Math.round(i*a+l[1]);if(A!==f&&(A!==d||d===f)||!sl(l,0,A,a,s))return 0}return 1}function y5(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let a=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(a|=1<<s);return a}function w5(e,t,n,o){let{nb:a,cnt:s,pat:c,root:l}=n,h=0,u=0,A=0;for(let f=0;f<a;f++){let d=s[f]=e.res(f5,8,s[f]);c[f]=e.res(A5+(d<9?d:9),0,c[f]),h=l[f*3]=e.res(u5,h,l[f*3]),u=l[f*3+1]=e.res(d5,u,l[f*3+1]),A=l[f*3+2]=e.res(h5,A,l[f*3+2])}let i=new Uint32Array(a+1);for(let f=0;f<a;f++)i[f+1]=i[f]+s[f];jm(e,n,o,i,!0),t&&jm(t,n,o,i,!1)}function jm(e,t,n,o,a){let{nb:s,cnt:c,pat:l,phase:h,pos:u,hf:A,col:i}=t,f=e.enc,d=n.w,m=n.cw,p=n.cs,g=[n.step[0],n.step[2],n.step[1]],B=g.map(I=>1/I),b=new Float64Array(24),v=new Float64Array(32),w=new Float64Array(6),E=new Float64Array(3),r=[];for(let I of Object.keys(d)){let M=new Float64Array(256);d[I].forEach((Q,k)=>{Q&&Q.forEach((z,S)=>z.forEach((R,_)=>{M[(k*4+S)*8+_]=R}))}),r[I]=M}let y=128,x=128,C=128;for(let I=0;I<s;I++){if(h[I]<ep!==a)continue;let M=o[I],Q=c[I],k=l[I],z=k===0&&Q===8?0:1,S=r[k],R=m[k],_=e.res(m5+(Q<9?Q:9),3,f?y5(A,M,Q):0),T=e.res(p5+z,5,f?tf(u,M,Q,0,g[0],B[0],_)|tf(u,M,Q,1,g[1],B[1],_)<<1|tf(u,M,Q,2,g[2],B[2],_)<<2:0),F=0,L=0,D=0,N=!1;for(let G=0;G<Q;G++){let W=(M+G)*4,U=_>>G&1,q=U&&_>>G+1===0,V=Jm+(z*8+(G<7?G:7))*8;if(q)u[W]=e.res(V+6,-F,u[W]),u[W+2]=e.res(V+6,-D,u[W+2]),u[W+1]=e.res(V+6,-L,u[W+1]);else{if(G===0)E[0]=0,E[1]=0,E[2]=0;else if(S){let ne=b[0],te=b[1],oe=b[2],Z=G*32;for(let $=1;$<G;$++){let de=v[$*4],me=v[$*4+1],ie=v[$*4+2],ye=S[Z+$-1],he=S[Z+8+$-1];ne+=ye*de-he*ie,oe+=ye*ie+he*de,te+=S[Z+16+$-1]*me+S[Z+24+$-1]*v[$*4+3]}E[0]=ne,E[1]=te,E[2]=oe}else E[0]=b[(G-1)*3],E[1]=b[(G-1)*3+1],E[2]=b[(G-1)*3+2];for(let ne=0;ne<3;ne++){let te=W+ne;if(N&&T>>ne&1){let oe=g[ne],Z=e.res(V+3+ne,il(w,ne*2,E[ne],B[ne]),f?il(w,ne*2,u[te],B[ne]):0),$=Z*oe+w[ne*2],de=Z*oe+w[ne*2+1],me=Math.round($),ie=Math.round(de);if(me===ie)u[te]=me;else{let ye=(me+.5-$)/(de-$),he=ye<0?0:ye>=1?7:Math.floor(ye*8);u[te]=me+e.res(Zm+he,0,u[te]-me)}}else u[te]=e.res(V+ne,Math.round(E[ne]),u[te])}}let O=u[W],X=u[W+1],ee=u[W+2];if(b[G*3]=O,b[G*3+1]=X,b[G*3+2]=ee,G){let ne=O-b[0],te=ee-b[2];v[G*4]=ne,v[G*4+1]=X-b[1],v[G*4+2]=te,v[G*4+3]=Math.sqrt(ne*ne+te*te)}U&&(F+=O,L+=X,D+=ee),!q&&(N?(T&1&&sl(w,0,O,g[0],B[0]),T&2&&sl(w,2,X,g[1],B[1]),T&4&&sl(w,4,ee,g[2],B[2])):(al(w,0,O),al(w,2,X),al(w,4,ee),N=!0))}let P=-1;for(let G=0;G<Q;G++){let W=(M+G)*4,U=_>>G&1,q=Xm+(z*8+(G<7?G:7))*4,V;if(U&&P>=0)V=e.res(q,P,A[W]);else{let O=-1,X=-1;for(let ne=G-1;ne>=0;ne--){let te=A[(M+ne)*4];if(te>0&&te<255){O=ne;break}X<0&&(X=ne)}let ee=O>=0?1:2;if(O<0&&(O=X),O>=0){let ne=Math.round(A[(M+O)*4]+g5*(b[G*3+1]-b[O*3+1]));ne=ne<0?0:ne>255?255:ne,V=e.res(q+ee,ne,A[W])}else V=e.res(q+3,0,A[W])}A[W]=V,U&&P<0&&(P=V)}let H=M*4;for(let G=0;G<Q;G++){let W=(M+G)*4,U=z*8+(G<7?G:7),q=$m+U*3,V=R&&R[G],O,X,ee;if(G===0)O=x,X=y,ee=C;else if(V){let de=i[H],me=i[H+1],ie=i[H+2],ye=V[0],he=V[1],Ce=V[2];X=de+ye[G-1],O=me+he[G-1],ee=ie+Ce[G-1];for(let Be=1;Be<G;Be++){let Se=H+Be*4;X+=ye[Be-1]*(i[Se]-de),O+=he[Be-1]*(i[Se+1]-me),ee+=Ce[Be-1]*(i[Se+2]-ie)}}else X=i[W-4],O=i[W-3],ee=i[W-2];let ne=e.res(q+1,Math.round(O),i[W+1]),te=ne-O,oe=p[U],Z=e.res(q,Math.round(X+oe[0]*te),i[W]),$=e.res(q+2,Math.round(ee+oe[1]*te),i[W+2]);i[W]=Z,i[W+1]=ne,i[W+2]=$,G===0&&(y=Z,x=ne,C=$)}}}function tp(e){let t=0,n=()=>{let c=0,l=0,h;do h=e[t++],c+=(h&127)*2**l,l+=7;while(h&128);return c},o=new Uint32Array(Km*nf),a=new Uint8Array(Km*nl),s=n();for(let c=0;c<s;c++){let l=n(),h=n(),u=0,A=0;for(let i=0;i<h;i++){u+=n();let f=n();o[l*nf+u]=f|A<<16,a.fill(u,l*nl+A,l*nl+A+f),A+=f}}return{fc:o,lut:a}}var cl=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,a=o&nl-1,s=this.lut[t<<of|a],c=this.fc[t*nf+s];if(o=(c&65535)*(o>>>of)+a-(c>>>16),o<Vm){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Vm)}if(this.x=o,s<rl)return n+Ym(s);let l=s-rl,h=l>>2;return n+Ym(((4|l&3)<<h|this.raw(h))+rl-4)}};function op(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==l5)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return a.body=8+o,a}function E5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function np(e,t,n,o,a,s=!1){let c=E5(n.nb,n.nv);for(let l=0;l<n.nb;l++)c.phase[l]=v5(n.b0+l);return w5(new cl(e,o.rans,o.bits),a?new cl(e,a.rans,a.bits):null,c,t),s&&!a&&qm(c,ep,n.b0,s===!0?65536:s),b5(c)}var rp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function b5(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),a=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let c=0;c<t;c++)n[c*4]=e.root[c*3],n[c*4+1]=e.root[c*3+1],n[c*4+2]=e.root[c*3+2],o[c*2]=e.phase[c],a[c*4]=e.cnt[c],s[c*4]=e.pat[c];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:a.buffer,pattern:s.buffer}}function sf(e,t,n,o){let a=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,c={rans:a.subarray(s,s+o.aRans),bits:a.subarray(s+o.aRans,s+o.aRans+o.aBits)},l=null;if(n){let h=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:h.subarray(o.b,o.b+o.bRans),bits:h.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:c,b:l}}function cf(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function B5(e){let t={},n=[];for(let[o,[a,s,c]]of Object.entries(rp)){let l=a*s,h=c==="b",u=new Uint8Array((h?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:h}),t[o]=u.buffer}return{views:t,put(o,a){let s=e.segments[o];for(let{name:c,dst:l,stride:h,blade:u}of n)l.set(new Uint8Array(a[c]),(u?s.b0:s.v0)*h)}}}var ap=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function I5(e,t,{workerUrl:n,workers:o=4,twins:a=!1}={}){let s=op(e),c=s.segments,l=Math.min(c.length,o),h=B5(s),u=async()=>{let i=tp(cf(s,e));for(let[f,d]of c.entries()){await new Promise(g=>setTimeout(g,0));let{a:m,b:p}=sf(s,e,t,d);h.put(f,np(i,s.params,d,m,p,a))}return{header:s,views:h.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((i,f)=>{let d=0,m=0,p=g=>{if(d>=c.length)return;let B=d++,{a:b,b:v}=sf(s,e,t,c[B]),w={i:B,seg:c[B],params:s.params,twins:a,a:ap(b),b:ap(v)};g.tables||(w.tables=cf(s,e).slice(),g.tables=!0),g.postMessage(w,[w.a.rans.buffer,w.a.bits.buffer,...w.b?[w.b.rans.buffer,w.b.bits.buffer]:[],...w.tables?[w.tables.buffer]:[]])};for(let g=0;g<l;g++){let B=new Worker(n,{type:"module"});B.onmessage=({data:b})=>{if(b.error){f(new Error("meadow worker: "+b.error));return}try{h.put(b.i,b.views)}catch(v){f(v);return}++m===c.length?i():p(B)},B.onerror=b=>f(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(B),p(B)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of A)i.terminate()}return{header:s,views:h.views}}var ll=class{constructor(t,n){this.name=rf,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[rf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let a=performance.now();return I5(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-a,s))})),this.decoded.then(o=>o.views[n.stream])):null}};async function sp(e,t,n,o){let a=new Uint32Array(e.count+1),s=new Uint16Array(e.count),c=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let h=e.getX(l);a[l+1]=a[l]+h,s[l]=Math.round(t.getX(l)*65535),(!n||s[l]<32768||s[l]===65535)&&(c+=h)}return{fileStart:a,bph:s,capacity:c}}async function ip(e,t,n,o,a=!1){let s=e.position,c=e.color,l=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!c?.normalized||!l?.normalized||s.itemSize!==3||c.itemSize!==3||l.itemSize!==4||s.data?.stride!==4||c.data?.stride!==4||s.offset||c.offset||l.isInterleavedBufferAttribute||s.count!==c.count||s.count!==l.count||!(s.array instanceof Int16Array&&c.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let h=s.array,u=c.array,A=l.array,i=t.length-1,f=t[i],d=a||f===s.count,m=d?h:new Int16Array(3*f),p=d?u:new Uint8Array(4*f);function g(B,b){let v=3*t[B],w=4*t[B];for(let E=B;E<b;E++){let r=4*t[E+1];for(let y=4*n[E];w<r;y+=4)m[v++]=h[y],m[v++]=h[y+1],m[v++]=h[y+2],p[w++]=u[y],p[w++]=u[y+1],p[w++]=u[y+2],p[w++]=A[y]}}for(let B=0;B<i;B+=8192)B&&await o(),g(B,Math.min(B+8192,i));return{position:new Le(m.subarray(0,3*f),3,!0),paint(B,b,v){let w=new GA(p.subarray(4*b,4*v),4);B.setAttribute("color",new jn(w,3,0,!0)),B.setAttribute("_height4",new jn(w,1,3,!0))}}}var C5=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:a,transfer:s}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(a,s)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},S5=0,cp=2,M5=1,lp=2,R5=0,Q5=1,k5=10,T5=0,up=9,dp=15,hp=16,mp=22,pp=37,gp=43,vp=76,xp=83,yp=97,wp=100,Ep=103,bp=109,Bp=165,Ip=166,D5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Ei=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},rb=new Uint8Array([0]),Bo=[171,75,84,88,32,50,48,187,13,10,26,10];function fp(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function _5(e){let t=new Uint8Array(e.buffer,e.byteOffset,Bo.length);if(t[0]!==Bo[0]||t[1]!==Bo[1]||t[2]!==Bo[2]||t[3]!==Bo[3]||t[4]!==Bo[4]||t[5]!==Bo[5]||t[6]!==Bo[6]||t[7]!==Bo[7]||t[8]!==Bo[8]||t[9]!==Bo[9]||t[10]!==Bo[10]||t[11]!==Bo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new D5,o=17*Uint32Array.BYTES_PER_ELEMENT,a=new Ei(e,Bo.length,o,!0);n.vkFormat=a._nextUint32(),n.typeSize=a._nextUint32(),n.pixelWidth=a._nextUint32(),n.pixelHeight=a._nextUint32(),n.pixelDepth=a._nextUint32(),n.layerCount=a._nextUint32(),n.faceCount=a._nextUint32();let s=a._nextUint32();n.supercompressionScheme=a._nextUint32();let c=a._nextUint32(),l=a._nextUint32(),h=a._nextUint32(),u=a._nextUint32(),A=a._nextUint64(),i=a._nextUint64(),f=new Ei(e,Bo.length+o,3*s*8,!0);for(let _=0;_<s;_++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let d=new Ei(e,c,l,!0),m={vendorId:d._skip(4)._nextUint16(),descriptorType:d._nextUint16(),versionNumber:d._nextUint16(),descriptorBlockSize:d._nextUint16(),colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},p=(m.descriptorBlockSize/4-6)/4;for(let _=0;_<p;_++){let T={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&T.channelType?(T.sampleLower=d._nextInt32(),T.sampleUpper=d._nextInt32()):(T.sampleLower=d._nextUint32(),T.sampleUpper=d._nextUint32()),m.samples[_]=T}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(m);let g=new Ei(e,h,u,!0);for(;g._offset<u;){let _=g._nextUint32(),T=g._scan(_),F=fp(T),L=g._scan(_-T.byteLength);n.keyValue[F]=F.match(/^ktx/i)?fp(L):L,g._offset%4&&g._skip(4-g._offset%4)}if(i<=0)return n;let B=new Ei(e,A,i,!0),b=B._nextUint16(),v=B._nextUint16(),w=B._nextUint32(),E=B._nextUint32(),r=B._nextUint32(),y=B._nextUint32(),x=[];for(let _=0;_<s;_++)x.push({imageFlags:B._nextUint32(),rgbSliceByteOffset:B._nextUint32(),rgbSliceByteLength:B._nextUint32(),alphaSliceByteOffset:B._nextUint32(),alphaSliceByteLength:B._nextUint32()});let C=A+B._offset,I=C+w,M=I+E,Q=M+r,k=new Uint8Array(e.buffer,e.byteOffset+C,w),z=new Uint8Array(e.buffer,e.byteOffset+I,E),S=new Uint8Array(e.buffer,e.byteOffset+M,r),R=new Uint8Array(e.buffer,e.byteOffset+Q,y);return n.globalData={endpointCount:b,selectorCount:v,imageDescs:x,endpointsData:k,selectorsData:z,tablesData:S,extendedData:R},n}var lf,hr,pf,ff={env:{emscripten_notify_memory_growth:function(e){pf=new Uint8Array(hr.exports.memory.buffer)}}},z5=class{init(){return lf||(lf=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Ap).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,ff)).then(this._init):WebAssembly.instantiate(Buffer.from(Ap,"base64"),ff).then(this._init),lf)}_init(e){hr=e.instance,ff.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!hr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=hr.exports.malloc(n);pf.set(e,o),t=t||Number(hr.exports.ZSTD_findDecompressedSize(o,n));let a=hr.exports.malloc(t),s=hr.exports.ZSTD_decompress(a,t,o,n),c=pf.slice(a,a+s);return hr.exports.free(o),hr.exports.free(a),c}},Ap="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Af=new WeakMap,uf=0,df,pa=class bi extends jA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new C5,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Vi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Vi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let a=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,a]).then(([s,c])=>{let l=bi.BasisWorker.toString(),h=["/* constants */","let _EngineFormat = "+JSON.stringify(bi.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(bi.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(bi.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([h])),this.transcoderBinary=c,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),uf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),uf++}return this.transcoderPending}load(t,n,o,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let s=new Vi(this.manager);s.setResponseType("arraybuffer"),s.setWithCredentials(this.withCredentials),s.load(t,c=>{if(Af.has(c))return Af.get(c).promise.then(n).catch(a);this._createTexture(c).then(l=>n?n(l):null).catch(a)},o,a)}_createTextureFrom(t,n){let{faces:o,width:a,height:s,format:c,type:l,error:h,dfdFlags:u}=t;if(l==="error")return Promise.reject(h);let A;if(n.faceCount===6)A=new KA(o,c,po);else{let i=o[0].mipmaps;A=n.layerCount>1?new VA(i,a,s,n.layerCount,c,po):new Kl(i,a,s,c,po)}return A.minFilter=o[0].mipmaps.length===1?Gt:Ni,A.magFilter=Gt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Cp(n),A.premultiplyAlpha=!!(u&M5),A}async _createTexture(t,n={}){let o=_5(new Uint8Array(t));if(o.vkFormat!==T5)return F5(o);let a=n,s=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,o));return Af.set(t,{promise:s}),s}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),uf--,this}};pa.BasisFormat={ETC1S:0,UASTC_4x4:1};pa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};pa.EngineFormat={RGBAFormat:Ho,RGBA_ASTC_4x4_Format:MA,RGBA_BPTC_Format:RA,RGBA_ETC2_EAC_Format:SA,RGBA_PVRTC_4BPPV1_Format:BA,RGBA_S3TC_DXT5_Format:EA,RGB_ETC1_Format:IA,RGB_ETC2_Format:CA,RGB_PVRTC_4BPPV1_Format:bA,RGBA_S3TC_DXT1_Format:wA};pa.BasisWorker=function(){let e,t,n,o=_EngineFormat,a=_TranscoderFormat,s=_BasisFormat;self.addEventListener("message",function(m){let p=m.data;switch(p.type){case"init":e=p.config,c(p.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:g,buffers:B,width:b,height:v,hasAlpha:w,format:E,dfdFlags:r}=l(p.buffer);self.postMessage({type:"transcode",id:p.id,faces:g,width:b,height:v,hasAlpha:w,format:E,dfdFlags:r},B)}catch(g){console.error(g),self.postMessage({type:"error",id:p.id,error:g.message})}});break}});function c(m){t=new Promise(p=>{n={wasmBinary:m,onRuntimeInitialized:p},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(m){let p=new n.KTX2File(new Uint8Array(m));function g(){p.close(),p.delete()}if(!p.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let B=p.isUASTC()?s.UASTC_4x4:s.ETC1S,b=p.getWidth(),v=p.getHeight(),w=p.getLayers()||1,E=p.getLevels(),r=p.getFaces(),y=p.getHasAlpha(),x=p.getDFDFlags(),{transcoderFormat:C,engineFormat:I}=i(B,b,v,y);if(!b||!v||!E)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");let M=[],Q=[];for(let k=0;k<r;k++){let z=[];for(let S=0;S<E;S++){let R=[],_,T;for(let L=0;L<w;L++){let D=p.getImageLevelInfo(S,L,k);k===0&&S===0&&L===0&&(D.origWidth%4!==0||D.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(_=D.origWidth,T=D.origHeight):(_=D.width,T=D.height);let N=new Uint8Array(p.getImageTranscodedSizeInBytes(S,L,0,C));if(!p.transcodeImage(N,S,L,k,C,0,-1,-1))throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");R.push(N)}let F=d(R);z.push({data:F,width:_,height:T}),Q.push(F.buffer)}M.push({mipmaps:z,width:b,height:v,format:I})}return g(),{faces:M,buffers:Q,width:b,height:v,hasAlpha:y,format:I,dfdFlags:x}}let h=[{if:"astcSupported",basisFormat:[s.UASTC_4x4],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.BC1,a.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[s.ETC1S,s.UASTC_4x4],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=h.sort(function(m,p){return m.priorityETC1S-p.priorityETC1S}),A=h.sort(function(m,p){return m.priorityUASTC-p.priorityUASTC});function i(m,p,g,B){let b,v,w=m===s.ETC1S?u:A;for(let E=0;E<w.length;E++){let r=w[E];if(e[r.if]&&r.basisFormat.includes(m)&&!(B&&r.transcoderFormat.length<2)&&!(r.needsPowerOfTwo&&!(f(p)&&f(g))))return b=r.transcoderFormat[B?1:0],v=r.engineFormat[B?1:0],{transcoderFormat:b,engineFormat:v}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=a.RGBA32,v=o.RGBAFormat,{transcoderFormat:b,engineFormat:v}}function f(m){return m<=2?!0:(m&m-1)===0&&m!==0}function d(m){if(m.length===1)return m[0];let p=0;for(let b=0;b<m.length;b++){let v=m[b];p+=v.byteLength}let g=new Uint8Array(p),B=0;for(let b=0;b<m.length;b++){let v=m[b];g.set(v,B),B+=v.byteLength}return g}};var L5=new Set([Ho,kn,_a]),hf={[bp]:Ho,[yp]:Ho,[pp]:Ho,[gp]:Ho,[Ep]:kn,[xp]:kn,[hp]:kn,[mp]:kn,[wp]:_a,[vp]:_a,[dp]:_a,[up]:_a,[Ip]:ql,[Bp]:ql},mf={[bp]:Yr,[yp]:Fo,[pp]:po,[gp]:po,[Ep]:Yr,[xp]:Fo,[hp]:po,[mp]:po,[wp]:Yr,[vp]:Fo,[dp]:po,[up]:po,[Ip]:po,[Bp]:po};async function F5(e){let{vkFormat:t}=e;if(hf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===cp&&(df||(df=new Promise(async s=>{let c=new z5;await c.init(),s(c)})),n=await df);let o=[];for(let s=0;s<e.levels.length;s++){let c=Math.max(1,e.pixelWidth>>s),l=Math.max(1,e.pixelHeight>>s),h=e.pixelDepth?Math.max(1,e.pixelDepth>>s):0,u=e.levels[s],A;if(e.supercompressionScheme===S5)A=u.levelData;else if(e.supercompressionScheme===cp)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let i;mf[t]===Yr?i=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):mf[t]===Fo?i=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):i=A,o.push({data:i,width:c,height:l,depth:h})}let a;if(L5.has(hf[t]))a=e.pixelDepth===0?new Ro(o[0].data,e.pixelWidth,e.pixelHeight):new _A(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");a=new Kl(o,e.pixelWidth,e.pixelHeight)}return a.mipmaps=o,a.type=mf[t],a.format=hf[t],a.colorSpace=Cp(e),a.needsUpdate=!0,Promise.resolve(a)}function Cp(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Q5?t.transferFunction===lp?Eo:QA:t.colorPrimaries===k5?t.transferFunction===lp?kA:TA:t.colorPrimaries===R5?Er:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Er)}var Fr=e=>+(e/1048576).toFixed(1),fl="isola-visit";function Sp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function H5(e){let t=new Set,n=0,o={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let s=a.geometry,c=0;for(let h of Object.values(s.attributes)){let u=h.isInterleavedBufferAttribute?h.data:h;t.has(u)||(t.add(u),c+=(h.isInterleavedBufferAttribute?u.stride*u.count:h.count*h.itemSize)*Sp(h))}s.index&&!t.has(s.index)&&(t.add(s.index),c+=s.index.count*Sp(s.index)),n+=c;let l=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";o[l]=(o[l]||0)+c}),{bytes:n,by:o}}function N5(e,t=[]){let n=new Set,o=0,a=[],s=c=>{if(!c||!c.isTexture||c.isRenderTargetTexture||n.has(c)||!c.image)return;n.add(c);let l=c.image,h=l.width||0,u=l.height||0;if(!h||!u)return;let A=h*u*(c.isCompressedTexture?1:4)*(c.generateMipmaps||c.isCompressedTexture&&c.mipmaps&&c.mipmaps.length>1?4/3:1);o+=A,a.push({name:c.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:h,h:u,mb:Fr(A)})};e.traverse(c=>{let l=c.material?[].concat(c.material):[];for(let h of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(h[u]);if(h.uniforms)for(let u of Object.values(h.uniforms))s(u&&u.value)}});for(let c of t)s(c);return a.sort((c,l)=>l.mb-c.mb),{bytes:o,list:a}}function Mp(e){let{renderer:t,scene:n}=e,o=[],a=!1,s=null;try{let A=localStorage.getItem(fl);(A==="loading"||A==="ready")&&(s="died while "+A),localStorage.setItem(fl,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(fl,"left")}catch{}});let c=null,l=-1e9,h=(A=!0)=>{let i=performance.now();(A||!c||i-l>1e4)&&(c={geo:H5(n),tex:N5(n,e.extraTextures||[])},l=i);let{geo:f,tex:d}=c,m=(e.targets?e.targets():[]).map(r=>({...r,mb:Fr(r.w*r.h*r.bpp)})),p=+m.reduce((r,y)=>r+y.mb,0).toFixed(1),g=o.slice().sort((r,y)=>r-y),B=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,b=performance.memory?Fr(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},w=r=>v[r]===void 0?null:Math.round(v[r]-v.t0),E=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[E.width,E.height],css:[innerWidth,innerHeight],geometryMB:Fr(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((r,y)=>y[1]-r[1]).slice(0,12).map(([r,y])=>[r,Fr(y)])),texturesMB:Fr(d.bytes),textures:d.list.slice(0,12),targetsMB:p,targets:m,totalMB:+(Fr(f.bytes)+Fr(d.bytes)+p+(b||0)).toFixed(0),heapMB:b,frame:B,programs:(t.info.programs||[]).length,load:{fetched:w("fetched"),parsed:w("parsed"),meadow:w("meadow"),visited:w("visited"),ready:w("ready"),meadowFetched:w("meadowFetched"),meadowReady:w("meadowReady")},ready:a,lastVisit:s}};window.STATS=()=>h(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let i=h(!1),f=i.tier||{};u.textContent=[`${i.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){a=!0;try{localStorage.setItem(fl,"ready")}catch{}},snapshot:h}}function Rp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function s(d){let p=d.geometry.attributes.position;d.updateWorldMatrix(!0,!1);let g=new j,B=new dt().setFromObject(d),b={N:112,x0:B.min.x,z0:B.min.z,cw:(B.max.x-B.min.x)/112,ch:(B.max.z-B.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<p.count;v++){g.fromBufferAttribute(p,v).applyMatrix4(d.matrixWorld);let w=Math.min(111,Math.max(0,Math.floor((g.x-b.x0)/b.cw))),r=Math.min(111,Math.max(0,Math.floor((g.z-b.z0)/b.ch)))*112+w;g.y>b.h[r]&&(b.h[r]=g.y)}for(let v=0;v<6;v++){let w=b.h.slice();for(let E=0;E<112;E++)for(let r=0;r<112;r++){let y=E*112+r;if(w[y]>-1e8)continue;let x=-1e9;for(let[C,I]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=r+C,Q=E+I;if(M<0||Q<0||M>=112||Q>=112)continue;let k=w[Q*112+M];k>x&&(x=k)}x>-1e8&&(b.h[y]=x)}}for(let v=0;v<12544;v++)b.h[v]<-1e8&&(b.h[v]=0);a.grid=b}function c(d,m){let p=a.grid;if(!p)return 0;let g=(d-p.x0)/p.cw-.5,B=(m-p.z0)/p.ch-.5;if(g<-1||B<-1||g>p.N||B>p.N)return 0;let b=Math.min(p.N-2,Math.max(0,Math.floor(g))),v=Math.min(p.N-2,Math.max(0,Math.floor(B))),w=Math.min(1,Math.max(0,g-b)),E=Math.min(1,Math.max(0,B-v)),r=p.h,y=p.N,x=r[v*y+b]*(1-w)+r[v*y+b+1]*w,C=r[(v+1)*y+b]*(1-w)+r[(v+1)*y+b+1]*w;return x*(1-E)+C*E}let l=new j,h=new j;function u(d,m,p){d.updateWorldMatrix(!0,!1),d.geometry.computeBoundingBox();let g=new j;d.matrixWorld.decompose(new j,new oo,g);let B=d.geometry.boundingBox.clone();B.min.x-=m/g.x,B.max.x+=m/g.x,B.min.y-=m/g.y,B.max.y+=m/g.y,B.min.z-=m/g.z,B.max.z+=m/g.z,a.boxes.push({mat:d.matrixWorld.clone(),inv:d.matrixWorld.clone().invert(),bb:B,tag:p})}function A(d,m){d.updateWorldMatrix(!0,!1);let p=d.geometry.attributes.position,g=new j,B=[],b=0,v=0,w=-1e9;for(let k=0;k<p.count;k+=Math.max(1,Math.floor(p.count/2e3)))g.fromBufferAttribute(p,k).applyMatrix4(d.matrixWorld),B.push([g.x,g.z]),b+=g.x,v+=g.z,w=Math.max(w,g.y);b/=B.length,v/=B.length;let E=0,r=0,y=0;for(let[k,z]of B)E+=(k-b)**2,r+=(k-b)*(z-v),y+=(z-v)**2;let x=.5*Math.atan2(2*r,E-y),C=Math.cos(x),I=Math.sin(x),M=1e9,Q=-1e9;for(let[k,z]of B){let S=(k-b)*C+(z-v)*I;M=Math.min(M,S),Q=Math.max(Q,S)}a.lines.push({ax:b+C*M,az:v+I*M,bx:b+C*Q,bz:v+I*Q,r:m,top:w+m})}function i(d,m){let p=d.dot(m);p<0&&d.addScaledVector(m,-p)}function f(d){let m=e.position;for(let B of a.boxes){if(l.copy(m).applyMatrix4(B.inv),!B.bb.containsPoint(l))continue;let b=[l.x-B.bb.min.x,B.bb.max.x-l.x,1/0,B.bb.max.y-l.y,l.z-B.bb.min.z,B.bb.max.z-l.z],v=0;for(let w=1;w<6;w++)b[w]<b[v]&&(v=w);v===0?l.x=B.bb.min.x:v===1?l.x=B.bb.max.x:v===3?l.y=B.bb.max.y:v===4?l.z=B.bb.min.z:l.z=B.bb.max.z,m.copy(l.applyMatrix4(B.mat)),d&&(h.set(v===0?-1:v===1?1:0,v===3?1:0,v===4?-1:v===5?1:0).transformDirection(B.mat),i(d,h))}for(let B of a.lines){if(m.y>B.top)continue;let b=B.bx-B.ax,v=B.bz-B.az,w=b*b+v*v||1,E=Math.min(1,Math.max(0,((m.x-B.ax)*b+(m.z-B.az)*v)/w)),r=m.x-(B.ax+E*b),y=m.z-(B.az+E*v),x=Math.hypot(r,y);if(x<B.r){let C=B.r/Math.max(x,1e-4);m.x=B.ax+E*b+r*C,m.z=B.az+E*v+y*C,d&&x>1e-4&&i(d,h.set(r/x,0,y/x))}}let p=a.trunk;if(p&&m.y<p.top){let B=m.x-p.x,b=m.z-p.z,v=Math.hypot(B,b);if(v<p.r){let w=p.r/Math.max(v,1e-4);m.x=p.x+B*w,m.z=p.z+b*w,d&&v>1e-4&&i(d,h.set(B/v,0,b/v))}}let g=Math.max(1.2,c(m.x,m.z)+a.eye);m.y<g&&(m.y=g,d&&d.y<0&&(d.y=0))}return{COLLIDE:a,groundY:c,registerBox:u,registerLine:A,buildGroundGrid:s,collideCamera:f}}function Qp({camera:e,controls:t,canvas:n,hud:o,stickEl:a,turnEl:s,collideCamera:c,fov0:l,touchFirst:h,onHeroKey:u,groundY:A=null,locked:i=()=>!1}){let f=o,d=0,m={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function p(){let T=new j;e.getWorldDirection(T),m.pitch=Math.asin(Tt.clamp(T.y,-1,1)),m.yaw=Math.atan2(-T.x,-T.z),m.roll=0,m.vel.set(0,0,0),m.lookX=m.lookY=0}let g={f:0,r:0},B=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),B=!0,f.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let v=T=>{T.pointerId===m.dragId&&(m.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",T=>{if(!(i()||!m.on||T.button>1)&&(T.pointerType==="touch"&&b(),!m.drag)){m.drag=!0,m.dragId=T.pointerId,m.lastX=T.clientX,m.lastY=T.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(T.pointerId)}catch{}}}),addEventListener("pointermove",T=>{if(i()||!m.on||!m.drag||T.pointerId!==m.dragId)return;let F=T.pointerType==="touch"?.003:.0016,L=D=>Math.max(-150,Math.min(150,D));m.lookX-=L(T.clientX-m.lastX)*F,m.lookY-=L(T.clientY-m.lastY)*F,m.lastX=T.clientX,m.lastY=T.clientY}),addEventListener("pointerup",v),addEventListener("pointercancel",v),n.addEventListener("lostpointercapture",v),n.addEventListener("contextmenu",T=>{T.preventDefault(),m.drag&&v({pointerId:m.dragId})});let w=a.querySelector(".knob"),E={id:-1,cx:0,cy:0,R:40};function r(T){let F=T.clientX-E.cx,L=T.clientY-E.cy,D=Math.hypot(F,L),N=Math.min(D/E.R,1),P=D>0?F/D:0,H=D>0?L/D:0,G=N<.12?0:(N-.12)/.88;g.r=P*G,g.f=-H*G,w.style.transform=`translate(${(P*N*E.R).toFixed(1)}px, ${(H*N*E.R).toFixed(1)}px)`}function y(T){T&&T.pointerId!==E.id||(E.id=-1,g.f=g.r=0,a.classList.remove("live"),w.style.transform="")}a.addEventListener("pointerdown",T=>{if(i()||E.id>=0)return;b();let F=a.getBoundingClientRect();E.cx=F.left+F.width/2,E.cy=F.top+F.height/2,E.id=T.pointerId,a.classList.add("live");try{a.setPointerCapture(T.pointerId)}catch{}r(T),T.preventDefault()}),a.addEventListener("pointermove",T=>{T.pointerId===E.id&&r(T)}),a.addEventListener("pointerup",y),a.addEventListener("pointercancel",y),a.addEventListener("lostpointercapture",y),h&&b();function x(T){if(i())return;let L=T>0&&Math.abs(m.lookX)+Math.abs(m.lookY)<1e-7&&!_()?1:1-Math.exp(-T*14),D=m.lookX*L,N=m.lookY*L;m.lookX-=D,m.lookY-=N,m.yaw+=D,m.pitch=Tt.clamp(m.pitch+N,-1.25,1.25);let P=m.yaw,H=m.pitch,G=Math.cos(H),W=m.ground&&m.ground.update(e.position,T),U=!!(W&&W.walk),q=U?k.set(-Math.sin(P),0,-Math.cos(P)):k.set(-Math.sin(P)*G,Math.sin(H),-Math.cos(P)*G),V=z.set(Math.cos(P),0,-Math.sin(P)),O=S.set(0,0,0);M.w&&O.add(q),M.s&&O.sub(q),M.d&&O.add(V),M.a&&O.sub(V),(g.f||g.r)&&O.addScaledVector(q,g.f).addScaledVector(V,g.r);let X=O.lengthSq()>0,ee=A?A(e.position.x,e.position.z):0,ne=ee>.15?1-Math.min(1,Math.max(0,(e.position.y-ee-6)/14)):0,te=W?W.speed:18,oe=te+(Math.min(te,9)-te)*ne;if(X){let $=O.length();O.multiplyScalar(oe*Math.min($,1)/$)}let Z=X?4:6;if(X&&(d+=T,d>=.65&&f.classList.add("used")),m.vel.lerp(O,1-Math.exp(-T*Z)),!X&&m.vel.lengthSq()<1e-4&&m.vel.set(0,0,0),e.position.addScaledVector(m.vel,T),U)m.ground.constrain(e.position,m.vel,T);else{e.position.y<1.2&&(e.position.y=1.2,m.vel.y<0&&(m.vel.y=0));let $=e.position.x-14.5,de=e.position.z,me=Math.hypot($,de);me>300&&(e.position.x=14.5+$*300/me,e.position.z=de*300/me)}m.roll=0,e.rotation.set(H,P,0,"YXZ"),U||c(m.vel),t.target.copy(e.position).addScaledVector(q,60)}let C=new Set(["w","a","s","d"]);function I(T){return T instanceof Element&&!!T.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",T=>{if(i()||T.repeat||T.isComposing||T.metaKey||T.ctrlKey||T.altKey||I(T.target))return;let F=T.key.toLowerCase();if(F==="h"){m.ground?.guiding||u();return}C.has(F)&&(M[F]=!0,f.querySelector(`[data-key="${F}"]`).classList.add("held"),T.preventDefault())}),addEventListener("keyup",T=>{let F=T.key.toLowerCase();C.has(F)&&(M[F]=!1,f.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function Q(){for(let T in M)M[T]=!1;f.querySelectorAll(".held").forEach(T=>T.classList.remove("held")),m.drag=!1,document.body.classList.remove("dragging"),m.lookX=m.lookY=0,m.vel.set(0,0,0),y()}addEventListener("blur",Q),addEventListener("focusin",T=>{I(T.target)&&Q()}),addEventListener("visibilitychange",()=>{document.hidden&&Q()});let k=new j,z=new j,S=new j;function R(T){if(i()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(k),k.y=0,k.lengthSq()<1e-6))return;k.normalize(),z.set(-k.z,0,k.x);let F=Math.max(t.getDistance(),8)*.2*T;S.set(0,0,0),M.w&&S.addScaledVector(k,F),M.s&&S.addScaledVector(k,-F),M.d&&S.addScaledVector(z,F),M.a&&S.addScaledVector(z,-F),e.position.add(S),t.target.add(S);let L=t.target.x-14.5,D=t.target.z,N=Math.hypot(L,D);if(N>260){let P=260/N,H=new j(L*(P-1),0,D*(P-1));t.target.add(H),e.position.add(H)}}function _(){return M.w||M.a||M.s||M.d||!!(g.f||g.r)||m.drag||m.vel.lengthSq()>1e-4||Math.abs(m.lookX)+Math.abs(m.lookY)>1e-4}return{FLY:m,MOVE:g,KEYS:M,syncFromCamera:p,fly:x,walk:R,releaseMovement:Q,enableTouch:b,active:_,get touchActive(){return B}}}function kp({renderer:e,q:t,touchFirst:n,dev:o,knobs:a,mirrorTarget:s,onDprChange:c,light:l=!1,hooks:h={}}){let u=n||t.get("tier")==="phone"||l;u&&(a.shadow=2048),o&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let A=S=>Math.min(S,l?1:u?1.5:2),i=A(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,d=f(),m=u?2e6:42e5,p=S=>{let R=innerWidth*innerHeight*S*S;return R>m?S*Math.sqrt(m/R):S},g={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},B=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,p(d)),c()}function v(S){d=S,b()}let w,E=!1;function r(){clearTimeout(w),E=!1,w=setTimeout(()=>{E=innerWidth>0&&innerHeight>0},100)}function y(){return E?(E=!1,b(),!0):!1}function x(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=A(devicePixelRatio),d=Math.min(f(),B),r(),x()},{once:!0})}x();function C(S){let R=[];if(S.dpr!==void 0){if(S.dpr>=d)return null;let _=B;B=S.dpr,v(Math.min(d,B)),R.push(()=>{B=_,v(Math.min(f(),B))})}if(S.mirror){let _=s();if(!_)return null;let T=_.width;_.setSize(S.mirror,S.mirror),R.push(()=>_.setSize(T,T))}if(S.shadow){let _=a.shadow;a.shadow=Math.min(a.shadow||4096,S.shadow),R.push(()=>{a.shadow=_})}if(S.mirrorHalf){let _=a.mirrorHalf;a.mirrorHalf=!0,R.push(()=>{a.mirrorHalf=_})}if(S.shadowHold){let _=a.shadowHold;a.shadowHold=!0,R.push(()=>{a.shadowHold=_})}if(S.kuwHalf&&h.kuwHalf){let _=h.kuwHalf(!0);R.push(()=>h.kuwHalf(_))}if(S.samples!==void 0&&h.samples){let _=h.samples(S.samples);R.push(()=>h.samples(_))}if(S.bladeNear!==void 0&&h.bladeNear){let _=h.bladeNear(S.bladeNear);R.push(()=>h.bladeNear(_))}return g.applied.push(S),console.info("tier: "+JSON.stringify(S)+" (late frames)"),()=>{for(let _ of R)_();g.applied.splice(g.applied.lastIndexOf(S),1),console.info("tier: back from "+JSON.stringify(S))}}let I=2e3,M=1e4;function Q(S){return S.sort((R,_)=>R-_),S[Math.floor(S.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let S=[],R=0,_=performance.now(),T=F=>{let L=F-_;_=F,L>0&&L<200&&(S.push(L),R+=L),R>=I&&S.length>=30&&(g.period=Math.min(g.period,Q(S)),S.length=0,R=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(T)};requestAnimationFrame(F=>{_=F,requestAnimationFrame(T)})}function k(S,R,_=20){if(S>=200||(g.dts.push(S),g.span+=S,g.span<I||g.dts.length<30))return;let T=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,Q(T));let F=Math.max(1.5*g.period,_),L=0;for(let N of T)N>F&&L++;if(g.late=L/T.length,g.late>.2){if(g.calm=0,R-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let N=g.step++,P=C(g.ladder[N]);if(P){g.undo.push({i:N,undo:P}),g.lastDown=R;break}}return}g.calm=g.late<.02?g.calm+I:0;let D=g.undo[g.undo.length-1];g.calm<M||!D||(g.ups[D.i]||0)>=2||(g.undo.pop(),D.undo(),g.step=D.i,g.ups[D.i]=(g.ups[D.i]||0)+1,g.calm=0,g.lastStepUp=R)}return{memory:u,light:l,TIER:g,get dpr(){return d},fitDpr:p,applyDpr:v,tierApply:C,tierStep:k,wholeLadder:()=>{for(let S of g.ladder)C(S);g.step=g.ladder.length},requestResize:r,resizeForFrame:y,get resizePending(){return E}}}function gf(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Tp(e){let n=new Uint8Array(131072),o=30263;function a(i,f){let d=new Float32Array(i*f);for(let m=0;m<d.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,d[m]=o/4294967296-.5;return(m,p)=>{let g=m*i/256,B=p*f/256,b=Math.floor(g),v=Math.floor(B),w=g-b,E=B-v,r=y=>d[y*i+b]*(1-w)+d[y*i+(b+1)%i]*w;return r(v)*(1-E)+r((v+1)%f)*E}}let s=a(256,256),c=a(108,132),l=a(36,95),h=a(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let f=0;f<256;f++){let d=2*(i*256+f),m=l(f,i);n[d]=u(.54*s(f,i)+.67*c(f,i)+.38*m),n[d+1]=u(1.08*h(f,i)+.46*m)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function Dp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Br(2,2,{minFilter:Gt,magFilter:Gt,colorSpace:Eo,samples:t});o.depthTexture=new Wi(2,2),o.depthTexture.type=yA;let a=new Fa,s=new HA(-1,1,1,-1,0,1),c=new gt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Tp(Ke)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new _e(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Me(new No(2,2),c));let l=n,h,u;function A(){let x=l?Gt:Yn,C={type:Fo,minFilter:x,magFilter:x,depthBuffer:!1,generateMipmaps:!1};h?.dispose(),u?.dispose(),h=new Br(2,2,{...C,minFilter:Yn,magFilter:Yn}),u=new Br(2,2,C)}A();let i=new gt({glslVersion:Vl,uniforms:{tA:{value:null},uStep:{value:new _e}},vertexShader:`varying vec2 vUv;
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
      }`}),f=new gt({glslVersion:Vl,uniforms:{tA:{value:null},uStep:{value:new _e}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),d=new Fa,m=new Fa;d.add(new Me(new No(2,2),i)),m.add(new Me(new No(2,2),f));let p=(()=>{let x=e.getContext();return!!(x.getExtension("EXT_color_buffer_float")||x.getExtension("EXT_color_buffer_half_float"))})();p||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function g(){let x=e.getPixelRatio(),C=Math.floor(innerWidth*x),I=Math.floor(innerHeight*x);o.setSize(C,I);let M=l?.5:1;h.setSize(Math.ceil(C*M),Math.ceil(I*M)),u.setSize(h.width,h.height),c.uniforms.tDepth.value=o.depthTexture,c.uniforms.uRes.value.set(C,I)}g();function B(x,C,I){c.uniforms.uNear.value=C.near,c.uniforms.uFar.value=C.far,e.setRenderTarget(o),e.render(x,C);let M=p&&!I.kuwLoop&&c.uniforms.uRadius.value===4&&c.uniforms.uMix.value>.001;if(M){let z=i.uniforms;z.tA.value=o.texture,z.uStep.value.set(1/o.width,0),e.setRenderTarget(h),e.render(d,s),f.uniforms.tA.value=h.texture,f.uniforms.uStep.value.set(0,1/h.height),e.setRenderTarget(u),e.render(m,s),c.uniforms.tBox.value=u.texture}let Q=c.defines,k=c.uniforms.uCel.value>.001?1:0;(Q.FAST!==+M||Q.CEL!==k)&&(Q.FAST=+M,Q.CEL=k,c.needsUpdate=!0),e.setRenderTarget(null),e.render(a,s)}async function b(x,C,I=null,M=[]){let Q=e.getRenderTarget(),k=x.fog;try{e.setRenderTarget(o);let z=I?e.compileAsync(v(I),C,x):e.compileAsync(x,C),S=null;try{x.fog=null,S=M.length&&e.compileAsync(v(M),C,x)}finally{x.fog=k}let R=p&&Promise.all([d,m].map(T=>e.compileAsync(T,s)));e.setRenderTarget(null),c.defines.FAST=+p;let _=e.compileAsync(a,s);await Promise.all([z,S,R,_])}finally{e.setRenderTarget(Q)}}let v=x=>({traverse:C=>x.forEach(C),traverseVisible(){}});function w(x,C,I){let M=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(v([x]),I,C)}finally{e.setRenderTarget(M)}}function E(x){o.samples!==x&&(o.samples=x,o.dispose())}function r(x){l!==!!x&&(l=!!x,A(),g())}return{material:c,resize:g,render:B,prepare:b,prepareOne:w,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:h.width,h:h.height,bpp:16}],setSamples:E,setKuwaharaHalf:r,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function Al(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function _p(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),a=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,a);return s<=8?1:1-Al(8,32,s)*(1-Al(.06,.16,(t.y-.02)/s))}function zp(e,t,n,o){let a=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!a?.data||!s||t.y>10||t.y<.5)return n;let{width:c,height:l,data:h}=a,u=(t.x-s.x)*c/s.z-1,A=(t.z-s.y)*l/s.w-1;if(!(u>=-.5&&A>=-.5&&u<c-1&&A<l-1))return n;let i=Math.max(0,u),f=Math.max(0,A),d=Math.floor(i),m=Math.floor(f),p=i-d,g=f-m,B=4*(d+m*c)+3,b=B+4*c,v=h[B]+(h[B+4]-h[B])*p,w=h[b]+(h[b+4]-h[b])*p,E=8-(v+(w-v)*g)*(16/255),r=Al(2.9,6.3,E)*(1-Al(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*r}var Bi=class e extends Me{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Gi;let o=this,a=n.color!==void 0?new lt(n.color):new lt(8355711),s=n.textureWidth||512,c=n.textureHeight||512,l=n.clipBias||0,h=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Oi,i=new j,f=new j,d=new j,m=new Ze,p=new j(0,0,-1),g=new pt,B=new j,b=new j,v=new pt,w=new Ze,E=new Ze,r=this.camera,y=new Br(s,c,{samples:u,type:Fo}),x=new Ze;this.projectionInverse=x,n.soft&&(y.texture.generateMipmaps=!0,y.texture.minFilter=Ni,y.depthTexture=new Wi(s,c));let C=new gt({name:h.name!==void 0?h.name:"unspecified",uniforms:FA.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});C.uniforms.tDiffuse.value=y.texture,C.uniforms.color.value=a,C.uniforms.textureMatrix.value=w,this.material=C,this.onBeforeRender=function(I,M,Q){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),d.setFromMatrixPosition(Q.matrixWorld),m.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(m),B.subVectors(f,d),B.dot(i)>0))return;if(B.reflect(i).negate(),B.add(f),m.extractRotation(Q.matrixWorld),p.set(0,0,-1),p.applyMatrix4(m),p.add(d),b.subVectors(f,p),b.reflect(i).negate(),b.add(f),r.position.copy(B),o.holdAll){r.updateMatrixWorld(),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(E),w.multiply(r.matrixWorldInverse),w.multiply(o.matrixWorld);return}if(r.up.set(0,1,0),r.up.applyMatrix4(m),r.up.reflect(i),r.lookAt(b),r.far=Q.far,r.updateMatrixWorld(),r.projectionMatrix.copy(Q.projectionMatrix),r.projectionMatrix.elements[8]*=-1,o.margin>1){let T=r.projectionMatrix.elements,F=o.margin;T[0]/=F,T[5]/=F,T[8]/=F,T[9]/=F}{let T=r.projectionMatrix.elements,F=T[14]/(T[10]-1),L=6e4;T[10]=-(L+F)/(L-F),T[14]=-2*L*F/(L-F)}E.copy(r.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(r.projectionMatrix),w.multiply(r.matrixWorldInverse),w.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(i,f),A.applyMatrix4(r.matrixWorldInverse),g.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let k=r.projectionMatrix;if(v.x=(Math.sign(g.x)+k.elements[8])/k.elements[0],v.y=(Math.sign(g.y)+k.elements[9])/k.elements[5],v.z=-1,v.w=(1+k.elements[10])/k.elements[14],g.multiplyScalar(2/g.dot(v)),k.elements[2]=g.x,k.elements[6]=g.y,k.elements[10]=g.z+1-l,k.elements[14]=g.w,o.holdTexture)return;x.copy(k).invert(),o.visible=!1;let z=I.getRenderTarget(),S=I.xr.enabled,R=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(y),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(M,r),I.xr.enabled=S,I.shadowMap.autoUpdate=R,I.setRenderTarget(z);let _=Q.viewport;_!==void 0&&I.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),o.material.dispose()}}};Bi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Lp(e){let t=null,n=!1,o=!1,a=!1,s=0,c=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=a=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(l){t||l<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(c,t),s=l+(a?75:240)))},end(){n&&(e.endQuery(c),n=!1)}}}function Fp(e,t,n,o,a=!1){return e&&n>=0&&n<(t?330:a?125:o?63:32)}function Hp({renderer:e,camera:t,scene:n,memoryTier:o,time:a,shadow:s,boatWaterline:c,sun:l,dev:h=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:i,LOD:f,knobs:d,applyBladeLod:m,skip:p=[],leaf:g=null,holdFrame:B=null,lods:b=null}}){let v=new Bi(new qi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=o?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=po)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let w=v.material;w.uniforms.uTime=a,Object.assign(w.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),w.uniforms.uBoatPointCount={value:0},w.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},w.uniforms.uBoatCenter={value:new _e},c.then(R=>{P5(R).forEach((_,T)=>w.uniforms.uBoatPlanes.value[T].set(..._)),w.uniforms.uBoatCenter.value.set(...R.center),w.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let E=v.getRenderTarget(),r=Lp(e.getContext()),y=-1/0;Object.assign(w.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new _e(1,1)},uMirrorSize:{value:new _e(E.width,E.height)},uSoft:{value:new _e(.008,1)}}),w.uniforms.uSun=l;let x=Array.from({length:6},()=>new pt(0,0,0,0));w.uniforms.uRip={value:x},w.uniforms.uGlitter={value:new pt(.1,1.05,.14,.78)},Object.assign(w.uniforms,{uBoatAxis:yt.axis,uBoatHeave:yt.heave,uBoatRoll:yt.roll,uBoatPitch:yt.pitch}),w.uniforms.uCamF={value:new _e(0,-1)},w.uniforms.uVfov={value:Tt.degToRad(t.fov)},w.uniforms.uCamPitch={value:0},u&&Object.assign(w.uniforms,u.uniforms,{uBedTile:Dn.bed}),o&&(w.defines=Object.assign(w.defines||{},{CHEAP_WATER:""}));for(let R of h)w.defines=Object.assign(w.defines||{},{["WDEV_"+R.toUpperCase()]:""});v.updateMatrixWorld(!0),w.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},w.polygonOffset=!1,u&&(w.blending=pA,w.blendSrcAlpha=gA,w.blendDstAlpha=vA),w.vertexShader=`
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
      radius+=vec2(1.52/${(2*qo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,w.fragmentShader=`
    ${vo}
    ${u?`#define WATER_GROUND
`+ir+n1:""}
    ${ou}
    ${m0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${li}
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
          const float BOX = ${(2*qo.half).toFixed(1)};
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
        vec2 gn = normalize(uSun.xz + vec2(1e-6, 0.0)), rx = dFdx(rel), ry = dFdy(rel);
        vec2 g = vec2(dot(rel, vec2(-gn.y, gn.x)), dot(rel, gn));
        vec2 gPx = max(vec2(length(rx), length(ry)), vec2(1e-5));
        vec3 V = normalize(cameraPosition - vWorld), Ls = normalize(uSun);
        vec3 H = normalize(V + Ls);
        vec2 sl = H.xz / max(H.y, 1e-3);
        float pr = exp(-dot(sl, sl) / (2.0 * uGlitter.x * uGlitter.x)) * smoothstep(0.0, 0.08, Ls.y)
                 * litSun * (1.0 - smoothstep(1200.0, 2400.0, d));
        float glint = 0.0;
        if (pr > 0.002) {
          float large = max(1.0, 0.00055 * length(cameraPosition - vWorld) / gPx.x);
          vec2 lv = log2(gPx * large * vec2(20.0, 5.0)), cs = exp2(ceil(lv)), seam = smoothstep(0.0, 0.07, fract(lv)) * smoothstep(1.0, 0.93, fract(lv));
          vec2 q = g / cs; float shift = hash(vec2(floor(q.y), cs.y)); q.x += shift;
          vec2 id = floor(q) + vec2(0.0, 0.37 * log2(cs.y)), fr = fract(q) - 0.5;
          float h1 = hash(id + 1.7), h2 = hash(id.yx + 5.1), h3 = hash(id * 1.31 + 9.3), h4 = hash(id * 0.71 + 23.1);
          float row = smoothstep(0.30, 0.72, vnoise(vec2(id.x * 0.21, id.y * 0.43 + uTime * 0.05)));
          float ph = fract(uTime * (0.45 + 0.55 * h2) + h3), flash = smoothstep(0.0, 0.16, ph) * (1.0 - smoothstep(0.30, 0.56, ph));
          vec2 dc = fr - (vec2(h2, h3) - 0.5) * vec2(0.16, 0.45);
          float along = min(1.0, abs(dc.x) / mix(0.20, 0.42, h4)), thick = mix(0.10, 0.24, h4) * (1.0 - along * along);
          float dab = clamp((thick - abs(dc.y)) * cs.y / gPx.y + 0.5, 0.0, 1.0) * step(along, 0.999);
          vec2 mid = (floor(q) + 0.5 - vec2(shift, 0.0)) * cs, at = vec2(-gn.y, gn.x) * mid.x + gn * mid.y + vec2(14.5, 0.0);
          vec3 Hm = normalize(normalize(cameraPosition - vec3(at.x, vWorld.y, at.y)) + Ls);
          float likely = exp(-dot(Hm.xz, Hm.xz) / max(Hm.y * Hm.y, 1e-6) / (2.0 * uGlitter.x * uGlitter.x)) * litSun;
          glint = step(h1, likely * uGlitter.y * mix(0.25, 1.5, row)) * flash * dab * mix(0.45, 1.0, h2) * seam.x * seam.y * smoothstep(0.8, 1.9, ang);
        }
        col = mix(col, vec3(1.0, 0.93, 0.76), uGlitter.z * pr + uGlitter.w * glint);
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
    }`;{let R=v.onBeforeRender,_=new Ao,T=new Ze,F=[];v.drawMirror=function(...D){if(d.noMirror)return;let N=d.mirrorHoldMode!=="texture";v.holdAll=I&&N,v.holdDirection=d.mirrorHoldMode==="direction",v.holdTexture=I&&!N;let P=()=>{R.apply(this,D);let U=v.camera.projectionMatrix.elements;w.uniforms.uMirrorRad.value.set(U[0]/2,U[5]/2),w.uniforms.uMirrorSize.value.set(E.width,E.height)};if(I){(!v.holdAll||v.holdDirection)&&P();return}M.copy(t.matrixWorld),Q.copy(t.projectionMatrix),y=performance.now(),b&&b.mirror(),A.value=1;let H=s.lite.value;H&&d.mirrorPlain!==!1&&(s.lite.value=2);let G=i.value;d.mirrorKeep===void 0&&(i.value=zp(u,t.position,G,o));let W=d.mirrorKeep===void 0?_p(u,t.position):0;m(t,i.value,f.value>=.5,d.lodRangeOff,!0,W),g&&g.mirror();for(let U of p)F.push(U.visible),U.visible=!1;try{P()}finally{A.value=0,s.lite.value=H,i.value=G;for(let U=p.length-1;U>=0;U--)p[U].visible=F.pop();g&&g.main(),b&&b.main(),m(t,1,f.value>=.5,d.lodRangeOff)}};let L=n.onAfterShadows;n.onAfterShadows=function(D,N,P){L&&L.apply(this,arguments),!(P!==t||!v.visible)&&(T.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_.setFromProjectionMatrix(T),(!v.frustumCulled||_.intersectsObject(v))&&v.drawMirror(D,N,P))},v.onBeforeRender=function(D,N,P){P===t&&r.begin(performance.now())},v.onAfterRender=function(D,N,P){P===t&&r.end()}}v.renderOrder=1,n.add(v);let C=new j,I=!1,M=new Ze,Q=new Ze,k=()=>d.mirrorHold!==void 0&&d.mirrorHold!==null?!!d.mirrorHold:(d.mirrorHalf!==void 0?d.mirrorHalf:o)&&!d.mirrorEveryFrame&&!!(B?B():(z++&1)===1),z=0;function S(R,_,T=!1,F=null){let L=F?Math.hypot(R.position.x-F.x,R.position.z-F.z):1/0,D=T?0:Tt.smoothstep(L,3.2,6.4);_.value=v.position.y=.02+D*(_u(w.uniforms.uTime.value)-.02),v.updateMatrixWorld(),w.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let N=M.equals(R.matrixWorld)&&Q.equals(R.projectionMatrix),P=r.update(N),H=performance.now()-y;d.mirrorHold!=null||d.mirrorEveryFrame||d.mirrorHalf===!1?I=k()&&(d.mirrorHold!=null||N):I=Fp(N,P,H,o,k()),!(I&&d.mirrorHoldMode!=="texture")&&(R.getWorldDirection(C),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-C.y,0),1),v.material.uniforms.uVfov.value=Tt.degToRad(R.fov),C.y=0,C.lengthSq()>1e-6&&(C.normalize(),v.material.uniforms.uCamF.value.set(C.x,C.z)))}return{mesh:v,updateCamera:S,ripples:x}}function P5({polygon:e,center:t}){return e.map(([n,o],a)=>{let[s,c]=e[(a+1)%e.length],l=Math.hypot(s-n,c-o);if(!l)return[0,0,1];let h=(c-o)/l,u=(n-s)/l;return[h,u,h*(n-t[0])+u*(o-t[1])]})}var Np=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),vf={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Yo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in vf);function xf(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in vf){let l=vf[t],h=o.rows,u=o.ids,A=(i,f)=>h[u.getX(i)*20+l+f];return{count:u.count,getX:i=>A(i,0),getY:i=>A(i,1),getZ:i=>A(i,2)}}let a=e.attributes[t+"q"],s=e.userData.quantGpu&&e.userData.quantGpu[t];if(!a||!s)return null;let c=(l,h)=>s.c[h]+s.h[h]*a.getComponent(l,h);return{count:a.count,getX:l=>c(l,0),getY:l=>c(l,1),getZ:l=>c(l,2)}}var ul=new Map;async function Pp(e,t,n){let o=e.userData.treeTable,a=e.attributes._tree_id;if(!o||!a)return;let s=ul.get(o);if(!s){let c=t.getObjectByName(o),l=c&&(c.geometry||c.children[0]?.geometry);if(!l){console.warn("tree table missing: "+o);return}let h=g=>{let B=g==="_BROOT"?"position":g.toLowerCase(),b=l.attributes[B]||l.attributes[B+"q"],v=l.userData.quant&&l.userData.quant[g==="_BROOT"?"POSITION":g]||l.userData.quantGpu&&l.userData.quantGpu[B],w=b.isInterleavedBufferAttribute?b.data.array:b.array,E=w instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(r,y)=>E?v.c[y]+v.h[y]*b.getComponent(r,y):b.getComponent(r,y)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(h),A=u[0].count,i=new Float32Array(A*20);for(let g=0;g<A;g++){n&&!(g%2048)&&await n();let B=g*20;for(let b of u)for(let v=0;v<b.n;v++)i[B++]=b.get(g,v)}let f=1024,d=Math.ceil(A*5/f),m=new Float32Array(f*d*4);m.set(i.subarray(0,Math.min(i.length,f*d*4)));let p=new Ro(m,f,d,Ho,Yr);p.magFilter=p.minFilter=Yn,p.needsUpdate=!0,s={rows:i,tex:p,n:A,uniforms:{uTreeTab:{value:p},uTreeTabW:{value:f}}},ul.set(o,s),c.visible=!1,c.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${f}x${d} float texels`)}e.userData.treeRows={rows:s.rows,ids:a}}function Gp(e,t){let n=e.userData.treeRows&&ul.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let a=0;a<n.n;a++)n.rows[a*20+19]=t[a],a*20+19<o.length&&(o[a*20+19]=t[a]);return n.tex.needsUpdate=!0,!0}var ga=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function yf(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...ul.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[a,s]of Object.entries(o)){let c=t[a];c&&(n["u"+s+"C"]={value:c.c.length===1?c.c[0]:new j(...c.c)},n["u"+s+"H"]={value:c.h.length===1?c.h[0]:new j(...c.h)})}return{__define:"TREE_Q",...n}}var dl=.008333333333333333,wf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Op(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Up(){return{remainder:0,trunk:Op(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Op(.53+.3*wf(t),.3+.12*wf(t+9),.95+.35*wf(t+3),2.2))}}function Wp(e,t,n,o){let a=Math.hypot(...t),s=e.drag*a/(1+a*a/36),c=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=s*t[l]-c*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function qp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=dl;)Wp(e.trunk,n,null,dl),e.branches.forEach((a,s)=>Wp(a,o[s],e.trunk.a,dl)),e.remainder-=dl}var Ii={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};function Vp({wind:e,collide:t,treeDrop:n,names:o,build:a}){let s=null,c={base:3,height:17,cx:24,cz:3,tmp:new _e,bbox:null,dynamics:Up(),uTrunk:{value:new _e},uBranch:{value:Array.from({length:6},()=>new _e)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new _e},uWidth:{value:12},init(B){this.bbox?this.bbox.union(B):this.bbox=B.clone(),B=this.bbox,this.base=B.min.y,this.height=B.max.y-B.min.y,this.cx=(B.min.x+B.max.x)/2,this.cz=(B.min.z+B.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(B.max.x-B.min.x,B.max.z-B.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(B){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let v=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let w=Array.from({length:6},(E,r)=>{let y=r*2.39996323;return b.at(this.cx+Math.cos(y)*this.uWidth.value*.3,this.base+this.height*(.42+r*.095),this.cz+Math.sin(y)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});qp(this.dynamics,B,v,w),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((E,r)=>E.fromArray(this.dynamics.branches[r].d))}},l={centers:{value:Ii.centers.map(B=>new j(B[0],B[1]+n,B[2]))},radii:{value:Ii.radii.map(B=>new j(...B))},right:{value:new j(...Ii.right)},depth:{value:new j(...Ii.depth)}},h=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(B){if(B&&B.isCompressedTexture){B.userData.bled=!0;return}if(!B||!B.image||B.userData.bled)return;let b=performance.now(),v=B.image.width,w=B.image.height,E=document.createElement("canvas");E.width=v,E.height=w;let r=E.getContext("2d",{willReadFrequently:!0});r.drawImage(B.image,0,0);let y=r.getImageData(0,0,v,w),x=y.data,C=v*w,I=new Float32Array(C),M=0,Q=0,k=0,z=0;for(let F=0;F<C;F++){let L=x[F*4],D=x[F*4+1],N=x[F*4+2],P=(Math.max(L,D,N)-Math.min(L,D,N))/255,H=Math.min(Math.max((P-.05)/.07,0),1),G=H*H*(3-2*H);I[F]=G,G>.95&&(M+=L,Q+=D,k+=N,z++)}let S=M/Math.max(z,1),R=Q/Math.max(z,1),_=k/Math.max(z,1),T=228;for(let F=0;F<C;F++){let L=I[F],D=F*4;if(L<.5)x[D]=S,x[D+1]=R,x[D+2]=_;else if(L<1)for(let N=0;N<3;N++)x[D+N]=Math.min(255,Math.max(0,(x[D+N]-(1-L)*T)/L));x[D+3]=Math.round(L*255)}r.putImageData(y,0,0),B.image=E,B.needsUpdate=!0,B.userData.bled=!0,console.info(`leaf atlas: ${z} leaf texels of ${C}, backdrop -> (${S|0},${R|0},${_|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new pt(0,0,1,1)}};{let B=vs;A.box.value.set(B.x0,B.y0,1/(B.x1-B.x0),1/(B.y1-B.y0)),s=new Promise((b,v)=>new Jn().load("./tree-crown-mask.png?v="+a,w=>{w.minFilter=Gt,w.magFilter=Gt,w.generateMipmaps=!1,w.wrapS=Kn,w.wrapT=Kn,w.colorSpace=Er,b(w)},void 0,v)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let v=document.createElement("canvas");v.width=v.height=1;let w=v.getContext("2d");w.fillStyle="rgb(255,128,0)",w.fillRect(0,0,1,1);let E=new Ui(v);return E.colorSpace=Er,E})}let i=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
  `,f=`varying float vGirth;
`,d=`
#ifdef TREE_TAB
 vGirth = treeRow(4).w > 0.0 ? treeRow(4).w : 1.0;   // (0: no sidecar - thick)
#else
 vGirth = 1.0;
#endif
`,m=`
    vec2 shift=crownSpread(position.xz,uTreeC)*smoothstep(uCrownBox.y+1.,uCrownBox.y+4.5,position.y);
    transformed.xz+=shift;
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,p=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function g(B,b,v,w=null,E=null){let r=null,y=null;if(B.traverse(re=>{if(!re.isMesh)return;let we=re.material?.name||"";we.includes(o.bark)&&Yo(re.geometry,"_sroot")?r=re:we.includes(o.leaf)&&Yo(re.geometry,"_leaf_pivot")&&(y=re)}),!r||!y||!A.mask.value||!v)return null;let x=ga(r.geometry),C=ga(y.geometry);if(!x||!C)return null;let I=performance.now(),M=A.mask.value.image,Q=M.width,k=M.height,z=document.createElement("canvas");z.width=Q,z.height=k;let S=z.getContext("2d",{willReadFrequently:!0});S.drawImage(M,0,0);let R=S.getImageData(0,0,Q,k).data,_=A.box.value,T=c.uCentre.value,F=re=>Math.min(Math.max(re,0),1),L=(re,we)=>{let Ae=F((re-_.x)*_.z),ke=F((we-_.y)*_.w),K=Math.min(Q-1,Math.floor(Ae*Q)),ue=Math.min(k-1,Math.floor((1-ke)*k));return R[(ue*Q+K)*4]/255},D=(re,we)=>{let Ae=F((re-_.x)*_.z)*Q-.5,ke=(1-F((we-_.y)*_.w))*k-.5,K=Math.floor(Ae),ue=Math.floor(ke),Ie=Ae-K,Fe=ke-ue,Te=(ot,Xe)=>R[(Math.min(k-1,Math.max(0,Xe))*Q+Math.min(Q-1,Math.max(0,ot)))*4]/255;return(Te(K,ue)*(1-Ie)+Te(K+1,ue)*Ie)*(1-Fe)+(Te(K,ue+1)*(1-Ie)+Te(K+1,ue+1)*Ie)*Fe},N=(re,we,Ae)=>{let ke=F((Ae-re)/(we-re));return ke*ke*(3-2*ke)},P=re=>re+(re-T.x)*.18,H=(re,we)=>{let Ae=we-T.y,ke=1-N(-2,.5,re-T.x);return we+(Ae*.18+Ae*.35*ke)},G=.25,W=2,U=_.x-1,q=_.y-1,V=T.y-8,O=Math.ceil(18/G),X=Math.ceil(20/G),ee=Math.ceil(16/G),ne=new Uint8Array(O*X*ee),te=new Uint8Array(ne.length),oe=y.geometry.attributes._tree_id,Z=new Uint32Array(v.n1);for(let re=0;re<oe.count;re+=3)Z[oe.getX(re)]++;let $=new Uint32Array(v.nu),de=0;for(let re=0;re<Z.length;re++){if(E&&!(re%2048)&&await E(),!Z[re]||w&&w(re))continue;let we=re*20,Ae=C[we+18];if(Ae>b)continue;let ke=C[we+12],K=C[we+13],ue=P(ke);if(Ae>b*N(.1,.35,L(ue,K)))continue;let Ie=v.unitOf1[re],Fe=H(ke,C[we+14]);Ie===65535?de+=Z[re]:$[Ie]+=Z[re];let Te=Math.floor((ue-U)/G),ot=Math.floor((K-q)/G),Xe=Math.floor((Fe-V)/G);if(Te>=0&&ot>=0&&Xe>=0&&Te<O&&ot<X&&Xe<ee){let Ne=(Xe*X+ot)*O+Te;if(te[Ne])continue;te[Ne]=1}for(let Ne=-W;Ne<=W;Ne++)for(let ct=-W;ct<=W;ct++)for(let fe=-W;fe<=W;fe++){if(Ne*Ne+ct*ct+fe*fe>W*W+1)continue;let Oe=Te+Ne,We=ot+ct,rt=Xe+fe;Oe<0||We<0||rt<0||Oe>=O||We>=X||rt>=ee||(ne[(rt*X+We)*O+Oe]|=Ne*Ne+ct*ct+fe*fe<2?3:1)}}let me=r.geometry.attributes.position,ie=r.geometry.attributes._tree_id,ye=me.count,he=new Float32Array(v.nu*3),Ce=new Int16Array(v.nu).fill(-1);for(let re=0;re<ye;re++){let we=ie.getX(re),Ae=v.unitOf0[we];Ae===65535||v.girth[we]<=Ce[Ae]||(Ce[Ae]=v.girth[we],he[Ae*3]=me.getX(re),he[Ae*3+1]=me.getY(re),he[Ae*3+2]=me.getZ(re))}let Be=(re,we,Ae,ke,K)=>{let ue=Math.abs(x[re+6])>1;return Math.hypot(Ae-(ue?x[re+6]:he[we*3]),ke-(ue?x[re+7]:he[we*3+1]),K-(ue?x[re+8]:he[we*3+2]))},Se=new Float32Array(ye),ae=new Float32Array(v.nu),pe=new Uint32Array(v.nu),se=new Uint32Array(v.nu),le=new Uint8Array(v.nu),Ee=new Uint8Array(v.nu),Qe=_.y+4.5;for(let re=0;re<ye;re++){E&&re%8192===0&&await E();let we=ie.getX(re),Ae=v.unitOf0[we];if(Ae===65535)continue;let ke=we*20,K=x[ke+11]>=.5;pe[Ae]++,Ee[Ae]||(Ee[Ae]=1,K&&x[ke+7]>Qe&&D(x[ke+6],x[ke+7])<.4&&(le[Ae]=1));let ue=me.getX(re),Ie=me.getY(re),Fe=me.getZ(re);if(Ie<Qe)continue;let Te=P(ue),ot=H(ue,Fe),Xe=Math.floor((Te-U)/G),Ne=Math.floor((Ie-q)/G),ct=Math.floor((ot-V)/G),fe=Xe>=0&&Ne>=0&&ct>=0&&Xe<O&&Ne<X&&ct<ee,Oe=fe?ne[(ct*X+Ne)*O+Xe]:0,We=!Oe,rt=Se[re]=Be(ke,Ae,ue,Ie,Fe);if(Oe>1&&rt>ae[Ae]&&(ae[Ae]=rt),L(Te,Ie)<.45){se[Ae]++;continue}K&&We&&se[Ae]++}let De=new Float32Array(v.nu),Re=new Uint32Array(v.nu).fill(4294967295);for(let re=0;re<v.n0;re++)v.unitOf0[re]!==65535&&(Re[v.unitOf0[re]]=re*20);for(let re=0;re<v.nu;re++){let we=Re[re],Ae=v.parent[re]===65535?4294967295:Re[v.parent[re]];we!==4294967295&&Ae!==4294967295&&(De[re]=Be(Ae,v.parent[re],x[we+6],x[we+7],x[we+8]))}return{total:pe,out:se,rootOut:le,far:Se,leafy:ae,on:De,drawn:$,drawnNone:de,ms:Math.round(performance.now()-I)}}return{Tree:c,TREE_VOLUME:l,CROWN:A,LEAF_CUTOUT:h,LEAF_SHAPE_DECL:i,BARK_DECL:f,BARK_SHAPE:m,LEAF_SHAPE:p,bleedLeafAtlas:u,judgeTwigs:g,BARK_GIRTH:d,ready:()=>s.then(B=>{A.mask.value=B})}}var Kp=6.75,O5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Yp(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),a=([i,f])=>new Uint8Array(t,4+n+i,f),s={count:o.count,levels:[]};O5.forEach(([i,f,,d],m)=>{let p=new Uint8Array(o.count*d);e.decodeVertexBuffer(p,o.count,d,a(o.streams[m])),s[i]=new f(p.buffer)});for(let i of o.levels){let f=new Uint8Array(i[2]*2);e.decodeIndexBuffer(f,i[2],2,a(i)),s.levels.push({index:new Uint16Array(f.buffer),error:i[3]})}let[c,l]=o.box,h=s.position,u=new Float32Array(o.count*3),A=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let f=0;f<3;f++)u[i*3+f]=c[f]+h[i*4+f]/65535*l[f];A[i]=h[i*4+3]/65535}return{...s,position:u,sky:A}}function jp(e,t,n){let o=new et,a=e.geometry.attributes,s=[0,0,0],c=new Float32Array(t.count*2),l=new Uint8Array(t.count*4),h=0;for(let d=0;d<a.color.count;d++)a._tree_id.getX(d)===0&&(h++,s[0]+=a.color.getX(d),s[1]+=a.color.getY(d),s[2]+=a.color.getZ(d));for(let d=0;d<t.count;d++){let[m,p,g]=[t.position[d*3],t.position[d*3+1],t.position[d*3+2]],B=.095*(p-1.1)+.85*Math.max(0,p-5);c[d*2]=.62*(m-B)-.74*(g-.12*Math.max(0,p-5)),c[d*2+1]=.16*p;for(let b=0;b<3;b++)l[d*4+b]=Math.min(255,Math.round(s[b]/Math.max(h,1)*(.42+.62*t.sky[d])*255));l[d*4+3]=255}o.setAttribute("position",new Le(t.position,3)),o.setAttribute("normal",new Le(t.normal,4,!0)),o.setAttribute("uv",new Le(c,2)),o.setAttribute("color",new Le(l,4,!0)),o.setAttribute("_tree_id",new Le(new Float32Array(t.count),1));let[u,A,i]=t.levels.map(d=>new Le(d.index,1));o.setIndex(n?A:u),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let f=new Me(o,e.material);return f.name="The foot of the tree",f.customDepthMaterial=e.customDepthMaterial,f.castShadow=f.receiveShadow=!0,Object.assign(f.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?A:u,far:i,on:"near"},castIndex:n?i:A}),f}var jo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},hl=["all","cross","off"],Jp="cross",W5=1314017364,U5=288;function Xp(e){let t=new DataView(e);if(t.getUint32(0,!0)!==W5)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),a=t.getUint32(16,!0),s=[0,1,2].map(d=>t.getFloat32(20+4*d,!0)),c=[0,1].map(d=>Array.from({length:8},(m,p)=>{let g=32+d*128+p*16;return[t.getUint32(g,!0),t.getFloat32(g+4,!0),t.getFloat32(g+8,!0),t.getFloat32(g+12,!0)]})),l=U5,h=d=>{let m=new Uint16Array(e,l,d);return l+=2*d,m},u=h(n),A=h(o),i=h(a),f=new Uint8Array(e,l,a);return l+=a,{n0:n,n1:o,nu:a,flat:s,samples:c,unitOf0:u,unitOf1:A,parent:i,flags:f,girth:new Uint8Array(e,l,n)}}function $p(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,a)=>e.samples[a].every(([s,c,l,h])=>Math.abs(o[s*20+6]-c)<.002&&Math.abs(o[s*20+7]-l)<.002&&Math.abs(o[s*20+8]-h)<.002))}function q5(e,t,n,o=.5,a=5){let s=t==="all"?jo.ALL:t==="cross"?jo.CROSS:0,c=new Uint8Array(e.nu),l=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=a);for(let u=0;u<e.nu;u++)e.flags[u]&jo.SECONDARY||(c[u]=e.flags[u]&s||l(u)?1:0);let h=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&jo.SECONDARY)&&!c[u]&&e.parent[u]!==jo.NONE&&(h[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&jo.SECONDARY&&(c[u]=l(u)&&!h[u]?1:0);return c}function V5(e,t,n,o=.3,a=25){if(!t?.far)return n;for(let s=0;s<e.nu;s++){let c=e.parent[s];!n[s]&&c!==jo.NONE&&t.drawn[s]<=a&&t.on[s]>t.leafy[c]+o&&(n[s]=1)}return n}function K5(e,t,n,o){if(!t?.far)return null;let{far:a,on:s}=t,c=Float32Array.from(t.leafy),l=new Uint8Array(a.length);for(let h=0;h<e.nu;h++){let u=e.parent[h];!n[h]&&u!==jo.NONE&&t.leafy[h]>0&&s[h]>c[u]&&(c[u]=s[h])}for(let h=0;h<l.length;h++){let u=e.unitOf0[o[h]];u!==jo.NONE&&a[h]>c[u]+.05&&(l[h]=1)}return l}function Ef(e,t,n,o,a=null){let s=e,c=new s.constructor(s.length),l=0,h=A=>{let i=n[t[A]];return i!==jo.NONE&&o[i]===1},u=A=>a!==null&&a[s[A]]+a[s[A+1]]+a[s[A+2]]>0;for(let A=0;A<s.length;A+=3)!h(s[A])&&!h(s[A+1])&&!h(s[A+2])&&!u(A)&&(c[l++]=s[A],c[l++]=s[A+1],c[l++]=s[A+2]);return c.slice(0,l)}function Zp({data:e,bark:t,leaf:n,leafLod:o,leafRows:a,judge:s=()=>null,keepFull:c=!1}){let l=w=>{if(!w.isInterleavedBufferAttribute)return w.array;let E=new w.data.array.constructor(w.count);for(let r=0;r<w.count;r++)E[r]=w.getX(r);return E},h=l(t.geometry.attributes._tree_id),u=n?l(n.geometry.attributes._tree_id):null,A=t.userData.lod,i=t.geometry.index.constructor,f={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},d={bark:f.near.length/3,barkFar:f.far?f.far.length/3:0,leaf:f.leaf?f.leaf.length/3:0},m=null,p={},g=new Map,B=w=>g.has(w)?g.get(w):g.set(w,s(w)).get(w),b=w=>a[u[w]*20+18];if(c)for(let w of hl)B(w);function v(w){if(w===m||!f)return p;let E=performance.now();m=w;let r=B(w),y=V5(e,r,q5(e,w,r)),x=w==="all"?jo.ALL:w==="cross"?jo.CROSS:0,C=K5(e,r,y,h),I=new i(Ef(f.near,h,e.unitOf0,y,C),1),M=t.userData.lod;M?(M.near=I,f.far&&(M.far=new i(Ef(f.far,h,e.unitOf0,y,C),1)),t.geometry.setIndex(M.on==="far"&&M.far?M.far:M.near)):t.geometry.setIndex(I);let Q=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Ef(f.leaf,u,e.unitOf1,y),1)),Q=n.geometry.index.count/3,o&&o.attach(n,b,!0));let k=g.get("off")||r,z=k?k.drawnNone:0,S=z;if(k)for(let L=0;L<e.nu;L++)z+=k.drawn[L],y[L]||(S+=k.drawn[L]);let R=0,_=0,T=0,F=0;for(let L=0;L<e.nu;L++){if(e.flags[L]&jo.SECONDARY){F+=y[L];continue}R++,_+=y[L],y[L]&&!(e.flags[L]&x)&&T++}return Object.assign(p,{mode:w,shoots:R,shootsDropped:_,judged:T,secondariesDropped:F,bark:[d.bark,I.count/3],barkFar:M&&f.far?[d.barkFar,M.far.count/3]:null,leaf:n?[d.leaf,Q]:null,leavesDrawn:k?+(S/Math.max(z,1)).toFixed(3):null,ms:Math.round(performance.now()-E),judgeMs:r?r.ms:0}),c||(f=null),p}return{apply:v,get mode(){return m},out:p,stats:w=>g.get(w)||null}}function e2({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:a,knobs:s}){let c=new Ut,l={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new XA("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let d=f.shadow.camera;d.left=-qo.half,d.right=qo.half,d.top=qo.half,d.bottom=-qo.half,d.near=qo.near,d.far=qo.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let m=new La;m.position.set(8,2,0),c.add(m),f.target=m,c.add(f),c.add(new JA("#f4f2e8","#aeb492",.45)),l.light=f,h(.5)}function h(f){l.t=f;let d=(f-.5)*Math.PI*.85,m=l.base.clone().applyAxisAngle(new j(0,1,0),d);t.value.copy(m).negate(),l.light.position.copy(m.multiplyScalar(-420)).add(l.light.target.position)}function u(f){n.value=f?1:0,o.value=f?1:0,f?e.add(c):e.remove(c)}function A(){if(!l.light)return;let f=s.shadow||4096;if(f!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(f,f),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let d=4096/f;l.light.shadow.bias=-8e-5*d,l.light.shadow.normalBias=.055*d}}function i(){l.light&&(l.light.shadow.map&&(a.map.value=l.light.shadow.map.texture,a.matrix.value.copy(l.light.shadow.matrix),a.size.value.copy(l.light.shadow.mapSize)),a.on.value=c.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:c,placeSun:h,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:i}}var ml=e=>e.userData.castIndex||e.geometry.index;function t2({renderer:e,light:t,knobs:n}){let o=e.shadowMap,a=o.render,s=e.getContext(),c=new Ut,l=new WeakSet,h=new WeakMap,u=[],A=[],i=[],f=[],d=[],m=[],p=null,g=!0,B=[],b=new Yt,v=new j,w=new Ze,E=new j,r=!0,y=null,x=2,C=.1,I=3;function M(G,W,U,q,V=!1){let O=G.geometry;if(!O||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!W.camera.isOrthographicCamera))return null;b.copy(O.boundingSphere).applyMatrix4(G.matrixWorld);let X=W.camera,ee=U*X.zoom/(X.right-X.left),ne=q*X.zoom/(X.top-X.bottom),te=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,oe=te||V&&!G.customDepthMaterial?.52:x+C*b.radius,Z,$;if((te||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){w.multiplyMatrices(W.matrix,G.matrixWorld);let he=w.elements;O.boundingBox.getCenter(v).applyMatrix4(w),O.boundingBox.getSize(E).multiplyScalar(.5),Z=(Math.abs(he[0])*E.x+Math.abs(he[4])*E.y+Math.abs(he[8])*E.z)*U+oe*ee,$=(Math.abs(he[1])*E.x+Math.abs(he[5])*E.y+Math.abs(he[9])*E.z)*q+oe*ne}else v.copy(b.center).applyMatrix4(W.matrix),Z=(b.radius+oe)*ee,$=(b.radius+oe)*ne;let de=Math.max(0,Math.floor(v.x*U-Z)-I),me=Math.min(U,Math.ceil(v.x*U+Z)+I),ie=Math.max(0,Math.floor(v.y*q-$)-I),ye=Math.min(q,Math.ceil(v.y*q+$)+I);return isFinite(de+ie+me+ye)?me>de&&ye>ie?[de,ie,me,ye]:[0,0,0,0]:null}let Q=G=>(G[2]-G[0])*(G[3]-G[1]);function k(G,W){G[0]=Math.min(G[0],W[0]),G[1]=Math.min(G[1],W[1]),G[2]=Math.max(G[2],W[2]),G[3]=Math.max(G[3],W[3])}function z(G,W){if(!B.length)return 0;if(B.length===1)return Q(B[0])/(G*W);let U=B[0].slice(),q=0;for(let V of B)k(U,V),q+=Q(V);return B.length>1&&Q(U)<=q&&(B.length=1,B[0]=U,q=Q(U)),q/(G*W)}let S={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},_=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||l.has(G));function T(G){u.length=A.length=f.length=d.length=0;let W=t.shadow;d.push(W.mapSize.x,W.mapSize.y);for(let U of W.matrix.elements)d.push(U);G.traverseVisible(U=>{if(!U.castShadow||!(U.isMesh||U.isLine||U.isPoints))return;let q=h.get(U);if(q&&!l.has(U)&&!U.matrixWorld.equals(q.matrix)&&l.add(U),_(U)){f.push(U);return}u.push(U);let V=U.geometry,O=Array.isArray(U.material)?U.material:[U.material];q&&q.index!==ml(U)&&A.push(U),d.push(U,V,V.drawRange.start,V.drawRange.count,U.frustumCulled,U.customDepthMaterial);for(let X of O)d.push(X,X.visible,X.side,X.shadowSide,X.alphaTest,X.map,X.alphaMap)}),S.staticCasters=u.length,S.dynamicCasters=f.length}let F=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function L(G,W,U){let q=null;for(let V of A){let O=V.userData.lod,X=h.get(V).index,ee=ml(V);if(!F(V)||!O||!O.far||!(X===O.far&&ee===O.near||X===O.near&&ee===O.far))return null;let ne=M(V,G,W,U,!0);if(!ne||!Q(ne))return null;q?k(q,ne):q=ne}return q&&Q(q)<.5*W*U?q:null}let D=()=>{if(d.length!==m.length)return!0;for(let G=0;G<d.length;G++)if(d[G]!==m[G])return!0;return!1},N=(G,W)=>{let U=new Br(G,W,{minFilter:Yn,magFilter:Yn});return U.texture.name="sun.shadowCache",U},P=(G,W)=>{let U=e.info.render,q=U.triangles,V=U.calls;G(),W.tris=U.triangles-q,W.calls=U.calls-V};return o.render=function(G,W,U){let q=n.shadowCache===!1||this.type===uA;if(q&&p&&(p.dispose(),p=null,m.length=0),q||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return a.call(this,G,W,U);let V=t.shadow,O=V.mapSize.x,X=V.mapSize.y,ee=e.getRenderTarget(),ne=e.getActiveCubeFace(),te=e.getActiveMipmapLevel();if(V.map||(V.map=N(O,X),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!p||p.width!==O||p.height!==X)&&(p&&p.dispose(),p=N(O,X),g=!0,S.reason="size"),T(W),D()&&(g=!0,S.reason=S.reason||"casters"),g||A.length){let ie=g||n.shadowPartial===!1?null:L(V,O,X);if(ie){let[he,Ce,Be,Se]=ie;p.scissor.set(he,Ce,Be-he,Se-Ce),p.scissorTest=!0;for(let ae of u){let pe=F(ae)&&M(ae,V,O,X,!0);pe&&(pe[0]>=Be||pe[1]>=Se||pe[2]<=he||pe[3]<=Ce)&&i.push(ae)}}let ye=V.map;V.map=p;for(let he of f)he.castShadow=!1;for(let he of i)he.castShadow=!1;try{this.needsUpdate=!0,P(()=>a.call(this,G,W,U),S.build)}finally{for(let he of f)he.castShadow=!0;for(let he of i)he.castShadow=!0;i.length=0,V.map=ye,p.scissorTest=!1}for(let he of u){let Ce=h.get(he);Ce?(Ce.matrix.copy(he.matrixWorld),Ce.index=ml(he)):h.set(he,{matrix:he.matrixWorld.clone(),index:ml(he)})}m.length=0;for(let he of d)m.push(he);g=!1,S.builds++,S.builtAt=performance.now(),S.lastReason=S.reason||"indices",S.reason="",ie?B.push(ie):r=!0}let oe=r||n.shadowPartial===!1||V.map!==y?1:z(O,X),Z=oe>.5;y=V.map,S.copied=Z?1:oe,e.setRenderTarget(V.map);let $=e.properties,de=e.state;if(de.setScissorTest(!1),de.bindFramebuffer(s.READ_FRAMEBUFFER,$.get(p).__webglFramebuffer),de.bindFramebuffer(s.DRAW_FRAMEBUFFER,$.get(V.map).__webglFramebuffer),Z)s.blitFramebuffer(0,0,O,X,0,0,O,X,s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);else for(let ie of B)s.blitFramebuffer(ie[0],ie[1],ie[2],ie[3],ie[0],ie[1],ie[2],ie[3],s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT,s.NEAREST);de.bindFramebuffer(s.READ_FRAMEBUFFER,null),de.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),B.length=0,r=!1;for(let ie of f){let ye=M(ie,V,O,X);if(!ye){r=!0;break}Q(ye)&&B.push(ye)}c.children=f;let me=e.clear;e.clear=R;try{this.needsUpdate=!0,P(()=>a.call(this,G,c,U),S.frame)}finally{e.clear=me,c.children=[]}e.setRenderTarget(ee,ne,te),this.needsUpdate=!1},{stats:S,invalidate:(G="invalidate")=>{g=!0,S.reason=G},get cache(){return p}}}function o2(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,s=a[0]/o[0],c=a[4]/o[5];if(!(-a[8]+s*o[8]+c*o[9]>Math.abs(s)+Math.abs(c)))return!1;let h=0;for(let A of n.uBranch.value)h=Math.max(h,A.length());let u=5+2*n.uTrunk.value.length()+4*h;return a[12]>n.bbox.max.x+u}var n2={type:"change"},bf={type:"start"},r2={type:"end"},pl=new Pi,a2=new Oi,Y5=Math.cos(70*Tt.DEG2RAD),gl=class extends DA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vr.ROTATE,MIDDLE:Vr.DOLLY,RIGHT:Vr.PAN},this.touches={ONE:Kr.ROTATE,TWO:Kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",se),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(n2),o.update(),s=a.NONE},this.update=(function(){let K=new j,ue=new oo().setFromUnitVectors(t.up,new j(0,1,0)),Ie=ue.clone().invert(),Fe=new j,Te=new oo,ot=new j,Xe=2*Math.PI;return function(ct=null){let fe=o.object.position;K.copy(fe).sub(o.target),K.applyQuaternion(ue),l.setFromVector3(K),o.autoRotate&&s===a.NONE&&Q(I(ct)),o.enableDamping?(l.theta+=h.theta*o.dampingFactor,l.phi+=h.phi*o.dampingFactor):(l.theta+=h.theta,l.phi+=h.phi);let Oe=o.minAzimuthAngle,We=o.maxAzimuthAngle;isFinite(Oe)&&isFinite(We)&&(Oe<-Math.PI?Oe+=Xe:Oe>Math.PI&&(Oe-=Xe),We<-Math.PI?We+=Xe:We>Math.PI&&(We-=Xe),Oe<=We?l.theta=Math.max(Oe,Math.min(We,l.theta)):l.theta=l.theta>(Oe+We)/2?Math.max(Oe,l.theta):Math.min(We,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let rt=!1;if(o.zoomToCursor&&r||o.object.isOrthographicCamera)l.radius=L(l.radius);else{let nt=l.radius;l.radius=L(l.radius*u),rt=nt!=l.radius}if(K.setFromSpherical(l),K.applyQuaternion(Ie),fe.copy(o.target).add(K),o.object.lookAt(o.target),o.enableDamping===!0?(h.theta*=1-o.dampingFactor,h.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(h.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&r){let nt=null;if(o.object.isPerspectiveCamera){let Et=K.length();nt=L(Et*u);let ft=Et-nt;o.object.position.addScaledVector(w,ft),o.object.updateMatrixWorld(),rt=!!ft}else if(o.object.isOrthographicCamera){let Et=new j(E.x,E.y,0);Et.unproject(o.object);let ft=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),rt=ft!==o.object.zoom;let Pt=new j(E.x,E.y,0);Pt.unproject(o.object),o.object.position.sub(Pt).add(Et),o.object.updateMatrixWorld(),nt=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;nt!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(nt).add(o.object.position):(pl.origin.copy(o.object.position),pl.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(pl.direction))<Y5?t.lookAt(o.target):(a2.setFromNormalAndCoplanarPoint(o.object.up,o.target),pl.intersectPlane(a2,o.target))))}else if(o.object.isOrthographicCamera){let nt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),nt!==o.object.zoom&&(o.object.updateProjectionMatrix(),rt=!0)}return u=1,r=!1,rt||Fe.distanceToSquared(o.object.position)>c||8*(1-Te.dot(o.object.quaternion))>c||ot.distanceToSquared(o.target)>c?(o.dispatchEvent(n2),Fe.copy(o.object.position),Te.copy(o.object.quaternion),ot.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Qe),o.domElement.removeEventListener("pointerdown",me),o.domElement.removeEventListener("pointercancel",ye),o.domElement.removeEventListener("wheel",Be),o.domElement.removeEventListener("pointermove",ie),o.domElement.removeEventListener("pointerup",ye),o.domElement.getRootNode().removeEventListener("keydown",ae,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",se),o._domElementKeyEvents=null)};let o=this,a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=a.NONE,c=1e-6,l=new Jl,h=new Jl,u=1,A=new j,i=new _e,f=new _e,d=new _e,m=new _e,p=new _e,g=new _e,B=new _e,b=new _e,v=new _e,w=new j,E=new _e,r=!1,y=[],x={},C=!1;function I(K){return K!==null?2*Math.PI/60*o.autoRotateSpeed*K:2*Math.PI/60/60*o.autoRotateSpeed}function M(K){let ue=Math.abs(K*.01);return Math.pow(.95,o.zoomSpeed*ue)}function Q(K){h.theta-=K}function k(K){h.phi-=K}let z=(function(){let K=new j;return function(Ie,Fe){K.setFromMatrixColumn(Fe,0),K.multiplyScalar(-Ie),A.add(K)}})(),S=(function(){let K=new j;return function(Ie,Fe){o.screenSpacePanning===!0?K.setFromMatrixColumn(Fe,1):(K.setFromMatrixColumn(Fe,0),K.crossVectors(o.object.up,K)),K.multiplyScalar(Ie),A.add(K)}})(),R=(function(){let K=new j;return function(Ie,Fe){let Te=o.domElement;if(o.object.isPerspectiveCamera){let ot=o.object.position;K.copy(ot).sub(o.target);let Xe=K.length();Xe*=Math.tan(o.object.fov/2*Math.PI/180),z(2*Ie*Xe/Te.clientHeight,o.object.matrix),S(2*Fe*Xe/Te.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(z(Ie*(o.object.right-o.object.left)/o.object.zoom/Te.clientWidth,o.object.matrix),S(Fe*(o.object.top-o.object.bottom)/o.object.zoom/Te.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function _(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function T(K){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(K,ue){if(!o.zoomToCursor)return;r=!0;let Ie=o.domElement.getBoundingClientRect(),Fe=K-Ie.left,Te=ue-Ie.top,ot=Ie.width,Xe=Ie.height;E.x=Fe/ot*2-1,E.y=-(Te/Xe)*2+1,w.set(E.x,E.y,1).unproject(o.object).sub(o.object.position).normalize()}function L(K){return Math.max(o.minDistance,Math.min(o.maxDistance,K))}function D(K){i.set(K.clientX,K.clientY)}function N(K){F(K.clientX,K.clientX),B.set(K.clientX,K.clientY)}function P(K){m.set(K.clientX,K.clientY)}function H(K){f.set(K.clientX,K.clientY),d.subVectors(f,i).multiplyScalar(o.rotateSpeed);let ue=o.domElement;Q(2*Math.PI*d.x/ue.clientHeight),k(2*Math.PI*d.y/ue.clientHeight),i.copy(f),o.update()}function G(K){b.set(K.clientX,K.clientY),v.subVectors(b,B),v.y>0?_(M(v.y)):v.y<0&&T(M(v.y)),B.copy(b),o.update()}function W(K){p.set(K.clientX,K.clientY),g.subVectors(p,m).multiplyScalar(o.panSpeed),R(g.x,g.y),m.copy(p),o.update()}function U(K){F(K.clientX,K.clientY),K.deltaY<0?T(M(K.deltaY)):K.deltaY>0&&_(M(K.deltaY)),o.update()}function q(K){let ue=!1;switch(K.code){case o.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(0,o.keyPanSpeed),ue=!0;break;case o.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(0,-o.keyPanSpeed),ue=!0;break;case o.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?Q(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(o.keyPanSpeed,0),ue=!0;break;case o.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?Q(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):R(-o.keyPanSpeed,0),ue=!0;break}ue&&(K.preventDefault(),o.update())}function V(K){if(y.length===1)i.set(K.pageX,K.pageY);else{let ue=Ae(K),Ie=.5*(K.pageX+ue.x),Fe=.5*(K.pageY+ue.y);i.set(Ie,Fe)}}function O(K){if(y.length===1)m.set(K.pageX,K.pageY);else{let ue=Ae(K),Ie=.5*(K.pageX+ue.x),Fe=.5*(K.pageY+ue.y);m.set(Ie,Fe)}}function X(K){let ue=Ae(K),Ie=K.pageX-ue.x,Fe=K.pageY-ue.y,Te=Math.sqrt(Ie*Ie+Fe*Fe);B.set(0,Te)}function ee(K){o.enableZoom&&X(K),o.enablePan&&O(K)}function ne(K){o.enableZoom&&X(K),o.enableRotate&&V(K)}function te(K){if(y.length==1)f.set(K.pageX,K.pageY);else{let Ie=Ae(K),Fe=.5*(K.pageX+Ie.x),Te=.5*(K.pageY+Ie.y);f.set(Fe,Te)}d.subVectors(f,i).multiplyScalar(o.rotateSpeed);let ue=o.domElement;Q(2*Math.PI*d.x/ue.clientHeight),k(2*Math.PI*d.y/ue.clientHeight),i.copy(f)}function oe(K){if(y.length===1)p.set(K.pageX,K.pageY);else{let ue=Ae(K),Ie=.5*(K.pageX+ue.x),Fe=.5*(K.pageY+ue.y);p.set(Ie,Fe)}g.subVectors(p,m).multiplyScalar(o.panSpeed),R(g.x,g.y),m.copy(p)}function Z(K){let ue=Ae(K),Ie=K.pageX-ue.x,Fe=K.pageY-ue.y,Te=Math.sqrt(Ie*Ie+Fe*Fe);b.set(0,Te),v.set(0,Math.pow(b.y/B.y,o.zoomSpeed)),_(v.y),B.copy(b);let ot=(K.pageX+ue.x)*.5,Xe=(K.pageY+ue.y)*.5;F(ot,Xe)}function $(K){o.enableZoom&&Z(K),o.enablePan&&oe(K)}function de(K){o.enableZoom&&Z(K),o.enableRotate&&te(K)}function me(K){o.enabled!==!1&&(y.length===0&&(o.domElement.setPointerCapture(K.pointerId),o.domElement.addEventListener("pointermove",ie),o.domElement.addEventListener("pointerup",ye)),!re(K)&&(De(K),K.pointerType==="touch"?le(K):he(K)))}function ie(K){o.enabled!==!1&&(K.pointerType==="touch"?Ee(K):Ce(K))}function ye(K){switch(Re(K),y.length){case 0:o.domElement.releasePointerCapture(K.pointerId),o.domElement.removeEventListener("pointermove",ie),o.domElement.removeEventListener("pointerup",ye),o.dispatchEvent(r2),s=a.NONE;break;case 1:let ue=y[0],Ie=x[ue];le({pointerId:ue,pageX:Ie.x,pageY:Ie.y});break}}function he(K){let ue;switch(K.button){case 0:ue=o.mouseButtons.LEFT;break;case 1:ue=o.mouseButtons.MIDDLE;break;case 2:ue=o.mouseButtons.RIGHT;break;default:ue=-1}switch(ue){case Vr.DOLLY:if(o.enableZoom===!1)return;N(K),s=a.DOLLY;break;case Vr.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enablePan===!1)return;P(K),s=a.PAN}else{if(o.enableRotate===!1)return;D(K),s=a.ROTATE}break;case Vr.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(o.enableRotate===!1)return;D(K),s=a.ROTATE}else{if(o.enablePan===!1)return;P(K),s=a.PAN}break;default:s=a.NONE}s!==a.NONE&&o.dispatchEvent(bf)}function Ce(K){switch(s){case a.ROTATE:if(o.enableRotate===!1)return;H(K);break;case a.DOLLY:if(o.enableZoom===!1)return;G(K);break;case a.PAN:if(o.enablePan===!1)return;W(K);break}}function Be(K){o.enabled===!1||o.enableZoom===!1||s!==a.NONE||(K.preventDefault(),o.dispatchEvent(bf),U(Se(K)),o.dispatchEvent(r2))}function Se(K){let ue=K.deltaMode,Ie={clientX:K.clientX,clientY:K.clientY,deltaY:K.deltaY};switch(ue){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return K.ctrlKey&&!C&&(Ie.deltaY*=10),Ie}function ae(K){K.key==="Control"&&(C=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(K){K.key==="Control"&&(C=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function se(K){o.enabled===!1||o.enablePan===!1||q(K)}function le(K){switch(we(K),y.length){case 1:switch(o.touches.ONE){case Kr.ROTATE:if(o.enableRotate===!1)return;V(K),s=a.TOUCH_ROTATE;break;case Kr.PAN:if(o.enablePan===!1)return;O(K),s=a.TOUCH_PAN;break;default:s=a.NONE}break;case 2:switch(o.touches.TWO){case Kr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;ee(K),s=a.TOUCH_DOLLY_PAN;break;case Kr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ne(K),s=a.TOUCH_DOLLY_ROTATE;break;default:s=a.NONE}break;default:s=a.NONE}s!==a.NONE&&o.dispatchEvent(bf)}function Ee(K){switch(we(K),s){case a.TOUCH_ROTATE:if(o.enableRotate===!1)return;te(K),o.update();break;case a.TOUCH_PAN:if(o.enablePan===!1)return;oe(K),o.update();break;case a.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;$(K),o.update();break;case a.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;de(K),o.update();break;default:s=a.NONE}}function Qe(K){o.enabled!==!1&&K.preventDefault()}function De(K){y.push(K.pointerId)}function Re(K){delete x[K.pointerId];for(let ue=0;ue<y.length;ue++)if(y[ue]==K.pointerId){y.splice(ue,1);return}}function re(K){for(let ue=0;ue<y.length;ue++)if(y[ue]==K.pointerId)return!0;return!1}function we(K){let ue=x[K.pointerId];ue===void 0&&(ue=new _e,x[K.pointerId]=ue),ue.set(K.pageX,K.pageY)}function Ae(K){let ue=K.pointerId===y[0]?y[1]:y[0];return x[ue]}o.domElement.addEventListener("contextmenu",Qe),o.domElement.addEventListener("pointerdown",me),o.domElement.addEventListener("pointercancel",ye),o.domElement.addEventListener("wheel",Be,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",ae,{passive:!0,capture:!0}),this.update()}};var j5=18/36;function vl(e){return 2*Math.atan(j5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(vl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Bf=-.135;function J5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Bf+t*(-.2068-Bf))*n}var s2=.122,Yb={w:3840,h:1600,ax:3840*(.5-Bf),ay:1600*(.5+s2)};function i2({canvas:e}){let t=new Gi(vl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:s2};function o(){t.setViewOffset(innerWidth,innerHeight,J5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let a=new j(3,4.45,120),s=new j(8,4.45,0);t.position.copy(a);let c=new gl(t,e);c.target.copy(s),c.enableDamping=!0,c.dampingFactor=.06,c.minDistance=6,c.maxDistance=320,c.maxPolarAngle=Math.PI*.495;let l=null,h=()=>{};function u(p){l=p.FLY,h=()=>p.syncFromCamera()}function A(p,g,B,b,v,w){return t.position.set(p,g,B),t.lookAt(b,v,w),h(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function i(p){if(l.on=p==="fly",l.on)c.update(),h(),c.enabled=!1;else{let B=new j;t.getWorldDirection(B),c.target.copy(t.position).addScaledVector(B,60),t.rotation.z=0,t.fov=l.fov0,o(),c.enabled=!0,c.update()}let g=document.getElementById("c-cam");g&&g.value!==p&&(g.value=p)}function f(){c.enabled=!1,t.position.copy(a),c.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=vl(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,h();let p=document.getElementById("c-cam");p&&(p.value="fly")}let d=1.33;function m(){f(),t.position.lerpVectors(s,a,d),c.target.copy(s)}return{camera:t,controls:c,heroFov:vl,HORIZON:n,applyHorizon:o,HERO_POS:a,HERO_TARGET:s,DEFAULT_PULLBACK:d,LOOKAT:A,setCamMode:i,restoreHero:f,restoreDefault:m,bindFly:u}}var Io=.008333333333333333,X5=Io*Io,If=Math.exp(-.7*Io),$5=28,Ci=class{constructor({nx:t,ny:n,positions:o,pins:a}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let s=[];this.accumulator=0,this.time=0;let c=(u,A,i)=>{let f=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[A*3+d]));s.push({a:u,b:A,length:f,compliance:i})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let i=u*t+A;A+1<t&&c(i,i+1,1e-8),u+1<n&&c(i,i+t,1e-8),A+1<t&&u+1<n&&(c(i,i+t+1,5e-8),c(i+1,i+t,5e-8)),A+2<t&&c(i,i+2,2e-4),u+2<n&&c(i,i+2*t,2e-4)}let l=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),h=l.length;this.ends=new Int32Array(h*2),this.length=new Float64Array(h),this.alpha=new Float64Array(h),this.lambda=new Float64Array(h),this.share=new Float64Array(h),this.give=new Float64Array(h*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/X5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=a[0],i=1/0;for(let f of a){let d=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[f*3+m]));d<i&&(i=d,A=f)}this.tetherPin[u]=A*3,this.tetherLength[u]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Io;)this.substep(n,o),this.accumulator-=Io}substep(t,n){let{x:o,previous:a,velocity:s,inv:c,rest:l,nx:h,ny:u}=this,A=c.length;a.set(o),this.time+=Io;let i=this.time*2.6,f=this.time*4.3;for(let r=0,y=0,x=0;r<A;r++,++x===h&&(x=0,y++)){let C=r*3;if(!c[r]){o[C]=l[C],o[C+1]=l[C+1],o[C+2]=l[C+2],s[C]=s[C+1]=s[C+2]=0;continue}let I=x>0?C-3:C,M=x+1<h?C+3:C,Q=y>0?C-3*h:C,k=y+1<u?C+3*h:C,z=a[M]-a[I],S=a[M+1]-a[I+1],R=a[M+2]-a[I+2],_=a[k]-a[Q],T=a[k+1]-a[Q+1],F=a[k+2]-a[Q+2],L=S*F-R*T,D=R*_-z*F,N=z*T-S*_,P=Math.sqrt(L*L+D*D+N*N)||1;L/=P,D/=P,N/=P;let H=t(a[C],a[C+1],a[C+2]),G=H[0],W=H[1],U=G-s[C],q=-s[C+1],V=W-s[C+2],O=U*L+q*D+V*N,X=Math.sqrt(G*G+W*W),ee=Math.max(0,Math.min(1,(3.5-X)/1.5)),ne=1+3*ee*ee*(3-2*ee),te=l[C]*.72+l[C+2]*.61,oe=ee*Math.min(1.3,X*1.35)*(.72*Math.sin(i+te+l[C+1]*.65)+.28*Math.sin(f+te*1.7-l[C+1]*1.2)),Z=O+oe,$=Math.max(-28,Math.min(28,1.05*ne*Z*Math.abs(Z))),de=(.06+.18*Math.min(10,Math.sqrt(U*U+q*q+V*V)))*(1+1.8*ee);s[C]=(s[C]+($*L+de*(U-O*L))*Io)*If,s[C+1]=(s[C+1]+($*D+de*(q-O*D)-9.81)*Io)*If,s[C+2]=(s[C+2]+($*N+de*(V-O*N))*Io)*If,o[C]+=s[C]*Io,o[C+1]+=s[C+1]*Io,o[C+2]+=s[C+2]*Io}let{ends:d,give:m,length:p,alpha:g,lambda:B,share:b,tetherPin:v,tetherLength:w}=this,E=p.length;B.fill(0);for(let r=0;r<$5;r++){for(let y=0;y<E;y++){let x=d[y*2],C=d[y*2+1],I=o[C]-o[x],M=o[C+1]-o[x+1],Q=o[C+2]-o[x+2],k=Math.sqrt(I*I+M*M+Q*Q)||1e-9,z=(p[y]-k-g[y]*B[y])*b[y];B[y]+=z;let S=z/k,R=m[y*2]*S,_=m[y*2+1]*S;o[x]-=R*I,o[x+1]-=R*M,o[x+2]-=R*Q,o[C]+=_*I,o[C+1]+=_*M,o[C+2]+=_*Q}for(let y=0;y<A;y++)if(c[y]){let x=y*3,C=v[y],I=w[y],M=o[x]-l[C],Q=o[x+1]-l[C+1],k=o[x+2]-l[C+2],z=M*M+Q*Q+k*k;if(z>I*I){let S=I/Math.sqrt(z);o[x]=l[C]+M*S,o[x+1]=l[C+1]+Q*S,o[x+2]=l[C+2]+k*S}o[x+1]<n&&(o[x+1]=n)}}for(let r=0;r<A;r++)if(c[r]){let y=r*3;s[y]=(o[y]-a[y])/Io,s[y+1]=(o[y+1]-a[y+1])/Io,s[y+2]=(o[y+2]-a[y+2])/Io}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function c2(e,t){let n=new Map,o=[],a=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[c,l,h]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(i,f,d)=>e[i+d]-e[f+d],A=[0,1,2].map(i=>{let f=(i+1)%3,d=(i+2)%3;return u(h,l,f)*u(c,l,d)-u(h,l,d)*u(c,l,f)});for(let i of[c,l,h])for(let f=0;f<3;f++)a[i+f]+=A[f]}for(let s=0;s<a.length;s+=3){let c=1/(Math.hypot(a[s],a[s+1],a[s+2])||1);a[s]*=c,a[s+1]*=c,a[s+2]*=c}for(let s=0;s<e.length/3;s++){let c=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),l=n.get(c);if(!l){n.set(c,[[s]]);continue}let h=l.find(([u])=>a[u*3]*a[s*3]+a[u*3+1]*a[s*3+1]+a[u*3+2]*a[s*3+2]>.15);h?h.push(s):l.push([s])}for(let s of n.values())for(let c of s)c.length>1&&o.push(c.length,...c);return Int32Array.from(o)}function l2(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,a=0,s=0,c=n+1+t[n];for(let h=n+1;h<c;h++){let u=t[h]*3;o+=e[u],a+=e[u+1],s+=e[u+2]}let l=1/(Math.sqrt(o*o+a*a+s*s)||1);o*=l,a*=l,s*=l;for(let h=n+1;h<c;h++){let u=t[h]*3;e[u]=o,e[u+1]=a,e[u+2]=s}}}function Z5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),a=new Int32Array(4*o.length),s=new Float64Array(a.length),c=new Float64Array(o.length);for(let l=0;l<o.length;l++){let h=n[l];o[l]=h.id,c[l]=h.blend,a.set(h.keys,l*4),s.set(h.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:a,weights:s,blend:c}})}var ey=1/30;function f2(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let a=this.bind(o);for(;!a.next().done;);},async prepare(o,a){let s=this.bind(o),c=performance.now();for(;!s.next().done;)performance.now()-c<4||(await a(),c=performance.now())},*bind(o){let a=o.geometry,s=a.attributes.position,c=Float32Array.from(s.array),l=s.count;o.updateWorldMatrix(!0,!1);for(let S=0;S<l;S++)c[S*3+1]=-s.getZ(S),c[S*3+2]=s.getY(S);let h=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(h),A=new e.Vector3(u.z,0,-u.x),i=S=>.208+.12*S*S,f=new Uint8Array(l),d=Int32Array.from({length:l},(S,R)=>R),m=S=>{for(;d[S]!==S;)d[S]=d[d[S]],S=d[S];return S},p=(S,R)=>{f[S]&&f[R]&&(d[m(S)]=m(R))},g=new Map;for(let S=0;S<l;S++){S%2048||(yield);let R=c[S*3],_=c[S*3+2];if(f[S]=Math.abs(R)<.858&&_<i(R)-.012,!f[S])continue;let T=R>.704?1:0,F=Math.round(R*1e4),L=Math.round(c[S*3+1]*1e4),D=Math.round(_*1e4),N=Math.abs(F)<5e4&&Math.abs(L)<5e4&&Math.abs(D)<5e4?(((F+5e4)*100001+(L+5e4))*100001+(D+5e4))*2+T:`${F},${L},${D},${T}`;g.has(N)?p(S,g.get(N)):g.set(N,S)}let B=a.index?.array||Uint32Array.from({length:l},(S,R)=>R);for(let S=0;S<B.length;S+=3)for(let R=0;R<3;R++){!R&&!(S%6144)&&(yield);let _=B[S+R],T=B[S+(R+1)%3];c[_*3]>.704==c[T*3]>.704&&p(_,T)}let b=new Map;for(let S=0;S<l;S++){if(S%4096||(yield),!f[S])continue;let R=m(S);b.has(R)||b.set(R,[]),b.get(R).push(S)}let v=[...b.values()].filter(S=>S.length>150),w=.004,E=.003,r=new Map,y=new Uint8Array(l),x=(S,R,_)=>Math.abs(S)<5e4&&Math.abs(R)<5e4&&Math.abs(_)<5e4?((S+5e4)*100001+(R+5e4))*100001+(_+5e4):`${S},${R},${_}`,C=0;for(let S=0;S<v.length;S++)for(let R of v[S]){C++%1024||(yield),y[R]=1;let _=x(Math.floor(c[R*3]/w),Math.floor(c[R*3+1]/w),Math.floor(c[R*3+2]/w));r.has(_)||r.set(_,[]),r.get(_).push({id:R,garment:S})}for(let S=0;S<l;S++)if(f[S]&&!y[S]){C++%384||(yield);let R=c[S*3],_=c[S*3+1],T=c[S*3+2],F=Math.floor(R/w),L=Math.floor(_/w),D=Math.floor(T/w),N=-1,P=E*E;for(let H=-1;H<=1;H++)for(let G=-1;G<=1;G++)for(let W=-1;W<=1;W++)for(let U of r.get(x(F+H,L+G,D+W))||[]){let q=U.id*3,V=R-c[q],O=_-c[q+1],X=T-c[q+2],ee=V*V+O*O+X*X;ee<P&&(P=ee,N=U.garment)}N>=0&&v[N].push(S)}yield,N0(o),a.computeBoundingSphere(),o.boundingSphere=a.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let I=new Int8Array(l).fill(-1);v.forEach((S,R)=>{for(let _ of S)I[_]=R});let M=this.line=K1(a,S=>I[S]>=0);a.index&&a.setIndex(M.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let Q=[];for(let S of v){let R=1/0,_=-1/0,T=1/0;for(let U of S)R=Math.min(R,c[U*3]),_=Math.max(_,c[U*3]),T=Math.min(T,c[U*3+2]);let F=h.getMaxScaleOnAxis(),L=(_-R)*F,D=Math.max(5,Math.ceil(L/.09)+1),N=Math.max(5,Math.ceil((i((R+_)/2)-T)*F/.09)+1),P=[],H=new e.Vector3;for(let U=0;U<N;U++)for(let q=0;q<D;q++){let V=R+(_-R)*q/(D-1),O=U/(N-1);H.set(V,0,i(V)+(T-i(V))*O).applyMatrix4(h),P.push(...H.toArray())}let G=new Ci({nx:D,ny:N,positions:P,pins:[0,D-1]}),W=[];for(let U of S){C++%1024||(yield);let q=c[U*3],V=c[U*3+2],O=Math.max(0,Math.min(D-1.00001,(q-R)/(_-R)*(D-1))),X=Math.max(0,Math.min(N-1.00001,(i(q)-V)/(i(q)-T)*(N-1))),ee=Math.floor(O),ne=Math.floor(X),te=O-ee,oe=X-ne,Z=[ne*D+ee,ne*D+ee+1,(ne+1)*D+ee,(ne+1)*D+ee+1],$=[(1-te)*(1-oe),te*(1-oe),(1-te)*oe,te*oe],de=(i(q)-V)*F,me=Math.min(1,Math.max(0,(de-.03)/.09));W.push({id:U,keys:Z,weights:$,blend:me})}this.garments.push({patch:G,binding:W,normal:A}),Q.push({ids:S,w:(_-R)*F,x:(R+_)/2,at:U=>[(c[U*3]-R)*F,(i(c[U*3])-c[U*3+2])*F]})}yield;let k=O1(l,Q.sort((S,R)=>S.x-R.x),a.index?.array),z=Q.map(S=>{let R=Math.ceil(S.w*100)+1,_=new Float64Array(R),T=new Uint16Array(R);for(let F of S.ids)if(k[F*4+1]<900){let D=Math.min(R-1,Math.floor(k[F*4]/100));_[D]+=k[F*4+2],T[D]++}return F=>{let L=F*100-.5,D=Math.floor(L),N=P=>{for(let H=0;H<9;H++)for(let G of[P-H,P+H])if(G>=0&&G<R&&T[G])return _[G]/T[G];return 0};return N(D)+(N(D+1)-N(D))*(L-D)}});for(let S of M.strays){let R=-1,_=null,T=.1;Q.forEach((F,L)=>{let D=F.at(S),N=Math.max(-D[0],D[0]-F.w,0);(N<T||N===T&&R>=0&&F.w<Q[R].w)&&(T=N,R=L,_=[Math.min(F.w,Math.max(0,D[0])),Math.max(0,D[1])])}),R>=0&&(k[S*4]=_[0]*1e4,k[S*4+1]=_[1]*1e4,k[S*4+2]=z[R](_[0]),k[S*4+3]=R+2)}a.setAttribute("aCloth",new e.BufferAttribute(k,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((S,R)=>S+R.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let a;try{a=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let s=this.mesh.geometry,c=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(A,i)=>i);a.onmessage=A=>{let i=A.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let f=new Float32Array(i.data),d=f.length,m=this.from;if(!this.to)this.from=f.slice();else if(this.alpha===1)this.from=this.to;else{let B=this.from,b=this.to,v=this.alpha;for(let w=0;w<d;w++)B[w]+=(b[w]-B[w])*v;m=b}let p=performance.now(),g=this.lastResultAt?(p-this.lastResultAt)/1e3:0;this.lastResultAt=p,this.to=f,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(g,.25),.001),this.buffer=m?m.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},a.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),h=Z5(this),u=[c.buffer,l.buffer];for(let A of h)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);a.postMessage({type:"init",rest:l,index:c,garments:h,dir:o.dir,top:o.top},u),this.worker=a,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,ey);let c=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(c&&this.ran>8)){let[l,h]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:h,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),c)return;let l=this.from,h=this.to,u=this.alpha,A=this.position.array,i=this.normal.array,f=this.affected;for(let d=0;d<f.length;d++){let m=f[d]*3,p=d*6;A[m]=l[p]+(h[p]-l[p])*u,A[m+1]=l[p+1]+(h[p+1]-l[p+1])*u,A[m+2]=l[p+2]+(h[p+2]-l[p+2])*u;let g=l[p+3]+(h[p+3]-l[p+3])*u,B=l[p+4]+(h[p+4]-l[p+4])*u,b=l[p+5]+(h[p+5]-l[p+5])*u,v=Math.sqrt(g*g+B*B+b*b)||1;i[m]=g/v,i[m+1]=B/v,i[m+2]=b/v}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,s=this.normal.array;for(let{patch:c,binding:l}of this.garments){c.step(o,t);for(let{id:h,keys:u,weights:A,blend:i}of l)for(let f=0;f<3;f++){let d=0;for(let m=0;m<4;m++)d+=(c.x[u[m]*3+f]-c.rest[u[m]*3+f])*A[m];a[h*3+f]=this.rest[h*3+f]+d*i,s[h*3+f]=this.restNormal[h*3+f]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),l2(this.normal.array,this.joined||=c2(this.rest,this.mesh.geometry.index.array))}}}function A2({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},s=e;function c(b,v){let w=Math.sin(b*127.1+v*311.7)*43758.5453;return w-Math.floor(w)}let l=new Float64Array(256*6).fill(NaN);function h(b,v,w){l[b]=v,l[b+1]=w,l[b+2]=c(v,w),l[b+3]=c(v+1,w),l[b+4]=c(v,w+1),l[b+5]=c(v+1,w+1)}function u(b,v){let w=((v&15)*16+(b&15))*6;return(l[w]!==b||l[w+1]!==v)&&h(w,b,v),w+2}function A(b,v){let w=Math.floor(b),E=Math.floor(v),r=b-w,y=v-E;r=r*r*(3-2*r),y=y*y*(3-2*y);let x=u(w,E),C=l[x],I=l[x+1],M=l[x+2],Q=l[x+3];return(C*(1-r)+I*r)*(1-y)+(M*(1-r)+Q*r)*y}let i=qs.toHalfFloat;function f(){let b=0,v=0;for(;b===0;)b=Math.random();for(;v===0;)v=Math.random();return Math.sqrt(-2*Math.log(b))*Math.cos(2*Math.PI*v)}let d={x:NaN,y:NaN,z:NaN},m={dir:new _e(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(b){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*b+w*Math.sqrt(b)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*b,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(b,v,w,E){return d.x=b,d.y=v,d.z=w,this.atPoint(d,E)},atPoint({x:b,y:v,z:w},E){let r=this.dir,y=b*r.x+w*r.y-this.adv,x=-b*r.y+w*r.x,C=A(y*.04,x*.1),I=A(y*.17+7.3,x*.24-3.1),M=.45+1*C+.35*(I-.5),Q=.55+.45*Math.min(Math.max((v-s+.4)/5,0),1),k=this.U*M*Q,z=(I-.5)*.45,S=Math.cos(z),R=Math.sin(z);return E.x=k*(r.x*S-r.y*R),E.y=k*(r.x*R+r.y*S),E}},p={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new _e},uSize:{value:new _e(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(b){this.box=b;let v=this.W*this.H;this.d=new Float32Array(v*2),this.v=new Float32Array(v*2),this.w0=new Float32Array(v);for(let w=0;w<this.H;w++)for(let E=0;E<this.W;E++)this.w0[w*this.W+E]=2*Math.PI*(1.15+.09*(A(E*.11,w*.13)-.5));this.data=new Uint16Array(v*4),this.tex=new Ro(this.data,this.W,this.H,Ho,Fo),this.tex.minFilter=this.tex.magFilter=Gt,this.tex.wrapS=this.tex.wrapT=Kn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(b.min.x,b.min.z),this.uSize.value.set(b.max.x-b.min.x,b.max.z-b.min.z)},step(b){if(!this.box)return;let{W:v,H:w,d:E,v:r,w0:y,data:x}=this,C=this.uSize.value.x/v,I=this.uSize.value.y/w,M=this.uMin.value.x,Q=this.uMin.value.y,k=.38,z=.7,S=.16,R=3,_=m.dir.x,T=m.dir.y,F=m.adv,L=m.U,D=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),N=NaN,P=NaN,H=0,G=0,W=0,U=0,q=NaN,V=NaN,O=0,X=0,ee=0,ne=0;for(let te=0;te<w;te++){let oe=Q+(te+.5)*I,Z=oe*T,$=oe*_;for(let de=0;de<v;de++){let me=te*v+de,ie=me*2,ye=M+(de+.5)*C,he=ye*_+Z-F,Ce=-ye*T+$,Be=he*.04,Se=Ce*.1,ae=Math.floor(Be),pe=Math.floor(Se);if(Be-=ae,Se-=pe,Be=Be*Be*(3-2*Be),Se=Se*Se*(3-2*Se),ae!==N||pe!==P){N=ae,P=pe;let fe=u(ae,pe);H=l[fe],G=l[fe+1],W=l[fe+2],U=l[fe+3]}let se=(H*(1-Be)+G*Be)*(1-Se)+(W*(1-Be)+U*Be)*Se;if(Be=he*.17+7.3,Se=Ce*.24-3.1,ae=Math.floor(Be),pe=Math.floor(Se),Be-=ae,Se-=pe,Be=Be*Be*(3-2*Be),Se=Se*Se*(3-2*Se),ae!==q||pe!==V){q=ae,V=pe;let fe=u(ae,pe);O=l[fe],X=l[fe+1],ee=l[fe+2],ne=l[fe+3]}let le=(O*(1-Be)+X*Be)*(1-Se)+(ee*(1-Be)+ne*Be)*Se,Ee=L*(.45+1*se+.35*(le-.5))*D,Qe=(le-.5)*.45,De=Math.cos(Qe),Re=Math.sin(Qe),re=Ee*(_*De-T*Re),we=Ee*(_*Re+T*De),Ae=Math.sqrt(re*re+we*we),ke=y[me],K=de>0?ie-2:ie,ue=de<v-1?ie+2:ie,Ie=te>0?ie-2*v:ie,Fe=te<w-1?ie+2*v:ie,Te=E[K]+E[ue]+E[Ie]+E[Fe]-4*E[ie],ot=E[K+1]+E[ue+1]+E[Ie+1]+E[Fe+1]-4*E[ie+1],Xe=z*Ae*re-ke*ke*E[ie]-2*k*ke*r[ie]+R*Te,Ne=z*Ae*we-ke*ke*E[ie+1]-2*k*ke*r[ie+1]+R*ot;r[ie]+=Xe*b,r[ie+1]+=Ne*b,E[ie]+=r[ie]*b,E[ie+1]+=r[ie+1]*b;let ct=Math.sqrt(E[ie]*E[ie]+E[ie+1]*E[ie+1]);ct>S&&(E[ie]*=S/ct,E[ie+1]*=S/ct),x[me*4]=i(E[ie]),x[me*4+1]=i(E[ie+1]),x[me*4+2]=i(Ae)}}this.tex.needsUpdate=!0}},g=new _e,B=f2(Ke,(b,v,w)=>(m.at(b,v,w,g),[g.x,g.y]),n?null:{url:t,dir:m.dir.toArray(),top:s,state:()=>[m.U,m.adv]});return{WIND:a,Wind:m,Grass:p,Cloth:B}}function u2({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),a=n&&n.querySelector(".pct"),s=-1,c=0,l=0,h=0,u="loading",A=d=>{if(!Number.isFinite(d))return;c=Math.max(c,Math.min(1,d));let m=c===1?100:Math.min(99,Math.round(c*100));m!==s&&(s=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),a&&(a.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},i=d=>{Number.isFinite(d)&&(l=Math.max(l,d),A(l))},f=d=>{clearInterval(h),h=setInterval(()=>{if(c>=d-5e-4){clearInterval(h);return}A(Math.max(l,c+(d-c)*.08))},120)};return A(.02),e(d=>{if(d.type==="progress"&&d.total)i(.02+.43*Math.min(1,d.loaded/d.total));else if(d.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[d.stage];m&&typeof d.frac=="number"?(clearInterval(h),i(m[0]+(m[1]-m[0])*Math.min(1,d.frac))):m&&(i(m[0]),f(d.stage==="warming"?.855:m[1]))}else d.type==="ready"&&(clearInterval(h),i(1))}),addEventListener("message",d=>{d.origin!==location.origin||d.source!==window.parent||!d.data||u==="done"||d.data.isola==="progress"&&typeof d.data.f=="number"&&i(Math.min(.99,d.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(h),t())},get state(){return u}}}var ty=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),d2=e=>Math.atan2(Math.sin(e),Math.cos(e)),h2=1.9;function m2({camera:e,canvas:t,FLY:n,moving:o,groundY:a,trunk:s,onChange:c,enabled:l}){let h={eye:.62,yawOff:null,pitch:.035},u=()=>{if(h.yawOff!==null)return h.yawOff;let D=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*D*D*(3-2*D)},A=null,i=[],f="free",d=null,m=new $A,p=new _e,g=new j;function B(D){D.updateWorldMatrix(!0,!1);let N=D.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone(),H=N.attributes.position,G=-1/0,W=new j,U=(P.max.x-P.min.x)*.2,q=(P.min.z+P.max.z)/2;if(H&&H.array)for(let ee=0;ee<H.count;ee++)W.fromBufferAttribute(H,ee),Math.abs(W.x)<U&&W.z>q&&W.y>G&&(G=W.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let V=D.matrixWorld.clone(),O=new j(0,G,q+(P.max.z-q)*.15).applyMatrix4(V),X=new j().setFromMatrixColumn(V,2);X.y=0,X.normalize(),A={mat:V,inv:V.clone().invert(),bb:P,seat:O,fwd:X}}function b(D,N=0){D.updateWorldMatrix(!0,!1);let P=D.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();N&&H.expandByScalar(-N),i.push({inv:D.matrixWorld.clone().invert(),bb:H})}let v=new j,w=new j,E=new dt,r=new Pi,y=new j;function x(D,N,P,H,G){if(v.copy(P.origin).applyMatrix4(D),w.copy(P.direction).transformDirection(D),E.copy(N),H){let W=new j().setFromMatrixColumn(G,0).length(),U=new j().setFromMatrixColumn(G,1).length(),q=new j().setFromMatrixColumn(G,2).length();E.min.x-=H/W,E.max.x+=H/W,E.min.y-=H/U,E.max.y+=H/U,E.min.z-=H/q,E.max.z+=H/q}return r.set(v,w),r.intersectBox(E,y)?y.applyMatrix4(D.clone().invert()).distanceTo(P.origin):1/0}function C(D,N,P){if(!A||!l())return!1;let H=t.getBoundingClientRect();p.set((D-H.left)/H.width*2-1,-((N-H.top)/H.height)*2+1),e.updateMatrixWorld(),m.setFromCamera(p,e);let G=m.ray,W=A.seat.distanceTo(G.origin),U=H.height/2/Math.tan(e.fov*Math.PI/360),q=Math.max(.05,(P?14:4)*W/U),V=x(A.inv,A.bb,G,q,A.mat);if(!Number.isFinite(V))return!1;for(let O of i)if(x(O.inv,O.bb,G,0,null)<V-.3)return!1;if(s()){let O=s(),X=G.origin.x-O.x,ee=G.origin.z-O.z,ne=G.direction.x,te=G.direction.z,oe=ne*ne+te*te,Z=2*(X*ne+ee*te),$=X*X+ee*ee-.6*.6,de=Z*Z-4*oe*$;if(oe>1e-9&&de>0){let me=(-Z-Math.sqrt(de))/(2*oe);if(me>0&&me<V-.3&&G.origin.y+G.direction.y*me<O.top)return!1}}return!0}function I(){return{pos:A.seat.clone().add(g.set(0,h.eye,0)),yaw:d2(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:h.pitch}}function M(){let D=g.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),N=A.seat.clone().applyMatrix4(A.inv),P=D.clone().transformDirection(A.inv),H=new j;A.mat.decompose(new j,new oo,H);let G=1/0;for(let q of["x","z"])Math.abs(P[q])>1e-6&&(G=Math.min(G,((P[q]>0?A.bb.max[q]+h2/H[q]:A.bb.min[q]-h2/H[q])-N[q])/P[q]));let W=N.addScaledVector(P,G).applyMatrix4(A.mat).addScaledVector(D,.35),U=s();if(U){let q=W.x-U.x,V=W.z-U.z,O=Math.hypot(q,V);if(O<U.r+.2){let X=(U.r+.2)/Math.max(O,.001);W.x=U.x+q*X,W.z=U.z+V*X}}return W.y=Math.max(1.2,a(W.x,W.z)+1.8),{pos:W,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function Q(D,N,P){d={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:D,t:0,T:N,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(D.pos)*.06):0}}function k(D){if(!A||f==="in"||f==="seated")return;let N=I(),P=e.position.distanceTo(N.pos);f="in",c(!0),Q(N,D?0:Math.min(4.2,1.5+P/45),"seated"),D&&S(0)}function z(){f!=="seated"&&f!=="in"||(f="out",c(!1),Q(M(),1,"free"))}function S(D){if(f!=="free"){if((f==="seated"||f==="in")&&o()&&z(),n.vel.set(0,0,0),d){d.t+=D;let N=d.T>0?ty(d.t/d.T):1,P=d.from,H=d.to;e.position.lerpVectors(P.pos,H.pos,N),e.position.y+=d.lift*Math.sin(Math.PI*N),n.yaw=P.yaw+d2(H.yaw-P.yaw)*N,n.pitch=P.pitch+(H.pitch-P.pitch)*N,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N>=1&&(f=d.next,d=null);return}f==="seated"&&(e.position.copy(I().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let R=null,_=0,T=0,F=!1;t.addEventListener("pointerdown",D=>{D.isPrimary&&D.button===0&&(R={id:D.pointerId,x:D.clientX,y:D.clientY,t:performance.now()})}),addEventListener("pointerup",D=>{let N=R;if(R=null,!N||D.pointerId!==N.id)return;let P=D.pointerType!=="mouse",H=P?12:6;Math.hypot(D.clientX-N.x,D.clientY-N.y)>H||performance.now()-N.t>600||f==="free"&&C(D.clientX,D.clientY,P)&&k(!1)}),t.addEventListener("pointermove",D=>{if(D.pointerType!=="mouse"||D.buttons){F&&L(!1);return}let N=D.clientX,P=D.clientY,H=()=>{_=performance.now(),L(f==="free"&&C(N,P,!1))};clearTimeout(T),performance.now()-_>60?H():T=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>L(!1));function L(D){D!==F&&(F=D,document.body.classList.toggle("over-bench",D))}return{addBench:B,addOccluder:b,tick:S,sit:k,stand:z,holds:()=>f!=="free",release(){f!=="free"&&(f="free",d=null,c(!1))},get state(){return f},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:a(A.seat.x,A.seat.z)}},LOOK:h}}function p2(e,t){let n=e.matrixWorld.clone().invert(),o=new Ze,a=Zi(n),s=new Ao,c=new dt,l=new j,h=new j,u=[],A=new WeakMap;function i(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,g.matrixWorld),l.setFromMatrixPosition(o);let B=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!B||l.y<.2||l.y>3.2)return 0;let b=t.z[B>0?1:0];if(Math.abs(l.z-b)>5)return 0;o.multiply(g.projectionMatrixInverse);for(let v=0;v<4;v++)if(h.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(h.z-b)*B<.1||(h.sub(l),h.z*B>=0)||(h.multiplyScalar((b-.4*B-l.z)/h.z).add(l),!(h.x>t.x[0]+.6&&h.x<t.x[1]-.6&&h.y>-.35&&h.y<3.3)))return 0;return B}function f(g){g?.visible&&(g.visible=!1,u.push(g))}function d(g,B){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let b=A.get(g);b||(g.updateWorldMatrix(!0,!1),b=g.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,g.matrixWorld)),A.set(g,b)),(B>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&f(g)}function m(g,B,b,v,w){let E=i(g);if(E){if(f(B),w){o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let r=t.z[E>0?1:0],y=(x,C)=>{!x.visible||!x.geometry.boundingBox||(c.copy(a.local(x,C)),E>0?c.min.z=Math.max(c.min.z,r-.45):c.max.z=Math.min(c.max.z,r+.45),(c.isEmpty()||!s.intersectsBox(c))&&a.omit(x))};for(let{mesh:x,drift:C}of w)y(x,C);for(let x of b)y(x.mesh,1.05);for(let x of v)for(let C of x.meshes)y(C,1.05);return}for(let r of b)d(r.mesh,E);for(let r of v)for(let y of r.meshes)d(y,E)}}function p(){for(a.end();u.length;)u.pop().visible=!0}return{covered:i,begin:m,end:p}}var oy="6.0.21",ny="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function g2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var E2=typeof window>"u";function ry(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),a=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return a!==void 0&&s!==void 0?a>=7&&s>a?s:a:a??s}var mr=(()=>{if(E2)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),c=ry(e,o||a);return{isIpad:a,isMobile:s||o||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:c}})(),v2=34962;function ay(e,t,n){if(!n)return[t];let o="801621810",a="8016218135",s="80162181161",c=mr?.isIpad?[["a7",s,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(mr?.iOSVersion!==void 0&&mr.iOSVersion>=14)){let l=ly(e);if(l==="80162181255")c=c.filter(([,,h])=>h>=14);else{let h=c.filter(([,u])=>u===l);h.length&&(c=h)}}return c=cy(c,mr?.iOSVersion,!!mr?.isIpad),c.map(([l])=>`apple ${l} gpu`)}var sy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function iy(e,t){let n=sy.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function cy(e,t,n){if(!t)return e;let o=iy(t,n);return o?e.filter(([a])=>{if(a.startsWith("m"))return!0;let s=/^a(\d+)/.exec(a);return s?parseInt(s[1],10)>=o:!0}):e}function ly(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let a=e.createBuffer();e.bindBuffer(v2,a),e.bufferData(v2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let c=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,c),e.deleteProgram(o),e.deleteBuffer(a),c.join("")}function fy(e,t,n){return t==="apple gpu"?ay(e,t,n):[t]}function Si(e){"@babel/helpers - typeof";return Si=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Si(e)}function Ay(e,t){if(Si(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Si(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function uy(e){var t=Ay(e,"string");return Si(t)=="symbol"?t:t+""}function dy(e,t,n){return(t=uy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var x2=class extends Error{constructor(...e){super(...e),dy(this,"name","OutdatedBenchmarksError")}};function hy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Cf=[],y2=[];function my(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,a=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(a-1);)o--,a--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,a-=s,o===0)return a;let c,l=0,h,u,A=0,i=0;for(;A<o;)y2[A]=e.charCodeAt(s+A),Cf[A]=++A;for(;i<a;)for(c=t.charCodeAt(s+i),h=i++,l=i,A=0;A<o;A++)u=c===y2[A]?h:h+1,h=Cf[A],l=Cf[A]=h>l?u>l?l+1:u:u>h?h+1:u;return l}function py(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function gy(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function vy(e){return e!=null}var b2=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${oy}/dist/benchmarks`}={})=>{let c={},l=!1;if(E2)return{tier:0,type:"SSR"};let{isIpad:h=!!mr?.isIpad,isMobile:u=!!mr?.isMobile,screenSize:A=window.screen,loadBenchmarks:i=async r=>{let[y,...x]=await fetch(`${s}/${r}`).then(C=>C.json());if(parseInt(y.split(".")[0],10)<4)throw new x2("Detect GPU benchmark data is out of date. Please update to version 4x");return x}}=n,{renderer:f}=n,d=r=>{let y=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let x of y)if(r.includes(x))return x};async function m(r){let y=d(r);if(!y)return;let x=`${u?"m":"d"}-${y}${h?"-ipad":""}.json`,C=c[x]=c[x]??i(x),I;try{I=await C}catch(P){if(P instanceof x2)throw P;l=!0;return}let M=hy(r),Q=I.filter(([,P])=>P===M);Q.length||(Q=I.filter(([P])=>P.includes(r)));let k=Q.length;if(k===0)return;let z=py(r),[S,,,,R]=k>1?Q.map(P=>[P,my(z,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:Q[0],_=Number.MAX_VALUE,T,{devicePixelRatio:F}=window,L=A.width*F*A.height*F;for(let P of R){let[H,G]=P,W=H*G,U=Math.abs(L-W);U<_&&(_=U,T=P)}if(!T)return;let[,,D,N]=T;return[_,D,S,N]}let p=(r,y,x,C,I)=>({device:I,fps:C,gpu:x,isMobile:u,tier:r,type:y}),g,B="";if(f)f=g2(f),g=[f];else{let r=o||gy(mr?.isSafari12,a);if(!r)return p(0,"WEBGL_UNSUPPORTED");let y=mr?.isFirefox?null:r.getExtension("WEBGL_debug_renderer_info");if(f=y?r.getParameter(y.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),!f)return p(1,"FALLBACK");B=f,f=g2(f),g=fy(r,f,u)}if(!u&&f==="apple gpu")return p(w2(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(g.map(m))).filter(vy).sort(([r=Number.MAX_VALUE,y],[x=Number.MAX_VALUE,C])=>r===x?y-C:r-x);if(!b.length){let r=f.replace(/,/g,""),y=ny.find(x=>r.includes(x));return y?p(0,"BLOCKLISTED",y):l?p(1,"BENCHMARK_FETCH_FAILED",`${f} (${B})`):p(1,"FALLBACK",`${f} (${B})`)}let[,v,w,E]=b[0];return v===-1?p(0,"BLOCKLISTED",w,v,E):p(w2(v,u?e:t),"BENCHMARK",w,v,E)};function w2(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Sf=5e4,B2=e=>e.isInterleavedBufferAttribute?e.data:e,Mf=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function I2(e,t){let n=new Set;for(let a of t){for(let s of Object.values(a.geometry.attributes))n.add(B2(s));a.geometry.index&&n.add(a.geometry.index)}let o=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(s=>n.has(B2(s)))&&o.push(a)}),o}function C2(e,t,{workerUrl:n,ratio:o=.2,error:a=.03,far:s=null,farOnly:c=[],keep:l=new Set}){return new Promise((h,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(g){u(g);return}let i=[],f=performance.now(),d=0,m=(g,B,b,v)=>{let w=g.geometry,E=w.index,r=w.attributes.position;if(!E||!E.array||!r||w.groups.length)return;let y=r.count,x=new Float32Array(y*3);for(let I=0;I<y;I++)x[I*3]=r.getX(I),x[I*3+1]=r.getY(I),x[I*3+2]=r.getZ(I);let C=new Uint32Array(E.array);i.push({id:d,o:g,level:B,before:C.length/3,n:y}),A.postMessage({id:d++,index:C,positions:x,target:Math.max(3,Math.floor(C.length*b/3)*3),error:v/Mf(g),lock:B==="near"},[C.buffer,x.buffer])};for(let g of e)m(g,"near",g.userData.lightenRatio||o,g.userData.lightenError||a),s&&m(g,"far",s.ratio,s.error);if(s)for(let g of c)m(g,"far",s.ratio,s.error);if(!i.length){A.terminate(),h([]);return}let p=new Map;A.onerror=g=>{A.terminate(),u(g.error||new Error(g.message))},A.onmessage=({data:{id:g,index:B}})=>{if(p.set(g,B),p.size<i.length)return;A.terminate();for(let w of t)w.geometry.dispose();let b=new Map;for(let w of i){let E=p.get(w.id),r=new Le(w.n<=65536?new Uint16Array(E):E,1),y=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});w.level==="near"?(w.o.geometry.setIndex(r),y.near=r):y.far=r;let x=b.get(w.o)||b.set(w.o,[w.o.name,w.before,w.before,w.before]).get(w.o);x[w.level==="near"?2:3]=E.length/3}for(let w of t)l.has(w.geometry)||Wa(w,new Set);let v=[...b.values()];v.forEach(w=>w.push(Math.round(performance.now()-f))),h(v)}})}function S2(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,a=new Float32Array(o*3);for(let s=0;s<o;s++)a[s*3]=n.getX(s),a[s*3+1]=n.getY(s),a[s*3+2]=n.getZ(s);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n:o,scale:Mf(t)}})}function M2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:a=null}){return new Promise((s,c)=>{let l;try{l=new Worker(t,{type:"module"})}catch(f){c(f);return}let h=performance.now(),u=new Map,A=[];for(let f of e)if(f.before=f.index.length/3,A.push({j:f,ratio:n,error:o}),a)for(let d of a.errors)A.push({j:f,ratio:0,error:d,fine:!0});let i=A.length;if(!i){l.terminate(),s([]);return}l.onerror=f=>{l.terminate(),c(f.error||new Error(f.message))},l.onmessage=({data:{id:f,index:d}})=>{let{j:m,error:p,fine:g}=A[f],B=new Le(m.n<=65536?new Uint16Array(d):d,1),b=u.get(m)||u.set(m,[m.o.name,m.before,0]).get(m),v=m.o.userData.lod||(m.o.userData.lod={near:m.o.geometry.index,far:null,on:"near"});if(g?((b.fine||={})[p]=d.length/3,d.length<v.near.count/2&&((v.fine||=[]).push({error:p,index:B}),v.fine.sort((w,E)=>w.error-E.error))):(v.far=B,b[2]=d.length/3),--i===0){if(l.terminate(),a)for(let{o:E}of e){let{near:r,fine:y}=E.userData.lod;y&&yy(E,a.moving.includes(E)?y.at(-1).index:r)}let w=[...u.values()];w.forEach(E=>E.push(Math.round(performance.now()-h))),s(w)}},A.forEach(({j:f,ratio:d,error:m},p)=>{let g=A[p+1]?.j!==f,B=g?f.index:f.index.slice(),b=g?f.positions:f.positions.slice();l.postMessage({id:p,index:B,positions:b,target:Math.max(3,Math.floor(f.before*d)*3),error:m/f.scale,lock:!1},[B.buffer,b.buffer]),g&&(f.index=f.positions=null)})})}var xy=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Rf(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,a=s=>{let c=new Float32Array(o*s.itemSize);for(let l=0,h=0;l<o;l++)for(let u=0;u<s.itemSize;u++)c[h++]=s.getComponent(l,u);return c};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:a(n.attributes.position),scale:Mf(t),stretch:xy(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:a(n.attributes[s])}))}})}function Qf(e,t=3e3,n=()=>!1){let o=new Map,a=[];return e.traverse(s=>{s.isMesh&&o.set(s.geometry,(o.get(s.geometry)||0)+1)}),e.traverse(s=>{let c=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(s.material)||!c.index||(s.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||s.onBeforeRender!==La.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(c.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===za)||n(s)||a.push(s)}),a}function R2(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((a,s)=>{if(!e.length){a([]);return}let c;try{c=new Worker(t,{type:"module"})}catch(i){s(i);return}let l=[],h=performance.now(),u=0,A=()=>{let{o:i,index:f,positions:d,attributes:m,scale:p,stretch:g}=e[u];c.postMessage({mesh:{index:f,positions:d,attributes:m,scale:p,stretch:g,errors:n,keep:i.userData.keepThin??.5}})};c.onerror=i=>{c.terminate(),s(i.error||new Error(i.message))},c.onmessage=({data:i})=>{let f=e[u],d=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},m=d.near.count,p=[f.o.name,f.index.length/3,m/3];i.forEach((g,B)=>{g.length>m/1.5||(m=g.length,p.push(m/3),(d.fine||=[]).push({error:n[B],index:new Le(f.n<=65536?new Uint16Array(g):g,1)}))}),l.push(p),o(f),f.index=f.positions=f.attributes=null,++u<e.length?A():(c.terminate(),l.ms=Math.round(performance.now()-h),a(l))},A()})}function yy(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function va({at:e=80,back:t=65}){let n=[],o=new j,a=new j;function s(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let c=!1;function l(f){c=!1;for(let d of n){let m=d.userData.lod;if(!m||!m.far)continue;o.copy(d.geometry.boundingSphere.center).applyMatrix4(d.matrixWorld),d.getWorldScale(a);let p=o.distanceTo(f.position)-d.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);m.on==="near"&&p>e?(d.geometry.setIndex(m.far),m.on="far",c=!0):m.on==="far"&&p<t&&(d.geometry.setIndex(m.near),m.on="near",c=!0)}}function h(f){return l(f),c}function u(){for(let f of n){let d=f.userData.lod;d&&d.far&&d.on==="near"&&f.geometry.setIndex(d.far)}}function A(){for(let f of n){let d=f.userData.lod;if(d&&d.far&&d.on==="near"){let m=d.drawn||d.near;f.geometry.index!==m&&f.geometry.setIndex(m)}}}function i(f,d,m=1/3){for(let p of n){let g=p.userData.lod;if(!g.fine)continue;o.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let B=o.distanceTo(f.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),b=g.on==="far"?g.far:g.near;for(let{error:v,index:w}of g.fine)w.count<b.count&&B>(g.drawn===w?.9:1)*v*d/m&&(b=w);g.drawn=b,p.geometry.index!==b&&p.geometry.setIndex(b)}}return{add:s,update:h,meshes:n,mirror:u,main:A,eye:i}}var yr=typeof WebAssembly=="object"&&Xl.supported,vr=yr?Xl:Go;yr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var bn="v754",wn="v399",U2,wy=new Promise(e=>{U2=e}),ut=new URLSearchParams(location.search).has("dev");ut&&document.body.classList.add("dev");var q2=Promise.resolve(zh).then(tu),$e=new URLSearchParams(location.search),Nr=matchMedia("(hover: none) and (pointer: coarse)").matches,At={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:hl.includes($e.get("treeprune"))?$e.get("treeprune"):Jp};window.KNOBS=At;At.slim=a1;var qe=(()=>{try{return new NA({powerPreference:Nr?"high-performance":"default",antialias:$e.has("aa"),preserveDrawingBuffer:$e.has("capture")})}catch(e){throw dr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:V2,GLB_URL:K2,GLB_ABS:Hf,GLB_BYTES:T2,MEADOW_URL:Ey,MEADOW_ABS:Y2,MEADOW_SOURCE:jf,MEADOW_REST_URL:by,MEADOW_REST_ABS:j2}=C1($e,ut,Nr&&yr);window.WORLD_URL=V2;Nr&&gf(qe,4);t1(qe,{size:Nr?512:1024});var zl=u2({onReport:Nh,onEnd:()=>{Bn.readyAt||(Bn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Wc?1800:300)}}),By=performance.now(),J2=(async()=>{let e=Wc?await Ph(Hf,bn,T2):null;return tc({url:K2,abs:Hf,blob:e,size:T2,cache:!V2&&!ut&&!e?"background":!1},(t,n)=>so({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),dr("The island could not load."),null));Nm(qe);qe.shadowMap.enabled=!0;qe.shadowMap.type=AA;var gr=!Nr&&!$e.get("tier")&&!$e.has("capture")?await b2({glContext:qe.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Jf=!!(gr&&gr.type==="BENCHMARK"&&gr.tier<=1),Iy=Jf||!yr;yr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");gr&&console.info(`gpu: ${gr.gpu||"?"} rank ${gr.tier} (${gr.type})${gr.fps?" (~"+gr.fps+" fps in the table)":""}${Jf?" - the light tier":""}`);var X2=!1,Cn=kp({renderer:qe,q:$e,touchFirst:Nr,dev:ut,knobs:At,mirrorTarget:()=>qn&&qn.getRenderTarget(),onDprChange:()=>{X2&&$o.resize()},light:Iy,hooks:{samples:e=>{let t=$o.samples;return $o.setSamples(e),t},kuwHalf:e=>{let t=$o.kuwaharaHalf;return $o.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Dl.value;return Dl.value=e,Zl({near:e,far:rA.value,from:_i.value.x,to:_i.value.y,feet:aA.value}),t}}}),Ge=Cn.memory,Bn=Cn.TIER;Ge&&gf(qe,4);window.TIER=Bn;window.applyDpr=Cn.applyDpr;Object.assign(qe.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});qe.setDrawingBufferSize(innerWidth,innerHeight,Cn.fitDpr(Cn.dpr));addEventListener("resize",Cn.requestResize);qe.toneMapping=xA;qe.outputColorSpace=Eo;document.getElementById("app").appendChild(qe.domElement);var Ve=new Fa;$e.has("noorder")||Cm(Ke,qe,Ve);var Nf=null,zo=Em(),$2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Ti?.from(e.position)?Ti:null},Cy=um(Ve,ln,At,$2,()=>Of,zo,e=>At.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Nf?.from(e.position)?Nf:null);Ve.background=new lt("#8b95ab");Ve.fog=new PA("#98a0b2",900,3400);var Z2={value:null},Ll={value:new j(.84,.242,.485).normalize()},Xf={value:1},Ma=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+bn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),s=(h,u)=>{let A=new Int16Array(t,u,h.count),i=new Float32Array(h.count);for(let f=0;f<h.count;f++)i[f]=A[f]/a.scale;return{N:h.N,x0:h.x0,z0:h.z0,cw:h.cw,ch:h.ch,h:i}},c=4+o,l=c+a.island.count*2;return{island:s(a.island,c),ground:s(a.ground,l),profile:a.profile}}).catch(e=>{throw dr("The island could not load."),e});Nf=Rm(Ma.island);var Ca={...Ma.profile,originalGround:Ma.ground},xo=Vd?Jd(Ma.island,.02,{trunk:vs.trunk_base_world}):null,eg=Ca.offsets[xe.nodes.house],Ye={state:"idle",pending:!1,door:null,load:()=>{}},co={value:1};for(let e of Object.values(Oc.views))for(let t of["eye","target"])e[t][1]+=eg;var Sa=[],Fl={value:new Jn().load("./interior-warm.webp?v="+wn)};Ge&&(Fl.value.userData.halved=!0);Sa.push(Fl.value);Fl.value.colorSpace=Eo;var Fi=$e.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Sy=!Ge&&(!Fi||ut||$e.has("capture")),xr=su({scene:Ve,build:wn,phone:Ge&&!(ut&&$e.get("phonesky")==="0"),visibleSun:Ll,visibleSunOn:Xf,billow:Sy,still:Fi,halve:e=>{Ge?ec(e,1024):ut&&$e.get("sky")==="half"&&ec(e,1024)}});Sa.push(xr.panoTex);xr.billowTex&&Sa.push(xr.billowTex);Z2.value=xr.panoTex;window.SKY=xr;var tg=i2({canvas:qe.domElement}),{camera:He,controls:$f,heroFov:og,HORIZON:My,applyHorizon:ng,LOOKAT:Zf,setCamMode:rg,restoreHero:eA,restoreDefault:ag}=tg,tA=e=>(...t)=>(Ra.release(),e(...t));window.LOOKAT=tA(Zf);window.restoreHero=tA(eA);window.restoreDefault=tA(ag);var{COLLIDE:Co,groundY:mo,registerBox:D2,registerLine:Ry,buildGroundGrid:Qy,collideCamera:sg}=Rp({camera:He,grid:Ma.island}),kl=Gm({groundY:mo});window.COLLIDE=Co;window.groundY=mo;var In=Qp({camera:He,controls:$f,groundY:mo,locked:()=>Ye.pending,canvas:qe.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ra.holds()||sg(e)},fov0:og(innerWidth/innerHeight),touchFirst:Nr,onHeroKey:()=>{Ra.release(),eA()}});tg.bindFly(In);var{FLY:Sn,MOVE:Pf,fly:ig,walk:cg}=In;await new Promise(e=>setTimeout(e,0));var Rs=Uu({scene:Ve,camera:He,groundY:mo,still:Fi,lightTier:Ge,wind:()=>eo.gust.value});window.LIFE=Rs;await new Promise(e=>setTimeout(e,0));var Tl=Yu({scene:Ve,camera:He,groundY:mo,obstacles:Co,still:Fi,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!lo?.busy&&zl.state==="done"});window.SONGBIRD=Tl;window.MOVE=Pf;var Ra=m2({camera:He,canvas:qe.domElement,FLY:Sn,groundY:mo,trunk:()=>Co.trunk,moving:()=>In.KEYS.w||In.KEYS.a||In.KEYS.s||In.KEYS.d||!!(Pf.f||Pf.r),enabled:()=>zl.state==="done"&&Sn.on&&!Ye.pending,onChange:e=>document.body.classList.toggle("seated",e)});ut&&(window.OPENING=zl,window.SEAT=Ra);var Ms=[],ki=[],Xo=[],Gf,Of=[],Ti=null,xl=null,wa=va({at:38,back:32}),Cl=va({at:54,back:51}),Wf=va(Ge?{at:45,back:40}:{at:90,back:80}),Un=Ge&&yr&&!$e.has("fulldetail")?[]:null,Mi=Ge&&yr&&!$e.has("fulldetail"),Ea=!Ge&&yr&&!(ut&&$e.get("mirrorlod")==="0")?[]:null,ky=[.003,.01],Uf=Ea?va({at:1/0,back:-1/0}):null,oA=Ge&&!$e.has("fullmeadow"),xn=[],qn=null,Di=null,lg=yc(2.45,Ca),{WIND:eo,Wind:zs,Grass:yo,Cloth:wt}=A2({islandTop:lg,clothWorkerUrl:new URL("./cloth-worker.js?v="+bn,import.meta.url).href,syncCloth:$e.has("syncCloth"),field:Ge?[96,48]:[160,80]}),nA=qu({scene:Ve,camera:He,wind:eo,still:Fi});Ge&&xn.push(nA.mesh);window.SMOKE=nA;var fg=Vp({wind:()=>zs,collide:Co,treeDrop:Ca.offsets[xe.nodes.tree],names:xe.substrings,build:wn});await fg.ready();var{Tree:Dt,TREE_VOLUME:yl,CROWN:ba,LEAF_CUTOUT:kf,LEAF_SHAPE_DECL:Tf,BARK_DECL:Ty,BARK_SHAPE:Dy,BARK_GIRTH:_y,LEAF_SHAPE:_2,bleedLeafAtlas:z2,judgeTwigs:zy}=fg,Ly=fetch("./tree-prune.bin?v="+wn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?Xp(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),Fy=fetch("./tree-foot.bin?v="+bn).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),L2={value:new lt(.269,.1863,.1262)},_s=null,Df=null,yn=zm(Ge?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),rA={value:Ge?.06:.25},_i={value:new _e(Ge?6:5,Ge?60:38)},Dl={value:Ge?.24:1},Ag={value:Ge?2.04:1e3},aA={value:Ge?.3:0};Zl({near:Dl.value,far:rA.value,from:_i.value.x,to:_i.value.y,feet:aA.value});var Sl=Ge?Lm({near:.6,far:.3,from:40,to:90}):null,pr=Ge?va({at:80,back:65}):null,Ml=Ge?va({at:1/0,back:-1/0}):null,Ri=null;window.CROWN=ba;var Hr={level:{value:.02}};em(q2,Hr.level);var wl=new dt,Nt=Ll,St={map:{value:null},matrix:{value:new Ze},size:{value:new _e(2048,2048)},on:{value:0},lite:{value:Ge&&!$e.has("fulldetail")&&!(ut&&$e.get("shlite")==="0")?1:0}},ug={value:0},_l={value:1},sA={value:Ge?.35:.25},zi={c:{value:new j},h:{value:new j(1,1,1)}},iA=yu(qe,zi,{pairs:Ge?7:10,reach:Ge?4.2:5.4,points:Ge,sync:$e.has("capture")});$e.get("sward")==="0"&&(Ft.on=!1);var Qs=null;ut&&(window.SWARD_AT=iA);var En={c:{value:new pt(0,0,1,0)},half:{value:new _e(0,0)},hc:{value:new pt(0,0,1,0)},hh:{value:new _e(0,0)}};function Hy(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],a=e.x+1.75,s=e.z+4.387,c=a*n[0]+s*n[1],l=a*o[0]+s*o[1],h=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/h)),A=(v,w,E)=>{let r=Math.min(1,Math.max(0,(E-v)/(w-v)));return r*r*(3-2*r)},i=c/6.87,f=l/4.63,d=v=>Math.min(1.2,Math.max(-1.2,v)),m=-.16*(1-i*i)*A(.45,1,u)+.045*Math.sin(i*5.1+1.3)*A(.4,.62,u),p=.055*u*(.6+.4*Math.sin(i*2.3+.7))*d(f),g=.04*u*(.6+.4*Math.sin(f*2.9+2.1))*d(i),B=o[0]*p+n[0]*g+.018*Math.sin(e.y*1.7+c*.9)*u,b=o[1]*p+n[1]*g+.018*Math.sin(e.y*1.3+l*1.1)*u;return new j(B,m,b)}var Ny={value:_r.points.slice(0,-1).map((e,t)=>new pt(...e,..._r.points[t+1]))},Py=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${li}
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
  const float ISLAND_TOP = ${lg.toFixed(2)};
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
`,F2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Gy=`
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
  #endif`,Oy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function xa(e,t,n=!1,o=[1,1,1],a=!1,s=!1,c=!1,l=null){let[h,u,A]=o.map(i=>i.toFixed(4));t==="tree"&&l&&(e.defines=Object.assign(e.defines||{},{[l.__define]:""})),e.onBeforeCompile=i=>{if((t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=uo()),i.uniforms.uWt=eo.t,t==="blade"&&(i.uniforms.uWindMean=eo.spd,i.uniforms.uGustDir=eo.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&l)for(let[f,d]of Object.entries(l))f!=="__define"&&(i.uniforms[f]=d);i.uniforms.uMirror=ug,i.uniforms.uLod=_l,i.uniforms.uLodFar=rA,i.uniforms.uLodNear=Dl,i.uniforms.uLodFeet=aA,i.uniforms.uLodRamp=_i,i.uniforms.uWidenMax=Ag,i.uniforms.uMirrorKeep=sA,i.uniforms.uMirrorScale=s1,i.uniforms.uStepC=En.c,i.uniforms.uStepHalf=En.half,i.uniforms.uHouseC=En.hc,i.uniforms.uHouseHalf=En.hh,xo&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,xo.uniforms),i.vertexShader=Dr+ir+i.vertexShader,i.fragmentShader=Dr+ir+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=yd+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=ju+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&s&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&a&&(i.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+i.vertexShader),t==="blade"&&s&&c?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=zi.c,i.uniforms.uRootH=zi.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),i.vertexShader=`#define SWARD_SCALE vec3(${h}, ${u}, ${A})
`+vu+i.vertexShader,i.uniforms.uSward=Ft.uniform):t==="blade"&&s&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=yo.uLean,i.uniforms.uGrassFlut=yo.uFlut,i.uniforms.uGrassTex=yo.uTex,i.uniforms.uGrassMin=yo.uMin,i.uniforms.uGrassSize=yo.uSize,i.uniforms.uTrunk=Dt.uTrunk,i.uniforms.uBranch=Dt.uBranch,i.uniforms.uTreeBase=Dt.uBase,i.uniforms.uTreeH=Dt.uHeight,i.uniforms.uFlutter=Dt.uFlutter,i.uniforms.uTreeC=Dt.uCentre,i.uniforms.uTreeW=Dt.uWidth,i.uniforms.uLeafScale=yn.uniforms.uLeafScale,i.uniforms.uShMatrix=St.matrix,i.uniforms.uShMap=St.map,i.uniforms.uShSize=St.size,i.uniforms.uShOn=St.on,i.uniforms.uShLite=St.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,kl.uniforms),i.vertexShader=`#define HAS_PART
`+tl()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=Nt,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+F2+fi+i.vertexShader,i.fragmentShader=F2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Ny,i.uniforms.uRearEntryBounds={value:new pt(Math.min(..._r.points.map(f=>f[0]))-.6,Math.min(..._r.points.map(f=>f[1]))-.6,Math.max(..._r.points.map(f=>f[0]))+.6,Math.max(..._r.points.map(f=>f[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&xo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${Q1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=vo+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Gy}
         ${Oy}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),i.vertexShader=Py+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${$l[0].toFixed(1)}, ${$l[1].toFixed(1)}, lodDist)), uLod);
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
                 ${xu}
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Wy(e,t,n){let o=e.geometry,a=o.attributes._height,s=o.attributes.position;if(a&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,h=s.count,u=[];for(let p=0;p<8;p++){let g=t[p],B=t[p+1];u.push(g&&B?[g[0],g[1],B[0],B[1]]:[0,0,0,0])}let A=(p,g,B)=>{let b=Math.min(Math.max((B-p)/(g-p),0),1);return b*b*(3-2*b)},i=1/n.y,f=performance.now(),d=s.array,m=a.array;for(let p=0;p<h;p++){let g=d[p*3],B=d[p*3+1],b=d[p*3+2],v=l[0]*g+l[4]*B+l[8]*b+l[12],w=l[2]*g+l[6]*B+l[10]*b+l[14],E=Math.min(Math.max(m[p],0),1),r=1e3;for(let[R,_,T,F]of u){let L=T-R,D=F-_,N=Math.min(Math.max(((v-R)*L+(w-_)*D)/Math.max(L*L+D*D,1e-5),0),1),P=v-(R+N*L),H=w-(_+N*D);r=Math.min(r,Math.hypot(P,H))}let y=1-A(.3,1.05,r),x=E*.72*.78*y;E*=1-.78*y;let C=v+1.75014,I=w+4.38657,M=C*.6436-I*.7654,Q=-C*.7654-I*.6436,k=Math.max(Math.abs(M)-6.45,0),z=Math.max(Math.abs(Q)-4.26,0),S=1-A(.25,2.4,Math.hypot(k,z));x+=E*.72*.43*S,E*=1-.43*S,d[p*3+1]=B-x*i,m[p]=E}s.needsUpdate=!0,a.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${h} verts in ${(performance.now()-f).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let c=o.attributes.color;if(c&&c.array instanceof Float32Array){let l=new Uint8Array(c.count*c.itemSize);for(let h=0;h<l.length;h++)l[h]=Math.round(Math.min(Math.max(c.array[h],0),1)*255);o.setAttribute("color",new Le(l,c.itemSize,!0))}}function Uy(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,a=o.attributes.position,s=n.array,c=new j,l=t.map(u=>{let A=new et;for(let[f,d]of Object.entries(o.attributes))A.setAttribute(f,d);A.setIndex(new Le(s.subarray(u.start,u.start+u.count),1));let i=new dt;if(o.userData.meadowRepack&&u.min&&u.max)i.min.set(...u.min).divide(e.scale),i.max.set(...u.max).divide(e.scale);else for(let f=u.start;f<u.start+u.count;f++)i.expandByPoint(c.fromBufferAttribute(a,s[f]));return A.boundingBox=i,A.boundingSphere=i.getBoundingSphere(new Yt),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let h=[e];for(let u=1;u<l.length;u++){let A=new Me(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),Ms.push(A),h.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),h}async function H2(e){let t=performance.now(),n=await Fh(e,Jo);return ut&&(je.bake=je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var Li=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));vr.useWorkers?.(Li);var qf=1,qy=()=>{qf++===0&&vr.useWorkers?.(Li);let e=!0;return()=>{e&&--qf===0&&vr.useWorkers?.(0),e=!1}},dg=new MessageChannel,hg=[];dg.port1.onmessage=()=>hg.shift()();var vn=()=>new Promise(e=>{hg.push(e),dg.port2.postMessage(0)}),Vf=0,Jo=async e=>{performance.now()-Vf<4||(e&&so(e),await vn(),Vf=performance.now())},je={t0:By};if(ut){let e=(t,n,o)=>{let a=t[n];a&&(t[n]=function(...s){let c=performance.now();je[o+"First"]||(je[o+"First"]=c),je[o+"N"]=(je[o+"N"]||0)+1;let l=a.apply(this,s);return l&&l.then?l.then(h=>(je[o+"Last"]=performance.now(),h)):l})};e(vr,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ks=new ji().setMeshoptDecoder(vr),Ia=/island_world_phone/.test(K2)?new pa().setWorkerLimit(Li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(qe):null;Ia&&(ks.setKTX2Loader(Ia),Ia.init());var Jt=$e.get("fish")!=="0"?xd({scene:Ve,time:eo.t,light:e=>Pn(e,Nt,St,co)}):null;Jt&&Xo.push(Jt.group);var Kf=[],_f=[],lo=null,Rl=await J2;J2=null;so({type:"stage",stage:"decoding"});je.fetched=performance.now();var Vy=ut&&$e.has("meadowrest")&&!jf&&!oA,mg=()=>Promise.all([tc({url:Ey,abs:Y2,cache:"background"},()=>{}),Vy?tc({url:by,abs:j2,cache:"background"},()=>{}):null]);async function N2([e,t],n){je.meadowFetched=performance.now();let o={rest:t,twins:t?0:oA?af:65536,workerUrl:new URL("./meadow-worker.js?v="+bn,import.meta.url).href,workers:n},a=jf?ks:new ji().register(s=>o.plugin=new ll(s,o));try{let s=await a.parseAsync(e,"./");return o.plugin&&(je.meadowDecode=Math.round(o.plugin.ms)),je.meadowParsed=performance.now(),s}finally{o.rest=null}}var El,Ts=Rl&&mg();Ts&&Ts.catch(()=>{});Rl&&ks.parse(Rl,"./",async e=>{Rl=null,je.parsed=performance.now(),!jf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!$e.has("interior")&&!navigator.connection?.saveData&&(El=Ts.then(r=>N2(r,1)),El.catch(()=>{}),Ts=null),await wy,so({type:"stage",stage:"building",frac:0}),await vn();let t=e.scene;e=null,Ju(t,Ke,Ca);let n=t.getObjectByName(xe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,a={},s=new Map;{let r=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&r.push(y)});for(let y of r){let x=s.get(y.userData.lodOf)||{};x[y.userData.lodLevel]=y.geometry.index,s.set(y.userData.lodOf,x),y.removeFromParent()}r.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let c=r=>{let y=r;for(;y.parent;)y=y.parent;return y},l=async r=>{if(!r.isMesh)return;let y=r.geometry.userData&&r.geometry.userData.quant;if(y&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let U=performance.now();for(let[O,X]of Object.entries(y)){let ee=performance.now(),ne=O==="POSITION"?"position":O==="TEXCOORD_0"?"uv":O.startsWith("TEXCOORD_")?"uv"+O.slice(9):O.toLowerCase(),te=r.geometry.attributes[ne];if(!te)continue;let oe=te.isInterleavedBufferAttribute?te.data.array:te.array;if(!(oe instanceof Int16Array))continue;if(Np.has(O)){r.geometry.setAttribute(ne+"q",te),r.geometry.deleteAttribute(ne),(r.geometry.userData.quantGpu=r.geometry.userData.quantGpu||{})[ne]={c:X.c.slice(),h:X.h.slice()};continue}let Z=te.itemSize,$=te.count,de=new Float32Array($*Z),me=te.isInterleavedBufferAttribute?te.data.stride:Z,ie=te.isInterleavedBufferAttribute?te.offset:0,ye=X.c,he=X.h.map(Ce=>Ce/32767);for(let Ce=0;Ce<$;Ce+=16384){Ce&&await Jo();let Be=Math.min($,Ce+16384);for(let Se=Ce,ae=ie+Ce*me;Se<Be;Se++,ae+=me)for(let pe=0;pe<Z;pe++){let se=oe[ae+pe];de[Se*Z+pe]=ye[pe]+he[pe]*(se<-32767?-32767:se)}}r.geometry.setAttribute(ne,new Le(de,Z)),ut&&(je.dequantDetail=je.dequantDetail||[]).push([r.name,O,+(performance.now()-ee).toFixed(1),te.isInterleavedBufferAttribute?"IL":"BA"])}let q=r.material?.name;if(q===xe.materials.houseRoofBoards&&Md(r.geometry.attributes.position),q===xe.materials.houseRoofBoards&&(Ch(r.geometry),Ih(r.geometry)),(q===xe.materials.houseRoofBoards||q===xe.materials.houseRoofEdgeTrim||q?.startsWith(xe.prefixes.housePlaster))&&Bh(r.geometry.attributes.position),q?.startsWith(xe.prefixes.housePlaster)){let O=_h(r.geometry);ut&&O&&(je.posts=O),Dh(r.geometry,Le)}let V=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),ut&&(je.dequant=je.dequant||[]).push([r.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-V)])}if(r.geometry.attributes._tree_id&&await Pp(r.geometry,c(r),Jo),r.name.startsWith(xe.prefixes.treeTable)){r.visible=!1;return}if(r.name.includes(xe.substrings.clothes)){let U=r.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let q=new Float32Array(U.count*3);for(let V=0;V<U.count;V++)for(let O=0;O<3;O++)q[V*3+O]=U.getComponent(V,O);r.geometry.setAttribute("normal",new Le(q,3))}}if(r.name.includes(xe.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let U=r.matrixWorld.elements,q=r.scale;r.geometry=bd(q,Ge,(V,O)=>mo(U[0]*V/q.x+U[8]*O/q.z+U[12],U[2]*V/q.x+U[10]*O/q.z+U[14])-U[13])}r.name.includes(xe.substrings.clothes)&&cm(r,mo),r.material?.name===xe.materials.pier&&(r.geometry.dispose(),r.geometry=sm(Ge)),r.material?.name===xe.materials.boat&&(r.geometry.dispose(),r.geometry=$h(Ge));let x=r.material,C=x&&(x.emissiveMap||x.map)||null;C&&(C.colorSpace=Eo,r.userData.uniformPlaster=!!x?.name?.startsWith(xe.prefixes.housePlaster),x?.name?.startsWith(xe.prefixes.housePart)&&(C.anisotropy=Math.min(8,qe.capabilities.getMaxAnisotropy()))),ro.has("warp")&&x?.name?.startsWith(xe.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),wl.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let I=!!r.geometry.attributes.color,M=!!x?.name?.includes(xe.substrings.bark),Q=!!x?.name?.includes(xe.substrings.leaf),k=!!x?.name?.endsWith(xe.substrings.oil)&&(M||Q);k&&Q&&!ro.has("tree")&&(C=Xu());let z=Q,S=!z&&x&&x.name&&x.name.includes(xe.substrings.petal);if(r.name===xe.nodes.water){Di=Hp({renderer:qe,camera:He,scene:Ve,memoryTier:Ge,time:eo.t,shadow:St,boatWaterline:q2,sun:Nt,dev:ut&&$e.get("wdev")?$e.get("wdev").split(","):[],ground:xo,mirror:{MIRROR:ug,MIRROR_KEEP:sA,LOD:_l,knobs:At,applyBladeLod:e0,skip:xn,leaf:yn,holdFrame:()=>(Yf&1)===1,lods:pr||Uf}}),qn=Di.mesh,Rs.setRipples(Di.ripples),r.visible=!1,r.userData.replaced=!0;return}let R=new ht({map:C,vertexColors:z||M?I:I&&!C,side:at,fog:!0});R.name=x?.name||"",x?.name===xe.materials.pier&&im(R,Hr.level),x?.name===xe.materials.housePaintRetint&&R.color.setRGB(.86,.82,.76),x?.userData.tint&&R.color.setRGB(...x.userData.tint),x?.name===xe.materials.houseRearDoor&&R.color.setRGB(4.5,2.9,1.9);let _=x?.name===xe.materials.housePaintRetint||x?.name===xe.materials.houseRearDoor;if((_||x?.name?.startsWith(xe.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),_d(r.geometry.boundingBox,_)),x?.name===xe.materials.houseRearDoor){let U=r.geometry.attributes.uv;for(let q=0;q<U.count;q++)U.setX(q,1-U.getX(q));U.needsUpdate=!0}if(_&&Pd(R,Xn[x.name===xe.materials.houseRearDoor?1:0]),(x?.name===xe.materials.boat||x?.name===xe.materials.rope)&&om(R,r,x.name===xe.materials.rope),!C&&!I&&x&&R.color.copy(x.emissive&&x.emissive.getHex()?x.emissive:x.color),(S||z)&&(r.renderOrder=1),z&&(r.userData.treeCards=!0),M&&(r.userData.treeBark=!0),z&&(R.alphaTest=.5,R.transparent=!1,I||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),C||console.warn("tree cards: no atlas texture in the GLB")),x?.name?.startsWith(xe.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let U=$1(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0,r.renderOrder=.5),R.onBeforeCompile=q=>{q.uniforms.uWindowSky=Z2,q.uniforms.uSkyShift=xr.shift,q.uniforms.uSkyNear=xr.near,q.uniforms.uVisibleSun=Ll,q.uniforms.uVisibleSunOn=Xf;let V=Oc.materials[x.name]||{reflection:1,blur:1};q.uniforms.uGlazing={value:new _e(V.reflection,V.blur)},q.uniforms.uRoomPaint=Fl,q.uniforms.uDrape={value:U},q.uniforms.uRoomSettings={value:new _e(V.interior||0,V.roomVariation||0)},q.uniforms.uBlindOpening={value:V.blindOpening||0},q.uniforms.uFrontDaylight={value:V.frontDaylight||0},q.uniforms.uRoomSun=Nt,q.uniforms.uFrontGlazing={value:V.frontGlazing||0},q.uniforms.uSideCurtains={value:V.sideCurtains||0},q.uniforms.uGlazingLift={value:V.lift||0},q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),q.fragmentShader=uc+f0+A0+eu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${Z1}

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
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&Eh(R,Ke,H0,Nt,St,vo,co);let T=!!x?.name?.startsWith(xe.prefixes.houseChimney),F=!!x?.name?.startsWith(xe.prefixes.houseFlashing);(T||F)&&Od(R,Ke,Nt,St,vo,co,F);let L=r.name.includes(xe.substrings.bench);L&&Id(R,Nt,St,vo,co);let D=!!x?.name?.startsWith(xe.prefixes.houseGarden);if(D&&Mc(R,Nt,St,vo,co,null,x.name===xe.materials.doorStep),x?.name?.startsWith(xe.materials.houseSillFlowers)&&(r.visible=!1,r.userData.replaced=!0),r.material=R,r.userData.basic=R,r.userData.oilTree=k,r.userData.keepPainted=D||L||T||F||r.userData.uniformPlaster||I&&!C||S||!k&&(M||Q),Ms.push(r),eh(r.name,x?.name)){if(r.castShadow=!(Ge&&(M||r.name.includes(xe.substrings.clothes))),r.receiveShadow=!0,Ge&&(M||r.name.includes(xe.substrings.clothes))&&xn.push(r),Ge&&M&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),Ge&&r.name.includes(xe.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(xe.substrings.house)?(D2(r,Co.pad,"house"),Ra.addOccluder(r)):r.name.includes(xe.substrings.bench)&&D2(r,1.9),r.name.includes(xe.substrings.bench)){let U=new j(1,0,0).transformDirection(r.matrixWorld),q=new j(0,0,1).transformDirection(r.matrixWorld),V=r.geometry.boundingBox.getCenter(new j).applyMatrix4(r.matrixWorld),O=r.geometry.attributes.position,X=new j,ee=-1e9;for(let te=0;te<O.count;te++)ee=Math.max(ee,X.fromBufferAttribute(O,te).applyMatrix4(r.matrixWorld).y);let ne=new Map;for(let te=0;te<O.count;te++){if(X.fromBufferAttribute(O,te).applyMatrix4(r.matrixWorld),X.y<ee-.12)continue;let oe=X.clone().sub(V).dot(U),Z=Math.round(oe/.05),$=ne.get(Z);(!$||X.y>$.y)&&ne.set(Z,{a:Z*.05,y:X.y,f:X.clone().sub(V).dot(q)})}Tl.setPerch({c:V,along:U,front:q,bins:[...ne.values()].sort((te,oe)=>te.a-oe.a)})}else r.name.includes(xe.substrings.clothes)&&Ry(r,1.8);r.name.includes(xe.substrings.bench)&&Ra.addBench(r)}else r.receiveShadow=!0;if(k&&Q&&(r.receiveShadow=!0),r.name===xe.nodes.meadow||r.parent?.name===xe.nodes.meadow){let ot=function(fe,Oe){let We=1/0,rt=1/0,nt=1/0,Et=-1/0,ft=-1/0,Pt=-1/0;for(let bt=fe*3;bt<Oe*3;bt+=3){let Bt=re[bt],Lo=re[bt+1],Kt=re[bt+2];We=Math.min(We,Bt),rt=Math.min(rt,Lo),nt=Math.min(nt,Kt),Et=Math.max(Et,Bt),ft=Math.max(ft,Lo),Pt=Math.max(Pt,Kt)}return{min:[We,rt,nt],max:[Et,ft,Pt]}},U=c(r).getObjectByName(xe.nodes.meadowTable),q=U&&(U.geometry||U.children[0]?.geometry);if(!q){console.warn("meadow repack: no WEB_meadow_table");return}let V=r.geometry,O=V.userData||{};so({type:"stage",stage:"expanding"});let X=O.patterns||[],ee={root:q.attributes.position,col:q.attributes.color||null,ph:q.attributes._phase,cnt:q.attributes._count,pat:q.attributes._pattern},ne=!!V.attributes.color,te=ee.root.count,oe=V.attributes.position.count,Z=performance.now();U.updateWorldMatrix(!0,!1);let $=(U.geometry?U:U.children[0]).matrixWorld,de=new j,me=X.map(fe=>fe.length/3),ie=X.map(fe=>fe.join()===Ji?r1:fe),ye=rh(V,r.scale,o,xo,Jt?.footprint),he=oA,{fileStart:Ce,bph:Be,capacity:Se}=await sp(ee.cnt,ee.ph,he,Jo),ae=new Int16Array(Se*4),pe=ne?null:new Uint8Array(Se*3),se=new Uint16Array(Se),le=0,Ee=X.map(fe=>du(Math.max(...fe)+1,fe,Ji)),Qe=[],De=[],Re=new Uint32Array(te+1),re=new Float32Array(te*3);for(let fe=0;fe<te;fe++){(fe&16383)===0&&fe&&await Jo({type:"stage",stage:"expanding",frac:.6*fe/te});let Oe=Math.round(ee.root.getX(fe)*32767),We=Math.round(ee.root.getY(fe)*32767),rt=Math.round(ee.root.getZ(fe)*32767);de.set(Oe,We,rt).divideScalar(32767).applyMatrix4($),re[fe*3]=de.x,re[fe*3+1]=de.y,re[fe*3+2]=de.z;let nt=Ce[fe+1]-Ce[fe],Et=Be[fe];if(Re[fe]=le,Be[fe]=Et===65535?0:Et,he&&Be[fe]>=af)continue;let ft=ye(de.x,de.y,de.z,Ce[fe],nt,Be[fe]/65535),Pt=ft?nt:he?0:nt&1;if(!Pt)continue;let bt=ft?nh(de.x,de.y,de.z,o,mo,V.attributes.position,Ce[fe],r.scale):0,Bt=We+Math.round(bt*(32767/$.elements[5]));ft&&Ee[ee.pat.getX(fe)]&&(Qe.push(le),De.push(nt),hu(V.attributes.position,Ce[fe],nt,de.y,mo(de.x,de.z),r.scale));let Lo=uu(ft,nt===8&&X[ee.pat.getX(fe)]?.join()===Ji);for(let Kt=0;Kt<Pt;Kt++){let qt=(le+Kt)*4;ae[qt]=Oe,ae[qt+1]=Bt,ae[qt+2]=rt,ae[qt+3]=Lo,se[le+Kt]=Et}if(pe){let Kt=Math.round(ee.col.getX(fe)*255),qt=Math.round(ee.col.getY(fe)*255),cn=Math.round(ee.col.getZ(fe)*255);for(let wo=0;wo<Pt;wo++)pe[(le+wo)*3]=Kt,pe[(le+wo)*3+1]=qt,pe[(le+wo)*3+2]=cn}le+=Pt}Re[te]=le,Ce[te]!==oe&&console.warn("meadow repack: vertex count mismatch",Ce[te],oe);let we=fe=>Re[fe+1]>Re[fe]&&ae[Re[fe]*4+3]!==0;{let fe=new j,Oe=new oo,We=new j;$.decompose(fe,Oe,We),Math.abs(Oe.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),zi.c.value.copy(fe),zi.h.value.copy(We)}V.attributes._height&&!V.attributes._height4&&(V.setAttribute("_height4",V.attributes._height),V.deleteAttribute("_height"));let Ae={},ke=fe=>{let Oe=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,We=fe.itemSize,rt=fe.isInterleavedBufferAttribute?fe.data.stride:We,nt=fe.isInterleavedBufferAttribute?fe.offset:0,Et=new Oe.constructor(le*We);for(let ft=0;ft<te;ft++){let Pt=Re[ft+1]-Re[ft];if(!Pt)continue;let bt=Re[ft]*We,Bt=Ce[ft]*rt+nt;for(let Lo=0;Lo<Pt;Lo++,bt+=We,Bt+=rt)for(let Kt=0;Kt<We;Kt++)Et[bt+Kt]=Oe[Bt+Kt]}return new Le(Et,We,fe.normalized)},K=await ip(V.attributes,Re,Ce,Jo,!he);if(K){Ae.position=K.position,mu(K.position.array,Qe,De);for(let fe=0;fe<te;fe+=32768)pu(K.position.array,ae,Re[fe],Re[Math.min(te,fe+32768)]),await Jo()}else for(let[fe,Oe]of Object.entries(V.attributes))Ae[fe]=le<oe?ke(Oe):Oe;he&&await Jo(),Ae._root3q=new Le(ae.subarray(0,le*4),4,!0),Ae._phase=new Le(se.subarray(0,le),1,!0),pe&&(Ae.color=new Le(pe.subarray(0,le*3),3,!0));let ue=(fe,Oe,We)=>fe.isInterleavedBufferAttribute?new jn(fe.data,fe.itemSize,fe.offset+Oe*fe.data.stride,fe.normalized):new Le(fe.array.subarray(Oe*fe.itemSize,We*fe.itemSize),fe.itemSize,fe.normalized),Ie=q.userData||{},Fe=lm(Ae,Re,r.scale,$,Ag.value,At),Te=Ie.bladeChunks&&Ie.bladeChunks.length?Ie.bladeChunks:[{bladeStart:0,bladeCount:te}],Xe=[];for(let fe=0;fe<Te.length;fe++){let Oe=Te[fe],We=Oe.bladeStart+Oe.bladeCount,{min:rt,max:nt}=ot(Oe.bladeStart,We),Et=Oe.max?[0,1,2].map(Bt=>Math.max(Oe.max[Bt]-nt[Bt],rt[Bt]-Oe.min[Bt],0)):[1,1,1],ft=Math.ceil(Oe.bladeCount/4),Pt=he?Re:Ce,bt=Oe.bladeStart;for(;bt<We;){let Bt=bt,Lo=0;for(;Bt<We&&Bt-bt<ft;){let It=Pt[Bt+1]-Pt[Bt];if(Lo+It>65535)break;Lo+=It,Bt++}Bt===bt&&(Bt=bt+1);let Kt=1048576,qt=Fe(bt,Bt),{tileOf:cn}=qt,wo=new Float64Array(Bt-bt),Mn=0,Pr=0,Qa=0;for(let It=bt;It<Bt;It++)we(It)&&(wo[Mn++]=(cn[It-bt]*65536+Be[It])*Kt+(It-bt),Pr+=me[ee.pat.getX(It)]||0,Qa+=ie[ee.pat.getX(It)]?.length||0);wo.subarray(0,Mn).sort();let Ls=new Uint16Array(Pr*3+Qa),Fs=new Float32Array(Mn),Hs=new Uint32Array(Mn),Rn=new Uint32Array(Mn),Ns=Pr*3,ka=Re[bt],Hi=Re[Bt],Gr=0,Ps=0,Gs=Ns;qt.first=new Uint32Array(qt.groups[0].length+1).fill(Mn),delete qt.tileOf;for(let It=0;It<Mn;It++){let Or=bt+wo[It]%Kt,Hl=Be[Or];for(;Ps<=cn[Or-bt];)qt.first[Ps++]=It;let Y=X[ee.pat.getX(Or)],J=Re[Or]-ka;for(let ge=0;ge<Y.length;ge++)Ls[Gr++]=J+Y[ge];Fs[It]=Math.fround(Hl/65535),Hs[It]=Gr;let ce=ie[ee.pat.getX(Or)];for(let ge=0;ge<ce.length;ge++)Ls[Gs++]=J+ce[ge];Rn[It]=Gs}let{min:Os,max:Ws}=ot(bt,Bt);for(let It=0;It<3;It++)Os[It]-=Et[It],Ws[It]+=Et[It];Xe.push({vA:ka,vB:Hi,index:Ls,min:Os,max:Ws,lodR1:Fs,lodEnd:Hs,slimEnd:Rn,whole:Ns,cells:qt}),bt=Bt}await Jo({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/Te.length})}U.removeFromParent(),q.dispose(),je.meadow=performance.now(),console.info(`meadow repack: ${te} blades, ${le+" of "+oe+(he?" verts (phone: half the blades)":" verts")}, ${X.length} patterns, ${Xe.length} sub-chunks (uint16) expanded in ${(performance.now()-Z).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let Ne=new j;r.matrixWorld.decompose(new j,new oo,Ne),R.vertexColors=!0,R.needsUpdate=!0,xa(R,"blade",!0,Ne.toArray(),!0,!0,!0);let ct=[];Xe.forEach((fe,Oe)=>{let We=new et;for(let[Et,ft]of Object.entries(Ae))We.setAttribute(Et,ue(ft,fe.vA,fe.vB));K&&K.paint(We,fe.vA,fe.vB),We.setIndex(new Le(fe.index,1)),fe.index=null;let rt=new dt;rt.min.set(...fe.min).divide(r.scale),rt.max.set(...fe.max).divide(r.scale),We.boundingBox=rt,We.boundingSphere=rt.getBoundingSphere(new Yt),We.userData=V.userData;let nt;Oe===0?(nt=r,r.geometry=We):(nt=new Me(We,r.material),nt.name=r.name+"_c"+Oe,nt.userData=r.userData,nt.castShadow=r.castShadow,nt.receiveShadow=r.receiveShadow,r.parent.add(nt),nt.position.copy(r.position),nt.quaternion.copy(r.quaternion),nt.scale.copy(r.scale),Ms.push(nt)),ct.push(nt),ln.push({mesh:nt,c:fe})}),V.dispose(),console.info(`blades: ${ct.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:x?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===xe.nodes.meadowTable||r.parent?.name===xe.nodes.meadowTable){r.visible=!1;return}let N=(x?.name||"").startsWith(xe.prefixes.housePart);if(I&&!C&&!D&&!N){r.updateWorldMatrix(!0,!1);let U=new j;r.matrixWorld.decompose(new j,new oo,U),Wy(r,_r.points,U),xa(R,"blade",!!r.geometry.attributes._height,U.toArray(),!!r.geometry.attributes._phase,!!r.geometry.attributes._root),r.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Uy(r),r.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(S){r.updateWorldMatrix(!0,!1);let U=new j;r.matrixWorld.decompose(new j,new oo,U);let q=await R1(r,Jo);if(q){if(R.map=null,R.transparent=!1,xa(R,"petal",!0,U.toArray(),!1,!0),Sl){let O=r.geometry.attributes._flower_root;Sl.attach(r,X=>{let ee=Math.sin(O.getX(X)*12.9898+O.getZ(X)*78.233)*43758.5453;return ee-Math.floor(ee)})}r.castShadow=!1;let V=M1(r,q,!!Sl);V&&(ki.push(V),Ms.push(...V.meshes)),Ge&&xn.push(r,...V?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(r.parent&&r.parent.name===xe.nodes.island&&C&&!S){if(xo){let U=ih(r,o,Ma.island,Hr.level.value);Pn(U.material,Nt,St,co,{leafy:!0}),Ve.add(U),Xo.push(U)}Jt&&Jt.sampleGround(r),Co.grid||setTimeout(()=>{Co.grid||Qy(r)},1500)}else if(r.name===xe.nodes.tree||M){let U=await H2(r);Dt.init(U),Kf.push(r);{let O=r.geometry.attributes.position,X=U.min.y+.04*(U.max.y-U.min.y),ee=0,ne=0,te=0;for(let oe=0;oe<O.count;oe++)O.getY(oe)<=X&&(ee+=O.getX(oe),ne+=O.getZ(oe),te++);Co.trunk={x:te?ee/te:Dt.cx,z:te?ne/te:Dt.cz,r:2.2,top:Dt.base+.55*Dt.height},console.log(`tree: root (${Co.trunk.x.toFixed(2)}, ${Co.trunk.z.toFixed(2)}) from ${te} verts, crown centre (${Dt.cx.toFixed(2)}, ${Dt.cz.toFixed(2)}), ${Dt.height.toFixed(1)} m tall`)}let q=yf(r.geometry);xa(R,"tree",!1,[1,1,1],!1,!1,!1,q);let V=new Jr({depthPacking:jr,side:at});if(xa(V,"tree",!1,[1,1,1],!1,!1,!1,q),V.customProgramCacheKey=()=>"wood-depth-v166",M&&Yo(r.geometry,"_sroot")){let O=(X,ee)=>{let ne=X.onBeforeCompile;X.onBeforeCompile=te=>{ne&&ne(te),te.uniforms.uCrownMask=ba.mask,te.uniforms.uCrownBox=ba.box,te.uniforms.uLeafKeep=yn.uniforms.uLeafKeep,te.uniforms.uBarkFlat=L2,te.vertexShader=Tf+Ty+te.vertexShader.replace("#include <project_vertex>",Dy+_y+"#include <project_vertex>"),ee&&(te.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+te.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`))}};O(R,!0),O(V,!1),V.customProgramCacheKey=()=>"wood-depth-v346"}r.customDepthMaterial=V}else if(z){let U=await H2(r);Dt.init(U),Kf.push(r);let q=yf(r.geometry);xa(R,"tree",Yo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),k&&Q&&z2(C);let V=R.onBeforeCompile;if(R.onBeforeCompile=O=>{if(V&&V(O),k){O.uniforms.uOilSun=Nt,O.uniforms.uOilLive=co,O.uniforms.uCanopyC=yl.centers,O.uniforms.uCanopyR=yl.radii,O.uniforms.uCanopyRight=yl.right,O.uniforms.uCanopyDepth=yl.depth;let X=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,ee=Ge?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ne=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ee&&ee+X+fi),te=Yo(r.geometry,"_leaf_pivot")?_2:"";te&&(O.uniforms.uCrownMask=ba.mask,O.uniforms.uCrownBox=ba.box,O.uniforms.uLeafKeep=yn.uniforms.uLeafKeep);let oe=Yo(r.geometry,"_leaf_seed");O.vertexShader=ne+(te?Tf:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+Zu+O.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${te}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Yo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${oe?"_leaf_seed":"0.5"};
             vClump = crownClump(${Yo(r.geometry,"_leaf_pivot")?"_leaf_pivot":"position"},normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)));
             ${ee&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?canopyTransmission(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),O.fragmentShader=vo+(ee&&ee+`varying float vShade;
`||X)+$u+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump; varying float vLightBias;
            `+O.fragmentShader.replace("#include <map_fragment>",kf).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${ee?"float shell=vCanopy.x;":"float shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float thr=mix(0.66,0.33,form)+0.10*(1.0-${ee?"vShade":"meadowShadowFast()"})-0.6*vLightBias;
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
                float skin=${ee?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.012,.036,.024);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,r2),plate);


              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              if(against>0.){
                float thin=pow(${ee?"max(vCanopy.y,0.)":"canopyTransmission(vOilPosition,through)"},.30);
                thin=clamp(smoothstep(.16,.92,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5),0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.150,.255,.038),smoothstep(.12,.52,thin)); glow=mix(glow,vec3(.285,.405,.052),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}O.fragmentShader=O.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},k){let O=new Jr({depthPacking:jr,map:C,alphaTest:.5,side:at});xa(O,"tree",Yo(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let X=O.onBeforeCompile;O.onBeforeCompile=ee=>{X(ee),Yo(r.geometry,"_leaf_pivot")&&(ee.uniforms.uCrownMask=ba.mask,ee.uniforms.uCrownBox=ba.box,ee.uniforms.uLeafKeep=yn.uniforms.uLeafKeep,ee.vertexShader=Tf+ee.vertexShader.replace("#include <project_vertex>",_2+`
#include <project_vertex>`)),ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",kf)},O.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=O}R.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${I?"COLOR_0":"none"}, canopy ${Dt.height.toFixed(1)} m x ${Dt.uWidth.value.toFixed(1)} m`)}else r.name.includes(xe.substrings.clothes)&&(r.userData.shadowDynamic=!0,W1(R),wt.pending=r);let P=I&&!C&&!D&&!(x?.name||"").startsWith(xe.prefixes.housePart)||S,H=r.userData.uniformPlaster||T||F||L||D||z||P;H||Pn(R,Nt,St,co,{wind:r.name===xe.nodes.tree||M,turf:r.parent?.name===xe.nodes.island,glass:!!x?.name?.startsWith(xe.prefixes.houseWindow),roof:x?.name===xe.materials.roofPaint1||x?.name===xe.materials.roofPaint2,bark:M,soft:r.name.includes(xe.substrings.clothes),stiff:Ge&&r.name.includes(xe.substrings.clothes),skim:x?.name===xe.materials.boat||x?.name===xe.materials.pier,trim:x?.name===xe.materials.houseRoofEdgeTrim,houseCentre:new j(...H0.center),ground:r.parent?.name===xe.nodes.island?xo:null,bank:{level:Hr.level,time:eo.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:x?.name,cast:r.castShadow,receive:r.receiveShadow,response:z?"translucent canopy":P?"meadow":H?"authored sun/fill":"shared sun/fill"};let G=r.geometry.userData.lod&&s.get(r.geometry.userData.lod.id),W=r.userData.uniformPlaster?"walls":x?.name===xe.materials.roofPaint1?"roof":null;if(W){a[W]=r;let U=r.geometry.attributes.position;for(let q of new Set([r.geometry.index,G?.near,G?.far]))q?.array&&Bm(q.array,V=>U.getZ(V)+3.52)}bm(a.roof,a.walls),x?.name===xe.materials.ground&&R.side===at&&(R.side=dA,R.shadowSide=at,Im(r,R,Ke)),G&&pr?G.near?r.userData.lodPending={near:G.near,far:G.far||null}:G.far&&(r.userData.lod={near:r.geometry.index,far:G.far,on:"near"},pr.add(r)):Un&&!G&&!P&&!z&&!S&&r.geometry.index&&r.geometry.index.count>=Sf*3&&Un.push(r),Ea&&!P&&!z&&!S&&r.geometry.index&&r.geometry.index.count>=Sf*3&&Ea.push(r)},h=[];t.traverse(r=>{r.isMesh&&h.push(r)});let u=[],A=performance.now();for(let r=0;r<h.length;r++){let y=h[r];performance.now()-A>4&&(so({type:"stage",stage:"building",frac:r/h.length}),await vn(),A=performance.now()),Vf=performance.now();let x=performance.now();await l(y),ut&&u.push([y.name,Math.round(performance.now()-x)])}ut&&(je.visits=u.sort((r,y)=>y[1]-r[1]).slice(0,8)),je.visited=performance.now(),Ve.add(t),Xo.push(t),Ye.doors=(()=>{let r=t.getObjectByName(xe.nodes.house);return r?Xn.map(y=>r.localToWorld(new j(...y.at))):[]})(),n&&(Ye.view=p2(n,vt)),Ye.door=Ye.doors[0]||null;{let r=t.getObjectByName(xe.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let y=r.matrixWorld.clone().invert(),x=new j;Rs.setKeepOut((C,I)=>(x.set(C,r.matrixWorld.elements[13],I).applyMatrix4(y),x.x>-5.3&&x.x<8.32&&x.z>-8.18&&x.z<1.16))}}let i,f=!1;Ye.prefetch=()=>{if(f||$e.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let r=I1(Mi);i=caches.open("isola-world").then(async y=>{if(await y.match(r))return null;let x=await fetch(r,{priority:"low"});if(!x.ok)return null;let C=0,I=Mi?2667608:2463164,Q=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(k,z){C+=k.byteLength,Ye.state==="loading"&&(Ye.progress=Math.max(Ye.progress||0,.55*Math.min(C/I,1))),z.enqueue(k)}}))):x).blob();return Q.size!==(Mi?2667608:2463164)?null:(y.put(r,new Response(Q)).catch(()=>{}),Q)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},Ye.load=async()=>{if(Ye.state!=="idle"||$e.has("nohouse"))return;Ye.state="loading",Ye.t0=performance.now();let r=Ye.T={};Ye.progress=0;let y=i;i=null;let x,C=ks;try{if(x=qy(),Mi){let M=new pa().setWorkerLimit(Li).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(qe);C=new ji().setMeshoptDecoder(vr).setKTX2Loader(M)}let{loadInterior:I}=await import("./interior-3FTCSZUI.js");await I({approaching:y,yieldTask:vn,THREE:Ke,scene:Ve,loader:C,phone:Mi,still:zo,levelsWorker:$e.has("nolevels")?null:new URL("./simplify-worker.js?v="+bn,import.meta.url).href,onProgress:M=>{Ye.T===r&&Ye.state==="loading"&&(Ye.progress=Math.max(Ye.progress,M))},root:t,collide:Co,memoryTier:Ge,marks:r,lookat:Zf,pose:$e.get("interior"),renderer:qe,camera:He,fly:Sn,clipAlso:[xe.nodes.meadow,xe.nodes.island],roof:{box:wl,names:xe}}),Ye.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Ye.t0)} ms`),Ye.pending&&(Xr().show("100%",null),window.HOUSE_WALK.enter())}catch(I){Ye.state="failed",Xr().hide(),console.error("the house failed to load",I)}finally{Ye.pending&&(Ye.pending=!1,In.releaseMovement()),x?.(),C!==ks&&C.ktx2Loader.dispose()}},($e.has("interior")||ut&&$e.has("scroll"))&&Ye.load();let d=()=>{--qf===0&&vr.useWorkers?.(0),Ia&&Ia.dispose()},m=async()=>{let r=x=>so({type:"stage",stage:"warming",frac:x}),y;for(let x=0;x<2;x++)try{r(.035),y=await(El||(Ts||mg()).then(C=>N2(C,Li)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([oc(Y2),oc(j2)])}finally{El=Ts=null}if(d(),!y){Pm("The meadow could not load.");return}{r(.09);let x=y.scene;y=null,x.userData.terrainProfile!==Ca.version&&console.warn("meadow: terrain profile "+x.userData.terrainProfile+" vs the core's "+Ca.version);let C=[];x.traverse(I=>{I.isMesh&&C.push(I)});for(let I of C)await Jo(),await l(I);if(r(.19),Jt&&Jt.clearMeadow(x,i1),Wa(x,new Set),ln.length&&!$e.has("capture")){x.updateMatrixWorld(!0);let I=ln[0].mesh,M=[...c1(),iA.material(I.material)].filter(Q=>Q!==I.material).map(Q=>p1(I,Q));await o0(Ke,qe,Ve,x,M,"meadow",null,Q=>r(.19+.19*Q)).catch(Q=>console.warn("meadow staging",Q))}Ve.add(x),Xo.push(x),je.meadowReady=performance.now(),S1().then(I=>{I&&console.info(`cache: ${I} old world file${I>1?"s":""} removed`)})}};{let r=await Ly,y=null,x=null;if(t.traverse(I=>{I.isMesh&&I.userData.treeBark&&I.geometry.attributes._tree_id&&(y=I),I.isMesh&&I.userData.treeCards&&I.geometry.index&&Yo(I.geometry,"_leaf_pivot")&&(x=I)}),y&&r&&$p(r,ga(y.geometry),x&&ga(x.geometry)))if(L2.value.setRGB(...r.flat),Gp(y.geometry,Float32Array.from(r.girth,I=>I>=255?1:I/1e3)),y.geometry.userData.pruned===(Ge?"phone":"full")){if(je.treePrune={mode:"baked"},x){let I=xf(x.geometry,"_leaf_seed");yn.attach(x,M=>I.getX(M),!0)}}else{let I=k=>zy(t,yn.keep,r,k==="off"?null:z=>{let S=r.unitOf1[z];return S!==65535&&(r.flags[S]&(k==="all"?1:2))!==0},Jo),M=new Map;for(let k of ut?hl:[At.treePrune])await vn(),M.set(k,await I(k));await vn(),_s=Zp({data:r,bark:y,leaf:x,leafLod:yn,leafRows:x&&ga(x.geometry),judge:k=>M.get(k),keepFull:ut});let Q=_s.apply(At.treePrune);je.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(y&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),x){let I=xf(x.geometry,"_leaf_seed");yn.attach(x,M=>I.getX(M))}ut&&(window.CROWN_PRUNE=_s);let C=y&&await Fy;if(C&&(await vr.ready,Df=jp(y,Yp(vr,C),Ge)),y&&!y.castShadow){let I=j1(y.geometry.attributes.position,Df?[31.05,Kp,-2.91]:vs.trunk_base_world,10.5);I&&(Ve.add(I),xn.push(I))}}je.twigs=performance.now(),await vn();let p=Ku(t,xe);if(p){if(ro.has("warp"))for(let r of p.spots)r.add(Hy(r,wl));Tl.setRoof(p.spots,p.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===xe.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(xe.nodes.house),y=null;if(t.traverse(x=>{x.isMesh&&x.material?.name===xe.materials.doorStep&&(y=x)}),r){r.updateWorldMatrix(!0,!1);let x,C,I=[];r.traverse(D=>{D.material?.name?.startsWith(xe.prefixes.houseWindow)&&D.geometry.attributes.position.count===4&&I.push(D),D.material?.name===xe.materials.houseRearDoor&&(x=D),D.material?.name===xe.materials.housePaintRetint&&(C=D)}),gm(t,xe,r);let M=F1(),Q=xl=H1(),k=new br().setFromMatrix4(r.matrixWorld).invert();for(let D of[M,Q])Mc(D.material,Nt,St,vo,co,null,D===Q),D.userData.houseWarp=!0,D.castShadow=!0,D.userData.keepPainted=!0,r.add(D),wa.add(D);M.geometry.boundingSphere.radius+=.09,M.customDepthMaterial=new Jr({depthPacking:jr,side:at});for(let D of[M.material,M.customDepthMaterial])Td(D,yo,eo.t,k);Sh(Ke,x,D=>Pn(D,Nt,St,co),C,r,I),r.traverse(D=>{if(D.userData.doorHardware===void 0)return;Kc(D.geometry);let{broad:N}=D.userData,P=D.geometry.index?.array;delete D.userData.broad,N&&P&&Ml&&(D.userData.lod={near:D.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Le(Uint16Array.from(N,H=>P[H]),1)}]},Ml.add(D))});let{w:z,d:S}=Gn,R=r.localToWorld(new j(Gn.x,0,Gn.z)),_=new j(1,0,0).transformDirection(r.matrixWorld),T=new j(0,0,1).transformDirection(r.matrixWorld),F=new _e(_.x,_.z).normalize();En.c.value.set(R.x,R.z,F.x,F.y),En.half.value.set(z/2+.06,S/2+.06),xo&&(xo.uniforms.uStoneFrame.value.copy(En.c.value),xo.uniforms.uStoneHalf.value.set(z/2,S/2));let L=r.localToWorld(new j((vt.x[0]+vt.x[1])/2,0,(vt.z[0]+vt.z[1])/2));if(En.hc.value.set(L.x,L.z,F.x,F.y),En.hh.value.set((vt.x[1]-vt.x[0])/2-.42,(vt.z[1]-vt.z[0])/2-.42),xo&&(xo.uniforms.uHomeFrame.value.copy(En.hc.value),xo.uniforms.uHomeHalf.value.copy(En.hh.value)),y){y.updateWorldMatrix(!0,!1);let D=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),N=r.matrixWorld.clone().invert().multiply(y.matrixWorld),P=D.attributes.position,H=new j,G=new j,W=[],U=-1e9,q=1e9;for(let O=0;O<P.count;O+=3){if([0,1,2].every(te=>(H.fromBufferAttribute(P,O+te).applyMatrix4(N),s0.old(H.x,H.y,H.z))))continue;let X=0,ee=0;for(let te=0;te<3;te++)H.fromBufferAttribute(P,O+te).applyMatrix4(N),X+=H.x/3,ee+=H.z/3;if(!(X>1.3&&X<3.16&&ee>.62&&ee<1.56)){W.push(O);continue}for(let te=0;te<3;te++)G.fromBufferAttribute(P,O+te).applyMatrix4(y.matrixWorld),U=Math.max(U,G.y),q=Math.min(q,G.y)}if(U>-1e8){let O=new et;for(let[oe,Z]of Object.entries(D.attributes)){let $=new Z.array.constructor(W.length*3*Z.itemSize);W.forEach((de,me)=>$.set(Z.array.subarray(de*Z.itemSize,(de+3)*Z.itemSize),me*3*Z.itemSize)),O.setAttribute(oe,new Le($,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=O,q-=.23;let X=U-q,ee=Rd(z,X,S);ee.applyMatrix4(new Ze().makeBasis(_,new j(0,1,0),T).setPosition(R.x,q+X/2,R.z)),ee.applyMatrix4(y.matrixWorld.clone().invert());let ne=y.material.clone();Mc(ne,Nt,St,vo,co),Qd(ne);let te=new Me(ee,ne);te.name="IQ_door_step_stone",te.castShadow=y.castShadow,te.receiveShadow=y.receiveShadow,te.userData={...y.userData},te.position.copy(y.position),te.quaternion.copy(y.quaternion),te.scale.copy(y.scale),y.parent.add(te)}let V=Xn.find(O=>O.tint&&O.frame===xe.materials.doorStep);if(V){let O=y.geometry.index?y.geometry.toNonIndexed():y.geometry,X=O.attributes.position,ee=r.matrixWorld.clone().invert().multiply(y.matrixWorld),ne=new j,te=[],oe=[];for(let Z=0;Z<X.count;Z+=3){let $=0,de=0,me=0,ie=1e9;for(let he=0;he<3;he++)ne.fromBufferAttribute(X,Z+he).applyMatrix4(ee),$+=ne.x/3,de+=ne.y/3,me+=ne.z/3,ie=Math.min(ie,ne.y);($>V.x[0]-.08&&$<V.x[1]+.08&&me>V.hinge[1]-.105&&me<V.hinge[1]+.035&&ie>V.y[0]-.025&&de>V.y[0]+.01?oe:te).push(Z)}if(oe.length){let Z=ye=>{let he=new et;for(let[Ce,Be]of Object.entries(O.attributes)){let Se=new Be.array.constructor(ye.length*3*Be.itemSize);ye.forEach((ae,pe)=>Se.set(Be.array.subarray(ae*Be.itemSize,(ae+3)*Be.itemSize),pe*3*Be.itemSize)),he.setAttribute(Ce,new Le(Se,Be.itemSize,Be.normalized))}return he},$=Z(te),de=Z(oe);for(let ye of[$,de])ye.computeBoundingSphere(),ye.computeBoundingBox();O!==y.geometry&&O.dispose(),y.geometry.dispose(),y.geometry=$;let me=y.material.clone();me.onBeforeCompile=y.material.onBeforeCompile,me.customProgramCacheKey=y.material.customProgramCacheKey,me.color.multiply(new lt(...V.tint)),me.name=y.material.name+"_frame";let ie=new Me(de,me);ie.name="IQ_rear_door_frame",ie.castShadow=y.castShadow,ie.receiveShadow=y.receiveShadow,ie.userData={...y.userData},ie.position.copy(y.position),ie.quaternion.copy(y.quaternion),ie.scale.copy(y.scale),y.parent.add(ie),Kc(de)}}Kc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Ms.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(xe.nodes.island),y=new dt().setFromObject(r||t);yo.init(y)}if(window.S=Ve,window.RENDERER=qe,window.CAM=He,window.CTRL=$f,window.PHYS={Wind:zs,Grass:yo,Tree:Dt,Cloth:wt,Part:kl},xg(!0),je.halve0=performance.now(),Ge){let r=[];n0(Ve,y=>r.push(y),Sa);for(let y of r)ec(y,1024)&&await Jo()}je.halve=performance.now();let g=Un&&Un.length?I2(Ve,Un):[],B=Ea&&Ea.length?S2(Ea):null,b=r=>!!r.material?.name?.includes(xe.substrings.bark),v=r=>!!r.userData.sashRanges||(r.name===xe.nodes.island||r.parent?.name===xe.nodes.island)&&!r.userData.lod?.far||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===wt.mesh||r===wt.pending;if(pr&&yr&&!$e.has("fulldetail")){Ri=Rf(Qf(Ve,1500,v));for(let{o:r}of Ri)(b(r)||r.name===xe.nodes.island||r.parent?.name===xe.nodes.island)&&(r.userData.keepThin=0)}Gf=h1(Ms,xe),Of=[...Gf,...ki.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))],xl&&(xl.geometry.computeBoundingBox(),Of.push({mesh:xl,drift:.35}));{let r=t.getObjectByName(xe.nodes.house);r&&(r.updateWorldMatrix(!0,!1),Ti=Ys(r.matrixWorld))}Ve.traverse(r=>{let y=jc(r,xe);y&&zo.add(r,y)});let w=Wa(Ve,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry,...g.map(r=>r.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),je.release=performance.now(),ro.has("warp")){let r=wl,y={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},x=I=>{Object.assign(I.uniforms,y);let M=/uniform mat4 uShMatrix/.test(I.vertexShader)&&/vShCoord\s*=/.test(I.vertexShader);I.vertexShader=`uniform vec3 uHB0, uHB1;
`+I.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${M?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=I=>{if(I.userData.warped)return;I.userData.warped=!0;let M=I.onBeforeCompile,Q=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(k,z)=>{M&&M(k,z),x(k)},I.customProgramCacheKey=()=>Q()+"-warp",I.needsUpdate=!0};Ve.traverse(I=>{if(!(!I.isMesh||!I.userData.houseWarp)){for(let M of Array.isArray(I.material)?I.material:[I.material])C(M);I.castShadow&&(I.customDepthMaterial?C(I.customDepthMaterial):(I.customDepthMaterial=new Jr({depthPacking:jr}),C(I.customDepthMaterial),I.userData.shadowStatic=!0))}})}let E=Df;if(E&&(Ve.add(E),Xo.push(E),zo.add(E,1),wa.add(E)),xo&&ro.has("grass")){let r=ch(mo,yo,o,Jt?.footprint,Ma.island);if(Pn(r.material,Nt,St,co,{leafy:!0}),Ve.add(r),Xo.push(r),zo.add(r,jc(r,xe)),$e.get("turf")!=="0"){let x=xo.uniforms.uGroundBox.value;Qs=Um(Ge?"phone":"desk",{...xo.uniforms,...kl.uniforms,uGardenBrush:uo(),uTurfSun:Nt,uWt:eo.t,uWindMean:eo.spd,uGustDir:eo.gust,uGrassLean:yo.uLean,uGrassFlut:yo.uFlut,uGrassTex:yo.uTex,uGrassMin:yo.uMin,uGrassSize:yo.uSize,uShMatrix:St.matrix,uShMap:St.map,uShSize:St.size,uShOn:St.on,uShLite:St.lite},Wm(x,mo,(C,I)=>ps(C,I,o,Jt?.footprint)),x),Ve.add(Qs.group),Xo.push(Qs.group),ut&&(window.TURF=Qs)}let y=o&&uh(mo,yo,o,Ge);y&&(Pn(y.material,Nt,St,co,{turf:!0}),Ve.add(y),Xo.push(y),Wf.add(y),zo.add(y,jc(y,xe)));{let x=Th(mo,Hr.level.value,(C,I,M)=>ps(C,I,o,Jt?.footprint)<M,Ge);Pn(x.material,Nt,St,co),Ve.add(x),Xo.push(x),zo.add(x,.05),Ge&&xn.push(x)}{let x=Pu(mo,{level:Hr.level,time:eo.t},Ge);Pn(x.material,Nt,St,co,{leafy:!0}),Ve.add(x),Xo.push(x),x.userData.lod={near:x.geometry.index,far:new Le(new x.geometry.index.array.constructor(0),1),on:"near"},Cl.add(x),xn.push(x);let C=Gu(mo,{level:Hr.level},Ge);C.userData.lod={near:C.geometry.index,far:x.userData.lod.far,on:"near"},Ve.add(C),Xo.push(C),Cl.add(C),xn.push(C)}}if(ro.has("tree")){let[r,y,x,C]=await Promise.all([fetch("./tree-grown.bin?v="+wn).then(R=>R.arrayBuffer()).then(xh),fetch("./tree-masses.json?v="+wn).then(R=>R.json()),fetch("./tree-paint-value.json?v="+wn).then(R=>R.json()),new Jn().loadAsync("./tree-paint-value.png?v="+wn)]);C.colorSpace=Er,C.minFilter=Gt,C.generateMipmaps=!1;let I=vs.trunk_base_world,M=r.cutY,Q=null,k=null;if(Ve.traverse(R=>{if(R.userData.treeCards&&(Q=Q||R.material.map,R.visible=!1,R.castShadow=!1),R.userData.treeBark){k=k||R.material.map;let _=R.material,T=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(L,D)=>{T&&T(L,D),L.vertexShader=`varying float vCutY;
`+L.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),L.fragmentShader=`varying float vCutY;
`+L.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+M.toFixed(3)+") discard;")},_.customProgramCacheKey=()=>F()+"-cut",_.needsUpdate=!0,R.castShadow=!1}}),!Q){Q=Ia?await Ia.loadAsync("./tree-leaf-atlas.ktx2?v="+wn):await new Jn().loadAsync("./tree-leaf-atlas.webp?v="+wn),Q.flipY=!1,Q.colorSpace=Eo,Q.wrapS=Q.wrapT=Us,Q.needsUpdate=!0,z2(Q);let[R,_]=r.treeBox;Dt.init(new dt(new j(...R),new j(..._))),Co.trunk&&(Co.trunk.x=I[0],Co.trunk.z=I[2])}let z=x.base,S={tex:C,box:new pt(z[0]+x.x0,z[1]+x.y0,1/(x.x1-x.x0),1/(x.y1-x.y0))};for(let R of vh({grown:r,atlas:Q,barkMap:k,leafCutout:kf,domes:y.masses,sun:Nt,shadow:St,shadowFrag:vo,tree:Dt,time:eo.t,paint:S,trunk:{cutY:M,uv:r.run,base:I},wind:zs,sceneSun:Nt,sceneLive:co}))Ve.add(R)}(async()=>{so({type:"stage",stage:"warming"});let r=Promise.resolve(null);Jt&&(r=Jt.build().catch(S=>(console.error("station failed",S),null)));try{await m()}catch(S){console.error("meadow",S),dr("The meadow could not load.");return}let y=await r;Jt&&y&&(wa.add(Jt.picnic),wa.add(Jt.seat)),await vn(),wa.update(He),Wf.update(He),Cl.update(He);let x=y1(Ke,Ve,He,{hides:Ti?.from(He.position)?(S,R)=>!R.userData.houseWarp&&Ti.hides(S):null,boxes:S=>zo.boxesNow(S)});try{await $o.prepare(Ve,He,x.now,w1(qe,Ve,Ds.light))}catch(S){console.warn("compileAsync",S)}je.compiled=performance.now();let C=[];if(n0(Ve,S=>{!S.isDataTexture&&!S.isVideoTexture&&!S.isCubeTexture&&S.version&&S.image?.width&&S.image?.height&&S.image.complete!==!1&&C.push(S)}),await v1(qe,C,S=>so({type:"stage",stage:"warming",frac:.415+.15*S})),je.uploaded=performance.now(),je.programs=await b1(qe,vn),je.bindings=performance.now(),!$e.has("capture")){let S=h.filter(R=>R.visible&&!R.isSkinnedMesh&&!R.geometry.userData.dynamic&&!Array.isArray(R.material)&&R.geometry.attributes.position?.count>=16e3);if(S.length){let R=_=>so({type:"stage",stage:"warming",frac:.565+.185*_});await o0(Ke,qe,Ve,new Ut,S,"island",null,R).catch(_=>console.warn("island staging",_))}}je.staged=performance.now(),so({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(S=>requestAnimationFrame(S));let I=performance.now();cA(),je.warm=[Math.round(performance.now()-I)],so({type:"stage",stage:"warming",frac:.94});let M=x1(qe.getContext());if(wt.pending){let S=wt.pending;await wt.prepare(S,vn),wt.pending=null;let R=Y1(T=>Pn(T,Nt,St,co));if(await $o.prepare(Ve,He,[R]),Ve.add(R),Xo.push(R),wa.add(R),Ge&&(R.castShadow=!1,xn.push(R)),!S.castShadow){let T=J1(wt);T&&(Ve.add(T),xn.push(T))}let _=S.userData.lodPending;if(_&&pr){S.userData.lodPending=null;for(let T of["near","far"])_[T]&&(_[T]=wt.line.thin(_[T]));S.userData.lod={near:_.near,far:_.far,on:"near"},S.geometry.setIndex(_.near),pr.add(S)}}await M,so({type:"stage",stage:"warming",frac:1}),await vn(),je.warmed=performance.now(),r0(Ve,qe,Sa),setTimeout(()=>r0(Ve,qe,Sa),15e3),je.ready=performance.now(),setTimeout(()=>E1(qe,x.later,S=>$o.prepareOne(S,Ve,He)).then(S=>{je.allPrograms=[S,performance.now()]},S=>console.warn("later shaders",S)),250),!$e.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let S=document.querySelector("meta[name=rooms]")?.getAttribute("content");S&&!$e.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:S,fetchPriority:"low"}))},4e3),Jt&&y&&import("./host-LUHVX6R7.js").then(({createSeat:S})=>{lo=S({renderer:qe,camera:He,scene:Ve,station:Jt,sea:qn,pano:xr.panoTex,onChange:R=>{Rs.setQuiet(R),R||(He.fov=Sn.fov0,He.updateProjectionMatrix(),In.releaseMovement(),In.syncFromCamera())}}),ut&&(window.FISHSEAT=lo),lo&&$e.get("fish")==="seat"&&lo.sit()}).catch(S=>console.warn("the fishing seat did not load",S)),Jt&&ut&&(window.STATION=Jt);let Q=(S,R)=>Math.round(je[R]-je[S]);console.info(`load: fetch ${Q("t0","fetched")} ms, parse ${Q("fetched","parsed")} ms, build ${Q("parsed","visited")} ms, finish ${Q("visited","ready")} ms (warm-up included)`),window.T_LOAD=je;let k=document.getElementById("loading");if(k.style.opacity=0,setTimeout(()=>k.remove(),700),so({type:"ready"}),gg.ready(),pr&&!$e.has("fulldetail")&&Am(Ve),zl.ready(),ut&&$e.get("off")){let S=new Set($e.get("off").split(","));if(S.has("post")&&vg(!1),S.has("mirror")&&(At.noMirror=!0),S.has("shadow")&&(qe.shadowMap.enabled=!1),S.has("meadow"))for(let{mesh:R}of ln)R.visible=!1;S.has("tree")&&Ve.traverse(R=>{R.isMesh&&R.geometry.attributes._tree_id&&(R.visible=!1)}),S.has("water")&&qn&&(qn.visible=!1),console.info("off: "+[...S].join(", "))}if(ks.loadAsync("./fish.glb?v="+wn).then(S=>{let R=null;S.scene.traverse(_=>{_.isMesh&&!R&&(R=_)}),R&&Rs.leap.setModel(R)}).catch(S=>console.warn("fish.glb did not load; no fish leaps",S)),B){for(let S of B)zo.has(S.o)&&(S.corners=S.positions.slice());je.lightenPending=!0,M2(B,{workerUrl:new URL("./simplify-worker.js?v="+bn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:ky,moving:Ea.filter(S=>S.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||S===wt.mesh||S===wt.pending)}}).then(S=>{je.mirrorFar=S;for(let R of B)R.o.userData.lod&&Uf.add(R.o),R.corners&&(zo.levelsOf(R.o,R.corners),R.corners=null);console.info("mirror levels (desktop): "+S.map(R=>`${R[0]} ${R[1]} -> ${R[2]}`).join("; ")+` in ${S[0]?S[0][3]:0} ms`)},S=>console.warn("mirror levels failed; the mirror keeps every triangle",S)).finally(()=>{je.lightenPending=!1})}let z=()=>{if(!Ri)return;let S=Qf(Ve,1500,_=>v(_)||Ri.some(T=>T.o===_)).filter(_=>_.geometry.attributes.position.array),R=wt.mesh?.userData.lod?[wt.mesh]:[];R2([...Ri,...Rf([...S,...R])],{workerUrl:new URL("./simplify-worker.js?v="+bn,import.meta.url).href,each:_=>{_.o.userData.lod.fine&&Ml.add(_.o),zo.has(_.o)&&zo.levelsOf(_.o,_.positions)}}).then(_=>{je.eyeLevels=_,console.info("eye levels (phone): "+_.map(T=>T.join(" ")).join("; ")+` in ${_.ms} ms`)},_=>console.warn("no eye levels; the near ones stay",_))};if(Un?.length||z(),Un&&Un.length){je.lightenPending=!0;let S=(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry;C2(Un,g,{workerUrl:new URL("./simplify-worker.js?v="+bn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([S])}).then(R=>{je.lightened=R;for(let _ of Un)_.userData.lod&&(pr.add(_),zo.levelsOf(_));console.info("lightened (phone): "+R.map(_=>`${_[0]} ${_[1]} -> ${_[2]} near / ${_[3]} far tris`).join("; ")+` in ${R[0]?R[0][4]:0} ms`)},R=>{console.warn("lightening failed; the phone keeps every triangle",R),Wa(Ve,new Set([(wt.mesh||wt.pending)&&(wt.mesh||wt.pending).geometry]))}).finally(()=>{je.lightenPending=!1,je.lighten=performance.now(),z()})}if(Bn.readyAt||(Bn.readyAt=performance.now()),Ge){let S=new Ao,R=new Ze,_=new Yt;wt.seen=()=>{let T=wt.mesh;return!T||T.castShadow||!T.visible?!!T&&T.castShadow:(T.geometry.boundingSphere||T.geometry.computeBoundingSphere(),_.copy(T.geometry.boundingSphere).applyMatrix4(T.matrixWorld),_.radius+=1,R.multiplyMatrices(He.projectionMatrix,He.matrixWorldInverse),S.setFromProjectionMatrix(R),S.intersectsSphere(_))}}$e.get("tier")==="phone"&&Cn.wholeLadder()})()},e=>{oc(Hf),console.error("island_world.glb failed to parse",e),dr("The island could not load.")});var pg=!0,$o=Dp({renderer:qe,samples:ut&&+$e.get("msaa")||(Ge&&!Jf?4:2),halfKuwahara:!1});X2=!0;g1($o.target);ut&&(window.POST=$o);var gg=Mp({renderer:qe,scene:Ve,extraTextures:Sa,build:bn,overlay:$e.has("stats"),tier:()=>({memory:Ge,touch:document.body.classList.contains("touch"),applied:Bn.applied,ladderOn:Bn.on}),load:()=>je,targets:()=>{let e=qe.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...$o.targets()),qn){let n=qn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ds.light&&Ds.light.shadow.map&&t.push({name:"shadow",w:Ds.light.shadow.mapSize.x,h:Ds.light.shadow.mapSize.y,bpp:8}),Ql.cache&&t.push({name:"shadow cache",w:Ql.cache.width,h:Ql.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(eo.on=!1);ag();function vg(e){pg=e}var{SUN:Ds,placeSun:Ky,setLiveLight:xg,updateShadowMapSize:Yy,updateShadowUniforms:jy}=e2({scene:Ve,oilSun:Nt,plasterLive:co,visibleSunOn:Xf,shadow:St,knobs:At}),Ql=t2({renderer:qe,light:Ds.light,knobs:At});ut&&(window.SHADOW_CACHE=Ql);{let e=qe.shadowMap,t=e.render,n=Dt,o=new _e,a=n.uBranch.value.map(()=>new _e);e.render=function(...s){if(!(Ge&&At.shadowHold&&At.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let c=n.uFlutter.value,l=[yt.heave.value,yt.roll.value,yt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((h,u)=>{a[u].copy(h),h.set(0,0)}),n.uFlutter.value=0,yt.heave.value=yt.roll.value=yt.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((h,u)=>h.copy(a[u])),n.uFlutter.value=c,[yt.heave.value,yt.roll.value,yt.pitch.value]=l}}}if(ut){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Tt,camera:He,FLY:Sn,setCamMode:rg,restoreHero:eA,LOOKAT:Zf,HOME_DROP:eg,postMat:$o.material,Wind:zs,WIND:eo,placeSun:Ky,HORIZON:My,applyHorizon:ng,COLLIDE:Co,groundY:mo,windowVariants:Oc,TERRAIN_PROFILE:Ca,setPainterly:vg,setLiveLight:xg,VISIBLE_SUN:Ll,BUILD:bn})}var Jy=document.getElementById("fps"),zf=0,Lf=performance.now(),Ba=performance.now(),ya=0,Qi=0,Ss=Nr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ba=performance.now()},{passive:!0});var P2=0,bl=performance.now(),Ff=new j;function yg(){if(!Ye.door||Ye.state==="ready"||Ye.pending||$e.has("nohouse"))return;He.getWorldDirection(Ff);let e=!1;for(let t of Ye.doors){let n=t.x-He.position.x,o=t.z-He.position.z,a=Math.hypot(n,o);a>30||Math.abs(He.position.y-t.y)>3||(Ye.state==="idle"&&a<20&&Ye.prefetch(),a<4.5&&n*Ff.x+o*Ff.z>.35*a&&(e=!0))}Ye.byDoor=e,e?Xr().show(Ye.state==="failed"?"try again":ZA.in,()=>{Sn.on||rg("fly"),In.releaseMovement(),Ye.pending=!0,Xr().show("0%",null),Ye.state==="failed"&&(Ye.state="idle"),Ye.load()}):Xr().hide()}var Bl=B1(qe.getContext()),G2={position:new j,rotation:new oo,projection:new Ze,w:0,h:0,remember(){this.position.copy(He.position),this.rotation.copy(He.quaternion),this.projection.copy(He.projectionMatrix),this.w=qe.domElement.width,this.h=qe.domElement.height},unchanged(){return this.w===qe.domElement.width&&this.h===qe.domElement.height&&this.position.distanceToSquared(He.position)<1e-8&&1-Math.abs(this.rotation.dot(He.quaternion))<1e-10&&this.projection.equals(He.projectionMatrix)}};qe.setAnimationLoop(e=>{if(!je.ready)return;let t=window.SCROLL;if(t?.busy&&(Ba=performance.now(),t.inside)){Qi=ya=0,bl=Ba,t.frame(e);return}let n=Bl.ready(),o=performance.now(),a=Ye.pending&&Ye.state==="loading";if(a&&(Xr().show(Math.min(99,Math.round(100*Ye.progress))+"%",null),(!n||!Cn.resizePending)&&G2.unchanged()&&(Bl.slow||Ye.view?.covered(He)))){Qi=ya=0,bl=o;return}In.active()&&(Ba=o);let s=!(lo&&lo.busy)&&o-Ba>(Ss?2e4:2e3),c=At.dragFps!==!1&&o-Ba<400,h=s&&window.HOUSE_WALK?.cat?.inAction()?Ss?1e3/30:1e3/60:Ss?1e3/20:1e3/30,u=a?1e3/12:s?h:Ss&&!c?1e3/30:0;if(ut&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(o-Ba),touch:Ss}),e>0||(e=o),u||(ya=0),u){if(e<ya-4)return;ya=e-ya>u?e+u:ya+u}let A=performance.now(),i=Qi?e-Qi:A-bl;Qi=e;let f=i/1e3,d=Math.min(f,s?1/15:1/30),m=Math.min(f,.1);Bn.on&&Bn.readyAt&&A-Bn.readyAt>3e3&&!s&&!a&&Cn.tierStep(i,A,Ss?40:20),Bn.readyAt&&gg.frame(i),bl=A,eo.on&&(P2+=d,zs.step(d),yo.step(d),Dt.step(d),wt.step(d)),eo.t.value=P2,xr.update(m),Rs.update(m),nA.update(m),Tl.update(m),n&&wg(),lo&&lo.busy?lo.tick(m):(Sn.on?ig(m):cg(m),yg(),Ra.tick(m)),kl.update(He.position,A/1e3),A-Lf>=500&&(Jy.textContent=`${Math.round(zf*1e3/(A-Lf))} fps \xB7 wind ${zs.U.toFixed(1)} m/s`,zf=0,Lf=A),!Sn.on&&!(lo&&lo.busy)&&($f.update(),sg(null)),lo&&lo.near(He.position),n&&(zf++,cA(e),t?.busy&&t.after(d),Ye.state==="loading"||Ye.state==="idle"&&Ye.byDoor?(G2.remember(),Bl.submitted()):Bl.clear())});var Il=!0,O2=-1,W2=0,Yf=0;function wg(){Cn.resizeForFrame()&&(He.aspect=innerWidth/innerHeight,Sn.fov0=og(He.aspect),lo?.busy||(He.fov=Sn.fov0),ng())}function cA(e=performance.now()){Cn.resizePending&&wg(),window.HOUSE_WALK?.cat?.advance(e),_s&&At.treePrune!==_s.mode&&_s.apply(At.treePrune),Yf++;let t=.5*qe.domElement.height*Math.abs(He.projectionMatrix.elements[5]),n=yn.update(Math.hypot(He.position.x-Dt.cx,He.position.z-Dt.cz),t);if(yn.main(),Ge){Sl.update(He);let l=pr.update(He),h=performance.now();(At.shadowHold&&At.shadowEveryFrame!==!0?l||Math.abs(n-O2)>.05||h-W2>4e3:At.shadowEveryFrame!==!1||(Yf&1)===1)&&(Il=!0,O2=n,W2=h),qe.shadowMap.autoUpdate=!1,qe.shadowMap.needsUpdate=Il,Il=!1}wa.update(He)&&(Il=!0),At.eyeLevel!==!1&&(Uf||Ml)?.eye(He,t,At.eyePx),Wf.update(He),Cl.update(He);for(let l of ki)l.update(He);Di&&Di.updateCamera(He,Hr.level,lo?.busy,lo&&Jt.SEAT),Yy(),jy(),tm(eo.t.value),_l.value=At.lodOff?0:1,At.mirrorKeep!==void 0&&(sA.value=At.mirrorKeep),e0(He,1,_l.value>=.5,At.lodRangeOff),iA.update(He),Qs?.update(He,qe);let o=window.HOUSE_WALK,a=(o?o.byClosedWall:Ye.byDoor)&&At.doorView!==!1&&Ye.view,s=At.roomView!==!1&&o?.windows,c=lo?.seated&&!Ge&&qe.shadowMap.autoUpdate&&At.bankShadows!==!1&&o2(He,Nt.value,Dt);try{if(c)for(let h of Kf)h.castShadow&&(_f.push(h),h.castShadow=!1);let l=At.sightLines===!1?null:Gf;a&&a.begin(He,qn,ln,ki,l),s&&s.begin(He,o.doors,qe.shadowMap,Xo,qn,ln,ki,At.roomInMirror?null:xn,At.roomRanges!==!1,l,Ye.view,At.storeys!==!1?o.storeys:null),At.turfCut!==!1&&Qs?.cut($2(He)),pg?$o.render(Ve,He,At):qe.render(Ve,He)}finally{for(;_f.length;)_f.pop().castShadow=!0;Cy(),s&&s.end(),a&&a.end()}}window.RENDER_ONCE=cA;ut&&(window.BODIES=zo);window.STEP=e=>{Sn.on?ig(e):cg(e),yg()};window.HOUSE=Ye;U2();
