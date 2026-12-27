import{a as gi,b as dc,c as Lf,d as mc,e as Df,f as No,g as bn,h as Hf,i as Bf,j as Cf,k as Pf}from"./chunk-36MQXZPQ.js";import{$ as na,A as su,B as Ei,E as iu,I as cu,J as lu,K as fu,M as uu,O as du,Q as mu,S as gc,T as pu,U as hu,V as vu,W as xu,X as gu,Y as yu,Z as wu,a as he,aa as bu,b as Ze,ba as yc,c as Za,ca as zi,d as hf,da as wc,ea as Su,f as Qn,fa as Mu,ga as Ti,h as Jn,ha as Eu,i as er,ia as ki,j as Jr,k as ea,l as wi,m as En,n as hc,o as Qf,p as vc,q as Si,r as Mi,s as Jf,t as eu,u as tu,v as ou,w as nu,x as xc,y as ru,z as au}from"./chunk-DBYWVF7P.js";import{A as jf,B as Kf,D as Xf,a as vf,c as xf,d as zf,e as Tf,f as mt,g as kf,h as Rf,i as yi,j as _f,k as Af,l as yo,n as Nf,o as Of,p as If,q as qf,r as Gf,s as Vf,t as tr,u as Sn,v as Uf,w as Mn,x as bi,y as $f,z as oa}from"./chunk-EYRC4K7L.js";import{a as uc,b as Zn,c as lt,d as pf,e as wn,h as Wo,i as vi}from"./chunk-M4LJYVAQ.js";import{a as bf,b as Sf,c as Mf,f as Ef,g as ta,i as Ff,j as Wf,k as pc,l as Yf,m as Zf}from"./chunk-W4IHCIRQ.js";import{a as Qt,d as Yr}from"./chunk-MBX5C3RE.js";import{a as Zr,b as Qr,c as gf,d as xi,e as yf,f as wf}from"./chunk-BAVQYEY7.js";import{A as ci,Aa as Z1,B as li,Ba as Ge,C as j1,Ca as Ve,D as K1,Da as Ae,E as Kn,F as jr,Fa as Q1,Fb as lf,Ga as dt,Gb as ff,H as X1,Ha as ui,Ia as di,Ja as Xt,Jb as uf,Ka as Fo,Lb as df,Ma as J1,Na as mi,Oa as Xa,Ob as mf,Pa as Ro,Qa as ef,Qb as Be,Ra as tf,Sa as yn,Ta as of,Ua as Ya,X as ja,Ya as Yn,Z as rn,_a as nf,ab as rf,bb as af,c as W1,ca as fi,d as N1,da as fc,e as O1,fa as Po,fb as sf,g as je,ga as He,ha as Kr,i as I1,k as q1,ka as Tt,kb as pi,la as Xn,m as G1,na as Vt,nb as hi,o as V1,oa as Z,ob as cf,pa as et,qa as ao,r as U1,ra as Y1,s as $1,sa as _e,t as ii,ua as Xr,v as gn,va as Oe,xa as gt,y as nn,ya as Ka,za as we}from"./chunk-3CJ6TN35.js";import"./chunk-WOT6VMZA.js";var ra=[7,17];function zu(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,i=o.index;if(!r||!i)return null;let a=[],l=[],d=new Map,u=o.attributes.position,h=new Z;for(let E=0;E<i.count;E+=3){let S=i.getX(E),b=Math.floor(r.getX(S)/12)*128+Math.floor(r.getZ(S)/12),g=d.get(b);g||(g={box:new et,indices:[],ordinal:[],far:[],starts:[]},d.set(b,g));let s=t?.get(S);if(s){for(let x=0;x<s.length;x+=3)l.push(E),g.starts.push(E);g.far.push(...s),a.push(...s)}g.ordinal.push(E);for(let x=E;x<E+3;x++){let w=i.getX(x);g.box.expandByPoint(h.fromBufferAttribute(u,w)),g.indices.push(w)}}if(d.size<2)return null;let f=a.length?Uint32Array.from(l):null;f&&o.setIndex(new we(new i.array.constructor(a),1));let p=e.matrixWorld.getMaxScaleOnAxis(),c=[];for(let[E,S]of d){let b=new Ve;for(let[T,z]of Object.entries(o.attributes))b.setAttribute(T,z);let g=S.indices.length,s=new i.array.constructor(g+S.far.length);s.set(S.indices),s.set(S.far,g),b.setIndex(new we(s,1)),b.setDrawRange(0,g),b.boundingBox=S.box,b.boundingSphere=S.box.getBoundingSphere(new ao);let x=S.box.clone().applyMatrix4(e.matrixWorld).getSize(h);b.boundingSphere.radius=(x.length()*.5+.52)/p;let w=new Ae(b,e.material);w.name=e.name+"_field_"+E,w.position.copy(e.position),w.quaternion.copy(e.quaternion),w.scale.copy(e.scale),w.updateMatrix(),w.matrixAutoUpdate=!1,w.customDepthMaterial=e.customDepthMaterial,w.castShadow=e.castShadow,w.receiveShadow=e.receiveShadow,w.renderOrder=e.renderOrder,w.userData=e.userData,e.parent.add(w);let M=S.box.clone().applyMatrix4(e.matrixWorld);c.push({mesh:w,ordinal:Uint32Array.from(S.ordinal),offset:g,region:M,far:S.starts.length?Uint32Array.from(S.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let m=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function y(E,S){let b=0,g=E.length;for(;b<g;){let s=b+g>>>1;E[s]<S?b=s+1:g=s}return b*3}function v(E){let S=n?o.drawRange.count:1/0,b=E.position.distanceTo(m.center)>m.radius+21;e.visible=b,b&&f&&o.setDrawRange(0,y(f,S));for(let g of c){let{mesh:s,ordinal:x,offset:w,region:M,far:T}=g;if(b){g.small=!!T,s.visible=!1;continue}let z=T?M.distanceToPoint(E.position):0;if(n&&T&&z>ra[0]&&z<ra[1]){let A=T[Math.min(T.length-1,Math.floor(T.length*(z-ra[0])/(ra[1]-ra[0])))],H=y(x,A),D=y(T,A);g.small=!1,s.geometry.setDrawRange(H,w-H+D),s.visible=!0;continue}g.small=T&&z>(n?ra[1]-.01:g.small?15:19);let R=y(g.small?T:x,S);s.geometry.setDrawRange(g.small?w:0,R),s.visible=R!==0}}return{meshes:c.map(E=>E.mesh),update:v}}var Qa=2*Math.PI,{sin:Oo,cos:aa}=Math,wr=e=>e-Math.floor(e),sa=e=>Math.min(1,Math.max(0,e));function j3(e){let t=atob(e),n=new Uint8Array(t.length);for(let i=0;i<t.length;i++)n[i]=t.charCodeAt(i);let o=new Float32Array(n.buffer),r=[];for(let i=0;i<o.length;i+=8)r.push({x:o[i],y:o[i+1],z:o[i+2],n:o[i+3],dx:o[i+4],h:o[i+5],dz:o[i+6],yellow:o[i+7]<0?void 0:o[i+7]>0});return r}var Tu=.165;function K3(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Tu))return e;let i=Math.hypot(10-n,-1-o),a=(10-n)/i,l=(-1-o)/i;for(let d=0;d<30;d++){n+=.12*a,o+=.12*l;let u=t(n,o);if(u>=Tu)return{...e,x:n+.25*a,z:o+.25*l,y:e.y+(t(n+.25*a,o+.25*l)??u)-r}}return e}async function ku(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,i=j3(o.userData.plants),a=new Z,l=e.matrixWorld.clone().invert(),d=i.length*86,u=new Float32Array(d*3),h=new Float32Array(d*3),f=new Uint16Array(d*2),p=new Uint16Array(d),c=new Uint8Array(d),m=new Uint8Array(d),y=new Uint8Array(d),v=new Uint32Array(i.length*3*80),E=0,S=0,b=0;function g(x,w,M){v[S++]=x,v[S++]=w,v[S++]=M}for(let x of i){let I=function(ye,We,Ue,Rt,nt,St,Mt,_t){let $e=E++;return a.set(ye,We,Ue).applyMatrix4(l),u[$e*3]=a.x,u[$e*3+1]=a.y,u[$e*3+2]=a.z,h[$e*3]=M,h[$e*3+1]=T,h[$e*3+2]=z,f[2*$e]=Math.round(65535*sa(St)),f[2*$e+1]=Math.round(65535*sa(Mt)),p[$e]=Math.round(65535*sa(Rt)),c[$e]=nt,y[$e]=j,m[$e]=Math.round(255*sa(_t/1.5)),$e},ne=function(ye,We,Ue,Rt,nt){let St=I(ye,We,Ue,Rt,0,0,nt,.74);I(ye,We,Ue,Rt,0,1,nt,1.08),Y>=0&&(g(Y,Y+1,St),g(St,Y+1,St+1)),(nt===0||nt===.61||nt===.95||nt===1)&&W.push(St),Y=St},te=function(ye,We,Ue,Rt,nt,St,Mt,_t){let $e=aa(ye),Ct=Oo(ye),At=We*$e-Ue*Ct,Pt=We*Ct+Ue*$e,Dt=At*ce+Rt*xe;return I(K+J*(k*Dt-_*Pt),G+J*(Rt*ce-At*xe),N+J*(_*Dt+k*Pt),1,nt,St,Mt,_t)},w=n?K3(x,n):x;b&&!(b%32)&&await t(),b++;let{x:M,y:T,z}=w,R=wr(Oo(21.92*M+43.17*z)*31415.926),A=wr(R*23.47),H=wr(R*137.16),D=wr(R*317.13)*Qa,k=aa(D),_=Oo(D),L=Oo(1.13*M+.62*z)*Oo(.84*z-.45*M),B=R<.1+.15*Math.max(0,L)?3:R>.96+.1*Math.min(0,L)?4:w.yellow??A>.5?2:1,C=B===4,P=B===2,F=B===3,U=w.n&&w.h/w.n>.13&&w.h/w.n<.65,re=.62*(U?w.h/w.n:.32+.1*A)*(.96+.28*(H-.42)+.068*L+(C?.19:P?-.04:F?-.08:0)),J=(.046+.018*A)*sa(re*3.8+.14)*(C?.66:F?.77:P?.87:1),j=Math.round(255*sa(re*2.45)),Q=U?Math.min(.76,.57*re/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,oe=U?w.dx*Q/w.n:.07*k,ae=U?w.dz*Q/w.n:.07*_,ee=(C?.07:.022)+.012*A,K=M+oe+k*ee,G=T+re,N=z+ae+_*ee,V=E,O=[],W=[];r.set(V,O);let Y=-1;for(let ye of[0,.32,.61,.82]){let We=ye*ye,Ue=ye*(1.16-.16*ye),Rt=C?.028*We:ee*We,nt=M+oe*Ue+k*Rt,St=T+ye*re,Mt=z+ae*Ue+_*Rt;if(ne(nt,St,Mt,We,ye),ye===0||ye>.7)continue;let _t=D+(ye<.5?2.56:-.42)+H*.8,$e=aa(_t),Ct=Oo(_t),At=(ye<.5?.096:.072)*(.71+.49*A),Pt=(q,$,se,de)=>I(nt+($e*q-Ct*$)*At,St+se*At,Mt+(Ct*q+$e*$)*At,We,6,.5+$*1.98,q,de),Dt=Pt(0,0,0,.67),Ht=Pt(.51,-.24,.37,.87),ko=Pt(.52,0,.31,1.18),Jo=Pt(.55,.22,.4,.74),Co=Pt(1,0,.73+H*.19,1.21);O.push(Dt,Ht,Co,Dt,Co,Jo),g(Dt,Ht,ko),g(Dt,ko,Jo),g(Ht,Co,ko),g(ko,Co,Jo)}C&&(ne(K-.073*k,G+.002,N-.073*_,.86,.91),ne(K-.046*k,G+.026,N-.046*_,.96,.95),ne(K-.022*k,G+.014,N-.022*_,.995,.98)),ne(K,G,N,1,1);for(let ye=1;ye<W.length;ye++){let We=W[ye-1],Ue=W[ye];O.push(We,We+1,Ue,Ue,We+1,Ue+1)}let ie=C?1.85+.28*A:.108+.5*wr(R*52.1),ce=aa(ie),xe=Oo(ie),le=te(0,0,0,-.145,7,.5,0,.68),pe=E;for(let ye=0;ye<5;ye++)te(ye*Qa/5,.306,0,.066,7,ye/4,1,.89+.19*Oo(ye*3+D));for(let ye=0;ye<5;ye++)g(le,pe+ye,pe+(ye+1)%5);let ue=C||P||F?5:8,ve=C?1.25:P?.71:F?.28:.31+.12*H,ge=te(0,0,0,0,B,.5,0,.73),Ee=[];for(let ye=0;ye<ue;ye++){let We=R*Qa+Qa*ye/ue,Ue=.91+.167*wr(R*27+9.13*ye),Rt=(F?.335:C?.548:P?.5:.271)*Ue,nt=ve*(.77+.47*wr(ye*4.31+17*R)),St=.99+.161*aa(We+D-.45)+.103*Oo(ye*71.3+R),Mt=(Ht,ko,Jo,Co)=>te(We,Ht*Ue,ko*Rt,Jo,B,.5+.5*ko,Ht,Co*St),_t=Mt(.43,-.89,.39*nt,.85),$e=Mt(.45,.91,.42*nt,.98),Ct=Mt(.748,-1,.8*nt+.09,1.12),At=Mt(.787,.98,.82*nt+.073,.96),Pt=Mt(.96,-.491,nt+.032,1.18),Dt=Mt(1,.4,.906*nt,1.02);if(Ee.push(Ct,Dt),P||C){let Ht=Mt(.591,0,.34*nt,.81);g(ge,_t,Ht),g(ge,Ht,$e),g(_t,Ct,Ht),g(Ct,Pt,Ht),g(Ht,Pt,Dt),g(Ht,Dt,At),g(Ht,At,$e)}else g(ge,_t,$e),g(_t,Ct,Pt),g(_t,Pt,$e),g($e,Pt,Dt),g($e,Dt,At)}for(let ye=0;ye<Ee.length;ye++)O.push(ge,Ee[ye],Ee[(ye+1)%Ee.length]);let Me=te(0,0,0,0,5,.5,.5,.48),Le=te(0,0,0,C?.53:P?.302:.244,5,.5,.5,1.19),Ne=E,ot=C?5:P?6:8,ft=C?.107:P?.163:.193+.022*A,bt=C?.344:P?.192:.122;for(let ye=0;ye<ot;ye++){let We=Qa*ye/ot;te(We,ft,0,bt+.025*(ye%2),5,.5+.5*aa(We),.5+.5*Oo(We),.89+.137*Oo(We))}for(let ye=0;ye<ot;ye++){let We=Ne+ye,Ue=Ne+(ye+1)%ot;g(Le,We,Ue),g(Me,Ue,We)}}if(E>d||S>v.length)throw Error("Flower field exceeded its bounds");let s=(x,w,M,T=!1)=>o.setAttribute(x,new we(w.subarray(0,E*M),M,T));return s("position",u,3),s("_flower_root",h,3),s("uv",f,2,!0),s("_flower_flex",p,1,!0),s("flowerForm",c,1),s("flowerWind",y,1,!0),s("flowerTone",m,1,!0),o.deleteAttribute("normal"),o.setIndex(new we(E<=65535?Uint16Array.from(v.subarray(0,S)):v.subarray(0,S),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var Ru=`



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
`;var X3=.35,Y3=.7,Ja={top:7.75,fall:.812,ridge:-3.52};function Z3(e=0){let t=X3+e,[n,o]=lt.x,[r,i]=lt.z,a=Math.SQRT1_2,l=Math.hypot(1,Ja.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,i-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let h of[1,-1]){let f=u>0?o-t:n+t,p=h>0?i-t:r+t;d.push([u*a,0,h*a,a*(u*f+h*p-Y3)])}for(let u of[1,-1])d.push([0,1/l,u*Ja.fall/l,(Ja.top-1.3*e+u*Ja.fall*Ja.ridge)/l]);return d}var Q3=.55;function es(e,t=0){let n=t?null:es(e,Q3),o=new Kr().setFromMatrix4(e),r=new Z().setFromMatrixPosition(e),i=new Z,a=Z3(t).map(([S,b,g,s])=>(i.set(S,b,g).applyMatrix3(o),[i.x,i.y,i.z,s+i.dot(r)])),l=a.length,d=new Float64Array(l),u=Float64Array.from(a.flat()),h=e.clone().invert(),f=0,p=0,c=0;function m(S){if(i.copy(S).applyMatrix4(h),i.x>lt.x[0]-.1&&i.x<lt.x[1]+.1&&i.z>lt.z[0]-.1&&i.z<lt.z[1]+.1)return!1;n?.from(S),f=S.x,p=S.y,c=S.z;for(let b=0;b<l;b++)d[b]=a[b][0]*f+a[b][1]*p+a[b][2]*c-a[b][3];return!0}function y(S,b,g){let s=0,x=1;for(let w=0,M=0;w<l;w++,M+=4){let T=d[w],z=u[M]*S+u[M+1]*b+u[M+2]*g-u[M+3];if(T>0){if(z>=0)return!1;let R=T/(T-z);R>s&&(s=R)}else if(z>0){let R=T/(T-z);R<x&&(x=R)}if(s>=x)return!1}return!0}function v({min:S,max:b}){if(!y((S.x+b.x)/2,(S.y+b.y)/2,(S.z+b.z)/2))return!1;for(let g=0;g<8;g++)if(!y(g&1?b.x:S.x,g&2?b.y:S.y,g&4?b.z:S.z))return!1;return!0}function E({min:S,max:b}){for(let g=0,s=0;g<l;g++,s+=4)if(d[g]>0&&u[s]*(u[s]>0?S.x:b.x)+u[s+1]*(u[s+1]>0?S.y:b.y)+u[s+2]*(u[s+2]>0?S.z:b.z)-u[s+3]>=0)return!0;return!1}return{from:m,hides:v,apart:E,through:y,solid:!0,self:n}}var{cos:Ri,sin:ia,abs:_u,PI:J3}=Math,zn=-1.921;function Au(e,t,n){function l(h,f,p,c,m,y,v=.004){let E=he(...h),S=he(...f).sub(E),b=S.length();S.normalize();let g=(_u(S.y)>.92?he(0,0,1):he(0,1,0)).cross(S).normalize(),s=S.clone().cross(g),x=p/2,w=c/2,M=v,T=[[-x,-w+M],[-x+M,-w],[x-M,-w],[x,-w+M],[x,w-M],[x-M,w],[-x+M,w],[-x,w-M]],z=ia(8*y)*.246,R=Ri(7*y)*.726,A=(D,k)=>{let[_,L]=T[k%8],B=E.clone().addScaledVector(S,b*D).addScaledVector(g,_).addScaledVector(s,L),C=B.z<.798?.63:1,P=.53+.29*(1+L/w)+.18*_u(_)/x+.06*Ri(y);return t(B,m,C*P,b*(D-.5)+z,R+.73*L+.64*_,-42,y)},H=e.mark().vertex;for(let D=0;D<8;D++)A(0,D),A(1,D);for(let D=0;D<8;D++){let k=H+D*2,_=H+(D+1)%8*2;e.face(k,_,k+1,_+1,!1),D>0&&D<7&&(e.face(H,_,k,void 0,!1),e.face(H+1,k+1,_+1,void 0,!1))}for(let D=0;D<16;D+=4){let k=H+D,_=H+(D+4)%16;e.farFace(k,_,k+1,_+1)}e.farFace(H,H+12,H+4,H+8),e.farFace(H+1,H+5,H+13,H+9)}function d(h,f,p,c){e.grid(3,8,(m,y)=>{let v=Ze*m,E=c*(1-.93*y*y*y),S=he(h+E*Ri(v),f+E*ia(v),p+c*(1.71*y-1.56*y*y)-.001);t(S,y===1?5650464:y>0?13215074:5390387,.95+.31*ia(v))},!1)}let u=zn;for(let h of[-1,1]){let f=u+h*.322;l([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),l([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),l([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),d(f,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let f=u+h*.474;l([f,.497,.747],[f,.497,1.023],.036,.177,8476727,h+4),l([f,.59,.74],[f,.59,1.028],.058,.03,9727815,h+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let f of[.461,.536])d(u+h*.466,f,1.057,.006);e.grid(5,21,(h,f)=>{let p=.562+.008*ia(J3*f)+.004*ia(27*h+4*f)+.003*Ri(28*f+h),c=he(u+(h-.5)*.932,p,1.026-.247*f);t(c,n(4732704,6309936,f),.64+.18*ia(13*h+6*f),2*h-1,f,-85,0)},[3,2])}var{cos:qe,sin:ke,abs:_i,PI:so}=Math,ev=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],bc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],tv=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function ca(e,t,n,o){return r=>{let i=1-r;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*r).addScaledVector(n,3*i*r*r).addScaledVector(o,r*r*r)}}function Lu(e,t=[]){let n=[],o=new Oe,r=new Oe,i=[{vertex:0,near:0,far:0}],a=(b,g,s)=>o.set(b).lerp(r.set(g),s),l=he(0,0,0),d=0,u=0;function h(b,g,s=1,x=0,w=0,M=0,T=0){let z=e.point(l.set(b.x+d,b.y-u,b.z),g,s);return n.push(Math.round(127*x),Math.round(127*w),M,Math.round(125*ke(T*19.3))),z}function f(b,g,s,x,w){let M,T,z;e.grid(x,4,(R,A,H)=>{if(!H){M=b(A);let L=b(A+.001).sub(b(A-.001)).normalize();T=L.clone().cross(he(1,0,.47)).normalize(),z=L.cross(T)}let D=Ze*R,k=g+(s-g)*A,_=M.clone().addScaledVector(T,k*qe(D)).addScaledVector(z,k*ke(D));h(_,a(4608817,9349972,A),.86+.26*qe(D+.5),2*R-1,A,0,w)},[1,x>7?4:3])}function p(b,g,s,x,w,M,T=!1){let z=qe(g),R=ke(g),A=.59*ke(M*7),H=ke(M*3.4)>.26,D=T?H?5276754:9675598:H?7379288:10990417,k=T?4:s>.105?7:5,_=T?2:4;e.grid(k,_,(L,B)=>{let C=2*L-1,P=_i(C),F=ke(so*(.005+.99*B)),U=.96+.046*ke(B*27+M)+.043*ke(B*35+C),X=T?1+.13*ke(11*B+M)+.086*qe(7*B):1,re=x*X*F**(T?.62:.86)*(.54+.97*B)*C*U,J=B*s,j=.218*s*ke(M*4)*B*B,Q=A+.53*ke(M*6+.7)*B+.128*ke(7*B+M),oe=re*qe(Q)+j,ae=w*B+s*(.26*ke(B*so*.97)-.095*B*B)+re*ke(Q)+x*F*(.163*P+.132*ke(B*8+M)*C),ee=b.clone().add(he(z*J-R*oe,ae,R*J+z*oe));ee.z=Math.max(.818,ee.z);let K=H?1129520:1327920,G=(.192+.73*B)*(.93+.15*ke(M)),N=.61+.28*B+.23*qe(g),I=(T?.98:1.06)*N*(1-.22*C+.14*P+.09*ke(B*7+M))*(.58+.51*Math.min(1,Math.max(0,(ee.y-.54)*6.9)));h(ee,a(K,D,G),I,C,B,42,M)},[_,Math.ceil(k/2)])}function c(b,g,s){let[x,w,M,T,z,R,A,H,D,k]=b,_=k>1,L=he(zn+x,w,M),B=he(T,z,R).normalize(),C=he(0,1,0).cross(B).normalize(),P=B.clone().cross(C),F=ee=>C.clone().multiplyScalar(qe(ee)).addScaledVector(P,ke(ee)),U=(ee,K,G)=>L.clone().addScaledVector(B,A*K).addScaledVector(F(ee),A*G),X=s*3.81,re=g.clone().lerp(L,.43).add(he(.03*ke(s),.024,-.019*qe(s*4))),J=ca(g,re,U(0,-1.06,0),L);f(J,.0039,.0027,8,s);let j=Math.atan2(M-g.z,zn+x-g.x);for(let ee=0;ee<(_?1:3);ee++){let K=.229+ee*.176+.026*ke(s),G=.096+.021*qe(s*7+ee)-.017*ee,N=j+(ee%2?1:-1)*(1.14+.45*qe(s+ee));p(J(K),N,G,G*(.298-.022*ee),.034-.005*ee+.022*qe(s*6+ee),s+2.16*ee)}for(let ee=0;ee<5;ee++){let K=X+ee*Ze/5,G=F(K-so/2);e.grid(4,2,(N,I)=>{let V=2*N-1,O=-.195+.255*I+(_?.56*I*I:-.082*I*I),W=.036+(_?.388:.516)*ke(I*1.78),Y=U(K,O,W).addScaledVector(G,A*.15*V*(.04+ke(I*so)));h(Y,a(3167288,9083457,I),N===.5?1.14:.81,V,I,0,K)},!1)}let[Q,oe,ae]=ev[H];for(let ee=0;ee<D;ee++){let K=X+2.49*ee,G=X+ee*Ze/D+.078*qe(K*6),N=F(G-so/2),I=F(G),V=.973+.064*qe(K*3),O=(_?.317:ke(so/D)*.99)*(.94+.14*ke(K*7)),W=k+.11*ke(K*4)+.103*(ee%2),Y=.129*qe(K*5);e.grid(_?4:8,_?4:8,(ne,ie)=>{let ce=2*ne-1,xe=_i(ce),te=ce*ce,le=O*(.049+ke(so*(.009+.958*ie))**.59)*(.61+.798*ie),pe=ie*ie*ie,ue=.045*(1-xe)**3,ve=.021*qe(ce*6+K)+.011*ke(ce*14+K*4)-ue,ge=.038+V*ie+pe*(ve-.044*te),Ee=.012+ie*(.14+W*ie)+pe*(Y+.063*ke(ce*6+K)-.19)+te*le*(.33+.14*qe(K))+.119*le*ce*(ke(K*8)+.61)+.011*ie*ke(9*ce+K*3);_&&(ge=.032+.38*ke(2.55*ie),Ee=.012+ie*1.04-.079*pe*te);let Me=L.clone().addScaledVector(I,A*ge).addScaledVector(N,A*le*ce).addScaledVector(B,A*Ee),Le=ie<.5?a(Q,oe,Math.min(1,2.3*ie)):a(oe,ae,2*ie-1),Ne=(.86+.052*ie+.081*qe(G))*(.96+.129*ce+.087*qe(2*so*ce+K)*ie-.172*xe**4);h(Me,Le,Ne,ce,ie,85,K)},_?[2,2]:[4,3])}if(_){e.grid(3,8,(ee,K)=>{let G=U(ee*Ze,.788+.279*K,.245*qe(so*.5*K));h(G,a(Q,oe,K),.69+.26*K)},[2,3]);return}e.grid(4,12,(ee,K)=>{let G=ee*Ze,N=U(G,.026+.172*ke(so*.5*K),.186*qe(so*.5*K));h(N,a(9782044,H===0?16761134:16230950,K),.76+.42*K+.12*ke(G),2*ee-1,K,127,X)},[3,2]);for(let ee=0;ee<15;ee++){let K=X+ee*Ze/15+.066*ke(ee*7),G=.029+.008*qe(K*8),N=U(K,.145+.044*ke(K*7),.234+.035*qe(K*7+X)),I=U(K,.032,.14),V=F(K-so/2),O=N.clone().addScaledVector(B,A*.034),W=N.clone().addScaledVector(B,-A*.034),Y=h(I.clone().addScaledVector(V,-A*.013),11883814),ne=h(I.clone().addScaledVector(V,A*.013),11883814),ie=h(N.clone().addScaledVector(V,-A*.013),16766055),ce=h(N.clone().addScaledVector(V,A*.013),16766055);e.face(Y,ne,ie,ce,!1);let xe=h(O,16772225,1.34),te=h(W,12938258),le=ee%3===1?16759848:16765510;for(let pe=0;pe<4;pe++)h(N.clone().addScaledVector(F(K+pe*so/2),G*A),le,.98+.14*ke(K+pe));for(let pe=0;pe<4;pe++){let ue=te+1+pe,ve=te+1+(pe+1)%4;e.face(ue,ve,xe,void 0,!1),e.face(ve,ue,te,void 0,!1)}}}function m(b,g,s){let[x,w,M]=g,T=Math.atan2(M,x),z=he(b.x+x,w,b.z+M),R=ca(b,b.clone().add(he(.065*x,.104,.017)),z.clone().add(he(-.36*x,.027,-.26*M)),z);f(R,.004,.0021,5,s);for(let A=0;A<6;A++){let H=A*2.4+s,D=A>>1,k=.387+.227*D+.037*(A%2),_=.113+.023*qe(H)-.009*D,L=.052-.011*D+.038*ke(4*H),B=T+(A%2?1:-1)*(.765+.481*qe(H)+.26*D)+.298*ke(s);p(R(k),B,_,_*(.287+.059*qe(3*H)),L,H)}p(z,T+.132*ke(s),.097+.028*ke(s*8),.03,.016+.027*qe(s),s)}function y(b){for(let{x:s,z:x,seed:w,shoots:M,heads:T,buds:z}of b){i.push(e.mark());let R=he(zn+s,.541,x),A=ca(R,he(R.x,.584,x+.011),he(R.x-.025*ke(w),.617,x),he(R.x+.025*qe(w),.655,x+.026));f(A,.0061,.0042,5,w);for(let H=0;H<M.length;H++){let D=w+H*.896,k=R.clone().add(he(.043*qe(D*3),0,.048*ke(D)));m(k,M[H],D)}for(let H=0;H<z.length;H++)c([...z[H],5,1.18],A(.46+H*.16),w+2.35+H);for(let H=0;H<T.length;H++)c(T[H],A(.52+.148*H),w+.91*H)}for(let s=0;s<8;s++){let x=s*2.48+(b===bc?.9:1.8),w=he(zn-.397+.112*s,.548,.969+.019*ke(x)),M=w.clone().add(he(.026*qe(x),.097+.025*ke(x*23),.051)),T=ca(w,w.clone().add(he(0,.059,.01)),M.clone().add(he(.021,0,-.03)),M);f(T,.0029,.0023,4,x);for(let z=0;z<5;z++){let R=x+z*2.379;p(T(.641+.089*z),1.57+2.49*qe(R),.096+.022*ke(R),.032,.017+.013*qe(R*3),R,!0)}}i.push(e.mark());let g=b===bc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[s,x,w,M]of g){let T=he(zn+s,.548,.951),z=he(T.x+.332*w,.623,1.094),R=ca(T,T.clone().add(he(.014,.151,.061)),z.clone().add(he(-.005,.046,0)),z),A=he(T.x+w,x,1.104+.021*qe(M)),H=ca(z,z.clone().add(he(.017,.48*(x-.623),.021)),A.clone().add(he(.035*ke(M),.031,.013)),A);f(R,.003,.0026,6,M),f(H,.0026,.0013,6,M);for(let k=0;k<3;k++){let _=M+2.4*k;p(R(.31+.189*k),1.57+ke(_),.094+.019*ke(_),.033,.006+.026*qe(_),_)}let D=Math.ceil((.66-x)*29);for(let k=0;k<=D;k++){let _=k/D,L=H(_),B=M+3.71*k,C=(.054+.014*qe(B))*(1-.32*_),P=k===D?.21*ke(B):(k%2?1:-1)*(.794+.35*ke(B)),F=-.143+.63*qe(B*3);e.grid(5,4,(U,X)=>{let re=2*U-1,J=re*.413*C*ke(so*(.005+.99*X))**.66*(1.36-.767*X),j=C*X-.29*_i(J),Q=he(L.x+ke(P)*j+qe(P)*J,L.y-qe(P)*j+ke(P)*J,L.z+.28*C*ke(so*X)+.24*_i(J)+F*J+.25*j),ae=k>=D-2?10795347:qe(B)>.49?7442767:6133577;h(Q,a(1654311,ae,.36+.63*X),.834-.197*re+.127*ke(B*7),re,X,42,B)},[4,3])}}Au(e,h,a)}y(bc),d=5.838-zn,u=.043,y(tv);let v=e.finish("Kitchen wildflowers"),E=v.geometry,S=new Int8Array(4*E.attributes.position.count);S.set(n,i[1].vertex*4);for(let b=0;b<t.length;b+=5)S.set([Math.round(127*t[b+1]),Math.round(127*Math.min(1,t[b+2])),t[b+3],Math.round(125*ke(t[b+4]*19.3))],t[b]*4);return E.setAttribute("floret",new Z1(S,4,!0)),ov(v,i,e.mark()),v}function ov(e,t,n){let o=e.geometry,r=o.attributes.position,i=he(0,0,0),a=new _e,l=new Xt;for(let s=0;s<t.length;s++){let x=t[s],w=(t[s+1]??n).vertex;x.box=new et;for(let M=x.vertex;M<w;M++)x.box.expandByPoint(i.fromBufferAttribute(r,M));x.box.expandByScalar(.195),x.wide=x.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let s=e.userData.lod;s.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(s.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:h}=e.userData.lod,f=t[1].near-t[1].far,p=new we(new u.array.constructor(h.count+f),1);p.array.set(u.array.subarray(0,t[1].near)),p.array.set(h.array.subarray(t[1].far),t[1].near);for(let s of[...t,n])s.mixed=s.far?s.far+f:0;let c=he(zn,.705,.924),m=he(5.838,.662,.924),y=he(0,0,0),v=!1,E=!1,S=null,b=he(4.666,1.216,-8.097),g=(s,x)=>i.copy(s).applyMatrix4(e.matrixWorld).distanceToSquared(y)>x*x;e.onBeforeRender=(s,x,w)=>{if(o.drawRange.start||o.drawRange.count!==1/0||w.isArrayCamera||o.index!==u&&o.index!==h)return;let M=o.index===u?"near":"far";y.setFromMatrixPosition(w.matrixWorld),M==="near"&&g(c,6)&&g(m,6)&&(M=g(b,6)?"far":"mixed",o.setIndex(M==="far"?h:p),E=!0),a.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let T=0,z=t.length;S||=es(new _e);let R=!e.userData.seenThrough?.()&&S.from(i.copy(y).applyMatrix4(a.copy(e.matrixWorld).invert())),A=D=>!l.intersectsBox(D.box)||R&&S.self.hides(D.wide);for(;T<z&&A(t[T]);)T++;for(;z>T+1&&A(t[z-1]);)z--;if(!T&&z===t.length)return;let H=(t[T]??n)[M];o.setDrawRange(H,(t[z]??n)[M]-H),v=!0},e.onAfterRender=()=>{E&&o.setIndex(u),E=!1,v&&o.setDrawRange(0,1/0),v=!1}}function Du(e){e.uniforms.uGardenBrush=Wo(),e.uniforms.uTimber=Qn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=vi+Jn+`varying vec4 vFloret;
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
    }`)}var{sin:Ce,cos:yt,abs:nv,PI:br}=Math,ts={x:1.466,y:2.511,z:-8.026,pitch:.36},rv=[.12,.42,.68,.88,.99,1,.86,.4],av=[.1,.42,.74,.93,.97,.78,.46,.02];function Bu(e,t,n,o,r,i,a,l,d,u=!1){let h=u?rv:av,f=h.length-1;e.grid(f,4,(p,c,m,y)=>{let v=2*p-1,E=Math.abs(v),S=u?0:.05*Ce(c*23+d)+.04*Ce(c*37+v*2),b=h[y]*(1+S*E),g=c*c*c,s=u?c+g*(.05*E-.075*(1-E)**2+.02*Ce(v*7+d)):c-.03*E*c,x=u?(.52*v*v*b+c*c)*.64+g*(.1*Ce(v*4+d)-.16*E*E)+.06*Ce(d*3)*v:(.3*E*b+c*c)*.64+.1*E*Ce(c*15+d+v*2)*b,w=n.clone().addScaledVector(o,s).addScaledVector(r,v*b).addScaledVector(i,x);t(e.point(w,Ai(a,l,c),(u?.98+.05*v:1.04-.09*v-.05*E)*(.78+.3*c)),v,c,u?85:42,d)},[4,u?5:4])}var sv=new Oe,iv=new Oe,Ai=(e,t,n)=>sv.set(e).lerp(iv.set(t),Math.min(1,n*1.55)),Hu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function cv(e,t,n,o,r,i,a,l,d,u){e.grid(Hu.length-1,2,(h,f,p,c)=>{let[m,y]=Hu[c],v=2*h-1,E=p===1?Math.max(0,m):m,S=.2*Ce(br*Math.max(0,m))-.17*m*m,b=n.clone().addScaledVector(r,a*E).addScaledVector(o,a*y*v).addScaledVector(i,a*(S-.24*y*Math.abs(v)));t(e.point(b,Ai(l,d,.18+.62*y*Math.abs(v)+.3*Math.max(0,m)),(p===1?1.26:.88+.14*v)*(.86+.12*yt(u*5))),v,Math.max(0,m),42,u)},[2,3])}function lv(e,t,n,o,r,i,a,l=5){let d=o.clone().normalize(),u=he(0,1,0).cross(d).normalize(),h=d.clone().cross(u);for(let p=0;p<l;p++){let c=Ze*p/l+a,m=r*(l===5?.54:.31),y=u.clone().multiplyScalar(yt(c)).addScaledVector(h,Ce(c)).multiplyScalar(r*(1+.13*Ce(p*13+a))),v=h.clone().multiplyScalar(yt(c)*m).addScaledVector(u,-Ce(c)*m);Bu(e,t,n,y,v,d.clone().multiplyScalar(r*(.39+.26*yt(5*p+a))),...i,a+p*2.4,!0)}let f=(p,c,m)=>n.clone().addScaledVector(d,r*c).addScaledVector(u,r*m*yt(p)).addScaledVector(h,r*m*Ce(p));e.grid(3,8,(p,c)=>{let m=p*Ze;t(e.point(f(m,.02+.17*Ce(br*.5*c),.19*yt(br*.5*c)),Ai(10115614,15905340,c),.78+.36*c+.1*Ce(m)),2*p-1,c,127,a)},[2,3]);for(let p=0;p<11;p++){let c=p*Ze/11+a,m=.17+.05*Ce(p*7),y=.27+.04*yt(p*5+a),v=e.point(f(c,m-.03,y-.045),14257954,.9),E=e.point(f(c-.13,m+.02,y),16764764,1),S=e.point(f(c+.13,m+.02,y),15773754,1),b=e.point(f(c,m+.05,y+.045),16770442,1.1);e.face(v,E,S,b,!1)}}function Cu(){let e=Za({lod:!0}),t=[],n=(a,l,d,u,h)=>t.push(a,l,d,u,h),o=[14268539,16773589],r=[12546915,15314325],i=1.09;e.grid(3,24,(a,l)=>{n(e.point(he(3.71+1.91*a,i+.007*Ce(br*l)+.0035*Ce(41*a+4*l)+.003*yt(29*l+23*a),-8.178+.332*l),Ai(4140828,5915949,l),.62+.17*Ce(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,d,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=he(a,1.137,-8.051+.034*Ce(u)),p=he(a,i-.004,f.z);for(let c=0;c<18;c++){let m=u+c*2.4,y=.095+.07*(.5+.5*Ce(c*4+u)),v=he(y*Ce(m)+d*.5,l*(.48+.48*yt(c*3.7))+.055,y*yt(m)-.042),E=f.clone().addScaledVector(v,.31);e.tube(p,E,.0038,.0024,6844732,4,!1);let S=.029+.012*(.5+.5*Ce(c*2.3+u));Bu(e,n,E,v,he(S*yt(m),.012*Ce(c),-S*Ce(m)),he(.002,-.105,-.029),c%3?4807993:4875079,c%3?9281112:9218677,m)}for(let c of h){let m=f.clone().add(he(d*.36+.055*yt(c),.141,-.06+.033*Ce(c))),y=m.clone().add(he(.073*Ce(c)+d,l+.053*yt(4*c),-.084+.063*yt(c)));e.tube(p,m,.004,.003,7963731,5,!1),e.tube(m,y,.003,.002,9543773,5,!1),hf(e,m,c,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;lv(e,n,y,he(.72*Ce(c),.61+.44*Ce(3*c),-.87),.037+.011*yt(7*c),v?r:o,c,v?5:8)}}for(let[a,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=p=>he(a+d*p+.024*Ce(p*6+a*4),1.205+.035*Ce(br*Math.min(1,p*5))-l*p,-8.185-.095*Math.min(1,p*5)-.012*Ce(p*7+a*9)),f=h(0);e.tube(he(a-.01,i-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let p=1;p<=u;p++){let c=p/u,m=h(c),y=p*2.4+a*31,v=p%2?1:-1;e.tube(f,m,.0034-.0016*c,.0032-.0018*c,7039551,4,!1);let E=(.066-.026*c)*(1+.16*Ce(y)),S=v*(.62+.34*Ce(y*1.7))*(1-.45*(p===u)),b=he(yt(S),-Ce(S),.16*Ce(y*2.3)).normalize(),g=he(.25*v*yt(y),.34+.16*Ce(y*3),-1).normalize(),s=g.clone().cross(b).normalize();s.y>0&&s.negate();let x=m.clone().addScaledVector(b,v*(.026-.012*c)).add(he(0,.006,-.012-.006*Ce(y)));cv(e,n,x,b,s,g,E,c>.8?6586943:p%2?2902581:4088640,c>.8?11846760:p%2?6061385:9415004,y),f=m}}return Lu(e,t)}var Sc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Pu(){let e=Za({lod:!0}),t=5260085,n=8743241;function o(a,l,d,u,h,f,p,c=0){let m=[];for(let v of[-1,1])for(let E of[-1,1])for(let S of[-1,1]){let b=E*h*.5,g=S*f*.5;m.push(he(a+v*u*.5,l+b*yt(c)-g*Ce(c),d+g*yt(c)+b*Ce(c)))}function y(v,E,S,b,g){let s=e.point(m[v],p,g),x=e.point(m[E],p,g);e.face(s,x,e.point(m[S],p,g),e.point(m[b],p,g))}y(0,2,4,6,1),y(1,5,3,7,.68),y(0,1,2,3,.61),y(4,6,5,7,.84),y(2,3,6,7,1.23),y(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let l of[-1,1]){let d=a+l*.857,u=2.815+.011*Ce(6*d);for(let h=0;h<5;h++){let f=h*13+d,p=d+(h-2)*.099,c=u+.009*yt(f*4),m=1.277+.012*Ce(f*7);o(p,c+m*.5,-7.854,.097,m,.061,r[(h+(l===1?2:0))%5]);for(let y=0;y<7;y++){let v=p+.043*Ce(7*y+f),E=c+(y%2?1.276:0),S=(y%2?-1:1)*(.062+.057*Ce(3*y+f)),b=-7.8856,g=e.point(he(v-.008,E,b),11442037),s=e.point(he(v+.006,E,b),11836280);e.face(g,s,e.point(he(v+.003,E+S,b),9011560))}}for(let h of[.19,1.071]){let f=u+h;o(d,f,-7.901,.5,.079,.039,7633766),o(d,f+.038,-7.926,.5,.009,.009,10921346),o(d-l*.117,f,-7.926,.31,.028,.011,t),e.tube(he(d-l*.267,f-.038,-7.92),he(d-l*.267,f+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(d-l*p,f,-7.935,.01,.01,.005,10059869,0,4)}}let i=ts.x;for(let a of[-1,1]){let l=i+.643*a;o(l,2.33,-7.837,.063,.394,.081,6902584),o(l,2.449,-8.046,.058,.062,.47,8020550,-ts.pitch),o(l,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let l=i+(a-4.5)*.165,d=.011*yt(a*1.35)-.016*Ce(a*br/9);o(l,ts.y+d*.4,ts.z,.163,.044,.598+.016*Ce(a*3),[8744275,9599835,9008734][a%3],-ts.pitch)}o(i,2.373,-8.289,1.683,.079,.054,7757896),o(i,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Sc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,u=[];for(let h=0;h<=l;h++){let f=h/l*br/2,p=.232,c=.594+p*Ce(f),m=-7.826-.25*(1-yt(f)),y=he(0,.25*Ce(f),p*yt(f)).normalize(),v=.019+.007*nv(2*h/l-1);u.push([-1,1].map(E=>[-1,1].map(S=>he(a+S*d,c+E*v*y.y,m+E*v*y.z))))}for(let h=0;h<l;h++){let[f,p]=[u[h],u[h+1]],c=6440757,m=.62+.4*h/l,y=(v,E,S,b,g)=>e.face(e.point(v,c,g),e.point(E,c,g),e.point(S,c,g),e.point(b,c,g));y(f[0][0],f[0][1],p[0][0],p[0][1],1.25-m*.5),y(f[1][1],f[1][0],p[1][1],p[1][0],m),y(f[0][1],f[1][1],p[0][1],p[1][1],.88),y(f[1][0],f[0][0],p[1][0],p[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Li=1e-4,Tn=48;function Fu(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),i=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((d,u)=>{r[d]=l,i[d]=u})),t.forEach(({ids:a,at:l},d)=>{let u=a.map(l),h=0,f=0;for(let[x,w]of u)h=Math.max(h,x),f=Math.max(f,w);let p=new Float32Array(Tn).fill(-1),c=new Float32Array(Tn).fill(9),m=new Float32Array(Tn).fill(-9),y=(x,w)=>Math.min(Tn-1,Math.max(0,Math.floor(x/w*Tn))),v=(x,w)=>{let M=y(x,h),T=y(w,f);p[M]=Math.max(p[M],w),c[T]=Math.min(c[T],x),m[T]=Math.max(m[T],x)};for(let[x,w]of u)v(x,w);for(let x=0;x<n.length;x++){let w=n[x],M=n[x%3===2?x-2:x+1];if(w>M||r[w]!==d||r[M]!==d)continue;let[T,z]=u[i[w]],[R,A]=u[i[M]],H=Math.ceil(2*Tn*Math.max(Math.abs(R-T)/h,Math.abs(A-z)/f));for(let D=1;D<H;D++)v(T+(R-T)*D/H,z+(A-z)*D/H)}let E=x=>x.map((w,M)=>{let T=[x[M-1],w,x[M+1]].filter(z=>z!==void 0&&Math.abs(z-w)<.03);return T.reduce((z,R)=>z+R,0)/T.length}),S=E(p),b=E(c),g=E(m),s=(x,w,M)=>{let T=Math.min(Tn-1,Math.max(0,w/M*Tn-.5)),z=Math.floor(T),R=Math.min(Tn-1,z+1);return Math.abs(x[z]-x[R])>.05?x[y(w,M)]:x[z]+(x[R]-x[z])*(T-z)};u.forEach(([x,w],M)=>{let T=Math.max(0,Math.min(s(S,x,h)-w,x-s(b,w,f),s(g,w,f)-x)),z=a[M]*4;o[z]=x/Li,o[z+1]=w/Li,o[z+2]=T/Li,o[z+3]=d+2})}),o}var fv=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${xf}
vec3 washed(vec4 q) {
  if (q.w < 1.5) return linePosts(vec3(.325, .250, .130), q.xyz);
  float own = floor(q.w + .5);
  vec2 p = q.xy; float hem = q.z, px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;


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
  return clamp(k, 0., 1.);
}
`;function Wu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Li}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+fv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Sr,cos:la,PI:qu,min:Mr,max:ua,abs:fa,hypot:Nu,asin:uv,floor:dv}=Math,Mc=qu*2,Ec=(e,t,n)=>{let o=Mr(1,ua(0,(n-e)/(t-e)));return o*o*(3-2*o)},Ut={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},mv=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Di=e=>{let t=Mr(21.9999,ua(0,(e+2.75)/.25)),n=dv(t),o=t-n,r=u=>mv[Mr(22,ua(0,u))],[i,a,l,d]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(l-i+o*(2*i-5*a+4*l-d+o*(3*(a-l)+d-i)))},zc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],kn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},pv=(e,t,n)=>{let o=e-Ut.mid[0],r=n-Ut.mid[1],i=o*Ut.along[0]+r*Ut.along[1];return[i,o*Ut.across[0]+r*Ut.across[1]-Ut.off,t-Di(i)]},Hi=(e,t,n)=>[Ut.mid[0]+e*Ut.along[0]+(t+Ut.off)*Ut.across[0],n+Di(e),Ut.mid[1]+e*Ut.along[1]+(t+Ut.off)*Ut.across[1]];function Gu(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),i=[];for(let a=0;a<o;a++){let[l,d,u]=pv(n.getX(a),n.getY(a),n.getZ(a));if(fa(l)>2.6||u<-.2||u>.075||fa(d)>.11)continue;let h=zc[0];for(let v of zc)fa(v[0]-l)<fa(h[0]-l)&&(h=v);let f=fa(l-h[0]),p=t(a),c=l>2.262||l<-2.475,m=(!p||c)&&Nu(d,u)<(c?.024:.0175),y=!p&&f<.034&&u>.004;if(m||y){r[a]=1;let v=Mr(1,.0028/ua(1e-4,Nu(d,u))),E=f<(c?.3:.17)?h[0]+Math.sign(l-h[0])*Mr(f,.016):l;n.setXYZ(a,...Hi(E,d*v,u*v))}else{let v=(1-Ec(.013,.062,f))*(1-Ec(-.08,-.165,u));if(v>0){let E=ua(-kn.nip,Mr(kn.nip,d*.16));n.setXYZ(a,...Hi(l,d+(E-d)*v,u))}}!p&&f<(fa(l)>2.45?.07:.3)&&i.push(a)}return n.needsUpdate=!0,{strays:i,gone:r,thin:a=>{let l=a.array,d=[];for(let u=0;u<l.length;u+=3)r[l[u]]&&r[l[u+1]]&&r[l[u+2]]||d.push(l[u],l[u+1],l[u+2]);return new we(new l.constructor(d),1)}}}var Ou=0,Iu=1,hv=2,vv=3;function xv(){let e=Yr(),t=kn.r,n=a=>{let l=a?14:6;zc.forEach(([h,f,p],c)=>{e.id=c;let m=1+.05*Sr(c*5.1),y=la(f),v=Sr(f),E=la(p),S=Sr(p);e.shift=([s,x,w])=>{let M=s*y-w*v,T=s*v+w*y;return Hi(h+M,x*E-T*S,x*S+T*E+Di(h)-Di(h+M))};let b=kn.head*m,g=a?[[b,1e-4],[b-6e-4,.004],[b-.0024,.0073],[b-.0054,.0094],[b-.0086,.0098],[b-.0118,.0088],[b-.0142,.007],[b-.0162,.0064],[b-.0184,.0067],[b-.022,.008],[.019,t],[.015,t],[kn.crotch,t]]:[[b,1e-4],[b-.004,.0088],[b-.01,.0096],[b-.016,.0064],[kn.crotch,t]];e.net(g.length-1,l,(s,x,w,M)=>{let[T,z]=g[M],R=s*Mc;e.put([z*la(R),z*Sr(R),T],s,T,Ou)}),a&&e.net(3,l,(s,x,w,M)=>{let T=s*Mc,z=t+[2e-4,.001,.001,2e-4][M];e.put([z*la(T),z*Sr(T),[.0108,.011,.0182,.0184][M]],s,M/3,hv)});for(let s of[-1,1]){let x=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],w=(M,T)=>{let z=kn.crotch+(kn.foot*m-kn.crotch)*M,R=t*(1-.1*M)*(M>.9?Math.sqrt(ua(.1,1-((M-.9)/.108)**2)):1),A=.004+.003*Ec(.55,1,M),H=uv(Mr(.94,.003/R)),D=H+(qu-2*H)*T;return[R*la(D),s*(A+R*Sr(D)-.003),z]};e.net(x.length-1,a?10:4,(M,T,z,R)=>e.put(w(x[R],M),.5+s*(.05+.4*M),w(x[R],M)[2],Ou)),e.net(x.length-1,1,(M,T,z,R)=>e.put(w(x[R],M),M,w(x[R],M)[2],Iu)),a&&e.net(1,10,(M,T)=>{let z=w(1,M),R=w(1,.5);e.put(T?[0,(z[1]+R[1])/2,z[2]-8e-4]:z,M,T,Iu)})}}),e.shift=h=>h,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(h,f)=>{let p=Ut.end*(2*f-1),c=h*Mc;e.put(Hi(p,Ut.r*la(c),Ut.r*Sr(c)),h,p,vv)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new we(i.slice(0,o),1),far:new we(i.slice(o),1)}}var gv=`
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
`;function Vu(e){let{geometry:t,near:n,far:o}=xv(),r=new gt({side:je,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{i.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+gv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let l=new Ae(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Bi=.5,or=8;function yv(e,t,n){let[o,r,i]=t,a=Array.from({length:Math.ceil((n-r)/Bi)},()=>[]);for(let f=0;f<e.count;f++){let p=e.getY(f);if(p<=r||p>=n)continue;let c=e.getX(f),m=e.getZ(f);Math.hypot(c-o,m-i)<4&&a[Math.floor((p-r)/Bi)]?.push(c,m)}let l=[],d=o,u=i,h=1;return a.forEach((f,p)=>{for(let c=0;c<4;c++){let m=[];for(let E=0;E<f.length;E+=2)Math.hypot(f[E]-d,f[E+1]-u)<h*1.45+.08&&m.push(f[E],f[E+1]);if(m.length<16)return;let y=E=>{let S=m.filter((b,g)=>g%2===E).sort((b,g)=>b-g);return(S[Math.floor(S.length*.03)]+S[Math.floor(S.length*.97)])/2};d=y(0),u=y(1);let v=[];for(let E=0;E<m.length;E+=2)v.push(Math.hypot(m[E]-d,m[E+1]-u));h=v.sort((E,S)=>E-S)[v.length>>1]}l.push([d,r+(p+.5)*Bi,u,h])}),l}function Uu(e,t,n){let o=yv(e,t,n);if(o.length<4)return null;let[r,i]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([i[0],i[1]+Bi,i[2],i[3]*.8]);let a=[],l=[];return o.forEach(([d,u,h,f],p)=>{for(let c=0;c<or;c++){let m=c/or*Math.PI*2;if(a.push(d+f*Math.cos(m),u,h+f*Math.sin(m)),!p)continue;let y=(p-1)*or+c,v=(p-1)*or+(c+1)%or;l.push(y,y+or,v,v,y+or,v+or)}}),ju("Trunk shade",a,l)}function $u({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:h}of e){let{nx:f,ny:p}=u,c=n.length/3,m=new Set;for(let{id:y,keys:v,blend:E}of h)r.add(y),E>.3&&m.add(v[0]);n.push(...u.rest);for(let y=0;y<p-1;y++)for(let v=0;v<f-1;v++){let E=y*f+v;m.has(E)&&o.push(c+E,c+E+f,c+E+1,c+E+1,c+E+f,c+E+f+1)}}let i=t.length/3,a=[[],[]],l=1/0,d=-1/0;for(let u=0;u<i;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<i;u++){let h=t[u*3];!r.has(u)&&(h-l<.16||d-h<.16)&&a[h-l<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let h=S=>{let b=u.map(g=>t[g*3+S]).sort((g,s)=>g-s);return[b[Math.floor(b.length*.05)],b[Math.floor(b.length*.95)],b[0],b[b.length-1]]},[f,p]=h(0),[,,c,m]=h(1),[y,v]=h(2),E=n.length/3;for(let S of[c,m])n.push(f,S,y,p,S,y,p,S,v,f,S,v);for(let S=0;S<4;S++){let b=(S+1)%4;o.push(E+S,E+S+4,E+b,E+b,E+S+4,E+b+4)}o.push(E+4,E+7,E+5,E+5,E+7,E+6)}return ju("Laundry shade",n,o)}function ju(e,t,n){let o=new Ve;o.setAttribute("position",new Ge(t,3)),o.setIndex(n);let r=new Ae(o,new gt({colorWrite:!1,depthWrite:!1,side:je}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Ku(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Xu=`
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
`;var Yu=`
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
`;var os={tile:{value:null},on:{value:0}},wv=`
const vec2 N = vec2(12., 4.), SIZE = vec2(1.05, 2.1);

vec2 ropes(vec2 uv, vec2 n, float seed) {
  vec2 q = uv * n, c = floor(q), S = n / SIZE, near = vec2(0.), at = vec2(0.); float d = 9., m = 9., all = 9.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q; float l = dot(r, r); if (l < d) { d = l; near = r; at = mod(o, n); } }
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 h = h4(mod(o, n) + seed); vec2 r = o + .5 + (h.xy - .5) * vec2(.72, .95) - q, a = r - near; if (dot(a, a) < .0001) continue; vec2 g = a * S; float l = length(g), e = dot(.5 * (r + near), a) / l; all = min(all, e); m = min(m, e + .07 * (1. - smoothstep(.62, .94, abs(g.x) / l))); }
  return vec2(m, (h4(at + seed + 7.).x - .5) * smoothstep(.0, .030, all));
}
vec2 bark(vec2 uv) {
  #define R(p, a, b, s) (n1((p) * vec2(a, b), vec2(a, b), s) - .5)

  vec2 w = uv + vec2(.115, .0) * R(uv, 2., 3., 301.) + vec2(.052, .012) * R(uv, 5., 8., 307.) + vec2(.0100, .0) * R(uv, 17., 22., 311.);
  float hair = R(w, 96., 6., 331.), stroke = R(w, 34., 3., 333.), broad = .64 * R(w, 19., 4., 335.) + .36 * R(w, 37., 9., 337.);
  vec2 big = ropes(w, N, 341.), small = ropes(w + vec2(.003, .0) * hair, vec2(29., 7.), 353.);

  float open = smoothstep(-.34, .06, R(uv, 7., 7., 317.)), part = smoothstep(.02, .22, R(uv, 9., 6., 321.));
  float body = 1. - exp(-max(big.x + .0035 * stroke, 0.) / mix(.012, .040, open * smoothstep(-.3, .3, R(uv, 4., 5., 325.)))), strand = 1. - exp(-max(small.x + .0020 * hair, 0.) / .0130);

  vec2 M = vec2(17., 26.), q = w * M + vec2(.0, .8 * broad), c = floor(q); float mark = 0.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, M) + 371.); if (g.x > .07) continue; vec2 r = q - o - .5 - .5 * (g.yz - .5); r.y += (g.w - .5) * .8 * r.x;
    mark = max(mark, (1. - smoothstep(.10, .62, abs(r.x))) * (1. - smoothstep(.02, .15, abs(r.y)))); }
  mark *= smoothstep(.45, .8, body);
  float h = (.82 - .34 * smoothstep(.02, -.16, broad)) * body + .17 * (strand - .9) * part * smoothstep(.2, .7, body) + .10 * stroke * body + .02 * hair * body - .12 * mark;
  return vec2(h + .05, clamp(.5 + .34 * big.y + .26 * small.y * part + .26 * stroke + 1.30 * broad + .05 * hair - .10 * mark, 0., 1.));
}

vec4 paint(vec2 uv) { vec2 h = bark(uv); float q = clamp(h.x, 0., 1.) * 255.; return vec4(floor(q) / 255., fract(q), h.y, 1.); }
`,bv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function Zu(e,t){let n=Qr(e,wv,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=Qr(e,bv,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),os.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),os.on.value=1}var Qu=`
uniform sampler2D uBarkTile; uniform float uBarkOn; float barkRise = 1.;
vec4 barkSkin(vec3 p, vec3 px, vec3 py, vec3 n, vec3 look, vec3 sun, float lit, float own, float away) {
  float bend = max(p.y - 4.55, 0.); bend = bend * bend / (bend + .55); vec2 d = p.xz - (own > .5 ? vec2(36., 0.) : vec2(29.366 + .1173 * p.y + .5557 * bend, -3.074 - .0151 * p.y + .1805 * bend));
  float r = max(length(d), .02), low = own > .5 ? 0. : 1. - smoothstep(1.5, 2.5, p.y), turns = own > .5 ? 1. : 2.; vec2 R = d / r, T = vec2(-R.y, R.x), scale = vec2(turns / (6.2831853 * r), 1. / 2.1);
  vec2 at = vec2(turns * atan(d.y, d.x) / 6.2831853 + .035 * p.y, (p.y - low * (r - .36)) / 2.1), gx = scale * vec2(dot(T, px.xz), px.y - low * dot(R, px.xz)), gy = scale * vec2(dot(T, py.xz), py.y - low * dot(R, py.xz));
  vec3 t3 = vec3(T.x, 0., T.y), up = normalize(cross(t3, n) + vec3(0., .0001, 0.));

  if (uShLite < .5) { vec2 slant = clamp(vec2(dot(look, t3), dot(look, up)) / max(-dot(look, n), .35), -1.6, 1.6) * .016 * smoothstep(.06, .40, -dot(look, n)); at += scale * slant * (.62 - textureLod(uBarkTile, at, max(3.2, log2(1024. * max(length(gx), length(gy))) + 1.5)).b); }
  bool lite = uShLite > .5; float out_ = low * (lite ? smoothstep(.49, .55, r) : smoothstep(.50, .57, r));
  vec4 s = out_ < 1. ? textureGrad(uBarkTile, at, gx, gy) : vec4(.5); vec2 rise = (s.rg - .5) * 4.; vec3 G = t3 * rise.x + up * rise.y;
  if (out_ > 0.) {
    float flank = lite ? smoothstep(.54, .60, abs(dot(n, t3))) * smoothstep(.74, .80, r) : smoothstep(.42, .72, abs(dot(n, t3))) * smoothstep(.62, .92, r);
    vec4 a = flank < 1. ? textureGrad(uBarkTile, at * vec2(3., .7) + vec2(.37, .11), gx * vec2(3., .7), gy * vec2(3., .7)) : vec4(.5); vec3 g = t3 * (a.r - .5) * 4. + up * (a.g - .5) * 4.;
    if (flank > 0.) { vec4 b = textureGrad(uBarkTile, vec2(p.y / 1.05, -r / 2.1) + .53, vec2(px.y / 1.05, -dot(R, px.xz) / 2.1), vec2(py.y / 1.05, -dot(R, py.xz) / 2.1)); vec3 k = vec3(0., 1., 0.) * (b.r - .5) * 4. - vec3(R.x, 0., R.y) * (b.g - .5) * 4.; a = mix(a, b, flank); g = mix(g, k, flank); }
    s = mix(s, a, out_); G = mix(G, g, out_);
  }

  float near = 1. - .38 * smoothstep(2.4, 6., away), h = s.b, deep = (1. - smoothstep(.14, .52, h)) * near, sway = lite ? .5 + .20 * sin(5.1 * p.x + 1.7 * p.y) + .20 * sin(4.3 * p.z - 1.3 * p.y) : mossNoise(p * vec3(2.1, .7, 2.1) + 3.);
  float rake = -dot(G, mix(vec3(.12, .30, .10) + .35 * t3, sun * 1.1 + vec3(0., .08, 0.), lit)) * near, warm = smoothstep(.06, .22, rake + .22 * (s.a - .5)), cool = smoothstep(.06, .30, -rake - .22 * (s.a - .5));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.376, .256, .152), smoothstep(.46, .56, s.a + .16 * (sway - .5))); c = mix(c, vec3(.118, .074, .056), .80 * (1. - smoothstep(.29, .40, s.a + .16 * (sway - .5)))); c *= mix(vec3(.94, .97, 1.07), vec3(1.07, 1.01, .92), smoothstep(.3, .7, sway));
  c *= mix(vec3(1.), mix(vec3(1.14, 1.12, 1.10), vec3(1.38, 1.25, 1.03), lit), warm); c *= mix(vec3(1.), mix(vec3(.66, .63, .70), vec3(.56, .48, .48), lit), cool);
  c = mix(c, vec3(.080, .050, .048), .92 * deep) * (1. - .40 * near * (1. - smoothstep(.04, .26, h))); barkRise = (1. + .20 * warm - .22 * cool) * (1. - .40 * deep);
  c += vec3(.016, .030, .005) * (1. - smoothstep(1.2, 3.1, p.y)) * (1. - own) * (1. - .55 * lit) * (1. - .6 * deep);
  return vec4(c, deep);
}
`;var ns={tile:{value:null},on:{value:0}},Sv=`
const vec2 N = vec2(7., 9.);
vec4 coat(vec2 uv) {
  vec2 at = uv + .030 * (vec2(n1(uv * 9., vec2(9.), 445.), n1(uv * 9., vec2(9.), 447.)) - .5) + .0045 * (vec2(n1(uv * 41., vec2(41.), 455.), n1(uv * 41., vec2(41.), 457.)) - .5), q = at * N, c = floor(q);
  float h = 1. + 1.4 * n1(uv * vec2(3., 4.), vec2(3., 4.), 401.), tone = .5, warm = .5;
  for (int k = 0; k < 4; k++) for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, N) + 411.); if (int(g.x * 4.) != k) continue; vec4 r = h4(mod(o, N) + 431.);
    vec2 d = (q - o - .5 - .6 * (g.yz - .5)) * 3. / N; float a = .22 + (g.w - .5) * .80, s = sin(a), t = cos(a); d = vec2(d.x * t + d.y * s, d.y * t - d.x * s); float drag = .6 * n1(vec2(d.x * 1.6 + 9. * r.x, d.y * 17. + 31. * r.y), vec2(997.), 463.) + .4 * n1(vec2(d.x * 3.1 + 7. * r.z, d.y * 61. + 17. * r.x), vec2(997.), 465.) - .5; d /= vec2(.25 + .11 * r.x, .16 + .07 * r.y);
    float l = pow(pow(abs(d.x), 4.) + pow(abs(d.y), 4.), .25), soft = mix(.62, .13, smoothstep(-.5, .7, d.y * (r.z > .3 ? 1. : -1.))), in_ = 1. - smoothstep(1. - soft, 1.03, l + (.12 + .42 * smoothstep(.3, .9, abs(d.x))) * drag);
    if (in_ <= 0.) continue;
    h = mix(h, 1. + .28 * float(k) + .3 * r.w + .5 * d.y, in_); tone = mix(tone, .5 + .80 * (sqrt(r.y) - .66) + .14 * d.y + .46 * drag, in_ * .74); warm = mix(warm, .5 + .95 * (r.w - .5) + .16 * drag, in_ * .85);
  }
  float tooth = .5 * n1(at * vec2(181., 211.), vec2(181., 211.), 441.) + .5 * n1(at * vec2(71., 97.), vec2(71., 97.), 443.) - .5; return vec4(h + .07 * tooth, clamp(tone + .30 * tooth, 0., 1.), clamp(warm, 0., 1.), 1.);
}
vec4 paint(vec2 uv) { vec4 a = coat(uv); float h = clamp(a.x / 5., 0., 1.) * 255.; return vec4(floor(h) / 255., fract(h), a.y, a.z); }
`,Mv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Ju(e,t){let n=Qr(e,Sv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=Qr(e,Mv,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ns.tile.value=r.paint().texture,o.dispose(),ns.on.value=1}function ed(e,t,n=0){let o=new Int32Array(t*t),r=o.length,i=0,a=0,l=0;for(;l<r;){for(;a<24;)i|=(e[n++]|0)<<24-a,a+=8;let d=i>>>28,u=l+16<r?l+16:r;for(i<<=4,a-=4;l<u;l++){let h=0,f;for(;a<24;)i|=(e[n++]|0)<<24-a,a+=8;for(;(f=Math.clz32(~i))>=a;)for(h+=a,i=a=0;a<24;)i|=(e[n++]|0)<<24-a,a+=8;for(h+=f,i=i<<f<<1,a-=f+1;a<24;)i|=(e[n++]|0)<<24-a,a+=8;let p=d?h<<d|i>>>32-d:h;i<<=d,a-=d;let c=l%t;o[l]=(p&1?-(p+1>>1):p>>1)+(l<t?c?o[l-1]:0:c?o[l-1]+o[l-t]-o[l-t-1]:o[l-t])}}return o}function td(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=ed(o,n.island.N),i=ed(o,n.ground.N,n.island.bytes),a=({N:l,x0:d,z0:u,cw:h,ch:f},p)=>{let c=new Float32Array(r.length);for(let m=0;m<c.length;m++)c[m]=(r[m]+(p?p[m]:0))/n.scale;return{N:l,x0:d,z0:u,cw:h,ch:f,h:c}};return{island:a(n.island),ground:a(n.ground,i),profile:n.profile}}function od(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Ev(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Ev(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var nd=`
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
`;var Rn=.02,da=9.8,rd=new Z(.84,.24,.485).normalize(),zv=`
  uniform float uPhase, uAmp, uFlex;
  attribute vec3 mark; varying vec3 vW, vN, vMark; varying vec2 vFlank;
  void main() {
    vMark = mark; vFlank = position.zy;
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
  }`,Tv=`
  uniform vec3 uSun; uniform float uSea, uWet;
  varying vec3 vW, vN, vMark; varying vec2 vFlank;
  void main() {
    if (vW.y < uSea - .004) discard;
    vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N;

    bool fin = vMark.z > 1.5 && vMark.z < 2.5, eye = vMark.z > 2.5; float px = fwidth(vFlank.x) + fwidth(vFlank.y), near = 1. - smoothstep(.006, .022, px), head = smoothstep(.29, .34, vFlank.x) * (fin ? 0. : 1.);
    float lay = .0042 * sin(vFlank.x * 31. + 2. * sin(vFlank.x * 13.)) + .0022 * sin(vFlank.x * 83. + vFlank.y * 160.), y = vFlank.y + lay;
    vec3 wash = mix(vec3(.66, .61, .50), vec3(.330, .430, .460), smoothstep(-.044, -.022, y)); wash = mix(wash, vec3(.030, .072, .098), smoothstep(.010 + .012 * head, .024 + .016 * head, y));
    float bars = smoothstep(.2, .9, sin((y + .5) * 6.28318 * 62.)) * (1. - smoothstep(.05, .10, abs(y - .012))) * (1. - head); wash *= 1. - .22 * bars * near;
    float plate = .322 + .020 * sin((vFlank.y + .07) * 22.), gill = 1. - smoothstep(.0015, .0045 + px, abs(vFlank.x - plate)); gill *= 1. - smoothstep(.040, .062, abs(vFlank.y + .004));
    float lips = (1. - smoothstep(.0010, .0030 + px, abs(vFlank.y + .0045 + .10 * (.5 - vFlank.x)))) * smoothstep(.462, .470, vFlank.x);
    wash = mix(wash, wash * vec3(1.12, 1.02, .84) + vec3(.03, .025, .005), head * smoothstep(.02, -.03, vFlank.y) * .8); wash *= (1. - .55 * gill * max(near, .4)) * (1. - .7 * lips);
    if (fin) { float ray = abs(fract(vMark.y * 9.) - .5) * 2.; wash = mix(wash, mix(vec3(.080, .115, .130), vec3(.22, .25, .24), vMark.x), smoothstep(.0, .45, vMark.x)) * (1. - .28 * near * smoothstep(.62, .95, ray)); }
    if (eye) { float soft = clamp(px / .0125, .02, .4), q = vMark.x; wash = mix(vec3(.010, .012, .020), vec3(.62, .52, .24), smoothstep(.50 - soft, .50 + soft, q)); wash = mix(wash, vec3(.05, .06, .07), smoothstep(.84 - soft, .96, q)); }
    vec3 albedo = wash;

    float flank=(vMark.z<1.5?1.:0.)*(1.-smoothstep(.27,.33,vFlank.x))*(1.-smoothstep(.31,.45,-vFlank.x))*(1.-smoothstep(.002,.022,abs(y+.012)));
    vec2 scales=vFlank*vec2(42.,64.); float visibleScale=1.-smoothstep(.19,.48,max(fwidth(scales.x),fwidth(scales.y))), arc=cos(6.28318*scales.x+1.4*sin(scales.y*6.28318));
    albedo+=vec3(.060,.082,.088)*flank*(1.+.36*visibleScale*arc);
    vec3 sky = vec3(.55, .66, .82), sea = vec3(.34, .42, .46), sun = vec3(1., .91, .76) * 1.3;
    float d = max(dot(N, uSun), 0.); d = mix(d, .16 + .62 * smoothstep(.20, .30, d + lay * 3.) + .22 * smoothstep(.62, .72, d), .7 * (1. - head));
    vec3 c = albedo * (mix(sea, sky, N.y * .5 + .5) * 1.05 + sun * d);
    float lum = dot(albedo, vec3(.3, .55, .15));
    float spec = pow(max(dot(N, normalize(uSun + V)), 0.), 60.) * (.5 + 1.5 * lum) * uWet;
    float fres = pow(1. - max(dot(N, V), 0.), 4.);
    c += sun * spec + sky * fres * .36 * uWet;
    if (eye) c += vec3(.9) * smoothstep(.93, .97, dot(N, normalize(V + vec3(.10, .75, .10))));
    c += flank * uWet * vec3(.28,.235,.15) * smoothstep(.54,.94,dot(reflect(-V,N),uSun));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,ad=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,kv=`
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
  }`,Rv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${ad}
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
  }`,_v=`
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
  }`,Av=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Lv=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Dv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Hv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${ad}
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
  }`;function sd({scene:e,camera:t,rand:n=Math.random}){let o=(O,W)=>O+(W-O)*n(),r=0,i=[0,1,2].map(()=>{let O={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:rd},uSea:{value:Rn},uWet:{value:1}},W=new Ae(new Ve,new dt({uniforms:O,vertexShader:zv,fragmentShader:Tv,side:je,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:O,leap:null}}),a=i[0].mesh,l=!1;function d(O){for(let W of i)W.mesh.geometry=O;l=!0}let u=new cf(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let O={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:rd},uC:{value:new Z}},W=new Ae(u,new dt({uniforms:O,vertexShader:kv,fragmentShader:Rv,transparent:!0,depthWrite:!1,side:je,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:O,t0:-1e9,life:1}}),f=new hi(.5,40).rotateX(-Math.PI/2),p=Array.from({length:6},()=>{let O={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Z}},W=new Ae(f,new dt({uniforms:O,vertexShader:Dv,fragmentShader:Hv,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,W.renderOrder=-1,e.add(W),{mesh:W,u:O,t0:-1e9,life:1,r:.5}}),c=new Fo(1,1),m={value:1},y=Array.from({length:8},()=>{let O={uAge:{value:0},uOpacity:{value:.2},uDay:m},W=new Ae(c,new dt({uniforms:O,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Lv,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:O,t0:-1e9,life:1.3,p:new Z,size:.4}}),v=160,E=new Ve,S=new Float32Array(v*12),b=[];for(let O=0;O<v;O++){S.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],O*12);let W=O*4;b.push(W,W+1,W+2,W,W+2,W+3)}E.setAttribute("position",new we(S,3)),E.setIndex(b),E.userData.dynamic=!0;let g=new we(new Float32Array(v*12),3),s=new we(new Float32Array(v*12),3),x=new we(new Float32Array(v*4).fill(-1e9),1),w=new we(new Float32Array(v*4),1);E.setAttribute("aP0",g),E.setAttribute("aV0",s),E.setAttribute("aT0",x),E.setAttribute("aSize",w);let M={uT:{value:0},uPx:{value:.001},uSea:{value:Rn}},T=new Ae(E,new dt({uniforms:M,vertexShader:_v,fragmentShader:Av,transparent:!0,depthWrite:!1,side:je,fog:!1}));T.frustumCulled=!1,T.visible=!1,e.add(T);let z=0,R=-1;function A(O,W,Y,ne=r){let ie=z;z=(z+1)%v;for(let ce=ie*4;ce<ie*4+4;ce++)g.setXYZ(ce,O.x,O.y,O.z),s.setXYZ(ce,W.x,W.y,W.z),x.setX(ce,ne),w.setX(ce,Y);g.needsUpdate=s.needsUpdate=x.needsUpdate=w.needsUpdate=!0,R=Math.max(R,ne+1.7)}let H=null,D=0,k=[-1e9,-1e9,-1e9,-1e9];function _(O){H=O}let L=O=>O.reduce((W,Y)=>r-Y.t0>Y.life?Y:r-W.t0>r-Y.t0?W:Y,O[0]),B=new Z,C=new Z;function P(O,W,Y,ne,ie=0){let ce=Y?1+.6*ie:.45,xe=Y?.8:.4,te=L(h);te.t0=r,te.life=xe,te.mesh.position.set(O,Rn-.01,W),te.mesh.visible=!0,te.u.uR0.value=Y?.08:.04,te.u.uR1.value=Y?.15*ce:.08,te.u.uH.value=Y?o(.4,.52)*ce:o(.22,.3),te.u.uSeed.value=n(),te.u.uC.value.set(O,Rn,W);let le=L(p);le.t0=r,le.life=Y?3.2:2,le.r=Y?.55*ce:.3,le.mesh.position.set(O,Rn+.004,W),le.mesh.visible=!0,le.u.uSeed.value=n(),le.u.uC.value.set(O,Rn,W);let pe=Math.round(Y?o(22,34)*Math.min(ce,1.4):o(8,12)),ue=te.u.uR1.value;for(let ve=0;ve<pe;ve++){let ge=o(0,Math.PI*2),Ee=o(55,80)*Math.PI/180,Me=Y?o(1.5,3):o(1.1,2.2);B.set(O+Math.cos(ge)*ue*.8,Rn+o(.02,.12),W+Math.sin(ge)*ue*.8),C.set(Math.cos(ge)*Math.cos(Ee)*Me+ne.x*.15,Math.sin(Ee)*Me,Math.sin(ge)*Math.cos(Ee)*Me+ne.z*.15),A(B,C,o(.015,.03),r+(Y?.06:0)+o(0,.05))}if(Y)for(let ve=0;ve<3;ve++){let ge=L(y);ge.t0=r+.05*ve,ge.life=o(1,1.5),ge.size=o(.35,.6)*ce,ge.p.set(O+o(-.15,.15),Rn+o(.1,.25),W+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(H){let ve=D;D=(D+1)%4,H[ve].set(O,W,0,Y?1:.6),k[ve]=r}}let F=new Vt,U=new Vt,X=new _e,re=new Z(0,1,0),J=new Z(0,0,1),j=new Z,Q=new Z,oe=new Z;function ae(O,W,Y=o(0,Math.PI*2)){let ne=l&&i.find(Le=>!Le.leap);if(!ne)return!1;let ie=o(.5,.66),ce=o(.4,.75),xe=.55*ie,te=ce+xe,le=Math.sqrt(2*te/da),pe=2*le,ue=da*le,ve=o(1.7,2.6),ge=ve/pe,Ee=(ue-Math.sqrt(ue*ue-2*da*xe))/da,Me=n()<.55?o(.6,1):o(0,.3);return ne.leap={t0:r,L:ie,dur:pe,vy:ue,vh:ge,dir:new Z(Math.cos(Y),0,Math.sin(Y)),x0:O,z0:W,depth:xe,tOut:Ee,tIn:pe-Ee,roll:(n()<.5?-1:1)*(.15+.75*Me),slap:Me,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ne.mesh.scale.setScalar(ie),ne.mesh.visible=!0,!0}let ee=[];function K(O){if(!l)return!1;let W=r,Y=o(0,Math.PI*2),ne=null;for(let ie of O){let ce=ie===ne;ne=ie,ce||(Y=o(0,Math.PI*2)),ee.push({at:W,x:ie.x+(ce?o(-1.6,1.6):0),z:ie.z+(ce?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),W+=ce?o(.25,1.1):o(.4,2.2)}return!0}function G(O,W,Y){return Y.set(O.x0+O.dir.x*O.vh*W,Rn-O.depth+O.vy*W-.5*da*W*W,O.z0+O.dir.z*O.vh*W)}function N(O,W){let Y=O.leap,ne=r-Y.t0,ie=O.u;if(ne>Y.dur+.25){O.leap=null,O.mesh.visible=!1;return}G(Y,ne,O.mesh.position);let ce=Math.max(0,ne-.05);Q.set(Y.dir.x*Y.vh,Y.vy-da*ce,Y.dir.z*Y.vh),X.lookAt(Q,j,re),F.setFromRotationMatrix(X);let xe=Math.min(1,Math.max(0,(ne-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));F.multiply(U.setFromAxisAngle(J,Y.roll*(xe*xe*(3-2*xe)))),O.mesh.quaternion.copy(F);let te=ne-Y.tOut,le=ne<Y.tOut?1:Math.exp(-Math.max(0,te)/.12);Y.phase+=W*(ne<Y.tOut?8:5)*6.2832,ie.uPhase.value=Y.phase,ie.uAmp.value=.1*le+.012,ie.uFlex.value=Y.kick*.5*(.15*I(.55,.95,xe)-.1*Math.exp(-Math.max(0,te)/.1)*(ne>Y.tOut?1:0)),te>0&&te<.22&&n()<Math.min(1,W*50)&&(O.mesh.localToWorld(oe.set(0,0,-.42)),A(oe,Q.clone().multiplyScalar(.5).add(C.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&ne>=Y.tOut&&(Y.crossed=1,G(Y,Y.tOut,B),P(B.x,B.z,!1,Q)),Y.crossed===1&&ne>=Y.tIn&&(Y.crossed=2,G(Y,Y.tIn,B),P(B.x,B.z,!0,Q,Y.slap))}function I(O,W,Y){let ne=Math.min(1,Math.max(0,(Y-O)/(W-O)));return ne*ne*(3-2*ne)}function V(O){r+=O;for(let W=ee.length-1;W>=0;W--)if(r>=ee[W].at){let Y=ee.splice(W,1)[0];ae(Y.x,Y.z,Y.a)}for(let W of i)W.leap&&N(W,O);for(let W of h){let Y=(r-W.t0)/W.life;W.mesh.visible=Y>=0&&Y<=1,W.mesh.visible&&(W.u.uAge.value=Y)}for(let W of p){let Y=(r-W.t0)/W.life;W.mesh.visible=Y>=0&&Y<=1,W.mesh.visible&&(W.u.uAge.value=Y,W.mesh.scale.setScalar(2*W.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let W of y){let Y=(r-W.t0)/W.life;W.mesh.visible=Y>=0&&Y<=1,W.mesh.visible&&(W.u.uAge.value=Y,W.mesh.position.copy(W.p).y+=.12*Y*W.life,W.mesh.quaternion.copy(t.quaternion),W.mesh.scale.setScalar(W.size*(.7+.6*Y)))}if(T.visible=r<R,M.uT.value=r,T.visible&&(M.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),H)for(let W=0;W<4;W++){let Y=r-k[W];Y>4.5?H[W].w=0:H[W].z=Y}}return{fish:a,fishes:i.map(O=>O.mesh),setBody:d,setRipples:_,setDay(O){m.value=O},start:ae,school:K,update:V,splash:P,parts:{crowns:h,foams:p,mists:y,drops:T},get active(){return ee.length>0||i.some(O=>O.leap)},get ready(){return l}}}var{sin:ma,cos:rs,PI:pa,min:Er,max:zr,hypot:Bv,abs:ld}=Math,Tc=2*pa,Cv=(e,t,n)=>e+(t-e)*n,Pv=.4,Fv=.02,Wv=1.15,Nv=new _e;var Jt=6,ha=7,id=[.9,1.02,1.08,1.04,.92,.66],Ov=.088,cd={full:[0,3,1,4,0,2,5,Jt,Jt,Jt,Jt,Jt,ha,ha],light:[0,3,1,4,2,Jt,Jt,Jt,ha,ha]},Iv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],qv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Gv=(e,t)=>{let n=e.length-1,o=Er(n-1e-6,zr(0,t*n)),r=Math.floor(o),i=o-r,a=l=>e[zr(0,Er(n,l))];return[0,1].map(l=>{let d=a(r-1)[l],u=a(r)[l],h=a(r+1)[l],f=a(r+2)[l];return .5*(2*u+(h-d)*i+(2*d-5*u+4*h-f)*i*i+(3*u-d-3*h+f)*i*i*i)})};function Vv(e,t,n){let o=Gv(t?qv:Iv,n),r=(l,d)=>zr(0,1-ld(n-l)/d),i=zr(0,Er(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*rs(n*Tc*11)+(e===2?0:.1*r(.5,.06)):.016*rs(n*Tc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function Uv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,l,d,u,h)=>(a.pos.push(...l),a.nor.push(...d),a.part.push(...u),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,l)=>{let d=l*7%10/10,u=(f,p)=>f.forEach(([c,m,y,v,E],S)=>{let b=f[zr(0,S-1)],g=f[Er(f.length-1,S+1)],s=-(g[1]-b[1])/(ld(g[0]-b[0])+1e-6);for(let x=0;x<p;x++){let w=x/p*Tc,M=Bv(1,s),T=o(t,[m*rs(w),v+y*ma(w),c],[rs(w)/M,ma(w)/M,s/M],[l,0,d,a],E);if(S){let z=T-p,R=T-x+(x+1)%p;t.index.push(z,R-p,T,R-p,R,T)}}}),h=(f,p,c)=>f.forEach((m,y)=>{let v=o(t,[m[0]-p,m[1],m[2]],[0,1,0],[l,0,d,a],c);o(t,[m[0]+p,m[1]+p,m[2]],[0,1,0],[l,0,d,a],c),y&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let f=Ov*id[a],p=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],c=p.map(y=>y*.42),m=id[a];u([[-.03,3e-4,3e-4,0,c],[-.0285,.0026,.0024,0,c],[-.024,.0033,.003,0,c],[-.0205,.0024,.0024,0,c],[-.016,.0044,.0044,4e-4,p],[-.008,.0054,.0052,6e-4,p],[-.001,.004,.004,0,p],[.004,.0032,.0031,0,c],[.014,.0036,.0034,-4e-4,c],[.026,.0026,.0025,-.0012,c],[.035,4e-4,4e-4,-.002,c]].map(([y,v,E,S,b])=>[y*m,v*m,E*m,S*m,b]),8);for(let y of[-1,1]){h([[y*.0014,.002,-.0275],[y*.007,.006,-.0385],[y*.012,.0085,-.048]].map(v=>v.map(E=>E*m)),42e-5*m,[.1,.075,.055]),h([[y*.0118,.0084,-.0476],[y*.013,.009,-.05]].map(v=>v.map(E=>E*m)),.0011*m,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[y*.003,-.003,v],[y*.009,-.004,v-.003],[y*.012,-.013,v-.001]].map(E=>E.map(S=>S*m)),4e-4*m,[.08,.06,.045])}for(let y of[-1,1])for(let v of[1,0]){let S=[.34,.72,1],b=v?5e-4:-.0085,g=o(t,[y*.0028*m,.0016,b*m],[0,1,0],[l,y*(1+v),0,a],[0,0,0]),s=S.map(x=>Array.from({length:27},(w,M)=>{let[T,z]=Vv(a,v,M/26).map(A=>A*x),R=.055*ma(Er(1,T)*pa)+(v?0:.01);return o(t,[y*(.0028*m+T*f),.0016+R*f,b*m-z*f],[-y*.16*rs(Er(1,T)*pa),1,0],[l,y*(1+v),x,a],[T,z,M/26])}));for(let x=0;x<26;x++){t.index.push(g,s[0][x],s[0][x+1]);for(let w of[0,1])t.index.push(s[w][x],s[w+1][x],s[w][x+1],s[w][x+1],s[w+1][x],s[w+1][x+1])}}}else if(a===Jt){let f=[.016,.014,.013],p=[.62,.37,.03],c=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,p],[-.0085,.0068,.0066,8e-4,p],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,p],[.004,.008,.0076,2e-4,p],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,c],[.0168,.0052,.005,-.0024,c],[.019,4e-4,4e-4,-.0032,c]],10);for(let m of[-1,1]){h([[m*.0012,.0016,-.0168],[m*.0036,.0052,-.0205],[m*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((y,v)=>h([[m*.0045,-.004,y],[m*.0085,-.0075,y+.001+.002*v],[m*.0075,-.0125,y+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:f));for(let y of[0,1])r(l,m,y,y?.0125:.0185,y?.0052:.0068,[m*.0052,.0062,y?-.001:-.004],a,.28)}}else{let f=[.1,.3,.06],p=[.02,.2,.52],c=[.012,.022,.03],m=[.03,.16,.12],y=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,c],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,c]];for(let v=0;v<=18;v++){let E=v/18;y.push([E*.078,Cv(.0032,.0021,E**.6)*(1+.22*zr(0,E-.8)*5),.0024,-.0016*ma(E*pa*.9)-.004*E*E,v%2?p:v%4?[.016,.11,.3]:c])}y.push([.08,3e-4,3e-4,-.004,c]),u(y,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,c);for(let E of[0,1])r(l,v,E,.064,E?.0185:.015,[v*.003,.0062,E?-.005:-.015],a,E?-.1:.1)}}});function r(a,l,d,u,h,f,p,c){let m=p===Jt?7:12,y=-1;for(let v=0;v<=m;v++){let E=v/m,S=h*(p===Jt?ma(pa*(.08+.88*E))**.7:Er(1,.22+3.2*E)**.7*(1-zr(0,(E-.72)/.28)**2.2)**.5*(d?1-.25*E:.78+.22*E)),b=-c*u*E,g=[.38,-.62].map(s=>o(n,[f[0]+l*E*u,f[1]+.04*u*ma(E*pa),f[2]+b-s*S],[0,1,0],[a,l*(1+d),E,p],[E*u,s*S,s>0?0:1]));y>=0&&n.index.push(y,y+1,g[0],y+1,g[1],g[0]),y=g[0]}}let i=a=>{let l=new Ve;for(let[d,u,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(d,new Ge(h,u));return l.setIndex(a.index),l.boundingSphere=new ao(new Z,1e4),l};return{solid:i(t),clear:i(n)}}var $v=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,fd=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,jv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Kv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${fd}
${jv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Xv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${fd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ud({scene:e,phone:t=!1}){let n=t?cd.light:cd.full,o=n.length,r=Array.from({length:o},()=>new Tt),i=Array.from({length:o},()=>new Tt),a={value:0},l={value:1},{solid:d,clear:u}=Uv(n),h={flyAt:{value:r},flyHow:{value:i},flyClock:a,flyAll:l},f=(s,x,w)=>{let M=new Ae(s,new dt({uniforms:h,vertexShader:$v(o),fragmentShader:x,side:je,fog:!1,...w}));return M.frustumCulled=!1,M.visible=!1,M.matrixAutoUpdate=!1,e.add(M),M},p=f(d,Kv,{}),c=f(u,Xv,{transparent:!0,depthWrite:!1});p.name="insects",c.name="insect_wings",c.renderOrder=3;let m=s=>n.flatMap((x,w)=>(s==="butterfly"?x<6:x===s)?[w]:[]);function y(s,x,w,M,T,z,R,A,H=1){r[s].set(x,w,M,T),i[s].set(z,R,A,H)}let v=new _e,E=new Xt,S=new ao,b=s=>(S.radius=Pv,S.center.set(s.x,s.y,s.z),E.intersectsSphere(S)?!0:(S.center.y=2*Fv-s.y,E.intersectsSphere(S)));function g(s){let x=!1,w=!1;if(l.value>0){s.updateWorldMatrix(!0,!1);let M=v.copy(s.projectionMatrix).elements;for(let T of[0,5,8,9])M[T]/=Wv;E.setFromProjectionMatrix(v.multiply(Nv.copy(s.matrixWorld).invert()));for(let T=0;T<o&&!(x&&w);T++)i[T].w>0&&!(x&&n[T]<Jt)&&b(r[T])&&(x=!0,w||=n[T]>=Jt)}p.visible=x,c.visible=w}return{mesh:p,wings:c,roll:n,of:m,pose:y,at:r,how:i,clock:a,all:l,held:!1,away:s=>{i[s].w=0},look:g,show(){let s=l.value>0;p.visible=s&&i.some(x=>x.w>0),c.visible=s&&n.some((x,w)=>x>=Jt&&i[w].w>0)}}}var{sin:wo,cos:nr,PI:Rc,min:Yv,max:Zv,abs:_c,hypot:dd,sqrt:pd}=Math,va=2*Rc,Qv=(e,t,n)=>e+(t-e)*n,Ci=[36,52],an=.02,Ac=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Jv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],e5=(e,t)=>{let n=e-mt.centre[0],o=t-mt.centre[1];return _c(n*mt.axis[0]+o*mt.axis[1])<5.5&&_c(o*mt.axis[0]-n*mt.axis[1])<2.4},md=[-.72,-.17];function hd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Ac){let i=[];for(let a=0;a<9e3&&i.length<r.pads;a++){let l=n()*va,d=r.r*pd(n()),u=r.at[0]+nr(l)*d*1.25,h=r.at[1]+wo(l)*d,f=n()*va,p=n(),c=e(u,h);if(c==null||c<md[0]||c>md[1]||Jv.some(([y,v,E])=>dd(u-y,h-v)<E)||e5(u,h))continue;let m=.085+.085*p**1.3;i.some(y=>dd(y[0]-u,y[2]-h)<.98*(y[3]+m))||i.push([u,c,h,m,f,p])}o.push(...i)}return{pads:o}}function vd(e,{level:t,time:n},o=!1){let r=hd(e).pads,i=[],a=[],l=[],d=[],u=o?16:22,h=(y,v,E)=>(i.push(...y),a.push(v[0],v[1]),l.push(...E),i.length/3-1);for(let[y,,v,E,S,b]of r){let g=b>.82?.02:.004,s=[0,.5,.86,1],x=i.length/3;s.forEach((w,M)=>{for(let T=0;T<=u;T++){let z=S+.2+(va-.4)*T/u,R=1+.03*wo(z*5+b*30)+.02*wo(z*9),A=E*w*(M?R:0),H=M?1:0;h([y+nr(z)*A*H,an+.007+g*w**4*(1+.5*wo(z*3+b*9))+.0025*w*w*wo(z*4+b*20),v+wo(z)*A*H],[y,v],[b*.9,(z-S)/va,w])}});for(let w=0;w<s.length-1;w++)for(let M=0;M<u;M++){let T=x+w*(u+1)+M;w&&d.push(T,T+1,T+u+1),d.push(T+1,T+u+2,T+u+1)}}let f=r.filter((y,v)=>v%4===1&&y[5]<.8);f.forEach(([y,,v,E,S,b],g)=>{let s=S+3,x=y+nr(s)*E*1.05,w=v+wo(s)*E*1.05,M=.07+.02*(b*7.3%1),T=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([R,A,H,D,k],_)=>{for(let L=0;L<R;L++){let B=S+(L+_*.37)/R*va,C=M*A,P=Qv(1.35,H,T),F=nr(B),U=wo(B),X=i.length/3;for(let re=0;re<=3;re++)for(let J=-1;J<=1;J++){let j=re/3,Q=D/.024*.3*M*wo(Rc*Yv(1,.12+j*.8))**.8*(re===3?.1:1)*J,oe=C*wo(P)*j+C*.22*j*j-C*.16*(1-_c(J))*wo(Rc*j);h([x+F*(C*nr(P)*j+.006)-U*Q,an+.012+.004*_+oe,w+U*(C*nr(P)*j+.006)+F*Q],[y,v],[k+b*.9,J,j])}for(let re=0;re<3;re++)for(let J=0;J<2;J++){let j=X+re*3+J;d.push(j,j+1,j+3,j+1,j+4,j+3)}}}),T===1)for(let R=0;R<14;R++){let A=R*2.4,H=.004+.016*pd(R/14),D=nr(A),k=wo(A),_=an+.03+.014*(1-R/20),L=i.length/3;h([x+D*H*.5-k*.002,an+.018,w+k*H*.5+D*.002],[y,v],[3,0,0]),h([x+D*H*.5+k*.002,an+.018,w+k*H*.5-D*.002],[y,v],[3,0,0]),h([x+D*H*1.3,_,w+k*H*1.3],[y,v],[3,0,1]),d.push(L,L+1,L+2)}});let p=new Ve;p.setAttribute("position",new Ge(i,3)),p.setAttribute("floats",new Ge(a,2)),p.setAttribute("made",new Ge(l,3)),p.setIndex(d),p.computeVertexNormals();{let y=p.attributes.normal;for(let v=0;v<y.count;v++)y.getY(v)<0&&y.setXYZ(v,-y.getX(v),-y.getY(v),-y.getZ(v))}let c=new gt({side:je});c.name="water_lilies",c.customProgramCacheKey=()=>"water-lilies",c.onBeforeCompile=y=>{Object.assign(y.uniforms,{lilyLevel:t,lilyTime:n}),y.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+y.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${an.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(an-.05).toFixed(3)}, floats.y), smoothstep(${Ci[0].toFixed(1)}, ${Ci[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),y.fragmentShader=`varying vec3 vLily;
`+y.fragmentShader.replace("#include <color_fragment>",t5)};let m=new Ae(p,c);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=f.length,p.computeBoundingSphere(),m}var kc={toward:[-.866,-.5],run:1.02};function xd(e,{level:t},n=!1){let o=n?9:14,r=[],i=[],a=[];for(let[h,,f,p,c]of hd(e).pads){let m=Zv(.03,an-e(h,f)),y=m*kc.run;for(let[v,E,S,b,g,s]of[[-.012,-.008,1.02,1.2,0,.34],[kc.toward[0]*y,kc.toward[1]*y,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let x=r.length/3,w=h+v,M=f+E,T=(z,R,A)=>{r.push(w+nr(R)*p*z,an+.0035,M+wo(R)*p*z),i.push(g,A)};T(0,0,s);for(let[z,R]of[[S*.82,s],[S*b,0]])for(let A=0;A<o;A++)T(z,c+A/o*va,R);for(let z=0;z<o;z++){let R=x+1+z,A=x+1+(z+1)%o;a.push(x,A,R,R,A,R+o,A,A+o,R+o)}}}let l=new Ve;l.setAttribute("position",new Ge(r,3)),l.setAttribute("shade",new Ge(i,2)),l.setIndex(a),l.computeBoundingSphere();let d=new dt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:je,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${an.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ci[0]*.7).toFixed(1)}, ${Ci[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ae(l,d);return u.name="lily_shade",u.renderOrder=2,u}var t5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var as=.02,Lc=new Z(14,0,0),xa={c:new Z(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function gd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ga=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function o5(e,t={},{side:n=je,blending:o=I1}={}){return new dt({uniforms:{uColor:{value:new Oe},uColor2:{value:new Oe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function yd({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:i=null,seed:a=Math.random()*1e9|0}){let l=gd(a),d=(q,$)=>q+($-q)*l(),u=0,h=new Z,f=new Z;function p(q,$,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let de=Math.atan2(h.x,h.z)+(l()-.5)*se,me=d(q,$);return new Z(t.position.x+Math.sin(de)*me,0,t.position.z+Math.cos(de)*me)}let c=ud({scene:e,phone:r}),m=c.of("butterfly").map(q=>({id:q,ph:l()*10,pos:new Z,vel:new Z,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),y=[],v={x0:-14,x1:38,z0:-20,z1:18},E=()=>!1;function S(q,$,se){for(let de=0;de<30;de++){let me=q?new Z(q.x+d(-se,se),0,q.z+d(-se,se)):new Z(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(q&&Math.hypot(me.x-q.x,me.z-q.z)<$)&&n(me.x,me.z)>.25&&!E(me.x,me.z))return me}return null}let b=!1,g=!1,s=d(15,35);function x(q){let $=m[0],se=q?new Z(q.x,0,q.z):S(p(5,8,.3),0,1.5);return se?($.pos.set(se.x,n(se.x,se.z)+$.h,se.z),$.goal=S(se,1,3),g=!0,!0):!1}let w=(q,$)=>(q[0]-$[0])**2+(q[1]-$[1])**2+(q[2]-$[2])**2;function M(q,$){let se=y.filter(de=>de[3]>1&&!m.some(me=>me!==q&&me.perch&&w(me.perch,de)<.06));return se.length?(q.perch=$||se[Math.floor(l()*se.length)],q.sat=0,q.stay=d(9,26),!0):!1}function T(q,$,se,de){let me=q.perch,Re=f.set(me[0]-q.pos.x,0,me[2]-q.pos.z),De=Re.length(),xt=me[1]+.012;if(q.sat){q.sat+=$,q.pos.lerp(f.set(me[0],xt,me[2]),Math.min(1,$*5));let pt=.16+1.3*ga(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));q.open+=(pt-q.open)*Math.min(1,$*3.2),(q.sat>q.stay||t.position.distanceToSquared(q.pos)<.12)&&(q.perch=null,q.rest=0,q.goal=S(q.pos,2,6)||S()||q.goal,q.vel.set(0,0,.6))}else{let pt=Math.min(1.1,.25+De*.9),en=Math.atan2(Re.z,Re.x)+Math.min(1,De)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));q.vel.lerp(f.set(Math.cos(en)*pt,0,Math.sin(en)*pt),Math.min(1,$*4)),De<.25?(q.pos.x+=(me[0]-q.pos.x)*Math.min(1,$*3.5),q.pos.z+=(me[2]-q.pos.z)*Math.min(1,$*3.5)):q.pos.addScaledVector(q.vel,$);let Et=xt+Math.min(.7,De*.6)+.06*Math.sin(se*3.1)*Math.min(1,De);q.pos.y+=(Et-q.pos.y)*Math.min(1,$*3),q.vel.lengthSq()>1e-4&&De>.12&&(q.yaw=Math.atan2(-q.vel.x,-q.vel.z)),q.open=.22+1.02*(.5+.5*Math.sin(se*24)),De<.02&&Math.abs(xt-q.pos.y)<.02&&(q.sat=.001)}c.pose(q.id,q.pos.x,q.pos.y,q.pos.z,q.yaw,.03*Math.sin(se*1.3),q.sat?.22:.1,q.open,de)}let z=c.of(Jt).map(q=>({id:q,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function R(q){let $=q.to||y[Math.floor(l()*y.length)],se=null;for(let de=0;de<14;de++){let me=y[Math.floor(l()*y.length)],Re=w(me,$);Re>.004&&!z.some(De=>De.to===me)&&(!se||Re<w(se,$)&&l()<.85)&&(se=me)}q.from=$,q.to=se||$,q.t0=u,q.fly=.7+Math.sqrt(w(q.from,q.to))/.85,q.hold=d(1.2,5)}function A(){if(!y.length||o&&!H){z.forEach(q=>c.away(q.id));return}for(let q of z){(!q.to||u-q.t0>q.fly+q.hold)&&R(q);let $=Math.min(1,(u-q.t0)/q.fly),se=ga(0,1,$),de=Math.sin($*Math.PI),me=u*1.7+q.ph,Re=[0,1,2].map(pt=>q.to[pt]-q.from[pt]),De=$>=1,xt=De?.9*Math.sin(me*.8):0;if($<.85&&Re[0]*Re[0]+Re[2]*Re[2]>1e-4){let pt=Math.atan2(-Re[0],-Re[2]);q.yaw+=Math.atan2(Math.sin(pt-q.yaw),Math.cos(pt-q.yaw))*.12}c.pose(q.id,q.from[0]+Re[0]*se+.05*de*Math.sin(me*3.1),q.from[1]+Re[1]*se+.012+de*(.07+.05*Math.sin(me*2.3)),q.from[2]+Re[2]*se+.05*de*Math.cos(me*2.7),q.yaw+xt,.1*de*Math.sin(me*3.1),De?.35+.08*Math.sin(me*4):-.12,De?0:1)}}let H=!1;function D(q){if(b||(b=!0,m.forEach($=>{let se=S();se&&($.pos.set(se.x,n(se.x,se.z)+.85,se.z),$.goal=S(se,2,8))})),o&&!g){m.forEach($=>c.away($.id));return}if(!o&&u>=s){let $=m[Math.floor(l()*m.length)],se=S(p(4,9,.5),0,1.5);se&&($.goal=se),s=u+d(30,70)}m.forEach(($,se)=>{if(!$.goal)return;let de=u+$.ph,me=!o||$===m[0]||$.stay>1e5?1:0;if($.perch){T($,q,de,me);return}let Re=f.set($.goal.x-$.pos.x,0,$.goal.z-$.pos.z),De=Re.length();if(De<.6&&($.rest+=q,$.rest>d(.5,3))){if(y.length&&l()<.3&&M($))return;$.goal=l()<.75?S($.pos,2,7)||$.goal:S()||$.goal,$.rest=0}let xt=Math.atan2(Re.z,Re.x)+1.1*Math.sin(de*.9)+.6*Math.sin(de*2.3+se),pt=(De<.6?.35:1.1)*(.75+.35*Math.sin(de*3.1));if($.vel.lerp(new Z(Math.cos(xt)*pt,0,Math.sin(xt)*pt),Math.min(1,q*3)),E($.pos.x,$.pos.z)){let tn=S();tn&&($.pos.set(tn.x,n(tn.x,tn.z)+$.h,tn.z),$.goal=S(tn,2,8)||tn)}else E($.pos.x+$.vel.x*q,$.pos.z+$.vel.z*q)?($.vel.multiplyScalar(-.6),$.goal=S($.pos,2,7)||S()||$.goal):$.pos.addScaledVector($.vel,q);E($.goal.x,$.goal.z)&&($.goal=S($.pos,2,7)||S()||$.goal);let en=Math.sin(de*24)*(Math.sin(de*.7+se)>-.55?1:.12),Et=n($.pos.x,$.pos.z);!(Et>.1)&&$.goal&&($.goal=S($.pos,0,4)||S()),$.pos.y+=(Math.max(Et,.02)+$.h+.3*Math.sin(de*.8+se)+.08*en-$.pos.y)*Math.min(1,q*4),$.vel.lengthSq()>1e-6&&($.yaw=Math.atan2(-$.vel.x,-$.vel.z)),$.open=.22+1.02*(.5+.5*en),c.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.15*Math.sin(de*1.7),.12,$.open,me)})}let k=c.of(ha).map(q=>({id:q,pos:new Z,yaw:0,from:new Z,to:new Z,t0:0,hold:0})),_=null,L=d(8,18);function B(){t.getWorldDirection(h);let q=Ac.filter(({at:[$,se]})=>{let de=$-t.position.x,me=se-t.position.z,Re=Math.hypot(de,me);return Re>2&&Re<24&&(de*h.x+me*h.z)/Re>.3});if(q.length){let{at:[$,se]}=q[Math.floor(l()*q.length)];return new Z($,as,se)}for(let $=0;$<24;$++){let se=p(3,16,1.1),de=n(se.x,se.z);if(de>-.25&&de<.18)return se.y=Math.max(de,as),se}return null}function C(q){let $=q||B();if(!$)return!1;let se=l()<.6?1:2;return _={t0:u,dur:d(26,48),c:$,n:se},k.forEach((de,me)=>{de.from.set($.x+d(-1,1),$.y+d(.9,1.4),$.z+d(-1,1)),de.to.copy(de.from),de.t0=u,de.hold=d(.6,2),de.pos.copy(de.from),me>=se&&c.away(de.id)}),!0}function P(){if(!_){!o&&u>=L&&!C()&&(L=u+10);return}let q=u-_.t0;if(q>_.dur){_=null,k.forEach($=>c.away($.id)),L=u+d(14,40);return}k.forEach(($,se)=>{if(se>=_.n)return;let de=(u-$.t0)/.45;if(de>=1&&u-$.t0>.45+$.hold){$.from.copy($.pos);let xt=_.c;$.to.set(xt.x+d(-2.2,2.2),0,xt.z+d(-2.2,2.2)),$.to.y=Math.max(n($.to.x,$.to.z),as)+d(.85,1.5),q>_.dur-2&&($.to.y+=6),$.t0=u,$.hold=d(.5,2.2)}let me=ga(0,1,Math.min(1,de));$.pos.lerpVectors($.from,$.to,me),$.pos.y+=.02*Math.sin(u*7+se);let Re=$.to.clone().sub($.from);if(Re.lengthSq()>1e-6){let xt=Math.atan2(-Re.x,-Re.z);$.yaw+=Math.atan2(Math.sin(xt-$.yaw),Math.cos(xt-$.yaw))*.2}let De=de>0&&de<1?Math.sin(de*Math.PI):0;c.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.12*Math.sin(u*2.1+se)*(1-De),-.3*De,1,Math.max(0,Math.min(1,q/.8,(_.dur-q)/.8)))})}let F=sd({scene:e,camera:t,rand:l}),U=d(4,7),X=new Xt,re=new _e,J=new Z(10,as+.4,0),j=(q,$)=>{let se=n(q,$);return se===0||se<-.2},Q=[0,1,2,3,4,5,6,7].map(q=>[7*Math.cos(q*Math.PI/4),7*Math.sin(q*Math.PI/4)]),oe=[10.75,15.08],ae=q=>j(q.x,q.z)&&Math.hypot(q.x-oe[0],q.z-oe[1])>20&&Q.every(([$,se])=>n(q.x+$,q.z+se)<.05),ee=q=>[0,1,2,3,4,5,6,7].some($=>{let se=$*Math.PI/4;return[11,16,21].some(de=>n(q.x+Math.cos(se)*de,q.z+Math.sin(se)*de)>.05)});function K(){for(let q=0;q<80;q++){let $=new Z(d(-40,62),as+.4,d(-38,48)),se=$.distanceTo(t.position);if(X.containsPoint($)&&se>8&&se<J.distanceTo(t.position)+4&&ae($)&&ee($))return $}for(let q=0;q<24;q++){let $=p(12,40,.8);if(ae($))return $}return null}function G(q){t.updateMatrixWorld(),re.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),X.setFromProjectionMatrix(re);let $=q||K();if(!$)return!1;let se=l()<.35?1:l()<.55?2:3,de=[$];for(let me=1;me<se;me++)de.push(l()<.45?de[me-1]:K()||de[me-1]);return F.school(de)}let N=!1;function I(q){if(N=q,q)for(let $ of[...F.fishes,...Object.values(F.parts).flat().map(se=>se.mesh)])$&&($.visible=!1)}function V(q){N||(F.update(q),!F.active&&!o&&u>=U&&(U=u+(G()?d(12,22):2)))}let O=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,W=Array.from({length:5},()=>{let q=o5(O),$=new Ae(new Fo(.13,.21),q);return $.visible=!1,e.add($),{l:$,m:q,st:null}}),Y=d(4,10);function ne(q){let $=W.find(Re=>!Re.st);if(!$)return;let se=d(0,Math.PI*2),de=xa.r*Math.sqrt(l()),me=q||new Z(xa.c.x+Math.cos(se)*de,d(xa.y0,xa.y1),xa.c.z+Math.sin(se)*de);$.st={t0:u,p0:me.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new He(d(.15,.45),d(-.15,.15)),landed:-1},$.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),$.l.visible=!0,$.l.position.copy(me)}function ie(){!o&&u>=Y&&(t.position.distanceTo(xa.c)<70&&ne(),Y=u+d(6,16)),W.forEach(q=>{let $=q.st;if(!$)return;let se=u-$.t0;if($.landed<0){let de=$.p0.y-$.fall*se,me=$.p0.x+$.drift.x*se+$.sway*Math.sin(se*6.283/$.per+$.ph),Re=$.p0.z+$.drift.y*se+$.sway*.6*Math.cos(se*6.283/$.per+$.ph),De=n(me,Re)+.03;q.l.position.set(me,Math.max(de,De),Re),q.l.rotation.set(se*$.spin,se*$.spin*.7+$.ph,.9*Math.sin(se*6.283/$.per+$.ph)),de<=De&&($.landed=u,q.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let de=(u-$.landed)/6;q.m.uniforms.uAlpha.value=1-ga(.5,1,de),de>1&&(q.st=null,q.l.visible=!1,q.m.uniforms.uAlpha.value=1)}})}let ce=1.45;function xe(){let q=[],$=[],se=[],de=[],me=[],Re=Ie=>new Oe(Ie),De=Re("#f3f4f2"),xt=Re("#a4adb5"),pt=Re("#e9bd3c"),en=Re("#1c1c1c");function Et(Ie,zt,po,Gt){return q.push(Ie[0],Ie[1],Ie[2]),$.push(zt.r,zt.g,zt.b),se.push(po),de.push(Gt[0],Gt[1],Gt[2]),q.length/3-1}function Gr(Ie,zt,po,Gt,Ft,jn,on=12,gr=10,sc=0){let G3=q.length/3;for(let yr=0;yr<=gr;yr++){let Ur=yr/gr*Math.PI,xn=Math.cos(Ur),$r=Math.sin(Ur);for(let ic=0;ic<=on;ic++){let P1=ic/on*Math.PI*2,cc=$r*Math.cos(P1),lc=$r*Math.sin(P1),V3=typeof jn=="function"?jn(cc,lc,xn):jn,F1=1-sc*Math.max(0,-xn);Et([cc*Gt*F1,zt+lc*Ft*F1,Ie+xn*po],V3,-9,[cc/Gt,lc/Ft,xn/po].map((U3,Ty,$3)=>U3/Math.hypot(...$3)))}}for(let yr=0;yr<gr;yr++)for(let Ur=0;Ur<on;Ur++){let xn=G3+yr*(on+1)+Ur,$r=xn+on+1;me.push(xn,$r,xn+1,xn+1,$r,$r+1)}}Gr(0,0,.26,.062,.06,(Ie,zt)=>zt>.35&&Math.abs(Ie)<.85?xt:De,12,10,.45),Gr(.265,.04,.06,.042,.045,(Ie,zt,po)=>po>.2&&zt>.25&&Math.abs(Ie)>.55&&Math.abs(Ie)<.85?en:De,8,6),Gr(.345,.03,.05,.012,.016,pt,6,5);{let Ie=q.length/3,zt=[0,1,0];Et([0,.012,-.18],De,-9,zt),Et([-.065,.006,-.33],De,-9,zt),Et([.065,.006,-.33],De,-9,zt),Et([0,.006,-.315],De,-9,zt),me.push(Ie,Ie+1,Ie+3,Ie,Ie+3,Ie+2)}let tn=ce/2,Vr=.36,I3=Ie=>Ie<Vr?.06+.04*Ie/Vr:.1-.62*(Ie-Vr),q3=Ie=>Ie<Vr?-.12+.005*Ie/Vr:-.115-.3*(Ie-Vr);for(let Ie of[1,-1]){let zt=q.length/3,po=14;for(let Gt=0;Gt<=po;Gt++){let Ft=.05+(tn-.05)*Gt/po,jn=I3(Ft),on=q3(Ft),gr=Math.max(0,(Ft-(tn-.16))/.16),sc=on+(jn-on)*Math.pow(gr,1.5)*.92;Et([Ie*Ft,.03,jn],De,Ie*Ft,[0,1,0]),Et([Ie*Ft,.03,sc],De,Ie*Ft,[0,1,0])}for(let Gt=0;Gt<po;Gt++){let Ft=zt+2*Gt;me.push(Ft,Ft+1,Ft+2,Ft+1,Ft+3,Ft+2)}}for(let Ie=0;Ie<me.length;Ie+=3){let[zt,po,Gt]=[me[Ie],me[Ie+1],me[Ie+2]];if(se[zt]===-9)continue;let Ft=q[po*3]-q[zt*3],jn=q[po*3+2]-q[zt*3+2],on=q[Gt*3]-q[zt*3],gr=q[Gt*3+2]-q[zt*3+2];jn*on-Ft*gr<0&&(me[Ie+1]=Gt,me[Ie+2]=po)}let xr=new Ve;return xr.setAttribute("position",new Ge(q,3)),xr.setAttribute("color",new Ge($,3)),xr.setAttribute("span",new Ge(se,1)),xr.setAttribute("normal",new Ge(de,3)),xr.setIndex(me),xr.boundingSphere=new ao(new Z,1),xr}let te=`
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
        vWing = 1.; vSpan = s / ${(ce/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,le=`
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
    }`,pe=xe(),ue=5,ve=new dt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Z(.84,.24,.485).normalize()}},vertexShader:te,fragmentShader:le,side:je,fog:!1}),ge=new Ro;ge.visible=!1,e.add(ge);let Ee=Array.from({length:ue},()=>{let q=ve.clone(),$=new Ae(pe,q);return $.frustumCulled=!1,ge.add($),{g:$,m:q,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),Me=null,Le=d(6,12),Ne=new Z,ot=new Z,ft=new Z,bt=new Z,ye=new Z,We=new Z,Ue=new _e,Rt=new Z(0,1,0),nt=new Vt,St=new Z(0,0,1);function Mt(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let q=Lc.clone().sub(t.position).setY(0);q.lengthSq()<1&&q.copy(h),q.normalize();let $=new Z(-q.z,0,q.x),se=Lc.clone().addScaledVector(q,d(80,110)).addScaledVector($,d(-5,15)).setY(0),de=l()<.35,me=Lc.clone().addScaledVector($,de?d(2,16):d(24,34)).addScaledVector(q,d(-8,8)).setY(0),Re=2+Math.floor(l()*(ue-2)),De=se.distanceTo(me),xt=$.clone().multiplyScalar(.12).addScaledVector(q,-1).normalize(),pt=d(3.4,4.4),en=d(5,9);Me={t0:u,n:Re,from:se,mid:me,L1:De,on:xt,speed:pt,hold:en,h0:d(12,16),h1:d(9,13),dur:en+3+(De+60)/pt},Ee.forEach((Et,Gr)=>{Et.g.visible=Gr<Re,Et.r=d(5,10),Et.w=(l()<.75?1:-1)*d(6.5,8.5)/Et.r,Et.ph=d(0,6.28),Et.y=d(-2,2),Et.bout=u+d(0,6),Et.boutLen=d(1.6,3.2),Et.off=[d(-6,6),d(-6,6)]}),ge.visible=!0}function _t(q,$,se){let de=$-Me.hold,me=.3*$+(de<=0?0:de<6?Me.speed*de*de/12:Me.speed*(de-3)),Re=me<Me.L1?Me.from.clone().lerp(Me.mid,me/Me.L1):Me.mid.clone().addScaledVector(Me.on,me-Me.L1),De=Math.min(1,me/Me.L1),xt=Me.h0+(Me.h1-Me.h0)*De*De*(3-2*De),pt=q.ph+q.w*$;return se.set(Re.x+q.off[0]+q.r*Math.cos(pt),xt+q.y+.8*Math.sin($*.4+q.ph),Re.z+q.off[1]+q.r*Math.sin(pt))}function $e(){if(!Me)if(!o&&u>=Le)Mt();else return;let q=u-Me.t0;if(q>Me.dur){Me=null,ge.visible=!1,Le=u+d(25,50);return}for(let $=0;$<Me.n;$++){let se=Ee[$];_t(se,q,se.g.position),_t(se,q-.1,Ne),_t(se,q+.1,ot),We.subVectors(ot,Ne).multiplyScalar(5),ft.copy(ot).add(Ne).addScaledVector(se.g.position,-2).multiplyScalar(100),Ue.lookAt(We,ye,Rt),se.g.quaternion.setFromRotationMatrix(Ue),bt.setFromMatrixColumn(Ue,0),se.g.quaternion.multiply(nt.setFromAxisAngle(St,-Math.atan2(ft.dot(bt),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+d(3,9),se.boutLen=d(1.4,3));let de=ga(se.bout,se.bout+.3,u)*(1-ga(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),me=(u-se.bout)*2.6*6.283+se.flapPh,Re=Math.sin(me);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+$)+de*.48*Re,se.m.uniforms.uHand.value=-.22+de*(.3*Math.sin(me-.7)-.05)}}for(let q of[c.mesh,c.wings])q.userData.soon=!0;function Ct(q){F.setRipples(q)}let At=null,Pt=!1;function Dt(){let q=t.position,$=(!o||Pt)&&!N&&q.x>6&&q.x<39&&q.y<9&&Math.abs(q.z)<18;if(!At&&$){let se=gd(361),de=[];for(let Re=0;Re<(r?44:92);Re++){let De=12+17*se(),xt=15*se()-8,pt=n(De,xt);pt>.2&&de.push(De,pt+.33,xt)}if(!de.length)return;let me=new Ve;me.setAttribute("position",new Ge(de,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,At=new sf(me,new dt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=$,At.material.uniforms.seconds.value=u)}function Ht(q){c.held||(c.clock.value=u%512,D(q),A(),P(),c.show())}function ko(q){o||(u+=q),Dt(),Ht(q),V(o?0:q),ie(),$e()}function Jo(q,$){q==="seeds"?(Pt=!0,Dt()):q==="butterflies"?x($&&new Z(...$)):q==="bees"?H=!0:q==="settle"?m.forEach((se,de)=>{let me=y.filter(Re=>Re[3]>1)[de*9+3];me&&(g=!0,se.goal=new Z(...me),se.pos.set(me[0],me[1]+.012,me[2]),se.yaw=de*2.1,M(se,me),se.sat=.001,se.stay=1e6,se.pos.y=me[1])}):q==="dragonflies"?C($&&new Z(...$)):q==="fish"?G($&&new Z(...$)):q==="leaf"?ne($&&new Z(...$)):q==="flock"&&Mt()}function Co(q){u+=q,Dt(),Ht(q),V(q),ie(),$e()}return{update:ko,show:Jo,step:Co,setRipples:Ct,setQuiet:I,setKeepOut(q){E=q},setPerches(q){y=q},insects:c,get t(){return u},leap:F,parts:{flies:m,darters:k,bees:z,fish:F.fish,leaves:W,flock:ge}}}var wd=`



attribute float _tree_id;
uniform highp sampler2D uTreeTab; uniform float uTreeTabW;
vec4 treeRow(int k) { int i = int(_tree_id + 0.5) * 5 + k; int w = int(uTreeTabW); return texelFetch(uTreeTab, ivec2(i - (i / w) * w, i / w), 0); }
#define _broot (treeRow(0).xyz)
#define _bmeta (vec3(treeRow(0).w, treeRow(1).xy))
#define _sroot (vec3(treeRow(1).zw, treeRow(2).x))
#define _smeta (treeRow(2).yzw)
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


uniform vec3 uGustDir;
float treeGust(vec3 at,float late) {
 float along=dot(at.xz,uGustDir.xy), over=dot(at.xz,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z-.22*(at.y-uTreeBase-7.)+late;
 float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
 return crest*crest*(1.5-.5*crest)*smoothstep(.25,1.3,uFlutter);
}

mat3 boughRotation() {
 float g=treeGust(_broot,2.6)-.30*treeGust(_broot,5.2);
 return windRotation(uGustDir.xy,.085*g*_bmeta.y*_bmeta.z)*branchRotation(_bmeta,.55);
}
mat3 shootRotation() {
 float own=6.2832*fract(dot(_sroot,vec3(3.7,1.9,5.3))), g=treeGust(_sroot,1.1)*(1.+.24*sin(uWt*3.1+own))-.34*treeGust(_sroot,3.6);
 return windRotation(uGustDir.xy,.17*g*_smeta.y*_smeta.z)*branchRotation(_smeta,.85);
}
vec3 moveBranch(vec3 point) {
 point=_sroot+shootRotation()*(point-_sroot);
 return _broot+boughRotation()*(point-_broot);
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
`;function Pi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function n5(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),i=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(i)),d=r-a,u=i-l,h=o.h[l*o.N+a],f=o.h[l*o.N+a+1],p=o.h[(l+1)*o.N+a],c=o.h[(l+1)*o.N+a+1];return(h+(f-h)*d)*(1-u)+(p+(c-p)*d)*u}function bd(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(n.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,a,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(i.matrixWorld),a)r.y=Pi(r.y,n);else{let h=n5(r.x,r.z,n);r.y+=Pi(h,n)-h}r.applyMatrix4(l),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Sd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,d,u,h,f,p){t.beginPath(),t.moveTo(l,d),t.lineTo(u,h),t.lineWidth=f,t.strokeStyle=p,t.stroke()}function i(l,d,u,h,f){let p=Math.hypot(u-l,h-d),c=(o()-.5)*f*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(h-d,u-l));let m=v=>c*4*v*(1-v),y=47+o()*24;for(let v of[-1,1]){let E=v<0?1.21:.85,S=f*(.84+.26*o()),b=x=>S*Math.pow(Math.sin(Math.PI*Math.pow(x,.86)),.74)*(1.14-.28*x);t.beginPath(),t.moveTo(0,0);for(let x=1;x<=20;x++){let w=x/20;t.lineTo(w*p,m(w)+v*b(w)*(x%2?.95+o()*.05:1))}t.quadraticCurveTo(p*.5,c*2,-1,0);let g=t.createLinearGradient(0,0,p,0),s=(x,w,M)=>"rgb("+y*E*x+","+y*E*w+","+y*E*M+")";g.addColorStop(0,s(1.34,1.96,1.05)),g.addColorStop(.56,s(1.9,2.36,1.09)),g.addColorStop(1,s(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let x=0;x<17;x++){let w=o()*.8,M=v*f*o()*.8;r(w*p,m(w)+M,(w+.25)*p,m(w+.25)+M+v*f*.4,.8+o()*5,x%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let x=1;x<5;x++){let w=x*.15;t.beginPath(),t.moveTo(w*p,m(w)),t.quadraticCurveTo((w+.073)*p,m(w)+v*b(w)*.65,(w+.26)*p,m(w+.26)+v*b(w+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(p*.5,c*2,p*.88,m(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(o()-.5)*29,u=l%3===0?2:3,h=f=>96+d*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(h(f),f,h(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let p of f%2?[1,-1]:[-1,1]){let c=f/(u-1),m=166-66*c-o()*12,y=(1-.24*c)*(.86+.22*o());i(h(m),m,96+p*84*y,m-(18+26*o()+24*c)*y,(17+7*o())*(1-.16*c))}i(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new pi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=rn,a.userData.bled=!0,a}var io=512,r5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},a5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Md=e=>e-io*Math.round(e/io);function s5(e,t){let{ground:n,tones:o,knots:r,cracks:i,worn:a=0,bare:l}=r5[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,h=(c,m)=>c+(m-c)*u(),f=(c,m)=>{let y=m;for(let[v,E,S]of r){let b=Md(c-v)/(S*3.4),g=Md(m-E);y+=Math.sign(g||1)*S*1.05*Math.exp(-b*b)*Math.exp(-Math.abs(g)/(S*1.7))}return y},p=(c,m,y)=>{for(let v of[-io,0,io])for(let E of[-io,0,io])if(!(c.every(([S,b])=>S+v<-20||b+E<-20)||c.every(([S])=>S+v>io+20)||c.every(([,S])=>S+E>io+20))){e.beginPath(),c.forEach(([S,b],g)=>e.lineTo(S+v,b+E-m(g)/2));for(let S=c.length-1;S>=0;S--)e.lineTo(c[S][0]+v,c[S][1]+E+m(S)/2*y);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,io,io);for(let[c,m,y,v,E,S]of a5)for(let b=0;b<c;b++){let g=u()*io,s=u()*io,x=h(m,y),w=h(v,E),M=(u()-.5)*5,T=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(S*h(.55,1)).toFixed(2)})`,p(Array.from({length:T+1},(z,R)=>{let A=g+(R/T-.5)*x;return[A,f(A,s+M*(R/T-.5))]}),z=>w*Math.sin(Math.PI*(.06+.88*z/T))**.6,1)}for(let c=0;c<a;c++){let m=u()*io,y=u()*io,v=h(40,120),E=h(3,14);for(let S=0;S<26;S++){let b=u()+u()-1,g=u()+u()-1,s=h(10,62)*(1-.5*Math.abs(g)),x=h(.5,1.7),w=m+b*v,M=y+g*E;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${h(.35,.8).toFixed(2)})`,p(Array.from({length:6},(T,z)=>[w+(z/5-.5)*s,M+(u()-.5)*.7]),T=>x*Math.sin(Math.PI*(.08+.84*T/5)),1)}}for(let[c,m,y]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(c+v*.4,m,y*v*.22,y*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[c,m,y]of i){let v=0,E=26,S=Array.from({length:E+1},(g,s)=>{let x=c+(s/E-.5)*y;return u()<.34&&(v+=(u()-.5)*3.4),[x,f(x,m+v+(s/E-.5)*9)]}),b=S.map((g,s)=>Math.max(.35,Math.sin(Math.PI*s/E)*h(.8,2.5)));p(S,g=>b[g],1)}}var Dc={};function Ed(e){if(Dc[e])return Dc[e];let t=document.createElement("canvas");t.width=t.height=io,s5(t.getContext("2d"),e);let n=Dc[e]=new pi(t);return n.name="painted "+e,n.wrapS=n.wrapT=$1,n.colorSpace=rn,n}var Hc={full:-.095,phone:-.14},zd=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);
  lit+=fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var Bc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Cc=new Map,ss=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Bc);function Td(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Bc))return null;let r=Bc[t],{rows:i,ids:a}=o,l=(d,u)=>i[a.getX(d)*20+r+u];return{count:a.count,getX:d=>l(d,0),getY:d=>l(d,1),getZ:d=>l(d,2)}}function kd(e,t,n){if(Cc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),i=new Float32Array(1024*r*4);i.set(n);let a=new Yn(i,1024,r,jr,K1);a.magFilter=a.minFilter=gn,a.needsUpdate=!0,Cc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Pc=e=>e.userData.treeRows?Cc.get(e.userData.treeTable).uniforms:null;var eo=[29.507,1.114,-3.097],Rd=6.75,Fc=[.96,.94,.87],Wc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},i5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function _d(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([f,p])=>new Uint8Array(t,4+n+f,p),i={count:o.count,levels:[]};i5.forEach(([f,p,,c],m)=>{let y=new Uint8Array(o.count*c);e.decodeVertexBuffer(y,o.count,c,r(o.streams[m])),i[f]=new p(y.buffer)});for(let f of o.levels){let p=new Uint8Array(f[2]*2);e.decodeIndexBuffer(p,f[2],2,r(f)),i.levels.push({index:new Uint16Array(p.buffer),error:f[3]})}let[a,l]=o.box,d=i.position,u=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let f=0;f<o.count;f++){for(let p=0;p<3;p++)u[f*3+p]=a[p]+d[f*4+p]/65535*l[p];h[f]=d[f*4+3]/65535}return{...i,position:u,sky:h}}function Ad(e,t,n){let o=new Ve,r=new Float32Array(t.count*2),i=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[f,p,c]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],m=.095*(p-1.1)+.85*Math.max(0,p-5);r[h*2]=.62*(f-m)-.74*(c-.12*Math.max(0,p-5)),r[h*2+1]=.16*p;for(let y=0;y<3;y++)i[h*4+y]=Math.min(255,Math.round(Fc[y]*Wc(p)*(.42+.62*t.sky[h])*255));i[h*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(i,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[a,l,d]=t.levels.map(h=>new we(h.index,1));o.setIndex(n?l:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ae(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?l:a,far:d,on:"near"}}),u}var{sin:is,cos:Ni,min:Ii,max:Oi,abs:qc,hypot:Gc,PI:Ld,exp:c5,log:kw,floor:Fi,round:Bd}=Math,Vc=(e,t=0,n=1)=>Ii(n,Oi(t,e)),ya=(e,t,n)=>e+(t-e)*n,Nc=1/2048,Oc=[8,12],Dd=[.4,.6],l5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},cs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ic=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],_n=e=>{let t=Gc(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Cd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),i=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(i,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),l=new Uint16Array(i.buffer),d=[],u=0;for(let h=0;h<o.chains;h++){let f=[];for(let p=0;p<l[h*4];p++,u++)f.push([a[u*4]*Nc+eo[0]+1.5,a[u*4+1]*Nc+eo[1]+9,a[u*4+2]*Nc+eo[2],.001*c5(a[u*4+3]/4096)]);d.push({P:f,row:l[h*4+1],leafy:l[h*4+2]===1,lobe:l[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var Wi=_n([.84,.242,.485]);function f5(e,t,n,o){let r=l5(n*7919+17),i=e.P,a=i.length,l=i[a-1],d=Oc[0]+Fi(r()*(Oc[1]-Oc[0]+1)),u=_n([(l[0]-t[0])/t[3]**2,(l[1]-t[1])/t[4]**2,(l[2]-t[2])/t[5]**2]),h=r()*6.28;for(let f=0;f<d;f++){let p=f===d-1,c=p?1:ya(.3,1,(f+.3+.5*r())/d),m=Ii(c*(a-1),a-1.001),y=Fi(m),v=i[y],E=i[y+1],S=[0,1,2].map(A=>ya(v[A],E[A],m-y)),b=_n([E[0]-v[0],E[1]-v[1],E[2]-v[2]]),g=_n(cs(b,qc(b[1])<.9?[0,1,0]:[1,0,0])),s=cs(g,b),x=h+f*2.39996,w=p?.15:ya(1.15,.7,c),M=_n([0,1,2].map(A=>b[A]*.9+(g[A]*Ni(x)+s[A]*is(x))*w+u[A]*.55+(A===1?-.22:0)+(r()-.5)*.25)),T=[0,1,2].map(A=>u[A]*.62+Wi[A]*.3+(A===1?.62:0)+(r()-.5)*.85),z=Ic(T,M),R=_n(T.map((A,H)=>A-M[H]*z));o({at:S,axis:M,normal:R,long:ya(Dd[0],Dd[1],r())*(p?1.08:1),cell:Fi(r()*16),seed:r(),bend:ya(.1,.42,r()),fold:ya(.1,.34,r()),out:u})}}var u5=.58,Hd=_n([Wi[0],Wi[1]+.75,Wi[2]]),d5=(e,t)=>{let n=9;for(let o of t)n=Ii(n,Gc((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Vc((.9-n)/.34)},m5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(i=>(e[i]-n[i])/u5):[0,0,0];return Vc(Ic(o,Hd)*.52+Ic(r,Hd)*.86,-1,1)},p5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],h5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function v5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((c,m)=>{c.leafy&&f5(c,t[c.lobe],m,y=>{y.seed<=o&&r.push({...y,row:c.row,lobe:t[c.lobe]})})});let i=new Map;for(let c of r){let m=i.get(c.row)||[0,0,0,0];for(let y=0;y<3;y++)m[y]+=c.at[y];m[3]++,i.set(c.row,m)}for(let c of i.values())for(let m=0;m<3;m++)c[m]/=c[3];let a=r.length,l=new Float32Array(a*45),d=new Int8Array(a*60),u=new Uint16Array(a*30),h=new Uint16Array(a*15),f=new Uint32Array(a*48),p=new Float32Array((n.length+a)*20);return n.forEach((c,m)=>p.set(c,m*20)),r.forEach((c,m)=>{let{at:y,axis:v,normal:E,long:S,cell:b,bend:g,fold:s}=c,x=cs(v,E),w=n.length+m,M=w*20;p.set(n[c.row],M),p.set(y,M+12),p.set(v,M+15),p[M+18]=c.seed,p[M+19]=Oi(-1,m5(y,c.lobe,i.get(c.row))-.95*d5(y,t));let T=S*.46,z=b%4/4,R=Fi(b/4)/4;for(let A=0;A<5;A++){let H=A/4,D=g*H,k=Ni(D),_=is(D),L=T*(1-.12*H);for(let B=0;B<3;B++){let C=m*15+p5[A][B],P=B-1,F=qc(P)*s;for(let U=0;U<3;U++)l[C*3+U]=y[U]+S*H*(v[U]*k-E[U]*_*.55)+x[U]*P*L*Ni(s)+E[U]*F*L*.8,d[C*4+U]=Bd(Vc((E[U]*k+v[U]*_)*.92-x[U]*P*s,-1,1)*127);u[C*2]=(z+.004+.121*B)*65535,u[C*2+1]=(R+.246-.242*H)*65535,h[C]=w}}for(let A=0;A<48;A++)f[m*48+A]=m*15+h5[A]}),{n:a,position:l,normal:d,uv:u,id:h,index:f,table:p}}function x5({chains:e},t=!1){let n=[],o=[],r=[],i=[],a=[],l=[],d=[],u=[],h=0;for(let f of e){let p=f.P[0][3],c=t?p>.1?9:p>.045?6:p>.016?4:3:p>.1?14:p>.045?9:p>.016?6:3,m=t&&f.leafy?[f.P[0],f.P.at(-1)]:f.P,y=m.length,v=null,E=0;for(let S=0;S<y;S++){let b=m[Oi(0,S-1)],g=m[Ii(y-1,S+1)],s=_n([g[0]-b[0],g[1]-b[1],g[2]-b[2]]);v||(v=qc(s[1])<.9?[0,1,0]:[1,0,0]);let x=_n(cs(s,v)),w=cs(x,s);v=w,S&&(E+=Gc(m[S][0]-m[S-1][0],m[S][1]-m[S-1][1],m[S][2]-m[S-1][2]));for(let M=0;M<=c;M++){let T=M/c*2*Ld,z=Ni(T),R=is(T),A=m[S][3]*(p>.045?1+.07*is(3*T+E*1.7)+.05*is(5*T-E*2.3):1);for(let H=0;H<3;H++){let D=x[H]*z+w[H]*R;n.push(m[S][H]+D*A),o.push(Bd(D*127))}o.push(0),r.push(M/c*2*Ld*Oi(.05,p)*.97,E*.16),i.push(f.row),a.push(m[S][3]),l.push(36+z*p,9.6+E*1.05+f.row*1.3,R*p)}if(S)for(let M=0;M<c;M++){let T=h+(S-1)*(c+1)+M,z=T+c+1,R=[T,T+1,z,z,T+1,z+1];d.push(...R),p>.02&&u.push(...R)}}h+=y*(c+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(i),girth:Float32Array.from(a),grain:Float32Array.from(l),near:Uint32Array.from(d),far:Uint32Array.from(u)}}function Pd(e,{keep:t,phone:n}){let o=v5(e,t),r=x5(e,n),i=new Ve,a=new Ve,l=(d,u,h,f,p=!1)=>d.setAttribute(u,new we(h,f,p));l(i,"position",r.position,3),l(i,"normal",r.normal,4,!0),l(i,"uv",r.uv,2),l(i,"_tree_id",r.id,1),l(i,"_girth",r.girth,1),l(i,"color",Uint8Array.from({length:r.girth.length*4},(d,u)=>u%4===3?255:Fc[u%4]*255*Wc(r.position[(u>>2)*3+1])),4,!0),l(i,"_grain",r.grain,3),i.setIndex(new we(r.near,1)),l(a,"position",o.position,3),l(a,"normal",o.normal,4,!0),l(a,"uv",o.uv,2,!0),l(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let d of[i,a])kd(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:i,leaf:a,far:new we(r.far,1),box:new et(new Z(...eo)).union(i.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:ht,cos:cn,PI:us,min:ds,max:Vi,abs:g5,exp:Ui,hypot:y5}=Math,Tr=us*2,Uc=(e,t,n)=>e+(t-e)*n,Gi=(e,t,n)=>{let o=ds(1,Vi(0,(n-e)/(t-e)));return o*o*(3-2*o)},$c=e=>e-Tr*Math.round(e/Tr),Fd=0,Wd=1,qi=2,ls=8,fs=9,jc=10,Ao=No.log.len/2,w5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],wa={x:-.21,long:.22,wide:.56},_o={x:-.43,a:.98,r:.044,out:.036},b5=(e,t)=>Ui(-(((e-wa.x)/wa.long)**4)-(t/wa.wide)**4);function sn(e,t){t=$c(t);let n=Vi(0,e),o=ds(Ao-e,Ao+e),r=Vi(0,-cn(t)),i=b5(e,t),a=No.log.r+.01*n+.055*n*n+.026*r*r-.01*Gi(-.35,-.72,e);for(let[d,u,h]of w5)a+=u*Gi(.2,.76,e)**1.35*Ui(-(($c(t-d)/h)**2));a+=.011*cn(t-.8)*(1-2.1*(e/Ao)**2),a+=(1-i)*(.0048*ht(3*t+1.3+e*2.1)+.0036*ht(5*t-e*3.4)+.0042*ht(11*t+1.8*ht(e*5.1+t)+e*2.3)*(.55+.45*ht(e*6.3+t*3)))-.0065*i;let l=y5((e-_o.x)*.9,$c(t-_o.a)*No.log.r)/.1;return a+=.03*Ui(-l*l),a-.009*Gi(.022,0,o)}var S5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Nd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(i,a)=>{let l=2*a-1,d=Ao*(n?Math.sign(l)*(1-(1-g5(l))**1.25):l),u=us-i*Tr;e.put(t(d,u,sn(d,u)),d,u,Fd)});for(let i of[-1,1])e.id=i<0?0:1,e.net(n?3:1,n?64:16,(a,l)=>{let d=a*Tr*i-us,u=sn(i*Ao,d)*l;e.put(t(i*(Ao+.003*(1-l*l)),d,u),l,d,Wd)});{let i=n?16:6,a=sn(_o.x,_o.a)-.04,l=new Z(...t(_o.x,_o.a,a)),d=new Z(...t(_o.x-.03,_o.a-.1,a+.1)).sub(l).normalize(),u=.04+_o.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,_o.r],[u,_o.r-.004]],Fd,i,p=>1+.05*ht(3*p+1)+.03*ht(5*p)),e.id=3;let[h,f]=M5(d);e.net(n?2:1,i,(p,c)=>{let m=p*Tr,y=(_o.r-.004)*c*(1+.05*ht(3*m+1)+.03*ht(5*m)),v=l.clone().addScaledVector(d,u+.002*(1-c)).addScaledVector(h,cn(m)*y).addScaledVector(f,ht(m)*y);e.put(v.toArray(),c,m,Wd+.5)})}n&&S5.forEach(([i,a,l,d,u],h)=>{e.id=h;let f=5,p=20,c=v=>1+.13*ht(3*v+h*2.1)+.09*ht(5*v+h)+.05*ht(8*v+h*1.7),m=(v,E)=>{let S=E*c(v),b=Vi(-Ao+.004,ds(Ao-.004,i+l*S*cn(v))),g=a+d*S*ht(v),s=u*(1-E**2.4)*(.8+.12*ht(b*61+h)+.12*ht(g*15+b*23))-.004*E**4;return[b,g,s]};e.net(f,p,(v,E)=>{let[S,b,g]=m(-v*Tr,E);e.put(t(S,b,sn(S,b)+g),1-E,Qt(h*7.7+v*p),qi)});let y=Math.round(20+200*l);for(let v=0;v<y;v++){let E=(v+.6*Qt(v+h*31))/y*Tr,S=.72+.26*Qt(v*3.1+h),[b,g,s]=m(E,S),x=sn(b,g)+s,w=.013+.014*Qt(v*5.3+h*3),M=.0034+.0022*Qt(v*9.1),T=new Z(...t(b,g,x-.002)),z=new Z(...t(b,g,x+.01)).sub(T).normalize(),R=new Z(...t(b+.012*cn(E),g+.05*ht(E),x)).sub(T).normalize(),A=z.clone().cross(R).normalize(),H=T.clone().addScaledVector(R,w*.78).addScaledVector(z,w*.55);H.y-=w*.3;let D=e.count;e.put(T.clone().addScaledVector(A,M).toArray(),.3,Qt(v),qi+.5),e.put(T.clone().addScaledVector(A,-M).toArray(),.3,Qt(v),qi+.5),e.put(H.toArray(),.95,Qt(v),qi+.5),e.index.push(D,D+1,D+2)}})}var M5=e=>{let t=new Z(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Z().crossVectors(e,t)]};function Od(e,t,n){for(let r=0;r<7;r++){let i=-.55+2.7*(r/6)+.2*(Qt(r)-.5),a=.13+.08*Qt(r*3+1),l=.15+.07*Qt(r*5+2),d=[cn(i),ht(i)],u=10,h=p=>{let c=t[0]+d[0]*a*p,m=t[1]+d[1]*a*p;return new Z(c,n(t[0],t[1])-.01+l*(1.62*p-1.02*p*p),m)};e.id=r;let f=new Z(-d[1],0,d[0]);for(let p of[-1,1])for(let c=1;c<=u;c++){let m=.1+.88*c/u,y=h(m),v=h(ds(1,m+.085)).sub(y),E=.056*ht(us*ds(1,.18+.82*m))**.7+.004,S=e.count,b=y.clone().addScaledVector(f,p*E).addScaledVector(v,.9);b.y-=E*.3;let g=.5+.5*Qt(c+r*11);e.put(y.toArray(),m,g*.55,fs),e.put(y.clone().add(v).toArray(),m,g*.7,fs),e.put(b.toArray(),m,g,fs),p<0?e.index.push(S,S+1,S+2):e.index.push(S+1,S,S+2)}}}function Id(e,t,n){t.forEach(([o,r,i,a,l,d],u)=>{for(let h=0;h<d;h++){let f=x=>Qt(u*17.3+h*5.9+x),p=o+.05*(f(1)-.5),c=r+.05*(f(2)-.5),m=Math.atan2(a,i)+2.3*(f(3)-.5),y=l*1.3*(.5+.62*f(4)),v=y*(.22+.55*f(5)),E=.0044+.0034*f(6),S=m+1.57+.8*(f(7)-.5),b=n(p,c)-.008,g=e.count,s=(x,w,M,T)=>e.put([p+cn(m)*v*x+cn(S)*E*M*T,b+y*w,c+ht(m)*v*x+ht(S)*E*M*T],w,f(8),jc);e.id=u+h;for(let[x,w,M]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let T of[-1,1])s(x,w,M,T);s(1,1-.12*f(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function qd(e,t,n){let o=new Z(-ht(t.rod.az),0,cn(t.rod.az)),r=n?8:4;t.rests.forEach((i,a)=>{let l=new Z(i.f,i.g+i.h,i.r),d=a?[-.055,.035]:[-.02,.03],u=i.h+.1,h=a?1:1.25,f=n?a?9:5:2,p=Array.from({length:f+1},(m,y)=>{let v=y/f,E=1-v,S=ht(us*v)*u*.03;return[l.x+d[0]*E+S*ht(v*6+a*2),l.y-.01-u*E,l.z+d[1]*E+S*cn(v*5+a)]}),c=m=>1+(n?.16*Ui(-(((m-.46)/.05)**2))+.22*Gi(.86,1,m):0);e.id=10+a,e.cord(p,m=>Uc(.0148,.0112,m)*c(m),ls,r);for(let[m,y,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let E=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*y],[.03+.012*y*8,y]].map(([g,s])=>{let x=l.clone().addScaledVector(o,m*g*v*h);return x.y+=s,x.toArray()});e.id=12+a*2+(m>0?1:0),e.cord(n?E:[E[0],E[2],E[4]],g=>Uc(.0104,.0064,g),ls,r);let S=new Z(...E[4]),b=S.clone().sub(new Z(...E[3])).normalize();n&&e.turned(S.toArray(),b.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],ls+.5,r)}if(a&&n){let y=new Z(...p[5]);e.id=17,e.cord([y.toArray(),[y.x-.012,y.y+.013,y.z-.016],[y.x-.02,y.y+.03,y.z-.025]],v=>Uc(.0075,.005,v),ls,6),e.turned([y.x-.02,y.y+.03,y.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],ls+.5,6)}})}var Gd=`

float cwBark(vec2 q) {
  float broad = abs(cwNoise(q * vec2(5.2, 33.) + 9.) - .5) * 2., fine = abs(cwNoise(q * vec2(15., 71.) + 31.) - .5) * 2.;
  return .70 * smoothstep(.03, .40, broad) + .30 * smoothstep(0., .40, fine); }
vec3 cwOak(vec2 q, vec2 sun, float px, float near) {
  float slow = cwNoise(q * vec2(3.1, 5.) + 3.), dab = cwNoise(q * vec2(9., 54.) + 17.); vec2 w = q + vec2(0., .022 * (slow - .5));
  float h = cwBark(w), soft = 4. * px, cleft = 1. - smoothstep(.12 - soft, .56 + soft, h), rise = h - cwBark(w + sun * .0080);
  vec3 c = mix(vec3(.150, .098, .068), vec3(.268, .192, .130), smoothstep(.50, .96, h)); c *= mix(vec3(.88, .95, 1.10), vec3(1.10, 1.02, .90), smoothstep(.25, .75, slow)) * (.86 + .28 * dab);
  c = mix(c, vec3(.062, .038, .034), cleft * .92);
  c += vec3(.240, .165, .085) * clamp(rise * 1.3, 0., .8) * mix(.35, 1., near); return c * (1. + .80 * clamp(rise, -.5, 0.)); }
vec3 cwMoss(vec3 p, vec3 n, float up, float r, float tip, float near) {
  float tuft = cwNoise(vec2(p.x + p.y * .8, p.z - p.y * .5) * 120.), bed = cwNoise(vec2(p.x - p.y, p.z) * 27.), fine = mix(.5, cwNoise(vec2(p.x + p.y * .6, p.z + p.y * .7) * 330.), near);
  float t = .10 + .42 * smoothstep(-.2, .95, n.y) + .20 * up + .55 * (tuft - .5) * mix(.5, 1., near) + .34 * (bed - .5) + .22 * (fine - .5) + tip * (.26 + .18 * r);
  return mix(mix(vec3(.052, .076, .020), vec3(.158, .204, .046), smoothstep(0., .45, t)), vec3(.370, .400, .092), smoothstep(.42, .95, t)); }
vec3 cwLog(vec3 p, vec3 n, vec4 m, float kind, float part, float id, float px, float near) {
  vec3 c; float belly = smoothstep(-.85, .55, n.y);
  if (kind < .5) {
    bool stub = id > 1.5; float x = stub ? m.y + 3. : m.x, a = stub ? m.x * 1.2 : m.y; vec2 q = vec2(x, a * .250), sun = normalize(vec2(.485, .84 * cos(a) - .242 * sin(a)));
    c = cwOak(q, stub ? vec2(0., 1.) : sun, px, near);
    if (!stub) {
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${wa.x.toFixed(3)})) / ${wa.long.toFixed(3)}, da = a / ${wa.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Ao-.012).toFixed(3)}, ${Ao.toFixed(3)}, abs(x));
    }
  } else if (kind < 1.5) {
    bool stub = part > .25; float R = stub ? .034 : .262, rr = m.x, a = m.y; vec2 w = rr * R * vec2(sin(a), cos(a)), q = w - vec2(.10, .07) * R * (1. - rr); float r = length(q) / R, t = atan(q.y, q.x), many = stub ? 5. : 15.;
    float wave = r + .020 * sin(3. * t + 1.) * r + .030 * (cwNoise(w * 13. / R * .262) - .5), turns = wave * many + .7 * cwNoise(vec2(wave * 9., 1.));
    c = mix(vec3(.390, .232, .112), vec3(.660, .480, .280), smoothstep(.08, .84, r)); float line = .5 + .5 * sin(6.2832 * turns); c *= 1. - .27 * line * line * (1. - smoothstep(.30, .95, fwidth(turns)));
    c *= .87 + .26 * cwNoise(w * vec2(9., 31.)); c = mix(c, vec3(.560, .500, .400), .26 * smoothstep(.35, .8, cwNoise(w * 11. + id * 5.)));
    for (int k = 0; k < 4; k++) { float f = float(k), at_ = 1.571 * (f + .8 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - at_ + 3.1416 + .10 * (cwNoise(vec2(r * 7., f + id * 9.)) - .5), 6.2832) - 3.1416) * r * R, reach = .22 + .50 * cwHash(vec2(f, id + 7.)), wide = .0036 * smoothstep(reach, 1.05, r); c *= 1. - .74 * (1. - smoothstep(wide, wide + .0008 + px, off)) * step(.0002, wide); }
    float rind = rr + .012 * sin(a * 11. + 2. * sin(a * 3.)) + .010 * sin(a * 23.); float bark = smoothstep(.905 - px * 3., .915 + px * 3., rind), quick = smoothstep(.86, .905, rind) * (1. - bark);
    c = mix(c, vec3(.300, .178, .090), quick * .75); return mix(c, mix(vec3(.130, .082, .058), vec3(.330, .236, .155), smoothstep(.93, 1., rind) * cwNoise(vec2(a * 9., rr * 60.))), bark) * mix(.72, 1.06, smoothstep(-1., .7, cos(a) * rr));
  } else if (kind < 2.5) return cwMoss(p, n, m.x, m.y, part * 2. * m.x, near) * mix(.62, 1., belly);
  else if (kind < 8.5) {
    if (part > .25) return vec3(.640, .470, .280) * (.82 + .30 * cwNoise(vec2(m.y * 900., m.x * 9.)));
    float ring = cwNoise(vec2(m.y * 60. + id * 9., m.x * 2.)), long_ = cwNoise(vec2(m.y * 9. + id * 3., m.x * 15.)); c = mix(vec3(.120, .076, .052), vec3(.290, .204, .134), .30 + .75 * (long_ - .2)); c *= 1. - .30 * smoothstep(.62, .80, ring); c = mix(c, vec3(.190, .215, .070), .55 * smoothstep(.62, .80, cwNoise(vec2(m.y * 14. + id, m.x * 3.))));
    c *= mix(.62, 1.12, smoothstep(-.5, .9, .5 * n.y + .8 * n.x)); return c;
  } else if (kind > 9.5) {
    return mix(mix(vec3(.070, .135, .022), vec3(.265, .375, .054), smoothstep(.02, .55, m.x)), mix(vec3(.440, .520, .092), vec3(.620, .585, .115), m.y), smoothstep(.45, 1., m.x) * .85);
  } else { c = mix(vec3(.130, .205, .042), vec3(.420, .520, .112), m.y * .8 + .28 * m.x * m.y); return c * (.62 + .48 * smoothstep(0., .45, m.x)); }
  return c * mix(vec3(.50, .58, .66), vec3(1.10, 1.03, .92), belly);
}
`;var{sin:rr,cos:Kc,tan:E5,max:Zc,min:Xc,abs:Yc,hypot:z5,atan2:T5}=Math,k5=(e,t,n)=>{let o=Xc(1,Zc(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Vd=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=Zc(n,sn(e+o,t+r)-.1*Yc(o)-.012*Yc(r));return n};function Qc(e,t,n){let o=(n-.5)*2*to.half+.03*Kc(t*9),r=Yc(o),i=Math.sign(o),a=to.from+to.wide*t+.012*rr(n*5.2+t*3)*(1-.4*t),l=Xc(t,1-t)<.004||Xc(n,1-n)<.004?-.0055:0,d=t*6.2832,u=i>0?1.1:3.4,h=k5(.75,1.95,r),f=(.0022+.0165*h)*(.62*rr(d*3.35+u+.7*rr(d*1.3+u))+.38*rr(d*6.2+u*2+1.1*n)),p=.0046*rr(d*1.6+o*2.1)*rr(d*.9-o*1.7+1),c=.0105+.0125*h+f+p+l,m,y;if(r<=to.turn){let v=Vd(a,o)+c;m=v*rr(o),y=v*Kc(o)}else{let v=Vd(a,i*to.turn),E=(r-to.turn)*to.down;m=i*v*rr(to.turn)+i*c*(1+.5*h)+i*.05*E*E,y=v*Kc(to.turn)-E;let S=T5(m,y),b=sn(a,S)+.005+Zc(0,c*.5),g=z5(m,y);g<b&&(m*=b/g,y>0&&(y*=b/g))}return he(m,y+e.axisY+a*E5(e.pitch),a)}var R5=he(.8,.55,.24).normalize(),Ud=e=>{let t=e.dot(R5)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:co,cos:bo,PI:$d}=Math,Jc=24,_5=5.5/Jc;function A5({net:e,log:t}){let n=he(bo(e.up),co(e.up),0),o=he(0,co(t.pitch),bo(t.pitch));o.addScaledVector(n,-o.dot(n)).normalize();let r=he(e.butt.f,e.butt.y,e.butt.r),i=l=>r.clone().addScaledVector(n,l),a=e.hoop*.5;return{axis:n,across:o,normal:n.clone().cross(o),on:i,r:a,center:i(e.handle+a)}}var L5=.33;function ms({axis:e,across:t,center:n,r:o},r,i){i=Math.max(0,i);let a=he(e.x,0,e.z).normalize(),l=Math.min(1,i*1.25),d=e.clone().lerp(a,l*l*(3-2*l)),u=o*(1-.1*i)*Math.sqrt(1-.972*i**3.2),h=n.clone().addScaledVector(d,u*bo(r)).addScaledVector(t,u*co(r));return h.y-=L5*i**.92+.01*co(3*r+1)*i,h}function jd(e,t){let n=A5(t),{axis:o,across:r,normal:i,on:a,r:l,center:d}=n,{handle:u}=t.net,h=[.31,.56,.83],f=y=>.0065*co($d*y)*co(3.1*y+.6),p=y=>{let v=co(y*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(y,v)=>{let E=Ze*y,S=Math.round(y*10)%10,b=h.reduce((M,T,z)=>M+.0032*Math.exp(-(((v-T)/.03)**2))*(.45+.55*bo(E-z*2.2)),0),g=.0162-.0038*v+b,s=a((u+.02)*v).addScaledVector(r,g*bo(E)+f(v)).addScaledVector(i,g*co(E)),x=.5*p(S*7.3)+.3*p(S*3.1+Math.floor(v*5+S*.37))+.2*p(S+Math.floor(v*13)*1.7),w=h.reduce((M,T,z)=>M+Math.exp(-(((v-T)/.022)**2))*Math.max(0,bo(E-z*2.2))**3,0);e.point(s,11039807,(.74+.46*x)*(1-.52*Math.min(1,w))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*Ud(r.clone().multiplyScalar(bo(E)).addScaledVector(i,co(E))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let y=0;y<5;y++)e.tube(a(.226+y*.0052),a(.2312+y*.0052),.0198,.0198,y%2?13214052:14333564,10,!1);for(let y of[-1,1])e.tube(a(u-.125).addScaledVector(r,y*.012),a(u+.012).addScaledVector(r,y*.026),.0085,.0115,11040069,8);for(let y=0;y<9;y++)e.tube(a(u-.108+y*.006),a(u-.1022+y*.006),.0225,.0228,y%2?13214052:14663044,10,!1);e.grid(48,8,(y,v)=>{let E=Ze*v,S=-Ze*y,b=l+.0125*bo(S),g=d.clone().addScaledVector(o,b*bo(E)).addScaledVector(r,b*co(E)).addScaledVector(i,.0125*co(S)),s=.5+.5*co(S*2+.7),x=p(Math.round(y*8)*5.1+Math.floor(v*9+y*3));e.point(g,11369029,(.76+.22*s+.2*x)*Ud(o.clone().multiplyScalar(bo(S)*bo(E)).addScaledVector(r,bo(S)*co(E)).addScaledVector(i,co(S))))});let c=12;for(let y of[-1,1])for(let v=0;v<Jc;v++)e.grid(c,1,(E,S,b,g)=>{let s=Ze*(v/Jc+y*_5*S),x=ms(n,s,S),w=ms(n,s+y*.04,Math.min(1,S+.02)).sub(ms(n,s,S-.02)).normalize(),M=he(x.x-d.x,.15,x.z-d.z).normalize(),T=w.clone().cross(M).normalize();x.addScaledVector(T,(E-.5)*.0044).addScaledVector(M,y*.001),g===0&&x.lerp(d.clone().addScaledVector(o,l*bo(s)).addScaledVector(r,l*co(s)),.8),e.point(x,y>0?13216626:11242071,1-.34*S)},v%2?!1:[1,5]);let m=ms(n,0,1).add(ms(n,$d,1)).multiplyScalar(.5);e.blob(m.x,m.y+.004,m.z,.046,.008,.046,11769184,0,8)}var{sin:ho,cos:Io}=Math,ps=-.23,Kd=11102266,kr=13933150,D5=6109732,An=14265176,H5=7027234;function Xd(e,t,n,o){let r=t.yaw+.27,i=t.f+.012,a=t.r-.095,l=n(i,a),d=(m,y,v)=>{let E=m*Io(r)-v*ho(r),S=m*ho(r)+v*Io(r);return he(i+E,l+y+E*Math.tan(t.tiltF)+S*Math.tan(t.tiltR),a+S)},u=(m,y)=>{let v=e.mark().vertex;y();for(let E=v;E<e.mark().vertex;E++)o[E]=[-1,m]},h=0;function f(m,y,v,E,S,b,g,{tilt:s=0,coat:x=null,far:w=!0}={}){let M=[],T=[E,S,b],z=T.indexOf(Math.max(E,S,b));x===null&&h++;for(let R of[-.5,.5])for(let A of[-.5,.5])for(let H of[-.5,.5])M.push(d(m+R*E*Io(s)-A*S*ho(s),y+A*S*Io(s)+R*E*ho(s),v+H*b));for(let[R,A,H,D,k]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[R,A,H,D].map(_=>{let L=e.point(M[_],g,k),B=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((C,P)=>C*T[P]);return o[L]=x===null?[B[z]-20-h*.37%5,B[0]+B[1]+B[2]-B[z]+h*.119]:[-1,x],L}),w)}let p=(m,y)=>[.176-ho(ps)*m+Io(ps)*y,.216+Io(ps)*m+ho(ps)*y],c=(m,y,v,E,S,b,g,s)=>f(...p(m,y),v,S,E,b,g,{tilt:ps,...s});f(0,.012,0,.3,.02,.508,D5),f(0,.15,0,.284,.01,.49,8015665);for(let m of[-1,1]){for(let y=0;y<2;y++)f(.151*m,.054+y*.1075,0,.02,.1055,.506,[10247989,Kd][y]);f(0,.1075,.256*m,.29,.213,.02,10641976),f(.151*m,.2195,0,.027,.011,.536,kr),f(0,.2195,.2565*m,.276,.011,.024,kr);for(let y of[-1,1])for(let v=0;v<6;v++){let E=.0205+v*.0352;v%2?f(.1555*y,E,.2565*m,.0125,.0335,.0205,8145963,{far:!1}):f(.151*y,E,.261*m,.0208,.0335,.0125,8868911,{far:!1})}for(let y of[-1,1])u(2,()=>{f(.147*y,.0195,.2675*m,.034,.037,.003,An,{coat:2,far:!1}),f(.1625*y,.0195,.252*m,.003,.037,.034,An,{coat:2,far:!1})});f(.1625,.196,.165*m,.003,.036,.052,An,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*m-.028),d(.1665,.2205,.165*m+.028),.0062,.0062,An,8))}c(.15,0,0,.262,.014,.492,Kd);for(let m of[-1,1]){c(.15,0,.2555*m,.3,.03,.025,kr);for(let y of[.014,.286])c(y,.0165,.2505*m,.034,.003,.039,An,{coat:2,far:!1})}c(.0115,0,0,.023,.03,.488,kr),c(.2885,0,0,.023,.03,.488,kr),u(3,()=>e.grid(12,6,(m,y)=>{let v=-m*Ze,E=(y-.5)*.172,S=.0105+.03*ho(Math.PI*y)**.55,b=.0062+.003*ho(Math.PI*y)**2,[g,s]=p(.158+1.5*b*Io(v),S+b*ho(v));e.point(d(g,s,E),H5,.92+.22*ho(v))}));for(let m of[-1,1])c(.158,.01,.086*m,.03,.006,.024,An,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,An,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,An,8)}),c(.3,-.006,0,.026,.004,.034,An,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,kr),f(-.02,.18,.136,.01,.05,.226,kr);for(let[m,y,v,E]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let S=e.mark().vertex;e.grid(9,14,(b,g,s,x)=>{let[w,M]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][x],T=-b*Ze;e.point(d(m+w*Io(T),M,y+w*ho(T)),x===3||x===4||x===5?v:x===9?3810327:E,.94+.1*Io(T))}),e.tube(d(m+.046,.18,y),d(m+.066,.16,y+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([m,y],v)=>{let E=v===2?.03:.034,S=v===2?1.12:.92,b=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,y],[.0205,.12,y],[.011,.134,y],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(b.length-1,10,(s,x,w,M)=>{let[T,z,R]=b[M],A=-s*Ze;e.point(d(m+S*T*Io(A),.158+.0238*S+S*T*ho(A),E+S*z+.012),R,.96+.06*ho(A))});for(let s=g;s<e.mark().vertex;s++)o[s]=[-1,3]}),c(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([m,y,v,E],S)=>{let b=(g,s,x)=>{let[w,M]=p(y+g,-.0112-s);return d(w,M,m+x)};e.tube(b(-.017,.004,0),b(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let s=-.9+g*.45,x=e.point(b(.01,.004,0),E,.82);e.point(b(.012-.036*Io(s),.013+.005*(g%2),.038*ho(s)),E,1.12),e.point(b(.002,.006,.012*(g<2?-1:1)),E,.95),e.face(x,x+1,x+2,void 0,!1)}})}var B5=`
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
`,it={f:-1.21,r:-.865,halfF:.568,halfR:.824},C5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},P5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],el=.235,Rr=.0135;function Zd(e,t,n,o){let r=Za({lod:!0}),{sin:i,cos:a,hypot:l,min:d,max:u,exp:h,PI:f}=Math,p=[],c=(I,V,O,W)=>{let Y=r.grid(I,V,O,W);return p.push([Y,I,V]),Y},m=(I,V)=>t(e.x+I,e.z+V),{hat:y,mug:v,kettle:E,book:S}=C5,b=(I,V,O)=>{let W=d(1,u(0,(O-I)/(V-I)));return W*W*(3-2*W)},g=[n.kit.f+.012,n.kit.r-.095],s=n.kit.yaw+.27,x=(I,V)=>{let O=0;for(let[ce,xe,te]of[y,v,E,S])O=u(O,1-b(te,te+.1,l(I-ce,V-xe)));let W=I-g[0],Y=V-g[1],ne=W*a(s)+Y*i(s),ie=Y*a(s)-W*i(s);return u(O,1-b(0,.09,l(u(0,Math.abs(ne)-.165),u(0,Math.abs(ie)-.27))))},w=(I,V)=>{let O=1-x(I,V),W=d(it.halfF-Math.abs(I-it.f),it.halfR-Math.abs(V-it.r)),Y=.0205+.0022*i(11*I+7*V)+.0016*i(17*V-9*I);for(let[ne,ie,ce,xe,te,le]of P5){let pe=ce-ne,ue=xe-ie,ve=l(pe,ue),ge=((I-ne)*pe+(V-ie)*ue)/(ve*ve),Ee=((I-ne)*ue-(V-ie)*pe)/ve+.018*i(ge*5+ne*9);ge>-.15&&ge<1.15&&(Y+=O*te*h(-Ee*Ee/(le*le*(Ee>0?.6:1.5)))*i(f*d(1,u(0,(ge+.15)/1.3)))**.8)}return m(I,V)+Y-.0095*(1-b(0,.055,W))};function M(I,V){let O=it.f+it.halfF*(2*V-1)+.03*(2*I-1)+.014*i(I*13+V*4),W=it.r+it.halfR*(2*I-1)-.03*(2*V-1)+.012*i(17*V+I*3),Y=0,ne=(el-2*it.halfF*(1-V)-2*it.halfR*(1-I))/Math.SQRT2;if(ne>0){let ie=d(f,ne/Rr),ce=Rr*i(ie)-u(0,ne-f*Rr),xe=ne-ce;Y=Rr*(1-a(ie))+.006*b(f*Rr,.11,ne),O-=xe/Math.SQRT2,W-=xe/Math.SQRT2}return he(O,w(O,W)+Y,W)}let T=[],z=(I,V)=>{let O=r.mark().vertex;V();for(let W=O;W<r.mark().vertex;W++)T[W]=[-1,I]};r.grid(28,40,(I,V)=>{T[r.point(M(I,V),16048049,.97+.03*i(9*I+V*7))]=[I,V]});for(let I of[0,1])for(let V=0;V<49;V++){let O=(V+.5)/49,W=.026+.007*i(V*17);r.grid(2,1,(Y,ne)=>{let ie=M(O+(Y-.5)*.0085*(1-.45*ne)+.004*i(V*5)*ne,I+(2*I-1)*W*ne);ie.y-=.007*ne,r.point(ie,V%3?14796439:12878945,1-.23*ne)})}let R=[0,.012],A=[0,.007];for(let I=1;I<30;I++)R.push(.012+.976*I/30);R.push(.988,1);for(let I=1;I<28;I++)A.push(.007+.986*I/28);A.push(.993,1),r.grid(A.length-1,R.length-1,(I,V,O,W)=>{let Y=Qc(n.log,R[O],A[W]);T[r.point(Y,16777215,1)]=[R[O]-3,A[W]]});for(let I of[0,1])for(let V=0;V<31;V++){let O=Qc(n.log,.012+.976*(V+.5)/31,I),W=I?1:-1;r.grid(1,2,(Y,ne)=>{let ie=O.clone(),ce=Y*Ze;ie.x+=W*(.003+.006*ne*i(V*7))+.0062*(1-.25*ne)*a(ce),ie.y+=.004-ne*(.05+.008*i(V*5)),ie.z+=.0072*(1-.25*ne)*i(ce)+.008*i(V*3)*ne,r.point(ie,V%4?15521448:6263440,1.04-.2*ne)})}let[H,D]=y,k=w(H,D),_=(m(H+.18,D)-m(H-.18,D))/.36,L=(m(H,D+.18)-m(H,D-.18))/.36;function B(I,V,O){let W=V*a(I),Y=V*1.065*i(I);return he(H+W,k+O+W*_+Y*L,D+Y)}c(16,40,(I,V,O,W)=>{let Y=Ze*I,ne=.233*V*(1+.029*i(3*Y)+.016*a(5*Y)),ie=.01+V*V*(.022+.019*i(2*Y+.6)+.017*i(Y*3));r.point(B(Y,ne,ie),W===16?13080658:15779444,(W%2?.92:1)*(.88+.06*i(11*Y)+.13*V)*(1-.24*b(.8,.52,V)*b(.44,.52,V))),T[r.mark().vertex-1]=[.233*V-9,1.2*I]});let C=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;c(C.length-1,36,(I,V,O,W)=>{let[Y,ne]=C[W],ie=-Ze*I;!O&&W&&(P+=l(Y-C[W-1][0],ne-C[W-1][1]));let ce=r.point(B(ie,Y*(1+.027*i(3*ie)),ne+.003*a(2*ie)),W===1||W===2?9913399:15251816,.89+.085*i(ie*19)+.08*a(ie*5)+.1*V);W>2&&(T[ce]=[P-8.7,1.2*I])});for(let I of[-1,1])r.grid(7,2,(V,O)=>{let W=2.53+I*O*.42;r.point(B(W,.117+.021*(V-.5)+.062*O,.061-.017*O+.009*i(5*O)),11227201,.9+.17*i(O*4))});let[F,U]=v,X=w(F,U)-.002,re=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];z(1,()=>{c(re.length-1,28,(I,V,O,W)=>{let[Y,ne]=re[W],ie=-Ze*I;r.point(he(F+Y*a(ie),X+ne,U+Y*i(ie)),W>=11?9061660:W>=5&&W<=8?3431268:16773072,W<9?.96+.08*a(ie)+.04*i(ie):W<11?.7:.78+.16*a(ie))}),c(12,8,(I,V)=>{let O=V*3.5-.18,W=-I*Ze,Y=.034+.0075*a(W);r.point(he(F+.0075*1.45*i(W),X+.058+Y*a(O),U+.054+Y*i(O)),16771013,.94+.08*a(W))})}),W5(r,S,w,T),jd(r,n),Xd(r,n.kit,w,T),z(1,()=>N5(r,c,E[0],w(E[0],E[1])-.002,E[1]));let J=r.finish("Tea on the fishing bank"),j=J.geometry.attributes.normal,Q=new Z,oe=new Z;for(let[I,V,O]of p)for(let W=0;W<=V;W++){let Y=I+W*(O+1),ne=Y+O;Q.fromBufferAttribute(j,Y).add(oe.fromBufferAttribute(j,ne)).normalize(),j.setXYZ(Y,Q.x,Q.y,Q.z),j.setXYZ(ne,Q.x,Q.y,Q.z)}J.position.set(e.x,0,e.z),J.castShadow=!0;let ae=new Float32Array(J.geometry.attributes.position.count*2).fill(-1);T.forEach((I,V)=>ae.set(I,2*V)),J.geometry.setAttribute("blanket",new we(ae,2));let ee=J.material;o(ee);let K=ee.onBeforeCompile,G=ee.customProgramCacheKey.bind(ee),N=(I,V,O)=>`near_=max(near_,1.-smoothstep(0.,${O.toFixed(3)},length(vBankAt-vec2(${I[0].toFixed(3)},${I[1].toFixed(3)}))-${V.toFixed(3)}));`;return ee.onBeforeCompile=(I,V)=>{K.call(ee,I,V),I.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),I.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+B5+F5+I.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*it.halfR).toFixed(3)},${(2*it.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*it.halfF).toFixed(3)},${(2*it.halfR).toFixed(3)}); float crease=${el.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Rr*1.6*Math.SQRT2).toFixed(4)},${(Rr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(el-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${N(y,.205,.085)} ${N(v,.05,.05)} ${N(E,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(O=>O.toFixed(3)).join(",")}); q=vec2((${a(s).toFixed(4)})*q.x+(${i(s).toFixed(4)})*q.y,(${a(s).toFixed(4)})*q.y-(${i(s).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${S[0].toFixed(3)},${S[1].toFixed(3)}); q=vec2((${a(ba).toFixed(4)})*q.x+(${i(ba).toFixed(4)})*q.y,(${a(ba).toFixed(4)})*q.y-(${i(ba).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
        diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.37,.45),near_*near_*(3.-2.*near_)*.9);
        { vec3 n=normalize(vBankN); if(n.y<0.)n=-n; diffuseColor.rgb*=mix(vec3(.72,.75,.86),vec3(1.04,1.01,.97),smoothstep(.78,.99,n.y))*(1.+.42*dot(n.xz,vec2(.87,.50))); }
      }else if(vBlanket.x<-10.){
        diffuseColor.rgb=boxWood(diffuseColor.rgb,vBlanket,length(fwidth(vBankAt)));
      }else if(vBlanket.x<-6.){

        vec2 p=(vBlanket+vec2(9.,0.))*vec2(111.,111.), w=max(fwidth(p),1e-4);
        float near_=1.-smoothstep(.22,.7,max(w.x,w.y)), row=fract(p.x)-.5;
        float strand=abs(fract(p.y*1.4+abs(row)*1.3+floor(p.x)*.37)-.5);
        diffuseColor.rgb*=1.+near_*(.30*(strand-.25)*2.-.34*smoothstep(.34,.5,abs(row))+.05)+.10*slub(vec2(p.x*.9,p.y*.22));
      }else if(vBlanket.x<-1.5){
        diffuseColor.rgb=throwWool(vBlanket+vec2(3.,0.),normalize(vBankN),normalize(vBankEye));
      }else if(vBlanket.y>.5){
        diffuseColor.rgb=bankGloss(diffuseColor.rgb,normalize(vBankN),normalize(vBankEye),vBlanket.y);
      }`)},ee.customProgramCacheKey=()=>G()+"-blanket",J}var Yd=(2*to.half-2*to.turn)*to.down+2*to.turn*.262,F5=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${to.wide.toFixed(2)},${Yd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Yd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${to.wide.toFixed(2)}-m.x);
  float e=px.y+.0012, s=px.x+.0012;
  vec3 teal=mix(vec3(.055,.196,.222),vec3(.108,.300,.318),clamp(.5+.9*slub(vec2(m.x*23.,m.y*4.))+.7*slub(vec2(m.x*5.,m.y*31.)+9.),0.,1.)), cream=vec3(.86,.72,.46), ochre=vec3(.72,.36,.078), c=teal;
  c=mix(c,cream,smoothstep(.0215-s,.0215+s,side_)*(1.-smoothstep(.0365-s,.0365+s,side_)));
  c=mix(c,cream,max(smoothstep(.050-e,.050+e,end)*(1.-smoothstep(.074-e,.074+e,end)),smoothstep(.083-e,.083+e,end)*(1.-smoothstep(.089-e,.089+e,end))));
  c=mix(c,ochre,smoothstep(.104-e,.104+e,end)*(1.-smoothstep(.129-e,.129+e,end)));
  c*=yarn(m,190.,.26); if(dot(n,eye)<0.)n=-n; float turned=1.-max(0.,dot(n,eye));
  c*=mix(vec3(.60,.70,.86),vec3(1.12,1.06,.98),smoothstep(-.45,.85,n.y+.35*n.x))*(1.+.46*n.z); return c+vec3(.060,.082,.076)*turned*turned; }

vec3 bankGloss(vec3 c,vec3 n,vec3 eye,float kind){
  if(dot(n,eye)<0.)n=-n; float h=max(0.,dot(n,normalize(eye+vec3(.840,.242,.485)))), edge=pow(1.-max(0.,dot(n,eye)),3.), up=.5+.5*n.y;
  if(kind<1.5)return c*mix(vec3(.74,.78,.90),vec3(1.05,1.02,.97),smoothstep(.12,.85,up+.25*n.x))+vec3(1.,.93,.78)*(.40*pow(h,60.)+.12*h*h*h*h*h*h)+vec3(.10,.15,.18)*edge;
  if(kind<2.5)return c*mix(vec3(.42,.34,.30),vec3(1.34,1.26,1.08),smoothstep(.25,.95,up+.30*n.x))+vec3(1.,.82,.48)*.75*smoothstep(.90,.985,h);
  return c*mix(.74,1.06,up)+vec3(.95,.72,.50)*.20*smoothstep(.86,.985,h); }
`,ba=.62;function W5(e,[t,n],o,r){let{sin:i,cos:a}=Math,l=a(ba),d=i(ba),u=(p,c,m)=>{let y=t+p*l-m*d,v=n+p*d+m*l;return he(y,o(t,n)+c,v)},h=(p,c)=>{let m=Math.abs(p);return[.08*p*(1-.03*m),c+.034*(1-m**1.7)-.004*m]},f=e.mark().vertex;e.grid(1,12,(p,c)=>{let[m,y]=h(2*p-1,.01);e.point(u(m,y,(c-.5)*.205),Math.abs(p-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*p-1)))});for(let p of[-1,1])e.grid(1,12,(c,m)=>{let[y,v]=h(p*(2*c-1),.01-.0032*m);e.point(u(y,v,p*.1025),5003312,.85)}),e.grid(1,12,(c,m)=>{let[y,v]=h(.94*p*(2*c-1),.0068-.0062*m);e.point(u(y,Math.max(8e-4,v-.012*m*(1-(2*c-1)**2)),p*.0985),15917757,1-.22*m)}),e.grid(1,1,(c,m)=>{let y=p*(.36+.3*c),[v,E]=h(y,.0106);e.point(u(v,E,p*(m-.5)*.12),14267754,1)});for(let p=f;p<e.mark().vertex;p++)r[p]=[-1,0];e.grid(5,1,(p,c)=>e.point(u(.01+(p-.5)*.007+.02*c*c,.014*(1-c)+.002,.1+.055*c),11026479,1.05-.2*c))}function N5(e,t,n,o,r){let{sin:i,cos:a}=Math,l=15785138,d=3693920,u=7619623,h=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(h.length-1,32,(f,p,c,m)=>{let[y,v,E]=h[m],S=-f*Ze;e.point(he(n+y*a(S),o+v,r+y*i(S)),E,.97+.06*a(S)+.03*i(2*S))}),e.tube(he(n,o+.228,r),he(n,o+.256,r),.015,.019,u),e.blob(n,o+.261,r,.035,.015,.035,u),t(12,12,(f,p)=>{let c=f*Ze,m=.052-.032*p+.006*p**12;e.point(he(n-.091-.144*p+.69*m*i(c),o+.073+.13*p-.021*i(Ze*p)+.73*m*i(c),r+m*a(c)),p>.95?d:l,.98+.04*i(c))}),e.tube(he(n-.235,o+.203,r),he(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(f,p)=>{let c=Math.PI*p,m=-Ze*f,y=p>.33&&p<.67,v=y?.0155:.0055;e.point(he(n+a(m)*v,o+.15+(.209+v*i(m))*i(c),r+(.132+v*i(m))*a(c)),y?u:d,.95+.12*i(m))});for(let f of[-1,1])e.tube(he(n,o+.15,r+f*.131),he(n,o+.15,r+f*.143),.0115,.0095,d,8,!1)}var{sin:Wt,cos:oo,PI:Lo,min:ji,max:rl,abs:tl}=Math,ln=Lo*2,ar=(e,t,n)=>new Z(e,t,n),Ki=(e,t,n)=>e+(t-e)*n,$i=3,ol=4,O5=5,Qd=6,nl=7,al={r:.24,rim:.375,lid:.05,stakes:28,rows:29},sr=e=>{let t=e/al.rim;return Ki(.176,.214,t)+.064*Wt(Lo*ji(1,t**.8))**.9-.006};function I5(e){let t=[],n=(d,u)=>{let h=0;for(let f=1.2;f<2.2;f+=.1)h=rl(h,sn(d,u*f)*Wt(f));return u*h};for(let[d,u,h,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(d,u),d,u,.5*(Qt(d*9)-.5),h,f]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Ao+.03,.2,1,u,6]);let{f:o,r,halfF:i,halfR:a}=it,l=.022;for(let[d,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[o-i-l,r+d*a,1,.2,h,7]:u===1?[o+d*i,r-a-l,.2,1,h,7]:[o+d*i,r+a+l,.1,-1,h,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*oo(d),e.creel.r+.205*Wt(d),oo(d),Wt(d),u,7]);return t}function q5(e,t=()=>e.creel.y){let n=Yr(),o=e.log.pitch,r=ar(0,Wt(o),oo(o)),i=ar(0,oo(o),-Wt(o)),a=ar(0,e.log.axisY,0),l=(x,w,M)=>{let T=a.clone().addScaledVector(r,x).addScaledVector(i,M*oo(w));return T.x+=M*Wt(w),[T.x,T.y,T.z]},d=e.creel,u=ar(oo(d.yaw),Math.tan(d.tiltF),Wt(d.yaw)).normalize(),h=ar(-Wt(d.yaw),Math.tan(d.tiltR),oo(d.yaw)).normalize(),f=h.clone().cross(u).normalize(),p=u.clone().cross(f).normalize(),c=p.clone().cross(f),m=(x,w,M)=>{let T=ar(d.f,d.y,d.r).addScaledVector(p,w*oo(x)).addScaledVector(f,M).addScaledVector(c,w*Wt(x));return[T.x,T.y,T.z]},y=Math.atan2(-c.x*.85-c.z*-.3,-p.x*.85-p.z*-.3),v=x=>{Nd(n,l,x),x&&(Od(n,[.265,-.61],t),Id(n,I5(e),t)),qd(n,e,x);let{rim:w,stakes:M,rows:T}=al;n.id=0,n.net(x?6:3,x?28:12,(R,A)=>{let H=Ki(.004,w,A);n.put(m(-R*ln,sr(H)-.0085,H),R,A,x?O5:$i+.5)});let z=R=>w+.01+al.lid*(1-(R/.222)**2);if(!x)n.net(3,12,(R,A)=>{let H=.226*(1-A);n.put(m(-R*ln,H,z(H)),R,A,$i+.5)});else{let R=(w-.016)/T,A=2,H=2,D=(L,B,C,P,F,U)=>{n.id=L,n.net(A,P,(X,re)=>{let J=X*ln,j=oo(Lo*(M*X+L)),Q=(re-.5)*Lo,[oe,ae,ee,K]=C,G=U*j;n.put(m(-J,oe(ae)+(ee?G+.0052*oo(Q):F*Wt(Q)*.5),ae+(ee?Wt(Q)*F*.56:0)+(ee?0:G+.005*oo(Q))),X*oe(ae)*ln,re,$i+.49*(.5+.5*j))})};for(let L=0;L<T;L++)D(L,0,[sr,.01+R*(L+.5),1,0],M*H,R,.0042);for(let L=0;L<M;L++){let B=-L/M*ln;n.id=L,n.cord(Array.from({length:6},(C,P)=>{let F=.004+(w-.004)*P/5;return m(B,sr(F),F)}),.004,ol,4)}for(let[L,B,C,P]of[[sr(w)-.001,w+.001,.0068,15],[.224,w+.014,.0056,14]])for(let F=0;F<3;F++)n.id=40+F,n.cord(Array.from({length:57},(U,X)=>{let re=X/56*ln,J=re*P+F*ln/3;return m(-re,L+C*.72*oo(J),B+C*.72*Wt(J))}),C*.78,ol,3);for(let L=0;L<12;L++){let B=.216-L*.0172;n.id=60+L,n.net(2,M*H,(C,P)=>{let F=C*ln,U=oo(Lo*(M*C+L)),X=(P-.5)*Lo,re=rl(.002,B+Wt(X)*.0098);n.put(m(F,re,z(B)+.0034*U*ji(1,B/.06)+.0046*oo(X)+(B-re)*.3),C*B*ln,P,$i+.49*(.5+.5*U))})}for(let L=0;L<2;L++)n.id=80+L,n.cord(Array.from({length:33},(B,C)=>{let P=C/32,F=.01+.056*Wt(Lo*P)**.62,U=(P-.5)*.17,X=P*26+L*Lo,re=y+Lo/2,J=.0052*oo(X),j=z(tl(U))-.008+F+.0052*Wt(X);return m(re+Math.atan2(J,U),Math.hypot(U,J),j)}),.0052,ol,5);let k=(L,B,C,P)=>{n.id=P;let F=L.length-1,U=0,X=L.map(re=>ar(...re));n.net(F,5,(re,J,j,Q)=>{let oe=X[ji(F,Q+1)].clone().sub(X[rl(0,Q-1)]).normalize(),ae=ar(d.f,d.y+.2,d.r),ee=X[Q].clone().sub(ae);ee.addScaledVector(oe,-ee.dot(oe)).normalize();let K=oe.clone().cross(ee);!j&&Q&&(U+=X[Q].distanceTo(X[Q-1]));let[G,N]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][j],I=X[Q].clone().addScaledVector(K,G*B).addScaledVector(ee,N);n.put([I.x,I.y,I.z],U,G,C)})},_=[];for(let L=0;L<=26;L++){let B=Ki(-.222,.222,L/26);_.push(m(B<0?y+Lo:y,tl(B),z(tl(B))+.0105))}for(let L of[-.017,0,.02,.045,.073,.099,.121]){let B=w-L;_.push(m(y,sr(ji(B,w))+(L<.005?.015:.0118)+(L>.11?.003:0),B))}k(_,.0135,Qd,0);{let L=w-.063,B=sr(L)+.015,C=.0205/B,P=[[-C,-.0125],[C,-.0125],[C,.0125],[-C,.0125],[-C,-.0125]];n.id=0,n.cord(P.map(([F,U])=>m(y+F,B,L+U)),.0021,nl,6),n.cord([[-C*.1,.0125],[0,0],[C*.05,-.014]].map(([F,U])=>m(y+F,B+.0022,L+U)),.0014,nl,5)}k(Array.from({length:41},(L,B)=>{let C=B/40,P=y+Ki(-1.62,1.5,C),F=w-.017-.225*Wt(Lo*C)**.75-.018*C;return m(P,sr(F)+.011+.006*Wt(Lo*C),F)}),.0125,Qd,1);for(let[L,B]of[[y-1.62,w-.017],[y+1.5,w-.035]])n.id=1,n.cord(Array.from({length:17},(C,P)=>{let F=P/16*ln;return m(L+oo(F)*.0165/.22,sr(B)+.0125,B+Wt(F)*.0165)}),.0023,nl,6)}};v(!0);let E=n.index.length;v(!1);let S=n.mesh("","",null,"","").geometry,b=S.attributes.made,g=S.attributes.normal;for(let x=0;x<b.count;x++)b.getZ(x)>=fs&&g.setXYZ(x,.46,.8,.39);let s=S.index.array;return{geometry:S,near:new we(s.slice(0,E),1),far:new we(s.slice(E),1)}}var G5=` if (made.z > ${jc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Jd(e,t,n,o,r={value:0}){let{geometry:i,near:a,far:l}=q5(t,o),d=new gt({side:je,fog:!0});i.setIndex(a),d.name="log-and-creel",n(d);let u=d.onBeforeCompile,h=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(p,c)=>{u.call(d,p,c),p.uniforms.uTuftTime=r,p.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+G5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),p.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+V5+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>h()+"|log-and-creel";let f=new Ae(i,d);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:a,far:l,on:"near"},f}var V5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Gd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < 2.5 || kind > 7.5) return cwLog(p, n, m, kind, part, id, px, near);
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
`;var U5=e=>.8*Math.min(1,5/Math.max(e,.1)),Ke={x:42.45,z:-12.6},fn={x0:Ke.x-4.5,x1:Ke.x+9.5,z0:Ke.z-12,z1:Ke.z+12},Xi=No.log.len/2,Yt={f:.42,r:.32,w:.28},Sa={f:2.6,r:.15,w:.45},hs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,$5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Ke.x.toFixed(3)}, ${Ke.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Xi).toFixed(3)}), vec2(0.0, ${Xi.toFixed(3)})) - ${(No.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${hs(bn.creel)}), dKit = length(q - ${hs(bn.kit)});
  float dPath = stationSeg(q, vec2(${Yt.f}, 0.0), vec2(${Sa.f}, ${Sa.r})) - ${Sa.w};
  vec2 rug = abs(q - ${hs(it)}) - vec2(${it.halfF}, ${it.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Yt.f}, ${-Yt.r}), vec2(${Yt.f}, ${Yt.r})) - ${Yt.w},
              min(dRug,min(dCreel - ${(No.creel.w/2+.02).toFixed(3)}, dKit - ${(No.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,_r=(e,t,n,o,r,i)=>{let a=r-n,l=i-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*l)/(a*a+l*l)));return Math.hypot(e-n-a*d,t-o-l*d)};function Yi(e,t){let n=e-Ke.x,o=t-Ke.z,r=_r(n,o,0,-Xi,0,Xi)-No.log.r-.04,i=Math.hypot(n-bn.creel.f,o-bn.creel.r),a=Math.hypot(n-bn.kit.f,o-bn.kit.r),l=Math.max(Math.abs(n-it.f)-it.halfF,Math.abs(o-it.r)-it.halfR),d=_r(n,o,Yt.f,-Yt.r,Yt.f,Yt.r)-Yt.w;return{things:Math.min(r,i-No.creel.w/2-.02,l),feet:d,edge:Math.min(r-.75,_r(n,o,Yt.f,0,Sa.f,Sa.r)-Sa.w,i-.6,a-.8,l-.28,_r(n,o,-2.55,.32,-.08,.58)-.24)}}function j5(e,t){let n=_r(e,t,Yt.f,-Yt.r,Yt.f,Yt.r)-Yt.w,o=_r(e,t,-.21,.55,2.3,-.09)-.18,r=_r(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var K5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",em="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",tm="// STATION_ROOT_SCALE";function om({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(s,x,w)=>new Z(Ke.x+s,x,Ke.z+w),i=[],l=Math.ceil((fn.x1-fn.x0)/.5),d=Math.ceil((fn.z1-fn.z0)/.5),u=Array.from({length:l*d},()=>[]),h=(s,x)=>[Math.floor((s-fn.x0)/.5),Math.floor((x-fn.z0)/.5)];function f(s){let x=s.geometry.attributes.position,w=s.geometry.index;if(!x)return;s.updateWorldMatrix(!0,!1);let M=[new Z,new Z,new Z],T=w?w.count:x.count;for(let z=0;z<T;z+=3){for(let P=0;P<3;P++)M[P].fromBufferAttribute(x,w?w.getX(z+P):z+P).applyMatrix4(s.matrixWorld);let R=Math.min(M[0].x,M[1].x,M[2].x),A=Math.max(M[0].x,M[1].x,M[2].x),H=Math.min(M[0].z,M[1].z,M[2].z),D=Math.max(M[0].z,M[1].z,M[2].z);if(A<fn.x0||R>fn.x1||D<fn.z0||H>fn.z1)continue;let k=i.length;i.push(M.map(P=>[P.x,P.y,P.z]));let[_,L]=h(R,H),[B,C]=h(A,D);for(let P=Math.max(0,_);P<=Math.min(l-1,B);P++)for(let F=Math.max(0,L);F<=Math.min(d-1,C);F++)u[F*l+P].push(k)}}function p(s,x,w=!1){let[M,T]=h(s,x);if(M<0||T<0||M>=l||T>=d)return w?n:null;let z=-1/0,R=1/0,A=n;for(let H of u[T*l+M]){let[D,k,_]=i[H],L=(k[2]-_[2])*(D[0]-_[0])+(_[0]-k[0])*(D[2]-_[2]);if(Math.abs(L)>1e-12){let B=((k[2]-_[2])*(s-_[0])+(_[0]-k[0])*(x-_[2]))/L,C=((_[2]-D[2])*(s-_[0])+(D[0]-_[0])*(x-_[2]))/L,P=1-B-C;B>=-1e-6&&C>=-1e-6&&P>=-1e-6&&(z=Math.max(z,B*D[1]+C*k[1]+P*_[1]))}if(w)for(let B of i[H]){let C=(B[0]-s)**2+(B[2]-x)**2;C<R&&(R=C,A=B[1])}}return z>-1/0?z:w?A:null}let c=(s,x)=>p(s,x,!0),m=(s,x=16777215)=>{let w=new gt({map:s,color:x,side:je,fog:!0});return t(w),w},y=(s,x)=>{let w=[],M=[],T=[],z=[],R=new Z,A=new Kr;for(let _ of x)_.updateMatrixWorld(!0),_.traverse(L=>{if(!L.isMesh)return;let{position:B,normal:C,color:P}=L.geometry.attributes,F=w.length/3,U=L.material.color;A.getNormalMatrix(L.matrixWorld);for(let X=0;X<B.count;X++)w.push(...R.fromBufferAttribute(B,X).applyMatrix4(L.matrixWorld)),M.push(...R.fromBufferAttribute(C,X).applyMatrix3(A).normalize()),T.push(U.r*(P?P.getX(X):1),U.g*(P?P.getY(X):1),U.b*(P?P.getZ(X):1));for(let X of L.geometry.index.array)z.push(F+X);L.geometry.dispose()});let H=new Ve;H.setIndex(z),H.setAttribute("position",new Ge(w,3)),H.setAttribute("normal",new Ge(M,3)),H.setAttribute("color",new Ge(T,3));let D=m(null);D.vertexColors=!0;let k=new Ae(H,D);return k.name=s,k},v=new Ro;v.name="fishing_station";async function E(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let s=Hf((L,B)=>c(Ke.x+L,Ke.z+B),n);v.add(g.seat=Jd(Ke,s,t,(L,B)=>c(Ke.x+L,Ke.z+B),o));let x=Pf(g.finish);x.draw((L,B)=>{let C=s.rod.at(L);return B.set(Ke.x+C.f,C.y,Ke.z+C.r)});let w=[[.1,.03],...Bf.map(L=>[L,Cf(L)+.004])].map(([L,B])=>{let C=s.rod.at(L);return r(C.f,C.y-B,C.r)}),M=new af(new Ve().setFromPoints([...w,...s.line.pts.map(L=>r(L.f,L.y,L.r))]),new rf({color:15920868,transparent:!0,opacity:.8,fog:!0})),T=r(s.line.pts[0].f,s.line.pts[0].y,s.line.pts[0].r),z=new Z;M.onBeforeRender=(L,B,C)=>{M.material.opacity=U5(z.setFromMatrixPosition(C.matrixWorld).distanceTo(T))};let R=new Ae(Df(12),new gt({color:16777215})),A=s.line.pts[1];R.scale.setScalar(mc),R.position.copy(r(A.f,A.y-Lf*mc,A.r));let H=x.group.children[0];x.group.remove(H);let D=y("rod_fittings",[x.group,R]);for(let L of[H,D])L.castShadow=!0;H.frustumCulled=!0,v.add(H,D,M),g.resting=[H,D,M];let k=[],_=[];for(let L of i){let B=L.map(C=>j5(C[0]-Ke.x,C[2]-Ke.z));if(!(Math.max(...B)<.01&&!L.some(C=>Math.abs(C[0]-Ke.x)<2.2&&Math.abs(C[2]-Ke.z)<2.1)))for(let C=0;C<3;C++)k.push(L[C][0],L[C][1]+.012,L[C][2]),_.push(B[C])}if(k.length){let L=new Ve;L.setAttribute("position",new Ge(k,3)),L.setAttribute("aWorn",new Ge(_,1)),L.computeVertexNormals();let B=new gt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(B);let C=B.onBeforeCompile,P=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(U,X)=>{C.call(B,U,X),U.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),U.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Ke.x},${Ke.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${hs(it)}) - vec2(${it.halfF},${it.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${hs(bn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},B.customProgramCacheKey=()=>P()+"|worn";let F=new Ae(L,B);F.renderOrder=1,v.add(F)}return g.picnic=Zd(Ke,c,s,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=s,console.info(`station: seat ${s.seat.y.toFixed(2)} m (${(s.seat.y-c(Ke.x,Ke.z)).toFixed(2)} over the turf), log pitched ${(s.log.pitch*57.3).toFixed(1)} deg, net at ${(s.net.up*57.3).toFixed(0)} deg, rod ${(s.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),s}function S(s,x=()=>null){let w=0,M=(z,R)=>{if(!z||z.userData.station)return;z.userData.station=!0;let A=z.onBeforeCompile,H=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(D,k)=>{A.call(z,D,k);for(let[_,L]of R){if(!D.vertexShader.includes(_)){console.warn("station: meadow anchor missing in",z.name||z.type,_);continue}D.vertexShader=D.vertexShader.replace(_,_+L)}D.vertexShader=$5+D.vertexShader,R[0][0]===tm&&D.fragmentShader?.includes("vEntryRest")&&(D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Ke.x}, ${Ke.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},z.customProgramCacheKey=()=>H()+"|station",z.needsUpdate=!0,w++},T=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return s.traverse(z=>{if(!z.isMesh)return;let R=z.material?.name||"";if(/blade/i.test(R))for(let A of[z.material,x(z.material)])M(A,[[tm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[K5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(R)&&(M(z.material,[[em,T]]),M(z.customDepthMaterial,[[em,T]]))}),w}let g={finish:{material:s=>new gt({...s,fog:!0}),light:t},sampleGround:f,build:E,clearMeadow:S,ground:c,turfAt:p,group:v,layout:null,resting:[],SEAT:Ke,footprint:{...Ke,rug:it,creel:bn.creel}};return g}var nm=`
#define _leaf_pivot (treeRow(3).xyz)
#define _leaf_axis (vec3(treeRow(3).w, treeRow(4).xy))
#define _leaf_seed (treeRow(4).z)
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
 float crest=treeGust(_leaf_pivot,0.), free=fract(seed*61.7);
 float amplitude=min(.34,max(0.0,uFlutter)*.075)*gust*(1.+.9*crest);
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(4.0+9.0*fract(seed*93.1))+phase*1.31)*.7
            +sin(uWt*19.3+phase*2.9)*.3;

 vec3 down=cross(vein,vec3(uGustDir.x,.10,uGustDir.y)); float reach=length(down);
 float stream=crest*reach*(.16+.34*free), roll=crest*(.20+1.05*smoothstep(.58,.95,free))*(fract(seed*7.7)<.5?-1.:1.)*(.78+.22*sin(uWt*(rate*.8)+phase*.7));
 return leafAxisRotation(down/max(reach,1e-4),stream)*leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist+roll);
}
`;var{sin:rm,cos:sl,tan:X5,abs:Y5,min:Zi,max:Z5}=Math,vt=(e,t,n)=>new Z(e,t,n),Ma=.3176,Qi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),am=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Ln={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},ir={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Nt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Dn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Q5=90,J5=er;function sm(e=vt(1,1,1),t=!1,n=()=>Nt.foot){let{piece:o,bolt:r,mesh:i}=Jr(e,t,Q5),a=vt(1,0,0),l=vt(0,sl(Ma),-rm(Ma));Qi.forEach((f,p)=>o(1+p,vt(-f.l+.004*p,f.y,f.z),vt(f.l-.003*p,f.y,f.z),vt(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(c,m,y,v)=>{let E=v>.3?p<2:v<-.3?p>0:!1,S=(m+f.t)/(2*f.t);return(E?1-.72*Zi(1,S*1.8):1)*(m>0?.72:1)}})),am.forEach((f,p)=>o(4+p,vt(-f.l,f.y,f.z),vt(f.l,f.y,f.z),l,f.w,f.t,{r:.014,rows:p?26:46,dark:(c,m,y,v)=>v<-.3&&p<2?.62:v>.3&&p>0?.8:1}));for(let f of[-1,1]){let p=X5(Ma),c=m=>vt(f*Ln.x,m,Ln.z0-p*1.013*m);o(f>0?7:8,c(Ln.y[0]),c(Ln.y[1]),a,Ln.w,Ln.t,{rows:14,r:.013,dark:(m,y,v,E,S)=>((Ln.y[0]+Ln.y[1])/2+v*sl(Ma)<-.1?.72:1)*(S<-.3||S>.3?1:.94)}),o(f>0?9:10,vt(f*ir.x,ir.y,ir.z[0]),vt(f*ir.x,ir.y,ir.z[1]),a,ir.w,ir.t,{rows:8,dark:()=>.62}),Nt.z.forEach(([m,y],v)=>{let E=s=>vt(f*Nt.x,s,m+y*(Nt.from-s)),S=()=>{let s=Nt.foot;for(let x=0;x<4;x++)s=Z5(Nt.foot-.6,Zi(Nt.foot,n(f*Nt.x,m+y*(Nt.from-s))-.05));return s},b=S(),g=E(Nt.top).distanceTo(E(b))/2;o(11+v*2+(f>0?0:1),E(Nt.top),E(b),a,Nt.w,Nt.t,{rows:8,r:.013,dark:(s,x,w)=>.66+.34*Zi(1,(w+g)/.1)})}),o(f>0?15:16,vt(f*Dn.x,Dn.y,Dn.z[0]),vt(f*Dn.x,Dn.y,Dn.z[1]),a,Dn.w,Dn.t,{rows:7,r:.01,caps:[0,0],dark:(m,y,v)=>.7+.3*Zi(1,(.2875-Y5(v)-.055)/.05)})}let d=0,u=vt(0,rm(Ma),sl(Ma));for(let f of[-1,1]){for(let[p,c]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of c)r(vt(f*(.872+.006*J5(d)),Qi[p].y+Qi[p].t-4e-4,Qi[p].z+m),vt(0,1,0),d++);am.forEach((p,c)=>{for(let m of c<2?[-.055,.055]:[0])r(vt(f*Ln.x,p.y,p.z).addScaledVector(l,m).addScaledVector(u,p.t-4e-4),u,d++)});for(let p of[-.288])for(let[c,m]of Nt.z)r(vt(f*(Nt.x+Nt.w-4e-4),p,c+m*(Nt.from-p)),vt(f,0,0),d++);for(let p of[-.119,.426])r(vt(f*(Nt.x+Nt.w-4e-4),Dn.y,p),vt(f,0,0),d++)}let h=i();return h.computeBoundingSphere(),h.boundingBox=new et(vt(-1.081,-.841,-.567),vt(1.08,.839,.564)).applyMatrix4(new _e().makeScale(1/e.x,1/e.y,1/e.z)),h}var im=ea+`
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
  vec3 c=mix(vec3(.098,.0600,.0325),vec3(.152,.0920,.0400),sun);
  c*=.66+.36*coarse+.34*broad; c*=1.+near*.26*(fibre-.5); c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  float stroke=.62*bnNoise(vec2(o.x*1.5+id*3.,s*52.))+.38*bnNoise(vec2(o.x*3.4+id,s*117.)),ss=.02+px*9.; stroke=mix(smoothstep(.56-ss,.56+ss,stroke)-.8*(1.-smoothstep(.36-ss,.36+ss,stroke)),0.,end); c*=1.+near*.20*stroke;
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,e,end); }

  float open=smoothstep(.30,.85,n.y),silver=smoothstep(.40,.76,fibre*.5+coarse*.5)*(.26+.50*open);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0035,.0130+.011*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=.30+.70*smoothstep(.20,.80,bnNoise(vec2(o.x*4.5+id*9.,s*4.))+.10*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*.84);
  
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=.35+.65*smoothstep(.20,.80,bnNoise(vec2(o.x*3.1+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  return max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),.68,far);
}
`;function cm(e,t,n,o,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+im+o+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Ar,sin:Ea,cos:lm,pow:fm,max:vs}=Math;function um(e){let t=0;for(let n=0;n<e.count;n++){if(Ar(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),i=lt.x[o<0?0:1],a=lt.z[r<0?0:1];Ar(o-i)>.17||Ar(r-a)>.13||(e.setX(n,i+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function dm(e,t,n){let a=[],l=[],d=[];function u(m,y,v,E,S){let b=m*e*.5,g=y*n*.5,s=Ar(b),x=Ar(g),w=.082,M=vs(0,s-e*.5+w),T=vs(0,x-n*.5+w),z=1-w/vs(w,Math.sqrt(M*M+T*T)),R=Math.exp(-10*(b-.034)*(b-.034)),A=fm(vs(0,y),6),H=(U,X)=>vs(0,1-Ar(b-U)/X),D=A*(.023*H(-.49,.094)+.012*H(-.254,.042)+.027*H(.49,.061)+.009*H(.394,.092)),k=.0029*Ea(17*b+7*g)+.002*Ea(4*b-22*g+.7),_=fm(Ar(m),6),L=t*.5-E+k-.007*R-.003*A-D*S,B=.0023*lm(32*b+3*g)+.003*Ea(12*b+7*g),C=b-m*(v+M*z)-m*_*(.006+.008*lm(14*g)+.002*Ea(19*g+L*74)),P=g-y*(v+T*z)-A*(.006+.01*R+B+D*S*.69);a.push(C,L,P);let F=(.94+.027*Ea(16*b+3*y)+.034*Ea(3*b-8*g)+R*.106)*(1-.27*D/.024)*(1+.092*S);return l.push(.52*F,.437*F,.32*F),a.length/3-1}for(let m=0;m<=16;m++)for(let y=0;y<=36;y++){let v=u(2*y/36-1,2*m/16-1,.034,0,0);!y||!m||(y===1&&m===1||y===36&&m===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let m=0;m<36;m++)h.push(m);for(let m=0;m<16;m++)h.push(m*37+36);for(let m=36;m>0;m--)h.push(592+m);for(let m=16;m>0;m--)h.push(m*37);let f=h;for(let[m,y,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let E=h.map(S=>u(2*(S%37)/36-1,2*Math.floor(S/37)/16-1,m,y,v));for(let S=0;S<E.length;S++){let b=(S+1)%E.length;d.push(f[S],f[b],E[S],f[b],E[b],E[S])}f=E}let p=u(0,0,0,t,0);for(let m=0;m<f.length;m++)d.push(f[m],f[(m+1)%f.length],p);let c=new Ve;return c.setAttribute("position",new Ge(a,3)),c.setAttribute("color",new Ge(l,3)),c.setIndex(d),c.computeVertexNormals(),c}function mm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Wo(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var pm=`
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
}`;var ex=`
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
}`,tx=`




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
}`;function Ji(e,t,n,o,r,i=null,a=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(l.uniforms.uTimber=Qn(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+ta+Jn+pm+tx+ex+`varying vec3 vPlank;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(l.uniforms.uGardenBrush=Wo()),i&&(l.uniforms.uSillFlowerDetail={value:i},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),l.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+l.fragmentShader),l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),l.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+l.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),l.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+l.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${a?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${i?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!i+"-"+a}var ox=`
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
`;function hm(e,t,n,o){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||Du(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=ox+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var za=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Lr=16,qo={rect:{value:Array.from({length:Lr},()=>new Tt(0,0,-1,-1))},no:{value:new Float32Array(Lr)},span:{value:Array.from({length:4},()=>new He(0,0))},kind:{value:new Float32Array(Lr)},n:0},xs=[];function vm(e,t=!1,n=-3.52,o=1.47){if(qo.n>=Lr)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:qo.n++};i<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),xs.push(a),xs.sort((l,d)=>l.wall-d.wall||l.no-d.no),xs.forEach((l,d)=>{qo.rect.value[d].fromArray(l.rect),qo.kind.value[d]=l.kind,qo.no.value[d]=l.no}),qo.span.value.forEach((l,d)=>l.set(xs.filter(u=>u.wall<d).length,xs.filter(u=>u.wall<=d).length))}var xm=`uniform vec4 uHwOpen[${Lr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Lr}], uHwOpenKind[${Lr}];
`,gm=`{
  float near=uShLite>1.5?0.:.62;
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

      vec2 thrown=vec2(along-1.080,h-1.280); float wide=thrown.y<0.?mix(.008,.078,smoothstep(-.055,-.010,thrown.y)):thrown.y<.232?.076+.12*thrown.y:mix(.128,.032,smoothstep(.236,.300,thrown.y));
      float soft=.016+.5*fwidth(along), lamp=(1.-smoothstep(-soft,soft,abs(thrown.x)-wide))*smoothstep(-.075,-.045,thrown.y)*(1.-smoothstep(.355,.390,thrown.y));
      vec2 bar=vec2(along-1.119,h-1.792); float reach=clamp(-dot(bar,vec2(.574,.819)),0.,.067);
      lamp=max(lamp,.75*(1.-smoothstep(.006,.020+soft,length(bar+reach*vec2(.574,.819)))));
      lamp=max(lamp,.60*(1.-smoothstep(.0,.018+soft,max(abs(along-1.114)-.017,abs(h-1.712)-.135))));
      W*=1.-vec3(.27,.255,.215)*lamp;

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
    if(wallId>.5) W*=mix(vec3(1.),vec3(.84,.67,.57),smoothstep(.767,.88,chip)*detail*(.16+.52*exposed)*(1.-quiet));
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
}`,ym=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,wm=`{
  float near=uShLite>1.5?0.:.80;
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
    float foot=1.-smoothstep(.12,.45,fwidth(t)), whole=1.-smoothstep(.25,.80,max(fwidth(t),fwidth(rl.x)/.2685));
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
    R*=1.+(h1-.5)*.078*whole+(stroke-.5)*.155*foot;
    R*=mix(vec3(1.045,.985,.93),vec3(.95,.975,1.02),mix(.5,h2,whole));

    float lifted=step(.93,h3);
    R*=1.+lifted*(hwHash(id+9.9)-.45)*.34*whole;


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
}`,bm=`{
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
  outgoingLight*=mix(vec3(1.),vec3(.26,.23,.22),soot*.35*cap);
}`;var Sm=yo.has("house");function Mm(e,t,n,o,r,i,a=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:ns.tile,uTrowelOn:ns.on,uChimneySun:n,uChimneyLive:i,uChimneyLit:{value:l(a?[103,106,98]:Sm?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:Sm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+za+(a?"":Wf)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":bm+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Em=`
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
`;var e0=4,t0=[128,64],nx=.68,{min:gs,max:il}=Math;function rx(){let[e,t]=t0,n=e*e0,o=new Uint8Array(n*t*2),r=977,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e0;a++){let l=new Float32Array(e*t),d=new Float32Array(e*t),u=26,h=Array.from({length:u},(f,p)=>{let c=(p+.5)/u-.5;return{order:i(),x:.5+.54*c+.05*(i()-.5),h:(1-1.5*c*c)*(.48+.47*i()),lean:.32*c+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((f,p)=>f.order-p.order);for(let f of h)for(let p=0;p<t;p++){let c=(p+.5)/t,m=c/f.h;if(m>=1)break;let y=(f.x+f.lean*m*m)*e,v=f.w*e*(1-m**2.2)*(.7+.3*gs(1,m*4)),E=gs(1,il(0,(.06+.84*m)*(.72+.5*f.g)*(.35+.65*f.h/.9)));for(let S=il(0,Math.floor(y-v-1));S<=gs(e-1,Math.ceil(y+v+1));S++){let b=gs(1,il(0,v+.5-Math.abs(S+.5-y)))*gs(1,.15+5*m),g=p*e+S;l[g]=l[g]*(1-b)+E*b,d[g]+=(1-d[g])*b}}for(let f=0;f<t;f++)for(let p=0;p<e;p++){let c=(f*n+a*e+p)*2;o[c]=Math.round(255*l[f*e+p]),o[c+1]=Math.round(255*d[f*e+p])}}return o}var cl=null;function km(){if(cl)return cl;let e=new Yn(rx(),t0[0]*e0,t0[1],X1,li);return e.wrapS=e.wrapT=ii,e.magFilter=nn,e.minFilter=ci,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",cl={value:e}}var ll=.37,zm=.145,Tm=.56,fl=2,Rm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${zm.toFixed(3)}/rate,${(ll*fl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(t0[0]/Tm).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${fl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/fl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/ll).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${ll.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${zm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Tm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/e0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/nx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,_m=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var So={half:55,near:200,far:700},Am={tan:.012,max:.5},o0=e=>e.toFixed(4),ys="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Dm=`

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
 return mix(1.,v/float(taps),uShOn);
}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float shK=4096./uShSize.x,texM=${o0(2*So.half)}/uShSize.x,rFar=${o0(Am.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${o0(So.far-So.near)}*${o0(Am.tan)}/texM;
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
`,lo=tr+vi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Dm}vec3 sceneShadeTint(float lit){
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
 if(uShOn<.01)return 1.;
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
 if(uShOn<.01)return 1.;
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


vec3 sceneTurfSoft(vec3 c){
 vec3 knee=vec3(.318,.380,1.), over=max(c-knee,0.);
 vec3 soft=min(c,knee)+over/(1.+over*vec3(2.35,1.5,0.)); soft.b+=.055*over.r;
 return soft;
}


vec3 sceneMeadowPigment(vec3 c,vec2 p){
 float l=dot(c,vec3(.2126,.7152,.0722));
 float pigmentRegion=.5+.26*sin(p.x*.29+p.y*.13)+.18*sin(p.y*.43-p.x*.16);
 vec3 hue=mix(vec3(1.02,.98,.78),vec3(1.12,.98,.65),clamp(pigmentRegion,0.,1.));
 vec3 earthy=mix(vec3(l),c,.75)*hue;


 float sunny=smoothstep(.22,.84,pigmentRegion);
 vec3 outC=earthy*(.88-.10*smoothstep(.28,.75,l))*mix(vec3(.82,.91,.98),vec3(1.16,1.035,.87),sunny);
#ifdef LOOK_GRASS

 float lo=dot(outC,vec3(.2126,.7152,.0722));
 outC=max(vec3(0.),vec3(lo)+(outC-vec3(lo))*1.12)*vec3(1.12,1.0,.78);
 outC*=lo/max(dot(outC,vec3(.2126,.7152,.0722)),1e-4);
#endif

 vec4 pool=texture2D(uGardenBrush,vec2(p.x+.32*p.y,p.y-.21*p.x)*vec2(.082,.135));
 float gold=smoothstep(.27,.75,pool.r+.14*(sunny-.5));
 vec3 stains=mix(vec3(.62,.89,1.30),vec3(1.14,1.045,.74)*vec3(.79,.955,.80),gold);
 outC*=mix(stains,mix(vec3(.93,.955,.80),vec3(1.10,1.045,.66),gold),.42)*(.87+.25*pool.g);

 return outC+vec3(.085,.100,.016)*pool.b+vec3(.115,.130,.020)*pool.a;
}

float sceneShadowContrast(float sunlight){return mix(.70,1.,smoothstep(0.,.85,sunlight));}
#ifdef LOOK_SHADOW


float sceneTurfLight(float visibility){return mix(.47,1.,visibility)*sceneShadowContrast(visibility);}
#else
float sceneTurfLight(float visibility){return mix(.62,1.,visibility)*sceneShadowContrast(visibility);}
#endif
float sceneFacing(vec3 n,vec3 sun){return smoothstep(-.12,.8,dot(normalize(n),normalize(sun)));}
float sceneSurfaceLight(float facing,float visibility){return (.62+.46*facing*visibility)*sceneShadowContrast(facing*visibility);}
`,ax=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, float shade, float low, float furrow, float foot, float grain) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)); if (.66 * patches + .24 * (shade - .5) + .25 * low + .18 * (furrow - .5) < .33) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 8., 12.) + 7.), ragged = mossNoise(p * 38.);
  float bed = .66 * patches + .24 * lobes + .10 * ragged + .24 * (shade - .5) + .25 * low - .12 + .18 * (furrow - .5), torn = bed + .20 * (grain - .5) + .10 * (furrow - .5), on = smoothstep(.590, .650, torn) * .90;
  float fine = 1. - smoothstep(.002, .009, foot), clump = 1. - smoothstep(.010, .030, foot), tuft = .5 + (fine > 0. ? .62 * fine * (mossNoise(p * 210.) - .5) : 0.) + (clump > 0. ? .75 * clump * (mossNoise(p * 58.) - .5) : 0.), crown = smoothstep(.56, .86, bed + .10 * (lobes - .5));
  vec3 c = mix(vec3(.044, .058, .018), vec3(.190, .212, .056), clamp(.16 + .52 * crown + .62 * (tuft - .5), 0., 1.));
  return vec4(c * (.70 + .30 * smoothstep(.56, .68, bed)), on);
}
`,sx=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0068, .0185, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((2.2 + .6 * root) * rise, -.42, .38) * (.55 + .45 * lit);
  return mix(c, c * vec3(.30, .27, .32), near * max(seam * .92, check * .55));
}


vec3 barkFar(vec3 c, vec3 q, vec3 sun, float px, float lit) {
  float on = smoothstep(.0062, .0115, px) * (1. - smoothstep(.024, .042, px)); if (on <= 0.) return c;
  vec3 b = q + vec3(.030, 0., .030) * (mossNoise(q * vec3(11., 3.4, 11.) + 5.) - .5), f = vec3(9.5, .74, 9.5);
  float n = mossNoise(b * f + 53.) - .5, press = smoothstep(.30, .72, mossNoise(q * vec3(5., 1.7, 5.) + 71.)), wide = mix(.002, .050, press), seam = (1. - smoothstep(wide, wide + 3.4 * px, abs(n))) * mix(.45, 1., press);
  float rise = smoothstep(0., .20, abs(n)) - smoothstep(0., .20, abs(mossNoise((b + vec3(sun.x, .1, sun.z) * .016) * f + 53.) - .5));
  c *= 1. + on * clamp(1.7 * rise, -.30, .30) * (.55 + .45 * lit);
  return mix(c, c * vec3(.27, .22, .28), on * .90 * seam);
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 4. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(2.4 * lip, -.24, .26) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  c = barkFar(c, q, sun, px, lit);
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,Lm="vec3(.97815,0.,.20791)",ws=`
#ifdef SHADE_AT_POINTS
${tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Dm}
float pointShadeFast(vec3 c){ return uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.?1.:scenePcf(c,vec2(0.),1.); }
float pointShade(vec3 c){
 if(uShOn<.01||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.)return 1.;
 #ifdef LOOK_SOFT
 return sceneSoft(c,vec2(0.));
 #else
 return scenePcf(c,vec2(0.),1.);
 #endif
}
#endif
`;function Mo(e,t,n,o,{wind:r=!1,turf:i=!1,glass:a=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:h=!1,skim:f=!1,trim:p=!1,leafy:c=!1,low:m=!1,houseCentre:y=null,bank:v=null,ground:E=null,sward:S=!1,breeze:b=null}={}){let g=!!e.userData.glints,s=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{s(w),(i||d||p)&&(w.uniforms.uGardenBrush=Wo()),l&&(w.uniforms.uLimeTile=Zr.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),p&&(w.uniforms.uHouseCentre={value:y},w.uniforms.uTimber=Qn()),i&&E&&Object.assign(w.uniforms,E.uniforms),S&&=!!(i&&E&&v&&b),S&&(w.uniforms.uSward=km(),w.uniforms.uGustDir=b.gust,w.uniforms.uWindMean=b.spd),i&&E&&v&&Object.assign(w.uniforms,{uSea:v.level,uBankTime:v.time});let M=f&&v;M&&Object.assign(w.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let T=i&&E&&!r;w.vertexShader=(S?_m:"")+(T?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ys+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${S?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${T?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||f)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),d&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),w.fragmentShader=`varying vec3 vWoodRest;
`+ax+sx+Qu+w.fragmentShader,w.uniforms.uBarkTile=os.tile,w.uniforms.uBarkOn=os.on);let z=i&&E?`uniform mat4 uShMatrix;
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
      if(plane.z>0.&&uShOn>.01){
        vec3 c=vShCoord.xyz/vShCoord.w; float crisp=scenePcf(c,plane.xy,1.);
        return plane.z>.999?crisp:mix(meadowShadow(plane),crisp,plane.z);
      }
      return meadowShadow(plane);
    }
    if(uShOn<.01)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    float closeTap=mix(1.,sceneBilinear(c.xy,c,vec2(0.),1.),uShOn);
    if(r2<2.2)return closeTap;
    return mix(closeTap,meadowShadow(),smoothstep(2.2,7.,r2));
  }
`:"",R=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",A=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||d||c||g?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&E?"apronShadow(vSceneGround)":f?"timberShadow()":d||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${i&&E?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&E&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


      vec3 p=vWoodRest;


      vec2 ridges=vec2(p.x-.63*p.z,p.y);
      vec4 splitBark=texture2D(uGardenBrush,ridges*vec2(3.4,.45));
      float foot=1.-smoothstep(1.1,2.18,vSceneWorld.y+.37*splitBark.g);
      vec2 grain=vec2(p.y+.17*p.x,p.x+.69*p.z-.15*p.y);
      vec4 wood=texture2D(uGardenBrush,grain*vec2(.48,1.26));
      float beside=1.-smoothstep(9.,24.,distance(cameraPosition,vSceneWorld));
      vec4 moss=vec4(0.); if(beside<1.)moss=texture2D(uGardenBrush,vec2(p.x-.68*p.z,p.y)*.64);
      float light=smoothstep(.06,.83,f+.30*(wood.r-.5));
      vec3 glaze=mix(vec3(.70,.79,1.27),vec3(1.34,1.11,.85),light);
      outgoingLight*=glaze*(.81+.39*wood.g+.18*(wood.r-.5));
      outgoingLight+=vec3(.098,.075,.052)*wood.b*.2;
      float fleck=(.12+.55*moss.b+.42*moss.a)*smoothstep(.48,.75,moss.r+.18*wood.r);
      outgoingLight=mix(outgoingLight,vec3(.255,.32,.135),fleck*.79*(1.-beside));
      outgoingLight+=vec3(.09,.064,.037)*wood.a*.2;
      outgoingLight*=.69+.46*splitBark.g+.21*splitBark.r;
      outgoingLight=mix(outgoingLight,vec3(.178,.158,.063),foot*(.34+.15*splitBark.g));
      float intimate=1.-smoothstep(5.,23.,distance(cameraPosition,vSceneWorld)), laid=.94*(1.-smoothstep(30.,55.,distance(cameraPosition,vSceneWorld)));
      if(laid<.93) {
        vec3 q=barkWay(p); float broad=.60*mossNoise(q*vec3(5.2,.55,5.2)+3.)+.40*mossNoise(q*vec3(12.,1.3,12.)+7.);
        float away=1.-smoothstep(-.10,.16,dot(normalize(vSceneNormal),normalize(vec3(.88,.12,.30)))+1.9*(broad-.5)-.20), roofed=smoothstep(6.1,8.0,p.y+1.6*(broad-.5));
        vec3 far=mix(vec3(1.08,1.05,1.02)*mix(.80,1.10,smoothstep(.34,.60,broad)),vec3(.43,.44,.50),away); far*=mix(vec3(1.),vec3(.50,.52,.50),roofed);
        outgoingLight*=mix(vec3(1.),far,1.-laid/.94);
      }
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif

      vec3 px_=dFdx(p),py_=dFdy(p); float away_=distance(cameraPosition,vSceneWorld), hand=uBarkOn*(1.-smoothstep(11.,19.,away_)), deep=0.;
      #ifdef HAS_GIRTH
      float own=step(vGirth,.9); hand*=own>.5?smoothstep(.055,.10,vGirth):1.;
      #else
      float own=0.;
      #endif
      if(laid>0.){ vec3 bark=hand<1.?barkPaint(p,sceneKey,length(fwidth(p)),light):vec3(0.);
        if(hand>0.){ vec4 hewn=barkSkin(p,px_,py_,normalize(vSceneNormal),normalize(vSceneWorld-cameraPosition),sceneKey,light,own,away_); bark=mix(bark,hewn.rgb,hand); deep=hewn.a*hand; }
        outgoingLight=mix(outgoingLight,mix(bark*vec3(1.10,1.06,1.)*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30*(1.-.6*hand)),laid); }
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
      }
      if(beside>0.){ float grain=mix(.5,mossNoise(barkWay(p)*vec3(47.,5.5,47.)+19.),1.-smoothstep(.008,.022,length(fwidth(p)))); vec4 cushion=barkMoss(p,1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.7-.1*hand,3.9-.2*hand,vSceneWorld.y),mix(1.-splitBark.g,.58+.42*deep,hand),length(fwidth(p)),grain);
        cushion.a*=mix(1.,.86+.14*deep,hand*smoothstep(1.5,2.6,vSceneWorld.y)); cushion.rgb*=mix(1.,barkRise,hand);
        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+4.2*min(under,.30)),cushion.a*beside*.90);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.;
        if(sod>.02){ float torn=mossNoise(p*vec3(15.,9.,15.)),nap=mossNoise(p*46.); float pile=mossNoise(p*vec3(150.,90.,150.)),edge_=sod+.30*(torn-.5)+.20*(nap-.5)+.50*(grain-.5)+.12*deep; sod=smoothstep(.475,.545,edge_); outgoingLight*=1.-.38*beside*smoothstep(.36,.49,edge_)*(1.-sod);
          
          outgoingLight=mix(outgoingLight,mix(vec3(.088,.108,.026),vec3(.270,.312,.074),smoothstep(.26,.76,.34*nap+.22*torn+.16*grain+.28*pile)),.92*sod*beside); }
        #endif
      }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Lm})*sign(dot(sceneKey,${Lm}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:c?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${m?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${m?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&E?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${p?`{ vec3 tn=normalize(vSceneNormal);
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

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${yo.has("house")?ym:""}

    ${wm}
    { vec3 along=normalize(cross(vec3(0.,1.,0.),vSlopeNormal)), up=cross(vSlopeNormal,along);
      if(uShLite<1.5)outgoingLight*=clay(vec2(u*sign(vSlopeNormal.z),v),vec2(dot(sceneKey,along),dot(sceneKey,up)),oldLight);


      vec3 tn=normalize(vSceneNormal); float turned=(1.-smoothstep(-.06,.22,dot(normalize(vSlopeNormal),sceneKey)))*uSceneLive
        *smoothstep(.01,.10,dot(normalize(cameraPosition-vSceneWorld),normalize(vSlopeNormal)));
      float crown=clamp(dot(tn,normalize(vSlopeNormal)),0.,1.), roll=dot(tn,along);
      float open=mix(smoothstep(.35,1.,crown)*(1.+.55*roll),.72,1.-hewn);
      outgoingLight*=mix(vec3(1.),vec3(1.42,1.20,1.10)+open*vec3(1.10,.92,1.02),turned); }



    if(dot(cameraPosition-vSceneWorld,vSlopeNormal)<0. && vRoofLocal.y>5.1 && abs(vRoofLocal.x-1.466)<6.45)
      outgoingLight=vec3(.03,.016,.012);
   }`:""}
   ${M?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,H=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader=(S?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(p?Jn+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+wi+za+xi+yf:"")+`
`+lo+(i&&E?Sn:"")+(i&&E&&v?_f:"")+(S?Rm:"")+(M?Em:"")+z+R+w.fragmentShader.replace(H,A+H)},e.customProgramCacheKey=()=>x()+"-scene-light-v713b-"+(l?"hw-":"")+(h?"stiff-":"")+(f?"skim-":"")+(c?"leafy-":"")+(m?"low-":"")+(g?"glints-":"")+(S?"sward-":"")+[r,i,a,l,d,u,p,!!E,!!(i&&E&&v)].join("-"),e.needsUpdate=!0}function Hm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var n0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Bm=lo.slice(lo.indexOf("vec3 sceneTurfTint("),lo.indexOf("float sceneFacing("));function Cm(e,t,n,o,r){let i=[],a=[],l=[],d=[],u=[-1,1],h=2477,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function p(c,m){let y=zf(c,m),v=jf(c,m);if(y>.46||f()+.92*y>1.13*v-.28||oa(c,m,n,o)<.63)return;let E=e(c-.18,m)-e(c+.18,m),S=e(c,m-.18)-e(c,m+.18),b=Math.atan2(S,E),g=b+.8*(f()-.5),s=Math.cos(b),x=Math.sin(b),w=.62+.25*v+.36*f(),M=new Oe(6260064),T=new Oe(13752944).lerp(new Oe(10009956),f());for(let z=0;z<4;z++){let R=g+(z-1.5)*.69+.46*(f()-.5),A=Math.cos(R),H=Math.sin(R),D=(f()-.5)*.11,k=.34+.16*f(),_=c-s*k-x*D,L=m-x*k+s*D,B=e(_,L),C=B-.017;if(!(B>.062))continue;let P=w*(.094+.097*f()),F=w*(.154+.184*f()),U=w*(.0042+.0034*f()),X=(.95+.2*f())*P,re=Math.min(.57,Math.sqrt(2.2*X)),J=T.clone().multiplyScalar(.85+.32*f()),j=M.clone().lerp(J,.26),Q=M.clone().lerp(J,.61),oe=i.length/3,ae=z%2?.6:-.6,ee=(K,G,N,I,V)=>{let O=N+ae*K*(1-V)*.28;i.push(_+A*K-H*O,C+G+ae*N,L+H*K+A*O);let W=N<0?.89:1.06;a.push(I.r*W,I.g*W,I.b),l.push(_,C,L,V*re)};for(let K of u)ee(0,0,K*U*.12,M,0);for(let K of u)ee(.23*F,.41*P,K*U*.89,j,.33);for(let K of u)ee(.56*F,.755*P,K*U*.53,Q,.66);ee(F,X,0,J,1);for(let K=oe;K<oe+4;K+=2)d.push(K,K+2,K+1,K+1,K+2,K+3);d.push(oe+4,oe+6,oe+5)}}if(r){let{N:c,x0:m,z0:y,cw:v,ch:E,h:S}=r,b=.0225;for(let g=0;g<c-1;g++)for(let s=0;s<c-1;s++){let x=s+c*g,w=S[x],M=S[x+1],T=S[x+c],z=m+(s+.5)*v,R=y+(g+.5)*E;w<b!=M<b&&p(z+v*(b-w)/(M-w),R),w<b!=T<b&&p(z,R+E*(b-w)/(T-w))}}return bs(i,a,l,d,t,"path_grass")}function bs(e,t,n,o,r,i,a=null){let l=new Ve;l.setAttribute("position",new Ge(e,3)),l.setAttribute("color",new Ge(t,3)),l.setAttribute("baseAndT",new Ge(n,4)),l.setIndex(o);let d=new Float32Array(e.length);for(let f=1;f<d.length;f+=3)d[f]=1;l.setAttribute("normal",new we(d,3));let u=new gt({side:je,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(f.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),f.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new Ae(l,u);return h.name=i,h}var{sin:Hn,cos:Dr,PI:Pm,hypot:ix,sqrt:cx}=Math,ul=2*Pm,lx=[9,17],fx=[6,18],ux=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function dx([e,t,n,o]){let r=e?Gf:qf,i=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[i],l=r[i+1],d=ix(l[0]-a[0],l[1]-a[1])||1,u=n*(Nf(t*18,e)*.92+.2+o);return[a[0]-(l[1]-a[1])/d*u,a[1]+(l[0]-a[0])/d*u]}var dl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Fm(e,t,n=()=>!1,o=!1){let r=764,i=()=>{r=r+1831565813|0;let m=Math.imul(r^r>>>15,1|r);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},a=[],l=[],d=[],u=[],h=(m,y,v,E,S,b)=>(a.push(m,y,v),l.push(...E),d.push(...S,b),a.length/3-1),f=0,p=0;for(let m of ux){let[y,v]=dx(m),E=m[4],S=Math.round(E*E*(o?520:1050));for(let b=0;b<S;b++){let g=cx((b+.5)/S),s=b*2.39996+.5*i(),x=1+.22*Hn(3*s+y)+.12*Hn(5*s+v),w=y+E*g*x*Dr(s)*1.2,M=v+E*g*x*Hn(s),T=e(w,M);if(T==null||T<.1||n(w,M,.06))continue;let z=g<.8&&i()<.035,R=(z?.12:.02+.058*(1-g*g))*(.8+.4*i()),A=[w,T,M],H=i()*ul,D=.86+.28*i(),k=i()<.1?1:0,_=.035*Dr(H),L=.035*Hn(H),B=w+_,C=T+R,P=M+L,F=h(w-.0022*Hn(H),T-.01,M+.0022*Dr(H),[.05,.11,.035],A,0),U=h(w+.0022*Hn(H),T-.01,M-.0022*Dr(H),[.05,.11,.035],A,0),X=h(B,C,P,[.17,.3,.09],A,.5);if(u.push(F,U,X),z){p++;let ae=.0125,ee=3,K=7,G=a.length/3;for(let N=0;N<=ee;N++)for(let I=0;I<K;I++){let V=N/ee*Pm*.92,O=I/K*ul+N*.45,W=ae*Hn(V+.06)*(1+.2*((I+N)%2)),Y=N/ee;h(B+W*Dr(O),C+ae*(1-Dr(V))-.004,P+W*Hn(O),[.52+.28*Y,.42+.32*Y,.36+.26*Y],A,.5)}for(let N=0;N<ee;N++)for(let I=0;I<K;I++){let V=G+N*K+I,O=G+N*K+(I+1)%K;u.push(V,O,V+K,O,O+K,V+K)}continue}f++;let re=(.036+.017*i())*(1-.18*g),J=.1+.22*i(),j=[.145*D,.265*D,.052*D],Q=[(.262+.07*k)*D,.425*D,(.09-.02*k)*D],oe=[.42*D,.54*D,.22*D];for(let ae=0;ae<3;ae++){let ee=H+ae/3*ul+.12*(i()-.5),K=Dr(ee),G=Hn(ee),N=(O,W,Y,ne)=>h(B+re*(K*W-G*O),C+re*Y,P+re*(G*W+K*O),ne,A,.5),I=a.length/3,V=N(0,.52,J*.52-.1,oe);for(let[O,W]of dl)N(O,W,J*W+.22*Math.abs(O)-.16*W*W,W<.05?j:Q);for(let O=0;O<dl.length;O++)u.push(V,I+1+O,I+1+(O+1)%dl.length)}}}let c=bs(a,l,d,u,t,"path_clover",o?fx:lx);return c.userData.leaves=f,c.userData.heads=p,c}var lr={x:-7.86,z:-19.78,half:[.622,2.778]};function mx(e,t){let n=e-lr.x,o=t-lr.z;return Math.hypot(s0(0,fr(.849*n+.529*o)-lr.half[0]),s0(0,fr(.529*n-.849*o)-lr.half[1]))}function px(e,t,n){let o=mx(e,t),r=Cn(1,s0(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[i,a]of Vf)if((e-i)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Cn(1,o/.45))}var{min:Cn,max:s0,abs:fr,sin:cr,cos:Bn,sqrt:Ss,PI:r0}=Math,hx=.62;function Wm(e,t){return fr(e-Mn.x)<Mn.w/2+.2&&t>0||fr(e-1.466)<1.16&&t<-7?0:t>0&&Cn(fr(e+1.921),fr(e-5.838))<.62?.55:1}var Ms=[new Oe(6063680),new Oe(10011234)],a0=[new Oe(7310652),new Oe(11979872)],vx=[new Oe(6457918),new Oe(9942611)],xx=[new Oe(9075524),new Oe(15519882)],gx=[28,44];function Es(e,t,n=t){let o=[],r=[],i=[],a=[],l=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function d(h,f,p,c,m,y,v,E,[S,b],g){let s=o.length/3,x=-m,w=c,M=.86+.28*l(),T=(A,H)=>{let D=E*A*A,k=v*H*(A<.01?.45:1),_=S.clone().lerp(b,A**1.2);o.push(h+c*D+x*k,f+y*A*(1-.13*A*E/y),p+m*D+w*k);let L=M*(H<0?.9:1.05)*(.78+.22*Cn(1,A*2.4));r.push(_.r*L,_.g*L,_.b*L),i.push(h,f,p,A*g)},z=n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[A,H]of z)T(A,-H),T(A,H);T(1,0);let R=s+z.length*2-2;for(let A=s;A<R;A+=2)a.push(A,A+2,A+1,A+1,A+2,A+3);a.push(R,R+2,R+1)}return{rand:l,blade:d,sown:(h,f,p=t?gx:null)=>{let c=bs(o,r,i,a,h,f,p),m=c.geometry.index;return c.userData.lod={near:m,far:new we(new m.array.constructor(0),1),on:"near"},c}}}function Nm(e,t,n,o=!1,r=!1,i=[]){let a=new _e().fromArray(n).invert(),l=new Z,d=new Z,{rand:u,blade:h,sown:f}=Es(4127,o,!0),{x:[p,c],z:[m,y]}=lt;for(let[S,b,g,s,x,w,M]of[[p,y,1,0,0,1,c-p],[p,m,1,0,0,-1,c-p],[p,m,0,1,-1,0,y-m],[c,m,0,1,1,0,y-m]])for(let T=-.04;T<M+.04;T+=.06+.085*u()){let z=.5+.5*cr(T*2.1+S*3+b)*Bn(T*.83+b*2+1),R=.01+.09*u()*u(),A=S+g*T+x*R,H=b+s*T+w*R,D=Wm(A,H),k=u()>.34+.8*z,_=u()<.13,L=u()<.1,B=u();if(!D)continue;l.set(A,0,H).applyMatrix4(a);let C=e(l.x,l.z)+bi(l.x,e(l.x,l.z),l.z,n)-.03,P=k?.13+.09*u():D*(.17+.28*z*(.45+.55*u())),F=o?3:k?5:8;for(let U=0;U<F;U++){let X=((U+.5)/F-.5)*r0*.92+(u()-.5)*.35,re=x*Bn(X)+g*cr(X),J=w*Bn(X)+s*cr(X);d.set(re,0,J).transformDirection(a);let j=L&&U===1,Q=P*(j?1.45:.62+.55*u())*(_?.62:1),oe=j?.0032:_?.0095+.004*u():.0048+.0042*u();h(l.x+(u()-.5)*.05*d.z,C,l.z-(u()-.5)*.05*d.x,d.x,d.z,Q,oe*(o?1.3:1),Q*(j?.22:_?.95:.34+.5*u()),j?xx:B+.3*u()>.58?a0:Ms,Cn(.42,Ss(s0(.02,Q))*.62))}}for(let[S,b,g,s,x,w,M]of[[p,y,1,0,0,1,c-p],[p,m,1,0,0,-1,c-p],[p,m,0,1,-1,0,y-m],[c,m,0,1,1,0,y-m]]){let T=Math.round(M*(o?30:66));for(let z=0;z<T;z++){let R=-.5+(M+1)*u(),A=.1+hx*u(),H=S+g*R+x*A,D=b+s*R+w*A,k=2*r0*u(),_=u(),L=u(),B=u();if(!Wm(H,D)||w>0&&fr(H-Mn.x)<Mn.w/2+.4+.5*A||w<0&&fr(H-1.466)<1.3)continue;l.set(H,0,D).applyMatrix4(a);let C=e(l.x,l.z),P=C+bi(l.x,C,l.z,n)-.03,F=(.13+.17*L)*(.7+.55*A);d.set(Bn(k),0,cr(k)),h(l.x,P,l.z,d.x,d.z,F,(.0046+.0044*L)*(o?1.4:1),F*(.25+.45*B),_>.55?a0:Ms,Cn(.42,Ss(F)*.62))}}let v=5167,E=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296;if(o)for(let S=0;S<144;S++){let b=S%2?1:-1,g=S%10<2,s=g?.78+.46*E():.955+.36*E(),x=1.466+b*s,w=m-.012-(g?.045:.72)*E(),M=E()*(g?.3:1.1),T=E();l.set(x,0,w).applyMatrix4(a);let z=e(l.x,l.z),R=z+bi(l.x,z,l.z,n)-.03,A=.1+.1*T;d.set(b*Bn(M),0,-Math.abs(cr(M))).transformDirection(a),h(l.x,R,l.z,d.x,d.z,A,(.005+.004*T)*1.45,A*(.25+.45*E()),E()>.7?a0:Ms,Cn(.42,Ss(A)*.62))}if(r)for(let S=0,b=o?2600:4200;S<b;S++){let g=(2*u()-1)*(lr.half[0]+.8),s=(2*u()-1)*(lr.half[1]+.8),x=lr.x+.849*g+.529*s,w=lr.z+.529*g-.849*s,M=2*r0*u(),T=u(),z=u(),R=u(),A=e(x,w),H=px(x,w,A);if(!H)continue;let D=H*(.1+.12*z);h(x,A-.012,w,Bn(M),cr(M),D,(.0036+.0036*z)*(o?1.4:1),D*(.25+.5*R),T>.5?vx:Ms,Cn(.42,Ss(D)*.62))}for(let[S,,b]of i)for(let g=0,s=o?30:46;g<s;g++){let x=2*r0*(g+u())/s,w=.08+.115*u()*u(),M=S+w*Bn(x),T=b+w*cr(x),z=(.07+.12*u())*(1.1-1.6*(w-.08))*(.88+.24*Bn(x-3.6)),R=u();h(M,e(M,T)-.03,T,Bn(x+.5*(u()-.5)),cr(x+.5*(u()-.5)),z,(.004+.004*u())*(o?1.25:1),z*(.22+.5*u()),R>.55?a0:Ms,Cn(.42,Ss(z)*.62))}return f(t,"wall_grass")}var{hypot:zs,min:Ta,max:Ts,sqrt:yx}=Math,Om=[.866,.5],wx=[12,20],bx=[new Oe(6719546),new Oe(11848792)],Sx=[new Oe(4154934),new Oe(8234579)],Mx=[new Oe(8747584),new Oe(14206592)];function Ex(e,t,n,o=.045){let r=[],i=new Float32Array(e.length/3).fill(NaN),a=d=>{if(i[d]!==i[d]){let u=e[d*3+1];i[d]=u>eo[1]+1.2?9:u-(n(e[d*3],e[d*3+2])??u-9)}return i[d]},l=0;for(let d=0;d<t.length;d+=3){let u=[t[d],t[d+1],t[d+2]],h=u.map(a);if(Ta(...h)>.012||Ts(...h)<.012)continue;let f=[];for(let s=0;s<3;s++){let x=u[s],w=u[(s+1)%3],M=h[s]-.012,T=h[(s+1)%3]-.012;if(M<0==T<0)continue;let z=M/(M-T);f.push([0,1,2].map(R=>e[x*3+R]+z*(e[w*3+R]-e[x*3+R])))}if(f.length<2)continue;let[p,c,m]=u.map(s=>[e[s*3],e[s*3+1],e[s*3+2]]),y=c.map((s,x)=>s-p[x]),v=m.map((s,x)=>s-p[x]),E=y[1]*v[2]-y[2]*v[1],S=y[0]*v[1]-y[1]*v[0],b=zs(E,S);if(b<1e-9)continue;E/=b,S/=b;let g=zs(f[1][0]-f[0][0],f[1][2]-f[0][2]);for(l+=g;l>=o;l-=o){let s=g?Ta(1,Ts(0,1-l/g)):0;r.push([f[0][0]+s*(f[1][0]-f[0][0]),f[0][2]+s*(f[1][2]-f[0][2]),E,S])}}return r}function Im(e,t,n,o=!1){let{rand:r,blade:i,sown:a}=Es(8271,o),l=Ex(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.042);for(let[u,h,f,p]of l){let c=zs(u-eo[0],h-eo[2]),m=Ta(1,Ts(0,(c-.75)/.8)),y=f*Om[0]+p*Om[1],v=1+(r()<.45+.55*m?1:0)+(r()<.55*m?1:0);if(!(r()<.26*(1-m)))for(let E=0;E<v;E++){let S=.004+.05*r()*r(),b=.05*(r()-.5),g=u+f*S-p*b,s=h+p*S+f*b,x=t(g,s);if(x==null)continue;let w=r()<.16+.34*m?-1:1,M=(r()-.5)*1.5,T=zs(w,M),z=(f*w-p*M)/T,R=(p*w+f*M)/T,A=(.06+.075*r()+.05*m*r())*(w<0?.85:1),H=(.0036+.0034*r())*(o?1.5:1);i(g,x-.012,s,z,R,A,H,A*(.3+.45*r()),r()<.05?Mx:y+.5*(r()-.5)>.05?bx:Sx,Ta(.3,yx(A)*.5))}}let d=a(n,"root_grass",wx);return d.userData.points=l.length,d}function qm(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let i=n.getY(r);if(i>eo[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let l=Ta(1,Ts(0,(zs(n.getX(r)-eo[0],n.getZ(r)-eo[2])-.5)/.6));o.setW(r,Ta(1,Ts(0,(i-a)/(.13+.07*l))))}o.needsUpdate=!0}var Vm=e=>[[8826192,13886588],[8102990,11850088]].map(([t,n])=>[new Oe(t).multiplyScalar(1+.5*e),new Oe(n).multiplyScalar(1+.7*e)]),zx=Vm(1),Tx=Vm(.12),{min:Gm,max:ml,sin:kx,cos:Rx,sqrt:_x,PI:Ax}=Math,ka={f:[-3.1,3.2],r:[-3.2,2.6]};function Lx(e,t,n){let{things:o,feet:r,edge:i}=Yi(e,t),a=Gm(1,ml(0,(n-.07)/.1));return o<.015||i>.16||!a?0:a*(.66+.34*Gm(1,ml(0,(i+.3)/.55)))*(r<0?.55:1)}function Um(e,t,n=!1){let{rand:o,blade:r,sown:i}=Es(7841,!0),a=n?12500:24e3;for(let l=0;l<a;l++){let d=Ke.x+ka.f[0]+(ka.f[1]-ka.f[0])*o(),u=Ke.z+ka.r[0]+(ka.r[1]-ka.r[0])*o(),h=2*Ax*o(),f=o(),p=o(),c=o(),m=o(),y=e(d,u),v=y==null?0:Lx(d,u,y);if(!v||m>1.1-4*ml(0,Yi(d,u).edge))continue;let E=v*(.065+.065*p);r(d,y-.006,u,Rx(h),kx(h),E,(.004+.0036*p)*(n?1.6:1),E*(.22+.55*c),(Yi(d,u).edge<-.24+.16*m?zx:Tx)[f>.45?0:1],.3*_x(E))}return i(t,"camp_grass")}var $m=`


float sideDab(vec2 p, vec2 size, float many, float seed, float px) {
  vec2 q = vec2(.62 * p.x - .785 * p.y, .62 * p.y + .785 * p.x) / size + vec2(seed, 0.), base = floor(q - .5); float bare = 1.;
  float wave = .16 * (hwNoise(p * 2.9) - .5), hair = hwNoise(vec2(q.x * 2.2, q.y * size.y * 30.)), soft = .045 + min(px, .3) / size.y;
  for (int i = 0; i < 4; i++) {
    vec2 c = base + vec2(mod(float(i), 2.), floor(float(i) * .5)); float a = hwHash(c + vec2(.31, .77)), b = hwHash(c + vec2(7.3, 3.1)), e = hwHash(c + vec2(1.9, 11.7));
    vec2 d = q - c - .5 - .5 * vec2(a - .5, b - .5); float turn = (e - .5) * .9; d = vec2(d.x - turn * d.y, d.y + turn * d.x); vec2 half_ = vec2(.36 + .18 * b, .30 + .16 * e);
    float edge = max(abs(d.x) - half_.x, abs(d.y) - half_.y) + wave + .03 * (hair - .5), here = smoothstep(.98 - many, 1.02 - many, fract(a * 17. + b * 5.));
    bare *= 1. - here * (1. - smoothstep(-soft, soft, edge)) * (.35 + .65 * fract(a * 9. + e * 3.)) * (1. - .45 * smoothstep(-.2, 1., -d.x / half_.x) * smoothstep(.40, .80, hair));
  }
  return 1. - bare;
}
float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float broad = sideDab(p, vec2(1.55, 1.15), min(.04 + 1.1 * heap, 1.), 3., px), mid = sideDab(p, vec2(.95, .66), .04 + .62 * heap, 17., px), small = sideDab(p, vec2(.46, .36), .03 + .30 * heap, 41., px);
  return (1. - (1. - .62 * broad) * (1. - .58 * mid) * (1. - .50 * small)) * smoothstep(.10, .45, p.y);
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
`;var Dx=yo.has("house"),jm={front:4.24,rear:4.28};function Km(e,t,n,o,r,i,a){let l=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:Zr.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:qo.rect,uHwOpenSpan:qo.span,uHwOpenNo:qo.no,uHwOpenKind:qo.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),u.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+wi+xi+za+xm+ta+$m+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      if(uGablePaint>.5){
        vec3 old=(diffuseColor.rgb/uGableMedian-vec3(1.));
        pigment=clamp(vec3(1.)+old*.55,vec3(.80),vec3(1.22));
      }




      pigment=mix(pigment,vec3(1.),.85*meld);
      pigment=max(pigment,vec3(.84));
      vec3 shade=mix(uPlasterShade,uRearShade,smoothstep(uWearBounds.w-.54,uWearBounds.w-.05,vPlasterLocal.y));
      float front=1.-smoothstep(uWearBounds.y+.05,uWearBounds.y+.20,vPlasterLocal.y);
      vec3 lit=mix(uPlasterLit,uFrontLit,front);
      pigment=mix(pigment,vec3(1.),.54*front);




      float around=behind*mix(1.,meld,wall);
      pigment=mix(pigment,vec3(1.),.59*around);
      shade+=vec3(.128,.105,.086)*around;



      float nearEave=(1.-smoothstep(.06,.42,4.39-vPlasterLocal.z))*step(vPlasterLocal.z,4.43);
      float longWall=1.-smoothstep(.10,.24,min(abs(vPlasterLocal.y-uWearBounds.y),abs(vPlasterLocal.y-uWearBounds.w)));
      float eaveOcclusion=1.-.30*nearEave*longWall;



      float skyFill=smoothstep(.05,4.25,vPlasterLocal.z);
      vec3 bounce=mix(vec3(.204,.165,.111),vec3(.174,.17,.179),skyFill);
      float wrap=.82+.18*max(0.,dot(n,key));


      vec3 fill=mix(shade,lit,.065)+bounce*wrap;


      float meadow=exp(-max(vPlasterLocal.z,0.)*.62), above=smoothstep(.9,5.2,vPlasterLocal.z);
      vec3 seen=mix(mix(vec3(1.),vec3(1.15,1.09,.76),meadow*(1.-.5*behind*long_)),vec3(.84,.96,1.23),above*(1.-.35*behind*long_));
      fill*=mix(vec3(1.),seen/dot(seen,vec3(.2126,.7152,.0722))*(1.+.10*meadow),.85);


      float wash_=wall*(1.-meld), up_=clamp(vPlasterLocal.z/5.6,0.,1.);
      vec3 clear_=mix(mix(vec3(1.20,1.10,.56),vec3(1.09,.925,1.13),smoothstep(.02,.40,up_)),vec3(.82,.96,1.40),smoothstep(.42,1.,up_)), eye_=vec3(.2126,.7152,.0722);
      fill=mix(fill,dot(fill,eye_)*mix(1.62,1.12,step(.5*(uWearBounds.x+uWearBounds.z),q.x))*clear_/dot(clear_,eye_),.85*wash_);
      outgoingLight=mix(fill,lit,light)*pigment*sceneShadowContrast(light)*eaveOcclusion;

      ${gm}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;


      { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        vec2 rake=vec2(dot(key,vec3(n.z,0.,-n.x)),key.y);
        if(uShLite<1.5)outgoingLight*=limeRelief(vec2(round_,vPlasterLocal.z),rake,light); }

      { float reach_=.72*(1.-meld)*mix(mix(1.,.55,behind),.92,wall);
        if(reach_>.01&&uShLite<1.5){ vec2 at_=vec2(mix(q.x+behind*31.7,q.y+63.1+step(q.x,.5*(uWearBounds.x+uWearBounds.z))*21.3,wall),vPlasterLocal.z); outgoingLight*=mix(vec3(1.),longCoat(at_,vec2(mix(key.x,key.z,wall),max(key.y,.35)),max(fwidth(at_.x),fwidth(at_.y)),light),reach_); } }

      if(wall>.5){ float own=1.-meld; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y)))),own); }

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_);


      { float near_=max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${Dx?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${jm.rear},${jm.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall;
        outgoingLight=mix(outgoingLight,vec3(.100,.052,.020),band*.88);
        if(uGablePaint>.5){


          float own=1.-meld;
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Hx={z:.958,top:4.55},Bx={z:.99,top:4.538};function Xm({v:e,tri:t,grain:n}){let o=Zn[0],r=(o.x[0]+o.x[1])/2,i=9794382,a=7096885,l=(p,c,m,y,v)=>{t(p,c,m,v),t(p,m,y,v)};function d(p,c,m,y,v,E,S,b,g,s,x=!1){let w=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([R,A])=>{let H=R*v/2,D=A*E/2,k=p(c+H,m+D,y+z);return k.uv=x?[D+m,H+c+z,.8]:[H+c,D+m+z,.8],k}),M=w(0),T=w(S);n(z=>z.uv),l(...T,b),l(...M.slice().reverse(),g);for(let z=0;z<4;z++){let R=(z+1)%4;l(M[z],M[R],T[R],T[z],z===2?s:g)}n(null)}function u(p,c){let m=-6.91+.558*c,y=4.218,v=.683*c,E=(M,T=0)=>{let z=.043-T;return[p(m-z,y+T,M),p(m+z,y+T,M),p(m+z,y+.144,M),p(m-z,y+.144,M)]},S=E(.01),b=E(.244),g=E(.25,.005);for(let M of[0,1,3]){let T=(M+1)%4;n(z=>[z.z+v,(M?z.y:z.x)+.59*v,.8]),l(S[M],S[T],b[T],b[M],a),l(b[M],b[T],g[T],g[M],i)}let s=.33*Math.sin(c*2.64);n(M=>{let T=M.x-r-m,z=T/.038+s;return[v+1.6*T,.37*v+.87*(M.y-y)-.016*z*z,.9]});let x=g[0],w=g[3];for(let M=1;M<=4;M++){let T=g[0].clone().lerp(g[1],M/4),z=g[3].clone().lerp(g[2],M/4);l(x,T,z,w,i),x=T,w=z}n(null)}function h(){let p=(c,m,y)=>e(r+c,m,o.hinge[1]+y);for(let c=0;c<23;c++)u(p,c);f(e,Hx)}function f(p,{z:c,top:m}){let y=-5.355,v=0;for(;y<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-y),S=m+.006*Math.sin(v*1.73),b=.004*Math.sin(v*3.1+.6);d(p,y+E/2,(S+m-.08)/2,c-.03+b,E+.001,S-m+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),y+=E,v++}d(p,1.465,m-.041,c-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>f((p,c,m)=>e(2.93-p,c,-7.025-m),Bx)}}function Ym(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ra={v:.508,height:.056,run:.42};function Zm(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,i=new Set;for(let l=0;l<o.count;l+=3){let d=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=d.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);d.forEach(h=>(u?r:i).add(h))}let a=0;for(let l of r)if(!i.has(l)){let d=t.getX(l),u=t.getY(l),h=t.getZ(l),f=u+.8167*Math.abs(h+3.5125)-8.057,p=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(l,h*Ra.run,Ra.v+Ra.height*Math.min(1,Math.max(0,p>.9?.5+f*3.2:p*.5))),a++}return{count:a,shared:r.size-a}}function Qm(e){let{position:t,uv:n}=e.attributes,o=e.index,r=p=>{let c=t.getX(p),m=t.getY(p),y=t.getZ(p);return(c<Pn.x[0]||c>Pn.x[1])&&m>Pn.y[0]&&m<Pn.y[1]&&y>Pn.z[0]&&y<Pn.z[1]},i=p=>t.getX(p)>7.89&&t.getY(p)>.004&&t.getY(p)<.09&&t.getZ(p)>-5.85&&t.getZ(p)<-4.57,a=p=>t.getX(p)>7.88&&t.getX(p)<7.915&&t.getZ(p)>.705&&t.getZ(p)<.74&&t.getY(p)>3.9&&t.getY(p)<4.74,l=new Set,d=new Set,u=0,h=0;for(let p=0;p<o.count;p+=3){let c=[o.getX(p),o.getX(p+1),o.getX(p+2)];if(c.every(i)){for(let y=1;y<3;y++)o.setX(p+y,c[0]);u++}if(c.every(a)){for(let y=1;y<3;y++)o.setX(p+y,c[0]);h++}let m=c.every(r)?l:d;c.forEach(y=>m.add(y))}let f=0;for(let p of l)if(!d.has(p)){let c=t.getX(p),m=t.getY(p),y=t.getZ(p);n.setXY(p,(c+y)*Ra.run,Ra.v+Ra.height*(m-Pn.y[0])/(Pn.y[1]-Pn.y[0])),f++}return{count:f,shared:l.size-f,planks:u,ribbons:h}}function Jm(e,t,n,o=[],r=!1){let i=(S,b,g)=>new e.Vector3(S,b,g),a=[],l=[],d=[],u=null;function h(S,b,g,s){let x=new e.Color(s);for(let w of[S,b,g])a.push(w.x,w.y,w.z),l.push(x.r,x.g,x.b),u?d.push(...u(w)):d.push(0,0,0)}function f(S,b,g,s){let x=b.clone().sub(S).normalize(),w=x.clone().cross(Math.abs(x.z)<.9?i(0,0,1):i(0,1,0)).normalize(),M=x.clone().cross(w),T=z=>w.clone().multiplyScalar(g*Math.cos(z*Math.PI/3)).addScaledVector(M,g*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let R=T(z),A=T(z+1),H=S.clone().add(R),D=b.clone().add(R),k=S.clone().add(A),_=b.clone().add(A);h(H,k,D,s),h(k,_,D,s),h(b,D,_,s)}}function p(S){let b=new e.BufferGeometry;b.setAttribute("position",new e.Float32BufferAttribute(a,3)),b.setAttribute("color",new e.Float32BufferAttribute(l,3)),b.computeVertexNormals(),b.computeBoundingBox(),b.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});b.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=x=>{x.uniforms.uTimber=Qn(),x.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),x.fragmentShader=Jn+`varying vec3 vMill;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let s=new e.Mesh(b,g);return s.name=S,s.userData.doorHardware=!1,s.userData.houseWarp=!0,s.userData.keepPainted=!0,s.receiveShadow=!0,n.add(s),s}let c=S=>{let b=S.geometry.boundingBox;return b.max.x-b.min.x<b.max.z-b.min.z?"gable":b.min.z>-3.52?"front":"rear"},m=0;function y(S,b,g,{door:s,pair:x,wall:w,underEave:M,sunk:T=0}){let z=b/2,R=g/2,A=s?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function D(B,C,P,F,U,X,re,J=H){let j=U/2,Q=Math.min(.011,j*.42),oe=[[-j,X],[-j,re-Q],[-j+Q,re],[j-Q,re],[j,re-Q],[j,X]],ae=++m*.381;function ee(N){return oe.map(([I,V])=>{let O=B?S(C+I,P+N,V):S(C+N,P+I,V);return O.boardUV=[N+ae,I+V*.46+ae*.37,1],O})}let K=ee((B?-1:1)*F/2),G=ee((B?1:-1)*F/2);u=N=>N.boardUV;for(let N=0;N<5;N++)h(K[N],K[N+1],G[N],J[N]),h(G[N],K[N+1],G[N+1],J[N]),N>0&&N<5&&(h(K[0],K[N],K[N+1],6047541),h(G[0],G[N],G[N+1],7559744));u=null}let k=[3615524,7821113,5325358,8874305,4272676],_=z+(s?.006:-.025),L=2*(_+A);for(let B of[-1,1]){let C=B*(_+A/2);D(!0,C,0,g,A,-.028,.053-T),D(!0,B*(_+.008),0,g,.016,.049,.067,k);for(let P of[R-.072,.082-R])f(S(C,P,.05),S(C,P,.058),.007,5193004)}if(M)w==="front"?(D(!1,0,R+.028,L,.056,-.026,.065),m+=2,D(!1,0,R+.064,L+.056,.022,.008,.094,k)):(m+=3,D(!1,0,R+.069,L+.104,.022,.008,.118,k));else{if(D(!1,0,R+.031,L,.062,-.026,.064),D(!1,0,R+.069,L+.044,.018,-.019,.077,k),D(!1,0,R+.095,L+.106,.034,-.025,s?.16:.108),x&&D(!0,0,0,g,.082,-.012,.063),s||x)return;D(!1,0,R+.117,L+.119,.013,.008,.116,k)}for(let B of[-R*.685,R*.67]){let C=_-.011;f(S(C,B-.042,.071),S(C,B+.042,.071),.012,5784622),f(S(C,B+.028,.071),S(C,B+.043,.071),.013,12095838)}if(w==="front"){D(!1,0,-R-.026,L,.055,-.026,.053);return}D(!1,0,-R-.063,L-.071,.072,-.032,.054,k),D(!1,0,-R-.015,L+.102,.049,-.036,.157),D(!1,0,-R-.047,L+.067,.017,.021,.135,k);for(let B of[-1,1]){let C=B*(z-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],F=re=>P.map(([J,j])=>S(C+re*.025,J-R,j)),U=F(-1),X=F(1);for(let re=1;re<U.length;re++)h(U[re-1],X[re-1],U[re],5323305),h(X[re],X[re-1],U[re],6769974),re>1&&(h(U[0],U[re-1],U[re],5654063),h(X[0],X[re-1],X[re],8480330))}}let v=Xm({v:i,tri:h,grain:S=>{u=S}}),E={};for(let S of[...o].sort((b,g)=>c(b).localeCompare(c(g)))){let H=function(k,_,L,B,C){let P=L*.5,F=[[-B,-.003],[-B,C-.005],[-B*.65,C],[B*.65,C],[B,C-.005],[B,-.003]],U=F.map(([J,j])=>k?A(_+J,-P,j):A(-P,_+J,j)),X=F.map(([J,j])=>k?A(_+J,P,j):A(P,_+J,j)),re=k?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)h(U[J],U[J+1],X[J],re[J]),h(X[J],U[J+1],X[J+1],re[J])},b=c(S),g=E[b]??={start:a.length/3,count:0};if(!g.count&&r&&b!=="gable"){b==="front"?v.porch():v.rear();let k=Zn[b==="front"?0:1];y((_,L,B)=>i((k.x[0]+k.x[1])/2+k.side*_,(k.y[0]+k.y[1])/2+L,k.hinge[1]+k.side*B),k.x[1]-k.x[0],k.y[1]-k.y[0],{door:!0,sunk:b==="rear"?.035:0})}let s=S.geometry.boundingBox,x=s.getCenter(i()),w=s.getSize(i()),M=w.z>w.x,T=M?i(Math.sign(x.x-1.47),0,0):i(0,0,Math.sign(x.z+3.52)),z=i(0,1,0).cross(T),R=Math.max(w.x,w.z),A=(k,_,L)=>x.clone().addScaledVector(z,k).addScaledVector(T,L).setY(x.y+_);f(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),f(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),H(!0,0,.94*w.y,.016*R,.026),H(!1,0,.91*R,.009*w.y,.02);for(let k of[-1,1])H(!0,k*.452*R,.94*w.y,.012*R,.022),H(!1,k*.462*w.y,.92*R,.008*w.y,.023);b==="rear"&&x.y<2.4&&x.x>3?x.x<4.666&&y((k,_,L)=>A(k-R*.5,_,L),2*R,w.y,{pair:!0}):y(A,R,w.y,{wall:b,underEave:!M&&x.y>2.4}),g.count=a.length/3-g.start}a.length&&(p("window_beads").userData.sashRanges=E)}var{sin:Go,cos:Hr,PI:un,min:_a,max:i0,hypot:e2}=Math,pl=2*un,n2=100,r2=200,Cx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Xe=Cx,hl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},a2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function s2(e,t){let[n,o]=a2(t),r=(u,h,f)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*f],i=[],a=e.count;e.shift=u=>{let h=r(...u);return i.push(h),h};function l(u,h){let f=e.index.length,p=r(...u);h();let c=0;for(let m=f;m<e.index.length;m+=3){let[y,v,E]=[0,1,2].map(S=>i[e.index[m+S]-a].map((b,g)=>b-p[g]));c+=y[0]*(v[1]*E[2]-v[2]*E[1])+y[1]*(v[2]*E[0]-v[0]*E[2])+y[2]*(v[0]*E[1]-v[1]*E[0])}if(c<0)for(let m=f;m<e.index.length;m+=3){let y=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=y}}function d(u,[h,f],p,c,{r:m=.005,id:y=1,kind:v=Xe.wood,edges:E=[v,v],rows:S=4,dip:b=0,ends:g=!0}={}){let s=(p[0]+p[1])/2,x=(p[1]-p[0])/2,w=(h+f)/2,M=(D,k)=>b&&k>s?b*i0(0,1-((D-w)/(.4*(f-h)))**2)**2:0,T=(D,k,_)=>{let L=k-M(D,k);return u==="y"?[k,D,_]:[D,L,_]},z=m>0,R=z?[[[p[0]+m,c[1]],[p[1]-m,c[1]],v],[[p[1]-m,c[1]],[p[1],c[1]-m],Xe.arris],[[p[1],c[1]-m],[p[1],c[0]+m],E[1]],[[p[1],c[0]+m],[p[1]-m,c[0]],Xe.arris],[[p[1]-m,c[0]],[p[0]+m,c[0]],v],[[p[0]+m,c[0]],[p[0],c[0]+m],Xe.arris],[[p[0],c[0]+m],[p[0],c[1]-m],E[0]],[[p[0],c[1]-m],[p[0]+m,c[1]],Xe.arris]]:[[[p[0],c[1]],[p[1],c[1]],v],[[p[1],c[1]],[p[1],c[0]],E[1]],[[p[1],c[0]],[p[0],c[0]],v],[[p[0],c[0]],[p[0],c[1]],E[0]]],A=([D,k])=>[_a(p[1]-m,i0(p[0]+m,D)),_a(c[1]-m,i0(c[0]+m,k))],H=z?[[h,h+m,1,0],[h+m,f-m,S],[f-m,f,1,1]]:[[h,f,S]];e.id=y,l(T(w,s,(c[0]+c[1])/2),()=>{for(let[D,k,_]of R)for(let[L,B,C,P]of H)e.net(C,1,(F,U)=>{let X=[D[0]+(k[0]-D[0])*F,D[1]+(k[1]-D[1])*F],re=L+(B-L)*U;(P===0&&U===0||P===1&&U===1)&&(X=A(X)),e.put(T(re,...X),re-w,X[0]-s,P===void 0?_:Xe.arris)});if(g)for(let D of[h,f])e.net(1,1,(k,_)=>e.put(T(D,p[0]+m+k*2*(x-m),c[0]+m+_*(c[1]-c[0]-2*m)),k*2*x,_*(c[1]-c[0]),Xe.end));if(g){let D=e.index.length;for(let k=D-6;k<D;k+=3){let _=e.index[k+1];e.index[k+1]=e.index[k+2],e.index[k+2]=_}}})}return{W:n,H:o,at:r,solid:l,stock:d}}function t2(e,t,n){let{a:o,y:r,w:i,tall:a}=e,l=i+n;if(!a)return Array.from({length:t+1},(h,f)=>[o+l*Hr(f/t*pl),r+l*Go(f/t*pl)]);let d=Array.from({length:t-5},(h,f)=>[o+l*Hr(f/(t-6)*un),r+.04+l*Go(f/(t-6)*un)]),u=r-a-n;return[...d,d.at(-1),[o-l,u],[o-l,u],[o+l,u],[o+l,u],d[0]]}function Px(e,t,n){let o=hl[t.id],{W:r,H:i,solid:a,stock:l}=s2(e,t),d=-uc,u=0;o.planks.forEach((v,E)=>{let S=E===o.planks.length-1,b=S?r:u+v,g=.0011*Go(E*2.4+1);l("y",[.004,i],[u,b],[d-g,g],{r:n?.0058:0,id:E+1,edges:[E?Xe.dark:Xe.wood,S?Xe.wood:Xe.dark],rows:4}),u=b});for(let[v,E]of o.straps.entries()){l("a",[.046,r-.046],[E-o.ledge,E+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+v,rows:4});let S=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],b=n?S:S.filter((g,s)=>[0,1,4,6,9,11,13].includes(s));if(e.id=20+v,a([.11,E,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(b.length-1,1,(s,x,w,M)=>{let[T,z]=b[M],R=_a(.0042,z*.45),A=.0062-.0016*T/.23,H=n?[[-z,-.002],[-z+R,A],[0,A+(T>.176?.0036:.0012)],[z-R,A],[z,-.002]][g+w]:[w?z:-z,.005];e.put([T,E+H[0],H[1]],T,H[0],Xe.iron)})}),a([0,E,0],()=>e.turned([0,E,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Xe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,E,.004],()=>e.turned([g,E,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Xe.iron,7));if(n)for(let g=0;g<5;g++){let s=.105+g*(r-.21)/4;a([s,E,d-.029],()=>e.turned([s,E,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Xe.iron,6))}}let{light:h}=o,f=n?h.tall?30:28:14;for(let[v,E]of[[.001,1],[d-.001,-1]]){e.id=30+E;let S=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],b=0,g=S.map(([M])=>t2(h,f,M));a([h.a,h.y,v],()=>e.net(S.length-1,g[0].length-1,(M,T,z,R)=>{z||(b=R?b+e2(S[R][0]-S[R-1][0],S[R][1]-S[R-1][1]):0),e.put([...g[R][z],v+E*S[R][1]],M*(h.tall?1.05:.75),b,Xe.turned)}));let s=t2(h,f,.001),x=v+E*.003;a([h.a,h.y,v-E*.02],()=>{let M=e.put([h.a,h.y,x],0,0,Xe.pane),T=s.map(([z,R])=>e.put([z,R,x],z-h.a,R-h.y,Xe.pane));for(let z=1;z<T.length;z++)e.index.push(M,T[z-1],T[z])});let w=(M,T,z)=>l(M,T,[z-.0055,z+.0055],E>0?[x-.002,x+.0105]:[x-.0105,x+.002],{r:n?.003:0,id:40,kind:Xe.turned,rows:1,ends:!1});h.tall?(w("y",[h.y-h.tall,h.y+.04+h.w],h.a),w("a",[h.a-h.w,h.a+h.w],h.y+.012)):(w("y",[h.y-h.w,h.y+h.w],h.a),w("a",[h.a-h.w,h.a+h.w],h.y))}let[p,c]=o.hand;for(let[v,E]of[[.001,1],[d-.001,-1]]){e.id=50;let S=(b,g)=>1+(g<.45?(o.ring?.115:.05)*Hr((o.ring?4:6)*b):0);if(a([p,c,v],()=>e.turned([p,c,v],[0,0,E],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Xe.iron,n?20:8,S)),n){let b=c-.118;a([p,b,v],()=>e.turned([p,b,v],[0,0,E],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Xe.iron,18,g=>1/e2(Hr(g)/.62,Go(g)/1.25)*1)),a([p,b,v],()=>e.turned([p,b+.006,v+E*.0046],[0,0,E],[[0,.0058],[2e-4,0]],Xe.dark,10)),a([p,b,v],()=>e.net(1,1,(g,s)=>e.put([p+(g-.5)*(.004+.004*(1-s)),b-.013+s*.018,v+E*.0048],0,0,Xe.dark)))}if(e.id=50+n2,a([p,c,v+E*.019],()=>e.turned([p,c,v+E*.019],[0,0,E],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Xe.iron,n?12:6)),o.ring){let g=n?20:10,s=Array.from({length:g+1},(x,w)=>{let M=w/g*pl+un/2;return[p+.046*Hr(M),c-.046+.006+.046*Go(M),v+E*(.03-.012*(1-Go(M)))]});a([p,c-.046,v+E*.03],()=>e.cord(s,x=>.0056+.0026*Go(un*x)**4,Xe.iron,n?6:4,null,[0,0,1]))}else{let b=n?15:6,g=Array.from({length:b+1},(s,x)=>{let w=x/b,M=i0(0,w-.8)/.2;return[p-.15*_a(w/.8,1)-.013*Go(M*un*.9),c+.01*Go(w*un)-.005*w-.016*(1-Hr(M*un*.9)),v+E*(.034+.01*Go(_a(1,w*2.2)*un/2))]});a([p-.07,c,v+E*.04],()=>e.cord(g,s=>s<.001||s>.999?4e-4:.0118-.0052*s+.0022*Go(un*_a(1,s/.8))**2,Xe.iron,n?8:5,s=>1+.16*Hr(2*s),[0,0,1]))}}let m=d-.003,y=c+.064;if(l("a",[r-.315,r-.031],[y-.0085,y+.0085],[m-.0085,m],{r:n?.0022:0,id:60+r2,kind:Xe.iron,rows:2}),e.id=61,n){a([r-.315,y,d],()=>e.turned([r-.305,y,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Xe.iron,12));let v=r-.165;a([v,y+.012,d-.008],()=>e.cord([[v,y-.024,d+.002],[v,y-.024,d-.012],[v,y-.016,d-.0185],[v,y+.032,d-.0185],[v,y+.04,d-.012],[v,y+.04,d+.002]],.0048,Xe.iron,6,null,[1,0,0]))}}function Fx(e,t,n){let o=hl[t.id],{W:r,solid:i,stock:a}=s2(e,t),l=-uc,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Xe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[l-.036,l-.004],{r:.001,id:71,kind:Xe.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[l-.03,l-.003],{r:.002,id:71,kind:Xe.iron,rows:1}),i([r-.038,d,l-.016],()=>e.cord([[r-.036,d-.014,l-.016],[r-.043,d-.008,l-.016],[r-.046,d+.006,l-.016]],h=>.0045-.0015*h,Xe.iron,5,null,[0,0,1])));let u=pc[t.id];e.shift=h=>h,Yf(e,u,t.side,n)}function i2(e,t,n){let o=Yr();t(o,e,!0);let r=o.index.length;t(o,e,!1);let i=o.geometry(),a=i.index.array,l=new we(a.slice(0,r),1),d=new we(a.slice(r),1);return i.setIndex(l),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:l,far:null,on:"near",fine:[{error:n,index:d}]}}}var Wx=e=>i2(e,Px,.006),Nx=e=>i2(e,Fx,.006),Ox=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), sway=.006*sin(g.x*2.6+id*2.1);
  vec2 q=vec2(g.x+id*7.13,g.y+sway+id*.37);
  float wash=drNoise(q*vec2(1.7,8.)), run=drNoise(q*vec2(1.1,31.));
  float t=.52+.66*(wash-.5)+.40*(run-.5)+.34*(own-.5);
  vec3 c=mix(deep,pale,smoothstep(.10,.92,t));
  c*=1.+.17*(own-.5); c=mix(c,c*vec3(1.10,1.0,.86),smoothstep(.35,.8,drNoise(q*vec2(.9,3.)+5.)));
  float stroke=drNoise(q*vec2(1.5,44.)+9.), broken=smoothstep(.30,.55,drNoise(q*vec2(7.,120.)));
  c+=pale*.17*smoothstep(.62,.68,stroke)*broken; c*=1.-.15*smoothstep(.60,.67,drNoise(q*vec2(1.3,52.)+21.))*broken;
  return c*(1.+fine*.17*(drNoise(q*vec2(5.,260.))-.5));
}
float drBox(vec2 p,vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }

float drLight(vec2 p){ vec2 q=p-uDoorLight.xy; if(uDoorLight.w<.001)return length(q)-uDoorLight.z; q.y-=.04; return q.y>0.?length(q)-uDoorLight.z:drBox(q+vec2(0.,.5*(uDoorLight.w+.04)),vec2(uDoorLight.z,.5*(uDoorLight.w+.04))); }

float drContact(vec2 p,float outer){
  vec2 s=p+vec2(.0025,.0055)*outer; float k=0.;
  for(int i=0;i<2;i++){ float y=i==0?uDoorStraps.x:uDoorStraps.y;
    if(outer>.5){ float w=mix(.030,.011,clamp(s.x/.168,0.,1.)); vec2 e=(s-vec2(.201,y))/vec2(.034,.026);
      k=max(k,1.-smoothstep(-.002,.015,min(drBox(s-vec2(.084,y),vec2(.084,w)),(length(e)-1.)*.026))); }
    else k=max(k,.8*(1.-smoothstep(0.,.030,drBox(s-vec2(.5*uDoorSize.x,y),vec2(.5*uDoorSize.x-.046,uDoorHand.w))))); }
  k=max(k,1.-smoothstep(.026,.052,drLight(s)));
  vec2 h=s-uDoorHand.xy; k=max(k,1.-smoothstep(.040,.064,length(h)));
  k=max(k,.9*(1.-smoothstep(-.002,.013,drBox(h+vec2(0.,.118),vec2(.012,.028)))));
  if(uDoorHand.z>.5)k=max(k,.55*(1.-smoothstep(.006,.020,abs(length(h+vec2(0.,.040))-.046))));
  else k=max(k,.55*(1.-smoothstep(.006,.024,drBox(h+vec2(.075,.004),vec2(.085,.004)))));
  if(outer<.5)k=max(k,.7*(1.-smoothstep(0.,.014,drBox(s-vec2(uDoorSize.x-.17,uDoorHand.y+.064),vec2(.14,.0085)))));
  return k;
}


vec3 drOut(vec3 P,vec3 r){
  bool rear=uDoorAt.w<0.; float ahead=max(r.z,.06), az=r.x/ahead, y=r.y/length(vec2(r.x,ahead));
  if(y>0.){
    vec3 c=mix(mix(vec3(.105,.290,.440),vec3(.040,.195,.415),smoothstep(.04,.20,y)),vec3(.016,.120,.323),smoothstep(.18,.50,y));
    float puff=1.-abs(2.*drNoise(vec2(az*13.,y*15.+3.))-1.), small=1.-abs(2.*drNoise(vec2(az*34.,y*38.))-1.);
    float heap=rear?.050+.120*exp(-pow((az+.56)/.15,2.))+.135*exp(-pow((az-.33)/.20,2.)):.075+.165*exp(-pow((az+.70)/.26,2.))+.110*exp(-pow((az-.32)/.15,2.));
    heap*=.70+.36*puff+.12*small; float in_=heap-y, k=smoothstep(-.004,.005,in_);
    vec3 body=rear?mix(vec3(.205,.165,.185),vec3(.860,.600,.420),smoothstep(.16,.62,.62*puff+.38*small-.30*smoothstep(.03,.12,in_)+.10)):mix(vec3(.205,.155,.195),vec3(.330,.250,.270),.6*puff);
    if(!rear)body=mix(body,vec3(.90,.72,.58),smoothstep(.014,.002,in_));
    c=mix(c,body,k); return mix(c,vec3(.125,.125,.205),.80*smoothstep(.022,.003,y));
  }
  float ground=rear?-.40:-.10, t=(P.y-ground)/max(-r.y,.004); vec2 at=P.xz+r.xz*t;
  float shore=rear?8.4-.085*(at.x-2.2)*(at.x-2.2):mix(23.,10.5,smoothstep(-9.,3.,at.x)); shore=max(shore,3.)+.22*(drNoise(vec2(az*70.,2.))-.5);
  if(at.y>shore){
    vec2 w=vec2(az,1.)/(.010-y); float band=drNoise(vec2(w.x*.55,w.y*.95)), run=smoothstep(.68,.82,drNoise(vec2(w.x*.8+7.,w.y*1.9)));
    vec3 c=mix(vec3(.084,.168,.226),vec3(.066,.130,.172),smoothstep(.0,.20,-y)); c*=.88+.26*band; c=mix(c,vec3(.42,.36,.31),.34*run*smoothstep(.0,.03,-y));
    return mix(c,vec3(.095,.160,.150),.8*smoothstep(3.2,.2,at.y-shore));
  }
  float tuft=drNoise(vec2(at.x*9.,at.y*3.)), blade=drNoise(vec2(az*150.,y*36.)), broad=drNoise(at*vec2(.7,.5)+4.);
  vec3 grass=rear?mix(vec3(.030,.060,.009),vec3(.120,.160,.022),.35*tuft+.30*broad+.55*smoothstep(3.6,5.2,at.x)):mix(vec3(.085,.145,.022),vec3(.215,.275,.046),.55*broad+.45*tuft); grass*=.80+.42*blade;
  float bend=clamp((at.y-3.6)/3.1,0.,1.6), mid=rear?1.5+2.7*bend*sqrt(bend):1.80+.14*sin(at.y*.9), wide=(rear?.37:.30)+.13*(drNoise(at*2.3)-.5);
  vec3 path=(rear?vec3(.190,.130,.066):vec3(.330,.205,.092))*(.74+.46*drNoise(at*vec2(5.,2.)));
  return mix(grass,path,smoothstep(.10,-.06,abs(at.x-mid)-wide));
}

vec3 drPane(vec2 g,vec3 p,vec3 e,float outer,float open){
  vec2 q=g/uDoorLight.z; vec2 pane=vec2(q.x>0.?1.:-1.,g.y>.012*step(.001,uDoorLight.w)?1.:-1.); float own=drHash(pane+uDoorLight.xy*9.);
  vec2 look=q-clamp(e.xy/max(abs(e.z),.25),-1.4,1.4)*.55+.10*vec2(sin(q.y*7.+own*6.),sin(q.x*6.+own*9.));
  float rim=max(0.,-drLight(uDoorLight.xy+g)), shade=smoothstep(.0,.030,rim);
  if(outer>.5){
    vec3 room=mix(vec3(.040,.021,.011),vec3(.66,.300,.080),.92*exp(-1.9*dot(look-vec2(.28,-.30),look-vec2(.28,-.30))));
    room*=.82+.36*own;
    float up=smoothstep(-.7,1.3,look.y+.45*look.x+.3*(own-.5));
    vec3 sky=mix(vec3(.17,.24,.29),vec3(.56,.66,.70),up);
    float face=1.-abs(e.z), k=mix(.03+.26*up*up,.72,face*face)+.35*open;
    vec3 c=mix(room,sky,clamp(k,0.,1.));
    float gleam=smoothstep(.13,.02,abs(look.x*.72+look.y-.30-.25*own))+.5*smoothstep(.05,.01,abs(look.x*.72+look.y+.05-.25*own));
    return (c+.13*gleam)*mix(.30,1.,shade);
  }

  vec3 r=normalize(-e+vec3(.004*sin(q.y*5.+own*6.),.003*sin(q.x*6.+own*9.),0.));
  vec3 day=drOut(vec3(uDoorAt.xy+p.xy,.05),r)*1.24+.022*vec3(.94,1.,1.05)*smoothstep(.10,.02,abs(look.x*.72+look.y-.2-.3*own));
  return day*mix(.62,1.,shade);
}
${Zf}

vec3 doorPaint(vec3 p,vec4 m,vec3 n,vec3 e,float px,out float shine,out float lit){
  float kind=m.z, id=m.w, outer=smoothstep(-.044,-.010,p.z), fine=1.-smoothstep(.0012,.0060,px); shine=0.; lit=0.;
  if(kind>2.5&&kind<3.5||kind>8.5&&kind<9.5){
    float beat=drNoise(p.xy*140.+p.z*90.), warm=drNoise(p.xy*23.+p.z*17.+id);
    shine=.55+.5*beat*fine;
    if(kind>8.5){ shine=.8; float run=drNoise(vec2(p.x*74.+p.z*96.,p.y*13.+id)),pool=drNoise(p.xy*31.+p.z*44.); return mix(mix(vec3(.225,.110,.052),vec3(.330,.168,.080),warm),vec3(.176,.196,.146),.34*smoothstep(.34,.96,.55*run+.45*pool)*smoothstep(-.2,.7,n.y)); }
    return mix(vec3(.046,.041,.039),vec3(.090,.062,.043),smoothstep(.35,.8,warm))*(1.+.45*fine*(beat-.5));
  }
  if(kind>6.5&&kind<7.5)return vec3(.030,.017,.010);
  if(kind>3.5&&kind<4.5){ lit=1.; return drPane(m.xy,p,e,step(-.02,p.z),uDoorMoves.x); }
  if(kind>7.5&&kind<8.5){ lit=1.; return lampGlass(p,m,n,e,px); }
  if(kind>4.5&&kind<5.5){ shine=.10; vec3 deep=mix(vec3(.170,.066,.020),uDoorDeep*.52,outer); float way=length(n.xy); vec2 in_=normalize(uDoorLight.xy-p.xy+1e-4);
    return drOak(m.yx*vec2(1.,.4)+m.xy*vec2(.6,0.),id,deep*1.55,deep*.9,fine)*(1.+.34*n.y-.26*n.x)*mix(1.,.80,way*smoothstep(.2,.9,dot(normalize(n.xy+1e-4),in_))); }
  vec3 pale=mix(vec3(.440,.198,.066),uDoorPale,outer), deep=mix(vec3(.265,.098,.026),uDoorDeep,outer);
  if(kind>9.5){ pale=vec3(.330,.215,.115); deep=vec3(.180,.105,.050); }
  vec3 c=drOak(m.xy,id,pale,deep,fine);
  if(kind>1.5&&kind<2.5)c=drOak(m.yx,id,pale*.9,deep*.8,fine);
  if(kind>9.5){
    float mid=1.-smoothstep(.16,.44,abs(m.x)+.06*(drNoise(m.xy*vec2(9.,40.))-.5));
    return c*mix(vec3(.62,.60,.58),vec3(1.32,1.29,1.22),mid);
  }
  float rub=drNoise(vec2(m.x*7.+id*3.,id)), near=1.-smoothstep(.004,.016,px);
  if(kind>.5&&kind<1.5)c=mix(c,pale*vec3(1.22,1.18,1.12),near*(.30+.55*smoothstep(.3,.7,rub)));

  float foot=1.-smoothstep(.03,.30+.22*drNoise(vec2(p.x*24.,1.)),p.y), l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,l*vec3(1.13,1.,.78),.50*foot*outer);
  c*=1.-.40*(1.-smoothstep(.0,.075+.05*rub,p.y));
  c*=1.+.17*(1.-smoothstep(.05,.21,length((p.xy-uDoorHand.xy)*vec2(1.,.75))));
  c*=1.-.16*smoothstep(uDoorSize.y-.16,uDoorSize.y,p.y)*outer;
  float flat_=smoothstep(.6,.9,abs(n.z));
  float onBoard=outer>.5?1.:smoothstep(-.050,-.0465,p.z);
  return c*(1.-.56*flat_*onBoard*drContact(p.xy,step(.5,outer)));
}

`;function o2(e,t,n,o){let r=hl[e.id],[i,a]=a2(e),l=pc[e.id],d=(c,m,y,v)=>({value:new Tt(c,m,y,v)}),u=new gt({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new He(i,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new He(...r.straps)},uDoorPale:{value:new Z(...r.pale)},uDoorDeep:{value:new Z(...r.deep)},uDoorLamp:{value:new Z(l.x,l.y,l.z)},uDoorMoves:o};u.onBeforeCompile=c=>{Object.assign(c.uniforms,h),c.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${n2}.?0.:own<${r2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),c.fragmentShader=ta+Ox+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let f=u.onBeforeCompile,p=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(c,m)=>{f(c,m),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
      {
        bool sill=vDoor.w>69.5&&vDoor.w<70.5;
        float roomSide=(sill?1.-smoothstep(-.040,-.012,vDoorP.z):vDoor.w>79.?0.:1.-smoothstep(-.044,-.012,vDoorP.z))*(1.-smoothstep(.10,.75,uDoorMoves.x));
        vec3 room=diffuseColor.rgb*vec3(.985,.985,.945)*(.86+.26*drN.y+.10*abs(drN.z)-.10*drN.x);
        if(sill)room*=vec3(.60,.52,.44)*mix(1.,.42,smoothstep(-.092,-.046,vDoorP.z));
        float sun=1.-roomSide, day=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
        outgoingLight=mix(outgoingLight,room,roomSide);

        if(drShine>.01){ vec3 ray=reflect(-drE,drN); float strip=smoothstep(.10,.55,ray.y)*(1.-smoothstep(.62,.95,ray.y)), graze=pow(1.-clamp(abs(dot(drN,drE)),0.,1.),3.);
          vec3 spark=mix(vec3(.95,.62,.30),mix(vec3(.50,.62,.74),vec3(1.15,.92,.62),day),sun);
          outgoingLight+=drShine*spark*(.105*strip+.10*graze+.30*pow(max(0.,dot(ray,normalize(vec3(.169,.242,.955)))),18.)*mix(.35,1.,day)); }
        if(uDoorAt.w<0.)outgoingLight+=diffuseColor.rgb*porchLight(vec3(uDoorAt.xy+vDoorP.xy,uDoorAt.z-vDoorP.z),vec3(drN.xy,-drN.z),length(vDoorEye))*(vDoor.w>79.?.6:1.9)*sun*(1.-.8*uDoorMoves.x);
        if(drLit>.5)outgoingLight=diffuseColor.rgb*mix(1.,.86+.16*day,step(vDoor.w,79.));
      }
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>p()+"-doors",u}function c2(e,t,n,o){let r={value:new Z},i=Wx(t),a=Nx(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=o2(t,n,!1,r);let l=new Ae(a.geometry,o2(t,n,!0,r));l.name="IQ_door_"+t.id;for(let[d,u]of[[e,i.lod],[l,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,o.add(l),[e,l]}var{sin:ks,cos:c0,PI:vl,max:l2,sqrt:Ix}=Math,Rs=2*vl;function u2(e){let t=[],n=e()*Rs,o=(i,a,l)=>{let d=Ix(1-a*a);t.push([d*c0(i),a,d*ks(i),l])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let i=0;i<r;i++)o(n+(i+.7*(e()-.5))/r*Rs,-.04+.3*e(),.76+.22*e());for(let i=0;i<4;i++)o(n+.6+(i+.8*(e()-.5))/4*Rs,.46+.26*e(),.78+.13*e());for(let i=0;i<5;i++)o(e()*Rs,.05+.8*e(),.9+.06*e());return t}function qx(e,t,n,o,r=9){let i=0,a=0,l=0;for(let[d,u,h,f]of e){let p=l2(0,(d*t+u*n+h*o)/f);i+=p**r,p>a?(l=a,a=p):p>l&&(l=p)}return[i**(-1/r),l2(0,1-(a-l)/a/.1)]}var f2=-.42;function d2(e,t,n,o,r,i){let a=(u,h,f)=>{let p=c0(h)*c0(u),c=ks(h),m=c0(h)*ks(u),[y,v]=qx(e,p,c,m),E=1+.012*ks(9*p+5*c+e[0][3]*40)*ks(7*m-8*c+e[1][3]*50);r(p*y*E,c*y*E,m*y*E,v,f)};for(let u=0;u<n;u++)for(let h=0;h<t;h++)a((h+u%2*.5)/t*Rs,f2+(vl/2-f2)*u/n,u);a(0,vl/2,n);for(let u=0;u+1<n;u++)for(let h=0;h<t;h++){let f=(h+1)%t,p=o+u*t;u%2?i.push(p+h,p+t+h,p+t+f,p+h,p+t+f,p+f):i.push(p+h,p+t+h,p+f,p+f,p+t+h,p+t+f)}let l=o+(n-1)*t,d=o+n*t;for(let u=0;u<t;u++)i.push(l+u,d,l+(u+1)%t)}var m2=`
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), dab = wsNoise(q * vec3(24., 40., 24.) + 3.), fine = near > 0. ? wsNoise(q * 105.) : .5, grit = close > 0. ? wsNoise(q * 390.) : .5;

  float kind = fract(m.x * 7.31); kind = mix(kind, kind < .74 ? .20 : .90, small);
  vec3 deep = kind < .48 ? vec3(.330, .300, .255) : kind < .78 ? vec3(.345, .345, .325) : vec3(.350, .270, .232), pale = kind < .48 ? vec3(.560, .515, .430) : kind < .78 ? vec3(.560, .550, .505) : vec3(.575, .470, .400);
  vec3 c = mix(deep, pale, smoothstep(.26, .70, cloud * .62 + .38 * dab)) * (.88 + .26 * fract(m.x * 5.3)); c = mix(c, vec3(.640, .590, .495) * (.82 + .30 * cloud) * (.90 + .20 * fract(m.x * 5.3)), .72 * small); c *= 1. + near * .26 * (fine - .5);

  vec3 lie = normalize(vec3(1.5 * sin(id), 1., 1.5 * cos(id * 1.7))); float bed = dot(q, lie) * 30. + .8 * cloud + .3 * dab, line = abs(fract(bed) - .5), which = wsHash(vec3(floor(bed), 3., 9.)), runs = smoothstep(.36, .58, wsNoise(vec3(q.xz * 9., floor(bed) * 7.))), sharp = 1. - smoothstep(.006, .020, px);
  c *= 1. + sharp * .13 * (which - .5); float crack = sharp * step(.70, which) * runs * (1. - smoothstep(.02, .07 + px * 24., line)); c = mix(c, vec3(.115, .108, .120), .60 * crack);

  float vein_ = abs(dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .010 * (dab - .5) + .006 * (fine - .5)); vein_ = abs(mod(vein_, .19) - .095);
  float vein = step(.64, fract(m.x * 11.7)) * (1. - smoothstep(.0016, .0036 + px, vein_)) * smoothstep(.30, .46, cloud); c = mix(c, vec3(.760, .720, .640), .72 * vein);

  c *= 1. + close * (.40 * smoothstep(.66, .82, grit) - .42 * smoothstep(.32, .18, grit));

  float sun = dot(n, vec3(.840, .242, .485)) + .42 * max(n.y, 0.), lit = smoothstep(.16, .42, sun + .17 * (dab - .5) + .08 * (fine - .5)); c *= mix(vec3(1.26, 1.22, 1.17), vec3(1.42, 1.27, 1.02), mix(lit, .35 + .65 * lit, small)); c *= .86 + .24 * max(n.y, 0.);

  c += vec3(.022, .040, .042) * (1. - lit) * (1. - smoothstep(.0, .16, dry)) * smoothstep(.3, .7, dab);

  float worn_ = smoothstep(.40, .92, m.z + .55 * (dab - .5) + .25 * (fine - .5)) * smoothstep(-.25, .30, n.y); c = mix(c, mix(vec3(.520, .520, .540), vec3(.960, .870, .710), lit), .66 * worn_ * (1. - crack));

  float spot = smoothstep(.70, .74 + px * 14., .62 * wsNoise(q * 34. + 40.) + .42 * wsNoise(q * 105. + 11.)) * smoothstep(.05, .10, dry); c = mix(c, mix(vec3(.500, .520, .400), vec3(.620, .440, .160), step(.72, wsNoise(q * 7. + 5.))) * mix(.62, 1.1, lit), .62 * spot);

  float moss = step(.62, fract(m.x * 3.7)) * smoothstep(.56, .66, .50 * dab + .30 * fine + .42 * cloud - 2.2 * foot + .10) * smoothstep(.03, .07, dry); c = mix(c, mix(vec3(.105, .150, .035), vec3(.290, .335, .080), fine) * mix(.7, 1.15, lit), .85 * moss);

  float edge = dry - .022 * (dab - .5) - .012 * (cloud - .5), wet = 1. - smoothstep(.006, .018, edge); c = mix(c, c * vec3(.62, .66, .68) + vec3(.030, .040, .046) * smoothstep(.55, .9, n.y + .3 * (fine - .5)), wet * (1. - .70 * small));
  c = mix(c, vec3(.130, .150, .070), .38 * (1. - .85 * small) * (1. - smoothstep(-.012, .010, edge))); c *= 1. + .16 * smoothstep(.030, .036, edge) * (1. - smoothstep(.036, .052, edge));

  c *= mix(1.75, 1., smoothstep(-.15, .45, dot(n, vec3(.840, .242, .485))));

  return c * mix(.50, 1., smoothstep(-.004, mix(.040, .30 * m.y, small), foot + .012 * (dab - .5) * (1. - small)));
}
`;var{sin:xl,cos:gl,PI:Gx,hypot:_s,abs:yl}=Math,Aa=2*Gx,vo=[10,-1],La={near:620,far:1e3,last:88,big:96},h2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],p2=9;function Vx(e,t){if(h2.some(([r,i,a])=>_s(e-r,t-i)<a))return 0;let n=e-mt.centre[0],o=t-mt.centre[1];return yl(n*mt.axis[0]+o*mt.axis[1])<3.4&&yl(o*mt.axis[0]-n*mt.axis[1])<.95?0:1}function v2(e,t,n=()=>!1,o=!1,r=null){let i=7610,a=()=>{i=i+1831565813|0;let M=Math.imul(i^i>>>15,1|i);return M=M+Math.imul(M^M>>>7,61|M)^M,((M^M>>>14)>>>0)/4294967296},l=[],d=[],u=[],h=[],f=[],p=[],c=(M,T)=>{let z=e(M,T);return z??null},m=0,y=0;function v(M,T,z,R,A=.72,H=!1,D=!1){let k=c(M,T),_=a()*.3,L=.62+.28*a(),B=.56+.34*a(),C=(m*.618034+.21)%1,P=u2(a);if(k===null||k<t-.34||k>t+.3||n(M,T,z)||!D&&!Vx(M,T)||p.some(([oe,ae,ee])=>_s(M-oe,T-ae)<A*(z+ee)))return!1;if(p.push([M,T,z]),H)return m++,!0;let F=z>.115,U=z>.06,X=F?o?20:34:U?o?12:22:o?8:12,re=F?o?8:13:U?o?5:8:o?3:5,J=gl(R),j=xl(R),Q=l.length/3;return d2(P,X,re,Q,(oe,ae,ee,K)=>{let G=z*oe,N=z*L*ee,I=M+J*G-j*N,V=T+j*G+J*N,O=k-(D?.28:.1)*z+z*B*(ae+_*oe*.5);l.push(I,O,V),d.push(z),u.push(C,K),h.push(O-(c(I,V)??k))},f),m++,F&&y++,!0}let E=M=>{let T=gl(M),z=xl(M),R=12,A=12;for(;A<60;){let H=c(vo[0]+T*A,vo[1]+z*A);if(H===null||H<t)break;R=A,A+=.4}if(A>=60)return null;for(let H=0;H<9;H++){let D=(R+A)/2,k=c(vo[0]+T*D,vo[1]+z*D);k!==null&&k>=t?R=D:A=D}return[vo[0]+T*R,vo[1]+z*R]},S=r?[-1,1].map(M=>Math.atan2(r.z+M*3.1-vo[1],r.x+1.4-vo[0])):[],b=M=>S.slice(0,2).some(T=>yl(Math.atan2(xl(M-T),gl(M-T)))<.26);for(let M=0;M<p2;M++){let T=(M+.5+.62*(a()-.5))/p2*Aa;(!r||!b(T))&&S.push(T)}for(let M of S){let T=E(M),z=E(M+.015);if(!T||!z)continue;let R=_s(z[0]-T[0],z[1]-T[1])||1,A=[(z[0]-T[0])/R,(z[1]-T[1])/R],H=[A[1],-A[0]],D=Math.atan2(A[1],A[0]),k=(B,C)=>[T[0]+A[0]*B+H[0]*C,T[1]+A[1]*B+H[1]*C],_=.135+.055*a(),L=a()<.5?-1:1;if(v(...k(0,.1+.22*a()),_,D+.8*(a()-.5))){v(...k(L*_*(1.1+.3*a()),.04+.22*a()),_*(.62+.22*a()),D+1.4*(a()-.5)),v(...k(-L*_*(1.05+.4*a()),.2+.22*a()),_*(.4+.2*a()),a()*Aa),a()<.75&&v(...k(L*_*(1.9+.8*a()),.1+.4*a()),_*(.38+.22*a()),a()*Aa),a()<.6&&v(...k(-L*_*(2.6+1.6*a()),.28+.5*a()),_*(.45+.25*a()),a()*Aa);for(let B=0;B<8;B++){let C=(a()+a()+a()-1.5)*1.5;v(...k(C,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Aa,.9,o&&B%2>0)}}}let g=(M,T)=>p.filter(([z,R])=>_s(M-z,T-R)<4),s=(M,T)=>g(M,T).length<13&&g(M,T).every(([z,R])=>g(z,R).length<14);for(let[M,T]of h2){let z=Math.atan2(T-vo[1],M-vo[0]);for(let R=0;R<6;R++){let A=R%3?1:-1,H=A*(.75+1.7*a()*a()),D=E(z+H/20),k=.026+.03*a(),_=-.16+.46*a(),L=a()*Aa;if(D){let B=_s(D[0]-vo[0],D[1]-vo[1]),C=D[0]+(D[0]-vo[0])/B*_,P=D[1]+(D[1]-vo[1])/B*_;s(C,P)&&v(C,P,k,L,1.1,o&&R%2>0,!0)}}}let x=new Ve;for(let[M,T,z]of[["position",l,3],["girth",d,1],["worn",u,2],["foot",h,1]])x.setAttribute(M,new Ge(T,z));x.setIndex(f),x.computeVertexNormals();let w=new Ae(x,new gt);return w.name="shore_stones",w.userData.stones=m,w.userData.boulders=y,w.userData.lain=p,Ux(w.material,t),w}function Ux(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(La.far/La.last).toFixed(2)}, ${(La.far/La.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${La.near}., ${La.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Uf+m2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function As(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),i=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),l=[],d=(u,h)=>{for(let{bytes:f,size:p}of o)for(let c=0,m=u*p,y=h*p;c<p;c++)if(f[m+c]!==f[y+c])return!1;return!0};for(let u=0;u<n;u++){let h=2166136261;for(let{bytes:p,size:c}of o)for(let m=u*c,y=m+c;m<y;m++)h=Math.imul(h^p[m],16777619);let f=(h^h>>>15)&i;for(;r[f]>=0&&!d(u,l[r[f]]);)f=f+1&i;r[f]<0&&(r[f]=l.length,l.push(u)),a[u]=r[f]}if(l.length>n*.9)return e;for(let[u,h]of t){let f=new h.array.constructor(l.length*h.itemSize);l.forEach((p,c)=>f.set(h.array.subarray(p*h.itemSize,(p+1)*h.itemSize),c*h.itemSize)),e.setAttribute(u,new we(f,h.itemSize,h.normalized))}return e.setIndex(new we(a,1)),e}function wl(e,t){let n=new Ve;for(let[o,r]of Object.entries(e.attributes)){let i=r.itemSize,a=new r.array.constructor(t.length*3*i);t.forEach((l,d)=>a.set(r.array.subarray(l*i,(l+3)*i),d*3*i)),n.setAttribute(o,new we(a,i,r.normalized))}return n}function x2(e,t,n,o){let r=new Ae(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function g2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Z;l(),r&&d(),As(e.geometry);function l(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=u.attributes.position,f=[],p=-1e9,c=1e9;for(let E=0;E<h.count;E+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,E+g).applyMatrix4(i),Sc.old(a.x,a.y,a.z))))continue;let S=0,b=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(i),S+=a.x/3,b+=a.z/3;if(!(S>1.3&&S<3.16&&b>.62&&b<1.56)){f.push(E);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,E+g).applyMatrix4(e.matrixWorld),p=Math.max(p,a.y),c=Math.min(c,a.y)}if(p<=-1e8)return;e.geometry.dispose(),e.geometry=wl(u,f),c-=.23;let m=p-c,y=dm(n.w,m,n.d);y.applyMatrix4(new _e().makeBasis(n.x,new Z(0,1,0),n.z).setPosition(n.at.x,c+m/2,n.at.z)),y.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),mm(v),x2(e,y,v,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=u.attributes.position,f=[],p=[];for(let v=0;v<h.count;v+=3){let E=0,S=0,b=0,g=1e9;for(let x=0;x<3;x++)a.fromBufferAttribute(h,v+x).applyMatrix4(i),E+=a.x/3,S+=a.y/3,b+=a.z/3,g=Math.min(g,a.y);(E>r.x[0]-.08&&E<r.x[1]+.08&&b>r.hinge[1]-.105&&b<r.hinge[1]+.035&&g>r.y[0]-.025&&S>r.y[0]+.01?p:f).push(v)}if(!p.length)return;let c=wl(u,f),m=wl(u,p);for(let v of[c,m])v.computeBoundingSphere(),v.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=c;let y=e.material.clone();y.onBeforeCompile=e.material.onBeforeCompile,y.customProgramCacheKey=e.material.customProgramCacheKey,y.color.multiply(new Oe(...r.tint)),y.name=e.material.name+"_frame",x2(e,m,y,"IQ_rear_door_frame"),As(m)}}function y2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,i=[],a=new Int32Array(o.count);for(let b=0;b<o.count;b++){let g=[o.getX(b),o.getY(b),o.getZ(b)],s=g.map(x=>Math.round(x*1e4)).join();r.has(s)||(r.set(s,i.length),i.push(g)),a[b]=r.get(s)}let l=i.length,d=(b,g)=>b<g?b*l+g:g*l+b,u=new Map;for(let b=0;b<n.count;b+=3)for(let g=0;g<3;g++){let s=a[n.getX(b+g)],x=a[n.getX(b+(g+1)%3)];s!==x&&u.set(d(s,x),(u.get(d(s,x))||0)+1)}let h=[...u].filter(([,b])=>b===1).map(([b])=>[Math.floor(b/l),b%l]),f=[...new Set(h.flat())],p=new Map;for(let[b,g]of h){let s=i[b],x=i[g].map((T,z)=>T-s[z]),w=Math.hypot(...x);if(w<2*.004)continue;let M=[];for(let T of f){let z=[i[T][0]-s[0],i[T][1]-s[1],i[T][2]-s[2]],R=(z[0]*x[0]+z[1]*x[1]+z[2]*x[2])/w/w;R*w<.004||(1-R)*w<.004||Math.hypot(z[0]-R*x[0],z[1]-R*x[1],z[2]-R*x[2])<.001&&M.push(T)}M.length&&p.set(d(b,g),M)}if(!p.size)return 0;let c=[],m=[...a],y=[],v=b=>i[m[b]],E=b=>{for(let g=0;g<3;g++){let s=b[g],x=b[(g+1)%3],w=b[(g+2)%3],M=v(s),T=v(x),z=p.get(d(m[s],m[x]))||p.get(b.cut?.[g]);if(!z)continue;let R=T.map((F,U)=>F-M[U]),A=R[0]**2+R[1]**2+R[2]**2,H=F=>((i[F][0]-M[0])*R[0]+(i[F][1]-M[1])*R[1]+(i[F][2]-M[2])*R[2])/A,D=z.map(F=>[H(F),F]).filter(([F])=>F>1e-4&&F<1-1e-4).sort((F,U)=>F[0]-U[0]);if(!D.length)continue;let[k,_]=D[D.length>>1],L=o.count+c.length,B=b.cut?.[g]??d(m[s],m[x]);c.push([s,x,k]),m.push(_);let C=[s,L,w],P=[L,x,w];C.cut=[B,void 0,b.cut?.[(g+2)%3]],P.cut=[B,b.cut?.[(g+1)%3],void 0],E(C),E(P);return}y.push(b[0],b[1],b[2])};for(let b=0;b<n.count;b+=3)E([n.getX(b),n.getX(b+1),n.getX(b+2)]);let S=o.count+c.length;for(let[b,g]of Object.entries(e.attributes)){let s=g.itemSize,x=new t(new g.array.constructor(S*s),s,g.normalized);for(let w=0;w<o.count;w++)for(let M=0;M<s;M++)x.setComponent(w,M,g.getComponent(w,M));c.forEach(([w,M,T],z)=>{let R=o.count+z;for(let A=0;A<s;A++)x.setComponent(R,A,b==="position"?i[m[R]][A]:x.getComponent(w,A)*(1-T)+x.getComponent(M,A)*T)}),e.setAttribute(b,x)}return e.setIndex(new t(new(S>65535?Uint32Array:Uint16Array)(y),1)),c.length}function w2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,f)=>f),i=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let f=[n.getX(h),n.getY(h),n.getZ(h)].map(p=>Math.round(p*1e3)).join();o.has(f)?r[i(h)]=i(o.get(f)):o.set(f,h)}for(let h=0;h<t.count;h+=3){let f=i(t.getX(h));r[i(t.getX(h+1))]=f,r[i(t.getX(h+2))]=f}let a=new Map;for(let h=0;h<t.count;h+=3){let f=i(t.getX(h)),p=a.get(f)||a.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);p.n++;for(let c=0;c<3;c++){let m=t.getX(h+c);[n.getX(m),n.getY(m),n.getZ(m)].forEach((y,v)=>{p.lo[v]=Math.min(p.lo[v],y),p.hi[v]=Math.max(p.hi[v],y)})}}let l=h=>{let f=a.get(h),[p,c,m]=f.hi.map((y,v)=>y-f.lo[v]);return f.n<=24&&p<.4&&m<.4&&p>.1&&m>.1&&c>4},d=[];for(let h=0;h<t.count;h+=3)l(i(t.getX(h)))||d.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var b2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var bl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var l0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var fe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var f0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,S2=[],M2=e=>{S2.push(e)},Ot=e=>{for(let t of S2)t(e);f0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Zx={opening:!1};function E2(e,t,n){return new Promise(o=>{let r=null,i=!1,a=()=>{clearTimeout(l),removeEventListener("message",d),o(r)},l=setTimeout(()=>{i||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(i=!0,Zx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),Ot({type:"hello",glb:e,build:t,bytes:n})})}function z2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new Z),i=new Uint8Array(32),a=new Z,l=new we(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let y=Math.round(31*o.getX(m));if(y<0||y>31)return null;o.getY(m)<.99&&(r[y].add(a.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),i[y]++)}if(i.some(m=>m!==8))return null;let d=new Z(.006,0,.06),u=new Float32Array(32),h=new Z,f=0,p=0,c=0;for(let m=0;m<r.length;m++){let y=Math.max(0,(m-2)/29),v=4*y*(1-y);r[m].multiplyScalar(1/i[m]).addScaledVector(d,Po.smoothstep(y,.9,1)),m&&(a.subVectors(r[m],r[m-1]),u[m]=u[m-1]+a.length(),a.normalize(),h.addScaledVector(a,y-p),f+=a.y*(v-c)),p=y,c=v}if(Math.abs(f)<.01)return null;for(let m=0;m<o.count;m++){let y=Math.round(31*o.getX(m));l.setXYZ(m,Math.max(0,(y-2)/29),u[y],o.getY(m))}return t.setAttribute("cord",l),{eye:r[2],sag:h.divideScalar(f),tie:d}}var T2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,k2=`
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
`;var{sin:Da,cos:u0,PI:Ls,abs:Do,min:$t,max:wt,hypot:Ds,floor:Ml,sign:Qx}=Math,rt=(e,t,n)=>new Z(e,t,n),R2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Jx=1,eg=2,_2=3,tg=4,A2=5,og=6,L2=7,D2=8,H2=9,B2=10,ng=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],rg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ha=e=>e<=0?0:e>=12?13:e+.5,ag=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],C2=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Bs=(e,t)=>{if(e<0){let o=Bs(0,t),r=Bs(1,t);return o.map((i,a)=>2*i-r[a])}if(e>12){let o=Bs(12,t),r=Bs(11,t);return o.map((i,a)=>2*i-r[a])}if(e===0||e===12){let o=rg[e?1:-1][t];return[o[0],.0175,o[1]]}let n=ng[Do(e-6)][t];return[ag[e],n[0],n[1]]},sg=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Bs(o-1,t))),Vo=(e,t)=>{let n=$t(12.99999,wt(0,t*13)),o=$t(11,wt(0,n<1.5?0:Ml(n-.5))),r=Ha(o),i=Ha(o+1),a=i-r,l=(n-r)/a,d=sg[e],u=(h,f)=>{let p=h?Ha(h)-Ha(h-1):1.5,c=h<12?Ha(h+1)-Ha(h):1.5,m=(d[h+1][f]-d[h][f])/p,y=(d[h+2][f]-d[h+1][f])/c;return(m*c+y*p)/(p+c)};return[0,1,2].map(h=>{let f=d[o+1][h],p=d[o+2][h],c=u(o,h)*a,m=u(o+1,h)*a,y=l*l,v=y*l;return(2*v-3*y+1)*f+(v-2*y+l)*c+(3*y-2*v)*p+(v-y)*m})},ig=(e,t)=>e<0?Vo(0,t).map((n,o)=>2*n-Vo(1,t)[o]):e>6?Vo(6,t).map((n,o)=>2*n-Vo(5,t)[o]):Vo(e,t),Fn=(e,t)=>{let n=$t(5,Ml(t)),o=t-n,r=[-1,0,1,2].map(i=>ig(n+i,e));return[0,1,2].map(i=>C2(r[0][i],r[1][i],r[2][i],r[3][i],o))},Cs=(e,t)=>{let o=Fn(wt(0,e-.004),t),r=Fn($t(1,e+.004),t),i=Fn(e,wt(0,t-.05)),a=Fn(e,$t(6,t+.05)),l=rt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return rt(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},Sl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Vo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Cr=.027,d0=(e,t,n=Cr)=>{let o=Fn(e,t),r=Cs(e,t);return rt(o[0]-r.x*n,o[2]-r.y*n,wt(.004,o[1]-r.z*n))},Hs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Vo(6,r)[0]<e?t=r:n=r}return Vo(6,(t+n)/2)},xo={x:.48,w:.05,y:.058,t:.0175};function P2(e=!1){let{put:t,index:n,mesh:o}=Jr(rt(1,1,1),e,900),[r,i]=R2.c,[a,l]=R2.axis,d=(S,b)=>b?rt(S.x*a-S.z*l,S.y,S.x*l+S.z*a):rt(r+S.x*a-S.z*l,.02+S.y,i+S.x*l+S.z*a),u=(S,b,g,s,x)=>x?n.push(S,g,b,S,s,g):n.push(S,b,g,S,g,s),h=(S,b)=>S*20+b,f=(S,b,g=0)=>{let s=wt(0,$t(1,(Hs(wt(-1.2,$t(1.2,S)))[2]-b)/.2)),x=b<xo.y-.01?.3*wt(0,1-wt(0,Do(Do(S)-xo.x)-xo.w)/.07):0,w=.26*wt(0,$t(1,(Do(S)-.8)/.25));return wt(.25,1-.38*s-x-w*(.4+.6*s))},p=e?26:46,c=.0062;for(let S of[1,-1])for(let b=0;b<6;b++)for(let g of[0,1]){let s=e?[0,.5,1]:[0,.33,.67,1],x=[],w=g?[...s.map(M=>[M,-Cr-c*.8*(1-M),0]),[1,-Cr-c*.8,1]]:[[0,-.001,1],[0,c-.0014,1],...s.map(M=>[M+(M?0:.02),c*(1-M),0])];for(let[M,T,z]of w){let R=[];for(let A=0;A<=p;A++){let H=A/p,D=H,k=$t(6,b+M),_=Fn(D,k),L=Cs(D,k),B=$t(1,$t(D,1-D)*14),C=g?T:T*B,P=rt(_[0]+L.x*C,_[2]+L.y*C,wt(g?.003:0,_[1]+L.z*C)),F=rt(0,1,0).addScaledVector(L,-L.y).normalize(),U=g?z?F.clone():L.clone().multiplyScalar(-1):z?F.clone().multiplyScalar(-1).addScaledVector(L,.35):L.clone();U.normalize(),P.z*=S,U.z*=S;let X=_[0],re=(M-.5)*2,J=Ds(...Vo(b+1,D).map((j,Q)=>j-Vo(b,D)[Q]))/2;R.push(t(d(P),d(U,1),[X,re*J,z?1:0,h(g?eg:Jx,b+(S<0?6:0))],[J,1,1.2,g?f(X,_[2])*(z?.62:1):z?.5:1]))}x.push(R)}for(let M=0;M+1<x.length;M++){if(!g&&M===1)continue;let T=g&&M===x.length-2?S>0:S>0!=!!g;for(let z=0;z<p;z++)u(x[M][z],x[M+1][z],x[M+1][z+1],x[M][z+1],T)}}function m(S,b,g,s,x,{r:w=.004,caps:M=[1,1],shade:T=()=>1,h:z=null}={}){let R=e?1:2,A=4*(R+1),H=[],D=[];for(let P=0;P<=b;P++)D.push(g(P/b));let k=0,_=D.map(([P,F],U)=>{let X=D[wt(0,U-1)][0],re=D[$t(b,U+1)][0],J=re.clone().sub(X).normalize(),j=F.clone().addScaledVector(J,-F.dot(J)).normalize();return[P,J,j,J.clone().cross(j)]}),L=D.reduce((P,F,U)=>P+(U?F[0].distanceTo(D[U-1][0]):0),0),B=(P,F)=>{let[U,X,re,J]=_[P],[j,Q]=z?z(P/b):[s,x],oe=[],ae=$t(w,j*.8,Q*.8),ee=F?ae*.45:0;for(let K=0;K<4;K++)for(let G=0;G<=R;G++){let N=(K+G/R)*Ls/2,I=[1,-1,-1,1][K],V=[1,1,-1,-1][K],O=u0(N),W=Da(N),Y=I*(j-ae-ee)+O*ae,ne=V*(Q-ae-ee)+W*ae,ie=U.clone().addScaledVector(re,Y).addScaledVector(J,ne),ce=re.clone().multiplyScalar(O).addScaledVector(J,W).addScaledVector(X,F*.8).normalize();oe.push(t(d(ie),d(ce,1),[k-L/2,Y,ne,S],[j,Q,L/2,T(ie,ce)]))}return oe},C=$t(.0035,L/b*.3);for(let P=0;P<=b;P++)if(P&&(k+=D[P][0].distanceTo(D[P-1][0])),P===0&&M[0])H.push(B(0,-1)),_[0][0]=_[0][0].clone().addScaledVector(_[0][1],C),H.push(B(0,0));else if(P===b&&M[1]){let F=_[b][0].clone();_[b][0]=F.clone().addScaledVector(_[b][1],-C),H.push(B(b,0)),_[b][0]=F,H.push(B(b,1))}else H.push(B(P,0));for(let P=0;P+1<H.length;P++)for(let F=0;F<A;F++)u(H[P][F],H[P][(F+1)%A],H[P+1][(F+1)%A],H[P+1][F]);for(let P of[0,1])if(M[P]){let F=H[P?H.length-1:0],[U,X]=_[P?b:0],re=X.clone().multiplyScalar(P?1:-1),J=t(d(U),d(re,1),[(P?1:-1)*L/2,0,0,S],[s,x,L/2,T(U,re)]);for(let j=0;j<A;j++)P?n.push(J,F[j],F[(j+1)%A]):n.push(J,F[(j+1)%A],F[j])}}let y=rt(0,0,1),v=rt(0,1,0);{let S=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],b=S.length-1,g=w=>{let M=$t(b-1e-6,w*b),T=Ml(M),z=M-T,R=H=>S[wt(0,$t(b,H))];return[0,1].map(H=>C2(R(T-1)[H],R(T)[H],R(T+1)[H],R(T+2)[H],z))},s=w=>.026+.012*wt(0,$t(1,(Do(w)-.8)/.3)),x=w=>{let M=g(wt(0,w-.01)),T=g($t(1,w+.01)),z=Ds(T[0]-M[0],T[1]-M[1]);return[-(T[1]-M[1])/z,(T[0]-M[0])/z]};m(h(L2,0),e?40:70,w=>{let M=g(w),T=x(w),z=s(M[0]);return[rt(M[0]+T[0]*z,M[1]+T[1]*z,0),y]},.0175,.03,{r:.006,h:w=>[.0175+.002*wt(0,Do(w-.5)*2-.93)/.07,s(g(w)[0])]});for(let w of[1,-1])m(h(L2,w>0?1:2),9,M=>{let T=w>0?1:0,z=M*5.9+.05,R=Fn(T,z);return[rt(R[0]-w*(.04-.006*M),R[2]+.012*(1-M),0),y]},.023,.016,{r:.004,shade:M=>f(M.x,M.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((S,b)=>{let g=Sl(S);m(h(_2,b),e?18:30,s=>{let x=s*2-1,w=Do(x)*5.88,M=d0(g,w,Cr+.0085);if(w<.9){let T=d0(g,.9,Cr+.0085);M.y=wt(M.y,T.y)}return M.z*=Qx(x)||1,Do(x)<.02&&(M.z=0),[M,rt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:s=>f(s.x,s.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([S,b],g)=>{let s=x=>-.0585+.078*x*x+.002*Da(g*2.1);m(h(tg,g),e?6:12,x=>{let w=(x*2-1)*b;return[rt(w+.008*Da(g*3),s(w),S*(1-.1*(w/b)**2)),y]},.048,.0065,{r:.0035,shade:(x,w)=>f(x.x,x.y+.03)*(w.y<-.3?.5:1)*(1-.22*wt(0,(Do(x.z)-.2)/.06))})});for(let S of[1,-1])m(h(_2,S>0?10:11),e?10:18,b=>{let g=(b*2-1)*.74,s=Sl(g),x=3,w=6;for(let T=0;T<18;T++){let z=(x+w)/2;Fn(s,z)[2]<.029?x=z:w=z}let M=d0(s,x,Cr+.021);return M.y=.029,M.z*=S,[M,v]},.0125,.0065,{r:.003,shade:b=>f(b.x,b.y)});for(let S of[1,-1]){let b=Sl(S*xo.x),g=4,s=6;for(let w=0;w<18;w++){let M=(g+s)/2;Fn(b,M)[2]<xo.y?g=M:s=M}let x=d0(b,g,Cr+.004).z;m(h(D2,S>0?1:0),12,w=>[rt(S*xo.x,xo.y+.003*u0((w-.5)*Ls),(w*2-1)*x),rt(1,0,0)],xo.w,xo.t,{r:.006,shade:(w,M)=>(M.y<-.3?.42:1)*(1-.34*wt(0,(Do(w.z)-.28)/.13))});for(let w of[1,-1]){let M=Hs(S*xo.x);m(h(D2,2+(S>0?2:0)+(w>0?1:0)),6,T=>{let z=T*Ls/2,R=M[2]-xo.y-.012;return[rt(S*xo.x,xo.y+xo.t+.004+R*(1-u0(z))*.92,w*(x-.004-.07*(1-Da(z))+.01*T)),rt(1,0,0)]},.0095,.009,{r:.003,h:T=>[.0095,.007+.009*Da(T*Ls)],shade:()=>.86})}}for(let S of[1,-1]){let b=(g,s,x)=>{let w=g,M=Vo(6,w),T=Cs(w,5.9),z=Ds(T.x,T.z)||1,R=rt(T.x/z,0,T.z/z);return rt(M[0]+R.x*s,M[2]+x,wt(.012,M[1]+R.z*s)*S)};m(h(A2,S>0?0:1),e?30:54,g=>{let s=Cs(g,5.9),x=Ds(s.x,s.z)||1;return[b(g,-.0145,.0275),rt(s.x/x,.12,S*s.z/x)]},.0295,.0265,{r:.007,shade:(g,s)=>{let x=s.z*S<-.3;return s.y<-.4?.5:x?.74:1}}),m(h(og,S>0?0:1),e?30:54,g=>{let s=Cs(g,5.8),x=Ds(s.x,s.z)||1;return[b(g,.0065,-.0165),rt(0,1,0).addScaledVector(rt(s.x/x,0,S*s.z/x),-.12)]},.0125,.0085,{r:.006,shade:(g,s)=>s.y<-.4?.72:1})}for(let[S,b,g]of[[1,.945,1.225],[-1,.93,1.262]]){let s=e?5:9,x=e?4:8,w=z=>wt(.003,Hs(S*z)[1]-.03),M=(z,R)=>Hs(S*z)[2]+.03+.008*(1-R*R),T=[];for(let z=0;z<=s;z++){let R=b+(g-b)*z/s,A=[];for(let H=0;H<=x;H++){let D=H/x*2-1,k=z===0?.035*(1-D*D):.035*(1-D*D)*(1-z/s)**2;A.push(t(d(rt(S*(R+k),M(R,D),D*w(R))),d(rt(0,1,.06*D).normalize(),1),[S*(R+k),D*w(R),0,h(H2,S>0?0:1)],[w(R),1,1.3,1-.3*wt(0,Do(D)-.72)/.28]))}T.push(A)}for(let z=0;z<s;z++)for(let R=0;R<x;R++)u(T[z][R],T[z][R+1],T[z+1][R+1],T[z+1][R],S<0);m(h(H2,S>0?2:3),e?6:12,z=>{let R=z*2-1;return[rt(S*(b+.035*(1-R*R)),M(b,R)-.01,R*(w(b)+.006)),v]},.0125,.007,{r:.004,shade:(z,R)=>R.y<-.3?.5:.95})}for(let S of[1,-1]){let g=Hs(.15),s=g[2]+.054,x=S*(g[1]-.016);m(h(A2,S>0?2:3),4,M=>[rt(.15+(M-.5)*.17,s+.0045,x),y],.023,.0085,{r:.005});let w=M=>{let T=(M-.5)*1.36*Ls;return rt(.15+.024*Da(T)*(1+.1*Do(M-.5)*2),s+.052-.03*u0(T),x)};m(h(B2,0),e?9:16,M=>[w(M),y],.0052,.0046,{r:.0044}),m(h(B2,1),2,M=>[rt(.15,s+.008+.016*M,x),y],.0064,.0064,{r:.006})}return o()}var F2=`
vec3 boatPaint(vec4 o,vec4 h,vec4 hull){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=length(fwidth(o.xyz)),near=1.-smoothstep(.0010,.0050,px),shade=mix(.24,1.,smoothstep(.2,1.,h.w));
  float s=o.y+o.z*1.31+code*.413,coarse=bnNoise(vec2(o.x*3.1+code*5.,s*82.)),fibre=bnNoise(vec2(o.x*10.,s*470.)),broad=bnNoise(vec2(o.x*1.5+code*2.,s*15.)),speck=bnNoise(vec2(o.x*55.+code,s*190.));
  float grain=(.76+.30*coarse+.20*broad)*(1.+near*.40*(fibre-.5));
  if(kind==10.){ float r=smoothstep(.45,.70,bnNoise(o.xy*160.+code)); float rubbed=smoothstep(.2,.9,o.y/max(h.x,.001))*near; return mix(mix(vec3(.112,.098,.080),vec3(.128,.066,.034),.55*r),vec3(.300,.278,.236),.60*rubbed)*(.82+.30*fibre)*shade; }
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
        float cut=abs(abs(o.x+.04)-.41+o.y*1.6); c*=1.-.40*(.45+.55*coarse)*(1.-smoothstep(.0006,.0016+px*.7,cut/1.89));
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
`;var at={c:{value:new Z(0,.02,0)},axis:{value:new He(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function W2(e,t={value:.02}){at.level=t,e.then(n=>{at.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let i of n.polygon)for(let a of n.polygon){let l=a[0]-i[0],d=a[1]-i[1],u=l*l+d*d;u>o&&(o=u,r=[l,d])}at.axis.value.set(r[0],r[1]).normalize(),at.ready=!0}).catch(()=>{})}var Ba=e=>2*Math.PI/e;function N2(e,t=at.level.value){at.heave.value=t-.02+.02*Math.sin(e*Ba(4.3))+.008*Math.sin(e*Ba(3.1)+1.3),at.roll.value=.021*Math.sin(e*Ba(4.7)+.7)+.009*Math.sin(e*Ba(3.3)),at.pitch.value=.012*Math.sin(e*Ba(3.9)+2)+.005*Math.sin(e*Ba(5)+.4)}function O2(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&z2(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:at.c,uBoatAxis:at.axis,uBoatHeave:at.heave,uBoatRoll:at.roll,uBoatPitch:at.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=at.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?T2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(n?"":ea+F2)+a.fragmentShader.replace("#include <opaque_fragment>",(o?k2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:Wn,cos:m0,PI:cg,abs:Ps,min:I2,max:q2}=Math,dn=(e,t,n)=>new Z(e,t,n),El=cg*2,On={s:[-2.735,2.7],t:.446,top:.342,thick:.058},mn={t:.335,w:.083,y:[.118,.283]},Nn={t:.372,w:.078,y:[.34,.418]},ur={r:.086,top:.876,foot:-1.25},Pr={r:.097,top:.868,tie:.735},zl={s:.092,t:.052,foot:-1.15},Eo={s:.128,w:.04,y:[.04,.116],t:.7},G2=200,Tl=150,kl=100,lg=()=>{let e=[],[t,n]=On.s,o=29,r=t,i=Array.from({length:o},(d,u)=>.15+.062*er(u+3)),a=Array.from({length:o-1},(d,u)=>.007+.01*er(u+71)),l=(n-t-a.reduce((d,u)=>d+u,0))/i.reduce((d,u)=>d+u,0);return i.forEach((d,u)=>{e.push({s:r+d*l/2,w:d*l/2,k:u}),r+=d*l+(a[u]||0)}),e};function V2(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:i}=Jr(dn(1,1,1),e,G2),[a,l]=mt.centre,[d,u]=mt.axis,h=dn(d,0,u),f=dn(-u,0,d),p=dn(0,1,0),c=(b,g,s)=>dn(a+d*b-u*g,s,l+u*b+d*g),m=1;for(let b of[-1,1])t(m++,c(On.s[0]+.035,b*mn.t,(mn.y[0]+mn.y[1])/2),c(On.s[1]-.04,b*mn.t,(mn.y[0]+mn.y[1])/2),p,(mn.y[1]-mn.y[0])/2,mn.w,{rows:14,r:.012,dark:(g,s)=>g>.02?.62:s*b>0?.8:.92});m=10;for(let{s:b,w:g,k:s}of lg()){let x=T=>er(s*7+T)-.5,w=On.top-On.thick/2+.004*x(1),M=On.t;t(m++,c(b+.006*x(2),-M+.02*x(3),w+.003*x(4)),c(b-.006*x(2),M+.02*x(5),w-.003*x(4)),h,g,On.thick/2,{rows:9,r:.009,dark:(T,z,R,A)=>Ps(R)>M-.014?.5:(Ps(A)>.5?.5:1)*(z>0?.55:1)*(1-.3*q2(0,I2(1,(Ps(R)-.25)/.05)))})}m=50;for(let b of[-1,1]){let g=b<0?.42:-.36,s=(Nn.y[0]+Nn.y[1])/2;for(let[x,w]of[[On.s[0]-.012,g-.004],[g+.004,On.s[1]+.012]]){let M=er(m*3)-.5;t(m++,c(x,b*Nn.t+.006*M,s),c(w,b*Nn.t-.006*M,s+.003*M),f,Nn.w,(Nn.y[1]-Nn.y[0])/2,{rows:16,r:.013,dark:(z,R)=>R>.01?.66:1});let T=Math.round((w-x)/.85);for(let z=0;z<T;z++)n(c(x+(w-x)*(z+.5)/T+.05*(er(m*5+z)-.5),b*Nn.t,Nn.y[1]-6e-4),p,m*9+z-450)}}m=60;for(let b of[-1,1])for(let g of[-1,1])t(m++,c(b*mt.end[0],g*mt.end[1],zl.foot),c(b*mt.end[0],g*mt.end[1],mn.y[0]+.004),h,zl.s,zl.t,{rows:6,r:.012,dark:(s,x,w)=>w>.52?.62:1});for(let b of[-1,1])t(m++,c(b*Eo.s,-Eo.t-.012*b,(Eo.y[0]+Eo.y[1])/2),c(b*Eo.s,Eo.t-.01*b,(Eo.y[0]+Eo.y[1])/2),h,Eo.w,(Eo.y[1]-Eo.y[0])/2,{rows:9,r:.01,dark:(g,s,x)=>Ps(x)<.44?.52:1});let y=60;for(let b of[-1,1])for(let g of[-1,1])n(c(b*(Eo.s+Eo.w-4e-4),g*mt.middle,.078),h.clone().multiplyScalar(b),y++);m=kl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((b,g)=>t(m++,c(0,b*mt.middle,ur.foot),c(v[g][0],b*mt.middle+v[g][1],ur.top-.02*g),h,ur.r,ur.r,{round:!0,taper:.045,rows:14,r:.014,dark:(s,x,w)=>{let M=(ur.foot+ur.top)/2+w;return M<.42&&M>.1&&x*b<0?.74:1}}));let[E,S]=mt.mooring;t(m++,c(E,S,ur.foot),c(E-.004,S+.006,Pr.top),h,Pr.r,Pr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(b,g,s)=>{let x=(ur.foot+Pr.top)/2+s;return Ps(x-Pr.tie+.03)<.075?.66:1}});{let g=e?40:76,s=e?5:8,x=Pr.r*.985+.0135*.82,w=2.62,M=Math.atan2(.48-S,2.645-E),T=[],z=0,R=null,A=null;for(let k=0;k<=g;k++){let _=k/g,L=M-_*w*El,B=dn(E+m0(L)*(x+.004*Wn(_*40)),S+Wn(L)*(x+.004*Wn(_*40)),Pr.tie-.003-_*w*.0135*1.92+.004*Wn(L*2+1));T.push(B)}{let k=T[g],_=M-w*El,L=dn(m0(_),Wn(_),0),B=dn(Wn(_),-m0(_),0);for(let C=1;C<=10;C++){let P=C/10;T.push(k.clone().addScaledVector(L,.016*Wn(P*2.4)).addScaledVector(B,.04*Wn(P*1.6)).add(dn(0,0,-.19*P*(.45+.55*P))))}}let H=[];T.forEach((k,_)=>{let L=c(k.x,k.y,k.z),B=T[I2(_+1,T.length-1)],C=T[q2(_-1,0)],P=c(B.x,B.y,B.z).sub(c(C.x,C.y,C.z)).normalize(),F=dn(0,0,0);A=(A||p.clone()).addScaledVector(P,-(A||p).dot(P)).normalize(),F.crossVectors(P,A),R&&(z+=L.distanceTo(R)),R=L;let U=_===T.length-1,X=_>T.length-3?1.22:1;for(let re=0;re<s;re++){let J=re/s*El,j=A.clone().multiplyScalar(m0(J)).addScaledVector(F,Wn(J));H.push(o(L.clone().addScaledVector(j,.0135*(U?.55:X)),j,[z,J,0,Tl],[.0135,.0135,1,_<g?.86:1]))}});for(let k=0;k+1<T.length;k++)for(let _=0;_<s;_++){let L=H[k*s+_],B=H[k*s+(_+1)%s],C=H[(k+1)*s+_],P=H[(k+1)*s+(_+1)%s];r.push(L,B,C,B,P,C)}let D=(T.length-1)*s;for(let k=1;k+1<s;k++)r.push(H[D],H[D+k+1],H[D+k])}return i()}var fg=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${G2-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Tl-.5}&&id<${Tl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${kl-.5}&&id<${kl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));
  vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.016*vec2(bnNoise(vec2(o.x*1.7+id,1.))-.5,bnNoise(vec2(o.x*1.4,id+4.))-.5);
  float r=length(q),space=.0105+.0050*own.y,turn=r/space+1.2*bnNoise(vec2(r*50.,id*3.))+.6*bnNoise(vec2(o.x*2.1,r*28.+id));

  float s=round_?(abs(turnA)+.42*sin(turnA))*h.x+id*.7:o.y+o.z*1.37+id*.37, late=round_?1.-smoothstep(.27,.43,.75*bnNoise(vec2(o.x*2.1+id,s*30.))+.25*bnNoise(vec2(o.x*4.3,s*71.+id))):.5+.5*sin(6.2832*turn);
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

  float soak=at.y-sea+.030*(coarse-.5),wet=1.-smoothstep(round_?.075:.021,round_?.150:.119,soak+(round_?.045*(fibre-.5):0.));
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.62,.68,.50),.55*wet); c*=1.-vec3(.40,.32,.18)*wet*(round_?1.45:1.); if(round_)c=mix(c,silver*1.30,.50*near*(1.-smoothstep(.004,.016,abs(soak-.172-.022*fibre)))*smoothstep(.30,.60,coarse));
  c+=vec3(.018,.026,.022)*near*(1.-smoothstep(.0005,.008,abs(soak-.013)));
  return c*shade;
}
`;function U2(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+kf+ea+fg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function $2(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,l=.31,d=a+l,u=0;for(let h=0;h<o.count;h++){let f=o.getY(h)*i[5]+i[13];if(f>d||f<a-.002)continue;let p=o.getX(h)*i[0]+o.getZ(h)*i[8]+i[12],c=o.getX(h)*i[2]+o.getZ(h)*i[10]+i[14],m=a-t(p,c)+.045;if(!(m<=0||m>.61)){if(o.setY(h,o.getY(h)-m*(d-f)/(l*i[5])),r){let y=r.getX(h),v=r.getY(h)/(1+m/l),E=r.getZ(h),S=1/Math.max(1e-4,Math.sqrt(y*y+v*v+E*E));r.setXYZ(h,y*S,v*S,E*S)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function j2(e,t,n,o,r,i){let a=e.position,l=e._root3q,d=o.elements,u=a.array,h=l.array;if(!(u instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let f=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,p=a.offset||0,c=n.x/32767,m=n.y/32767,y=n.z/32767,v=d[0]/32767,E=d[5]/32767,S=d[10]/32767,b=r<=2.04?[2.04]:[1,4,8];function g(s,x,w,M,T,z,R){for(let A=s;A<x;A++){let H=t[A],D=t[A+1];if(H===D)continue;let k=h[H*4+3]*(8/32767);if(!k)continue;let _=d[12]+h[H*4]*v,L=d[13]+h[H*4+1]*E,B=d[14]+h[H*4+2]*S,C=(h[4*H]+32768>>11)*32+(h[4*H+2]+32768>>11),P=w[C];if(!P){P=new Float64Array(2+b.length*4);for(let oe=0;oe<P.length;oe+=2)P[oe]=1/0,P[oe+1]=-1/0;w[C]=P,P.number=M.push(P)-1}R[A-s]=P.number,T[0]=Math.min(T[0],_),T[2]=Math.min(T[2],B),z[0]=Math.max(z[0],_),z[2]=Math.max(z[2],B);let F=0,U=0,X=0,re=0,J=0,j=0;for(let oe=H*f+p,ae=D*f+p;oe<ae;oe+=f){let ee=u[oe],K=u[oe+2];F=Math.min(F,ee),U=Math.max(U,ee),X=Math.min(X,K),re=Math.max(re,K);let G=u[oe+1];J=Math.min(J,G),j=Math.max(j,G)}let Q=m*Math.min(1,k);P[0]=Math.min(P[0],L+J*Q),P[1]=Math.max(P[1],L+j*Q);for(let oe=0;oe<b.length;oe++){let ae=Math.min(k,b[oe]),ee=2+oe*4;P[ee]=Math.min(P[ee],_+F*c*ae),P[ee+1]=Math.max(P[ee+1],_+U*c*ae),P[ee+2]=Math.min(P[ee+2],B+X*y*ae),P[ee+3]=Math.max(P[ee+3],B+re*y*ae)}}}return(s,x)=>{let w=[],M=b.map(()=>[]),T=[1/0,0,1/0],z=[-1/0,0,-1/0],R=new Uint16Array(x-s);g(s,x,[],w,T,z,R);for(let A of w)for(let H=0;H<b.length;H++){let D=new et,k=2+H*4;D.min.set(A[k]-.39,A[0]-.19,A[k+2]-.39),D.max.set(A[k+1]+.39,A[1]+.02,A[k+3]+.39),M[H].push(D)}return{min:T,max:z,groups:M,knobs:i,tileOf:R}}}var K2={path_shale:.08,path_grass:.07,rod_fittings:.08},Fs=[],Rl=new ao;function X2(e){return Fs.length=0,e.traverse(t=>{t.isMesh&&K2[t.name]&&Fs.push(t)}),Fs}function ug(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Rl.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),Rl.center.distanceTo(t)-Rl.radius>K2[e.name]*n}function Y2(e,t,n,o=()=>null,r=()=>[],i=null,a=()=>null,l=()=>null){let d=new _e,u=new Xt,h=[],f=new _e,p=new Xt,c=new Z,m=new He,y=0,v=[];function E(M,T,z,R){let A=v[y-1]||={at:new _e().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return T&&A.look&&A.at.equals(M)&&A.block===z&&A.bank===R&&(!z||z.solid)||(A.n++,A.at.copy(M),A.look=T,A.block=z,A.bank=R),A.n}let S=Ei(new _e);function b(){for(;h.length;)h.pop().isolaOccluded=!1}function g(M,T=!1){if(i)for(let z of i.bodies)z.mesh.isolaRanges=!T&&M>0&&z.shown?.[M-1]||null;for(let z of t)z.mesh.isolaRanges=M>0&&z.runs?.[M-1]?.live?z.runs[M-1]:null}let s=e.onBeforeRender,x=e.onAfterShadows,w=e.onAfterRender;return e.onBeforeRender=function(M,T,z){s.apply(this,arguments),y++;let R=n.bladeView!==!1&&!n.lodRangeOff&&z.isPerspectiveCamera&&!z.isArrayCamera;R&&u.setFromProjectionMatrix(d.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let A=R&&n.houseHides!==!1?o(z):null,H=R&&n.bankHides!==!1?l(z):null,D=H?A?{hides:B=>H.hides(B)||A.hides(B)}:H:A,k=R&&i?a(z):null,_=E(d,R,A,H);for(let B of t){let{mesh:C,c:P,width:F}=B;if(!P.cells)continue;let U=(B.runs||=[])[y-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(U.live=!n.lodRangeOff,!U.live||!C.visible||C.isolaOccluded)continue;let X=P.cells.groups[F];(U.sight!==_||U.boxes!==X||U.culled!==C.frustumCulled||!ru(U.pass,B.pass))&&(au(B,X,R&&C.frustumCulled?u:null,C.frustumCulled?D:null,U),U.sight=_,U.boxes=X,U.culled=C.frustumCulled,U.pass=B.pass),!U.count&&R&&C.frustumCulled&&(C.isolaOccluded=!0,h.push(C))}let L=null;if(i)for(let B of i.bodies){let{mesh:C}=B,P=B.shown||=[];R&&B.frame&&B.frame!==L&&(L=B.frame,p.setFromProjectionMatrix(f.copy(B.frame).invert().premultiply(d)),M?.getDrawingBufferSize&&n.roomLevels!==!1?(c.setFromMatrixPosition(z.matrixWorld).applyMatrix4(B.frame),c.grain=iu.px/(.5*z.projectionMatrix.elements[5]*M.getDrawingBufferSize(m).y)):c.grain=0),R&&C.userData.early&&C.visible&&C.onBeforeRender(M,T,z);let F=R&&n.bodyRuns!==!1&&C.visible&&!C.isolaOccluded?i.pass(B,y-1,B.frame?p:u,B.indoors?k:B.house&&A?.solid?n.houseSelf===!1?null:A.self||null:A,B.frame?c:null,k||A&&!A.solid?0:_):null;P[y-1]=F,F&&!F.count&&(C.isolaOccluded=!0,h.push(C))}if(R&&Fs.length&&M?.getDrawingBufferSize&&n.faint!==!1){c.setFromMatrixPosition(z.matrixWorld);let B=.5*Math.abs(z.projectionMatrix.elements[5])*(M.getRenderTarget()?.height||M.getDrawingBufferSize(m).y);for(let C of Fs)C.visible&&!C.isolaOccluded&&ug(C,c,B)&&(C.isolaOccluded=!0,h.push(C))}if(A?.solid)for(let{mesh:B,drift:C}of r())B.visible&&!B.isolaOccluded&&B.geometry.boundingBox&&A.hides(S.local(B,C))&&(B.isolaOccluded=!0,h.push(B));g(y,!0)},e.onAfterShadows=function(){b(),g(y),x&&x.apply(this,arguments)},e.onAfterRender=function(){w&&w.apply(this,arguments),y=Math.max(0,y-1),g(y)},()=>{b(),y=0,g(0)}}var dg=e=>e!==0&&(e&1)===0,Z2=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Q2=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function J2(e,t,n,o,r,i){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/i.y);return a}function ep(e,t,n,o,r){let i=1/0,a=-1/0;for(let d=t;d<t+n;d++){let u=e.getY(d);u<i&&(i=u),u>a&&(a=u)}let l=o+i*r;return l>.03&&l<1&&(a-i)*r>.02?l+.02:0}function tp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let i=1/0,a=-1/0;for(let l=t;l<t+n;l++){let d=e.getY(l);d<i&&(i=d),d>a&&(a=d)}if(o+i*r>.06||(a-i)*r<.02)return 0;for(let l=t;l<t+n;l++)e.setY(l,e.getY(l)+o/r);return o}function op(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+n[r]-2),a=i+3,l=i-6,d=i-3,u=0,h=0;for(let p=0;p<3;p++){let c=e[i+p]+e[a+p]-e[l+p]-e[d+p],m=e[a+p]-e[i+p];u+=c*c/4,h+=m*m}let f=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let p=0;p<3;p++){let c=(e[i+p]+e[a+p])/2,m=c+f*(c-(e[l+p]+e[d+p])/2),y=.03*(e[a+p]-e[i+p]);e[i+p]=o(m-y),e[a+p]=o(m+y)}}}var mg=.27,pg=.23,_l=.22;function np(e,t,n,o){let r=0,i=[0,0,0,0];for(let a=n;a<o;){if(!dg(t[a*4+3])){a++;continue}let l=a*3;a+=8;let d=0,u=0,h=!1,f=0,p=0,c=0,m=0,y=0,v=0;for(let s=0;s<4;s++){let x=l+s*6,w=e[x+3]-e[x],M=e[x+4]-e[x+1],T=e[x+5]-e[x+2],z=(e[x]+e[x+3])/2,R=(e[x+1]+e[x+4])/2,A=(e[x+2]+e[x+5])/2;i[s]=Math.sqrt(w*w+M*M+T*T),i[s]>u&&(u=i[s]),s&&(d+=Math.sqrt((z-m)**2+(R-y)**2+(A-v)**2),w*f+M*p+T*c<0&&(h=!0)),f=w,p=M,c=T,m=z,y=R,v=A}if(!d||!h&&u<=mg*d&&i[3]<=_l*1.6*u)continue;r++;let E=Math.min(1,pg*d/u),S=0,b=0,g=0;for(let s=0;s<4;s++){let x=l+s*6,w=(e[x+3]-e[x])*S+(e[x+4]-e[x+1])*b+(e[x+5]-e[x+2])*g<0?-1:1,M=w*.5*E*(s===3&&i[3]>_l*u?_l*u/i[3]:1);for(let T=0;T<3;T++){let z=(e[x+T]+e[x+T+3])/2,R=M*(e[x+T+3]-e[x+T]);e[x+T]=Math.round(z-R),e[x+T+3]=Math.round(z+R)}S=e[x+3]-e[x],b=e[x+4]-e[x+1],g=e[x+5]-e[x+2]}}return r}async function rp(e,t,n,o){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let d=e.getX(l);r[l+1]=r[l]+d,i[l]=Math.round(t.getX(l)*65535),(!n||i[l]<32768||i[l]===65535)&&(a+=d)}return{fileStart:r,bph:i,capacity:a}}async function ap(e,t,n,o,r=!1){let i=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!l?.normalized||i.itemSize!==3||a.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||l.isInterleavedBufferAttribute||i.count!==a.count||i.count!==l.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=i.array,u=a.array,h=l.array,f=t.length-1,p=t[f],c=r||p===i.count,m=c?d:new Int16Array(3*p),y=c?u:new Uint8Array(4*p);function v(E,S){let b=3*t[E],g=4*t[E];for(let s=E;s<S;s++){let x=4*t[s+1];for(let w=4*n[s];g<x;w+=4)m[b++]=d[w],m[b++]=d[w+1],m[b++]=d[w+2],y[g++]=u[w],y[g++]=u[w+1],y[g++]=u[w+2],y[g++]=h[w]}}for(let E=0;E<f;E+=8192)E&&await o(),v(E,Math.min(E+8192,f));return{position:new we(m.subarray(0,3*p),3,!0),paint(E,S,b){let g=new of(y.subarray(4*S,4*b),4);E.setAttribute("color",new Ya(g,3,0,!0)),E.setAttribute("_height4",new Ya(g,1,3,!0))}}}var hg=2.823529411764706,vg=2,xg=130,Al=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function sp(e,t,n=0,o=65536){let{nb:r,cnt:i,pat:a,root:l,phase:d,pos:u,hf:h,col:f}=e,p=new Uint32Array(r+1),c=new Map,m=new Map;for(let s=0;s<r;s++)p[s+1]=p[s]+i[s];let y=s=>a[s]*16+i[s],v=(s,x)=>(s+512)*1024+x+512,E=s=>[l[s*3]*1,l[s*3+2]*.68];for(let s=0;s<r;s++)if(d[s]<t){let[x,w]=E(s),M=v(Math.floor(x/256),Math.floor(w/256)),T=c.get(M);T||c.set(M,T=[]),T.push(s),T=m.get(y(s)),T||m.set(y(s),T=[]),T.push(s)}let S=new Float32Array(r);for(let s=0;s<r;s++)if(d[s]<t){let x=255;for(let w=p[s];w<p[s+1];w++)x=Math.min(x,h[w*4]);S[s]=x*hg}let b=(s,x,w)=>{let M=l[s*3+1]*.033,T=Math.floor(x/256),z=Math.floor(w/256),R=0,A=0;for(let H=T-1;H<=T+1;H++)for(let D=z-1;D<=z+1;D++)for(let k of c.get(v(H,D))||[]){if(S[k]>600)continue;let _=l[k*3]*1-x,L=l[k*3+2]*.68-w,B=1/(_*_+L*L+900);R+=B*(l[k*3+1]*.033-S[k]),A+=B}return A?M-R/A:0},g=0;for(let s=0;s<r;s++){if(d[s]<t||d[s]>=o)continue;let[x,w]=E(s),M=Al(n+s),T=Al(n+s+1540483477),z=M*6.283185307179586,R=380+380*T,A=x+R*Math.cos(z),H=w+R*Math.sin(z),D=y(s),k=-1,_=1/0,L=Math.floor(A/256),B=Math.floor(H/256),C=b(s,x,w);if(C>xg)continue;for(let j=0;j<=3&&(j-1)*256<_;j++)for(let Q=L-j;Q<=L+j;Q++)for(let oe=B-j;oe<=B+j;oe++)if(Math.max(Math.abs(Q-L),Math.abs(oe-B))===j)for(let ae of c.get(v(Q,oe))||[]){if(y(ae)!==D)continue;let ee=Math.hypot(l[ae*3]*1-A,l[ae*3+2]*.68-H)+vg*Math.abs(S[ae]-C);ee<_&&(_=ee,k=ae)}if(k<0){let j=m.get(D);if(!j)continue;k=j[Math.floor(T*j.length)]}let P=(Al(n+s+461845907)-.5)*.9,F=Math.cos(P),U=Math.sin(P),X=p[s]*4,re=p[k]*4,J=i[s]*4;for(let j=0;j<J;j+=4){let Q=u[re+j],oe=u[re+j+2];u[X+j]=Math.round(F*Q+U*oe),u[X+j+1]=u[re+j+1],u[X+j+2]=Math.round(F*oe-U*Q),h[X+j]=h[re+j],f[X+j]=f[re+j],f[X+j+1]=f[re+j+1],f[X+j+2]=f[re+j+2]}g++}return g}var Bl="ISOLA_meadow_codec",gg=843271497,Dl=11,p0=1<<Dl,ip=1<<23,h0=64,Hl=h0+88,yg=0,wg=1,bg=11,Sg=12,Mg=13,Eg=14,zg=24,up=32,dp=up+128,mp=dp+64,pp=mp+48,cp=pp+8;var lp=e=>e>>>1^-(e&1),Tg=255/720,hp=8192,w0=32768,kg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function v0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function g0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function x0(e,t,n,o,r){let i=g0(e,t,n,r),a=n-.5-i*o,l=n+.5-i*o,d=a>e[t]?a:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=l,!1)}var Rg=(e,t)=>e>>t&1&&e>>t+1===0;function Ll(e,t,n,o,r,i,a){let l=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(Rg(a,u))continue;if(!d){v0(l,0,e[(t+u)*4+o]),d=!0;continue}let h=e[(t+u)*4+o],f=g0(l,0,h,i),p=Math.round(f*r+l[0]),c=Math.round(f*r+l[1]);if(h!==p&&(h!==c||c===p)||!x0(l,0,h,r,i))return 0}return 1}function _g(e,t,n){let o=255;for(let i=0;i<n;i++)e[(t+i)*4]<o&&(o=e[(t+i)*4]);let r=0;for(let i=0;i<n;i++)e[(t+i)*4]===o&&(r|=1<<i);return r}function Ag(e,t,n,o){let{nb:r,cnt:i,pat:a,root:l}=n,d=0,u=0,h=0;for(let p=0;p<r;p++){if(o.upTo&&n.phase[p]>=o.upTo)continue;let c=i[p]=e.res(yg,8,i[p]);a[p]=e.res(wg+(c<9?c:9),0,a[p]),d=l[p*3]=e.res(bg,d,l[p*3]),u=l[p*3+1]=e.res(Sg,u,l[p*3+1]),h=l[p*3+2]=e.res(Mg,h,l[p*3+2])}let f=new Uint32Array(r+1);for(let p=0;p<r;p++)f[p+1]=f[p]+i[p];fp(e,n,o,f,!0),t&&fp(t,n,o,f,!1)}function fp(e,t,n,o,r){let{nb:i,cnt:a,pat:l,phase:d,pos:u,hf:h,col:f}=t,p=e.enc,c=n.w,m=n.cw,y=n.cs,v=[n.step[0],n.step[2],n.step[1]],E=v.map(z=>1/z),S=new Float64Array(24),b=new Float64Array(32),g=new Float64Array(6),s=new Float64Array(3),x=[];for(let z of Object.keys(c)){let R=new Float64Array(256);c[z].forEach((A,H)=>{A&&A.forEach((D,k)=>D.forEach((_,L)=>{R[(H*4+k)*8+L]=_}))}),x[z]=R}let w=128,M=128,T=128;for(let z=0;z<i;z++){if(d[z]<hp!==r)continue;let R=o[z],A=a[z],H=l[z],D=H===0&&A===8?0:1,k=x[H],_=m[H],L=e.res(Eg+(A<9?A:9),3,p?_g(h,R,A):0),B=e.res(zg+D,5,p?Ll(u,R,A,0,v[0],E[0],L)|Ll(u,R,A,1,v[1],E[1],L)<<1|Ll(u,R,A,2,v[2],E[2],L)<<2:0),C=0,P=0,F=0,U=!1;for(let J=0;J<A;J++){let j=(R+J)*4,Q=L>>J&1,oe=Q&&L>>J+1===0,ae=up+(D*8+(J<7?J:7))*8;if(oe)u[j]=e.res(ae+6,-C,u[j]),u[j+2]=e.res(ae+6,-F,u[j+2]),u[j+1]=e.res(ae+6,-P,u[j+1]);else{if(J===0)s[0]=0,s[1]=0,s[2]=0;else if(k){let N=S[0],I=S[1],V=S[2],O=J*32;for(let W=1;W<J;W++){let Y=b[W*4],ne=b[W*4+1],ie=b[W*4+2],ce=k[O+W-1],xe=k[O+8+W-1];N+=ce*Y-xe*ie,V+=ce*ie+xe*Y,I+=k[O+16+W-1]*ne+k[O+24+W-1]*b[W*4+3]}s[0]=N,s[1]=I,s[2]=V}else s[0]=S[(J-1)*3],s[1]=S[(J-1)*3+1],s[2]=S[(J-1)*3+2];for(let N=0;N<3;N++){let I=j+N;if(U&&B>>N&1){let V=v[N],O=e.res(ae+3+N,g0(g,N*2,s[N],E[N]),p?g0(g,N*2,u[I],E[N]):0),W=O*V+g[N*2],Y=O*V+g[N*2+1],ne=Math.round(W),ie=Math.round(Y);if(ne===ie)u[I]=ne;else{let ce=(ne+.5-W)/(Y-W),xe=ce<0?0:ce>=1?7:Math.floor(ce*8);u[I]=ne+e.res(pp+xe,0,u[I]-ne)}}else u[I]=e.res(ae+N,Math.round(s[N]),u[I])}}let ee=u[j],K=u[j+1],G=u[j+2];if(S[J*3]=ee,S[J*3+1]=K,S[J*3+2]=G,J){let N=ee-S[0],I=G-S[2];b[J*4]=N,b[J*4+1]=K-S[1],b[J*4+2]=I,b[J*4+3]=Math.sqrt(N*N+I*I)}Q&&(C+=ee,P+=K,F+=G),!oe&&(U?(B&1&&x0(g,0,ee,v[0],E[0]),B&2&&x0(g,2,K,v[1],E[1]),B&4&&x0(g,4,G,v[2],E[2])):(v0(g,0,ee),v0(g,2,K),v0(g,4,G),U=!0))}let X=-1;for(let J=0;J<A;J++){let j=(R+J)*4,Q=L>>J&1,oe=dp+(D*8+(J<7?J:7))*4,ae;if(Q&&X>=0)ae=e.res(oe,X,h[j]);else{let ee=-1,K=-1;for(let N=J-1;N>=0;N--){let I=h[(R+N)*4];if(I>0&&I<255){ee=N;break}K<0&&(K=N)}let G=ee>=0?1:2;if(ee<0&&(ee=K),ee>=0){let N=Math.round(h[(R+ee)*4]+Tg*(S[J*3+1]-S[ee*3+1]));N=N<0?0:N>255?255:N,ae=e.res(oe+G,N,h[j])}else ae=e.res(oe+3,0,h[j])}h[j]=ae,Q&&X<0&&(X=ae)}let re=R*4;for(let J=0;J<A;J++){let j=(R+J)*4,Q=D*8+(J<7?J:7),oe=mp+Q*3,ae=_&&_[J],ee,K,G;if(J===0)ee=M,K=w,G=T;else if(ae){let Y=f[re],ne=f[re+1],ie=f[re+2],ce=ae[0],xe=ae[1],te=ae[2];K=Y+ce[J-1],ee=ne+xe[J-1],G=ie+te[J-1];for(let le=1;le<J;le++){let pe=re+le*4;K+=ce[le-1]*(f[pe]-Y),ee+=xe[le-1]*(f[pe+1]-ne),G+=te[le-1]*(f[pe+2]-ie)}}else K=f[j-4],ee=f[j-3],G=f[j-2];let N=e.res(oe+1,Math.round(ee),f[j+1]),I=N-ee,V=y[Q],O=e.res(oe,Math.round(K+V[0]*I),f[j]),W=e.res(oe+2,Math.round(G+V[1]*I),f[j+2]);f[j]=O,f[j+1]=N,f[j+2]=W,J===0&&(w=O,M=N,T=W)}}}function vp(e){let t=0,n=()=>{let a=0,l=0,d;do d=e[t++],a+=(d&127)*2**l,l+=7;while(d&128);return a},o=new Uint32Array(cp*Hl),r=new Uint8Array(cp*p0),i=n();for(let a=0;a<i;a++){let l=n(),d=n(),u=0,h=0;for(let f=0;f<d;f++){u+=n();let p=n();o[l*Hl+u]=p|h<<16,r.fill(u,l*p0+h,l*p0+h+p),h+=p}}return{fc:o,lut:r}}var y0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&p0-1,i=this.lut[t<<Dl|r],a=this.fc[t*Hl+i];if(o=(a&65535)*(o>>>Dl)+r-(a>>>16),o<ip){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<ip)}if(this.x=o,i<h0)return n+lp(i);let l=i-h0,d=l>>2;return n+lp(((4|l&3)<<d|this.raw(d))+h0-4)}};function xp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==gg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Lg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function gp(e,t,n,o,r,i=!1){let a=Lg(n.nb,n.nv);for(let l=0;l<n.nb;l++)a.phase[l]=kg(n.b0+l);return Ag(new y0(e,o.rans,o.bits),r?new y0(e,r.rans,r.bits):null,a,t),i&&!r&&sp(a,hp,n.b0,i===!0?65536:i),Dg(a)}var yp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Dg(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:i.buffer}}function Cl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+o.a,a={rans:r.subarray(i,i+o.aRans),bits:r.subarray(i+o.aRans,i+o.aRans+o.aBits)},l=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:l}}function Pl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function wp({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:i,groundY:a,ground:l,footprint:d,half:u,maxWidth:h,knobs:f,rootQuant:p,windify:c,breathe:m,expanded:y}){let v=e.geometry,E=o.geometry||o.children[0]?.geometry,S=v.userData||{};Ot({type:"stage",stage:"expanding"});let b=S.patterns||[],g={root:E.attributes.position,col:E.attributes.color||null,ph:E.attributes._phase,cnt:E.attributes._count,pat:E.attributes._pattern},s=!!v.attributes.color,x=g.root.count,w=v.attributes.position.count,M=performance.now();o.updateWorldMatrix(!0,!1);let T=(o.geometry?o:o.children[0]).matrixWorld,z=new Z,R=Uint16Array.from({length:x},(te,le)=>g.pat.getX(le)),A=b.map(te=>te.join()===Mi),H=b.map(te=>te.length/3),D=b.map(te=>te.join()===Mi?Jf:te),k=Kf(v,e.scale,i,l,d),_=u,{fileStart:L,bph:B,capacity:C}=await rp(g.cnt,g.ph,_,m),P=new Int16Array(C*4),F=s?null:new Uint8Array(C*3),U=new Uint16Array(C),X=0,re=b.map(te=>Q2(Math.max(...te)+1,te,Mi)),J=[],j=[],Q=new Uint32Array(x+1),oe=new Float32Array(x*3);for(let te=0;te<x;te++){(te&16383)===0&&te&&await m({type:"stage",stage:"expanding",frac:.6*te/x});let le=Math.round(g.root.getX(te)*32767),pe=Math.round(g.root.getY(te)*32767),ue=Math.round(g.root.getZ(te)*32767);z.set(le,pe,ue).divideScalar(32767).applyMatrix4(T),oe[te*3]=z.x,oe[te*3+1]=z.y,oe[te*3+2]=z.z;let ve=L[te+1]-L[te],ge=B[te];if(Q[te]=X,B[te]=ge===65535?0:ge,_&&B[te]>=w0)continue;let Ee=k(z.x,z.y,z.z,L[te],ve,B[te]/65535),Me=Ee?ve:_?0:ve&1;if(!Me)continue;let Le=Ee?$f(z.x,z.y,z.z,i,a,v.attributes.position,L[te],e.scale):0;Ee&&!re[R[te]]&&(Le-=ep(v.attributes.position,L[te],ve,z.y+Le-a(z.x,z.z),e.scale.y)),Ee&&re[R[te]]&&(J.push(X),j.push(ve),J2(v.attributes.position,L[te],ve,z.y,a(z.x,z.z),e.scale)),Ee&&(Le-=tp(v.attributes.position,L[te],ve,z.y+Le-a(z.x,z.z),e.scale.y));let Ne=pe+Math.round(Le*(32767/T.elements[5])),ot=Z2(Ee,ve===8&&A[R[te]]);for(let ft=0;ft<Me;ft++){let bt=(X+ft)*4;P[bt]=le,P[bt+1]=Ne,P[bt+2]=ue,P[bt+3]=ot,U[X+ft]=ge}if(F){let ft=Math.round(g.col.getX(te)*255),bt=Math.round(g.col.getY(te)*255),ye=Math.round(g.col.getZ(te)*255);for(let We=0;We<Me;We++)F[(X+We)*3]=ft,F[(X+We)*3+1]=bt,F[(X+We)*3+2]=ye}X+=Me}Q[x]=X,L[x]!==w&&console.warn("meadow repack: vertex count mismatch",L[x],w);let ae=te=>Q[te+1]>Q[te]&&P[Q[te]*4+3]!==0;{let te=new Z,le=new Vt,pe=new Z;T.decompose(te,le,pe),Math.abs(le.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),p.c.value.copy(te),p.h.value.copy(pe)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let ee={},K=te=>{let le=te.isInterleavedBufferAttribute?te.data.array:te.array,pe=te.itemSize,ue=te.isInterleavedBufferAttribute?te.data.stride:pe,ve=te.isInterleavedBufferAttribute?te.offset:0,ge=new le.constructor(X*pe);for(let Ee=0;Ee<x;Ee++){let Me=Q[Ee+1]-Q[Ee];if(!Me)continue;let Le=Q[Ee]*pe,Ne=L[Ee]*ue+ve;for(let ot=0;ot<Me;ot++,Le+=pe,Ne+=ue)for(let ft=0;ft<pe;ft++)ge[Le+ft]=le[Ne+ft]}return new we(ge,pe,te.normalized)},G=await ap(v.attributes,Q,L,m,!_);if(G){ee.position=G.position,op(G.position.array,J,j);for(let te=0;te<x;te+=32768)np(G.position.array,P,Q[te],Q[Math.min(x,te+32768)]),await m()}else for(let[te,le]of Object.entries(v.attributes))ee[te]=X<w?K(le):le;_&&await m(),ee._root3q=new we(P.subarray(0,X*4),4,!0),ee._phase=new we(U.subarray(0,X),1,!0),F&&(ee.color=new we(F.subarray(0,X*3),3,!0));let N=(te,le,pe)=>te.isInterleavedBufferAttribute?new Ya(te.data,te.itemSize,te.offset+le*te.data.stride,te.normalized):new we(te.array.subarray(le*te.itemSize,pe*te.itemSize),te.itemSize,te.normalized),I=E.userData||{},V=j2(ee,Q,e.scale,T,h,f),O=I.bladeChunks&&I.bladeChunks.length?I.bladeChunks:[{bladeStart:0,bladeCount:x}],W=(te,le)=>z.set(te[le],te[le+1],te[le+2]).divideScalar(32767).applyMatrix4(T).toArray().map(Math.fround),Y=(te,le,pe)=>{if(!te.runs)return ne(le,pe);let ue=Math.ceil(te.bladeCount/4),ve=te.runs.slice(Math.floor((le-te.bladeStart)/ue),Math.ceil((pe-te.bladeStart)/ue)),ge=ve.map(Me=>W(Me,0)),Ee=ve.map(Me=>W(Me,3));return{min:[0,1,2].map(Me=>Math.min(...ge.map(Le=>Le[Me]))),max:[0,1,2].map(Me=>Math.max(...Ee.map(Le=>Le[Me])))}};function ne(te,le){let pe=1/0,ue=1/0,ve=1/0,ge=-1/0,Ee=-1/0,Me=-1/0;for(let Le=te*3;Le<le*3;Le+=3){let Ne=oe[Le],ot=oe[Le+1],ft=oe[Le+2];pe=Math.min(pe,Ne),ue=Math.min(ue,ot),ve=Math.min(ve,ft),ge=Math.max(ge,Ne),Ee=Math.max(Ee,ot),Me=Math.max(Me,ft)}return{min:[pe,ue,ve],max:[ge,Ee,Me]}}let ie=[];for(let te=0;te<O.length;te++){let le=O[te],pe=le.bladeStart+le.bladeCount,{min:ue,max:ve}=Y(le,le.bladeStart,pe),ge=le.max?[0,1,2].map(Ne=>Math.max(le.max[Ne]-ve[Ne],ue[Ne]-le.min[Ne],0)):[1,1,1],Ee=Math.ceil(le.bladeCount/4),Me=_?Q:L,Le=le.bladeStart;for(;Le<pe;){let Ne=Le,ot=0;for(;Ne<pe&&Ne-Le<Ee;){let q=Me[Ne+1]-Me[Ne];if(ot+q>65535)break;ot+=q,Ne++}Ne===Le&&(Ne=Le+1);let ft=1048576,bt=V(Le,Ne),{tileOf:ye}=bt,We=new Float64Array(Ne-Le),Ue=0,Rt=0,nt=0;for(let q=Le;q<Ne;q++)ae(q)&&(We[Ue++]=(ye[q-Le]*65536+B[q])*ft+(q-Le),Rt+=H[R[q]]||0,nt+=D[R[q]]?.length||0);We.subarray(0,Ue).sort();let St=new Uint16Array(Rt*3+nt),Mt=new Float32Array(Ue),_t=new Uint32Array(Ue),$e=new Uint32Array(Ue),Ct=Rt*3,At=Q[Le],Pt=Q[Ne],Dt=0,Ht=0,ko=Ct;bt.first=new Uint32Array(bt.groups[0].length+1).fill(Ue),delete bt.tileOf;for(let q=0;q<Ue;q++){let $=Le+We[q]%ft,se=B[$];for(;Ht<=ye[$-Le];)bt.first[Ht++]=q;let de=b[R[$]],me=Q[$]-At;for(let De=0;De<de.length;De++)St[Dt++]=me+de[De];Mt[q]=Math.fround(se/65535),_t[q]=Dt;let Re=D[R[$]];for(let De=0;De<Re.length;De++)St[ko++]=me+Re[De];$e[q]=ko}let{min:Jo,max:Co}=Y(le,Le,Ne);for(let q=0;q<3;q++)Jo[q]-=ge[q],Co[q]+=ge[q];ie.push({vA:At,vB:Pt,index:St,min:Jo,max:Co,lodR1:Mt,lodEnd:_t,slimEnd:$e,whole:Ct,cells:bt}),Le=Ne}await m({type:"stage",stage:"expanding",frac:.6+.4*(te+1)/O.length})}o.removeFromParent(),E.dispose(),y(),console.info(`meadow repack: ${x} blades, ${X+" of "+w+(_?" verts (phone: half the blades)":" verts")}, ${b.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-M).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ce=new Z;e.matrixWorld.decompose(new Z,new Vt,ce),t.vertexColors=!0,t.needsUpdate=!0,c(t,"blade",!0,ce.toArray(),!0,!0,!0);let xe=[];ie.forEach((te,le)=>{let pe=new Ve;for(let[ge,Ee]of Object.entries(ee))pe.setAttribute(ge,N(Ee,te.vA,te.vB));G&&G.paint(pe,te.vA,te.vB),pe.setIndex(new we(te.index,1)),te.index=null;let ue=new et;ue.min.set(...te.min).divide(e.scale),ue.max.set(...te.max).divide(e.scale),pe.boundingBox=ue,pe.boundingSphere=ue.getBoundingSphere(new ao),pe.userData=v.userData;let ve;le===0?(ve=e,e.geometry=pe):(ve=new Ae(pe,e.material),ve.name=e.name+"_c"+le,ve.userData=e.userData,ve.castShadow=e.castShadow,ve.receiveShadow=e.receiveShadow,e.parent.add(ve),ve.position.copy(e.position),ve.quaternion.copy(e.quaternion),ve.scale.copy(e.scale),r.push(ve)),xe.push(ve),En.push({mesh:ve,c:te})}),v.dispose(),console.info(`blades: ${xe.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Ws=-3.52,bp=.812,b0=.28,Hg=.015,{abs:Bg,floor:Sp,max:Cg,min:Mp,round:Ep}=Math;function Pg(e){let t=lt.x[0]+.12,n=lt.x[1]-.12,o=Mp(Ws-lt.z[0],lt.z[1]-Ws)-.12,r=Ep((n-t)/b0),i=Ep((o-.06)/b0),a=new Z,l=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[h,f]of e)for(let p=0;p<h.count;p++){a.fromBufferAttribute(h,p).applyMatrix4(f);let c=Bg(a.z-Ws),m=Sp((a.x-t)/b0),y=Sp((c-.06)/b0),v=a.y+bp*c,E=u[a.z>Ws?1:0];for(let S of[m,m+1])for(let b of[y,y+1])S>=0&&S<=r&&b>=0&&b<=i&&(E[b*(r+1)+S]=Mp(E[b*(r+1)+S],v))}return u.forEach((h,f)=>{let p=l.length/3,c=0;for(let m of h)m<1/0&&(c=Cg(c,m));if(c)for(let m=0;m<=i;m++)for(let y=0;y<=r;y++){let v=h[m*(r+1)+y],E=.06+(o-.06)*m/i;if(l.push(t+(n-t)*y/r,(v<1/0?v:c-.25)-bp*E-Hg,Ws+(f?E:-E)),y&&m){let S=p+m*(r+1)+y;d.push(S,S-1,S-r-1,S-1,S-r-2,S-r-1)}}}),{pos:l,index:d}}function zp(e,t,n){let o=new _e().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let h=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([f,o.clone().multiply(u.matrixWorld)]))});let{pos:i,index:a}=Pg(r);if(!a.length)return null;let l=new Ve;l.setAttribute("position",new Ge(i,3)),l.setAttribute("normal",new Ge(i.map((u,h)=>h%3===1?1:0),3)),l.setIndex(a);let d=new Ae(l,new gt({color:3809557,side:je}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Fg=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:i},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+i*(i>0?t.z:n.z)+a>=1e-6),Fl=128,_p=2400,Tp=2;function Wg(e,t=_p){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Ng=new _e;function kp(e,t,n,o=e.geometry.attributes.position,r=null){let i=(r?Ng.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,h=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,f=[];for(let p=0;p<a;p+=Fl*3){let c=new et,{min:m,max:y}=c;for(let v=p,E=Math.min(a,p+Fl*3);v<E;v++){let S=(t?t[v]:v)*d+u,b=l[S]*h,g=l[S+1]*h,s=l[S+2]*h,x=i[0]*b+i[4]*g+i[8]*s+i[12],w=i[1]*b+i[5]*g+i[9]*s+i[13],M=i[2]*b+i[6]*g+i[10]*s+i[14];x<m.x&&(m.x=x),x>y.x&&(y.x=x),w<m.y&&(m.y=w),w>y.y&&(y.y=w),M<m.z&&(m.z=M),M>y.z&&(y.z=M)}f.push(c.expandByScalar(n))}return f}function Ap(){let e=[],t=new WeakSet,n=[],o={};function r(f,p=.02,c=!1){if(t.has(f)||!Wg(f,c||f.userData.houseWarp?1:_p))return null;t.add(f),f.updateWorldMatrix(!0,!1);let m=f.geometry,y=new Map,v=f.matrixWorld.clone(),E=c?.isMatrix4?n.find(b=>b.equals(c))||n[n.push(c.clone())-1]:null;for(let b of new Set([m.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(g=>g.index)])){if(b===void 0||b&&!b.array)continue;let g=kp(f,b?b.array:null,p,void 0,E),s=new et;for(let x of g)s.union(x),E&&(x.room=!0,x.slack=Math.max(0,p-.02));y.set(b||o,{boxes:g,all:s,bytes:b?b.array.BYTES_PER_ELEMENT:1,count:b?b.count:m.attributes.position.count})}let S={mesh:f,g:m,at:v,levels:y,runs:[],stray:p,indoors:!!c,frame:E,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Xr.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...y.values()].map(b=>b.boxes.length))};return e.push(S),S}function i(f,p=null){let c=e.find(E=>E.mesh===f),m=f.userData.lod,y=f.geometry.attributes.position;if(!c||!m||!c.at.equals(f.matrixWorld))return;let v=p?{array:p,itemSize:3,count:p.length/3}:y;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let E of[m.near,m.far,...(m.fine||[]).map(S=>S.index)])if(E?.array&&!c.levels.has(E)){let S=kp(f,E.array,c.stray,v,c.frame),b=new et;for(let g of S)b.union(g),c.frame&&(g.room=!0,g.slack=Math.max(0,c.stray-.02));c.levels.set(E,{boxes:S,all:b,bytes:E.array.BYTES_PER_ELEMENT,count:E.count}),S.length>c.most&&(c.most=S.length,c.runs.length=0)}}}function a(f,p,{whole:c,ranges:m,boxes:y,levels:v},E){let S=e.find(s=>s.mesh===f);if(!S||!S.frame||S.own||!S.levels.has(f.geometry.index))return!1;let b=[],g=new et;for(let s=0;s<y.length;s+=6){let x=new et;x.min.fromArray(y,s),x.max.fromArray(y,s+3),x.expandByScalar(S.stray),x.room=!0,x.slack=Math.max(0,S.stray-.02),b.push(x),g.union(x)}return S.levels.set(p,{boxes:b,all:g,bytes:p.array.BYTES_PER_ELEMENT,count:c,ranges:m,levels:v,errors:E}),b.length>S.most&&(S.most=b.length,S.runs.length=0),f.geometry.setIndex(p),f.geometry.setDrawRange(0,c),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(f,p,c,m,y=null,v=0){let{mesh:E,g:S,at:b}=f,g=E.geometry===S?f.levels.get(S.index||o):null;if(!g||!E.frustumCulled||!b.equals(E.matrixWorld))return null;let{count:s}=g,x=f.runs[p]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},w=Math.max(0,S.drawRange.start),M=Math.min(s,w+S.drawRange.count),T=y?y.grain:0;return v&&x.sight===v&&x.level===g&&x.block===m&&x.grain===T&&x.from===w&&x.upto===M?x.said:(x.sight=v,x.level=g,x.block=m,x.grain=T,x.from=w,x.upto=M,x.said=u(f,g,x,c,m,y,w,M))}function u(f,p,c,m,y,v,E,S){let{boxes:b,bytes:g}=p;if(c.count=c.drawn=0,!m.intersectsBox(p.all))return c;let s=Fg(m,p.all);if(y?.apart?.(p.all)&&(y=null),f.own)return b.some(z=>(s||m.intersectsBox(z))&&!(y&&y.hides(z)))?null:l;if(p.ranges){let{ranges:z,levels:R,errors:A}=p,H=0,D=-1;for(let k=0;k<b.length;k++){let _=b[k];if(!(s||m.intersectsBox(_))||y&&y.hides(_))continue;let L=0;if(v){let P=Math.max(_.min.x-v.x,0,v.x-_.max.x),F=Math.max(_.min.y-v.y,0,v.y-_.max.y),U=Math.max(_.min.z-v.z,0,v.z-_.max.z),X=Math.sqrt(P*P+F*F+U*U)*v.grain;for(;L<A.length&&A[L]<=X;)L++}let B=z[(k*R+L)*2],C=z[(k*R+L)*2+1];C&&(B===D?c.counts[H-1]+=C:(c.starts[H]=B*g,c.counts[H++]=C),D=B+C,c.drawn+=C)}return c.count=H,c}let x=Fl*3,w=0,M=-Tp-2,T=0;for(let z=Math.floor(E/x),R=Math.min(b.length,Math.ceil(S/x));z<R;z++){if(!(s||m.intersectsBox(b[z]))||y&&y.hides(b[z]))continue;let A=Math.max(E,z*x),H=Math.min(S,(z+1)*x);w&&z-M<=Tp+1?c.counts[w-1]+=H-T:(c.starts[w]=A*g,c.counts[w++]=H-A),M=z,T=H}c.count=w;for(let z=0;z<w;z++)c.drawn+=c.counts[z];return c}return{add:r,boxesNow:f=>e.find(c=>c.mesh===f&&!c.frame)?.levels.get(f.geometry.index||o)?.boxes||null,has:f=>e.some(p=>p.mesh===f),levelsOf:i,graded:a,pass:d,bodies:e}}var Rp={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ca(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Rp[e.name])return Rp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:S0,atan2:M0,ceil:Lp,cos:Wl,floor:Ns,max:Os,min:Og,PI:Nl,sin:Ol,sqrt:Dp}=Math,E0=(e,t)=>Dp(e*e+t*t),zo=300,Pa=.5,Ig=84,dr=Lp(Ig/Pa),qg=.06,Gg=.1,Il=.06,Vg=0;function Hp(e,t=.02){let{N:n,x0:o,z0:r,cw:i,ch:a,h:l}=e,d=new Float32Array(zo*dr),u=new Float32Array(zo),h=NaN,f=0,p=0,c=0,m=2*Nl/zo,y=0,v=!0,E=0,S=new Float64Array(n*n).fill(-9);for(let z=0;z<n-1;z++)for(let R=0;R<n-1;R++){let A=z*n+R;S[A]=Og(l[A],l[A+1],l[A+n],l[A+n+1])}let b=new Float64Array(dr),g=new Float64Array(dr),s=new Int32Array(zo);function x(z){s[z]=E;let R=n-1,A=t+qg,H=Wl(c+z*m),D=Ol(c+z*m),k=-1/0,_=v,L=0;for(let B=0,C=z*dr;B<dr;B++,C++){let P=b[B],F=Ns((h+H*P-o)/i-.5),U=Ns((p+D*P-r)/a-.5),X=F<0||U<0||F>=R||U>=R?-9:S[U*n+F];if(X<A)k=-1/0,_=!1;else{let re=(X-Gg-f)/g[B];re>k&&(k=re),_&&(L=g[B])}d[C]=k}u[z]=L}function w(z){if(!(z.y<t-.2))return!1;if(S0(z.x-h)+S0(z.y-f)+S0(z.z-p)<Il)return!0;h=z.x,f=z.y,p=z.z,E=++Vg;let R=o+n*i,A=r+n*a;if(y=Ns(E0(Os(o-h,0,h-R),Os(r-p,0,p-A))/Pa)*Pa,v=y<4,c=-Nl,m=2*Nl/zo,!v){let H=M0((r+A)/2-p,(o+R)/2-h),D=Wl(H),k=Ol(H),_=0;for(let L of[o-h,R-h])for(let B of[r-p,A-p])_=Os(_,S0(M0(D*B-k*L,D*L+k*B)));c=H-_,m=2*_/(zo-1)}for(let H=0;H<dr;H++)b[H]=y+(H+.5)*Pa,g[H]=y+(H+1)*Pa;return!0}function M(z){return z.bank>>1!==E&&(z.bank=E*2+(T(z)?1:0)),(z.bank&1)===1}function T({min:z,max:R}){let A=Os(z.x-h,0,h-R.x),H=Os(z.z-p,0,p-R.z),D=E0(A,H)-Il,k=Ns((D-y)/Pa)-2;if(k<0||k>=dr)return!1;let _=(z.x+R.x)/2-h,L=(z.z+R.z)/2-p,B=M0(L,_),C=E0(R.x-z.x,R.z-z.z)/2,P=E0(_,L);if(P<2*C)return!1;let F=C/Dp(P*P-C*C),U=P+C,X=(R.y-f+Il)/D,re=v?B-c:M0(Ol(B-c-m*zo/2),Wl(B-c-m*zo/2))+m*zo/2,J=Ns((re-F)/m)-1,j=Lp((re+F)/m)+1;if(!v&&(J<0||j>=zo))return!1;for(let Q=J;Q<=j;Q++){let oe=(Q%zo+zo)%zo;if(s[oe]!==E&&x(oe),!(d[oe*dr+k]>X)||u[oe]&&U>u[oe]-1)return!1}return!0}return{from:w,hides:M}}var Bp=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Ug=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],$g=[7,4,9,9,4,11,4,0,11,11,0,13],z0=[Bp,Ug,$g];function Cp(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Pp(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),a=new Float32Array(r);for(let p=0;p<r;p++){let c=p*48,m=o[c];for(let v=1;v<48;v++)if(o[c+v]!==m+Bp[v])return null;let y=Math.min(4095,Math.max(0,t(m)*4096|0));i[p]=y<<16|p}i.sort();for(let p=0;p<r;p++)a[p]=t(o[(i[p]&65535)*48]);let l=Cp(a,n),d=l/48,u=[],h=0;for(let p of z0)u.push(h),h+=d*p.length;let f=new o.constructor(h);for(let p=0;p<d;p++){let c=o[(i[p]&65535)*48];z0.forEach((m,y)=>{for(let v=0;v<m.length;v++)f[u[y]+p*m.length+v]=c+m[v]})}return e.setIndex(new e.index.constructor(f,1)),{split:l,seeds:a,at:u}}function ql(e,{split:t,seeds:n,at:o},r,i,a){let l=Cp(n,r)/48,d=a?2:Math.min(2,Math.floor(i)),u=z0[d].length,h=d<2&&l*48===t?Math.floor(l*(i-d)):0;e.setDrawRange(o[d]+h*u,(l-h)*u+(h?h*z0[d+1].length:0))}function Fp(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let i=4096,a=new Uint32Array(i+1),l=h=>Math.min(i-1,Math.max(0,h*i|0));for(let h=0;h<o;h++)a[l(r[h])+1]++;for(let h=0;h<i;h++)a[h+1]+=a[h];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let h=0;h<o;h++){let f=a[l(r[h])]++;d[f*3]=n[h*3],d[f*3+1]=n[h*3+1],d[f*3+2]=n[h*3+2],u[f]=r[h]}return e.setIndex(new we(d,1)),u}var Wp=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Fa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Np({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,l=null,d=e,u=n,h=null,f=0;function p(y,v,E=!1){let S=y.geometry.index.count;if(h=E?Pp(y.geometry,v,e):null,l=h?null:Fp(y.geometry,v),a=y,c(d,u),h){let b=null,g=y.geometry;y.onBeforeShadow=()=>{b={...g.drawRange},ql(g,h,d,1,!0)},y.onAfterShadow=()=>{b&&g.setDrawRange(b.start,b.count),b=null}}console.info(`leaf cards: ${S/3} triangles sorted by seed; the main pass draws ${(y.geometry.drawRange.count/S*100).toFixed(0)} %`)}function c(y,v,E=!1){i.uLeafKeep.value=y,i.uLeafScale.value=v,h?ql(a.geometry,h,y,f,E):a&&a.geometry.setDrawRange(0,Wp(l,y))}function m(y,v=0){if(f=r?Fa(10,17,y)+Fa(18,30,y):Fa(Math.max(10,.017*v),Math.max(18,.034*v),y)+Fa(Math.max(28,.049*v),Math.max(52,.096*v),y),r){let E=Fa(r.from,r.to,y);d=e+(r.keep-e)*E,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:i,attach:p,update:m,main:()=>c(d,u),mirror:()=>c(Math.min(t,d*(t/e)),r?u:o,!0),keep:e}}function Op({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function i(l,d){let u=Fp(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function a(l){for(let{o:d,seeds:u}of r){let h=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),f=Math.hypot(l.position.x-h.x,l.position.z-h.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Z).x;d.geometry.setDrawRange(0,Wp(u,e+(t-e)*Fa(n,o,f)))}}return{attach:i,update:a}}var Ip=!1;function In(e){Ip||(Ip=!0,Ot({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function qp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Gp(e){addEventListener("error",()=>{qp()&&In("The island could not load.")}),addEventListener("unhandledrejection",()=>{qp()&&In("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),In("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Vp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Up(e,{phone:t,still:n,off:o,plain:r,ktx2Code:i,withTextures:a,decodeWorkers:l,room:d,letGo:u}){let h=t?1972332:1909572,f,p=!1;e.prefetch=()=>{if(p||n||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let c=Su(t);t&&i().catch(()=>{}),f=caches.open("isola-world").then(async m=>{if(await m.match(c))return null;let y=await fetch(c,{priority:"low"});if(!y.ok)return null;let v=0,S=await(y.body&&typeof TransformStream=="function"?new Response(y.body.pipeThrough(new TransformStream({transform(b,g){v+=b.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/h,1))),g.enqueue(b)}}))):y).blob();return S.size!==h?null:(m.put(c,new Response(S)).catch(()=>{}),S)}).catch(()=>null),f.then(()=>setTimeout(()=>{f=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let c=e.T={};e.progress=0;let m=f;f=null;let y,v=r;try{y=l();let E=import("./interior-HSIZP7RM.js");E.catch(()=>{}),t&&(v=await a());let{loadInterior:S}=await E;await S({...d(),approaching:m,loader:v,phone:t,marks:c,onProgress:b=>{e.T===c&&e.state==="loading"&&(e.progress=Math.max(e.progress,b))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(wn().show("100%",null),window.HOUSE_WALK.enter())}catch(E){e.state="failed",wn().hide(),console.error("the house failed to load",E)}finally{e.pending&&(e.pending=!1,u()),y?.(),v!==r&&v.ktx2Loader.dispose()}}}var T0=8;function $p({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:T0},()=>new Tt(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Tt(1,1,-1,-1)}},a=-1e9,l=NaN,d=NaN,u=()=>{for(let f of r)f.set(0,0,-1e4,0);a=-1e9};function h(f,p){if(i.uPartNow.value=p,Math.hypot(f.x-l,f.z-d)>2.5&&u(),l=f.x,d=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(p-a>t&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let m=T0-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(f.x,f.z,p,1),a=p}r[0].set(f.x,f.z,p,1)}let c=i.uPartBox.value;c.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&p-m.z<o&&(c.x=Math.min(c.x,m.x-n),c.y=Math.min(c.y,m.y-n),c.z=Math.max(c.z,m.x+n),c.w=Math.max(c.w,m.y+n))}return{uniforms:i,update:h,clear:u,on:i.uPartOn}}var k0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${T0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${T0-1}; i++) {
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
`;var jp=3,jt=1,Vl={desk:2.2,phone:3.1},Xg=(e,t="desk")=>Math.pow(Vl[t]/Math.max(e,Vl[t]),1.45),Gl=30,Yg={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Kp={desk:2300,phone:1100},Zg=e=>Yg[e].map(([t,n],o,r)=>{let i=o?r[o-1][0]:0;return{to:t,pairs:n,from:i,blades:Math.ceil(Kp[e]*Xg(i,e))}}),R0=(e,t,n)=>{let o=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},_0=(e,t,n)=>{let o=Math.floor(e),r=Math.floor(t),i=e-o,a=t-r,l=i*i*(3-2*i),d=a*a*(3-2*a),u=(h,f,p)=>h+(f-h)*p;return u(u(R0(o,r,n),R0(o+1,r,n),l),u(R0(o,r+1,n),R0(o+1,r+1,n),l),d)};function Qg(e,t){let n=.42*_0(.23*e+.11*t,.23*t-.11*e,1)+.33*_0(.61*e-.34*t,.61*t+.34*e,2)+.25*_0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),_0(.31*e-.2*t,.31*t+.2*e,4)]}function Xp(e,t,n,o=320){let r=new Uint16Array(o*o*4),i=Ka.toHalfFloat;for(let l=0,d=0;l<o;l++)for(let u=0;u<o;u++){let h=e.x+(u+.5)/o*e.z,f=e.y+(l+.5)/o*e.w,p=t(h,f);r[d++]=i(p),r[d++]=i(p>-.06?Math.max(-.5,Math.min(1,n(h,f))):-.5);let[c,m]=Qg(h,f);r[d++]=i(c),r[d++]=i(m)}let a=new Yn(r,o,o,jr,Kn);return a.magFilter=a.minFilter=nn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var Jg=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float pairs,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.18*bend*t)*sqrt(max(1.-.55*dot(lie,lie),.05)),.04*t));
  look=vec3(pairs<2.5?1.08*(1.-t):(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t)),smoothstep(.02,.76,t),t*t);
}
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${Gl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Gl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${Gl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  if(g.z>.40){ from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),1.45);


  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.8,grow);
  #else
  float grow=clamp((share-rank)/(.55*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.56+.86*tuft.z*tuft.z+.18*tuft.x)*(.64+.72*swell)*mix(.74,1.12,hill)*held*smoothstep(.0,.28,soil.g)*mix(.78,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.42,1.,smoothstep(0.,.70,low_));
  #else
  L*=mix(.47,1.,smoothstep(0.,.30,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*mix(h.z,soil.a+.42*(h.z-.5),.38); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
  float bend=.22+.60*h.x*h.x+.18*tuft.x;

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));
  float beat=uWt*(8.2+5.6*h.x)+6.2831853*h.y; blown+=vec2(sin(beat),sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)*.7+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  #ifdef EASED

  vec3 lies, look; float own_=floor(position.z*.01), pairs=mod(own_,10.), next=floor(own_*.1), to=mod(position.z,100.); bladeAt(t,way,bend,blown,pairs,lies,look);
  if(next>1.){ float m=smoothstep(.40*to,.97*to,d); if(m>0.){ float n=next-1., a=min(floor(t*n+.001),n-1.)/n; vec3 l0,k0,l1,k1; bladeAt(a,way,bend,blown,next,l0,k0); bladeAt(a+1./n,way,bend,blown,next,l1,k1); a=(t-a)*n; lies=mix(lies,mix(l0,l1,a),m); look=mix(look,mix(k0,k1,a),m); } }
  vec3 at=vec3(root.x+L*lies.x,soil.r+sink-.014+L*lies.z,root.y+L*lies.y);
  #else
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); float down=dot(lie,lie), up=t*(1.-.18*bend*t);
  vec3 at=vec3(root.x+L*lie.x,soil.r+sink-.014+L*max(up*sqrt(max(1.-.55*down,.05)),.04*t),root.y+L*lie.y);
  #endif

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=dot(flat_,cross_)<0.?-1.:1.;
  float broad=max(0.0042*(.70+.60*h.z)*min(inversesqrt(share),3.2),.58*uPx*d);
  #ifdef EASED
  broad*=1.36*look.x;
  #else
  broad*=1.13*(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t));
  #endif
  broad*=grow*(2.-grow);

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.02,mix(.92,.66,hill),t), lit_=t*t, thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.45,1.,thick)*seen;
  #ifdef EASED
  deep=look.y; lit_=look.z;
  #endif
  lit_*=seen;
  c*=mix(vec3(1.),mix(vec3(.17,.28,.27),mix(vec3(1.02,1.12,.98),vec3(1.52,1.49,1.08),hill),deep),most); c+=vec3(.044,.060,.018)*lit_*(.5+.5*h.y)*(.4+.6*hill); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,e4=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,t4=[],A0=[],o4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function n4(e,t,n,o,r){for(let i=0;i<e.length;i++){let{normal:a,constant:l}=e[i];if(!(a.x*(t+(a.x>0?jt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?jt+.35:-.35))+l>0))return!1}return!0}function r4(e,t){let n=e.image.width,o=e.image.data,r=Ka.fromHalfFloat,i=c=>Math.floor((t.x+(c+.5)/n*t.z)/jt),a=c=>Math.floor((t.y+(c+.5)/n*t.w)/jt),l=i(0),d=a(0),u=i(n-1)-l+1,h=a(n-1)-d+1,f=new Float64Array(u*h).fill(1/0),p=new Float64Array(u*h).fill(-1/0);for(let c=0;c<n;c++)for(let m=0;m<n;m++){let y=(c*n+m)*4,v=r(o[y]);if(r(o[y+1])<=0||v<.05)continue;let E=(i(m)-l)*h+a(c)-d;f[E]=Math.min(f[E],v),p[E]=Math.max(p[E],v)}return{a:l,c:d,w:u,h,low:f,high:p}}function a4(e,t,n,o,r){let{a:i,c:a,w:l,h:d,low:u,high:h}=o,f=n.at(-1).to,p=0,c=Math.max(i,Math.floor((e.x-f)/jt)),m=Math.min(i+l-1,Math.floor((e.x+f)/jt)),y=Math.max(a,Math.floor((e.z-f)/jt)),v=Math.min(a+d-1,Math.floor((e.z+f)/jt));for(let E=c;E<=m;E++)for(let S=y;S<=v;S++){let b=E*jt,g=S*jt,s=Math.max(b-e.x,0,e.x-b-jt),x=Math.max(g-e.z,0,e.z-g-jt);if(s*s+x*x>f*f*1.0001)continue;let w=(E-i)*d+S-a,M=u[w],T=h[w];if(T<M)continue;let z=Math.max(M-e.y,0,e.y-T),R=Math.sqrt(s*s+z*z+x*x);if(R>=f||t&&!n4(t,b,g,M,T))continue;let A=t4[p]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(R<n[H].to);)H++;A.x=b,A.z=g,A.d=R,A.level=H,A0[p++]=A}A0.length=p,A0.sort(o4);for(let E=0;E<p;E++)r(A0[E]);return p}function Yp(e,t,n,o){t.uTurf.value=n;let r=Zg(e),i=new Ro,a=new _e,l=new Xt,d=new He;i.name="fine_turf";let u=new dt({side:je,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:tr+Sn+yi+k0()+ws+Bm+n0+Jg,fragmentShader:e4,uniforms:{...t,uMost:{value:Kp[e]},uReach:{value:r.at(-1).to},uFull:{value:Vl[e]},uPx:{value:.001}}});u.name="fine turf";let h=r4(n,o),f=(S,b)=>(Math.round(S/jt)-h.a)*h.h+Math.round(b/jt)-h.c,p=r.map((S,b)=>{let g=new df,s=r[b+1],x=e==="phone"?S.to+100*S.pairs+(s&&s.pairs<S.pairs?1e3*s.pairs:0):0,w=e==="phone"?1:{3:1.14,4:1.03}[S.pairs]||1,M=[],T=[],z=Math.ceil(Math.PI*((S.to/jt+1.5)**2-Math.max(0,S.from/jt-1)**2));for(let H=0;H<S.pairs;H++){let D=H/(S.pairs-1);M.push(D,-w,x,D,w,x),H&&(T.push(H*2-2,H*2-1,H*2),H<S.pairs-1&&T.push(H*2-1,H*2+1,H*2))}g.setAttribute("position",new Ge(M,3)),g.setIndex(T);let R=new nf(new Float32Array(z*4),4,!1,S.blades);R.setUsage(fi),g.setAttribute("aSquare",R),g.instanceCount=0;let A=new Ae(g,u);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(jp),i.add(A),{m:A,g,squares:R,most:z,count:0,blades:S.blades}}),c=()=>{for(let S of p)S.m.visible=S.count>0,S.g.instanceCount=S.count*S.blades,S.count&&(S.squares.clearUpdateRanges(),S.squares.addUpdateRange(0,S.count*4),S.squares.needsUpdate=!0)},m=({x:S,z:b,level:g})=>{let s=p[g];if(s.count>=s.most)return;let x=Math.sin(S*12.9898+b*78.233)*43758.5453,w=s.squares.array,M=s.count++*4;w[M]=S,w[M+1]=b,w[M+2]=x-Math.floor(x),w[M+3]=s.blades},y=new Map,v=(S,b)=>{let g=f(S,b),s=y.get(g);return s||y.set(g,s=new et(new Z(S-.35,h.low[g]-.05,b-.35),new Z(S+jt+.35,h.high[g]+.5,b+jt+.35))),s},E={group:i,levels:r,material:u,on:!0,squares:0,update(S,b){if(i.visible=E.on&&S.position.y<24,!!i.visible){S.layers.enable(jp),S.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)),b.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(S.projectionMatrix.elements[5]*d.y);for(let g of p)g.count=0;E.squares=a4(S.position,l.planes,r,h,m),c()}},cut(S){if(!(!S||!i.visible)){E.squares=0;for(let b of p){let g=b.squares.array,s=0;for(let x=0;x<b.count;x++){let w=x*4;S.hides(v(g[w],g[w+1]))||(s!==x&&g.copyWithin(s*4,w,w+4),s++)}b.count=s,E.squares+=s}c()}}};return E}function s4(e){let t={},n=[];for(let[o,[r,i,a]]of Object.entries(yp)){let l=r*i,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:d}),t[o]=u.buffer}return{views:t,put(o,r){let i=e.segments[o];for(let{name:a,dst:l,stride:d,blade:u}of n)l.set(new Uint8Array(r[a]),(u?i.b0:i.v0)*d)}}}var Zp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function i4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let i=xp(e),a=i.segments,l=Math.min(a.length,o),d=s4(i),u=async()=>{let f=vp(Pl(i,e));for(let[p,c]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:m,b:y}=Cl(i,e,t,c);d.put(p,gp(f,i.params,c,m,y,r))}return{header:i,views:d.views}};if(!n||l<1||typeof Worker>"u")return u();let h=[];try{await new Promise((f,p)=>{let c=0,m=0,y=v=>{if(c>=a.length)return;let E=c++,{a:S,b}=Cl(i,e,t,a[E]),g={i:E,seg:a[E],params:i.params,twins:r,a:Zp(S),b:Zp(b)};v.tables||(g.tables=Pl(i,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let E=new Worker(n,{type:"module"});E.onmessage=({data:S})=>{if(S.error){p(new Error("meadow worker: "+S.error));return}try{d.put(S.i,S.views)}catch(b){p(b);return}++m===a.length?f():y(E)},E.onerror=S=>p(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),h.push(E),y(E)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of h)f.terminate()}return{header:i,views:d.views}}var L0=class{constructor(t,n){this.name=Bl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Bl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return i4(o,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(o=>o.views[n.stream])):null}};var mr=e=>+(e/1048576).toFixed(1),D0="isola-visit";function Qp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function c4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,a=0;for(let d of Object.values(i.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*Qp(d))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*Qp(i.index)),n+=a;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+a}),{bytes:n,by:o}}function l4(e,t=[]){let n=new Set,o=0,r=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let l=a.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let h=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:mr(h)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))i(u&&u.value)}});for(let a of t)i(a);return r.sort((a,l)=>l.mb-a.mb),{bytes:o,list:r}}function Jp(e){let{renderer:t,scene:n}=e,o=[],r=!1,i=null;try{let h=localStorage.getItem(D0);(h==="loading"||h==="ready")&&(i="died while "+h),localStorage.setItem(D0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(D0,"left")}catch{}});let a=null,l=-1e9,d=(h=!0)=>{let f=performance.now();(h||!a||f-l>1e4)&&(a={geo:c4(n),tex:l4(n,e.extraTextures||[])},l=f);let{geo:p,tex:c}=a,m=(e.targets?e.targets():[]).map(x=>({...x,mb:mr(x.w*x.h*x.bpp)})),y=+m.reduce((x,w)=>x+w.mb,0).toFixed(1),v=o.slice().sort((x,w)=>x-w),E=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,S=performance.memory?mr(performance.memory.usedJSHeapSize):null,b=e.load?e.load():{},g=x=>b[x]===void 0?null:Math.round(b[x]-b.t0),s=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[s.width,s.height],css:[innerWidth,innerHeight],geometryMB:mr(p.bytes),geometryBy:Object.fromEntries(Object.entries(p.by).sort((x,w)=>w[1]-x[1]).slice(0,12).map(([x,w])=>[x,mr(w)])),texturesMB:mr(c.bytes),textures:c.list.slice(0,12),targetsMB:y,targets:m,totalMB:+(mr(p.bytes)+mr(c.bytes)+y+(S||0)).toFixed(0),heapMB:S,frame:E,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let f=d(!1),p=f.tier||{};u.textContent=[`${f.build}  ${p.memory?"phone tier":"desktop tier"}${p.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${p.applied&&p.applied.length?"  ladder "+JSON.stringify(p.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(D0,"ready")}catch{}},snapshot:d}}var f4=.7,eh=.7,th=1.3,u4=1.5,Ul=.25,d4=[2,3];function oh({camera:e,grid:t,eye:n=1.8,pad:o=f4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function i(m){let v=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let E=new Z,S=new et().setFromObject(m),b={N:112,x0:S.min.x,z0:S.min.z,cw:(S.max.x-S.min.x)/112,ch:(S.max.z-S.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){E.fromBufferAttribute(v,g).applyMatrix4(m.matrixWorld);let s=Math.min(111,Math.max(0,Math.floor((E.x-b.x0)/b.cw))),w=Math.min(111,Math.max(0,Math.floor((E.z-b.z0)/b.ch)))*112+s;E.y>b.h[w]&&(b.h[w]=E.y)}for(let g=0;g<6;g++){let s=b.h.slice();for(let x=0;x<112;x++)for(let w=0;w<112;w++){let M=x*112+w;if(s[M]>-1e8)continue;let T=-1e9;for(let[z,R]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=w+z,H=x+R;if(A<0||H<0||A>=112||H>=112)continue;let D=s[H*112+A];D>T&&(T=D)}T>-1e8&&(b.h[M]=T)}}for(let g=0;g<12544;g++)b.h[g]<-1e8&&(b.h[g]=0);r.grid=b}function a(m,y){let v=r.grid;if(!v)return 0;let E=(m-v.x0)/v.cw-.5,S=(y-v.z0)/v.ch-.5;if(E<-1||S<-1||E>v.N||S>v.N)return 0;let b=Math.min(v.N-2,Math.max(0,Math.floor(E))),g=Math.min(v.N-2,Math.max(0,Math.floor(S))),s=Math.min(1,Math.max(0,E-b)),x=Math.min(1,Math.max(0,S-g)),w=v.h,M=v.N,T=w[g*M+b]*(1-s)+w[g*M+b+1]*s,z=w[(g+1)*M+b]*(1-s)+w[(g+1)*M+b+1]*s;return T*(1-x)+z*x}let l=new Z,d=new Z;function u(m,y,v){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let E=new Z;m.matrixWorld.decompose(new Z,new Vt,E);let S=m.geometry.boundingBox.clone();S.min.x-=y/E.x,S.max.x+=y/E.x,S.min.y-=y/E.y,S.max.y+=y/E.y,S.min.z-=y/E.z,S.max.z+=y/E.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:S,tag:v})}function h(m,y){m.updateWorldMatrix(!0,!1);let v=m.geometry.attributes.position,E=new Z,S=[],b=0,g=0,s=-1e9;for(let D=0;D<v.count;D+=Math.max(1,Math.floor(v.count/2e3)))E.fromBufferAttribute(v,D).applyMatrix4(m.matrixWorld),S.push([E.x,E.z]),b+=E.x,g+=E.z,s=Math.max(s,E.y);b/=S.length,g/=S.length;let x=0,w=0,M=0;for(let[D,k]of S)x+=(D-b)**2,w+=(D-b)*(k-g),M+=(k-g)**2;let T=.5*Math.atan2(2*w,x-M),z=Math.cos(T),R=Math.sin(T),A=1e9,H=-1e9;for(let[D,k]of S){let _=(D-b)*z+(k-g)*R;A=Math.min(A,_),H=Math.max(H,_)}r.lines.push({ax:b+z*A,az:g+R*A,bx:b+z*H,bz:g+R*H,r:y,top:s+y})}function f(m,y){let v=m.dot(y);v<0&&m.addScaledVector(y,-v)}function p(m){let y=1e9;for(let E of r.boxes)y=Math.min(y,E.bb.clampPoint(l.copy(m).applyMatrix4(E.inv),l).applyMatrix4(E.mat).distanceTo(m));for(let E of r.lines){let S=E.bx-E.ax,b=E.bz-E.az,g=Math.min(1,Math.max(0,((m.x-E.ax)*S+(m.z-E.az)*b)/(S*S+b*b||1)));y=Math.min(y,Math.hypot(Math.max(0,Math.hypot(m.x-E.ax-g*S,m.z-E.az-g*b)-E.r),Math.max(0,m.y-E.top)))}let v=r.trunk;return v&&(y=Math.min(y,Math.hypot(Math.max(0,Math.hypot(m.x-v.x,m.z-v.z)-v.r),Math.max(0,m.y-v.top)))),y}function c(m){let y=e.position;for(let g of r.boxes){if(l.copy(y).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let s=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],x=0;for(let w=1;w<6;w++)s[w]<s[x]&&(x=w);x===0?l.x=g.bb.min.x:x===1?l.x=g.bb.max.x:x===3?l.y=g.bb.max.y:x===4?l.z=g.bb.min.z:l.z=g.bb.max.z,y.copy(l.applyMatrix4(g.mat)),m&&(d.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(g.mat),f(m,d))}for(let g of r.lines){if(y.y>g.top)continue;let s=g.bx-g.ax,x=g.bz-g.az,w=s*s+x*x||1,M=Math.min(1,Math.max(0,((y.x-g.ax)*s+(y.z-g.az)*x)/w)),T=y.x-(g.ax+M*s),z=y.z-(g.az+M*x),R=Math.hypot(T,z);if(R<g.r){let A=g.r/Math.max(R,1e-4);y.x=g.ax+M*s+T*A,y.z=g.az+M*x+z*A,m&&R>1e-4&&f(m,d.set(T/R,0,z/R))}}let v=r.trunk;if(v&&y.y<v.top){let g=y.x-v.x,s=y.z-v.z,x=Math.hypot(g,s);if(x<v.r){let w=v.r/Math.max(x,1e-4);y.x=v.x+g*w,y.z=v.z+s*w,m&&x>1e-4&&f(m,d.set(g/x,0,s/x))}}let E=p(y);r.close=E<d4[r.close?1:0];let S=r.close?Math.min(e.near,Ul):r.was&&!r.hold?u4:e.near;r.was=r.close,S!==e.near&&(e.near=S,e.updateProjectionMatrix());let b=Math.max(1.2,a(y.x,y.z)+r.eye);y.y<b&&(y.y=b,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,solid:p,groundY:a,registerBox:u,registerLine:h,buildGroundGrid:i,collideCamera:c}}function nh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:i,fov0:a,touchFirst:l,onHeroKey:d,groundY:u=null,locked:h=()=>!1}){let f=o,p=0,c={on:!0,vel:new Z,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let L=new Z;e.getWorldDirection(L),c.pitch=Math.asin(Po.clamp(L.y,-1,1)),c.yaw=Math.atan2(-L.x,-L.z),c.roll=0,c.vel.set(0,0,0),c.lookX=c.lookY=0}let y={f:0,r:0},v=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,f.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let S=L=>{L.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(h()||!c.on||L.button>1)&&(L.pointerType==="touch"&&E(),!c.drag)){c.drag=!0,c.dragId=L.pointerId,c.lastX=L.clientX,c.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(h()||!c.on||!c.drag||L.pointerId!==c.dragId)return;let B=L.pointerType==="touch"?.003:.0016,C=P=>Math.max(-150,Math.min(150,P));c.lookX-=C(L.clientX-c.lastX)*B,c.lookY-=C(L.clientY-c.lastY)*B,c.lastX=L.clientX,c.lastY=L.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),n.addEventListener("lostpointercapture",S),n.addEventListener("contextmenu",L=>{L.preventDefault(),c.drag&&S({pointerId:c.dragId})});let b=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function s(L){let B=L.clientX-g.cx,C=L.clientY-g.cy,P=Math.hypot(B,C),F=Math.min(P/g.R,1),U=P>0?B/P:0,X=P>0?C/P:0,re=F<.12?0:(F-.12)/.88;y.r=U*re,y.f=-X*re,b.style.transform=`translate(${(U*F*g.R).toFixed(1)}px, ${(X*F*g.R).toFixed(1)}px)`}function x(L){L&&L.pointerId!==g.id||(g.id=-1,y.f=y.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",L=>{if(h()||g.id>=0)return;E();let B=r.getBoundingClientRect();g.cx=B.left+B.width/2,g.cy=B.top+B.height/2,g.id=L.pointerId,r.classList.add("live");try{r.setPointerCapture(L.pointerId)}catch{}s(L),L.preventDefault()}),r.addEventListener("pointermove",L=>{L.pointerId===g.id&&s(L)}),r.addEventListener("pointerup",x),r.addEventListener("pointercancel",x),r.addEventListener("lostpointercapture",x),l&&E();function w(L){if(h())return;let C=L>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!_()?1:1-Math.exp(-L*14),P=c.lookX*C,F=c.lookY*C;c.lookX-=P,c.lookY-=F,c.yaw+=P,c.pitch=Po.clamp(c.pitch+F,-1.25,1.25);let U=c.yaw,X=c.pitch,re=Math.cos(X);c.push.f=(z.w?1:0)-(z.s?1:0)+y.f,c.push.r=(z.d?1:0)-(z.a?1:0)+y.r;let J=c.ground,j=J&&J.update(e.position,L),Q=!!(j&&j.walk),oe=Q?A.set(-Math.sin(U),0,-Math.cos(U)):A.set(-Math.sin(U)*re,Math.sin(X),-Math.cos(U)*re),ae=H.set(Math.cos(U),0,-Math.sin(U)),ee=D.set(0,0,0);z.w&&ee.add(oe),z.s&&ee.sub(oe),z.d&&ee.add(ae),z.a&&ee.sub(ae),(y.f||y.r)&&ee.addScaledVector(oe,y.f).addScaledVector(ae,y.r);let K=ee.lengthSq()>0,G=u?u(e.position.x,e.position.z):0,N=G>.15?1-Math.min(1,Math.max(0,(e.position.y-G-6)/14)):0,I=j?j.speed:18,V=I+(Math.min(I,9)-I)*N;if(K){let W=ee.length();ee.multiplyScalar(V*Math.min(W,1)/W)}let O=K?4:6;if(K&&(p+=L,p>=.65&&f.classList.add("used")),c.vel.lerp(ee,1-Math.exp(-L*O)),!K&&c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0),e.position.addScaledVector(c.vel,L),Q)J.constrain(e.position,c.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let W=e.position.x-14.5,Y=e.position.z,ne=Math.hypot(W,Y);ne>300&&(e.position.x=14.5+W*300/ne,e.position.z=Y*300/ne)}c.roll=0,e.rotation.set(X,U,0,"YXZ"),Q||i(c.vel),t.target.copy(e.position).addScaledVector(oe,60)}let M=new Set(["w","a","s","d"]);function T(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(h()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||T(L.target))return;let B=L.key.toLowerCase();if(B==="h"){c.ground?.guiding||d();return}M.has(B)&&(z[B]=!0,f.querySelector(`[data-key="${B}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let B=L.key.toLowerCase();M.has(B)&&(z[B]=!1,f.querySelector(`[data-key="${B}"]`).classList.remove("held"))});let z={w:!1,a:!1,s:!1,d:!1};function R(){for(let L in z)z[L]=!1;f.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),x()}addEventListener("blur",R),addEventListener("focusin",L=>{T(L.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let A=new Z,H=new Z,D=new Z;function k(L){if(h()||!(z.w||z.a||z.s||z.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),H.set(-A.z,0,A.x);let B=Math.max(t.getDistance(),8)*.2*L;D.set(0,0,0),z.w&&D.addScaledVector(A,B),z.s&&D.addScaledVector(A,-B),z.d&&D.addScaledVector(H,B),z.a&&D.addScaledVector(H,-B),e.position.add(D),t.target.add(D);let C=t.target.x-14.5,P=t.target.z,F=Math.hypot(C,P);if(F>260){let U=260/F,X=new Z(C*(U-1),0,P*(U-1));t.target.add(X),e.position.add(X)}}function _(){return z.w||z.a||z.s||z.d||!!(y.f||y.r)||c.drag||c.vel.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:y,KEYS:z,syncFromCamera:m,fly:w,walk:k,releaseMovement:R,enableTouch:E,active:_,get touchActive(){return v}}}function rh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:i,onDprChange:a,light:l=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=k=>Math.min(k,l?1:u?1.5:2),f=h(devicePixelRatio),p=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,c=p(),m=u?2e6:42e5,y=k=>{let _=innerWidth*innerHeight*k*k;return _>m?k*Math.sqrt(m/_):k},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},E=1/0;function S(){e.setDrawingBufferSize(innerWidth,innerHeight,y(c)),a()}function b(k){c=k,S()}let g,s=!1;function x(){clearTimeout(g),s=!1,g=setTimeout(()=>{s=innerWidth>0&&innerHeight>0},100)}function w(){return s?(s=!1,S(),!0):!1}function M(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=h(devicePixelRatio),c=Math.min(p(),E),x(),M()},{once:!0})}M();function T(k){let _=[];if(k.dpr!==void 0){if(k.dpr>=c)return null;let L=E;E=k.dpr,b(Math.min(c,E)),_.push(()=>{E=L,b(Math.min(p(),E))})}if(k.mirror){let L=i();if(!L)return null;let B=L.width;L.setSize(k.mirror,k.mirror),_.push(()=>L.setSize(B,B))}if(k.shadow){let L=r.shadow;r.shadow=Math.min(r.shadow||4096,k.shadow),_.push(()=>{r.shadow=L})}if(k.mirrorHalf){let L=r.mirrorHalf;r.mirrorHalf=!0,_.push(()=>{r.mirrorHalf=L})}if(k.shadowHold){let L=r.shadowHold;r.shadowHold=!0,_.push(()=>{r.shadowHold=L})}if(k.kuwHalf&&d.kuwHalf){let L=d.kuwHalf(!0);_.push(()=>d.kuwHalf(L))}if(k.samples!==void 0&&d.samples){let L=d.samples(k.samples);_.push(()=>d.samples(L))}if(k.bladeNear!==void 0&&d.bladeNear){let L=d.bladeNear(k.bladeNear);_.push(()=>d.bladeNear(L))}return v.applied.push(k),console.info("tier: "+JSON.stringify(k)+" (late frames)"),()=>{for(let L of _)L();v.applied.splice(v.applied.lastIndexOf(k),1),console.info("tier: back from "+JSON.stringify(k))}}let z=2e3,R=1e4;function A(k){return k.sort((_,L)=>_-L),k[Math.floor(k.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let k=[],_=0,L=performance.now(),B=C=>{let P=C-L;L=C,P>0&&P<200&&(k.push(P),_+=P),_>=z&&k.length>=30&&(v.period=Math.min(v.period,A(k)),k.length=0,_=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(B)};requestAnimationFrame(C=>{L=C,requestAnimationFrame(B)})}function H(k,_,L=20){if(k>=200||(v.dts.push(k),v.span+=k,v.span<z||v.dts.length<30))return;let B=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(B));let C=Math.max(1.5*v.period,L),P=0;for(let U of B)U>C&&P++;if(v.late=P/B.length,v.late>.2){if(v.calm=0,_-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let U=v.step++,X=T(v.ladder[U]);if(X){v.undo.push({i:U,undo:X}),v.lastDown=_;break}}return}v.calm=v.late<.02?v.calm+z:0;let F=v.undo[v.undo.length-1];v.calm<R||!F||(v.ups[F.i]||0)>=2||(v.undo.pop(),F.undo(),v.step=F.i,v.ups[F.i]=(v.ups[F.i]||0)+1,v.calm=0,v.lastStepUp=_)}return{memory:u,light:l,TIER:v,get dpr(){return c},fitDpr:y,applyDpr:b,tierApply:T,tierStep:H,wholeLadder:()=>{for(let k of v.ladder)T(k);v.step=v.ladder.length},requestResize:x,resizeForFrame:w,get resizePending(){return s}}}function $l(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function ah(e){let n=new Uint8Array(131072),o=30263;function r(f,p){let c=new Float32Array(f*p);for(let m=0;m<c.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,c[m]=o/4294967296-.5;return(m,y)=>{let v=m*f/256,E=y*p/256,S=Math.floor(v),b=Math.floor(E),g=v-S,s=E-b,x=w=>c[w*f+S]*(1-g)+c[w*f+(S+1)%f]*g;return x(b)*(1-s)+x((b+1)%p)*s}}let i=r(256,256),a=r(108,132),l=r(36,95),d=r(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let p=0;p<256;p++){let c=2*(f*256+p),m=l(p,f);n[c]=u(.54*i(p,f)+.67*a(p,f)+.38*m),n[c+1]=u(1.08*d(p,f)+.46*m)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var jl=8,Kl=12,m4=2;function p4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Kl))+1+Math.ceil((n*1.3+o/4)*r)):t}var Xl=(e,t=0)=>e+m4+2+t;function sh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new dt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),i=new yn,a=[],l=new _e,d=new _e,u=new Z,h=new Z,f=new Vt,p=new Vt,c=new Z,m=0,y=0,v=!1,E=!1,S=new _e,b=new _e;for(let g=0;n&&g<jl;g++){let s=new Ae(new Fo(2,2/Kl).translate(0,1-(2*g+1)/Kl,0),r);s.frustumCulled=!1,s.renderOrder=g,s.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},s.onAfterRender=()=>e.endQuery(o),i.add(s)}return{scene:i,get clear(){return m},line(g,s){if(!n)return s;if(v&&e.getQueryParameter(a[jl-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,m=0;!E&&m<jl&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;l.copy(S),d.copy(b),y=m?4:20}if(!m)return s;l.decompose(u,f,c),g.matrixWorld.decompose(h,p,c);let x=f.angleTo(p),w=u.distanceTo(h),M=.5*s*Math.abs(g.projectionMatrix.elements[5]);return x>.2||w>2||!d.equals(g.projectionMatrix)?(m=0,E=v,y=Math.min(y,4),s):p4(m,s,x,w,M)},ask(g){return!n||v||e.isContextLost()||y-- >0?!1:(v=!0,E=!1,S.copy(g.matrixWorld),b.copy(g.projectionMatrix),!0)}}}function ih({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Xn(2,2,{minFilter:nn,magFilter:nn,colorSpace:rn,samples:t});o.depthTexture=new mi(2,2),o.depthTexture.type=j1;let r=new yn,i=new J1(-1,1,1,-1,0,1),a=new dt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:ah(Be)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new He(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
          vec2 mid = clamp(vUv + (off[k] + .5 * r) * px, .5 * px, 1. - .5 * px);
          for (float i = 0.0; i <= 8.0; i += 1.0){
            if (i > r) break;
            for (float j = 0.0; j <= 8.0; j += 1.0){
              if (j > r) break;
              vec3 c = texture2D(tDiffuse, mid + (vec2(i, j) - .5 * r) * px).rgb;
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
      }`});r.add(new Ae(new Fo(2,2),a));let l=new dt({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),d=new yn;d.add(new Ae(new Fo(2,2),l));let u=sh(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function f(k,_,L){let B=e.autoClear;k.scissorTest=!1,e.setRenderTarget(k),e.clear(),k.scissor.set(0,0,k.width,Math.min(L,k.height)),k.scissorTest=!0,e.setRenderTarget(k),e.autoClear=!1,e.render(_,i),e.autoClear=B,k.scissorTest=!1}let p=n,c,m;function y(){let k=p?nn:gn,_={type:Kn,minFilter:k,magFilter:k,depthBuffer:!1,generateMipmaps:!1};c?.dispose(),m?.dispose(),c=new Xn(2,2,{..._,minFilter:gn,magFilter:gn}),m=new Xn(2,2,_)}y();let v=new dt({glslVersion:fc,uniforms:{tA:{value:null},uStep:{value:new He}},vertexShader:`varying vec2 vUv;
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
      }`}),E=new dt({glslVersion:fc,uniforms:{tA:{value:null},uStep:{value:new He}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),S=new yn,b=new yn;S.add(new Ae(new Fo(2,2),v)),b.add(new Ae(new Fo(2,2),E));let g=(()=>{let k=e.getContext();return!!(k.getExtension("EXT_color_buffer_float")||k.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function s(){let k=e.getPixelRatio(),_=Math.floor(innerWidth*k),L=Math.floor(innerHeight*k);o.setSize(_,L);let B=p?.5:1;c.setSize(Math.ceil(_*B),Math.ceil(L*B)),m.setSize(c.width,c.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(_,L)}s();let x=null,w=k=>{x=k};function M(k,_,L){a.uniforms.uNear.value=_.near,a.uniforms.uFar.value=_.far,e.setRenderTarget(o),e.render(k,_);let B=x?x(o,_):o.texture;a.uniforms.tDiffuse.value=B;let C=g&&!L.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,P=a.uniforms.uCel.value>.001?1:0,F=C&&!p&&!P&&L.skyline!==!1,U=F?u.line(_,o.height):o.height,X=h===2?U:o.height,re=X<o.height;if(M.line=X/o.height,C){let ae=v.uniforms;ae.tA.value=B,ae.uStep.value.set(1/o.width,0),re?f(c,S,Xl(X,3)):(e.setRenderTarget(c),e.render(S,i)),E.uniforms.tA.value=c.texture,E.uniforms.uStep.value.set(0,1/c.height),re?f(m,b,Xl(X)):(e.setRenderTarget(m),e.render(b,i)),a.uniforms.tBox.value=m.texture}let J=a.defines;(J.FAST!==+C||J.CEL!==P)&&(J.FAST=+C,J.CEL=P,a.needsUpdate=!0),e.setRenderTarget(null),U<o.height&&!h&&(h=1,e.compileAsync(d,i).then(()=>{h=2},()=>{}));let j=F&&u.ask(_);if(!re&&!j)return e.render(r,i);let Q=e.autoClear,oe=e.getPixelRatio();e.clear(),e.autoClear=!1,j&&e.render(u.scene,i),re&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(X+.5)/oe)),e.render(r,i),re&&(e.setScissor(0,(X+.5)/oe,o.width,o.height),e.render(d,i),e.setScissorTest(!1)),e.autoClear=Q}async function T(k,_,L=null,B=[]){let C=e.getRenderTarget(),P=k.fog;try{e.setRenderTarget(o);let F=L?e.compileAsync(z(L),_,k):e.compileAsync(k,_),U=null;try{k.fog=null,U=B.length&&e.compileAsync(z(B),_,k)}finally{k.fog=P}let X=g&&Promise.all([S,b].map(J=>e.compileAsync(J,i)));e.setRenderTarget(null),a.defines.FAST=+g;let re=e.compileAsync(r,i);await Promise.all([F,U,X,re])}finally{e.setRenderTarget(C)}}let z=k=>({traverse:_=>k.forEach(_),traverseVisible(){}});function R(k,_,L){let B=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(z([k]),L,_)}finally{e.setRenderTarget(B)}}function A(k){o.samples!==k&&(o.samples=k,o.dispose())}function H(k){p!==!!k&&(p=!!k,y(),s())}return{material:a,skyline:u,resize:s,render:M,setDay:w,prepare:T,prepareOne:R,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:c.width,h:c.height,bpp:16}],setSamples:A,setKuwaharaHalf:H,get kuwaharaHalf(){return p},get samples(){return o.samples},get target(){return o}}}function H0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ch(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),i=Math.hypot(o,r);return i<=8?1:1-H0(8,32,i)*(1-H0(.06,.16,(t.y-.02)/i))}function lh(e,t,n,o){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return n;let{width:a,height:l,data:d}=r,u=(t.x-i.x)*a/i.z-1,h=(t.z-i.y)*l/i.w-1;if(!(u>=-.5&&h>=-.5&&u<a-1&&h<l-1))return n;let f=Math.max(0,u),p=Math.max(0,h),c=Math.floor(f),m=Math.floor(p),y=f-c,v=p-m,E=4*(c+m*a)+3,S=E+4*a,b=d[E]+(d[E+4]-d[E])*y,g=d[S]+(d[S+4]-d[S])*y,s=8-(b+(g-b)*v)*(16/255),x=H0(2.9,6.3,s)*(1-H0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*x}var Is=class e extends Ae{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ui;let o=this,r=n.color!==void 0?new Oe(n.color):new Oe(8355711),i=n.textureWidth||512,a=n.textureHeight||512,l=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,h=new di,f=new Z,p=new Z,c=new Z,m=new _e,y=new Z(0,0,-1),v=new Tt,E=new Z,S=new Z,b=new Tt,g=new _e,s=new _e,x=this.camera,w=new Xn(i,a,{samples:u,type:Kn}),M=new _e;this.projectionInverse=M,n.soft&&(w.texture.generateMipmaps=!0,w.texture.minFilter=ci,w.depthTexture=new mi(i,a));let T=new dt({name:d.name!==void 0?d.name:"unspecified",uniforms:Q1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});T.uniforms.tDiffuse.value=w.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=g,this.material=T,this.onBeforeRender=function(z,R,A){if(o.holdAll&&!o.holdDirection||(p.setFromMatrixPosition(o.matrixWorld),c.setFromMatrixPosition(A.matrixWorld),m.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),E.subVectors(p,c),E.dot(f)>0))return;if(E.reflect(f).negate(),E.add(p),m.extractRotation(A.matrixWorld),y.set(0,0,-1),y.applyMatrix4(m),y.add(c),S.subVectors(p,y),S.reflect(f).negate(),S.add(p),x.position.copy(E),o.holdAll){x.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(s),g.multiply(x.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(x.up.set(0,1,0),x.up.applyMatrix4(m),x.up.reflect(f),x.lookAt(S),x.far=A.far,x.updateMatrixWorld(),x.projectionMatrix.copy(A.projectionMatrix),x.projectionMatrix.elements[8]*=-1,o.margin>1){let B=x.projectionMatrix.elements,C=o.margin;B[0]/=C,B[5]/=C,B[8]/=C,B[9]/=C}{let B=x.projectionMatrix.elements,C=B[14]/(B[10]-1),P=6e4;B[10]=-(P+C)/(P-C),B[14]=-2*P*C/(P-C)}s.copy(x.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(x.projectionMatrix),g.multiply(x.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(f,p),h.applyMatrix4(x.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=x.projectionMatrix;if(b.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],b.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],b.z=-1,b.w=(1+H.elements[10])/H.elements[14],v.multiplyScalar(2/v.dot(b)),H.elements[2]=v.x,H.elements[6]=v.y,H.elements[10]=v.z+1-l,H.elements[14]=v.w,o.holdTexture)return;M.copy(H).invert(),o.visible=!1;let D=z.getRenderTarget(),k=z.xr.enabled,_=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(w),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(R,x),z.xr.enabled=k,z.shadowMap.autoUpdate=_,z.setRenderTarget(D);let L=A.viewport;L!==void 0&&z.state.viewport(L),o.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),o.material.dispose()}}};Is.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function fh(e){let t=null,n=!1,o=!1,r=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,i=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),i=l+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function uh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function dh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:i,boatWaterline:a,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:h,MIRROR_KEEP:f,LOD:p,knobs:c,applyBladeLod:m,skip:y=[],leaf:v=null,holdFrame:E=null,lods:S=null}}){let b=new Is(new hi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});b.margin=o?1.12:1;{let _=e.getContext();!_.getExtension("EXT_color_buffer_float")&&!_.getExtension("EXT_color_buffer_half_float")&&(b.getRenderTarget().texture.type=li)}b.rotation.x=-Math.PI/2,b.position.set(14.5,.02,0);let g=b.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Z)},g.uniforms.uBoatCenter={value:new He},a.then(_=>{h4(_).forEach((L,B)=>g.uniforms.uBoatPlanes.value[B].set(...L)),g.uniforms.uBoatCenter.value.set(..._.center),g.uniforms.uBoatPointCount.value=_.polygon.length}).catch(_=>console.error(_));let s=b.getRenderTarget(),x=fh(e.getContext()),w=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:s.depthTexture},uMirrorProjInv:{value:b.projectionInverse},uMirrorRad:{value:new He(1,1)},uMirrorSize:{value:new He(s.width,s.height)},uSoft:{value:new He(.008,1)}}),g.uniforms.uSun=l;let M=Array.from({length:6},()=>new Tt(0,0,0,0));g.uniforms.uRip={value:M},g.uniforms.uGlitter={value:new Tt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:at.axis,uBoatHeave:at.heave,uBoatRoll:at.roll,uBoatPitch:at.pitch}),g.uniforms.uCamF={value:new He(0,-1)},g.uniforms.uVfov={value:Po.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:Zr.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let _ of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+_.toUpperCase()]:""});b.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:b.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=q1,g.blendSrcAlpha=G1,g.blendDstAlpha=V1),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*So.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${lo}
    ${u?`#define WATER_GROUND
`+Sn+wf:""}
    ${nd}
    ${Rf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ys}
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
    uniform float uAway;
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



      float solid = 0.0, z0 = 0.0;
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r; z0 = z;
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



      float ashore = 1.0 - smoothstep(60.0, 105.0, length(cameraPosition.xz - vec2(14.5, 0.0))), peach = 0.0;
      #if defined(LOOK_ROWS) && !defined(WDEV_NOSOFT)
      float cloudStrokes = 1.0;
      float laid = cloudStrokes * ashore * smoothstep(0.99995, 0.99999, z0) * (1.0 - smoothstep(16.0, 34.0, ang));
      if (laid > 0.0) {
        float lit = refl.r - refl.b + 0.6 * (dot(refl, vec3(0.299,0.587,0.114)) - 0.42);
        peach = laid * smoothstep(0.02, 0.20, lit + 0.24 * crest - 0.26 * trough + 0.30 * (n1 - 0.5) * v1)
              * mix(0.42, 1.0, clamp(1.7 * crest, 0.0, 1.0)) * (0.82 - 0.45 * smoothstep(4.0, 20.0, ang));
        refl = mix(refl, mix(vec3(0.27,0.43,0.52), vec3(0.86,0.665,0.560), peach), 0.85 * laid);
      }
      #endif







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
          const float BOX = ${(2*So.half).toFixed(1)};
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

      vec3 meltTo = vec3(0.600,0.570,0.540);



      if (ashore > 0.0) {
        float open = ashore * smoothstep(6.0, 95.0, d) * (1.0 - smoothstep(6.0, 16.0, ang));
        float wash1 = vnoise(vWorld.xz * vec2(0.0062, 0.0088) - wd * uTime * 0.004 + 5.3), wash2 = vnoise(vWorld.xz * vec2(0.019, 0.027) - wd * uTime * 0.011 + 1.9);
        float lay = (wash1 - 0.5) * VIS(150.0, depthPx) + (wash2 - 0.5) * 0.7 * VIS(48.0, depthPx);
        vec3 lake = mix(vec3(0.236,0.424,0.556), vec3(0.398,0.572,0.690), clamp(0.20 + 0.55 * smoothstep(250.0, 2200.0, d) + 0.75 * lay, 0.0, 1.0));
        col = mix(col, lake * (0.55 + 0.45 * dot(col, vec3(0.299,0.587,0.114)) / 0.47), 0.72 * open * (1.0 - 0.75 * peach));
        meltTo = mix(meltTo, vec3(0.478,0.610,0.692), 0.85 * ashore);
      }
      col = mix(col, meltTo, smoothstep(1400.0, 2500.0, d));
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
      col*=(1.-vec3(.31,.245,.17)*pierContact(vWorld.xz))*(1.-vec3(.28,.24,.18)*pierHollow(vWorld.xz));
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif
      if (inBoat) discard;
      col*=1.-vec3(.25,.18,.12)*hullShade;
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let _=b.onBeforeRender,L=new Xt,B=new _e,C=[];b.drawMirror=function(...F){if(c.noMirror)return;let U=c.mirrorHoldMode!=="texture";b.holdAll=z&&U,b.holdDirection=c.mirrorHoldMode==="direction",b.holdTexture=z&&!U;let X=()=>{_.apply(this,F);let Q=b.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(Q[0]/2,Q[5]/2),g.uniforms.uMirrorSize.value.set(s.width,s.height)};if(z){(!b.holdAll||b.holdDirection)&&X();return}R.copy(t.matrixWorld),A.copy(t.projectionMatrix),w=performance.now(),S&&S.mirror(),h.value=1;let re=i.lite.value;re&&c.mirrorPlain!==!1&&(i.lite.value=2);let J=f.value;c.mirrorKeep===void 0&&(f.value=lh(u,t.position,J,o));let j=c.mirrorKeep===void 0?ch(u,t.position):0;m(t,f.value,p.value>=.5,c.lodRangeOff,!0,j),v&&v.mirror();for(let Q of y)C.push(Q.visible),Q.visible=!1;try{X()}finally{h.value=0,i.lite.value=re,f.value=J;for(let Q=y.length-1;Q>=0;Q--)y[Q].visible=C.pop();v&&v.main(),S&&S.main(),m(t,1,p.value>=.5,c.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(F,U,X){P&&P.apply(this,arguments),!(X!==t||!b.visible)&&(B.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),L.setFromProjectionMatrix(B),(!b.frustumCulled||L.intersectsObject(b))&&b.drawMirror(F,U,X))},b.onBeforeRender=function(F,U,X){X===t&&x.begin(performance.now())},b.onAfterRender=function(F,U,X){X===t&&x.end()}}b.renderOrder=1,n.add(b);let T=new Z,z=!1,R=new _e,A=new _e,H=()=>c.mirrorHold!==void 0&&c.mirrorHold!==null?!!c.mirrorHold:(c.mirrorHalf!==void 0?c.mirrorHalf:o)&&!c.mirrorEveryFrame&&!!(E?E():(D++&1)===1),D=0;function k(_,L,B=!1,C=null){let P=C?Math.hypot(_.position.x-C.x,_.position.z-C.z):1/0,F=B?0:Po.smoothstep(P,3.2,6.4);L.value=b.position.y=.02+F*(Tf(g.uniforms.uTime.value)-.02),b.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(b.matrixWorld).invert(),_.updateWorldMatrix(!0,!1);let U=R.equals(_.matrixWorld)&&A.equals(_.projectionMatrix),X=x.update(U),re=performance.now()-w;c.mirrorHold!=null||c.mirrorEveryFrame||c.mirrorHalf===!1?z=H()&&(c.mirrorHold!=null||U):z=uh(U,X,re,o,H()),!(z&&c.mirrorHoldMode!=="texture")&&(_.getWorldDirection(T),b.material.uniforms.uCamPitch.value=Math.min(Math.max(-T.y,0),1),b.material.uniforms.uVfov.value=Po.degToRad(_.fov),T.y=0,T.lengthSq()>1e-6&&(T.normalize(),b.material.uniforms.uCamF.value.set(T.x,T.z)))}return{mesh:b,updateCamera:k,ripples:M}}function h4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[i,a]=e[(r+1)%e.length],l=Math.hypot(i-n,a-o);if(!l)return[0,0,1];let d=(a-o)/l,u=(n-i)/l;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var B0=.008333333333333333,Yl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function mh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function hh(){return{remainder:0,trunk:mh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>mh(.53+.3*Yl(t),.3+.12*Yl(t+9),.95+.35*Yl(t+3),2.2))}}function ph(e,t,n,o){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function vh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=B0;)ph(e.trunk,n,null,B0),e.branches.forEach((r,i)=>ph(r,o[i],e.trunk.a,B0)),e.remainder-=B0}var qs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function xh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new He,bbox:null,dynamics:hh(),uTrunk:{value:new He},uBranch:{value:Array.from({length:6},()=>new He)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new He},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(p,c)=>{let m=c*2.39996323;return u.at(this.cx+Math.cos(m)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(m)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});vh(this.dynamics,d,h,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((p,c)=>p.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:qs.centers.map(d=>new Z(d[0],d[1],d[2]))},radii:{value:qs.radii.map(d=>new Z(...d))},right:{value:new Z(...qs.right)},depth:{value:new Z(...qs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function i(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),h=d.image.width,f=d.image.height,p=document.createElement("canvas");p.width=h,p.height=f;let c=p.getContext("2d",{willReadFrequently:!0});c.drawImage(d.image,0,0);let m=c.getImageData(0,0,h,f),y=m.data,v=h*f,E=new Float32Array(v),S=0,b=0,g=0,s=0;for(let z=0;z<v;z++){let R=y[z*4],A=y[z*4+1],H=y[z*4+2],D=(Math.max(R,A,H)-Math.min(R,A,H))/255,k=Math.min(Math.max((D-.05)/.07,0),1),_=k*k*(3-2*k);E[z]=_,_>.95&&(S+=R,b+=A,g+=H,s++)}let x=S/Math.max(s,1),w=b/Math.max(s,1),M=g/Math.max(s,1),T=228;for(let z=0;z<v;z++){let R=E[z],A=z*4;if(R<.5)y[A]=x,y[A+1]=w,y[A+2]=M;else if(R<1)for(let H=0;H<3;H++)y[A+H]=Math.min(255,Math.max(0,(y[A+H]-(1-R)*T)/R));y[A+3]=Math.round(R*255)}c.putImageData(m,0,0),d.image=p,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${s} leaf texels of ${v}, backdrop -> (${x|0},${w|0},${M|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:i,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function gh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:i}){let a=new Ro,l={base:new Z(-.84,-.242,-.485).normalize(),light:null,t:.5};{let p=new uf("#ffedd2",.55);p.castShadow=!0,p.shadow.mapSize.set(4096,4096);let c=p.shadow.camera;c.left=-So.half,c.right=So.half,c.top=So.half,c.bottom=-So.half,c.near=So.near,c.far=So.far,p.shadow.bias=-8e-5,p.shadow.normalBias=.055;let m=new Xr;m.position.set(8,2,0),a.add(m),p.target=m,a.add(p),a.add(new ff("#f4f2e8","#aeb492",.45)),l.light=p,d(.5)}function d(p){l.t=p;let c=(p-.5)*Math.PI*.85,m=l.base.clone().applyAxisAngle(new Z(0,1,0),c);t.value.copy(m).negate(),l.light.position.copy(m.multiplyScalar(-420)).add(l.light.target.position)}function u(p){n.value=p?1:0,o.value=p?1:0,p?e.add(a):e.remove(a)}function h(){if(!l.light)return;let p=i.shadow||4096;if(p!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(p,p),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let c=4096/p;l.light.shadow.bias=-8e-5*c,l.light.shadow.normalBias=.055*c}}function f(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=a.parent===e&&l.light.shadow.map?r.strength??1:0)}return{SUN:l,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:f}}var x4=-4,yh=.02,C0=1.15,Zl=new _e,P0=new Z,wh=Array.from({length:5},()=>new di);function g4(e){let t=Zl.copy(e.projectionMatrix).elements;t[0]/=C0,t[5]/=C0,t[8]/=C0,t[9]/=C0,Zl.multiply(e.matrixWorldInverse);let n=Zl.elements;[[0,1],[0,-1],[1,1],[1,-1],[2,1]].forEach(([o,r],i)=>wh[i].setComponents(n[3]+r*n[o],n[7]+r*n[4+o],n[11]+r*n[8+o],n[15]+r*n[12+o]).normalize())}function y4(e,t,n){if(n.y>-.05)return!0;P0.copy(e).addScaledVector(n,Math.max(0,(e.y+t-x4)/-n.y));for(let o of[1,-1]){let r=!1,i=o*e.y+(o<0?2*yh:0),a=o*P0.y+(o<0?2*yh:0);for(let{normal:l,constant:d}of wh)if(l.x*e.x+l.y*i+l.z*e.z+d<-t&&l.x*P0.x+l.y*a+l.z*P0.z+d<-t){r=!0;break}if(!r)return!0}return!1}var F0=e=>e.userData.castIndex||e.geometry.index;function bh({renderer:e,light:t,knobs:n,on:o=null}){let r=e.shadowMap,i=r.render,a=e.getContext(),l=new Ro,d=new WeakSet,u=new WeakMap,h=[],f=[],p=[],c=[],m=[],y=[],v=null,E=!0,S=[],b=new Map,g=new Set,s=new Z,x=new ao,w=new Z,M=new _e,T=new Z,z=!0,R=null,A=2,H=.1,D=3;function k(K,G,N,I,V=!1){let O=K.geometry;if(!O||K.isInstancedMesh||K.isBatchedMesh||K.isSkinnedMesh||K.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!G.camera.isOrthographicCamera))return null;x.copy(O.boundingSphere).applyMatrix4(K.matrixWorld);let W=G.camera,Y=N*W.zoom/(W.right-W.left),ne=I*W.zoom/(W.top-W.bottom),ie=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,ce=ie||V&&!K.customDepthMaterial?.52:A+H*x.radius,xe,te;if((ie||V)&&O.boundingBox&&!O.boundingBox.isEmpty()){M.multiplyMatrices(G.matrix,K.matrixWorld);let ge=M.elements;O.boundingBox.getCenter(w).applyMatrix4(M),O.boundingBox.getSize(T).multiplyScalar(.5),xe=(Math.abs(ge[0])*T.x+Math.abs(ge[4])*T.y+Math.abs(ge[8])*T.z)*N+ce*Y,te=(Math.abs(ge[1])*T.x+Math.abs(ge[5])*T.y+Math.abs(ge[9])*T.z)*I+ce*ne}else w.copy(x.center).applyMatrix4(G.matrix),xe=(x.radius+ce)*Y,te=(x.radius+ce)*ne;let le=Math.max(0,Math.floor(w.x*N-xe)-D),pe=Math.min(N,Math.ceil(w.x*N+xe)+D),ue=Math.max(0,Math.floor(w.y*I-te)-D),ve=Math.min(I,Math.ceil(w.y*I+te)+D);return isFinite(le+ue+pe+ve)?pe>le&&ve>ue?[le,ue,pe,ve]:[0,0,0,0]:null}let _=(K,G)=>!!k(K,G,1,1)&&!y4(x.center,x.radius*(1+H)+A,s),L=K=>(K[2]-K[0])*(K[3]-K[1]);function B(K,G){K[0]=Math.min(K[0],G[0]),K[1]=Math.min(K[1],G[1]),K[2]=Math.max(K[2],G[2]),K[3]=Math.max(K[3],G[3])}function C(K,G){if(!S.length)return 0;if(S.length===1)return L(S[0])/(K*G);let N=S[0].slice(),I=0;for(let V of S)B(N,V),I+=L(V);return S.length>1&&L(N)<=I&&(S.length=1,S[0]=N,I=L(N)),I/(K*G)}let P={builds:0,away:0,bare:!1,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},F=()=>{},U=K=>!!(K.userData.shadowDynamic||K.customDepthMaterial&&!K.userData.shadowStatic||K.isSkinnedMesh||K.morphTargetInfluences||d.has(K)),X=K=>{m.push(K,K.visible,K.side,K.shadowSide,K.alphaTest,K.map,K.alphaMap)};function re(K){h.length=f.length=c.length=m.length=0;let G=t.shadow;m.push(G.mapSize.x,G.mapSize.y);for(let N of G.matrix.elements)m.push(N);K.traverseVisible(N=>{if(!N.castShadow||!(N.isMesh||N.isLine||N.isPoints))return;let I=u.get(N);if(I&&!d.has(N)&&!N.matrixWorld.equals(I.matrix)&&d.add(N),U(N)){c.push(N);return}h.push(N);let V=N.geometry;I&&I.index!==F0(N)&&f.push(N),m.push(N,V,V.drawRange.start,V.drawRange.count,N.frustumCulled,N.customDepthMaterial),Array.isArray(N.material)?N.material.forEach(X):X(N.material)}),P.staticCasters=h.length,P.dynamicCasters=c.length}let J=K=>K.isMesh&&!K.isInstancedMesh&&!K.isBatchedMesh&&!Array.isArray(K.material)&&!K.material.displacementMap&&(!K.customDepthMaterial||K.customDepthMaterial.userData.warped);function j(K,G,N){let I=null;for(let V of f){let O=V.userData.lod,W=u.get(V).index,Y=F0(V);if(!J(V)||!O||!O.far||!(W===O.far&&Y===O.near||W===O.near&&Y===O.far))return null;let ne=k(V,K,G,N,!0);if(!ne||!L(ne))return null;I?B(I,ne):I=ne}return I&&L(I)<.5*G*N?I:null}let Q=()=>{if(m.length!==y.length)return!0;for(let K=0;K<m.length;K++)if(m[K]!==y[K])return!0;return!1},oe=(K,G)=>{let N=new Xn(K,G,{minFilter:gn,magFilter:gn});return N.texture.name="sun.shadowCache",N},ae=(K,G)=>{let N=e.info.render,I=N.triangles,V=N.calls;K(),G.tris=N.triangles-I,G.calls=N.calls-V};return r.render=function(K,G,N){let I=n.shadowCache===!1||this.type===N1;if(I&&v&&(v.dispose(),v=null,y.length=0),I||!this.enabled||!this.autoUpdate&&!this.needsUpdate||K.length!==1||K[0]!==t)return i.call(this,K,G,N);let V=t.shadow,O=V.mapSize.x,W=V.mapSize.y,Y=e.getRenderTarget(),ne=e.getActiveCubeFace(),ie=e.getActiveMipmapLevel();if(V.map||(V.map=oe(O,W),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!v||v.width!==O||v.height!==W)&&(v&&v.dispose(),v=oe(O,W),E=!0,P.reason="size"),o&&o.value<.01&&V.map&&R===V.map&&n.shadowRest!==!1){P.away=1,P.rests=!0,P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}if(P.rests=!1,re(G),Q()&&(E=!0,P.reason=P.reason||"casters"),g.clear(),P.bare=!1,N?.isPerspectiveCamera&&n.shadowSight!==!1&&!n.shadowHold&&n.shadowEveryFrame!==!1){g4(N),V.camera.getWorldDirection(s);for(let ve of c)_(ve,V)&&g.add(ve);let ue=g.size===c.length;for(let ve=0;ue&&ve<h.length;ve++)ue=_(h[ve],V);P.bare=ue,ue&&o&&(o.value=0)}S.length=0;for(let[ue,ve]of b)g.has(ue)||(S.push(ve),b.delete(ue));if(E||f.length){let ue=E||n.shadowPartial===!1?null:j(V,O,W);if(ue){let[ge,Ee,Me,Le]=ue;v.scissor.set(ge,Ee,Me-ge,Le-Ee),v.scissorTest=!0;for(let Ne of h){let ot=J(Ne)&&k(Ne,V,O,W,!0);ot&&(ot[0]>=Me||ot[1]>=Le||ot[2]<=ge||ot[3]<=Ee)&&p.push(Ne)}}let ve=V.map;V.map=v;for(let ge of c)ge.castShadow=!1;for(let ge of p)ge.castShadow=!1;try{this.needsUpdate=!0,ae(()=>i.call(this,K,G,N),P.build)}finally{for(let ge of c)ge.castShadow=!0;for(let ge of p)ge.castShadow=!0;p.length=0,V.map=ve,v.scissorTest=!1}for(let ge of h){let Ee=u.get(ge);Ee?(Ee.matrix.copy(ge.matrixWorld),Ee.index=F0(ge)):u.set(ge,{matrix:ge.matrixWorld.clone(),index:F0(ge)})}y.length=0;for(let ge of m)y.push(ge);E=!1,P.builds++,P.builtAt=performance.now(),P.lastReason=P.reason||"indices",P.reason="",ue?S.push(ue):z=!0}let ce=z||n.shadowPartial===!1||V.map!==R?1:C(O,W),xe=ce>.5;if(R=V.map,P.copied=xe?1:ce,xe&&b.clear(),P.away=g.size,g.size){let ue=0;for(let ve of c)g.has(ve)||(c[ue++]=ve);c.length=ue}if(!c.length&&!S.length&&!xe){P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}e.setRenderTarget(V.map);let te=e.properties,le=e.state;if(le.setScissorTest(!1),le.bindFramebuffer(a.READ_FRAMEBUFFER,te.get(v).__webglFramebuffer),le.bindFramebuffer(a.DRAW_FRAMEBUFFER,te.get(V.map).__webglFramebuffer),xe)a.blitFramebuffer(0,0,O,W,0,0,O,W,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let ue of S)a.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);le.bindFramebuffer(a.READ_FRAMEBUFFER,null),le.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),z=!1;for(let ue of c){let ve=k(ue,V,O,W);if(!ve){z=!0;break}L(ve)&&b.set(ue,ve)}l.children=c;let pe=e.clear;e.clear=F;try{this.needsUpdate=!0,ae(()=>i.call(this,K,l,N),P.frame)}finally{e.clear=pe,l.children=[]}e.setRenderTarget(Y,ne,ie),this.needsUpdate=!1},{stats:P,invalidate:(K="invalidate")=>{E=!0,P.reason=K},get cache(){return v}}}function Sh(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,i=r[0]/o[0],a=r[4]/o[5];if(!(-r[8]+i*o[8]+a*o[9]>Math.abs(i)+Math.abs(a)))return!1;let d=0;for(let h of n.uBranch.value)d=Math.max(d,h.length());let u=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+u}var w4=18/36;function W0(e){return 2*Math.atan(w4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(W0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Ql=-.135;function b4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Ql+t*(-.2068-Ql))*n}var Mh=.122,w7={w:3840,h:1600,ax:3840*(.5-Ql),ay:1600*(.5+Mh)};function Eh({canvas:e}){let t=new ui(W0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Mh,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,b4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new Z(3,4.45,120),i=new Z(8,4.45,0);t.position.copy(r);let a=null,l=null,d={target:i.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>l||=import("./OrbitControls-6KGTPVU4.js").then(({OrbitControls:S})=>{let b=new S(t,e);b.target=d.target,b.enableDamping=!0,b.dampingFactor=.06,b.minDistance=6,b.maxDistance=320,b.maxPolarAngle=Math.PI*.495,b.enabled=!h.on,a=b}),h=null,f=()=>{};function p(S){h=S.FLY,f=()=>S.syncFromCamera()}function c(S,b,g,s,x,w){return t.position.set(S,b,g),t.lookAt(s,x,w),f(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function m(S){if(h.on=S==="fly",h.on)d.update(),f(),a&&(a.enabled=!1);else{let g=new Z;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):u().catch(s=>{l=null,console.error("the orbit camera did not load",s)})}let b=document.getElementById("c-cam");b&&b.value!==S&&(b.value=S)}function y(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=W0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,f();let S=document.getElementById("c-cam");S&&(S.value="fly")}let v=1.33;function E(){y(),t.position.lerpVectors(i,r,v),d.target.copy(i)}return{camera:t,controls:d,heroFov:W0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:v,LOOKAT:c,setCamMode:m,restoreHero:y,restoreDefault:E,bindFly:p}}var fo=.008333333333333333,S4=fo*fo,Jl=Math.exp(-.7*fo),M4=28,Gs=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let i=[];this.accumulator=0,this.time=0;let a=(u,h,f)=>{let p=Math.hypot(...[0,1,2].map(c=>o[u*3+c]-o[h*3+c]));i.push({a:u,b:h,length:p,compliance:f})};for(let u=0;u<n;u++)for(let h=0;h<t;h++){let f=u*t+h;h+1<t&&a(f,f+1,1e-8),u+1<n&&a(f,f+t,1e-8),h+1<t&&u+1<n&&(a(f,f+t+1,5e-8),a(f+1,f+t,5e-8)),h+2<t&&a(f,f+2,2e-4),u+2<n&&a(f,f+2*t,2e-4)}let l=i.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/S4,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=i.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=r[0],f=1/0;for(let p of r){let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[p*3+m]));c<f&&(f=c,h=p)}this.tetherPin[u]=h*3,this.tetherLength[u]=f*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=fo;)this.substep(n,o),this.accumulator-=fo}substep(t,n){let{x:o,previous:r,velocity:i,inv:a,rest:l,nx:d,ny:u}=this,h=a.length;r.set(o),this.time+=fo;let f=this.time*2.6,p=this.time*4.3;for(let x=0,w=0,M=0;x<h;x++,++M===d&&(M=0,w++)){let T=x*3;if(!a[x]){o[T]=l[T],o[T+1]=l[T+1],o[T+2]=l[T+2],i[T]=i[T+1]=i[T+2]=0;continue}let z=M>0?T-3:T,R=M+1<d?T+3:T,A=w>0?T-3*d:T,H=w+1<u?T+3*d:T,D=r[R]-r[z],k=r[R+1]-r[z+1],_=r[R+2]-r[z+2],L=r[H]-r[A],B=r[H+1]-r[A+1],C=r[H+2]-r[A+2],P=k*C-_*B,F=_*L-D*C,U=D*B-k*L,X=Math.sqrt(P*P+F*F+U*U)||1;P/=X,F/=X,U/=X;let re=t(r[T],r[T+1],r[T+2]),J=re[0],j=re[1],Q=J-i[T],oe=-i[T+1],ae=j-i[T+2],ee=Q*P+oe*F+ae*U,K=Math.sqrt(J*J+j*j),G=Math.max(0,Math.min(1,(3.5-K)/1.5)),N=1+3*G*G*(3-2*G),I=l[T]*.72+l[T+2]*.61,V=G*Math.min(1.3,K*1.35)*(.72*Math.sin(f+I+l[T+1]*.65)+.28*Math.sin(p+I*1.7-l[T+1]*1.2)),O=ee+V,W=Math.max(-28,Math.min(28,1.05*N*O*Math.abs(O))),Y=(.06+.18*Math.min(10,Math.sqrt(Q*Q+oe*oe+ae*ae)))*(1+1.8*G);i[T]=(i[T]+(W*P+Y*(Q-ee*P))*fo)*Jl,i[T+1]=(i[T+1]+(W*F+Y*(oe-ee*F)-9.81)*fo)*Jl,i[T+2]=(i[T+2]+(W*U+Y*(ae-ee*U))*fo)*Jl,o[T]+=i[T]*fo,o[T+1]+=i[T+1]*fo,o[T+2]+=i[T+2]*fo}let{ends:c,give:m,length:y,alpha:v,lambda:E,share:S,tetherPin:b,tetherLength:g}=this,s=y.length;E.fill(0);for(let x=0;x<M4;x++){for(let w=0;w<s;w++){let M=c[w*2],T=c[w*2+1],z=o[T]-o[M],R=o[T+1]-o[M+1],A=o[T+2]-o[M+2],H=Math.sqrt(z*z+R*R+A*A)||1e-9,D=(y[w]-H-v[w]*E[w])*S[w];E[w]+=D;let k=D/H,_=m[w*2]*k,L=m[w*2+1]*k;o[M]-=_*z,o[M+1]-=_*R,o[M+2]-=_*A,o[T]+=L*z,o[T+1]+=L*R,o[T+2]+=L*A}for(let w=0;w<h;w++)if(a[w]){let M=w*3,T=b[w],z=g[w],R=o[M]-l[T],A=o[M+1]-l[T+1],H=o[M+2]-l[T+2],D=R*R+A*A+H*H;if(D>z*z){let k=z/Math.sqrt(D);o[M]=l[T]+R*k,o[M+1]=l[T+1]+A*k,o[M+2]=l[T+2]+H*k}o[M+1]<n&&(o[M+1]=n)}}for(let x=0;x<h;x++)if(a[x]){let w=x*3;i[w]=(o[w]-r[w])/fo,i[w+1]=(o[w+1]-r[w+1])/fo,i[w+2]=(o[w+2]-r[w+2])/fo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function zh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),E4(e)}function E4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new _e).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new et().setFromObject(e)}function Th(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let i=0;i<t.length;i+=3){let[a,l,d]=[t[i]*3,t[i+1]*3,t[i+2]*3],u=(f,p,c)=>e[f+c]-e[p+c],h=[0,1,2].map(f=>{let p=(f+1)%3,c=(f+2)%3;return u(d,l,p)*u(a,l,c)-u(d,l,c)*u(a,l,p)});for(let f of[a,l,d])for(let p=0;p<3;p++)r[f+p]+=h[p]}for(let i=0;i<r.length;i+=3){let a=1/(Math.hypot(r[i],r[i+1],r[i+2])||1);r[i]*=a,r[i+1]*=a,r[i+2]*=a}for(let i=0;i<e.length/3;i++){let a=Math.round(e[i*3]*2e4)+","+Math.round(e[i*3+1]*2e4)+","+Math.round(e[i*3+2]*2e4),l=n.get(a);if(!l){n.set(a,[[i]]);continue}let d=l.find(([u])=>r[u*3]*r[i*3]+r[u*3+1]*r[i*3+1]+r[u*3+2]*r[i*3+2]>.15);d?d.push(i):l.push([i])}for(let i of n.values())for(let a of i)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function kh(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,i=0,a=n+1+t[n];for(let d=n+1;d<a;d++){let u=t[d]*3;o+=e[u],r+=e[u+1],i+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+i*i)||1);o*=l,r*=l,i*=l;for(let d=n+1;d<a;d++){let u=t[d]*3;e[u]=o,e[u+1]=r,e[u+2]=i}}}function z4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),i=new Float64Array(r.length),a=new Float64Array(o.length);for(let l=0;l<o.length;l++){let d=n[l];o[l]=d.id,a[l]=d.blend,r.set(d.keys,l*4),i.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:i,blend:a}})}var T4=1/30;function Rh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let i=this.bind(o),a=performance.now();for(;!i.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,i=r.attributes.position,a=Float32Array.from(i.array),l=i.count;o.updateWorldMatrix(!0,!1);for(let k=0;k<l;k++)a[k*3+1]=-i.getZ(k),a[k*3+2]=i.getY(k);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),h=new e.Vector3(u.z,0,-u.x),f=k=>.208+.12*k*k,p=new Uint8Array(l),c=Int32Array.from({length:l},(k,_)=>_),m=k=>{for(;c[k]!==k;)c[k]=c[c[k]],k=c[k];return k},y=(k,_)=>{p[k]&&p[_]&&(c[m(k)]=m(_))},v=new Map;for(let k=0;k<l;k++){k%2048||(yield);let _=a[k*3],L=a[k*3+2];if(p[k]=Math.abs(_)<.858&&L<f(_)-.012,!p[k])continue;let B=_>.704?1:0,C=Math.round(_*1e4),P=Math.round(a[k*3+1]*1e4),F=Math.round(L*1e4),U=Math.abs(C)<5e4&&Math.abs(P)<5e4&&Math.abs(F)<5e4?(((C+5e4)*100001+(P+5e4))*100001+(F+5e4))*2+B:`${C},${P},${F},${B}`;v.has(U)?y(k,v.get(U)):v.set(U,k)}let E=r.index?.array||Uint32Array.from({length:l},(k,_)=>_);for(let k=0;k<E.length;k+=3)for(let _=0;_<3;_++){!_&&!(k%6144)&&(yield);let L=E[k+_],B=E[k+(_+1)%3];a[L*3]>.704==a[B*3]>.704&&y(L,B)}let S=new Map;for(let k=0;k<l;k++){if(k%4096||(yield),!p[k])continue;let _=m(k);S.has(_)||S.set(_,[]),S.get(_).push(k)}let b=[...S.values()].filter(k=>k.length>150),g=.004,s=.003,x=new Map,w=new Uint8Array(l),M=(k,_,L)=>Math.abs(k)<5e4&&Math.abs(_)<5e4&&Math.abs(L)<5e4?((k+5e4)*100001+(_+5e4))*100001+(L+5e4):`${k},${_},${L}`,T=0;for(let k=0;k<b.length;k++)for(let _ of b[k]){T++%1024||(yield),w[_]=1;let L=M(Math.floor(a[_*3]/g),Math.floor(a[_*3+1]/g),Math.floor(a[_*3+2]/g));x.has(L)||x.set(L,[]),x.get(L).push({id:_,garment:k})}for(let k=0;k<l;k++)if(p[k]&&!w[k]){T++%384||(yield);let _=a[k*3],L=a[k*3+1],B=a[k*3+2],C=Math.floor(_/g),P=Math.floor(L/g),F=Math.floor(B/g),U=-1,X=s*s;for(let re=-1;re<=1;re++)for(let J=-1;J<=1;J++)for(let j=-1;j<=1;j++)for(let Q of x.get(M(C+re,P+J,F+j))||[]){let oe=Q.id*3,ae=_-a[oe],ee=L-a[oe+1],K=B-a[oe+2],G=ae*ae+ee*ee+K*K;G<X&&(X=G,U=Q.garment)}U>=0&&b[U].push(k)}yield,zh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let z=new Int8Array(l).fill(-1);b.forEach((k,_)=>{for(let L of k)z[L]=_});let R=this.line=Gu(r,k=>z[k]>=0);r.index&&r.setIndex(R.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let k of b){let _=1/0,L=-1/0,B=1/0;for(let Q of k)_=Math.min(_,a[Q*3]),L=Math.max(L,a[Q*3]),B=Math.min(B,a[Q*3+2]);let C=d.getMaxScaleOnAxis(),P=(L-_)*C,F=Math.max(5,Math.ceil(P/.09)+1),U=Math.max(5,Math.ceil((f((_+L)/2)-B)*C/.09)+1),X=[],re=new e.Vector3;for(let Q=0;Q<U;Q++)for(let oe=0;oe<F;oe++){let ae=_+(L-_)*oe/(F-1),ee=Q/(U-1);re.set(ae,0,f(ae)+(B-f(ae))*ee).applyMatrix4(d),X.push(...re.toArray())}let J=new Gs({nx:F,ny:U,positions:X,pins:[0,F-1]}),j=[];for(let Q of k){T++%1024||(yield);let oe=a[Q*3],ae=a[Q*3+2],ee=Math.max(0,Math.min(F-1.00001,(oe-_)/(L-_)*(F-1))),K=Math.max(0,Math.min(U-1.00001,(f(oe)-ae)/(f(oe)-B)*(U-1))),G=Math.floor(ee),N=Math.floor(K),I=ee-G,V=K-N,O=[N*F+G,N*F+G+1,(N+1)*F+G,(N+1)*F+G+1],W=[(1-I)*(1-V),I*(1-V),(1-I)*V,I*V],Y=(f(oe)-ae)*C,ne=Math.min(1,Math.max(0,(Y-.03)/.09));j.push({id:Q,keys:O,weights:W,blend:ne})}this.garments.push({patch:J,binding:j,normal:h}),A.push({ids:k,w:(L-_)*C,x:(_+L)/2,at:Q=>[(a[Q*3]-_)*C,(f(a[Q*3])-a[Q*3+2])*C]})}yield;let H=Fu(l,A.sort((k,_)=>k.x-_.x),r.index?.array),D=A.map(k=>{let _=Math.ceil(k.w*100)+1,L=new Float64Array(_),B=new Uint16Array(_);for(let C of k.ids)if(H[C*4+1]<900){let F=Math.min(_-1,Math.floor(H[C*4]/100));L[F]+=H[C*4+2],B[F]++}return C=>{let P=C*100-.5,F=Math.floor(P),U=X=>{for(let re=0;re<9;re++)for(let J of[X-re,X+re])if(J>=0&&J<_&&B[J])return L[J]/B[J];return 0};return U(F)+(U(F+1)-U(F))*(P-F)}});for(let k of R.strays){let _=-1,L=null,B=.1;A.forEach((C,P)=>{let F=C.at(k),U=Math.max(-F[0],F[0]-C.w,0);(U<B||U===B&&_>=0&&C.w<A[_].w)&&(B=U,_=P,L=[Math.min(C.w,Math.max(0,F[0])),Math.max(0,F[1])])}),_>=0&&(H[k*4]=L[0]*1e4,H[k*4+1]=L[1]*1e4,H[k*4+2]=D[_](L[0]),H[k*4+3]=_+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((k,_)=>k+_.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let i=this.mesh.geometry,a=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(h,f)=>f);r.onmessage=h=>{let f=h.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let p=new Float32Array(f.data),c=p.length,m=this.from;if(!this.to)this.from=p.slice();else if(this.alpha===1)this.from=this.to;else{let E=this.from,S=this.to,b=this.alpha;for(let g=0;g<c;g++)E[g]+=(S[g]-E[g])*b;m=S}let y=performance.now(),v=this.lastResultAt?(y-this.lastResultAt)/1e3:0;this.lastResultAt=y,this.to=p,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(v,.25),.001),this.buffer=m?m.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=z4(this),u=[a.buffer,l.buffer];for(let h of d)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:l,index:a,garments:d,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,T4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let l=this.from,d=this.to,u=this.alpha,h=this.position.array,f=this.normal.array,p=this.affected;for(let c=0;c<p.length;c++){let m=p[c]*3,y=c*6;h[m]=l[y]+(d[y]-l[y])*u,h[m+1]=l[y+1]+(d[y+1]-l[y+1])*u,h[m+2]=l[y+2]+(d[y+2]-l[y+2])*u;let v=l[y+3]+(d[y+3]-l[y+3])*u,E=l[y+4]+(d[y+4]-l[y+4])*u,S=l[y+5]+(d[y+5]-l[y+5])*u,b=Math.sqrt(v*v+E*E+S*S)||1;f[m]=v/b,f[m+1]=E/b,f[m+2]=S/b}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,i=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(o,t);for(let{id:d,keys:u,weights:h,blend:f}of l)for(let p=0;p<3;p++){let c=0;for(let m=0;m<4;m++)c+=(a.x[u[m]*3+p]-a.rest[u[m]*3+p])*h[m];r[d*3+p]=this.rest[d*3+p]+c*f,i[d*3+p]=this.restNormal[d*3+p]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),kh(this.normal.array,this.joined||=Th(this.rest,this.mesh.geometry.index.array))}}}function _h({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Z(.9207,.3903,0)}},i=e;function a(g,s){let x=Math.sin(g*127.1+s*311.7)*43758.5453;return x-Math.floor(x)}let l=new Float64Array(256*6).fill(NaN);function d(g,s,x){l[g]=s,l[g+1]=x,l[g+2]=a(s,x),l[g+3]=a(s+1,x),l[g+4]=a(s,x+1),l[g+5]=a(s+1,x+1)}function u(g,s){let x=((s&15)*16+(g&15))*6;return(l[x]!==g||l[x+1]!==s)&&d(x,g,s),x+2}function h(g,s){let x=Math.floor(g),w=Math.floor(s),M=g-x,T=s-w;M=M*M*(3-2*M),T=T*T*(3-2*T);let z=u(x,w),R=l[z],A=l[z+1],H=l[z+2],D=l[z+3];return(R*(1-M)+A*M)*(1-T)+(H*(1-M)+D*M)*T}let f=new Float64Array(8),p=(g,s)=>{f[g]=l[s],f[g+1]=l[s+1],f[g+2]=l[s+2],f[g+3]=l[s+3]},c=Ka.toHalfFloat;function m(){let g=0,s=0;for(;g===0;)g=Math.random();for(;s===0;)s=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*s)}let y={x:NaN,y:NaN,z:NaN},v={dir:new He(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let x=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+x*Math.sqrt(g)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,s,x,w){return y.x=g,y.y=s,y.z=x,this.atPoint(y,w)},atPoint({x:g,y:s,z:x},w){let M=this.dir,T=g*M.x+x*M.y-this.adv,z=-g*M.y+x*M.x,R=h(T*.04,z*.1),A=h(T*.17+7.3,z*.24-3.1),H=.45+1*R+.35*(A-.5),D=.55+.45*Math.min(Math.max((s-i+.4)/5,0),1),k=this.U*H*D,_=(A-.5)*.45,L=Math.cos(_),B=Math.sin(_);return w.x=k*(M.x*L-M.y*B),w.y=k*(M.x*B+M.y*L),w}},E={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new He},uSize:{value:new He(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let s=this.W*this.H;this.d=new Float32Array(s*2),this.v=new Float32Array(s*2),this.w0=new Float32Array(s);for(let x=0;x<this.H;x++)for(let w=0;w<this.W;w++)this.w0[x*this.W+w]=2*Math.PI*(1.15+.09*(h(w*.11,x*.13)-.5));this.data=new Uint16Array(s*4),this.tex=new Yn(this.data,this.W,this.H,jr,Kn),this.tex.minFilter=this.tex.magFilter=nn,this.tex.wrapS=this.tex.wrapT=ii,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:s,H:x,d:w,v:M,w0:T,data:z}=this,R=this.uSize.value.x/s,A=this.uSize.value.y/x,H=this.uMin.value.x,D=this.uMin.value.y,k=.38,_=.7,L=.16,B=3,C=v.dir.x,P=v.dir.y,F=v.adv,U=v.U,X=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),re=.35,J=(1-re)*1.05*v.mean*v.mean*X*X,j=_*J*C,Q=_*J*P,oe=_*re,ae=NaN,ee=NaN,K=NaN,G=NaN;for(let N=0;N<x;N++){let I=D+(N+.5)*A,V=I*P,O=I*C;for(let W=0;W<s;W++){let Y=N*s+W,ne=Y*2,ie=H+(W+.5)*R,ce=ie*C+V-F,xe=-ie*P+O,te=ce*.04,le=xe*.1,pe=Math.floor(te),ue=Math.floor(le);te-=pe,le-=ue,te=te*te*(3-2*te),le=le*le*(3-2*le),(pe!==ae||ue!==ee)&&(ae=pe,ee=ue,p(0,u(pe,ue)));let ve=(f[0]*(1-te)+f[1]*te)*(1-le)+(f[2]*(1-te)+f[3]*te)*le;te=ce*.17+7.3,le=xe*.24-3.1,pe=Math.floor(te),ue=Math.floor(le),te-=pe,le-=ue,te=te*te*(3-2*te),le=le*le*(3-2*le),(pe!==K||ue!==G)&&(K=pe,G=ue,p(4,u(pe,ue)));let ge=(f[4]*(1-te)+f[5]*te)*(1-le)+(f[6]*(1-te)+f[7]*te)*le,Ee=U*(.45+1*ve+.35*(ge-.5))*X,Me=(ge-.5)*.45,Le=Math.cos(Me),Ne=Math.sin(Me),ot=Ee*(C*Le-P*Ne),ft=Ee*(C*Ne+P*Le),bt=Math.sqrt(ot*ot+ft*ft),ye=T[Y],We=W>0?ne-2:ne,Ue=W<s-1?ne+2:ne,Rt=N>0?ne-2*s:ne,nt=N<x-1?ne+2*s:ne,St=w[We]+w[Ue]+w[Rt]+w[nt]-4*w[ne],Mt=w[We+1]+w[Ue+1]+w[Rt+1]+w[nt+1]-4*w[ne+1],_t=j+oe*bt*ot-ye*ye*w[ne]-2*k*ye*M[ne]+B*St,$e=Q+oe*bt*ft-ye*ye*w[ne+1]-2*k*ye*M[ne+1]+B*Mt;M[ne]+=_t*g,M[ne+1]+=$e*g,w[ne]+=M[ne]*g,w[ne+1]+=M[ne+1]*g;let Ct=Math.sqrt(w[ne]*w[ne]+w[ne+1]*w[ne+1]);Ct>L&&(w[ne]*=L/Ct,w[ne+1]*=L/Ct),z[Y*4]=c(w[ne]),z[Y*4+1]=c(w[ne+1]),z[Y*4+2]=c(bt)}}this.tex.needsUpdate=!0}},S=new He,b=Rh(Be,(g,s,x)=>(v.at(g,s,x,S),[S.x,S.y]),n?null:{url:t,dir:v.dir.toArray(),top:i,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:E,Cloth:b}}function Ah({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),i=-1,a=0,l=0,d=0,u="loading",h=c=>{if(!Number.isFinite(c))return;a=Math.max(a,Math.min(1,c));let m=a===1?100:Math.min(99,Math.round(a*100));m!==i&&(i=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},f=c=>{Number.isFinite(c)&&(l=Math.max(l,c),h(l))},p=c=>{clearInterval(d),d=setInterval(()=>{if(a>=c-5e-4){clearInterval(d);return}h(Math.max(l,a+(c-a)*.08))},120)};return h(.02),e(c=>{if(c.type==="progress"&&c.total)f(.02+.43*Math.min(1,c.loaded/c.total));else if(c.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[c.stage];m&&typeof c.frac=="number"?(clearInterval(d),f(m[0]+(m[1]-m[0])*Math.min(1,c.frac))):m&&(f(m[0]),p(c.stage==="warming"?.855:m[1]))}else c.type==="ready"&&(clearInterval(d),f(1))}),addEventListener("message",c=>{c.origin!==location.origin||c.source!==window.parent||!c.data||u==="done"||c.data.isola==="progress"&&typeof c.data.f=="number"&&f(Math.min(.99,c.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Lh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Dh=e=>Math.atan2(Math.sin(e),Math.cos(e)),k4=1.9;function Hh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:i,onChange:a,enabled:l,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(G=innerWidth/innerHeight)=>{let N=Lh((G-.5)/1.1),I=u.tall,V=u.wide,O=I.fov+(V.fov-I.fov)*N,W=2*Math.atan(Math.tan(u.open*Math.PI/180)/G)*180/Math.PI;return{fov:Math.min(O,Math.max(32,W)),pitch:I.pitch+(V.pitch-I.pitch)*N}},f=0,p=G=>{G===f&&!G||(f=G,d(G,h().fov,u.near))},c=null,m=[],y="free",v=null,E=new mf,S=new He;function b(G){G.updateWorldMatrix(!0,!1);let N=G.geometry;N.boundingBox||N.computeBoundingBox();let I=N.boundingBox.clone(),V=N.attributes.position,O=-1/0,W=new Z,Y=(I.max.x-I.min.x)*.2,ne=(I.min.z+I.max.z)/2;if(V&&V.array)for(let te=0;te<V.count;te++)W.fromBufferAttribute(V,te),Math.abs(W.x)<Y&&W.z>ne&&W.y>O&&(O=W.y);Number.isFinite(O)||(O=I.min.y+(I.max.y-I.min.y)*.4);let ie=G.matrixWorld.clone(),ce=new Z(0,O,ne+(I.max.z-ne)*.15).applyMatrix4(ie),xe=new Z().setFromMatrixColumn(ie,2);xe.y=0,xe.normalize(),c={mat:ie,inv:ie.clone().invert(),bb:I,seat:ce,fwd:xe}}function g(G,N=0){G.updateWorldMatrix(!0,!1);let I=G.geometry;I.boundingBox||I.computeBoundingBox();let V=I.boundingBox.clone();N&&V.expandByScalar(-N),m.push({inv:G.matrixWorld.clone().invert(),bb:V})}let s=new Z,x=new Z,w=new et,M=new Y1,T=new Z;function z(G,N,I,V,O){if(s.copy(I.origin).applyMatrix4(G),x.copy(I.direction).transformDirection(G),w.copy(N),V){let W=new Z().setFromMatrixColumn(O,0).length(),Y=new Z().setFromMatrixColumn(O,1).length(),ne=new Z().setFromMatrixColumn(O,2).length();w.min.x-=V/W,w.max.x+=V/W,w.min.y-=V/Y,w.max.y+=V/Y,w.min.z-=V/ne,w.max.z+=V/ne}return M.set(s,x),M.intersectBox(w,T)?T.applyMatrix4(G.clone().invert()).distanceTo(I.origin):1/0}function R(G,N,I){if(!c||!l())return!1;let V=t.getBoundingClientRect();S.set((G-V.left)/V.width*2-1,-((N-V.top)/V.height)*2+1),e.updateMatrixWorld(),E.setFromCamera(S,e);let O=E.ray,W=c.seat.distanceTo(O.origin),Y=V.height/2/Math.tan(e.fov*Math.PI/360),ne=Math.max(.05,(I?14:4)*W/Y),ie=z(c.inv,c.bb,O,ne,c.mat);if(!Number.isFinite(ie))return!1;for(let ce of m)if(z(ce.inv,ce.bb,O,0,null)<ie-.3)return!1;if(i()){let ce=i(),xe=O.origin.x-ce.x,te=O.origin.z-ce.z,le=O.direction.x,pe=O.direction.z,ue=le*le+pe*pe,ve=2*(xe*le+te*pe),ge=xe*xe+te*te-.6*.6,Ee=ve*ve-4*ue*ge;if(ue>1e-9&&Ee>0){let Me=(-ve-Math.sqrt(Ee))/(2*ue);if(Me>0&&Me<ie-.3&&O.origin.y+O.direction.y*Me<ce.top)return!1}}return!0}let A=(G,N,I,V=new Z)=>V.set(c.seat.x+c.fwd.x*I-c.fwd.z*G,c.seat.y+N,c.seat.z+c.fwd.z*I+c.fwd.x*G),H=()=>Math.atan2(-c.fwd.x,-c.fwd.z);function D(G,N,I=new Z){A(0,u.up+Math.sin(N)*u.nod,u.ahead,I);let V=u.lean+u.dip*Lh((-N-.15)/.75);return I.x+=Math.sin(G)*V,I.z+=Math.cos(G)*V,I}let k=()=>{let G=H(),{pitch:N}=h();return{pos:D(G,N),yaw:G,pitch:N}};function _(){let G=new Z;c.mat.decompose(new Z,new Vt,G);let N=c.seat.clone().applyMatrix4(c.inv),I=A(0,0,(c.bb.max.z-N.z)*G.z+k4+.35),V=i();if(V){let O=I.x-V.x,W=I.z-V.z,Y=Math.hypot(O,W);if(Y<V.r+.2){let ne=(V.r+.2)/Math.max(Y,.001);I.x=V.x+O*ne,I.z=V.z+W*ne}}return I.y=Math.max(1.2,r(I.x,I.z)+1.8),{pos:I,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let L=G=>(G=Math.pow(G,.85),G*G*G*(G*(6*G-15)+10));function B(G){let N=0;for(let ne=1;ne<G.length;ne++)N+=Math.hypot(G[ne].x-G[ne-1].x,G[ne].z-G[ne-1].z);let I=Math.min(600,Math.max(8,Math.ceil(N/.08))),V=N/I,O=[G[0]],W=1,Y=0;for(let ne=1;ne<I;ne++){let ie=G[W-1],ce=G[W],xe=Math.hypot(ce.x-ie.x,ce.z-ie.z);for(;ne*V-Y>xe&&W<G.length-1;)Y+=xe,W++,ie=ce,ce=G[W],xe=Math.hypot(ce.x-ie.x,ce.z-ie.z);let te=(ne*V-Y)/(xe||1);O.push({x:ie.x+(ce.x-ie.x)*te,z:ie.z+(ce.z-ie.z)*te})}if(O.push(G.at(-1)),G.length>2)for(let ne=Math.ceil(2*(.4/V)**2)+6;ne--;){let ie=O[0];for(let ce=1;ce<I;ce++){let xe=O[ce];O[ce]={x:xe.x*.5+(ie.x+O[ce+1].x)*.25,z:xe.z*.5+(ie.z+O[ce+1].z)*.25},ie=xe}}return{p:O,L:N}}let C=.8,P=new Z;function F(G,N,I,V,O=Dh(N.yaw-n.yaw)){let W=(V==="seated"?n.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),v={lens:f,T:I,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:O,end:N,way:I?B([{x:e.position.x,z:e.position.z},...G,{x:N.pos.x,z:N.pos.z}]):null,coast:W,t:0,next:V}}function U(G){let N=G.x-c.seat.x,I=G.z-c.seat.z,V=c.fwd,O=-N*V.z+I*V.x,W=N*V.x+I*V.z,Y=i(),ne=O<0?-1:1,ie=[];if(W<.9&&!(Math.abs(O)<1.2&&W>.2)){if(Y){let ce=A(ne*2.1,0,-.3),xe=ce.x-G.x,te=ce.z-G.z,le=Math.min(1,Math.max(0,((Y.x-G.x)*xe+(Y.z-G.z)*te)/(xe*xe+te*te||1)));Math.hypot(G.x+xe*le-Y.x,G.z+te*le-Y.z)<1.1&&(ne=-ne)}(Math.abs(O)<1.6||W<-.6)&&ie.push(A(ne*2.15,0,-.3)),ie.push(A(ne*1.35,0,.95))}else W>1.1&&ie.push(A(Math.max(-.5,Math.min(.5,O)),0,.9));return{list:ie,way:ne}}function X(){let{list:G,way:N}=U(e.position),I=k(),V=Dh(I.yaw-n.yaw);Math.abs(V)>2.6&&V*N>0&&(V-=N*2*Math.PI);let O=0,W=e.position;for(let Y of[...G,I.pos])O+=Math.hypot(Y.x-W.x,Y.z-W.z),W=Y;F(G,I,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(O,.62),2.2+.75*Math.abs(V))),"seated",V)}function re(G){!c||y==="in"||y==="seated"||(y="in",a(!0),G?(F([],k(),0,"seated"),j(0)):X())}function J(){if(y!=="seated"&&y!=="in")return;let G=y==="seated"||e.position.distanceTo(c.seat)<1.6,N=_(),I=G?[]:U(e.position).list;F(I,N,G?1.7:2.2,"free"),y="out",a(!1)}function j(G){if(y!=="free"){if((y==="seated"||y==="in")&&o()&&J(),n.vel.set(0,0,0),v){let N=v;N.t=Math.min(N.T,N.t+G);let I=N.T>0?N.t/N.T:1,V=L(I),{from:O,end:W}=N;if(I<1){let{p:Y}=N.way,ne=N.t<C?N.t*(1-N.t/C)**3:0,ie=V*(Y.length-1),ce=Math.min(Y.length-2,Math.floor(ie)),xe=ie-ce;P.copy(e.position),e.position.set(Y[ce].x+(Y[ce+1].x-Y[ce].x)*xe+N.coast.x*ne,O.y+(W.pos.y-O.y)*V,Y[ce].z+(Y[ce+1].z-Y[ce].z)*xe+N.coast.z*ne),G>0&&P.subVectors(e.position,P).divideScalar(G),n.yaw=O.yaw+N.turn*V,n.pitch=O.pitch+(W.pitch-O.pitch)*V}else e.position.copy(W.pos),n.yaw=O.yaw+N.turn,n.pitch=W.pitch,P.set(0,0,0);n.lookX=n.lookY=0,p(N.lens+((N.next==="seated"?1:0)-N.lens)*V),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N.t>=N.T&&(y=N.next,v=null);return}y==="seated"&&(p(1),n.pitch=Math.max(u.down,Math.min(u.high,n.pitch)),D(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Q=null,oe=0,ae=0,ee=!1;t.addEventListener("pointerdown",G=>{G.isPrimary&&G.button===0&&(Q={id:G.pointerId,x:G.clientX,y:G.clientY,t:performance.now()})}),addEventListener("pointerup",G=>{let N=Q;if(Q=null,!N||G.pointerId!==N.id)return;let I=G.pointerType!=="mouse",V=I?12:6;Math.hypot(G.clientX-N.x,G.clientY-N.y)>V||performance.now()-N.t>600||y==="free"&&R(G.clientX,G.clientY,I)&&re(!1)}),t.addEventListener("pointermove",G=>{if(G.pointerType!=="mouse"||G.buttons){ee&&K(!1);return}let N=G.clientX,I=G.clientY,V=()=>{oe=performance.now(),K(y==="free"&&R(N,I,!1))};clearTimeout(ae),performance.now()-oe>60?V():ae=setTimeout(V,60)}),t.addEventListener("pointerleave",()=>K(!1));function K(G){G!==ee&&(ee=G,document.body.classList.toggle("over-bench",G))}return{addBench:b,addOccluder:g,tick:j,sit:re,stand:J,pose:k,headAt:D,holds:()=>y!=="free",release(){y!=="free"&&(y="free",v=null,p(0),a(!1))},refit(){f&&d(f,h().fov,u.near)},lens:h,get state(){return y},ready:()=>!!c&&l(),far:G=>c?Math.hypot(G.x-c.seat.x,G.z-c.seat.z):1/0,get info(){return c&&{seat:c.seat.toArray(),fwd:c.fwd.toArray(),ground:r(c.seat.x,c.seat.z)}},LOOK:u}}function Bh(e,t){let n=e.matrixWorld.clone().invert(),o=new _e,r=Ei(n),i=new Xt,a=new et,l=new Z,d=new Z,u=[],h=new WeakMap;function f(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),l.setFromMatrixPosition(o);let E=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!E||l.y<.2||l.y>3.2)return 0;let S=t.z[E>0?1:0];if(Math.abs(l.z-S)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let b=0;b<4;b++)if(d.set(b&1?1:-1,b&2?1:-1,-1).applyMatrix4(o),(d.z-S)*E<.1||(d.sub(l),d.z*E>=0)||(d.multiplyScalar((S-.4*E-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return E}function p(v){v?.visible&&(v.visible=!1,u.push(v))}function c(v,E){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let S=h.get(v);S||(v.updateWorldMatrix(!0,!1),S=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),h.set(v,S)),(E>0?S.max.z<t.z[1]-1.5:S.min.z>t.z[0]+1.5)&&p(v)}function m(v,E,S,b,g){let s=f(v);if(s){if(p(E),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(o);let x=t.z[s>0?1:0],w=(M,T)=>{!M.visible||!M.geometry.boundingBox||(a.copy(r.local(M,T)),s>0?a.min.z=Math.max(a.min.z,x-.45):a.max.z=Math.min(a.max.z,x+.45),(a.isEmpty()||!i.intersectsBox(a))&&r.omit(M))};for(let{mesh:M,drift:T}of g)w(M,T);for(let M of S)w(M.mesh,1.05);for(let M of b)for(let T of M.meshes)w(T,1.05);return}for(let x of S)c(x.mesh,s);for(let x of b)for(let w of x.meshes)c(w,s)}}function y(){for(r.end();u.length;)u.pop().visible=!0}return{covered:f,begin:m,end:y}}var R4="6.0.21",_4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Ch(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Oh=typeof window>"u";function A4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,i=o?parseInt(o[1],10):void 0;return r!==void 0&&i!==void 0?r>=7&&i>r?i:r:r??i}var qn=(()=>{if(Oh)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,i=/android/i.test(e),a=A4(e,o||r);return{isIpad:r,isMobile:i||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Ph=34962;function L4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",i="80162181161",a=qn?.isIpad?[["a7",i,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",i,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(qn?.iOSVersion!==void 0&&qn.iOSVersion>=14)){let l=C4(e);if(l==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===l);d.length&&(a=d)}}return a=B4(a,qn?.iOSVersion,!!qn?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var D4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function H4(e,t){let n=D4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function B4(e,t,n){if(!t)return e;let o=H4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let i=/^a(\d+)/.exec(r);return i?parseInt(i[1],10)>=o:!0}):e}function C4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Ph,r),e.bufferData(Ph,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function P4(e,t,n){return t==="apple gpu"?L4(e,t,n):[t]}function Vs(e){"@babel/helpers - typeof";return Vs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Vs(e)}function F4(e,t){if(Vs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Vs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function W4(e){var t=F4(e,"string");return Vs(t)=="symbol"?t:t+""}function N4(e,t,n){return(t=W4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Fh=class extends Error{constructor(...e){super(...e),N4(this,"name","OutdatedBenchmarksError")}};function O4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var e1=[],Wh=[];function I4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let i=0;for(;i<o&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(o-=i,r-=i,o===0)return r;let a,l=0,d,u,h=0,f=0;for(;h<o;)Wh[h]=e.charCodeAt(i+h),e1[h]=++h;for(;f<r;)for(a=t.charCodeAt(i+f),d=f++,l=f,h=0;h<o;h++)u=a===Wh[h]?d:d+1,d=e1[h],l=e1[h]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function q4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function G4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function V4(e){return e!=null}var Ih=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${R4}/dist/benchmarks`}={})=>{let a={},l=!1;if(Oh)return{tier:0,type:"SSR"};let{isIpad:d=!!qn?.isIpad,isMobile:u=!!qn?.isMobile,screenSize:h=window.screen,loadBenchmarks:f=async x=>{let[w,...M]=await fetch(`${i}/${x}`).then(T=>T.json());if(parseInt(w.split(".")[0],10)<4)throw new Fh("Detect GPU benchmark data is out of date. Please update to version 4x");return M}}=n,{renderer:p}=n,c=x=>{let w=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let M of w)if(x.includes(M))return M};async function m(x){let w=c(x);if(!w)return;let M=`${u?"m":"d"}-${w}${d?"-ipad":""}.json`,T=a[M]=a[M]??f(M),z;try{z=await T}catch(X){if(X instanceof Fh)throw X;l=!0;return}let R=O4(x),A=z.filter(([,X])=>X===R);A.length||(A=z.filter(([X])=>X.includes(x)));let H=A.length;if(H===0)return;let D=q4(x),[k,,,,_]=H>1?A.map(X=>[X,I4(D,X[2])]).sort(([,X],[,re])=>X-re)[0][0]:A[0],L=Number.MAX_VALUE,B,{devicePixelRatio:C}=window,P=h.width*C*h.height*C;for(let X of _){let[re,J]=X,j=re*J,Q=Math.abs(P-j);Q<L&&(L=Q,B=X)}if(!B)return;let[,,F,U]=B;return[L,F,k,U]}let y=(x,w,M,T,z)=>({device:z,fps:T,gpu:M,isMobile:u,tier:x,type:w}),v,E="";if(p)p=Ch(p),v=[p];else{let x=o||G4(qn?.isSafari12,r);if(!x)return y(0,"WEBGL_UNSUPPORTED");let w=qn?.isFirefox?null:x.getExtension("WEBGL_debug_renderer_info");if(p=w?x.getParameter(w.UNMASKED_RENDERER_WEBGL):x.getParameter(x.RENDERER),!p)return y(1,"FALLBACK");E=p,p=Ch(p),v=P4(x,p,u)}if(!u&&p==="apple gpu")return y(Nh(60,t),"BENCHMARK","apple m-series",60);let S=(await Promise.all(v.map(m))).filter(V4).sort(([x=Number.MAX_VALUE,w],[M=Number.MAX_VALUE,T])=>x===M?w-T:x-M);if(!S.length){let x=p.replace(/,/g,""),w=_4.find(M=>x.includes(M));return w?y(0,"BLOCKLISTED",w):l?y(1,"BENCHMARK_FETCH_FAILED",`${p} (${E})`):y(1,"FALLBACK",`${p} (${E})`)}let[,b,g,s]=S[0];return b===-1?y(0,"BLOCKLISTED",g,b,s):y(Nh(b,u?e:t),"BENCHMARK",g,b,s)};function Nh(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var t1=5e4,qh=e=>e.isInterleavedBufferAttribute?e.data:e,o1=e=>{let t=e.getWorldScale(new Z);return Math.max(t.x,t.y,t.z)||1};function Gh(e,t){let n=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))n.add(qh(i));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>n.has(qh(i)))&&o.push(r)}),o}function Vh(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:i=null,farOnly:a=[],keep:l=new Set}){return new Promise((d,u)=>{let h;try{h=new Worker(n,{type:"module"})}catch(v){u(v);return}let f=[],p=performance.now(),c=0,m=(v,E,S,b)=>{let g=v.geometry,s=g.index,x=g.attributes.position;if(!s||!s.array||!x||g.groups.length)return;let w=x.count,M=new Float32Array(w*3);for(let z=0;z<w;z++)M[z*3]=x.getX(z),M[z*3+1]=x.getY(z),M[z*3+2]=x.getZ(z);let T=new Uint32Array(s.array);f.push({id:c,o:v,level:E,before:T.length/3,n:w}),h.postMessage({id:c++,index:T,positions:M,target:Math.max(3,Math.floor(T.length*S/3)*3),error:b/o1(v),lock:E==="near"},[T.buffer,M.buffer])};for(let v of e)m(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),i&&m(v,"far",i.ratio,i.error);if(i)for(let v of a)m(v,"far",i.ratio,i.error);if(!f.length){h.terminate(),d([]);return}let y=new Map;h.onerror=v=>{h.terminate(),u(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:E}})=>{if(y.set(v,E),y.size<f.length)return;h.terminate();for(let g of t)g.geometry.dispose();let S=new Map;for(let g of f){let s=y.get(g.id),x=new we(g.n<=65536?new Uint16Array(s):s,1),w=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(x),w.near=x):w.far=x;let M=S.get(g.o)||S.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);M[g.level==="near"?2:3]=s.length/3}for(let g of t)l.has(g.geometry)||na(g,new Set);let b=[...S.values()];b.forEach(g=>g.push(Math.round(performance.now()-p))),d(b)}})}function Uh(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let i=0;i<o;i++)r[i*3]=n.getX(i),r[i*3+1]=n.getY(i),r[i*3+2]=n.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:o1(t)}})}function $h(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:i=a=>a()}){return new Promise((a,l)=>{let d;try{d=new Worker(t,{type:"module"})}catch(c){l(c);return}let u=performance.now(),h=new Map,f=[];for(let c of e)if(c.before=c.index.length/3,f.push({j:c,ratio:n,error:o}),r)for(let m of r.errors)f.push({j:c,ratio:0,error:m,fine:!0});let p=f.length;if(!p){d.terminate(),a([]);return}d.onerror=c=>{d.terminate(),l(c.error||new Error(c.message))},d.onmessage=({data:{id:c,index:m}})=>{let{j:y,error:v,fine:E}=f[c],S=new we(y.n<=65536?new Uint16Array(m):m,1),b=h.get(y)||h.set(y,[y.o.name,y.before,0]).get(y),g=y.o.userData.lod||(y.o.userData.lod={near:y.o.geometry.index,far:null,on:"near"});if(E?((b.fine||={})[v]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:S}),g.fine.sort((s,x)=>s.error-x.error))):(g.far=S,b[2]=m.length/3),--p===0){if(d.terminate(),r)for(let{o:x}of e){let{near:w,fine:M}=x.userData.lod;M&&i(()=>a1(x,r.moving.includes(x)?M.at(-1).index:w))}let s=[...h.values()];s.forEach(x=>x.push(Math.round(performance.now()-u))),a(s)}},f.forEach(({j:c,ratio:m,error:y},v)=>{let E=f[v+1]?.j!==c,S=E?c.index:c.index.slice(),b=E?c.positions:c.positions.slice();d.postMessage({id:v,index:S,positions:b,target:Math.max(3,Math.floor(c.before*m)*3),error:y/c.scale,lock:!1},[S.buffer,b.buffer]),E&&(c.index=c.positions=null)})})}var U4=e=>{let t=e.getWorldScale(new Z),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function n1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=i=>{let a=new Float32Array(o*i.itemSize);for(let l=0,d=0;l<o;l++)for(let u=0;u<i.itemSize;u++)a[d++]=i.getComponent(l,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:o1(t),stretch:U4(t),attributes:Object.keys(n.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:n.attributes[i].itemSize,array:r(n.attributes[i])}))}})}function r1(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let i=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==Xr.prototype.onBeforeRender||o.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===fi)||i(a)||n(a)||r.push(a)}),r}function jh(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(f){i(f);return}let l=[],d=performance.now(),u=0,h=()=>{let{o:f,index:p,positions:c,attributes:m,scale:y,stretch:v}=e[u];a.postMessage({mesh:{index:p,positions:c,attributes:m,scale:y,stretch:v,errors:n,keep:f.userData.keepThin??.5}})};a.onerror=f=>{a.terminate(),i(f.error||new Error(f.message))},a.onmessage=({data:f})=>{let p=e[u],c=p.o.userData.lod||={near:p.o.geometry.index,far:null,on:"near"},m=c.near.count,y=[p.o.name,p.index.length/3,m/3];f.forEach((v,E)=>{v.length>m/1.5||(m=v.length,y.push(m/3),(c.fine||=[]).push({error:n[E],index:new we(p.n<=65536?new Uint16Array(v):v,1)}))}),l.push(y),o(p),p.index=p.positions=p.attributes=null,++u<e.length?h():(a.terminate(),l.ms=Math.round(performance.now()-d),r(l))},h()})}function a1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Kh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let i=0;i<16;i++)r=Math.max(r,Math.abs(o[i]-n[i])),n[i]=o[i];if(e||r>.002)for(;t.length;)t.shift()()}}}function Fr({at:e=80,back:t=65}){let n=[],o=new Z,r=new Z;function i(p){p.geometry.boundingSphere||p.geometry.computeBoundingSphere(),n.push(p)}let a=!1;function l(p){a=!1;for(let c of n){let m=c.userData.lod;if(!m||!m.far)continue;o.copy(c.geometry.boundingSphere.center).applyMatrix4(c.matrixWorld),c.getWorldScale(r);let y=o.distanceTo(p.position)-c.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&y>e?(c.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&y<t&&(c.geometry.setIndex(m.near),m.on="near",a=!0)}}function d(p){return l(p),a}function u(){for(let p of n){let c=p.userData.lod;c&&c.far&&c.on==="near"&&p.geometry.setIndex(c.far)}}function h(){for(let p of n){let c=p.userData.lod;if(c&&c.far&&c.on==="near"){let m=c.drawn||c.near;p.geometry.index!==m&&p.geometry.setIndex(m)}}}function f(p,c,m=1/3){for(let y of n){let v=y.userData.lod;if(!v.fine)continue;o.copy(y.geometry.boundingSphere.center).applyMatrix4(y.matrixWorld),y.getWorldScale(r);let E=o.distanceTo(p.position)-y.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),S=v.on==="far"?v.far:v.near;for(let{error:b,index:g}of v.fine)g.count<S.count&&E>(v.drawn===g?.9:1)*b*c/m&&(S=g);v.drawn=S,y.geometry.index!==S&&y.geometry.setIndex(S)}}return{add:i,update:d,meshes:n,mirror:u,main:h,eye:f}}var $n=typeof WebAssembly=="object"&&dc.supported,$o=$n?dc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;$n||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Bo="v851",s3="v797",i3,$4=new Promise(e=>{i3=e}),Ye=new URLSearchParams(location.search).has("dev");Ye&&document.body.classList.add("dev");var c3=Promise.resolve(b2).then(od),Fe=new URLSearchParams(location.search),Zo=matchMedia("(hover: none) and (pointer: coarse)").matches,Je={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Je;Je.slim=eu;var ze=(()=>{try{return new ef({powerPreference:Zo?"high-performance":"default",antialias:Fe.has("aa"),preserveDrawingBuffer:Fe.has("capture")})}catch(e){throw In("This browser could not start WebGL 2 for the island."),e}})();ze.debug.checkShaderErrors=Ye;var{WORLD_URL:l3,GLB_URL:f3,GLB_ABS:m1,GLB_BYTES:Xh,halfMeadow:j4,MEADOW_URL:K4,MEADOW_ABS:X4,MEADOW_SOURCE:Q0,MEADOW_REST_URL:Y4,MEADOW_REST_ABS:u3}=Mu(Fe,Ye,Zo&&$n);window.WORLD_URL=l3;var p1=()=>import("./ktx2-loader-DP73EJ3R.js"),h1=/island_world_phone/.test(f3)?p1():null;h1?.catch(()=>{});Zo&&$l(ze,4);gf(ze,{size:Zo?512:1024});var J0=Ah({onReport:M2,onEnd:()=>{jo.readyAt||(jo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),f0?1800:300)}}),Z4=performance.now(),d3=(async()=>{let e=f0?await E2(m1,Bo,Xh):null;return Ti({url:f3,abs:m1,blob:e,size:Xh,cache:!l3&&!Ye&&!e?"background":!1},(t,n)=>Ot({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),In("The island could not load."),null));Gp(ze);ze.shadowMap.enabled=!0;ze.shadowMap.type=W1;var Un=!Zo&&!Fe.get("tier")&&!Fe.has("capture")?await Ih({glContext:ze.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,k1=!!(Un&&Un.type==="BENCHMARK"&&Un.tier<=1),Q4=k1||!$n;$n||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Un&&console.info(`gpu: ${Un.gpu||"?"} rank ${Un.tier} (${Un.type})${Un.fps?" (~"+Un.fps+" fps in the table)":""}${k1?" - the light tier":""}`);var m3=!1,Qo=rh({renderer:ze,q:Fe,touchFirst:Zo,dev:Ye,knobs:Je,mirrorTarget:()=>Yo&&Yo.getRenderTarget(),onDprChange:()=>{m3&&uo.resize()},light:Q4,hooks:{samples:e=>{let t=uo.samples;return uo.setSamples(e),t},kuwHalf:e=>{let t=uo.kuwaharaHalf;return uo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=ni.value;return ni.value=e,Si({near:e,far:nc.value,from:qr.value.x,to:qr.value.y,feet:rc.value}),t}}}),be=Qo.memory,jo=Qo.TIER;be&&$l(ze,4);window.TIER=jo;window.applyDpr=Qo.applyDpr;Object.assign(ze.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ze.setDrawingBufferSize(innerWidth,innerHeight,Qo.fitDpr(Qo.dpr));addEventListener("resize",Qo.requestResize);ze.toneMapping=U1;ze.outputColorSpace=rn;document.getElementById("app").appendChild(ze.domElement);var Te=new yn;Fe.has("noorder")||uu(Be,ze,Te);var v1=null,Zt=Ap(),p3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Js?.from(e.position)?Js:null},J4=Y2(Te,En,Je,p3,()=>y1,Zt,e=>Je.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>v1?.from(e.position)?v1:null);Te.background=new Oe("#8b95ab");Te.fog=new tf("#98a0b2",900,3400);var h3={value:null},ai={value:new Z(.84,.242,.485).normalize()},R1={value:1},vr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Bo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return td(await e.arrayBuffer())}).catch(e=>{throw In("The island could not load."),e});v1=Hp(vr.island);var Ga={...vr.profile,originalGround:vr.ground},ro=Of?If(vr.island,.02,{trunk:eo}):null,v3=Ga.offsets[fe.nodes.house],tt={state:"idle",pending:!1,door:null,load:()=>{}},Bt={value:1};for(let e of Object.values(l0.views))for(let t of["eye","target"])e[t][1]+=v3;var Ir=[],ec={value:new lf().load("./interior-warm.webp?v="+s3)};be&&(ec.value.userData.halved=!0);Ir.push(ec.value);ec.value.colorSpace=rn;var si=Fe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,ey=!be&&(!si||Ye||Fe.has("capture")),vn=Ef({scene:Te,build:s3,phone:be&&!(Ye&&Fe.get("phonesky")==="0"),visibleSun:ai,visibleSunOn:R1,billow:ey,still:si,halve:e=>{be?zi(e,1024):Ye&&Fe.get("sky")==="half"&&zi(e,1024)}});Ir.push(vn.panoTex);vn.billowTex&&Ir.push(vn.billowTex);h3.value=vn.panoTex;window.SKY=vn;var x3=Eh({canvas:ze.domElement}),{camera:Se,controls:_1,heroFov:g3,HORIZON:A1,applyHorizon:tc,LOOKAT:L1,setCamMode:y3,restoreHero:D1,restoreDefault:w3}=x3,H1=e=>(...t)=>(mo.release(),e(...t));window.LOOKAT=H1(L1);window.restoreHero=H1(D1);window.restoreDefault=H1(w3);var{COLLIDE:Ho,groundY:kt,registerBox:Yh,registerLine:ty,buildGroundGrid:oy,collideCamera:b3}=oh({camera:Se,grid:vr.island}),K0=$p({groundY:kt});window.COLLIDE=Ho;window.groundY=kt;var Ko=nh({camera:Se,controls:_1,groundY:kt,locked:()=>tt.pending,canvas:ze.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{mo.holds()||b3(e)},fov0:g3(innerWidth/innerHeight),touchFirst:Zo,onHeroKey:()=>{mo.release(),D1()}});x3.bindFly(Ko);var{FLY:go,MOVE:x1,fly:S3,walk:M3}=Ko;await new Promise(e=>setTimeout(e,0));var Xo=yd({scene:Te,camera:Se,groundY:kt,still:si,lightTier:be,wind:()=>qt.gust.value});window.LIFE=Xo;await new Promise(e=>setTimeout(e,0));var E3=[],X0=null,s1=(e,...t)=>{X0?X0[e](...t):E3.push([e,t])},ny=()=>import("./songbird-7LSXVDUY.js").then(async({createSongbird:e})=>{let t=e({scene:Te,camera:Se,groundY:kt,obstacles:Ho,still:Fe.has("capture"),calm:si&&!Fe.has("capture"),sunward:ai,visitor:()=>({seated:mo.state==="seated"||Lt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:J0.state==="done"}),hour:()=>Va?.dark?1:0});for(let[n,o]of E3)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await ze.compileAsync(n,Se,Te);window.SONGBIRD=X0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=x1;var mo=Hh({camera:Se,canvas:ze.domElement,FLY:go,groundY:kt,trunk:()=>Ho.trunk,moving:()=>Ko.KEYS.w||Ko.KEYS.a||Ko.KEYS.s||Ko.KEYS.d||!!(x1.f||x1.r),enabled:()=>J0.state==="done"&&go.on&&!tt.pending,lens:(e,t,n)=>{A1.hold=1-e;{let o=Ho.close?Ul:1.5;Se.near=o+(n-o)*Math.min(1,e*2.4)}Se.fov=go.fov0+(t-go.fov0)*e,tc()},onChange:e=>{document.body.classList.toggle("seated",e),ry(e)}});Ye&&(window.OPENING=J0,window.SEAT=mo);var Va=null,Zh=null;function ry(e){if(Va)return Va.sit(e);!e||!Ua||(Zh||=import("./hours-R5UONLIN.js").then(({createHours:t})=>{let n=[];return Te.traverse(o=>{o.material?.name?.startsWith(fe.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:ze,scene:Te,camera:Se,sky:vn,sea:Yo,sun:Or,oilSun:ut,shadow:Qe,post:uo,seat:mo,groundY:kt,panes:n,home:Te.getObjectByName(fe.nodes.house),house:()=>window.HOUSE_WALK,warpAt:yo.has("warp")?o=>A3(o,Zs):null,life:Xo,phone:be,still:si})}).then(t=>{Va=t,Ye&&(window.HOURS=t),t.sit(mo.state==="in"||mo.state==="seated")}).catch(t=>{Zh=null,console.warn("the hours did not load",t)}))}var i1=null,c1=!1;function ay(){let e=mo.far(Se.position);if(i1)return i1.near(e);c1||e>16||!mo.ready()||(c1=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{i1=t({seat:mo,touch:Zo,taken:()=>!!Lt?.busy||!!window.HOUSE_WALK?.walking||wn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{c1=!1}))}var Us=[],Qs=[],no=[Xo.insects.mesh,Xo.insects.wings],g1,y1=[],Js=null,N0=null,pr=Fr({at:38,back:32}),U0=Fr({at:54,back:51}),Xs=Fr(be?{at:45,back:40}:{at:90,back:80}),pn=be&&$n&&!Fe.has("fulldetail")?[]:null,sy=be&&$n&&!Fe.has("fulldetail"),Oa=!be&&$n&&!(Ye&&Fe.get("mirrorlod")==="0")?[]:null,iy=[.003,.01],w1=Oa?Fr({at:1/0,back:-1/0}):null,oc=be&&!Fe.has("fullmeadow"),To=[],Yo=null,Ua=null,z3=Pi(2.45,Ga),{WIND:qt,Wind:oi,Grass:It,Cloth:st}=_h({islandTop:z3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Bo,import.meta.url).href,syncCloth:Fe.has("syncCloth"),field:be?[96,48]:[160,80]}),{Tree:Kt,TREE_VOLUME:O0,LEAF_CUTOUT:Qh,BARK_DECL:cy,BARK_GIRTH:ly,bleedLeafAtlas:fy}=xh({wind:()=>oi,collide:Ho}),uy=fetch("./crown.bin?v="+Bo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),dy=fetch("./tree-foot.bin?v="+Bo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),my={value:new Oe(.269,.1863,.1262)},Jh=null,hn=null,$a=Np(be?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),nc={value:be?.06:.25},qr={value:new He(be?6:5,be?60:38)},ni={value:be?.2:1},T3={value:be?2.04:1e3},rc={value:be?.26:0};Si({near:ni.value,far:nc.value,from:qr.value.x,to:qr.value.y,feet:rc.value});var ac=Qf[be?"phone":"desk"],k3={value:new He(...ac.bare)},R3={value:new Tt(...ac.kin)},py={value:new He(...ac.rise)};vc(ac.bare);Ye&&(window.NEARGRASS={BARE:k3,KIN:R3,setBare:vc,near:e=>{ni.value=e,Si({near:e,far:nc.value,from:qr.value.x,to:qr.value.y,feet:rc.value})}});var $0=be?Op({near:.6,far:.3,from:40,to:90}):null,Gn=be?Fr({at:80,back:65}):null,b1=be?Fr({at:1/0,back:-1/0}):null,$s=null,Ys=Kh(Fe.has("capture"));window.CROWN=hn;var hr={level:{value:.02}};W2(c3,hr.level);var Zs=new et,ut=ai,Qe={map:{value:null},matrix:{value:new _e},size:{value:new He(2048,2048)},on:{value:0},lite:{value:be&&!Fe.has("fulldetail")&&!(Ye&&Fe.get("shlite")==="0")?1:0}},_3={value:0},Y0={value:1},B1={value:be?.35:.25},S1={c:{value:new Z},h:{value:new Z(1,1,1)}},Ia=null,Uo={c:{value:new Tt(0,0,1,0)},half:{value:new He(0,0)},hc:{value:new Tt(0,0,1,0)},hh:{value:new He(0,0)}};function A3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,a=r*n[0]+i*n[1],l=r*o[0]+i*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),h=(b,g,s)=>{let x=Math.min(1,Math.max(0,(s-b)/(g-b)));return x*x*(3-2*x)},f=a/6.87,p=l/4.63,c=b=>Math.min(1.2,Math.max(-1.2,b)),m=-.16*(1-f*f)*h(.45,1,u)+.045*Math.sin(f*5.1+1.3)*h(.4,.62,u),y=.055*u*(.6+.4*Math.sin(f*2.3+.7))*c(p),v=.04*u*(.6+.4*Math.sin(p*2.9+2.1))*c(f),E=o[0]*y+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,S=o[1]*y+n[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new Z(E,m,S)}var hy={value:Br.points.slice(0,-1).map((e,t)=>new Tt(...e,...Br.points[t+1]))},vy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ys}
  ${n0}
  vec2 shDab = vec2(0.);
  uniform float uWt;
  uniform float uMirror;
  uniform float uLod, uLodFar, uLodNear, uLodFeet, uWidenMax; uniform vec2 uLodRamp;
  uniform vec4 uKin; uniform vec2 uBare, uRise;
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
  const float ISLAND_TOP = ${z3.toFixed(2)};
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
`,e3=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,xy=`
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
    vec3 stroke=diffuseColor.rgb*mix(vec3(1.02,1.06,1.05),vec3(1.12,1.10,.94),tip)*(.95+.10*stain.r);
    stroke+=vec3(.095,.105,.035)*tip*tip;

    float through=max(0.,dot(normalize(vBladeW-cameraPosition),normalize(uBladeSun)));
    stroke+=stroke*vec3(.12,.20,.04)*through*through*through*tip;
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
  #endif`,gy=be?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); } }`,yy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Wa(e,t,n=!1,o=[1,1,1],r=!1,i=!1,a=!1,l=null){let[d,u,h]=o.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=Wo()),f.uniforms.uWt=qt.t,t==="blade"&&(f.uniforms.uWindMean=qt.spd,f.uniforms.uGustDir=qt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&l&&Object.assign(f.uniforms,l),f.uniforms.uMirror=_3,f.uniforms.uLod=Y0,f.uniforms.uLodFar=nc,f.uniforms.uLodNear=ni,f.uniforms.uLodFeet=rc,f.uniforms.uLodRamp=qr,f.uniforms.uWidenMax=T3,f.uniforms.uBare=k3,f.uniforms.uKin=R3,f.uniforms.uRise=py,f.uniforms.uMirrorKeep=B1,f.uniforms.uMirrorScale=tu,f.uniforms.uStepC=Uo.c,f.uniforms.uStepHalf=Uo.half,f.uniforms.uHouseC=Uo.hc,f.uniforms.uHouseHalf=Uo.hh,ro&&(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,ro.uniforms),f.vertexShader=tr+Sn+(t==="blade"?yi:"")+f.vertexShader,f.fragmentShader=tr+Sn+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(f.vertexShader=nm+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=wd+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),t==="petal"&&i&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),t==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+f.vertexShader),t==="blade"&&i&&a?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=S1.c,f.uniforms.uRootH=S1.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=It.uLean,f.uniforms.uGrassFlut=It.uFlut,f.uniforms.uGrassTex=It.uTex,f.uniforms.uGrassMin=It.uMin,f.uniforms.uGrassSize=It.uSize,f.uniforms.uTrunk=Kt.uTrunk,f.uniforms.uBranch=Kt.uBranch,t==="tree"&&(f.uniforms.uGustDir=qt.gust),f.uniforms.uTreeBase=Kt.uBase,f.uniforms.uTreeH=Kt.uHeight,f.uniforms.uFlutter=Kt.uFlutter,f.uniforms.uTreeC=Kt.uCentre,f.uniforms.uTreeW=Kt.uWidth,f.uniforms.uLeafScale=$a.uniforms.uLeafScale,f.uniforms.uShMatrix=Qe.matrix,f.uniforms.uShMap=Qe.map,f.uniforms.uShSize=Qe.size,f.uniforms.uShOn=Qe.on,f.uniforms.uShLite=Qe.lite,(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,K0.uniforms),f.vertexShader=`#define HAS_PART
`+k0()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=ut,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+e3+ws+f.vertexShader,f.fragmentShader=e3+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=hy,f.uniforms.uRearEntryBounds={value:new Tt(Math.min(...Br.points.map(p=>p[0]))-.6,Math.min(...Br.points.map(p=>p[1]))-.6,Math.max(...Br.points.map(p=>p[0]))+.6,Math.max(...Br.points.map(p=>p[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&ro?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${Ru}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=lo+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${xy}
         diffuseColor.rgb*=vDeep;
         ${yy}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),f.vertexShader=vy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        bladeWidth*=(.773+.099*pasture);

        { float away_=length(cameraPosition.xz-_root), kin=smoothstep(uKin.z,uKin.w,away_), rise=smoothstep(uRise.x,uRise.y,away_); gk*=mix(uKin.x,1.,rise); bladeWidth*=mix(uKin.y,1.,kin)*mix(1.+.55*kin,1.,rise); }

        if(_root3.y<.135){ float off_=length(cameraPosition.xz-_root); if(off_<16.) bladeWidth*=mix(smoothstep(.02,.30,turfRim(_root,_root3.y,.5)),1.,smoothstep(9.,16.,off_)); }
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${d}, ${u}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${d}, ${u}, ${h});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${u},${h});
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
                 vec2 dsp = dspW / vec2(${d}, ${h});`:`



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
                 ${t==="blade"?gy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${hc[0].toFixed(1)}, ${hc[1].toFixed(1)}, lodDist)), uLod);
                   widest = mix(1.4, uWidenMax, smoothstep(2., 13., lodDist));
                 }



                 float fade=1.-keep, widthShare=keep;
                 if (uMirror > 0.5) {
                   widthShare=min(keep,uMirrorKeep);
                   float farShare=min(uMirrorKeep,.085);
                   keep=min(keep,mix(uMirrorKeep,farShare,smoothstep(2.6,8.,lodDist*uMirrorScale)));
                   fade=widthShare-keep;
                 }
                 if (uMirror < .5) { float come=smoothstep(uBare.x,uBare.y,lodDist)*uLod+1.-uLod; keep*=come; fade=max(fade,1.-come); }
                 if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${be?".36":".18"}*keep)), keep-r1) : 1.;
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
                 if(uMirror<.5) spread*=mix(.45,1.,smoothstep(uBare.x,1.9*uBare.y,lodDist));
                 vec2 fromRoot=(wpos.xz-_root)*(spread*grow-1.);
                 transformed.x += fromRoot.x / ${d};
                 transformed.z += fromRoot.y / ${h};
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
                   float crest = .5 + .5 * sin(.400 * run + 1.35 * sin(.19 * over + .6 * sin(.05 * run)) + .8 * sin(.083 * over - .021 * uGustDir.z + 1.7));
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
                 vec2 dsp = dspW / vec2(${d}, ${h});`}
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
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ri=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));$o.useWorkers?.(ri);var M1=1,wy=()=>{M1++===0&&$o.useWorkers?.(ri);let e=!0;return()=>{e&&--M1===0&&$o.useWorkers?.(0),e=!1}},L3=new MessageChannel,D3=[];L3.port1.onmessage=()=>D3.shift()();var Vn=()=>new Promise(e=>{D3.push(e),L3.port2.postMessage(0)}),E1=0,js=async e=>{performance.now()-E1<4||(e&&Ot(e),await Vn(),E1=performance.now())},Pe={t0:Z4,tiles:0};if(Ye){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...i){let a=performance.now();Pe[o+"First"]||(Pe[o+"First"]=a),Pe[o+"N"]=(Pe[o+"N"]||0)+1;let l=r.apply(this,i);return l&&l.then?l.then(d=>(Pe[o+"Last"]=performance.now(),d)):l})};e($o,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Z0=new gi().setMeshoptDecoder($o),ei=h1?new(await h1).KTX2Loader().setWorkerLimit(ri).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze):null;ei&&(Z0.setKTX2Loader(ei),ei.init());var ct=Fe.get("fish")!=="0"?om({scene:Te,time:qt.t,light:e=>Mo(e,ut,Qe,Bt)}):null;ct&&no.push(ct.group);var z1=[],l1=[],Lt=null,j0=await d3;d3=null;Ot({type:"stage",stage:"decoding"});Pe.fetched=performance.now();var by=Ye&&Fe.has("meadowrest")&&!Q0&&!oc,H3=oc&&!Q0?j4():{url:K4,abs:X4},B3=()=>Promise.all([Ti({...H3,cache:"background"},()=>{}),by?Ti({url:Y4,abs:u3,cache:"background"},()=>{}):null]);async function t3([e,t],n){Pe.meadowFetched=performance.now();let o={rest:t,twins:t?0:oc?w0:65536,workerUrl:new URL("./meadow-worker.js?v="+Bo,import.meta.url).href,workers:n},r=Q0?Z0:new gi().register(i=>o.plugin=new L0(i,o));try{let i=await r.parseAsync(e,"./");return o.plugin&&(Pe.meadowDecode=Math.round(o.plugin.ms)),Pe.meadowParsed=performance.now(),i}finally{o.rest=null}}var I0,qa=j0&&B3();qa&&qa.catch(()=>{});j0&&Z0.parse(j0,"./",async e=>{j0=null,Pe.parsed=performance.now(),!Q0&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Fe.has("interior")&&!navigator.connection?.saveData&&(I0=qa.then(s=>t3(s,1)),I0.catch(()=>{}),qa=null),await $4,Ot({type:"stage",stage:"building",frac:0}),await Vn();let t=e.scene;e=null,bd(t,Be,Ga);let n=t.getObjectByName(fe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},i=new Map;{let s=[];t.traverse(x=>{x.isMesh&&x.userData.lodOf!==void 0&&s.push(x)});for(let x of s){let w=i.get(x.userData.lodOf)||{};w[x.userData.lodLevel]=x.geometry.index,i.set(x.userData.lodOf,w),x.removeFromParent()}s.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let a=s=>{let x=s;for(;x.parent;)x=x.parent;return x},l=async s=>{if(!s.isMesh)return;let x=s.geometry.userData&&s.geometry.userData.quant;if(x&&!s.geometry.userData.dequantized){s.geometry.userData.dequantized=!0;let j=performance.now();for(let[ae,ee]of Object.entries(x)){let K=performance.now(),G=ae==="POSITION"?"position":ae==="TEXCOORD_0"?"uv":ae.startsWith("TEXCOORD_")?"uv"+ae.slice(9):ae.toLowerCase(),N=s.geometry.attributes[G];if(!N)continue;let I=N.isInterleavedBufferAttribute?N.data.array:N.array;if(!(I instanceof Int16Array))continue;let V=N.itemSize,O=N.count,W=new Float32Array(O*V),Y=N.isInterleavedBufferAttribute?N.data.stride:V,ne=N.isInterleavedBufferAttribute?N.offset:0,ie=ee.c,ce=ee.h.map(xe=>xe/32767);for(let xe=0;xe<O;xe+=16384){xe&&await js();let te=Math.min(O,xe+16384);for(let le=xe,pe=ne+xe*Y;le<te;le++,pe+=Y)for(let ue=0;ue<V;ue++){let ve=I[pe+ue];W[le*V+ue]=ie[ue]+ce[ue]*(ve<-32767?-32767:ve)}}s.geometry.setAttribute(G,new we(W,V)),Ye&&(Pe.dequantDetail=Pe.dequantDetail||[]).push([s.name,ae,+(performance.now()-K).toFixed(1),N.isInterleavedBufferAttribute?"IL":"BA"])}let Q=s.material?.name;if(Q===fe.materials.houseRoofBoards&&um(s.geometry.attributes.position),Q===fe.materials.houseRoofBoards&&(Qm(s.geometry),Zm(s.geometry)),(Q===fe.materials.houseRoofBoards||Q===fe.materials.houseRoofEdgeTrim||Q?.startsWith(fe.prefixes.housePlaster))&&Ym(s.geometry.attributes.position),Q?.startsWith(fe.prefixes.housePlaster)){let ae=w2(s.geometry);Ye&&ae&&(Pe.posts=ae),y2(s.geometry,we)}let oe=performance.now();s.geometry.boundingBox=null,s.geometry.boundingSphere=null,s.geometry.attributes._tree_id||s.geometry.computeBoundingSphere(),Ye&&(Pe.dequant=Pe.dequant||[]).push([s.name,Math.round(performance.now()-j),"sphere",Math.round(performance.now()-oe)])}if(s.material?.name?.endsWith(fe.substrings.oil)){if(!hn){s.visible=!1;return}s.geometry=s.material.name.includes(fe.substrings.leaf)?hn.leaf:hn.wood;for(let j=s;j&&j!==t;j=j.parent)j.position.set(0,0,0),j.quaternion.identity(),j.scale.set(1,1,1),j.updateMatrix();s.updateWorldMatrix(!0,!1)}if(s.name.includes(fe.substrings.clothes)){let j=s.geometry.attributes.normal;if(j&&!(j.array instanceof Float32Array)){let Q=new Float32Array(j.count*3);for(let oe=0;oe<j.count;oe++)for(let ae=0;ae<3;ae++)Q[oe*3+ae]=j.getComponent(oe,ae);s.geometry.setAttribute("normal",new we(Q,3))}}if(s.name.includes(fe.substrings.bench)){s.position.set(26.8,s.position.y,-2.3),s.updateWorldMatrix(!0,!1),s.geometry.dispose();let j=s.matrixWorld.elements,Q=s.scale;s.geometry=sm(Q,be,(oe,ae)=>kt(j[0]*oe/Q.x+j[8]*ae/Q.z+j[12],j[2]*oe/Q.x+j[10]*ae/Q.z+j[14])-j[13])}s.name.includes(fe.substrings.clothes)&&$2(s,kt),s.material?.name===fe.materials.pier&&(s.geometry.dispose(),s.geometry=V2(be)),s.material?.name===fe.materials.boat&&(s.geometry.dispose(),s.geometry=P2(be));let w=s.material,M=w&&(w.emissiveMap||w.map)||null;M&&(M.colorSpace=rn,s.userData.uniformPlaster=!!w?.name?.startsWith(fe.prefixes.housePlaster),w?.name?.startsWith(fe.prefixes.housePart)&&(M.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()))),yo.has("warp")&&w?.name?.startsWith(fe.prefixes.housePart)&&(s.userData.houseWarp=!0,s.updateWorldMatrix(!0,!1),s.geometry.boundingBox||s.geometry.computeBoundingBox(),Zs.union(s.geometry.boundingBox.clone().applyMatrix4(s.matrixWorld))),s.geometry.attributes.color_1&&(s.geometry.setAttribute("color",s.geometry.attributes.color_1),s.geometry.deleteAttribute("color_1"));let T=!!s.geometry.attributes.color,z=!!w?.name?.includes(fe.substrings.bark),R=!!w?.name?.includes(fe.substrings.leaf),A=!!w?.name?.endsWith(fe.substrings.oil)&&(z||R);A&&R&&(M=Sd());let H=Object.keys(fe.pictures).find(j=>M?.name===fe.pictures[j]);H&&(M=Ed(H),M.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()));let D=R,k=!D&&w&&w.name&&w.name.includes(fe.substrings.petal);if(s.name===fe.nodes.water){Ua=dh({renderer:ze,camera:Se,scene:Te,memoryTier:be,time:qt.t,shadow:Qe,boatWaterline:c3,sun:ut,dev:Ye&&Fe.get("wdev")?Fe.get("wdev").split(","):[],ground:ro,mirror:{MIRROR:_3,MIRROR_KEEP:B1,LOD:Y0,knobs:Je,applyBladeLod:xc,skip:To,leaf:$a,holdFrame:()=>(T1&1)===1,lods:Gn||w1}}),Yo=Ua.mesh,Xo.setRipples(Ua.ripples),s.visible=!1,s.userData.replaced=!0;return}let _=new gt({map:M,vertexColors:D||z?T:T&&!M,side:je,fog:!0});_.name=w?.name||"",w?.name===fe.materials.pier&&U2(_,hr.level),w?.userData.tint&&_.color.setRGB(...w.userData.tint);let L=w?.name===fe.materials.housePaintRetint||w?.name===fe.materials.houseRearDoor;if((L||w?.name?.startsWith(fe.prefixes.houseWindow)&&s.geometry.attributes.position.count===4)&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),vm(s.geometry.boundingBox,L)),(w?.name===fe.materials.boat||w?.name===fe.materials.rope)&&O2(_,s,w.name===fe.materials.rope),!M&&!T&&w&&_.color.copy(w.emissive&&w.emissive.getHex()?w.emissive:w.color),(k||D)&&(s.renderOrder=1),D&&(s.userData.treeCards=!0),z&&(s.userData.treeBark=!0),D&&(_.alphaTest=.5,_.transparent=!1,M||console.warn("tree cards: no atlas texture in the GLB")),w?.name?.startsWith(fe.prefixes.houseWindow)){s.geometry.boundingBox||s.geometry.computeBoundingBox();let j=Ku(s.geometry.boundingBox);s.geometry.attributes.position.count>4&&(_.polygonOffset=!0,_.polygonOffsetFactor=1,_.polygonOffsetUnits=0,s.renderOrder=.5),_.onBeforeCompile=Q=>{Q.uniforms.uWindowSky=h3,Q.uniforms.uSkyShift=vn.shift,Q.uniforms.uSkyNear=vn.near,Q.uniforms.uVisibleSun=ai,Q.uniforms.uVisibleSunOn=R1;let oe=l0.materials[w.name]||{reflection:1,blur:1};Q.uniforms.uGlazing={value:new He(oe.reflection,oe.blur)},Q.uniforms.uRoomPaint=ec,Q.uniforms.uDrape={value:j},Q.uniforms.uRoomSettings={value:new He(oe.interior||0,oe.roomVariation||0)},Q.uniforms.uBlindOpening={value:oe.blindOpening||0},Q.uniforms.uFrontDaylight={value:oe.frontDaylight||0},Q.uniforms.uRoomSun=ut,Q.uniforms.uFrontGlazing={value:oe.frontGlazing||0},Q.uniforms.uSideCurtains={value:oe.sideCurtains||0},Q.uniforms.uGlazingLift={value:oe.lift||0},Q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),Q.fragmentShader=bf+Sf+Mf+Yu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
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
          float shine=(1.-smoothstep(.012,.095,abs(slant-.897)));
          outgoingLight = mix(outgoingLight,sky*.92,px*py*reflectionWeight);
          outgoingLight+=shine*vec3(.072,.079,.081)*px*py;
          {

            vec2 pane=fract(vec2(q.x,uFrontDaylight>0.?q.y:1.-q.y)*2.);
            float film=(1.-smoothstep(.0,.30,pane.y))*(.45+.55*(1.-smoothstep(.0,.32,min(pane.x,1.-pane.x))));
            film*=.75+.25*sin(pane.x*23.+q.y*7.);
            outgoingLight*=mix(vec3(1.),vec3(.66,.64,.58),film*px*py*.384); }
          ${yo.has("house")?`{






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
            ${Xu}

            glassC=mix(glassC,glassC*vec3(.49,.43,.37),shade*mix(.56,.78,max(jamb,lintel)));

            float refl=clamp((.16+.42*pow(1.-abs(dot(n,eye)),5.))*uGlazing.x*(1.-.35*cov),0.,.56);
            glassC=mix(glassC,sky,refl);



            { float sl=xr*.9-yUp*.55+1.6*dot(reflect(-eye,n),acrossW)+.25*wid;
              float gl=(1.-smoothstep(.0,.07,abs(fract(sl*.8)-.5)))*.10+(1.-smoothstep(.0,.02,abs(fract(sl*.8+.09)-.5)))*.06;
              glassC+=vec3(1.,.96,.88)*gl*(.55+.45*smoothstep(.0,.5,facing)); }
            glassC*=.94+.12*wcNoise(q*vec2(90.,120.));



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
          #include <opaque_fragment>`)},_.customProgramCacheKey=()=>"painted-window-glass-v368b"}s.userData.uniformPlaster&&Km(_,Be,bl,ut,Qe,lo,Bt);let B=!!w?.name?.startsWith(fe.prefixes.houseChimney),C=!!w?.name?.startsWith(fe.prefixes.houseFlashing);B&&(s.geometry.dispose(),s.geometry=Ff(be)),(B||C)&&Mm(_,Be,ut,Qe,lo,Bt,C);let P=s.name.includes(fe.substrings.bench);P&&cm(_,ut,Qe,lo,Bt);let F=!!w?.name?.startsWith(fe.prefixes.houseGarden);if(F&&Ji(_,ut,Qe,lo,Bt,null,w.name===fe.materials.doorStep),w?.name?.startsWith(fe.materials.houseSillFlowers)&&(s.visible=!1,s.userData.replaced=!0),s.material=_,s.userData.basic=_,s.userData.oilTree=A,s.userData.keepPainted=F||P||B||C||s.userData.uniformPlaster||T&&!M||k||!A&&(z||R),Us.push(s),Hm(s.name,w?.name)){if(s.castShadow=!(be&&(z||s.name.includes(fe.substrings.clothes))),s.receiveShadow=!0,be&&(z||s.name.includes(fe.substrings.clothes))&&To.push(s),be&&z&&(s.userData.lightenRatio=.1,s.userData.lightenError=.06),be&&s.name.includes(fe.substrings.clothes)&&(s.userData.lightenRatio=.3),s.name.includes(fe.substrings.house)?(Yh(s,Ho.pad,"house"),mo.addOccluder(s)):s.name.includes(fe.substrings.bench)&&Yh(s,Ho.pad),s.name.includes(fe.substrings.bench)){let j=new Z(1,0,0).transformDirection(s.matrixWorld),Q=new Z(0,0,1).transformDirection(s.matrixWorld),oe=s.geometry.boundingBox.getCenter(new Z).applyMatrix4(s.matrixWorld),ae=s.geometry.attributes.position,ee=new Z,K=-1e9;for(let N=0;N<ae.count;N++)K=Math.max(K,ee.fromBufferAttribute(ae,N).applyMatrix4(s.matrixWorld).y);let G=new Map;for(let N=0;N<ae.count;N++){if(ee.fromBufferAttribute(ae,N).applyMatrix4(s.matrixWorld),ee.y<K-.12)continue;let I=ee.clone().sub(oe).dot(j),V=Math.round(I/.05),O=G.get(V);(!O||ee.y>O.y)&&G.set(V,{a:V*.05,y:ee.y,f:ee.clone().sub(oe).dot(Q)})}s1("setPerch",{c:oe,along:j,front:Q,bins:[...G.values()].sort((N,I)=>N.a-I.a)})}else s.name.includes(fe.substrings.clothes)&&ty(s,eh);s.name.includes(fe.substrings.bench)&&mo.addBench(s)}else s.receiveShadow=!0;if(A&&R&&(s.receiveShadow=!0),s.name===fe.nodes.meadow||s.parent?.name===fe.nodes.meadow){let j=a(s).getObjectByName(fe.nodes.meadowTable);if(!(j&&(j.geometry||j.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return wp({o:s,mat:_,name:w?.name,table:j,meshes:Us,homeInverse:o,groundY:kt,ground:ro,footprint:ct?.footprint,half:oc,maxWidth:T3.value,knobs:Je,rootQuant:S1,windify:Wa,breathe:js,expanded:()=>{Pe.meadow=performance.now()}})}if(s.name===fe.nodes.meadowTable||s.parent?.name===fe.nodes.meadowTable){s.visible=!1;return}if(k){s.updateWorldMatrix(!0,!1);let j=new Z;s.matrixWorld.decompose(new Z,new Vt,j);let Q=await ku(s,js,vr.island?kt:null);if(Q){if(_.map=null,_.transparent=!1,Wa(_,"petal",!0,j.toArray(),!1,!0),$0){let ae=s.geometry.attributes._flower_root;$0.attach(s,ee=>{let K=Math.sin(ae.getX(ee)*12.9898+ae.getZ(ee)*78.233)*43758.5453;return K-Math.floor(K)})}s.castShadow=!1;let oe=zu(s,Q,!!$0);oe&&(Qs.push(oe),Us.push(...oe.meshes)),be&&To.push(s,...oe?.meshes||[])}else _.alphaTest=.5,_.forceSinglePass=!0}else if(s.parent&&s.parent.name===fe.nodes.island&&M&&!k){if(ro){let j=Xf(s,o,vr.island,hr.level.value);Mo(j.material,ut,Qe,Bt,{leafy:!0,low:!0}),Te.add(j),no.push(j)}ct&&ct.sampleGround(s),Ho.grid||setTimeout(()=>{Ho.grid||oy(s)},1500)}else if(s.name===fe.nodes.tree||z){Kt.init(hn.box),z1.push(s),Ho.trunk={x:eo[0]+.2,z:eo[2]+.03,r:th,top:Kt.base+.55*Kt.height};let j=Pc(s.geometry);Wa(_,"tree",!1,[1,1,1],!1,!1,!1,j);let Q=new Xa({depthPacking:ja,side:je});Wa(Q,"tree",!1,[1,1,1],!1,!1,!1,j),Q.customProgramCacheKey=()=>"wood-depth-v755";{let oe=_.onBeforeCompile;_.onBeforeCompile=ae=>{oe(ae),ae.uniforms.uBarkFlat=my,ae.vertexShader=cy+ae.vertexShader.replace("#include <project_vertex>",ly+"#include <project_vertex>"),ae.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ae.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}s.customDepthMaterial=Q}else if(D){z1.push(s);let j=Pc(s.geometry);Wa(_,"tree",ss(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,j),A&&R&&fy(M);let Q=_.onBeforeCompile;if(_.onBeforeCompile=oe=>{if(Q&&Q(oe),A){oe.uniforms.uOilSun=ut,oe.uniforms.uOilLive=Bt,oe.uniforms.uCanopyC=O0.centers,oe.uniforms.uCanopyR=O0.radii,oe.uniforms.uCanopyRight=O0.right,oe.uniforms.uCanopyDepth=O0.depth;let ae=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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


            float crownThin(vec3 p,vec3 way) {
              vec3 a=vec3(30.6,10.0,-2.9)-p, b=vec3(32.7,14.1,-3.0)-p, u=cross(a,way), v=cross(b,way);
              return exp(-2.5*exp(-dot(u,u)/4.2)*smoothstep(-1.9,.9,dot(a,way))-1.7*exp(-dot(v,v)/1.7)*smoothstep(-1.2,.6,dot(b,way)));
            }

            float canopySkin(vec3 p) {
              float r=9.;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i]));
              }
              return smoothstep(.35,1.1,r);
            }
            `,ee=be?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",K=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ee&&ee+ae+ws),G=ss(s.geometry,"_leaf_seed");oe.vertexShader=K+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+oe.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ss(s.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${G?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${ee&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),oe.fragmentShader=lo+(ee&&ee+`varying float vShade;
`||ae)+zd+`const float NEAR_LEVEL=${(be?Hc.phone:Hc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+oe.fragmentShader.replace("#include <map_fragment>",Qh).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${ee?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${ee?"own=vShade;":"if(counts)own=meadowShadowFast();"}
              float skyFace=smoothstep(-.57,.63,vOilNormal.y);
              float spray=.5+.5*sin(dot(vLeafRest,vec3(2.17,3.11,2.81))+1.6*r1);
              float brush=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/.216,.64,1.27);
              vec2 xy=vec2(vLeafRest.x+.48*vLeafRest.z,vLeafRest.y-.31*vLeafRest.z);
              vec4 paint=texture2D(uGardenBrush,xy*.34);
              float fine=0., under=0.;
              if(nearLeaf>0.){
                float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);

                vec3 side=normalize(cross(sunDir,vec3(0.,1.,0.)));
                float fleck=smoothstep(.60,.74,texture2D(uGardenBrush,vec2(dot(vOilPosition,side),dot(vOilPosition,cross(side,sunDir)))*.47+vec2(.05,.03)*vCrest).r+.10*(r1-.5))*smoothstep(.10,.55,shell);
                fine=nearLeaf*(.44*(facing-.5)+.22*(shell-.5)+.18*(spray-.5)+.20*(skyFace-.5)-.15*(1.-own)+.22*(paint.r-.5)+.26*(r1-.5)+.16*fleck+.13*smoothstep(.20,.62,through.y)+NEAR_LEVEL);
                under=nearLeaf*smoothstep(.02,.50,dot(normalize(vOilNormal),through));
              }
              vec3 col=paintedCrown(vLeafRest,vSunSide,vClump,r2,fine);
              float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
              if(nearLeaf>0.){
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${ee?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${ee?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}oe.fragmentShader=oe.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},A){let oe=new Xa({depthPacking:ja,map:M,alphaTest:.5,side:je});Wa(oe,"tree",ss(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,j);let ae=oe.onBeforeCompile;oe.onBeforeCompile=ee=>{ae(ee),ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",Qh)},oe.customProgramCacheKey=()=>"leaf-depth-v223-"+s.name,s.customDepthMaterial=oe}_.customProgramCacheKey=()=>"treecards-"+s.name,console.log(`tree cards: ${s.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Kt.height.toFixed(1)} m x ${Kt.uWidth.value.toFixed(1)} m`)}else s.name.includes(fe.substrings.clothes)&&(s.userData.shadowDynamic=!0,Wu(_),st.pending=s);let U=T&&!M&&!F&&!(w?.name||"").startsWith(fe.prefixes.housePart)||k,X=s.userData.uniformPlaster||B||C||P||F||D||U;X||Mo(_,ut,Qe,Bt,{wind:s.name===fe.nodes.tree||z,turf:s.parent?.name===fe.nodes.island,glass:!!w?.name?.startsWith(fe.prefixes.houseWindow),roof:w?.name===fe.materials.roofPaint1||w?.name===fe.materials.roofPaint2,bark:z,soft:s.name.includes(fe.substrings.clothes),stiff:be&&s.name.includes(fe.substrings.clothes),skim:w?.name===fe.materials.boat||w?.name===fe.materials.pier,trim:w?.name===fe.materials.houseRoofEdgeTrim,houseCentre:new Z(...bl.center),ground:s.parent?.name===fe.nodes.island?ro:null,bank:{level:hr.level,time:qt.t},sward:be,breeze:qt}),s.userData.keepPainted=!0,s.userData.shadowRole={material:w?.name,cast:s.castShadow,receive:s.receiveShadow,response:D?"translucent canopy":U?"meadow":X?"authored sun/fill":"shared sun/fill"};let re=s.geometry.userData.lod&&i.get(s.geometry.userData.lod.id),J=s.userData.uniformPlaster?"walls":w?.name===fe.materials.roofPaint1?"roof":null;if(J){r[J]=s;let j=s.geometry.attributes.position;for(let Q of new Set([s.geometry.index,re?.near,re?.far]))Q?.array&&lu(Q.array,oe=>j.getZ(oe)+3.52)}cu(r.roof,r.walls),w?.name===fe.materials.ground&&_.side===je&&(_.side=O1,_.shadowSide=je,fu(s,_,Be)),re&&Gn?re.near?s.userData.lodPending={near:re.near,far:re.far||null}:re.far&&(s.userData.lod={near:s.geometry.index,far:re.far,on:"near"},Gn.add(s)):pn&&!re&&!U&&!D&&!k&&s.geometry.index&&s.geometry.index.count>=t1*3&&pn.push(s),Oa&&!U&&!D&&!k&&s.geometry.index&&s.geometry.index.count>=t1*3&&Oa.push(s)},d=await uy;d&&await $o.ready,hn=d&&Pd(Cd($o,d),{keep:be?$a.keep:1,phone:be});let u=[];t.traverse(s=>{s.isMesh&&u.push(s)});let h=[],f=performance.now();for(let s=0;s<u.length;s++){let x=u[s];performance.now()-f>4&&(Ot({type:"stage",stage:"building",frac:s/u.length}),await Vn(),f=performance.now()),E1=performance.now();let w=performance.now();await l(x),Ye&&h.push([x.name,Math.round(performance.now()-w)])}Ye&&(Pe.visits=h.sort((s,x)=>x[1]-s[1]).slice(0,8)),Pe.visited=performance.now(),Te.add(t),no.push(t),tt.doors=(()=>{let s=t.getObjectByName(fe.nodes.house);return s?Zn.map(x=>s.localToWorld(new Z(...x.at))):[]})(),n&&(tt.view=Bh(n,lt)),tt.door=tt.doors[0]||null;{let s=t.getObjectByName(fe.nodes.house);if(s){s.updateWorldMatrix(!0,!1);let x=s.matrixWorld.clone().invert(),w=new Z;Xo.setKeepOut((M,T)=>(w.set(M,s.matrixWorld.elements[13],T).applyMatrix4(x),w.x>-5.3&&w.x<8.32&&w.z>-8.18&&w.z<1.16))}}Up(tt,{phone:sy,still:Fe.has("capture"),off:Fe.has("nohouse"),plain:Z0,ktx2Code:p1,decodeWorkers:wy,letGo:()=>Ko.releaseMovement(),withTextures:async()=>new gi().setMeshoptDecoder($o).setKTX2Loader(new(await p1()).KTX2Loader().setWorkerLimit(ri).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze)),room:()=>({yieldTask:Vn,THREE:Be,scene:Te,still:Zt,levelsWorker:Fe.has("nolevels")?null:new URL("./simplify-worker.js?v="+Bo,import.meta.url).href,root:t,collide:Ho,memoryTier:be,lookat:L1,pose:Fe.get("interior"),renderer:ze,camera:Se,fly:go,clipAlso:[fe.nodes.meadow,fe.nodes.island],roof:{box:Zs,names:fe}})}),(Fe.has("interior")||Ye&&Fe.has("scroll"))&&tt.load();let p=()=>{--M1===0&&$o.useWorkers?.(0),ei&&ei.dispose()},c=async()=>{let s=w=>Ot({type:"stage",stage:"warming",frac:w}),x;for(let w=0;w<2;w++)try{s(.035),x=await(I0||(qa||B3()).then(M=>t3(M,ri)));break}catch(M){console.warn("meadow load",M),await Promise.allSettled([ki(H3.abs),ki(u3)])}finally{I0=qa=null}if(p(),!x){Vp("The meadow could not load.");return}{s(.09);let w=x.scene;x=null,w.userData.terrainProfile!==Ga.version&&console.warn("meadow: terrain profile "+w.userData.terrainProfile+" vs the core's "+Ga.version);let M=[];w.traverse(T=>{T.isMesh&&M.push(T)});for(let T of M)await js(),await l(T);if(s(.19),ct&&ct.clearMeadow(w,ou),na(w,new Set),En.length&&!Fe.has("capture")){w.updateMatrixWorld(!0);let T=En[0].mesh,z=nu().filter(R=>R!==T.material).map(R=>du(T,R));await gc(Be,ze,Te,w,z,"meadow",null,R=>s(.19+.19*R)).catch(R=>console.warn("meadow staging",R)),bu(w)}Te.add(w),no.push(w),Pe.meadowReady=performance.now(),Eu().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let s=null,x=null;if(t.traverse(M=>{M.isMesh&&M.userData.treeBark&&(s=M),M.isMesh&&M.userData.treeCards&&(x=M)}),x&&hn){let M=Td(x.geometry,"_leaf_seed");$a.attach(x,T=>M.getX(T),!0)}s&&hn&&(s.userData.lod={near:s.geometry.index,far:hn.far,on:"near"},pr.add(s),a1(s,hn.far));let w=s&&await dy;if(w&&(await $o.ready,Jh=Ad(s,_d($o,w),be)),s&&!s.castShadow){let M=Uu(s.geometry.attributes.position,[31.38,Rd+.5,-3.01],10.5);M&&(Te.add(M),To.push(M))}}Pe.twigs=performance.now(),await Vn();let m=Af(t,fe);if(m){if(yo.has("warp"))for(let s of m.spots)s.add(A3(s,Zs));s1("setRoof",m.spots,m.yaw)}t.traverse(s=>{s.isMesh&&s.material?.name===fe.materials.chimneyFlue&&s.material.color.setHex(1971729)});{let s=t.getObjectByName(fe.nodes.house),x=null;if(t.traverse(w=>{w.isMesh&&w.material?.name===fe.materials.doorStep&&(x=w)}),s){s.updateWorldMatrix(!0,!1);let w,M,T=[];s.traverse(F=>{F.material?.name?.startsWith(fe.prefixes.houseWindow)&&F.geometry.attributes.position.count===4&&T.push(F),F.material?.name===fe.materials.houseRearDoor&&(w=F),F.material?.name===fe.materials.housePaintRetint&&(M=F)}),zp(t,fe,s);let z=Cu(),R=N0=Pu(),A=new Kr().setFromMatrix4(s.matrixWorld).invert();for(let F of[z,R])Ji(F.material,ut,Qe,lo,Bt,null,F===R),F.userData.houseWarp=!0,F.castShadow=!0,F.userData.keepPainted=!0,s.add(F),pr.add(F);z.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,z.geometry.boundingSphere.radius+=.09,z.customDepthMaterial=new Xa({depthPacking:ja,side:je});for(let F of[z.material,z.customDepthMaterial])hm(F,It,qt.t,A);let H=F=>Mo(F,ut,Qe,Bt);Jm(Be,H,s,T,!0);{let F=s.getObjectByName("window_beads");F&&As(F.geometry)}[M,w].forEach((F,U)=>{if(F)for(let X of c2(F,Zn[U],H,s))b1?.add(X)});let{w:D,d:k}=Mn,_=s.localToWorld(new Z(Mn.x,0,Mn.z)),L=new Z(1,0,0).transformDirection(s.matrixWorld),B=new Z(0,0,1).transformDirection(s.matrixWorld),C=new He(L.x,L.z).normalize();Uo.c.value.set(_.x,_.z,C.x,C.y),Uo.half.value.set(D/2+.06,k/2+.06),ro&&(ro.uniforms.uStoneFrame.value.copy(Uo.c.value),ro.uniforms.uStoneHalf.value.set(D/2,k/2));let P=s.localToWorld(new Z((lt.x[0]+lt.x[1])/2,0,(lt.z[0]+lt.z[1])/2));Uo.hc.value.set(P.x,P.z,C.x,C.y),Uo.hh.value.set((lt.x[1]-lt.x[0])/2-.42,(lt.z[1]-lt.z[0])/2-.42),ro&&(ro.uniforms.uHomeFrame.value.copy(Uo.hc.value),ro.uniforms.uHomeHalf.value.copy(Uo.hh.value)),x&&g2({planks:x,house:s,slab:{w:D,d:k,at:_,x:L,z:B},light:F=>Ji(F,ut,Qe,lo,Bt),rear:Zn.find(F=>F.tint&&F.frame===fe.materials.doorStep)})}}Ye&&console.info("shadow audit "+JSON.stringify(Us.map(s=>({name:s.name,...s.userData.shadowRole,movingDepth:!!s.customDepthMaterial}))));{let s=t.getObjectByName(fe.nodes.island),x=new et().setFromObject(s||t);It.init(x)}if(window.S=Te,window.RENDERER=ze,window.CAM=Se,window.CTRL=_1,window.PHYS={Wind:oi,Grass:It,Tree:Kt,Cloth:st,Part:K0},W3(!0),Pe.halve0=performance.now(),be){let s=[];yc(Te,x=>s.push(x),Ir);for(let x of s)zi(x,1024)&&await js()}Pe.halve=performance.now();let y=pn&&pn.length?Gh(Te,pn):[],v=Oa&&Oa.length?Uh(Oa):null,E=s=>!!s.material?.name?.includes(fe.substrings.bark),S=s=>!!s.userData.sashRanges||(s.name===fe.nodes.island||s.parent?.name===fe.nodes.island)&&!s.userData.lod?.far||!!s.geometry.attributes._leaf_pivot||!!s.geometry.attributes._root3q||s===st.mesh||s===st.pending;if(Gn&&$n&&!Fe.has("fulldetail")){$s=n1(r1(Te,1500,S));for(let{o:s}of $s)(E(s)||s.name===fe.nodes.island||s.parent?.name===fe.nodes.island)&&(s.userData.keepThin=0)}g1=su(Us,fe),y1=[...g1,...Qs.flatMap(s=>s.meshes).map(s=>({mesh:s,drift:.95}))],N0&&(N0.geometry.computeBoundingBox(),y1.push({mesh:N0,drift:.35}));{let s=t.getObjectByName(fe.nodes.house);s&&(s.updateWorldMatrix(!0,!1),Js=es(s.matrixWorld))}Te.traverse(s=>{let x=Ca(s,fe);x&&Zt.add(s,x)});let b=na(Te,new Set([(st.mesh||st.pending)&&(st.mesh||st.pending).geometry,...y.map(s=>s.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Pe.release=performance.now(),yo.has("warp")){let s=Zs,x={uHB0:{value:s.min.clone()},uHB1:{value:s.max.clone()}},w=T=>{Object.assign(T.uniforms,x);let z=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
`+T.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${z?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},M=T=>{if(T.userData.warped)return;T.userData.warped=!0;let z=T.onBeforeCompile,R=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(A,H)=>{z&&z(A,H),w(A)},T.customProgramCacheKey=()=>R()+"-warp",T.needsUpdate=!0};Te.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let z of Array.isArray(T.material)?T.material:[T.material])M(z);T.castShadow&&(T.customDepthMaterial?M(T.customDepthMaterial):(T.customDepthMaterial=new Xa({depthPacking:ja}),M(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let g=Jh;if(g&&(Te.add(g),no.push(g),Zt.add(g,1),pr.add(g)),ro&&yo.has("grass")){let s=Cm(kt,It,o,ct?.footprint,vr.island);Mo(s.material,ut,Qe,Bt,{leafy:!0}),Te.add(s),no.push(s),Zt.add(s,Ca(s,fe));{let M=Fm(kt,It,(T,z,R)=>oa(T,z,o,ct?.footprint)<R,be);Mo(M.material,ut,Qe,Bt,{turf:!0}),Te.add(M),no.push(M),Zt.add(M,.2),To.push(M)}if(Fe.get("turf")!=="0"){let M=ro.uniforms.uGroundBox.value;Ia=Yp(be?"phone":"desk",{...ro.uniforms,...K0.uniforms,uGardenBrush:Wo(),uTurfSun:ut,uWt:qt.t,uWindMean:qt.spd,uGustDir:qt.gust,uGrassLean:It.uLean,uGrassFlut:It.uFlut,uGrassTex:It.uTex,uGrassMin:It.uMin,uGrassSize:It.uSize,uShMatrix:Qe.matrix,uShMap:Qe.map,uShSize:Qe.size,uShOn:Qe.on,uShLite:Qe.lite},Xp(M,kt,(T,z)=>oa(T,z,o,ct?.footprint)),M),Te.add(Ia.group),no.push(Ia.group),Ye&&(window.TURF=Ia)}let x=o&&Nm(kt,It,o,be,!0,vf.map(M=>M.foot));if(x&&(Mo(x.material,ut,Qe,Bt,{turf:!0}),Te.add(x),no.push(x),Xs.add(x),Zt.add(x,Ca(x,fe))),g){qm(g,kt);let M=Im(g,kt,It,be);Mo(M.material,ut,Qe,Bt,{turf:!0}),Te.add(M),no.push(M),Xs.add(M),Zt.add(M,Ca(M,fe)),be&&To.push(M)}let w=ct&&Um((M,T)=>ct?.ground(M,T)??kt(M,T),It,be);w&&(Mo(w.material,ut,Qe,Bt,{turf:!0}),Te.add(w),no.push(w),Xs.add(w),Zt.add(w,Ca(w,fe)),be&&To.push(w));{let M=v2(kt,hr.level.value,(T,z,R)=>oa(T,z,o,ct?.footprint)<R,be,ct?.SEAT);Mo(M.material,ut,Qe,Bt),Te.add(M),no.push(M),Zt.add(M,.05),be&&To.push(M)}{let M=vd(kt,{level:hr.level,time:qt.t},be);Mo(M.material,ut,Qe,Bt,{leafy:!0}),Te.add(M),no.push(M),M.userData.lod={near:M.geometry.index,far:new we(new M.geometry.index.array.constructor(0),1),on:"near"},U0.add(M),To.push(M);let T=xd(kt,{level:hr.level},be);T.userData.lod={near:T.geometry.index,far:M.userData.lod.far,on:"near"},Te.add(T),no.push(T),U0.add(T),To.push(T)}}(async()=>{Ot({type:"stage",stage:"warming"});let s=Promise.resolve(null);ct&&(s=ct.build().catch(D=>(console.error("station failed",D),null)));try{await c()}catch(D){console.error("meadow",D),In("The meadow could not load.");return}let x=await s;ct&&x&&(pr.add(ct.picnic),pr.add(ct.seat)),await Vn(),pr.update(Se),Xs.update(Se),U0.update(Se);let w=vu(Be,Te,Se,{hides:Js?.from(Se.position)?(D,k)=>!k.userData.houseWarp&&Js.hides(D):null,boxes:D=>Zt.boxesNow(D)});try{await uo.prepare(Te,Se,w.now,xu(ze,Te,Or.light))}catch(D){console.warn("compileAsync",D)}Pe.compiled=performance.now();let M=[];if(yc(Te,D=>{!D.isDataTexture&&!D.isVideoTexture&&!D.isCubeTexture&&D.version&&D.image?.width&&D.image?.height&&D.image.complete!==!1&&M.push(D)}),await pu(ze,M,D=>Ot({type:"stage",stage:"warming",frac:.415+.15*D})),Pe.uploaded=performance.now(),Pe.programs=await yu(ze,Vn),Pe.bindings=performance.now(),!Fe.has("capture")){let D=u.filter(k=>k.visible&&!k.isSkinnedMesh&&!k.geometry.userData.dynamic&&!Array.isArray(k.material)&&k.geometry.attributes.position?.count>=16e3);if(D.length){let k=_=>Ot({type:"stage",stage:"warming",frac:.565+.185*_});await gc(Be,ze,Te,new Ro,D,"island",null,k).catch(_=>console.warn("island staging",_))}}Pe.staged=performance.now(),Ot({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(D=>requestAnimationFrame(D));let T=performance.now();C1(),Pe.warm=[Math.round(performance.now()-T)],Ot({type:"stage",stage:"warming",frac:.94});let z=hu(ze.getContext());if(st.pending){let D=st.pending;await st.prepare(D,Vn),st.pending=null;let k=Vu(L=>Mo(L,ut,Qe,Bt));if(await uo.prepare(Te,Se,[k]),Te.add(k),no.push(k),pr.add(k),be&&(k.castShadow=!1,To.push(k)),!D.castShadow){let L=$u(st);L&&(Te.add(L),To.push(L))}let _=D.userData.lodPending;if(_&&Gn){D.userData.lodPending=null;for(let L of["near","far"])_[L]&&(_[L]=st.line.thin(_[L]));D.userData.lod={near:_.near,far:_.far,on:"near"},D.geometry.setIndex(_.near),Gn.add(D)}}await z,Ot({type:"stage",stage:"warming",frac:1}),await Vn(),Pe.warmed=performance.now(),wc(Te,ze,Ir),setTimeout(()=>wc(Te,ze,Ir),15e3),Pe.ready=performance.now(),setTimeout(()=>gu(ze,w.later,D=>uo.prepareOne(D,Te,Se)).then(D=>{Pe.allPrograms=[D,performance.now()]},D=>console.warn("later shaders",D)).then(()=>Zu(ze,Zo?512:1024)).then(()=>Ju(ze,Zo?512:1024)).catch(D=>console.warn("the close tiles",D)).then(()=>{Pe.tiles=performance.now()}),250),!Fe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let D=document.querySelector("meta[name=rooms]")?.getAttribute("content");D&&!Fe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:D,fetchPriority:"low"}))},4e3),ct&&ct.layout&&s1("setCamp",ct.SEAT,ct.layout),ny(),ct&&x&&import("./host-5VJT5Z2I.js").then(({createSeat:D})=>{Lt=D({renderer:ze,camera:Se,scene:Te,station:ct,sea:Yo,pano:vn.panoTex,warm:k=>uo.prepare(Te,Se,k),lens:(k,_,L)=>{A1.hold=1-k,Se.near=1.5+(L-1.5)*k,Se.fov=go.fov0+(_-go.fov0)*k,tc()},onChange:k=>{Xo.setQuiet(k),k?Ko.releaseMovement():Ko.syncFromCamera()}}),Ye&&(window.FISHSEAT=Lt),Lt&&Fe.get("fish")==="seat"&&Lt.sit()}).catch(D=>console.warn("the fishing seat did not load",D)),ct&&Ye&&(window.STATION=ct);let R=(D,k)=>Math.round(Pe[k]-Pe[D]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Pe;let A=document.getElementById("loading");if(A.style.opacity=0,setTimeout(()=>A.remove(),700),Ot({type:"ready"}),P3.ready(),Gn&&!Fe.has("fulldetail")&&X2(Te),J0.ready(),Ye&&Fe.get("off")){let D=new Set(Fe.get("off").split(","));if(D.has("post")&&F3(!1),D.has("mirror")&&(Je.noMirror=!0),D.has("shadow")&&(ze.shadowMap.enabled=!1),D.has("meadow"))for(let{mesh:k}of En)k.visible=!1;D.has("tree")&&Te.traverse(k=>{k.isMesh&&k.geometry.attributes._tree_id&&(k.visible=!1)}),D.has("water")&&Yo&&(Yo.visible=!1),console.info("off: "+[...D].join(", "))}if(import("./fish-body-DE3OQLSD.js").then(({fishGeometry:D})=>Xo.leap.setBody(D())).catch(D=>console.warn("the fish did not load; none leaps",D)),v){for(let D of v)Zt.has(D.o)&&(D.corners=D.positions.slice());Pe.lightenPending=!0,$h(v,{workerUrl:new URL("./simplify-worker.js?v="+Bo,import.meta.url).href,ratio:.04,error:.4,later:Ys.add,fine:{errors:iy,moving:[st.mesh,st.pending]}}).then(D=>{Pe.mirrorFar=D;for(let k of v)k.o.userData.lod&&Ys.add(()=>w1.add(k.o)),k.corners&&(Zt.levelsOf(k.o,k.corners),k.corners=null);console.info("mirror levels (desktop): "+D.map(k=>`${k[0]} ${k[1]} -> ${k[2]}`).join("; ")+` in ${D[0]?D[0][3]:0} ms`)},D=>console.warn("mirror levels failed; the mirror keeps every triangle",D)).finally(()=>{Pe.lightenPending=!1})}let H=()=>{if(!$s)return;let D=r1(Te,1500,_=>S(_)||$s.some(L=>L.o===_)).filter(_=>_.geometry.attributes.position.array),k=st.mesh?.userData.lod?[st.mesh]:[];jh([...$s,...n1([...D,...k])],{workerUrl:new URL("./simplify-worker.js?v="+Bo,import.meta.url).href,each:_=>{_.o.userData.lod.fine&&Ys.add(()=>b1.add(_.o)),Zt.has(_.o)&&Zt.levelsOf(_.o,_.positions)}}).then(_=>{Pe.eyeLevels=_,console.info("eye levels (phone): "+_.map(L=>L.join(" ")).join("; ")+` in ${_.ms} ms`)},_=>console.warn("no eye levels; the near ones stay",_))};if(pn?.length||H(),pn&&pn.length){Pe.lightenPending=!0;let D=(st.mesh||st.pending)&&(st.mesh||st.pending).geometry;Vh(pn,y,{workerUrl:new URL("./simplify-worker.js?v="+Bo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([D])}).then(k=>{Pe.lightened=k;for(let _ of pn)_.userData.lod&&(Ys.add(()=>Gn.add(_)),Zt.levelsOf(_));console.info("lightened (phone): "+k.map(_=>`${_[0]} ${_[1]} -> ${_[2]} near / ${_[3]} far tris`).join("; ")+` in ${k[0]?k[0][4]:0} ms`)},k=>{console.warn("lightening failed; the phone keeps every triangle",k),na(Te,new Set([(st.mesh||st.pending)&&(st.mesh||st.pending).geometry]))}).finally(()=>{Pe.lightenPending=!1,Pe.lighten=performance.now(),H()})}if(jo.readyAt||(jo.readyAt=performance.now()),be){let D=new Xt,k=new _e,_=new ao;st.seen=()=>{let L=st.mesh;return!L||L.castShadow||!L.visible?!!L&&L.castShadow:(L.geometry.boundingSphere||L.geometry.computeBoundingSphere(),_.copy(L.geometry.boundingSphere).applyMatrix4(L.matrixWorld),_.radius+=1,k.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),D.setFromProjectionMatrix(k),D.intersectsSphere(_))}}Fe.get("tier")==="phone"&&Qo.wholeLadder()})()},e=>{ki(m1),console.error("island_world.glb failed to parse",e),In("The island could not load.")});var C3=!0,uo=ih({renderer:ze,samples:Ye&&+Fe.get("msaa")||(be&&!k1?4:2),halfKuwahara:!1});m3=!0;mu(uo.target);Ye&&(window.POST=uo);var P3=Jp({renderer:ze,scene:Te,extraTextures:Ir,build:Bo,overlay:Fe.has("stats"),tier:()=>({memory:be,touch:document.body.classList.contains("touch"),applied:jo.applied,ladderOn:jo.on}),load:()=>Pe,targets:()=>{let e=ze.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...uo.targets()),Yo){let n=Yo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Or.light&&Or.light.shadow.map&&t.push({name:"shadow",w:Or.light.shadow.mapSize.x,h:Or.light.shadow.mapSize.y,bpp:8}),ti.cache&&t.push({name:"shadow cache",w:ti.cache.width,h:ti.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(qt.on=!1);w3();function F3(e){C3=e}var{SUN:Or,placeSun:Sy,setLiveLight:W3,updateShadowMapSize:My,updateShadowUniforms:Ey}=gh({scene:Te,oilSun:ut,plasterLive:Bt,visibleSunOn:R1,shadow:Qe,knobs:Je}),ti=bh({renderer:ze,light:Or.light,knobs:Je,on:Qe.on});Ye&&(window.SHADOW_CACHE=ti);{let e=ze.shadowMap,t=e.render,n=Kt,o=new He,r=n.uBranch.value.map(()=>new He);e.render=function(...i){if(!(be&&Je.shadowHold&&Je.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=n.uFlutter.value,l=[at.heave.value,at.roll.value,at.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,at.heave.value=at.roll.value=at.pitch.value=0;try{return t.apply(this,i)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(r[u])),n.uFlutter.value=a,[at.heave.value,at.roll.value,at.pitch.value]=l}}}if(Ye){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Z,MathUtils:Po,camera:Se,FLY:go,setCamMode:y3,restoreHero:D1,LOOKAT:L1,HOME_DROP:v3,postMat:uo.material,Wind:oi,WIND:qt,placeSun:Sy,HORIZON:A1,applyHorizon:tc,COLLIDE:Ho,groundY:kt,windowVariants:l0,TERRAIN_PROFILE:Ga,setPainterly:F3,setLiveLight:W3,VISIBLE_SUN:ai,BUILD:Bo})}var zy=document.getElementById("fps"),f1=0,u1=performance.now(),Nr=performance.now(),Wr=0,Ks=0,Na=Zo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Nr=performance.now()},{passive:!0});var o3=0,q0=performance.now(),d1=new Z;function N3(){if(!tt.door||tt.state==="ready"||tt.pending||Fe.has("nohouse"))return;Se.getWorldDirection(d1);let e=!1;for(let t of tt.doors){let n=t.x-Se.position.x,o=t.z-Se.position.z,r=Math.hypot(n,o);r>30||Math.abs(Se.position.y-t.y)>3||(tt.state==="idle"&&r<20&&tt.prefetch(),r<4.5&&n*d1.x+o*d1.z>.35*r&&(e=!0))}tt.byDoor=e,e?wn().show(tt.state==="failed"?"try again":pf.in,()=>{go.on||y3("fly"),Ko.releaseMovement(),tt.pending=!0,wn().show("0%",null),tt.state==="failed"&&(tt.state="idle"),tt.load()}):wn().hide()}var G0=wu(ze.getContext()),n3={position:new Z,rotation:new Vt,projection:new _e,w:0,h:0,remember(){this.position.copy(Se.position),this.rotation.copy(Se.quaternion),this.projection.copy(Se.projectionMatrix),this.w=ze.domElement.width,this.h=ze.domElement.height},unchanged(){return this.w===ze.domElement.width&&this.h===ze.domElement.height&&this.position.distanceToSquared(Se.position)<1e-8&&1-Math.abs(this.rotation.dot(Se.quaternion))<1e-10&&this.projection.equals(Se.projectionMatrix)}};ze.setAnimationLoop(e=>{if(!Pe.ready)return;let t=window.SCROLL;if(t?.busy&&(Nr=performance.now(),t.inside)){Ks=Wr=0,q0=Nr,t.frame(e);return}let n=G0.ready(),o=performance.now(),r=tt.pending&&tt.state==="loading";if(r&&(wn().show(Math.min(99,Math.round(100*tt.progress))+"%",null),(!n||!Qo.resizePending)&&n3.unchanged()&&(G0.slow||tt.view?.covered(Se)))){Ks=Wr=0,q0=o;return}(Ko.active()||Lt&&Lt.moving)&&(Nr=o);let i=!(Lt&&Lt.busy)&&!Va?.busy&&o-Nr>(Na?2e4:2e3),a=Je.dragFps!==!1&&o-Nr<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?Na?1e3/30:1e3/60:Na?1e3/20:1e3/30,u=r?1e3/12:i?d:Na&&!a?1e3/30:0;if(Ye&&(window.__rest={idle:i,minInterval:u,sinceInput:Math.round(o-Nr),touch:Na}),e>0||(e=o),u||(Wr=0),u){if(e<Wr-4)return;Wr=e-Wr>u?e+u:Wr+u}let h=performance.now(),f=Ks?e-Ks:h-q0;Ks=e;let p=f/1e3,c=Math.min(p,i?1/15:1/30),m=Math.min(p,.1);jo.on&&jo.readyAt&&h-jo.readyAt>3e3&&!i&&!r&&Qo.tierStep(f,h,Na?40:20),jo.readyAt&&P3.frame(f),q0=h,qt.on&&(o3+=c,oi.step(c),It.step(c),Kt.step(c),st.step(c)),qt.t.value=o3,vn.update(m),Xo.update(m),X0?.update(m),n&&O3(),Lt&&Lt.busy?Lt.tick(m):(go.on?S3(m):M3(m),N3(),mo.tick(m)),Va?.tick(m),K0.update(Se.position,h/1e3),h-u1>=500&&(zy.textContent=`${Math.round(f1*1e3/(h-u1))} fps \xB7 wind ${oi.U.toFixed(1)} m/s`,f1=0,u1=h),!go.on&&!(Lt&&Lt.busy)&&(_1.update(),b3(null)),Lt&&Lt.near(Se.position),ay(),n&&(f1++,C1(e),t?.busy&&t.after(c),tt.state==="loading"||tt.state==="idle"&&tt.byDoor?(n3.remember(),G0.submitted()):G0.clear())});var V0=!0,r3=-1,a3=0,T1=0;function O3(){Qo.resizeForFrame()&&(Se.aspect=innerWidth/innerHeight,go.fov0=g3(Se.aspect),Lt?.busy||(Se.fov=go.fov0),tc(),mo.refit())}function C1(e=performance.now()){Qo.resizePending&&O3(),window.HOUSE_WALK?.cat?.advance(e),T1++,Ys.look(Se);let t=.5*ze.domElement.height*Math.abs(Se.projectionMatrix.elements[5]),n=$a.update(Math.hypot(Se.position.x-Kt.cx,Se.position.z-Kt.cz),t);if($a.main(),be){$0.update(Se);let l=Gn.update(Se),d=performance.now();(Je.shadowHold&&Je.shadowEveryFrame!==!0?l||ti.stats.away||Math.abs(n-r3)>.05||d-a3>4e3:Je.shadowEveryFrame!==!1||(T1&1)===1)&&(V0=!0,r3=n,a3=d),ze.shadowMap.autoUpdate=!1,ze.shadowMap.needsUpdate=V0,V0=!1}pr.update(Se)&&(V0=!0),Je.eyeLevel!==!1&&(w1||b1)?.eye(Se,t,Je.eyePx),Xs.update(Se),U0.update(Se),Je.insectSight!==!1?Xo.insects.look(Se):Xo.insects.show();for(let l of Qs)l.update(Se);Ua&&Ua.updateCamera(Se,hr.level,Lt?.busy,Lt&&ct.SEAT),My(),Ey(),N2(qt.t.value),Y0.value=Je.lodOff?0:1,Je.mirrorKeep!==void 0&&(B1.value=Je.mirrorKeep),xc(Se,1,Y0.value>=.5,Je.lodRangeOff),Ia?.update(Se,ze);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:tt.byDoor)&&Je.doorView!==!1&&tt.view,i=Je.roomView!==!1&&o?.windows,a=Lt?.seated&&!be&&ze.shadowMap.autoUpdate&&Je.bankShadows!==!1&&Sh(Se,ut.value,Kt);try{if(a)for(let d of z1)d.castShadow&&(l1.push(d),d.castShadow=!1);let l=Je.sightLines===!1?null:g1;r&&r.begin(Se,Yo,En,Qs,l),i&&i.begin(Se,o.doors,ze.shadowMap,no,Yo,En,Qs,Je.roomInMirror?null:To,Je.roomRanges!==!1,l,tt.view,Je.storeys!==!1?o.storeys:null),Je.turfCut!==!1&&Ia?.cut(p3(Se)),C3?uo.render(Te,Se,Je):ze.render(Te,Se)}finally{for(;l1.length;)l1.pop().castShadow=!0;J4(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=C1;Ye&&(window.BODIES=Zt);window.STEP=e=>{go.on?S3(e):M3(e),N3()};window.HOUSE=tt;i3();
