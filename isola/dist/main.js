import{b as jf}from"./chunk-5IVFIUT4.js";import{a as _i,b as Ec,c as Vf,d as zc,e as Uf,f as qo,g as Mn,h as $f,i as Kf,j as Xf,k as Yf}from"./chunk-7Q4UKQSM.js";import{$ as Nu,D as zu,E as ku,F as Tu,H as _u,J as Ru,L as Au,N as Pi,O as Lu,P as Du,Q as Hu,R as Bu,S as Pu,T as Cu,U as Wu,W as da,X as Fu,Y as Ac,Z as Ci,_ as Lc,a as er,aa as Ou,ba as Wi,c as tr,ca as Iu,d as or,da as Fi,e as ca,f as la,g as Ai,h as kn,i as Tc,j as hu,k as _c,l as Di,m as Hi,n as vu,o as xu,p as gu,q as yu,r as wu,s as Rc,t as bu,u as Su,v as Mu,w as Bi,z as Eu}from"./chunk-OQRNNFCH.js";import{a as pe,b as ft,c as ns,d as kf}from"./chunk-HRRAS5X5.js";import{A as ua,B as cu,C as lu,E as fu,a as Tf,c as _f,d as Ff,e as Nf,f as pt,g as Of,h as If,i as Ri,j as qf,k as Gf,l as bo,n as Jf,o as eu,p as tu,q as ou,r as nu,s as ru,t as au,u as nr,v as En,w as su,x as zn,y as Li,z as iu}from"./chunk-TG3JUI5A.js";import{a as Ef,b as Mc,c as Jn,d as lt,e as zf,f as ln,i as Io,j as ki}from"./chunk-P6D3HHVS.js";import{a as Bf,b as Pf,c as Cf,f as Wf,g as fa,i as Zf,j as Qf,k as kc,l as mu,m as pu}from"./chunk-IBFZVIPQ.js";import{b as uu,c as du}from"./chunk-74I3YQ3O.js";import{a as to,d as aa,e as rs,f as Rf,i as Af,j as Kt}from"./chunk-3332XDDO.js";import{a as sa,b as ia,c as Lf,d as Ti,e as Df,f as Hf}from"./chunk-LNWIJK54.js";import{A as yi,Aa as sf,B as wi,Ba as Ge,C as of,Ca as Ve,D as nf,Da as Re,E as Zn,F as ta,Fa as cf,Ga as mt,Gb as yf,H as rf,Ha as Si,Hb as wf,Ia as lf,Ja as Qt,Ka as No,Kb as bf,Ma as ff,Mb as Sf,Na as Mi,Oa as ts,Pa as Oo,Pb as Mf,Qa as uf,Ra as df,Rb as Be,Sa as Sn,Ta as mf,Ua as os,X as Ja,Ya as Qn,Z as cn,_a as pf,ab as hf,bb as vf,c as K1,ca as bi,da as Sc,e as X1,fa as Fo,fb as xf,g as Ke,ga as He,ha as oa,i as Y1,k as Z1,ka as wt,kb as Ei,la as na,m as Q1,na as jt,o as J1,oa as j,ob as zi,pa as et,pb as gf,qa as wo,r as ef,ra as af,s as tf,sa as Ae,t as gi,ua as ra,v as ea,va as Oe,xa as bt,y as sn,ya as es,za as ye}from"./chunk-HVZF5DDO.js";import"./chunk-WOT6VMZA.js";var ma=[7,17];function qu(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,s=o.index;if(!r||!s)return null;let a=[],c=[],p=new Map,d=o.attributes.position,h=new j;for(let z=0;z<s.count;z+=3){let b=s.getX(z),w=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),v=p.get(w);v||(v={box:new et,indices:[],ordinal:[],far:[],starts:[]},p.set(w,v));let S=t?.get(b);if(S){for(let y=0;y<S.length;y+=3)c.push(z),v.starts.push(z);v.far.push(...S),a.push(...S)}v.ordinal.push(z);for(let y=z;y<z+3;y++){let f=s.getX(y);v.box.expandByPoint(h.fromBufferAttribute(d,f)),v.indices.push(f)}}if(p.size<2)return null;let i=a.length?Uint32Array.from(c):null;i&&o.setIndex(new ye(new s.array.constructor(a),1));let u=e.matrixWorld.getMaxScaleOnAxis(),l=[];for(let[z,b]of p){let w=new Ve;for(let[k,E]of Object.entries(o.attributes))w.setAttribute(k,E);let v=b.indices.length,S=new s.array.constructor(v+b.far.length);S.set(b.indices),S.set(b.far,v),w.setIndex(new ye(S,1)),w.setDrawRange(0,v),w.boundingBox=b.box,w.boundingSphere=b.box.getBoundingSphere(new wo);let y=b.box.clone().applyMatrix4(e.matrixWorld).getSize(h);w.boundingSphere.radius=(y.length()*.5+.52)/u;let f=new Re(w,e.material);f.name=e.name+"_field_"+z,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),f.updateMatrix(),f.matrixAutoUpdate=!1,f.customDepthMaterial=e.customDepthMaterial,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,f.renderOrder=e.renderOrder,f.userData=e.userData,e.parent.add(f);let M=b.box.clone().applyMatrix4(e.matrixWorld);l.push({mesh:f,ordinal:Uint32Array.from(b.ordinal),offset:v,region:M,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let m=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(z,b){let w=0,v=z.length;for(;w<v;){let S=w+v>>>1;z[S]<b?w=S+1:v=S}return w*3}function g(z){let b=n?o.drawRange.count:1/0,w=z.position.distanceTo(m.center)>m.radius+21;e.visible=w,w&&i&&o.setDrawRange(0,x(i,b));for(let v of l){let{mesh:S,ordinal:y,offset:f,region:M,far:k}=v;if(w){v.small=!!k,S.visible=!1;continue}let E=k?M.distanceToPoint(z.position):0;if(n&&k&&E>ma[0]&&E<ma[1]){let A=k[Math.min(k.length-1,Math.floor(k.length*(E-ma[0])/(ma[1]-ma[0])))],D=x(y,A),B=x(k,A);v.small=!1,S.geometry.setDrawRange(D,f-D+B),S.visible=!0;continue}v.small=k&&E>(n?ma[1]-.01:v.small?15:19);let T=x(v.small?k:y,b);S.geometry.setDrawRange(v.small?f:0,T),S.visible=T!==0}}return{meshes:l.map(z=>z.mesh),update:g}}var as=2*Math.PI,{sin:Go,cos:pa}=Math,Mr=e=>e-Math.floor(e),ha=e=>Math.min(1,Math.max(0,e));function hv(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),r=[];for(let s=0;s<o.length;s+=8)r.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return r}var Gu=.165;function vv(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Gu))return e;let s=Math.hypot(10-n,-1-o),a=(10-n)/s,c=(-1-o)/s;for(let p=0;p<30;p++){n+=.12*a,o+=.12*c;let d=t(n,o);if(d>=Gu)return{...e,x:n+.25*a,z:o+.25*c,y:e.y+(t(n+.25*a,o+.25*c)??d)-r}}return e}async function Vu(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,s=hv(o.userData.plants),a=new j,c=e.matrixWorld.clone().invert(),p=s.length*86,d=new Float32Array(p*3),h=new Float32Array(p*3),i=new Uint16Array(p*2),u=new Uint16Array(p),l=new Uint8Array(p),m=new Uint8Array(p),x=new Uint8Array(p),g=new Uint32Array(s.length*3*80),z=0,b=0,w=0;function v(y,f,M){g[b++]=y,g[b++]=f,g[b++]=M}for(let y of s){let ee=function(ge,Fe,Ue,At,nt,kt,Tt,Lt){let je=z++;return a.set(ge,Fe,Ue).applyMatrix4(c),d[je*3]=a.x,d[je*3+1]=a.y,d[je*3+2]=a.z,h[je*3]=M,h[je*3+1]=k,h[je*3+2]=E,i[2*je]=Math.round(65535*ha(kt)),i[2*je+1]=Math.round(65535*ha(Tt)),u[je]=Math.round(65535*ha(At)),l[je]=nt,x[je]=Y,m[je]=Math.round(255*ha(Lt/1.5)),je},J=function(ge,Fe,Ue,At,nt){let kt=ee(ge,Fe,Ue,At,0,0,nt,.74);ee(ge,Fe,Ue,At,0,1,nt,1.08),G>=0&&(v(G,G+1,kt),v(kt,G+1,kt+1)),(nt===0||nt===.61||nt===.95||nt===1)&&W.push(kt),G=kt},K=function(ge,Fe,Ue,At,nt,kt,Tt,Lt){let je=pa(ge),Wt=Go(ge),Dt=Fe*je-Ue*Wt,Ft=Fe*Wt+Ue*je,Bt=Dt*le+At*he;return ee(Q+X*(L*Bt-H*Ft),ae+X*(At*le-Dt*he),ne+X*(H*Bt+L*Ft),1,nt,kt,Tt,Lt)},f=n?vv(y,n):y;w&&!(w%32)&&await t(),w++;let{x:M,y:k,z:E}=f,T=Mr(Go(21.92*M+43.17*E)*31415.926),A=Mr(T*23.47),D=Mr(T*137.16),B=Mr(T*317.13)*as,L=pa(B),H=Go(B),_=Go(1.13*M+.62*E)*Go(.84*E-.45*M),R=T<.1+.15*Math.max(0,_)?3:T>.96+.1*Math.min(0,_)?4:f.yellow??A>.5?2:1,P=R===4,C=R===2,F=R===3,V=f.n&&f.h/f.n>.13&&f.h/f.n<.65,te=.62*(V?f.h/f.n:.32+.1*A)*(.96+.28*(D-.42)+.068*_+(P?.19:C?-.04:F?-.08:0)),X=(.046+.018*A)*ha(te*3.8+.14)*(P?.66:F?.77:C?.87:1),Y=Math.round(255*ha(te*2.45)),re=V?Math.min(.76,.57*te/Math.max(.001,Math.hypot(f.dx,f.dz)/f.n)):0,Z=V?f.dx*re/f.n:.07*L,oe=V?f.dz*re/f.n:.07*H,$=(P?.07:.022)+.012*A,Q=M+Z+L*$,ae=k+te,ne=E+oe+H*$,I=z,N=[],W=[];r.set(I,N);let G=-1;for(let ge of[0,.32,.61,.82]){let Fe=ge*ge,Ue=ge*(1.16-.16*ge),At=P?.028*Fe:$*Fe,nt=M+Z*Ue+L*At,kt=k+ge*te,Tt=E+oe*Ue+H*At;if(J(nt,kt,Tt,Fe,ge),ge===0||ge>.7)continue;let Lt=B+(ge<.5?2.56:-.42)+D*.8,je=pa(Lt),Wt=Go(Lt),Dt=(ge<.5?.096:.072)*(.71+.49*A),Ft=(O,U,se,de)=>ee(nt+(je*O-Wt*U)*Dt,kt+se*Dt,Tt+(Wt*O+je*U)*Dt,Fe,6,.5+U*1.98,O,de),Bt=Ft(0,0,0,.67),Pt=Ft(.51,-.24,.37,.87),Ao=Ft(.52,0,.31,1.18),on=Ft(.55,.22,.4,.74),Wo=Ft(1,0,.73+D*.19,1.21);N.push(Bt,Pt,Wo,Bt,Wo,on),v(Bt,Pt,Ao),v(Bt,Ao,on),v(Pt,Wo,Ao),v(Ao,Wo,on)}P&&(J(Q-.073*L,ae+.002,ne-.073*H,.86,.91),J(Q-.046*L,ae+.026,ne-.046*H,.96,.95),J(Q-.022*L,ae+.014,ne-.022*H,.995,.98)),J(Q,ae,ne,1,1);for(let ge=1;ge<W.length;ge++){let Fe=W[ge-1],Ue=W[ge];N.push(Fe,Fe+1,Ue,Ue,Fe+1,Ue+1)}let ce=P?1.85+.28*A:.108+.5*Mr(T*52.1),le=pa(ce),he=Go(ce),ie=K(0,0,0,-.145,7,.5,0,.68),fe=z;for(let ge=0;ge<5;ge++)K(ge*as/5,.306,0,.066,7,ge/4,1,.89+.19*Go(ge*3+B));for(let ge=0;ge<5;ge++)v(ie,fe+ge,fe+(ge+1)%5);let ve=P||C||F?5:8,xe=P?1.25:C?.71:F?.28:.31+.12*D,be=K(0,0,0,0,R,.5,0,.73),ke=[];for(let ge=0;ge<ve;ge++){let Fe=T*as+as*ge/ve,Ue=.91+.167*Mr(T*27+9.13*ge),At=(F?.335:P?.548:C?.5:.271)*Ue,nt=xe*(.77+.47*Mr(ge*4.31+17*T)),kt=.99+.161*pa(Fe+B-.45)+.103*Go(ge*71.3+T),Tt=(Pt,Ao,on,Wo)=>K(Fe,Pt*Ue,Ao*At,on,R,.5+.5*Ao,Pt,Wo*kt),Lt=Tt(.43,-.89,.39*nt,.85),je=Tt(.45,.91,.42*nt,.98),Wt=Tt(.748,-1,.8*nt+.09,1.12),Dt=Tt(.787,.98,.82*nt+.073,.96),Ft=Tt(.96,-.491,nt+.032,1.18),Bt=Tt(1,.4,.906*nt,1.02);if(ke.push(Wt,Bt),C||P){let Pt=Tt(.591,0,.34*nt,.81);v(be,Lt,Pt),v(be,Pt,je),v(Lt,Wt,Pt),v(Wt,Ft,Pt),v(Pt,Ft,Bt),v(Pt,Bt,Dt),v(Pt,Dt,je)}else v(be,Lt,je),v(Lt,Wt,Ft),v(Lt,Ft,je),v(je,Ft,Bt),v(je,Bt,Dt)}for(let ge=0;ge<ke.length;ge++)N.push(be,ke[ge],ke[(ge+1)%ke.length]);let Me=K(0,0,0,0,5,.5,.5,.48),De=K(0,0,0,P?.53:C?.302:.244,5,.5,.5,1.19),Ne=z,ct=P?5:C?6:8,ut=P?.107:C?.163:.193+.022*A,zt=P?.344:C?.192:.122;for(let ge=0;ge<ct;ge++){let Fe=as*ge/ct;K(Fe,ut,0,zt+.025*(ge%2),5,.5+.5*pa(Fe),.5+.5*Go(Fe),.89+.137*Go(Fe))}for(let ge=0;ge<ct;ge++){let Fe=Ne+ge,Ue=Ne+(ge+1)%ct;v(De,Fe,Ue),v(Me,Ue,Fe)}}if(z>p||b>g.length)throw Error("Flower field exceeded its bounds");let S=(y,f,M,k=!1)=>o.setAttribute(y,new ye(f.subarray(0,z*M),M,k));return S("position",d,3),S("_flower_root",h,3),S("uv",i,2,!0),S("_flower_flex",u,1,!0),S("flowerForm",l,1),S("flowerWind",x,1,!0),S("flowerTone",m,1,!0),o.deleteAttribute("normal"),o.setIndex(new ye(z<=65535?Uint16Array.from(g.subarray(0,b)):g.subarray(0,b),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var Uu=`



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
`;var xv=.35,gv=.7,ss={top:7.75,fall:.812,ridge:-3.52};function yv(e=0){let t=xv+e,[n,o]=lt.x,[r,s]=lt.z,a=Math.SQRT1_2,c=Math.hypot(1,ss.fall),p=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let d of[1,-1])for(let h of[1,-1]){let i=d>0?o-t:n+t,u=h>0?s-t:r+t;p.push([d*a,0,h*a,a*(d*i+h*u-gv)])}for(let d of[1,-1])p.push([0,1/c,d*ss.fall/c,(ss.top-1.3*e+d*ss.fall*ss.ridge)/c]);return p}var wv=.55;function is(e,t=0){let n=t?null:is(e,wv),o=new oa().setFromMatrix4(e),r=new j().setFromMatrixPosition(e),s=new j,a=yv(t).map(([b,w,v,S])=>(s.set(b,w,v).applyMatrix3(o),[s.x,s.y,s.z,S+s.dot(r)])),c=a.length,p=new Float64Array(c),d=Float64Array.from(a.flat()),h=e.clone().invert(),i=0,u=0,l=0;function m(b){if(s.copy(b).applyMatrix4(h),s.x>lt.x[0]-.1&&s.x<lt.x[1]+.1&&s.z>lt.z[0]-.1&&s.z<lt.z[1]+.1)return!1;n?.from(b),i=b.x,u=b.y,l=b.z;for(let w=0;w<c;w++)p[w]=a[w][0]*i+a[w][1]*u+a[w][2]*l-a[w][3];return!0}function x(b,w,v){let S=0,y=1;for(let f=0,M=0;f<c;f++,M+=4){let k=p[f],E=d[M]*b+d[M+1]*w+d[M+2]*v-d[M+3];if(k>0){if(E>=0)return!1;let T=k/(k-E);T>S&&(S=T)}else if(E>0){let T=k/(k-E);T<y&&(y=T)}if(S>=y)return!1}return!0}function g({min:b,max:w}){if(!x((b.x+w.x)/2,(b.y+w.y)/2,(b.z+w.z)/2))return!1;for(let v=0;v<8;v++)if(!x(v&1?w.x:b.x,v&2?w.y:b.y,v&4?w.z:b.z))return!1;return!0}function z({min:b,max:w}){for(let v=0,S=0;v<c;v++,S+=4)if(p[v]>0&&d[S]*(d[S]>0?b.x:w.x)+d[S+1]*(d[S+1]>0?b.y:w.y)+d[S+2]*(d[S+2]>0?b.z:w.z)-d[S+3]>=0)return!0;return!1}return{from:m,hides:g,apart:z,through:x,solid:!0,self:n}}var{cos:Ni,sin:va,abs:$u,PI:bv}=Math,Tn=-1.921;function ju(e,t,n){function c(h,i,u,l,m,x,g=.004){let z=pe(...h),b=pe(...i).sub(z),w=b.length();b.normalize();let v=($u(b.y)>.92?pe(0,0,1):pe(0,1,0)).cross(b).normalize(),S=b.clone().cross(v),y=u/2,f=l/2,M=g,k=[[-y,-f+M],[-y+M,-f],[y-M,-f],[y,-f+M],[y,f-M],[y-M,f],[-y+M,f],[-y,f-M]],E=va(8*x)*.246,T=Ni(7*x)*.726,A=(B,L)=>{let[H,_]=k[L%8],R=z.clone().addScaledVector(b,w*B).addScaledVector(v,H).addScaledVector(S,_),P=R.z<.798?.63:1,C=.53+.29*(1+_/f)+.18*$u(H)/y+.06*Ni(x);return t(R,m,P*C,w*(B-.5)+E,T+.73*_+.64*H,-42,x)},D=e.mark().vertex;for(let B=0;B<8;B++)A(0,B),A(1,B);for(let B=0;B<8;B++){let L=D+B*2,H=D+(B+1)%8*2;e.face(L,H,L+1,H+1,!1),B>0&&B<7&&(e.face(D,H,L,void 0,!1),e.face(D+1,L+1,H+1,void 0,!1))}for(let B=0;B<16;B+=4){let L=D+B,H=D+(B+4)%16;e.farFace(L,H,L+1,H+1)}e.farFace(D,D+12,D+4,D+8),e.farFace(D+1,D+5,D+13,D+9)}function p(h,i,u,l){e.grid(3,8,(m,x)=>{let g=ft*m,z=l*(1-.93*x*x*x),b=pe(h+z*Ni(g),i+z*va(g),u+l*(1.71*x-1.56*x*x)-.001);t(b,x===1?5650464:x>0?13215074:5390387,.95+.31*va(g))},!1)}let d=Tn;for(let h of[-1,1]){let i=d+h*.322;c([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),c([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),c([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),p(i,.252,.793,.007)}c([d-.482,.413,.888],[d+.482,.413,.888],.328,.028,7557691,4),c([d-.478,.504,.769],[d+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let i=d+h*.474;c([i,.497,.747],[i,.497,1.023],.036,.177,8476727,h+4),c([i,.59,.74],[i,.59,1.028],.058,.03,9727815,h+7)}c([d-.492,.459,1.038],[d+.492,.459,1.038],.038,.084,8476727,3),c([d-.492,.544,1.038],[d+.492,.544,1.038],.038,.084,8476727,6),c([d-.5,.421,1.042],[d+.5,.421,1.042],.049,.021,6767919,8),c([d-.512,.59,1.043],[d+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let i of[.461,.536])p(d+h*.466,i,1.057,.006);e.grid(5,21,(h,i)=>{let u=.562+.008*va(bv*i)+.004*va(27*h+4*i)+.003*Ni(28*i+h),l=pe(d+(h-.5)*.932,u,1.026-.247*i);t(l,n(4732704,6309936,i),.64+.18*va(13*h+6*i),2*h-1,i,-85,0)},[3,2])}var{cos:qe,sin:Te,abs:Oi,PI:lo}=Math,Sv=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Dc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Mv=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function xa(e,t,n,o){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*r).addScaledVector(n,3*s*r*r).addScaledVector(o,r*r*r)}}function Ku(e,t=[]){let n=[],o=new Oe,r=new Oe,s=[{vertex:0,near:0,far:0}],a=(w,v,S)=>o.set(w).lerp(r.set(v),S),c=pe(0,0,0),p=0,d=0;function h(w,v,S=1,y=0,f=0,M=0,k=0){let E=e.point(c.set(w.x+p,w.y-d,w.z),v,S);return n.push(Math.round(127*y),Math.round(127*f),M,Math.round(125*Te(k*19.3))),E}function i(w,v,S,y,f){let M,k,E;e.grid(y,4,(T,A,D)=>{if(!D){M=w(A);let _=w(A+.001).sub(w(A-.001)).normalize();k=_.clone().cross(pe(1,0,.47)).normalize(),E=_.cross(k)}let B=ft*T,L=v+(S-v)*A,H=M.clone().addScaledVector(k,L*qe(B)).addScaledVector(E,L*Te(B));h(H,a(4608817,9349972,A),.86+.26*qe(B+.5),2*T-1,A,0,f)},[1,y>7?4:3])}function u(w,v,S,y,f,M,k=!1){let E=qe(v),T=Te(v),A=.59*Te(M*7),D=Te(M*3.4)>.26,B=k?D?5276754:9675598:D?7379288:10990417,L=k?4:S>.105?7:5,H=k?2:4;e.grid(L,H,(_,R)=>{let P=2*_-1,C=Oi(P),F=Te(lo*(.005+.99*R)),V=.96+.046*Te(R*27+M)+.043*Te(R*35+P),q=k?1+.13*Te(11*R+M)+.086*qe(7*R):1,te=y*q*F**(k?.62:.86)*(.54+.97*R)*P*V,X=R*S,Y=.218*S*Te(M*4)*R*R,re=A+.53*Te(M*6+.7)*R+.128*Te(7*R+M),Z=te*qe(re)+Y,oe=f*R+S*(.26*Te(R*lo*.97)-.095*R*R)+te*Te(re)+y*F*(.163*C+.132*Te(R*8+M)*P),$=w.clone().add(pe(E*X-T*Z,oe,T*X+E*Z));$.z=Math.max(.818,$.z);let Q=D?1129520:1327920,ae=(.192+.73*R)*(.93+.15*Te(M)),ne=.61+.28*R+.23*qe(v),ee=(k?.98:1.06)*ne*(1-.22*P+.14*C+.09*Te(R*7+M))*(.58+.51*Math.min(1,Math.max(0,($.y-.54)*6.9)));h($,a(Q,B,ae),ee,P,R,42,M)},[H,Math.ceil(L/2)])}function l(w,v,S){let[y,f,M,k,E,T,A,D,B,L]=w,H=L>1,_=pe(Tn+y,f,M),R=pe(k,E,T).normalize(),P=pe(0,1,0).cross(R).normalize(),C=R.clone().cross(P),F=$=>P.clone().multiplyScalar(qe($)).addScaledVector(C,Te($)),V=($,Q,ae)=>_.clone().addScaledVector(R,A*Q).addScaledVector(F($),A*ae),q=S*3.81,te=v.clone().lerp(_,.43).add(pe(.03*Te(S),.024,-.019*qe(S*4))),X=xa(v,te,V(0,-1.06,0),_);i(X,.0039,.0027,8,S);let Y=Math.atan2(M-v.z,Tn+y-v.x);for(let $=0;$<(H?1:3);$++){let Q=.229+$*.176+.026*Te(S),ae=.096+.021*qe(S*7+$)-.017*$,ne=Y+($%2?1:-1)*(1.14+.45*qe(S+$));u(X(Q),ne,ae,ae*(.298-.022*$),.034-.005*$+.022*qe(S*6+$),S+2.16*$)}for(let $=0;$<5;$++){let Q=q+$*ft/5,ae=F(Q-lo/2);e.grid(4,2,(ne,ee)=>{let I=2*ne-1,N=-.195+.255*ee+(H?.56*ee*ee:-.082*ee*ee),W=.036+(H?.388:.516)*Te(ee*1.78),G=V(Q,N,W).addScaledVector(ae,A*.15*I*(.04+Te(ee*lo)));h(G,a(3167288,9083457,ee),ne===.5?1.14:.81,I,ee,0,Q)},!1)}let[re,Z,oe]=Sv[D];for(let $=0;$<B;$++){let Q=q+2.49*$,ae=q+$*ft/B+.078*qe(Q*6),ne=F(ae-lo/2),ee=F(ae),I=.973+.064*qe(Q*3),N=(H?.317:Te(lo/B)*.99)*(.94+.14*Te(Q*7)),W=L+.11*Te(Q*4)+.103*($%2),G=.129*qe(Q*5);e.grid(H?4:8,H?4:8,(J,ce)=>{let le=2*J-1,he=Oi(le),K=le*le,ie=N*(.049+Te(lo*(.009+.958*ce))**.59)*(.61+.798*ce),fe=ce*ce*ce,ve=.045*(1-he)**3,xe=.021*qe(le*6+Q)+.011*Te(le*14+Q*4)-ve,be=.038+I*ce+fe*(xe-.044*K),ke=.012+ce*(.14+W*ce)+fe*(G+.063*Te(le*6+Q)-.19)+K*ie*(.33+.14*qe(Q))+.119*ie*le*(Te(Q*8)+.61)+.011*ce*Te(9*le+Q*3);H&&(be=.032+.38*Te(2.55*ce),ke=.012+ce*1.04-.079*fe*K);let Me=_.clone().addScaledVector(ee,A*be).addScaledVector(ne,A*ie*le).addScaledVector(R,A*ke),De=ce<.5?a(re,Z,Math.min(1,2.3*ce)):a(Z,oe,2*ce-1),Ne=(.86+.052*ce+.081*qe(ae))*(.96+.129*le+.087*qe(2*lo*le+Q)*ce-.172*he**4);h(Me,De,Ne,le,ce,85,Q)},H?[2,2]:[4,3])}if(H){e.grid(3,8,($,Q)=>{let ae=V($*ft,.788+.279*Q,.245*qe(lo*.5*Q));h(ae,a(re,Z,Q),.69+.26*Q)},[2,3]);return}e.grid(4,12,($,Q)=>{let ae=$*ft,ne=V(ae,.026+.172*Te(lo*.5*Q),.186*qe(lo*.5*Q));h(ne,a(9782044,D===0?16761134:16230950,Q),.76+.42*Q+.12*Te(ae),2*$-1,Q,127,q)},[3,2]);for(let $=0;$<15;$++){let Q=q+$*ft/15+.066*Te($*7),ae=.029+.008*qe(Q*8),ne=V(Q,.145+.044*Te(Q*7),.234+.035*qe(Q*7+q)),ee=V(Q,.032,.14),I=F(Q-lo/2),N=ne.clone().addScaledVector(R,A*.034),W=ne.clone().addScaledVector(R,-A*.034),G=h(ee.clone().addScaledVector(I,-A*.013),11883814),J=h(ee.clone().addScaledVector(I,A*.013),11883814),ce=h(ne.clone().addScaledVector(I,-A*.013),16766055),le=h(ne.clone().addScaledVector(I,A*.013),16766055);e.face(G,J,ce,le,!1);let he=h(N,16772225,1.34),K=h(W,12938258),ie=$%3===1?16759848:16765510;for(let fe=0;fe<4;fe++)h(ne.clone().addScaledVector(F(Q+fe*lo/2),ae*A),ie,.98+.14*Te(Q+fe));for(let fe=0;fe<4;fe++){let ve=K+1+fe,xe=K+1+(fe+1)%4;e.face(ve,xe,he,void 0,!1),e.face(xe,ve,K,void 0,!1)}}}function m(w,v,S){let[y,f,M]=v,k=Math.atan2(M,y),E=pe(w.x+y,f,w.z+M),T=xa(w,w.clone().add(pe(.065*y,.104,.017)),E.clone().add(pe(-.36*y,.027,-.26*M)),E);i(T,.004,.0021,5,S);for(let A=0;A<6;A++){let D=A*2.4+S,B=A>>1,L=.387+.227*B+.037*(A%2),H=.113+.023*qe(D)-.009*B,_=.052-.011*B+.038*Te(4*D),R=k+(A%2?1:-1)*(.765+.481*qe(D)+.26*B)+.298*Te(S);u(T(L),R,H,H*(.287+.059*qe(3*D)),_,D)}u(E,k+.132*Te(S),.097+.028*Te(S*8),.03,.016+.027*qe(S),S)}function x(w){for(let{x:S,z:y,seed:f,shoots:M,heads:k,buds:E}of w){s.push(e.mark());let T=pe(Tn+S,.541,y),A=xa(T,pe(T.x,.584,y+.011),pe(T.x-.025*Te(f),.617,y),pe(T.x+.025*qe(f),.655,y+.026));i(A,.0061,.0042,5,f);for(let D=0;D<M.length;D++){let B=f+D*.896,L=T.clone().add(pe(.043*qe(B*3),0,.048*Te(B)));m(L,M[D],B)}for(let D=0;D<E.length;D++)l([...E[D],5,1.18],A(.46+D*.16),f+2.35+D);for(let D=0;D<k.length;D++)l(k[D],A(.52+.148*D),f+.91*D)}for(let S=0;S<8;S++){let y=S*2.48+(w===Dc?.9:1.8),f=pe(Tn-.397+.112*S,.548,.969+.019*Te(y)),M=f.clone().add(pe(.026*qe(y),.097+.025*Te(y*23),.051)),k=xa(f,f.clone().add(pe(0,.059,.01)),M.clone().add(pe(.021,0,-.03)),M);i(k,.0029,.0023,4,y);for(let E=0;E<5;E++){let T=y+E*2.379;u(k(.641+.089*E),1.57+2.49*qe(T),.096+.022*Te(T),.032,.017+.013*qe(T*3),T,!0)}}s.push(e.mark());let v=w===Dc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[S,y,f,M]of v){let k=pe(Tn+S,.548,.951),E=pe(k.x+.332*f,.623,1.094),T=xa(k,k.clone().add(pe(.014,.151,.061)),E.clone().add(pe(-.005,.046,0)),E),A=pe(k.x+f,y,1.104+.021*qe(M)),D=xa(E,E.clone().add(pe(.017,.48*(y-.623),.021)),A.clone().add(pe(.035*Te(M),.031,.013)),A);i(T,.003,.0026,6,M),i(D,.0026,.0013,6,M);for(let L=0;L<3;L++){let H=M+2.4*L;u(T(.31+.189*L),1.57+Te(H),.094+.019*Te(H),.033,.006+.026*qe(H),H)}let B=Math.ceil((.66-y)*29);for(let L=0;L<=B;L++){let H=L/B,_=D(H),R=M+3.71*L,P=(.054+.014*qe(R))*(1-.32*H),C=L===B?.21*Te(R):(L%2?1:-1)*(.794+.35*Te(R)),F=-.143+.63*qe(R*3);e.grid(5,4,(V,q)=>{let te=2*V-1,X=te*.413*P*Te(lo*(.005+.99*q))**.66*(1.36-.767*q),Y=P*q-.29*Oi(X),re=pe(_.x+Te(C)*Y+qe(C)*X,_.y-qe(C)*Y+Te(C)*X,_.z+.28*P*Te(lo*q)+.24*Oi(X)+F*X+.25*Y),oe=L>=B-2?10795347:qe(R)>.49?7442767:6133577;h(re,a(1654311,oe,.36+.63*q),.834-.197*te+.127*Te(R*7),te,q,42,R)},[4,3])}}ju(e,h,a)}x(Dc),p=5.838-Tn,d=.043,x(Mv);let g=e.finish("Kitchen wildflowers"),z=g.geometry,b=new Int8Array(4*z.attributes.position.count);b.set(n,s[1].vertex*4);for(let w=0;w<t.length;w+=5)b.set([Math.round(127*t[w+1]),Math.round(127*Math.min(1,t[w+2])),t[w+3],Math.round(125*Te(t[w+4]*19.3))],t[w]*4);return z.setAttribute("floret",new sf(b,4,!0)),Ev(g,s,e.mark()),g}function Ev(e,t,n){let o=e.geometry,r=o.attributes.position,s=pe(0,0,0),a=new Ae,c=new Qt;for(let S=0;S<t.length;S++){let y=t[S],f=(t[S+1]??n).vertex;y.box=new et;for(let M=y.vertex;M<f;M++)y.box.expandByPoint(s.fromBufferAttribute(r,M));y.box.expandByScalar(.195),y.wide=y.box.clone().expandByScalar(.15)}let p=null;e.onBeforeShadow=()=>{let S=e.userData.lod;S.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(p=o.index,o.setIndex(S.far))},e.onAfterShadow=()=>{p&&o.setIndex(p),p=null};let{near:d,far:h}=e.userData.lod,i=t[1].near-t[1].far,u=new ye(new d.array.constructor(h.count+i),1);u.array.set(d.array.subarray(0,t[1].near)),u.array.set(h.array.subarray(t[1].far),t[1].near);for(let S of[...t,n])S.mixed=S.far?S.far+i:0;let l=pe(Tn,.705,.924),m=pe(5.838,.662,.924),x=pe(0,0,0),g=!1,z=!1,b=null,w=pe(4.666,1.216,-8.097),v=(S,y)=>s.copy(S).applyMatrix4(e.matrixWorld).distanceToSquared(x)>y*y;e.onBeforeRender=(S,y,f)=>{if(o.drawRange.start||o.drawRange.count!==1/0||f.isArrayCamera||o.index!==d&&o.index!==h)return;let M=o.index===d?"near":"far";x.setFromMatrixPosition(f.matrixWorld),M==="near"&&v(l,6)&&v(m,6)&&(M=v(w,6)?"far":"mixed",o.setIndex(M==="far"?h:u),z=!0),a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(a);let k=0,E=t.length;b||=is(new Ae);let T=!e.userData.seenThrough?.()&&b.from(s.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),A=B=>!c.intersectsBox(B.box)||T&&b.self.hides(B.wide);for(;k<E&&A(t[k]);)k++;for(;E>k+1&&A(t[E-1]);)E--;if(!k&&E===t.length)return;let D=(t[k]??n)[M];o.setDrawRange(D,(t[E]??n)[M]-D),g=!0},e.onAfterRender=()=>{z&&o.setIndex(d),z=!1,g&&o.setDrawRange(0,1/0),g=!1}}function Xu(e){e.uniforms.uGardenBrush=Io(),e.uniforms.uTimber=er(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=ki+tr+`varying vec4 vFloret;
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
    }`)}var{sin:We,cos:St,abs:zv,PI:Er}=Math,cs={x:1.466,y:2.511,z:-8.026,pitch:.36},kv=[.12,.42,.68,.88,.99,1,.86,.4],Tv=[.1,.42,.74,.93,.97,.78,.46,.02];function Zu(e,t,n,o,r,s,a,c,p,d=!1){let h=d?kv:Tv,i=h.length-1;e.grid(i,4,(u,l,m,x)=>{let g=2*u-1,z=Math.abs(g),b=d?0:.05*We(l*23+p)+.04*We(l*37+g*2),w=h[x]*(1+b*z),v=l*l*l,S=d?l+v*(.05*z-.075*(1-z)**2+.02*We(g*7+p)):l-.03*z*l,y=d?(.52*g*g*w+l*l)*.64+v*(.1*We(g*4+p)-.16*z*z)+.06*We(p*3)*g:(.3*z*w+l*l)*.64+.1*z*We(l*15+p+g*2)*w,f=n.clone().addScaledVector(o,S).addScaledVector(r,g*w).addScaledVector(s,y);t(e.point(f,Ii(a,c,l),(d?.98+.05*g:1.04-.09*g-.05*z)*(.78+.3*l)),g,l,d?85:42,p)},[4,d?5:4])}var _v=new Oe,Rv=new Oe,Ii=(e,t,n)=>_v.set(e).lerp(Rv.set(t),Math.min(1,n*1.55)),Yu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Av(e,t,n,o,r,s,a,c,p,d){e.grid(Yu.length-1,2,(h,i,u,l)=>{let[m,x]=Yu[l],g=2*h-1,z=u===1?Math.max(0,m):m,b=.2*We(Er*Math.max(0,m))-.17*m*m,w=n.clone().addScaledVector(r,a*z).addScaledVector(o,a*x*g).addScaledVector(s,a*(b-.24*x*Math.abs(g)));t(e.point(w,Ii(c,p,.18+.62*x*Math.abs(g)+.3*Math.max(0,m)),(u===1?1.26:.88+.14*g)*(.86+.12*St(d*5))),g,Math.max(0,m),42,d)},[2,3])}function Lv(e,t,n,o,r,s,a,c=5){let p=o.clone().normalize(),d=pe(0,1,0).cross(p).normalize(),h=p.clone().cross(d);for(let u=0;u<c;u++){let l=ft*u/c+a,m=r*(c===5?.54:.31),x=d.clone().multiplyScalar(St(l)).addScaledVector(h,We(l)).multiplyScalar(r*(1+.13*We(u*13+a))),g=h.clone().multiplyScalar(St(l)*m).addScaledVector(d,-We(l)*m);Zu(e,t,n,x,g,p.clone().multiplyScalar(r*(.39+.26*St(5*u+a))),...s,a+u*2.4,!0)}let i=(u,l,m)=>n.clone().addScaledVector(p,r*l).addScaledVector(d,r*m*St(u)).addScaledVector(h,r*m*We(u));e.grid(3,8,(u,l)=>{let m=u*ft;t(e.point(i(m,.02+.17*We(Er*.5*l),.19*St(Er*.5*l)),Ii(10115614,15905340,l),.78+.36*l+.1*We(m)),2*u-1,l,127,a)},[2,3]);for(let u=0;u<11;u++){let l=u*ft/11+a,m=.17+.05*We(u*7),x=.27+.04*St(u*5+a),g=e.point(i(l,m-.03,x-.045),14257954,.9),z=e.point(i(l-.13,m+.02,x),16764764,1),b=e.point(i(l+.13,m+.02,x),15773754,1),w=e.point(i(l,m+.05,x+.045),16770442,1.1);e.face(g,z,b,w,!1)}}function Qu(){let e=ns({lod:!0}),t=[],n=(a,c,p,d,h)=>t.push(a,c,p,d,h),o=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(a,c)=>{n(e.point(pe(3.71+1.91*a,s+.007*We(Er*c)+.0035*We(41*a+4*c)+.003*St(29*c+23*a),-8.178+.332*c),Ii(4140828,5915949,c),.62+.17*We(31*a+6*c)),2*a-1,c,-85,0)},[3,3]);for(let[a,c,p,d,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=pe(a,1.137,-8.051+.034*We(d)),u=pe(a,s-.004,i.z);for(let l=0;l<18;l++){let m=d+l*2.4,x=.095+.07*(.5+.5*We(l*4+d)),g=pe(x*We(m)+p*.5,c*(.48+.48*St(l*3.7))+.055,x*St(m)-.042),z=i.clone().addScaledVector(g,.31);e.tube(u,z,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*We(l*2.3+d));Zu(e,n,z,g,pe(b*St(m),.012*We(l),-b*We(m)),pe(.002,-.105,-.029),l%3?4807993:4875079,l%3?9281112:9218677,m)}for(let l of h){let m=i.clone().add(pe(p*.36+.055*St(l),.141,-.06+.033*We(l))),x=m.clone().add(pe(.073*We(l)+p,c+.053*St(4*l),-.084+.063*St(l)));e.tube(u,m,.004,.003,7963731,5,!1),e.tube(m,x,.003,.002,9543773,5,!1),kf(e,m,l,.017,.054,.083,5598023,10200425,.019);let g=d===3||d===5||d===7||d===15;Lv(e,n,x,pe(.72*We(l),.61+.44*We(3*l),-.87),.037+.011*St(7*l),g?r:o,l,g?5:8)}}for(let[a,c,p,d]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=u=>pe(a+p*u+.024*We(u*6+a*4),1.205+.035*We(Er*Math.min(1,u*5))-c*u,-8.185-.095*Math.min(1,u*5)-.012*We(u*7+a*9)),i=h(0);e.tube(pe(a-.01,s-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let u=1;u<=d;u++){let l=u/d,m=h(l),x=u*2.4+a*31,g=u%2?1:-1;e.tube(i,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let z=(.066-.026*l)*(1+.16*We(x)),b=g*(.62+.34*We(x*1.7))*(1-.45*(u===d)),w=pe(St(b),-We(b),.16*We(x*2.3)).normalize(),v=pe(.25*g*St(x),.34+.16*We(x*3),-1).normalize(),S=v.clone().cross(w).normalize();S.y>0&&S.negate();let y=m.clone().addScaledVector(w,g*(.026-.012*l)).add(pe(0,.006,-.012-.006*We(x)));Av(e,n,y,w,S,v,z,l>.8?6586943:u%2?2902581:4088640,l>.8?11846760:u%2?6061385:9415004,x),i=m}}return Ku(e,t)}var Hc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Ju(){let e=ns({lod:!0}),t=5260085,n=8743241;function o(a,c,p,d,h,i,u,l=0){let m=[];for(let g of[-1,1])for(let z of[-1,1])for(let b of[-1,1]){let w=z*h*.5,v=b*i*.5;m.push(pe(a+g*d*.5,c+w*St(l)-v*We(l),p+v*St(l)+w*We(l)))}function x(g,z,b,w,v){let S=e.point(m[g],u,v),y=e.point(m[z],u,v);e.face(S,y,e.point(m[b],u,v),e.point(m[w],u,v))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let c of[-1,1]){let p=a+c*.857,d=2.815+.011*We(6*p);for(let h=0;h<5;h++){let i=h*13+p,u=p+(h-2)*.099,l=d+.009*St(i*4),m=1.277+.012*We(i*7);o(u,l+m*.5,-7.854,.097,m,.061,r[(h+(c===1?2:0))%5]);for(let x=0;x<7;x++){let g=u+.043*We(7*x+i),z=l+(x%2?1.276:0),b=(x%2?-1:1)*(.062+.057*We(3*x+i)),w=-7.8856,v=e.point(pe(g-.008,z,w),11442037),S=e.point(pe(g+.006,z,w),11836280);e.face(v,S,e.point(pe(g+.003,z+b,w),9011560))}}for(let h of[.19,1.071]){let i=d+h;o(p,i,-7.901,.5,.079,.039,7633766),o(p,i+.038,-7.926,.5,.009,.009,10921346),o(p-c*.117,i,-7.926,.31,.028,.011,t),e.tube(pe(p-c*.267,i-.038,-7.92),pe(p-c*.267,i+.038,-7.92),.014,.014,t,7);for(let u of[0,.19])e.blob(p-c*u,i,-7.935,.01,.01,.005,10059869,0,4)}}let s=cs.x;for(let a of[-1,1]){let c=s+.643*a;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-cs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let c=s+(a-4.5)*.165,p=.011*St(a*1.35)-.016*We(a*Er/9);o(c,cs.y+p*.4,cs.z,.163,.044,.598+.016*We(a*3),[8744275,9599835,9008734][a%3],-cs.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Hc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let c=7,p=.021,d=[];for(let h=0;h<=c;h++){let i=h/c*Er/2,u=.232,l=.594+u*We(i),m=-7.826-.25*(1-St(i)),x=pe(0,.25*We(i),u*St(i)).normalize(),g=.019+.007*zv(2*h/c-1);d.push([-1,1].map(z=>[-1,1].map(b=>pe(a+b*p,l+z*g*x.y,m+z*g*x.z))))}for(let h=0;h<c;h++){let[i,u]=[d[h],d[h+1]],l=6440757,m=.62+.4*h/c,x=(g,z,b,w,v)=>e.face(e.point(g,l,v),e.point(z,l,v),e.point(b,l,v),e.point(w,l,v));x(i[0][0],i[0][1],u[0][0],u[0][1],1.25-m*.5),x(i[1][1],i[1][0],u[1][1],u[1][0],m),x(i[0][1],i[1][1],u[0][1],u[1][1],.88),x(i[1][0],i[0][0],u[1][0],u[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var qi=1e-4,_n=48;function ed(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},c)=>a.forEach((p,d)=>{r[p]=c,s[p]=d})),t.forEach(({ids:a,at:c},p)=>{let d=a.map(c),h=0,i=0;for(let[y,f]of d)h=Math.max(h,y),i=Math.max(i,f);let u=new Float32Array(_n).fill(-1),l=new Float32Array(_n).fill(9),m=new Float32Array(_n).fill(-9),x=(y,f)=>Math.min(_n-1,Math.max(0,Math.floor(y/f*_n))),g=(y,f)=>{let M=x(y,h),k=x(f,i);u[M]=Math.max(u[M],f),l[k]=Math.min(l[k],y),m[k]=Math.max(m[k],y)};for(let[y,f]of d)g(y,f);for(let y=0;y<n.length;y++){let f=n[y],M=n[y%3===2?y-2:y+1];if(f>M||r[f]!==p||r[M]!==p)continue;let[k,E]=d[s[f]],[T,A]=d[s[M]],D=Math.ceil(2*_n*Math.max(Math.abs(T-k)/h,Math.abs(A-E)/i));for(let B=1;B<D;B++)g(k+(T-k)*B/D,E+(A-E)*B/D)}let z=y=>y.map((f,M)=>{let k=[y[M-1],f,y[M+1]].filter(E=>E!==void 0&&Math.abs(E-f)<.03);return k.reduce((E,T)=>E+T,0)/k.length}),b=z(u),w=z(l),v=z(m),S=(y,f,M)=>{let k=Math.min(_n-1,Math.max(0,f/M*_n-.5)),E=Math.floor(k),T=Math.min(_n-1,E+1);return Math.abs(y[E]-y[T])>.05?y[x(f,M)]:y[E]+(y[T]-y[E])*(k-E)};d.forEach(([y,f],M)=>{let k=Math.max(0,Math.min(S(b,y,h)-f,y-S(w,f,i),S(v,f,i)-y)),E=a[M]*4;o[E]=y/qi,o[E+1]=f/qi,o[E+2]=k/qi,o[E+3]=p+2})}),o}var Dv=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${_f}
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
`;function td(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${qi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+Dv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:zr,cos:ga,PI:ad,min:kr,max:wa,abs:ya,hypot:od,asin:Hv,floor:Bv}=Math,Bc=ad*2,Pc=(e,t,n)=>{let o=kr(1,wa(0,(n-e)/(t-e)));return o*o*(3-2*o)},Xt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Pv=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Gi=e=>{let t=kr(21.9999,wa(0,(e+2.75)/.25)),n=Bv(t),o=t-n,r=d=>Pv[kr(22,wa(0,d))],[s,a,c,p]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(c-s+o*(2*s-5*a+4*c-p+o*(3*(a-c)+p-s)))},Cc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Rn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Cv=(e,t,n)=>{let o=e-Xt.mid[0],r=n-Xt.mid[1],s=o*Xt.along[0]+r*Xt.along[1];return[s,o*Xt.across[0]+r*Xt.across[1]-Xt.off,t-Gi(s)]},Vi=(e,t,n)=>[Xt.mid[0]+e*Xt.along[0]+(t+Xt.off)*Xt.across[0],n+Gi(e),Xt.mid[1]+e*Xt.along[1]+(t+Xt.off)*Xt.across[1]];function sd(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[c,p,d]=Cv(n.getX(a),n.getY(a),n.getZ(a));if(ya(c)>2.6||d<-.2||d>.075||ya(p)>.11)continue;let h=Cc[0];for(let g of Cc)ya(g[0]-c)<ya(h[0]-c)&&(h=g);let i=ya(c-h[0]),u=t(a),l=c>2.262||c<-2.475,m=(!u||l)&&od(p,d)<(l?.024:.0175),x=!u&&i<.034&&d>.004;if(m||x){r[a]=1;let g=kr(1,.0028/wa(1e-4,od(p,d))),z=i<(l?.3:.17)?h[0]+Math.sign(c-h[0])*kr(i,.016):c;n.setXYZ(a,...Vi(z,p*g,d*g))}else{let g=(1-Pc(.013,.062,i))*(1-Pc(-.08,-.165,d));if(g>0){let z=wa(-Rn.nip,kr(Rn.nip,p*.16));n.setXYZ(a,...Vi(c,p+(z-p)*g,d))}}!u&&i<(ya(c)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let c=a.array,p=[];for(let d=0;d<c.length;d+=3)r[c[d]]&&r[c[d+1]]&&r[c[d+2]]||p.push(c[d],c[d+1],c[d+2]);return new ye(new c.constructor(p),1)}}}var nd=0,rd=1,Wv=2,Fv=3;function Nv(){let e=aa(),t=Rn.r,n=a=>{let c=a?14:6;Cc.forEach(([h,i,u],l)=>{e.id=l;let m=1+.05*zr(l*5.1),x=ga(i),g=zr(i),z=ga(u),b=zr(u);e.shift=([S,y,f])=>{let M=S*x-f*g,k=S*g+f*x;return Vi(h+M,y*z-k*b,y*b+k*z+Gi(h)-Gi(h+M))};let w=Rn.head*m,v=a?[[w,1e-4],[w-6e-4,.004],[w-.0024,.0073],[w-.0054,.0094],[w-.0086,.0098],[w-.0118,.0088],[w-.0142,.007],[w-.0162,.0064],[w-.0184,.0067],[w-.022,.008],[.019,t],[.015,t],[Rn.crotch,t]]:[[w,1e-4],[w-.004,.0088],[w-.01,.0096],[w-.016,.0064],[Rn.crotch,t]];e.net(v.length-1,c,(S,y,f,M)=>{let[k,E]=v[M],T=S*Bc;e.put([E*ga(T),E*zr(T),k],S,k,nd)}),a&&e.net(3,c,(S,y,f,M)=>{let k=S*Bc,E=t+[2e-4,.001,.001,2e-4][M];e.put([E*ga(k),E*zr(k),[.0108,.011,.0182,.0184][M]],S,M/3,Wv)});for(let S of[-1,1]){let y=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],f=(M,k)=>{let E=Rn.crotch+(Rn.foot*m-Rn.crotch)*M,T=t*(1-.1*M)*(M>.9?Math.sqrt(wa(.1,1-((M-.9)/.108)**2)):1),A=.004+.003*Pc(.55,1,M),D=Hv(kr(.94,.003/T)),B=D+(ad-2*D)*k;return[T*ga(B),S*(A+T*zr(B)-.003),E]};e.net(y.length-1,a?10:4,(M,k,E,T)=>e.put(f(y[T],M),.5+S*(.05+.4*M),f(y[T],M)[2],nd)),e.net(y.length-1,1,(M,k,E,T)=>e.put(f(y[T],M),M,f(y[T],M)[2],rd)),a&&e.net(1,10,(M,k)=>{let E=f(1,M),T=f(1,.5);e.put(k?[0,(E[1]+T[1])/2,E[2]-8e-4]:E,M,k,rd)})}}),e.shift=h=>h,e.id=20;let p=a?150:40,d=a?9:4;e.net(p,d,(h,i)=>{let u=Xt.end*(2*i-1),l=h*Bc;e.put(Vi(u,Xt.r*ga(l),Xt.r*zr(l)),h,u,Fv)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new ye(s.slice(0,o),1),far:new ye(s.slice(o),1)}}var Ov=`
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
`;function id(e){let{geometry:t,near:n,far:o}=Nv(),r=new bt({side:Ke,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(p,d)=>{s.call(r,p,d),p.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),p.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+Ov+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let c=new Re(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Ui=.5,rr=8;function Iv(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Ui)},()=>[]);for(let i=0;i<e.count;i++){let u=e.getY(i);if(u<=r||u>=n)continue;let l=e.getX(i),m=e.getZ(i);Math.hypot(l-o,m-s)<4&&a[Math.floor((u-r)/Ui)]?.push(l,m)}let c=[],p=o,d=s,h=1;return a.forEach((i,u)=>{for(let l=0;l<4;l++){let m=[];for(let z=0;z<i.length;z+=2)Math.hypot(i[z]-p,i[z+1]-d)<h*1.45+.08&&m.push(i[z],i[z+1]);if(m.length<16)return;let x=z=>{let b=m.filter((w,v)=>v%2===z).sort((w,v)=>w-v);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};p=x(0),d=x(1);let g=[];for(let z=0;z<m.length;z+=2)g.push(Math.hypot(m[z]-p,m[z+1]-d));h=g.sort((z,b)=>z-b)[g.length>>1]}c.push([p,r+(u+.5)*Ui,d,h])}),c}function cd(e,t,n){let o=Iv(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Ui,s[2],s[3]*.8]);let a=[],c=[];return o.forEach(([p,d,h,i],u)=>{for(let l=0;l<rr;l++){let m=l/rr*Math.PI*2;if(a.push(p+i*Math.cos(m),d,h+i*Math.sin(m)),!u)continue;let x=(u-1)*rr+l,g=(u-1)*rr+(l+1)%rr;c.push(x,x+rr,g,g,x+rr,g+rr)}}),fd("Trunk shade",a,c)}function ld({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:d,binding:h}of e){let{nx:i,ny:u}=d,l=n.length/3,m=new Set;for(let{id:x,keys:g,blend:z}of h)r.add(x),z>.3&&m.add(g[0]);n.push(...d.rest);for(let x=0;x<u-1;x++)for(let g=0;g<i-1;g++){let z=x*i+g;m.has(z)&&o.push(l+z,l+z+i,l+z+1,l+z+1,l+z+i,l+z+i+1)}}let s=t.length/3,a=[[],[]],c=1/0,p=-1/0;for(let d=0;d<s;d++)c=Math.min(c,t[d*3]),p=Math.max(p,t[d*3]);for(let d=0;d<s;d++){let h=t[d*3];!r.has(d)&&(h-c<.16||p-h<.16)&&a[h-c<.16?0:1].push(d)}for(let d of a){if(d.length<8)continue;let h=b=>{let w=d.map(v=>t[v*3+b]).sort((v,S)=>v-S);return[w[Math.floor(w.length*.05)],w[Math.floor(w.length*.95)],w[0],w[w.length-1]]},[i,u]=h(0),[,,l,m]=h(1),[x,g]=h(2),z=n.length/3;for(let b of[l,m])n.push(i,b,x,u,b,x,u,b,g,i,b,g);for(let b=0;b<4;b++){let w=(b+1)%4;o.push(z+b,z+b+4,z+w,z+w,z+b+4,z+w+4)}o.push(z+4,z+7,z+5,z+5,z+7,z+6)}return fd("Laundry shade",n,o)}function fd(e,t,n){let o=new Ve;o.setAttribute("position",new Ge(t,3)),o.setIndex(n);let r=new Re(o,new bt({colorWrite:!1,depthWrite:!1,side:Ke}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Wc(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var $i=e=>Wc(e)===1&&e.min.z<-3.52&&Math.abs((e.min.x+e.max.x)/2+1.634)<.3,ud=`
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
    float part=mix(.012+.027*wid+.017*(1.-cq.y),.018+.018*wid,cafe)+uAjar*.60;
    float axis=.5+.013*sin(4.7*cq.y+wid*4.)+.038*upstairs*(wid-.5);
    float span=mix(abs(cq.x-axis)-part,.56-.19*tuck-cq.x,sidePanel);
    pleat=span*(1.+sidePanel*tuck*.58+.9*uAjar);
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
`;var tt=e=>{let t=String(+e.toFixed(5));return t.includes(".")?t:t+"."},[,dd,md,pd,qv]=Af,[ls,ji]=Kt.up,hd=`
vec3 openRoom(vec2 at,vec3 d,float px,float away){
  vec3 o=vec3(${tt((dd+md)/2)}-(at.x-.5)*${tt(md-dd)},${tt(pd)}+at.y*${tt(qv-pd)},${tt(rs.back-Rf)}); d=vec3(-d.x,d.y,max(d.z,.02));
  float near_=${tt(ls)}*d.y-${tt(ji)}*d.z, far_=${tt(ls)}*d.y+${tt(ji)}*d.z, h0=${tt(ls)}*o.y-${tt(ji)}*(o.z-(${tt(Kt.ridge)})), h1=${tt(ls)}*o.y+${tt(ji)}*(o.z-(${tt(Kt.ridge)}));
  float a=near_>.0001?(${tt(Kt.sheet)}-h0)/near_:1e4, b=far_>.0001?(${tt(Kt.sheet)}-h1)/far_:1e4, roof=min(a,b), walls=min((${tt(rs.front)}-o.z)/d.z,abs((d.x<0.?${tt(rs.west)}:${tt(rs.east)})-o.x)/max(abs(d.x),.0001)), foot=d.y<-.0001?(2.80-o.y)/d.y:1e4;
  float t=min(roof,min(walls,foot)); vec3 h=o+d*t, c; float e=px*(1.+t/max(away,.5)), sky=1./(1.+.16*t*t);
  if(roof<=min(walls,foot)){
    float run=a<b?near_:far_, down=t-${tt(Kt.sheet-Kt.foot)}/max(run,.02), c0=(o.x+d.x*down-(${tt(Kt.from)}))/${tt(Kt.bay)}, c1=(h.x-(${tt(Kt.from)}))/${tt(Kt.bay)}, half_=${tt(Kt.wide/2/Kt.bay)}, soft=e/${tt(Kt.bay)}+.004;
    float k=d.x>0.?ceil(c0-half_):floor(c0+half_), under=1.-smoothstep(half_-soft,half_+soft,abs(c0-floor(c0+.5))), side_=d.x>0.?smoothstep(-soft,soft,c1-k+half_):smoothstep(-soft,soft,k+half_-c1);
    float row=abs(h.z-(${tt(Kt.ridge)}))/${tt(Kt.board*ls)}, id=floor(row), seam=min(fract(row),1.-fract(row)), fine=1.-smoothstep(.10,.45,2.*e/${tt(Kt.board)});
    c=vec3(.235,.142,.076)*(.88+.24*wcNoise(vec2(id*7.3,floor(h.x*.6+id*.37))))*(1.-.42*fine*(1.-smoothstep(.02,.07+2.*e,seam)));
    c=mix(c,vec3(.088,.050,.028),side_); c=mix(c,vec3(.125,.074,.041),under); c*=.40+.85*sky;
  } else if(foot<walls) c=vec3(.150,.085,.046)*(.40+.9*sky);
  else c=vec3(.225,.185,.138)*(.42+.6*sky)*(.80+.20*smoothstep(2.8,4.3,h.y));
  return c+vec3(.012,.017,.022)*sky;
}
`;var vd=`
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
`;var fs={tile:{value:null},on:{value:0}},Gv=`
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
`,Vv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function xd(e,t){let n=ia(e,Gv,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ia(e,Vv,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),fs.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),fs.on.value=1}var gd=`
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
`;var us={tile:{value:null},on:{value:0}},Uv=`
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
`,$v=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function yd(e,t){let n=ia(e,Uv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=ia(e,$v,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),us.tile.value=r.paint().texture,o.dispose(),us.on.value=1}function wd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,c=0;for(;c<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let p=s>>>28,d=c+16<r?c+16:r;for(s<<=4,a-=4;c<d;c++){let h=0,i;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(i=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=i,s=s<<i<<1,a-=i+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let u=p?h<<p|s>>>32-p:h;s<<=p,a-=p;let l=c%t;o[c]=(u&1?-(u+1>>1):u>>1)+(c<t?l?o[c-1]:0:l?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function bd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=wd(o,n.island.N),s=wd(o,n.ground.N,n.island.bytes),a=({N:c,x0:p,z0:d,cw:h,ch:i},u)=>{let l=new Float32Array(r.length);for(let m=0;m<l.length;m++)l[m]=(r[m]+(u?u[m]:0))/n.scale;return{N:c,x0:p,z0:d,cw:h,ch:i,h:l}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function Sd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!jv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function jv(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Md=`
  uniform int uBoatPointCount;
  uniform vec3 uBoatPlanes[32];
  uniform vec2 uBoatCenter, uBoatAxis;
  uniform float uBoatHeave, uBoatRoll, uBoatPitch;
  bool insideBoat(vec3 p, out float contact, out float wet) {
    contact=0.; wet=0.; float px=max(fwidth(p.x),fwidth(p.z));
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

    wet=(1.-smoothstep(.022,.040+.9*px,gap))*(1.-smoothstep(.10,.34,px));
    return gap<0.;
  }
`;var An=.02,ba=9.8,Ed=new j(.84,.24,.485).normalize(),Kv=`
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
  }`,Xv=`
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
  }`,zd=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Yv=`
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
  }`,Zv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${zd}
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
  }`,Qv=`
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
  }`,Jv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,e5=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,t5=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,o5=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${zd}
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
  }`;function kd({scene:e,camera:t,rand:n=Math.random}){let o=(N,W)=>N+(W-N)*n(),r=0,s=[0,1,2].map(()=>{let N={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Ed},uSea:{value:An},uWet:{value:1}},W=new Re(new Ve,new mt({uniforms:N,vertexShader:Kv,fragmentShader:Xv,side:Ke,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:N,leap:null}}),a=s[0].mesh,c=!1;function p(N){for(let W of s)W.mesh.geometry=N;c=!0}let d=new gf(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let N={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Ed},uC:{value:new j}},W=new Re(d,new mt({uniforms:N,vertexShader:Yv,fragmentShader:Zv,transparent:!0,depthWrite:!1,side:Ke,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:N,t0:-1e9,life:1}}),i=new zi(.5,40).rotateX(-Math.PI/2),u=Array.from({length:6},()=>{let N={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},W=new Re(i,new mt({uniforms:N,vertexShader:t5,fragmentShader:o5,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,W.renderOrder=-1,e.add(W),{mesh:W,u:N,t0:-1e9,life:1,r:.5}}),l=new No(1,1),m={value:1},x=Array.from({length:8},()=>{let N={uAge:{value:0},uOpacity:{value:.2},uDay:m},W=new Re(l,new mt({uniforms:N,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:e5,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:N,t0:-1e9,life:1.3,p:new j,size:.4}}),g=160,z=new Ve,b=new Float32Array(g*12),w=[];for(let N=0;N<g;N++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],N*12);let W=N*4;w.push(W,W+1,W+2,W,W+2,W+3)}z.setAttribute("position",new ye(b,3)),z.setIndex(w),z.userData.dynamic=!0;let v=new ye(new Float32Array(g*12),3),S=new ye(new Float32Array(g*12),3),y=new ye(new Float32Array(g*4).fill(-1e9),1),f=new ye(new Float32Array(g*4),1);z.setAttribute("aP0",v),z.setAttribute("aV0",S),z.setAttribute("aT0",y),z.setAttribute("aSize",f);let M={uT:{value:0},uPx:{value:.001},uSea:{value:An}},k=new Re(z,new mt({uniforms:M,vertexShader:Qv,fragmentShader:Jv,transparent:!0,depthWrite:!1,side:Ke,fog:!1}));k.frustumCulled=!1,k.visible=!1,e.add(k);let E=0,T=-1;function A(N,W,G,J=r){let ce=E;E=(E+1)%g;for(let le=ce*4;le<ce*4+4;le++)v.setXYZ(le,N.x,N.y,N.z),S.setXYZ(le,W.x,W.y,W.z),y.setX(le,J),f.setX(le,G);v.needsUpdate=S.needsUpdate=y.needsUpdate=f.needsUpdate=!0,T=Math.max(T,J+1.7)}let D=null,B=0,L=[-1e9,-1e9,-1e9,-1e9];function H(N){D=N}let _=N=>N.reduce((W,G)=>r-G.t0>G.life?G:r-W.t0>r-G.t0?W:G,N[0]),R=new j,P=new j;function C(N,W,G,J,ce=0){let le=G?1+.6*ce:.45,he=G?.8:.4,K=_(h);K.t0=r,K.life=he,K.mesh.position.set(N,An-.01,W),K.mesh.visible=!0,K.u.uR0.value=G?.08:.04,K.u.uR1.value=G?.15*le:.08,K.u.uH.value=G?o(.4,.52)*le:o(.22,.3),K.u.uSeed.value=n(),K.u.uC.value.set(N,An,W);let ie=_(u);ie.t0=r,ie.life=G?3.2:2,ie.r=G?.55*le:.3,ie.mesh.position.set(N,An+.004,W),ie.mesh.visible=!0,ie.u.uSeed.value=n(),ie.u.uC.value.set(N,An,W);let fe=Math.round(G?o(22,34)*Math.min(le,1.4):o(8,12)),ve=K.u.uR1.value;for(let xe=0;xe<fe;xe++){let be=o(0,Math.PI*2),ke=o(55,80)*Math.PI/180,Me=G?o(1.5,3):o(1.1,2.2);R.set(N+Math.cos(be)*ve*.8,An+o(.02,.12),W+Math.sin(be)*ve*.8),P.set(Math.cos(be)*Math.cos(ke)*Me+J.x*.15,Math.sin(ke)*Me,Math.sin(be)*Math.cos(ke)*Me+J.z*.15),A(R,P,o(.015,.03),r+(G?.06:0)+o(0,.05))}if(G)for(let xe=0;xe<3;xe++){let be=_(x);be.t0=r+.05*xe,be.life=o(1,1.5),be.size=o(.35,.6)*le,be.p.set(N+o(-.15,.15),An+o(.1,.25),W+o(-.15,.15)),be.u.uOpacity.value=o(.05,.1)}if(D){let xe=B;B=(B+1)%4,D[xe].set(N,W,0,G?1:.6),L[xe]=r}}let F=new jt,V=new jt,q=new Ae,te=new j(0,1,0),X=new j(0,0,1),Y=new j,re=new j,Z=new j;function oe(N,W,G=o(0,Math.PI*2)){let J=c&&s.find(De=>!De.leap);if(!J)return!1;let ce=o(.5,.66),le=o(.4,.75),he=.55*ce,K=le+he,ie=Math.sqrt(2*K/ba),fe=2*ie,ve=ba*ie,xe=o(1.7,2.6),be=xe/fe,ke=(ve-Math.sqrt(ve*ve-2*ba*he))/ba,Me=n()<.55?o(.6,1):o(0,.3);return J.leap={t0:r,L:ce,dur:fe,vy:ve,vh:be,dir:new j(Math.cos(G),0,Math.sin(G)),x0:N,z0:W,depth:he,tOut:ke,tIn:fe-ke,roll:(n()<.5?-1:1)*(.15+.75*Me),slap:Me,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},J.mesh.scale.setScalar(ce),J.mesh.visible=!0,!0}let $=[];function Q(N){if(!c)return!1;let W=r,G=o(0,Math.PI*2),J=null;for(let ce of N){let le=ce===J;J=ce,le||(G=o(0,Math.PI*2)),$.push({at:W,x:ce.x+(le?o(-1.6,1.6):0),z:ce.z+(le?o(-1.6,1.6):0),a:G+o(-.5,.5)}),W+=le?o(.25,1.1):o(.4,2.2)}return!0}function ae(N,W,G){return G.set(N.x0+N.dir.x*N.vh*W,An-N.depth+N.vy*W-.5*ba*W*W,N.z0+N.dir.z*N.vh*W)}function ne(N,W){let G=N.leap,J=r-G.t0,ce=N.u;if(J>G.dur+.25){N.leap=null,N.mesh.visible=!1;return}ae(G,J,N.mesh.position);let le=Math.max(0,J-.05);re.set(G.dir.x*G.vh,G.vy-ba*le,G.dir.z*G.vh),q.lookAt(re,Y,te),F.setFromRotationMatrix(q);let he=Math.min(1,Math.max(0,(J-G.tOut)/Math.max(G.tIn-G.tOut,.01)));F.multiply(V.setFromAxisAngle(X,G.roll*(he*he*(3-2*he)))),N.mesh.quaternion.copy(F);let K=J-G.tOut,ie=J<G.tOut?1:Math.exp(-Math.max(0,K)/.12);G.phase+=W*(J<G.tOut?8:5)*6.2832,ce.uPhase.value=G.phase,ce.uAmp.value=.1*ie+.012,ce.uFlex.value=G.kick*.5*(.15*ee(.55,.95,he)-.1*Math.exp(-Math.max(0,K)/.1)*(J>G.tOut?1:0)),K>0&&K<.22&&n()<Math.min(1,W*50)&&(N.mesh.localToWorld(Z.set(0,0,-.42)),A(Z,re.clone().multiplyScalar(.5).add(P.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),G.crossed===0&&J>=G.tOut&&(G.crossed=1,ae(G,G.tOut,R),C(R.x,R.z,!1,re)),G.crossed===1&&J>=G.tIn&&(G.crossed=2,ae(G,G.tIn,R),C(R.x,R.z,!0,re,G.slap))}function ee(N,W,G){let J=Math.min(1,Math.max(0,(G-N)/(W-N)));return J*J*(3-2*J)}function I(N){r+=N;for(let W=$.length-1;W>=0;W--)if(r>=$[W].at){let G=$.splice(W,1)[0];oe(G.x,G.z,G.a)}for(let W of s)W.leap&&ne(W,N);for(let W of h){let G=(r-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G)}for(let W of u){let G=(r-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G,W.mesh.scale.setScalar(2*W.r*(.45+.55*(1-Math.pow(1-Math.min(1,G*3),2)))))}for(let W of x){let G=(r-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G,W.mesh.position.copy(W.p).y+=.12*G*W.life,W.mesh.quaternion.copy(t.quaternion),W.mesh.scale.setScalar(W.size*(.7+.6*G)))}if(k.visible=r<T,M.uT.value=r,k.visible&&(M.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let W=0;W<4;W++){let G=r-L[W];G>4.5?D[W].w=0:D[W].z=G}}return{fish:a,fishes:s.map(N=>N.mesh),setBody:p,setRipples:H,setDay(N){m.value=N},start:oe,school:Q,update:I,splash:C,parts:{crowns:h,foams:u,mists:x,drops:k},get active(){return $.length>0||s.some(N=>N.leap)},get ready(){return c}}}var{sin:Sa,cos:ds,PI:Ma,min:Tr,max:_r,hypot:n5,abs:Rd}=Math,Fc=2*Ma,r5=(e,t,n)=>e+(t-e)*n,a5=.4,s5=.02,i5=1.15,c5=new Ae;var oo=6,Ea=7,Td=[.9,1.02,1.08,1.04,.92,.66],l5=.088,_d={full:[0,3,1,4,0,2,5,oo,oo,oo,oo,oo,Ea,Ea],light:[0,3,1,4,2,oo,oo,oo,Ea,Ea]},f5=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],u5=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],d5=(e,t)=>{let n=e.length-1,o=Tr(n-1e-6,_r(0,t*n)),r=Math.floor(o),s=o-r,a=c=>e[_r(0,Tr(n,c))];return[0,1].map(c=>{let p=a(r-1)[c],d=a(r)[c],h=a(r+1)[c],i=a(r+2)[c];return .5*(2*d+(h-p)*s+(2*p-5*d+4*h-i)*s*s+(3*d-p-3*h+i)*s*s*s)})};function m5(e,t,n){let o=d5(t?u5:f5,n),r=(c,p)=>_r(0,1-Rd(n-c)/p),s=_r(0,Tr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*ds(n*Fc*11)+(e===2?0:.1*r(.5,.06)):.016*ds(n*Fc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function p5(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,c,p,d,h)=>(a.pos.push(...c),a.nor.push(...p),a.part.push(...d),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,c)=>{let p=c*7%10/10,d=(i,u)=>i.forEach(([l,m,x,g,z],b)=>{let w=i[_r(0,b-1)],v=i[Tr(i.length-1,b+1)],S=-(v[1]-w[1])/(Rd(v[0]-w[0])+1e-6);for(let y=0;y<u;y++){let f=y/u*Fc,M=n5(1,S),k=o(t,[m*ds(f),g+x*Sa(f),l],[ds(f)/M,Sa(f)/M,S/M],[c,0,p,a],z);if(b){let E=k-u,T=k-y+(y+1)%u;t.index.push(E,T-u,k,T-u,T,k)}}}),h=(i,u,l)=>i.forEach((m,x)=>{let g=o(t,[m[0]-u,m[1],m[2]],[0,1,0],[c,0,p,a],l);o(t,[m[0]+u,m[1]+u,m[2]],[0,1,0],[c,0,p,a],l),x&&t.index.push(g-2,g-1,g,g-1,g+1,g)});if(a<6){let i=l5*Td[a],u=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],l=u.map(x=>x*.42),m=Td[a];d([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,u],[-.008,.0054,.0052,6e-4,u],[-.001,.004,.004,0,u],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([x,g,z,b,w])=>[x*m,g*m,z*m,b*m,w]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(g=>g.map(z=>z*m)),42e-5*m,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(g=>g.map(z=>z*m)),.0011*m,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])h([[x*.003,-.003,g],[x*.009,-.004,g-.003],[x*.012,-.013,g-.001]].map(z=>z.map(b=>b*m)),4e-4*m,[.08,.06,.045])}for(let x of[-1,1])for(let g of[1,0]){let b=[.34,.72,1],w=g?5e-4:-.0085,v=o(t,[x*.0028*m,.0016,w*m],[0,1,0],[c,x*(1+g),0,a],[0,0,0]),S=b.map(y=>Array.from({length:27},(f,M)=>{let[k,E]=m5(a,g,M/26).map(A=>A*y),T=.055*Sa(Tr(1,k)*Ma)+(g?0:.01);return o(t,[x*(.0028*m+k*i),.0016+T*i,w*m-E*i],[-x*.16*ds(Tr(1,k)*Ma),1,0],[c,x*(1+g),y,a],[k,E,M/26])}));for(let y=0;y<26;y++){t.index.push(v,S[0][y],S[0][y+1]);for(let f of[0,1])t.index.push(S[f][y],S[f+1][y],S[f][y+1],S[f][y+1],S[f+1][y],S[f+1][y+1])}}}else if(a===oo){let i=[.016,.014,.013],u=[.62,.37,.03],l=[.72,.68,.58];d([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,u],[-.0085,.0068,.0066,8e-4,u],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,u],[.004,.008,.0076,2e-4,u],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,l],[.0168,.0052,.005,-.0024,l],[.019,4e-4,4e-4,-.0032,l]],10);for(let m of[-1,1]){h([[m*.0012,.0016,-.0168],[m*.0036,.0052,-.0205],[m*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,g)=>h([[m*.0045,-.004,x],[m*.0085,-.0075,x+.001+.002*g],[m*.0075,-.0125,x+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:i));for(let x of[0,1])r(c,m,x,x?.0125:.0185,x?.0052:.0068,[m*.0052,.0062,x?-.001:-.004],a,.28)}}else{let i=[.1,.3,.06],u=[.02,.2,.52],l=[.012,.022,.03],m=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,l]];for(let g=0;g<=18;g++){let z=g/18;x.push([z*.078,r5(.0032,.0021,z**.6)*(1+.22*_r(0,z-.8)*5),.0024,-.0016*Sa(z*Ma*.9)-.004*z*z,g%2?u:g%4?[.016,.11,.3]:l])}x.push([.08,3e-4,3e-4,-.004,l]),d(x,8);for(let g of[-1,1]){h([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,l);for(let z of[0,1])r(c,g,z,.064,z?.0185:.015,[g*.003,.0062,z?-.005:-.015],a,z?-.1:.1)}}});function r(a,c,p,d,h,i,u,l){let m=u===oo?7:12,x=-1;for(let g=0;g<=m;g++){let z=g/m,b=h*(u===oo?Sa(Ma*(.08+.88*z))**.7:Tr(1,.22+3.2*z)**.7*(1-_r(0,(z-.72)/.28)**2.2)**.5*(p?1-.25*z:.78+.22*z)),w=-l*d*z,v=[.38,-.62].map(S=>o(n,[i[0]+c*z*d,i[1]+.04*d*Sa(z*Ma),i[2]+w-S*b],[0,1,0],[a,c*(1+p),z,u],[z*d,S*b,S>0?0:1]));x>=0&&n.index.push(x,x+1,v[0],x+1,v[1],v[0]),x=v[0]}}let s=a=>{let c=new Ve;for(let[p,d,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])c.setAttribute(p,new Ge(h,d));return c.setIndex(a.index),c.boundingSphere=new wo(new j,1e4),c};return{solid:s(t),clear:s(n)}}var h5=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Ad=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,v5=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,x5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ad}
${v5}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),g5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ad}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ld({scene:e,phone:t=!1}){let n=t?_d.light:_d.full,o=n.length,r=Array.from({length:o},()=>new wt),s=Array.from({length:o},()=>new wt),a={value:0},c={value:1},{solid:p,clear:d}=p5(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:c},i=(S,y,f)=>{let M=new Re(S,new mt({uniforms:h,vertexShader:h5(o),fragmentShader:y,side:Ke,fog:!1,...f}));return M.frustumCulled=!1,M.visible=!1,M.matrixAutoUpdate=!1,e.add(M),M},u=i(p,x5,{}),l=i(d,g5,{transparent:!0,depthWrite:!1});u.name="insects",l.name="insect_wings",l.renderOrder=3;let m=S=>n.flatMap((y,f)=>(S==="butterfly"?y<6:y===S)?[f]:[]);function x(S,y,f,M,k,E,T,A,D=1){r[S].set(y,f,M,k),s[S].set(E,T,A,D)}let g=new Ae,z=new Qt,b=new wo,w=S=>(b.radius=a5,b.center.set(S.x,S.y,S.z),z.intersectsSphere(b)?!0:(b.center.y=2*s5-S.y,z.intersectsSphere(b)));function v(S){let y=!1,f=!1;if(c.value>0){S.updateWorldMatrix(!0,!1);let M=g.copy(S.projectionMatrix).elements;for(let k of[0,5,8,9])M[k]/=i5;z.setFromProjectionMatrix(g.multiply(c5.copy(S.matrixWorld).invert()));for(let k=0;k<o&&!(y&&f);k++)s[k].w>0&&!(y&&n[k]<oo)&&w(r[k])&&(y=!0,f||=n[k]>=oo)}u.visible=y,l.visible=f}return{mesh:u,wings:l,roll:n,of:m,pose:x,at:r,how:s,clock:a,all:c,held:!1,away:S=>{s[S].w=0},look:v,show(){let S=c.value>0;u.visible=S&&s.some(y=>y.w>0),l.visible=S&&n.some((y,f)=>y>=oo&&s[f].w>0)}}}var{sin:So,cos:ar,PI:Oc,min:y5,max:w5,abs:Ic,hypot:Dd,sqrt:Bd}=Math,za=2*Oc,b5=(e,t,n)=>e+(t-e)*n,Ki=[36,52],fn=.02,qc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],S5=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],M5=(e,t)=>{let n=e-pt.centre[0],o=t-pt.centre[1];return Ic(n*pt.axis[0]+o*pt.axis[1])<5.5&&Ic(o*pt.axis[0]-n*pt.axis[1])<2.4},Hd=[-.72,-.17];function Pd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of qc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let c=n()*za,p=r.r*Bd(n()),d=r.at[0]+ar(c)*p*1.25,h=r.at[1]+So(c)*p,i=n()*za,u=n(),l=e(d,h);if(l==null||l<Hd[0]||l>Hd[1]||S5.some(([x,g,z])=>Dd(d-x,h-g)<z)||M5(d,h))continue;let m=.085+.085*u**1.3;s.some(x=>Dd(x[0]-d,x[2]-h)<.98*(x[3]+m))||s.push([d,l,h,m,i,u])}o.push(...s)}return{pads:o}}function Cd(e,{level:t,time:n},o=!1){let r=Pd(e).pads,s=[],a=[],c=[],p=[],d=o?16:22,h=(x,g,z)=>(s.push(...x),a.push(g[0],g[1]),c.push(...z),s.length/3-1);for(let[x,,g,z,b,w]of r){let v=w>.82?.02:.004,S=[0,.5,.86,1],y=s.length/3;S.forEach((f,M)=>{for(let k=0;k<=d;k++){let E=b+.2+(za-.4)*k/d,T=1+.03*So(E*5+w*30)+.02*So(E*9),A=z*f*(M?T:0),D=M?1:0;h([x+ar(E)*A*D,fn+.007+v*f**4*(1+.5*So(E*3+w*9))+.0025*f*f*So(E*4+w*20),g+So(E)*A*D],[x,g],[w*.9,(E-b)/za,f])}});for(let f=0;f<S.length-1;f++)for(let M=0;M<d;M++){let k=y+f*(d+1)+M;f&&p.push(k,k+1,k+d+1),p.push(k+1,k+d+2,k+d+1)}}let i=r.filter((x,g)=>g%4===1&&x[5]<.8);i.forEach(([x,,g,z,b,w],v)=>{let S=b+3,y=x+ar(S)*z*1.05,f=g+So(S)*z*1.05,M=.07+.02*(w*7.3%1),k=v%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([T,A,D,B,L],H)=>{for(let _=0;_<T;_++){let R=b+(_+H*.37)/T*za,P=M*A,C=b5(1.35,D,k),F=ar(R),V=So(R),q=s.length/3;for(let te=0;te<=3;te++)for(let X=-1;X<=1;X++){let Y=te/3,re=B/.024*.3*M*So(Oc*y5(1,.12+Y*.8))**.8*(te===3?.1:1)*X,Z=P*So(C)*Y+P*.22*Y*Y-P*.16*(1-Ic(X))*So(Oc*Y);h([y+F*(P*ar(C)*Y+.006)-V*re,fn+.012+.004*H+Z,f+V*(P*ar(C)*Y+.006)+F*re],[x,g],[L+w*.9,X,Y])}for(let te=0;te<3;te++)for(let X=0;X<2;X++){let Y=q+te*3+X;p.push(Y,Y+1,Y+3,Y+1,Y+4,Y+3)}}}),k===1)for(let T=0;T<14;T++){let A=T*2.4,D=.004+.016*Bd(T/14),B=ar(A),L=So(A),H=fn+.03+.014*(1-T/20),_=s.length/3;h([y+B*D*.5-L*.002,fn+.018,f+L*D*.5+B*.002],[x,g],[3,0,0]),h([y+B*D*.5+L*.002,fn+.018,f+L*D*.5-B*.002],[x,g],[3,0,0]),h([y+B*D*1.3,H,f+L*D*1.3],[x,g],[3,0,1]),p.push(_,_+1,_+2)}});let u=new Ve;u.setAttribute("position",new Ge(s,3)),u.setAttribute("floats",new Ge(a,2)),u.setAttribute("made",new Ge(c,3)),u.setIndex(p),u.computeVertexNormals();{let x=u.attributes.normal;for(let g=0;g<x.count;g++)x.getY(g)<0&&x.setXYZ(g,-x.getX(g),-x.getY(g),-x.getZ(g))}let l=new bt({side:Ke});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${fn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(fn-.05).toFixed(3)}, floats.y), smoothstep(${Ki[0].toFixed(1)}, ${Ki[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",E5)};let m=new Re(u,l);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=i.length,u.computeBoundingSphere(),m}var Nc={toward:[-.866,-.5],run:1.02};function Wd(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,i,u,l]of Pd(e).pads){let m=w5(.03,fn-e(h,i)),x=m*Nc.run;for(let[g,z,b,w,v,S]of[[-.012,-.008,1.02,1.2,0,.34],[Nc.toward[0]*x,Nc.toward[1]*x,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let y=r.length/3,f=h+g,M=i+z,k=(E,T,A)=>{r.push(f+ar(T)*u*E,fn+.0035,M+So(T)*u*E),s.push(v,A)};k(0,0,S);for(let[E,T]of[[b*.82,S],[b*w,0]])for(let A=0;A<o;A++)k(E,l+A/o*za,T);for(let E=0;E<o;E++){let T=y+1+E,A=y+1+(E+1)%o;a.push(y,A,T,T,A,T+o,A,A+o,T+o)}}}let c=new Ve;c.setAttribute("position",new Ge(r,3)),c.setAttribute("shade",new Ge(s,2)),c.setIndex(a),c.computeBoundingSphere();let p=new mt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ke,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${fn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ki[0]*.7).toFixed(1)}, ${Ki[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),d=new Re(c,p);return d.name="lily_shade",d.renderOrder=2,d}var E5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ms=.02,Gc=new j(14,0,0),ka={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Fd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ta=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function z5(e,t={},{side:n=Ke,blending:o=Y1}={}){return new mt({uniforms:{uColor:{value:new Oe},uColor2:{value:new Oe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Nd({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let c=Fd(a),p=(O,U)=>O+(U-O)*c(),d=0,h=new j,i=new j;function u(O,U,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let de=Math.atan2(h.x,h.z)+(c()-.5)*se,me=p(O,U);return new j(t.position.x+Math.sin(de)*me,0,t.position.z+Math.cos(de)*me)}let l=Ld({scene:e,phone:r}),m=l.of("butterfly").map(O=>({id:O,ph:c()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],g={x0:-14,x1:38,z0:-20,z1:18},z=()=>!1;function b(O,U,se){for(let de=0;de<30;de++){let me=O?new j(O.x+p(-se,se),0,O.z+p(-se,se)):new j(p(g.x0,g.x1),0,p(g.z0,g.z1));if(!(O&&Math.hypot(me.x-O.x,me.z-O.z)<U)&&n(me.x,me.z)>.25&&!z(me.x,me.z))return me}return null}let w=!1,v=!1,S=p(15,35);function y(O){let U=m[0],se=O?new j(O.x,0,O.z):b(u(5,8,.3),0,1.5);return se?(U.pos.set(se.x,n(se.x,se.z)+U.h,se.z),U.goal=b(se,1,3),v=!0,!0):!1}let f=(O,U)=>(O[0]-U[0])**2+(O[1]-U[1])**2+(O[2]-U[2])**2;function M(O,U){let se=x.filter(de=>de[3]>1&&!m.some(me=>me!==O&&me.perch&&f(me.perch,de)<.06));return se.length?(O.perch=U||se[Math.floor(c()*se.length)],O.sat=0,O.stay=p(9,26),!0):!1}function k(O,U,se,de){let me=O.perch,_e=i.set(me[0]-O.pos.x,0,me[2]-O.pos.z),Le=_e.length(),yt=me[1]+.012;if(O.sat){O.sat+=U,O.pos.lerp(i.set(me[0],yt,me[2]),Math.min(1,U*5));let vt=.16+1.3*Ta(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));O.open+=(vt-O.open)*Math.min(1,U*3.2),(O.sat>O.stay||t.position.distanceToSquared(O.pos)<.12)&&(O.perch=null,O.rest=0,O.goal=b(O.pos,2,6)||b()||O.goal,O.vel.set(0,0,.6))}else{let vt=Math.min(1.1,.25+Le*.9),nn=Math.atan2(_e.z,_e.x)+Math.min(1,Le)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));O.vel.lerp(i.set(Math.cos(nn)*vt,0,Math.sin(nn)*vt),Math.min(1,U*4)),Le<.25?(O.pos.x+=(me[0]-O.pos.x)*Math.min(1,U*3.5),O.pos.z+=(me[2]-O.pos.z)*Math.min(1,U*3.5)):O.pos.addScaledVector(O.vel,U);let _t=yt+Math.min(.7,Le*.6)+.06*Math.sin(se*3.1)*Math.min(1,Le);O.pos.y+=(_t-O.pos.y)*Math.min(1,U*3),O.vel.lengthSq()>1e-4&&Le>.12&&(O.yaw=Math.atan2(-O.vel.x,-O.vel.z)),O.open=.22+1.02*(.5+.5*Math.sin(se*24)),Le<.02&&Math.abs(yt-O.pos.y)<.02&&(O.sat=.001)}l.pose(O.id,O.pos.x,O.pos.y,O.pos.z,O.yaw,.03*Math.sin(se*1.3),O.sat?.22:.1,O.open,de)}let E=l.of(oo).map(O=>({id:O,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function T(O){let U=O.to||x[Math.floor(c()*x.length)],se=null;for(let de=0;de<14;de++){let me=x[Math.floor(c()*x.length)],_e=f(me,U);_e>.004&&!E.some(Le=>Le.to===me)&&(!se||_e<f(se,U)&&c()<.85)&&(se=me)}O.from=U,O.to=se||U,O.t0=d,O.fly=.7+Math.sqrt(f(O.from,O.to))/.85,O.hold=p(1.2,5)}function A(){if(!x.length||o&&!D){E.forEach(O=>l.away(O.id));return}for(let O of E){(!O.to||d-O.t0>O.fly+O.hold)&&T(O);let U=Math.min(1,(d-O.t0)/O.fly),se=Ta(0,1,U),de=Math.sin(U*Math.PI),me=d*1.7+O.ph,_e=[0,1,2].map(vt=>O.to[vt]-O.from[vt]),Le=U>=1,yt=Le?.9*Math.sin(me*.8):0;if(U<.85&&_e[0]*_e[0]+_e[2]*_e[2]>1e-4){let vt=Math.atan2(-_e[0],-_e[2]);O.yaw+=Math.atan2(Math.sin(vt-O.yaw),Math.cos(vt-O.yaw))*.12}l.pose(O.id,O.from[0]+_e[0]*se+.05*de*Math.sin(me*3.1),O.from[1]+_e[1]*se+.012+de*(.07+.05*Math.sin(me*2.3)),O.from[2]+_e[2]*se+.05*de*Math.cos(me*2.7),O.yaw+yt,.1*de*Math.sin(me*3.1),Le?.35+.08*Math.sin(me*4):-.12,Le?0:1)}}let D=!1;function B(O){if(w||(w=!0,m.forEach(U=>{let se=b();se&&(U.pos.set(se.x,n(se.x,se.z)+.85,se.z),U.goal=b(se,2,8))})),o&&!v){m.forEach(U=>l.away(U.id));return}if(!o&&d>=S){let U=m[Math.floor(c()*m.length)],se=b(u(4,9,.5),0,1.5);se&&(U.goal=se),S=d+p(30,70)}m.forEach((U,se)=>{if(!U.goal)return;let de=d+U.ph,me=!o||U===m[0]||U.stay>1e5?1:0;if(U.perch){k(U,O,de,me);return}let _e=i.set(U.goal.x-U.pos.x,0,U.goal.z-U.pos.z),Le=_e.length();if(Le<.6&&(U.rest+=O,U.rest>p(.5,3))){if(x.length&&c()<.3&&M(U))return;U.goal=c()<.75?b(U.pos,2,7)||U.goal:b()||U.goal,U.rest=0}let yt=Math.atan2(_e.z,_e.x)+1.1*Math.sin(de*.9)+.6*Math.sin(de*2.3+se),vt=(Le<.6?.35:1.1)*(.75+.35*Math.sin(de*3.1));if(U.vel.lerp(new j(Math.cos(yt)*vt,0,Math.sin(yt)*vt),Math.min(1,O*3)),z(U.pos.x,U.pos.z)){let rn=b();rn&&(U.pos.set(rn.x,n(rn.x,rn.z)+U.h,rn.z),U.goal=b(rn,2,8)||rn)}else z(U.pos.x+U.vel.x*O,U.pos.z+U.vel.z*O)?(U.vel.multiplyScalar(-.6),U.goal=b(U.pos,2,7)||b()||U.goal):U.pos.addScaledVector(U.vel,O);z(U.goal.x,U.goal.z)&&(U.goal=b(U.pos,2,7)||b()||U.goal);let nn=Math.sin(de*24)*(Math.sin(de*.7+se)>-.55?1:.12),_t=n(U.pos.x,U.pos.z);!(_t>.1)&&U.goal&&(U.goal=b(U.pos,0,4)||b()),U.pos.y+=(Math.max(_t,.02)+U.h+.3*Math.sin(de*.8+se)+.08*nn-U.pos.y)*Math.min(1,O*4),U.vel.lengthSq()>1e-6&&(U.yaw=Math.atan2(-U.vel.x,-U.vel.z)),U.open=.22+1.02*(.5+.5*nn),l.pose(U.id,U.pos.x,U.pos.y,U.pos.z,U.yaw,.15*Math.sin(de*1.7),.12,U.open,me)})}let L=l.of(Ea).map(O=>({id:O,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),H=null,_=p(8,18);function R(){t.getWorldDirection(h);let O=qc.filter(({at:[U,se]})=>{let de=U-t.position.x,me=se-t.position.z,_e=Math.hypot(de,me);return _e>2&&_e<24&&(de*h.x+me*h.z)/_e>.3});if(O.length){let{at:[U,se]}=O[Math.floor(c()*O.length)];return new j(U,ms,se)}for(let U=0;U<24;U++){let se=u(3,16,1.1),de=n(se.x,se.z);if(de>-.25&&de<.18)return se.y=Math.max(de,ms),se}return null}function P(O){let U=O||R();if(!U)return!1;let se=c()<.6?1:2;return H={t0:d,dur:p(26,48),c:U,n:se},L.forEach((de,me)=>{de.from.set(U.x+p(-1,1),U.y+p(.9,1.4),U.z+p(-1,1)),de.to.copy(de.from),de.t0=d,de.hold=p(.6,2),de.pos.copy(de.from),me>=se&&l.away(de.id)}),!0}function C(){if(!H){!o&&d>=_&&!P()&&(_=d+10);return}let O=d-H.t0;if(O>H.dur){H=null,L.forEach(U=>l.away(U.id)),_=d+p(14,40);return}L.forEach((U,se)=>{if(se>=H.n)return;let de=(d-U.t0)/.45;if(de>=1&&d-U.t0>.45+U.hold){U.from.copy(U.pos);let yt=H.c;U.to.set(yt.x+p(-2.2,2.2),0,yt.z+p(-2.2,2.2)),U.to.y=Math.max(n(U.to.x,U.to.z),ms)+p(.85,1.5),O>H.dur-2&&(U.to.y+=6),U.t0=d,U.hold=p(.5,2.2)}let me=Ta(0,1,Math.min(1,de));U.pos.lerpVectors(U.from,U.to,me),U.pos.y+=.02*Math.sin(d*7+se);let _e=U.to.clone().sub(U.from);if(_e.lengthSq()>1e-6){let yt=Math.atan2(-_e.x,-_e.z);U.yaw+=Math.atan2(Math.sin(yt-U.yaw),Math.cos(yt-U.yaw))*.2}let Le=de>0&&de<1?Math.sin(de*Math.PI):0;l.pose(U.id,U.pos.x,U.pos.y,U.pos.z,U.yaw,.12*Math.sin(d*2.1+se)*(1-Le),-.3*Le,1,Math.max(0,Math.min(1,O/.8,(H.dur-O)/.8)))})}let F=kd({scene:e,camera:t,rand:c}),V=p(4,7),q=new Qt,te=new Ae,X=new j(10,ms+.4,0),Y=(O,U)=>{let se=n(O,U);return se===0||se<-.2},re=[0,1,2,3,4,5,6,7].map(O=>[7*Math.cos(O*Math.PI/4),7*Math.sin(O*Math.PI/4)]),Z=[10.75,15.08],oe=O=>Y(O.x,O.z)&&Math.hypot(O.x-Z[0],O.z-Z[1])>20&&re.every(([U,se])=>n(O.x+U,O.z+se)<.05),$=O=>[0,1,2,3,4,5,6,7].some(U=>{let se=U*Math.PI/4;return[11,16,21].some(de=>n(O.x+Math.cos(se)*de,O.z+Math.sin(se)*de)>.05)});function Q(){for(let O=0;O<80;O++){let U=new j(p(-40,62),ms+.4,p(-38,48)),se=U.distanceTo(t.position);if(q.containsPoint(U)&&se>8&&se<X.distanceTo(t.position)+4&&oe(U)&&$(U))return U}for(let O=0;O<24;O++){let U=u(12,40,.8);if(oe(U))return U}return null}function ae(O){t.updateMatrixWorld(),te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),q.setFromProjectionMatrix(te);let U=O||Q();if(!U)return!1;let se=c()<.35?1:c()<.55?2:3,de=[U];for(let me=1;me<se;me++)de.push(c()<.45?de[me-1]:Q()||de[me-1]);return F.school(de)}let ne=!1;function ee(O){if(ne=O,O)for(let U of[...F.fishes,...Object.values(F.parts).flat().map(se=>se.mesh)])U&&(U.visible=!1)}function I(O){ne||(F.update(O),!F.active&&!o&&d>=V&&(V=d+(ae()?p(12,22):2)))}let N=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,W=Array.from({length:5},()=>{let O=z5(N),U=new Re(new No(.13,.21),O);return U.visible=!1,e.add(U),{l:U,m:O,st:null}}),G=p(4,10);function J(O){let U=W.find(_e=>!_e.st);if(!U)return;let se=p(0,Math.PI*2),de=ka.r*Math.sqrt(c()),me=O||new j(ka.c.x+Math.cos(se)*de,p(ka.y0,ka.y1),ka.c.z+Math.sin(se)*de);U.st={t0:d,p0:me.clone(),fall:p(.55,.85),sway:p(.25,.5),per:p(1.3,2.2),ph:p(0,6),spin:p(2,5),drift:new He(p(.15,.45),p(-.15,.15)),landed:-1},U.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),U.l.visible=!0,U.l.position.copy(me)}function ce(){!o&&d>=G&&(t.position.distanceTo(ka.c)<70&&J(),G=d+p(6,16)),W.forEach(O=>{let U=O.st;if(!U)return;let se=d-U.t0;if(U.landed<0){let de=U.p0.y-U.fall*se,me=U.p0.x+U.drift.x*se+U.sway*Math.sin(se*6.283/U.per+U.ph),_e=U.p0.z+U.drift.y*se+U.sway*.6*Math.cos(se*6.283/U.per+U.ph),Le=n(me,_e)+.03;O.l.position.set(me,Math.max(de,Le),_e),O.l.rotation.set(se*U.spin,se*U.spin*.7+U.ph,.9*Math.sin(se*6.283/U.per+U.ph)),de<=Le&&(U.landed=d,O.l.rotation.set(-Math.PI/2+p(-.3,.3),0,p(0,6)))}else{let de=(d-U.landed)/6;O.m.uniforms.uAlpha.value=1-Ta(.5,1,de),de>1&&(O.st=null,O.l.visible=!1,O.m.uniforms.uAlpha.value=1)}})}let le=1.45;function he(){let O=[],U=[],se=[],de=[],me=[],_e=Ie=>new Oe(Ie),Le=_e("#f3f4f2"),yt=_e("#a4adb5"),vt=_e("#e9bd3c"),nn=_e("#1c1c1c");function _t(Ie,Rt,po,$t){return O.push(Ie[0],Ie[1],Ie[2]),U.push(Rt.r,Rt.g,Rt.b),se.push(po),de.push($t[0],$t[1],$t[2]),O.length/3-1}function Yr(Ie,Rt,po,$t,Nt,Yn,an=12,br=10,gc=0){let uv=O.length/3;for(let Sr=0;Sr<=br;Sr++){let Qr=Sr/br*Math.PI,bn=Math.cos(Qr),Jr=Math.sin(Qr);for(let yc=0;yc<=an;yc++){let $1=yc/an*Math.PI*2,wc=Jr*Math.cos($1),bc=Jr*Math.sin($1),dv=typeof Yn=="function"?Yn(wc,bc,bn):Yn,j1=1-gc*Math.max(0,-bn);_t([wc*$t*j1,Rt+bc*Nt*j1,Ie+bn*po],dv,-9,[wc/$t,bc/Nt,bn/po].map((mv,Xy,pv)=>mv/Math.hypot(...pv)))}}for(let Sr=0;Sr<br;Sr++)for(let Qr=0;Qr<an;Qr++){let bn=uv+Sr*(an+1)+Qr,Jr=bn+an+1;me.push(bn,Jr,bn+1,bn+1,Jr,Jr+1)}}Yr(0,0,.26,.062,.06,(Ie,Rt)=>Rt>.35&&Math.abs(Ie)<.85?yt:Le,12,10,.45),Yr(.265,.04,.06,.042,.045,(Ie,Rt,po)=>po>.2&&Rt>.25&&Math.abs(Ie)>.55&&Math.abs(Ie)<.85?nn:Le,8,6),Yr(.345,.03,.05,.012,.016,vt,6,5);{let Ie=O.length/3,Rt=[0,1,0];_t([0,.012,-.18],Le,-9,Rt),_t([-.065,.006,-.33],Le,-9,Rt),_t([.065,.006,-.33],Le,-9,Rt),_t([0,.006,-.315],Le,-9,Rt),me.push(Ie,Ie+1,Ie+3,Ie,Ie+3,Ie+2)}let rn=le/2,Zr=.36,lv=Ie=>Ie<Zr?.06+.04*Ie/Zr:.1-.62*(Ie-Zr),fv=Ie=>Ie<Zr?-.12+.005*Ie/Zr:-.115-.3*(Ie-Zr);for(let Ie of[1,-1]){let Rt=O.length/3,po=14;for(let $t=0;$t<=po;$t++){let Nt=.05+(rn-.05)*$t/po,Yn=lv(Nt),an=fv(Nt),br=Math.max(0,(Nt-(rn-.16))/.16),gc=an+(Yn-an)*Math.pow(br,1.5)*.92;_t([Ie*Nt,.03,Yn],Le,Ie*Nt,[0,1,0]),_t([Ie*Nt,.03,gc],Le,Ie*Nt,[0,1,0])}for(let $t=0;$t<po;$t++){let Nt=Rt+2*$t;me.push(Nt,Nt+1,Nt+2,Nt+1,Nt+3,Nt+2)}}for(let Ie=0;Ie<me.length;Ie+=3){let[Rt,po,$t]=[me[Ie],me[Ie+1],me[Ie+2]];if(se[Rt]===-9)continue;let Nt=O[po*3]-O[Rt*3],Yn=O[po*3+2]-O[Rt*3+2],an=O[$t*3]-O[Rt*3],br=O[$t*3+2]-O[Rt*3+2];Yn*an-Nt*br<0&&(me[Ie+1]=$t,me[Ie+2]=po)}let wr=new Ve;return wr.setAttribute("position",new Ge(O,3)),wr.setAttribute("color",new Ge(U,3)),wr.setAttribute("span",new Ge(se,1)),wr.setAttribute("normal",new Ge(de,3)),wr.setIndex(me),wr.boundingSphere=new wo(new j,1),wr}let K=`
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
    }`,ie=`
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
    }`,fe=he(),ve=5,xe=new mt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:K,fragmentShader:ie,side:Ke,fog:!1}),be=new Oo;be.visible=!1,e.add(be);let ke=Array.from({length:ve},()=>{let O=xe.clone(),U=new Re(fe,O);return U.frustumCulled=!1,be.add(U),{g:U,m:O,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:c()*6.28}}),Me=null,De=p(6,12),Ne=new j,ct=new j,ut=new j,zt=new j,ge=new j,Fe=new j,Ue=new Ae,At=new j(0,1,0),nt=new jt,kt=new j(0,0,1);function Tt(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let O=Gc.clone().sub(t.position).setY(0);O.lengthSq()<1&&O.copy(h),O.normalize();let U=new j(-O.z,0,O.x),se=Gc.clone().addScaledVector(O,p(80,110)).addScaledVector(U,p(-5,15)).setY(0),de=c()<.35,me=Gc.clone().addScaledVector(U,de?p(2,16):p(24,34)).addScaledVector(O,p(-8,8)).setY(0),_e=2+Math.floor(c()*(ve-2)),Le=se.distanceTo(me),yt=U.clone().multiplyScalar(.12).addScaledVector(O,-1).normalize(),vt=p(3.4,4.4),nn=p(5,9);Me={t0:d,n:_e,from:se,mid:me,L1:Le,on:yt,speed:vt,hold:nn,h0:p(12,16),h1:p(9,13),dur:nn+3+(Le+60)/vt},ke.forEach((_t,Yr)=>{_t.g.visible=Yr<_e,_t.r=p(5,10),_t.w=(c()<.75?1:-1)*p(6.5,8.5)/_t.r,_t.ph=p(0,6.28),_t.y=p(-2,2),_t.bout=d+p(0,6),_t.boutLen=p(1.6,3.2),_t.off=[p(-6,6),p(-6,6)]}),be.visible=!0}function Lt(O,U,se){let de=U-Me.hold,me=.3*U+(de<=0?0:de<6?Me.speed*de*de/12:Me.speed*(de-3)),_e=me<Me.L1?Me.from.clone().lerp(Me.mid,me/Me.L1):Me.mid.clone().addScaledVector(Me.on,me-Me.L1),Le=Math.min(1,me/Me.L1),yt=Me.h0+(Me.h1-Me.h0)*Le*Le*(3-2*Le),vt=O.ph+O.w*U;return se.set(_e.x+O.off[0]+O.r*Math.cos(vt),yt+O.y+.8*Math.sin(U*.4+O.ph),_e.z+O.off[1]+O.r*Math.sin(vt))}function je(){if(!Me)if(!o&&d>=De)Tt();else return;let O=d-Me.t0;if(O>Me.dur){Me=null,be.visible=!1,De=d+p(25,50);return}for(let U=0;U<Me.n;U++){let se=ke[U];Lt(se,O,se.g.position),Lt(se,O-.1,Ne),Lt(se,O+.1,ct),Fe.subVectors(ct,Ne).multiplyScalar(5),ut.copy(ct).add(Ne).addScaledVector(se.g.position,-2).multiplyScalar(100),Ue.lookAt(Fe,ge,At),se.g.quaternion.setFromRotationMatrix(Ue),zt.setFromMatrixColumn(Ue,0),se.g.quaternion.multiply(nt.setFromAxisAngle(kt,-Math.atan2(ut.dot(zt),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),d>se.bout+se.boutLen&&(se.bout=d+p(3,9),se.boutLen=p(1.4,3));let de=Ta(se.bout,se.bout+.3,d)*(1-Ta(se.bout+se.boutLen-.3,se.bout+se.boutLen,d)),me=(d-se.bout)*2.6*6.283+se.flapPh,_e=Math.sin(me);se.m.uniforms.uArm.value=.13+.03*Math.sin(d*.7+U)+de*.48*_e,se.m.uniforms.uHand.value=-.22+de*(.3*Math.sin(me-.7)-.05)}}for(let O of[l.mesh,l.wings])O.userData.soon=!0;function Wt(O){F.setRipples(O)}let Dt=null,Ft=!1;function Bt(){let O=t.position,U=(!o||Ft)&&!ne&&O.x>6&&O.x<39&&O.y<9&&Math.abs(O.z)<18;if(!Dt&&U){let se=Fd(361),de=[];for(let _e=0;_e<(r?44:92);_e++){let Le=12+17*se(),yt=15*se()-8,vt=n(Le,yt);vt>.2&&de.push(Le,vt+.33,yt)}if(!de.length)return;let me=new Ve;me.setAttribute("position",new Ge(de,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,Dt=new xf(me,new mt({uniforms:{seconds:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Dt.name="meadow_seeds",e.add(Dt)}Dt&&(Dt.visible=U,Dt.material.uniforms.seconds.value=d)}function Pt(O){l.held||(l.clock.value=d%512,B(O),A(),C(),l.show())}function Ao(O){o||(d+=O),Bt(),Pt(O),I(o?0:O),ce(),je()}function on(O,U){O==="seeds"?(Ft=!0,Bt()):O==="butterflies"?y(U&&new j(...U)):O==="bees"?D=!0:O==="settle"?m.forEach((se,de)=>{let me=x.filter(_e=>_e[3]>1)[de*9+3];me&&(v=!0,se.goal=new j(...me),se.pos.set(me[0],me[1]+.012,me[2]),se.yaw=de*2.1,M(se,me),se.sat=.001,se.stay=1e6,se.pos.y=me[1])}):O==="dragonflies"?P(U&&new j(...U)):O==="fish"?ae(U&&new j(...U)):O==="leaf"?J(U&&new j(...U)):O==="flock"&&Tt()}function Wo(O){d+=O,Bt(),Pt(O),I(O),ce(),je()}return{update:Ao,show:on,step:Wo,setRipples:Wt,setQuiet:ee,setKeepOut(O){z=O},setPerches(O){x=O},insects:l,get t(){return d},leap:F,parts:{flies:m,darters:L,bees:E,fish:F.fish,leaves:W,flock:be}}}var Od=`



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
`;function Xi(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function k5(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(s)),p=r-a,d=s-c,h=o.h[c*o.N+a],i=o.h[c*o.N+a+1],u=o.h[(c+1)*o.N+a],l=o.h[(c+1)*o.N+a+1];return(h+(i-h)*p)*(1-d)+(u+(l-u)*p)*d}function Id(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let c=e.getObjectByName(s);if(!c)throw Error("Missing grounded landmark: "+s);let p=new t.Vector3(0,a,0);if(c.parent){let d=c.parent.matrixWorld.clone().invert();p.applyMatrix3(new t.Matrix3().setFromMatrix4(d))}c.position.add(p)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",c=s.matrixWorld.clone().invert(),p=s.geometry.attributes.position;for(let d=0;d<p.count;d++){if(r.fromBufferAttribute(p,d).applyMatrix4(s.matrixWorld),a)r.y=Xi(r.y,n);else{let h=k5(r.x,r.z,n);r.y+=Xi(h,n)-h}r.applyMatrix4(c),p.setXYZ(d,r.x,r.y,r.z)}p.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function qd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,p,d,h,i,u){t.beginPath(),t.moveTo(c,p),t.lineTo(d,h),t.lineWidth=i,t.strokeStyle=u,t.stroke()}function s(c,p,d,h,i){let u=Math.hypot(d-c,h-p),l=(o()-.5)*i*.79;t.save(),t.translate(c,p),t.rotate(Math.atan2(h-p,d-c));let m=g=>l*4*g*(1-g),x=47+o()*24;for(let g of[-1,1]){let z=g<0?1.21:.85,b=i*(.84+.26*o()),w=y=>b*Math.pow(Math.sin(Math.PI*Math.pow(y,.86)),.74)*(1.14-.28*y);t.beginPath(),t.moveTo(0,0);for(let y=1;y<=20;y++){let f=y/20;t.lineTo(f*u,m(f)+g*w(f)*(y%2?.95+o()*.05:1))}t.quadraticCurveTo(u*.5,l*2,-1,0);let v=t.createLinearGradient(0,0,u,0),S=(y,f,M)=>"rgb("+x*z*y+","+x*z*f+","+x*z*M+")";v.addColorStop(0,S(1.34,1.96,1.05)),v.addColorStop(.56,S(1.9,2.36,1.09)),v.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=v,t.fill(),t.save(),t.clip();for(let y=0;y<17;y++){let f=o()*.8,M=g*i*o()*.8;r(f*u,m(f)+M,(f+.25)*u,m(f+.25)+M+g*i*.4,.8+o()*5,y%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let y=1;y<5;y++){let f=y*.15;t.beginPath(),t.moveTo(f*u,m(f)),t.quadraticCurveTo((f+.073)*u,m(f)+g*w(f)*.65,(f+.26)*u,m(f+.26)+g*w(f+.26)),t.lineWidth=.93,t.strokeStyle=g>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(u*.5,l*2,u*.88,m(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let c=0;c<16;c++){t.save(),t.translate(c%4*192,Math.floor(c/4)*192);let p=(o()-.5)*29,d=c%3===0?2:3,h=i=>96+p*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(h(i),i,h(i-4),i-4,2.9,"#826533");for(let i=0;i<d;i++)for(let u of i%2?[1,-1]:[-1,1]){let l=i/(d-1),m=166-66*l-o()*12,x=(1-.24*l)*(.86+.22*o());s(h(m),m,96+u*84*x,m-(18+26*o()+24*l)*x,(17+7*o())*(1-.16*l))}s(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new Ei(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=cn,a.userData.bled=!0,a}var fo=512,T5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},_5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Gd=e=>e-fo*Math.round(e/fo);function R5(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:c}=T5[t],p=756,d=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,h=(l,m)=>l+(m-l)*d(),i=(l,m)=>{let x=m;for(let[g,z,b]of r){let w=Gd(l-g)/(b*3.4),v=Gd(m-z);x+=Math.sign(v||1)*b*1.05*Math.exp(-w*w)*Math.exp(-Math.abs(v)/(b*1.7))}return x},u=(l,m,x)=>{for(let g of[-fo,0,fo])for(let z of[-fo,0,fo])if(!(l.every(([b,w])=>b+g<-20||w+z<-20)||l.every(([b])=>b+g>fo+20)||l.every(([,b])=>b+z>fo+20))){e.beginPath(),l.forEach(([b,w],v)=>e.lineTo(b+g,w+z-m(v)/2));for(let b=l.length-1;b>=0;b--)e.lineTo(l[b][0]+g,l[b][1]+z+m(b)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,fo,fo);for(let[l,m,x,g,z,b]of _5)for(let w=0;w<l;w++){let v=d()*fo,S=d()*fo,y=h(m,x),f=h(g,z),M=(d()-.5)*5,k=9;e.fillStyle=`rgba(${o[Math.floor(d()*o.length)]},${(b*h(.55,1)).toFixed(2)})`,u(Array.from({length:k+1},(E,T)=>{let A=v+(T/k-.5)*y;return[A,i(A,S+M*(T/k-.5))]}),E=>f*Math.sin(Math.PI*(.06+.88*E/k))**.6,1)}for(let l=0;l<a;l++){let m=d()*fo,x=d()*fo,g=h(40,120),z=h(3,14);for(let b=0;b<26;b++){let w=d()+d()-1,v=d()+d()-1,S=h(10,62)*(1-.5*Math.abs(v)),y=h(.5,1.7),f=m+w*g,M=x+v*z;e.fillStyle=`rgba(${c[Math.floor(d()*c.length)]},${h(.35,.8).toFixed(2)})`,u(Array.from({length:6},(k,E)=>[f+(E/5-.5)*S,M+(d()-.5)*.7]),k=>y*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[l,m,x]of r)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+g*.4,m,x*g*.22,x*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,m,x]of s){let g=0,z=26,b=Array.from({length:z+1},(v,S)=>{let y=l+(S/z-.5)*x;return d()<.34&&(g+=(d()-.5)*3.4),[y,i(y,m+g+(S/z-.5)*9)]}),w=b.map((v,S)=>Math.max(.35,Math.sin(Math.PI*S/z)*h(.8,2.5)));u(b,v=>w[v],1)}}var Vc={};function Vd(e){if(Vc[e])return Vc[e];let t=document.createElement("canvas");t.width=t.height=fo,R5(t.getContext("2d"),e);let n=Vc[e]=new Ei(t);return n.name="painted "+e,n.wrapS=n.wrapT=tf,n.colorSpace=cn,n}var Uc={full:-.095,phone:-.14},Ud=`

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
`;var Ln=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},ps={from:.1,leaves:.78,light:.7,first:.18},A5=[27,2.9,0],L5=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),$d=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,jd=$d+`
float leafUnder(vec3 at,float seed){
  float steep=smoothstep(${Ln(ps.from)},${Ln(ps.leaves)},normalize(at-cameraPosition).y)*inUnder(); if(steep<=0.) return 1.;
  float fine=1.-.30*(1.-smoothstep(7.5,8.9,at.y)); vec3 d=at-vec3(${A5.map(Ln).join(",")});
${L5.map(([e,t,n,o])=>`  { vec3 h=cross(d,vec3(${[e,t,n].map(Ln).join(",")})); fine*=smoothstep(${Ln(o)},${Ln(o+.1)},length(h)+.12*(seed-.5)); }`).join(`
`)}
  return mix(1.,fine,steep);
}
`,Kd=$d+`
vec3 crownUnder(vec3 col,float value,float up,float thin,float shell,float clump,float sky,float stroke,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Ln(ps.from)},${Ln(ps.light)},up)*in_;
  float through_=clamp(.46*thin+.26*shell+.20*clump+.20*sky+.62*(stroke-.5)+.30*(r2-.5)-.02,0.,1.);
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.08,.42,through_)); lit=mix(lit,vec3(.205,.272,.044),smoothstep(.42,.86,through_))*(.82+.36*r1);
  col=mix(col,max(col,lit),mix(${Ln(ps.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.236,.335,.052)*(.74+.52*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var $c={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},jc=new Map,hs=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in $c);function Xd(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in $c))return null;let r=$c[t],{rows:s,ids:a}=o,c=(p,d)=>s[a.getX(p)*20+r+d];return{count:a.count,getX:p=>c(p,0),getY:p=>c(p,1),getZ:p=>c(p,2)}}function Yd(e,t,n){if(jc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new Qn(s,1024,r,ta,nf);a.magFilter=a.minFilter=ea,a.needsUpdate=!0,jc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Kc=e=>e.userData.treeRows?jc.get(e.userData.treeTable).uniforms:null;var no=[29.507,1.114,-3.097],Zd=6.75,Xc=[.96,.94,.87],Yc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},D5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Qd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([i,u])=>new Uint8Array(t,4+n+i,u),s={count:o.count,levels:[]};D5.forEach(([i,u,,l],m)=>{let x=new Uint8Array(o.count*l);e.decodeVertexBuffer(x,o.count,l,r(o.streams[m])),s[i]=new u(x.buffer)});for(let i of o.levels){let u=new Uint8Array(i[2]*2);e.decodeIndexBuffer(u,i[2],2,r(i)),s.levels.push({index:new Uint16Array(u.buffer),error:i[3]})}let[a,c]=o.box,p=s.position,d=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let u=0;u<3;u++)d[i*3+u]=a[u]+p[i*4+u]/65535*c[u];h[i]=p[i*4+3]/65535}return{...s,position:d,sky:h}}function Jd(e,t,n){let o=new Ve,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[i,u,l]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],m=.095*(u-1.1)+.85*Math.max(0,u-5);r[h*2]=.62*(i-m)-.74*(l-.12*Math.max(0,u-5)),r[h*2+1]=.16*u;for(let x=0;x<3;x++)s[h*4+x]=Math.min(255,Math.round(Xc[x]*Yc(u)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new ye(t.position,3)),o.setAttribute("normal",new ye(t.normal,4,!0)),o.setAttribute("uv",new ye(r,2)),o.setAttribute("color",new ye(s,4,!0)),o.setAttribute("_tree_id",new ye(new Float32Array(t.count),1));let[a,c,p]=t.levels.map(h=>new ye(h.index,1));o.setIndex(n?c:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let d=new Re(o,e.material);return d.name="The foot of the tree",d.customDepthMaterial=e.customDepthMaterial,d.castShadow=d.receiveShadow=!0,Object.assign(d.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:a,far:p,on:"near"}}),d}var{sin:vs,cos:Qi,min:e0,max:xs,abs:Jc,hypot:el,PI:em,exp:H5,log:Jw,floor:Yi,round:tl}=Math,t0=(e,t=0,n=1)=>e0(n,xs(t,e)),_a=(e,t,n)=>e+(t-e)*n,Zc=1/2048,Qc=[8,12],tm=[.4,.6],B5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},gs=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ji=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],un=e=>{let t=el(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function nm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),c=new Uint16Array(s.buffer),p=[],d=0;for(let h=0;h<o.chains;h++){let i=[];for(let u=0;u<c[h*4];u++,d++)i.push([a[d*4]*Zc+no[0]+1.5,a[d*4+1]*Zc+no[1]+9,a[d*4+2]*Zc+no[2],.001*H5(a[d*4+3]/4096)]);p.push({P:i,row:c[h*4+1],leafy:c[h*4+2]===1,lobe:c[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:p}}var Zi=un([.84,.242,.485]);function P5(e,t,n,o){let r=B5(n*7919+17),s=e.P,a=s.length,c=s[a-1],p=Qc[0]+Yi(r()*(Qc[1]-Qc[0]+1)),d=un([(c[0]-t[0])/t[3]**2,(c[1]-t[1])/t[4]**2,(c[2]-t[2])/t[5]**2]),h=r()*6.28;for(let i=0;i<p;i++){let u=i===p-1,l=u?1:_a(.3,1,(i+.3+.5*r())/p),m=e0(l*(a-1),a-1.001),x=Yi(m),g=s[x],z=s[x+1],b=[0,1,2].map(A=>_a(g[A],z[A],m-x)),w=un([z[0]-g[0],z[1]-g[1],z[2]-g[2]]),v=un(gs(w,Jc(w[1])<.9?[0,1,0]:[1,0,0])),S=gs(v,w),y=h+i*2.39996,f=u?.15:_a(1.15,.7,l),M=un([0,1,2].map(A=>w[A]*.9+(v[A]*Qi(y)+S[A]*vs(y))*f+d[A]*.55+(A===1?-.22:0)+(r()-.5)*.25)),k=[0,1,2].map(A=>d[A]*.62+Zi[A]*.3+(A===1?.62:0)+(r()-.5)*.85),E=Ji(k,M),T=un(k.map((A,D)=>A-M[D]*E));o({at:b,axis:M,normal:T,long:_a(tm[0],tm[1],r())*(u?1.08:1),cell:Yi(r()*16),seed:r(),bend:_a(.1,.42,r()),fold:_a(.1,.34,r()),out:d})}}var C5=.58,om=un([Zi[0],Zi[1]+.75,Zi[2]]),W5=(e,t)=>{let n=9;for(let o of t)n=e0(n,el((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return t0((.9-n)/.34)},F5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/C5):[0,0,0];return t0(Ji(o,om)*.52+Ji(r,om)*.86,-1,1)},N5=un([-.7,.7,-.1]),O5=(e,t)=>t0(Ji([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),N5),-1,1),I5=(e,t)=>tl((t*.5+.5)*255)*4+e,q5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],G5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function V5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((l,m)=>{l.leafy&&P5(l,t[l.lobe],m,x=>{x.seed<=o&&r.push({...x,row:l.row,lobe:t[l.lobe]})})});let s=new Map;for(let l of r){let m=s.get(l.row)||[0,0,0,0];for(let x=0;x<3;x++)m[x]+=l.at[x];m[3]++,s.set(l.row,m)}for(let l of s.values())for(let m=0;m<3;m++)l[m]/=l[3];let a=r.length,c=new Float32Array(a*45),p=new Int8Array(a*60),d=new Uint16Array(a*30),h=new Uint16Array(a*15),i=new Uint32Array(a*48),u=new Float32Array((n.length+a)*20);return n.forEach((l,m)=>u.set(l,m*20)),r.forEach((l,m)=>{let{at:x,axis:g,normal:z,long:b,cell:w,bend:v,fold:S}=l,y=gs(g,z),f=n.length+m,M=f*20;u.set(n[l.row],M),u.set(x,M+12),u.set(g,M+15),u[M+18]=l.seed;{let A=W5(x,t);u[M+19]=I5(xs(-1,F5(x,l.lobe,s.get(l.row))-.95*A),xs(-1,O5(x,l.lobe)-.55*A))}let k=b*.46,E=w%4/4,T=Yi(w/4)/4;for(let A=0;A<5;A++){let D=A/4,B=v*D,L=Qi(B),H=vs(B),_=k*(1-.12*D);for(let R=0;R<3;R++){let P=m*15+q5[A][R],C=R-1,F=Jc(C)*S;for(let V=0;V<3;V++)c[P*3+V]=x[V]+b*D*(g[V]*L-z[V]*H*.55)+y[V]*C*_*Qi(S)+z[V]*F*_*.8,p[P*4+V]=tl(t0((z[V]*L+g[V]*H)*.92-y[V]*C*S,-1,1)*127);d[P*2]=(E+.004+.121*R)*65535,d[P*2+1]=(T+.246-.242*D)*65535,h[P]=f}}for(let A=0;A<48;A++)i[m*48+A]=m*15+G5[A]}),{n:a,position:c,normal:p,uv:d,id:h,index:i,table:u}}function U5({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],c=[],p=[],d=[],h=0;for(let i of e){let u=i.P[0][3],l=t?u>.1?9:u>.045?6:u>.016?4:3:u>.1?14:u>.045?9:u>.016?6:3,m=t&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,x=m.length,g=null,z=0;for(let b=0;b<x;b++){let w=m[xs(0,b-1)],v=m[e0(x-1,b+1)],S=un([v[0]-w[0],v[1]-w[1],v[2]-w[2]]);g||(g=Jc(S[1])<.9?[0,1,0]:[1,0,0]);let y=un(gs(S,g)),f=gs(y,S);g=f,b&&(z+=el(m[b][0]-m[b-1][0],m[b][1]-m[b-1][1],m[b][2]-m[b-1][2]));for(let M=0;M<=l;M++){let k=M/l*2*em,E=Qi(k),T=vs(k),A=m[b][3]*(u>.045?1+.07*vs(3*k+z*1.7)+.05*vs(5*k-z*2.3):1);for(let D=0;D<3;D++){let B=y[D]*E+f[D]*T;n.push(m[b][D]+B*A),o.push(tl(B*127))}o.push(0),r.push(M/l*2*em*xs(.05,u)*.97,z*.16),s.push(i.row),a.push(m[b][3]),c.push(36+E*u,9.6+z*1.05+i.row*1.3,T*u)}if(b)for(let M=0;M<l;M++){let k=h+(b-1)*(l+1)+M,E=k+l+1,T=[k,k+1,E,E,k+1,E+1];p.push(...T),u>.02&&d.push(...T)}}h+=x*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(c),near:Uint32Array.from(p),far:Uint32Array.from(d)}}function rm(e,{keep:t,phone:n}){let o=V5(e,t),r=U5(e,n),s=new Ve,a=new Ve,c=(p,d,h,i,u=!1)=>p.setAttribute(d,new ye(h,i,u));c(s,"position",r.position,3),c(s,"normal",r.normal,4,!0),c(s,"uv",r.uv,2),c(s,"_tree_id",r.id,1),c(s,"_girth",r.girth,1),c(s,"color",Uint8Array.from({length:r.girth.length*4},(p,d)=>d%4===3?255:Xc[d%4]*255*Yc(r.position[(d>>2)*3+1])),4,!0),c(s,"_grain",r.grain,3),s.setIndex(new ye(r.near,1)),c(a,"position",o.position,3),c(a,"normal",o.normal,4,!0),c(a,"uv",o.uv,2,!0),c(a,"_tree_id",o.id,1),a.setIndex(new ye(o.index,1));for(let p of[s,a])Yd(p,"crown",o.table),p.computeBoundingBox(),p.computeBoundingSphere();return{wood:s,leaf:a,far:new ye(r.far,1),box:new et(new j(...no)).union(s.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:xt,cos:mn,PI:bs,min:Ss,max:r0,abs:$5,exp:a0,hypot:j5}=Math,Rr=bs*2,ol=(e,t,n)=>e+(t-e)*n,n0=(e,t,n)=>{let o=Ss(1,r0(0,(n-e)/(t-e)));return o*o*(3-2*o)},nl=e=>e-Rr*Math.round(e/Rr),am=0,sm=1,o0=2,ys=8,ws=9,rl=10,Do=qo.log.len/2,K5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ra={x:-.21,long:.22,wide:.56},Lo={x:-.43,a:.98,r:.044,out:.036},X5=(e,t)=>a0(-(((e-Ra.x)/Ra.long)**4)-(t/Ra.wide)**4);function dn(e,t){t=nl(t);let n=r0(0,e),o=Ss(Do-e,Do+e),r=r0(0,-mn(t)),s=X5(e,t),a=qo.log.r+.01*n+.055*n*n+.026*r*r-.01*n0(-.35,-.72,e);for(let[p,d,h]of K5)a+=d*n0(.2,.76,e)**1.35*a0(-((nl(t-p)/h)**2));a+=.011*mn(t-.8)*(1-2.1*(e/Do)**2),a+=(1-s)*(.0048*xt(3*t+1.3+e*2.1)+.0036*xt(5*t-e*3.4)+.0042*xt(11*t+1.8*xt(e*5.1+t)+e*2.3)*(.55+.45*xt(e*6.3+t*3)))-.0065*s;let c=j5((e-Lo.x)*.9,nl(t-Lo.a)*qo.log.r)/.1;return a+=.03*a0(-c*c),a-.009*n0(.022,0,o)}var Y5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function im(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let c=2*a-1,p=Do*(n?Math.sign(c)*(1-(1-$5(c))**1.25):c),d=bs-s*Rr;e.put(t(p,d,dn(p,d)),p,d,am)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,c)=>{let p=a*Rr*s-bs,d=dn(s*Do,p)*c;e.put(t(s*(Do+.003*(1-c*c)),p,d),c,p,sm)});{let s=n?16:6,a=dn(Lo.x,Lo.a)-.04,c=new j(...t(Lo.x,Lo.a,a)),p=new j(...t(Lo.x-.03,Lo.a-.1,a+.1)).sub(c).normalize(),d=.04+Lo.out;e.id=2,e.turned(c.toArray(),p.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[d-.005,Lo.r],[d,Lo.r-.004]],am,s,u=>1+.05*xt(3*u+1)+.03*xt(5*u)),e.id=3;let[h,i]=Z5(p);e.net(n?2:1,s,(u,l)=>{let m=u*Rr,x=(Lo.r-.004)*l*(1+.05*xt(3*m+1)+.03*xt(5*m)),g=c.clone().addScaledVector(p,d+.002*(1-l)).addScaledVector(h,mn(m)*x).addScaledVector(i,xt(m)*x);e.put(g.toArray(),l,m,sm+.5)})}n&&Y5.forEach(([s,a,c,p,d],h)=>{e.id=h;let i=5,u=20,l=g=>1+.13*xt(3*g+h*2.1)+.09*xt(5*g+h)+.05*xt(8*g+h*1.7),m=(g,z)=>{let b=z*l(g),w=r0(-Do+.004,Ss(Do-.004,s+c*b*mn(g))),v=a+p*b*xt(g),S=d*(1-z**2.4)*(.8+.12*xt(w*61+h)+.12*xt(v*15+w*23))-.004*z**4;return[w,v,S]};e.net(i,u,(g,z)=>{let[b,w,v]=m(-g*Rr,z);e.put(t(b,w,dn(b,w)+v),1-z,to(h*7.7+g*u),o0)});let x=Math.round(20+200*c);for(let g=0;g<x;g++){let z=(g+.6*to(g+h*31))/x*Rr,b=.72+.26*to(g*3.1+h),[w,v,S]=m(z,b),y=dn(w,v)+S,f=.013+.014*to(g*5.3+h*3),M=.0034+.0022*to(g*9.1),k=new j(...t(w,v,y-.002)),E=new j(...t(w,v,y+.01)).sub(k).normalize(),T=new j(...t(w+.012*mn(z),v+.05*xt(z),y)).sub(k).normalize(),A=E.clone().cross(T).normalize(),D=k.clone().addScaledVector(T,f*.78).addScaledVector(E,f*.55);D.y-=f*.3;let B=e.count;e.put(k.clone().addScaledVector(A,M).toArray(),.3,to(g),o0+.5),e.put(k.clone().addScaledVector(A,-M).toArray(),.3,to(g),o0+.5),e.put(D.toArray(),.95,to(g),o0+.5),e.index.push(B,B+1,B+2)}})}var Z5=e=>{let t=new j(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new j().crossVectors(e,t)]};function cm(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(to(r)-.5),a=.13+.08*to(r*3+1),c=.15+.07*to(r*5+2),p=[mn(s),xt(s)],d=10,h=u=>{let l=t[0]+p[0]*a*u,m=t[1]+p[1]*a*u;return new j(l,n(t[0],t[1])-.01+c*(1.62*u-1.02*u*u),m)};e.id=r;let i=new j(-p[1],0,p[0]);for(let u of[-1,1])for(let l=1;l<=d;l++){let m=.1+.88*l/d,x=h(m),g=h(Ss(1,m+.085)).sub(x),z=.056*xt(bs*Ss(1,.18+.82*m))**.7+.004,b=e.count,w=x.clone().addScaledVector(i,u*z).addScaledVector(g,.9);w.y-=z*.3;let v=.5+.5*to(l+r*11);e.put(x.toArray(),m,v*.55,ws),e.put(x.clone().add(g).toArray(),m,v*.7,ws),e.put(w.toArray(),m,v,ws),u<0?e.index.push(b,b+1,b+2):e.index.push(b+1,b,b+2)}}}function lm(e,t,n){t.forEach(([o,r,s,a,c,p],d)=>{for(let h=0;h<p;h++){let i=y=>to(d*17.3+h*5.9+y),u=o+.05*(i(1)-.5),l=r+.05*(i(2)-.5),m=Math.atan2(a,s)+2.3*(i(3)-.5),x=c*1.3*(.5+.62*i(4)),g=x*(.22+.55*i(5)),z=.0044+.0034*i(6),b=m+1.57+.8*(i(7)-.5),w=n(u,l)-.008,v=e.count,S=(y,f,M,k)=>e.put([u+mn(m)*g*y+mn(b)*z*M*k,w+x*f,l+xt(m)*g*y+xt(b)*z*M*k],f,i(8),rl);e.id=d+h;for(let[y,f,M]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let k of[-1,1])S(y,f,M,k);S(1,1-.12*i(9),0,1),e.index.push(v,v+1,v+2,v+1,v+3,v+2,v+2,v+3,v+4,v+3,v+5,v+4,v+4,v+5,v+6)}})}function fm(e,t,n){let o=new j(-xt(t.rod.az),0,mn(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let c=new j(s.f,s.g+s.h,s.r),p=a?[-.055,.035]:[-.02,.03],d=s.h+.1,h=a?1:1.25,i=n?a?9:5:2,u=Array.from({length:i+1},(m,x)=>{let g=x/i,z=1-g,b=xt(bs*g)*d*.03;return[c.x+p[0]*z+b*xt(g*6+a*2),c.y-.01-d*z,c.z+p[1]*z+b*mn(g*5+a)]}),l=m=>1+(n?.16*a0(-(((m-.46)/.05)**2))+.22*n0(.86,1,m):0);e.id=10+a,e.cord(u,m=>ol(.0148,.0112,m)*l(m),ys,r);for(let[m,x,g]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let z=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([v,S])=>{let y=c.clone().addScaledVector(o,m*v*g*h);return y.y+=S,y.toArray()});e.id=12+a*2+(m>0?1:0),e.cord(n?z:[z[0],z[2],z[4]],v=>ol(.0104,.0064,v),ys,r);let b=new j(...z[4]),w=b.clone().sub(new j(...z[3])).normalize();n&&e.turned(b.toArray(),w.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],ys+.5,r)}if(a&&n){let x=new j(...u[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],g=>ol(.0075,.005,g),ys,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],ys+.5,6)}})}var um=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Ra.x.toFixed(3)})) / ${Ra.long.toFixed(3)}, da = a / ${Ra.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Do-.012).toFixed(3)}, ${Do.toFixed(3)}, abs(x));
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
`;var{sin:sr,cos:al,tan:Q5,max:cl,min:sl,abs:il,hypot:J5,atan2:ex}=Math,tx=(e,t,n)=>{let o=sl(1,cl(0,(n-e)/(t-e)));return o*o*(3-2*o)},ro={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},dm=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=cl(n,dn(e+o,t+r)-.1*il(o)-.012*il(r));return n};function ll(e,t,n){let o=(n-.5)*2*ro.half+.03*al(t*9),r=il(o),s=Math.sign(o),a=ro.from+ro.wide*t+.012*sr(n*5.2+t*3)*(1-.4*t),c=sl(t,1-t)<.004||sl(n,1-n)<.004?-.0055:0,p=t*6.2832,d=s>0?1.1:3.4,h=tx(.75,1.95,r),i=(.0022+.0165*h)*(.62*sr(p*3.35+d+.7*sr(p*1.3+d))+.38*sr(p*6.2+d*2+1.1*n)),u=.0046*sr(p*1.6+o*2.1)*sr(p*.9-o*1.7+1),l=.0105+.0125*h+i+u+c,m,x;if(r<=ro.turn){let g=dm(a,o)+l;m=g*sr(o),x=g*al(o)}else{let g=dm(a,s*ro.turn),z=(r-ro.turn)*ro.down;m=s*g*sr(ro.turn)+s*l*(1+.5*h)+s*.05*z*z,x=g*al(ro.turn)-z;let b=ex(m,x),w=dn(a,b)+.005+cl(0,l*.5),v=J5(m,x);v<w&&(m*=w/v,x>0&&(x*=w/v))}return pe(m,x+e.axisY+a*Q5(e.pitch),a)}var{sin:ho,cos:Vo}=Math,Ms=-.23,mm=11102266,Ar=13933150,ox=6109732,Dn=14265176,nx=7027234;function pm(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,c=n(s,a),p=(m,x,g)=>{let z=m*Vo(r)-g*ho(r),b=m*ho(r)+g*Vo(r);return pe(s+z,c+x+z*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),a+b)},d=(m,x)=>{let g=e.mark().vertex;x();for(let z=g;z<e.mark().vertex;z++)o[z]=[-1,m]},h=0;function i(m,x,g,z,b,w,v,{tilt:S=0,coat:y=null,far:f=!0}={}){let M=[],k=[z,b,w],E=k.indexOf(Math.max(z,b,w));y===null&&h++;for(let T of[-.5,.5])for(let A of[-.5,.5])for(let D of[-.5,.5])M.push(p(m+T*z*Vo(S)-A*b*ho(S),x+A*b*Vo(S)+T*z*ho(S),g+D*w));for(let[T,A,D,B,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[T,A,D,B].map(H=>{let _=e.point(M[H],v,L),R=[H&4?.5:-.5,H&2?.5:-.5,H&1?.5:-.5].map((P,C)=>P*k[C]);return o[_]=y===null?[R[E]-20-h*.37%5,R[0]+R[1]+R[2]-R[E]+h*.119]:[-1,y],_}),f)}let u=(m,x)=>[.176-ho(Ms)*m+Vo(Ms)*x,.216+Vo(Ms)*m+ho(Ms)*x],l=(m,x,g,z,b,w,v,S)=>i(...u(m,x),g,b,z,w,v,{tilt:Ms,...S});i(0,.012,0,.3,.02,.508,ox),i(0,.15,0,.284,.01,.49,8015665);for(let m of[-1,1]){for(let x=0;x<2;x++)i(.151*m,.054+x*.1075,0,.02,.1055,.506,[10247989,mm][x]);i(0,.1075,.256*m,.29,.213,.02,10641976),i(.151*m,.2195,0,.027,.011,.536,Ar),i(0,.2195,.2565*m,.276,.011,.024,Ar);for(let x of[-1,1])for(let g=0;g<6;g++){let z=.0205+g*.0352;g%2?i(.1555*x,z,.2565*m,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,z,.261*m,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])d(2,()=>{i(.147*x,.0195,.2675*m,.034,.037,.003,Dn,{coat:2,far:!1}),i(.1625*x,.0195,.252*m,.003,.037,.034,Dn,{coat:2,far:!1})});i(.1625,.196,.165*m,.003,.036,.052,Dn,{coat:2,far:!1}),d(2,()=>e.tube(p(.1665,.2205,.165*m-.028),p(.1665,.2205,.165*m+.028),.0062,.0062,Dn,8))}l(.15,0,0,.262,.014,.492,mm);for(let m of[-1,1]){l(.15,0,.2555*m,.3,.03,.025,Ar);for(let x of[.014,.286])l(x,.0165,.2505*m,.034,.003,.039,Dn,{coat:2,far:!1})}l(.0115,0,0,.023,.03,.488,Ar),l(.2885,0,0,.023,.03,.488,Ar),d(3,()=>e.grid(12,6,(m,x)=>{let g=-m*ft,z=(x-.5)*.172,b=.0105+.03*ho(Math.PI*x)**.55,w=.0062+.003*ho(Math.PI*x)**2,[v,S]=u(.158+1.5*w*Vo(g),b+w*ho(g));e.point(p(v,S,z),nx,.92+.22*ho(g))}));for(let m of[-1,1])l(.158,.01,.086*m,.03,.006,.024,Dn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Dn,{coat:2}),d(2,()=>{e.tube(p(-.166,.176,0),p(-.173,.176,0),.0072,.006,Dn,8)}),l(.3,-.006,0,.026,.004,.034,Dn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,Ar),i(-.02,.18,.136,.01,.05,.226,Ar);for(let[m,x,g,z]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let b=e.mark().vertex;e.grid(9,14,(w,v,S,y)=>{let[f,M]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][y],k=-w*ft;e.point(p(m+f*Vo(k),M,x+f*ho(k)),y===3||y===4||y===5?g:y===9?3810327:z,.94+.1*Vo(k))}),e.tube(p(m+.046,.18,x),p(m+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([m,x],g)=>{let z=g===2?.03:.034,b=g===2?1.12:.92,w=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],v=e.mark().vertex;e.grid(w.length-1,10,(S,y,f,M)=>{let[k,E,T]=w[M],A=-S*ft;e.point(p(m+b*k*Vo(A),.158+.0238*b+b*k*ho(A),z+b*E+.012),T,.96+.06*ho(A))});for(let S=v;S<e.mark().vertex;S++)o[S]=[-1,3]}),l(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([m,x,g,z],b)=>{let w=(v,S,y)=>{let[f,M]=u(x+v,-.0112-S);return p(f,M,m+y)};e.tube(w(-.017,.004,0),w(.016,.006,.002),.0032,.006,g,5,!1);for(let v=0;v<5;v++){let S=-.9+v*.45,y=e.point(w(.01,.004,0),z,.82);e.point(w(.012-.036*Vo(S),.013+.005*(v%2),.038*ho(S)),z,1.12),e.point(w(.002,.006,.012*(v<2?-1:1)),z,.95),e.face(y,y+1,y+2,void 0,!1)}})}var rx=`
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
`,st={f:-1.21,r:-.865,halfF:.568,halfR:.824},ax={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},sx=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],fl=.235,Lr=.0135;function vm(e,t,n,o){let r=ns({lod:!0}),{sin:s,cos:a,hypot:c,min:p,max:d,exp:h,PI:i}=Math,u=[],l=(ee,I,N,W)=>{let G=r.grid(ee,I,N,W);return u.push([G,ee,I]),G},m=(ee,I)=>t(e.x+ee,e.z+I),{hat:x,mug:g,kettle:z,book:b}=ax,w=(ee,I,N)=>{let W=p(1,d(0,(N-ee)/(I-ee)));return W*W*(3-2*W)},v=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,y=(ee,I)=>{let N=0;for(let[le,he,K]of[x,g,z,b])N=d(N,1-w(K,K+.1,c(ee-le,I-he)));let W=ee-v[0],G=I-v[1],J=W*a(S)+G*s(S),ce=G*a(S)-W*s(S);return d(N,1-w(0,.09,c(d(0,Math.abs(J)-.165),d(0,Math.abs(ce)-.27))))},f=(ee,I)=>{let N=1-y(ee,I),W=p(st.halfF-Math.abs(ee-st.f),st.halfR-Math.abs(I-st.r)),G=.0205+.0022*s(11*ee+7*I)+.0016*s(17*I-9*ee);for(let[J,ce,le,he,K,ie]of sx){let fe=le-J,ve=he-ce,xe=c(fe,ve),be=((ee-J)*fe+(I-ce)*ve)/(xe*xe),ke=((ee-J)*ve-(I-ce)*fe)/xe+.018*s(be*5+J*9);be>-.15&&be<1.15&&(G+=N*K*h(-ke*ke/(ie*ie*(ke>0?.6:1.5)))*s(i*p(1,d(0,(be+.15)/1.3)))**.8)}return m(ee,I)+G-.0095*(1-w(0,.055,W))};function M(ee,I){let N=st.f+st.halfF*(2*I-1)+.03*(2*ee-1)+.014*s(ee*13+I*4),W=st.r+st.halfR*(2*ee-1)-.03*(2*I-1)+.012*s(17*I+ee*3),G=0,J=(fl-2*st.halfF*(1-I)-2*st.halfR*(1-ee))/Math.SQRT2;if(J>0){let ce=p(i,J/Lr),le=Lr*s(ce)-d(0,J-i*Lr),he=J-le;G=Lr*(1-a(ce))+.006*w(i*Lr,.11,J),N-=he/Math.SQRT2,W-=he/Math.SQRT2}return pe(N,f(N,W)+G,W)}let k=[],E=(ee,I)=>{let N=r.mark().vertex;I();for(let W=N;W<r.mark().vertex;W++)k[W]=[-1,ee]};r.grid(28,40,(ee,I)=>{k[r.point(M(ee,I),16048049,.97+.03*s(9*ee+I*7))]=[ee,I]});for(let ee of[0,1])for(let I=0;I<49;I++){let N=(I+.5)/49,W=.026+.007*s(I*17);r.grid(2,1,(G,J)=>{let ce=M(N+(G-.5)*.0085*(1-.45*J)+.004*s(I*5)*J,ee+(2*ee-1)*W*J);ce.y-=.007*J,r.point(ce,I%3?14796439:12878945,1-.23*J)})}let T=[0,.012],A=[0,.007];for(let ee=1;ee<30;ee++)T.push(.012+.976*ee/30);T.push(.988,1);for(let ee=1;ee<28;ee++)A.push(.007+.986*ee/28);A.push(.993,1),r.grid(A.length-1,T.length-1,(ee,I,N,W)=>{let G=ll(n.log,T[N],A[W]);k[r.point(G,16777215,1)]=[T[N]-3,A[W]]});for(let ee of[0,1])for(let I=0;I<31;I++){let N=ll(n.log,.012+.976*(I+.5)/31,ee),W=ee?1:-1;r.grid(1,2,(G,J)=>{let ce=N.clone(),le=G*ft;ce.x+=W*(.003+.006*J*s(I*7))+.0062*(1-.25*J)*a(le),ce.y+=.004-J*(.05+.008*s(I*5)),ce.z+=.0072*(1-.25*J)*s(le)+.008*s(I*3)*J,r.point(ce,I%4?15521448:6263440,1.04-.2*J)})}let[D,B]=x,L=f(D,B),H=(m(D+.18,B)-m(D-.18,B))/.36,_=(m(D,B+.18)-m(D,B-.18))/.36;function R(ee,I,N){let W=I*a(ee),G=I*1.065*s(ee);return pe(D+W,L+N+W*H+G*_,B+G)}l(16,40,(ee,I,N,W)=>{let G=ft*ee,J=.233*I*(1+.029*s(3*G)+.016*a(5*G)),ce=.01+I*I*(.022+.019*s(2*G+.6)+.017*s(G*3));r.point(R(G,J,ce),W===16?13080658:15779444,(W%2?.92:1)*(.88+.06*s(11*G)+.13*I)*(1-.24*w(.8,.52,I)*w(.44,.52,I))),k[r.mark().vertex-1]=[.233*I-9,1.2*ee]});let P=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],C=0;l(P.length-1,36,(ee,I,N,W)=>{let[G,J]=P[W],ce=-ft*ee;!N&&W&&(C+=c(G-P[W-1][0],J-P[W-1][1]));let le=r.point(R(ce,G*(1+.027*s(3*ce)),J+.003*a(2*ce)),W===1||W===2?9913399:15251816,.89+.085*s(ce*19)+.08*a(ce*5)+.1*I);W>2&&(k[le]=[C-8.7,1.2*ee])});for(let ee of[-1,1])r.grid(7,2,(I,N)=>{let W=2.53+ee*N*.42;r.point(R(W,.117+.021*(I-.5)+.062*N,.061-.017*N+.009*s(5*N)),11227201,.9+.17*s(N*4))});let[F,V]=g,q=f(F,V)-.002,te=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];E(1,()=>{l(te.length-1,28,(ee,I,N,W)=>{let[G,J]=te[W],ce=-ft*ee;r.point(pe(F+G*a(ce),q+J,V+G*s(ce)),W>=11?9061660:W>=5&&W<=8?3431268:16773072,W<9?.96+.08*a(ce)+.04*s(ce):W<11?.7:.78+.16*a(ce))}),l(12,8,(ee,I)=>{let N=I*3.5-.18,W=-ee*ft,G=.034+.0075*a(W);r.point(pe(F+.0075*1.45*s(W),q+.058+G*a(N),V+.054+G*s(N)),16771013,.94+.08*a(W))})}),cx(r,b,f,k),jf(r,n),pm(r,n.kit,f,k),E(1,()=>lx(r,l,z[0],f(z[0],z[1])-.002,z[1]));let X=r.finish("Tea on the fishing bank"),Y=X.geometry.attributes.normal,re=new j,Z=new j;for(let[ee,I,N]of u)for(let W=0;W<=I;W++){let G=ee+W*(N+1),J=G+N;re.fromBufferAttribute(Y,G).add(Z.fromBufferAttribute(Y,J)).normalize(),Y.setXYZ(G,re.x,re.y,re.z),Y.setXYZ(J,re.x,re.y,re.z)}X.position.set(e.x,0,e.z),X.castShadow=!0;let oe=new Float32Array(X.geometry.attributes.position.count*2).fill(-1);k.forEach((ee,I)=>oe.set(ee,2*I)),X.geometry.setAttribute("blanket",new ye(oe,2));let $=X.material;o($);let Q=$.onBeforeCompile,ae=$.customProgramCacheKey.bind($),ne=(ee,I,N)=>`near_=max(near_,1.-smoothstep(0.,${N.toFixed(3)},length(vBankAt-vec2(${ee[0].toFixed(3)},${ee[1].toFixed(3)}))-${I.toFixed(3)}));`;return $.onBeforeCompile=(ee,I)=>{Q.call($,ee,I),ee.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),ee.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+rx+ix+ee.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*st.halfR).toFixed(3)},${(2*st.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*st.halfF).toFixed(3)},${(2*st.halfR).toFixed(3)}); float crease=${fl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Lr*1.6*Math.SQRT2).toFixed(4)},${(Lr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(fl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${ne(x,.205,.085)} ${ne(g,.05,.05)} ${ne(z,.1,.085)}
        { vec2 q=vBankAt-vec2(${v.map(N=>N.toFixed(3)).join(",")}); q=vec2((${a(S).toFixed(4)})*q.x+(${s(S).toFixed(4)})*q.y,(${a(S).toFixed(4)})*q.y-(${s(S).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${b[0].toFixed(3)},${b[1].toFixed(3)}); q=vec2((${a(Aa).toFixed(4)})*q.x+(${s(Aa).toFixed(4)})*q.y,(${a(Aa).toFixed(4)})*q.y-(${s(Aa).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},$.customProgramCacheKey=()=>ae()+"-blanket",X}var hm=(2*ro.half-2*ro.turn)*ro.down+2*ro.turn*.262,ix=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${ro.wide.toFixed(2)},${hm.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${hm.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${ro.wide.toFixed(2)}-m.x);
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
`,Aa=.62;function cx(e,[t,n],o,r){let{sin:s,cos:a}=Math,c=a(Aa),p=s(Aa),d=(u,l,m)=>{let x=t+u*c-m*p,g=n+u*p+m*c;return pe(x,o(t,n)+l,g)},h=(u,l)=>{let m=Math.abs(u);return[.08*u*(1-.03*m),l+.034*(1-m**1.7)-.004*m]},i=e.mark().vertex;e.grid(1,12,(u,l)=>{let[m,x]=h(2*u-1,.01);e.point(d(m,x,(l-.5)*.205),Math.abs(u-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*u-1)))});for(let u of[-1,1])e.grid(1,12,(l,m)=>{let[x,g]=h(u*(2*l-1),.01-.0032*m);e.point(d(x,g,u*.1025),5003312,.85)}),e.grid(1,12,(l,m)=>{let[x,g]=h(.94*u*(2*l-1),.0068-.0062*m);e.point(d(x,Math.max(8e-4,g-.012*m*(1-(2*l-1)**2)),u*.0985),15917757,1-.22*m)}),e.grid(1,1,(l,m)=>{let x=u*(.36+.3*l),[g,z]=h(x,.0106);e.point(d(g,z,u*(m-.5)*.12),14267754,1)});for(let u=i;u<e.mark().vertex;u++)r[u]=[-1,0];e.grid(5,1,(u,l)=>e.point(d(.01+(u-.5)*.007+.02*l*l,.014*(1-l)+.002,.1+.055*l),11026479,1.05-.2*l))}function lx(e,t,n,o,r){let{sin:s,cos:a}=Math,c=15785138,p=3693920,d=7619623,h=[[1e-4,.002,p],[.09,0,p],[.112,.006,p],[.117,.011,p],[.1235,.018,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,p],[.1035,.205,p],[.1005,.21,p],[.09,.217,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];t(h.length-1,32,(i,u,l,m)=>{let[x,g,z]=h[m],b=-i*ft;e.point(pe(n+x*a(b),o+g,r+x*s(b)),z,.97+.06*a(b)+.03*s(2*b))}),e.tube(pe(n,o+.228,r),pe(n,o+.256,r),.015,.019,d),e.blob(n,o+.261,r,.035,.015,.035,d),t(12,12,(i,u)=>{let l=i*ft,m=.052-.032*u+.006*u**12;e.point(pe(n-.091-.144*u+.69*m*s(l),o+.073+.13*u-.021*s(ft*u)+.73*m*s(l),r+m*a(l)),u>.95?p:c,.98+.04*s(l))}),e.tube(pe(n-.235,o+.203,r),pe(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(i,u)=>{let l=Math.PI*u,m=-ft*i,x=u>.33&&u<.67,g=x?.0155:.0055;e.point(pe(n+a(m)*g,o+.15+(.209+g*s(m))*s(l),r+(.132+g*s(m))*a(l)),x?d:p,.95+.12*s(m))});for(let i of[-1,1])e.tube(pe(n,o+.15,r+i*.131),pe(n,o+.15,r+i*.143),.0115,.0095,p,8,!1)}var{sin:Ot,cos:ao,PI:Ho,min:i0,max:pl,abs:ul}=Math,pn=Ho*2,ir=(e,t,n)=>new j(e,t,n),c0=(e,t,n)=>e+(t-e)*n,s0=3,dl=4,fx=5,xm=6,ml=7,hl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},cr=e=>{let t=e/hl.rim;return c0(.176,.214,t)+.064*Ot(Ho*i0(1,t**.8))**.9-.006};function ux(e){let t=[],n=(p,d)=>{let h=0;for(let i=1.2;i<2.2;i+=.1)h=pl(h,dn(p,d*i)*Ot(i));return d*h};for(let[p,d,h,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(p,d),p,d,.5*(to(p*9)-.5),h,i]);for(let[p,d]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([p,Do+.03,.2,1,d,6]);let{f:o,r,halfF:s,halfR:a}=st,c=.022;for(let[p,d,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(d===0?[o-s-c,r+p*a,1,.2,h,7]:d===1?[o+p*s,r-a-c,.2,1,h,7]:[o+p*s,r+a+c,.1,-1,h,6]);for(let[p,d]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*ao(p),e.creel.r+.205*Ot(p),ao(p),Ot(p),d,7]);return t}function dx(e,t=()=>e.creel.y){let n=aa(),o=e.log.pitch,r=ir(0,Ot(o),ao(o)),s=ir(0,ao(o),-Ot(o)),a=ir(0,e.log.axisY,0),c=(y,f,M)=>{let k=a.clone().addScaledVector(r,y).addScaledVector(s,M*ao(f));return k.x+=M*Ot(f),[k.x,k.y,k.z]},p=e.creel,d=ir(ao(p.yaw),Math.tan(p.tiltF),Ot(p.yaw)).normalize(),h=ir(-Ot(p.yaw),Math.tan(p.tiltR),ao(p.yaw)).normalize(),i=h.clone().cross(d).normalize(),u=d.clone().cross(i).normalize(),l=u.clone().cross(i),m=(y,f,M)=>{let k=ir(p.f,p.y,p.r).addScaledVector(u,f*ao(y)).addScaledVector(i,M).addScaledVector(l,f*Ot(y));return[k.x,k.y,k.z]},x=Math.atan2(-l.x*.85-l.z*-.3,-u.x*.85-u.z*-.3),g=y=>{im(n,c,y),y&&(cm(n,[.265,-.61],t),lm(n,ux(e),t)),fm(n,e,y);let{rim:f,stakes:M,rows:k}=hl;n.id=0,n.net(y?6:3,y?28:12,(T,A)=>{let D=c0(.004,f,A);n.put(m(-T*pn,cr(D)-.0085,D),T,A,y?fx:s0+.5)});let E=T=>f+.01+hl.lid*(1-(T/.222)**2);if(!y)n.net(3,12,(T,A)=>{let D=.226*(1-A);n.put(m(-T*pn,D,E(D)),T,A,s0+.5)});else{let T=(f-.016)/k,A=2,D=2,B=(_,R,P,C,F,V)=>{n.id=_,n.net(A,C,(q,te)=>{let X=q*pn,Y=ao(Ho*(M*q+_)),re=(te-.5)*Ho,[Z,oe,$,Q]=P,ae=V*Y;n.put(m(-X,Z(oe)+($?ae+.0052*ao(re):F*Ot(re)*.5),oe+($?Ot(re)*F*.56:0)+($?0:ae+.005*ao(re))),q*Z(oe)*pn,te,s0+.49*(.5+.5*Y))})};for(let _=0;_<k;_++)B(_,0,[cr,.01+T*(_+.5),1,0],M*D,T,.0042);for(let _=0;_<M;_++){let R=-_/M*pn;n.id=_,n.cord(Array.from({length:6},(P,C)=>{let F=.004+(f-.004)*C/5;return m(R,cr(F),F)}),.004,dl,4)}for(let[_,R,P,C]of[[cr(f)-.001,f+.001,.0068,15],[.224,f+.014,.0056,14]])for(let F=0;F<3;F++)n.id=40+F,n.cord(Array.from({length:57},(V,q)=>{let te=q/56*pn,X=te*C+F*pn/3;return m(-te,_+P*.72*ao(X),R+P*.72*Ot(X))}),P*.78,dl,3);for(let _=0;_<12;_++){let R=.216-_*.0172;n.id=60+_,n.net(2,M*D,(P,C)=>{let F=P*pn,V=ao(Ho*(M*P+_)),q=(C-.5)*Ho,te=pl(.002,R+Ot(q)*.0098);n.put(m(F,te,E(R)+.0034*V*i0(1,R/.06)+.0046*ao(q)+(R-te)*.3),P*R*pn,C,s0+.49*(.5+.5*V))})}for(let _=0;_<2;_++)n.id=80+_,n.cord(Array.from({length:33},(R,P)=>{let C=P/32,F=.01+.056*Ot(Ho*C)**.62,V=(C-.5)*.17,q=C*26+_*Ho,te=x+Ho/2,X=.0052*ao(q),Y=E(ul(V))-.008+F+.0052*Ot(q);return m(te+Math.atan2(X,V),Math.hypot(V,X),Y)}),.0052,dl,5);let L=(_,R,P,C)=>{n.id=C;let F=_.length-1,V=0,q=_.map(te=>ir(...te));n.net(F,5,(te,X,Y,re)=>{let Z=q[i0(F,re+1)].clone().sub(q[pl(0,re-1)]).normalize(),oe=ir(p.f,p.y+.2,p.r),$=q[re].clone().sub(oe);$.addScaledVector(Z,-$.dot(Z)).normalize();let Q=Z.clone().cross($);!Y&&re&&(V+=q[re].distanceTo(q[re-1]));let[ae,ne]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][Y],ee=q[re].clone().addScaledVector(Q,ae*R).addScaledVector($,ne);n.put([ee.x,ee.y,ee.z],V,ae,P)})},H=[];for(let _=0;_<=26;_++){let R=c0(-.222,.222,_/26);H.push(m(R<0?x+Ho:x,ul(R),E(ul(R))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let R=f-_;H.push(m(x,cr(i0(R,f))+(_<.005?.015:.0118)+(_>.11?.003:0),R))}L(H,.0135,xm,0);{let _=f-.063,R=cr(_)+.015,P=.0205/R,C=[[-P,-.0125],[P,-.0125],[P,.0125],[-P,.0125],[-P,-.0125]];n.id=0,n.cord(C.map(([F,V])=>m(x+F,R,_+V)),.0021,ml,6),n.cord([[-P*.1,.0125],[0,0],[P*.05,-.014]].map(([F,V])=>m(x+F,R+.0022,_+V)),.0014,ml,5)}L(Array.from({length:41},(_,R)=>{let P=R/40,C=x+c0(-1.62,1.5,P),F=f-.017-.225*Ot(Ho*P)**.75-.018*P;return m(C,cr(F)+.011+.006*Ot(Ho*P),F)}),.0125,xm,1);for(let[_,R]of[[x-1.62,f-.017],[x+1.5,f-.035]])n.id=1,n.cord(Array.from({length:17},(P,C)=>{let F=C/16*pn;return m(_+ao(F)*.0165/.22,cr(R)+.0125,R+Ot(F)*.0165)}),.0023,ml,6)}};g(!0);let z=n.index.length;g(!1);let b=n.mesh("","",null,"","").geometry,w=b.attributes.made,v=b.attributes.normal;for(let y=0;y<w.count;y++)w.getZ(y)>=ws&&v.setXYZ(y,.46,.8,.39);let S=b.index.array;return{geometry:b,near:new ye(S.slice(0,z),1),far:new ye(S.slice(z),1)}}var mx=` if (made.z > ${rl-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function gm(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:c}=dx(t,o),p=new bt({side:Ke,fog:!0});s.setIndex(a),p.name="log-and-creel",n(p);let d=p.onBeforeCompile,h=p.customProgramCacheKey.bind(p);p.onBeforeCompile=(u,l)=>{d.call(p,u,l),u.uniforms.uTuftTime=r,u.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+mx+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),u.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+px+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},p.customProgramCacheKey=()=>h()+"|log-and-creel";let i=new Re(s,p);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:a,far:c,on:"near"},i}var px=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${um}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var hx=e=>.8*Math.min(1,5/Math.max(e,.1)),Xe={x:42.45,z:-12.6},hn={x0:Xe.x-4.5,x1:Xe.x+9.5,z0:Xe.z-12,z1:Xe.z+12},l0=qo.log.len/2,Jt={f:.42,r:.32,w:.28},La={f:2.6,r:.15,w:.45},Es=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,vx=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Xe.x.toFixed(3)}, ${Xe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-l0).toFixed(3)}), vec2(0.0, ${l0.toFixed(3)})) - ${(qo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Es(Mn.creel)}), dKit = length(q - ${Es(Mn.kit)});
  float dPath = stationSeg(q, vec2(${Jt.f}, 0.0), vec2(${La.f}, ${La.r})) - ${La.w};
  vec2 rug = abs(q - ${Es(st)}) - vec2(${st.halfF}, ${st.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Jt.f}, ${-Jt.r}), vec2(${Jt.f}, ${Jt.r})) - ${Jt.w},
              min(dRug,min(dCreel - ${(qo.creel.w/2+.02).toFixed(3)}, dKit - ${(qo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Dr=(e,t,n,o,r,s)=>{let a=r-n,c=s-o,p=Math.max(0,Math.min(1,((e-n)*a+(t-o)*c)/(a*a+c*c)));return Math.hypot(e-n-a*p,t-o-c*p)};function f0(e,t){let n=e-Xe.x,o=t-Xe.z,r=Dr(n,o,0,-l0,0,l0)-qo.log.r-.04,s=Math.hypot(n-Mn.creel.f,o-Mn.creel.r),a=Math.hypot(n-Mn.kit.f,o-Mn.kit.r),c=Math.max(Math.abs(n-st.f)-st.halfF,Math.abs(o-st.r)-st.halfR),p=Dr(n,o,Jt.f,-Jt.r,Jt.f,Jt.r)-Jt.w;return{things:Math.min(r,s-qo.creel.w/2-.02,c),feet:p,edge:Math.min(r-.75,Dr(n,o,Jt.f,0,La.f,La.r)-La.w,s-.6,a-.8,c-.28,Dr(n,o,-2.55,.32,-.08,.58)-.24)}}function xx(e,t){let n=Dr(e,t,Jt.f,-Jt.r,Jt.f,Jt.r)-Jt.w,o=Dr(e,t,-.21,.55,2.3,-.09)-.18,r=Dr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var gx="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",ym="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",wm="// STATION_ROOT_SCALE";function bm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,y,f)=>new j(Xe.x+S,y,Xe.z+f),s=[],c=Math.ceil((hn.x1-hn.x0)/.5),p=Math.ceil((hn.z1-hn.z0)/.5),d=Array.from({length:c*p},()=>[]),h=(S,y)=>[Math.floor((S-hn.x0)/.5),Math.floor((y-hn.z0)/.5)];function i(S){let y=S.geometry.attributes.position,f=S.geometry.index;if(!y)return;S.updateWorldMatrix(!0,!1);let M=[new j,new j,new j],k=f?f.count:y.count;for(let E=0;E<k;E+=3){for(let C=0;C<3;C++)M[C].fromBufferAttribute(y,f?f.getX(E+C):E+C).applyMatrix4(S.matrixWorld);let T=Math.min(M[0].x,M[1].x,M[2].x),A=Math.max(M[0].x,M[1].x,M[2].x),D=Math.min(M[0].z,M[1].z,M[2].z),B=Math.max(M[0].z,M[1].z,M[2].z);if(A<hn.x0||T>hn.x1||B<hn.z0||D>hn.z1)continue;let L=s.length;s.push(M.map(C=>[C.x,C.y,C.z]));let[H,_]=h(T,D),[R,P]=h(A,B);for(let C=Math.max(0,H);C<=Math.min(c-1,R);C++)for(let F=Math.max(0,_);F<=Math.min(p-1,P);F++)d[F*c+C].push(L)}}function u(S,y,f=!1){let[M,k]=h(S,y);if(M<0||k<0||M>=c||k>=p)return f?n:null;let E=-1/0,T=1/0,A=n;for(let D of d[k*c+M]){let[B,L,H]=s[D],_=(L[2]-H[2])*(B[0]-H[0])+(H[0]-L[0])*(B[2]-H[2]);if(Math.abs(_)>1e-12){let R=((L[2]-H[2])*(S-H[0])+(H[0]-L[0])*(y-H[2]))/_,P=((H[2]-B[2])*(S-H[0])+(B[0]-H[0])*(y-H[2]))/_,C=1-R-P;R>=-1e-6&&P>=-1e-6&&C>=-1e-6&&(E=Math.max(E,R*B[1]+P*L[1]+C*H[1]))}if(f)for(let R of s[D]){let P=(R[0]-S)**2+(R[2]-y)**2;P<T&&(T=P,A=R[1])}}return E>-1/0?E:f?A:null}let l=(S,y)=>u(S,y,!0),m=(S,y=16777215)=>{let f=new bt({map:S,color:y,side:Ke,fog:!0});return t(f),f},x=(S,y)=>{let f=[],M=[],k=[],E=[],T=new j,A=new oa;for(let H of y)H.updateMatrixWorld(!0),H.traverse(_=>{if(!_.isMesh)return;let{position:R,normal:P,color:C}=_.geometry.attributes,F=f.length/3,V=_.material.color;A.getNormalMatrix(_.matrixWorld);for(let q=0;q<R.count;q++)f.push(...T.fromBufferAttribute(R,q).applyMatrix4(_.matrixWorld)),M.push(...T.fromBufferAttribute(P,q).applyMatrix3(A).normalize()),k.push(V.r*(C?C.getX(q):1),V.g*(C?C.getY(q):1),V.b*(C?C.getZ(q):1));for(let q of _.geometry.index.array)E.push(F+q);_.geometry.dispose()});let D=new Ve;D.setIndex(E),D.setAttribute("position",new Ge(f,3)),D.setAttribute("normal",new Ge(M,3)),D.setAttribute("color",new Ge(k,3));let B=m(null);B.vertexColors=!0;let L=new Re(D,B);return L.name=S,L},g=new Oo;g.name="fishing_station";async function z(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let S=$f((_,R)=>l(Xe.x+_,Xe.z+R),n);g.add(v.seat=gm(Xe,S,t,(_,R)=>l(Xe.x+_,Xe.z+R),o));let y=Yf(v.finish);y.draw((_,R)=>{let P=S.rod.at(_);return R.set(Xe.x+P.f,P.y,Xe.z+P.r)});let f=[[.1,.03],...Kf.map(_=>[_,Xf(_)+.004])].map(([_,R])=>{let P=S.rod.at(_);return r(P.f,P.y-R,P.r)}),M=new vf(new Ve().setFromPoints([...f,...S.line.pts.map(_=>r(_.f,_.y,_.r))]),new hf({color:15920868,transparent:!0,opacity:.8,fog:!0})),k=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),E=new j;M.onBeforeRender=(_,R,P)=>{M.material.opacity=hx(E.setFromMatrixPosition(P.matrixWorld).distanceTo(k))};let T=new Re(Uf(12),new bt({color:16777215})),A=S.line.pts[1];T.scale.setScalar(zc),T.position.copy(r(A.f,A.y-Vf*zc,A.r));let D=y.group.children[0];y.group.remove(D);let B=x("rod_fittings",[y.group,T]);for(let _ of[D,B])_.castShadow=!0;D.frustumCulled=!0,g.add(D,B,M),v.resting=[D,B,M];let L=[],H=[];for(let _ of s){let R=_.map(P=>xx(P[0]-Xe.x,P[2]-Xe.z));if(!(Math.max(...R)<.01&&!_.some(P=>Math.abs(P[0]-Xe.x)<2.2&&Math.abs(P[2]-Xe.z)<2.1)))for(let P=0;P<3;P++)L.push(_[P][0],_[P][1]+.012,_[P][2]),H.push(R[P])}if(L.length){let _=new Ve;_.setAttribute("position",new Ge(L,3)),_.setAttribute("aWorn",new Ge(H,1)),_.computeVertexNormals();let R=new bt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(R);let P=R.onBeforeCompile,C=R.customProgramCacheKey.bind(R);R.onBeforeCompile=(V,q)=>{P.call(R,V,q),V.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),V.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+V.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Xe.x},${Xe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Es(st)}) - vec2(${st.halfF},${st.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Es(Mn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},R.customProgramCacheKey=()=>C()+"|worn";let F=new Re(_,R);F.renderOrder=1,g.add(F)}return v.picnic=vm(Xe,l,S,t),g.add(v.picnic),e.add(g),v.picnic.updateWorldMatrix(!0,!1),v.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-l(Xe.x,Xe.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),S}function b(S,y=()=>null){let f=0,M=(E,T)=>{if(!E||E.userData.station)return;E.userData.station=!0;let A=E.onBeforeCompile,D=E.customProgramCacheKey.bind(E);E.onBeforeCompile=(B,L)=>{A.call(E,B,L);for(let[H,_]of T){if(!B.vertexShader.includes(H)){console.warn("station: meadow anchor missing in",E.name||E.type,H);continue}B.vertexShader=B.vertexShader.replace(H,H+_)}B.vertexShader=vx+B.vertexShader,T[0][0]===wm&&B.fragmentShader?.includes("vEntryRest")&&(B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Xe.x}, ${Xe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},E.customProgramCacheKey=()=>D()+"|station",E.needsUpdate=!0,f++},k=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return S.traverse(E=>{if(!E.isMesh)return;let T=E.material?.name||"";if(/blade/i.test(T))for(let A of[E.material,y(E.material)])M(A,[[wm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[gx," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(T)&&(M(E.material,[[ym,k]]),M(E.customDepthMaterial,[[ym,k]]))}),f}let v={finish:{material:S=>new bt({...S,fog:!0}),light:t},sampleGround:i,build:z,clearMeadow:b,ground:l,turfAt:u,group:g,layout:null,resting:[],SEAT:Xe,footprint:{...Xe,rug:st,creel:Mn.creel}};return v}var Sm=`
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
`;var{sin:Mm,cos:vl,tan:yx,abs:wx,min:u0,max:bx}=Math,gt=(e,t,n)=>new j(e,t,n),Da=.3176,d0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Em=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Hn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},lr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},It={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Bn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Sx=90,Mx=or;function zm(e=gt(1,1,1),t=!1,n=()=>It.foot){let{piece:o,bolt:r,mesh:s}=ca(e,t,Sx),a=gt(1,0,0),c=gt(0,vl(Da),-Mm(Da));d0.forEach((i,u)=>o(1+u,gt(-i.l+.004*u,i.y,i.z),gt(i.l-.003*u,i.y,i.z),gt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(l,m,x,g)=>{let z=g>.3?u<2:g<-.3?u>0:!1,b=(m+i.t)/(2*i.t);return(z?1-.72*u0(1,b*1.8):1)*(m>0?.72:1)}})),Em.forEach((i,u)=>o(4+u,gt(-i.l,i.y,i.z),gt(i.l,i.y,i.z),c,i.w,i.t,{r:.014,rows:u?26:46,dark:(l,m,x,g)=>g<-.3&&u<2?.62:g>.3&&u>0?.8:1}));for(let i of[-1,1]){let u=yx(Da),l=m=>gt(i*Hn.x,m,Hn.z0-u*1.013*m);o(i>0?7:8,l(Hn.y[0]),l(Hn.y[1]),a,Hn.w,Hn.t,{rows:14,r:.013,dark:(m,x,g,z,b)=>((Hn.y[0]+Hn.y[1])/2+g*vl(Da)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(i>0?9:10,gt(i*lr.x,lr.y,lr.z[0]),gt(i*lr.x,lr.y,lr.z[1]),a,lr.w,lr.t,{rows:8,dark:()=>.62}),It.z.forEach(([m,x],g)=>{let z=S=>gt(i*It.x,S,m+x*(It.from-S)),b=()=>{let S=It.foot;for(let y=0;y<4;y++)S=bx(It.foot-.6,u0(It.foot,n(i*It.x,m+x*(It.from-S))-.05));return S},w=b(),v=z(It.top).distanceTo(z(w))/2;o(11+g*2+(i>0?0:1),z(It.top),z(w),a,It.w,It.t,{rows:8,r:.013,dark:(S,y,f)=>.66+.34*u0(1,(f+v)/.1)})}),o(i>0?15:16,gt(i*Bn.x,Bn.y,Bn.z[0]),gt(i*Bn.x,Bn.y,Bn.z[1]),a,Bn.w,Bn.t,{rows:7,r:.01,caps:[0,0],dark:(m,x,g)=>.7+.3*u0(1,(.2875-wx(g)-.055)/.05)})}let p=0,d=gt(0,Mm(Da),vl(Da));for(let i of[-1,1]){for(let[u,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of l)r(gt(i*(.872+.006*Mx(p)),d0[u].y+d0[u].t-4e-4,d0[u].z+m),gt(0,1,0),p++);Em.forEach((u,l)=>{for(let m of l<2?[-.055,.055]:[0])r(gt(i*Hn.x,u.y,u.z).addScaledVector(c,m).addScaledVector(d,u.t-4e-4),d,p++)});for(let u of[-.288])for(let[l,m]of It.z)r(gt(i*(It.x+It.w-4e-4),u,l+m*(It.from-u)),gt(i,0,0),p++);for(let u of[-.119,.426])r(gt(i*(It.x+It.w-4e-4),Bn.y,u),gt(i,0,0),p++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new et(gt(-1.081,-.841,-.567),gt(1.08,.839,.564)).applyMatrix4(new Ae().makeScale(1/e.x,1/e.y,1/e.z)),h}var km=la+`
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
`;function Tm(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+km+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Hr,sin:Ha,cos:_m,pow:Rm,max:zs}=Math;function Am(e){let t=0;for(let n=0;n<e.count;n++){if(Hr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=lt.x[o<0?0:1],a=lt.z[r<0?0:1];Hr(o-s)>.17||Hr(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Lm(e,t,n){let a=[],c=[],p=[];function d(m,x,g,z,b){let w=m*e*.5,v=x*n*.5,S=Hr(w),y=Hr(v),f=.082,M=zs(0,S-e*.5+f),k=zs(0,y-n*.5+f),E=1-f/zs(f,Math.sqrt(M*M+k*k)),T=Math.exp(-10*(w-.034)*(w-.034)),A=Rm(zs(0,x),6),D=(V,q)=>zs(0,1-Hr(w-V)/q),B=A*(.023*D(-.49,.094)+.012*D(-.254,.042)+.027*D(.49,.061)+.009*D(.394,.092)),L=.0029*Ha(17*w+7*v)+.002*Ha(4*w-22*v+.7),H=Rm(Hr(m),6),_=t*.5-z+L-.007*T-.003*A-B*b,R=.0023*_m(32*w+3*v)+.003*Ha(12*w+7*v),P=w-m*(g+M*E)-m*H*(.006+.008*_m(14*v)+.002*Ha(19*v+_*74)),C=v-x*(g+k*E)-A*(.006+.01*T+R+B*b*.69);a.push(P,_,C);let F=(.94+.027*Ha(16*w+3*x)+.034*Ha(3*w-8*v)+T*.106)*(1-.27*B/.024)*(1+.092*b);return c.push(.52*F,.437*F,.32*F),a.length/3-1}for(let m=0;m<=16;m++)for(let x=0;x<=36;x++){let g=d(2*x/36-1,2*m/16-1,.034,0,0);!x||!m||(x===1&&m===1||x===36&&m===16?p.push(g-37-1,g-1,g,g-37-1,g,g-37):p.push(g-37-1,g-1,g-37,g-37,g-1,g))}let h=[];for(let m=0;m<36;m++)h.push(m);for(let m=0;m<16;m++)h.push(m*37+36);for(let m=36;m>0;m--)h.push(592+m);for(let m=16;m>0;m--)h.push(m*37);let i=h;for(let[m,x,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let z=h.map(b=>d(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,m,x,g));for(let b=0;b<z.length;b++){let w=(b+1)%z.length;p.push(i[b],i[w],z[b],i[w],z[w],z[b])}i=z}let u=d(0,0,0,t,0);for(let m=0;m<i.length;m++)p.push(i[m],i[(m+1)%i.length],u);let l=new Ve;return l.setAttribute("position",new Ge(a,3)),l.setAttribute("color",new Ge(c,3)),l.setIndex(p),l.computeVertexNormals(),l}function Dm(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Io(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Hm=`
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
}`;var Ex=`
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
}`,zx=`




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
}`;function m0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(c.uniforms.uTimber=er(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+fa+tr+Hm+zx+Ex+`varying vec3 vPlank;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),a&&(c.uniforms.uGardenBrush=Io()),s&&(c.uniforms.uSillFlowerDetail={value:s},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),c.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+c.fragmentShader),c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),c.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+c.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),c.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+c.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var kx=`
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
`;function Bm(e,t,n,o){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||Xu(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=kx+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var Ba=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Br=16,Uo={rect:{value:Array.from({length:Br},()=>new wt(0,0,-1,-1))},no:{value:new Float32Array(Br)},span:{value:Array.from({length:4},()=>new He(0,0))},kind:{value:new Float32Array(Br)},n:0},ks=[];function Pm(e,t=!1,n=-3.52,o=1.47){if(Uo.n>=Br)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Uo.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ks.push(a),ks.sort((c,p)=>c.wall-p.wall||c.no-p.no),ks.forEach((c,p)=>{Uo.rect.value[p].fromArray(c.rect),Uo.kind.value[p]=c.kind,Uo.no.value[p]=c.no}),Uo.span.value.forEach((c,p)=>c.set(ks.filter(d=>d.wall<p).length,ks.filter(d=>d.wall<=p).length))}var Cm=`uniform vec4 uHwOpen[${Br}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Br}], uHwOpenKind[${Br}];
`,Wm=`{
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
}`,Fm=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Nm=`{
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
}`,Om=`{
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
}`;var Im=bo.has("house");function qm(e,t,n,o,r,s,a=!1){let c=p=>new t.Color(...p.map(d=>d/255)).convertSRGBToLinear();e.onBeforeCompile=p=>{Object.assign(p.uniforms,{uTrowelTile:us.tile,uTrowelOn:us.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:c(a?[103,106,98]:Im?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(a?[43,47,43]:Im?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),p.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),p.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Ba+(a?"":Qf)+r+p.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Om+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Gm=`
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
`;var p0=4,h0=[128,64],Tx=.68,{min:Ts,max:xl}=Math;function _x(){let[e,t]=h0,n=e*p0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<p0;a++){let c=new Float32Array(e*t),p=new Float32Array(e*t),d=26,h=Array.from({length:d},(i,u)=>{let l=(u+.5)/d-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((i,u)=>i.order-u.order);for(let i of h)for(let u=0;u<t;u++){let l=(u+.5)/t,m=l/i.h;if(m>=1)break;let x=(i.x+i.lean*m*m)*e,g=i.w*e*(1-m**2.2)*(.7+.3*Ts(1,m*4)),z=Ts(1,xl(0,(.06+.84*m)*(.72+.5*i.g)*(.35+.65*i.h/.9)));for(let b=xl(0,Math.floor(x-g-1));b<=Ts(e-1,Math.ceil(x+g+1));b++){let w=Ts(1,xl(0,g+.5-Math.abs(b+.5-x)))*Ts(1,.15+5*m),v=u*e+b;c[v]=c[v]*(1-w)+z*w,p[v]+=(1-p[v])*w}}for(let i=0;i<t;i++)for(let u=0;u<e;u++){let l=(i*n+a*e+u)*2;o[l]=Math.round(255*c[i*e+u]),o[l+1]=Math.round(255*p[i*e+u])}}return o}var gl=null;function $m(){if(gl)return gl;let e=new Qn(_x(),h0[0]*p0,h0[1],rf,wi);return e.wrapS=e.wrapT=gi,e.magFilter=sn,e.minFilter=yi,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",gl={value:e}}var yl=.37,Vm=.145,Um=.56,wl=2,jm=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${Vm.toFixed(3)}/rate,${(yl*wl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(h0[0]/Um).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${wl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/wl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/yl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${yl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${Vm.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${Um.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/p0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Tx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,Km=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var Mo={half:55,near:200,far:700},Xm={tan:.012,max:.5},v0=e=>e.toFixed(4),_s="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Zm=`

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
 float shK=4096./uShSize.x,texM=${v0(2*Mo.half)}/uShSize.x,rFar=${v0(Xm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${v0(Mo.far-Mo.near)}*${v0(Xm.tan)}/texM;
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
`,uo=nr+ki+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Zm}vec3 sceneShadeTint(float lit){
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
`,Rx=`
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
`,Ax=`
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
`,Ym="vec3(.97815,0.,.20791)",Rs=`
#ifdef SHADE_AT_POINTS
${nr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Zm}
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
`;function Eo(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:c=!1,bark:p=!1,soft:d=!1,stiff:h=!1,skim:i=!1,trim:u=!1,returns:l=!1,leafy:m=!1,low:x=!1,houseCentre:g=null,bank:z=null,ground:b=null,sward:w=!1,breeze:v=null}={}){let S=!!e.userData.glints,y=e.onBeforeCompile,f=e.customProgramCacheKey.bind(e);e.onBeforeCompile=M=>{y(M),(s||p||u)&&(M.uniforms.uGardenBrush=Io()),c&&(M.uniforms.uLimeTile=sa.lime),M.vertexShader=M.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(M.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),u&&(M.uniforms.uHouseCentre={value:g},M.uniforms.uTimber=er()),s&&b&&Object.assign(M.uniforms,b.uniforms),w&&=!!(s&&b&&z&&v),w&&(M.uniforms.uSward=$m(),M.uniforms.uGustDir=v.gust,M.uniforms.uWindMean=v.spd),s&&b&&z&&Object.assign(M.uniforms,{uSea:z.level,uBankTime:z.time});let k=i&&z;k&&Object.assign(M.uniforms,{uSkimSea:z.level,uSkimTime:z.time});let E=s&&b&&!r;M.vertexShader=(w?Km:"")+(E?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+_s+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+M.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${w?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${E?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||i)&&(M.vertexShader=`uniform vec3 uSceneSun;
`+M.vertexShader),p&&(M.vertexShader=`varying vec3 vWoodRest;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),M.fragmentShader=`varying vec3 vWoodRest;
`+Rx+Ax+gd+M.fragmentShader,M.uniforms.uBarkTile=fs.tile,M.uniforms.uBarkOn=fs.on);let T=s&&b?`uniform mat4 uShMatrix;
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
`:"",A=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",D=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${p?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||p||m||S?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&b?"apronShadow(vSceneGround)":i?"timberShadow()":p||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${w?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&b?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&b&&z?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${p?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Ym})*sign(dot(sceneKey,${Ym}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${x?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${x?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&b?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${l?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
   ${u?`{ vec3 tn=normalize(vSceneNormal);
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
   ${c?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${bo.has("house")?Fm:""}

    ${Nm}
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
   ${k?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,B=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";M.fragmentShader=(w?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(u?tr+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ai+Ba+Ti+Df:"")+`
`+uo+(s&&b?En:"")+(s&&b&&z?qf:"")+(w?jm:"")+(k?Gm:"")+T+A+M.fragmentShader.replace(B,D+B)},e.customProgramCacheKey=()=>f()+"-scene-light-v713b-"+(c?"hw-":"")+(h?"stiff-":"")+(i?"skim-":"")+(m?"leafy-":"")+(x?"low-":"")+(S?"glints-":"")+(w?"sward-":"")+(l?"returns-":"")+[r,s,a,c,p,d,u,!!b,!!(s&&b&&z)].join("-"),e.needsUpdate=!0}function Qm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var x0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Jm=uo.slice(uo.indexOf("vec3 sceneTurfTint("),uo.indexOf("float sceneFacing("));function e2(e,t,n,o,r){let s=[],a=[],c=[],p=[],d=[-1,1],h=2477,i=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function u(l,m){let x=Ff(l,m),g=cu(l,m);if(x>.46||i()+.92*x>1.13*g-.28||ua(l,m,n,o)<.63)return;let z=e(l-.18,m)-e(l+.18,m),b=e(l,m-.18)-e(l,m+.18),w=Math.atan2(b,z),v=w+.8*(i()-.5),S=Math.cos(w),y=Math.sin(w),f=.62+.25*g+.36*i(),M=new Oe(6260064),k=new Oe(13752944).lerp(new Oe(10009956),i());for(let E=0;E<4;E++){let T=v+(E-1.5)*.69+.46*(i()-.5),A=Math.cos(T),D=Math.sin(T),B=(i()-.5)*.11,L=.34+.16*i(),H=l-S*L-y*B,_=m-y*L+S*B,R=e(H,_),P=R-.017;if(!(R>.062))continue;let C=f*(.094+.097*i()),F=f*(.154+.184*i()),V=f*(.0042+.0034*i()),q=(.95+.2*i())*C,te=Math.min(.57,Math.sqrt(2.2*q)),X=k.clone().multiplyScalar(.85+.32*i()),Y=M.clone().lerp(X,.26),re=M.clone().lerp(X,.61),Z=s.length/3,oe=E%2?.6:-.6,$=(Q,ae,ne,ee,I)=>{let N=ne+oe*Q*(1-I)*.28;s.push(H+A*Q-D*N,P+ae+oe*ne,_+D*Q+A*N);let W=ne<0?.89:1.06;a.push(ee.r*W,ee.g*W,ee.b),c.push(H,P,_,I*te)};for(let Q of d)$(0,0,Q*V*.12,M,0);for(let Q of d)$(.23*F,.41*C,Q*V*.89,Y,.33);for(let Q of d)$(.56*F,.755*C,Q*V*.53,re,.66);$(F,q,0,X,1);for(let Q=Z;Q<Z+4;Q+=2)p.push(Q,Q+2,Q+1,Q+1,Q+2,Q+3);p.push(Z+4,Z+6,Z+5)}}if(r){let{N:l,x0:m,z0:x,cw:g,ch:z,h:b}=r,w=.0225;for(let v=0;v<l-1;v++)for(let S=0;S<l-1;S++){let y=S+l*v,f=b[y],M=b[y+1],k=b[y+l],E=m+(S+.5)*g,T=x+(v+.5)*z;f<w!=M<w&&u(E+g*(w-f)/(M-f),T),f<w!=k<w&&u(E,T+z*(w-f)/(k-f))}}return As(s,a,c,p,t,"path_grass")}function As(e,t,n,o,r,s,a=null){let c=new Ve;c.setAttribute("position",new Ge(e,3)),c.setAttribute("color",new Ge(t,3)),c.setAttribute("baseAndT",new Ge(n,4)),c.setIndex(o);let p=new Float32Array(e.length);for(let i=1;i<p.length;i+=3)p[i]=1;c.setAttribute("normal",new ye(p,3));let d=new bt({side:Ke,vertexColors:!0});d.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",d.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(i.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),i.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new Re(c,d);return h.name=s,h}var{sin:Pn,cos:Pr,PI:n2,hypot:Lx,sqrt:Dx}=Math,bl=2*n2,t2=[9,17],o2=[6,18],Hx=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function Bx([e,t,n,o]){let r=e?ru:nu,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],c=r[s+1],p=Lx(c[0]-a[0],c[1]-a[1])||1,d=n*(Jf(t*18,e)*.92+.2+o);return[a[0]-(c[1]-a[1])/p*d,a[1]+(c[0]-a[0])/p*d]}var Sl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function r2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let m=Math.imul(r^r>>>15,1|r);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},a=[],c=[],p=[],d=[],h=(m,x,g,z,b,w)=>(a.push(m,x,g),c.push(...z),p.push(...b,w),a.length/3-1),i=0,u=0;for(let m of Hx){let[x,g]=Bx(m),z=m[4],b=Math.round(z*z*(o?520:1050));for(let w=0;w<b;w++){let v=Dx((w+.5)/b),S=w*2.39996+.5*s(),y=1+.22*Pn(3*S+x)+.12*Pn(5*S+g),f=x+z*v*y*Pr(S)*1.2,M=g+z*v*y*Pn(S),k=e(f,M);if(k==null||k<.1||n(f,M,.06))continue;let E=v<.8&&s()<.035,T=(E?.12:.02+.058*(1-v*v))*(.8+.4*s()),A=[f,k,M],D=s()*bl,B=.86+.28*s(),L=s()<.1?1:0,H=.035*Pr(D),_=.035*Pn(D),R=f+H,P=k+T,C=M+_,F=h(f-.0022*Pn(D),k-.01,M+.0022*Pr(D),[.05,.11,.035],A,0),V=h(f+.0022*Pn(D),k-.01,M-.0022*Pr(D),[.05,.11,.035],A,0),q=h(R,P,C,[.17,.3,.09],A,.5);if(d.push(F,V,q),E){u++;let oe=.0125,$=3,Q=7,ae=a.length/3;for(let ne=0;ne<=$;ne++)for(let ee=0;ee<Q;ee++){let I=ne/$*n2*.92,N=ee/Q*bl+ne*.45,W=oe*Pn(I+.06)*(1+.2*((ee+ne)%2)),G=ne/$;h(R+W*Pr(N),P+oe*(1-Pr(I))-.004,C+W*Pn(N),[.52+.28*G,.42+.32*G,.36+.26*G],A,.5)}for(let ne=0;ne<$;ne++)for(let ee=0;ee<Q;ee++){let I=ae+ne*Q+ee,N=ae+ne*Q+(ee+1)%Q;d.push(I,N,I+Q,N,N+Q,I+Q)}continue}i++;let te=(.036+.017*s())*(1-.18*v),X=.1+.22*s(),Y=[.145*B,.265*B,.052*B],re=[(.262+.07*L)*B,.425*B,(.09-.02*L)*B],Z=[.42*B,.54*B,.22*B];for(let oe=0;oe<3;oe++){let $=D+oe/3*bl+.12*(s()-.5),Q=Pr($),ae=Pn($),ne=(N,W,G,J)=>h(R+te*(Q*W-ae*N),P+te*G,C+te*(ae*W+Q*N),J,A,.5),ee=a.length/3,I=ne(0,.52,X*.52-.1,Z);for(let[N,W]of Sl)ne(N,W,X*W+.22*Math.abs(N)-.16*W*W,W<.05?Y:re);for(let N=0;N<Sl.length;N++)d.push(I,ee+1+N,ee+1+(N+1)%Sl.length)}}}let l=As(a,c,p,d,t,"path_clover",o?o2:t2);return l.userData.within=(o?o2:t2)[1],l.userData.leaves=i,l.userData.heads=u,l}var ur={x:-7.86,z:-19.78,half:[.622,2.778]};function Px(e,t){let n=e-ur.x,o=t-ur.z;return Math.hypot(w0(0,dr(.849*n+.529*o)-ur.half[0]),w0(0,dr(.529*n-.849*o)-ur.half[1]))}function Cx(e,t,n){let o=Px(e,t),r=Wn(1,w0(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of au)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Wn(1,o/.45))}var{min:Wn,max:w0,abs:dr,sin:fr,cos:Cn,sqrt:Ls,PI:g0}=Math,Wx=.62;function a2(e,t){return dr(e-zn.x)<zn.w/2+.2&&t>0||dr(e-1.466)<1.16&&t<-7?0:t>0&&Wn(dr(e+1.921),dr(e-5.838))<.62?.55:1}var Ds=[new Oe(6063680),new Oe(10011234)],y0=[new Oe(7310652),new Oe(11979872)],Fx=[new Oe(6457918),new Oe(9942611)],Nx=[new Oe(9075524),new Oe(15519882)],Ox=[28,44];function Hs(e,t,n=t){let o=[],r=[],s=[],a=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function p(h,i,u,l,m,x,g,z,[b,w],v){let S=o.length/3,y=-m,f=l,M=.86+.28*c(),k=(A,D)=>{let B=z*A*A,L=g*D*(A<.01?.45:1),H=b.clone().lerp(w,A**1.2);o.push(h+l*B+y*L,i+x*A*(1-.13*A*z/x),u+m*B+f*L);let _=M*(D<0?.9:1.05)*(.78+.22*Wn(1,A*2.4));r.push(H.r*_,H.g*_,H.b*_),s.push(h,i,u,A*v)},E=n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[A,D]of E)k(A,-D),k(A,D);k(1,0);let T=S+E.length*2-2;for(let A=S;A<T;A+=2)a.push(A,A+2,A+1,A+1,A+2,A+3);a.push(T,T+2,T+1)}return{rand:c,blade:p,sown:(h,i,u=t?Ox:null)=>{let l=As(o,r,s,a,h,i,u),m=l.geometry.index;return l.userData.lod={near:m,far:new ye(new m.array.constructor(0),1),on:"near"},l}}}function s2(e,t,n,o=!1,r=!1,s=[]){let a=new Ae().fromArray(n).invert(),c=new j,p=new j,{rand:d,blade:h,sown:i}=Hs(4127,o,!0),{x:[u,l],z:[m,x]}=lt;for(let[b,w,v,S,y,f,M]of[[u,x,1,0,0,1,l-u],[u,m,1,0,0,-1,l-u],[u,m,0,1,-1,0,x-m],[l,m,0,1,1,0,x-m]])for(let k=-.04;k<M+.04;k+=.06+.085*d()){let E=.5+.5*fr(k*2.1+b*3+w)*Cn(k*.83+w*2+1),T=.01+.09*d()*d(),A=b+v*k+y*T,D=w+S*k+f*T,B=a2(A,D),L=d()>.34+.8*E,H=d()<.13,_=d()<.1,R=d();if(!B)continue;c.set(A,0,D).applyMatrix4(a);let P=e(c.x,c.z)+Li(c.x,e(c.x,c.z),c.z,n)-.03,C=L?.13+.09*d():B*(.17+.28*E*(.45+.55*d())),F=o?3:L?5:8;for(let V=0;V<F;V++){let q=((V+.5)/F-.5)*g0*.92+(d()-.5)*.35,te=y*Cn(q)+v*fr(q),X=f*Cn(q)+S*fr(q);p.set(te,0,X).transformDirection(a);let Y=_&&V===1,re=C*(Y?1.45:.62+.55*d())*(H?.62:1),Z=Y?.0032:H?.0095+.004*d():.0048+.0042*d();h(c.x+(d()-.5)*.05*p.z,P,c.z-(d()-.5)*.05*p.x,p.x,p.z,re,Z*(o?1.3:1),re*(Y?.22:H?.95:.34+.5*d()),Y?Nx:R+.3*d()>.58?y0:Ds,Wn(.42,Ls(w0(.02,re))*.62))}}for(let[b,w,v,S,y,f,M]of[[u,x,1,0,0,1,l-u],[u,m,1,0,0,-1,l-u],[u,m,0,1,-1,0,x-m],[l,m,0,1,1,0,x-m]]){let k=Math.round(M*(o?30:66));for(let E=0;E<k;E++){let T=-.5+(M+1)*d(),A=.1+Wx*d(),D=b+v*T+y*A,B=w+S*T+f*A,L=2*g0*d(),H=d(),_=d(),R=d();if(!a2(D,B)||f>0&&dr(D-zn.x)<zn.w/2+.4+.5*A||f<0&&dr(D-1.466)<1.3)continue;c.set(D,0,B).applyMatrix4(a);let P=e(c.x,c.z),C=P+Li(c.x,P,c.z,n)-.03,F=(.13+.17*_)*(.7+.55*A);p.set(Cn(L),0,fr(L)),h(c.x,C,c.z,p.x,p.z,F,(.0046+.0044*_)*(o?1.4:1),F*(.25+.45*R),H>.55?y0:Ds,Wn(.42,Ls(F)*.62))}}let g=5167,z=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296;if(o)for(let b=0;b<144;b++){let w=b%2?1:-1,v=b%10<2,S=v?.78+.46*z():.955+.36*z(),y=1.466+w*S,f=m-.012-(v?.045:.72)*z(),M=z()*(v?.3:1.1),k=z();c.set(y,0,f).applyMatrix4(a);let E=e(c.x,c.z),T=E+Li(c.x,E,c.z,n)-.03,A=.1+.1*k;p.set(w*Cn(M),0,-Math.abs(fr(M))).transformDirection(a),h(c.x,T,c.z,p.x,p.z,A,(.005+.004*k)*1.45,A*(.25+.45*z()),z()>.7?y0:Ds,Wn(.42,Ls(A)*.62))}if(r)for(let b=0,w=o?2600:4200;b<w;b++){let v=(2*d()-1)*(ur.half[0]+.8),S=(2*d()-1)*(ur.half[1]+.8),y=ur.x+.849*v+.529*S,f=ur.z+.529*v-.849*S,M=2*g0*d(),k=d(),E=d(),T=d(),A=e(y,f),D=Cx(y,f,A);if(!D)continue;let B=D*(.1+.12*E);h(y,A-.012,f,Cn(M),fr(M),B,(.0036+.0036*E)*(o?1.4:1),B*(.25+.5*T),k>.5?Fx:Ds,Wn(.42,Ls(B)*.62))}for(let[b,,w]of s)for(let v=0,S=o?30:46;v<S;v++){let y=2*g0*(v+d())/S,f=.08+.115*d()*d(),M=b+f*Cn(y),k=w+f*fr(y),E=(.07+.12*d())*(1.1-1.6*(f-.08))*(.88+.24*Cn(y-3.6)),T=d();h(M,e(M,k)-.03,k,Cn(y+.5*(d()-.5)),fr(y+.5*(d()-.5)),E,(.004+.004*d())*(o?1.25:1),E*(.22+.5*d()),T>.55?y0:Ds,Wn(.42,Ls(E)*.62))}return i(t,"wall_grass")}var{hypot:Bs,min:Pa,max:Ps,sqrt:Ix}=Math,i2=[.866,.5],qx=[12,20],Gx=[new Oe(6719546),new Oe(11848792)],Vx=[new Oe(4154934),new Oe(8234579)],Ux=[new Oe(8747584),new Oe(14206592)];function $x(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=p=>{if(s[p]!==s[p]){let d=e[p*3+1];s[p]=d>no[1]+1.2?9:d-(n(e[p*3],e[p*3+2])??d-9)}return s[p]},c=0;for(let p=0;p<t.length;p+=3){let d=[t[p],t[p+1],t[p+2]],h=d.map(a);if(Pa(...h)>.012||Ps(...h)<.012)continue;let i=[];for(let S=0;S<3;S++){let y=d[S],f=d[(S+1)%3],M=h[S]-.012,k=h[(S+1)%3]-.012;if(M<0==k<0)continue;let E=M/(M-k);i.push([0,1,2].map(T=>e[y*3+T]+E*(e[f*3+T]-e[y*3+T])))}if(i.length<2)continue;let[u,l,m]=d.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=l.map((S,y)=>S-u[y]),g=m.map((S,y)=>S-u[y]),z=x[1]*g[2]-x[2]*g[1],b=x[0]*g[1]-x[1]*g[0],w=Bs(z,b);if(w<1e-9)continue;z/=w,b/=w;let v=Bs(i[1][0]-i[0][0],i[1][2]-i[0][2]);for(c+=v;c>=o;c-=o){let S=v?Pa(1,Ps(0,1-c/v)):0;r.push([i[0][0]+S*(i[1][0]-i[0][0]),i[0][2]+S*(i[1][2]-i[0][2]),z,b])}}return r}function c2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=Hs(8271,o),c=$x(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.042);for(let[d,h,i,u]of c){let l=Bs(d-no[0],h-no[2]),m=Pa(1,Ps(0,(l-.75)/.8)),x=i*i2[0]+u*i2[1],g=1+(r()<.45+.55*m?1:0)+(r()<.55*m?1:0);if(!(r()<.26*(1-m)))for(let z=0;z<g;z++){let b=.004+.05*r()*r(),w=.05*(r()-.5),v=d+i*b-u*w,S=h+u*b+i*w,y=t(v,S);if(y==null)continue;let f=r()<.16+.34*m?-1:1,M=(r()-.5)*1.5,k=Bs(f,M),E=(i*f-u*M)/k,T=(u*f+i*M)/k,A=(.06+.075*r()+.05*m*r())*(f<0?.85:1),D=(.0036+.0034*r())*(o?1.5:1);s(v,y-.012,S,E,T,A,D,A*(.3+.45*r()),r()<.05?Ux:x+.5*(r()-.5)>.05?Gx:Vx,Pa(.3,Ix(A)*.5))}}let p=a(n,"root_grass",qx);return p.userData.points=c.length,p}function l2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>no[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let c=Pa(1,Ps(0,(Bs(n.getX(r)-no[0],n.getZ(r)-no[2])-.5)/.6));o.setW(r,Pa(1,Ps(0,(s-a)/(.13+.07*c))))}o.needsUpdate=!0}var u2=e=>[[8826192,13886588],[8102990,11850088]].map(([t,n])=>[new Oe(t).multiplyScalar(1+.5*e),new Oe(n).multiplyScalar(1+.7*e)]),jx=u2(1),Kx=u2(.12),{min:f2,max:Ml,sin:Xx,cos:Yx,sqrt:Zx,PI:Qx}=Math,Ca={f:[-3.1,3.2],r:[-3.2,2.6]};function Jx(e,t,n){let{things:o,feet:r,edge:s}=f0(e,t),a=f2(1,Ml(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*f2(1,Ml(0,(s+.3)/.55)))*(r<0?.55:1)}function d2(e,t,n=!1){let{rand:o,blade:r,sown:s}=Hs(7841,!0),a=n?12500:24e3;for(let c=0;c<a;c++){let p=Xe.x+Ca.f[0]+(Ca.f[1]-Ca.f[0])*o(),d=Xe.z+Ca.r[0]+(Ca.r[1]-Ca.r[0])*o(),h=2*Qx*o(),i=o(),u=o(),l=o(),m=o(),x=e(p,d),g=x==null?0:Jx(p,d,x);if(!g||m>1.1-4*Ml(0,f0(p,d).edge))continue;let z=g*(.065+.065*u);r(p,x-.006,d,Yx(h),Xx(h),z,(.004+.0036*u)*(n?1.6:1),z*(.22+.55*l),(f0(p,d).edge<-.24+.16*m?jx:Kx)[i>.45?0:1],.3*Zx(z))}return s(t,"camp_grass")}var m2=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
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
`;var eg=bo.has("house"),p2={front:4.24,rear:4.28};function h2(e,t,n,o,r,s,a){let c=d=>new t.Color(...d.map(h=>h/255)).convertSRGBToLinear(),p={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:uu,uNoSun:du,uLimeTile:sa.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Uo.rect,uHwOpenSpan:Uo.span,uHwOpenNo:Uo.no,uHwOpenKind:Uo.kind};e.onBeforeCompile=d=>{Object.assign(d.uniforms,p),d.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),d.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Ai+Ti+Ba+Cm+fa+m2+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+d.fragmentShader.replace("#include <opaque_fragment>",`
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
      { float mine_=smoothstep(-.04,.72,dot(square,key)), next_=smoothstep(-.04,.72,dot(corner45*1.41421-square,key)); facing=mix(facing,mix(mine_,next_,.5*meld),uNoSun); }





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

      ${Wm}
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


      float shaded=1.-uWallSun*light;

      float slate_=mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,uNoSun);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*uNoSun)),own); }

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_);


      { float near_=max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        air_=mix(air_,mix(mix(vec3(1.13,1.14,.63),vec3(1.0,.985,1.10),smoothstep(.0,.42,up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)),wall*(1.-meld));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${eg?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${p2.rear},${p2.front},front),4.16,smoothstep(.055,.14,fw));
        float band=smoothstep(eaveEdge-fw,eaveEdge+fw,zb)*step(zb,4.43)*longWall;
        outgoingLight=mix(outgoingLight,vec3(.100,.052,.020),band*.88);
        if(uGablePaint>.5){


          float own=(1.-meld)*shaded;
          outgoingLight*=mix(vec3(1.),vec3(.86,.90,.97),own);
          float dab=smoothstep(1.06,1.38,dot(pigment,vec3(1./3.)));
          outgoingLight=mix(outgoingLight,vec3(.097,.107,.110),dab*own*.75);
        }
        float footW=1.-smoothstep(.02,.24,vPlasterLocal.z);
        outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.0,.84,.55),footW*.85);
      }`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var tg={z:.958,top:4.55},og={z:.99,top:4.538};function v2({v:e,tri:t,grain:n}){let o=Jn[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,c=(u,l,m,x,g)=>{t(u,l,m,g),t(u,m,x,g)};function p(u,l,m,x,g,z,b,w,v,S,y=!1){let f=E=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,A])=>{let D=T*g/2,B=A*z/2,L=u(l+D,m+B,x+E);return L.uv=y?[B+m,D+l+E,.8]:[D+l,B+m+E,.8],L}),M=f(0),k=f(b);n(E=>E.uv),c(...k,w),c(...M.slice().reverse(),v);for(let E=0;E<4;E++){let T=(E+1)%4;c(M[E],M[T],k[T],k[E],E===2?S:v)}n(null)}function d(u,l){let m=-6.91+.558*l,x=4.218,g=.683*l,z=(M,k=0)=>{let E=.043-k;return[u(m-E,x+k,M),u(m+E,x+k,M),u(m+E,x+.144,M),u(m-E,x+.144,M)]},b=z(.01),w=z(.244),v=z(.25,.005);for(let M of[0,1,3]){let k=(M+1)%4;n(E=>[E.z+g,(M?E.y:E.x)+.59*g,.8]),c(b[M],b[k],w[k],w[M],a),c(w[M],w[k],v[k],v[M],s)}let S=.33*Math.sin(l*2.64);n(M=>{let k=M.x-r-m,E=k/.038+S;return[g+1.6*k,.37*g+.87*(M.y-x)-.016*E*E,.9]});let y=v[0],f=v[3];for(let M=1;M<=4;M++){let k=v[0].clone().lerp(v[1],M/4),E=v[3].clone().lerp(v[2],M/4);c(y,k,E,f,s),y=k,f=E}n(null)}function h(){let u=(l,m,x)=>e(r+l,m,o.hinge[1]+x);for(let l=0;l<23;l++)d(u,l);i(e,tg)}function i(u,{z:l,top:m}){let x=-5.355,g=0;for(;x<8.285;){let z=Math.min(.36+.13*(.5+.5*Math.sin(g*2.39)),8.285-x),b=m+.006*Math.sin(g*1.73),w=.004*Math.sin(g*3.1+.6);p(u,x+z/2,(b+m-.08)/2,l-.03+w,z+.001,b-m+.08,.03,[10324588,10982517,9732452][g%3],8219731,11574396),x+=z,g++}p(u,1.465,m-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>i((u,l,m)=>e(2.93-u,l,-7.025-m),og)}}function x2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Fn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Wa={v:.508,height:.056,run:.42};function g2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let c=0;c<o.count;c+=3){let p=[o.getX(c),o.getX(c+1),o.getX(c+2)],d=p.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);p.forEach(h=>(d?r:s).add(h))}let a=0;for(let c of r)if(!s.has(c)){let p=t.getX(c),d=t.getY(c),h=t.getZ(c),i=d+.8167*Math.abs(h+3.5125)-8.057,u=Math.min(1,Math.max(0,p<0?-4.98-p:p-7.91)/.4);n.setXY(c,h*Wa.run,Wa.v+Wa.height*Math.min(1,Math.max(0,u>.9?.5+i*3.2:u*.5))),a++}return{count:a,shared:r.size-a}}function y2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=u=>{let l=t.getX(u),m=t.getY(u),x=t.getZ(u);return(l<Fn.x[0]||l>Fn.x[1])&&m>Fn.y[0]&&m<Fn.y[1]&&x>Fn.z[0]&&x<Fn.z[1]},s=u=>t.getX(u)>7.89&&t.getY(u)>.004&&t.getY(u)<.09&&t.getZ(u)>-5.85&&t.getZ(u)<-4.57,a=u=>t.getX(u)>7.88&&t.getX(u)<7.915&&t.getZ(u)>.705&&t.getZ(u)<.74&&t.getY(u)>3.9&&t.getY(u)<4.74,c=new Set,p=new Set,d=0,h=0;for(let u=0;u<o.count;u+=3){let l=[o.getX(u),o.getX(u+1),o.getX(u+2)];if(l.every(s)){for(let x=1;x<3;x++)o.setX(u+x,l[0]);d++}if(l.every(a)){for(let x=1;x<3;x++)o.setX(u+x,l[0]);h++}let m=l.every(r)?c:p;l.forEach(x=>m.add(x))}let i=0;for(let u of c)if(!p.has(u)){let l=t.getX(u),m=t.getY(u),x=t.getZ(u);n.setXY(u,(l+x)*Wa.run,Wa.v+Wa.height*(m-Fn.y[0])/(Fn.y[1]-Fn.y[0])),i++}return{count:i,shared:c.size-i,planks:d,ribbons:h}}function w2(e,t,n,o=[],r=!1){let s=(b,w,v)=>new e.Vector3(b,w,v),a=[],c=[],p=[],d=null;function h(b,w,v,S){let y=new e.Color(S);for(let f of[b,w,v])a.push(f.x,f.y,f.z),c.push(y.r,y.g,y.b),d?p.push(...d(f)):p.push(0,0,0)}function i(b,w,v,S){let y=w.clone().sub(b).normalize(),f=y.clone().cross(Math.abs(y.z)<.9?s(0,0,1):s(0,1,0)).normalize(),M=y.clone().cross(f),k=E=>f.clone().multiplyScalar(v*Math.cos(E*Math.PI/3)).addScaledVector(M,v*Math.sin(E*Math.PI/3));for(let E=0;E<6;E++){let T=k(E),A=k(E+1),D=b.clone().add(T),B=w.clone().add(T),L=b.clone().add(A),H=w.clone().add(A);h(D,L,B,S),h(L,H,B,S),h(w,B,H,S)}}function u(b){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(a,3)),w.setAttribute("color",new e.Float32BufferAttribute(c,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let v=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(p,3)),v.customProgramCacheKey=()=>"painted-sills",v.onBeforeCompile=y=>{y.uniforms.uTimber=er(),y.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),y.fragmentShader=tr+`varying vec3 vMill;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(v);let S=new e.Mesh(w,v);return S.name=b,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let l=b=>{let w=b.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},m=0;function x(b,w,v,{door:S,pair:y,wall:f,underEave:M,sunk:k=0}){let E=w/2,T=v/2,A=S?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function B(R,P,C,F,V,q,te,X=D){let Y=V/2,re=Math.min(.011,Y*.42),Z=[[-Y,q],[-Y,te-re],[-Y+re,te],[Y-re,te],[Y,te-re],[Y,q]],oe=++m*.381;function $(ne){return Z.map(([ee,I])=>{let N=R?b(P+ee,C+ne,I):b(P+ne,C+ee,I);return N.boardUV=[ne+oe,ee+I*.46+oe*.37,1],N})}let Q=$((R?-1:1)*F/2),ae=$((R?1:-1)*F/2);d=ne=>ne.boardUV;for(let ne=0;ne<5;ne++)h(Q[ne],Q[ne+1],ae[ne],X[ne]),h(ae[ne],Q[ne+1],ae[ne+1],X[ne]),ne>0&&ne<5&&(h(Q[0],Q[ne],Q[ne+1],6047541),h(ae[0],ae[ne],ae[ne+1],7559744));d=null}let L=[3615524,7821113,5325358,8874305,4272676],H=E+(S?.006:-.025),_=2*(H+A);for(let R of[-1,1]){let P=R*(H+A/2);B(!0,P,0,v,A,-.028,.053-k),B(!0,R*(H+.008),0,v,.016,.049,.067,L);for(let C of[T-.072,.082-T])i(b(P,C,.05),b(P,C,.058),.007,5193004)}if(M)f==="front"?(B(!1,0,T+.028,_,.056,-.026,.065),m+=2,B(!1,0,T+.064,_+.056,.022,.008,.094,L)):(m+=3,B(!1,0,T+.069,_+.104,.022,.008,.118,L));else{if(B(!1,0,T+.031,_,.062,-.026,.064),B(!1,0,T+.069,_+.044,.018,-.019,.077,L),B(!1,0,T+.095,_+.106,.034,-.025,S?.16:.108),y&&B(!0,0,0,v,.082,-.012,.063),S||y)return;B(!1,0,T+.117,_+.119,.013,.008,.116,L)}for(let R of[-T*.685,T*.67]){let P=H-.011;i(b(P,R-.042,.071),b(P,R+.042,.071),.012,5784622),i(b(P,R+.028,.071),b(P,R+.043,.071),.013,12095838)}if(f==="front"){B(!1,0,-T-.026,_,.055,-.026,.053);return}B(!1,0,-T-.063,_-.071,.072,-.032,.054,L),B(!1,0,-T-.015,_+.102,.049,-.036,.157),B(!1,0,-T-.047,_+.067,.017,.021,.135,L);for(let R of[-1,1]){let P=R*(E-.053),C=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],F=te=>C.map(([X,Y])=>b(P+te*.025,X-T,Y)),V=F(-1),q=F(1);for(let te=1;te<V.length;te++)h(V[te-1],q[te-1],V[te],5323305),h(q[te],q[te-1],V[te],6769974),te>1&&(h(V[0],V[te-1],V[te],5654063),h(q[0],q[te-1],q[te],8480330))}}let g=v2({v:s,tri:h,grain:b=>{d=b}}),z={};for(let b of[...o].sort((w,v)=>l(w).localeCompare(l(v)))){let D=function(L,H,_,R,P){let C=_*.5,F=[[-R,-.003],[-R,P-.005],[-R*.65,P],[R*.65,P],[R,P-.005],[R,-.003]],V=F.map(([X,Y])=>L?A(H+X,-C,Y):A(-C,H+X,Y)),q=F.map(([X,Y])=>L?A(H+X,C,Y):A(C,H+X,Y)),te=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let X=0;X<5;X++)h(V[X],V[X+1],q[X],te[X]),h(q[X],V[X+1],q[X+1],te[X])},w=l(b),v=z[w]??={start:a.length/3,count:0};if(!v.count&&r&&w!=="gable"){w==="front"?g.porch():g.rear();let L=Jn[w==="front"?0:1];x((H,_,R)=>s((L.x[0]+L.x[1])/2+L.side*H,(L.y[0]+L.y[1])/2+_,L.hinge[1]+L.side*R),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:w==="rear"?.035:0})}let S=b.geometry.boundingBox,y=S.getCenter(s()),f=S.getSize(s()),M=f.z>f.x,k=M?s(Math.sign(y.x-1.47),0,0):s(0,0,Math.sign(y.z+3.52)),E=s(0,1,0).cross(k),T=Math.max(f.x,f.z),A=(L,H,_)=>y.clone().addScaledVector(E,L).addScaledVector(k,_).setY(y.y+H);$i(S)?D(!0,-.415*T,.93*f.y,.026*T,.012):(i(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),i(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),D(!0,0,.94*f.y,.016*T,.026),D(!1,0,.91*T,.009*f.y,.02));for(let L of[-1,1])D(!0,L*.452*T,.94*f.y,.012*T,.022),D(!1,L*.462*f.y,.92*T,.008*f.y,.023);w==="rear"&&y.y<2.4&&y.x>3?y.x<4.666&&x((L,H,_)=>A(L-T*.5,H,_),2*T,f.y,{pair:!0}):x(A,T,f.y,{wall:w,underEave:!M&&y.y>2.4}),v.count=a.length/3-v.start}a.length&&(u("window_beads").userData.sashRanges=z)}var{sin:$o,cos:Cr,PI:vn,min:Fa,max:b0,hypot:b2}=Math,El=2*vn,E2=100,z2=200,ng={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ye=ng,zl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},k2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function T2(e,t){let[n,o]=k2(t),r=(d,h,i)=>[t.x[0]+d,t.y[0]+h,t.hinge[1]+t.side*i],s=[],a=e.count;e.shift=d=>{let h=r(...d);return s.push(h),h};function c(d,h){let i=e.index.length,u=r(...d);h();let l=0;for(let m=i;m<e.index.length;m+=3){let[x,g,z]=[0,1,2].map(b=>s[e.index[m+b]-a].map((w,v)=>w-u[v]));l+=x[0]*(g[1]*z[2]-g[2]*z[1])+x[1]*(g[2]*z[0]-g[0]*z[2])+x[2]*(g[0]*z[1]-g[1]*z[0])}if(l<0)for(let m=i;m<e.index.length;m+=3){let x=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=x}}function p(d,[h,i],u,l,{r:m=.005,id:x=1,kind:g=Ye.wood,edges:z=[g,g],rows:b=4,dip:w=0,ends:v=!0}={}){let S=(u[0]+u[1])/2,y=(u[1]-u[0])/2,f=(h+i)/2,M=(B,L)=>w&&L>S?w*b0(0,1-((B-f)/(.4*(i-h)))**2)**2:0,k=(B,L,H)=>{let _=L-M(B,L);return d==="y"?[L,B,H]:[B,_,H]},E=m>0,T=E?[[[u[0]+m,l[1]],[u[1]-m,l[1]],g],[[u[1]-m,l[1]],[u[1],l[1]-m],Ye.arris],[[u[1],l[1]-m],[u[1],l[0]+m],z[1]],[[u[1],l[0]+m],[u[1]-m,l[0]],Ye.arris],[[u[1]-m,l[0]],[u[0]+m,l[0]],g],[[u[0]+m,l[0]],[u[0],l[0]+m],Ye.arris],[[u[0],l[0]+m],[u[0],l[1]-m],z[0]],[[u[0],l[1]-m],[u[0]+m,l[1]],Ye.arris]]:[[[u[0],l[1]],[u[1],l[1]],g],[[u[1],l[1]],[u[1],l[0]],z[1]],[[u[1],l[0]],[u[0],l[0]],g],[[u[0],l[0]],[u[0],l[1]],z[0]]],A=([B,L])=>[Fa(u[1]-m,b0(u[0]+m,B)),Fa(l[1]-m,b0(l[0]+m,L))],D=E?[[h,h+m,1,0],[h+m,i-m,b],[i-m,i,1,1]]:[[h,i,b]];e.id=x,c(k(f,S,(l[0]+l[1])/2),()=>{for(let[B,L,H]of T)for(let[_,R,P,C]of D)e.net(P,1,(F,V)=>{let q=[B[0]+(L[0]-B[0])*F,B[1]+(L[1]-B[1])*F],te=_+(R-_)*V;(C===0&&V===0||C===1&&V===1)&&(q=A(q)),e.put(k(te,...q),te-f,q[0]-S,C===void 0?H:Ye.arris)});if(v)for(let B of[h,i])e.net(1,1,(L,H)=>e.put(k(B,u[0]+m+L*2*(y-m),l[0]+m+H*(l[1]-l[0]-2*m)),L*2*y,H*(l[1]-l[0]),Ye.end));if(v){let B=e.index.length;for(let L=B-6;L<B;L+=3){let H=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=H}}})}return{W:n,H:o,at:r,solid:c,stock:p}}function S2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,c=s+n;if(!a)return Array.from({length:t+1},(h,i)=>[o+c*Cr(i/t*El),r+c*$o(i/t*El)]);let p=Array.from({length:t-5},(h,i)=>[o+c*Cr(i/(t-6)*vn),r+.04+c*$o(i/(t-6)*vn)]),d=r-a-n;return[...p,p.at(-1),[o-c,d],[o-c,d],[o+c,d],[o+c,d],p[0]]}function rg(e,t,n){let o=zl[t.id],{W:r,H:s,solid:a,stock:c}=T2(e,t),p=-Mc,d=0;o.planks.forEach((g,z)=>{let b=z===o.planks.length-1,w=b?r:d+g,v=.0011*$o(z*2.4+1);c("y",[.004,s],[d,w],[p-v,v],{r:n?.0058:0,id:z+1,edges:[z?Ye.dark:Ye.wood,b?Ye.wood:Ye.dark],rows:4}),d=w});for(let[g,z]of o.straps.entries()){c("a",[.046,r-.046],[z-o.ledge,z+o.ledge],[p-.03,p+.001],{r:n?.009:0,id:8+g,rows:4});let b=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=n?b:b.filter((v,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+g,a([.11,z,-.002],()=>{for(let v=0;v<(n?4:1);v++)e.net(w.length-1,1,(S,y,f,M)=>{let[k,E]=w[M],T=Fa(.0042,E*.45),A=.0062-.0016*k/.23,D=n?[[-E,-.002],[-E+T,A],[0,A+(k>.176?.0036:.0012)],[E-T,A],[E,-.002]][v+f]:[f?E:-E,.005];e.put([k,z+D[0],D[1]],k,D[0],Ye.iron)})}),a([0,z,0],()=>e.turned([0,z,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ye.iron,n?8:5)),n)for(let v of[.046,.118])a([v,z,.004],()=>e.turned([v,z,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ye.iron,7));if(n)for(let v=0;v<5;v++){let S=.105+v*(r-.21)/4;a([S,z,p-.029],()=>e.turned([S,z,p-.029],[0,0,-1],[[0,.008],[.0046,0]],Ye.iron,6))}}let{light:h}=o,i=n?h.tall?30:28:14;for(let[g,z]of[[.001,1],[p-.001,-1]]){e.id=30+z;let b=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,v=b.map(([M])=>S2(h,i,M));a([h.a,h.y,g],()=>e.net(b.length-1,v[0].length-1,(M,k,E,T)=>{E||(w=T?w+b2(b[T][0]-b[T-1][0],b[T][1]-b[T-1][1]):0),e.put([...v[T][E],g+z*b[T][1]],M*(h.tall?1.05:.75),w,Ye.turned)}));let S=S2(h,i,.001),y=g+z*.003;a([h.a,h.y,g-z*.02],()=>{let M=e.put([h.a,h.y,y],0,0,Ye.pane),k=S.map(([E,T])=>e.put([E,T,y],E-h.a,T-h.y,Ye.pane));for(let E=1;E<k.length;E++)e.index.push(M,k[E-1],k[E])});let f=(M,k,E)=>c(M,k,[E-.0055,E+.0055],z>0?[y-.002,y+.0105]:[y-.0105,y+.002],{r:n?.003:0,id:40,kind:Ye.turned,rows:1,ends:!1});h.tall?(f("y",[h.y-h.tall,h.y+.04+h.w],h.a),f("a",[h.a-h.w,h.a+h.w],h.y+.012)):(f("y",[h.y-h.w,h.y+h.w],h.a),f("a",[h.a-h.w,h.a+h.w],h.y))}let[u,l]=o.hand;for(let[g,z]of[[.001,1],[p-.001,-1]]){e.id=50;let b=(w,v)=>1+(v<.45?(o.ring?.115:.05)*Cr((o.ring?4:6)*w):0);if(a([u,l,g],()=>e.turned([u,l,g],[0,0,z],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ye.iron,n?20:8,b)),n){let w=l-.118;a([u,w,g],()=>e.turned([u,w,g],[0,0,z],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ye.iron,18,v=>1/b2(Cr(v)/.62,$o(v)/1.25)*1)),a([u,w,g],()=>e.turned([u,w+.006,g+z*.0046],[0,0,z],[[0,.0058],[2e-4,0]],Ye.dark,10)),a([u,w,g],()=>e.net(1,1,(v,S)=>e.put([u+(v-.5)*(.004+.004*(1-S)),w-.013+S*.018,g+z*.0048],0,0,Ye.dark)))}if(e.id=50+E2,a([u,l,g+z*.019],()=>e.turned([u,l,g+z*.019],[0,0,z],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ye.iron,n?12:6)),o.ring){let v=n?20:10,S=Array.from({length:v+1},(y,f)=>{let M=f/v*El+vn/2;return[u+.046*Cr(M),l-.046+.006+.046*$o(M),g+z*(.03-.012*(1-$o(M)))]});a([u,l-.046,g+z*.03],()=>e.cord(S,y=>.0056+.0026*$o(vn*y)**4,Ye.iron,n?6:4,null,[0,0,1]))}else{let w=n?15:6,v=Array.from({length:w+1},(S,y)=>{let f=y/w,M=b0(0,f-.8)/.2;return[u-.15*Fa(f/.8,1)-.013*$o(M*vn*.9),l+.01*$o(f*vn)-.005*f-.016*(1-Cr(M*vn*.9)),g+z*(.034+.01*$o(Fa(1,f*2.2)*vn/2))]});a([u-.07,l,g+z*.04],()=>e.cord(v,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*$o(vn*Fa(1,S/.8))**2,Ye.iron,n?8:5,S=>1+.16*Cr(2*S),[0,0,1]))}}let m=p-.003,x=l+.064;if(c("a",[r-.315,r-.031],[x-.0085,x+.0085],[m-.0085,m],{r:n?.0022:0,id:60+z2,kind:Ye.iron,rows:2}),e.id=61,n){a([r-.315,x,p],()=>e.turned([r-.305,x,p],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ye.iron,12));let g=r-.165;a([g,x+.012,p-.008],()=>e.cord([[g,x-.024,p+.002],[g,x-.024,p-.012],[g,x-.016,p-.0185],[g,x+.032,p-.0185],[g,x+.04,p-.012],[g,x+.04,p+.002]],.0048,Ye.iron,6,null,[1,0,0]))}}function ag(e,t,n){let o=zl[t.id],{W:r,solid:s,stock:a}=T2(e,t),c=-Mc,p=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Ye.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[p-.038,p+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Ye.iron,rows:1}),a("y",[p-.02,p-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Ye.iron,rows:1}),s([r-.038,p,c-.016],()=>e.cord([[r-.036,p-.014,c-.016],[r-.043,p-.008,c-.016],[r-.046,p+.006,c-.016]],h=>.0045-.0015*h,Ye.iron,5,null,[0,0,1])));let d=kc[t.id];e.shift=h=>h,mu(e,d,t.side,n)}function _2(e,t,n){let o=aa();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,c=new ye(a.slice(0,r),1),p=new ye(a.slice(r),1);return s.setIndex(c),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:c,far:null,on:"near",fine:[{error:n,index:p}]}}}var sg=e=>_2(e,rg,.006),ig=e=>_2(e,ag,.006),cg=`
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
${pu}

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

`;function M2(e,t,n,o){let r=zl[e.id],[s,a]=k2(e),c=kc[e.id],p=(l,m,x,g)=>({value:new wt(l,m,x,g)}),d=new bt({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:p(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new He(s,a)},uDoorLight:p(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:p(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new He(...r.straps)},uDoorPale:{value:new j(...r.pale)},uDoorDeep:{value:new j(...r.deep)},uDoorLamp:{value:new j(c.x,c.y,c.z)},uDoorMoves:o};d.onBeforeCompile=l=>{Object.assign(l.uniforms,h),l.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${E2}.?0.:own<${z2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),l.fragmentShader=fa+cg+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},d.customProgramCacheKey=()=>"the doors",t(d);let i=d.onBeforeCompile,u=d.customProgramCacheKey.bind(d);return d.onBeforeCompile=(l,m)=>{i(l,m),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},d.customProgramCacheKey=()=>u()+"-doors",d}function R2(e,t,n,o){let r={value:new j},s=sg(t),a=ig(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=M2(t,n,!1,r);let c=new Re(a.geometry,M2(t,n,!0,r));c.name="IQ_door_"+t.id;for(let[p,d]of[[e,s.lod],[c,a.lod]])Object.assign(p.userData,{lod:d,houseWarp:!0,keepPainted:!0,basic:p.material,doorMoves:r.value,doorHardware:p!==e}),p.receiveShadow=!0;return e.userData.beside=c,o.add(c),[e,c]}var{sin:Cs,cos:S0,PI:kl,max:A2,sqrt:lg}=Math,Ws=2*kl;function D2(e){let t=[],n=e()*Ws,o=(s,a,c)=>{let p=lg(1-a*a);t.push([p*S0(s),a,p*Cs(s),c])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*Ws,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*Ws,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)o(e()*Ws,.05+.8*e(),.9+.06*e());return t}function fg(e,t,n,o,r=9){let s=0,a=0,c=0;for(let[p,d,h,i]of e){let u=A2(0,(p*t+d*n+h*o)/i);s+=u**r,u>a?(c=a,a=u):u>c&&(c=u)}return[s**(-1/r),A2(0,1-(a-c)/a/.1)]}var L2=-.42;function H2(e,t,n,o,r,s){let a=(d,h,i)=>{let u=S0(h)*S0(d),l=Cs(h),m=S0(h)*Cs(d),[x,g]=fg(e,u,l,m),z=1+.012*Cs(9*u+5*l+e[0][3]*40)*Cs(7*m-8*l+e[1][3]*50);r(u*x*z,l*x*z,m*x*z,g,i)};for(let d=0;d<n;d++)for(let h=0;h<t;h++)a((h+d%2*.5)/t*Ws,L2+(kl/2-L2)*d/n,d);a(0,kl/2,n);for(let d=0;d+1<n;d++)for(let h=0;h<t;h++){let i=(h+1)%t,u=o+d*t;d%2?s.push(u+h,u+t+h,u+t+i,u+h,u+t+i,u+i):s.push(u+h,u+t+h,u+i,u+i,u+t+h,u+t+i)}let c=o+(n-1)*t,p=o+n*t;for(let d=0;d<t;d++)s.push(c+d,p,c+(d+1)%t)}var B2=`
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
`;var{sin:Tl,cos:_l,PI:ug,hypot:Fs,abs:Rl}=Math,Na=2*ug,vo=[10,-1],Oa={near:620,far:1e3,last:88,big:96},C2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],P2=9;function dg(e,t){if(C2.some(([r,s,a])=>Fs(e-r,t-s)<a))return 0;let n=e-pt.centre[0],o=t-pt.centre[1];return Rl(n*pt.axis[0]+o*pt.axis[1])<3.4&&Rl(o*pt.axis[0]-n*pt.axis[1])<.95?0:1}function W2(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let M=Math.imul(s^s>>>15,1|s);return M=M+Math.imul(M^M>>>7,61|M)^M,((M^M>>>14)>>>0)/4294967296},c=[],p=[],d=[],h=[],i=[],u=[],l=(M,k)=>{let E=e(M,k);return E??null},m=0,x=0;function g(M,k,E,T,A=.72,D=!1,B=!1){let L=l(M,k),H=a()*.3,_=.62+.28*a(),R=.56+.34*a(),P=(m*.618034+.21)%1,C=D2(a);if(L===null||L<t-.34||L>t+.3||n(M,k,E)||!B&&!dg(M,k)||u.some(([Z,oe,$])=>Fs(M-Z,k-oe)<A*(E+$)))return!1;if(u.push([M,k,E]),D)return m++,!0;let F=E>.115,V=E>.06,q=F?o?20:34:V?o?12:22:o?8:12,te=F?o?8:13:V?o?5:8:o?3:5,X=_l(T),Y=Tl(T),re=c.length/3;return H2(C,q,te,re,(Z,oe,$,Q)=>{let ae=E*Z,ne=E*_*$,ee=M+X*ae-Y*ne,I=k+Y*ae+X*ne,N=L-(B?.28:.1)*E+E*R*(oe+H*Z*.5);c.push(ee,N,I),p.push(E),d.push(P,Q),h.push(N-(l(ee,I)??L))},i),m++,F&&x++,!0}let z=M=>{let k=_l(M),E=Tl(M),T=12,A=12;for(;A<60;){let D=l(vo[0]+k*A,vo[1]+E*A);if(D===null||D<t)break;T=A,A+=.4}if(A>=60)return null;for(let D=0;D<9;D++){let B=(T+A)/2,L=l(vo[0]+k*B,vo[1]+E*B);L!==null&&L>=t?T=B:A=B}return[vo[0]+k*T,vo[1]+E*T]},b=r?[-1,1].map(M=>Math.atan2(r.z+M*3.1-vo[1],r.x+1.4-vo[0])):[],w=M=>b.slice(0,2).some(k=>Rl(Math.atan2(Tl(M-k),_l(M-k)))<.26);for(let M=0;M<P2;M++){let k=(M+.5+.62*(a()-.5))/P2*Na;(!r||!w(k))&&b.push(k)}for(let M of b){let k=z(M),E=z(M+.015);if(!k||!E)continue;let T=Fs(E[0]-k[0],E[1]-k[1])||1,A=[(E[0]-k[0])/T,(E[1]-k[1])/T],D=[A[1],-A[0]],B=Math.atan2(A[1],A[0]),L=(R,P)=>[k[0]+A[0]*R+D[0]*P,k[1]+A[1]*R+D[1]*P],H=.135+.055*a(),_=a()<.5?-1:1;if(g(...L(0,.1+.22*a()),H,B+.8*(a()-.5))){g(...L(_*H*(1.1+.3*a()),.04+.22*a()),H*(.62+.22*a()),B+1.4*(a()-.5)),g(...L(-_*H*(1.05+.4*a()),.2+.22*a()),H*(.4+.2*a()),a()*Na),a()<.75&&g(...L(_*H*(1.9+.8*a()),.1+.4*a()),H*(.38+.22*a()),a()*Na),a()<.6&&g(...L(-_*H*(2.6+1.6*a()),.28+.5*a()),H*(.45+.25*a()),a()*Na);for(let R=0;R<8;R++){let P=(a()+a()+a()-1.5)*1.5;g(...L(P,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Na,.9,o&&R%2>0)}}}let v=(M,k)=>u.filter(([E,T])=>Fs(M-E,k-T)<4),S=(M,k)=>v(M,k).length<13&&v(M,k).every(([E,T])=>v(E,T).length<14);for(let[M,k]of C2){let E=Math.atan2(k-vo[1],M-vo[0]);for(let T=0;T<6;T++){let A=T%3?1:-1,D=A*(.75+1.7*a()*a()),B=z(E+D/20),L=.026+.03*a(),H=-.16+.46*a(),_=a()*Na;if(B){let R=Fs(B[0]-vo[0],B[1]-vo[1]),P=B[0]+(B[0]-vo[0])/R*H,C=B[1]+(B[1]-vo[1])/R*H;S(P,C)&&g(P,C,L,_,1.1,o&&T%2>0,!0)}}}let y=new Ve;for(let[M,k,E]of[["position",c,3],["girth",p,1],["worn",d,2],["foot",h,1]])y.setAttribute(M,new Ge(k,E));y.setIndex(i),y.computeVertexNormals();let f=new Re(y,new bt);return f.name="shore_stones",f.userData.stones=m,f.userData.boulders=x,f.userData.lain=u,mg(f.material,t),f}function mg(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Oa.far/Oa.last).toFixed(2)}, ${(Oa.far/Oa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Oa.near}., ${Oa.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+su+B2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Ns(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,d])=>d.isInterleavedBufferAttribute||d.isInstancedBufferAttribute||d.isGLBufferAttribute||!d.array||d.count!==n))return e;let o=t.map(([,d])=>({bytes:new Uint8Array(d.array.buffer,d.array.byteOffset,d.array.byteLength),size:d.itemSize*d.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),c=[],p=(d,h)=>{for(let{bytes:i,size:u}of o)for(let l=0,m=d*u,x=h*u;l<u;l++)if(i[m+l]!==i[x+l])return!1;return!0};for(let d=0;d<n;d++){let h=2166136261;for(let{bytes:u,size:l}of o)for(let m=d*l,x=m+l;m<x;m++)h=Math.imul(h^u[m],16777619);let i=(h^h>>>15)&s;for(;r[i]>=0&&!p(d,c[r[i]]);)i=i+1&s;r[i]<0&&(r[i]=c.length,c.push(d)),a[d]=r[i]}if(c.length>n*.9)return e;for(let[d,h]of t){let i=new h.array.constructor(c.length*h.itemSize);c.forEach((u,l)=>i.set(h.array.subarray(u*h.itemSize,(u+1)*h.itemSize),l*h.itemSize)),e.setAttribute(d,new ye(i,h.itemSize,h.normalized))}return e.setIndex(new ye(a,1)),e}function Al(e,t){let n=new Ve;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((c,p)=>a.set(r.array.subarray(c*s,(c+3)*s),p*3*s)),n.setAttribute(o,new ye(a,s,r.normalized))}return n}function F2(e,t,n,o){let r=new Re(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function N2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new j;c(),r&&p(),Ns(e.geometry);function c(){let d=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=d.attributes.position,i=[],u=-1e9,l=1e9;for(let z=0;z<h.count;z+=3){if([0,1,2].every(v=>(a.fromBufferAttribute(h,z+v).applyMatrix4(s),Hc.old(a.x,a.y,a.z))))continue;let b=0,w=0;for(let v=0;v<3;v++)a.fromBufferAttribute(h,z+v).applyMatrix4(s),b+=a.x/3,w+=a.z/3;if(!(b>1.3&&b<3.16&&w>.62&&w<1.56)){i.push(z);continue}for(let v=0;v<3;v++)a.fromBufferAttribute(h,z+v).applyMatrix4(e.matrixWorld),u=Math.max(u,a.y),l=Math.min(l,a.y)}if(u<=-1e8)return;e.geometry.dispose(),e.geometry=Al(d,i),l-=.23;let m=u-l,x=Lm(n.w,m,n.d);x.applyMatrix4(new Ae().makeBasis(n.x,new j(0,1,0),n.z).setPosition(n.at.x,l+m/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let g=e.material.clone();o(g),Dm(g),F2(e,x,g,"IQ_door_step_stone")}function p(){let d=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=d.attributes.position,i=[],u=[];for(let g=0;g<h.count;g+=3){let z=0,b=0,w=0,v=1e9;for(let y=0;y<3;y++)a.fromBufferAttribute(h,g+y).applyMatrix4(s),z+=a.x/3,b+=a.y/3,w+=a.z/3,v=Math.min(v,a.y);(z>r.x[0]-.08&&z<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&v>r.y[0]-.025&&b>r.y[0]+.01?u:i).push(g)}if(!u.length)return;let l=Al(d,i),m=Al(d,u);for(let g of[l,m])g.computeBoundingSphere(),g.computeBoundingBox();d!==e.geometry&&d.dispose(),e.geometry.dispose(),e.geometry=l;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Oe(...r.tint)),x.name=e.material.name+"_frame",F2(e,m,x,"IQ_rear_door_frame"),Ns(m)}}function O2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let w=0;w<o.count;w++){let v=[o.getX(w),o.getY(w),o.getZ(w)],S=v.map(y=>Math.round(y*1e4)).join();r.has(S)||(r.set(S,s.length),s.push(v)),a[w]=r.get(S)}let c=s.length,p=(w,v)=>w<v?w*c+v:v*c+w,d=new Map;for(let w=0;w<n.count;w+=3)for(let v=0;v<3;v++){let S=a[n.getX(w+v)],y=a[n.getX(w+(v+1)%3)];S!==y&&d.set(p(S,y),(d.get(p(S,y))||0)+1)}let h=[...d].filter(([,w])=>w===1).map(([w])=>[Math.floor(w/c),w%c]),i=[...new Set(h.flat())],u=new Map;for(let[w,v]of h){let S=s[w],y=s[v].map((k,E)=>k-S[E]),f=Math.hypot(...y);if(f<2*.004)continue;let M=[];for(let k of i){let E=[s[k][0]-S[0],s[k][1]-S[1],s[k][2]-S[2]],T=(E[0]*y[0]+E[1]*y[1]+E[2]*y[2])/f/f;T*f<.004||(1-T)*f<.004||Math.hypot(E[0]-T*y[0],E[1]-T*y[1],E[2]-T*y[2])<.001&&M.push(k)}M.length&&u.set(p(w,v),M)}if(!u.size)return 0;let l=[],m=[...a],x=[],g=w=>s[m[w]],z=w=>{for(let v=0;v<3;v++){let S=w[v],y=w[(v+1)%3],f=w[(v+2)%3],M=g(S),k=g(y),E=u.get(p(m[S],m[y]))||u.get(w.cut?.[v]);if(!E)continue;let T=k.map((F,V)=>F-M[V]),A=T[0]**2+T[1]**2+T[2]**2,D=F=>((s[F][0]-M[0])*T[0]+(s[F][1]-M[1])*T[1]+(s[F][2]-M[2])*T[2])/A,B=E.map(F=>[D(F),F]).filter(([F])=>F>1e-4&&F<1-1e-4).sort((F,V)=>F[0]-V[0]);if(!B.length)continue;let[L,H]=B[B.length>>1],_=o.count+l.length,R=w.cut?.[v]??p(m[S],m[y]);l.push([S,y,L]),m.push(H);let P=[S,_,f],C=[_,y,f];P.cut=[R,void 0,w.cut?.[(v+2)%3]],C.cut=[R,w.cut?.[(v+1)%3],void 0],z(P),z(C);return}x.push(w[0],w[1],w[2])};for(let w=0;w<n.count;w+=3)z([n.getX(w),n.getX(w+1),n.getX(w+2)]);let b=o.count+l.length;for(let[w,v]of Object.entries(e.attributes)){let S=v.itemSize,y=new t(new v.array.constructor(b*S),S,v.normalized);for(let f=0;f<o.count;f++)for(let M=0;M<S;M++)y.setComponent(f,M,v.getComponent(f,M));l.forEach(([f,M,k],E)=>{let T=o.count+E;for(let A=0;A<S;A++)y.setComponent(T,A,w==="position"?s[m[T]][A]:y.getComponent(f,A)*(1-k)+y.getComponent(M,A)*k)}),e.setAttribute(w,y)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(x),1)),l.length}function I2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,i)=>i),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let i=[n.getX(h),n.getY(h),n.getZ(h)].map(u=>Math.round(u*1e3)).join();o.has(i)?r[s(h)]=s(o.get(i)):o.set(i,h)}for(let h=0;h<t.count;h+=3){let i=s(t.getX(h));r[s(t.getX(h+1))]=i,r[s(t.getX(h+2))]=i}let a=new Map;for(let h=0;h<t.count;h+=3){let i=s(t.getX(h)),u=a.get(i)||a.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);u.n++;for(let l=0;l<3;l++){let m=t.getX(h+l);[n.getX(m),n.getY(m),n.getZ(m)].forEach((x,g)=>{u.lo[g]=Math.min(u.lo[g],x),u.hi[g]=Math.max(u.hi[g],x)})}}let c=h=>{let i=a.get(h),[u,l,m]=i.hi.map((x,g)=>x-i.lo[g]);return i.n<=24&&u<.4&&m<.4&&u>.1&&m>.1&&l>4},p=[];for(let h=0;h<t.count;h+=3)c(s(t.getX(h)))||p.push(t.getX(h),t.getX(h+1),t.getX(h+2));let d=(t.count-p.length)/3;return d&&e.setIndex(new t.constructor(new t.array.constructor(p),1)),d}var q2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Ll={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var M0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Wr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var E0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,G2=[],V2=e=>{G2.push(e)},qt=e=>{for(let t of G2)t(e);E0&&window.parent.postMessage({isola:"v1",...e},location.origin)},yg={opening:!1};function U2(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(c),removeEventListener("message",p),o(r)},c=setTimeout(()=>{s||a()},2500);function p(d){d.origin!==location.origin||!d.data||(d.data.isola==="ack"?(s=!0,yg.opening=!!d.data.opening):d.data.isola==="go"&&(d.data.world instanceof Blob&&(r=d.data.world),a()))}addEventListener("message",p),qt({type:"hello",glb:e,build:t,bytes:n})})}function $2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new j),s=new Uint8Array(32),a=new j,c=new ye(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));if(x<0||x>31)return null;o.getY(m)<.99&&(r[x].add(a.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(m=>m!==8))return null;let p=new j(.006,0,.06),d=new Float32Array(32),h=new j,i=0,u=0,l=0;for(let m=0;m<r.length;m++){let x=Math.max(0,(m-2)/29),g=4*x*(1-x);r[m].multiplyScalar(1/s[m]).addScaledVector(p,Fo.smoothstep(x,.9,1)),m&&(a.subVectors(r[m],r[m-1]),d[m]=d[m-1]+a.length(),a.normalize(),h.addScaledVector(a,x-u),i+=a.y*(g-l)),u=x,l=g}if(Math.abs(i)<.01)return null;for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));c.setXYZ(m,Math.max(0,(x-2)/29),d[x],o.getY(m))}return t.setAttribute("cord",c),{eye:r[2],sag:h.divideScalar(i),tie:p}}var j2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,K2=`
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
`;var{sin:Ia,cos:z0,PI:Os,abs:Bo,min:Yt,max:Mt,hypot:Is,floor:Hl,sign:wg}=Math,rt=(e,t,n)=>new j(e,t,n),X2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},bg=1,Sg=2,Y2=3,Mg=4,Z2=5,Eg=6,Q2=7,J2=8,ep=9,tp=10,zg=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],kg={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},qa=e=>e<=0?0:e>=12?13:e+.5,Tg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],op=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Gs=(e,t)=>{if(e<0){let o=Gs(0,t),r=Gs(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Gs(12,t),r=Gs(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=kg[e?1:-1][t];return[o[0],.0175,o[1]]}let n=zg[Bo(e-6)][t];return[Tg[e],n[0],n[1]]},_g=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Gs(o-1,t))),jo=(e,t)=>{let n=Yt(12.99999,Mt(0,t*13)),o=Yt(11,Mt(0,n<1.5?0:Hl(n-.5))),r=qa(o),s=qa(o+1),a=s-r,c=(n-r)/a,p=_g[e],d=(h,i)=>{let u=h?qa(h)-qa(h-1):1.5,l=h<12?qa(h+1)-qa(h):1.5,m=(p[h+1][i]-p[h][i])/u,x=(p[h+2][i]-p[h+1][i])/l;return(m*l+x*u)/(u+l)};return[0,1,2].map(h=>{let i=p[o+1][h],u=p[o+2][h],l=d(o,h)*a,m=d(o+1,h)*a,x=c*c,g=x*c;return(2*g-3*x+1)*i+(g-2*x+c)*l+(3*x-2*g)*u+(g-x)*m})},Rg=(e,t)=>e<0?jo(0,t).map((n,o)=>2*n-jo(1,t)[o]):e>6?jo(6,t).map((n,o)=>2*n-jo(5,t)[o]):jo(e,t),Nn=(e,t)=>{let n=Yt(5,Hl(t)),o=t-n,r=[-1,0,1,2].map(s=>Rg(n+s,e));return[0,1,2].map(s=>op(r[0][s],r[1][s],r[2][s],r[3][s],o))},Vs=(e,t)=>{let o=Nn(Mt(0,e-.004),t),r=Nn(Yt(1,e+.004),t),s=Nn(e,Mt(0,t-.05)),a=Nn(e,Yt(6,t+.05)),c=rt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return rt(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(c).normalize().multiplyScalar(-1)},Dl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;jo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Fr=.027,k0=(e,t,n=Fr)=>{let o=Nn(e,t),r=Vs(e,t);return rt(o[0]-r.x*n,o[2]-r.y*n,Mt(.004,o[1]-r.z*n))},qs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;jo(6,r)[0]<e?t=r:n=r}return jo(6,(t+n)/2)},xo={x:.48,w:.05,y:.058,t:.0175};function np(e=!1){let{put:t,index:n,mesh:o}=ca(rt(1,1,1),e,900),[r,s]=X2.c,[a,c]=X2.axis,p=(b,w)=>w?rt(b.x*a-b.z*c,b.y,b.x*c+b.z*a):rt(r+b.x*a-b.z*c,.02+b.y,s+b.x*c+b.z*a),d=(b,w,v,S,y)=>y?n.push(b,v,w,b,S,v):n.push(b,w,v,b,v,S),h=(b,w)=>b*20+w,i=(b,w,v=0)=>{let S=Mt(0,Yt(1,(qs(Mt(-1.2,Yt(1.2,b)))[2]-w)/.2)),y=w<xo.y-.01?.3*Mt(0,1-Mt(0,Bo(Bo(b)-xo.x)-xo.w)/.07):0,f=.26*Mt(0,Yt(1,(Bo(b)-.8)/.25));return Mt(.25,1-.38*S-y-f*(.4+.6*S))},u=e?26:46,l=.0062;for(let b of[1,-1])for(let w=0;w<6;w++)for(let v of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],y=[],f=v?[...S.map(M=>[M,-Fr-l*.8*(1-M),0]),[1,-Fr-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...S.map(M=>[M+(M?0:.02),l*(1-M),0])];for(let[M,k,E]of f){let T=[];for(let A=0;A<=u;A++){let D=A/u,B=D,L=Yt(6,w+M),H=Nn(B,L),_=Vs(B,L),R=Yt(1,Yt(B,1-B)*14),P=v?k:k*R,C=rt(H[0]+_.x*P,H[2]+_.y*P,Mt(v?.003:0,H[1]+_.z*P)),F=rt(0,1,0).addScaledVector(_,-_.y).normalize(),V=v?E?F.clone():_.clone().multiplyScalar(-1):E?F.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();V.normalize(),C.z*=b,V.z*=b;let q=H[0],te=(M-.5)*2,X=Is(...jo(w+1,B).map((Y,re)=>Y-jo(w,B)[re]))/2;T.push(t(p(C),p(V,1),[q,te*X,E?1:0,h(v?Sg:bg,w+(b<0?6:0))],[X,1,1.2,v?i(q,H[2])*(E?.62:1):E?.5:1]))}y.push(T)}for(let M=0;M+1<y.length;M++){if(!v&&M===1)continue;let k=v&&M===y.length-2?b>0:b>0!=!!v;for(let E=0;E<u;E++)d(y[M][E],y[M+1][E],y[M+1][E+1],y[M][E+1],k)}}function m(b,w,v,S,y,{r:f=.004,caps:M=[1,1],shade:k=()=>1,h:E=null}={}){let T=e?1:2,A=4*(T+1),D=[],B=[];for(let C=0;C<=w;C++)B.push(v(C/w));let L=0,H=B.map(([C,F],V)=>{let q=B[Mt(0,V-1)][0],te=B[Yt(w,V+1)][0],X=te.clone().sub(q).normalize(),Y=F.clone().addScaledVector(X,-F.dot(X)).normalize();return[C,X,Y,X.clone().cross(Y)]}),_=B.reduce((C,F,V)=>C+(V?F[0].distanceTo(B[V-1][0]):0),0),R=(C,F)=>{let[V,q,te,X]=H[C],[Y,re]=E?E(C/w):[S,y],Z=[],oe=Yt(f,Y*.8,re*.8),$=F?oe*.45:0;for(let Q=0;Q<4;Q++)for(let ae=0;ae<=T;ae++){let ne=(Q+ae/T)*Os/2,ee=[1,-1,-1,1][Q],I=[1,1,-1,-1][Q],N=z0(ne),W=Ia(ne),G=ee*(Y-oe-$)+N*oe,J=I*(re-oe-$)+W*oe,ce=V.clone().addScaledVector(te,G).addScaledVector(X,J),le=te.clone().multiplyScalar(N).addScaledVector(X,W).addScaledVector(q,F*.8).normalize();Z.push(t(p(ce),p(le,1),[L-_/2,G,J,b],[Y,re,_/2,k(ce,le)]))}return Z},P=Yt(.0035,_/w*.3);for(let C=0;C<=w;C++)if(C&&(L+=B[C][0].distanceTo(B[C-1][0])),C===0&&M[0])D.push(R(0,-1)),H[0][0]=H[0][0].clone().addScaledVector(H[0][1],P),D.push(R(0,0));else if(C===w&&M[1]){let F=H[w][0].clone();H[w][0]=F.clone().addScaledVector(H[w][1],-P),D.push(R(w,0)),H[w][0]=F,D.push(R(w,1))}else D.push(R(C,0));for(let C=0;C+1<D.length;C++)for(let F=0;F<A;F++)d(D[C][F],D[C][(F+1)%A],D[C+1][(F+1)%A],D[C+1][F]);for(let C of[0,1])if(M[C]){let F=D[C?D.length-1:0],[V,q]=H[C?w:0],te=q.clone().multiplyScalar(C?1:-1),X=t(p(V),p(te,1),[(C?1:-1)*_/2,0,0,b],[S,y,_/2,k(V,te)]);for(let Y=0;Y<A;Y++)C?n.push(X,F[Y],F[(Y+1)%A]):n.push(X,F[(Y+1)%A],F[Y])}}let x=rt(0,0,1),g=rt(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],w=b.length-1,v=f=>{let M=Yt(w-1e-6,f*w),k=Hl(M),E=M-k,T=D=>b[Mt(0,Yt(w,D))];return[0,1].map(D=>op(T(k-1)[D],T(k)[D],T(k+1)[D],T(k+2)[D],E))},S=f=>.026+.012*Mt(0,Yt(1,(Bo(f)-.8)/.3)),y=f=>{let M=v(Mt(0,f-.01)),k=v(Yt(1,f+.01)),E=Is(k[0]-M[0],k[1]-M[1]);return[-(k[1]-M[1])/E,(k[0]-M[0])/E]};m(h(Q2,0),e?40:70,f=>{let M=v(f),k=y(f),E=S(M[0]);return[rt(M[0]+k[0]*E,M[1]+k[1]*E,0),x]},.0175,.03,{r:.006,h:f=>[.0175+.002*Mt(0,Bo(f-.5)*2-.93)/.07,S(v(f)[0])]});for(let f of[1,-1])m(h(Q2,f>0?1:2),9,M=>{let k=f>0?1:0,E=M*5.9+.05,T=Nn(k,E);return[rt(T[0]-f*(.04-.006*M),T[2]+.012*(1-M),0),x]},.023,.016,{r:.004,shade:M=>i(M.x,M.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,w)=>{let v=Dl(b);m(h(Y2,w),e?18:30,S=>{let y=S*2-1,f=Bo(y)*5.88,M=k0(v,f,Fr+.0085);if(f<.9){let k=k0(v,.9,Fr+.0085);M.y=Mt(M.y,k.y)}return M.z*=wg(y)||1,Bo(y)<.02&&(M.z=0),[M,rt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>i(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,w],v)=>{let S=y=>-.0585+.078*y*y+.002*Ia(v*2.1);m(h(Mg,v),e?6:12,y=>{let f=(y*2-1)*w;return[rt(f+.008*Ia(v*3),S(f),b*(1-.1*(f/w)**2)),x]},.048,.0065,{r:.0035,shade:(y,f)=>i(y.x,y.y+.03)*(f.y<-.3?.5:1)*(1-.22*Mt(0,(Bo(y.z)-.2)/.06))})});for(let b of[1,-1])m(h(Y2,b>0?10:11),e?10:18,w=>{let v=(w*2-1)*.74,S=Dl(v),y=3,f=6;for(let k=0;k<18;k++){let E=(y+f)/2;Nn(S,E)[2]<.029?y=E:f=E}let M=k0(S,y,Fr+.021);return M.y=.029,M.z*=b,[M,g]},.0125,.0065,{r:.003,shade:w=>i(w.x,w.y)});for(let b of[1,-1]){let w=Dl(b*xo.x),v=4,S=6;for(let f=0;f<18;f++){let M=(v+S)/2;Nn(w,M)[2]<xo.y?v=M:S=M}let y=k0(w,v,Fr+.004).z;m(h(J2,b>0?1:0),12,f=>[rt(b*xo.x,xo.y+.003*z0((f-.5)*Os),(f*2-1)*y),rt(1,0,0)],xo.w,xo.t,{r:.006,shade:(f,M)=>(M.y<-.3?.42:1)*(1-.34*Mt(0,(Bo(f.z)-.28)/.13))});for(let f of[1,-1]){let M=qs(b*xo.x);m(h(J2,2+(b>0?2:0)+(f>0?1:0)),6,k=>{let E=k*Os/2,T=M[2]-xo.y-.012;return[rt(b*xo.x,xo.y+xo.t+.004+T*(1-z0(E))*.92,f*(y-.004-.07*(1-Ia(E))+.01*k)),rt(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*Ia(k*Os)],shade:()=>.86})}}for(let b of[1,-1]){let w=(v,S,y)=>{let f=v,M=jo(6,f),k=Vs(f,5.9),E=Is(k.x,k.z)||1,T=rt(k.x/E,0,k.z/E);return rt(M[0]+T.x*S,M[2]+y,Mt(.012,M[1]+T.z*S)*b)};m(h(Z2,b>0?0:1),e?30:54,v=>{let S=Vs(v,5.9),y=Is(S.x,S.z)||1;return[w(v,-.0145,.0275),rt(S.x/y,.12,b*S.z/y)]},.0295,.0265,{r:.007,shade:(v,S)=>{let y=S.z*b<-.3;return S.y<-.4?.5:y?.74:1}}),m(h(Eg,b>0?0:1),e?30:54,v=>{let S=Vs(v,5.8),y=Is(S.x,S.z)||1;return[w(v,.0065,-.0165),rt(0,1,0).addScaledVector(rt(S.x/y,0,b*S.z/y),-.12)]},.0125,.0085,{r:.006,shade:(v,S)=>S.y<-.4?.72:1})}for(let[b,w,v]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,y=e?4:8,f=E=>Mt(.003,qs(b*E)[1]-.03),M=(E,T)=>qs(b*E)[2]+.03+.008*(1-T*T),k=[];for(let E=0;E<=S;E++){let T=w+(v-w)*E/S,A=[];for(let D=0;D<=y;D++){let B=D/y*2-1,L=E===0?.035*(1-B*B):.035*(1-B*B)*(1-E/S)**2;A.push(t(p(rt(b*(T+L),M(T,B),B*f(T))),p(rt(0,1,.06*B).normalize(),1),[b*(T+L),B*f(T),0,h(ep,b>0?0:1)],[f(T),1,1.3,1-.3*Mt(0,Bo(B)-.72)/.28]))}k.push(A)}for(let E=0;E<S;E++)for(let T=0;T<y;T++)d(k[E][T],k[E][T+1],k[E+1][T+1],k[E+1][T],b<0);m(h(ep,b>0?2:3),e?6:12,E=>{let T=E*2-1;return[rt(b*(w+.035*(1-T*T)),M(w,T)-.01,T*(f(w)+.006)),g]},.0125,.007,{r:.004,shade:(E,T)=>T.y<-.3?.5:.95})}for(let b of[1,-1]){let v=qs(.15),S=v[2]+.054,y=b*(v[1]-.016);m(h(Z2,b>0?2:3),4,M=>[rt(.15+(M-.5)*.17,S+.0045,y),x],.023,.0085,{r:.005});let f=M=>{let k=(M-.5)*1.36*Os;return rt(.15+.024*Ia(k)*(1+.1*Bo(M-.5)*2),S+.052-.03*z0(k),y)};m(h(tp,0),e?9:16,M=>[f(M),x],.0052,.0046,{r:.0044}),m(h(tp,1),2,M=>[rt(.15,S+.008+.016*M,y),x],.0064,.0064,{r:.006})}return o()}var rp=`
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
    c*=1.-(1.-smoothstep(.013,.030,px))*vec3(.70,.64,.55)*(1.-smoothstep(.014,.030+px*.9,hh));
    float run=smoothstep(.55,.85,bnNoise(vec2(o.x*38.,1.7))); c*=1.-.10*run*smoothstep(-.02,.08,hull.w)*vec3(.6,.9,1.);
  }
  return c*shade;
}
`;var at={c:{value:new j(0,.02,0)},axis:{value:new He(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function ap(e,t={value:.02}){at.level=t,e.then(n=>{at.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let c=a[0]-s[0],p=a[1]-s[1],d=c*c+p*p;d>o&&(o=d,r=[c,p])}at.axis.value.set(r[0],r[1]).normalize(),at.ready=!0}).catch(()=>{})}var Ga=e=>2*Math.PI/e;function sp(e,t=at.level.value){at.heave.value=t-.02+.02*Math.sin(e*Ga(4.3))+.008*Math.sin(e*Ga(3.1)+1.3),at.roll.value=.021*Math.sin(e*Ga(4.7)+.7)+.009*Math.sin(e*Ga(3.3)),at.pitch.value=.012*Math.sin(e*Ga(3.9)+2)+.005*Math.sin(e*Ga(5)+.4)}function ip(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&$2(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:at.c,uBoatAxis:at.axis,uBoatHeave:at.heave,uBoatRoll:at.roll,uBoatPitch:at.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=at.level);let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?j2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=c+(n?"":la+rp)+a.fragmentShader.replace("#include <opaque_fragment>",(o?K2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:On,cos:T0,PI:Ag,abs:Us,min:cp,max:lp}=Math,xn=(e,t,n)=>new j(e,t,n),Bl=Ag*2,Ko={s:[-2.735,2.7],t:.446,top:.342,thick:.058},gn={t:.335,w:.083,y:[.118,.283]},In={t:.372,w:.078,y:[.34,.418]},mr={r:.086,top:.876,foot:-1.25},Nr={r:.097,top:.868,tie:.735},Pl={s:.092,t:.052,foot:-1.15},zo={s:.128,w:.04,y:[.04,.116],t:.7},pr={s:-2.894,w:.146,t:.392,top:.186},fp=200,Cl=150,Wl=100,Lg=()=>{let e=[],[t,n]=Ko.s,o=29,r=t,s=Array.from({length:o},(p,d)=>.15+.062*or(d+3)),a=Array.from({length:o-1},(p,d)=>.007+.01*or(d+71)),c=(n-t-a.reduce((p,d)=>p+d,0))/s.reduce((p,d)=>p+d,0);return s.forEach((p,d)=>{e.push({s:r+p*c/2,w:p*c/2,k:d}),r+=p*c+(a[d]||0)}),e};function up(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=ca(xn(1,1,1),e,fp),[a,c]=pt.centre,[p,d]=pt.axis,h=xn(p,0,d),i=xn(-d,0,p),u=xn(0,1,0),l=(w,v,S)=>xn(a+p*w-d*v,S,c+d*w+p*v),m=1;for(let w of[-1,1])t(m++,l(Ko.s[0]+.035,w*gn.t,(gn.y[0]+gn.y[1])/2),l(Ko.s[1]-.04,w*gn.t,(gn.y[0]+gn.y[1])/2),u,(gn.y[1]-gn.y[0])/2,gn.w,{rows:14,r:.012,dark:(v,S)=>v>.02?.62:S*w>0?.8:.92});m=10;for(let{s:w,w:v,k:S}of Lg()){let y=k=>or(S*7+k)-.5,f=Ko.top-Ko.thick/2+.004*y(1),M=Ko.t;t(m++,l(w+.006*y(2),-M+.02*y(3),f+.003*y(4)),l(w-.006*y(2),M+.02*y(5),f-.003*y(4)),h,v,Ko.thick/2,{rows:9,r:.009,dark:(k,E,T,A)=>Us(T)>M-.014?.5:(Us(A)>.5?.5:1)*(E>0?.55:1)*(1-.3*lp(0,cp(1,(Us(T)-.25)/.05)))})}m=50;for(let w of[-1,1]){let v=w<0?.42:-.36,S=(In.y[0]+In.y[1])/2;for(let[y,f]of[[Ko.s[0]-.012,v-.004],[v+.004,Ko.s[1]+.012]]){let M=or(m*3)-.5;t(m++,l(y,w*In.t+.006*M,S),l(f,w*In.t-.006*M,S+.003*M),i,In.w,(In.y[1]-In.y[0])/2,{rows:16,r:.013,dark:(E,T)=>T>.01?.66:1});let k=Math.round((f-y)/.85);for(let E=0;E<k;E++)n(l(y+(f-y)*(E+.5)/k+.05*(or(m*5+E)-.5),w*In.t,In.y[1]-6e-4),u,m*9+E-450)}}m=60;for(let w of[-1,1])for(let v of[-1,1])t(m++,l(w*pt.end[0],v*pt.end[1],Pl.foot),l(w*pt.end[0],v*pt.end[1],gn.y[0]+.004),h,Pl.s,Pl.t,{rows:6,r:.012,dark:(S,y,f)=>f>.52?.62:1});for(let w of[-1,1])t(m++,l(w*zo.s,-zo.t-.012*w,(zo.y[0]+zo.y[1])/2),l(w*zo.s,zo.t-.01*w,(zo.y[0]+zo.y[1])/2),h,zo.w,(zo.y[1]-zo.y[0])/2,{rows:9,r:.01,dark:(v,S,y)=>Us(y)<.44?.52:1});let x=60;for(let w of[-1,1])for(let v of[-1,1])n(l(w*(zo.s+zo.w-4e-4),v*pt.middle,.078),h.clone().multiplyScalar(w),x++);m=66,t(m++,l(Ko.s[0]+.023,-.417,.112),l(Ko.s[0]+.023,.417,.112),u,.171,.02,{rows:4,r:.006,dark:w=>w>.15?.5:w<-.02?.7:.88}),t(m++,l(pr.s,-pr.t,pr.top-.12),l(pr.s-.008,pr.t-.012,pr.top-.124),h,pr.w,.12,{rows:4,r:.017,wear:1.4,dark:(w,v)=>w>pr.w-.03?.56:v>.02?.74:1}),m=Wl;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((w,v)=>t(m++,l(0,w*pt.middle,mr.foot),l(g[v][0],w*pt.middle+g[v][1],mr.top-.02*v),h,mr.r,mr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,y,f)=>{let M=(mr.foot+mr.top)/2+f;return M<.42&&M>.1&&y*w<0?.74:1}}));let[z,b]=pt.mooring;t(m++,l(z,b,mr.foot),l(z-.004,b+.006,Nr.top),h,Nr.r,Nr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(w,v,S)=>{let y=(mr.foot+Nr.top)/2+S;return Us(y-Nr.tie+.03)<.075?.66:1}});{let v=e?40:76,S=e?5:8,y=Nr.r*.985+.0135*.82,f=2.62,M=Math.atan2(.48-b,2.645-z),k=[],E=0,T=null,A=null;for(let L=0;L<=v;L++){let H=L/v,_=M-H*f*Bl,R=xn(z+T0(_)*(y+.004*On(H*40)),b+On(_)*(y+.004*On(H*40)),Nr.tie-.003-H*f*.0135*1.92+.004*On(_*2+1));k.push(R)}{let L=k[v],H=M-f*Bl,_=xn(T0(H),On(H),0),R=xn(On(H),-T0(H),0);for(let P=1;P<=10;P++){let C=P/10;k.push(L.clone().addScaledVector(_,.016*On(C*2.4)).addScaledVector(R,.04*On(C*1.6)).add(xn(0,0,-.19*C*(.45+.55*C))))}}let D=[];k.forEach((L,H)=>{let _=l(L.x,L.y,L.z),R=k[cp(H+1,k.length-1)],P=k[lp(H-1,0)],C=l(R.x,R.y,R.z).sub(l(P.x,P.y,P.z)).normalize(),F=xn(0,0,0);A=(A||u.clone()).addScaledVector(C,-(A||u).dot(C)).normalize(),F.crossVectors(C,A),T&&(E+=_.distanceTo(T)),T=_;let V=H===k.length-1,q=H>k.length-3?1.22:1;for(let te=0;te<S;te++){let X=te/S*Bl,Y=A.clone().multiplyScalar(T0(X)).addScaledVector(F,On(X));D.push(o(_.clone().addScaledVector(Y,.0135*(V?.55:q)),Y,[E,X,0,Cl],[.0135,.0135,1,H<v?.86:1]))}});for(let L=0;L+1<k.length;L++)for(let H=0;H<S;H++){let _=D[L*S+H],R=D[L*S+(H+1)%S],P=D[(L+1)*S+H],C=D[(L+1)*S+(H+1)%S];r.push(_,R,P,R,C,P)}let B=(k.length-1)*S;for(let L=1;L+1<S;L++)r.push(D[B],D[B+L+1],D[B+L])}return s()}var Dg=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${fp-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Cl-.5}&&id<${Cl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Wl-.5}&&id<${Wl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function dp(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Of+la+Dg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function mp(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,c=.31,p=a+c,d=0;for(let h=0;h<o.count;h++){let i=o.getY(h)*s[5]+s[13];if(i>p||i<a-.002)continue;let u=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],l=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],m=a-t(u,l)+.045;if(!(m<=0||m>.61)){if(o.setY(h,o.getY(h)-m*(p-i)/(c*s[5])),r){let x=r.getX(h),g=r.getY(h)/(1+m/c),z=r.getZ(h),b=1/Math.max(1e-4,Math.sqrt(x*x+g*g+z*z));r.setXYZ(h,x*b,g*b,z*b)}d++}}return d&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),d}function pp(e,t,n,o,r,s){let a=e.position,c=e._root3q,p=o.elements,d=a.array,h=c.array;if(!(d instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let i=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,u=a.offset||0,l=n.x/32767,m=n.y/32767,x=n.z/32767,g=p[0]/32767,z=p[5]/32767,b=p[10]/32767,w=r<=2.04?[2.04]:[1,4,8];function v(S,y,f,M,k,E,T){for(let A=S;A<y;A++){let D=t[A],B=t[A+1];if(D===B)continue;let L=h[D*4+3]*(8/32767);if(!L)continue;let H=p[12]+h[D*4]*g,_=p[13]+h[D*4+1]*z,R=p[14]+h[D*4+2]*b,P=(h[4*D]+32768>>11)*32+(h[4*D+2]+32768>>11),C=f[P];if(!C){C=new Float64Array(2+w.length*4);for(let Z=0;Z<C.length;Z+=2)C[Z]=1/0,C[Z+1]=-1/0;f[P]=C,C.number=M.push(C)-1}T[A-S]=C.number,k[0]=Math.min(k[0],H),k[2]=Math.min(k[2],R),E[0]=Math.max(E[0],H),E[2]=Math.max(E[2],R);let F=0,V=0,q=0,te=0,X=0,Y=0;for(let Z=D*i+u,oe=B*i+u;Z<oe;Z+=i){let $=d[Z],Q=d[Z+2];F=Math.min(F,$),V=Math.max(V,$),q=Math.min(q,Q),te=Math.max(te,Q);let ae=d[Z+1];X=Math.min(X,ae),Y=Math.max(Y,ae)}let re=m*Math.min(1,L);C[0]=Math.min(C[0],_+X*re),C[1]=Math.max(C[1],_+Y*re);for(let Z=0;Z<w.length;Z++){let oe=Math.min(L,w[Z]),$=2+Z*4;C[$]=Math.min(C[$],H+F*l*oe),C[$+1]=Math.max(C[$+1],H+V*l*oe),C[$+2]=Math.min(C[$+2],R+q*x*oe),C[$+3]=Math.max(C[$+3],R+te*x*oe)}}}return(S,y)=>{let f=[],M=w.map(()=>[]),k=[1/0,0,1/0],E=[-1/0,0,-1/0],T=new Uint16Array(y-S);v(S,y,[],f,k,E,T);for(let A of f)for(let D=0;D<w.length;D++){let B=new et,L=2+D*4;B.min.set(A[L]-.39,A[0]-.19,A[L+2]-.39),B.max.set(A[L+1]+.39,A[1]+.02,A[L+3]+.39),M[D].push(B)}return{min:k,max:E,groups:M,knobs:s,tileOf:T}}}var hp={path_shale:.08,path_grass:.07,rod_fittings:.08},$s=[],Va=new wo;function vp(e){return $s.length=0,e.traverse(t=>{t.isMesh&&(hp[t.name]||t.userData.within)&&$s.push(t)}),$s}function Fl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Va.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Va.center.x-t.x,Va.center.z-t.z)-Va.radius>e.userData.within:Va.center.distanceTo(t)-Va.radius>hp[e.name]*n}function xp(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,c=()=>null){let p=new Ae,d=new Qt,h=[],i=new Ae,u=new Qt,l=new j,m=new He,x=0,g=[];function z(M,k,E,T){let A=g[x-1]||={at:new Ae().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&A.look&&A.at.equals(M)&&A.block===E&&A.bank===T&&(!E||E.solid)||(A.n++,A.at.copy(M),A.look=k,A.block=E,A.bank=T),A.n}let b=Bi(new Ae);function w(){for(;h.length;)h.pop().isolaOccluded=!1}function v(M,k=!1){if(s)for(let E of s.bodies)E.mesh.isolaRanges=!k&&M>0&&E.shown?.[M-1]||null;for(let E of t)E.mesh.isolaRanges=M>0&&E.runs?.[M-1]?.live?E.runs[M-1]:null}let S=e.onBeforeRender,y=e.onAfterShadows,f=e.onAfterRender;return e.onBeforeRender=function(M,k,E){S.apply(this,arguments),x++;let T=n.bladeView!==!1&&!n.lodRangeOff&&E.isPerspectiveCamera&&!E.isArrayCamera;T&&d.setFromProjectionMatrix(p.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse));let A=T&&n.houseHides!==!1?o(E):null,D=T&&n.bankHides!==!1?c(E):null,B=D?A?{hides:R=>D.hides(R)||A.hides(R)}:D:A,L=T&&s?a(E):null,H=z(p,T,A,D);for(let R of t){let{mesh:P,c:C,width:F}=R;if(!C.cells)continue;let V=(R.runs||=[])[x-1]||={starts:new Int32Array(C.cells.first.length),counts:new Int32Array(C.cells.first.length),count:0,live:!1};if(V.live=!n.lodRangeOff,!V.live||!P.visible||P.isolaOccluded)continue;let q=C.cells.groups[F];(V.sight!==H||V.boxes!==q||V.culled!==P.frustumCulled||!bu(V.pass,R.pass))&&(Su(R,q,T&&P.frustumCulled?d:null,P.frustumCulled?B:null,V),V.sight=H,V.boxes=q,V.culled=P.frustumCulled,V.pass=R.pass),!V.count&&T&&P.frustumCulled&&(P.isolaOccluded=!0,h.push(P))}let _=null;if(s)for(let R of s.bodies){let{mesh:P}=R,C=R.shown||=[];T&&R.frame&&R.frame!==_&&(_=R.frame,u.setFromProjectionMatrix(i.copy(R.frame).invert().premultiply(p)),M?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(E.matrixWorld).applyMatrix4(R.frame),l.grain=Eu.px/(.5*E.projectionMatrix.elements[5]*M.getDrawingBufferSize(m).y)):l.grain=0),T&&P.userData.early&&P.visible&&P.onBeforeRender(M,k,E);let F=T&&n.bodyRuns!==!1&&P.visible&&!P.isolaOccluded?s.pass(R,x-1,R.frame?u:d,R.indoors?L:R.house&&A?.solid?n.houseSelf===!1?null:A.self||null:A,R.frame?l:null,L||A&&!A.solid?0:H):null;C[x-1]=F,F&&!F.count&&(P.isolaOccluded=!0,h.push(P))}if(T&&$s.length&&M?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(E.matrixWorld);let R=.5*Math.abs(E.projectionMatrix.elements[5])*(M.getRenderTarget()?.height||M.getDrawingBufferSize(m).y);for(let P of $s)P.visible&&!P.isolaOccluded&&Fl(P,l,R)&&(P.isolaOccluded=!0,h.push(P))}if(A?.solid)for(let{mesh:R,drift:P}of r())R.visible&&!R.isolaOccluded&&R.geometry.boundingBox&&A.hides(b.local(R,P))&&(R.isolaOccluded=!0,h.push(R));v(x,!0)},e.onAfterShadows=function(){w(),v(x),y&&y.apply(this,arguments)},e.onAfterRender=function(){f&&f.apply(this,arguments),x=Math.max(0,x-1),v(x)},()=>{w(),x=0,v(0)}}var Hg=e=>e!==0&&(e&1)===0,gp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,yp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function wp(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(a+.02)/s.y);return a}function bp(e,t,n,o,r){let s=1/0,a=-1/0;for(let p=t;p<t+n;p++){let d=e.getY(p);d<s&&(s=d),d>a&&(a=d)}let c=o+s*r;return c>.03&&c<1&&(a-s)*r>.02?c+.02:0}function Sp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let c=t;c<t+n;c++){let p=e.getY(c);p<s&&(s=p),p>a&&(a=p)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function Mp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,c=s-6,p=s-3,d=0,h=0;for(let u=0;u<3;u++){let l=e[s+u]+e[a+u]-e[c+u]-e[p+u],m=e[a+u]-e[s+u];d+=l*l/4,h+=m*m}let i=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(d)));for(let u=0;u<3;u++){let l=(e[s+u]+e[a+u])/2,m=l+i*(l-(e[c+u]+e[p+u])/2),x=.03*(e[a+u]-e[s+u]);e[s+u]=o(m-x),e[a+u]=o(m+x)}}}var Bg=.27,Pg=.23,Nl=.22;function Ep(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!Hg(t[a*4+3])){a++;continue}let c=a*3;a+=8;let p=0,d=0,h=!1,i=0,u=0,l=0,m=0,x=0,g=0;for(let S=0;S<4;S++){let y=c+S*6,f=e[y+3]-e[y],M=e[y+4]-e[y+1],k=e[y+5]-e[y+2],E=(e[y]+e[y+3])/2,T=(e[y+1]+e[y+4])/2,A=(e[y+2]+e[y+5])/2;s[S]=Math.sqrt(f*f+M*M+k*k),s[S]>d&&(d=s[S]),S&&(p+=Math.sqrt((E-m)**2+(T-x)**2+(A-g)**2),f*i+M*u+k*l<0&&(h=!0)),i=f,u=M,l=k,m=E,x=T,g=A}if(!p||!h&&d<=Bg*p&&s[3]<=Nl*1.6*d)continue;r++;let z=Math.min(1,Pg*p/d),b=0,w=0,v=0;for(let S=0;S<4;S++){let y=c+S*6,f=(e[y+3]-e[y])*b+(e[y+4]-e[y+1])*w+(e[y+5]-e[y+2])*v<0?-1:1,M=f*.5*z*(S===3&&s[3]>Nl*d?Nl*d/s[3]:1);for(let k=0;k<3;k++){let E=(e[y+k]+e[y+k+3])/2,T=M*(e[y+k+3]-e[y+k]);e[y+k]=Math.round(E-T),e[y+k+3]=Math.round(E+T)}b=e[y+3]-e[y],w=e[y+4]-e[y+1],v=e[y+5]-e[y+2]}}return r}async function zp(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let p=e.getX(c);r[c+1]=r[c]+p,s[c]=Math.round(t.getX(c)*65535),(!n||s[c]<32768||s[c]===65535)&&(a+=p)}return{fileStart:r,bph:s,capacity:a}}async function kp(e,t,n,o,r=!1){let s=e.position,a=e.color,c=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!c?.normalized||s.itemSize!==3||a.itemSize!==3||c.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||c.isInterleavedBufferAttribute||s.count!==a.count||s.count!==c.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let p=s.array,d=a.array,h=c.array,i=t.length-1,u=t[i],l=r||u===s.count,m=l?p:new Int16Array(3*u),x=l?d:new Uint8Array(4*u);function g(z,b){let w=3*t[z],v=4*t[z];for(let S=z;S<b;S++){let y=4*t[S+1];for(let f=4*n[S];v<y;f+=4)m[w++]=p[f],m[w++]=p[f+1],m[w++]=p[f+2],x[v++]=d[f],x[v++]=d[f+1],x[v++]=d[f+2],x[v++]=h[f]}}for(let z=0;z<i;z+=8192)z&&await o(),g(z,Math.min(z+8192,i));return{position:new ye(m.subarray(0,3*u),3,!0),paint(z,b,w){let v=new mf(x.subarray(4*b,4*w),4);z.setAttribute("color",new os(v,3,0,!0)),z.setAttribute("_height4",new os(v,1,3,!0))}}}var Cg=2.823529411764706,Wg=2,Fg=130,Ol=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Tp(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:c,phase:p,pos:d,hf:h,col:i}=e,u=new Uint32Array(r+1),l=new Map,m=new Map;for(let S=0;S<r;S++)u[S+1]=u[S]+s[S];let x=S=>a[S]*16+s[S],g=(S,y)=>(S+512)*1024+y+512,z=S=>[c[S*3]*1,c[S*3+2]*.68];for(let S=0;S<r;S++)if(p[S]<t){let[y,f]=z(S),M=g(Math.floor(y/256),Math.floor(f/256)),k=l.get(M);k||l.set(M,k=[]),k.push(S),k=m.get(x(S)),k||m.set(x(S),k=[]),k.push(S)}let b=new Float32Array(r);for(let S=0;S<r;S++)if(p[S]<t){let y=255;for(let f=u[S];f<u[S+1];f++)y=Math.min(y,h[f*4]);b[S]=y*Cg}let w=(S,y,f)=>{let M=c[S*3+1]*.033,k=Math.floor(y/256),E=Math.floor(f/256),T=0,A=0;for(let D=k-1;D<=k+1;D++)for(let B=E-1;B<=E+1;B++)for(let L of l.get(g(D,B))||[]){if(b[L]>600)continue;let H=c[L*3]*1-y,_=c[L*3+2]*.68-f,R=1/(H*H+_*_+900);T+=R*(c[L*3+1]*.033-b[L]),A+=R}return A?M-T/A:0},v=0;for(let S=0;S<r;S++){if(p[S]<t||p[S]>=o)continue;let[y,f]=z(S),M=Ol(n+S),k=Ol(n+S+1540483477),E=M*6.283185307179586,T=380+380*k,A=y+T*Math.cos(E),D=f+T*Math.sin(E),B=x(S),L=-1,H=1/0,_=Math.floor(A/256),R=Math.floor(D/256),P=w(S,y,f);if(P>Fg)continue;for(let Y=0;Y<=3&&(Y-1)*256<H;Y++)for(let re=_-Y;re<=_+Y;re++)for(let Z=R-Y;Z<=R+Y;Z++)if(Math.max(Math.abs(re-_),Math.abs(Z-R))===Y)for(let oe of l.get(g(re,Z))||[]){if(x(oe)!==B)continue;let $=Math.hypot(c[oe*3]*1-A,c[oe*3+2]*.68-D)+Wg*Math.abs(b[oe]-P);$<H&&(H=$,L=oe)}if(L<0){let Y=m.get(B);if(!Y)continue;L=Y[Math.floor(k*Y.length)]}let C=(Ol(n+S+461845907)-.5)*.9,F=Math.cos(C),V=Math.sin(C),q=u[S]*4,te=u[L]*4,X=s[S]*4;for(let Y=0;Y<X;Y+=4){let re=d[te+Y],Z=d[te+Y+2];d[q+Y]=Math.round(F*re+V*Z),d[q+Y+1]=d[te+Y+1],d[q+Y+2]=Math.round(F*Z-V*re),h[q+Y]=h[te+Y],i[q+Y]=i[te+Y],i[q+Y+1]=i[te+Y+1],i[q+Y+2]=i[te+Y+2]}v++}return v}var Vl="ISOLA_meadow_codec",Ng=843271497,ql=11,_0=1<<ql,_p=1<<23,R0=64,Gl=R0+88,Og=0,Ig=1,qg=11,Gg=12,Vg=13,Ug=14,$g=24,Dp=32,Hp=Dp+128,Bp=Hp+64,Pp=Bp+48,Rp=Pp+8;var Ap=e=>e>>>1^-(e&1),jg=255/720,Cp=8192,B0=32768,Kg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function A0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function D0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function L0(e,t,n,o,r){let s=D0(e,t,n,r),a=n-.5-s*o,c=n+.5-s*o,p=a>e[t]?a:e[t],d=c<e[t+1]?c:e[t+1];return p<d?(e[t]=p,e[t+1]=d,!0):(e[t]=a,e[t+1]=c,!1)}var Xg=(e,t)=>e>>t&1&&e>>t+1===0;function Il(e,t,n,o,r,s,a){let c=new Float64Array(2),p=!1;for(let d=0;d<n;d++){if(Xg(a,d))continue;if(!p){A0(c,0,e[(t+d)*4+o]),p=!0;continue}let h=e[(t+d)*4+o],i=D0(c,0,h,s),u=Math.round(i*r+c[0]),l=Math.round(i*r+c[1]);if(h!==u&&(h!==l||l===u)||!L0(c,0,h,r,s))return 0}return 1}function Yg(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function Zg(e,t,n,o){let{nb:r,cnt:s,pat:a,root:c}=n,p=0,d=0,h=0;for(let u=0;u<r;u++){if(o.upTo&&n.phase[u]>=o.upTo)continue;let l=s[u]=e.res(Og,8,s[u]);a[u]=e.res(Ig+(l<9?l:9),0,a[u]),p=c[u*3]=e.res(qg,p,c[u*3]),d=c[u*3+1]=e.res(Gg,d,c[u*3+1]),h=c[u*3+2]=e.res(Vg,h,c[u*3+2])}let i=new Uint32Array(r+1);for(let u=0;u<r;u++)i[u+1]=i[u]+s[u];Lp(e,n,o,i,!0),t&&Lp(t,n,o,i,!1)}function Lp(e,t,n,o,r){let{nb:s,cnt:a,pat:c,phase:p,pos:d,hf:h,col:i}=t,u=e.enc,l=n.w,m=n.cw,x=n.cs,g=[n.step[0],n.step[2],n.step[1]],z=g.map(E=>1/E),b=new Float64Array(24),w=new Float64Array(32),v=new Float64Array(6),S=new Float64Array(3),y=[];for(let E of Object.keys(l)){let T=new Float64Array(256);l[E].forEach((A,D)=>{A&&A.forEach((B,L)=>B.forEach((H,_)=>{T[(D*4+L)*8+_]=H}))}),y[E]=T}let f=128,M=128,k=128;for(let E=0;E<s;E++){if(p[E]<Cp!==r)continue;let T=o[E],A=a[E],D=c[E],B=D===0&&A===8?0:1,L=y[D],H=m[D],_=e.res(Ug+(A<9?A:9),3,u?Yg(h,T,A):0),R=e.res($g+B,5,u?Il(d,T,A,0,g[0],z[0],_)|Il(d,T,A,1,g[1],z[1],_)<<1|Il(d,T,A,2,g[2],z[2],_)<<2:0),P=0,C=0,F=0,V=!1;for(let X=0;X<A;X++){let Y=(T+X)*4,re=_>>X&1,Z=re&&_>>X+1===0,oe=Dp+(B*8+(X<7?X:7))*8;if(Z)d[Y]=e.res(oe+6,-P,d[Y]),d[Y+2]=e.res(oe+6,-F,d[Y+2]),d[Y+1]=e.res(oe+6,-C,d[Y+1]);else{if(X===0)S[0]=0,S[1]=0,S[2]=0;else if(L){let ne=b[0],ee=b[1],I=b[2],N=X*32;for(let W=1;W<X;W++){let G=w[W*4],J=w[W*4+1],ce=w[W*4+2],le=L[N+W-1],he=L[N+8+W-1];ne+=le*G-he*ce,I+=le*ce+he*G,ee+=L[N+16+W-1]*J+L[N+24+W-1]*w[W*4+3]}S[0]=ne,S[1]=ee,S[2]=I}else S[0]=b[(X-1)*3],S[1]=b[(X-1)*3+1],S[2]=b[(X-1)*3+2];for(let ne=0;ne<3;ne++){let ee=Y+ne;if(V&&R>>ne&1){let I=g[ne],N=e.res(oe+3+ne,D0(v,ne*2,S[ne],z[ne]),u?D0(v,ne*2,d[ee],z[ne]):0),W=N*I+v[ne*2],G=N*I+v[ne*2+1],J=Math.round(W),ce=Math.round(G);if(J===ce)d[ee]=J;else{let le=(J+.5-W)/(G-W),he=le<0?0:le>=1?7:Math.floor(le*8);d[ee]=J+e.res(Pp+he,0,d[ee]-J)}}else d[ee]=e.res(oe+ne,Math.round(S[ne]),d[ee])}}let $=d[Y],Q=d[Y+1],ae=d[Y+2];if(b[X*3]=$,b[X*3+1]=Q,b[X*3+2]=ae,X){let ne=$-b[0],ee=ae-b[2];w[X*4]=ne,w[X*4+1]=Q-b[1],w[X*4+2]=ee,w[X*4+3]=Math.sqrt(ne*ne+ee*ee)}re&&(P+=$,C+=Q,F+=ae),!Z&&(V?(R&1&&L0(v,0,$,g[0],z[0]),R&2&&L0(v,2,Q,g[1],z[1]),R&4&&L0(v,4,ae,g[2],z[2])):(A0(v,0,$),A0(v,2,Q),A0(v,4,ae),V=!0))}let q=-1;for(let X=0;X<A;X++){let Y=(T+X)*4,re=_>>X&1,Z=Hp+(B*8+(X<7?X:7))*4,oe;if(re&&q>=0)oe=e.res(Z,q,h[Y]);else{let $=-1,Q=-1;for(let ne=X-1;ne>=0;ne--){let ee=h[(T+ne)*4];if(ee>0&&ee<255){$=ne;break}Q<0&&(Q=ne)}let ae=$>=0?1:2;if($<0&&($=Q),$>=0){let ne=Math.round(h[(T+$)*4]+jg*(b[X*3+1]-b[$*3+1]));ne=ne<0?0:ne>255?255:ne,oe=e.res(Z+ae,ne,h[Y])}else oe=e.res(Z+3,0,h[Y])}h[Y]=oe,re&&q<0&&(q=oe)}let te=T*4;for(let X=0;X<A;X++){let Y=(T+X)*4,re=B*8+(X<7?X:7),Z=Bp+re*3,oe=H&&H[X],$,Q,ae;if(X===0)$=M,Q=f,ae=k;else if(oe){let G=i[te],J=i[te+1],ce=i[te+2],le=oe[0],he=oe[1],K=oe[2];Q=G+le[X-1],$=J+he[X-1],ae=ce+K[X-1];for(let ie=1;ie<X;ie++){let fe=te+ie*4;Q+=le[ie-1]*(i[fe]-G),$+=he[ie-1]*(i[fe+1]-J),ae+=K[ie-1]*(i[fe+2]-ce)}}else Q=i[Y-4],$=i[Y-3],ae=i[Y-2];let ne=e.res(Z+1,Math.round($),i[Y+1]),ee=ne-$,I=x[re],N=e.res(Z,Math.round(Q+I[0]*ee),i[Y]),W=e.res(Z+2,Math.round(ae+I[1]*ee),i[Y+2]);i[Y]=N,i[Y+1]=ne,i[Y+2]=W,X===0&&(f=N,M=ne,k=W)}}}function Wp(e){let t=0,n=()=>{let a=0,c=0,p;do p=e[t++],a+=(p&127)*2**c,c+=7;while(p&128);return a},o=new Uint32Array(Rp*Gl),r=new Uint8Array(Rp*_0),s=n();for(let a=0;a<s;a++){let c=n(),p=n(),d=0,h=0;for(let i=0;i<p;i++){d+=n();let u=n();o[c*Gl+d]=u|h<<16,r.fill(d,c*_0+h,c*_0+h+u),h+=u}}return{fc:o,lut:r}}var H0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&_0-1,s=this.lut[t<<ql|r],a=this.fc[t*Gl+s];if(o=(a&65535)*(o>>>ql)+r-(a>>>16),o<_p){let d=this.buf;do o=(o<<8|d[this.p++])>>>0;while(o<_p)}if(this.x=o,s<R0)return n+Ap(s);let c=s-R0,p=c>>2;return n+Ap(((4|c&3)<<p|this.raw(p))+R0-4)}};function Fp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Ng)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Qg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Np(e,t,n,o,r,s=!1){let a=Qg(n.nb,n.nv);for(let c=0;c<n.nb;c++)a.phase[c]=Kg(n.b0+c);return Zg(new H0(e,o.rans,o.bits),r?new H0(e,r.rans,r.bits):null,a,t),s&&!r&&Tp(a,Cp,n.b0,s===!0?65536:s),Jg(a)}var Op={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Jg(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function Ul(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},c=null;if(n){let p=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:p.subarray(o.b,o.b+o.bRans),bits:p.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:c}}function $l(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function Ip({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:c,footprint:p,half:d,maxWidth:h,knobs:i,rootQuant:u,windify:l,breathe:m,expanded:x}){let g=e.geometry,z=o.geometry||o.children[0]?.geometry,b=g.userData||{};qt({type:"stage",stage:"expanding"});let w=b.patterns||[],v={root:z.attributes.position,col:z.attributes.color||null,ph:z.attributes._phase,cnt:z.attributes._count,pat:z.attributes._pattern},S=!!g.attributes.color,y=v.root.count,f=g.attributes.position.count,M=performance.now();o.updateWorldMatrix(!0,!1);let k=(o.geometry?o:o.children[0]).matrixWorld,E=new j,T=Uint16Array.from({length:y},(K,ie)=>v.pat.getX(ie)),A=w.map(K=>K.join()===Hi),D=w.map(K=>K.length/3),B=w.map(K=>K.join()===Hi?vu:K),L=lu(g,e.scale,s,c,p),H=d,{fileStart:_,bph:R,capacity:P}=await zp(v.cnt,v.ph,H,m),C=new Int16Array(P*4),F=S?null:new Uint8Array(P*3),V=new Uint16Array(P),q=0,te=w.map(K=>yp(Math.max(...K)+1,K,Hi)),X=[],Y=[],re=new Uint32Array(y+1),Z=new Float32Array(y*3);for(let K=0;K<y;K++){(K&16383)===0&&K&&await m({type:"stage",stage:"expanding",frac:.6*K/y});let ie=Math.round(v.root.getX(K)*32767),fe=Math.round(v.root.getY(K)*32767),ve=Math.round(v.root.getZ(K)*32767);E.set(ie,fe,ve).divideScalar(32767).applyMatrix4(k),Z[K*3]=E.x,Z[K*3+1]=E.y,Z[K*3+2]=E.z;let xe=_[K+1]-_[K],be=R[K];if(re[K]=q,R[K]=be===65535?0:be,H&&R[K]>=B0)continue;let ke=L(E.x,E.y,E.z,_[K],xe,R[K]/65535),Me=ke?xe:H?0:xe&1;if(!Me)continue;let De=ke?iu(E.x,E.y,E.z,s,a,g.attributes.position,_[K],e.scale):0;ke&&!te[T[K]]&&(De-=bp(g.attributes.position,_[K],xe,E.y+De-a(E.x,E.z),e.scale.y)),ke&&te[T[K]]&&(X.push(q),Y.push(xe),wp(g.attributes.position,_[K],xe,E.y,a(E.x,E.z),e.scale)),ke&&(De-=Sp(g.attributes.position,_[K],xe,E.y+De-a(E.x,E.z),e.scale.y));let Ne=fe+Math.round(De*(32767/k.elements[5])),ct=gp(ke,xe===8&&A[T[K]]);for(let ut=0;ut<Me;ut++){let zt=(q+ut)*4;C[zt]=ie,C[zt+1]=Ne,C[zt+2]=ve,C[zt+3]=ct,V[q+ut]=be}if(F){let ut=Math.round(v.col.getX(K)*255),zt=Math.round(v.col.getY(K)*255),ge=Math.round(v.col.getZ(K)*255);for(let Fe=0;Fe<Me;Fe++)F[(q+Fe)*3]=ut,F[(q+Fe)*3+1]=zt,F[(q+Fe)*3+2]=ge}q+=Me}re[y]=q,_[y]!==f&&console.warn("meadow repack: vertex count mismatch",_[y],f);let oe=K=>re[K+1]>re[K]&&C[re[K]*4+3]!==0;{let K=new j,ie=new jt,fe=new j;k.decompose(K,ie,fe),Math.abs(ie.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),u.c.value.copy(K),u.h.value.copy(fe)}g.attributes._height&&!g.attributes._height4&&(g.setAttribute("_height4",g.attributes._height),g.deleteAttribute("_height"));let $={},Q=K=>{let ie=K.isInterleavedBufferAttribute?K.data.array:K.array,fe=K.itemSize,ve=K.isInterleavedBufferAttribute?K.data.stride:fe,xe=K.isInterleavedBufferAttribute?K.offset:0,be=new ie.constructor(q*fe);for(let ke=0;ke<y;ke++){let Me=re[ke+1]-re[ke];if(!Me)continue;let De=re[ke]*fe,Ne=_[ke]*ve+xe;for(let ct=0;ct<Me;ct++,De+=fe,Ne+=ve)for(let ut=0;ut<fe;ut++)be[De+ut]=ie[Ne+ut]}return new ye(be,fe,K.normalized)},ae=await kp(g.attributes,re,_,m,!H);if(ae){$.position=ae.position,Mp(ae.position.array,X,Y);for(let K=0;K<y;K+=32768)Ep(ae.position.array,C,re[K],re[Math.min(y,K+32768)]),await m()}else for(let[K,ie]of Object.entries(g.attributes))$[K]=q<f?Q(ie):ie;H&&await m(),$._root3q=new ye(C.subarray(0,q*4),4,!0),$._phase=new ye(V.subarray(0,q),1,!0),F&&($.color=new ye(F.subarray(0,q*3),3,!0));let ne=(K,ie,fe)=>K.isInterleavedBufferAttribute?new os(K.data,K.itemSize,K.offset+ie*K.data.stride,K.normalized):new ye(K.array.subarray(ie*K.itemSize,fe*K.itemSize),K.itemSize,K.normalized),ee=z.userData||{},I=pp($,re,e.scale,k,h,i),N=ee.bladeChunks&&ee.bladeChunks.length?ee.bladeChunks:[{bladeStart:0,bladeCount:y}],W=(K,ie)=>E.set(K[ie],K[ie+1],K[ie+2]).divideScalar(32767).applyMatrix4(k).toArray().map(Math.fround),G=(K,ie,fe)=>{if(!K.runs)return J(ie,fe);let ve=Math.ceil(K.bladeCount/4),xe=K.runs.slice(Math.floor((ie-K.bladeStart)/ve),Math.ceil((fe-K.bladeStart)/ve)),be=xe.map(Me=>W(Me,0)),ke=xe.map(Me=>W(Me,3));return{min:[0,1,2].map(Me=>Math.min(...be.map(De=>De[Me]))),max:[0,1,2].map(Me=>Math.max(...ke.map(De=>De[Me])))}};function J(K,ie){let fe=1/0,ve=1/0,xe=1/0,be=-1/0,ke=-1/0,Me=-1/0;for(let De=K*3;De<ie*3;De+=3){let Ne=Z[De],ct=Z[De+1],ut=Z[De+2];fe=Math.min(fe,Ne),ve=Math.min(ve,ct),xe=Math.min(xe,ut),be=Math.max(be,Ne),ke=Math.max(ke,ct),Me=Math.max(Me,ut)}return{min:[fe,ve,xe],max:[be,ke,Me]}}let ce=[];for(let K=0;K<N.length;K++){let ie=N[K],fe=ie.bladeStart+ie.bladeCount,{min:ve,max:xe}=G(ie,ie.bladeStart,fe),be=ie.max?[0,1,2].map(Ne=>Math.max(ie.max[Ne]-xe[Ne],ve[Ne]-ie.min[Ne],0)):[1,1,1],ke=Math.ceil(ie.bladeCount/4),Me=H?re:_,De=ie.bladeStart;for(;De<fe;){let Ne=De,ct=0;for(;Ne<fe&&Ne-De<ke;){let O=Me[Ne+1]-Me[Ne];if(ct+O>65535)break;ct+=O,Ne++}Ne===De&&(Ne=De+1);let ut=1048576,zt=I(De,Ne),{tileOf:ge}=zt,Fe=new Float64Array(Ne-De),Ue=0,At=0,nt=0;for(let O=De;O<Ne;O++)oe(O)&&(Fe[Ue++]=(ge[O-De]*65536+R[O])*ut+(O-De),At+=D[T[O]]||0,nt+=B[T[O]]?.length||0);Fe.subarray(0,Ue).sort();let kt=new Uint16Array(At*3+nt),Tt=new Float32Array(Ue),Lt=new Uint32Array(Ue),je=new Uint32Array(Ue),Wt=At*3,Dt=re[De],Ft=re[Ne],Bt=0,Pt=0,Ao=Wt;zt.first=new Uint32Array(zt.groups[0].length+1).fill(Ue),delete zt.tileOf;for(let O=0;O<Ue;O++){let U=De+Fe[O]%ut,se=R[U];for(;Pt<=ge[U-De];)zt.first[Pt++]=O;let de=w[T[U]],me=re[U]-Dt;for(let Le=0;Le<de.length;Le++)kt[Bt++]=me+de[Le];Tt[O]=Math.fround(se/65535),Lt[O]=Bt;let _e=B[T[U]];for(let Le=0;Le<_e.length;Le++)kt[Ao++]=me+_e[Le];je[O]=Ao}let{min:on,max:Wo}=G(ie,De,Ne);for(let O=0;O<3;O++)on[O]-=be[O],Wo[O]+=be[O];ce.push({vA:Dt,vB:Ft,index:kt,min:on,max:Wo,lodR1:Tt,lodEnd:Lt,slimEnd:je,whole:Wt,cells:zt}),De=Ne}await m({type:"stage",stage:"expanding",frac:.6+.4*(K+1)/N.length})}o.removeFromParent(),z.dispose(),x(),console.info(`meadow repack: ${y} blades, ${q+" of "+f+(H?" verts (phone: half the blades)":" verts")}, ${w.length} patterns, ${ce.length} sub-chunks (uint16) expanded in ${(performance.now()-M).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let le=new j;e.matrixWorld.decompose(new j,new jt,le),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,le.toArray(),!0,!0,!0);let he=[];ce.forEach((K,ie)=>{let fe=new Ve;for(let[be,ke]of Object.entries($))fe.setAttribute(be,ne(ke,K.vA,K.vB));ae&&ae.paint(fe,K.vA,K.vB),fe.setIndex(new ye(K.index,1)),K.index=null;let ve=new et;ve.min.set(...K.min).divide(e.scale),ve.max.set(...K.max).divide(e.scale),fe.boundingBox=ve,fe.boundingSphere=ve.getBoundingSphere(new wo),fe.userData=g.userData;let xe;ie===0?(xe=e,e.geometry=fe):(xe=new Re(fe,e.material),xe.name=e.name+"_c"+ie,xe.userData=e.userData,xe.castShadow=e.castShadow,xe.receiveShadow=e.receiveShadow,e.parent.add(xe),xe.position.copy(e.position),xe.quaternion.copy(e.quaternion),xe.scale.copy(e.scale),r.push(xe)),he.push(xe),kn.push({mesh:xe,c:K})}),g.dispose(),console.info(`blades: ${he.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var js=-3.52,qp=.812,P0=.28,e4=.015,{abs:t4,floor:Gp,max:o4,min:Vp,round:Up}=Math;function n4(e){let t=lt.x[0]+.12,n=lt.x[1]-.12,o=Vp(js-lt.z[0],lt.z[1]-js)-.12,r=Up((n-t)/P0),s=Up((o-.06)/P0),a=new j,c=[],p=[],d=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,i]of e)for(let u=0;u<h.count;u++){a.fromBufferAttribute(h,u).applyMatrix4(i);let l=t4(a.z-js),m=Gp((a.x-t)/P0),x=Gp((l-.06)/P0),g=a.y+qp*l,z=d[a.z>js?1:0];for(let b of[m,m+1])for(let w of[x,x+1])b>=0&&b<=r&&w>=0&&w<=s&&(z[w*(r+1)+b]=Vp(z[w*(r+1)+b],g))}return d.forEach((h,i)=>{let u=c.length/3,l=0;for(let m of h)m<1/0&&(l=o4(l,m));if(l)for(let m=0;m<=s;m++)for(let x=0;x<=r;x++){let g=h[m*(r+1)+x],z=.06+(o-.06)*m/s;if(c.push(t+(n-t)*x/r,(g<1/0?g:l-.25)-qp*z-e4,js+(i?z:-z)),x&&m){let b=u+m*(r+1)+x;p.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:c,index:p}}function $p(e,t,n){let o=new Ae().copy(n.matrixWorld).invert(),r=[];e.traverse(d=>{let h=d.material?.name,i=d.isMesh&&d.geometry.attributes.position;i&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(d.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(d.matrixWorld)]))});let{pos:s,index:a}=n4(r);if(!a.length)return null;let c=new Ve;c.setAttribute("position",new Ge(s,3)),c.setAttribute("normal",new Ge(s.map((d,h)=>h%3===1?1:0),3)),c.setIndex(a);let p=new Re(c,new bt({color:3809557,side:Ke}));return p.name="The boards under the tiles",p.userData.houseWarp=p.userData.keepPainted=!0,n.add(p),p}var r4=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),jl=128,Yp=2400,jp=2;function a4(e,t=Yp){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var s4=new Ae;function Kp(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?s4.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,p=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,d=o.offset||0,h=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,i=[];for(let u=0;u<a;u+=jl*3){let l=new et,{min:m,max:x}=l;for(let g=u,z=Math.min(a,u+jl*3);g<z;g++){let b=(t?t[g]:g)*p+d,w=c[b]*h,v=c[b+1]*h,S=c[b+2]*h,y=s[0]*w+s[4]*v+s[8]*S+s[12],f=s[1]*w+s[5]*v+s[9]*S+s[13],M=s[2]*w+s[6]*v+s[10]*S+s[14];y<m.x&&(m.x=y),y>x.x&&(x.x=y),f<m.y&&(m.y=f),f>x.y&&(x.y=f),M<m.z&&(m.z=M),M>x.z&&(x.z=M)}i.push(l.expandByScalar(n))}return i}function Zp(){let e=[],t=new WeakSet,n=[],o={};function r(i,u=.02,l=!1){if(t.has(i)||!a4(i,l||i.userData.houseWarp?1:Yp))return null;t.add(i),i.updateWorldMatrix(!0,!1);let m=i.geometry,x=new Map,g=i.matrixWorld.clone(),z=l?.isMatrix4?n.find(w=>w.equals(l))||n[n.push(l.clone())-1]:null;for(let w of new Set([m.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(v=>v.index)])){if(w===void 0||w&&!w.array)continue;let v=Kp(i,w?w.array:null,u,void 0,z),S=new et;for(let y of v)S.union(y),z&&(y.room=!0,y.slack=Math.max(0,u-.02));x.set(w||o,{boxes:v,all:S,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:m.attributes.position.count})}let b={mesh:i,g:m,at:g,levels:x,runs:[],stray:u,indoors:!!l,frame:z,house:!!i.userData.houseWarp,own:i.onBeforeRender!==ra.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(w=>w.boxes.length))};return e.push(b),b}function s(i,u=null){let l=e.find(z=>z.mesh===i),m=i.userData.lod,x=i.geometry.attributes.position;if(!l||!m||!l.at.equals(i.matrixWorld))return;let g=u?{array:u,itemSize:3,count:u.length/3}:x;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let z of[m.near,m.far,...(m.fine||[]).map(b=>b.index)])if(z?.array&&!l.levels.has(z)){let b=Kp(i,z.array,l.stray,g,l.frame),w=new et;for(let v of b)w.union(v),l.frame&&(v.room=!0,v.slack=Math.max(0,l.stray-.02));l.levels.set(z,{boxes:b,all:w,bytes:z.array.BYTES_PER_ELEMENT,count:z.count}),b.length>l.most&&(l.most=b.length,l.runs.length=0)}}}function a(i,u,{whole:l,ranges:m,boxes:x,levels:g},z){let b=e.find(S=>S.mesh===i);if(!b||!b.frame||b.own||!b.levels.has(i.geometry.index))return!1;let w=[],v=new et;for(let S=0;S<x.length;S+=6){let y=new et;y.min.fromArray(x,S),y.max.fromArray(x,S+3),y.expandByScalar(b.stray),y.room=!0,y.slack=Math.max(0,b.stray-.02),w.push(y),v.union(y)}return b.levels.set(u,{boxes:w,all:v,bytes:u.array.BYTES_PER_ELEMENT,count:l,ranges:m,levels:g,errors:z}),w.length>b.most&&(b.most=w.length,b.runs.length=0),i.geometry.setIndex(u),i.geometry.setDrawRange(0,l),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function p(i,u,l,m,x=null,g=0){let{mesh:z,g:b,at:w}=i,v=z.geometry===b?i.levels.get(b.index||o):null;if(!v||!z.frustumCulled||!w.equals(z.matrixWorld))return null;let{count:S}=v,y=i.runs[u]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},f=Math.max(0,b.drawRange.start),M=Math.min(S,f+b.drawRange.count),k=x?x.grain:0;return g&&y.sight===g&&y.level===v&&y.block===m&&y.grain===k&&y.from===f&&y.upto===M?y.said:(y.sight=g,y.level=v,y.block=m,y.grain=k,y.from=f,y.upto=M,y.said=d(i,v,y,l,m,x,f,M))}function d(i,u,l,m,x,g,z,b){let{boxes:w,bytes:v}=u;if(l.count=l.drawn=0,!m.intersectsBox(u.all))return l;let S=r4(m,u.all);if(x?.apart?.(u.all)&&(x=null),i.own)return w.some(E=>(S||m.intersectsBox(E))&&!(x&&x.hides(E)))?null:c;if(u.ranges){let{ranges:E,levels:T,errors:A}=u,D=0,B=-1;for(let L=0;L<w.length;L++){let H=w[L];if(!(S||m.intersectsBox(H))||x&&x.hides(H))continue;let _=0;if(g){let C=Math.max(H.min.x-g.x,0,g.x-H.max.x),F=Math.max(H.min.y-g.y,0,g.y-H.max.y),V=Math.max(H.min.z-g.z,0,g.z-H.max.z),q=Math.sqrt(C*C+F*F+V*V)*g.grain;for(;_<A.length&&A[_]<=q;)_++}let R=E[(L*T+_)*2],P=E[(L*T+_)*2+1];P&&(R===B?l.counts[D-1]+=P:(l.starts[D]=R*v,l.counts[D++]=P),B=R+P,l.drawn+=P)}return l.count=D,l}let y=jl*3,f=0,M=-jp-2,k=0;for(let E=Math.floor(z/y),T=Math.min(w.length,Math.ceil(b/y));E<T;E++){if(!(S||m.intersectsBox(w[E]))||x&&x.hides(w[E]))continue;let A=Math.max(z,E*y),D=Math.min(b,(E+1)*y);f&&E-M<=jp+1?l.counts[f-1]+=D-k:(l.starts[f]=A*v,l.counts[f++]=D-A),M=E,k=D}l.count=f;for(let E=0;E<f;E++)l.drawn+=l.counts[E];return l}return{add:r,boxesNow:i=>e.find(l=>l.mesh===i&&!l.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(u=>u.mesh===i),levelsOf:s,graded:a,pass:p,bodies:e}}var Xp={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Or(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Xp[e.name])return Xp[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:C0,atan2:W0,ceil:Qp,cos:Kl,floor:Ks,max:Xs,min:i4,PI:Xl,sin:Yl,sqrt:Jp}=Math,F0=(e,t)=>Jp(e*e+t*t),ko=300,Ua=.5,c4=84,hr=Qp(c4/Ua),l4=.06,f4=.1,Zl=.06,u4=0;function eh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:c}=e,p=new Float32Array(ko*hr),d=new Float32Array(ko),h=NaN,i=0,u=0,l=0,m=2*Xl/ko,x=0,g=!0,z=0,b=new Float64Array(n*n).fill(-9);for(let E=0;E<n-1;E++)for(let T=0;T<n-1;T++){let A=E*n+T;b[A]=i4(c[A],c[A+1],c[A+n],c[A+n+1])}let w=new Float64Array(hr),v=new Float64Array(hr),S=new Int32Array(ko);function y(E){S[E]=z;let T=n-1,A=t+l4,D=Kl(l+E*m),B=Yl(l+E*m),L=-1/0,H=g,_=0;for(let R=0,P=E*hr;R<hr;R++,P++){let C=w[R],F=Ks((h+D*C-o)/s-.5),V=Ks((u+B*C-r)/a-.5),q=F<0||V<0||F>=T||V>=T?-9:b[V*n+F];if(q<A)L=-1/0,H=!1;else{let te=(q-f4-i)/v[R];te>L&&(L=te),H&&(_=v[R])}p[P]=L}d[E]=_}function f(E){if(!(E.y<t-.2))return!1;if(C0(E.x-h)+C0(E.y-i)+C0(E.z-u)<Zl)return!0;h=E.x,i=E.y,u=E.z,z=++u4;let T=o+n*s,A=r+n*a;if(x=Ks(F0(Xs(o-h,0,h-T),Xs(r-u,0,u-A))/Ua)*Ua,g=x<4,l=-Xl,m=2*Xl/ko,!g){let D=W0((r+A)/2-u,(o+T)/2-h),B=Kl(D),L=Yl(D),H=0;for(let _ of[o-h,T-h])for(let R of[r-u,A-u])H=Xs(H,C0(W0(B*R-L*_,B*_+L*R)));l=D-H,m=2*H/(ko-1)}for(let D=0;D<hr;D++)w[D]=x+(D+.5)*Ua,v[D]=x+(D+1)*Ua;return!0}function M(E){return E.bank>>1!==z&&(E.bank=z*2+(k(E)?1:0)),(E.bank&1)===1}function k({min:E,max:T}){let A=Xs(E.x-h,0,h-T.x),D=Xs(E.z-u,0,u-T.z),B=F0(A,D)-Zl,L=Ks((B-x)/Ua)-2;if(L<0||L>=hr)return!1;let H=(E.x+T.x)/2-h,_=(E.z+T.z)/2-u,R=W0(_,H),P=F0(T.x-E.x,T.z-E.z)/2,C=F0(H,_);if(C<2*P)return!1;let F=P/Jp(C*C-P*P),V=C+P,q=(T.y-i+Zl)/B,te=g?R-l:W0(Yl(R-l-m*ko/2),Kl(R-l-m*ko/2))+m*ko/2,X=Ks((te-F)/m)-1,Y=Qp((te+F)/m)+1;if(!g&&(X<0||Y>=ko))return!1;for(let re=X;re<=Y;re++){let Z=(re%ko+ko)%ko;if(S[Z]!==z&&y(Z),!(p[Z*hr+L]>q)||d[Z]&&V>d[Z]-1)return!1}return!0}return{from:f,hides:M}}var th=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],d4=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],m4=[7,4,9,9,4,11,4,0,11,11,0,13],N0=[th,d4,m4];function oh(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function nh(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let u=0;u<r;u++){let l=u*48,m=o[l];for(let g=1;g<48;g++)if(o[l+g]!==m+th[g])return null;let x=Math.min(4095,Math.max(0,t(m)*4096|0));s[u]=x<<16|u}s.sort();for(let u=0;u<r;u++)a[u]=t(o[(s[u]&65535)*48]);let c=oh(a,n),p=c/48,d=[],h=0;for(let u of N0)d.push(h),h+=p*u.length;let i=new o.constructor(h);for(let u=0;u<p;u++){let l=o[(s[u]&65535)*48];N0.forEach((m,x)=>{for(let g=0;g<m.length;g++)i[d[x]+u*m.length+g]=l+m[g]})}return e.setIndex(new e.index.constructor(i,1)),{split:c,seeds:a,at:d}}function Ql(e,{split:t,seeds:n,at:o},r,s,a){let c=oh(n,r)/48,p=a?2:Math.min(2,Math.floor(s)),d=N0[p].length,h=p<2&&c*48===t?Math.floor(c*(s-p)):0;e.setDrawRange(o[p]+h*d,(c-h)*d+(h?h*N0[p+1].length:0))}function rh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),c=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[c(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let p=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),d=new Float32Array(o);for(let h=0;h<o;h++){let i=a[c(r[h])]++;p[i*3]=n[h*3],p[i*3+1]=n[h*3+1],p[i*3+2]=n[h*3+2],d[i]=r[h]}return e.setIndex(new ye(p,1)),d}var ah=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},$a=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function sh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,c=null,p=e,d=n,h=null,i=0;function u(x,g,z=!1){let b=x.geometry.index.count;if(h=z?nh(x.geometry,g,e):null,c=h?null:rh(x.geometry,g),a=x,l(p,d),h){let w=null,v=x.geometry;x.onBeforeShadow=()=>{w={...v.drawRange},Ql(v,h,p,1,!0)},x.onAfterShadow=()=>{w&&v.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/b*100).toFixed(0)} %`)}function l(x,g,z=!1){s.uLeafKeep.value=x,s.uLeafScale.value=g,h?Ql(a.geometry,h,x,i,z):a&&a.geometry.setDrawRange(0,ah(c,x))}function m(x,g=0){if(i=r?$a(10,17,x)+$a(18,30,x):$a(Math.max(10,.017*g),Math.max(18,.034*g),x)+$a(Math.max(28,.049*g),Math.max(52,.096*g),x),r){let z=$a(r.from,r.to,x);p=e+(r.keep-e)*z,d=Math.min(Math.sqrt(.76/p),n)}return p}return{uniforms:s,attach:u,update:m,main:()=>l(p,d),mirror:()=>l(Math.min(t,p*(t/e)),r?d:o,!0),keep:e}}function ih({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function s(c,p){let d=rh(c.geometry,p);c.geometry.computeBoundingSphere(),r.push({o:c,seeds:d})}function a(c){for(let{o:p,seeds:d}of r){let h=p.geometry.boundingSphere.center.clone().applyMatrix4(p.matrixWorld),i=Math.hypot(c.position.x-h.x,c.position.z-h.z)-p.geometry.boundingSphere.radius*p.getWorldScale(new j).x;p.geometry.setDrawRange(0,ah(d,e+(t-e)*$a(n,o,i)))}}return{attach:s,update:a}}var ch=!1;function qn(e){ch||(ch=!0,qt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function lh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function fh(e){addEventListener("error",()=>{lh()&&qn("The island could not load.")}),addEventListener("unhandledrejection",()=>{lh()&&qn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),qn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function uh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function dh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:c,room:p,letGo:d}){let h=t?1972332:1909572,i,u=!1;e.prefetch=()=>{if(u||n||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let l=Nu(t);t&&s().catch(()=>{}),i=caches.open("isola-world").then(async m=>{if(await m.match(l))return null;let x=await fetch(l,{priority:"low"});if(!x.ok)return null;let g=0,b=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(w,v){g+=w.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(g/h,1))),v.enqueue(w)}}))):x).blob();return b.size!==h?null:(m.put(l,new Response(b)).catch(()=>{}),b)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let m=i;i=null;let x,g=r;try{x=c();let z=import("./interior-G2DXNZSA.js");z.catch(()=>{}),t&&(g=await a());let{loadInterior:b}=await z;await b({...p(),approaching:m,loader:g,phone:t,marks:l,onProgress:w=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,w))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(ln().show("100%",null),window.HOUSE_WALK.enter())}catch(z){e.state="failed",ln().hide(),console.error("the house failed to load",z)}finally{e.pending&&(e.pending=!1,d()),x?.(),g!==r&&g.ktx2Loader.dispose()}}}var O0=8;function mh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:O0},()=>new wt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new wt(1,1,-1,-1)}},a=-1e9,c=NaN,p=NaN,d=()=>{for(let i of r)i.set(0,0,-1e4,0);a=-1e9};function h(i,u){if(s.uPartNow.value=u,Math.hypot(i.x-c,i.z-p)>2.5&&d(),c=i.x,p=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(u-a>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let m=O0-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(i.x,i.z,u,1),a=u}r[0].set(i.x,i.z,u,1)}let l=s.uPartBox.value;l.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&u-m.z<o&&(l.x=Math.min(l.x,m.x-n),l.y=Math.min(l.y,m.y-n),l.z=Math.max(l.z,m.x+n),l.w=Math.max(l.w,m.y+n))}return{uniforms:s,update:h,clear:d,on:s.uPartOn}}var I0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${O0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${O0-1}; i++) {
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
`;var ph=3,Zt=1,e1={desk:2.2,phone:3.1},v4=(e,t="desk")=>Math.pow(e1[t]/Math.max(e,e1[t]),1.45),Jl=30,x4={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},hh={desk:2300,phone:1100},g4=e=>x4[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(hh[e]*v4(s,e))}});function vh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=es.toHalfFloat;for(let c=0,p=0;c<o;c++)for(let d=0;d<o;d++){let h=e.x+(d+.5)/o*e.z,i=e.y+(c+.5)/o*e.w,u=t(h,i);r[p++]=s(u),r[p++]=s(u>-.06?Math.max(-.5,Math.min(1,n(h,i))):-.5);let[l,m]=eu(h,i);r[p++]=s(l),r[p++]=s(m)}let a=new Qn(r,o,o,ta,Zn);return a.magFilter=a.minFilter=sn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var y4=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Jl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Jl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${Jl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,w4=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,b4=[],q0=[],S4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function M4(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:c}=e[s];if(!(a.x*(t+(a.x>0?Zt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Zt+.35:-.35))+c>0))return!1}return!0}function E4(e,t){let n=e.image.width,o=e.image.data,r=es.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/n*t.z)/Zt),a=l=>Math.floor((t.y+(l+.5)/n*t.w)/Zt),c=s(0),p=a(0),d=s(n-1)-c+1,h=a(n-1)-p+1,i=new Float64Array(d*h).fill(1/0),u=new Float64Array(d*h).fill(-1/0);for(let l=0;l<n;l++)for(let m=0;m<n;m++){let x=(l*n+m)*4,g=r(o[x]);if(r(o[x+1])<=0||g<.05)continue;let z=(s(m)-c)*h+a(l)-p;i[z]=Math.min(i[z],g),u[z]=Math.max(u[z],g)}return{a:c,c:p,w:d,h,low:i,high:u}}function z4(e,t,n,o,r){let{a:s,c:a,w:c,h:p,low:d,high:h}=o,i=n.at(-1).to,u=0,l=Math.max(s,Math.floor((e.x-i)/Zt)),m=Math.min(s+c-1,Math.floor((e.x+i)/Zt)),x=Math.max(a,Math.floor((e.z-i)/Zt)),g=Math.min(a+p-1,Math.floor((e.z+i)/Zt));for(let z=l;z<=m;z++)for(let b=x;b<=g;b++){let w=z*Zt,v=b*Zt,S=Math.max(w-e.x,0,e.x-w-Zt),y=Math.max(v-e.z,0,e.z-v-Zt);if(S*S+y*y>i*i*1.0001)continue;let f=(z-s)*p+b-a,M=d[f],k=h[f];if(k<M)continue;let E=Math.max(M-e.y,0,e.y-k),T=Math.sqrt(S*S+E*E+y*y);if(T>=i||t&&!M4(t,w,v,M,k))continue;let A=b4[u]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<n.length&&!(T<n[D].to);)D++;A.x=w,A.z=v,A.d=T,A.level=D,q0[u++]=A}q0.length=u,q0.sort(S4);for(let z=0;z<u;z++)r(q0[z]);return u}function xh(e,t,n,o){t.uTurf.value=n;let r=g4(e),s=new Oo,a=new Ae,c=new Qt,p=new He;s.name="fine_turf";let d=new mt({side:Ke,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:nr+En+Ri+I0()+Rs+Jm+x0+y4,fragmentShader:w4,uniforms:{...t,uMost:{value:hh[e]},uReach:{value:r.at(-1).to},uFull:{value:e1[e]},uPx:{value:.001}}});d.name="fine turf";let h=E4(n,o),i=(b,w)=>(Math.round(b/Zt)-h.a)*h.h+Math.round(w/Zt)-h.c,u=r.map((b,w)=>{let v=new Sf,S=r[w+1],y=e==="phone"?b.to+100*b.pairs+(S&&S.pairs<b.pairs?1e3*S.pairs:0):0,f=e==="phone"?1:{3:1.14,4:1.03}[b.pairs]||1,M=[],k=[],E=Math.ceil(Math.PI*((b.to/Zt+1.5)**2-Math.max(0,b.from/Zt-1)**2));for(let D=0;D<b.pairs;D++){let B=D/(b.pairs-1);M.push(B,-f,y,B,f,y),D&&(k.push(D*2-2,D*2-1,D*2),D<b.pairs-1&&k.push(D*2-1,D*2+1,D*2))}v.setAttribute("position",new Ge(M,3)),v.setIndex(k);let T=new pf(new Float32Array(E*4),4,!1,b.blades);T.setUsage(bi),v.setAttribute("aSquare",T),v.instanceCount=0;let A=new Re(v,d);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(ph),s.add(A),{m:A,g:v,squares:T,most:E,count:0,blades:b.blades}}),l=()=>{for(let b of u)b.m.visible=b.count>0,b.g.instanceCount=b.count*b.blades,b.count&&(b.squares.clearUpdateRanges(),b.squares.addUpdateRange(0,b.count*4),b.squares.needsUpdate=!0)},m=({x:b,z:w,level:v})=>{let S=u[v];if(S.count>=S.most)return;let y=Math.sin(b*12.9898+w*78.233)*43758.5453,f=S.squares.array,M=S.count++*4;f[M]=b,f[M+1]=w,f[M+2]=y-Math.floor(y),f[M+3]=S.blades},x=new Map,g=(b,w)=>{let v=i(b,w),S=x.get(v);return S||x.set(v,S=new et(new j(b-.35,h.low[v]-.05,w-.35),new j(b+Zt+.35,h.high[v]+.5,w+Zt+.35))),S},z={group:s,levels:r,material:d,on:!0,squares:0,update(b,w){if(s.visible=z.on&&b.position.y<24,!!s.visible){b.layers.enable(ph),b.updateMatrixWorld(),c.setFromProjectionMatrix(a.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),w.getDrawingBufferSize(p),d.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*p.y);for(let v of u)v.count=0;z.squares=z4(b.position,c.planes,r,h,m),l()}},cut(b){if(!(!b||!s.visible)){z.squares=0;for(let w of u){let v=w.squares.array,S=0;for(let y=0;y<w.count;y++){let f=y*4;b.hides(g(v[f],v[f+1]))||(S!==y&&v.copyWithin(S*4,f,f+4),S++)}w.count=S,z.squares+=S}l()}}};return z}function k4(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(Op)){let c=r*s,p=a==="b",d=new Uint8Array((p?e.nb:e.nv)*c);n.push({name:o,dst:d,stride:c,blade:p}),t[o]=d.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:c,stride:p,blade:d}of n)c.set(new Uint8Array(r[a]),(d?s.b0:s.v0)*p)}}}var gh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function T4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Fp(e),a=s.segments,c=Math.min(a.length,o),p=k4(s),d=async()=>{let i=Wp($l(s,e));for(let[u,l]of a.entries()){await new Promise(g=>setTimeout(g,0));let{a:m,b:x}=Ul(s,e,t,l);p.put(u,Np(i,s.params,l,m,x,r))}return{header:s,views:p.views}};if(!n||c<1||typeof Worker>"u")return d();let h=[];try{await new Promise((i,u)=>{let l=0,m=0,x=g=>{if(l>=a.length)return;let z=l++,{a:b,b:w}=Ul(s,e,t,a[z]),v={i:z,seg:a[z],params:s.params,twins:r,a:gh(b),b:gh(w)};g.tables||(v.tables=$l(s,e).slice(),g.tables=!0),g.postMessage(v,[v.a.rans.buffer,v.a.bits.buffer,...v.b?[v.b.rans.buffer,v.b.bits.buffer]:[],...v.tables?[v.tables.buffer]:[]])};for(let g=0;g<c;g++){let z=new Worker(n,{type:"module"});z.onmessage=({data:b})=>{if(b.error){u(new Error("meadow worker: "+b.error));return}try{p.put(b.i,b.views)}catch(w){u(w);return}++m===a.length?i():x(z)},z.onerror=b=>u(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),h.push(z),x(z)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),d()}finally{for(let i of h)i.terminate()}return{header:s,views:p.views}}var G0=class{constructor(t,n){this.name=Vl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Vl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return T4(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var vr=e=>+(e/1048576).toFixed(1),V0="isola-visit";function yh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function _4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let p of Object.values(s.attributes)){let d=p.isInterleavedBufferAttribute?p.data:p;t.has(d)||(t.add(d),a+=(p.isInterleavedBufferAttribute?d.stride*d.count:p.count*p.itemSize)*yh(p))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*yh(s.index)),n+=a;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+a}),{bytes:n,by:o}}function R4(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let c=a.image,p=c.width||0,d=c.height||0;if(!p||!d)return;let h=p*d*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:p,h:d,mb:vr(h)})};e.traverse(a=>{let c=a.material?[].concat(a.material):[];for(let p of c){for(let d of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(p[d]);if(p.uniforms)for(let d of Object.values(p.uniforms))s(d&&d.value)}});for(let a of t)s(a);return r.sort((a,c)=>c.mb-a.mb),{bytes:o,list:r}}function wh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(V0);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(V0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(V0,"left")}catch{}});let a=null,c=-1e9,p=(h=!0)=>{let i=performance.now();(h||!a||i-c>1e4)&&(a={geo:_4(n),tex:R4(n,e.extraTextures||[])},c=i);let{geo:u,tex:l}=a,m=(e.targets?e.targets():[]).map(y=>({...y,mb:vr(y.w*y.h*y.bpp)})),x=+m.reduce((y,f)=>y+f.mb,0).toFixed(1),g=o.slice().sort((y,f)=>y-f),z=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,b=performance.memory?vr(performance.memory.usedJSHeapSize):null,w=e.load?e.load():{},v=y=>w[y]===void 0?null:Math.round(w[y]-w.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:vr(u.bytes),geometryBy:Object.fromEntries(Object.entries(u.by).sort((y,f)=>f[1]-y[1]).slice(0,12).map(([y,f])=>[y,vr(f)])),texturesMB:vr(l.bytes),textures:l.list.slice(0,12),targetsMB:x,targets:m,totalMB:+(vr(u.bytes)+vr(l.bytes)+x+(b||0)).toFixed(0),heapMB:b,frame:z,programs:(t.info.programs||[]).length,load:{fetched:v("fetched"),parsed:v("parsed"),meadow:v("meadow"),visited:v("visited"),ready:v("ready"),meadowFetched:v("meadowFetched"),meadowReady:v("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>p(!0);let d=null;if(e.overlay){d=document.createElement("pre"),d.id="stats",d.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(d);let h=()=>{let i=p(!1),u=i.tier||{};d.textContent=[`${i.build}  ${u.memory?"phone tier":"desktop tier"}${u.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${u.applied&&u.applied.length?"  ladder "+JSON.stringify(u.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(V0,"ready")}catch{}},snapshot:p}}var A4=.7,bh=.7,Sh=1.3,L4=1.5,t1=.25,D4=[2,3];function Mh({camera:e,grid:t,eye:n=1.8,pad:o=A4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(m){let g=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let z=new j,b=new et().setFromObject(m),w={N:112,x0:b.min.x,z0:b.min.z,cw:(b.max.x-b.min.x)/112,ch:(b.max.z-b.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<g.count;v++){z.fromBufferAttribute(g,v).applyMatrix4(m.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((z.x-w.x0)/w.cw))),f=Math.min(111,Math.max(0,Math.floor((z.z-w.z0)/w.ch)))*112+S;z.y>w.h[f]&&(w.h[f]=z.y)}for(let v=0;v<6;v++){let S=w.h.slice();for(let y=0;y<112;y++)for(let f=0;f<112;f++){let M=y*112+f;if(S[M]>-1e8)continue;let k=-1e9;for(let[E,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=f+E,D=y+T;if(A<0||D<0||A>=112||D>=112)continue;let B=S[D*112+A];B>k&&(k=B)}k>-1e8&&(w.h[M]=k)}}for(let v=0;v<12544;v++)w.h[v]<-1e8&&(w.h[v]=0);r.grid=w}function a(m,x){let g=r.grid;if(!g)return 0;let z=(m-g.x0)/g.cw-.5,b=(x-g.z0)/g.ch-.5;if(z<-1||b<-1||z>g.N||b>g.N)return 0;let w=Math.min(g.N-2,Math.max(0,Math.floor(z))),v=Math.min(g.N-2,Math.max(0,Math.floor(b))),S=Math.min(1,Math.max(0,z-w)),y=Math.min(1,Math.max(0,b-v)),f=g.h,M=g.N,k=f[v*M+w]*(1-S)+f[v*M+w+1]*S,E=f[(v+1)*M+w]*(1-S)+f[(v+1)*M+w+1]*S;return k*(1-y)+E*y}let c=new j,p=new j;function d(m,x,g){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let z=new j;m.matrixWorld.decompose(new j,new jt,z);let b=m.geometry.boundingBox.clone();b.min.x-=x/z.x,b.max.x+=x/z.x,b.min.y-=x/z.y,b.max.y+=x/z.y,b.min.z-=x/z.z,b.max.z+=x/z.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:b,tag:g})}function h(m,x){m.updateWorldMatrix(!0,!1);let g=m.geometry.attributes.position,z=new j,b=[],w=0,v=0,S=-1e9;for(let B=0;B<g.count;B+=Math.max(1,Math.floor(g.count/2e3)))z.fromBufferAttribute(g,B).applyMatrix4(m.matrixWorld),b.push([z.x,z.z]),w+=z.x,v+=z.z,S=Math.max(S,z.y);w/=b.length,v/=b.length;let y=0,f=0,M=0;for(let[B,L]of b)y+=(B-w)**2,f+=(B-w)*(L-v),M+=(L-v)**2;let k=.5*Math.atan2(2*f,y-M),E=Math.cos(k),T=Math.sin(k),A=1e9,D=-1e9;for(let[B,L]of b){let H=(B-w)*E+(L-v)*T;A=Math.min(A,H),D=Math.max(D,H)}r.lines.push({ax:w+E*A,az:v+T*A,bx:w+E*D,bz:v+T*D,r:x,top:S+x})}function i(m,x){let g=m.dot(x);g<0&&m.addScaledVector(x,-g)}function u(m){let x=1e9;for(let z of r.boxes)x=Math.min(x,z.bb.clampPoint(c.copy(m).applyMatrix4(z.inv),c).applyMatrix4(z.mat).distanceTo(m));for(let z of r.lines){let b=z.bx-z.ax,w=z.bz-z.az,v=Math.min(1,Math.max(0,((m.x-z.ax)*b+(m.z-z.az)*w)/(b*b+w*w||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-z.ax-v*b,m.z-z.az-v*w)-z.r),Math.max(0,m.y-z.top)))}let g=r.trunk;return g&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-g.x,m.z-g.z)-g.r),Math.max(0,m.y-g.top)))),x}function l(m){let x=e.position;for(let v of r.boxes){if(c.copy(x).applyMatrix4(v.inv),!v.bb.containsPoint(c))continue;let S=[c.x-v.bb.min.x,v.bb.max.x-c.x,1/0,v.bb.max.y-c.y,c.z-v.bb.min.z,v.bb.max.z-c.z],y=0;for(let f=1;f<6;f++)S[f]<S[y]&&(y=f);y===0?c.x=v.bb.min.x:y===1?c.x=v.bb.max.x:y===3?c.y=v.bb.max.y:y===4?c.z=v.bb.min.z:c.z=v.bb.max.z,x.copy(c.applyMatrix4(v.mat)),m&&(p.set(y===0?-1:y===1?1:0,y===3?1:0,y===4?-1:y===5?1:0).transformDirection(v.mat),i(m,p))}for(let v of r.lines){if(x.y>v.top)continue;let S=v.bx-v.ax,y=v.bz-v.az,f=S*S+y*y||1,M=Math.min(1,Math.max(0,((x.x-v.ax)*S+(x.z-v.az)*y)/f)),k=x.x-(v.ax+M*S),E=x.z-(v.az+M*y),T=Math.hypot(k,E);if(T<v.r){let A=v.r/Math.max(T,1e-4);x.x=v.ax+M*S+k*A,x.z=v.az+M*y+E*A,m&&T>1e-4&&i(m,p.set(k/T,0,E/T))}}let g=r.trunk;if(g&&x.y<g.top){let v=x.x-g.x,S=x.z-g.z,y=Math.hypot(v,S);if(y<g.r){let f=g.r/Math.max(y,1e-4);x.x=g.x+v*f,x.z=g.z+S*f,m&&y>1e-4&&i(m,p.set(v/y,0,S/y))}}let z=u(x);r.close=z<D4[r.close?1:0];let b=r.close?Math.min(e.near,t1):r.was&&!r.hold?L4:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let w=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<w&&(x.y=w,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,solid:u,groundY:a,registerBox:d,registerLine:h,buildGroundGrid:s,collideCamera:l}}function Eh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:c,onHeroKey:p,groundY:d=null,locked:h=()=>!1}){let i=o,u=0,l={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let _=new j;e.getWorldDirection(_),l.pitch=Math.asin(Fo.clamp(_.y,-1,1)),l.yaw=Math.atan2(-_.x,-_.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let x={f:0,r:0},g=!1;function z(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),g=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let b=_=>{_.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",_=>{if(!(h()||!l.on||_.button>1)&&(_.pointerType==="touch"&&z(),!l.drag)){l.drag=!0,l.dragId=_.pointerId,l.lastX=_.clientX,l.lastY=_.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(_.pointerId)}catch{}}}),addEventListener("pointermove",_=>{if(h()||!l.on||!l.drag||_.pointerId!==l.dragId)return;let R=_.pointerType==="touch"?.003:.0016,P=C=>Math.max(-150,Math.min(150,C));l.lookX-=P(_.clientX-l.lastX)*R,l.lookY-=P(_.clientY-l.lastY)*R,l.lastX=_.clientX,l.lastY=_.clientY}),addEventListener("pointerup",b),addEventListener("pointercancel",b),n.addEventListener("lostpointercapture",b),n.addEventListener("contextmenu",_=>{_.preventDefault(),l.drag&&b({pointerId:l.dragId})});let w=r.querySelector(".knob"),v={id:-1,cx:0,cy:0,R:40};function S(_){let R=_.clientX-v.cx,P=_.clientY-v.cy,C=Math.hypot(R,P),F=Math.min(C/v.R,1),V=C>0?R/C:0,q=C>0?P/C:0,te=F<.12?0:(F-.12)/.88;x.r=V*te,x.f=-q*te,w.style.transform=`translate(${(V*F*v.R).toFixed(1)}px, ${(q*F*v.R).toFixed(1)}px)`}function y(_){_&&_.pointerId!==v.id||(v.id=-1,x.f=x.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",_=>{if(h()||v.id>=0)return;z();let R=r.getBoundingClientRect();v.cx=R.left+R.width/2,v.cy=R.top+R.height/2,v.id=_.pointerId,r.classList.add("live");try{r.setPointerCapture(_.pointerId)}catch{}S(_),_.preventDefault()}),r.addEventListener("pointermove",_=>{_.pointerId===v.id&&S(_)}),r.addEventListener("pointerup",y),r.addEventListener("pointercancel",y),r.addEventListener("lostpointercapture",y),c&&z();function f(_){if(h())return;let P=_>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!H()?1:1-Math.exp(-_*14),C=l.lookX*P,F=l.lookY*P;l.lookX-=C,l.lookY-=F,l.yaw+=C,l.pitch=Fo.clamp(l.pitch+F,-1.25,1.25);let V=l.yaw,q=l.pitch,te=Math.cos(q);l.push.f=(E.w?1:0)-(E.s?1:0)+x.f,l.push.r=(E.d?1:0)-(E.a?1:0)+x.r;let X=l.ground,Y=X&&X.update(e.position,_),re=!!(Y&&Y.walk),Z=re?A.set(-Math.sin(V),0,-Math.cos(V)):A.set(-Math.sin(V)*te,Math.sin(q),-Math.cos(V)*te),oe=D.set(Math.cos(V),0,-Math.sin(V)),$=B.set(0,0,0);E.w&&$.add(Z),E.s&&$.sub(Z),E.d&&$.add(oe),E.a&&$.sub(oe),(x.f||x.r)&&$.addScaledVector(Z,x.f).addScaledVector(oe,x.r);let Q=$.lengthSq()>0,ae=d?d(e.position.x,e.position.z):0,ne=ae>.15?1-Math.min(1,Math.max(0,(e.position.y-ae-6)/14)):0,ee=Y?Y.speed:18,I=ee+(Math.min(ee,9)-ee)*ne;if(Q){let W=$.length();$.multiplyScalar(I*Math.min(W,1)/W)}let N=Q?4:6;if(Q&&(u+=_,u>=.65&&i.classList.add("used")),l.vel.lerp($,1-Math.exp(-_*N)),!Q&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,_),re)X.constrain(e.position,l.vel,_);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let W=e.position.x-14.5,G=e.position.z,J=Math.hypot(W,G);J>300&&(e.position.x=14.5+W*300/J,e.position.z=G*300/J)}l.roll=0,e.rotation.set(q,V,0,"YXZ"),re||s(l.vel),t.target.copy(e.position).addScaledVector(Z,60)}let M=new Set(["w","a","s","d"]);function k(_){return _ instanceof Element&&!!_.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",_=>{if(h()||_.repeat||_.isComposing||_.metaKey||_.ctrlKey||_.altKey||k(_.target))return;let R=_.key.toLowerCase();if(R==="h"){l.ground?.guiding||p();return}M.has(R)&&(E[R]=!0,i.querySelector(`[data-key="${R}"]`).classList.add("held"),_.preventDefault())}),addEventListener("keyup",_=>{let R=_.key.toLowerCase();M.has(R)&&(E[R]=!1,i.querySelector(`[data-key="${R}"]`).classList.remove("held"))});let E={w:!1,a:!1,s:!1,d:!1};function T(){for(let _ in E)E[_]=!1;i.querySelectorAll(".held").forEach(_=>_.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),y()}addEventListener("blur",T),addEventListener("focusin",_=>{k(_.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let A=new j,D=new j,B=new j;function L(_){if(h()||!(E.w||E.a||E.s||E.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),D.set(-A.z,0,A.x);let R=Math.max(t.getDistance(),8)*.2*_;B.set(0,0,0),E.w&&B.addScaledVector(A,R),E.s&&B.addScaledVector(A,-R),E.d&&B.addScaledVector(D,R),E.a&&B.addScaledVector(D,-R),e.position.add(B),t.target.add(B);let P=t.target.x-14.5,C=t.target.z,F=Math.hypot(P,C);if(F>260){let V=260/F,q=new j(P*(V-1),0,C*(V-1));t.target.add(q),e.position.add(q)}}function H(){return E.w||E.a||E.s||E.d||!!(x.f||x.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:x,KEYS:E,syncFromCamera:m,fly:f,walk:L,releaseMovement:T,enableTouch:z,active:H,get touchActive(){return g}}}function zh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:c=!1,hooks:p={}}){let d=n||t.get("tier")==="phone"||c;d&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=L=>Math.min(L,c?1:d?1.5:2),i=h(devicePixelRatio),u=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,l=u(),m=d?2e6:42e5,x=L=>{let H=innerWidth*innerHeight*L*L;return H>m?L*Math.sqrt(m/H):L},g={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:d?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},z=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,x(l)),a()}function w(L){l=L,b()}let v,S=!1;function y(){clearTimeout(v),S=!1,v=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function f(){return S?(S=!1,b(),!0):!1}function M(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=h(devicePixelRatio),l=Math.min(u(),z),y(),M()},{once:!0})}M();function k(L){let H=[];if(L.dpr!==void 0){if(L.dpr>=l)return null;let _=z;z=L.dpr,w(Math.min(l,z)),H.push(()=>{z=_,w(Math.min(u(),z))})}if(L.mirror){let _=s();if(!_)return null;let R=_.width;_.setSize(L.mirror,L.mirror),H.push(()=>_.setSize(R,R))}if(L.shadow){let _=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),H.push(()=>{r.shadow=_})}if(L.mirrorHalf){let _=r.mirrorHalf;r.mirrorHalf=!0,H.push(()=>{r.mirrorHalf=_})}if(L.shadowHold){let _=r.shadowHold;r.shadowHold=!0,H.push(()=>{r.shadowHold=_})}if(L.kuwHalf&&p.kuwHalf){let _=p.kuwHalf(!0);H.push(()=>p.kuwHalf(_))}if(L.samples!==void 0&&p.samples){let _=p.samples(L.samples);H.push(()=>p.samples(_))}if(L.bladeNear!==void 0&&p.bladeNear){let _=p.bladeNear(L.bladeNear);H.push(()=>p.bladeNear(_))}return g.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let _ of H)_();g.applied.splice(g.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let E=2e3,T=1e4;function A(L){return L.sort((H,_)=>H-_),L[Math.floor(L.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let L=[],H=0,_=performance.now(),R=P=>{let C=P-_;_=P,C>0&&C<200&&(L.push(C),H+=C),H>=E&&L.length>=30&&(g.period=Math.min(g.period,A(L)),L.length=0,H=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(R)};requestAnimationFrame(P=>{_=P,requestAnimationFrame(R)})}function D(L,H,_=20){if(L>=200||(g.dts.push(L),g.span+=L,g.span<E||g.dts.length<30))return;let R=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,A(R));let P=Math.max(1.5*g.period,_),C=0;for(let V of R)V>P&&C++;if(g.late=C/R.length,g.late>.2){if(g.calm=0,H-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let V=g.step++,q=k(g.ladder[V]);if(q){g.undo.push({i:V,undo:q}),g.lastDown=H;break}}return}g.calm=g.late<.02?g.calm+E:0;let F=g.undo[g.undo.length-1];g.calm<T||!F||(g.ups[F.i]||0)>=2||(g.undo.pop(),F.undo(),g.step=F.i,g.ups[F.i]=(g.ups[F.i]||0)+1,g.calm=0,g.lastStepUp=H)}return{memory:d,light:c,TIER:g,get dpr(){return l},fitDpr:x,applyDpr:w,tierApply:k,tierStep:D,wholeLadder:()=>{for(let L of g.ladder)k(L);g.step=g.ladder.length},requestResize:y,resizeForFrame:f,get resizePending(){return S}}}function o1(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function kh(e){let n=new Uint8Array(131072),o=30263;function r(i,u){let l=new Float32Array(i*u);for(let m=0;m<l.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,l[m]=o/4294967296-.5;return(m,x)=>{let g=m*i/256,z=x*u/256,b=Math.floor(g),w=Math.floor(z),v=g-b,S=z-w,y=f=>l[f*i+b]*(1-v)+l[f*i+(b+1)%i]*v;return y(w)*(1-S)+y((w+1)%u)*S}}let s=r(256,256),a=r(108,132),c=r(36,95),p=r(21,18),d=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let u=0;u<256;u++){let l=2*(i*256+u),m=c(u,i);n[l]=d(.54*s(u,i)+.67*a(u,i)+.38*m),n[l+1]=d(1.08*p(u,i)+.46*m)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var n1=8,r1=12,H4=2;function B4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/r1))+1+Math.ceil((n*1.3+o/4)*r)):t}var a1=(e,t=0)=>e+H4+2+t;function Th(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new mt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new Sn,a=[],c=new Ae,p=new Ae,d=new j,h=new j,i=new jt,u=new jt,l=new j,m=0,x=0,g=!1,z=!1,b=new Ae,w=new Ae;for(let v=0;n&&v<n1;v++){let S=new Re(new No(2,2/r1).translate(0,1-(2*v+1)/r1,0),r);S.frustumCulled=!1,S.renderOrder=v,S.onBeforeRender=()=>{e.beginQuery(o,a[v]||=e.createQuery())},S.onAfterRender=()=>e.endQuery(o),s.add(S)}return{scene:s,get clear(){return m},line(v,S){if(!n)return S;if(g&&e.getQueryParameter(a[n1-1],e.QUERY_RESULT_AVAILABLE)){for(g=!1,m=0;!z&&m<n1&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;c.copy(b),p.copy(w),x=m?4:20}if(!m)return S;c.decompose(d,i,l),v.matrixWorld.decompose(h,u,l);let y=i.angleTo(u),f=d.distanceTo(h),M=.5*S*Math.abs(v.projectionMatrix.elements[5]);return y>.2||f>2||!p.equals(v.projectionMatrix)?(m=0,z=g,x=Math.min(x,4),S):B4(m,S,y,f,M)},ask(v){return!n||g||e.isContextLost()||x-- >0?!1:(g=!0,z=!1,b.copy(v.matrixWorld),w.copy(v.projectionMatrix),!0)}}}function _h({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new na(2,2,{minFilter:sn,magFilter:sn,colorSpace:cn,samples:t});o.depthTexture=new Mi(2,2),o.depthTexture.type=of;let r=new Sn,s=new ff(-1,1,1,-1,0,1),a=new mt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:kh(Be)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new He(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Re(new No(2,2),a));let c=new mt({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),p=new Sn;p.add(new Re(new No(2,2),c));let d=Th(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function i(L,H,_){let R=e.autoClear;L.scissorTest=!1,e.setRenderTarget(L),e.clear(),L.scissor.set(0,0,L.width,Math.min(_,L.height)),L.scissorTest=!0,e.setRenderTarget(L),e.autoClear=!1,e.render(H,s),e.autoClear=R,L.scissorTest=!1}let u=n,l,m;function x(){let L=u?sn:ea,H={type:Zn,minFilter:L,magFilter:L,depthBuffer:!1,generateMipmaps:!1};l?.dispose(),m?.dispose(),l=new na(2,2,{...H,minFilter:ea,magFilter:ea}),m=new na(2,2,H)}x();let g=new mt({glslVersion:Sc,uniforms:{tA:{value:null},uStep:{value:new He}},vertexShader:`varying vec2 vUv;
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
      }`}),z=new mt({glslVersion:Sc,uniforms:{tA:{value:null},uStep:{value:new He}},vertexShader:g.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),b=new Sn,w=new Sn;b.add(new Re(new No(2,2),g)),w.add(new Re(new No(2,2),z));let v=(()=>{let L=e.getContext();return!!(L.getExtension("EXT_color_buffer_float")||L.getExtension("EXT_color_buffer_half_float"))})();v||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function S(){let L=e.getPixelRatio(),H=Math.floor(innerWidth*L),_=Math.floor(innerHeight*L);o.setSize(H,_);let R=u?.5:1;l.setSize(Math.ceil(H*R),Math.ceil(_*R)),m.setSize(l.width,l.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(H,_)}S();let y=null,f=L=>{y=L};function M(L,H,_){a.uniforms.uNear.value=H.near,a.uniforms.uFar.value=H.far,e.setRenderTarget(o),e.render(L,H);let R=y?y(o,H):o.texture;a.uniforms.tDiffuse.value=R;let P=v&&!_.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,C=a.uniforms.uCel.value>.001?1:0,F=P&&!u&&!C&&_.skyline!==!1,V=F?d.line(H,o.height):o.height,q=h===2?V:o.height,te=q<o.height;if(M.line=q/o.height,P){let oe=g.uniforms;oe.tA.value=R,oe.uStep.value.set(1/o.width,0),te?i(l,b,a1(q,3)):(e.setRenderTarget(l),e.render(b,s)),z.uniforms.tA.value=l.texture,z.uniforms.uStep.value.set(0,1/l.height),te?i(m,w,a1(q)):(e.setRenderTarget(m),e.render(w,s)),a.uniforms.tBox.value=m.texture}let X=a.defines;(X.FAST!==+P||X.CEL!==C)&&(X.FAST=+P,X.CEL=C,a.needsUpdate=!0),e.setRenderTarget(null),V<o.height&&!h&&(h=1,e.compileAsync(p,s).then(()=>{h=2},()=>{}));let Y=F&&d.ask(H);if(!te&&!Y)return e.render(r,s);let re=e.autoClear,Z=e.getPixelRatio();e.clear(),e.autoClear=!1,Y&&e.render(d.scene,s),te&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(q+.5)/Z)),e.render(r,s),te&&(e.setScissor(0,(q+.5)/Z,o.width,o.height),e.render(p,s),e.setScissorTest(!1)),e.autoClear=re}async function k(L,H,_=null,R=[]){let P=e.getRenderTarget(),C=L.fog;try{e.setRenderTarget(o);let F=_?e.compileAsync(E(_),H,L):e.compileAsync(L,H),V=null;try{L.fog=null,V=R.length&&e.compileAsync(E(R),H,L)}finally{L.fog=C}let q=v&&Promise.all([b,w].map(X=>e.compileAsync(X,s)));e.setRenderTarget(null),a.defines.FAST=+v;let te=e.compileAsync(r,s);await Promise.all([F,V,q,te])}finally{e.setRenderTarget(P)}}let E=L=>({traverse:H=>L.forEach(H),traverseVisible(){}});function T(L,H,_){let R=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(E([L]),_,H)}finally{e.setRenderTarget(R)}}function A(L){o.samples!==L&&(o.samples=L,o.dispose())}function D(L){u!==!!L&&(u=!!L,x(),S())}return{material:a,skyline:d,resize:S,render:M,setDay:f,prepare:k,prepareOne:T,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:l.width,h:l.height,bpp:16}],setSamples:A,setKuwaharaHalf:D,get kuwaharaHalf(){return u},get samples(){return o.samples},get target(){return o}}}function U0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Rh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-U0(8,32,s)*(1-U0(.06,.16,(t.y-.02)/s))}function Ah(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:c,data:p}=r,d=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*c/s.w-1;if(!(d>=-.5&&h>=-.5&&d<a-1&&h<c-1))return n;let i=Math.max(0,d),u=Math.max(0,h),l=Math.floor(i),m=Math.floor(u),x=i-l,g=u-m,z=4*(l+m*a)+3,b=z+4*a,w=p[z]+(p[z+4]-p[z])*x,v=p[b]+(p[b+4]-p[b])*x,S=8-(w+(v-w)*g)*(16/255),y=U0(2.9,6.3,S)*(1-U0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*y}var Ys=class e extends Re{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Si;let o=this,r=n.color!==void 0?new Oe(n.color):new Oe(8355711),s=n.textureWidth||512,a=n.textureHeight||512,c=n.clipBias||0,p=n.shader||e.ReflectorShader,d=n.multisample!==void 0?n.multisample:4,h=new lf,i=new j,u=new j,l=new j,m=new Ae,x=new j(0,0,-1),g=new wt,z=new j,b=new j,w=new wt,v=new Ae,S=new Ae,y=this.camera,f=new na(s,a,{samples:d,type:Zn}),M=new Ae;this.projectionInverse=M,n.soft&&(f.texture.generateMipmaps=!0,f.texture.minFilter=yi,f.depthTexture=new Mi(s,a));let k=new mt({name:p.name!==void 0?p.name:"unspecified",uniforms:cf.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});k.uniforms.tDiffuse.value=f.texture,k.uniforms.color.value=r,k.uniforms.textureMatrix.value=v,this.material=k,this.onBeforeRender=function(E,T,A){if(o.holdAll&&!o.holdDirection||(u.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(A.matrixWorld),m.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(m),z.subVectors(u,l),z.dot(i)>0))return;if(z.reflect(i).negate(),z.add(u),m.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(l),b.subVectors(u,x),b.reflect(i).negate(),b.add(u),y.position.copy(z),o.holdAll){y.updateMatrixWorld(),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(S),v.multiply(y.matrixWorldInverse),v.multiply(o.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(m),y.up.reflect(i),y.lookAt(b),y.far=A.far,y.updateMatrixWorld(),y.projectionMatrix.copy(A.projectionMatrix),y.projectionMatrix.elements[8]*=-1,o.margin>1){let R=y.projectionMatrix.elements,P=o.margin;R[0]/=P,R[5]/=P,R[8]/=P,R[9]/=P}{let R=y.projectionMatrix.elements,P=R[14]/(R[10]-1),C=6e4;R[10]=-(C+P)/(C-P),R[14]=-2*C*P/(C-P)}S.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(y.projectionMatrix),v.multiply(y.matrixWorldInverse),v.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(i,u),h.applyMatrix4(y.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=y.projectionMatrix;if(w.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],w.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],w.z=-1,w.w=(1+D.elements[10])/D.elements[14],g.multiplyScalar(2/g.dot(w)),D.elements[2]=g.x,D.elements[6]=g.y,D.elements[10]=g.z+1-c,D.elements[14]=g.w,o.holdTexture)return;M.copy(D).invert(),o.visible=!1;let B=E.getRenderTarget(),L=E.xr.enabled,H=E.shadowMap.autoUpdate;E.xr.enabled=!1,E.shadowMap.autoUpdate=!1,E.setRenderTarget(f),E.state.buffers.depth.setMask(!0),E.autoClear===!1&&E.clear(),E.render(T,y),E.xr.enabled=L,E.shadowMap.autoUpdate=H,E.setRenderTarget(B);let _=A.viewport;_!==void 0&&E.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return f},this.dispose=function(){f.dispose(),o.material.dispose()}}};Ys.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Lh(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=c+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Dh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var go={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:P4,min:s1,max:i1,sin:C4}=Math,Zs=(e,t,n)=>(n=s1(1,i1(0,(n-e)/(t-e))),n*n*(3-2*n)),W4=e=>.8+.2*C4(e*2.399),F4=.32,Hh=.3;function N4(e){let t=e/go.every-F4,n=P4(t),o=t-n,r=W4(n);return{rise:(go.up*r+go.down)*Zs(0,Hh,o)*(1-Zs(Hh,1,o))-go.down*1,shine:r*Zs(.03,.22,o)*(1-Zs(.34,.86,o))}}function Bh(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:s1(.1,i1(0,o-n));if(n=o,t=this.want?s1(1,t+r/go.comes):i1(0,t-r/go.goes),!t)return e.x&&e.set(0,0,0,0),0;let s=Zs(0,1,t),{rise:a,shine:c}=N4(o);return e.set(s,o/go.every,c,0),s*a}}}var Ir=e=>{let t=String(e);return t.includes(".")?t:t+"."},Ph=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${go.at.map(Ir)}), o=vec2(${go.out.map(Ir)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${Ir(go.wider)}/${Ir(go.near)})/${Ir(go.wider)}, id=floor(beat), f=fract(beat), wide=${Ir(go.near)}+${Ir(go.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function Ch({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:c,dev:p=[],ground:d=null,mirror:{MIRROR:h,MIRROR_KEEP:i,LOD:u,knobs:l,applyBladeLod:m,skip:x=[],leaf:g=null,holdFrame:z=null,lods:b=null}}){let w=new Ys(new zi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=o?1.12:1;{let _=e.getContext();!_.getExtension("EXT_color_buffer_float")&&!_.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=wi)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let v=w.material;v.uniforms.uSwell={value:new wt};let S=w.userData.swell=Bh(v.uniforms.uSwell.value);v.uniforms.uTime=r,v.uniforms.uAway={value:0},Object.assign(v.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),v.uniforms.uBoatPointCount={value:0},v.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},v.uniforms.uBoatCenter={value:new He},a.then(_=>{O4(_).forEach((R,P)=>v.uniforms.uBoatPlanes.value[P].set(...R)),v.uniforms.uBoatCenter.value.set(..._.center),v.uniforms.uBoatPointCount.value=_.polygon.length}).catch(_=>console.error(_));let y=w.getRenderTarget(),f=Lh(e.getContext()),M=-1/0;Object.assign(v.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new He(1,1)},uMirrorSize:{value:new He(y.width,y.height)},uSoft:{value:new He(.008,1)}}),v.uniforms.uSun=c;let k=Array.from({length:6},()=>new wt(0,0,0,0));v.uniforms.uRip={value:k},v.uniforms.uGlitter={value:new wt(.1,1.05,.14,.78)},Object.assign(v.uniforms,{uBoatAxis:at.axis,uBoatHeave:at.heave,uBoatRoll:at.roll,uBoatPitch:at.pitch}),v.uniforms.uCamF={value:new He(0,-1)},v.uniforms.uVfov={value:Fo.degToRad(t.fov)},v.uniforms.uCamPitch={value:0},d&&Object.assign(v.uniforms,d.uniforms,{uBedTile:sa.bed}),o&&(v.defines=Object.assign(v.defines||{},{CHEAP_WATER:""}));for(let _ of p)v.defines=Object.assign(v.defines||{},{["WDEV_"+_.toUpperCase()]:""});w.updateMatrixWorld(!0),v.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},v.polygonOffset=!1,d&&(v.blending=Z1,v.blendSrcAlpha=Q1,v.blendDstAlpha=J1),v.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${d?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${d?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*Mo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,v.fragmentShader=`
    ${uo}
    ${d?`#define WATER_GROUND
`+En+Hf:""}
    ${Md}
    ${If}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${_s}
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
    ${Ph}
    void main() {


      float rise=vWorld.y-.02, hullShade, hullWet;
      bool inBoat = insideBoat(vWorld,hullShade,hullWet);


      vec2 fromPier=vWorld.xz-pierCentre;
      float moored=1.-smoothstep(5.5,8.,length(fromPier)), offing=length(fromPier), chop=.5, fray=0.;
      offing=(1.-smoothstep(45.,80.,offing))*smoothstep(.766,.906,dot(fromPier,vec2(.139,-.990))/max(offing,1.));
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


      float sway=-wob.x;
      wob.x+=((n1-.5)*.036*v1+(r1-.5)*.014*vr1)*(1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.))));
      sway+=wob.x; offing*=1.-smoothstep(60.,105.,length(cameraPosition.xz-vec2(14.5,0.)));


      vec3 reflected=normalize(vec3(toP.x,-toP.y,toP.z));
      vec3 cottage=vec3(-1.75,4.,-4.39)-vWorld;
      vec3 miss=(cottage-reflected*max(0.,dot(reflected,cottage)))/vec3(8.5,5.,8.5);
      float shelter=1.-smoothstep(.6,2.8,dot(miss,miss));
      wob*=1.-.63*shelter; sway*=1.-.63*shelter;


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

          if (moored > 0.) { vec2 u = rest - .3*flow; float seen = smoothstep(1.5, 4., .67/dPx), fine = smoothstep(2.5, 5., .20/dPx), finer = smoothstep(3., 7., .06/dPx);
            chop += wf*seen*(mix(mix(vnoise(vec2(u.y*.45, u.x*1.5)+3.1), vnoise(vec2(u.y*1.4, u.x*6.)+8.7), fine), vnoise(vec2(u.y*2.6, u.x*19.)+5.3), .9*finer) - .5); }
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
            if (offing > 0.) fray += (.55*vnoise(vec2(p.y/(2.6*Lr), 2.3*p.x/P) + sd) + .45*vnoise(vec2(p.y/(1.7*Lr), 6.1*p.x/P) + sd.yx) - .5) * v * wf;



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

      vec3 heave = vec3(0.), back_ = vec3(.735,.800,.820);
      if (uSwell.x > 0.) {
        #ifdef WATER_GROUND
        heave = swellAt(vWorld.xz, coast, planePx);
        #endif
        st.y = clamp(st.y - .020*heave.x*smoothstep(.3,4.,ang), .002, max(yTop, .002));
      }






      float lod = 0.0, vs = 0.0;



      float solid = 0.0, z0 = 0.0, past = 1e6;
      if (max(moored, offing) > 0.) {


        vec2 at0 = vec2(st.x, min(st.y, yTop)), at1 = at0 + vec2(moored*((chop-.5)*.014 - sway), 0.), at2 = at0 + vec2(.11*offing*fray, 0.);
        bool close0 = texture2D(tMirrorDepth, at0).r < .99999, close1 = texture2D(tMirrorDepth, at1).r < .99999, close2 = texture2D(tMirrorDepth, at2).r < .99999;
        st.x = close0 || close1 ? at1.x : close2 ? at0.x : at2.x;
      }
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r; z0 = z;
        vec4 pv = uMirrorProjInv * vec4(sd * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
        float dW = length(toP);
        float dObj = z > 0.99999 ? 1e6 : max(length(pv.xyz / pv.w), dW);
        past = dObj - dW;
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


        float lies = moored * solid * (1.-smoothstep(.35,1.7,past)) * mix(.16,.62,smoothstep(.34,.64,chop));
        col = mix(col, sandW, .88 * shallow * see * (1.-lies));


        float lap=1.-smoothstep(0.,.19,abs(shoreD+.16*wob2));
        float bend=.82*sin(.74*vWorld.x-.57*vWorld.z);
        float swash=sin(shoreD*5.8+1.53*uTime+.52+bend+1.62*wob2+1.28*(grain-.5));


        float fringe=shoreD+.13*(grain-.5)+.12*wob2+.027*swash;
        transmission=.92*tide*(1.-smoothstep(.035,.395,fringe))
                   *smoothstep(1.,8.,ang)*VIS(1.2,planePx);
        float lace=smoothstep(.78,.997,swash)*smoothstep(-.19,.26,wob2+.52*(grain-.5))
                  *(1.-smoothstep(.32,2.3,coast))*VIS(.65,planePx)*see;
        float film=lap*smoothstep(.26,.86,grain+.38*wob2+.22*swash);

        if (uSwell.x>0.) { float edge_=smoothstep(-.16,.02,shoreD)*(1.-smoothstep(.02,.40,shoreD+.12*wob2))*(.35+.65*smoothstep(.34,.70,grain+.35*wob2)); col=mix(col,back_*mix(.86,1.,litSun),.62*uSwell.x*uSwell.z*edge_); transmission*=1.-.6*uSwell.x*uSwell.z*edge_; }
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
      if (uSwell.x > 0.) {
        col = mix(col, back_, .46*heave.y*mix(.70,1.,litSun)) * (1. - .19*heave.z);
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
      col*=(1.-vec3(.25,.18,.12)*hullShade)*(1.-vec3(.68,.60,.50)*hullWet);
      gl_FragColor = vec4(srgb2lin(col), (1.-transmission)*(1.-uAway*(1.-smoothstep(14.,30.,length(toP.xz)))));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let _=w.onBeforeRender,R=new Qt,P=new Ae,C=[];w.drawMirror=function(...V){if(l.noMirror)return;let q=l.mirrorHoldMode!=="texture";w.holdAll=T&&q,w.holdDirection=l.mirrorHoldMode==="direction",w.holdTexture=T&&!q;let te=()=>{_.apply(this,V);let Z=w.camera.projectionMatrix.elements;v.uniforms.uMirrorRad.value.set(Z[0]/2,Z[5]/2),v.uniforms.uMirrorSize.value.set(y.width,y.height)};if(T){(!w.holdAll||w.holdDirection)&&te();return}A.copy(t.matrixWorld),D.copy(t.projectionMatrix),M=performance.now(),b&&b.mirror(),h.value=1;let X=s.lite.value;X&&l.mirrorPlain!==!1&&(s.lite.value=2);let Y=i.value;l.mirrorKeep===void 0&&(i.value=Ah(d,t.position,Y,o));let re=l.mirrorKeep===void 0?Rh(d,t.position):0;m(t,i.value,u.value>=.5,l.lodRangeOff,!0,re),g&&g.mirror();for(let Z of x)C.push(Z.visible),Z.visible=!1;try{te()}finally{h.value=0,s.lite.value=X,i.value=Y;for(let Z=x.length-1;Z>=0;Z--)x[Z].visible=C.pop();g&&g.main(),b&&b.main(),m(t,1,u.value>=.5,l.lodRangeOff)}};let F=n.onAfterShadows;n.onAfterShadows=function(V,q,te){F&&F.apply(this,arguments),!(te!==t||!w.visible)&&(P.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),R.setFromProjectionMatrix(P),(!w.frustumCulled||R.intersectsObject(w))&&w.drawMirror(V,q,te))},w.onBeforeRender=function(V,q,te){te===t&&f.begin(performance.now())},w.onAfterRender=function(V,q,te){te===t&&f.end()}}w.renderOrder=1,n.add(w);let E=new j,T=!1,A=new Ae,D=new Ae,B=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:o)&&!l.mirrorEveryFrame&&!!(z?z():(L++&1)===1),L=0;function H(_,R,P=!1,C=null){let F=C?Math.hypot(_.position.x-C.x,_.position.z-C.z):1/0,V=P?0:Fo.smoothstep(F,3.2,6.4);R.value=w.position.y=.02+V*(Nf(v.uniforms.uTime.value)-.02)+S.tick(v.uniforms.uTime.value),w.updateMatrixWorld(),v.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),_.updateWorldMatrix(!0,!1);let q=A.equals(_.matrixWorld)&&D.equals(_.projectionMatrix),te=f.update(q),X=performance.now()-M;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?T=B()&&(l.mirrorHold!=null||q):T=Dh(q,te,X,o,B()),!(T&&l.mirrorHoldMode!=="texture")&&(_.getWorldDirection(E),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-E.y,0),1),w.material.uniforms.uVfov.value=Fo.degToRad(_.fov),E.y=0,E.lengthSq()>1e-6&&(E.normalize(),w.material.uniforms.uCamF.value.set(E.x,E.z)))}return{mesh:w,updateCamera:H,ripples:k,swell:S}}function O4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],c=Math.hypot(s-n,a-o);if(!c)return[0,0,1];let p=(a-o)/c,d=(n-s)/c;return[p,d,p*(n-t[0])+d*(o-t[1])]})}var $0=.008333333333333333,c1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Wh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Nh(){return{remainder:0,trunk:Wh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Wh(.53+.3*c1(t),.3+.12*c1(t+9),.95+.35*c1(t+3),2.2))}}function Fh(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=s*t[c]-a*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function Oh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=$0;)Fh(e.trunk,n,null,$0),e.branches.forEach((r,s)=>Fh(r,o[s],e.trunk.a,$0)),e.remainder-=$0}var Qs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Ih({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new He,bbox:null,dynamics:Nh(),uTrunk:{value:new He},uBranch:{value:Array.from({length:6},()=>new He)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new He},uWidth:{value:12},init(p){this.bbox?this.bbox.union(p):this.bbox=p.clone(),p=this.bbox,this.base=p.min.y,this.height=p.max.y-p.min.y,this.cx=(p.min.x+p.max.x)/2,this.cz=(p.min.z+p.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(p.max.x-p.min.x,p.max.z-p.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(p){let d=e();d.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(u,l)=>{let m=l*2.39996323;return d.at(this.cx+Math.cos(m)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(m)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Oh(this.dynamics,p,h,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((u,l)=>u.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:Qs.centers.map(p=>new j(p[0],p[1],p[2]))},radii:{value:Qs.radii.map(p=>new j(...p))},right:{value:new j(...Qs.right)},depth:{value:new j(...Qs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(p){if(p&&p.isCompressedTexture){p.userData.bled=!0;return}if(!p||!p.image||p.userData.bled)return;let d=performance.now(),h=p.image.width,i=p.image.height,u=document.createElement("canvas");u.width=h,u.height=i;let l=u.getContext("2d",{willReadFrequently:!0});l.drawImage(p.image,0,0);let m=l.getImageData(0,0,h,i),x=m.data,g=h*i,z=new Float32Array(g),b=0,w=0,v=0,S=0;for(let E=0;E<g;E++){let T=x[E*4],A=x[E*4+1],D=x[E*4+2],B=(Math.max(T,A,D)-Math.min(T,A,D))/255,L=Math.min(Math.max((B-.05)/.07,0),1),H=L*L*(3-2*L);z[E]=H,H>.95&&(b+=T,w+=A,v+=D,S++)}let y=b/Math.max(S,1),f=w/Math.max(S,1),M=v/Math.max(S,1),k=228;for(let E=0;E<g;E++){let T=z[E],A=E*4;if(T<.5)x[A]=y,x[A+1]=f,x[A+2]=M;else if(T<1)for(let D=0;D<3;D++)x[A+D]=Math.min(255,Math.max(0,(x[A+D]-(1-T)*k)/T));x[A+3]=Math.round(T*255)}l.putImageData(m,0,0),p.image=u,p.needsUpdate=!0,p.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${g}, backdrop -> (${y|0},${f|0},${M|0}), ${(performance.now()-d).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function qh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new Oo,c={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let u=new bf("#ffedd2",.55);u.castShadow=!0,u.shadow.mapSize.set(4096,4096);let l=u.shadow.camera;l.left=-Mo.half,l.right=Mo.half,l.top=Mo.half,l.bottom=-Mo.half,l.near=Mo.near,l.far=Mo.far,u.shadow.bias=-8e-5,u.shadow.normalBias=.055;let m=new ra;m.position.set(8,2,0),a.add(m),u.target=m,a.add(u),a.add(new wf("#f4f2e8","#aeb492",.45)),c.light=u,p(.5)}function p(u){c.t=u;let l=(u-.5)*Math.PI*.85,m=c.base.clone().applyAxisAngle(new j(0,1,0),l);t.value.copy(m).negate(),c.light.position.copy(m.multiplyScalar(-420)).add(c.light.target.position)}function d(u){n.value=u?1:0,o.value=u?1:0,u?e.add(a):e.remove(a)}function h(){if(!c.light)return;let u=s.shadow||4096;if(u!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(u,u),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let l=4096/u;c.light.shadow.bias=-8e-5*l,c.light.shadow.normalBias=.055*l}}function i(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=a.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:a,placeSun:p,setLiveLight:d,updateShadowMapSize:h,updateShadowUniforms:i}}var q4=18/36;function j0(e){return 2*Math.atan(q4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(j0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Gh=-.135;function G4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Gh+t*(-.2068-Gh))*n}var V4=.122;function Vh({canvas:e}){let t=new Si(j0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:V4,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,G4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new j(3,4.45,120),s=new j(8,4.45,0);t.position.copy(r);let a=null,c=null,p={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(p.target)};e.style.touchAction="none";let d=()=>c||=import("./OrbitControls-AWVGPPT2.js").then(({OrbitControls:b})=>{let w=new b(t,e);w.target=p.target,w.enableDamping=!0,w.dampingFactor=.06,w.minDistance=6,w.maxDistance=320,w.maxPolarAngle=Math.PI*.495,w.enabled=!h.on,a=w}),h=null,i=()=>{};function u(b){h=b.FLY,i=()=>b.syncFromCamera()}function l(b,w,v,S,y,f){return t.position.set(b,w,v),t.lookAt(S,y,f),i(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function m(b){if(h.on=b==="fly",h.on)p.update(),i(),a&&(a.enabled=!1);else{let v=new j;t.getWorldDirection(v),p.target.copy(t.position).addScaledVector(v,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):d().catch(S=>{c=null,console.error("the orbit camera did not load",S)})}let w=document.getElementById("c-cam");w&&w.value!==b&&(w.value=b)}function x(){a&&(a.enabled=!1),t.position.copy(r),p.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=j0(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,i();let b=document.getElementById("c-cam");b&&(b.value="fly")}let g=1.33;function z(){x(),t.position.lerpVectors(s,r,g),p.target.copy(s)}return{camera:t,controls:p,heroFov:j0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:g,LOOKAT:l,setCamMode:m,restoreHero:x,restoreDefault:z,bindFly:u}}var mo=.008333333333333333,U4=mo*mo,l1=Math.exp(-.7*mo),$4=28,Js=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let d of r)this.inv[d]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(d,h,i)=>{let u=Math.hypot(...[0,1,2].map(l=>o[d*3+l]-o[h*3+l]));s.push({a:d,b:h,length:u,compliance:i})};for(let d=0;d<n;d++)for(let h=0;h<t;h++){let i=d*t+h;h+1<t&&a(i,i+1,1e-8),d+1<n&&a(i,i+t,1e-8),h+1<t&&d+1<n&&(a(i,i+t+1,5e-8),a(i+1,i+t,5e-8)),h+2<t&&a(i,i+2,2e-4),d+2<n&&a(i,i+2*t,2e-4)}let c=s.filter(d=>this.inv[d.a]+this.inv[d.b]>0),p=c.length;this.ends=new Int32Array(p*2),this.length=new Float64Array(p),this.alpha=new Float64Array(p),this.lambda=new Float64Array(p),this.share=new Float64Array(p),this.give=new Float64Array(p*2),c.forEach((d,h)=>{this.give[h*2]=this.inv[d.a],this.give[h*2+1]=this.inv[d.b],this.ends[h*2]=d.a*3,this.ends[h*2+1]=d.b*3,this.length[h]=d.length,this.alpha[h]=d.compliance/U4,this.share[h]=1/(this.inv[d.a]+this.inv[d.b]+this.alpha[h])}),this.taut=s.filter(d=>d.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let d=0;d<this.inv.length;d++){let h=r[0],i=1/0;for(let u of r){let l=Math.hypot(...[0,1,2].map(m=>o[d*3+m]-o[u*3+m]));l<i&&(i=l,h=u)}this.tetherPin[d]=h*3,this.tetherLength[d]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=mo;)this.substep(n,o),this.accumulator-=mo}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:c,nx:p,ny:d}=this,h=a.length;r.set(o),this.time+=mo;let i=this.time*2.6,u=this.time*4.3;for(let y=0,f=0,M=0;y<h;y++,++M===p&&(M=0,f++)){let k=y*3;if(!a[y]){o[k]=c[k],o[k+1]=c[k+1],o[k+2]=c[k+2],s[k]=s[k+1]=s[k+2]=0;continue}let E=M>0?k-3:k,T=M+1<p?k+3:k,A=f>0?k-3*p:k,D=f+1<d?k+3*p:k,B=r[T]-r[E],L=r[T+1]-r[E+1],H=r[T+2]-r[E+2],_=r[D]-r[A],R=r[D+1]-r[A+1],P=r[D+2]-r[A+2],C=L*P-H*R,F=H*_-B*P,V=B*R-L*_,q=Math.sqrt(C*C+F*F+V*V)||1;C/=q,F/=q,V/=q;let te=t(r[k],r[k+1],r[k+2]),X=te[0],Y=te[1],re=X-s[k],Z=-s[k+1],oe=Y-s[k+2],$=re*C+Z*F+oe*V,Q=Math.sqrt(X*X+Y*Y),ae=Math.max(0,Math.min(1,(3.5-Q)/1.5)),ne=1+3*ae*ae*(3-2*ae),ee=c[k]*.72+c[k+2]*.61,I=ae*Math.min(1.3,Q*1.35)*(.72*Math.sin(i+ee+c[k+1]*.65)+.28*Math.sin(u+ee*1.7-c[k+1]*1.2)),N=$+I,W=Math.max(-28,Math.min(28,1.05*ne*N*Math.abs(N))),G=(.06+.18*Math.min(10,Math.sqrt(re*re+Z*Z+oe*oe)))*(1+1.8*ae);s[k]=(s[k]+(W*C+G*(re-$*C))*mo)*l1,s[k+1]=(s[k+1]+(W*F+G*(Z-$*F)-9.81)*mo)*l1,s[k+2]=(s[k+2]+(W*V+G*(oe-$*V))*mo)*l1,o[k]+=s[k]*mo,o[k+1]+=s[k+1]*mo,o[k+2]+=s[k+2]*mo}let{ends:l,give:m,length:x,alpha:g,lambda:z,share:b,tetherPin:w,tetherLength:v}=this,S=x.length;z.fill(0);for(let y=0;y<$4;y++){for(let f=0;f<S;f++){let M=l[f*2],k=l[f*2+1],E=o[k]-o[M],T=o[k+1]-o[M+1],A=o[k+2]-o[M+2],D=Math.sqrt(E*E+T*T+A*A)||1e-9,B=(x[f]-D-g[f]*z[f])*b[f];z[f]+=B;let L=B/D,H=m[f*2]*L,_=m[f*2+1]*L;o[M]-=H*E,o[M+1]-=H*T,o[M+2]-=H*A,o[k]+=_*E,o[k+1]+=_*T,o[k+2]+=_*A}for(let f=0;f<h;f++)if(a[f]){let M=f*3,k=w[f],E=v[f],T=o[M]-c[k],A=o[M+1]-c[k+1],D=o[M+2]-c[k+2],B=T*T+A*A+D*D;if(B>E*E){let L=E/Math.sqrt(B);o[M]=c[k]+T*L,o[M+1]=c[k+1]+A*L,o[M+2]=c[k+2]+D*L}o[M+1]<n&&(o[M+1]=n)}}for(let y=0;y<h;y++)if(a[y]){let f=y*3;s[f]=(o[f]-r[f])/mo,s[f+1]=(o[f+1]-r[f+1])/mo,s[f+2]=(o[f+2]-r[f+2])/mo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Uh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),j4(e)}function j4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Ae).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new et().setFromObject(e)}function $h(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,c,p]=[t[s]*3,t[s+1]*3,t[s+2]*3],d=(i,u,l)=>e[i+l]-e[u+l],h=[0,1,2].map(i=>{let u=(i+1)%3,l=(i+2)%3;return d(p,c,u)*d(a,c,l)-d(p,c,l)*d(a,c,u)});for(let i of[a,c,p])for(let u=0;u<3;u++)r[i+u]+=h[u]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),c=n.get(a);if(!c){n.set(a,[[s]]);continue}let p=c.find(([d])=>r[d*3]*r[s*3]+r[d*3+1]*r[s*3+1]+r[d*3+2]*r[s*3+2]>.15);p?p.push(s):c.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function jh(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let p=n+1;p<a;p++){let d=t[p]*3;o+=e[d],r+=e[d+1],s+=e[d+2]}let c=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=c,r*=c,s*=c;for(let p=n+1;p<a;p++){let d=t[p]*3;e[d]=o,e[d+1]=r,e[d+2]=s}}}function K4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let c=0;c<o.length;c++){let p=n[c];o[c]=p.id,a[c]=p.blend,r.set(p.keys,c*4),s.set(p.weights,c*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var X4=1/30;function Kh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),c=s.count;o.updateWorldMatrix(!0,!1);for(let L=0;L<c;L++)a[L*3+1]=-s.getZ(L),a[L*3+2]=s.getY(L);let p=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),d=new e.Vector3(1,0,0).transformDirection(p),h=new e.Vector3(d.z,0,-d.x),i=L=>.208+.12*L*L,u=new Uint8Array(c),l=Int32Array.from({length:c},(L,H)=>H),m=L=>{for(;l[L]!==L;)l[L]=l[l[L]],L=l[L];return L},x=(L,H)=>{u[L]&&u[H]&&(l[m(L)]=m(H))},g=new Map;for(let L=0;L<c;L++){L%2048||(yield);let H=a[L*3],_=a[L*3+2];if(u[L]=Math.abs(H)<.858&&_<i(H)-.012,!u[L])continue;let R=H>.704?1:0,P=Math.round(H*1e4),C=Math.round(a[L*3+1]*1e4),F=Math.round(_*1e4),V=Math.abs(P)<5e4&&Math.abs(C)<5e4&&Math.abs(F)<5e4?(((P+5e4)*100001+(C+5e4))*100001+(F+5e4))*2+R:`${P},${C},${F},${R}`;g.has(V)?x(L,g.get(V)):g.set(V,L)}let z=r.index?.array||Uint32Array.from({length:c},(L,H)=>H);for(let L=0;L<z.length;L+=3)for(let H=0;H<3;H++){!H&&!(L%6144)&&(yield);let _=z[L+H],R=z[L+(H+1)%3];a[_*3]>.704==a[R*3]>.704&&x(_,R)}let b=new Map;for(let L=0;L<c;L++){if(L%4096||(yield),!u[L])continue;let H=m(L);b.has(H)||b.set(H,[]),b.get(H).push(L)}let w=[...b.values()].filter(L=>L.length>150),v=.004,S=.003,y=new Map,f=new Uint8Array(c),M=(L,H,_)=>Math.abs(L)<5e4&&Math.abs(H)<5e4&&Math.abs(_)<5e4?((L+5e4)*100001+(H+5e4))*100001+(_+5e4):`${L},${H},${_}`,k=0;for(let L=0;L<w.length;L++)for(let H of w[L]){k++%1024||(yield),f[H]=1;let _=M(Math.floor(a[H*3]/v),Math.floor(a[H*3+1]/v),Math.floor(a[H*3+2]/v));y.has(_)||y.set(_,[]),y.get(_).push({id:H,garment:L})}for(let L=0;L<c;L++)if(u[L]&&!f[L]){k++%384||(yield);let H=a[L*3],_=a[L*3+1],R=a[L*3+2],P=Math.floor(H/v),C=Math.floor(_/v),F=Math.floor(R/v),V=-1,q=S*S;for(let te=-1;te<=1;te++)for(let X=-1;X<=1;X++)for(let Y=-1;Y<=1;Y++)for(let re of y.get(M(P+te,C+X,F+Y))||[]){let Z=re.id*3,oe=H-a[Z],$=_-a[Z+1],Q=R-a[Z+2],ae=oe*oe+$*$+Q*Q;ae<q&&(q=ae,V=re.garment)}V>=0&&w[V].push(L)}yield,Uh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let E=new Int8Array(c).fill(-1);w.forEach((L,H)=>{for(let _ of L)E[_]=H});let T=this.line=sd(r,L=>E[L]>=0);r.index&&r.setIndex(T.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let L of w){let H=1/0,_=-1/0,R=1/0;for(let re of L)H=Math.min(H,a[re*3]),_=Math.max(_,a[re*3]),R=Math.min(R,a[re*3+2]);let P=p.getMaxScaleOnAxis(),C=(_-H)*P,F=Math.max(5,Math.ceil(C/.09)+1),V=Math.max(5,Math.ceil((i((H+_)/2)-R)*P/.09)+1),q=[],te=new e.Vector3;for(let re=0;re<V;re++)for(let Z=0;Z<F;Z++){let oe=H+(_-H)*Z/(F-1),$=re/(V-1);te.set(oe,0,i(oe)+(R-i(oe))*$).applyMatrix4(p),q.push(...te.toArray())}let X=new Js({nx:F,ny:V,positions:q,pins:[0,F-1]}),Y=[];for(let re of L){k++%1024||(yield);let Z=a[re*3],oe=a[re*3+2],$=Math.max(0,Math.min(F-1.00001,(Z-H)/(_-H)*(F-1))),Q=Math.max(0,Math.min(V-1.00001,(i(Z)-oe)/(i(Z)-R)*(V-1))),ae=Math.floor($),ne=Math.floor(Q),ee=$-ae,I=Q-ne,N=[ne*F+ae,ne*F+ae+1,(ne+1)*F+ae,(ne+1)*F+ae+1],W=[(1-ee)*(1-I),ee*(1-I),(1-ee)*I,ee*I],G=(i(Z)-oe)*P,J=Math.min(1,Math.max(0,(G-.03)/.09));Y.push({id:re,keys:N,weights:W,blend:J})}this.garments.push({patch:X,binding:Y,normal:h}),A.push({ids:L,w:(_-H)*P,x:(H+_)/2,at:re=>[(a[re*3]-H)*P,(i(a[re*3])-a[re*3+2])*P]})}yield;let D=ed(c,A.sort((L,H)=>L.x-H.x),r.index?.array),B=A.map(L=>{let H=Math.ceil(L.w*100)+1,_=new Float64Array(H),R=new Uint16Array(H);for(let P of L.ids)if(D[P*4+1]<900){let F=Math.min(H-1,Math.floor(D[P*4]/100));_[F]+=D[P*4+2],R[F]++}return P=>{let C=P*100-.5,F=Math.floor(C),V=q=>{for(let te=0;te<9;te++)for(let X of[q-te,q+te])if(X>=0&&X<H&&R[X])return _[X]/R[X];return 0};return V(F)+(V(F+1)-V(F))*(C-F)}});for(let L of T.strays){let H=-1,_=null,R=.1;A.forEach((P,C)=>{let F=P.at(L),V=Math.max(-F[0],F[0]-P.w,0);(V<R||V===R&&H>=0&&P.w<A[H].w)&&(R=V,H=C,_=[Math.min(P.w,Math.max(0,F[0])),Math.max(0,F[1])])}),H>=0&&(D[L*4]=_[0]*1e4,D[L*4+1]=_[1]*1e4,D[L*4+2]=B[H](_[0]),D[L*4+3]=H+2)}r.setAttribute("aCloth",new e.BufferAttribute(D,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,H)=>L+H.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,i)=>i);r.onmessage=h=>{let i=h.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let u=new Float32Array(i.data),l=u.length,m=this.from;if(!this.to)this.from=u.slice();else if(this.alpha===1)this.from=this.to;else{let z=this.from,b=this.to,w=this.alpha;for(let v=0;v<l;v++)z[v]+=(b[v]-z[v])*w;m=b}let x=performance.now(),g=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=u,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(g,.25),.001),this.buffer=m?m.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),p=K4(this),d=[a.buffer,c.buffer];for(let h of p)d.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:c,index:a,garments:p,dir:o.dir,top:o.top},d),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,X4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[c,p]=this.cfg.state(),d=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:p,buffer:d},d?[d]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let c=this.from,p=this.to,d=this.alpha,h=this.position.array,i=this.normal.array,u=this.affected;for(let l=0;l<u.length;l++){let m=u[l]*3,x=l*6;h[m]=c[x]+(p[x]-c[x])*d,h[m+1]=c[x+1]+(p[x+1]-c[x+1])*d,h[m+2]=c[x+2]+(p[x+2]-c[x+2])*d;let g=c[x+3]+(p[x+3]-c[x+3])*d,z=c[x+4]+(p[x+4]-c[x+4])*d,b=c[x+5]+(p[x+5]-c[x+5])*d,w=Math.sqrt(g*g+z*z+b*b)||1;i[m]=g/w,i[m+1]=z/w,i[m+2]=b/w}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:c}of this.garments){a.step(o,t);for(let{id:p,keys:d,weights:h,blend:i}of c)for(let u=0;u<3;u++){let l=0;for(let m=0;m<4;m++)l+=(a.x[d[m]*3+u]-a.rest[d[m]*3+u])*h[m];r[p*3+u]=this.rest[p*3+u]+l*i,s[p*3+u]=this.restNormal[p*3+u]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),jh(this.normal.array,this.joined||=$h(this.rest,this.mesh.geometry.index.array))}}}function Xh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},s=e;function a(v,S){let y=Math.sin(v*127.1+S*311.7)*43758.5453;return y-Math.floor(y)}let c=new Float64Array(256*6).fill(NaN);function p(v,S,y){c[v]=S,c[v+1]=y,c[v+2]=a(S,y),c[v+3]=a(S+1,y),c[v+4]=a(S,y+1),c[v+5]=a(S+1,y+1)}function d(v,S){let y=((S&15)*16+(v&15))*6;return(c[y]!==v||c[y+1]!==S)&&p(y,v,S),y+2}function h(v,S){let y=Math.floor(v),f=Math.floor(S),M=v-y,k=S-f;M=M*M*(3-2*M),k=k*k*(3-2*k);let E=d(y,f),T=c[E],A=c[E+1],D=c[E+2],B=c[E+3];return(T*(1-M)+A*M)*(1-k)+(D*(1-M)+B*M)*k}let i=new Float64Array(8),u=(v,S)=>{i[v]=c[S],i[v+1]=c[S+1],i[v+2]=c[S+2],i[v+3]=c[S+3]},l=es.toHalfFloat;function m(){let v=0,S=0;for(;v===0;)v=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(v))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},g={dir:new He(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(v){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*v+y*Math.sqrt(v)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*v,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(v,S,y,f){return x.x=v,x.y=S,x.z=y,this.atPoint(x,f)},atPoint({x:v,y:S,z:y},f){let M=this.dir,k=v*M.x+y*M.y-this.adv,E=-v*M.y+y*M.x,T=h(k*.04,E*.1),A=h(k*.17+7.3,E*.24-3.1),D=.45+1*T+.35*(A-.5),B=.55+.45*Math.min(Math.max((S-s+.4)/5,0),1),L=this.U*D*B,H=(A-.5)*.45,_=Math.cos(H),R=Math.sin(H);return f.x=L*(M.x*_-M.y*R),f.y=L*(M.x*R+M.y*_),f}},z={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new He},uSize:{value:new He(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(v){this.box=v;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let y=0;y<this.H;y++)for(let f=0;f<this.W;f++)this.w0[y*this.W+f]=2*Math.PI*(1.15+.09*(h(f*.11,y*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new Qn(this.data,this.W,this.H,ta,Zn),this.tex.minFilter=this.tex.magFilter=sn,this.tex.wrapS=this.tex.wrapT=gi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(v.min.x,v.min.z),this.uSize.value.set(v.max.x-v.min.x,v.max.z-v.min.z)},step(v){if(!this.box)return;let{W:S,H:y,d:f,v:M,w0:k,data:E}=this,T=this.uSize.value.x/S,A=this.uSize.value.y/y,D=this.uMin.value.x,B=this.uMin.value.y,L=.38,H=.7,_=.16,R=3,P=g.dir.x,C=g.dir.y,F=g.adv,V=g.U,q=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),te=.35,X=(1-te)*1.05*g.mean*g.mean*q*q,Y=H*X*P,re=H*X*C,Z=H*te,oe=NaN,$=NaN,Q=NaN,ae=NaN;for(let ne=0;ne<y;ne++){let ee=B+(ne+.5)*A,I=ee*C,N=ee*P;for(let W=0;W<S;W++){let G=ne*S+W,J=G*2,ce=D+(W+.5)*T,le=ce*P+I-F,he=-ce*C+N,K=le*.04,ie=he*.1,fe=Math.floor(K),ve=Math.floor(ie);K-=fe,ie-=ve,K=K*K*(3-2*K),ie=ie*ie*(3-2*ie),(fe!==oe||ve!==$)&&(oe=fe,$=ve,u(0,d(fe,ve)));let xe=(i[0]*(1-K)+i[1]*K)*(1-ie)+(i[2]*(1-K)+i[3]*K)*ie;K=le*.17+7.3,ie=he*.24-3.1,fe=Math.floor(K),ve=Math.floor(ie),K-=fe,ie-=ve,K=K*K*(3-2*K),ie=ie*ie*(3-2*ie),(fe!==Q||ve!==ae)&&(Q=fe,ae=ve,u(4,d(fe,ve)));let be=(i[4]*(1-K)+i[5]*K)*(1-ie)+(i[6]*(1-K)+i[7]*K)*ie,ke=V*(.45+1*xe+.35*(be-.5))*q,Me=(be-.5)*.45,De=Math.cos(Me),Ne=Math.sin(Me),ct=ke*(P*De-C*Ne),ut=ke*(P*Ne+C*De),zt=Math.sqrt(ct*ct+ut*ut),ge=k[G],Fe=W>0?J-2:J,Ue=W<S-1?J+2:J,At=ne>0?J-2*S:J,nt=ne<y-1?J+2*S:J,kt=f[Fe]+f[Ue]+f[At]+f[nt]-4*f[J],Tt=f[Fe+1]+f[Ue+1]+f[At+1]+f[nt+1]-4*f[J+1],Lt=Y+Z*zt*ct-ge*ge*f[J]-2*L*ge*M[J]+R*kt,je=re+Z*zt*ut-ge*ge*f[J+1]-2*L*ge*M[J+1]+R*Tt;M[J]+=Lt*v,M[J+1]+=je*v,f[J]+=M[J]*v,f[J+1]+=M[J+1]*v;let Wt=Math.sqrt(f[J]*f[J]+f[J+1]*f[J+1]);Wt>_&&(f[J]*=_/Wt,f[J+1]*=_/Wt),E[G*4]=l(f[J]),E[G*4+1]=l(f[J+1]),E[G*4+2]=l(zt)}}this.tex.needsUpdate=!0}},b=new He,w=Kh(Be,(v,S,y)=>(g.at(v,S,y,b),[b.x,b.y]),n?null:{url:t,dir:g.dir.toArray(),top:s,state:()=>[g.U,g.adv]});return{WIND:r,Wind:g,Grass:z,Cloth:w}}function Yh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,c=0,p=0,d="loading",h=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let m=a===1?100:Math.min(99,Math.round(a*100));m!==s&&(s=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},i=l=>{Number.isFinite(l)&&(c=Math.max(c,l),h(c))},u=l=>{clearInterval(p),p=setInterval(()=>{if(a>=l-5e-4){clearInterval(p);return}h(Math.max(c,a+(l-a)*.08))},120)};return h(.02),e(l=>{if(l.type==="progress"&&l.total)i(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];m&&typeof l.frac=="number"?(clearInterval(p),i(m[0]+(m[1]-m[0])*Math.min(1,l.frac))):m&&(i(m[0]),u(l.stage==="warming"?.855:m[1]))}else l.type==="ready"&&(clearInterval(p),i(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||d==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&i(Math.min(.99,l.data.f))}),{ready(){d!=="done"&&(d="done",clearInterval(p),t())},get state(){return d}}}var Zh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),f1=e=>Math.atan2(Math.sin(e),Math.cos(e)),Y4=1.9;function Qh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:c,lens:p=()=>{}}){let d={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(I=innerWidth/innerHeight)=>{let N=Zh((I-.5)/1.1),W=d.tall,G=d.wide,J=W.fov+(G.fov-W.fov)*N,ce=2*Math.atan(Math.tan(d.open*Math.PI/180)/I)*180/Math.PI;return{fov:Math.min(J,Math.max(32,ce)),pitch:W.pitch+(G.pitch-W.pitch)*N}},i=0,u=null,l=()=>u?u.lens(innerWidth/innerHeight):h(),m=I=>{I===i&&!I||(i=I,p(I,l().fov,d.near))},x=null,g=[],z="free",b=null,w=new Mf,v=new He;function S(I){I.updateWorldMatrix(!0,!1);let N=I.geometry;N.boundingBox||N.computeBoundingBox();let W=N.boundingBox.clone(),G=N.attributes.position,J=-1/0,ce=new j,le=(W.max.x-W.min.x)*.2,he=(W.min.z+W.max.z)/2;if(G&&G.array)for(let ve=0;ve<G.count;ve++)ce.fromBufferAttribute(G,ve),Math.abs(ce.x)<le&&ce.z>he&&ce.y>J&&(J=ce.y);Number.isFinite(J)||(J=W.min.y+(W.max.y-W.min.y)*.4);let K=I.matrixWorld.clone(),ie=new j(0,J,he+(W.max.z-he)*.15).applyMatrix4(K),fe=new j().setFromMatrixColumn(K,2);fe.y=0,fe.normalize(),x={mat:K,inv:K.clone().invert(),bb:W,seat:ie,fwd:fe}}function y(I,N=0){I.updateWorldMatrix(!0,!1);let W=I.geometry;W.boundingBox||W.computeBoundingBox();let G=W.boundingBox.clone();N&&G.expandByScalar(-N),g.push({inv:I.matrixWorld.clone().invert(),bb:G})}let f=new j,M=new j,k=new et,E=new af,T=new j;function A(I,N,W,G,J){if(f.copy(W.origin).applyMatrix4(I),M.copy(W.direction).transformDirection(I),k.copy(N),G){let ce=new j().setFromMatrixColumn(J,0).length(),le=new j().setFromMatrixColumn(J,1).length(),he=new j().setFromMatrixColumn(J,2).length();k.min.x-=G/ce,k.max.x+=G/ce,k.min.y-=G/le,k.max.y+=G/le,k.min.z-=G/he,k.max.z+=G/he}return E.set(f,M),E.intersectBox(k,T)?T.applyMatrix4(I.clone().invert()).distanceTo(W.origin):1/0}function D(I,N,W){if(!x||!c())return!1;let G=t.getBoundingClientRect();v.set((I-G.left)/G.width*2-1,-((N-G.top)/G.height)*2+1),e.updateMatrixWorld(),w.setFromCamera(v,e);let J=w.ray,ce=x.seat.distanceTo(J.origin),le=G.height/2/Math.tan(e.fov*Math.PI/360),he=Math.max(.05,(W?14:4)*ce/le),K=A(x.inv,x.bb,J,he,x.mat);if(!Number.isFinite(K))return!1;for(let ie of g)if(A(ie.inv,ie.bb,J,0,null)<K-.3)return!1;if(s()){let ie=s(),fe=J.origin.x-ie.x,ve=J.origin.z-ie.z,xe=J.direction.x,be=J.direction.z,ke=xe*xe+be*be,Me=2*(fe*xe+ve*be),De=fe*fe+ve*ve-.6*.6,Ne=Me*Me-4*ke*De;if(ke>1e-9&&Ne>0){let ct=(-Me-Math.sqrt(Ne))/(2*ke);if(ct>0&&ct<K-.3&&J.origin.y+J.direction.y*ct<ie.top)return!1}}return!0}let B=(I,N,W,G=new j)=>G.set(x.seat.x+x.fwd.x*W-x.fwd.z*I,x.seat.y+N,x.seat.z+x.fwd.z*W+x.fwd.x*I),L=()=>Math.atan2(-x.fwd.x,-x.fwd.z);function H(I,N,W=new j){B(0,d.up+Math.sin(N)*d.nod,d.ahead,W);let G=d.lean+d.dip*Zh((-N-.15)/.75);return W.x+=Math.sin(I)*G,W.z+=Math.cos(I)*G,W}let _=()=>{let I=L(),{pitch:N}=h();return{pos:H(I,N),yaw:I,pitch:N}};function R(){let I=new j;x.mat.decompose(new j,new jt,I);let N=x.seat.clone().applyMatrix4(x.inv),W=B(0,0,(x.bb.max.z-N.z)*I.z+Y4+.35),G=s();if(G){let J=W.x-G.x,ce=W.z-G.z,le=Math.hypot(J,ce);if(le<G.r+.2){let he=(G.r+.2)/Math.max(le,.001);W.x=G.x+J*he,W.z=G.z+ce*he}}return W.y=Math.max(1.2,r(W.x,W.z)+1.8),{pos:W,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let P=I=>(I=Math.pow(I,.85),I*I*I*(I*(6*I-15)+10));function C(I){let N=0;for(let he=1;he<I.length;he++)N+=Math.hypot(I[he].x-I[he-1].x,I[he].z-I[he-1].z);let W=Math.min(600,Math.max(8,Math.ceil(N/.08))),G=N/W,J=[I[0]],ce=1,le=0;for(let he=1;he<W;he++){let K=I[ce-1],ie=I[ce],fe=Math.hypot(ie.x-K.x,ie.z-K.z);for(;he*G-le>fe&&ce<I.length-1;)le+=fe,ce++,K=ie,ie=I[ce],fe=Math.hypot(ie.x-K.x,ie.z-K.z);let ve=(he*G-le)/(fe||1);J.push({x:K.x+(ie.x-K.x)*ve,z:K.z+(ie.z-K.z)*ve})}if(J.push(I.at(-1)),I.length>2)for(let he=Math.ceil(2*(.4/G)**2)+6;he--;){let K=J[0];for(let ie=1;ie<W;ie++){let fe=J[ie];J[ie]={x:fe.x*.5+(K.x+J[ie+1].x)*.25,z:fe.z*.5+(K.z+J[ie+1].z)*.25},K=fe}}return{p:J,L:N}}let F=.8,V=new j;function q(I,N,W,G,J=f1(N.yaw-n.yaw)){let ce=(G==="seated"?n.vel:V).clone().setY(0).clampLength(0,3);V.set(0,0,0),b={lens:i,T:W,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:J,end:N,way:W?C([{x:e.position.x,z:e.position.z},...I,{x:N.pos.x,z:N.pos.z}]):null,coast:ce,t:0,next:G}}function te(I){let N=I.x-x.seat.x,W=I.z-x.seat.z,G=x.fwd,J=-N*G.z+W*G.x,ce=N*G.x+W*G.z,le=s(),he=J<0?-1:1,K=[];if(ce<.9&&!(Math.abs(J)<1.2&&ce>.2)){if(le){let ie=B(he*2.1,0,-.3),fe=ie.x-I.x,ve=ie.z-I.z,xe=Math.min(1,Math.max(0,((le.x-I.x)*fe+(le.z-I.z)*ve)/(fe*fe+ve*ve||1)));Math.hypot(I.x+fe*xe-le.x,I.z+ve*xe-le.z)<1.1&&(he=-he)}(Math.abs(J)<1.6||ce<-.6)&&K.push(B(he*2.15,0,-.3)),K.push(B(he*1.35,0,.95))}else ce>1.1&&K.push(B(Math.max(-.5,Math.min(.5,J)),0,.9));return{list:K,way:he}}function X(){let{list:I,way:N}=te(e.position),W=_(),G=f1(W.yaw-n.yaw);Math.abs(G)>2.6&&G*N>0&&(G-=N*2*Math.PI);let J=0,ce=e.position;for(let le of[...I,W.pos])J+=Math.hypot(le.x-ce.x,le.z-ce.z),ce=le;q(I,W,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(J,.62),2.2+.75*Math.abs(G))),"seated",G)}function Y(I,N=null){if(!(!(x||N)||z==="in"||z==="seated")){if(u=N,z="in",a(!0),u){let W=u.pose(innerWidth/innerHeight),G=f1(W.yaw-n.yaw);q([],W,I?0:u.lasts(e.position.distanceTo(W.pos),Math.abs(G)),"seated",G),I&&Z(0);return}I?(q([],_(),0,"seated"),Z(0)):X()}}function re(){if(z!=="seated"&&z!=="in")return;if(u){q([],u.out(n),u.up,"free"),z="out",a(!1);return}let I=z==="seated"||e.position.distanceTo(x.seat)<1.6,N=R(),W=I?[]:te(e.position).list;q(W,N,I?1.7:2.2,"free"),z="out",a(!1)}function Z(I){if(z!=="free"){if((z==="seated"||z==="in")&&o()&&re(),n.vel.set(0,0,0),b){let N=b;N.t=Math.min(N.T,N.t+I);let W=N.T>0?N.t/N.T:1,G=P(W),{from:J,end:ce}=N;if(W<1){let{p:le}=N.way,he=N.t<F?N.t*(1-N.t/F)**3:0,K=G*(le.length-1),ie=Math.min(le.length-2,Math.floor(K)),fe=K-ie;V.copy(e.position),e.position.set(le[ie].x+(le[ie+1].x-le[ie].x)*fe+N.coast.x*he,J.y+(ce.pos.y-J.y)*G,le[ie].z+(le[ie+1].z-le[ie].z)*fe+N.coast.z*he),I>0&&V.subVectors(e.position,V).divideScalar(I),n.yaw=J.yaw+N.turn*G,n.pitch=J.pitch+(ce.pitch-J.pitch)*G}else e.position.copy(ce.pos),n.yaw=J.yaw+N.turn,n.pitch=ce.pitch,V.set(0,0,0);n.lookX=n.lookY=0,m(N.lens+((N.next==="seated"?1:0)-N.lens)*G),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N.t>=N.T&&(z=N.next,b=null,u&&(z==="free"?u=null:u.settle()));return}z==="seated"&&(m(1),u?u.keep(n,I,e.position):(n.pitch=Math.max(d.down,Math.min(d.high,n.pitch)),H(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let oe=null,$=null,Q=0,ae=0,ne=!1;t.addEventListener("pointerdown",I=>{I.isPrimary&&I.button===0&&($={id:I.pointerId,x:I.clientX,y:I.clientY,t:performance.now()})}),addEventListener("pointerup",I=>{let N=$;if($=null,!N||I.pointerId!==N.id)return;let W=I.pointerType!=="mouse",G=W?12:6;Math.hypot(I.clientX-N.x,I.clientY-N.y)>G||performance.now()-N.t>600||(z==="free"&&D(I.clientX,I.clientY,W)?Y(!1):z==="free"&&oe&&(v.set(I.clientX/innerWidth*2-1,1-I.clientY/innerHeight*2),e.updateMatrixWorld(),w.setFromCamera(v,e),oe.hit(w.ray)&&Y(!1,oe)))}),t.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||I.buttons){ne&&ee(!1);return}let N=I.clientX,W=I.clientY,G=()=>{Q=performance.now(),ee(z==="free"&&D(N,W,!1))};clearTimeout(ae),performance.now()-Q>60?G():ae=setTimeout(G,60)}),t.addEventListener("pointerleave",()=>ee(!1));function ee(I){I!==ne&&(ne=I,document.body.classList.toggle("over-bench",I))}return{addBench:S,addOccluder:y,get offer(){return oe},set offer(I){oe=I},tick:Z,sit:Y,stand:re,pose:_,headAt:H,holds:()=>z!=="free",release(){z!=="free"&&(z="free",b=null,m(0),a(!1),u=null)},refit(){i&&p(i,l().fov,d.near)},lens:h,get state(){return z},get place(){return u},ready:()=>!!x&&c(),far:I=>x?Math.hypot(I.x-x.seat.x,I.z-x.seat.z):1/0,get info(){return x&&{seat:x.seat.toArray(),fwd:x.fwd.toArray(),ground:r(x.seat.x,x.seat.z)}},LOOK:d}}function Jh(e,t){let n=e.matrixWorld.clone().invert(),o=new Ae,r=Bi(n),s=new Qt,a=new et,c=new j,p=new j,d=[],h=new WeakMap;function i(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,g.matrixWorld),c.setFromMatrixPosition(o);let z=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!z||c.y<.2||c.y>3.2)return 0;let b=t.z[z>0?1:0];if(Math.abs(c.z-b)>5)return 0;o.multiply(g.projectionMatrixInverse);for(let w=0;w<4;w++)if(p.set(w&1?1:-1,w&2?1:-1,-1).applyMatrix4(o),(p.z-b)*z<.1||(p.sub(c),p.z*z>=0)||(p.multiplyScalar((b-.4*z-c.z)/p.z).add(c),!(p.x>t.x[0]+.6&&p.x<t.x[1]-.6&&p.y>-.35&&p.y<3.3)))return 0;return z}function u(g){g?.visible&&(g.visible=!1,d.push(g))}function l(g,z){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let b=h.get(g);b||(g.updateWorldMatrix(!0,!1),b=g.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,g.matrixWorld)),h.set(g,b)),(z>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&u(g)}function m(g,z,b,w,v){let S=i(g);if(S){if(u(z),v){o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let y=t.z[S>0?1:0],f=(M,k)=>{!M.visible||!M.geometry.boundingBox||(a.copy(r.local(M,k)),S>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(M))};for(let{mesh:M,drift:k}of v)f(M,k);for(let M of b)f(M.mesh,1.05);for(let M of w)for(let k of M.meshes)f(k,1.05);return}for(let y of b)l(y.mesh,S);for(let y of w)for(let f of y.meshes)l(f,S)}}function x(){for(r.end();d.length;)d.pop().visible=!0}return{covered:i,begin:m,end:x}}var Z4="6.0.21",Q4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function e3(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var a3=typeof window>"u";function J4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Gn=(()=>{if(a3)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=J4(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),t3=34962;function ey(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Gn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Gn?.iOSVersion!==void 0&&Gn.iOSVersion>=14)){let c=ry(e);if(c==="80162181255")a=a.filter(([,,p])=>p>=14);else{let p=a.filter(([,d])=>d===c);p.length&&(a=p)}}return a=ny(a,Gn?.iOSVersion,!!Gn?.isIpad),a.map(([c])=>`apple ${c} gpu`)}var ty=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function oy(e,t){let n=ty.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function ny(e,t,n){if(!t)return e;let o=oy(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function ry(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(t3,r),e.bufferData(t3,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function ay(e,t,n){return t==="apple gpu"?ey(e,t,n):[t]}function ei(e){"@babel/helpers - typeof";return ei=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ei(e)}function sy(e,t){if(ei(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(ei(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function iy(e){var t=sy(e,"string");return ei(t)=="symbol"?t:t+""}function cy(e,t,n){return(t=iy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var o3=class extends Error{constructor(...e){super(...e),cy(this,"name","OutdatedBenchmarksError")}};function ly(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var u1=[],n3=[];function fy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,c=0,p,d,h=0,i=0;for(;h<o;)n3[h]=e.charCodeAt(s+h),u1[h]=++h;for(;i<r;)for(a=t.charCodeAt(s+i),p=i++,c=i,h=0;h<o;h++)d=a===n3[h]?p:p+1,p=u1[h],c=u1[h]=p>c?d>c?c+1:d:d>p?p+1:d;return c}function uy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function dy(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function my(e){return e!=null}var s3=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${Z4}/dist/benchmarks`}={})=>{let a={},c=!1;if(a3)return{tier:0,type:"SSR"};let{isIpad:p=!!Gn?.isIpad,isMobile:d=!!Gn?.isMobile,screenSize:h=window.screen,loadBenchmarks:i=async y=>{let[f,...M]=await fetch(`${s}/${y}`).then(k=>k.json());if(parseInt(f.split(".")[0],10)<4)throw new o3("Detect GPU benchmark data is out of date. Please update to version 4x");return M}}=n,{renderer:u}=n,l=y=>{let f=d?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let M of f)if(y.includes(M))return M};async function m(y){let f=l(y);if(!f)return;let M=`${d?"m":"d"}-${f}${p?"-ipad":""}.json`,k=a[M]=a[M]??i(M),E;try{E=await k}catch(q){if(q instanceof o3)throw q;c=!0;return}let T=ly(y),A=E.filter(([,q])=>q===T);A.length||(A=E.filter(([q])=>q.includes(y)));let D=A.length;if(D===0)return;let B=uy(y),[L,,,,H]=D>1?A.map(q=>[q,fy(B,q[2])]).sort(([,q],[,te])=>q-te)[0][0]:A[0],_=Number.MAX_VALUE,R,{devicePixelRatio:P}=window,C=h.width*P*h.height*P;for(let q of H){let[te,X]=q,Y=te*X,re=Math.abs(C-Y);re<_&&(_=re,R=q)}if(!R)return;let[,,F,V]=R;return[_,F,L,V]}let x=(y,f,M,k,E)=>({device:E,fps:k,gpu:M,isMobile:d,tier:y,type:f}),g,z="";if(u)u=e3(u),g=[u];else{let y=o||dy(Gn?.isSafari12,r);if(!y)return x(0,"WEBGL_UNSUPPORTED");let f=Gn?.isFirefox?null:y.getExtension("WEBGL_debug_renderer_info");if(u=f?y.getParameter(f.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),!u)return x(1,"FALLBACK");z=u,u=e3(u),g=ay(y,u,d)}if(!d&&u==="apple gpu")return x(r3(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(g.map(m))).filter(my).sort(([y=Number.MAX_VALUE,f],[M=Number.MAX_VALUE,k])=>y===M?f-k:y-M);if(!b.length){let y=u.replace(/,/g,""),f=Q4.find(M=>y.includes(M));return f?x(0,"BLOCKLISTED",f):c?x(1,"BENCHMARK_FETCH_FAILED",`${u} (${z})`):x(1,"FALLBACK",`${u} (${z})`)}let[,w,v,S]=b[0];return w===-1?x(0,"BLOCKLISTED",v,w,S):x(r3(w,d?e:t),"BENCHMARK",v,w,S)};function r3(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var i3=[.003,.006],d1=6e3;function c3({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new j,c=new j;function p(i,u=0){i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),r.some(l=>l.o===i)||r.push({o:i,least:u})}function d(){if(o.lakeLevels===!1)return;let i=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:u,least:l}of r){let m=u.geometry,x=m.index,g=m.boundingSphere;u.getWorldScale(c);let z=a.copy(g.center).applyMatrix4(u.matrixWorld).distanceTo(e.position)-g.radius*Math.max(c.x,c.y,c.z),b=x;for(let{error:w,index:v}of u.userData.lod?.fine||[])v.count<b.count&&(w<=l||z>w*i)&&(b=v);b!==x&&(s.push(u,x),m.setIndex(b))}}function h(){for(;s.length;){let i=s.pop();s.pop().geometry.setIndex(i)}}return{add:p,mirror:d,main:h,list:r}}var m1=5e4,l3=e=>e.isInterleavedBufferAttribute?e.data:e,p1=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function f3(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(l3(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(l3(s)))&&o.push(r)}),o}function u3(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:c=new Set}){return new Promise((p,d)=>{let h;try{h=new Worker(n,{type:"module"})}catch(g){d(g);return}let i=[],u=performance.now(),l=0,m=(g,z,b,w)=>{let v=g.geometry,S=v.index,y=v.attributes.position;if(!S||!S.array||!y||v.groups.length)return;let f=y.count,M=new Float32Array(f*3);for(let E=0;E<f;E++)M[E*3]=y.getX(E),M[E*3+1]=y.getY(E),M[E*3+2]=y.getZ(E);let k=new Uint32Array(S.array);i.push({id:l,o:g,level:z,before:k.length/3,n:f}),h.postMessage({id:l++,index:k,positions:M,target:Math.max(3,Math.floor(k.length*b/3)*3),error:w/p1(g),lock:z==="near"},[k.buffer,M.buffer])};for(let g of e)m(g,"near",g.userData.lightenRatio||o,g.userData.lightenError||r),s&&m(g,"far",s.ratio,s.error);if(s)for(let g of a)m(g,"far",s.ratio,s.error);if(!i.length){h.terminate(),p([]);return}let x=new Map;h.onerror=g=>{h.terminate(),d(g.error||new Error(g.message))},h.onmessage=({data:{id:g,index:z}})=>{if(x.set(g,z),x.size<i.length)return;h.terminate();for(let v of t)v.geometry.dispose();let b=new Map;for(let v of i){let S=x.get(v.id),y=new ye(v.n<=65536?new Uint16Array(S):S,1),f=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});v.level==="near"?(v.o.geometry.setIndex(y),f.near=y):f.far=y;let M=b.get(v.o)||b.set(v.o,[v.o.name,v.before,v.before,v.before]).get(v.o);M[v.level==="near"?2:3]=S.length/3}for(let v of t)c.has(v.geometry)||da(v,new Set);let w=[...b.values()];w.forEach(v=>v.push(Math.round(performance.now()-u))),p(w)}})}function K0(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:p1(t)}})}function d3(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,c)=>{let p;try{p=new Worker(t,{type:"module"})}catch(l){c(l);return}let d=performance.now(),h=new Map,i=[];for(let l of e)if(l.before=l.index.length/3,n&&i.push({j:l,ratio:n,error:o}),r)for(let m of r.errors)i.push({j:l,ratio:0,error:m,fine:!0});let u=i.length;if(!u){p.terminate(),a([]);return}p.onerror=l=>{p.terminate(),c(l.error||new Error(l.message))},p.onmessage=({data:{id:l,index:m}})=>{let{j:x,error:g,fine:z}=i[l],b=new ye(x.n<=65536?new Uint16Array(m):m,1),w=h.get(x)||h.set(x,[x.o.name,x.before,0]).get(x),v=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(z?((w.fine||={})[g]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:g,index:b}),v.fine.sort((S,y)=>S.error-y.error))):(v.far=b,w[2]=m.length/3),--u===0){if(p.terminate(),r)for(let{o:y}of e){let{near:f,fine:M}=y.userData.lod;M&&s(()=>x1(y,r.moving.includes(y)?M.at(-1).index:f))}let S=[...h.values()];S.forEach(y=>y.push(Math.round(performance.now()-d))),a(S)}},i.forEach(({j:l,ratio:m,error:x},g)=>{let z=i[g+1]?.j!==l,b=z?l.index:l.index.slice(),w=z?l.positions:l.positions.slice();p.postMessage({id:g,index:b,positions:w,target:Math.max(3,Math.floor(l.before*m)*3),error:x/l.scale,lock:!1},[b.buffer,w.buffer]),z&&(l.index=l.positions=null)})})}var py=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function h1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let c=0,p=0;c<o;c++)for(let d=0;d<s.itemSize;d++)a[p++]=s.getComponent(c,d);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:p1(t),stretch:py(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function ti(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let c=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(a.material)||!c.index||(a.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||a.onBeforeRender!==ra.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(c.attributes).some(p=>p.isInstancedBufferAttribute||p.usage===bi)||s(a)||n(a)||r.push(a)}),r}function v1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(i){s(i);return}let c=[],p=performance.now(),d=0,h=()=>{let{o:i,index:u,positions:l,attributes:m,scale:x,stretch:g}=e[d];a.postMessage({mesh:{index:u,positions:l,attributes:m,scale:x,stretch:g,errors:n,keep:i.userData.keepThin??.5}})};a.onerror=i=>{a.terminate(),s(i.error||new Error(i.message))},a.onmessage=({data:i})=>{let u=e[d],l=u.o.userData.lod||={near:u.o.geometry.index,far:null,on:"near"},m=l.near.count,x=[u.o.name,u.index.length/3,m/3];i.forEach((g,z)=>{g.length>m/1.5||(m=g.length,x.push(m/3),(l.fine||=[]).push({error:n[z],index:new ye(u.n<=65536?new Uint16Array(g):g,1)}))}),c.push(x),o(u),u.index=u.positions=u.attributes=null,++d<e.length?h():(a.terminate(),c.ms=Math.round(performance.now()-p),r(c))},h()})}function x1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function m3(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function qr({at:e=80,back:t=65}){let n=[],o=new j,r=new j;function s(u){u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),n.push(u)}let a=!1;function c(u){a=!1;for(let l of n){let m=l.userData.lod;if(!m||!m.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let x=o.distanceTo(u.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&x>e?(l.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&x<t&&(l.geometry.setIndex(m.near),m.on="near",a=!0)}}function p(u){return c(u),a}function d(){for(let u of n){let l=u.userData.lod;l&&l.far&&l.on==="near"&&u.geometry.setIndex(l.far)}}function h(){for(let u of n){let l=u.userData.lod;if(l&&l.far&&l.on==="near"){let m=l.drawn||l.near;u.geometry.index!==m&&u.geometry.setIndex(m)}}}function i(u,l,m=1/3){for(let x of n){let g=x.userData.lod;if(!g.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let z=o.distanceTo(u.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=g.on==="far"?g.far:g.near;for(let{error:w,index:v}of g.fine)v.count<b.count&&z>(g.drawn===v?.9:1)*w*l/m&&(b=v);g.drawn=b,x.geometry.index!==b&&x.geometry.setIndex(b)}}return{add:s,update:p,meshes:n,mirror:d,main:h,eye:i}}var Xn=typeof WebAssembly=="object"&&Ec.supported,Yo=Xn?Ec:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Xn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var _o="v874",T3="v797",_3,hy=new Promise(e=>{_3=e}),$e=new URLSearchParams(location.search).has("dev");$e&&document.body.classList.add("dev");var R3=Promise.resolve(q2).then(Sd),Ce=new URLSearchParams(location.search),en=matchMedia("(hover: none) and (pointer: coarse)").matches,Qe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Qe;Qe.slim=xu;var ze=(()=>{try{return new uf({powerPreference:en?"high-performance":"default",antialias:Ce.has("aa"),preserveDrawingBuffer:Ce.has("capture")})}catch(e){throw qn("This browser could not start WebGL 2 for the island."),e}})();ze.debug.checkShaderErrors=$e;var{WORLD_URL:A3,GLB_URL:L3,GLB_ABS:k1,GLB_BYTES:p3,halfMeadow:vy,MEADOW_URL:xy,MEADOW_ABS:gy,MEADOW_SOURCE:uc,MEADOW_REST_URL:yy,MEADOW_REST_ABS:D3}=Ou(Ce,$e,en&&Xn);window.WORLD_URL=A3;var T1=()=>import("./ktx2-loader-PES62OID.js"),_1=/island_world_phone/.test(L3)?T1():null;_1?.catch(()=>{});en&&o1(ze,4);Lf(ze,{size:en?512:1024});var vi=Yh({onReport:V2,onEnd:()=>{Zo.readyAt||(Zo.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),E0?1800:300)}}),wy=performance.now(),H3=(async()=>{let e=E0?await U2(k1,_o,p3):null;return Wi({url:L3,abs:k1,blob:e,size:p3,cache:!A3&&!$e&&!e?"background":!1},(t,n)=>qt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),qn("The island could not load."),null));fh(ze);ze.shadowMap.enabled=!0;ze.shadowMap.type=K1;var $n=!en&&!Ce.get("tier")&&!Ce.has("capture")?await s3({glContext:ze.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,W1=!!($n&&$n.type==="BENCHMARK"&&$n.tier<=1),by=W1||!Xn;Xn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");$n&&console.info(`gpu: ${$n.gpu||"?"} rank ${$n.tier} (${$n.type})${$n.fps?" (~"+$n.fps+" fps in the table)":""}${W1?" - the light tier":""}`);var B3=!1,tn=zh({renderer:ze,q:Ce,touchFirst:en,dev:$e,knobs:Qe,mirrorTarget:()=>Co&&Co.getRenderTarget(),onDprChange:()=>{B3&&co.resize()},light:by,hooks:{samples:e=>{let t=co.samples;return co.setSamples(e),t},kuwHalf:e=>{let t=co.kuwaharaHalf;return co.setKuwaharaHalf(e),t},bladeNear:e=>{let t=pi.value;return pi.value=e,Di({near:e,far:hc.value,from:Kr.value.x,to:Kr.value.y,feet:vc.value}),t}}}),Se=tn.memory,Zo=tn.TIER;Se&&o1(ze,4);window.TIER=Zo;window.applyDpr=tn.applyDpr;Object.assign(ze.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ze.setDrawingBufferSize(innerWidth,innerHeight,tn.fitDpr(tn.dpr));addEventListener("resize",tn.requestResize);ze.toneMapping=ef;ze.outputColorSpace=cn;document.getElementById("app").appendChild(ze.domElement);var Ee=new Sn;Ce.has("noorder")||_u(Be,ze,Ee);var R1=null,Gt=Zp(),P3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:fi?.from(e.position)?fi:null},Sy=xp(Ee,kn,Qe,P3,()=>D1,Gt,e=>Qe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>R1?.from(e.position)?R1:null);Ee.background=new Oe("#8b95ab");Ee.fog=new df("#98a0b2",900,3400);var C3={value:null},xi={value:new j(.84,.242,.485).normalize()},F1={value:1},yr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+_o)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return bd(await e.arrayBuffer())}).catch(e=>{throw qn("The island could not load."),e});R1=eh(yr.island);var Za={...yr.profile,originalGround:yr.ground},io=tu?ou(yr.island,.02,{trunk:no}):null,W3=Za.offsets[ue.nodes.house],Je={state:"idle",pending:!1,door:null,load:()=>{}},Ct={value:1};for(let e of Object.values(M0.views))for(let t of["eye","target"])e[t][1]+=W3;var jr=[],dc={value:new yf().load("./interior-warm.webp?v="+T3)};Se&&(dc.value.userData.halved=!0);jr.push(dc.value);dc.value.colorSpace=cn;var Xr=Ce.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,My=!Se&&(!Xr||$e||Ce.has("capture")),Ro=Wf({scene:Ee,build:T3,phone:Se&&!($e&&Ce.get("phonesky")==="0"),visibleSun:xi,visibleSunOn:F1,billow:My,still:Xr,halve:e=>{Se?Ci(e,1024):$e&&Ce.get("sky")==="half"&&Ci(e,1024)}});jr.push(Ro.panoTex);Ro.billowTex&&jr.push(Ro.billowTex);C3.value=Ro.panoTex;window.SKY=Ro;var F3=Vh({canvas:ze.domElement}),{camera:we,controls:N1,heroFov:N3,HORIZON:O1,applyHorizon:mc,LOOKAT:I1,setCamMode:O3,restoreHero:q1,restoreDefault:I3}=F3,G1=e=>(...t)=>(dt.release(),e(...t));window.LOOKAT=G1(I1);window.restoreHero=G1(q1);window.restoreDefault=G1(I3);var{COLLIDE:Po,groundY:Et,registerBox:h3,registerLine:Ey,buildGroundGrid:zy,collideCamera:q3}=Mh({camera:we,grid:yr.island}),sc=mh({groundY:Et});window.COLLIDE=Po;window.groundY=Et;var Qo=Eh({camera:we,controls:N1,groundY:Et,locked:()=>Je.pending,canvas:ze.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{dt.holds()||q3(e)},fov0:N3(innerWidth/innerHeight),touchFirst:en,onHeroKey:()=>{dt.release(),q1()}});F3.bindFly(Qo);var{FLY:yo,MOVE:A1,fly:G3,walk:V3}=Qo;await new Promise(e=>setTimeout(e,0));var Jo=Nd({scene:Ee,camera:we,groundY:Et,still:Xr,lightTier:Se,wind:()=>Ut.gust.value});window.LIFE=Jo;await new Promise(e=>setTimeout(e,0));var U3=[],ic=null,g1=(e,...t)=>{ic?ic[e](...t):U3.push([e,t])},ky=()=>import("./songbird-GTI7YQUY.js").then(async({createSongbird:e})=>{let t=e({scene:Ee,camera:we,groundY:Et,obstacles:Po,still:Ce.has("capture"),calm:Xr&&!Ce.has("capture"),sunward:xi,visitor:()=>({seated:dt.state==="seated"&&!dt.place||Ht?.seated,indoors:!!window.HOUSE_WALK?.walking,free:vi.state==="done"}),hour:()=>Kn?.dark?1:0});for(let[n,o]of U3)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await ze.compileAsync(n,we,Ee);window.SONGBIRD=ic=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=A1;var dt=Qh({camera:we,canvas:ze.domElement,FLY:yo,groundY:Et,trunk:()=>Po.trunk,moving:()=>Qo.KEYS.w||Qo.KEYS.a||Qo.KEYS.s||Qo.KEYS.d||!!(A1.f||A1.r),enabled:()=>vi.state==="done"&&yo.on&&!Je.pending,lens:(e,t,n)=>{O1.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:Po.close?t1:1.5;we.near=o+(n-o)*Math.min(1,e*2.4)}we.fov=yo.fov0+(t-yo.fov0)*e,mc()},onChange:e=>{document.body.classList.toggle("seated",e),dt.place?(dt.place.dim(e),_y()):Ty(e)}});$e&&(window.OPENING=vi,window.SEAT=dt);var Kn=null,v3=null;function Ty(e){if(Kn)return Kn.sit(e);!e||!jn||(v3||=import("./hours-53UXSQ5H.js").then(({createHours:t})=>{let n=[];return Ee.traverse(o=>{o.material?.name?.startsWith(ue.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:ze,scene:Ee,camera:we,sky:Ro,sea:Co,sun:$r,oilSun:ht,shadow:Ze,post:co,seat:dt,groundY:Et,panes:n,home:Ee.getObjectByName(ue.nodes.house),house:()=>window.HOUSE_WALK,warpAt:bo.has("warp")?o=>Q3(o,ci):null,life:Jo,phone:Se,still:Xr})}).then(t=>{Kn=t,$e&&(window.HOURS=t),t.sit(!dt.place&&(dt.state==="in"||dt.state==="seated"))}).catch(t=>{v3=null,console.warn("the hours did not load",t)}))}var cc=null,x3=null;function _y(){let e=dt.place;jn&&(x3||=import("./loft-sights-LANM3A2F.js").then(({createLoftSights:t})=>{cc=t({renderer:ze,scene:Ee,camera:we,sea:Co,post:co,groundY:Et,still:Xr,pose:e.pose(innerWidth/innerHeight),hour:()=>Kn?.turn??0,sails:()=>((Kn?.on?Kn.U.uDrift.value:0)+Ro.shift.value)*2*Math.PI,swell:Ro.grown,plate:Ro.panoTex}),$e&&(window.LOFTDAY=cc)}).catch(t=>{x3=null,console.warn("the loft's sights did not load",t)}))}var y1=null,w1=!1,b1=null,S1=!1;function Ry(){let e=window.HOUSE_WALK?.foot>2.6;e&&!S1&&(S1=!0,import("./loft-seat-FIJAMWIK.js").then(o=>{b1=o.loftSeat({walk:window.HOUSE_WALK,still:Xr,free:()=>vi.state==="done"&&!Je.pending,taken:()=>!!Ht?.busy||ln().asks}),$e&&(window.LOFTSEAT=b1)}).catch(()=>{S1=!1}));let t=dt.place||(e?b1:null),n=(t||dt).far(we.position);if(y1)return y1.near(n,t);w1||!(t||n<16&&dt.ready())||(w1=!0,import("./bench-prompt-XFBJIW7L.js").then(({createBenchPrompt:o})=>{y1=o({seat:dt,touch:en,taken:()=>!!Ht?.busy||!!window.HOUSE_WALK?.walking||ln().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{w1=!1}))}var oi=[],li=[],so=[Jo.insects.mesh,Jo.insects.wings],L1,D1=[],fi=null,X0=null,xr=qr({at:38,back:32}),oc=qr({at:54,back:51}),si=qr(Se?{at:45,back:40}:{at:90,back:80}),yn=Se&&Xn&&!Ce.has("fulldetail")?[]:null,Ay=Se&&Xn&&!Ce.has("fulldetail"),Ur=!Se&&Xn&&!($e&&Ce.get("mirrorlod")==="0")?[]:null,Y0=Ur?c3({camera:we,knobs:Qe}):null,g3=[.003,.01],$3=Ur?qr({at:1/0,back:-1/0}):null,pc=Se&&!Ce.has("fullmeadow"),To=[],Co=null,jn=null,j3=Xi(2.45,Za),{WIND:Ut,Wind:mi,Grass:Vt,Cloth:ot}=Xh({islandTop:j3,clothWorkerUrl:new URL("./cloth-worker.js?v="+_o,import.meta.url).href,syncCloth:Ce.has("syncCloth"),field:Se?[96,48]:[160,80]}),{Tree:eo,TREE_VOLUME:Z0,LEAF_CUTOUT:y3,BARK_DECL:Ly,BARK_GIRTH:Dy,bleedLeafAtlas:Hy}=Ih({wind:()=>mi,collide:Po}),By=fetch("./crown.bin?v="+_o).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Py=fetch("./tree-foot.bin?v="+_o).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Cy={value:new Oe(.269,.1863,.1262)},w3=null,wn=null,Qa=sh(Se?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),hc={value:Se?.06:.25},Kr={value:new He(Se?6:5,Se?60:38)},pi={value:Se?.2:1},K3={value:Se?2.04:1e3},vc={value:Se?.26:0};Di({near:pi.value,far:hc.value,from:Kr.value.x,to:Kr.value.y,feet:vc.value});var xc=hu[Se?"phone":"desk"],X3={value:new He(...xc.bare)},Y3={value:new wt(...xc.kin)},Wy={value:new He(...xc.rise)};_c(xc.bare);$e&&(window.NEARGRASS={BARE:X3,KIN:Y3,setBare:_c,near:e=>{pi.value=e,Di({near:e,far:hc.value,from:Kr.value.x,to:Kr.value.y,feet:vc.value})}});var nc=Se?ih({near:.6,far:.3,from:40,to:90}):null,Vn=Se?qr({at:80,back:65}):null,rc=Se?qr({at:1/0,back:-1/0}):null,ni=null,ii=m3(Ce.has("capture"));window.CROWN=wn;var gr={level:{value:.02}};ap(R3,gr.level);var ci=new et,ht=xi,Ze={map:{value:null},matrix:{value:new Ae},size:{value:new He(2048,2048)},on:{value:0},lite:{value:Se&&!Ce.has("fulldetail")&&!($e&&Ce.get("shlite")==="0")?1:0}},Z3={value:0},lc={value:1},V1={value:Se?.35:.25},H1={c:{value:new j},h:{value:new j(1,1,1)}},Xa=null,Xo={c:{value:new wt(0,0,1,0)},half:{value:new He(0,0)},hc:{value:new wt(0,0,1,0)},hh:{value:new He(0,0)}};function Q3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],c=r*o[0]+s*o[1],p=t.max.y-t.min.y,d=Math.min(1,Math.max(0,(e.y-t.min.y)/p)),h=(w,v,S)=>{let y=Math.min(1,Math.max(0,(S-w)/(v-w)));return y*y*(3-2*y)},i=a/6.87,u=c/4.63,l=w=>Math.min(1.2,Math.max(-1.2,w)),m=-.16*(1-i*i)*h(.45,1,d)+.045*Math.sin(i*5.1+1.3)*h(.4,.62,d),x=.055*d*(.6+.4*Math.sin(i*2.3+.7))*l(u),g=.04*d*(.6+.4*Math.sin(u*2.9+2.1))*l(i),z=o[0]*x+n[0]*g+.018*Math.sin(e.y*1.7+a*.9)*d,b=o[1]*x+n[1]*g+.018*Math.sin(e.y*1.3+c*1.1)*d;return new j(z,m,b)}var Fy={value:Wr.points.slice(0,-1).map((e,t)=>new wt(...e,...Wr.points[t+1]))},Ny=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${_s}
  ${x0}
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
  const float ISLAND_TOP = ${j3.toFixed(2)};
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
`,b3=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,Oy=`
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
  #endif`,Iy=Se?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); } }`,qy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ja(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,c=null){let[p,d,h]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Io()),i.uniforms.uWt=Ut.t,t==="blade"&&(i.uniforms.uWindMean=Ut.spd,i.uniforms.uGustDir=Ut.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&c&&Object.assign(i.uniforms,c),i.uniforms.uMirror=Z3,i.uniforms.uLod=lc,i.uniforms.uLodFar=hc,i.uniforms.uLodNear=pi,i.uniforms.uLodFeet=vc,i.uniforms.uLodRamp=Kr,i.uniforms.uWidenMax=K3,i.uniforms.uBare=X3,i.uniforms.uKin=Y3,i.uniforms.uRise=Wy,i.uniforms.uMirrorKeep=V1,i.uniforms.uMirrorScale=gu,i.uniforms.uStepC=Xo.c,i.uniforms.uStepHalf=Xo.half,i.uniforms.uHouseC=Xo.hc,i.uniforms.uHouseHalf=Xo.hh,io&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,io.uniforms),i.vertexShader=nr+En+(t==="blade"?Ri:"")+i.vertexShader,i.fragmentShader=nr+En+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=Sm+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=Od+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&s&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&s&&a?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=H1.c,i.uniforms.uRootH=H1.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=Vt.uLean,i.uniforms.uGrassFlut=Vt.uFlut,i.uniforms.uGrassTex=Vt.uTex,i.uniforms.uGrassMin=Vt.uMin,i.uniforms.uGrassSize=Vt.uSize,i.uniforms.uTrunk=eo.uTrunk,i.uniforms.uBranch=eo.uBranch,t==="tree"&&(i.uniforms.uGustDir=Ut.gust),i.uniforms.uTreeBase=eo.uBase,i.uniforms.uTreeH=eo.uHeight,i.uniforms.uFlutter=eo.uFlutter,i.uniforms.uTreeC=eo.uCentre,i.uniforms.uTreeW=eo.uWidth,i.uniforms.uLeafScale=Qa.uniforms.uLeafScale,i.uniforms.uShMatrix=Ze.matrix,i.uniforms.uShMap=Ze.map,i.uniforms.uShSize=Ze.size,i.uniforms.uShOn=Ze.on,i.uniforms.uShLite=Ze.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,sc.uniforms),i.vertexShader=`#define HAS_PART
`+I0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=ht,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+b3+Rs+i.vertexShader,i.fragmentShader=b3+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Fy,i.uniforms.uRearEntryBounds={value:new wt(Math.min(...Wr.points.map(u=>u[0]))-.6,Math.min(...Wr.points.map(u=>u[1]))-.6,Math.max(...Wr.points.map(u=>u[0]))+.6,Math.max(...Wr.points.map(u=>u[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&io?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${Uu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=uo+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Oy}
         diffuseColor.rgb*=vDeep;
         ${qy}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),i.vertexShader=Ny+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${p}, ${d}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${d};
        #endif
        transformed += _root3 / vec3(${p}, ${d}, ${h});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${p},${d},${h});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${d};
                 vec2 dsp = dspW / vec2(${p}, ${h});`:`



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
                 transformed.y-=hf*.72*.78*compressed/${d};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${d};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?Iy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Tc[0].toFixed(1)}, ${Tc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${p};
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${d};
                 vec2 dsp = dspW / vec2(${p}, ${h});`}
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var hi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Yo.useWorkers?.(hi);var B1=1,Gy=()=>{B1++===0&&Yo.useWorkers?.(hi);let e=!0;return()=>{e&&--B1===0&&Yo.useWorkers?.(0),e=!1}},J3=new MessageChannel,ev=[];J3.port1.onmessage=()=>ev.shift()();var Un=()=>new Promise(e=>{ev.push(e),J3.port2.postMessage(0)}),P1=0,ri=async e=>{performance.now()-P1<4||(e&&qt(e),await Un(),P1=performance.now())},Pe={t0:wy,tiles:0};if($e){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Pe[o+"First"]||(Pe[o+"First"]=a),Pe[o+"N"]=(Pe[o+"N"]||0)+1;let c=r.apply(this,s);return c&&c.then?c.then(p=>(Pe[o+"Last"]=performance.now(),p)):c})};e(Yo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var fc=new _i().setMeshoptDecoder(Yo),ui=_1?new(await _1).KTX2Loader().setWorkerLimit(hi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze):null;ui&&(fc.setKTX2Loader(ui),ui.init());var it=Ce.get("fish")!=="0"?bm({scene:Ee,time:Ut.t,light:e=>Eo(e,ht,Ze,Ct)}):null;it&&so.push(it.group);var Ht=null,ac=await H3;H3=null;qt({type:"stage",stage:"decoding"});Pe.fetched=performance.now();var Vy=$e&&Ce.has("meadowrest")&&!uc&&!pc,tv=pc&&!uc?vy():{url:xy,abs:gy},ov=()=>Promise.all([Wi({...tv,cache:"background"},()=>{}),Vy?Wi({url:yy,abs:D3,cache:"background"},()=>{}):null]);async function S3([e,t],n){Pe.meadowFetched=performance.now();let o={rest:t,twins:t?0:pc?B0:65536,workerUrl:new URL("./meadow-worker.js?v="+_o,import.meta.url).href,workers:n},r=uc?fc:new _i().register(s=>o.plugin=new G0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Pe.meadowDecode=Math.round(o.plugin.ms)),Pe.meadowParsed=performance.now(),s}finally{o.rest=null}}var Q0,Ya=ac&&ov();Ya&&Ya.catch(()=>{});ac&&fc.parse(ac,"./",async e=>{ac=null,Pe.parsed=performance.now(),!uc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ce.has("interior")&&!navigator.connection?.saveData&&(Q0=Ya.then(f=>S3(f,1)),Q0.catch(()=>{}),Ya=null),await hy,qt({type:"stage",stage:"building",frac:0}),await Un();let t=e.scene;e=null,Id(t,Be,Za);let n=t.getObjectByName(ue.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let f=[];t.traverse(M=>{M.isMesh&&M.userData.lodOf!==void 0&&f.push(M)});for(let M of f){let k=s.get(M.userData.lodOf)||{};M.userData.error?(k.fine||=[]).push({error:M.userData.error,index:M.geometry.index}):k[M.userData.lodLevel]=M.geometry.index,s.set(M.userData.lodOf,k),M.removeFromParent()}f.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=f=>{let M=f;for(;M.parent;)M=M.parent;return M},c=async f=>{if(!f.isMesh)return;let M=f.geometry.userData&&f.geometry.userData.quant;if(M&&!f.geometry.userData.dequantized){f.geometry.userData.dequantized=!0;let Z=performance.now();for(let[Q,ae]of Object.entries(M)){let ne=performance.now(),ee=Q==="POSITION"?"position":Q==="TEXCOORD_0"?"uv":Q.startsWith("TEXCOORD_")?"uv"+Q.slice(9):Q.toLowerCase(),I=f.geometry.attributes[ee];if(!I)continue;let N=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(N instanceof Int16Array))continue;let W=I.itemSize,G=I.count,J=new Float32Array(G*W),ce=I.isInterleavedBufferAttribute?I.data.stride:W,le=I.isInterleavedBufferAttribute?I.offset:0,he=ae.c,K=ae.h.map(ie=>ie/32767);for(let ie=0;ie<G;ie+=16384){ie&&await ri();let fe=Math.min(G,ie+16384);for(let ve=ie,xe=le+ie*ce;ve<fe;ve++,xe+=ce)for(let be=0;be<W;be++){let ke=N[xe+be];J[ve*W+be]=he[be]+K[be]*(ke<-32767?-32767:ke)}}f.geometry.setAttribute(ee,new ye(J,W)),$e&&(Pe.dequantDetail=Pe.dequantDetail||[]).push([f.name,Q,+(performance.now()-ne).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let oe=f.material?.name;if(oe===ue.materials.houseRoofBoards&&Am(f.geometry.attributes.position),oe===ue.materials.houseRoofBoards&&(y2(f.geometry),g2(f.geometry)),(oe===ue.materials.houseRoofBoards||oe===ue.materials.houseRoofEdgeTrim||oe?.startsWith(ue.prefixes.housePlaster))&&x2(f.geometry.attributes.position),oe?.startsWith(ue.prefixes.housePlaster)){let Q=I2(f.geometry);$e&&Q&&(Pe.posts=Q),O2(f.geometry,ye)}let $=performance.now();f.geometry.boundingBox=null,f.geometry.boundingSphere=null,f.geometry.attributes._tree_id||f.geometry.computeBoundingSphere(),$e&&(Pe.dequant=Pe.dequant||[]).push([f.name,Math.round(performance.now()-Z),"sphere",Math.round(performance.now()-$)])}if(f.material?.name?.endsWith(ue.substrings.oil)){if(!wn){f.visible=!1;return}f.geometry=f.material.name.includes(ue.substrings.leaf)?wn.leaf:wn.wood;for(let Z=f;Z&&Z!==t;Z=Z.parent)Z.position.set(0,0,0),Z.quaternion.identity(),Z.scale.set(1,1,1),Z.updateMatrix();f.updateWorldMatrix(!0,!1)}if(f.name.includes(ue.substrings.clothes)){let Z=f.geometry.attributes.normal;if(Z&&!(Z.array instanceof Float32Array)){let oe=new Float32Array(Z.count*3);for(let $=0;$<Z.count;$++)for(let Q=0;Q<3;Q++)oe[$*3+Q]=Z.getComponent($,Q);f.geometry.setAttribute("normal",new ye(oe,3))}}if(f.name.includes(ue.substrings.bench)){f.position.set(26.8,f.position.y,-2.3),f.updateWorldMatrix(!0,!1),f.geometry.dispose();let Z=f.matrixWorld.elements,oe=f.scale;f.geometry=zm(oe,Se,($,Q)=>Et(Z[0]*$/oe.x+Z[8]*Q/oe.z+Z[12],Z[2]*$/oe.x+Z[10]*Q/oe.z+Z[14])-Z[13])}f.name.includes(ue.substrings.clothes)&&mp(f,Et),f.material?.name===ue.materials.pier&&(f.geometry.dispose(),f.geometry=up(Se)),f.material?.name===ue.materials.boat&&(f.geometry.dispose(),f.geometry=np(Se));let k=f.material,E=k&&(k.emissiveMap||k.map)||null;E&&(E.colorSpace=cn,f.userData.uniformPlaster=!!k?.name?.startsWith(ue.prefixes.housePlaster),k?.name?.startsWith(ue.prefixes.housePart)&&(E.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()))),bo.has("warp")&&k?.name?.startsWith(ue.prefixes.housePart)&&(f.userData.houseWarp=!0,f.updateWorldMatrix(!0,!1),f.geometry.boundingBox||f.geometry.computeBoundingBox(),ci.union(f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld))),f.geometry.attributes.color_1&&(f.geometry.setAttribute("color",f.geometry.attributes.color_1),f.geometry.deleteAttribute("color_1"));let T=!!f.geometry.attributes.color,A=!!k?.name?.includes(ue.substrings.bark),D=!!k?.name?.includes(ue.substrings.leaf),B=!!k?.name?.endsWith(ue.substrings.oil)&&(A||D);B&&D&&(E=qd());let L=Object.keys(ue.pictures).find(Z=>E?.name===ue.pictures[Z]);L&&(E=Vd(L),E.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()));let H=D,_=!H&&k&&k.name&&k.name.includes(ue.substrings.petal);if(f.name===ue.nodes.water){jn=Ch({renderer:ze,camera:we,scene:Ee,memoryTier:Se,time:Ut.t,shadow:Ze,boatWaterline:R3,sun:ht,dev:$e&&Ce.get("wdev")?Ce.get("wdev").split(","):[],ground:io,mirror:{MIRROR:Z3,MIRROR_KEEP:V1,LOD:lc,knobs:Qe,applyBladeLod:Rc,skip:To,leaf:Qa,holdFrame:()=>(C1&1)===1,lods:Vn||Y0}}),Co=jn.mesh,Jo.setRipples(jn.ripples),f.visible=!1,f.userData.replaced=!0;return}let R=new bt({map:E,vertexColors:H||A?T:T&&!E,side:Ke,fog:!0});R.name=k?.name||"",k?.name===ue.materials.pier&&dp(R,gr.level),k?.userData.tint&&R.color.setRGB(...k.userData.tint);let P=k?.name===ue.materials.housePaintRetint||k?.name===ue.materials.houseRearDoor;if((P||k?.name?.startsWith(ue.prefixes.houseWindow)&&f.geometry.attributes.position.count===4)&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),Pm(f.geometry.boundingBox,P)),(k?.name===ue.materials.boat||k?.name===ue.materials.rope)&&ip(R,f,k.name===ue.materials.rope),!E&&!T&&k&&R.color.copy(k.emissive&&k.emissive.getHex()?k.emissive:k.color),(_||H)&&(f.renderOrder=1),H&&(f.userData.treeCards=!0),A&&(f.userData.treeBark=!0),H&&(R.alphaTest=.5,R.transparent=!1,E||console.warn("tree cards: no atlas texture in the GLB")),k?.name?.startsWith(ue.prefixes.houseWindow)){f.geometry.boundingBox||f.geometry.computeBoundingBox();let Z=Wc(f.geometry.boundingBox);f.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0,f.renderOrder=.5),R.onBeforeCompile=oe=>{oe.uniforms.uWindowSky=C3,oe.uniforms.uSkyShift=Ro.shift,oe.uniforms.uSkyNear=Ro.near,oe.uniforms.uVisibleSun=xi,oe.uniforms.uVisibleSunOn=F1;let $=M0.materials[k.name]||{reflection:1,blur:1};oe.uniforms.uGlazing={value:new He($.reflection,$.blur)},oe.uniforms.uRoomPaint=dc,oe.uniforms.uDrape={value:Z},oe.uniforms.uAjar={value:$i(f.geometry.boundingBox)?1:0},oe.uniforms.uRoomSettings={value:new He($.interior||0,$.roomVariation||0)},oe.uniforms.uBlindOpening={value:$.blindOpening||0},oe.uniforms.uFrontDaylight={value:$.frontDaylight||0},oe.uniforms.uRoomSun=ht,oe.uniforms.uFrontGlazing={value:$.frontGlazing||0},oe.uniforms.uSideCurtains={value:$.sideCurtains||0},oe.uniforms.uGlazingLift={value:$.lift||0},oe.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),oe.fragmentShader=Bf+Pf+Cf+vd+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
`+hd+`uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uAjar,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+oe.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${bo.has("house")?`{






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
            if(uAjar>.5) roomC=max(openRoom(vec2(xr,yUp),vec3(dot(dir,acrossW),dir.y,dot(eye,n)),length(vec2(dFdx(q.x),dFdy(q.x)))*1.02,length(cameraPosition-vGlassWorld))-vec3(.05,.035,.015),0.)/1.9;
            ${ud}

            glassC=mix(glassC,glassC*vec3(.49,.43,.37),shade*mix(.56,.78,max(jamb,lintel)));

            float refl=clamp((.16+.42*pow(1.-abs(dot(n,eye)),5.))*uGlazing.x*(1.-.35*cov),0.,.56);
            refl*=1.-uAjar; glassC=mix(glassC,sky,refl);



            { float sl=xr*.9-yUp*.55+1.6*dot(reflect(-eye,n),acrossW)+.25*wid;
              float gl=(1.-smoothstep(.0,.07,abs(fract(sl*.8)-.5)))*.10+(1.-smoothstep(.0,.02,abs(fract(sl*.8+.09)-.5)))*.06;
              glassC+=(1.-uAjar)*vec3(1.,.96,.88)*gl*(.55+.45*smoothstep(.0,.5,facing)); }
            glassC*=.94+.12*wcNoise(q*vec2(90.,120.));



            vec2 lo=mix(vec2(.060,.039),vec2(.530,.517),paneId);
            vec2 hi=mix(vec2(.485,.497),vec2(.946,.955),paneId);
            vec2 d=min(q-lo,hi-q);
            float edge=min(d.x,d.y);
            float top=uFrontDaylight>0.?hi.y-q.y:q.y-lo.y;
            float detail=(1.-uAjar)*(1.-smoothstep(.011,.05,max(fwidth(q.x),fwidth(q.y))));
            float lip=1.-smoothstep(.003,.012,abs(edge-.014));
            float bar=1.-smoothstep(.004,.064,top);
            glassC*=1.-detail*(.29*bar+.22*(1.-smoothstep(.0,.032,edge)));
            glassC+=detail*lip*(.065+.22*refl)*mix(vec3(.82,.85,.94),sky,.31);
            float bead=1.-smoothstep(.001,.008,abs(edge+.009));
            outgoingLight*=1.-detail*.34*(1.-smoothstep(.002,.013,abs(edge)));
            outgoingLight+=vec3(.13,.098,.054)*bead*detail*(.62+.38*fold);
            outgoingLight=mix(outgoingLight,glassC,mix(px*py,smoothstep(.060,.074,q.x)*(1.-smoothstep(.928,.946,q.x))*smoothstep(.039,.056,q.y)*(1.-smoothstep(.937,.955,q.y)),uAjar)); }`:""}
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368d"}f.userData.uniformPlaster&&h2(R,Be,Ll,ht,Ze,uo,Ct);let C=!!k?.name?.startsWith(ue.prefixes.houseChimney),F=!!k?.name?.startsWith(ue.prefixes.houseFlashing);C&&(f.geometry.dispose(),f.geometry=Zf(Se)),(C||F)&&qm(R,Be,ht,Ze,uo,Ct,F);let V=f.name.includes(ue.substrings.bench);V&&Tm(R,ht,Ze,uo,Ct);let q=!!k?.name?.startsWith(ue.prefixes.houseGarden);if(q&&m0(R,ht,Ze,uo,Ct,null,k.name===ue.materials.doorStep),k?.name?.startsWith(ue.materials.houseSillFlowers)&&(f.visible=!1,f.userData.replaced=!0),f.material=R,f.userData.basic=R,f.userData.oilTree=B,f.userData.keepPainted=q||V||C||F||f.userData.uniformPlaster||T&&!E||_||!B&&(A||D),oi.push(f),Qm(f.name,k?.name)){if(f.castShadow=!(Se&&(A||f.name.includes(ue.substrings.clothes))),f.receiveShadow=!0,Se&&(A||f.name.includes(ue.substrings.clothes))&&To.push(f),Se&&A&&(f.userData.lightenRatio=.1,f.userData.lightenError=.06),Se&&f.name.includes(ue.substrings.clothes)&&(f.userData.lightenRatio=.3),f.name.includes(ue.substrings.house)?(h3(f,Po.pad,"house"),dt.addOccluder(f)):f.name.includes(ue.substrings.bench)&&h3(f,Po.pad),f.name.includes(ue.substrings.bench)){let Z=new j(1,0,0).transformDirection(f.matrixWorld),oe=new j(0,0,1).transformDirection(f.matrixWorld),$=f.geometry.boundingBox.getCenter(new j).applyMatrix4(f.matrixWorld),Q=f.geometry.attributes.position,ae=new j,ne=-1e9;for(let I=0;I<Q.count;I++)ne=Math.max(ne,ae.fromBufferAttribute(Q,I).applyMatrix4(f.matrixWorld).y);let ee=new Map;for(let I=0;I<Q.count;I++){if(ae.fromBufferAttribute(Q,I).applyMatrix4(f.matrixWorld),ae.y<ne-.12)continue;let N=ae.clone().sub($).dot(Z),W=Math.round(N/.05),G=ee.get(W);(!G||ae.y>G.y)&&ee.set(W,{a:W*.05,y:ae.y,f:ae.clone().sub($).dot(oe)})}g1("setPerch",{c:$,along:Z,front:oe,bins:[...ee.values()].sort((I,N)=>I.a-N.a)})}else f.name.includes(ue.substrings.clothes)&&Ey(f,bh);f.name.includes(ue.substrings.bench)&&dt.addBench(f)}else f.receiveShadow=!0;if(B&&D&&(f.receiveShadow=!0),f.name===ue.nodes.meadow||f.parent?.name===ue.nodes.meadow){let Z=a(f).getObjectByName(ue.nodes.meadowTable);if(!(Z&&(Z.geometry||Z.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return Ip({o:f,mat:R,name:k?.name,table:Z,meshes:oi,homeInverse:o,groundY:Et,ground:io,footprint:it?.footprint,half:pc,maxWidth:K3.value,knobs:Qe,rootQuant:H1,windify:ja,breathe:ri,expanded:()=>{Pe.meadow=performance.now()}})}if(f.name===ue.nodes.meadowTable||f.parent?.name===ue.nodes.meadowTable){f.visible=!1;return}if(_){f.updateWorldMatrix(!0,!1);let Z=new j;f.matrixWorld.decompose(new j,new jt,Z);let oe=await Vu(f,ri,yr.island?Et:null);if(oe){if(R.map=null,R.transparent=!1,ja(R,"petal",!0,Z.toArray(),!1,!0),nc){let Q=f.geometry.attributes._flower_root;nc.attach(f,ae=>{let ne=Math.sin(Q.getX(ae)*12.9898+Q.getZ(ae)*78.233)*43758.5453;return ne-Math.floor(ne)})}f.castShadow=!1;let $=qu(f,oe,!!nc);$&&(li.push($),oi.push(...$.meshes)),Se&&To.push(f,...$?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(f.parent&&f.parent.name===ue.nodes.island&&E&&!_){if(io){let Z=fu(f,o,yr.island,gr.level.value);Eo(Z.material,ht,Ze,Ct,{leafy:!0,low:!0}),Ee.add(Z),so.push(Z)}it&&it.sampleGround(f),Po.grid||setTimeout(()=>{Po.grid||zy(f)},1500)}else if(f.name===ue.nodes.tree||A){eo.init(wn.box),Po.trunk={x:no[0]+.2,z:no[2]+.03,r:Sh,top:eo.base+.55*eo.height};let Z=Kc(f.geometry);ja(R,"tree",!1,[1,1,1],!1,!1,!1,Z);let oe=new ts({depthPacking:Ja,side:Ke});ja(oe,"tree",!1,[1,1,1],!1,!1,!1,Z),oe.customProgramCacheKey=()=>"wood-depth-v755";{let $=R.onBeforeCompile;R.onBeforeCompile=Q=>{$(Q),Q.uniforms.uBarkFlat=Cy,Q.vertexShader=Ly+Q.vertexShader.replace("#include <project_vertex>",Dy+"#include <project_vertex>"),Q.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}f.customDepthMaterial=oe}else if(H){let Z=Kc(f.geometry);ja(R,"tree",hs(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z),B&&D&&Hy(E);let oe=R.onBeforeCompile;if(R.onBeforeCompile=$=>{if(oe&&oe($),B){$.uniforms.uOilSun=ht,$.uniforms.uOilLive=Ct,$.uniforms.uCanopyC=Z0.centers,$.uniforms.uCanopyR=Z0.radii,$.uniforms.uCanopyRight=Z0.right,$.uniforms.uCanopyDepth=Z0.depth;let Q=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,ae=Se?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ne=`uniform vec3 uOilSun; uniform float uOilLive;
`+(ae&&ae+Q+Rs),ee=hs(f.geometry,"_leaf_seed");$.vertexShader=ne+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
`+jd+$.vertexShader.replace("1.06 * uLeafScale *",()=>`1.06 * uLeafScale * leafUnder(_leaf_pivot, ${ee?"_leaf_seed":".5"}) *`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${hs(f.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             { float both=treeRow(4).w, step_=floor((both+2.)*.25); vClump=both-4.*step_; vSkyward=step_/127.5-1.; }
             vCrest = treeGust(_leaf_pivot,0.);
             ${ae&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2||through.y>-.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),$.fragmentShader=uo+(ae&&ae+`varying float vShade;
`||Q)+Ud+Kd+`const float NEAR_LEVEL=${(Se?Uc.phone:Uc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
            `+$.fragmentShader.replace("#include <map_fragment>",y3).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${ae?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${ae?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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
                if(through.y>-.2) col=crownUnder(col,value,through.y,${ae?"vCanopy.y":"crownThin(vOilPosition,through)"},shell,vClump,vSkyward,paint.r,r1,r2);
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${ae?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${ae?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}$.fragmentShader=$.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let $=new ts({depthPacking:Ja,map:E,alphaTest:.5,side:Ke});ja($,"tree",hs(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Z);let Q=$.onBeforeCompile;$.onBeforeCompile=ae=>{Q(ae),ae.fragmentShader=ae.fragmentShader.replace("#include <map_fragment>",y3)},$.customProgramCacheKey=()=>"leaf-depth-v223-"+f.name,f.customDepthMaterial=$}R.customProgramCacheKey=()=>"treecards-"+f.name,console.log(`tree cards: ${f.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${eo.height.toFixed(1)} m x ${eo.uWidth.value.toFixed(1)} m`)}else f.name.includes(ue.substrings.clothes)&&(f.userData.shadowDynamic=!0,td(R),ot.pending=f);let te=T&&!E&&!q&&!(k?.name||"").startsWith(ue.prefixes.housePart)||_,X=f.userData.uniformPlaster||C||F||V||q||H||te;X||Eo(R,ht,Ze,Ct,{wind:f.name===ue.nodes.tree||A,turf:f.parent?.name===ue.nodes.island,glass:!!k?.name?.startsWith(ue.prefixes.houseWindow),roof:k?.name===ue.materials.roofPaint1||k?.name===ue.materials.roofPaint2,bark:A,soft:f.name.includes(ue.substrings.clothes),stiff:Se&&f.name.includes(ue.substrings.clothes),skim:k?.name===ue.materials.boat||k?.name===ue.materials.pier,returns:k?.name===ue.materials.houseEavesFront,trim:k?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new j(...Ll.center),ground:f.parent?.name===ue.nodes.island?io:null,bank:{level:gr.level,time:Ut.t},sward:Se,breeze:Ut}),f.userData.keepPainted=!0,f.userData.shadowRole={material:k?.name,cast:f.castShadow,receive:f.receiveShadow,response:H?"translucent canopy":te?"meadow":X?"authored sun/fill":"shared sun/fill"};let Y=f.geometry.userData.lod&&s.get(f.geometry.userData.lod.id),re=f.userData.uniformPlaster?"walls":k?.name===ue.materials.roofPaint1?"roof":null;if(re){r[re]=f;let Z=f.geometry.attributes.position;for(let oe of new Set([f.geometry.index,Y?.near,Y?.far]))oe?.array&&ku(oe.array,$=>Z.getZ($)+3.52)}zu(r.roof,r.walls),k?.name===ue.materials.ground&&R.side===Ke&&(R.side=X1,R.shadowSide=Ke,Tu(f,R,Be)),Y&&Vn?Y.near?f.userData.lodPending={near:Y.near,far:Y.far||null,fine:Y.fine}:Y.far&&(f.userData.lod={near:f.geometry.index,far:Y.far,on:"near"},Vn.add(f)):yn&&!Y&&!te&&!H&&!_&&f.geometry.index&&f.geometry.index.count>=m1*3&&yn.push(f),Ur&&!te&&!H&&!_&&f.geometry.index&&f.geometry.index.count>=m1*3&&Ur.push(f)},p=await By;p&&await Yo.ready,wn=p&&rm(nm(Yo,p),{keep:Se?Qa.keep:1,phone:Se});let d=[];t.traverse(f=>{f.isMesh&&d.push(f)});let h=[],i=performance.now();for(let f=0;f<d.length;f++){let M=d[f];performance.now()-i>4&&(qt({type:"stage",stage:"building",frac:f/d.length}),await Un(),i=performance.now()),P1=performance.now();let k=performance.now();await c(M),$e&&h.push([M.name,Math.round(performance.now()-k)])}$e&&(Pe.visits=h.sort((f,M)=>M[1]-f[1]).slice(0,8)),Pe.visited=performance.now(),Ee.add(t),so.push(t),Je.doors=(()=>{let f=t.getObjectByName(ue.nodes.house);return f?Jn.map(M=>f.localToWorld(new j(...M.at))):[]})(),n&&(Je.view=Jh(n,lt)),Je.door=Je.doors[0]||null;{let f=t.getObjectByName(ue.nodes.house);if(f){f.updateWorldMatrix(!0,!1);let M=f.matrixWorld.clone().invert(),k=new j;Jo.setKeepOut((E,T)=>(k.set(E,f.matrixWorld.elements[13],T).applyMatrix4(M),k.x>-5.3&&k.x<8.32&&k.z>-8.18&&k.z<1.16))}}dh(Je,{phone:Ay,still:Ce.has("capture"),off:Ce.has("nohouse"),plain:fc,ktx2Code:T1,decodeWorkers:Gy,letGo:()=>Qo.releaseMovement(),withTextures:async()=>new _i().setMeshoptDecoder(Yo).setKTX2Loader(new(await T1()).KTX2Loader().setWorkerLimit(hi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze)),room:()=>({yieldTask:Un,THREE:Be,scene:Ee,still:Gt,levelsWorker:Ce.has("nolevels")?null:new URL("./simplify-worker.js?v="+_o,import.meta.url).href,root:t,collide:Po,memoryTier:Se,lookat:I1,pose:Ce.get("interior"),renderer:ze,camera:we,fly:yo,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:ci,names:ue}})}),(Ce.has("interior")||$e&&Ce.has("scroll"))&&Je.load();let u=()=>{--B1===0&&Yo.useWorkers?.(0),ui&&ui.dispose()},l=async()=>{let f=k=>qt({type:"stage",stage:"warming",frac:k}),M;for(let k=0;k<2;k++)try{f(.035),M=await(Q0||(Ya||ov()).then(E=>S3(E,hi)));break}catch(E){console.warn("meadow load",E),await Promise.allSettled([Fi(tv.abs),Fi(D3)])}finally{Q0=Ya=null}if(u(),!M){uh("The meadow could not load.");return}{f(.09);let k=M.scene;M=null,k.userData.terrainProfile!==Za.version&&console.warn("meadow: terrain profile "+k.userData.terrainProfile+" vs the core's "+Za.version);let E=[];k.traverse(T=>{T.isMesh&&E.push(T)});for(let T of E)await ri(),await c(T);if(f(.19),it&&it.clearMeadow(k,yu),da(k,new Set),kn.length&&!Ce.has("capture")){k.updateMatrixWorld(!0);let T=kn[0].mesh,A=wu().filter(D=>D!==T.material).map(D=>Ru(T,D));await Pi(Be,ze,Ee,k,A,"meadow",null,D=>f(.19+.19*D)).catch(D=>console.warn("meadow staging",D)),Fu(k)}Ee.add(k),so.push(k),Pe.meadowReady=performance.now(),Iu().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let f=null,M=null;if(t.traverse(E=>{E.isMesh&&E.userData.treeBark&&(f=E),E.isMesh&&E.userData.treeCards&&(M=E)}),M&&wn){let E=Xd(M.geometry,"_leaf_seed");Qa.attach(M,T=>E.getX(T),!0)}f&&wn&&(f.userData.lod={near:f.geometry.index,far:wn.far,on:"near"},xr.add(f),x1(f,wn.far));let k=f&&await Py;if(k&&(await Yo.ready,w3=Jd(f,Qd(Yo,k),Se)),f&&!f.castShadow){let E=cd(f.geometry.attributes.position,[31.38,Zd+.5,-3.01],10.5);E&&(Ee.add(E),To.push(E))}}Pe.twigs=performance.now(),await Un();let m=Gf(t,ue);if(m){if(bo.has("warp"))for(let f of m.spots)f.add(Q3(f,ci));g1("setRoof",m.spots,m.yaw)}t.traverse(f=>{f.isMesh&&f.material?.name===ue.materials.chimneyFlue&&f.material.color.setHex(1971729)});{let f=t.getObjectByName(ue.nodes.house),M=null;if(t.traverse(k=>{k.isMesh&&k.material?.name===ue.materials.doorStep&&(M=k)}),f){f.updateWorldMatrix(!0,!1);let k,E,T=[];f.traverse(q=>{q.material?.name?.startsWith(ue.prefixes.houseWindow)&&q.geometry.attributes.position.count===4&&T.push(q),q.material?.name===ue.materials.houseRearDoor&&(k=q),q.material?.name===ue.materials.housePaintRetint&&(E=q)}),$p(t,ue,f);let A=Qu(),D=X0=Ju(),B=new oa().setFromMatrix4(f.matrixWorld).invert();for(let q of[A,D])m0(q.material,ht,Ze,uo,Ct,null,q===D),q.userData.houseWarp=!0,q.castShadow=!0,q.userData.keepPainted=!0,f.add(q),xr.add(q);A.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,A.geometry.boundingSphere.radius+=.09,A.customDepthMaterial=new ts({depthPacking:Ja,side:Ke});for(let q of[A.material,A.customDepthMaterial])Bm(q,Vt,Ut.t,B);let L=q=>Eo(q,ht,Ze,Ct);w2(Be,L,f,T,!0);{let q=f.getObjectByName("window_beads");q&&Ns(q.geometry)}[E,k].forEach((q,te)=>{if(q)for(let X of R2(q,Jn[te],L,f))rc?.add(X)});let{w:H,d:_}=zn,R=f.localToWorld(new j(zn.x,0,zn.z)),P=new j(1,0,0).transformDirection(f.matrixWorld),C=new j(0,0,1).transformDirection(f.matrixWorld),F=new He(P.x,P.z).normalize();Xo.c.value.set(R.x,R.z,F.x,F.y),Xo.half.value.set(H/2+.06,_/2+.06),io&&(io.uniforms.uStoneFrame.value.copy(Xo.c.value),io.uniforms.uStoneHalf.value.set(H/2,_/2));let V=f.localToWorld(new j((lt.x[0]+lt.x[1])/2,0,(lt.z[0]+lt.z[1])/2));Xo.hc.value.set(V.x,V.z,F.x,F.y),Xo.hh.value.set((lt.x[1]-lt.x[0])/2-.42,(lt.z[1]-lt.z[0])/2-.42),io&&(io.uniforms.uHomeFrame.value.copy(Xo.hc.value),io.uniforms.uHomeHalf.value.copy(Xo.hh.value)),M&&N2({planks:M,house:f,slab:{w:H,d:_,at:R,x:P,z:C},light:q=>m0(q,ht,Ze,uo,Ct),rear:Jn.find(q=>q.tint&&q.frame===ue.materials.doorStep)})}}$e&&console.info("shadow audit "+JSON.stringify(oi.map(f=>({name:f.name,...f.userData.shadowRole,movingDepth:!!f.customDepthMaterial}))));{let f=t.getObjectByName(ue.nodes.island),M=new et().setFromObject(f||t);Vt.init(M)}if(window.S=Ee,window.RENDERER=ze,window.CAM=we,window.CTRL=N1,window.PHYS={Wind:mi,Grass:Vt,Tree:eo,Cloth:ot,Part:sc},sv(!0),Pe.halve0=performance.now(),Se){let f=[];Ac(Ee,M=>f.push(M),jr);for(let M of f)Ci(M,1024)&&await ri()}Pe.halve=performance.now();let x=yn&&yn.length?f3(Ee,yn):[],g=Ur&&Ur.length?K0(Ur):null,z=f=>!!f.material?.name?.includes(ue.substrings.bark),b=f=>!!f.userData.sashRanges||(f.name===ue.nodes.island||f.parent?.name===ue.nodes.island)&&!f.userData.lod?.far||!!f.geometry.attributes._leaf_pivot||!!f.geometry.attributes._root3q||f===ot.mesh||f===ot.pending;if(Vn&&Xn&&!Ce.has("fulldetail")){ni=h1(ti(Ee,1500,b));for(let{o:f}of ni)(z(f)||f.name===ue.nodes.island||f.parent?.name===ue.nodes.island)&&(f.userData.keepThin=0)}let w=f=>!(f.userData.sashRanges||f.userData.lod||f.userData.within||Or(f,ue)>.25||f.name.includes(ue.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(M=>f.geometry.attributes[M])||f===ot.mesh||f===ot.pending),v=Y0?K0(ti(Ee,d1,f=>!w(f))):null;L1=Mu(oi,ue),D1=[...L1,...li.flatMap(f=>f.meshes).map(f=>({mesh:f,drift:.95}))],X0&&(X0.geometry.computeBoundingBox(),D1.push({mesh:X0,drift:.35}));{let f=t.getObjectByName(ue.nodes.house);f&&(f.updateWorldMatrix(!0,!1),fi=is(f.matrixWorld))}Ee.traverse(f=>{let M=Or(f,ue);M&&Gt.add(f,M)});let S=da(Ee,new Set([(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry,...x.map(f=>f.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Pe.release=performance.now(),bo.has("warp")){let f=ci,M={uHB0:{value:f.min.clone()},uHB1:{value:f.max.clone()}},k=T=>{Object.assign(T.uniforms,M);let A=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${A?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},E=T=>{if(T.userData.warped)return;T.userData.warped=!0;let A=T.onBeforeCompile,D=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(B,L)=>{A&&A(B,L),k(B)},T.customProgramCacheKey=()=>D()+"-warp",T.needsUpdate=!0};Ee.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let A of Array.isArray(T.material)?T.material:[T.material])E(A);T.castShadow&&(T.customDepthMaterial?E(T.customDepthMaterial):(T.customDepthMaterial=new ts({depthPacking:Ja}),E(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let y=w3;if(y&&(Ee.add(y),so.push(y),Gt.add(y,1),xr.add(y)),io&&bo.has("grass")){let f=e2(Et,Vt,o,it?.footprint,yr.island);Eo(f.material,ht,Ze,Ct,{leafy:!0}),Ee.add(f),so.push(f),Gt.add(f,Or(f,ue));{let E=r2(Et,Vt,(T,A,D)=>ua(T,A,o,it?.footprint)<D,Se);Eo(E.material,ht,Ze,Ct,{turf:!0}),Ee.add(E),so.push(E),Gt.add(E,.2),To.push(E)}if(Ce.get("turf")!=="0"){let E=io.uniforms.uGroundBox.value;Xa=xh(Se?"phone":"desk",{...io.uniforms,...sc.uniforms,uGardenBrush:Io(),uTurfSun:ht,uWt:Ut.t,uWindMean:Ut.spd,uGustDir:Ut.gust,uGrassLean:Vt.uLean,uGrassFlut:Vt.uFlut,uGrassTex:Vt.uTex,uGrassMin:Vt.uMin,uGrassSize:Vt.uSize,uShMatrix:Ze.matrix,uShMap:Ze.map,uShSize:Ze.size,uShOn:Ze.on,uShLite:Ze.lite},vh(E,Et,(T,A)=>ua(T,A,o,it?.footprint)),E),Ee.add(Xa.group),so.push(Xa.group),$e&&(window.TURF=Xa)}let M=o&&s2(Et,Vt,o,Se,!0,Tf.map(E=>E.foot));if(M&&(Eo(M.material,ht,Ze,Ct,{turf:!0}),Ee.add(M),so.push(M),si.add(M),Gt.add(M,Or(M,ue))),y){l2(y,Et);let E=c2(y,Et,Vt,Se);Eo(E.material,ht,Ze,Ct,{turf:!0}),Ee.add(E),so.push(E),si.add(E),Gt.add(E,Or(E,ue)),Se&&To.push(E)}let k=it&&d2((E,T)=>it?.ground(E,T)??Et(E,T),Vt,Se);k&&(Eo(k.material,ht,Ze,Ct,{turf:!0}),Ee.add(k),so.push(k),si.add(k),Gt.add(k,Or(k,ue)),Se&&To.push(k));{let E=W2(Et,gr.level.value,(T,A,D)=>ua(T,A,o,it?.footprint)<D,Se,it?.SEAT);Eo(E.material,ht,Ze,Ct),Ee.add(E),so.push(E),Gt.add(E,.05),Se&&To.push(E)}{let E=Cd(Et,{level:gr.level,time:Ut.t},Se);Eo(E.material,ht,Ze,Ct,{leafy:!0}),Ee.add(E),so.push(E),E.userData.lod={near:E.geometry.index,far:new ye(new E.geometry.index.array.constructor(0),1),on:"near"},oc.add(E),To.push(E);let T=Wd(Et,{level:gr.level},Se);T.userData.lod={near:T.geometry.index,far:E.userData.lod.far,on:"near"},Ee.add(T),so.push(T),oc.add(T),To.push(T)}}(async()=>{qt({type:"stage",stage:"warming"});let f=Promise.resolve(null);it&&(f=it.build().catch(_=>(console.error("station failed",_),null)));try{await l()}catch(_){console.error("meadow",_),qn("The meadow could not load.");return}let M=await f;it&&M&&(xr.add(it.picnic),xr.add(it.seat)),await Un(),xr.update(we),si.update(we),oc.update(we);let k=(Vn&&!Ce.has("fulldetail")?vp(Ee):[]).filter(_=>Fl(_,we.position,.5*ze.domElement.height*Math.abs(we.projectionMatrix.elements[5]))),E=Hu(Be,Ee,we,{hides:fi?.from(we.position)?(_,R)=>!R.userData.houseWarp&&fi.hides(_):null,boxes:_=>Gt.boxesNow(_)});try{await co.prepare(Ee,we,E.now,Bu(ze,Ee,$r.light))}catch(_){console.warn("compileAsync",_)}Pe.compiled=performance.now();let T=[];if(Ac(Ee,_=>{!_.isDataTexture&&!_.isVideoTexture&&!_.isCubeTexture&&_.version&&_.image?.width&&_.image?.height&&_.image.complete!==!1&&T.push(_)}),await Lu(ze,T,_=>qt({type:"stage",stage:"warming",frac:.415+.15*_})),Pe.uploaded=performance.now(),Pe.programs=await Cu(ze,Un),Pe.bindings=performance.now(),!Ce.has("capture")){let _=d.filter(R=>R.visible&&!R.isSkinnedMesh&&!R.geometry.userData.dynamic&&!Array.isArray(R.material)&&R.geometry.attributes.position?.count>=16e3);if(_.length){let R=P=>qt({type:"stage",stage:"warming",frac:.565+.185*P});await Pi(Be,ze,Ee,new Oo,_,"island",null,R).catch(P=>console.warn("island staging",P))}}Pe.staged=performance.now(),qt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(_=>requestAnimationFrame(_));let A=performance.now();U1(),Pe.warm=[Math.round(performance.now()-A)],qt({type:"stage",stage:"warming",frac:.94});let D=Du(ze.getContext());if(ot.pending){let _=ot.pending;await ot.prepare(_,Un),ot.pending=null;let R=id(C=>Eo(C,ht,Ze,Ct));if(await co.prepare(Ee,we,[R]),Ee.add(R),so.push(R),xr.add(R),Se&&(R.castShadow=!1,To.push(R)),!_.castShadow){let C=ld(ot);C&&(Ee.add(C),To.push(C))}let P=_.userData.lodPending;if(P&&Vn){_.userData.lodPending=null;for(let F of["near","far"])P[F]&&(P[F]=ot.line.thin(P[F]));let C=Ce.has("fulldetail")?null:P.fine?.map(({error:F,index:V})=>({error:F,index:ot.line.thin(V)}));_.userData.lod={near:P.near,far:P.far,on:"near",...C&&{fine:C}},_.geometry.setIndex(P.near),Vn.add(_),C&&rc?.add(_)}}await D,qt({type:"stage",stage:"warming",frac:1}),await Un(),Pe.warmed=performance.now(),Lc(Ee,ze,jr),setTimeout(()=>Lc(Ee,ze,jr),15e3),Pe.ready=performance.now(),setTimeout(()=>Pu(ze,E.later,_=>co.prepareOne(_,Ee,we)).then(_=>{Pe.allPrograms=[_,performance.now()]},_=>console.warn("later shaders",_)).then(()=>k.length&&Pi(Be,ze,Ee,new Oo,k,"far off")).then(()=>xd(ze,en?512:1024)).then(()=>yd(ze,en?512:1024)).catch(_=>console.warn("the close tiles",_)).then(()=>{Pe.tiles=performance.now()}),250),!Ce.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let _=document.querySelector("meta[name=rooms]")?.getAttribute("content");_&&!Ce.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:_,fetchPriority:"low"}))},4e3),it&&it.layout&&g1("setCamp",it.SEAT,it.layout),ky(),it&&M&&import("./host-KPG44D5Y.js").then(({createSeat:_})=>{Ht=_({renderer:ze,camera:we,scene:Ee,station:it,sea:Co,pano:Ro.panoTex,warm:R=>co.prepare(Ee,we,R),lens:(R,P,C)=>{O1.hold=1-R,we.near=1.5+(C-1.5)*R,we.fov=yo.fov0+(P-yo.fov0)*R,mc()},onChange:R=>{Jo.setQuiet(R),R?Qo.releaseMovement():Qo.syncFromCamera()}}),$e&&(window.FISHSEAT=Ht),Ht&&Ce.get("fish")==="seat"&&Ht.sit()}).catch(_=>console.warn("the fishing seat did not load",_)),it&&$e&&(window.STATION=it);let B=(_,R)=>Math.round(Pe[R]-Pe[_]);console.info(`load: fetch ${B("t0","fetched")} ms, parse ${B("fetched","parsed")} ms, build ${B("parsed","visited")} ms, finish ${B("visited","ready")} ms (warm-up included)`),window.T_LOAD=Pe;let L=document.getElementById("loading");if(L.style.opacity=0,setTimeout(()=>L.remove(),700),qt({type:"ready"}),rv.ready(),vi.ready(),$e&&Ce.get("off")){let _=new Set(Ce.get("off").split(","));if(_.has("post")&&av(!1),_.has("mirror")&&(Qe.noMirror=!0),_.has("shadow")&&(ze.shadowMap.enabled=!1),_.has("meadow"))for(let{mesh:R}of kn)R.visible=!1;_.has("tree")&&Ee.traverse(R=>{R.isMesh&&R.geometry.attributes._tree_id&&(R.visible=!1)}),_.has("water")&&Co&&(Co.visible=!1),console.info("off: "+[..._].join(", "))}if(import("./fish-body-2AP3G5ZX.js").then(({fishGeometry:_})=>Jo.leap.setBody(_())).catch(_=>console.warn("the fish did not load; none leaps",_)),g){for(let _ of g)Gt.has(_.o)&&(_.corners=_.positions.slice());Pe.lightenPending=!0,d3(g,{workerUrl:new URL("./simplify-worker.js?v="+_o,import.meta.url).href,ratio:0,later:ii.add,fine:{errors:g3,moving:[ot.mesh,ot.pending]}}).then(_=>{Pe.mirrorFar=_;for(let R of g)R.o.userData.lod&&(Y0.add(R.o,g3.at(-1)),ii.add(()=>$3.add(R.o))),R.corners&&(Gt.levelsOf(R.o,R.corners),R.corners=null);console.info("mirror levels (desktop): "+_.map(R=>`${R[0]} ${R[1]} -> ${R[2]}`).join("; ")+` in ${_[0]?_[0][3]:0} ms`)},_=>console.warn("mirror levels failed; the mirror keeps every triangle",_)).then(()=>{let _=K0(ti(Ee,d1,R=>!w(R)||v.some(P=>P.o===R)).filter(R=>R.geometry.attributes.position.array));return v1([...v,..._].map(R=>({...R,attributes:[]})),{errors:i3,workerUrl:new URL("./simplify-worker.js?v="+_o,import.meta.url).href,each:R=>{Gt.has(R.o)&&Gt.levelsOf(R.o,R.positions),R.o.userData.lod.fine&&Y0.add(R.o)}})}).then(_=>{Pe.lake=_,console.info("the lake's levels (desktop): "+_.map(R=>R.join(" ")).join("; ")+` in ${_.ms} ms`)},_=>console.warn("no levels for the lake; it keeps every triangle",_)).finally(()=>{Pe.lightenPending=!1})}let H=()=>{if(!ni)return;let _=ti(Ee,1500,R=>b(R)||ni.some(P=>P.o===R)).filter(R=>R.geometry.attributes.position.array);v1([...ni,...h1(_)],{workerUrl:new URL("./simplify-worker.js?v="+_o,import.meta.url).href,each:R=>{R.o.userData.lod.fine&&ii.add(()=>rc.add(R.o)),Gt.has(R.o)&&Gt.levelsOf(R.o,R.positions)}}).then(R=>{Pe.eyeLevels=R,console.info("eye levels (phone): "+R.map(P=>P.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no eye levels; the near ones stay",R))};if(yn?.length||H(),yn&&yn.length){Pe.lightenPending=!0;let _=(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry;u3(yn,x,{workerUrl:new URL("./simplify-worker.js?v="+_o,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([_])}).then(R=>{Pe.lightened=R;for(let P of yn)P.userData.lod&&(ii.add(()=>Vn.add(P)),Gt.levelsOf(P));console.info("lightened (phone): "+R.map(P=>`${P[0]} ${P[1]} -> ${P[2]} near / ${P[3]} far tris`).join("; ")+` in ${R[0]?R[0][4]:0} ms`)},R=>{console.warn("lightening failed; the phone keeps every triangle",R),da(Ee,new Set([(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry]))}).finally(()=>{Pe.lightenPending=!1,Pe.lighten=performance.now(),H()})}if(Zo.readyAt||(Zo.readyAt=performance.now()),Se){let _=new Qt,R=new Ae,P=new wo;ot.seen=()=>{let C=ot.mesh;return!C||C.castShadow||!C.visible?!!C&&C.castShadow:(C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),P.copy(C.geometry.boundingSphere).applyMatrix4(C.matrixWorld),P.radius+=1,R.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),_.setFromProjectionMatrix(R),_.intersectsSphere(P))}}Ce.get("tier")==="phone"&&tn.wholeLadder()})()},e=>{Fi(k1),console.error("island_world.glb failed to parse",e),qn("The island could not load.")});var nv=!0,co=_h({renderer:ze,samples:$e&&+Ce.get("msaa")||(Se&&!W1?4:2),halfKuwahara:!1});B3=!0;Au(co.target);$e&&(window.POST=co);var rv=wh({renderer:ze,scene:Ee,extraTextures:jr,build:_o,overlay:Ce.has("stats"),tier:()=>({memory:Se,touch:document.body.classList.contains("touch"),applied:Zo.applied,ladderOn:Zo.on}),load:()=>Pe,targets:()=>{let e=ze.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...co.targets()),Co){let n=Co.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return $r.light&&$r.light.shadow.map&&t.push({name:"shadow",w:$r.light.shadow.mapSize.x,h:$r.light.shadow.mapSize.y,bpp:8}),di.cache&&t.push({name:"shadow cache",w:di.cache.width,h:di.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Ut.on=!1);I3();function av(e){nv=e}var{SUN:$r,placeSun:Uy,setLiveLight:sv,updateShadowMapSize:$y,updateShadowUniforms:jy}=qh({scene:Ee,oilSun:ht,plasterLive:Ct,visibleSunOn:F1,shadow:Ze,knobs:Qe}),di=Ef({renderer:ze,light:$r.light,knobs:Qe,on:Ze.on});$e&&(window.SHADOW_CACHE=di);{let e=ze.shadowMap,t=e.render,n=eo,o=new He,r=n.uBranch.value.map(()=>new He);e.render=function(...s){if(!(Se&&Qe.shadowHold&&Qe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,c=[at.heave.value,at.roll.value,at.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((p,d)=>{r[d].copy(p),p.set(0,0)}),n.uFlutter.value=0,at.heave.value=at.roll.value=at.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((p,d)=>p.copy(r[d])),n.uFlutter.value=a,[at.heave.value,at.roll.value,at.pitch.value]=c}}}if($e){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Fo,camera:we,FLY:yo,setCamMode:O3,restoreHero:q1,LOOKAT:I1,HOME_DROP:W3,postMat:co.material,Wind:mi,WIND:Ut,placeSun:Uy,HORIZON:O1,applyHorizon:mc,COLLIDE:Po,groundY:Et,windowVariants:M0,TERRAIN_PROFILE:Za,setPainterly:av,setLiveLight:sv,VISIBLE_SUN:xi,BUILD:_o})}var Ky=document.getElementById("fps"),M1=0,E1=performance.now(),Vr=performance.now(),Gr=0,ai=0,Ka=en;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Vr=performance.now()},{passive:!0});var M3=0,J0=performance.now(),z1=new j;function iv(){if(!Je.door||Je.state==="ready"||Je.pending||Ce.has("nohouse"))return;we.getWorldDirection(z1);let e=!1;for(let t of Je.doors){let n=t.x-we.position.x,o=t.z-we.position.z,r=Math.hypot(n,o);r>30||Math.abs(we.position.y-t.y)>3||(Je.state==="idle"&&r<20&&Je.prefetch(),r<4.5&&n*z1.x+o*z1.z>.35*r&&(e=!0))}Je.byDoor=e,e?ln().show(Je.state==="failed"?"try again":zf.in,()=>{yo.on||O3("fly"),Qo.releaseMovement(),Je.pending=!0,ln().show("0%",null),Je.state==="failed"&&(Je.state="idle"),Je.load()}):ln().hide()}var ec=Wu(ze.getContext()),E3={position:new j,rotation:new jt,projection:new Ae,w:0,h:0,remember(){this.position.copy(we.position),this.rotation.copy(we.quaternion),this.projection.copy(we.projectionMatrix),this.w=ze.domElement.width,this.h=ze.domElement.height},unchanged(){return this.w===ze.domElement.width&&this.h===ze.domElement.height&&this.position.distanceToSquared(we.position)<1e-8&&1-Math.abs(this.rotation.dot(we.quaternion))<1e-10&&this.projection.equals(we.projectionMatrix)}};ze.setAnimationLoop(e=>{if(!Pe.ready)return;let t=window.SCROLL;if(t?.busy&&(Vr=performance.now(),t.inside)){ai=Gr=0,J0=Vr,t.frame(e);return}let n=ec.ready(),o=performance.now(),r=Je.pending&&Je.state==="loading";if(r&&(ln().show(Math.min(99,Math.round(100*Je.progress))+"%",null),(!n||!tn.resizePending)&&E3.unchanged()&&(ec.slow||Je.view?.covered(we)))){ai=Gr=0,J0=o;return}(Qo.active()||Ht&&Ht.moving)&&(Vr=o);let s=!(Ht&&Ht.busy)&&!Kn?.busy&&!cc?.day.on&&o-Vr>(Ka?2e4:2e3),a=Qe.dragFps!==!1&&o-Vr<400,p=s&&window.HOUSE_WALK?.cat?.inAction()?Ka?1e3/30:1e3/60:Ka?1e3/20:1e3/30,d=r?1e3/12:s?p:Ka&&!a?1e3/30:0;if($e&&(window.__rest={idle:s,minInterval:d,sinceInput:Math.round(o-Vr),touch:Ka}),e>0||(e=o),d||(Gr=0),d){if(e<Gr-4)return;Gr=e-Gr>d?e+d:Gr+d}let h=performance.now(),i=ai?e-ai:h-J0;ai=e;let u=i/1e3,l=Math.min(u,s?1/15:1/30),m=Math.min(u,.1);Zo.on&&Zo.readyAt&&h-Zo.readyAt>3e3&&!s&&!r&&tn.tierStep(i,h,Ka?40:20),Zo.readyAt&&rv.frame(i),J0=h,Ut.on&&(M3+=l,mi.step(l),Vt.step(l),eo.step(l),ot.step(l)),Ut.t.value=M3,Ro.update(m),Jo.update(m),ic?.update(m),n&&cv(),Ht&&Ht.busy?Ht.tick(m):(yo.on?G3(m):V3(m),iv(),dt.tick(m)),Kn?.tick(m),cc?.tick(m,dt.place?dt.state:"free"),sc.update(we.position,h/1e3),h-E1>=500&&(Ky.textContent=`${Math.round(M1*1e3/(h-E1))} fps \xB7 wind ${mi.U.toFixed(1)} m/s`,M1=0,E1=h),!yo.on&&!(Ht&&Ht.busy)&&(N1.update(),q3(null)),Ht&&Ht.near(we.position),Ry(),n&&(M1++,U1(e),t?.busy&&t.after(l),Je.state==="loading"||Je.state==="idle"&&Je.byDoor?(E3.remember(),ec.submitted()):ec.clear())});var tc=!0,z3=-1,k3=0,C1=0;function cv(){tn.resizeForFrame()&&(we.aspect=innerWidth/innerHeight,yo.fov0=N3(we.aspect),Ht?.busy||(we.fov=yo.fov0),mc(),dt.refit())}function U1(e=performance.now()){tn.resizePending&&cv(),window.HOUSE_WALK?.cat?.advance(e),C1++,ii.look(we);let t=.5*ze.domElement.height*Math.abs(we.projectionMatrix.elements[5]),n=Qa.update(Math.hypot(we.position.x-eo.cx,we.position.z-eo.cz),t);if(Qa.main(),Se){nc.update(we);let a=Vn.update(we),c=performance.now();(Qe.shadowHold&&Qe.shadowEveryFrame!==!0?a||di.stats.away||Math.abs(n-z3)>.05||c-k3>4e3:Qe.shadowEveryFrame!==!1||(C1&1)===1)&&(tc=!0,z3=n,k3=c),ze.shadowMap.autoUpdate=!1,ze.shadowMap.needsUpdate=tc,tc=!1}xr.update(we)&&(tc=!0),Qe.eyeLevel!==!1&&($3||rc)?.eye(we,t,Qe.eyePx),si.update(we),oc.update(we),Qe.insectSight!==!1?Jo.insects.look(we):Jo.insects.show();for(let a of li)a.update(we);jn&&(jn.swell.want=dt.place?.swell&&(dt.state==="seated"||dt.state==="in")?1:0),jn&&jn.updateCamera(we,gr.level,Ht?.busy,Ht&&it.SEAT),$y(),jy(),sp(Ut.t.value),lc.value=Qe.lodOff?0:1,Qe.mirrorKeep!==void 0&&(V1.value=Qe.mirrorKeep),Rc(we,1,lc.value>=.5,Qe.lodRangeOff),Xa?.update(we,ze);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Je.byDoor)&&Qe.doorView!==!1&&Je.view,s=Qe.roomView!==!1&&o?.windows;try{let a=Qe.sightLines===!1?null:L1;r&&r.begin(we,Co,kn,li,a),s&&s.begin(we,o.doors,ze.shadowMap,so,Co,kn,li,Qe.roomInMirror?null:To,Qe.roomRanges!==!1,a,Je.view,Qe.storeys!==!1?o.storeys:null),Qe.turfCut!==!1&&Xa?.cut(P3(we)),nv?co.render(Ee,we,Qe):ze.render(Ee,we)}finally{Sy(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=U1;$e&&(window.BODIES=Gt);window.STEP=e=>{yo.on?G3(e):V3(e),iv()};window.HOUSE=Je;_3();
