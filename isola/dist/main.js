import{b as fu}from"./chunk-5IVFIUT4.js";import{a as Bi,b as Wc,c as iu,d as Bc,e as cu,f as jo,g as Rn,h as lu,i as uu,j as du,k as mu}from"./chunk-7Q4UKQSM.js";import{$ as Qu,D as Fu,E as Nu,F as Ou,H as Iu,J as qu,L as Gu,N as Ui,O as Vu,P as Uu,Q as $u,R as ju,S as Ku,T as Xu,U as Yu,W as ya,X as Zu,Y as Ic,Z as $i,_ as qc,a as ir,aa as Ju,b as va,ba as ji,c as xa,ca as ed,d as Fi,da as Ki,f as Ni,g as Ii,h as Hn,i as Fc,j as Tu,k as Nc,l as qi,m as Gi,n as Au,o as Ru,p as Lu,q as Du,r as Hu,s as Oc,t as Cu,u as Wu,v as Bu,w as Vi,z as Pu}from"./chunk-GU5V3KVN.js";import{a as pe,b as ft,c as ls,d as If}from"./chunk-HRRAS5X5.js";import{A as Eu,B as ga,C as zu,D as _u,F as ku,a as Uf,c as $f,d as tu,e as ou,f as pt,g as nu,h as ru,i as Pi,j as au,k as su,l as zo,n as vu,o as xu,p as Oi,q as gu,r as yu,s as wu,t as bu,u as Su,v as cr,w as Ln,x as Mu,y as Dn,z as Pc}from"./chunk-DPPD3SWZ.js";import{a as Nf,b as Cc,c as Uo,d as lt,e as Of,f as pn,i as $o,j as Hi}from"./chunk-P6D3HHVS.js";import{a as ha,b as us,c as Xf,d as Yf,e as Zf,f as Qf,g as Jf,j as eu,l as pu,m as hu}from"./chunk-HDCE73Q4.js";import{b as Ci,c as Wi}from"./chunk-74I3YQ3O.js";import{a as ro,d as pa,e as fs,f as jf,i as Kf,j as Xt}from"./chunk-3332XDDO.js";import{a as ma,b as sr,c as qf,d as Di,e as Gf,f as Vf}from"./chunk-LNWIJK54.js";import{A as zi,Aa as Sf,B as _i,Ba as Ge,C as gf,Ca as Ve,D as yf,Da as Ae,E as rr,F as la,Fa as Mf,Ga as mt,Gb as Cf,H as wf,Ha as Ti,Hb as Wf,Ia as Ef,Ja as eo,Ka as Go,Kb as Bf,Ma as zf,Mb as Pf,Na as Ai,Oa as is,Pa as Vo,Pb as Ff,Qa as _f,Ra as kf,Rb as Ce,Sa as An,Ta as Tf,Ua as cs,X as as,Ya as ar,Z as mn,_a as Af,ab as Rf,bb as Lf,c as ff,ca as ki,da as Hc,e as uf,fa as Co,fb as Df,g as Ke,ga as He,ha as fa,i as df,k as mf,ka as bt,kb as Ri,la as ua,m as pf,na as Kt,o as hf,oa as j,ob as Li,pa as et,pb as Hf,qa as Eo,r as vf,ra as bf,s as xf,sa as Re,t as Ei,ua as da,v as ca,va as qe,xa as St,y as dn,ya as ss,za as ye}from"./chunk-HVZF5DDO.js";import"./chunk-WOT6VMZA.js";var wa=[7,17];function td(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,s=o.index;if(!r||!s)return null;let a=[],c=[],p=new Map,u=o.attributes.position,h=new j;for(let z=0;z<s.count;z+=3){let S=s.getX(z),w=Math.floor(r.getX(S)/12)*128+Math.floor(r.getZ(S)/12),v=p.get(w);v||(v={box:new et,indices:[],ordinal:[],far:[],starts:[]},p.set(w,v));let b=t?.get(S);if(b){for(let y=0;y<b.length;y+=3)c.push(z),v.starts.push(z);v.far.push(...b),a.push(...b)}v.ordinal.push(z);for(let y=z;y<z+3;y++){let E=s.getX(y);v.box.expandByPoint(h.fromBufferAttribute(u,E)),v.indices.push(E)}}if(p.size<2)return null;let i=a.length?Uint32Array.from(c):null;i&&o.setIndex(new ye(new s.array.constructor(a),1));let d=e.matrixWorld.getMaxScaleOnAxis(),l=[];for(let[z,S]of p){let w=new Ve;for(let[_,M]of Object.entries(o.attributes))w.setAttribute(_,M);let v=S.indices.length,b=new s.array.constructor(v+S.far.length);b.set(S.indices),b.set(S.far,v),w.setIndex(new ye(b,1)),w.setDrawRange(0,v),w.boundingBox=S.box,w.boundingSphere=S.box.getBoundingSphere(new Eo);let y=S.box.clone().applyMatrix4(e.matrixWorld).getSize(h);w.boundingSphere.radius=(y.length()*.5+.52)/d;let E=new Ae(w,e.material);E.name=e.name+"_field_"+z,E.position.copy(e.position),E.quaternion.copy(e.quaternion),E.scale.copy(e.scale),E.updateMatrix(),E.matrixAutoUpdate=!1,E.customDepthMaterial=e.customDepthMaterial,E.castShadow=e.castShadow,E.receiveShadow=e.receiveShadow,E.renderOrder=e.renderOrder,E.userData=e.userData,e.parent.add(E);let f=S.box.clone().applyMatrix4(e.matrixWorld);l.push({mesh:E,ordinal:Uint32Array.from(S.ordinal),offset:v,region:f,far:S.starts.length?Uint32Array.from(S.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let m=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(z,S){let w=0,v=z.length;for(;w<v;){let b=w+v>>>1;z[b]<S?w=b+1:v=b}return w*3}function g(z){let S=n?o.drawRange.count:1/0,w=z.position.distanceTo(m.center)>m.radius+21;e.visible=w,w&&i&&o.setDrawRange(0,x(i,S));for(let v of l){let{mesh:b,ordinal:y,offset:E,region:f,far:_}=v;if(w){v.small=!!_,b.visible=!1;continue}let M=_?f.distanceToPoint(z.position):0;if(n&&_&&M>wa[0]&&M<wa[1]){let T=_[Math.min(_.length-1,Math.floor(_.length*(M-wa[0])/(wa[1]-wa[0])))],D=x(y,T),W=x(_,T);v.small=!1,b.geometry.setDrawRange(D,E-D+W),b.visible=!0;continue}v.small=_&&M>(n?wa[1]-.01:v.small?15:19);let k=x(v.small?_:y,S);b.geometry.setDrawRange(v.small?E:0,k),b.visible=k!==0}}return{meshes:l.map(z=>z.mesh),update:g}}var ds=2*Math.PI,{sin:Ko,cos:ba}=Math,kr=e=>e-Math.floor(e),Sa=e=>Math.min(1,Math.max(0,e));function Rv(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),r=[];for(let s=0;s<o.length;s+=8)r.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return r}var od=.165;function Lv(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<od))return e;let s=Math.hypot(10-n,-1-o),a=(10-n)/s,c=(-1-o)/s;for(let p=0;p<30;p++){n+=.12*a,o+=.12*c;let u=t(n,o);if(u>=od)return{...e,x:n+.25*a,z:o+.25*c,y:e.y+(t(n+.25*a,o+.25*c)??u)-r}}return e}async function nd(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,s=Rv(o.userData.plants),a=new j,c=e.matrixWorld.clone().invert(),p=s.length*86,u=new Float32Array(p*3),h=new Float32Array(p*3),i=new Uint16Array(p*2),d=new Uint16Array(p),l=new Uint8Array(p),m=new Uint8Array(p),x=new Uint8Array(p),g=new Uint32Array(s.length*3*80),z=0,S=0,w=0;function v(y,E,f){g[S++]=y,g[S++]=E,g[S++]=f}for(let y of s){let ee=function(ge,Fe,$e,Rt,nt,_t,kt,Lt){let je=z++;return a.set(ge,Fe,$e).applyMatrix4(c),u[je*3]=a.x,u[je*3+1]=a.y,u[je*3+2]=a.z,h[je*3]=f,h[je*3+1]=_,h[je*3+2]=M,i[2*je]=Math.round(65535*Sa(_t)),i[2*je+1]=Math.round(65535*Sa(kt)),d[je]=Math.round(65535*Sa(Rt)),l[je]=nt,x[je]=J,m[je]=Math.round(255*Sa(Lt/1.5)),je},Q=function(ge,Fe,$e,Rt,nt){let _t=ee(ge,Fe,$e,Rt,0,0,nt,.74);ee(ge,Fe,$e,Rt,0,1,nt,1.08),O>=0&&(v(O,O+1,_t),v(_t,O+1,_t+1)),(nt===0||nt===.61||nt===.95||nt===1)&&P.push(_t),O=_t},X=function(ge,Fe,$e,Rt,nt,_t,kt,Lt){let je=ba(ge),Ft=Ko(ge),Dt=Fe*je-$e*Ft,Nt=Fe*Ft+$e*je,Wt=Dt*fe+Rt*he;return ee(Y+Z*(H*Wt-C*Nt),re+Z*(Rt*fe-Dt*he),te+Z*(C*Wt+H*Nt),1,nt,_t,kt,Lt)},E=n?Lv(y,n):y;w&&!(w%32)&&await t(),w++;let{x:f,y:_,z:M}=E,k=kr(Ko(21.92*f+43.17*M)*31415.926),T=kr(k*23.47),D=kr(k*137.16),W=kr(k*317.13)*ds,H=ba(W),C=Ko(W),L=Ko(1.13*f+.62*M)*Ko(.84*M-.45*f),A=k<.1+.15*Math.max(0,L)?3:k>.96+.1*Math.min(0,L)?4:E.yellow??T>.5?2:1,R=A===4,B=A===2,F=A===3,G=E.n&&E.h/E.n>.13&&E.h/E.n<.65,K=.62*(G?E.h/E.n:.32+.1*T)*(.96+.28*(D-.42)+.068*L+(R?.19:B?-.04:F?-.08:0)),Z=(.046+.018*T)*Sa(K*3.8+.14)*(R?.66:F?.77:B?.87:1),J=Math.round(255*Sa(K*2.45)),oe=G?Math.min(.76,.57*K/Math.max(.001,Math.hypot(E.dx,E.dz)/E.n)):0,ae=G?E.dx*oe/E.n:.07*H,ne=G?E.dz*oe/E.n:.07*C,$=(R?.07:.022)+.012*T,Y=f+ae+H*$,re=_+K,te=M+ne+C*$,q=z,N=[],P=[];r.set(q,N);let O=-1;for(let ge of[0,.32,.61,.82]){let Fe=ge*ge,$e=ge*(1.16-.16*ge),Rt=R?.028*Fe:$*Fe,nt=f+ae*$e+H*Rt,_t=_+ge*K,kt=M+ne*$e+C*Rt;if(Q(nt,_t,kt,Fe,ge),ge===0||ge>.7)continue;let Lt=W+(ge<.5?2.56:-.42)+D*.8,je=ba(Lt),Ft=Ko(Lt),Dt=(ge<.5?.096:.072)*(.71+.49*T),Nt=(I,V,ie,de)=>ee(nt+(je*I-Ft*V)*Dt,_t+ie*Dt,kt+(Ft*I+je*V)*Dt,Fe,6,.5+V*1.98,I,de),Wt=Nt(0,0,0,.67),Bt=Nt(.51,-.24,.37,.87),Ho=Nt(.52,0,.31,1.18),cn=Nt(.55,.22,.4,.74),qo=Nt(1,0,.73+D*.19,1.21);N.push(Wt,Bt,qo,Wt,qo,cn),v(Wt,Bt,Ho),v(Wt,Ho,cn),v(Bt,qo,Ho),v(Ho,qo,cn)}R&&(Q(Y-.073*H,re+.002,te-.073*C,.86,.91),Q(Y-.046*H,re+.026,te-.046*C,.96,.95),Q(Y-.022*H,re+.014,te-.022*C,.995,.98)),Q(Y,re,te,1,1);for(let ge=1;ge<P.length;ge++){let Fe=P[ge-1],$e=P[ge];N.push(Fe,Fe+1,$e,$e,Fe+1,$e+1)}let se=R?1.85+.28*T:.108+.5*kr(k*52.1),fe=ba(se),he=Ko(se),ce=X(0,0,0,-.145,7,.5,0,.68),le=z;for(let ge=0;ge<5;ge++)X(ge*ds/5,.306,0,.066,7,ge/4,1,.89+.19*Ko(ge*3+W));for(let ge=0;ge<5;ge++)v(ce,le+ge,le+(ge+1)%5);let xe=R||B||F?5:8,ve=R?1.25:B?.71:F?.28:.31+.12*D,ze=X(0,0,0,0,A,.5,0,.73),_e=[];for(let ge=0;ge<xe;ge++){let Fe=k*ds+ds*ge/xe,$e=.91+.167*kr(k*27+9.13*ge),Rt=(F?.335:R?.548:B?.5:.271)*$e,nt=ve*(.77+.47*kr(ge*4.31+17*k)),_t=.99+.161*ba(Fe+W-.45)+.103*Ko(ge*71.3+k),kt=(Bt,Ho,cn,qo)=>X(Fe,Bt*$e,Ho*Rt,cn,A,.5+.5*Ho,Bt,qo*_t),Lt=kt(.43,-.89,.39*nt,.85),je=kt(.45,.91,.42*nt,.98),Ft=kt(.748,-1,.8*nt+.09,1.12),Dt=kt(.787,.98,.82*nt+.073,.96),Nt=kt(.96,-.491,nt+.032,1.18),Wt=kt(1,.4,.906*nt,1.02);if(_e.push(Ft,Wt),B||R){let Bt=kt(.591,0,.34*nt,.81);v(ze,Lt,Bt),v(ze,Bt,je),v(Lt,Ft,Bt),v(Ft,Nt,Bt),v(Bt,Nt,Wt),v(Bt,Wt,Dt),v(Bt,Dt,je)}else v(ze,Lt,je),v(Lt,Ft,Nt),v(Lt,Nt,je),v(je,Nt,Wt),v(je,Wt,Dt)}for(let ge=0;ge<_e.length;ge++)N.push(ze,_e[ge],_e[(ge+1)%_e.length]);let Se=X(0,0,0,0,5,.5,.5,.48),De=X(0,0,0,R?.53:B?.302:.244,5,.5,.5,1.19),Ne=z,ct=R?5:B?6:8,ut=R?.107:B?.163:.193+.022*T,zt=R?.344:B?.192:.122;for(let ge=0;ge<ct;ge++){let Fe=ds*ge/ct;X(Fe,ut,0,zt+.025*(ge%2),5,.5+.5*ba(Fe),.5+.5*Ko(Fe),.89+.137*Ko(Fe))}for(let ge=0;ge<ct;ge++){let Fe=Ne+ge,$e=Ne+(ge+1)%ct;v(De,Fe,$e),v(Se,$e,Fe)}}if(z>p||S>g.length)throw Error("Flower field exceeded its bounds");let b=(y,E,f,_=!1)=>o.setAttribute(y,new ye(E.subarray(0,z*f),f,_));return b("position",u,3),b("_flower_root",h,3),b("uv",i,2,!0),b("_flower_flex",d,1,!0),b("flowerForm",l,1),b("flowerWind",x,1,!0),b("flowerTone",m,1,!0),o.deleteAttribute("normal"),o.setIndex(new ye(z<=65535?Uint16Array.from(g.subarray(0,S)):g.subarray(0,S),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var rd=`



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
`;var Dv=.35,Hv=.7,ms={top:7.75,fall:.812,ridge:-3.52};function Cv(e=0){let t=Dv+e,[n,o]=lt.x,[r,s]=lt.z,a=Math.SQRT1_2,c=Math.hypot(1,ms.fall),p=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let h of[1,-1]){let i=u>0?o-t:n+t,d=h>0?s-t:r+t;p.push([u*a,0,h*a,a*(u*i+h*d-Hv)])}for(let u of[1,-1])p.push([0,1/c,u*ms.fall/c,(ms.top-1.3*e+u*ms.fall*ms.ridge)/c]);return p}var Wv=.55;function ps(e,t=0){let n=t?null:ps(e,Wv),o=new fa().setFromMatrix4(e),r=new j().setFromMatrixPosition(e),s=new j,a=Cv(t).map(([S,w,v,b])=>(s.set(S,w,v).applyMatrix3(o),[s.x,s.y,s.z,b+s.dot(r)])),c=a.length,p=new Float64Array(c),u=Float64Array.from(a.flat()),h=e.clone().invert(),i=0,d=0,l=0;function m(S){if(s.copy(S).applyMatrix4(h),s.x>lt.x[0]-.1&&s.x<lt.x[1]+.1&&s.z>lt.z[0]-.1&&s.z<lt.z[1]+.1)return!1;n?.from(S),i=S.x,d=S.y,l=S.z;for(let w=0;w<c;w++)p[w]=a[w][0]*i+a[w][1]*d+a[w][2]*l-a[w][3];return!0}function x(S,w,v){let b=0,y=1;for(let E=0,f=0;E<c;E++,f+=4){let _=p[E],M=u[f]*S+u[f+1]*w+u[f+2]*v-u[f+3];if(_>0){if(M>=0)return!1;let k=_/(_-M);k>b&&(b=k)}else if(M>0){let k=_/(_-M);k<y&&(y=k)}if(b>=y)return!1}return!0}function g({min:S,max:w}){if(!x((S.x+w.x)/2,(S.y+w.y)/2,(S.z+w.z)/2))return!1;for(let v=0;v<8;v++)if(!x(v&1?w.x:S.x,v&2?w.y:S.y,v&4?w.z:S.z))return!1;return!0}function z({min:S,max:w}){for(let v=0,b=0;v<c;v++,b+=4)if(p[v]>0&&u[b]*(u[b]>0?S.x:w.x)+u[b+1]*(u[b+1]>0?S.y:w.y)+u[b+2]*(u[b+2]>0?S.z:w.z)-u[b+3]>=0)return!0;return!1}return{from:m,hides:g,apart:z,through:x,solid:!0,self:n}}var{cos:Xi,sin:Ma,abs:ad,PI:Bv}=Math,Cn=-1.921;function Gc(e,t,n){function c(h,i,d,l,m,x,g=.004){let z=pe(...h),S=pe(...i).sub(z),w=S.length();S.normalize();let v=(ad(S.y)>.92?pe(0,0,1):pe(0,1,0)).cross(S).normalize(),b=S.clone().cross(v),y=d/2,E=l/2,f=g,_=[[-y,-E+f],[-y+f,-E],[y-f,-E],[y,-E+f],[y,E-f],[y-f,E],[-y+f,E],[-y,E-f]],M=Ma(8*x)*.246,k=Xi(7*x)*.726,T=(W,H)=>{let[C,L]=_[H%8],A=z.clone().addScaledVector(S,w*W).addScaledVector(v,C).addScaledVector(b,L),R=A.z<.798?.63:1,B=.53+.29*(1+L/E)+.18*ad(C)/y+.06*Xi(x);return t(A,m,R*B,w*(W-.5)+M,k+.73*L+.64*C,-42,x)},D=e.mark().vertex;for(let W=0;W<8;W++)T(0,W),T(1,W);for(let W=0;W<8;W++){let H=D+W*2,C=D+(W+1)%8*2;e.face(H,C,H+1,C+1,!1),W>0&&W<7&&(e.face(D,C,H,void 0,!1),e.face(D+1,H+1,C+1,void 0,!1))}for(let W=0;W<16;W+=4){let H=D+W,C=D+(W+4)%16;e.farFace(H,C,H+1,C+1)}e.farFace(D,D+12,D+4,D+8),e.farFace(D+1,D+5,D+13,D+9)}function p(h,i,d,l){e.grid(3,8,(m,x)=>{let g=ft*m,z=l*(1-.93*x*x*x),S=pe(h+z*Xi(g),i+z*Ma(g),d+l*(1.71*x-1.56*x*x)-.001);t(S,x===1?5650464:x>0?13215074:5390387,.95+.31*Ma(g))},!1)}let u=Cn;for(let h of[-1,1]){let i=u+h*.322;c([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),c([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),c([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),p(i,.252,.793,.007)}c([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),c([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let i=u+h*.474;c([i,.497,.747],[i,.497,1.023],.036,.177,8476727,h+4),c([i,.59,.74],[i,.59,1.028],.058,.03,9727815,h+7)}c([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),c([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),c([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),c([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let i of[.461,.536])p(u+h*.466,i,1.057,.006);e.grid(5,21,(h,i)=>{let d=.562+.008*Ma(Bv*i)+.004*Ma(27*h+4*i)+.003*Xi(28*i+h),l=pe(u+(h-.5)*.932,d,1.026-.247*i);t(l,n(4732704,6309936,i),.64+.18*Ma(13*h+6*i),2*h-1,i,-85,0)},[3,2])}var xo={value:null},Pv=`
float strokes(vec2 uv, vec2 N, float seed, float lean, vec2 big, float gaps) {
  vec2 at = uv + .026 * (vec2(n1(uv * 5., vec2(5.), seed + 1.), n1(uv * 5., vec2(5.), seed + 2.)) - .5) + .0085 * (vec2(n1(uv * 9., vec2(9.), seed + 3.), n1(uv * 9., vec2(9.), seed + 5.)) - .5) + .0042 * (vec2(n1(uv * 37., vec2(37.), seed + 7.), n1(uv * 37., vec2(37.), seed + 9.)) - .5), q = at * N, c = floor(q); float best = -1.;
  for (int j = -2; j <= 2; j++) for (int i = -1; i <= 1; i++) {
    vec2 o = c + vec2(float(i), float(j)); vec4 g = h4(mod(o, N) + seed), r = h4(mod(o, N) + seed + 19.); if (r.w < gaps) continue;
    vec2 d = (q - o - .5 - vec2(.45, .75) * (g.xy - .5)) / N * 5.4; float a = lean + (g.z - .5) * .30, s = sin(a), t = cos(a); d = vec2(d.x * t + d.y * s, d.y * t - d.x * s);
    vec2 size = big * vec2(mix(.55, 1.15, r.x), mix(.55, 1.30, r.y)); d.y += (g.w - .5) * .34 * d.x * d.x / size.x; vec2 e = d / size; if (max(abs(e.x), abs(e.y)) > 1.5) continue;
    float in_ = (1. - pow(pow(abs(e.x), 2.3) + pow(abs(e.y), 2.6), .41)) * size.y, firm = smoothstep(-.7, .3, e.y * (r.z > .4 ? 1. : -1.)), dry = smoothstep(.10, .95, e.x * (g.w > .5 ? 1. : -1.));
    float hair = .62 * n1(vec2(d.x * 1.3 + 31. * r.x, d.y * 13. + 17. * g.x), vec2(997.), seed + 11.) + .38 * n1(vec2(d.x * 2.2 + 7. * r.z, d.y * 27. + 31. * r.y), vec2(997.), seed + 13.) - .5;
    best = max(best, in_ * mix(.45, 1., firm) * mix(1., .6, dry) + hair * (.010 + .22 * dry * dry * (1. - smoothstep(1., 1.42, abs(e.x))) + .040 * (1. - firm))); }
  return clamp(.5 + best / .16, 0., 1.);
}
vec4 paint(vec2 uv) {

  vec2 b = uv + vec2(0., .016 * (n1(uv * vec2(3., 5.), vec2(3., 5.), 689.) - .5) + .008 * (n1(uv * vec2(9., 13.), vec2(9., 13.), 691.) - .5) + .0025 * (n1(uv * vec2(19., 23.), vec2(19., 23.), 693.) - .5));
  float hairs = .30 * n1(b * vec2(5., 61.), vec2(5., 61.), 701.) + .34 * n1(b * vec2(11., 143.), vec2(11., 143.), 703.) + .36 * n1(b * vec2(23., 307.), vec2(23., 307.), 705.);
  return vec4(strokes(uv, vec2(3., 10.), 611., -.03, vec2(1.20, .27), .0), strokes(uv, vec2(4., 10.), 641., .05, vec2(.80, .20), .25), strokes(uv, vec2(5., 9.), 671., -.09, vec2(.55, .13), .45), clamp(.5 + 1.5 * (hairs - .5), 0., 1.));
}`;function sd(e,t){xo.value=sr(e,Pv,t,"wall",null).paint(!0,t>512?8:2).texture}var id=`
uniform sampler2D uWallTile;

float coat(float f, float k, float mean) { float w = clamp(.75 * k, .004, .6); return mix(smoothstep(.5 - w, .5 + w, f), mean, smoothstep(.10, .42, w)); }

vec2 turned(vec2 p) { return vec2(12. * p.x - 5. * p.y, 5. * p.x + 12. * p.y) / 21.6; }

float turnedLight(float light, vec3 p) {
  float w = max(.05, 1.2 * fwidth(light)), u = p.x - p.y, tear = .34 * (hwNoise(vec2(p.z * 1.7, u * .6)) - .5) + .15 * (hwNoise(vec2(p.z * 6.3 + 4., u * 1.5)) - .5) + .10 * (hwNoise(vec2(p.z * 34., u * 4.)) - .5), at = light + tear * smoothstep(.0, .2, light) * smoothstep(1., .8, light);
  return .5 * smoothstep(.28 - w, .28 + w, at) + .5 * smoothstep(.72 - w, .72 + w, at);
}

vec3 stands(vec3 f, float wide) { return smoothstep(vec3(.5 - wide), vec3(.5 + wide), f); }

vec3 paintedWall(vec2 p, vec2 sun, float lit, float px, float rain, float worn, float crack) {


  vec2 gx = clamp(dFdx(p), -px, px), gy = clamp(dFdy(p), -px, px), sx = turned(gx), sy = turned(gy);
  vec4 skin = textureGrad(uLimeTile, p / 1.6, gx / 1.6, gy / 1.6), far_ = textureGrad(uWallTile, p / 8.64 + vec2(.13, .37), gx / 8.64, gy / 8.64), dab = textureGrad(uWallTile, turned(p) + .21, sx, sy), run = textureLod(uWallTile, vec2(p.y / 9. + .3, p.x / 1.9636), log2(max(px * float(textureSize(uWallTile, 0).x) / 1.9636, 1.)));

  float round_ = p.x * .145444; vec3 broad = .46 + .38 * sin(vec3(11., 17., 23.) * round_ + vec3(1.9, 2.1, 1.7) * sin(vec3(1.3, 1.7, 1.1) * p.y + vec3(7., 5., -9.) * round_ + vec3(0., 2., 1.)) + vec3(0., 1., 4.));
  float fine = 1. - smoothstep(.0035, .012, px), mid = 1. - smoothstep(.006, .020, px), hair = dab.a - .5, tooth = (skin.a - .5) * .5 + (skin.b - .5) * .4;
  float away = smoothstep(.012, .042, px);
  float torn = .16 * hair * mid, k = px / .256, kk = px / .0492;
  vec3 at = far_.rgb + torn + vec3(0., .10 * (1. - lit), 0.); float a = coat(at.r, k, .52), b = coat(at.g, k, .34), c = coat(at.b, k, .22);

  vec3 found = smoothstep(vec3(.34, .30, .24), vec3(.62, .52, .40), broad.gbr) * mix(1., .66, smoothstep(.003, .009, px)); a = mix(.52, a, .18 + .82 * found.x); b = mix(.34, b, .15 + .85 * found.y); c = mix(.22, c, .25 + .75 * found.z);

  vec3 o = mix(vec3(.890, .880, .930), vec3(.900, .806, .770), lit);
  o = mix(o, mix(vec3(1.015, 1.005, .965), vec3(1.040, 1.012, .915), lit), a);
  o = mix(o, mix(vec3(.885, .910, 1.125), vec3(.868, .862, 1.010), lit), b * .74);
  o = mix(o, mix(vec3(1.105, 1.140, 1.200), vec3(1.066, 1.092, 1.070), lit), c * mix(.62, .46, smoothstep(.003, .009, px)));

  float laid = broad.r + .30 * (far_.r - .5) + .16 * (far_.g - .5) + .5 * torn, brim = .018 + 1.6 * px; laid = mix(smoothstep(.46 - brim, .46 + brim, laid), smoothstep(.15, .80, laid), .30);
  o *= mix(mix(vec3(.975, .978, 1.03), vec3(1.052, 1.006, .915), lit), mix(vec3(1.02, 1.02, .99), vec3(.946, .952, 1.030), lit), mix(laid, .5, .6 * away));

  vec3 rim = smoothstep(vec3(.040), vec3(.0), abs(at - .522)) - .9 * smoothstep(vec3(.036), vec3(.0), abs(at - .480));
  o *= 1. + dot(rim * found, vec3(.030, .022, .036)) * fine;

  o *= mix(vec3(1.), mix(vec3(.945, .955, 1.0), vec3(.962, .952, .958), lit), (.25 + .75 * found.y) * coat(run.g + .10 * (run.a - .5), px / .058, .34)) * mix(vec3(1.), mix(vec3(1.05, 1.06, 1.07), vec3(1.022, 1.026, 1.030), lit), (.25 + .75 * found.x) * coat(run.b + .10 * (run.a - .5), px / .058, .22));

  vec2 to = normalize(sun + vec2(.001, .22));
  { float turn_ = gx.x * gy.y - gx.y * gy.x; vec3 toward = (dFdx(at) * (to.x * gy.y - to.y * gy.x) + dFdy(at) * (gx.x * to.y - gx.y * to.x)) / (abs(turn_) < 1e-12 ? 1e-12 : turn_), band = 1. - smoothstep(vec3(0.), vec3(max(.045, 1.3 * k)), abs(at - .5));
    float up = dot(band * clamp(toward * -.256, -1., 1.), vec3(.75, .8, mix(.9, .30, smoothstep(.003, .009, px))) * found); o *= 1. + clamp(up, -1., 1.) * mix(.05, up > 0. ? .16 : .20, lit) * (1. - smoothstep(.0028, .0065, px)); }

  float busy = mix(.22, .85, smoothstep(.35, .75, far_.g + .4 * (far_.a - .5)) * (1. - .8 * smoothstep(.4, .7, far_.b)));
  vec3 d = dab.rgb + .16 * hair * fine; float da = coat(d.r, kk, .52), db = coat(d.g, kk, .34), dc = coat(d.b, kk, .22);
  o *= mix(vec3(1.), mix(mix(vec3(.950, .948, .930), vec3(.976, .966, .960), lit), mix(vec3(1.020, 1.025, 1.050), vec3(1.012, 1.014, 1.016), lit), da) * mix(vec3(1.), mix(vec3(.950, .945, 1.025), vec3(.972, .966, .992), lit), db)
    * mix(vec3(1.), mix(vec3(1.070, 1.085, 1.110), vec3(1.026, 1.031, 1.028), lit), dc), mix(.75, busy, lit));
  if (px < .005) { vec4 e = textureGrad(uWallTile, turned(p + to * max(.0035, 1.2 * px)) + .21, sx, sy); float wide = max(.07, kk), up = dot(stands(d, wide) - stands(e.rgb + .16 * hair * fine, wide), vec3(.6, .8, 1.)); o *= 1. + clamp(up, -1., 1.) * mix(.05, up > 0. ? .10 : .12, lit) * (.35 + busy) * (1. - smoothstep(.0025, .005, px)); }
  o *= 1. + fine * (.034 * hair + .020 * (far_.a - .5));

  float close = smoothstep(.0028, .0011, px);
  if (close > 0.) { vec4 t = textureLod(uWallTile, vec2(5. * p.x + 12. * p.y, 5. * p.y - 12. * p.x) / 6.17143 + .4, log2(max(px * float(textureSize(uWallTile, 0).x) / .4747, 1.))); vec3 u = t.rgb + .16 * (t.a - .5); float q = px / .0139;
    vec3 touch = mix(mix(vec3(.942, .936, .918), vec3(.958, .940, .930), lit), vec3(1.016, 1.020, 1.022), coat(u.r, q, .52)) * mix(vec3(1.), mix(vec3(.940, .935, 1.010), vec3(.955, .945, .972), lit), coat(u.g, q, .34))
      * mix(vec3(1.), mix(vec3(1.070, 1.082, 1.100), vec3(1.050, 1.058, 1.052), lit), coat(u.b, q, .22)); o *= mix(vec3(1.), touch * (1. + .07 * (t.a - .5)), close); }

  if (rain > .01) {

    float lot = .5 + .28 * sin(round_ * 53. + 2.1 * sin(round_ * 19. + 1.)) + .22 * sin(round_ * 131. + 1.7 * sin(round_ * 41.)), gather = smoothstep(.52, .86, lot);
    float thread = run.a + .30 * (run.r - .5) + .16 * (lot - .5), len = rain - .62 * (1. - gather) - .25 * (1. - smoothstep(.3, .8, run.b)), wet = gather * smoothstep(.0, .55, len) * mix(smoothstep(.54, .74, thread), .30, smoothstep(.5, 2., px / .012));

    float hang = rain + .62 * (lot - .62) + .34 * (run.b - .30) + .30 * (run.r - .5) + .26 * (far_.r - .5) + .12 * (run.a - .5), edge_ = .016 + px * 2. + .16 * (1. - rain); vec3 stain = mix(mix(vec3(.90, .92, .95), vec3(.935, .900, .880), lit), vec3(1.), .9 * away);
    o *= mix(vec3(1.), stain, smoothstep(.46 - edge_, .46 + edge_, hang)) * mix(vec3(1.), stain, smoothstep(.76 - edge_, .76 + edge_, hang)) * (1. - .04 * fine * smoothstep(.05, .0, abs(hang - .48)));
    o *= mix(vec3(1.), mix(vec3(.80, .84, .90), vec3(.830, .800, .790), lit), wet * (1. - .75 * away)); }

  float climb = .28 + .24 * (far_.r - .5) + .20 * (far_.g - .5) + .12 * (dab.r - .5) + .04 * hair, h = p.y - .04, soft = .006 + px;
  float low = smoothstep(climb + soft, climb - soft, h), high = smoothstep(climb * 1.55 + .16 + soft, climb * 1.55 + .16 - soft, h + .06 * (dab.g - .5));
  o *= mix(vec3(1.), mix(vec3(.88, .92, .90), vec3(.895, .842, .775), lit), high * (1. - .55 * away)) * mix(vec3(1.), mix(vec3(.80, .87, .80), vec3(.800, .760, .655), lit), low * (1. - .45 * away));

  float thin = coat(.55 * worn + .45 * dab.g + .30 * hair - .22, px / .13, worn * .4) * mix(.55, 1., fine); o *= mix(vec3(1.), mix(vec3(.90, .88, .92), vec3(.935, .880, .845), lit), thin * .85);
  o *= 1. - crack * vec3(.26, .30, .32);

  float rake = -dot((skin.rg - .5) / .9, mix(vec2(.06, .62), sun * 1.35 + vec2(0., .30), lit)); o *= 1. + clamp(rake, -.30, .24) * mix(.72, .45, close);
  return o * mix(vec3(1.), vec3(1., 1.06, 1.09), lit * away) / mix(vec3(.976, .993, 1.080), vec3(.948, .953, .975), lit);
}
`;var hn=`
uniform sampler2D uWoodTile;
float woodCoat(float f, float k, float mean){ float w=clamp(.75*k,.004,.6); return mix(smoothstep(.5-w,.5+w,f),mean,smoothstep(.12,.45,w)); }

vec3 woodPaint(vec3 c, vec2 g, float id, float bare, float px){
  vec2 s=vec2(1./2.6,1./.66), at=g*s+vec2(id*.371,id*.617); vec4 t=textureGrad(uWoodTile,at,clamp(dFdx(g),-px,px)*s,clamp(dFdy(g),-px,px)*s);
  float hair=t.a-.5, fine=1.-smoothstep(.0012,.0050,px), k=px/.0195; vec3 f=t.rgb+.30*hair*fine;
  float body=woodCoat(f.r,k,.52), deep=woodCoat(f.g,k,.34), dry=woodCoat(f.b,k,.22);
  c*=mix(vec3(.80,.78,.80),vec3(1.10,1.09,1.05),body); c*=mix(vec3(1.),vec3(.72,.66,.64),deep*.80);
  vec3 lifted=c*vec3(1.34,1.30,1.20), board=vec3(.420,.248,.118)*(1.+.55*hair*fine);
  c=mix(c,mix(lifted,board,step(.001,bare)*woodCoat(t.g*.6+t.b*.4+.24*hair-.22+.30*bare,k,.3*bare)),dry*.85);
  float gap=smoothstep(.060,.0,abs(f.g-.475)); c*=1.-.22*gap*fine;
  return c*(1.+.26*hair*fine); }
`;var{cos:Ie,sin:ke,abs:Yi,PI:fo}=Math,Fv=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Nv=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}];function Ea(e,t,n,o){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*r).addScaledVector(n,3*s*r*r).addScaledVector(o,r*r*r)}}function cd(e,t=[]){let n=[],o=new qe,r=new qe,s=[{vertex:0,near:0,far:0}],a=(w,v,b)=>o.set(w).lerp(r.set(v),b),c=pe(0,0,0),p=0,u=0;function h(w,v,b=1,y=0,E=0,f=0,_=0){let M=e.point(c.set(w.x+p,w.y-u,w.z),v,b);return n.push(Math.round(127*y),Math.round(127*E),f,Math.round(125*ke(_*19.3))),M}function i(w,v,b,y,E){let f,_,M;e.grid(y,4,(k,T,D)=>{if(!D){f=w(T);let L=w(T+.001).sub(w(T-.001)).normalize();_=L.clone().cross(pe(1,0,.47)).normalize(),M=L.cross(_)}let W=ft*k,H=v+(b-v)*T,C=f.clone().addScaledVector(_,H*Ie(W)).addScaledVector(M,H*ke(W));h(C,a(4608817,9349972,T),.86+.26*Ie(W+.5),2*k-1,T,0,E)},[1,y>7?4:3])}function d(w,v,b,y,E,f,_=!1){let M=Ie(v),k=ke(v),T=.59*ke(f*7),D=ke(f*3.4)>.26,W=_?D?5276754:9675598:D?7379288:10990417,H=_?4:b>.105?7:5,C=_?2:4;e.grid(H,C,(L,A)=>{let R=2*L-1,B=Yi(R),F=ke(fo*(.005+.99*A)),G=.96+.046*ke(A*27+f)+.043*ke(A*35+R),U=_?1+.13*ke(11*A+f)+.086*Ie(7*A):1,K=y*U*F**(_?.62:.86)*(.54+.97*A)*R*G,Z=A*b,J=.218*b*ke(f*4)*A*A,oe=T+.53*ke(f*6+.7)*A+.128*ke(7*A+f),ae=K*Ie(oe)+J,ne=E*A+b*(.26*ke(A*fo*.97)-.095*A*A)+K*ke(oe)+y*F*(.163*B+.132*ke(A*8+f)*R),$=w.clone().add(pe(M*Z-k*ae,ne,k*Z+M*ae));$.z=Math.max(.818,$.z);let Y=D?1129520:1327920,re=(.192+.73*A)*(.93+.15*ke(f)),te=.61+.28*A+.23*Ie(v),ee=(_?.98:1.06)*te*(1-.22*R+.14*B+.09*ke(A*7+f))*(.58+.51*Math.min(1,Math.max(0,($.y-.54)*6.9)));h($,a(Y,W,re),ee,R,A,42,f)},[C,Math.ceil(H/2)])}function l(w,v,b){let[y,E,f,_,M,k,T,D,W,H]=w,C=H>1,L=pe(Cn+y,E,f),A=pe(_,M,k).normalize(),R=pe(0,1,0).cross(A).normalize(),B=A.clone().cross(R),F=$=>R.clone().multiplyScalar(Ie($)).addScaledVector(B,ke($)),G=($,Y,re)=>L.clone().addScaledVector(A,T*Y).addScaledVector(F($),T*re),U=b*3.81,K=v.clone().lerp(L,.43).add(pe(.03*ke(b),.024,-.019*Ie(b*4))),Z=Ea(v,K,G(0,-1.06,0),L);i(Z,.0039,.0027,8,b);let J=Math.atan2(f-v.z,Cn+y-v.x);for(let $=0;$<(C?1:3);$++){let Y=.229+$*.176+.026*ke(b),re=.096+.021*Ie(b*7+$)-.017*$,te=J+($%2?1:-1)*(1.14+.45*Ie(b+$));d(Z(Y),te,re,re*(.298-.022*$),.034-.005*$+.022*Ie(b*6+$),b+2.16*$)}for(let $=0;$<5;$++){let Y=U+$*ft/5,re=F(Y-fo/2);e.grid(4,2,(te,ee)=>{let q=2*te-1,N=-.195+.255*ee+(C?.56*ee*ee:-.082*ee*ee),P=.036+(C?.388:.516)*ke(ee*1.78),O=G(Y,N,P).addScaledVector(re,T*.15*q*(.04+ke(ee*fo)));h(O,a(3167288,9083457,ee),te===.5?1.14:.81,q,ee,0,Y)},!1)}let[oe,ae,ne]=Fv[D];for(let $=0;$<W;$++){let Y=U+2.49*$,re=U+$*ft/W+.078*Ie(Y*6),te=F(re-fo/2),ee=F(re),q=.973+.064*Ie(Y*3),N=(C?.317:ke(fo/W)*.99)*(.94+.14*ke(Y*7)),P=H+.11*ke(Y*4)+.103*($%2),O=.129*Ie(Y*5);e.grid(C?4:8,C?4:8,(Q,se)=>{let fe=2*Q-1,he=Yi(fe),X=fe*fe,ce=N*(.049+ke(fo*(.009+.958*se))**.59)*(.61+.798*se),le=se*se*se,xe=.045*(1-he)**3,ve=.021*Ie(fe*6+Y)+.011*ke(fe*14+Y*4)-xe,ze=.038+q*se+le*(ve-.044*X),_e=.012+se*(.14+P*se)+le*(O+.063*ke(fe*6+Y)-.19)+X*ce*(.33+.14*Ie(Y))+.119*ce*fe*(ke(Y*8)+.61)+.011*se*ke(9*fe+Y*3);C&&(ze=.032+.38*ke(2.55*se),_e=.012+se*1.04-.079*le*X);let Se=L.clone().addScaledVector(ee,T*ze).addScaledVector(te,T*ce*fe).addScaledVector(A,T*_e),De=se<.5?a(oe,ae,Math.min(1,2.3*se)):a(ae,ne,2*se-1),Ne=(.86+.052*se+.081*Ie(re))*(.96+.129*fe+.087*Ie(2*fo*fe+Y)*se-.172*he**4);h(Se,De,Ne,fe,se,85,Y)},C?[2,2]:[4,3])}if(C){e.grid(3,8,($,Y)=>{let re=G($*ft,.788+.279*Y,.245*Ie(fo*.5*Y));h(re,a(oe,ae,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,($,Y)=>{let re=$*ft,te=G(re,.026+.172*ke(fo*.5*Y),.186*Ie(fo*.5*Y));h(te,a(9782044,D===0?16761134:16230950,Y),.76+.42*Y+.12*ke(re),2*$-1,Y,127,U)},[3,2]);for(let $=0;$<15;$++){let Y=U+$*ft/15+.066*ke($*7),re=.029+.008*Ie(Y*8),te=G(Y,.145+.044*ke(Y*7),.234+.035*Ie(Y*7+U)),ee=G(Y,.032,.14),q=F(Y-fo/2),N=te.clone().addScaledVector(A,T*.034),P=te.clone().addScaledVector(A,-T*.034),O=h(ee.clone().addScaledVector(q,-T*.013),11883814),Q=h(ee.clone().addScaledVector(q,T*.013),11883814),se=h(te.clone().addScaledVector(q,-T*.013),16766055),fe=h(te.clone().addScaledVector(q,T*.013),16766055);e.face(O,Q,se,fe,!1);let he=h(N,16772225,1.34),X=h(P,12938258),ce=$%3===1?16759848:16765510;for(let le=0;le<4;le++)h(te.clone().addScaledVector(F(Y+le*fo/2),re*T),ce,.98+.14*ke(Y+le));for(let le=0;le<4;le++){let xe=X+1+le,ve=X+1+(le+1)%4;e.face(xe,ve,he,void 0,!1),e.face(ve,xe,X,void 0,!1)}}}function m(w,v,b){let[y,E,f]=v,_=Math.atan2(f,y),M=pe(w.x+y,E,w.z+f),k=Ea(w,w.clone().add(pe(.065*y,.104,.017)),M.clone().add(pe(-.36*y,.027,-.26*f)),M);i(k,.004,.0021,5,b);for(let T=0;T<6;T++){let D=T*2.4+b,W=T>>1,H=.387+.227*W+.037*(T%2),C=.113+.023*Ie(D)-.009*W,L=.052-.011*W+.038*ke(4*D),A=_+(T%2?1:-1)*(.765+.481*Ie(D)+.26*W)+.298*ke(b);d(k(H),A,C,C*(.287+.059*Ie(3*D)),L,D)}d(M,_+.132*ke(b),.097+.028*ke(b*8),.03,.016+.027*Ie(b),b)}function x(w){if(!w.length){s.push(e.mark()),Gc(e,h,a);return}for(let{x:b,z:y,seed:E,shoots:f,heads:_,buds:M}of w){s.push(e.mark());let k=pe(Cn+b,.541,y),T=Ea(k,pe(k.x,.584,y+.011),pe(k.x-.025*ke(E),.617,y),pe(k.x+.025*Ie(E),.655,y+.026));i(T,.0061,.0042,5,E);for(let D=0;D<f.length;D++){let W=E+D*.896,H=k.clone().add(pe(.043*Ie(W*3),0,.048*ke(W)));m(H,f[D],W)}for(let D=0;D<M.length;D++)l([...M[D],5,1.18],T(.46+D*.16),E+2.35+D);for(let D=0;D<_.length;D++)l(_[D],T(.52+.148*D),E+.91*D)}for(let b=0;b<8;b++){let y=b*2.48+.9,E=pe(Cn-.397+.112*b,.548,.969+.019*ke(y)),f=E.clone().add(pe(.026*Ie(y),.097+.025*ke(y*23),.051)),_=Ea(E,E.clone().add(pe(0,.059,.01)),f.clone().add(pe(.021,0,-.03)),f);i(_,.0029,.0023,4,y);for(let M=0;M<5;M++){let k=y+M*2.379;d(_(.641+.089*M),1.57+2.49*Ie(k),.096+.022*ke(k),.032,.017+.013*Ie(k*3),k,!0)}}s.push(e.mark());let v=[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]];for(let[b,y,E,f]of v){let _=pe(Cn+b,.548,.951),M=pe(_.x+.332*E,.623,1.094),k=Ea(_,_.clone().add(pe(.014,.151,.061)),M.clone().add(pe(-.005,.046,0)),M),T=pe(_.x+E,y,1.104+.021*Ie(f)),D=Ea(M,M.clone().add(pe(.017,.48*(y-.623),.021)),T.clone().add(pe(.035*ke(f),.031,.013)),T);i(k,.003,.0026,6,f),i(D,.0026,.0013,6,f);for(let H=0;H<3;H++){let C=f+2.4*H;d(k(.31+.189*H),1.57+ke(C),.094+.019*ke(C),.033,.006+.026*Ie(C),C)}let W=Math.ceil((.66-y)*29);for(let H=0;H<=W;H++){let C=H/W,L=D(C),A=f+3.71*H,R=(.054+.014*Ie(A))*(1-.32*C),B=H===W?.21*ke(A):(H%2?1:-1)*(.794+.35*ke(A)),F=-.143+.63*Ie(A*3);e.grid(5,4,(G,U)=>{let K=2*G-1,Z=K*.413*R*ke(fo*(.005+.99*U))**.66*(1.36-.767*U),J=R*U-.29*Yi(Z),oe=pe(L.x+ke(B)*J+Ie(B)*Z,L.y-Ie(B)*J+ke(B)*Z,L.z+.28*R*ke(fo*U)+.24*Yi(Z)+F*Z+.25*J),ne=H>=W-2?10795347:Ie(A)>.49?7442767:6133577;h(oe,a(1654311,ne,.36+.63*U),.834-.197*K+.127*ke(A*7),K,U,42,A)},[4,3])}}Gc(e,h,a)}x(Nv),p=5.838-Cn,u=.043,x([]);let g=e.finish("Kitchen wildflowers"),z=g.geometry,S=new Int8Array(4*z.attributes.position.count);S.set(n,s[1].vertex*4);for(let w=0;w<t.length;w+=5)S.set([Math.round(127*t[w+1]),Math.round(127*Math.min(1,t[w+2])),t[w+3],Math.round(125*ke(t[w+4]*19.3))],t[w]*4);return z.setAttribute("floret",new Sf(S,4,!0)),Ov(g,s,e.mark()),g}function Ov(e,t,n){let o=e.geometry,r=o.attributes.position,s=pe(0,0,0),a=new Re,c=new eo;for(let b=0;b<t.length;b++){let y=t[b],E=(t[b+1]??n).vertex;y.box=new et;for(let f=y.vertex;f<E;f++)y.box.expandByPoint(s.fromBufferAttribute(r,f));y.box.expandByScalar(.195),y.wide=y.box.clone().expandByScalar(.15)}let p=null;e.onBeforeShadow=()=>{let b=e.userData.lod;b.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(p=o.index,o.setIndex(b.far))},e.onAfterShadow=()=>{p&&o.setIndex(p),p=null};let{near:u,far:h}=e.userData.lod,i=t[1].near-t[1].far,d=new ye(new u.array.constructor(h.count+i),1);d.array.set(u.array.subarray(0,t[1].near)),d.array.set(h.array.subarray(t[1].far),t[1].near);for(let b of[...t,n])b.mixed=b.far?b.far+i:0;let l=pe(Cn,.705,.924),m=pe(5.838,.662,.924),x=pe(0,0,0),g=!1,z=!1,S=null,w=pe(4.666,1.216,-8.097),v=(b,y)=>s.copy(b).applyMatrix4(e.matrixWorld).distanceToSquared(x)>y*y;e.onBeforeRender=(b,y,E)=>{if(o.drawRange.start||o.drawRange.count!==1/0||E.isArrayCamera||o.index!==u&&o.index!==h)return;let f=o.index===u?"near":"far";x.setFromMatrixPosition(E.matrixWorld),f==="near"&&v(l,6)&&v(m,6)&&(f=v(w,6)?"far":"mixed",o.setIndex(f==="far"?h:d),z=!0),a.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(a);let _=0,M=t.length;S||=ps(new Re);let k=!e.userData.seenThrough?.()&&S.from(s.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),T=W=>!c.intersectsBox(W.box)||k&&S.self.hides(W.wide);for(;_<M&&T(t[_]);)_++;for(;M>_+1&&T(t[M-1]);)M--;if(!_&&M===t.length)return;let D=(t[_]??n)[f];o.setDrawRange(D,(t[M]??n)[f]-D),g=!0},e.onAfterRender=()=>{z&&o.setIndex(u),z=!1,g&&o.setDrawRange(0,1/0),g=!1}}function ld(e){e.uniforms.uGardenBrush=$o(),e.uniforms.uWoodTile=xo,e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Hi+hn+`varying vec4 vFloret;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>


    diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
    if(vFloret.z<-.1){
      if(vFloret.z>-.5){
        diffuseColor.rgb=woodPaint(diffuseColor.rgb,vFloret.xy,vFloret.w,0.,max(length(dFdx(vFloret.xy)),length(dFdy(vFloret.xy))));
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
    }`)}var{sin:Pe,cos:Mt,abs:Iv,PI:Tr}=Math,hs={x:1.466,y:2.511,z:-8.026,pitch:.36},qv=[.12,.42,.68,.88,.99,1,.86,.4],Gv=[.1,.42,.74,.93,.97,.78,.46,.02];function ud(e,t,n,o,r,s,a,c,p,u=!1){let h=u?qv:Gv,i=h.length-1;e.grid(i,4,(d,l,m,x)=>{let g=2*d-1,z=Math.abs(g),S=u?0:.05*Pe(l*23+p)+.04*Pe(l*37+g*2),w=h[x]*(1+S*z),v=l*l*l,b=u?l+v*(.05*z-.075*(1-z)**2+.02*Pe(g*7+p)):l-.03*z*l,y=u?(.52*g*g*w+l*l)*.64+v*(.1*Pe(g*4+p)-.16*z*z)+.06*Pe(p*3)*g:(.3*z*w+l*l)*.64+.1*z*Pe(l*15+p+g*2)*w,E=n.clone().addScaledVector(o,b).addScaledVector(r,g*w).addScaledVector(s,y);t(e.point(E,Zi(a,c,l),(u?.98+.05*g:1.04-.09*g-.05*z)*(.78+.3*l)),g,l,u?85:42,p)},[4,u?5:4])}var Vv=new qe,Uv=new qe,Zi=(e,t,n)=>Vv.set(e).lerp(Uv.set(t),Math.min(1,n*1.55)),fd=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function $v(e,t,n,o,r,s,a,c,p,u){e.grid(fd.length-1,2,(h,i,d,l)=>{let[m,x]=fd[l],g=2*h-1,z=d===1?Math.max(0,m):m,S=.2*Pe(Tr*Math.max(0,m))-.17*m*m,w=n.clone().addScaledVector(r,a*z).addScaledVector(o,a*x*g).addScaledVector(s,a*(S-.24*x*Math.abs(g)));t(e.point(w,Zi(c,p,.18+.62*x*Math.abs(g)+.3*Math.max(0,m)),(d===1?1.26:.88+.14*g)*(.86+.12*Mt(u*5))),g,Math.max(0,m),42,u)},[2,3])}function jv(e,t,n,o,r,s,a,c=5){let p=o.clone().normalize(),u=pe(0,1,0).cross(p).normalize(),h=p.clone().cross(u);for(let d=0;d<c;d++){let l=ft*d/c+a,m=r*(c===5?.54:.31),x=u.clone().multiplyScalar(Mt(l)).addScaledVector(h,Pe(l)).multiplyScalar(r*(1+.13*Pe(d*13+a))),g=h.clone().multiplyScalar(Mt(l)*m).addScaledVector(u,-Pe(l)*m);ud(e,t,n,x,g,p.clone().multiplyScalar(r*(.39+.26*Mt(5*d+a))),...s,a+d*2.4,!0)}let i=(d,l,m)=>n.clone().addScaledVector(p,r*l).addScaledVector(u,r*m*Mt(d)).addScaledVector(h,r*m*Pe(d));e.grid(3,8,(d,l)=>{let m=d*ft;t(e.point(i(m,.02+.17*Pe(Tr*.5*l),.19*Mt(Tr*.5*l)),Zi(10115614,15905340,l),.78+.36*l+.1*Pe(m)),2*d-1,l,127,a)},[2,3]);for(let d=0;d<11;d++){let l=d*ft/11+a,m=.17+.05*Pe(d*7),x=.27+.04*Mt(d*5+a),g=e.point(i(l,m-.03,x-.045),14257954,.9),z=e.point(i(l-.13,m+.02,x),16764764,1),S=e.point(i(l+.13,m+.02,x),15773754,1),w=e.point(i(l,m+.05,x+.045),16770442,1.1);e.face(g,z,S,w,!1)}}function dd(){let e=ls({lod:!0}),t=[],n=(a,c,p,u,h)=>t.push(a,c,p,u,h),o=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(a,c)=>{n(e.point(pe(3.71+1.91*a,s+.007*Pe(Tr*c)+.0035*Pe(41*a+4*c)+.003*Mt(29*c+23*a),-8.178+.332*c),Zi(4140828,5915949,c),.62+.17*Pe(31*a+6*c)),2*a-1,c,-85,0)},[3,3]);for(let[a,c,p,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=pe(a,1.137,-8.051+.034*Pe(u)),d=pe(a,s-.004,i.z);for(let l=0;l<18;l++){let m=u+l*2.4,x=.095+.07*(.5+.5*Pe(l*4+u)),g=pe(x*Pe(m)+p*.5,c*(.48+.48*Mt(l*3.7))+.055,x*Mt(m)-.042),z=i.clone().addScaledVector(g,.31);e.tube(d,z,.0038,.0024,6844732,4,!1);let S=.029+.012*(.5+.5*Pe(l*2.3+u));ud(e,n,z,g,pe(S*Mt(m),.012*Pe(l),-S*Pe(m)),pe(.002,-.105,-.029),l%3?4807993:4875079,l%3?9281112:9218677,m)}for(let l of h){let m=i.clone().add(pe(p*.36+.055*Mt(l),.141,-.06+.033*Pe(l))),x=m.clone().add(pe(.073*Pe(l)+p,c+.053*Mt(4*l),-.084+.063*Mt(l)));e.tube(d,m,.004,.003,7963731,5,!1),e.tube(m,x,.003,.002,9543773,5,!1),If(e,m,l,.017,.054,.083,5598023,10200425,.019);let g=u===3||u===5||u===7||u===15;jv(e,n,x,pe(.72*Pe(l),.61+.44*Pe(3*l),-.87),.037+.011*Mt(7*l),g?r:o,l,g?5:8)}}for(let[a,c,p,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=d=>pe(a+p*d+.024*Pe(d*6+a*4),1.205+.035*Pe(Tr*Math.min(1,d*5))-c*d,-8.185-.095*Math.min(1,d*5)-.012*Pe(d*7+a*9)),i=h(0);e.tube(pe(a-.01,s-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let d=1;d<=u;d++){let l=d/u,m=h(l),x=d*2.4+a*31,g=d%2?1:-1;e.tube(i,m,.0034-.0016*l,.0032-.0018*l,7039551,4,!1);let z=(.066-.026*l)*(1+.16*Pe(x)),S=g*(.62+.34*Pe(x*1.7))*(1-.45*(d===u)),w=pe(Mt(S),-Pe(S),.16*Pe(x*2.3)).normalize(),v=pe(.25*g*Mt(x),.34+.16*Pe(x*3),-1).normalize(),b=v.clone().cross(w).normalize();b.y>0&&b.negate();let y=m.clone().addScaledVector(w,g*(.026-.012*l)).add(pe(0,.006,-.012-.006*Pe(x)));$v(e,n,y,w,b,v,z,l>.8?6586943:d%2?2902581:4088640,l>.8?11846760:d%2?6061385:9415004,x),i=m}}return cd(e,t)}var Vc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function md(){let e=ls({lod:!0}),t=5260085,n=8743241;function o(a,c,p,u,h,i,d,l=0){let m=[];for(let g of[-1,1])for(let z of[-1,1])for(let S of[-1,1]){let w=z*h*.5,v=S*i*.5;m.push(pe(a+g*u*.5,c+w*Mt(l)-v*Pe(l),p+v*Mt(l)+w*Pe(l)))}function x(g,z,S,w,v){let b=e.point(m[g],d,v),y=e.point(m[z],d,v);e.face(b,y,e.point(m[S],d,v),e.point(m[w],d,v))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let c of[-1,1]){let p=a+c*.857,u=2.815+.011*Pe(6*p);for(let h=0;h<5;h++){let i=h*13+p,d=p+(h-2)*.099,l=u+.009*Mt(i*4),m=1.277+.012*Pe(i*7);o(d,l+m*.5,-7.854,.097,m,.061,r[(h+(c===1?2:0))%5]);for(let x=0;x<7;x++){let g=d+.043*Pe(7*x+i),z=l+(x%2?1.276:0),S=(x%2?-1:1)*(.062+.057*Pe(3*x+i)),w=-7.8856,v=e.point(pe(g-.008,z,w),11442037),b=e.point(pe(g+.006,z,w),11836280);e.face(v,b,e.point(pe(g+.003,z+S,w),9011560))}}for(let h of[.19,1.071]){let i=u+h;o(p,i,-7.901,.5,.079,.039,7633766),o(p,i+.038,-7.926,.5,.009,.009,10921346),o(p-c*.117,i,-7.926,.31,.028,.011,t),e.tube(pe(p-c*.267,i-.038,-7.92),pe(p-c*.267,i+.038,-7.92),.014,.014,t,7);for(let d of[0,.19])e.blob(p-c*d,i,-7.935,.01,.01,.005,10059869,0,4)}}let s=hs.x;for(let a of[-1,1]){let c=s+.643*a;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-hs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let c=s+(a-4.5)*.165,p=.011*Mt(a*1.35)-.016*Pe(a*Tr/9);o(c,hs.y+p*.4,hs.z,.163,.044,.598+.016*Pe(a*3),[8744275,9599835,9008734][a%3],-hs.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Vc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let c=7,p=.021,u=[];for(let h=0;h<=c;h++){let i=h/c*Tr/2,d=.232,l=.594+d*Pe(i),m=-7.826-.25*(1-Mt(i)),x=pe(0,.25*Pe(i),d*Mt(i)).normalize(),g=.019+.007*Iv(2*h/c-1);u.push([-1,1].map(z=>[-1,1].map(S=>pe(a+S*p,l+z*g*x.y,m+z*g*x.z))))}for(let h=0;h<c;h++){let[i,d]=[u[h],u[h+1]],l=6440757,m=.62+.4*h/c,x=(g,z,S,w,v)=>e.face(e.point(g,l,v),e.point(z,l,v),e.point(S,l,v),e.point(w,l,v));x(i[0][0],i[0][1],d[0][0],d[0][1],1.25-m*.5),x(i[1][1],i[1][0],d[1][1],d[1][0],m),x(i[0][1],i[1][1],d[0][1],d[1][1],.88),x(i[1][0],i[0][0],d[1][0],d[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Qi=1e-4,Wn=48;function pd(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},c)=>a.forEach((p,u)=>{r[p]=c,s[p]=u})),t.forEach(({ids:a,at:c},p)=>{let u=a.map(c),h=0,i=0;for(let[y,E]of u)h=Math.max(h,y),i=Math.max(i,E);let d=new Float32Array(Wn).fill(-1),l=new Float32Array(Wn).fill(9),m=new Float32Array(Wn).fill(-9),x=(y,E)=>Math.min(Wn-1,Math.max(0,Math.floor(y/E*Wn))),g=(y,E)=>{let f=x(y,h),_=x(E,i);d[f]=Math.max(d[f],E),l[_]=Math.min(l[_],y),m[_]=Math.max(m[_],y)};for(let[y,E]of u)g(y,E);for(let y=0;y<n.length;y++){let E=n[y],f=n[y%3===2?y-2:y+1];if(E>f||r[E]!==p||r[f]!==p)continue;let[_,M]=u[s[E]],[k,T]=u[s[f]],D=Math.ceil(2*Wn*Math.max(Math.abs(k-_)/h,Math.abs(T-M)/i));for(let W=1;W<D;W++)g(_+(k-_)*W/D,M+(T-M)*W/D)}let z=y=>y.map((E,f)=>{let _=[y[f-1],E,y[f+1]].filter(M=>M!==void 0&&Math.abs(M-E)<.03);return _.reduce((M,k)=>M+k,0)/_.length}),S=z(d),w=z(l),v=z(m),b=(y,E,f)=>{let _=Math.min(Wn-1,Math.max(0,E/f*Wn-.5)),M=Math.floor(_),k=Math.min(Wn-1,M+1);return Math.abs(y[M]-y[k])>.05?y[x(E,f)]:y[M]+(y[k]-y[M])*(_-M)};u.forEach(([y,E],f)=>{let _=Math.max(0,Math.min(b(S,y,h)-E,y-b(w,E,i),b(v,E,i)-y)),M=a[f]*4;o[M]=y/Qi,o[M+1]=E/Qi,o[M+2]=_/Qi,o[M+3]=p+2})}),o}var Kv=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${$f}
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
`;function hd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Qi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+Kv+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Ar,cos:za,PI:yd,min:Rr,max:ka,abs:_a,hypot:vd,asin:Xv,floor:Yv}=Math,Uc=yd*2,$c=(e,t,n)=>{let o=Rr(1,ka(0,(n-e)/(t-e)));return o*o*(3-2*o)},Yt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Zv=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ji=e=>{let t=Rr(21.9999,ka(0,(e+2.75)/.25)),n=Yv(t),o=t-n,r=u=>Zv[Rr(22,ka(0,u))],[s,a,c,p]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(c-s+o*(2*s-5*a+4*c-p+o*(3*(a-c)+p-s)))},jc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Bn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Qv=(e,t,n)=>{let o=e-Yt.mid[0],r=n-Yt.mid[1],s=o*Yt.along[0]+r*Yt.along[1];return[s,o*Yt.across[0]+r*Yt.across[1]-Yt.off,t-Ji(s)]},e0=(e,t,n)=>[Yt.mid[0]+e*Yt.along[0]+(t+Yt.off)*Yt.across[0],n+Ji(e),Yt.mid[1]+e*Yt.along[1]+(t+Yt.off)*Yt.across[1]];function wd(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[c,p,u]=Qv(n.getX(a),n.getY(a),n.getZ(a));if(_a(c)>2.6||u<-.2||u>.075||_a(p)>.11)continue;let h=jc[0];for(let g of jc)_a(g[0]-c)<_a(h[0]-c)&&(h=g);let i=_a(c-h[0]),d=t(a),l=c>2.262||c<-2.475,m=(!d||l)&&vd(p,u)<(l?.024:.0175),x=!d&&i<.034&&u>.004;if(m||x){r[a]=1;let g=Rr(1,.0028/ka(1e-4,vd(p,u))),z=i<(l?.3:.17)?h[0]+Math.sign(c-h[0])*Rr(i,.016):c;n.setXYZ(a,...e0(z,p*g,u*g))}else{let g=(1-$c(.013,.062,i))*(1-$c(-.08,-.165,u));if(g>0){let z=ka(-Bn.nip,Rr(Bn.nip,p*.16));n.setXYZ(a,...e0(c,p+(z-p)*g,u))}}!d&&i<(_a(c)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let c=a.array,p=[];for(let u=0;u<c.length;u+=3)r[c[u]]&&r[c[u+1]]&&r[c[u+2]]||p.push(c[u],c[u+1],c[u+2]);return new ye(new c.constructor(p),1)}}}var xd=0,gd=1,Jv=2,e5=3;function t5(){let e=pa(),t=Bn.r,n=a=>{let c=a?14:6;jc.forEach(([h,i,d],l)=>{e.id=l;let m=1+.05*Ar(l*5.1),x=za(i),g=Ar(i),z=za(d),S=Ar(d);e.shift=([b,y,E])=>{let f=b*x-E*g,_=b*g+E*x;return e0(h+f,y*z-_*S,y*S+_*z+Ji(h)-Ji(h+f))};let w=Bn.head*m,v=a?[[w,1e-4],[w-6e-4,.004],[w-.0024,.0073],[w-.0054,.0094],[w-.0086,.0098],[w-.0118,.0088],[w-.0142,.007],[w-.0162,.0064],[w-.0184,.0067],[w-.022,.008],[.019,t],[.015,t],[Bn.crotch,t]]:[[w,1e-4],[w-.004,.0088],[w-.01,.0096],[w-.016,.0064],[Bn.crotch,t]];e.net(v.length-1,c,(b,y,E,f)=>{let[_,M]=v[f],k=b*Uc;e.put([M*za(k),M*Ar(k),_],b,_,xd)}),a&&e.net(3,c,(b,y,E,f)=>{let _=b*Uc,M=t+[2e-4,.001,.001,2e-4][f];e.put([M*za(_),M*Ar(_),[.0108,.011,.0182,.0184][f]],b,f/3,Jv)});for(let b of[-1,1]){let y=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],E=(f,_)=>{let M=Bn.crotch+(Bn.foot*m-Bn.crotch)*f,k=t*(1-.1*f)*(f>.9?Math.sqrt(ka(.1,1-((f-.9)/.108)**2)):1),T=.004+.003*$c(.55,1,f),D=Xv(Rr(.94,.003/k)),W=D+(yd-2*D)*_;return[k*za(W),b*(T+k*Ar(W)-.003),M]};e.net(y.length-1,a?10:4,(f,_,M,k)=>e.put(E(y[k],f),.5+b*(.05+.4*f),E(y[k],f)[2],xd)),e.net(y.length-1,1,(f,_,M,k)=>e.put(E(y[k],f),f,E(y[k],f)[2],gd)),a&&e.net(1,10,(f,_)=>{let M=E(1,f),k=E(1,.5);e.put(_?[0,(M[1]+k[1])/2,M[2]-8e-4]:M,f,_,gd)})}}),e.shift=h=>h,e.id=20;let p=a?150:40,u=a?9:4;e.net(p,u,(h,i)=>{let d=Yt.end*(2*i-1),l=h*Uc;e.put(e0(d,Yt.r*za(l),Yt.r*Ar(l)),h,d,e5)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new ye(s.slice(0,o),1),far:new ye(s.slice(o),1)}}var o5=`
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
`;function bd(e){let{geometry:t,near:n,far:o}=t5(),r=new St({side:Ke,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(p,u)=>{s.call(r,p,u),p.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),p.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+o5+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let c=new Ae(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var t0=.5,lr=8;function n5(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/t0)},()=>[]);for(let i=0;i<e.count;i++){let d=e.getY(i);if(d<=r||d>=n)continue;let l=e.getX(i),m=e.getZ(i);Math.hypot(l-o,m-s)<4&&a[Math.floor((d-r)/t0)]?.push(l,m)}let c=[],p=o,u=s,h=1;return a.forEach((i,d)=>{for(let l=0;l<4;l++){let m=[];for(let z=0;z<i.length;z+=2)Math.hypot(i[z]-p,i[z+1]-u)<h*1.45+.08&&m.push(i[z],i[z+1]);if(m.length<16)return;let x=z=>{let S=m.filter((w,v)=>v%2===z).sort((w,v)=>w-v);return(S[Math.floor(S.length*.03)]+S[Math.floor(S.length*.97)])/2};p=x(0),u=x(1);let g=[];for(let z=0;z<m.length;z+=2)g.push(Math.hypot(m[z]-p,m[z+1]-u));h=g.sort((z,S)=>z-S)[g.length>>1]}c.push([p,r+(d+.5)*t0,u,h])}),c}function Sd(e,t,n){let o=n5(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+t0,s[2],s[3]*.8]);let a=[],c=[];return o.forEach(([p,u,h,i],d)=>{for(let l=0;l<lr;l++){let m=l/lr*Math.PI*2;if(a.push(p+i*Math.cos(m),u,h+i*Math.sin(m)),!d)continue;let x=(d-1)*lr+l,g=(d-1)*lr+(l+1)%lr;c.push(x,x+lr,g,g,x+lr,g+lr)}}),Ed("Trunk shade",a,c)}function Md({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:h}of e){let{nx:i,ny:d}=u,l=n.length/3,m=new Set;for(let{id:x,keys:g,blend:z}of h)r.add(x),z>.3&&m.add(g[0]);n.push(...u.rest);for(let x=0;x<d-1;x++)for(let g=0;g<i-1;g++){let z=x*i+g;m.has(z)&&o.push(l+z,l+z+i,l+z+1,l+z+1,l+z+i,l+z+i+1)}}let s=t.length/3,a=[[],[]],c=1/0,p=-1/0;for(let u=0;u<s;u++)c=Math.min(c,t[u*3]),p=Math.max(p,t[u*3]);for(let u=0;u<s;u++){let h=t[u*3];!r.has(u)&&(h-c<.16||p-h<.16)&&a[h-c<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let h=S=>{let w=u.map(v=>t[v*3+S]).sort((v,b)=>v-b);return[w[Math.floor(w.length*.05)],w[Math.floor(w.length*.95)],w[0],w[w.length-1]]},[i,d]=h(0),[,,l,m]=h(1),[x,g]=h(2),z=n.length/3;for(let S of[l,m])n.push(i,S,x,d,S,x,d,S,g,i,S,g);for(let S=0;S<4;S++){let w=(S+1)%4;o.push(z+S,z+S+4,z+w,z+w,z+S+4,z+w+4)}o.push(z+4,z+7,z+5,z+5,z+7,z+6)}return Ed("Laundry shade",n,o)}function Ed(e,t,n){let o=new Ve;o.setAttribute("position",new Ge(t,3)),o.setIndex(n);let r=new Ae(o,new St({colorWrite:!1,depthWrite:!1,side:Ke}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Kc(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var o0=e=>Kc(e)===1&&e.min.z<-3.52&&Math.abs((e.min.x+e.max.x)/2+1.634)<.3,zd=`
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
  float threadFade=1.-smoothstep(pair?.0010:.003,pair?.0030:.008,pixel);
  vec3 cloth=vec3(.946,.842,.686)*fold;
  cloth*=.919+.162*weave+.045*thread*threadFade;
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
`;var tt=e=>{let t=String(+e.toFixed(5));return t.includes(".")?t:t+"."},[,_d,kd,Td,r5]=Kf,[vs,n0]=Xt.up,Ad=`
vec3 openRoom(vec2 at,vec3 d,float px,float away){
  vec3 o=vec3(${tt((_d+kd)/2)}-(at.x-.5)*${tt(kd-_d)},${tt(Td)}+at.y*${tt(r5-Td)},${tt(fs.back-jf)}); d=vec3(-d.x,d.y,max(d.z,.02));
  float near_=${tt(vs)}*d.y-${tt(n0)}*d.z, far_=${tt(vs)}*d.y+${tt(n0)}*d.z, h0=${tt(vs)}*o.y-${tt(n0)}*(o.z-(${tt(Xt.ridge)})), h1=${tt(vs)}*o.y+${tt(n0)}*(o.z-(${tt(Xt.ridge)}));
  float a=near_>.0001?(${tt(Xt.sheet)}-h0)/near_:1e4, b=far_>.0001?(${tt(Xt.sheet)}-h1)/far_:1e4, roof=min(a,b), walls=min((${tt(fs.front)}-o.z)/d.z,abs((d.x<0.?${tt(fs.west)}:${tt(fs.east)})-o.x)/max(abs(d.x),.0001)), foot=d.y<-.0001?(2.80-o.y)/d.y:1e4;
  float t=min(roof,min(walls,foot)); vec3 h=o+d*t, c; float e=px*(1.+t/max(away,.5)), sky=1./(1.+.16*t*t);
  if(roof<=min(walls,foot)){
    float run=a<b?near_:far_, down=t-${tt(Xt.sheet-Xt.foot)}/max(run,.02), c0=(o.x+d.x*down-(${tt(Xt.from)}))/${tt(Xt.bay)}, c1=(h.x-(${tt(Xt.from)}))/${tt(Xt.bay)}, half_=${tt(Xt.wide/2/Xt.bay)}, soft=e/${tt(Xt.bay)}+.004;
    float k=d.x>0.?ceil(c0-half_):floor(c0+half_), under=1.-smoothstep(half_-soft,half_+soft,abs(c0-floor(c0+.5))), side_=d.x>0.?smoothstep(-soft,soft,c1-k+half_):smoothstep(-soft,soft,k+half_-c1);
    float row=abs(h.z-(${tt(Xt.ridge)}))/${tt(Xt.board*vs)}, id=floor(row), seam=min(fract(row),1.-fract(row)), fine=1.-smoothstep(.10,.45,2.*e/${tt(Xt.board)});
    c=vec3(.235,.142,.076)*(.88+.24*wcNoise(vec2(id*7.3,floor(h.x*.6+id*.37))))*(1.-.42*fine*(1.-smoothstep(.02,.07+2.*e,seam)));
    c=mix(c,vec3(.088,.050,.028),side_); c=mix(c,vec3(.125,.074,.041),under); c*=.40+.85*sky;
  } else if(foot<walls) c=vec3(.150,.085,.046)*(.40+.9*sky);
  else c=vec3(.225,.185,.138)*(.42+.6*sky)*(.80+.20*smoothstep(2.8,4.3,h.y));
  return c+vec3(.012,.017,.022)*sky;
}
`;var Rd=`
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
`;var fr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Lr=16,uo={rect:{value:Array.from({length:Lr},()=>new bt(0,0,-1,-1))},no:{value:new Float32Array(Lr)},span:{value:Array.from({length:4},()=>new He(0,0))},kind:{value:new Float32Array(Lr)},n:0},xs=[];function Ld(e,t=!1,n=-3.52,o=1.47){if(uo.n>=Lr)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:uo.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),xs.push(a),xs.sort((c,p)=>c.wall-p.wall||c.no-p.no),xs.forEach((c,p)=>{uo.rect.value[p].fromArray(c.rect),uo.kind.value[p]=c.kind,uo.no.value[p]=c.no}),uo.span.value.forEach((c,p)=>c.set(xs.filter(u=>u.wall<p).length,xs.filter(u=>u.wall<=p).length))}var Dd=`uniform vec4 uHwOpen[${Lr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Lr}], uHwOpenKind[${Lr}];
`,Hd=`{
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

    W*=mix(vec3(.58,.66,.62),vec3(1.),max(smoothstep(-.02,.13+.13*rag,h),smoothstep(.02,.09,fwidth(h))));

    float top=.72+.34*hwNoise(vec2(along*1.25+wallId*3.,2.));
    float splash=(1.-smoothstep(top-.38,top,hg))*(.50+.50*hwNoise(wp*vec2(3.1,4.7)+2.));
    W*=mix(vec3(1.),vec3(.80,.73,.62),splash*mix(.404,.29,quiet));


    float eaveH=4.39, gTop=mix(8.165-.812*abs(q.y-3.52),4.39,meld);
    float underTop=mix(eaveH,gTop,gable)-h;
    float overhang=(1.-smoothstep(0.,mix(1.1,.65,gable*(1.-meld)),underTop));
    W*=mix(vec3(1.),vec3(.42,.45,.56),overhang*sqrt(overhang));

    rain_=.62*(1.-smoothstep(.0,1.35,underTop)); worn_=.8*meld*(1.-smoothstep(.9,2.1,h));


    if(wallId<.5){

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
      if(d.x>.32||d.y>(h>c.y?.46:1.48)) continue;
      float sd=length(max(d,0.))+min(max(d.x,d.y),0.);
      reveal=max(reveal,(1.-smoothstep(.0,.075,sd))*step(0.,sd)*mix(.75,1.,step(c.y,h)));



      vec2 under=vec2(along,h)-c+vec2(.056,.059);
      vec2 surround=abs(under)-e-vec2(.067,.091);
      float falloff=length(max(vec2(0.),surround));
      apron=max(apron,(1.-smoothstep(.0,.142,falloff))*step(0.,sd));
      float outside=sd-mix(.038,.085,uHwOpenKind[i])+.012*(dry-.5);
      lip=max(lip,1.-smoothstep(.001,.022,abs(outside)));
      worn_=max(worn_,1.-smoothstep(.06,.26,sd));
      {
        float no_=uHwOpenNo[i], up_=mod(no_,3.)<1.5?1.:-1., side_o=mod(no_,2.)<.5?1.:-1.; vec2 go=vec2(.50*side_o,.866*up_), o_=vec2(along,h)-c-vec2(e.x*side_o,e.y*up_); float t_=dot(o_,go), wide=max(fwidth(along),.0012);
        float off_=dot(o_,vec2(go.y,-go.x))+.011*sin(t_*27.+no_)+.005*sin(t_*83.+no_*2.3)+.03*sin(t_*7.+no_*1.7);
        float far_=.40+.16*fract(no_*.37), fork_=off_-.42*max(0.,t_-.17-.05*fract(no_*.71));
        crack_=max(crack_,max(1.-smoothstep(.3*wide,1.1*wide,abs(off_)),.7*(1.-smoothstep(.2*wide,.9*wide,abs(fork_)))*step(.17,t_)*(1.-smoothstep(.26,.36,t_)))*step(0.,t_)*(1.-smoothstep(.55*far_,far_,t_))*(1.-.75*smoothstep(.003,.010,wide))*(1.-smoothstep(.012,.022,wide))); }
      if(uHwOpenKind[i]>.5) continue;
      { float down=r.y-.09-h; rain_=max(rain_,step(0.,down)*(1.-smoothstep(.1,1.25,down))*(1.-smoothstep(e.x+.02,e.x+.14,abs(along-c.x)))); }
      if(wallId<.5) continue;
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
}`,Cd=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Wd=`{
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
}`,Bd=`{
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
}`;var gs={sun:{value:null},live:{value:0}},a5="vec3(.765,0.,.644)",Ta=us.front,Pd=.744,Ht=e=>{let t=String(+e.toFixed(4)),n=/\./.test(t)?t:t+".";return e<0?`(${n})`:n},Fd={day:[-.86,-1.42],low:[1.15,-.52]},Xo={rafter:-6.91+(Uo[0].x[0]+Uo[0].x[1])/2,bay:.558,half:.043,under:4.218,out:.25,tiles:4.4,lip:.255},Xc=`

float thrown(vec2 p, vec4 r, float a, float b, vec2 lean){
  if(a>=b) return -1.;
  vec2 u=(p-r.xy)/lean, v=(p-r.zw)/lean, lo=min(u,v), hi=max(u,v); return (min(min(hi.x,hi.y),b)-max(max(lo.x,lo.y),a))*min(abs(lean.x),abs(lean.y)); }

float leafShade(vec2 p, float size, vec2 heart, vec2 r){ vec2 q=p/size, c=floor(q); float in_=-1.;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=c+vec2(float(i),float(j)); float a=hwHash(o+3.7), b=hwHash(o+19.1); vec2 e=((o+.5)*size-heart)/r; if(b>1.45*(1.-dot(e,e))) continue;
    vec2 d=q-o-.5-.7*(vec2(hwHash(o+41.),hwHash(o+67.))-.5); float w=a*6.283, s=sin(w), k=cos(w); d=vec2(d.x*k+d.y*s,d.y*k-d.x*s)/mix(.75,1.15,b); float half_=.34*(1.-d.x*d.x/.52)*(1.+.35*d.x); in_=max(in_,min(half_-abs(d.y),.72-abs(d.x))); }
  return in_*size; }

float lampShade(vec2 p, vec2 lean, float soft){
  vec2 top=vec2(${Ht(Ta.x)},${Ht(Ta.y+.457)}), tip=top+lean*${Ht(Ta.z-Pd)}, q=p-vec2(${Ht(Ta.x)},${Ht(Ta.y)})-lean*${Ht(Ta.z-Pd)}; if(max(abs(q.x-.10*sign(top.x-tip.x)),abs(q.y-.37))>.47) return 0.;
  float x=abs(q.x), y=q.y, w=y<.0?mix(.028,.087,smoothstep(-.052,-.004,y)):y<.237?.074+.123*y:y<.317?mix(.134,.043,pow((y-.237)/.080,.62)):y<.340?.030:mix(.054,.007,clamp((y-.340)/.034,0.,1.));
  float in_=min(w-x,min(y+.052,.376-y)), bars=min(min(w-.012-x,abs(x-.5*w)-.0045),min(min(y-.006,.226-y),abs(y-.165)-.0045));
  float s=smoothstep(-soft,soft,in_)*(1.-.58*smoothstep(-soft,soft,bars)*step(.0,y)*step(y,.237));
  vec2 d=tip-top; float rod=min(length(p-top-d*clamp(dot(p-top,d)/dot(d,d),0.,1.))-.0085,max(abs(p.x-tip.x)-.0050,max(p.y-tip.y,tip.y-.090-p.y))); return max(s,smoothstep(soft,-soft,rod)); }

float castShade(vec2 p, float z, float px, float low){
  vec2 lean=mix(vec2(${Fd.day.map(Ht)}),vec2(${Fd.low.map(Ht)}),low); float down=-lean.y;

  p+=.009*(vec2(hwNoise(p*vec2(2.1,3.3)+3.),hwNoise(p*vec2(3.7,1.9)+17.))-.5)+.004*(vec2(hwNoise(p*vec2(13.,11.)+5.),hwNoise(p*vec2(9.,17.)+31.))-.5);
  p+=lean*z; float past=z+.004+.026*smoothstep(.0,.02,z);
  float in_=past>${Ht(Xo.lip)}?-1.:p.y-(${Ht(Xo.tiles)}-${Ht(Xo.lip)}*down)+.020*abs(sin((p.x-lean.x*${Ht(Xo.lip)})*14.6));
  float t=(${Ht(Xo.under)}-p.y)/down; if(t>past&&t<${Ht(Xo.out)}+.02){ float x=(p.x-lean.x*t-${Ht(Xo.rafter)})/${Ht(Xo.bay)}; in_=max(in_,min(${Ht(Xo.half)}-abs(fract(x+.5)-.5)*${Ht(Xo.bay)},(${Ht(Xo.out)}-t)*down)); }
  vec2 own=uHwOpenSpan[0], here=p-lean*z;
  for(int i=int(own.x+.5);i<int(own.y+.5);i++){ vec4 r=uHwOpen[i]; float door=uHwOpenKind[i]; vec2 off=abs(here-.5*(r.xy+r.zw))-.5*(r.zw-r.xy); if(max(off.x,off.y)>.75) continue;
    float jamb=mix(.041,.098,door);
    if(max(off.x,off.y)<.0&&z<.05){ vec2 out_=p-lean*.055; in_=max(in_,max(max(r.x-out_.x,out_.x-r.z),out_.y-r.w)); }
    else in_=max(in_,thrown(p,r+vec4(-jamb,-.045,jamb,.06),past,.055,lean));
    in_=max(in_,thrown(p,r+vec4(vec2(-jamb-.057,0.),jamb+.057,.122)+vec4(0.,r.w-r.y+mix(.080,.076,door),0.,0.),past,mix(.112,.162,door),lean));

    if(door<.5&&r.y<1.2){ vec2 c=vec2(.5*(r.x+r.z),r.y), q=p-c;
      in_=max(in_,thrown(q,vec4(-.505,-.260,.505,-.050),past,.316,lean));
      in_=max(in_,thrown(vec2(abs(q.x-lean.x*.10)-.322,q.y),vec4(-.022,-.375,.022,-.25),past,.16,vec2(.02,lean.y)));
      vec2 heart=lean*.20+vec2(0.,.020), h=(q-heart)/vec2(.66,.27); float heap=1.-dot(h,h); if(heap>-.3&&past<.2) in_=max(in_,max(leafShade(q,.075,heart,vec2(.66,.27)),.10*(heap-.45))); }
  }
  float soft=max(.0022,.62*px); return max(smoothstep(-soft,soft,in_),z<.02?lampShade(p,lean,soft):0.)*(1.-smoothstep(.014,.040,px));
}

vec3 castTone(float c, float h){ return mix(vec3(1.),mix(vec3(.375,.355,.485),vec3(.315,.335,.565),smoothstep(.4,3.9,h)),c); }
`;function Aa(e,t=.744,n="1."){let o=e.onBeforeCompile,r=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(s,a)=>{o.call(e,s,a),Object.assign(s.uniforms,{uCastSun:gs.sun,uCastLive:gs.live,uCastLow:Ci,uCastNone:Wi,...s.uniforms.uHwOpen?{}:{uHwOpen:uo.rect,uHwOpenSpan:uo.span,uHwOpenKind:uo.kind}}),s.vertexShader=`varying vec3 vCastAt;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCastAt=position;`),s.fragmentShader=`varying vec3 vCastAt; uniform vec3 uCastSun; uniform float uCastLive, uCastLow, uCastNone; uniform vec4 uHwOpen[16]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenKind[16];
`+(/float hwNoise/.test(s.fragmentShader)?"":fr)+Xc+s.fragmentShader.replace("#include <opaque_fragment>",`
      { vec3 way_=normalize(cross(dFdx(vCastAt),dFdy(vCastAt))); if(vCastAt.z>${Ht(t)}-.30&&abs(way_.z)>.35){ float px_=max(length(dFdx(vCastAt)),length(dFdy(vCastAt))), sun_=smoothstep(.10,.62,dot(${a5},normalize(mix(vec3(.840,.242,.485),uCastSun,uCastLive))))*(1.-uCastNone)*${n};
        if(sun_>.02) outgoingLight*=castTone(castShade(vCastAt.xy,vCastAt.z-${Ht(t)},px_,uCastLow)*sun_,vCastAt.y); } }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>r()+"-cast",e}var ys={tile:{value:null},on:{value:0}},s5=`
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
`,i5=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function Nd(e,t){let n=sr(e,s5,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=sr(e,i5,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),ys.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),ys.on.value=1}var Od=`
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
`;var ws={tile:{value:null},on:{value:0}},c5=`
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
`,l5=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Id(e,t){let n=sr(e,c5,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=sr(e,l5,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ws.tile.value=r.paint().texture,o.dispose(),ws.on.value=1}function qd(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,c=0;for(;c<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let p=s>>>28,u=c+16<r?c+16:r;for(s<<=4,a-=4;c<u;c++){let h=0,i;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(i=Math.clz32(~s))>=a;)for(h+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(h+=i,s=s<<i<<1,a-=i+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=p?h<<p|s>>>32-p:h;s<<=p,a-=p;let l=c%t;o[c]=(d&1?-(d+1>>1):d>>1)+(c<t?l?o[c-1]:0:l?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function Gd(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=qd(o,n.island.N),s=qd(o,n.ground.N,n.island.bytes),a=({N:c,x0:p,z0:u,cw:h,ch:i},d)=>{let l=new Float32Array(r.length);for(let m=0;m<l.length;m++)l[m]=(r[m]+(d?d[m]:0))/n.scale;return{N:c,x0:p,z0:u,cw:h,ch:i,h:l}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function Vd(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!f5(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function f5(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Ud=`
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
`;var Pn=.02,Ra=9.8,$d=new j(.84,.24,.485).normalize(),u5=`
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
  }`,d5=`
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
  }`,jd=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,m5=`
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
  }`,p5=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${jd}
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
  }`,h5=`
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
  }`,v5=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,x5=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,g5=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,y5=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${jd}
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
  }`;function Kd({scene:e,camera:t,rand:n=Math.random}){let o=(N,P)=>N+(P-N)*n(),r=0,s=[0,1,2].map(()=>{let N={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:$d},uSea:{value:Pn},uWet:{value:1}},P=new Ae(new Ve,new mt({uniforms:N,vertexShader:u5,fragmentShader:d5,side:Ke,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:N,leap:null}}),a=s[0].mesh,c=!1;function p(N){for(let P of s)P.mesh.geometry=N;c=!0}let u=new Hf(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let N={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:$d},uC:{value:new j}},P=new Ae(u,new mt({uniforms:N,vertexShader:m5,fragmentShader:p5,transparent:!0,depthWrite:!1,side:Ke,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:N,t0:-1e9,life:1}}),i=new Li(.5,40).rotateX(-Math.PI/2),d=Array.from({length:6},()=>{let N={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},P=new Ae(i,new mt({uniforms:N,vertexShader:g5,fragmentShader:y5,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,P.renderOrder=-1,e.add(P),{mesh:P,u:N,t0:-1e9,life:1,r:.5}}),l=new Go(1,1),m={value:1},x=Array.from({length:8},()=>{let N={uAge:{value:0},uOpacity:{value:.2},uDay:m},P=new Ae(l,new mt({uniforms:N,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:x5,transparent:!0,depthWrite:!1,fog:!1}));return P.visible=!1,P.frustumCulled=!1,e.add(P),{mesh:P,u:N,t0:-1e9,life:1.3,p:new j,size:.4}}),g=160,z=new Ve,S=new Float32Array(g*12),w=[];for(let N=0;N<g;N++){S.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],N*12);let P=N*4;w.push(P,P+1,P+2,P,P+2,P+3)}z.setAttribute("position",new ye(S,3)),z.setIndex(w),z.userData.dynamic=!0;let v=new ye(new Float32Array(g*12),3),b=new ye(new Float32Array(g*12),3),y=new ye(new Float32Array(g*4).fill(-1e9),1),E=new ye(new Float32Array(g*4),1);z.setAttribute("aP0",v),z.setAttribute("aV0",b),z.setAttribute("aT0",y),z.setAttribute("aSize",E);let f={uT:{value:0},uPx:{value:.001},uSea:{value:Pn}},_=new Ae(z,new mt({uniforms:f,vertexShader:h5,fragmentShader:v5,transparent:!0,depthWrite:!1,side:Ke,fog:!1}));_.frustumCulled=!1,_.visible=!1,e.add(_);let M=0,k=-1;function T(N,P,O,Q=r){let se=M;M=(M+1)%g;for(let fe=se*4;fe<se*4+4;fe++)v.setXYZ(fe,N.x,N.y,N.z),b.setXYZ(fe,P.x,P.y,P.z),y.setX(fe,Q),E.setX(fe,O);v.needsUpdate=b.needsUpdate=y.needsUpdate=E.needsUpdate=!0,k=Math.max(k,Q+1.7)}let D=null,W=0,H=[-1e9,-1e9,-1e9,-1e9];function C(N){D=N}let L=N=>N.reduce((P,O)=>r-O.t0>O.life?O:r-P.t0>r-O.t0?P:O,N[0]),A=new j,R=new j;function B(N,P,O,Q,se=0){let fe=O?1+.6*se:.45,he=O?.8:.4,X=L(h);X.t0=r,X.life=he,X.mesh.position.set(N,Pn-.01,P),X.mesh.visible=!0,X.u.uR0.value=O?.08:.04,X.u.uR1.value=O?.15*fe:.08,X.u.uH.value=O?o(.4,.52)*fe:o(.22,.3),X.u.uSeed.value=n(),X.u.uC.value.set(N,Pn,P);let ce=L(d);ce.t0=r,ce.life=O?3.2:2,ce.r=O?.55*fe:.3,ce.mesh.position.set(N,Pn+.004,P),ce.mesh.visible=!0,ce.u.uSeed.value=n(),ce.u.uC.value.set(N,Pn,P);let le=Math.round(O?o(22,34)*Math.min(fe,1.4):o(8,12)),xe=X.u.uR1.value;for(let ve=0;ve<le;ve++){let ze=o(0,Math.PI*2),_e=o(55,80)*Math.PI/180,Se=O?o(1.5,3):o(1.1,2.2);A.set(N+Math.cos(ze)*xe*.8,Pn+o(.02,.12),P+Math.sin(ze)*xe*.8),R.set(Math.cos(ze)*Math.cos(_e)*Se+Q.x*.15,Math.sin(_e)*Se,Math.sin(ze)*Math.cos(_e)*Se+Q.z*.15),T(A,R,o(.015,.03),r+(O?.06:0)+o(0,.05))}if(O)for(let ve=0;ve<3;ve++){let ze=L(x);ze.t0=r+.05*ve,ze.life=o(1,1.5),ze.size=o(.35,.6)*fe,ze.p.set(N+o(-.15,.15),Pn+o(.1,.25),P+o(-.15,.15)),ze.u.uOpacity.value=o(.05,.1)}if(D){let ve=W;W=(W+1)%4,D[ve].set(N,P,0,O?1:.6),H[ve]=r}}let F=new Kt,G=new Kt,U=new Re,K=new j(0,1,0),Z=new j(0,0,1),J=new j,oe=new j,ae=new j;function ne(N,P,O=o(0,Math.PI*2)){let Q=c&&s.find(De=>!De.leap);if(!Q)return!1;let se=o(.5,.66),fe=o(.4,.75),he=.55*se,X=fe+he,ce=Math.sqrt(2*X/Ra),le=2*ce,xe=Ra*ce,ve=o(1.7,2.6),ze=ve/le,_e=(xe-Math.sqrt(xe*xe-2*Ra*he))/Ra,Se=n()<.55?o(.6,1):o(0,.3);return Q.leap={t0:r,L:se,dur:le,vy:xe,vh:ze,dir:new j(Math.cos(O),0,Math.sin(O)),x0:N,z0:P,depth:he,tOut:_e,tIn:le-_e,roll:(n()<.5?-1:1)*(.15+.75*Se),slap:Se,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},Q.mesh.scale.setScalar(se),Q.mesh.visible=!0,!0}let $=[];function Y(N){if(!c)return!1;let P=r,O=o(0,Math.PI*2),Q=null;for(let se of N){let fe=se===Q;Q=se,fe||(O=o(0,Math.PI*2)),$.push({at:P,x:se.x+(fe?o(-1.6,1.6):0),z:se.z+(fe?o(-1.6,1.6):0),a:O+o(-.5,.5)}),P+=fe?o(.25,1.1):o(.4,2.2)}return!0}function re(N,P,O){return O.set(N.x0+N.dir.x*N.vh*P,Pn-N.depth+N.vy*P-.5*Ra*P*P,N.z0+N.dir.z*N.vh*P)}function te(N,P){let O=N.leap,Q=r-O.t0,se=N.u;if(Q>O.dur+.25){N.leap=null,N.mesh.visible=!1;return}re(O,Q,N.mesh.position);let fe=Math.max(0,Q-.05);oe.set(O.dir.x*O.vh,O.vy-Ra*fe,O.dir.z*O.vh),U.lookAt(oe,J,K),F.setFromRotationMatrix(U);let he=Math.min(1,Math.max(0,(Q-O.tOut)/Math.max(O.tIn-O.tOut,.01)));F.multiply(G.setFromAxisAngle(Z,O.roll*(he*he*(3-2*he)))),N.mesh.quaternion.copy(F);let X=Q-O.tOut,ce=Q<O.tOut?1:Math.exp(-Math.max(0,X)/.12);O.phase+=P*(Q<O.tOut?8:5)*6.2832,se.uPhase.value=O.phase,se.uAmp.value=.1*ce+.012,se.uFlex.value=O.kick*.5*(.15*ee(.55,.95,he)-.1*Math.exp(-Math.max(0,X)/.1)*(Q>O.tOut?1:0)),X>0&&X<.22&&n()<Math.min(1,P*50)&&(N.mesh.localToWorld(ae.set(0,0,-.42)),T(ae,oe.clone().multiplyScalar(.5).add(R.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),O.crossed===0&&Q>=O.tOut&&(O.crossed=1,re(O,O.tOut,A),B(A.x,A.z,!1,oe)),O.crossed===1&&Q>=O.tIn&&(O.crossed=2,re(O,O.tIn,A),B(A.x,A.z,!0,oe,O.slap))}function ee(N,P,O){let Q=Math.min(1,Math.max(0,(O-N)/(P-N)));return Q*Q*(3-2*Q)}function q(N){r+=N;for(let P=$.length-1;P>=0;P--)if(r>=$[P].at){let O=$.splice(P,1)[0];ne(O.x,O.z,O.a)}for(let P of s)P.leap&&te(P,N);for(let P of h){let O=(r-P.t0)/P.life;P.mesh.visible=O>=0&&O<=1,P.mesh.visible&&(P.u.uAge.value=O)}for(let P of d){let O=(r-P.t0)/P.life;P.mesh.visible=O>=0&&O<=1,P.mesh.visible&&(P.u.uAge.value=O,P.mesh.scale.setScalar(2*P.r*(.45+.55*(1-Math.pow(1-Math.min(1,O*3),2)))))}for(let P of x){let O=(r-P.t0)/P.life;P.mesh.visible=O>=0&&O<=1,P.mesh.visible&&(P.u.uAge.value=O,P.mesh.position.copy(P.p).y+=.12*O*P.life,P.mesh.quaternion.copy(t.quaternion),P.mesh.scale.setScalar(P.size*(.7+.6*O)))}if(_.visible=r<k,f.uT.value=r,_.visible&&(f.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let P=0;P<4;P++){let O=r-H[P];O>4.5?D[P].w=0:D[P].z=O}}return{fish:a,fishes:s.map(N=>N.mesh),setBody:p,setRipples:C,setDay(N){m.value=N},start:ne,school:Y,update:q,splash:B,parts:{crowns:h,foams:d,mists:x,drops:_},get active(){return $.length>0||s.some(N=>N.leap)},get ready(){return c}}}var{sin:La,cos:bs,PI:Da,min:Dr,max:Hr,hypot:w5,abs:Zd}=Math,Yc=2*Da,b5=(e,t,n)=>e+(t-e)*n,S5=.4,M5=.02,E5=1.15,z5=new Re;var ao=6,Ha=7,Xd=[.9,1.02,1.08,1.04,.92,.66],_5=.088,Yd={full:[0,3,1,4,0,2,5,ao,ao,ao,ao,ao,Ha,Ha],light:[0,3,1,4,2,ao,ao,ao,Ha,Ha]},k5=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],T5=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],A5=(e,t)=>{let n=e.length-1,o=Dr(n-1e-6,Hr(0,t*n)),r=Math.floor(o),s=o-r,a=c=>e[Hr(0,Dr(n,c))];return[0,1].map(c=>{let p=a(r-1)[c],u=a(r)[c],h=a(r+1)[c],i=a(r+2)[c];return .5*(2*u+(h-p)*s+(2*p-5*u+4*h-i)*s*s+(3*u-p-3*h+i)*s*s*s)})};function R5(e,t,n){let o=A5(t?T5:k5,n),r=(c,p)=>Hr(0,1-Zd(n-c)/p),s=Hr(0,Dr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*bs(n*Yc*11)+(e===2?0:.1*r(.5,.06)):.016*bs(n*Yc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function L5(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,c,p,u,h)=>(a.pos.push(...c),a.nor.push(...p),a.part.push(...u),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,c)=>{let p=c*7%10/10,u=(i,d)=>i.forEach(([l,m,x,g,z],S)=>{let w=i[Hr(0,S-1)],v=i[Dr(i.length-1,S+1)],b=-(v[1]-w[1])/(Zd(v[0]-w[0])+1e-6);for(let y=0;y<d;y++){let E=y/d*Yc,f=w5(1,b),_=o(t,[m*bs(E),g+x*La(E),l],[bs(E)/f,La(E)/f,b/f],[c,0,p,a],z);if(S){let M=_-d,k=_-y+(y+1)%d;t.index.push(M,k-d,_,k-d,k,_)}}}),h=(i,d,l)=>i.forEach((m,x)=>{let g=o(t,[m[0]-d,m[1],m[2]],[0,1,0],[c,0,p,a],l);o(t,[m[0]+d,m[1]+d,m[2]],[0,1,0],[c,0,p,a],l),x&&t.index.push(g-2,g-1,g,g-1,g+1,g)});if(a<6){let i=_5*Xd[a],d=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],l=d.map(x=>x*.42),m=Xd[a];u([[-.03,3e-4,3e-4,0,l],[-.0285,.0026,.0024,0,l],[-.024,.0033,.003,0,l],[-.0205,.0024,.0024,0,l],[-.016,.0044,.0044,4e-4,d],[-.008,.0054,.0052,6e-4,d],[-.001,.004,.004,0,d],[.004,.0032,.0031,0,l],[.014,.0036,.0034,-4e-4,l],[.026,.0026,.0025,-.0012,l],[.035,4e-4,4e-4,-.002,l]].map(([x,g,z,S,w])=>[x*m,g*m,z*m,S*m,w]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(g=>g.map(z=>z*m)),42e-5*m,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(g=>g.map(z=>z*m)),.0011*m,[.16,.1,.05]);for(let g of[-.016,-.009,-.003])h([[x*.003,-.003,g],[x*.009,-.004,g-.003],[x*.012,-.013,g-.001]].map(z=>z.map(S=>S*m)),4e-4*m,[.08,.06,.045])}for(let x of[-1,1])for(let g of[1,0]){let S=[.34,.72,1],w=g?5e-4:-.0085,v=o(t,[x*.0028*m,.0016,w*m],[0,1,0],[c,x*(1+g),0,a],[0,0,0]),b=S.map(y=>Array.from({length:27},(E,f)=>{let[_,M]=R5(a,g,f/26).map(T=>T*y),k=.055*La(Dr(1,_)*Da)+(g?0:.01);return o(t,[x*(.0028*m+_*i),.0016+k*i,w*m-M*i],[-x*.16*bs(Dr(1,_)*Da),1,0],[c,x*(1+g),y,a],[_,M,f/26])}));for(let y=0;y<26;y++){t.index.push(v,b[0][y],b[0][y+1]);for(let E of[0,1])t.index.push(b[E][y],b[E+1][y],b[E][y+1],b[E][y+1],b[E+1][y],b[E+1][y+1])}}}else if(a===ao){let i=[.016,.014,.013],d=[.62,.37,.03],l=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,d],[-.0085,.0068,.0066,8e-4,d],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,d],[.004,.008,.0076,2e-4,d],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,l],[.0168,.0052,.005,-.0024,l],[.019,4e-4,4e-4,-.0032,l]],10);for(let m of[-1,1]){h([[m*.0012,.0016,-.0168],[m*.0036,.0052,-.0205],[m*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,g)=>h([[m*.0045,-.004,x],[m*.0085,-.0075,x+.001+.002*g],[m*.0075,-.0125,x+.003+.003*g]],g===2?.0013:7e-4,g===2?[.42,.22,.02]:i));for(let x of[0,1])r(c,m,x,x?.0125:.0185,x?.0052:.0068,[m*.0052,.0062,x?-.001:-.004],a,.28)}}else{let i=[.1,.3,.06],d=[.02,.2,.52],l=[.012,.022,.03],m=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,m],[-.032,.0048,.0036,0,m],[-.0285,.0062,.0046,0,m],[-.025,.005,.004,0,m],[-.0238,.0022,.0022,0,l],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,l]];for(let g=0;g<=18;g++){let z=g/18;x.push([z*.078,b5(.0032,.0021,z**.6)*(1+.22*Hr(0,z-.8)*5),.0024,-.0016*La(z*Da*.9)-.004*z*z,g%2?d:g%4?[.016,.11,.3]:l])}x.push([.08,3e-4,3e-4,-.004,l]),u(x,8);for(let g of[-1,1]){h([[g*.001,-.004,.078],[g*.0026,-.0042,.0865]],9e-4,l);for(let z of[0,1])r(c,g,z,.064,z?.0185:.015,[g*.003,.0062,z?-.005:-.015],a,z?-.1:.1)}}});function r(a,c,p,u,h,i,d,l){let m=d===ao?7:12,x=-1;for(let g=0;g<=m;g++){let z=g/m,S=h*(d===ao?La(Da*(.08+.88*z))**.7:Dr(1,.22+3.2*z)**.7*(1-Hr(0,(z-.72)/.28)**2.2)**.5*(p?1-.25*z:.78+.22*z)),w=-l*u*z,v=[.38,-.62].map(b=>o(n,[i[0]+c*z*u,i[1]+.04*u*La(z*Da),i[2]+w-b*S],[0,1,0],[a,c*(1+p),z,d],[z*u,b*S,b>0?0:1]));x>=0&&n.index.push(x,x+1,v[0],x+1,v[1],v[0]),x=v[0]}}let s=a=>{let c=new Ve;for(let[p,u,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])c.setAttribute(p,new Ge(h,u));return c.setIndex(a.index),c.boundingSphere=new Eo(new j,1e4),c};return{solid:s(t),clear:s(n)}}var D5=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Qd=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,H5=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,C5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Qd}
${H5}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),W5=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Qd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Jd({scene:e,phone:t=!1}){let n=t?Yd.light:Yd.full,o=n.length,r=Array.from({length:o},()=>new bt),s=Array.from({length:o},()=>new bt),a={value:0},c={value:1},{solid:p,clear:u}=L5(n),h={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:c},i=(b,y,E)=>{let f=new Ae(b,new mt({uniforms:h,vertexShader:D5(o),fragmentShader:y,side:Ke,fog:!1,...E}));return f.frustumCulled=!1,f.visible=!1,f.matrixAutoUpdate=!1,e.add(f),f},d=i(p,C5,{}),l=i(u,W5,{transparent:!0,depthWrite:!1});d.name="insects",l.name="insect_wings",l.renderOrder=3;let m=b=>n.flatMap((y,E)=>(b==="butterfly"?y<6:y===b)?[E]:[]);function x(b,y,E,f,_,M,k,T,D=1){r[b].set(y,E,f,_),s[b].set(M,k,T,D)}let g=new Re,z=new eo,S=new Eo,w=b=>(S.radius=S5,S.center.set(b.x,b.y,b.z),z.intersectsSphere(S)?!0:(S.center.y=2*M5-b.y,z.intersectsSphere(S)));function v(b){let y=!1,E=!1;if(c.value>0){b.updateWorldMatrix(!0,!1);let f=g.copy(b.projectionMatrix).elements;for(let _ of[0,5,8,9])f[_]/=E5;z.setFromProjectionMatrix(g.multiply(z5.copy(b.matrixWorld).invert()));for(let _=0;_<o&&!(y&&E);_++)s[_].w>0&&!(y&&n[_]<ao)&&w(r[_])&&(y=!0,E||=n[_]>=ao)}d.visible=y,l.visible=E}return{mesh:d,wings:l,roll:n,of:m,pose:x,at:r,how:s,clock:a,all:c,held:!1,away:b=>{s[b].w=0},look:v,show(){let b=c.value>0;d.visible=b&&s.some(y=>y.w>0),l.visible=b&&n.some((y,E)=>y>=ao&&s[E].w>0)}}}var{sin:_o,cos:ur,PI:Qc,min:B5,max:P5,abs:Jc,hypot:em,sqrt:om}=Math,Ca=2*Qc,F5=(e,t,n)=>e+(t-e)*n,r0=[36,52],vn=.02,el=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],N5=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],O5=(e,t)=>{let n=e-pt.centre[0],o=t-pt.centre[1];return Jc(n*pt.axis[0]+o*pt.axis[1])<5.5&&Jc(o*pt.axis[0]-n*pt.axis[1])<2.4},tm=[-.72,-.17];function nm(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of el){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let c=n()*Ca,p=r.r*om(n()),u=r.at[0]+ur(c)*p*1.25,h=r.at[1]+_o(c)*p,i=n()*Ca,d=n(),l=e(u,h);if(l==null||l<tm[0]||l>tm[1]||N5.some(([x,g,z])=>em(u-x,h-g)<z)||O5(u,h))continue;let m=.085+.085*d**1.3;s.some(x=>em(x[0]-u,x[2]-h)<.98*(x[3]+m))||s.push([u,l,h,m,i,d])}o.push(...s)}return{pads:o}}function rm(e,{level:t,time:n},o=!1){let r=nm(e).pads,s=[],a=[],c=[],p=[],u=o?16:22,h=(x,g,z)=>(s.push(...x),a.push(g[0],g[1]),c.push(...z),s.length/3-1);for(let[x,,g,z,S,w]of r){let v=w>.82?.02:.004,b=[0,.5,.86,1],y=s.length/3;b.forEach((E,f)=>{for(let _=0;_<=u;_++){let M=S+.2+(Ca-.4)*_/u,k=1+.03*_o(M*5+w*30)+.02*_o(M*9),T=z*E*(f?k:0),D=f?1:0;h([x+ur(M)*T*D,vn+.007+v*E**4*(1+.5*_o(M*3+w*9))+.0025*E*E*_o(M*4+w*20),g+_o(M)*T*D],[x,g],[w*.9,(M-S)/Ca,E])}});for(let E=0;E<b.length-1;E++)for(let f=0;f<u;f++){let _=y+E*(u+1)+f;E&&p.push(_,_+1,_+u+1),p.push(_+1,_+u+2,_+u+1)}}let i=r.filter((x,g)=>g%4===1&&x[5]<.8);i.forEach(([x,,g,z,S,w],v)=>{let b=S+3,y=x+ur(b)*z*1.05,E=g+_o(b)*z*1.05,f=.07+.02*(w*7.3%1),_=v%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,T,D,W,H],C)=>{for(let L=0;L<k;L++){let A=S+(L+C*.37)/k*Ca,R=f*T,B=F5(1.35,D,_),F=ur(A),G=_o(A),U=s.length/3;for(let K=0;K<=3;K++)for(let Z=-1;Z<=1;Z++){let J=K/3,oe=W/.024*.3*f*_o(Qc*B5(1,.12+J*.8))**.8*(K===3?.1:1)*Z,ae=R*_o(B)*J+R*.22*J*J-R*.16*(1-Jc(Z))*_o(Qc*J);h([y+F*(R*ur(B)*J+.006)-G*oe,vn+.012+.004*C+ae,E+G*(R*ur(B)*J+.006)+F*oe],[x,g],[H+w*.9,Z,J])}for(let K=0;K<3;K++)for(let Z=0;Z<2;Z++){let J=U+K*3+Z;p.push(J,J+1,J+3,J+1,J+4,J+3)}}}),_===1)for(let k=0;k<14;k++){let T=k*2.4,D=.004+.016*om(k/14),W=ur(T),H=_o(T),C=vn+.03+.014*(1-k/20),L=s.length/3;h([y+W*D*.5-H*.002,vn+.018,E+H*D*.5+W*.002],[x,g],[3,0,0]),h([y+W*D*.5+H*.002,vn+.018,E+H*D*.5-W*.002],[x,g],[3,0,0]),h([y+W*D*1.3,C,E+H*D*1.3],[x,g],[3,0,1]),p.push(L,L+1,L+2)}});let d=new Ve;d.setAttribute("position",new Ge(s,3)),d.setAttribute("floats",new Ge(a,2)),d.setAttribute("made",new Ge(c,3)),d.setIndex(p),d.computeVertexNormals();{let x=d.attributes.normal;for(let g=0;g<x.count;g++)x.getY(g)<0&&x.setXYZ(g,-x.getX(g),-x.getY(g),-x.getZ(g))}let l=new St({side:Ke});l.name="water_lilies",l.customProgramCacheKey=()=>"water-lilies",l.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${vn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(vn-.05).toFixed(3)}, floats.y), smoothstep(${r0[0].toFixed(1)}, ${r0[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",I5)};let m=new Ae(d,l);return m.name="water_lilies",m.userData.pads=r.length,m.userData.flowers=i.length,d.computeBoundingSphere(),m}var Zc={toward:[-.866,-.5],run:1.02};function am(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[h,,i,d,l]of nm(e).pads){let m=P5(.03,vn-e(h,i)),x=m*Zc.run;for(let[g,z,S,w,v,b]of[[-.012,-.008,1.02,1.2,0,.34],[Zc.toward[0]*x,Zc.toward[1]*x,.84,1.1+.35*m,m/1.33,.52*Math.exp(-m*.9)]]){let y=r.length/3,E=h+g,f=i+z,_=(M,k,T)=>{r.push(E+ur(k)*d*M,vn+.0035,f+_o(k)*d*M),s.push(v,T)};_(0,0,b);for(let[M,k]of[[S*.82,b],[S*w,0]])for(let T=0;T<o;T++)_(M,l+T/o*Ca,k);for(let M=0;M<o;M++){let k=y+1+M,T=y+1+(M+1)%o;a.push(y,T,k,k,T,k+o,T,T+o,k+o)}}}let c=new Ve;c.setAttribute("position",new Ge(r,3)),c.setAttribute("shade",new Ge(s,2)),c.setIndex(a),c.computeBoundingSphere();let p=new mt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ke,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${vn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(r0[0]*.7).toFixed(1)}, ${r0[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ae(c,p);return u.name="lily_shade",u.renderOrder=2,u}var I5=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Ss=.02,tl=new j(14,0,0),Wa={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function sm(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Ba=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function q5(e,t={},{side:n=Ke,blending:o=df}={}){return new mt({uniforms:{uColor:{value:new qe},uColor2:{value:new qe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function im({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let c=sm(a),p=(I,V)=>I+(V-I)*c(),u=0,h=new j,i=new j;function d(I,V,ie=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let de=Math.atan2(h.x,h.z)+(c()-.5)*ie,me=p(I,V);return new j(t.position.x+Math.sin(de)*me,0,t.position.z+Math.cos(de)*me)}let l=Jd({scene:e,phone:r}),m=l.of("butterfly").map(I=>({id:I,ph:c()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],g={x0:-14,x1:38,z0:-20,z1:18},z=()=>!1;function S(I,V,ie){for(let de=0;de<30;de++){let me=I?new j(I.x+p(-ie,ie),0,I.z+p(-ie,ie)):new j(p(g.x0,g.x1),0,p(g.z0,g.z1));if(!(I&&Math.hypot(me.x-I.x,me.z-I.z)<V)&&n(me.x,me.z)>.25&&!z(me.x,me.z))return me}return null}let w=!1,v=!1,b=p(15,35);function y(I){let V=m[0],ie=I?new j(I.x,0,I.z):S(d(5,8,.3),0,1.5);return ie?(V.pos.set(ie.x,n(ie.x,ie.z)+V.h,ie.z),V.goal=S(ie,1,3),v=!0,!0):!1}let E=(I,V)=>(I[0]-V[0])**2+(I[1]-V[1])**2+(I[2]-V[2])**2;function f(I,V){let ie=x.filter(de=>de[3]>1&&!m.some(me=>me!==I&&me.perch&&E(me.perch,de)<.06));return ie.length?(I.perch=V||ie[Math.floor(c()*ie.length)],I.sat=0,I.stay=p(9,26),!0):!1}function _(I,V,ie,de){let me=I.perch,Te=i.set(me[0]-I.pos.x,0,me[2]-I.pos.z),Le=Te.length(),wt=me[1]+.012;if(I.sat){I.sat+=V,I.pos.lerp(i.set(me[0],wt,me[2]),Math.min(1,V*5));let vt=.16+1.3*Ba(-.1,.75,Math.sin(ie*.55)+.35*Math.sin(ie*1.9));I.open+=(vt-I.open)*Math.min(1,V*3.2),(I.sat>I.stay||t.position.distanceToSquared(I.pos)<.12)&&(I.perch=null,I.rest=0,I.goal=S(I.pos,2,6)||S()||I.goal,I.vel.set(0,0,.6))}else{let vt=Math.min(1.1,.25+Le*.9),ln=Math.atan2(Te.z,Te.x)+Math.min(1,Le)*(.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3));I.vel.lerp(i.set(Math.cos(ln)*vt,0,Math.sin(ln)*vt),Math.min(1,V*4)),Le<.25?(I.pos.x+=(me[0]-I.pos.x)*Math.min(1,V*3.5),I.pos.z+=(me[2]-I.pos.z)*Math.min(1,V*3.5)):I.pos.addScaledVector(I.vel,V);let Tt=wt+Math.min(.7,Le*.6)+.06*Math.sin(ie*3.1)*Math.min(1,Le);I.pos.y+=(Tt-I.pos.y)*Math.min(1,V*3),I.vel.lengthSq()>1e-4&&Le>.12&&(I.yaw=Math.atan2(-I.vel.x,-I.vel.z)),I.open=.22+1.02*(.5+.5*Math.sin(ie*24)),Le<.02&&Math.abs(wt-I.pos.y)<.02&&(I.sat=.001)}l.pose(I.id,I.pos.x,I.pos.y,I.pos.z,I.yaw,.03*Math.sin(ie*1.3),I.sat?.22:.1,I.open,de)}let M=l.of(ao).map(I=>({id:I,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function k(I){let V=I.to||x[Math.floor(c()*x.length)],ie=null;for(let de=0;de<14;de++){let me=x[Math.floor(c()*x.length)],Te=E(me,V);Te>.004&&!M.some(Le=>Le.to===me)&&(!ie||Te<E(ie,V)&&c()<.85)&&(ie=me)}I.from=V,I.to=ie||V,I.t0=u,I.fly=.7+Math.sqrt(E(I.from,I.to))/.85,I.hold=p(1.2,5)}function T(){if(!x.length||o&&!D){M.forEach(I=>l.away(I.id));return}for(let I of M){(!I.to||u-I.t0>I.fly+I.hold)&&k(I);let V=Math.min(1,(u-I.t0)/I.fly),ie=Ba(0,1,V),de=Math.sin(V*Math.PI),me=u*1.7+I.ph,Te=[0,1,2].map(vt=>I.to[vt]-I.from[vt]),Le=V>=1,wt=Le?.9*Math.sin(me*.8):0;if(V<.85&&Te[0]*Te[0]+Te[2]*Te[2]>1e-4){let vt=Math.atan2(-Te[0],-Te[2]);I.yaw+=Math.atan2(Math.sin(vt-I.yaw),Math.cos(vt-I.yaw))*.12}l.pose(I.id,I.from[0]+Te[0]*ie+.05*de*Math.sin(me*3.1),I.from[1]+Te[1]*ie+.012+de*(.07+.05*Math.sin(me*2.3)),I.from[2]+Te[2]*ie+.05*de*Math.cos(me*2.7),I.yaw+wt,.1*de*Math.sin(me*3.1),Le?.35+.08*Math.sin(me*4):-.12,Le?0:1)}}let D=!1;function W(I){if(w||(w=!0,m.forEach(V=>{let ie=S();ie&&(V.pos.set(ie.x,n(ie.x,ie.z)+.85,ie.z),V.goal=S(ie,2,8))})),o&&!v){m.forEach(V=>l.away(V.id));return}if(!o&&u>=b){let V=m[Math.floor(c()*m.length)],ie=S(d(4,9,.5),0,1.5);ie&&(V.goal=ie),b=u+p(30,70)}m.forEach((V,ie)=>{if(!V.goal)return;let de=u+V.ph,me=!o||V===m[0]||V.stay>1e5?1:0;if(V.perch){_(V,I,de,me);return}let Te=i.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),Le=Te.length();if(Le<.6&&(V.rest+=I,V.rest>p(.5,3))){if(x.length&&c()<.3&&f(V))return;V.goal=c()<.75?S(V.pos,2,7)||V.goal:S()||V.goal,V.rest=0}let wt=Math.atan2(Te.z,Te.x)+1.1*Math.sin(de*.9)+.6*Math.sin(de*2.3+ie),vt=(Le<.6?.35:1.1)*(.75+.35*Math.sin(de*3.1));if(V.vel.lerp(new j(Math.cos(wt)*vt,0,Math.sin(wt)*vt),Math.min(1,I*3)),z(V.pos.x,V.pos.z)){let fn=S();fn&&(V.pos.set(fn.x,n(fn.x,fn.z)+V.h,fn.z),V.goal=S(fn,2,8)||fn)}else z(V.pos.x+V.vel.x*I,V.pos.z+V.vel.z*I)?(V.vel.multiplyScalar(-.6),V.goal=S(V.pos,2,7)||S()||V.goal):V.pos.addScaledVector(V.vel,I);z(V.goal.x,V.goal.z)&&(V.goal=S(V.pos,2,7)||S()||V.goal);let ln=Math.sin(de*24)*(Math.sin(de*.7+ie)>-.55?1:.12),Tt=n(V.pos.x,V.pos.z);!(Tt>.1)&&V.goal&&(V.goal=S(V.pos,0,4)||S()),V.pos.y+=(Math.max(Tt,.02)+V.h+.3*Math.sin(de*.8+ie)+.08*ln-V.pos.y)*Math.min(1,I*4),V.vel.lengthSq()>1e-6&&(V.yaw=Math.atan2(-V.vel.x,-V.vel.z)),V.open=.22+1.02*(.5+.5*ln),l.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.15*Math.sin(de*1.7),.12,V.open,me)})}let H=l.of(Ha).map(I=>({id:I,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),C=null,L=p(8,18);function A(){t.getWorldDirection(h);let I=el.filter(({at:[V,ie]})=>{let de=V-t.position.x,me=ie-t.position.z,Te=Math.hypot(de,me);return Te>2&&Te<24&&(de*h.x+me*h.z)/Te>.3});if(I.length){let{at:[V,ie]}=I[Math.floor(c()*I.length)];return new j(V,Ss,ie)}for(let V=0;V<24;V++){let ie=d(3,16,1.1),de=n(ie.x,ie.z);if(de>-.25&&de<.18)return ie.y=Math.max(de,Ss),ie}return null}function R(I){let V=I||A();if(!V)return!1;let ie=c()<.6?1:2;return C={t0:u,dur:p(26,48),c:V,n:ie},H.forEach((de,me)=>{de.from.set(V.x+p(-1,1),V.y+p(.9,1.4),V.z+p(-1,1)),de.to.copy(de.from),de.t0=u,de.hold=p(.6,2),de.pos.copy(de.from),me>=ie&&l.away(de.id)}),!0}function B(){if(!C){!o&&u>=L&&!R()&&(L=u+10);return}let I=u-C.t0;if(I>C.dur){C=null,H.forEach(V=>l.away(V.id)),L=u+p(14,40);return}H.forEach((V,ie)=>{if(ie>=C.n)return;let de=(u-V.t0)/.45;if(de>=1&&u-V.t0>.45+V.hold){V.from.copy(V.pos);let wt=C.c;V.to.set(wt.x+p(-2.2,2.2),0,wt.z+p(-2.2,2.2)),V.to.y=Math.max(n(V.to.x,V.to.z),Ss)+p(.85,1.5),I>C.dur-2&&(V.to.y+=6),V.t0=u,V.hold=p(.5,2.2)}let me=Ba(0,1,Math.min(1,de));V.pos.lerpVectors(V.from,V.to,me),V.pos.y+=.02*Math.sin(u*7+ie);let Te=V.to.clone().sub(V.from);if(Te.lengthSq()>1e-6){let wt=Math.atan2(-Te.x,-Te.z);V.yaw+=Math.atan2(Math.sin(wt-V.yaw),Math.cos(wt-V.yaw))*.2}let Le=de>0&&de<1?Math.sin(de*Math.PI):0;l.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(u*2.1+ie)*(1-Le),-.3*Le,1,Math.max(0,Math.min(1,I/.8,(C.dur-I)/.8)))})}let F=Kd({scene:e,camera:t,rand:c}),G=p(4,7),U=new eo,K=new Re,Z=new j(10,Ss+.4,0),J=(I,V)=>{let ie=n(I,V);return ie===0||ie<-.2},oe=[0,1,2,3,4,5,6,7].map(I=>[7*Math.cos(I*Math.PI/4),7*Math.sin(I*Math.PI/4)]),ae=[10.75,15.08],ne=I=>J(I.x,I.z)&&Math.hypot(I.x-ae[0],I.z-ae[1])>20&&oe.every(([V,ie])=>n(I.x+V,I.z+ie)<.05),$=I=>[0,1,2,3,4,5,6,7].some(V=>{let ie=V*Math.PI/4;return[11,16,21].some(de=>n(I.x+Math.cos(ie)*de,I.z+Math.sin(ie)*de)>.05)});function Y(){for(let I=0;I<80;I++){let V=new j(p(-40,62),Ss+.4,p(-38,48)),ie=V.distanceTo(t.position);if(U.containsPoint(V)&&ie>8&&ie<Z.distanceTo(t.position)+4&&ne(V)&&$(V))return V}for(let I=0;I<24;I++){let V=d(12,40,.8);if(ne(V))return V}return null}function re(I){t.updateMatrixWorld(),K.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),U.setFromProjectionMatrix(K);let V=I||Y();if(!V)return!1;let ie=c()<.35?1:c()<.55?2:3,de=[V];for(let me=1;me<ie;me++)de.push(c()<.45?de[me-1]:Y()||de[me-1]);return F.school(de)}let te=!1;function ee(I){if(te=I,I)for(let V of[...F.fishes,...Object.values(F.parts).flat().map(ie=>ie.mesh)])V&&(V.visible=!1)}function q(I){te||(F.update(I),!F.active&&!o&&u>=G&&(G=u+(re()?p(12,22):2)))}let N=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,P=Array.from({length:5},()=>{let I=q5(N),V=new Ae(new Go(.13,.21),I);return V.visible=!1,e.add(V),{l:V,m:I,st:null}}),O=p(4,10);function Q(I){let V=P.find(Te=>!Te.st);if(!V)return;let ie=p(0,Math.PI*2),de=Wa.r*Math.sqrt(c()),me=I||new j(Wa.c.x+Math.cos(ie)*de,p(Wa.y0,Wa.y1),Wa.c.z+Math.sin(ie)*de);V.st={t0:u,p0:me.clone(),fall:p(.55,.85),sway:p(.25,.5),per:p(1.3,2.2),ph:p(0,6),spin:p(2,5),drift:new He(p(.15,.45),p(-.15,.15)),landed:-1},V.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(me)}function se(){!o&&u>=O&&(t.position.distanceTo(Wa.c)<70&&Q(),O=u+p(6,16)),P.forEach(I=>{let V=I.st;if(!V)return;let ie=u-V.t0;if(V.landed<0){let de=V.p0.y-V.fall*ie,me=V.p0.x+V.drift.x*ie+V.sway*Math.sin(ie*6.283/V.per+V.ph),Te=V.p0.z+V.drift.y*ie+V.sway*.6*Math.cos(ie*6.283/V.per+V.ph),Le=n(me,Te)+.03;I.l.position.set(me,Math.max(de,Le),Te),I.l.rotation.set(ie*V.spin,ie*V.spin*.7+V.ph,.9*Math.sin(ie*6.283/V.per+V.ph)),de<=Le&&(V.landed=u,I.l.rotation.set(-Math.PI/2+p(-.3,.3),0,p(0,6)))}else{let de=(u-V.landed)/6;I.m.uniforms.uAlpha.value=1-Ba(.5,1,de),de>1&&(I.st=null,I.l.visible=!1,I.m.uniforms.uAlpha.value=1)}})}let fe=1.45;function he(){let I=[],V=[],ie=[],de=[],me=[],Te=Oe=>new qe(Oe),Le=Te("#f3f4f2"),wt=Te("#a4adb5"),vt=Te("#e9bd3c"),ln=Te("#1c1c1c");function Tt(Oe,At,vo,jt){return I.push(Oe[0],Oe[1],Oe[2]),V.push(At.r,At.g,At.b),ie.push(vo),de.push(jt[0],jt[1],jt[2]),I.length/3-1}function ra(Oe,At,vo,jt,Ot,nr,un=12,zr=10,Ac=0){let _v=I.length/3;for(let _r=0;_r<=zr;_r++){let sa=_r/zr*Math.PI,Tn=Math.cos(sa),ia=Math.sin(sa);for(let Rc=0;Rc<=un;Rc++){let cf=Rc/un*Math.PI*2,Lc=ia*Math.cos(cf),Dc=ia*Math.sin(cf),kv=typeof nr=="function"?nr(Lc,Dc,Tn):nr,lf=1-Ac*Math.max(0,-Tn);Tt([Lc*jt*lf,At+Dc*Ot*lf,Oe+Tn*vo],kv,-9,[Lc/jt,Dc/Ot,Tn/vo].map((Tv,fw,Av)=>Tv/Math.hypot(...Av)))}}for(let _r=0;_r<zr;_r++)for(let sa=0;sa<un;sa++){let Tn=_v+_r*(un+1)+sa,ia=Tn+un+1;me.push(Tn,ia,Tn+1,Tn+1,ia,ia+1)}}ra(0,0,.26,.062,.06,(Oe,At)=>At>.35&&Math.abs(Oe)<.85?wt:Le,12,10,.45),ra(.265,.04,.06,.042,.045,(Oe,At,vo)=>vo>.2&&At>.25&&Math.abs(Oe)>.55&&Math.abs(Oe)<.85?ln:Le,8,6),ra(.345,.03,.05,.012,.016,vt,6,5);{let Oe=I.length/3,At=[0,1,0];Tt([0,.012,-.18],Le,-9,At),Tt([-.065,.006,-.33],Le,-9,At),Tt([.065,.006,-.33],Le,-9,At),Tt([0,.006,-.315],Le,-9,At),me.push(Oe,Oe+1,Oe+3,Oe,Oe+3,Oe+2)}let fn=fe/2,aa=.36,Ev=Oe=>Oe<aa?.06+.04*Oe/aa:.1-.62*(Oe-aa),zv=Oe=>Oe<aa?-.12+.005*Oe/aa:-.115-.3*(Oe-aa);for(let Oe of[1,-1]){let At=I.length/3,vo=14;for(let jt=0;jt<=vo;jt++){let Ot=.05+(fn-.05)*jt/vo,nr=Ev(Ot),un=zv(Ot),zr=Math.max(0,(Ot-(fn-.16))/.16),Ac=un+(nr-un)*Math.pow(zr,1.5)*.92;Tt([Oe*Ot,.03,nr],Le,Oe*Ot,[0,1,0]),Tt([Oe*Ot,.03,Ac],Le,Oe*Ot,[0,1,0])}for(let jt=0;jt<vo;jt++){let Ot=At+2*jt;me.push(Ot,Ot+1,Ot+2,Ot+1,Ot+3,Ot+2)}}for(let Oe=0;Oe<me.length;Oe+=3){let[At,vo,jt]=[me[Oe],me[Oe+1],me[Oe+2]];if(ie[At]===-9)continue;let Ot=I[vo*3]-I[At*3],nr=I[vo*3+2]-I[At*3+2],un=I[jt*3]-I[At*3],zr=I[jt*3+2]-I[At*3+2];nr*un-Ot*zr<0&&(me[Oe+1]=jt,me[Oe+2]=vo)}let Er=new Ve;return Er.setAttribute("position",new Ge(I,3)),Er.setAttribute("color",new Ge(V,3)),Er.setAttribute("span",new Ge(ie,1)),Er.setAttribute("normal",new Ge(de,3)),Er.setIndex(me),Er.boundingSphere=new Eo(new j,1),Er}let X=`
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
        vWing = 1.; vSpan = s / ${(fe/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,ce=`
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
    }`,le=he(),xe=5,ve=new mt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:X,fragmentShader:ce,side:Ke,fog:!1}),ze=new Vo;ze.visible=!1,e.add(ze);let _e=Array.from({length:xe},()=>{let I=ve.clone(),V=new Ae(le,I);return V.frustumCulled=!1,ze.add(V),{g:V,m:I,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:c()*6.28}}),Se=null,De=p(6,12),Ne=new j,ct=new j,ut=new j,zt=new j,ge=new j,Fe=new j,$e=new Re,Rt=new j(0,1,0),nt=new Kt,_t=new j(0,0,1);function kt(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let I=tl.clone().sub(t.position).setY(0);I.lengthSq()<1&&I.copy(h),I.normalize();let V=new j(-I.z,0,I.x),ie=tl.clone().addScaledVector(I,p(80,110)).addScaledVector(V,p(-5,15)).setY(0),de=c()<.35,me=tl.clone().addScaledVector(V,de?p(2,16):p(24,34)).addScaledVector(I,p(-8,8)).setY(0),Te=2+Math.floor(c()*(xe-2)),Le=ie.distanceTo(me),wt=V.clone().multiplyScalar(.12).addScaledVector(I,-1).normalize(),vt=p(3.4,4.4),ln=p(5,9);Se={t0:u,n:Te,from:ie,mid:me,L1:Le,on:wt,speed:vt,hold:ln,h0:p(12,16),h1:p(9,13),dur:ln+3+(Le+60)/vt},_e.forEach((Tt,ra)=>{Tt.g.visible=ra<Te,Tt.r=p(5,10),Tt.w=(c()<.75?1:-1)*p(6.5,8.5)/Tt.r,Tt.ph=p(0,6.28),Tt.y=p(-2,2),Tt.bout=u+p(0,6),Tt.boutLen=p(1.6,3.2),Tt.off=[p(-6,6),p(-6,6)]}),ze.visible=!0}function Lt(I,V,ie){let de=V-Se.hold,me=.3*V+(de<=0?0:de<6?Se.speed*de*de/12:Se.speed*(de-3)),Te=me<Se.L1?Se.from.clone().lerp(Se.mid,me/Se.L1):Se.mid.clone().addScaledVector(Se.on,me-Se.L1),Le=Math.min(1,me/Se.L1),wt=Se.h0+(Se.h1-Se.h0)*Le*Le*(3-2*Le),vt=I.ph+I.w*V;return ie.set(Te.x+I.off[0]+I.r*Math.cos(vt),wt+I.y+.8*Math.sin(V*.4+I.ph),Te.z+I.off[1]+I.r*Math.sin(vt))}function je(){if(!Se)if(!o&&u>=De)kt();else return;let I=u-Se.t0;if(I>Se.dur){Se=null,ze.visible=!1,De=u+p(25,50);return}for(let V=0;V<Se.n;V++){let ie=_e[V];Lt(ie,I,ie.g.position),Lt(ie,I-.1,Ne),Lt(ie,I+.1,ct),Fe.subVectors(ct,Ne).multiplyScalar(5),ut.copy(ct).add(Ne).addScaledVector(ie.g.position,-2).multiplyScalar(100),$e.lookAt(Fe,ge,Rt),ie.g.quaternion.setFromRotationMatrix($e),zt.setFromMatrixColumn($e,0),ie.g.quaternion.multiply(nt.setFromAxisAngle(_t,-Math.atan2(ut.dot(zt),9.8))),ie.g.scale.setScalar(Math.min(1.5,Math.max(1,ie.g.position.distanceTo(t.position)/90))),u>ie.bout+ie.boutLen&&(ie.bout=u+p(3,9),ie.boutLen=p(1.4,3));let de=Ba(ie.bout,ie.bout+.3,u)*(1-Ba(ie.bout+ie.boutLen-.3,ie.bout+ie.boutLen,u)),me=(u-ie.bout)*2.6*6.283+ie.flapPh,Te=Math.sin(me);ie.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+V)+de*.48*Te,ie.m.uniforms.uHand.value=-.22+de*(.3*Math.sin(me-.7)-.05)}}for(let I of[l.mesh,l.wings])I.userData.soon=!0;function Ft(I){F.setRipples(I)}let Dt=null,Nt=!1;function Wt(){let I=t.position,V=(!o||Nt)&&!te&&I.x>6&&I.x<39&&I.y<9&&Math.abs(I.z)<18;if(!Dt&&V){let ie=sm(361),de=[];for(let Te=0;Te<(r?44:92);Te++){let Le=12+17*ie(),wt=15*ie()-8,vt=n(Le,wt);vt>.2&&de.push(Le,vt+.33,wt)}if(!de.length)return;let me=new Ve;me.setAttribute("position",new Ge(de,3)),me.computeBoundingSphere(),me.boundingSphere.radius+=2.5,Dt=new Df(me,new mt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Dt.name="meadow_seeds",e.add(Dt)}Dt&&(Dt.visible=V,Dt.material.uniforms.seconds.value=u)}function Bt(I){l.held||(l.clock.value=u%512,W(I),T(),B(),l.show())}function Ho(I){o||(u+=I),Wt(),Bt(I),q(o?0:I),se(),je()}function cn(I,V){I==="seeds"?(Nt=!0,Wt()):I==="butterflies"?y(V&&new j(...V)):I==="bees"?D=!0:I==="settle"?m.forEach((ie,de)=>{let me=x.filter(Te=>Te[3]>1)[de*9+3];me&&(v=!0,ie.goal=new j(...me),ie.pos.set(me[0],me[1]+.012,me[2]),ie.yaw=de*2.1,f(ie,me),ie.sat=.001,ie.stay=1e6,ie.pos.y=me[1])}):I==="dragonflies"?R(V&&new j(...V)):I==="fish"?re(V&&new j(...V)):I==="leaf"?Q(V&&new j(...V)):I==="flock"&&kt()}function qo(I){u+=I,Wt(),Bt(I),q(I),se(),je()}return{update:Ho,show:cn,step:qo,setRipples:Ft,setQuiet:ee,setKeepOut(I){z=I},setPerches(I){x=I},insects:l,get t(){return u},leap:F,parts:{flies:m,darters:H,bees:M,fish:F.fish,leaves:P,flock:ze}}}var cm=`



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
`;function a0(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function G5(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(s)),p=r-a,u=s-c,h=o.h[c*o.N+a],i=o.h[c*o.N+a+1],d=o.h[(c+1)*o.N+a],l=o.h[(c+1)*o.N+a+1];return(h+(i-h)*p)*(1-u)+(d+(l-d)*p)*u}function lm(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let c=e.getObjectByName(s);if(!c)throw Error("Missing grounded landmark: "+s);let p=new t.Vector3(0,a,0);if(c.parent){let u=c.parent.matrixWorld.clone().invert();p.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}c.position.add(p)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",c=s.matrixWorld.clone().invert(),p=s.geometry.attributes.position;for(let u=0;u<p.count;u++){if(r.fromBufferAttribute(p,u).applyMatrix4(s.matrixWorld),a)r.y=a0(r.y,n);else{let h=G5(r.x,r.z,n);r.y+=a0(h,n)-h}r.applyMatrix4(c),p.setXYZ(u,r.x,r.y,r.z)}p.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function fm(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,p,u,h,i,d){t.beginPath(),t.moveTo(c,p),t.lineTo(u,h),t.lineWidth=i,t.strokeStyle=d,t.stroke()}function s(c,p,u,h,i){let d=Math.hypot(u-c,h-p),l=(o()-.5)*i*.79;t.save(),t.translate(c,p),t.rotate(Math.atan2(h-p,u-c));let m=g=>l*4*g*(1-g),x=47+o()*24;for(let g of[-1,1]){let z=g<0?1.21:.85,S=i*(.84+.26*o()),w=y=>S*Math.pow(Math.sin(Math.PI*Math.pow(y,.86)),.74)*(1.14-.28*y);t.beginPath(),t.moveTo(0,0);for(let y=1;y<=20;y++){let E=y/20;t.lineTo(E*d,m(E)+g*w(E)*(y%2?.95+o()*.05:1))}t.quadraticCurveTo(d*.5,l*2,-1,0);let v=t.createLinearGradient(0,0,d,0),b=(y,E,f)=>"rgb("+x*z*y+","+x*z*E+","+x*z*f+")";v.addColorStop(0,b(1.34,1.96,1.05)),v.addColorStop(.56,b(1.9,2.36,1.09)),v.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=v,t.fill(),t.save(),t.clip();for(let y=0;y<17;y++){let E=o()*.8,f=g*i*o()*.8;r(E*d,m(E)+f,(E+.25)*d,m(E+.25)+f+g*i*.4,.8+o()*5,y%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let y=1;y<5;y++){let E=y*.15;t.beginPath(),t.moveTo(E*d,m(E)),t.quadraticCurveTo((E+.073)*d,m(E)+g*w(E)*.65,(E+.26)*d,m(E+.26)+g*w(E+.26)),t.lineWidth=.93,t.strokeStyle=g>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(d*.5,l*2,d*.88,m(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let c=0;c<16;c++){t.save(),t.translate(c%4*192,Math.floor(c/4)*192);let p=(o()-.5)*29,u=c%3===0?2:3,h=i=>96+p*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(h(i),i,h(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let d of i%2?[1,-1]:[-1,1]){let l=i/(u-1),m=166-66*l-o()*12,x=(1-.24*l)*(.86+.22*o());s(h(m),m,96+d*84*x,m-(18+26*o()+24*l)*x,(17+7*o())*(1-.16*l))}s(h(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new Ri(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=mn,a.userData.bled=!0,a}var mo=512,V5={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},U5=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],um=e=>e-mo*Math.round(e/mo);function $5(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:c}=V5[t],p=756,u=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,h=(l,m)=>l+(m-l)*u(),i=(l,m)=>{let x=m;for(let[g,z,S]of r){let w=um(l-g)/(S*3.4),v=um(m-z);x+=Math.sign(v||1)*S*1.05*Math.exp(-w*w)*Math.exp(-Math.abs(v)/(S*1.7))}return x},d=(l,m,x)=>{for(let g of[-mo,0,mo])for(let z of[-mo,0,mo])if(!(l.every(([S,w])=>S+g<-20||w+z<-20)||l.every(([S])=>S+g>mo+20)||l.every(([,S])=>S+z>mo+20))){e.beginPath(),l.forEach(([S,w],v)=>e.lineTo(S+g,w+z-m(v)/2));for(let S=l.length-1;S>=0;S--)e.lineTo(l[S][0]+g,l[S][1]+z+m(S)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,mo,mo);for(let[l,m,x,g,z,S]of U5)for(let w=0;w<l;w++){let v=u()*mo,b=u()*mo,y=h(m,x),E=h(g,z),f=(u()-.5)*5,_=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(S*h(.55,1)).toFixed(2)})`,d(Array.from({length:_+1},(M,k)=>{let T=v+(k/_-.5)*y;return[T,i(T,b+f*(k/_-.5))]}),M=>E*Math.sin(Math.PI*(.06+.88*M/_))**.6,1)}for(let l=0;l<a;l++){let m=u()*mo,x=u()*mo,g=h(40,120),z=h(3,14);for(let S=0;S<26;S++){let w=u()+u()-1,v=u()+u()-1,b=h(10,62)*(1-.5*Math.abs(v)),y=h(.5,1.7),E=m+w*g,f=x+v*z;e.fillStyle=`rgba(${c[Math.floor(u()*c.length)]},${h(.35,.8).toFixed(2)})`,d(Array.from({length:6},(_,M)=>[E+(M/5-.5)*b,f+(u()-.5)*.7]),_=>y*Math.sin(Math.PI*(.08+.84*_/5)),1)}}for(let[l,m,x]of r)for(let g=5;g>0;g--)e.fillStyle=g>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(l+g*.4,m,x*g*.22,x*g*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[l,m,x]of s){let g=0,z=26,S=Array.from({length:z+1},(v,b)=>{let y=l+(b/z-.5)*x;return u()<.34&&(g+=(u()-.5)*3.4),[y,i(y,m+g+(b/z-.5)*9)]}),w=S.map((v,b)=>Math.max(.35,Math.sin(Math.PI*b/z)*h(.8,2.5)));d(S,v=>w[v],1)}}var ol={};function dm(e){if(ol[e])return ol[e];let t=document.createElement("canvas");t.width=t.height=mo,$5(t.getContext("2d"),e);let n=ol[e]=new Ri(t);return n.name="painted "+e,n.wrapS=n.wrapT=xf,n.colorSpace=mn,n}var nl={full:-.095,phone:-.14},mm=`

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
`;var Fn=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:t+"."},Ms={from:.1,leaves:.78,light:.7,first:.18},j5=[27,2.9,0],K5=[[-.37,.78,.5],[-1.12,.98,.48],[-.72,.78,.44]].map(([e,t,n])=>[Math.cos(t)*Math.cos(e),Math.sin(t),Math.cos(t)*Math.sin(e),n]),pm=`float inUnder(){ float hem=8.1-cameraPosition.y; return smoothstep(.10,.21,hem/length(vec3(cameraPosition.x-30.2,hem,cameraPosition.z+3.))); }
`,hm=pm+`
float leafUnder(vec3 at,float seed){
  float steep=smoothstep(${Fn(Ms.from)},${Fn(Ms.leaves)},normalize(at-cameraPosition).y)*inUnder(); if(steep<=0.) return 1.;
  float fine=1.-.30*(1.-smoothstep(7.5,8.9,at.y)); vec3 d=at-vec3(${j5.map(Fn).join(",")});
${K5.map(([e,t,n,o])=>`  { vec3 h=cross(d,vec3(${[e,t,n].map(Fn).join(",")})); fine*=smoothstep(${Fn(o)},${Fn(o+.1)},length(h)+.12*(seed-.5)); }`).join(`
`)}
  return mix(1.,fine,steep);
}
`,vm=pm+`
vec3 crownUnder(vec3 col,float value,float up,float thin,float shell,float clump,float sky,float stroke,float r1,float r2){
  float in_=inUnder(), steep=smoothstep(${Fn(Ms.from)},${Fn(Ms.light)},up)*in_;
  float through_=clamp(.46*thin+.26*shell+.20*clump+.20*sky+.62*(stroke-.5)+.30*(r2-.5)-.02,0.,1.);
  vec3 lit=mix(vec3(.020,.036,.010),vec3(.078,.122,.024),smoothstep(.08,.42,through_)); lit=mix(lit,vec3(.205,.272,.044),smoothstep(.42,.86,through_))*(.82+.36*r1);
  col=mix(col,max(col,lit),mix(${Fn(Ms.first)}*in_,1.,steep)*(1.-smoothstep(.30,.70,value)));
  return mix(col,vec3(.236,.335,.052)*(.74+.52*r2),.88*steep*smoothstep(.42,.80,value));
}
`;var rl={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},al=new Map,Es=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in rl);function xm(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in rl))return null;let r=rl[t],{rows:s,ids:a}=o,c=(p,u)=>s[a.getX(p)*20+r+u];return{count:a.count,getX:p=>c(p,0),getY:p=>c(p,1),getZ:p=>c(p,2)}}function gm(e,t,n){if(al.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new ar(s,1024,r,la,yf);a.magFilter=a.minFilter=ca,a.needsUpdate=!0,al.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var sl=e=>e.userData.treeRows?al.get(e.userData.treeTable).uniforms:null;var Zt=[29.507,1.114,-3.097],ym=6.75,il=[.96,.94,.87],cl=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},X5=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function wm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([i,d])=>new Uint8Array(t,4+n+i,d),s={count:o.count,levels:[]};X5.forEach(([i,d,,l],m)=>{let x=new Uint8Array(o.count*l);e.decodeVertexBuffer(x,o.count,l,r(o.streams[m])),s[i]=new d(x.buffer)});for(let i of o.levels){let d=new Uint8Array(i[2]*2);e.decodeIndexBuffer(d,i[2],2,r(i)),s.levels.push({index:new Uint16Array(d.buffer),error:i[3]})}let[a,c]=o.box,p=s.position,u=new Float32Array(o.count*3),h=new Float32Array(o.count);for(let i=0;i<o.count;i++){for(let d=0;d<3;d++)u[i*3+d]=a[d]+p[i*4+d]/65535*c[d];h[i]=p[i*4+3]/65535}return{...s,position:u,sky:h}}function bm(e,t,n){let o=new Ve,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let h=0;h<t.count;h++){let[i,d,l]=[t.position[h*3],t.position[h*3+1],t.position[h*3+2]],m=.095*(d-1.1)+.85*Math.max(0,d-5);r[h*2]=.62*(i-m)-.74*(l-.12*Math.max(0,d-5)),r[h*2+1]=.16*d;for(let x=0;x<3;x++)s[h*4+x]=Math.min(255,Math.round(il[x]*cl(d)*(.42+.62*t.sky[h])*255));s[h*4+3]=255}o.setAttribute("position",new ye(t.position,3)),o.setAttribute("normal",new ye(t.normal,4,!0)),o.setAttribute("uv",new ye(r,2)),o.setAttribute("color",new ye(s,4,!0)),o.setAttribute("_tree_id",new ye(new Float32Array(t.count),1));let[a,c,p]=t.levels.map(h=>new ye(h.index,1));o.setIndex(n?c:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ae(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:a,far:p,on:"near"}}),u}var{sin:zs,cos:c0,min:f0,max:_s,abs:ul,hypot:dl,PI:Sm,exp:Y5,log:E6,floor:s0,round:ml}=Math,u0=(e,t=0,n=1)=>f0(n,_s(t,e)),Pa=(e,t,n)=>e+(t-e)*n,ll=1/2048,fl=[8,12],Mm=[.4,.6],Z5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ks=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],l0=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],xn=e=>{let t=dl(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function zm(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),c=new Uint16Array(s.buffer),p=[],u=0;for(let h=0;h<o.chains;h++){let i=[];for(let d=0;d<c[h*4];d++,u++)i.push([a[u*4]*ll+Zt[0]+1.5,a[u*4+1]*ll+Zt[1]+9,a[u*4+2]*ll+Zt[2],.001*Y5(a[u*4+3]/4096)]);p.push({P:i,row:c[h*4+1],leafy:c[h*4+2]===1,lobe:c[h*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:p}}var i0=xn([.84,.242,.485]);function Q5(e,t,n,o){let r=Z5(n*7919+17),s=e.P,a=s.length,c=s[a-1],p=fl[0]+s0(r()*(fl[1]-fl[0]+1)),u=xn([(c[0]-t[0])/t[3]**2,(c[1]-t[1])/t[4]**2,(c[2]-t[2])/t[5]**2]),h=r()*6.28;for(let i=0;i<p;i++){let d=i===p-1,l=d?1:Pa(.3,1,(i+.3+.5*r())/p),m=f0(l*(a-1),a-1.001),x=s0(m),g=s[x],z=s[x+1],S=[0,1,2].map(T=>Pa(g[T],z[T],m-x)),w=xn([z[0]-g[0],z[1]-g[1],z[2]-g[2]]),v=xn(ks(w,ul(w[1])<.9?[0,1,0]:[1,0,0])),b=ks(v,w),y=h+i*2.39996,E=d?.15:Pa(1.15,.7,l),f=xn([0,1,2].map(T=>w[T]*.9+(v[T]*c0(y)+b[T]*zs(y))*E+u[T]*.55+(T===1?-.22:0)+(r()-.5)*.25)),_=[0,1,2].map(T=>u[T]*.62+i0[T]*.3+(T===1?.62:0)+(r()-.5)*.85),M=l0(_,f),k=xn(_.map((T,D)=>T-f[D]*M));o({at:S,axis:f,normal:k,long:Pa(Mm[0],Mm[1],r())*(d?1.08:1),cell:s0(r()*16),seed:r(),bend:Pa(.1,.42,r()),fold:Pa(.1,.34,r()),out:u})}}var J5=.58,Em=xn([i0[0],i0[1]+.75,i0[2]]),ex=(e,t)=>{let n=9;for(let o of t)n=f0(n,dl((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return u0((.9-n)/.34)},tx=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/J5):[0,0,0];return u0(l0(o,Em)*.52+l0(r,Em)*.86,-1,1)},ox=xn([-.7,.7,-.1]),nx=(e,t)=>u0(l0([0,1,2].map(n=>(e[n]-t[n])/t[n+3]),ox),-1,1),rx=(e,t)=>ml((t*.5+.5)*255)*4+e,ax=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],sx=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function ix({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((l,m)=>{l.leafy&&Q5(l,t[l.lobe],m,x=>{x.seed<=o&&r.push({...x,row:l.row,lobe:t[l.lobe]})})});let s=new Map;for(let l of r){let m=s.get(l.row)||[0,0,0,0];for(let x=0;x<3;x++)m[x]+=l.at[x];m[3]++,s.set(l.row,m)}for(let l of s.values())for(let m=0;m<3;m++)l[m]/=l[3];let a=r.length,c=new Float32Array(a*45),p=new Int8Array(a*60),u=new Uint16Array(a*30),h=new Uint16Array(a*15),i=new Uint32Array(a*48),d=new Float32Array((n.length+a)*20);return n.forEach((l,m)=>d.set(l,m*20)),r.forEach((l,m)=>{let{at:x,axis:g,normal:z,long:S,cell:w,bend:v,fold:b}=l,y=ks(g,z),E=n.length+m,f=E*20;d.set(n[l.row],f),d.set(x,f+12),d.set(g,f+15),d[f+18]=l.seed;{let T=ex(x,t);d[f+19]=rx(_s(-1,tx(x,l.lobe,s.get(l.row))-.95*T),_s(-1,nx(x,l.lobe)-.55*T))}let _=S*.46,M=w%4/4,k=s0(w/4)/4;for(let T=0;T<5;T++){let D=T/4,W=v*D,H=c0(W),C=zs(W),L=_*(1-.12*D);for(let A=0;A<3;A++){let R=m*15+ax[T][A],B=A-1,F=ul(B)*b;for(let G=0;G<3;G++)c[R*3+G]=x[G]+S*D*(g[G]*H-z[G]*C*.55)+y[G]*B*L*c0(b)+z[G]*F*L*.8,p[R*4+G]=ml(u0((z[G]*H+g[G]*C)*.92-y[G]*B*b,-1,1)*127);u[R*2]=(M+.004+.121*A)*65535,u[R*2+1]=(k+.246-.242*D)*65535,h[R]=E}}for(let T=0;T<48;T++)i[m*48+T]=m*15+sx[T]}),{n:a,position:c,normal:p,uv:u,id:h,index:i,table:d}}function cx({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],c=[],p=[],u=[],h=0;for(let i of e){let d=i.P[0][3],l=t?d>.1?9:d>.045?6:d>.016?4:3:d>.1?14:d>.045?9:d>.016?6:3,m=t&&i.leafy?[i.P[0],i.P.at(-1)]:i.P,x=m.length,g=null,z=0;for(let S=0;S<x;S++){let w=m[_s(0,S-1)],v=m[f0(x-1,S+1)],b=xn([v[0]-w[0],v[1]-w[1],v[2]-w[2]]);g||(g=ul(b[1])<.9?[0,1,0]:[1,0,0]);let y=xn(ks(b,g)),E=ks(y,b);g=E,S&&(z+=dl(m[S][0]-m[S-1][0],m[S][1]-m[S-1][1],m[S][2]-m[S-1][2]));for(let f=0;f<=l;f++){let _=f/l*2*Sm,M=c0(_),k=zs(_),T=m[S][3]*(d>.045?1+.07*zs(3*_+z*1.7)+.05*zs(5*_-z*2.3):1);for(let D=0;D<3;D++){let W=y[D]*M+E[D]*k;n.push(m[S][D]+W*T),o.push(ml(W*127))}o.push(0),r.push(f/l*2*Sm*_s(.05,d)*.97,z*.16),s.push(i.row),a.push(m[S][3]),c.push(36+M*d,9.6+z*1.05+i.row*1.3,k*d)}if(S)for(let f=0;f<l;f++){let _=h+(S-1)*(l+1)+f,M=_+l+1,k=[_,_+1,M,M,_+1,M+1];p.push(...k),d>.02&&u.push(...k)}}h+=x*(l+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(c),near:Uint32Array.from(p),far:Uint32Array.from(u)}}function _m(e,{keep:t,phone:n}){let o=ix(e,t),r=cx(e,n),s=new Ve,a=new Ve,c=(p,u,h,i,d=!1)=>p.setAttribute(u,new ye(h,i,d));c(s,"position",r.position,3),c(s,"normal",r.normal,4,!0),c(s,"uv",r.uv,2),c(s,"_tree_id",r.id,1),c(s,"_girth",r.girth,1),c(s,"color",Uint8Array.from({length:r.girth.length*4},(p,u)=>u%4===3?255:il[u%4]*255*cl(r.position[(u>>2)*3+1])),4,!0),c(s,"_grain",r.grain,3),s.setIndex(new ye(r.near,1)),c(a,"position",o.position,3),c(a,"normal",o.normal,4,!0),c(a,"uv",o.uv,2,!0),c(a,"_tree_id",o.id,1),a.setIndex(new ye(o.index,1));for(let p of[s,a])gm(p,"crown",o.table),p.computeBoundingBox(),p.computeBoundingSphere();return{wood:s,leaf:a,far:new ye(r.far,1),box:new et(new j(...Zt)).union(s.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:xt,cos:yn,PI:Rs,min:Ls,max:p0,abs:lx,exp:h0,hypot:fx}=Math,Cr=Rs*2,pl=(e,t,n)=>e+(t-e)*n,m0=(e,t,n)=>{let o=Ls(1,p0(0,(n-e)/(t-e)));return o*o*(3-2*o)},hl=e=>e-Cr*Math.round(e/Cr),km=0,Tm=1,d0=2,Ts=8,As=9,vl=10,Bo=jo.log.len/2,ux=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Fa={x:-.21,long:.22,wide:.56},Wo={x:-.43,a:.98,r:.044,out:.036},dx=(e,t)=>h0(-(((e-Fa.x)/Fa.long)**4)-(t/Fa.wide)**4);function gn(e,t){t=hl(t);let n=p0(0,e),o=Ls(Bo-e,Bo+e),r=p0(0,-yn(t)),s=dx(e,t),a=jo.log.r+.01*n+.055*n*n+.026*r*r-.01*m0(-.35,-.72,e);for(let[p,u,h]of ux)a+=u*m0(.2,.76,e)**1.35*h0(-((hl(t-p)/h)**2));a+=.011*yn(t-.8)*(1-2.1*(e/Bo)**2),a+=(1-s)*(.0048*xt(3*t+1.3+e*2.1)+.0036*xt(5*t-e*3.4)+.0042*xt(11*t+1.8*xt(e*5.1+t)+e*2.3)*(.55+.45*xt(e*6.3+t*3)))-.0065*s;let c=fx((e-Wo.x)*.9,hl(t-Wo.a)*jo.log.r)/.1;return a+=.03*h0(-c*c),a-.009*m0(.022,0,o)}var mx=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Am(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let c=2*a-1,p=Bo*(n?Math.sign(c)*(1-(1-lx(c))**1.25):c),u=Rs-s*Cr;e.put(t(p,u,gn(p,u)),p,u,km)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,c)=>{let p=a*Cr*s-Rs,u=gn(s*Bo,p)*c;e.put(t(s*(Bo+.003*(1-c*c)),p,u),c,p,Tm)});{let s=n?16:6,a=gn(Wo.x,Wo.a)-.04,c=new j(...t(Wo.x,Wo.a,a)),p=new j(...t(Wo.x-.03,Wo.a-.1,a+.1)).sub(c).normalize(),u=.04+Wo.out;e.id=2,e.turned(c.toArray(),p.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Wo.r],[u,Wo.r-.004]],km,s,d=>1+.05*xt(3*d+1)+.03*xt(5*d)),e.id=3;let[h,i]=px(p);e.net(n?2:1,s,(d,l)=>{let m=d*Cr,x=(Wo.r-.004)*l*(1+.05*xt(3*m+1)+.03*xt(5*m)),g=c.clone().addScaledVector(p,u+.002*(1-l)).addScaledVector(h,yn(m)*x).addScaledVector(i,xt(m)*x);e.put(g.toArray(),l,m,Tm+.5)})}n&&mx.forEach(([s,a,c,p,u],h)=>{e.id=h;let i=5,d=20,l=g=>1+.13*xt(3*g+h*2.1)+.09*xt(5*g+h)+.05*xt(8*g+h*1.7),m=(g,z)=>{let S=z*l(g),w=p0(-Bo+.004,Ls(Bo-.004,s+c*S*yn(g))),v=a+p*S*xt(g),b=u*(1-z**2.4)*(.8+.12*xt(w*61+h)+.12*xt(v*15+w*23))-.004*z**4;return[w,v,b]};e.net(i,d,(g,z)=>{let[S,w,v]=m(-g*Cr,z);e.put(t(S,w,gn(S,w)+v),1-z,ro(h*7.7+g*d),d0)});let x=Math.round(20+200*c);for(let g=0;g<x;g++){let z=(g+.6*ro(g+h*31))/x*Cr,S=.72+.26*ro(g*3.1+h),[w,v,b]=m(z,S),y=gn(w,v)+b,E=.013+.014*ro(g*5.3+h*3),f=.0034+.0022*ro(g*9.1),_=new j(...t(w,v,y-.002)),M=new j(...t(w,v,y+.01)).sub(_).normalize(),k=new j(...t(w+.012*yn(z),v+.05*xt(z),y)).sub(_).normalize(),T=M.clone().cross(k).normalize(),D=_.clone().addScaledVector(k,E*.78).addScaledVector(M,E*.55);D.y-=E*.3;let W=e.count;e.put(_.clone().addScaledVector(T,f).toArray(),.3,ro(g),d0+.5),e.put(_.clone().addScaledVector(T,-f).toArray(),.3,ro(g),d0+.5),e.put(D.toArray(),.95,ro(g),d0+.5),e.index.push(W,W+1,W+2)}})}var px=e=>{let t=new j(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new j().crossVectors(e,t)]};function Rm(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(ro(r)-.5),a=.13+.08*ro(r*3+1),c=.15+.07*ro(r*5+2),p=[yn(s),xt(s)],u=10,h=d=>{let l=t[0]+p[0]*a*d,m=t[1]+p[1]*a*d;return new j(l,n(t[0],t[1])-.01+c*(1.62*d-1.02*d*d),m)};e.id=r;let i=new j(-p[1],0,p[0]);for(let d of[-1,1])for(let l=1;l<=u;l++){let m=.1+.88*l/u,x=h(m),g=h(Ls(1,m+.085)).sub(x),z=.056*xt(Rs*Ls(1,.18+.82*m))**.7+.004,S=e.count,w=x.clone().addScaledVector(i,d*z).addScaledVector(g,.9);w.y-=z*.3;let v=.5+.5*ro(l+r*11);e.put(x.toArray(),m,v*.55,As),e.put(x.clone().add(g).toArray(),m,v*.7,As),e.put(w.toArray(),m,v,As),d<0?e.index.push(S,S+1,S+2):e.index.push(S+1,S,S+2)}}}function Lm(e,t,n){t.forEach(([o,r,s,a,c,p],u)=>{for(let h=0;h<p;h++){let i=y=>ro(u*17.3+h*5.9+y),d=o+.05*(i(1)-.5),l=r+.05*(i(2)-.5),m=Math.atan2(a,s)+2.3*(i(3)-.5),x=c*1.3*(.5+.62*i(4)),g=x*(.22+.55*i(5)),z=.0044+.0034*i(6),S=m+1.57+.8*(i(7)-.5),w=n(d,l)-.008,v=e.count,b=(y,E,f,_)=>e.put([d+yn(m)*g*y+yn(S)*z*f*_,w+x*E,l+xt(m)*g*y+xt(S)*z*f*_],E,i(8),vl);e.id=u+h;for(let[y,E,f]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let _ of[-1,1])b(y,E,f,_);b(1,1-.12*i(9),0,1),e.index.push(v,v+1,v+2,v+1,v+3,v+2,v+2,v+3,v+4,v+3,v+5,v+4,v+4,v+5,v+6)}})}function Dm(e,t,n){let o=new j(-xt(t.rod.az),0,yn(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let c=new j(s.f,s.g+s.h,s.r),p=a?[-.055,.035]:[-.02,.03],u=s.h+.1,h=a?1:1.25,i=n?a?9:5:2,d=Array.from({length:i+1},(m,x)=>{let g=x/i,z=1-g,S=xt(Rs*g)*u*.03;return[c.x+p[0]*z+S*xt(g*6+a*2),c.y-.01-u*z,c.z+p[1]*z+S*yn(g*5+a)]}),l=m=>1+(n?.16*h0(-(((m-.46)/.05)**2))+.22*m0(.86,1,m):0);e.id=10+a,e.cord(d,m=>pl(.0148,.0112,m)*l(m),Ts,r);for(let[m,x,g]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let z=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([v,b])=>{let y=c.clone().addScaledVector(o,m*v*g*h);return y.y+=b,y.toArray()});e.id=12+a*2+(m>0?1:0),e.cord(n?z:[z[0],z[2],z[4]],v=>pl(.0104,.0064,v),Ts,r);let S=new j(...z[4]),w=S.clone().sub(new j(...z[3])).normalize();n&&e.turned(S.toArray(),w.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],Ts+.5,r)}if(a&&n){let x=new j(...d[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],g=>pl(.0075,.005,g),Ts,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],Ts+.5,6)}})}var Hm=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${Fa.x.toFixed(3)})) / ${Fa.long.toFixed(3)}, da = a / ${Fa.wide.toFixed(3)};

      float damp = smoothstep(.25, -.75, n.x) * smoothstep(-.75, .25, n.y) + .55 * smoothstep(.62, .74, abs(x)); c = mix(c, vec3(.150, .178, .048), .50 * damp * smoothstep(.40, .72, cwNoise(q * vec2(7., 13.) + 11.) + .16 * (ragged - .5)));

      float rub = 1. - smoothstep(.12, 1.25, pow(dx * dx + da * da, 1.5) + .75 * (ragged - .5) + .35 * (cwBark(q) - .8)), grain = cwNoise(q * vec2(4., 88.)); vec3 wood = mix(vec3(.330, .208, .116), vec3(.560, .395, .228), .25 + .45 * grain + .35 * smoothstep(.55, 1., n.y)); c = mix(c, wood, rub * .86);

      float beside = min(abs(x + .100), abs(x - .522)); c *= 1. - .34 * (1. - smoothstep(0., .030, beside)) * smoothstep(-.75, -.35, n.y);
      c *= 1. - .35 * smoothstep(${(Bo-.012).toFixed(3)}, ${Bo.toFixed(3)}, abs(x));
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
`;var{sin:dr,cos:xl,tan:hx,max:wl,min:gl,abs:yl,hypot:vx,atan2:xx}=Math,gx=(e,t,n)=>{let o=gl(1,wl(0,(n-e)/(t-e)));return o*o*(3-2*o)},so={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Cm=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=wl(n,gn(e+o,t+r)-.1*yl(o)-.012*yl(r));return n};function bl(e,t,n){let o=(n-.5)*2*so.half+.03*xl(t*9),r=yl(o),s=Math.sign(o),a=so.from+so.wide*t+.012*dr(n*5.2+t*3)*(1-.4*t),c=gl(t,1-t)<.004||gl(n,1-n)<.004?-.0055:0,p=t*6.2832,u=s>0?1.1:3.4,h=gx(.75,1.95,r),i=(.0022+.0165*h)*(.62*dr(p*3.35+u+.7*dr(p*1.3+u))+.38*dr(p*6.2+u*2+1.1*n)),d=.0046*dr(p*1.6+o*2.1)*dr(p*.9-o*1.7+1),l=.0105+.0125*h+i+d+c,m,x;if(r<=so.turn){let g=Cm(a,o)+l;m=g*dr(o),x=g*xl(o)}else{let g=Cm(a,s*so.turn),z=(r-so.turn)*so.down;m=s*g*dr(so.turn)+s*l*(1+.5*h)+s*.05*z*z,x=g*xl(so.turn)-z;let S=xx(m,x),w=gn(a,S)+.005+wl(0,l*.5),v=vx(m,x);v<w&&(m*=w/v,x>0&&(x*=w/v))}return pe(m,x+e.axisY+a*hx(e.pitch),a)}var{sin:go,cos:Yo}=Math,Ds=-.23,Wm=11102266,Wr=13933150,yx=6109732,Nn=14265176,wx=7027234;function Bm(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,c=n(s,a),p=(m,x,g)=>{let z=m*Yo(r)-g*go(r),S=m*go(r)+g*Yo(r);return pe(s+z,c+x+z*Math.tan(t.tiltF)+S*Math.tan(t.tiltR),a+S)},u=(m,x)=>{let g=e.mark().vertex;x();for(let z=g;z<e.mark().vertex;z++)o[z]=[-1,m]},h=0;function i(m,x,g,z,S,w,v,{tilt:b=0,coat:y=null,far:E=!0}={}){let f=[],_=[z,S,w],M=_.indexOf(Math.max(z,S,w));y===null&&h++;for(let k of[-.5,.5])for(let T of[-.5,.5])for(let D of[-.5,.5])f.push(p(m+k*z*Yo(b)-T*S*go(b),x+T*S*Yo(b)+k*z*go(b),g+D*w));for(let[k,T,D,W,H]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,T,D,W].map(C=>{let L=e.point(f[C],v,H),A=[C&4?.5:-.5,C&2?.5:-.5,C&1?.5:-.5].map((R,B)=>R*_[B]);return o[L]=y===null?[A[M]-20-h*.37%5,A[0]+A[1]+A[2]-A[M]+h*.119]:[-1,y],L}),E)}let d=(m,x)=>[.176-go(Ds)*m+Yo(Ds)*x,.216+Yo(Ds)*m+go(Ds)*x],l=(m,x,g,z,S,w,v,b)=>i(...d(m,x),g,S,z,w,v,{tilt:Ds,...b});i(0,.012,0,.3,.02,.508,yx),i(0,.15,0,.284,.01,.49,8015665);for(let m of[-1,1]){for(let x=0;x<2;x++)i(.151*m,.054+x*.1075,0,.02,.1055,.506,[10247989,Wm][x]);i(0,.1075,.256*m,.29,.213,.02,10641976),i(.151*m,.2195,0,.027,.011,.536,Wr),i(0,.2195,.2565*m,.276,.011,.024,Wr);for(let x of[-1,1])for(let g=0;g<6;g++){let z=.0205+g*.0352;g%2?i(.1555*x,z,.2565*m,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,z,.261*m,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{i(.147*x,.0195,.2675*m,.034,.037,.003,Nn,{coat:2,far:!1}),i(.1625*x,.0195,.252*m,.003,.037,.034,Nn,{coat:2,far:!1})});i(.1625,.196,.165*m,.003,.036,.052,Nn,{coat:2,far:!1}),u(2,()=>e.tube(p(.1665,.2205,.165*m-.028),p(.1665,.2205,.165*m+.028),.0062,.0062,Nn,8))}l(.15,0,0,.262,.014,.492,Wm);for(let m of[-1,1]){l(.15,0,.2555*m,.3,.03,.025,Wr);for(let x of[.014,.286])l(x,.0165,.2505*m,.034,.003,.039,Nn,{coat:2,far:!1})}l(.0115,0,0,.023,.03,.488,Wr),l(.2885,0,0,.023,.03,.488,Wr),u(3,()=>e.grid(12,6,(m,x)=>{let g=-m*ft,z=(x-.5)*.172,S=.0105+.03*go(Math.PI*x)**.55,w=.0062+.003*go(Math.PI*x)**2,[v,b]=d(.158+1.5*w*Yo(g),S+w*go(g));e.point(p(v,b,z),wx,.92+.22*go(g))}));for(let m of[-1,1])l(.158,.01,.086*m,.03,.006,.024,Nn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Nn,{coat:2}),u(2,()=>{e.tube(p(-.166,.176,0),p(-.173,.176,0),.0072,.006,Nn,8)}),l(.3,-.006,0,.026,.004,.034,Nn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,Wr),i(-.02,.18,.136,.01,.05,.226,Wr);for(let[m,x,g,z]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let S=e.mark().vertex;e.grid(9,14,(w,v,b,y)=>{let[E,f]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][y],_=-w*ft;e.point(p(m+E*Yo(_),f,x+E*go(_)),y===3||y===4||y===5?g:y===9?3810327:z,.94+.1*Yo(_))}),e.tube(p(m+.046,.18,x),p(m+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([m,x],g)=>{let z=g===2?.03:.034,S=g===2?1.12:.92,w=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],v=e.mark().vertex;e.grid(w.length-1,10,(b,y,E,f)=>{let[_,M,k]=w[f],T=-b*ft;e.point(p(m+S*_*Yo(T),.158+.0238*S+S*_*go(T),z+S*M+.012),k,.96+.06*go(T))});for(let b=v;b<e.mark().vertex;b++)o[b]=[-1,3]}),l(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([m,x,g,z],S)=>{let w=(v,b,y)=>{let[E,f]=d(x+v,-.0112-b);return p(E,f,m+y)};e.tube(w(-.017,.004,0),w(.016,.006,.002),.0032,.006,g,5,!1);for(let v=0;v<5;v++){let b=-.9+v*.45,y=e.point(w(.01,.004,0),z,.82);e.point(w(.012-.036*Yo(b),.013+.005*(v%2),.038*go(b)),z,1.12),e.point(w(.002,.006,.012*(v<2?-1:1)),z,.95),e.face(y,y+1,y+2,void 0,!1)}})}var bx=`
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
`,st={f:-1.21,r:-.865,halfF:.568,halfR:.824},Sx={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Mx=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Sl=.235,Br=.0135;function Fm(e,t,n,o){let r=ls({lod:!0}),{sin:s,cos:a,hypot:c,min:p,max:u,exp:h,PI:i}=Math,d=[],l=(ee,q,N,P)=>{let O=r.grid(ee,q,N,P);return d.push([O,ee,q]),O},m=(ee,q)=>t(e.x+ee,e.z+q),{hat:x,mug:g,kettle:z,book:S}=Sx,w=(ee,q,N)=>{let P=p(1,u(0,(N-ee)/(q-ee)));return P*P*(3-2*P)},v=[n.kit.f+.012,n.kit.r-.095],b=n.kit.yaw+.27,y=(ee,q)=>{let N=0;for(let[fe,he,X]of[x,g,z,S])N=u(N,1-w(X,X+.1,c(ee-fe,q-he)));let P=ee-v[0],O=q-v[1],Q=P*a(b)+O*s(b),se=O*a(b)-P*s(b);return u(N,1-w(0,.09,c(u(0,Math.abs(Q)-.165),u(0,Math.abs(se)-.27))))},E=(ee,q)=>{let N=1-y(ee,q),P=p(st.halfF-Math.abs(ee-st.f),st.halfR-Math.abs(q-st.r)),O=.0205+.0022*s(11*ee+7*q)+.0016*s(17*q-9*ee);for(let[Q,se,fe,he,X,ce]of Mx){let le=fe-Q,xe=he-se,ve=c(le,xe),ze=((ee-Q)*le+(q-se)*xe)/(ve*ve),_e=((ee-Q)*xe-(q-se)*le)/ve+.018*s(ze*5+Q*9);ze>-.15&&ze<1.15&&(O+=N*X*h(-_e*_e/(ce*ce*(_e>0?.6:1.5)))*s(i*p(1,u(0,(ze+.15)/1.3)))**.8)}return m(ee,q)+O-.0095*(1-w(0,.055,P))};function f(ee,q){let N=st.f+st.halfF*(2*q-1)+.03*(2*ee-1)+.014*s(ee*13+q*4),P=st.r+st.halfR*(2*ee-1)-.03*(2*q-1)+.012*s(17*q+ee*3),O=0,Q=(Sl-2*st.halfF*(1-q)-2*st.halfR*(1-ee))/Math.SQRT2;if(Q>0){let se=p(i,Q/Br),fe=Br*s(se)-u(0,Q-i*Br),he=Q-fe;O=Br*(1-a(se))+.006*w(i*Br,.11,Q),N-=he/Math.SQRT2,P-=he/Math.SQRT2}return pe(N,E(N,P)+O,P)}let _=[],M=(ee,q)=>{let N=r.mark().vertex;q();for(let P=N;P<r.mark().vertex;P++)_[P]=[-1,ee]};r.grid(28,40,(ee,q)=>{_[r.point(f(ee,q),16048049,.97+.03*s(9*ee+q*7))]=[ee,q]});for(let ee of[0,1])for(let q=0;q<49;q++){let N=(q+.5)/49,P=.026+.007*s(q*17);r.grid(2,1,(O,Q)=>{let se=f(N+(O-.5)*.0085*(1-.45*Q)+.004*s(q*5)*Q,ee+(2*ee-1)*P*Q);se.y-=.007*Q,r.point(se,q%3?14796439:12878945,1-.23*Q)})}let k=[0,.012],T=[0,.007];for(let ee=1;ee<30;ee++)k.push(.012+.976*ee/30);k.push(.988,1);for(let ee=1;ee<28;ee++)T.push(.007+.986*ee/28);T.push(.993,1),r.grid(T.length-1,k.length-1,(ee,q,N,P)=>{let O=bl(n.log,k[N],T[P]);_[r.point(O,16777215,1)]=[k[N]-3,T[P]]});for(let ee of[0,1])for(let q=0;q<31;q++){let N=bl(n.log,.012+.976*(q+.5)/31,ee),P=ee?1:-1;r.grid(1,2,(O,Q)=>{let se=N.clone(),fe=O*ft;se.x+=P*(.003+.006*Q*s(q*7))+.0062*(1-.25*Q)*a(fe),se.y+=.004-Q*(.05+.008*s(q*5)),se.z+=.0072*(1-.25*Q)*s(fe)+.008*s(q*3)*Q,r.point(se,q%4?15521448:6263440,1.04-.2*Q)})}let[D,W]=x,H=E(D,W),C=(m(D+.18,W)-m(D-.18,W))/.36,L=(m(D,W+.18)-m(D,W-.18))/.36;function A(ee,q,N){let P=q*a(ee),O=q*1.065*s(ee);return pe(D+P,H+N+P*C+O*L,W+O)}l(16,40,(ee,q,N,P)=>{let O=ft*ee,Q=.233*q*(1+.029*s(3*O)+.016*a(5*O)),se=.01+q*q*(.022+.019*s(2*O+.6)+.017*s(O*3));r.point(A(O,Q,se),P===16?13080658:15779444,(P%2?.92:1)*(.88+.06*s(11*O)+.13*q)*(1-.24*w(.8,.52,q)*w(.44,.52,q))),_[r.mark().vertex-1]=[.233*q-9,1.2*ee]});let R=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],B=0;l(R.length-1,36,(ee,q,N,P)=>{let[O,Q]=R[P],se=-ft*ee;!N&&P&&(B+=c(O-R[P-1][0],Q-R[P-1][1]));let fe=r.point(A(se,O*(1+.027*s(3*se)),Q+.003*a(2*se)),P===1||P===2?9913399:15251816,.89+.085*s(se*19)+.08*a(se*5)+.1*q);P>2&&(_[fe]=[B-8.7,1.2*ee])});for(let ee of[-1,1])r.grid(7,2,(q,N)=>{let P=2.53+ee*N*.42;r.point(A(P,.117+.021*(q-.5)+.062*N,.061-.017*N+.009*s(5*N)),11227201,.9+.17*s(N*4))});let[F,G]=g,U=E(F,G)-.002,K=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];M(1,()=>{l(K.length-1,28,(ee,q,N,P)=>{let[O,Q]=K[P],se=-ft*ee;r.point(pe(F+O*a(se),U+Q,G+O*s(se)),P>=11?9061660:P>=5&&P<=8?3431268:16773072,P<9?.96+.08*a(se)+.04*s(se):P<11?.7:.78+.16*a(se))}),l(12,8,(ee,q)=>{let N=q*3.5-.18,P=-ee*ft,O=.034+.0075*a(P);r.point(pe(F+.0075*1.45*s(P),U+.058+O*a(N),G+.054+O*s(N)),16771013,.94+.08*a(P))})}),zx(r,S,E,_),fu(r,n),Bm(r,n.kit,E,_),M(1,()=>_x(r,l,z[0],E(z[0],z[1])-.002,z[1]));let Z=r.finish("Tea on the fishing bank"),J=Z.geometry.attributes.normal,oe=new j,ae=new j;for(let[ee,q,N]of d)for(let P=0;P<=q;P++){let O=ee+P*(N+1),Q=O+N;oe.fromBufferAttribute(J,O).add(ae.fromBufferAttribute(J,Q)).normalize(),J.setXYZ(O,oe.x,oe.y,oe.z),J.setXYZ(Q,oe.x,oe.y,oe.z)}Z.position.set(e.x,0,e.z),Z.castShadow=!0;let ne=new Float32Array(Z.geometry.attributes.position.count*2).fill(-1);_.forEach((ee,q)=>ne.set(ee,2*q)),Z.geometry.setAttribute("blanket",new ye(ne,2));let $=Z.material;o($);let Y=$.onBeforeCompile,re=$.customProgramCacheKey.bind($),te=(ee,q,N)=>`near_=max(near_,1.-smoothstep(0.,${N.toFixed(3)},length(vBankAt-vec2(${ee[0].toFixed(3)},${ee[1].toFixed(3)}))-${q.toFixed(3)}));`;return $.onBeforeCompile=(ee,q)=>{Y.call($,ee,q),ee.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),ee.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+bx+Ex+ee.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*st.halfF).toFixed(3)},${(2*st.halfR).toFixed(3)}); float crease=${Sl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Br*1.6*Math.SQRT2).toFixed(4)},${(Br*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Sl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${te(x,.205,.085)} ${te(g,.05,.05)} ${te(z,.1,.085)}
        { vec2 q=vBankAt-vec2(${v.map(N=>N.toFixed(3)).join(",")}); q=vec2((${a(b).toFixed(4)})*q.x+(${s(b).toFixed(4)})*q.y,(${a(b).toFixed(4)})*q.y-(${s(b).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${S[0].toFixed(3)},${S[1].toFixed(3)}); q=vec2((${a(Na).toFixed(4)})*q.x+(${s(Na).toFixed(4)})*q.y,(${a(Na).toFixed(4)})*q.y-(${s(Na).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},$.customProgramCacheKey=()=>re()+"-blanket",Z}var Pm=(2*so.half-2*so.turn)*so.down+2*so.turn*.262,Ex=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${so.wide.toFixed(2)},${Pm.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Pm.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${so.wide.toFixed(2)}-m.x);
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
`,Na=.62;function zx(e,[t,n],o,r){let{sin:s,cos:a}=Math,c=a(Na),p=s(Na),u=(d,l,m)=>{let x=t+d*c-m*p,g=n+d*p+m*c;return pe(x,o(t,n)+l,g)},h=(d,l)=>{let m=Math.abs(d);return[.08*d*(1-.03*m),l+.034*(1-m**1.7)-.004*m]},i=e.mark().vertex;e.grid(1,12,(d,l)=>{let[m,x]=h(2*d-1,.01);e.point(u(m,x,(l-.5)*.205),Math.abs(d-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*d-1)))});for(let d of[-1,1])e.grid(1,12,(l,m)=>{let[x,g]=h(d*(2*l-1),.01-.0032*m);e.point(u(x,g,d*.1025),5003312,.85)}),e.grid(1,12,(l,m)=>{let[x,g]=h(.94*d*(2*l-1),.0068-.0062*m);e.point(u(x,Math.max(8e-4,g-.012*m*(1-(2*l-1)**2)),d*.0985),15917757,1-.22*m)}),e.grid(1,1,(l,m)=>{let x=d*(.36+.3*l),[g,z]=h(x,.0106);e.point(u(g,z,d*(m-.5)*.12),14267754,1)});for(let d=i;d<e.mark().vertex;d++)r[d]=[-1,0];e.grid(5,1,(d,l)=>e.point(u(.01+(d-.5)*.007+.02*l*l,.014*(1-l)+.002,.1+.055*l),11026479,1.05-.2*l))}function _x(e,t,n,o,r){let{sin:s,cos:a}=Math,c=15785138,p=3693920,u=7619623,h=[[1e-4,.002,p],[.09,0,p],[.112,.006,p],[.117,.011,p],[.1235,.018,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,p],[.1035,.205,p],[.1005,.21,p],[.09,.217,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];t(h.length-1,32,(i,d,l,m)=>{let[x,g,z]=h[m],S=-i*ft;e.point(pe(n+x*a(S),o+g,r+x*s(S)),z,.97+.06*a(S)+.03*s(2*S))}),e.tube(pe(n,o+.228,r),pe(n,o+.256,r),.015,.019,u),e.blob(n,o+.261,r,.035,.015,.035,u),t(12,12,(i,d)=>{let l=i*ft,m=.052-.032*d+.006*d**12;e.point(pe(n-.091-.144*d+.69*m*s(l),o+.073+.13*d-.021*s(ft*d)+.73*m*s(l),r+m*a(l)),d>.95?p:c,.98+.04*s(l))}),e.tube(pe(n-.235,o+.203,r),pe(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(i,d)=>{let l=Math.PI*d,m=-ft*i,x=d>.33&&d<.67,g=x?.0155:.0055;e.point(pe(n+a(m)*g,o+.15+(.209+g*s(m))*s(l),r+(.132+g*s(m))*a(l)),x?u:p,.95+.12*s(m))});for(let i of[-1,1])e.tube(pe(n,o+.15,r+i*.131),pe(n,o+.15,r+i*.143),.0115,.0095,p,8,!1)}var{sin:It,cos:io,PI:Po,min:x0,max:_l,abs:Ml}=Math,wn=Po*2,mr=(e,t,n)=>new j(e,t,n),g0=(e,t,n)=>e+(t-e)*n,v0=3,El=4,kx=5,Nm=6,zl=7,kl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},pr=e=>{let t=e/kl.rim;return g0(.176,.214,t)+.064*It(Po*x0(1,t**.8))**.9-.006};function Tx(e){let t=[],n=(p,u)=>{let h=0;for(let i=1.2;i<2.2;i+=.1)h=_l(h,gn(p,u*i)*It(i));return u*h};for(let[p,u,h,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(p,u),p,u,.5*(ro(p*9)-.5),h,i]);for(let[p,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([p,Bo+.03,.2,1,u,6]);let{f:o,r,halfF:s,halfR:a}=st,c=.022;for(let[p,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[o-s-c,r+p*a,1,.2,h,7]:u===1?[o+p*s,r-a-c,.2,1,h,7]:[o+p*s,r+a+c,.1,-1,h,6]);for(let[p,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*io(p),e.creel.r+.205*It(p),io(p),It(p),u,7]);return t}function Ax(e,t=()=>e.creel.y){let n=pa(),o=e.log.pitch,r=mr(0,It(o),io(o)),s=mr(0,io(o),-It(o)),a=mr(0,e.log.axisY,0),c=(y,E,f)=>{let _=a.clone().addScaledVector(r,y).addScaledVector(s,f*io(E));return _.x+=f*It(E),[_.x,_.y,_.z]},p=e.creel,u=mr(io(p.yaw),Math.tan(p.tiltF),It(p.yaw)).normalize(),h=mr(-It(p.yaw),Math.tan(p.tiltR),io(p.yaw)).normalize(),i=h.clone().cross(u).normalize(),d=u.clone().cross(i).normalize(),l=d.clone().cross(i),m=(y,E,f)=>{let _=mr(p.f,p.y,p.r).addScaledVector(d,E*io(y)).addScaledVector(i,f).addScaledVector(l,E*It(y));return[_.x,_.y,_.z]},x=Math.atan2(-l.x*.85-l.z*-.3,-d.x*.85-d.z*-.3),g=y=>{Am(n,c,y),y&&(Rm(n,[.265,-.61],t),Lm(n,Tx(e),t)),Dm(n,e,y);let{rim:E,stakes:f,rows:_}=kl;n.id=0,n.net(y?6:3,y?28:12,(k,T)=>{let D=g0(.004,E,T);n.put(m(-k*wn,pr(D)-.0085,D),k,T,y?kx:v0+.5)});let M=k=>E+.01+kl.lid*(1-(k/.222)**2);if(!y)n.net(3,12,(k,T)=>{let D=.226*(1-T);n.put(m(-k*wn,D,M(D)),k,T,v0+.5)});else{let k=(E-.016)/_,T=2,D=2,W=(L,A,R,B,F,G)=>{n.id=L,n.net(T,B,(U,K)=>{let Z=U*wn,J=io(Po*(f*U+L)),oe=(K-.5)*Po,[ae,ne,$,Y]=R,re=G*J;n.put(m(-Z,ae(ne)+($?re+.0052*io(oe):F*It(oe)*.5),ne+($?It(oe)*F*.56:0)+($?0:re+.005*io(oe))),U*ae(ne)*wn,K,v0+.49*(.5+.5*J))})};for(let L=0;L<_;L++)W(L,0,[pr,.01+k*(L+.5),1,0],f*D,k,.0042);for(let L=0;L<f;L++){let A=-L/f*wn;n.id=L,n.cord(Array.from({length:6},(R,B)=>{let F=.004+(E-.004)*B/5;return m(A,pr(F),F)}),.004,El,4)}for(let[L,A,R,B]of[[pr(E)-.001,E+.001,.0068,15],[.224,E+.014,.0056,14]])for(let F=0;F<3;F++)n.id=40+F,n.cord(Array.from({length:57},(G,U)=>{let K=U/56*wn,Z=K*B+F*wn/3;return m(-K,L+R*.72*io(Z),A+R*.72*It(Z))}),R*.78,El,3);for(let L=0;L<12;L++){let A=.216-L*.0172;n.id=60+L,n.net(2,f*D,(R,B)=>{let F=R*wn,G=io(Po*(f*R+L)),U=(B-.5)*Po,K=_l(.002,A+It(U)*.0098);n.put(m(F,K,M(A)+.0034*G*x0(1,A/.06)+.0046*io(U)+(A-K)*.3),R*A*wn,B,v0+.49*(.5+.5*G))})}for(let L=0;L<2;L++)n.id=80+L,n.cord(Array.from({length:33},(A,R)=>{let B=R/32,F=.01+.056*It(Po*B)**.62,G=(B-.5)*.17,U=B*26+L*Po,K=x+Po/2,Z=.0052*io(U),J=M(Ml(G))-.008+F+.0052*It(U);return m(K+Math.atan2(Z,G),Math.hypot(G,Z),J)}),.0052,El,5);let H=(L,A,R,B)=>{n.id=B;let F=L.length-1,G=0,U=L.map(K=>mr(...K));n.net(F,5,(K,Z,J,oe)=>{let ae=U[x0(F,oe+1)].clone().sub(U[_l(0,oe-1)]).normalize(),ne=mr(p.f,p.y+.2,p.r),$=U[oe].clone().sub(ne);$.addScaledVector(ae,-$.dot(ae)).normalize();let Y=ae.clone().cross($);!J&&oe&&(G+=U[oe].distanceTo(U[oe-1]));let[re,te]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],ee=U[oe].clone().addScaledVector(Y,re*A).addScaledVector($,te);n.put([ee.x,ee.y,ee.z],G,re,R)})},C=[];for(let L=0;L<=26;L++){let A=g0(-.222,.222,L/26);C.push(m(A<0?x+Po:x,Ml(A),M(Ml(A))+.0105))}for(let L of[-.017,0,.02,.045,.073,.099,.121]){let A=E-L;C.push(m(x,pr(x0(A,E))+(L<.005?.015:.0118)+(L>.11?.003:0),A))}H(C,.0135,Nm,0);{let L=E-.063,A=pr(L)+.015,R=.0205/A,B=[[-R,-.0125],[R,-.0125],[R,.0125],[-R,.0125],[-R,-.0125]];n.id=0,n.cord(B.map(([F,G])=>m(x+F,A,L+G)),.0021,zl,6),n.cord([[-R*.1,.0125],[0,0],[R*.05,-.014]].map(([F,G])=>m(x+F,A+.0022,L+G)),.0014,zl,5)}H(Array.from({length:41},(L,A)=>{let R=A/40,B=x+g0(-1.62,1.5,R),F=E-.017-.225*It(Po*R)**.75-.018*R;return m(B,pr(F)+.011+.006*It(Po*R),F)}),.0125,Nm,1);for(let[L,A]of[[x-1.62,E-.017],[x+1.5,E-.035]])n.id=1,n.cord(Array.from({length:17},(R,B)=>{let F=B/16*wn;return m(L+io(F)*.0165/.22,pr(A)+.0125,A+It(F)*.0165)}),.0023,zl,6)}};g(!0);let z=n.index.length;g(!1);let S=n.mesh("","",null,"","").geometry,w=S.attributes.made,v=S.attributes.normal;for(let y=0;y<w.count;y++)w.getZ(y)>=As&&v.setXYZ(y,.46,.8,.39);let b=S.index.array;return{geometry:S,near:new ye(b.slice(0,z),1),far:new ye(b.slice(z),1)}}var Rx=` if (made.z > ${vl-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Om(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:c}=Ax(t,o),p=new St({side:Ke,fog:!0});s.setIndex(a),p.name="log-and-creel",n(p);let u=p.onBeforeCompile,h=p.customProgramCacheKey.bind(p);p.onBeforeCompile=(d,l)=>{u.call(p,d,l),d.uniforms.uTuftTime=r,d.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Rx+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),d.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Lx+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},p.customProgramCacheKey=()=>h()+"|log-and-creel";let i=new Ae(s,p);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:a,far:c,on:"near"},i}var Lx=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${Hm}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Dx=e=>.8*Math.min(1,5/Math.max(e,.1)),Xe={x:42.45,z:-12.6},bn={x0:Xe.x-4.5,x1:Xe.x+9.5,z0:Xe.z-12,z1:Xe.z+12},y0=jo.log.len/2,to={f:.42,r:.32,w:.28},Oa={f:2.6,r:.15,w:.45},Hs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Hx=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Xe.x.toFixed(3)}, ${Xe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-y0).toFixed(3)}), vec2(0.0, ${y0.toFixed(3)})) - ${(jo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Hs(Rn.creel)}), dKit = length(q - ${Hs(Rn.kit)});
  float dPath = stationSeg(q, vec2(${to.f}, 0.0), vec2(${Oa.f}, ${Oa.r})) - ${Oa.w};
  vec2 rug = abs(q - ${Hs(st)}) - vec2(${st.halfF}, ${st.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${to.f}, ${-to.r}), vec2(${to.f}, ${to.r})) - ${to.w},
              min(dRug,min(dCreel - ${(jo.creel.w/2+.02).toFixed(3)}, dKit - ${(jo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Pr=(e,t,n,o,r,s)=>{let a=r-n,c=s-o,p=Math.max(0,Math.min(1,((e-n)*a+(t-o)*c)/(a*a+c*c)));return Math.hypot(e-n-a*p,t-o-c*p)};function w0(e,t){let n=e-Xe.x,o=t-Xe.z,r=Pr(n,o,0,-y0,0,y0)-jo.log.r-.04,s=Math.hypot(n-Rn.creel.f,o-Rn.creel.r),a=Math.hypot(n-Rn.kit.f,o-Rn.kit.r),c=Math.max(Math.abs(n-st.f)-st.halfF,Math.abs(o-st.r)-st.halfR),p=Pr(n,o,to.f,-to.r,to.f,to.r)-to.w;return{things:Math.min(r,s-jo.creel.w/2-.02,c),feet:p,edge:Math.min(r-.75,Pr(n,o,to.f,0,Oa.f,Oa.r)-Oa.w,s-.6,a-.8,c-.28,Pr(n,o,-2.55,.32,-.08,.58)-.24)}}function Cx(e,t){let n=Pr(e,t,to.f,-to.r,to.f,to.r)-to.w,o=Pr(e,t,-.21,.55,2.3,-.09)-.18,r=Pr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var Wx="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Im="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",qm="// STATION_ROOT_SCALE";function Gm({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(b,y,E)=>new j(Xe.x+b,y,Xe.z+E),s=[],c=Math.ceil((bn.x1-bn.x0)/.5),p=Math.ceil((bn.z1-bn.z0)/.5),u=Array.from({length:c*p},()=>[]),h=(b,y)=>[Math.floor((b-bn.x0)/.5),Math.floor((y-bn.z0)/.5)];function i(b){let y=b.geometry.attributes.position,E=b.geometry.index;if(!y)return;b.updateWorldMatrix(!0,!1);let f=[new j,new j,new j],_=E?E.count:y.count;for(let M=0;M<_;M+=3){for(let B=0;B<3;B++)f[B].fromBufferAttribute(y,E?E.getX(M+B):M+B).applyMatrix4(b.matrixWorld);let k=Math.min(f[0].x,f[1].x,f[2].x),T=Math.max(f[0].x,f[1].x,f[2].x),D=Math.min(f[0].z,f[1].z,f[2].z),W=Math.max(f[0].z,f[1].z,f[2].z);if(T<bn.x0||k>bn.x1||W<bn.z0||D>bn.z1)continue;let H=s.length;s.push(f.map(B=>[B.x,B.y,B.z]));let[C,L]=h(k,D),[A,R]=h(T,W);for(let B=Math.max(0,C);B<=Math.min(c-1,A);B++)for(let F=Math.max(0,L);F<=Math.min(p-1,R);F++)u[F*c+B].push(H)}}function d(b,y,E=!1){let[f,_]=h(b,y);if(f<0||_<0||f>=c||_>=p)return E?n:null;let M=-1/0,k=1/0,T=n;for(let D of u[_*c+f]){let[W,H,C]=s[D],L=(H[2]-C[2])*(W[0]-C[0])+(C[0]-H[0])*(W[2]-C[2]);if(Math.abs(L)>1e-12){let A=((H[2]-C[2])*(b-C[0])+(C[0]-H[0])*(y-C[2]))/L,R=((C[2]-W[2])*(b-C[0])+(W[0]-C[0])*(y-C[2]))/L,B=1-A-R;A>=-1e-6&&R>=-1e-6&&B>=-1e-6&&(M=Math.max(M,A*W[1]+R*H[1]+B*C[1]))}if(E)for(let A of s[D]){let R=(A[0]-b)**2+(A[2]-y)**2;R<k&&(k=R,T=A[1])}}return M>-1/0?M:E?T:null}let l=(b,y)=>d(b,y,!0),m=(b,y=16777215)=>{let E=new St({map:b,color:y,side:Ke,fog:!0});return t(E),E},x=(b,y)=>{let E=[],f=[],_=[],M=[],k=new j,T=new fa;for(let C of y)C.updateMatrixWorld(!0),C.traverse(L=>{if(!L.isMesh)return;let{position:A,normal:R,color:B}=L.geometry.attributes,F=E.length/3,G=L.material.color;T.getNormalMatrix(L.matrixWorld);for(let U=0;U<A.count;U++)E.push(...k.fromBufferAttribute(A,U).applyMatrix4(L.matrixWorld)),f.push(...k.fromBufferAttribute(R,U).applyMatrix3(T).normalize()),_.push(G.r*(B?B.getX(U):1),G.g*(B?B.getY(U):1),G.b*(B?B.getZ(U):1));for(let U of L.geometry.index.array)M.push(F+U);L.geometry.dispose()});let D=new Ve;D.setIndex(M),D.setAttribute("position",new Ge(E,3)),D.setAttribute("normal",new Ge(f,3)),D.setAttribute("color",new Ge(_,3));let W=m(null);W.vertexColors=!0;let H=new Ae(D,W);return H.name=b,H},g=new Vo;g.name="fishing_station";async function z(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let b=lu((L,A)=>l(Xe.x+L,Xe.z+A),n);g.add(v.seat=Om(Xe,b,t,(L,A)=>l(Xe.x+L,Xe.z+A),o));let y=mu(v.finish);y.draw((L,A)=>{let R=b.rod.at(L);return A.set(Xe.x+R.f,R.y,Xe.z+R.r)});let E=[[.1,.03],...uu.map(L=>[L,du(L)+.004])].map(([L,A])=>{let R=b.rod.at(L);return r(R.f,R.y-A,R.r)}),f=new Lf(new Ve().setFromPoints([...E,...b.line.pts.map(L=>r(L.f,L.y,L.r))]),new Rf({color:15920868,transparent:!0,opacity:.8,fog:!0})),_=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),M=new j;f.onBeforeRender=(L,A,R)=>{f.material.opacity=Dx(M.setFromMatrixPosition(R.matrixWorld).distanceTo(_))};let k=new Ae(cu(12),new St({color:16777215})),T=b.line.pts[1];k.scale.setScalar(Bc),k.position.copy(r(T.f,T.y-iu*Bc,T.r));let D=y.group.children[0];y.group.remove(D);let W=x("rod_fittings",[y.group,k]);for(let L of[D,W])L.castShadow=!0;D.frustumCulled=!0,g.add(D,W,f),v.resting=[D,W,f];let H=[],C=[];for(let L of s){let A=L.map(R=>Cx(R[0]-Xe.x,R[2]-Xe.z));if(!(Math.max(...A)<.01&&!L.some(R=>Math.abs(R[0]-Xe.x)<2.2&&Math.abs(R[2]-Xe.z)<2.1)))for(let R=0;R<3;R++)H.push(L[R][0],L[R][1]+.012,L[R][2]),C.push(A[R])}if(H.length){let L=new Ve;L.setAttribute("position",new Ge(H,3)),L.setAttribute("aWorn",new Ge(C,1)),L.computeVertexNormals();let A=new St({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(A);let R=A.onBeforeCompile,B=A.customProgramCacheKey.bind(A);A.onBeforeCompile=(G,U)=>{R.call(A,G,U),G.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),G.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Xe.x},${Xe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Hs(st)}) - vec2(${st.halfF},${st.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Hs(Rn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},A.customProgramCacheKey=()=>B()+"|worn";let F=new Ae(L,A);F.renderOrder=1,g.add(F)}return v.picnic=Fm(Xe,l,b,t),g.add(v.picnic),e.add(g),v.picnic.updateWorldMatrix(!0,!1),v.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-l(Xe.x,Xe.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),b}function S(b,y=()=>null){let E=0,f=(M,k)=>{if(!M||M.userData.station)return;M.userData.station=!0;let T=M.onBeforeCompile,D=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(W,H)=>{T.call(M,W,H);for(let[C,L]of k){if(!W.vertexShader.includes(C)){console.warn("station: meadow anchor missing in",M.name||M.type,C);continue}W.vertexShader=W.vertexShader.replace(C,C+L)}W.vertexShader=Hx+W.vertexShader,k[0][0]===qm&&W.fragmentShader?.includes("vEntryRest")&&(W.fragmentShader=W.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Xe.x}, ${Xe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},M.customProgramCacheKey=()=>D()+"|station",M.needsUpdate=!0,E++},_=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(M=>{if(!M.isMesh)return;let k=M.material?.name||"";if(/blade/i.test(k))for(let T of[M.material,y(M.material)])f(T,[[qm,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Wx," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(k)&&(f(M.material,[[Im,_]]),f(M.customDepthMaterial,[[Im,_]]))}),E}let v={finish:{material:b=>new St({...b,fog:!0}),light:t},sampleGround:i,build:z,clearMeadow:S,ground:l,turfAt:d,group:g,layout:null,resting:[],SEAT:Xe,footprint:{...Xe,rug:st,creel:Rn.creel}};return v}var Vm=`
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
`;var{sin:Um,cos:Tl,tan:Bx,abs:Px,min:b0,max:Fx}=Math,gt=(e,t,n)=>new j(e,t,n),Ia=.3176,S0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),$m=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),On={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},hr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},In={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Nx=90,Ox=ir;function jm(e=gt(1,1,1),t=!1,n=()=>qt.foot){let{piece:o,bolt:r,mesh:s}=va(e,t,Nx),a=gt(1,0,0),c=gt(0,Tl(Ia),-Um(Ia));S0.forEach((i,d)=>o(1+d,gt(-i.l+.004*d,i.y,i.z),gt(i.l-.003*d,i.y,i.z),gt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(l,m,x,g)=>{let z=g>.3?d<2:g<-.3?d>0:!1,S=(m+i.t)/(2*i.t);return(z?1-.72*b0(1,S*1.8):1)*(m>0?.72:1)}})),$m.forEach((i,d)=>o(4+d,gt(-i.l,i.y,i.z),gt(i.l,i.y,i.z),c,i.w,i.t,{r:.014,rows:d?26:46,dark:(l,m,x,g)=>g<-.3&&d<2?.62:g>.3&&d>0?.8:1}));for(let i of[-1,1]){let d=Bx(Ia),l=m=>gt(i*On.x,m,On.z0-d*1.013*m);o(i>0?7:8,l(On.y[0]),l(On.y[1]),a,On.w,On.t,{rows:14,r:.013,dark:(m,x,g,z,S)=>((On.y[0]+On.y[1])/2+g*Tl(Ia)<-.1?.72:1)*(S<-.3||S>.3?1:.94)}),o(i>0?9:10,gt(i*hr.x,hr.y,hr.z[0]),gt(i*hr.x,hr.y,hr.z[1]),a,hr.w,hr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([m,x],g)=>{let z=b=>gt(i*qt.x,b,m+x*(qt.from-b)),S=()=>{let b=qt.foot;for(let y=0;y<4;y++)b=Fx(qt.foot-.6,b0(qt.foot,n(i*qt.x,m+x*(qt.from-b))-.05));return b},w=S(),v=z(qt.top).distanceTo(z(w))/2;o(11+g*2+(i>0?0:1),z(qt.top),z(w),a,qt.w,qt.t,{rows:8,r:.013,dark:(b,y,E)=>.66+.34*b0(1,(E+v)/.1)})}),o(i>0?15:16,gt(i*In.x,In.y,In.z[0]),gt(i*In.x,In.y,In.z[1]),a,In.w,In.t,{rows:7,r:.01,caps:[0,0],dark:(m,x,g)=>.7+.3*b0(1,(.2875-Px(g)-.055)/.05)})}let p=0,u=gt(0,Um(Ia),Tl(Ia));for(let i of[-1,1]){for(let[d,l]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let m of l)r(gt(i*(.872+.006*Ox(p)),S0[d].y+S0[d].t-4e-4,S0[d].z+m),gt(0,1,0),p++);$m.forEach((d,l)=>{for(let m of l<2?[-.055,.055]:[0])r(gt(i*On.x,d.y,d.z).addScaledVector(c,m).addScaledVector(u,d.t-4e-4),u,p++)});for(let d of[-.288])for(let[l,m]of qt.z)r(gt(i*(qt.x+qt.w-4e-4),d,l+m*(qt.from-d)),gt(i,0,0),p++);for(let d of[-.119,.426])r(gt(i*(qt.x+qt.w-4e-4),In.y,d),gt(i,0,0),p++)}let h=s();return h.computeBoundingSphere(),h.boundingBox=new et(gt(-1.081,-.841,-.567),gt(1.08,.839,.564)).applyMatrix4(new Re().makeScale(1/e.x,1/e.y,1/e.z)),h}var Km=xa+`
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
`;function Xm(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Km+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Fr,sin:qa,cos:Ym,pow:Zm,max:Cs}=Math;function Qm(e){let t=0;for(let n=0;n<e.count;n++){if(Fr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=lt.x[o<0?0:1],a=lt.z[r<0?0:1];Fr(o-s)>.17||Fr(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Jm(e,t,n){let a=[],c=[],p=[];function u(m,x,g,z,S){let w=m*e*.5,v=x*n*.5,b=Fr(w),y=Fr(v),E=.082,f=Cs(0,b-e*.5+E),_=Cs(0,y-n*.5+E),M=1-E/Cs(E,Math.sqrt(f*f+_*_)),k=Math.exp(-10*(w-.034)*(w-.034)),T=Zm(Cs(0,x),6),D=(G,U)=>Cs(0,1-Fr(w-G)/U),W=T*(.023*D(-.49,.094)+.012*D(-.254,.042)+.027*D(.49,.061)+.009*D(.394,.092)),H=.0029*qa(17*w+7*v)+.002*qa(4*w-22*v+.7),C=Zm(Fr(m),6),L=t*.5-z+H-.007*k-.003*T-W*S,A=.0023*Ym(32*w+3*v)+.003*qa(12*w+7*v),R=w-m*(g+f*M)-m*C*(.006+.008*Ym(14*v)+.002*qa(19*v+L*74)),B=v-x*(g+_*M)-T*(.006+.01*k+A+W*S*.69);a.push(R,L,B);let F=(.94+.027*qa(16*w+3*x)+.034*qa(3*w-8*v)+k*.106)*(1-.27*W/.024)*(1+.092*S);return c.push(.52*F,.437*F,.32*F),a.length/3-1}for(let m=0;m<=16;m++)for(let x=0;x<=36;x++){let g=u(2*x/36-1,2*m/16-1,.034,0,0);!x||!m||(x===1&&m===1||x===36&&m===16?p.push(g-37-1,g-1,g,g-37-1,g,g-37):p.push(g-37-1,g-1,g-37,g-37,g-1,g))}let h=[];for(let m=0;m<36;m++)h.push(m);for(let m=0;m<16;m++)h.push(m*37+36);for(let m=36;m>0;m--)h.push(592+m);for(let m=16;m>0;m--)h.push(m*37);let i=h;for(let[m,x,g]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let z=h.map(S=>u(2*(S%37)/36-1,2*Math.floor(S/37)/16-1,m,x,g));for(let S=0;S<z.length;S++){let w=(S+1)%z.length;p.push(i[S],i[w],z[S],i[w],z[w],z[S])}i=z}let d=u(0,0,0,t,0);for(let m=0;m<i.length;m++)p.push(i[m],i[(m+1)%i.length],d);let l=new Ve;return l.setAttribute("position",new Ge(a,3)),l.setAttribute("color",new Ge(c,3)),l.setIndex(p),l.computeVertexNormals(),l}function e2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=$o(),o.vertexShader=`varying vec3 vStone;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),o.uniforms.uWoodTile=xo,o.fragmentShader=hn+`varying vec3 vStone;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vStone-vec3(2.229,.075,1.014);
        vec2 paper=vec2(p.x-.411*p.z-.634*p.y,p.z-.949*p.y+.113*p.x);
        vec4 mineral=texture2D(uGardenBrush,paper*vec2(.98,1.28)+.14);
        vec4 salt=texture2D(uGardenBrush,paper*vec2(2.13,3.26)+mineral.r*.048);
        float side=smoothstep(.008,.027,-p.y);
        float wear=(1.-smoothstep(.19,.67,abs(p.x)))*(1.-side);

        float line=p.x+.481*p.z+.321+.009*sin(p.z*29.)+.009*(salt.g-.5)+.048*(mineral.g-.5);
        float tip=smoothstep(.009,.183,p.z);
        float hair=fwidth(line);
        float fault=tip*(1.-smoothstep(.0005,.0029+hair,abs(line)))*.003/(.003+hair);
        float jamb=(1.-smoothstep(-.288,-.19,p.z));

        float px=max(length(dFdx(vStone)),length(dFdy(vStone))); vec2 face_=mix(vec2(p.x,p.z*1.15),vec2(p.x,p.y+.3),side);
        vec2 u_=vec2(face_.x+.35*face_.y,face_.y-.2*face_.x), fx=.4*dFdx(face_), fy=.4*dFdy(face_), gx_=.4*dFdx(u_), gy_=.4*dFdy(u_);
        vec4 t=textureGrad(uWoodTile,face_/2.1+.17,fx/2.1,fy/2.1), u=textureGrad(uWoodTile,u_/.74+.43,gx_/.74,gy_/.74); float k=px/.0622, kk=px/.0219, fine_=1.-smoothstep(.0015,.006,px); vec3 f=t.rgb+.18*(t.a-.5)*fine_, f2=u.rgb+.18*(u.a-.5)*fine_;
        vec3 stone=mix(vec3(.600,.515,.400),vec3(.292,.246,.240),smoothstep(-.012-.014*(t.g),.0,-p.y-.030));
        stone*=mix(vec3(.87,.87,.92),vec3(1.06,1.05,1.02),woodCoat(f.r,k,.52))*mix(vec3(1.),vec3(.82,.84,.92),woodCoat(f.g,k,.34))*mix(vec3(1.),vec3(1.13,1.12,1.07),woodCoat(f.b,k,.22));
        stone*=mix(vec3(.955,.955,.965),vec3(1.02),woodCoat(f2.r,kk,.52))*mix(vec3(1.),vec3(.93,.93,.95),woodCoat(f2.g,kk,.34))*mix(vec3(1.),vec3(1.09,1.08,1.05),woodCoat(f2.b,kk,.22));
        stone*=1.-.45*fault; stone=mix(stone,vec3(.120,.150,.060)*(.7+.7*f2.r),.55*woodCoat(.5+3.*(-p.y-.136+.050*(f2.g-.5)+.030*(f2.b-.5)-.02*wear),3.*px,.3)); stone*=1.-.40*jamb;
        diffuseColor.rgb=stone;
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var t2=`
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
}`;var Ix=`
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
}`,qx=`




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
}`;function M0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(c.uniforms.uTimber=Fi(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+ha+Ni+t2+qx+Ix+`varying vec3 vPlank;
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
        }`)),a&&(c.uniforms.uGardenBrush=$o()),s&&(c.uniforms.uSillFlowerDetail={value:s},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var Gx=`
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
`;function o2(e,t,n,o){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||ld(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=Gx+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var n2=zo.has("house");function r2(e,t,n,o,r,s,a=!1){let c=p=>new t.Color(...p.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=p=>{Object.assign(p.uniforms,{uTrowelTile:ws.tile,uTrowelOn:ws.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:c(a?[103,106,98]:n2?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(a?[43,47,43]:n2?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),p.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),p.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+fr+(a?"":hu)+r+p.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Bd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var a2=`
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
`;var E0=4,z0=[128,64],Vx=.68,{min:Ws,max:Al}=Math;function Ux(){let[e,t]=z0,n=e*E0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<E0;a++){let c=new Float32Array(e*t),p=new Float32Array(e*t),u=26,h=Array.from({length:u},(i,d)=>{let l=(d+.5)/u-.5;return{order:s(),x:.5+.54*l+.05*(s()-.5),h:(1-1.5*l*l)*(.48+.47*s()),lean:.32*l+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((i,d)=>i.order-d.order);for(let i of h)for(let d=0;d<t;d++){let l=(d+.5)/t,m=l/i.h;if(m>=1)break;let x=(i.x+i.lean*m*m)*e,g=i.w*e*(1-m**2.2)*(.7+.3*Ws(1,m*4)),z=Ws(1,Al(0,(.06+.84*m)*(.72+.5*i.g)*(.35+.65*i.h/.9)));for(let S=Al(0,Math.floor(x-g-1));S<=Ws(e-1,Math.ceil(x+g+1));S++){let w=Ws(1,Al(0,g+.5-Math.abs(S+.5-x)))*Ws(1,.15+5*m),v=d*e+S;c[v]=c[v]*(1-w)+z*w,p[v]+=(1-p[v])*w}}for(let i=0;i<t;i++)for(let d=0;d<e;d++){let l=(i*n+a*e+d)*2;o[l]=Math.round(255*c[i*e+d]),o[l+1]=Math.round(255*p[i*e+d])}}return o}var Rl=null;function c2(){if(Rl)return Rl;let e=new ar(Ux(),z0[0]*E0,z0[1],wf,_i);return e.wrapS=e.wrapT=Ei,e.magFilter=dn,e.minFilter=zi,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Rl={value:e}}var Ll=.37,s2=.145,i2=.56,Dl=2,l2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${s2.toFixed(3)}/rate,${(Ll*Dl).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(z0[0]/i2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${Dl-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Dl).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Ll).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Ll.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${s2.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${i2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/E0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/Vx).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,f2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var ko={half:55,near:200,far:700},u2={tan:.012,max:.5},_0=e=>e.toFixed(4),Bs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",m2=`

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
 float shK=4096./uShSize.x,texM=${_0(2*ko.half)}/uShSize.x,rFar=${_0(u2.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${_0(ko.far-ko.near)}*${_0(u2.tan)}/texM;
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
`,po=cr+Hi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${m2}vec3 sceneShadeTint(float lit){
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
`,$x=`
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
`,jx=`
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
`,d2="vec3(.97815,0.,.20791)",Ps=`
#ifdef SHADE_AT_POINTS
${cr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${m2}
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
`;function To(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:c=!1,bark:p=!1,soft:u=!1,stiff:h=!1,skim:i=!1,trim:d=!1,returns:l=!1,leafy:m=!1,low:x=!1,houseCentre:g=null,bank:z=null,ground:S=null,sward:w=!1,breeze:v=null}={}){let b=!!e.userData.glints,y=e.onBeforeCompile,E=e.customProgramCacheKey.bind(e);e.onBeforeCompile=f=>{y(f),(s||p||d)&&(f.uniforms.uGardenBrush=$o()),c&&(f.uniforms.uLimeTile=ma.lime),f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(f.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d&&(f.uniforms.uHouseCentre={value:g},f.uniforms.uTimber=Fi()),s&&S&&Object.assign(f.uniforms,S.uniforms),w&&=!!(s&&S&&z&&v),w&&(f.uniforms.uSward=c2(),f.uniforms.uGustDir=v.gust,f.uniforms.uWindMean=v.spd),s&&S&&z&&Object.assign(f.uniforms,{uSea:z.level,uBankTime:z.time});let _=i&&z;_&&Object.assign(f.uniforms,{uSkimSea:z.level,uSkimTime:z.time});let M=s&&S&&!r;f.vertexShader=(w?f2:"")+(M?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Bs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+f.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${w?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${M?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||i)&&(f.vertexShader=`uniform vec3 uSceneSun;
`+f.vertexShader),p&&(f.vertexShader=`varying vec3 vWoodRest;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),f.fragmentShader=`varying vec3 vWoodRest;
`+$x+jx+Od+f.fragmentShader,f.uniforms.uBarkTile=ys.tile,f.uniforms.uBarkOn=ys.on);let k=s&&S?`uniform mat4 uShMatrix;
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
`:"",T=i?`uniform mat4 uShMatrix;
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
   ${s||p||m||b?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&S?"apronShadow(vSceneGround)":i?"timberShadow()":p||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${s?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${w?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,vCrest);":""}
   ${s&&S?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${s&&S&&z?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition, toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${d2})*sign(dot(sceneKey,${d2}))*step(1.5,vCloth.w);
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
      ${s&&S?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${l?"{ vec3 en_=normalize(vSceneNormal); float along_=dot(vSceneWorld.xz-vec2(0.,-1.),vec2(.644,-.765)), end_=max(smoothstep(.6,.8,abs(dot(en_,vec3(.644,0.,-.765)))),.75*smoothstep(.5,.9,-en_.y)*smoothstep(6.30,6.44,abs(along_-1.466))); outgoingLight*=mix(vec3(1.),vec3(.45,.42,.45),end_*(1.-smoothstep(.05,.45,sceneFacing(vSceneNormal,sceneKey)*sceneVisibility))*uSceneLive); }":""}
   ${d?`{ vec3 tn=normalize(vSceneNormal);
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
    ${zo.has("house")?Cd:""}

    ${Wd}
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
   ${_?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,W=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";f.fragmentShader=(w?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(d?Ni+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ii+fr+Di+Gf:"")+`
`+po+(s&&S?Ln:"")+(s&&S&&z?au:"")+(w?l2:"")+(_?a2:"")+k+T+f.fragmentShader.replace(W,D+W)},e.customProgramCacheKey=()=>E()+"-scene-light-v713b-"+(c?"hw-":"")+(h?"stiff-":"")+(i?"skim-":"")+(m?"leafy-":"")+(x?"low-":"")+(b?"glints-":"")+(w?"sward-":"")+(l?"returns-":"")+[r,s,a,c,p,u,d,!!S,!!(s&&S&&z)].join("-"),e.needsUpdate=!0}function p2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var k0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,h2=po.slice(po.indexOf("vec3 sceneTurfTint("),po.indexOf("float sceneFacing("));function v2(e,t,n,o,r){let s=[],a=[],c=[],p=[],u=[-1,1],h=2477,i=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function d(l,m){let x=tu(l,m),g=zu(l,m);if(x>.46||i()+.92*x>1.13*g-.28||ga(l,m,n,o)<.63)return;let z=e(l-.18,m)-e(l+.18,m),S=e(l,m-.18)-e(l,m+.18),w=Math.atan2(S,z),v=w+.8*(i()-.5),b=Math.cos(w),y=Math.sin(w),E=.62+.25*g+.36*i(),f=new qe(6260064),_=new qe(13752944).lerp(new qe(10009956),i());for(let M=0;M<4;M++){let k=v+(M-1.5)*.69+.46*(i()-.5),T=Math.cos(k),D=Math.sin(k),W=(i()-.5)*.11,H=.34+.16*i(),C=l-b*H-y*W,L=m-y*H+b*W,A=e(C,L),R=A-.017;if(!(A>.062))continue;let B=E*(.094+.097*i()),F=E*(.154+.184*i()),G=E*(.0042+.0034*i()),U=(.95+.2*i())*B,K=Math.min(.57,Math.sqrt(2.2*U)),Z=_.clone().multiplyScalar(.85+.32*i()),J=f.clone().lerp(Z,.26),oe=f.clone().lerp(Z,.61),ae=s.length/3,ne=M%2?.6:-.6,$=(Y,re,te,ee,q)=>{let N=te+ne*Y*(1-q)*.28;s.push(C+T*Y-D*N,R+re+ne*te,L+D*Y+T*N);let P=te<0?.89:1.06;a.push(ee.r*P,ee.g*P,ee.b),c.push(C,R,L,q*K)};for(let Y of u)$(0,0,Y*G*.12,f,0);for(let Y of u)$(.23*F,.41*B,Y*G*.89,J,.33);for(let Y of u)$(.56*F,.755*B,Y*G*.53,oe,.66);$(F,U,0,Z,1);for(let Y=ae;Y<ae+4;Y+=2)p.push(Y,Y+2,Y+1,Y+1,Y+2,Y+3);p.push(ae+4,ae+6,ae+5)}}if(r){let{N:l,x0:m,z0:x,cw:g,ch:z,h:S}=r,w=.0225;for(let v=0;v<l-1;v++)for(let b=0;b<l-1;b++){let y=b+l*v,E=S[y],f=S[y+1],_=S[y+l],M=m+(b+.5)*g,k=x+(v+.5)*z;E<w!=f<w&&d(M+g*(w-E)/(f-E),k),E<w!=_<w&&d(M,k+z*(w-E)/(_-E))}}return Fs(s,a,c,p,t,"path_grass")}function Fs(e,t,n,o,r,s,a=null){let c=new Ve;c.setAttribute("position",new Ge(e,3)),c.setAttribute("color",new Ge(t,3)),c.setAttribute("baseAndT",new Ge(n,4)),c.setIndex(o);let p=new Float32Array(e.length);for(let i=1;i<p.length;i+=3)p[i]=1;c.setAttribute("normal",new ye(p,3));let u=new St({side:Ke,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let h=new Ae(c,u);return h.name=s,h}var{sin:qn,cos:Nr,PI:y2,hypot:Kx,sqrt:Xx}=Math,Hl=2*y2,x2=[9,17],g2=[6,18],Yx=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function Zx([e,t,n,o]){let r=e?bu:wu,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],c=r[s+1],p=Kx(c[0]-a[0],c[1]-a[1])||1,u=n*(vu(t*18,e)*.92+.2+o);return[a[0]-(c[1]-a[1])/p*u,a[1]+(c[0]-a[0])/p*u]}var Cl=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function w2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let m=Math.imul(r^r>>>15,1|r);return m=m+Math.imul(m^m>>>7,61|m)^m,((m^m>>>14)>>>0)/4294967296},a=[],c=[],p=[],u=[],h=(m,x,g,z,S,w)=>(a.push(m,x,g),c.push(...z),p.push(...S,w),a.length/3-1),i=0,d=0;for(let m of Yx){let[x,g]=Zx(m),z=m[4],S=Math.round(z*z*(o?520:1050));for(let w=0;w<S;w++){let v=Xx((w+.5)/S),b=w*2.39996+.5*s(),y=1+.22*qn(3*b+x)+.12*qn(5*b+g),E=x+z*v*y*Nr(b)*1.2,f=g+z*v*y*qn(b),_=e(E,f);if(_==null||_<.1||n(E,f,.06))continue;let M=v<.8&&s()<.035,k=(M?.12:.02+.058*(1-v*v))*(.8+.4*s()),T=[E,_,f],D=s()*Hl,W=.86+.28*s(),H=s()<.1?1:0,C=.035*Nr(D),L=.035*qn(D),A=E+C,R=_+k,B=f+L,F=h(E-.0022*qn(D),_-.01,f+.0022*Nr(D),[.05,.11,.035],T,0),G=h(E+.0022*qn(D),_-.01,f-.0022*Nr(D),[.05,.11,.035],T,0),U=h(A,R,B,[.17,.3,.09],T,.5);if(u.push(F,G,U),M){d++;let Y=.0125,re=3,te=7,ee=a.length/3;for(let q=0;q<=re;q++)for(let N=0;N<te;N++){let P=q/re*y2*.92,O=N/te*Hl+q*.45,Q=Y*qn(P+.06)*(1+.2*((N+q)%2)),se=q/re;h(A+Q*Nr(O),R+Y*(1-Nr(P))-.004,B+Q*qn(O),[.52+.28*se,.42+.32*se,.36+.26*se],T,.5)}for(let q=0;q<re;q++)for(let N=0;N<te;N++){let P=ee+q*te+N,O=ee+q*te+(N+1)%te;u.push(P,O,P+te,O,O+te,P+te)}continue}i++;let K=(.036+.017*s())*(1-.18*v),Z=.1+.22*s(),J=Oi(E,f),oe=(Y,re,te)=>[Y*W*(.4+.34*J),re*W*(.58+.3*J),te*W*(.95+.1*J)],ae=oe(.145,.265,.06),ne=oe(.262+.05*H,.425,.1-.02*H),$=oe(.34,.49,.19);for(let Y=0;Y<3;Y++){let re=D+Y/3*Hl+.12*(s()-.5),te=Nr(re),ee=qn(re),q=(O,Q,se,fe)=>h(A+K*(te*Q-ee*O),R+K*se,B+K*(ee*Q+te*O),fe,T,.5),N=a.length/3,P=q(0,.52,Z*.52-.1,$);for(let[O,Q]of Cl)q(O,Q,Z*Q+.22*Math.abs(O)-.16*Q*Q,Q<.05?ae:ne);for(let O=0;O<Cl.length;O++)u.push(P,N+1+O,N+1+(O+1)%Cl.length)}}}let l=Fs(a,c,p,u,t,"path_clover",o?g2:x2);return l.userData.within=(o?g2:x2)[1],l.userData.leaves=i,l.userData.heads=d,l}var vr={x:-7.86,z:-19.78,half:[.622,2.778]};function Qx(e,t){let n=e-vr.x,o=t-vr.z;return Math.hypot(Bl(0,Vn(.849*n+.529*o)-vr.half[0]),Bl(0,Vn(.529*n-.849*o)-vr.half[1]))}function Jx(e,t,n){let o=Qx(e,t),r=Gn(1,Bl(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of Su)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*Gn(1,o/.45))}var{min:Gn,max:Bl,abs:Vn,sin:Zo,cos:Sn,sqrt:T0,PI:A0}=Math,eg=.62;function Wl(e,t){return Vn(e-Dn.x)<Dn.w/2+.2&&t>0||Vn(e-1.466)<1.16&&t<-7?0:t>0&&Gn(Vn(e+1.921),Vn(e-5.838))<.62?.55:1}var tg=[new qe(9075524),new qe(15519882)],R0=[new qe(2050616),new qe(4160076)],og=[new qe(2906680),new qe(7117388)],ng=[new qe(3959354),new qe(10927458)],Or=(e,t,n)=>{let o=Oi(e,t);return n<.25+.62*(1-o)?n<.55*(1-o)?R0:og:ng},rg=[28,44];function Ns(e,t,n=t){let o=[],r=[],s=[],a=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function p(h,i,d,l,m,x,g,z,[S,w],v,b=!1){let y=o.length/3,E=-m,f=l,_=.86+.28*c(),M=(D,W)=>{let H=z*D*D,C=g*W*(D<.01?.45:1),L=S.clone().lerp(w,b?Gn(1,D*1.7):D**1.2);o.push(h+l*H+E*C,i+x*D*(1-.13*D*z/x),d+m*H+f*C);let A=_*(W<0?.9:1.05)*(.78+.22*Gn(1,D*2.4));r.push(L.r*A,L.g*A,L.b*A),s.push(h,i,d,D*v)},k=b?t?[[0,1],[.36,1],[.76,.66]]:[[0,1],[.2,.84],[.42,1],[.66,.86],[.86,.46]]:n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[D,W]of k)M(D,-W),M(D,W);M(1,0);let T=y+k.length*2-2;for(let D=y;D<T;D+=2)a.push(D,D+2,D+1,D+1,D+2,D+3);a.push(T,T+2,T+1)}return{rand:c,blade:p,sown:(h,i,d=t?rg:null)=>{let l=Fs(o,r,s,a,h,i,d),m=l.geometry.index;return l.userData.lod={near:m,far:new ye(new m.array.constructor(0),1),on:"near"},l}}}function b2(e,t,n,o=!1,r=!1,s=[]){let a=new Re().fromArray(n).invert(),c=new j,p=new j,{rand:u,blade:h,sown:i}=Ns(4127,o,!0),{x:[d,l],z:[m,x]}=lt,g=(w,v,b,y,E,f,_,M,k=!0)=>{c.set(w,0,v).applyMatrix4(a);let T=e(c.x,c.z),D=T+Pc(c.x,T,c.z,n)-.03;p.set(b,0,y).transformDirection(a),h(c.x,D,c.z,p.x,p.z,E,f*(o?1.25:1),E*_,M??Or(c.x,c.z,u()),Gn(.42,T0(E)*.62),k)};for(let[w,v,b,y,E,f,_]of[[d,x,1,0,0,1,l-d],[d,m,1,0,0,-1,l-d],[d,m,0,1,-1,0,x-m],[l,m,0,1,1,0,x-m]]){let M=(T,D)=>[w+b*T+E*D,v+y*T+f*D],k=T=>.5+.3*Zo(T*2.3+w*3+v)+.2*Zo(T*5.9+v*2);for(let T=-.04;T<_+.04;T+=(o?.05:.03)*(.5+u())){let[D,W]=M(T,.005+.1*u()),H=Wl(D,W),C=(u()-.5)*2.5,L=k(T);H&&g(D,W,E*Sn(C)+b*Zo(C),f*Sn(C)+y*Zo(C),.07+.115*L*L*(.4+u())+.035*u(),.01+.008*u(),.45+.6*u(),u()<.72?R0:null)}for(let T=.3*u();T<_;T+=.3+1.05*u()*u()+.25*u()){let[D,W]=M(T,.03+.1*u()),H=Wl(D,W),C=u()*u(),L=3+Math.round(5*C+1.5*u()),A=(.18+.24*C)*(.55+.45*H),R=u()<.12,B=(u()-.5)*.9;if(H)for(let F=0;F<L;F++){let G=(F+.5)/L-.5,U=B+G*A0*.8+(u()-.5)*.3,K=R&&F===1,Z=A*(1-.9*G*G)*(.78+.4*u())*(K?1.3:1),J=.1*G*(1+C);g(D+b*J,W+y*J,E*Sn(U)+b*Zo(U),f*Sn(U)+y*Zo(U),Z,K?.0032:.0085+.0065*u(),K?.22:.42+.8*Vn(G)+.25*u(),K?tg:null,!K)}}for(let T=0,D=Math.round(_*(o?9:14));T<D;T++){let W=-.5+(_+1)*u(),H=.12+eg*u(),[C,L]=M(W,H),A=2*A0*u(),R=u();!Wl(C,L)||f>0&&Vn(C-Dn.x)<Dn.w/2+.4+.5*H||f<0&&Vn(C-1.466)<1.3||g(C,L,Sn(A),Zo(A),(.13+.15*R)*(.7+.55*H),.0075+.006*R,.4+.6*u(),null)}}let z=5167,S=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;if(o)for(let w=0;w<110;w++){let v=w%2?1:-1,b=w%10<2,y=b?.78+.46*S():.955+.36*S(),E=1.466+v*y,f=m-.012-(b?.045:.72)*S(),_=S()*(b?.3:1.1),M=S();c.set(E,0,f).applyMatrix4(a);let k=e(c.x,c.z),T=k+Pc(c.x,k,c.z,n)-.03,D=.1+.1*M;p.set(v*Sn(_),0,-Math.abs(Zo(_))).transformDirection(a),h(c.x,T,c.z,p.x,p.z,D,(.0065+.005*M)*1.45,D*(.35+.55*S()),Or(c.x,c.z,S()),Gn(.42,T0(D)*.62),!0)}if(r)for(let w=0,v=o?1700:2500;w<v;w++){let b=(2*u()-1)*(vr.half[0]+.8),y=(2*u()-1)*(vr.half[1]+.8),E=vr.x+.849*b+.529*y,f=vr.z+.529*b-.849*y,_=2*A0*u(),M=u(),k=u(),T=u(),D=e(E,f),W=Jx(E,f,D);if(!W)continue;let H=W*(.1+.13*k);h(E,D-.012,f,Sn(_),Zo(_),H,(.0058+.005*k)*(o?1.3:1),H*(.4+.6*T),Or(E,f,M),Gn(.42,T0(H)*.62),!0)}for(let[w,,v]of s)for(let b=0,y=o?20:28;b<y;b++){let E=2*A0*(b+u())/y,f=.08+.115*u()*u(),_=w+f*Sn(E),M=v+f*Zo(E),k=(.07+.12*u())*(1.1-1.6*(f-.08))*(.88+.24*Sn(E-3.6)),T=u();h(_,e(_,M)-.03,M,Sn(E+.5*(u()-.5)),Zo(E+.5*(u()-.5)),k,(.0062+.0056*u())*(o?1.25:1),k*(.36+.6*u()),Or(_,M,T),Gn(.42,T0(k)*.62),!0)}return i(t,"wall_grass")}var{hypot:Os,min:Ir,max:Is,sqrt:Pl}=Math,S2=[.866,.5],ag=[12,20],sg=[new qe(8747584),new qe(14206592)];function ig(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=p=>{if(s[p]!==s[p]){let u=e[p*3+1];s[p]=u>Zt[1]+1.2?9:u-(n(e[p*3],e[p*3+2])??u-9)}return s[p]},c=0;for(let p=0;p<t.length;p+=3){let u=[t[p],t[p+1],t[p+2]],h=u.map(a);if(Ir(...h)>.012||Is(...h)<.012)continue;let i=[];for(let b=0;b<3;b++){let y=u[b],E=u[(b+1)%3],f=h[b]-.012,_=h[(b+1)%3]-.012;if(f<0==_<0)continue;let M=f/(f-_);i.push([0,1,2].map(k=>e[y*3+k]+M*(e[E*3+k]-e[y*3+k])))}if(i.length<2)continue;let[d,l,m]=u.map(b=>[e[b*3],e[b*3+1],e[b*3+2]]),x=l.map((b,y)=>b-d[y]),g=m.map((b,y)=>b-d[y]),z=x[1]*g[2]-x[2]*g[1],S=x[0]*g[1]-x[1]*g[0],w=Os(z,S);if(w<1e-9)continue;z/=w,S/=w;let v=Os(i[1][0]-i[0][0],i[1][2]-i[0][2]);for(c+=v;c>=o;c-=o){let b=v?Ir(1,Is(0,1-c/v)):0;r.push([i[0][0]+b*(i[1][0]-i[0][0]),i[0][2]+b*(i[1][2]-i[0][2]),z,S])}}return r}function M2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=Ns(8271,o),c=ig(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.044);for(let[u,h,i,d]of c){let l=Os(u-Zt[0],h-Zt[2]),m=Ir(1,Is(0,(l-.75)/.8)),x=i*S2[0]+d*S2[1],g=1+(r()<.45+.55*m?1:0)+(r()<.55*m?1:0);if(!(r()<.26*(1-m)))for(let z=0;z<g;z++){let S=.004+.05*r()*r(),w=.05*(r()-.5),v=u+i*S-d*w,b=h+d*S+i*w,y=t(v,b);if(y==null)continue;let E=r()<.16+.34*m?-1:1,f=(r()-.5)*1.5,_=Os(E,f),M=(i*E-d*f)/_,k=(d*E+i*f)/_,T=(.06+.075*r()+.05*m*r())*(E<0?.85:1),D=(.006+.0048*r())*(o?1.3:1);s(v,y-.012,b,M,k,T,D,T*(.4+.55*r()),r()<.015?sg:x+.5*(r()-.5)>.05?Or(v,b,.62*r()):R0,Ir(.3,Pl(T)*.5),!0)}}for(let u=0,h=o?29:60;u<h;u++){let i=6.2832*r(),d=.62+1.35*Pl(r()),l=Zt[0]+d*Math.cos(i),m=Zt[2]+d*Math.sin(i),x=3+(r()*3|0),g=6.2832*r(),z=r();for(let S=0;S<x;S++){let w=g+(S/x-.5)*2.4+.3*r(),v=l+.035*Math.cos(w),b=m+.035*Math.sin(w),y=t(v,b),E=(.075+.085*z)*(.75+.5*r());y!=null&&s(v,y-.012,b,Math.cos(w),Math.sin(w),E,(.007+.005*r())*(o?1.3:1),E*(.45+.5*r()),Or(v,b,.75*r()),Ir(.3,Pl(E)*.5),!0)}}let p=a(n,"root_grass",ag);return p.userData.points=c.length,p}function E2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>Zt[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let c=Ir(1,Is(0,(Os(n.getX(r)-Zt[0],n.getZ(r)-Zt[2])-.5)/.6));o.setW(r,Ir(1,Is(0,(s-a)/(.13+.07*c))))}o.needsUpdate=!0}var _2=e=>[[7314e3,11586674],[6525512,9680990]].map(([t,n])=>[new qe(t).multiplyScalar(1+.5*e),new qe(n).multiplyScalar(1+.7*e)]),cg=_2(.42),lg=_2(.06),{min:z2,max:Fl,sin:fg,cos:ug,sqrt:dg,PI:mg}=Math,Ga={f:[-3.1,3.2],r:[-3.2,2.6]};function pg(e,t,n){let{things:o,feet:r,edge:s}=w0(e,t),a=z2(1,Fl(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*z2(1,Fl(0,(s+.3)/.55)))*(r<0?.55:1)}function k2(e,t,n=!1){let{rand:o,blade:r,sown:s}=Ns(7841,!0),a=n?8200:14500;for(let c=0;c<a;c++){let p=Xe.x+Ga.f[0]+(Ga.f[1]-Ga.f[0])*o(),u=Xe.z+Ga.r[0]+(Ga.r[1]-Ga.r[0])*o(),h=2*mg*o(),i=o(),d=o(),l=o(),m=o(),x=e(p,u),g=x==null?0:pg(p,u,x);if(!g||m>1.1-4*Fl(0,w0(p,u).edge))continue;let z=g*(.065+.065*d);r(p,x-.006,u,ug(h),fg(h),z,(.0064+.005*d)*(n?1.4:1),z*(.36+.6*l),(w0(p,u).edge<-.24+.16*m?cg:lg)[i>.45?0:1],.3*dg(z),!0)}return s(t,"camp_grass")}var T2=`


float sideDabs(vec2 p, float px) {
  vec2 at = (p - vec2(5.35, 1.95)) / vec2(1.75, 1.70); at = vec2(at.x + .30 * at.y, at.y); float heap = exp(-dot(at, at));
  float way = .5 * (hwNoise(p * .9 + vec2(0., 4.)) - .5), cloud = .62 * hwNoise(vec2(p.x * .62 + way, p.y * .95 - way)) + .38 * hwNoise(vec2(p.x * 1.7 + 9., p.y * 2.3 + way));
  return (.032 + .37 * heap) * (.35 + 1.3 * cloud) * smoothstep(.10, .45, p.y);
}
`;var hg=zo.has("house"),A2={front:4.24,rear:4.28};function R2(e,t,n,o,r,s,a){let c=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),p={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:a,uWallSun:Ci,uNoSun:Wi,uLimeTile:ma.lime,uWallTile:xo,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:uo.rect,uHwOpenSpan:uo.span,uHwOpenNo:uo.no,uHwOpenKind:uo.kind};gs.sun=o,gs.live=a,e.onBeforeCompile=u=>{Object.assign(u.uniforms,p),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint,uWallSun; uniform vec3 uGableMedian; uniform float uNoSun; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+Ii+Di+fr+Dd+ha+T2+id+Xc+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      if(uShLite<1.5&&meld>0.) light=mix(light,turnedLight(light,vPlasterLocal),smoothstep(.0,.15,meld)*(1.-smoothstep(.014,.030,length(fwidth(vPlasterLocal.xy)))));

      float cast_=0.; if(uShLite<1.5&&wall<.5&&vPlasterLocal.y<.5*(uWearBounds.y+uWearBounds.w)&&light>.02){ vec2 at_=vec2(vPlasterLocal.x,vPlasterLocal.z); float px_=max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal)));
        cast_=castShade(at_,0.,px_,uWallSun)*(1.-smoothstep(.0,.8,meld))*smoothstep(.0,.5,light); }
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

      float rain_=0., worn_=0., crack_=0.;
      ${Hd}
      vec3 lamp_=porchLight(vec3(q.x,vPlasterLocal.z,-vPlasterLocal.y),vec3(0.,0.,-1.),1./gl_FragCoord.w)*(behind*long_*(1.-.8*light))*vec3(.60,.54,.46)*mix(vec3(1.),pigment,.5); outgoingLight+=lamp_;

      vec2 coat_; { vec4 B=uWearBounds; vec2 span=B.zw-B.xy; float west=step(q.x,.5*(B.x+B.z));


        vec2 mid_=.5*(B.xy+B.zw), walk=q, in_=max(vec2(0.),vec2(.30)-(.5*span-abs(q-mid_)));
        if(min(in_.x,in_.y)>0.){ vec2 turned=.60*atan(in_,in_.yx)/1.570796; walk+=sign(q-mid_)*(wall>.5?vec2(0.,turned.y-in_.y):vec2(turned.x-in_.x,0.)); }
        float round_=wall>.5?mix(walk.y-B.y,span.y+span.x+B.w-walk.y,west):mix(walk.x-B.z,span.y+B.z-walk.x,behind);
        round_*=43.2/(2.*(span.x+span.y));
        coat_=vec2(round_,vPlasterLocal.z); }


      float shaded=1.-uWallSun*light;

      float slate_=mix(wall*(1.-meld),wall>.5?1.-.25*meld:.75*meld,uNoSun);
      if(slate_>0.){ float own=slate_*shaded; vec2 side_=vec2(q.y-uWearBounds.y+(q.x>.5*(uWearBounds.x+uWearBounds.z)?17.:0.),vPlasterLocal.z);
        outgoingLight*=mix(vec3(1.),vec3(.35,.393,.382)*mix(vec3(1.),vec3(1.46,1.53,1.64),mix(sideDabs(side_,max(fwidth(side_.x),fwidth(side_.y))),.4,meld*uNoSun)),own); }

      outgoingLight*=mix(vec3(1.),vec3(.88,.825,.75),behind*long_);


      { float near_=max(.42*around,wall*(1.-meld))*(1.-light)*(1.-smoothstep(.0,.05,dot(lamp_,eye_)));
        vec3 air_=mix(mix(vec3(1.20,1.10,.70),vec3(1.02,.96,1.13),smoothstep(.0,.36,up_)),vec3(.86,.97,1.34),smoothstep(.24,1.,up_));

        air_=mix(air_,mix(mix(vec3(1.13,1.14,.63),vec3(1.0,.985,1.10),smoothstep(.0,.42,up_)),vec3(.80,.97,1.46),smoothstep(.20,.95,up_)),wall*(1.-meld));
        outgoingLight=mix(outgoingLight,dot(outgoingLight,eye_)*air_/dot(air_,eye_),.80*near_); }

      if(uShLite<1.5) outgoingLight*=paintedWall(coat_,vec2(dot(key,vec3(n.z,0.,-n.x)),key.y),light*(1.-.7*cast_),max(length(dFdx(vPlasterLocal)),length(dFdy(vPlasterLocal))),rain_,worn_,crack_);
      if(cast_>0.) outgoingLight*=castTone(cast_,vPlasterLocal.z);


      outgoingLight=mix(outgoingLight,vec3(.046,.027,.017),behind*longWall*smoothstep(4.44,4.48,vPlasterLocal.z));
      ${hg?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${A2.rear},${A2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var vg={z:.958,top:4.55},xg={z:.99,top:4.538};function L2({v:e,tri:t,grain:n}){let o=Uo[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,c=(d,l,m,x,g)=>{t(d,l,m,g),t(d,m,x,g)};function p(d,l,m,x,g,z,S,w,v,b,y=!1){let E=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,T])=>{let D=k*g/2,W=T*z/2,H=d(l+D,m+W,x+M);return H.uv=y?[W+m,D+l+M,.8]:[D+l,W+m+M,.8],H}),f=E(0),_=E(S);n(M=>M.uv),c(..._,w),c(...f.slice().reverse(),v);for(let M=0;M<4;M++){let k=(M+1)%4;c(f[M],f[k],_[k],_[M],M===2?b:v)}n(null)}function u(d,l){let m=-6.91+.558*l,x=4.218,g=.683*l,z=(f,_=0)=>{let M=.043-_;return[d(m-M,x+_,f),d(m+M,x+_,f),d(m+M,x+.144,f),d(m-M,x+.144,f)]},S=z(.01),w=z(.244),v=z(.25,.005);for(let f of[0,1,3]){let _=(f+1)%4;n(M=>[M.z+g,(f?M.y:M.x)+.59*g,.8]),c(S[f],S[_],w[_],w[f],a),c(w[f],w[_],v[_],v[f],s)}let b=.33*Math.sin(l*2.64);n(f=>{let _=f.x-r-m,M=_/.038+b;return[g+1.6*_,.37*g+.87*(f.y-x)-.016*M*M,.9]});let y=v[0],E=v[3];for(let f=1;f<=4;f++){let _=v[0].clone().lerp(v[1],f/4),M=v[3].clone().lerp(v[2],f/4);c(y,_,M,E,s),y=_,E=M}n(null)}function h(){let d=(l,m,x)=>e(r+l,m,o.hinge[1]+x);for(let l=0;l<23;l++)u(d,l);i(e,vg)}function i(d,{z:l,top:m}){let x=-5.355,g=0;for(;x<8.285;){let z=Math.min(.36+.13*(.5+.5*Math.sin(g*2.39)),8.285-x),S=m+.006*Math.sin(g*1.73),w=.004*Math.sin(g*3.1+.6);p(d,x+z/2,(S+m-.08)/2,l-.03+w,z+.001,S-m+.08,.03,[10324588,10982517,9732452][g%3],8219731,11574396),x+=z,g++}p(d,1.465,m-.041,l-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>i((d,l,m)=>e(2.93-d,l,-7.025-m),xg)}}function D2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Un={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Va={v:.508,height:.056,run:.42};function H2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let c=0;c<o.count;c+=3){let p=[o.getX(c),o.getX(c+1),o.getX(c+2)],u=p.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&n.getY(h)>.74&&n.getY(h)<.775);p.forEach(h=>(u?r:s).add(h))}let a=0;for(let c of r)if(!s.has(c)){let p=t.getX(c),u=t.getY(c),h=t.getZ(c),i=u+.8167*Math.abs(h+3.5125)-8.057,d=Math.min(1,Math.max(0,p<0?-4.98-p:p-7.91)/.4);n.setXY(c,h*Va.run,Va.v+Va.height*Math.min(1,Math.max(0,d>.9?.5+i*3.2:d*.5))),a++}return{count:a,shared:r.size-a}}function C2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=d=>{let l=t.getX(d),m=t.getY(d),x=t.getZ(d);return(l<Un.x[0]||l>Un.x[1])&&m>Un.y[0]&&m<Un.y[1]&&x>Un.z[0]&&x<Un.z[1]},s=d=>t.getX(d)>7.89&&t.getY(d)>.004&&t.getY(d)<.09&&t.getZ(d)>-5.85&&t.getZ(d)<-4.57,a=d=>t.getX(d)>7.88&&t.getX(d)<7.915&&t.getZ(d)>.705&&t.getZ(d)<.74&&t.getY(d)>3.9&&t.getY(d)<4.74,c=new Set,p=new Set,u=0,h=0;for(let d=0;d<o.count;d+=3){let l=[o.getX(d),o.getX(d+1),o.getX(d+2)];if(l.every(s)){for(let x=1;x<3;x++)o.setX(d+x,l[0]);u++}if(l.every(a)){for(let x=1;x<3;x++)o.setX(d+x,l[0]);h++}let m=l.every(r)?c:p;l.forEach(x=>m.add(x))}let i=0;for(let d of c)if(!p.has(d)){let l=t.getX(d),m=t.getY(d),x=t.getZ(d);n.setXY(d,(l+x)*Va.run,Va.v+Va.height*(m-Un.y[0])/(Un.y[1]-Un.y[0])),i++}return{count:i,shared:c.size-i,planks:u,ribbons:h}}function W2(e,t,n,o=[],r=!1){let s=(S,w,v)=>new e.Vector3(S,w,v),a=[],c=[],p=[],u=null;function h(S,w,v,b){let y=new e.Color(b);for(let E of[S,w,v])a.push(E.x,E.y,E.z),c.push(y.r,y.g,y.b),u?p.push(...u(E)):p.push(0,0,0)}function i(S,w,v,b){let y=w.clone().sub(S).normalize(),E=y.clone().cross(Math.abs(y.z)<.9?s(0,0,1):s(0,1,0)).normalize(),f=y.clone().cross(E),_=M=>E.clone().multiplyScalar(v*Math.cos(M*Math.PI/3)).addScaledVector(f,v*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let k=_(M),T=_(M+1),D=S.clone().add(k),W=w.clone().add(k),H=S.clone().add(T),C=w.clone().add(T);h(D,H,W,b),h(H,C,W,b),h(w,W,C,b)}}function d(S){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(a,3)),w.setAttribute("color",new e.Float32BufferAttribute(c,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let v=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(p,3)),v.customProgramCacheKey=()=>"painted-sills",v.onBeforeCompile=y=>{y.uniforms.uWoodTile=xo,y.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),y.fragmentShader=hn+`varying vec3 vMill;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,woodPaint(diffuseColor.rgb*vec3(1.55,1.46,1.26),vMill.xy,0.,.55,max(length(dFdx(vMill)),length(dFdy(vMill)))),vMill.z);`)},t(v),Aa(v);let b=new e.Mesh(w,v);return b.name=S,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let l=S=>{let w=S.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},m=0;function x(S,w,v,{door:b,pair:y,wall:E,underEave:f,sunk:_=0}){let M=w/2,k=v/2,T=b?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function W(A,R,B,F,G,U,K,Z=D){let J=G/2,oe=Math.min(.011,J*.42),ae=[[-J,U],[-J,K-oe],[-J+oe,K],[J-oe,K],[J,K-oe],[J,U]],ne=++m*.381;function $(te){return ae.map(([ee,q])=>{let N=A?S(R+ee,B+te,q):S(R+te,B+ee,q);return N.boardUV=[te+ne,ee+q*.46+ne*.37,1],N})}let Y=$((A?-1:1)*F/2),re=$((A?1:-1)*F/2);u=te=>te.boardUV;for(let te=0;te<5;te++)h(Y[te],Y[te+1],re[te],Z[te]),h(re[te],Y[te+1],re[te+1],Z[te]),te>0&&te<5&&(h(Y[0],Y[te],Y[te+1],6047541),h(re[0],re[te],re[te+1],7559744));u=null}let H=[3615524,7821113,5325358,8874305,4272676],C=M+(b?.006:-.025),L=2*(C+T);for(let A of[-1,1]){let R=A*(C+T/2);W(!0,R,0,v,T,-.028,.053-_),W(!0,A*(C+.008),0,v,.016,.049,.067,H);for(let B of[k-.072,.082-k])i(S(R,B,.05),S(R,B,.058),.007,5193004)}if(f)E==="front"?(W(!1,0,k+.028,L,.056,-.026,.065),m+=2,W(!1,0,k+.064,L+.056,.022,.008,.094,H)):(m+=3,W(!1,0,k+.069,L+.104,.022,.008,.118,H));else{if(W(!1,0,k+.031,L,.062,-.026,.064),W(!1,0,k+.069,L+.044,.018,-.019,.077,H),W(!1,0,k+.095,L+.106,.034,-.025,b?.16:.108),y&&W(!0,0,0,v,.082,-.012,.063),b||y)return;W(!1,0,k+.117,L+.119,.013,.008,.116,H)}for(let A of[-k*.685,k*.67]){let R=C-.011;i(S(R,A-.042,.071),S(R,A+.042,.071),.012,5784622),i(S(R,A+.028,.071),S(R,A+.043,.071),.013,12095838)}if(E==="front"){W(!1,0,-k-.026,L,.055,-.026,.053);return}W(!1,0,-k-.063,L-.071,.072,-.032,.054,H),W(!1,0,-k-.015,L+.102,.049,-.036,.157),W(!1,0,-k-.047,L+.067,.017,.021,.135,H);for(let A of[-1,1]){let R=A*(M-.053),B=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],F=K=>B.map(([Z,J])=>S(R+K*.025,Z-k,J)),G=F(-1),U=F(1);for(let K=1;K<G.length;K++)h(G[K-1],U[K-1],G[K],5323305),h(U[K],U[K-1],G[K],6769974),K>1&&(h(G[0],G[K-1],G[K],5654063),h(U[0],U[K-1],U[K],8480330))}}let g=L2({v:s,tri:h,grain:S=>{u=S}}),z={};for(let S of[...o].sort((w,v)=>l(w).localeCompare(l(v)))){let D=function(H,C,L,A,R){let B=L*.5,F=[[-A,-.003],[-A,R-.005],[-A*.65,R],[A*.65,R],[A,R-.005],[A,-.003]],G=F.map(([Z,J])=>H?T(C+Z,-B,J):T(-B,C+Z,J)),U=F.map(([Z,J])=>H?T(C+Z,B,J):T(B,C+Z,J)),K=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let Z=0;Z<5;Z++)h(G[Z],G[Z+1],U[Z],K[Z]),h(U[Z],G[Z+1],U[Z+1],K[Z])},w=l(S),v=z[w]??={start:a.length/3,count:0};if(!v.count&&r&&w!=="gable"){w==="front"?g.porch():g.rear();let H=Uo[w==="front"?0:1];x((C,L,A)=>s((H.x[0]+H.x[1])/2+H.side*C,(H.y[0]+H.y[1])/2+L,H.hinge[1]+H.side*A),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:w==="rear"?.035:0})}let b=S.geometry.boundingBox,y=b.getCenter(s()),E=b.getSize(s()),f=E.z>E.x,_=f?s(Math.sign(y.x-1.47),0,0):s(0,0,Math.sign(y.z+3.52)),M=s(0,1,0).cross(_),k=Math.max(E.x,E.z),T=(H,C,L)=>y.clone().addScaledVector(M,H).addScaledVector(_,L).setY(y.y+C);o0(b)?D(!0,-.415*k,.93*E.y,.026*k,.012):(i(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),i(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),D(!0,0,.94*E.y,.016*k,.026),D(!1,0,.91*k,.009*E.y,.02));for(let H of[-1,1])D(!0,H*.452*k,.94*E.y,.012*k,.022),D(!1,H*.462*E.y,.92*k,.008*E.y,.023);w==="rear"&&y.y<2.4&&y.x>3?y.x<4.666&&x((H,C,L)=>T(H-k*.5,C,L),2*k,E.y,{pair:!0}):x(T,k,E.y,{wall:w,underEave:!f&&y.y>2.4}),v.count=a.length/3-v.start}a.length&&(d("window_beads").userData.sashRanges=z)}var{sin:Qo,cos:qr,PI:Mn,min:Ua,max:L0,hypot:B2}=Math,Nl=2*Mn,N2=100,O2=200,gg={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Ye=gg,Ol={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},I2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function q2(e,t){let[n,o]=I2(t),r=(u,h,i)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*i],s=[],a=e.count;e.shift=u=>{let h=r(...u);return s.push(h),h};function c(u,h){let i=e.index.length,d=r(...u);h();let l=0;for(let m=i;m<e.index.length;m+=3){let[x,g,z]=[0,1,2].map(S=>s[e.index[m+S]-a].map((w,v)=>w-d[v]));l+=x[0]*(g[1]*z[2]-g[2]*z[1])+x[1]*(g[2]*z[0]-g[0]*z[2])+x[2]*(g[0]*z[1]-g[1]*z[0])}if(l<0)for(let m=i;m<e.index.length;m+=3){let x=e.index[m+1];e.index[m+1]=e.index[m+2],e.index[m+2]=x}}function p(u,[h,i],d,l,{r:m=.005,id:x=1,kind:g=Ye.wood,edges:z=[g,g],rows:S=4,dip:w=0,ends:v=!0}={}){let b=(d[0]+d[1])/2,y=(d[1]-d[0])/2,E=(h+i)/2,f=(W,H)=>w&&H>b?w*L0(0,1-((W-E)/(.4*(i-h)))**2)**2:0,_=(W,H,C)=>{let L=H-f(W,H);return u==="y"?[H,W,C]:[W,L,C]},M=m>0,k=M?[[[d[0]+m,l[1]],[d[1]-m,l[1]],g],[[d[1]-m,l[1]],[d[1],l[1]-m],Ye.arris],[[d[1],l[1]-m],[d[1],l[0]+m],z[1]],[[d[1],l[0]+m],[d[1]-m,l[0]],Ye.arris],[[d[1]-m,l[0]],[d[0]+m,l[0]],g],[[d[0]+m,l[0]],[d[0],l[0]+m],Ye.arris],[[d[0],l[0]+m],[d[0],l[1]-m],z[0]],[[d[0],l[1]-m],[d[0]+m,l[1]],Ye.arris]]:[[[d[0],l[1]],[d[1],l[1]],g],[[d[1],l[1]],[d[1],l[0]],z[1]],[[d[1],l[0]],[d[0],l[0]],g],[[d[0],l[0]],[d[0],l[1]],z[0]]],T=([W,H])=>[Ua(d[1]-m,L0(d[0]+m,W)),Ua(l[1]-m,L0(l[0]+m,H))],D=M?[[h,h+m,1,0],[h+m,i-m,S],[i-m,i,1,1]]:[[h,i,S]];e.id=x,c(_(E,b,(l[0]+l[1])/2),()=>{for(let[W,H,C]of k)for(let[L,A,R,B]of D)e.net(R,1,(F,G)=>{let U=[W[0]+(H[0]-W[0])*F,W[1]+(H[1]-W[1])*F],K=L+(A-L)*G;(B===0&&G===0||B===1&&G===1)&&(U=T(U)),e.put(_(K,...U),K-E,U[0]-b,B===void 0?C:Ye.arris)});if(v)for(let W of[h,i])e.net(1,1,(H,C)=>e.put(_(W,d[0]+m+H*2*(y-m),l[0]+m+C*(l[1]-l[0]-2*m)),H*2*y,C*(l[1]-l[0]),Ye.end));if(v){let W=e.index.length;for(let H=W-6;H<W;H+=3){let C=e.index[H+1];e.index[H+1]=e.index[H+2],e.index[H+2]=C}}})}return{W:n,H:o,at:r,solid:c,stock:p}}function P2(e,t,n){let{a:o,y:r,w:s,tall:a}=e,c=s+n;if(!a)return Array.from({length:t+1},(h,i)=>[o+c*qr(i/t*Nl),r+c*Qo(i/t*Nl)]);let p=Array.from({length:t-5},(h,i)=>[o+c*qr(i/(t-6)*Mn),r+.04+c*Qo(i/(t-6)*Mn)]),u=r-a-n;return[...p,p.at(-1),[o-c,u],[o-c,u],[o+c,u],[o+c,u],p[0]]}function yg(e,t,n){let o=Ol[t.id],{W:r,H:s,solid:a,stock:c}=q2(e,t),p=-Cc,u=0;o.planks.forEach((g,z)=>{let S=z===o.planks.length-1,w=S?r:u+g,v=.0011*Qo(z*2.4+1);c("y",[.004,s],[u,w],[p-v,v],{r:n?.0058:0,id:z+1,edges:[z?Ye.dark:Ye.wood,S?Ye.wood:Ye.dark],rows:4}),u=w});for(let[g,z]of o.straps.entries()){c("a",[.046,r-.046],[z-o.ledge,z+o.ledge],[p-.03,p+.001],{r:n?.009:0,id:8+g,rows:4});let S=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=n?S:S.filter((v,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+g,a([.11,z,-.002],()=>{for(let v=0;v<(n?4:1);v++)e.net(w.length-1,1,(b,y,E,f)=>{let[_,M]=w[f],k=Ua(.0042,M*.45),T=.0062-.0016*_/.23,D=n?[[-M,-.002],[-M+k,T],[0,T+(_>.176?.0036:.0012)],[M-k,T],[M,-.002]][v+E]:[E?M:-M,.005];e.put([_,z+D[0],D[1]],_,D[0],Ye.iron)})}),a([0,z,0],()=>e.turned([0,z,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Ye.iron,n?8:5)),n)for(let v of[.046,.118])a([v,z,.004],()=>e.turned([v,z,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Ye.iron,7));if(n)for(let v=0;v<5;v++){let b=.105+v*(r-.21)/4;a([b,z,p-.029],()=>e.turned([b,z,p-.029],[0,0,-1],[[0,.008],[.0046,0]],Ye.iron,6))}}let{light:h}=o,i=n?h.tall?30:28:14;for(let[g,z]of[[.001,1],[p-.001,-1]]){e.id=30+z;let S=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,v=S.map(([f])=>P2(h,i,f));a([h.a,h.y,g],()=>e.net(S.length-1,v[0].length-1,(f,_,M,k)=>{M||(w=k?w+B2(S[k][0]-S[k-1][0],S[k][1]-S[k-1][1]):0),e.put([...v[k][M],g+z*S[k][1]],f*(h.tall?1.05:.75),w,Ye.turned)}));let b=P2(h,i,.001),y=g+z*.003;a([h.a,h.y,g-z*.02],()=>{let f=e.put([h.a,h.y,y],0,0,Ye.pane),_=b.map(([M,k])=>e.put([M,k,y],M-h.a,k-h.y,Ye.pane));for(let M=1;M<_.length;M++)e.index.push(f,_[M-1],_[M])});let E=(f,_,M)=>c(f,_,[M-.0055,M+.0055],z>0?[y-.002,y+.0105]:[y-.0105,y+.002],{r:n?.003:0,id:40,kind:Ye.turned,rows:1,ends:!1});h.tall?(E("y",[h.y-h.tall,h.y+.04+h.w],h.a),E("a",[h.a-h.w,h.a+h.w],h.y+.012)):(E("y",[h.y-h.w,h.y+h.w],h.a),E("a",[h.a-h.w,h.a+h.w],h.y))}let[d,l]=o.hand;for(let[g,z]of[[.001,1],[p-.001,-1]]){e.id=50;let S=(w,v)=>1+(v<.45?(o.ring?.115:.05)*qr((o.ring?4:6)*w):0);if(a([d,l,g],()=>e.turned([d,l,g],[0,0,z],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Ye.iron,n?20:8,S)),n){let w=l-.118;a([d,w,g],()=>e.turned([d,w,g],[0,0,z],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Ye.iron,18,v=>1/B2(qr(v)/.62,Qo(v)/1.25)*1)),a([d,w,g],()=>e.turned([d,w+.006,g+z*.0046],[0,0,z],[[0,.0058],[2e-4,0]],Ye.dark,10)),a([d,w,g],()=>e.net(1,1,(v,b)=>e.put([d+(v-.5)*(.004+.004*(1-b)),w-.013+b*.018,g+z*.0048],0,0,Ye.dark)))}if(e.id=50+N2,a([d,l,g+z*.019],()=>e.turned([d,l,g+z*.019],[0,0,z],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Ye.iron,n?12:6)),o.ring){let v=n?20:10,b=Array.from({length:v+1},(y,E)=>{let f=E/v*Nl+Mn/2;return[d+.046*qr(f),l-.046+.006+.046*Qo(f),g+z*(.03-.012*(1-Qo(f)))]});a([d,l-.046,g+z*.03],()=>e.cord(b,y=>.0056+.0026*Qo(Mn*y)**4,Ye.iron,n?6:4,null,[0,0,1]))}else{let w=n?15:6,v=Array.from({length:w+1},(b,y)=>{let E=y/w,f=L0(0,E-.8)/.2;return[d-.15*Ua(E/.8,1)-.013*Qo(f*Mn*.9),l+.01*Qo(E*Mn)-.005*E-.016*(1-qr(f*Mn*.9)),g+z*(.034+.01*Qo(Ua(1,E*2.2)*Mn/2))]});a([d-.07,l,g+z*.04],()=>e.cord(v,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*Qo(Mn*Ua(1,b/.8))**2,Ye.iron,n?8:5,b=>1+.16*qr(2*b),[0,0,1]))}}let m=p-.003,x=l+.064;if(c("a",[r-.315,r-.031],[x-.0085,x+.0085],[m-.0085,m],{r:n?.0022:0,id:60+O2,kind:Ye.iron,rows:2}),e.id=61,n){a([r-.315,x,p],()=>e.turned([r-.305,x,p],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Ye.iron,12));let g=r-.165;a([g,x+.012,p-.008],()=>e.cord([[g,x-.024,p+.002],[g,x-.024,p-.012],[g,x-.016,p-.0185],[g,x+.032,p-.0185],[g,x+.04,p-.012],[g,x+.04,p+.002]],.0048,Ye.iron,6,null,[1,0,0]))}}function wg(e,t,n){let o=Ol[t.id],{W:r,solid:s,stock:a}=q2(e,t),c=-Cc,p=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Ye.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[p-.038,p+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Ye.iron,rows:1}),a("y",[p-.02,p-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Ye.iron,rows:1}),s([r-.038,p,c-.016],()=>e.cord([[r-.036,p-.014,c-.016],[r-.043,p-.008,c-.016],[r-.046,p+.006,c-.016]],h=>.0045-.0015*h,Ye.iron,5,null,[0,0,1])));let u=us[t.id];e.shift=h=>h,Xf(e,u,t.side,n)}function G2(e,t,n){let o=pa();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,c=new ye(a.slice(0,r),1),p=new ye(a.slice(r),1);return s.setIndex(c),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:c,far:null,on:"near",fine:[{error:n,index:p}]}}}var bg=e=>G2(e,yg,.006),Sg=e=>G2(e,wg,.006),Mg=`
uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorLight; uniform vec4 uDoorHand; uniform vec2 uDoorStraps; uniform vec3 uDoorPale, uDoorDeep, uDoorMoves, uDoorLamp;
varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
float drHash(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float drNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(drHash(i),drHash(i+vec2(1.,0.)),f.x),mix(drHash(i+vec2(0.,1.)),drHash(i+1.),f.x),f.y); }

vec3 drOak(vec2 g,float id,vec3 pale,vec3 deep,float fine){
  float own=drHash(vec2(id,3.7)), run=drNoise(vec2(g.x*.9+id*7.1,g.y*9.+id)), px=max(length(dFdx(vDoorP)),length(dFdy(vDoorP)));
  vec3 c=mix(deep,pale,clamp(.40+.42*(own-.3)+.55*(run-.5),0.,1.)); c*=mix(vec3(1.07,.99,.86),vec3(.95,1.,1.10),drHash(vec2(id,9.1)));
  return woodPaint(c,g,id,0.,px);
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
${Yf}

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

`;function F2(e,t,n,o){let r=Ol[e.id],[s,a]=I2(e),c=us[e.id],p=(l,m,x,g)=>({value:new bt(l,m,x,g)}),u=new St({name:n?"door "+e.id+" still":e.paint}),h={uDoorAt:p(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new He(s,a)},uDoorLight:p(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:p(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new He(...r.straps)},uDoorPale:{value:new j(...r.pale)},uDoorDeep:{value:new j(...r.deep)},uDoorLamp:{value:new j(c.x,c.y,c.z)},uDoorMoves:o};u.onBeforeCompile=l=>{Object.assign(l.uniforms,h,{uWoodTile:xo}),l.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${N2}.?0.:own<${O2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),l.fragmentShader=ha+hn+Mg+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let i=u.onBeforeCompile,d=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(l,m)=>{i(l,m),l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>d()+"-doors",Aa(u,.744,"(1.-smoothstep(.02,.20,uDoorMoves.x))"),u}function V2(e,t,n,o){let r={value:new j},s=bg(t),a=Sg(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=F2(t,n,!1,r);let c=new Ae(a.geometry,F2(t,n,!0,r));c.name="IQ_door_"+t.id;for(let[p,u]of[[e,s.lod],[c,a.lod]])Object.assign(p.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:p.material,doorMoves:r.value,doorHardware:p!==e}),p.receiveShadow=!0;return e.userData.beside=c,o.add(c),[e,c]}var{sin:qs,cos:D0,PI:Il,max:U2,sqrt:Eg}=Math,Gs=2*Il;function j2(e){let t=[],n=e()*Gs,o=(s,a,c)=>{let p=Eg(1-a*a);t.push([p*D0(s),a,p*qs(s),c])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*Gs,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*Gs,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)o(e()*Gs,.05+.8*e(),.9+.06*e());return t}function zg(e,t,n,o,r=9){let s=0,a=0,c=0;for(let[p,u,h,i]of e){let d=U2(0,(p*t+u*n+h*o)/i);s+=d**r,d>a?(c=a,a=d):d>c&&(c=d)}return[s**(-1/r),U2(0,1-(a-c)/a/.1)]}var $2=-.42;function K2(e,t,n,o,r,s){let a=(u,h,i)=>{let d=D0(h)*D0(u),l=qs(h),m=D0(h)*qs(u),[x,g]=zg(e,d,l,m),z=1+.012*qs(9*d+5*l+e[0][3]*40)*qs(7*m-8*l+e[1][3]*50);r(d*x*z,l*x*z,m*x*z,g,i)};for(let u=0;u<n;u++)for(let h=0;h<t;h++)a((h+u%2*.5)/t*Gs,$2+(Il/2-$2)*u/n,u);a(0,Il/2,n);for(let u=0;u+1<n;u++)for(let h=0;h<t;h++){let i=(h+1)%t,d=o+u*t;u%2?s.push(d+h,d+t+h,d+t+i,d+h,d+t+i,d+i):s.push(d+h,d+t+h,d+i,d+i,d+t+h,d+t+i)}let c=o+(n-1)*t,p=o+n*t;for(let u=0;u<t;u++)s.push(c+u,p,c+(u+1)%t)}var X2=`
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
`;var{sin:ql,cos:Gl,PI:_g,hypot:Vs,abs:Vl}=Math,$a=2*_g,yo=[10,-1],ja={near:620,far:1e3,last:88,big:96},Z2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Y2=9;function kg(e,t){if(Z2.some(([r,s,a])=>Vs(e-r,t-s)<a))return 0;let n=e-pt.centre[0],o=t-pt.centre[1];return Vl(n*pt.axis[0]+o*pt.axis[1])<3.4&&Vl(o*pt.axis[0]-n*pt.axis[1])<.95?0:1}function Q2(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let f=Math.imul(s^s>>>15,1|s);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},c=[],p=[],u=[],h=[],i=[],d=[],l=(f,_)=>{let M=e(f,_);return M??null},m=0,x=0;function g(f,_,M,k,T=.72,D=!1,W=!1){let H=l(f,_),C=a()*.3,L=.62+.28*a(),A=.56+.34*a(),R=(m*.618034+.21)%1,B=j2(a);if(H===null||H<t-.34||H>t+.3||n(f,_,M)||!W&&!kg(f,_)||d.some(([ae,ne,$])=>Vs(f-ae,_-ne)<T*(M+$)))return!1;if(d.push([f,_,M]),D)return m++,!0;let F=M>.115,G=M>.06,U=F?o?20:34:G?o?12:22:o?8:12,K=F?o?8:13:G?o?5:8:o?3:5,Z=Gl(k),J=ql(k),oe=c.length/3;return K2(B,U,K,oe,(ae,ne,$,Y)=>{let re=M*ae,te=M*L*$,ee=f+Z*re-J*te,q=_+J*re+Z*te,N=H-(W?.28:.1)*M+M*A*(ne+C*ae*.5);c.push(ee,N,q),p.push(M),u.push(R,Y),h.push(N-(l(ee,q)??H))},i),m++,F&&x++,!0}let z=f=>{let _=Gl(f),M=ql(f),k=12,T=12;for(;T<60;){let D=l(yo[0]+_*T,yo[1]+M*T);if(D===null||D<t)break;k=T,T+=.4}if(T>=60)return null;for(let D=0;D<9;D++){let W=(k+T)/2,H=l(yo[0]+_*W,yo[1]+M*W);H!==null&&H>=t?k=W:T=W}return[yo[0]+_*k,yo[1]+M*k]},S=r?[-1,1].map(f=>Math.atan2(r.z+f*3.1-yo[1],r.x+1.4-yo[0])):[],w=f=>S.slice(0,2).some(_=>Vl(Math.atan2(ql(f-_),Gl(f-_)))<.26);for(let f=0;f<Y2;f++){let _=(f+.5+.62*(a()-.5))/Y2*$a;(!r||!w(_))&&S.push(_)}for(let f of S){let _=z(f),M=z(f+.015);if(!_||!M)continue;let k=Vs(M[0]-_[0],M[1]-_[1])||1,T=[(M[0]-_[0])/k,(M[1]-_[1])/k],D=[T[1],-T[0]],W=Math.atan2(T[1],T[0]),H=(A,R)=>[_[0]+T[0]*A+D[0]*R,_[1]+T[1]*A+D[1]*R],C=.135+.055*a(),L=a()<.5?-1:1;if(g(...H(0,.1+.22*a()),C,W+.8*(a()-.5))){g(...H(L*C*(1.1+.3*a()),.04+.22*a()),C*(.62+.22*a()),W+1.4*(a()-.5)),g(...H(-L*C*(1.05+.4*a()),.2+.22*a()),C*(.4+.2*a()),a()*$a),a()<.75&&g(...H(L*C*(1.9+.8*a()),.1+.4*a()),C*(.38+.22*a()),a()*$a),a()<.6&&g(...H(-L*C*(2.6+1.6*a()),.28+.5*a()),C*(.45+.25*a()),a()*$a);for(let A=0;A<8;A++){let R=(a()+a()+a()-1.5)*1.5;g(...H(R,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*$a,.9,o&&A%2>0)}}}let v=(f,_)=>d.filter(([M,k])=>Vs(f-M,_-k)<4),b=(f,_)=>v(f,_).length<13&&v(f,_).every(([M,k])=>v(M,k).length<14);for(let[f,_]of Z2){let M=Math.atan2(_-yo[1],f-yo[0]);for(let k=0;k<6;k++){let T=k%3?1:-1,D=T*(.75+1.7*a()*a()),W=z(M+D/20),H=.026+.03*a(),C=-.16+.46*a(),L=a()*$a;if(W){let A=Vs(W[0]-yo[0],W[1]-yo[1]),R=W[0]+(W[0]-yo[0])/A*C,B=W[1]+(W[1]-yo[1])/A*C;b(R,B)&&g(R,B,H,L,1.1,o&&k%2>0,!0)}}}let y=new Ve;for(let[f,_,M]of[["position",c,3],["girth",p,1],["worn",u,2],["foot",h,1]])y.setAttribute(f,new Ge(_,M));y.setIndex(i),y.computeVertexNormals();let E=new Ae(y,new St);return E.name="shore_stones",E.userData.stones=m,E.userData.boulders=x,E.userData.lain=d,Tg(E.material,t),E}function Tg(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(ja.far/ja.last).toFixed(2)}, ${(ja.far/ja.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${ja.near}., ${ja.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Mu+X2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Us(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),c=[],p=(u,h)=>{for(let{bytes:i,size:d}of o)for(let l=0,m=u*d,x=h*d;l<d;l++)if(i[m+l]!==i[x+l])return!1;return!0};for(let u=0;u<n;u++){let h=2166136261;for(let{bytes:d,size:l}of o)for(let m=u*l,x=m+l;m<x;m++)h=Math.imul(h^d[m],16777619);let i=(h^h>>>15)&s;for(;r[i]>=0&&!p(u,c[r[i]]);)i=i+1&s;r[i]<0&&(r[i]=c.length,c.push(u)),a[u]=r[i]}if(c.length>n*.9)return e;for(let[u,h]of t){let i=new h.array.constructor(c.length*h.itemSize);c.forEach((d,l)=>i.set(h.array.subarray(d*h.itemSize,(d+1)*h.itemSize),l*h.itemSize)),e.setAttribute(u,new ye(i,h.itemSize,h.normalized))}return e.setIndex(new ye(a,1)),e}function Ul(e,t){let n=new Ve;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((c,p)=>a.set(r.array.subarray(c*s,(c+3)*s),p*3*s)),n.setAttribute(o,new ye(a,s,r.normalized))}return n}function J2(e,t,n,o){let r=new Ae(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function ep({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new j;c(),r&&p(),Us(e.geometry);function c(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=u.attributes.position,i=[],d=-1e9,l=1e9;for(let z=0;z<h.count;z+=3){if([0,1,2].every(v=>(a.fromBufferAttribute(h,z+v).applyMatrix4(s),Vc.old(a.x,a.y,a.z))))continue;let S=0,w=0;for(let v=0;v<3;v++)a.fromBufferAttribute(h,z+v).applyMatrix4(s),S+=a.x/3,w+=a.z/3;if(!(S>1.3&&S<3.16&&w>.62&&w<1.56)){i.push(z);continue}for(let v=0;v<3;v++)a.fromBufferAttribute(h,z+v).applyMatrix4(e.matrixWorld),d=Math.max(d,a.y),l=Math.min(l,a.y)}if(d<=-1e8)return;e.geometry.dispose(),e.geometry=Ul(u,i),l-=.23;let m=d-l,x=Jm(n.w,m,n.d);x.applyMatrix4(new Re().makeBasis(n.x,new j(0,1,0),n.z).setPosition(n.at.x,l+m/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let g=e.material.clone();o(g),e2(g),J2(e,x,g,"IQ_door_step_stone")}function p(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=u.attributes.position,i=[],d=[];for(let g=0;g<h.count;g+=3){let z=0,S=0,w=0,v=1e9;for(let y=0;y<3;y++)a.fromBufferAttribute(h,g+y).applyMatrix4(s),z+=a.x/3,S+=a.y/3,w+=a.z/3,v=Math.min(v,a.y);(z>r.x[0]-.08&&z<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&v>r.y[0]-.025&&S>r.y[0]+.01?d:i).push(g)}if(!d.length)return;let l=Ul(u,i),m=Ul(u,d);for(let g of[l,m])g.computeBoundingSphere(),g.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=l;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new qe(...r.tint)),x.name=e.material.name+"_frame",J2(e,m,x,"IQ_rear_door_frame"),Us(m)}}function tp(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let w=0;w<o.count;w++){let v=[o.getX(w),o.getY(w),o.getZ(w)],b=v.map(y=>Math.round(y*1e4)).join();r.has(b)||(r.set(b,s.length),s.push(v)),a[w]=r.get(b)}let c=s.length,p=(w,v)=>w<v?w*c+v:v*c+w,u=new Map;for(let w=0;w<n.count;w+=3)for(let v=0;v<3;v++){let b=a[n.getX(w+v)],y=a[n.getX(w+(v+1)%3)];b!==y&&u.set(p(b,y),(u.get(p(b,y))||0)+1)}let h=[...u].filter(([,w])=>w===1).map(([w])=>[Math.floor(w/c),w%c]),i=[...new Set(h.flat())],d=new Map;for(let[w,v]of h){let b=s[w],y=s[v].map((_,M)=>_-b[M]),E=Math.hypot(...y);if(E<2*.004)continue;let f=[];for(let _ of i){let M=[s[_][0]-b[0],s[_][1]-b[1],s[_][2]-b[2]],k=(M[0]*y[0]+M[1]*y[1]+M[2]*y[2])/E/E;k*E<.004||(1-k)*E<.004||Math.hypot(M[0]-k*y[0],M[1]-k*y[1],M[2]-k*y[2])<.001&&f.push(_)}f.length&&d.set(p(w,v),f)}if(!d.size)return 0;let l=[],m=[...a],x=[],g=w=>s[m[w]],z=w=>{for(let v=0;v<3;v++){let b=w[v],y=w[(v+1)%3],E=w[(v+2)%3],f=g(b),_=g(y),M=d.get(p(m[b],m[y]))||d.get(w.cut?.[v]);if(!M)continue;let k=_.map((F,G)=>F-f[G]),T=k[0]**2+k[1]**2+k[2]**2,D=F=>((s[F][0]-f[0])*k[0]+(s[F][1]-f[1])*k[1]+(s[F][2]-f[2])*k[2])/T,W=M.map(F=>[D(F),F]).filter(([F])=>F>1e-4&&F<1-1e-4).sort((F,G)=>F[0]-G[0]);if(!W.length)continue;let[H,C]=W[W.length>>1],L=o.count+l.length,A=w.cut?.[v]??p(m[b],m[y]);l.push([b,y,H]),m.push(C);let R=[b,L,E],B=[L,y,E];R.cut=[A,void 0,w.cut?.[(v+2)%3]],B.cut=[A,w.cut?.[(v+1)%3],void 0],z(R),z(B);return}x.push(w[0],w[1],w[2])};for(let w=0;w<n.count;w+=3)z([n.getX(w),n.getX(w+1),n.getX(w+2)]);let S=o.count+l.length;for(let[w,v]of Object.entries(e.attributes)){let b=v.itemSize,y=new t(new v.array.constructor(S*b),b,v.normalized);for(let E=0;E<o.count;E++)for(let f=0;f<b;f++)y.setComponent(E,f,v.getComponent(E,f));l.forEach(([E,f,_],M)=>{let k=o.count+M;for(let T=0;T<b;T++)y.setComponent(k,T,w==="position"?s[m[k]][T]:y.getComponent(E,T)*(1-_)+y.getComponent(f,T)*_)}),e.setAttribute(w,y)}return e.setIndex(new t(new(S>65535?Uint32Array:Uint16Array)(x),1)),l.length}function op(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(h,i)=>i),s=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<n.count;h++){let i=[n.getX(h),n.getY(h),n.getZ(h)].map(d=>Math.round(d*1e3)).join();o.has(i)?r[s(h)]=s(o.get(i)):o.set(i,h)}for(let h=0;h<t.count;h+=3){let i=s(t.getX(h));r[s(t.getX(h+1))]=i,r[s(t.getX(h+2))]=i}let a=new Map;for(let h=0;h<t.count;h+=3){let i=s(t.getX(h)),d=a.get(i)||a.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);d.n++;for(let l=0;l<3;l++){let m=t.getX(h+l);[n.getX(m),n.getY(m),n.getZ(m)].forEach((x,g)=>{d.lo[g]=Math.min(d.lo[g],x),d.hi[g]=Math.max(d.hi[g],x)})}}let c=h=>{let i=a.get(h),[d,l,m]=i.hi.map((x,g)=>x-i.lo[g]);return i.n<=24&&d<.4&&m<.4&&d>.1&&m>.1&&l>4},p=[];for(let h=0;h<t.count;h+=3)c(s(t.getX(h)))||p.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-p.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(p),1)),u}var np={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var $l={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var H0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Gr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseEavesFront:"WEB_HM_home_paint_26",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var C0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,rp=[],ap=e=>{rp.push(e)},Gt=e=>{for(let t of rp)t(e);C0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Cg={opening:!1};function sp(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(c),removeEventListener("message",p),o(r)},c=setTimeout(()=>{s||a()},2500);function p(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,Cg.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",p),Gt({type:"hello",glb:e,build:t,bytes:n})})}function ip(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new j),s=new Uint8Array(32),a=new j,c=new ye(new Float32Array(o.count*3),3);for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));if(x<0||x>31)return null;o.getY(m)<.99&&(r[x].add(a.fromBufferAttribute(n,m).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(m=>m!==8))return null;let p=new j(.006,0,.06),u=new Float32Array(32),h=new j,i=0,d=0,l=0;for(let m=0;m<r.length;m++){let x=Math.max(0,(m-2)/29),g=4*x*(1-x);r[m].multiplyScalar(1/s[m]).addScaledVector(p,Co.smoothstep(x,.9,1)),m&&(a.subVectors(r[m],r[m-1]),u[m]=u[m-1]+a.length(),a.normalize(),h.addScaledVector(a,x-d),i+=a.y*(g-l)),d=x,l=g}if(Math.abs(i)<.01)return null;for(let m=0;m<o.count;m++){let x=Math.round(31*o.getX(m));c.setXYZ(m,Math.max(0,(x-2)/29),u[x],o.getY(m))}return t.setAttribute("cord",c),{eye:r[2],sag:h.divideScalar(i),tie:p}}var cp=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,lp=`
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
`;var{sin:Ka,cos:W0,PI:$s,abs:Fo,min:Qt,max:Et,hypot:js,floor:Kl,sign:Wg}=Math,rt=(e,t,n)=>new j(e,t,n),fp={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Bg=1,Pg=2,up=3,Fg=4,dp=5,Ng=6,mp=7,pp=8,hp=9,vp=10,Og=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Ig={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Xa=e=>e<=0?0:e>=12?13:e+.5,qg=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],xp=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Xs=(e,t)=>{if(e<0){let o=Xs(0,t),r=Xs(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Xs(12,t),r=Xs(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=Ig[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Og[Fo(e-6)][t];return[qg[e],n[0],n[1]]},Gg=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Xs(o-1,t))),Jo=(e,t)=>{let n=Qt(12.99999,Et(0,t*13)),o=Qt(11,Et(0,n<1.5?0:Kl(n-.5))),r=Xa(o),s=Xa(o+1),a=s-r,c=(n-r)/a,p=Gg[e],u=(h,i)=>{let d=h?Xa(h)-Xa(h-1):1.5,l=h<12?Xa(h+1)-Xa(h):1.5,m=(p[h+1][i]-p[h][i])/d,x=(p[h+2][i]-p[h+1][i])/l;return(m*l+x*d)/(d+l)};return[0,1,2].map(h=>{let i=p[o+1][h],d=p[o+2][h],l=u(o,h)*a,m=u(o+1,h)*a,x=c*c,g=x*c;return(2*g-3*x+1)*i+(g-2*x+c)*l+(3*x-2*g)*d+(g-x)*m})},Vg=(e,t)=>e<0?Jo(0,t).map((n,o)=>2*n-Jo(1,t)[o]):e>6?Jo(6,t).map((n,o)=>2*n-Jo(5,t)[o]):Jo(e,t),$n=(e,t)=>{let n=Qt(5,Kl(t)),o=t-n,r=[-1,0,1,2].map(s=>Vg(n+s,e));return[0,1,2].map(s=>xp(r[0][s],r[1][s],r[2][s],r[3][s],o))},Ys=(e,t)=>{let o=$n(Et(0,e-.004),t),r=$n(Qt(1,e+.004),t),s=$n(e,Et(0,t-.05)),a=$n(e,Qt(6,t+.05)),c=rt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return rt(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(c).normalize().multiplyScalar(-1)},jl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Jo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Vr=.027,B0=(e,t,n=Vr)=>{let o=$n(e,t),r=Ys(e,t);return rt(o[0]-r.x*n,o[2]-r.y*n,Et(.004,o[1]-r.z*n))},Ks=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Jo(6,r)[0]<e?t=r:n=r}return Jo(6,(t+n)/2)},wo={x:.48,w:.05,y:.058,t:.0175};function gp(e=!1){let{put:t,index:n,mesh:o}=va(rt(1,1,1),e,900),[r,s]=fp.c,[a,c]=fp.axis,p=(S,w)=>w?rt(S.x*a-S.z*c,S.y,S.x*c+S.z*a):rt(r+S.x*a-S.z*c,.02+S.y,s+S.x*c+S.z*a),u=(S,w,v,b,y)=>y?n.push(S,v,w,S,b,v):n.push(S,w,v,S,v,b),h=(S,w)=>S*20+w,i=(S,w,v=0)=>{let b=Et(0,Qt(1,(Ks(Et(-1.2,Qt(1.2,S)))[2]-w)/.2)),y=w<wo.y-.01?.3*Et(0,1-Et(0,Fo(Fo(S)-wo.x)-wo.w)/.07):0,E=.26*Et(0,Qt(1,(Fo(S)-.8)/.25));return Et(.25,1-.38*b-y-E*(.4+.6*b))},d=e?26:46,l=.0062;for(let S of[1,-1])for(let w=0;w<6;w++)for(let v of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],y=[],E=v?[...b.map(f=>[f,-Vr-l*.8*(1-f),0]),[1,-Vr-l*.8,1]]:[[0,-.001,1],[0,l-.0014,1],...b.map(f=>[f+(f?0:.02),l*(1-f),0])];for(let[f,_,M]of E){let k=[];for(let T=0;T<=d;T++){let D=T/d,W=D,H=Qt(6,w+f),C=$n(W,H),L=Ys(W,H),A=Qt(1,Qt(W,1-W)*14),R=v?_:_*A,B=rt(C[0]+L.x*R,C[2]+L.y*R,Et(v?.003:0,C[1]+L.z*R)),F=rt(0,1,0).addScaledVector(L,-L.y).normalize(),G=v?M?F.clone():L.clone().multiplyScalar(-1):M?F.clone().multiplyScalar(-1).addScaledVector(L,.35):L.clone();G.normalize(),B.z*=S,G.z*=S;let U=C[0],K=(f-.5)*2,Z=js(...Jo(w+1,W).map((J,oe)=>J-Jo(w,W)[oe]))/2;k.push(t(p(B),p(G,1),[U,K*Z,M?1:0,h(v?Pg:Bg,w+(S<0?6:0))],[Z,1,1.2,v?i(U,C[2])*(M?.62:1):M?.5:1]))}y.push(k)}for(let f=0;f+1<y.length;f++){if(!v&&f===1)continue;let _=v&&f===y.length-2?S>0:S>0!=!!v;for(let M=0;M<d;M++)u(y[f][M],y[f+1][M],y[f+1][M+1],y[f][M+1],_)}}function m(S,w,v,b,y,{r:E=.004,caps:f=[1,1],shade:_=()=>1,h:M=null}={}){let k=e?1:2,T=4*(k+1),D=[],W=[];for(let B=0;B<=w;B++)W.push(v(B/w));let H=0,C=W.map(([B,F],G)=>{let U=W[Et(0,G-1)][0],K=W[Qt(w,G+1)][0],Z=K.clone().sub(U).normalize(),J=F.clone().addScaledVector(Z,-F.dot(Z)).normalize();return[B,Z,J,Z.clone().cross(J)]}),L=W.reduce((B,F,G)=>B+(G?F[0].distanceTo(W[G-1][0]):0),0),A=(B,F)=>{let[G,U,K,Z]=C[B],[J,oe]=M?M(B/w):[b,y],ae=[],ne=Qt(E,J*.8,oe*.8),$=F?ne*.45:0;for(let Y=0;Y<4;Y++)for(let re=0;re<=k;re++){let te=(Y+re/k)*$s/2,ee=[1,-1,-1,1][Y],q=[1,1,-1,-1][Y],N=W0(te),P=Ka(te),O=ee*(J-ne-$)+N*ne,Q=q*(oe-ne-$)+P*ne,se=G.clone().addScaledVector(K,O).addScaledVector(Z,Q),fe=K.clone().multiplyScalar(N).addScaledVector(Z,P).addScaledVector(U,F*.8).normalize();ae.push(t(p(se),p(fe,1),[H-L/2,O,Q,S],[J,oe,L/2,_(se,fe)]))}return ae},R=Qt(.0035,L/w*.3);for(let B=0;B<=w;B++)if(B&&(H+=W[B][0].distanceTo(W[B-1][0])),B===0&&f[0])D.push(A(0,-1)),C[0][0]=C[0][0].clone().addScaledVector(C[0][1],R),D.push(A(0,0));else if(B===w&&f[1]){let F=C[w][0].clone();C[w][0]=F.clone().addScaledVector(C[w][1],-R),D.push(A(w,0)),C[w][0]=F,D.push(A(w,1))}else D.push(A(B,0));for(let B=0;B+1<D.length;B++)for(let F=0;F<T;F++)u(D[B][F],D[B][(F+1)%T],D[B+1][(F+1)%T],D[B+1][F]);for(let B of[0,1])if(f[B]){let F=D[B?D.length-1:0],[G,U]=C[B?w:0],K=U.clone().multiplyScalar(B?1:-1),Z=t(p(G),p(K,1),[(B?1:-1)*L/2,0,0,S],[b,y,L/2,_(G,K)]);for(let J=0;J<T;J++)B?n.push(Z,F[J],F[(J+1)%T]):n.push(Z,F[(J+1)%T],F[J])}}let x=rt(0,0,1),g=rt(0,1,0);{let S=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],w=S.length-1,v=E=>{let f=Qt(w-1e-6,E*w),_=Kl(f),M=f-_,k=D=>S[Et(0,Qt(w,D))];return[0,1].map(D=>xp(k(_-1)[D],k(_)[D],k(_+1)[D],k(_+2)[D],M))},b=E=>.026+.012*Et(0,Qt(1,(Fo(E)-.8)/.3)),y=E=>{let f=v(Et(0,E-.01)),_=v(Qt(1,E+.01)),M=js(_[0]-f[0],_[1]-f[1]);return[-(_[1]-f[1])/M,(_[0]-f[0])/M]};m(h(mp,0),e?40:70,E=>{let f=v(E),_=y(E),M=b(f[0]);return[rt(f[0]+_[0]*M,f[1]+_[1]*M,0),x]},.0175,.03,{r:.006,h:E=>[.0175+.002*Et(0,Fo(E-.5)*2-.93)/.07,b(v(E)[0])]});for(let E of[1,-1])m(h(mp,E>0?1:2),9,f=>{let _=E>0?1:0,M=f*5.9+.05,k=$n(_,M);return[rt(k[0]-E*(.04-.006*f),k[2]+.012*(1-f),0),x]},.023,.016,{r:.004,shade:f=>i(f.x,f.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((S,w)=>{let v=jl(S);m(h(up,w),e?18:30,b=>{let y=b*2-1,E=Fo(y)*5.88,f=B0(v,E,Vr+.0085);if(E<.9){let _=B0(v,.9,Vr+.0085);f.y=Et(f.y,_.y)}return f.z*=Wg(y)||1,Fo(y)<.02&&(f.z=0),[f,rt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>i(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([S,w],v)=>{let b=y=>-.0585+.078*y*y+.002*Ka(v*2.1);m(h(Fg,v),e?6:12,y=>{let E=(y*2-1)*w;return[rt(E+.008*Ka(v*3),b(E),S*(1-.1*(E/w)**2)),x]},.048,.0065,{r:.0035,shade:(y,E)=>i(y.x,y.y+.03)*(E.y<-.3?.5:1)*(1-.22*Et(0,(Fo(y.z)-.2)/.06))})});for(let S of[1,-1])m(h(up,S>0?10:11),e?10:18,w=>{let v=(w*2-1)*.74,b=jl(v),y=3,E=6;for(let _=0;_<18;_++){let M=(y+E)/2;$n(b,M)[2]<.029?y=M:E=M}let f=B0(b,y,Vr+.021);return f.y=.029,f.z*=S,[f,g]},.0125,.0065,{r:.003,shade:w=>i(w.x,w.y)});for(let S of[1,-1]){let w=jl(S*wo.x),v=4,b=6;for(let E=0;E<18;E++){let f=(v+b)/2;$n(w,f)[2]<wo.y?v=f:b=f}let y=B0(w,v,Vr+.004).z;m(h(pp,S>0?1:0),12,E=>[rt(S*wo.x,wo.y+.003*W0((E-.5)*$s),(E*2-1)*y),rt(1,0,0)],wo.w,wo.t,{r:.006,shade:(E,f)=>(f.y<-.3?.42:1)*(1-.34*Et(0,(Fo(E.z)-.28)/.13))});for(let E of[1,-1]){let f=Ks(S*wo.x);m(h(pp,2+(S>0?2:0)+(E>0?1:0)),6,_=>{let M=_*$s/2,k=f[2]-wo.y-.012;return[rt(S*wo.x,wo.y+wo.t+.004+k*(1-W0(M))*.92,E*(y-.004-.07*(1-Ka(M))+.01*_)),rt(1,0,0)]},.0095,.009,{r:.003,h:_=>[.0095,.007+.009*Ka(_*$s)],shade:()=>.86})}}for(let S of[1,-1]){let w=(v,b,y)=>{let E=v,f=Jo(6,E),_=Ys(E,5.9),M=js(_.x,_.z)||1,k=rt(_.x/M,0,_.z/M);return rt(f[0]+k.x*b,f[2]+y,Et(.012,f[1]+k.z*b)*S)};m(h(dp,S>0?0:1),e?30:54,v=>{let b=Ys(v,5.9),y=js(b.x,b.z)||1;return[w(v,-.0145,.0275),rt(b.x/y,.12,S*b.z/y)]},.0295,.0265,{r:.007,shade:(v,b)=>{let y=b.z*S<-.3;return b.y<-.4?.5:y?.74:1}}),m(h(Ng,S>0?0:1),e?30:54,v=>{let b=Ys(v,5.8),y=js(b.x,b.z)||1;return[w(v,.0065,-.0165),rt(0,1,0).addScaledVector(rt(b.x/y,0,S*b.z/y),-.12)]},.0125,.0085,{r:.006,shade:(v,b)=>b.y<-.4?.72:1})}for(let[S,w,v]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,y=e?4:8,E=M=>Et(.003,Ks(S*M)[1]-.03),f=(M,k)=>Ks(S*M)[2]+.03+.008*(1-k*k),_=[];for(let M=0;M<=b;M++){let k=w+(v-w)*M/b,T=[];for(let D=0;D<=y;D++){let W=D/y*2-1,H=M===0?.035*(1-W*W):.035*(1-W*W)*(1-M/b)**2;T.push(t(p(rt(S*(k+H),f(k,W),W*E(k))),p(rt(0,1,.06*W).normalize(),1),[S*(k+H),W*E(k),0,h(hp,S>0?0:1)],[E(k),1,1.3,1-.3*Et(0,Fo(W)-.72)/.28]))}_.push(T)}for(let M=0;M<b;M++)for(let k=0;k<y;k++)u(_[M][k],_[M][k+1],_[M+1][k+1],_[M+1][k],S<0);m(h(hp,S>0?2:3),e?6:12,M=>{let k=M*2-1;return[rt(S*(w+.035*(1-k*k)),f(w,k)-.01,k*(E(w)+.006)),g]},.0125,.007,{r:.004,shade:(M,k)=>k.y<-.3?.5:.95})}for(let S of[1,-1]){let v=Ks(.15),b=v[2]+.054,y=S*(v[1]-.016);m(h(dp,S>0?2:3),4,f=>[rt(.15+(f-.5)*.17,b+.0045,y),x],.023,.0085,{r:.005});let E=f=>{let _=(f-.5)*1.36*$s;return rt(.15+.024*Ka(_)*(1+.1*Fo(f-.5)*2),b+.052-.03*W0(_),y)};m(h(vp,0),e?9:16,f=>[E(f),x],.0052,.0046,{r:.0044}),m(h(vp,1),2,f=>[rt(.15,b+.008+.016*f,y),x],.0064,.0064,{r:.006})}return o()}var yp=`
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
`;var at={c:{value:new j(0,.02,0)},axis:{value:new He(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function wp(e,t={value:.02}){at.level=t,e.then(n=>{at.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let c=a[0]-s[0],p=a[1]-s[1],u=c*c+p*p;u>o&&(o=u,r=[c,p])}at.axis.value.set(r[0],r[1]).normalize(),at.ready=!0}).catch(()=>{})}var Ya=e=>2*Math.PI/e;function bp(e,t=at.level.value){at.heave.value=t-.02+.02*Math.sin(e*Ya(4.3))+.008*Math.sin(e*Ya(3.1)+1.3),at.roll.value=.021*Math.sin(e*Ya(4.7)+.7)+.009*Math.sin(e*Ya(3.3)),at.pitch.value=.012*Math.sin(e*Ya(3.9)+2)+.005*Math.sin(e*Ya(5)+.4)}function Sp(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&ip(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:at.c,uBoatAxis:at.axis,uBoatHeave:at.heave,uBoatRoll:at.roll,uBoatPitch:at.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=at.level);let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?cp:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=c+(n?"":xa+yp)+a.fragmentShader.replace("#include <opaque_fragment>",(o?lp:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:jn,cos:P0,PI:Ug,abs:Zs,min:Mp,max:Ep}=Math,En=(e,t,n)=>new j(e,t,n),Xl=Ug*2,en={s:[-2.735,2.7],t:.446,top:.342,thick:.058},zn={t:.335,w:.083,y:[.118,.283]},Kn={t:.372,w:.078,y:[.34,.418]},xr={r:.086,top:.876,foot:-1.25},Ur={r:.097,top:.868,tie:.735},Yl={s:.092,t:.052,foot:-1.15},Ao={s:.128,w:.04,y:[.04,.116],t:.7},gr={s:-2.894,w:.146,t:.392,top:.186},zp=200,Zl=150,Ql=100,$g=()=>{let e=[],[t,n]=en.s,o=29,r=t,s=Array.from({length:o},(p,u)=>.15+.062*ir(u+3)),a=Array.from({length:o-1},(p,u)=>.007+.01*ir(u+71)),c=(n-t-a.reduce((p,u)=>p+u,0))/s.reduce((p,u)=>p+u,0);return s.forEach((p,u)=>{e.push({s:r+p*c/2,w:p*c/2,k:u}),r+=p*c+(a[u]||0)}),e};function _p(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=va(En(1,1,1),e,zp),[a,c]=pt.centre,[p,u]=pt.axis,h=En(p,0,u),i=En(-u,0,p),d=En(0,1,0),l=(w,v,b)=>En(a+p*w-u*v,b,c+u*w+p*v),m=1;for(let w of[-1,1])t(m++,l(en.s[0]+.035,w*zn.t,(zn.y[0]+zn.y[1])/2),l(en.s[1]-.04,w*zn.t,(zn.y[0]+zn.y[1])/2),d,(zn.y[1]-zn.y[0])/2,zn.w,{rows:14,r:.012,dark:(v,b)=>v>.02?.62:b*w>0?.8:.92});m=10;for(let{s:w,w:v,k:b}of $g()){let y=_=>ir(b*7+_)-.5,E=en.top-en.thick/2+.004*y(1),f=en.t;t(m++,l(w+.006*y(2),-f+.02*y(3),E+.003*y(4)),l(w-.006*y(2),f+.02*y(5),E-.003*y(4)),h,v,en.thick/2,{rows:9,r:.009,dark:(_,M,k,T)=>Zs(k)>f-.014?.5:(Zs(T)>.5?.5:1)*(M>0?.55:1)*(1-.3*Ep(0,Mp(1,(Zs(k)-.25)/.05)))})}m=50;for(let w of[-1,1]){let v=w<0?.42:-.36,b=(Kn.y[0]+Kn.y[1])/2;for(let[y,E]of[[en.s[0]-.012,v-.004],[v+.004,en.s[1]+.012]]){let f=ir(m*3)-.5;t(m++,l(y,w*Kn.t+.006*f,b),l(E,w*Kn.t-.006*f,b+.003*f),i,Kn.w,(Kn.y[1]-Kn.y[0])/2,{rows:16,r:.013,dark:(M,k)=>k>.01?.66:1});let _=Math.round((E-y)/.85);for(let M=0;M<_;M++)n(l(y+(E-y)*(M+.5)/_+.05*(ir(m*5+M)-.5),w*Kn.t,Kn.y[1]-6e-4),d,m*9+M-450)}}m=60;for(let w of[-1,1])for(let v of[-1,1])t(m++,l(w*pt.end[0],v*pt.end[1],Yl.foot),l(w*pt.end[0],v*pt.end[1],zn.y[0]+.004),h,Yl.s,Yl.t,{rows:6,r:.012,dark:(b,y,E)=>E>.52?.62:1});for(let w of[-1,1])t(m++,l(w*Ao.s,-Ao.t-.012*w,(Ao.y[0]+Ao.y[1])/2),l(w*Ao.s,Ao.t-.01*w,(Ao.y[0]+Ao.y[1])/2),h,Ao.w,(Ao.y[1]-Ao.y[0])/2,{rows:9,r:.01,dark:(v,b,y)=>Zs(y)<.44?.52:1});let x=60;for(let w of[-1,1])for(let v of[-1,1])n(l(w*(Ao.s+Ao.w-4e-4),v*pt.middle,.078),h.clone().multiplyScalar(w),x++);m=66,t(m++,l(en.s[0]+.023,-.417,.112),l(en.s[0]+.023,.417,.112),d,.171,.02,{rows:4,r:.006,dark:w=>w>.15?.5:w<-.02?.7:.88}),t(m++,l(gr.s,-gr.t,gr.top-.12),l(gr.s-.008,gr.t-.012,gr.top-.124),h,gr.w,.12,{rows:4,r:.017,wear:1.4,dark:(w,v)=>w>gr.w-.03?.56:v>.02?.74:1}),m=Ql;let g=[[.01,-.006],[-.008,.01]];[-1,1].forEach((w,v)=>t(m++,l(0,w*pt.middle,xr.foot),l(g[v][0],w*pt.middle+g[v][1],xr.top-.02*v),h,xr.r,xr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,y,E)=>{let f=(xr.foot+xr.top)/2+E;return f<.42&&f>.1&&y*w<0?.74:1}}));let[z,S]=pt.mooring;t(m++,l(z,S,xr.foot),l(z-.004,S+.006,Ur.top),h,Ur.r,Ur.r,{round:!0,taper:.03,rows:14,r:.016,dark:(w,v,b)=>{let y=(xr.foot+Ur.top)/2+b;return Zs(y-Ur.tie+.03)<.075?.66:1}});{let v=e?40:76,b=e?5:8,y=Ur.r*.985+.0135*.82,E=2.62,f=Math.atan2(.48-S,2.645-z),_=[],M=0,k=null,T=null;for(let H=0;H<=v;H++){let C=H/v,L=f-C*E*Xl,A=En(z+P0(L)*(y+.004*jn(C*40)),S+jn(L)*(y+.004*jn(C*40)),Ur.tie-.003-C*E*.0135*1.92+.004*jn(L*2+1));_.push(A)}{let H=_[v],C=f-E*Xl,L=En(P0(C),jn(C),0),A=En(jn(C),-P0(C),0);for(let R=1;R<=10;R++){let B=R/10;_.push(H.clone().addScaledVector(L,.016*jn(B*2.4)).addScaledVector(A,.04*jn(B*1.6)).add(En(0,0,-.19*B*(.45+.55*B))))}}let D=[];_.forEach((H,C)=>{let L=l(H.x,H.y,H.z),A=_[Mp(C+1,_.length-1)],R=_[Ep(C-1,0)],B=l(A.x,A.y,A.z).sub(l(R.x,R.y,R.z)).normalize(),F=En(0,0,0);T=(T||d.clone()).addScaledVector(B,-(T||d).dot(B)).normalize(),F.crossVectors(B,T),k&&(M+=L.distanceTo(k)),k=L;let G=C===_.length-1,U=C>_.length-3?1.22:1;for(let K=0;K<b;K++){let Z=K/b*Xl,J=T.clone().multiplyScalar(P0(Z)).addScaledVector(F,jn(Z));D.push(o(L.clone().addScaledVector(J,.0135*(G?.55:U)),J,[M,Z,0,Zl],[.0135,.0135,1,C<v?.86:1]))}});for(let H=0;H+1<_.length;H++)for(let C=0;C<b;C++){let L=D[H*b+C],A=D[H*b+(C+1)%b],R=D[(H+1)*b+C],B=D[(H+1)*b+(C+1)%b];r.push(L,A,R,A,B,R)}let W=(_.length-1)*b;for(let H=1;H+1<b;H++)r.push(D[W],D[W+H+1],D[W+H])}return s()}var jg=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${zp-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Zl-.5}&&id<${Zl+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Ql-.5}&&id<${Ql+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function kp(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+nu+xa+jg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function Tp(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,c=.31,p=a+c,u=0;for(let h=0;h<o.count;h++){let i=o.getY(h)*s[5]+s[13];if(i>p||i<a-.002)continue;let d=o.getX(h)*s[0]+o.getZ(h)*s[8]+s[12],l=o.getX(h)*s[2]+o.getZ(h)*s[10]+s[14],m=a-t(d,l)+.045;if(!(m<=0||m>.61)){if(o.setY(h,o.getY(h)-m*(p-i)/(c*s[5])),r){let x=r.getX(h),g=r.getY(h)/(1+m/c),z=r.getZ(h),S=1/Math.max(1e-4,Math.sqrt(x*x+g*g+z*z));r.setXYZ(h,x*S,g*S,z*S)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function Ap(e,t,n,o,r,s){let a=e.position,c=e._root3q,p=o.elements,u=a.array,h=c.array;if(!(u instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let i=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,d=a.offset||0,l=n.x/32767,m=n.y/32767,x=n.z/32767,g=p[0]/32767,z=p[5]/32767,S=p[10]/32767,w=r<=2.04?[2.04]:[1,4,8];function v(b,y,E,f,_,M,k){for(let T=b;T<y;T++){let D=t[T],W=t[T+1];if(D===W)continue;let H=h[D*4+3]*(8/32767);if(!H)continue;let C=p[12]+h[D*4]*g,L=p[13]+h[D*4+1]*z,A=p[14]+h[D*4+2]*S,R=(h[4*D]+32768>>11)*32+(h[4*D+2]+32768>>11),B=E[R];if(!B){B=new Float64Array(2+w.length*4);for(let ae=0;ae<B.length;ae+=2)B[ae]=1/0,B[ae+1]=-1/0;E[R]=B,B.number=f.push(B)-1}k[T-b]=B.number,_[0]=Math.min(_[0],C),_[2]=Math.min(_[2],A),M[0]=Math.max(M[0],C),M[2]=Math.max(M[2],A);let F=0,G=0,U=0,K=0,Z=0,J=0;for(let ae=D*i+d,ne=W*i+d;ae<ne;ae+=i){let $=u[ae],Y=u[ae+2];F=Math.min(F,$),G=Math.max(G,$),U=Math.min(U,Y),K=Math.max(K,Y);let re=u[ae+1];Z=Math.min(Z,re),J=Math.max(J,re)}let oe=m*Math.min(1,H);B[0]=Math.min(B[0],L+Z*oe),B[1]=Math.max(B[1],L+J*oe);for(let ae=0;ae<w.length;ae++){let ne=Math.min(H,w[ae]),$=2+ae*4;B[$]=Math.min(B[$],C+F*l*ne),B[$+1]=Math.max(B[$+1],C+G*l*ne),B[$+2]=Math.min(B[$+2],A+U*x*ne),B[$+3]=Math.max(B[$+3],A+K*x*ne)}}}return(b,y)=>{let E=[],f=w.map(()=>[]),_=[1/0,0,1/0],M=[-1/0,0,-1/0],k=new Uint16Array(y-b);v(b,y,[],E,_,M,k);for(let T of E)for(let D=0;D<w.length;D++){let W=new et,H=2+D*4;W.min.set(T[H]-.39,T[0]-.19,T[H+2]-.39),W.max.set(T[H+1]+.39,T[1]+.02,T[H+3]+.39),f[D].push(W)}return{min:_,max:M,groups:f,knobs:s,tileOf:k}}}var Rp={path_shale:.08,path_grass:.07,rod_fittings:.08},Qs=[],Za=new Eo;function Lp(e){return Qs.length=0,e.traverse(t=>{t.isMesh&&(Rp[t.name]||t.userData.within)&&Qs.push(t)}),Qs}function Jl(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Za.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),e.userData.within?Math.hypot(Za.center.x-t.x,Za.center.z-t.z)-Za.radius>e.userData.within:Za.center.distanceTo(t)-Za.radius>Rp[e.name]*n}function Dp(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,c=()=>null){let p=new Re,u=new eo,h=[],i=new Re,d=new eo,l=new j,m=new He,x=0,g=[];function z(f,_,M,k){let T=g[x-1]||={at:new Re().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return _&&T.look&&T.at.equals(f)&&T.block===M&&T.bank===k&&(!M||M.solid)||(T.n++,T.at.copy(f),T.look=_,T.block=M,T.bank=k),T.n}let S=Vi(new Re);function w(){for(;h.length;)h.pop().isolaOccluded=!1}function v(f,_=!1){if(s)for(let M of s.bodies)M.mesh.isolaRanges=!_&&f>0&&M.shown?.[f-1]||null;for(let M of t)M.mesh.isolaRanges=f>0&&M.runs?.[f-1]?.live?M.runs[f-1]:null}let b=e.onBeforeRender,y=e.onAfterShadows,E=e.onAfterRender;return e.onBeforeRender=function(f,_,M){b.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&M.isPerspectiveCamera&&!M.isArrayCamera;k&&u.setFromProjectionMatrix(p.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let T=k&&n.houseHides!==!1?o(M):null,D=k&&n.bankHides!==!1?c(M):null,W=D?T?{hides:A=>D.hides(A)||T.hides(A)}:D:T,H=k&&s?a(M):null,C=z(p,k,T,D);for(let A of t){let{mesh:R,c:B,width:F}=A;if(!B.cells)continue;let G=(A.runs||=[])[x-1]||={starts:new Int32Array(B.cells.first.length),counts:new Int32Array(B.cells.first.length),count:0,live:!1};if(G.live=!n.lodRangeOff,!G.live||!R.visible||R.isolaOccluded)continue;let U=B.cells.groups[F];(G.sight!==C||G.boxes!==U||G.culled!==R.frustumCulled||!Cu(G.pass,A.pass))&&(Wu(A,U,k&&R.frustumCulled?u:null,R.frustumCulled?W:null,G),G.sight=C,G.boxes=U,G.culled=R.frustumCulled,G.pass=A.pass),!G.count&&k&&R.frustumCulled&&(R.isolaOccluded=!0,h.push(R))}let L=null;if(s)for(let A of s.bodies){let{mesh:R}=A,B=A.shown||=[];k&&A.frame&&A.frame!==L&&(L=A.frame,d.setFromProjectionMatrix(i.copy(A.frame).invert().premultiply(p)),f?.getDrawingBufferSize&&n.roomLevels!==!1?(l.setFromMatrixPosition(M.matrixWorld).applyMatrix4(A.frame),l.grain=Pu.px/(.5*M.projectionMatrix.elements[5]*f.getDrawingBufferSize(m).y)):l.grain=0),k&&R.userData.early&&R.visible&&R.onBeforeRender(f,_,M);let F=k&&n.bodyRuns!==!1&&R.visible&&!R.isolaOccluded?s.pass(A,x-1,A.frame?d:u,A.indoors?H:A.house&&T?.solid?n.houseSelf===!1?null:T.self||null:T,A.frame?l:null,H||T&&!T.solid?0:C):null;B[x-1]=F,F&&!F.count&&(R.isolaOccluded=!0,h.push(R))}if(k&&Qs.length&&f?.getDrawingBufferSize&&n.faint!==!1){l.setFromMatrixPosition(M.matrixWorld);let A=.5*Math.abs(M.projectionMatrix.elements[5])*(f.getRenderTarget()?.height||f.getDrawingBufferSize(m).y);for(let R of Qs)R.visible&&!R.isolaOccluded&&Jl(R,l,A)&&(R.isolaOccluded=!0,h.push(R))}if(T?.solid)for(let{mesh:A,drift:R}of r())A.visible&&!A.isolaOccluded&&A.geometry.boundingBox&&T.hides(S.local(A,R))&&(A.isolaOccluded=!0,h.push(A));v(x,!0)},e.onAfterShadows=function(){w(),v(x),y&&y.apply(this,arguments)},e.onAfterRender=function(){E&&E.apply(this,arguments),x=Math.max(0,x-1),v(x)},()=>{w(),x=0,v(0)}}var Kg=e=>e!==0&&(e&1)===0,Hp=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,Cp=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Wp(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(a+.02)/s.y);return a}function Bp(e,t,n,o,r){let s=1/0,a=-1/0;for(let p=t;p<t+n;p++){let u=e.getY(p);u<s&&(s=u),u>a&&(a=u)}let c=o+s*r;return c>.03&&c<1&&(a-s)*r>.02?c+.02:0}function Pp(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let c=t;c<t+n;c++){let p=e.getY(c);p<s&&(s=p),p>a&&(a=p)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function Fp(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,c=s-6,p=s-3,u=0,h=0;for(let d=0;d<3;d++){let l=e[s+d]+e[a+d]-e[c+d]-e[p+d],m=e[a+d]-e[s+d];u+=l*l/4,h+=m*m}let i=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let d=0;d<3;d++){let l=(e[s+d]+e[a+d])/2,m=l+i*(l-(e[c+d]+e[p+d])/2),x=.03*(e[a+d]-e[s+d]);e[s+d]=o(m-x),e[a+d]=o(m+x)}}}var Xg=.27,Yg=.23,e1=.22;function Np(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!Kg(t[a*4+3])){a++;continue}let c=a*3;a+=8;let p=0,u=0,h=!1,i=0,d=0,l=0,m=0,x=0,g=0;for(let b=0;b<4;b++){let y=c+b*6,E=e[y+3]-e[y],f=e[y+4]-e[y+1],_=e[y+5]-e[y+2],M=(e[y]+e[y+3])/2,k=(e[y+1]+e[y+4])/2,T=(e[y+2]+e[y+5])/2;s[b]=Math.sqrt(E*E+f*f+_*_),s[b]>u&&(u=s[b]),b&&(p+=Math.sqrt((M-m)**2+(k-x)**2+(T-g)**2),E*i+f*d+_*l<0&&(h=!0)),i=E,d=f,l=_,m=M,x=k,g=T}if(!p||!h&&u<=Xg*p&&s[3]<=e1*1.6*u)continue;r++;let z=Math.min(1,Yg*p/u),S=0,w=0,v=0;for(let b=0;b<4;b++){let y=c+b*6,E=(e[y+3]-e[y])*S+(e[y+4]-e[y+1])*w+(e[y+5]-e[y+2])*v<0?-1:1,f=E*.5*z*(b===3&&s[3]>e1*u?e1*u/s[3]:1);for(let _=0;_<3;_++){let M=(e[y+_]+e[y+_+3])/2,k=f*(e[y+_+3]-e[y+_]);e[y+_]=Math.round(M-k),e[y+_+3]=Math.round(M+k)}S=e[y+3]-e[y],w=e[y+4]-e[y+1],v=e[y+5]-e[y+2]}}return r}async function Op(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let p=e.getX(c);r[c+1]=r[c]+p,s[c]=Math.round(t.getX(c)*65535),(!n||s[c]<32768||s[c]===65535)&&(a+=p)}return{fileStart:r,bph:s,capacity:a}}async function Ip(e,t,n,o,r=!1){let s=e.position,a=e.color,c=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!c?.normalized||s.itemSize!==3||a.itemSize!==3||c.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||c.isInterleavedBufferAttribute||s.count!==a.count||s.count!==c.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let p=s.array,u=a.array,h=c.array,i=t.length-1,d=t[i],l=r||d===s.count,m=l?p:new Int16Array(3*d),x=l?u:new Uint8Array(4*d);function g(z,S){let w=3*t[z],v=4*t[z];for(let b=z;b<S;b++){let y=4*t[b+1];for(let E=4*n[b];v<y;E+=4)m[w++]=p[E],m[w++]=p[E+1],m[w++]=p[E+2],x[v++]=u[E],x[v++]=u[E+1],x[v++]=u[E+2],x[v++]=h[E]}}for(let z=0;z<i;z+=8192)z&&await o(),g(z,Math.min(z+8192,i));return{position:new ye(m.subarray(0,3*d),3,!0),paint(z,S,w){let v=new Tf(x.subarray(4*S,4*w),4);z.setAttribute("color",new cs(v,3,0,!0)),z.setAttribute("_height4",new cs(v,1,3,!0))}}}var Zg=2.823529411764706,Qg=2,Jg=130,t1=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function qp(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:c,phase:p,pos:u,hf:h,col:i}=e,d=new Uint32Array(r+1),l=new Map,m=new Map;for(let b=0;b<r;b++)d[b+1]=d[b]+s[b];let x=b=>a[b]*16+s[b],g=(b,y)=>(b+512)*1024+y+512,z=b=>[c[b*3]*1,c[b*3+2]*.68];for(let b=0;b<r;b++)if(p[b]<t){let[y,E]=z(b),f=g(Math.floor(y/256),Math.floor(E/256)),_=l.get(f);_||l.set(f,_=[]),_.push(b),_=m.get(x(b)),_||m.set(x(b),_=[]),_.push(b)}let S=new Float32Array(r);for(let b=0;b<r;b++)if(p[b]<t){let y=255;for(let E=d[b];E<d[b+1];E++)y=Math.min(y,h[E*4]);S[b]=y*Zg}let w=(b,y,E)=>{let f=c[b*3+1]*.033,_=Math.floor(y/256),M=Math.floor(E/256),k=0,T=0;for(let D=_-1;D<=_+1;D++)for(let W=M-1;W<=M+1;W++)for(let H of l.get(g(D,W))||[]){if(S[H]>600)continue;let C=c[H*3]*1-y,L=c[H*3+2]*.68-E,A=1/(C*C+L*L+900);k+=A*(c[H*3+1]*.033-S[H]),T+=A}return T?f-k/T:0},v=0;for(let b=0;b<r;b++){if(p[b]<t||p[b]>=o)continue;let[y,E]=z(b),f=t1(n+b),_=t1(n+b+1540483477),M=f*6.283185307179586,k=380+380*_,T=y+k*Math.cos(M),D=E+k*Math.sin(M),W=x(b),H=-1,C=1/0,L=Math.floor(T/256),A=Math.floor(D/256),R=w(b,y,E);if(R>Jg)continue;for(let J=0;J<=3&&(J-1)*256<C;J++)for(let oe=L-J;oe<=L+J;oe++)for(let ae=A-J;ae<=A+J;ae++)if(Math.max(Math.abs(oe-L),Math.abs(ae-A))===J)for(let ne of l.get(g(oe,ae))||[]){if(x(ne)!==W)continue;let $=Math.hypot(c[ne*3]*1-T,c[ne*3+2]*.68-D)+Qg*Math.abs(S[ne]-R);$<C&&(C=$,H=ne)}if(H<0){let J=m.get(W);if(!J)continue;H=J[Math.floor(_*J.length)]}let B=(t1(n+b+461845907)-.5)*.9,F=Math.cos(B),G=Math.sin(B),U=d[b]*4,K=d[H]*4,Z=s[b]*4;for(let J=0;J<Z;J+=4){let oe=u[K+J],ae=u[K+J+2];u[U+J]=Math.round(F*oe+G*ae),u[U+J+1]=u[K+J+1],u[U+J+2]=Math.round(F*ae-G*oe),h[U+J]=h[K+J],i[U+J]=i[K+J],i[U+J+1]=i[K+J+1],i[U+J+2]=i[K+J+2]}v++}return v}var a1="ISOLA_meadow_codec",e4=843271497,n1=11,F0=1<<n1,Gp=1<<23,N0=64,r1=N0+88,t4=0,o4=1,n4=11,r4=12,a4=13,s4=14,i4=24,jp=32,Kp=jp+128,Xp=Kp+64,Yp=Xp+48,Vp=Yp+8;var Up=e=>e>>>1^-(e&1),c4=255/720,Zp=8192,V0=32768,l4=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function O0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function q0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function I0(e,t,n,o,r){let s=q0(e,t,n,r),a=n-.5-s*o,c=n+.5-s*o,p=a>e[t]?a:e[t],u=c<e[t+1]?c:e[t+1];return p<u?(e[t]=p,e[t+1]=u,!0):(e[t]=a,e[t+1]=c,!1)}var f4=(e,t)=>e>>t&1&&e>>t+1===0;function o1(e,t,n,o,r,s,a){let c=new Float64Array(2),p=!1;for(let u=0;u<n;u++){if(f4(a,u))continue;if(!p){O0(c,0,e[(t+u)*4+o]),p=!0;continue}let h=e[(t+u)*4+o],i=q0(c,0,h,s),d=Math.round(i*r+c[0]),l=Math.round(i*r+c[1]);if(h!==d&&(h!==l||l===d)||!I0(c,0,h,r,s))return 0}return 1}function u4(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function d4(e,t,n,o){let{nb:r,cnt:s,pat:a,root:c}=n,p=0,u=0,h=0;for(let d=0;d<r;d++){if(o.upTo&&n.phase[d]>=o.upTo)continue;let l=s[d]=e.res(t4,8,s[d]);a[d]=e.res(o4+(l<9?l:9),0,a[d]),p=c[d*3]=e.res(n4,p,c[d*3]),u=c[d*3+1]=e.res(r4,u,c[d*3+1]),h=c[d*3+2]=e.res(a4,h,c[d*3+2])}let i=new Uint32Array(r+1);for(let d=0;d<r;d++)i[d+1]=i[d]+s[d];$p(e,n,o,i,!0),t&&$p(t,n,o,i,!1)}function $p(e,t,n,o,r){let{nb:s,cnt:a,pat:c,phase:p,pos:u,hf:h,col:i}=t,d=e.enc,l=n.w,m=n.cw,x=n.cs,g=[n.step[0],n.step[2],n.step[1]],z=g.map(M=>1/M),S=new Float64Array(24),w=new Float64Array(32),v=new Float64Array(6),b=new Float64Array(3),y=[];for(let M of Object.keys(l)){let k=new Float64Array(256);l[M].forEach((T,D)=>{T&&T.forEach((W,H)=>W.forEach((C,L)=>{k[(D*4+H)*8+L]=C}))}),y[M]=k}let E=128,f=128,_=128;for(let M=0;M<s;M++){if(p[M]<Zp!==r)continue;let k=o[M],T=a[M],D=c[M],W=D===0&&T===8?0:1,H=y[D],C=m[D],L=e.res(s4+(T<9?T:9),3,d?u4(h,k,T):0),A=e.res(i4+W,5,d?o1(u,k,T,0,g[0],z[0],L)|o1(u,k,T,1,g[1],z[1],L)<<1|o1(u,k,T,2,g[2],z[2],L)<<2:0),R=0,B=0,F=0,G=!1;for(let Z=0;Z<T;Z++){let J=(k+Z)*4,oe=L>>Z&1,ae=oe&&L>>Z+1===0,ne=jp+(W*8+(Z<7?Z:7))*8;if(ae)u[J]=e.res(ne+6,-R,u[J]),u[J+2]=e.res(ne+6,-F,u[J+2]),u[J+1]=e.res(ne+6,-B,u[J+1]);else{if(Z===0)b[0]=0,b[1]=0,b[2]=0;else if(H){let te=S[0],ee=S[1],q=S[2],N=Z*32;for(let P=1;P<Z;P++){let O=w[P*4],Q=w[P*4+1],se=w[P*4+2],fe=H[N+P-1],he=H[N+8+P-1];te+=fe*O-he*se,q+=fe*se+he*O,ee+=H[N+16+P-1]*Q+H[N+24+P-1]*w[P*4+3]}b[0]=te,b[1]=ee,b[2]=q}else b[0]=S[(Z-1)*3],b[1]=S[(Z-1)*3+1],b[2]=S[(Z-1)*3+2];for(let te=0;te<3;te++){let ee=J+te;if(G&&A>>te&1){let q=g[te],N=e.res(ne+3+te,q0(v,te*2,b[te],z[te]),d?q0(v,te*2,u[ee],z[te]):0),P=N*q+v[te*2],O=N*q+v[te*2+1],Q=Math.round(P),se=Math.round(O);if(Q===se)u[ee]=Q;else{let fe=(Q+.5-P)/(O-P),he=fe<0?0:fe>=1?7:Math.floor(fe*8);u[ee]=Q+e.res(Yp+he,0,u[ee]-Q)}}else u[ee]=e.res(ne+te,Math.round(b[te]),u[ee])}}let $=u[J],Y=u[J+1],re=u[J+2];if(S[Z*3]=$,S[Z*3+1]=Y,S[Z*3+2]=re,Z){let te=$-S[0],ee=re-S[2];w[Z*4]=te,w[Z*4+1]=Y-S[1],w[Z*4+2]=ee,w[Z*4+3]=Math.sqrt(te*te+ee*ee)}oe&&(R+=$,B+=Y,F+=re),!ae&&(G?(A&1&&I0(v,0,$,g[0],z[0]),A&2&&I0(v,2,Y,g[1],z[1]),A&4&&I0(v,4,re,g[2],z[2])):(O0(v,0,$),O0(v,2,Y),O0(v,4,re),G=!0))}let U=-1;for(let Z=0;Z<T;Z++){let J=(k+Z)*4,oe=L>>Z&1,ae=Kp+(W*8+(Z<7?Z:7))*4,ne;if(oe&&U>=0)ne=e.res(ae,U,h[J]);else{let $=-1,Y=-1;for(let te=Z-1;te>=0;te--){let ee=h[(k+te)*4];if(ee>0&&ee<255){$=te;break}Y<0&&(Y=te)}let re=$>=0?1:2;if($<0&&($=Y),$>=0){let te=Math.round(h[(k+$)*4]+c4*(S[Z*3+1]-S[$*3+1]));te=te<0?0:te>255?255:te,ne=e.res(ae+re,te,h[J])}else ne=e.res(ae+3,0,h[J])}h[J]=ne,oe&&U<0&&(U=ne)}let K=k*4;for(let Z=0;Z<T;Z++){let J=(k+Z)*4,oe=W*8+(Z<7?Z:7),ae=Xp+oe*3,ne=C&&C[Z],$,Y,re;if(Z===0)$=f,Y=E,re=_;else if(ne){let O=i[K],Q=i[K+1],se=i[K+2],fe=ne[0],he=ne[1],X=ne[2];Y=O+fe[Z-1],$=Q+he[Z-1],re=se+X[Z-1];for(let ce=1;ce<Z;ce++){let le=K+ce*4;Y+=fe[ce-1]*(i[le]-O),$+=he[ce-1]*(i[le+1]-Q),re+=X[ce-1]*(i[le+2]-se)}}else Y=i[J-4],$=i[J-3],re=i[J-2];let te=e.res(ae+1,Math.round($),i[J+1]),ee=te-$,q=x[oe],N=e.res(ae,Math.round(Y+q[0]*ee),i[J]),P=e.res(ae+2,Math.round(re+q[1]*ee),i[J+2]);i[J]=N,i[J+1]=te,i[J+2]=P,Z===0&&(E=N,f=te,_=P)}}}function Qp(e){let t=0,n=()=>{let a=0,c=0,p;do p=e[t++],a+=(p&127)*2**c,c+=7;while(p&128);return a},o=new Uint32Array(Vp*r1),r=new Uint8Array(Vp*F0),s=n();for(let a=0;a<s;a++){let c=n(),p=n(),u=0,h=0;for(let i=0;i<p;i++){u+=n();let d=n();o[c*r1+u]=d|h<<16,r.fill(u,c*F0+h,c*F0+h+d),h+=d}}return{fc:o,lut:r}}var G0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&F0-1,s=this.lut[t<<n1|r],a=this.fc[t*r1+s];if(o=(a&65535)*(o>>>n1)+r-(a>>>16),o<Gp){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Gp)}if(this.x=o,s<N0)return n+Up(s);let c=s-N0,p=c>>2;return n+Up(((4|c&3)<<p|this.raw(p))+N0-4)}};function Jp(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==e4)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function m4(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function eh(e,t,n,o,r,s=!1){let a=m4(n.nb,n.nv);for(let c=0;c<n.nb;c++)a.phase[c]=l4(n.b0+c);return d4(new G0(e,o.rans,o.bits),r?new G0(e,r.rans,r.bits):null,a,t),s&&!r&&qp(a,Zp,n.b0,s===!0?65536:s),p4(a)}var th={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function p4(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function s1(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},c=null;if(n){let p=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:p.subarray(o.b,o.b+o.bRans),bits:p.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:c}}function i1(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}async function oh({o:e,mat:t,name:n,table:o,meshes:r,homeInverse:s,groundY:a,ground:c,footprint:p,half:u,maxWidth:h,knobs:i,rootQuant:d,windify:l,breathe:m,expanded:x}){let g=e.geometry,z=o.geometry||o.children[0]?.geometry,S=g.userData||{};Gt({type:"stage",stage:"expanding"});let w=S.patterns||[],v={root:z.attributes.position,col:z.attributes.color||null,ph:z.attributes._phase,cnt:z.attributes._count,pat:z.attributes._pattern},b=!!g.attributes.color,y=v.root.count,E=g.attributes.position.count,f=performance.now();o.updateWorldMatrix(!0,!1);let _=(o.geometry?o:o.children[0]).matrixWorld,M=new j,k=Uint16Array.from({length:y},(X,ce)=>v.pat.getX(ce)),T=w.map(X=>X.join()===Gi),D=w.map(X=>X.length/3),W=w.map(X=>X.join()===Gi?Au:X),H=_u(g,e.scale,s,c,p),C=u,{fileStart:L,bph:A,capacity:R}=await Op(v.cnt,v.ph,C,m),B=new Int16Array(R*4),F=b?null:new Uint8Array(R*3),G=new Uint16Array(R),U=0,K=w.map(X=>Cp(Math.max(...X)+1,X,Gi)),Z=[],J=[],oe=new Uint32Array(y+1),ae=new Float32Array(y*3);for(let X=0;X<y;X++){(X&16383)===0&&X&&await m({type:"stage",stage:"expanding",frac:.6*X/y});let ce=Math.round(v.root.getX(X)*32767),le=Math.round(v.root.getY(X)*32767),xe=Math.round(v.root.getZ(X)*32767);M.set(ce,le,xe).divideScalar(32767).applyMatrix4(_),ae[X*3]=M.x,ae[X*3+1]=M.y,ae[X*3+2]=M.z;let ve=L[X+1]-L[X],ze=A[X];if(oe[X]=U,A[X]=ze===65535?0:ze,C&&A[X]>=V0)continue;let _e=H(M.x,M.y,M.z,L[X],ve,A[X]/65535),Se=_e?ve:C?0:ve&1;if(!Se)continue;let De=_e?Eu(M.x,M.y,M.z,s,a,g.attributes.position,L[X],e.scale):0;_e&&!K[k[X]]&&(De-=Bp(g.attributes.position,L[X],ve,M.y+De-a(M.x,M.z),e.scale.y)),_e&&K[k[X]]&&(Z.push(U),J.push(ve),Wp(g.attributes.position,L[X],ve,M.y,a(M.x,M.z),e.scale)),_e&&(De-=Pp(g.attributes.position,L[X],ve,M.y+De-a(M.x,M.z),e.scale.y));let Ne=le+Math.round(De*(32767/_.elements[5])),ct=Hp(_e,ve===8&&T[k[X]]);for(let ut=0;ut<Se;ut++){let zt=(U+ut)*4;B[zt]=ce,B[zt+1]=Ne,B[zt+2]=xe,B[zt+3]=ct,G[U+ut]=ze}if(F){let ut=Math.round(v.col.getX(X)*255),zt=Math.round(v.col.getY(X)*255),ge=Math.round(v.col.getZ(X)*255);for(let Fe=0;Fe<Se;Fe++)F[(U+Fe)*3]=ut,F[(U+Fe)*3+1]=zt,F[(U+Fe)*3+2]=ge}U+=Se}oe[y]=U,L[y]!==E&&console.warn("meadow repack: vertex count mismatch",L[y],E);let ne=X=>oe[X+1]>oe[X]&&B[oe[X]*4+3]!==0;{let X=new j,ce=new Kt,le=new j;_.decompose(X,ce,le),Math.abs(ce.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),d.c.value.copy(X),d.h.value.copy(le)}g.attributes._height&&!g.attributes._height4&&(g.setAttribute("_height4",g.attributes._height),g.deleteAttribute("_height"));let $={},Y=X=>{let ce=X.isInterleavedBufferAttribute?X.data.array:X.array,le=X.itemSize,xe=X.isInterleavedBufferAttribute?X.data.stride:le,ve=X.isInterleavedBufferAttribute?X.offset:0,ze=new ce.constructor(U*le);for(let _e=0;_e<y;_e++){let Se=oe[_e+1]-oe[_e];if(!Se)continue;let De=oe[_e]*le,Ne=L[_e]*xe+ve;for(let ct=0;ct<Se;ct++,De+=le,Ne+=xe)for(let ut=0;ut<le;ut++)ze[De+ut]=ce[Ne+ut]}return new ye(ze,le,X.normalized)},re=await Ip(g.attributes,oe,L,m,!C);if(re){$.position=re.position,Fp(re.position.array,Z,J);for(let X=0;X<y;X+=32768)Np(re.position.array,B,oe[X],oe[Math.min(y,X+32768)]),await m()}else for(let[X,ce]of Object.entries(g.attributes))$[X]=U<E?Y(ce):ce;C&&await m(),$._root3q=new ye(B.subarray(0,U*4),4,!0),$._phase=new ye(G.subarray(0,U),1,!0),F&&($.color=new ye(F.subarray(0,U*3),3,!0));let te=(X,ce,le)=>X.isInterleavedBufferAttribute?new cs(X.data,X.itemSize,X.offset+ce*X.data.stride,X.normalized):new ye(X.array.subarray(ce*X.itemSize,le*X.itemSize),X.itemSize,X.normalized),ee=z.userData||{},q=Ap($,oe,e.scale,_,h,i),N=ee.bladeChunks&&ee.bladeChunks.length?ee.bladeChunks:[{bladeStart:0,bladeCount:y}],P=(X,ce)=>M.set(X[ce],X[ce+1],X[ce+2]).divideScalar(32767).applyMatrix4(_).toArray().map(Math.fround),O=(X,ce,le)=>{if(!X.runs)return Q(ce,le);let xe=Math.ceil(X.bladeCount/4),ve=X.runs.slice(Math.floor((ce-X.bladeStart)/xe),Math.ceil((le-X.bladeStart)/xe)),ze=ve.map(Se=>P(Se,0)),_e=ve.map(Se=>P(Se,3));return{min:[0,1,2].map(Se=>Math.min(...ze.map(De=>De[Se]))),max:[0,1,2].map(Se=>Math.max(..._e.map(De=>De[Se])))}};function Q(X,ce){let le=1/0,xe=1/0,ve=1/0,ze=-1/0,_e=-1/0,Se=-1/0;for(let De=X*3;De<ce*3;De+=3){let Ne=ae[De],ct=ae[De+1],ut=ae[De+2];le=Math.min(le,Ne),xe=Math.min(xe,ct),ve=Math.min(ve,ut),ze=Math.max(ze,Ne),_e=Math.max(_e,ct),Se=Math.max(Se,ut)}return{min:[le,xe,ve],max:[ze,_e,Se]}}let se=[];for(let X=0;X<N.length;X++){let ce=N[X],le=ce.bladeStart+ce.bladeCount,{min:xe,max:ve}=O(ce,ce.bladeStart,le),ze=ce.max?[0,1,2].map(Ne=>Math.max(ce.max[Ne]-ve[Ne],xe[Ne]-ce.min[Ne],0)):[1,1,1],_e=Math.ceil(ce.bladeCount/4),Se=C?oe:L,De=ce.bladeStart;for(;De<le;){let Ne=De,ct=0;for(;Ne<le&&Ne-De<_e;){let I=Se[Ne+1]-Se[Ne];if(ct+I>65535)break;ct+=I,Ne++}Ne===De&&(Ne=De+1);let ut=1048576,zt=q(De,Ne),{tileOf:ge}=zt,Fe=new Float64Array(Ne-De),$e=0,Rt=0,nt=0;for(let I=De;I<Ne;I++)ne(I)&&(Fe[$e++]=(ge[I-De]*65536+A[I])*ut+(I-De),Rt+=D[k[I]]||0,nt+=W[k[I]]?.length||0);Fe.subarray(0,$e).sort();let _t=new Uint16Array(Rt*3+nt),kt=new Float32Array($e),Lt=new Uint32Array($e),je=new Uint32Array($e),Ft=Rt*3,Dt=oe[De],Nt=oe[Ne],Wt=0,Bt=0,Ho=Ft;zt.first=new Uint32Array(zt.groups[0].length+1).fill($e),delete zt.tileOf;for(let I=0;I<$e;I++){let V=De+Fe[I]%ut,ie=A[V];for(;Bt<=ge[V-De];)zt.first[Bt++]=I;let de=w[k[V]],me=oe[V]-Dt;for(let Le=0;Le<de.length;Le++)_t[Wt++]=me+de[Le];kt[I]=Math.fround(ie/65535),Lt[I]=Wt;let Te=W[k[V]];for(let Le=0;Le<Te.length;Le++)_t[Ho++]=me+Te[Le];je[I]=Ho}let{min:cn,max:qo}=O(ce,De,Ne);for(let I=0;I<3;I++)cn[I]-=ze[I],qo[I]+=ze[I];se.push({vA:Dt,vB:Nt,index:_t,min:cn,max:qo,lodR1:kt,lodEnd:Lt,slimEnd:je,whole:Ft,cells:zt}),De=Ne}await m({type:"stage",stage:"expanding",frac:.6+.4*(X+1)/N.length})}o.removeFromParent(),z.dispose(),x(),console.info(`meadow repack: ${y} blades, ${U+" of "+E+(C?" verts (phone: half the blades)":" verts")}, ${w.length} patterns, ${se.length} sub-chunks (uint16) expanded in ${(performance.now()-f).toFixed(0)} ms`),e.updateWorldMatrix(!0,!1);let fe=new j;e.matrixWorld.decompose(new j,new Kt,fe),t.vertexColors=!0,t.needsUpdate=!0,l(t,"blade",!0,fe.toArray(),!0,!0,!0);let he=[];se.forEach((X,ce)=>{let le=new Ve;for(let[ze,_e]of Object.entries($))le.setAttribute(ze,te(_e,X.vA,X.vB));re&&re.paint(le,X.vA,X.vB),le.setIndex(new ye(X.index,1)),X.index=null;let xe=new et;xe.min.set(...X.min).divide(e.scale),xe.max.set(...X.max).divide(e.scale),le.boundingBox=xe,le.boundingSphere=xe.getBoundingSphere(new Eo),le.userData=g.userData;let ve;ce===0?(ve=e,e.geometry=le):(ve=new Ae(le,e.material),ve.name=e.name+"_c"+ce,ve.userData=e.userData,ve.castShadow=e.castShadow,ve.receiveShadow=e.receiveShadow,e.parent.add(ve),ve.position.copy(e.position),ve.quaternion.copy(e.quaternion),ve.scale.copy(e.scale),r.push(ve)),he.push(ve),Hn.push({mesh:ve,c:X})}),g.dispose(),console.info(`blades: ${he.length} frustum-culled sub-chunks`),e.userData.keepPainted=!0,e.userData.shadowRole={material:n,cast:!1,receive:!0,response:"meadow"}}var Js=-3.52,nh=.812,U0=.28,h4=.015,{abs:v4,floor:rh,max:x4,min:ah,round:sh}=Math;function g4(e){let t=lt.x[0]+.12,n=lt.x[1]-.12,o=ah(Js-lt.z[0],lt.z[1]-Js)-.12,r=sh((n-t)/U0),s=sh((o-.06)/U0),a=new j,c=[],p=[],u=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[h,i]of e)for(let d=0;d<h.count;d++){a.fromBufferAttribute(h,d).applyMatrix4(i);let l=v4(a.z-Js),m=rh((a.x-t)/U0),x=rh((l-.06)/U0),g=a.y+nh*l,z=u[a.z>Js?1:0];for(let S of[m,m+1])for(let w of[x,x+1])S>=0&&S<=r&&w>=0&&w<=s&&(z[w*(r+1)+S]=ah(z[w*(r+1)+S],g))}return u.forEach((h,i)=>{let d=c.length/3,l=0;for(let m of h)m<1/0&&(l=x4(l,m));if(l)for(let m=0;m<=s;m++)for(let x=0;x<=r;x++){let g=h[m*(r+1)+x],z=.06+(o-.06)*m/s;if(c.push(t+(n-t)*x/r,(g<1/0?g:l-.25)-nh*z-h4,Js+(i?z:-z)),x&&m){let S=d+m*(r+1)+x;p.push(S,S-1,S-r-1,S-1,S-r-2,S-r-1)}}}),{pos:c,index:p}}function ih(e,t,n){let o=new Re().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let h=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:a}=g4(r);if(!a.length)return null;let c=new Ve;c.setAttribute("position",new Ge(s,3)),c.setAttribute("normal",new Ge(s.map((u,h)=>h%3===1?1:0),3)),c.setIndex(a);let p=new Ae(c,new St({color:3809557,side:Ke}));return p.name="The boards under the tiles",p.userData.houseWarp=p.userData.keepPainted=!0,n.add(p),p}var y4=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),c1=128,uh=2400,ch=2;function w4(e,t=uh){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var b4=new Re;function lh(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?b4.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,p=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,h=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,i=[];for(let d=0;d<a;d+=c1*3){let l=new et,{min:m,max:x}=l;for(let g=d,z=Math.min(a,d+c1*3);g<z;g++){let S=(t?t[g]:g)*p+u,w=c[S]*h,v=c[S+1]*h,b=c[S+2]*h,y=s[0]*w+s[4]*v+s[8]*b+s[12],E=s[1]*w+s[5]*v+s[9]*b+s[13],f=s[2]*w+s[6]*v+s[10]*b+s[14];y<m.x&&(m.x=y),y>x.x&&(x.x=y),E<m.y&&(m.y=E),E>x.y&&(x.y=E),f<m.z&&(m.z=f),f>x.z&&(x.z=f)}i.push(l.expandByScalar(n))}return i}function dh(){let e=[],t=new WeakSet,n=[],o={};function r(i,d=.02,l=!1){if(t.has(i)||!w4(i,l||i.userData.houseWarp?1:uh))return null;t.add(i),i.updateWorldMatrix(!0,!1);let m=i.geometry,x=new Map,g=i.matrixWorld.clone(),z=l?.isMatrix4?n.find(w=>w.equals(l))||n[n.push(l.clone())-1]:null;for(let w of new Set([m.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(v=>v.index)])){if(w===void 0||w&&!w.array)continue;let v=lh(i,w?w.array:null,d,void 0,z),b=new et;for(let y of v)b.union(y),z&&(y.room=!0,y.slack=Math.max(0,d-.02));x.set(w||o,{boxes:v,all:b,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:m.attributes.position.count})}let S={mesh:i,g:m,at:g,levels:x,runs:[],stray:d,indoors:!!l,frame:z,house:!!i.userData.houseWarp,own:i.onBeforeRender!==da.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(w=>w.boxes.length))};return e.push(S),S}function s(i,d=null){let l=e.find(z=>z.mesh===i),m=i.userData.lod,x=i.geometry.attributes.position;if(!l||!m||!l.at.equals(i.matrixWorld))return;let g=d?{array:d,itemSize:3,count:d.length/3}:x;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let z of[m.near,m.far,...(m.fine||[]).map(S=>S.index)])if(z?.array&&!l.levels.has(z)){let S=lh(i,z.array,l.stray,g,l.frame),w=new et;for(let v of S)w.union(v),l.frame&&(v.room=!0,v.slack=Math.max(0,l.stray-.02));l.levels.set(z,{boxes:S,all:w,bytes:z.array.BYTES_PER_ELEMENT,count:z.count}),S.length>l.most&&(l.most=S.length,l.runs.length=0)}}}function a(i,d,{whole:l,ranges:m,boxes:x,levels:g},z){let S=e.find(b=>b.mesh===i);if(!S||!S.frame||S.own||!S.levels.has(i.geometry.index))return!1;let w=[],v=new et;for(let b=0;b<x.length;b+=6){let y=new et;y.min.fromArray(x,b),y.max.fromArray(x,b+3),y.expandByScalar(S.stray),y.room=!0,y.slack=Math.max(0,S.stray-.02),w.push(y),v.union(y)}return S.levels.set(d,{boxes:w,all:v,bytes:d.array.BYTES_PER_ELEMENT,count:l,ranges:m,levels:g,errors:z}),w.length>S.most&&(S.most=w.length,S.runs.length=0),i.geometry.setIndex(d),i.geometry.setDrawRange(0,l),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function p(i,d,l,m,x=null,g=0){let{mesh:z,g:S,at:w}=i,v=z.geometry===S?i.levels.get(S.index||o):null;if(!v||!z.frustumCulled||!w.equals(z.matrixWorld))return null;let{count:b}=v,y=i.runs[d]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},E=Math.max(0,S.drawRange.start),f=Math.min(b,E+S.drawRange.count),_=x?x.grain:0;return g&&y.sight===g&&y.level===v&&y.block===m&&y.grain===_&&y.from===E&&y.upto===f?y.said:(y.sight=g,y.level=v,y.block=m,y.grain=_,y.from=E,y.upto=f,y.said=u(i,v,y,l,m,x,E,f))}function u(i,d,l,m,x,g,z,S){let{boxes:w,bytes:v}=d;if(l.count=l.drawn=0,!m.intersectsBox(d.all))return l;let b=y4(m,d.all);if(x?.apart?.(d.all)&&(x=null),i.own)return w.some(M=>(b||m.intersectsBox(M))&&!(x&&x.hides(M)))?null:c;if(d.ranges){let{ranges:M,levels:k,errors:T}=d,D=0,W=-1;for(let H=0;H<w.length;H++){let C=w[H];if(!(b||m.intersectsBox(C))||x&&x.hides(C))continue;let L=0;if(g){let B=Math.max(C.min.x-g.x,0,g.x-C.max.x),F=Math.max(C.min.y-g.y,0,g.y-C.max.y),G=Math.max(C.min.z-g.z,0,g.z-C.max.z),U=Math.sqrt(B*B+F*F+G*G)*g.grain;for(;L<T.length&&T[L]<=U;)L++}let A=M[(H*k+L)*2],R=M[(H*k+L)*2+1];R&&(A===W?l.counts[D-1]+=R:(l.starts[D]=A*v,l.counts[D++]=R),W=A+R,l.drawn+=R)}return l.count=D,l}let y=c1*3,E=0,f=-ch-2,_=0;for(let M=Math.floor(z/y),k=Math.min(w.length,Math.ceil(S/y));M<k;M++){if(!(b||m.intersectsBox(w[M]))||x&&x.hides(w[M]))continue;let T=Math.max(z,M*y),D=Math.min(S,(M+1)*y);E&&M-f<=ch+1?l.counts[E-1]+=D-_:(l.starts[E]=T*v,l.counts[E++]=D-T),f=M,_=D}l.count=E;for(let M=0;M<E;M++)l.drawn+=l.counts[M];return l}return{add:r,boxesNow:i=>e.find(l=>l.mesh===i&&!l.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(d=>d.mesh===i),levelsOf:s,graded:a,pass:p,bodies:e}}var fh={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function $r(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(fh[e.name])return fh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:e.name.includes(t.substrings.bench)?.06:0}var{abs:$0,atan2:j0,ceil:mh,cos:l1,floor:ei,max:ti,min:S4,PI:f1,sin:u1,sqrt:ph}=Math,K0=(e,t)=>ph(e*e+t*t),Ro=300,Qa=.5,M4=84,yr=mh(M4/Qa),E4=.06,z4=.1,d1=.06,_4=0;function hh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:c}=e,p=new Float32Array(Ro*yr),u=new Float32Array(Ro),h=NaN,i=0,d=0,l=0,m=2*f1/Ro,x=0,g=!0,z=0,S=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let k=0;k<n-1;k++){let T=M*n+k;S[T]=S4(c[T],c[T+1],c[T+n],c[T+n+1])}let w=new Float64Array(yr),v=new Float64Array(yr),b=new Int32Array(Ro);function y(M){b[M]=z;let k=n-1,T=t+E4,D=l1(l+M*m),W=u1(l+M*m),H=-1/0,C=g,L=0;for(let A=0,R=M*yr;A<yr;A++,R++){let B=w[A],F=ei((h+D*B-o)/s-.5),G=ei((d+W*B-r)/a-.5),U=F<0||G<0||F>=k||G>=k?-9:S[G*n+F];if(U<T)H=-1/0,C=!1;else{let K=(U-z4-i)/v[A];K>H&&(H=K),C&&(L=v[A])}p[R]=H}u[M]=L}function E(M){if(!(M.y<t-.2))return!1;if($0(M.x-h)+$0(M.y-i)+$0(M.z-d)<d1)return!0;h=M.x,i=M.y,d=M.z,z=++_4;let k=o+n*s,T=r+n*a;if(x=ei(K0(ti(o-h,0,h-k),ti(r-d,0,d-T))/Qa)*Qa,g=x<4,l=-f1,m=2*f1/Ro,!g){let D=j0((r+T)/2-d,(o+k)/2-h),W=l1(D),H=u1(D),C=0;for(let L of[o-h,k-h])for(let A of[r-d,T-d])C=ti(C,$0(j0(W*A-H*L,W*L+H*A)));l=D-C,m=2*C/(Ro-1)}for(let D=0;D<yr;D++)w[D]=x+(D+.5)*Qa,v[D]=x+(D+1)*Qa;return!0}function f(M){return M.bank>>1!==z&&(M.bank=z*2+(_(M)?1:0)),(M.bank&1)===1}function _({min:M,max:k}){let T=ti(M.x-h,0,h-k.x),D=ti(M.z-d,0,d-k.z),W=K0(T,D)-d1,H=ei((W-x)/Qa)-2;if(H<0||H>=yr)return!1;let C=(M.x+k.x)/2-h,L=(M.z+k.z)/2-d,A=j0(L,C),R=K0(k.x-M.x,k.z-M.z)/2,B=K0(C,L);if(B<2*R)return!1;let F=R/ph(B*B-R*R),G=B+R,U=(k.y-i+d1)/W,K=g?A-l:j0(u1(A-l-m*Ro/2),l1(A-l-m*Ro/2))+m*Ro/2,Z=ei((K-F)/m)-1,J=mh((K+F)/m)+1;if(!g&&(Z<0||J>=Ro))return!1;for(let oe=Z;oe<=J;oe++){let ae=(oe%Ro+Ro)%Ro;if(b[ae]!==z&&y(ae),!(p[ae*yr+H]>U)||u[ae]&&G>u[ae]-1)return!1}return!0}return{from:E,hides:f}}var vh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],k4=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],T4=[7,4,9,9,4,11,4,0,11,11,0,13],X0=[vh,k4,T4];function xh(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function gh(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let d=0;d<r;d++){let l=d*48,m=o[l];for(let g=1;g<48;g++)if(o[l+g]!==m+vh[g])return null;let x=Math.min(4095,Math.max(0,t(m)*4096|0));s[d]=x<<16|d}s.sort();for(let d=0;d<r;d++)a[d]=t(o[(s[d]&65535)*48]);let c=xh(a,n),p=c/48,u=[],h=0;for(let d of X0)u.push(h),h+=p*d.length;let i=new o.constructor(h);for(let d=0;d<p;d++){let l=o[(s[d]&65535)*48];X0.forEach((m,x)=>{for(let g=0;g<m.length;g++)i[u[x]+d*m.length+g]=l+m[g]})}return e.setIndex(new e.index.constructor(i,1)),{split:c,seeds:a,at:u}}function m1(e,{split:t,seeds:n,at:o},r,s,a){let c=xh(n,r)/48,p=a?2:Math.min(2,Math.floor(s)),u=X0[p].length,h=p<2&&c*48===t?Math.floor(c*(s-p)):0;e.setDrawRange(o[p]+h*u,(c-h)*u+(h?h*X0[p+1].length:0))}function yh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let h=0;h<o;h++)r[h]=t(n[h*3]);let s=4096,a=new Uint32Array(s+1),c=h=>Math.min(s-1,Math.max(0,h*s|0));for(let h=0;h<o;h++)a[c(r[h])+1]++;for(let h=0;h<s;h++)a[h+1]+=a[h];let p=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let h=0;h<o;h++){let i=a[c(r[h])]++;p[i*3]=n[h*3],p[i*3+1]=n[h*3+1],p[i*3+2]=n[h*3+2],u[i]=r[h]}return e.setIndex(new ye(p,1)),u}var wh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Ja=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function bh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,c=null,p=e,u=n,h=null,i=0;function d(x,g,z=!1){let S=x.geometry.index.count;if(h=z?gh(x.geometry,g,e):null,c=h?null:yh(x.geometry,g),a=x,l(p,u),h){let w=null,v=x.geometry;x.onBeforeShadow=()=>{w={...v.drawRange},m1(v,h,p,1,!0)},x.onAfterShadow=()=>{w&&v.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${S/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/S*100).toFixed(0)} %`)}function l(x,g,z=!1){s.uLeafKeep.value=x,s.uLeafScale.value=g,h?m1(a.geometry,h,x,i,z):a&&a.geometry.setDrawRange(0,wh(c,x))}function m(x,g=0){if(i=r?Ja(10,17,x)+Ja(18,30,x):Ja(Math.max(10,.017*g),Math.max(18,.034*g),x)+Ja(Math.max(28,.049*g),Math.max(52,.096*g),x),r){let z=Ja(r.from,r.to,x);p=e+(r.keep-e)*z,u=Math.min(Math.sqrt(.76/p),n)}return p}return{uniforms:s,attach:d,update:m,main:()=>l(p,u),mirror:()=>l(Math.min(t,p*(t/e)),r?u:o,!0),keep:e}}function Sh({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function s(c,p){let u=yh(c.geometry,p);c.geometry.computeBoundingSphere(),r.push({o:c,seeds:u})}function a(c){for(let{o:p,seeds:u}of r){let h=p.geometry.boundingSphere.center.clone().applyMatrix4(p.matrixWorld),i=Math.hypot(c.position.x-h.x,c.position.z-h.z)-p.geometry.boundingSphere.radius*p.getWorldScale(new j).x;p.geometry.setDrawRange(0,wh(u,e+(t-e)*Ja(n,o,i)))}}return{attach:s,update:a}}var Mh=!1;function Xn(e){Mh||(Mh=!0,Gt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Eh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function zh(e){addEventListener("error",()=>{Eh()&&Xn("The island could not load.")}),addEventListener("unhandledrejection",()=>{Eh()&&Xn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Xn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function _h(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}function kh(e,{phone:t,still:n,off:o,plain:r,ktx2Code:s,withTextures:a,decodeWorkers:c,room:p,letGo:u}){let h=t?1972332:1909572,i,d=!1;e.prefetch=()=>{if(d||n||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let l=Qu(t);t&&s().catch(()=>{}),i=caches.open("isola-world").then(async m=>{if(await m.match(l))return null;let x=await fetch(l,{priority:"low"});if(!x.ok)return null;let g=0,S=await(x.body&&typeof TransformStream=="function"?new Response(x.body.pipeThrough(new TransformStream({transform(w,v){g+=w.byteLength,e.state==="loading"&&(e.progress=Math.max(e.progress||0,.55*Math.min(g/h,1))),v.enqueue(w)}}))):x).blob();return S.size!==h?null:(m.put(l,new Response(S)).catch(()=>{}),S)}).catch(()=>null),i.then(()=>setTimeout(()=>{i=null},15e3))},e.load=async()=>{if(e.state!=="idle"||o)return;e.state="loading",e.t0=performance.now();let l=e.T={};e.progress=0;let m=i;i=null;let x,g=r;try{x=c();let z=import("./interior-EP2QY4ZO.js");z.catch(()=>{}),t&&(g=await a());let{loadInterior:S}=await z;await S({...p(),approaching:m,loader:g,phone:t,marks:l,onProgress:w=>{e.T===l&&e.state==="loading"&&(e.progress=Math.max(e.progress,w))}}),e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-e.t0)} ms`),e.pending&&(pn().show("100%",null),window.HOUSE_WALK.enter())}catch(z){e.state="failed",pn().hide(),console.error("the house failed to load",z)}finally{e.pending&&(e.pending=!1,u()),x?.(),g!==r&&g.ktx2Loader.dispose()}}}var Y0=8;function Th({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:Y0},()=>new bt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new bt(1,1,-1,-1)}},a=-1e9,c=NaN,p=NaN,u=()=>{for(let i of r)i.set(0,0,-1e4,0);a=-1e9};function h(i,d){if(s.uPartNow.value=d,Math.hypot(i.x-c,i.z-p)>2.5&&u(),c=i.x,p=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(d-a>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let m=Y0-1;m>1;m--)r[m].copy(r[m-1]);r[1].set(i.x,i.z,d,1),a=d}r[0].set(i.x,i.z,d,1)}let l=s.uPartBox.value;l.set(1e9,1e9,-1e9,-1e9);for(let m of r)m.w>0&&d-m.z<o&&(l.x=Math.min(l.x,m.x-n),l.y=Math.min(l.y,m.y-n),l.z=Math.max(l.z,m.x+n),l.w=Math.max(l.w,m.y+n))}return{uniforms:s,update:h,clear:u,on:s.uPartOn}}var Z0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${Y0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${Y0-1}; i++) {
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
`;var Ah=3,Jt=1,h1={desk:2.2,phone:3.1},L4=(e,t="desk")=>Math.pow(h1[t]/Math.max(e,h1[t]),1.45),p1=26,D4={desk:[[2.4,7],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,5],[4.4,4],[5.8,4],[7.6,3],[10.5,3],[16,2]]},Rh={desk:800,phone:600},H4=e=>D4[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Rh[e]*L4(s,e))}});function Lh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=ss.toHalfFloat;for(let c=0,p=0;c<o;c++)for(let u=0;u<o;u++){let h=e.x+(u+.5)/o*e.z,i=e.y+(c+.5)/o*e.w,d=t(h,i);r[p++]=s(d),r[p++]=s(d>-.06?Math.max(-.5,Math.min(1,n(h,i))):-.5);let[l,m]=xu(h,i);r[p++]=s(l),r[p++]=s(m)}let a=new ar(r,o,o,la,rr);return a.magFilter=a.minFilter=dn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var C4=`
uniform float uMost, uReach, uPx, uFull;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying vec2 vEdge; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }

void bladeAt(float t,vec2 way,float bend,vec2 blown,float pairs,out vec3 lies,out vec3 look){
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); lies=vec3(lie,max(t*(1.-.10*bend*t-.24*bend*bend*t*t)*sqrt(max(1.-.42*dot(lie,lie),.05)),.04*t));
  look=vec3(pairs<2.5?1.08*(1.-t):(1.-pow(t,2.4))*mix(.46,1.,smoothstep(0.,.40,t)),smoothstep(.04,.64,t),t*t);
}
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vEdge=vec2(0.); vAcross=side;

  // blades in five stand loose, and the rest belong to one of the square's ${p1} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${p1}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.135,.040,sqrt(float(whose)/${p1}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
  vec2 root=aSquare.xy+fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910))+.10*(h.xy-.5);
  vec2 stand=root;
  if(g.z>.26){ stand=heart; from=wide*pow(h.x,.62)*vec2(cos(turn),sin(turn)); root=heart+from; } else { from=vec2(0.); tuft=vec3(h.y,h.z,.55*g.x+.15); }
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(uFull/max(length(vec3(clamp(root,aSquare.xy,aSquare.xy+1.)-cameraPosition.xz,cameraPosition.y-soil.r)),uFull),1.45);


  #ifdef EASED
  float grow=clamp((share-rank)/(.90*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.56,grow);
  #else
  float grow=clamp((share-rank)/(.55*share),0.,1.)*(1.-smoothstep(.55,1.,d/uReach)), seen=smoothstep(0.,.7,grow);
  #endif
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x, over_=0.; vec2 off_=vec2(0.);

  if(worn>.004){ vec2 rise_=vec2(dot(footTraffic(root+vec2(.12,0.)),vec2(.69,.31)),dot(footTraffic(root+vec2(0.,.12)),vec2(.69,.31)))-worn; float steep=length(rise_); over_=smoothstep(.004,.030,steep); off_=rise_/max(steep,1e-4); if(h.y<.34*over_)return; }
  if(worn>.002){ if(worn>.180+.20*tough*tough*tough+.07*tough)return; held=mix(1.,.62,smoothstep(.10,.40,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float rim=turfRim(root,soil.r,tuft.y); if(rim<.05)return;

  float mass=turfMass(stand,.10), draw=.55*fract(tuft.y*5.31+t2.z)+.45*fract(h.x*7.31+g.y*3.7); if((g.z>.26?t2.y:h.y)>mix(.64,.78,mass))return;

  float swell=soil.b, hill=sceneTurfHill(root);
  float L=(.180+.085*h.x)*(.54+.72*tuft.z*tuft.z+.22*tuft.x)*(.62+.66*swell)*mix(.74,1.12,hill)*held*(1.-.34*over_)*smoothstep(.0,.07,soil.g)*mix(mix(.46,1.16,tuft.x*tuft.x),1.,smoothstep(.10,.42,soil.g))*mix(.78,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.52,1.,smoothstep(0.,.42,low_));
  #else
  L*=mix(.50,1.,smoothstep(0.,.34,low_));
  #endif

  if(L<mix(mix(.045,.022,smoothstep(.55,.95,rim)),.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*(soil.a+.30*(t2.x-.5)+.40*(h.z-.5)); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+.85*out_*smoothstep(.0,.05,length(from))+.001);
  float bend=.30+.62*h.y*h.y+.34*tuft.x;

  if(over_>0.){ way=normalize(mix(way,off_,.72*over_)+.001); bend+=.34*over_; }

  if(soil.g<.34){ vec2 e=vec2(.16,0.), free=vec2(texture2D(uTurf,(root+e.xy-uGroundBox.xy)/uGroundBox.zw).g,texture2D(uTurf,(root+e.yx-uGroundBox.xy)/uGroundBox.zw).g)-soil.g; float near_=1.-smoothstep(.12,.34,soil.g); way=normalize(mix(way,free/max(length(free),1e-4),.80*near_)+.001); }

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
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); float down=dot(lie,lie), up=t*(1.-.10*bend*t-.24*bend*bend*t*t);
  vec3 at=vec3(root.x+L*lie.x,soil.r+sink-.014+L*max(up*sqrt(max(1.-.42*down,.05)),.04*t),root.y+L*lie.y);
  #endif

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=dot(flat_,cross_)<0.?-1.:1.;
  float broad=max(.0100*(.55+.75*h.z*h.z+.30*tuft.y)*min(inversesqrt(share),1.9),.58*uPx*d);
  #ifdef EASED
  broad*=1.25*look.x;
  #else
  broad*=1.06*(1.-t*t*t)*mix(.46,1.,smoothstep(0.,.40,t));
  #endif
  broad*=grow*(2.-grow)*(1.+.40*over_)*mix(.38,1.,smoothstep(.03,.17,L));

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.25*bare;
  broad=max(broad,.55*uPx*d*step(t,.97)*smoothstep(0.,.5,grow));
  at.xz+=normalize(mix(flat_,cross_,.62))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.990,h.x)*.55*mass*mass);
  c=groundPaint(sceneMeadowPigment(c,root),root);

  float light_=smoothstep(.50,.56,mass*(.42+.95*draw)), mid_=smoothstep(.24,.30,mass*.9+.44*draw);
  float deep=smoothstep(.04,.64,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach)), most=mix(.86,1.,thick)*seen;
  #ifdef EASED
  deep=look.y;
  #endif
  vec3 tone=mix(mix(vec3(.37,.69,.91),mix(vec3(.54,.94,1.08),vec3(.62,.96,.99),mass),mid_),mix(vec3(.80,1.20,1.42),vec3(.97,1.32,1.32),draw),light_);

  c*=mix(mix(vec3(.38,.63,.88),vec3(.76,.98,1.10),mass)*mix(vec3(.70,.80,.82),vec3(1.),smoothstep(3.,13.,d)),mix(mix(vec3(.15,.33,.48),vec3(.24,.46,.54),mass),tone,deep),most); c=mix(c,vec3(.36,.285,.125),.55*bare);
  c+=vec3(.052,.046,.010)*light_*t*t*seen;
  vEdge=vec2(step(.72,fract(h.y*5.17+h.z))*light_,.55+.45*light_)*seen*smoothstep(.12,.40,t);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.24,.36,.10)*through*through*through*t;
  c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit));
}
`,W4=`
varying vec3 vC; varying vec2 vEdge; varying float vAcross;
void main(){

  float w=max(fwidth(vAcross),1e-4), fold=smoothstep(-w,w,vAcross-.08), rim=smoothstep(-w,w,vAcross-.58);
  gl_FragColor=vec4(vC*(1.-.13*vEdge.y*(1.-fold)+.42*vEdge.x*rim),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,B4=[],Q0=[],P4=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function F4(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:c}=e[s];if(!(a.x*(t+(a.x>0?Jt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Jt+.35:-.35))+c>0))return!1}return!0}function N4(e,t){let n=e.image.width,o=e.image.data,r=ss.fromHalfFloat,s=l=>Math.floor((t.x+(l+.5)/n*t.z)/Jt),a=l=>Math.floor((t.y+(l+.5)/n*t.w)/Jt),c=s(0),p=a(0),u=s(n-1)-c+1,h=a(n-1)-p+1,i=new Float64Array(u*h).fill(1/0),d=new Float64Array(u*h).fill(-1/0);for(let l=0;l<n;l++)for(let m=0;m<n;m++){let x=(l*n+m)*4,g=r(o[x]);if(r(o[x+1])<=0||g<.05)continue;let z=(s(m)-c)*h+a(l)-p;i[z]=Math.min(i[z],g),d[z]=Math.max(d[z],g)}return{a:c,c:p,w:u,h,low:i,high:d}}function O4(e,t,n,o,r){let{a:s,c:a,w:c,h:p,low:u,high:h}=o,i=n.at(-1).to,d=0,l=Math.max(s,Math.floor((e.x-i)/Jt)),m=Math.min(s+c-1,Math.floor((e.x+i)/Jt)),x=Math.max(a,Math.floor((e.z-i)/Jt)),g=Math.min(a+p-1,Math.floor((e.z+i)/Jt));for(let z=l;z<=m;z++)for(let S=x;S<=g;S++){let w=z*Jt,v=S*Jt,b=Math.max(w-e.x,0,e.x-w-Jt),y=Math.max(v-e.z,0,e.z-v-Jt);if(b*b+y*y>i*i*1.0001)continue;let E=(z-s)*p+S-a,f=u[E],_=h[E];if(_<f)continue;let M=Math.max(f-e.y,0,e.y-_),k=Math.sqrt(b*b+M*M+y*y);if(k>=i||t&&!F4(t,w,v,f,_))continue;let T=B4[d]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<n.length&&!(k<n[D].to);)D++;T.x=w,T.z=v,T.d=k,T.level=D,Q0[d++]=T}Q0.length=d,Q0.sort(P4);for(let z=0;z<d;z++)r(Q0[z]);return d}function Dh(e,t,n,o){t.uTurf.value=n;let r=H4(e),s=new Vo,a=new Re,c=new eo,p=new He;s.name="fine_turf";let u=new mt({side:Ke,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:cr+Ln+Pi+Z0()+Ps+h2+k0+C4,fragmentShader:W4,uniforms:{...t,uMost:{value:Rh[e]},uReach:{value:r.at(-1).to},uFull:{value:h1[e]},uPx:{value:.001}}});u.name="fine turf";let h=N4(n,o),i=(S,w)=>(Math.round(S/Jt)-h.a)*h.h+Math.round(w/Jt)-h.c,d=r.map((S,w)=>{let v=new Pf,b=r[w+1],y=e==="phone"?S.to+100*S.pairs+(b&&b.pairs<S.pairs?1e3*b.pairs:0):0,E=e==="phone"?1:{3:1.14,4:1.03}[S.pairs]||1,f=[],_=[],M=Math.ceil(Math.PI*((S.to/Jt+1.5)**2-Math.max(0,S.from/Jt-1)**2));for(let D=0;D<S.pairs;D++){let W=e==="phone"?D/(S.pairs-1):1-(1-D/(S.pairs-1))**1.3;f.push(W,-E,y,W,E,y),D&&(_.push(D*2-2,D*2-1,D*2),D<S.pairs-1&&_.push(D*2-1,D*2+1,D*2))}v.setAttribute("position",new Ge(f,3)),v.setIndex(_);let k=new Af(new Float32Array(M*4),4,!1,S.blades);k.setUsage(ki),v.setAttribute("aSquare",k),v.instanceCount=0;let T=new Ae(v,u);return T.name="fine_turf",T.frustumCulled=T.castShadow=T.matrixAutoUpdate=!1,T.raycast=()=>{},T.renderOrder=-1,T.layers.set(Ah),s.add(T),{m:T,g:v,squares:k,most:M,count:0,blades:S.blades}}),l=()=>{for(let S of d)S.m.visible=S.count>0,S.g.instanceCount=S.count*S.blades,S.count&&(S.squares.clearUpdateRanges(),S.squares.addUpdateRange(0,S.count*4),S.squares.needsUpdate=!0)},m=({x:S,z:w,level:v})=>{let b=d[v];if(b.count>=b.most)return;let y=Math.sin(S*12.9898+w*78.233)*43758.5453,E=b.squares.array,f=b.count++*4;E[f]=S,E[f+1]=w,E[f+2]=y-Math.floor(y),E[f+3]=b.blades},x=new Map,g=(S,w)=>{let v=i(S,w),b=x.get(v);return b||x.set(v,b=new et(new j(S-.35,h.low[v]-.05,w-.35),new j(S+Jt+.35,h.high[v]+.5,w+Jt+.35))),b},z={group:s,levels:r,material:u,on:!0,squares:0,update(S,w){if(s.visible=z.on&&S.position.y<24,!!s.visible){S.layers.enable(Ah),S.updateMatrixWorld(),c.setFromProjectionMatrix(a.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)),w.getDrawingBufferSize(p),u.uniforms.uPx.value=2/(S.projectionMatrix.elements[5]*p.y);for(let v of d)v.count=0;z.squares=O4(S.position,c.planes,r,h,m),l()}},cut(S){if(!(!S||!s.visible)){z.squares=0;for(let w of d){let v=w.squares.array,b=0;for(let y=0;y<w.count;y++){let E=y*4;S.hides(g(v[E],v[E+1]))||(b!==y&&v.copyWithin(b*4,E,E+4),b++)}w.count=b,z.squares+=b}l()}}};return z}function I4(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries(th)){let c=r*s,p=a==="b",u=new Uint8Array((p?e.nb:e.nv)*c);n.push({name:o,dst:u,stride:c,blade:p}),t[o]=u.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:c,stride:p,blade:u}of n)c.set(new Uint8Array(r[a]),(u?s.b0:s.v0)*p)}}}var Hh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function q4(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Jp(e),a=s.segments,c=Math.min(a.length,o),p=I4(s),u=async()=>{let i=Qp(i1(s,e));for(let[d,l]of a.entries()){await new Promise(g=>setTimeout(g,0));let{a:m,b:x}=s1(s,e,t,l);p.put(d,eh(i,s.params,l,m,x,r))}return{header:s,views:p.views}};if(!n||c<1||typeof Worker>"u")return u();let h=[];try{await new Promise((i,d)=>{let l=0,m=0,x=g=>{if(l>=a.length)return;let z=l++,{a:S,b:w}=s1(s,e,t,a[z]),v={i:z,seg:a[z],params:s.params,twins:r,a:Hh(S),b:Hh(w)};g.tables||(v.tables=i1(s,e).slice(),g.tables=!0),g.postMessage(v,[v.a.rans.buffer,v.a.bits.buffer,...v.b?[v.b.rans.buffer,v.b.bits.buffer]:[],...v.tables?[v.tables.buffer]:[]])};for(let g=0;g<c;g++){let z=new Worker(n,{type:"module"});z.onmessage=({data:S})=>{if(S.error){d(new Error("meadow worker: "+S.error));return}try{p.put(S.i,S.views)}catch(w){d(w);return}++m===a.length?i():x(z)},z.onerror=S=>d(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),h.push(z),x(z)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of h)i.terminate()}return{header:s,views:p.views}}var J0=class{constructor(t,n){this.name=a1,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[a1];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return q4(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};var wr=e=>+(e/1048576).toFixed(1),ec="isola-visit";function Ch(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function G4(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let p of Object.values(s.attributes)){let u=p.isInterleavedBufferAttribute?p.data:p;t.has(u)||(t.add(u),a+=(p.isInterleavedBufferAttribute?u.stride*u.count:p.count*p.itemSize)*Ch(p))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*Ch(s.index)),n+=a;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+a}),{bytes:n,by:o}}function V4(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let c=a.image,p=c.width||0,u=c.height||0;if(!p||!u)return;let h=p*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=h,r.push({name:a.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:p,h:u,mb:wr(h)})};e.traverse(a=>{let c=a.material?[].concat(a.material):[];for(let p of c){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(p[u]);if(p.uniforms)for(let u of Object.values(p.uniforms))s(u&&u.value)}});for(let a of t)s(a);return r.sort((a,c)=>c.mb-a.mb),{bytes:o,list:r}}function Wh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let h=localStorage.getItem(ec);(h==="loading"||h==="ready")&&(s="died while "+h),localStorage.setItem(ec,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(ec,"left")}catch{}});let a=null,c=-1e9,p=(h=!0)=>{let i=performance.now();(h||!a||i-c>1e4)&&(a={geo:G4(n),tex:V4(n,e.extraTextures||[])},c=i);let{geo:d,tex:l}=a,m=(e.targets?e.targets():[]).map(y=>({...y,mb:wr(y.w*y.h*y.bpp)})),x=+m.reduce((y,E)=>y+E.mb,0).toFixed(1),g=o.slice().sort((y,E)=>y-E),z=g.length?{median:+g[g.length>>1].toFixed(1),p90:+g[Math.floor(g.length*.9)].toFixed(1),n:g.length}:null,S=performance.memory?wr(performance.memory.usedJSHeapSize):null,w=e.load?e.load():{},v=y=>w[y]===void 0?null:Math.round(w[y]-w.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:wr(d.bytes),geometryBy:Object.fromEntries(Object.entries(d.by).sort((y,E)=>E[1]-y[1]).slice(0,12).map(([y,E])=>[y,wr(E)])),texturesMB:wr(l.bytes),textures:l.list.slice(0,12),targetsMB:x,targets:m,totalMB:+(wr(d.bytes)+wr(l.bytes)+x+(S||0)).toFixed(0),heapMB:S,frame:z,programs:(t.info.programs||[]).length,load:{fetched:v("fetched"),parsed:v("parsed"),meadow:v("meadow"),visited:v("visited"),ready:v("ready"),meadowFetched:v("meadowFetched"),meadowReady:v("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>p(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let i=p(!1),d=i.tier||{};u.textContent=[`${i.build}  ${d.memory?"phone tier":"desktop tier"}${d.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${d.applied&&d.applied.length?"  ladder "+JSON.stringify(d.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(o.push(h),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(ec,"ready")}catch{}},snapshot:p}}var U4=.7,Bh=.7,Ph=1.3,$4=1.5,v1=.25,j4=[2,3];function Fh({camera:e,grid:t,eye:n=1.8,pad:o=U4}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(m){let g=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let z=new j,S=new et().setFromObject(m),w={N:112,x0:S.min.x,z0:S.min.z,cw:(S.max.x-S.min.x)/112,ch:(S.max.z-S.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<g.count;v++){z.fromBufferAttribute(g,v).applyMatrix4(m.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((z.x-w.x0)/w.cw))),E=Math.min(111,Math.max(0,Math.floor((z.z-w.z0)/w.ch)))*112+b;z.y>w.h[E]&&(w.h[E]=z.y)}for(let v=0;v<6;v++){let b=w.h.slice();for(let y=0;y<112;y++)for(let E=0;E<112;E++){let f=y*112+E;if(b[f]>-1e8)continue;let _=-1e9;for(let[M,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let T=E+M,D=y+k;if(T<0||D<0||T>=112||D>=112)continue;let W=b[D*112+T];W>_&&(_=W)}_>-1e8&&(w.h[f]=_)}}for(let v=0;v<12544;v++)w.h[v]<-1e8&&(w.h[v]=0);r.grid=w}function a(m,x){let g=r.grid;if(!g)return 0;let z=(m-g.x0)/g.cw-.5,S=(x-g.z0)/g.ch-.5;if(z<-1||S<-1||z>g.N||S>g.N)return 0;let w=Math.min(g.N-2,Math.max(0,Math.floor(z))),v=Math.min(g.N-2,Math.max(0,Math.floor(S))),b=Math.min(1,Math.max(0,z-w)),y=Math.min(1,Math.max(0,S-v)),E=g.h,f=g.N,_=E[v*f+w]*(1-b)+E[v*f+w+1]*b,M=E[(v+1)*f+w]*(1-b)+E[(v+1)*f+w+1]*b;return _*(1-y)+M*y}let c=new j,p=new j;function u(m,x,g){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let z=new j;m.matrixWorld.decompose(new j,new Kt,z);let S=m.geometry.boundingBox.clone();S.min.x-=x/z.x,S.max.x+=x/z.x,S.min.y-=x/z.y,S.max.y+=x/z.y,S.min.z-=x/z.z,S.max.z+=x/z.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:S,tag:g})}function h(m,x){m.updateWorldMatrix(!0,!1);let g=m.geometry.attributes.position,z=new j,S=[],w=0,v=0,b=-1e9;for(let W=0;W<g.count;W+=Math.max(1,Math.floor(g.count/2e3)))z.fromBufferAttribute(g,W).applyMatrix4(m.matrixWorld),S.push([z.x,z.z]),w+=z.x,v+=z.z,b=Math.max(b,z.y);w/=S.length,v/=S.length;let y=0,E=0,f=0;for(let[W,H]of S)y+=(W-w)**2,E+=(W-w)*(H-v),f+=(H-v)**2;let _=.5*Math.atan2(2*E,y-f),M=Math.cos(_),k=Math.sin(_),T=1e9,D=-1e9;for(let[W,H]of S){let C=(W-w)*M+(H-v)*k;T=Math.min(T,C),D=Math.max(D,C)}r.lines.push({ax:w+M*T,az:v+k*T,bx:w+M*D,bz:v+k*D,r:x,top:b+x})}function i(m,x){let g=m.dot(x);g<0&&m.addScaledVector(x,-g)}function d(m){let x=1e9;for(let z of r.boxes)x=Math.min(x,z.bb.clampPoint(c.copy(m).applyMatrix4(z.inv),c).applyMatrix4(z.mat).distanceTo(m));for(let z of r.lines){let S=z.bx-z.ax,w=z.bz-z.az,v=Math.min(1,Math.max(0,((m.x-z.ax)*S+(m.z-z.az)*w)/(S*S+w*w||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-z.ax-v*S,m.z-z.az-v*w)-z.r),Math.max(0,m.y-z.top)))}let g=r.trunk;return g&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(m.x-g.x,m.z-g.z)-g.r),Math.max(0,m.y-g.top)))),x}function l(m){let x=e.position;for(let v of r.boxes){if(c.copy(x).applyMatrix4(v.inv),!v.bb.containsPoint(c))continue;let b=[c.x-v.bb.min.x,v.bb.max.x-c.x,1/0,v.bb.max.y-c.y,c.z-v.bb.min.z,v.bb.max.z-c.z],y=0;for(let E=1;E<6;E++)b[E]<b[y]&&(y=E);y===0?c.x=v.bb.min.x:y===1?c.x=v.bb.max.x:y===3?c.y=v.bb.max.y:y===4?c.z=v.bb.min.z:c.z=v.bb.max.z,x.copy(c.applyMatrix4(v.mat)),m&&(p.set(y===0?-1:y===1?1:0,y===3?1:0,y===4?-1:y===5?1:0).transformDirection(v.mat),i(m,p))}for(let v of r.lines){if(x.y>v.top)continue;let b=v.bx-v.ax,y=v.bz-v.az,E=b*b+y*y||1,f=Math.min(1,Math.max(0,((x.x-v.ax)*b+(x.z-v.az)*y)/E)),_=x.x-(v.ax+f*b),M=x.z-(v.az+f*y),k=Math.hypot(_,M);if(k<v.r){let T=v.r/Math.max(k,1e-4);x.x=v.ax+f*b+_*T,x.z=v.az+f*y+M*T,m&&k>1e-4&&i(m,p.set(_/k,0,M/k))}}let g=r.trunk;if(g&&x.y<g.top){let v=x.x-g.x,b=x.z-g.z,y=Math.hypot(v,b);if(y<g.r){let E=g.r/Math.max(y,1e-4);x.x=g.x+v*E,x.z=g.z+b*E,m&&y>1e-4&&i(m,p.set(v/y,0,b/y))}}let z=d(x);r.close=z<j4[r.close?1:0];let S=r.close?Math.min(e.near,v1):r.was&&!r.hold?$4:e.near;r.was=r.close,S!==e.near&&(e.near=S,e.updateProjectionMatrix());let w=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<w&&(x.y=w,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,solid:d,groundY:a,registerBox:u,registerLine:h,buildGroundGrid:s,collideCamera:l}}function Nh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:c,onHeroKey:p,groundY:u=null,locked:h=()=>!1}){let i=o,d=0,l={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function m(){let L=new j;e.getWorldDirection(L),l.pitch=Math.asin(Co.clamp(L.y,-1,1)),l.yaw=Math.atan2(-L.x,-L.z),l.roll=0,l.vel.set(0,0,0),l.lookX=l.lookY=0}let x={f:0,r:0},g=!1;function z(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),g=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let S=L=>{L.pointerId===l.dragId&&(l.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",L=>{if(!(h()||!l.on||L.button>1)&&(L.pointerType==="touch"&&z(),!l.drag)){l.drag=!0,l.dragId=L.pointerId,l.lastX=L.clientX,l.lastY=L.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(L.pointerId)}catch{}}}),addEventListener("pointermove",L=>{if(h()||!l.on||!l.drag||L.pointerId!==l.dragId)return;let A=L.pointerType==="touch"?.003:.0016,R=B=>Math.max(-150,Math.min(150,B));l.lookX-=R(L.clientX-l.lastX)*A,l.lookY-=R(L.clientY-l.lastY)*A,l.lastX=L.clientX,l.lastY=L.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),n.addEventListener("lostpointercapture",S),n.addEventListener("contextmenu",L=>{L.preventDefault(),l.drag&&S({pointerId:l.dragId})});let w=r.querySelector(".knob"),v={id:-1,cx:0,cy:0,R:40};function b(L){let A=L.clientX-v.cx,R=L.clientY-v.cy,B=Math.hypot(A,R),F=Math.min(B/v.R,1),G=B>0?A/B:0,U=B>0?R/B:0,K=F<.12?0:(F-.12)/.88;x.r=G*K,x.f=-U*K,w.style.transform=`translate(${(G*F*v.R).toFixed(1)}px, ${(U*F*v.R).toFixed(1)}px)`}function y(L){L&&L.pointerId!==v.id||(v.id=-1,x.f=x.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",L=>{if(h()||v.id>=0)return;z();let A=r.getBoundingClientRect();v.cx=A.left+A.width/2,v.cy=A.top+A.height/2,v.id=L.pointerId,r.classList.add("live");try{r.setPointerCapture(L.pointerId)}catch{}b(L),L.preventDefault()}),r.addEventListener("pointermove",L=>{L.pointerId===v.id&&b(L)}),r.addEventListener("pointerup",y),r.addEventListener("pointercancel",y),r.addEventListener("lostpointercapture",y),c&&z();function E(L){if(h())return;let R=L>0&&Math.abs(l.lookX)+Math.abs(l.lookY)<1e-7&&!C()?1:1-Math.exp(-L*14),B=l.lookX*R,F=l.lookY*R;l.lookX-=B,l.lookY-=F,l.yaw+=B,l.pitch=Co.clamp(l.pitch+F,-1.25,1.25);let G=l.yaw,U=l.pitch,K=Math.cos(U);l.push.f=(M.w?1:0)-(M.s?1:0)+x.f,l.push.r=(M.d?1:0)-(M.a?1:0)+x.r;let Z=l.ground,J=Z&&Z.update(e.position,L),oe=!!(J&&J.walk),ae=oe?T.set(-Math.sin(G),0,-Math.cos(G)):T.set(-Math.sin(G)*K,Math.sin(U),-Math.cos(G)*K),ne=D.set(Math.cos(G),0,-Math.sin(G)),$=W.set(0,0,0);M.w&&$.add(ae),M.s&&$.sub(ae),M.d&&$.add(ne),M.a&&$.sub(ne),(x.f||x.r)&&$.addScaledVector(ae,x.f).addScaledVector(ne,x.r);let Y=$.lengthSq()>0,re=u?u(e.position.x,e.position.z):0,te=re>.15?1-Math.min(1,Math.max(0,(e.position.y-re-6)/14)):0,ee=J?J.speed:18,q=ee+(Math.min(ee,9)-ee)*te;if(Y){let P=$.length();$.multiplyScalar(q*Math.min(P,1)/P)}let N=Y?4:6;if(Y&&(d+=L,d>=.65&&i.classList.add("used")),l.vel.lerp($,1-Math.exp(-L*N)),!Y&&l.vel.lengthSq()<1e-4&&l.vel.set(0,0,0),e.position.addScaledVector(l.vel,L),oe)Z.constrain(e.position,l.vel,L);else{e.position.y<1.2&&(e.position.y=1.2,l.vel.y<0&&(l.vel.y=0));let P=e.position.x-14.5,O=e.position.z,Q=Math.hypot(P,O);Q>300&&(e.position.x=14.5+P*300/Q,e.position.z=O*300/Q)}l.roll=0,e.rotation.set(U,G,0,"YXZ"),oe||s(l.vel),t.target.copy(e.position).addScaledVector(ae,60)}let f=new Set(["w","a","s","d"]);function _(L){return L instanceof Element&&!!L.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",L=>{if(h()||L.repeat||L.isComposing||L.metaKey||L.ctrlKey||L.altKey||_(L.target))return;let A=L.key.toLowerCase();if(A==="h"){l.ground?.guiding||p();return}f.has(A)&&(M[A]=!0,i.querySelector(`[data-key="${A}"]`).classList.add("held"),L.preventDefault())}),addEventListener("keyup",L=>{let A=L.key.toLowerCase();f.has(A)&&(M[A]=!1,i.querySelector(`[data-key="${A}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function k(){for(let L in M)M[L]=!1;i.querySelectorAll(".held").forEach(L=>L.classList.remove("held")),l.drag=!1,document.body.classList.remove("dragging"),l.lookX=l.lookY=0,l.vel.set(0,0,0),y()}addEventListener("blur",k),addEventListener("focusin",L=>{_(L.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let T=new j,D=new j,W=new j;function H(L){if(h()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(T),T.y=0,T.lengthSq()<1e-6))return;T.normalize(),D.set(-T.z,0,T.x);let A=Math.max(t.getDistance(),8)*.2*L;W.set(0,0,0),M.w&&W.addScaledVector(T,A),M.s&&W.addScaledVector(T,-A),M.d&&W.addScaledVector(D,A),M.a&&W.addScaledVector(D,-A),e.position.add(W),t.target.add(W);let R=t.target.x-14.5,B=t.target.z,F=Math.hypot(R,B);if(F>260){let G=260/F,U=new j(R*(G-1),0,B*(G-1));t.target.add(U),e.position.add(U)}}function C(){return M.w||M.a||M.s||M.d||!!(x.f||x.r)||l.drag||l.vel.lengthSq()>1e-4||Math.abs(l.lookX)+Math.abs(l.lookY)>1e-4}return{FLY:l,MOVE:x,KEYS:M,syncFromCamera:m,fly:E,walk:H,releaseMovement:k,enableTouch:z,active:C,get touchActive(){return g}}}function Oh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:c=!1,hooks:p={}}){let u=n||t.get("tier")==="phone"||c;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=H=>Math.min(H,c?1:u?1.5:2),i=h(devicePixelRatio),d=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,l=d(),m=u?2e6:42e5,x=H=>{let C=innerWidth*innerHeight*H*H;return C>m?H*Math.sqrt(m/C):H},g={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},z=1/0;function S(){e.setDrawingBufferSize(innerWidth,innerHeight,x(l)),a()}function w(H){l=H,S()}let v,b=!1;function y(){clearTimeout(v),b=!1,v=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function E(){return b?(b=!1,S(),!0):!1}function f(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=h(devicePixelRatio),l=Math.min(d(),z),y(),f()},{once:!0})}f();function _(H){let C=[];if(H.dpr!==void 0){if(H.dpr>=l)return null;let L=z;z=H.dpr,w(Math.min(l,z)),C.push(()=>{z=L,w(Math.min(d(),z))})}if(H.mirror){let L=s();if(!L)return null;let A=L.width;L.setSize(H.mirror,H.mirror),C.push(()=>L.setSize(A,A))}if(H.shadow){let L=r.shadow;r.shadow=Math.min(r.shadow||4096,H.shadow),C.push(()=>{r.shadow=L})}if(H.mirrorHalf){let L=r.mirrorHalf;r.mirrorHalf=!0,C.push(()=>{r.mirrorHalf=L})}if(H.shadowHold){let L=r.shadowHold;r.shadowHold=!0,C.push(()=>{r.shadowHold=L})}if(H.kuwHalf&&p.kuwHalf){let L=p.kuwHalf(!0);C.push(()=>p.kuwHalf(L))}if(H.samples!==void 0&&p.samples){let L=p.samples(H.samples);C.push(()=>p.samples(L))}if(H.bladeNear!==void 0&&p.bladeNear){let L=p.bladeNear(H.bladeNear);C.push(()=>p.bladeNear(L))}return g.applied.push(H),console.info("tier: "+JSON.stringify(H)+" (late frames)"),()=>{for(let L of C)L();g.applied.splice(g.applied.lastIndexOf(H),1),console.info("tier: back from "+JSON.stringify(H))}}let M=2e3,k=1e4;function T(H){return H.sort((C,L)=>C-L),H[Math.floor(H.length*.1)]}if(g.on&&typeof requestAnimationFrame=="function"){let H=[],C=0,L=performance.now(),A=R=>{let B=R-L;L=R,B>0&&B<200&&(H.push(B),C+=B),C>=M&&H.length>=30&&(g.period=Math.min(g.period,T(H)),H.length=0,C=0),!g.readyAt&&performance.now()-g.t0<6e4&&requestAnimationFrame(A)};requestAnimationFrame(R=>{L=R,requestAnimationFrame(A)})}function D(H,C,L=20){if(H>=200||(g.dts.push(H),g.span+=H,g.span<M||g.dts.length<30))return;let A=g.dts;g.dts=[],g.span=0,g.period=Math.min(g.period,T(A));let R=Math.max(1.5*g.period,L),B=0;for(let G of A)G>R&&B++;if(g.late=B/A.length,g.late>.2){if(g.calm=0,C-g.lastDown<4e3&&g.lastStepUp<g.lastDown)return;for(;g.step<g.ladder.length;){let G=g.step++,U=_(g.ladder[G]);if(U){g.undo.push({i:G,undo:U}),g.lastDown=C;break}}return}g.calm=g.late<.02?g.calm+M:0;let F=g.undo[g.undo.length-1];g.calm<k||!F||(g.ups[F.i]||0)>=2||(g.undo.pop(),F.undo(),g.step=F.i,g.ups[F.i]=(g.ups[F.i]||0)+1,g.calm=0,g.lastStepUp=C)}return{memory:u,light:c,TIER:g,get dpr(){return l},fitDpr:x,applyDpr:w,tierApply:_,tierStep:D,wholeLadder:()=>{for(let H of g.ladder)_(H);g.step=g.ladder.length},requestResize:y,resizeForFrame:E,get resizePending(){return b}}}function x1(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Ih(e){let n=new Uint8Array(131072),o=30263;function r(i,d){let l=new Float32Array(i*d);for(let m=0;m<l.length;m++)o=Math.imul(o,1664525)+1013904223>>>0,l[m]=o/4294967296-.5;return(m,x)=>{let g=m*i/256,z=x*d/256,S=Math.floor(g),w=Math.floor(z),v=g-S,b=z-w,y=E=>l[E*i+S]*(1-v)+l[E*i+(S+1)%i]*v;return y(w)*(1-b)+y((w+1)%d)*b}}let s=r(256,256),a=r(108,132),c=r(36,95),p=r(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let d=0;d<256;d++){let l=2*(i*256+d),m=c(d,i);n[l]=u(.54*s(d,i)+.67*a(d,i)+.38*m),n[l+1]=u(1.08*p(d,i)+.46*m)}let h=new e.DataTexture(n,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}var g1=8,y1=12,K4=2;function X4(e,t,n=0,o=0,r=t){return e?Math.min(t,Math.ceil(t*(1-e/y1))+1+Math.ceil((n*1.3+o/4)*r)):t}var w1=(e,t=0)=>e+K4+2+t;function qh(e,t){let n=!!e.createQuery,o=e.ANY_SAMPLES_PASSED,r=new mt({name:"skyline",depthTest:!1,depthWrite:!1,colorWrite:!1,uniforms:t,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; uniform sampler2D tDepth; uniform float uNear, uFar;
      void main(){ float dz = texelFetch(tDepth, ivec2(gl_FragCoord.xy), 0).r; if (uNear*uFar/(uFar-dz*(uFar-uNear)) >= 2100.) discard; gl_FragColor = vec4(1.0); }`}),s=new An,a=[],c=new Re,p=new Re,u=new j,h=new j,i=new Kt,d=new Kt,l=new j,m=0,x=0,g=!1,z=!1,S=new Re,w=new Re;for(let v=0;n&&v<g1;v++){let b=new Ae(new Go(2,2/y1).translate(0,1-(2*v+1)/y1,0),r);b.frustumCulled=!1,b.renderOrder=v,b.onBeforeRender=()=>{e.beginQuery(o,a[v]||=e.createQuery())},b.onAfterRender=()=>e.endQuery(o),s.add(b)}return{scene:s,get clear(){return m},line(v,b){if(!n)return b;if(g&&e.getQueryParameter(a[g1-1],e.QUERY_RESULT_AVAILABLE)){for(g=!1,m=0;!z&&m<g1&&!e.getQueryParameter(a[m],e.QUERY_RESULT);)m++;c.copy(S),p.copy(w),x=m?4:20}if(!m)return b;c.decompose(u,i,l),v.matrixWorld.decompose(h,d,l);let y=i.angleTo(d),E=u.distanceTo(h),f=.5*b*Math.abs(v.projectionMatrix.elements[5]);return y>.2||E>2||!p.equals(v.projectionMatrix)?(m=0,z=g,x=Math.min(x,4),b):X4(m,b,y,E,f)},ask(v){return!n||g||e.isContextLost()||x-- >0?!1:(g=!0,z=!1,S.copy(v.matrixWorld),w.copy(v.projectionMatrix),!0)}}}function Gh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new ua(2,2,{minFilter:dn,magFilter:dn,colorSpace:mn,samples:t});o.depthTexture=new Ai(2,2),o.depthTexture.type=gf;let r=new An,s=new zf(-1,1,1,-1,0,1),a=new mt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Ih(Ce)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new He(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ae(new Go(2,2),a));let c=new mt({defines:{FAST:0,CEL:0},uniforms:a.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),p=new An;p.add(new Ae(new Go(2,2),c));let u=qh(e.getContext(),{tDepth:a.uniforms.tDepth,uNear:a.uniforms.uNear,uFar:a.uniforms.uFar}),h=0;function i(A,R,B){let F=e.autoClear;A.scissorTest=!1,e.setRenderTarget(A),e.clear(),A.scissor.set(0,0,A.width,Math.min(B,A.height)),A.scissorTest=!0,e.setRenderTarget(A),e.autoClear=!1,e.render(R,s),e.autoClear=F,A.scissorTest=!1}let d=n,l,m;function x(){let A=d?dn:ca,R={type:rr,minFilter:A,magFilter:A,depthBuffer:!1,generateMipmaps:!1};l?.dispose(),m?.dispose(),l=new ua(2,2,{...R,minFilter:ca,magFilter:ca}),m=new ua(2,2,R)}x();let g=new mt({glslVersion:Hc,uniforms:{tA:{value:null},uStep:{value:new He}},vertexShader:`varying vec2 vUv;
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
      }`}),z=new mt({glslVersion:Hc,uniforms:{tA:{value:null},uStep:{value:new He}},vertexShader:g.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),S=new An,w=new An;S.add(new Ae(new Go(2,2),g)),w.add(new Ae(new Go(2,2),z));let v=(()=>{let A=e.getContext();return!!(A.getExtension("EXT_color_buffer_float")||A.getExtension("EXT_color_buffer_half_float"))})();v||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function b(){let A=e.getPixelRatio(),R=Math.floor(innerWidth*A),B=Math.floor(innerHeight*A);o.setSize(R,B);let F=d?.5:1;l.setSize(Math.ceil(R*F),Math.ceil(B*F)),m.setSize(l.width,l.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(R,B)}b();let y=null,E=A=>{y=A},f=null,_=A=>{f=A};function M(A,R,B){k(A,R,B),f?.(o,R)}function k(A,R,B){a.uniforms.uNear.value=R.near,a.uniforms.uFar.value=R.far,e.setRenderTarget(o),e.render(A,R);let F=y?y(o,R):o.texture;a.uniforms.tDiffuse.value=F;let G=v&&!B.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001,U=a.uniforms.uCel.value>.001?1:0,K=G&&!d&&!U&&B.skyline!==!1,Z=K?u.line(R,o.height):o.height,J=h===2?Z:o.height,oe=J<o.height;if(M.line=J/o.height,G){let re=g.uniforms;re.tA.value=F,re.uStep.value.set(1/o.width,0),oe?i(l,S,w1(J,3)):(e.setRenderTarget(l),e.render(S,s)),z.uniforms.tA.value=l.texture,z.uniforms.uStep.value.set(0,1/l.height),oe?i(m,w,w1(J)):(e.setRenderTarget(m),e.render(w,s)),a.uniforms.tBox.value=m.texture}let ae=a.defines;(ae.FAST!==+G||ae.CEL!==U)&&(ae.FAST=+G,ae.CEL=U,a.needsUpdate=!0),e.setRenderTarget(null),Z<o.height&&!h&&(h=1,e.compileAsync(p,s).then(()=>{h=2},()=>{}));let ne=K&&u.ask(R);if(!oe&&!ne)return e.render(r,s);let $=e.autoClear,Y=e.getPixelRatio();e.clear(),e.autoClear=!1,ne&&e.render(u.scene,s),oe&&(e.setScissorTest(!0),e.setScissor(0,0,o.width,(J+.5)/Y)),e.render(r,s),oe&&(e.setScissor(0,(J+.5)/Y,o.width,o.height),e.render(p,s),e.setScissorTest(!1)),e.autoClear=$}async function T(A,R,B=null,F=[]){let G=e.getRenderTarget(),U=A.fog;try{e.setRenderTarget(o);let K=B?e.compileAsync(D(B),R,A):e.compileAsync(A,R),Z=null;try{A.fog=null,Z=F.length&&e.compileAsync(D(F),R,A)}finally{A.fog=U}let J=v&&Promise.all([S,w].map(ae=>e.compileAsync(ae,s)));e.setRenderTarget(null),a.defines.FAST=+v;let oe=e.compileAsync(r,s);await Promise.all([K,Z,J,oe])}finally{e.setRenderTarget(G)}}let D=A=>({traverse:R=>A.forEach(R),traverseVisible(){}});function W(A,R,B){let F=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(D([A]),B,R)}finally{e.setRenderTarget(F)}}function H(A){o.samples!==A&&(o.samples=A,o.dispose())}function C(A){d!==!!A&&(d=!!A,x(),b())}return{material:a,skyline:u,resize:b,render:M,setDay:E,setOver:_,prepare:T,prepareOne:W,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:l.width,h:l.height,bpp:16}],setSamples:H,setKuwaharaHalf:C,get kuwaharaHalf(){return d},get samples(){return o.samples},get target(){return o}}}function tc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Vh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-tc(8,32,s)*(1-tc(.06,.16,(t.y-.02)/s))}function Uh(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:c,data:p}=r,u=(t.x-s.x)*a/s.z-1,h=(t.z-s.y)*c/s.w-1;if(!(u>=-.5&&h>=-.5&&u<a-1&&h<c-1))return n;let i=Math.max(0,u),d=Math.max(0,h),l=Math.floor(i),m=Math.floor(d),x=i-l,g=d-m,z=4*(l+m*a)+3,S=z+4*a,w=p[z]+(p[z+4]-p[z])*x,v=p[S]+(p[S+4]-p[S])*x,b=8-(w+(v-w)*g)*(16/255),y=tc(2.9,6.3,b)*(1-tc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*y}var oi=class e extends Ae{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Ti;let o=this,r=n.color!==void 0?new qe(n.color):new qe(8355711),s=n.textureWidth||512,a=n.textureHeight||512,c=n.clipBias||0,p=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,h=new Ef,i=new j,d=new j,l=new j,m=new Re,x=new j(0,0,-1),g=new bt,z=new j,S=new j,w=new bt,v=new Re,b=new Re,y=this.camera,E=new ua(s,a,{samples:u,type:rr}),f=new Re;this.projectionInverse=f,n.soft&&(E.texture.generateMipmaps=!0,E.texture.minFilter=zi,E.depthTexture=new Ai(s,a));let _=new mt({name:p.name!==void 0?p.name:"unspecified",uniforms:Mf.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});_.uniforms.tDiffuse.value=E.texture,_.uniforms.color.value=r,_.uniforms.textureMatrix.value=v,this.material=_,this.onBeforeRender=function(M,k,T){if(o.holdAll&&!o.holdDirection||(d.setFromMatrixPosition(o.matrixWorld),l.setFromMatrixPosition(T.matrixWorld),m.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(m),z.subVectors(d,l),z.dot(i)>0))return;if(z.reflect(i).negate(),z.add(d),m.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(l),S.subVectors(d,x),S.reflect(i).negate(),S.add(d),y.position.copy(z),o.holdAll){y.updateMatrixWorld(),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b),v.multiply(y.matrixWorldInverse),v.multiply(o.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(m),y.up.reflect(i),y.lookAt(S),y.far=T.far,y.updateMatrixWorld(),y.projectionMatrix.copy(T.projectionMatrix),y.projectionMatrix.elements[8]*=-1,o.margin>1){let A=y.projectionMatrix.elements,R=o.margin;A[0]/=R,A[5]/=R,A[8]/=R,A[9]/=R}{let A=y.projectionMatrix.elements,R=A[14]/(A[10]-1),B=6e4;A[10]=-(B+R)/(B-R),A[14]=-2*B*R/(B-R)}b.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(y.projectionMatrix),v.multiply(y.matrixWorldInverse),v.multiply(o.matrixWorld),h.setFromNormalAndCoplanarPoint(i,d),h.applyMatrix4(y.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let D=y.projectionMatrix;if(w.x=(Math.sign(g.x)+D.elements[8])/D.elements[0],w.y=(Math.sign(g.y)+D.elements[9])/D.elements[5],w.z=-1,w.w=(1+D.elements[10])/D.elements[14],g.multiplyScalar(2/g.dot(w)),D.elements[2]=g.x,D.elements[6]=g.y,D.elements[10]=g.z+1-c,D.elements[14]=g.w,o.holdTexture)return;f.copy(D).invert(),o.visible=!1;let W=M.getRenderTarget(),H=M.xr.enabled,C=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(E),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,y),M.xr.enabled=H,M.shadowMap.autoUpdate=C,M.setRenderTarget(W);let L=T.viewport;L!==void 0&&M.state.viewport(L),o.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),o.material.dispose()}}};oi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function $h(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=c+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function jh(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}var bo={every:8,at:[-15.4,-11.9],out:[-.765,-.644],near:7.2,wider:.28,comes:7,goes:2.6,up:.0085,down:.0035},{floor:Y4,min:b1,max:S1,sin:Z4}=Math,ni=(e,t,n)=>(n=b1(1,S1(0,(n-e)/(t-e))),n*n*(3-2*n)),Q4=e=>.8+.2*Z4(e*2.399),J4=.32,Kh=.3;function ey(e){let t=e/bo.every-J4,n=Y4(t),o=t-n,r=Q4(n);return{rise:(bo.up*r+bo.down)*ni(0,Kh,o)*(1-ni(Kh,1,o))-bo.down*1,shine:r*ni(.03,.22,o)*(1-ni(.34,.86,o))}}function Xh(e){let t=0,n=null;return{want:0,get strength(){return t},tick(o){let r=n===null?0:b1(.1,S1(0,o-n));if(n=o,t=this.want?b1(1,t+r/bo.comes):S1(0,t-r/bo.goes),!t)return e.x&&e.set(0,0,0,0),0;let s=ni(0,1,t),{rise:a,shine:c}=ey(o);return e.set(s,o/bo.every,c,0),s*a}}}var jr=e=>{let t=String(e);return t.includes(".")?t:t+"."},Yh=`uniform vec4 uSwell;

      vec3 swellAt(vec2 w,float coast,float px){
        vec2 q=w-vec2(${bo.at.map(jr)}), o=vec2(${bo.out.map(jr)}); float off=dot(q,o), along=dot(q,vec2(-o.y,o.x));
        off+=(2.6*sin(along*.041+.9)+1.1*sin(along*.113+1.7+uTime*.03))*smoothstep(4.,40.,off); off=max(mix(coast,off,smoothstep(2.,7.6,coast)),0.);
        float beat=uSwell.y+log(1.+off*${jr(bo.wider)}/${jr(bo.near)})/${jr(bo.wider)}, id=floor(beat), f=fract(beat), wide=${jr(bo.near)}+${jr(bo.wider)}*off;
        float k=uSwell.x*(.80+.20*sin(id*2.399))*(.62+.76*vnoise(vec2(along/(wide*2.6)+id*5.3,id*3.1)))*smoothstep(5.,16.,wide/px)*(1.-smoothstep(260.,620.,off));
        float soft=.034+1.5*px/wide, brow=smoothstep(.49-soft,.49+soft,f+.030*(vnoise(vec2(along/(wide*.30)+id*3.7,2.+uTime*.06))-.5)), light=brow*(.30+.70*(1.-smoothstep(.49,.60,f)))*(1.-smoothstep(.52,.97,f)), dash=vnoise(vec2(along/(wide*.85)-uTime*.05+id*9.7,f*5.+id*2.3));
        return vec3(k*sin(6.2831853*f),k*light*(.45+.85*smoothstep(.30,.74,dash)),k*smoothstep(.12,.46,f)*(1.-brow));
      }
`;function Zh({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:c,dev:p=[],ground:u=null,mirror:{MIRROR:h,MIRROR_KEEP:i,LOD:d,knobs:l,applyBladeLod:m,skip:x=[],leaf:g=null,holdFrame:z=null,lods:S=null}}){let w=new oi(new Li(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=o?1.12:1;{let L=e.getContext();!L.getExtension("EXT_color_buffer_float")&&!L.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=_i)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let v=w.material;v.uniforms.uSwell={value:new bt};let b=w.userData.swell=Xh(v.uniforms.uSwell.value);v.uniforms.uTime=r,v.uniforms.uAway={value:0},Object.assign(v.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),v.uniforms.uBoatPointCount={value:0},v.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},v.uniforms.uBoatCenter={value:new He},a.then(L=>{ty(L).forEach((A,R)=>v.uniforms.uBoatPlanes.value[R].set(...A)),v.uniforms.uBoatCenter.value.set(...L.center),v.uniforms.uBoatPointCount.value=L.polygon.length}).catch(L=>console.error(L));let y=w.getRenderTarget();w.userData.mirror={width:512,setSize(L){this.width=L,this.shape()},shape(){let L=o?Math.sqrt(Co.clamp(t.aspect,.4,2.5)):1,A=4*Math.round(this.width*L/4),R=4*Math.round(this.width/L/4);(A!==y.width||R!==y.height)&&y.setSize(A,R)}};let E=$h(e.getContext()),f=-1/0;Object.assign(v.uniforms,{tMirrorDepth:{value:y.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new He(1,1)},uMirrorSize:{value:new He(y.width,y.height)},uSoft:{value:new He(.008,1)}}),v.uniforms.uSun=c;let _=Array.from({length:6},()=>new bt(0,0,0,0));v.uniforms.uRip={value:_},v.uniforms.uGlitter={value:new bt(.1,1.05,.14,.78)},Object.assign(v.uniforms,{uBoatAxis:at.axis,uBoatHeave:at.heave,uBoatRoll:at.roll,uBoatPitch:at.pitch}),v.uniforms.uCamF={value:new He(0,-1)},v.uniforms.uVfov={value:Co.degToRad(t.fov)},v.uniforms.uCamPitch={value:0},u&&Object.assign(v.uniforms,u.uniforms,{uBedTile:ma.bed}),o&&(v.defines=Object.assign(v.defines||{},{CHEAP_WATER:""}));for(let L of p)v.defines=Object.assign(v.defines||{},{["WDEV_"+L.toUpperCase()]:""});w.updateMatrixWorld(!0),v.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},v.polygonOffset=!1,u&&(v.blending=mf,v.blendSrcAlpha=pf,v.blendDstAlpha=hf),v.vertexShader=`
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
      radius+=vec2(1.52/${(2*ko.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,v.fragmentShader=`
    ${po}
    ${u?`#define WATER_GROUND
`+Ln+Vf:""}
    ${Ud}
    ${ru}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Bs}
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
    ${Yh}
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

          if (moored > 0.) { vec2 u = rest - .3*flow; float seen = smoothstep(1.5, 4., .67/dPx), fine = smoothstep(2.5, 5., .20/dPx);
            chop += wf*seen*(mix(vnoise(vec2(u.y*.45, u.x*1.5)+3.1), vnoise(vec2(u.y*.62, u.x*4.4)+8.7), fine) - .5); }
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
      float by = moored*smoothstep(5., 11., ang);
      st.y -= 0.024 * crest * (1.-.8*shelter) * (1.-by); sm *= 1.-by;
      #endif

      vec3 heave = vec3(0.), back_ = vec3(.735,.800,.820);
      if (uSwell.x > 0.) {
        #ifdef WATER_GROUND
        heave = swellAt(vWorld.xz, coast, planePx);
        #endif
        st.y = clamp(st.y - .020*heave.x*smoothstep(.3,4.,ang), .002, max(yTop, .002));
      }






      float lod = 0.0, vs = 0.0;



      float solid = 0.0, z0 = 0.0, near_ = 0.0, tall = 0.0; vec2 own = vec2(0.);
      if (max(moored, offing) > 0.) {


        vec2 at0 = vec2(st.x, min(st.y, yTop)), at1 = at0 + vec2(moored*((chop-.5)*.0065 - sway), 0.), at2 = at0 + vec2(.11*offing*fray, 0.);
        if (moored > 0.) {



          own = vec2(at1.x, min(at1.y + by*(chop-.5)*.009, yTop)); vec2 wide = uMirrorRad*uMirrorSize, in_ = vec2(0.); wide *= 2.9/sqrt(wide.x*wide.y);
          vec4 ray = uMirrorProjInv * vec4(own*2. - 1., -1., 1.), deeper = 2.*uMirrorProjInv[2];
          ivec2 last = ivec2(uMirrorSize) - 1; float reach = length(toP), fall = max(-toP.y, 0.)/reach, n = 12.;
          for (int i = 0; i < 12; i++) {
            if (i == 5 && (near_ < .01 || near_ > 4.99)) { n = 5.; break; }
            float j = float(11 - i), a = .7 + j*2.39996323; vec2 off = wide*sqrt((j + .5)/12.)*vec2(cos(a), sin(a));
            float z = texelFetch(tMirrorDepth, clamp(ivec2(own*uMirrorSize + off), ivec2(0), last), 0).r;
            if (z > .99999) continue;
            vec4 q = ray + deeper*z; float far_ = max(length(q.xyz/q.w) - reach, 0.), w = 1. - smoothstep(2., 13., far_);
            near_ += w; tall += w*far_*fall; in_ += w*off;
          }
          own += 1.3*in_/max(near_, 1e-4)/uMirrorSize; tall /= max(near_, 1e-4); near_ /= n;
        }
        bool close0 = texture2D(tMirrorDepth, at0).r < .99999, close2 = texture2D(tMirrorDepth, at2).r < .99999;
        st.x = close0 || near_ > 0. ? at1.x : close2 ? at0.x : at2.x;
      }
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
        if (ang > 5.0 && moored < 1.) {


          vec3 zs = vec3(texture2D(tMirrorDepth, vec2(st.x, min(st.y - 0.5 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop))).r,
                         texture2D(tMirrorDepth, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop))).r);
          float close = 1.0 - smoothstep(2.0, 13.0, dObj - dW);
          solid = dot(vec3(lessThan(zs, vec3(0.99999))), vec3(0.5, 0.3, 0.2)) * close * smoothstep(5.0, 11.0, ang);
        }
        solid *= 1. - moored;
      }
      #endif

      vec3 lake_ = vec3(0.), thing = vec3(0.); float solid0 = solid;
      for (int look = 0; look < 2; look++) {
      if (look > 0) { if (near_ <= 0.) break; st = own; sm = 0.; lod = near_ > .99 ? 1.2 : 0.; vs = 2.*lod/uMirrorSize.y; solid = 1.; }
      vec3 refl = textureLod(tDiffuse, vec2(st.x, min(st.y - 0.5 * vs, yTop)), lod).rgb * 0.5;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.006 * sm + 0.25 * vs, yTop)), lod).rgb * 0.3;
      refl += textureLod(tDiffuse, vec2(st.x, min(st.y + 0.016 * sm + vs, yTop)), lod).rgb * 0.2;
      refl = lin2srgb(refl);
      float rl = dot(refl, vec3(0.299,0.587,0.114));
      refl = mix(vec3(rl), refl, 0.84) * vec3(0.94, 0.97, 1.02);






      refl *= mix(mix(0.85, 0.72, smoothstep(1.0, 5.0, ang)), 0.90, solid);
      float rl2 = dot(refl, vec3(0.299,0.587,0.114));
      refl += max(mix(0.28, 0.19, solid) - rl2, 0.0);
      if (look > 0) thing = refl; else lake_ = refl;
      }
      vec3 refl = lake_; solid = solid0;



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
          const float BOX = ${(2*ko.half).toFixed(1)};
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

        if (uSwell.x>0.) { float edge_=smoothstep(-.16,.02,shoreD)*(1.-smoothstep(.02,.40,shoreD+.12*wob2))*(.35+.65*smoothstep(.34,.70,grain+.35*wob2)); col=mix(col,back_*mix(.86,1.,litSun),.62*uSwell.x*uSwell.z*edge_); transmission*=1.-.6*uSwell.x*uSwell.z*edge_; }
        col=mix(col,vec3(.79,.79,.73)*mix(vec3(.47,.53,.62),vec3(1.),litSun),tide*(film*.22*(.2+.8*see)+lace*.20)*mix(.45,1.,litSun));
      }
      #endif


      if (near_ > 0.) {
        col = mix(col, mix(thing, base, .20), near_*by*mix(.84, .22, smoothstep(.05,1.25,tall))*mix(.86,1.,smoothstep(.34,.64,chop)));
      }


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
    }`;{let L=w.onBeforeRender,A=new eo,R=new Re,B=[];w.drawMirror=function(...G){if(l.noMirror)return;let U=l.mirrorHoldMode!=="texture";w.holdAll=k&&U,w.holdDirection=l.mirrorHoldMode==="direction",w.holdTexture=k&&!U,k||w.userData.mirror.shape();let K=()=>{L.apply(this,G);let ae=w.camera.projectionMatrix.elements;v.uniforms.uMirrorRad.value.set(ae[0]/2,ae[5]/2),v.uniforms.uMirrorSize.value.set(y.width,y.height)};if(k){(!w.holdAll||w.holdDirection)&&K();return}T.copy(t.matrixWorld),D.copy(t.projectionMatrix),f=performance.now(),S&&S.mirror(),h.value=1;let Z=s.lite.value;Z&&l.mirrorPlain!==!1&&(s.lite.value=2);let J=i.value;l.mirrorKeep===void 0&&(i.value=Uh(u,t.position,J,o));let oe=l.mirrorKeep===void 0?Vh(u,t.position):0;m(t,i.value,d.value>=.5,l.lodRangeOff,!0,oe),g&&g.mirror();for(let ae of x)B.push(ae.visible),ae.visible=!1;try{K()}finally{h.value=0,s.lite.value=Z,i.value=J;for(let ae=x.length-1;ae>=0;ae--)x[ae].visible=B.pop();g&&g.main(),S&&S.main(),m(t,1,d.value>=.5,l.lodRangeOff)}};let F=n.onAfterShadows;n.onAfterShadows=function(G,U,K){F&&F.apply(this,arguments),!(K!==t||!w.visible)&&(R.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),A.setFromProjectionMatrix(R),(!w.frustumCulled||A.intersectsObject(w))&&w.drawMirror(G,U,K))},w.onBeforeRender=function(G,U,K){K===t&&E.begin(performance.now())},w.onAfterRender=function(G,U,K){K===t&&E.end()}}w.renderOrder=1,n.add(w);let M=new j,k=!1,T=new Re,D=new Re,W=()=>l.mirrorHold!==void 0&&l.mirrorHold!==null?!!l.mirrorHold:(l.mirrorHalf!==void 0?l.mirrorHalf:o)&&!l.mirrorEveryFrame&&!!(z?z():(H++&1)===1),H=0;function C(L,A,R=!1,B=null){let F=B?Math.hypot(L.position.x-B.x,L.position.z-B.z):1/0,G=R?0:Co.smoothstep(F,3.2,6.4);A.value=w.position.y=.02+G*(ou(v.uniforms.uTime.value)-.02)+b.tick(v.uniforms.uTime.value),w.updateMatrixWorld(),v.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),L.updateWorldMatrix(!0,!1);let U=T.equals(L.matrixWorld)&&D.equals(L.projectionMatrix),K=E.update(U),Z=performance.now()-f;l.mirrorHold!=null||l.mirrorEveryFrame||l.mirrorHalf===!1?k=W()&&(l.mirrorHold!=null||U):k=jh(U,K,Z,o,W()),!(k&&l.mirrorHoldMode!=="texture")&&(L.getWorldDirection(M),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-M.y,0),1),w.material.uniforms.uVfov.value=Co.degToRad(L.fov),M.y=0,M.lengthSq()>1e-6&&(M.normalize(),w.material.uniforms.uCamF.value.set(M.x,M.z)))}return{mesh:w,updateCamera:C,ripples:_,swell:b}}function ty({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],c=Math.hypot(s-n,a-o);if(!c)return[0,0,1];let p=(a-o)/c,u=(n-s)/c;return[p,u,p*(n-t[0])+u*(o-t[1])]})}var oc=.008333333333333333,M1=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Qh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function e3(){return{remainder:0,trunk:Qh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Qh(.53+.3*M1(t),.3+.12*M1(t+9),.95+.35*M1(t+3),2.2))}}function Jh(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=s*t[c]-a*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function t3(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=oc;)Jh(e.trunk,n,null,oc),e.branches.forEach((r,s)=>Jh(r,o[s],e.trunk.a,oc)),e.remainder-=oc}var ri={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function o3({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new He,bbox:null,dynamics:e3(),uTrunk:{value:new He},uBranch:{value:Array.from({length:6},()=>new He)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new He},uWidth:{value:12},init(p){this.bbox?this.bbox.union(p):this.bbox=p.clone(),p=this.bbox,this.base=p.min.y,this.height=p.max.y-p.min.y,this.cx=(p.min.x+p.max.x)/2,this.cz=(p.min.z+p.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(p.max.x-p.min.x,p.max.z-p.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(p){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(d,l)=>{let m=l*2.39996323;return u.at(this.cx+Math.cos(m)*this.uWidth.value*.3,this.base+this.height*(.42+l*.095),this.cz+Math.sin(m)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});t3(this.dynamics,p,h,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((d,l)=>d.fromArray(this.dynamics.branches[l].d))}},o={centers:{value:ri.centers.map(p=>new j(p[0],p[1],p[2]))},radii:{value:ri.radii.map(p=>new j(...p))},right:{value:new j(...ri.right)},depth:{value:new j(...ri.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(p){if(p&&p.isCompressedTexture){p.userData.bled=!0;return}if(!p||!p.image||p.userData.bled)return;let u=performance.now(),h=p.image.width,i=p.image.height,d=document.createElement("canvas");d.width=h,d.height=i;let l=d.getContext("2d",{willReadFrequently:!0});l.drawImage(p.image,0,0);let m=l.getImageData(0,0,h,i),x=m.data,g=h*i,z=new Float32Array(g),S=0,w=0,v=0,b=0;for(let M=0;M<g;M++){let k=x[M*4],T=x[M*4+1],D=x[M*4+2],W=(Math.max(k,T,D)-Math.min(k,T,D))/255,H=Math.min(Math.max((W-.05)/.07,0),1),C=H*H*(3-2*H);z[M]=C,C>.95&&(S+=k,w+=T,v+=D,b++)}let y=S/Math.max(b,1),E=w/Math.max(b,1),f=v/Math.max(b,1),_=228;for(let M=0;M<g;M++){let k=z[M],T=M*4;if(k<.5)x[T]=y,x[T+1]=E,x[T+2]=f;else if(k<1)for(let D=0;D<3;D++)x[T+D]=Math.min(255,Math.max(0,(x[T+D]-(1-k)*_)/k));x[T+3]=Math.round(k*255)}l.putImageData(m,0,0),p.image=d,p.needsUpdate=!0,p.userData.bled=!0,console.info(`leaf atlas: ${b} leaf texels of ${g}, backdrop -> (${y|0},${E|0},${f|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function n3({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new Vo,c={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let d=new Bf("#ffedd2",.55);d.castShadow=!0,d.shadow.mapSize.set(4096,4096);let l=d.shadow.camera;l.left=-ko.half,l.right=ko.half,l.top=ko.half,l.bottom=-ko.half,l.near=ko.near,l.far=ko.far,d.shadow.bias=-8e-5,d.shadow.normalBias=.055;let m=new da;m.position.set(8,2,0),a.add(m),d.target=m,a.add(d),a.add(new Wf("#f4f2e8","#aeb492",.45)),c.light=d,p(.5)}function p(d){c.t=d;let l=(d-.5)*Math.PI*.85,m=c.base.clone().applyAxisAngle(new j(0,1,0),l);t.value.copy(m).negate(),c.light.position.copy(m.multiplyScalar(-420)).add(c.light.target.position)}function u(d){n.value=d?1:0,o.value=d?1:0,d?e.add(a):e.remove(a)}function h(){if(!c.light)return;let d=s.shadow||4096;if(d!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(d,d),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let l=4096/d;c.light.shadow.bias=-8e-5*l,c.light.shadow.normalBias=.055*l}}function i(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=a.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:a,placeSun:p,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:i}}var ny=18/36;function nc(e){return 2*Math.atan(ny/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(nc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var r3=-.135;function ry(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(r3+t*(-.2068-r3))*n}var ay=.122;function a3({canvas:e}){let t=new Ti(nc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:ay,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,ry(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new j(3,4.45,120),s=new j(8,4.45,0);t.position.copy(r);let a=null,c=null,p={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(p.target)};e.style.touchAction="none";let u=()=>c||=import("./OrbitControls-AWVGPPT2.js").then(({OrbitControls:S})=>{let w=new S(t,e);w.target=p.target,w.enableDamping=!0,w.dampingFactor=.06,w.minDistance=6,w.maxDistance=320,w.maxPolarAngle=Math.PI*.495,w.enabled=!h.on,a=w}),h=null,i=()=>{};function d(S){h=S.FLY,i=()=>S.syncFromCamera()}function l(S,w,v,b,y,E){return t.position.set(S,w,v),t.lookAt(b,y,E),i(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function m(S){if(h.on=S==="fly",h.on)p.update(),i(),a&&(a.enabled=!1);else{let v=new j;t.getWorldDirection(v),p.target.copy(t.position).addScaledVector(v,60),t.rotation.z=0,t.fov=h.fov0,o(),a?(a.enabled=!0,a.update()):u().catch(b=>{c=null,console.error("the orbit camera did not load",b)})}let w=document.getElementById("c-cam");w&&w.value!==S&&(w.value=S)}function x(){a&&(a.enabled=!1),t.position.copy(r),p.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=nc(t.aspect),o(),t.updateProjectionMatrix(),h.on=!0,i();let S=document.getElementById("c-cam");S&&(S.value="fly")}let g=1.33;function z(){x(),t.position.lerpVectors(s,r,g),p.target.copy(s)}return{camera:t,controls:p,heroFov:nc,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:g,LOOKAT:l,setCamMode:m,restoreHero:x,restoreDefault:z,bindFly:d}}var ho=.008333333333333333,sy=ho*ho,E1=Math.exp(-.7*ho),iy=28,ai=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(u,h,i)=>{let d=Math.hypot(...[0,1,2].map(l=>o[u*3+l]-o[h*3+l]));s.push({a:u,b:h,length:d,compliance:i})};for(let u=0;u<n;u++)for(let h=0;h<t;h++){let i=u*t+h;h+1<t&&a(i,i+1,1e-8),u+1<n&&a(i,i+t,1e-8),h+1<t&&u+1<n&&(a(i,i+t+1,5e-8),a(i+1,i+t,5e-8)),h+2<t&&a(i,i+2,2e-4),u+2<n&&a(i,i+2*t,2e-4)}let c=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),p=c.length;this.ends=new Int32Array(p*2),this.length=new Float64Array(p),this.alpha=new Float64Array(p),this.lambda=new Float64Array(p),this.share=new Float64Array(p),this.give=new Float64Array(p*2),c.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/sy,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=r[0],i=1/0;for(let d of r){let l=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[d*3+m]));l<i&&(i=l,h=d)}this.tetherPin[u]=h*3,this.tetherLength[u]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=ho;)this.substep(n,o),this.accumulator-=ho}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:c,nx:p,ny:u}=this,h=a.length;r.set(o),this.time+=ho;let i=this.time*2.6,d=this.time*4.3;for(let y=0,E=0,f=0;y<h;y++,++f===p&&(f=0,E++)){let _=y*3;if(!a[y]){o[_]=c[_],o[_+1]=c[_+1],o[_+2]=c[_+2],s[_]=s[_+1]=s[_+2]=0;continue}let M=f>0?_-3:_,k=f+1<p?_+3:_,T=E>0?_-3*p:_,D=E+1<u?_+3*p:_,W=r[k]-r[M],H=r[k+1]-r[M+1],C=r[k+2]-r[M+2],L=r[D]-r[T],A=r[D+1]-r[T+1],R=r[D+2]-r[T+2],B=H*R-C*A,F=C*L-W*R,G=W*A-H*L,U=Math.sqrt(B*B+F*F+G*G)||1;B/=U,F/=U,G/=U;let K=t(r[_],r[_+1],r[_+2]),Z=K[0],J=K[1],oe=Z-s[_],ae=-s[_+1],ne=J-s[_+2],$=oe*B+ae*F+ne*G,Y=Math.sqrt(Z*Z+J*J),re=Math.max(0,Math.min(1,(3.5-Y)/1.5)),te=1+3*re*re*(3-2*re),ee=c[_]*.72+c[_+2]*.61,q=re*Math.min(1.3,Y*1.35)*(.72*Math.sin(i+ee+c[_+1]*.65)+.28*Math.sin(d+ee*1.7-c[_+1]*1.2)),N=$+q,P=Math.max(-28,Math.min(28,1.05*te*N*Math.abs(N))),O=(.06+.18*Math.min(10,Math.sqrt(oe*oe+ae*ae+ne*ne)))*(1+1.8*re);s[_]=(s[_]+(P*B+O*(oe-$*B))*ho)*E1,s[_+1]=(s[_+1]+(P*F+O*(ae-$*F)-9.81)*ho)*E1,s[_+2]=(s[_+2]+(P*G+O*(ne-$*G))*ho)*E1,o[_]+=s[_]*ho,o[_+1]+=s[_+1]*ho,o[_+2]+=s[_+2]*ho}let{ends:l,give:m,length:x,alpha:g,lambda:z,share:S,tetherPin:w,tetherLength:v}=this,b=x.length;z.fill(0);for(let y=0;y<iy;y++){for(let E=0;E<b;E++){let f=l[E*2],_=l[E*2+1],M=o[_]-o[f],k=o[_+1]-o[f+1],T=o[_+2]-o[f+2],D=Math.sqrt(M*M+k*k+T*T)||1e-9,W=(x[E]-D-g[E]*z[E])*S[E];z[E]+=W;let H=W/D,C=m[E*2]*H,L=m[E*2+1]*H;o[f]-=C*M,o[f+1]-=C*k,o[f+2]-=C*T,o[_]+=L*M,o[_+1]+=L*k,o[_+2]+=L*T}for(let E=0;E<h;E++)if(a[E]){let f=E*3,_=w[E],M=v[E],k=o[f]-c[_],T=o[f+1]-c[_+1],D=o[f+2]-c[_+2],W=k*k+T*T+D*D;if(W>M*M){let H=M/Math.sqrt(W);o[f]=c[_]+k*H,o[f+1]=c[_+1]+T*H,o[f+2]=c[_+2]+D*H}o[f+1]<n&&(o[f+1]=n)}}for(let y=0;y<h;y++)if(a[y]){let E=y*3;s[E]=(o[E]-r[E])/ho,s[E+1]=(o[E+1]-r[E+1])/ho,s[E+2]=(o[E+2]-r[E+2])/ho}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function s3(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),cy(e)}function cy(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Re).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new et().setFromObject(e)}function i3(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,c,p]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(i,d,l)=>e[i+l]-e[d+l],h=[0,1,2].map(i=>{let d=(i+1)%3,l=(i+2)%3;return u(p,c,d)*u(a,c,l)-u(p,c,l)*u(a,c,d)});for(let i of[a,c,p])for(let d=0;d<3;d++)r[i+d]+=h[d]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),c=n.get(a);if(!c){n.set(a,[[s]]);continue}let p=c.find(([u])=>r[u*3]*r[s*3]+r[u*3+1]*r[s*3+1]+r[u*3+2]*r[s*3+2]>.15);p?p.push(s):c.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function c3(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let p=n+1;p<a;p++){let u=t[p]*3;o+=e[u],r+=e[u+1],s+=e[u+2]}let c=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=c,r*=c,s*=c;for(let p=n+1;p<a;p++){let u=t[p]*3;e[u]=o,e[u+1]=r,e[u+2]=s}}}function ly(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let c=0;c<o.length;c++){let p=n[c];o[c]=p.id,a[c]=p.blend,r.set(p.keys,c*4),s.set(p.weights,c*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var fy=1/30;function l3(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),c=s.count;o.updateWorldMatrix(!0,!1);for(let H=0;H<c;H++)a[H*3+1]=-s.getZ(H),a[H*3+2]=s.getY(H);let p=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(p),h=new e.Vector3(u.z,0,-u.x),i=H=>.208+.12*H*H,d=new Uint8Array(c),l=Int32Array.from({length:c},(H,C)=>C),m=H=>{for(;l[H]!==H;)l[H]=l[l[H]],H=l[H];return H},x=(H,C)=>{d[H]&&d[C]&&(l[m(H)]=m(C))},g=new Map;for(let H=0;H<c;H++){H%2048||(yield);let C=a[H*3],L=a[H*3+2];if(d[H]=Math.abs(C)<.858&&L<i(C)-.012,!d[H])continue;let A=C>.704?1:0,R=Math.round(C*1e4),B=Math.round(a[H*3+1]*1e4),F=Math.round(L*1e4),G=Math.abs(R)<5e4&&Math.abs(B)<5e4&&Math.abs(F)<5e4?(((R+5e4)*100001+(B+5e4))*100001+(F+5e4))*2+A:`${R},${B},${F},${A}`;g.has(G)?x(H,g.get(G)):g.set(G,H)}let z=r.index?.array||Uint32Array.from({length:c},(H,C)=>C);for(let H=0;H<z.length;H+=3)for(let C=0;C<3;C++){!C&&!(H%6144)&&(yield);let L=z[H+C],A=z[H+(C+1)%3];a[L*3]>.704==a[A*3]>.704&&x(L,A)}let S=new Map;for(let H=0;H<c;H++){if(H%4096||(yield),!d[H])continue;let C=m(H);S.has(C)||S.set(C,[]),S.get(C).push(H)}let w=[...S.values()].filter(H=>H.length>150),v=.004,b=.003,y=new Map,E=new Uint8Array(c),f=(H,C,L)=>Math.abs(H)<5e4&&Math.abs(C)<5e4&&Math.abs(L)<5e4?((H+5e4)*100001+(C+5e4))*100001+(L+5e4):`${H},${C},${L}`,_=0;for(let H=0;H<w.length;H++)for(let C of w[H]){_++%1024||(yield),E[C]=1;let L=f(Math.floor(a[C*3]/v),Math.floor(a[C*3+1]/v),Math.floor(a[C*3+2]/v));y.has(L)||y.set(L,[]),y.get(L).push({id:C,garment:H})}for(let H=0;H<c;H++)if(d[H]&&!E[H]){_++%384||(yield);let C=a[H*3],L=a[H*3+1],A=a[H*3+2],R=Math.floor(C/v),B=Math.floor(L/v),F=Math.floor(A/v),G=-1,U=b*b;for(let K=-1;K<=1;K++)for(let Z=-1;Z<=1;Z++)for(let J=-1;J<=1;J++)for(let oe of y.get(f(R+K,B+Z,F+J))||[]){let ae=oe.id*3,ne=C-a[ae],$=L-a[ae+1],Y=A-a[ae+2],re=ne*ne+$*$+Y*Y;re<U&&(U=re,G=oe.garment)}G>=0&&w[G].push(H)}yield,s3(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let M=new Int8Array(c).fill(-1);w.forEach((H,C)=>{for(let L of H)M[L]=C});let k=this.line=wd(r,H=>M[H]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let H of w){let C=1/0,L=-1/0,A=1/0;for(let oe of H)C=Math.min(C,a[oe*3]),L=Math.max(L,a[oe*3]),A=Math.min(A,a[oe*3+2]);let R=p.getMaxScaleOnAxis(),B=(L-C)*R,F=Math.max(5,Math.ceil(B/.09)+1),G=Math.max(5,Math.ceil((i((C+L)/2)-A)*R/.09)+1),U=[],K=new e.Vector3;for(let oe=0;oe<G;oe++)for(let ae=0;ae<F;ae++){let ne=C+(L-C)*ae/(F-1),$=oe/(G-1);K.set(ne,0,i(ne)+(A-i(ne))*$).applyMatrix4(p),U.push(...K.toArray())}let Z=new ai({nx:F,ny:G,positions:U,pins:[0,F-1]}),J=[];for(let oe of H){_++%1024||(yield);let ae=a[oe*3],ne=a[oe*3+2],$=Math.max(0,Math.min(F-1.00001,(ae-C)/(L-C)*(F-1))),Y=Math.max(0,Math.min(G-1.00001,(i(ae)-ne)/(i(ae)-A)*(G-1))),re=Math.floor($),te=Math.floor(Y),ee=$-re,q=Y-te,N=[te*F+re,te*F+re+1,(te+1)*F+re,(te+1)*F+re+1],P=[(1-ee)*(1-q),ee*(1-q),(1-ee)*q,ee*q],O=(i(ae)-ne)*R,Q=Math.min(1,Math.max(0,(O-.03)/.09));J.push({id:oe,keys:N,weights:P,blend:Q})}this.garments.push({patch:Z,binding:J,normal:h}),T.push({ids:H,w:(L-C)*R,x:(C+L)/2,at:oe=>[(a[oe*3]-C)*R,(i(a[oe*3])-a[oe*3+2])*R]})}yield;let D=pd(c,T.sort((H,C)=>H.x-C.x),r.index?.array),W=T.map(H=>{let C=Math.ceil(H.w*100)+1,L=new Float64Array(C),A=new Uint16Array(C);for(let R of H.ids)if(D[R*4+1]<900){let F=Math.min(C-1,Math.floor(D[R*4]/100));L[F]+=D[R*4+2],A[F]++}return R=>{let B=R*100-.5,F=Math.floor(B),G=U=>{for(let K=0;K<9;K++)for(let Z of[U-K,U+K])if(Z>=0&&Z<C&&A[Z])return L[Z]/A[Z];return 0};return G(F)+(G(F+1)-G(F))*(B-F)}});for(let H of k.strays){let C=-1,L=null,A=.1;T.forEach((R,B)=>{let F=R.at(H),G=Math.max(-F[0],F[0]-R.w,0);(G<A||G===A&&C>=0&&R.w<T[C].w)&&(A=G,C=B,L=[Math.min(R.w,Math.max(0,F[0])),Math.max(0,F[1])])}),C>=0&&(D[H*4]=L[0]*1e4,D[H*4+1]=L[1]*1e4,D[H*4+2]=W[C](L[0]),D[H*4+3]=C+2)}r.setAttribute("aCloth",new e.BufferAttribute(D,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((H,C)=>H+C.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(h,i)=>i);r.onmessage=h=>{let i=h.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let d=new Float32Array(i.data),l=d.length,m=this.from;if(!this.to)this.from=d.slice();else if(this.alpha===1)this.from=this.to;else{let z=this.from,S=this.to,w=this.alpha;for(let v=0;v<l;v++)z[v]+=(S[v]-z[v])*w;m=S}let x=performance.now(),g=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=d,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(g,.25),.001),this.buffer=m?m.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),p=ly(this),u=[a.buffer,c.buffer];for(let h of p)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:c,index:a,garments:p,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,fy);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[c,p]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:p,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let c=this.from,p=this.to,u=this.alpha,h=this.position.array,i=this.normal.array,d=this.affected;for(let l=0;l<d.length;l++){let m=d[l]*3,x=l*6;h[m]=c[x]+(p[x]-c[x])*u,h[m+1]=c[x+1]+(p[x+1]-c[x+1])*u,h[m+2]=c[x+2]+(p[x+2]-c[x+2])*u;let g=c[x+3]+(p[x+3]-c[x+3])*u,z=c[x+4]+(p[x+4]-c[x+4])*u,S=c[x+5]+(p[x+5]-c[x+5])*u,w=Math.sqrt(g*g+z*z+S*S)||1;i[m]=g/w,i[m+1]=z/w,i[m+2]=S/w}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:c}of this.garments){a.step(o,t);for(let{id:p,keys:u,weights:h,blend:i}of c)for(let d=0;d<3;d++){let l=0;for(let m=0;m<4;m++)l+=(a.x[u[m]*3+d]-a.rest[u[m]*3+d])*h[m];r[p*3+d]=this.rest[p*3+d]+l*i,s[p*3+d]=this.restNormal[p*3+d]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),c3(this.normal.array,this.joined||=i3(this.rest,this.mesh.geometry.index.array))}}}function f3({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},s=e;function a(v,b){let y=Math.sin(v*127.1+b*311.7)*43758.5453;return y-Math.floor(y)}let c=new Float64Array(256*6).fill(NaN);function p(v,b,y){c[v]=b,c[v+1]=y,c[v+2]=a(b,y),c[v+3]=a(b+1,y),c[v+4]=a(b,y+1),c[v+5]=a(b+1,y+1)}function u(v,b){let y=((b&15)*16+(v&15))*6;return(c[y]!==v||c[y+1]!==b)&&p(y,v,b),y+2}function h(v,b){let y=Math.floor(v),E=Math.floor(b),f=v-y,_=b-E;f=f*f*(3-2*f),_=_*_*(3-2*_);let M=u(y,E),k=c[M],T=c[M+1],D=c[M+2],W=c[M+3];return(k*(1-f)+T*f)*(1-_)+(D*(1-f)+W*f)*_}let i=new Float64Array(8),d=(v,b)=>{i[v]=c[b],i[v+1]=c[b+1],i[v+2]=c[b+2],i[v+3]=c[b+3]},l=ss.toHalfFloat;function m(){let v=0,b=0;for(;v===0;)v=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(v))*Math.cos(2*Math.PI*b)}let x={x:NaN,y:NaN,z:NaN},g={dir:new He(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(v){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*v+y*Math.sqrt(v)*m(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*v,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(v,b,y,E){return x.x=v,x.y=b,x.z=y,this.atPoint(x,E)},atPoint({x:v,y:b,z:y},E){let f=this.dir,_=v*f.x+y*f.y-this.adv,M=-v*f.y+y*f.x,k=h(_*.04,M*.1),T=h(_*.17+7.3,M*.24-3.1),D=.45+1*k+.35*(T-.5),W=.55+.45*Math.min(Math.max((b-s+.4)/5,0),1),H=this.U*D*W,C=(T-.5)*.45,L=Math.cos(C),A=Math.sin(C);return E.x=H*(f.x*L-f.y*A),E.y=H*(f.x*A+f.y*L),E}},z={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new He},uSize:{value:new He(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(v){this.box=v;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let y=0;y<this.H;y++)for(let E=0;E<this.W;E++)this.w0[y*this.W+E]=2*Math.PI*(1.15+.09*(h(E*.11,y*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new ar(this.data,this.W,this.H,la,rr),this.tex.minFilter=this.tex.magFilter=dn,this.tex.wrapS=this.tex.wrapT=Ei,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(v.min.x,v.min.z),this.uSize.value.set(v.max.x-v.min.x,v.max.z-v.min.z)},step(v){if(!this.box)return;let{W:b,H:y,d:E,v:f,w0:_,data:M}=this,k=this.uSize.value.x/b,T=this.uSize.value.y/y,D=this.uMin.value.x,W=this.uMin.value.y,H=.38,C=.7,L=.16,A=3,R=g.dir.x,B=g.dir.y,F=g.adv,G=g.U,U=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),K=.35,Z=(1-K)*1.05*g.mean*g.mean*U*U,J=C*Z*R,oe=C*Z*B,ae=C*K,ne=NaN,$=NaN,Y=NaN,re=NaN;for(let te=0;te<y;te++){let ee=W+(te+.5)*T,q=ee*B,N=ee*R;for(let P=0;P<b;P++){let O=te*b+P,Q=O*2,se=D+(P+.5)*k,fe=se*R+q-F,he=-se*B+N,X=fe*.04,ce=he*.1,le=Math.floor(X),xe=Math.floor(ce);X-=le,ce-=xe,X=X*X*(3-2*X),ce=ce*ce*(3-2*ce),(le!==ne||xe!==$)&&(ne=le,$=xe,d(0,u(le,xe)));let ve=(i[0]*(1-X)+i[1]*X)*(1-ce)+(i[2]*(1-X)+i[3]*X)*ce;X=fe*.17+7.3,ce=he*.24-3.1,le=Math.floor(X),xe=Math.floor(ce),X-=le,ce-=xe,X=X*X*(3-2*X),ce=ce*ce*(3-2*ce),(le!==Y||xe!==re)&&(Y=le,re=xe,d(4,u(le,xe)));let ze=(i[4]*(1-X)+i[5]*X)*(1-ce)+(i[6]*(1-X)+i[7]*X)*ce,_e=G*(.45+1*ve+.35*(ze-.5))*U,Se=(ze-.5)*.45,De=Math.cos(Se),Ne=Math.sin(Se),ct=_e*(R*De-B*Ne),ut=_e*(R*Ne+B*De),zt=Math.sqrt(ct*ct+ut*ut),ge=_[O],Fe=P>0?Q-2:Q,$e=P<b-1?Q+2:Q,Rt=te>0?Q-2*b:Q,nt=te<y-1?Q+2*b:Q,_t=E[Fe]+E[$e]+E[Rt]+E[nt]-4*E[Q],kt=E[Fe+1]+E[$e+1]+E[Rt+1]+E[nt+1]-4*E[Q+1],Lt=J+ae*zt*ct-ge*ge*E[Q]-2*H*ge*f[Q]+A*_t,je=oe+ae*zt*ut-ge*ge*E[Q+1]-2*H*ge*f[Q+1]+A*kt;f[Q]+=Lt*v,f[Q+1]+=je*v,E[Q]+=f[Q]*v,E[Q+1]+=f[Q+1]*v;let Ft=Math.sqrt(E[Q]*E[Q]+E[Q+1]*E[Q+1]);Ft>L&&(E[Q]*=L/Ft,E[Q+1]*=L/Ft),M[O*4]=l(E[Q]),M[O*4+1]=l(E[Q+1]),M[O*4+2]=l(zt)}}this.tex.needsUpdate=!0}},S=new He,w=l3(Ce,(v,b,y)=>(g.at(v,b,y,S),[S.x,S.y]),n?null:{url:t,dir:g.dir.toArray(),top:s,state:()=>[g.U,g.adv]});return{WIND:r,Wind:g,Grass:z,Cloth:w}}function u3({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,c=0,p=0,u="loading",h=l=>{if(!Number.isFinite(l))return;a=Math.max(a,Math.min(1,l));let m=a===1?100:Math.min(99,Math.round(a*100));m!==s&&(s=m,n?.report?.(m),o&&(o.style.transform="scaleX("+m/100+")"),r&&(r.textContent=m+"%"),n&&n.setAttribute("aria-valuenow",String(m)))},i=l=>{Number.isFinite(l)&&(c=Math.max(c,l),h(c))},d=l=>{clearInterval(p),p=setInterval(()=>{if(a>=l-5e-4){clearInterval(p);return}h(Math.max(c,a+(l-a)*.08))},120)};return h(.02),e(l=>{if(l.type==="progress"&&l.total)i(.02+.43*Math.min(1,l.loaded/l.total));else if(l.type==="stage"){let m={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[l.stage];m&&typeof l.frac=="number"?(clearInterval(p),i(m[0]+(m[1]-m[0])*Math.min(1,l.frac))):m&&(i(m[0]),d(l.stage==="warming"?.855:m[1]))}else l.type==="ready"&&(clearInterval(p),i(1))}),addEventListener("message",l=>{l.origin!==location.origin||l.source!==window.parent||!l.data||u==="done"||l.data.isola==="progress"&&typeof l.data.f=="number"&&i(Math.min(.99,l.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(p),t())},get state(){return u}}}var d3=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),z1=e=>Math.atan2(Math.sin(e),Math.cos(e)),uy=1.9;function m3({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:c,lens:p=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(q=innerWidth/innerHeight)=>{let N=d3((q-.5)/1.1),P=u.tall,O=u.wide,Q=P.fov+(O.fov-P.fov)*N,se=2*Math.atan(Math.tan(u.open*Math.PI/180)/q)*180/Math.PI;return{fov:Math.min(Q,Math.max(32,se)),pitch:P.pitch+(O.pitch-P.pitch)*N}},i=0,d=null,l=()=>d?d.lens(innerWidth/innerHeight):h(),m=q=>{q===i&&!q||(i=q,p(q,l().fov,u.near))},x=null,g=[],z="free",S=null,w=new Ff,v=new He;function b(q){q.updateWorldMatrix(!0,!1);let N=q.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone(),O=N.attributes.position,Q=-1/0,se=new j,fe=(P.max.x-P.min.x)*.2,he=(P.min.z+P.max.z)/2;if(O&&O.array)for(let xe=0;xe<O.count;xe++)se.fromBufferAttribute(O,xe),Math.abs(se.x)<fe&&se.z>he&&se.y>Q&&(Q=se.y);Number.isFinite(Q)||(Q=P.min.y+(P.max.y-P.min.y)*.4);let X=q.matrixWorld.clone(),ce=new j(0,Q,he+(P.max.z-he)*.15).applyMatrix4(X),le=new j().setFromMatrixColumn(X,2);le.y=0,le.normalize(),x={mat:X,inv:X.clone().invert(),bb:P,seat:ce,fwd:le}}function y(q,N=0){q.updateWorldMatrix(!0,!1);let P=q.geometry;P.boundingBox||P.computeBoundingBox();let O=P.boundingBox.clone();N&&O.expandByScalar(-N),g.push({inv:q.matrixWorld.clone().invert(),bb:O})}let E=new j,f=new j,_=new et,M=new bf,k=new j;function T(q,N,P,O,Q){if(E.copy(P.origin).applyMatrix4(q),f.copy(P.direction).transformDirection(q),_.copy(N),O){let se=new j().setFromMatrixColumn(Q,0).length(),fe=new j().setFromMatrixColumn(Q,1).length(),he=new j().setFromMatrixColumn(Q,2).length();_.min.x-=O/se,_.max.x+=O/se,_.min.y-=O/fe,_.max.y+=O/fe,_.min.z-=O/he,_.max.z+=O/he}return M.set(E,f),M.intersectBox(_,k)?k.applyMatrix4(q.clone().invert()).distanceTo(P.origin):1/0}function D(q,N,P){if(!x||!c())return!1;let O=t.getBoundingClientRect();v.set((q-O.left)/O.width*2-1,-((N-O.top)/O.height)*2+1),e.updateMatrixWorld(),w.setFromCamera(v,e);let Q=w.ray,se=x.seat.distanceTo(Q.origin),fe=O.height/2/Math.tan(e.fov*Math.PI/360),he=Math.max(.05,(P?14:4)*se/fe),X=T(x.inv,x.bb,Q,he,x.mat);if(!Number.isFinite(X))return!1;for(let ce of g)if(T(ce.inv,ce.bb,Q,0,null)<X-.3)return!1;if(s()){let ce=s(),le=Q.origin.x-ce.x,xe=Q.origin.z-ce.z,ve=Q.direction.x,ze=Q.direction.z,_e=ve*ve+ze*ze,Se=2*(le*ve+xe*ze),De=le*le+xe*xe-.6*.6,Ne=Se*Se-4*_e*De;if(_e>1e-9&&Ne>0){let ct=(-Se-Math.sqrt(Ne))/(2*_e);if(ct>0&&ct<X-.3&&Q.origin.y+Q.direction.y*ct<ce.top)return!1}}return!0}let W=(q,N,P,O=new j)=>O.set(x.seat.x+x.fwd.x*P-x.fwd.z*q,x.seat.y+N,x.seat.z+x.fwd.z*P+x.fwd.x*q),H=()=>Math.atan2(-x.fwd.x,-x.fwd.z);function C(q,N,P=new j){W(0,u.up+Math.sin(N)*u.nod,u.ahead,P);let O=u.lean+u.dip*d3((-N-.15)/.75);return P.x+=Math.sin(q)*O,P.z+=Math.cos(q)*O,P}let L=()=>{let q=H(),{pitch:N}=h();return{pos:C(q,N),yaw:q,pitch:N}};function A(){let q=new j;x.mat.decompose(new j,new Kt,q);let N=x.seat.clone().applyMatrix4(x.inv),P=W(0,0,(x.bb.max.z-N.z)*q.z+uy+.35),O=s();if(O){let Q=P.x-O.x,se=P.z-O.z,fe=Math.hypot(Q,se);if(fe<O.r+.2){let he=(O.r+.2)/Math.max(fe,.001);P.x=O.x+Q*he,P.z=O.z+se*he}}return P.y=Math.max(1.2,r(P.x,P.z)+1.8),{pos:P,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let R=q=>(q=Math.pow(q,.85),q*q*q*(q*(6*q-15)+10));function B(q){let N=0;for(let he=1;he<q.length;he++)N+=Math.hypot(q[he].x-q[he-1].x,q[he].z-q[he-1].z);let P=Math.min(600,Math.max(8,Math.ceil(N/.08))),O=N/P,Q=[q[0]],se=1,fe=0;for(let he=1;he<P;he++){let X=q[se-1],ce=q[se],le=Math.hypot(ce.x-X.x,ce.z-X.z);for(;he*O-fe>le&&se<q.length-1;)fe+=le,se++,X=ce,ce=q[se],le=Math.hypot(ce.x-X.x,ce.z-X.z);let xe=(he*O-fe)/(le||1);Q.push({x:X.x+(ce.x-X.x)*xe,z:X.z+(ce.z-X.z)*xe})}if(Q.push(q.at(-1)),q.length>2)for(let he=Math.ceil(2*(.4/O)**2)+6;he--;){let X=Q[0];for(let ce=1;ce<P;ce++){let le=Q[ce];Q[ce]={x:le.x*.5+(X.x+Q[ce+1].x)*.25,z:le.z*.5+(X.z+Q[ce+1].z)*.25},X=le}}return{p:Q,L:N}}let F=.8,G=new j;function U(q,N,P,O,Q=z1(N.yaw-n.yaw)){let se=(O==="seated"?n.vel:G).clone().setY(0).clampLength(0,3);G.set(0,0,0),S={lens:i,T:P,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:Q,end:N,way:P?B([{x:e.position.x,z:e.position.z},...q,{x:N.pos.x,z:N.pos.z}]):null,coast:se,t:0,next:O}}function K(q){let N=q.x-x.seat.x,P=q.z-x.seat.z,O=x.fwd,Q=-N*O.z+P*O.x,se=N*O.x+P*O.z,fe=s(),he=Q<0?-1:1,X=[];if(se<.9&&!(Math.abs(Q)<1.2&&se>.2)){if(fe){let ce=W(he*2.1,0,-.3),le=ce.x-q.x,xe=ce.z-q.z,ve=Math.min(1,Math.max(0,((fe.x-q.x)*le+(fe.z-q.z)*xe)/(le*le+xe*xe||1)));Math.hypot(q.x+le*ve-fe.x,q.z+xe*ve-fe.z)<1.1&&(he=-he)}(Math.abs(Q)<1.6||se<-.6)&&X.push(W(he*2.15,0,-.3)),X.push(W(he*1.35,0,.95))}else se>1.1&&X.push(W(Math.max(-.5,Math.min(.5,Q)),0,.9));return{list:X,way:he}}function Z(){let{list:q,way:N}=K(e.position),P=L(),O=z1(P.yaw-n.yaw);Math.abs(O)>2.6&&O*N>0&&(O-=N*2*Math.PI);let Q=0,se=e.position;for(let fe of[...q,P.pos])Q+=Math.hypot(fe.x-se.x,fe.z-se.z),se=fe;U(q,P,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(Q,.62),2.2+.75*Math.abs(O))),"seated",O)}function J(q,N=null){if(!(!(x||N)||z==="in"||z==="seated")){if(d=N,z="in",a(!0),d){let P=d.pose(innerWidth/innerHeight),O=z1(P.yaw-n.yaw);U([],P,q?0:d.lasts(e.position.distanceTo(P.pos),Math.abs(O)),"seated",O),q&&ae(0);return}q?(U([],L(),0,"seated"),ae(0)):Z()}}function oe(){if(z!=="seated"&&z!=="in")return;if(d){U([],d.out(n),d.up,"free"),z="out",a(!1);return}let q=z==="seated"||e.position.distanceTo(x.seat)<1.6,N=A(),P=q?[]:K(e.position).list;U(P,N,q?1.7:2.2,"free"),z="out",a(!1)}function ae(q){if(z!=="free"){if((z==="seated"||z==="in")&&o()&&oe(),n.vel.set(0,0,0),S){let N=S;N.t=Math.min(N.T,N.t+q);let P=N.T>0?N.t/N.T:1,O=R(P),{from:Q,end:se}=N;if(P<1){let{p:fe}=N.way,he=N.t<F?N.t*(1-N.t/F)**3:0,X=O*(fe.length-1),ce=Math.min(fe.length-2,Math.floor(X)),le=X-ce;G.copy(e.position),e.position.set(fe[ce].x+(fe[ce+1].x-fe[ce].x)*le+N.coast.x*he,Q.y+(se.pos.y-Q.y)*O,fe[ce].z+(fe[ce+1].z-fe[ce].z)*le+N.coast.z*he),q>0&&G.subVectors(e.position,G).divideScalar(q),n.yaw=Q.yaw+N.turn*O,n.pitch=Q.pitch+(se.pitch-Q.pitch)*O}else e.position.copy(se.pos),n.yaw=Q.yaw+N.turn,n.pitch=se.pitch,G.set(0,0,0);n.lookX=n.lookY=0,m(N.lens+((N.next==="seated"?1:0)-N.lens)*O),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N.t>=N.T&&(z=N.next,S=null,d&&(z==="free"?d=null:d.settle()));return}z==="seated"&&(m(1),d?d.keep(n,q,e.position):(n.pitch=Math.max(u.down,Math.min(u.high,n.pitch)),C(n.yaw,n.pitch,e.position)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let ne=null,$=null,Y=0,re=0,te=!1;t.addEventListener("pointerdown",q=>{q.isPrimary&&q.button===0&&($={id:q.pointerId,x:q.clientX,y:q.clientY,t:performance.now()})}),addEventListener("pointerup",q=>{let N=$;if($=null,!N||q.pointerId!==N.id)return;let P=q.pointerType!=="mouse",O=P?12:6;Math.hypot(q.clientX-N.x,q.clientY-N.y)>O||performance.now()-N.t>600||(z==="free"&&D(q.clientX,q.clientY,P)?J(!1):z==="free"&&ne&&(v.set(q.clientX/innerWidth*2-1,1-q.clientY/innerHeight*2),e.updateMatrixWorld(),w.setFromCamera(v,e),ne.hit(w.ray)&&J(!1,ne)))}),t.addEventListener("pointermove",q=>{if(q.pointerType!=="mouse"||q.buttons){te&&ee(!1);return}let N=q.clientX,P=q.clientY,O=()=>{Y=performance.now(),ee(z==="free"&&D(N,P,!1))};clearTimeout(re),performance.now()-Y>60?O():re=setTimeout(O,60)}),t.addEventListener("pointerleave",()=>ee(!1));function ee(q){q!==te&&(te=q,document.body.classList.toggle("over-bench",q))}return{addBench:b,addOccluder:y,get offer(){return ne},set offer(q){ne=q},tick:ae,sit:J,stand:oe,pose:L,headAt:C,holds:()=>z!=="free",release(){z!=="free"&&(z="free",S=null,m(0),a(!1),d=null)},refit(){i&&p(i,l().fov,u.near)},lens:h,get state(){return z},get place(){return d},ready:()=>!!x&&c(),far:q=>x?Math.hypot(q.x-x.seat.x,q.z-x.seat.z):1/0,get info(){return x&&{seat:x.seat.toArray(),fwd:x.fwd.toArray(),ground:r(x.seat.x,x.seat.z)}},LOOK:u}}function p3(e,t){let n=e.matrixWorld.clone().invert(),o=new Re,r=Vi(n),s=new eo,a=new et,c=new j,p=new j,u=[],h=new WeakMap;function i(g){if(!g.isPerspectiveCamera||g.isArrayCamera||!e.visible)return 0;g.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,g.matrixWorld),c.setFromMatrixPosition(o);let z=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!z||c.y<.2||c.y>3.2)return 0;let S=t.z[z>0?1:0];if(Math.abs(c.z-S)>5)return 0;o.multiply(g.projectionMatrixInverse);for(let w=0;w<4;w++)if(p.set(w&1?1:-1,w&2?1:-1,-1).applyMatrix4(o),(p.z-S)*z<.1||(p.sub(c),p.z*z>=0)||(p.multiplyScalar((S-.4*z-c.z)/p.z).add(c),!(p.x>t.x[0]+.6&&p.x<t.x[1]-.6&&p.y>-.35&&p.y<3.3)))return 0;return z}function d(g){g?.visible&&(g.visible=!1,u.push(g))}function l(g,z){if(!g.visible||g.castShadow||!g.geometry.boundingBox)return;let S=h.get(g);S||(g.updateWorldMatrix(!0,!1),S=g.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,g.matrixWorld)),h.set(g,S)),(z>0?S.max.z<t.z[1]-1.5:S.min.z>t.z[0]+1.5)&&d(g)}function m(g,z,S,w,v){let b=i(g);if(b){if(d(z),v){o.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let y=t.z[b>0?1:0],E=(f,_)=>{!f.visible||!f.geometry.boundingBox||(a.copy(r.local(f,_)),b>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(f))};for(let{mesh:f,drift:_}of v)E(f,_);for(let f of S)E(f.mesh,1.05);for(let f of w)for(let _ of f.meshes)E(_,1.05);return}for(let y of S)l(y.mesh,b);for(let y of w)for(let E of y.meshes)l(E,b)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:i,begin:m,end:x}}var dy="6.0.21",my="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function h3(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var w3=typeof window>"u";function py(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Yn=(()=>{if(w3)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=py(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),v3=34962;function hy(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Yn?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Yn?.iOSVersion!==void 0&&Yn.iOSVersion>=14)){let c=yy(e);if(c==="80162181255")a=a.filter(([,,p])=>p>=14);else{let p=a.filter(([,u])=>u===c);p.length&&(a=p)}}return a=gy(a,Yn?.iOSVersion,!!Yn?.isIpad),a.map(([c])=>`apple ${c} gpu`)}var vy=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function xy(e,t){let n=vy.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function gy(e,t,n){if(!t)return e;let o=xy(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function yy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(v3,r),e.bufferData(v3,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function wy(e,t,n){return t==="apple gpu"?hy(e,t,n):[t]}function si(e){"@babel/helpers - typeof";return si=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},si(e)}function by(e,t){if(si(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(si(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Sy(e){var t=by(e,"string");return si(t)=="symbol"?t:t+""}function My(e,t,n){return(t=Sy(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var x3=class extends Error{constructor(...e){super(...e),My(this,"name","OutdatedBenchmarksError")}};function Ey(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var _1=[],g3=[];function zy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,c=0,p,u,h=0,i=0;for(;h<o;)g3[h]=e.charCodeAt(s+h),_1[h]=++h;for(;i<r;)for(a=t.charCodeAt(s+i),p=i++,c=i,h=0;h<o;h++)u=a===g3[h]?p:p+1,p=_1[h],c=_1[h]=p>c?u>c?c+1:u:u>p?p+1:u;return c}function _y(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function ky(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Ty(e){return e!=null}var b3=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${dy}/dist/benchmarks`}={})=>{let a={},c=!1;if(w3)return{tier:0,type:"SSR"};let{isIpad:p=!!Yn?.isIpad,isMobile:u=!!Yn?.isMobile,screenSize:h=window.screen,loadBenchmarks:i=async y=>{let[E,...f]=await fetch(`${s}/${y}`).then(_=>_.json());if(parseInt(E.split(".")[0],10)<4)throw new x3("Detect GPU benchmark data is out of date. Please update to version 4x");return f}}=n,{renderer:d}=n,l=y=>{let E=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let f of E)if(y.includes(f))return f};async function m(y){let E=l(y);if(!E)return;let f=`${u?"m":"d"}-${E}${p?"-ipad":""}.json`,_=a[f]=a[f]??i(f),M;try{M=await _}catch(U){if(U instanceof x3)throw U;c=!0;return}let k=Ey(y),T=M.filter(([,U])=>U===k);T.length||(T=M.filter(([U])=>U.includes(y)));let D=T.length;if(D===0)return;let W=_y(y),[H,,,,C]=D>1?T.map(U=>[U,zy(W,U[2])]).sort(([,U],[,K])=>U-K)[0][0]:T[0],L=Number.MAX_VALUE,A,{devicePixelRatio:R}=window,B=h.width*R*h.height*R;for(let U of C){let[K,Z]=U,J=K*Z,oe=Math.abs(B-J);oe<L&&(L=oe,A=U)}if(!A)return;let[,,F,G]=A;return[L,F,H,G]}let x=(y,E,f,_,M)=>({device:M,fps:_,gpu:f,isMobile:u,tier:y,type:E}),g,z="";if(d)d=h3(d),g=[d];else{let y=o||ky(Yn?.isSafari12,r);if(!y)return x(0,"WEBGL_UNSUPPORTED");let E=Yn?.isFirefox?null:y.getExtension("WEBGL_debug_renderer_info");if(d=E?y.getParameter(E.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),!d)return x(1,"FALLBACK");z=d,d=h3(d),g=wy(y,d,u)}if(!u&&d==="apple gpu")return x(y3(60,t),"BENCHMARK","apple m-series",60);let S=(await Promise.all(g.map(m))).filter(Ty).sort(([y=Number.MAX_VALUE,E],[f=Number.MAX_VALUE,_])=>y===f?E-_:y-f);if(!S.length){let y=d.replace(/,/g,""),E=my.find(f=>y.includes(f));return E?x(0,"BLOCKLISTED",E):c?x(1,"BENCHMARK_FETCH_FAILED",`${d} (${z})`):x(1,"FALLBACK",`${d} (${z})`)}let[,w,v,b]=S[0];return w===-1?x(0,"BLOCKLISTED",v,w,b):x(y3(w,u?e:t),"BENCHMARK",v,w,b)};function y3(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var S3=[.003,.006],k1=6e3;function M3({camera:e,size:t=512,share:n=.05,knobs:o={}}){let r=[],s=[],a=new j,c=new j;function p(i,d=0){i.geometry.boundingSphere||i.geometry.computeBoundingSphere(),r.some(l=>l.o===i)||r.push({o:i,least:d})}function u(){if(o.lakeLevels===!1)return;let i=.5*t*Math.abs(e.projectionMatrix.elements[5])/n;for(let{o:d,least:l}of r){let m=d.geometry,x=m.index,g=m.boundingSphere;d.getWorldScale(c);let z=a.copy(g.center).applyMatrix4(d.matrixWorld).distanceTo(e.position)-g.radius*Math.max(c.x,c.y,c.z),S=x;for(let{error:w,index:v}of d.userData.lod?.fine||[])v.count<S.count&&(w<=l||z>w*i)&&(S=v);S!==x&&(s.push(d,x),m.setIndex(S))}}function h(){for(;s.length;){let i=s.pop();s.pop().geometry.setIndex(i)}}return{add:p,mirror:u,main:h,list:r}}var T1=5e4,E3=e=>e.isInterleavedBufferAttribute?e.data:e,A1=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function z3(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(E3(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(E3(s)))&&o.push(r)}),o}function _3(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:c=new Set}){return new Promise((p,u)=>{let h;try{h=new Worker(n,{type:"module"})}catch(g){u(g);return}let i=[],d=performance.now(),l=0,m=(g,z,S,w)=>{let v=g.geometry,b=v.index,y=v.attributes.position;if(!b||!b.array||!y||v.groups.length)return;let E=y.count,f=new Float32Array(E*3);for(let M=0;M<E;M++)f[M*3]=y.getX(M),f[M*3+1]=y.getY(M),f[M*3+2]=y.getZ(M);let _=new Uint32Array(b.array);i.push({id:l,o:g,level:z,before:_.length/3,n:E}),h.postMessage({id:l++,index:_,positions:f,target:Math.max(3,Math.floor(_.length*S/3)*3),error:w/A1(g),lock:z==="near"},[_.buffer,f.buffer])};for(let g of e)m(g,"near",g.userData.lightenRatio||o,g.userData.lightenError||r),s&&m(g,"far",s.ratio,s.error);if(s)for(let g of a)m(g,"far",s.ratio,s.error);if(!i.length){h.terminate(),p([]);return}let x=new Map;h.onerror=g=>{h.terminate(),u(g.error||new Error(g.message))},h.onmessage=({data:{id:g,index:z}})=>{if(x.set(g,z),x.size<i.length)return;h.terminate();for(let v of t)v.geometry.dispose();let S=new Map;for(let v of i){let b=x.get(v.id),y=new ye(v.n<=65536?new Uint16Array(b):b,1),E=v.o.userData.lod||(v.o.userData.lod={near:v.o.geometry.index,far:null,on:"near"});v.level==="near"?(v.o.geometry.setIndex(y),E.near=y):E.far=y;let f=S.get(v.o)||S.set(v.o,[v.o.name,v.before,v.before,v.before]).get(v.o);f[v.level==="near"?2:3]=b.length/3}for(let v of t)c.has(v.geometry)||ya(v,new Set);let w=[...S.values()];w.forEach(v=>v.push(Math.round(performance.now()-d))),p(w)}})}function rc(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:A1(t)}})}function k3(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null,later:s=a=>a()}){return new Promise((a,c)=>{let p;try{p=new Worker(t,{type:"module"})}catch(l){c(l);return}let u=performance.now(),h=new Map,i=[];for(let l of e)if(l.before=l.index.length/3,n&&i.push({j:l,ratio:n,error:o}),r)for(let m of r.errors)i.push({j:l,ratio:0,error:m,fine:!0});let d=i.length;if(!d){p.terminate(),a([]);return}p.onerror=l=>{p.terminate(),c(l.error||new Error(l.message))},p.onmessage=({data:{id:l,index:m}})=>{let{j:x,error:g,fine:z}=i[l],S=new ye(x.n<=65536?new Uint16Array(m):m,1),w=h.get(x)||h.set(x,[x.o.name,x.before,0]).get(x),v=x.o.userData.lod||(x.o.userData.lod={near:x.o.geometry.index,far:null,on:"near"});if(z?((w.fine||={})[g]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:g,index:S}),v.fine.sort((b,y)=>b.error-y.error))):(v.far=S,w[2]=m.length/3),--d===0){if(p.terminate(),r)for(let{o:y}of e){let{near:E,fine:f}=y.userData.lod;f&&s(()=>D1(y,r.moving.includes(y)?f.at(-1).index:E))}let b=[...h.values()];b.forEach(y=>y.push(Math.round(performance.now()-u))),a(b)}},i.forEach(({j:l,ratio:m,error:x},g)=>{let z=i[g+1]?.j!==l,S=z?l.index:l.index.slice(),w=z?l.positions:l.positions.slice();p.postMessage({id:g,index:S,positions:w,target:Math.max(3,Math.floor(l.before*m)*3),error:x/l.scale,lock:!1},[S.buffer,w.buffer]),z&&(l.index=l.positions=null)})})}var Ay=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function R1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let c=0,p=0;c<o;c++)for(let u=0;u<s.itemSize;u++)a[p++]=s.getComponent(c,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:A1(t),stretch:Ay(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function ii(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let c=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(a.material)||!c.index||(a.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||a.onBeforeRender!==da.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(c.attributes).some(p=>p.isInstancedBufferAttribute||p.usage===ki)||s(a)||n(a)||r.push(a)}),r}function L1(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(i){s(i);return}let c=[],p=performance.now(),u=0,h=()=>{let{o:i,index:d,positions:l,attributes:m,scale:x,stretch:g}=e[u];a.postMessage({mesh:{index:d,positions:l,attributes:m,scale:x,stretch:g,errors:n,keep:i.userData.keepThin??.5}})};a.onerror=i=>{a.terminate(),s(i.error||new Error(i.message))},a.onmessage=({data:i})=>{let d=e[u],l=d.o.userData.lod||={near:d.o.geometry.index,far:null,on:"near"},m=l.near.count,x=[d.o.name,d.index.length/3,m/3];i.forEach((g,z)=>{g.length>m/1.5||(m=g.length,x.push(m/3),(l.fine||=[]).push({error:n[z],index:new ye(d.n<=65536?new Uint16Array(g):g,1)}))}),c.push(x),o(d),d.index=d.positions=d.attributes=null,++u<e.length?h():(a.terminate(),c.ms=Math.round(performance.now()-p),r(c))},h()})}function D1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function T3(e=!1){let t=[],n=new Float64Array(16);return{add:o=>{t.push(o)},get waiting(){return t.length},look({matrixWorld:{elements:o}}){let r=0;for(let s=0;s<16;s++)r=Math.max(r,Math.abs(o[s]-n[s])),n[s]=o[s];if(e||r>.002)for(;t.length;)t.shift()()}}}function Kr({at:e=80,back:t=65}){let n=[],o=new j,r=new j;function s(d){d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),n.push(d)}let a=!1;function c(d){a=!1;for(let l of n){let m=l.userData.lod;if(!m||!m.far)continue;o.copy(l.geometry.boundingSphere.center).applyMatrix4(l.matrixWorld),l.getWorldScale(r);let x=o.distanceTo(d.position)-l.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);m.on==="near"&&x>e?(l.geometry.setIndex(m.far),m.on="far",a=!0):m.on==="far"&&x<t&&(l.geometry.setIndex(m.near),m.on="near",a=!0)}}function p(d){return c(d),a}function u(){for(let d of n){let l=d.userData.lod;l&&l.far&&l.on==="near"&&d.geometry.setIndex(l.far)}}function h(){for(let d of n){let l=d.userData.lod;if(l&&l.far&&l.on==="near"){let m=l.drawn||l.near;d.geometry.index!==m&&d.geometry.setIndex(m)}}}function i(d,l,m=1/3){for(let x of n){let g=x.userData.lod;if(!g.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let z=o.distanceTo(d.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),S=g.on==="far"?g.far:g.near;for(let{error:w,index:v}of g.fine)v.count<S.count&&z>(g.drawn===v?.9:1)*w*l/m&&(S=v);g.drawn=S,x.geometry.index!==S&&x.geometry.setIndex(S)}}return{add:s,update:p,meshes:n,mirror:u,main:h,eye:i}}var or=typeof WebAssembly=="object"&&Wc.supported,on=or?Wc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;or||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Lo="v879",q3="v797",G3,Ry=new Promise(e=>{G3=e}),Ue=new URLSearchParams(location.search).has("dev");Ue&&document.body.classList.add("dev");var V3=Promise.resolve(np).then(Vd),Be=new URLSearchParams(location.search),Io=matchMedia("(hover: none) and (pointer: coarse)").matches,Qe={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=Qe;Qe.slim=Ru;var Ee=(()=>{try{return new _f({powerPreference:Io?"high-performance":"default",antialias:Be.has("aa"),preserveDrawingBuffer:Be.has("capture")})}catch(e){throw Xn("This browser could not start WebGL 2 for the island."),e}})();Ee.debug.checkShaderErrors=Ue;var{WORLD_URL:U3,GLB_URL:$3,GLB_ABS:I1,GLB_BYTES:A3,halfMeadow:Ly,MEADOW_URL:Dy,MEADOW_ABS:Hy,MEADOW_SOURCE:Sc,MEADOW_REST_URL:Cy,MEADOW_REST_ABS:j3}=Ju(Be,Ue,Io&&or);window.WORLD_URL=U3;var q1=()=>import("./ktx2-loader-PES62OID.js"),G1=/island_world_phone/.test($3)?q1():null;G1?.catch(()=>{});Io&&x1(Ee,4);qf(Ee,{size:Io?512:1024});sd(Ee,Io?512:1024);var Si=u3({onReport:ap,onEnd:()=>{nn.readyAt||(nn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),C0?1800:300)}}),Wy=performance.now(),K3=(async()=>{let e=C0?await sp(I1,Lo,A3):null;return ji({url:$3,abs:I1,blob:e,size:A3,cache:!U3&&!Ue&&!e?"background":!1},(t,n)=>Gt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Xn("The island could not load."),null));zh(Ee);Ee.shadowMap.enabled=!0;Ee.shadowMap.type=ff;var Jn=!Io&&!Be.get("tier")&&!Be.has("capture")?await b3({glContext:Ee.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Q1=!!(Jn&&Jn.type==="BENCHMARK"&&Jn.tier<=1),By=Q1||!or;or||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Jn&&console.info(`gpu: ${Jn.gpu||"?"} rank ${Jn.tier} (${Jn.type})${Jn.fps?" (~"+Jn.fps+" fps in the table)":""}${Q1?" - the light tier":""}`);var X3=!1,sn=Oh({renderer:Ee,q:Be,touchFirst:Io,dev:Ue,knobs:Qe,mirrorTarget:()=>Oo&&Oo.userData.mirror,onDprChange:()=>{X3&&lo.resize()},light:By,hooks:{samples:e=>{let t=lo.samples;return lo.setSamples(e),t},kuwHalf:e=>{let t=lo.kuwaharaHalf;return lo.setKuwaharaHalf(e),t},bladeNear:e=>{let t=wi.value;return wi.value=e,qi({near:e,far:_c.value,from:oa.value.x,to:oa.value.y,feet:kc.value}),t}}}),be=sn.memory,nn=sn.TIER;be&&x1(Ee,4);window.TIER=nn;window.applyDpr=sn.applyDpr;Object.assign(Ee.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ee.setDrawingBufferSize(innerWidth,innerHeight,sn.fitDpr(sn.dpr));addEventListener("resize",sn.requestResize);Ee.toneMapping=vf;Ee.outputColorSpace=mn;document.getElementById("app").appendChild(Ee.domElement);var Me=new An;Be.has("noorder")||Iu(Ce,Ee,Me);var V1=null,Vt=dh(),Y3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:vi?.from(e.position)?vi:null},Py=Dp(Me,Hn,Qe,Y3,()=>j1,Vt,e=>Qe.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>V1?.from(e.position)?V1:null);Me.background=new qe("#8b95ab");Me.fog=new kf("#98a0b2",900,3400);var Z3={value:null},Mi={value:new j(.84,.242,.485).normalize()},J1={value:1},Mr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Lo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return Gd(await e.arrayBuffer())}).catch(e=>{throw Xn("The island could not load."),e});V1=hh(Mr.island);var ns={...Mr.profile,originalGround:Mr.ground},co=gu?yu(Mr.island,.02,{trunk:Zt}):null,Q3=ns.offsets[ue.nodes.house],Je={state:"idle",pending:!1,door:null,load:()=>{}},Pt={value:1};for(let e of Object.values(H0.views))for(let t of["eye","target"])e[t][1]+=Q3;var ta=[],Mc={value:new Cf().load("./interior-warm.webp?v="+q3)};be&&(Mc.value.userData.halved=!0);ta.push(Mc.value);Mc.value.colorSpace=mn;var na=Be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Fy=!be&&(!na||Ue||Be.has("capture")),Do=eu({scene:Me,build:q3,phone:be&&!(Ue&&Be.get("phonesky")==="0"),visibleSun:Mi,visibleSunOn:J1,billow:Fy,still:na,halve:e=>{be?$i(e,1024):Ue&&Be.get("sky")==="half"&&$i(e,1024)}});ta.push(Do.panoTex);Do.billowTex&&ta.push(Do.billowTex);Z3.value=Do.panoTex;window.SKY=Do;var J3=a3({canvas:Ee.domElement}),{camera:we,controls:ef,heroFov:ev,HORIZON:tf,applyHorizon:Ec,LOOKAT:of,setCamMode:tv,restoreHero:nf,restoreDefault:ov}=J3,rf=e=>(...t)=>(dt.release(),e(...t));window.LOOKAT=rf(of);window.restoreHero=rf(nf);window.restoreDefault=rf(ov);var{COLLIDE:No,groundY:yt,registerBox:R3,registerLine:Ny,buildGroundGrid:Oy,collideCamera:nv}=Fh({camera:we,grid:Mr.island}),xc=Th({groundY:yt});window.COLLIDE=No;window.groundY=yt;var rn=Nh({camera:we,controls:ef,groundY:yt,locked:()=>Je.pending,canvas:Ee.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{dt.holds()||nv(e)},fov0:ev(innerWidth/innerHeight),touchFirst:Io,onHeroKey:()=>{dt.release(),nf()}});J3.bindFly(rn);var{FLY:Mo,MOVE:U1,fly:rv,walk:av}=rn;await new Promise(e=>setTimeout(e,0));var an=im({scene:Me,camera:we,groundY:yt,still:na,lightTier:be,wind:()=>$t.gust.value});window.LIFE=an;await new Promise(e=>setTimeout(e,0));var sv=[],gc=null,H1=(e,...t)=>{gc?gc[e](...t):sv.push([e,t])},Iy=()=>import("./songbird-FPPDRLP5.js").then(async({createSongbird:e})=>{let t=e({scene:Me,camera:we,groundY:yt,obstacles:No,still:Be.has("capture"),calm:na&&!Be.has("capture"),sunward:Mi,visitor:()=>({seated:dt.state==="seated"&&!dt.place||Ct?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Si.state==="done"}),hour:()=>tr?.dark?1:0});for(let[n,o]of sv)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await Ee.compileAsync(n,we,Me);window.SONGBIRD=gc=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=U1;var dt=m3({camera:we,canvas:Ee.domElement,FLY:Mo,groundY:yt,trunk:()=>No.trunk,moving:()=>rn.KEYS.w||rn.KEYS.a||rn.KEYS.s||rn.KEYS.d||!!(U1.f||U1.r),enabled:()=>Si.state==="done"&&Mo.on&&!Je.pending,lens:(e,t,n)=>{tf.hold=1-e;{let o=window.HOUSE_WALK?.within?.08:No.close?v1:1.5;we.near=o+(n-o)*Math.min(1,e*2.4)}we.fov=Mo.fov0+(t-Mo.fov0)*e,Ec()},onChange:e=>{document.body.classList.toggle("seated",e),dt.place?(dt.place.dim(e),Gy()):qy(e)}});Ue&&(window.OPENING=Si,window.SEAT=dt);var tr=null,L3=null;function qy(e){if(tr)return tr.sit(e);!e||!er||(L3||=import("./hours-Y5LFQTHU.js").then(({createHours:t})=>{let n=[];return Me.traverse(o=>{o.material?.name?.startsWith(ue.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:Ee,scene:Me,camera:we,sky:Do,sea:Oo,sun:ea,oilSun:ht,shadow:Ze,post:lo,seat:dt,groundY:yt,panes:n,home:Me.getObjectByName(ue.nodes.house),house:()=>window.HOUSE_WALK,warpAt:zo.has("warp")?o=>mv(o,pi):null,life:an,phone:be,still:na})}).then(t=>{tr=t,Ue&&(window.HOURS=t),t.sit(!dt.place&&(dt.state==="in"||dt.state==="seated"))}).catch(t=>{L3=null,console.warn("the hours did not load",t)}))}var yc=null,D3=null;function Gy(){let e=dt.place;er&&(D3||=import("./loft-sights-O7M33CRU.js").then(({createLoftSights:t})=>{yc=t({renderer:Ee,scene:Me,camera:we,sea:Oo,post:lo,groundY:yt,still:na,pose:e.pose(innerWidth/innerHeight),hour:()=>tr?.turn??0,sails:()=>((tr?.on?tr.U.uDrift.value:0)+Do.shift.value)*2*Math.PI,swell:Do.grown,plate:Do.panoTex}),Ue&&(window.LOFTDAY=yc)}).catch(t=>{D3=null,console.warn("the loft's sights did not load",t)}))}var C1=null,W1=!1,B1=null,P1=!1;function Vy(){let e=window.HOUSE_WALK?.foot>2.6;e&&!P1&&(P1=!0,import("./loft-seat-FIJAMWIK.js").then(o=>{B1=o.loftSeat({walk:window.HOUSE_WALK,still:na,free:()=>Si.state==="done"&&!Je.pending,taken:()=>!!Ct?.busy||pn().asks}),Ue&&(window.LOFTSEAT=B1)}).catch(()=>{P1=!1}));let t=dt.place||(e?B1:null),n=(t||dt).far(we.position);if(C1)return C1.near(n,t);W1||!(t||n<16&&dt.ready())||(W1=!0,import("./bench-prompt-XFBJIW7L.js").then(({createBenchPrompt:o})=>{C1=o({seat:dt,touch:Io,taken:()=>!!Ct?.busy||!!window.HOUSE_WALK?.walking||pn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{W1=!1}))}var dc=null,Qr=null,ci=[],hi=[],oo=[an.insects.mesh,an.insects.wings],$1,j1=[],vi=null,ac=null,br=Kr({at:38,back:32}),mc=Kr({at:54,back:51}),di=Kr(be?{at:45,back:40}:{at:90,back:80}),_n=be&&or&&!Be.has("fulldetail")?[]:null,Uy=be&&or&&!Be.has("fulldetail"),Jr=!be&&or&&!(Ue&&Be.get("mirrorlod")==="0")?[]:null,sc=Jr?M3({camera:we,knobs:Qe}):null,H3=[.003,.01],iv=Jr?Kr({at:1/0,back:-1/0}):null,zc=be&&!Be.has("fullmeadow"),So=[],Oo=null,er=null,cv=a0(2.45,ns),{WIND:$t,Wind:yi,Grass:Ut,Cloth:ot}=f3({islandTop:cv,clothWorkerUrl:new URL("./cloth-worker.js?v="+Lo,import.meta.url).href,syncCloth:Be.has("syncCloth"),field:be?[96,48]:[160,80]}),{Tree:no,TREE_VOLUME:ic,LEAF_CUTOUT:C3,BARK_DECL:$y,BARK_GIRTH:jy,bleedLeafAtlas:Ky}=o3({wind:()=>yi,collide:No}),Xy=fetch("./crown.bin?v="+Lo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Yy=fetch("./tree-foot.bin?v="+Lo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Zy={value:new qe(.269,.1863,.1262)},W3=null,kn=null,rs=bh(be?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),_c={value:be?.06:.25},oa={value:new He(be?6:5,be?60:38)},wi={value:be?.2:1},lv={value:be?2.04:1e3},kc={value:be?.26:0};qi({near:wi.value,far:_c.value,from:oa.value.x,to:oa.value.y,feet:kc.value});var Tc=Tu[be?"phone":"desk"],fv={value:new He(...Tc.bare)},uv={value:new bt(...Tc.kin)},Qy={value:new He(...Tc.rise)};Nc(Tc.bare);Ue&&(window.NEARGRASS={BARE:fv,KIN:uv,setBare:Nc,near:e=>{wi.value=e,qi({near:e,far:_c.value,from:oa.value.x,to:oa.value.y,feet:kc.value})}});var pc=be?Sh({near:.6,far:.3,from:40,to:90}):null,Zn=be?Kr({at:80,back:65}):null,hc=be?Kr({at:1/0,back:-1/0}):null,li=null,mi=T3(Be.has("capture"));window.CROWN=kn;var Sr={level:{value:.02}};wp(V3,Sr.level);var pi=new et,ht=Mi,Ze={map:{value:null},matrix:{value:new Re},size:{value:new He(2048,2048)},on:{value:0},lite:{value:be&&!Be.has("fulldetail")&&!(Ue&&Be.get("shlite")==="0")?1:0}},dv={value:0},wc={value:1},af={value:be?.35:.25},K1={c:{value:new j},h:{value:new j(1,1,1)}},ts=null,tn={c:{value:new bt(0,0,1,0)},half:{value:new He(0,0)},hc:{value:new bt(0,0,1,0)},hh:{value:new He(0,0)}};function mv(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],c=r*o[0]+s*o[1],p=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/p)),h=(w,v,b)=>{let y=Math.min(1,Math.max(0,(b-w)/(v-w)));return y*y*(3-2*y)},i=a/6.87,d=c/4.63,l=w=>Math.min(1.2,Math.max(-1.2,w)),m=-.16*(1-i*i)*h(.45,1,u)+.045*Math.sin(i*5.1+1.3)*h(.4,.62,u),x=.055*u*(.6+.4*Math.sin(i*2.3+.7))*l(d),g=.04*u*(.6+.4*Math.sin(d*2.9+2.1))*l(i),z=o[0]*x+n[0]*g+.018*Math.sin(e.y*1.7+a*.9)*u,S=o[1]*x+n[1]*g+.018*Math.sin(e.y*1.3+c*1.1)*u;return new j(z,m,S)}var Jy={value:Gr.points.slice(0,-1).map((e,t)=>new bt(...e,...Gr.points[t+1]))},ew=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Bs}
  ${k0}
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
  const float ISLAND_TOP = ${cv.toFixed(2)};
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
`,B3=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,tw=`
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
  #endif`,ow=be?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)))*mix(mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),vec3(1.),smoothstep(58.,86.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_), here_=1.-smoothstep(58.,86.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=turfMass(q,.10), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(mix(vec3(.38,.51,.58),vec3(.94,.97,.97),smoothstep(.22,.46,(cameraPosition.y-1.)/max(off_,1.))),mix(vec3(.96,.98,.97),vec3(1.04,1.06,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); }
  if(here_>0.)vDeep*=mix(vec3(1.),mix(vec3(.46,.76,1.02),vec3(.94,1.10,1.10),turfMass(vEntryRest,.10)),here_); }`,nw="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Xr(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,c=null){let[p,u,h]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=$o()),i.uniforms.uWt=$t.t,t==="blade"&&(i.uniforms.uWindMean=$t.spd,i.uniforms.uGustDir=$t.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&c&&Object.assign(i.uniforms,c),i.uniforms.uMirror=dv,i.uniforms.uLod=wc,i.uniforms.uLodFar=_c,i.uniforms.uLodNear=wi,i.uniforms.uLodFeet=kc,i.uniforms.uLodRamp=oa,i.uniforms.uWidenMax=lv,i.uniforms.uBare=fv,i.uniforms.uKin=uv,i.uniforms.uRise=Qy,i.uniforms.uMirrorKeep=af,i.uniforms.uMirrorScale=Lu,i.uniforms.uStepC=tn.c,i.uniforms.uStepHalf=tn.half,i.uniforms.uHouseC=tn.hc,i.uniforms.uHouseHalf=tn.hh,co&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,co.uniforms),i.vertexShader=cr+Ln+(t==="blade"?Pi:"")+i.vertexShader,i.fragmentShader=cr+Ln+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=Vm+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=cm+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&s&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="cut"&&(i.vertexShader=Qr.CUT_VERT+i.vertexShader,i.fragmentShader=Qr.CUT_FRAG+Qr.CUT_GLSL+i.fragmentShader.replace("#include <map_fragment>","")),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&s&&a?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=K1.c,i.uniforms.uRootH=K1.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=Ut.uLean,i.uniforms.uGrassFlut=Ut.uFlut,i.uniforms.uGrassTex=Ut.uTex,i.uniforms.uGrassMin=Ut.uMin,i.uniforms.uGrassSize=Ut.uSize,i.uniforms.uTrunk=no.uTrunk,i.uniforms.uBranch=no.uBranch,t==="tree"&&(i.uniforms.uGustDir=$t.gust),i.uniforms.uTreeBase=no.uBase,i.uniforms.uTreeH=no.uHeight,i.uniforms.uFlutter=no.uFlutter,i.uniforms.uTreeC=no.uCentre,i.uniforms.uTreeW=no.uWidth,i.uniforms.uLeafScale=rs.uniforms.uLeafScale,i.uniforms.uShMatrix=Ze.matrix,i.uniforms.uShMap=Ze.map,i.uniforms.uShSize=Ze.size,i.uniforms.uShOn=Ze.on,i.uniforms.uShLite=Ze.lite,(t==="blade"||t==="petal"||t==="cut")&&(Object.assign(i.uniforms,xc.uniforms),i.vertexShader=`#define HAS_PART
`+Z0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=ht,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+B3+Ps+i.vertexShader,i.fragmentShader=B3+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Jy,i.uniforms.uRearEntryBounds={value:new bt(Math.min(...Gr.points.map(d=>d[0]))-.6,Math.min(...Gr.points.map(d=>d[1]))-.6,Math.max(...Gr.points.map(d=>d[0]))+.6,Math.max(...Gr.points.map(d=>d[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&co?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="cut"?Qr.CUT_PAINT:""}
        ${t==="petal"?`${rd}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=po+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${tw}
         diffuseColor.rgb*=vDeep;
         ${nw}
         `:""} ${t==="cut"?"":`{
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`}`)),i.vertexShader=ew+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${p}, ${u}, ${h}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${p}, ${u}, ${h});
        #endif
        vec3 wpos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vEntryRest = wpos.xz;
        ${t==="tree"?`vec3 anchor=treeAnchor(${n?"_leaf_pivot":"wpos"});
             ${n?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
             transformed.xyz=moveTrunk(moveBranch(transformed.xyz),anchor);`:`vec4 fld = texture2D(uGrassTex, (wpos.xz - uGrassMin) / uGrassSize);
             vec2 lean = fld.rg;
             float spd = fld.b;





             ${t==="cut"?Qr.cutSway(p,u,h):t==="petal"?`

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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${p},${u},${h});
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
                 ${t==="blade"?ow:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Fc[0].toFixed(1)}, ${Fc[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${u};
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var bi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));on.useWorkers?.(bi);var X1=1,rw=()=>{X1++===0&&on.useWorkers?.(bi);let e=!0;return()=>{e&&--X1===0&&on.useWorkers?.(0),e=!1}},pv=new MessageChannel,hv=[];pv.port1.onmessage=()=>hv.shift()();var Qn=()=>new Promise(e=>{hv.push(e),pv.port2.postMessage(0)}),Y1=0,fi=async e=>{performance.now()-Y1<4||(e&&Gt(e),await Qn(),Y1=performance.now())},We={t0:Wy,tiles:0};if(Ue){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();We[o+"First"]||(We[o+"First"]=a),We[o+"N"]=(We[o+"N"]||0)+1;let c=r.apply(this,s);return c&&c.then?c.then(p=>(We[o+"Last"]=performance.now(),p)):c})};e(on,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var bc=new Bi().setMeshoptDecoder(on),xi=G1?new(await G1).KTX2Loader().setWorkerLimit(bi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ee):null;xi&&(bc.setKTX2Loader(xi),xi.init());var it=Be.get("fish")!=="0"?Gm({scene:Me,time:$t.t,light:e=>To(e,ht,Ze,Pt)}):null;it&&oo.push(it.group);var Ct=null,vc=await K3;K3=null;Gt({type:"stage",stage:"decoding"});We.fetched=performance.now();var aw=Ue&&Be.has("meadowrest")&&!Sc&&!zc,vv=zc&&!Sc?Ly():{url:Dy,abs:Hy},xv=()=>Promise.all([ji({...vv,cache:"background"},()=>{}),aw?ji({url:Cy,abs:j3,cache:"background"},()=>{}):null]);async function P3([e,t],n){We.meadowFetched=performance.now();let o={rest:t,twins:t?0:zc?V0:65536,workerUrl:new URL("./meadow-worker.js?v="+Lo,import.meta.url).href,workers:n},r=Sc?bc:new Bi().register(s=>o.plugin=new J0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(We.meadowDecode=Math.round(o.plugin.ms)),We.meadowParsed=performance.now(),s}finally{o.rest=null}}var cc,os=vc&&xv();os&&os.catch(()=>{});vc&&bc.parse(vc,"./",async e=>{vc=null,We.parsed=performance.now(),!Sc&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Be.has("interior")&&!navigator.connection?.saveData&&(cc=os.then(f=>P3(f,1)),cc.catch(()=>{}),os=null),await Ry,Gt({type:"stage",stage:"building",frac:0}),await Qn();let t=e.scene;e=null,lm(t,Ce,ns);let n=t.getObjectByName(ue.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let f=[];t.traverse(_=>{_.isMesh&&_.userData.lodOf!==void 0&&f.push(_)});for(let _ of f){let M=s.get(_.userData.lodOf)||{};_.userData.error?(M.fine||=[]).push({error:_.userData.error,index:_.geometry.index}):M[_.userData.lodLevel]=_.geometry.index,s.set(_.userData.lodOf,M),_.removeFromParent()}f.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=f=>{let _=f;for(;_.parent;)_=_.parent;return _},c=async f=>{if(!f.isMesh)return;let _=f.geometry.userData&&f.geometry.userData.quant;if(_&&!f.geometry.userData.dequantized){f.geometry.userData.dequantized=!0;let ne=performance.now();for(let[re,te]of Object.entries(_)){let ee=performance.now(),q=re==="POSITION"?"position":re==="TEXCOORD_0"?"uv":re.startsWith("TEXCOORD_")?"uv"+re.slice(9):re.toLowerCase(),N=f.geometry.attributes[q];if(!N)continue;let P=N.isInterleavedBufferAttribute?N.data.array:N.array;if(!(P instanceof Int16Array))continue;let O=N.itemSize,Q=N.count,se=new Float32Array(Q*O),fe=N.isInterleavedBufferAttribute?N.data.stride:O,he=N.isInterleavedBufferAttribute?N.offset:0,X=te.c,ce=te.h.map(le=>le/32767);for(let le=0;le<Q;le+=16384){le&&await fi();let xe=Math.min(Q,le+16384);for(let ve=le,ze=he+le*fe;ve<xe;ve++,ze+=fe)for(let _e=0;_e<O;_e++){let Se=P[ze+_e];se[ve*O+_e]=X[_e]+ce[_e]*(Se<-32767?-32767:Se)}}f.geometry.setAttribute(q,new ye(se,O)),Ue&&(We.dequantDetail=We.dequantDetail||[]).push([f.name,re,+(performance.now()-ee).toFixed(1),N.isInterleavedBufferAttribute?"IL":"BA"])}let $=f.material?.name;if($===ue.materials.houseRoofBoards&&Qm(f.geometry.attributes.position),$===ue.materials.houseRoofBoards&&(C2(f.geometry),H2(f.geometry)),($===ue.materials.houseRoofBoards||$===ue.materials.houseRoofEdgeTrim||$?.startsWith(ue.prefixes.housePlaster))&&D2(f.geometry.attributes.position),$?.startsWith(ue.prefixes.housePlaster)){let re=op(f.geometry);Ue&&re&&(We.posts=re),tp(f.geometry,ye)}let Y=performance.now();f.geometry.boundingBox=null,f.geometry.boundingSphere=null,f.geometry.attributes._tree_id||f.geometry.computeBoundingSphere(),Ue&&(We.dequant=We.dequant||[]).push([f.name,Math.round(performance.now()-ne),"sphere",Math.round(performance.now()-Y)])}if(f.material?.name?.endsWith(ue.substrings.oil)){if(!kn){f.visible=!1;return}f.geometry=f.material.name.includes(ue.substrings.leaf)?kn.leaf:kn.wood;for(let ne=f;ne&&ne!==t;ne=ne.parent)ne.position.set(0,0,0),ne.quaternion.identity(),ne.scale.set(1,1,1),ne.updateMatrix();f.updateWorldMatrix(!0,!1)}if(f.name.includes(ue.substrings.clothes)){let ne=f.geometry.attributes.normal;if(ne&&!(ne.array instanceof Float32Array)){let $=new Float32Array(ne.count*3);for(let Y=0;Y<ne.count;Y++)for(let re=0;re<3;re++)$[Y*3+re]=ne.getComponent(Y,re);f.geometry.setAttribute("normal",new ye($,3))}}if(f.name.includes(ue.substrings.bench)){f.position.set(26.8,f.position.y,-2.3),f.updateWorldMatrix(!0,!1),f.geometry.dispose();let ne=f.matrixWorld.elements,$=f.scale;f.geometry=jm($,be,(Y,re)=>yt(ne[0]*Y/$.x+ne[8]*re/$.z+ne[12],ne[2]*Y/$.x+ne[10]*re/$.z+ne[14])-ne[13])}f.name.includes(ue.substrings.clothes)&&Tp(f,yt),f.material?.name===ue.materials.pier&&(f.geometry.dispose(),f.geometry=_p(be)),f.material?.name===ue.materials.boat&&(f.geometry.dispose(),f.geometry=gp(be));let M=f.material,k=M&&(M.emissiveMap||M.map)||null;k&&(k.colorSpace=mn,f.userData.uniformPlaster=!!M?.name?.startsWith(ue.prefixes.housePlaster),M?.name?.startsWith(ue.prefixes.housePart)&&(k.anisotropy=Math.min(8,Ee.capabilities.getMaxAnisotropy()))),zo.has("warp")&&M?.name?.startsWith(ue.prefixes.housePart)&&(f.userData.houseWarp=!0,f.updateWorldMatrix(!0,!1),f.geometry.boundingBox||f.geometry.computeBoundingBox(),pi.union(f.geometry.boundingBox.clone().applyMatrix4(f.matrixWorld))),f.geometry.attributes.color_1&&(f.geometry.setAttribute("color",f.geometry.attributes.color_1),f.geometry.deleteAttribute("color_1"));let T=!!f.geometry.attributes.color,D=!!M?.name?.includes(ue.substrings.bark),W=!!M?.name?.includes(ue.substrings.leaf),H=!!M?.name?.endsWith(ue.substrings.oil)&&(D||W);H&&W&&(k=fm());let C=Object.keys(ue.pictures).find(ne=>k?.name===ue.pictures[ne]);C&&(k=dm(C),k.anisotropy=Math.min(8,Ee.capabilities.getMaxAnisotropy()));let L=W,A=!L&&M&&M.name&&M.name.includes(ue.substrings.petal);if(f.name===ue.nodes.water){er=Zh({renderer:Ee,camera:we,scene:Me,memoryTier:be,time:$t.t,shadow:Ze,boatWaterline:V3,sun:ht,dev:Ue&&Be.get("wdev")?Be.get("wdev").split(","):[],ground:co,mirror:{MIRROR:dv,MIRROR_KEEP:af,LOD:wc,knobs:Qe,applyBladeLod:Oc,skip:So,leaf:rs,holdFrame:()=>(Z1&1)===1,lods:Zn||sc}}),Oo=er.mesh,an.setRipples(er.ripples),f.visible=!1,f.userData.replaced=!0;return}let R=new St({map:k,vertexColors:L||D?T:T&&!k,side:Ke,fog:!0});R.name=M?.name||"",M?.name===ue.materials.pier&&kp(R,Sr.level),M?.userData.tint&&R.color.setRGB(...M.userData.tint);let B=M?.name===ue.materials.housePaintRetint||M?.name===ue.materials.houseRearDoor;if((B||M?.name?.startsWith(ue.prefixes.houseWindow)&&f.geometry.attributes.position.count===4)&&(f.geometry.boundingBox||f.geometry.computeBoundingBox(),Ld(f.geometry.boundingBox,B)),(M?.name===ue.materials.boat||M?.name===ue.materials.rope)&&Sp(R,f,M.name===ue.materials.rope),M?.name===ue.materials.rope&&So.push(f),!k&&!T&&M&&R.color.copy(M.emissive&&M.emissive.getHex()?M.emissive:M.color),(A||L)&&(f.renderOrder=1),L&&(f.userData.treeCards=!0),D&&(f.userData.treeBark=!0),L&&(R.alphaTest=.5,R.transparent=!1,k||console.warn("tree cards: no atlas texture in the GLB")),M?.name?.startsWith(ue.prefixes.houseWindow)){f.geometry.boundingBox||f.geometry.computeBoundingBox();let ne=Kc(f.geometry.boundingBox);f.geometry.attributes.position.count>4&&(R.polygonOffset=!0,R.polygonOffsetFactor=1,R.polygonOffsetUnits=0,f.renderOrder=.5),R.onBeforeCompile=$=>{$.uniforms.uWindowSky=Z3,$.uniforms.uSkyShift=Do.shift,$.uniforms.uSkyNear=Do.near,$.uniforms.uVisibleSun=Mi,$.uniforms.uVisibleSunOn=J1;let Y=H0.materials[M.name]||{reflection:1,blur:1};$.uniforms.uGlazing={value:new He(Y.reflection,Y.blur)},$.uniforms.uRoomPaint=Mc,$.uniforms.uWoodTile=xo,$.uniforms.uDrape={value:ne},$.uniforms.uAjar={value:o0(f.geometry.boundingBox)?1:0},$.uniforms.uRoomSettings={value:new He(Y.interior||0,Y.roomVariation||0)},$.uniforms.uBlindOpening={value:Y.blindOpening||0},$.uniforms.uFrontDaylight={value:Y.frontDaylight||0},$.uniforms.uRoomSun=ht,$.uniforms.uFrontGlazing={value:Y.frontGlazing||0},$.uniforms.uSideCurtains={value:Y.sideCurtains||0},$.uniforms.uGlazingLift={value:Y.lift||0},$.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),$.fragmentShader=Zf+Qf+Jf+Rd+hn+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
`+Ad+`uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uAjar,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+$.fragmentShader.replace("#include <opaque_fragment>",`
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
            if(uAjar>.5) roomC=max(openRoom(vec2(xr,yUp),vec3(dot(dir,acrossW),dir.y,dot(eye,n)),length(vec2(dFdx(q.x),dFdy(q.x)))*1.02,length(cameraPosition-vGlassWorld))-vec3(.05,.035,.015),0.)/1.9;
            ${zd}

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
            {
              vec2 g_=vec2(q.x*.85,q.y*1.15); float level_=max(step(q.y,.056),step(.937,q.y)); level_=max(level_,step(abs(q.y-.507),.03)); outgoingLight=mix(woodPaint(vec3(.150,.092,.048),mix(g_.yx,g_,level_),floor(wid*7.)+level_,0.,length(vec2(dFdx(g_.x),dFdy(g_.y))))*(.62+.62*max(0.,facing)),outgoingLight,px*py); }
            outgoingLight=mix(outgoingLight,glassC,mix(px*py,smoothstep(.060,.074,q.x)*(1.-smoothstep(.928,.946,q.x))*smoothstep(.039,.056,q.y)*(1.-smoothstep(.937,.955,q.y)),uAjar)); }`:""}
          #include <opaque_fragment>`)},R.customProgramCacheKey=()=>"painted-window-glass-v368d",Aa(R)}f.userData.uniformPlaster&&R2(R,Ce,$l,ht,Ze,po,Pt);let F=!!M?.name?.startsWith(ue.prefixes.houseChimney),G=!!M?.name?.startsWith(ue.prefixes.houseFlashing);F&&(f.geometry.dispose(),f.geometry=pu(be)),(F||G)&&r2(R,Ce,ht,Ze,po,Pt,G);let U=f.name.includes(ue.substrings.bench);U&&Xm(R,ht,Ze,po,Pt);let K=!!M?.name?.startsWith(ue.prefixes.houseGarden);if(K&&M0(R,ht,Ze,po,Pt,null,M.name===ue.materials.doorStep),M?.name?.startsWith(ue.materials.houseSillFlowers)&&(f.visible=!1,f.userData.replaced=!0),f.material=R,f.userData.basic=R,f.userData.oilTree=H,f.userData.keepPainted=K||U||F||G||f.userData.uniformPlaster||T&&!k||A||!H&&(D||W),ci.push(f),p2(f.name,M?.name)){if(f.castShadow=!(be&&(D||f.name.includes(ue.substrings.clothes))),f.receiveShadow=!0,be&&(D||f.name.includes(ue.substrings.clothes))&&So.push(f),be&&D&&(f.userData.lightenRatio=.1,f.userData.lightenError=.06),be&&f.name.includes(ue.substrings.clothes)&&(f.userData.lightenRatio=.3),f.name.includes(ue.substrings.house)?(R3(f,No.pad,"house"),dt.addOccluder(f)):f.name.includes(ue.substrings.bench)&&R3(f,No.pad),f.name.includes(ue.substrings.bench)){let ne=new j(1,0,0).transformDirection(f.matrixWorld),$=new j(0,0,1).transformDirection(f.matrixWorld),Y=f.geometry.boundingBox.getCenter(new j).applyMatrix4(f.matrixWorld),re=f.geometry.attributes.position,te=new j,ee=-1e9;for(let N=0;N<re.count;N++)ee=Math.max(ee,te.fromBufferAttribute(re,N).applyMatrix4(f.matrixWorld).y);let q=new Map;for(let N=0;N<re.count;N++){if(te.fromBufferAttribute(re,N).applyMatrix4(f.matrixWorld),te.y<ee-.12)continue;let P=te.clone().sub(Y).dot(ne),O=Math.round(P/.05),Q=q.get(O);(!Q||te.y>Q.y)&&q.set(O,{a:O*.05,y:te.y,f:te.clone().sub(Y).dot($)})}H1("setPerch",{c:Y,along:ne,front:$,bins:[...q.values()].sort((N,P)=>N.a-P.a)})}else f.name.includes(ue.substrings.clothes)&&Ny(f,Bh);f.name.includes(ue.substrings.bench)&&dt.addBench(f)}else f.receiveShadow=!0;if(H&&W&&(f.receiveShadow=!0),f.name===ue.nodes.meadow||f.parent?.name===ue.nodes.meadow){let ne=a(f).getObjectByName(ue.nodes.meadowTable);if(!(ne&&(ne.geometry||ne.children[0]?.geometry))){console.warn("meadow repack: no WEB_meadow_table");return}return oh({o:f,mat:R,name:M?.name,table:ne,meshes:ci,homeInverse:o,groundY:yt,ground:co,footprint:it?.footprint,half:zc,maxWidth:lv.value,knobs:Qe,rootQuant:K1,windify:Xr,breathe:fi,expanded:()=>{We.meadow=performance.now()}})}if(f.name===ue.nodes.meadowTable||f.parent?.name===ue.nodes.meadowTable){f.visible=!1;return}if(A){f.updateWorldMatrix(!0,!1);let ne=new j;f.matrixWorld.decompose(new j,new Kt,ne);let $=await nd(f,fi,Mr.island?yt:null);if($){if(R.map=null,R.transparent=!1,Xr(R,"petal",!0,ne.toArray(),!1,!0),pc){let re=f.geometry.attributes._flower_root;pc.attach(f,te=>{let ee=Math.sin(re.getX(te)*12.9898+re.getZ(te)*78.233)*43758.5453;return ee-Math.floor(ee)})}f.castShadow=!1;let Y=td(f,$,!!pc);Y&&(hi.push(Y),ci.push(...Y.meshes)),be&&So.push(f,...Y?.meshes||[])}else R.alphaTest=.5,R.forceSinglePass=!0}else if(f.parent&&f.parent.name===ue.nodes.island&&k&&!A){if(co){let ne=ku(f,o,Mr.island,Sr.level.value);To(ne.material,ht,Ze,Pt,{leafy:!0,low:!0}),Me.add(ne),oo.push(ne)}it&&it.sampleGround(f),No.grid||setTimeout(()=>{No.grid||Oy(f)},1500)}else if(f.name===ue.nodes.tree||D){no.init(kn.box),No.trunk={x:Zt[0]+.2,z:Zt[2]+.03,r:Ph,top:no.base+.55*no.height};let ne=sl(f.geometry);Xr(R,"tree",!1,[1,1,1],!1,!1,!1,ne);let $=new is({depthPacking:as,side:Ke});Xr($,"tree",!1,[1,1,1],!1,!1,!1,ne),$.customProgramCacheKey=()=>"wood-depth-v755";{let Y=R.onBeforeCompile;R.onBeforeCompile=re=>{Y(re),re.uniforms.uBarkFlat=Zy,re.vertexShader=$y+re.vertexShader.replace("#include <project_vertex>",jy+"#include <project_vertex>"),re.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+re.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}f.customDepthMaterial=$}else if(L){let ne=sl(f.geometry);Xr(R,"tree",Es(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne),H&&W&&Ky(k);let $=R.onBeforeCompile;if(R.onBeforeCompile=Y=>{if($&&$(Y),H){Y.uniforms.uOilSun=ht,Y.uniforms.uOilLive=Pt,Y.uniforms.uCanopyC=ic.centers,Y.uniforms.uCanopyR=ic.radii,Y.uniforms.uCanopyRight=ic.right,Y.uniforms.uCanopyDepth=ic.depth;let re=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,te=be?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ee=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+re+Ps),q=Es(f.geometry,"_leaf_seed");Y.vertexShader=ee+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
`+hm+Y.vertexShader.replace("1.06 * uLeafScale *",()=>`1.06 * uLeafScale * leafUnder(_leaf_pivot, ${q?"_leaf_seed":".5"}) *`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Es(f.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${q?"_leaf_seed":"0.5"};
             { float both=treeRow(4).w, step_=floor((both+2.)*.25); vClump=both-4.*step_; vSkyward=step_/127.5-1.; }
             vCrest = treeGust(_leaf_pivot,0.);
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2||through.y>-.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),Y.fragmentShader=po+(te&&te+`varying float vShade;
`||re)+mm+vm+`const float NEAR_LEVEL=${(be?nl.phone:nl.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vSkyward, vCrest;
            `+Y.fragmentShader.replace("#include <map_fragment>",C3).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${te?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${te?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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
                if(through.y>-.2) col=crownUnder(col,value,through.y,${te?"vCanopy.y":"crownThin(vOilPosition,through)"},shell,vClump,vSkyward,paint.r,r1,r2);
                col*=1.+nearLeaf*(.17*(r2-.5)+.24*(paint.g-.5));

                col=mix(col,mix(vec3(.030,.052,.010),vec3(.345,.372,.044),smoothstep(.25,.85,value))*(.80+.36*r2),under*smoothstep(.10,.50,value)*.45);

                float skin=${te?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${te?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}Y.fragmentShader=Y.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},H){let Y=new is({depthPacking:as,map:k,alphaTest:.5,side:Ke});Xr(Y,"tree",Es(f.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,ne);let re=Y.onBeforeCompile;Y.onBeforeCompile=te=>{re(te),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",C3)},Y.customProgramCacheKey=()=>"leaf-depth-v223-"+f.name,f.customDepthMaterial=Y}R.customProgramCacheKey=()=>"treecards-"+f.name,console.log(`tree cards: ${f.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${no.height.toFixed(1)} m x ${no.uWidth.value.toFixed(1)} m`)}else f.name.includes(ue.substrings.clothes)&&(f.userData.shadowDynamic=!0,hd(R),ot.pending=f);let Z=T&&!k&&!K&&!(M?.name||"").startsWith(ue.prefixes.housePart)||A,J=f.userData.uniformPlaster||F||G||U||K||L||Z;J||To(R,ht,Ze,Pt,{wind:f.name===ue.nodes.tree||D,turf:f.parent?.name===ue.nodes.island,glass:!!M?.name?.startsWith(ue.prefixes.houseWindow),roof:M?.name===ue.materials.roofPaint1||M?.name===ue.materials.roofPaint2,bark:D,soft:f.name.includes(ue.substrings.clothes),stiff:be&&f.name.includes(ue.substrings.clothes),skim:M?.name===ue.materials.boat||M?.name===ue.materials.pier,returns:M?.name===ue.materials.houseEavesFront,trim:M?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new j(...$l.center),ground:f.parent?.name===ue.nodes.island?co:null,bank:{level:Sr.level,time:$t.t},sward:be,breeze:$t}),f.userData.keepPainted=!0,f.userData.shadowRole={material:M?.name,cast:f.castShadow,receive:f.receiveShadow,response:L?"translucent canopy":Z?"meadow":J?"authored sun/fill":"shared sun/fill"};let oe=f.geometry.userData.lod&&s.get(f.geometry.userData.lod.id),ae=f.userData.uniformPlaster?"walls":M?.name===ue.materials.roofPaint1?"roof":null;if(ae){r[ae]=f;let ne=f.geometry.attributes.position;for(let $ of new Set([f.geometry.index,oe?.near,oe?.far]))$?.array&&Nu($.array,Y=>ne.getZ(Y)+3.52)}Fu(r.roof,r.walls),M?.name===ue.materials.ground&&R.side===Ke&&(R.side=uf,R.shadowSide=Ke,Ou(f,R,Ce)),oe&&Zn?oe.near?f.userData.lodPending={near:oe.near,far:oe.far||null,fine:oe.fine}:oe.far&&(f.userData.lod={near:f.geometry.index,far:oe.far,on:"near"},Zn.add(f)):_n&&!oe&&!Z&&!L&&!A&&f.geometry.index&&f.geometry.index.count>=T1*3&&_n.push(f),Jr&&!Z&&!L&&!A&&f.geometry.index&&f.geometry.index.count>=T1*3&&Jr.push(f)},p=await Xy;p&&await on.ready,kn=p&&_m(zm(on,p),{keep:be?rs.keep:1,phone:be});let u=[];t.traverse(f=>{f.isMesh&&u.push(f)});let h=[],i=performance.now();for(let f=0;f<u.length;f++){let _=u[f];performance.now()-i>4&&(Gt({type:"stage",stage:"building",frac:f/u.length}),await Qn(),i=performance.now()),Y1=performance.now();let M=performance.now();await c(_),Ue&&h.push([_.name,Math.round(performance.now()-M)])}Ue&&(We.visits=h.sort((f,_)=>_[1]-f[1]).slice(0,8)),We.visited=performance.now(),Me.add(t),oo.push(t),Je.doors=(()=>{let f=t.getObjectByName(ue.nodes.house);return f?Uo.map(_=>f.localToWorld(new j(..._.at))):[]})(),n&&(Je.view=p3(n,lt)),Je.door=Je.doors[0]||null;{let f=t.getObjectByName(ue.nodes.house);if(f){f.updateWorldMatrix(!0,!1);let _=f.matrixWorld.clone().invert(),M=new j;an.setKeepOut((k,T)=>(M.set(k,f.matrixWorld.elements[13],T).applyMatrix4(_),M.x>-5.3&&M.x<8.32&&M.z>-8.18&&M.z<1.16))}}kh(Je,{phone:Uy,still:Be.has("capture"),off:Be.has("nohouse"),plain:bc,ktx2Code:q1,decodeWorkers:rw,letGo:()=>rn.releaseMovement(),withTextures:async()=>new Bi().setMeshoptDecoder(on).setKTX2Loader(new(await q1()).KTX2Loader().setWorkerLimit(bi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ee)),room:()=>({yieldTask:Qn,THREE:Ce,scene:Me,still:Vt,levelsWorker:Be.has("nolevels")?null:new URL("./simplify-worker.js?v="+Lo,import.meta.url).href,root:t,collide:No,memoryTier:be,lookat:of,pose:Be.get("interior"),renderer:Ee,camera:we,fly:Mo,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:pi,names:ue}})}),(Be.has("interior")||Ue&&Be.has("scroll"))&&Je.load();let d=()=>{--X1===0&&on.useWorkers?.(0),xi&&xi.dispose()},l=async()=>{let f=M=>Gt({type:"stage",stage:"warming",frac:M}),_;for(let M=0;M<2;M++)try{f(.035),_=await(cc||(os||xv()).then(k=>P3(k,bi)));break}catch(k){console.warn("meadow load",k),await Promise.allSettled([Ki(vv.abs),Ki(j3)])}finally{cc=os=null}if(d(),!_){_h("The meadow could not load.");return}{f(.09);let M=_.scene;_=null,M.userData.terrainProfile!==ns.version&&console.warn("meadow: terrain profile "+M.userData.terrainProfile+" vs the core's "+ns.version);let k=[];M.traverse(T=>{T.isMesh&&k.push(T)});for(let T of k)await fi(),await c(T);if(f(.19),it&&it.clearMeadow(M,Du),ya(M,new Set),Hn.length&&!Be.has("capture")){M.updateMatrixWorld(!0);let T=Hn[0].mesh,D=Hu().filter(W=>W!==T.material).map(W=>qu(T,W));await Ui(Ce,Ee,Me,M,D,"meadow",null,W=>f(.19+.19*W)).catch(W=>console.warn("meadow staging",W)),Zu(M)}Me.add(M),oo.push(M),We.meadowReady=performance.now(),ed().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let f=null,_=null;if(t.traverse(k=>{k.isMesh&&k.userData.treeBark&&(f=k),k.isMesh&&k.userData.treeCards&&(_=k)}),_&&kn){let k=xm(_.geometry,"_leaf_seed");rs.attach(_,T=>k.getX(T),!0)}f&&kn&&(f.userData.lod={near:f.geometry.index,far:kn.far,on:"near"},br.add(f),D1(f,kn.far));let M=f&&await Yy;if(M&&(await on.ready,W3=bm(f,wm(on,M),be)),f&&!f.castShadow){let k=Sd(f.geometry.attributes.position,[31.38,ym+.5,-3.01],10.5);k&&(Me.add(k),So.push(k))}}We.twigs=performance.now(),await Qn();let m=su(t,ue);if(m){if(zo.has("warp"))for(let f of m.spots)f.add(mv(f,pi));H1("setRoof",m.spots,m.yaw)}t.traverse(f=>{f.isMesh&&f.material?.name===ue.materials.chimneyFlue&&f.material.color.setHex(1971729)});{let f=t.getObjectByName(ue.nodes.house),_=null;if(t.traverse(M=>{M.isMesh&&M.material?.name===ue.materials.doorStep&&(_=M)}),f){f.updateWorldMatrix(!0,!1);let M,k,T=[];f.traverse(K=>{K.material?.name?.startsWith(ue.prefixes.houseWindow)&&K.geometry.attributes.position.count===4&&T.push(K),K.material?.name===ue.materials.houseRearDoor&&(M=K),K.material?.name===ue.materials.housePaintRetint&&(k=K)}),ih(t,ue,f);let D=dd(),W=ac=md(),H=new fa().setFromMatrix4(f.matrixWorld).invert();for(let K of[D,W])M0(K.material,ht,Ze,po,Pt,null,K===W),K.userData.houseWarp=!0,K.castShadow=!0,K.userData.keepPainted=!0,f.add(K),br.add(K);D.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,D.geometry.boundingSphere.radius+=.09,D.customDepthMaterial=new is({depthPacking:as,side:Ke});for(let K of[D.material,D.customDepthMaterial])o2(K,Ut,$t.t,H);let C=K=>To(K,ht,Ze,Pt);W2(Ce,C,f,T,!0);{let K=f.getObjectByName("window_beads");K&&Us(K.geometry)}[k,M].forEach((K,Z)=>{if(K)for(let J of V2(K,Uo[Z],C,f))hc?.add(J)});let{w:L,d:A}=Dn,R=f.localToWorld(new j(Dn.x,0,Dn.z)),B=new j(1,0,0).transformDirection(f.matrixWorld),F=new j(0,0,1).transformDirection(f.matrixWorld),G=new He(B.x,B.z).normalize();tn.c.value.set(R.x,R.z,G.x,G.y),tn.half.value.set(L/2+.06,A/2+.06),co&&(co.uniforms.uStoneFrame.value.copy(tn.c.value),co.uniforms.uStoneHalf.value.set(L/2,A/2));let U=f.localToWorld(new j((lt.x[0]+lt.x[1])/2,0,(lt.z[0]+lt.z[1])/2));tn.hc.value.set(U.x,U.z,G.x,G.y),tn.hh.value.set((lt.x[1]-lt.x[0])/2-.42,(lt.z[1]-lt.z[0])/2-.42),co&&(co.uniforms.uHomeFrame.value.copy(tn.hc.value),co.uniforms.uHomeHalf.value.copy(tn.hh.value)),_&&ep({planks:_,house:f,slab:{w:L,d:A,at:R,x:B,z:F},light:K=>M0(K,ht,Ze,po,Pt),rear:Uo.find(K=>K.tint&&K.frame===ue.materials.doorStep)})}}Ue&&console.info("shadow audit "+JSON.stringify(ci.map(f=>({name:f.name,...f.userData.shadowRole,movingDepth:!!f.customDepthMaterial}))));{let f=t.getObjectByName(ue.nodes.island),_=new et().setFromObject(f||t);Ut.init(_)}if(window.S=Me,window.RENDERER=Ee,window.CAM=we,window.CTRL=ef,window.PHYS={Wind:yi,Grass:Ut,Tree:no,Cloth:ot,Part:xc},bv(!0),We.halve0=performance.now(),be){let f=[];Ic(Me,_=>f.push(_),ta);for(let _ of f)$i(_,1024)&&await fi()}We.halve=performance.now();let x=_n&&_n.length?z3(Me,_n):[],g=Jr&&Jr.length?rc(Jr):null,z=f=>!!f.material?.name?.includes(ue.substrings.bark),S=f=>!!f.userData.sashRanges||(f.name===ue.nodes.island||f.parent?.name===ue.nodes.island)&&!f.userData.lod?.far||!!f.geometry.attributes._leaf_pivot||!!f.geometry.attributes._root3q||f===ot.mesh||f===ot.pending;if(Zn&&or&&!Be.has("fulldetail")){li=R1(ii(Me,1500,S));for(let{o:f}of li)(z(f)||f.name===ue.nodes.island||f.parent?.name===ue.nodes.island)&&(f.userData.keepThin=0)}let w=f=>!(f.userData.sashRanges||f.userData.lod||f.userData.within||$r(f,ue)>.25||f.name.includes(ue.substrings.bench)||["_leaf_pivot","_root3q","_flower_root"].some(_=>f.geometry.attributes[_])||f===ot.mesh||f===ot.pending),v=sc?rc(ii(Me,k1,f=>!w(f))):null;$1=Bu(ci,ue),j1=[...$1,...hi.flatMap(f=>f.meshes).map(f=>({mesh:f,drift:.95}))],ac&&(ac.geometry.computeBoundingBox(),j1.push({mesh:ac,drift:.35}));{let f=t.getObjectByName(ue.nodes.house);f&&(f.updateWorldMatrix(!0,!1),vi=ps(f.matrixWorld))}Me.traverse(f=>{let _=$r(f,ue);_&&Vt.add(f,_)});let b=ya(Me,new Set([(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry,...x.map(f=>f.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),We.release=performance.now(),zo.has("warp")){let f=pi,_={uHB0:{value:f.min.clone()},uHB1:{value:f.max.clone()}},M=T=>{Object.assign(T.uniforms,_);let D=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${D?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},k=T=>{if(T.userData.warped)return;T.userData.warped=!0;let D=T.onBeforeCompile,W=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(H,C)=>{D&&D(H,C),M(H)},T.customProgramCacheKey=()=>W()+"-warp",T.needsUpdate=!0};Me.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let D of Array.isArray(T.material)?T.material:[T.material])k(D);T.castShadow&&(T.customDepthMaterial?k(T.customDepthMaterial):(T.customDepthMaterial=new is({depthPacking:as}),k(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let y=W3;y&&(Me.add(y),oo.push(y),Vt.add(y,1),br.add(y));let E=null;if(co&&zo.has("grass")){let f=v2(yt,Ut,o,it?.footprint,Mr.island);To(f.material,ht,Ze,Pt,{leafy:!0}),Me.add(f),oo.push(f),Vt.add(f,$r(f,ue));{let k=w2(yt,Ut,(T,D,W)=>ga(T,D,o,it?.footprint)<W,be);To(k.material,ht,Ze,Pt,{turf:!0}),Me.add(k),oo.push(k),Vt.add(k,.2),So.push(k)}if(Be.get("turf")!=="0"){let k=co.uniforms.uGroundBox.value;ts=Dh(be?"phone":"desk",{...co.uniforms,...xc.uniforms,uGardenBrush:$o(),uTurfSun:ht,uWt:$t.t,uWindMean:$t.spd,uGustDir:$t.gust,uGrassLean:Ut.uLean,uGrassFlut:Ut.uFlut,uGrassTex:Ut.uTex,uGrassMin:Ut.uMin,uGrassSize:Ut.uSize,uShMatrix:Ze.matrix,uShMap:Ze.map,uShSize:Ze.size,uShOn:Ze.on,uShLite:Ze.lite},Lh(k,yt,(T,D)=>ga(T,D,o,it?.footprint)),k),Me.add(ts.group),oo.push(ts.group),Ue&&(window.TURF=ts)}let _=o&&b2(yt,Ut,o,be,!0,Uf.map(k=>k.foot));if(_&&(To(_.material,ht,Ze,Pt,{turf:!0}),Me.add(_),oo.push(_),di.add(_),Vt.add(_,$r(_,ue))),o&&(E=import("./door-corner-PLSQ7CMK.js").catch(k=>(console.warn("the flowers by the door did not load",k),null))),y){E2(y,yt);let k=M2(y,yt,Ut,be);To(k.material,ht,Ze,Pt,{turf:!0}),Me.add(k),oo.push(k),di.add(k),Vt.add(k,$r(k,ue)),be&&So.push(k)}let M=it&&k2((k,T)=>it?.ground(k,T)??yt(k,T),Ut,be);M&&(To(M.material,ht,Ze,Pt,{turf:!0}),Me.add(M),oo.push(M),di.add(M),Vt.add(M,$r(M,ue)),be&&So.push(M));{let k=Q2(yt,Sr.level.value,(T,D,W)=>ga(T,D,o,it?.footprint)<W,be,it?.SEAT);To(k.material,ht,Ze,Pt),Me.add(k),oo.push(k),Vt.add(k,.05),be&&So.push(k)}{let k=rm(yt,{level:Sr.level,time:$t.t},be);To(k.material,ht,Ze,Pt,{leafy:!0}),Me.add(k),oo.push(k),k.userData.lod={near:k.geometry.index,far:new ye(new k.geometry.index.array.constructor(0),1),on:"near"},mc.add(k),So.push(k);let T=am(yt,{level:Sr.level},be);T.userData.lod={near:T.geometry.index,far:k.userData.lod.far,on:"near"},Me.add(T),oo.push(T),mc.add(T),So.push(T)}}(async()=>{Gt({type:"stage",stage:"warming"});let f=Promise.resolve(null);it&&(f=it.build().catch(A=>(console.error("station failed",A),null)));try{await l()}catch(A){console.error("meadow",A),Xn("The meadow could not load.");return}if(Qr=await E){dc=Qr.doorCorner(o,yt,be);let[A]=dc.meshes;Xr(A.material,"cut"),Me.add(A),oo.push(A),Ue&&(window.CORNER=dc)}let _=await f;it&&_&&(br.add(it.picnic),br.add(it.seat)),await Qn(),br.update(we),di.update(we),mc.update(we);let M=(Zn&&!Be.has("fulldetail")?Lp(Me):[]).filter(A=>Jl(A,we.position,.5*Ee.domElement.height*Math.abs(we.projectionMatrix.elements[5]))),k=$u(Ce,Me,we,{hides:vi?.from(we.position)?(A,R)=>!R.userData.houseWarp&&vi.hides(A):null,boxes:A=>Vt.boxesNow(A)});try{await lo.prepare(Me,we,k.now,ju(Ee,Me,ea.light))}catch(A){console.warn("compileAsync",A)}We.compiled=performance.now();let T=[];if(Ic(Me,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&T.push(A)}),await Vu(Ee,T,A=>Gt({type:"stage",stage:"warming",frac:.415+.15*A})),We.uploaded=performance.now(),We.programs=await Xu(Ee,Qn),We.bindings=performance.now(),!Be.has("capture")){let A=u.filter(R=>R.visible&&!R.isSkinnedMesh&&!R.geometry.userData.dynamic&&!Array.isArray(R.material)&&R.geometry.attributes.position?.count>=16e3);if(A.length){let R=B=>Gt({type:"stage",stage:"warming",frac:.565+.185*B});await Ui(Ce,Ee,Me,new Vo,A,"island",null,R).catch(B=>console.warn("island staging",B))}}We.staged=performance.now(),Gt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let D=performance.now();sf(),We.warm=[Math.round(performance.now()-D)],Gt({type:"stage",stage:"warming",frac:.94});let W=Uu(Ee.getContext());if(ot.pending){let A=ot.pending;await ot.prepare(A,Qn),ot.pending=null;let R=bd(F=>To(F,ht,Ze,Pt));if(await lo.prepare(Me,we,[R]),Me.add(R),oo.push(R),br.add(R),be&&(R.castShadow=!1,So.push(R)),!A.castShadow){let F=Md(ot);F&&(Me.add(F),So.push(F))}let B=A.userData.lodPending;if(B&&Zn){A.userData.lodPending=null;for(let G of["near","far"])B[G]&&(B[G]=ot.line.thin(B[G]));let F=Be.has("fulldetail")?null:B.fine?.map(({error:G,index:U})=>({error:G,index:ot.line.thin(U)}));A.userData.lod={near:B.near,far:B.far,on:"near",...F&&{fine:F}},A.geometry.setIndex(B.near),Zn.add(A),F&&hc?.add(A)}}await W,Gt({type:"stage",stage:"warming",frac:1}),await Qn(),We.warmed=performance.now(),qc(Me,Ee,ta),setTimeout(()=>qc(Me,Ee,ta),15e3),We.ready=performance.now(),setTimeout(()=>Ku(Ee,k.later,A=>lo.prepareOne(A,Me,we)).then(A=>{We.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>M.length&&Ui(Ce,Ee,Me,new Vo,M,"far off")).then(()=>Nd(Ee,Io?512:1024)).then(()=>Id(Ee,Io?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{We.tiles=performance.now()}),250),!Be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!Be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),it&&it.layout&&H1("setCamp",it.SEAT,it.layout),Iy(),it&&_&&import("./host-KPG44D5Y.js").then(({createSeat:A})=>{Ct=A({renderer:Ee,camera:we,scene:Me,station:it,sea:Oo,pano:Do.panoTex,warm:R=>lo.prepare(Me,we,R),lens:(R,B,F)=>{tf.hold=1-R,we.near=1.5+(F-1.5)*R,we.fov=Mo.fov0+(B-Mo.fov0)*R,Ec()},onChange:R=>{an.setQuiet(R),R?rn.releaseMovement():rn.syncFromCamera()}}),Ue&&(window.FISHSEAT=Ct),Ct&&Be.get("fish")==="seat"&&Ct.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),it&&Ue&&(window.STATION=it);let H=(A,R)=>Math.round(We[R]-We[A]);console.info(`load: fetch ${H("t0","fetched")} ms, parse ${H("fetched","parsed")} ms, build ${H("parsed","visited")} ms, finish ${H("visited","ready")} ms (warm-up included)`),window.T_LOAD=We;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),Gt({type:"ready"}),yv.ready(),Si.ready(),Ue&&Be.get("off")){let A=new Set(Be.get("off").split(","));if(A.has("post")&&wv(!1),A.has("mirror")&&(Qe.noMirror=!0),A.has("shadow")&&(Ee.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:R}of Hn)R.visible=!1;A.has("tree")&&Me.traverse(R=>{R.isMesh&&R.geometry.attributes._tree_id&&(R.visible=!1)}),A.has("water")&&Oo&&(Oo.visible=!1),console.info("off: "+[...A].join(", "))}if(import("./fish-body-2AP3G5ZX.js").then(({fishGeometry:A})=>an.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),g){for(let A of g)Vt.has(A.o)&&(A.corners=A.positions.slice());We.lightenPending=!0,k3(g,{workerUrl:new URL("./simplify-worker.js?v="+Lo,import.meta.url).href,ratio:0,later:mi.add,fine:{errors:H3,moving:[ot.mesh,ot.pending]}}).then(A=>{We.mirrorFar=A;for(let R of g)R.o.userData.lod&&(sc.add(R.o,H3.at(-1)),mi.add(()=>iv.add(R.o))),R.corners&&(Vt.levelsOf(R.o,R.corners),R.corners=null);console.info("mirror levels (desktop): "+A.map(R=>`${R[0]} ${R[1]} -> ${R[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).then(()=>{let A=rc(ii(Me,k1,R=>!w(R)||v.some(B=>B.o===R)).filter(R=>R.geometry.attributes.position.array));return L1([...v,...A].map(R=>({...R,attributes:[]})),{errors:S3,workerUrl:new URL("./simplify-worker.js?v="+Lo,import.meta.url).href,each:R=>{Vt.has(R.o)&&Vt.levelsOf(R.o,R.positions),R.o.userData.lod.fine&&sc.add(R.o)}})}).then(A=>{We.lake=A,console.info("the lake's levels (desktop): "+A.map(R=>R.join(" ")).join("; ")+` in ${A.ms} ms`)},A=>console.warn("no levels for the lake; it keeps every triangle",A)).finally(()=>{We.lightenPending=!1})}let L=()=>{if(!li)return;let A=ii(Me,1500,R=>S(R)||li.some(B=>B.o===R)).filter(R=>R.geometry.attributes.position.array);L1([...li,...R1(A)],{workerUrl:new URL("./simplify-worker.js?v="+Lo,import.meta.url).href,each:R=>{R.o.userData.lod.fine&&mi.add(()=>hc.add(R.o)),Vt.has(R.o)&&Vt.levelsOf(R.o,R.positions)}}).then(R=>{We.eyeLevels=R,console.info("eye levels (phone): "+R.map(B=>B.join(" ")).join("; ")+` in ${R.ms} ms`)},R=>console.warn("no eye levels; the near ones stay",R))};if(_n?.length||L(),_n&&_n.length){We.lightenPending=!0;let A=(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry;_3(_n,x,{workerUrl:new URL("./simplify-worker.js?v="+Lo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(R=>{We.lightened=R;for(let B of _n)B.userData.lod&&(mi.add(()=>Zn.add(B)),Vt.levelsOf(B));console.info("lightened (phone): "+R.map(B=>`${B[0]} ${B[1]} -> ${B[2]} near / ${B[3]} far tris`).join("; ")+` in ${R[0]?R[0][4]:0} ms`)},R=>{console.warn("lightening failed; the phone keeps every triangle",R),ya(Me,new Set([(ot.mesh||ot.pending)&&(ot.mesh||ot.pending).geometry]))}).finally(()=>{We.lightenPending=!1,We.lighten=performance.now(),L()})}if(nn.readyAt||(nn.readyAt=performance.now()),be){let A=new eo,R=new Re,B=new Eo;ot.seen=()=>{let F=ot.mesh;return!F||F.castShadow||!F.visible?!!F&&F.castShadow:(F.geometry.boundingSphere||F.geometry.computeBoundingSphere(),B.copy(F.geometry.boundingSphere).applyMatrix4(F.matrixWorld),B.radius+=1,R.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),A.setFromProjectionMatrix(R),A.intersectsSphere(B))}}Be.get("tier")==="phone"&&sn.wholeLadder()})()},e=>{Ki(I1),console.error("island_world.glb failed to parse",e),Xn("The island could not load.")});var gv=!0,lo=Gh({renderer:Ee,samples:Ue&&+Be.get("msaa")||(be&&!Q1?4:2),halfKuwahara:!1});X3=!0;Gu(lo.target);Ue&&(window.POST=lo);var yv=Wh({renderer:Ee,scene:Me,extraTextures:ta,build:Lo,overlay:Be.has("stats"),tier:()=>({memory:be,touch:document.body.classList.contains("touch"),applied:nn.applied,ladderOn:nn.on}),load:()=>We,targets:()=>{let e=Ee.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...lo.targets()),Oo){let n=Oo.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return ea.light&&ea.light.shadow.map&&t.push({name:"shadow",w:ea.light.shadow.mapSize.x,h:ea.light.shadow.mapSize.y,bpp:8}),gi.cache&&t.push({name:"shadow cache",w:gi.cache.width,h:gi.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&($t.on=!1);ov();function wv(e){gv=e}var{SUN:ea,placeSun:sw,setLiveLight:bv,updateShadowMapSize:iw,updateShadowUniforms:cw}=n3({scene:Me,oilSun:ht,plasterLive:Pt,visibleSunOn:J1,shadow:Ze,knobs:Qe}),gi=Nf({renderer:Ee,light:ea.light,knobs:Qe,on:Ze.on});Ue&&(window.SHADOW_CACHE=gi);{let e=Ee.shadowMap,t=e.render,n=no,o=new He,r=n.uBranch.value.map(()=>new He);e.render=function(...s){if(!(be&&Qe.shadowHold&&Qe.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,c=[at.heave.value,at.roll.value,at.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((p,u)=>{r[u].copy(p),p.set(0,0)}),n.uFlutter.value=0,at.heave.value=at.roll.value=at.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((p,u)=>p.copy(r[u])),n.uFlutter.value=a,[at.heave.value,at.roll.value,at.pitch.value]=c}}}if(Ue){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Co,camera:we,FLY:Mo,setCamMode:tv,restoreHero:nf,LOOKAT:of,HOME_DROP:Q3,postMat:lo.material,Wind:yi,WIND:$t,placeSun:sw,HORIZON:tf,applyHorizon:Ec,COLLIDE:No,groundY:yt,windowVariants:H0,TERRAIN_PROFILE:ns,setPainterly:wv,setLiveLight:bv,VISIBLE_SUN:Mi,BUILD:Lo})}var lw=document.getElementById("fps"),F1=0,N1=performance.now(),Zr=performance.now(),Yr=0,ui=0,es=Io;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Zr=performance.now()},{passive:!0});var F3=0,lc=performance.now(),O1=new j;function Sv(){if(!Je.door||Je.state==="ready"||Je.pending||Be.has("nohouse"))return;we.getWorldDirection(O1);let e=!1;for(let t of Je.doors){let n=t.x-we.position.x,o=t.z-we.position.z,r=Math.hypot(n,o);r>30||Math.abs(we.position.y-t.y)>3||(Je.state==="idle"&&r<20&&Je.prefetch(),r<4.5&&n*O1.x+o*O1.z>.35*r&&(e=!0))}Je.byDoor=e,e?pn().show(Je.state==="failed"?"try again":Of.in,()=>{Mo.on||tv("fly"),rn.releaseMovement(),Je.pending=!0,pn().show("0%",null),Je.state==="failed"&&(Je.state="idle"),Je.load()}):pn().hide()}var fc=Yu(Ee.getContext()),N3={position:new j,rotation:new Kt,projection:new Re,w:0,h:0,remember(){this.position.copy(we.position),this.rotation.copy(we.quaternion),this.projection.copy(we.projectionMatrix),this.w=Ee.domElement.width,this.h=Ee.domElement.height},unchanged(){return this.w===Ee.domElement.width&&this.h===Ee.domElement.height&&this.position.distanceToSquared(we.position)<1e-8&&1-Math.abs(this.rotation.dot(we.quaternion))<1e-10&&this.projection.equals(we.projectionMatrix)}};Ee.setAnimationLoop(e=>{if(!We.ready)return;let t=window.SCROLL;if(t?.busy&&(Zr=performance.now(),t.inside)){ui=Yr=0,lc=Zr,t.frame(e);return}let n=fc.ready(),o=performance.now(),r=Je.pending&&Je.state==="loading";if(r&&(pn().show(Math.min(99,Math.round(100*Je.progress))+"%",null),(!n||!sn.resizePending)&&N3.unchanged()&&(fc.slow||Je.view?.covered(we)))){ui=Yr=0,lc=o;return}(rn.active()||Ct&&Ct.moving)&&(Zr=o);let s=!(Ct&&Ct.busy)&&!tr?.busy&&!yc?.day.on&&o-Zr>(es?2e4:2e3),a=Qe.dragFps!==!1&&o-Zr<400,p=s&&window.HOUSE_WALK?.cat?.inAction()?es?1e3/30:1e3/60:es?1e3/20:1e3/30,u=r?1e3/12:s?p:es&&!a?1e3/30:0;if(Ue&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(o-Zr),touch:es}),e>0||(e=o),u||(Yr=0),u){if(e<Yr-4)return;Yr=e-Yr>u?e+u:Yr+u}let h=performance.now(),i=ui?e-ui:h-lc;ui=e;let d=i/1e3,l=Math.min(d,s?1/15:1/30),m=Math.min(d,.1);nn.on&&nn.readyAt&&h-nn.readyAt>3e3&&!s&&!r&&sn.tierStep(i,h,es?40:20),nn.readyAt&&yv.frame(i),lc=h,$t.on&&(F3+=l,yi.step(l),Ut.step(l),no.step(l),ot.step(l)),$t.t.value=F3,Do.update(m),an.update(m),gc?.update(m),n&&Mv(),Ct&&Ct.busy?Ct.tick(m):(Mo.on?rv(m):av(m),Sv(),dt.tick(m)),tr?.tick(m),yc?.tick(m,dt.place?dt.state:"free"),xc.update(we.position,h/1e3),h-N1>=500&&(lw.textContent=`${Math.round(F1*1e3/(h-N1))} fps \xB7 wind ${yi.U.toFixed(1)} m/s`,F1=0,N1=h),!Mo.on&&!(Ct&&Ct.busy)&&(ef.update(),nv(null)),Ct&&Ct.near(we.position),Vy(),n&&(F1++,sf(e),t?.busy&&t.after(l),Je.state==="loading"||Je.state==="idle"&&Je.byDoor?(N3.remember(),fc.submitted()):fc.clear())});var uc=!0,O3=-1,I3=0,Z1=0;function Mv(){sn.resizeForFrame()&&(we.aspect=innerWidth/innerHeight,Mo.fov0=ev(we.aspect),Ct?.busy||(we.fov=Mo.fov0),Ec(),dt.refit())}function sf(e=performance.now()){sn.resizePending&&Mv(),window.HOUSE_WALK?.cat?.advance(e),Z1++,mi.look(we);let t=.5*Ee.domElement.height*Math.abs(we.projectionMatrix.elements[5]),n=rs.update(Math.hypot(we.position.x-no.cx,we.position.z-no.cz),t);if(rs.main(),be){pc.update(we);let a=Zn.update(we),c=performance.now();(Qe.shadowHold&&Qe.shadowEveryFrame!==!0?a||gi.stats.away||Math.abs(n-O3)>.05||c-I3>4e3:Qe.shadowEveryFrame!==!1||(Z1&1)===1)&&(uc=!0,O3=n,I3=c),Ee.shadowMap.autoUpdate=!1,Ee.shadowMap.needsUpdate=uc,uc=!1}br.update(we)&&(uc=!0),Qe.eyeLevel!==!1&&(iv||hc)?.eye(we,t,Qe.eyePx),di.update(we),mc.update(we),Qe.insectSight!==!1?an.insects.look(we):an.insects.show();for(let a of hi)a.update(we);dc?.update(we,t),er&&(er.swell.want=dt.place?.swell&&(dt.state==="seated"||dt.state==="in")?1:0),er&&er.updateCamera(we,Sr.level,Ct?.busy,Ct&&it.SEAT),iw(),cw(),bp($t.t.value),wc.value=Qe.lodOff?0:1,Qe.mirrorKeep!==void 0&&(af.value=Qe.mirrorKeep),Oc(we,1,wc.value>=.5,Qe.lodRangeOff),ts?.update(we,Ee);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Je.byDoor)&&Qe.doorView!==!1&&Je.view,s=Qe.roomView!==!1&&o?.windows;try{let a=Qe.sightLines===!1?null:$1;r&&r.begin(we,Oo,Hn,hi,a),s&&s.begin(we,o.doors,Ee.shadowMap,oo,Oo,Hn,hi,Qe.roomInMirror?null:So,Qe.roomRanges!==!1,a,Je.view,Qe.storeys!==!1?o.storeys:null),Qe.turfCut!==!1&&ts?.cut(Y3(we)),gv?lo.render(Me,we,Qe):Ee.render(Me,we)}finally{Py(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=sf;Ue&&(window.BODIES=Vt);window.STEP=e=>{Mo.on?rv(e):av(e),Sv()};window.HOUSE=Je;G3();
