import{$ as ia,A as fu,B as Di,E as uu,I as du,J as mu,K as hu,M as pu,O as vu,Q as xu,S as bc,T as gu,U as yu,V as wu,W as bu,X as Su,Y as Mu,Z as Eu,a as me,aa as zu,b as tt,ba as Sc,c as rs,ca as Bi,d as yf,da as Mc,ea as Tu,f as sr,fa as ku,ga as Ci,h as ir,ha as Ru,i as cr,ia as Pi,j as na,k as ra,l as _i,m as fr,n as gc,o as ou,p as yc,q as Li,r as Hi,s as nu,t as ru,u as au,v as su,w as iu,x as wc,y as cu,z as lu}from"./chunk-D4QX3QXP.js";import{a as ki,b as pc,c as Cf,d as vc,e as Pf,f as Xo,g as An,h as Ff,i as Wf,j as Nf,k as Of}from"./chunk-36MQXZPQ.js";import{A as Zf,B as Qf,D as Jf,a as wf,c as bf,d as _f,e as Af,f as wt,g as Lf,h as Hf,i as Ri,j as Df,k as Bf,l as zo,n as Gf,o as Vf,p as Uf,q as $f,r as jf,s as Kf,t as lr,u as Ln,v as Xf,w as Hn,x as Ai,y as Yf,z as sa}from"./chunk-EYRC4K7L.js";import{a as hc,b as rr,c as ht,d as gf,e as ar,h as Ko,i as zi}from"./chunk-M4LJYVAQ.js";import{a as zf,b as Tf,c as kf,f as Rf,g as aa,i as If,j as qf,k as xc,l as eu,m as tu}from"./chunk-W4IHCIRQ.js";import{a as ro,d as ea}from"./chunk-MBX5C3RE.js";import{a as ta,b as oa,c as Sf,d as Ti,e as Mf,f as Ef}from"./chunk-BAVQYEY7.js";import{A as xi,Aa as tf,B as gi,Ba as $e,C as Z1,Ca as je,D as Q1,Da as Ae,E as tr,F as Zr,Fa as of,Fb as mf,Ga as yt,Gb as hf,H as J1,Ha as wi,Ia as bi,Ja as eo,Jb as pf,Ka as jo,Lb as vf,Ma as nf,Na as Si,Oa as os,Ob as xf,Pa as Bo,Qa as rf,Qb as We,Ra as af,Sa as _n,Ta as sf,Ua as ns,X as es,Ya as nr,Z as hn,_a as cf,ab as lf,bb as ff,c as q1,ca as yi,d as G1,da as mc,e as V1,fa as $o,fb as uf,g as Ze,ga as Be,ha as Qr,i as U1,k as $1,ka as _t,kb as Mi,la as or,m as j1,na as Jt,nb as Ei,o as K1,oa as Z,ob as df,pa as at,qa as yo,r as X1,ra as ef,s as Y1,sa as _e,t as vi,ua as Jr,v as Rn,va as Ie,xa as zt,y as mn,ya as ts,za as be}from"./chunk-3CJ6TN35.js";import"./chunk-WOT6VMZA.js";var ca=[7,17];function _u(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,s=o.index;if(!r||!s)return null;let a=[],l=[],d=new Map,u=o.attributes.position,p=new Z;for(let T=0;T<s.count;T+=3){let b=s.getX(T),w=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),g=d.get(w);g||(g={box:new at,indices:[],ordinal:[],far:[],starts:[]},d.set(w,g));let S=t?.get(b);if(S){for(let y=0;y<S.length;y+=3)l.push(T),g.starts.push(T);g.far.push(...S),a.push(...S)}g.ordinal.push(T);for(let y=T;y<T+3;y++){let i=s.getX(y);g.box.expandByPoint(p.fromBufferAttribute(u,i)),g.indices.push(i)}}if(d.size<2)return null;let f=a.length?Uint32Array.from(l):null;f&&o.setIndex(new be(new s.array.constructor(a),1));let h=e.matrixWorld.getMaxScaleOnAxis(),c=[];for(let[T,b]of d){let w=new je;for(let[z,E]of Object.entries(o.attributes))w.setAttribute(z,E);let g=b.indices.length,S=new s.array.constructor(g+b.far.length);S.set(b.indices),S.set(b.far,g),w.setIndex(new be(S,1)),w.setDrawRange(0,g),w.boundingBox=b.box,w.boundingSphere=b.box.getBoundingSphere(new yo);let y=b.box.clone().applyMatrix4(e.matrixWorld).getSize(p);w.boundingSphere.radius=(y.length()*.5+.52)/h;let i=new Ae(w,e.material);i.name=e.name+"_field_"+T,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let M=b.box.clone().applyMatrix4(e.matrixWorld);c.push({mesh:i,ordinal:Uint32Array.from(b.ordinal),offset:g,region:M,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let m=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(T,b){let w=0,g=T.length;for(;w<g;){let S=w+g>>>1;T[S]<b?w=S+1:g=S}return w*3}function v(T){let b=n?o.drawRange.count:1/0,w=T.position.distanceTo(m.center)>m.radius+21;e.visible=w,w&&f&&o.setDrawRange(0,x(f,b));for(let g of c){let{mesh:S,ordinal:y,offset:i,region:M,far:z}=g;if(w){g.small=!!z,S.visible=!1;continue}let E=z?M.distanceToPoint(T.position):0;if(n&&z&&E>ca[0]&&E<ca[1]){let R=z[Math.min(z.length-1,Math.floor(z.length*(E-ca[0])/(ca[1]-ca[0])))],D=x(y,R),B=x(z,R);g.small=!1,S.geometry.setDrawRange(D,i-D+B),S.visible=!0;continue}g.small=z&&E>(n?ca[1]-.01:g.small?15:19);let k=x(g.small?z:y,b);S.geometry.setDrawRange(g.small?i:0,k),S.visible=k!==0}}return{meshes:c.map(T=>T.mesh),update:v}}var as=2*Math.PI,{sin:Yo,cos:la}=Math,Tr=e=>e-Math.floor(e),fa=e=>Math.min(1,Math.max(0,e));function K3(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),r=[];for(let s=0;s<o.length;s+=8)r.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return r}var Au=.165;function X3(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Au))return e;let s=Math.hypot(10-n,-1-o),a=(10-n)/s,l=(-1-o)/s;for(let d=0;d<30;d++){n+=.12*a,o+=.12*l;let u=t(n,o);if(u>=Au)return{...e,x:n+.25*a,z:o+.25*l,y:e.y+(t(n+.25*a,o+.25*l)??u)-r}}return e}async function Lu(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,s=K3(o.userData.plants),a=new Z,l=e.matrixWorld.clone().invert(),d=s.length*86,u=new Float32Array(d*3),p=new Float32Array(d*3),f=new Uint16Array(d*2),h=new Uint16Array(d),c=new Uint8Array(d),m=new Uint8Array(d),x=new Uint8Array(d),v=new Uint32Array(s.length*3*80),T=0,b=0,w=0;function g(y,i,M){v[b++]=y,v[b++]=i,v[b++]=M}for(let y of s){let I=function(pe,qe,st,vt,ft,xt,Lt,Rt){let Ye=T++;return a.set(pe,qe,st).applyMatrix4(l),u[Ye*3]=a.x,u[Ye*3+1]=a.y,u[Ye*3+2]=a.z,p[Ye*3]=M,p[Ye*3+1]=z,p[Ye*3+2]=E,f[2*Ye]=Math.round(65535*fa(xt)),f[2*Ye+1]=Math.round(65535*fa(Lt)),h[Ye]=Math.round(65535*fa(vt)),c[Ye]=ft,x[Ye]=ee,m[Ye]=Math.round(255*fa(Rt/1.5)),Ye},Q=function(pe,qe,st,vt,ft){let xt=I(pe,qe,st,vt,0,0,ft,.74);I(pe,qe,st,vt,0,1,ft,1.08),Y>=0&&(g(Y,Y+1,xt),g(xt,Y+1,xt+1)),(ft===0||ft===.61||ft===.95||ft===1)&&F.push(xt),Y=xt},de=function(pe,qe,st,vt,ft,xt,Lt,Rt){let Ye=la(pe),Ft=Yo(pe),Ht=qe*Ye-st*Ft,Dt=qe*Ft+st*Ye,Wt=Ht*ie+vt*ge;return I(U+J*(L*Wt-_*Dt),q+J*(vt*ie-Ht*ge),W+J*(_*Wt+L*Dt),1,ft,xt,Lt,Rt)},i=n?X3(y,n):y;w&&!(w%32)&&await t(),w++;let{x:M,y:z,z:E}=i,k=Tr(Yo(21.92*M+43.17*E)*31415.926),R=Tr(k*23.47),D=Tr(k*137.16),B=Tr(k*317.13)*as,L=la(B),_=Yo(B),A=Yo(1.13*M+.62*E)*Yo(.84*E-.45*M),H=k<.1+.15*Math.max(0,A)?3:k>.96+.1*Math.min(0,A)?4:i.yellow??R>.5?2:1,C=H===4,P=H===2,G=H===3,K=i.n&&i.h/i.n>.13&&i.h/i.n<.65,oe=.62*(K?i.h/i.n:.32+.1*R)*(.96+.28*(D-.42)+.068*A+(C?.19:P?-.04:G?-.08:0)),J=(.046+.018*R)*fa(oe*3.8+.14)*(C?.66:G?.77:P?.87:1),ee=Math.round(255*fa(oe*2.45)),ae=K?Math.min(.76,.57*oe/Math.max(.001,Math.hypot(i.dx,i.dz)/i.n)):0,te=K?i.dx*ae/i.n:.07*L,ne=K?i.dz*ae/i.n:.07*_,X=(C?.07:.022)+.012*R,U=M+te+L*X,q=z+oe,W=E+ne+_*X,N=T,O=[],F=[];r.set(N,O);let Y=-1;for(let pe of[0,.32,.61,.82]){let qe=pe*pe,st=pe*(1.16-.16*pe),vt=C?.028*qe:X*qe,ft=M+te*st+L*vt,xt=z+pe*oe,Lt=E+ne*st+_*vt;if(Q(ft,xt,Lt,qe,pe),pe===0||pe>.7)continue;let Rt=B+(pe<.5?2.56:-.42)+D*.8,Ye=la(Rt),Ft=Yo(Rt),Ht=(pe<.5?.096:.072)*(.71+.49*R),Dt=($,V,re,ce)=>I(ft+(Ye*$-Ft*V)*Ht,xt+re*Ht,Lt+(Ft*$+Ye*V)*Ht,qe,6,.5+V*1.98,$,ce),Wt=Dt(0,0,0,.67),Nt=Dt(.51,-.24,.37,.87),fe=Dt(.52,0,.31,1.18),Ve=Dt(.55,.22,.4,.74),Ge=Dt(1,0,.73+D*.19,1.21);O.push(Wt,Nt,Ge,Wt,Ge,Ve),g(Wt,Nt,fe),g(Wt,fe,Ve),g(Nt,Ge,fe),g(fe,Ge,Ve)}C&&(Q(U-.073*L,q+.002,W-.073*_,.86,.91),Q(U-.046*L,q+.026,W-.046*_,.96,.95),Q(U-.022*L,q+.014,W-.022*_,.995,.98)),Q(U,q,W,1,1);for(let pe=1;pe<F.length;pe++){let qe=F[pe-1],st=F[pe];O.push(qe,qe+1,st,st,qe+1,st+1)}let se=C?1.85+.28*R:.108+.5*Tr(k*52.1),ie=la(se),ge=Yo(se),xe=de(0,0,0,-.145,7,.5,0,.68),Ee=T;for(let pe=0;pe<5;pe++)de(pe*as/5,.306,0,.066,7,pe/4,1,.89+.19*Yo(pe*3+B));for(let pe=0;pe<5;pe++)g(xe,Ee+pe,Ee+(pe+1)%5);let he=C||P||G?5:8,ze=C?1.25:P?.71:G?.28:.31+.12*D,ye=de(0,0,0,0,H,.5,0,.73),De=[];for(let pe=0;pe<he;pe++){let qe=k*as+as*pe/he,st=.91+.167*Tr(k*27+9.13*pe),vt=(G?.335:C?.548:P?.5:.271)*st,ft=ze*(.77+.47*Tr(pe*4.31+17*k)),xt=.99+.161*la(qe+B-.45)+.103*Yo(pe*71.3+k),Lt=(Nt,fe,Ve,Ge)=>de(qe,Nt*st,fe*vt,Ve,H,.5+.5*fe,Nt,Ge*xt),Rt=Lt(.43,-.89,.39*ft,.85),Ye=Lt(.45,.91,.42*ft,.98),Ft=Lt(.748,-1,.8*ft+.09,1.12),Ht=Lt(.787,.98,.82*ft+.073,.96),Dt=Lt(.96,-.491,ft+.032,1.18),Wt=Lt(1,.4,.906*ft,1.02);if(De.push(Ft,Wt),P||C){let Nt=Lt(.591,0,.34*ft,.81);g(ye,Rt,Nt),g(ye,Nt,Ye),g(Rt,Ft,Nt),g(Ft,Dt,Nt),g(Nt,Dt,Wt),g(Nt,Wt,Ht),g(Nt,Ht,Ye)}else g(ye,Rt,Ye),g(Rt,Ft,Dt),g(Rt,Dt,Ye),g(Ye,Dt,Wt),g(Ye,Wt,Ht)}for(let pe=0;pe<De.length;pe++)O.push(ye,De[pe],De[(pe+1)%De.length]);let He=de(0,0,0,0,5,.5,.5,.48),Zt=de(0,0,0,C?.53:P?.302:.244,5,.5,.5,1.19),rt=T,At=C?5:P?6:8,Io=C?.107:P?.163:.193+.022*R,qo=C?.344:P?.192:.122;for(let pe=0;pe<At;pe++){let qe=as*pe/At;de(qe,Io,0,qo+.025*(pe%2),5,.5+.5*la(qe),.5+.5*Yo(qe),.89+.137*Yo(qe))}for(let pe=0;pe<At;pe++){let qe=rt+pe,st=rt+(pe+1)%At;g(Zt,qe,st),g(He,st,qe)}}if(T>d||b>v.length)throw Error("Flower field exceeded its bounds");let S=(y,i,M,z=!1)=>o.setAttribute(y,new be(i.subarray(0,T*M),M,z));return S("position",u,3),S("_flower_root",p,3),S("uv",f,2,!0),S("_flower_flex",h,1,!0),S("flowerForm",c,1),S("flowerWind",x,1,!0),S("flowerTone",m,1,!0),o.deleteAttribute("normal"),o.setIndex(new be(T<=65535?Uint16Array.from(v.subarray(0,b)):v.subarray(0,b),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var Hu=`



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
`;var Y3=.35,Z3=.7,ss={top:7.75,fall:.812,ridge:-3.52};function Q3(e=0){let t=Y3+e,[n,o]=ht.x,[r,s]=ht.z,a=Math.SQRT1_2,l=Math.hypot(1,ss.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let p of[1,-1]){let f=u>0?o-t:n+t,h=p>0?s-t:r+t;d.push([u*a,0,p*a,a*(u*f+p*h-Z3)])}for(let u of[1,-1])d.push([0,1/l,u*ss.fall/l,(ss.top-1.3*e+u*ss.fall*ss.ridge)/l]);return d}var J3=.55;function is(e,t=0){let n=t?null:is(e,J3),o=new Qr().setFromMatrix4(e),r=new Z().setFromMatrixPosition(e),s=new Z,a=Q3(t).map(([b,w,g,S])=>(s.set(b,w,g).applyMatrix3(o),[s.x,s.y,s.z,S+s.dot(r)])),l=a.length,d=new Float64Array(l),u=Float64Array.from(a.flat()),p=e.clone().invert(),f=0,h=0,c=0;function m(b){if(s.copy(b).applyMatrix4(p),s.x>ht.x[0]-.1&&s.x<ht.x[1]+.1&&s.z>ht.z[0]-.1&&s.z<ht.z[1]+.1)return!1;n?.from(b),f=b.x,h=b.y,c=b.z;for(let w=0;w<l;w++)d[w]=a[w][0]*f+a[w][1]*h+a[w][2]*c-a[w][3];return!0}function x(b,w,g){let S=0,y=1;for(let i=0,M=0;i<l;i++,M+=4){let z=d[i],E=u[M]*b+u[M+1]*w+u[M+2]*g-u[M+3];if(z>0){if(E>=0)return!1;let k=z/(z-E);k>S&&(S=k)}else if(E>0){let k=z/(z-E);k<y&&(y=k)}if(S>=y)return!1}return!0}function v({min:b,max:w}){if(!x((b.x+w.x)/2,(b.y+w.y)/2,(b.z+w.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?w.x:b.x,g&2?w.y:b.y,g&4?w.z:b.z))return!1;return!0}function T({min:b,max:w}){for(let g=0,S=0;g<l;g++,S+=4)if(d[g]>0&&u[S]*(u[S]>0?b.x:w.x)+u[S+1]*(u[S+1]>0?b.y:w.y)+u[S+2]*(u[S+2]>0?b.z:w.z)-u[S+3]>=0)return!0;return!1}return{from:m,hides:v,apart:T,through:x,solid:!0,self:n}}var{cos:Fi,sin:ua,abs:Du,PI:ev}=Math,Dn=-1.921;function Bu(e,t,n){function l(p,f,h,c,m,x,v=.004){let T=me(...p),b=me(...f).sub(T),w=b.length();b.normalize();let g=(Du(b.y)>.92?me(0,0,1):me(0,1,0)).cross(b).normalize(),S=b.clone().cross(g),y=h/2,i=c/2,M=v,z=[[-y,-i+M],[-y+M,-i],[y-M,-i],[y,-i+M],[y,i-M],[y-M,i],[-y+M,i],[-y,i-M]],E=ua(8*x)*.246,k=Fi(7*x)*.726,R=(B,L)=>{let[_,A]=z[L%8],H=T.clone().addScaledVector(b,w*B).addScaledVector(g,_).addScaledVector(S,A),C=H.z<.798?.63:1,P=.53+.29*(1+A/i)+.18*Du(_)/y+.06*Fi(x);return t(H,m,C*P,w*(B-.5)+E,k+.73*A+.64*_,-42,x)},D=e.mark().vertex;for(let B=0;B<8;B++)R(0,B),R(1,B);for(let B=0;B<8;B++){let L=D+B*2,_=D+(B+1)%8*2;e.face(L,_,L+1,_+1,!1),B>0&&B<7&&(e.face(D,_,L,void 0,!1),e.face(D+1,L+1,_+1,void 0,!1))}for(let B=0;B<16;B+=4){let L=D+B,_=D+(B+4)%16;e.farFace(L,_,L+1,_+1)}e.farFace(D,D+12,D+4,D+8),e.farFace(D+1,D+5,D+13,D+9)}function d(p,f,h,c){e.grid(3,8,(m,x)=>{let v=tt*m,T=c*(1-.93*x*x*x),b=me(p+T*Fi(v),f+T*ua(v),h+c*(1.71*x-1.56*x*x)-.001);t(b,x===1?5650464:x>0?13215074:5390387,.95+.31*ua(v))},!1)}let u=Dn;for(let p of[-1,1]){let f=u+p*.322;l([f,.239,.746],[f,.436,.746],.049,.093,6571570,2),l([f,.386,.738],[f,.386,1.062],.062,.034,7557691,5),l([f,.267,.77],[f,.379,.997],.041,.036,7557691,6),d(f,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let p of[-1,1]){let f=u+p*.474;l([f,.497,.747],[f,.497,1.023],.036,.177,8476727,p+4),l([f,.59,.74],[f,.59,1.028],.058,.03,9727815,p+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let p of[-1,1])for(let f of[.461,.536])d(u+p*.466,f,1.057,.006);e.grid(5,21,(p,f)=>{let h=.562+.008*ua(ev*f)+.004*ua(27*p+4*f)+.003*Fi(28*f+p),c=me(u+(p-.5)*.932,h,1.026-.247*f);t(c,n(4732704,6309936,f),.64+.18*ua(13*p+6*f),2*p-1,f,-85,0)},[3,2])}var{cos:Ue,sin:Re,abs:Wi,PI:uo}=Math,tv=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Ec=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],ov=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function da(e,t,n,o){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*r).addScaledVector(n,3*s*r*r).addScaledVector(o,r*r*r)}}function Cu(e,t=[]){let n=[],o=new Ie,r=new Ie,s=[{vertex:0,near:0,far:0}],a=(w,g,S)=>o.set(w).lerp(r.set(g),S),l=me(0,0,0),d=0,u=0;function p(w,g,S=1,y=0,i=0,M=0,z=0){let E=e.point(l.set(w.x+d,w.y-u,w.z),g,S);return n.push(Math.round(127*y),Math.round(127*i),M,Math.round(125*Re(z*19.3))),E}function f(w,g,S,y,i){let M,z,E;e.grid(y,4,(k,R,D)=>{if(!D){M=w(R);let A=w(R+.001).sub(w(R-.001)).normalize();z=A.clone().cross(me(1,0,.47)).normalize(),E=A.cross(z)}let B=tt*k,L=g+(S-g)*R,_=M.clone().addScaledVector(z,L*Ue(B)).addScaledVector(E,L*Re(B));p(_,a(4608817,9349972,R),.86+.26*Ue(B+.5),2*k-1,R,0,i)},[1,y>7?4:3])}function h(w,g,S,y,i,M,z=!1){let E=Ue(g),k=Re(g),R=.59*Re(M*7),D=Re(M*3.4)>.26,B=z?D?5276754:9675598:D?7379288:10990417,L=z?4:S>.105?7:5,_=z?2:4;e.grid(L,_,(A,H)=>{let C=2*A-1,P=Wi(C),G=Re(uo*(.005+.99*H)),K=.96+.046*Re(H*27+M)+.043*Re(H*35+C),j=z?1+.13*Re(11*H+M)+.086*Ue(7*H):1,oe=y*j*G**(z?.62:.86)*(.54+.97*H)*C*K,J=H*S,ee=.218*S*Re(M*4)*H*H,ae=R+.53*Re(M*6+.7)*H+.128*Re(7*H+M),te=oe*Ue(ae)+ee,ne=i*H+S*(.26*Re(H*uo*.97)-.095*H*H)+oe*Re(ae)+y*G*(.163*P+.132*Re(H*8+M)*C),X=w.clone().add(me(E*J-k*te,ne,k*J+E*te));X.z=Math.max(.818,X.z);let U=D?1129520:1327920,q=(.192+.73*H)*(.93+.15*Re(M)),W=.61+.28*H+.23*Ue(g),I=(z?.98:1.06)*W*(1-.22*C+.14*P+.09*Re(H*7+M))*(.58+.51*Math.min(1,Math.max(0,(X.y-.54)*6.9)));p(X,a(U,B,q),I,C,H,42,M)},[_,Math.ceil(L/2)])}function c(w,g,S){let[y,i,M,z,E,k,R,D,B,L]=w,_=L>1,A=me(Dn+y,i,M),H=me(z,E,k).normalize(),C=me(0,1,0).cross(H).normalize(),P=H.clone().cross(C),G=X=>C.clone().multiplyScalar(Ue(X)).addScaledVector(P,Re(X)),K=(X,U,q)=>A.clone().addScaledVector(H,R*U).addScaledVector(G(X),R*q),j=S*3.81,oe=g.clone().lerp(A,.43).add(me(.03*Re(S),.024,-.019*Ue(S*4))),J=da(g,oe,K(0,-1.06,0),A);f(J,.0039,.0027,8,S);let ee=Math.atan2(M-g.z,Dn+y-g.x);for(let X=0;X<(_?1:3);X++){let U=.229+X*.176+.026*Re(S),q=.096+.021*Ue(S*7+X)-.017*X,W=ee+(X%2?1:-1)*(1.14+.45*Ue(S+X));h(J(U),W,q,q*(.298-.022*X),.034-.005*X+.022*Ue(S*6+X),S+2.16*X)}for(let X=0;X<5;X++){let U=j+X*tt/5,q=G(U-uo/2);e.grid(4,2,(W,I)=>{let N=2*W-1,O=-.195+.255*I+(_?.56*I*I:-.082*I*I),F=.036+(_?.388:.516)*Re(I*1.78),Y=K(U,O,F).addScaledVector(q,R*.15*N*(.04+Re(I*uo)));p(Y,a(3167288,9083457,I),W===.5?1.14:.81,N,I,0,U)},!1)}let[ae,te,ne]=tv[D];for(let X=0;X<B;X++){let U=j+2.49*X,q=j+X*tt/B+.078*Ue(U*6),W=G(q-uo/2),I=G(q),N=.973+.064*Ue(U*3),O=(_?.317:Re(uo/B)*.99)*(.94+.14*Re(U*7)),F=L+.11*Re(U*4)+.103*(X%2),Y=.129*Ue(U*5);e.grid(_?4:8,_?4:8,(Q,se)=>{let ie=2*Q-1,ge=Wi(ie),de=ie*ie,xe=O*(.049+Re(uo*(.009+.958*se))**.59)*(.61+.798*se),Ee=se*se*se,he=.045*(1-ge)**3,ze=.021*Ue(ie*6+U)+.011*Re(ie*14+U*4)-he,ye=.038+N*se+Ee*(ze-.044*de),De=.012+se*(.14+F*se)+Ee*(Y+.063*Re(ie*6+U)-.19)+de*xe*(.33+.14*Ue(U))+.119*xe*ie*(Re(U*8)+.61)+.011*se*Re(9*ie+U*3);_&&(ye=.032+.38*Re(2.55*se),De=.012+se*1.04-.079*Ee*de);let He=A.clone().addScaledVector(I,R*ye).addScaledVector(W,R*xe*ie).addScaledVector(H,R*De),Zt=se<.5?a(ae,te,Math.min(1,2.3*se)):a(te,ne,2*se-1),rt=(.86+.052*se+.081*Ue(q))*(.96+.129*ie+.087*Ue(2*uo*ie+U)*se-.172*ge**4);p(He,Zt,rt,ie,se,85,U)},_?[2,2]:[4,3])}if(_){e.grid(3,8,(X,U)=>{let q=K(X*tt,.788+.279*U,.245*Ue(uo*.5*U));p(q,a(ae,te,U),.69+.26*U)},[2,3]);return}e.grid(4,12,(X,U)=>{let q=X*tt,W=K(q,.026+.172*Re(uo*.5*U),.186*Ue(uo*.5*U));p(W,a(9782044,D===0?16761134:16230950,U),.76+.42*U+.12*Re(q),2*X-1,U,127,j)},[3,2]);for(let X=0;X<15;X++){let U=j+X*tt/15+.066*Re(X*7),q=.029+.008*Ue(U*8),W=K(U,.145+.044*Re(U*7),.234+.035*Ue(U*7+j)),I=K(U,.032,.14),N=G(U-uo/2),O=W.clone().addScaledVector(H,R*.034),F=W.clone().addScaledVector(H,-R*.034),Y=p(I.clone().addScaledVector(N,-R*.013),11883814),Q=p(I.clone().addScaledVector(N,R*.013),11883814),se=p(W.clone().addScaledVector(N,-R*.013),16766055),ie=p(W.clone().addScaledVector(N,R*.013),16766055);e.face(Y,Q,se,ie,!1);let ge=p(O,16772225,1.34),de=p(F,12938258),xe=X%3===1?16759848:16765510;for(let Ee=0;Ee<4;Ee++)p(W.clone().addScaledVector(G(U+Ee*uo/2),q*R),xe,.98+.14*Re(U+Ee));for(let Ee=0;Ee<4;Ee++){let he=de+1+Ee,ze=de+1+(Ee+1)%4;e.face(he,ze,ge,void 0,!1),e.face(ze,he,de,void 0,!1)}}}function m(w,g,S){let[y,i,M]=g,z=Math.atan2(M,y),E=me(w.x+y,i,w.z+M),k=da(w,w.clone().add(me(.065*y,.104,.017)),E.clone().add(me(-.36*y,.027,-.26*M)),E);f(k,.004,.0021,5,S);for(let R=0;R<6;R++){let D=R*2.4+S,B=R>>1,L=.387+.227*B+.037*(R%2),_=.113+.023*Ue(D)-.009*B,A=.052-.011*B+.038*Re(4*D),H=z+(R%2?1:-1)*(.765+.481*Ue(D)+.26*B)+.298*Re(S);h(k(L),H,_,_*(.287+.059*Ue(3*D)),A,D)}h(E,z+.132*Re(S),.097+.028*Re(S*8),.03,.016+.027*Ue(S),S)}function x(w){for(let{x:S,z:y,seed:i,shoots:M,heads:z,buds:E}of w){s.push(e.mark());let k=me(Dn+S,.541,y),R=da(k,me(k.x,.584,y+.011),me(k.x-.025*Re(i),.617,y),me(k.x+.025*Ue(i),.655,y+.026));f(R,.0061,.0042,5,i);for(let D=0;D<M.length;D++){let B=i+D*.896,L=k.clone().add(me(.043*Ue(B*3),0,.048*Re(B)));m(L,M[D],B)}for(let D=0;D<E.length;D++)c([...E[D],5,1.18],R(.46+D*.16),i+2.35+D);for(let D=0;D<z.length;D++)c(z[D],R(.52+.148*D),i+.91*D)}for(let S=0;S<8;S++){let y=S*2.48+(w===Ec?.9:1.8),i=me(Dn-.397+.112*S,.548,.969+.019*Re(y)),M=i.clone().add(me(.026*Ue(y),.097+.025*Re(y*23),.051)),z=da(i,i.clone().add(me(0,.059,.01)),M.clone().add(me(.021,0,-.03)),M);f(z,.0029,.0023,4,y);for(let E=0;E<5;E++){let k=y+E*2.379;h(z(.641+.089*E),1.57+2.49*Ue(k),.096+.022*Re(k),.032,.017+.013*Ue(k*3),k,!0)}}s.push(e.mark());let g=w===Ec?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[S,y,i,M]of g){let z=me(Dn+S,.548,.951),E=me(z.x+.332*i,.623,1.094),k=da(z,z.clone().add(me(.014,.151,.061)),E.clone().add(me(-.005,.046,0)),E),R=me(z.x+i,y,1.104+.021*Ue(M)),D=da(E,E.clone().add(me(.017,.48*(y-.623),.021)),R.clone().add(me(.035*Re(M),.031,.013)),R);f(k,.003,.0026,6,M),f(D,.0026,.0013,6,M);for(let L=0;L<3;L++){let _=M+2.4*L;h(k(.31+.189*L),1.57+Re(_),.094+.019*Re(_),.033,.006+.026*Ue(_),_)}let B=Math.ceil((.66-y)*29);for(let L=0;L<=B;L++){let _=L/B,A=D(_),H=M+3.71*L,C=(.054+.014*Ue(H))*(1-.32*_),P=L===B?.21*Re(H):(L%2?1:-1)*(.794+.35*Re(H)),G=-.143+.63*Ue(H*3);e.grid(5,4,(K,j)=>{let oe=2*K-1,J=oe*.413*C*Re(uo*(.005+.99*j))**.66*(1.36-.767*j),ee=C*j-.29*Wi(J),ae=me(A.x+Re(P)*ee+Ue(P)*J,A.y-Ue(P)*ee+Re(P)*J,A.z+.28*C*Re(uo*j)+.24*Wi(J)+G*J+.25*ee),ne=L>=B-2?10795347:Ue(H)>.49?7442767:6133577;p(ae,a(1654311,ne,.36+.63*j),.834-.197*oe+.127*Re(H*7),oe,j,42,H)},[4,3])}}Bu(e,p,a)}x(Ec),d=5.838-Dn,u=.043,x(ov);let v=e.finish("Kitchen wildflowers"),T=v.geometry,b=new Int8Array(4*T.attributes.position.count);b.set(n,s[1].vertex*4);for(let w=0;w<t.length;w+=5)b.set([Math.round(127*t[w+1]),Math.round(127*Math.min(1,t[w+2])),t[w+3],Math.round(125*Re(t[w+4]*19.3))],t[w]*4);return T.setAttribute("floret",new tf(b,4,!0)),nv(v,s,e.mark()),v}function nv(e,t,n){let o=e.geometry,r=o.attributes.position,s=me(0,0,0),a=new _e,l=new eo;for(let S=0;S<t.length;S++){let y=t[S],i=(t[S+1]??n).vertex;y.box=new at;for(let M=y.vertex;M<i;M++)y.box.expandByPoint(s.fromBufferAttribute(r,M));y.box.expandByScalar(.195),y.wide=y.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let S=e.userData.lod;S.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(S.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:p}=e.userData.lod,f=t[1].near-t[1].far,h=new be(new u.array.constructor(p.count+f),1);h.array.set(u.array.subarray(0,t[1].near)),h.array.set(p.array.subarray(t[1].far),t[1].near);for(let S of[...t,n])S.mixed=S.far?S.far+f:0;let c=me(Dn,.705,.924),m=me(5.838,.662,.924),x=me(0,0,0),v=!1,T=!1,b=null,w=me(4.666,1.216,-8.097),g=(S,y)=>s.copy(S).applyMatrix4(e.matrixWorld).distanceToSquared(x)>y*y;e.onBeforeRender=(S,y,i)=>{if(o.drawRange.start||o.drawRange.count!==1/0||i.isArrayCamera||o.index!==u&&o.index!==p)return;let M=o.index===u?"near":"far";x.setFromMatrixPosition(i.matrixWorld),M==="near"&&g(c,6)&&g(m,6)&&(M=g(w,6)?"far":"mixed",o.setIndex(M==="far"?p:h),T=!0),a.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let z=0,E=t.length;b||=is(new _e);let k=!e.userData.seenThrough?.()&&b.from(s.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),R=B=>!l.intersectsBox(B.box)||k&&b.self.hides(B.wide);for(;z<E&&R(t[z]);)z++;for(;E>z+1&&R(t[E-1]);)E--;if(!z&&E===t.length)return;let D=(t[z]??n)[M];o.setDrawRange(D,(t[E]??n)[M]-D),v=!0},e.onAfterRender=()=>{T&&o.setIndex(u),T=!1,v&&o.setDrawRange(0,1/0),v=!1}}function Pu(e){e.uniforms.uGardenBrush=Ko(),e.uniforms.uTimber=sr(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=zi+ir+`varying vec4 vFloret;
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
    }`)}var{sin:Ce,cos:Tt,abs:rv,PI:kr}=Math,cs={x:1.466,y:2.511,z:-8.026,pitch:.36},av=[.12,.42,.68,.88,.99,1,.86,.4],sv=[.1,.42,.74,.93,.97,.78,.46,.02];function Wu(e,t,n,o,r,s,a,l,d,u=!1){let p=u?av:sv,f=p.length-1;e.grid(f,4,(h,c,m,x)=>{let v=2*h-1,T=Math.abs(v),b=u?0:.05*Ce(c*23+d)+.04*Ce(c*37+v*2),w=p[x]*(1+b*T),g=c*c*c,S=u?c+g*(.05*T-.075*(1-T)**2+.02*Ce(v*7+d)):c-.03*T*c,y=u?(.52*v*v*w+c*c)*.64+g*(.1*Ce(v*4+d)-.16*T*T)+.06*Ce(d*3)*v:(.3*T*w+c*c)*.64+.1*T*Ce(c*15+d+v*2)*w,i=n.clone().addScaledVector(o,S).addScaledVector(r,v*w).addScaledVector(s,y);t(e.point(i,Ni(a,l,c),(u?.98+.05*v:1.04-.09*v-.05*T)*(.78+.3*c)),v,c,u?85:42,d)},[4,u?5:4])}var iv=new Ie,cv=new Ie,Ni=(e,t,n)=>iv.set(e).lerp(cv.set(t),Math.min(1,n*1.55)),Fu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function lv(e,t,n,o,r,s,a,l,d,u){e.grid(Fu.length-1,2,(p,f,h,c)=>{let[m,x]=Fu[c],v=2*p-1,T=h===1?Math.max(0,m):m,b=.2*Ce(kr*Math.max(0,m))-.17*m*m,w=n.clone().addScaledVector(r,a*T).addScaledVector(o,a*x*v).addScaledVector(s,a*(b-.24*x*Math.abs(v)));t(e.point(w,Ni(l,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,m)),(h===1?1.26:.88+.14*v)*(.86+.12*Tt(u*5))),v,Math.max(0,m),42,u)},[2,3])}function fv(e,t,n,o,r,s,a,l=5){let d=o.clone().normalize(),u=me(0,1,0).cross(d).normalize(),p=d.clone().cross(u);for(let h=0;h<l;h++){let c=tt*h/l+a,m=r*(l===5?.54:.31),x=u.clone().multiplyScalar(Tt(c)).addScaledVector(p,Ce(c)).multiplyScalar(r*(1+.13*Ce(h*13+a))),v=p.clone().multiplyScalar(Tt(c)*m).addScaledVector(u,-Ce(c)*m);Wu(e,t,n,x,v,d.clone().multiplyScalar(r*(.39+.26*Tt(5*h+a))),...s,a+h*2.4,!0)}let f=(h,c,m)=>n.clone().addScaledVector(d,r*c).addScaledVector(u,r*m*Tt(h)).addScaledVector(p,r*m*Ce(h));e.grid(3,8,(h,c)=>{let m=h*tt;t(e.point(f(m,.02+.17*Ce(kr*.5*c),.19*Tt(kr*.5*c)),Ni(10115614,15905340,c),.78+.36*c+.1*Ce(m)),2*h-1,c,127,a)},[2,3]);for(let h=0;h<11;h++){let c=h*tt/11+a,m=.17+.05*Ce(h*7),x=.27+.04*Tt(h*5+a),v=e.point(f(c,m-.03,x-.045),14257954,.9),T=e.point(f(c-.13,m+.02,x),16764764,1),b=e.point(f(c+.13,m+.02,x),15773754,1),w=e.point(f(c,m+.05,x+.045),16770442,1.1);e.face(v,T,b,w,!1)}}function Nu(){let e=rs({lod:!0}),t=[],n=(a,l,d,u,p)=>t.push(a,l,d,u,p),o=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(a,l)=>{n(e.point(me(3.71+1.91*a,s+.007*Ce(kr*l)+.0035*Ce(41*a+4*l)+.003*Tt(29*l+23*a),-8.178+.332*l),Ni(4140828,5915949,l),.62+.17*Ce(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,d,u,p]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let f=me(a,1.137,-8.051+.034*Ce(u)),h=me(a,s-.004,f.z);for(let c=0;c<18;c++){let m=u+c*2.4,x=.095+.07*(.5+.5*Ce(c*4+u)),v=me(x*Ce(m)+d*.5,l*(.48+.48*Tt(c*3.7))+.055,x*Tt(m)-.042),T=f.clone().addScaledVector(v,.31);e.tube(h,T,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*Ce(c*2.3+u));Wu(e,n,T,v,me(b*Tt(m),.012*Ce(c),-b*Ce(m)),me(.002,-.105,-.029),c%3?4807993:4875079,c%3?9281112:9218677,m)}for(let c of p){let m=f.clone().add(me(d*.36+.055*Tt(c),.141,-.06+.033*Ce(c))),x=m.clone().add(me(.073*Ce(c)+d,l+.053*Tt(4*c),-.084+.063*Tt(c)));e.tube(h,m,.004,.003,7963731,5,!1),e.tube(m,x,.003,.002,9543773,5,!1),yf(e,m,c,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;fv(e,n,x,me(.72*Ce(c),.61+.44*Ce(3*c),-.87),.037+.011*Tt(7*c),v?r:o,c,v?5:8)}}for(let[a,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let p=h=>me(a+d*h+.024*Ce(h*6+a*4),1.205+.035*Ce(kr*Math.min(1,h*5))-l*h,-8.185-.095*Math.min(1,h*5)-.012*Ce(h*7+a*9)),f=p(0);e.tube(me(a-.01,s-.004,-8.115),f,.0036,.0034,7039551,4,!1);for(let h=1;h<=u;h++){let c=h/u,m=p(c),x=h*2.4+a*31,v=h%2?1:-1;e.tube(f,m,.0034-.0016*c,.0032-.0018*c,7039551,4,!1);let T=(.066-.026*c)*(1+.16*Ce(x)),b=v*(.62+.34*Ce(x*1.7))*(1-.45*(h===u)),w=me(Tt(b),-Ce(b),.16*Ce(x*2.3)).normalize(),g=me(.25*v*Tt(x),.34+.16*Ce(x*3),-1).normalize(),S=g.clone().cross(w).normalize();S.y>0&&S.negate();let y=m.clone().addScaledVector(w,v*(.026-.012*c)).add(me(0,.006,-.012-.006*Ce(x)));lv(e,n,y,w,S,g,T,c>.8?6586943:h%2?2902581:4088640,c>.8?11846760:h%2?6061385:9415004,x),f=m}}return Cu(e,t)}var zc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Ou(){let e=rs({lod:!0}),t=5260085,n=8743241;function o(a,l,d,u,p,f,h,c=0){let m=[];for(let v of[-1,1])for(let T of[-1,1])for(let b of[-1,1]){let w=T*p*.5,g=b*f*.5;m.push(me(a+v*u*.5,l+w*Tt(c)-g*Ce(c),d+g*Tt(c)+w*Ce(c)))}function x(v,T,b,w,g){let S=e.point(m[v],h,g),y=e.point(m[T],h,g);e.face(S,y,e.point(m[b],h,g),e.point(m[w],h,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let l of[-1,1]){let d=a+l*.857,u=2.815+.011*Ce(6*d);for(let p=0;p<5;p++){let f=p*13+d,h=d+(p-2)*.099,c=u+.009*Tt(f*4),m=1.277+.012*Ce(f*7);o(h,c+m*.5,-7.854,.097,m,.061,r[(p+(l===1?2:0))%5]);for(let x=0;x<7;x++){let v=h+.043*Ce(7*x+f),T=c+(x%2?1.276:0),b=(x%2?-1:1)*(.062+.057*Ce(3*x+f)),w=-7.8856,g=e.point(me(v-.008,T,w),11442037),S=e.point(me(v+.006,T,w),11836280);e.face(g,S,e.point(me(v+.003,T+b,w),9011560))}}for(let p of[.19,1.071]){let f=u+p;o(d,f,-7.901,.5,.079,.039,7633766),o(d,f+.038,-7.926,.5,.009,.009,10921346),o(d-l*.117,f,-7.926,.31,.028,.011,t),e.tube(me(d-l*.267,f-.038,-7.92),me(d-l*.267,f+.038,-7.92),.014,.014,t,7);for(let h of[0,.19])e.blob(d-l*h,f,-7.935,.01,.01,.005,10059869,0,4)}}let s=cs.x;for(let a of[-1,1]){let l=s+.643*a;o(l,2.33,-7.837,.063,.394,.081,6902584),o(l,2.449,-8.046,.058,.062,.47,8020550,-cs.pitch),o(l,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let l=s+(a-4.5)*.165,d=.011*Tt(a*1.35)-.016*Ce(a*kr/9);o(l,cs.y+d*.4,cs.z,.163,.044,.598+.016*Ce(a*3),[8744275,9599835,9008734][a%3],-cs.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of zc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,u=[];for(let p=0;p<=l;p++){let f=p/l*kr/2,h=.232,c=.594+h*Ce(f),m=-7.826-.25*(1-Tt(f)),x=me(0,.25*Ce(f),h*Tt(f)).normalize(),v=.019+.007*rv(2*p/l-1);u.push([-1,1].map(T=>[-1,1].map(b=>me(a+b*d,c+T*v*x.y,m+T*v*x.z))))}for(let p=0;p<l;p++){let[f,h]=[u[p],u[p+1]],c=6440757,m=.62+.4*p/l,x=(v,T,b,w,g)=>e.face(e.point(v,c,g),e.point(T,c,g),e.point(b,c,g),e.point(w,c,g));x(f[0][0],f[0][1],h[0][0],h[0][1],1.25-m*.5),x(f[1][1],f[1][0],h[1][1],h[1][0],m),x(f[0][1],f[1][1],h[0][1],h[1][1],.88),x(f[1][0],f[0][0],h[1][0],h[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Oi=1e-4,Bn=48;function Iu(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((d,u)=>{r[d]=l,s[d]=u})),t.forEach(({ids:a,at:l},d)=>{let u=a.map(l),p=0,f=0;for(let[y,i]of u)p=Math.max(p,y),f=Math.max(f,i);let h=new Float32Array(Bn).fill(-1),c=new Float32Array(Bn).fill(9),m=new Float32Array(Bn).fill(-9),x=(y,i)=>Math.min(Bn-1,Math.max(0,Math.floor(y/i*Bn))),v=(y,i)=>{let M=x(y,p),z=x(i,f);h[M]=Math.max(h[M],i),c[z]=Math.min(c[z],y),m[z]=Math.max(m[z],y)};for(let[y,i]of u)v(y,i);for(let y=0;y<n.length;y++){let i=n[y],M=n[y%3===2?y-2:y+1];if(i>M||r[i]!==d||r[M]!==d)continue;let[z,E]=u[s[i]],[k,R]=u[s[M]],D=Math.ceil(2*Bn*Math.max(Math.abs(k-z)/p,Math.abs(R-E)/f));for(let B=1;B<D;B++)v(z+(k-z)*B/D,E+(R-E)*B/D)}let T=y=>y.map((i,M)=>{let z=[y[M-1],i,y[M+1]].filter(E=>E!==void 0&&Math.abs(E-i)<.03);return z.reduce((E,k)=>E+k,0)/z.length}),b=T(h),w=T(c),g=T(m),S=(y,i,M)=>{let z=Math.min(Bn-1,Math.max(0,i/M*Bn-.5)),E=Math.floor(z),k=Math.min(Bn-1,E+1);return Math.abs(y[E]-y[k])>.05?y[x(i,M)]:y[E]+(y[k]-y[E])*(z-E)};u.forEach(([y,i],M)=>{let z=Math.max(0,Math.min(S(b,y,p)-i,y-S(w,i,f),S(g,i,f)-y)),E=a[M]*4;o[E]=y/Oi,o[E+1]=i/Oi,o[E+2]=z/Oi,o[E+3]=d+2})}),o}var uv=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${bf}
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
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Oi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+uv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Rr,cos:ma,PI:$u,min:_r,max:pa,abs:ha,hypot:Gu,asin:dv,floor:mv}=Math,Tc=$u*2,kc=(e,t,n)=>{let o=_r(1,pa(0,(n-e)/(t-e)));return o*o*(3-2*o)},$t={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},hv=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ii=e=>{let t=_r(21.9999,pa(0,(e+2.75)/.25)),n=mv(t),o=t-n,r=u=>hv[_r(22,pa(0,u))],[s,a,l,d]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(l-s+o*(2*s-5*a+4*l-d+o*(3*(a-l)+d-s)))},Rc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Cn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},pv=(e,t,n)=>{let o=e-$t.mid[0],r=n-$t.mid[1],s=o*$t.along[0]+r*$t.along[1];return[s,o*$t.across[0]+r*$t.across[1]-$t.off,t-Ii(s)]},qi=(e,t,n)=>[$t.mid[0]+e*$t.along[0]+(t+$t.off)*$t.across[0],n+Ii(e),$t.mid[1]+e*$t.along[1]+(t+$t.off)*$t.across[1]];function ju(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[l,d,u]=pv(n.getX(a),n.getY(a),n.getZ(a));if(ha(l)>2.6||u<-.2||u>.075||ha(d)>.11)continue;let p=Rc[0];for(let v of Rc)ha(v[0]-l)<ha(p[0]-l)&&(p=v);let f=ha(l-p[0]),h=t(a),c=l>2.262||l<-2.475,m=(!h||c)&&Gu(d,u)<(c?.024:.0175),x=!h&&f<.034&&u>.004;if(m||x){r[a]=1;let v=_r(1,.0028/pa(1e-4,Gu(d,u))),T=f<(c?.3:.17)?p[0]+Math.sign(l-p[0])*_r(f,.016):l;n.setXYZ(a,...qi(T,d*v,u*v))}else{let v=(1-kc(.013,.062,f))*(1-kc(-.08,-.165,u));if(v>0){let T=pa(-Cn.nip,_r(Cn.nip,d*.16));n.setXYZ(a,...qi(l,d+(T-d)*v,u))}}!h&&f<(ha(l)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let l=a.array,d=[];for(let u=0;u<l.length;u+=3)r[l[u]]&&r[l[u+1]]&&r[l[u+2]]||d.push(l[u],l[u+1],l[u+2]);return new be(new l.constructor(d),1)}}}var Vu=0,Uu=1,vv=2,xv=3;function gv(){let e=ea(),t=Cn.r,n=a=>{let l=a?14:6;Rc.forEach(([p,f,h],c)=>{e.id=c;let m=1+.05*Rr(c*5.1),x=ma(f),v=Rr(f),T=ma(h),b=Rr(h);e.shift=([S,y,i])=>{let M=S*x-i*v,z=S*v+i*x;return qi(p+M,y*T-z*b,y*b+z*T+Ii(p)-Ii(p+M))};let w=Cn.head*m,g=a?[[w,1e-4],[w-6e-4,.004],[w-.0024,.0073],[w-.0054,.0094],[w-.0086,.0098],[w-.0118,.0088],[w-.0142,.007],[w-.0162,.0064],[w-.0184,.0067],[w-.022,.008],[.019,t],[.015,t],[Cn.crotch,t]]:[[w,1e-4],[w-.004,.0088],[w-.01,.0096],[w-.016,.0064],[Cn.crotch,t]];e.net(g.length-1,l,(S,y,i,M)=>{let[z,E]=g[M],k=S*Tc;e.put([E*ma(k),E*Rr(k),z],S,z,Vu)}),a&&e.net(3,l,(S,y,i,M)=>{let z=S*Tc,E=t+[2e-4,.001,.001,2e-4][M];e.put([E*ma(z),E*Rr(z),[.0108,.011,.0182,.0184][M]],S,M/3,vv)});for(let S of[-1,1]){let y=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(M,z)=>{let E=Cn.crotch+(Cn.foot*m-Cn.crotch)*M,k=t*(1-.1*M)*(M>.9?Math.sqrt(pa(.1,1-((M-.9)/.108)**2)):1),R=.004+.003*kc(.55,1,M),D=dv(_r(.94,.003/k)),B=D+($u-2*D)*z;return[k*ma(B),S*(R+k*Rr(B)-.003),E]};e.net(y.length-1,a?10:4,(M,z,E,k)=>e.put(i(y[k],M),.5+S*(.05+.4*M),i(y[k],M)[2],Vu)),e.net(y.length-1,1,(M,z,E,k)=>e.put(i(y[k],M),M,i(y[k],M)[2],Uu)),a&&e.net(1,10,(M,z)=>{let E=i(1,M),k=i(1,.5);e.put(z?[0,(E[1]+k[1])/2,E[2]-8e-4]:E,M,z,Uu)})}}),e.shift=p=>p,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(p,f)=>{let h=$t.end*(2*f-1),c=p*Tc;e.put(qi(h,$t.r*ma(c),$t.r*Rr(c)),p,h,xv)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new be(s.slice(0,o),1),far:new be(s.slice(o),1)}}var yv=`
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
`;function Ku(e){let{geometry:t,near:n,far:o}=gv(),r=new zt({side:Ze,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{s.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+yv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let l=new Ae(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Gi=.5,ur=8;function wv(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Gi)},()=>[]);for(let f=0;f<e.count;f++){let h=e.getY(f);if(h<=r||h>=n)continue;let c=e.getX(f),m=e.getZ(f);Math.hypot(c-o,m-s)<4&&a[Math.floor((h-r)/Gi)]?.push(c,m)}let l=[],d=o,u=s,p=1;return a.forEach((f,h)=>{for(let c=0;c<4;c++){let m=[];for(let T=0;T<f.length;T+=2)Math.hypot(f[T]-d,f[T+1]-u)<p*1.45+.08&&m.push(f[T],f[T+1]);if(m.length<16)return;let x=T=>{let b=m.filter((w,g)=>g%2===T).sort((w,g)=>w-g);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let T=0;T<m.length;T+=2)v.push(Math.hypot(m[T]-d,m[T+1]-u));p=v.sort((T,b)=>T-b)[v.length>>1]}l.push([d,r+(h+.5)*Gi,u,p])}),l}function Xu(e,t,n){let o=wv(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Gi,s[2],s[3]*.8]);let a=[],l=[];return o.forEach(([d,u,p,f],h)=>{for(let c=0;c<ur;c++){let m=c/ur*Math.PI*2;if(a.push(d+f*Math.cos(m),u,p+f*Math.sin(m)),!h)continue;let x=(h-1)*ur+c,v=(h-1)*ur+(c+1)%ur;l.push(x,x+ur,v,v,x+ur,v+ur)}}),Zu("Trunk shade",a,l)}function Yu({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:p}of e){let{nx:f,ny:h}=u,c=n.length/3,m=new Set;for(let{id:x,keys:v,blend:T}of p)r.add(x),T>.3&&m.add(v[0]);n.push(...u.rest);for(let x=0;x<h-1;x++)for(let v=0;v<f-1;v++){let T=x*f+v;m.has(T)&&o.push(c+T,c+T+f,c+T+1,c+T+1,c+T+f,c+T+f+1)}}let s=t.length/3,a=[[],[]],l=1/0,d=-1/0;for(let u=0;u<s;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<s;u++){let p=t[u*3];!r.has(u)&&(p-l<.16||d-p<.16)&&a[p-l<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let p=b=>{let w=u.map(g=>t[g*3+b]).sort((g,S)=>g-S);return[w[Math.floor(w.length*.05)],w[Math.floor(w.length*.95)],w[0],w[w.length-1]]},[f,h]=p(0),[,,c,m]=p(1),[x,v]=p(2),T=n.length/3;for(let b of[c,m])n.push(f,b,x,h,b,x,h,b,v,f,b,v);for(let b=0;b<4;b++){let w=(b+1)%4;o.push(T+b,T+b+4,T+w,T+w,T+b+4,T+w+4)}o.push(T+4,T+7,T+5,T+5,T+7,T+6)}return Zu("Laundry shade",n,o)}function Zu(e,t,n){let o=new je;o.setAttribute("position",new $e(t,3)),o.setIndex(n);let r=new Ae(o,new zt({colorWrite:!1,depthWrite:!1,side:Ze}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Qu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Ju=`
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
`;var ls={tile:{value:null},on:{value:0}},bv=`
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
`,Sv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function td(e,t){let n=oa(e,bv,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=oa(e,Sv,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),ls.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),ls.on.value=1}var od=`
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
`;var fs={tile:{value:null},on:{value:0}},Mv=`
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
`,Ev=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function nd(e,t){let n=oa(e,Mv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=oa(e,Ev,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),fs.tile.value=r.paint().texture,o.dispose(),fs.on.value=1}function rd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,l=0;for(;l<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=s>>>28,u=l+16<r?l+16:r;for(s<<=4,a-=4;l<u;l++){let p=0,f;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(f=Math.clz32(~s))>=a;)for(p+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(p+=f,s=s<<f<<1,a-=f+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let h=d?p<<d|s>>>32-d:p;s<<=d,a-=d;let c=l%t;o[l]=(h&1?-(h+1>>1):h>>1)+(l<t?c?o[l-1]:0:c?o[l-1]+o[l-t]-o[l-t-1]:o[l-t])}}return o}function ad(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=rd(o,n.island.N),s=rd(o,n.ground.N,n.island.bytes),a=({N:l,x0:d,z0:u,cw:p,ch:f},h)=>{let c=new Float32Array(r.length);for(let m=0;m<c.length;m++)c[m]=(r[m]+(h?h[m]:0))/n.scale;return{N:l,x0:d,z0:u,cw:p,ch:f,h:c}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function sd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!zv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function zv(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var id=`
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
`;var Pn=.02,va=9.8,cd=new Z(.84,.24,.485).normalize(),Tv=`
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
  }`,kv=`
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
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Rv=`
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
  }`,_v=`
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
  }`,Av=`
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
  }`,Lv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Hv=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Dv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Bv=`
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
  }`;function fd({scene:e,camera:t,rand:n=Math.random}){let o=(O,F)=>O+(F-O)*n(),r=0,s=[0,1,2].map(()=>{let O={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:cd},uSea:{value:Pn},uWet:{value:1}},F=new Ae(new je,new yt({uniforms:O,vertexShader:Tv,fragmentShader:kv,side:Ze,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:O,leap:null}}),a=s[0].mesh,l=!1;function d(O){for(let F of s)F.mesh.geometry=O;l=!0}let u=new df(1,1,1,48,8,!0),p=Array.from({length:6},()=>{let O={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:cd},uC:{value:new Z}},F=new Ae(u,new yt({uniforms:O,vertexShader:Rv,fragmentShader:_v,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:O,t0:-1e9,life:1}}),f=new Ei(.5,40).rotateX(-Math.PI/2),h=Array.from({length:6},()=>{let O={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Z}},F=new Ae(f,new yt({uniforms:O,vertexShader:Dv,fragmentShader:Bv,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:O,t0:-1e9,life:1,r:.5}}),c=new jo(1,1),m={value:1},x=Array.from({length:8},()=>{let O={uAge:{value:0},uOpacity:{value:.2},uDay:m},F=new Ae(c,new yt({uniforms:O,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Hv,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:O,t0:-1e9,life:1.3,p:new Z,size:.4}}),v=160,T=new je,b=new Float32Array(v*12),w=[];for(let O=0;O<v;O++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],O*12);let F=O*4;w.push(F,F+1,F+2,F,F+2,F+3)}T.setAttribute("position",new be(b,3)),T.setIndex(w),T.userData.dynamic=!0;let g=new be(new Float32Array(v*12),3),S=new be(new Float32Array(v*12),3),y=new be(new Float32Array(v*4).fill(-1e9),1),i=new be(new Float32Array(v*4),1);T.setAttribute("aP0",g),T.setAttribute("aV0",S),T.setAttribute("aT0",y),T.setAttribute("aSize",i);let M={uT:{value:0},uPx:{value:.001},uSea:{value:Pn}},z=new Ae(T,new yt({uniforms:M,vertexShader:Av,fragmentShader:Lv,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));z.frustumCulled=!1,z.visible=!1,e.add(z);let E=0,k=-1;function R(O,F,Y,Q=r){let se=E;E=(E+1)%v;for(let ie=se*4;ie<se*4+4;ie++)g.setXYZ(ie,O.x,O.y,O.z),S.setXYZ(ie,F.x,F.y,F.z),y.setX(ie,Q),i.setX(ie,Y);g.needsUpdate=S.needsUpdate=y.needsUpdate=i.needsUpdate=!0,k=Math.max(k,Q+1.7)}let D=null,B=0,L=[-1e9,-1e9,-1e9,-1e9];function _(O){D=O}let A=O=>O.reduce((F,Y)=>r-Y.t0>Y.life?Y:r-F.t0>r-Y.t0?F:Y,O[0]),H=new Z,C=new Z;function P(O,F,Y,Q,se=0){let ie=Y?1+.6*se:.45,ge=Y?.8:.4,de=A(p);de.t0=r,de.life=ge,de.mesh.position.set(O,Pn-.01,F),de.mesh.visible=!0,de.u.uR0.value=Y?.08:.04,de.u.uR1.value=Y?.15*ie:.08,de.u.uH.value=Y?o(.4,.52)*ie:o(.22,.3),de.u.uSeed.value=n(),de.u.uC.value.set(O,Pn,F);let xe=A(h);xe.t0=r,xe.life=Y?3.2:2,xe.r=Y?.55*ie:.3,xe.mesh.position.set(O,Pn+.004,F),xe.mesh.visible=!0,xe.u.uSeed.value=n(),xe.u.uC.value.set(O,Pn,F);let Ee=Math.round(Y?o(22,34)*Math.min(ie,1.4):o(8,12)),he=de.u.uR1.value;for(let ze=0;ze<Ee;ze++){let ye=o(0,Math.PI*2),De=o(55,80)*Math.PI/180,He=Y?o(1.5,3):o(1.1,2.2);H.set(O+Math.cos(ye)*he*.8,Pn+o(.02,.12),F+Math.sin(ye)*he*.8),C.set(Math.cos(ye)*Math.cos(De)*He+Q.x*.15,Math.sin(De)*He,Math.sin(ye)*Math.cos(De)*He+Q.z*.15),R(H,C,o(.015,.03),r+(Y?.06:0)+o(0,.05))}if(Y)for(let ze=0;ze<3;ze++){let ye=A(x);ye.t0=r+.05*ze,ye.life=o(1,1.5),ye.size=o(.35,.6)*ie,ye.p.set(O+o(-.15,.15),Pn+o(.1,.25),F+o(-.15,.15)),ye.u.uOpacity.value=o(.05,.1)}if(D){let ze=B;B=(B+1)%4,D[ze].set(O,F,0,Y?1:.6),L[ze]=r}}let G=new Jt,K=new Jt,j=new _e,oe=new Z(0,1,0),J=new Z(0,0,1),ee=new Z,ae=new Z,te=new Z;function ne(O,F,Y=o(0,Math.PI*2)){let Q=l&&s.find(Zt=>!Zt.leap);if(!Q)return!1;let se=o(.5,.66),ie=o(.4,.75),ge=.55*se,de=ie+ge,xe=Math.sqrt(2*de/va),Ee=2*xe,he=va*xe,ze=o(1.7,2.6),ye=ze/Ee,De=(he-Math.sqrt(he*he-2*va*ge))/va,He=n()<.55?o(.6,1):o(0,.3);return Q.leap={t0:r,L:se,dur:Ee,vy:he,vh:ye,dir:new Z(Math.cos(Y),0,Math.sin(Y)),x0:O,z0:F,depth:ge,tOut:De,tIn:Ee-De,roll:(n()<.5?-1:1)*(.15+.75*He),slap:He,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},Q.mesh.scale.setScalar(se),Q.mesh.visible=!0,!0}let X=[];function U(O){if(!l)return!1;let F=r,Y=o(0,Math.PI*2),Q=null;for(let se of O){let ie=se===Q;Q=se,ie||(Y=o(0,Math.PI*2)),X.push({at:F,x:se.x+(ie?o(-1.6,1.6):0),z:se.z+(ie?o(-1.6,1.6):0),a:Y+o(-.5,.5)}),F+=ie?o(.25,1.1):o(.4,2.2)}return!0}function q(O,F,Y){return Y.set(O.x0+O.dir.x*O.vh*F,Pn-O.depth+O.vy*F-.5*va*F*F,O.z0+O.dir.z*O.vh*F)}function W(O,F){let Y=O.leap,Q=r-Y.t0,se=O.u;if(Q>Y.dur+.25){O.leap=null,O.mesh.visible=!1;return}q(Y,Q,O.mesh.position);let ie=Math.max(0,Q-.05);ae.set(Y.dir.x*Y.vh,Y.vy-va*ie,Y.dir.z*Y.vh),j.lookAt(ae,ee,oe),G.setFromRotationMatrix(j);let ge=Math.min(1,Math.max(0,(Q-Y.tOut)/Math.max(Y.tIn-Y.tOut,.01)));G.multiply(K.setFromAxisAngle(J,Y.roll*(ge*ge*(3-2*ge)))),O.mesh.quaternion.copy(G);let de=Q-Y.tOut,xe=Q<Y.tOut?1:Math.exp(-Math.max(0,de)/.12);Y.phase+=F*(Q<Y.tOut?8:5)*6.2832,se.uPhase.value=Y.phase,se.uAmp.value=.1*xe+.012,se.uFlex.value=Y.kick*.5*(.15*I(.55,.95,ge)-.1*Math.exp(-Math.max(0,de)/.1)*(Q>Y.tOut?1:0)),de>0&&de<.22&&n()<Math.min(1,F*50)&&(O.mesh.localToWorld(te.set(0,0,-.42)),R(te,ae.clone().multiplyScalar(.5).add(C.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Y.crossed===0&&Q>=Y.tOut&&(Y.crossed=1,q(Y,Y.tOut,H),P(H.x,H.z,!1,ae)),Y.crossed===1&&Q>=Y.tIn&&(Y.crossed=2,q(Y,Y.tIn,H),P(H.x,H.z,!0,ae,Y.slap))}function I(O,F,Y){let Q=Math.min(1,Math.max(0,(Y-O)/(F-O)));return Q*Q*(3-2*Q)}function N(O){r+=O;for(let F=X.length-1;F>=0;F--)if(r>=X[F].at){let Y=X.splice(F,1)[0];ne(Y.x,Y.z,Y.a)}for(let F of s)F.leap&&W(F,O);for(let F of p){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y)}for(let F of h){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,Y*3),2)))))}for(let F of x){let Y=(r-F.t0)/F.life;F.mesh.visible=Y>=0&&Y<=1,F.mesh.visible&&(F.u.uAge.value=Y,F.mesh.position.copy(F.p).y+=.12*Y*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*Y)))}if(z.visible=r<k,M.uT.value=r,z.visible&&(M.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let F=0;F<4;F++){let Y=r-L[F];Y>4.5?D[F].w=0:D[F].z=Y}}return{fish:a,fishes:s.map(O=>O.mesh),setBody:d,setRipples:_,setDay(O){m.value=O},start:ne,school:U,update:N,splash:P,parts:{crowns:p,foams:h,mists:x,drops:z},get active(){return X.length>0||s.some(O=>O.leap)},get ready(){return l}}}var{sin:xa,cos:us,PI:ga,min:Ar,max:Lr,hypot:Cv,abs:md}=Math,_c=2*ga,Pv=(e,t,n)=>e+(t-e)*n,Fv=.4,Wv=.02,Nv=1.15,Ov=new _e;var ao=6,ya=7,ud=[.9,1.02,1.08,1.04,.92,.66],Iv=.088,dd={full:[0,3,1,4,0,2,5,ao,ao,ao,ao,ao,ya,ya],light:[0,3,1,4,2,ao,ao,ao,ya,ya]},qv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Gv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Vv=(e,t)=>{let n=e.length-1,o=Ar(n-1e-6,Lr(0,t*n)),r=Math.floor(o),s=o-r,a=l=>e[Lr(0,Ar(n,l))];return[0,1].map(l=>{let d=a(r-1)[l],u=a(r)[l],p=a(r+1)[l],f=a(r+2)[l];return .5*(2*u+(p-d)*s+(2*d-5*u+4*p-f)*s*s+(3*u-d-3*p+f)*s*s*s)})};function Uv(e,t,n){let o=Vv(t?Gv:qv,n),r=(l,d)=>Lr(0,1-md(n-l)/d),s=Lr(0,Ar(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*us(n*_c*11)+(e===2?0:.1*r(.5,.06)):.016*us(n*_c*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function $v(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,l,d,u,p)=>(a.pos.push(...l),a.nor.push(...d),a.part.push(...u),a.ink.push(...p),a.pos.length/3-1);e.forEach((a,l)=>{let d=l*7%10/10,u=(f,h)=>f.forEach(([c,m,x,v,T],b)=>{let w=f[Lr(0,b-1)],g=f[Ar(f.length-1,b+1)],S=-(g[1]-w[1])/(md(g[0]-w[0])+1e-6);for(let y=0;y<h;y++){let i=y/h*_c,M=Cv(1,S),z=o(t,[m*us(i),v+x*xa(i),c],[us(i)/M,xa(i)/M,S/M],[l,0,d,a],T);if(b){let E=z-h,k=z-y+(y+1)%h;t.index.push(E,k-h,z,k-h,k,z)}}}),p=(f,h,c)=>f.forEach((m,x)=>{let v=o(t,[m[0]-h,m[1],m[2]],[0,1,0],[l,0,d,a],c);o(t,[m[0]+h,m[1]+h,m[2]],[0,1,0],[l,0,d,a],c),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let f=Iv*ud[a],h=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],c=h.map(x=>x*.42),m=ud[a];u([[-.03,3e-4,3e-4,0,c],[-.0285,.0026,.0024,0,c],[-.024,.0033,.003,0,c],[-.0205,.0024,.0024,0,c],[-.016,.0044,.0044,4e-4,h],[-.008,.0054,.0052,6e-4,h],[-.001,.004,.004,0,h],[.004,.0032,.0031,0,c],[.014,.0036,.0034,-4e-4,c],[.026,.0026,.0025,-.0012,c],[.035,4e-4,4e-4,-.002,c]].map(([x,v,T,b,w])=>[x*m,v*m,T*m,b*m,w]),8);for(let x of[-1,1]){p([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(T=>T*m)),42e-5*m,[.1,.075,.055]),p([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(T=>T*m)),.0011*m,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])p([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(T=>T.map(b=>b*m)),4e-4*m,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let b=[.34,.72,1],w=v?5e-4:-.0085,g=o(t,[x*.0028*m,.0016,w*m],[0,1,0],[l,x*(1+v),0,a],[0,0,0]),S=b.map(y=>Array.from({length:27},(i,M)=>{let[z,E]=Uv(a,v,M/26).map(R=>R*y),k=.055*xa(Ar(1,z)*ga)+(v?0:.01);return o(t,[x*(.0028*m+z*f),.0016+k*f,w*m-E*f],[-x*.16*us(Ar(1,z)*ga),1,0],[l,x*(1+v),y,a],[z,E,M/26])}));for(let y=0;y<26;y++){t.index.push(g,S[0][y],S[0][y+1]);for(let i of[0,1])t.index.push(S[i][y],S[i+1][y],S[i][y+1],S[i][y+1],S[i+1][y],S[i+1][y+1])}}}else if(a===ao){let f=[.016,.014,.013],h=[.62,.37,.03],c=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,f],[-.0172,.0034,.0032,-.001,f],[-.0135,.0043,.0042,-6e-4,f],[-.0112,.004,.004,0,h],[-.0085,.0068,.0066,8e-4,h],[-.0062,.0077,.0075,.001,f],[-.001,.0076,.0074,8e-4,f],[.0015,.0066,.0064,4e-4,h],[.004,.008,.0076,2e-4,h],[.0058,.0085,.0081,0,f],[.011,.0084,.0079,-8e-4,f],[.0128,.0078,.0074,-.0012,c],[.0168,.0052,.005,-.0024,c],[.019,4e-4,4e-4,-.0032,c]],10);for(let m of[-1,1]){p([[m*.0012,.0016,-.0168],[m*.0036,.0052,-.0205],[m*.0052,.0034,-.0238]],45e-5,f),[-.008,-.004,.001].forEach((x,v)=>p([[m*.0045,-.004,x],[m*.0085,-.0075,x+.001+.002*v],[m*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:f));for(let x of[0,1])r(l,m,x,x?.0125:.0185,x?.0052:.0068,[m*.0052,.0062,x?-.001:-.004],a,.28)}}else{let f=[.1,.3,.06],h=[.02,.2,.52],c=[.012,.022,.03],m=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,c],[-.0215,.0046,.0048,2e-4,f],[-.014,.0062,.0068,8e-4,f],[-.007,.0052,.0056,4e-4,f],[-.003,.0034,.0034,0,c]];for(let v=0;v<=18;v++){let T=v/18;x.push([T*.078,Pv(.0032,.0021,T**.6)*(1+.22*Lr(0,T-.8)*5),.0024,-.0016*xa(T*ga*.9)-.004*T*T,v%2?h:v%4?[.016,.11,.3]:c])}x.push([.08,3e-4,3e-4,-.004,c]),u(x,8);for(let v of[-1,1]){p([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,c);for(let T of[0,1])r(l,v,T,.064,T?.0185:.015,[v*.003,.0062,T?-.005:-.015],a,T?-.1:.1)}}});function r(a,l,d,u,p,f,h,c){let m=h===ao?7:12,x=-1;for(let v=0;v<=m;v++){let T=v/m,b=p*(h===ao?xa(ga*(.08+.88*T))**.7:Ar(1,.22+3.2*T)**.7*(1-Lr(0,(T-.72)/.28)**2.2)**.5*(d?1-.25*T:.78+.22*T)),w=-c*u*T,g=[.38,-.62].map(S=>o(n,[f[0]+l*T*u,f[1]+.04*u*xa(T*ga),f[2]+w-S*b],[0,1,0],[a,l*(1+d),T,h],[T*u,S*b,S>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let s=a=>{let l=new je;for(let[d,u,p]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(d,new $e(p,u));return l.setIndex(a.index),l.boundingSphere=new yo(new Z,1e4),l};return{solid:s(t),clear:s(n)}}var jv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,hd=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Kv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Xv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${hd}
${Kv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Yv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${hd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function pd({scene:e,phone:t=!1}){let n=t?dd.light:dd.full,o=n.length,r=Array.from({length:o},()=>new _t),s=Array.from({length:o},()=>new _t),a={value:0},l={value:1},{solid:d,clear:u}=$v(n),p={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:l},f=(S,y,i)=>{let M=new Ae(S,new yt({uniforms:p,vertexShader:jv(o),fragmentShader:y,side:Ze,fog:!1,...i}));return M.frustumCulled=!1,M.visible=!1,M.matrixAutoUpdate=!1,e.add(M),M},h=f(d,Xv,{}),c=f(u,Yv,{transparent:!0,depthWrite:!1});h.name="insects",c.name="insect_wings",c.renderOrder=3;let m=S=>n.flatMap((y,i)=>(S==="butterfly"?y<6:y===S)?[i]:[]);function x(S,y,i,M,z,E,k,R,D=1){r[S].set(y,i,M,z),s[S].set(E,k,R,D)}let v=new _e,T=new eo,b=new yo,w=S=>(b.radius=Fv,b.center.set(S.x,S.y,S.z),T.intersectsSphere(b)?!0:(b.center.y=2*Wv-S.y,T.intersectsSphere(b)));function g(S){let y=!1,i=!1;if(l.value>0){S.updateWorldMatrix(!0,!1);let M=v.copy(S.projectionMatrix).elements;for(let z of[0,5,8,9])M[z]/=Nv;T.setFromProjectionMatrix(v.multiply(Ov.copy(S.matrixWorld).invert()));for(let z=0;z<o&&!(y&&i);z++)s[z].w>0&&!(y&&n[z]<ao)&&w(r[z])&&(y=!0,i||=n[z]>=ao)}h.visible=y,c.visible=i}return{mesh:h,wings:c,roll:n,of:m,pose:x,at:r,how:s,clock:a,all:l,held:!1,away:S=>{s[S].w=0},look:g,show(){let S=l.value>0;h.visible=S&&s.some(y=>y.w>0),c.visible=S&&n.some((y,i)=>y>=ao&&s[i].w>0)}}}var{sin:To,cos:dr,PI:Lc,min:Zv,max:Qv,abs:Hc,hypot:vd,sqrt:gd}=Math,wa=2*Lc,Jv=(e,t,n)=>e+(t-e)*n,Vi=[36,52],pn=.02,Dc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],e5=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],t5=(e,t)=>{let n=e-wt.centre[0],o=t-wt.centre[1];return Hc(n*wt.axis[0]+o*wt.axis[1])<5.5&&Hc(o*wt.axis[0]-n*wt.axis[1])<2.4},xd=[-.72,-.17];function yd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Dc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let l=n()*wa,d=r.r*gd(n()),u=r.at[0]+dr(l)*d*1.25,p=r.at[1]+To(l)*d,f=n()*wa,h=n(),c=e(u,p);if(c==null||c<xd[0]||c>xd[1]||e5.some(([x,v,T])=>vd(u-x,p-v)<T)||t5(u,p))continue;let m=.085+.085*h**1.3;s.some(x=>vd(x[0]-u,x[2]-p)<.98*(x[3]+m))||s.push([u,c,p,m,f,h])}o.push(...s)}return{pads:o}}function wd(e,{level:t,time:n},o=!1){let r=yd(e).pads,s=[],a=[],l=[],d=[],u=o?16:22,p=(x,v,T)=>(s.push(...x),a.push(v[0],v[1]),l.push(...T),s.length/3-1);for(let[x,,v,T,b,w]of r){let g=w>.82?.02:.004,S=[0,.5,.86,1],y=s.length/3;S.forEach((i,M)=>{for(let z=0;z<=u;z++){let E=b+.2+(wa-.4)*z/u,k=1+.03*To(E*5+w*30)+.02*To(E*9),R=T*i*(M?k:0),D=M?1:0;p([x+dr(E)*R*D,pn+.007+g*i**4*(1+.5*To(E*3+w*9))+.0025*i*i*To(E*4+w*20),v+To(E)*R*D],[x,v],[w*.9,(E-b)/wa,i])}});for(let i=0;i<S.length-1;i++)for(let M=0;M<u;M++){let z=y+i*(u+1)+M;i&&d.push(z,z+1,z+u+1),d.push(z+1,z+u+2,z+u+1)}}let f=r.filter((x,v)=>v%4===1&&x[5]<.8);f.forEach(([x,,v,T,b,w],g)=>{let S=b+3,y=x+dr(S)*T*1.05,i=v+To(S)*T*1.05,M=.07+.02*(w*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,R,D,B,L],_)=>{for(let A=0;A<k;A++){let H=b+(A+_*.37)/k*wa,C=M*R,P=Jv(1.35,D,z),G=dr(H),K=To(H),j=s.length/3;for(let oe=0;oe<=3;oe++)for(let J=-1;J<=1;J++){let ee=oe/3,ae=B/.024*.3*M*To(Lc*Zv(1,.12+ee*.8))**.8*(oe===3?.1:1)*J,te=C*To(P)*ee+C*.22*ee*ee-C*.16*(1-Hc(J))*To(Lc*ee);p([y+G*(C*dr(P)*ee+.006)-K*ae,pn+.012+.004*_+te,i+K*(C*dr(P)*ee+.006)+G*ae],[x,v],[L+w*.9,J,ee])}for(let oe=0;oe<3;oe++)for(let J=0;J<2;J++){let ee=j+oe*3+J;d.push(ee,ee+1,ee+3,ee+1,ee+4,ee+3)}}}),z===1)for(let k=0;k<14;k++){let R=k*2.4,D=.004+.016*gd(k/14),B=dr(R),L=To(R),_=pn+.03+.014*(1-k/20),A=s.length/3;p([y+B*D*.5-L*.002,pn+.018,i+L*D*.5+B*.002],[x,v],[3,0,0]),p([y+B*D*.5+L*.002,pn+.018,i+L*D*.5-B*.002],[x,v],[3,0,0]),p([y+B*D*1.3,_,i+L*D*1.3],[x,v],[3,0,1]),d.push(A,A+1,A+2)}});let h=new je;h.setAttribute("position",new $e(s,3)),h.setAttribute("floats",new $e(a,2)),h.setAttribute("made",new $e(l,3)),h.setIndex(d),h.computeVertexNormals();{let x=h.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let c=new zt({side:Ze});c.name="water_lilies",c.customProgramCacheKey=()=>"water-lilies",c.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${pn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(pn-.05).toFixed(3)}, floats.y), smoothstep(${Vi[0].toFixed(1)}, ${Vi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",o5)};let m=new Ae(h,c);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=f.length,h.computeBoundingSphere(),m}var Ac={toward:[-.866,-.5],run:1.02};function bd(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[p,,f,h,c]of yd(e).pads){let m=Qv(.03,pn-e(p,f)),x=m*Ac.run;for(let[v,T,b,w,g,S]of[[-.012,-.008,1.02,1.2,0,.34],[Ac.toward[0]*x,Ac.toward[1]*x,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let y=r.length/3,i=p+v,M=f+T,z=(E,k,R)=>{r.push(i+dr(k)*h*E,pn+.0035,M+To(k)*h*E),s.push(g,R)};z(0,0,S);for(let[E,k]of[[b*.82,S],[b*w,0]])for(let R=0;R<o;R++)z(E,c+R/o*wa,k);for(let E=0;E<o;E++){let k=y+1+E,R=y+1+(E+1)%o;a.push(y,R,k,k,R,k+o,R,R+o,k+o)}}}let l=new je;l.setAttribute("position",new $e(r,3)),l.setAttribute("shade",new $e(s,2)),l.setIndex(a),l.computeBoundingSphere();let d=new yt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${pn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Vi[0]*.7).toFixed(1)}, ${Vi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ae(l,d);return u.name="lily_shade",u.renderOrder=2,u}var o5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ds=.02,Bc=new Z(14,0,0),ba={c:new Z(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Sd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Sa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function n5(e,t={},{side:n=Ze,blending:o=U1}={}){return new yt({uniforms:{uColor:{value:new Ie},uColor2:{value:new Ie},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Md({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let l=Sd(a),d=($,V)=>$+(V-$)*l(),u=0,p=new Z,f=new Z;function h($,V,re=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let ce=Math.atan2(p.x,p.z)+(l()-.5)*re,le=d($,V);return new Z(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let c=pd({scene:e,phone:r}),m=c.of("butterfly").map($=>({id:$,ph:l()*10,pos:new Z,vel:new Z,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},T=()=>!1;function b($,V,re){for(let ce=0;ce<30;ce++){let le=$?new Z($.x+d(-re,re),0,$.z+d(-re,re)):new Z(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!($&&Math.hypot(le.x-$.x,le.z-$.z)<V)&&n(le.x,le.z)>.25&&!T(le.x,le.z))return le}return null}let w=!1,g=!1,S=d(15,35);function y($){let V=m[0],re=$?new Z($.x,0,$.z):b(h(5,8,.3),0,1.5);return re?(V.pos.set(re.x,n(re.x,re.z)+V.h,re.z),V.goal=b(re,1,3),g=!0,!0):!1}let i=($,V)=>($[0]-V[0])**2+($[1]-V[1])**2+($[2]-V[2])**2;function M($,V){let re=x.filter(ce=>ce[3]>1&&!m.some(le=>le!==$&&le.perch&&i(le.perch,ce)<.06));return re.length?($.perch=V||re[Math.floor(l()*re.length)],$.sat=0,$.stay=d(9,26),!0):!1}function z($,V,re,ce){let le=$.perch,ve=f.set(le[0]-$.pos.x,0,le[2]-$.pos.z),we=ve.length(),Ke=le[1]+.012;if($.sat){$.sat+=V,$.pos.lerp(f.set(le[0],Ke,le[2]),Math.min(1,V*5));let Oe=.16+1.3*Sa(-.1,.75,Math.sin(re*.55)+.35*Math.sin(re*1.9));$.open+=(Oe-$.open)*Math.min(1,V*3.2),($.sat>$.stay||t.position.distanceToSquared($.pos)<.12)&&($.perch=null,$.rest=0,$.goal=b($.pos,2,6)||b()||$.goal,$.vel.set(0,0,.6))}else{let Oe=Math.min(1.1,.25+we*.9),St=Math.atan2(ve.z,ve.x)+Math.min(1,we)*(.8*Math.sin(re*.9)+.5*Math.sin(re*2.3));$.vel.lerp(f.set(Math.cos(St)*Oe,0,Math.sin(St)*Oe),Math.min(1,V*4)),we<.25?($.pos.x+=(le[0]-$.pos.x)*Math.min(1,V*3.5),$.pos.z+=(le[2]-$.pos.z)*Math.min(1,V*3.5)):$.pos.addScaledVector($.vel,V);let mt=Ke+Math.min(.7,we*.6)+.06*Math.sin(re*3.1)*Math.min(1,we);$.pos.y+=(mt-$.pos.y)*Math.min(1,V*3),$.vel.lengthSq()>1e-4&&we>.12&&($.yaw=Math.atan2(-$.vel.x,-$.vel.z)),$.open=.22+1.02*(.5+.5*Math.sin(re*24)),we<.02&&Math.abs(Ke-$.pos.y)<.02&&($.sat=.001)}c.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.03*Math.sin(re*1.3),$.sat?.22:.1,$.open,ce)}let E=c.of(ao).map($=>({id:$,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function k($){let V=$.to||x[Math.floor(l()*x.length)],re=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(l()*x.length)],ve=i(le,V);ve>.004&&!E.some(we=>we.to===le)&&(!re||ve<i(re,V)&&l()<.85)&&(re=le)}$.from=V,$.to=re||V,$.t0=u,$.fly=.7+Math.sqrt(i($.from,$.to))/.85,$.hold=d(1.2,5)}function R(){if(!x.length||o&&!D){E.forEach($=>c.away($.id));return}for(let $ of E){(!$.to||u-$.t0>$.fly+$.hold)&&k($);let V=Math.min(1,(u-$.t0)/$.fly),re=Sa(0,1,V),ce=Math.sin(V*Math.PI),le=u*1.7+$.ph,ve=[0,1,2].map(Oe=>$.to[Oe]-$.from[Oe]),we=V>=1,Ke=we?.9*Math.sin(le*.8):0;if(V<.85&&ve[0]*ve[0]+ve[2]*ve[2]>1e-4){let Oe=Math.atan2(-ve[0],-ve[2]);$.yaw+=Math.atan2(Math.sin(Oe-$.yaw),Math.cos(Oe-$.yaw))*.12}c.pose($.id,$.from[0]+ve[0]*re+.05*ce*Math.sin(le*3.1),$.from[1]+ve[1]*re+.012+ce*(.07+.05*Math.sin(le*2.3)),$.from[2]+ve[2]*re+.05*ce*Math.cos(le*2.7),$.yaw+Ke,.1*ce*Math.sin(le*3.1),we?.35+.08*Math.sin(le*4):-.12,we?0:1)}}let D=!1;function B($){if(w||(w=!0,m.forEach(V=>{let re=b();re&&(V.pos.set(re.x,n(re.x,re.z)+.85,re.z),V.goal=b(re,2,8))})),o&&!g){m.forEach(V=>c.away(V.id));return}if(!o&&u>=S){let V=m[Math.floor(l()*m.length)],re=b(h(4,9,.5),0,1.5);re&&(V.goal=re),S=u+d(30,70)}m.forEach((V,re)=>{if(!V.goal)return;let ce=u+V.ph,le=!o||V===m[0]||V.stay>1e5?1:0;if(V.perch){z(V,$,ce,le);return}let ve=f.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),we=ve.length();if(we<.6&&(V.rest+=$,V.rest>d(.5,3))){if(x.length&&l()<.3&&M(V))return;V.goal=l()<.75?b(V.pos,2,7)||V.goal:b()||V.goal,V.rest=0}let Ke=Math.atan2(ve.z,ve.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+re),Oe=(we<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(V.vel.lerp(new Z(Math.cos(Ke)*Oe,0,Math.sin(Ke)*Oe),Math.min(1,$*3)),T(V.pos.x,V.pos.z)){let Ut=b();Ut&&(V.pos.set(Ut.x,n(Ut.x,Ut.z)+V.h,Ut.z),V.goal=b(Ut,2,8)||Ut)}else T(V.pos.x+V.vel.x*$,V.pos.z+V.vel.z*$)?(V.vel.multiplyScalar(-.6),V.goal=b(V.pos,2,7)||b()||V.goal):V.pos.addScaledVector(V.vel,$);T(V.goal.x,V.goal.z)&&(V.goal=b(V.pos,2,7)||b()||V.goal);let St=Math.sin(ce*24)*(Math.sin(ce*.7+re)>-.55?1:.12),mt=n(V.pos.x,V.pos.z);!(mt>.1)&&V.goal&&(V.goal=b(V.pos,0,4)||b()),V.pos.y+=(Math.max(mt,.02)+V.h+.3*Math.sin(ce*.8+re)+.08*St-V.pos.y)*Math.min(1,$*4),V.vel.lengthSq()>1e-6&&(V.yaw=Math.atan2(-V.vel.x,-V.vel.z)),V.open=.22+1.02*(.5+.5*St),c.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.15*Math.sin(ce*1.7),.12,V.open,le)})}let L=c.of(ya).map($=>({id:$,pos:new Z,yaw:0,from:new Z,to:new Z,t0:0,hold:0})),_=null,A=d(8,18);function H(){t.getWorldDirection(p);let $=Dc.filter(({at:[V,re]})=>{let ce=V-t.position.x,le=re-t.position.z,ve=Math.hypot(ce,le);return ve>2&&ve<24&&(ce*p.x+le*p.z)/ve>.3});if($.length){let{at:[V,re]}=$[Math.floor(l()*$.length)];return new Z(V,ds,re)}for(let V=0;V<24;V++){let re=h(3,16,1.1),ce=n(re.x,re.z);if(ce>-.25&&ce<.18)return re.y=Math.max(ce,ds),re}return null}function C($){let V=$||H();if(!V)return!1;let re=l()<.6?1:2;return _={t0:u,dur:d(26,48),c:V,n:re},L.forEach((ce,le)=>{ce.from.set(V.x+d(-1,1),V.y+d(.9,1.4),V.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=u,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=re&&c.away(ce.id)}),!0}function P(){if(!_){!o&&u>=A&&!C()&&(A=u+10);return}let $=u-_.t0;if($>_.dur){_=null,L.forEach(V=>c.away(V.id)),A=u+d(14,40);return}L.forEach((V,re)=>{if(re>=_.n)return;let ce=(u-V.t0)/.45;if(ce>=1&&u-V.t0>.45+V.hold){V.from.copy(V.pos);let Ke=_.c;V.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),V.to.y=Math.max(n(V.to.x,V.to.z),ds)+d(.85,1.5),$>_.dur-2&&(V.to.y+=6),V.t0=u,V.hold=d(.5,2.2)}let le=Sa(0,1,Math.min(1,ce));V.pos.lerpVectors(V.from,V.to,le),V.pos.y+=.02*Math.sin(u*7+re);let ve=V.to.clone().sub(V.from);if(ve.lengthSq()>1e-6){let Ke=Math.atan2(-ve.x,-ve.z);V.yaw+=Math.atan2(Math.sin(Ke-V.yaw),Math.cos(Ke-V.yaw))*.2}let we=ce>0&&ce<1?Math.sin(ce*Math.PI):0;c.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(u*2.1+re)*(1-we),-.3*we,1,Math.max(0,Math.min(1,$/.8,(_.dur-$)/.8)))})}let G=fd({scene:e,camera:t,rand:l}),K=d(4,7),j=new eo,oe=new _e,J=new Z(10,ds+.4,0),ee=($,V)=>{let re=n($,V);return re===0||re<-.2},ae=[0,1,2,3,4,5,6,7].map($=>[7*Math.cos($*Math.PI/4),7*Math.sin($*Math.PI/4)]),te=[10.75,15.08],ne=$=>ee($.x,$.z)&&Math.hypot($.x-te[0],$.z-te[1])>20&&ae.every(([V,re])=>n($.x+V,$.z+re)<.05),X=$=>[0,1,2,3,4,5,6,7].some(V=>{let re=V*Math.PI/4;return[11,16,21].some(ce=>n($.x+Math.cos(re)*ce,$.z+Math.sin(re)*ce)>.05)});function U(){for(let $=0;$<80;$++){let V=new Z(d(-40,62),ds+.4,d(-38,48)),re=V.distanceTo(t.position);if(j.containsPoint(V)&&re>8&&re<J.distanceTo(t.position)+4&&ne(V)&&X(V))return V}for(let $=0;$<24;$++){let V=h(12,40,.8);if(ne(V))return V}return null}function q($){t.updateMatrixWorld(),oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),j.setFromProjectionMatrix(oe);let V=$||U();if(!V)return!1;let re=l()<.35?1:l()<.55?2:3,ce=[V];for(let le=1;le<re;le++)ce.push(l()<.45?ce[le-1]:U()||ce[le-1]);return G.school(ce)}let W=!1;function I($){if(W=$,$)for(let V of[...G.fishes,...Object.values(G.parts).flat().map(re=>re.mesh)])V&&(V.visible=!1)}function N($){W||(G.update($),!G.active&&!o&&u>=K&&(K=u+(q()?d(12,22):2)))}let O=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,F=Array.from({length:5},()=>{let $=n5(O),V=new Ae(new jo(.13,.21),$);return V.visible=!1,e.add(V),{l:V,m:$,st:null}}),Y=d(4,10);function Q($){let V=F.find(ve=>!ve.st);if(!V)return;let re=d(0,Math.PI*2),ce=ba.r*Math.sqrt(l()),le=$||new Z(ba.c.x+Math.cos(re)*ce,d(ba.y0,ba.y1),ba.c.z+Math.sin(re)*ce);V.st={t0:u,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Be(d(.15,.45),d(-.15,.15)),landed:-1},V.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(le)}function se(){!o&&u>=Y&&(t.position.distanceTo(ba.c)<70&&Q(),Y=u+d(6,16)),F.forEach($=>{let V=$.st;if(!V)return;let re=u-V.t0;if(V.landed<0){let ce=V.p0.y-V.fall*re,le=V.p0.x+V.drift.x*re+V.sway*Math.sin(re*6.283/V.per+V.ph),ve=V.p0.z+V.drift.y*re+V.sway*.6*Math.cos(re*6.283/V.per+V.ph),we=n(le,ve)+.03;$.l.position.set(le,Math.max(ce,we),ve),$.l.rotation.set(re*V.spin,re*V.spin*.7+V.ph,.9*Math.sin(re*6.283/V.per+V.ph)),ce<=we&&(V.landed=u,$.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(u-V.landed)/6;$.m.uniforms.uAlpha.value=1-Sa(.5,1,ce),ce>1&&($.st=null,$.l.visible=!1,$.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function ge(){let $=[],V=[],re=[],ce=[],le=[],ve=Ne=>new Ie(Ne),we=ve("#f3f4f2"),Ke=ve("#a4adb5"),Oe=ve("#e9bd3c"),St=ve("#1c1c1c");function mt(Ne,gt,Qt,Bt){return $.push(Ne[0],Ne[1],Ne[2]),V.push(gt.r,gt.g,gt.b),re.push(Qt),ce.push(Bt[0],Bt[1],Bt[2]),$.length/3-1}function no(Ne,gt,Qt,Bt,Ct,Go,Eo=12,dn=10,Xr=0){let pi=$.length/3;for(let Xe=0;Xe<=dn;Xe++){let Do=Xe/dn*Math.PI,Vo=Math.cos(Do),kn=Math.sin(Do);for(let Yr=0;Yr<=Eo;Yr++){let Ja=Yr/Eo*Math.PI*2,Uo=kn*Math.cos(Ja),dc=kn*Math.sin(Ja),U3=typeof Go=="function"?Go(Uo,dc,Vo):Go,I1=1-Xr*Math.max(0,-Vo);mt([Uo*Bt*I1,gt+dc*Ct*I1,Ne+Vo*Qt],U3,-9,[Uo/Bt,dc/Ct,Vo/Qt].map(($3,Sy,j3)=>$3/Math.hypot(...j3)))}}for(let Xe=0;Xe<dn;Xe++)for(let Do=0;Do<Eo;Do++){let Vo=pi+Xe*(Eo+1)+Do,kn=Vo+Eo+1;le.push(Vo,kn,Vo+1,Vo+1,kn,kn+1)}}no(0,0,.26,.062,.06,(Ne,gt)=>gt>.35&&Math.abs(Ne)<.85?Ke:we,12,10,.45),no(.265,.04,.06,.042,.045,(Ne,gt,Qt)=>Qt>.2&&gt>.25&&Math.abs(Ne)>.55&&Math.abs(Ne)<.85?St:we,8,6),no(.345,.03,.05,.012,.016,Oe,6,5);{let Ne=$.length/3,gt=[0,1,0];mt([0,.012,-.18],we,-9,gt),mt([-.065,.006,-.33],we,-9,gt),mt([.065,.006,-.33],we,-9,gt),mt([0,.006,-.315],we,-9,gt),le.push(Ne,Ne+1,Ne+3,Ne,Ne+3,Ne+2)}let Ut=ie/2,fn=.36,hi=Ne=>Ne<fn?.06+.04*Ne/fn:.1-.62*(Ne-fn),Qa=Ne=>Ne<fn?-.12+.005*Ne/fn:-.115-.3*(Ne-fn);for(let Ne of[1,-1]){let gt=$.length/3,Qt=14;for(let Bt=0;Bt<=Qt;Bt++){let Ct=.05+(Ut-.05)*Bt/Qt,Go=hi(Ct),Eo=Qa(Ct),dn=Math.max(0,(Ct-(Ut-.16))/.16),Xr=Eo+(Go-Eo)*Math.pow(dn,1.5)*.92;mt([Ne*Ct,.03,Go],we,Ne*Ct,[0,1,0]),mt([Ne*Ct,.03,Xr],we,Ne*Ct,[0,1,0])}for(let Bt=0;Bt<Qt;Bt++){let Ct=gt+2*Bt;le.push(Ct,Ct+1,Ct+2,Ct+1,Ct+3,Ct+2)}}for(let Ne=0;Ne<le.length;Ne+=3){let[gt,Qt,Bt]=[le[Ne],le[Ne+1],le[Ne+2]];if(re[gt]===-9)continue;let Ct=$[Qt*3]-$[gt*3],Go=$[Qt*3+2]-$[gt*3+2],Eo=$[Bt*3]-$[gt*3],dn=$[Bt*3+2]-$[gt*3+2];Go*Eo-Ct*dn<0&&(le[Ne+1]=Bt,le[Ne+2]=Qt)}let un=new je;return un.setAttribute("position",new $e($,3)),un.setAttribute("color",new $e(V,3)),un.setAttribute("span",new $e(re,1)),un.setAttribute("normal",new $e(ce,3)),un.setIndex(le),un.boundingSphere=new yo(new Z,1),un}let de=`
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
        vWing = 1.; vSpan = s / ${(ie/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,xe=`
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
    }`,Ee=ge(),he=5,ze=new yt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Z(.84,.24,.485).normalize()}},vertexShader:de,fragmentShader:xe,side:Ze,fog:!1}),ye=new Bo;ye.visible=!1,e.add(ye);let De=Array.from({length:he},()=>{let $=ze.clone(),V=new Ae(Ee,$);return V.frustumCulled=!1,ye.add(V),{g:V,m:$,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),He=null,Zt=d(6,12),rt=new Z,At=new Z,Io=new Z,qo=new Z,pe=new Z,qe=new Z,st=new _e,vt=new Z(0,1,0),ft=new Jt,xt=new Z(0,0,1);function Lt(){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let $=Bc.clone().sub(t.position).setY(0);$.lengthSq()<1&&$.copy(p),$.normalize();let V=new Z(-$.z,0,$.x),re=Bc.clone().addScaledVector($,d(80,110)).addScaledVector(V,d(-5,15)).setY(0),ce=l()<.35,le=Bc.clone().addScaledVector(V,ce?d(2,16):d(24,34)).addScaledVector($,d(-8,8)).setY(0),ve=2+Math.floor(l()*(he-2)),we=re.distanceTo(le),Ke=V.clone().multiplyScalar(.12).addScaledVector($,-1).normalize(),Oe=d(3.4,4.4),St=d(5,9);He={t0:u,n:ve,from:re,mid:le,L1:we,on:Ke,speed:Oe,hold:St,h0:d(12,16),h1:d(9,13),dur:St+3+(we+60)/Oe},De.forEach((mt,no)=>{mt.g.visible=no<ve,mt.r=d(5,10),mt.w=(l()<.75?1:-1)*d(6.5,8.5)/mt.r,mt.ph=d(0,6.28),mt.y=d(-2,2),mt.bout=u+d(0,6),mt.boutLen=d(1.6,3.2),mt.off=[d(-6,6),d(-6,6)]}),ye.visible=!0}function Rt($,V,re){let ce=V-He.hold,le=.3*V+(ce<=0?0:ce<6?He.speed*ce*ce/12:He.speed*(ce-3)),ve=le<He.L1?He.from.clone().lerp(He.mid,le/He.L1):He.mid.clone().addScaledVector(He.on,le-He.L1),we=Math.min(1,le/He.L1),Ke=He.h0+(He.h1-He.h0)*we*we*(3-2*we),Oe=$.ph+$.w*V;return re.set(ve.x+$.off[0]+$.r*Math.cos(Oe),Ke+$.y+.8*Math.sin(V*.4+$.ph),ve.z+$.off[1]+$.r*Math.sin(Oe))}function Ye(){if(!He)if(!o&&u>=Zt)Lt();else return;let $=u-He.t0;if($>He.dur){He=null,ye.visible=!1,Zt=u+d(25,50);return}for(let V=0;V<He.n;V++){let re=De[V];Rt(re,$,re.g.position),Rt(re,$-.1,rt),Rt(re,$+.1,At),qe.subVectors(At,rt).multiplyScalar(5),Io.copy(At).add(rt).addScaledVector(re.g.position,-2).multiplyScalar(100),st.lookAt(qe,pe,vt),re.g.quaternion.setFromRotationMatrix(st),qo.setFromMatrixColumn(st,0),re.g.quaternion.multiply(ft.setFromAxisAngle(xt,-Math.atan2(Io.dot(qo),9.8))),re.g.scale.setScalar(Math.min(1.5,Math.max(1,re.g.position.distanceTo(t.position)/90))),u>re.bout+re.boutLen&&(re.bout=u+d(3,9),re.boutLen=d(1.4,3));let ce=Sa(re.bout,re.bout+.3,u)*(1-Sa(re.bout+re.boutLen-.3,re.bout+re.boutLen,u)),le=(u-re.bout)*2.6*6.283+re.flapPh,ve=Math.sin(le);re.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+V)+ce*.48*ve,re.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let $ of[c.mesh,c.wings])$.userData.soon=!0;function Ft($){G.setRipples($)}let Ht=null,Dt=!1;function Wt(){let $=t.position,V=(!o||Dt)&&!W&&$.x>6&&$.x<39&&$.y<9&&Math.abs($.z)<18;if(!Ht&&V){let re=Sd(361),ce=[];for(let ve=0;ve<(r?44:92);ve++){let we=12+17*re(),Ke=15*re()-8,Oe=n(we,Ke);Oe>.2&&ce.push(we,Oe+.33,Ke)}if(!ce.length)return;let le=new je;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,Ht=new uf(le,new yt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Ht.name="meadow_seeds",e.add(Ht)}Ht&&(Ht.visible=V,Ht.material.uniforms.seconds.value=u)}function Nt($){c.held||(c.clock.value=u%512,B($),R(),P(),c.show())}function fe($){o||(u+=$),Wt(),Nt($),N(o?0:$),se(),Ye()}function Ve($,V){$==="seeds"?(Dt=!0,Wt()):$==="butterflies"?y(V&&new Z(...V)):$==="bees"?D=!0:$==="settle"?m.forEach((re,ce)=>{let le=x.filter(ve=>ve[3]>1)[ce*9+3];le&&(g=!0,re.goal=new Z(...le),re.pos.set(le[0],le[1]+.012,le[2]),re.yaw=ce*2.1,M(re,le),re.sat=.001,re.stay=1e6,re.pos.y=le[1])}):$==="dragonflies"?C(V&&new Z(...V)):$==="fish"?q(V&&new Z(...V)):$==="leaf"?Q(V&&new Z(...V)):$==="flock"&&Lt()}function Ge($){u+=$,Wt(),Nt($),N($),se(),Ye()}return{update:fe,show:Ve,step:Ge,setRipples:Ft,setQuiet:I,setKeepOut($){T=$},setPerches($){x=$},insects:c,get t(){return u},leap:G,parts:{flies:m,darters:L,bees:E,fish:G.fish,leaves:F,flock:ye}}}var Ed=`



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
`;function Ui(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function r5(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(s)),d=r-a,u=s-l,p=o.h[l*o.N+a],f=o.h[l*o.N+a+1],h=o.h[(l+1)*o.N+a],c=o.h[(l+1)*o.N+a+1];return(p+(f-p)*d)*(1-u)+(h+(c-h)*d)*u}function zd(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let l=e.getObjectByName(s);if(!l)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,a,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",l=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(s.matrixWorld),a)r.y=Ui(r.y,n);else{let p=r5(r.x,r.z,n);r.y+=Ui(p,n)-p}r.applyMatrix4(l),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Td(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,d,u,p,f,h){t.beginPath(),t.moveTo(l,d),t.lineTo(u,p),t.lineWidth=f,t.strokeStyle=h,t.stroke()}function s(l,d,u,p,f){let h=Math.hypot(u-l,p-d),c=(o()-.5)*f*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(p-d,u-l));let m=v=>c*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let T=v<0?1.21:.85,b=f*(.84+.26*o()),w=y=>b*Math.pow(Math.sin(Math.PI*Math.pow(y,.86)),.74)*(1.14-.28*y);t.beginPath(),t.moveTo(0,0);for(let y=1;y<=20;y++){let i=y/20;t.lineTo(i*h,m(i)+v*w(i)*(y%2?.95+o()*.05:1))}t.quadraticCurveTo(h*.5,c*2,-1,0);let g=t.createLinearGradient(0,0,h,0),S=(y,i,M)=>"rgb("+x*T*y+","+x*T*i+","+x*T*M+")";g.addColorStop(0,S(1.34,1.96,1.05)),g.addColorStop(.56,S(1.9,2.36,1.09)),g.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let y=0;y<17;y++){let i=o()*.8,M=v*f*o()*.8;r(i*h,m(i)+M,(i+.25)*h,m(i+.25)+M+v*f*.4,.8+o()*5,y%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let y=1;y<5;y++){let i=y*.15;t.beginPath(),t.moveTo(i*h,m(i)),t.quadraticCurveTo((i+.073)*h,m(i)+v*w(i)*.65,(i+.26)*h,m(i+.26)+v*w(i+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(h*.5,c*2,h*.88,m(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(o()-.5)*29,u=l%3===0?2:3,p=f=>96+d*Math.sin((186-f)*.018);for(let f=186;f>83;f-=4)r(p(f),f,p(f-4),f-4,2.9,"#826533");for(let f=0;f<u;f++)for(let h of f%2?[1,-1]:[-1,1]){let c=f/(u-1),m=166-66*c-o()*12,x=(1-.24*c)*(.86+.22*o());s(p(m),m,96+h*84*x,m-(18+26*o()+24*c)*x,(17+7*o())*(1-.16*c))}s(p(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new Mi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=hn,a.userData.bled=!0,a}var mo=512,a5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},s5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],kd=e=>e-mo*Math.round(e/mo);function i5(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:l}=a5[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=(c,m)=>c+(m-c)*u(),f=(c,m)=>{let x=m;for(let[v,T,b]of r){let w=kd(c-v)/(b*3.4),g=kd(m-T);x+=Math.sign(g||1)*b*1.05*Math.exp(-w*w)*Math.exp(-Math.abs(g)/(b*1.7))}return x},h=(c,m,x)=>{for(let v of[-mo,0,mo])for(let T of[-mo,0,mo])if(!(c.every(([b,w])=>b+v<-20||w+T<-20)||c.every(([b])=>b+v>mo+20)||c.every(([,b])=>b+T>mo+20))){e.beginPath(),c.forEach(([b,w],g)=>e.lineTo(b+v,w+T-m(g)/2));for(let b=c.length-1;b>=0;b--)e.lineTo(c[b][0]+v,c[b][1]+T+m(b)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,mo,mo);for(let[c,m,x,v,T,b]of s5)for(let w=0;w<c;w++){let g=u()*mo,S=u()*mo,y=p(m,x),i=p(v,T),M=(u()-.5)*5,z=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(b*p(.55,1)).toFixed(2)})`,h(Array.from({length:z+1},(E,k)=>{let R=g+(k/z-.5)*y;return[R,f(R,S+M*(k/z-.5))]}),E=>i*Math.sin(Math.PI*(.06+.88*E/z))**.6,1)}for(let c=0;c<a;c++){let m=u()*mo,x=u()*mo,v=p(40,120),T=p(3,14);for(let b=0;b<26;b++){let w=u()+u()-1,g=u()+u()-1,S=p(10,62)*(1-.5*Math.abs(g)),y=p(.5,1.7),i=m+w*v,M=x+g*T;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${p(.35,.8).toFixed(2)})`,h(Array.from({length:6},(z,E)=>[i+(E/5-.5)*S,M+(u()-.5)*.7]),z=>y*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[c,m,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(c+v*.4,m,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[c,m,x]of s){let v=0,T=26,b=Array.from({length:T+1},(g,S)=>{let y=c+(S/T-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[y,f(y,m+v+(S/T-.5)*9)]}),w=b.map((g,S)=>Math.max(.35,Math.sin(Math.PI*S/T)*p(.8,2.5)));h(b,g=>w[g],1)}}var Cc={};function Rd(e){if(Cc[e])return Cc[e];let t=document.createElement("canvas");t.width=t.height=mo,i5(t.getContext("2d"),e);let n=Cc[e]=new Mi(t);return n.name="painted "+e,n.wrapS=n.wrapT=Y1,n.colorSpace=hn,n}var Pc={full:-.095,phone:-.14},_d=`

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
`;var Fc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Wc=new Map,ms=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Fc);function Ad(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Fc))return null;let r=Fc[t],{rows:s,ids:a}=o,l=(d,u)=>s[a.getX(d)*20+r+u];return{count:a.count,getX:d=>l(d,0),getY:d=>l(d,1),getZ:d=>l(d,2)}}function Ld(e,t,n){if(Wc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new nr(s,1024,r,Zr,Q1);a.magFilter=a.minFilter=Rn,a.needsUpdate=!0,Wc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Nc=e=>e.userData.treeRows?Wc.get(e.userData.treeTable).uniforms:null;var so=[29.507,1.114,-3.097],Hd=6.75,Oc=[.96,.94,.87],Ic=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},c5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Dd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([f,h])=>new Uint8Array(t,4+n+f,h),s={count:o.count,levels:[]};c5.forEach(([f,h,,c],m)=>{let x=new Uint8Array(o.count*c);e.decodeVertexBuffer(x,o.count,c,r(o.streams[m])),s[f]=new h(x.buffer)});for(let f of o.levels){let h=new Uint8Array(f[2]*2);e.decodeIndexBuffer(h,f[2],2,r(f)),s.levels.push({index:new Uint16Array(h.buffer),error:f[3]})}let[a,l]=o.box,d=s.position,u=new Float32Array(o.count*3),p=new Float32Array(o.count);for(let f=0;f<o.count;f++){for(let h=0;h<3;h++)u[f*3+h]=a[h]+d[f*4+h]/65535*l[h];p[f]=d[f*4+3]/65535}return{...s,position:u,sky:p}}function Bd(e,t,n){let o=new je,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let p=0;p<t.count;p++){let[f,h,c]=[t.position[p*3],t.position[p*3+1],t.position[p*3+2]],m=.095*(h-1.1)+.85*Math.max(0,h-5);r[p*2]=.62*(f-m)-.74*(c-.12*Math.max(0,h-5)),r[p*2+1]=.16*h;for(let x=0;x<3;x++)s[p*4+x]=Math.min(255,Math.round(Oc[x]*Ic(h)*(.42+.62*t.sky[p])*255));s[p*4+3]=255}o.setAttribute("position",new be(t.position,3)),o.setAttribute("normal",new be(t.normal,4,!0)),o.setAttribute("uv",new be(r,2)),o.setAttribute("color",new be(s,4,!0)),o.setAttribute("_tree_id",new be(new Float32Array(t.count),1));let[a,l,d]=t.levels.map(p=>new be(p.index,1));o.setIndex(n?l:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ae(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?l:a,far:d,on:"near"}}),u}var{sin:hs,cos:Ki,min:Yi,max:Xi,abs:Uc,hypot:$c,PI:Cd,exp:l5,log:Mw,floor:$i,round:Wd}=Math,jc=(e,t=0,n=1)=>Yi(n,Xi(t,e)),Ma=(e,t,n)=>e+(t-e)*n,qc=1/2048,Gc=[8,12],Pd=[.4,.6],f5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ps=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Vc=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Fn=e=>{let t=$c(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Nd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),l=new Uint16Array(s.buffer),d=[],u=0;for(let p=0;p<o.chains;p++){let f=[];for(let h=0;h<l[p*4];h++,u++)f.push([a[u*4]*qc+so[0]+1.5,a[u*4+1]*qc+so[1]+9,a[u*4+2]*qc+so[2],.001*l5(a[u*4+3]/4096)]);d.push({P:f,row:l[p*4+1],leafy:l[p*4+2]===1,lobe:l[p*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var ji=Fn([.84,.242,.485]);function u5(e,t,n,o){let r=f5(n*7919+17),s=e.P,a=s.length,l=s[a-1],d=Gc[0]+$i(r()*(Gc[1]-Gc[0]+1)),u=Fn([(l[0]-t[0])/t[3]**2,(l[1]-t[1])/t[4]**2,(l[2]-t[2])/t[5]**2]),p=r()*6.28;for(let f=0;f<d;f++){let h=f===d-1,c=h?1:Ma(.3,1,(f+.3+.5*r())/d),m=Yi(c*(a-1),a-1.001),x=$i(m),v=s[x],T=s[x+1],b=[0,1,2].map(R=>Ma(v[R],T[R],m-x)),w=Fn([T[0]-v[0],T[1]-v[1],T[2]-v[2]]),g=Fn(ps(w,Uc(w[1])<.9?[0,1,0]:[1,0,0])),S=ps(g,w),y=p+f*2.39996,i=h?.15:Ma(1.15,.7,c),M=Fn([0,1,2].map(R=>w[R]*.9+(g[R]*Ki(y)+S[R]*hs(y))*i+u[R]*.55+(R===1?-.22:0)+(r()-.5)*.25)),z=[0,1,2].map(R=>u[R]*.62+ji[R]*.3+(R===1?.62:0)+(r()-.5)*.85),E=Vc(z,M),k=Fn(z.map((R,D)=>R-M[D]*E));o({at:b,axis:M,normal:k,long:Ma(Pd[0],Pd[1],r())*(h?1.08:1),cell:$i(r()*16),seed:r(),bend:Ma(.1,.42,r()),fold:Ma(.1,.34,r()),out:u})}}var d5=.58,Fd=Fn([ji[0],ji[1]+.75,ji[2]]),m5=(e,t)=>{let n=9;for(let o of t)n=Yi(n,$c((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return jc((.9-n)/.34)},h5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/d5):[0,0,0];return jc(Vc(o,Fd)*.52+Vc(r,Fd)*.86,-1,1)},p5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],v5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function x5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((c,m)=>{c.leafy&&u5(c,t[c.lobe],m,x=>{x.seed<=o&&r.push({...x,row:c.row,lobe:t[c.lobe]})})});let s=new Map;for(let c of r){let m=s.get(c.row)||[0,0,0,0];for(let x=0;x<3;x++)m[x]+=c.at[x];m[3]++,s.set(c.row,m)}for(let c of s.values())for(let m=0;m<3;m++)c[m]/=c[3];let a=r.length,l=new Float32Array(a*45),d=new Int8Array(a*60),u=new Uint16Array(a*30),p=new Uint16Array(a*15),f=new Uint32Array(a*48),h=new Float32Array((n.length+a)*20);return n.forEach((c,m)=>h.set(c,m*20)),r.forEach((c,m)=>{let{at:x,axis:v,normal:T,long:b,cell:w,bend:g,fold:S}=c,y=ps(v,T),i=n.length+m,M=i*20;h.set(n[c.row],M),h.set(x,M+12),h.set(v,M+15),h[M+18]=c.seed,h[M+19]=Xi(-1,h5(x,c.lobe,s.get(c.row))-.95*m5(x,t));let z=b*.46,E=w%4/4,k=$i(w/4)/4;for(let R=0;R<5;R++){let D=R/4,B=g*D,L=Ki(B),_=hs(B),A=z*(1-.12*D);for(let H=0;H<3;H++){let C=m*15+p5[R][H],P=H-1,G=Uc(P)*S;for(let K=0;K<3;K++)l[C*3+K]=x[K]+b*D*(v[K]*L-T[K]*_*.55)+y[K]*P*A*Ki(S)+T[K]*G*A*.8,d[C*4+K]=Wd(jc((T[K]*L+v[K]*_)*.92-y[K]*P*S,-1,1)*127);u[C*2]=(E+.004+.121*H)*65535,u[C*2+1]=(k+.246-.242*D)*65535,p[C]=i}}for(let R=0;R<48;R++)f[m*48+R]=m*15+v5[R]}),{n:a,position:l,normal:d,uv:u,id:p,index:f,table:h}}function g5({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],l=[],d=[],u=[],p=0;for(let f of e){let h=f.P[0][3],c=t?h>.1?9:h>.045?6:h>.016?4:3:h>.1?14:h>.045?9:h>.016?6:3,m=t&&f.leafy?[f.P[0],f.P.at(-1)]:f.P,x=m.length,v=null,T=0;for(let b=0;b<x;b++){let w=m[Xi(0,b-1)],g=m[Yi(x-1,b+1)],S=Fn([g[0]-w[0],g[1]-w[1],g[2]-w[2]]);v||(v=Uc(S[1])<.9?[0,1,0]:[1,0,0]);let y=Fn(ps(S,v)),i=ps(y,S);v=i,b&&(T+=$c(m[b][0]-m[b-1][0],m[b][1]-m[b-1][1],m[b][2]-m[b-1][2]));for(let M=0;M<=c;M++){let z=M/c*2*Cd,E=Ki(z),k=hs(z),R=m[b][3]*(h>.045?1+.07*hs(3*z+T*1.7)+.05*hs(5*z-T*2.3):1);for(let D=0;D<3;D++){let B=y[D]*E+i[D]*k;n.push(m[b][D]+B*R),o.push(Wd(B*127))}o.push(0),r.push(M/c*2*Cd*Xi(.05,h)*.97,T*.16),s.push(f.row),a.push(m[b][3]),l.push(36+E*h,9.6+T*1.05+f.row*1.3,k*h)}if(b)for(let M=0;M<c;M++){let z=p+(b-1)*(c+1)+M,E=z+c+1,k=[z,z+1,E,E,z+1,E+1];d.push(...k),h>.02&&u.push(...k)}}p+=x*(c+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(l),near:Uint32Array.from(d),far:Uint32Array.from(u)}}function Od(e,{keep:t,phone:n}){let o=x5(e,t),r=g5(e,n),s=new je,a=new je,l=(d,u,p,f,h=!1)=>d.setAttribute(u,new be(p,f,h));l(s,"position",r.position,3),l(s,"normal",r.normal,4,!0),l(s,"uv",r.uv,2),l(s,"_tree_id",r.id,1),l(s,"_girth",r.girth,1),l(s,"color",Uint8Array.from({length:r.girth.length*4},(d,u)=>u%4===3?255:Oc[u%4]*255*Ic(r.position[(u>>2)*3+1])),4,!0),l(s,"_grain",r.grain,3),s.setIndex(new be(r.near,1)),l(a,"position",o.position,3),l(a,"normal",o.normal,4,!0),l(a,"uv",o.uv,2,!0),l(a,"_tree_id",o.id,1),a.setIndex(new be(o.index,1));for(let d of[s,a])Ld(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:s,leaf:a,far:new be(r.far,1),box:new at(new Z(...so)).union(s.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:Mt,cos:xn,PI:gs,min:ys,max:Ji,abs:y5,exp:e0,hypot:w5}=Math,Hr=gs*2,Kc=(e,t,n)=>e+(t-e)*n,Qi=(e,t,n)=>{let o=ys(1,Ji(0,(n-e)/(t-e)));return o*o*(3-2*o)},Xc=e=>e-Hr*Math.round(e/Hr),Id=0,qd=1,Zi=2,vs=8,xs=9,Yc=10,Po=Xo.log.len/2,b5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ea={x:-.21,long:.22,wide:.56},Co={x:-.43,a:.98,r:.044,out:.036},S5=(e,t)=>e0(-(((e-Ea.x)/Ea.long)**4)-(t/Ea.wide)**4);function vn(e,t){t=Xc(t);let n=Ji(0,e),o=ys(Po-e,Po+e),r=Ji(0,-xn(t)),s=S5(e,t),a=Xo.log.r+.01*n+.055*n*n+.026*r*r-.01*Qi(-.35,-.72,e);for(let[d,u,p]of b5)a+=u*Qi(.2,.76,e)**1.35*e0(-((Xc(t-d)/p)**2));a+=.011*xn(t-.8)*(1-2.1*(e/Po)**2),a+=(1-s)*(.0048*Mt(3*t+1.3+e*2.1)+.0036*Mt(5*t-e*3.4)+.0042*Mt(11*t+1.8*Mt(e*5.1+t)+e*2.3)*(.55+.45*Mt(e*6.3+t*3)))-.0065*s;let l=w5((e-Co.x)*.9,Xc(t-Co.a)*Xo.log.r)/.1;return a+=.03*e0(-l*l),a-.009*Qi(.022,0,o)}var M5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Gd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let l=2*a-1,d=Po*(n?Math.sign(l)*(1-(1-y5(l))**1.25):l),u=gs-s*Hr;e.put(t(d,u,vn(d,u)),d,u,Id)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,l)=>{let d=a*Hr*s-gs,u=vn(s*Po,d)*l;e.put(t(s*(Po+.003*(1-l*l)),d,u),l,d,qd)});{let s=n?16:6,a=vn(Co.x,Co.a)-.04,l=new Z(...t(Co.x,Co.a,a)),d=new Z(...t(Co.x-.03,Co.a-.1,a+.1)).sub(l).normalize(),u=.04+Co.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Co.r],[u,Co.r-.004]],Id,s,h=>1+.05*Mt(3*h+1)+.03*Mt(5*h)),e.id=3;let[p,f]=E5(d);e.net(n?2:1,s,(h,c)=>{let m=h*Hr,x=(Co.r-.004)*c*(1+.05*Mt(3*m+1)+.03*Mt(5*m)),v=l.clone().addScaledVector(d,u+.002*(1-c)).addScaledVector(p,xn(m)*x).addScaledVector(f,Mt(m)*x);e.put(v.toArray(),c,m,qd+.5)})}n&&M5.forEach(([s,a,l,d,u],p)=>{e.id=p;let f=5,h=20,c=v=>1+.13*Mt(3*v+p*2.1)+.09*Mt(5*v+p)+.05*Mt(8*v+p*1.7),m=(v,T)=>{let b=T*c(v),w=Ji(-Po+.004,ys(Po-.004,s+l*b*xn(v))),g=a+d*b*Mt(v),S=u*(1-T**2.4)*(.8+.12*Mt(w*61+p)+.12*Mt(g*15+w*23))-.004*T**4;return[w,g,S]};e.net(f,h,(v,T)=>{let[b,w,g]=m(-v*Hr,T);e.put(t(b,w,vn(b,w)+g),1-T,ro(p*7.7+v*h),Zi)});let x=Math.round(20+200*l);for(let v=0;v<x;v++){let T=(v+.6*ro(v+p*31))/x*Hr,b=.72+.26*ro(v*3.1+p),[w,g,S]=m(T,b),y=vn(w,g)+S,i=.013+.014*ro(v*5.3+p*3),M=.0034+.0022*ro(v*9.1),z=new Z(...t(w,g,y-.002)),E=new Z(...t(w,g,y+.01)).sub(z).normalize(),k=new Z(...t(w+.012*xn(T),g+.05*Mt(T),y)).sub(z).normalize(),R=E.clone().cross(k).normalize(),D=z.clone().addScaledVector(k,i*.78).addScaledVector(E,i*.55);D.y-=i*.3;let B=e.count;e.put(z.clone().addScaledVector(R,M).toArray(),.3,ro(v),Zi+.5),e.put(z.clone().addScaledVector(R,-M).toArray(),.3,ro(v),Zi+.5),e.put(D.toArray(),.95,ro(v),Zi+.5),e.index.push(B,B+1,B+2)}})}var E5=e=>{let t=new Z(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Z().crossVectors(e,t)]};function Vd(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(ro(r)-.5),a=.13+.08*ro(r*3+1),l=.15+.07*ro(r*5+2),d=[xn(s),Mt(s)],u=10,p=h=>{let c=t[0]+d[0]*a*h,m=t[1]+d[1]*a*h;return new Z(c,n(t[0],t[1])-.01+l*(1.62*h-1.02*h*h),m)};e.id=r;let f=new Z(-d[1],0,d[0]);for(let h of[-1,1])for(let c=1;c<=u;c++){let m=.1+.88*c/u,x=p(m),v=p(ys(1,m+.085)).sub(x),T=.056*Mt(gs*ys(1,.18+.82*m))**.7+.004,b=e.count,w=x.clone().addScaledVector(f,h*T).addScaledVector(v,.9);w.y-=T*.3;let g=.5+.5*ro(c+r*11);e.put(x.toArray(),m,g*.55,xs),e.put(x.clone().add(v).toArray(),m,g*.7,xs),e.put(w.toArray(),m,g,xs),h<0?e.index.push(b,b+1,b+2):e.index.push(b+1,b,b+2)}}}function Ud(e,t,n){t.forEach(([o,r,s,a,l,d],u)=>{for(let p=0;p<d;p++){let f=y=>ro(u*17.3+p*5.9+y),h=o+.05*(f(1)-.5),c=r+.05*(f(2)-.5),m=Math.atan2(a,s)+2.3*(f(3)-.5),x=l*1.3*(.5+.62*f(4)),v=x*(.22+.55*f(5)),T=.0044+.0034*f(6),b=m+1.57+.8*(f(7)-.5),w=n(h,c)-.008,g=e.count,S=(y,i,M,z)=>e.put([h+xn(m)*v*y+xn(b)*T*M*z,w+x*i,c+Mt(m)*v*y+Mt(b)*T*M*z],i,f(8),Yc);e.id=u+p;for(let[y,i,M]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])S(y,i,M,z);S(1,1-.12*f(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function $d(e,t,n){let o=new Z(-Mt(t.rod.az),0,xn(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let l=new Z(s.f,s.g+s.h,s.r),d=a?[-.055,.035]:[-.02,.03],u=s.h+.1,p=a?1:1.25,f=n?a?9:5:2,h=Array.from({length:f+1},(m,x)=>{let v=x/f,T=1-v,b=Mt(gs*v)*u*.03;return[l.x+d[0]*T+b*Mt(v*6+a*2),l.y-.01-u*T,l.z+d[1]*T+b*xn(v*5+a)]}),c=m=>1+(n?.16*e0(-(((m-.46)/.05)**2))+.22*Qi(.86,1,m):0);e.id=10+a,e.cord(h,m=>Kc(.0148,.0112,m)*c(m),vs,r);for(let[m,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let T=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,S])=>{let y=l.clone().addScaledVector(o,m*g*v*p);return y.y+=S,y.toArray()});e.id=12+a*2+(m>0?1:0),e.cord(n?T:[T[0],T[2],T[4]],g=>Kc(.0104,.0064,g),vs,r);let b=new Z(...T[4]),w=b.clone().sub(new Z(...T[3])).normalize();n&&e.turned(b.toArray(),w.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],vs+.5,r)}if(a&&n){let x=new Z(...h[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>Kc(.0075,.005,v),vs,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],vs+.5,6)}})}var jd=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Ea.x.toFixed(3)})) / ${Ea.long.toFixed(3)}, da = a / ${Ea.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Po-.012).toFixed(3)}, ${Po.toFixed(3)}, abs(x));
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
`;var{sin:mr,cos:Zc,tan:z5,max:el,min:Qc,abs:Jc,hypot:T5,atan2:k5}=Math,R5=(e,t,n)=>{let o=Qc(1,el(0,(n-e)/(t-e)));return o*o*(3-2*o)},io={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Kd=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=el(n,vn(e+o,t+r)-.1*Jc(o)-.012*Jc(r));return n};function tl(e,t,n){let o=(n-.5)*2*io.half+.03*Zc(t*9),r=Jc(o),s=Math.sign(o),a=io.from+io.wide*t+.012*mr(n*5.2+t*3)*(1-.4*t),l=Qc(t,1-t)<.004||Qc(n,1-n)<.004?-.0055:0,d=t*6.2832,u=s>0?1.1:3.4,p=R5(.75,1.95,r),f=(.0022+.0165*p)*(.62*mr(d*3.35+u+.7*mr(d*1.3+u))+.38*mr(d*6.2+u*2+1.1*n)),h=.0046*mr(d*1.6+o*2.1)*mr(d*.9-o*1.7+1),c=.0105+.0125*p+f+h+l,m,x;if(r<=io.turn){let v=Kd(a,o)+c;m=v*mr(o),x=v*Zc(o)}else{let v=Kd(a,s*io.turn),T=(r-io.turn)*io.down;m=s*v*mr(io.turn)+s*c*(1+.5*p)+s*.05*T*T,x=v*Zc(io.turn)-T;let b=k5(m,x),w=vn(a,b)+.005+el(0,c*.5),g=T5(m,x);g<w&&(m*=w/g,x>0&&(x*=w/g))}return me(m,x+e.axisY+a*z5(e.pitch),a)}var _5=me(.8,.55,.24).normalize(),Xd=e=>{let t=e.dot(_5)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:ho,cos:ko,PI:Yd}=Math,ol=24,A5=5.5/ol;function L5({net:e,log:t}){let n=me(ko(e.up),ho(e.up),0),o=me(0,ho(t.pitch),ko(t.pitch));o.addScaledVector(n,-o.dot(n)).normalize();let r=me(e.butt.f,e.butt.y,e.butt.r),s=l=>r.clone().addScaledVector(n,l),a=e.hoop*.5;return{axis:n,across:o,normal:n.clone().cross(o),on:s,r:a,center:s(e.handle+a)}}var H5=.33;function ws({axis:e,across:t,center:n,r:o},r,s){s=Math.max(0,s);let a=me(e.x,0,e.z).normalize(),l=Math.min(1,s*1.25),d=e.clone().lerp(a,l*l*(3-2*l)),u=o*(1-.1*s)*Math.sqrt(1-.972*s**3.2),p=n.clone().addScaledVector(d,u*ko(r)).addScaledVector(t,u*ho(r));return p.y-=H5*s**.92+.01*ho(3*r+1)*s,p}function Zd(e,t){let n=L5(t),{axis:o,across:r,normal:s,on:a,r:l,center:d}=n,{handle:u}=t.net,p=[.31,.56,.83],f=x=>.0065*ho(Yd*x)*ho(3.1*x+.6),h=x=>{let v=ho(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let T=tt*x,b=Math.round(x*10)%10,w=p.reduce((M,z,E)=>M+.0032*Math.exp(-(((v-z)/.03)**2))*(.45+.55*ko(T-E*2.2)),0),g=.0162-.0038*v+w,S=a((u+.02)*v).addScaledVector(r,g*ko(T)+f(v)).addScaledVector(s,g*ho(T)),y=.5*h(b*7.3)+.3*h(b*3.1+Math.floor(v*5+b*.37))+.2*h(b+Math.floor(v*13)*1.7),i=p.reduce((M,z,E)=>M+Math.exp(-(((v-z)/.022)**2))*Math.max(0,ko(T-E*2.2))**3,0);e.point(S,11039807,(.74+.46*y)*(1-.52*Math.min(1,i))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*Xd(r.clone().multiplyScalar(ko(T)).addScaledVector(s,ho(T))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(u-.125).addScaledVector(r,x*.012),a(u+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(u-.108+x*.006),a(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let T=tt*v,b=-tt*x,w=l+.0125*ko(b),g=d.clone().addScaledVector(o,w*ko(T)).addScaledVector(r,w*ho(T)).addScaledVector(s,.0125*ho(b)),S=.5+.5*ho(b*2+.7),y=h(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*S+.2*y)*Xd(o.clone().multiplyScalar(ko(b)*ko(T)).addScaledVector(r,ko(b)*ho(T)).addScaledVector(s,ho(b))))});let c=12;for(let x of[-1,1])for(let v=0;v<ol;v++)e.grid(c,1,(T,b,w,g)=>{let S=tt*(v/ol+x*A5*b),y=ws(n,S,b),i=ws(n,S+x*.04,Math.min(1,b+.02)).sub(ws(n,S,b-.02)).normalize(),M=me(y.x-d.x,.15,y.z-d.z).normalize(),z=i.clone().cross(M).normalize();y.addScaledVector(z,(T-.5)*.0044).addScaledVector(M,x*.001),g===0&&y.lerp(d.clone().addScaledVector(o,l*ko(S)).addScaledVector(r,l*ho(S)),.8),e.point(y,x>0?13216626:11242071,1-.34*b)},v%2?!1:[1,5]);let m=ws(n,0,1).add(ws(n,Yd,1)).multiplyScalar(.5);e.blob(m.x,m.y+.004,m.z,.046,.008,.046,11769184,0,8)}var{sin:wo,cos:Zo}=Math,bs=-.23,Qd=11102266,Dr=13933150,D5=6109732,Wn=14265176,B5=7027234;function Jd(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,l=n(s,a),d=(m,x,v)=>{let T=m*Zo(r)-v*wo(r),b=m*wo(r)+v*Zo(r);return me(s+T,l+x+T*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),a+b)},u=(m,x)=>{let v=e.mark().vertex;x();for(let T=v;T<e.mark().vertex;T++)o[T]=[-1,m]},p=0;function f(m,x,v,T,b,w,g,{tilt:S=0,coat:y=null,far:i=!0}={}){let M=[],z=[T,b,w],E=z.indexOf(Math.max(T,b,w));y===null&&p++;for(let k of[-.5,.5])for(let R of[-.5,.5])for(let D of[-.5,.5])M.push(d(m+k*T*Zo(S)-R*b*wo(S),x+R*b*Zo(S)+k*T*wo(S),v+D*w));for(let[k,R,D,B,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,R,D,B].map(_=>{let A=e.point(M[_],g,L),H=[_&4?.5:-.5,_&2?.5:-.5,_&1?.5:-.5].map((C,P)=>C*z[P]);return o[A]=y===null?[H[E]-20-p*.37%5,H[0]+H[1]+H[2]-H[E]+p*.119]:[-1,y],A}),i)}let h=(m,x)=>[.176-wo(bs)*m+Zo(bs)*x,.216+Zo(bs)*m+wo(bs)*x],c=(m,x,v,T,b,w,g,S)=>f(...h(m,x),v,b,T,w,g,{tilt:bs,...S});f(0,.012,0,.3,.02,.508,D5),f(0,.15,0,.284,.01,.49,8015665);for(let m of[-1,1]){for(let x=0;x<2;x++)f(.151*m,.054+x*.1075,0,.02,.1055,.506,[10247989,Qd][x]);f(0,.1075,.256*m,.29,.213,.02,10641976),f(.151*m,.2195,0,.027,.011,.536,Dr),f(0,.2195,.2565*m,.276,.011,.024,Dr);for(let x of[-1,1])for(let v=0;v<6;v++){let T=.0205+v*.0352;v%2?f(.1555*x,T,.2565*m,.0125,.0335,.0205,8145963,{far:!1}):f(.151*x,T,.261*m,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{f(.147*x,.0195,.2675*m,.034,.037,.003,Wn,{coat:2,far:!1}),f(.1625*x,.0195,.252*m,.003,.037,.034,Wn,{coat:2,far:!1})});f(.1625,.196,.165*m,.003,.036,.052,Wn,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*m-.028),d(.1665,.2205,.165*m+.028),.0062,.0062,Wn,8))}c(.15,0,0,.262,.014,.492,Qd);for(let m of[-1,1]){c(.15,0,.2555*m,.3,.03,.025,Dr);for(let x of[.014,.286])c(x,.0165,.2505*m,.034,.003,.039,Wn,{coat:2,far:!1})}c(.0115,0,0,.023,.03,.488,Dr),c(.2885,0,0,.023,.03,.488,Dr),u(3,()=>e.grid(12,6,(m,x)=>{let v=-m*tt,T=(x-.5)*.172,b=.0105+.03*wo(Math.PI*x)**.55,w=.0062+.003*wo(Math.PI*x)**2,[g,S]=h(.158+1.5*w*Zo(v),b+w*wo(v));e.point(d(g,S,T),B5,.92+.22*wo(v))}));for(let m of[-1,1])c(.158,.01,.086*m,.03,.006,.024,Wn,{coat:2,far:!1});f(-.163,.186,0,.004,.046,.04,Wn,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Wn,8)}),c(.3,-.006,0,.026,.004,.034,Wn,{coat:2,far:!1}),f(-.012,.186,.018,.276,.062,.01,Dr),f(-.02,.18,.136,.01,.05,.226,Dr);for(let[m,x,v,T]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let b=e.mark().vertex;e.grid(9,14,(w,g,S,y)=>{let[i,M]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][y],z=-w*tt;e.point(d(m+i*Zo(z),M,x+i*wo(z)),y===3||y===4||y===5?v:y===9?3810327:T,.94+.1*Zo(z))}),e.tube(d(m+.046,.18,x),d(m+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([m,x],v)=>{let T=v===2?.03:.034,b=v===2?1.12:.92,w=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(w.length-1,10,(S,y,i,M)=>{let[z,E,k]=w[M],R=-S*tt;e.point(d(m+b*z*Zo(R),.158+.0238*b+b*z*wo(R),T+b*E+.012),k,.96+.06*wo(R))});for(let S=g;S<e.mark().vertex;S++)o[S]=[-1,3]}),c(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([m,x,v,T],b)=>{let w=(g,S,y)=>{let[i,M]=h(x+g,-.0112-S);return d(i,M,m+y)};e.tube(w(-.017,.004,0),w(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let S=-.9+g*.45,y=e.point(w(.01,.004,0),T,.82);e.point(w(.012-.036*Zo(S),.013+.005*(g%2),.038*wo(S)),T,1.12),e.point(w(.002,.006,.012*(g<2?-1:1)),T,.95),e.face(y,y+1,y+2,void 0,!1)}})}var C5=`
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
`,ut={f:-1.21,r:-.865,halfF:.568,halfR:.824},P5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},F5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],nl=.235,Br=.0135;function t2(e,t,n,o){let r=rs({lod:!0}),{sin:s,cos:a,hypot:l,min:d,max:u,exp:p,PI:f}=Math,h=[],c=(I,N,O,F)=>{let Y=r.grid(I,N,O,F);return h.push([Y,I,N]),Y},m=(I,N)=>t(e.x+I,e.z+N),{hat:x,mug:v,kettle:T,book:b}=P5,w=(I,N,O)=>{let F=d(1,u(0,(O-I)/(N-I)));return F*F*(3-2*F)},g=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,y=(I,N)=>{let O=0;for(let[ie,ge,de]of[x,v,T,b])O=u(O,1-w(de,de+.1,l(I-ie,N-ge)));let F=I-g[0],Y=N-g[1],Q=F*a(S)+Y*s(S),se=Y*a(S)-F*s(S);return u(O,1-w(0,.09,l(u(0,Math.abs(Q)-.165),u(0,Math.abs(se)-.27))))},i=(I,N)=>{let O=1-y(I,N),F=d(ut.halfF-Math.abs(I-ut.f),ut.halfR-Math.abs(N-ut.r)),Y=.0205+.0022*s(11*I+7*N)+.0016*s(17*N-9*I);for(let[Q,se,ie,ge,de,xe]of F5){let Ee=ie-Q,he=ge-se,ze=l(Ee,he),ye=((I-Q)*Ee+(N-se)*he)/(ze*ze),De=((I-Q)*he-(N-se)*Ee)/ze+.018*s(ye*5+Q*9);ye>-.15&&ye<1.15&&(Y+=O*de*p(-De*De/(xe*xe*(De>0?.6:1.5)))*s(f*d(1,u(0,(ye+.15)/1.3)))**.8)}return m(I,N)+Y-.0095*(1-w(0,.055,F))};function M(I,N){let O=ut.f+ut.halfF*(2*N-1)+.03*(2*I-1)+.014*s(I*13+N*4),F=ut.r+ut.halfR*(2*I-1)-.03*(2*N-1)+.012*s(17*N+I*3),Y=0,Q=(nl-2*ut.halfF*(1-N)-2*ut.halfR*(1-I))/Math.SQRT2;if(Q>0){let se=d(f,Q/Br),ie=Br*s(se)-u(0,Q-f*Br),ge=Q-ie;Y=Br*(1-a(se))+.006*w(f*Br,.11,Q),O-=ge/Math.SQRT2,F-=ge/Math.SQRT2}return me(O,i(O,F)+Y,F)}let z=[],E=(I,N)=>{let O=r.mark().vertex;N();for(let F=O;F<r.mark().vertex;F++)z[F]=[-1,I]};r.grid(28,40,(I,N)=>{z[r.point(M(I,N),16048049,.97+.03*s(9*I+N*7))]=[I,N]});for(let I of[0,1])for(let N=0;N<49;N++){let O=(N+.5)/49,F=.026+.007*s(N*17);r.grid(2,1,(Y,Q)=>{let se=M(O+(Y-.5)*.0085*(1-.45*Q)+.004*s(N*5)*Q,I+(2*I-1)*F*Q);se.y-=.007*Q,r.point(se,N%3?14796439:12878945,1-.23*Q)})}let k=[0,.012],R=[0,.007];for(let I=1;I<30;I++)k.push(.012+.976*I/30);k.push(.988,1);for(let I=1;I<28;I++)R.push(.007+.986*I/28);R.push(.993,1),r.grid(R.length-1,k.length-1,(I,N,O,F)=>{let Y=tl(n.log,k[O],R[F]);z[r.point(Y,16777215,1)]=[k[O]-3,R[F]]});for(let I of[0,1])for(let N=0;N<31;N++){let O=tl(n.log,.012+.976*(N+.5)/31,I),F=I?1:-1;r.grid(1,2,(Y,Q)=>{let se=O.clone(),ie=Y*tt;se.x+=F*(.003+.006*Q*s(N*7))+.0062*(1-.25*Q)*a(ie),se.y+=.004-Q*(.05+.008*s(N*5)),se.z+=.0072*(1-.25*Q)*s(ie)+.008*s(N*3)*Q,r.point(se,N%4?15521448:6263440,1.04-.2*Q)})}let[D,B]=x,L=i(D,B),_=(m(D+.18,B)-m(D-.18,B))/.36,A=(m(D,B+.18)-m(D,B-.18))/.36;function H(I,N,O){let F=N*a(I),Y=N*1.065*s(I);return me(D+F,L+O+F*_+Y*A,B+Y)}c(16,40,(I,N,O,F)=>{let Y=tt*I,Q=.233*N*(1+.029*s(3*Y)+.016*a(5*Y)),se=.01+N*N*(.022+.019*s(2*Y+.6)+.017*s(Y*3));r.point(H(Y,Q,se),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*Y)+.13*N)*(1-.24*w(.8,.52,N)*w(.44,.52,N))),z[r.mark().vertex-1]=[.233*N-9,1.2*I]});let C=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;c(C.length-1,36,(I,N,O,F)=>{let[Y,Q]=C[F],se=-tt*I;!O&&F&&(P+=l(Y-C[F-1][0],Q-C[F-1][1]));let ie=r.point(H(se,Y*(1+.027*s(3*se)),Q+.003*a(2*se)),F===1||F===2?9913399:15251816,.89+.085*s(se*19)+.08*a(se*5)+.1*N);F>2&&(z[ie]=[P-8.7,1.2*I])});for(let I of[-1,1])r.grid(7,2,(N,O)=>{let F=2.53+I*O*.42;r.point(H(F,.117+.021*(N-.5)+.062*O,.061-.017*O+.009*s(5*O)),11227201,.9+.17*s(O*4))});let[G,K]=v,j=i(G,K)-.002,oe=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];E(1,()=>{c(oe.length-1,28,(I,N,O,F)=>{let[Y,Q]=oe[F],se=-tt*I;r.point(me(G+Y*a(se),j+Q,K+Y*s(se)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(se)+.04*s(se):F<11?.7:.78+.16*a(se))}),c(12,8,(I,N)=>{let O=N*3.5-.18,F=-I*tt,Y=.034+.0075*a(F);r.point(me(G+.0075*1.45*s(F),j+.058+Y*a(O),K+.054+Y*s(O)),16771013,.94+.08*a(F))})}),N5(r,b,i,z),Zd(r,n),Jd(r,n.kit,i,z),E(1,()=>O5(r,c,T[0],i(T[0],T[1])-.002,T[1]));let J=r.finish("Tea on the fishing bank"),ee=J.geometry.attributes.normal,ae=new Z,te=new Z;for(let[I,N,O]of h)for(let F=0;F<=N;F++){let Y=I+F*(O+1),Q=Y+O;ae.fromBufferAttribute(ee,Y).add(te.fromBufferAttribute(ee,Q)).normalize(),ee.setXYZ(Y,ae.x,ae.y,ae.z),ee.setXYZ(Q,ae.x,ae.y,ae.z)}J.position.set(e.x,0,e.z),J.castShadow=!0;let ne=new Float32Array(J.geometry.attributes.position.count*2).fill(-1);z.forEach((I,N)=>ne.set(I,2*N)),J.geometry.setAttribute("blanket",new be(ne,2));let X=J.material;o(X);let U=X.onBeforeCompile,q=X.customProgramCacheKey.bind(X),W=(I,N,O)=>`near_=max(near_,1.-smoothstep(0.,${O.toFixed(3)},length(vBankAt-vec2(${I[0].toFixed(3)},${I[1].toFixed(3)}))-${N.toFixed(3)}));`;return X.onBeforeCompile=(I,N)=>{U.call(X,I,N),I.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),I.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+C5+W5+I.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*ut.halfR).toFixed(3)},${(2*ut.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*ut.halfF).toFixed(3)},${(2*ut.halfR).toFixed(3)}); float crease=${nl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Br*1.6*Math.SQRT2).toFixed(4)},${(Br*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(nl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${W(x,.205,.085)} ${W(v,.05,.05)} ${W(T,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(O=>O.toFixed(3)).join(",")}); q=vec2((${a(S).toFixed(4)})*q.x+(${s(S).toFixed(4)})*q.y,(${a(S).toFixed(4)})*q.y-(${s(S).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${b[0].toFixed(3)},${b[1].toFixed(3)}); q=vec2((${a(za).toFixed(4)})*q.x+(${s(za).toFixed(4)})*q.y,(${a(za).toFixed(4)})*q.y-(${s(za).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},X.customProgramCacheKey=()=>q()+"-blanket",J}var e2=(2*io.half-2*io.turn)*io.down+2*io.turn*.262,W5=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${io.wide.toFixed(2)},${e2.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${e2.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${io.wide.toFixed(2)}-m.x);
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
`,za=.62;function N5(e,[t,n],o,r){let{sin:s,cos:a}=Math,l=a(za),d=s(za),u=(h,c,m)=>{let x=t+h*l-m*d,v=n+h*d+m*l;return me(x,o(t,n)+c,v)},p=(h,c)=>{let m=Math.abs(h);return[.08*h*(1-.03*m),c+.034*(1-m**1.7)-.004*m]},f=e.mark().vertex;e.grid(1,12,(h,c)=>{let[m,x]=p(2*h-1,.01);e.point(u(m,x,(c-.5)*.205),Math.abs(h-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*h-1)))});for(let h of[-1,1])e.grid(1,12,(c,m)=>{let[x,v]=p(h*(2*c-1),.01-.0032*m);e.point(u(x,v,h*.1025),5003312,.85)}),e.grid(1,12,(c,m)=>{let[x,v]=p(.94*h*(2*c-1),.0068-.0062*m);e.point(u(x,Math.max(8e-4,v-.012*m*(1-(2*c-1)**2)),h*.0985),15917757,1-.22*m)}),e.grid(1,1,(c,m)=>{let x=h*(.36+.3*c),[v,T]=p(x,.0106);e.point(u(v,T,h*(m-.5)*.12),14267754,1)});for(let h=f;h<e.mark().vertex;h++)r[h]=[-1,0];e.grid(5,1,(h,c)=>e.point(u(.01+(h-.5)*.007+.02*c*c,.014*(1-c)+.002,.1+.055*c),11026479,1.05-.2*c))}function O5(e,t,n,o,r){let{sin:s,cos:a}=Math,l=15785138,d=3693920,u=7619623,p=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(p.length-1,32,(f,h,c,m)=>{let[x,v,T]=p[m],b=-f*tt;e.point(me(n+x*a(b),o+v,r+x*s(b)),T,.97+.06*a(b)+.03*s(2*b))}),e.tube(me(n,o+.228,r),me(n,o+.256,r),.015,.019,u),e.blob(n,o+.261,r,.035,.015,.035,u),t(12,12,(f,h)=>{let c=f*tt,m=.052-.032*h+.006*h**12;e.point(me(n-.091-.144*h+.69*m*s(c),o+.073+.13*h-.021*s(tt*h)+.73*m*s(c),r+m*a(c)),h>.95?d:l,.98+.04*s(c))}),e.tube(me(n-.235,o+.203,r),me(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(f,h)=>{let c=Math.PI*h,m=-tt*f,x=h>.33&&h<.67,v=x?.0155:.0055;e.point(me(n+a(m)*v,o+.15+(.209+v*s(m))*s(c),r+(.132+v*s(m))*a(c)),x?u:d,.95+.12*s(m))});for(let f of[-1,1])e.tube(me(n,o+.15,r+f*.131),me(n,o+.15,r+f*.143),.0115,.0095,d,8,!1)}var{sin:It,cos:co,PI:Fo,min:o0,max:il,abs:rl}=Math,gn=Fo*2,hr=(e,t,n)=>new Z(e,t,n),n0=(e,t,n)=>e+(t-e)*n,t0=3,al=4,I5=5,o2=6,sl=7,cl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},pr=e=>{let t=e/cl.rim;return n0(.176,.214,t)+.064*It(Fo*o0(1,t**.8))**.9-.006};function q5(e){let t=[],n=(d,u)=>{let p=0;for(let f=1.2;f<2.2;f+=.1)p=il(p,vn(d,u*f)*It(f));return u*p};for(let[d,u,p,f]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(d,u),d,u,.5*(ro(d*9)-.5),p,f]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Po+.03,.2,1,u,6]);let{f:o,r,halfF:s,halfR:a}=ut,l=.022;for(let[d,u,p]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[o-s-l,r+d*a,1,.2,p,7]:u===1?[o+d*s,r-a-l,.2,1,p,7]:[o+d*s,r+a+l,.1,-1,p,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*co(d),e.creel.r+.205*It(d),co(d),It(d),u,7]);return t}function G5(e,t=()=>e.creel.y){let n=ea(),o=e.log.pitch,r=hr(0,It(o),co(o)),s=hr(0,co(o),-It(o)),a=hr(0,e.log.axisY,0),l=(y,i,M)=>{let z=a.clone().addScaledVector(r,y).addScaledVector(s,M*co(i));return z.x+=M*It(i),[z.x,z.y,z.z]},d=e.creel,u=hr(co(d.yaw),Math.tan(d.tiltF),It(d.yaw)).normalize(),p=hr(-It(d.yaw),Math.tan(d.tiltR),co(d.yaw)).normalize(),f=p.clone().cross(u).normalize(),h=u.clone().cross(f).normalize(),c=h.clone().cross(f),m=(y,i,M)=>{let z=hr(d.f,d.y,d.r).addScaledVector(h,i*co(y)).addScaledVector(f,M).addScaledVector(c,i*It(y));return[z.x,z.y,z.z]},x=Math.atan2(-c.x*.85-c.z*-.3,-h.x*.85-h.z*-.3),v=y=>{Gd(n,l,y),y&&(Vd(n,[.265,-.61],t),Ud(n,q5(e),t)),$d(n,e,y);let{rim:i,stakes:M,rows:z}=cl;n.id=0,n.net(y?6:3,y?28:12,(k,R)=>{let D=n0(.004,i,R);n.put(m(-k*gn,pr(D)-.0085,D),k,R,y?I5:t0+.5)});let E=k=>i+.01+cl.lid*(1-(k/.222)**2);if(!y)n.net(3,12,(k,R)=>{let D=.226*(1-R);n.put(m(-k*gn,D,E(D)),k,R,t0+.5)});else{let k=(i-.016)/z,R=2,D=2,B=(A,H,C,P,G,K)=>{n.id=A,n.net(R,P,(j,oe)=>{let J=j*gn,ee=co(Fo*(M*j+A)),ae=(oe-.5)*Fo,[te,ne,X,U]=C,q=K*ee;n.put(m(-J,te(ne)+(X?q+.0052*co(ae):G*It(ae)*.5),ne+(X?It(ae)*G*.56:0)+(X?0:q+.005*co(ae))),j*te(ne)*gn,oe,t0+.49*(.5+.5*ee))})};for(let A=0;A<z;A++)B(A,0,[pr,.01+k*(A+.5),1,0],M*D,k,.0042);for(let A=0;A<M;A++){let H=-A/M*gn;n.id=A,n.cord(Array.from({length:6},(C,P)=>{let G=.004+(i-.004)*P/5;return m(H,pr(G),G)}),.004,al,4)}for(let[A,H,C,P]of[[pr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let G=0;G<3;G++)n.id=40+G,n.cord(Array.from({length:57},(K,j)=>{let oe=j/56*gn,J=oe*P+G*gn/3;return m(-oe,A+C*.72*co(J),H+C*.72*It(J))}),C*.78,al,3);for(let A=0;A<12;A++){let H=.216-A*.0172;n.id=60+A,n.net(2,M*D,(C,P)=>{let G=C*gn,K=co(Fo*(M*C+A)),j=(P-.5)*Fo,oe=il(.002,H+It(j)*.0098);n.put(m(G,oe,E(H)+.0034*K*o0(1,H/.06)+.0046*co(j)+(H-oe)*.3),C*H*gn,P,t0+.49*(.5+.5*K))})}for(let A=0;A<2;A++)n.id=80+A,n.cord(Array.from({length:33},(H,C)=>{let P=C/32,G=.01+.056*It(Fo*P)**.62,K=(P-.5)*.17,j=P*26+A*Fo,oe=x+Fo/2,J=.0052*co(j),ee=E(rl(K))-.008+G+.0052*It(j);return m(oe+Math.atan2(J,K),Math.hypot(K,J),ee)}),.0052,al,5);let L=(A,H,C,P)=>{n.id=P;let G=A.length-1,K=0,j=A.map(oe=>hr(...oe));n.net(G,5,(oe,J,ee,ae)=>{let te=j[o0(G,ae+1)].clone().sub(j[il(0,ae-1)]).normalize(),ne=hr(d.f,d.y+.2,d.r),X=j[ae].clone().sub(ne);X.addScaledVector(te,-X.dot(te)).normalize();let U=te.clone().cross(X);!ee&&ae&&(K+=j[ae].distanceTo(j[ae-1]));let[q,W]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][ee],I=j[ae].clone().addScaledVector(U,q*H).addScaledVector(X,W);n.put([I.x,I.y,I.z],K,q,C)})},_=[];for(let A=0;A<=26;A++){let H=n0(-.222,.222,A/26);_.push(m(H<0?x+Fo:x,rl(H),E(rl(H))+.0105))}for(let A of[-.017,0,.02,.045,.073,.099,.121]){let H=i-A;_.push(m(x,pr(o0(H,i))+(A<.005?.015:.0118)+(A>.11?.003:0),H))}L(_,.0135,o2,0);{let A=i-.063,H=pr(A)+.015,C=.0205/H,P=[[-C,-.0125],[C,-.0125],[C,.0125],[-C,.0125],[-C,-.0125]];n.id=0,n.cord(P.map(([G,K])=>m(x+G,H,A+K)),.0021,sl,6),n.cord([[-C*.1,.0125],[0,0],[C*.05,-.014]].map(([G,K])=>m(x+G,H+.0022,A+K)),.0014,sl,5)}L(Array.from({length:41},(A,H)=>{let C=H/40,P=x+n0(-1.62,1.5,C),G=i-.017-.225*It(Fo*C)**.75-.018*C;return m(P,pr(G)+.011+.006*It(Fo*C),G)}),.0125,o2,1);for(let[A,H]of[[x-1.62,i-.017],[x+1.5,i-.035]])n.id=1,n.cord(Array.from({length:17},(C,P)=>{let G=P/16*gn;return m(A+co(G)*.0165/.22,pr(H)+.0125,H+It(G)*.0165)}),.0023,sl,6)}};v(!0);let T=n.index.length;v(!1);let b=n.mesh("","",null,"","").geometry,w=b.attributes.made,g=b.attributes.normal;for(let y=0;y<w.count;y++)w.getZ(y)>=xs&&g.setXYZ(y,.46,.8,.39);let S=b.index.array;return{geometry:b,near:new be(S.slice(0,T),1),far:new be(S.slice(T),1)}}var V5=` if (made.z > ${Yc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function n2(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:l}=G5(t,o),d=new zt({side:Ze,fog:!0});s.setIndex(a),d.name="log-and-creel",n(d);let u=d.onBeforeCompile,p=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(h,c)=>{u.call(d,h,c),h.uniforms.uTuftTime=r,h.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+V5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),h.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+U5+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>p()+"|log-and-creel";let f=new Ae(s,d);return f.name="The log and the creel",f.position.set(e.x,0,e.z),f.castShadow=!0,f.receiveShadow=!1,f.userData.lod={near:a,far:l,on:"near"},f}var U5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${jd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var $5=e=>.8*Math.min(1,5/Math.max(e,.1)),Qe={x:42.45,z:-12.6},yn={x0:Qe.x-4.5,x1:Qe.x+9.5,z0:Qe.z-12,z1:Qe.z+12},r0=Xo.log.len/2,to={f:.42,r:.32,w:.28},Ta={f:2.6,r:.15,w:.45},Ss=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,j5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Qe.x.toFixed(3)}, ${Qe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-r0).toFixed(3)}), vec2(0.0, ${r0.toFixed(3)})) - ${(Xo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ss(An.creel)}), dKit = length(q - ${Ss(An.kit)});
  float dPath = stationSeg(q, vec2(${to.f}, 0.0), vec2(${Ta.f}, ${Ta.r})) - ${Ta.w};
  vec2 rug = abs(q - ${Ss(ut)}) - vec2(${ut.halfF}, ${ut.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${to.f}, ${-to.r}), vec2(${to.f}, ${to.r})) - ${to.w},
              min(dRug,min(dCreel - ${(Xo.creel.w/2+.02).toFixed(3)}, dKit - ${(Xo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Cr=(e,t,n,o,r,s)=>{let a=r-n,l=s-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*l)/(a*a+l*l)));return Math.hypot(e-n-a*d,t-o-l*d)};function a0(e,t){let n=e-Qe.x,o=t-Qe.z,r=Cr(n,o,0,-r0,0,r0)-Xo.log.r-.04,s=Math.hypot(n-An.creel.f,o-An.creel.r),a=Math.hypot(n-An.kit.f,o-An.kit.r),l=Math.max(Math.abs(n-ut.f)-ut.halfF,Math.abs(o-ut.r)-ut.halfR),d=Cr(n,o,to.f,-to.r,to.f,to.r)-to.w;return{things:Math.min(r,s-Xo.creel.w/2-.02,l),feet:d,edge:Math.min(r-.75,Cr(n,o,to.f,0,Ta.f,Ta.r)-Ta.w,s-.6,a-.8,l-.28,Cr(n,o,-2.55,.32,-.08,.58)-.24)}}function K5(e,t){let n=Cr(e,t,to.f,-to.r,to.f,to.r)-to.w,o=Cr(e,t,-.21,.55,2.3,-.09)-.18,r=Cr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var X5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",r2="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",a2="// STATION_ROOT_SCALE";function s2({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,y,i)=>new Z(Qe.x+S,y,Qe.z+i),s=[],l=Math.ceil((yn.x1-yn.x0)/.5),d=Math.ceil((yn.z1-yn.z0)/.5),u=Array.from({length:l*d},()=>[]),p=(S,y)=>[Math.floor((S-yn.x0)/.5),Math.floor((y-yn.z0)/.5)];function f(S){let y=S.geometry.attributes.position,i=S.geometry.index;if(!y)return;S.updateWorldMatrix(!0,!1);let M=[new Z,new Z,new Z],z=i?i.count:y.count;for(let E=0;E<z;E+=3){for(let P=0;P<3;P++)M[P].fromBufferAttribute(y,i?i.getX(E+P):E+P).applyMatrix4(S.matrixWorld);let k=Math.min(M[0].x,M[1].x,M[2].x),R=Math.max(M[0].x,M[1].x,M[2].x),D=Math.min(M[0].z,M[1].z,M[2].z),B=Math.max(M[0].z,M[1].z,M[2].z);if(R<yn.x0||k>yn.x1||B<yn.z0||D>yn.z1)continue;let L=s.length;s.push(M.map(P=>[P.x,P.y,P.z]));let[_,A]=p(k,D),[H,C]=p(R,B);for(let P=Math.max(0,_);P<=Math.min(l-1,H);P++)for(let G=Math.max(0,A);G<=Math.min(d-1,C);G++)u[G*l+P].push(L)}}function h(S,y,i=!1){let[M,z]=p(S,y);if(M<0||z<0||M>=l||z>=d)return i?n:null;let E=-1/0,k=1/0,R=n;for(let D of u[z*l+M]){let[B,L,_]=s[D],A=(L[2]-_[2])*(B[0]-_[0])+(_[0]-L[0])*(B[2]-_[2]);if(Math.abs(A)>1e-12){let H=((L[2]-_[2])*(S-_[0])+(_[0]-L[0])*(y-_[2]))/A,C=((_[2]-B[2])*(S-_[0])+(B[0]-_[0])*(y-_[2]))/A,P=1-H-C;H>=-1e-6&&C>=-1e-6&&P>=-1e-6&&(E=Math.max(E,H*B[1]+C*L[1]+P*_[1]))}if(i)for(let H of s[D]){let C=(H[0]-S)**2+(H[2]-y)**2;C<k&&(k=C,R=H[1])}}return E>-1/0?E:i?R:null}let c=(S,y)=>h(S,y,!0),m=(S,y=16777215)=>{let i=new zt({map:S,color:y,side:Ze,fog:!0});return t(i),i},x=(S,y)=>{let i=[],M=[],z=[],E=[],k=new Z,R=new Qr;for(let _ of y)_.updateMatrixWorld(!0),_.traverse(A=>{if(!A.isMesh)return;let{position:H,normal:C,color:P}=A.geometry.attributes,G=i.length/3,K=A.material.color;R.getNormalMatrix(A.matrixWorld);for(let j=0;j<H.count;j++)i.push(...k.fromBufferAttribute(H,j).applyMatrix4(A.matrixWorld)),M.push(...k.fromBufferAttribute(C,j).applyMatrix3(R).normalize()),z.push(K.r*(P?P.getX(j):1),K.g*(P?P.getY(j):1),K.b*(P?P.getZ(j):1));for(let j of A.geometry.index.array)E.push(G+j);A.geometry.dispose()});let D=new je;D.setIndex(E),D.setAttribute("position",new $e(i,3)),D.setAttribute("normal",new $e(M,3)),D.setAttribute("color",new $e(z,3));let B=m(null);B.vertexColors=!0;let L=new Ae(D,B);return L.name=S,L},v=new Bo;v.name="fishing_station";async function T(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let S=Ff((A,H)=>c(Qe.x+A,Qe.z+H),n);v.add(g.seat=n2(Qe,S,t,(A,H)=>c(Qe.x+A,Qe.z+H),o));let y=Of(g.finish);y.draw((A,H)=>{let C=S.rod.at(A);return H.set(Qe.x+C.f,C.y,Qe.z+C.r)});let i=[[.1,.03],...Wf.map(A=>[A,Nf(A)+.004])].map(([A,H])=>{let C=S.rod.at(A);return r(C.f,C.y-H,C.r)}),M=new ff(new je().setFromPoints([...i,...S.line.pts.map(A=>r(A.f,A.y,A.r))]),new lf({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),E=new Z;M.onBeforeRender=(A,H,C)=>{M.material.opacity=$5(E.setFromMatrixPosition(C.matrixWorld).distanceTo(z))};let k=new Ae(Pf(12),new zt({color:16777215})),R=S.line.pts[1];k.scale.setScalar(vc),k.position.copy(r(R.f,R.y-Cf*vc,R.r));let D=y.group.children[0];y.group.remove(D);let B=x("rod_fittings",[y.group,k]);for(let A of[D,B])A.castShadow=!0;D.frustumCulled=!0,v.add(D,B,M),g.resting=[D,B,M];let L=[],_=[];for(let A of s){let H=A.map(C=>K5(C[0]-Qe.x,C[2]-Qe.z));if(!(Math.max(...H)<.01&&!A.some(C=>Math.abs(C[0]-Qe.x)<2.2&&Math.abs(C[2]-Qe.z)<2.1)))for(let C=0;C<3;C++)L.push(A[C][0],A[C][1]+.012,A[C][2]),_.push(H[C])}if(L.length){let A=new je;A.setAttribute("position",new $e(L,3)),A.setAttribute("aWorn",new $e(_,1)),A.computeVertexNormals();let H=new zt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(H);let C=H.onBeforeCompile,P=H.customProgramCacheKey.bind(H);H.onBeforeCompile=(K,j)=>{C.call(H,K,j),K.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),K.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+K.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Qe.x},${Qe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Ss(ut)}) - vec2(${ut.halfF},${ut.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ss(An.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},H.customProgramCacheKey=()=>P()+"|worn";let G=new Ae(A,H);G.renderOrder=1,v.add(G)}return g.picnic=t2(Qe,c,S,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-c(Qe.x,Qe.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),S}function b(S,y=()=>null){let i=0,M=(E,k)=>{if(!E||E.userData.station)return;E.userData.station=!0;let R=E.onBeforeCompile,D=E.customProgramCacheKey.bind(E);E.onBeforeCompile=(B,L)=>{R.call(E,B,L);for(let[_,A]of k){if(!B.vertexShader.includes(_)){console.warn("station: meadow anchor missing in",E.name||E.type,_);continue}B.vertexShader=B.vertexShader.replace(_,_+A)}B.vertexShader=j5+B.vertexShader,k[0][0]===a2&&B.fragmentShader?.includes("vEntryRest")&&(B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Qe.x}, ${Qe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},E.customProgramCacheKey=()=>D()+"|station",E.needsUpdate=!0,i++},z=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return S.traverse(E=>{if(!E.isMesh)return;let k=E.material?.name||"";if(/blade/i.test(k))for(let R of[E.material,y(E.material)])M(R,[[a2,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[X5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(k)&&(M(E.material,[[r2,z]]),M(E.customDepthMaterial,[[r2,z]]))}),i}let g={finish:{material:S=>new zt({...S,fog:!0}),light:t},sampleGround:f,build:T,clearMeadow:b,ground:c,turfAt:h,group:v,layout:null,resting:[],SEAT:Qe,footprint:{...Qe,rug:ut,creel:An.creel}};return g}var i2=`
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
`;var{sin:c2,cos:ll,tan:Y5,abs:Z5,min:s0,max:Q5}=Math,Et=(e,t,n)=>new Z(e,t,n),ka=.3176,i0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),l2=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Nn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},vr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},On={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},J5=90,ex=cr;function f2(e=Et(1,1,1),t=!1,n=()=>qt.foot){let{piece:o,bolt:r,mesh:s}=na(e,t,J5),a=Et(1,0,0),l=Et(0,ll(ka),-c2(ka));i0.forEach((f,h)=>o(1+h,Et(-f.l+.004*h,f.y,f.z),Et(f.l-.003*h,f.y,f.z),Et(0,0,1),f.w,f.t,{r:.014,rows:26,dark:(c,m,x,v)=>{let T=v>.3?h<2:v<-.3?h>0:!1,b=(m+f.t)/(2*f.t);return(T?1-.72*s0(1,b*1.8):1)*(m>0?.72:1)}})),l2.forEach((f,h)=>o(4+h,Et(-f.l,f.y,f.z),Et(f.l,f.y,f.z),l,f.w,f.t,{r:.014,rows:h?26:46,dark:(c,m,x,v)=>v<-.3&&h<2?.62:v>.3&&h>0?.8:1}));for(let f of[-1,1]){let h=Y5(ka),c=m=>Et(f*Nn.x,m,Nn.z0-h*1.013*m);o(f>0?7:8,c(Nn.y[0]),c(Nn.y[1]),a,Nn.w,Nn.t,{rows:14,r:.013,dark:(m,x,v,T,b)=>((Nn.y[0]+Nn.y[1])/2+v*ll(ka)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(f>0?9:10,Et(f*vr.x,vr.y,vr.z[0]),Et(f*vr.x,vr.y,vr.z[1]),a,vr.w,vr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([m,x],v)=>{let T=S=>Et(f*qt.x,S,m+x*(qt.from-S)),b=()=>{let S=qt.foot;for(let y=0;y<4;y++)S=Q5(qt.foot-.6,s0(qt.foot,n(f*qt.x,m+x*(qt.from-S))-.05));return S},w=b(),g=T(qt.top).distanceTo(T(w))/2;o(11+v*2+(f>0?0:1),T(qt.top),T(w),a,qt.w,qt.t,{rows:8,r:.013,dark:(S,y,i)=>.66+.34*s0(1,(i+g)/.1)})}),o(f>0?15:16,Et(f*On.x,On.y,On.z[0]),Et(f*On.x,On.y,On.z[1]),a,On.w,On.t,{rows:7,r:.01,caps:[0,0],dark:(m,x,v)=>.7+.3*s0(1,(.2875-Z5(v)-.055)/.05)})}let d=0,u=Et(0,c2(ka),ll(ka));for(let f of[-1,1]){for(let[h,c]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of c)r(Et(f*(.872+.006*ex(d)),i0[h].y+i0[h].t-4e-4,i0[h].z+m),Et(0,1,0),d++);l2.forEach((h,c)=>{for(let m of c<2?[-.055,.055]:[0])r(Et(f*Nn.x,h.y,h.z).addScaledVector(l,m).addScaledVector(u,h.t-4e-4),u,d++)});for(let h of[-.288])for(let[c,m]of qt.z)r(Et(f*(qt.x+qt.w-4e-4),h,c+m*(qt.from-h)),Et(f,0,0),d++);for(let h of[-.119,.426])r(Et(f*(qt.x+qt.w-4e-4),On.y,h),Et(f,0,0),d++)}let p=s();return p.computeBoundingSphere(),p.boundingBox=new at(Et(-1.081,-.841,-.567),Et(1.08,.839,.564)).applyMatrix4(new _e().makeScale(1/e.x,1/e.y,1/e.z)),p}var u2=ra+`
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
`;function d2(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+u2+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Pr,sin:Ra,cos:m2,pow:h2,max:Ms}=Math;function p2(e){let t=0;for(let n=0;n<e.count;n++){if(Pr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=ht.x[o<0?0:1],a=ht.z[r<0?0:1];Pr(o-s)>.17||Pr(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function v2(e,t,n){let a=[],l=[],d=[];function u(m,x,v,T,b){let w=m*e*.5,g=x*n*.5,S=Pr(w),y=Pr(g),i=.082,M=Ms(0,S-e*.5+i),z=Ms(0,y-n*.5+i),E=1-i/Ms(i,Math.sqrt(M*M+z*z)),k=Math.exp(-10*(w-.034)*(w-.034)),R=h2(Ms(0,x),6),D=(K,j)=>Ms(0,1-Pr(w-K)/j),B=R*(.023*D(-.49,.094)+.012*D(-.254,.042)+.027*D(.49,.061)+.009*D(.394,.092)),L=.0029*Ra(17*w+7*g)+.002*Ra(4*w-22*g+.7),_=h2(Pr(m),6),A=t*.5-T+L-.007*k-.003*R-B*b,H=.0023*m2(32*w+3*g)+.003*Ra(12*w+7*g),C=w-m*(v+M*E)-m*_*(.006+.008*m2(14*g)+.002*Ra(19*g+A*74)),P=g-x*(v+z*E)-R*(.006+.01*k+H+B*b*.69);a.push(C,A,P);let G=(.94+.027*Ra(16*w+3*x)+.034*Ra(3*w-8*g)+k*.106)*(1-.27*B/.024)*(1+.092*b);return l.push(.52*G,.437*G,.32*G),a.length/3-1}for(let m=0;m<=16;m++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*m/16-1,.034,0,0);!x||!m||(x===1&&m===1||x===36&&m===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let p=[];for(let m=0;m<36;m++)p.push(m);for(let m=0;m<16;m++)p.push(m*37+36);for(let m=36;m>0;m--)p.push(592+m);for(let m=16;m>0;m--)p.push(m*37);let f=p;for(let[m,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let T=p.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,m,x,v));for(let b=0;b<T.length;b++){let w=(b+1)%T.length;d.push(f[b],f[w],T[b],f[w],T[w],T[b])}f=T}let h=u(0,0,0,t,0);for(let m=0;m<f.length;m++)d.push(f[m],f[(m+1)%f.length],h);let c=new je;return c.setAttribute("position",new $e(a,3)),c.setAttribute("color",new $e(l,3)),c.setIndex(d),c.computeVertexNormals(),c}function x2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Ko(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var g2=`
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
}`;var tx=`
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
}`,ox=`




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
}`;function c0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(l.uniforms.uTimber=sr(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+aa+ir+g2+ox+tx+`varying vec3 vPlank;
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
        }`)),a&&(l.uniforms.uGardenBrush=Ko()),s&&(l.uniforms.uSillFlowerDetail={value:s},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var nx=`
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
`;function y2(e,t,n,o){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||Pu(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=nx+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var _a=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Fr=16,Qo={rect:{value:Array.from({length:Fr},()=>new _t(0,0,-1,-1))},no:{value:new Float32Array(Fr)},span:{value:Array.from({length:4},()=>new Be(0,0))},kind:{value:new Float32Array(Fr)},n:0},Es=[];function w2(e,t=!1,n=-3.52,o=1.47){if(Qo.n>=Fr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Qo.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),Es.push(a),Es.sort((l,d)=>l.wall-d.wall||l.no-d.no),Es.forEach((l,d)=>{Qo.rect.value[d].fromArray(l.rect),Qo.kind.value[d]=l.kind,Qo.no.value[d]=l.no}),Qo.span.value.forEach((l,d)=>l.set(Es.filter(u=>u.wall<d).length,Es.filter(u=>u.wall<=d).length))}var b2=`uniform vec4 uHwOpen[${Fr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Fr}], uHwOpenKind[${Fr}];
`,S2=`{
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
}`,M2=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,E2=`{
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
}`,z2=`{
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
}`;var T2=zo.has("house");function k2(e,t,n,o,r,s,a=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:fs.tile,uTrowelOn:fs.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:l(a?[103,106,98]:T2?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:T2?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+_a+(a?"":qf)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":z2+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var R2=`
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
`;var l0=4,f0=[128,64],rx=.68,{min:zs,max:fl}=Math;function ax(){let[e,t]=f0,n=e*l0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<l0;a++){let l=new Float32Array(e*t),d=new Float32Array(e*t),u=26,p=Array.from({length:u},(f,h)=>{let c=(h+.5)/u-.5;return{order:s(),x:.5+.54*c+.05*(s()-.5),h:(1-1.5*c*c)*(.48+.47*s()),lean:.32*c+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((f,h)=>f.order-h.order);for(let f of p)for(let h=0;h<t;h++){let c=(h+.5)/t,m=c/f.h;if(m>=1)break;let x=(f.x+f.lean*m*m)*e,v=f.w*e*(1-m**2.2)*(.7+.3*zs(1,m*4)),T=zs(1,fl(0,(.06+.84*m)*(.72+.5*f.g)*(.35+.65*f.h/.9)));for(let b=fl(0,Math.floor(x-v-1));b<=zs(e-1,Math.ceil(x+v+1));b++){let w=zs(1,fl(0,v+.5-Math.abs(b+.5-x)))*zs(1,.15+5*m),g=h*e+b;l[g]=l[g]*(1-w)+T*w,d[g]+=(1-d[g])*w}}for(let f=0;f<t;f++)for(let h=0;h<e;h++){let c=(f*n+a*e+h)*2;o[c]=Math.round(255*l[f*e+h]),o[c+1]=Math.round(255*d[f*e+h])}}return o}var ul=null;function L2(){if(ul)return ul;let e=new nr(ax(),f0[0]*l0,f0[1],J1,gi);return e.wrapS=e.wrapT=vi,e.magFilter=mn,e.minFilter=xi,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",ul={value:e}}var dl=.37,_2=.145,A2=.56,ml=2,H2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${_2.toFixed(3)}/rate,${(dl*ml).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(f0[0]/A2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${ml-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/ml).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/dl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${dl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${_2.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${A2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/l0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/rx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,D2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Ro={half:55,near:200,far:700},B2={tan:.012,max:.5},u0=e=>e.toFixed(4),Ts="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",P2=`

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
 float shK=4096./uShSize.x,texM=${u0(2*Ro.half)}/uShSize.x,rFar=${u0(B2.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${u0(Ro.far-Ro.near)}*${u0(B2.tan)}/texM;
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
`,po=lr+zi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${P2}vec3 sceneShadeTint(float lit){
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
`,sx=`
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
`,ix=`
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
`,C2="vec3(.97815,0.,.20791)",ks=`
#ifdef SHADE_AT_POINTS
${lr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${P2}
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
`;function _o(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:p=!1,skim:f=!1,trim:h=!1,leafy:c=!1,low:m=!1,houseCentre:x=null,bank:v=null,ground:T=null,sward:b=!1,breeze:w=null}={}){let g=!!e.userData.glints,S=e.onBeforeCompile,y=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{S(i),(s||d||h)&&(i.uniforms.uGardenBrush=Ko()),l&&(i.uniforms.uLimeTile=ta.lime),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(i.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),h&&(i.uniforms.uHouseCentre={value:x},i.uniforms.uTimber=sr()),s&&T&&Object.assign(i.uniforms,T.uniforms),b&&=!!(s&&T&&v&&w),b&&(i.uniforms.uSward=L2(),i.uniforms.uGustDir=w.gust,i.uniforms.uWindMean=w.spd),s&&T&&v&&Object.assign(i.uniforms,{uSea:v.level,uBankTime:v.time});let M=f&&v;M&&Object.assign(i.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let z=s&&T&&!r;i.vertexShader=(b?D2:"")+(z?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ts+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+i.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${b?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":f?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${z?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||f)&&(i.vertexShader=`uniform vec3 uSceneSun;
`+i.vertexShader),d&&(i.vertexShader=`varying vec3 vWoodRest;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),i.fragmentShader=`varying vec3 vWoodRest;
`+sx+ix+od+i.fragmentShader,i.uniforms.uBarkTile=ls.tile,i.uniforms.uBarkOn=ls.on);let E=s&&T?`uniform mat4 uShMatrix;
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
`:"",k=f?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",R=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||d||c||g?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&T?"apronShadow(vSceneGround)":f?"timberShadow()":d||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${b?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&T?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&T&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${C2})*sign(dot(sceneKey,${C2}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:c?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${m?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${m?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&T?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${h?`{ vec3 tn=normalize(vSceneNormal);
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
    ${zo.has("house")?M2:""}

    ${E2}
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
  `,D=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";i.fragmentShader=(b?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(h?ir+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+_i+_a+Ti+Mf:"")+`
`+po+(s&&T?Ln:"")+(s&&T&&v?Df:"")+(b?H2:"")+(M?R2:"")+E+k+i.fragmentShader.replace(D,R+D)},e.customProgramCacheKey=()=>y()+"-scene-light-v713b-"+(l?"hw-":"")+(p?"stiff-":"")+(f?"skim-":"")+(c?"leafy-":"")+(m?"low-":"")+(g?"glints-":"")+(b?"sward-":"")+[r,s,a,l,d,u,h,!!T,!!(s&&T&&v)].join("-"),e.needsUpdate=!0}function F2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var d0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,W2=po.slice(po.indexOf("vec3 sceneTurfTint("),po.indexOf("float sceneFacing("));function N2(e,t,n,o,r){let s=[],a=[],l=[],d=[],u=[-1,1],p=2477,f=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function h(c,m){let x=_f(c,m),v=Zf(c,m);if(x>.46||f()+.92*x>1.13*v-.28||sa(c,m,n,o)<.63)return;let T=e(c-.18,m)-e(c+.18,m),b=e(c,m-.18)-e(c,m+.18),w=Math.atan2(b,T),g=w+.8*(f()-.5),S=Math.cos(w),y=Math.sin(w),i=.62+.25*v+.36*f(),M=new Ie(6260064),z=new Ie(13752944).lerp(new Ie(10009956),f());for(let E=0;E<4;E++){let k=g+(E-1.5)*.69+.46*(f()-.5),R=Math.cos(k),D=Math.sin(k),B=(f()-.5)*.11,L=.34+.16*f(),_=c-S*L-y*B,A=m-y*L+S*B,H=e(_,A),C=H-.017;if(!(H>.062))continue;let P=i*(.094+.097*f()),G=i*(.154+.184*f()),K=i*(.0042+.0034*f()),j=(.95+.2*f())*P,oe=Math.min(.57,Math.sqrt(2.2*j)),J=z.clone().multiplyScalar(.85+.32*f()),ee=M.clone().lerp(J,.26),ae=M.clone().lerp(J,.61),te=s.length/3,ne=E%2?.6:-.6,X=(U,q,W,I,N)=>{let O=W+ne*U*(1-N)*.28;s.push(_+R*U-D*O,C+q+ne*W,A+D*U+R*O);let F=W<0?.89:1.06;a.push(I.r*F,I.g*F,I.b),l.push(_,C,A,N*oe)};for(let U of u)X(0,0,U*K*.12,M,0);for(let U of u)X(.23*G,.41*P,U*K*.89,ee,.33);for(let U of u)X(.56*G,.755*P,U*K*.53,ae,.66);X(G,j,0,J,1);for(let U=te;U<te+4;U+=2)d.push(U,U+2,U+1,U+1,U+2,U+3);d.push(te+4,te+6,te+5)}}if(r){let{N:c,x0:m,z0:x,cw:v,ch:T,h:b}=r,w=.0225;for(let g=0;g<c-1;g++)for(let S=0;S<c-1;S++){let y=S+c*g,i=b[y],M=b[y+1],z=b[y+c],E=m+(S+.5)*v,k=x+(g+.5)*T;i<w!=M<w&&h(E+v*(w-i)/(M-i),k),i<w!=z<w&&h(E,k+T*(w-i)/(z-i))}}return Rs(s,a,l,d,t,"path_grass")}function Rs(e,t,n,o,r,s,a=null){let l=new je;l.setAttribute("position",new $e(e,3)),l.setAttribute("color",new $e(t,3)),l.setAttribute("baseAndT",new $e(n,4)),l.setIndex(o);let d=new Float32Array(e.length);for(let f=1;f<d.length;f+=3)d[f]=1;l.setAttribute("normal",new be(d,3));let u=new zt({side:Ze,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=f=>{f.fragmentShader&&(f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let p=new Ae(l,u);return p.name=s,p}var{sin:In,cos:Wr,PI:O2,hypot:cx,sqrt:lx}=Math,hl=2*O2,fx=[9,17],ux=[6,18],dx=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function mx([e,t,n,o]){let r=e?jf:$f,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],l=r[s+1],d=cx(l[0]-a[0],l[1]-a[1])||1,u=n*(Gf(t*18,e)*.92+.2+o);return[a[0]-(l[1]-a[1])/d*u,a[1]+(l[0]-a[0])/d*u]}var pl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function I2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let m=Math.imul(r^r>>>15,1|r);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},a=[],l=[],d=[],u=[],p=(m,x,v,T,b,w)=>(a.push(m,x,v),l.push(...T),d.push(...b,w),a.length/3-1),f=0,h=0;for(let m of dx){let[x,v]=mx(m),T=m[4],b=Math.round(T*T*(o?520:1050));for(let w=0;w<b;w++){let g=lx((w+.5)/b),S=w*2.39996+.5*s(),y=1+.22*In(3*S+x)+.12*In(5*S+v),i=x+T*g*y*Wr(S)*1.2,M=v+T*g*y*In(S),z=e(i,M);if(z==null||z<.1||n(i,M,.06))continue;let E=g<.8&&s()<.035,k=(E?.12:.02+.058*(1-g*g))*(.8+.4*s()),R=[i,z,M],D=s()*hl,B=.86+.28*s(),L=s()<.1?1:0,_=.035*Wr(D),A=.035*In(D),H=i+_,C=z+k,P=M+A,G=p(i-.0022*In(D),z-.01,M+.0022*Wr(D),[.05,.11,.035],R,0),K=p(i+.0022*In(D),z-.01,M-.0022*Wr(D),[.05,.11,.035],R,0),j=p(H,C,P,[.17,.3,.09],R,.5);if(u.push(G,K,j),E){h++;let ne=.0125,X=3,U=7,q=a.length/3;for(let W=0;W<=X;W++)for(let I=0;I<U;I++){let N=W/X*O2*.92,O=I/U*hl+W*.45,F=ne*In(N+.06)*(1+.2*((I+W)%2)),Y=W/X;p(H+F*Wr(O),C+ne*(1-Wr(N))-.004,P+F*In(O),[.52+.28*Y,.42+.32*Y,.36+.26*Y],R,.5)}for(let W=0;W<X;W++)for(let I=0;I<U;I++){let N=q+W*U+I,O=q+W*U+(I+1)%U;u.push(N,O,N+U,O,O+U,N+U)}continue}f++;let oe=(.036+.017*s())*(1-.18*g),J=.1+.22*s(),ee=[.145*B,.265*B,.052*B],ae=[(.262+.07*L)*B,.425*B,(.09-.02*L)*B],te=[.42*B,.54*B,.22*B];for(let ne=0;ne<3;ne++){let X=D+ne/3*hl+.12*(s()-.5),U=Wr(X),q=In(X),W=(O,F,Y,Q)=>p(H+oe*(U*F-q*O),C+oe*Y,P+oe*(q*F+U*O),Q,R,.5),I=a.length/3,N=W(0,.52,J*.52-.1,te);for(let[O,F]of pl)W(O,F,J*F+.22*Math.abs(O)-.16*F*F,F<.05?ee:ae);for(let O=0;O<pl.length;O++)u.push(N,I+1+O,I+1+(O+1)%pl.length)}}}let c=Rs(a,l,d,u,t,"path_clover",o?ux:fx);return c.userData.leaves=f,c.userData.heads=h,c}var gr={x:-7.86,z:-19.78,half:[.622,2.778]};function hx(e,t){let n=e-gr.x,o=t-gr.z;return Math.hypot(p0(0,yr(.849*n+.529*o)-gr.half[0]),p0(0,yr(.529*n-.849*o)-gr.half[1]))}function px(e,t,n){let o=hx(e,t),r=Gn(1,p0(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of Kf)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Gn(1,o/.45))}var{min:Gn,max:p0,abs:yr,sin:xr,cos:qn,sqrt:_s,PI:m0}=Math,vx=.62;function q2(e,t){return yr(e-Hn.x)<Hn.w/2+.2&&t>0||yr(e-1.466)<1.16&&t<-7?0:t>0&&Gn(yr(e+1.921),yr(e-5.838))<.62?.55:1}var As=[new Ie(6063680),new Ie(10011234)],h0=[new Ie(7310652),new Ie(11979872)],xx=[new Ie(6457918),new Ie(9942611)],gx=[new Ie(9075524),new Ie(15519882)],yx=[28,44];function Ls(e,t,n=t){let o=[],r=[],s=[],a=[],l=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function d(p,f,h,c,m,x,v,T,[b,w],g){let S=o.length/3,y=-m,i=c,M=.86+.28*l(),z=(R,D)=>{let B=T*R*R,L=v*D*(R<.01?.45:1),_=b.clone().lerp(w,R**1.2);o.push(p+c*B+y*L,f+x*R*(1-.13*R*T/x),h+m*B+i*L);let A=M*(D<0?.9:1.05)*(.78+.22*Gn(1,R*2.4));r.push(_.r*A,_.g*A,_.b*A),s.push(p,f,h,R*g)},E=n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[R,D]of E)z(R,-D),z(R,D);z(1,0);let k=S+E.length*2-2;for(let R=S;R<k;R+=2)a.push(R,R+2,R+1,R+1,R+2,R+3);a.push(k,k+2,k+1)}return{rand:l,blade:d,sown:(p,f,h=t?yx:null)=>{let c=Rs(o,r,s,a,p,f,h),m=c.geometry.index;return c.userData.lod={near:m,far:new be(new m.array.constructor(0),1),on:"near"},c}}}function G2(e,t,n,o=!1,r=!1,s=[]){let a=new _e().fromArray(n).invert(),l=new Z,d=new Z,{rand:u,blade:p,sown:f}=Ls(4127,o,!0),{x:[h,c],z:[m,x]}=ht;for(let[b,w,g,S,y,i,M]of[[h,x,1,0,0,1,c-h],[h,m,1,0,0,-1,c-h],[h,m,0,1,-1,0,x-m],[c,m,0,1,1,0,x-m]])for(let z=-.04;z<M+.04;z+=.06+.085*u()){let E=.5+.5*xr(z*2.1+b*3+w)*qn(z*.83+w*2+1),k=.01+.09*u()*u(),R=b+g*z+y*k,D=w+S*z+i*k,B=q2(R,D),L=u()>.34+.8*E,_=u()<.13,A=u()<.1,H=u();if(!B)continue;l.set(R,0,D).applyMatrix4(a);let C=e(l.x,l.z)+Ai(l.x,e(l.x,l.z),l.z,n)-.03,P=L?.13+.09*u():B*(.17+.28*E*(.45+.55*u())),G=o?3:L?5:8;for(let K=0;K<G;K++){let j=((K+.5)/G-.5)*m0*.92+(u()-.5)*.35,oe=y*qn(j)+g*xr(j),J=i*qn(j)+S*xr(j);d.set(oe,0,J).transformDirection(a);let ee=A&&K===1,ae=P*(ee?1.45:.62+.55*u())*(_?.62:1),te=ee?.0032:_?.0095+.004*u():.0048+.0042*u();p(l.x+(u()-.5)*.05*d.z,C,l.z-(u()-.5)*.05*d.x,d.x,d.z,ae,te*(o?1.3:1),ae*(ee?.22:_?.95:.34+.5*u()),ee?gx:H+.3*u()>.58?h0:As,Gn(.42,_s(p0(.02,ae))*.62))}}for(let[b,w,g,S,y,i,M]of[[h,x,1,0,0,1,c-h],[h,m,1,0,0,-1,c-h],[h,m,0,1,-1,0,x-m],[c,m,0,1,1,0,x-m]]){let z=Math.round(M*(o?30:66));for(let E=0;E<z;E++){let k=-.5+(M+1)*u(),R=.1+vx*u(),D=b+g*k+y*R,B=w+S*k+i*R,L=2*m0*u(),_=u(),A=u(),H=u();if(!q2(D,B)||i>0&&yr(D-Hn.x)<Hn.w/2+.4+.5*R||i<0&&yr(D-1.466)<1.3)continue;l.set(D,0,B).applyMatrix4(a);let C=e(l.x,l.z),P=C+Ai(l.x,C,l.z,n)-.03,G=(.13+.17*A)*(.7+.55*R);d.set(qn(L),0,xr(L)),p(l.x,P,l.z,d.x,d.z,G,(.0046+.0044*A)*(o?1.4:1),G*(.25+.45*H),_>.55?h0:As,Gn(.42,_s(G)*.62))}}let v=5167,T=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296;if(o)for(let b=0;b<144;b++){let w=b%2?1:-1,g=b%10<2,S=g?.78+.46*T():.955+.36*T(),y=1.466+w*S,i=m-.012-(g?.045:.72)*T(),M=T()*(g?.3:1.1),z=T();l.set(y,0,i).applyMatrix4(a);let E=e(l.x,l.z),k=E+Ai(l.x,E,l.z,n)-.03,R=.1+.1*z;d.set(w*qn(M),0,-Math.abs(xr(M))).transformDirection(a),p(l.x,k,l.z,d.x,d.z,R,(.005+.004*z)*1.45,R*(.25+.45*T()),T()>.7?h0:As,Gn(.42,_s(R)*.62))}if(r)for(let b=0,w=o?2600:4200;b<w;b++){let g=(2*u()-1)*(gr.half[0]+.8),S=(2*u()-1)*(gr.half[1]+.8),y=gr.x+.849*g+.529*S,i=gr.z+.529*g-.849*S,M=2*m0*u(),z=u(),E=u(),k=u(),R=e(y,i),D=px(y,i,R);if(!D)continue;let B=D*(.1+.12*E);p(y,R-.012,i,qn(M),xr(M),B,(.0036+.0036*E)*(o?1.4:1),B*(.25+.5*k),z>.5?xx:As,Gn(.42,_s(B)*.62))}for(let[b,,w]of s)for(let g=0,S=o?30:46;g<S;g++){let y=2*m0*(g+u())/S,i=.08+.115*u()*u(),M=b+i*qn(y),z=w+i*xr(y),E=(.07+.12*u())*(1.1-1.6*(i-.08))*(.88+.24*qn(y-3.6)),k=u();p(M,e(M,z)-.03,z,qn(y+.5*(u()-.5)),xr(y+.5*(u()-.5)),E,(.004+.004*u())*(o?1.25:1),E*(.22+.5*u()),k>.55?h0:As,Gn(.42,_s(E)*.62))}return f(t,"wall_grass")}var{hypot:Hs,min:Aa,max:Ds,sqrt:wx}=Math,V2=[.866,.5],bx=[12,20],Sx=[new Ie(6719546),new Ie(11848792)],Mx=[new Ie(4154934),new Ie(8234579)],Ex=[new Ie(8747584),new Ie(14206592)];function zx(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=d=>{if(s[d]!==s[d]){let u=e[d*3+1];s[d]=u>so[1]+1.2?9:u-(n(e[d*3],e[d*3+2])??u-9)}return s[d]},l=0;for(let d=0;d<t.length;d+=3){let u=[t[d],t[d+1],t[d+2]],p=u.map(a);if(Aa(...p)>.012||Ds(...p)<.012)continue;let f=[];for(let S=0;S<3;S++){let y=u[S],i=u[(S+1)%3],M=p[S]-.012,z=p[(S+1)%3]-.012;if(M<0==z<0)continue;let E=M/(M-z);f.push([0,1,2].map(k=>e[y*3+k]+E*(e[i*3+k]-e[y*3+k])))}if(f.length<2)continue;let[h,c,m]=u.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=c.map((S,y)=>S-h[y]),v=m.map((S,y)=>S-h[y]),T=x[1]*v[2]-x[2]*v[1],b=x[0]*v[1]-x[1]*v[0],w=Hs(T,b);if(w<1e-9)continue;T/=w,b/=w;let g=Hs(f[1][0]-f[0][0],f[1][2]-f[0][2]);for(l+=g;l>=o;l-=o){let S=g?Aa(1,Ds(0,1-l/g)):0;r.push([f[0][0]+S*(f[1][0]-f[0][0]),f[0][2]+S*(f[1][2]-f[0][2]),T,b])}}return r}function U2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=Ls(8271,o),l=zx(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.042);for(let[u,p,f,h]of l){let c=Hs(u-so[0],p-so[2]),m=Aa(1,Ds(0,(c-.75)/.8)),x=f*V2[0]+h*V2[1],v=1+(r()<.45+.55*m?1:0)+(r()<.55*m?1:0);if(!(r()<.26*(1-m)))for(let T=0;T<v;T++){let b=.004+.05*r()*r(),w=.05*(r()-.5),g=u+f*b-h*w,S=p+h*b+f*w,y=t(g,S);if(y==null)continue;let i=r()<.16+.34*m?-1:1,M=(r()-.5)*1.5,z=Hs(i,M),E=(f*i-h*M)/z,k=(h*i+f*M)/z,R=(.06+.075*r()+.05*m*r())*(i<0?.85:1),D=(.0036+.0034*r())*(o?1.5:1);s(g,y-.012,S,E,k,R,D,R*(.3+.45*r()),r()<.05?Ex:x+.5*(r()-.5)>.05?Sx:Mx,Aa(.3,wx(R)*.5))}}let d=a(n,"root_grass",bx);return d.userData.points=l.length,d}function $2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>so[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let l=Aa(1,Ds(0,(Hs(n.getX(r)-so[0],n.getZ(r)-so[2])-.5)/.6));o.setW(r,Aa(1,Ds(0,(s-a)/(.13+.07*l))))}o.needsUpdate=!0}var K2=e=>[[8826192,13886588],[8102990,11850088]].map(([t,n])=>[new Ie(t).multiplyScalar(1+.5*e),new Ie(n).multiplyScalar(1+.7*e)]),Tx=K2(1),kx=K2(.12),{min:j2,max:vl,sin:Rx,cos:_x,sqrt:Ax,PI:Lx}=Math,La={f:[-3.1,3.2],r:[-3.2,2.6]};function Hx(e,t,n){let{things:o,feet:r,edge:s}=a0(e,t),a=j2(1,vl(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*j2(1,vl(0,(s+.3)/.55)))*(r<0?.55:1)}function X2(e,t,n=!1){let{rand:o,blade:r,sown:s}=Ls(7841,!0),a=n?12500:24e3;for(let l=0;l<a;l++){let d=Qe.x+La.f[0]+(La.f[1]-La.f[0])*o(),u=Qe.z+La.r[0]+(La.r[1]-La.r[0])*o(),p=2*Lx*o(),f=o(),h=o(),c=o(),m=o(),x=e(d,u),v=x==null?0:Hx(d,u,x);if(!v||m>1.1-4*vl(0,a0(d,u).edge))continue;let T=v*(.065+.065*h);r(d,x-.006,u,_x(p),Rx(p),T,(.004+.0036*h)*(n?1.6:1),T*(.22+.55*c),(a0(d,u).edge<-.24+.16*m?Tx:kx)[f>.45?0:1],.3*Ax(T))}return s(t,"camp_grass")}var Y2=`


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
`;var Dx=zo.has("house"),Z2={front:4.24,rear:4.28};function Q2(e,t,n,o,r,s,a){let l=u=>new t.Color(...u.map(p=>p/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:ta.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Qo.rect,uHwOpenSpan:Qo.span,uHwOpenNo:Qo.no,uHwOpenKind:Qo.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+_i+Ti+_a+b2+aa+Y2+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${S2}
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
        float eaveEdge=mix(mix(${Z2.rear},${Z2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Bx={z:.958,top:4.55},Cx={z:.99,top:4.538};function J2({v:e,tri:t,grain:n}){let o=rr[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,l=(h,c,m,x,v)=>{t(h,c,m,v),t(h,m,x,v)};function d(h,c,m,x,v,T,b,w,g,S,y=!1){let i=E=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,R])=>{let D=k*v/2,B=R*T/2,L=h(c+D,m+B,x+E);return L.uv=y?[B+m,D+c+E,.8]:[D+c,B+m+E,.8],L}),M=i(0),z=i(b);n(E=>E.uv),l(...z,w),l(...M.slice().reverse(),g);for(let E=0;E<4;E++){let k=(E+1)%4;l(M[E],M[k],z[k],z[E],E===2?S:g)}n(null)}function u(h,c){let m=-6.91+.558*c,x=4.218,v=.683*c,T=(M,z=0)=>{let E=.043-z;return[h(m-E,x+z,M),h(m+E,x+z,M),h(m+E,x+.144,M),h(m-E,x+.144,M)]},b=T(.01),w=T(.244),g=T(.25,.005);for(let M of[0,1,3]){let z=(M+1)%4;n(E=>[E.z+v,(M?E.y:E.x)+.59*v,.8]),l(b[M],b[z],w[z],w[M],a),l(w[M],w[z],g[z],g[M],s)}let S=.33*Math.sin(c*2.64);n(M=>{let z=M.x-r-m,E=z/.038+S;return[v+1.6*z,.37*v+.87*(M.y-x)-.016*E*E,.9]});let y=g[0],i=g[3];for(let M=1;M<=4;M++){let z=g[0].clone().lerp(g[1],M/4),E=g[3].clone().lerp(g[2],M/4);l(y,z,E,i,s),y=z,i=E}n(null)}function p(){let h=(c,m,x)=>e(r+c,m,o.hinge[1]+x);for(let c=0;c<23;c++)u(h,c);f(e,Bx)}function f(h,{z:c,top:m}){let x=-5.355,v=0;for(;x<8.285;){let T=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),b=m+.006*Math.sin(v*1.73),w=.004*Math.sin(v*3.1+.6);d(h,x+T/2,(b+m-.08)/2,c-.03+w,T+.001,b-m+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=T,v++}d(h,1.465,m-.041,c-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>f((h,c,m)=>e(2.93-h,c,-7.025-m),Cx)}}function em(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Vn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ha={v:.508,height:.056,run:.42};function tm(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let l=0;l<o.count;l+=3){let d=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=d.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&n.getY(p)>.74&&n.getY(p)<.775);d.forEach(p=>(u?r:s).add(p))}let a=0;for(let l of r)if(!s.has(l)){let d=t.getX(l),u=t.getY(l),p=t.getZ(l),f=u+.8167*Math.abs(p+3.5125)-8.057,h=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(l,p*Ha.run,Ha.v+Ha.height*Math.min(1,Math.max(0,h>.9?.5+f*3.2:h*.5))),a++}return{count:a,shared:r.size-a}}function om(e){let{position:t,uv:n}=e.attributes,o=e.index,r=h=>{let c=t.getX(h),m=t.getY(h),x=t.getZ(h);return(c<Vn.x[0]||c>Vn.x[1])&&m>Vn.y[0]&&m<Vn.y[1]&&x>Vn.z[0]&&x<Vn.z[1]},s=h=>t.getX(h)>7.89&&t.getY(h)>.004&&t.getY(h)<.09&&t.getZ(h)>-5.85&&t.getZ(h)<-4.57,a=h=>t.getX(h)>7.88&&t.getX(h)<7.915&&t.getZ(h)>.705&&t.getZ(h)<.74&&t.getY(h)>3.9&&t.getY(h)<4.74,l=new Set,d=new Set,u=0,p=0;for(let h=0;h<o.count;h+=3){let c=[o.getX(h),o.getX(h+1),o.getX(h+2)];if(c.every(s)){for(let x=1;x<3;x++)o.setX(h+x,c[0]);u++}if(c.every(a)){for(let x=1;x<3;x++)o.setX(h+x,c[0]);p++}let m=c.every(r)?l:d;c.forEach(x=>m.add(x))}let f=0;for(let h of l)if(!d.has(h)){let c=t.getX(h),m=t.getY(h),x=t.getZ(h);n.setXY(h,(c+x)*Ha.run,Ha.v+Ha.height*(m-Vn.y[0])/(Vn.y[1]-Vn.y[0])),f++}return{count:f,shared:l.size-f,planks:u,ribbons:p}}function nm(e,t,n,o=[],r=!1){let s=(b,w,g)=>new e.Vector3(b,w,g),a=[],l=[],d=[],u=null;function p(b,w,g,S){let y=new e.Color(S);for(let i of[b,w,g])a.push(i.x,i.y,i.z),l.push(y.r,y.g,y.b),u?d.push(...u(i)):d.push(0,0,0)}function f(b,w,g,S){let y=w.clone().sub(b).normalize(),i=y.clone().cross(Math.abs(y.z)<.9?s(0,0,1):s(0,1,0)).normalize(),M=y.clone().cross(i),z=E=>i.clone().multiplyScalar(g*Math.cos(E*Math.PI/3)).addScaledVector(M,g*Math.sin(E*Math.PI/3));for(let E=0;E<6;E++){let k=z(E),R=z(E+1),D=b.clone().add(k),B=w.clone().add(k),L=b.clone().add(R),_=w.clone().add(R);p(D,L,B,S),p(L,_,B,S),p(w,B,_,S)}}function h(b){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(a,3)),w.setAttribute("color",new e.Float32BufferAttribute(l,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=y=>{y.uniforms.uTimber=sr(),y.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),y.fragmentShader=ir+`varying vec3 vMill;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let S=new e.Mesh(w,g);return S.name=b,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let c=b=>{let w=b.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},m=0;function x(b,w,g,{door:S,pair:y,wall:i,underEave:M,sunk:z=0}){let E=w/2,k=g/2,R=S?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function B(H,C,P,G,K,j,oe,J=D){let ee=K/2,ae=Math.min(.011,ee*.42),te=[[-ee,j],[-ee,oe-ae],[-ee+ae,oe],[ee-ae,oe],[ee,oe-ae],[ee,j]],ne=++m*.381;function X(W){return te.map(([I,N])=>{let O=H?b(C+I,P+W,N):b(C+W,P+I,N);return O.boardUV=[W+ne,I+N*.46+ne*.37,1],O})}let U=X((H?-1:1)*G/2),q=X((H?1:-1)*G/2);u=W=>W.boardUV;for(let W=0;W<5;W++)p(U[W],U[W+1],q[W],J[W]),p(q[W],U[W+1],q[W+1],J[W]),W>0&&W<5&&(p(U[0],U[W],U[W+1],6047541),p(q[0],q[W],q[W+1],7559744));u=null}let L=[3615524,7821113,5325358,8874305,4272676],_=E+(S?.006:-.025),A=2*(_+R);for(let H of[-1,1]){let C=H*(_+R/2);B(!0,C,0,g,R,-.028,.053-z),B(!0,H*(_+.008),0,g,.016,.049,.067,L);for(let P of[k-.072,.082-k])f(b(C,P,.05),b(C,P,.058),.007,5193004)}if(M)i==="front"?(B(!1,0,k+.028,A,.056,-.026,.065),m+=2,B(!1,0,k+.064,A+.056,.022,.008,.094,L)):(m+=3,B(!1,0,k+.069,A+.104,.022,.008,.118,L));else{if(B(!1,0,k+.031,A,.062,-.026,.064),B(!1,0,k+.069,A+.044,.018,-.019,.077,L),B(!1,0,k+.095,A+.106,.034,-.025,S?.16:.108),y&&B(!0,0,0,g,.082,-.012,.063),S||y)return;B(!1,0,k+.117,A+.119,.013,.008,.116,L)}for(let H of[-k*.685,k*.67]){let C=_-.011;f(b(C,H-.042,.071),b(C,H+.042,.071),.012,5784622),f(b(C,H+.028,.071),b(C,H+.043,.071),.013,12095838)}if(i==="front"){B(!1,0,-k-.026,A,.055,-.026,.053);return}B(!1,0,-k-.063,A-.071,.072,-.032,.054,L),B(!1,0,-k-.015,A+.102,.049,-.036,.157),B(!1,0,-k-.047,A+.067,.017,.021,.135,L);for(let H of[-1,1]){let C=H*(E-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=oe=>P.map(([J,ee])=>b(C+oe*.025,J-k,ee)),K=G(-1),j=G(1);for(let oe=1;oe<K.length;oe++)p(K[oe-1],j[oe-1],K[oe],5323305),p(j[oe],j[oe-1],K[oe],6769974),oe>1&&(p(K[0],K[oe-1],K[oe],5654063),p(j[0],j[oe-1],j[oe],8480330))}}let v=J2({v:s,tri:p,grain:b=>{u=b}}),T={};for(let b of[...o].sort((w,g)=>c(w).localeCompare(c(g)))){let D=function(L,_,A,H,C){let P=A*.5,G=[[-H,-.003],[-H,C-.005],[-H*.65,C],[H*.65,C],[H,C-.005],[H,-.003]],K=G.map(([J,ee])=>L?R(_+J,-P,ee):R(-P,_+J,ee)),j=G.map(([J,ee])=>L?R(_+J,P,ee):R(P,_+J,ee)),oe=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let J=0;J<5;J++)p(K[J],K[J+1],j[J],oe[J]),p(j[J],K[J+1],j[J+1],oe[J])},w=c(b),g=T[w]??={start:a.length/3,count:0};if(!g.count&&r&&w!=="gable"){w==="front"?v.porch():v.rear();let L=rr[w==="front"?0:1];x((_,A,H)=>s((L.x[0]+L.x[1])/2+L.side*_,(L.y[0]+L.y[1])/2+A,L.hinge[1]+L.side*H),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:w==="rear"?.035:0})}let S=b.geometry.boundingBox,y=S.getCenter(s()),i=S.getSize(s()),M=i.z>i.x,z=M?s(Math.sign(y.x-1.47),0,0):s(0,0,Math.sign(y.z+3.52)),E=s(0,1,0).cross(z),k=Math.max(i.x,i.z),R=(L,_,A)=>y.clone().addScaledVector(E,L).addScaledVector(z,A).setY(y.y+_);f(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),f(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),D(!0,0,.94*i.y,.016*k,.026),D(!1,0,.91*k,.009*i.y,.02);for(let L of[-1,1])D(!0,L*.452*k,.94*i.y,.012*k,.022),D(!1,L*.462*i.y,.92*k,.008*i.y,.023);w==="rear"&&y.y<2.4&&y.x>3?y.x<4.666&&x((L,_,A)=>R(L-k*.5,_,A),2*k,i.y,{pair:!0}):x(R,k,i.y,{wall:w,underEave:!M&&y.y>2.4}),g.count=a.length/3-g.start}a.length&&(h("window_beads").userData.sashRanges=T)}var{sin:Jo,cos:Nr,PI:wn,min:Da,max:v0,hypot:rm}=Math,xl=2*wn,im=100,cm=200,Px={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Je=Px,gl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},lm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function fm(e,t){let[n,o]=lm(t),r=(u,p,f)=>[t.x[0]+u,t.y[0]+p,t.hinge[1]+t.side*f],s=[],a=e.count;e.shift=u=>{let p=r(...u);return s.push(p),p};function l(u,p){let f=e.index.length,h=r(...u);p();let c=0;for(let m=f;m<e.index.length;m+=3){let[x,v,T]=[0,1,2].map(b=>s[e.index[m+b]-a].map((w,g)=>w-h[g]));c+=x[0]*(v[1]*T[2]-v[2]*T[1])+x[1]*(v[2]*T[0]-v[0]*T[2])+x[2]*(v[0]*T[1]-v[1]*T[0])}if(c<0)for(let m=f;m<e.index.length;m+=3){let x=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=x}}function d(u,[p,f],h,c,{r:m=.005,id:x=1,kind:v=Je.wood,edges:T=[v,v],rows:b=4,dip:w=0,ends:g=!0}={}){let S=(h[0]+h[1])/2,y=(h[1]-h[0])/2,i=(p+f)/2,M=(B,L)=>w&&L>S?w*v0(0,1-((B-i)/(.4*(f-p)))**2)**2:0,z=(B,L,_)=>{let A=L-M(B,L);return u==="y"?[L,B,_]:[B,A,_]},E=m>0,k=E?[[[h[0]+m,c[1]],[h[1]-m,c[1]],v],[[h[1]-m,c[1]],[h[1],c[1]-m],Je.arris],[[h[1],c[1]-m],[h[1],c[0]+m],T[1]],[[h[1],c[0]+m],[h[1]-m,c[0]],Je.arris],[[h[1]-m,c[0]],[h[0]+m,c[0]],v],[[h[0]+m,c[0]],[h[0],c[0]+m],Je.arris],[[h[0],c[0]+m],[h[0],c[1]-m],T[0]],[[h[0],c[1]-m],[h[0]+m,c[1]],Je.arris]]:[[[h[0],c[1]],[h[1],c[1]],v],[[h[1],c[1]],[h[1],c[0]],T[1]],[[h[1],c[0]],[h[0],c[0]],v],[[h[0],c[0]],[h[0],c[1]],T[0]]],R=([B,L])=>[Da(h[1]-m,v0(h[0]+m,B)),Da(c[1]-m,v0(c[0]+m,L))],D=E?[[p,p+m,1,0],[p+m,f-m,b],[f-m,f,1,1]]:[[p,f,b]];e.id=x,l(z(i,S,(c[0]+c[1])/2),()=>{for(let[B,L,_]of k)for(let[A,H,C,P]of D)e.net(C,1,(G,K)=>{let j=[B[0]+(L[0]-B[0])*G,B[1]+(L[1]-B[1])*G],oe=A+(H-A)*K;(P===0&&K===0||P===1&&K===1)&&(j=R(j)),e.put(z(oe,...j),oe-i,j[0]-S,P===void 0?_:Je.arris)});if(g)for(let B of[p,f])e.net(1,1,(L,_)=>e.put(z(B,h[0]+m+L*2*(y-m),c[0]+m+_*(c[1]-c[0]-2*m)),L*2*y,_*(c[1]-c[0]),Je.end));if(g){let B=e.index.length;for(let L=B-6;L<B;L+=3){let _=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=_}}})}return{W:n,H:o,at:r,solid:l,stock:d}}function am(e,t,n){let{a:o,y:r,w:s,tall:a}=e,l=s+n;if(!a)return Array.from({length:t+1},(p,f)=>[o+l*Nr(f/t*xl),r+l*Jo(f/t*xl)]);let d=Array.from({length:t-5},(p,f)=>[o+l*Nr(f/(t-6)*wn),r+.04+l*Jo(f/(t-6)*wn)]),u=r-a-n;return[...d,d.at(-1),[o-l,u],[o-l,u],[o+l,u],[o+l,u],d[0]]}function Fx(e,t,n){let o=gl[t.id],{W:r,H:s,solid:a,stock:l}=fm(e,t),d=-hc,u=0;o.planks.forEach((v,T)=>{let b=T===o.planks.length-1,w=b?r:u+v,g=.0011*Jo(T*2.4+1);l("y",[.004,s],[u,w],[d-g,g],{r:n?.0058:0,id:T+1,edges:[T?Je.dark:Je.wood,b?Je.wood:Je.dark],rows:4}),u=w});for(let[v,T]of o.straps.entries()){l("a",[.046,r-.046],[T-o.ledge,T+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+v,rows:4});let b=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=n?b:b.filter((g,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+v,a([.11,T,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(w.length-1,1,(S,y,i,M)=>{let[z,E]=w[M],k=Da(.0042,E*.45),R=.0062-.0016*z/.23,D=n?[[-E,-.002],[-E+k,R],[0,R+(z>.176?.0036:.0012)],[E-k,R],[E,-.002]][g+i]:[i?E:-E,.005];e.put([z,T+D[0],D[1]],z,D[0],Je.iron)})}),a([0,T,0],()=>e.turned([0,T,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Je.iron,n?8:5)),n)for(let g of[.046,.118])a([g,T,.004],()=>e.turned([g,T,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Je.iron,7));if(n)for(let g=0;g<5;g++){let S=.105+g*(r-.21)/4;a([S,T,d-.029],()=>e.turned([S,T,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Je.iron,6))}}let{light:p}=o,f=n?p.tall?30:28:14;for(let[v,T]of[[.001,1],[d-.001,-1]]){e.id=30+T;let b=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,g=b.map(([M])=>am(p,f,M));a([p.a,p.y,v],()=>e.net(b.length-1,g[0].length-1,(M,z,E,k)=>{E||(w=k?w+rm(b[k][0]-b[k-1][0],b[k][1]-b[k-1][1]):0),e.put([...g[k][E],v+T*b[k][1]],M*(p.tall?1.05:.75),w,Je.turned)}));let S=am(p,f,.001),y=v+T*.003;a([p.a,p.y,v-T*.02],()=>{let M=e.put([p.a,p.y,y],0,0,Je.pane),z=S.map(([E,k])=>e.put([E,k,y],E-p.a,k-p.y,Je.pane));for(let E=1;E<z.length;E++)e.index.push(M,z[E-1],z[E])});let i=(M,z,E)=>l(M,z,[E-.0055,E+.0055],T>0?[y-.002,y+.0105]:[y-.0105,y+.002],{r:n?.003:0,id:40,kind:Je.turned,rows:1,ends:!1});p.tall?(i("y",[p.y-p.tall,p.y+.04+p.w],p.a),i("a",[p.a-p.w,p.a+p.w],p.y+.012)):(i("y",[p.y-p.w,p.y+p.w],p.a),i("a",[p.a-p.w,p.a+p.w],p.y))}let[h,c]=o.hand;for(let[v,T]of[[.001,1],[d-.001,-1]]){e.id=50;let b=(w,g)=>1+(g<.45?(o.ring?.115:.05)*Nr((o.ring?4:6)*w):0);if(a([h,c,v],()=>e.turned([h,c,v],[0,0,T],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Je.iron,n?20:8,b)),n){let w=c-.118;a([h,w,v],()=>e.turned([h,w,v],[0,0,T],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Je.iron,18,g=>1/rm(Nr(g)/.62,Jo(g)/1.25)*1)),a([h,w,v],()=>e.turned([h,w+.006,v+T*.0046],[0,0,T],[[0,.0058],[2e-4,0]],Je.dark,10)),a([h,w,v],()=>e.net(1,1,(g,S)=>e.put([h+(g-.5)*(.004+.004*(1-S)),w-.013+S*.018,v+T*.0048],0,0,Je.dark)))}if(e.id=50+im,a([h,c,v+T*.019],()=>e.turned([h,c,v+T*.019],[0,0,T],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Je.iron,n?12:6)),o.ring){let g=n?20:10,S=Array.from({length:g+1},(y,i)=>{let M=i/g*xl+wn/2;return[h+.046*Nr(M),c-.046+.006+.046*Jo(M),v+T*(.03-.012*(1-Jo(M)))]});a([h,c-.046,v+T*.03],()=>e.cord(S,y=>.0056+.0026*Jo(wn*y)**4,Je.iron,n?6:4,null,[0,0,1]))}else{let w=n?15:6,g=Array.from({length:w+1},(S,y)=>{let i=y/w,M=v0(0,i-.8)/.2;return[h-.15*Da(i/.8,1)-.013*Jo(M*wn*.9),c+.01*Jo(i*wn)-.005*i-.016*(1-Nr(M*wn*.9)),v+T*(.034+.01*Jo(Da(1,i*2.2)*wn/2))]});a([h-.07,c,v+T*.04],()=>e.cord(g,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*Jo(wn*Da(1,S/.8))**2,Je.iron,n?8:5,S=>1+.16*Nr(2*S),[0,0,1]))}}let m=d-.003,x=c+.064;if(l("a",[r-.315,r-.031],[x-.0085,x+.0085],[m-.0085,m],{r:n?.0022:0,id:60+cm,kind:Je.iron,rows:2}),e.id=61,n){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Je.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,Je.iron,6,null,[1,0,0]))}}function Wx(e,t,n){let o=gl[t.id],{W:r,solid:s,stock:a}=fm(e,t),l=-hc,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Je.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[l-.036,l-.004],{r:.001,id:71,kind:Je.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[l-.03,l-.003],{r:.002,id:71,kind:Je.iron,rows:1}),s([r-.038,d,l-.016],()=>e.cord([[r-.036,d-.014,l-.016],[r-.043,d-.008,l-.016],[r-.046,d+.006,l-.016]],p=>.0045-.0015*p,Je.iron,5,null,[0,0,1])));let u=xc[t.id];e.shift=p=>p,eu(e,u,t.side,n)}function um(e,t,n){let o=ea();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,l=new be(a.slice(0,r),1),d=new be(a.slice(r),1);return s.setIndex(l),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:l,far:null,on:"near",fine:[{error:n,index:d}]}}}var Nx=e=>um(e,Fx,.006),Ox=e=>um(e,Wx,.006),Ix=`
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

`;function sm(e,t,n,o){let r=gl[e.id],[s,a]=lm(e),l=xc[e.id],d=(c,m,x,v)=>({value:new _t(c,m,x,v)}),u=new zt({name:n?"door "+e.id+" still":e.paint}),p={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Be(s,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Be(...r.straps)},uDoorPale:{value:new Z(...r.pale)},uDoorDeep:{value:new Z(...r.deep)},uDoorLamp:{value:new Z(l.x,l.y,l.z)},uDoorMoves:o};u.onBeforeCompile=c=>{Object.assign(c.uniforms,p),c.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${im}.?0.:own<${cm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),c.fragmentShader=aa+Ix+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let f=u.onBeforeCompile,h=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(c,m)=>{f(c,m),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>h()+"-doors",u}function dm(e,t,n,o){let r={value:new Z},s=Nx(t),a=Ox(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=sm(t,n,!1,r);let l=new Ae(a.geometry,sm(t,n,!0,r));l.name="IQ_door_"+t.id;for(let[d,u]of[[e,s.lod],[l,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,o.add(l),[e,l]}var{sin:Bs,cos:x0,PI:yl,max:mm,sqrt:qx}=Math,Cs=2*yl;function pm(e){let t=[],n=e()*Cs,o=(s,a,l)=>{let d=qx(1-a*a);t.push([d*x0(s),a,d*Bs(s),l])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*Cs,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*Cs,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)o(e()*Cs,.05+.8*e(),.9+.06*e());return t}function Gx(e,t,n,o,r=9){let s=0,a=0,l=0;for(let[d,u,p,f]of e){let h=mm(0,(d*t+u*n+p*o)/f);s+=h**r,h>a?(l=a,a=h):h>l&&(l=h)}return[s**(-1/r),mm(0,1-(a-l)/a/.1)]}var hm=-.42;function vm(e,t,n,o,r,s){let a=(u,p,f)=>{let h=x0(p)*x0(u),c=Bs(p),m=x0(p)*Bs(u),[x,v]=Gx(e,h,c,m),T=1+.012*Bs(9*h+5*c+e[0][3]*40)*Bs(7*m-8*c+e[1][3]*50);r(h*x*T,c*x*T,m*x*T,v,f)};for(let u=0;u<n;u++)for(let p=0;p<t;p++)a((p+u%2*.5)/t*Cs,hm+(yl/2-hm)*u/n,u);a(0,yl/2,n);for(let u=0;u+1<n;u++)for(let p=0;p<t;p++){let f=(p+1)%t,h=o+u*t;u%2?s.push(h+p,h+t+p,h+t+f,h+p,h+t+f,h+f):s.push(h+p,h+t+p,h+f,h+f,h+t+p,h+t+f)}let l=o+(n-1)*t,d=o+n*t;for(let u=0;u<t;u++)s.push(l+u,d,l+(u+1)%t)}var xm=`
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
`;var{sin:wl,cos:bl,PI:Vx,hypot:Ps,abs:Sl}=Math,Ba=2*Vx,bo=[10,-1],Ca={near:620,far:1e3,last:88,big:96},ym=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],gm=9;function Ux(e,t){if(ym.some(([r,s,a])=>Ps(e-r,t-s)<a))return 0;let n=e-wt.centre[0],o=t-wt.centre[1];return Sl(n*wt.axis[0]+o*wt.axis[1])<3.4&&Sl(o*wt.axis[0]-n*wt.axis[1])<.95?0:1}function wm(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let M=Math.imul(s^s>>>15,1|s);return M=M+Math.imul(M^M>>>7,61|M)^M,((M^M>>>14)>>>0)/4294967296},l=[],d=[],u=[],p=[],f=[],h=[],c=(M,z)=>{let E=e(M,z);return E??null},m=0,x=0;function v(M,z,E,k,R=.72,D=!1,B=!1){let L=c(M,z),_=a()*.3,A=.62+.28*a(),H=.56+.34*a(),C=(m*.618034+.21)%1,P=pm(a);if(L===null||L<t-.34||L>t+.3||n(M,z,E)||!B&&!Ux(M,z)||h.some(([te,ne,X])=>Ps(M-te,z-ne)<R*(E+X)))return!1;if(h.push([M,z,E]),D)return m++,!0;let G=E>.115,K=E>.06,j=G?o?20:34:K?o?12:22:o?8:12,oe=G?o?8:13:K?o?5:8:o?3:5,J=bl(k),ee=wl(k),ae=l.length/3;return vm(P,j,oe,ae,(te,ne,X,U)=>{let q=E*te,W=E*A*X,I=M+J*q-ee*W,N=z+ee*q+J*W,O=L-(B?.28:.1)*E+E*H*(ne+_*te*.5);l.push(I,O,N),d.push(E),u.push(C,U),p.push(O-(c(I,N)??L))},f),m++,G&&x++,!0}let T=M=>{let z=bl(M),E=wl(M),k=12,R=12;for(;R<60;){let D=c(bo[0]+z*R,bo[1]+E*R);if(D===null||D<t)break;k=R,R+=.4}if(R>=60)return null;for(let D=0;D<9;D++){let B=(k+R)/2,L=c(bo[0]+z*B,bo[1]+E*B);L!==null&&L>=t?k=B:R=B}return[bo[0]+z*k,bo[1]+E*k]},b=r?[-1,1].map(M=>Math.atan2(r.z+M*3.1-bo[1],r.x+1.4-bo[0])):[],w=M=>b.slice(0,2).some(z=>Sl(Math.atan2(wl(M-z),bl(M-z)))<.26);for(let M=0;M<gm;M++){let z=(M+.5+.62*(a()-.5))/gm*Ba;(!r||!w(z))&&b.push(z)}for(let M of b){let z=T(M),E=T(M+.015);if(!z||!E)continue;let k=Ps(E[0]-z[0],E[1]-z[1])||1,R=[(E[0]-z[0])/k,(E[1]-z[1])/k],D=[R[1],-R[0]],B=Math.atan2(R[1],R[0]),L=(H,C)=>[z[0]+R[0]*H+D[0]*C,z[1]+R[1]*H+D[1]*C],_=.135+.055*a(),A=a()<.5?-1:1;if(v(...L(0,.1+.22*a()),_,B+.8*(a()-.5))){v(...L(A*_*(1.1+.3*a()),.04+.22*a()),_*(.62+.22*a()),B+1.4*(a()-.5)),v(...L(-A*_*(1.05+.4*a()),.2+.22*a()),_*(.4+.2*a()),a()*Ba),a()<.75&&v(...L(A*_*(1.9+.8*a()),.1+.4*a()),_*(.38+.22*a()),a()*Ba),a()<.6&&v(...L(-A*_*(2.6+1.6*a()),.28+.5*a()),_*(.45+.25*a()),a()*Ba);for(let H=0;H<8;H++){let C=(a()+a()+a()-1.5)*1.5;v(...L(C,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Ba,.9,o&&H%2>0)}}}let g=(M,z)=>h.filter(([E,k])=>Ps(M-E,z-k)<4),S=(M,z)=>g(M,z).length<13&&g(M,z).every(([E,k])=>g(E,k).length<14);for(let[M,z]of ym){let E=Math.atan2(z-bo[1],M-bo[0]);for(let k=0;k<6;k++){let R=k%3?1:-1,D=R*(.75+1.7*a()*a()),B=T(E+D/20),L=.026+.03*a(),_=-.16+.46*a(),A=a()*Ba;if(B){let H=Ps(B[0]-bo[0],B[1]-bo[1]),C=B[0]+(B[0]-bo[0])/H*_,P=B[1]+(B[1]-bo[1])/H*_;S(C,P)&&v(C,P,L,A,1.1,o&&k%2>0,!0)}}}let y=new je;for(let[M,z,E]of[["position",l,3],["girth",d,1],["worn",u,2],["foot",p,1]])y.setAttribute(M,new $e(z,E));y.setIndex(f),y.computeVertexNormals();let i=new Ae(y,new zt);return i.name="shore_stones",i.userData.stones=m,i.userData.boulders=x,i.userData.lain=h,$x(i.material,t),i}function $x(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ca.far/Ca.last).toFixed(2)}, ${(Ca.far/Ca.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ca.near}., ${Ca.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Xf+xm+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Fs(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),l=[],d=(u,p)=>{for(let{bytes:f,size:h}of o)for(let c=0,m=u*h,x=p*h;c<h;c++)if(f[m+c]!==f[x+c])return!1;return!0};for(let u=0;u<n;u++){let p=2166136261;for(let{bytes:h,size:c}of o)for(let m=u*c,x=m+c;m<x;m++)p=Math.imul(p^h[m],16777619);let f=(p^p>>>15)&s;for(;r[f]>=0&&!d(u,l[r[f]]);)f=f+1&s;r[f]<0&&(r[f]=l.length,l.push(u)),a[u]=r[f]}if(l.length>n*.9)return e;for(let[u,p]of t){let f=new p.array.constructor(l.length*p.itemSize);l.forEach((h,c)=>f.set(p.array.subarray(h*p.itemSize,(h+1)*p.itemSize),c*p.itemSize)),e.setAttribute(u,new be(f,p.itemSize,p.normalized))}return e.setIndex(new be(a,1)),e}function Ml(e,t){let n=new je;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((l,d)=>a.set(r.array.subarray(l*s,(l+3)*s),d*3*s)),n.setAttribute(o,new be(a,s,r.normalized))}return n}function bm(e,t,n,o){let r=new Ae(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Sm({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Z;l(),r&&d(),Fs(e.geometry);function l(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),p=u.attributes.position,f=[],h=-1e9,c=1e9;for(let T=0;T<p.count;T+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(p,T+g).applyMatrix4(s),zc.old(a.x,a.y,a.z))))continue;let b=0,w=0;for(let g=0;g<3;g++)a.fromBufferAttribute(p,T+g).applyMatrix4(s),b+=a.x/3,w+=a.z/3;if(!(b>1.3&&b<3.16&&w>.62&&w<1.56)){f.push(T);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(p,T+g).applyMatrix4(e.matrixWorld),h=Math.max(h,a.y),c=Math.min(c,a.y)}if(h<=-1e8)return;e.geometry.dispose(),e.geometry=Ml(u,f),c-=.23;let m=h-c,x=v2(n.w,m,n.d);x.applyMatrix4(new _e().makeBasis(n.x,new Z(0,1,0),n.z).setPosition(n.at.x,c+m/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),x2(v),bm(e,x,v,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,p=u.attributes.position,f=[],h=[];for(let v=0;v<p.count;v+=3){let T=0,b=0,w=0,g=1e9;for(let y=0;y<3;y++)a.fromBufferAttribute(p,v+y).applyMatrix4(s),T+=a.x/3,b+=a.y/3,w+=a.z/3,g=Math.min(g,a.y);(T>r.x[0]-.08&&T<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&g>r.y[0]-.025&&b>r.y[0]+.01?h:f).push(v)}if(!h.length)return;let c=Ml(u,f),m=Ml(u,h);for(let v of[c,m])v.computeBoundingSphere(),v.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=c;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Ie(...r.tint)),x.name=e.material.name+"_frame",bm(e,m,x,"IQ_rear_door_frame"),Fs(m)}}function Mm(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let w=0;w<o.count;w++){let g=[o.getX(w),o.getY(w),o.getZ(w)],S=g.map(y=>Math.round(y*1e4)).join();r.has(S)||(r.set(S,s.length),s.push(g)),a[w]=r.get(S)}let l=s.length,d=(w,g)=>w<g?w*l+g:g*l+w,u=new Map;for(let w=0;w<n.count;w+=3)for(let g=0;g<3;g++){let S=a[n.getX(w+g)],y=a[n.getX(w+(g+1)%3)];S!==y&&u.set(d(S,y),(u.get(d(S,y))||0)+1)}let p=[...u].filter(([,w])=>w===1).map(([w])=>[Math.floor(w/l),w%l]),f=[...new Set(p.flat())],h=new Map;for(let[w,g]of p){let S=s[w],y=s[g].map((z,E)=>z-S[E]),i=Math.hypot(...y);if(i<2*.004)continue;let M=[];for(let z of f){let E=[s[z][0]-S[0],s[z][1]-S[1],s[z][2]-S[2]],k=(E[0]*y[0]+E[1]*y[1]+E[2]*y[2])/i/i;k*i<.004||(1-k)*i<.004||Math.hypot(E[0]-k*y[0],E[1]-k*y[1],E[2]-k*y[2])<.001&&M.push(z)}M.length&&h.set(d(w,g),M)}if(!h.size)return 0;let c=[],m=[...a],x=[],v=w=>s[m[w]],T=w=>{for(let g=0;g<3;g++){let S=w[g],y=w[(g+1)%3],i=w[(g+2)%3],M=v(S),z=v(y),E=h.get(d(m[S],m[y]))||h.get(w.cut?.[g]);if(!E)continue;let k=z.map((G,K)=>G-M[K]),R=k[0]**2+k[1]**2+k[2]**2,D=G=>((s[G][0]-M[0])*k[0]+(s[G][1]-M[1])*k[1]+(s[G][2]-M[2])*k[2])/R,B=E.map(G=>[D(G),G]).filter(([G])=>G>1e-4&&G<1-1e-4).sort((G,K)=>G[0]-K[0]);if(!B.length)continue;let[L,_]=B[B.length>>1],A=o.count+c.length,H=w.cut?.[g]??d(m[S],m[y]);c.push([S,y,L]),m.push(_);let C=[S,A,i],P=[A,y,i];C.cut=[H,void 0,w.cut?.[(g+2)%3]],P.cut=[H,w.cut?.[(g+1)%3],void 0],T(C),T(P);return}x.push(w[0],w[1],w[2])};for(let w=0;w<n.count;w+=3)T([n.getX(w),n.getX(w+1),n.getX(w+2)]);let b=o.count+c.length;for(let[w,g]of Object.entries(e.attributes)){let S=g.itemSize,y=new t(new g.array.constructor(b*S),S,g.normalized);for(let i=0;i<o.count;i++)for(let M=0;M<S;M++)y.setComponent(i,M,g.getComponent(i,M));c.forEach(([i,M,z],E)=>{let k=o.count+E;for(let R=0;R<S;R++)y.setComponent(k,R,w==="position"?s[m[k]][R]:y.getComponent(i,R)*(1-z)+y.getComponent(M,R)*z)}),e.setAttribute(w,y)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(x),1)),c.length}function Em(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(p,f)=>f),s=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<n.count;p++){let f=[n.getX(p),n.getY(p),n.getZ(p)].map(h=>Math.round(h*1e3)).join();o.has(f)?r[s(p)]=s(o.get(f)):o.set(f,p)}for(let p=0;p<t.count;p+=3){let f=s(t.getX(p));r[s(t.getX(p+1))]=f,r[s(t.getX(p+2))]=f}let a=new Map;for(let p=0;p<t.count;p+=3){let f=s(t.getX(p)),h=a.get(f)||a.set(f,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(f);h.n++;for(let c=0;c<3;c++){let m=t.getX(p+c);[n.getX(m),n.getY(m),n.getZ(m)].forEach((x,v)=>{h.lo[v]=Math.min(h.lo[v],x),h.hi[v]=Math.max(h.hi[v],x)})}}let l=p=>{let f=a.get(p),[h,c,m]=f.hi.map((x,v)=>x-f.lo[v]);return f.n<=24&&h<.4&&m<.4&&h>.1&&m>.1&&c>4},d=[];for(let p=0;p<t.count;p+=3)l(s(t.getX(p)))||d.push(t.getX(p),t.getX(p+1),t.getX(p+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var zm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var El={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var g0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Or={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var y0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Tm=[],km=e=>{Tm.push(e)},jt=e=>{for(let t of Tm)t(e);y0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Qx={opening:!1};function Rm(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(l),removeEventListener("message",d),o(r)},l=setTimeout(()=>{s||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,Qx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),jt({type:"hello",glb:e,build:t,bytes:n})})}function _m(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new Z),s=new Uint8Array(32),a=new Z,l=new be(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));if(x<0||x>31)return null;o.getY(m)<.99&&(r[x].add(a.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(m=>m!==8))return null;let d=new Z(.006,0,.06),u=new Float32Array(32),p=new Z,f=0,h=0,c=0;for(let m=0;m<r.length;m++){let x=Math.max(0,(m-2)/29),v=4*x*(1-x);r[m].multiplyScalar(1/s[m]).addScaledVector(d,$o.smoothstep(x,.9,1)),m&&(a.subVectors(r[m],r[m-1]),u[m]=u[m-1]+a.length(),a.normalize(),p.addScaledVector(a,x-h),f+=a.y*(v-c)),h=x,c=v}if(Math.abs(f)<.01)return null;for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));l.setXYZ(m,Math.max(0,(x-2)/29),u[x],o.getY(m))}return t.setAttribute("cord",l),{eye:r[2],sag:p.divideScalar(f),tie:d}}var Am=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Lm=`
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
`;var{sin:Pa,cos:w0,PI:Ws,abs:Wo,min:Kt,max:kt,hypot:Ns,floor:Tl,sign:Jx}=Math,it=(e,t,n)=>new Z(e,t,n),Hm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},eg=1,tg=2,Dm=3,og=4,Bm=5,ng=6,Cm=7,Pm=8,Fm=9,Wm=10,rg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],ag={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Fa=e=>e<=0?0:e>=12?13:e+.5,sg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Nm=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Is=(e,t)=>{if(e<0){let o=Is(0,t),r=Is(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Is(12,t),r=Is(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=ag[e?1:-1][t];return[o[0],.0175,o[1]]}let n=rg[Wo(e-6)][t];return[sg[e],n[0],n[1]]},ig=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Is(o-1,t))),en=(e,t)=>{let n=Kt(12.99999,kt(0,t*13)),o=Kt(11,kt(0,n<1.5?0:Tl(n-.5))),r=Fa(o),s=Fa(o+1),a=s-r,l=(n-r)/a,d=ig[e],u=(p,f)=>{let h=p?Fa(p)-Fa(p-1):1.5,c=p<12?Fa(p+1)-Fa(p):1.5,m=(d[p+1][f]-d[p][f])/h,x=(d[p+2][f]-d[p+1][f])/c;return(m*c+x*h)/(h+c)};return[0,1,2].map(p=>{let f=d[o+1][p],h=d[o+2][p],c=u(o,p)*a,m=u(o+1,p)*a,x=l*l,v=x*l;return(2*v-3*x+1)*f+(v-2*x+l)*c+(3*x-2*v)*h+(v-x)*m})},cg=(e,t)=>e<0?en(0,t).map((n,o)=>2*n-en(1,t)[o]):e>6?en(6,t).map((n,o)=>2*n-en(5,t)[o]):en(e,t),Un=(e,t)=>{let n=Kt(5,Tl(t)),o=t-n,r=[-1,0,1,2].map(s=>cg(n+s,e));return[0,1,2].map(s=>Nm(r[0][s],r[1][s],r[2][s],r[3][s],o))},qs=(e,t)=>{let o=Un(kt(0,e-.004),t),r=Un(Kt(1,e+.004),t),s=Un(e,kt(0,t-.05)),a=Un(e,Kt(6,t+.05)),l=it(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return it(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(l).normalize().multiplyScalar(-1)},zl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;en(4,r)[0]<e?t=r:n=r}return(t+n)/2},Ir=.027,b0=(e,t,n=Ir)=>{let o=Un(e,t),r=qs(e,t);return it(o[0]-r.x*n,o[2]-r.y*n,kt(.004,o[1]-r.z*n))},Os=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;en(6,r)[0]<e?t=r:n=r}return en(6,(t+n)/2)},So={x:.48,w:.05,y:.058,t:.0175};function Om(e=!1){let{put:t,index:n,mesh:o}=na(it(1,1,1),e,900),[r,s]=Hm.c,[a,l]=Hm.axis,d=(b,w)=>w?it(b.x*a-b.z*l,b.y,b.x*l+b.z*a):it(r+b.x*a-b.z*l,.02+b.y,s+b.x*l+b.z*a),u=(b,w,g,S,y)=>y?n.push(b,g,w,b,S,g):n.push(b,w,g,b,g,S),p=(b,w)=>b*20+w,f=(b,w,g=0)=>{let S=kt(0,Kt(1,(Os(kt(-1.2,Kt(1.2,b)))[2]-w)/.2)),y=w<So.y-.01?.3*kt(0,1-kt(0,Wo(Wo(b)-So.x)-So.w)/.07):0,i=.26*kt(0,Kt(1,(Wo(b)-.8)/.25));return kt(.25,1-.38*S-y-i*(.4+.6*S))},h=e?26:46,c=.0062;for(let b of[1,-1])for(let w=0;w<6;w++)for(let g of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],y=[],i=g?[...S.map(M=>[M,-Ir-c*.8*(1-M),0]),[1,-Ir-c*.8,1]]:[[0,-.001,1],[0,c-.0014,1],...S.map(M=>[M+(M?0:.02),c*(1-M),0])];for(let[M,z,E]of i){let k=[];for(let R=0;R<=h;R++){let D=R/h,B=D,L=Kt(6,w+M),_=Un(B,L),A=qs(B,L),H=Kt(1,Kt(B,1-B)*14),C=g?z:z*H,P=it(_[0]+A.x*C,_[2]+A.y*C,kt(g?.003:0,_[1]+A.z*C)),G=it(0,1,0).addScaledVector(A,-A.y).normalize(),K=g?E?G.clone():A.clone().multiplyScalar(-1):E?G.clone().multiplyScalar(-1).addScaledVector(A,.35):A.clone();K.normalize(),P.z*=b,K.z*=b;let j=_[0],oe=(M-.5)*2,J=Ns(...en(w+1,B).map((ee,ae)=>ee-en(w,B)[ae]))/2;k.push(t(d(P),d(K,1),[j,oe*J,E?1:0,p(g?tg:eg,w+(b<0?6:0))],[J,1,1.2,g?f(j,_[2])*(E?.62:1):E?.5:1]))}y.push(k)}for(let M=0;M+1<y.length;M++){if(!g&&M===1)continue;let z=g&&M===y.length-2?b>0:b>0!=!!g;for(let E=0;E<h;E++)u(y[M][E],y[M+1][E],y[M+1][E+1],y[M][E+1],z)}}function m(b,w,g,S,y,{r:i=.004,caps:M=[1,1],shade:z=()=>1,h:E=null}={}){let k=e?1:2,R=4*(k+1),D=[],B=[];for(let P=0;P<=w;P++)B.push(g(P/w));let L=0,_=B.map(([P,G],K)=>{let j=B[kt(0,K-1)][0],oe=B[Kt(w,K+1)][0],J=oe.clone().sub(j).normalize(),ee=G.clone().addScaledVector(J,-G.dot(J)).normalize();return[P,J,ee,J.clone().cross(ee)]}),A=B.reduce((P,G,K)=>P+(K?G[0].distanceTo(B[K-1][0]):0),0),H=(P,G)=>{let[K,j,oe,J]=_[P],[ee,ae]=E?E(P/w):[S,y],te=[],ne=Kt(i,ee*.8,ae*.8),X=G?ne*.45:0;for(let U=0;U<4;U++)for(let q=0;q<=k;q++){let W=(U+q/k)*Ws/2,I=[1,-1,-1,1][U],N=[1,1,-1,-1][U],O=w0(W),F=Pa(W),Y=I*(ee-ne-X)+O*ne,Q=N*(ae-ne-X)+F*ne,se=K.clone().addScaledVector(oe,Y).addScaledVector(J,Q),ie=oe.clone().multiplyScalar(O).addScaledVector(J,F).addScaledVector(j,G*.8).normalize();te.push(t(d(se),d(ie,1),[L-A/2,Y,Q,b],[ee,ae,A/2,z(se,ie)]))}return te},C=Kt(.0035,A/w*.3);for(let P=0;P<=w;P++)if(P&&(L+=B[P][0].distanceTo(B[P-1][0])),P===0&&M[0])D.push(H(0,-1)),_[0][0]=_[0][0].clone().addScaledVector(_[0][1],C),D.push(H(0,0));else if(P===w&&M[1]){let G=_[w][0].clone();_[w][0]=G.clone().addScaledVector(_[w][1],-C),D.push(H(w,0)),_[w][0]=G,D.push(H(w,1))}else D.push(H(P,0));for(let P=0;P+1<D.length;P++)for(let G=0;G<R;G++)u(D[P][G],D[P][(G+1)%R],D[P+1][(G+1)%R],D[P+1][G]);for(let P of[0,1])if(M[P]){let G=D[P?D.length-1:0],[K,j]=_[P?w:0],oe=j.clone().multiplyScalar(P?1:-1),J=t(d(K),d(oe,1),[(P?1:-1)*A/2,0,0,b],[S,y,A/2,z(K,oe)]);for(let ee=0;ee<R;ee++)P?n.push(J,G[ee],G[(ee+1)%R]):n.push(J,G[(ee+1)%R],G[ee])}}let x=it(0,0,1),v=it(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],w=b.length-1,g=i=>{let M=Kt(w-1e-6,i*w),z=Tl(M),E=M-z,k=D=>b[kt(0,Kt(w,D))];return[0,1].map(D=>Nm(k(z-1)[D],k(z)[D],k(z+1)[D],k(z+2)[D],E))},S=i=>.026+.012*kt(0,Kt(1,(Wo(i)-.8)/.3)),y=i=>{let M=g(kt(0,i-.01)),z=g(Kt(1,i+.01)),E=Ns(z[0]-M[0],z[1]-M[1]);return[-(z[1]-M[1])/E,(z[0]-M[0])/E]};m(p(Cm,0),e?40:70,i=>{let M=g(i),z=y(i),E=S(M[0]);return[it(M[0]+z[0]*E,M[1]+z[1]*E,0),x]},.0175,.03,{r:.006,h:i=>[.0175+.002*kt(0,Wo(i-.5)*2-.93)/.07,S(g(i)[0])]});for(let i of[1,-1])m(p(Cm,i>0?1:2),9,M=>{let z=i>0?1:0,E=M*5.9+.05,k=Un(z,E);return[it(k[0]-i*(.04-.006*M),k[2]+.012*(1-M),0),x]},.023,.016,{r:.004,shade:M=>f(M.x,M.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,w)=>{let g=zl(b);m(p(Dm,w),e?18:30,S=>{let y=S*2-1,i=Wo(y)*5.88,M=b0(g,i,Ir+.0085);if(i<.9){let z=b0(g,.9,Ir+.0085);M.y=kt(M.y,z.y)}return M.z*=Jx(y)||1,Wo(y)<.02&&(M.z=0),[M,it(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>f(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,w],g)=>{let S=y=>-.0585+.078*y*y+.002*Pa(g*2.1);m(p(og,g),e?6:12,y=>{let i=(y*2-1)*w;return[it(i+.008*Pa(g*3),S(i),b*(1-.1*(i/w)**2)),x]},.048,.0065,{r:.0035,shade:(y,i)=>f(y.x,y.y+.03)*(i.y<-.3?.5:1)*(1-.22*kt(0,(Wo(y.z)-.2)/.06))})});for(let b of[1,-1])m(p(Dm,b>0?10:11),e?10:18,w=>{let g=(w*2-1)*.74,S=zl(g),y=3,i=6;for(let z=0;z<18;z++){let E=(y+i)/2;Un(S,E)[2]<.029?y=E:i=E}let M=b0(S,y,Ir+.021);return M.y=.029,M.z*=b,[M,v]},.0125,.0065,{r:.003,shade:w=>f(w.x,w.y)});for(let b of[1,-1]){let w=zl(b*So.x),g=4,S=6;for(let i=0;i<18;i++){let M=(g+S)/2;Un(w,M)[2]<So.y?g=M:S=M}let y=b0(w,g,Ir+.004).z;m(p(Pm,b>0?1:0),12,i=>[it(b*So.x,So.y+.003*w0((i-.5)*Ws),(i*2-1)*y),it(1,0,0)],So.w,So.t,{r:.006,shade:(i,M)=>(M.y<-.3?.42:1)*(1-.34*kt(0,(Wo(i.z)-.28)/.13))});for(let i of[1,-1]){let M=Os(b*So.x);m(p(Pm,2+(b>0?2:0)+(i>0?1:0)),6,z=>{let E=z*Ws/2,k=M[2]-So.y-.012;return[it(b*So.x,So.y+So.t+.004+k*(1-w0(E))*.92,i*(y-.004-.07*(1-Pa(E))+.01*z)),it(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*Pa(z*Ws)],shade:()=>.86})}}for(let b of[1,-1]){let w=(g,S,y)=>{let i=g,M=en(6,i),z=qs(i,5.9),E=Ns(z.x,z.z)||1,k=it(z.x/E,0,z.z/E);return it(M[0]+k.x*S,M[2]+y,kt(.012,M[1]+k.z*S)*b)};m(p(Bm,b>0?0:1),e?30:54,g=>{let S=qs(g,5.9),y=Ns(S.x,S.z)||1;return[w(g,-.0145,.0275),it(S.x/y,.12,b*S.z/y)]},.0295,.0265,{r:.007,shade:(g,S)=>{let y=S.z*b<-.3;return S.y<-.4?.5:y?.74:1}}),m(p(ng,b>0?0:1),e?30:54,g=>{let S=qs(g,5.8),y=Ns(S.x,S.z)||1;return[w(g,.0065,-.0165),it(0,1,0).addScaledVector(it(S.x/y,0,b*S.z/y),-.12)]},.0125,.0085,{r:.006,shade:(g,S)=>S.y<-.4?.72:1})}for(let[b,w,g]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,y=e?4:8,i=E=>kt(.003,Os(b*E)[1]-.03),M=(E,k)=>Os(b*E)[2]+.03+.008*(1-k*k),z=[];for(let E=0;E<=S;E++){let k=w+(g-w)*E/S,R=[];for(let D=0;D<=y;D++){let B=D/y*2-1,L=E===0?.035*(1-B*B):.035*(1-B*B)*(1-E/S)**2;R.push(t(d(it(b*(k+L),M(k,B),B*i(k))),d(it(0,1,.06*B).normalize(),1),[b*(k+L),B*i(k),0,p(Fm,b>0?0:1)],[i(k),1,1.3,1-.3*kt(0,Wo(B)-.72)/.28]))}z.push(R)}for(let E=0;E<S;E++)for(let k=0;k<y;k++)u(z[E][k],z[E][k+1],z[E+1][k+1],z[E+1][k],b<0);m(p(Fm,b>0?2:3),e?6:12,E=>{let k=E*2-1;return[it(b*(w+.035*(1-k*k)),M(w,k)-.01,k*(i(w)+.006)),v]},.0125,.007,{r:.004,shade:(E,k)=>k.y<-.3?.5:.95})}for(let b of[1,-1]){let g=Os(.15),S=g[2]+.054,y=b*(g[1]-.016);m(p(Bm,b>0?2:3),4,M=>[it(.15+(M-.5)*.17,S+.0045,y),x],.023,.0085,{r:.005});let i=M=>{let z=(M-.5)*1.36*Ws;return it(.15+.024*Pa(z)*(1+.1*Wo(M-.5)*2),S+.052-.03*w0(z),y)};m(p(Wm,0),e?9:16,M=>[i(M),x],.0052,.0046,{r:.0044}),m(p(Wm,1),2,M=>[it(.15,S+.008+.016*M,y),x],.0064,.0064,{r:.006})}return o()}var Im=`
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
`;var ct={c:{value:new Z(0,.02,0)},axis:{value:new Be(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function qm(e,t={value:.02}){ct.level=t,e.then(n=>{ct.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let l=a[0]-s[0],d=a[1]-s[1],u=l*l+d*d;u>o&&(o=u,r=[l,d])}ct.axis.value.set(r[0],r[1]).normalize(),ct.ready=!0}).catch(()=>{})}var Wa=e=>2*Math.PI/e;function Gm(e,t=ct.level.value){ct.heave.value=t-.02+.02*Math.sin(e*Wa(4.3))+.008*Math.sin(e*Wa(3.1)+1.3),ct.roll.value=.021*Math.sin(e*Wa(4.7)+.7)+.009*Math.sin(e*Wa(3.3)),ct.pitch.value=.012*Math.sin(e*Wa(3.9)+2)+.005*Math.sin(e*Wa(5)+.4)}function Vm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&_m(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:ct.c,uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=ct.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Am:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(n?"":ra+Im)+a.fragmentShader.replace("#include <opaque_fragment>",(o?Lm:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:$n,cos:S0,PI:lg,abs:Gs,min:Um,max:$m}=Math,bn=(e,t,n)=>new Z(e,t,n),kl=lg*2,Kn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Sn={t:.335,w:.083,y:[.118,.283]},jn={t:.372,w:.078,y:[.34,.418]},wr={r:.086,top:.876,foot:-1.25},qr={r:.097,top:.868,tie:.735},Rl={s:.092,t:.052,foot:-1.15},Ao={s:.128,w:.04,y:[.04,.116],t:.7},jm=200,_l=150,Al=100,fg=()=>{let e=[],[t,n]=Kn.s,o=29,r=t,s=Array.from({length:o},(d,u)=>.15+.062*cr(u+3)),a=Array.from({length:o-1},(d,u)=>.007+.01*cr(u+71)),l=(n-t-a.reduce((d,u)=>d+u,0))/s.reduce((d,u)=>d+u,0);return s.forEach((d,u)=>{e.push({s:r+d*l/2,w:d*l/2,k:u}),r+=d*l+(a[u]||0)}),e};function Km(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=na(bn(1,1,1),e,jm),[a,l]=wt.centre,[d,u]=wt.axis,p=bn(d,0,u),f=bn(-u,0,d),h=bn(0,1,0),c=(w,g,S)=>bn(a+d*w-u*g,S,l+u*w+d*g),m=1;for(let w of[-1,1])t(m++,c(Kn.s[0]+.035,w*Sn.t,(Sn.y[0]+Sn.y[1])/2),c(Kn.s[1]-.04,w*Sn.t,(Sn.y[0]+Sn.y[1])/2),h,(Sn.y[1]-Sn.y[0])/2,Sn.w,{rows:14,r:.012,dark:(g,S)=>g>.02?.62:S*w>0?.8:.92});m=10;for(let{s:w,w:g,k:S}of fg()){let y=z=>cr(S*7+z)-.5,i=Kn.top-Kn.thick/2+.004*y(1),M=Kn.t;t(m++,c(w+.006*y(2),-M+.02*y(3),i+.003*y(4)),c(w-.006*y(2),M+.02*y(5),i-.003*y(4)),p,g,Kn.thick/2,{rows:9,r:.009,dark:(z,E,k,R)=>Gs(k)>M-.014?.5:(Gs(R)>.5?.5:1)*(E>0?.55:1)*(1-.3*$m(0,Um(1,(Gs(k)-.25)/.05)))})}m=50;for(let w of[-1,1]){let g=w<0?.42:-.36,S=(jn.y[0]+jn.y[1])/2;for(let[y,i]of[[Kn.s[0]-.012,g-.004],[g+.004,Kn.s[1]+.012]]){let M=cr(m*3)-.5;t(m++,c(y,w*jn.t+.006*M,S),c(i,w*jn.t-.006*M,S+.003*M),f,jn.w,(jn.y[1]-jn.y[0])/2,{rows:16,r:.013,dark:(E,k)=>k>.01?.66:1});let z=Math.round((i-y)/.85);for(let E=0;E<z;E++)n(c(y+(i-y)*(E+.5)/z+.05*(cr(m*5+E)-.5),w*jn.t,jn.y[1]-6e-4),h,m*9+E-450)}}m=60;for(let w of[-1,1])for(let g of[-1,1])t(m++,c(w*wt.end[0],g*wt.end[1],Rl.foot),c(w*wt.end[0],g*wt.end[1],Sn.y[0]+.004),p,Rl.s,Rl.t,{rows:6,r:.012,dark:(S,y,i)=>i>.52?.62:1});for(let w of[-1,1])t(m++,c(w*Ao.s,-Ao.t-.012*w,(Ao.y[0]+Ao.y[1])/2),c(w*Ao.s,Ao.t-.01*w,(Ao.y[0]+Ao.y[1])/2),p,Ao.w,(Ao.y[1]-Ao.y[0])/2,{rows:9,r:.01,dark:(g,S,y)=>Gs(y)<.44?.52:1});let x=60;for(let w of[-1,1])for(let g of[-1,1])n(c(w*(Ao.s+Ao.w-4e-4),g*wt.middle,.078),p.clone().multiplyScalar(w),x++);m=Al;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((w,g)=>t(m++,c(0,w*wt.middle,wr.foot),c(v[g][0],w*wt.middle+v[g][1],wr.top-.02*g),p,wr.r,wr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,y,i)=>{let M=(wr.foot+wr.top)/2+i;return M<.42&&M>.1&&y*w<0?.74:1}}));let[T,b]=wt.mooring;t(m++,c(T,b,wr.foot),c(T-.004,b+.006,qr.top),p,qr.r,qr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(w,g,S)=>{let y=(wr.foot+qr.top)/2+S;return Gs(y-qr.tie+.03)<.075?.66:1}});{let g=e?40:76,S=e?5:8,y=qr.r*.985+.0135*.82,i=2.62,M=Math.atan2(.48-b,2.645-T),z=[],E=0,k=null,R=null;for(let L=0;L<=g;L++){let _=L/g,A=M-_*i*kl,H=bn(T+S0(A)*(y+.004*$n(_*40)),b+$n(A)*(y+.004*$n(_*40)),qr.tie-.003-_*i*.0135*1.92+.004*$n(A*2+1));z.push(H)}{let L=z[g],_=M-i*kl,A=bn(S0(_),$n(_),0),H=bn($n(_),-S0(_),0);for(let C=1;C<=10;C++){let P=C/10;z.push(L.clone().addScaledVector(A,.016*$n(P*2.4)).addScaledVector(H,.04*$n(P*1.6)).add(bn(0,0,-.19*P*(.45+.55*P))))}}let D=[];z.forEach((L,_)=>{let A=c(L.x,L.y,L.z),H=z[Um(_+1,z.length-1)],C=z[$m(_-1,0)],P=c(H.x,H.y,H.z).sub(c(C.x,C.y,C.z)).normalize(),G=bn(0,0,0);R=(R||h.clone()).addScaledVector(P,-(R||h).dot(P)).normalize(),G.crossVectors(P,R),k&&(E+=A.distanceTo(k)),k=A;let K=_===z.length-1,j=_>z.length-3?1.22:1;for(let oe=0;oe<S;oe++){let J=oe/S*kl,ee=R.clone().multiplyScalar(S0(J)).addScaledVector(G,$n(J));D.push(o(A.clone().addScaledVector(ee,.0135*(K?.55:j)),ee,[E,J,0,_l],[.0135,.0135,1,_<g?.86:1]))}});for(let L=0;L+1<z.length;L++)for(let _=0;_<S;_++){let A=D[L*S+_],H=D[L*S+(_+1)%S],C=D[(L+1)*S+_],P=D[(L+1)*S+(_+1)%S];r.push(A,H,C,H,P,C)}let B=(z.length-1)*S;for(let L=1;L+1<S;L++)r.push(D[B],D[B+L+1],D[B+L])}return s()}var ug=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${jm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${_l-.5}&&id<${_l+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Al-.5}&&id<${Al+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Xm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Lf+ra+ug+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function Ym(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,l=.31,d=a+l,u=0;for(let p=0;p<o.count;p++){let f=o.getY(p)*s[5]+s[13];if(f>d||f<a-.002)continue;let h=o.getX(p)*s[0]+o.getZ(p)*s[8]+s[12],c=o.getX(p)*s[2]+o.getZ(p)*s[10]+s[14],m=a-t(h,c)+.045;if(!(m<=0||m>.61)){if(o.setY(p,o.getY(p)-m*(d-f)/(l*s[5])),r){let x=r.getX(p),v=r.getY(p)/(1+m/l),T=r.getZ(p),b=1/Math.max(1e-4,Math.sqrt(x*x+v*v+T*T));r.setXYZ(p,x*b,v*b,T*b)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Zm(e,t,n,o,r,s){let a=e.position,l=e._root3q,d=o.elements,u=a.array,p=l.array;if(!(u instanceof Int16Array&&a.normalized&&p instanceof Int16Array))return()=>null;let f=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,h=a.offset||0,c=n.x/32767,m=n.y/32767,x=n.z/32767,v=d[0]/32767,T=d[5]/32767,b=d[10]/32767,w=r<=2.04?[2.04]:[1,4,8];function g(S,y,i,M,z,E,k){for(let R=S;R<y;R++){let D=t[R],B=t[R+1];if(D===B)continue;let L=p[D*4+3]*(8/32767);if(!L)continue;let _=d[12]+p[D*4]*v,A=d[13]+p[D*4+1]*T,H=d[14]+p[D*4+2]*b,C=(p[4*D]+32768>>11)*32+(p[4*D+2]+32768>>11),P=i[C];if(!P){P=new Float64Array(2+w.length*4);for(let te=0;te<P.length;te+=2)P[te]=1/0,P[te+1]=-1/0;i[C]=P,P.number=M.push(P)-1}k[R-S]=P.number,z[0]=Math.min(z[0],_),z[2]=Math.min(z[2],H),E[0]=Math.max(E[0],_),E[2]=Math.max(E[2],H);let G=0,K=0,j=0,oe=0,J=0,ee=0;for(let te=D*f+h,ne=B*f+h;te<ne;te+=f){let X=u[te],U=u[te+2];G=Math.min(G,X),K=Math.max(K,X),j=Math.min(j,U),oe=Math.max(oe,U);let q=u[te+1];J=Math.min(J,q),ee=Math.max(ee,q)}let ae=m*Math.min(1,L);P[0]=Math.min(P[0],A+J*ae),P[1]=Math.max(P[1],A+ee*ae);for(let te=0;te<w.length;te++){let ne=Math.min(L,w[te]),X=2+te*4;P[X]=Math.min(P[X],_+G*c*ne),P[X+1]=Math.max(P[X+1],_+K*c*ne),P[X+2]=Math.min(P[X+2],H+j*x*ne),P[X+3]=Math.max(P[X+3],H+oe*x*ne)}}}return(S,y)=>{let i=[],M=w.map(()=>[]),z=[1/0,0,1/0],E=[-1/0,0,-1/0],k=new Uint16Array(y-S);g(S,y,[],i,z,E,k);for(let R of i)for(let D=0;D<w.length;D++){let B=new at,L=2+D*4;B.min.set(R[L]-.39,R[0]-.19,R[L+2]-.39),B.max.set(R[L+1]+.39,R[1]+.02,R[L+3]+.39),M[D].push(B)}return{min:z,max:E,groups:M,knobs:s,tileOf:k}}}var Qm={path_shale:.08,path_grass:.07,rod_fittings:.08},Vs=[],Ll=new yo;function Jm(e){return Vs.length=0,e.traverse(t=>{t.isMesh&&Qm[t.name]&&Vs.push(t)}),Vs}function dg(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Ll.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),Ll.center.distanceTo(t)-Ll.radius>Qm[e.name]*n}function eh(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,l=()=>null){let d=new _e,u=new eo,p=[],f=new _e,h=new eo,c=new Z,m=new Be,x=0,v=[];function T(M,z,E,k){let R=v[x-1]||={at:new _e().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&R.look&&R.at.equals(M)&&R.block===E&&R.bank===k&&(!E||E.solid)||(R.n++,R.at.copy(M),R.look=z,R.block=E,R.bank=k),R.n}let b=Di(new _e);function w(){for(;p.length;)p.pop().isolaOccluded=!1}function g(M,z=!1){if(s)for(let E of s.bodies)E.mesh.isolaRanges=!z&&M>0&&E.shown?.[M-1]||null;for(let E of t)E.mesh.isolaRanges=M>0&&E.runs?.[M-1]?.live?E.runs[M-1]:null}let S=e.onBeforeRender,y=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(M,z,E){S.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&E.isPerspectiveCamera&&!E.isArrayCamera;k&&u.setFromProjectionMatrix(d.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));let R=k&&n.houseHides!==!1?o(E):null,D=k&&n.bankHides!==!1?l(E):null,B=D?R?{hides:H=>D.hides(H)||R.hides(H)}:D:R,L=k&&s?a(E):null,_=T(d,k,R,D);for(let H of t){let{mesh:C,c:P,width:G}=H;if(!P.cells)continue;let K=(H.runs||=[])[x-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(K.live=!n.lodRangeOff,!K.live||!C.visible||C.isolaOccluded)continue;let j=P.cells.groups[G];(K.sight!==_||K.boxes!==j||K.culled!==C.frustumCulled||!cu(K.pass,H.pass))&&(lu(H,j,k&&C.frustumCulled?u:null,C.frustumCulled?B:null,K),K.sight=_,K.boxes=j,K.culled=C.frustumCulled,K.pass=H.pass),!K.count&&k&&C.frustumCulled&&(C.isolaOccluded=!0,p.push(C))}let A=null;if(s)for(let H of s.bodies){let{mesh:C}=H,P=H.shown||=[];k&&H.frame&&H.frame!==A&&(A=H.frame,h.setFromProjectionMatrix(f.copy(H.frame).invert().premultiply(d)),M?.getDrawingBufferSize&&n.roomLevels!==!1?(c.setFromMatrixPosition(E.matrixWorld).applyMatrix4(H.frame),c.grain=uu.px/(.5*E.projectionMatrix.elements[5]*M.getDrawingBufferSize(m).y)):c.grain=0),k&&C.userData.early&&C.visible&&C.onBeforeRender(M,z,E);let G=k&&n.bodyRuns!==!1&&C.visible&&!C.isolaOccluded?s.pass(H,x-1,H.frame?h:u,H.indoors?L:H.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,H.frame?c:null,L||R&&!R.solid?0:_):null;P[x-1]=G,G&&!G.count&&(C.isolaOccluded=!0,p.push(C))}if(k&&Vs.length&&M?.getDrawingBufferSize&&n.faint!==!1){c.setFromMatrixPosition(E.matrixWorld);let H=.5*Math.abs(E.projectionMatrix.elements[5])*(M.getRenderTarget()?.height||M.getDrawingBufferSize(m).y);for(let C of Vs)C.visible&&!C.isolaOccluded&&dg(C,c,H)&&(C.isolaOccluded=!0,p.push(C))}if(R?.solid)for(let{mesh:H,drift:C}of r())H.visible&&!H.isolaOccluded&&H.geometry.boundingBox&&R.hides(b.local(H,C))&&(H.isolaOccluded=!0,p.push(H));g(x,!0)},e.onAfterShadows=function(){w(),g(x),y&&y.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{w(),x=0,g(0)}}var Us=-3.52,th=.812,M0=.28,mg=.015,{abs:hg,floor:oh,max:pg,min:nh,round:rh}=Math;function vg(e){let t=ht.x[0]+.12,n=ht.x[1]-.12,o=nh(Us-ht.z[0],ht.z[1]-Us)-.12,r=rh((n-t)/M0),s=rh((o-.06)/M0),a=new Z,l=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[p,f]of e)for(let h=0;h<p.count;h++){a.fromBufferAttribute(p,h).applyMatrix4(f);let c=hg(a.z-Us),m=oh((a.x-t)/M0),x=oh((c-.06)/M0),v=a.y+th*c,T=u[a.z>Us?1:0];for(let b of[m,m+1])for(let w of[x,x+1])b>=0&&b<=r&&w>=0&&w<=s&&(T[w*(r+1)+b]=nh(T[w*(r+1)+b],v))}return u.forEach((p,f)=>{let h=l.length/3,c=0;for(let m of p)m<1/0&&(c=pg(c,m));if(c)for(let m=0;m<=s;m++)for(let x=0;x<=r;x++){let v=p[m*(r+1)+x],T=.06+(o-.06)*m/s;if(l.push(t+(n-t)*x/r,(v<1/0?v:c-.25)-th*T-mg,Us+(f?T:-T)),x&&m){let b=h+m*(r+1)+x;d.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:l,index:d}}function ah(e,t,n){let o=new _e().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let p=u.material?.name,f=u.isMesh&&u.geometry.attributes.position;f&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(f.array||f.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([f,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:a}=vg(r);if(!a.length)return null;let l=new je;l.setAttribute("position",new $e(s,3)),l.setAttribute("normal",new $e(s.map((u,p)=>p%3===1?1:0),3)),l.setIndex(a);let d=new Ae(l,new zt({color:3809557,side:Ze}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var xg=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),Hl=128,lh=2400,sh=2;function gg(e,t=lh){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var yg=new _e;function ih(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?yg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,p=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,f=[];for(let h=0;h<a;h+=Hl*3){let c=new at,{min:m,max:x}=c;for(let v=h,T=Math.min(a,h+Hl*3);v<T;v++){let b=(t?t[v]:v)*d+u,w=l[b]*p,g=l[b+1]*p,S=l[b+2]*p,y=s[0]*w+s[4]*g+s[8]*S+s[12],i=s[1]*w+s[5]*g+s[9]*S+s[13],M=s[2]*w+s[6]*g+s[10]*S+s[14];y<m.x&&(m.x=y),y>x.x&&(x.x=y),i<m.y&&(m.y=i),i>x.y&&(x.y=i),M<m.z&&(m.z=M),M>x.z&&(x.z=M)}f.push(c.expandByScalar(n))}return f}function fh(){let e=[],t=new WeakSet,n=[],o={};function r(f,h=.02,c=!1){if(t.has(f)||!gg(f,c||f.userData.houseWarp?1:lh))return null;t.add(f),f.updateWorldMatrix(!0,!1);let m=f.geometry,x=new Map,v=f.matrixWorld.clone(),T=c?.isMatrix4?n.find(w=>w.equals(c))||n[n.push(c.clone())-1]:null;for(let w of new Set([m.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(g=>g.index)])){if(w===void 0||w&&!w.array)continue;let g=ih(f,w?w.array:null,h,void 0,T),S=new at;for(let y of g)S.union(y),T&&(y.room=!0,y.slack=Math.max(0,h-.02));x.set(w||o,{boxes:g,all:S,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:m.attributes.position.count})}let b={mesh:f,g:m,at:v,levels:x,runs:[],stray:h,indoors:!!c,frame:T,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Jr.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...x.values()].map(w=>w.boxes.length))};return e.push(b),b}function s(f,h=null){let c=e.find(T=>T.mesh===f),m=f.userData.lod,x=f.geometry.attributes.position;if(!c||!m||!c.at.equals(f.matrixWorld))return;let v=h?{array:h,itemSize:3,count:h.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let T of[m.near,m.far,...(m.fine||[]).map(b=>b.index)])if(T?.array&&!c.levels.has(T)){let b=ih(f,T.array,c.stray,v,c.frame),w=new at;for(let g of b)w.union(g),c.frame&&(g.room=!0,g.slack=Math.max(0,c.stray-.02));c.levels.set(T,{boxes:b,all:w,bytes:T.array.BYTES_PER_ELEMENT,count:T.count}),b.length>c.most&&(c.most=b.length,c.runs.length=0)}}}function a(f,h,{whole:c,ranges:m,boxes:x,levels:v},T){let b=e.find(S=>S.mesh===f);if(!b||!b.frame||b.own||!b.levels.has(f.geometry.index))return!1;let w=[],g=new at;for(let S=0;S<x.length;S+=6){let y=new at;y.min.fromArray(x,S),y.max.fromArray(x,S+3),y.expandByScalar(b.stray),y.room=!0,y.slack=Math.max(0,b.stray-.02),w.push(y),g.union(y)}return b.levels.set(h,{boxes:w,all:g,bytes:h.array.BYTES_PER_ELEMENT,count:c,ranges:m,levels:v,errors:T}),w.length>b.most&&(b.most=w.length,b.runs.length=0),f.geometry.setIndex(h),f.geometry.setDrawRange(0,c),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(f,h,c,m,x=null,v=0){let{mesh:T,g:b,at:w}=f,g=T.geometry===b?f.levels.get(b.index||o):null;if(!g||!T.frustumCulled||!w.equals(T.matrixWorld))return null;let{count:S}=g,y=f.runs[h]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0},i=Math.max(0,b.drawRange.start),M=Math.min(S,i+b.drawRange.count),z=x?x.grain:0;return v&&y.sight===v&&y.level===g&&y.block===m&&y.grain===z&&y.from===i&&y.upto===M?y.said:(y.sight=v,y.level=g,y.block=m,y.grain=z,y.from=i,y.upto=M,y.said=u(f,g,y,c,m,x,i,M))}function u(f,h,c,m,x,v,T,b){let{boxes:w,bytes:g}=h;if(c.count=c.drawn=0,!m.intersectsBox(h.all))return c;let S=xg(m,h.all);if(x?.apart?.(h.all)&&(x=null),f.own)return w.some(E=>(S||m.intersectsBox(E))&&!(x&&x.hides(E)))?null:l;if(h.ranges){let{ranges:E,levels:k,errors:R}=h,D=0,B=-1;for(let L=0;L<w.length;L++){let _=w[L];if(!(S||m.intersectsBox(_))||x&&x.hides(_))continue;let A=0;if(v){let P=Math.max(_.min.x-v.x,0,v.x-_.max.x),G=Math.max(_.min.y-v.y,0,v.y-_.max.y),K=Math.max(_.min.z-v.z,0,v.z-_.max.z),j=Math.sqrt(P*P+G*G+K*K)*v.grain;for(;A<R.length&&R[A]<=j;)A++}let H=E[(L*k+A)*2],C=E[(L*k+A)*2+1];C&&(H===B?c.counts[D-1]+=C:(c.starts[D]=H*g,c.counts[D++]=C),B=H+C,c.drawn+=C)}return c.count=D,c}let y=Hl*3,i=0,M=-sh-2,z=0;for(let E=Math.floor(T/y),k=Math.min(w.length,Math.ceil(b/y));E<k;E++){if(!(S||m.intersectsBox(w[E]))||x&&x.hides(w[E]))continue;let R=Math.max(T,E*y),D=Math.min(b,(E+1)*y);i&&E-M<=sh+1?c.counts[i-1]+=D-z:(c.starts[i]=R*g,c.counts[i++]=D-R),M=E,z=D}c.count=i;for(let E=0;E<i;E++)c.drawn+=c.counts[E];return c}return{add:r,boxesNow:f=>e.find(c=>c.mesh===f&&!c.frame)?.levels.get(f.geometry.index||o)?.boxes||null,has:f=>e.some(h=>h.mesh===f),levelsOf:s,graded:a,pass:d,bodies:e}}var ch={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Na(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(ch[e.name])return ch[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:E0,atan2:z0,ceil:uh,cos:Dl,floor:$s,max:js,min:wg,PI:Bl,sin:Cl,sqrt:dh}=Math,T0=(e,t)=>dh(e*e+t*t),Lo=300,Oa=.5,bg=84,br=uh(bg/Oa),Sg=.06,Mg=.1,Pl=.06,Eg=0;function mh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:l}=e,d=new Float32Array(Lo*br),u=new Float32Array(Lo),p=NaN,f=0,h=0,c=0,m=2*Bl/Lo,x=0,v=!0,T=0,b=new Float64Array(n*n).fill(-9);for(let E=0;E<n-1;E++)for(let k=0;k<n-1;k++){let R=E*n+k;b[R]=wg(l[R],l[R+1],l[R+n],l[R+n+1])}let w=new Float64Array(br),g=new Float64Array(br),S=new Int32Array(Lo);function y(E){S[E]=T;let k=n-1,R=t+Sg,D=Dl(c+E*m),B=Cl(c+E*m),L=-1/0,_=v,A=0;for(let H=0,C=E*br;H<br;H++,C++){let P=w[H],G=$s((p+D*P-o)/s-.5),K=$s((h+B*P-r)/a-.5),j=G<0||K<0||G>=k||K>=k?-9:b[K*n+G];if(j<R)L=-1/0,_=!1;else{let oe=(j-Mg-f)/g[H];oe>L&&(L=oe),_&&(A=g[H])}d[C]=L}u[E]=A}function i(E){if(!(E.y<t-.2))return!1;if(E0(E.x-p)+E0(E.y-f)+E0(E.z-h)<Pl)return!0;p=E.x,f=E.y,h=E.z,T=++Eg;let k=o+n*s,R=r+n*a;if(x=$s(T0(js(o-p,0,p-k),js(r-h,0,h-R))/Oa)*Oa,v=x<4,c=-Bl,m=2*Bl/Lo,!v){let D=z0((r+R)/2-h,(o+k)/2-p),B=Dl(D),L=Cl(D),_=0;for(let A of[o-p,k-p])for(let H of[r-h,R-h])_=js(_,E0(z0(B*H-L*A,B*A+L*H)));c=D-_,m=2*_/(Lo-1)}for(let D=0;D<br;D++)w[D]=x+(D+.5)*Oa,g[D]=x+(D+1)*Oa;return!0}function M(E){return E.bank>>1!==T&&(E.bank=T*2+(z(E)?1:0)),(E.bank&1)===1}function z({min:E,max:k}){let R=js(E.x-p,0,p-k.x),D=js(E.z-h,0,h-k.z),B=T0(R,D)-Pl,L=$s((B-x)/Oa)-2;if(L<0||L>=br)return!1;let _=(E.x+k.x)/2-p,A=(E.z+k.z)/2-h,H=z0(A,_),C=T0(k.x-E.x,k.z-E.z)/2,P=T0(_,A);if(P<2*C)return!1;let G=C/dh(P*P-C*C),K=P+C,j=(k.y-f+Pl)/B,oe=v?H-c:z0(Cl(H-c-m*Lo/2),Dl(H-c-m*Lo/2))+m*Lo/2,J=$s((oe-G)/m)-1,ee=uh((oe+G)/m)+1;if(!v&&(J<0||ee>=Lo))return!1;for(let ae=J;ae<=ee;ae++){let te=(ae%Lo+Lo)%Lo;if(S[te]!==T&&y(te),!(d[te*br+L]>j)||u[te]&&K>u[te]-1)return!1}return!0}return{from:i,hides:M}}var hh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],zg=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Tg=[7,4,9,9,4,11,4,0,11,11,0,13],k0=[hh,zg,Tg];function ph(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function vh(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let h=0;h<r;h++){let c=h*48,m=o[c];for(let v=1;v<48;v++)if(o[c+v]!==m+hh[v])return null;let x=Math.min(4095,Math.max(0,t(m)*4096|0));s[h]=x<<16|h}s.sort();for(let h=0;h<r;h++)a[h]=t(o[(s[h]&65535)*48]);let l=ph(a,n),d=l/48,u=[],p=0;for(let h of k0)u.push(p),p+=d*h.length;let f=new o.constructor(p);for(let h=0;h<d;h++){let c=o[(s[h]&65535)*48];k0.forEach((m,x)=>{for(let v=0;v<m.length;v++)f[u[x]+h*m.length+v]=c+m[v]})}return e.setIndex(new e.index.constructor(f,1)),{split:l,seeds:a,at:u}}function Fl(e,{split:t,seeds:n,at:o},r,s,a){let l=ph(n,r)/48,d=a?2:Math.min(2,Math.floor(s)),u=k0[d].length,p=d<2&&l*48===t?Math.floor(l*(s-d)):0;e.setDrawRange(o[d]+p*u,(l-p)*u+(p?p*k0[d+1].length:0))}function xh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let p=0;p<o;p++)r[p]=t(n[p*3]);let s=4096,a=new Uint32Array(s+1),l=p=>Math.min(s-1,Math.max(0,p*s|0));for(let p=0;p<o;p++)a[l(r[p])+1]++;for(let p=0;p<s;p++)a[p+1]+=a[p];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let p=0;p<o;p++){let f=a[l(r[p])]++;d[f*3]=n[p*3],d[f*3+1]=n[p*3+1],d[f*3+2]=n[p*3+2],u[f]=r[p]}return e.setIndex(new be(d,1)),u}var gh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Ia=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function yh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,l=null,d=e,u=n,p=null,f=0;function h(x,v,T=!1){let b=x.geometry.index.count;if(p=T?vh(x.geometry,v,e):null,l=p?null:xh(x.geometry,v),a=x,c(d,u),p){let w=null,g=x.geometry;x.onBeforeShadow=()=>{w={...g.drawRange},Fl(g,p,d,1,!0)},x.onAfterShadow=()=>{w&&g.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/b*100).toFixed(0)} %`)}function c(x,v,T=!1){s.uLeafKeep.value=x,s.uLeafScale.value=v,p?Fl(a.geometry,p,x,f,T):a&&a.geometry.setDrawRange(0,gh(l,x))}function m(x,v=0){if(f=r?Ia(10,17,x)+Ia(18,30,x):Ia(Math.max(10,.017*v),Math.max(18,.034*v),x)+Ia(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let T=Ia(r.from,r.to,x);d=e+(r.keep-e)*T,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:s,attach:h,update:m,main:()=>c(d,u),mirror:()=>c(Math.min(t,d*(t/e)),r?u:o,!0),keep:e}}function wh({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function s(l,d){let u=xh(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function a(l){for(let{o:d,seeds:u}of r){let p=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),f=Math.hypot(l.position.x-p.x,l.position.z-p.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Z).x;d.geometry.setDrawRange(0,gh(u,e+(t-e)*Ia(n,o,f)))}}return{attach:s,update:a}}var bh=!1;function Xn(e){bh||(bh=!0,jt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Sh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Mh(e){addEventListener("error",()=>{Sh()&&Xn("The island could not load.")}),addEventListener("unhandledrejection",()=>{Sh()&&Xn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Xn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Eh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var R0=8;function zh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:R0},()=>new _t(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new _t(1,1,-1,-1)}},a=-1e9,l=NaN,d=NaN,u=()=>{for(let f of r)f.set(0,0,-1e4,0);a=-1e9};function p(f,h){if(s.uPartNow.value=h,Math.hypot(f.x-l,f.z-d)>2.5&&u(),l=f.x,d=f.z,f.y-e(f.x,f.z)>2.6)r[0].w=0;else{if(h-a>t&&r[0].w>0&&Math.hypot(f.x-r[1].x,f.z-r[1].y)>.05){for(let m=R0-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(f.x,f.z,h,1),a=h}r[0].set(f.x,f.z,h,1)}let c=s.uPartBox.value;c.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&h-m.z<o&&(c.x=Math.min(c.x,m.x-n),c.y=Math.min(c.y,m.y-n),c.z=Math.max(c.z,m.x+n),c.w=Math.max(c.w,m.y+n))}return{uniforms:s,update:p,clear:u,on:s.uPartOn}}var _0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${R0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${R0-1}; i++) {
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
`;var Th=3,Xt=1,Nl={desk:2.2,phone:3.1},kg=(e,t="desk")=>Math.pow(Nl[t]/Math.max(e,Nl[t]),1.45),Wl=30,Rg={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},kh={desk:2300,phone:1100},_g=e=>Rg[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(kh[e]*kg(s,e))}}),A0=(e,t,n)=>{let o=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},L0=(e,t,n)=>{let o=Math.floor(e),r=Math.floor(t),s=e-o,a=t-r,l=s*s*(3-2*s),d=a*a*(3-2*a),u=(p,f,h)=>p+(f-p)*h;return u(u(A0(o,r,n),A0(o+1,r,n),l),u(A0(o,r+1,n),A0(o+1,r+1,n),l),d)};function Ag(e,t){let n=.42*L0(.23*e+.11*t,.23*t-.11*e,1)+.33*L0(.61*e-.34*t,.61*t+.34*e,2)+.25*L0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),L0(.31*e-.2*t,.31*t+.2*e,4)]}function Rh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=ts.toHalfFloat;for(let l=0,d=0;l<o;l++)for(let u=0;u<o;u++){let p=e.x+(u+.5)/o*e.z,f=e.y+(l+.5)/o*e.w,h=t(p,f);r[d++]=s(h),r[d++]=s(h>-.06?Math.max(-.5,Math.min(1,n(p,f))):-.5);let[c,m]=Ag(p,f);r[d++]=s(c),r[d++]=s(m)}let a=new nr(r,o,o,Zr,tr);return a.magFilter=a.minFilter=mn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var Lg=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Wl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Wl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${Wl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,Hg=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Dg=[],H0=[],Bg=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Cg(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:l}=e[s];if(!(a.x*(t+(a.x>0?Xt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Xt+.35:-.35))+l>0))return!1}return!0}function Pg(e,t){let n=e.image.width,o=e.image.data,r=ts.fromHalfFloat,s=c=>Math.floor((t.x+(c+.5)/n*t.z)/Xt),a=c=>Math.floor((t.y+(c+.5)/n*t.w)/Xt),l=s(0),d=a(0),u=s(n-1)-l+1,p=a(n-1)-d+1,f=new Float64Array(u*p).fill(1/0),h=new Float64Array(u*p).fill(-1/0);for(let c=0;c<n;c++)for(let m=0;m<n;m++){let x=(c*n+m)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let T=(s(m)-l)*p+a(c)-d;f[T]=Math.min(f[T],v),h[T]=Math.max(h[T],v)}return{a:l,c:d,w:u,h:p,low:f,high:h}}function Fg(e,t,n,o,r){let{a:s,c:a,w:l,h:d,low:u,high:p}=o,f=n.at(-1).to,h=0,c=Math.max(s,Math.floor((e.x-f)/Xt)),m=Math.min(s+l-1,Math.floor((e.x+f)/Xt)),x=Math.max(a,Math.floor((e.z-f)/Xt)),v=Math.min(a+d-1,Math.floor((e.z+f)/Xt));for(let T=c;T<=m;T++)for(let b=x;b<=v;b++){let w=T*Xt,g=b*Xt,S=Math.max(w-e.x,0,e.x-w-Xt),y=Math.max(g-e.z,0,e.z-g-Xt);if(S*S+y*y>f*f*1.0001)continue;let i=(T-s)*d+b-a,M=u[i],z=p[i];if(z<M)continue;let E=Math.max(M-e.y,0,e.y-z),k=Math.sqrt(S*S+E*E+y*y);if(k>=f||t&&!Cg(t,w,g,M,z))continue;let R=Dg[h]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<n.length&&!(k<n[D].to);)D++;R.x=w,R.z=g,R.d=k,R.level=D,H0[h++]=R}H0.length=h,H0.sort(Bg);for(let T=0;T<h;T++)r(H0[T]);return h}function _h(e,t,n,o){t.uTurf.value=n;let r=_g(e),s=new Bo,a=new _e,l=new eo,d=new Be;s.name="fine_turf";let u=new yt({side:Ze,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:lr+Ln+Ri+_0()+ks+W2+d0+Lg,fragmentShader:Hg,uniforms:{...t,uMost:{value:kh[e]},uReach:{value:r.at(-1).to},uFull:{value:Nl[e]},uPx:{value:.001}}});u.name="fine turf";let p=Pg(n,o),f=(b,w)=>(Math.round(b/Xt)-p.a)*p.h+Math.round(w/Xt)-p.c,h=r.map((b,w)=>{let g=new vf,S=r[w+1],y=e==="phone"?b.to+100*b.pairs+(S&&S.pairs<b.pairs?1e3*S.pairs:0):0,i=e==="phone"?1:{3:1.14,4:1.03}[b.pairs]||1,M=[],z=[],E=Math.ceil(Math.PI*((b.to/Xt+1.5)**2-Math.max(0,b.from/Xt-1)**2));for(let D=0;D<b.pairs;D++){let B=D/(b.pairs-1);M.push(B,-i,y,B,i,y),D&&(z.push(D*2-2,D*2-1,D*2),D<b.pairs-1&&z.push(D*2-1,D*2+1,D*2))}g.setAttribute("position",new $e(M,3)),g.setIndex(z);let k=new cf(new Float32Array(E*4),4,!1,b.blades);k.setUsage(yi),g.setAttribute("aSquare",k),g.instanceCount=0;let R=new Ae(g,u);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(Th),s.add(R),{m:R,g,squares:k,most:E,count:0,blades:b.blades}}),c=()=>{for(let b of h)b.m.visible=b.count>0,b.g.instanceCount=b.count*b.blades,b.count&&(b.squares.clearUpdateRanges(),b.squares.addUpdateRange(0,b.count*4),b.squares.needsUpdate=!0)},m=({x:b,z:w,level:g})=>{let S=h[g];if(S.count>=S.most)return;let y=Math.sin(b*12.9898+w*78.233)*43758.5453,i=S.squares.array,M=S.count++*4;i[M]=b,i[M+1]=w,i[M+2]=y-Math.floor(y),i[M+3]=S.blades},x=new Map,v=(b,w)=>{let g=f(b,w),S=x.get(g);return S||x.set(g,S=new at(new Z(b-.35,p.low[g]-.05,w-.35),new Z(b+Xt+.35,p.high[g]+.5,w+Xt+.35))),S},T={group:s,levels:r,material:u,on:!0,squares:0,update(b,w){if(s.visible=T.on&&b.position.y<24,!!s.visible){b.layers.enable(Th),b.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),w.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*d.y);for(let g of h)g.count=0;T.squares=Fg(b.position,l.planes,r,p,m),c()}},cut(b){if(!(!b||!s.visible)){T.squares=0;for(let w of h){let g=w.squares.array,S=0;for(let y=0;y<w.count;y++){let i=y*4;b.hides(v(g[i],g[i+1]))||(S!==y&&g.copyWithin(S*4,i,i+4),S++)}w.count=S,T.squares+=S}c()}}};return T}var Wg=e=>e!==0&&(e&1)===0,Ah=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Lh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Hh(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/s.y);return a}function Dh(e,t,n,o,r){let s=1/0,a=-1/0;for(let d=t;d<t+n;d++){let u=e.getY(d);u<s&&(s=u),u>a&&(a=u)}let l=o+s*r;return l>.03&&l<1&&(a-s)*r>.02?l+.02:0}function Bh(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let l=t;l<t+n;l++){let d=e.getY(l);d<s&&(s=d),d>a&&(a=d)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let l=t;l<t+n;l++)e.setY(l,e.getY(l)+o/r);return o}function Ch(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,l=s-6,d=s-3,u=0,p=0;for(let h=0;h<3;h++){let c=e[s+h]+e[a+h]-e[l+h]-e[d+h],m=e[a+h]-e[s+h];u+=c*c/4,p+=m*m}let f=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(u)));for(let h=0;h<3;h++){let c=(e[s+h]+e[a+h])/2,m=c+f*(c-(e[l+h]+e[d+h])/2),x=.03*(e[a+h]-e[s+h]);e[s+h]=o(m-x),e[a+h]=o(m+x)}}}var Ng=.27,Og=.23,Ol=.22;function Ph(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!Wg(t[a*4+3])){a++;continue}let l=a*3;a+=8;let d=0,u=0,p=!1,f=0,h=0,c=0,m=0,x=0,v=0;for(let S=0;S<4;S++){let y=l+S*6,i=e[y+3]-e[y],M=e[y+4]-e[y+1],z=e[y+5]-e[y+2],E=(e[y]+e[y+3])/2,k=(e[y+1]+e[y+4])/2,R=(e[y+2]+e[y+5])/2;s[S]=Math.sqrt(i*i+M*M+z*z),s[S]>u&&(u=s[S]),S&&(d+=Math.sqrt((E-m)**2+(k-x)**2+(R-v)**2),i*f+M*h+z*c<0&&(p=!0)),f=i,h=M,c=z,m=E,x=k,v=R}if(!d||!p&&u<=Ng*d&&s[3]<=Ol*1.6*u)continue;r++;let T=Math.min(1,Og*d/u),b=0,w=0,g=0;for(let S=0;S<4;S++){let y=l+S*6,i=(e[y+3]-e[y])*b+(e[y+4]-e[y+1])*w+(e[y+5]-e[y+2])*g<0?-1:1,M=i*.5*T*(S===3&&s[3]>Ol*u?Ol*u/s[3]:1);for(let z=0;z<3;z++){let E=(e[y+z]+e[y+z+3])/2,k=M*(e[y+z+3]-e[y+z]);e[y+z]=Math.round(E-k),e[y+z+3]=Math.round(E+k)}b=e[y+3]-e[y],w=e[y+4]-e[y+1],g=e[y+5]-e[y+2]}}return r}var Ig=2.823529411764706,qg=2,Gg=130,Il=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Fh(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:l,phase:d,pos:u,hf:p,col:f}=e,h=new Uint32Array(r+1),c=new Map,m=new Map;for(let S=0;S<r;S++)h[S+1]=h[S]+s[S];let x=S=>a[S]*16+s[S],v=(S,y)=>(S+512)*1024+y+512,T=S=>[l[S*3]*1,l[S*3+2]*.68];for(let S=0;S<r;S++)if(d[S]<t){let[y,i]=T(S),M=v(Math.floor(y/256),Math.floor(i/256)),z=c.get(M);z||c.set(M,z=[]),z.push(S),z=m.get(x(S)),z||m.set(x(S),z=[]),z.push(S)}let b=new Float32Array(r);for(let S=0;S<r;S++)if(d[S]<t){let y=255;for(let i=h[S];i<h[S+1];i++)y=Math.min(y,p[i*4]);b[S]=y*Ig}let w=(S,y,i)=>{let M=l[S*3+1]*.033,z=Math.floor(y/256),E=Math.floor(i/256),k=0,R=0;for(let D=z-1;D<=z+1;D++)for(let B=E-1;B<=E+1;B++)for(let L of c.get(v(D,B))||[]){if(b[L]>600)continue;let _=l[L*3]*1-y,A=l[L*3+2]*.68-i,H=1/(_*_+A*A+900);k+=H*(l[L*3+1]*.033-b[L]),R+=H}return R?M-k/R:0},g=0;for(let S=0;S<r;S++){if(d[S]<t||d[S]>=o)continue;let[y,i]=T(S),M=Il(n+S),z=Il(n+S+1540483477),E=M*6.283185307179586,k=380+380*z,R=y+k*Math.cos(E),D=i+k*Math.sin(E),B=x(S),L=-1,_=1/0,A=Math.floor(R/256),H=Math.floor(D/256),C=w(S,y,i);if(C>Gg)continue;for(let ee=0;ee<=3&&(ee-1)*256<_;ee++)for(let ae=A-ee;ae<=A+ee;ae++)for(let te=H-ee;te<=H+ee;te++)if(Math.max(Math.abs(ae-A),Math.abs(te-H))===ee)for(let ne of c.get(v(ae,te))||[]){if(x(ne)!==B)continue;let X=Math.hypot(l[ne*3]*1-R,l[ne*3+2]*.68-D)+qg*Math.abs(b[ne]-C);X<_&&(_=X,L=ne)}if(L<0){let ee=m.get(B);if(!ee)continue;L=ee[Math.floor(z*ee.length)]}let P=(Il(n+S+461845907)-.5)*.9,G=Math.cos(P),K=Math.sin(P),j=h[S]*4,oe=h[L]*4,J=s[S]*4;for(let ee=0;ee<J;ee+=4){let ae=u[oe+ee],te=u[oe+ee+2];u[j+ee]=Math.round(G*ae+K*te),u[j+ee+1]=u[oe+ee+1],u[j+ee+2]=Math.round(G*te-K*ae),p[j+ee]=p[oe+ee],f[j+ee]=f[oe+ee],f[j+ee+1]=f[oe+ee+1],f[j+ee+2]=f[oe+ee+2]}g++}return g}var Ul="ISOLA_meadow_codec",Vg=843271497,Gl=11,D0=1<<Gl,Wh=1<<23,B0=64,Vl=B0+88,Ug=0,$g=1,jg=11,Kg=12,Xg=13,Yg=14,Zg=24,qh=32,Gh=qh+128,Vh=Gh+64,Uh=Vh+48,Nh=Uh+8;var Oh=e=>e>>>1^-(e&1),Qg=255/720,$h=8192,$l=32768,Jg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function C0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function F0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function P0(e,t,n,o,r){let s=F0(e,t,n,r),a=n-.5-s*o,l=n+.5-s*o,d=a>e[t]?a:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=l,!1)}var e4=(e,t)=>e>>t&1&&e>>t+1===0;function ql(e,t,n,o,r,s,a){let l=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(e4(a,u))continue;if(!d){C0(l,0,e[(t+u)*4+o]),d=!0;continue}let p=e[(t+u)*4+o],f=F0(l,0,p,s),h=Math.round(f*r+l[0]),c=Math.round(f*r+l[1]);if(p!==h&&(p!==c||c===h)||!P0(l,0,p,r,s))return 0}return 1}function t4(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function o4(e,t,n,o){let{nb:r,cnt:s,pat:a,root:l}=n,d=0,u=0,p=0;for(let h=0;h<r;h++){let c=s[h]=e.res(Ug,8,s[h]);a[h]=e.res($g+(c<9?c:9),0,a[h]),d=l[h*3]=e.res(jg,d,l[h*3]),u=l[h*3+1]=e.res(Kg,u,l[h*3+1]),p=l[h*3+2]=e.res(Xg,p,l[h*3+2])}let f=new Uint32Array(r+1);for(let h=0;h<r;h++)f[h+1]=f[h]+s[h];Ih(e,n,o,f,!0),t&&Ih(t,n,o,f,!1)}function Ih(e,t,n,o,r){let{nb:s,cnt:a,pat:l,phase:d,pos:u,hf:p,col:f}=t,h=e.enc,c=n.w,m=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],T=v.map(E=>1/E),b=new Float64Array(24),w=new Float64Array(32),g=new Float64Array(6),S=new Float64Array(3),y=[];for(let E of Object.keys(c)){let k=new Float64Array(256);c[E].forEach((R,D)=>{R&&R.forEach((B,L)=>B.forEach((_,A)=>{k[(D*4+L)*8+A]=_}))}),y[E]=k}let i=128,M=128,z=128;for(let E=0;E<s;E++){if(d[E]<$h!==r)continue;let k=o[E],R=a[E],D=l[E],B=D===0&&R===8?0:1,L=y[D],_=m[D],A=e.res(Yg+(R<9?R:9),3,h?t4(p,k,R):0),H=e.res(Zg+B,5,h?ql(u,k,R,0,v[0],T[0],A)|ql(u,k,R,1,v[1],T[1],A)<<1|ql(u,k,R,2,v[2],T[2],A)<<2:0),C=0,P=0,G=0,K=!1;for(let J=0;J<R;J++){let ee=(k+J)*4,ae=A>>J&1,te=ae&&A>>J+1===0,ne=qh+(B*8+(J<7?J:7))*8;if(te)u[ee]=e.res(ne+6,-C,u[ee]),u[ee+2]=e.res(ne+6,-G,u[ee+2]),u[ee+1]=e.res(ne+6,-P,u[ee+1]);else{if(J===0)S[0]=0,S[1]=0,S[2]=0;else if(L){let W=b[0],I=b[1],N=b[2],O=J*32;for(let F=1;F<J;F++){let Y=w[F*4],Q=w[F*4+1],se=w[F*4+2],ie=L[O+F-1],ge=L[O+8+F-1];W+=ie*Y-ge*se,N+=ie*se+ge*Y,I+=L[O+16+F-1]*Q+L[O+24+F-1]*w[F*4+3]}S[0]=W,S[1]=I,S[2]=N}else S[0]=b[(J-1)*3],S[1]=b[(J-1)*3+1],S[2]=b[(J-1)*3+2];for(let W=0;W<3;W++){let I=ee+W;if(K&&H>>W&1){let N=v[W],O=e.res(ne+3+W,F0(g,W*2,S[W],T[W]),h?F0(g,W*2,u[I],T[W]):0),F=O*N+g[W*2],Y=O*N+g[W*2+1],Q=Math.round(F),se=Math.round(Y);if(Q===se)u[I]=Q;else{let ie=(Q+.5-F)/(Y-F),ge=ie<0?0:ie>=1?7:Math.floor(ie*8);u[I]=Q+e.res(Uh+ge,0,u[I]-Q)}}else u[I]=e.res(ne+W,Math.round(S[W]),u[I])}}let X=u[ee],U=u[ee+1],q=u[ee+2];if(b[J*3]=X,b[J*3+1]=U,b[J*3+2]=q,J){let W=X-b[0],I=q-b[2];w[J*4]=W,w[J*4+1]=U-b[1],w[J*4+2]=I,w[J*4+3]=Math.sqrt(W*W+I*I)}ae&&(C+=X,P+=U,G+=q),!te&&(K?(H&1&&P0(g,0,X,v[0],T[0]),H&2&&P0(g,2,U,v[1],T[1]),H&4&&P0(g,4,q,v[2],T[2])):(C0(g,0,X),C0(g,2,U),C0(g,4,q),K=!0))}let j=-1;for(let J=0;J<R;J++){let ee=(k+J)*4,ae=A>>J&1,te=Gh+(B*8+(J<7?J:7))*4,ne;if(ae&&j>=0)ne=e.res(te,j,p[ee]);else{let X=-1,U=-1;for(let W=J-1;W>=0;W--){let I=p[(k+W)*4];if(I>0&&I<255){X=W;break}U<0&&(U=W)}let q=X>=0?1:2;if(X<0&&(X=U),X>=0){let W=Math.round(p[(k+X)*4]+Qg*(b[J*3+1]-b[X*3+1]));W=W<0?0:W>255?255:W,ne=e.res(te+q,W,p[ee])}else ne=e.res(te+3,0,p[ee])}p[ee]=ne,ae&&j<0&&(j=ne)}let oe=k*4;for(let J=0;J<R;J++){let ee=(k+J)*4,ae=B*8+(J<7?J:7),te=Vh+ae*3,ne=_&&_[J],X,U,q;if(J===0)X=M,U=i,q=z;else if(ne){let Y=f[oe],Q=f[oe+1],se=f[oe+2],ie=ne[0],ge=ne[1],de=ne[2];U=Y+ie[J-1],X=Q+ge[J-1],q=se+de[J-1];for(let xe=1;xe<J;xe++){let Ee=oe+xe*4;U+=ie[xe-1]*(f[Ee]-Y),X+=ge[xe-1]*(f[Ee+1]-Q),q+=de[xe-1]*(f[Ee+2]-se)}}else U=f[ee-4],X=f[ee-3],q=f[ee-2];let W=e.res(te+1,Math.round(X),f[ee+1]),I=W-X,N=x[ae],O=e.res(te,Math.round(U+N[0]*I),f[ee]),F=e.res(te+2,Math.round(q+N[1]*I),f[ee+2]);f[ee]=O,f[ee+1]=W,f[ee+2]=F,J===0&&(i=O,M=W,z=F)}}}function jh(e){let t=0,n=()=>{let a=0,l=0,d;do d=e[t++],a+=(d&127)*2**l,l+=7;while(d&128);return a},o=new Uint32Array(Nh*Vl),r=new Uint8Array(Nh*D0),s=n();for(let a=0;a<s;a++){let l=n(),d=n(),u=0,p=0;for(let f=0;f<d;f++){u+=n();let h=n();o[l*Vl+u]=h|p<<16,r.fill(u,l*D0+p,l*D0+p+h),p+=h}}return{fc:o,lut:r}}var W0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&D0-1,s=this.lut[t<<Gl|r],a=this.fc[t*Vl+s];if(o=(a&65535)*(o>>>Gl)+r-(a>>>16),o<Wh){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Wh)}if(this.x=o,s<B0)return n+Oh(s);let l=s-B0,d=l>>2;return n+Oh(((4|l&3)<<d|this.raw(d))+B0-4)}};function Kh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Vg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function n4(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Xh(e,t,n,o,r,s=!1){let a=n4(n.nb,n.nv);for(let l=0;l<n.nb;l++)a.phase[l]=Jg(n.b0+l);return o4(new W0(e,o.rans,o.bits),r?new W0(e,r.rans,r.bits):null,a,t),s&&!r&&Fh(a,$h,n.b0,s===!0?65536:s),r4(a)}var Yh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function r4(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function jl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},l=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:l}}function Kl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function a4(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(Yh)){let l=r*s,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:d}),t[o]=u.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:l,stride:d,blade:u}of n)l.set(new Uint8Array(r[a]),(u?s.b0:s.v0)*d)}}}var Zh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function s4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Kh(e),a=s.segments,l=Math.min(a.length,o),d=a4(s),u=async()=>{let f=jh(Kl(s,e));for(let[h,c]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:m,b:x}=jl(s,e,t,c);d.put(h,Xh(f,s.params,c,m,x,r))}return{header:s,views:d.views}};if(!n||l<1||typeof Worker>"u")return u();let p=[];try{await new Promise((f,h)=>{let c=0,m=0,x=v=>{if(c>=a.length)return;let T=c++,{a:b,b:w}=jl(s,e,t,a[T]),g={i:T,seg:a[T],params:s.params,twins:r,a:Zh(b),b:Zh(w)};v.tables||(g.tables=Kl(s,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let T=new Worker(n,{type:"module"});T.onmessage=({data:b})=>{if(b.error){h(new Error("meadow worker: "+b.error));return}try{d.put(b.i,b.views)}catch(w){h(w);return}++m===a.length?f():x(T)},T.onerror=b=>h(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),p.push(T),x(T)}})}catch(f){return console.warn("meadow: decoding on the main thread ("+f.message+")"),u()}finally{for(let f of p)f.terminate()}return{header:s,views:d.views}}var N0=class{constructor(t,n){this.name=Ul,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Ul];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return s4(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Qh(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let d=e.getX(l);r[l+1]=r[l]+d,s[l]=Math.round(t.getX(l)*65535),(!n||s[l]<32768||s[l]===65535)&&(a+=d)}return{fileStart:r,bph:s,capacity:a}}async function Jh(e,t,n,o,r=!1){let s=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!l?.normalized||s.itemSize!==3||a.itemSize!==3||l.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||l.isInterleavedBufferAttribute||s.count!==a.count||s.count!==l.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=s.array,u=a.array,p=l.array,f=t.length-1,h=t[f],c=r||h===s.count,m=c?d:new Int16Array(3*h),x=c?u:new Uint8Array(4*h);function v(T,b){let w=3*t[T],g=4*t[T];for(let S=T;S<b;S++){let y=4*t[S+1];for(let i=4*n[S];g<y;i+=4)m[w++]=d[i],m[w++]=d[i+1],m[w++]=d[i+2],x[g++]=u[i],x[g++]=u[i+1],x[g++]=u[i+2],x[g++]=p[i]}}for(let T=0;T<f;T+=8192)T&&await o(),v(T,Math.min(T+8192,f));return{position:new be(m.subarray(0,3*h),3,!0),paint(T,b,w){let g=new sf(x.subarray(4*b,4*w),4);T.setAttribute("color",new ns(g,3,0,!0)),T.setAttribute("_height4",new ns(g,1,3,!0))}}}var Sr=e=>+(e/1048576).toFixed(1),O0="isola-visit";function ep(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function i4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let d of Object.values(s.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*ep(d))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*ep(s.index)),n+=a;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+a}),{bytes:n,by:o}}function c4(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let l=a.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let p=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=p,r.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Sr(p)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))s(u&&u.value)}});for(let a of t)s(a);return r.sort((a,l)=>l.mb-a.mb),{bytes:o,list:r}}function tp(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let p=localStorage.getItem(O0);(p==="loading"||p==="ready")&&(s="died while "+p),localStorage.setItem(O0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(O0,"left")}catch{}});let a=null,l=-1e9,d=(p=!0)=>{let f=performance.now();(p||!a||f-l>1e4)&&(a={geo:i4(n),tex:c4(n,e.extraTextures||[])},l=f);let{geo:h,tex:c}=a,m=(e.targets?e.targets():[]).map(y=>({...y,mb:Sr(y.w*y.h*y.bpp)})),x=+m.reduce((y,i)=>y+i.mb,0).toFixed(1),v=o.slice().sort((y,i)=>y-i),T=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,b=performance.memory?Sr(performance.memory.usedJSHeapSize):null,w=e.load?e.load():{},g=y=>w[y]===void 0?null:Math.round(w[y]-w.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:Sr(h.bytes),geometryBy:Object.fromEntries(Object.entries(h.by).sort((y,i)=>i[1]-y[1]).slice(0,12).map(([y,i])=>[y,Sr(i)])),texturesMB:Sr(c.bytes),textures:c.list.slice(0,12),targetsMB:x,targets:m,totalMB:+(Sr(h.bytes)+Sr(c.bytes)+x+(b||0)).toFixed(0),heapMB:b,frame:T,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let p=()=>{let f=d(!1),h=f.tier||{};u.textContent=[`${f.build}  ${h.memory?"phone tier":"desktop tier"}${h.touch?" touch":""}  dpr ${f.dpr}  ${f.canvas[0]}x${f.canvas[1]}`,`gpu  geo ${f.geometryMB} + tex ${f.texturesMB} + targets ${f.targetsMB}${f.heapMB!=null?" + heap "+f.heapMB:""} = ${f.totalMB} MB`,`frame ${f.frame?f.frame.median+" ms (p90 "+f.frame.p90+")":"-"}  programs ${f.programs}${h.applied&&h.applied.length?"  ladder "+JSON.stringify(h.applied):""}`,`load  fetch ${f.load.fetched}  parse ${f.load.parsed}  build ${f.load.visited}  ready ${f.load.ready} ms  meadow ${f.load.meadowReady} ms`,f.lastVisit?`last visit: ${f.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(o.push(p),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(O0,"ready")}catch{}},snapshot:d}}var l4=.7,op=.7,np=1.3,f4=1.5,Xl=.25,u4=[2,3];function rp({camera:e,grid:t,eye:n=1.8,pad:o=l4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(m){let v=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let T=new Z,b=new at().setFromObject(m),w={N:112,x0:b.min.x,z0:b.min.z,cw:(b.max.x-b.min.x)/112,ch:(b.max.z-b.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){T.fromBufferAttribute(v,g).applyMatrix4(m.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((T.x-w.x0)/w.cw))),i=Math.min(111,Math.max(0,Math.floor((T.z-w.z0)/w.ch)))*112+S;T.y>w.h[i]&&(w.h[i]=T.y)}for(let g=0;g<6;g++){let S=w.h.slice();for(let y=0;y<112;y++)for(let i=0;i<112;i++){let M=y*112+i;if(S[M]>-1e8)continue;let z=-1e9;for(let[E,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=i+E,D=y+k;if(R<0||D<0||R>=112||D>=112)continue;let B=S[D*112+R];B>z&&(z=B)}z>-1e8&&(w.h[M]=z)}}for(let g=0;g<12544;g++)w.h[g]<-1e8&&(w.h[g]=0);r.grid=w}function a(m,x){let v=r.grid;if(!v)return 0;let T=(m-v.x0)/v.cw-.5,b=(x-v.z0)/v.ch-.5;if(T<-1||b<-1||T>v.N||b>v.N)return 0;let w=Math.min(v.N-2,Math.max(0,Math.floor(T))),g=Math.min(v.N-2,Math.max(0,Math.floor(b))),S=Math.min(1,Math.max(0,T-w)),y=Math.min(1,Math.max(0,b-g)),i=v.h,M=v.N,z=i[g*M+w]*(1-S)+i[g*M+w+1]*S,E=i[(g+1)*M+w]*(1-S)+i[(g+1)*M+w+1]*S;return z*(1-y)+E*y}let l=new Z,d=new Z;function u(m,x,v){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let T=new Z;m.matrixWorld.decompose(new Z,new Jt,T);let b=m.geometry.boundingBox.clone();b.min.x-=x/T.x,b.max.x+=x/T.x,b.min.y-=x/T.y,b.max.y+=x/T.y,b.min.z-=x/T.z,b.max.z+=x/T.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:b,tag:v})}function p(m,x){m.updateWorldMatrix(!0,!1);let v=m.geometry.attributes.position,T=new Z,b=[],w=0,g=0,S=-1e9;for(let B=0;B<v.count;B+=Math.max(1,Math.floor(v.count/2e3)))T.fromBufferAttribute(v,B).applyMatrix4(m.matrixWorld),b.push([T.x,T.z]),w+=T.x,g+=T.z,S=Math.max(S,T.y);w/=b.length,g/=b.length;let y=0,i=0,M=0;for(let[B,L]of b)y+=(B-w)**2,i+=(B-w)*(L-g),M+=(L-g)**2;let z=.5*Math.atan2(2*i,y-M),E=Math.cos(z),k=Math.sin(z),R=1e9,D=-1e9;for(let[B,L]of b){let _=(B-w)*E+(L-g)*k;R=Math.min(R,_),D=Math.max(D,_)}r.lines.push({ax:w+E*R,az:g+k*R,bx:w+E*D,bz:g+k*D,r:x,top:S+x})}function f(m,x){let v=m.dot(x);v<0&&m.addScaledVector(x,-v)}function h(m){let x=1e9;for(let T of r.boxes)x=Math.min(x,T.bb.clampPoint(l.copy(m).applyMatrix4(T.inv),l).applyMatrix4(T.mat).distanceTo(m));for(let T of r.lines){let b=T.bx-T.ax,w=T.bz-T.az,g=Math.min(1,Math.max(0,((m.x-T.ax)*b+(m.z-T.az)*w)/(b*b+w*w||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-T.ax-g*b,m.z-T.az-g*w)-T.r),Math.max(0,m.y-T.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-v.x,m.z-v.z)-v.r),Math.max(0,m.y-v.top)))),x}function c(m){let x=e.position;for(let g of r.boxes){if(l.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let S=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],y=0;for(let i=1;i<6;i++)S[i]<S[y]&&(y=i);y===0?l.x=g.bb.min.x:y===1?l.x=g.bb.max.x:y===3?l.y=g.bb.max.y:y===4?l.z=g.bb.min.z:l.z=g.bb.max.z,x.copy(l.applyMatrix4(g.mat)),m&&(d.set(y===0?-1:y===1?1:0,y===3?1:0,y===4?-1:y===5?1:0).transformDirection(g.mat),f(m,d))}for(let g of r.lines){if(x.y>g.top)continue;let S=g.bx-g.ax,y=g.bz-g.az,i=S*S+y*y||1,M=Math.min(1,Math.max(0,((x.x-g.ax)*S+(x.z-g.az)*y)/i)),z=x.x-(g.ax+M*S),E=x.z-(g.az+M*y),k=Math.hypot(z,E);if(k<g.r){let R=g.r/Math.max(k,1e-4);x.x=g.ax+M*S+z*R,x.z=g.az+M*y+E*R,m&&k>1e-4&&f(m,d.set(z/k,0,E/k))}}let v=r.trunk;if(v&&x.y<v.top){let g=x.x-v.x,S=x.z-v.z,y=Math.hypot(g,S);if(y<v.r){let i=v.r/Math.max(y,1e-4);x.x=v.x+g*i,x.z=v.z+S*i,m&&y>1e-4&&f(m,d.set(g/y,0,S/y))}}let T=h(x);r.close=T<u4[r.close?1:0];let b=r.close?Math.min(e.near,Xl):r.was&&!r.hold?f4:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let w=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<w&&(x.y=w,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,solid:h,groundY:a,registerBox:u,registerLine:p,buildGroundGrid:s,collideCamera:c}}function ap({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:l,onHeroKey:d,groundY:u=null,locked:p=()=>!1}){let f=o,h=0,c={on:!0,vel:new Z,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let A=new Z;e.getWorldDirection(A),c.pitch=Math.asin($o.clamp(A.y,-1,1)),c.yaw=Math.atan2(-A.x,-A.z),c.roll=0,c.vel.set(0,0,0),c.lookX=c.lookY=0}let x={f:0,r:0},v=!1;function T(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,f.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let b=A=>{A.pointerId===c.dragId&&(c.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",A=>{if(!(p()||!c.on||A.button>1)&&(A.pointerType==="touch"&&T(),!c.drag)){c.drag=!0,c.dragId=A.pointerId,c.lastX=A.clientX,c.lastY=A.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(A.pointerId)}catch{}}}),addEventListener("pointermove",A=>{if(p()||!c.on||!c.drag||A.pointerId!==c.dragId)return;let H=A.pointerType==="touch"?.003:.0016,C=P=>Math.max(-150,Math.min(150,P));c.lookX-=C(A.clientX-c.lastX)*H,c.lookY-=C(A.clientY-c.lastY)*H,c.lastX=A.clientX,c.lastY=A.clientY}),addEventListener("pointerup",b),addEventListener("pointercancel",b),n.addEventListener("lostpointercapture",b),n.addEventListener("contextmenu",A=>{A.preventDefault(),c.drag&&b({pointerId:c.dragId})});let w=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function S(A){let H=A.clientX-g.cx,C=A.clientY-g.cy,P=Math.hypot(H,C),G=Math.min(P/g.R,1),K=P>0?H/P:0,j=P>0?C/P:0,oe=G<.12?0:(G-.12)/.88;x.r=K*oe,x.f=-j*oe,w.style.transform=`translate(${(K*G*g.R).toFixed(1)}px, ${(j*G*g.R).toFixed(1)}px)`}function y(A){A&&A.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",A=>{if(p()||g.id>=0)return;T();let H=r.getBoundingClientRect();g.cx=H.left+H.width/2,g.cy=H.top+H.height/2,g.id=A.pointerId,r.classList.add("live");try{r.setPointerCapture(A.pointerId)}catch{}S(A),A.preventDefault()}),r.addEventListener("pointermove",A=>{A.pointerId===g.id&&S(A)}),r.addEventListener("pointerup",y),r.addEventListener("pointercancel",y),r.addEventListener("lostpointercapture",y),l&&T();function i(A){if(p())return;let C=A>0&&Math.abs(c.lookX)+Math.abs(c.lookY)<1e-7&&!_()?1:1-Math.exp(-A*14),P=c.lookX*C,G=c.lookY*C;c.lookX-=P,c.lookY-=G,c.yaw+=P,c.pitch=$o.clamp(c.pitch+G,-1.25,1.25);let K=c.yaw,j=c.pitch,oe=Math.cos(j);c.push.f=(E.w?1:0)-(E.s?1:0)+x.f,c.push.r=(E.d?1:0)-(E.a?1:0)+x.r;let J=c.ground,ee=J&&J.update(e.position,A),ae=!!(ee&&ee.walk),te=ae?R.set(-Math.sin(K),0,-Math.cos(K)):R.set(-Math.sin(K)*oe,Math.sin(j),-Math.cos(K)*oe),ne=D.set(Math.cos(K),0,-Math.sin(K)),X=B.set(0,0,0);E.w&&X.add(te),E.s&&X.sub(te),E.d&&X.add(ne),E.a&&X.sub(ne),(x.f||x.r)&&X.addScaledVector(te,x.f).addScaledVector(ne,x.r);let U=X.lengthSq()>0,q=u?u(e.position.x,e.position.z):0,W=q>.15?1-Math.min(1,Math.max(0,(e.position.y-q-6)/14)):0,I=ee?ee.speed:18,N=I+(Math.min(I,9)-I)*W;if(U){let F=X.length();X.multiplyScalar(N*Math.min(F,1)/F)}let O=U?4:6;if(U&&(h+=A,h>=.65&&f.classList.add("used")),c.vel.lerp(X,1-Math.exp(-A*O)),!U&&c.vel.lengthSq()<1e-4&&c.vel.set(0,0,0),e.position.addScaledVector(c.vel,A),ae)J.constrain(e.position,c.vel,A);else{e.position.y<1.2&&(e.position.y=1.2,c.vel.y<0&&(c.vel.y=0));let F=e.position.x-14.5,Y=e.position.z,Q=Math.hypot(F,Y);Q>300&&(e.position.x=14.5+F*300/Q,e.position.z=Y*300/Q)}c.roll=0,e.rotation.set(j,K,0,"YXZ"),ae||s(c.vel),t.target.copy(e.position).addScaledVector(te,60)}let M=new Set(["w","a","s","d"]);function z(A){return A instanceof Element&&!!A.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",A=>{if(p()||A.repeat||A.isComposing||A.metaKey||A.ctrlKey||A.altKey||z(A.target))return;let H=A.key.toLowerCase();if(H==="h"){c.ground?.guiding||d();return}M.has(H)&&(E[H]=!0,f.querySelector(`[data-key="${H}"]`).classList.add("held"),A.preventDefault())}),addEventListener("keyup",A=>{let H=A.key.toLowerCase();M.has(H)&&(E[H]=!1,f.querySelector(`[data-key="${H}"]`).classList.remove("held"))});let E={w:!1,a:!1,s:!1,d:!1};function k(){for(let A in E)E[A]=!1;f.querySelectorAll(".held").forEach(A=>A.classList.remove("held")),c.drag=!1,document.body.classList.remove("dragging"),c.lookX=c.lookY=0,c.vel.set(0,0,0),y()}addEventListener("blur",k),addEventListener("focusin",A=>{z(A.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let R=new Z,D=new Z,B=new Z;function L(A){if(p()||!(E.w||E.a||E.s||E.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),D.set(-R.z,0,R.x);let H=Math.max(t.getDistance(),8)*.2*A;B.set(0,0,0),E.w&&B.addScaledVector(R,H),E.s&&B.addScaledVector(R,-H),E.d&&B.addScaledVector(D,H),E.a&&B.addScaledVector(D,-H),e.position.add(B),t.target.add(B);let C=t.target.x-14.5,P=t.target.z,G=Math.hypot(C,P);if(G>260){let K=260/G,j=new Z(C*(K-1),0,P*(K-1));t.target.add(j),e.position.add(j)}}function _(){return E.w||E.a||E.s||E.d||!!(x.f||x.r)||c.drag||c.vel.lengthSq()>1e-4||Math.abs(c.lookX)+Math.abs(c.lookY)>1e-4}return{FLY:c,MOVE:x,KEYS:E,syncFromCamera:m,fly:i,walk:L,releaseMovement:k,enableTouch:T,active:_,get touchActive(){return v}}}function sp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:l=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=L=>Math.min(L,l?1:u?1.5:2),f=p(devicePixelRatio),h=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||f,f)):f,c=h(),m=u?2e6:42e5,x=L=>{let _=innerWidth*innerHeight*L*L;return _>m?L*Math.sqrt(m/_):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},T=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,x(c)),a()}function w(L){c=L,b()}let g,S=!1;function y(){clearTimeout(g),S=!1,g=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function i(){return S?(S=!1,b(),!0):!1}function M(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{f=p(devicePixelRatio),c=Math.min(h(),T),y(),M()},{once:!0})}M();function z(L){let _=[];if(L.dpr!==void 0){if(L.dpr>=c)return null;let A=T;T=L.dpr,w(Math.min(c,T)),_.push(()=>{T=A,w(Math.min(h(),T))})}if(L.mirror){let A=s();if(!A)return null;let H=A.width;A.setSize(L.mirror,L.mirror),_.push(()=>A.setSize(H,H))}if(L.shadow){let A=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),_.push(()=>{r.shadow=A})}if(L.mirrorHalf){let A=r.mirrorHalf;r.mirrorHalf=!0,_.push(()=>{r.mirrorHalf=A})}if(L.shadowHold){let A=r.shadowHold;r.shadowHold=!0,_.push(()=>{r.shadowHold=A})}if(L.kuwHalf&&d.kuwHalf){let A=d.kuwHalf(!0);_.push(()=>d.kuwHalf(A))}if(L.samples!==void 0&&d.samples){let A=d.samples(L.samples);_.push(()=>d.samples(A))}if(L.bladeNear!==void 0&&d.bladeNear){let A=d.bladeNear(L.bladeNear);_.push(()=>d.bladeNear(A))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let A of _)A();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let E=2e3,k=1e4;function R(L){return L.sort((_,A)=>_-A),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],_=0,A=performance.now(),H=C=>{let P=C-A;A=C,P>0&&P<200&&(L.push(P),_+=P),_>=E&&L.length>=30&&(v.period=Math.min(v.period,R(L)),L.length=0,_=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(H)};requestAnimationFrame(C=>{A=C,requestAnimationFrame(H)})}function D(L,_,A=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<E||v.dts.length<30))return;let H=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,R(H));let C=Math.max(1.5*v.period,A),P=0;for(let K of H)K>C&&P++;if(v.late=P/H.length,v.late>.2){if(v.calm=0,_-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let K=v.step++,j=z(v.ladder[K]);if(j){v.undo.push({i:K,undo:j}),v.lastDown=_;break}}return}v.calm=v.late<.02?v.calm+E:0;let G=v.undo[v.undo.length-1];v.calm<k||!G||(v.ups[G.i]||0)>=2||(v.undo.pop(),G.undo(),v.step=G.i,v.ups[G.i]=(v.ups[G.i]||0)+1,v.calm=0,v.lastStepUp=_)}return{memory:u,light:l,TIER:v,get dpr(){return c},fitDpr:x,applyDpr:w,tierApply:z,tierStep:D,wholeLadder:()=>{for(let L of v.ladder)z(L);v.step=v.ladder.length},requestResize:y,resizeForFrame:i,get resizePending(){return S}}}function Yl(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function ip(e){let n=new Uint8Array(131072),o=30263;function r(f,h){let c=new Float32Array(f*h);for(let m=0;m<c.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,c[m]=o/4294967296-.5;return(m,x)=>{let v=m*f/256,T=x*h/256,b=Math.floor(v),w=Math.floor(T),g=v-b,S=T-w,y=i=>c[i*f+b]*(1-g)+c[i*f+(b+1)%f]*g;return y(w)*(1-S)+y((w+1)%h)*S}}let s=r(256,256),a=r(108,132),l=r(36,95),d=r(21,18),u=f=>Math.min(255,Math.max(0,Math.round(127.5+255*f)));for(let f=0;f<256;f++)for(let h=0;h<256;h++){let c=2*(f*256+h),m=l(h,f);n[c]=u(.54*s(h,f)+.67*a(h,f)+.38*m),n[c+1]=u(1.08*d(h,f)+.46*m)}let p=new e.DataTexture(n,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}var Zl=8,Ql=12,d4=2;function m4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/Ql))+1+Math.ceil((n*1.3+o/4)*r)):t}var Jl=(e,t=0)=>e+d4+2+t;function cp(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new yt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new _n,a=[],l=new _e,d=new _e,u=new Z,p=new Z,f=new Jt,h=new Jt,c=new Z,m=0,x=0,v=!1,T=!1,b=new _e,w=new _e;for(let g=0;n&&g<Zl;g++){let S=new Ae(new jo(2,2/Ql).translate(0,1-(2*g+1)/Ql,0),r);S.frustumCulled=!1,S.renderOrder=g,S.onBeforeRender=()=>{e.beginQuery(o,a[g]||=e.createQuery())},S.onAfterRender=()=>e.endQuery(o),s.add(S)}return{scene:s,get clear(){return m},line(g,S){if(!n)return S;if(v&&e.getQueryParameter(a[Zl-1],e.QUERY_RESULT_AVAILABLE)){for(v=!1,m=0;!T&&m<Zl&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;l.copy(b),d.copy(w),x=m?4:20}if(!m)return S;l.decompose(u,f,c),g.matrixWorld.decompose(p,h,c);let y=f.angleTo(h),i=u.distanceTo(p),M=.5*S*Math.abs(g.projectionMatrix.elements[5]);return y>.2||i>2||!d.equals(g.projectionMatrix)?(m=0,T=v,x=Math.min(x,4),S):m4(m,S,y,i,M)},ask(g){return!n||v||e.isContextLost()||x-- >0?!1:(v=!0,T=!1,b.copy(g.matrixWorld),w.copy(g.projectionMatrix),!0)}}}function lp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new or(2,2,{minFilter:mn,magFilter:mn,colorSpace:hn,samples:t});o.depthTexture=new Si(2,2),o.depthTexture.type=Z1;let r=new _n,s=new nf(-1,1,1,-1,0,1),a=new yt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:ip(We)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Be(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ae(new jo(2,2),a));let l=new yt({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),d=new _n;d.add(new Ae(new jo(2,2),l));let u=cp(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),p=0;function f(L,_,A){let H=e.autoClear;L.scissorTest=!1,e.setRenderTarget(L),e.clear(),L.scissor.set(0,0,L.width,Math.min(A,L.height)),L.scissorTest=!0,e.setRenderTarget(L),e.autoClear=!1,e.render(_,s),e.autoClear=H,L.scissorTest=!1}let h=n,c,m;function x(){let L=h?mn:Rn,_={type:tr,minFilter:L,magFilter:L,depthBuffer:!1,generateMipmaps:!1};c?.dispose(),m?.dispose(),c=new or(2,2,{..._,minFilter:Rn,magFilter:Rn}),m=new or(2,2,_)}x();let v=new yt({glslVersion:mc,uniforms:{tA:{value:null},uStep:{value:new Be}},vertexShader:`varying vec2 vUv;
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
      }`}),T=new yt({glslVersion:mc,uniforms:{tA:{value:null},uStep:{value:new Be}},vertexShader:v.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),b=new _n,w=new _n;b.add(new Ae(new jo(2,2),v)),w.add(new Ae(new jo(2,2),T));let g=(()=>{let L=e.getContext();return!!(L.getExtension("EXT_color_buffer_float")||L.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function S(){let L=e.getPixelRatio(),_=Math.floor(innerWidth*L),A=Math.floor(innerHeight*L);o.setSize(_,A);let H=h?.5:1;c.setSize(Math.ceil(_*H),Math.ceil(A*H)),m.setSize(c.width,c.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(_,A)}S();let y=null,i=L=>{y=L};function M(L,_,A){a.uniforms.uNear.value=_.near,a.uniforms.uFar.value=_.far,e.setRenderTarget(o),e.render(L,_);let H=y?y(o,_):o.texture;a.uniforms.tDiffuse.value=H;let C=g&&!A.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,P=a.uniforms.uCel.value>.001?1:0,G=C&&!h&&!P&&A.skyline!==!1,K=G?u.line(_,o.height):o.height,j=p===2?K:o.height,oe=j<o.height;if(M.line=j/o.height,C){let ne=v.uniforms;ne.tA.value=H,ne.uStep.value.set(1/o.width,0),oe?f(c,b,Jl(j,3)):(e.setRenderTarget(c),e.render(b,s)),T.uniforms.tA.value=c.texture,T.uniforms.uStep.value.set(0,1/c.height),oe?f(m,w,Jl(j)):(e.setRenderTarget(m),e.render(w,s)),a.uniforms.tBox.value=m.texture}let J=a.defines;(J.FAST!==+C||J.CEL!==P)&&(J.FAST=+C,J.CEL=P,a.needsUpdate=!0),e.setRenderTarget(null),K<o.height&&!p&&(p=1,e.compileAsync(d,s).then(()=>{p=2},()=>{}));let ee=G&&u.ask(_);if(!oe&&!ee)return e.render(r,s);let ae=e.autoClear,te=e.getPixelRatio();e.clear(),e.autoClear=!1,ee&&e.render(u.scene,s),oe&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(j+.5)/te)),e.render(r,s),oe&&(e.setScissor(0,(j+.5)/te,o.width,o.height),e.render(d,s),e.setScissorTest(!1)),e.autoClear=ae}async function z(L,_,A=null,H=[]){let C=e.getRenderTarget(),P=L.fog;try{e.setRenderTarget(o);let G=A?e.compileAsync(E(A),_,L):e.compileAsync(L,_),K=null;try{L.fog=null,K=H.length&&e.compileAsync(E(H),_,L)}finally{L.fog=P}let j=g&&Promise.all([b,w].map(J=>e.compileAsync(J,s)));e.setRenderTarget(null),a.defines.FAST=+g;let oe=e.compileAsync(r,s);await Promise.all([G,K,j,oe])}finally{e.setRenderTarget(C)}}let E=L=>({traverse:_=>L.forEach(_),traverseVisible(){}});function k(L,_,A){let H=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(E([L]),A,_)}finally{e.setRenderTarget(H)}}function R(L){o.samples!==L&&(o.samples=L,o.dispose())}function D(L){h!==!!L&&(h=!!L,x(),S())}return{material:a,skyline:u,resize:S,render:M,setDay:i,prepare:z,prepareOne:k,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:c.width,h:c.height,bpp:16}],setSamples:R,setKuwaharaHalf:D,get kuwaharaHalf(){return h},get samples(){return o.samples},get target(){return o}}}function I0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function fp(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-I0(8,32,s)*(1-I0(.06,.16,(t.y-.02)/s))}function up(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:l,data:d}=r,u=(t.x-s.x)*a/s.z-1,p=(t.z-s.y)*l/s.w-1;if(!(u>=-.5&&p>=-.5&&u<a-1&&p<l-1))return n;let f=Math.max(0,u),h=Math.max(0,p),c=Math.floor(f),m=Math.floor(h),x=f-c,v=h-m,T=4*(c+m*a)+3,b=T+4*a,w=d[T]+(d[T+4]-d[T])*x,g=d[b]+(d[b+4]-d[b])*x,S=8-(w+(g-w)*v)*(16/255),y=I0(2.9,6.3,S)*(1-I0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*y}var Ks=class e extends Ae{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new wi;let o=this,r=n.color!==void 0?new Ie(n.color):new Ie(8355711),s=n.textureWidth||512,a=n.textureHeight||512,l=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,p=new bi,f=new Z,h=new Z,c=new Z,m=new _e,x=new Z(0,0,-1),v=new _t,T=new Z,b=new Z,w=new _t,g=new _e,S=new _e,y=this.camera,i=new or(s,a,{samples:u,type:tr}),M=new _e;this.projectionInverse=M,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=xi,i.depthTexture=new Si(s,a));let z=new yt({name:d.name!==void 0?d.name:"unspecified",uniforms:of.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});z.uniforms.tDiffuse.value=i.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(E,k,R){if(o.holdAll&&!o.holdDirection||(h.setFromMatrixPosition(o.matrixWorld),c.setFromMatrixPosition(R.matrixWorld),m.extractRotation(o.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),T.subVectors(h,c),T.dot(f)>0))return;if(T.reflect(f).negate(),T.add(h),m.extractRotation(R.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(c),b.subVectors(h,x),b.reflect(f).negate(),b.add(h),y.position.copy(T),o.holdAll){y.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S),g.multiply(y.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(m),y.up.reflect(f),y.lookAt(b),y.far=R.far,y.updateMatrixWorld(),y.projectionMatrix.copy(R.projectionMatrix),y.projectionMatrix.elements[8]*=-1,o.margin>1){let H=y.projectionMatrix.elements,C=o.margin;H[0]/=C,H[5]/=C,H[8]/=C,H[9]/=C}{let H=y.projectionMatrix.elements,C=H[14]/(H[10]-1),P=6e4;H[10]=-(P+C)/(P-C),H[14]=-2*P*C/(P-C)}S.copy(y.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(y.projectionMatrix),g.multiply(y.matrixWorldInverse),g.multiply(o.matrixWorld),p.setFromNormalAndCoplanarPoint(f,h),p.applyMatrix4(y.matrixWorldInverse),v.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let D=y.projectionMatrix;if(w.x=(Math.sign(v.x)+D.elements[8])/D.elements[0],w.y=(Math.sign(v.y)+D.elements[9])/D.elements[5],w.z=-1,w.w=(1+D.elements[10])/D.elements[14],v.multiplyScalar(2/v.dot(w)),D.elements[2]=v.x,D.elements[6]=v.y,D.elements[10]=v.z+1-l,D.elements[14]=v.w,o.holdTexture)return;M.copy(D).invert(),o.visible=!1;let B=E.getRenderTarget(),L=E.xr.enabled,_=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(i),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(k,y),E.xr.enabled=L,E.shadowMap.autoUpdate=_,E.setRenderTarget(B);let A=R.viewport;A!==void 0&&E.state.viewport(A),o.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),o.material.dispose()}}};Ks.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function dp(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=l+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function mp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function hp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:p,MIRROR_KEEP:f,LOD:h,knobs:c,applyBladeLod:m,skip:x=[],leaf:v=null,holdFrame:T=null,lods:b=null}}){let w=new Ks(new Ei(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=o?1.12:1;{let _=e.getContext();!_.getExtension("EXT_color_buffer_float")&&!_.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=gi)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let g=w.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Z)},g.uniforms.uBoatCenter={value:new Be},a.then(_=>{h4(_).forEach((A,H)=>g.uniforms.uBoatPlanes.value[H].set(...A)),g.uniforms.uBoatCenter.value.set(..._.center),g.uniforms.uBoatPointCount.value=_.polygon.length}).catch(_=>console.error(_));let S=w.getRenderTarget(),y=dp(e.getContext()),i=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:S.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Be(1,1)},uMirrorSize:{value:new Be(S.width,S.height)},uSoft:{value:new Be(.008,1)}}),g.uniforms.uSun=l;let M=Array.from({length:6},()=>new _t(0,0,0,0));g.uniforms.uRip={value:M},g.uniforms.uGlitter={value:new _t(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch}),g.uniforms.uCamF={value:new Be(0,-1)},g.uniforms.uVfov={value:$o.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:ta.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let _ of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+_.toUpperCase()]:""});w.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=$1,g.blendSrcAlpha=j1,g.blendDstAlpha=K1),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*Ro.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${po}
    ${u?`#define WATER_GROUND
`+Ln+Ef:""}
    ${id}
    ${Hf}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ts}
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
          const float BOX = ${(2*Ro.half).toFixed(1)};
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
    }`;{let _=w.onBeforeRender,A=new eo,H=new _e,C=[];w.drawMirror=function(...G){if(c.noMirror)return;let K=c.mirrorHoldMode!=="texture";w.holdAll=E&&K,w.holdDirection=c.mirrorHoldMode==="direction",w.holdTexture=E&&!K;let j=()=>{_.apply(this,G);let ae=w.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),g.uniforms.uMirrorSize.value.set(S.width,S.height)};if(E){(!w.holdAll||w.holdDirection)&&j();return}k.copy(t.matrixWorld),R.copy(t.projectionMatrix),i=performance.now(),b&&b.mirror(),p.value=1;let oe=s.lite.value;oe&&c.mirrorPlain!==!1&&(s.lite.value=2);let J=f.value;c.mirrorKeep===void 0&&(f.value=up(u,t.position,J,o));let ee=c.mirrorKeep===void 0?fp(u,t.position):0;m(t,f.value,h.value>=.5,c.lodRangeOff,!0,ee),v&&v.mirror();for(let ae of x)C.push(ae.visible),ae.visible=!1;try{j()}finally{p.value=0,s.lite.value=oe,f.value=J;for(let ae=x.length-1;ae>=0;ae--)x[ae].visible=C.pop();v&&v.main(),b&&b.main(),m(t,1,h.value>=.5,c.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(G,K,j){P&&P.apply(this,arguments),!(j!==t||!w.visible)&&(H.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),A.setFromProjectionMatrix(H),(!w.frustumCulled||A.intersectsObject(w))&&w.drawMirror(G,K,j))},w.onBeforeRender=function(G,K,j){j===t&&y.begin(performance.now())},w.onAfterRender=function(G,K,j){j===t&&y.end()}}w.renderOrder=1,n.add(w);let z=new Z,E=!1,k=new _e,R=new _e,D=()=>c.mirrorHold!==void 0&&c.mirrorHold!==null?!!c.mirrorHold:(c.mirrorHalf!==void 0?c.mirrorHalf:o)&&!c.mirrorEveryFrame&&!!(T?T():(B++&1)===1),B=0;function L(_,A,H=!1,C=null){let P=C?Math.hypot(_.position.x-C.x,_.position.z-C.z):1/0,G=H?0:$o.smoothstep(P,3.2,6.4);A.value=w.position.y=.02+G*(Af(g.uniforms.uTime.value)-.02),w.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),_.updateWorldMatrix(!0,!1);let K=k.equals(_.matrixWorld)&&R.equals(_.projectionMatrix),j=y.update(K),oe=performance.now()-i;c.mirrorHold!=null||c.mirrorEveryFrame||c.mirrorHalf===!1?E=D()&&(c.mirrorHold!=null||K):E=mp(K,j,oe,o,D()),!(E&&c.mirrorHoldMode!=="texture")&&(_.getWorldDirection(z),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),w.material.uniforms.uVfov.value=$o.degToRad(_.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),w.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:w,updateCamera:L,ripples:M}}function h4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],l=Math.hypot(s-n,a-o);if(!l)return[0,0,1];let d=(a-o)/l,u=(n-s)/l;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var q0=.008333333333333333,e1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function pp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function xp(){return{remainder:0,trunk:pp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>pp(.53+.3*e1(t),.3+.12*e1(t+9),.95+.35*e1(t+3),2.2))}}function vp(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=s*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function gp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=q0;)vp(e.trunk,n,null,q0),e.branches.forEach((r,s)=>vp(r,o[s],e.trunk.a,q0)),e.remainder-=q0}var Xs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function yp({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Be,bbox:null,dynamics:xp(),uTrunk:{value:new Be},uBranch:{value:Array.from({length:6},()=>new Be)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Be},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let f=Array.from({length:6},(h,c)=>{let m=c*2.39996323;return u.at(this.cx+Math.cos(m)*this.uWidth.value*.3,this.base+this.height*(.42+c*.095),this.cz+Math.sin(m)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});gp(this.dynamics,d,p,f),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((h,c)=>h.fromArray(this.dynamics.branches[c].d))}},o={centers:{value:Xs.centers.map(d=>new Z(d[0],d[1],d[2]))},radii:{value:Xs.radii.map(d=>new Z(...d))},right:{value:new Z(...Xs.right)},depth:{value:new Z(...Xs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),p=d.image.width,f=d.image.height,h=document.createElement("canvas");h.width=p,h.height=f;let c=h.getContext("2d",{willReadFrequently:!0});c.drawImage(d.image,0,0);let m=c.getImageData(0,0,p,f),x=m.data,v=p*f,T=new Float32Array(v),b=0,w=0,g=0,S=0;for(let E=0;E<v;E++){let k=x[E*4],R=x[E*4+1],D=x[E*4+2],B=(Math.max(k,R,D)-Math.min(k,R,D))/255,L=Math.min(Math.max((B-.05)/.07,0),1),_=L*L*(3-2*L);T[E]=_,_>.95&&(b+=k,w+=R,g+=D,S++)}let y=b/Math.max(S,1),i=w/Math.max(S,1),M=g/Math.max(S,1),z=228;for(let E=0;E<v;E++){let k=T[E],R=E*4;if(k<.5)x[R]=y,x[R+1]=i,x[R+2]=M;else if(k<1)for(let D=0;D<3;D++)x[R+D]=Math.min(255,Math.max(0,(x[R+D]-(1-k)*z)/k));x[R+3]=Math.round(k*255)}c.putImageData(m,0,0),d.image=h,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${v}, backdrop -> (${y|0},${i|0},${M|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function wp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new Bo,l={base:new Z(-.84,-.242,-.485).normalize(),light:null,t:.5};{let h=new pf("#ffedd2",.55);h.castShadow=!0,h.shadow.mapSize.set(4096,4096);let c=h.shadow.camera;c.left=-Ro.half,c.right=Ro.half,c.top=Ro.half,c.bottom=-Ro.half,c.near=Ro.near,c.far=Ro.far,h.shadow.bias=-8e-5,h.shadow.normalBias=.055;let m=new Jr;m.position.set(8,2,0),a.add(m),h.target=m,a.add(h),a.add(new hf("#f4f2e8","#aeb492",.45)),l.light=h,d(.5)}function d(h){l.t=h;let c=(h-.5)*Math.PI*.85,m=l.base.clone().applyAxisAngle(new Z(0,1,0),c);t.value.copy(m).negate(),l.light.position.copy(m.multiplyScalar(-420)).add(l.light.target.position)}function u(h){n.value=h?1:0,o.value=h?1:0,h?e.add(a):e.remove(a)}function p(){if(!l.light)return;let h=s.shadow||4096;if(h!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(h,h),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let c=4096/h;l.light.shadow.bias=-8e-5*c,l.light.shadow.normalBias=.055*c}}function f(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=a.parent===e&&l.light.shadow.map?r.strength??1:0)}return{SUN:l,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:p,updateShadowUniforms:f}}var v4=-4,bp=.02,G0=1.15,t1=new _e,V0=new Z,Sp=Array.from({length:5},()=>new bi);function x4(e){let t=t1.copy(e.projectionMatrix).elements;t[0]/=G0,t[5]/=G0,t[8]/=G0,t[9]/=G0,t1.multiply(e.matrixWorldInverse);let n=t1.elements;[[0,1],[0,-1],[1,1],[1,-1],[2,1]].forEach(([o,r],s)=>Sp[s].setComponents(n[3]+r*n[o],n[7]+r*n[4+o],n[11]+r*n[8+o],n[15]+r*n[12+o]).normalize())}function g4(e,t,n){if(n.y>-.05)return!0;V0.copy(e).addScaledVector(n,Math.max(0,(e.y+t-v4)/-n.y));for(let o of[1,-1]){let r=!1,s=o*e.y+(o<0?2*bp:0),a=o*V0.y+(o<0?2*bp:0);for(let{normal:l,constant:d}of Sp)if(l.x*e.x+l.y*s+l.z*e.z+d<-t&&l.x*V0.x+l.y*a+l.z*V0.z+d<-t){r=!0;break}if(!r)return!0}return!1}var U0=e=>e.userData.castIndex||e.geometry.index;function Mp({renderer:e,light:t,knobs:n,on:o=null}){let r=e.shadowMap,s=r.render,a=e.getContext(),l=new Bo,d=new WeakSet,u=new WeakMap,p=[],f=[],h=[],c=[],m=[],x=[],v=null,T=!0,b=[],w=new Map,g=new Set,S=new Z,y=new yo,i=new Z,M=new _e,z=new Z,E=!0,k=null,R=2,D=.1,B=3;function L(U,q,W,I,N=!1){let O=U.geometry;if(!O||U.isInstancedMesh||U.isBatchedMesh||U.isSkinnedMesh||U.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!q.camera.isOrthographicCamera))return null;y.copy(O.boundingSphere).applyMatrix4(U.matrixWorld);let F=q.camera,Y=W*F.zoom/(F.right-F.left),Q=I*F.zoom/(F.top-F.bottom),se=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,ie=se||N&&!U.customDepthMaterial?.52:R+D*y.radius,ge,de;if((se||N)&&O.boundingBox&&!O.boundingBox.isEmpty()){M.multiplyMatrices(q.matrix,U.matrixWorld);let ye=M.elements;O.boundingBox.getCenter(i).applyMatrix4(M),O.boundingBox.getSize(z).multiplyScalar(.5),ge=(Math.abs(ye[0])*z.x+Math.abs(ye[4])*z.y+Math.abs(ye[8])*z.z)*W+ie*Y,de=(Math.abs(ye[1])*z.x+Math.abs(ye[5])*z.y+Math.abs(ye[9])*z.z)*I+ie*Q}else i.copy(y.center).applyMatrix4(q.matrix),ge=(y.radius+ie)*Y,de=(y.radius+ie)*Q;let xe=Math.max(0,Math.floor(i.x*W-ge)-B),Ee=Math.min(W,Math.ceil(i.x*W+ge)+B),he=Math.max(0,Math.floor(i.y*I-de)-B),ze=Math.min(I,Math.ceil(i.y*I+de)+B);return isFinite(xe+he+Ee+ze)?Ee>xe&&ze>he?[xe,he,Ee,ze]:[0,0,0,0]:null}let _=(U,q)=>!!L(U,q,1,1)&&!g4(y.center,y.radius*(1+D)+R,S),A=U=>(U[2]-U[0])*(U[3]-U[1]);function H(U,q){U[0]=Math.min(U[0],q[0]),U[1]=Math.min(U[1],q[1]),U[2]=Math.max(U[2],q[2]),U[3]=Math.max(U[3],q[3])}function C(U,q){if(!b.length)return 0;if(b.length===1)return A(b[0])/(U*q);let W=b[0].slice(),I=0;for(let N of b)H(W,N),I+=A(N);return b.length>1&&A(W)<=I&&(b.length=1,b[0]=W,I=A(W)),I/(U*q)}let P={builds:0,away:0,bare:!1,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},G=()=>{},K=U=>!!(U.userData.shadowDynamic||U.customDepthMaterial&&!U.userData.shadowStatic||U.isSkinnedMesh||U.morphTargetInfluences||d.has(U)),j=U=>{m.push(U,U.visible,U.side,U.shadowSide,U.alphaTest,U.map,U.alphaMap)};function oe(U){p.length=f.length=c.length=m.length=0;let q=t.shadow;m.push(q.mapSize.x,q.mapSize.y);for(let W of q.matrix.elements)m.push(W);U.traverseVisible(W=>{if(!W.castShadow||!(W.isMesh||W.isLine||W.isPoints))return;let I=u.get(W);if(I&&!d.has(W)&&!W.matrixWorld.equals(I.matrix)&&d.add(W),K(W)){c.push(W);return}p.push(W);let N=W.geometry;I&&I.index!==U0(W)&&f.push(W),m.push(W,N,N.drawRange.start,N.drawRange.count,W.frustumCulled,W.customDepthMaterial),Array.isArray(W.material)?W.material.forEach(j):j(W.material)}),P.staticCasters=p.length,P.dynamicCasters=c.length}let J=U=>U.isMesh&&!U.isInstancedMesh&&!U.isBatchedMesh&&!Array.isArray(U.material)&&!U.material.displacementMap&&(!U.customDepthMaterial||U.customDepthMaterial.userData.warped);function ee(U,q,W){let I=null;for(let N of f){let O=N.userData.lod,F=u.get(N).index,Y=U0(N);if(!J(N)||!O||!O.far||!(F===O.far&&Y===O.near||F===O.near&&Y===O.far))return null;let Q=L(N,U,q,W,!0);if(!Q||!A(Q))return null;I?H(I,Q):I=Q}return I&&A(I)<.5*q*W?I:null}let ae=()=>{if(m.length!==x.length)return!0;for(let U=0;U<m.length;U++)if(m[U]!==x[U])return!0;return!1},te=(U,q)=>{let W=new or(U,q,{minFilter:Rn,magFilter:Rn});return W.texture.name="sun.shadowCache",W},ne=(U,q)=>{let W=e.info.render,I=W.triangles,N=W.calls;U(),q.tris=W.triangles-I,q.calls=W.calls-N};return r.render=function(U,q,W){let I=n.shadowCache===!1||this.type===G1;if(I&&v&&(v.dispose(),v=null,x.length=0),I||!this.enabled||!this.autoUpdate&&!this.needsUpdate||U.length!==1||U[0]!==t)return s.call(this,U,q,W);let N=t.shadow,O=N.mapSize.x,F=N.mapSize.y,Y=e.getRenderTarget(),Q=e.getActiveCubeFace(),se=e.getActiveMipmapLevel();if(N.map||(N.map=te(O,F),N.map.texture.name=t.name+".shadowMap",N.camera.updateProjectionMatrix()),N.updateMatrices(t),(!v||v.width!==O||v.height!==F)&&(v&&v.dispose(),v=te(O,F),T=!0,P.reason="size"),o&&o.value<.01&&N.map&&k===N.map&&n.shadowRest!==!1){P.away=1,P.rests=!0,P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}if(P.rests=!1,oe(q),ae()&&(T=!0,P.reason=P.reason||"casters"),g.clear(),P.bare=!1,W?.isPerspectiveCamera&&n.shadowSight!==!1&&!n.shadowHold&&n.shadowEveryFrame!==!1){x4(W),N.camera.getWorldDirection(S);for(let ze of c)_(ze,N)&&g.add(ze);let he=g.size===c.length;for(let ze=0;he&&ze<p.length;ze++)he=_(p[ze],N);P.bare=he,he&&o&&(o.value=0)}b.length=0;for(let[he,ze]of w)g.has(he)||(b.push(ze),w.delete(he));if(T||f.length){let he=T||n.shadowPartial===!1?null:ee(N,O,F);if(he){let[ye,De,He,Zt]=he;v.scissor.set(ye,De,He-ye,Zt-De),v.scissorTest=!0;for(let rt of p){let At=J(rt)&&L(rt,N,O,F,!0);At&&(At[0]>=He||At[1]>=Zt||At[2]<=ye||At[3]<=De)&&h.push(rt)}}let ze=N.map;N.map=v;for(let ye of c)ye.castShadow=!1;for(let ye of h)ye.castShadow=!1;try{this.needsUpdate=!0,ne(()=>s.call(this,U,q,W),P.build)}finally{for(let ye of c)ye.castShadow=!0;for(let ye of h)ye.castShadow=!0;h.length=0,N.map=ze,v.scissorTest=!1}for(let ye of p){let De=u.get(ye);De?(De.matrix.copy(ye.matrixWorld),De.index=U0(ye)):u.set(ye,{matrix:ye.matrixWorld.clone(),index:U0(ye)})}x.length=0;for(let ye of m)x.push(ye);T=!1,P.builds++,P.builtAt=performance.now(),P.lastReason=P.reason||"indices",P.reason="",he?b.push(he):E=!0}let ie=E||n.shadowPartial===!1||N.map!==k?1:C(O,F),ge=ie>.5;if(k=N.map,P.copied=ge?1:ie,ge&&w.clear(),P.away=g.size,g.size){let he=0;for(let ze of c)g.has(ze)||(c[he++]=ze);c.length=he}if(!c.length&&!b.length&&!ge){P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}e.setRenderTarget(N.map);let de=e.properties,xe=e.state;if(xe.setScissorTest(!1),xe.bindFramebuffer(a.READ_FRAMEBUFFER,de.get(v).__webglFramebuffer),xe.bindFramebuffer(a.DRAW_FRAMEBUFFER,de.get(N.map).__webglFramebuffer),ge)a.blitFramebuffer(0,0,O,F,0,0,O,F,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let he of b)a.blitFramebuffer(he[0],he[1],he[2],he[3],he[0],he[1],he[2],he[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);xe.bindFramebuffer(a.READ_FRAMEBUFFER,null),xe.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),E=!1;for(let he of c){let ze=L(he,N,O,F);if(!ze){E=!0;break}A(ze)&&w.set(he,ze)}l.children=c;let Ee=e.clear;e.clear=G;try{this.needsUpdate=!0,ne(()=>s.call(this,U,l,W),P.frame)}finally{e.clear=Ee,l.children=[]}e.setRenderTarget(Y,Q,se),this.needsUpdate=!1},{stats:P,invalidate:(U="invalidate")=>{T=!0,P.reason=U},get cache(){return v}}}function Ep(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,s=r[0]/o[0],a=r[4]/o[5];if(!(-r[8]+s*o[8]+a*o[9]>Math.abs(s)+Math.abs(a)))return!1;let d=0;for(let p of n.uBranch.value)d=Math.max(d,p.length());let u=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+u}var y4=18/36;function $0(e){return 2*Math.atan(y4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs($0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var o1=-.135;function w4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(o1+t*(-.2068-o1))*n}var zp=.122,a7={w:3840,h:1600,ax:3840*(.5-o1),ay:1600*(.5+zp)};function Tp({canvas:e}){let t=new wi($0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:zp,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,w4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new Z(3,4.45,120),s=new Z(8,4.45,0);t.position.copy(r);let a=null,l=null,d={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>l||=import("./OrbitControls-6KGTPVU4.js").then(({OrbitControls:b})=>{let w=new b(t,e);w.target=d.target,w.enableDamping=!0,w.dampingFactor=.06,w.minDistance=6,w.maxDistance=320,w.maxPolarAngle=Math.PI*.495,w.enabled=!p.on,a=w}),p=null,f=()=>{};function h(b){p=b.FLY,f=()=>b.syncFromCamera()}function c(b,w,g,S,y,i){return t.position.set(b,w,g),t.lookAt(S,y,i),f(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function m(b){if(p.on=b==="fly",p.on)d.update(),f(),a&&(a.enabled=!1);else{let g=new Z;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=p.fov0,o(),a?(a.enabled=!0,a.update()):u().catch(S=>{l=null,console.error("the orbit camera did not load",S)})}let w=document.getElementById("c-cam");w&&w.value!==b&&(w.value=b)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=$0(t.aspect),o(),t.updateProjectionMatrix(),p.on=!0,f();let b=document.getElementById("c-cam");b&&(b.value="fly")}let v=1.33;function T(){x(),t.position.lerpVectors(s,r,v),d.target.copy(s)}return{camera:t,controls:d,heroFov:$0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:c,setCamMode:m,restoreHero:x,restoreDefault:T,bindFly:h}}var vo=.008333333333333333,b4=vo*vo,n1=Math.exp(-.7*vo),S4=28,Ys=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(u,p,f)=>{let h=Math.hypot(...[0,1,2].map(c=>o[u*3+c]-o[p*3+c]));s.push({a:u,b:p,length:h,compliance:f})};for(let u=0;u<n;u++)for(let p=0;p<t;p++){let f=u*t+p;p+1<t&&a(f,f+1,1e-8),u+1<n&&a(f,f+t,1e-8),p+1<t&&u+1<n&&(a(f,f+t+1,5e-8),a(f+1,f+t,5e-8)),p+2<t&&a(f,f+2,2e-4),u+2<n&&a(f,f+2*t,2e-4)}let l=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,p)=>{this.give[p*2]=this.inv[u.a],this.give[p*2+1]=this.inv[u.b],this.ends[p*2]=u.a*3,this.ends[p*2+1]=u.b*3,this.length[p]=u.length,this.alpha[p]=u.compliance/b4,this.share[p]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[p])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let p=r[0],f=1/0;for(let h of r){let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[h*3+m]));c<f&&(f=c,p=h)}this.tetherPin[u]=p*3,this.tetherLength[u]=f*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=vo;)this.substep(n,o),this.accumulator-=vo}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:l,nx:d,ny:u}=this,p=a.length;r.set(o),this.time+=vo;let f=this.time*2.6,h=this.time*4.3;for(let y=0,i=0,M=0;y<p;y++,++M===d&&(M=0,i++)){let z=y*3;if(!a[y]){o[z]=l[z],o[z+1]=l[z+1],o[z+2]=l[z+2],s[z]=s[z+1]=s[z+2]=0;continue}let E=M>0?z-3:z,k=M+1<d?z+3:z,R=i>0?z-3*d:z,D=i+1<u?z+3*d:z,B=r[k]-r[E],L=r[k+1]-r[E+1],_=r[k+2]-r[E+2],A=r[D]-r[R],H=r[D+1]-r[R+1],C=r[D+2]-r[R+2],P=L*C-_*H,G=_*A-B*C,K=B*H-L*A,j=Math.sqrt(P*P+G*G+K*K)||1;P/=j,G/=j,K/=j;let oe=t(r[z],r[z+1],r[z+2]),J=oe[0],ee=oe[1],ae=J-s[z],te=-s[z+1],ne=ee-s[z+2],X=ae*P+te*G+ne*K,U=Math.sqrt(J*J+ee*ee),q=Math.max(0,Math.min(1,(3.5-U)/1.5)),W=1+3*q*q*(3-2*q),I=l[z]*.72+l[z+2]*.61,N=q*Math.min(1.3,U*1.35)*(.72*Math.sin(f+I+l[z+1]*.65)+.28*Math.sin(h+I*1.7-l[z+1]*1.2)),O=X+N,F=Math.max(-28,Math.min(28,1.05*W*O*Math.abs(O))),Y=(.06+.18*Math.min(10,Math.sqrt(ae*ae+te*te+ne*ne)))*(1+1.8*q);s[z]=(s[z]+(F*P+Y*(ae-X*P))*vo)*n1,s[z+1]=(s[z+1]+(F*G+Y*(te-X*G)-9.81)*vo)*n1,s[z+2]=(s[z+2]+(F*K+Y*(ne-X*K))*vo)*n1,o[z]+=s[z]*vo,o[z+1]+=s[z+1]*vo,o[z+2]+=s[z+2]*vo}let{ends:c,give:m,length:x,alpha:v,lambda:T,share:b,tetherPin:w,tetherLength:g}=this,S=x.length;T.fill(0);for(let y=0;y<S4;y++){for(let i=0;i<S;i++){let M=c[i*2],z=c[i*2+1],E=o[z]-o[M],k=o[z+1]-o[M+1],R=o[z+2]-o[M+2],D=Math.sqrt(E*E+k*k+R*R)||1e-9,B=(x[i]-D-v[i]*T[i])*b[i];T[i]+=B;let L=B/D,_=m[i*2]*L,A=m[i*2+1]*L;o[M]-=_*E,o[M+1]-=_*k,o[M+2]-=_*R,o[z]+=A*E,o[z+1]+=A*k,o[z+2]+=A*R}for(let i=0;i<p;i++)if(a[i]){let M=i*3,z=w[i],E=g[i],k=o[M]-l[z],R=o[M+1]-l[z+1],D=o[M+2]-l[z+2],B=k*k+R*R+D*D;if(B>E*E){let L=E/Math.sqrt(B);o[M]=l[z]+k*L,o[M+1]=l[z+1]+R*L,o[M+2]=l[z+2]+D*L}o[M+1]<n&&(o[M+1]=n)}}for(let y=0;y<p;y++)if(a[y]){let i=y*3;s[i]=(o[i]-r[i])/vo,s[i+1]=(o[i+1]-r[i+1])/vo,s[i+2]=(o[i+2]-r[i+2])/vo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function kp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),M4(e)}function M4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new _e).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new at().setFromObject(e)}function Rp(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,l,d]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(f,h,c)=>e[f+c]-e[h+c],p=[0,1,2].map(f=>{let h=(f+1)%3,c=(f+2)%3;return u(d,l,h)*u(a,l,c)-u(d,l,c)*u(a,l,h)});for(let f of[a,l,d])for(let h=0;h<3;h++)r[f+h]+=p[h]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),l=n.get(a);if(!l){n.set(a,[[s]]);continue}let d=l.find(([u])=>r[u*3]*r[s*3]+r[u*3+1]*r[s*3+1]+r[u*3+2]*r[s*3+2]>.15);d?d.push(s):l.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function _p(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let d=n+1;d<a;d++){let u=t[d]*3;o+=e[u],r+=e[u+1],s+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=l,r*=l,s*=l;for(let d=n+1;d<a;d++){let u=t[d]*3;e[u]=o,e[u+1]=r,e[u+2]=s}}}function E4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let l=0;l<o.length;l++){let d=n[l];o[l]=d.id,a[l]=d.blend,r.set(d.keys,l*4),s.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var z4=1/30;function Ap(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),l=s.count;o.updateWorldMatrix(!0,!1);for(let L=0;L<l;L++)a[L*3+1]=-s.getZ(L),a[L*3+2]=s.getY(L);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),p=new e.Vector3(u.z,0,-u.x),f=L=>.208+.12*L*L,h=new Uint8Array(l),c=Int32Array.from({length:l},(L,_)=>_),m=L=>{for(;c[L]!==L;)c[L]=c[c[L]],L=c[L];return L},x=(L,_)=>{h[L]&&h[_]&&(c[m(L)]=m(_))},v=new Map;for(let L=0;L<l;L++){L%2048||(yield);let _=a[L*3],A=a[L*3+2];if(h[L]=Math.abs(_)<.858&&A<f(_)-.012,!h[L])continue;let H=_>.704?1:0,C=Math.round(_*1e4),P=Math.round(a[L*3+1]*1e4),G=Math.round(A*1e4),K=Math.abs(C)<5e4&&Math.abs(P)<5e4&&Math.abs(G)<5e4?(((C+5e4)*100001+(P+5e4))*100001+(G+5e4))*2+H:`${C},${P},${G},${H}`;v.has(K)?x(L,v.get(K)):v.set(K,L)}let T=r.index?.array||Uint32Array.from({length:l},(L,_)=>_);for(let L=0;L<T.length;L+=3)for(let _=0;_<3;_++){!_&&!(L%6144)&&(yield);let A=T[L+_],H=T[L+(_+1)%3];a[A*3]>.704==a[H*3]>.704&&x(A,H)}let b=new Map;for(let L=0;L<l;L++){if(L%4096||(yield),!h[L])continue;let _=m(L);b.has(_)||b.set(_,[]),b.get(_).push(L)}let w=[...b.values()].filter(L=>L.length>150),g=.004,S=.003,y=new Map,i=new Uint8Array(l),M=(L,_,A)=>Math.abs(L)<5e4&&Math.abs(_)<5e4&&Math.abs(A)<5e4?((L+5e4)*100001+(_+5e4))*100001+(A+5e4):`${L},${_},${A}`,z=0;for(let L=0;L<w.length;L++)for(let _ of w[L]){z++%1024||(yield),i[_]=1;let A=M(Math.floor(a[_*3]/g),Math.floor(a[_*3+1]/g),Math.floor(a[_*3+2]/g));y.has(A)||y.set(A,[]),y.get(A).push({id:_,garment:L})}for(let L=0;L<l;L++)if(h[L]&&!i[L]){z++%384||(yield);let _=a[L*3],A=a[L*3+1],H=a[L*3+2],C=Math.floor(_/g),P=Math.floor(A/g),G=Math.floor(H/g),K=-1,j=S*S;for(let oe=-1;oe<=1;oe++)for(let J=-1;J<=1;J++)for(let ee=-1;ee<=1;ee++)for(let ae of y.get(M(C+oe,P+J,G+ee))||[]){let te=ae.id*3,ne=_-a[te],X=A-a[te+1],U=H-a[te+2],q=ne*ne+X*X+U*U;q<j&&(j=q,K=ae.garment)}K>=0&&w[K].push(L)}yield,kp(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let E=new Int8Array(l).fill(-1);w.forEach((L,_)=>{for(let A of L)E[A]=_});let k=this.line=ju(r,L=>E[L]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let L of w){let _=1/0,A=-1/0,H=1/0;for(let ae of L)_=Math.min(_,a[ae*3]),A=Math.max(A,a[ae*3]),H=Math.min(H,a[ae*3+2]);let C=d.getMaxScaleOnAxis(),P=(A-_)*C,G=Math.max(5,Math.ceil(P/.09)+1),K=Math.max(5,Math.ceil((f((_+A)/2)-H)*C/.09)+1),j=[],oe=new e.Vector3;for(let ae=0;ae<K;ae++)for(let te=0;te<G;te++){let ne=_+(A-_)*te/(G-1),X=ae/(K-1);oe.set(ne,0,f(ne)+(H-f(ne))*X).applyMatrix4(d),j.push(...oe.toArray())}let J=new Ys({nx:G,ny:K,positions:j,pins:[0,G-1]}),ee=[];for(let ae of L){z++%1024||(yield);let te=a[ae*3],ne=a[ae*3+2],X=Math.max(0,Math.min(G-1.00001,(te-_)/(A-_)*(G-1))),U=Math.max(0,Math.min(K-1.00001,(f(te)-ne)/(f(te)-H)*(K-1))),q=Math.floor(X),W=Math.floor(U),I=X-q,N=U-W,O=[W*G+q,W*G+q+1,(W+1)*G+q,(W+1)*G+q+1],F=[(1-I)*(1-N),I*(1-N),(1-I)*N,I*N],Y=(f(te)-ne)*C,Q=Math.min(1,Math.max(0,(Y-.03)/.09));ee.push({id:ae,keys:O,weights:F,blend:Q})}this.garments.push({patch:J,binding:ee,normal:p}),R.push({ids:L,w:(A-_)*C,x:(_+A)/2,at:ae=>[(a[ae*3]-_)*C,(f(a[ae*3])-a[ae*3+2])*C]})}yield;let D=Iu(l,R.sort((L,_)=>L.x-_.x),r.index?.array),B=R.map(L=>{let _=Math.ceil(L.w*100)+1,A=new Float64Array(_),H=new Uint16Array(_);for(let C of L.ids)if(D[C*4+1]<900){let G=Math.min(_-1,Math.floor(D[C*4]/100));A[G]+=D[C*4+2],H[G]++}return C=>{let P=C*100-.5,G=Math.floor(P),K=j=>{for(let oe=0;oe<9;oe++)for(let J of[j-oe,j+oe])if(J>=0&&J<_&&H[J])return A[J]/H[J];return 0};return K(G)+(K(G+1)-K(G))*(P-G)}});for(let L of k.strays){let _=-1,A=null,H=.1;R.forEach((C,P)=>{let G=C.at(L),K=Math.max(-G[0],G[0]-C.w,0);(K<H||K===H&&_>=0&&C.w<R[_].w)&&(H=K,_=P,A=[Math.min(C.w,Math.max(0,G[0])),Math.max(0,G[1])])}),_>=0&&(D[L*4]=A[0]*1e4,D[L*4+1]=A[1]*1e4,D[L*4+2]=B[_](A[0]),D[L*4+3]=_+2)}r.setAttribute("aCloth",new e.BufferAttribute(D,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,_)=>L+_.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(p){console.warn("cloth worker unavailable, solving on the main thread",p);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(p,f)=>f);r.onmessage=p=>{let f=p.data;if(f.type==="ready"){this.affected=f.affected,this.normal.array.set(f.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(f.type==="result"){let h=new Float32Array(f.data),c=h.length,m=this.from;if(!this.to)this.from=h.slice();else if(this.alpha===1)this.from=this.to;else{let T=this.from,b=this.to,w=this.alpha;for(let g=0;g<c;g++)T[g]+=(b[g]-T[g])*w;m=b}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=h,this.alpha=0,this.blendDt=Math.max(f.dt||0,Math.min(v,.25),.001),this.buffer=m?m.buffer:null,this.inFlight=!1,this.lastMaxStretch=f.maxStretch}},r.onerror=p=>{console.warn("cloth worker failed, solving on the main thread",p.message||p),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=E4(this),u=[a.buffer,l.buffer];for(let p of d)u.push(p.keys.buffer,p.weights.buffer,p.blend.buffer,p.ids.buffer);r.postMessage({type:"init",rest:l,index:a,garments:d,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,z4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let l=this.from,d=this.to,u=this.alpha,p=this.position.array,f=this.normal.array,h=this.affected;for(let c=0;c<h.length;c++){let m=h[c]*3,x=c*6;p[m]=l[x]+(d[x]-l[x])*u,p[m+1]=l[x+1]+(d[x+1]-l[x+1])*u,p[m+2]=l[x+2]+(d[x+2]-l[x+2])*u;let v=l[x+3]+(d[x+3]-l[x+3])*u,T=l[x+4]+(d[x+4]-l[x+4])*u,b=l[x+5]+(d[x+5]-l[x+5])*u,w=Math.sqrt(v*v+T*T+b*b)||1;f[m]=v/w,f[m+1]=T/w,f[m+2]=b/w}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(o,t);for(let{id:d,keys:u,weights:p,blend:f}of l)for(let h=0;h<3;h++){let c=0;for(let m=0;m<4;m++)c+=(a.x[u[m]*3+h]-a.rest[u[m]*3+h])*p[m];r[d*3+h]=this.rest[d*3+h]+c*f,s[d*3+h]=this.restNormal[d*3+h]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),_p(this.normal.array,this.joined||=Rp(this.rest,this.mesh.geometry.index.array))}}}function Lp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Z(.9207,.3903,0)}},s=e;function a(g,S){let y=Math.sin(g*127.1+S*311.7)*43758.5453;return y-Math.floor(y)}let l=new Float64Array(256*6).fill(NaN);function d(g,S,y){l[g]=S,l[g+1]=y,l[g+2]=a(S,y),l[g+3]=a(S+1,y),l[g+4]=a(S,y+1),l[g+5]=a(S+1,y+1)}function u(g,S){let y=((S&15)*16+(g&15))*6;return(l[y]!==g||l[y+1]!==S)&&d(y,g,S),y+2}function p(g,S){let y=Math.floor(g),i=Math.floor(S),M=g-y,z=S-i;M=M*M*(3-2*M),z=z*z*(3-2*z);let E=u(y,i),k=l[E],R=l[E+1],D=l[E+2],B=l[E+3];return(k*(1-M)+R*M)*(1-z)+(D*(1-M)+B*M)*z}let f=new Float64Array(8),h=(g,S)=>{f[g]=l[S],f[g+1]=l[S+1],f[g+2]=l[S+2],f[g+3]=l[S+3]},c=ts.toHalfFloat;function m(){let g=0,S=0;for(;g===0;)g=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Be(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+y*Math.sqrt(g)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,S,y,i){return x.x=g,x.y=S,x.z=y,this.atPoint(x,i)},atPoint({x:g,y:S,z:y},i){let M=this.dir,z=g*M.x+y*M.y-this.adv,E=-g*M.y+y*M.x,k=p(z*.04,E*.1),R=p(z*.17+7.3,E*.24-3.1),D=.45+1*k+.35*(R-.5),B=.55+.45*Math.min(Math.max((S-s+.4)/5,0),1),L=this.U*D*B,_=(R-.5)*.45,A=Math.cos(_),H=Math.sin(_);return i.x=L*(M.x*A-M.y*H),i.y=L*(M.x*H+M.y*A),i}},T={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Be},uSize:{value:new Be(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let y=0;y<this.H;y++)for(let i=0;i<this.W;i++)this.w0[y*this.W+i]=2*Math.PI*(1.15+.09*(p(i*.11,y*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new nr(this.data,this.W,this.H,Zr,tr),this.tex.minFilter=this.tex.magFilter=mn,this.tex.wrapS=this.tex.wrapT=vi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:S,H:y,d:i,v:M,w0:z,data:E}=this,k=this.uSize.value.x/S,R=this.uSize.value.y/y,D=this.uMin.value.x,B=this.uMin.value.y,L=.38,_=.7,A=.16,H=3,C=v.dir.x,P=v.dir.y,G=v.adv,K=v.U,j=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),oe=.35,J=(1-oe)*1.05*v.mean*v.mean*j*j,ee=_*J*C,ae=_*J*P,te=_*oe,ne=NaN,X=NaN,U=NaN,q=NaN;for(let W=0;W<y;W++){let I=B+(W+.5)*R,N=I*P,O=I*C;for(let F=0;F<S;F++){let Y=W*S+F,Q=Y*2,se=D+(F+.5)*k,ie=se*C+N-G,ge=-se*P+O,de=ie*.04,xe=ge*.1,Ee=Math.floor(de),he=Math.floor(xe);de-=Ee,xe-=he,de=de*de*(3-2*de),xe=xe*xe*(3-2*xe),(Ee!==ne||he!==X)&&(ne=Ee,X=he,h(0,u(Ee,he)));let ze=(f[0]*(1-de)+f[1]*de)*(1-xe)+(f[2]*(1-de)+f[3]*de)*xe;de=ie*.17+7.3,xe=ge*.24-3.1,Ee=Math.floor(de),he=Math.floor(xe),de-=Ee,xe-=he,de=de*de*(3-2*de),xe=xe*xe*(3-2*xe),(Ee!==U||he!==q)&&(U=Ee,q=he,h(4,u(Ee,he)));let ye=(f[4]*(1-de)+f[5]*de)*(1-xe)+(f[6]*(1-de)+f[7]*de)*xe,De=K*(.45+1*ze+.35*(ye-.5))*j,He=(ye-.5)*.45,Zt=Math.cos(He),rt=Math.sin(He),At=De*(C*Zt-P*rt),Io=De*(C*rt+P*Zt),qo=Math.sqrt(At*At+Io*Io),pe=z[Y],qe=F>0?Q-2:Q,st=F<S-1?Q+2:Q,vt=W>0?Q-2*S:Q,ft=W<y-1?Q+2*S:Q,xt=i[qe]+i[st]+i[vt]+i[ft]-4*i[Q],Lt=i[qe+1]+i[st+1]+i[vt+1]+i[ft+1]-4*i[Q+1],Rt=ee+te*qo*At-pe*pe*i[Q]-2*L*pe*M[Q]+H*xt,Ye=ae+te*qo*Io-pe*pe*i[Q+1]-2*L*pe*M[Q+1]+H*Lt;M[Q]+=Rt*g,M[Q+1]+=Ye*g,i[Q]+=M[Q]*g,i[Q+1]+=M[Q+1]*g;let Ft=Math.sqrt(i[Q]*i[Q]+i[Q+1]*i[Q+1]);Ft>A&&(i[Q]*=A/Ft,i[Q+1]*=A/Ft),E[Y*4]=c(i[Q]),E[Y*4+1]=c(i[Q+1]),E[Y*4+2]=c(qo)}}this.tex.needsUpdate=!0}},b=new Be,w=Ap(We,(g,S,y)=>(v.at(g,S,y,b),[b.x,b.y]),n?null:{url:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:T,Cloth:w}}function Hp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,l=0,d=0,u="loading",p=c=>{if(!Number.isFinite(c))return;a=Math.max(a,Math.min(1,c));let m=a===1?100:Math.min(99,Math.round(a*100));m!==s&&(s=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},f=c=>{Number.isFinite(c)&&(l=Math.max(l,c),p(l))},h=c=>{clearInterval(d),d=setInterval(()=>{if(a>=c-5e-4){clearInterval(d);return}p(Math.max(l,a+(c-a)*.08))},120)};return p(.02),e(c=>{if(c.type==="progress"&&c.total)f(.02+.43*Math.min(1,c.loaded/c.total));else if(c.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[c.stage];m&&typeof c.frac=="number"?(clearInterval(d),f(m[0]+(m[1]-m[0])*Math.min(1,c.frac))):m&&(f(m[0]),h(c.stage==="warming"?.855:m[1]))}else c.type==="ready"&&(clearInterval(d),f(1))}),addEventListener("message",c=>{c.origin!==location.origin||c.source!==window.parent||!c.data||u==="done"||c.data.isola==="progress"&&typeof c.data.f=="number"&&f(Math.min(.99,c.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Dp=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Bp=e=>Math.atan2(Math.sin(e),Math.cos(e)),T4=1.9;function Cp({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:l,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},p=(q=innerWidth/innerHeight)=>{let W=Dp((q-.5)/1.1),I=u.tall,N=u.wide,O=I.fov+(N.fov-I.fov)*W,F=2*Math.atan(Math.tan(u.open*Math.PI/180)/q)*180/Math.PI;return{fov:Math.min(O,Math.max(32,F)),pitch:I.pitch+(N.pitch-I.pitch)*W}},f=0,h=q=>{q===f&&!q||(f=q,d(q,p().fov,u.near))},c=null,m=[],x="free",v=null,T=new xf,b=new Be;function w(q){q.updateWorldMatrix(!0,!1);let W=q.geometry;W.boundingBox||W.computeBoundingBox();let I=W.boundingBox.clone(),N=W.attributes.position,O=-1/0,F=new Z,Y=(I.max.x-I.min.x)*.2,Q=(I.min.z+I.max.z)/2;if(N&&N.array)for(let de=0;de<N.count;de++)F.fromBufferAttribute(N,de),Math.abs(F.x)<Y&&F.z>Q&&F.y>O&&(O=F.y);Number.isFinite(O)||(O=I.min.y+(I.max.y-I.min.y)*.4);let se=q.matrixWorld.clone(),ie=new Z(0,O,Q+(I.max.z-Q)*.15).applyMatrix4(se),ge=new Z().setFromMatrixColumn(se,2);ge.y=0,ge.normalize(),c={mat:se,inv:se.clone().invert(),bb:I,seat:ie,fwd:ge}}function g(q,W=0){q.updateWorldMatrix(!0,!1);let I=q.geometry;I.boundingBox||I.computeBoundingBox();let N=I.boundingBox.clone();W&&N.expandByScalar(-W),m.push({inv:q.matrixWorld.clone().invert(),bb:N})}let S=new Z,y=new Z,i=new at,M=new ef,z=new Z;function E(q,W,I,N,O){if(S.copy(I.origin).applyMatrix4(q),y.copy(I.direction).transformDirection(q),i.copy(W),N){let F=new Z().setFromMatrixColumn(O,0).length(),Y=new Z().setFromMatrixColumn(O,1).length(),Q=new Z().setFromMatrixColumn(O,2).length();i.min.x-=N/F,i.max.x+=N/F,i.min.y-=N/Y,i.max.y+=N/Y,i.min.z-=N/Q,i.max.z+=N/Q}return M.set(S,y),M.intersectBox(i,z)?z.applyMatrix4(q.clone().invert()).distanceTo(I.origin):1/0}function k(q,W,I){if(!c||!l())return!1;let N=t.getBoundingClientRect();b.set((q-N.left)/N.width*2-1,-((W-N.top)/N.height)*2+1),e.updateMatrixWorld(),T.setFromCamera(b,e);let O=T.ray,F=c.seat.distanceTo(O.origin),Y=N.height/2/Math.tan(e.fov*Math.PI/360),Q=Math.max(.05,(I?14:4)*F/Y),se=E(c.inv,c.bb,O,Q,c.mat);if(!Number.isFinite(se))return!1;for(let ie of m)if(E(ie.inv,ie.bb,O,0,null)<se-.3)return!1;if(s()){let ie=s(),ge=O.origin.x-ie.x,de=O.origin.z-ie.z,xe=O.direction.x,Ee=O.direction.z,he=xe*xe+Ee*Ee,ze=2*(ge*xe+de*Ee),ye=ge*ge+de*de-.6*.6,De=ze*ze-4*he*ye;if(he>1e-9&&De>0){let He=(-ze-Math.sqrt(De))/(2*he);if(He>0&&He<se-.3&&O.origin.y+O.direction.y*He<ie.top)return!1}}return!0}let R=(q,W,I,N=new Z)=>N.set(c.seat.x+c.fwd.x*I-c.fwd.z*q,c.seat.y+W,c.seat.z+c.fwd.z*I+c.fwd.x*q),D=()=>Math.atan2(-c.fwd.x,-c.fwd.z);function B(q,W,I=new Z){R(0,u.up+Math.sin(W)*u.nod,u.ahead,I);let N=u.lean+u.dip*Dp((-W-.15)/.75);return I.x+=Math.sin(q)*N,I.z+=Math.cos(q)*N,I}let L=()=>{let q=D(),{pitch:W}=p();return{pos:B(q,W),yaw:q,pitch:W}};function _(){let q=new Z;c.mat.decompose(new Z,new Jt,q);let W=c.seat.clone().applyMatrix4(c.inv),I=R(0,0,(c.bb.max.z-W.z)*q.z+T4+.35),N=s();if(N){let O=I.x-N.x,F=I.z-N.z,Y=Math.hypot(O,F);if(Y<N.r+.2){let Q=(N.r+.2)/Math.max(Y,.001);I.x=N.x+O*Q,I.z=N.z+F*Q}}return I.y=Math.max(1.2,r(I.x,I.z)+1.8),{pos:I,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let A=q=>(q=Math.pow(q,.85),q*q*q*(q*(6*q-15)+10));function H(q){let W=0;for(let Q=1;Q<q.length;Q++)W+=Math.hypot(q[Q].x-q[Q-1].x,q[Q].z-q[Q-1].z);let I=Math.min(600,Math.max(8,Math.ceil(W/.08))),N=W/I,O=[q[0]],F=1,Y=0;for(let Q=1;Q<I;Q++){let se=q[F-1],ie=q[F],ge=Math.hypot(ie.x-se.x,ie.z-se.z);for(;Q*N-Y>ge&&F<q.length-1;)Y+=ge,F++,se=ie,ie=q[F],ge=Math.hypot(ie.x-se.x,ie.z-se.z);let de=(Q*N-Y)/(ge||1);O.push({x:se.x+(ie.x-se.x)*de,z:se.z+(ie.z-se.z)*de})}if(O.push(q.at(-1)),q.length>2)for(let Q=Math.ceil(2*(.4/N)**2)+6;Q--;){let se=O[0];for(let ie=1;ie<I;ie++){let ge=O[ie];O[ie]={x:ge.x*.5+(se.x+O[ie+1].x)*.25,z:ge.z*.5+(se.z+O[ie+1].z)*.25},se=ge}}return{p:O,L:W}}let C=.8,P=new Z;function G(q,W,I,N,O=Bp(W.yaw-n.yaw)){let F=(N==="seated"?n.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),v={lens:f,T:I,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:O,end:W,way:I?H([{x:e.position.x,z:e.position.z},...q,{x:W.pos.x,z:W.pos.z}]):null,coast:F,t:0,next:N}}function K(q){let W=q.x-c.seat.x,I=q.z-c.seat.z,N=c.fwd,O=-W*N.z+I*N.x,F=W*N.x+I*N.z,Y=s(),Q=O<0?-1:1,se=[];if(F<.9&&!(Math.abs(O)<1.2&&F>.2)){if(Y){let ie=R(Q*2.1,0,-.3),ge=ie.x-q.x,de=ie.z-q.z,xe=Math.min(1,Math.max(0,((Y.x-q.x)*ge+(Y.z-q.z)*de)/(ge*ge+de*de||1)));Math.hypot(q.x+ge*xe-Y.x,q.z+de*xe-Y.z)<1.1&&(Q=-Q)}(Math.abs(O)<1.6||F<-.6)&&se.push(R(Q*2.15,0,-.3)),se.push(R(Q*1.35,0,.95))}else F>1.1&&se.push(R(Math.max(-.5,Math.min(.5,O)),0,.9));return{list:se,way:Q}}function j(){let{list:q,way:W}=K(e.position),I=L(),N=Bp(I.yaw-n.yaw);Math.abs(N)>2.6&&N*W>0&&(N-=W*2*Math.PI);let O=0,F=e.position;for(let Y of[...q,I.pos])O+=Math.hypot(Y.x-F.x,Y.z-F.z),F=Y;G(q,I,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(O,.62),2.2+.75*Math.abs(N))),"seated",N)}function oe(q){!c||x==="in"||x==="seated"||(x="in",a(!0),q?(G([],L(),0,"seated"),ee(0)):j())}function J(){if(x!=="seated"&&x!=="in")return;let q=x==="seated"||e.position.distanceTo(c.seat)<1.6,W=_(),I=q?[]:K(e.position).list;G(I,W,q?1.7:2.2,"free"),x="out",a(!1)}function ee(q){if(x!=="free"){if((x==="seated"||x==="in")&&o()&&J(),n.vel.set(0,0,0),v){let W=v;W.t=Math.min(W.T,W.t+q);let I=W.T>0?W.t/W.T:1,N=A(I),{from:O,end:F}=W;if(I<1){let{p:Y}=W.way,Q=W.t<C?W.t*(1-W.t/C)**3:0,se=N*(Y.length-1),ie=Math.min(Y.length-2,Math.floor(se)),ge=se-ie;P.copy(e.position),e.position.set(Y[ie].x+(Y[ie+1].x-Y[ie].x)*ge+W.coast.x*Q,O.y+(F.pos.y-O.y)*N,Y[ie].z+(Y[ie+1].z-Y[ie].z)*ge+W.coast.z*Q),q>0&&P.subVectors(e.position,P).divideScalar(q),n.yaw=O.yaw+W.turn*N,n.pitch=O.pitch+(F.pitch-O.pitch)*N}else e.position.copy(F.pos),n.yaw=O.yaw+W.turn,n.pitch=F.pitch,P.set(0,0,0);n.lookX=n.lookY=0,h(W.lens+((W.next==="seated"?1:0)-W.lens)*N),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),W.t>=W.T&&(x=W.next,v=null);return}x==="seated"&&(h(1),n.pitch=Math.max(u.down,Math.min(u.high,n.pitch)),B(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ae=null,te=0,ne=0,X=!1;t.addEventListener("pointerdown",q=>{q.isPrimary&&q.button===0&&(ae={id:q.pointerId,x:q.clientX,y:q.clientY,t:performance.now()})}),addEventListener("pointerup",q=>{let W=ae;if(ae=null,!W||q.pointerId!==W.id)return;let I=q.pointerType!=="mouse",N=I?12:6;Math.hypot(q.clientX-W.x,q.clientY-W.y)>N||performance.now()-W.t>600||x==="free"&&k(q.clientX,q.clientY,I)&&oe(!1)}),t.addEventListener("pointermove",q=>{if(q.pointerType!=="mouse"||q.buttons){X&&U(!1);return}let W=q.clientX,I=q.clientY,N=()=>{te=performance.now(),U(x==="free"&&k(W,I,!1))};clearTimeout(ne),performance.now()-te>60?N():ne=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>U(!1));function U(q){q!==X&&(X=q,document.body.classList.toggle("over-bench",q))}return{addBench:w,addOccluder:g,tick:ee,sit:oe,stand:J,pose:L,headAt:B,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,h(0),a(!1))},refit(){f&&d(f,p().fov,u.near)},lens:p,get state(){return x},ready:()=>!!c&&l(),far:q=>c?Math.hypot(q.x-c.seat.x,q.z-c.seat.z):1/0,get info(){return c&&{seat:c.seat.toArray(),fwd:c.fwd.toArray(),ground:r(c.seat.x,c.seat.z)}},LOOK:u}}function Pp(e,t){let n=e.matrixWorld.clone().invert(),o=new _e,r=Di(n),s=new eo,a=new at,l=new Z,d=new Z,u=[],p=new WeakMap;function f(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),l.setFromMatrixPosition(o);let T=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!T||l.y<.2||l.y>3.2)return 0;let b=t.z[T>0?1:0];if(Math.abs(l.z-b)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let w=0;w<4;w++)if(d.set(w&1?1:-1,w&2?1:-1,-1).applyMatrix4(o),(d.z-b)*T<.1||(d.sub(l),d.z*T>=0)||(d.multiplyScalar((b-.4*T-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return T}function h(v){v?.visible&&(v.visible=!1,u.push(v))}function c(v,T){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let b=p.get(v);b||(v.updateWorldMatrix(!0,!1),b=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),p.set(v,b)),(T>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&h(v)}function m(v,T,b,w,g){let S=f(v);if(S){if(h(T),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let y=t.z[S>0?1:0],i=(M,z)=>{!M.visible||!M.geometry.boundingBox||(a.copy(r.local(M,z)),S>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(M))};for(let{mesh:M,drift:z}of g)i(M,z);for(let M of b)i(M.mesh,1.05);for(let M of w)for(let z of M.meshes)i(z,1.05);return}for(let y of b)c(y.mesh,S);for(let y of w)for(let i of y.meshes)c(i,S)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:f,begin:m,end:x}}var k4="6.0.21",R4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Fp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var qp=typeof window>"u";function _4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Yn=(()=>{if(qp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=_4(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Wp=34962;function A4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Yn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Yn?.iOSVersion!==void 0&&Yn.iOSVersion>=14)){let l=B4(e);if(l==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===l);d.length&&(a=d)}}return a=D4(a,Yn?.iOSVersion,!!Yn?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var L4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function H4(e,t){let n=L4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function D4(e,t,n){if(!t)return e;let o=H4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function B4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Wp,r),e.bufferData(Wp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function C4(e,t,n){return t==="apple gpu"?A4(e,t,n):[t]}function Zs(e){"@babel/helpers - typeof";return Zs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Zs(e)}function P4(e,t){if(Zs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Zs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function F4(e){var t=P4(e,"string");return Zs(t)=="symbol"?t:t+""}function W4(e,t,n){return(t=F4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Np=class extends Error{constructor(...e){super(...e),W4(this,"name","OutdatedBenchmarksError")}};function N4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var r1=[],Op=[];function O4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,l=0,d,u,p=0,f=0;for(;p<o;)Op[p]=e.charCodeAt(s+p),r1[p]=++p;for(;f<r;)for(a=t.charCodeAt(s+f),d=f++,l=f,p=0;p<o;p++)u=a===Op[p]?d:d+1,d=r1[p],l=r1[p]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function I4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function q4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function G4(e){return e!=null}var Gp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${k4}/dist/benchmarks`}={})=>{let a={},l=!1;if(qp)return{tier:0,type:"SSR"};let{isIpad:d=!!Yn?.isIpad,isMobile:u=!!Yn?.isMobile,screenSize:p=window.screen,loadBenchmarks:f=async y=>{let[i,...M]=await fetch(`${s}/${y}`).then(z=>z.json());if(parseInt(i.split(".")[0],10)<4)throw new Np("Detect GPU benchmark data is out of date. Please update to version 4x");return M}}=n,{renderer:h}=n,c=y=>{let i=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let M of i)if(y.includes(M))return M};async function m(y){let i=c(y);if(!i)return;let M=`${u?"m":"d"}-${i}${d?"-ipad":""}.json`,z=a[M]=a[M]??f(M),E;try{E=await z}catch(j){if(j instanceof Np)throw j;l=!0;return}let k=N4(y),R=E.filter(([,j])=>j===k);R.length||(R=E.filter(([j])=>j.includes(y)));let D=R.length;if(D===0)return;let B=I4(y),[L,,,,_]=D>1?R.map(j=>[j,O4(B,j[2])]).sort(([,j],[,oe])=>j-oe)[0][0]:R[0],A=Number.MAX_VALUE,H,{devicePixelRatio:C}=window,P=p.width*C*p.height*C;for(let j of _){let[oe,J]=j,ee=oe*J,ae=Math.abs(P-ee);ae<A&&(A=ae,H=j)}if(!H)return;let[,,G,K]=H;return[A,G,L,K]}let x=(y,i,M,z,E)=>({device:E,fps:z,gpu:M,isMobile:u,tier:y,type:i}),v,T="";if(h)h=Fp(h),v=[h];else{let y=o||q4(Yn?.isSafari12,r);if(!y)return x(0,"WEBGL_UNSUPPORTED");let i=Yn?.isFirefox?null:y.getExtension("WEBGL_debug_renderer_info");if(h=i?y.getParameter(i.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),!h)return x(1,"FALLBACK");T=h,h=Fp(h),v=C4(y,h,u)}if(!u&&h==="apple gpu")return x(Ip(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(v.map(m))).filter(G4).sort(([y=Number.MAX_VALUE,i],[M=Number.MAX_VALUE,z])=>y===M?i-z:y-M);if(!b.length){let y=h.replace(/,/g,""),i=R4.find(M=>y.includes(M));return i?x(0,"BLOCKLISTED",i):l?x(1,"BENCHMARK_FETCH_FAILED",`${h} (${T})`):x(1,"FALLBACK",`${h} (${T})`)}let[,w,g,S]=b[0];return w===-1?x(0,"BLOCKLISTED",g,w,S):x(Ip(w,u?e:t),"BENCHMARK",g,w,S)};function Ip(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var a1=5e4,Vp=e=>e.isInterleavedBufferAttribute?e.data:e,s1=e=>{let t=e.getWorldScale(new Z);return Math.max(t.x,t.y,t.z)||1};function Up(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(Vp(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(Vp(s)))&&o.push(r)}),o}function $p(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:l=new Set}){return new Promise((d,u)=>{let p;try{p=new Worker(n,{type:"module"})}catch(v){u(v);return}let f=[],h=performance.now(),c=0,m=(v,T,b,w)=>{let g=v.geometry,S=g.index,y=g.attributes.position;if(!S||!S.array||!y||g.groups.length)return;let i=y.count,M=new Float32Array(i*3);for(let E=0;E<i;E++)M[E*3]=y.getX(E),M[E*3+1]=y.getY(E),M[E*3+2]=y.getZ(E);let z=new Uint32Array(S.array);f.push({id:c,o:v,level:T,before:z.length/3,n:i}),p.postMessage({id:c++,index:z,positions:M,target:Math.max(3,Math.floor(z.length*b/3)*3),error:w/s1(v),lock:T==="near"},[z.buffer,M.buffer])};for(let v of e)m(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),s&&m(v,"far",s.ratio,s.error);if(s)for(let v of a)m(v,"far",s.ratio,s.error);if(!f.length){p.terminate(),d([]);return}let x=new Map;p.onerror=v=>{p.terminate(),u(v.error||new Error(v.message))},p.onmessage=({data:{id:v,index:T}})=>{if(x.set(v,T),x.size<f.length)return;p.terminate();for(let g of t)g.geometry.dispose();let b=new Map;for(let g of f){let S=x.get(g.id),y=new be(g.n<=65536?new Uint16Array(S):S,1),i=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(y),i.near=y):i.far=y;let M=b.get(g.o)||b.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);M[g.level==="near"?2:3]=S.length/3}for(let g of t)l.has(g.geometry)||ia(g,new Set);let w=[...b.values()];w.forEach(g=>g.push(Math.round(performance.now()-h))),d(w)}})}function jp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:s1(t)}})}function Kp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,l)=>{let d;try{d=new Worker(t,{type:"module"})}catch(c){l(c);return}let u=performance.now(),p=new Map,f=[];for(let c of e)if(c.before=c.index.length/3,f.push({j:c,ratio:n,error:o}),r)for(let m of r.errors)f.push({j:c,ratio:0,error:m,fine:!0});let h=f.length;if(!h){d.terminate(),a([]);return}d.onerror=c=>{d.terminate(),l(c.error||new Error(c.message))},d.onmessage=({data:{id:c,index:m}})=>{let{j:x,error:v,fine:T}=f[c],b=new be(x.n<=65536?new Uint16Array(m):m,1),w=p.get(x)||p.set(x,[x.o.name,x.before,0]).get(x),g=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(T?((w.fine||={})[v]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:v,index:b}),g.fine.sort((S,y)=>S.error-y.error))):(g.far=b,w[2]=m.length/3),--h===0){if(d.terminate(),r)for(let{o:y}of e){let{near:i,fine:M}=y.userData.lod;M&&s(()=>l1(y,r.moving.includes(y)?M.at(-1).index:i))}let S=[...p.values()];S.forEach(y=>y.push(Math.round(performance.now()-u))),a(S)}},f.forEach(({j:c,ratio:m,error:x},v)=>{let T=f[v+1]?.j!==c,b=T?c.index:c.index.slice(),w=T?c.positions:c.positions.slice();d.postMessage({id:v,index:b,positions:w,target:Math.max(3,Math.floor(c.before*m)*3),error:x/c.scale,lock:!1},[b.buffer,w.buffer]),T&&(c.index=c.positions=null)})})}var V4=e=>{let t=e.getWorldScale(new Z),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function i1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let l=0,d=0;l<o;l++)for(let u=0;u<s.itemSize;u++)a[d++]=s.getComponent(l,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:s1(t),stretch:V4(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function c1(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==Jr.prototype.onBeforeRender||o.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===yi)||s(a)||n(a)||r.push(a)}),r}function Xp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(f){s(f);return}let l=[],d=performance.now(),u=0,p=()=>{let{o:f,index:h,positions:c,attributes:m,scale:x,stretch:v}=e[u];a.postMessage({mesh:{index:h,positions:c,attributes:m,scale:x,stretch:v,errors:n,keep:f.userData.keepThin??.5}})};a.onerror=f=>{a.terminate(),s(f.error||new Error(f.message))},a.onmessage=({data:f})=>{let h=e[u],c=h.o.userData.lod||={near:h.o.geometry.index,far:null,on:"near"},m=c.near.count,x=[h.o.name,h.index.length/3,m/3];f.forEach((v,T)=>{v.length>m/1.5||(m=v.length,x.push(m/3),(c.fine||=[]).push({error:n[T],index:new be(h.n<=65536?new Uint16Array(v):v,1)}))}),l.push(x),o(h),h.index=h.positions=h.attributes=null,++u<e.length?p():(a.terminate(),l.ms=Math.round(performance.now()-d),r(l))},p()})}function l1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Yp(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Gr({at:e=80,back:t=65}){let n=[],o=new Z,r=new Z;function s(h){h.geometry.boundingSphere||h.geometry.computeBoundingSphere(),n.push(h)}let a=!1;function l(h){a=!1;for(let c of n){let m=c.userData.lod;if(!m||!m.far)continue;o.copy(c.geometry.boundingSphere.center).applyMatrix4(c.matrixWorld),c.getWorldScale(r);let x=o.distanceTo(h.position)-c.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&x>e?(c.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&x<t&&(c.geometry.setIndex(m.near),m.on="near",a=!0)}}function d(h){return l(h),a}function u(){for(let h of n){let c=h.userData.lod;c&&c.far&&c.on==="near"&&h.geometry.setIndex(c.far)}}function p(){for(let h of n){let c=h.userData.lod;if(c&&c.far&&c.on==="near"){let m=c.drawn||c.near;h.geometry.index!==m&&h.geometry.setIndex(m)}}}function f(h,c,m=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let T=o.distanceTo(h.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=v.on==="far"?v.far:v.near;for(let{error:w,index:g}of v.fine)g.count<b.count&&T>(v.drawn===g?.9:1)*w*c/m&&(b=g);v.drawn=b,x.geometry.index!==b&&x.geometry.setIndex(b)}}return{add:s,update:d,meshes:n,mirror:u,main:p,eye:f}}var er=typeof WebAssembly=="object"&&pc.supported,on=er?pc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;er||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Oo="v845",f3="v797",u3,U4=new Promise(e=>{u3=e}),et=new URLSearchParams(location.search).has("dev");et&&document.body.classList.add("dev");var d3=Promise.resolve(zm).then(sd),Fe=new URLSearchParams(location.search),cn=matchMedia("(hover: none) and (pointer: coarse)").matches,nt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=nt;nt.slim=ru;var Te=(()=>{try{return new rf({powerPreference:cn?"high-performance":"default",antialias:Fe.has("aa"),preserveDrawingBuffer:Fe.has("capture")})}catch(e){throw Xn("This browser could not start WebGL 2 for the island."),e}})();Te.debug.checkShaderErrors=et;var{WORLD_URL:m3,GLB_URL:h3,GLB_ABS:x1,GLB_BYTES:Jp,MEADOW_URL:$4,MEADOW_ABS:p3,MEADOW_SOURCE:A1,MEADOW_REST_URL:j4,MEADOW_REST_ABS:v3}=ku(Fe,et,cn&&er);window.WORLD_URL=m3;var g1=()=>import("./ktx2-loader-DP73EJ3R.js"),y1=/island_world_phone/.test(h3)?g1():null;y1?.catch(()=>{});cn&&Yl(Te,4);Sf(Te,{size:cn?512:1024});var sc=Hp({onReport:km,onEnd:()=>{nn.readyAt||(nn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),y0?1800:300)}}),K4=performance.now(),x3=(async()=>{let e=y0?await Rm(x1,Oo,Jp):null;return Ci({url:h3,abs:x1,blob:e,size:Jp,cache:!m3&&!et&&!e?"background":!1},(t,n)=>jt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Xn("The island could not load."),null));Mh(Te);Te.shadowMap.enabled=!0;Te.shadowMap.type=q1;var Jn=!cn&&!Fe.get("tier")&&!Fe.has("capture")?await Gp({glContext:Te.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,L1=!!(Jn&&Jn.type==="BENCHMARK"&&Jn.tier<=1),X4=L1||!er;er||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Jn&&console.info(`gpu: ${Jn.gpu||"?"} rank ${Jn.tier} (${Jn.type})${Jn.fps?" (~"+Jn.fps+" fps in the table)":""}${L1?" - the light tier":""}`);var g3=!1,ln=sp({renderer:Te,q:Fe,touchFirst:cn,dev:et,knobs:nt,mirrorTarget:()=>sn&&sn.getRenderTarget(),onDprChange:()=>{g3&&xo.resize()},light:X4,hooks:{samples:e=>{let t=xo.samples;return xo.setSamples(e),t},kuwHalf:e=>{let t=xo.kuwaharaHalf;return xo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=fi.value;return fi.value=e,Li({near:e,far:lc.value,from:Kr.value.x,to:Kr.value.y,feet:fc.value}),t}}}),Se=ln.memory,nn=ln.TIER;Se&&Yl(Te,4);window.TIER=nn;window.applyDpr=ln.applyDpr;Object.assign(Te.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Te.setDrawingBufferSize(innerWidth,innerHeight,ln.fitDpr(ln.dpr));addEventListener("resize",ln.requestResize);Te.toneMapping=X1;Te.outputColorSpace=hn;document.getElementById("app").appendChild(Te.domElement);var ke=new _n;Fe.has("noorder")||pu(We,Te,ke);var w1=null,oo=fh(),y3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ai?.from(e.position)?ai:null},Y4=eh(ke,fr,nt,y3,()=>M1,oo,e=>nt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>w1?.from(e.position)?w1:null);ke.background=new Ie("#8b95ab");ke.fog=new af("#98a0b2",900,3400);var w3={value:null},di={value:new Z(.84,.242,.485).normalize()},H1={value:1},zr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Oo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return ad(await e.arrayBuffer())}).catch(e=>{throw Xn("The island could not load."),e});w1=mh(zr.island);var Ka={...zr.profile,originalGround:zr.ground},fo=Vf?Uf(zr.island,.02,{trunk:so}):null,b3=Ka.offsets[ue.nodes.house],Le={state:"idle",pending:!1,door:null,load:()=>{}},Ot={value:1};for(let e of Object.values(g0.views))for(let t of["eye","target"])e[t][1]+=b3;var jr=[],ic={value:new mf().load("./interior-warm.webp?v="+f3)};Se&&(ic.value.userData.halved=!0);jr.push(ic.value);ic.value.colorSpace=hn;var mi=Fe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Z4=!Se&&(!mi||et||Fe.has("capture")),Tn=Rf({scene:ke,build:f3,phone:Se&&!(et&&Fe.get("phonesky")==="0"),visibleSun:di,visibleSunOn:H1,billow:Z4,still:mi,halve:e=>{Se?Bi(e,1024):et&&Fe.get("sky")==="half"&&Bi(e,1024)}});jr.push(Tn.panoTex);Tn.billowTex&&jr.push(Tn.billowTex);w3.value=Tn.panoTex;window.SKY=Tn;var S3=Tp({canvas:Te.domElement}),{camera:Me,controls:D1,heroFov:M3,HORIZON:B1,applyHorizon:cc,LOOKAT:C1,setCamMode:E3,restoreHero:P1,restoreDefault:z3}=S3,F1=e=>(...t)=>(go.release(),e(...t));window.LOOKAT=F1(C1);window.restoreHero=F1(P1);window.restoreDefault=F1(z3);var{COLLIDE:No,groundY:bt,registerBox:e3,registerLine:Q4,buildGroundGrid:J4,collideCamera:T3}=rp({camera:Me,grid:zr.island}),oc=zh({groundY:bt});window.COLLIDE=No;window.groundY=bt;var rn=ap({camera:Me,controls:D1,groundY:bt,locked:()=>Le.pending,canvas:Te.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{go.holds()||T3(e)},fov0:M3(innerWidth/innerHeight),touchFirst:cn,onHeroKey:()=>{go.release(),P1()}});S3.bindFly(rn);var{FLY:Mo,MOVE:b1,fly:k3,walk:R3}=rn;await new Promise(e=>setTimeout(e,0));var an=Md({scene:ke,camera:Me,groundY:bt,still:mi,lightTier:Se,wind:()=>Vt.gust.value});window.LIFE=an;await new Promise(e=>setTimeout(e,0));var _3=[],nc=null,f1=(e,...t)=>{nc?nc[e](...t):_3.push([e,t])},ey=()=>import("./songbird-7LSXVDUY.js").then(async({createSongbird:e})=>{let t=e({scene:ke,camera:Me,groundY:bt,obstacles:No,still:Fe.has("capture"),calm:mi&&!Fe.has("capture"),sunward:di,visitor:()=>({seated:go.state==="seated"||Pt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:sc.state==="done"}),hour:()=>Xa?.dark?1:0});for(let[n,o]of _3)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await Te.compileAsync(n,Me,ke);window.SONGBIRD=nc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=b1;var go=Cp({camera:Me,canvas:Te.domElement,FLY:Mo,groundY:bt,trunk:()=>No.trunk,moving:()=>rn.KEYS.w||rn.KEYS.a||rn.KEYS.s||rn.KEYS.d||!!(b1.f||b1.r),enabled:()=>sc.state==="done"&&Mo.on&&!Le.pending,lens:(e,t,n)=>{B1.hold=1-e;{let o=No.close?Xl:1.5;Me.near=o+(n-o)*Math.min(1,e*2.4)}Me.fov=Mo.fov0+(t-Mo.fov0)*e,cc()},onChange:e=>{document.body.classList.toggle("seated",e),ty(e)}});et&&(window.OPENING=sc,window.SEAT=go);var Xa=null,t3=null;function ty(e){if(Xa)return Xa.sit(e);!e||!Ya||(t3||=import("./hours-SOD6GPOA.js").then(({createHours:t})=>{let n=[];return ke.traverse(o=>{o.material?.name?.startsWith(ue.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:Te,scene:ke,camera:Me,sky:Tn,sea:sn,sun:$r,oilSun:pt,shadow:ot,post:xo,seat:go,groundY:bt,panes:n,home:ke.getObjectByName(ue.nodes.house),house:()=>window.HOUSE_WALK,warpAt:zo.has("warp")?o=>C3(o,ni):null,life:an,phone:Se,still:mi})}).then(t=>{Xa=t,et&&(window.HOURS=t),t.sit(go.state==="in"||go.state==="seated")}).catch(t=>{t3=null,console.warn("the hours did not load",t)}))}var u1=null,d1=!1;function oy(){let e=go.far(Me.position);if(u1)return u1.near(e);d1||e>16||!go.ready()||(d1=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{u1=t({seat:go,touch:cn,taken:()=>!!Pt?.busy||!!window.HOUSE_WALK?.walking||ar().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{d1=!1}))}var Qs=[],ri=[],lo=[an.insects.mesh,an.insects.wings],S1,M1=[],ai=null,j0=null,Mr=Gr({at:38,back:32}),J0=Gr({at:54,back:51}),ti=Gr(Se?{at:45,back:40}:{at:90,back:80}),Mn=Se&&er&&!Fe.has("fulldetail")?[]:null,qa=Se&&er&&!Fe.has("fulldetail"),Ua=!Se&&er&&!(et&&Fe.get("mirrorlod")==="0")?[]:null,ny=[.003,.01],E1=Ua?Gr({at:1/0,back:-1/0}):null,W1=Se&&!Fe.has("fullmeadow"),Ho=[],sn=null,Ya=null,A3=Ui(2.45,Ka),{WIND:Vt,Wind:li,Grass:Gt,Cloth:lt}=Lp({islandTop:A3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Oo,import.meta.url).href,syncCloth:Fe.has("syncCloth"),field:Se?[96,48]:[160,80]}),{Tree:Yt,TREE_VOLUME:K0,LEAF_CUTOUT:o3,BARK_DECL:ry,BARK_GIRTH:ay,bleedLeafAtlas:sy}=yp({wind:()=>li,collide:No}),iy=fetch("./crown.bin?v="+Oo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),cy=fetch("./tree-foot.bin?v="+Oo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),ly={value:new Ie(.269,.1863,.1262)},n3=null,zn=null,Za=yh(Se?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),lc={value:Se?.06:.25},Kr={value:new Be(Se?6:5,Se?60:38)},fi={value:Se?.2:1},L3={value:Se?2.04:1e3},fc={value:Se?.26:0};Li({near:fi.value,far:lc.value,from:Kr.value.x,to:Kr.value.y,feet:fc.value});var uc=ou[Se?"phone":"desk"],H3={value:new Be(...uc.bare)},D3={value:new _t(...uc.kin)},fy={value:new Be(...uc.rise)};yc(uc.bare);et&&(window.NEARGRASS={BARE:H3,KIN:D3,setBare:yc,near:e=>{fi.value=e,Li({near:e,far:lc.value,from:Kr.value.x,to:Kr.value.y,feet:fc.value})}});var ec=Se?wh({near:.6,far:.3,from:40,to:90}):null,Zn=Se?Gr({at:80,back:65}):null,z1=Se?Gr({at:1/0,back:-1/0}):null,Js=null,oi=Yp(Fe.has("capture"));window.CROWN=zn;var Er={level:{value:.02}};qm(d3,Er.level);var ni=new at,pt=di,ot={map:{value:null},matrix:{value:new _e},size:{value:new Be(2048,2048)},on:{value:0},lite:{value:Se&&!Fe.has("fulldetail")&&!(et&&Fe.get("shlite")==="0")?1:0}},B3={value:0},rc={value:1},N1={value:Se?.35:.25},ac={c:{value:new Z},h:{value:new Z(1,1,1)}},$a=null,tn={c:{value:new _t(0,0,1,0)},half:{value:new Be(0,0)},hc:{value:new _t(0,0,1,0)},hh:{value:new Be(0,0)}};function C3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],l=r*o[0]+s*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),p=(w,g,S)=>{let y=Math.min(1,Math.max(0,(S-w)/(g-w)));return y*y*(3-2*y)},f=a/6.87,h=l/4.63,c=w=>Math.min(1.2,Math.max(-1.2,w)),m=-.16*(1-f*f)*p(.45,1,u)+.045*Math.sin(f*5.1+1.3)*p(.4,.62,u),x=.055*u*(.6+.4*Math.sin(f*2.3+.7))*c(h),v=.04*u*(.6+.4*Math.sin(h*2.9+2.1))*c(f),T=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,b=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new Z(T,m,b)}var uy={value:Or.points.slice(0,-1).map((e,t)=>new _t(...e,...Or.points[t+1]))},dy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ts}
  ${d0}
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
  const float ISLAND_TOP = ${A3.toFixed(2)};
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
`,r3=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,my=`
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
  #endif`,hy=Se?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); } }`,py="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ga(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,l=null){let[d,u,p]=o.map(f=>f.toFixed(4));e.onBeforeCompile=f=>{(t==="blade"||t==="tree")&&(f.uniforms.uGardenBrush=Ko()),f.uniforms.uWt=Vt.t,t==="blade"&&(f.uniforms.uWindMean=Vt.spd,f.uniforms.uGustDir=Vt.gust,f.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+f.vertexShader),t==="tree"&&l&&Object.assign(f.uniforms,l),f.uniforms.uMirror=B3,f.uniforms.uLod=rc,f.uniforms.uLodFar=lc,f.uniforms.uLodNear=fi,f.uniforms.uLodFeet=fc,f.uniforms.uLodRamp=Kr,f.uniforms.uWidenMax=L3,f.uniforms.uBare=H3,f.uniforms.uKin=D3,f.uniforms.uRise=fy,f.uniforms.uMirrorKeep=N1,f.uniforms.uMirrorScale=au,f.uniforms.uStepC=tn.c,f.uniforms.uStepHalf=tn.half,f.uniforms.uHouseC=tn.hc,f.uniforms.uHouseHalf=tn.hh,fo&&(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,fo.uniforms),f.vertexShader=lr+Ln+(t==="blade"?Ri:"")+f.vertexShader,f.fragmentShader=lr+Ln+f.fragmentShader),t==="tree"&&(f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(f.vertexShader=i2+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(f.vertexShader=Ed+f.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(f.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+f.vertexShader),t==="petal"&&n&&(f.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+f.vertexShader),t==="petal"&&s&&(f.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.fragmentShader.replace("#include <map_fragment>",""),f.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+f.vertexShader,f.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+f.vertexShader),t==="blade"&&r&&(f.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+f.vertexShader),t==="blade"&&s&&a?(f.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+f.vertexShader,f.uniforms.uRootC=ac.c,f.uniforms.uRootH=ac.h,f.vertexShader=f.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(f.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+f.vertexShader),f.uniforms.uGrassLean=Gt.uLean,f.uniforms.uGrassFlut=Gt.uFlut,f.uniforms.uGrassTex=Gt.uTex,f.uniforms.uGrassMin=Gt.uMin,f.uniforms.uGrassSize=Gt.uSize,f.uniforms.uTrunk=Yt.uTrunk,f.uniforms.uBranch=Yt.uBranch,t==="tree"&&(f.uniforms.uGustDir=Vt.gust),f.uniforms.uTreeBase=Yt.uBase,f.uniforms.uTreeH=Yt.uHeight,f.uniforms.uFlutter=Yt.uFlutter,f.uniforms.uTreeC=Yt.uCentre,f.uniforms.uTreeW=Yt.uWidth,f.uniforms.uLeafScale=Za.uniforms.uLeafScale,f.uniforms.uShMatrix=ot.matrix,f.uniforms.uShMap=ot.map,f.uniforms.uShSize=ot.size,f.uniforms.uShOn=ot.on,f.uniforms.uShLite=ot.lite,(t==="blade"||t==="petal")&&(Object.assign(f.uniforms,oc.uniforms),f.vertexShader=`#define HAS_PART
`+_0()+f.vertexShader),t==="blade"&&(f.uniforms.uBladeSun=pt,f.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+r3+ks+f.vertexShader,f.fragmentShader=r3+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+f.fragmentShader),t!=="tree"&&(f.uniforms.uRearEntry=uy,f.uniforms.uRearEntryBounds={value:new _t(Math.min(...Or.points.map(h=>h[0]))-.6,Math.min(...Or.points.map(h=>h[1]))-.6,Math.max(...Or.points.map(h=>h[0]))+.6,Math.max(...Or.points.map(h=>h[1]))+.6)},f.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&fo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${Hu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),f.fragmentShader=po+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${my}
         diffuseColor.rgb*=vDeep;
         ${py}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),f.vertexShader=dy+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${u}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${d}, ${u}, ${p});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${u},${p});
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
                 vec2 dsp = dspW / vec2(${d}, ${p});`:`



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
                 ${t==="blade"?hy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${gc[0].toFixed(1)}, ${gc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${p};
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
                 vec2 dsp = dspW / vec2(${d}, ${p});`}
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ui=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));on.useWorkers?.(ui);var T1=1,vy=()=>{T1++===0&&on.useWorkers?.(ui);let e=!0;return()=>{e&&--T1===0&&on.useWorkers?.(0),e=!1}},P3=new MessageChannel,F3=[];P3.port1.onmessage=()=>F3.shift()();var Qn=()=>new Promise(e=>{F3.push(e),P3.port2.postMessage(0)}),k1=0,En=async e=>{performance.now()-k1<4||(e&&jt(e),await Qn(),k1=performance.now())},Pe={t0:K4,tiles:0};if(et){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Pe[o+"First"]||(Pe[o+"First"]=a),Pe[o+"N"]=(Pe[o+"N"]||0)+1;let l=r.apply(this,s);return l&&l.then?l.then(d=>(Pe[o+"Last"]=performance.now(),d)):l})};e(on,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var si=new ki().setMeshoptDecoder(on),ii=y1?new(await y1).KTX2Loader().setWorkerLimit(ui).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Te):null;ii&&(si.setKTX2Loader(ii),ii.init());var dt=Fe.get("fish")!=="0"?s2({scene:ke,time:Vt.t,light:e=>_o(e,pt,ot,Ot)}):null;dt&&lo.push(dt.group);var R1=[],m1=[],Pt=null,tc=await x3;x3=null;jt({type:"stage",stage:"decoding"});Pe.fetched=performance.now();var xy=et&&Fe.has("meadowrest")&&!A1&&!W1,W3=()=>Promise.all([Ci({url:$4,abs:p3,cache:"background"},()=>{}),xy?Ci({url:j4,abs:v3,cache:"background"},()=>{}):null]);async function a3([e,t],n){Pe.meadowFetched=performance.now();let o={rest:t,twins:t?0:W1?$l:65536,workerUrl:new URL("./meadow-worker.js?v="+Oo,import.meta.url).href,workers:n},r=A1?si:new ki().register(s=>o.plugin=new N0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Pe.meadowDecode=Math.round(o.plugin.ms)),Pe.meadowParsed=performance.now(),s}finally{o.rest=null}}var X0,ja=tc&&W3();ja&&ja.catch(()=>{});tc&&si.parse(tc,"./",async e=>{tc=null,Pe.parsed=performance.now(),!A1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Fe.has("interior")&&!navigator.connection?.saveData&&(X0=ja.then(i=>a3(i,1)),X0.catch(()=>{}),ja=null),await U4,jt({type:"stage",stage:"building",frac:0}),await Qn();let t=e.scene;e=null,zd(t,We,Ka);let n=t.getObjectByName(ue.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let i=[];t.traverse(M=>{M.isMesh&&M.userData.lodOf!==void 0&&i.push(M)});for(let M of i){let z=s.get(M.userData.lodOf)||{};z[M.userData.lodLevel]=M.geometry.index,s.set(M.userData.lodOf,z),M.removeFromParent()}i.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=i=>{let M=i;for(;M.parent;)M=M.parent;return M},l=async i=>{if(!i.isMesh)return;let M=i.geometry.userData&&i.geometry.userData.quant;if(M&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let te=performance.now();for(let[U,q]of Object.entries(M)){let W=performance.now(),I=U==="POSITION"?"position":U==="TEXCOORD_0"?"uv":U.startsWith("TEXCOORD_")?"uv"+U.slice(9):U.toLowerCase(),N=i.geometry.attributes[I];if(!N)continue;let O=N.isInterleavedBufferAttribute?N.data.array:N.array;if(!(O instanceof Int16Array))continue;let F=N.itemSize,Y=N.count,Q=new Float32Array(Y*F),se=N.isInterleavedBufferAttribute?N.data.stride:F,ie=N.isInterleavedBufferAttribute?N.offset:0,ge=q.c,de=q.h.map(xe=>xe/32767);for(let xe=0;xe<Y;xe+=16384){xe&&await En();let Ee=Math.min(Y,xe+16384);for(let he=xe,ze=ie+xe*se;he<Ee;he++,ze+=se)for(let ye=0;ye<F;ye++){let De=O[ze+ye];Q[he*F+ye]=ge[ye]+de[ye]*(De<-32767?-32767:De)}}i.geometry.setAttribute(I,new be(Q,F)),et&&(Pe.dequantDetail=Pe.dequantDetail||[]).push([i.name,U,+(performance.now()-W).toFixed(1),N.isInterleavedBufferAttribute?"IL":"BA"])}let ne=i.material?.name;if(ne===ue.materials.houseRoofBoards&&p2(i.geometry.attributes.position),ne===ue.materials.houseRoofBoards&&(om(i.geometry),tm(i.geometry)),(ne===ue.materials.houseRoofBoards||ne===ue.materials.houseRoofEdgeTrim||ne?.startsWith(ue.prefixes.housePlaster))&&em(i.geometry.attributes.position),ne?.startsWith(ue.prefixes.housePlaster)){let U=Em(i.geometry);et&&U&&(Pe.posts=U),Mm(i.geometry,be)}let X=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),et&&(Pe.dequant=Pe.dequant||[]).push([i.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-X)])}if(i.material?.name?.endsWith(ue.substrings.oil)){if(!zn){i.visible=!1;return}i.geometry=i.material.name.includes(ue.substrings.leaf)?zn.leaf:zn.wood;for(let te=i;te&&te!==t;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(ue.substrings.clothes)){let te=i.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let ne=new Float32Array(te.count*3);for(let X=0;X<te.count;X++)for(let U=0;U<3;U++)ne[X*3+U]=te.getComponent(X,U);i.geometry.setAttribute("normal",new be(ne,3))}}if(i.name.includes(ue.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let te=i.matrixWorld.elements,ne=i.scale;i.geometry=f2(ne,Se,(X,U)=>bt(te[0]*X/ne.x+te[8]*U/ne.z+te[12],te[2]*X/ne.x+te[10]*U/ne.z+te[14])-te[13])}i.name.includes(ue.substrings.clothes)&&Ym(i,bt),i.material?.name===ue.materials.pier&&(i.geometry.dispose(),i.geometry=Km(Se)),i.material?.name===ue.materials.boat&&(i.geometry.dispose(),i.geometry=Om(Se));let z=i.material,E=z&&(z.emissiveMap||z.map)||null;E&&(E.colorSpace=hn,i.userData.uniformPlaster=!!z?.name?.startsWith(ue.prefixes.housePlaster),z?.name?.startsWith(ue.prefixes.housePart)&&(E.anisotropy=Math.min(8,Te.capabilities.getMaxAnisotropy()))),zo.has("warp")&&z?.name?.startsWith(ue.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),ni.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let k=!!i.geometry.attributes.color,R=!!z?.name?.includes(ue.substrings.bark),D=!!z?.name?.includes(ue.substrings.leaf),B=!!z?.name?.endsWith(ue.substrings.oil)&&(R||D);B&&D&&(E=Td());let L=Object.keys(ue.pictures).find(te=>E?.name===ue.pictures[te]);L&&(E=Rd(L),E.anisotropy=Math.min(8,Te.capabilities.getMaxAnisotropy()));let _=D,A=!_&&z&&z.name&&z.name.includes(ue.substrings.petal);if(i.name===ue.nodes.water){Ya=hp({renderer:Te,camera:Me,scene:ke,memoryTier:Se,time:Vt.t,shadow:ot,boatWaterline:d3,sun:pt,dev:et&&Fe.get("wdev")?Fe.get("wdev").split(","):[],ground:fo,mirror:{MIRROR:B3,MIRROR_KEEP:N1,LOD:rc,knobs:nt,applyBladeLod:wc,skip:Ho,leaf:Za,holdFrame:()=>(_1&1)===1,lods:Zn||E1}}),sn=Ya.mesh,an.setRipples(Ya.ripples),i.visible=!1,i.userData.replaced=!0;return}let H=new zt({map:E,vertexColors:_||R?k:k&&!E,side:Ze,fog:!0});H.name=z?.name||"",z?.name===ue.materials.pier&&Xm(H,Er.level),z?.userData.tint&&H.color.setRGB(...z.userData.tint);let C=z?.name===ue.materials.housePaintRetint||z?.name===ue.materials.houseRearDoor;if((C||z?.name?.startsWith(ue.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),w2(i.geometry.boundingBox,C)),(z?.name===ue.materials.boat||z?.name===ue.materials.rope)&&Vm(H,i,z.name===ue.materials.rope),!E&&!k&&z&&H.color.copy(z.emissive&&z.emissive.getHex()?z.emissive:z.color),(A||_)&&(i.renderOrder=1),_&&(i.userData.treeCards=!0),R&&(i.userData.treeBark=!0),_&&(H.alphaTest=.5,H.transparent=!1,E||console.warn("tree cards: no atlas texture in the GLB")),z?.name?.startsWith(ue.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let te=Qu(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(H.polygonOffset=!0,H.polygonOffsetFactor=1,H.polygonOffsetUnits=0,i.renderOrder=.5),H.onBeforeCompile=ne=>{ne.uniforms.uWindowSky=w3,ne.uniforms.uSkyShift=Tn.shift,ne.uniforms.uSkyNear=Tn.near,ne.uniforms.uVisibleSun=di,ne.uniforms.uVisibleSunOn=H1;let X=g0.materials[z.name]||{reflection:1,blur:1};ne.uniforms.uGlazing={value:new Be(X.reflection,X.blur)},ne.uniforms.uRoomPaint=ic,ne.uniforms.uDrape={value:te},ne.uniforms.uRoomSettings={value:new Be(X.interior||0,X.roomVariation||0)},ne.uniforms.uBlindOpening={value:X.blindOpening||0},ne.uniforms.uFrontDaylight={value:X.frontDaylight||0},ne.uniforms.uRoomSun=pt,ne.uniforms.uFrontGlazing={value:X.frontGlazing||0},ne.uniforms.uSideCurtains={value:X.sideCurtains||0},ne.uniforms.uGlazingLift={value:X.lift||0},ne.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ne.fragmentShader=zf+Tf+kf+ed+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${zo.has("house")?`{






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
          #include <opaque_fragment>`)},H.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&Q2(H,We,El,pt,ot,po,Ot);let P=!!z?.name?.startsWith(ue.prefixes.houseChimney),G=!!z?.name?.startsWith(ue.prefixes.houseFlashing);P&&(i.geometry.dispose(),i.geometry=If(Se)),(P||G)&&k2(H,We,pt,ot,po,Ot,G);let K=i.name.includes(ue.substrings.bench);K&&d2(H,pt,ot,po,Ot);let j=!!z?.name?.startsWith(ue.prefixes.houseGarden);if(j&&c0(H,pt,ot,po,Ot,null,z.name===ue.materials.doorStep),z?.name?.startsWith(ue.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=H,i.userData.basic=H,i.userData.oilTree=B,i.userData.keepPainted=j||K||P||G||i.userData.uniformPlaster||k&&!E||A||!B&&(R||D),Qs.push(i),F2(i.name,z?.name)){if(i.castShadow=!(Se&&(R||i.name.includes(ue.substrings.clothes))),i.receiveShadow=!0,Se&&(R||i.name.includes(ue.substrings.clothes))&&Ho.push(i),Se&&R&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),Se&&i.name.includes(ue.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(ue.substrings.house)?(e3(i,No.pad,"house"),go.addOccluder(i)):i.name.includes(ue.substrings.bench)&&e3(i,No.pad),i.name.includes(ue.substrings.bench)){let te=new Z(1,0,0).transformDirection(i.matrixWorld),ne=new Z(0,0,1).transformDirection(i.matrixWorld),X=i.geometry.boundingBox.getCenter(new Z).applyMatrix4(i.matrixWorld),U=i.geometry.attributes.position,q=new Z,W=-1e9;for(let N=0;N<U.count;N++)W=Math.max(W,q.fromBufferAttribute(U,N).applyMatrix4(i.matrixWorld).y);let I=new Map;for(let N=0;N<U.count;N++){if(q.fromBufferAttribute(U,N).applyMatrix4(i.matrixWorld),q.y<W-.12)continue;let O=q.clone().sub(X).dot(te),F=Math.round(O/.05),Y=I.get(F);(!Y||q.y>Y.y)&&I.set(F,{a:F*.05,y:q.y,f:q.clone().sub(X).dot(ne)})}f1("setPerch",{c:X,along:te,front:ne,bins:[...I.values()].sort((N,O)=>N.a-O.a)})}else i.name.includes(ue.substrings.clothes)&&Q4(i,op);i.name.includes(ue.substrings.bench)&&go.addBench(i)}else i.receiveShadow=!0;if(B&&D&&(i.receiveShadow=!0),i.name===ue.nodes.meadow||i.parent?.name===ue.nodes.meadow){let Ht=function(fe,Ve){let Ge=1/0,$=1/0,V=1/0,re=-1/0,ce=-1/0,le=-1/0;for(let ve=fe*3;ve<Ve*3;ve+=3){let we=qe[ve],Ke=qe[ve+1],Oe=qe[ve+2];Ge=Math.min(Ge,we),$=Math.min($,Ke),V=Math.min(V,Oe),re=Math.max(re,we),ce=Math.max(ce,Ke),le=Math.max(le,Oe)}return{min:[Ge,$,V],max:[re,ce,le]}},te=a(i).getObjectByName(ue.nodes.meadowTable),ne=te&&(te.geometry||te.children[0]?.geometry);if(!ne){console.warn("meadow repack: no WEB_meadow_table");return}let X=i.geometry,U=X.userData||{};jt({type:"stage",stage:"expanding"});let q=U.patterns||[],W={root:ne.attributes.position,col:ne.attributes.color||null,ph:ne.attributes._phase,cnt:ne.attributes._count,pat:ne.attributes._pattern},I=!!X.attributes.color,N=W.root.count,O=X.attributes.position.count,F=performance.now();te.updateWorldMatrix(!0,!1);let Y=(te.geometry?te:te.children[0]).matrixWorld,Q=new Z,se=Uint16Array.from({length:N},(fe,Ve)=>W.pat.getX(Ve)),ie=q.map(fe=>fe.join()===Hi),ge=q.map(fe=>fe.length/3),de=q.map(fe=>fe.join()===Hi?nu:fe),xe=Qf(X,i.scale,o,fo,dt?.footprint),Ee=W1,{fileStart:he,bph:ze,capacity:ye}=await Qh(W.cnt,W.ph,Ee,En),De=new Int16Array(ye*4),He=I?null:new Uint8Array(ye*3),Zt=new Uint16Array(ye),rt=0,At=q.map(fe=>Lh(Math.max(...fe)+1,fe,Hi)),Io=[],qo=[],pe=new Uint32Array(N+1),qe=new Float32Array(N*3);for(let fe=0;fe<N;fe++){(fe&16383)===0&&fe&&await En({type:"stage",stage:"expanding",frac:.6*fe/N});let Ve=Math.round(W.root.getX(fe)*32767),Ge=Math.round(W.root.getY(fe)*32767),$=Math.round(W.root.getZ(fe)*32767);Q.set(Ve,Ge,$).divideScalar(32767).applyMatrix4(Y),qe[fe*3]=Q.x,qe[fe*3+1]=Q.y,qe[fe*3+2]=Q.z;let V=he[fe+1]-he[fe],re=ze[fe];if(pe[fe]=rt,ze[fe]=re===65535?0:re,Ee&&ze[fe]>=$l)continue;let ce=xe(Q.x,Q.y,Q.z,he[fe],V,ze[fe]/65535),le=ce?V:Ee?0:V&1;if(!le)continue;let ve=ce?Yf(Q.x,Q.y,Q.z,o,bt,X.attributes.position,he[fe],i.scale):0;ce&&!At[se[fe]]&&(ve-=Dh(X.attributes.position,he[fe],V,Q.y+ve-bt(Q.x,Q.z),i.scale.y)),ce&&At[se[fe]]&&(Io.push(rt),qo.push(V),Hh(X.attributes.position,he[fe],V,Q.y,bt(Q.x,Q.z),i.scale)),ce&&(ve-=Bh(X.attributes.position,he[fe],V,Q.y+ve-bt(Q.x,Q.z),i.scale.y));let we=Ge+Math.round(ve*(32767/Y.elements[5])),Ke=Ah(ce,V===8&&ie[se[fe]]);for(let Oe=0;Oe<le;Oe++){let St=(rt+Oe)*4;De[St]=Ve,De[St+1]=we,De[St+2]=$,De[St+3]=Ke,Zt[rt+Oe]=re}if(He){let Oe=Math.round(W.col.getX(fe)*255),St=Math.round(W.col.getY(fe)*255),mt=Math.round(W.col.getZ(fe)*255);for(let no=0;no<le;no++)He[(rt+no)*3]=Oe,He[(rt+no)*3+1]=St,He[(rt+no)*3+2]=mt}rt+=le}pe[N]=rt,he[N]!==O&&console.warn("meadow repack: vertex count mismatch",he[N],O);let st=fe=>pe[fe+1]>pe[fe]&&De[pe[fe]*4+3]!==0;{let fe=new Z,Ve=new Jt,Ge=new Z;Y.decompose(fe,Ve,Ge),Math.abs(Ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),ac.c.value.copy(fe),ac.h.value.copy(Ge)}X.attributes._height&&!X.attributes._height4&&(X.setAttribute("_height4",X.attributes._height),X.deleteAttribute("_height"));let vt={},ft=fe=>{let Ve=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,Ge=fe.itemSize,$=fe.isInterleavedBufferAttribute?fe.data.stride:Ge,V=fe.isInterleavedBufferAttribute?fe.offset:0,re=new Ve.constructor(rt*Ge);for(let ce=0;ce<N;ce++){let le=pe[ce+1]-pe[ce];if(!le)continue;let ve=pe[ce]*Ge,we=he[ce]*$+V;for(let Ke=0;Ke<le;Ke++,ve+=Ge,we+=$)for(let Oe=0;Oe<Ge;Oe++)re[ve+Oe]=Ve[we+Oe]}return new be(re,Ge,fe.normalized)},xt=await Jh(X.attributes,pe,he,En,!Ee);if(xt){vt.position=xt.position,Ch(xt.position.array,Io,qo);for(let fe=0;fe<N;fe+=32768)Ph(xt.position.array,De,pe[fe],pe[Math.min(N,fe+32768)]),await En()}else for(let[fe,Ve]of Object.entries(X.attributes))vt[fe]=rt<O?ft(Ve):Ve;Ee&&await En(),vt._root3q=new be(De.subarray(0,rt*4),4,!0),vt._phase=new be(Zt.subarray(0,rt),1,!0),He&&(vt.color=new be(He.subarray(0,rt*3),3,!0));let Lt=(fe,Ve,Ge)=>fe.isInterleavedBufferAttribute?new ns(fe.data,fe.itemSize,fe.offset+Ve*fe.data.stride,fe.normalized):new be(fe.array.subarray(Ve*fe.itemSize,Ge*fe.itemSize),fe.itemSize,fe.normalized),Rt=ne.userData||{},Ye=Zm(vt,pe,i.scale,Y,L3.value,nt),Ft=Rt.bladeChunks&&Rt.bladeChunks.length?Rt.bladeChunks:[{bladeStart:0,bladeCount:N}],Dt=[];for(let fe=0;fe<Ft.length;fe++){let Ve=Ft[fe],Ge=Ve.bladeStart+Ve.bladeCount,{min:$,max:V}=Ht(Ve.bladeStart,Ge),re=Ve.max?[0,1,2].map(we=>Math.max(Ve.max[we]-V[we],$[we]-Ve.min[we],0)):[1,1,1],ce=Math.ceil(Ve.bladeCount/4),le=Ee?pe:he,ve=Ve.bladeStart;for(;ve<Ge;){let we=ve,Ke=0;for(;we<Ge&&we-ve<ce;){let Xe=le[we+1]-le[we];if(Ke+Xe>65535)break;Ke+=Xe,we++}we===ve&&(we=ve+1);let Oe=1048576,St=Ye(ve,we),{tileOf:mt}=St,no=new Float64Array(we-ve),Ut=0,fn=0,hi=0;for(let Xe=ve;Xe<we;Xe++)st(Xe)&&(no[Ut++]=(mt[Xe-ve]*65536+ze[Xe])*Oe+(Xe-ve),fn+=ge[se[Xe]]||0,hi+=de[se[Xe]]?.length||0);no.subarray(0,Ut).sort();let Qa=new Uint16Array(fn*3+hi),un=new Float32Array(Ut),Ne=new Uint32Array(Ut),gt=new Uint32Array(Ut),Qt=fn*3,Bt=pe[ve],Ct=pe[we],Go=0,Eo=0,dn=Qt;St.first=new Uint32Array(St.groups[0].length+1).fill(Ut),delete St.tileOf;for(let Xe=0;Xe<Ut;Xe++){let Do=ve+no[Xe]%Oe,Vo=ze[Do];for(;Eo<=mt[Do-ve];)St.first[Eo++]=Xe;let kn=q[se[Do]],Yr=pe[Do]-Bt;for(let Uo=0;Uo<kn.length;Uo++)Qa[Go++]=Yr+kn[Uo];un[Xe]=Math.fround(Vo/65535),Ne[Xe]=Go;let Ja=de[se[Do]];for(let Uo=0;Uo<Ja.length;Uo++)Qa[dn++]=Yr+Ja[Uo];gt[Xe]=dn}let{min:Xr,max:pi}=Ht(ve,we);for(let Xe=0;Xe<3;Xe++)Xr[Xe]-=re[Xe],pi[Xe]+=re[Xe];Dt.push({vA:Bt,vB:Ct,index:Qa,min:Xr,max:pi,lodR1:un,lodEnd:Ne,slimEnd:gt,whole:Qt,cells:St}),ve=we}await En({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/Ft.length})}te.removeFromParent(),ne.dispose(),Pe.meadow=performance.now(),console.info(`meadow repack: ${N} blades, ${rt+" of "+O+(Ee?" verts (phone: half the blades)":" verts")}, ${q.length} patterns, ${Dt.length} sub-chunks (uint16) expanded in ${(performance.now()-F).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Wt=new Z;i.matrixWorld.decompose(new Z,new Jt,Wt),H.vertexColors=!0,H.needsUpdate=!0,Ga(H,"blade",!0,Wt.toArray(),!0,!0,!0);let Nt=[];Dt.forEach((fe,Ve)=>{let Ge=new je;for(let[re,ce]of Object.entries(vt))Ge.setAttribute(re,Lt(ce,fe.vA,fe.vB));xt&&xt.paint(Ge,fe.vA,fe.vB),Ge.setIndex(new be(fe.index,1)),fe.index=null;let $=new at;$.min.set(...fe.min).divide(i.scale),$.max.set(...fe.max).divide(i.scale),Ge.boundingBox=$,Ge.boundingSphere=$.getBoundingSphere(new yo),Ge.userData=X.userData;let V;Ve===0?(V=i,i.geometry=Ge):(V=new Ae(Ge,i.material),V.name=i.name+"_c"+Ve,V.userData=i.userData,V.castShadow=i.castShadow,V.receiveShadow=i.receiveShadow,i.parent.add(V),V.position.copy(i.position),V.quaternion.copy(i.quaternion),V.scale.copy(i.scale),Qs.push(V)),Nt.push(V),fr.push({mesh:V,c:fe})}),X.dispose(),console.info(`blades: ${Nt.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:z?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===ue.nodes.meadowTable||i.parent?.name===ue.nodes.meadowTable){i.visible=!1;return}if(A){i.updateWorldMatrix(!0,!1);let te=new Z;i.matrixWorld.decompose(new Z,new Jt,te);let ne=await Lu(i,En,zr.island?bt:null);if(ne){if(H.map=null,H.transparent=!1,Ga(H,"petal",!0,te.toArray(),!1,!0),ec){let U=i.geometry.attributes._flower_root;ec.attach(i,q=>{let W=Math.sin(U.getX(q)*12.9898+U.getZ(q)*78.233)*43758.5453;return W-Math.floor(W)})}i.castShadow=!1;let X=_u(i,ne,!!ec);X&&(ri.push(X),Qs.push(...X.meshes)),Se&&Ho.push(i,...X?.meshes||[])}else H.alphaTest=.5,H.forceSinglePass=!0}else if(i.parent&&i.parent.name===ue.nodes.island&&E&&!A){if(fo){let te=Jf(i,o,zr.island,Er.level.value);_o(te.material,pt,ot,Ot,{leafy:!0,low:!0}),ke.add(te),lo.push(te)}dt&&dt.sampleGround(i),No.grid||setTimeout(()=>{No.grid||J4(i)},1500)}else if(i.name===ue.nodes.tree||R){Yt.init(zn.box),R1.push(i),No.trunk={x:so[0]+.2,z:so[2]+.03,r:np,top:Yt.base+.55*Yt.height};let te=Nc(i.geometry);Ga(H,"tree",!1,[1,1,1],!1,!1,!1,te);let ne=new os({depthPacking:es,side:Ze});Ga(ne,"tree",!1,[1,1,1],!1,!1,!1,te),ne.customProgramCacheKey=()=>"wood-depth-v755";{let X=H.onBeforeCompile;H.onBeforeCompile=U=>{X(U),U.uniforms.uBarkFlat=ly,U.vertexShader=ry+U.vertexShader.replace("#include <project_vertex>",ay+"#include <project_vertex>"),U.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=ne}else if(_){R1.push(i);let te=Nc(i.geometry);Ga(H,"tree",ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),B&&D&&sy(E);let ne=H.onBeforeCompile;if(H.onBeforeCompile=X=>{if(ne&&ne(X),B){X.uniforms.uOilSun=pt,X.uniforms.uOilLive=Ot,X.uniforms.uCanopyC=K0.centers,X.uniforms.uCanopyR=K0.radii,X.uniforms.uCanopyRight=K0.right,X.uniforms.uCanopyDepth=K0.depth;let U=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`:"",W=`uniform vec3 uOilSun; uniform float uOilLive;
`+(q&&q+U+ks),I=ms(i.geometry,"_leaf_seed");X.vertexShader=W+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+X.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ms(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${I?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${q&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),X.fragmentShader=po+(q&&q+`varying float vShade;
`||U)+_d+`const float NEAR_LEVEL=${(Se?Pc.phone:Pc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+X.fragmentShader.replace("#include <map_fragment>",o3).replace("#include <opaque_fragment>",`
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
              vec3 col=paintedCrown(vLeafRest,vSunSide,vClump,r2,fine);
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
              #include <opaque_fragment>`)}X.fragmentShader=X.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let X=new os({depthPacking:es,map:E,alphaTest:.5,side:Ze});Ga(X,"tree",ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let U=X.onBeforeCompile;X.onBeforeCompile=q=>{U(q),q.fragmentShader=q.fragmentShader.replace("#include <map_fragment>",o3)},X.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=X}H.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${k?"COLOR_0":"none"}, canopy ${Yt.height.toFixed(1)} m x ${Yt.uWidth.value.toFixed(1)} m`)}else i.name.includes(ue.substrings.clothes)&&(i.userData.shadowDynamic=!0,qu(H),lt.pending=i);let oe=k&&!E&&!j&&!(z?.name||"").startsWith(ue.prefixes.housePart)||A,J=i.userData.uniformPlaster||P||G||K||j||_||oe;J||_o(H,pt,ot,Ot,{wind:i.name===ue.nodes.tree||R,turf:i.parent?.name===ue.nodes.island,glass:!!z?.name?.startsWith(ue.prefixes.houseWindow),roof:z?.name===ue.materials.roofPaint1||z?.name===ue.materials.roofPaint2,bark:R,soft:i.name.includes(ue.substrings.clothes),stiff:Se&&i.name.includes(ue.substrings.clothes),skim:z?.name===ue.materials.boat||z?.name===ue.materials.pier,trim:z?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Z(...El.center),ground:i.parent?.name===ue.nodes.island?fo:null,bank:{level:Er.level,time:Vt.t},sward:Se,breeze:Vt}),i.userData.keepPainted=!0,i.userData.shadowRole={material:z?.name,cast:i.castShadow,receive:i.receiveShadow,response:_?"translucent canopy":oe?"meadow":J?"authored sun/fill":"shared sun/fill"};let ee=i.geometry.userData.lod&&s.get(i.geometry.userData.lod.id),ae=i.userData.uniformPlaster?"walls":z?.name===ue.materials.roofPaint1?"roof":null;if(ae){r[ae]=i;let te=i.geometry.attributes.position;for(let ne of new Set([i.geometry.index,ee?.near,ee?.far]))ne?.array&&mu(ne.array,X=>te.getZ(X)+3.52)}du(r.roof,r.walls),z?.name===ue.materials.ground&&H.side===Ze&&(H.side=V1,H.shadowSide=Ze,hu(i,H,We)),ee&&Zn?ee.near?i.userData.lodPending={near:ee.near,far:ee.far||null}:ee.far&&(i.userData.lod={near:i.geometry.index,far:ee.far,on:"near"},Zn.add(i)):Mn&&!ee&&!oe&&!_&&!A&&i.geometry.index&&i.geometry.index.count>=a1*3&&Mn.push(i),Ua&&!oe&&!_&&!A&&i.geometry.index&&i.geometry.index.count>=a1*3&&Ua.push(i)},d=await iy;d&&await on.ready,zn=d&&Od(Nd(on,d),{keep:Se?Za.keep:1,phone:Se});let u=[];t.traverse(i=>{i.isMesh&&u.push(i)});let p=[],f=performance.now();for(let i=0;i<u.length;i++){let M=u[i];performance.now()-f>4&&(jt({type:"stage",stage:"building",frac:i/u.length}),await Qn(),f=performance.now()),k1=performance.now();let z=performance.now();await l(M),et&&p.push([M.name,Math.round(performance.now()-z)])}et&&(Pe.visits=p.sort((i,M)=>M[1]-i[1]).slice(0,8)),Pe.visited=performance.now(),ke.add(t),lo.push(t),Le.doors=(()=>{let i=t.getObjectByName(ue.nodes.house);return i?rr.map(M=>i.localToWorld(new Z(...M.at))):[]})(),n&&(Le.view=Pp(n,ht)),Le.door=Le.doors[0]||null;{let i=t.getObjectByName(ue.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let M=i.matrixWorld.clone().invert(),z=new Z;an.setKeepOut((E,k)=>(z.set(E,i.matrixWorld.elements[13],k).applyMatrix4(M),z.x>-5.3&&z.x<8.32&&z.z>-8.18&&z.z<1.16))}}let h,c=!1;Le.prefetch=()=>{if(c||Fe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;c=!0;let i=Tu(qa);qa&&g1().catch(()=>{}),h=caches.open("isola-world").then(async M=>{if(await M.match(i))return null;let z=await fetch(i,{priority:"low"});if(!z.ok)return null;let E=0,k=qa?1972072:1909312,D=await(z.body&&typeof TransformStream=="function"?new Response(z.body.pipeThrough(new TransformStream({transform(B,L){E+=B.byteLength,Le.state==="loading"&&(Le.progress=Math.max(Le.progress||0,.55*Math.min(E/k,1))),L.enqueue(B)}}))):z).blob();return D.size!==(qa?1972072:1909312)?null:(M.put(i,new Response(D)).catch(()=>{}),D)}).catch(()=>null),h.then(()=>setTimeout(()=>{h=null},15e3))},Le.load=async()=>{if(Le.state!=="idle"||Fe.has("nohouse"))return;Le.state="loading",Le.t0=performance.now();let i=Le.T={};Le.progress=0;let M=h;h=null;let z,E=si;try{z=vy();let k=import("./interior-DX3IXDKT.js");if(k.catch(()=>{}),qa){let D=new(await g1()).KTX2Loader().setWorkerLimit(ui).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Te);E=new ki().setMeshoptDecoder(on).setKTX2Loader(D)}let{loadInterior:R}=await k;await R({approaching:M,yieldTask:Qn,THREE:We,scene:ke,loader:E,phone:qa,still:oo,levelsWorker:Fe.has("nolevels")?null:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,onProgress:D=>{Le.T===i&&Le.state==="loading"&&(Le.progress=Math.max(Le.progress,D))},root:t,collide:No,memoryTier:Se,marks:i,lookat:C1,pose:Fe.get("interior"),renderer:Te,camera:Me,fly:Mo,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:ni,names:ue}}),Le.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Le.t0)} ms`),Le.pending&&(ar().show("100%",null),window.HOUSE_WALK.enter())}catch(k){Le.state="failed",ar().hide(),console.error("the house failed to load",k)}finally{Le.pending&&(Le.pending=!1,rn.releaseMovement()),z?.(),E!==si&&E.ktx2Loader.dispose()}},(Fe.has("interior")||et&&Fe.has("scroll"))&&Le.load();let m=()=>{--T1===0&&on.useWorkers?.(0),ii&&ii.dispose()},x=async()=>{let i=z=>jt({type:"stage",stage:"warming",frac:z}),M;for(let z=0;z<2;z++)try{i(.035),M=await(X0||(ja||W3()).then(E=>a3(E,ui)));break}catch(E){console.warn("meadow load",E),await Promise.allSettled([Pi(p3),Pi(v3)])}finally{X0=ja=null}if(m(),!M){Eh("The meadow could not load.");return}{i(.09);let z=M.scene;M=null,z.userData.terrainProfile!==Ka.version&&console.warn("meadow: terrain profile "+z.userData.terrainProfile+" vs the core's "+Ka.version);let E=[];z.traverse(k=>{k.isMesh&&E.push(k)});for(let k of E)await En(),await l(k);if(i(.19),dt&&dt.clearMeadow(z,su),ia(z,new Set),fr.length&&!Fe.has("capture")){z.updateMatrixWorld(!0);let k=fr[0].mesh,R=iu().filter(D=>D!==k.material).map(D=>vu(k,D));await bc(We,Te,ke,z,R,"meadow",null,D=>i(.19+.19*D)).catch(D=>console.warn("meadow staging",D)),zu(z)}ke.add(z),lo.push(z),Pe.meadowReady=performance.now(),Ru().then(k=>{k&&console.info(`cache: ${k} old world file${k>1?"s":""} removed`)})}};{let i=null,M=null;if(t.traverse(E=>{E.isMesh&&E.userData.treeBark&&(i=E),E.isMesh&&E.userData.treeCards&&(M=E)}),M&&zn){let E=Ad(M.geometry,"_leaf_seed");Za.attach(M,k=>E.getX(k),!0)}i&&zn&&(i.userData.lod={near:i.geometry.index,far:zn.far,on:"near"},Mr.add(i),l1(i,zn.far));let z=i&&await cy;if(z&&(await on.ready,n3=Bd(i,Dd(on,z),Se)),i&&!i.castShadow){let E=Xu(i.geometry.attributes.position,[31.38,Hd+.5,-3.01],10.5);E&&(ke.add(E),Ho.push(E))}}Pe.twigs=performance.now(),await Qn();let v=Bf(t,ue);if(v){if(zo.has("warp"))for(let i of v.spots)i.add(C3(i,ni));f1("setRoof",v.spots,v.yaw)}t.traverse(i=>{i.isMesh&&i.material?.name===ue.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=t.getObjectByName(ue.nodes.house),M=null;if(t.traverse(z=>{z.isMesh&&z.material?.name===ue.materials.doorStep&&(M=z)}),i){i.updateWorldMatrix(!0,!1);let z,E,k=[];i.traverse(j=>{j.material?.name?.startsWith(ue.prefixes.houseWindow)&&j.geometry.attributes.position.count===4&&k.push(j),j.material?.name===ue.materials.houseRearDoor&&(z=j),j.material?.name===ue.materials.housePaintRetint&&(E=j)}),ah(t,ue,i);let R=Nu(),D=j0=Ou(),B=new Qr().setFromMatrix4(i.matrixWorld).invert();for(let j of[R,D])c0(j.material,pt,ot,po,Ot,null,j===D),j.userData.houseWarp=!0,j.castShadow=!0,j.userData.keepPainted=!0,i.add(j),Mr.add(j);R.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new os({depthPacking:es,side:Ze});for(let j of[R.material,R.customDepthMaterial])y2(j,Gt,Vt.t,B);let L=j=>_o(j,pt,ot,Ot);nm(We,L,i,k,!0);{let j=i.getObjectByName("window_beads");j&&Fs(j.geometry)}[E,z].forEach((j,oe)=>{if(j)for(let J of dm(j,rr[oe],L,i))z1?.add(J)});let{w:_,d:A}=Hn,H=i.localToWorld(new Z(Hn.x,0,Hn.z)),C=new Z(1,0,0).transformDirection(i.matrixWorld),P=new Z(0,0,1).transformDirection(i.matrixWorld),G=new Be(C.x,C.z).normalize();tn.c.value.set(H.x,H.z,G.x,G.y),tn.half.value.set(_/2+.06,A/2+.06),fo&&(fo.uniforms.uStoneFrame.value.copy(tn.c.value),fo.uniforms.uStoneHalf.value.set(_/2,A/2));let K=i.localToWorld(new Z((ht.x[0]+ht.x[1])/2,0,(ht.z[0]+ht.z[1])/2));tn.hc.value.set(K.x,K.z,G.x,G.y),tn.hh.value.set((ht.x[1]-ht.x[0])/2-.42,(ht.z[1]-ht.z[0])/2-.42),fo&&(fo.uniforms.uHomeFrame.value.copy(tn.hc.value),fo.uniforms.uHomeHalf.value.copy(tn.hh.value)),M&&Sm({planks:M,house:i,slab:{w:_,d:A,at:H,x:C,z:P},light:j=>c0(j,pt,ot,po,Ot),rear:rr.find(j=>j.tint&&j.frame===ue.materials.doorStep)})}}et&&console.info("shadow audit "+JSON.stringify(Qs.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=t.getObjectByName(ue.nodes.island),M=new at().setFromObject(i||t);Gt.init(M)}if(window.S=ke,window.RENDERER=Te,window.CAM=Me,window.CTRL=D1,window.PHYS={Wind:li,Grass:Gt,Tree:Yt,Cloth:lt,Part:oc},q3(!0),Pe.halve0=performance.now(),Se){let i=[];Sc(ke,M=>i.push(M),jr);for(let M of i)Bi(M,1024)&&await En()}Pe.halve=performance.now();let T=Mn&&Mn.length?Up(ke,Mn):[],b=Ua&&Ua.length?jp(Ua):null,w=i=>!!i.material?.name?.includes(ue.substrings.bark),g=i=>!!i.userData.sashRanges||(i.name===ue.nodes.island||i.parent?.name===ue.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===lt.mesh||i===lt.pending;if(Zn&&er&&!Fe.has("fulldetail")){Js=i1(c1(ke,1500,g));for(let{o:i}of Js)(w(i)||i.name===ue.nodes.island||i.parent?.name===ue.nodes.island)&&(i.userData.keepThin=0)}S1=fu(Qs,ue),M1=[...S1,...ri.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],j0&&(j0.geometry.computeBoundingBox(),M1.push({mesh:j0,drift:.35}));{let i=t.getObjectByName(ue.nodes.house);i&&(i.updateWorldMatrix(!0,!1),ai=is(i.matrixWorld))}ke.traverse(i=>{let M=Na(i,ue);M&&oo.add(i,M)});let S=ia(ke,new Set([(lt.mesh||lt.pending)&&(lt.mesh||lt.pending).geometry,...T.map(i=>i.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Pe.release=performance.now(),zo.has("warp")){let i=ni,M={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},z=k=>{Object.assign(k.uniforms,M);let R=/uniform mat4 uShMatrix/.test(k.vertexShader)&&/vShCoord\s*=/.test(k.vertexShader);k.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${R?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},E=k=>{if(k.userData.warped)return;k.userData.warped=!0;let R=k.onBeforeCompile,D=k.customProgramCacheKey.bind(k);k.onBeforeCompile=(B,L)=>{R&&R(B,L),z(B)},k.customProgramCacheKey=()=>D()+"-warp",k.needsUpdate=!0};ke.traverse(k=>{if(!(!k.isMesh||!k.userData.houseWarp)){for(let R of Array.isArray(k.material)?k.material:[k.material])E(R);k.castShadow&&(k.customDepthMaterial?E(k.customDepthMaterial):(k.customDepthMaterial=new os({depthPacking:es}),E(k.customDepthMaterial),k.userData.shadowStatic=!0))}})}let y=n3;if(y&&(ke.add(y),lo.push(y),oo.add(y,1),Mr.add(y)),fo&&zo.has("grass")){let i=N2(bt,Gt,o,dt?.footprint,zr.island);_o(i.material,pt,ot,Ot,{leafy:!0}),ke.add(i),lo.push(i),oo.add(i,Na(i,ue));{let E=I2(bt,Gt,(k,R,D)=>sa(k,R,o,dt?.footprint)<D,Se);_o(E.material,pt,ot,Ot,{turf:!0}),ke.add(E),lo.push(E),oo.add(E,.2),Ho.push(E)}if(Fe.get("turf")!=="0"){let E=fo.uniforms.uGroundBox.value;$a=_h(Se?"phone":"desk",{...fo.uniforms,...oc.uniforms,uGardenBrush:Ko(),uTurfSun:pt,uWt:Vt.t,uWindMean:Vt.spd,uGustDir:Vt.gust,uGrassLean:Gt.uLean,uGrassFlut:Gt.uFlut,uGrassTex:Gt.uTex,uGrassMin:Gt.uMin,uGrassSize:Gt.uSize,uShMatrix:ot.matrix,uShMap:ot.map,uShSize:ot.size,uShOn:ot.on,uShLite:ot.lite},Rh(E,bt,(k,R)=>sa(k,R,o,dt?.footprint)),E),ke.add($a.group),lo.push($a.group),et&&(window.TURF=$a)}let M=o&&G2(bt,Gt,o,Se,!0,wf.map(E=>E.foot));if(M&&(_o(M.material,pt,ot,Ot,{turf:!0}),ke.add(M),lo.push(M),ti.add(M),oo.add(M,Na(M,ue))),y){$2(y,bt);let E=U2(y,bt,Gt,Se);_o(E.material,pt,ot,Ot,{turf:!0}),ke.add(E),lo.push(E),ti.add(E),oo.add(E,Na(E,ue)),Se&&Ho.push(E)}let z=dt&&X2((E,k)=>dt?.ground(E,k)??bt(E,k),Gt,Se);z&&(_o(z.material,pt,ot,Ot,{turf:!0}),ke.add(z),lo.push(z),ti.add(z),oo.add(z,Na(z,ue)),Se&&Ho.push(z));{let E=wm(bt,Er.level.value,(k,R,D)=>sa(k,R,o,dt?.footprint)<D,Se,dt?.SEAT);_o(E.material,pt,ot,Ot),ke.add(E),lo.push(E),oo.add(E,.05),Se&&Ho.push(E)}{let E=wd(bt,{level:Er.level,time:Vt.t},Se);_o(E.material,pt,ot,Ot,{leafy:!0}),ke.add(E),lo.push(E),E.userData.lod={near:E.geometry.index,far:new be(new E.geometry.index.array.constructor(0),1),on:"near"},J0.add(E),Ho.push(E);let k=bd(bt,{level:Er.level},Se);k.userData.lod={near:k.geometry.index,far:E.userData.lod.far,on:"near"},ke.add(k),lo.push(k),J0.add(k),Ho.push(k)}}(async()=>{jt({type:"stage",stage:"warming"});let i=Promise.resolve(null);dt&&(i=dt.build().catch(_=>(console.error("station failed",_),null)));try{await x()}catch(_){console.error("meadow",_),Xn("The meadow could not load.");return}let M=await i;dt&&M&&(Mr.add(dt.picnic),Mr.add(dt.seat)),await Qn(),Mr.update(Me),ti.update(Me),J0.update(Me);let z=wu(We,ke,Me,{hides:ai?.from(Me.position)?(_,A)=>!A.userData.houseWarp&&ai.hides(_):null,boxes:_=>oo.boxesNow(_)});try{await xo.prepare(ke,Me,z.now,bu(Te,ke,$r.light))}catch(_){console.warn("compileAsync",_)}Pe.compiled=performance.now();let E=[];if(Sc(ke,_=>{!_.isDataTexture&&!_.isVideoTexture&&!_.isCubeTexture&&_.version&&_.image?.width&&_.image?.height&&_.image.complete!==!1&&E.push(_)}),await gu(Te,E,_=>jt({type:"stage",stage:"warming",frac:.415+.15*_})),Pe.uploaded=performance.now(),Pe.programs=await Mu(Te,Qn),Pe.bindings=performance.now(),!Fe.has("capture")){let _=u.filter(A=>A.visible&&!A.isSkinnedMesh&&!A.geometry.userData.dynamic&&!Array.isArray(A.material)&&A.geometry.attributes.position?.count>=16e3);if(_.length){let A=H=>jt({type:"stage",stage:"warming",frac:.565+.185*H});await bc(We,Te,ke,new Bo,_,"island",null,A).catch(H=>console.warn("island staging",H))}}Pe.staged=performance.now(),jt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(_=>requestAnimationFrame(_));let k=performance.now();O1(),Pe.warm=[Math.round(performance.now()-k)],jt({type:"stage",stage:"warming",frac:.94});let R=yu(Te.getContext());if(lt.pending){let _=lt.pending;await lt.prepare(_,Qn),lt.pending=null;let A=Ku(C=>_o(C,pt,ot,Ot));if(await xo.prepare(ke,Me,[A]),ke.add(A),lo.push(A),Mr.add(A),Se&&(A.castShadow=!1,Ho.push(A)),!_.castShadow){let C=Yu(lt);C&&(ke.add(C),Ho.push(C))}let H=_.userData.lodPending;if(H&&Zn){_.userData.lodPending=null;for(let C of["near","far"])H[C]&&(H[C]=lt.line.thin(H[C]));_.userData.lod={near:H.near,far:H.far,on:"near"},_.geometry.setIndex(H.near),Zn.add(_)}}await R,jt({type:"stage",stage:"warming",frac:1}),await Qn(),Pe.warmed=performance.now(),Mc(ke,Te,jr),setTimeout(()=>Mc(ke,Te,jr),15e3),Pe.ready=performance.now(),setTimeout(()=>Su(Te,z.later,_=>xo.prepareOne(_,ke,Me)).then(_=>{Pe.allPrograms=[_,performance.now()]},_=>console.warn("later shaders",_)).then(()=>td(Te,cn?512:1024)).then(()=>nd(Te,cn?512:1024)).catch(_=>console.warn("the close tiles",_)).then(()=>{Pe.tiles=performance.now()}),250),!Fe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let _=document.querySelector("meta[name=rooms]")?.getAttribute("content");_&&!Fe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:_,fetchPriority:"low"}))},4e3),dt&&dt.layout&&f1("setCamp",dt.SEAT,dt.layout),ey(),dt&&M&&import("./host-ACPUFQM2.js").then(({createSeat:_})=>{Pt=_({renderer:Te,camera:Me,scene:ke,station:dt,sea:sn,pano:Tn.panoTex,warm:A=>xo.prepare(ke,Me,A),lens:(A,H,C)=>{B1.hold=1-A,Me.near=1.5+(C-1.5)*A,Me.fov=Mo.fov0+(H-Mo.fov0)*A,cc()},onChange:A=>{an.setQuiet(A),A?rn.releaseMovement():rn.syncFromCamera()}}),et&&(window.FISHSEAT=Pt),Pt&&Fe.get("fish")==="seat"&&Pt.sit()}).catch(_=>console.warn("the fishing seat did not load",_)),dt&&et&&(window.STATION=dt);let D=(_,A)=>Math.round(Pe[A]-Pe[_]);console.info(`load: fetch ${D("t0","fetched")} ms, parse ${D("fetched","parsed")} ms, build ${D("parsed","visited")} ms, finish ${D("visited","ready")} ms (warm-up included)`),window.T_LOAD=Pe;let B=document.getElementById("loading");if(B.style.opacity=0,setTimeout(()=>B.remove(),700),jt({type:"ready"}),O3.ready(),Zn&&!Fe.has("fulldetail")&&Jm(ke),sc.ready(),et&&Fe.get("off")){let _=new Set(Fe.get("off").split(","));if(_.has("post")&&I3(!1),_.has("mirror")&&(nt.noMirror=!0),_.has("shadow")&&(Te.shadowMap.enabled=!1),_.has("meadow"))for(let{mesh:A}of fr)A.visible=!1;_.has("tree")&&ke.traverse(A=>{A.isMesh&&A.geometry.attributes._tree_id&&(A.visible=!1)}),_.has("water")&&sn&&(sn.visible=!1),console.info("off: "+[..._].join(", "))}if(import("./fish-body-DE3OQLSD.js").then(({fishGeometry:_})=>an.leap.setBody(_())).catch(_=>console.warn("the fish did not load; none leaps",_)),b){for(let _ of b)oo.has(_.o)&&(_.corners=_.positions.slice());Pe.lightenPending=!0,Kp(b,{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,ratio:.04,error:.4,later:oi.add,fine:{errors:ny,moving:[lt.mesh,lt.pending]}}).then(_=>{Pe.mirrorFar=_;for(let A of b)A.o.userData.lod&&oi.add(()=>E1.add(A.o)),A.corners&&(oo.levelsOf(A.o,A.corners),A.corners=null);console.info("mirror levels (desktop): "+_.map(A=>`${A[0]} ${A[1]} -> ${A[2]}`).join("; ")+` in ${_[0]?_[0][3]:0} ms`)},_=>console.warn("mirror levels failed; the mirror keeps every triangle",_)).finally(()=>{Pe.lightenPending=!1})}let L=()=>{if(!Js)return;let _=c1(ke,1500,H=>g(H)||Js.some(C=>C.o===H)).filter(H=>H.geometry.attributes.position.array),A=lt.mesh?.userData.lod?[lt.mesh]:[];Xp([...Js,...i1([..._,...A])],{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,each:H=>{H.o.userData.lod.fine&&oi.add(()=>z1.add(H.o)),oo.has(H.o)&&oo.levelsOf(H.o,H.positions)}}).then(H=>{Pe.eyeLevels=H,console.info("eye levels (phone): "+H.map(C=>C.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no eye levels; the near ones stay",H))};if(Mn?.length||L(),Mn&&Mn.length){Pe.lightenPending=!0;let _=(lt.mesh||lt.pending)&&(lt.mesh||lt.pending).geometry;$p(Mn,T,{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([_])}).then(A=>{Pe.lightened=A;for(let H of Mn)H.userData.lod&&(oi.add(()=>Zn.add(H)),oo.levelsOf(H));console.info("lightened (phone): "+A.map(H=>`${H[0]} ${H[1]} -> ${H[2]} near / ${H[3]} far tris`).join("; ")+` in ${A[0]?A[0][4]:0} ms`)},A=>{console.warn("lightening failed; the phone keeps every triangle",A),ia(ke,new Set([(lt.mesh||lt.pending)&&(lt.mesh||lt.pending).geometry]))}).finally(()=>{Pe.lightenPending=!1,Pe.lighten=performance.now(),L()})}if(nn.readyAt||(nn.readyAt=performance.now()),Se){let _=new eo,A=new _e,H=new yo;lt.seen=()=>{let C=lt.mesh;return!C||C.castShadow||!C.visible?!!C&&C.castShadow:(C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),H.copy(C.geometry.boundingSphere).applyMatrix4(C.matrixWorld),H.radius+=1,A.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),_.setFromProjectionMatrix(A),_.intersectsSphere(H))}}Fe.get("tier")==="phone"&&ln.wholeLadder()})()},e=>{Pi(x1),console.error("island_world.glb failed to parse",e),Xn("The island could not load.")});var N3=!0,xo=lp({renderer:Te,samples:et&&+Fe.get("msaa")||(Se&&!L1?4:2),halfKuwahara:!1});g3=!0;xu(xo.target);et&&(window.POST=xo);var O3=tp({renderer:Te,scene:ke,extraTextures:jr,build:Oo,overlay:Fe.has("stats"),tier:()=>({memory:Se,touch:document.body.classList.contains("touch"),applied:nn.applied,ladderOn:nn.on}),load:()=>Pe,targets:()=>{let e=Te.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...xo.targets()),sn){let n=sn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return $r.light&&$r.light.shadow.map&&t.push({name:"shadow",w:$r.light.shadow.mapSize.x,h:$r.light.shadow.mapSize.y,bpp:8}),ci.cache&&t.push({name:"shadow cache",w:ci.cache.width,h:ci.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Vt.on=!1);z3();function I3(e){N3=e}var{SUN:$r,placeSun:gy,setLiveLight:q3,updateShadowMapSize:yy,updateShadowUniforms:wy}=wp({scene:ke,oilSun:pt,plasterLive:Ot,visibleSunOn:H1,shadow:ot,knobs:nt}),ci=Mp({renderer:Te,light:$r.light,knobs:nt,on:ot.on});et&&(window.SHADOW_CACHE=ci);{let e=Te.shadowMap,t=e.render,n=Yt,o=new Be,r=n.uBranch.value.map(()=>new Be);e.render=function(...s){if(!(Se&&nt.shadowHold&&nt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,l=[ct.heave.value,ct.roll.value,ct.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,ct.heave.value=ct.roll.value=ct.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(r[u])),n.uFlutter.value=a,[ct.heave.value,ct.roll.value,ct.pitch.value]=l}}}if(et){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Z,MathUtils:$o,camera:Me,FLY:Mo,setCamMode:E3,restoreHero:P1,LOOKAT:C1,HOME_DROP:b3,postMat:xo.material,Wind:li,WIND:Vt,placeSun:gy,HORIZON:B1,applyHorizon:cc,COLLIDE:No,groundY:bt,windowVariants:g0,TERRAIN_PROFILE:Ka,setPainterly:I3,setLiveLight:q3,VISIBLE_SUN:di,BUILD:Oo})}var by=document.getElementById("fps"),h1=0,p1=performance.now(),Ur=performance.now(),Vr=0,ei=0,Va=cn;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ur=performance.now()},{passive:!0});var s3=0,Y0=performance.now(),v1=new Z;function G3(){if(!Le.door||Le.state==="ready"||Le.pending||Fe.has("nohouse"))return;Me.getWorldDirection(v1);let e=!1;for(let t of Le.doors){let n=t.x-Me.position.x,o=t.z-Me.position.z,r=Math.hypot(n,o);r>30||Math.abs(Me.position.y-t.y)>3||(Le.state==="idle"&&r<20&&Le.prefetch(),r<4.5&&n*v1.x+o*v1.z>.35*r&&(e=!0))}Le.byDoor=e,e?ar().show(Le.state==="failed"?"try again":gf.in,()=>{Mo.on||E3("fly"),rn.releaseMovement(),Le.pending=!0,ar().show("0%",null),Le.state==="failed"&&(Le.state="idle"),Le.load()}):ar().hide()}var Z0=Eu(Te.getContext()),i3={position:new Z,rotation:new Jt,projection:new _e,w:0,h:0,remember(){this.position.copy(Me.position),this.rotation.copy(Me.quaternion),this.projection.copy(Me.projectionMatrix),this.w=Te.domElement.width,this.h=Te.domElement.height},unchanged(){return this.w===Te.domElement.width&&this.h===Te.domElement.height&&this.position.distanceToSquared(Me.position)<1e-8&&1-Math.abs(this.rotation.dot(Me.quaternion))<1e-10&&this.projection.equals(Me.projectionMatrix)}};Te.setAnimationLoop(e=>{if(!Pe.ready)return;let t=window.SCROLL;if(t?.busy&&(Ur=performance.now(),t.inside)){ei=Vr=0,Y0=Ur,t.frame(e);return}let n=Z0.ready(),o=performance.now(),r=Le.pending&&Le.state==="loading";if(r&&(ar().show(Math.min(99,Math.round(100*Le.progress))+"%",null),(!n||!ln.resizePending)&&i3.unchanged()&&(Z0.slow||Le.view?.covered(Me)))){ei=Vr=0,Y0=o;return}(rn.active()||Pt&&Pt.moving)&&(Ur=o);let s=!(Pt&&Pt.busy)&&!Xa?.busy&&o-Ur>(Va?2e4:2e3),a=nt.dragFps!==!1&&o-Ur<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?Va?1e3/30:1e3/60:Va?1e3/20:1e3/30,u=r?1e3/12:s?d:Va&&!a?1e3/30:0;if(et&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(o-Ur),touch:Va}),e>0||(e=o),u||(Vr=0),u){if(e<Vr-4)return;Vr=e-Vr>u?e+u:Vr+u}let p=performance.now(),f=ei?e-ei:p-Y0;ei=e;let h=f/1e3,c=Math.min(h,s?1/15:1/30),m=Math.min(h,.1);nn.on&&nn.readyAt&&p-nn.readyAt>3e3&&!s&&!r&&ln.tierStep(f,p,Va?40:20),nn.readyAt&&O3.frame(f),Y0=p,Vt.on&&(s3+=c,li.step(c),Gt.step(c),Yt.step(c),lt.step(c)),Vt.t.value=s3,Tn.update(m),an.update(m),nc?.update(m),n&&V3(),Pt&&Pt.busy?Pt.tick(m):(Mo.on?k3(m):R3(m),G3(),go.tick(m)),Xa?.tick(m),oc.update(Me.position,p/1e3),p-p1>=500&&(by.textContent=`${Math.round(h1*1e3/(p-p1))} fps \xB7 wind ${li.U.toFixed(1)} m/s`,h1=0,p1=p),!Mo.on&&!(Pt&&Pt.busy)&&(D1.update(),T3(null)),Pt&&Pt.near(Me.position),oy(),n&&(h1++,O1(e),t?.busy&&t.after(c),Le.state==="loading"||Le.state==="idle"&&Le.byDoor?(i3.remember(),Z0.submitted()):Z0.clear())});var Q0=!0,c3=-1,l3=0,_1=0;function V3(){ln.resizeForFrame()&&(Me.aspect=innerWidth/innerHeight,Mo.fov0=M3(Me.aspect),Pt?.busy||(Me.fov=Mo.fov0),cc(),go.refit())}function O1(e=performance.now()){ln.resizePending&&V3(),window.HOUSE_WALK?.cat?.advance(e),_1++,oi.look(Me);let t=.5*Te.domElement.height*Math.abs(Me.projectionMatrix.elements[5]),n=Za.update(Math.hypot(Me.position.x-Yt.cx,Me.position.z-Yt.cz),t);if(Za.main(),Se){ec.update(Me);let l=Zn.update(Me),d=performance.now();(nt.shadowHold&&nt.shadowEveryFrame!==!0?l||ci.stats.away||Math.abs(n-c3)>.05||d-l3>4e3:nt.shadowEveryFrame!==!1||(_1&1)===1)&&(Q0=!0,c3=n,l3=d),Te.shadowMap.autoUpdate=!1,Te.shadowMap.needsUpdate=Q0,Q0=!1}Mr.update(Me)&&(Q0=!0),nt.eyeLevel!==!1&&(E1||z1)?.eye(Me,t,nt.eyePx),ti.update(Me),J0.update(Me),nt.insectSight!==!1?an.insects.look(Me):an.insects.show();for(let l of ri)l.update(Me);Ya&&Ya.updateCamera(Me,Er.level,Pt?.busy,Pt&&dt.SEAT),yy(),wy(),Gm(Vt.t.value),rc.value=nt.lodOff?0:1,nt.mirrorKeep!==void 0&&(N1.value=nt.mirrorKeep),wc(Me,1,rc.value>=.5,nt.lodRangeOff),$a?.update(Me,Te);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Le.byDoor)&&nt.doorView!==!1&&Le.view,s=nt.roomView!==!1&&o?.windows,a=Pt?.seated&&!Se&&Te.shadowMap.autoUpdate&&nt.bankShadows!==!1&&Ep(Me,pt.value,Yt);try{if(a)for(let d of R1)d.castShadow&&(m1.push(d),d.castShadow=!1);let l=nt.sightLines===!1?null:S1;r&&r.begin(Me,sn,fr,ri,l),s&&s.begin(Me,o.doors,Te.shadowMap,lo,sn,fr,ri,nt.roomInMirror?null:Ho,nt.roomRanges!==!1,l,Le.view,nt.storeys!==!1?o.storeys:null),nt.turfCut!==!1&&$a?.cut(y3(Me)),N3?xo.render(ke,Me,nt):Te.render(ke,Me)}finally{for(;m1.length;)m1.pop().castShadow=!0;Y4(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=O1;et&&(window.BODIES=oo);window.STEP=e=>{Mo.on?k3(e):R3(e),G3()};window.HOUSE=Le;u3();
