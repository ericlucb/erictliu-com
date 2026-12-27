import{a as bi,b as gc,c as Bf,d as yc,e as Cf,f as No,g as Sn,h as Pf,i as Ff,j as Wf,k as Nf}from"./chunk-36MQXZPQ.js";import{$ as aa,A as fu,B as ki,E as uu,I as du,J as mu,K as pu,M as hu,O as vu,Q as xu,S as Ri,T as gu,U as yu,V as wu,W as bu,X as Su,Y as Mu,Z as Eu,a as he,aa as zu,b as Qe,ba as Ec,c as Qa,ca as _i,d as gf,da as zc,ea as Tu,f as Qn,fa as ku,ga as Ai,h as Jn,ha as Ru,i as er,ia as Li,j as ta,k as oa,l as Mi,m as zn,n as bc,o as ou,p as Sc,q as zi,r as Ti,s as nu,t as ru,u as au,v as su,w as iu,x as Mc,y as cu,z as lu}from"./chunk-LEACSXLN.js";import{A as ra,B as Zf,C as Qf,E as Jf,a as yf,c as wf,d as Rf,e as _f,f as mt,g as Af,h as Lf,i as Si,j as Df,k as Hf,l as wo,n as qf,o as Gf,p as Vf,q as Uf,r as $f,s as jf,t as Kf,u as tr,v as Mn,w as Xf,x as En,y as Ei,z as Yf}from"./chunk-F34EFM5X.js";import{a as xc,b as Zn,c as lt,d as xf,e as bn,h as Wo,i as yi}from"./chunk-M4LJYVAQ.js";import{a as Ef,b as zf,c as Tf,f as kf,g as na,i as Of,j as If,k as wc,l as eu,m as tu}from"./chunk-W4IHCIRQ.js";import{a as Qt,d as Qr}from"./chunk-MBX5C3RE.js";import{a as Jr,b as ea,c as bf,d as wi,e as Sf,f as Mf}from"./chunk-BAVQYEY7.js";import{A as ui,Aa as ef,B as di,Ba as Ge,C as Y1,Ca as Ve,D as Z1,Da as Ae,E as Kn,F as Xr,Fa as tf,Fb as df,Ga as dt,Gb as mf,H as Q1,Ha as pi,Ia as hi,Ja as Yt,Jb as pf,Ka as Fo,Lb as hf,Ma as of,Na as vi,Oa as Ya,Ob as vf,Pa as yo,Qa as nf,Qb as He,Ra as rf,Sa as wn,Ta as af,Ua as Za,X as Ka,Ya as Yn,Z as rn,_a as sf,ab as cf,bb as lf,c as I1,ca as mi,d as q1,da as vc,e as G1,fa as Po,fb as ff,g as je,ga as Be,ha as Yr,i as V1,k as U1,ka as Tt,kb as xi,la as Xn,m as $1,na as Ut,nb as gi,o as j1,oa as Z,ob as uf,pa as et,qa as ao,r as K1,ra as J1,s as X1,sa as _e,t as fi,ua as Zr,v as yn,va as Oe,xa as gt,y as nn,ya as Xa,za as we}from"./chunk-3CJ6TN35.js";import"./chunk-WOT6VMZA.js";var sa=[7,17];function _u(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,s=o.index;if(!r||!s)return null;let a=[],l=[],d=new Map,u=o.attributes.position,h=new Z;for(let z=0;z<s.count;z+=3){let b=s.getX(z),w=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),g=d.get(w);g||(g={box:new et,indices:[],ordinal:[],far:[],starts:[]},d.set(w,g));let S=t?.get(b);if(S){for(let y=0;y<S.length;y+=3)l.push(z),g.starts.push(z);g.far.push(...S),a.push(...S)}g.ordinal.push(z);for(let y=z;y<z+3;y++){let f=s.getX(y);g.box.expandByPoint(h.fromBufferAttribute(u,f)),g.indices.push(f)}}if(d.size<2)return null;let c=a.length?Uint32Array.from(l):null;c&&o.setIndex(new we(new s.array.constructor(a),1));let p=e.matrixWorld.getMaxScaleOnAxis(),i=[];for(let[z,b]of d){let w=new Ve;for(let[T,M]of Object.entries(o.attributes))w.setAttribute(T,M);let g=b.indices.length,S=new s.array.constructor(g+b.far.length);S.set(b.indices),S.set(b.far,g),w.setIndex(new we(S,1)),w.setDrawRange(0,g),w.boundingBox=b.box,w.boundingSphere=b.box.getBoundingSphere(new ao);let y=b.box.clone().applyMatrix4(e.matrixWorld).getSize(h);w.boundingSphere.radius=(y.length()*.5+.52)/p;let f=new Ae(w,e.material);f.name=e.name+"_field_"+z,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),f.updateMatrix(),f.matrixAutoUpdate=!1,f.customDepthMaterial=e.customDepthMaterial,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,f.renderOrder=e.renderOrder,f.userData=e.userData,e.parent.add(f);let E=b.box.clone().applyMatrix4(e.matrixWorld);i.push({mesh:f,ordinal:Uint32Array.from(b.ordinal),offset:g,region:E,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let m=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(z,b){let w=0,g=z.length;for(;w<g;){let S=w+g>>>1;z[S]<b?w=S+1:g=S}return w*3}function v(z){let b=n?o.drawRange.count:1/0,w=z.position.distanceTo(m.center)>m.radius+21;e.visible=w,w&&c&&o.setDrawRange(0,x(c,b));for(let g of i){let{mesh:S,ordinal:y,offset:f,region:E,far:T}=g;if(w){g.small=!!T,S.visible=!1;continue}let M=T?E.distanceToPoint(z.position):0;if(n&&T&&M>sa[0]&&M<sa[1]){let A=T[Math.min(T.length-1,Math.floor(T.length*(M-sa[0])/(sa[1]-sa[0])))],H=x(y,A),C=x(T,A);g.small=!1,S.geometry.setDrawRange(H,f-H+C),S.visible=!0;continue}g.small=T&&M>(n?sa[1]-.01:g.small?15:19);let k=x(g.small?T:y,b);S.geometry.setDrawRange(g.small?f:0,k),S.visible=k!==0}}return{meshes:i.map(z=>z.mesh),update:v}}var Ja=2*Math.PI,{sin:Oo,cos:ia}=Math,wr=e=>e-Math.floor(e),ca=e=>Math.min(1,Math.max(0,e));function ev(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),r=[];for(let s=0;s<o.length;s+=8)r.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return r}var Au=.165;function tv(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Au))return e;let s=Math.hypot(10-n,-1-o),a=(10-n)/s,l=(-1-o)/s;for(let d=0;d<30;d++){n+=.12*a,o+=.12*l;let u=t(n,o);if(u>=Au)return{...e,x:n+.25*a,z:o+.25*l,y:e.y+(t(n+.25*a,o+.25*l)??u)-r}}return e}async function Lu(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,s=ev(o.userData.plants),a=new Z,l=e.matrixWorld.clone().invert(),d=s.length*86,u=new Float32Array(d*3),h=new Float32Array(d*3),c=new Uint16Array(d*2),p=new Uint16Array(d),i=new Uint8Array(d),m=new Uint8Array(d),x=new Uint8Array(d),v=new Uint32Array(s.length*3*80),z=0,b=0,w=0;function g(y,f,E){v[b++]=y,v[b++]=f,v[b++]=E}for(let y of s){let O=function(ye,We,Ue,Rt,rt,St,Mt,_t){let $e=z++;return a.set(ye,We,Ue).applyMatrix4(l),u[$e*3]=a.x,u[$e*3+1]=a.y,u[$e*3+2]=a.z,h[$e*3]=E,h[$e*3+1]=T,h[$e*3+2]=M,c[2*$e]=Math.round(65535*ca(St)),c[2*$e+1]=Math.round(65535*ca(Mt)),p[$e]=Math.round(65535*ca(Rt)),i[$e]=rt,x[$e]=J,m[$e]=Math.round(255*ca(_t/1.5)),$e},oe=function(ye,We,Ue,Rt,rt){let St=O(ye,We,Ue,Rt,0,0,rt,.74);O(ye,We,Ue,Rt,0,1,rt,1.08),X>=0&&(g(X,X+1,St),g(St,X+1,St+1)),(rt===0||rt===.61||rt===.95||rt===1)&&F.push(St),X=St},ee=function(ye,We,Ue,Rt,rt,St,Mt,_t){let $e=ia(ye),Ct=Oo(ye),At=We*$e-Ue*Ct,Pt=We*Ct+Ue*$e,Dt=At*ce+Rt*ge;return O(U+Q*(L*Dt-D*Pt),q+Q*(Rt*ce-At*ge),N+Q*(D*Dt+L*Pt),1,rt,St,Mt,_t)},f=n?tv(y,n):y;w&&!(w%32)&&await t(),w++;let{x:E,y:T,z:M}=f,k=wr(Oo(21.92*E+43.17*M)*31415.926),A=wr(k*23.47),H=wr(k*137.16),C=wr(k*317.13)*Ja,L=ia(C),D=Oo(C),R=Oo(1.13*E+.62*M)*Oo(.84*M-.45*E),_=k<.1+.15*Math.max(0,R)?3:k>.96+.1*Math.min(0,R)?4:f.yellow??A>.5?2:1,B=_===4,P=_===2,W=_===3,j=f.n&&f.h/f.n>.13&&f.h/f.n<.65,ne=.62*(j?f.h/f.n:.32+.1*A)*(.96+.28*(H-.42)+.068*R+(B?.19:P?-.04:W?-.08:0)),Q=(.046+.018*A)*ca(ne*3.8+.14)*(B?.66:W?.77:P?.87:1),J=Math.round(255*ca(ne*2.45)),ae=j?Math.min(.76,.57*ne/Math.max(.001,Math.hypot(f.dx,f.dz)/f.n)):0,te=j?f.dx*ae/f.n:.07*L,re=j?f.dz*ae/f.n:.07*D,Y=(B?.07:.022)+.012*A,U=E+te+L*Y,q=T+ne,N=M+re+D*Y,V=z,I=[],F=[];r.set(V,I);let X=-1;for(let ye of[0,.32,.61,.82]){let We=ye*ye,Ue=ye*(1.16-.16*ye),Rt=B?.028*We:Y*We,rt=E+te*Ue+L*Rt,St=T+ye*ne,Mt=M+re*Ue+D*Rt;if(oe(rt,St,Mt,We,ye),ye===0||ye>.7)continue;let _t=C+(ye<.5?2.56:-.42)+H*.8,$e=ia(_t),Ct=Oo(_t),At=(ye<.5?.096:.072)*(.71+.49*A),Pt=(G,K,se,de)=>O(rt+($e*G-Ct*K)*At,St+se*At,Mt+(Ct*G+$e*K)*At,We,6,.5+K*1.98,G,de),Dt=Pt(0,0,0,.67),Ht=Pt(.51,-.24,.37,.87),_o=Pt(.52,0,.31,1.18),Jo=Pt(.55,.22,.4,.74),Co=Pt(1,0,.73+H*.19,1.21);I.push(Dt,Ht,Co,Dt,Co,Jo),g(Dt,Ht,_o),g(Dt,_o,Jo),g(Ht,Co,_o),g(_o,Co,Jo)}B&&(oe(U-.073*L,q+.002,N-.073*D,.86,.91),oe(U-.046*L,q+.026,N-.046*D,.96,.95),oe(U-.022*L,q+.014,N-.022*D,.995,.98)),oe(U,q,N,1,1);for(let ye=1;ye<F.length;ye++){let We=F[ye-1],Ue=F[ye];I.push(We,We+1,Ue,Ue,We+1,Ue+1)}let ie=B?1.85+.28*A:.108+.5*wr(k*52.1),ce=ia(ie),ge=Oo(ie),le=ee(0,0,0,-.145,7,.5,0,.68),ve=z;for(let ye=0;ye<5;ye++)ee(ye*Ja/5,.306,0,.066,7,ye/4,1,.89+.19*Oo(ye*3+C));for(let ye=0;ye<5;ye++)g(le,ve+ye,ve+(ye+1)%5);let ue=B||P||W?5:8,xe=B?1.25:P?.71:W?.28:.31+.12*H,pe=ee(0,0,0,0,_,.5,0,.73),Ee=[];for(let ye=0;ye<ue;ye++){let We=k*Ja+Ja*ye/ue,Ue=.91+.167*wr(k*27+9.13*ye),Rt=(W?.335:B?.548:P?.5:.271)*Ue,rt=xe*(.77+.47*wr(ye*4.31+17*k)),St=.99+.161*ia(We+C-.45)+.103*Oo(ye*71.3+k),Mt=(Ht,_o,Jo,Co)=>ee(We,Ht*Ue,_o*Rt,Jo,_,.5+.5*_o,Ht,Co*St),_t=Mt(.43,-.89,.39*rt,.85),$e=Mt(.45,.91,.42*rt,.98),Ct=Mt(.748,-1,.8*rt+.09,1.12),At=Mt(.787,.98,.82*rt+.073,.96),Pt=Mt(.96,-.491,rt+.032,1.18),Dt=Mt(1,.4,.906*rt,1.02);if(Ee.push(Ct,Dt),P||B){let Ht=Mt(.591,0,.34*rt,.81);g(pe,_t,Ht),g(pe,Ht,$e),g(_t,Ct,Ht),g(Ct,Pt,Ht),g(Ht,Pt,Dt),g(Ht,Dt,At),g(Ht,At,$e)}else g(pe,_t,$e),g(_t,Ct,Pt),g(_t,Pt,$e),g($e,Pt,Dt),g($e,Dt,At)}for(let ye=0;ye<Ee.length;ye++)I.push(pe,Ee[ye],Ee[(ye+1)%Ee.length]);let Me=ee(0,0,0,0,5,.5,.5,.48),Le=ee(0,0,0,B?.53:P?.302:.244,5,.5,.5,1.19),Ne=z,nt=B?5:P?6:8,ft=B?.107:P?.163:.193+.022*A,bt=B?.344:P?.192:.122;for(let ye=0;ye<nt;ye++){let We=Ja*ye/nt;ee(We,ft,0,bt+.025*(ye%2),5,.5+.5*ia(We),.5+.5*Oo(We),.89+.137*Oo(We))}for(let ye=0;ye<nt;ye++){let We=Ne+ye,Ue=Ne+(ye+1)%nt;g(Le,We,Ue),g(Me,Ue,We)}}if(z>d||b>v.length)throw Error("Flower field exceeded its bounds");let S=(y,f,E,T=!1)=>o.setAttribute(y,new we(f.subarray(0,z*E),E,T));return S("position",u,3),S("_flower_root",h,3),S("uv",c,2,!0),S("_flower_flex",p,1,!0),S("flowerForm",i,1),S("flowerWind",x,1,!0),S("flowerTone",m,1,!0),o.deleteAttribute("normal"),o.setIndex(new we(z<=65535?Uint16Array.from(v.subarray(0,b)):v.subarray(0,b),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var Du=`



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
`;var ov=.35,nv=.7,es={top:7.75,fall:.812,ridge:-3.52};function rv(e=0){let t=ov+e,[n,o]=lt.x,[r,s]=lt.z,a=Math.SQRT1_2,l=Math.hypot(1,es.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let h of[1,-1]){let c=u>0?o-t:n+t,p=h>0?s-t:r+t;d.push([u*a,0,h*a,a*(u*c+h*p-nv)])}for(let u of[1,-1])d.push([0,1/l,u*es.fall/l,(es.top-1.3*e+u*es.fall*es.ridge)/l]);return d}var av=.55;function ts(e,t=0){let n=t?null:ts(e,av),o=new Yr().setFromMatrix4(e),r=new Z().setFromMatrixPosition(e),s=new Z,a=rv(t).map(([b,w,g,S])=>(s.set(b,w,g).applyMatrix3(o),[s.x,s.y,s.z,S+s.dot(r)])),l=a.length,d=new Float64Array(l),u=Float64Array.from(a.flat()),h=e.clone().invert(),c=0,p=0,i=0;function m(b){if(s.copy(b).applyMatrix4(h),s.x>lt.x[0]-.1&&s.x<lt.x[1]+.1&&s.z>lt.z[0]-.1&&s.z<lt.z[1]+.1)return!1;n?.from(b),c=b.x,p=b.y,i=b.z;for(let w=0;w<l;w++)d[w]=a[w][0]*c+a[w][1]*p+a[w][2]*i-a[w][3];return!0}function x(b,w,g){let S=0,y=1;for(let f=0,E=0;f<l;f++,E+=4){let T=d[f],M=u[E]*b+u[E+1]*w+u[E+2]*g-u[E+3];if(T>0){if(M>=0)return!1;let k=T/(T-M);k>S&&(S=k)}else if(M>0){let k=T/(T-M);k<y&&(y=k)}if(S>=y)return!1}return!0}function v({min:b,max:w}){if(!x((b.x+w.x)/2,(b.y+w.y)/2,(b.z+w.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?w.x:b.x,g&2?w.y:b.y,g&4?w.z:b.z))return!1;return!0}function z({min:b,max:w}){for(let g=0,S=0;g<l;g++,S+=4)if(d[g]>0&&u[S]*(u[S]>0?b.x:w.x)+u[S+1]*(u[S+1]>0?b.y:w.y)+u[S+2]*(u[S+2]>0?b.z:w.z)-u[S+3]>=0)return!0;return!1}return{from:m,hides:v,apart:z,through:x,solid:!0,self:n}}var{cos:Di,sin:la,abs:Hu,PI:sv}=Math,Tn=-1.921;function Bu(e,t,n){function l(h,c,p,i,m,x,v=.004){let z=he(...h),b=he(...c).sub(z),w=b.length();b.normalize();let g=(Hu(b.y)>.92?he(0,0,1):he(0,1,0)).cross(b).normalize(),S=b.clone().cross(g),y=p/2,f=i/2,E=v,T=[[-y,-f+E],[-y+E,-f],[y-E,-f],[y,-f+E],[y,f-E],[y-E,f],[-y+E,f],[-y,f-E]],M=la(8*x)*.246,k=Di(7*x)*.726,A=(C,L)=>{let[D,R]=T[L%8],_=z.clone().addScaledVector(b,w*C).addScaledVector(g,D).addScaledVector(S,R),B=_.z<.798?.63:1,P=.53+.29*(1+R/f)+.18*Hu(D)/y+.06*Di(x);return t(_,m,B*P,w*(C-.5)+M,k+.73*R+.64*D,-42,x)},H=e.mark().vertex;for(let C=0;C<8;C++)A(0,C),A(1,C);for(let C=0;C<8;C++){let L=H+C*2,D=H+(C+1)%8*2;e.face(L,D,L+1,D+1,!1),C>0&&C<7&&(e.face(H,D,L,void 0,!1),e.face(H+1,L+1,D+1,void 0,!1))}for(let C=0;C<16;C+=4){let L=H+C,D=H+(C+4)%16;e.farFace(L,D,L+1,D+1)}e.farFace(H,H+12,H+4,H+8),e.farFace(H+1,H+5,H+13,H+9)}function d(h,c,p,i){e.grid(3,8,(m,x)=>{let v=Qe*m,z=i*(1-.93*x*x*x),b=he(h+z*Di(v),c+z*la(v),p+i*(1.71*x-1.56*x*x)-.001);t(b,x===1?5650464:x>0?13215074:5390387,.95+.31*la(v))},!1)}let u=Tn;for(let h of[-1,1]){let c=u+h*.322;l([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),l([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),l([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),d(c,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let c=u+h*.474;l([c,.497,.747],[c,.497,1.023],.036,.177,8476727,h+4),l([c,.59,.74],[c,.59,1.028],.058,.03,9727815,h+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let c of[.461,.536])d(u+h*.466,c,1.057,.006);e.grid(5,21,(h,c)=>{let p=.562+.008*la(sv*c)+.004*la(27*h+4*c)+.003*Di(28*c+h),i=he(u+(h-.5)*.932,p,1.026-.247*c);t(i,n(4732704,6309936,c),.64+.18*la(13*h+6*c),2*h-1,c,-85,0)},[3,2])}var{cos:qe,sin:ke,abs:Hi,PI:so}=Math,iv=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Tc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],cv=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function fa(e,t,n,o){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*r).addScaledVector(n,3*s*r*r).addScaledVector(o,r*r*r)}}function Cu(e,t=[]){let n=[],o=new Oe,r=new Oe,s=[{vertex:0,near:0,far:0}],a=(w,g,S)=>o.set(w).lerp(r.set(g),S),l=he(0,0,0),d=0,u=0;function h(w,g,S=1,y=0,f=0,E=0,T=0){let M=e.point(l.set(w.x+d,w.y-u,w.z),g,S);return n.push(Math.round(127*y),Math.round(127*f),E,Math.round(125*ke(T*19.3))),M}function c(w,g,S,y,f){let E,T,M;e.grid(y,4,(k,A,H)=>{if(!H){E=w(A);let R=w(A+.001).sub(w(A-.001)).normalize();T=R.clone().cross(he(1,0,.47)).normalize(),M=R.cross(T)}let C=Qe*k,L=g+(S-g)*A,D=E.clone().addScaledVector(T,L*qe(C)).addScaledVector(M,L*ke(C));h(D,a(4608817,9349972,A),.86+.26*qe(C+.5),2*k-1,A,0,f)},[1,y>7?4:3])}function p(w,g,S,y,f,E,T=!1){let M=qe(g),k=ke(g),A=.59*ke(E*7),H=ke(E*3.4)>.26,C=T?H?5276754:9675598:H?7379288:10990417,L=T?4:S>.105?7:5,D=T?2:4;e.grid(L,D,(R,_)=>{let B=2*R-1,P=Hi(B),W=ke(so*(.005+.99*_)),j=.96+.046*ke(_*27+E)+.043*ke(_*35+B),$=T?1+.13*ke(11*_+E)+.086*qe(7*_):1,ne=y*$*W**(T?.62:.86)*(.54+.97*_)*B*j,Q=_*S,J=.218*S*ke(E*4)*_*_,ae=A+.53*ke(E*6+.7)*_+.128*ke(7*_+E),te=ne*qe(ae)+J,re=f*_+S*(.26*ke(_*so*.97)-.095*_*_)+ne*ke(ae)+y*W*(.163*P+.132*ke(_*8+E)*B),Y=w.clone().add(he(M*Q-k*te,re,k*Q+M*te));Y.z=Math.max(.818,Y.z);let U=H?1129520:1327920,q=(.192+.73*_)*(.93+.15*ke(E)),N=.61+.28*_+.23*qe(g),O=(T?.98:1.06)*N*(1-.22*B+.14*P+.09*ke(_*7+E))*(.58+.51*Math.min(1,Math.max(0,(Y.y-.54)*6.9)));h(Y,a(U,C,q),O,B,_,42,E)},[D,Math.ceil(L/2)])}function i(w,g,S){let[y,f,E,T,M,k,A,H,C,L]=w,D=L>1,R=he(Tn+y,f,E),_=he(T,M,k).normalize(),B=he(0,1,0).cross(_).normalize(),P=_.clone().cross(B),W=Y=>B.clone().multiplyScalar(qe(Y)).addScaledVector(P,ke(Y)),j=(Y,U,q)=>R.clone().addScaledVector(_,A*U).addScaledVector(W(Y),A*q),$=S*3.81,ne=g.clone().lerp(R,.43).add(he(.03*ke(S),.024,-.019*qe(S*4))),Q=fa(g,ne,j(0,-1.06,0),R);c(Q,.0039,.0027,8,S);let J=Math.atan2(E-g.z,Tn+y-g.x);for(let Y=0;Y<(D?1:3);Y++){let U=.229+Y*.176+.026*ke(S),q=.096+.021*qe(S*7+Y)-.017*Y,N=J+(Y%2?1:-1)*(1.14+.45*qe(S+Y));p(Q(U),N,q,q*(.298-.022*Y),.034-.005*Y+.022*qe(S*6+Y),S+2.16*Y)}for(let Y=0;Y<5;Y++){let U=$+Y*Qe/5,q=W(U-so/2);e.grid(4,2,(N,O)=>{let V=2*N-1,I=-.195+.255*O+(D?.56*O*O:-.082*O*O),F=.036+(D?.388:.516)*ke(O*1.78),X=j(U,I,F).addScaledVector(q,A*.15*V*(.04+ke(O*so)));h(X,a(3167288,9083457,O),N===.5?1.14:.81,V,O,0,U)},!1)}let[ae,te,re]=iv[H];for(let Y=0;Y<C;Y++){let U=$+2.49*Y,q=$+Y*Qe/C+.078*qe(U*6),N=W(q-so/2),O=W(q),V=.973+.064*qe(U*3),I=(D?.317:ke(so/C)*.99)*(.94+.14*ke(U*7)),F=L+.11*ke(U*4)+.103*(Y%2),X=.129*qe(U*5);e.grid(D?4:8,D?4:8,(oe,ie)=>{let ce=2*oe-1,ge=Hi(ce),ee=ce*ce,le=I*(.049+ke(so*(.009+.958*ie))**.59)*(.61+.798*ie),ve=ie*ie*ie,ue=.045*(1-ge)**3,xe=.021*qe(ce*6+U)+.011*ke(ce*14+U*4)-ue,pe=.038+V*ie+ve*(xe-.044*ee),Ee=.012+ie*(.14+F*ie)+ve*(X+.063*ke(ce*6+U)-.19)+ee*le*(.33+.14*qe(U))+.119*le*ce*(ke(U*8)+.61)+.011*ie*ke(9*ce+U*3);D&&(pe=.032+.38*ke(2.55*ie),Ee=.012+ie*1.04-.079*ve*ee);let Me=R.clone().addScaledVector(O,A*pe).addScaledVector(N,A*le*ce).addScaledVector(_,A*Ee),Le=ie<.5?a(ae,te,Math.min(1,2.3*ie)):a(te,re,2*ie-1),Ne=(.86+.052*ie+.081*qe(q))*(.96+.129*ce+.087*qe(2*so*ce+U)*ie-.172*ge**4);h(Me,Le,Ne,ce,ie,85,U)},D?[2,2]:[4,3])}if(D){e.grid(3,8,(Y,U)=>{let q=j(Y*Qe,.788+.279*U,.245*qe(so*.5*U));h(q,a(ae,te,U),.69+.26*U)},[2,3]);return}e.grid(4,12,(Y,U)=>{let q=Y*Qe,N=j(q,.026+.172*ke(so*.5*U),.186*qe(so*.5*U));h(N,a(9782044,H===0?16761134:16230950,U),.76+.42*U+.12*ke(q),2*Y-1,U,127,$)},[3,2]);for(let Y=0;Y<15;Y++){let U=$+Y*Qe/15+.066*ke(Y*7),q=.029+.008*qe(U*8),N=j(U,.145+.044*ke(U*7),.234+.035*qe(U*7+$)),O=j(U,.032,.14),V=W(U-so/2),I=N.clone().addScaledVector(_,A*.034),F=N.clone().addScaledVector(_,-A*.034),X=h(O.clone().addScaledVector(V,-A*.013),11883814),oe=h(O.clone().addScaledVector(V,A*.013),11883814),ie=h(N.clone().addScaledVector(V,-A*.013),16766055),ce=h(N.clone().addScaledVector(V,A*.013),16766055);e.face(X,oe,ie,ce,!1);let ge=h(I,16772225,1.34),ee=h(F,12938258),le=Y%3===1?16759848:16765510;for(let ve=0;ve<4;ve++)h(N.clone().addScaledVector(W(U+ve*so/2),q*A),le,.98+.14*ke(U+ve));for(let ve=0;ve<4;ve++){let ue=ee+1+ve,xe=ee+1+(ve+1)%4;e.face(ue,xe,ge,void 0,!1),e.face(xe,ue,ee,void 0,!1)}}}function m(w,g,S){let[y,f,E]=g,T=Math.atan2(E,y),M=he(w.x+y,f,w.z+E),k=fa(w,w.clone().add(he(.065*y,.104,.017)),M.clone().add(he(-.36*y,.027,-.26*E)),M);c(k,.004,.0021,5,S);for(let A=0;A<6;A++){let H=A*2.4+S,C=A>>1,L=.387+.227*C+.037*(A%2),D=.113+.023*qe(H)-.009*C,R=.052-.011*C+.038*ke(4*H),_=T+(A%2?1:-1)*(.765+.481*qe(H)+.26*C)+.298*ke(S);p(k(L),_,D,D*(.287+.059*qe(3*H)),R,H)}p(M,T+.132*ke(S),.097+.028*ke(S*8),.03,.016+.027*qe(S),S)}function x(w){for(let{x:S,z:y,seed:f,shoots:E,heads:T,buds:M}of w){s.push(e.mark());let k=he(Tn+S,.541,y),A=fa(k,he(k.x,.584,y+.011),he(k.x-.025*ke(f),.617,y),he(k.x+.025*qe(f),.655,y+.026));c(A,.0061,.0042,5,f);for(let H=0;H<E.length;H++){let C=f+H*.896,L=k.clone().add(he(.043*qe(C*3),0,.048*ke(C)));m(L,E[H],C)}for(let H=0;H<M.length;H++)i([...M[H],5,1.18],A(.46+H*.16),f+2.35+H);for(let H=0;H<T.length;H++)i(T[H],A(.52+.148*H),f+.91*H)}for(let S=0;S<8;S++){let y=S*2.48+(w===Tc?.9:1.8),f=he(Tn-.397+.112*S,.548,.969+.019*ke(y)),E=f.clone().add(he(.026*qe(y),.097+.025*ke(y*23),.051)),T=fa(f,f.clone().add(he(0,.059,.01)),E.clone().add(he(.021,0,-.03)),E);c(T,.0029,.0023,4,y);for(let M=0;M<5;M++){let k=y+M*2.379;p(T(.641+.089*M),1.57+2.49*qe(k),.096+.022*ke(k),.032,.017+.013*qe(k*3),k,!0)}}s.push(e.mark());let g=w===Tc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[S,y,f,E]of g){let T=he(Tn+S,.548,.951),M=he(T.x+.332*f,.623,1.094),k=fa(T,T.clone().add(he(.014,.151,.061)),M.clone().add(he(-.005,.046,0)),M),A=he(T.x+f,y,1.104+.021*qe(E)),H=fa(M,M.clone().add(he(.017,.48*(y-.623),.021)),A.clone().add(he(.035*ke(E),.031,.013)),A);c(k,.003,.0026,6,E),c(H,.0026,.0013,6,E);for(let L=0;L<3;L++){let D=E+2.4*L;p(k(.31+.189*L),1.57+ke(D),.094+.019*ke(D),.033,.006+.026*qe(D),D)}let C=Math.ceil((.66-y)*29);for(let L=0;L<=C;L++){let D=L/C,R=H(D),_=E+3.71*L,B=(.054+.014*qe(_))*(1-.32*D),P=L===C?.21*ke(_):(L%2?1:-1)*(.794+.35*ke(_)),W=-.143+.63*qe(_*3);e.grid(5,4,(j,$)=>{let ne=2*j-1,Q=ne*.413*B*ke(so*(.005+.99*$))**.66*(1.36-.767*$),J=B*$-.29*Hi(Q),ae=he(R.x+ke(P)*J+qe(P)*Q,R.y-qe(P)*J+ke(P)*Q,R.z+.28*B*ke(so*$)+.24*Hi(Q)+W*Q+.25*J),re=L>=C-2?10795347:qe(_)>.49?7442767:6133577;h(ae,a(1654311,re,.36+.63*$),.834-.197*ne+.127*ke(_*7),ne,$,42,_)},[4,3])}}Bu(e,h,a)}x(Tc),d=5.838-Tn,u=.043,x(cv);let v=e.finish("Kitchen wildflowers"),z=v.geometry,b=new Int8Array(4*z.attributes.position.count);b.set(n,s[1].vertex*4);for(let w=0;w<t.length;w+=5)b.set([Math.round(127*t[w+1]),Math.round(127*Math.min(1,t[w+2])),t[w+3],Math.round(125*ke(t[w+4]*19.3))],t[w]*4);return z.setAttribute("floret",new ef(b,4,!0)),lv(v,s,e.mark()),v}function lv(e,t,n){let o=e.geometry,r=o.attributes.position,s=he(0,0,0),a=new _e,l=new Yt;for(let S=0;S<t.length;S++){let y=t[S],f=(t[S+1]??n).vertex;y.box=new et;for(let E=y.vertex;E<f;E++)y.box.expandByPoint(s.fromBufferAttribute(r,E));y.box.expandByScalar(.195),y.wide=y.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let S=e.userData.lod;S.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(S.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:h}=e.userData.lod,c=t[1].near-t[1].far,p=new we(new u.array.constructor(h.count+c),1);p.array.set(u.array.subarray(0,t[1].near)),p.array.set(h.array.subarray(t[1].far),t[1].near);for(let S of[...t,n])S.mixed=S.far?S.far+c:0;let i=he(Tn,.705,.924),m=he(5.838,.662,.924),x=he(0,0,0),v=!1,z=!1,b=null,w=he(4.666,1.216,-8.097),g=(S,y)=>s.copy(S).applyMatrix4(e.matrixWorld).distanceToSquared(x)>y*y;e.onBeforeRender=(S,y,f)=>{if(o.drawRange.start||o.drawRange.count!==1/0||f.isArrayCamera||o.index!==u&&o.index!==h)return;let E=o.index===u?"near":"far";x.setFromMatrixPosition(f.matrixWorld),E==="near"&&g(i,6)&&g(m,6)&&(E=g(w,6)?"far":"mixed",o.setIndex(E==="far"?h:p),z=!0),a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let T=0,M=t.length;b||=ts(new _e);let k=!e.userData.seenThrough?.()&&b.from(s.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),A=C=>!l.intersectsBox(C.box)||k&&b.self.hides(C.wide);for(;T<M&&A(t[T]);)T++;for(;M>T+1&&A(t[M-1]);)M--;if(!T&&M===t.length)return;let H=(t[T]??n)[E];o.setDrawRange(H,(t[M]??n)[E]-H),v=!0},e.onAfterRender=()=>{z&&o.setIndex(u),z=!1,v&&o.setDrawRange(0,1/0),v=!1}}function Pu(e){e.uniforms.uGardenBrush=Wo(),e.uniforms.uTimber=Qn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=yi+Jn+`varying vec4 vFloret;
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
    }`)}var{sin:Fe,cos:yt,abs:fv,PI:br}=Math,os={x:1.466,y:2.511,z:-8.026,pitch:.36},uv=[.12,.42,.68,.88,.99,1,.86,.4],dv=[.1,.42,.74,.93,.97,.78,.46,.02];function Wu(e,t,n,o,r,s,a,l,d,u=!1){let h=u?uv:dv,c=h.length-1;e.grid(c,4,(p,i,m,x)=>{let v=2*p-1,z=Math.abs(v),b=u?0:.05*Fe(i*23+d)+.04*Fe(i*37+v*2),w=h[x]*(1+b*z),g=i*i*i,S=u?i+g*(.05*z-.075*(1-z)**2+.02*Fe(v*7+d)):i-.03*z*i,y=u?(.52*v*v*w+i*i)*.64+g*(.1*Fe(v*4+d)-.16*z*z)+.06*Fe(d*3)*v:(.3*z*w+i*i)*.64+.1*z*Fe(i*15+d+v*2)*w,f=n.clone().addScaledVector(o,S).addScaledVector(r,v*w).addScaledVector(s,y);t(e.point(f,Bi(a,l,i),(u?.98+.05*v:1.04-.09*v-.05*z)*(.78+.3*i)),v,i,u?85:42,d)},[4,u?5:4])}var mv=new Oe,pv=new Oe,Bi=(e,t,n)=>mv.set(e).lerp(pv.set(t),Math.min(1,n*1.55)),Fu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function hv(e,t,n,o,r,s,a,l,d,u){e.grid(Fu.length-1,2,(h,c,p,i)=>{let[m,x]=Fu[i],v=2*h-1,z=p===1?Math.max(0,m):m,b=.2*Fe(br*Math.max(0,m))-.17*m*m,w=n.clone().addScaledVector(r,a*z).addScaledVector(o,a*x*v).addScaledVector(s,a*(b-.24*x*Math.abs(v)));t(e.point(w,Bi(l,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,m)),(p===1?1.26:.88+.14*v)*(.86+.12*yt(u*5))),v,Math.max(0,m),42,u)},[2,3])}function vv(e,t,n,o,r,s,a,l=5){let d=o.clone().normalize(),u=he(0,1,0).cross(d).normalize(),h=d.clone().cross(u);for(let p=0;p<l;p++){let i=Qe*p/l+a,m=r*(l===5?.54:.31),x=u.clone().multiplyScalar(yt(i)).addScaledVector(h,Fe(i)).multiplyScalar(r*(1+.13*Fe(p*13+a))),v=h.clone().multiplyScalar(yt(i)*m).addScaledVector(u,-Fe(i)*m);Wu(e,t,n,x,v,d.clone().multiplyScalar(r*(.39+.26*yt(5*p+a))),...s,a+p*2.4,!0)}let c=(p,i,m)=>n.clone().addScaledVector(d,r*i).addScaledVector(u,r*m*yt(p)).addScaledVector(h,r*m*Fe(p));e.grid(3,8,(p,i)=>{let m=p*Qe;t(e.point(c(m,.02+.17*Fe(br*.5*i),.19*yt(br*.5*i)),Bi(10115614,15905340,i),.78+.36*i+.1*Fe(m)),2*p-1,i,127,a)},[2,3]);for(let p=0;p<11;p++){let i=p*Qe/11+a,m=.17+.05*Fe(p*7),x=.27+.04*yt(p*5+a),v=e.point(c(i,m-.03,x-.045),14257954,.9),z=e.point(c(i-.13,m+.02,x),16764764,1),b=e.point(c(i+.13,m+.02,x),15773754,1),w=e.point(c(i,m+.05,x+.045),16770442,1.1);e.face(v,z,b,w,!1)}}function Nu(){let e=Qa({lod:!0}),t=[],n=(a,l,d,u,h)=>t.push(a,l,d,u,h),o=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(a,l)=>{n(e.point(he(3.71+1.91*a,s+.007*Fe(br*l)+.0035*Fe(41*a+4*l)+.003*yt(29*l+23*a),-8.178+.332*l),Bi(4140828,5915949,l),.62+.17*Fe(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,d,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=he(a,1.137,-8.051+.034*Fe(u)),p=he(a,s-.004,c.z);for(let i=0;i<18;i++){let m=u+i*2.4,x=.095+.07*(.5+.5*Fe(i*4+u)),v=he(x*Fe(m)+d*.5,l*(.48+.48*yt(i*3.7))+.055,x*yt(m)-.042),z=c.clone().addScaledVector(v,.31);e.tube(p,z,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*Fe(i*2.3+u));Wu(e,n,z,v,he(b*yt(m),.012*Fe(i),-b*Fe(m)),he(.002,-.105,-.029),i%3?4807993:4875079,i%3?9281112:9218677,m)}for(let i of h){let m=c.clone().add(he(d*.36+.055*yt(i),.141,-.06+.033*Fe(i))),x=m.clone().add(he(.073*Fe(i)+d,l+.053*yt(4*i),-.084+.063*yt(i)));e.tube(p,m,.004,.003,7963731,5,!1),e.tube(m,x,.003,.002,9543773,5,!1),gf(e,m,i,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;vv(e,n,x,he(.72*Fe(i),.61+.44*Fe(3*i),-.87),.037+.011*yt(7*i),v?r:o,i,v?5:8)}}for(let[a,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=p=>he(a+d*p+.024*Fe(p*6+a*4),1.205+.035*Fe(br*Math.min(1,p*5))-l*p,-8.185-.095*Math.min(1,p*5)-.012*Fe(p*7+a*9)),c=h(0);e.tube(he(a-.01,s-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let p=1;p<=u;p++){let i=p/u,m=h(i),x=p*2.4+a*31,v=p%2?1:-1;e.tube(c,m,.0034-.0016*i,.0032-.0018*i,7039551,4,!1);let z=(.066-.026*i)*(1+.16*Fe(x)),b=v*(.62+.34*Fe(x*1.7))*(1-.45*(p===u)),w=he(yt(b),-Fe(b),.16*Fe(x*2.3)).normalize(),g=he(.25*v*yt(x),.34+.16*Fe(x*3),-1).normalize(),S=g.clone().cross(w).normalize();S.y>0&&S.negate();let y=m.clone().addScaledVector(w,v*(.026-.012*i)).add(he(0,.006,-.012-.006*Fe(x)));hv(e,n,y,w,S,g,z,i>.8?6586943:p%2?2902581:4088640,i>.8?11846760:p%2?6061385:9415004,x),c=m}}return Cu(e,t)}var kc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Ou(){let e=Qa({lod:!0}),t=5260085,n=8743241;function o(a,l,d,u,h,c,p,i=0){let m=[];for(let v of[-1,1])for(let z of[-1,1])for(let b of[-1,1]){let w=z*h*.5,g=b*c*.5;m.push(he(a+v*u*.5,l+w*yt(i)-g*Fe(i),d+g*yt(i)+w*Fe(i)))}function x(v,z,b,w,g){let S=e.point(m[v],p,g),y=e.point(m[z],p,g);e.face(S,y,e.point(m[b],p,g),e.point(m[w],p,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let l of[-1,1]){let d=a+l*.857,u=2.815+.011*Fe(6*d);for(let h=0;h<5;h++){let c=h*13+d,p=d+(h-2)*.099,i=u+.009*yt(c*4),m=1.277+.012*Fe(c*7);o(p,i+m*.5,-7.854,.097,m,.061,r[(h+(l===1?2:0))%5]);for(let x=0;x<7;x++){let v=p+.043*Fe(7*x+c),z=i+(x%2?1.276:0),b=(x%2?-1:1)*(.062+.057*Fe(3*x+c)),w=-7.8856,g=e.point(he(v-.008,z,w),11442037),S=e.point(he(v+.006,z,w),11836280);e.face(g,S,e.point(he(v+.003,z+b,w),9011560))}}for(let h of[.19,1.071]){let c=u+h;o(d,c,-7.901,.5,.079,.039,7633766),o(d,c+.038,-7.926,.5,.009,.009,10921346),o(d-l*.117,c,-7.926,.31,.028,.011,t),e.tube(he(d-l*.267,c-.038,-7.92),he(d-l*.267,c+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(d-l*p,c,-7.935,.01,.01,.005,10059869,0,4)}}let s=os.x;for(let a of[-1,1]){let l=s+.643*a;o(l,2.33,-7.837,.063,.394,.081,6902584),o(l,2.449,-8.046,.058,.062,.47,8020550,-os.pitch),o(l,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let l=s+(a-4.5)*.165,d=.011*yt(a*1.35)-.016*Fe(a*br/9);o(l,os.y+d*.4,os.z,.163,.044,.598+.016*Fe(a*3),[8744275,9599835,9008734][a%3],-os.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of kc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,u=[];for(let h=0;h<=l;h++){let c=h/l*br/2,p=.232,i=.594+p*Fe(c),m=-7.826-.25*(1-yt(c)),x=he(0,.25*Fe(c),p*yt(c)).normalize(),v=.019+.007*fv(2*h/l-1);u.push([-1,1].map(z=>[-1,1].map(b=>he(a+b*d,i+z*v*x.y,m+z*v*x.z))))}for(let h=0;h<l;h++){let[c,p]=[u[h],u[h+1]],i=6440757,m=.62+.4*h/l,x=(v,z,b,w,g)=>e.face(e.point(v,i,g),e.point(z,i,g),e.point(b,i,g),e.point(w,i,g));x(c[0][0],c[0][1],p[0][0],p[0][1],1.25-m*.5),x(c[1][1],c[1][0],p[1][1],p[1][0],m),x(c[0][1],c[1][1],p[0][1],p[1][1],.88),x(c[1][0],c[0][0],p[1][0],p[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Ci=1e-4,kn=48;function Iu(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((d,u)=>{r[d]=l,s[d]=u})),t.forEach(({ids:a,at:l},d)=>{let u=a.map(l),h=0,c=0;for(let[y,f]of u)h=Math.max(h,y),c=Math.max(c,f);let p=new Float32Array(kn).fill(-1),i=new Float32Array(kn).fill(9),m=new Float32Array(kn).fill(-9),x=(y,f)=>Math.min(kn-1,Math.max(0,Math.floor(y/f*kn))),v=(y,f)=>{let E=x(y,h),T=x(f,c);p[E]=Math.max(p[E],f),i[T]=Math.min(i[T],y),m[T]=Math.max(m[T],y)};for(let[y,f]of u)v(y,f);for(let y=0;y<n.length;y++){let f=n[y],E=n[y%3===2?y-2:y+1];if(f>E||r[f]!==d||r[E]!==d)continue;let[T,M]=u[s[f]],[k,A]=u[s[E]],H=Math.ceil(2*kn*Math.max(Math.abs(k-T)/h,Math.abs(A-M)/c));for(let C=1;C<H;C++)v(T+(k-T)*C/H,M+(A-M)*C/H)}let z=y=>y.map((f,E)=>{let T=[y[E-1],f,y[E+1]].filter(M=>M!==void 0&&Math.abs(M-f)<.03);return T.reduce((M,k)=>M+k,0)/T.length}),b=z(p),w=z(i),g=z(m),S=(y,f,E)=>{let T=Math.min(kn-1,Math.max(0,f/E*kn-.5)),M=Math.floor(T),k=Math.min(kn-1,M+1);return Math.abs(y[M]-y[k])>.05?y[x(f,E)]:y[M]+(y[k]-y[M])*(T-M)};u.forEach(([y,f],E)=>{let T=Math.max(0,Math.min(S(b,y,h)-f,y-S(w,f,c),S(g,f,c)-y)),M=a[E]*4;o[M]=y/Ci,o[M+1]=f/Ci,o[M+2]=T/Ci,o[M+3]=d+2})}),o}var xv=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${wf}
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
`;function qu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Ci}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+xv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Sr,cos:ua,PI:$u,min:Mr,max:ma,abs:da,hypot:Gu,asin:gv,floor:yv}=Math,Rc=$u*2,_c=(e,t,n)=>{let o=Mr(1,ma(0,(n-e)/(t-e)));return o*o*(3-2*o)},$t={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},wv=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Pi=e=>{let t=Mr(21.9999,ma(0,(e+2.75)/.25)),n=yv(t),o=t-n,r=u=>wv[Mr(22,ma(0,u))],[s,a,l,d]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(l-s+o*(2*s-5*a+4*l-d+o*(3*(a-l)+d-s)))},Ac=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Rn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},bv=(e,t,n)=>{let o=e-$t.mid[0],r=n-$t.mid[1],s=o*$t.along[0]+r*$t.along[1];return[s,o*$t.across[0]+r*$t.across[1]-$t.off,t-Pi(s)]},Fi=(e,t,n)=>[$t.mid[0]+e*$t.along[0]+(t+$t.off)*$t.across[0],n+Pi(e),$t.mid[1]+e*$t.along[1]+(t+$t.off)*$t.across[1]];function ju(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[l,d,u]=bv(n.getX(a),n.getY(a),n.getZ(a));if(da(l)>2.6||u<-.2||u>.075||da(d)>.11)continue;let h=Ac[0];for(let v of Ac)da(v[0]-l)<da(h[0]-l)&&(h=v);let c=da(l-h[0]),p=t(a),i=l>2.262||l<-2.475,m=(!p||i)&&Gu(d,u)<(i?.024:.0175),x=!p&&c<.034&&u>.004;if(m||x){r[a]=1;let v=Mr(1,.0028/ma(1e-4,Gu(d,u))),z=c<(i?.3:.17)?h[0]+Math.sign(l-h[0])*Mr(c,.016):l;n.setXYZ(a,...Fi(z,d*v,u*v))}else{let v=(1-_c(.013,.062,c))*(1-_c(-.08,-.165,u));if(v>0){let z=ma(-Rn.nip,Mr(Rn.nip,d*.16));n.setXYZ(a,...Fi(l,d+(z-d)*v,u))}}!p&&c<(da(l)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let l=a.array,d=[];for(let u=0;u<l.length;u+=3)r[l[u]]&&r[l[u+1]]&&r[l[u+2]]||d.push(l[u],l[u+1],l[u+2]);return new we(new l.constructor(d),1)}}}var Vu=0,Uu=1,Sv=2,Mv=3;function Ev(){let e=Qr(),t=Rn.r,n=a=>{let l=a?14:6;Ac.forEach(([h,c,p],i)=>{e.id=i;let m=1+.05*Sr(i*5.1),x=ua(c),v=Sr(c),z=ua(p),b=Sr(p);e.shift=([S,y,f])=>{let E=S*x-f*v,T=S*v+f*x;return Fi(h+E,y*z-T*b,y*b+T*z+Pi(h)-Pi(h+E))};let w=Rn.head*m,g=a?[[w,1e-4],[w-6e-4,.004],[w-.0024,.0073],[w-.0054,.0094],[w-.0086,.0098],[w-.0118,.0088],[w-.0142,.007],[w-.0162,.0064],[w-.0184,.0067],[w-.022,.008],[.019,t],[.015,t],[Rn.crotch,t]]:[[w,1e-4],[w-.004,.0088],[w-.01,.0096],[w-.016,.0064],[Rn.crotch,t]];e.net(g.length-1,l,(S,y,f,E)=>{let[T,M]=g[E],k=S*Rc;e.put([M*ua(k),M*Sr(k),T],S,T,Vu)}),a&&e.net(3,l,(S,y,f,E)=>{let T=S*Rc,M=t+[2e-4,.001,.001,2e-4][E];e.put([M*ua(T),M*Sr(T),[.0108,.011,.0182,.0184][E]],S,E/3,Sv)});for(let S of[-1,1]){let y=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],f=(E,T)=>{let M=Rn.crotch+(Rn.foot*m-Rn.crotch)*E,k=t*(1-.1*E)*(E>.9?Math.sqrt(ma(.1,1-((E-.9)/.108)**2)):1),A=.004+.003*_c(.55,1,E),H=gv(Mr(.94,.003/k)),C=H+($u-2*H)*T;return[k*ua(C),S*(A+k*Sr(C)-.003),M]};e.net(y.length-1,a?10:4,(E,T,M,k)=>e.put(f(y[k],E),.5+S*(.05+.4*E),f(y[k],E)[2],Vu)),e.net(y.length-1,1,(E,T,M,k)=>e.put(f(y[k],E),E,f(y[k],E)[2],Uu)),a&&e.net(1,10,(E,T)=>{let M=f(1,E),k=f(1,.5);e.put(T?[0,(M[1]+k[1])/2,M[2]-8e-4]:M,E,T,Uu)})}}),e.shift=h=>h,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(h,c)=>{let p=$t.end*(2*c-1),i=h*Rc;e.put(Fi(p,$t.r*ua(i),$t.r*Sr(i)),h,p,Mv)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,o),1),far:new we(s.slice(o),1)}}var zv=`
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
`;function Ku(e){let{geometry:t,near:n,far:o}=Ev(),r=new gt({side:je,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{s.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+zv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let l=new Ae(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Wi=.5,or=8;function Tv(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Wi)},()=>[]);for(let c=0;c<e.count;c++){let p=e.getY(c);if(p<=r||p>=n)continue;let i=e.getX(c),m=e.getZ(c);Math.hypot(i-o,m-s)<4&&a[Math.floor((p-r)/Wi)]?.push(i,m)}let l=[],d=o,u=s,h=1;return a.forEach((c,p)=>{for(let i=0;i<4;i++){let m=[];for(let z=0;z<c.length;z+=2)Math.hypot(c[z]-d,c[z+1]-u)<h*1.45+.08&&m.push(c[z],c[z+1]);if(m.length<16)return;let x=z=>{let b=m.filter((w,g)=>g%2===z).sort((w,g)=>w-g);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let z=0;z<m.length;z+=2)v.push(Math.hypot(m[z]-d,m[z+1]-u));h=v.sort((z,b)=>z-b)[v.length>>1]}l.push([d,r+(p+.5)*Wi,u,h])}),l}function Xu(e,t,n){let o=Tv(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Wi,s[2],s[3]*.8]);let a=[],l=[];return o.forEach(([d,u,h,c],p)=>{for(let i=0;i<or;i++){let m=i/or*Math.PI*2;if(a.push(d+c*Math.cos(m),u,h+c*Math.sin(m)),!p)continue;let x=(p-1)*or+i,v=(p-1)*or+(i+1)%or;l.push(x,x+or,v,v,x+or,v+or)}}),Zu("Trunk shade",a,l)}function Yu({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:h}of e){let{nx:c,ny:p}=u,i=n.length/3,m=new Set;for(let{id:x,keys:v,blend:z}of h)r.add(x),z>.3&&m.add(v[0]);n.push(...u.rest);for(let x=0;x<p-1;x++)for(let v=0;v<c-1;v++){let z=x*c+v;m.has(z)&&o.push(i+z,i+z+c,i+z+1,i+z+1,i+z+c,i+z+c+1)}}let s=t.length/3,a=[[],[]],l=1/0,d=-1/0;for(let u=0;u<s;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<s;u++){let h=t[u*3];!r.has(u)&&(h-l<.16||d-h<.16)&&a[h-l<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let h=b=>{let w=u.map(g=>t[g*3+b]).sort((g,S)=>g-S);return[w[Math.floor(w.length*.05)],w[Math.floor(w.length*.95)],w[0],w[w.length-1]]},[c,p]=h(0),[,,i,m]=h(1),[x,v]=h(2),z=n.length/3;for(let b of[i,m])n.push(c,b,x,p,b,x,p,b,v,c,b,v);for(let b=0;b<4;b++){let w=(b+1)%4;o.push(z+b,z+b+4,z+w,z+w,z+b+4,z+w+4)}o.push(z+4,z+7,z+5,z+5,z+7,z+6)}return Zu("Laundry shade",n,o)}function Zu(e,t,n){let o=new Ve;o.setAttribute("position",new Ge(t,3)),o.setIndex(n);let r=new Ae(o,new gt({colorWrite:!1,depthWrite:!1,side:je}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Qu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Ju=`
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
`;var ed=`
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
`;var ns={tile:{value:null},on:{value:0}},kv=`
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
`,Rv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function td(e,t){let n=ea(e,kv,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ea(e,Rv,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),ns.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),ns.on.value=1}var od=`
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
`;var rs={tile:{value:null},on:{value:0}},_v=`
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
`,Av=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function nd(e,t){let n=ea(e,_v,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ea(e,Av,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),rs.tile.value=r.paint().texture,o.dispose(),rs.on.value=1}function rd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,l=0;for(;l<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=s>>>28,u=l+16<r?l+16:r;for(s<<=4,a-=4;l<u;l++){let h=0,c;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=c,s=s<<c<<1,a-=c+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let p=d?h<<d|s>>>32-d:h;s<<=d,a-=d;let i=l%t;o[l]=(p&1?-(p+1>>1):p>>1)+(l<t?i?o[l-1]:0:i?o[l-1]+o[l-t]-o[l-t-1]:o[l-t])}}return o}function ad(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=rd(o,n.island.N),s=rd(o,n.ground.N,n.island.bytes),a=({N:l,x0:d,z0:u,cw:h,ch:c},p)=>{let i=new Float32Array(r.length);for(let m=0;m<i.length;m++)i[m]=(r[m]+(p?p[m]:0))/n.scale;return{N:l,x0:d,z0:u,cw:h,ch:c,h:i}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function sd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Lv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Lv(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var id=`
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
`;var _n=.02,pa=9.8,cd=new Z(.84,.24,.485).normalize(),Dv=`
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
  }`,Hv=`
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
  }`,ld=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Bv=`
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
  }`,Cv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${ld}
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
  }`,Pv=`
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
  }`,Fv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Wv=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Nv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Ov=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${ld}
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
  }`;function fd({scene:e,camera:t,rand:n=Math.random}){let o=(I,F)=>I+(F-I)*n(),r=0,s=[0,1,2].map(()=>{let I={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:cd},uSea:{value:_n},uWet:{value:1}},F=new Ae(new Ve,new dt({uniforms:I,vertexShader:Dv,fragmentShader:Hv,side:je,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:I,leap:null}}),a=s[0].mesh,l=!1;function d(I){for(let F of s)F.mesh.geometry=I;l=!0}let u=new uf(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let I={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:cd},uC:{value:new Z}},F=new Ae(u,new dt({uniforms:I,vertexShader:Bv,fragmentShader:Cv,transparent:!0,depthWrite:!1,side:je,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:I,t0:-1e9,life:1}}),c=new gi(.5,40).rotateX(-Math.PI/2),p=Array.from({length:6},()=>{let I={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Z}},F=new Ae(c,new dt({uniforms:I,vertexShader:Nv,fragmentShader:Ov,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:I,t0:-1e9,life:1,r:.5}}),i=new Fo(1,1),m={value:1},x=Array.from({length:8},()=>{let I={uAge:{value:0},uOpacity:{value:.2},uDay:m},F=new Ae(i,new dt({uniforms:I,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Wv,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:I,t0:-1e9,life:1.3,p:new Z,size:.4}}),v=160,z=new Ve,b=new Float32Array(v*12),w=[];for(let I=0;I<v;I++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],I*12);let F=I*4;w.push(F,F+1,F+2,F,F+2,F+3)}z.setAttribute("position",new we(b,3)),z.setIndex(w),z.userData.dynamic=!0;let g=new we(new Float32Array(v*12),3),S=new we(new Float32Array(v*12),3),y=new we(new Float32Array(v*4).fill(-1e9),1),f=new we(new Float32Array(v*4),1);z.setAttribute("aP0",g),z.setAttribute("aV0",S),z.setAttribute("aT0",y),z.setAttribute("aSize",f);let E={uT:{value:0},uPx:{value:.001},uSea:{value:_n}},T=new Ae(z,new dt({uniforms:E,vertexShader:Pv,fragmentShader:Fv,transparent:!0,depthWrite:!1,side:je,fog:!1}));T.frustumCulled=!1,T.visible=!1,e.add(T);let M=0,k=-1;function A(I,F,X,oe=r){let ie=M;M=(M+1)%v;for(let ce=ie*4;ce<ie*4+4;ce++)g.setXYZ(ce,I.x,I.y,I.z),S.setXYZ(ce,F.x,F.y,F.z),y.setX(ce,oe),f.setX(ce,X);g.needsUpdate=S.needsUpdate=y.needsUpdate=f.needsUpdate=!0,k=Math.max(k,oe+1.7)}let H=null,C=0,L=[-1e9,-1e9,-1e9,-1e9];function D(I){H=I}let R=I=>I.reduce((F,X)=>r-X.t0>X.life?X:r-F.t0>r-X.t0?F:X,I[0]),_=new Z,B=new Z;function P(I,F,X,oe,ie=0){let ce=X?1+.6*ie:.45,ge=X?.8:.4,ee=R(h);ee.t0=r,ee.life=ge,ee.mesh.position.set(I,_n-.01,F),ee.mesh.visible=!0,ee.u.uR0.value=X?.08:.04,ee.u.uR1.value=X?.15*ce:.08,ee.u.uH.value=X?o(.4,.52)*ce:o(.22,.3),ee.u.uSeed.value=n(),ee.u.uC.value.set(I,_n,F);let le=R(p);le.t0=r,le.life=X?3.2:2,le.r=X?.55*ce:.3,le.mesh.position.set(I,_n+.004,F),le.mesh.visible=!0,le.u.uSeed.value=n(),le.u.uC.value.set(I,_n,F);let ve=Math.round(X?o(22,34)*Math.min(ce,1.4):o(8,12)),ue=ee.u.uR1.value;for(let xe=0;xe<ve;xe++){let pe=o(0,Math.PI*2),Ee=o(55,80)*Math.PI/180,Me=X?o(1.5,3):o(1.1,2.2);_.set(I+Math.cos(pe)*ue*.8,_n+o(.02,.12),F+Math.sin(pe)*ue*.8),B.set(Math.cos(pe)*Math.cos(Ee)*Me+oe.x*.15,Math.sin(Ee)*Me,Math.sin(pe)*Math.cos(Ee)*Me+oe.z*.15),A(_,B,o(.015,.03),r+(X?.06:0)+o(0,.05))}if(X)for(let xe=0;xe<3;xe++){let pe=R(x);pe.t0=r+.05*xe,pe.life=o(1,1.5),pe.size=o(.35,.6)*ce,pe.p.set(I+o(-.15,.15),_n+o(.1,.25),F+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(H){let xe=C;C=(C+1)%4,H[xe].set(I,F,0,X?1:.6),L[xe]=r}}let W=new Ut,j=new Ut,$=new _e,ne=new Z(0,1,0),Q=new Z(0,0,1),J=new Z,ae=new Z,te=new Z;function re(I,F,X=o(0,Math.PI*2)){let oe=l&&s.find(Le=>!Le.leap);if(!oe)return!1;let ie=o(.5,.66),ce=o(.4,.75),ge=.55*ie,ee=ce+ge,le=Math.sqrt(2*ee/pa),ve=2*le,ue=pa*le,xe=o(1.7,2.6),pe=xe/ve,Ee=(ue-Math.sqrt(ue*ue-2*pa*ge))/pa,Me=n()<.55?o(.6,1):o(0,.3);return oe.leap={t0:r,L:ie,dur:ve,vy:ue,vh:pe,dir:new Z(Math.cos(X),0,Math.sin(X)),x0:I,z0:F,depth:ge,tOut:Ee,tIn:ve-Ee,roll:(n()<.5?-1:1)*(.15+.75*Me),slap:Me,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},oe.mesh.scale.setScalar(ie),oe.mesh.visible=!0,!0}let Y=[];function U(I){if(!l)return!1;let F=r,X=o(0,Math.PI*2),oe=null;for(let ie of I){let ce=ie===oe;oe=ie,ce||(X=o(0,Math.PI*2)),Y.push({at:F,x:ie.x+(ce?o(-1.6,1.6):0),z:ie.z+(ce?o(-1.6,1.6):0),a:X+o(-.5,.5)}),F+=ce?o(.25,1.1):o(.4,2.2)}return!0}function q(I,F,X){return X.set(I.x0+I.dir.x*I.vh*F,_n-I.depth+I.vy*F-.5*pa*F*F,I.z0+I.dir.z*I.vh*F)}function N(I,F){let X=I.leap,oe=r-X.t0,ie=I.u;if(oe>X.dur+.25){I.leap=null,I.mesh.visible=!1;return}q(X,oe,I.mesh.position);let ce=Math.max(0,oe-.05);ae.set(X.dir.x*X.vh,X.vy-pa*ce,X.dir.z*X.vh),$.lookAt(ae,J,ne),W.setFromRotationMatrix($);let ge=Math.min(1,Math.max(0,(oe-X.tOut)/Math.max(X.tIn-X.tOut,.01)));W.multiply(j.setFromAxisAngle(Q,X.roll*(ge*ge*(3-2*ge)))),I.mesh.quaternion.copy(W);let ee=oe-X.tOut,le=oe<X.tOut?1:Math.exp(-Math.max(0,ee)/.12);X.phase+=F*(oe<X.tOut?8:5)*6.2832,ie.uPhase.value=X.phase,ie.uAmp.value=.1*le+.012,ie.uFlex.value=X.kick*.5*(.15*O(.55,.95,ge)-.1*Math.exp(-Math.max(0,ee)/.1)*(oe>X.tOut?1:0)),ee>0&&ee<.22&&n()<Math.min(1,F*50)&&(I.mesh.localToWorld(te.set(0,0,-.42)),A(te,ae.clone().multiplyScalar(.5).add(B.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),X.crossed===0&&oe>=X.tOut&&(X.crossed=1,q(X,X.tOut,_),P(_.x,_.z,!1,ae)),X.crossed===1&&oe>=X.tIn&&(X.crossed=2,q(X,X.tIn,_),P(_.x,_.z,!0,ae,X.slap))}function O(I,F,X){let oe=Math.min(1,Math.max(0,(X-I)/(F-I)));return oe*oe*(3-2*oe)}function V(I){r+=I;for(let F=Y.length-1;F>=0;F--)if(r>=Y[F].at){let X=Y.splice(F,1)[0];re(X.x,X.z,X.a)}for(let F of s)F.leap&&N(F,I);for(let F of h){let X=(r-F.t0)/F.life;F.mesh.visible=X>=0&&X<=1,F.mesh.visible&&(F.u.uAge.value=X)}for(let F of p){let X=(r-F.t0)/F.life;F.mesh.visible=X>=0&&X<=1,F.mesh.visible&&(F.u.uAge.value=X,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,X*3),2)))))}for(let F of x){let X=(r-F.t0)/F.life;F.mesh.visible=X>=0&&X<=1,F.mesh.visible&&(F.u.uAge.value=X,F.mesh.position.copy(F.p).y+=.12*X*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*X)))}if(T.visible=r<k,E.uT.value=r,T.visible&&(E.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),H)for(let F=0;F<4;F++){let X=r-L[F];X>4.5?H[F].w=0:H[F].z=X}}return{fish:a,fishes:s.map(I=>I.mesh),setBody:d,setRipples:D,setDay(I){m.value=I},start:re,school:U,update:V,splash:P,parts:{crowns:h,foams:p,mists:x,drops:T},get active(){return Y.length>0||s.some(I=>I.leap)},get ready(){return l}}}var{sin:ha,cos:as,PI:va,min:Er,max:zr,hypot:Iv,abs:md}=Math,Lc=2*va,qv=(e,t,n)=>e+(t-e)*n,Gv=.4,Vv=.02,Uv=1.15,$v=new _e;var Jt=6,xa=7,ud=[.9,1.02,1.08,1.04,.92,.66],jv=.088,dd={full:[0,3,1,4,0,2,5,Jt,Jt,Jt,Jt,Jt,xa,xa],light:[0,3,1,4,2,Jt,Jt,Jt,xa,xa]},Kv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Xv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Yv=(e,t)=>{let n=e.length-1,o=Er(n-1e-6,zr(0,t*n)),r=Math.floor(o),s=o-r,a=l=>e[zr(0,Er(n,l))];return[0,1].map(l=>{let d=a(r-1)[l],u=a(r)[l],h=a(r+1)[l],c=a(r+2)[l];return .5*(2*u+(h-d)*s+(2*d-5*u+4*h-c)*s*s+(3*u-d-3*h+c)*s*s*s)})};function Zv(e,t,n){let o=Yv(t?Xv:Kv,n),r=(l,d)=>zr(0,1-md(n-l)/d),s=zr(0,Er(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*as(n*Lc*11)+(e===2?0:.1*r(.5,.06)):.016*as(n*Lc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function Qv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,l,d,u,h)=>(a.pos.push(...l),a.nor.push(...d),a.part.push(...u),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,l)=>{let d=l*7%10/10,u=(c,p)=>c.forEach(([i,m,x,v,z],b)=>{let w=c[zr(0,b-1)],g=c[Er(c.length-1,b+1)],S=-(g[1]-w[1])/(md(g[0]-w[0])+1e-6);for(let y=0;y<p;y++){let f=y/p*Lc,E=Iv(1,S),T=o(t,[m*as(f),v+x*ha(f),i],[as(f)/E,ha(f)/E,S/E],[l,0,d,a],z);if(b){let M=T-p,k=T-y+(y+1)%p;t.index.push(M,k-p,T,k-p,k,T)}}}),h=(c,p,i)=>c.forEach((m,x)=>{let v=o(t,[m[0]-p,m[1],m[2]],[0,1,0],[l,0,d,a],i);o(t,[m[0]+p,m[1]+p,m[2]],[0,1,0],[l,0,d,a],i),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let c=jv*ud[a],p=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],i=p.map(x=>x*.42),m=ud[a];u([[-.03,3e-4,3e-4,0,i],[-.0285,.0026,.0024,0,i],[-.024,.0033,.003,0,i],[-.0205,.0024,.0024,0,i],[-.016,.0044,.0044,4e-4,p],[-.008,.0054,.0052,6e-4,p],[-.001,.004,.004,0,p],[.004,.0032,.0031,0,i],[.014,.0036,.0034,-4e-4,i],[.026,.0026,.0025,-.0012,i],[.035,4e-4,4e-4,-.002,i]].map(([x,v,z,b,w])=>[x*m,v*m,z*m,b*m,w]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(z=>z*m)),42e-5*m,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(z=>z*m)),.0011*m,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(z=>z.map(b=>b*m)),4e-4*m,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let b=[.34,.72,1],w=v?5e-4:-.0085,g=o(t,[x*.0028*m,.0016,w*m],[0,1,0],[l,x*(1+v),0,a],[0,0,0]),S=b.map(y=>Array.from({length:27},(f,E)=>{let[T,M]=Zv(a,v,E/26).map(A=>A*y),k=.055*ha(Er(1,T)*va)+(v?0:.01);return o(t,[x*(.0028*m+T*c),.0016+k*c,w*m-M*c],[-x*.16*as(Er(1,T)*va),1,0],[l,x*(1+v),y,a],[T,M,E/26])}));for(let y=0;y<26;y++){t.index.push(g,S[0][y],S[0][y+1]);for(let f of[0,1])t.index.push(S[f][y],S[f+1][y],S[f][y+1],S[f][y+1],S[f+1][y],S[f+1][y+1])}}}else if(a===Jt){let c=[.016,.014,.013],p=[.62,.37,.03],i=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,p],[-.0085,.0068,.0066,8e-4,p],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,p],[.004,.008,.0076,2e-4,p],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,i],[.0168,.0052,.005,-.0024,i],[.019,4e-4,4e-4,-.0032,i]],10);for(let m of[-1,1]){h([[m*.0012,.0016,-.0168],[m*.0036,.0052,-.0205],[m*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((x,v)=>h([[m*.0045,-.004,x],[m*.0085,-.0075,x+.001+.002*v],[m*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:c));for(let x of[0,1])r(l,m,x,x?.0125:.0185,x?.0052:.0068,[m*.0052,.0062,x?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],p=[.02,.2,.52],i=[.012,.022,.03],m=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,i],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,i]];for(let v=0;v<=18;v++){let z=v/18;x.push([z*.078,qv(.0032,.0021,z**.6)*(1+.22*zr(0,z-.8)*5),.0024,-.0016*ha(z*va*.9)-.004*z*z,v%2?p:v%4?[.016,.11,.3]:i])}x.push([.08,3e-4,3e-4,-.004,i]),u(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,i);for(let z of[0,1])r(l,v,z,.064,z?.0185:.015,[v*.003,.0062,z?-.005:-.015],a,z?-.1:.1)}}});function r(a,l,d,u,h,c,p,i){let m=p===Jt?7:12,x=-1;for(let v=0;v<=m;v++){let z=v/m,b=h*(p===Jt?ha(va*(.08+.88*z))**.7:Er(1,.22+3.2*z)**.7*(1-zr(0,(z-.72)/.28)**2.2)**.5*(d?1-.25*z:.78+.22*z)),w=-i*u*z,g=[.38,-.62].map(S=>o(n,[c[0]+l*z*u,c[1]+.04*u*ha(z*va),c[2]+w-S*b],[0,1,0],[a,l*(1+d),z,p],[z*u,S*b,S>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let s=a=>{let l=new Ve;for(let[d,u,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(d,new Ge(h,u));return l.setIndex(a.index),l.boundingSphere=new ao(new Z,1e4),l};return{solid:s(t),clear:s(n)}}var Jv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,pd=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,e5=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,t5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${pd}
${e5}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),o5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${pd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function hd({scene:e,phone:t=!1}){let n=t?dd.light:dd.full,o=n.length,r=Array.from({length:o},()=>new Tt),s=Array.from({length:o},()=>new Tt),a={value:0},l={value:1},{solid:d,clear:u}=Qv(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:l},c=(S,y,f)=>{let E=new Ae(S,new dt({uniforms:h,vertexShader:Jv(o),fragmentShader:y,side:je,fog:!1,...f}));return E.frustumCulled=!1,E.visible=!1,E.matrixAutoUpdate=!1,e.add(E),E},p=c(d,t5,{}),i=c(u,o5,{transparent:!0,depthWrite:!1});p.name="insects",i.name="insect_wings",i.renderOrder=3;let m=S=>n.flatMap((y,f)=>(S==="butterfly"?y<6:y===S)?[f]:[]);function x(S,y,f,E,T,M,k,A,H=1){r[S].set(y,f,E,T),s[S].set(M,k,A,H)}let v=new _e,z=new Yt,b=new ao,w=S=>(b.radius=Gv,b.center.set(S.x,S.y,S.z),z.intersectsSphere(b)?!0:(b.center.y=2*Vv-S.y,z.intersectsSphere(b)));function g(S){let y=!1,f=!1;if(l.value>0){S.updateWorldMatrix(!0,!1);let E=v.copy(S.projectionMatrix).elements;for(let T of[0,5,8,9])E[T]/=Uv;z.setFromProjectionMatrix(v.multiply($v.copy(S.matrixWorld).invert()));for(let T=0;T<o&&!(y&&f);T++)s[T].w>0&&!(y&&n[T]<Jt)&&w(r[T])&&(y=!0,f||=n[T]>=Jt)}p.visible=y,i.visible=f}return{mesh:p,wings:i,roll:n,of:m,pose:x,at:r,how:s,clock:a,all:l,held:!1,away:S=>{s[S].w=0},look:g,show(){let S=l.value>0;p.visible=S&&s.some(y=>y.w>0),i.visible=S&&n.some((y,f)=>y>=Jt&&s[f].w>0)}}}var{sin:bo,cos:nr,PI:Hc,min:n5,max:r5,abs:Bc,hypot:vd,sqrt:gd}=Math,ga=2*Hc,a5=(e,t,n)=>e+(t-e)*n,Ni=[36,52],an=.02,Cc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],s5=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],i5=(e,t)=>{let n=e-mt.centre[0],o=t-mt.centre[1];return Bc(n*mt.axis[0]+o*mt.axis[1])<5.5&&Bc(o*mt.axis[0]-n*mt.axis[1])<2.4},xd=[-.72,-.17];function yd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Cc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let l=n()*ga,d=r.r*gd(n()),u=r.at[0]+nr(l)*d*1.25,h=r.at[1]+bo(l)*d,c=n()*ga,p=n(),i=e(u,h);if(i==null||i<xd[0]||i>xd[1]||s5.some(([x,v,z])=>vd(u-x,h-v)<z)||i5(u,h))continue;let m=.085+.085*p**1.3;s.some(x=>vd(x[0]-u,x[2]-h)<.98*(x[3]+m))||s.push([u,i,h,m,c,p])}o.push(...s)}return{pads:o}}function wd(e,{level:t,time:n},o=!1){let r=yd(e).pads,s=[],a=[],l=[],d=[],u=o?16:22,h=(x,v,z)=>(s.push(...x),a.push(v[0],v[1]),l.push(...z),s.length/3-1);for(let[x,,v,z,b,w]of r){let g=w>.82?.02:.004,S=[0,.5,.86,1],y=s.length/3;S.forEach((f,E)=>{for(let T=0;T<=u;T++){let M=b+.2+(ga-.4)*T/u,k=1+.03*bo(M*5+w*30)+.02*bo(M*9),A=z*f*(E?k:0),H=E?1:0;h([x+nr(M)*A*H,an+.007+g*f**4*(1+.5*bo(M*3+w*9))+.0025*f*f*bo(M*4+w*20),v+bo(M)*A*H],[x,v],[w*.9,(M-b)/ga,f])}});for(let f=0;f<S.length-1;f++)for(let E=0;E<u;E++){let T=y+f*(u+1)+E;f&&d.push(T,T+1,T+u+1),d.push(T+1,T+u+2,T+u+1)}}let c=r.filter((x,v)=>v%4===1&&x[5]<.8);c.forEach(([x,,v,z,b,w],g)=>{let S=b+3,y=x+nr(S)*z*1.05,f=v+bo(S)*z*1.05,E=.07+.02*(w*7.3%1),T=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,A,H,C,L],D)=>{for(let R=0;R<k;R++){let _=b+(R+D*.37)/k*ga,B=E*A,P=a5(1.35,H,T),W=nr(_),j=bo(_),$=s.length/3;for(let ne=0;ne<=3;ne++)for(let Q=-1;Q<=1;Q++){let J=ne/3,ae=C/.024*.3*E*bo(Hc*n5(1,.12+J*.8))**.8*(ne===3?.1:1)*Q,te=B*bo(P)*J+B*.22*J*J-B*.16*(1-Bc(Q))*bo(Hc*J);h([y+W*(B*nr(P)*J+.006)-j*ae,an+.012+.004*D+te,f+j*(B*nr(P)*J+.006)+W*ae],[x,v],[L+w*.9,Q,J])}for(let ne=0;ne<3;ne++)for(let Q=0;Q<2;Q++){let J=$+ne*3+Q;d.push(J,J+1,J+3,J+1,J+4,J+3)}}}),T===1)for(let k=0;k<14;k++){let A=k*2.4,H=.004+.016*gd(k/14),C=nr(A),L=bo(A),D=an+.03+.014*(1-k/20),R=s.length/3;h([y+C*H*.5-L*.002,an+.018,f+L*H*.5+C*.002],[x,v],[3,0,0]),h([y+C*H*.5+L*.002,an+.018,f+L*H*.5-C*.002],[x,v],[3,0,0]),h([y+C*H*1.3,D,f+L*H*1.3],[x,v],[3,0,1]),d.push(R,R+1,R+2)}});let p=new Ve;p.setAttribute("position",new Ge(s,3)),p.setAttribute("floats",new Ge(a,2)),p.setAttribute("made",new Ge(l,3)),p.setIndex(d),p.computeVertexNormals();{let x=p.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let i=new gt({side:je});i.name="water_lilies",i.customProgramCacheKey=()=>"water-lilies",i.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${an.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(an-.05).toFixed(3)}, floats.y), smoothstep(${Ni[0].toFixed(1)}, ${Ni[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",c5)};let m=new Ae(p,i);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=c.length,p.computeBoundingSphere(),m}var Dc={toward:[-.866,-.5],run:1.02};function bd(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,c,p,i]of yd(e).pads){let m=r5(.03,an-e(h,c)),x=m*Dc.run;for(let[v,z,b,w,g,S]of[[-.012,-.008,1.02,1.2,0,.34],[Dc.toward[0]*x,Dc.toward[1]*x,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let y=r.length/3,f=h+v,E=c+z,T=(M,k,A)=>{r.push(f+nr(k)*p*M,an+.0035,E+bo(k)*p*M),s.push(g,A)};T(0,0,S);for(let[M,k]of[[b*.82,S],[b*w,0]])for(let A=0;A<o;A++)T(M,i+A/o*ga,k);for(let M=0;M<o;M++){let k=y+1+M,A=y+1+(M+1)%o;a.push(y,A,k,k,A,k+o,A,A+o,k+o)}}}let l=new Ve;l.setAttribute("position",new Ge(r,3)),l.setAttribute("shade",new Ge(s,2)),l.setIndex(a),l.computeBoundingSphere();let d=new dt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:je,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${an.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ni[0]*.7).toFixed(1)}, ${Ni[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ae(l,d);return u.name="lily_shade",u.renderOrder=2,u}var c5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ss=.02,Pc=new Z(14,0,0),ya={c:new Z(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Sd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var wa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function l5(e,t={},{side:n=je,blending:o=V1}={}){return new dt({uniforms:{uColor:{value:new Oe},uColor2:{value:new Oe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Md({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let l=Sd(a),d=(G,K)=>G+(K-G)*l(),u=0,h=new Z,c=new Z;function p(G,K,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let de=Math.atan2(h.x,h.z)+(l()-.5)*se,me=d(G,K);return new Z(t.position.x+Math.sin(de)*me,0,t.position.z+Math.cos(de)*me)}let i=hd({scene:e,phone:r}),m=i.of("butterfly").map(G=>({id:G,ph:l()*10,pos:new Z,vel:new Z,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},z=()=>!1;function b(G,K,se){for(let de=0;de<30;de++){let me=G?new Z(G.x+d(-se,se),0,G.z+d(-se,se)):new Z(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(G&&Math.hypot(me.x-G.x,me.z-G.z)<K)&&n(me.x,me.z)>.25&&!z(me.x,me.z))return me}return null}let w=!1,g=!1,S=d(15,35);function y(G){let K=m[0],se=G?new Z(G.x,0,G.z):b(p(5,8,.3),0,1.5);return se?(K.pos.set(se.x,n(se.x,se.z)+K.h,se.z),K.goal=b(se,1,3),g=!0,!0):!1}let f=(G,K)=>(G[0]-K[0])**2+(G[1]-K[1])**2+(G[2]-K[2])**2;function E(G,K){let se=x.filter(de=>de[3]>1&&!m.some(me=>me!==G&&me.perch&&f(me.perch,de)<.06));return se.length?(G.perch=K||se[Math.floor(l()*se.length)],G.sat=0,G.stay=d(9,26),!0):!1}function T(G,K,se,de){let me=G.perch,Re=c.set(me[0]-G.pos.x,0,me[2]-G.pos.z),De=Re.length(),xt=me[1]+.012;if(G.sat){G.sat+=K,G.pos.lerp(c.set(me[0],xt,me[2]),Math.min(1,K*5));let pt=.16+1.3*wa(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));G.open+=(pt-G.open)*Math.min(1,K*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=b(G.pos,2,6)||b()||G.goal,G.vel.set(0,0,.6))}else{let pt=Math.min(1.1,.25+De*.9),en=Math.atan2(Re.z,Re.x)+Math.min(1,De)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));G.vel.lerp(c.set(Math.cos(en)*pt,0,Math.sin(en)*pt),Math.min(1,K*4)),De<.25?(G.pos.x+=(me[0]-G.pos.x)*Math.min(1,K*3.5),G.pos.z+=(me[2]-G.pos.z)*Math.min(1,K*3.5)):G.pos.addScaledVector(G.vel,K);let Et=xt+Math.min(.7,De*.6)+.06*Math.sin(se*3.1)*Math.min(1,De);G.pos.y+=(Et-G.pos.y)*Math.min(1,K*3),G.vel.lengthSq()>1e-4&&De>.12&&(G.yaw=Math.atan2(-G.vel.x,-G.vel.z)),G.open=.22+1.02*(.5+.5*Math.sin(se*24)),De<.02&&Math.abs(xt-G.pos.y)<.02&&(G.sat=.001)}i.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.03*Math.sin(se*1.3),G.sat?.22:.1,G.open,de)}let M=i.of(Jt).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function k(G){let K=G.to||x[Math.floor(l()*x.length)],se=null;for(let de=0;de<14;de++){let me=x[Math.floor(l()*x.length)],Re=f(me,K);Re>.004&&!M.some(De=>De.to===me)&&(!se||Re<f(se,K)&&l()<.85)&&(se=me)}G.from=K,G.to=se||K,G.t0=u,G.fly=.7+Math.sqrt(f(G.from,G.to))/.85,G.hold=d(1.2,5)}function A(){if(!x.length||o&&!H){M.forEach(G=>i.away(G.id));return}for(let G of M){(!G.to||u-G.t0>G.fly+G.hold)&&k(G);let K=Math.min(1,(u-G.t0)/G.fly),se=wa(0,1,K),de=Math.sin(K*Math.PI),me=u*1.7+G.ph,Re=[0,1,2].map(pt=>G.to[pt]-G.from[pt]),De=K>=1,xt=De?.9*Math.sin(me*.8):0;if(K<.85&&Re[0]*Re[0]+Re[2]*Re[2]>1e-4){let pt=Math.atan2(-Re[0],-Re[2]);G.yaw+=Math.atan2(Math.sin(pt-G.yaw),Math.cos(pt-G.yaw))*.12}i.pose(G.id,G.from[0]+Re[0]*se+.05*de*Math.sin(me*3.1),G.from[1]+Re[1]*se+.012+de*(.07+.05*Math.sin(me*2.3)),G.from[2]+Re[2]*se+.05*de*Math.cos(me*2.7),G.yaw+xt,.1*de*Math.sin(me*3.1),De?.35+.08*Math.sin(me*4):-.12,De?0:1)}}let H=!1;function C(G){if(w||(w=!0,m.forEach(K=>{let se=b();se&&(K.pos.set(se.x,n(se.x,se.z)+.85,se.z),K.goal=b(se,2,8))})),o&&!g){m.forEach(K=>i.away(K.id));return}if(!o&&u>=S){let K=m[Math.floor(l()*m.length)],se=b(p(4,9,.5),0,1.5);se&&(K.goal=se),S=u+d(30,70)}m.forEach((K,se)=>{if(!K.goal)return;let de=u+K.ph,me=!o||K===m[0]||K.stay>1e5?1:0;if(K.perch){T(K,G,de,me);return}let Re=c.set(K.goal.x-K.pos.x,0,K.goal.z-K.pos.z),De=Re.length();if(De<.6&&(K.rest+=G,K.rest>d(.5,3))){if(x.length&&l()<.3&&E(K))return;K.goal=l()<.75?b(K.pos,2,7)||K.goal:b()||K.goal,K.rest=0}let xt=Math.atan2(Re.z,Re.x)+1.1*Math.sin(de*.9)+.6*Math.sin(de*2.3+se),pt=(De<.6?.35:1.1)*(.75+.35*Math.sin(de*3.1));if(K.vel.lerp(new Z(Math.cos(xt)*pt,0,Math.sin(xt)*pt),Math.min(1,G*3)),z(K.pos.x,K.pos.z)){let tn=b();tn&&(K.pos.set(tn.x,n(tn.x,tn.z)+K.h,tn.z),K.goal=b(tn,2,8)||tn)}else z(K.pos.x+K.vel.x*G,K.pos.z+K.vel.z*G)?(K.vel.multiplyScalar(-.6),K.goal=b(K.pos,2,7)||b()||K.goal):K.pos.addScaledVector(K.vel,G);z(K.goal.x,K.goal.z)&&(K.goal=b(K.pos,2,7)||b()||K.goal);let en=Math.sin(de*24)*(Math.sin(de*.7+se)>-.55?1:.12),Et=n(K.pos.x,K.pos.z);!(Et>.1)&&K.goal&&(K.goal=b(K.pos,0,4)||b()),K.pos.y+=(Math.max(Et,.02)+K.h+.3*Math.sin(de*.8+se)+.08*en-K.pos.y)*Math.min(1,G*4),K.vel.lengthSq()>1e-6&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*en),i.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.15*Math.sin(de*1.7),.12,K.open,me)})}let L=i.of(xa).map(G=>({id:G,pos:new Z,yaw:0,from:new Z,to:new Z,t0:0,hold:0})),D=null,R=d(8,18);function _(){t.getWorldDirection(h);let G=Cc.filter(({at:[K,se]})=>{let de=K-t.position.x,me=se-t.position.z,Re=Math.hypot(de,me);return Re>2&&Re<24&&(de*h.x+me*h.z)/Re>.3});if(G.length){let{at:[K,se]}=G[Math.floor(l()*G.length)];return new Z(K,ss,se)}for(let K=0;K<24;K++){let se=p(3,16,1.1),de=n(se.x,se.z);if(de>-.25&&de<.18)return se.y=Math.max(de,ss),se}return null}function B(G){let K=G||_();if(!K)return!1;let se=l()<.6?1:2;return D={t0:u,dur:d(26,48),c:K,n:se},L.forEach((de,me)=>{de.from.set(K.x+d(-1,1),K.y+d(.9,1.4),K.z+d(-1,1)),de.to.copy(de.from),de.t0=u,de.hold=d(.6,2),de.pos.copy(de.from),me>=se&&i.away(de.id)}),!0}function P(){if(!D){!o&&u>=R&&!B()&&(R=u+10);return}let G=u-D.t0;if(G>D.dur){D=null,L.forEach(K=>i.away(K.id)),R=u+d(14,40);return}L.forEach((K,se)=>{if(se>=D.n)return;let de=(u-K.t0)/.45;if(de>=1&&u-K.t0>.45+K.hold){K.from.copy(K.pos);let xt=D.c;K.to.set(xt.x+d(-2.2,2.2),0,xt.z+d(-2.2,2.2)),K.to.y=Math.max(n(K.to.x,K.to.z),ss)+d(.85,1.5),G>D.dur-2&&(K.to.y+=6),K.t0=u,K.hold=d(.5,2.2)}let me=wa(0,1,Math.min(1,de));K.pos.lerpVectors(K.from,K.to,me),K.pos.y+=.02*Math.sin(u*7+se);let Re=K.to.clone().sub(K.from);if(Re.lengthSq()>1e-6){let xt=Math.atan2(-Re.x,-Re.z);K.yaw+=Math.atan2(Math.sin(xt-K.yaw),Math.cos(xt-K.yaw))*.2}let De=de>0&&de<1?Math.sin(de*Math.PI):0;i.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.12*Math.sin(u*2.1+se)*(1-De),-.3*De,1,Math.max(0,Math.min(1,G/.8,(D.dur-G)/.8)))})}let W=fd({scene:e,camera:t,rand:l}),j=d(4,7),$=new Yt,ne=new _e,Q=new Z(10,ss+.4,0),J=(G,K)=>{let se=n(G,K);return se===0||se<-.2},ae=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),te=[10.75,15.08],re=G=>J(G.x,G.z)&&Math.hypot(G.x-te[0],G.z-te[1])>20&&ae.every(([K,se])=>n(G.x+K,G.z+se)<.05),Y=G=>[0,1,2,3,4,5,6,7].some(K=>{let se=K*Math.PI/4;return[11,16,21].some(de=>n(G.x+Math.cos(se)*de,G.z+Math.sin(se)*de)>.05)});function U(){for(let G=0;G<80;G++){let K=new Z(d(-40,62),ss+.4,d(-38,48)),se=K.distanceTo(t.position);if($.containsPoint(K)&&se>8&&se<Q.distanceTo(t.position)+4&&re(K)&&Y(K))return K}for(let G=0;G<24;G++){let K=p(12,40,.8);if(re(K))return K}return null}function q(G){t.updateMatrixWorld(),ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),$.setFromProjectionMatrix(ne);let K=G||U();if(!K)return!1;let se=l()<.35?1:l()<.55?2:3,de=[K];for(let me=1;me<se;me++)de.push(l()<.45?de[me-1]:U()||de[me-1]);return W.school(de)}let N=!1;function O(G){if(N=G,G)for(let K of[...W.fishes,...Object.values(W.parts).flat().map(se=>se.mesh)])K&&(K.visible=!1)}function V(G){N||(W.update(G),!W.active&&!o&&u>=j&&(j=u+(q()?d(12,22):2)))}let I=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,F=Array.from({length:5},()=>{let G=l5(I),K=new Ae(new Fo(.13,.21),G);return K.visible=!1,e.add(K),{l:K,m:G,st:null}}),X=d(4,10);function oe(G){let K=F.find(Re=>!Re.st);if(!K)return;let se=d(0,Math.PI*2),de=ya.r*Math.sqrt(l()),me=G||new Z(ya.c.x+Math.cos(se)*de,d(ya.y0,ya.y1),ya.c.z+Math.sin(se)*de);K.st={t0:u,p0:me.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Be(d(.15,.45),d(-.15,.15)),landed:-1},K.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),K.l.visible=!0,K.l.position.copy(me)}function ie(){!o&&u>=X&&(t.position.distanceTo(ya.c)<70&&oe(),X=u+d(6,16)),F.forEach(G=>{let K=G.st;if(!K)return;let se=u-K.t0;if(K.landed<0){let de=K.p0.y-K.fall*se,me=K.p0.x+K.drift.x*se+K.sway*Math.sin(se*6.283/K.per+K.ph),Re=K.p0.z+K.drift.y*se+K.sway*.6*Math.cos(se*6.283/K.per+K.ph),De=n(me,Re)+.03;G.l.position.set(me,Math.max(de,De),Re),G.l.rotation.set(se*K.spin,se*K.spin*.7+K.ph,.9*Math.sin(se*6.283/K.per+K.ph)),de<=De&&(K.landed=u,G.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let de=(u-K.landed)/6;G.m.uniforms.uAlpha.value=1-wa(.5,1,de),de>1&&(G.st=null,G.l.visible=!1,G.m.uniforms.uAlpha.value=1)}})}let ce=1.45;function ge(){let G=[],K=[],se=[],de=[],me=[],Re=Ie=>new Oe(Ie),De=Re("#f3f4f2"),xt=Re("#a4adb5"),pt=Re("#e9bd3c"),en=Re("#1c1c1c");function Et(Ie,zt,po,Vt){return G.push(Ie[0],Ie[1],Ie[2]),K.push(zt.r,zt.g,zt.b),se.push(po),de.push(Vt[0],Vt[1],Vt[2]),G.length/3-1}function Ur(Ie,zt,po,Vt,Ft,jn,on=12,gr=10,dc=0){let Y3=G.length/3;for(let yr=0;yr<=gr;yr++){let jr=yr/gr*Math.PI,gn=Math.cos(jr),Kr=Math.sin(jr);for(let mc=0;mc<=on;mc++){let N1=mc/on*Math.PI*2,pc=Kr*Math.cos(N1),hc=Kr*Math.sin(N1),Z3=typeof jn=="function"?jn(pc,hc,gn):jn,O1=1-dc*Math.max(0,-gn);Et([pc*Vt*O1,zt+hc*Ft*O1,Ie+gn*po],Z3,-9,[pc/Vt,hc/Ft,gn/po].map((Q3,Ly,J3)=>Q3/Math.hypot(...J3)))}}for(let yr=0;yr<gr;yr++)for(let jr=0;jr<on;jr++){let gn=Y3+yr*(on+1)+jr,Kr=gn+on+1;me.push(gn,Kr,gn+1,gn+1,Kr,Kr+1)}}Ur(0,0,.26,.062,.06,(Ie,zt)=>zt>.35&&Math.abs(Ie)<.85?xt:De,12,10,.45),Ur(.265,.04,.06,.042,.045,(Ie,zt,po)=>po>.2&&zt>.25&&Math.abs(Ie)>.55&&Math.abs(Ie)<.85?en:De,8,6),Ur(.345,.03,.05,.012,.016,pt,6,5);{let Ie=G.length/3,zt=[0,1,0];Et([0,.012,-.18],De,-9,zt),Et([-.065,.006,-.33],De,-9,zt),Et([.065,.006,-.33],De,-9,zt),Et([0,.006,-.315],De,-9,zt),me.push(Ie,Ie+1,Ie+3,Ie,Ie+3,Ie+2)}let tn=ce/2,$r=.36,K3=Ie=>Ie<$r?.06+.04*Ie/$r:.1-.62*(Ie-$r),X3=Ie=>Ie<$r?-.12+.005*Ie/$r:-.115-.3*(Ie-$r);for(let Ie of[1,-1]){let zt=G.length/3,po=14;for(let Vt=0;Vt<=po;Vt++){let Ft=.05+(tn-.05)*Vt/po,jn=K3(Ft),on=X3(Ft),gr=Math.max(0,(Ft-(tn-.16))/.16),dc=on+(jn-on)*Math.pow(gr,1.5)*.92;Et([Ie*Ft,.03,jn],De,Ie*Ft,[0,1,0]),Et([Ie*Ft,.03,dc],De,Ie*Ft,[0,1,0])}for(let Vt=0;Vt<po;Vt++){let Ft=zt+2*Vt;me.push(Ft,Ft+1,Ft+2,Ft+1,Ft+3,Ft+2)}}for(let Ie=0;Ie<me.length;Ie+=3){let[zt,po,Vt]=[me[Ie],me[Ie+1],me[Ie+2]];if(se[zt]===-9)continue;let Ft=G[po*3]-G[zt*3],jn=G[po*3+2]-G[zt*3+2],on=G[Vt*3]-G[zt*3],gr=G[Vt*3+2]-G[zt*3+2];jn*on-Ft*gr<0&&(me[Ie+1]=Vt,me[Ie+2]=po)}let xr=new Ve;return xr.setAttribute("position",new Ge(G,3)),xr.setAttribute("color",new Ge(K,3)),xr.setAttribute("span",new Ge(se,1)),xr.setAttribute("normal",new Ge(de,3)),xr.setIndex(me),xr.boundingSphere=new ao(new Z,1),xr}let ee=`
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
    }`,ve=ge(),ue=5,xe=new dt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Z(.84,.24,.485).normalize()}},vertexShader:ee,fragmentShader:le,side:je,fog:!1}),pe=new yo;pe.visible=!1,e.add(pe);let Ee=Array.from({length:ue},()=>{let G=xe.clone(),K=new Ae(ve,G);return K.frustumCulled=!1,pe.add(K),{g:K,m:G,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),Me=null,Le=d(6,12),Ne=new Z,nt=new Z,ft=new Z,bt=new Z,ye=new Z,We=new Z,Ue=new _e,Rt=new Z(0,1,0),rt=new Ut,St=new Z(0,0,1);function Mt(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let G=Pc.clone().sub(t.position).setY(0);G.lengthSq()<1&&G.copy(h),G.normalize();let K=new Z(-G.z,0,G.x),se=Pc.clone().addScaledVector(G,d(80,110)).addScaledVector(K,d(-5,15)).setY(0),de=l()<.35,me=Pc.clone().addScaledVector(K,de?d(2,16):d(24,34)).addScaledVector(G,d(-8,8)).setY(0),Re=2+Math.floor(l()*(ue-2)),De=se.distanceTo(me),xt=K.clone().multiplyScalar(.12).addScaledVector(G,-1).normalize(),pt=d(3.4,4.4),en=d(5,9);Me={t0:u,n:Re,from:se,mid:me,L1:De,on:xt,speed:pt,hold:en,h0:d(12,16),h1:d(9,13),dur:en+3+(De+60)/pt},Ee.forEach((Et,Ur)=>{Et.g.visible=Ur<Re,Et.r=d(5,10),Et.w=(l()<.75?1:-1)*d(6.5,8.5)/Et.r,Et.ph=d(0,6.28),Et.y=d(-2,2),Et.bout=u+d(0,6),Et.boutLen=d(1.6,3.2),Et.off=[d(-6,6),d(-6,6)]}),pe.visible=!0}function _t(G,K,se){let de=K-Me.hold,me=.3*K+(de<=0?0:de<6?Me.speed*de*de/12:Me.speed*(de-3)),Re=me<Me.L1?Me.from.clone().lerp(Me.mid,me/Me.L1):Me.mid.clone().addScaledVector(Me.on,me-Me.L1),De=Math.min(1,me/Me.L1),xt=Me.h0+(Me.h1-Me.h0)*De*De*(3-2*De),pt=G.ph+G.w*K;return se.set(Re.x+G.off[0]+G.r*Math.cos(pt),xt+G.y+.8*Math.sin(K*.4+G.ph),Re.z+G.off[1]+G.r*Math.sin(pt))}function $e(){if(!Me)if(!o&&u>=Le)Mt();else return;let G=u-Me.t0;if(G>Me.dur){Me=null,pe.visible=!1,Le=u+d(25,50);return}for(let K=0;K<Me.n;K++){let se=Ee[K];_t(se,G,se.g.position),_t(se,G-.1,Ne),_t(se,G+.1,nt),We.subVectors(nt,Ne).multiplyScalar(5),ft.copy(nt).add(Ne).addScaledVector(se.g.position,-2).multiplyScalar(100),Ue.lookAt(We,ye,Rt),se.g.quaternion.setFromRotationMatrix(Ue),bt.setFromMatrixColumn(Ue,0),se.g.quaternion.multiply(rt.setFromAxisAngle(St,-Math.atan2(ft.dot(bt),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+d(3,9),se.boutLen=d(1.4,3));let de=wa(se.bout,se.bout+.3,u)*(1-wa(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),me=(u-se.bout)*2.6*6.283+se.flapPh,Re=Math.sin(me);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+K)+de*.48*Re,se.m.uniforms.uHand.value=-.22+de*(.3*Math.sin(me-.7)-.05)}}for(let G of[i.mesh,i.wings])G.userData.soon=!0;function Ct(G){W.setRipples(G)}let At=null,Pt=!1;function Dt(){let G=t.position,K=(!o||Pt)&&!N&&G.x>6&&G.x<39&&G.y<9&&Math.abs(G.z)<18;if(!At&&K){let se=Sd(361),de=[];for(let Re=0;Re<(r?44:92);Re++){let De=12+17*se(),xt=15*se()-8,pt=n(De,xt);pt>.2&&de.push(De,pt+.33,xt)}if(!de.length)return;let me=new Ve;me.setAttribute("position",new Ge(de,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,At=new ff(me,new dt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=K,At.material.uniforms.seconds.value=u)}function Ht(G){i.held||(i.clock.value=u%512,C(G),A(),P(),i.show())}function _o(G){o||(u+=G),Dt(),Ht(G),V(o?0:G),ie(),$e()}function Jo(G,K){G==="seeds"?(Pt=!0,Dt()):G==="butterflies"?y(K&&new Z(...K)):G==="bees"?H=!0:G==="settle"?m.forEach((se,de)=>{let me=x.filter(Re=>Re[3]>1)[de*9+3];me&&(g=!0,se.goal=new Z(...me),se.pos.set(me[0],me[1]+.012,me[2]),se.yaw=de*2.1,E(se,me),se.sat=.001,se.stay=1e6,se.pos.y=me[1])}):G==="dragonflies"?B(K&&new Z(...K)):G==="fish"?q(K&&new Z(...K)):G==="leaf"?oe(K&&new Z(...K)):G==="flock"&&Mt()}function Co(G){u+=G,Dt(),Ht(G),V(G),ie(),$e()}return{update:_o,show:Jo,step:Co,setRipples:Ct,setQuiet:O,setKeepOut(G){z=G},setPerches(G){x=G},insects:i,get t(){return u},leap:W,parts:{flies:m,darters:L,bees:M,fish:W.fish,leaves:F,flock:pe}}}var Ed=`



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
`;function Oi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function f5(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(s)),d=r-a,u=s-l,h=o.h[l*o.N+a],c=o.h[l*o.N+a+1],p=o.h[(l+1)*o.N+a],i=o.h[(l+1)*o.N+a+1];return(h+(c-h)*d)*(1-u)+(p+(i-p)*d)*u}function zd(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let l=e.getObjectByName(s);if(!l)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,a,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",l=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(s.matrixWorld),a)r.y=Oi(r.y,n);else{let h=f5(r.x,r.z,n);r.y+=Oi(h,n)-h}r.applyMatrix4(l),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Td(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,d,u,h,c,p){t.beginPath(),t.moveTo(l,d),t.lineTo(u,h),t.lineWidth=c,t.strokeStyle=p,t.stroke()}function s(l,d,u,h,c){let p=Math.hypot(u-l,h-d),i=(o()-.5)*c*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(h-d,u-l));let m=v=>i*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let z=v<0?1.21:.85,b=c*(.84+.26*o()),w=y=>b*Math.pow(Math.sin(Math.PI*Math.pow(y,.86)),.74)*(1.14-.28*y);t.beginPath(),t.moveTo(0,0);for(let y=1;y<=20;y++){let f=y/20;t.lineTo(f*p,m(f)+v*w(f)*(y%2?.95+o()*.05:1))}t.quadraticCurveTo(p*.5,i*2,-1,0);let g=t.createLinearGradient(0,0,p,0),S=(y,f,E)=>"rgb("+x*z*y+","+x*z*f+","+x*z*E+")";g.addColorStop(0,S(1.34,1.96,1.05)),g.addColorStop(.56,S(1.9,2.36,1.09)),g.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let y=0;y<17;y++){let f=o()*.8,E=v*c*o()*.8;r(f*p,m(f)+E,(f+.25)*p,m(f+.25)+E+v*c*.4,.8+o()*5,y%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let y=1;y<5;y++){let f=y*.15;t.beginPath(),t.moveTo(f*p,m(f)),t.quadraticCurveTo((f+.073)*p,m(f)+v*w(f)*.65,(f+.26)*p,m(f+.26)+v*w(f+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(p*.5,i*2,p*.88,m(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(o()-.5)*29,u=l%3===0?2:3,h=c=>96+d*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(h(c),c,h(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let p of c%2?[1,-1]:[-1,1]){let i=c/(u-1),m=166-66*i-o()*12,x=(1-.24*i)*(.86+.22*o());s(h(m),m,96+p*84*x,m-(18+26*o()+24*i)*x,(17+7*o())*(1-.16*i))}s(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new xi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=rn,a.userData.bled=!0,a}var io=512,u5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},d5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],kd=e=>e-io*Math.round(e/io);function m5(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:l}=u5[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,h=(i,m)=>i+(m-i)*u(),c=(i,m)=>{let x=m;for(let[v,z,b]of r){let w=kd(i-v)/(b*3.4),g=kd(m-z);x+=Math.sign(g||1)*b*1.05*Math.exp(-w*w)*Math.exp(-Math.abs(g)/(b*1.7))}return x},p=(i,m,x)=>{for(let v of[-io,0,io])for(let z of[-io,0,io])if(!(i.every(([b,w])=>b+v<-20||w+z<-20)||i.every(([b])=>b+v>io+20)||i.every(([,b])=>b+z>io+20))){e.beginPath(),i.forEach(([b,w],g)=>e.lineTo(b+v,w+z-m(g)/2));for(let b=i.length-1;b>=0;b--)e.lineTo(i[b][0]+v,i[b][1]+z+m(b)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,io,io);for(let[i,m,x,v,z,b]of d5)for(let w=0;w<i;w++){let g=u()*io,S=u()*io,y=h(m,x),f=h(v,z),E=(u()-.5)*5,T=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(b*h(.55,1)).toFixed(2)})`,p(Array.from({length:T+1},(M,k)=>{let A=g+(k/T-.5)*y;return[A,c(A,S+E*(k/T-.5))]}),M=>f*Math.sin(Math.PI*(.06+.88*M/T))**.6,1)}for(let i=0;i<a;i++){let m=u()*io,x=u()*io,v=h(40,120),z=h(3,14);for(let b=0;b<26;b++){let w=u()+u()-1,g=u()+u()-1,S=h(10,62)*(1-.5*Math.abs(g)),y=h(.5,1.7),f=m+w*v,E=x+g*z;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${h(.35,.8).toFixed(2)})`,p(Array.from({length:6},(T,M)=>[f+(M/5-.5)*S,E+(u()-.5)*.7]),T=>y*Math.sin(Math.PI*(.08+.84*T/5)),1)}}for(let[i,m,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(i+v*.4,m,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[i,m,x]of s){let v=0,z=26,b=Array.from({length:z+1},(g,S)=>{let y=i+(S/z-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[y,c(y,m+v+(S/z-.5)*9)]}),w=b.map((g,S)=>Math.max(.35,Math.sin(Math.PI*S/z)*h(.8,2.5)));p(b,g=>w[g],1)}}var Fc={};function Rd(e){if(Fc[e])return Fc[e];let t=document.createElement("canvas");t.width=t.height=io,m5(t.getContext("2d"),e);let n=Fc[e]=new xi(t);return n.name="painted "+e,n.wrapS=n.wrapT=X1,n.colorSpace=rn,n}var Wc={full:-.095,phone:-.14},_d=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float sky,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);
  lit+=fine*(fine>0.?mix(.08,1.,smoothstep(-.62,-.06,lit)):1.);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float top=smoothstep(-.05,.75,sky+.35*(dab.g-.5)+.14*(r-.5)),turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);


  float behind=1.-smoothstep(-.50,-.05,side);
  belly=mix(belly,mix(belly*.72,mix(vec3(.076,.098,.032),vec3(.055,.106,.070),cool),.76*top),behind);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var Nc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Oc=new Map,is=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Nc);function Ad(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Nc))return null;let r=Nc[t],{rows:s,ids:a}=o,l=(d,u)=>s[a.getX(d)*20+r+u];return{count:a.count,getX:d=>l(d,0),getY:d=>l(d,1),getZ:d=>l(d,2)}}function Ld(e,t,n){if(Oc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new Yn(s,1024,r,Xr,Z1);a.magFilter=a.minFilter=yn,a.needsUpdate=!0,Oc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Ic=e=>e.userData.treeRows?Oc.get(e.userData.treeTable).uniforms:null;var eo=[29.507,1.114,-3.097],Dd=6.75,qc=[.96,.94,.87],Gc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},p5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Hd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,p])=>new Uint8Array(t,4+n+c,p),s={count:o.count,levels:[]};p5.forEach(([c,p,,i],m)=>{let x=new Uint8Array(o.count*i);e.decodeVertexBuffer(x,o.count,i,r(o.streams[m])),s[c]=new p(x.buffer)});for(let c of o.levels){let p=new Uint8Array(c[2]*2);e.decodeIndexBuffer(p,c[2],2,r(c)),s.levels.push({index:new Uint16Array(p.buffer),error:c[3]})}let[a,l]=o.box,d=s.position,u=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let p=0;p<3;p++)u[c*3+p]=a[p]+d[c*4+p]/65535*l[p];h[c]=d[c*4+3]/65535}return{...s,position:u,sky:h}}function Bd(e,t,n){let o=new Ve,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[c,p,i]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],m=.095*(p-1.1)+.85*Math.max(0,p-5);r[h*2]=.62*(c-m)-.74*(i-.12*Math.max(0,p-5)),r[h*2+1]=.16*p;for(let x=0;x<3;x++)s[h*4+x]=Math.min(255,Math.round(qc[x]*Gc(p)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(s,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[a,l,d]=t.levels.map(h=>new we(h.index,1));o.setIndex(n?l:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ae(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?l:a,far:d,on:"near"}}),u}var{sin:cs,cos:Gi,min:Ui,max:ls,abs:$c,hypot:jc,PI:Cd,exp:h5,log:Dw,floor:Ii,round:Kc}=Math,$i=(e,t=0,n=1)=>Ui(n,ls(t,e)),ba=(e,t,n)=>e+(t-e)*n,Vc=1/2048,Uc=[8,12],Pd=[.4,.6],v5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},fs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Vi=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],sn=e=>{let t=jc(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Wd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),l=new Uint16Array(s.buffer),d=[],u=0;for(let h=0;h<o.chains;h++){let c=[];for(let p=0;p<l[h*4];p++,u++)c.push([a[u*4]*Vc+eo[0]+1.5,a[u*4+1]*Vc+eo[1]+9,a[u*4+2]*Vc+eo[2],.001*h5(a[u*4+3]/4096)]);d.push({P:c,row:l[h*4+1],leafy:l[h*4+2]===1,lobe:l[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var qi=sn([.84,.242,.485]);function x5(e,t,n,o){let r=v5(n*7919+17),s=e.P,a=s.length,l=s[a-1],d=Uc[0]+Ii(r()*(Uc[1]-Uc[0]+1)),u=sn([(l[0]-t[0])/t[3]**2,(l[1]-t[1])/t[4]**2,(l[2]-t[2])/t[5]**2]),h=r()*6.28;for(let c=0;c<d;c++){let p=c===d-1,i=p?1:ba(.3,1,(c+.3+.5*r())/d),m=Ui(i*(a-1),a-1.001),x=Ii(m),v=s[x],z=s[x+1],b=[0,1,2].map(A=>ba(v[A],z[A],m-x)),w=sn([z[0]-v[0],z[1]-v[1],z[2]-v[2]]),g=sn(fs(w,$c(w[1])<.9?[0,1,0]:[1,0,0])),S=fs(g,w),y=h+c*2.39996,f=p?.15:ba(1.15,.7,i),E=sn([0,1,2].map(A=>w[A]*.9+(g[A]*Gi(y)+S[A]*cs(y))*f+u[A]*.55+(A===1?-.22:0)+(r()-.5)*.25)),T=[0,1,2].map(A=>u[A]*.62+qi[A]*.3+(A===1?.62:0)+(r()-.5)*.85),M=Vi(T,E),k=sn(T.map((A,H)=>A-E[H]*M));o({at:b,axis:E,normal:k,long:ba(Pd[0],Pd[1],r())*(p?1.08:1),cell:Ii(r()*16),seed:r(),bend:ba(.1,.42,r()),fold:ba(.1,.34,r()),out:u})}}var g5=.58,Fd=sn([qi[0],qi[1]+.75,qi[2]]),y5=(e,t)=>{let n=9;for(let o of t)n=Ui(n,jc((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return $i((.9-n)/.34)},w5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/g5):[0,0,0];return $i(Vi(o,Fd)*.52+Vi(r,Fd)*.86,-1,1)},b5=sn([-.7,.7,-.1]),S5=(e,t)=>$i(Vi([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),b5),-1,1),M5=(e,t)=>Kc((t*.5+.5)*255)*4+e,E5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],z5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function T5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((i,m)=>{i.leafy&&x5(i,t[i.lobe],m,x=>{x.seed<=o&&r.push({...x,row:i.row,lobe:t[i.lobe]})})});let s=new Map;for(let i of r){let m=s.get(i.row)||[0,0,0,0];for(let x=0;x<3;x++)m[x]+=i.at[x];m[3]++,s.set(i.row,m)}for(let i of s.values())for(let m=0;m<3;m++)i[m]/=i[3];let a=r.length,l=new Float32Array(a*45),d=new Int8Array(a*60),u=new Uint16Array(a*30),h=new Uint16Array(a*15),c=new Uint32Array(a*48),p=new Float32Array((n.length+a)*20);return n.forEach((i,m)=>p.set(i,m*20)),r.forEach((i,m)=>{let{at:x,axis:v,normal:z,long:b,cell:w,bend:g,fold:S}=i,y=fs(v,z),f=n.length+m,E=f*20;p.set(n[i.row],E),p.set(x,E+12),p.set(v,E+15),p[E+18]=i.seed;{let A=y5(x,t);p[E+19]=M5(ls(-1,w5(x,i.lobe,s.get(i.row))-.95*A),ls(-1,S5(x,i.lobe)-.55*A))}let T=b*.46,M=w%4/4,k=Ii(w/4)/4;for(let A=0;A<5;A++){let H=A/4,C=g*H,L=Gi(C),D=cs(C),R=T*(1-.12*H);for(let _=0;_<3;_++){let B=m*15+E5[A][_],P=_-1,W=$c(P)*S;for(let j=0;j<3;j++)l[B*3+j]=x[j]+b*H*(v[j]*L-z[j]*D*.55)+y[j]*P*R*Gi(S)+z[j]*W*R*.8,d[B*4+j]=Kc($i((z[j]*L+v[j]*D)*.92-y[j]*P*S,-1,1)*127);u[B*2]=(M+.004+.121*_)*65535,u[B*2+1]=(k+.246-.242*H)*65535,h[B]=f}}for(let A=0;A<48;A++)c[m*48+A]=m*15+z5[A]}),{n:a,position:l,normal:d,uv:u,id:h,index:c,table:p}}function k5({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],l=[],d=[],u=[],h=0;for(let c of e){let p=c.P[0][3],i=t?p>.1?9:p>.045?6:p>.016?4:3:p>.1?14:p>.045?9:p>.016?6:3,m=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,x=m.length,v=null,z=0;for(let b=0;b<x;b++){let w=m[ls(0,b-1)],g=m[Ui(x-1,b+1)],S=sn([g[0]-w[0],g[1]-w[1],g[2]-w[2]]);v||(v=$c(S[1])<.9?[0,1,0]:[1,0,0]);let y=sn(fs(S,v)),f=fs(y,S);v=f,b&&(z+=jc(m[b][0]-m[b-1][0],m[b][1]-m[b-1][1],m[b][2]-m[b-1][2]));for(let E=0;E<=i;E++){let T=E/i*2*Cd,M=Gi(T),k=cs(T),A=m[b][3]*(p>.045?1+.07*cs(3*T+z*1.7)+.05*cs(5*T-z*2.3):1);for(let H=0;H<3;H++){let C=y[H]*M+f[H]*k;n.push(m[b][H]+C*A),o.push(Kc(C*127))}o.push(0),r.push(E/i*2*Cd*ls(.05,p)*.97,z*.16),s.push(c.row),a.push(m[b][3]),l.push(36+M*p,9.6+z*1.05+c.row*1.3,k*p)}if(b)for(let E=0;E<i;E++){let T=h+(b-1)*(i+1)+E,M=T+i+1,k=[T,T+1,M,M,T+1,M+1];d.push(...k),p>.02&&u.push(...k)}}h+=x*(i+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(l),near:Uint32Array.from(d),far:Uint32Array.from(u)}}function Nd(e,{keep:t,phone:n}){let o=T5(e,t),r=k5(e,n),s=new Ve,a=new Ve,l=(d,u,h,c,p=!1)=>d.setAttribute(u,new we(h,c,p));l(s,"position",r.position,3),l(s,"normal",r.normal,4,!0),l(s,"uv",r.uv,2),l(s,"_tree_id",r.id,1),l(s,"_girth",r.girth,1),l(s,"color",Uint8Array.from({length:r.girth.length*4},(d,u)=>u%4===3?255:qc[u%4]*255*Gc(r.position[(u>>2)*3+1])),4,!0),l(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),l(a,"position",o.position,3),l(a,"normal",o.normal,4,!0),l(a,"uv",o.uv,2,!0),l(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let d of[s,a])Ld(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new et(new Z(...eo)).union(s.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:ht,cos:ln,PI:ms,min:ps,max:Xi,abs:R5,exp:Yi,hypot:_5}=Math,Tr=ms*2,Xc=(e,t,n)=>e+(t-e)*n,Ki=(e,t,n)=>{let o=ps(1,Xi(0,(n-e)/(t-e)));return o*o*(3-2*o)},Yc=e=>e-Tr*Math.round(e/Tr),Od=0,Id=1,ji=2,us=8,ds=9,Zc=10,Lo=No.log.len/2,A5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Sa={x:-.21,long:.22,wide:.56},Ao={x:-.43,a:.98,r:.044,out:.036},L5=(e,t)=>Yi(-(((e-Sa.x)/Sa.long)**4)-(t/Sa.wide)**4);function cn(e,t){t=Yc(t);let n=Xi(0,e),o=ps(Lo-e,Lo+e),r=Xi(0,-ln(t)),s=L5(e,t),a=No.log.r+.01*n+.055*n*n+.026*r*r-.01*Ki(-.35,-.72,e);for(let[d,u,h]of A5)a+=u*Ki(.2,.76,e)**1.35*Yi(-((Yc(t-d)/h)**2));a+=.011*ln(t-.8)*(1-2.1*(e/Lo)**2),a+=(1-s)*(.0048*ht(3*t+1.3+e*2.1)+.0036*ht(5*t-e*3.4)+.0042*ht(11*t+1.8*ht(e*5.1+t)+e*2.3)*(.55+.45*ht(e*6.3+t*3)))-.0065*s;let l=_5((e-Ao.x)*.9,Yc(t-Ao.a)*No.log.r)/.1;return a+=.03*Yi(-l*l),a-.009*Ki(.022,0,o)}var D5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function qd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let l=2*a-1,d=Lo*(n?Math.sign(l)*(1-(1-R5(l))**1.25):l),u=ms-s*Tr;e.put(t(d,u,cn(d,u)),d,u,Od)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,l)=>{let d=a*Tr*s-ms,u=cn(s*Lo,d)*l;e.put(t(s*(Lo+.003*(1-l*l)),d,u),l,d,Id)});{let s=n?16:6,a=cn(Ao.x,Ao.a)-.04,l=new Z(...t(Ao.x,Ao.a,a)),d=new Z(...t(Ao.x-.03,Ao.a-.1,a+.1)).sub(l).normalize(),u=.04+Ao.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Ao.r],[u,Ao.r-.004]],Od,s,p=>1+.05*ht(3*p+1)+.03*ht(5*p)),e.id=3;let[h,c]=H5(d);e.net(n?2:1,s,(p,i)=>{let m=p*Tr,x=(Ao.r-.004)*i*(1+.05*ht(3*m+1)+.03*ht(5*m)),v=l.clone().addScaledVector(d,u+.002*(1-i)).addScaledVector(h,ln(m)*x).addScaledVector(c,ht(m)*x);e.put(v.toArray(),i,m,Id+.5)})}n&&D5.forEach(([s,a,l,d,u],h)=>{e.id=h;let c=5,p=20,i=v=>1+.13*ht(3*v+h*2.1)+.09*ht(5*v+h)+.05*ht(8*v+h*1.7),m=(v,z)=>{let b=z*i(v),w=Xi(-Lo+.004,ps(Lo-.004,s+l*b*ln(v))),g=a+d*b*ht(v),S=u*(1-z**2.4)*(.8+.12*ht(w*61+h)+.12*ht(g*15+w*23))-.004*z**4;return[w,g,S]};e.net(c,p,(v,z)=>{let[b,w,g]=m(-v*Tr,z);e.put(t(b,w,cn(b,w)+g),1-z,Qt(h*7.7+v*p),ji)});let x=Math.round(20+200*l);for(let v=0;v<x;v++){let z=(v+.6*Qt(v+h*31))/x*Tr,b=.72+.26*Qt(v*3.1+h),[w,g,S]=m(z,b),y=cn(w,g)+S,f=.013+.014*Qt(v*5.3+h*3),E=.0034+.0022*Qt(v*9.1),T=new Z(...t(w,g,y-.002)),M=new Z(...t(w,g,y+.01)).sub(T).normalize(),k=new Z(...t(w+.012*ln(z),g+.05*ht(z),y)).sub(T).normalize(),A=M.clone().cross(k).normalize(),H=T.clone().addScaledVector(k,f*.78).addScaledVector(M,f*.55);H.y-=f*.3;let C=e.count;e.put(T.clone().addScaledVector(A,E).toArray(),.3,Qt(v),ji+.5),e.put(T.clone().addScaledVector(A,-E).toArray(),.3,Qt(v),ji+.5),e.put(H.toArray(),.95,Qt(v),ji+.5),e.index.push(C,C+1,C+2)}})}var H5=e=>{let t=new Z(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Z().crossVectors(e,t)]};function Gd(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(Qt(r)-.5),a=.13+.08*Qt(r*3+1),l=.15+.07*Qt(r*5+2),d=[ln(s),ht(s)],u=10,h=p=>{let i=t[0]+d[0]*a*p,m=t[1]+d[1]*a*p;return new Z(i,n(t[0],t[1])-.01+l*(1.62*p-1.02*p*p),m)};e.id=r;let c=new Z(-d[1],0,d[0]);for(let p of[-1,1])for(let i=1;i<=u;i++){let m=.1+.88*i/u,x=h(m),v=h(ps(1,m+.085)).sub(x),z=.056*ht(ms*ps(1,.18+.82*m))**.7+.004,b=e.count,w=x.clone().addScaledVector(c,p*z).addScaledVector(v,.9);w.y-=z*.3;let g=.5+.5*Qt(i+r*11);e.put(x.toArray(),m,g*.55,ds),e.put(x.clone().add(v).toArray(),m,g*.7,ds),e.put(w.toArray(),m,g,ds),p<0?e.index.push(b,b+1,b+2):e.index.push(b+1,b,b+2)}}}function Vd(e,t,n){t.forEach(([o,r,s,a,l,d],u)=>{for(let h=0;h<d;h++){let c=y=>Qt(u*17.3+h*5.9+y),p=o+.05*(c(1)-.5),i=r+.05*(c(2)-.5),m=Math.atan2(a,s)+2.3*(c(3)-.5),x=l*1.3*(.5+.62*c(4)),v=x*(.22+.55*c(5)),z=.0044+.0034*c(6),b=m+1.57+.8*(c(7)-.5),w=n(p,i)-.008,g=e.count,S=(y,f,E,T)=>e.put([p+ln(m)*v*y+ln(b)*z*E*T,w+x*f,i+ht(m)*v*y+ht(b)*z*E*T],f,c(8),Zc);e.id=u+h;for(let[y,f,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let T of[-1,1])S(y,f,E,T);S(1,1-.12*c(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function Ud(e,t,n){let o=new Z(-ht(t.rod.az),0,ln(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let l=new Z(s.f,s.g+s.h,s.r),d=a?[-.055,.035]:[-.02,.03],u=s.h+.1,h=a?1:1.25,c=n?a?9:5:2,p=Array.from({length:c+1},(m,x)=>{let v=x/c,z=1-v,b=ht(ms*v)*u*.03;return[l.x+d[0]*z+b*ht(v*6+a*2),l.y-.01-u*z,l.z+d[1]*z+b*ln(v*5+a)]}),i=m=>1+(n?.16*Yi(-(((m-.46)/.05)**2))+.22*Ki(.86,1,m):0);e.id=10+a,e.cord(p,m=>Xc(.0148,.0112,m)*i(m),us,r);for(let[m,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let z=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,S])=>{let y=l.clone().addScaledVector(o,m*g*v*h);return y.y+=S,y.toArray()});e.id=12+a*2+(m>0?1:0),e.cord(n?z:[z[0],z[2],z[4]],g=>Xc(.0104,.0064,g),us,r);let b=new Z(...z[4]),w=b.clone().sub(new Z(...z[3])).normalize();n&&e.turned(b.toArray(),w.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],us+.5,r)}if(a&&n){let x=new Z(...p[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>Xc(.0075,.005,v),us,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],us+.5,6)}})}var $d=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Sa.x.toFixed(3)})) / ${Sa.long.toFixed(3)}, da = a / ${Sa.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Lo-.012).toFixed(3)}, ${Lo.toFixed(3)}, abs(x));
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
`;var{sin:rr,cos:Qc,tan:B5,max:tl,min:Jc,abs:el,hypot:C5,atan2:P5}=Math,F5=(e,t,n)=>{let o=Jc(1,tl(0,(n-e)/(t-e)));return o*o*(3-2*o)},to={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},jd=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=tl(n,cn(e+o,t+r)-.1*el(o)-.012*el(r));return n};function ol(e,t,n){let o=(n-.5)*2*to.half+.03*Qc(t*9),r=el(o),s=Math.sign(o),a=to.from+to.wide*t+.012*rr(n*5.2+t*3)*(1-.4*t),l=Jc(t,1-t)<.004||Jc(n,1-n)<.004?-.0055:0,d=t*6.2832,u=s>0?1.1:3.4,h=F5(.75,1.95,r),c=(.0022+.0165*h)*(.62*rr(d*3.35+u+.7*rr(d*1.3+u))+.38*rr(d*6.2+u*2+1.1*n)),p=.0046*rr(d*1.6+o*2.1)*rr(d*.9-o*1.7+1),i=.0105+.0125*h+c+p+l,m,x;if(r<=to.turn){let v=jd(a,o)+i;m=v*rr(o),x=v*Qc(o)}else{let v=jd(a,s*to.turn),z=(r-to.turn)*to.down;m=s*v*rr(to.turn)+s*i*(1+.5*h)+s*.05*z*z,x=v*Qc(to.turn)-z;let b=P5(m,x),w=cn(a,b)+.005+tl(0,i*.5),g=C5(m,x);g<w&&(m*=w/g,x>0&&(x*=w/g))}return he(m,x+e.axisY+a*B5(e.pitch),a)}var W5=he(.8,.55,.24).normalize(),Kd=e=>{let t=e.dot(W5)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:co,cos:So,PI:Xd}=Math,nl=24,N5=5.5/nl;function O5({net:e,log:t}){let n=he(So(e.up),co(e.up),0),o=he(0,co(t.pitch),So(t.pitch));o.addScaledVector(n,-o.dot(n)).normalize();let r=he(e.butt.f,e.butt.y,e.butt.r),s=l=>r.clone().addScaledVector(n,l),a=e.hoop*.5;return{axis:n,across:o,normal:n.clone().cross(o),on:s,r:a,center:s(e.handle+a)}}var I5=.33;function hs({axis:e,across:t,center:n,r:o},r,s){s=Math.max(0,s);let a=he(e.x,0,e.z).normalize(),l=Math.min(1,s*1.25),d=e.clone().lerp(a,l*l*(3-2*l)),u=o*(1-.1*s)*Math.sqrt(1-.972*s**3.2),h=n.clone().addScaledVector(d,u*So(r)).addScaledVector(t,u*co(r));return h.y-=I5*s**.92+.01*co(3*r+1)*s,h}function Yd(e,t){let n=O5(t),{axis:o,across:r,normal:s,on:a,r:l,center:d}=n,{handle:u}=t.net,h=[.31,.56,.83],c=x=>.0065*co(Xd*x)*co(3.1*x+.6),p=x=>{let v=co(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let z=Qe*x,b=Math.round(x*10)%10,w=h.reduce((E,T,M)=>E+.0032*Math.exp(-(((v-T)/.03)**2))*(.45+.55*So(z-M*2.2)),0),g=.0162-.0038*v+w,S=a((u+.02)*v).addScaledVector(r,g*So(z)+c(v)).addScaledVector(s,g*co(z)),y=.5*p(b*7.3)+.3*p(b*3.1+Math.floor(v*5+b*.37))+.2*p(b+Math.floor(v*13)*1.7),f=h.reduce((E,T,M)=>E+Math.exp(-(((v-T)/.022)**2))*Math.max(0,So(z-M*2.2))**3,0);e.point(S,11039807,(.74+.46*y)*(1-.52*Math.min(1,f))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*Kd(r.clone().multiplyScalar(So(z)).addScaledVector(s,co(z))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(u-.125).addScaledVector(r,x*.012),a(u+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(u-.108+x*.006),a(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let z=Qe*v,b=-Qe*x,w=l+.0125*So(b),g=d.clone().addScaledVector(o,w*So(z)).addScaledVector(r,w*co(z)).addScaledVector(s,.0125*co(b)),S=.5+.5*co(b*2+.7),y=p(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*S+.2*y)*Kd(o.clone().multiplyScalar(So(b)*So(z)).addScaledVector(r,So(b)*co(z)).addScaledVector(s,co(b))))});let i=12;for(let x of[-1,1])for(let v=0;v<nl;v++)e.grid(i,1,(z,b,w,g)=>{let S=Qe*(v/nl+x*N5*b),y=hs(n,S,b),f=hs(n,S+x*.04,Math.min(1,b+.02)).sub(hs(n,S,b-.02)).normalize(),E=he(y.x-d.x,.15,y.z-d.z).normalize(),T=f.clone().cross(E).normalize();y.addScaledVector(T,(z-.5)*.0044).addScaledVector(E,x*.001),g===0&&y.lerp(d.clone().addScaledVector(o,l*So(S)).addScaledVector(r,l*co(S)),.8),e.point(y,x>0?13216626:11242071,1-.34*b)},v%2?!1:[1,5]);let m=hs(n,0,1).add(hs(n,Xd,1)).multiplyScalar(.5);e.blob(m.x,m.y+.004,m.z,.046,.008,.046,11769184,0,8)}var{sin:ho,cos:Io}=Math,vs=-.23,Zd=11102266,kr=13933150,q5=6109732,An=14265176,G5=7027234;function Qd(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,l=n(s,a),d=(m,x,v)=>{let z=m*Io(r)-v*ho(r),b=m*ho(r)+v*Io(r);return he(s+z,l+x+z*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),a+b)},u=(m,x)=>{let v=e.mark().vertex;x();for(let z=v;z<e.mark().vertex;z++)o[z]=[-1,m]},h=0;function c(m,x,v,z,b,w,g,{tilt:S=0,coat:y=null,far:f=!0}={}){let E=[],T=[z,b,w],M=T.indexOf(Math.max(z,b,w));y===null&&h++;for(let k of[-.5,.5])for(let A of[-.5,.5])for(let H of[-.5,.5])E.push(d(m+k*z*Io(S)-A*b*ho(S),x+A*b*Io(S)+k*z*ho(S),v+H*w));for(let[k,A,H,C,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,A,H,C].map(D=>{let R=e.point(E[D],g,L),_=[D&4?.5:-.5,D&2?.5:-.5,D&1?.5:-.5].map((B,P)=>B*T[P]);return o[R]=y===null?[_[M]-20-h*.37%5,_[0]+_[1]+_[2]-_[M]+h*.119]:[-1,y],R}),f)}let p=(m,x)=>[.176-ho(vs)*m+Io(vs)*x,.216+Io(vs)*m+ho(vs)*x],i=(m,x,v,z,b,w,g,S)=>c(...p(m,x),v,b,z,w,g,{tilt:vs,...S});c(0,.012,0,.3,.02,.508,q5),c(0,.15,0,.284,.01,.49,8015665);for(let m of[-1,1]){for(let x=0;x<2;x++)c(.151*m,.054+x*.1075,0,.02,.1055,.506,[10247989,Zd][x]);c(0,.1075,.256*m,.29,.213,.02,10641976),c(.151*m,.2195,0,.027,.011,.536,kr),c(0,.2195,.2565*m,.276,.011,.024,kr);for(let x of[-1,1])for(let v=0;v<6;v++){let z=.0205+v*.0352;v%2?c(.1555*x,z,.2565*m,.0125,.0335,.0205,8145963,{far:!1}):c(.151*x,z,.261*m,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{c(.147*x,.0195,.2675*m,.034,.037,.003,An,{coat:2,far:!1}),c(.1625*x,.0195,.252*m,.003,.037,.034,An,{coat:2,far:!1})});c(.1625,.196,.165*m,.003,.036,.052,An,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*m-.028),d(.1665,.2205,.165*m+.028),.0062,.0062,An,8))}i(.15,0,0,.262,.014,.492,Zd);for(let m of[-1,1]){i(.15,0,.2555*m,.3,.03,.025,kr);for(let x of[.014,.286])i(x,.0165,.2505*m,.034,.003,.039,An,{coat:2,far:!1})}i(.0115,0,0,.023,.03,.488,kr),i(.2885,0,0,.023,.03,.488,kr),u(3,()=>e.grid(12,6,(m,x)=>{let v=-m*Qe,z=(x-.5)*.172,b=.0105+.03*ho(Math.PI*x)**.55,w=.0062+.003*ho(Math.PI*x)**2,[g,S]=p(.158+1.5*w*Io(v),b+w*ho(v));e.point(d(g,S,z),G5,.92+.22*ho(v))}));for(let m of[-1,1])i(.158,.01,.086*m,.03,.006,.024,An,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,An,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,An,8)}),i(.3,-.006,0,.026,.004,.034,An,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,kr),c(-.02,.18,.136,.01,.05,.226,kr);for(let[m,x,v,z]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let b=e.mark().vertex;e.grid(9,14,(w,g,S,y)=>{let[f,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][y],T=-w*Qe;e.point(d(m+f*Io(T),E,x+f*ho(T)),y===3||y===4||y===5?v:y===9?3810327:z,.94+.1*Io(T))}),e.tube(d(m+.046,.18,x),d(m+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([m,x],v)=>{let z=v===2?.03:.034,b=v===2?1.12:.92,w=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(w.length-1,10,(S,y,f,E)=>{let[T,M,k]=w[E],A=-S*Qe;e.point(d(m+b*T*Io(A),.158+.0238*b+b*T*ho(A),z+b*M+.012),k,.96+.06*ho(A))});for(let S=g;S<e.mark().vertex;S++)o[S]=[-1,3]}),i(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([m,x,v,z],b)=>{let w=(g,S,y)=>{let[f,E]=p(x+g,-.0112-S);return d(f,E,m+y)};e.tube(w(-.017,.004,0),w(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let S=-.9+g*.45,y=e.point(w(.01,.004,0),z,.82);e.point(w(.012-.036*Io(S),.013+.005*(g%2),.038*ho(S)),z,1.12),e.point(w(.002,.006,.012*(g<2?-1:1)),z,.95),e.face(y,y+1,y+2,void 0,!1)}})}var V5=`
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
`,it={f:-1.21,r:-.865,halfF:.568,halfR:.824},U5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},$5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],rl=.235,Rr=.0135;function em(e,t,n,o){let r=Qa({lod:!0}),{sin:s,cos:a,hypot:l,min:d,max:u,exp:h,PI:c}=Math,p=[],i=(O,V,I,F)=>{let X=r.grid(O,V,I,F);return p.push([X,O,V]),X},m=(O,V)=>t(e.x+O,e.z+V),{hat:x,mug:v,kettle:z,book:b}=U5,w=(O,V,I)=>{let F=d(1,u(0,(I-O)/(V-O)));return F*F*(3-2*F)},g=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,y=(O,V)=>{let I=0;for(let[ce,ge,ee]of[x,v,z,b])I=u(I,1-w(ee,ee+.1,l(O-ce,V-ge)));let F=O-g[0],X=V-g[1],oe=F*a(S)+X*s(S),ie=X*a(S)-F*s(S);return u(I,1-w(0,.09,l(u(0,Math.abs(oe)-.165),u(0,Math.abs(ie)-.27))))},f=(O,V)=>{let I=1-y(O,V),F=d(it.halfF-Math.abs(O-it.f),it.halfR-Math.abs(V-it.r)),X=.0205+.0022*s(11*O+7*V)+.0016*s(17*V-9*O);for(let[oe,ie,ce,ge,ee,le]of $5){let ve=ce-oe,ue=ge-ie,xe=l(ve,ue),pe=((O-oe)*ve+(V-ie)*ue)/(xe*xe),Ee=((O-oe)*ue-(V-ie)*ve)/xe+.018*s(pe*5+oe*9);pe>-.15&&pe<1.15&&(X+=I*ee*h(-Ee*Ee/(le*le*(Ee>0?.6:1.5)))*s(c*d(1,u(0,(pe+.15)/1.3)))**.8)}return m(O,V)+X-.0095*(1-w(0,.055,F))};function E(O,V){let I=it.f+it.halfF*(2*V-1)+.03*(2*O-1)+.014*s(O*13+V*4),F=it.r+it.halfR*(2*O-1)-.03*(2*V-1)+.012*s(17*V+O*3),X=0,oe=(rl-2*it.halfF*(1-V)-2*it.halfR*(1-O))/Math.SQRT2;if(oe>0){let ie=d(c,oe/Rr),ce=Rr*s(ie)-u(0,oe-c*Rr),ge=oe-ce;X=Rr*(1-a(ie))+.006*w(c*Rr,.11,oe),I-=ge/Math.SQRT2,F-=ge/Math.SQRT2}return he(I,f(I,F)+X,F)}let T=[],M=(O,V)=>{let I=r.mark().vertex;V();for(let F=I;F<r.mark().vertex;F++)T[F]=[-1,O]};r.grid(28,40,(O,V)=>{T[r.point(E(O,V),16048049,.97+.03*s(9*O+V*7))]=[O,V]});for(let O of[0,1])for(let V=0;V<49;V++){let I=(V+.5)/49,F=.026+.007*s(V*17);r.grid(2,1,(X,oe)=>{let ie=E(I+(X-.5)*.0085*(1-.45*oe)+.004*s(V*5)*oe,O+(2*O-1)*F*oe);ie.y-=.007*oe,r.point(ie,V%3?14796439:12878945,1-.23*oe)})}let k=[0,.012],A=[0,.007];for(let O=1;O<30;O++)k.push(.012+.976*O/30);k.push(.988,1);for(let O=1;O<28;O++)A.push(.007+.986*O/28);A.push(.993,1),r.grid(A.length-1,k.length-1,(O,V,I,F)=>{let X=ol(n.log,k[I],A[F]);T[r.point(X,16777215,1)]=[k[I]-3,A[F]]});for(let O of[0,1])for(let V=0;V<31;V++){let I=ol(n.log,.012+.976*(V+.5)/31,O),F=O?1:-1;r.grid(1,2,(X,oe)=>{let ie=I.clone(),ce=X*Qe;ie.x+=F*(.003+.006*oe*s(V*7))+.0062*(1-.25*oe)*a(ce),ie.y+=.004-oe*(.05+.008*s(V*5)),ie.z+=.0072*(1-.25*oe)*s(ce)+.008*s(V*3)*oe,r.point(ie,V%4?15521448:6263440,1.04-.2*oe)})}let[H,C]=x,L=f(H,C),D=(m(H+.18,C)-m(H-.18,C))/.36,R=(m(H,C+.18)-m(H,C-.18))/.36;function _(O,V,I){let F=V*a(O),X=V*1.065*s(O);return he(H+F,L+I+F*D+X*R,C+X)}i(16,40,(O,V,I,F)=>{let X=Qe*O,oe=.233*V*(1+.029*s(3*X)+.016*a(5*X)),ie=.01+V*V*(.022+.019*s(2*X+.6)+.017*s(X*3));r.point(_(X,oe,ie),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*X)+.13*V)*(1-.24*w(.8,.52,V)*w(.44,.52,V))),T[r.mark().vertex-1]=[.233*V-9,1.2*O]});let B=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;i(B.length-1,36,(O,V,I,F)=>{let[X,oe]=B[F],ie=-Qe*O;!I&&F&&(P+=l(X-B[F-1][0],oe-B[F-1][1]));let ce=r.point(_(ie,X*(1+.027*s(3*ie)),oe+.003*a(2*ie)),F===1||F===2?9913399:15251816,.89+.085*s(ie*19)+.08*a(ie*5)+.1*V);F>2&&(T[ce]=[P-8.7,1.2*O])});for(let O of[-1,1])r.grid(7,2,(V,I)=>{let F=2.53+O*I*.42;r.point(_(F,.117+.021*(V-.5)+.062*I,.061-.017*I+.009*s(5*I)),11227201,.9+.17*s(I*4))});let[W,j]=v,$=f(W,j)-.002,ne=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];M(1,()=>{i(ne.length-1,28,(O,V,I,F)=>{let[X,oe]=ne[F],ie=-Qe*O;r.point(he(W+X*a(ie),$+oe,j+X*s(ie)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(ie)+.04*s(ie):F<11?.7:.78+.16*a(ie))}),i(12,8,(O,V)=>{let I=V*3.5-.18,F=-O*Qe,X=.034+.0075*a(F);r.point(he(W+.0075*1.45*s(F),$+.058+X*a(I),j+.054+X*s(I)),16771013,.94+.08*a(F))})}),K5(r,b,f,T),Yd(r,n),Qd(r,n.kit,f,T),M(1,()=>X5(r,i,z[0],f(z[0],z[1])-.002,z[1]));let Q=r.finish("Tea on the fishing bank"),J=Q.geometry.attributes.normal,ae=new Z,te=new Z;for(let[O,V,I]of p)for(let F=0;F<=V;F++){let X=O+F*(I+1),oe=X+I;ae.fromBufferAttribute(J,X).add(te.fromBufferAttribute(J,oe)).normalize(),J.setXYZ(X,ae.x,ae.y,ae.z),J.setXYZ(oe,ae.x,ae.y,ae.z)}Q.position.set(e.x,0,e.z),Q.castShadow=!0;let re=new Float32Array(Q.geometry.attributes.position.count*2).fill(-1);T.forEach((O,V)=>re.set(O,2*V)),Q.geometry.setAttribute("blanket",new we(re,2));let Y=Q.material;o(Y);let U=Y.onBeforeCompile,q=Y.customProgramCacheKey.bind(Y),N=(O,V,I)=>`near_=max(near_,1.-smoothstep(0.,${I.toFixed(3)},length(vBankAt-vec2(${O[0].toFixed(3)},${O[1].toFixed(3)}))-${V.toFixed(3)}));`;return Y.onBeforeCompile=(O,V)=>{U.call(Y,O,V),O.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),O.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+V5+j5+O.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*it.halfF).toFixed(3)},${(2*it.halfR).toFixed(3)}); float crease=${rl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Rr*1.6*Math.SQRT2).toFixed(4)},${(Rr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(rl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${N(x,.205,.085)} ${N(v,.05,.05)} ${N(z,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(I=>I.toFixed(3)).join(",")}); q=vec2((${a(S).toFixed(4)})*q.x+(${s(S).toFixed(4)})*q.y,(${a(S).toFixed(4)})*q.y-(${s(S).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${b[0].toFixed(3)},${b[1].toFixed(3)}); q=vec2((${a(Ma).toFixed(4)})*q.x+(${s(Ma).toFixed(4)})*q.y,(${a(Ma).toFixed(4)})*q.y-(${s(Ma).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},Y.customProgramCacheKey=()=>q()+"-blanket",Q}var Jd=(2*to.half-2*to.turn)*to.down+2*to.turn*.262,j5=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${to.wide.toFixed(2)},${Jd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Jd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${to.wide.toFixed(2)}-m.x);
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
`,Ma=.62;function K5(e,[t,n],o,r){let{sin:s,cos:a}=Math,l=a(Ma),d=s(Ma),u=(p,i,m)=>{let x=t+p*l-m*d,v=n+p*d+m*l;return he(x,o(t,n)+i,v)},h=(p,i)=>{let m=Math.abs(p);return[.08*p*(1-.03*m),i+.034*(1-m**1.7)-.004*m]},c=e.mark().vertex;e.grid(1,12,(p,i)=>{let[m,x]=h(2*p-1,.01);e.point(u(m,x,(i-.5)*.205),Math.abs(p-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*p-1)))});for(let p of[-1,1])e.grid(1,12,(i,m)=>{let[x,v]=h(p*(2*i-1),.01-.0032*m);e.point(u(x,v,p*.1025),5003312,.85)}),e.grid(1,12,(i,m)=>{let[x,v]=h(.94*p*(2*i-1),.0068-.0062*m);e.point(u(x,Math.max(8e-4,v-.012*m*(1-(2*i-1)**2)),p*.0985),15917757,1-.22*m)}),e.grid(1,1,(i,m)=>{let x=p*(.36+.3*i),[v,z]=h(x,.0106);e.point(u(v,z,p*(m-.5)*.12),14267754,1)});for(let p=c;p<e.mark().vertex;p++)r[p]=[-1,0];e.grid(5,1,(p,i)=>e.point(u(.01+(p-.5)*.007+.02*i*i,.014*(1-i)+.002,.1+.055*i),11026479,1.05-.2*i))}function X5(e,t,n,o,r){let{sin:s,cos:a}=Math,l=15785138,d=3693920,u=7619623,h=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(h.length-1,32,(c,p,i,m)=>{let[x,v,z]=h[m],b=-c*Qe;e.point(he(n+x*a(b),o+v,r+x*s(b)),z,.97+.06*a(b)+.03*s(2*b))}),e.tube(he(n,o+.228,r),he(n,o+.256,r),.015,.019,u),e.blob(n,o+.261,r,.035,.015,.035,u),t(12,12,(c,p)=>{let i=c*Qe,m=.052-.032*p+.006*p**12;e.point(he(n-.091-.144*p+.69*m*s(i),o+.073+.13*p-.021*s(Qe*p)+.73*m*s(i),r+m*a(i)),p>.95?d:l,.98+.04*s(i))}),e.tube(he(n-.235,o+.203,r),he(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(c,p)=>{let i=Math.PI*p,m=-Qe*c,x=p>.33&&p<.67,v=x?.0155:.0055;e.point(he(n+a(m)*v,o+.15+(.209+v*s(m))*s(i),r+(.132+v*s(m))*a(i)),x?u:d,.95+.12*s(m))});for(let c of[-1,1])e.tube(he(n,o+.15,r+c*.131),he(n,o+.15,r+c*.143),.0115,.0095,d,8,!1)}var{sin:Wt,cos:oo,PI:Do,min:Qi,max:cl,abs:al}=Math,fn=Do*2,ar=(e,t,n)=>new Z(e,t,n),Ji=(e,t,n)=>e+(t-e)*n,Zi=3,sl=4,Y5=5,tm=6,il=7,ll={r:.24,rim:.375,lid:.05,stakes:28,rows:29},sr=e=>{let t=e/ll.rim;return Ji(.176,.214,t)+.064*Wt(Do*Qi(1,t**.8))**.9-.006};function Z5(e){let t=[],n=(d,u)=>{let h=0;for(let c=1.2;c<2.2;c+=.1)h=cl(h,cn(d,u*c)*Wt(c));return u*h};for(let[d,u,h,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(d,u),d,u,.5*(Qt(d*9)-.5),h,c]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Lo+.03,.2,1,u,6]);let{f:o,r,halfF:s,halfR:a}=it,l=.022;for(let[d,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[o-s-l,r+d*a,1,.2,h,7]:u===1?[o+d*s,r-a-l,.2,1,h,7]:[o+d*s,r+a+l,.1,-1,h,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*oo(d),e.creel.r+.205*Wt(d),oo(d),Wt(d),u,7]);return t}function Q5(e,t=()=>e.creel.y){let n=Qr(),o=e.log.pitch,r=ar(0,Wt(o),oo(o)),s=ar(0,oo(o),-Wt(o)),a=ar(0,e.log.axisY,0),l=(y,f,E)=>{let T=a.clone().addScaledVector(r,y).addScaledVector(s,E*oo(f));return T.x+=E*Wt(f),[T.x,T.y,T.z]},d=e.creel,u=ar(oo(d.yaw),Math.tan(d.tiltF),Wt(d.yaw)).normalize(),h=ar(-Wt(d.yaw),Math.tan(d.tiltR),oo(d.yaw)).normalize(),c=h.clone().cross(u).normalize(),p=u.clone().cross(c).normalize(),i=p.clone().cross(c),m=(y,f,E)=>{let T=ar(d.f,d.y,d.r).addScaledVector(p,f*oo(y)).addScaledVector(c,E).addScaledVector(i,f*Wt(y));return[T.x,T.y,T.z]},x=Math.atan2(-i.x*.85-i.z*-.3,-p.x*.85-p.z*-.3),v=y=>{qd(n,l,y),y&&(Gd(n,[.265,-.61],t),Vd(n,Z5(e),t)),Ud(n,e,y);let{rim:f,stakes:E,rows:T}=ll;n.id=0,n.net(y?6:3,y?28:12,(k,A)=>{let H=Ji(.004,f,A);n.put(m(-k*fn,sr(H)-.0085,H),k,A,y?Y5:Zi+.5)});let M=k=>f+.01+ll.lid*(1-(k/.222)**2);if(!y)n.net(3,12,(k,A)=>{let H=.226*(1-A);n.put(m(-k*fn,H,M(H)),k,A,Zi+.5)});else{let k=(f-.016)/T,A=2,H=2,C=(R,_,B,P,W,j)=>{n.id=R,n.net(A,P,($,ne)=>{let Q=$*fn,J=oo(Do*(E*$+R)),ae=(ne-.5)*Do,[te,re,Y,U]=B,q=j*J;n.put(m(-Q,te(re)+(Y?q+.0052*oo(ae):W*Wt(ae)*.5),re+(Y?Wt(ae)*W*.56:0)+(Y?0:q+.005*oo(ae))),$*te(re)*fn,ne,Zi+.49*(.5+.5*J))})};for(let R=0;R<T;R++)C(R,0,[sr,.01+k*(R+.5),1,0],E*H,k,.0042);for(let R=0;R<E;R++){let _=-R/E*fn;n.id=R,n.cord(Array.from({length:6},(B,P)=>{let W=.004+(f-.004)*P/5;return m(_,sr(W),W)}),.004,sl,4)}for(let[R,_,B,P]of[[sr(f)-.001,f+.001,.0068,15],[.224,f+.014,.0056,14]])for(let W=0;W<3;W++)n.id=40+W,n.cord(Array.from({length:57},(j,$)=>{let ne=$/56*fn,Q=ne*P+W*fn/3;return m(-ne,R+B*.72*oo(Q),_+B*.72*Wt(Q))}),B*.78,sl,3);for(let R=0;R<12;R++){let _=.216-R*.0172;n.id=60+R,n.net(2,E*H,(B,P)=>{let W=B*fn,j=oo(Do*(E*B+R)),$=(P-.5)*Do,ne=cl(.002,_+Wt($)*.0098);n.put(m(W,ne,M(_)+.0034*j*Qi(1,_/.06)+.0046*oo($)+(_-ne)*.3),B*_*fn,P,Zi+.49*(.5+.5*j))})}for(let R=0;R<2;R++)n.id=80+R,n.cord(Array.from({length:33},(_,B)=>{let P=B/32,W=.01+.056*Wt(Do*P)**.62,j=(P-.5)*.17,$=P*26+R*Do,ne=x+Do/2,Q=.0052*oo($),J=M(al(j))-.008+W+.0052*Wt($);return m(ne+Math.atan2(Q,j),Math.hypot(j,Q),J)}),.0052,sl,5);let L=(R,_,B,P)=>{n.id=P;let W=R.length-1,j=0,$=R.map(ne=>ar(...ne));n.net(W,5,(ne,Q,J,ae)=>{let te=$[Qi(W,ae+1)].clone().sub($[cl(0,ae-1)]).normalize(),re=ar(d.f,d.y+.2,d.r),Y=$[ae].clone().sub(re);Y.addScaledVector(te,-Y.dot(te)).normalize();let U=te.clone().cross(Y);!J&&ae&&(j+=$[ae].distanceTo($[ae-1]));let[q,N]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],O=$[ae].clone().addScaledVector(U,q*_).addScaledVector(Y,N);n.put([O.x,O.y,O.z],j,q,B)})},D=[];for(let R=0;R<=26;R++){let _=Ji(-.222,.222,R/26);D.push(m(_<0?x+Do:x,al(_),M(al(_))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let _=f-R;D.push(m(x,sr(Qi(_,f))+(R<.005?.015:.0118)+(R>.11?.003:0),_))}L(D,.0135,tm,0);{let R=f-.063,_=sr(R)+.015,B=.0205/_,P=[[-B,-.0125],[B,-.0125],[B,.0125],[-B,.0125],[-B,-.0125]];n.id=0,n.cord(P.map(([W,j])=>m(x+W,_,R+j)),.0021,il,6),n.cord([[-B*.1,.0125],[0,0],[B*.05,-.014]].map(([W,j])=>m(x+W,_+.0022,R+j)),.0014,il,5)}L(Array.from({length:41},(R,_)=>{let B=_/40,P=x+Ji(-1.62,1.5,B),W=f-.017-.225*Wt(Do*B)**.75-.018*B;return m(P,sr(W)+.011+.006*Wt(Do*B),W)}),.0125,tm,1);for(let[R,_]of[[x-1.62,f-.017],[x+1.5,f-.035]])n.id=1,n.cord(Array.from({length:17},(B,P)=>{let W=P/16*fn;return m(R+oo(W)*.0165/.22,sr(_)+.0125,_+Wt(W)*.0165)}),.0023,il,6)}};v(!0);let z=n.index.length;v(!1);let b=n.mesh("","",null,"","").geometry,w=b.attributes.made,g=b.attributes.normal;for(let y=0;y<w.count;y++)w.getZ(y)>=ds&&g.setXYZ(y,.46,.8,.39);let S=b.index.array;return{geometry:b,near:new we(S.slice(0,z),1),far:new we(S.slice(z),1)}}var J5=` if (made.z > ${Zc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function om(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:l}=Q5(t,o),d=new gt({side:je,fog:!0});s.setIndex(a),d.name="log-and-creel",n(d);let u=d.onBeforeCompile,h=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(p,i)=>{u.call(d,p,i),p.uniforms.uTuftTime=r,p.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+J5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),p.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+ex+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>h()+"|log-and-creel";let c=new Ae(s,d);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:a,far:l,on:"near"},c}var ex=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${$d}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var tx=e=>.8*Math.min(1,5/Math.max(e,.1)),Ke={x:42.45,z:-12.6},un={x0:Ke.x-4.5,x1:Ke.x+9.5,z0:Ke.z-12,z1:Ke.z+12},e0=No.log.len/2,Zt={f:.42,r:.32,w:.28},Ea={f:2.6,r:.15,w:.45},xs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,ox=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Ke.x.toFixed(3)}, ${Ke.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-e0).toFixed(3)}), vec2(0.0, ${e0.toFixed(3)})) - ${(No.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${xs(Sn.creel)}), dKit = length(q - ${xs(Sn.kit)});
  float dPath = stationSeg(q, vec2(${Zt.f}, 0.0), vec2(${Ea.f}, ${Ea.r})) - ${Ea.w};
  vec2 rug = abs(q - ${xs(it)}) - vec2(${it.halfF}, ${it.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Zt.f}, ${-Zt.r}), vec2(${Zt.f}, ${Zt.r})) - ${Zt.w},
              min(dRug,min(dCreel - ${(No.creel.w/2+.02).toFixed(3)}, dKit - ${(No.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,_r=(e,t,n,o,r,s)=>{let a=r-n,l=s-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*l)/(a*a+l*l)));return Math.hypot(e-n-a*d,t-o-l*d)};function t0(e,t){let n=e-Ke.x,o=t-Ke.z,r=_r(n,o,0,-e0,0,e0)-No.log.r-.04,s=Math.hypot(n-Sn.creel.f,o-Sn.creel.r),a=Math.hypot(n-Sn.kit.f,o-Sn.kit.r),l=Math.max(Math.abs(n-it.f)-it.halfF,Math.abs(o-it.r)-it.halfR),d=_r(n,o,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w;return{things:Math.min(r,s-No.creel.w/2-.02,l),feet:d,edge:Math.min(r-.75,_r(n,o,Zt.f,0,Ea.f,Ea.r)-Ea.w,s-.6,a-.8,l-.28,_r(n,o,-2.55,.32,-.08,.58)-.24)}}function nx(e,t){let n=_r(e,t,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w,o=_r(e,t,-.21,.55,2.3,-.09)-.18,r=_r(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var rx="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",nm="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",rm="// STATION_ROOT_SCALE";function am({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,y,f)=>new Z(Ke.x+S,y,Ke.z+f),s=[],l=Math.ceil((un.x1-un.x0)/.5),d=Math.ceil((un.z1-un.z0)/.5),u=Array.from({length:l*d},()=>[]),h=(S,y)=>[Math.floor((S-un.x0)/.5),Math.floor((y-un.z0)/.5)];function c(S){let y=S.geometry.attributes.position,f=S.geometry.index;if(!y)return;S.updateWorldMatrix(!0,!1);let E=[new Z,new Z,new Z],T=f?f.count:y.count;for(let M=0;M<T;M+=3){for(let P=0;P<3;P++)E[P].fromBufferAttribute(y,f?f.getX(M+P):M+P).applyMatrix4(S.matrixWorld);let k=Math.min(E[0].x,E[1].x,E[2].x),A=Math.max(E[0].x,E[1].x,E[2].x),H=Math.min(E[0].z,E[1].z,E[2].z),C=Math.max(E[0].z,E[1].z,E[2].z);if(A<un.x0||k>un.x1||C<un.z0||H>un.z1)continue;let L=s.length;s.push(E.map(P=>[P.x,P.y,P.z]));let[D,R]=h(k,H),[_,B]=h(A,C);for(let P=Math.max(0,D);P<=Math.min(l-1,_);P++)for(let W=Math.max(0,R);W<=Math.min(d-1,B);W++)u[W*l+P].push(L)}}function p(S,y,f=!1){let[E,T]=h(S,y);if(E<0||T<0||E>=l||T>=d)return f?n:null;let M=-1/0,k=1/0,A=n;for(let H of u[T*l+E]){let[C,L,D]=s[H],R=(L[2]-D[2])*(C[0]-D[0])+(D[0]-L[0])*(C[2]-D[2]);if(Math.abs(R)>1e-12){let _=((L[2]-D[2])*(S-D[0])+(D[0]-L[0])*(y-D[2]))/R,B=((D[2]-C[2])*(S-D[0])+(C[0]-D[0])*(y-D[2]))/R,P=1-_-B;_>=-1e-6&&B>=-1e-6&&P>=-1e-6&&(M=Math.max(M,_*C[1]+B*L[1]+P*D[1]))}if(f)for(let _ of s[H]){let B=(_[0]-S)**2+(_[2]-y)**2;B<k&&(k=B,A=_[1])}}return M>-1/0?M:f?A:null}let i=(S,y)=>p(S,y,!0),m=(S,y=16777215)=>{let f=new gt({map:S,color:y,side:je,fog:!0});return t(f),f},x=(S,y)=>{let f=[],E=[],T=[],M=[],k=new Z,A=new Yr;for(let D of y)D.updateMatrixWorld(!0),D.traverse(R=>{if(!R.isMesh)return;let{position:_,normal:B,color:P}=R.geometry.attributes,W=f.length/3,j=R.material.color;A.getNormalMatrix(R.matrixWorld);for(let $=0;$<_.count;$++)f.push(...k.fromBufferAttribute(_,$).applyMatrix4(R.matrixWorld)),E.push(...k.fromBufferAttribute(B,$).applyMatrix3(A).normalize()),T.push(j.r*(P?P.getX($):1),j.g*(P?P.getY($):1),j.b*(P?P.getZ($):1));for(let $ of R.geometry.index.array)M.push(W+$);R.geometry.dispose()});let H=new Ve;H.setIndex(M),H.setAttribute("position",new Ge(f,3)),H.setAttribute("normal",new Ge(E,3)),H.setAttribute("color",new Ge(T,3));let C=m(null);C.vertexColors=!0;let L=new Ae(H,C);return L.name=S,L},v=new yo;v.name="fishing_station";async function z(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let S=Pf((R,_)=>i(Ke.x+R,Ke.z+_),n);v.add(g.seat=om(Ke,S,t,(R,_)=>i(Ke.x+R,Ke.z+_),o));let y=Nf(g.finish);y.draw((R,_)=>{let B=S.rod.at(R);return _.set(Ke.x+B.f,B.y,Ke.z+B.r)});let f=[[.1,.03],...Ff.map(R=>[R,Wf(R)+.004])].map(([R,_])=>{let B=S.rod.at(R);return r(B.f,B.y-_,B.r)}),E=new lf(new Ve().setFromPoints([...f,...S.line.pts.map(R=>r(R.f,R.y,R.r))]),new cf({color:15920868,transparent:!0,opacity:.8,fog:!0})),T=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),M=new Z;E.onBeforeRender=(R,_,B)=>{E.material.opacity=tx(M.setFromMatrixPosition(B.matrixWorld).distanceTo(T))};let k=new Ae(Cf(12),new gt({color:16777215})),A=S.line.pts[1];k.scale.setScalar(yc),k.position.copy(r(A.f,A.y-Bf*yc,A.r));let H=y.group.children[0];y.group.remove(H);let C=x("rod_fittings",[y.group,k]);for(let R of[H,C])R.castShadow=!0;H.frustumCulled=!0,v.add(H,C,E),g.resting=[H,C,E];let L=[],D=[];for(let R of s){let _=R.map(B=>nx(B[0]-Ke.x,B[2]-Ke.z));if(!(Math.max(..._)<.01&&!R.some(B=>Math.abs(B[0]-Ke.x)<2.2&&Math.abs(B[2]-Ke.z)<2.1)))for(let B=0;B<3;B++)L.push(R[B][0],R[B][1]+.012,R[B][2]),D.push(_[B])}if(L.length){let R=new Ve;R.setAttribute("position",new Ge(L,3)),R.setAttribute("aWorn",new Ge(D,1)),R.computeVertexNormals();let _=new gt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let B=_.onBeforeCompile,P=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(j,$)=>{B.call(_,j,$),j.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),j.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+j.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Ke.x},${Ke.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${xs(it)}) - vec2(${it.halfF},${it.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${xs(Sn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},_.customProgramCacheKey=()=>P()+"|worn";let W=new Ae(R,_);W.renderOrder=1,v.add(W)}return g.picnic=em(Ke,i,S,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-i(Ke.x,Ke.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),S}function b(S,y=()=>null){let f=0,E=(M,k)=>{if(!M||M.userData.station)return;M.userData.station=!0;let A=M.onBeforeCompile,H=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(C,L)=>{A.call(M,C,L);for(let[D,R]of k){if(!C.vertexShader.includes(D)){console.warn("station: meadow anchor missing in",M.name||M.type,D);continue}C.vertexShader=C.vertexShader.replace(D,D+R)}C.vertexShader=ox+C.vertexShader,k[0][0]===rm&&C.fragmentShader?.includes("vEntryRest")&&(C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Ke.x}, ${Ke.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},M.customProgramCacheKey=()=>H()+"|station",M.needsUpdate=!0,f++},T=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return S.traverse(M=>{if(!M.isMesh)return;let k=M.material?.name||"";if(/blade/i.test(k))for(let A of[M.material,y(M.material)])E(A,[[rm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[rx," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(k)&&(E(M.material,[[nm,T]]),E(M.customDepthMaterial,[[nm,T]]))}),f}let g={finish:{material:S=>new gt({...S,fog:!0}),light:t},sampleGround:c,build:z,clearMeadow:b,ground:i,turfAt:p,group:v,layout:null,resting:[],SEAT:Ke,footprint:{...Ke,rug:it,creel:Sn.creel}};return g}var sm=`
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
`;var{sin:im,cos:fl,tan:ax,abs:sx,min:o0,max:ix}=Math,vt=(e,t,n)=>new Z(e,t,n),za=.3176,n0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),cm=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Ln={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},ir={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Nt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Dn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},cx=90,lx=er;function lm(e=vt(1,1,1),t=!1,n=()=>Nt.foot){let{piece:o,bolt:r,mesh:s}=ta(e,t,cx),a=vt(1,0,0),l=vt(0,fl(za),-im(za));n0.forEach((c,p)=>o(1+p,vt(-c.l+.004*p,c.y,c.z),vt(c.l-.003*p,c.y,c.z),vt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(i,m,x,v)=>{let z=v>.3?p<2:v<-.3?p>0:!1,b=(m+c.t)/(2*c.t);return(z?1-.72*o0(1,b*1.8):1)*(m>0?.72:1)}})),cm.forEach((c,p)=>o(4+p,vt(-c.l,c.y,c.z),vt(c.l,c.y,c.z),l,c.w,c.t,{r:.014,rows:p?26:46,dark:(i,m,x,v)=>v<-.3&&p<2?.62:v>.3&&p>0?.8:1}));for(let c of[-1,1]){let p=ax(za),i=m=>vt(c*Ln.x,m,Ln.z0-p*1.013*m);o(c>0?7:8,i(Ln.y[0]),i(Ln.y[1]),a,Ln.w,Ln.t,{rows:14,r:.013,dark:(m,x,v,z,b)=>((Ln.y[0]+Ln.y[1])/2+v*fl(za)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(c>0?9:10,vt(c*ir.x,ir.y,ir.z[0]),vt(c*ir.x,ir.y,ir.z[1]),a,ir.w,ir.t,{rows:8,dark:()=>.62}),Nt.z.forEach(([m,x],v)=>{let z=S=>vt(c*Nt.x,S,m+x*(Nt.from-S)),b=()=>{let S=Nt.foot;for(let y=0;y<4;y++)S=ix(Nt.foot-.6,o0(Nt.foot,n(c*Nt.x,m+x*(Nt.from-S))-.05));return S},w=b(),g=z(Nt.top).distanceTo(z(w))/2;o(11+v*2+(c>0?0:1),z(Nt.top),z(w),a,Nt.w,Nt.t,{rows:8,r:.013,dark:(S,y,f)=>.66+.34*o0(1,(f+g)/.1)})}),o(c>0?15:16,vt(c*Dn.x,Dn.y,Dn.z[0]),vt(c*Dn.x,Dn.y,Dn.z[1]),a,Dn.w,Dn.t,{rows:7,r:.01,caps:[0,0],dark:(m,x,v)=>.7+.3*o0(1,(.2875-sx(v)-.055)/.05)})}let d=0,u=vt(0,im(za),fl(za));for(let c of[-1,1]){for(let[p,i]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of i)r(vt(c*(.872+.006*lx(d)),n0[p].y+n0[p].t-4e-4,n0[p].z+m),vt(0,1,0),d++);cm.forEach((p,i)=>{for(let m of i<2?[-.055,.055]:[0])r(vt(c*Ln.x,p.y,p.z).addScaledVector(l,m).addScaledVector(u,p.t-4e-4),u,d++)});for(let p of[-.288])for(let[i,m]of Nt.z)r(vt(c*(Nt.x+Nt.w-4e-4),p,i+m*(Nt.from-p)),vt(c,0,0),d++);for(let p of[-.119,.426])r(vt(c*(Nt.x+Nt.w-4e-4),Dn.y,p),vt(c,0,0),d++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new et(vt(-1.081,-.841,-.567),vt(1.08,.839,.564)).applyMatrix4(new _e().makeScale(1/e.x,1/e.y,1/e.z)),h}var fm=oa+`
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
`;function um(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+fm+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Ar,sin:Ta,cos:dm,pow:mm,max:gs}=Math;function pm(e){let t=0;for(let n=0;n<e.count;n++){if(Ar(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=lt.x[o<0?0:1],a=lt.z[r<0?0:1];Ar(o-s)>.17||Ar(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function hm(e,t,n){let a=[],l=[],d=[];function u(m,x,v,z,b){let w=m*e*.5,g=x*n*.5,S=Ar(w),y=Ar(g),f=.082,E=gs(0,S-e*.5+f),T=gs(0,y-n*.5+f),M=1-f/gs(f,Math.sqrt(E*E+T*T)),k=Math.exp(-10*(w-.034)*(w-.034)),A=mm(gs(0,x),6),H=(j,$)=>gs(0,1-Ar(w-j)/$),C=A*(.023*H(-.49,.094)+.012*H(-.254,.042)+.027*H(.49,.061)+.009*H(.394,.092)),L=.0029*Ta(17*w+7*g)+.002*Ta(4*w-22*g+.7),D=mm(Ar(m),6),R=t*.5-z+L-.007*k-.003*A-C*b,_=.0023*dm(32*w+3*g)+.003*Ta(12*w+7*g),B=w-m*(v+E*M)-m*D*(.006+.008*dm(14*g)+.002*Ta(19*g+R*74)),P=g-x*(v+T*M)-A*(.006+.01*k+_+C*b*.69);a.push(B,R,P);let W=(.94+.027*Ta(16*w+3*x)+.034*Ta(3*w-8*g)+k*.106)*(1-.27*C/.024)*(1+.092*b);return l.push(.52*W,.437*W,.32*W),a.length/3-1}for(let m=0;m<=16;m++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*m/16-1,.034,0,0);!x||!m||(x===1&&m===1||x===36&&m===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let m=0;m<36;m++)h.push(m);for(let m=0;m<16;m++)h.push(m*37+36);for(let m=36;m>0;m--)h.push(592+m);for(let m=16;m>0;m--)h.push(m*37);let c=h;for(let[m,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let z=h.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,m,x,v));for(let b=0;b<z.length;b++){let w=(b+1)%z.length;d.push(c[b],c[w],z[b],c[w],z[w],z[b])}c=z}let p=u(0,0,0,t,0);for(let m=0;m<c.length;m++)d.push(c[m],c[(m+1)%c.length],p);let i=new Ve;return i.setAttribute("position",new Ge(a,3)),i.setAttribute("color",new Ge(l,3)),i.setIndex(d),i.computeVertexNormals(),i}function vm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Wo(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var xm=`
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
}`;var fx=`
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
}`,ux=`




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
}`;function r0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(l.uniforms.uTimber=Qn(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+na+Jn+xm+ux+fx+`varying vec3 vPlank;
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
        }`)),a&&(l.uniforms.uGardenBrush=Wo()),s&&(l.uniforms.uSillFlowerDetail={value:s},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var dx=`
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
`;function gm(e,t,n,o){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||Pu(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=dx+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var ka=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Lr=16,qo={rect:{value:Array.from({length:Lr},()=>new Tt(0,0,-1,-1))},no:{value:new Float32Array(Lr)},span:{value:Array.from({length:4},()=>new Be(0,0))},kind:{value:new Float32Array(Lr)},n:0},ys=[];function ym(e,t=!1,n=-3.52,o=1.47){if(qo.n>=Lr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:qo.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ys.push(a),ys.sort((l,d)=>l.wall-d.wall||l.no-d.no),ys.forEach((l,d)=>{qo.rect.value[d].fromArray(l.rect),qo.kind.value[d]=l.kind,qo.no.value[d]=l.no}),qo.span.value.forEach((l,d)=>l.set(ys.filter(u=>u.wall<d).length,ys.filter(u=>u.wall<=d).length))}var wm=`uniform vec4 uHwOpen[${Lr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Lr}], uHwOpenKind[${Lr}];
`,bm=`{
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
}`,Sm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Mm=`{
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
}`,Em=`{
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
}`;var zm=wo.has("house");function Tm(e,t,n,o,r,s,a=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:rs.tile,uTrowelOn:rs.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:l(a?[103,106,98]:zm?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:zm?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+ka+(a?"":If)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Em+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var km=`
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
`;var a0=4,s0=[128,64],mx=.68,{min:ws,max:ul}=Math;function px(){let[e,t]=s0,n=e*a0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<a0;a++){let l=new Float32Array(e*t),d=new Float32Array(e*t),u=26,h=Array.from({length:u},(c,p)=>{let i=(p+.5)/u-.5;return{order:s(),x:.5+.54*i+.05*(s()-.5),h:(1-1.5*i*i)*(.48+.47*s()),lean:.32*i+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((c,p)=>c.order-p.order);for(let c of h)for(let p=0;p<t;p++){let i=(p+.5)/t,m=i/c.h;if(m>=1)break;let x=(c.x+c.lean*m*m)*e,v=c.w*e*(1-m**2.2)*(.7+.3*ws(1,m*4)),z=ws(1,ul(0,(.06+.84*m)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let b=ul(0,Math.floor(x-v-1));b<=ws(e-1,Math.ceil(x+v+1));b++){let w=ws(1,ul(0,v+.5-Math.abs(b+.5-x)))*ws(1,.15+5*m),g=p*e+b;l[g]=l[g]*(1-w)+z*w,d[g]+=(1-d[g])*w}}for(let c=0;c<t;c++)for(let p=0;p<e;p++){let i=(c*n+a*e+p)*2;o[i]=Math.round(255*l[c*e+p]),o[i+1]=Math.round(255*d[c*e+p])}}return o}var dl=null;function Am(){if(dl)return dl;let e=new Yn(px(),s0[0]*a0,s0[1],Q1,di);return e.wrapS=e.wrapT=fi,e.magFilter=nn,e.minFilter=ui,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",dl={value:e}}var ml=.37,Rm=.145,_m=.56,pl=2,Lm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Rm.toFixed(3)}/rate,${(ml*pl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(s0[0]/_m).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${pl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/pl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/ml).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${ml.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Rm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${_m.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/a0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/mx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Dm=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Mo={half:55,near:200,far:700},Hm={tan:.012,max:.5},i0=e=>e.toFixed(4),bs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Cm=`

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
 float shK=4096./uShSize.x,texM=${i0(2*Mo.half)}/uShSize.x,rFar=${i0(Hm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${i0(Mo.far-Mo.near)}*${i0(Hm.tan)}/texM;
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
`,lo=tr+yi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Cm}vec3 sceneShadeTint(float lit){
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
`,hx=`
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
`,vx=`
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
`,Bm="vec3(.97815,0.,.20791)",Ss=`
#ifdef SHADE_AT_POINTS
${tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Cm}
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
`;function Eo(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:h=!1,skim:c=!1,trim:p=!1,leafy:i=!1,low:m=!1,houseCentre:x=null,bank:v=null,ground:z=null,sward:b=!1,breeze:w=null}={}){let g=!!e.userData.glints,S=e.onBeforeCompile,y=e.customProgramCacheKey.bind(e);e.onBeforeCompile=f=>{S(f),(s||d||p)&&(f.uniforms.uGardenBrush=Wo()),l&&(f.uniforms.uLimeTile=Jr.lime),f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(f.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),p&&(f.uniforms.uHouseCentre={value:x},f.uniforms.uTimber=Qn()),s&&z&&Object.assign(f.uniforms,z.uniforms),b&&=!!(s&&z&&v&&w),b&&(f.uniforms.uSward=Am(),f.uniforms.uGustDir=w.gust,f.uniforms.uWindMean=w.spd),s&&z&&v&&Object.assign(f.uniforms,{uSea:v.level,uBankTime:v.time});let E=c&&v;E&&Object.assign(f.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let T=s&&z&&!r;f.vertexShader=(b?Dm:"")+(T?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+bs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+f.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${b?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${T?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||c)&&(f.vertexShader=`uniform vec3 uSceneSun;
`+f.vertexShader),d&&(f.vertexShader=`varying vec3 vWoodRest;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),f.fragmentShader=`varying vec3 vWoodRest;
`+hx+vx+od+f.fragmentShader,f.uniforms.uBarkTile=ns.tile,f.uniforms.uBarkOn=ns.on);let M=s&&z?`uniform mat4 uShMatrix;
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
`:"",k=c?`uniform mat4 uShMatrix;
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
   ${s||d||i||g?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&z?"apronShadow(vSceneGround)":c?"timberShadow()":d||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${b?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&z?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&z&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Bm})*sign(dot(sceneKey,${Bm}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:i?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${m?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${m?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&z?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${wo.has("house")?Sm:""}

    ${Mm}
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
   ${E?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,H=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";f.fragmentShader=(b?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(p?Jn+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Mi+ka+wi+Sf:"")+`
`+lo+(s&&z?Mn:"")+(s&&z&&v?Df:"")+(b?Lm:"")+(E?km:"")+M+k+f.fragmentShader.replace(H,A+H)},e.customProgramCacheKey=()=>y()+"-scene-light-v713b-"+(l?"hw-":"")+(h?"stiff-":"")+(c?"skim-":"")+(i?"leafy-":"")+(m?"low-":"")+(g?"glints-":"")+(b?"sward-":"")+[r,s,a,l,d,u,p,!!z,!!(s&&z&&v)].join("-"),e.needsUpdate=!0}function Pm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var c0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Fm=lo.slice(lo.indexOf("vec3 sceneTurfTint("),lo.indexOf("float sceneFacing("));function Wm(e,t,n,o,r){let s=[],a=[],l=[],d=[],u=[-1,1],h=2477,c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function p(i,m){let x=Rf(i,m),v=Zf(i,m);if(x>.46||c()+.92*x>1.13*v-.28||ra(i,m,n,o)<.63)return;let z=e(i-.18,m)-e(i+.18,m),b=e(i,m-.18)-e(i,m+.18),w=Math.atan2(b,z),g=w+.8*(c()-.5),S=Math.cos(w),y=Math.sin(w),f=.62+.25*v+.36*c(),E=new Oe(6260064),T=new Oe(13752944).lerp(new Oe(10009956),c());for(let M=0;M<4;M++){let k=g+(M-1.5)*.69+.46*(c()-.5),A=Math.cos(k),H=Math.sin(k),C=(c()-.5)*.11,L=.34+.16*c(),D=i-S*L-y*C,R=m-y*L+S*C,_=e(D,R),B=_-.017;if(!(_>.062))continue;let P=f*(.094+.097*c()),W=f*(.154+.184*c()),j=f*(.0042+.0034*c()),$=(.95+.2*c())*P,ne=Math.min(.57,Math.sqrt(2.2*$)),Q=T.clone().multiplyScalar(.85+.32*c()),J=E.clone().lerp(Q,.26),ae=E.clone().lerp(Q,.61),te=s.length/3,re=M%2?.6:-.6,Y=(U,q,N,O,V)=>{let I=N+re*U*(1-V)*.28;s.push(D+A*U-H*I,B+q+re*N,R+H*U+A*I);let F=N<0?.89:1.06;a.push(O.r*F,O.g*F,O.b),l.push(D,B,R,V*ne)};for(let U of u)Y(0,0,U*j*.12,E,0);for(let U of u)Y(.23*W,.41*P,U*j*.89,J,.33);for(let U of u)Y(.56*W,.755*P,U*j*.53,ae,.66);Y(W,$,0,Q,1);for(let U=te;U<te+4;U+=2)d.push(U,U+2,U+1,U+1,U+2,U+3);d.push(te+4,te+6,te+5)}}if(r){let{N:i,x0:m,z0:x,cw:v,ch:z,h:b}=r,w=.0225;for(let g=0;g<i-1;g++)for(let S=0;S<i-1;S++){let y=S+i*g,f=b[y],E=b[y+1],T=b[y+i],M=m+(S+.5)*v,k=x+(g+.5)*z;f<w!=E<w&&p(M+v*(w-f)/(E-f),k),f<w!=T<w&&p(M,k+z*(w-f)/(T-f))}}return Ms(s,a,l,d,t,"path_grass")}function Ms(e,t,n,o,r,s,a=null){let l=new Ve;l.setAttribute("position",new Ge(e,3)),l.setAttribute("color",new Ge(t,3)),l.setAttribute("baseAndT",new Ge(n,4)),l.setIndex(o);let d=new Float32Array(e.length);for(let c=1;c<d.length;c+=3)d[c]=1;l.setAttribute("normal",new we(d,3));let u=new gt({side:je,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(c.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),c.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new Ae(l,u);return h.name=s,h}var{sin:Hn,cos:Dr,PI:Im,hypot:xx,sqrt:gx}=Math,hl=2*Im,Nm=[9,17],Om=[6,18],yx=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function wx([e,t,n,o]){let r=e?jf:$f,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],l=r[s+1],d=xx(l[0]-a[0],l[1]-a[1])||1,u=n*(qf(t*18,e)*.92+.2+o);return[a[0]-(l[1]-a[1])/d*u,a[1]+(l[0]-a[0])/d*u]}var vl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function qm(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let m=Math.imul(r^r>>>15,1|r);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},a=[],l=[],d=[],u=[],h=(m,x,v,z,b,w)=>(a.push(m,x,v),l.push(...z),d.push(...b,w),a.length/3-1),c=0,p=0;for(let m of yx){let[x,v]=wx(m),z=m[4],b=Math.round(z*z*(o?520:1050));for(let w=0;w<b;w++){let g=gx((w+.5)/b),S=w*2.39996+.5*s(),y=1+.22*Hn(3*S+x)+.12*Hn(5*S+v),f=x+z*g*y*Dr(S)*1.2,E=v+z*g*y*Hn(S),T=e(f,E);if(T==null||T<.1||n(f,E,.06))continue;let M=g<.8&&s()<.035,k=(M?.12:.02+.058*(1-g*g))*(.8+.4*s()),A=[f,T,E],H=s()*hl,C=.86+.28*s(),L=s()<.1?1:0,D=.035*Dr(H),R=.035*Hn(H),_=f+D,B=T+k,P=E+R,W=h(f-.0022*Hn(H),T-.01,E+.0022*Dr(H),[.05,.11,.035],A,0),j=h(f+.0022*Hn(H),T-.01,E-.0022*Dr(H),[.05,.11,.035],A,0),$=h(_,B,P,[.17,.3,.09],A,.5);if(u.push(W,j,$),M){p++;let re=.0125,Y=3,U=7,q=a.length/3;for(let N=0;N<=Y;N++)for(let O=0;O<U;O++){let V=N/Y*Im*.92,I=O/U*hl+N*.45,F=re*Hn(V+.06)*(1+.2*((O+N)%2)),X=N/Y;h(_+F*Dr(I),B+re*(1-Dr(V))-.004,P+F*Hn(I),[.52+.28*X,.42+.32*X,.36+.26*X],A,.5)}for(let N=0;N<Y;N++)for(let O=0;O<U;O++){let V=q+N*U+O,I=q+N*U+(O+1)%U;u.push(V,I,V+U,I,I+U,V+U)}continue}c++;let ne=(.036+.017*s())*(1-.18*g),Q=.1+.22*s(),J=[.145*C,.265*C,.052*C],ae=[(.262+.07*L)*C,.425*C,(.09-.02*L)*C],te=[.42*C,.54*C,.22*C];for(let re=0;re<3;re++){let Y=H+re/3*hl+.12*(s()-.5),U=Dr(Y),q=Hn(Y),N=(I,F,X,oe)=>h(_+ne*(U*F-q*I),B+ne*X,P+ne*(q*F+U*I),oe,A,.5),O=a.length/3,V=N(0,.52,Q*.52-.1,te);for(let[I,F]of vl)N(I,F,Q*F+.22*Math.abs(I)-.16*F*F,F<.05?J:ae);for(let I=0;I<vl.length;I++)u.push(V,O+1+I,O+1+(I+1)%vl.length)}}}let i=Ms(a,l,d,u,t,"path_clover",o?Om:Nm);return i.userData.within=(o?Om:Nm)[1],i.userData.leaves=c,i.userData.heads=p,i}var lr={x:-7.86,z:-19.78,half:[.622,2.778]};function bx(e,t){let n=e-lr.x,o=t-lr.z;return Math.hypot(u0(0,fr(.849*n+.529*o)-lr.half[0]),u0(0,fr(.529*n-.849*o)-lr.half[1]))}function Sx(e,t,n){let o=bx(e,t),r=Cn(1,u0(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of Kf)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Cn(1,o/.45))}var{min:Cn,max:u0,abs:fr,sin:cr,cos:Bn,sqrt:Es,PI:l0}=Math,Mx=.62;function Gm(e,t){return fr(e-En.x)<En.w/2+.2&&t>0||fr(e-1.466)<1.16&&t<-7?0:t>0&&Cn(fr(e+1.921),fr(e-5.838))<.62?.55:1}var zs=[new Oe(6063680),new Oe(10011234)],f0=[new Oe(7310652),new Oe(11979872)],Ex=[new Oe(6457918),new Oe(9942611)],zx=[new Oe(9075524),new Oe(15519882)],Tx=[28,44];function Ts(e,t,n=t){let o=[],r=[],s=[],a=[],l=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function d(h,c,p,i,m,x,v,z,[b,w],g){let S=o.length/3,y=-m,f=i,E=.86+.28*l(),T=(A,H)=>{let C=z*A*A,L=v*H*(A<.01?.45:1),D=b.clone().lerp(w,A**1.2);o.push(h+i*C+y*L,c+x*A*(1-.13*A*z/x),p+m*C+f*L);let R=E*(H<0?.9:1.05)*(.78+.22*Cn(1,A*2.4));r.push(D.r*R,D.g*R,D.b*R),s.push(h,c,p,A*g)},M=n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[A,H]of M)T(A,-H),T(A,H);T(1,0);let k=S+M.length*2-2;for(let A=S;A<k;A+=2)a.push(A,A+2,A+1,A+1,A+2,A+3);a.push(k,k+2,k+1)}return{rand:l,blade:d,sown:(h,c,p=t?Tx:null)=>{let i=Ms(o,r,s,a,h,c,p),m=i.geometry.index;return i.userData.lod={near:m,far:new we(new m.array.constructor(0),1),on:"near"},i}}}function Vm(e,t,n,o=!1,r=!1,s=[]){let a=new _e().fromArray(n).invert(),l=new Z,d=new Z,{rand:u,blade:h,sown:c}=Ts(4127,o,!0),{x:[p,i],z:[m,x]}=lt;for(let[b,w,g,S,y,f,E]of[[p,x,1,0,0,1,i-p],[p,m,1,0,0,-1,i-p],[p,m,0,1,-1,0,x-m],[i,m,0,1,1,0,x-m]])for(let T=-.04;T<E+.04;T+=.06+.085*u()){let M=.5+.5*cr(T*2.1+b*3+w)*Bn(T*.83+w*2+1),k=.01+.09*u()*u(),A=b+g*T+y*k,H=w+S*T+f*k,C=Gm(A,H),L=u()>.34+.8*M,D=u()<.13,R=u()<.1,_=u();if(!C)continue;l.set(A,0,H).applyMatrix4(a);let B=e(l.x,l.z)+Ei(l.x,e(l.x,l.z),l.z,n)-.03,P=L?.13+.09*u():C*(.17+.28*M*(.45+.55*u())),W=o?3:L?5:8;for(let j=0;j<W;j++){let $=((j+.5)/W-.5)*l0*.92+(u()-.5)*.35,ne=y*Bn($)+g*cr($),Q=f*Bn($)+S*cr($);d.set(ne,0,Q).transformDirection(a);let J=R&&j===1,ae=P*(J?1.45:.62+.55*u())*(D?.62:1),te=J?.0032:D?.0095+.004*u():.0048+.0042*u();h(l.x+(u()-.5)*.05*d.z,B,l.z-(u()-.5)*.05*d.x,d.x,d.z,ae,te*(o?1.3:1),ae*(J?.22:D?.95:.34+.5*u()),J?zx:_+.3*u()>.58?f0:zs,Cn(.42,Es(u0(.02,ae))*.62))}}for(let[b,w,g,S,y,f,E]of[[p,x,1,0,0,1,i-p],[p,m,1,0,0,-1,i-p],[p,m,0,1,-1,0,x-m],[i,m,0,1,1,0,x-m]]){let T=Math.round(E*(o?30:66));for(let M=0;M<T;M++){let k=-.5+(E+1)*u(),A=.1+Mx*u(),H=b+g*k+y*A,C=w+S*k+f*A,L=2*l0*u(),D=u(),R=u(),_=u();if(!Gm(H,C)||f>0&&fr(H-En.x)<En.w/2+.4+.5*A||f<0&&fr(H-1.466)<1.3)continue;l.set(H,0,C).applyMatrix4(a);let B=e(l.x,l.z),P=B+Ei(l.x,B,l.z,n)-.03,W=(.13+.17*R)*(.7+.55*A);d.set(Bn(L),0,cr(L)),h(l.x,P,l.z,d.x,d.z,W,(.0046+.0044*R)*(o?1.4:1),W*(.25+.45*_),D>.55?f0:zs,Cn(.42,Es(W)*.62))}}let v=5167,z=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296;if(o)for(let b=0;b<144;b++){let w=b%2?1:-1,g=b%10<2,S=g?.78+.46*z():.955+.36*z(),y=1.466+w*S,f=m-.012-(g?.045:.72)*z(),E=z()*(g?.3:1.1),T=z();l.set(y,0,f).applyMatrix4(a);let M=e(l.x,l.z),k=M+Ei(l.x,M,l.z,n)-.03,A=.1+.1*T;d.set(w*Bn(E),0,-Math.abs(cr(E))).transformDirection(a),h(l.x,k,l.z,d.x,d.z,A,(.005+.004*T)*1.45,A*(.25+.45*z()),z()>.7?f0:zs,Cn(.42,Es(A)*.62))}if(r)for(let b=0,w=o?2600:4200;b<w;b++){let g=(2*u()-1)*(lr.half[0]+.8),S=(2*u()-1)*(lr.half[1]+.8),y=lr.x+.849*g+.529*S,f=lr.z+.529*g-.849*S,E=2*l0*u(),T=u(),M=u(),k=u(),A=e(y,f),H=Sx(y,f,A);if(!H)continue;let C=H*(.1+.12*M);h(y,A-.012,f,Bn(E),cr(E),C,(.0036+.0036*M)*(o?1.4:1),C*(.25+.5*k),T>.5?Ex:zs,Cn(.42,Es(C)*.62))}for(let[b,,w]of s)for(let g=0,S=o?30:46;g<S;g++){let y=2*l0*(g+u())/S,f=.08+.115*u()*u(),E=b+f*Bn(y),T=w+f*cr(y),M=(.07+.12*u())*(1.1-1.6*(f-.08))*(.88+.24*Bn(y-3.6)),k=u();h(E,e(E,T)-.03,T,Bn(y+.5*(u()-.5)),cr(y+.5*(u()-.5)),M,(.004+.004*u())*(o?1.25:1),M*(.22+.5*u()),k>.55?f0:zs,Cn(.42,Es(M)*.62))}return c(t,"wall_grass")}var{hypot:ks,min:Ra,max:Rs,sqrt:kx}=Math,Um=[.866,.5],Rx=[12,20],_x=[new Oe(6719546),new Oe(11848792)],Ax=[new Oe(4154934),new Oe(8234579)],Lx=[new Oe(8747584),new Oe(14206592)];function Dx(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=d=>{if(s[d]!==s[d]){let u=e[d*3+1];s[d]=u>eo[1]+1.2?9:u-(n(e[d*3],e[d*3+2])??u-9)}return s[d]},l=0;for(let d=0;d<t.length;d+=3){let u=[t[d],t[d+1],t[d+2]],h=u.map(a);if(Ra(...h)>.012||Rs(...h)<.012)continue;let c=[];for(let S=0;S<3;S++){let y=u[S],f=u[(S+1)%3],E=h[S]-.012,T=h[(S+1)%3]-.012;if(E<0==T<0)continue;let M=E/(E-T);c.push([0,1,2].map(k=>e[y*3+k]+M*(e[f*3+k]-e[y*3+k])))}if(c.length<2)continue;let[p,i,m]=u.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=i.map((S,y)=>S-p[y]),v=m.map((S,y)=>S-p[y]),z=x[1]*v[2]-x[2]*v[1],b=x[0]*v[1]-x[1]*v[0],w=ks(z,b);if(w<1e-9)continue;z/=w,b/=w;let g=ks(c[1][0]-c[0][0],c[1][2]-c[0][2]);for(l+=g;l>=o;l-=o){let S=g?Ra(1,Rs(0,1-l/g)):0;r.push([c[0][0]+S*(c[1][0]-c[0][0]),c[0][2]+S*(c[1][2]-c[0][2]),z,b])}}return r}function $m(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=Ts(8271,o),l=Dx(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.042);for(let[u,h,c,p]of l){let i=ks(u-eo[0],h-eo[2]),m=Ra(1,Rs(0,(i-.75)/.8)),x=c*Um[0]+p*Um[1],v=1+(r()<.45+.55*m?1:0)+(r()<.55*m?1:0);if(!(r()<.26*(1-m)))for(let z=0;z<v;z++){let b=.004+.05*r()*r(),w=.05*(r()-.5),g=u+c*b-p*w,S=h+p*b+c*w,y=t(g,S);if(y==null)continue;let f=r()<.16+.34*m?-1:1,E=(r()-.5)*1.5,T=ks(f,E),M=(c*f-p*E)/T,k=(p*f+c*E)/T,A=(.06+.075*r()+.05*m*r())*(f<0?.85:1),H=(.0036+.0034*r())*(o?1.5:1);s(g,y-.012,S,M,k,A,H,A*(.3+.45*r()),r()<.05?Lx:x+.5*(r()-.5)>.05?_x:Ax,Ra(.3,kx(A)*.5))}}let d=a(n,"root_grass",Rx);return d.userData.points=l.length,d}function jm(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>eo[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let l=Ra(1,Rs(0,(ks(n.getX(r)-eo[0],n.getZ(r)-eo[2])-.5)/.6));o.setW(r,Ra(1,Rs(0,(s-a)/(.13+.07*l))))}o.needsUpdate=!0}var Xm=e=>[[8826192,13886588],[8102990,11850088]].map(([t,n])=>[new Oe(t).multiplyScalar(1+.5*e),new Oe(n).multiplyScalar(1+.7*e)]),Hx=Xm(1),Bx=Xm(.12),{min:Km,max:xl,sin:Cx,cos:Px,sqrt:Fx,PI:Wx}=Math,_a={f:[-3.1,3.2],r:[-3.2,2.6]};function Nx(e,t,n){let{things:o,feet:r,edge:s}=t0(e,t),a=Km(1,xl(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*Km(1,xl(0,(s+.3)/.55)))*(r<0?.55:1)}function Ym(e,t,n=!1){let{rand:o,blade:r,sown:s}=Ts(7841,!0),a=n?12500:24e3;for(let l=0;l<a;l++){let d=Ke.x+_a.f[0]+(_a.f[1]-_a.f[0])*o(),u=Ke.z+_a.r[0]+(_a.r[1]-_a.r[0])*o(),h=2*Wx*o(),c=o(),p=o(),i=o(),m=o(),x=e(d,u),v=x==null?0:Nx(d,u,x);if(!v||m>1.1-4*xl(0,t0(d,u).edge))continue;let z=v*(.065+.065*p);r(d,x-.006,u,Px(h),Cx(h),z,(.004+.0036*p)*(n?1.6:1),z*(.22+.55*i),(t0(d,u).edge<-.24+.16*m?Hx:Bx)[c>.45?0:1],.3*Fx(z))}return s(t,"camp_grass")}var Zm=`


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
`;var Ox=wo.has("house"),Qm={front:4.24,rear:4.28};function Jm(e,t,n,o,r,s,a){let l=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:Jr.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:qo.rect,uHwOpenSpan:qo.span,uHwOpenNo:qo.no,uHwOpenKind:qo.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Mi+wi+ka+wm+na+Zm+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${bm}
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
      ${Ox?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Qm.rear},${Qm.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Ix={z:.958,top:4.55},qx={z:.99,top:4.538};function e2({v:e,tri:t,grain:n}){let o=Zn[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,l=(p,i,m,x,v)=>{t(p,i,m,v),t(p,m,x,v)};function d(p,i,m,x,v,z,b,w,g,S,y=!1){let f=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,A])=>{let H=k*v/2,C=A*z/2,L=p(i+H,m+C,x+M);return L.uv=y?[C+m,H+i+M,.8]:[H+i,C+m+M,.8],L}),E=f(0),T=f(b);n(M=>M.uv),l(...T,w),l(...E.slice().reverse(),g);for(let M=0;M<4;M++){let k=(M+1)%4;l(E[M],E[k],T[k],T[M],M===2?S:g)}n(null)}function u(p,i){let m=-6.91+.558*i,x=4.218,v=.683*i,z=(E,T=0)=>{let M=.043-T;return[p(m-M,x+T,E),p(m+M,x+T,E),p(m+M,x+.144,E),p(m-M,x+.144,E)]},b=z(.01),w=z(.244),g=z(.25,.005);for(let E of[0,1,3]){let T=(E+1)%4;n(M=>[M.z+v,(E?M.y:M.x)+.59*v,.8]),l(b[E],b[T],w[T],w[E],a),l(w[E],w[T],g[T],g[E],s)}let S=.33*Math.sin(i*2.64);n(E=>{let T=E.x-r-m,M=T/.038+S;return[v+1.6*T,.37*v+.87*(E.y-x)-.016*M*M,.9]});let y=g[0],f=g[3];for(let E=1;E<=4;E++){let T=g[0].clone().lerp(g[1],E/4),M=g[3].clone().lerp(g[2],E/4);l(y,T,M,f,s),y=T,f=M}n(null)}function h(){let p=(i,m,x)=>e(r+i,m,o.hinge[1]+x);for(let i=0;i<23;i++)u(p,i);c(e,Ix)}function c(p,{z:i,top:m}){let x=-5.355,v=0;for(;x<8.285;){let z=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),b=m+.006*Math.sin(v*1.73),w=.004*Math.sin(v*3.1+.6);d(p,x+z/2,(b+m-.08)/2,i-.03+w,z+.001,b-m+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=z,v++}d(p,1.465,m-.041,i-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>c((p,i,m)=>e(2.93-p,i,-7.025-m),qx)}}function t2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Aa={v:.508,height:.056,run:.42};function o2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let l=0;l<o.count;l+=3){let d=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=d.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);d.forEach(h=>(u?r:s).add(h))}let a=0;for(let l of r)if(!s.has(l)){let d=t.getX(l),u=t.getY(l),h=t.getZ(l),c=u+.8167*Math.abs(h+3.5125)-8.057,p=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(l,h*Aa.run,Aa.v+Aa.height*Math.min(1,Math.max(0,p>.9?.5+c*3.2:p*.5))),a++}return{count:a,shared:r.size-a}}function n2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=p=>{let i=t.getX(p),m=t.getY(p),x=t.getZ(p);return(i<Pn.x[0]||i>Pn.x[1])&&m>Pn.y[0]&&m<Pn.y[1]&&x>Pn.z[0]&&x<Pn.z[1]},s=p=>t.getX(p)>7.89&&t.getY(p)>.004&&t.getY(p)<.09&&t.getZ(p)>-5.85&&t.getZ(p)<-4.57,a=p=>t.getX(p)>7.88&&t.getX(p)<7.915&&t.getZ(p)>.705&&t.getZ(p)<.74&&t.getY(p)>3.9&&t.getY(p)<4.74,l=new Set,d=new Set,u=0,h=0;for(let p=0;p<o.count;p+=3){let i=[o.getX(p),o.getX(p+1),o.getX(p+2)];if(i.every(s)){for(let x=1;x<3;x++)o.setX(p+x,i[0]);u++}if(i.every(a)){for(let x=1;x<3;x++)o.setX(p+x,i[0]);h++}let m=i.every(r)?l:d;i.forEach(x=>m.add(x))}let c=0;for(let p of l)if(!d.has(p)){let i=t.getX(p),m=t.getY(p),x=t.getZ(p);n.setXY(p,(i+x)*Aa.run,Aa.v+Aa.height*(m-Pn.y[0])/(Pn.y[1]-Pn.y[0])),c++}return{count:c,shared:l.size-c,planks:u,ribbons:h}}function r2(e,t,n,o=[],r=!1){let s=(b,w,g)=>new e.Vector3(b,w,g),a=[],l=[],d=[],u=null;function h(b,w,g,S){let y=new e.Color(S);for(let f of[b,w,g])a.push(f.x,f.y,f.z),l.push(y.r,y.g,y.b),u?d.push(...u(f)):d.push(0,0,0)}function c(b,w,g,S){let y=w.clone().sub(b).normalize(),f=y.clone().cross(Math.abs(y.z)<.9?s(0,0,1):s(0,1,0)).normalize(),E=y.clone().cross(f),T=M=>f.clone().multiplyScalar(g*Math.cos(M*Math.PI/3)).addScaledVector(E,g*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let k=T(M),A=T(M+1),H=b.clone().add(k),C=w.clone().add(k),L=b.clone().add(A),D=w.clone().add(A);h(H,L,C,S),h(L,D,C,S),h(w,C,D,S)}}function p(b){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(a,3)),w.setAttribute("color",new e.Float32BufferAttribute(l,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=y=>{y.uniforms.uTimber=Qn(),y.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),y.fragmentShader=Jn+`varying vec3 vMill;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let S=new e.Mesh(w,g);return S.name=b,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let i=b=>{let w=b.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},m=0;function x(b,w,g,{door:S,pair:y,wall:f,underEave:E,sunk:T=0}){let M=w/2,k=g/2,A=S?.092:.066,H=[4601385,11045210,7760717,11835493,5589042];function C(_,B,P,W,j,$,ne,Q=H){let J=j/2,ae=Math.min(.011,J*.42),te=[[-J,$],[-J,ne-ae],[-J+ae,ne],[J-ae,ne],[J,ne-ae],[J,$]],re=++m*.381;function Y(N){return te.map(([O,V])=>{let I=_?b(B+O,P+N,V):b(B+N,P+O,V);return I.boardUV=[N+re,O+V*.46+re*.37,1],I})}let U=Y((_?-1:1)*W/2),q=Y((_?1:-1)*W/2);u=N=>N.boardUV;for(let N=0;N<5;N++)h(U[N],U[N+1],q[N],Q[N]),h(q[N],U[N+1],q[N+1],Q[N]),N>0&&N<5&&(h(U[0],U[N],U[N+1],6047541),h(q[0],q[N],q[N+1],7559744));u=null}let L=[3615524,7821113,5325358,8874305,4272676],D=M+(S?.006:-.025),R=2*(D+A);for(let _ of[-1,1]){let B=_*(D+A/2);C(!0,B,0,g,A,-.028,.053-T),C(!0,_*(D+.008),0,g,.016,.049,.067,L);for(let P of[k-.072,.082-k])c(b(B,P,.05),b(B,P,.058),.007,5193004)}if(E)f==="front"?(C(!1,0,k+.028,R,.056,-.026,.065),m+=2,C(!1,0,k+.064,R+.056,.022,.008,.094,L)):(m+=3,C(!1,0,k+.069,R+.104,.022,.008,.118,L));else{if(C(!1,0,k+.031,R,.062,-.026,.064),C(!1,0,k+.069,R+.044,.018,-.019,.077,L),C(!1,0,k+.095,R+.106,.034,-.025,S?.16:.108),y&&C(!0,0,0,g,.082,-.012,.063),S||y)return;C(!1,0,k+.117,R+.119,.013,.008,.116,L)}for(let _ of[-k*.685,k*.67]){let B=D-.011;c(b(B,_-.042,.071),b(B,_+.042,.071),.012,5784622),c(b(B,_+.028,.071),b(B,_+.043,.071),.013,12095838)}if(f==="front"){C(!1,0,-k-.026,R,.055,-.026,.053);return}C(!1,0,-k-.063,R-.071,.072,-.032,.054,L),C(!1,0,-k-.015,R+.102,.049,-.036,.157),C(!1,0,-k-.047,R+.067,.017,.021,.135,L);for(let _ of[-1,1]){let B=_*(M-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],W=ne=>P.map(([Q,J])=>b(B+ne*.025,Q-k,J)),j=W(-1),$=W(1);for(let ne=1;ne<j.length;ne++)h(j[ne-1],$[ne-1],j[ne],5323305),h($[ne],$[ne-1],j[ne],6769974),ne>1&&(h(j[0],j[ne-1],j[ne],5654063),h($[0],$[ne-1],$[ne],8480330))}}let v=e2({v:s,tri:h,grain:b=>{u=b}}),z={};for(let b of[...o].sort((w,g)=>i(w).localeCompare(i(g)))){let H=function(L,D,R,_,B){let P=R*.5,W=[[-_,-.003],[-_,B-.005],[-_*.65,B],[_*.65,B],[_,B-.005],[_,-.003]],j=W.map(([Q,J])=>L?A(D+Q,-P,J):A(-P,D+Q,J)),$=W.map(([Q,J])=>L?A(D+Q,P,J):A(P,D+Q,J)),ne=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let Q=0;Q<5;Q++)h(j[Q],j[Q+1],$[Q],ne[Q]),h($[Q],j[Q+1],$[Q+1],ne[Q])},w=i(b),g=z[w]??={start:a.length/3,count:0};if(!g.count&&r&&w!=="gable"){w==="front"?v.porch():v.rear();let L=Zn[w==="front"?0:1];x((D,R,_)=>s((L.x[0]+L.x[1])/2+L.side*D,(L.y[0]+L.y[1])/2+R,L.hinge[1]+L.side*_),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:w==="rear"?.035:0})}let S=b.geometry.boundingBox,y=S.getCenter(s()),f=S.getSize(s()),E=f.z>f.x,T=E?s(Math.sign(y.x-1.47),0,0):s(0,0,Math.sign(y.z+3.52)),M=s(0,1,0).cross(T),k=Math.max(f.x,f.z),A=(L,D,R)=>y.clone().addScaledVector(M,L).addScaledVector(T,R).setY(y.y+D);c(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),c(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),H(!0,0,.94*f.y,.016*k,.026),H(!1,0,.91*k,.009*f.y,.02);for(let L of[-1,1])H(!0,L*.452*k,.94*f.y,.012*k,.022),H(!1,L*.462*f.y,.92*k,.008*f.y,.023);w==="rear"&&y.y<2.4&&y.x>3?y.x<4.666&&x((L,D,R)=>A(L-k*.5,D,R),2*k,f.y,{pair:!0}):x(A,k,f.y,{wall:w,underEave:!E&&y.y>2.4}),g.count=a.length/3-g.start}a.length&&(p("window_beads").userData.sashRanges=z)}var{sin:Go,cos:Hr,PI:dn,min:La,max:d0,hypot:a2}=Math,gl=2*dn,c2=100,l2=200,Gx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Xe=Gx,yl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},f2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function u2(e,t){let[n,o]=f2(t),r=(u,h,c)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*c],s=[],a=e.count;e.shift=u=>{let h=r(...u);return s.push(h),h};function l(u,h){let c=e.index.length,p=r(...u);h();let i=0;for(let m=c;m<e.index.length;m+=3){let[x,v,z]=[0,1,2].map(b=>s[e.index[m+b]-a].map((w,g)=>w-p[g]));i+=x[0]*(v[1]*z[2]-v[2]*z[1])+x[1]*(v[2]*z[0]-v[0]*z[2])+x[2]*(v[0]*z[1]-v[1]*z[0])}if(i<0)for(let m=c;m<e.index.length;m+=3){let x=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=x}}function d(u,[h,c],p,i,{r:m=.005,id:x=1,kind:v=Xe.wood,edges:z=[v,v],rows:b=4,dip:w=0,ends:g=!0}={}){let S=(p[0]+p[1])/2,y=(p[1]-p[0])/2,f=(h+c)/2,E=(C,L)=>w&&L>S?w*d0(0,1-((C-f)/(.4*(c-h)))**2)**2:0,T=(C,L,D)=>{let R=L-E(C,L);return u==="y"?[L,C,D]:[C,R,D]},M=m>0,k=M?[[[p[0]+m,i[1]],[p[1]-m,i[1]],v],[[p[1]-m,i[1]],[p[1],i[1]-m],Xe.arris],[[p[1],i[1]-m],[p[1],i[0]+m],z[1]],[[p[1],i[0]+m],[p[1]-m,i[0]],Xe.arris],[[p[1]-m,i[0]],[p[0]+m,i[0]],v],[[p[0]+m,i[0]],[p[0],i[0]+m],Xe.arris],[[p[0],i[0]+m],[p[0],i[1]-m],z[0]],[[p[0],i[1]-m],[p[0]+m,i[1]],Xe.arris]]:[[[p[0],i[1]],[p[1],i[1]],v],[[p[1],i[1]],[p[1],i[0]],z[1]],[[p[1],i[0]],[p[0],i[0]],v],[[p[0],i[0]],[p[0],i[1]],z[0]]],A=([C,L])=>[La(p[1]-m,d0(p[0]+m,C)),La(i[1]-m,d0(i[0]+m,L))],H=M?[[h,h+m,1,0],[h+m,c-m,b],[c-m,c,1,1]]:[[h,c,b]];e.id=x,l(T(f,S,(i[0]+i[1])/2),()=>{for(let[C,L,D]of k)for(let[R,_,B,P]of H)e.net(B,1,(W,j)=>{let $=[C[0]+(L[0]-C[0])*W,C[1]+(L[1]-C[1])*W],ne=R+(_-R)*j;(P===0&&j===0||P===1&&j===1)&&($=A($)),e.put(T(ne,...$),ne-f,$[0]-S,P===void 0?D:Xe.arris)});if(g)for(let C of[h,c])e.net(1,1,(L,D)=>e.put(T(C,p[0]+m+L*2*(y-m),i[0]+m+D*(i[1]-i[0]-2*m)),L*2*y,D*(i[1]-i[0]),Xe.end));if(g){let C=e.index.length;for(let L=C-6;L<C;L+=3){let D=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=D}}})}return{W:n,H:o,at:r,solid:l,stock:d}}function s2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,l=s+n;if(!a)return Array.from({length:t+1},(h,c)=>[o+l*Hr(c/t*gl),r+l*Go(c/t*gl)]);let d=Array.from({length:t-5},(h,c)=>[o+l*Hr(c/(t-6)*dn),r+.04+l*Go(c/(t-6)*dn)]),u=r-a-n;return[...d,d.at(-1),[o-l,u],[o-l,u],[o+l,u],[o+l,u],d[0]]}function Vx(e,t,n){let o=yl[t.id],{W:r,H:s,solid:a,stock:l}=u2(e,t),d=-xc,u=0;o.planks.forEach((v,z)=>{let b=z===o.planks.length-1,w=b?r:u+v,g=.0011*Go(z*2.4+1);l("y",[.004,s],[u,w],[d-g,g],{r:n?.0058:0,id:z+1,edges:[z?Xe.dark:Xe.wood,b?Xe.wood:Xe.dark],rows:4}),u=w});for(let[v,z]of o.straps.entries()){l("a",[.046,r-.046],[z-o.ledge,z+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+v,rows:4});let b=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=n?b:b.filter((g,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+v,a([.11,z,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(w.length-1,1,(S,y,f,E)=>{let[T,M]=w[E],k=La(.0042,M*.45),A=.0062-.0016*T/.23,H=n?[[-M,-.002],[-M+k,A],[0,A+(T>.176?.0036:.0012)],[M-k,A],[M,-.002]][g+f]:[f?M:-M,.005];e.put([T,z+H[0],H[1]],T,H[0],Xe.iron)})}),a([0,z,0],()=>e.turned([0,z,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Xe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,z,.004],()=>e.turned([g,z,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Xe.iron,7));if(n)for(let g=0;g<5;g++){let S=.105+g*(r-.21)/4;a([S,z,d-.029],()=>e.turned([S,z,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Xe.iron,6))}}let{light:h}=o,c=n?h.tall?30:28:14;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=30+z;let b=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,g=b.map(([E])=>s2(h,c,E));a([h.a,h.y,v],()=>e.net(b.length-1,g[0].length-1,(E,T,M,k)=>{M||(w=k?w+a2(b[k][0]-b[k-1][0],b[k][1]-b[k-1][1]):0),e.put([...g[k][M],v+z*b[k][1]],E*(h.tall?1.05:.75),w,Xe.turned)}));let S=s2(h,c,.001),y=v+z*.003;a([h.a,h.y,v-z*.02],()=>{let E=e.put([h.a,h.y,y],0,0,Xe.pane),T=S.map(([M,k])=>e.put([M,k,y],M-h.a,k-h.y,Xe.pane));for(let M=1;M<T.length;M++)e.index.push(E,T[M-1],T[M])});let f=(E,T,M)=>l(E,T,[M-.0055,M+.0055],z>0?[y-.002,y+.0105]:[y-.0105,y+.002],{r:n?.003:0,id:40,kind:Xe.turned,rows:1,ends:!1});h.tall?(f("y",[h.y-h.tall,h.y+.04+h.w],h.a),f("a",[h.a-h.w,h.a+h.w],h.y+.012)):(f("y",[h.y-h.w,h.y+h.w],h.a),f("a",[h.a-h.w,h.a+h.w],h.y))}let[p,i]=o.hand;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=50;let b=(w,g)=>1+(g<.45?(o.ring?.115:.05)*Hr((o.ring?4:6)*w):0);if(a([p,i,v],()=>e.turned([p,i,v],[0,0,z],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Xe.iron,n?20:8,b)),n){let w=i-.118;a([p,w,v],()=>e.turned([p,w,v],[0,0,z],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Xe.iron,18,g=>1/a2(Hr(g)/.62,Go(g)/1.25)*1)),a([p,w,v],()=>e.turned([p,w+.006,v+z*.0046],[0,0,z],[[0,.0058],[2e-4,0]],Xe.dark,10)),a([p,w,v],()=>e.net(1,1,(g,S)=>e.put([p+(g-.5)*(.004+.004*(1-S)),w-.013+S*.018,v+z*.0048],0,0,Xe.dark)))}if(e.id=50+c2,a([p,i,v+z*.019],()=>e.turned([p,i,v+z*.019],[0,0,z],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Xe.iron,n?12:6)),o.ring){let g=n?20:10,S=Array.from({length:g+1},(y,f)=>{let E=f/g*gl+dn/2;return[p+.046*Hr(E),i-.046+.006+.046*Go(E),v+z*(.03-.012*(1-Go(E)))]});a([p,i-.046,v+z*.03],()=>e.cord(S,y=>.0056+.0026*Go(dn*y)**4,Xe.iron,n?6:4,null,[0,0,1]))}else{let w=n?15:6,g=Array.from({length:w+1},(S,y)=>{let f=y/w,E=d0(0,f-.8)/.2;return[p-.15*La(f/.8,1)-.013*Go(E*dn*.9),i+.01*Go(f*dn)-.005*f-.016*(1-Hr(E*dn*.9)),v+z*(.034+.01*Go(La(1,f*2.2)*dn/2))]});a([p-.07,i,v+z*.04],()=>e.cord(g,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*Go(dn*La(1,S/.8))**2,Xe.iron,n?8:5,S=>1+.16*Hr(2*S),[0,0,1]))}}let m=d-.003,x=i+.064;if(l("a",[r-.315,r-.031],[x-.0085,x+.0085],[m-.0085,m],{r:n?.0022:0,id:60+l2,kind:Xe.iron,rows:2}),e.id=61,n){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Xe.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,Xe.iron,6,null,[1,0,0]))}}function Ux(e,t,n){let o=yl[t.id],{W:r,solid:s,stock:a}=u2(e,t),l=-xc,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Xe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[l-.036,l-.004],{r:.001,id:71,kind:Xe.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[l-.03,l-.003],{r:.002,id:71,kind:Xe.iron,rows:1}),s([r-.038,d,l-.016],()=>e.cord([[r-.036,d-.014,l-.016],[r-.043,d-.008,l-.016],[r-.046,d+.006,l-.016]],h=>.0045-.0015*h,Xe.iron,5,null,[0,0,1])));let u=wc[t.id];e.shift=h=>h,eu(e,u,t.side,n)}function d2(e,t,n){let o=Qr();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,l=new we(a.slice(0,r),1),d=new we(a.slice(r),1);return s.setIndex(l),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:l,far:null,on:"near",fine:[{error:n,index:d}]}}}var $x=e=>d2(e,Vx,.006),jx=e=>d2(e,Ux,.006),Kx=`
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
${tu}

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

`;function i2(e,t,n,o){let r=yl[e.id],[s,a]=f2(e),l=wc[e.id],d=(i,m,x,v)=>({value:new Tt(i,m,x,v)}),u=new gt({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Be(s,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Be(...r.straps)},uDoorPale:{value:new Z(...r.pale)},uDoorDeep:{value:new Z(...r.deep)},uDoorLamp:{value:new Z(l.x,l.y,l.z)},uDoorMoves:o};u.onBeforeCompile=i=>{Object.assign(i.uniforms,h),i.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${c2}.?0.:own<${l2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),i.fragmentShader=na+Kx+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let c=u.onBeforeCompile,p=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(i,m)=>{c(i,m),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>p()+"-doors",u}function m2(e,t,n,o){let r={value:new Z},s=$x(t),a=jx(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=i2(t,n,!1,r);let l=new Ae(a.geometry,i2(t,n,!0,r));l.name="IQ_door_"+t.id;for(let[d,u]of[[e,s.lod],[l,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,o.add(l),[e,l]}var{sin:_s,cos:m0,PI:wl,max:p2,sqrt:Xx}=Math,As=2*wl;function v2(e){let t=[],n=e()*As,o=(s,a,l)=>{let d=Xx(1-a*a);t.push([d*m0(s),a,d*_s(s),l])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*As,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*As,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)o(e()*As,.05+.8*e(),.9+.06*e());return t}function Yx(e,t,n,o,r=9){let s=0,a=0,l=0;for(let[d,u,h,c]of e){let p=p2(0,(d*t+u*n+h*o)/c);s+=p**r,p>a?(l=a,a=p):p>l&&(l=p)}return[s**(-1/r),p2(0,1-(a-l)/a/.1)]}var h2=-.42;function x2(e,t,n,o,r,s){let a=(u,h,c)=>{let p=m0(h)*m0(u),i=_s(h),m=m0(h)*_s(u),[x,v]=Yx(e,p,i,m),z=1+.012*_s(9*p+5*i+e[0][3]*40)*_s(7*m-8*i+e[1][3]*50);r(p*x*z,i*x*z,m*x*z,v,c)};for(let u=0;u<n;u++)for(let h=0;h<t;h++)a((h+u%2*.5)/t*As,h2+(wl/2-h2)*u/n,u);a(0,wl/2,n);for(let u=0;u+1<n;u++)for(let h=0;h<t;h++){let c=(h+1)%t,p=o+u*t;u%2?s.push(p+h,p+t+h,p+t+c,p+h,p+t+c,p+c):s.push(p+h,p+t+h,p+c,p+c,p+t+h,p+t+c)}let l=o+(n-1)*t,d=o+n*t;for(let u=0;u<t;u++)s.push(l+u,d,l+(u+1)%t)}var g2=`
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
`;var{sin:bl,cos:Sl,PI:Zx,hypot:Ls,abs:Ml}=Math,Da=2*Zx,vo=[10,-1],Ha={near:620,far:1e3,last:88,big:96},w2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],y2=9;function Qx(e,t){if(w2.some(([r,s,a])=>Ls(e-r,t-s)<a))return 0;let n=e-mt.centre[0],o=t-mt.centre[1];return Ml(n*mt.axis[0]+o*mt.axis[1])<3.4&&Ml(o*mt.axis[0]-n*mt.axis[1])<.95?0:1}function b2(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let E=Math.imul(s^s>>>15,1|s);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},l=[],d=[],u=[],h=[],c=[],p=[],i=(E,T)=>{let M=e(E,T);return M??null},m=0,x=0;function v(E,T,M,k,A=.72,H=!1,C=!1){let L=i(E,T),D=a()*.3,R=.62+.28*a(),_=.56+.34*a(),B=(m*.618034+.21)%1,P=v2(a);if(L===null||L<t-.34||L>t+.3||n(E,T,M)||!C&&!Qx(E,T)||p.some(([te,re,Y])=>Ls(E-te,T-re)<A*(M+Y)))return!1;if(p.push([E,T,M]),H)return m++,!0;let W=M>.115,j=M>.06,$=W?o?20:34:j?o?12:22:o?8:12,ne=W?o?8:13:j?o?5:8:o?3:5,Q=Sl(k),J=bl(k),ae=l.length/3;return x2(P,$,ne,ae,(te,re,Y,U)=>{let q=M*te,N=M*R*Y,O=E+Q*q-J*N,V=T+J*q+Q*N,I=L-(C?.28:.1)*M+M*_*(re+D*te*.5);l.push(O,I,V),d.push(M),u.push(B,U),h.push(I-(i(O,V)??L))},c),m++,W&&x++,!0}let z=E=>{let T=Sl(E),M=bl(E),k=12,A=12;for(;A<60;){let H=i(vo[0]+T*A,vo[1]+M*A);if(H===null||H<t)break;k=A,A+=.4}if(A>=60)return null;for(let H=0;H<9;H++){let C=(k+A)/2,L=i(vo[0]+T*C,vo[1]+M*C);L!==null&&L>=t?k=C:A=C}return[vo[0]+T*k,vo[1]+M*k]},b=r?[-1,1].map(E=>Math.atan2(r.z+E*3.1-vo[1],r.x+1.4-vo[0])):[],w=E=>b.slice(0,2).some(T=>Ml(Math.atan2(bl(E-T),Sl(E-T)))<.26);for(let E=0;E<y2;E++){let T=(E+.5+.62*(a()-.5))/y2*Da;(!r||!w(T))&&b.push(T)}for(let E of b){let T=z(E),M=z(E+.015);if(!T||!M)continue;let k=Ls(M[0]-T[0],M[1]-T[1])||1,A=[(M[0]-T[0])/k,(M[1]-T[1])/k],H=[A[1],-A[0]],C=Math.atan2(A[1],A[0]),L=(_,B)=>[T[0]+A[0]*_+H[0]*B,T[1]+A[1]*_+H[1]*B],D=.135+.055*a(),R=a()<.5?-1:1;if(v(...L(0,.1+.22*a()),D,C+.8*(a()-.5))){v(...L(R*D*(1.1+.3*a()),.04+.22*a()),D*(.62+.22*a()),C+1.4*(a()-.5)),v(...L(-R*D*(1.05+.4*a()),.2+.22*a()),D*(.4+.2*a()),a()*Da),a()<.75&&v(...L(R*D*(1.9+.8*a()),.1+.4*a()),D*(.38+.22*a()),a()*Da),a()<.6&&v(...L(-R*D*(2.6+1.6*a()),.28+.5*a()),D*(.45+.25*a()),a()*Da);for(let _=0;_<8;_++){let B=(a()+a()+a()-1.5)*1.5;v(...L(B,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Da,.9,o&&_%2>0)}}}let g=(E,T)=>p.filter(([M,k])=>Ls(E-M,T-k)<4),S=(E,T)=>g(E,T).length<13&&g(E,T).every(([M,k])=>g(M,k).length<14);for(let[E,T]of w2){let M=Math.atan2(T-vo[1],E-vo[0]);for(let k=0;k<6;k++){let A=k%3?1:-1,H=A*(.75+1.7*a()*a()),C=z(M+H/20),L=.026+.03*a(),D=-.16+.46*a(),R=a()*Da;if(C){let _=Ls(C[0]-vo[0],C[1]-vo[1]),B=C[0]+(C[0]-vo[0])/_*D,P=C[1]+(C[1]-vo[1])/_*D;S(B,P)&&v(B,P,L,R,1.1,o&&k%2>0,!0)}}}let y=new Ve;for(let[E,T,M]of[["position",l,3],["girth",d,1],["worn",u,2],["foot",h,1]])y.setAttribute(E,new Ge(T,M));y.setIndex(c),y.computeVertexNormals();let f=new Ae(y,new gt);return f.name="shore_stones",f.userData.stones=m,f.userData.boulders=x,f.userData.lain=p,Jx(f.material,t),f}function Jx(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ha.far/Ha.last).toFixed(2)}, ${(Ha.far/Ha.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ha.near}., ${Ha.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Xf+g2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Ds(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),l=[],d=(u,h)=>{for(let{bytes:c,size:p}of o)for(let i=0,m=u*p,x=h*p;i<p;i++)if(c[m+i]!==c[x+i])return!1;return!0};for(let u=0;u<n;u++){let h=2166136261;for(let{bytes:p,size:i}of o)for(let m=u*i,x=m+i;m<x;m++)h=Math.imul(h^p[m],16777619);let c=(h^h>>>15)&s;for(;r[c]>=0&&!d(u,l[r[c]]);)c=c+1&s;r[c]<0&&(r[c]=l.length,l.push(u)),a[u]=r[c]}if(l.length>n*.9)return e;for(let[u,h]of t){let c=new h.array.constructor(l.length*h.itemSize);l.forEach((p,i)=>c.set(h.array.subarray(p*h.itemSize,(p+1)*h.itemSize),i*h.itemSize)),e.setAttribute(u,new we(c,h.itemSize,h.normalized))}return e.setIndex(new we(a,1)),e}function El(e,t){let n=new Ve;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((l,d)=>a.set(r.array.subarray(l*s,(l+3)*s),d*3*s)),n.setAttribute(o,new we(a,s,r.normalized))}return n}function S2(e,t,n,o){let r=new Ae(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function M2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Z;l(),r&&d(),Ds(e.geometry);function l(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=u.attributes.position,c=[],p=-1e9,i=1e9;for(let z=0;z<h.count;z+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,z+g).applyMatrix4(s),kc.old(a.x,a.y,a.z))))continue;let b=0,w=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,z+g).applyMatrix4(s),b+=a.x/3,w+=a.z/3;if(!(b>1.3&&b<3.16&&w>.62&&w<1.56)){c.push(z);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,z+g).applyMatrix4(e.matrixWorld),p=Math.max(p,a.y),i=Math.min(i,a.y)}if(p<=-1e8)return;e.geometry.dispose(),e.geometry=El(u,c),i-=.23;let m=p-i,x=hm(n.w,m,n.d);x.applyMatrix4(new _e().makeBasis(n.x,new Z(0,1,0),n.z).setPosition(n.at.x,i+m/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),vm(v),S2(e,x,v,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=u.attributes.position,c=[],p=[];for(let v=0;v<h.count;v+=3){let z=0,b=0,w=0,g=1e9;for(let y=0;y<3;y++)a.fromBufferAttribute(h,v+y).applyMatrix4(s),z+=a.x/3,b+=a.y/3,w+=a.z/3,g=Math.min(g,a.y);(z>r.x[0]-.08&&z<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&g>r.y[0]-.025&&b>r.y[0]+.01?p:c).push(v)}if(!p.length)return;let i=El(u,c),m=El(u,p);for(let v of[i,m])v.computeBoundingSphere(),v.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=i;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Oe(...r.tint)),x.name=e.material.name+"_frame",S2(e,m,x,"IQ_rear_door_frame"),Ds(m)}}function E2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let w=0;w<o.count;w++){let g=[o.getX(w),o.getY(w),o.getZ(w)],S=g.map(y=>Math.round(y*1e4)).join();r.has(S)||(r.set(S,s.length),s.push(g)),a[w]=r.get(S)}let l=s.length,d=(w,g)=>w<g?w*l+g:g*l+w,u=new Map;for(let w=0;w<n.count;w+=3)for(let g=0;g<3;g++){let S=a[n.getX(w+g)],y=a[n.getX(w+(g+1)%3)];S!==y&&u.set(d(S,y),(u.get(d(S,y))||0)+1)}let h=[...u].filter(([,w])=>w===1).map(([w])=>[Math.floor(w/l),w%l]),c=[...new Set(h.flat())],p=new Map;for(let[w,g]of h){let S=s[w],y=s[g].map((T,M)=>T-S[M]),f=Math.hypot(...y);if(f<2*.004)continue;let E=[];for(let T of c){let M=[s[T][0]-S[0],s[T][1]-S[1],s[T][2]-S[2]],k=(M[0]*y[0]+M[1]*y[1]+M[2]*y[2])/f/f;k*f<.004||(1-k)*f<.004||Math.hypot(M[0]-k*y[0],M[1]-k*y[1],M[2]-k*y[2])<.001&&E.push(T)}E.length&&p.set(d(w,g),E)}if(!p.size)return 0;let i=[],m=[...a],x=[],v=w=>s[m[w]],z=w=>{for(let g=0;g<3;g++){let S=w[g],y=w[(g+1)%3],f=w[(g+2)%3],E=v(S),T=v(y),M=p.get(d(m[S],m[y]))||p.get(w.cut?.[g]);if(!M)continue;let k=T.map((W,j)=>W-E[j]),A=k[0]**2+k[1]**2+k[2]**2,H=W=>((s[W][0]-E[0])*k[0]+(s[W][1]-E[1])*k[1]+(s[W][2]-E[2])*k[2])/A,C=M.map(W=>[H(W),W]).filter(([W])=>W>1e-4&&W<1-1e-4).sort((W,j)=>W[0]-j[0]);if(!C.length)continue;let[L,D]=C[C.length>>1],R=o.count+i.length,_=w.cut?.[g]??d(m[S],m[y]);i.push([S,y,L]),m.push(D);let B=[S,R,f],P=[R,y,f];B.cut=[_,void 0,w.cut?.[(g+2)%3]],P.cut=[_,w.cut?.[(g+1)%3],void 0],z(B),z(P);return}x.push(w[0],w[1],w[2])};for(let w=0;w<n.count;w+=3)z([n.getX(w),n.getX(w+1),n.getX(w+2)]);let b=o.count+i.length;for(let[w,g]of Object.entries(e.attributes)){let S=g.itemSize,y=new t(new g.array.constructor(b*S),S,g.normalized);for(let f=0;f<o.count;f++)for(let E=0;E<S;E++)y.setComponent(f,E,g.getComponent(f,E));i.forEach(([f,E,T],M)=>{let k=o.count+M;for(let A=0;A<S;A++)y.setComponent(k,A,w==="position"?s[m[k]][A]:y.getComponent(f,A)*(1-T)+y.getComponent(E,A)*T)}),e.setAttribute(w,y)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(x),1)),i.length}function z2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,c)=>c),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let c=[n.getX(h),n.getY(h),n.getZ(h)].map(p=>Math.round(p*1e3)).join();o.has(c)?r[s(h)]=s(o.get(c)):o.set(c,h)}for(let h=0;h<t.count;h+=3){let c=s(t.getX(h));r[s(t.getX(h+1))]=c,r[s(t.getX(h+2))]=c}let a=new Map;for(let h=0;h<t.count;h+=3){let c=s(t.getX(h)),p=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);p.n++;for(let i=0;i<3;i++){let m=t.getX(h+i);[n.getX(m),n.getY(m),n.getZ(m)].forEach((x,v)=>{p.lo[v]=Math.min(p.lo[v],x),p.hi[v]=Math.max(p.hi[v],x)})}}let l=h=>{let c=a.get(h),[p,i,m]=c.hi.map((x,v)=>x-c.lo[v]);return c.n<=24&&p<.4&&m<.4&&p>.1&&m>.1&&i>4},d=[];for(let h=0;h<t.count;h+=3)l(s(t.getX(h)))||d.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var T2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var zl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var p0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var fe={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var h0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,k2=[],R2=e=>{k2.push(e)},Ot=e=>{for(let t of k2)t(e);h0&&window.parent.postMessage({isola:"v1",...e},location.origin)},ag={opening:!1};function _2(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(l),removeEventListener("message",d),o(r)},l=setTimeout(()=>{s||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,ag.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),Ot({type:"hello",glb:e,build:t,bytes:n})})}function A2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new Z),s=new Uint8Array(32),a=new Z,l=new we(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));if(x<0||x>31)return null;o.getY(m)<.99&&(r[x].add(a.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(m=>m!==8))return null;let d=new Z(.006,0,.06),u=new Float32Array(32),h=new Z,c=0,p=0,i=0;for(let m=0;m<r.length;m++){let x=Math.max(0,(m-2)/29),v=4*x*(1-x);r[m].multiplyScalar(1/s[m]).addScaledVector(d,Po.smoothstep(x,.9,1)),m&&(a.subVectors(r[m],r[m-1]),u[m]=u[m-1]+a.length(),a.normalize(),h.addScaledVector(a,x-p),c+=a.y*(v-i)),p=x,i=v}if(Math.abs(c)<.01)return null;for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));l.setXYZ(m,Math.max(0,(x-2)/29),u[x],o.getY(m))}return t.setAttribute("cord",l),{eye:r[2],sag:h.divideScalar(c),tie:d}}var L2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,D2=`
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
`;var{sin:Ba,cos:v0,PI:Hs,abs:Ho,min:jt,max:wt,hypot:Bs,floor:kl,sign:sg}=Math,at=(e,t,n)=>new Z(e,t,n),H2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},ig=1,cg=2,B2=3,lg=4,C2=5,fg=6,P2=7,F2=8,W2=9,N2=10,ug=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],dg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ca=e=>e<=0?0:e>=12?13:e+.5,mg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],O2=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ps=(e,t)=>{if(e<0){let o=Ps(0,t),r=Ps(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Ps(12,t),r=Ps(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=dg[e?1:-1][t];return[o[0],.0175,o[1]]}let n=ug[Ho(e-6)][t];return[mg[e],n[0],n[1]]},pg=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ps(o-1,t))),Vo=(e,t)=>{let n=jt(12.99999,wt(0,t*13)),o=jt(11,wt(0,n<1.5?0:kl(n-.5))),r=Ca(o),s=Ca(o+1),a=s-r,l=(n-r)/a,d=pg[e],u=(h,c)=>{let p=h?Ca(h)-Ca(h-1):1.5,i=h<12?Ca(h+1)-Ca(h):1.5,m=(d[h+1][c]-d[h][c])/p,x=(d[h+2][c]-d[h+1][c])/i;return(m*i+x*p)/(p+i)};return[0,1,2].map(h=>{let c=d[o+1][h],p=d[o+2][h],i=u(o,h)*a,m=u(o+1,h)*a,x=l*l,v=x*l;return(2*v-3*x+1)*c+(v-2*x+l)*i+(3*x-2*v)*p+(v-x)*m})},hg=(e,t)=>e<0?Vo(0,t).map((n,o)=>2*n-Vo(1,t)[o]):e>6?Vo(6,t).map((n,o)=>2*n-Vo(5,t)[o]):Vo(e,t),Fn=(e,t)=>{let n=jt(5,kl(t)),o=t-n,r=[-1,0,1,2].map(s=>hg(n+s,e));return[0,1,2].map(s=>O2(r[0][s],r[1][s],r[2][s],r[3][s],o))},Fs=(e,t)=>{let o=Fn(wt(0,e-.004),t),r=Fn(jt(1,e+.004),t),s=Fn(e,wt(0,t-.05)),a=Fn(e,jt(6,t+.05)),l=at(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return at(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(l).normalize().multiplyScalar(-1)},Tl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Vo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Cr=.027,x0=(e,t,n=Cr)=>{let o=Fn(e,t),r=Fs(e,t);return at(o[0]-r.x*n,o[2]-r.y*n,wt(.004,o[1]-r.z*n))},Cs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Vo(6,r)[0]<e?t=r:n=r}return Vo(6,(t+n)/2)},xo={x:.48,w:.05,y:.058,t:.0175};function I2(e=!1){let{put:t,index:n,mesh:o}=ta(at(1,1,1),e,900),[r,s]=H2.c,[a,l]=H2.axis,d=(b,w)=>w?at(b.x*a-b.z*l,b.y,b.x*l+b.z*a):at(r+b.x*a-b.z*l,.02+b.y,s+b.x*l+b.z*a),u=(b,w,g,S,y)=>y?n.push(b,g,w,b,S,g):n.push(b,w,g,b,g,S),h=(b,w)=>b*20+w,c=(b,w,g=0)=>{let S=wt(0,jt(1,(Cs(wt(-1.2,jt(1.2,b)))[2]-w)/.2)),y=w<xo.y-.01?.3*wt(0,1-wt(0,Ho(Ho(b)-xo.x)-xo.w)/.07):0,f=.26*wt(0,jt(1,(Ho(b)-.8)/.25));return wt(.25,1-.38*S-y-f*(.4+.6*S))},p=e?26:46,i=.0062;for(let b of[1,-1])for(let w=0;w<6;w++)for(let g of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],y=[],f=g?[...S.map(E=>[E,-Cr-i*.8*(1-E),0]),[1,-Cr-i*.8,1]]:[[0,-.001,1],[0,i-.0014,1],...S.map(E=>[E+(E?0:.02),i*(1-E),0])];for(let[E,T,M]of f){let k=[];for(let A=0;A<=p;A++){let H=A/p,C=H,L=jt(6,w+E),D=Fn(C,L),R=Fs(C,L),_=jt(1,jt(C,1-C)*14),B=g?T:T*_,P=at(D[0]+R.x*B,D[2]+R.y*B,wt(g?.003:0,D[1]+R.z*B)),W=at(0,1,0).addScaledVector(R,-R.y).normalize(),j=g?M?W.clone():R.clone().multiplyScalar(-1):M?W.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();j.normalize(),P.z*=b,j.z*=b;let $=D[0],ne=(E-.5)*2,Q=Bs(...Vo(w+1,C).map((J,ae)=>J-Vo(w,C)[ae]))/2;k.push(t(d(P),d(j,1),[$,ne*Q,M?1:0,h(g?cg:ig,w+(b<0?6:0))],[Q,1,1.2,g?c($,D[2])*(M?.62:1):M?.5:1]))}y.push(k)}for(let E=0;E+1<y.length;E++){if(!g&&E===1)continue;let T=g&&E===y.length-2?b>0:b>0!=!!g;for(let M=0;M<p;M++)u(y[E][M],y[E+1][M],y[E+1][M+1],y[E][M+1],T)}}function m(b,w,g,S,y,{r:f=.004,caps:E=[1,1],shade:T=()=>1,h:M=null}={}){let k=e?1:2,A=4*(k+1),H=[],C=[];for(let P=0;P<=w;P++)C.push(g(P/w));let L=0,D=C.map(([P,W],j)=>{let $=C[wt(0,j-1)][0],ne=C[jt(w,j+1)][0],Q=ne.clone().sub($).normalize(),J=W.clone().addScaledVector(Q,-W.dot(Q)).normalize();return[P,Q,J,Q.clone().cross(J)]}),R=C.reduce((P,W,j)=>P+(j?W[0].distanceTo(C[j-1][0]):0),0),_=(P,W)=>{let[j,$,ne,Q]=D[P],[J,ae]=M?M(P/w):[S,y],te=[],re=jt(f,J*.8,ae*.8),Y=W?re*.45:0;for(let U=0;U<4;U++)for(let q=0;q<=k;q++){let N=(U+q/k)*Hs/2,O=[1,-1,-1,1][U],V=[1,1,-1,-1][U],I=v0(N),F=Ba(N),X=O*(J-re-Y)+I*re,oe=V*(ae-re-Y)+F*re,ie=j.clone().addScaledVector(ne,X).addScaledVector(Q,oe),ce=ne.clone().multiplyScalar(I).addScaledVector(Q,F).addScaledVector($,W*.8).normalize();te.push(t(d(ie),d(ce,1),[L-R/2,X,oe,b],[J,ae,R/2,T(ie,ce)]))}return te},B=jt(.0035,R/w*.3);for(let P=0;P<=w;P++)if(P&&(L+=C[P][0].distanceTo(C[P-1][0])),P===0&&E[0])H.push(_(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],B),H.push(_(0,0));else if(P===w&&E[1]){let W=D[w][0].clone();D[w][0]=W.clone().addScaledVector(D[w][1],-B),H.push(_(w,0)),D[w][0]=W,H.push(_(w,1))}else H.push(_(P,0));for(let P=0;P+1<H.length;P++)for(let W=0;W<A;W++)u(H[P][W],H[P][(W+1)%A],H[P+1][(W+1)%A],H[P+1][W]);for(let P of[0,1])if(E[P]){let W=H[P?H.length-1:0],[j,$]=D[P?w:0],ne=$.clone().multiplyScalar(P?1:-1),Q=t(d(j),d(ne,1),[(P?1:-1)*R/2,0,0,b],[S,y,R/2,T(j,ne)]);for(let J=0;J<A;J++)P?n.push(Q,W[J],W[(J+1)%A]):n.push(Q,W[(J+1)%A],W[J])}}let x=at(0,0,1),v=at(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],w=b.length-1,g=f=>{let E=jt(w-1e-6,f*w),T=kl(E),M=E-T,k=H=>b[wt(0,jt(w,H))];return[0,1].map(H=>O2(k(T-1)[H],k(T)[H],k(T+1)[H],k(T+2)[H],M))},S=f=>.026+.012*wt(0,jt(1,(Ho(f)-.8)/.3)),y=f=>{let E=g(wt(0,f-.01)),T=g(jt(1,f+.01)),M=Bs(T[0]-E[0],T[1]-E[1]);return[-(T[1]-E[1])/M,(T[0]-E[0])/M]};m(h(P2,0),e?40:70,f=>{let E=g(f),T=y(f),M=S(E[0]);return[at(E[0]+T[0]*M,E[1]+T[1]*M,0),x]},.0175,.03,{r:.006,h:f=>[.0175+.002*wt(0,Ho(f-.5)*2-.93)/.07,S(g(f)[0])]});for(let f of[1,-1])m(h(P2,f>0?1:2),9,E=>{let T=f>0?1:0,M=E*5.9+.05,k=Fn(T,M);return[at(k[0]-f*(.04-.006*E),k[2]+.012*(1-E),0),x]},.023,.016,{r:.004,shade:E=>c(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,w)=>{let g=Tl(b);m(h(B2,w),e?18:30,S=>{let y=S*2-1,f=Ho(y)*5.88,E=x0(g,f,Cr+.0085);if(f<.9){let T=x0(g,.9,Cr+.0085);E.y=wt(E.y,T.y)}return E.z*=sg(y)||1,Ho(y)<.02&&(E.z=0),[E,at(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>c(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,w],g)=>{let S=y=>-.0585+.078*y*y+.002*Ba(g*2.1);m(h(lg,g),e?6:12,y=>{let f=(y*2-1)*w;return[at(f+.008*Ba(g*3),S(f),b*(1-.1*(f/w)**2)),x]},.048,.0065,{r:.0035,shade:(y,f)=>c(y.x,y.y+.03)*(f.y<-.3?.5:1)*(1-.22*wt(0,(Ho(y.z)-.2)/.06))})});for(let b of[1,-1])m(h(B2,b>0?10:11),e?10:18,w=>{let g=(w*2-1)*.74,S=Tl(g),y=3,f=6;for(let T=0;T<18;T++){let M=(y+f)/2;Fn(S,M)[2]<.029?y=M:f=M}let E=x0(S,y,Cr+.021);return E.y=.029,E.z*=b,[E,v]},.0125,.0065,{r:.003,shade:w=>c(w.x,w.y)});for(let b of[1,-1]){let w=Tl(b*xo.x),g=4,S=6;for(let f=0;f<18;f++){let E=(g+S)/2;Fn(w,E)[2]<xo.y?g=E:S=E}let y=x0(w,g,Cr+.004).z;m(h(F2,b>0?1:0),12,f=>[at(b*xo.x,xo.y+.003*v0((f-.5)*Hs),(f*2-1)*y),at(1,0,0)],xo.w,xo.t,{r:.006,shade:(f,E)=>(E.y<-.3?.42:1)*(1-.34*wt(0,(Ho(f.z)-.28)/.13))});for(let f of[1,-1]){let E=Cs(b*xo.x);m(h(F2,2+(b>0?2:0)+(f>0?1:0)),6,T=>{let M=T*Hs/2,k=E[2]-xo.y-.012;return[at(b*xo.x,xo.y+xo.t+.004+k*(1-v0(M))*.92,f*(y-.004-.07*(1-Ba(M))+.01*T)),at(1,0,0)]},.0095,.009,{r:.003,h:T=>[.0095,.007+.009*Ba(T*Hs)],shade:()=>.86})}}for(let b of[1,-1]){let w=(g,S,y)=>{let f=g,E=Vo(6,f),T=Fs(f,5.9),M=Bs(T.x,T.z)||1,k=at(T.x/M,0,T.z/M);return at(E[0]+k.x*S,E[2]+y,wt(.012,E[1]+k.z*S)*b)};m(h(C2,b>0?0:1),e?30:54,g=>{let S=Fs(g,5.9),y=Bs(S.x,S.z)||1;return[w(g,-.0145,.0275),at(S.x/y,.12,b*S.z/y)]},.0295,.0265,{r:.007,shade:(g,S)=>{let y=S.z*b<-.3;return S.y<-.4?.5:y?.74:1}}),m(h(fg,b>0?0:1),e?30:54,g=>{let S=Fs(g,5.8),y=Bs(S.x,S.z)||1;return[w(g,.0065,-.0165),at(0,1,0).addScaledVector(at(S.x/y,0,b*S.z/y),-.12)]},.0125,.0085,{r:.006,shade:(g,S)=>S.y<-.4?.72:1})}for(let[b,w,g]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,y=e?4:8,f=M=>wt(.003,Cs(b*M)[1]-.03),E=(M,k)=>Cs(b*M)[2]+.03+.008*(1-k*k),T=[];for(let M=0;M<=S;M++){let k=w+(g-w)*M/S,A=[];for(let H=0;H<=y;H++){let C=H/y*2-1,L=M===0?.035*(1-C*C):.035*(1-C*C)*(1-M/S)**2;A.push(t(d(at(b*(k+L),E(k,C),C*f(k))),d(at(0,1,.06*C).normalize(),1),[b*(k+L),C*f(k),0,h(W2,b>0?0:1)],[f(k),1,1.3,1-.3*wt(0,Ho(C)-.72)/.28]))}T.push(A)}for(let M=0;M<S;M++)for(let k=0;k<y;k++)u(T[M][k],T[M][k+1],T[M+1][k+1],T[M+1][k],b<0);m(h(W2,b>0?2:3),e?6:12,M=>{let k=M*2-1;return[at(b*(w+.035*(1-k*k)),E(w,k)-.01,k*(f(w)+.006)),v]},.0125,.007,{r:.004,shade:(M,k)=>k.y<-.3?.5:.95})}for(let b of[1,-1]){let g=Cs(.15),S=g[2]+.054,y=b*(g[1]-.016);m(h(C2,b>0?2:3),4,E=>[at(.15+(E-.5)*.17,S+.0045,y),x],.023,.0085,{r:.005});let f=E=>{let T=(E-.5)*1.36*Hs;return at(.15+.024*Ba(T)*(1+.1*Ho(E-.5)*2),S+.052-.03*v0(T),y)};m(h(N2,0),e?9:16,E=>[f(E),x],.0052,.0046,{r:.0044}),m(h(N2,1),2,E=>[at(.15,S+.008+.016*E,y),x],.0064,.0064,{r:.006})}return o()}var q2=`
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
`;var st={c:{value:new Z(0,.02,0)},axis:{value:new Be(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function G2(e,t={value:.02}){st.level=t,e.then(n=>{st.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let l=a[0]-s[0],d=a[1]-s[1],u=l*l+d*d;u>o&&(o=u,r=[l,d])}st.axis.value.set(r[0],r[1]).normalize(),st.ready=!0}).catch(()=>{})}var Pa=e=>2*Math.PI/e;function V2(e,t=st.level.value){st.heave.value=t-.02+.02*Math.sin(e*Pa(4.3))+.008*Math.sin(e*Pa(3.1)+1.3),st.roll.value=.021*Math.sin(e*Pa(4.7)+.7)+.009*Math.sin(e*Pa(3.3)),st.pitch.value=.012*Math.sin(e*Pa(3.9)+2)+.005*Math.sin(e*Pa(5)+.4)}function U2(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&A2(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:st.c,uBoatAxis:st.axis,uBoatHeave:st.heave,uBoatRoll:st.roll,uBoatPitch:st.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=st.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?L2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(n?"":oa+q2)+a.fragmentShader.replace("#include <opaque_fragment>",(o?D2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:Wn,cos:g0,PI:vg,abs:Ws,min:$2,max:j2}=Math,mn=(e,t,n)=>new Z(e,t,n),Rl=vg*2,On={s:[-2.735,2.7],t:.446,top:.342,thick:.058},pn={t:.335,w:.083,y:[.118,.283]},Nn={t:.372,w:.078,y:[.34,.418]},ur={r:.086,top:.876,foot:-1.25},Pr={r:.097,top:.868,tie:.735},_l={s:.092,t:.052,foot:-1.15},zo={s:.128,w:.04,y:[.04,.116],t:.7},K2=200,Al=150,Ll=100,xg=()=>{let e=[],[t,n]=On.s,o=29,r=t,s=Array.from({length:o},(d,u)=>.15+.062*er(u+3)),a=Array.from({length:o-1},(d,u)=>.007+.01*er(u+71)),l=(n-t-a.reduce((d,u)=>d+u,0))/s.reduce((d,u)=>d+u,0);return s.forEach((d,u)=>{e.push({s:r+d*l/2,w:d*l/2,k:u}),r+=d*l+(a[u]||0)}),e};function X2(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=ta(mn(1,1,1),e,K2),[a,l]=mt.centre,[d,u]=mt.axis,h=mn(d,0,u),c=mn(-u,0,d),p=mn(0,1,0),i=(w,g,S)=>mn(a+d*w-u*g,S,l+u*w+d*g),m=1;for(let w of[-1,1])t(m++,i(On.s[0]+.035,w*pn.t,(pn.y[0]+pn.y[1])/2),i(On.s[1]-.04,w*pn.t,(pn.y[0]+pn.y[1])/2),p,(pn.y[1]-pn.y[0])/2,pn.w,{rows:14,r:.012,dark:(g,S)=>g>.02?.62:S*w>0?.8:.92});m=10;for(let{s:w,w:g,k:S}of xg()){let y=T=>er(S*7+T)-.5,f=On.top-On.thick/2+.004*y(1),E=On.t;t(m++,i(w+.006*y(2),-E+.02*y(3),f+.003*y(4)),i(w-.006*y(2),E+.02*y(5),f-.003*y(4)),h,g,On.thick/2,{rows:9,r:.009,dark:(T,M,k,A)=>Ws(k)>E-.014?.5:(Ws(A)>.5?.5:1)*(M>0?.55:1)*(1-.3*j2(0,$2(1,(Ws(k)-.25)/.05)))})}m=50;for(let w of[-1,1]){let g=w<0?.42:-.36,S=(Nn.y[0]+Nn.y[1])/2;for(let[y,f]of[[On.s[0]-.012,g-.004],[g+.004,On.s[1]+.012]]){let E=er(m*3)-.5;t(m++,i(y,w*Nn.t+.006*E,S),i(f,w*Nn.t-.006*E,S+.003*E),c,Nn.w,(Nn.y[1]-Nn.y[0])/2,{rows:16,r:.013,dark:(M,k)=>k>.01?.66:1});let T=Math.round((f-y)/.85);for(let M=0;M<T;M++)n(i(y+(f-y)*(M+.5)/T+.05*(er(m*5+M)-.5),w*Nn.t,Nn.y[1]-6e-4),p,m*9+M-450)}}m=60;for(let w of[-1,1])for(let g of[-1,1])t(m++,i(w*mt.end[0],g*mt.end[1],_l.foot),i(w*mt.end[0],g*mt.end[1],pn.y[0]+.004),h,_l.s,_l.t,{rows:6,r:.012,dark:(S,y,f)=>f>.52?.62:1});for(let w of[-1,1])t(m++,i(w*zo.s,-zo.t-.012*w,(zo.y[0]+zo.y[1])/2),i(w*zo.s,zo.t-.01*w,(zo.y[0]+zo.y[1])/2),h,zo.w,(zo.y[1]-zo.y[0])/2,{rows:9,r:.01,dark:(g,S,y)=>Ws(y)<.44?.52:1});let x=60;for(let w of[-1,1])for(let g of[-1,1])n(i(w*(zo.s+zo.w-4e-4),g*mt.middle,.078),h.clone().multiplyScalar(w),x++);m=Ll;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((w,g)=>t(m++,i(0,w*mt.middle,ur.foot),i(v[g][0],w*mt.middle+v[g][1],ur.top-.02*g),h,ur.r,ur.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,y,f)=>{let E=(ur.foot+ur.top)/2+f;return E<.42&&E>.1&&y*w<0?.74:1}}));let[z,b]=mt.mooring;t(m++,i(z,b,ur.foot),i(z-.004,b+.006,Pr.top),h,Pr.r,Pr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(w,g,S)=>{let y=(ur.foot+Pr.top)/2+S;return Ws(y-Pr.tie+.03)<.075?.66:1}});{let g=e?40:76,S=e?5:8,y=Pr.r*.985+.0135*.82,f=2.62,E=Math.atan2(.48-b,2.645-z),T=[],M=0,k=null,A=null;for(let L=0;L<=g;L++){let D=L/g,R=E-D*f*Rl,_=mn(z+g0(R)*(y+.004*Wn(D*40)),b+Wn(R)*(y+.004*Wn(D*40)),Pr.tie-.003-D*f*.0135*1.92+.004*Wn(R*2+1));T.push(_)}{let L=T[g],D=E-f*Rl,R=mn(g0(D),Wn(D),0),_=mn(Wn(D),-g0(D),0);for(let B=1;B<=10;B++){let P=B/10;T.push(L.clone().addScaledVector(R,.016*Wn(P*2.4)).addScaledVector(_,.04*Wn(P*1.6)).add(mn(0,0,-.19*P*(.45+.55*P))))}}let H=[];T.forEach((L,D)=>{let R=i(L.x,L.y,L.z),_=T[$2(D+1,T.length-1)],B=T[j2(D-1,0)],P=i(_.x,_.y,_.z).sub(i(B.x,B.y,B.z)).normalize(),W=mn(0,0,0);A=(A||p.clone()).addScaledVector(P,-(A||p).dot(P)).normalize(),W.crossVectors(P,A),k&&(M+=R.distanceTo(k)),k=R;let j=D===T.length-1,$=D>T.length-3?1.22:1;for(let ne=0;ne<S;ne++){let Q=ne/S*Rl,J=A.clone().multiplyScalar(g0(Q)).addScaledVector(W,Wn(Q));H.push(o(R.clone().addScaledVector(J,.0135*(j?.55:$)),J,[M,Q,0,Al],[.0135,.0135,1,D<g?.86:1]))}});for(let L=0;L+1<T.length;L++)for(let D=0;D<S;D++){let R=H[L*S+D],_=H[L*S+(D+1)%S],B=H[(L+1)*S+D],P=H[(L+1)*S+(D+1)%S];r.push(R,_,B,_,P,B)}let C=(T.length-1)*S;for(let L=1;L+1<S;L++)r.push(H[C],H[C+L+1],H[C+L])}return s()}var gg=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${K2-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Al-.5}&&id<${Al+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Ll-.5}&&id<${Ll+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Y2(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Af+oa+gg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function Z2(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,l=.31,d=a+l,u=0;for(let h=0;h<o.count;h++){let c=o.getY(h)*s[5]+s[13];if(c>d||c<a-.002)continue;let p=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],i=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],m=a-t(p,i)+.045;if(!(m<=0||m>.61)){if(o.setY(h,o.getY(h)-m*(d-c)/(l*s[5])),r){let x=r.getX(h),v=r.getY(h)/(1+m/l),z=r.getZ(h),b=1/Math.max(1e-4,Math.sqrt(x*x+v*v+z*z));r.setXYZ(h,x*b,v*b,z*b)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Q2(e,t,n,o,r,s){let a=e.position,l=e._root3q,d=o.elements,u=a.array,h=l.array;if(!(u instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,p=a.offset||0,i=n.x/32767,m=n.y/32767,x=n.z/32767,v=d[0]/32767,z=d[5]/32767,b=d[10]/32767,w=r<=2.04?[2.04]:[1,4,8];function g(S,y,f,E,T,M,k){for(let A=S;A<y;A++){let H=t[A],C=t[A+1];if(H===C)continue;let L=h[H*4+3]*(8/32767);if(!L)continue;let D=d[12]+h[H*4]*v,R=d[13]+h[H*4+1]*z,_=d[14]+h[H*4+2]*b,B=(h[4*H]+32768>>11)*32+(h[4*H+2]+32768>>11),P=f[B];if(!P){P=new Float64Array(2+w.length*4);for(let te=0;te<P.length;te+=2)P[te]=1/0,P[te+1]=-1/0;f[B]=P,P.number=E.push(P)-1}k[A-S]=P.number,T[0]=Math.min(T[0],D),T[2]=Math.min(T[2],_),M[0]=Math.max(M[0],D),M[2]=Math.max(M[2],_);let W=0,j=0,$=0,ne=0,Q=0,J=0;for(let te=H*c+p,re=C*c+p;te<re;te+=c){let Y=u[te],U=u[te+2];W=Math.min(W,Y),j=Math.max(j,Y),$=Math.min($,U),ne=Math.max(ne,U);let q=u[te+1];Q=Math.min(Q,q),J=Math.max(J,q)}let ae=m*Math.min(1,L);P[0]=Math.min(P[0],R+Q*ae),P[1]=Math.max(P[1],R+J*ae);for(let te=0;te<w.length;te++){let re=Math.min(L,w[te]),Y=2+te*4;P[Y]=Math.min(P[Y],D+W*i*re),P[Y+1]=Math.max(P[Y+1],D+j*i*re),P[Y+2]=Math.min(P[Y+2],_+$*x*re),P[Y+3]=Math.max(P[Y+3],_+ne*x*re)}}}return(S,y)=>{let f=[],E=w.map(()=>[]),T=[1/0,0,1/0],M=[-1/0,0,-1/0],k=new Uint16Array(y-S);g(S,y,[],f,T,M,k);for(let A of f)for(let H=0;H<w.length;H++){let C=new et,L=2+H*4;C.min.set(A[L]-.39,A[0]-.19,A[L+2]-.39),C.max.set(A[L+1]+.39,A[1]+.02,A[L+3]+.39),E[H].push(C)}return{min:T,max:M,groups:E,knobs:s,tileOf:k}}}var J2={path_shale:.08,path_grass:.07,rod_fittings:.08},Ns=[],Fa=new ao;function ep(e){return Ns.length=0,e.traverse(t=>{t.isMesh&&(J2[t.name]||t.userData.within)&&Ns.push(t)}),Ns}function Dl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Fa.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Fa.center.x-t.x,Fa.center.z-t.z)-Fa.radius>e.userData.within:Fa.center.distanceTo(t)-Fa.radius>J2[e.name]*n}function tp(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,l=()=>null){let d=new _e,u=new Yt,h=[],c=new _e,p=new Yt,i=new Z,m=new Be,x=0,v=[];function z(E,T,M,k){let A=v[x-1]||={at:new _e().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return T&&A.look&&A.at.equals(E)&&A.block===M&&A.bank===k&&(!M||M.solid)||(A.n++,A.at.copy(E),A.look=T,A.block=M,A.bank=k),A.n}let b=ki(new _e);function w(){for(;h.length;)h.pop().isolaOccluded=!1}function g(E,T=!1){if(s)for(let M of s.bodies)M.mesh.isolaRanges=!T&&E>0&&M.shown?.[E-1]||null;for(let M of t)M.mesh.isolaRanges=E>0&&M.runs?.[E-1]?.live?M.runs[E-1]:null}let S=e.onBeforeRender,y=e.onAfterShadows,f=e.onAfterRender;return e.onBeforeRender=function(E,T,M){S.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&M.isPerspectiveCamera&&!M.isArrayCamera;k&&u.setFromProjectionMatrix(d.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let A=k&&n.houseHides!==!1?o(M):null,H=k&&n.bankHides!==!1?l(M):null,C=H?A?{hides:_=>H.hides(_)||A.hides(_)}:H:A,L=k&&s?a(M):null,D=z(d,k,A,H);for(let _ of t){let{mesh:B,c:P,width:W}=_;if(!P.cells)continue;let j=(_.runs||=[])[x-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(j.live=!n.lodRangeOff,!j.live||!B.visible||B.isolaOccluded)continue;let $=P.cells.groups[W];(j.sight!==D||j.boxes!==$||j.culled!==B.frustumCulled||!cu(j.pass,_.pass))&&(lu(_,$,k&&B.frustumCulled?u:null,B.frustumCulled?C:null,j),j.sight=D,j.boxes=$,j.culled=B.frustumCulled,j.pass=_.pass),!j.count&&k&&B.frustumCulled&&(B.isolaOccluded=!0,h.push(B))}let R=null;if(s)for(let _ of s.bodies){let{mesh:B}=_,P=_.shown||=[];k&&_.frame&&_.frame!==R&&(R=_.frame,p.setFromProjectionMatrix(c.copy(_.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(i.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_.frame),i.grain=uu.px/(.5*M.projectionMatrix.elements[5]*E.getDrawingBufferSize(m).y)):i.grain=0),k&&B.userData.early&&B.visible&&B.onBeforeRender(E,T,M);let W=k&&n.bodyRuns!==!1&&B.visible&&!B.isolaOccluded?s.pass(_,x-1,_.frame?p:u,_.indoors?L:_.house&&A?.solid?n.houseSelf===!1?null:A.self||null:A,_.frame?i:null,L||A&&!A.solid?0:D):null;P[x-1]=W,W&&!W.count&&(B.isolaOccluded=!0,h.push(B))}if(k&&Ns.length&&E?.getDrawingBufferSize&&n.faint!==!1){i.setFromMatrixPosition(M.matrixWorld);let _=.5*Math.abs(M.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(m).y);for(let B of Ns)B.visible&&!B.isolaOccluded&&Dl(B,i,_)&&(B.isolaOccluded=!0,h.push(B))}if(A?.solid)for(let{mesh:_,drift:B}of r())_.visible&&!_.isolaOccluded&&_.geometry.boundingBox&&A.hides(b.local(_,B))&&(_.isolaOccluded=!0,h.push(_));g(x,!0)},e.onAfterShadows=function(){w(),g(x),y&&y.apply(this,arguments)},e.onAfterRender=function(){f&&f.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{w(),x=0,g(0)}}var yg=e=>e!==0&&(e&1)===0,op=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,np=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function rp(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/s.y);return a}function ap(e,t,n,o,r){let s=1/0,a=-1/0;for(let d=t;d<t+n;d++){let u=e.getY(d);u<s&&(s=u),u>a&&(a=u)}let l=o+s*r;return l>.03&&l<1&&(a-s)*r>.02?l+.02:0}function sp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let l=t;l<t+n;l++){let d=e.getY(l);d<s&&(s=d),d>a&&(a=d)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let l=t;l<t+n;l++)e.setY(l,e.getY(l)+o/r);return o}function ip(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,l=s-6,d=s-3,u=0,h=0;for(let p=0;p<3;p++){let i=e[s+p]+e[a+p]-e[l+p]-e[d+p],m=e[a+p]-e[s+p];u+=i*i/4,h+=m*m}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let p=0;p<3;p++){let i=(e[s+p]+e[a+p])/2,m=i+c*(i-(e[l+p]+e[d+p])/2),x=.03*(e[a+p]-e[s+p]);e[s+p]=o(m-x),e[a+p]=o(m+x)}}}var wg=.27,bg=.23,Hl=.22;function cp(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!yg(t[a*4+3])){a++;continue}let l=a*3;a+=8;let d=0,u=0,h=!1,c=0,p=0,i=0,m=0,x=0,v=0;for(let S=0;S<4;S++){let y=l+S*6,f=e[y+3]-e[y],E=e[y+4]-e[y+1],T=e[y+5]-e[y+2],M=(e[y]+e[y+3])/2,k=(e[y+1]+e[y+4])/2,A=(e[y+2]+e[y+5])/2;s[S]=Math.sqrt(f*f+E*E+T*T),s[S]>u&&(u=s[S]),S&&(d+=Math.sqrt((M-m)**2+(k-x)**2+(A-v)**2),f*c+E*p+T*i<0&&(h=!0)),c=f,p=E,i=T,m=M,x=k,v=A}if(!d||!h&&u<=wg*d&&s[3]<=Hl*1.6*u)continue;r++;let z=Math.min(1,bg*d/u),b=0,w=0,g=0;for(let S=0;S<4;S++){let y=l+S*6,f=(e[y+3]-e[y])*b+(e[y+4]-e[y+1])*w+(e[y+5]-e[y+2])*g<0?-1:1,E=f*.5*z*(S===3&&s[3]>Hl*u?Hl*u/s[3]:1);for(let T=0;T<3;T++){let M=(e[y+T]+e[y+T+3])/2,k=E*(e[y+T+3]-e[y+T]);e[y+T]=Math.round(M-k),e[y+T+3]=Math.round(M+k)}b=e[y+3]-e[y],w=e[y+4]-e[y+1],g=e[y+5]-e[y+2]}}return r}async function lp(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let d=e.getX(l);r[l+1]=r[l]+d,s[l]=Math.round(t.getX(l)*65535),(!n||s[l]<32768||s[l]===65535)&&(a+=d)}return{fileStart:r,bph:s,capacity:a}}async function fp(e,t,n,o,r=!1){let s=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!l?.normalized||s.itemSize!==3||a.itemSize!==3||l.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||l.isInterleavedBufferAttribute||s.count!==a.count||s.count!==l.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=s.array,u=a.array,h=l.array,c=t.length-1,p=t[c],i=r||p===s.count,m=i?d:new Int16Array(3*p),x=i?u:new Uint8Array(4*p);function v(z,b){let w=3*t[z],g=4*t[z];for(let S=z;S<b;S++){let y=4*t[S+1];for(let f=4*n[S];g<y;f+=4)m[w++]=d[f],m[w++]=d[f+1],m[w++]=d[f+2],x[g++]=u[f],x[g++]=u[f+1],x[g++]=u[f+2],x[g++]=h[f]}}for(let z=0;z<c;z+=8192)z&&await o(),v(z,Math.min(z+8192,c));return{position:new we(m.subarray(0,3*p),3,!0),paint(z,b,w){let g=new af(x.subarray(4*b,4*w),4);z.setAttribute("color",new Za(g,3,0,!0)),z.setAttribute("_height4",new Za(g,1,3,!0))}}}var Sg=2.823529411764706,Mg=2,Eg=130,Bl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function up(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:l,phase:d,pos:u,hf:h,col:c}=e,p=new Uint32Array(r+1),i=new Map,m=new Map;for(let S=0;S<r;S++)p[S+1]=p[S]+s[S];let x=S=>a[S]*16+s[S],v=(S,y)=>(S+512)*1024+y+512,z=S=>[l[S*3]*1,l[S*3+2]*.68];for(let S=0;S<r;S++)if(d[S]<t){let[y,f]=z(S),E=v(Math.floor(y/256),Math.floor(f/256)),T=i.get(E);T||i.set(E,T=[]),T.push(S),T=m.get(x(S)),T||m.set(x(S),T=[]),T.push(S)}let b=new Float32Array(r);for(let S=0;S<r;S++)if(d[S]<t){let y=255;for(let f=p[S];f<p[S+1];f++)y=Math.min(y,h[f*4]);b[S]=y*Sg}let w=(S,y,f)=>{let E=l[S*3+1]*.033,T=Math.floor(y/256),M=Math.floor(f/256),k=0,A=0;for(let H=T-1;H<=T+1;H++)for(let C=M-1;C<=M+1;C++)for(let L of i.get(v(H,C))||[]){if(b[L]>600)continue;let D=l[L*3]*1-y,R=l[L*3+2]*.68-f,_=1/(D*D+R*R+900);k+=_*(l[L*3+1]*.033-b[L]),A+=_}return A?E-k/A:0},g=0;for(let S=0;S<r;S++){if(d[S]<t||d[S]>=o)continue;let[y,f]=z(S),E=Bl(n+S),T=Bl(n+S+1540483477),M=E*6.283185307179586,k=380+380*T,A=y+k*Math.cos(M),H=f+k*Math.sin(M),C=x(S),L=-1,D=1/0,R=Math.floor(A/256),_=Math.floor(H/256),B=w(S,y,f);if(B>Eg)continue;for(let J=0;J<=3&&(J-1)*256<D;J++)for(let ae=R-J;ae<=R+J;ae++)for(let te=_-J;te<=_+J;te++)if(Math.max(Math.abs(ae-R),Math.abs(te-_))===J)for(let re of i.get(v(ae,te))||[]){if(x(re)!==C)continue;let Y=Math.hypot(l[re*3]*1-A,l[re*3+2]*.68-H)+Mg*Math.abs(b[re]-B);Y<D&&(D=Y,L=re)}if(L<0){let J=m.get(C);if(!J)continue;L=J[Math.floor(T*J.length)]}let P=(Bl(n+S+461845907)-.5)*.9,W=Math.cos(P),j=Math.sin(P),$=p[S]*4,ne=p[L]*4,Q=s[S]*4;for(let J=0;J<Q;J+=4){let ae=u[ne+J],te=u[ne+J+2];u[$+J]=Math.round(W*ae+j*te),u[$+J+1]=u[ne+J+1],u[$+J+2]=Math.round(W*te-j*ae),h[$+J]=h[ne+J],c[$+J]=c[ne+J],c[$+J+1]=c[ne+J+1],c[$+J+2]=c[ne+J+2]}g++}return g}var Wl="ISOLA_meadow_codec",zg=843271497,Pl=11,y0=1<<Pl,dp=1<<23,w0=64,Fl=w0+88,Tg=0,kg=1,Rg=11,_g=12,Ag=13,Lg=14,Dg=24,vp=32,xp=vp+128,gp=xp+64,yp=gp+48,mp=yp+8;var pp=e=>e>>>1^-(e&1),Hg=255/720,wp=8192,z0=32768,Bg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function b0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function M0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function S0(e,t,n,o,r){let s=M0(e,t,n,r),a=n-.5-s*o,l=n+.5-s*o,d=a>e[t]?a:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=l,!1)}var Cg=(e,t)=>e>>t&1&&e>>t+1===0;function Cl(e,t,n,o,r,s,a){let l=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(Cg(a,u))continue;if(!d){b0(l,0,e[(t+u)*4+o]),d=!0;continue}let h=e[(t+u)*4+o],c=M0(l,0,h,s),p=Math.round(c*r+l[0]),i=Math.round(c*r+l[1]);if(h!==p&&(h!==i||i===p)||!S0(l,0,h,r,s))return 0}return 1}function Pg(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function Fg(e,t,n,o){let{nb:r,cnt:s,pat:a,root:l}=n,d=0,u=0,h=0;for(let p=0;p<r;p++){if(o.upTo&&n.phase[p]>=o.upTo)continue;let i=s[p]=e.res(Tg,8,s[p]);a[p]=e.res(kg+(i<9?i:9),0,a[p]),d=l[p*3]=e.res(Rg,d,l[p*3]),u=l[p*3+1]=e.res(_g,u,l[p*3+1]),h=l[p*3+2]=e.res(Ag,h,l[p*3+2])}let c=new Uint32Array(r+1);for(let p=0;p<r;p++)c[p+1]=c[p]+s[p];hp(e,n,o,c,!0),t&&hp(t,n,o,c,!1)}function hp(e,t,n,o,r){let{nb:s,cnt:a,pat:l,phase:d,pos:u,hf:h,col:c}=t,p=e.enc,i=n.w,m=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],z=v.map(M=>1/M),b=new Float64Array(24),w=new Float64Array(32),g=new Float64Array(6),S=new Float64Array(3),y=[];for(let M of Object.keys(i)){let k=new Float64Array(256);i[M].forEach((A,H)=>{A&&A.forEach((C,L)=>C.forEach((D,R)=>{k[(H*4+L)*8+R]=D}))}),y[M]=k}let f=128,E=128,T=128;for(let M=0;M<s;M++){if(d[M]<wp!==r)continue;let k=o[M],A=a[M],H=l[M],C=H===0&&A===8?0:1,L=y[H],D=m[H],R=e.res(Lg+(A<9?A:9),3,p?Pg(h,k,A):0),_=e.res(Dg+C,5,p?Cl(u,k,A,0,v[0],z[0],R)|Cl(u,k,A,1,v[1],z[1],R)<<1|Cl(u,k,A,2,v[2],z[2],R)<<2:0),B=0,P=0,W=0,j=!1;for(let Q=0;Q<A;Q++){let J=(k+Q)*4,ae=R>>Q&1,te=ae&&R>>Q+1===0,re=vp+(C*8+(Q<7?Q:7))*8;if(te)u[J]=e.res(re+6,-B,u[J]),u[J+2]=e.res(re+6,-W,u[J+2]),u[J+1]=e.res(re+6,-P,u[J+1]);else{if(Q===0)S[0]=0,S[1]=0,S[2]=0;else if(L){let N=b[0],O=b[1],V=b[2],I=Q*32;for(let F=1;F<Q;F++){let X=w[F*4],oe=w[F*4+1],ie=w[F*4+2],ce=L[I+F-1],ge=L[I+8+F-1];N+=ce*X-ge*ie,V+=ce*ie+ge*X,O+=L[I+16+F-1]*oe+L[I+24+F-1]*w[F*4+3]}S[0]=N,S[1]=O,S[2]=V}else S[0]=b[(Q-1)*3],S[1]=b[(Q-1)*3+1],S[2]=b[(Q-1)*3+2];for(let N=0;N<3;N++){let O=J+N;if(j&&_>>N&1){let V=v[N],I=e.res(re+3+N,M0(g,N*2,S[N],z[N]),p?M0(g,N*2,u[O],z[N]):0),F=I*V+g[N*2],X=I*V+g[N*2+1],oe=Math.round(F),ie=Math.round(X);if(oe===ie)u[O]=oe;else{let ce=(oe+.5-F)/(X-F),ge=ce<0?0:ce>=1?7:Math.floor(ce*8);u[O]=oe+e.res(yp+ge,0,u[O]-oe)}}else u[O]=e.res(re+N,Math.round(S[N]),u[O])}}let Y=u[J],U=u[J+1],q=u[J+2];if(b[Q*3]=Y,b[Q*3+1]=U,b[Q*3+2]=q,Q){let N=Y-b[0],O=q-b[2];w[Q*4]=N,w[Q*4+1]=U-b[1],w[Q*4+2]=O,w[Q*4+3]=Math.sqrt(N*N+O*O)}ae&&(B+=Y,P+=U,W+=q),!te&&(j?(_&1&&S0(g,0,Y,v[0],z[0]),_&2&&S0(g,2,U,v[1],z[1]),_&4&&S0(g,4,q,v[2],z[2])):(b0(g,0,Y),b0(g,2,U),b0(g,4,q),j=!0))}let $=-1;for(let Q=0;Q<A;Q++){let J=(k+Q)*4,ae=R>>Q&1,te=xp+(C*8+(Q<7?Q:7))*4,re;if(ae&&$>=0)re=e.res(te,$,h[J]);else{let Y=-1,U=-1;for(let N=Q-1;N>=0;N--){let O=h[(k+N)*4];if(O>0&&O<255){Y=N;break}U<0&&(U=N)}let q=Y>=0?1:2;if(Y<0&&(Y=U),Y>=0){let N=Math.round(h[(k+Y)*4]+Hg*(b[Q*3+1]-b[Y*3+1]));N=N<0?0:N>255?255:N,re=e.res(te+q,N,h[J])}else re=e.res(te+3,0,h[J])}h[J]=re,ae&&$<0&&($=re)}let ne=k*4;for(let Q=0;Q<A;Q++){let J=(k+Q)*4,ae=C*8+(Q<7?Q:7),te=gp+ae*3,re=D&&D[Q],Y,U,q;if(Q===0)Y=E,U=f,q=T;else if(re){let X=c[ne],oe=c[ne+1],ie=c[ne+2],ce=re[0],ge=re[1],ee=re[2];U=X+ce[Q-1],Y=oe+ge[Q-1],q=ie+ee[Q-1];for(let le=1;le<Q;le++){let ve=ne+le*4;U+=ce[le-1]*(c[ve]-X),Y+=ge[le-1]*(c[ve+1]-oe),q+=ee[le-1]*(c[ve+2]-ie)}}else U=c[J-4],Y=c[J-3],q=c[J-2];let N=e.res(te+1,Math.round(Y),c[J+1]),O=N-Y,V=x[ae],I=e.res(te,Math.round(U+V[0]*O),c[J]),F=e.res(te+2,Math.round(q+V[1]*O),c[J+2]);c[J]=I,c[J+1]=N,c[J+2]=F,Q===0&&(f=I,E=N,T=F)}}}function bp(e){let t=0,n=()=>{let a=0,l=0,d;do d=e[t++],a+=(d&127)*2**l,l+=7;while(d&128);return a},o=new Uint32Array(mp*Fl),r=new Uint8Array(mp*y0),s=n();for(let a=0;a<s;a++){let l=n(),d=n(),u=0,h=0;for(let c=0;c<d;c++){u+=n();let p=n();o[l*Fl+u]=p|h<<16,r.fill(u,l*y0+h,l*y0+h+p),h+=p}}return{fc:o,lut:r}}var E0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&y0-1,s=this.lut[t<<Pl|r],a=this.fc[t*Fl+s];if(o=(a&65535)*(o>>>Pl)+r-(a>>>16),o<dp){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<dp)}if(this.x=o,s<w0)return n+pp(s);let l=s-w0,d=l>>2;return n+pp(((4|l&3)<<d|this.raw(d))+w0-4)}};function Sp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==zg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Wg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Mp(e,t,n,o,r,s=!1){let a=Wg(n.nb,n.nv);for(let l=0;l<n.nb;l++)a.phase[l]=Bg(n.b0+l);return Fg(new E0(e,o.rans,o.bits),r?new E0(e,r.rans,r.bits):null,a,t),s&&!r&&up(a,wp,n.b0,s===!0?65536:s),Ng(a)}var Ep={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Ng(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function Nl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},l=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:l}}function Ol(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function zp({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:l,footprint:d,half:u,maxWidth:h,knobs:c,rootQuant:p,windify:i,breathe:m,expanded:x}){let v=e.geometry,z=o.geometry||o.children[0]?.geometry,b=v.userData||{};Ot({type:"stage",stage:"expanding"});let w=b.patterns||[],g={root:z.attributes.position,col:z.attributes.color||null,ph:z.attributes._phase,cnt:z.attributes._count,pat:z.attributes._pattern},S=!!v.attributes.color,y=g.root.count,f=v.attributes.position.count,E=performance.now();o.updateWorldMatrix(!0,!1);let T=(o.geometry?o:o.children[0]).matrixWorld,M=new Z,k=Uint16Array.from({length:y},(ee,le)=>g.pat.getX(le)),A=w.map(ee=>ee.join()===Ti),H=w.map(ee=>ee.length/3),C=w.map(ee=>ee.join()===Ti?nu:ee),L=Qf(v,e.scale,s,l,d),D=u,{fileStart:R,bph:_,capacity:B}=await lp(g.cnt,g.ph,D,m),P=new Int16Array(B*4),W=S?null:new Uint8Array(B*3),j=new Uint16Array(B),$=0,ne=w.map(ee=>np(Math.max(...ee)+1,ee,Ti)),Q=[],J=[],ae=new Uint32Array(y+1),te=new Float32Array(y*3);for(let ee=0;ee<y;ee++){(ee&16383)===0&&ee&&await m({type:"stage",stage:"expanding",frac:.6*ee/y});let le=Math.round(g.root.getX(ee)*32767),ve=Math.round(g.root.getY(ee)*32767),ue=Math.round(g.root.getZ(ee)*32767);M.set(le,ve,ue).divideScalar(32767).applyMatrix4(T),te[ee*3]=M.x,te[ee*3+1]=M.y,te[ee*3+2]=M.z;let xe=R[ee+1]-R[ee],pe=_[ee];if(ae[ee]=$,_[ee]=pe===65535?0:pe,D&&_[ee]>=z0)continue;let Ee=L(M.x,M.y,M.z,R[ee],xe,_[ee]/65535),Me=Ee?xe:D?0:xe&1;if(!Me)continue;let Le=Ee?Yf(M.x,M.y,M.z,s,a,v.attributes.position,R[ee],e.scale):0;Ee&&!ne[k[ee]]&&(Le-=ap(v.attributes.position,R[ee],xe,M.y+Le-a(M.x,M.z),e.scale.y)),Ee&&ne[k[ee]]&&(Q.push($),J.push(xe),rp(v.attributes.position,R[ee],xe,M.y,a(M.x,M.z),e.scale)),Ee&&(Le-=sp(v.attributes.position,R[ee],xe,M.y+Le-a(M.x,M.z),e.scale.y));let Ne=ve+Math.round(Le*(32767/T.elements[5])),nt=op(Ee,xe===8&&A[k[ee]]);for(let ft=0;ft<Me;ft++){let bt=($+ft)*4;P[bt]=le,P[bt+1]=Ne,P[bt+2]=ue,P[bt+3]=nt,j[$+ft]=pe}if(W){let ft=Math.round(g.col.getX(ee)*255),bt=Math.round(g.col.getY(ee)*255),ye=Math.round(g.col.getZ(ee)*255);for(let We=0;We<Me;We++)W[($+We)*3]=ft,W[($+We)*3+1]=bt,W[($+We)*3+2]=ye}$+=Me}ae[y]=$,R[y]!==f&&console.warn("meadow repack: vertex count mismatch",R[y],f);let re=ee=>ae[ee+1]>ae[ee]&&P[ae[ee]*4+3]!==0;{let ee=new Z,le=new Ut,ve=new Z;T.decompose(ee,le,ve),Math.abs(le.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),p.c.value.copy(ee),p.h.value.copy(ve)}v.attributes._height&&!v.attributes._height4&&(v.setAttribute("_height4",v.attributes._height),v.deleteAttribute("_height"));let Y={},U=ee=>{let le=ee.isInterleavedBufferAttribute?ee.data.array:ee.array,ve=ee.itemSize,ue=ee.isInterleavedBufferAttribute?ee.data.stride:ve,xe=ee.isInterleavedBufferAttribute?ee.offset:0,pe=new le.constructor($*ve);for(let Ee=0;Ee<y;Ee++){let Me=ae[Ee+1]-ae[Ee];if(!Me)continue;let Le=ae[Ee]*ve,Ne=R[Ee]*ue+xe;for(let nt=0;nt<Me;nt++,Le+=ve,Ne+=ue)for(let ft=0;ft<ve;ft++)pe[Le+ft]=le[Ne+ft]}return new we(pe,ve,ee.normalized)},q=await fp(v.attributes,ae,R,m,!D);if(q){Y.position=q.position,ip(q.position.array,Q,J);for(let ee=0;ee<y;ee+=32768)cp(q.position.array,P,ae[ee],ae[Math.min(y,ee+32768)]),await m()}else for(let[ee,le]of Object.entries(v.attributes))Y[ee]=$<f?U(le):le;D&&await m(),Y._root3q=new we(P.subarray(0,$*4),4,!0),Y._phase=new we(j.subarray(0,$),1,!0),W&&(Y.color=new we(W.subarray(0,$*3),3,!0));let N=(ee,le,ve)=>ee.isInterleavedBufferAttribute?new Za(ee.data,ee.itemSize,ee.offset+le*ee.data.stride,ee.normalized):new we(ee.array.subarray(le*ee.itemSize,ve*ee.itemSize),ee.itemSize,ee.normalized),O=z.userData||{},V=Q2(Y,ae,e.scale,T,h,c),I=O.bladeChunks&&O.bladeChunks.length?O.bladeChunks:[{bladeStart:0,bladeCount:y}],F=(ee,le)=>M.set(ee[le],ee[le+1],ee[le+2]).divideScalar(32767).applyMatrix4(T).toArray().map(Math.fround),X=(ee,le,ve)=>{if(!ee.runs)return oe(le,ve);let ue=Math.ceil(ee.bladeCount/4),xe=ee.runs.slice(Math.floor((le-ee.bladeStart)/ue),Math.ceil((ve-ee.bladeStart)/ue)),pe=xe.map(Me=>F(Me,0)),Ee=xe.map(Me=>F(Me,3));return{min:[0,1,2].map(Me=>Math.min(...pe.map(Le=>Le[Me]))),max:[0,1,2].map(Me=>Math.max(...Ee.map(Le=>Le[Me])))}};function oe(ee,le){let ve=1/0,ue=1/0,xe=1/0,pe=-1/0,Ee=-1/0,Me=-1/0;for(let Le=ee*3;Le<le*3;Le+=3){let Ne=te[Le],nt=te[Le+1],ft=te[Le+2];ve=Math.min(ve,Ne),ue=Math.min(ue,nt),xe=Math.min(xe,ft),pe=Math.max(pe,Ne),Ee=Math.max(Ee,nt),Me=Math.max(Me,ft)}return{min:[ve,ue,xe],max:[pe,Ee,Me]}}let ie=[];for(let ee=0;ee<I.length;ee++){let le=I[ee],ve=le.bladeStart+le.bladeCount,{min:ue,max:xe}=X(le,le.bladeStart,ve),pe=le.max?[0,1,2].map(Ne=>Math.max(le.max[Ne]-xe[Ne],ue[Ne]-le.min[Ne],0)):[1,1,1],Ee=Math.ceil(le.bladeCount/4),Me=D?ae:R,Le=le.bladeStart;for(;Le<ve;){let Ne=Le,nt=0;for(;Ne<ve&&Ne-Le<Ee;){let G=Me[Ne+1]-Me[Ne];if(nt+G>65535)break;nt+=G,Ne++}Ne===Le&&(Ne=Le+1);let ft=1048576,bt=V(Le,Ne),{tileOf:ye}=bt,We=new Float64Array(Ne-Le),Ue=0,Rt=0,rt=0;for(let G=Le;G<Ne;G++)re(G)&&(We[Ue++]=(ye[G-Le]*65536+_[G])*ft+(G-Le),Rt+=H[k[G]]||0,rt+=C[k[G]]?.length||0);We.subarray(0,Ue).sort();let St=new Uint16Array(Rt*3+rt),Mt=new Float32Array(Ue),_t=new Uint32Array(Ue),$e=new Uint32Array(Ue),Ct=Rt*3,At=ae[Le],Pt=ae[Ne],Dt=0,Ht=0,_o=Ct;bt.first=new Uint32Array(bt.groups[0].length+1).fill(Ue),delete bt.tileOf;for(let G=0;G<Ue;G++){let K=Le+We[G]%ft,se=_[K];for(;Ht<=ye[K-Le];)bt.first[Ht++]=G;let de=w[k[K]],me=ae[K]-At;for(let De=0;De<de.length;De++)St[Dt++]=me+de[De];Mt[G]=Math.fround(se/65535),_t[G]=Dt;let Re=C[k[K]];for(let De=0;De<Re.length;De++)St[_o++]=me+Re[De];$e[G]=_o}let{min:Jo,max:Co}=X(le,Le,Ne);for(let G=0;G<3;G++)Jo[G]-=pe[G],Co[G]+=pe[G];ie.push({vA:At,vB:Pt,index:St,min:Jo,max:Co,lodR1:Mt,lodEnd:_t,slimEnd:$e,whole:Ct,cells:bt}),Le=Ne}await m({type:"stage",stage:"expanding",frac:.6+.4*(ee+1)/I.length})}o.removeFromParent(),z.dispose(),x(),console.info(`meadow repack: ${y} blades, ${$+" of "+f+(D?" verts (phone: half the blades)":" verts")}, ${w.length} patterns, ${ie.length} sub-chunks (uint16) expanded in ${(performance.now()-E).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let ce=new Z;e.matrixWorld.decompose(new Z,new Ut,ce),t.vertexColors=!0,t.needsUpdate=!0,i(t,"blade",!0,ce.toArray(),!0,!0,!0);let ge=[];ie.forEach((ee,le)=>{let ve=new Ve;for(let[pe,Ee]of Object.entries(Y))ve.setAttribute(pe,N(Ee,ee.vA,ee.vB));q&&q.paint(ve,ee.vA,ee.vB),ve.setIndex(new we(ee.index,1)),ee.index=null;let ue=new et;ue.min.set(...ee.min).divide(e.scale),ue.max.set(...ee.max).divide(e.scale),ve.boundingBox=ue,ve.boundingSphere=ue.getBoundingSphere(new ao),ve.userData=v.userData;let xe;le===0?(xe=e,e.geometry=ve):(xe=new Ae(ve,e.material),xe.name=e.name+"_c"+le,xe.userData=e.userData,xe.castShadow=e.castShadow,xe.receiveShadow=e.receiveShadow,e.parent.add(xe),xe.position.copy(e.position),xe.quaternion.copy(e.quaternion),xe.scale.copy(e.scale),r.push(xe)),ge.push(xe),zn.push({mesh:xe,c:ee})}),v.dispose(),console.info(`blades: ${ge.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Os=-3.52,Tp=.812,T0=.28,Og=.015,{abs:Ig,floor:kp,max:qg,min:Rp,round:_p}=Math;function Gg(e){let t=lt.x[0]+.12,n=lt.x[1]-.12,o=Rp(Os-lt.z[0],lt.z[1]-Os)-.12,r=_p((n-t)/T0),s=_p((o-.06)/T0),a=new Z,l=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,c]of e)for(let p=0;p<h.count;p++){a.fromBufferAttribute(h,p).applyMatrix4(c);let i=Ig(a.z-Os),m=kp((a.x-t)/T0),x=kp((i-.06)/T0),v=a.y+Tp*i,z=u[a.z>Os?1:0];for(let b of[m,m+1])for(let w of[x,x+1])b>=0&&b<=r&&w>=0&&w<=s&&(z[w*(r+1)+b]=Rp(z[w*(r+1)+b],v))}return u.forEach((h,c)=>{let p=l.length/3,i=0;for(let m of h)m<1/0&&(i=qg(i,m));if(i)for(let m=0;m<=s;m++)for(let x=0;x<=r;x++){let v=h[m*(r+1)+x],z=.06+(o-.06)*m/s;if(l.push(t+(n-t)*x/r,(v<1/0?v:i-.25)-Tp*z-Og,Os+(c?z:-z)),x&&m){let b=p+m*(r+1)+x;d.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:l,index:d}}function Ap(e,t,n){let o=new _e().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let h=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:a}=Gg(r);if(!a.length)return null;let l=new Ve;l.setAttribute("position",new Ge(s,3)),l.setAttribute("normal",new Ge(s.map((u,h)=>h%3===1?1:0),3)),l.setIndex(a);let d=new Ae(l,new gt({color:3809557,side:je}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Vg=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),Il=128,Bp=2400,Lp=2;function Ug(e,t=Bp){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var $g=new _e;function Dp(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?$g.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,h=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,c=[];for(let p=0;p<a;p+=Il*3){let i=new et,{min:m,max:x}=i;for(let v=p,z=Math.min(a,p+Il*3);v<z;v++){let b=(t?t[v]:v)*d+u,w=l[b]*h,g=l[b+1]*h,S=l[b+2]*h,y=s[0]*w+s[4]*g+s[8]*S+s[12],f=s[1]*w+s[5]*g+s[9]*S+s[13],E=s[2]*w+s[6]*g+s[10]*S+s[14];y<m.x&&(m.x=y),y>x.x&&(x.x=y),f<m.y&&(m.y=f),f>x.y&&(x.y=f),E<m.z&&(m.z=E),E>x.z&&(x.z=E)}c.push(i.expandByScalar(n))}return c}function Cp(){let e=[],t=new WeakSet,n=[],o={};function r(c,p=.02,i=!1){if(t.has(c)||!Ug(c,i||c.userData.houseWarp?1:Bp))return null;t.add(c),c.updateWorldMatrix(!0,!1);let m=c.geometry,x=new Map,v=c.matrixWorld.clone(),z=i?.isMatrix4?n.find(w=>w.equals(i))||n[n.push(i.clone())-1]:null;for(let w of new Set([m.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(w===void 0||w&&!w.array)continue;let g=Dp(c,w?w.array:null,p,void 0,z),S=new et;for(let y of g)S.union(y),z&&(y.room=!0,y.slack=Math.max(0,p-.02));x.set(w||o,{boxes:g,all:S,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:m.attributes.position.count})}let b={mesh:c,g:m,at:v,levels:x,runs:[],stray:p,indoors:!!i,frame:z,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Zr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...x.values()].map(w=>w.boxes.length))};return e.push(b),b}function s(c,p=null){let i=e.find(z=>z.mesh===c),m=c.userData.lod,x=c.geometry.attributes.position;if(!i||!m||!i.at.equals(c.matrixWorld))return;let v=p?{array:p,itemSize:3,count:p.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let z of[m.near,m.far,...(m.fine||[]).map(b=>b.index)])if(z?.array&&!i.levels.has(z)){let b=Dp(c,z.array,i.stray,v,i.frame),w=new et;for(let g of b)w.union(g),i.frame&&(g.room=!0,g.slack=Math.max(0,i.stray-.02));i.levels.set(z,{boxes:b,all:w,bytes:z.array.BYTES_PER_ELEMENT,count:z.count}),b.length>i.most&&(i.most=b.length,i.runs.length=0)}}}function a(c,p,{whole:i,ranges:m,boxes:x,levels:v},z){let b=e.find(S=>S.mesh===c);if(!b||!b.frame||b.own||!b.levels.has(c.geometry.index))return!1;let w=[],g=new et;for(let S=0;S<x.length;S+=6){let y=new et;y.min.fromArray(x,S),y.max.fromArray(x,S+3),y.expandByScalar(b.stray),y.room=!0,y.slack=Math.max(0,b.stray-.02),w.push(y),g.union(y)}return b.levels.set(p,{boxes:w,all:g,bytes:p.array.BYTES_PER_ELEMENT,count:i,ranges:m,levels:v,errors:z}),w.length>b.most&&(b.most=w.length,b.runs.length=0),c.geometry.setIndex(p),c.geometry.setDrawRange(0,i),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,p,i,m,x=null,v=0){let{mesh:z,g:b,at:w}=c,g=z.geometry===b?c.levels.get(b.index||o):null;if(!g||!z.frustumCulled||!w.equals(z.matrixWorld))return null;let{count:S}=g,y=c.runs[p]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},f=Math.max(0,b.drawRange.start),E=Math.min(S,f+b.drawRange.count),T=x?x.grain:0;return v&&y.sight===v&&y.level===g&&y.block===m&&y.grain===T&&y.from===f&&y.upto===E?y.said:(y.sight=v,y.level=g,y.block=m,y.grain=T,y.from=f,y.upto=E,y.said=u(c,g,y,i,m,x,f,E))}function u(c,p,i,m,x,v,z,b){let{boxes:w,bytes:g}=p;if(i.count=i.drawn=0,!m.intersectsBox(p.all))return i;let S=Vg(m,p.all);if(x?.apart?.(p.all)&&(x=null),c.own)return w.some(M=>(S||m.intersectsBox(M))&&!(x&&x.hides(M)))?null:l;if(p.ranges){let{ranges:M,levels:k,errors:A}=p,H=0,C=-1;for(let L=0;L<w.length;L++){let D=w[L];if(!(S||m.intersectsBox(D))||x&&x.hides(D))continue;let R=0;if(v){let P=Math.max(D.min.x-v.x,0,v.x-D.max.x),W=Math.max(D.min.y-v.y,0,v.y-D.max.y),j=Math.max(D.min.z-v.z,0,v.z-D.max.z),$=Math.sqrt(P*P+W*W+j*j)*v.grain;for(;R<A.length&&A[R]<=$;)R++}let _=M[(L*k+R)*2],B=M[(L*k+R)*2+1];B&&(_===C?i.counts[H-1]+=B:(i.starts[H]=_*g,i.counts[H++]=B),C=_+B,i.drawn+=B)}return i.count=H,i}let y=Il*3,f=0,E=-Lp-2,T=0;for(let M=Math.floor(z/y),k=Math.min(w.length,Math.ceil(b/y));M<k;M++){if(!(S||m.intersectsBox(w[M]))||x&&x.hides(w[M]))continue;let A=Math.max(z,M*y),H=Math.min(b,(M+1)*y);f&&M-E<=Lp+1?i.counts[f-1]+=H-T:(i.starts[f]=A*g,i.counts[f++]=H-A),E=M,T=H}i.count=f;for(let M=0;M<f;M++)i.drawn+=i.counts[M];return i}return{add:r,boxesNow:c=>e.find(i=>i.mesh===c&&!i.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(p=>p.mesh===c),levelsOf:s,graded:a,pass:d,bodies:e}}var Hp={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Fr(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Hp[e.name])return Hp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:k0,atan2:R0,ceil:Pp,cos:ql,floor:Is,max:qs,min:jg,PI:Gl,sin:Vl,sqrt:Fp}=Math,_0=(e,t)=>Fp(e*e+t*t),To=300,Wa=.5,Kg=84,dr=Pp(Kg/Wa),Xg=.06,Yg=.1,Ul=.06,Zg=0;function Wp(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:l}=e,d=new Float32Array(To*dr),u=new Float32Array(To),h=NaN,c=0,p=0,i=0,m=2*Gl/To,x=0,v=!0,z=0,b=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let k=0;k<n-1;k++){let A=M*n+k;b[A]=jg(l[A],l[A+1],l[A+n],l[A+n+1])}let w=new Float64Array(dr),g=new Float64Array(dr),S=new Int32Array(To);function y(M){S[M]=z;let k=n-1,A=t+Xg,H=ql(i+M*m),C=Vl(i+M*m),L=-1/0,D=v,R=0;for(let _=0,B=M*dr;_<dr;_++,B++){let P=w[_],W=Is((h+H*P-o)/s-.5),j=Is((p+C*P-r)/a-.5),$=W<0||j<0||W>=k||j>=k?-9:b[j*n+W];if($<A)L=-1/0,D=!1;else{let ne=($-Yg-c)/g[_];ne>L&&(L=ne),D&&(R=g[_])}d[B]=L}u[M]=R}function f(M){if(!(M.y<t-.2))return!1;if(k0(M.x-h)+k0(M.y-c)+k0(M.z-p)<Ul)return!0;h=M.x,c=M.y,p=M.z,z=++Zg;let k=o+n*s,A=r+n*a;if(x=Is(_0(qs(o-h,0,h-k),qs(r-p,0,p-A))/Wa)*Wa,v=x<4,i=-Gl,m=2*Gl/To,!v){let H=R0((r+A)/2-p,(o+k)/2-h),C=ql(H),L=Vl(H),D=0;for(let R of[o-h,k-h])for(let _ of[r-p,A-p])D=qs(D,k0(R0(C*_-L*R,C*R+L*_)));i=H-D,m=2*D/(To-1)}for(let H=0;H<dr;H++)w[H]=x+(H+.5)*Wa,g[H]=x+(H+1)*Wa;return!0}function E(M){return M.bank>>1!==z&&(M.bank=z*2+(T(M)?1:0)),(M.bank&1)===1}function T({min:M,max:k}){let A=qs(M.x-h,0,h-k.x),H=qs(M.z-p,0,p-k.z),C=_0(A,H)-Ul,L=Is((C-x)/Wa)-2;if(L<0||L>=dr)return!1;let D=(M.x+k.x)/2-h,R=(M.z+k.z)/2-p,_=R0(R,D),B=_0(k.x-M.x,k.z-M.z)/2,P=_0(D,R);if(P<2*B)return!1;let W=B/Fp(P*P-B*B),j=P+B,$=(k.y-c+Ul)/C,ne=v?_-i:R0(Vl(_-i-m*To/2),ql(_-i-m*To/2))+m*To/2,Q=Is((ne-W)/m)-1,J=Pp((ne+W)/m)+1;if(!v&&(Q<0||J>=To))return!1;for(let ae=Q;ae<=J;ae++){let te=(ae%To+To)%To;if(S[te]!==z&&y(te),!(d[te*dr+L]>$)||u[te]&&j>u[te]-1)return!1}return!0}return{from:f,hides:E}}var Np=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Qg=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Jg=[7,4,9,9,4,11,4,0,11,11,0,13],A0=[Np,Qg,Jg];function Op(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Ip(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let p=0;p<r;p++){let i=p*48,m=o[i];for(let v=1;v<48;v++)if(o[i+v]!==m+Np[v])return null;let x=Math.min(4095,Math.max(0,t(m)*4096|0));s[p]=x<<16|p}s.sort();for(let p=0;p<r;p++)a[p]=t(o[(s[p]&65535)*48]);let l=Op(a,n),d=l/48,u=[],h=0;for(let p of A0)u.push(h),h+=d*p.length;let c=new o.constructor(h);for(let p=0;p<d;p++){let i=o[(s[p]&65535)*48];A0.forEach((m,x)=>{for(let v=0;v<m.length;v++)c[u[x]+p*m.length+v]=i+m[v]})}return e.setIndex(new e.index.constructor(c,1)),{split:l,seeds:a,at:u}}function $l(e,{split:t,seeds:n,at:o},r,s,a){let l=Op(n,r)/48,d=a?2:Math.min(2,Math.floor(s)),u=A0[d].length,h=d<2&&l*48===t?Math.floor(l*(s-d)):0;e.setDrawRange(o[d]+h*u,(l-h)*u+(h?h*A0[d+1].length:0))}function qp(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),l=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[l(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let h=0;h<o;h++){let c=a[l(r[h])]++;d[c*3]=n[h*3],d[c*3+1]=n[h*3+1],d[c*3+2]=n[h*3+2],u[c]=r[h]}return e.setIndex(new we(d,1)),u}var Gp=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Na=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Vp({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,l=null,d=e,u=n,h=null,c=0;function p(x,v,z=!1){let b=x.geometry.index.count;if(h=z?Ip(x.geometry,v,e):null,l=h?null:qp(x.geometry,v),a=x,i(d,u),h){let w=null,g=x.geometry;x.onBeforeShadow=()=>{w={...g.drawRange},$l(g,h,d,1,!0)},x.onAfterShadow=()=>{w&&g.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/b*100).toFixed(0)} %`)}function i(x,v,z=!1){s.uLeafKeep.value=x,s.uLeafScale.value=v,h?$l(a.geometry,h,x,c,z):a&&a.geometry.setDrawRange(0,Gp(l,x))}function m(x,v=0){if(c=r?Na(10,17,x)+Na(18,30,x):Na(Math.max(10,.017*v),Math.max(18,.034*v),x)+Na(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let z=Na(r.from,r.to,x);d=e+(r.keep-e)*z,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:s,attach:p,update:m,main:()=>i(d,u),mirror:()=>i(Math.min(t,d*(t/e)),r?u:o,!0),keep:e}}function Up({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function s(l,d){let u=qp(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function a(l){for(let{o:d,seeds:u}of r){let h=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),c=Math.hypot(l.position.x-h.x,l.position.z-h.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Z).x;d.geometry.setDrawRange(0,Gp(u,e+(t-e)*Na(n,o,c)))}}return{attach:s,update:a}}var $p=!1;function In(e){$p||($p=!0,Ot({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function jp(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Kp(e){addEventListener("error",()=>{jp()&&In("The island could not load.")}),addEventListener("unhandledrejection",()=>{jp()&&In("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),In("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Xp(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function Yp(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:l,room:d,letGo:u}){let h=t?1972332:1909572,c,p=!1;e.prefetch=()=>{if(p||n||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let i=Tu(t);t&&s().catch(()=>{}),c=caches.open("isola-world").then(async m=>{if(await m.match(i))return null;let x=await fetch(i,{priority:"low"});if(!x.ok)return null;let v=0,b=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(w,g){v+=w.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(v/h,1))),g.enqueue(w)}}))):x).blob();return b.size!==h?null:(m.put(i,new Response(b)).catch(()=>{}),b)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let i=e.T={};e.progress=0;let m=c;c=null;let x,v=r;try{x=l();let z=import("./interior-ASC7KCCD.js");z.catch(()=>{}),t&&(v=await a());let{loadInterior:b}=await z;await b({...d(),approaching:m,loader:v,phone:t,marks:i,onProgress:w=>{e.T===i&&e.state==="loading"&&(e.progress=Math.max(e.progress,w))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(bn().show("100%",null),window.HOUSE_WALK.enter())}catch(z){e.state="failed",bn().hide(),console.error("the house failed to load",z)}finally{e.pending&&(e.pending=!1,u()),x?.(),v!==r&&v.ktx2Loader.dispose()}}}var L0=8;function Zp({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:L0},()=>new Tt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Tt(1,1,-1,-1)}},a=-1e9,l=NaN,d=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);a=-1e9};function h(c,p){if(s.uPartNow.value=p,Math.hypot(c.x-l,c.z-d)>2.5&&u(),l=c.x,d=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(p-a>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let m=L0-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(c.x,c.z,p,1),a=p}r[0].set(c.x,c.z,p,1)}let i=s.uPartBox.value;i.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&p-m.z<o&&(i.x=Math.min(i.x,m.x-n),i.y=Math.min(i.y,m.y-n),i.z=Math.max(i.z,m.x+n),i.w=Math.max(i.w,m.y+n))}return{uniforms:s,update:h,clear:u,on:s.uPartOn}}var D0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${L0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${L0-1}; i++) {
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
`;var Qp=3,Kt=1,Kl={desk:2.2,phone:3.1},o4=(e,t="desk")=>Math.pow(Kl[t]/Math.max(e,Kl[t]),1.45),jl=30,n4={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Jp={desk:2300,phone:1100},r4=e=>n4[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Jp[e]*o4(s,e))}});function eh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=Xa.toHalfFloat;for(let l=0,d=0;l<o;l++)for(let u=0;u<o;u++){let h=e.x+(u+.5)/o*e.z,c=e.y+(l+.5)/o*e.w,p=t(h,c);r[d++]=s(p),r[d++]=s(p>-.06?Math.max(-.5,Math.min(1,n(h,c))):-.5);let[i,m]=Gf(h,c);r[d++]=s(i),r[d++]=s(m)}let a=new Yn(r,o,o,Xr,Kn);return a.magFilter=a.minFilter=nn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var a4=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${jl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${jl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${jl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,s4=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,i4=[],H0=[],c4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function l4(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:l}=e[s];if(!(a.x*(t+(a.x>0?Kt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Kt+.35:-.35))+l>0))return!1}return!0}function f4(e,t){let n=e.image.width,o=e.image.data,r=Xa.fromHalfFloat,s=i=>Math.floor((t.x+(i+.5)/n*t.z)/Kt),a=i=>Math.floor((t.y+(i+.5)/n*t.w)/Kt),l=s(0),d=a(0),u=s(n-1)-l+1,h=a(n-1)-d+1,c=new Float64Array(u*h).fill(1/0),p=new Float64Array(u*h).fill(-1/0);for(let i=0;i<n;i++)for(let m=0;m<n;m++){let x=(i*n+m)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let z=(s(m)-l)*h+a(i)-d;c[z]=Math.min(c[z],v),p[z]=Math.max(p[z],v)}return{a:l,c:d,w:u,h,low:c,high:p}}function u4(e,t,n,o,r){let{a:s,c:a,w:l,h:d,low:u,high:h}=o,c=n.at(-1).to,p=0,i=Math.max(s,Math.floor((e.x-c)/Kt)),m=Math.min(s+l-1,Math.floor((e.x+c)/Kt)),x=Math.max(a,Math.floor((e.z-c)/Kt)),v=Math.min(a+d-1,Math.floor((e.z+c)/Kt));for(let z=i;z<=m;z++)for(let b=x;b<=v;b++){let w=z*Kt,g=b*Kt,S=Math.max(w-e.x,0,e.x-w-Kt),y=Math.max(g-e.z,0,e.z-g-Kt);if(S*S+y*y>c*c*1.0001)continue;let f=(z-s)*d+b-a,E=u[f],T=h[f];if(T<E)continue;let M=Math.max(E-e.y,0,e.y-T),k=Math.sqrt(S*S+M*M+y*y);if(k>=c||t&&!l4(t,w,g,E,T))continue;let A=i4[p]||={x:.5,z:.5,d:.5,level:0},H=0;for(;H<n.length&&!(k<n[H].to);)H++;A.x=w,A.z=g,A.d=k,A.level=H,H0[p++]=A}H0.length=p,H0.sort(c4);for(let z=0;z<p;z++)r(H0[z]);return p}function th(e,t,n,o){t.uTurf.value=n;let r=r4(e),s=new yo,a=new _e,l=new Yt,d=new Be;s.name="fine_turf";let u=new dt({side:je,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:tr+Mn+Si+D0()+Ss+Fm+c0+a4,fragmentShader:s4,uniforms:{...t,uMost:{value:Jp[e]},uReach:{value:r.at(-1).to},uFull:{value:Kl[e]},uPx:{value:.001}}});u.name="fine turf";let h=f4(n,o),c=(b,w)=>(Math.round(b/Kt)-h.a)*h.h+Math.round(w/Kt)-h.c,p=r.map((b,w)=>{let g=new hf,S=r[w+1],y=e==="phone"?b.to+100*b.pairs+(S&&S.pairs<b.pairs?1e3*S.pairs:0):0,f=e==="phone"?1:{3:1.14,4:1.03}[b.pairs]||1,E=[],T=[],M=Math.ceil(Math.PI*((b.to/Kt+1.5)**2-Math.max(0,b.from/Kt-1)**2));for(let H=0;H<b.pairs;H++){let C=H/(b.pairs-1);E.push(C,-f,y,C,f,y),H&&(T.push(H*2-2,H*2-1,H*2),H<b.pairs-1&&T.push(H*2-1,H*2+1,H*2))}g.setAttribute("position",new Ge(E,3)),g.setIndex(T);let k=new sf(new Float32Array(M*4),4,!1,b.blades);k.setUsage(mi),g.setAttribute("aSquare",k),g.instanceCount=0;let A=new Ae(g,u);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(Qp),s.add(A),{m:A,g,squares:k,most:M,count:0,blades:b.blades}}),i=()=>{for(let b of p)b.m.visible=b.count>0,b.g.instanceCount=b.count*b.blades,b.count&&(b.squares.clearUpdateRanges(),b.squares.addUpdateRange(0,b.count*4),b.squares.needsUpdate=!0)},m=({x:b,z:w,level:g})=>{let S=p[g];if(S.count>=S.most)return;let y=Math.sin(b*12.9898+w*78.233)*43758.5453,f=S.squares.array,E=S.count++*4;f[E]=b,f[E+1]=w,f[E+2]=y-Math.floor(y),f[E+3]=S.blades},x=new Map,v=(b,w)=>{let g=c(b,w),S=x.get(g);return S||x.set(g,S=new et(new Z(b-.35,h.low[g]-.05,w-.35),new Z(b+Kt+.35,h.high[g]+.5,w+Kt+.35))),S},z={group:s,levels:r,material:u,on:!0,squares:0,update(b,w){if(s.visible=z.on&&b.position.y<24,!!s.visible){b.layers.enable(Qp),b.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),w.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*d.y);for(let g of p)g.count=0;z.squares=u4(b.position,l.planes,r,h,m),i()}},cut(b){if(!(!b||!s.visible)){z.squares=0;for(let w of p){let g=w.squares.array,S=0;for(let y=0;y<w.count;y++){let f=y*4;b.hides(v(g[f],g[f+1]))||(S!==y&&g.copyWithin(S*4,f,f+4),S++)}w.count=S,z.squares+=S}i()}}};return z}function d4(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(Ep)){let l=r*s,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:d}),t[o]=u.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:l,stride:d,blade:u}of n)l.set(new Uint8Array(r[a]),(u?s.b0:s.v0)*d)}}}var oh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function m4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Sp(e),a=s.segments,l=Math.min(a.length,o),d=d4(s),u=async()=>{let c=bp(Ol(s,e));for(let[p,i]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:m,b:x}=Nl(s,e,t,i);d.put(p,Mp(c,s.params,i,m,x,r))}return{header:s,views:d.views}};if(!n||l<1||typeof Worker>"u")return u();let h=[];try{await new Promise((c,p)=>{let i=0,m=0,x=v=>{if(i>=a.length)return;let z=i++,{a:b,b:w}=Nl(s,e,t,a[z]),g={i:z,seg:a[z],params:s.params,twins:r,a:oh(b),b:oh(w)};v.tables||(g.tables=Ol(s,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let z=new Worker(n,{type:"module"});z.onmessage=({data:b})=>{if(b.error){p(new Error("meadow worker: "+b.error));return}try{d.put(b.i,b.views)}catch(w){p(w);return}++m===a.length?c():x(z)},z.onerror=b=>p(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),h.push(z),x(z)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of h)c.terminate()}return{header:s,views:d.views}}var B0=class{constructor(t,n){this.name=Wl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Wl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return m4(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var mr=e=>+(e/1048576).toFixed(1),C0="isola-visit";function nh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function p4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let d of Object.values(s.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*nh(d))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*nh(s.index)),n+=a;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+a}),{bytes:n,by:o}}function h4(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let l=a.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let h=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:mr(h)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))s(u&&u.value)}});for(let a of t)s(a);return r.sort((a,l)=>l.mb-a.mb),{bytes:o,list:r}}function rh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(C0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(C0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(C0,"left")}catch{}});let a=null,l=-1e9,d=(h=!0)=>{let c=performance.now();(h||!a||c-l>1e4)&&(a={geo:p4(n),tex:h4(n,e.extraTextures||[])},l=c);let{geo:p,tex:i}=a,m=(e.targets?e.targets():[]).map(y=>({...y,mb:mr(y.w*y.h*y.bpp)})),x=+m.reduce((y,f)=>y+f.mb,0).toFixed(1),v=o.slice().sort((y,f)=>y-f),z=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,b=performance.memory?mr(performance.memory.usedJSHeapSize):null,w=e.load?e.load():{},g=y=>w[y]===void 0?null:Math.round(w[y]-w.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:mr(p.bytes),geometryBy:Object.fromEntries(Object.entries(p.by).sort((y,f)=>f[1]-y[1]).slice(0,12).map(([y,f])=>[y,mr(f)])),texturesMB:mr(i.bytes),textures:i.list.slice(0,12),targetsMB:x,targets:m,totalMB:+(mr(p.bytes)+mr(i.bytes)+x+(b||0)).toFixed(0),heapMB:b,frame:z,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let c=d(!1),p=c.tier||{};u.textContent=[`${c.build}  ${p.memory?"phone tier":"desktop tier"}${p.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${p.applied&&p.applied.length?"  ladder "+JSON.stringify(p.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(C0,"ready")}catch{}},snapshot:d}}var v4=.7,ah=.7,sh=1.3,x4=1.5,Xl=.25,g4=[2,3];function ih({camera:e,grid:t,eye:n=1.8,pad:o=v4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(m){let v=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let z=new Z,b=new et().setFromObject(m),w={N:112,x0:b.min.x,z0:b.min.z,cw:(b.max.x-b.min.x)/112,ch:(b.max.z-b.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){z.fromBufferAttribute(v,g).applyMatrix4(m.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((z.x-w.x0)/w.cw))),f=Math.min(111,Math.max(0,Math.floor((z.z-w.z0)/w.ch)))*112+S;z.y>w.h[f]&&(w.h[f]=z.y)}for(let g=0;g<6;g++){let S=w.h.slice();for(let y=0;y<112;y++)for(let f=0;f<112;f++){let E=y*112+f;if(S[E]>-1e8)continue;let T=-1e9;for(let[M,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=f+M,H=y+k;if(A<0||H<0||A>=112||H>=112)continue;let C=S[H*112+A];C>T&&(T=C)}T>-1e8&&(w.h[E]=T)}}for(let g=0;g<12544;g++)w.h[g]<-1e8&&(w.h[g]=0);r.grid=w}function a(m,x){let v=r.grid;if(!v)return 0;let z=(m-v.x0)/v.cw-.5,b=(x-v.z0)/v.ch-.5;if(z<-1||b<-1||z>v.N||b>v.N)return 0;let w=Math.min(v.N-2,Math.max(0,Math.floor(z))),g=Math.min(v.N-2,Math.max(0,Math.floor(b))),S=Math.min(1,Math.max(0,z-w)),y=Math.min(1,Math.max(0,b-g)),f=v.h,E=v.N,T=f[g*E+w]*(1-S)+f[g*E+w+1]*S,M=f[(g+1)*E+w]*(1-S)+f[(g+1)*E+w+1]*S;return T*(1-y)+M*y}let l=new Z,d=new Z;function u(m,x,v){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let z=new Z;m.matrixWorld.decompose(new Z,new Ut,z);let b=m.geometry.boundingBox.clone();b.min.x-=x/z.x,b.max.x+=x/z.x,b.min.y-=x/z.y,b.max.y+=x/z.y,b.min.z-=x/z.z,b.max.z+=x/z.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:b,tag:v})}function h(m,x){m.updateWorldMatrix(!0,!1);let v=m.geometry.attributes.position,z=new Z,b=[],w=0,g=0,S=-1e9;for(let C=0;C<v.count;C+=Math.max(1,Math.floor(v.count/2e3)))z.fromBufferAttribute(v,C).applyMatrix4(m.matrixWorld),b.push([z.x,z.z]),w+=z.x,g+=z.z,S=Math.max(S,z.y);w/=b.length,g/=b.length;let y=0,f=0,E=0;for(let[C,L]of b)y+=(C-w)**2,f+=(C-w)*(L-g),E+=(L-g)**2;let T=.5*Math.atan2(2*f,y-E),M=Math.cos(T),k=Math.sin(T),A=1e9,H=-1e9;for(let[C,L]of b){let D=(C-w)*M+(L-g)*k;A=Math.min(A,D),H=Math.max(H,D)}r.lines.push({ax:w+M*A,az:g+k*A,bx:w+M*H,bz:g+k*H,r:x,top:S+x})}function c(m,x){let v=m.dot(x);v<0&&m.addScaledVector(x,-v)}function p(m){let x=1e9;for(let z of r.boxes)x=Math.min(x,z.bb.clampPoint(l.copy(m).applyMatrix4(z.inv),l).applyMatrix4(z.mat).distanceTo(m));for(let z of r.lines){let b=z.bx-z.ax,w=z.bz-z.az,g=Math.min(1,Math.max(0,((m.x-z.ax)*b+(m.z-z.az)*w)/(b*b+w*w||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-z.ax-g*b,m.z-z.az-g*w)-z.r),Math.max(0,m.y-z.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-v.x,m.z-v.z)-v.r),Math.max(0,m.y-v.top)))),x}function i(m){let x=e.position;for(let g of r.boxes){if(l.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let S=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],y=0;for(let f=1;f<6;f++)S[f]<S[y]&&(y=f);y===0?l.x=g.bb.min.x:y===1?l.x=g.bb.max.x:y===3?l.y=g.bb.max.y:y===4?l.z=g.bb.min.z:l.z=g.bb.max.z,x.copy(l.applyMatrix4(g.mat)),m&&(d.set(y===0?-1:y===1?1:0,y===3?1:0,y===4?-1:y===5?1:0).transformDirection(g.mat),c(m,d))}for(let g of r.lines){if(x.y>g.top)continue;let S=g.bx-g.ax,y=g.bz-g.az,f=S*S+y*y||1,E=Math.min(1,Math.max(0,((x.x-g.ax)*S+(x.z-g.az)*y)/f)),T=x.x-(g.ax+E*S),M=x.z-(g.az+E*y),k=Math.hypot(T,M);if(k<g.r){let A=g.r/Math.max(k,1e-4);x.x=g.ax+E*S+T*A,x.z=g.az+E*y+M*A,m&&k>1e-4&&c(m,d.set(T/k,0,M/k))}}let v=r.trunk;if(v&&x.y<v.top){let g=x.x-v.x,S=x.z-v.z,y=Math.hypot(g,S);if(y<v.r){let f=v.r/Math.max(y,1e-4);x.x=v.x+g*f,x.z=v.z+S*f,m&&y>1e-4&&c(m,d.set(g/y,0,S/y))}}let z=p(x);r.close=z<g4[r.close?1:0];let b=r.close?Math.min(e.near,Xl):r.was&&!r.hold?x4:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let w=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<w&&(x.y=w,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,solid:p,groundY:a,registerBox:u,registerLine:h,buildGroundGrid:s,collideCamera:i}}function ch({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:l,onHeroKey:d,groundY:u=null,locked:h=()=>!1}){let c=o,p=0,i={on:!0,vel:new Z,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let R=new Z;e.getWorldDirection(R),i.pitch=Math.asin(Po.clamp(R.y,-1,1)),i.yaw=Math.atan2(-R.x,-R.z),i.roll=0,i.vel.set(0,0,0),i.lookX=i.lookY=0}let x={f:0,r:0},v=!1;function z(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let b=R=>{R.pointerId===i.dragId&&(i.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",R=>{if(!(h()||!i.on||R.button>1)&&(R.pointerType==="touch"&&z(),!i.drag)){i.drag=!0,i.dragId=R.pointerId,i.lastX=R.clientX,i.lastY=R.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(h()||!i.on||!i.drag||R.pointerId!==i.dragId)return;let _=R.pointerType==="touch"?.003:.0016,B=P=>Math.max(-150,Math.min(150,P));i.lookX-=B(R.clientX-i.lastX)*_,i.lookY-=B(R.clientY-i.lastY)*_,i.lastX=R.clientX,i.lastY=R.clientY}),addEventListener("pointerup",b),addEventListener("pointercancel",b),n.addEventListener("lostpointercapture",b),n.addEventListener("contextmenu",R=>{R.preventDefault(),i.drag&&b({pointerId:i.dragId})});let w=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function S(R){let _=R.clientX-g.cx,B=R.clientY-g.cy,P=Math.hypot(_,B),W=Math.min(P/g.R,1),j=P>0?_/P:0,$=P>0?B/P:0,ne=W<.12?0:(W-.12)/.88;x.r=j*ne,x.f=-$*ne,w.style.transform=`translate(${(j*W*g.R).toFixed(1)}px, ${($*W*g.R).toFixed(1)}px)`}function y(R){R&&R.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",R=>{if(h()||g.id>=0)return;z();let _=r.getBoundingClientRect();g.cx=_.left+_.width/2,g.cy=_.top+_.height/2,g.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}S(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===g.id&&S(R)}),r.addEventListener("pointerup",y),r.addEventListener("pointercancel",y),r.addEventListener("lostpointercapture",y),l&&z();function f(R){if(h())return;let B=R>0&&Math.abs(i.lookX)+Math.abs(i.lookY)<1e-7&&!D()?1:1-Math.exp(-R*14),P=i.lookX*B,W=i.lookY*B;i.lookX-=P,i.lookY-=W,i.yaw+=P,i.pitch=Po.clamp(i.pitch+W,-1.25,1.25);let j=i.yaw,$=i.pitch,ne=Math.cos($);i.push.f=(M.w?1:0)-(M.s?1:0)+x.f,i.push.r=(M.d?1:0)-(M.a?1:0)+x.r;let Q=i.ground,J=Q&&Q.update(e.position,R),ae=!!(J&&J.walk),te=ae?A.set(-Math.sin(j),0,-Math.cos(j)):A.set(-Math.sin(j)*ne,Math.sin($),-Math.cos(j)*ne),re=H.set(Math.cos(j),0,-Math.sin(j)),Y=C.set(0,0,0);M.w&&Y.add(te),M.s&&Y.sub(te),M.d&&Y.add(re),M.a&&Y.sub(re),(x.f||x.r)&&Y.addScaledVector(te,x.f).addScaledVector(re,x.r);let U=Y.lengthSq()>0,q=u?u(e.position.x,e.position.z):0,N=q>.15?1-Math.min(1,Math.max(0,(e.position.y-q-6)/14)):0,O=J?J.speed:18,V=O+(Math.min(O,9)-O)*N;if(U){let F=Y.length();Y.multiplyScalar(V*Math.min(F,1)/F)}let I=U?4:6;if(U&&(p+=R,p>=.65&&c.classList.add("used")),i.vel.lerp(Y,1-Math.exp(-R*I)),!U&&i.vel.lengthSq()<1e-4&&i.vel.set(0,0,0),e.position.addScaledVector(i.vel,R),ae)Q.constrain(e.position,i.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,i.vel.y<0&&(i.vel.y=0));let F=e.position.x-14.5,X=e.position.z,oe=Math.hypot(F,X);oe>300&&(e.position.x=14.5+F*300/oe,e.position.z=X*300/oe)}i.roll=0,e.rotation.set($,j,0,"YXZ"),ae||s(i.vel),t.target.copy(e.position).addScaledVector(te,60)}let E=new Set(["w","a","s","d"]);function T(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(h()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||T(R.target))return;let _=R.key.toLowerCase();if(_==="h"){i.ground?.guiding||d();return}E.has(_)&&(M[_]=!0,c.querySelector(`[data-key="${_}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let _=R.key.toLowerCase();E.has(_)&&(M[_]=!1,c.querySelector(`[data-key="${_}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function k(){for(let R in M)M[R]=!1;c.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),i.drag=!1,document.body.classList.remove("dragging"),i.lookX=i.lookY=0,i.vel.set(0,0,0),y()}addEventListener("blur",k),addEventListener("focusin",R=>{T(R.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let A=new Z,H=new Z,C=new Z;function L(R){if(h()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),H.set(-A.z,0,A.x);let _=Math.max(t.getDistance(),8)*.2*R;C.set(0,0,0),M.w&&C.addScaledVector(A,_),M.s&&C.addScaledVector(A,-_),M.d&&C.addScaledVector(H,_),M.a&&C.addScaledVector(H,-_),e.position.add(C),t.target.add(C);let B=t.target.x-14.5,P=t.target.z,W=Math.hypot(B,P);if(W>260){let j=260/W,$=new Z(B*(j-1),0,P*(j-1));t.target.add($),e.position.add($)}}function D(){return M.w||M.a||M.s||M.d||!!(x.f||x.r)||i.drag||i.vel.lengthSq()>1e-4||Math.abs(i.lookX)+Math.abs(i.lookY)>1e-4}return{FLY:i,MOVE:x,KEYS:M,syncFromCamera:m,fly:f,walk:L,releaseMovement:k,enableTouch:z,active:D,get touchActive(){return v}}}function lh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:l=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=L=>Math.min(L,l?1:u?1.5:2),c=h(devicePixelRatio),p=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,i=p(),m=u?2e6:42e5,x=L=>{let D=innerWidth*innerHeight*L*L;return D>m?L*Math.sqrt(m/D):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},z=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,x(i)),a()}function w(L){i=L,b()}let g,S=!1;function y(){clearTimeout(g),S=!1,g=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function f(){return S?(S=!1,b(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=h(devicePixelRatio),i=Math.min(p(),z),y(),E()},{once:!0})}E();function T(L){let D=[];if(L.dpr!==void 0){if(L.dpr>=i)return null;let R=z;z=L.dpr,w(Math.min(i,z)),D.push(()=>{z=R,w(Math.min(p(),z))})}if(L.mirror){let R=s();if(!R)return null;let _=R.width;R.setSize(L.mirror,L.mirror),D.push(()=>R.setSize(_,_))}if(L.shadow){let R=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),D.push(()=>{r.shadow=R})}if(L.mirrorHalf){let R=r.mirrorHalf;r.mirrorHalf=!0,D.push(()=>{r.mirrorHalf=R})}if(L.shadowHold){let R=r.shadowHold;r.shadowHold=!0,D.push(()=>{r.shadowHold=R})}if(L.kuwHalf&&d.kuwHalf){let R=d.kuwHalf(!0);D.push(()=>d.kuwHalf(R))}if(L.samples!==void 0&&d.samples){let R=d.samples(L.samples);D.push(()=>d.samples(R))}if(L.bladeNear!==void 0&&d.bladeNear){let R=d.bladeNear(L.bladeNear);D.push(()=>d.bladeNear(R))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let R of D)R();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let M=2e3,k=1e4;function A(L){return L.sort((D,R)=>D-R),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],D=0,R=performance.now(),_=B=>{let P=B-R;R=B,P>0&&P<200&&(L.push(P),D+=P),D>=M&&L.length>=30&&(v.period=Math.min(v.period,A(L)),L.length=0,D=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(_)};requestAnimationFrame(B=>{R=B,requestAnimationFrame(_)})}function H(L,D,R=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<M||v.dts.length<30))return;let _=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(_));let B=Math.max(1.5*v.period,R),P=0;for(let j of _)j>B&&P++;if(v.late=P/_.length,v.late>.2){if(v.calm=0,D-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let j=v.step++,$=T(v.ladder[j]);if($){v.undo.push({i:j,undo:$}),v.lastDown=D;break}}return}v.calm=v.late<.02?v.calm+M:0;let W=v.undo[v.undo.length-1];v.calm<k||!W||(v.ups[W.i]||0)>=2||(v.undo.pop(),W.undo(),v.step=W.i,v.ups[W.i]=(v.ups[W.i]||0)+1,v.calm=0,v.lastStepUp=D)}return{memory:u,light:l,TIER:v,get dpr(){return i},fitDpr:x,applyDpr:w,tierApply:T,tierStep:H,wholeLadder:()=>{for(let L of v.ladder)T(L);v.step=v.ladder.length},requestResize:y,resizeForFrame:f,get resizePending(){return S}}}function Yl(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function fh(e){let n=new Uint8Array(131072),o=30263;function r(c,p){let i=new Float32Array(c*p);for(let m=0;m<i.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,i[m]=o/4294967296-.5;return(m,x)=>{let v=m*c/256,z=x*p/256,b=Math.floor(v),w=Math.floor(z),g=v-b,S=z-w,y=f=>i[f*c+b]*(1-g)+i[f*c+(b+1)%c]*g;return y(w)*(1-S)+y((w+1)%p)*S}}let s=r(256,256),a=r(108,132),l=r(36,95),d=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let p=0;p<256;p++){let i=2*(c*256+p),m=l(p,c);n[i]=u(.54*s(p,c)+.67*a(p,c)+.38*m),n[i+1]=u(1.08*d(p,c)+.46*m)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var Zl=8,Ql=12,y4=2;function w4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Ql))+1+Math.ceil((n*1.3+o/4)*r)):t}var Jl=(e,t=0)=>e+y4+2+t;function uh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new dt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new wn,a=[],l=new _e,d=new _e,u=new Z,h=new Z,c=new Ut,p=new Ut,i=new Z,m=0,x=0,v=!1,z=!1,b=new _e,w=new _e;for(let g=0;n&&g<Zl;g++){let S=new Ae(new Fo(2,2/Ql).translate(0,1-(2*g+1)/Ql,0),r);S.frustumCulled=!1,S.renderOrder=g,S.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},S.onAfterRender=()=>e.endQuery(o),s.add(S)}return{scene:s,get clear(){return m},line(g,S){if(!n)return S;if(v&&e.getQueryParameter(a[Zl-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,m=0;!z&&m<Zl&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;l.copy(b),d.copy(w),x=m?4:20}if(!m)return S;l.decompose(u,c,i),g.matrixWorld.decompose(h,p,i);let y=c.angleTo(p),f=u.distanceTo(h),E=.5*S*Math.abs(g.projectionMatrix.elements[5]);return y>.2||f>2||!d.equals(g.projectionMatrix)?(m=0,z=v,x=Math.min(x,4),S):w4(m,S,y,f,E)},ask(g){return!n||v||e.isContextLost()||x-- >0?!1:(v=!0,z=!1,b.copy(g.matrixWorld),w.copy(g.projectionMatrix),!0)}}}function dh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Xn(2,2,{minFilter:nn,magFilter:nn,colorSpace:rn,samples:t});o.depthTexture=new vi(2,2),o.depthTexture.type=Y1;let r=new wn,s=new of(-1,1,1,-1,0,1),a=new dt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:fh(He)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Be(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ae(new Fo(2,2),a));let l=new dt({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),d=new wn;d.add(new Ae(new Fo(2,2),l));let u=uh(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function c(L,D,R){let _=e.autoClear;L.scissorTest=!1,e.setRenderTarget(L),e.clear(),L.scissor.set(0,0,L.width,Math.min(R,L.height)),L.scissorTest=!0,e.setRenderTarget(L),e.autoClear=!1,e.render(D,s),e.autoClear=_,L.scissorTest=!1}let p=n,i,m;function x(){let L=p?nn:yn,D={type:Kn,minFilter:L,magFilter:L,depthBuffer:!1,generateMipmaps:!1};i?.dispose(),m?.dispose(),i=new Xn(2,2,{...D,minFilter:yn,magFilter:yn}),m=new Xn(2,2,D)}x();let v=new dt({glslVersion:vc,uniforms:{tA:{value:null},uStep:{value:new Be}},vertexShader:`varying vec2 vUv;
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
      }`}),z=new dt({glslVersion:vc,uniforms:{tA:{value:null},uStep:{value:new Be}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),b=new wn,w=new wn;b.add(new Ae(new Fo(2,2),v)),w.add(new Ae(new Fo(2,2),z));let g=(()=>{let L=e.getContext();return!!(L.getExtension("EXT_color_buffer_float")||L.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function S(){let L=e.getPixelRatio(),D=Math.floor(innerWidth*L),R=Math.floor(innerHeight*L);o.setSize(D,R);let _=p?.5:1;i.setSize(Math.ceil(D*_),Math.ceil(R*_)),m.setSize(i.width,i.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(D,R)}S();let y=null,f=L=>{y=L};function E(L,D,R){a.uniforms.uNear.value=D.near,a.uniforms.uFar.value=D.far,e.setRenderTarget(o),e.render(L,D);let _=y?y(o,D):o.texture;a.uniforms.tDiffuse.value=_;let B=g&&!R.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,P=a.uniforms.uCel.value>.001?1:0,W=B&&!p&&!P&&R.skyline!==!1,j=W?u.line(D,o.height):o.height,$=h===2?j:o.height,ne=$<o.height;if(E.line=$/o.height,B){let re=v.uniforms;re.tA.value=_,re.uStep.value.set(1/o.width,0),ne?c(i,b,Jl($,3)):(e.setRenderTarget(i),e.render(b,s)),z.uniforms.tA.value=i.texture,z.uniforms.uStep.value.set(0,1/i.height),ne?c(m,w,Jl($)):(e.setRenderTarget(m),e.render(w,s)),a.uniforms.tBox.value=m.texture}let Q=a.defines;(Q.FAST!==+B||Q.CEL!==P)&&(Q.FAST=+B,Q.CEL=P,a.needsUpdate=!0),e.setRenderTarget(null),j<o.height&&!h&&(h=1,e.compileAsync(d,s).then(()=>{h=2},()=>{}));let J=W&&u.ask(D);if(!ne&&!J)return e.render(r,s);let ae=e.autoClear,te=e.getPixelRatio();e.clear(),e.autoClear=!1,J&&e.render(u.scene,s),ne&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,($+.5)/te)),e.render(r,s),ne&&(e.setScissor(0,($+.5)/te,o.width,o.height),e.render(d,s),e.setScissorTest(!1)),e.autoClear=ae}async function T(L,D,R=null,_=[]){let B=e.getRenderTarget(),P=L.fog;try{e.setRenderTarget(o);let W=R?e.compileAsync(M(R),D,L):e.compileAsync(L,D),j=null;try{L.fog=null,j=_.length&&e.compileAsync(M(_),D,L)}finally{L.fog=P}let $=g&&Promise.all([b,w].map(Q=>e.compileAsync(Q,s)));e.setRenderTarget(null),a.defines.FAST=+g;let ne=e.compileAsync(r,s);await Promise.all([W,j,$,ne])}finally{e.setRenderTarget(B)}}let M=L=>({traverse:D=>L.forEach(D),traverseVisible(){}});function k(L,D,R){let _=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(M([L]),R,D)}finally{e.setRenderTarget(_)}}function A(L){o.samples!==L&&(o.samples=L,o.dispose())}function H(L){p!==!!L&&(p=!!L,x(),S())}return{material:a,skyline:u,resize:S,render:E,setDay:f,prepare:T,prepareOne:k,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:i.width,h:i.height,bpp:16}],setSamples:A,setKuwaharaHalf:H,get kuwaharaHalf(){return p},get samples(){return o.samples},get target(){return o}}}function P0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function mh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-P0(8,32,s)*(1-P0(.06,.16,(t.y-.02)/s))}function ph(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:l,data:d}=r,u=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*l/s.w-1;if(!(u>=-.5&&h>=-.5&&u<a-1&&h<l-1))return n;let c=Math.max(0,u),p=Math.max(0,h),i=Math.floor(c),m=Math.floor(p),x=c-i,v=p-m,z=4*(i+m*a)+3,b=z+4*a,w=d[z]+(d[z+4]-d[z])*x,g=d[b]+(d[b+4]-d[b])*x,S=8-(w+(g-w)*v)*(16/255),y=P0(2.9,6.3,S)*(1-P0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*y}var Gs=class e extends Ae{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new pi;let o=this,r=n.color!==void 0?new Oe(n.color):new Oe(8355711),s=n.textureWidth||512,a=n.textureHeight||512,l=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,h=new hi,c=new Z,p=new Z,i=new Z,m=new _e,x=new Z(0,0,-1),v=new Tt,z=new Z,b=new Z,w=new Tt,g=new _e,S=new _e,y=this.camera,f=new Xn(s,a,{samples:u,type:Kn}),E=new _e;this.projectionInverse=E,n.soft&&(f.texture.generateMipmaps=!0,f.texture.minFilter=ui,f.depthTexture=new vi(s,a));let T=new dt({name:d.name!==void 0?d.name:"unspecified",uniforms:tf.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});T.uniforms.tDiffuse.value=f.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=g,this.material=T,this.onBeforeRender=function(M,k,A){if(o.holdAll&&!o.holdDirection||(p.setFromMatrixPosition(o.matrixWorld),i.setFromMatrixPosition(A.matrixWorld),m.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(m),z.subVectors(p,i),z.dot(c)>0))return;if(z.reflect(c).negate(),z.add(p),m.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(i),b.subVectors(p,x),b.reflect(c).negate(),b.add(p),y.position.copy(z),o.holdAll){y.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S),g.multiply(y.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(m),y.up.reflect(c),y.lookAt(b),y.far=A.far,y.updateMatrixWorld(),y.projectionMatrix.copy(A.projectionMatrix),y.projectionMatrix.elements[8]*=-1,o.margin>1){let _=y.projectionMatrix.elements,B=o.margin;_[0]/=B,_[5]/=B,_[8]/=B,_[9]/=B}{let _=y.projectionMatrix.elements,B=_[14]/(_[10]-1),P=6e4;_[10]=-(P+B)/(P-B),_[14]=-2*P*B/(P-B)}S.copy(y.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(y.projectionMatrix),g.multiply(y.matrixWorldInverse),g.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(c,p),h.applyMatrix4(y.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let H=y.projectionMatrix;if(w.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],w.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],w.z=-1,w.w=(1+H.elements[10])/H.elements[14],v.multiplyScalar(2/v.dot(w)),H.elements[2]=v.x,H.elements[6]=v.y,H.elements[10]=v.z+1-l,H.elements[14]=v.w,o.holdTexture)return;E.copy(H).invert(),o.visible=!1;let C=M.getRenderTarget(),L=M.xr.enabled,D=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(f),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,y),M.xr.enabled=L,M.shadowMap.autoUpdate=D,M.setRenderTarget(C);let R=A.viewport;R!==void 0&&M.state.viewport(R),o.visible=!0},this.getRenderTarget=function(){return f},this.dispose=function(){f.dispose(),o.material.dispose()}}};Gs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function hh(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=l+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function vh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function xh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:h,MIRROR_KEEP:c,LOD:p,knobs:i,applyBladeLod:m,skip:x=[],leaf:v=null,holdFrame:z=null,lods:b=null}}){let w=new Gs(new gi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=o?1.12:1;{let D=e.getContext();!D.getExtension("EXT_color_buffer_float")&&!D.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=di)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let g=w.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Z)},g.uniforms.uBoatCenter={value:new Be},a.then(D=>{b4(D).forEach((R,_)=>g.uniforms.uBoatPlanes.value[_].set(...R)),g.uniforms.uBoatCenter.value.set(...D.center),g.uniforms.uBoatPointCount.value=D.polygon.length}).catch(D=>console.error(D));let S=w.getRenderTarget(),y=hh(e.getContext()),f=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:S.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Be(1,1)},uMirrorSize:{value:new Be(S.width,S.height)},uSoft:{value:new Be(.008,1)}}),g.uniforms.uSun=l;let E=Array.from({length:6},()=>new Tt(0,0,0,0));g.uniforms.uRip={value:E},g.uniforms.uGlitter={value:new Tt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:st.axis,uBoatHeave:st.heave,uBoatRoll:st.roll,uBoatPitch:st.pitch}),g.uniforms.uCamF={value:new Be(0,-1)},g.uniforms.uVfov={value:Po.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:Jr.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let D of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+D.toUpperCase()]:""});w.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=U1,g.blendSrcAlpha=$1,g.blendDstAlpha=j1),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*Mo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${lo}
    ${u?`#define WATER_GROUND
`+Mn+Mf:""}
    ${id}
    ${Lf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${bs}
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
          const float BOX = ${(2*Mo.half).toFixed(1)};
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
    }`;{let D=w.onBeforeRender,R=new Yt,_=new _e,B=[];w.drawMirror=function(...W){if(i.noMirror)return;let j=i.mirrorHoldMode!=="texture";w.holdAll=M&&j,w.holdDirection=i.mirrorHoldMode==="direction",w.holdTexture=M&&!j;let $=()=>{D.apply(this,W);let ae=w.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),g.uniforms.uMirrorSize.value.set(S.width,S.height)};if(M){(!w.holdAll||w.holdDirection)&&$();return}k.copy(t.matrixWorld),A.copy(t.projectionMatrix),f=performance.now(),b&&b.mirror(),h.value=1;let ne=s.lite.value;ne&&i.mirrorPlain!==!1&&(s.lite.value=2);let Q=c.value;i.mirrorKeep===void 0&&(c.value=ph(u,t.position,Q,o));let J=i.mirrorKeep===void 0?mh(u,t.position):0;m(t,c.value,p.value>=.5,i.lodRangeOff,!0,J),v&&v.mirror();for(let ae of x)B.push(ae.visible),ae.visible=!1;try{$()}finally{h.value=0,s.lite.value=ne,c.value=Q;for(let ae=x.length-1;ae>=0;ae--)x[ae].visible=B.pop();v&&v.main(),b&&b.main(),m(t,1,p.value>=.5,i.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(W,j,$){P&&P.apply(this,arguments),!($!==t||!w.visible)&&(_.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),R.setFromProjectionMatrix(_),(!w.frustumCulled||R.intersectsObject(w))&&w.drawMirror(W,j,$))},w.onBeforeRender=function(W,j,$){$===t&&y.begin(performance.now())},w.onAfterRender=function(W,j,$){$===t&&y.end()}}w.renderOrder=1,n.add(w);let T=new Z,M=!1,k=new _e,A=new _e,H=()=>i.mirrorHold!==void 0&&i.mirrorHold!==null?!!i.mirrorHold:(i.mirrorHalf!==void 0?i.mirrorHalf:o)&&!i.mirrorEveryFrame&&!!(z?z():(C++&1)===1),C=0;function L(D,R,_=!1,B=null){let P=B?Math.hypot(D.position.x-B.x,D.position.z-B.z):1/0,W=_?0:Po.smoothstep(P,3.2,6.4);R.value=w.position.y=.02+W*(_f(g.uniforms.uTime.value)-.02),w.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),D.updateWorldMatrix(!0,!1);let j=k.equals(D.matrixWorld)&&A.equals(D.projectionMatrix),$=y.update(j),ne=performance.now()-f;i.mirrorHold!=null||i.mirrorEveryFrame||i.mirrorHalf===!1?M=H()&&(i.mirrorHold!=null||j):M=vh(j,$,ne,o,H()),!(M&&i.mirrorHoldMode!=="texture")&&(D.getWorldDirection(T),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-T.y,0),1),w.material.uniforms.uVfov.value=Po.degToRad(D.fov),T.y=0,T.lengthSq()>1e-6&&(T.normalize(),w.material.uniforms.uCamF.value.set(T.x,T.z)))}return{mesh:w,updateCamera:L,ripples:E}}function b4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],l=Math.hypot(s-n,a-o);if(!l)return[0,0,1];let d=(a-o)/l,u=(n-s)/l;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var F0=.008333333333333333,e1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function gh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function wh(){return{remainder:0,trunk:gh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>gh(.53+.3*e1(t),.3+.12*e1(t+9),.95+.35*e1(t+3),2.2))}}function yh(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=s*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function bh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=F0;)yh(e.trunk,n,null,F0),e.branches.forEach((r,s)=>yh(r,o[s],e.trunk.a,F0)),e.remainder-=F0}var Vs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Sh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Be,bbox:null,dynamics:wh(),uTrunk:{value:new Be},uBranch:{value:Array.from({length:6},()=>new Be)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Be},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let c=Array.from({length:6},(p,i)=>{let m=i*2.39996323;return u.at(this.cx+Math.cos(m)*this.uWidth.value*.3,this.base+this.height*(.42+i*.095),this.cz+Math.sin(m)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});bh(this.dynamics,d,h,c),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((p,i)=>p.fromArray(this.dynamics.branches[i].d))}},o={centers:{value:Vs.centers.map(d=>new Z(d[0],d[1],d[2]))},radii:{value:Vs.radii.map(d=>new Z(...d))},right:{value:new Z(...Vs.right)},depth:{value:new Z(...Vs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),h=d.image.width,c=d.image.height,p=document.createElement("canvas");p.width=h,p.height=c;let i=p.getContext("2d",{willReadFrequently:!0});i.drawImage(d.image,0,0);let m=i.getImageData(0,0,h,c),x=m.data,v=h*c,z=new Float32Array(v),b=0,w=0,g=0,S=0;for(let M=0;M<v;M++){let k=x[M*4],A=x[M*4+1],H=x[M*4+2],C=(Math.max(k,A,H)-Math.min(k,A,H))/255,L=Math.min(Math.max((C-.05)/.07,0),1),D=L*L*(3-2*L);z[M]=D,D>.95&&(b+=k,w+=A,g+=H,S++)}let y=b/Math.max(S,1),f=w/Math.max(S,1),E=g/Math.max(S,1),T=228;for(let M=0;M<v;M++){let k=z[M],A=M*4;if(k<.5)x[A]=y,x[A+1]=f,x[A+2]=E;else if(k<1)for(let H=0;H<3;H++)x[A+H]=Math.min(255,Math.max(0,(x[A+H]-(1-k)*T)/k));x[A+3]=Math.round(k*255)}i.putImageData(m,0,0),d.image=p,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${v}, backdrop -> (${y|0},${f|0},${E|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Mh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new yo,l={base:new Z(-.84,-.242,-.485).normalize(),light:null,t:.5};{let p=new pf("#ffedd2",.55);p.castShadow=!0,p.shadow.mapSize.set(4096,4096);let i=p.shadow.camera;i.left=-Mo.half,i.right=Mo.half,i.top=Mo.half,i.bottom=-Mo.half,i.near=Mo.near,i.far=Mo.far,p.shadow.bias=-8e-5,p.shadow.normalBias=.055;let m=new Zr;m.position.set(8,2,0),a.add(m),p.target=m,a.add(p),a.add(new mf("#f4f2e8","#aeb492",.45)),l.light=p,d(.5)}function d(p){l.t=p;let i=(p-.5)*Math.PI*.85,m=l.base.clone().applyAxisAngle(new Z(0,1,0),i);t.value.copy(m).negate(),l.light.position.copy(m.multiplyScalar(-420)).add(l.light.target.position)}function u(p){n.value=p?1:0,o.value=p?1:0,p?e.add(a):e.remove(a)}function h(){if(!l.light)return;let p=s.shadow||4096;if(p!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(p,p),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let i=4096/p;l.light.shadow.bias=-8e-5*i,l.light.shadow.normalBias=.055*i}}function c(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=a.parent===e&&l.light.shadow.map?r.strength??1:0)}return{SUN:l,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:c}}var M4=-4,Eh=.02,W0=1.15,t1=new _e,N0=new Z,zh=Array.from({length:5},()=>new hi);function E4(e){let t=t1.copy(e.projectionMatrix).elements;t[0]/=W0,t[5]/=W0,t[8]/=W0,t[9]/=W0,t1.multiply(e.matrixWorldInverse);let n=t1.elements;[[0,1],[0,-1],[1,1],[1,-1],[2,1]].forEach(([o,r],s)=>zh[s].setComponents(n[3]+r*n[o],n[7]+r*n[4+o],n[11]+r*n[8+o],n[15]+r*n[12+o]).normalize())}function z4(e,t,n){if(n.y>-.05)return!0;N0.copy(e).addScaledVector(n,Math.max(0,(e.y+t-M4)/-n.y));for(let o of[1,-1]){let r=!1,s=o*e.y+(o<0?2*Eh:0),a=o*N0.y+(o<0?2*Eh:0);for(let{normal:l,constant:d}of zh)if(l.x*e.x+l.y*s+l.z*e.z+d<-t&&l.x*N0.x+l.y*a+l.z*N0.z+d<-t){r=!0;break}if(!r)return!0}return!1}var O0=e=>e.userData.castIndex||e.geometry.index;function Th({renderer:e,light:t,knobs:n,on:o=null}){let r=e.shadowMap,s=r.render,a=e.getContext(),l=new yo,d=new WeakSet,u=new WeakMap,h=[],c=[],p=[],i=[],m=[],x=[],v=null,z=!0,b=[],w=new Map,g=new Set,S=new Z,y=new ao,f=new Z,E=new _e,T=new Z,M=!0,k=null,A=2,H=.1,C=3;function L(U,q,N,O,V=!1){let I=U.geometry;if(!I||U.isInstancedMesh||U.isBatchedMesh||U.isSkinnedMesh||U.morphTargetInfluences||(!I.boundingSphere&&I.attributes.position?.array&&I.computeBoundingSphere(),!I.boundingSphere||!isFinite(I.boundingSphere.radius)||!q.camera.isOrthographicCamera))return null;y.copy(I.boundingSphere).applyMatrix4(U.matrixWorld);let F=q.camera,X=N*F.zoom/(F.right-F.left),oe=O*F.zoom/(F.top-F.bottom),ie=I.attributes._flower_root&&I.attributes.flowerWind?.normalized,ce=ie||V&&!U.customDepthMaterial?.52:A+H*y.radius,ge,ee;if((ie||V)&&I.boundingBox&&!I.boundingBox.isEmpty()){E.multiplyMatrices(q.matrix,U.matrixWorld);let pe=E.elements;I.boundingBox.getCenter(f).applyMatrix4(E),I.boundingBox.getSize(T).multiplyScalar(.5),ge=(Math.abs(pe[0])*T.x+Math.abs(pe[4])*T.y+Math.abs(pe[8])*T.z)*N+ce*X,ee=(Math.abs(pe[1])*T.x+Math.abs(pe[5])*T.y+Math.abs(pe[9])*T.z)*O+ce*oe}else f.copy(y.center).applyMatrix4(q.matrix),ge=(y.radius+ce)*X,ee=(y.radius+ce)*oe;let le=Math.max(0,Math.floor(f.x*N-ge)-C),ve=Math.min(N,Math.ceil(f.x*N+ge)+C),ue=Math.max(0,Math.floor(f.y*O-ee)-C),xe=Math.min(O,Math.ceil(f.y*O+ee)+C);return isFinite(le+ue+ve+xe)?ve>le&&xe>ue?[le,ue,ve,xe]:[0,0,0,0]:null}let D=(U,q)=>!!L(U,q,1,1)&&!z4(y.center,y.radius*(1+H)+A,S),R=U=>(U[2]-U[0])*(U[3]-U[1]);function _(U,q){U[0]=Math.min(U[0],q[0]),U[1]=Math.min(U[1],q[1]),U[2]=Math.max(U[2],q[2]),U[3]=Math.max(U[3],q[3])}function B(U,q){if(!b.length)return 0;if(b.length===1)return R(b[0])/(U*q);let N=b[0].slice(),O=0;for(let V of b)_(N,V),O+=R(V);return b.length>1&&R(N)<=O&&(b.length=1,b[0]=N,O=R(N)),O/(U*q)}let P={builds:0,away:0,bare:!1,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},W=()=>{},j=U=>!!(U.userData.shadowDynamic||U.customDepthMaterial&&!U.userData.shadowStatic||U.isSkinnedMesh||U.morphTargetInfluences||d.has(U)),$=U=>{m.push(U,U.visible,U.side,U.shadowSide,U.alphaTest,U.map,U.alphaMap)};function ne(U){h.length=c.length=i.length=m.length=0;let q=t.shadow;m.push(q.mapSize.x,q.mapSize.y);for(let N of q.matrix.elements)m.push(N);U.traverseVisible(N=>{if(!N.castShadow||!(N.isMesh||N.isLine||N.isPoints))return;let O=u.get(N);if(O&&!d.has(N)&&!N.matrixWorld.equals(O.matrix)&&d.add(N),j(N)){i.push(N);return}h.push(N);let V=N.geometry;O&&O.index!==O0(N)&&c.push(N),m.push(N,V,V.drawRange.start,V.drawRange.count,N.frustumCulled,N.customDepthMaterial),Array.isArray(N.material)?N.material.forEach($):$(N.material)}),P.staticCasters=h.length,P.dynamicCasters=i.length}let Q=U=>U.isMesh&&!U.isInstancedMesh&&!U.isBatchedMesh&&!Array.isArray(U.material)&&!U.material.displacementMap&&(!U.customDepthMaterial||U.customDepthMaterial.userData.warped);function J(U,q,N){let O=null;for(let V of c){let I=V.userData.lod,F=u.get(V).index,X=O0(V);if(!Q(V)||!I||!I.far||!(F===I.far&&X===I.near||F===I.near&&X===I.far))return null;let oe=L(V,U,q,N,!0);if(!oe||!R(oe))return null;O?_(O,oe):O=oe}return O&&R(O)<.5*q*N?O:null}let ae=()=>{if(m.length!==x.length)return!0;for(let U=0;U<m.length;U++)if(m[U]!==x[U])return!0;return!1},te=(U,q)=>{let N=new Xn(U,q,{minFilter:yn,magFilter:yn});return N.texture.name="sun.shadowCache",N},re=(U,q)=>{let N=e.info.render,O=N.triangles,V=N.calls;U(),q.tris=N.triangles-O,q.calls=N.calls-V};return r.render=function(U,q,N){let O=n.shadowCache===!1||this.type===q1;if(O&&v&&(v.dispose(),v=null,x.length=0),O||!this.enabled||!this.autoUpdate&&!this.needsUpdate||U.length!==1||U[0]!==t)return s.call(this,U,q,N);let V=t.shadow,I=V.mapSize.x,F=V.mapSize.y,X=e.getRenderTarget(),oe=e.getActiveCubeFace(),ie=e.getActiveMipmapLevel();if(V.map||(V.map=te(I,F),V.map.texture.name=t.name+".shadowMap",V.camera.updateProjectionMatrix()),V.updateMatrices(t),(!v||v.width!==I||v.height!==F)&&(v&&v.dispose(),v=te(I,F),z=!0,P.reason="size"),o&&o.value<.01&&V.map&&k===V.map&&n.shadowRest!==!1){P.away=1,P.rests=!0,P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}if(P.rests=!1,ne(q),ae()&&(z=!0,P.reason=P.reason||"casters"),g.clear(),P.bare=!1,N?.isPerspectiveCamera&&n.shadowSight!==!1&&!n.shadowHold&&n.shadowEveryFrame!==!1){E4(N),V.camera.getWorldDirection(S);for(let xe of i)D(xe,V)&&g.add(xe);let ue=g.size===i.length;for(let xe=0;ue&&xe<h.length;xe++)ue=D(h[xe],V);P.bare=ue,ue&&o&&(o.value=0)}b.length=0;for(let[ue,xe]of w)g.has(ue)||(b.push(xe),w.delete(ue));if(z||c.length){let ue=z||n.shadowPartial===!1?null:J(V,I,F);if(ue){let[pe,Ee,Me,Le]=ue;v.scissor.set(pe,Ee,Me-pe,Le-Ee),v.scissorTest=!0;for(let Ne of h){let nt=Q(Ne)&&L(Ne,V,I,F,!0);nt&&(nt[0]>=Me||nt[1]>=Le||nt[2]<=pe||nt[3]<=Ee)&&p.push(Ne)}}let xe=V.map;V.map=v;for(let pe of i)pe.castShadow=!1;for(let pe of p)pe.castShadow=!1;try{this.needsUpdate=!0,re(()=>s.call(this,U,q,N),P.build)}finally{for(let pe of i)pe.castShadow=!0;for(let pe of p)pe.castShadow=!0;p.length=0,V.map=xe,v.scissorTest=!1}for(let pe of h){let Ee=u.get(pe);Ee?(Ee.matrix.copy(pe.matrixWorld),Ee.index=O0(pe)):u.set(pe,{matrix:pe.matrixWorld.clone(),index:O0(pe)})}x.length=0;for(let pe of m)x.push(pe);z=!1,P.builds++,P.builtAt=performance.now(),P.lastReason=P.reason||"indices",P.reason="",ue?b.push(ue):M=!0}let ce=M||n.shadowPartial===!1||V.map!==k?1:B(I,F),ge=ce>.5;if(k=V.map,P.copied=ge?1:ce,ge&&w.clear(),P.away=g.size,g.size){let ue=0;for(let xe of i)g.has(xe)||(i[ue++]=xe);i.length=ue}if(!i.length&&!b.length&&!ge){P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}e.setRenderTarget(V.map);let ee=e.properties,le=e.state;if(le.setScissorTest(!1),le.bindFramebuffer(a.READ_FRAMEBUFFER,ee.get(v).__webglFramebuffer),le.bindFramebuffer(a.DRAW_FRAMEBUFFER,ee.get(V.map).__webglFramebuffer),ge)a.blitFramebuffer(0,0,I,F,0,0,I,F,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let ue of b)a.blitFramebuffer(ue[0],ue[1],ue[2],ue[3],ue[0],ue[1],ue[2],ue[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);le.bindFramebuffer(a.READ_FRAMEBUFFER,null),le.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),M=!1;for(let ue of i){let xe=L(ue,V,I,F);if(!xe){M=!0;break}R(xe)&&w.set(ue,xe)}l.children=i;let ve=e.clear;e.clear=W;try{this.needsUpdate=!0,re(()=>s.call(this,U,l,N),P.frame)}finally{e.clear=ve,l.children=[]}e.setRenderTarget(X,oe,ie),this.needsUpdate=!1},{stats:P,invalidate:(U="invalidate")=>{z=!0,P.reason=U},get cache(){return v}}}function kh(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,s=r[0]/o[0],a=r[4]/o[5];if(!(-r[8]+s*o[8]+a*o[9]>Math.abs(s)+Math.abs(a)))return!1;let d=0;for(let h of n.uBranch.value)d=Math.max(d,h.length());let u=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+u}var T4=18/36;function I0(e){return 2*Math.atan(T4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(I0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var o1=-.135;function k4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(o1+t*(-.2068-o1))*n}var Rh=.122,T7={w:3840,h:1600,ax:3840*(.5-o1),ay:1600*(.5+Rh)};function _h({canvas:e}){let t=new pi(I0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Rh,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,k4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new Z(3,4.45,120),s=new Z(8,4.45,0);t.position.copy(r);let a=null,l=null,d={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>l||=import("./OrbitControls-6KGTPVU4.js").then(({OrbitControls:b})=>{let w=new b(t,e);w.target=d.target,w.enableDamping=!0,w.dampingFactor=.06,w.minDistance=6,w.maxDistance=320,w.maxPolarAngle=Math.PI*.495,w.enabled=!h.on,a=w}),h=null,c=()=>{};function p(b){h=b.FLY,c=()=>b.syncFromCamera()}function i(b,w,g,S,y,f){return t.position.set(b,w,g),t.lookAt(S,y,f),c(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function m(b){if(h.on=b==="fly",h.on)d.update(),c(),a&&(a.enabled=!1);else{let g=new Z;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):u().catch(S=>{l=null,console.error("the orbit camera did not load",S)})}let w=document.getElementById("c-cam");w&&w.value!==b&&(w.value=b)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=I0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,c();let b=document.getElementById("c-cam");b&&(b.value="fly")}let v=1.33;function z(){x(),t.position.lerpVectors(s,r,v),d.target.copy(s)}return{camera:t,controls:d,heroFov:I0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:i,setCamMode:m,restoreHero:x,restoreDefault:z,bindFly:p}}var fo=.008333333333333333,R4=fo*fo,n1=Math.exp(-.7*fo),_4=28,Us=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(u,h,c)=>{let p=Math.hypot(...[0,1,2].map(i=>o[u*3+i]-o[h*3+i]));s.push({a:u,b:h,length:p,compliance:c})};for(let u=0;u<n;u++)for(let h=0;h<t;h++){let c=u*t+h;h+1<t&&a(c,c+1,1e-8),u+1<n&&a(c,c+t,1e-8),h+1<t&&u+1<n&&(a(c,c+t+1,5e-8),a(c+1,c+t,5e-8)),h+2<t&&a(c,c+2,2e-4),u+2<n&&a(c,c+2*t,2e-4)}let l=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/R4,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=r[0],c=1/0;for(let p of r){let i=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[p*3+m]));i<c&&(c=i,h=p)}this.tetherPin[u]=h*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=fo;)this.substep(n,o),this.accumulator-=fo}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:l,nx:d,ny:u}=this,h=a.length;r.set(o),this.time+=fo;let c=this.time*2.6,p=this.time*4.3;for(let y=0,f=0,E=0;y<h;y++,++E===d&&(E=0,f++)){let T=y*3;if(!a[y]){o[T]=l[T],o[T+1]=l[T+1],o[T+2]=l[T+2],s[T]=s[T+1]=s[T+2]=0;continue}let M=E>0?T-3:T,k=E+1<d?T+3:T,A=f>0?T-3*d:T,H=f+1<u?T+3*d:T,C=r[k]-r[M],L=r[k+1]-r[M+1],D=r[k+2]-r[M+2],R=r[H]-r[A],_=r[H+1]-r[A+1],B=r[H+2]-r[A+2],P=L*B-D*_,W=D*R-C*B,j=C*_-L*R,$=Math.sqrt(P*P+W*W+j*j)||1;P/=$,W/=$,j/=$;let ne=t(r[T],r[T+1],r[T+2]),Q=ne[0],J=ne[1],ae=Q-s[T],te=-s[T+1],re=J-s[T+2],Y=ae*P+te*W+re*j,U=Math.sqrt(Q*Q+J*J),q=Math.max(0,Math.min(1,(3.5-U)/1.5)),N=1+3*q*q*(3-2*q),O=l[T]*.72+l[T+2]*.61,V=q*Math.min(1.3,U*1.35)*(.72*Math.sin(c+O+l[T+1]*.65)+.28*Math.sin(p+O*1.7-l[T+1]*1.2)),I=Y+V,F=Math.max(-28,Math.min(28,1.05*N*I*Math.abs(I))),X=(.06+.18*Math.min(10,Math.sqrt(ae*ae+te*te+re*re)))*(1+1.8*q);s[T]=(s[T]+(F*P+X*(ae-Y*P))*fo)*n1,s[T+1]=(s[T+1]+(F*W+X*(te-Y*W)-9.81)*fo)*n1,s[T+2]=(s[T+2]+(F*j+X*(re-Y*j))*fo)*n1,o[T]+=s[T]*fo,o[T+1]+=s[T+1]*fo,o[T+2]+=s[T+2]*fo}let{ends:i,give:m,length:x,alpha:v,lambda:z,share:b,tetherPin:w,tetherLength:g}=this,S=x.length;z.fill(0);for(let y=0;y<_4;y++){for(let f=0;f<S;f++){let E=i[f*2],T=i[f*2+1],M=o[T]-o[E],k=o[T+1]-o[E+1],A=o[T+2]-o[E+2],H=Math.sqrt(M*M+k*k+A*A)||1e-9,C=(x[f]-H-v[f]*z[f])*b[f];z[f]+=C;let L=C/H,D=m[f*2]*L,R=m[f*2+1]*L;o[E]-=D*M,o[E+1]-=D*k,o[E+2]-=D*A,o[T]+=R*M,o[T+1]+=R*k,o[T+2]+=R*A}for(let f=0;f<h;f++)if(a[f]){let E=f*3,T=w[f],M=g[f],k=o[E]-l[T],A=o[E+1]-l[T+1],H=o[E+2]-l[T+2],C=k*k+A*A+H*H;if(C>M*M){let L=M/Math.sqrt(C);o[E]=l[T]+k*L,o[E+1]=l[T+1]+A*L,o[E+2]=l[T+2]+H*L}o[E+1]<n&&(o[E+1]=n)}}for(let y=0;y<h;y++)if(a[y]){let f=y*3;s[f]=(o[f]-r[f])/fo,s[f+1]=(o[f+1]-r[f+1])/fo,s[f+2]=(o[f+2]-r[f+2])/fo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Ah(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),A4(e)}function A4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new _e).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new et().setFromObject(e)}function Lh(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,l,d]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(c,p,i)=>e[c+i]-e[p+i],h=[0,1,2].map(c=>{let p=(c+1)%3,i=(c+2)%3;return u(d,l,p)*u(a,l,i)-u(d,l,i)*u(a,l,p)});for(let c of[a,l,d])for(let p=0;p<3;p++)r[c+p]+=h[p]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),l=n.get(a);if(!l){n.set(a,[[s]]);continue}let d=l.find(([u])=>r[u*3]*r[s*3]+r[u*3+1]*r[s*3+1]+r[u*3+2]*r[s*3+2]>.15);d?d.push(s):l.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Dh(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let d=n+1;d<a;d++){let u=t[d]*3;o+=e[u],r+=e[u+1],s+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=l,r*=l,s*=l;for(let d=n+1;d<a;d++){let u=t[d]*3;e[u]=o,e[u+1]=r,e[u+2]=s}}}function L4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let l=0;l<o.length;l++){let d=n[l];o[l]=d.id,a[l]=d.blend,r.set(d.keys,l*4),s.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var D4=1/30;function Hh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),l=s.count;o.updateWorldMatrix(!0,!1);for(let L=0;L<l;L++)a[L*3+1]=-s.getZ(L),a[L*3+2]=s.getY(L);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),h=new e.Vector3(u.z,0,-u.x),c=L=>.208+.12*L*L,p=new Uint8Array(l),i=Int32Array.from({length:l},(L,D)=>D),m=L=>{for(;i[L]!==L;)i[L]=i[i[L]],L=i[L];return L},x=(L,D)=>{p[L]&&p[D]&&(i[m(L)]=m(D))},v=new Map;for(let L=0;L<l;L++){L%2048||(yield);let D=a[L*3],R=a[L*3+2];if(p[L]=Math.abs(D)<.858&&R<c(D)-.012,!p[L])continue;let _=D>.704?1:0,B=Math.round(D*1e4),P=Math.round(a[L*3+1]*1e4),W=Math.round(R*1e4),j=Math.abs(B)<5e4&&Math.abs(P)<5e4&&Math.abs(W)<5e4?(((B+5e4)*100001+(P+5e4))*100001+(W+5e4))*2+_:`${B},${P},${W},${_}`;v.has(j)?x(L,v.get(j)):v.set(j,L)}let z=r.index?.array||Uint32Array.from({length:l},(L,D)=>D);for(let L=0;L<z.length;L+=3)for(let D=0;D<3;D++){!D&&!(L%6144)&&(yield);let R=z[L+D],_=z[L+(D+1)%3];a[R*3]>.704==a[_*3]>.704&&x(R,_)}let b=new Map;for(let L=0;L<l;L++){if(L%4096||(yield),!p[L])continue;let D=m(L);b.has(D)||b.set(D,[]),b.get(D).push(L)}let w=[...b.values()].filter(L=>L.length>150),g=.004,S=.003,y=new Map,f=new Uint8Array(l),E=(L,D,R)=>Math.abs(L)<5e4&&Math.abs(D)<5e4&&Math.abs(R)<5e4?((L+5e4)*100001+(D+5e4))*100001+(R+5e4):`${L},${D},${R}`,T=0;for(let L=0;L<w.length;L++)for(let D of w[L]){T++%1024||(yield),f[D]=1;let R=E(Math.floor(a[D*3]/g),Math.floor(a[D*3+1]/g),Math.floor(a[D*3+2]/g));y.has(R)||y.set(R,[]),y.get(R).push({id:D,garment:L})}for(let L=0;L<l;L++)if(p[L]&&!f[L]){T++%384||(yield);let D=a[L*3],R=a[L*3+1],_=a[L*3+2],B=Math.floor(D/g),P=Math.floor(R/g),W=Math.floor(_/g),j=-1,$=S*S;for(let ne=-1;ne<=1;ne++)for(let Q=-1;Q<=1;Q++)for(let J=-1;J<=1;J++)for(let ae of y.get(E(B+ne,P+Q,W+J))||[]){let te=ae.id*3,re=D-a[te],Y=R-a[te+1],U=_-a[te+2],q=re*re+Y*Y+U*U;q<$&&($=q,j=ae.garment)}j>=0&&w[j].push(L)}yield,Ah(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let M=new Int8Array(l).fill(-1);w.forEach((L,D)=>{for(let R of L)M[R]=D});let k=this.line=ju(r,L=>M[L]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let L of w){let D=1/0,R=-1/0,_=1/0;for(let ae of L)D=Math.min(D,a[ae*3]),R=Math.max(R,a[ae*3]),_=Math.min(_,a[ae*3+2]);let B=d.getMaxScaleOnAxis(),P=(R-D)*B,W=Math.max(5,Math.ceil(P/.09)+1),j=Math.max(5,Math.ceil((c((D+R)/2)-_)*B/.09)+1),$=[],ne=new e.Vector3;for(let ae=0;ae<j;ae++)for(let te=0;te<W;te++){let re=D+(R-D)*te/(W-1),Y=ae/(j-1);ne.set(re,0,c(re)+(_-c(re))*Y).applyMatrix4(d),$.push(...ne.toArray())}let Q=new Us({nx:W,ny:j,positions:$,pins:[0,W-1]}),J=[];for(let ae of L){T++%1024||(yield);let te=a[ae*3],re=a[ae*3+2],Y=Math.max(0,Math.min(W-1.00001,(te-D)/(R-D)*(W-1))),U=Math.max(0,Math.min(j-1.00001,(c(te)-re)/(c(te)-_)*(j-1))),q=Math.floor(Y),N=Math.floor(U),O=Y-q,V=U-N,I=[N*W+q,N*W+q+1,(N+1)*W+q,(N+1)*W+q+1],F=[(1-O)*(1-V),O*(1-V),(1-O)*V,O*V],X=(c(te)-re)*B,oe=Math.min(1,Math.max(0,(X-.03)/.09));J.push({id:ae,keys:I,weights:F,blend:oe})}this.garments.push({patch:Q,binding:J,normal:h}),A.push({ids:L,w:(R-D)*B,x:(D+R)/2,at:ae=>[(a[ae*3]-D)*B,(c(a[ae*3])-a[ae*3+2])*B]})}yield;let H=Iu(l,A.sort((L,D)=>L.x-D.x),r.index?.array),C=A.map(L=>{let D=Math.ceil(L.w*100)+1,R=new Float64Array(D),_=new Uint16Array(D);for(let B of L.ids)if(H[B*4+1]<900){let W=Math.min(D-1,Math.floor(H[B*4]/100));R[W]+=H[B*4+2],_[W]++}return B=>{let P=B*100-.5,W=Math.floor(P),j=$=>{for(let ne=0;ne<9;ne++)for(let Q of[$-ne,$+ne])if(Q>=0&&Q<D&&_[Q])return R[Q]/_[Q];return 0};return j(W)+(j(W+1)-j(W))*(P-W)}});for(let L of k.strays){let D=-1,R=null,_=.1;A.forEach((B,P)=>{let W=B.at(L),j=Math.max(-W[0],W[0]-B.w,0);(j<_||j===_&&D>=0&&B.w<A[D].w)&&(_=j,D=P,R=[Math.min(B.w,Math.max(0,W[0])),Math.max(0,W[1])])}),D>=0&&(H[L*4]=R[0]*1e4,H[L*4+1]=R[1]*1e4,H[L*4+2]=C[D](R[0]),H[L*4+3]=D+2)}r.setAttribute("aCloth",new e.BufferAttribute(H,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,D)=>L+D.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,c)=>c);r.onmessage=h=>{let c=h.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let p=new Float32Array(c.data),i=p.length,m=this.from;if(!this.to)this.from=p.slice();else if(this.alpha===1)this.from=this.to;else{let z=this.from,b=this.to,w=this.alpha;for(let g=0;g<i;g++)z[g]+=(b[g]-z[g])*w;m=b}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=p,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=m?m.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=L4(this),u=[a.buffer,l.buffer];for(let h of d)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:l,index:a,garments:d,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,D4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let l=this.from,d=this.to,u=this.alpha,h=this.position.array,c=this.normal.array,p=this.affected;for(let i=0;i<p.length;i++){let m=p[i]*3,x=i*6;h[m]=l[x]+(d[x]-l[x])*u,h[m+1]=l[x+1]+(d[x+1]-l[x+1])*u,h[m+2]=l[x+2]+(d[x+2]-l[x+2])*u;let v=l[x+3]+(d[x+3]-l[x+3])*u,z=l[x+4]+(d[x+4]-l[x+4])*u,b=l[x+5]+(d[x+5]-l[x+5])*u,w=Math.sqrt(v*v+z*z+b*b)||1;c[m]=v/w,c[m+1]=z/w,c[m+2]=b/w}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(o,t);for(let{id:d,keys:u,weights:h,blend:c}of l)for(let p=0;p<3;p++){let i=0;for(let m=0;m<4;m++)i+=(a.x[u[m]*3+p]-a.rest[u[m]*3+p])*h[m];r[d*3+p]=this.rest[d*3+p]+i*c,s[d*3+p]=this.restNormal[d*3+p]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Dh(this.normal.array,this.joined||=Lh(this.rest,this.mesh.geometry.index.array))}}}function Bh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Z(.9207,.3903,0)}},s=e;function a(g,S){let y=Math.sin(g*127.1+S*311.7)*43758.5453;return y-Math.floor(y)}let l=new Float64Array(256*6).fill(NaN);function d(g,S,y){l[g]=S,l[g+1]=y,l[g+2]=a(S,y),l[g+3]=a(S+1,y),l[g+4]=a(S,y+1),l[g+5]=a(S+1,y+1)}function u(g,S){let y=((S&15)*16+(g&15))*6;return(l[y]!==g||l[y+1]!==S)&&d(y,g,S),y+2}function h(g,S){let y=Math.floor(g),f=Math.floor(S),E=g-y,T=S-f;E=E*E*(3-2*E),T=T*T*(3-2*T);let M=u(y,f),k=l[M],A=l[M+1],H=l[M+2],C=l[M+3];return(k*(1-E)+A*E)*(1-T)+(H*(1-E)+C*E)*T}let c=new Float64Array(8),p=(g,S)=>{c[g]=l[S],c[g+1]=l[S+1],c[g+2]=l[S+2],c[g+3]=l[S+3]},i=Xa.toHalfFloat;function m(){let g=0,S=0;for(;g===0;)g=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Be(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+y*Math.sqrt(g)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,S,y,f){return x.x=g,x.y=S,x.z=y,this.atPoint(x,f)},atPoint({x:g,y:S,z:y},f){let E=this.dir,T=g*E.x+y*E.y-this.adv,M=-g*E.y+y*E.x,k=h(T*.04,M*.1),A=h(T*.17+7.3,M*.24-3.1),H=.45+1*k+.35*(A-.5),C=.55+.45*Math.min(Math.max((S-s+.4)/5,0),1),L=this.U*H*C,D=(A-.5)*.45,R=Math.cos(D),_=Math.sin(D);return f.x=L*(E.x*R-E.y*_),f.y=L*(E.x*_+E.y*R),f}},z={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Be},uSize:{value:new Be(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let y=0;y<this.H;y++)for(let f=0;f<this.W;f++)this.w0[y*this.W+f]=2*Math.PI*(1.15+.09*(h(f*.11,y*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new Yn(this.data,this.W,this.H,Xr,Kn),this.tex.minFilter=this.tex.magFilter=nn,this.tex.wrapS=this.tex.wrapT=fi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:S,H:y,d:f,v:E,w0:T,data:M}=this,k=this.uSize.value.x/S,A=this.uSize.value.y/y,H=this.uMin.value.x,C=this.uMin.value.y,L=.38,D=.7,R=.16,_=3,B=v.dir.x,P=v.dir.y,W=v.adv,j=v.U,$=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),ne=.35,Q=(1-ne)*1.05*v.mean*v.mean*$*$,J=D*Q*B,ae=D*Q*P,te=D*ne,re=NaN,Y=NaN,U=NaN,q=NaN;for(let N=0;N<y;N++){let O=C+(N+.5)*A,V=O*P,I=O*B;for(let F=0;F<S;F++){let X=N*S+F,oe=X*2,ie=H+(F+.5)*k,ce=ie*B+V-W,ge=-ie*P+I,ee=ce*.04,le=ge*.1,ve=Math.floor(ee),ue=Math.floor(le);ee-=ve,le-=ue,ee=ee*ee*(3-2*ee),le=le*le*(3-2*le),(ve!==re||ue!==Y)&&(re=ve,Y=ue,p(0,u(ve,ue)));let xe=(c[0]*(1-ee)+c[1]*ee)*(1-le)+(c[2]*(1-ee)+c[3]*ee)*le;ee=ce*.17+7.3,le=ge*.24-3.1,ve=Math.floor(ee),ue=Math.floor(le),ee-=ve,le-=ue,ee=ee*ee*(3-2*ee),le=le*le*(3-2*le),(ve!==U||ue!==q)&&(U=ve,q=ue,p(4,u(ve,ue)));let pe=(c[4]*(1-ee)+c[5]*ee)*(1-le)+(c[6]*(1-ee)+c[7]*ee)*le,Ee=j*(.45+1*xe+.35*(pe-.5))*$,Me=(pe-.5)*.45,Le=Math.cos(Me),Ne=Math.sin(Me),nt=Ee*(B*Le-P*Ne),ft=Ee*(B*Ne+P*Le),bt=Math.sqrt(nt*nt+ft*ft),ye=T[X],We=F>0?oe-2:oe,Ue=F<S-1?oe+2:oe,Rt=N>0?oe-2*S:oe,rt=N<y-1?oe+2*S:oe,St=f[We]+f[Ue]+f[Rt]+f[rt]-4*f[oe],Mt=f[We+1]+f[Ue+1]+f[Rt+1]+f[rt+1]-4*f[oe+1],_t=J+te*bt*nt-ye*ye*f[oe]-2*L*ye*E[oe]+_*St,$e=ae+te*bt*ft-ye*ye*f[oe+1]-2*L*ye*E[oe+1]+_*Mt;E[oe]+=_t*g,E[oe+1]+=$e*g,f[oe]+=E[oe]*g,f[oe+1]+=E[oe+1]*g;let Ct=Math.sqrt(f[oe]*f[oe]+f[oe+1]*f[oe+1]);Ct>R&&(f[oe]*=R/Ct,f[oe+1]*=R/Ct),M[X*4]=i(f[oe]),M[X*4+1]=i(f[oe+1]),M[X*4+2]=i(bt)}}this.tex.needsUpdate=!0}},b=new Be,w=Hh(He,(g,S,y)=>(v.at(g,S,y,b),[b.x,b.y]),n?null:{url:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:z,Cloth:w}}function Ch({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,l=0,d=0,u="loading",h=i=>{if(!Number.isFinite(i))return;a=Math.max(a,Math.min(1,i));let m=a===1?100:Math.min(99,Math.round(a*100));m!==s&&(s=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},c=i=>{Number.isFinite(i)&&(l=Math.max(l,i),h(l))},p=i=>{clearInterval(d),d=setInterval(()=>{if(a>=i-5e-4){clearInterval(d);return}h(Math.max(l,a+(i-a)*.08))},120)};return h(.02),e(i=>{if(i.type==="progress"&&i.total)c(.02+.43*Math.min(1,i.loaded/i.total));else if(i.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[i.stage];m&&typeof i.frac=="number"?(clearInterval(d),c(m[0]+(m[1]-m[0])*Math.min(1,i.frac))):m&&(c(m[0]),p(i.stage==="warming"?.855:m[1]))}else i.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",i=>{i.origin!==location.origin||i.source!==window.parent||!i.data||u==="done"||i.data.isola==="progress"&&typeof i.data.f=="number"&&c(Math.min(.99,i.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Ph=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Fh=e=>Math.atan2(Math.sin(e),Math.cos(e)),H4=1.9;function Wh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:l,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(q=innerWidth/innerHeight)=>{let N=Ph((q-.5)/1.1),O=u.tall,V=u.wide,I=O.fov+(V.fov-O.fov)*N,F=2*Math.atan(Math.tan(u.open*Math.PI/180)/q)*180/Math.PI;return{fov:Math.min(I,Math.max(32,F)),pitch:O.pitch+(V.pitch-O.pitch)*N}},c=0,p=q=>{q===c&&!q||(c=q,d(q,h().fov,u.near))},i=null,m=[],x="free",v=null,z=new vf,b=new Be;function w(q){q.updateWorldMatrix(!0,!1);let N=q.geometry;N.boundingBox||N.computeBoundingBox();let O=N.boundingBox.clone(),V=N.attributes.position,I=-1/0,F=new Z,X=(O.max.x-O.min.x)*.2,oe=(O.min.z+O.max.z)/2;if(V&&V.array)for(let ee=0;ee<V.count;ee++)F.fromBufferAttribute(V,ee),Math.abs(F.x)<X&&F.z>oe&&F.y>I&&(I=F.y);Number.isFinite(I)||(I=O.min.y+(O.max.y-O.min.y)*.4);let ie=q.matrixWorld.clone(),ce=new Z(0,I,oe+(O.max.z-oe)*.15).applyMatrix4(ie),ge=new Z().setFromMatrixColumn(ie,2);ge.y=0,ge.normalize(),i={mat:ie,inv:ie.clone().invert(),bb:O,seat:ce,fwd:ge}}function g(q,N=0){q.updateWorldMatrix(!0,!1);let O=q.geometry;O.boundingBox||O.computeBoundingBox();let V=O.boundingBox.clone();N&&V.expandByScalar(-N),m.push({inv:q.matrixWorld.clone().invert(),bb:V})}let S=new Z,y=new Z,f=new et,E=new J1,T=new Z;function M(q,N,O,V,I){if(S.copy(O.origin).applyMatrix4(q),y.copy(O.direction).transformDirection(q),f.copy(N),V){let F=new Z().setFromMatrixColumn(I,0).length(),X=new Z().setFromMatrixColumn(I,1).length(),oe=new Z().setFromMatrixColumn(I,2).length();f.min.x-=V/F,f.max.x+=V/F,f.min.y-=V/X,f.max.y+=V/X,f.min.z-=V/oe,f.max.z+=V/oe}return E.set(S,y),E.intersectBox(f,T)?T.applyMatrix4(q.clone().invert()).distanceTo(O.origin):1/0}function k(q,N,O){if(!i||!l())return!1;let V=t.getBoundingClientRect();b.set((q-V.left)/V.width*2-1,-((N-V.top)/V.height)*2+1),e.updateMatrixWorld(),z.setFromCamera(b,e);let I=z.ray,F=i.seat.distanceTo(I.origin),X=V.height/2/Math.tan(e.fov*Math.PI/360),oe=Math.max(.05,(O?14:4)*F/X),ie=M(i.inv,i.bb,I,oe,i.mat);if(!Number.isFinite(ie))return!1;for(let ce of m)if(M(ce.inv,ce.bb,I,0,null)<ie-.3)return!1;if(s()){let ce=s(),ge=I.origin.x-ce.x,ee=I.origin.z-ce.z,le=I.direction.x,ve=I.direction.z,ue=le*le+ve*ve,xe=2*(ge*le+ee*ve),pe=ge*ge+ee*ee-.6*.6,Ee=xe*xe-4*ue*pe;if(ue>1e-9&&Ee>0){let Me=(-xe-Math.sqrt(Ee))/(2*ue);if(Me>0&&Me<ie-.3&&I.origin.y+I.direction.y*Me<ce.top)return!1}}return!0}let A=(q,N,O,V=new Z)=>V.set(i.seat.x+i.fwd.x*O-i.fwd.z*q,i.seat.y+N,i.seat.z+i.fwd.z*O+i.fwd.x*q),H=()=>Math.atan2(-i.fwd.x,-i.fwd.z);function C(q,N,O=new Z){A(0,u.up+Math.sin(N)*u.nod,u.ahead,O);let V=u.lean+u.dip*Ph((-N-.15)/.75);return O.x+=Math.sin(q)*V,O.z+=Math.cos(q)*V,O}let L=()=>{let q=H(),{pitch:N}=h();return{pos:C(q,N),yaw:q,pitch:N}};function D(){let q=new Z;i.mat.decompose(new Z,new Ut,q);let N=i.seat.clone().applyMatrix4(i.inv),O=A(0,0,(i.bb.max.z-N.z)*q.z+H4+.35),V=s();if(V){let I=O.x-V.x,F=O.z-V.z,X=Math.hypot(I,F);if(X<V.r+.2){let oe=(V.r+.2)/Math.max(X,.001);O.x=V.x+I*oe,O.z=V.z+F*oe}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let R=q=>(q=Math.pow(q,.85),q*q*q*(q*(6*q-15)+10));function _(q){let N=0;for(let oe=1;oe<q.length;oe++)N+=Math.hypot(q[oe].x-q[oe-1].x,q[oe].z-q[oe-1].z);let O=Math.min(600,Math.max(8,Math.ceil(N/.08))),V=N/O,I=[q[0]],F=1,X=0;for(let oe=1;oe<O;oe++){let ie=q[F-1],ce=q[F],ge=Math.hypot(ce.x-ie.x,ce.z-ie.z);for(;oe*V-X>ge&&F<q.length-1;)X+=ge,F++,ie=ce,ce=q[F],ge=Math.hypot(ce.x-ie.x,ce.z-ie.z);let ee=(oe*V-X)/(ge||1);I.push({x:ie.x+(ce.x-ie.x)*ee,z:ie.z+(ce.z-ie.z)*ee})}if(I.push(q.at(-1)),q.length>2)for(let oe=Math.ceil(2*(.4/V)**2)+6;oe--;){let ie=I[0];for(let ce=1;ce<O;ce++){let ge=I[ce];I[ce]={x:ge.x*.5+(ie.x+I[ce+1].x)*.25,z:ge.z*.5+(ie.z+I[ce+1].z)*.25},ie=ge}}return{p:I,L:N}}let B=.8,P=new Z;function W(q,N,O,V,I=Fh(N.yaw-n.yaw)){let F=(V==="seated"?n.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),v={lens:c,T:O,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:I,end:N,way:O?_([{x:e.position.x,z:e.position.z},...q,{x:N.pos.x,z:N.pos.z}]):null,coast:F,t:0,next:V}}function j(q){let N=q.x-i.seat.x,O=q.z-i.seat.z,V=i.fwd,I=-N*V.z+O*V.x,F=N*V.x+O*V.z,X=s(),oe=I<0?-1:1,ie=[];if(F<.9&&!(Math.abs(I)<1.2&&F>.2)){if(X){let ce=A(oe*2.1,0,-.3),ge=ce.x-q.x,ee=ce.z-q.z,le=Math.min(1,Math.max(0,((X.x-q.x)*ge+(X.z-q.z)*ee)/(ge*ge+ee*ee||1)));Math.hypot(q.x+ge*le-X.x,q.z+ee*le-X.z)<1.1&&(oe=-oe)}(Math.abs(I)<1.6||F<-.6)&&ie.push(A(oe*2.15,0,-.3)),ie.push(A(oe*1.35,0,.95))}else F>1.1&&ie.push(A(Math.max(-.5,Math.min(.5,I)),0,.9));return{list:ie,way:oe}}function $(){let{list:q,way:N}=j(e.position),O=L(),V=Fh(O.yaw-n.yaw);Math.abs(V)>2.6&&V*N>0&&(V-=N*2*Math.PI);let I=0,F=e.position;for(let X of[...q,O.pos])I+=Math.hypot(X.x-F.x,X.z-F.z),F=X;W(q,O,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(I,.62),2.2+.75*Math.abs(V))),"seated",V)}function ne(q){!i||x==="in"||x==="seated"||(x="in",a(!0),q?(W([],L(),0,"seated"),J(0)):$())}function Q(){if(x!=="seated"&&x!=="in")return;let q=x==="seated"||e.position.distanceTo(i.seat)<1.6,N=D(),O=q?[]:j(e.position).list;W(O,N,q?1.7:2.2,"free"),x="out",a(!1)}function J(q){if(x!=="free"){if((x==="seated"||x==="in")&&o()&&Q(),n.vel.set(0,0,0),v){let N=v;N.t=Math.min(N.T,N.t+q);let O=N.T>0?N.t/N.T:1,V=R(O),{from:I,end:F}=N;if(O<1){let{p:X}=N.way,oe=N.t<B?N.t*(1-N.t/B)**3:0,ie=V*(X.length-1),ce=Math.min(X.length-2,Math.floor(ie)),ge=ie-ce;P.copy(e.position),e.position.set(X[ce].x+(X[ce+1].x-X[ce].x)*ge+N.coast.x*oe,I.y+(F.pos.y-I.y)*V,X[ce].z+(X[ce+1].z-X[ce].z)*ge+N.coast.z*oe),q>0&&P.subVectors(e.position,P).divideScalar(q),n.yaw=I.yaw+N.turn*V,n.pitch=I.pitch+(F.pitch-I.pitch)*V}else e.position.copy(F.pos),n.yaw=I.yaw+N.turn,n.pitch=F.pitch,P.set(0,0,0);n.lookX=n.lookY=0,p(N.lens+((N.next==="seated"?1:0)-N.lens)*V),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N.t>=N.T&&(x=N.next,v=null);return}x==="seated"&&(p(1),n.pitch=Math.max(u.down,Math.min(u.high,n.pitch)),C(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ae=null,te=0,re=0,Y=!1;t.addEventListener("pointerdown",q=>{q.isPrimary&&q.button===0&&(ae={id:q.pointerId,x:q.clientX,y:q.clientY,t:performance.now()})}),addEventListener("pointerup",q=>{let N=ae;if(ae=null,!N||q.pointerId!==N.id)return;let O=q.pointerType!=="mouse",V=O?12:6;Math.hypot(q.clientX-N.x,q.clientY-N.y)>V||performance.now()-N.t>600||x==="free"&&k(q.clientX,q.clientY,O)&&ne(!1)}),t.addEventListener("pointermove",q=>{if(q.pointerType!=="mouse"||q.buttons){Y&&U(!1);return}let N=q.clientX,O=q.clientY,V=()=>{te=performance.now(),U(x==="free"&&k(N,O,!1))};clearTimeout(re),performance.now()-te>60?V():re=setTimeout(V,60)}),t.addEventListener("pointerleave",()=>U(!1));function U(q){q!==Y&&(Y=q,document.body.classList.toggle("over-bench",q))}return{addBench:w,addOccluder:g,tick:J,sit:ne,stand:Q,pose:L,headAt:C,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,p(0),a(!1))},refit(){c&&d(c,h().fov,u.near)},lens:h,get state(){return x},ready:()=>!!i&&l(),far:q=>i?Math.hypot(q.x-i.seat.x,q.z-i.seat.z):1/0,get info(){return i&&{seat:i.seat.toArray(),fwd:i.fwd.toArray(),ground:r(i.seat.x,i.seat.z)}},LOOK:u}}function Nh(e,t){let n=e.matrixWorld.clone().invert(),o=new _e,r=ki(n),s=new Yt,a=new et,l=new Z,d=new Z,u=[],h=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),l.setFromMatrixPosition(o);let z=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!z||l.y<.2||l.y>3.2)return 0;let b=t.z[z>0?1:0];if(Math.abs(l.z-b)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let w=0;w<4;w++)if(d.set(w&1?1:-1,w&2?1:-1,-1).applyMatrix4(o),(d.z-b)*z<.1||(d.sub(l),d.z*z>=0)||(d.multiplyScalar((b-.4*z-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return z}function p(v){v?.visible&&(v.visible=!1,u.push(v))}function i(v,z){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let b=h.get(v);b||(v.updateWorldMatrix(!0,!1),b=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),h.set(v,b)),(z>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&p(v)}function m(v,z,b,w,g){let S=c(v);if(S){if(p(z),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let y=t.z[S>0?1:0],f=(E,T)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,T)),S>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:T}of g)f(E,T);for(let E of b)f(E.mesh,1.05);for(let E of w)for(let T of E.meshes)f(T,1.05);return}for(let y of b)i(y.mesh,S);for(let y of w)for(let f of y.meshes)i(f,S)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:m,end:x}}var B4="6.0.21",C4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Oh(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Uh=typeof window>"u";function P4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var qn=(()=>{if(Uh)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=P4(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Ih=34962;function F4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=qn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(qn?.iOSVersion!==void 0&&qn.iOSVersion>=14)){let l=I4(e);if(l==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===l);d.length&&(a=d)}}return a=O4(a,qn?.iOSVersion,!!qn?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var W4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function N4(e,t){let n=W4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function O4(e,t,n){if(!t)return e;let o=N4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function I4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Ih,r),e.bufferData(Ih,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function q4(e,t,n){return t==="apple gpu"?F4(e,t,n):[t]}function $s(e){"@babel/helpers - typeof";return $s=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},$s(e)}function G4(e,t){if($s(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if($s(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function V4(e){var t=G4(e,"string");return $s(t)=="symbol"?t:t+""}function U4(e,t,n){return(t=V4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var qh=class extends Error{constructor(...e){super(...e),U4(this,"name","OutdatedBenchmarksError")}};function $4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var r1=[],Gh=[];function j4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,l=0,d,u,h=0,c=0;for(;h<o;)Gh[h]=e.charCodeAt(s+h),r1[h]=++h;for(;c<r;)for(a=t.charCodeAt(s+c),d=c++,l=c,h=0;h<o;h++)u=a===Gh[h]?d:d+1,d=r1[h],l=r1[h]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function K4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function X4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Y4(e){return e!=null}var $h=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${B4}/dist/benchmarks`}={})=>{let a={},l=!1;if(Uh)return{tier:0,type:"SSR"};let{isIpad:d=!!qn?.isIpad,isMobile:u=!!qn?.isMobile,screenSize:h=window.screen,loadBenchmarks:c=async y=>{let[f,...E]=await fetch(`${s}/${y}`).then(T=>T.json());if(parseInt(f.split(".")[0],10)<4)throw new qh("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:p}=n,i=y=>{let f=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of f)if(y.includes(E))return E};async function m(y){let f=i(y);if(!f)return;let E=`${u?"m":"d"}-${f}${d?"-ipad":""}.json`,T=a[E]=a[E]??c(E),M;try{M=await T}catch($){if($ instanceof qh)throw $;l=!0;return}let k=$4(y),A=M.filter(([,$])=>$===k);A.length||(A=M.filter(([$])=>$.includes(y)));let H=A.length;if(H===0)return;let C=K4(y),[L,,,,D]=H>1?A.map($=>[$,j4(C,$[2])]).sort(([,$],[,ne])=>$-ne)[0][0]:A[0],R=Number.MAX_VALUE,_,{devicePixelRatio:B}=window,P=h.width*B*h.height*B;for(let $ of D){let[ne,Q]=$,J=ne*Q,ae=Math.abs(P-J);ae<R&&(R=ae,_=$)}if(!_)return;let[,,W,j]=_;return[R,W,L,j]}let x=(y,f,E,T,M)=>({device:M,fps:T,gpu:E,isMobile:u,tier:y,type:f}),v,z="";if(p)p=Oh(p),v=[p];else{let y=o||X4(qn?.isSafari12,r);if(!y)return x(0,"WEBGL_UNSUPPORTED");let f=qn?.isFirefox?null:y.getExtension("WEBGL_debug_renderer_info");if(p=f?y.getParameter(f.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),!p)return x(1,"FALLBACK");z=p,p=Oh(p),v=q4(y,p,u)}if(!u&&p==="apple gpu")return x(Vh(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(v.map(m))).filter(Y4).sort(([y=Number.MAX_VALUE,f],[E=Number.MAX_VALUE,T])=>y===E?f-T:y-E);if(!b.length){let y=p.replace(/,/g,""),f=C4.find(E=>y.includes(E));return f?x(0,"BLOCKLISTED",f):l?x(1,"BENCHMARK_FETCH_FAILED",`${p} (${z})`):x(1,"FALLBACK",`${p} (${z})`)}let[,w,g,S]=b[0];return w===-1?x(0,"BLOCKLISTED",g,w,S):x(Vh(w,u?e:t),"BENCHMARK",g,w,S)};function Vh(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var jh=[.003,.006],a1=6e3;function Kh({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new Z,l=new Z;function d(c,p=0){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),r.some(i=>i.o===c)||r.push({o:c,least:p})}function u(){if(o.lakeLevels===!1)return;let c=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:p,least:i}of r){let m=p.geometry,x=m.index,v=m.boundingSphere;p.getWorldScale(l);let z=a.copy(v.center).applyMatrix4(p.matrixWorld).distanceTo(e.position)-v.radius*Math.max(l.x,l.y,l.z),b=x;for(let{error:w,index:g}of p.userData.lod?.fine||[])g.count<b.count&&(w<=i||z>w*c)&&(b=g);b!==x&&(s.push(p,x),m.setIndex(b))}}function h(){for(;s.length;){let c=s.pop();s.pop().geometry.setIndex(c)}}return{add:d,mirror:u,main:h,list:r}}var s1=5e4,Xh=e=>e.isInterleavedBufferAttribute?e.data:e,i1=e=>{let t=e.getWorldScale(new Z);return Math.max(t.x,t.y,t.z)||1};function Yh(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(Xh(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(Xh(s)))&&o.push(r)}),o}function Zh(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:l=new Set}){return new Promise((d,u)=>{let h;try{h=new Worker(n,{type:"module"})}catch(v){u(v);return}let c=[],p=performance.now(),i=0,m=(v,z,b,w)=>{let g=v.geometry,S=g.index,y=g.attributes.position;if(!S||!S.array||!y||g.groups.length)return;let f=y.count,E=new Float32Array(f*3);for(let M=0;M<f;M++)E[M*3]=y.getX(M),E[M*3+1]=y.getY(M),E[M*3+2]=y.getZ(M);let T=new Uint32Array(S.array);c.push({id:i,o:v,level:z,before:T.length/3,n:f}),h.postMessage({id:i++,index:T,positions:E,target:Math.max(3,Math.floor(T.length*b/3)*3),error:w/i1(v),lock:z==="near"},[T.buffer,E.buffer])};for(let v of e)m(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),s&&m(v,"far",s.ratio,s.error);if(s)for(let v of a)m(v,"far",s.ratio,s.error);if(!c.length){h.terminate(),d([]);return}let x=new Map;h.onerror=v=>{h.terminate(),u(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:z}})=>{if(x.set(v,z),x.size<c.length)return;h.terminate();for(let g of t)g.geometry.dispose();let b=new Map;for(let g of c){let S=x.get(g.id),y=new we(g.n<=65536?new Uint16Array(S):S,1),f=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(y),f.near=y):f.far=y;let E=b.get(g.o)||b.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);E[g.level==="near"?2:3]=S.length/3}for(let g of t)l.has(g.geometry)||aa(g,new Set);let w=[...b.values()];w.forEach(g=>g.push(Math.round(performance.now()-p))),d(w)}})}function q0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:i1(t)}})}function Qh(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,l)=>{let d;try{d=new Worker(t,{type:"module"})}catch(i){l(i);return}let u=performance.now(),h=new Map,c=[];for(let i of e)if(i.before=i.index.length/3,n&&c.push({j:i,ratio:n,error:o}),r)for(let m of r.errors)c.push({j:i,ratio:0,error:m,fine:!0});let p=c.length;if(!p){d.terminate(),a([]);return}d.onerror=i=>{d.terminate(),l(i.error||new Error(i.message))},d.onmessage=({data:{id:i,index:m}})=>{let{j:x,error:v,fine:z}=c[i],b=new we(x.n<=65536?new Uint16Array(m):m,1),w=h.get(x)||h.set(x,[x.o.name,x.before,0]).get(x),g=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(z?((w.fine||={})[v]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:b}),g.fine.sort((S,y)=>S.error-y.error))):(g.far=b,w[2]=m.length/3),--p===0){if(d.terminate(),r)for(let{o:y}of e){let{near:f,fine:E}=y.userData.lod;E&&s(()=>f1(y,r.moving.includes(y)?E.at(-1).index:f))}let S=[...h.values()];S.forEach(y=>y.push(Math.round(performance.now()-u))),a(S)}},c.forEach(({j:i,ratio:m,error:x},v)=>{let z=c[v+1]?.j!==i,b=z?i.index:i.index.slice(),w=z?i.positions:i.positions.slice();d.postMessage({id:v,index:b,positions:w,target:Math.max(3,Math.floor(i.before*m)*3),error:x/i.scale,lock:!1},[b.buffer,w.buffer]),z&&(i.index=i.positions=null)})})}var Z4=e=>{let t=e.getWorldScale(new Z),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function c1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let l=0,d=0;l<o;l++)for(let u=0;u<s.itemSize;u++)a[d++]=s.getComponent(l,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:i1(t),stretch:Z4(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function js(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==Zr.prototype.onBeforeRender||o.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===mi)||s(a)||n(a)||r.push(a)}),r}function l1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){s(c);return}let l=[],d=performance.now(),u=0,h=()=>{let{o:c,index:p,positions:i,attributes:m,scale:x,stretch:v}=e[u];a.postMessage({mesh:{index:p,positions:i,attributes:m,scale:x,stretch:v,errors:n,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),s(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let p=e[u],i=p.o.userData.lod||={near:p.o.geometry.index,far:null,on:"near"},m=i.near.count,x=[p.o.name,p.index.length/3,m/3];c.forEach((v,z)=>{v.length>m/1.5||(m=v.length,x.push(m/3),(i.fine||=[]).push({error:n[z],index:new we(p.n<=65536?new Uint16Array(v):v,1)}))}),l.push(x),o(p),p.index=p.positions=p.attributes=null,++u<e.length?h():(a.terminate(),l.ms=Math.round(performance.now()-d),r(l))},h()})}function f1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Jh(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Wr({at:e=80,back:t=65}){let n=[],o=new Z,r=new Z;function s(p){p.geometry.boundingSphere||p.geometry.computeBoundingSphere(),n.push(p)}let a=!1;function l(p){a=!1;for(let i of n){let m=i.userData.lod;if(!m||!m.far)continue;o.copy(i.geometry.boundingSphere.center).applyMatrix4(i.matrixWorld),i.getWorldScale(r);let x=o.distanceTo(p.position)-i.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&x>e?(i.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&x<t&&(i.geometry.setIndex(m.near),m.on="near",a=!0)}}function d(p){return l(p),a}function u(){for(let p of n){let i=p.userData.lod;i&&i.far&&i.on==="near"&&p.geometry.setIndex(i.far)}}function h(){for(let p of n){let i=p.userData.lod;if(i&&i.far&&i.on==="near"){let m=i.drawn||i.near;p.geometry.index!==m&&p.geometry.setIndex(m)}}}function c(p,i,m=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let z=o.distanceTo(p.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=v.on==="far"?v.far:v.near;for(let{error:w,index:g}of v.fine)g.count<b.count&&z>(v.drawn===g?.9:1)*w*i/m&&(b=g);v.drawn=b,x.geometry.index!==b&&x.geometry.setIndex(b)}}return{add:s,update:d,meshes:n,mirror:u,main:h,eye:c}}var $n=typeof WebAssembly=="object"&&gc.supported,$o=$n?gc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;$n||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Ro="v856",d3="v797",m3,Q4=new Promise(e=>{m3=e}),Ze=new URLSearchParams(location.search).has("dev");Ze&&document.body.classList.add("dev");var p3=Promise.resolve(T2).then(sd),Pe=new URLSearchParams(location.search),Zo=matchMedia("(hover: none) and (pointer: coarse)").matches,Ye={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Ye;Ye.slim=ru;var Te=(()=>{try{return new nf({powerPreference:Zo?"high-performance":"default",antialias:Pe.has("aa"),preserveDrawingBuffer:Pe.has("capture")})}catch(e){throw In("This browser could not start WebGL 2 for the island."),e}})();Te.debug.checkShaderErrors=Ze;var{WORLD_URL:h3,GLB_URL:v3,GLB_ABS:g1,GLB_BYTES:e3,halfMeadow:J4,MEADOW_URL:ey,MEADOW_ABS:ty,MEADOW_SOURCE:rc,MEADOW_REST_URL:oy,MEADOW_REST_ABS:x3}=ku(Pe,Ze,Zo&&$n);window.WORLD_URL=h3;var y1=()=>import("./ktx2-loader-DP73EJ3R.js"),w1=/island_world_phone/.test(v3)?y1():null;w1?.catch(()=>{});Zo&&Yl(Te,4);bf(Te,{size:Zo?512:1024});var ac=Ch({onReport:R2,onEnd:()=>{jo.readyAt||(jo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),h0?1800:300)}}),ny=performance.now(),g3=(async()=>{let e=h0?await _2(g1,Ro,e3):null;return Ai({url:v3,abs:g1,blob:e,size:e3,cache:!h3&&!Ze&&!e?"background":!1},(t,n)=>Ot({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),In("The island could not load."),null));Kp(Te);Te.shadowMap.enabled=!0;Te.shadowMap.type=I1;var Un=!Zo&&!Pe.get("tier")&&!Pe.has("capture")?await $h({glContext:Te.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,A1=!!(Un&&Un.type==="BENCHMARK"&&Un.tier<=1),ry=A1||!$n;$n||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Un&&console.info(`gpu: ${Un.gpu||"?"} rank ${Un.tier} (${Un.type})${Un.fps?" (~"+Un.fps+" fps in the table)":""}${A1?" - the light tier":""}`);var y3=!1,Qo=lh({renderer:Te,q:Pe,touchFirst:Zo,dev:Ze,knobs:Ye,mirrorTarget:()=>Yo&&Yo.getRenderTarget(),onDprChange:()=>{y3&&uo.resize()},light:ry,hooks:{samples:e=>{let t=uo.samples;return uo.setSamples(e),t},kuwHalf:e=>{let t=uo.kuwaharaHalf;return uo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=si.value;return si.value=e,zi({near:e,far:lc.value,from:Vr.value.x,to:Vr.value.y,feet:fc.value}),t}}}),Se=Qo.memory,jo=Qo.TIER;Se&&Yl(Te,4);window.TIER=jo;window.applyDpr=Qo.applyDpr;Object.assign(Te.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Te.setDrawingBufferSize(innerWidth,innerHeight,Qo.fitDpr(Qo.dpr));addEventListener("resize",Qo.requestResize);Te.toneMapping=K1;Te.outputColorSpace=rn;document.getElementById("app").appendChild(Te.domElement);var ze=new wn;Pe.has("noorder")||hu(He,Te,ze);var b1=null,It=Cp(),w3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:oi?.from(e.position)?oi:null},ay=tp(ze,zn,Ye,w3,()=>E1,It,e=>Ye.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>b1?.from(e.position)?b1:null);ze.background=new Oe("#8b95ab");ze.fog=new rf("#98a0b2",900,3400);var b3={value:null},ci={value:new Z(.84,.242,.485).normalize()},L1={value:1},vr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Ro)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return ad(await e.arrayBuffer())}).catch(e=>{throw In("The island could not load."),e});b1=Wp(vr.island);var Va={...vr.profile,originalGround:vr.ground},ro=Vf?Uf(vr.island,.02,{trunk:eo}):null,S3=Va.offsets[fe.nodes.house],tt={state:"idle",pending:!1,door:null,load:()=>{}},Bt={value:1};for(let e of Object.values(p0.views))for(let t of["eye","target"])e[t][1]+=S3;var Gr=[],sc={value:new df().load("./interior-warm.webp?v="+d3)};Se&&(sc.value.userData.halved=!0);Gr.push(sc.value);sc.value.colorSpace=rn;var li=Pe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,sy=!Se&&(!li||Ze||Pe.has("capture")),xn=kf({scene:ze,build:d3,phone:Se&&!(Ze&&Pe.get("phonesky")==="0"),visibleSun:ci,visibleSunOn:L1,billow:sy,still:li,halve:e=>{Se?_i(e,1024):Ze&&Pe.get("sky")==="half"&&_i(e,1024)}});Gr.push(xn.panoTex);xn.billowTex&&Gr.push(xn.billowTex);b3.value=xn.panoTex;window.SKY=xn;var M3=_h({canvas:Te.domElement}),{camera:be,controls:D1,heroFov:E3,HORIZON:H1,applyHorizon:ic,LOOKAT:B1,setCamMode:z3,restoreHero:C1,restoreDefault:T3}=M3,P1=e=>(...t)=>(mo.release(),e(...t));window.LOOKAT=P1(B1);window.restoreHero=P1(C1);window.restoreDefault=P1(T3);var{COLLIDE:Bo,groundY:kt,registerBox:t3,registerLine:iy,buildGroundGrid:cy,collideCamera:k3}=ih({camera:be,grid:vr.island}),ec=Zp({groundY:kt});window.COLLIDE=Bo;window.groundY=kt;var Ko=ch({camera:be,controls:D1,groundY:kt,locked:()=>tt.pending,canvas:Te.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{mo.holds()||k3(e)},fov0:E3(innerWidth/innerHeight),touchFirst:Zo,onHeroKey:()=>{mo.release(),C1()}});M3.bindFly(Ko);var{FLY:go,MOVE:S1,fly:R3,walk:_3}=Ko;await new Promise(e=>setTimeout(e,0));var Xo=Md({scene:ze,camera:be,groundY:kt,still:li,lightTier:Se,wind:()=>Gt.gust.value});window.LIFE=Xo;await new Promise(e=>setTimeout(e,0));var A3=[],tc=null,u1=(e,...t)=>{tc?tc[e](...t):A3.push([e,t])},ly=()=>import("./songbird-RKKDITNM.js").then(async({createSongbird:e})=>{let t=e({scene:ze,camera:be,groundY:kt,obstacles:Bo,still:Pe.has("capture"),calm:li&&!Pe.has("capture"),sunward:ci,visitor:()=>({seated:mo.state==="seated"||Lt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:ac.state==="done"}),hour:()=>Ua?.dark?1:0});for(let[n,o]of A3)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await Te.compileAsync(n,be,ze);window.SONGBIRD=tc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=S1;var mo=Wh({camera:be,canvas:Te.domElement,FLY:go,groundY:kt,trunk:()=>Bo.trunk,moving:()=>Ko.KEYS.w||Ko.KEYS.a||Ko.KEYS.s||Ko.KEYS.d||!!(S1.f||S1.r),enabled:()=>ac.state==="done"&&go.on&&!tt.pending,lens:(e,t,n)=>{H1.hold=1-e;{let o=Bo.close?Xl:1.5;be.near=o+(n-o)*Math.min(1,e*2.4)}be.fov=go.fov0+(t-go.fov0)*e,ic()},onChange:e=>{document.body.classList.toggle("seated",e),fy(e)}});Ze&&(window.OPENING=ac,window.SEAT=mo);var Ua=null,o3=null;function fy(e){if(Ua)return Ua.sit(e);!e||!$a||(o3||=import("./hours-XKWB6JUR.js").then(({createHours:t})=>{let n=[];return ze.traverse(o=>{o.material?.name?.startsWith(fe.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:Te,scene:ze,camera:be,sky:xn,sea:Yo,sun:qr,oilSun:ut,shadow:Je,post:uo,seat:mo,groundY:kt,panes:n,home:ze.getObjectByName(fe.nodes.house),house:()=>window.HOUSE_WALK,warpAt:wo.has("warp")?o=>F3(o,ei):null,life:Xo,phone:Se,still:li})}).then(t=>{Ua=t,Ze&&(window.HOURS=t),t.sit(mo.state==="in"||mo.state==="seated")}).catch(t=>{o3=null,console.warn("the hours did not load",t)}))}var d1=null,m1=!1;function uy(){let e=mo.far(be.position);if(d1)return d1.near(e);m1||e>16||!mo.ready()||(m1=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{d1=t({seat:mo,touch:Zo,taken:()=>!!Lt?.busy||!!window.HOUSE_WALK?.walking||bn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{m1=!1}))}var Ks=[],ti=[],no=[Xo.insects.mesh,Xo.insects.wings],M1,E1=[],oi=null,G0=null,pr=Wr({at:38,back:32}),Y0=Wr({at:54,back:51}),Qs=Wr(Se?{at:45,back:40}:{at:90,back:80}),hn=Se&&$n&&!Pe.has("fulldetail")?[]:null,dy=Se&&$n&&!Pe.has("fulldetail"),Ir=!Se&&$n&&!(Ze&&Pe.get("mirrorlod")==="0")?[]:null,V0=Ir?Kh({camera:be,knobs:Ye}):null,n3=[.003,.01],L3=Ir?Wr({at:1/0,back:-1/0}):null,cc=Se&&!Pe.has("fullmeadow"),ko=[],Yo=null,$a=null,D3=Oi(2.45,Va),{WIND:Gt,Wind:ai,Grass:qt,Cloth:ot}=Bh({islandTop:D3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Ro,import.meta.url).href,syncCloth:Pe.has("syncCloth"),field:Se?[96,48]:[160,80]}),{Tree:Xt,TREE_VOLUME:U0,LEAF_CUTOUT:r3,BARK_DECL:my,BARK_GIRTH:py,bleedLeafAtlas:hy}=Sh({wind:()=>ai,collide:Bo}),vy=fetch("./crown.bin?v="+Ro).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),xy=fetch("./tree-foot.bin?v="+Ro).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),gy={value:new Oe(.269,.1863,.1262)},a3=null,vn=null,ja=Vp(Se?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),lc={value:Se?.06:.25},Vr={value:new Be(Se?6:5,Se?60:38)},si={value:Se?.2:1},H3={value:Se?2.04:1e3},fc={value:Se?.26:0};zi({near:si.value,far:lc.value,from:Vr.value.x,to:Vr.value.y,feet:fc.value});var uc=ou[Se?"phone":"desk"],B3={value:new Be(...uc.bare)},C3={value:new Tt(...uc.kin)},yy={value:new Be(...uc.rise)};Sc(uc.bare);Ze&&(window.NEARGRASS={BARE:B3,KIN:C3,setBare:Sc,near:e=>{si.value=e,zi({near:e,far:lc.value,from:Vr.value.x,to:Vr.value.y,feet:fc.value})}});var Z0=Se?Up({near:.6,far:.3,from:40,to:90}):null,Gn=Se?Wr({at:80,back:65}):null,Q0=Se?Wr({at:1/0,back:-1/0}):null,Xs=null,Js=Jh(Pe.has("capture"));window.CROWN=vn;var hr={level:{value:.02}};G2(p3,hr.level);var ei=new et,ut=ci,Je={map:{value:null},matrix:{value:new _e},size:{value:new Be(2048,2048)},on:{value:0},lite:{value:Se&&!Pe.has("fulldetail")&&!(Ze&&Pe.get("shlite")==="0")?1:0}},P3={value:0},oc={value:1},F1={value:Se?.35:.25},z1={c:{value:new Z},h:{value:new Z(1,1,1)}},qa=null,Uo={c:{value:new Tt(0,0,1,0)},half:{value:new Be(0,0)},hc:{value:new Tt(0,0,1,0)},hh:{value:new Be(0,0)}};function F3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],l=r*o[0]+s*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),h=(w,g,S)=>{let y=Math.min(1,Math.max(0,(S-w)/(g-w)));return y*y*(3-2*y)},c=a/6.87,p=l/4.63,i=w=>Math.min(1.2,Math.max(-1.2,w)),m=-.16*(1-c*c)*h(.45,1,u)+.045*Math.sin(c*5.1+1.3)*h(.4,.62,u),x=.055*u*(.6+.4*Math.sin(c*2.3+.7))*i(p),v=.04*u*(.6+.4*Math.sin(p*2.9+2.1))*i(c),z=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,b=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new Z(z,m,b)}var wy={value:Br.points.slice(0,-1).map((e,t)=>new Tt(...e,...Br.points[t+1]))},by=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${bs}
  ${c0}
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
  const float ISLAND_TOP = ${D3.toFixed(2)};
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
`,s3=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Sy=`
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
  #endif`,My=Se?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); } }`,Ey="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Oa(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,l=null){let[d,u,h]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Wo()),c.uniforms.uWt=Gt.t,t==="blade"&&(c.uniforms.uWindMean=Gt.spd,c.uniforms.uGustDir=Gt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&l&&Object.assign(c.uniforms,l),c.uniforms.uMirror=P3,c.uniforms.uLod=oc,c.uniforms.uLodFar=lc,c.uniforms.uLodNear=si,c.uniforms.uLodFeet=fc,c.uniforms.uLodRamp=Vr,c.uniforms.uWidenMax=H3,c.uniforms.uBare=B3,c.uniforms.uKin=C3,c.uniforms.uRise=yy,c.uniforms.uMirrorKeep=F1,c.uniforms.uMirrorScale=au,c.uniforms.uStepC=Uo.c,c.uniforms.uStepHalf=Uo.half,c.uniforms.uHouseC=Uo.hc,c.uniforms.uHouseHalf=Uo.hh,ro&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,ro.uniforms),c.vertexShader=tr+Mn+(t==="blade"?Si:"")+c.vertexShader,c.fragmentShader=tr+Mn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=sm+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Ed+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="petal"&&n&&(c.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+c.vertexShader),t==="petal"&&s&&(c.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.fragmentShader.replace("#include <map_fragment>",""),c.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.vertexShader,c.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+c.vertexShader),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&s&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=z1.c,c.uniforms.uRootH=z1.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=qt.uLean,c.uniforms.uGrassFlut=qt.uFlut,c.uniforms.uGrassTex=qt.uTex,c.uniforms.uGrassMin=qt.uMin,c.uniforms.uGrassSize=qt.uSize,c.uniforms.uTrunk=Xt.uTrunk,c.uniforms.uBranch=Xt.uBranch,t==="tree"&&(c.uniforms.uGustDir=Gt.gust),c.uniforms.uTreeBase=Xt.uBase,c.uniforms.uTreeH=Xt.uHeight,c.uniforms.uFlutter=Xt.uFlutter,c.uniforms.uTreeC=Xt.uCentre,c.uniforms.uTreeW=Xt.uWidth,c.uniforms.uLeafScale=ja.uniforms.uLeafScale,c.uniforms.uShMatrix=Je.matrix,c.uniforms.uShMap=Je.map,c.uniforms.uShSize=Je.size,c.uniforms.uShOn=Je.on,c.uniforms.uShLite=Je.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,ec.uniforms),c.vertexShader=`#define HAS_PART
`+D0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=ut,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+s3+Ss+c.vertexShader,c.fragmentShader=s3+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=wy,c.uniforms.uRearEntryBounds={value:new Tt(Math.min(...Br.points.map(p=>p[0]))-.6,Math.min(...Br.points.map(p=>p[1]))-.6,Math.max(...Br.points.map(p=>p[0]))+.6,Math.max(...Br.points.map(p=>p[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${Du}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=lo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Sy}
         diffuseColor.rgb*=vDeep;
         ${Ey}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),c.vertexShader=by+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                 ${t==="blade"?My:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${bc[0].toFixed(1)}, ${bc[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${Se?".36":".18"}*keep)), keep-r1) : 1.;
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ii=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));$o.useWorkers?.(ii);var T1=1,zy=()=>{T1++===0&&$o.useWorkers?.(ii);let e=!0;return()=>{e&&--T1===0&&$o.useWorkers?.(0),e=!1}},W3=new MessageChannel,N3=[];W3.port1.onmessage=()=>N3.shift()();var Vn=()=>new Promise(e=>{N3.push(e),W3.port2.postMessage(0)}),k1=0,Ys=async e=>{performance.now()-k1<4||(e&&Ot(e),await Vn(),k1=performance.now())},Ce={t0:ny,tiles:0};if(Ze){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Ce[o+"First"]||(Ce[o+"First"]=a),Ce[o+"N"]=(Ce[o+"N"]||0)+1;let l=r.apply(this,s);return l&&l.then?l.then(d=>(Ce[o+"Last"]=performance.now(),d)):l})};e($o,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var nc=new bi().setMeshoptDecoder($o),ni=w1?new(await w1).KTX2Loader().setWorkerLimit(ii).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Te):null;ni&&(nc.setKTX2Loader(ni),ni.init());var ct=Pe.get("fish")!=="0"?am({scene:ze,time:Gt.t,light:e=>Eo(e,ut,Je,Bt)}):null;ct&&no.push(ct.group);var R1=[],p1=[],Lt=null,J0=await g3;g3=null;Ot({type:"stage",stage:"decoding"});Ce.fetched=performance.now();var Ty=Ze&&Pe.has("meadowrest")&&!rc&&!cc,O3=cc&&!rc?J4():{url:ey,abs:ty},I3=()=>Promise.all([Ai({...O3,cache:"background"},()=>{}),Ty?Ai({url:oy,abs:x3,cache:"background"},()=>{}):null]);async function i3([e,t],n){Ce.meadowFetched=performance.now();let o={rest:t,twins:t?0:cc?z0:65536,workerUrl:new URL("./meadow-worker.js?v="+Ro,import.meta.url).href,workers:n},r=rc?nc:new bi().register(s=>o.plugin=new B0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Ce.meadowDecode=Math.round(o.plugin.ms)),Ce.meadowParsed=performance.now(),s}finally{o.rest=null}}var $0,Ga=J0&&I3();Ga&&Ga.catch(()=>{});J0&&nc.parse(J0,"./",async e=>{J0=null,Ce.parsed=performance.now(),!rc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Pe.has("interior")&&!navigator.connection?.saveData&&($0=Ga.then(f=>i3(f,1)),$0.catch(()=>{}),Ga=null),await Q4,Ot({type:"stage",stage:"building",frac:0}),await Vn();let t=e.scene;e=null,zd(t,He,Va);let n=t.getObjectByName(fe.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let f=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&f.push(E)});for(let E of f){let T=s.get(E.userData.lodOf)||{};E.userData.error?(T.fine||=[]).push({error:E.userData.error,index:E.geometry.index}):T[E.userData.lodLevel]=E.geometry.index,s.set(E.userData.lodOf,T),E.removeFromParent()}f.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=f=>{let E=f;for(;E.parent;)E=E.parent;return E},l=async f=>{if(!f.isMesh)return;let E=f.geometry.userData&&f.geometry.userData.quant;if(E&&!f.geometry.userData.dequantized){f.geometry.userData.dequantized=!0;let te=performance.now();for(let[U,q]of Object.entries(E)){let N=performance.now(),O=U==="POSITION"?"position":U==="TEXCOORD_0"?"uv":U.startsWith("TEXCOORD_")?"uv"+U.slice(9):U.toLowerCase(),V=f.geometry.attributes[O];if(!V)continue;let I=V.isInterleavedBufferAttribute?V.data.array:V.array;if(!(I instanceof Int16Array))continue;let F=V.itemSize,X=V.count,oe=new Float32Array(X*F),ie=V.isInterleavedBufferAttribute?V.data.stride:F,ce=V.isInterleavedBufferAttribute?V.offset:0,ge=q.c,ee=q.h.map(le=>le/32767);for(let le=0;le<X;le+=16384){le&&await Ys();let ve=Math.min(X,le+16384);for(let ue=le,xe=ce+le*ie;ue<ve;ue++,xe+=ie)for(let pe=0;pe<F;pe++){let Ee=I[xe+pe];oe[ue*F+pe]=ge[pe]+ee[pe]*(Ee<-32767?-32767:Ee)}}f.geometry.setAttribute(O,new we(oe,F)),Ze&&(Ce.dequantDetail=Ce.dequantDetail||[]).push([f.name,U,+(performance.now()-N).toFixed(1),V.isInterleavedBufferAttribute?"IL":"BA"])}let re=f.material?.name;if(re===fe.materials.houseRoofBoards&&pm(f.geometry.attributes.position),re===fe.materials.houseRoofBoards&&(n2(f.geometry),o2(f.geometry)),(re===fe.materials.houseRoofBoards||re===fe.materials.houseRoofEdgeTrim||re?.startsWith(fe.prefixes.housePlaster))&&t2(f.geometry.attributes.position),re?.startsWith(fe.prefixes.housePlaster)){let U=z2(f.geometry);Ze&&U&&(Ce.posts=U),E2(f.geometry,we)}let Y=performance.now();f.geometry.boundingBox=null,f.geometry.boundingSphere=null,f.geometry.attributes._tree_id||f.geometry.computeBoundingSphere(),Ze&&(Ce.dequant=Ce.dequant||[]).push([f.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-Y)])}if(f.material?.name?.endsWith(fe.substrings.oil)){if(!vn){f.visible=!1;return}f.geometry=f.material.name.includes(fe.substrings.leaf)?vn.leaf:vn.wood;for(let te=f;te&&te!==t;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();f.updateWorldMatrix(!0,!1)}if(f.name.includes(fe.substrings.clothes)){let te=f.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let re=new Float32Array(te.count*3);for(let Y=0;Y<te.count;Y++)for(let U=0;U<3;U++)re[Y*3+U]=te.getComponent(Y,U);f.geometry.setAttribute("normal",new we(re,3))}}if(f.name.includes(fe.substrings.bench)){f.position.set(26.8,f.position.y,-2.3),f.updateWorldMatrix(!0,!1),f.geometry.dispose();let te=f.matrixWorld.elements,re=f.scale;f.geometry=lm(re,Se,(Y,U)=>kt(te[0]*Y/re.x+te[8]*U/re.z+te[12],te[2]*Y/re.x+te[10]*U/re.z+te[14])-te[13])}f.name.includes(fe.substrings.clothes)&&Z2(f,kt),f.material?.name===fe.materials.pier&&(f.geometry.dispose(),f.geometry=X2(Se)),f.material?.name===fe.materials.boat&&(f.geometry.dispose(),f.geometry=I2(Se));let T=f.material,M=T&&(T.emissiveMap||T.map)||null;M&&(M.colorSpace=rn,f.userData.uniformPlaster=!!T?.name?.startsWith(fe.prefixes.housePlaster),T?.name?.startsWith(fe.prefixes.housePart)&&(M.anisotropy=Math.min(8,Te.capabilities.getMaxAnisotropy()))),wo.has("warp")&&T?.name?.startsWith(fe.prefixes.housePart)&&(f.userData.houseWarp=!0,f.updateWorldMatrix(!0,!1),f.geometry.boundingBox||f.geometry.computeBoundingBox(),ei.union(f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld))),f.geometry.attributes.color_1&&(f.geometry.setAttribute("color",f.geometry.attributes.color_1),f.geometry.deleteAttribute("color_1"));let k=!!f.geometry.attributes.color,A=!!T?.name?.includes(fe.substrings.bark),H=!!T?.name?.includes(fe.substrings.leaf),C=!!T?.name?.endsWith(fe.substrings.oil)&&(A||H);C&&H&&(M=Td());let L=Object.keys(fe.pictures).find(te=>M?.name===fe.pictures[te]);L&&(M=Rd(L),M.anisotropy=Math.min(8,Te.capabilities.getMaxAnisotropy()));let D=H,R=!D&&T&&T.name&&T.name.includes(fe.substrings.petal);if(f.name===fe.nodes.water){$a=xh({renderer:Te,camera:be,scene:ze,memoryTier:Se,time:Gt.t,shadow:Je,boatWaterline:p3,sun:ut,dev:Ze&&Pe.get("wdev")?Pe.get("wdev").split(","):[],ground:ro,mirror:{MIRROR:P3,MIRROR_KEEP:F1,LOD:oc,knobs:Ye,applyBladeLod:Mc,skip:ko,leaf:ja,holdFrame:()=>(_1&1)===1,lods:Gn||V0}}),Yo=$a.mesh,Xo.setRipples($a.ripples),f.visible=!1,f.userData.replaced=!0;return}let _=new gt({map:M,vertexColors:D||A?k:k&&!M,side:je,fog:!0});_.name=T?.name||"",T?.name===fe.materials.pier&&Y2(_,hr.level),T?.userData.tint&&_.color.setRGB(...T.userData.tint);let B=T?.name===fe.materials.housePaintRetint||T?.name===fe.materials.houseRearDoor;if((B||T?.name?.startsWith(fe.prefixes.houseWindow)&&f.geometry.attributes.position.count===4)&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),ym(f.geometry.boundingBox,B)),(T?.name===fe.materials.boat||T?.name===fe.materials.rope)&&U2(_,f,T.name===fe.materials.rope),!M&&!k&&T&&_.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),(R||D)&&(f.renderOrder=1),D&&(f.userData.treeCards=!0),A&&(f.userData.treeBark=!0),D&&(_.alphaTest=.5,_.transparent=!1,M||console.warn("tree cards: no atlas texture in the GLB")),T?.name?.startsWith(fe.prefixes.houseWindow)){f.geometry.boundingBox||f.geometry.computeBoundingBox();let te=Qu(f.geometry.boundingBox);f.geometry.attributes.position.count>4&&(_.polygonOffset=!0,_.polygonOffsetFactor=1,_.polygonOffsetUnits=0,f.renderOrder=.5),_.onBeforeCompile=re=>{re.uniforms.uWindowSky=b3,re.uniforms.uSkyShift=xn.shift,re.uniforms.uSkyNear=xn.near,re.uniforms.uVisibleSun=ci,re.uniforms.uVisibleSunOn=L1;let Y=p0.materials[T.name]||{reflection:1,blur:1};re.uniforms.uGlazing={value:new Be(Y.reflection,Y.blur)},re.uniforms.uRoomPaint=sc,re.uniforms.uDrape={value:te},re.uniforms.uRoomSettings={value:new Be(Y.interior||0,Y.roomVariation||0)},re.uniforms.uBlindOpening={value:Y.blindOpening||0},re.uniforms.uFrontDaylight={value:Y.frontDaylight||0},re.uniforms.uRoomSun=ut,re.uniforms.uFrontGlazing={value:Y.frontGlazing||0},re.uniforms.uSideCurtains={value:Y.sideCurtains||0},re.uniforms.uGlazingLift={value:Y.lift||0},re.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+re.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),re.fragmentShader=Ef+zf+Tf+ed+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+re.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${wo.has("house")?`{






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
            ${Ju}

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
          #include <opaque_fragment>`)},_.customProgramCacheKey=()=>"painted-window-glass-v368b"}f.userData.uniformPlaster&&Jm(_,He,zl,ut,Je,lo,Bt);let P=!!T?.name?.startsWith(fe.prefixes.houseChimney),W=!!T?.name?.startsWith(fe.prefixes.houseFlashing);P&&(f.geometry.dispose(),f.geometry=Of(Se)),(P||W)&&Tm(_,He,ut,Je,lo,Bt,W);let j=f.name.includes(fe.substrings.bench);j&&um(_,ut,Je,lo,Bt);let $=!!T?.name?.startsWith(fe.prefixes.houseGarden);if($&&r0(_,ut,Je,lo,Bt,null,T.name===fe.materials.doorStep),T?.name?.startsWith(fe.materials.houseSillFlowers)&&(f.visible=!1,f.userData.replaced=!0),f.material=_,f.userData.basic=_,f.userData.oilTree=C,f.userData.keepPainted=$||j||P||W||f.userData.uniformPlaster||k&&!M||R||!C&&(A||H),Ks.push(f),Pm(f.name,T?.name)){if(f.castShadow=!(Se&&(A||f.name.includes(fe.substrings.clothes))),f.receiveShadow=!0,Se&&(A||f.name.includes(fe.substrings.clothes))&&ko.push(f),Se&&A&&(f.userData.lightenRatio=.1,f.userData.lightenError=.06),Se&&f.name.includes(fe.substrings.clothes)&&(f.userData.lightenRatio=.3),f.name.includes(fe.substrings.house)?(t3(f,Bo.pad,"house"),mo.addOccluder(f)):f.name.includes(fe.substrings.bench)&&t3(f,Bo.pad),f.name.includes(fe.substrings.bench)){let te=new Z(1,0,0).transformDirection(f.matrixWorld),re=new Z(0,0,1).transformDirection(f.matrixWorld),Y=f.geometry.boundingBox.getCenter(new Z).applyMatrix4(f.matrixWorld),U=f.geometry.attributes.position,q=new Z,N=-1e9;for(let V=0;V<U.count;V++)N=Math.max(N,q.fromBufferAttribute(U,V).applyMatrix4(f.matrixWorld).y);let O=new Map;for(let V=0;V<U.count;V++){if(q.fromBufferAttribute(U,V).applyMatrix4(f.matrixWorld),q.y<N-.12)continue;let I=q.clone().sub(Y).dot(te),F=Math.round(I/.05),X=O.get(F);(!X||q.y>X.y)&&O.set(F,{a:F*.05,y:q.y,f:q.clone().sub(Y).dot(re)})}u1("setPerch",{c:Y,along:te,front:re,bins:[...O.values()].sort((V,I)=>V.a-I.a)})}else f.name.includes(fe.substrings.clothes)&&iy(f,ah);f.name.includes(fe.substrings.bench)&&mo.addBench(f)}else f.receiveShadow=!0;if(C&&H&&(f.receiveShadow=!0),f.name===fe.nodes.meadow||f.parent?.name===fe.nodes.meadow){let te=a(f).getObjectByName(fe.nodes.meadowTable);if(!(te&&(te.geometry||te.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return zp({o:f,mat:_,name:T?.name,table:te,meshes:Ks,homeInverse:o,groundY:kt,ground:ro,footprint:ct?.footprint,half:cc,maxWidth:H3.value,knobs:Ye,rootQuant:z1,windify:Oa,breathe:Ys,expanded:()=>{Ce.meadow=performance.now()}})}if(f.name===fe.nodes.meadowTable||f.parent?.name===fe.nodes.meadowTable){f.visible=!1;return}if(R){f.updateWorldMatrix(!0,!1);let te=new Z;f.matrixWorld.decompose(new Z,new Ut,te);let re=await Lu(f,Ys,vr.island?kt:null);if(re){if(_.map=null,_.transparent=!1,Oa(_,"petal",!0,te.toArray(),!1,!0),Z0){let U=f.geometry.attributes._flower_root;Z0.attach(f,q=>{let N=Math.sin(U.getX(q)*12.9898+U.getZ(q)*78.233)*43758.5453;return N-Math.floor(N)})}f.castShadow=!1;let Y=_u(f,re,!!Z0);Y&&(ti.push(Y),Ks.push(...Y.meshes)),Se&&ko.push(f,...Y?.meshes||[])}else _.alphaTest=.5,_.forceSinglePass=!0}else if(f.parent&&f.parent.name===fe.nodes.island&&M&&!R){if(ro){let te=Jf(f,o,vr.island,hr.level.value);Eo(te.material,ut,Je,Bt,{leafy:!0,low:!0}),ze.add(te),no.push(te)}ct&&ct.sampleGround(f),Bo.grid||setTimeout(()=>{Bo.grid||cy(f)},1500)}else if(f.name===fe.nodes.tree||A){Xt.init(vn.box),R1.push(f),Bo.trunk={x:eo[0]+.2,z:eo[2]+.03,r:sh,top:Xt.base+.55*Xt.height};let te=Ic(f.geometry);Oa(_,"tree",!1,[1,1,1],!1,!1,!1,te);let re=new Ya({depthPacking:Ka,side:je});Oa(re,"tree",!1,[1,1,1],!1,!1,!1,te),re.customProgramCacheKey=()=>"wood-depth-v755";{let Y=_.onBeforeCompile;_.onBeforeCompile=U=>{Y(U),U.uniforms.uBarkFlat=gy,U.vertexShader=my+U.vertexShader.replace("#include <project_vertex>",py+"#include <project_vertex>"),U.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}f.customDepthMaterial=re}else if(D){R1.push(f);let te=Ic(f.geometry);Oa(_,"tree",is(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),C&&H&&hy(M);let re=_.onBeforeCompile;if(_.onBeforeCompile=Y=>{if(re&&re(Y),C){Y.uniforms.uOilSun=ut,Y.uniforms.uOilLive=Bt,Y.uniforms.uCanopyC=U0.centers,Y.uniforms.uCanopyR=U0.radii,Y.uniforms.uCanopyRight=U0.right,Y.uniforms.uCanopyDepth=U0.depth;let U=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,q=Se?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",N=`uniform vec3 uOilSun; uniform float uOilLive;
`+(q&&q+U+Ss),O=is(f.geometry,"_leaf_seed");Y.vertexShader=N+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
`+Y.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${is(f.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${O?"_leaf_seed":"0.5"};
             { float both=treeRow(4).w, step_=floor((both+2.)*.25); vClump=both-4.*step_; vSkyward=step_/127.5-1.; }
             vCrest = treeGust(_leaf_pivot,0.);
             ${q&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),Y.fragmentShader=lo+(q&&q+`varying float vShade;
`||U)+_d+`const float NEAR_LEVEL=${(Se?Wc.phone:Wc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
            `+Y.fragmentShader.replace("#include <map_fragment>",r3).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${q?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${q?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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
              vec3 col=paintedCrown(vLeafRest,vSunSide,vClump,vSkyward,r2,fine);
              float value=smoothstep(.03,.62,sqrt(dot(col,vec3(.2126,.7152,.0722))));
              if(nearLeaf>0.){
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${q?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${q?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}Y.fragmentShader=Y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},C){let Y=new Ya({depthPacking:Ka,map:M,alphaTest:.5,side:je});Oa(Y,"tree",is(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let U=Y.onBeforeCompile;Y.onBeforeCompile=q=>{U(q),q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>",r3)},Y.customProgramCacheKey=()=>"leaf-depth-v223-"+f.name,f.customDepthMaterial=Y}_.customProgramCacheKey=()=>"treecards-"+f.name,console.log(`tree cards: ${f.geometry.attributes.position.count} verts, tint ${k?"COLOR_0":"none"}, canopy ${Xt.height.toFixed(1)} m x ${Xt.uWidth.value.toFixed(1)} m`)}else f.name.includes(fe.substrings.clothes)&&(f.userData.shadowDynamic=!0,qu(_),ot.pending=f);let ne=k&&!M&&!$&&!(T?.name||"").startsWith(fe.prefixes.housePart)||R,Q=f.userData.uniformPlaster||P||W||j||$||D||ne;Q||Eo(_,ut,Je,Bt,{wind:f.name===fe.nodes.tree||A,turf:f.parent?.name===fe.nodes.island,glass:!!T?.name?.startsWith(fe.prefixes.houseWindow),roof:T?.name===fe.materials.roofPaint1||T?.name===fe.materials.roofPaint2,bark:A,soft:f.name.includes(fe.substrings.clothes),stiff:Se&&f.name.includes(fe.substrings.clothes),skim:T?.name===fe.materials.boat||T?.name===fe.materials.pier,trim:T?.name===fe.materials.houseRoofEdgeTrim,houseCentre:new Z(...zl.center),ground:f.parent?.name===fe.nodes.island?ro:null,bank:{level:hr.level,time:Gt.t},sward:Se,breeze:Gt}),f.userData.keepPainted=!0,f.userData.shadowRole={material:T?.name,cast:f.castShadow,receive:f.receiveShadow,response:D?"translucent canopy":ne?"meadow":Q?"authored sun/fill":"shared sun/fill"};let J=f.geometry.userData.lod&&s.get(f.geometry.userData.lod.id),ae=f.userData.uniformPlaster?"walls":T?.name===fe.materials.roofPaint1?"roof":null;if(ae){r[ae]=f;let te=f.geometry.attributes.position;for(let re of new Set([f.geometry.index,J?.near,J?.far]))re?.array&&mu(re.array,Y=>te.getZ(Y)+3.52)}du(r.roof,r.walls),T?.name===fe.materials.ground&&_.side===je&&(_.side=G1,_.shadowSide=je,pu(f,_,He)),J&&Gn?J.near?f.userData.lodPending={near:J.near,far:J.far||null,fine:J.fine}:J.far&&(f.userData.lod={near:f.geometry.index,far:J.far,on:"near"},Gn.add(f)):hn&&!J&&!ne&&!D&&!R&&f.geometry.index&&f.geometry.index.count>=s1*3&&hn.push(f),Ir&&!ne&&!D&&!R&&f.geometry.index&&f.geometry.index.count>=s1*3&&Ir.push(f)},d=await vy;d&&await $o.ready,vn=d&&Nd(Wd($o,d),{keep:Se?ja.keep:1,phone:Se});let u=[];t.traverse(f=>{f.isMesh&&u.push(f)});let h=[],c=performance.now();for(let f=0;f<u.length;f++){let E=u[f];performance.now()-c>4&&(Ot({type:"stage",stage:"building",frac:f/u.length}),await Vn(),c=performance.now()),k1=performance.now();let T=performance.now();await l(E),Ze&&h.push([E.name,Math.round(performance.now()-T)])}Ze&&(Ce.visits=h.sort((f,E)=>E[1]-f[1]).slice(0,8)),Ce.visited=performance.now(),ze.add(t),no.push(t),tt.doors=(()=>{let f=t.getObjectByName(fe.nodes.house);return f?Zn.map(E=>f.localToWorld(new Z(...E.at))):[]})(),n&&(tt.view=Nh(n,lt)),tt.door=tt.doors[0]||null;{let f=t.getObjectByName(fe.nodes.house);if(f){f.updateWorldMatrix(!0,!1);let E=f.matrixWorld.clone().invert(),T=new Z;Xo.setKeepOut((M,k)=>(T.set(M,f.matrixWorld.elements[13],k).applyMatrix4(E),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}Yp(tt,{phone:dy,still:Pe.has("capture"),off:Pe.has("nohouse"),plain:nc,ktx2Code:y1,decodeWorkers:zy,letGo:()=>Ko.releaseMovement(),withTextures:async()=>new bi().setMeshoptDecoder($o).setKTX2Loader(new(await y1()).KTX2Loader().setWorkerLimit(ii).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Te)),room:()=>({yieldTask:Vn,THREE:He,scene:ze,still:It,levelsWorker:Pe.has("nolevels")?null:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,root:t,collide:Bo,memoryTier:Se,lookat:B1,pose:Pe.get("interior"),renderer:Te,camera:be,fly:go,clipAlso:[fe.nodes.meadow,fe.nodes.island],roof:{box:ei,names:fe}})}),(Pe.has("interior")||Ze&&Pe.has("scroll"))&&tt.load();let p=()=>{--T1===0&&$o.useWorkers?.(0),ni&&ni.dispose()},i=async()=>{let f=T=>Ot({type:"stage",stage:"warming",frac:T}),E;for(let T=0;T<2;T++)try{f(.035),E=await($0||(Ga||I3()).then(M=>i3(M,ii)));break}catch(M){console.warn("meadow load",M),await Promise.allSettled([Li(O3.abs),Li(x3)])}finally{$0=Ga=null}if(p(),!E){Xp("The meadow could not load.");return}{f(.09);let T=E.scene;E=null,T.userData.terrainProfile!==Va.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+Va.version);let M=[];T.traverse(k=>{k.isMesh&&M.push(k)});for(let k of M)await Ys(),await l(k);if(f(.19),ct&&ct.clearMeadow(T,su),aa(T,new Set),zn.length&&!Pe.has("capture")){T.updateMatrixWorld(!0);let k=zn[0].mesh,A=iu().filter(H=>H!==k.material).map(H=>vu(k,H));await Ri(He,Te,ze,T,A,"meadow",null,H=>f(.19+.19*H)).catch(H=>console.warn("meadow staging",H)),zu(T)}ze.add(T),no.push(T),Ce.meadowReady=performance.now(),Ru().then(k=>{k&&console.info(`cache: ${k} old world file${k>1?"s":""} removed`)})}};{let f=null,E=null;if(t.traverse(M=>{M.isMesh&&M.userData.treeBark&&(f=M),M.isMesh&&M.userData.treeCards&&(E=M)}),E&&vn){let M=Ad(E.geometry,"_leaf_seed");ja.attach(E,k=>M.getX(k),!0)}f&&vn&&(f.userData.lod={near:f.geometry.index,far:vn.far,on:"near"},pr.add(f),f1(f,vn.far));let T=f&&await xy;if(T&&(await $o.ready,a3=Bd(f,Hd($o,T),Se)),f&&!f.castShadow){let M=Xu(f.geometry.attributes.position,[31.38,Dd+.5,-3.01],10.5);M&&(ze.add(M),ko.push(M))}}Ce.twigs=performance.now(),await Vn();let m=Hf(t,fe);if(m){if(wo.has("warp"))for(let f of m.spots)f.add(F3(f,ei));u1("setRoof",m.spots,m.yaw)}t.traverse(f=>{f.isMesh&&f.material?.name===fe.materials.chimneyFlue&&f.material.color.setHex(1971729)});{let f=t.getObjectByName(fe.nodes.house),E=null;if(t.traverse(T=>{T.isMesh&&T.material?.name===fe.materials.doorStep&&(E=T)}),f){f.updateWorldMatrix(!0,!1);let T,M,k=[];f.traverse($=>{$.material?.name?.startsWith(fe.prefixes.houseWindow)&&$.geometry.attributes.position.count===4&&k.push($),$.material?.name===fe.materials.houseRearDoor&&(T=$),$.material?.name===fe.materials.housePaintRetint&&(M=$)}),Ap(t,fe,f);let A=Nu(),H=G0=Ou(),C=new Yr().setFromMatrix4(f.matrixWorld).invert();for(let $ of[A,H])r0($.material,ut,Je,lo,Bt,null,$===H),$.userData.houseWarp=!0,$.castShadow=!0,$.userData.keepPainted=!0,f.add($),pr.add($);A.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,A.geometry.boundingSphere.radius+=.09,A.customDepthMaterial=new Ya({depthPacking:Ka,side:je});for(let $ of[A.material,A.customDepthMaterial])gm($,qt,Gt.t,C);let L=$=>Eo($,ut,Je,Bt);r2(He,L,f,k,!0);{let $=f.getObjectByName("window_beads");$&&Ds($.geometry)}[M,T].forEach(($,ne)=>{if($)for(let Q of m2($,Zn[ne],L,f))Q0?.add(Q)});let{w:D,d:R}=En,_=f.localToWorld(new Z(En.x,0,En.z)),B=new Z(1,0,0).transformDirection(f.matrixWorld),P=new Z(0,0,1).transformDirection(f.matrixWorld),W=new Be(B.x,B.z).normalize();Uo.c.value.set(_.x,_.z,W.x,W.y),Uo.half.value.set(D/2+.06,R/2+.06),ro&&(ro.uniforms.uStoneFrame.value.copy(Uo.c.value),ro.uniforms.uStoneHalf.value.set(D/2,R/2));let j=f.localToWorld(new Z((lt.x[0]+lt.x[1])/2,0,(lt.z[0]+lt.z[1])/2));Uo.hc.value.set(j.x,j.z,W.x,W.y),Uo.hh.value.set((lt.x[1]-lt.x[0])/2-.42,(lt.z[1]-lt.z[0])/2-.42),ro&&(ro.uniforms.uHomeFrame.value.copy(Uo.hc.value),ro.uniforms.uHomeHalf.value.copy(Uo.hh.value)),E&&M2({planks:E,house:f,slab:{w:D,d:R,at:_,x:B,z:P},light:$=>r0($,ut,Je,lo,Bt),rear:Zn.find($=>$.tint&&$.frame===fe.materials.doorStep)})}}Ze&&console.info("shadow audit "+JSON.stringify(Ks.map(f=>({name:f.name,...f.userData.shadowRole,movingDepth:!!f.customDepthMaterial}))));{let f=t.getObjectByName(fe.nodes.island),E=new et().setFromObject(f||t);qt.init(E)}if(window.S=ze,window.RENDERER=Te,window.CAM=be,window.CTRL=D1,window.PHYS={Wind:ai,Grass:qt,Tree:Xt,Cloth:ot,Part:ec},U3(!0),Ce.halve0=performance.now(),Se){let f=[];Ec(ze,E=>f.push(E),Gr);for(let E of f)_i(E,1024)&&await Ys()}Ce.halve=performance.now();let x=hn&&hn.length?Yh(ze,hn):[],v=Ir&&Ir.length?q0(Ir):null,z=f=>!!f.material?.name?.includes(fe.substrings.bark),b=f=>!!f.userData.sashRanges||(f.name===fe.nodes.island||f.parent?.name===fe.nodes.island)&&!f.userData.lod?.far||!!f.geometry.attributes._leaf_pivot||!!f.geometry.attributes._root3q||f===ot.mesh||f===ot.pending;if(Gn&&$n&&!Pe.has("fulldetail")){Xs=c1(js(ze,1500,b));for(let{o:f}of Xs)(z(f)||f.name===fe.nodes.island||f.parent?.name===fe.nodes.island)&&(f.userData.keepThin=0)}let w=f=>!(f.userData.sashRanges||f.userData.lod||f.userData.within||Fr(f,fe)>.25||f.name.includes(fe.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(E=>f.geometry.attributes[E])||f===ot.mesh||f===ot.pending),g=V0?q0(js(ze,a1,f=>!w(f))):null;M1=fu(Ks,fe),E1=[...M1,...ti.flatMap(f=>f.meshes).map(f=>({mesh:f,drift:.95}))],G0&&(G0.geometry.computeBoundingBox(),E1.push({mesh:G0,drift:.35}));{let f=t.getObjectByName(fe.nodes.house);f&&(f.updateWorldMatrix(!0,!1),oi=ts(f.matrixWorld))}ze.traverse(f=>{let E=Fr(f,fe);E&&It.add(f,E)});let S=aa(ze,new Set([(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry,...x.map(f=>f.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ce.release=performance.now(),wo.has("warp")){let f=ei,E={uHB0:{value:f.min.clone()},uHB1:{value:f.max.clone()}},T=k=>{Object.assign(k.uniforms,E);let A=/uniform mat4 uShMatrix/.test(k.vertexShader)&&/vShCoord\s*=/.test(k.vertexShader);k.vertexShader=`uniform vec3 uHB0, uHB1;
`+k.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${A?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},M=k=>{if(k.userData.warped)return;k.userData.warped=!0;let A=k.onBeforeCompile,H=k.customProgramCacheKey.bind(k);k.onBeforeCompile=(C,L)=>{A&&A(C,L),T(C)},k.customProgramCacheKey=()=>H()+"-warp",k.needsUpdate=!0};ze.traverse(k=>{if(!(!k.isMesh||!k.userData.houseWarp)){for(let A of Array.isArray(k.material)?k.material:[k.material])M(A);k.castShadow&&(k.customDepthMaterial?M(k.customDepthMaterial):(k.customDepthMaterial=new Ya({depthPacking:Ka}),M(k.customDepthMaterial),k.userData.shadowStatic=!0))}})}let y=a3;if(y&&(ze.add(y),no.push(y),It.add(y,1),pr.add(y)),ro&&wo.has("grass")){let f=Wm(kt,qt,o,ct?.footprint,vr.island);Eo(f.material,ut,Je,Bt,{leafy:!0}),ze.add(f),no.push(f),It.add(f,Fr(f,fe));{let M=qm(kt,qt,(k,A,H)=>ra(k,A,o,ct?.footprint)<H,Se);Eo(M.material,ut,Je,Bt,{turf:!0}),ze.add(M),no.push(M),It.add(M,.2),ko.push(M)}if(Pe.get("turf")!=="0"){let M=ro.uniforms.uGroundBox.value;qa=th(Se?"phone":"desk",{...ro.uniforms,...ec.uniforms,uGardenBrush:Wo(),uTurfSun:ut,uWt:Gt.t,uWindMean:Gt.spd,uGustDir:Gt.gust,uGrassLean:qt.uLean,uGrassFlut:qt.uFlut,uGrassTex:qt.uTex,uGrassMin:qt.uMin,uGrassSize:qt.uSize,uShMatrix:Je.matrix,uShMap:Je.map,uShSize:Je.size,uShOn:Je.on,uShLite:Je.lite},eh(M,kt,(k,A)=>ra(k,A,o,ct?.footprint)),M),ze.add(qa.group),no.push(qa.group),Ze&&(window.TURF=qa)}let E=o&&Vm(kt,qt,o,Se,!0,yf.map(M=>M.foot));if(E&&(Eo(E.material,ut,Je,Bt,{turf:!0}),ze.add(E),no.push(E),Qs.add(E),It.add(E,Fr(E,fe))),y){jm(y,kt);let M=$m(y,kt,qt,Se);Eo(M.material,ut,Je,Bt,{turf:!0}),ze.add(M),no.push(M),Qs.add(M),It.add(M,Fr(M,fe)),Se&&ko.push(M)}let T=ct&&Ym((M,k)=>ct?.ground(M,k)??kt(M,k),qt,Se);T&&(Eo(T.material,ut,Je,Bt,{turf:!0}),ze.add(T),no.push(T),Qs.add(T),It.add(T,Fr(T,fe)),Se&&ko.push(T));{let M=b2(kt,hr.level.value,(k,A,H)=>ra(k,A,o,ct?.footprint)<H,Se,ct?.SEAT);Eo(M.material,ut,Je,Bt),ze.add(M),no.push(M),It.add(M,.05),Se&&ko.push(M)}{let M=wd(kt,{level:hr.level,time:Gt.t},Se);Eo(M.material,ut,Je,Bt,{leafy:!0}),ze.add(M),no.push(M),M.userData.lod={near:M.geometry.index,far:new we(new M.geometry.index.array.constructor(0),1),on:"near"},Y0.add(M),ko.push(M);let k=bd(kt,{level:hr.level},Se);k.userData.lod={near:k.geometry.index,far:M.userData.lod.far,on:"near"},ze.add(k),no.push(k),Y0.add(k),ko.push(k)}}(async()=>{Ot({type:"stage",stage:"warming"});let f=Promise.resolve(null);ct&&(f=ct.build().catch(R=>(console.error("station failed",R),null)));try{await i()}catch(R){console.error("meadow",R),In("The meadow could not load.");return}let E=await f;ct&&E&&(pr.add(ct.picnic),pr.add(ct.seat)),await Vn(),pr.update(be),Qs.update(be),Y0.update(be);let T=(Gn&&!Pe.has("fulldetail")?ep(ze):[]).filter(R=>Dl(R,be.position,.5*Te.domElement.height*Math.abs(be.projectionMatrix.elements[5]))),M=wu(He,ze,be,{hides:oi?.from(be.position)?(R,_)=>!_.userData.houseWarp&&oi.hides(R):null,boxes:R=>It.boxesNow(R)});try{await uo.prepare(ze,be,M.now,bu(Te,ze,qr.light))}catch(R){console.warn("compileAsync",R)}Ce.compiled=performance.now();let k=[];if(Ec(ze,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&k.push(R)}),await gu(Te,k,R=>Ot({type:"stage",stage:"warming",frac:.415+.15*R})),Ce.uploaded=performance.now(),Ce.programs=await Mu(Te,Vn),Ce.bindings=performance.now(),!Pe.has("capture")){let R=u.filter(_=>_.visible&&!_.isSkinnedMesh&&!_.geometry.userData.dynamic&&!Array.isArray(_.material)&&_.geometry.attributes.position?.count>=16e3);if(R.length){let _=B=>Ot({type:"stage",stage:"warming",frac:.565+.185*B});await Ri(He,Te,ze,new yo,R,"island",null,_).catch(B=>console.warn("island staging",B))}}Ce.staged=performance.now(),Ot({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let A=performance.now();W1(),Ce.warm=[Math.round(performance.now()-A)],Ot({type:"stage",stage:"warming",frac:.94});let H=yu(Te.getContext());if(ot.pending){let R=ot.pending;await ot.prepare(R,Vn),ot.pending=null;let _=Ku(P=>Eo(P,ut,Je,Bt));if(await uo.prepare(ze,be,[_]),ze.add(_),no.push(_),pr.add(_),Se&&(_.castShadow=!1,ko.push(_)),!R.castShadow){let P=Yu(ot);P&&(ze.add(P),ko.push(P))}let B=R.userData.lodPending;if(B&&Gn){R.userData.lodPending=null;for(let W of["near","far"])B[W]&&(B[W]=ot.line.thin(B[W]));let P=Pe.has("fulldetail")?null:B.fine?.map(({error:W,index:j})=>({error:W,index:ot.line.thin(j)}));R.userData.lod={near:B.near,far:B.far,on:"near",...P&&{fine:P}},R.geometry.setIndex(B.near),Gn.add(R),P&&Q0?.add(R)}}await H,Ot({type:"stage",stage:"warming",frac:1}),await Vn(),Ce.warmed=performance.now(),zc(ze,Te,Gr),setTimeout(()=>zc(ze,Te,Gr),15e3),Ce.ready=performance.now(),setTimeout(()=>Su(Te,M.later,R=>uo.prepareOne(R,ze,be)).then(R=>{Ce.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>T.length&&Ri(He,Te,ze,new yo,T,"far off")).then(()=>td(Te,Zo?512:1024)).then(()=>nd(Te,Zo?512:1024)).catch(R=>console.warn("the close tiles",R)).then(()=>{Ce.tiles=performance.now()}),250),!Pe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!Pe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),ct&&ct.layout&&u1("setCamp",ct.SEAT,ct.layout),ly(),ct&&E&&import("./host-5VJT5Z2I.js").then(({createSeat:R})=>{Lt=R({renderer:Te,camera:be,scene:ze,station:ct,sea:Yo,pano:xn.panoTex,warm:_=>uo.prepare(ze,be,_),lens:(_,B,P)=>{H1.hold=1-_,be.near=1.5+(P-1.5)*_,be.fov=go.fov0+(B-go.fov0)*_,ic()},onChange:_=>{Xo.setQuiet(_),_?Ko.releaseMovement():Ko.syncFromCamera()}}),Ze&&(window.FISHSEAT=Lt),Lt&&Pe.get("fish")==="seat"&&Lt.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),ct&&Ze&&(window.STATION=ct);let C=(R,_)=>Math.round(Ce[_]-Ce[R]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ce;let L=document.getElementById("loading");if(L.style.opacity=0,setTimeout(()=>L.remove(),700),Ot({type:"ready"}),G3.ready(),ac.ready(),Ze&&Pe.get("off")){let R=new Set(Pe.get("off").split(","));if(R.has("post")&&V3(!1),R.has("mirror")&&(Ye.noMirror=!0),R.has("shadow")&&(Te.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:_}of zn)_.visible=!1;R.has("tree")&&ze.traverse(_=>{_.isMesh&&_.geometry.attributes._tree_id&&(_.visible=!1)}),R.has("water")&&Yo&&(Yo.visible=!1),console.info("off: "+[...R].join(", "))}if(import("./fish-body-DE3OQLSD.js").then(({fishGeometry:R})=>Xo.leap.setBody(R())).catch(R=>console.warn("the fish did not load; none leaps",R)),v){for(let R of v)It.has(R.o)&&(R.corners=R.positions.slice());Ce.lightenPending=!0,Qh(v,{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,ratio:0,later:Js.add,fine:{errors:n3,moving:[ot.mesh,ot.pending]}}).then(R=>{Ce.mirrorFar=R;for(let _ of v)_.o.userData.lod&&(V0.add(_.o,n3.at(-1)),Js.add(()=>L3.add(_.o))),_.corners&&(It.levelsOf(_.o,_.corners),_.corners=null);console.info("mirror levels (desktop): "+R.map(_=>`${_[0]} ${_[1]} -> ${_[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).then(()=>{let R=q0(js(ze,a1,_=>!w(_)||g.some(B=>B.o===_)).filter(_=>_.geometry.attributes.position.array));return l1([...g,...R].map(_=>({..._,attributes:[]})),{errors:jh,workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,each:_=>{It.has(_.o)&&It.levelsOf(_.o,_.positions),_.o.userData.lod.fine&&V0.add(_.o)}})}).then(R=>{Ce.lake=R,console.info("the lake's levels (desktop): "+R.map(_=>_.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no levels for the lake; it keeps every triangle",R)).finally(()=>{Ce.lightenPending=!1})}let D=()=>{if(!Xs)return;let R=js(ze,1500,_=>b(_)||Xs.some(B=>B.o===_)).filter(_=>_.geometry.attributes.position.array);l1([...Xs,...c1(R)],{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,each:_=>{_.o.userData.lod.fine&&Js.add(()=>Q0.add(_.o)),It.has(_.o)&&It.levelsOf(_.o,_.positions)}}).then(_=>{Ce.eyeLevels=_,console.info("eye levels (phone): "+_.map(B=>B.join(" ")).join("; ")+` in ${_.ms} ms`)},_=>console.warn("no eye levels; the near ones stay",_))};if(hn?.length||D(),hn&&hn.length){Ce.lightenPending=!0;let R=(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry;Zh(hn,x,{workerUrl:new URL("./simplify-worker.js?v="+Ro,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(_=>{Ce.lightened=_;for(let B of hn)B.userData.lod&&(Js.add(()=>Gn.add(B)),It.levelsOf(B));console.info("lightened (phone): "+_.map(B=>`${B[0]} ${B[1]} -> ${B[2]} near / ${B[3]} far tris`).join("; ")+` in ${_[0]?_[0][4]:0} ms`)},_=>{console.warn("lightening failed; the phone keeps every triangle",_),aa(ze,new Set([(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry]))}).finally(()=>{Ce.lightenPending=!1,Ce.lighten=performance.now(),D()})}if(jo.readyAt||(jo.readyAt=performance.now()),Se){let R=new Yt,_=new _e,B=new ao;ot.seen=()=>{let P=ot.mesh;return!P||P.castShadow||!P.visible?!!P&&P.castShadow:(P.geometry.boundingSphere||P.geometry.computeBoundingSphere(),B.copy(P.geometry.boundingSphere).applyMatrix4(P.matrixWorld),B.radius+=1,_.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),R.setFromProjectionMatrix(_),R.intersectsSphere(B))}}Pe.get("tier")==="phone"&&Qo.wholeLadder()})()},e=>{Li(g1),console.error("island_world.glb failed to parse",e),In("The island could not load.")});var q3=!0,uo=dh({renderer:Te,samples:Ze&&+Pe.get("msaa")||(Se&&!A1?4:2),halfKuwahara:!1});y3=!0;xu(uo.target);Ze&&(window.POST=uo);var G3=rh({renderer:Te,scene:ze,extraTextures:Gr,build:Ro,overlay:Pe.has("stats"),tier:()=>({memory:Se,touch:document.body.classList.contains("touch"),applied:jo.applied,ladderOn:jo.on}),load:()=>Ce,targets:()=>{let e=Te.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...uo.targets()),Yo){let n=Yo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return qr.light&&qr.light.shadow.map&&t.push({name:"shadow",w:qr.light.shadow.mapSize.x,h:qr.light.shadow.mapSize.y,bpp:8}),ri.cache&&t.push({name:"shadow cache",w:ri.cache.width,h:ri.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Gt.on=!1);T3();function V3(e){q3=e}var{SUN:qr,placeSun:ky,setLiveLight:U3,updateShadowMapSize:Ry,updateShadowUniforms:_y}=Mh({scene:ze,oilSun:ut,plasterLive:Bt,visibleSunOn:L1,shadow:Je,knobs:Ye}),ri=Th({renderer:Te,light:qr.light,knobs:Ye,on:Je.on});Ze&&(window.SHADOW_CACHE=ri);{let e=Te.shadowMap,t=e.render,n=Xt,o=new Be,r=n.uBranch.value.map(()=>new Be);e.render=function(...s){if(!(Se&&Ye.shadowHold&&Ye.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,l=[st.heave.value,st.roll.value,st.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,st.heave.value=st.roll.value=st.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(r[u])),n.uFlutter.value=a,[st.heave.value,st.roll.value,st.pitch.value]=l}}}if(Ze){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Z,MathUtils:Po,camera:be,FLY:go,setCamMode:z3,restoreHero:C1,LOOKAT:B1,HOME_DROP:S3,postMat:uo.material,Wind:ai,WIND:Gt,placeSun:ky,HORIZON:H1,applyHorizon:ic,COLLIDE:Bo,groundY:kt,windowVariants:p0,TERRAIN_PROFILE:Va,setPainterly:V3,setLiveLight:U3,VISIBLE_SUN:ci,BUILD:Ro})}var Ay=document.getElementById("fps"),h1=0,v1=performance.now(),Or=performance.now(),Nr=0,Zs=0,Ia=Zo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Or=performance.now()},{passive:!0});var c3=0,j0=performance.now(),x1=new Z;function $3(){if(!tt.door||tt.state==="ready"||tt.pending||Pe.has("nohouse"))return;be.getWorldDirection(x1);let e=!1;for(let t of tt.doors){let n=t.x-be.position.x,o=t.z-be.position.z,r=Math.hypot(n,o);r>30||Math.abs(be.position.y-t.y)>3||(tt.state==="idle"&&r<20&&tt.prefetch(),r<4.5&&n*x1.x+o*x1.z>.35*r&&(e=!0))}tt.byDoor=e,e?bn().show(tt.state==="failed"?"try again":xf.in,()=>{go.on||z3("fly"),Ko.releaseMovement(),tt.pending=!0,bn().show("0%",null),tt.state==="failed"&&(tt.state="idle"),tt.load()}):bn().hide()}var K0=Eu(Te.getContext()),l3={position:new Z,rotation:new Ut,projection:new _e,w:0,h:0,remember(){this.position.copy(be.position),this.rotation.copy(be.quaternion),this.projection.copy(be.projectionMatrix),this.w=Te.domElement.width,this.h=Te.domElement.height},unchanged(){return this.w===Te.domElement.width&&this.h===Te.domElement.height&&this.position.distanceToSquared(be.position)<1e-8&&1-Math.abs(this.rotation.dot(be.quaternion))<1e-10&&this.projection.equals(be.projectionMatrix)}};Te.setAnimationLoop(e=>{if(!Ce.ready)return;let t=window.SCROLL;if(t?.busy&&(Or=performance.now(),t.inside)){Zs=Nr=0,j0=Or,t.frame(e);return}let n=K0.ready(),o=performance.now(),r=tt.pending&&tt.state==="loading";if(r&&(bn().show(Math.min(99,Math.round(100*tt.progress))+"%",null),(!n||!Qo.resizePending)&&l3.unchanged()&&(K0.slow||tt.view?.covered(be)))){Zs=Nr=0,j0=o;return}(Ko.active()||Lt&&Lt.moving)&&(Or=o);let s=!(Lt&&Lt.busy)&&!Ua?.busy&&o-Or>(Ia?2e4:2e3),a=Ye.dragFps!==!1&&o-Or<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?Ia?1e3/30:1e3/60:Ia?1e3/20:1e3/30,u=r?1e3/12:s?d:Ia&&!a?1e3/30:0;if(Ze&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(o-Or),touch:Ia}),e>0||(e=o),u||(Nr=0),u){if(e<Nr-4)return;Nr=e-Nr>u?e+u:Nr+u}let h=performance.now(),c=Zs?e-Zs:h-j0;Zs=e;let p=c/1e3,i=Math.min(p,s?1/15:1/30),m=Math.min(p,.1);jo.on&&jo.readyAt&&h-jo.readyAt>3e3&&!s&&!r&&Qo.tierStep(c,h,Ia?40:20),jo.readyAt&&G3.frame(c),j0=h,Gt.on&&(c3+=i,ai.step(i),qt.step(i),Xt.step(i),ot.step(i)),Gt.t.value=c3,xn.update(m),Xo.update(m),tc?.update(m),n&&j3(),Lt&&Lt.busy?Lt.tick(m):(go.on?R3(m):_3(m),$3(),mo.tick(m)),Ua?.tick(m),ec.update(be.position,h/1e3),h-v1>=500&&(Ay.textContent=`${Math.round(h1*1e3/(h-v1))} fps \xB7 wind ${ai.U.toFixed(1)} m/s`,h1=0,v1=h),!go.on&&!(Lt&&Lt.busy)&&(D1.update(),k3(null)),Lt&&Lt.near(be.position),uy(),n&&(h1++,W1(e),t?.busy&&t.after(i),tt.state==="loading"||tt.state==="idle"&&tt.byDoor?(l3.remember(),K0.submitted()):K0.clear())});var X0=!0,f3=-1,u3=0,_1=0;function j3(){Qo.resizeForFrame()&&(be.aspect=innerWidth/innerHeight,go.fov0=E3(be.aspect),Lt?.busy||(be.fov=go.fov0),ic(),mo.refit())}function W1(e=performance.now()){Qo.resizePending&&j3(),window.HOUSE_WALK?.cat?.advance(e),_1++,Js.look(be);let t=.5*Te.domElement.height*Math.abs(be.projectionMatrix.elements[5]),n=ja.update(Math.hypot(be.position.x-Xt.cx,be.position.z-Xt.cz),t);if(ja.main(),Se){Z0.update(be);let l=Gn.update(be),d=performance.now();(Ye.shadowHold&&Ye.shadowEveryFrame!==!0?l||ri.stats.away||Math.abs(n-f3)>.05||d-u3>4e3:Ye.shadowEveryFrame!==!1||(_1&1)===1)&&(X0=!0,f3=n,u3=d),Te.shadowMap.autoUpdate=!1,Te.shadowMap.needsUpdate=X0,X0=!1}pr.update(be)&&(X0=!0),Ye.eyeLevel!==!1&&(L3||Q0)?.eye(be,t,Ye.eyePx),Qs.update(be),Y0.update(be),Ye.insectSight!==!1?Xo.insects.look(be):Xo.insects.show();for(let l of ti)l.update(be);$a&&$a.updateCamera(be,hr.level,Lt?.busy,Lt&&ct.SEAT),Ry(),_y(),V2(Gt.t.value),oc.value=Ye.lodOff?0:1,Ye.mirrorKeep!==void 0&&(F1.value=Ye.mirrorKeep),Mc(be,1,oc.value>=.5,Ye.lodRangeOff),qa?.update(be,Te);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:tt.byDoor)&&Ye.doorView!==!1&&tt.view,s=Ye.roomView!==!1&&o?.windows,a=Lt?.seated&&!Se&&Te.shadowMap.autoUpdate&&Ye.bankShadows!==!1&&kh(be,ut.value,Xt);try{if(a)for(let d of R1)d.castShadow&&(p1.push(d),d.castShadow=!1);let l=Ye.sightLines===!1?null:M1;r&&r.begin(be,Yo,zn,ti,l),s&&s.begin(be,o.doors,Te.shadowMap,no,Yo,zn,ti,Ye.roomInMirror?null:ko,Ye.roomRanges!==!1,l,tt.view,Ye.storeys!==!1?o.storeys:null),Ye.turfCut!==!1&&qa?.cut(w3(be)),q3?uo.render(ze,be,Ye):Te.render(ze,be)}finally{for(;p1.length;)p1.pop().castShadow=!0;ay(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=W1;Ze&&(window.BODIES=It);window.STEP=e=>{go.on?R3(e):_3(e),$3()};window.HOUSE=tt;m3();
