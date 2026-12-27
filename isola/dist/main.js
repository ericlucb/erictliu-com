import{B as Jf,D as eu,F as tu,H as pc,I as ou,J as nu,K as ru,L as au,M as su,N as iu,O as cu,Q as sa,R as lu,S as vc,T as Ri,U as xc,a as Ei,b as nr,c as dc,d as Of,e as mc,f as zi,g as ki,h as If,i as qf,j as Gf,k as Vf,l as Uf,m as hc,n as $f,o as jf,p as Kf,q as Ti,t as Xf,x as Yf,y as Zf,z as Qf}from"./chunk-4A36YLVJ.js";import{a as Si,b as ic,c as yf,d as lc,e as wf,f as Yo,g as Tn,h as bf,i as Sf,j as Mf,k as Ef}from"./chunk-SYJRRQRW.js";import{a as as,b as mf,c as cc,d as Bo,e as hf,f as pf,g as vf,h as xf,k as gf}from"./chunk-MTCB6TEF.js";import{a as de,b as et,c as rs,d as Y1,f as Jn,h as er,i as tr,j as oa,k as na,n as fu,o as uu,p as _i,q as du,r as Ai}from"./chunk-UTG7IWMB.js";import{a as Z1,c as Q1,d as df,e as Df,f as _n,g as fc,h as Bf,i as aa,j as Cf,k as Pf,m as Wf}from"./chunk-E4FAKJCR.js";import{b as sf,d as cf,e as xt,f as lf,g as ff,h as Mi,i as uf,j as Eo,l as Tf,m as Rf,q as _f,r as Af,s as Lf,t as Hf,u as or,v as Rn}from"./chunk-L75JFMZQ.js";import{a as sc,b as Qn,c as ht,d as X1,e as kn,h as Xo,i as wi}from"./chunk-IKWTTWGJ.js";import{a as of,b as nf,c as rf,f as af,g as ra,i as zf,j as kf,k as uc,l as Ff,m as Nf}from"./chunk-WU4KBLZJ.js";import{a as oo,e as Jr}from"./chunk-KTMXKKTQ.js";import{a as ea,b as ta,c as J1,d as bi,e as ef,f as tf}from"./chunk-4HZYMVG5.js";import{$a as N1,Aa as Te,B as ui,Ba as D1,C as di,Ca as $e,D as A1,Da as ot,Ea as He,F as Xn,G as mi,Ga as B1,Gb as V1,Ha as _t,Hb as U1,I as L1,Ia as pi,Ja as vi,Ka as io,Kb as $1,La as Zn,Mb as j1,Na as C1,Oa as xi,Pa as os,Pb as K1,Qa as Do,Ra as P1,Rb as Ne,Sa as W1,Ta as Zr,Ua as F1,Va as ns,Y as es,Za as Qr,_ as mn,bb as O1,c as b1,cb as I1,d as S1,da as hi,e as M1,ea as ac,g as Ze,ga as Ko,gb as q1,ha as Le,i as E1,ia as Xr,k as z1,la as Rt,lb as gi,ma as Yn,n as k1,oa as xo,ob as yi,p as T1,pa as Y,pb as G1,qa as ft,ra as Mo,s as R1,sa as H1,t as _1,ta as Pe,u as fi,va as Yr,w as wr,wa as Ie,ya as Et,z as dn,za as ts}from"./chunk-DLDDRSCC.js";import"./chunk-WOT6VMZA.js";var ia=[7,17];function mu(e,t,o=!0){let n=e.geometry,r=n.attributes._flower_root,i=n.index;if(!r||!i)return null;let a=[],l=[],d=new Map,u=n.attributes.position,p=new Y;for(let z=0;z<i.count;z+=3){let S=i.getX(z),w=Math.floor(r.getX(S)/12)*128+Math.floor(r.getZ(S)/12),g=d.get(w);g||(g={box:new ft,indices:[],ordinal:[],far:[],starts:[]},d.set(w,g));let M=t?.get(S);if(M){for(let y=0;y<M.length;y+=3)l.push(z),g.starts.push(z);g.far.push(...M),a.push(...M)}g.ordinal.push(z);for(let y=z;y<z+3;y++){let s=i.getX(y);g.box.expandByPoint(p.fromBufferAttribute(u,s)),g.indices.push(s)}}if(d.size<2)return null;let c=a.length?Uint32Array.from(l):null;c&&n.setIndex(new Te(new i.array.constructor(a),1));let m=e.matrixWorld.getMaxScaleOnAxis(),f=[];for(let[z,S]of d){let w=new ot;for(let[k,b]of Object.entries(n.attributes))w.setAttribute(k,b);let g=S.indices.length,M=new i.array.constructor(g+S.far.length);M.set(S.indices),M.set(S.far,g),w.setIndex(new Te(M,1)),w.setDrawRange(0,g),w.boundingBox=S.box,w.boundingSphere=S.box.getBoundingSphere(new Mo);let y=S.box.clone().applyMatrix4(e.matrixWorld).getSize(p);w.boundingSphere.radius=(y.length()*.5+.52)/m;let s=new He(w,e.material);s.name=e.name+"_field_"+z,s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.scale.copy(e.scale),s.updateMatrix(),s.matrixAutoUpdate=!1,s.customDepthMaterial=e.customDepthMaterial,s.castShadow=e.castShadow,s.receiveShadow=e.receiveShadow,s.renderOrder=e.renderOrder,s.userData=e.userData,e.parent.add(s);let E=S.box.clone().applyMatrix4(e.matrixWorld);f.push({mesh:s,ordinal:Uint32Array.from(S.ordinal),offset:g,region:E,far:S.starts.length?Uint32Array.from(S.starts):null,small:!1})}n.boundingSphere||n.computeBoundingSphere();let h=n.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(z,S){let w=0,g=z.length;for(;w<g;){let M=w+g>>>1;z[M]<S?w=M+1:g=M}return w*3}function v(z){let S=o?n.drawRange.count:1/0,w=z.position.distanceTo(h.center)>h.radius+21;e.visible=w,w&&c&&n.setDrawRange(0,x(c,S));for(let g of f){let{mesh:M,ordinal:y,offset:s,region:E,far:k}=g;if(w){g.small=!!k,M.visible=!1;continue}let b=k?E.distanceToPoint(z.position):0;if(o&&k&&b>ia[0]&&b<ia[1]){let A=k[Math.min(k.length-1,Math.floor(k.length*(b-ia[0])/(ia[1]-ia[0])))],D=x(y,A),C=x(k,A);g.small=!1,M.geometry.setDrawRange(D,s-D+C),M.visible=!0;continue}g.small=k&&b>(o?ia[1]-.01:g.small?15:19);let T=x(g.small?k:y,S);M.geometry.setDrawRange(g.small?s:0,T),M.visible=T!==0}}return{meshes:f.map(z=>z.mesh),update:v}}var ss=2*Math.PI,{sin:Zo,cos:ca}=Math,br=e=>e-Math.floor(e),la=e=>Math.min(1,Math.max(0,e));function g3(e){let t=atob(e),o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);let n=new Float32Array(o.buffer),r=[];for(let i=0;i<n.length;i+=8)r.push({x:n[i],y:n[i+1],z:n[i+2],n:n[i+3],dx:n[i+4],h:n[i+5],dz:n[i+6],yellow:n[i+7]<0?void 0:n[i+7]>0});return r}var hu=.165;function y3(e,t){let{x:o,z:n}=e,r=t(o,n);if(!(r<hu))return e;let i=Math.hypot(10-o,-1-n),a=(10-o)/i,l=(-1-n)/i;for(let d=0;d<30;d++){o+=.12*a,n+=.12*l;let u=t(o,n);if(u>=hu)return{...e,x:o+.25*a,z:n+.25*l,y:e.y+(t(o+.25*a,n+.25*l)??u)-r}}return e}async function pu(e,t,o=null){let n=e.geometry;if(!n.userData.plants)return!1;let r=new Map,i=g3(n.userData.plants),a=new Y,l=e.matrixWorld.clone().invert(),d=i.length*86,u=new Float32Array(d*3),p=new Float32Array(d*3),c=new Uint16Array(d*2),m=new Uint16Array(d),f=new Uint8Array(d),h=new Uint8Array(d),x=new Uint8Array(d),v=new Uint32Array(i.length*3*80),z=0,S=0,w=0;function g(y,s,E){v[S++]=y,v[S++]=s,v[S++]=E}for(let y of i){let W=function(ve,Ge,lt,yt,st,Mt,Nt,Ct){let tt=z++;return a.set(ve,Ge,lt).applyMatrix4(l),u[tt*3]=a.x,u[tt*3+1]=a.y,u[tt*3+2]=a.z,p[tt*3]=E,p[tt*3+1]=k,p[tt*3+2]=b,c[2*tt]=Math.round(65535*la(Mt)),c[2*tt+1]=Math.round(65535*la(Nt)),m[tt]=Math.round(65535*la(yt)),f[tt]=st,x[tt]=J,h[tt]=Math.round(255*la(Ct/1.5)),tt},ee=function(ve,Ge,lt,yt,st){let Mt=W(ve,Ge,lt,yt,0,0,st,.74);W(ve,Ge,lt,yt,0,1,st,1.08),j>=0&&(g(j,j+1,Mt),g(Mt,j+1,Mt+1)),(st===0||st===.61||st===.95||st===1)&&O.push(Mt),j=Mt},pe=function(ve,Ge,lt,yt,st,Mt,Nt,Ct){let tt=ca(ve),eo=Zo(ve),At=Ge*tt-lt*eo,Lt=Ge*eo+lt*tt,Pt=At*ie+yt*xe;return W(Z+Q*(H*Pt-R*Lt),N+Q*(yt*ie-At*xe),V+Q*(R*Pt+H*Lt),1,st,Mt,Nt,Ct)},s=o?y3(y,o):y;w&&!(w%32)&&await t(),w++;let{x:E,y:k,z:b}=s,T=br(Zo(21.92*E+43.17*b)*31415.926),A=br(T*23.47),D=br(T*137.16),C=br(T*317.13)*ss,H=ca(C),R=Zo(C),_=Zo(1.13*E+.62*b)*Zo(.84*b-.45*E),L=T<.1+.15*Math.max(0,_)?3:T>.96+.1*Math.min(0,_)?4:s.yellow??A>.5?2:1,B=L===4,F=L===2,U=L===3,X=s.n&&s.h/s.n>.13&&s.h/s.n<.65,oe=.62*(X?s.h/s.n:.32+.1*A)*(.96+.28*(D-.42)+.068*_+(B?.19:F?-.04:U?-.08:0)),Q=(.046+.018*A)*la(oe*3.8+.14)*(B?.66:U?.77:F?.87:1),J=Math.round(255*la(oe*2.45)),se=X?Math.min(.76,.57*oe/Math.max(.001,Math.hypot(s.dx,s.dz)/s.n)):0,te=X?s.dx*se/s.n:.07*H,ne=X?s.dz*se/s.n:.07*R,P=(B?.07:.022)+.012*A,Z=E+te+H*P,N=k+oe,V=b+ne+R*P,I=z,q=[],O=[];r.set(I,q);let j=-1;for(let ve of[0,.32,.61,.82]){let Ge=ve*ve,lt=ve*(1.16-.16*ve),yt=B?.028*Ge:P*Ge,st=E+te*lt+H*yt,Mt=k+ve*oe,Nt=b+ne*lt+R*yt;if(ee(st,Mt,Nt,Ge,ve),ve===0||ve>.7)continue;let Ct=C+(ve<.5?2.56:-.42)+D*.8,tt=ca(Ct),eo=Zo(Ct),At=(ve<.5?.096:.072)*(.71+.49*A),Lt=($,G,re,ce)=>W(st+(tt*$-eo*G)*At,Mt+re*At,Nt+(eo*$+tt*G)*At,Ge,6,.5+G*1.98,$,ce),Pt=Lt(0,0,0,.67),Wt=Lt(.51,-.24,.37,.87),fe=Lt(.52,0,.31,1.18),Ve=Lt(.55,.22,.4,.74),qe=Lt(1,0,.73+D*.19,1.21);q.push(Pt,Wt,qe,Pt,qe,Ve),g(Pt,Wt,fe),g(Pt,fe,Ve),g(Wt,qe,fe),g(fe,qe,Ve)}B&&(ee(Z-.073*H,N+.002,V-.073*R,.86,.91),ee(Z-.046*H,N+.026,V-.046*R,.96,.95),ee(Z-.022*H,N+.014,V-.022*R,.995,.98)),ee(Z,N,V,1,1);for(let ve=1;ve<O.length;ve++){let Ge=O[ve-1],lt=O[ve];q.push(Ge,Ge+1,lt,lt,Ge+1,lt+1)}let ae=B?1.85+.28*A:.108+.5*br(T*52.1),ie=ca(ae),xe=Zo(ae),Ee=pe(0,0,0,-.145,7,.5,0,.68),he=z;for(let ve=0;ve<5;ve++)pe(ve*ss/5,.306,0,.066,7,ve/4,1,.89+.19*Zo(ve*3+C));for(let ve=0;ve<5;ve++)g(Ee,he+ve,he+(ve+1)%5);let Se=B||F||U?5:8,ge=B?1.25:F?.71:U?.28:.31+.12*D,ke=pe(0,0,0,0,L,.5,0,.73),We=[];for(let ve=0;ve<Se;ve++){let Ge=T*ss+ss*ve/Se,lt=.91+.167*br(T*27+9.13*ve),yt=(U?.335:B?.548:F?.5:.271)*lt,st=ge*(.77+.47*br(ve*4.31+17*T)),Mt=.99+.161*ca(Ge+C-.45)+.103*Zo(ve*71.3+T),Nt=(Wt,fe,Ve,qe)=>pe(Ge,Wt*lt,fe*yt,Ve,L,.5+.5*fe,Wt,qe*Mt),Ct=Nt(.43,-.89,.39*st,.85),tt=Nt(.45,.91,.42*st,.98),eo=Nt(.748,-1,.8*st+.09,1.12),At=Nt(.787,.98,.82*st+.073,.96),Lt=Nt(.96,-.491,st+.032,1.18),Pt=Nt(1,.4,.906*st,1.02);if(We.push(eo,Pt),F||B){let Wt=Nt(.591,0,.34*st,.81);g(ke,Ct,Wt),g(ke,Wt,tt),g(Ct,eo,Wt),g(eo,Lt,Wt),g(Wt,Lt,Pt),g(Wt,Pt,At),g(Wt,At,tt)}else g(ke,Ct,tt),g(Ct,eo,Lt),g(Ct,Lt,tt),g(tt,Lt,Pt),g(tt,Pt,At)}for(let ve=0;ve<We.length;ve++)q.push(ke,We[ve],We[(ve+1)%We.length]);let Ae=pe(0,0,0,0,5,.5,.5,.48),Tt=pe(0,0,0,B?.53:F?.302:.244,5,.5,.5,1.19),Ye=z,vo=B?5:F?6:8,sn=B?.107:F?.163:.193+.022*A,cn=B?.344:F?.192:.122;for(let ve=0;ve<vo;ve++){let Ge=ss*ve/vo;pe(Ge,sn,0,cn+.025*(ve%2),5,.5+.5*ca(Ge),.5+.5*Zo(Ge),.89+.137*Zo(Ge))}for(let ve=0;ve<vo;ve++){let Ge=Ye+ve,lt=Ye+(ve+1)%vo;g(Tt,Ge,lt),g(Ae,lt,Ge)}}if(z>d||S>v.length)throw Error("Flower field exceeded its bounds");let M=(y,s,E,k=!1)=>n.setAttribute(y,new Te(s.subarray(0,z*E),E,k));return M("position",u,3),M("_flower_root",p,3),M("uv",c,2,!0),M("_flower_flex",m,1,!0),M("flowerForm",f,1),M("flowerWind",x,1,!0),M("flowerTone",h,1,!0),n.deleteAttribute("normal"),n.setIndex(new Te(z<=65535?Uint16Array.from(v.subarray(0,S)):v.subarray(0,S),1)),n.computeBoundingBox(),n.computeBoundingSphere(),r}var vu=`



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
`;var w3=.35,b3=.7,is={top:7.75,fall:.812,ridge:-3.52};function S3(e=0){let t=w3+e,[o,n]=ht.x,[r,i]=ht.z,a=Math.SQRT1_2,l=Math.hypot(1,is.fall),d=[[1,0,0,n-t],[-1,0,0,-o-t],[0,0,1,i-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let p of[1,-1]){let c=u>0?n-t:o+t,m=p>0?i-t:r+t;d.push([u*a,0,p*a,a*(u*c+p*m-b3)])}for(let u of[1,-1])d.push([0,1/l,u*is.fall/l,(is.top-1.3*e+u*is.fall*is.ridge)/l]);return d}var M3=.55;function cs(e,t=0){let o=t?null:cs(e,M3),n=new Xr().setFromMatrix4(e),r=new Y().setFromMatrixPosition(e),i=new Y,a=S3(t).map(([S,w,g,M])=>(i.set(S,w,g).applyMatrix3(n),[i.x,i.y,i.z,M+i.dot(r)])),l=a.length,d=new Float64Array(l),u=Float64Array.from(a.flat()),p=e.clone().invert(),c=0,m=0,f=0;function h(S){if(i.copy(S).applyMatrix4(p),i.x>ht.x[0]-.1&&i.x<ht.x[1]+.1&&i.z>ht.z[0]-.1&&i.z<ht.z[1]+.1)return!1;o?.from(S),c=S.x,m=S.y,f=S.z;for(let w=0;w<l;w++)d[w]=a[w][0]*c+a[w][1]*m+a[w][2]*f-a[w][3];return!0}function x(S,w,g){let M=0,y=1;for(let s=0,E=0;s<l;s++,E+=4){let k=d[s],b=u[E]*S+u[E+1]*w+u[E+2]*g-u[E+3];if(k>0){if(b>=0)return!1;let T=k/(k-b);T>M&&(M=T)}else if(b>0){let T=k/(k-b);T<y&&(y=T)}if(M>=y)return!1}return!0}function v({min:S,max:w}){if(!x((S.x+w.x)/2,(S.y+w.y)/2,(S.z+w.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?w.x:S.x,g&2?w.y:S.y,g&4?w.z:S.z))return!1;return!0}function z({min:S,max:w}){for(let g=0,M=0;g<l;g++,M+=4)if(d[g]>0&&u[M]*(u[M]>0?S.x:w.x)+u[M+1]*(u[M+1]>0?S.y:w.y)+u[M+2]*(u[M+2]>0?S.z:w.z)-u[M+3]>=0)return!0;return!1}return{from:h,hides:v,apart:z,through:x,solid:!0,self:o}}var{cos:Li,sin:fa,abs:xu,PI:E3}=Math,An=-1.921;function gu(e,t,o){function l(p,c,m,f,h,x,v=.004){let z=de(...p),S=de(...c).sub(z),w=S.length();S.normalize();let g=(xu(S.y)>.92?de(0,0,1):de(0,1,0)).cross(S).normalize(),M=S.clone().cross(g),y=m/2,s=f/2,E=v,k=[[-y,-s+E],[-y+E,-s],[y-E,-s],[y,-s+E],[y,s-E],[y-E,s],[-y+E,s],[-y,s-E]],b=fa(8*x)*.246,T=Li(7*x)*.726,A=(C,H)=>{let[R,_]=k[H%8],L=z.clone().addScaledVector(S,w*C).addScaledVector(g,R).addScaledVector(M,_),B=L.z<.798?.63:1,F=.53+.29*(1+_/s)+.18*xu(R)/y+.06*Li(x);return t(L,h,B*F,w*(C-.5)+b,T+.73*_+.64*R,-42,x)},D=e.mark().vertex;for(let C=0;C<8;C++)A(0,C),A(1,C);for(let C=0;C<8;C++){let H=D+C*2,R=D+(C+1)%8*2;e.face(H,R,H+1,R+1,!1),C>0&&C<7&&(e.face(D,R,H,void 0,!1),e.face(D+1,H+1,R+1,void 0,!1))}for(let C=0;C<16;C+=4){let H=D+C,R=D+(C+4)%16;e.farFace(H,R,H+1,R+1)}e.farFace(D,D+12,D+4,D+8),e.farFace(D+1,D+5,D+13,D+9)}function d(p,c,m,f){e.grid(3,8,(h,x)=>{let v=et*h,z=f*(1-.93*x*x*x),S=de(p+z*Li(v),c+z*fa(v),m+f*(1.71*x-1.56*x*x)-.001);t(S,x===1?5650464:x>0?13215074:5390387,.95+.31*fa(v))},!1)}let u=An;for(let p of[-1,1]){let c=u+p*.322;l([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),l([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),l([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),d(c,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let p of[-1,1]){let c=u+p*.474;l([c,.497,.747],[c,.497,1.023],.036,.177,8476727,p+4),l([c,.59,.74],[c,.59,1.028],.058,.03,9727815,p+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let p of[-1,1])for(let c of[.461,.536])d(u+p*.466,c,1.057,.006);e.grid(5,21,(p,c)=>{let m=.562+.008*fa(E3*c)+.004*fa(27*p+4*c)+.003*Li(28*c+p),f=de(u+(p-.5)*.932,m,1.026-.247*c);t(f,o(4732704,6309936,c),.64+.18*fa(13*p+6*c),2*p-1,c,-85,0)},[3,2])}var{cos:Ue,sin:Re,abs:Hi,PI:co}=Math,z3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],gc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],k3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function ua(e,t,o,n){return r=>{let i=1-r;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*r).addScaledVector(o,3*i*r*r).addScaledVector(n,r*r*r)}}function yu(e,t=[]){let o=[],n=new Ie,r=new Ie,i=[{vertex:0,near:0,far:0}],a=(w,g,M)=>n.set(w).lerp(r.set(g),M),l=de(0,0,0),d=0,u=0;function p(w,g,M=1,y=0,s=0,E=0,k=0){let b=e.point(l.set(w.x+d,w.y-u,w.z),g,M);return o.push(Math.round(127*y),Math.round(127*s),E,Math.round(125*Re(k*19.3))),b}function c(w,g,M,y,s){let E,k,b;e.grid(y,4,(T,A,D)=>{if(!D){E=w(A);let _=w(A+.001).sub(w(A-.001)).normalize();k=_.clone().cross(de(1,0,.47)).normalize(),b=_.cross(k)}let C=et*T,H=g+(M-g)*A,R=E.clone().addScaledVector(k,H*Ue(C)).addScaledVector(b,H*Re(C));p(R,a(4608817,9349972,A),.86+.26*Ue(C+.5),2*T-1,A,0,s)},[1,y>7?4:3])}function m(w,g,M,y,s,E,k=!1){let b=Ue(g),T=Re(g),A=.59*Re(E*7),D=Re(E*3.4)>.26,C=k?D?5276754:9675598:D?7379288:10990417,H=k?4:M>.105?7:5,R=k?2:4;e.grid(H,R,(_,L)=>{let B=2*_-1,F=Hi(B),U=Re(co*(.005+.99*L)),X=.96+.046*Re(L*27+E)+.043*Re(L*35+B),K=k?1+.13*Re(11*L+E)+.086*Ue(7*L):1,oe=y*K*U**(k?.62:.86)*(.54+.97*L)*B*X,Q=L*M,J=.218*M*Re(E*4)*L*L,se=A+.53*Re(E*6+.7)*L+.128*Re(7*L+E),te=oe*Ue(se)+J,ne=s*L+M*(.26*Re(L*co*.97)-.095*L*L)+oe*Re(se)+y*U*(.163*F+.132*Re(L*8+E)*B),P=w.clone().add(de(b*Q-T*te,ne,T*Q+b*te));P.z=Math.max(.818,P.z);let Z=D?1129520:1327920,N=(.192+.73*L)*(.93+.15*Re(E)),V=.61+.28*L+.23*Ue(g),W=(k?.98:1.06)*V*(1-.22*B+.14*F+.09*Re(L*7+E))*(.58+.51*Math.min(1,Math.max(0,(P.y-.54)*6.9)));p(P,a(Z,C,N),W,B,L,42,E)},[R,Math.ceil(H/2)])}function f(w,g,M){let[y,s,E,k,b,T,A,D,C,H]=w,R=H>1,_=de(An+y,s,E),L=de(k,b,T).normalize(),B=de(0,1,0).cross(L).normalize(),F=L.clone().cross(B),U=P=>B.clone().multiplyScalar(Ue(P)).addScaledVector(F,Re(P)),X=(P,Z,N)=>_.clone().addScaledVector(L,A*Z).addScaledVector(U(P),A*N),K=M*3.81,oe=g.clone().lerp(_,.43).add(de(.03*Re(M),.024,-.019*Ue(M*4))),Q=ua(g,oe,X(0,-1.06,0),_);c(Q,.0039,.0027,8,M);let J=Math.atan2(E-g.z,An+y-g.x);for(let P=0;P<(R?1:3);P++){let Z=.229+P*.176+.026*Re(M),N=.096+.021*Ue(M*7+P)-.017*P,V=J+(P%2?1:-1)*(1.14+.45*Ue(M+P));m(Q(Z),V,N,N*(.298-.022*P),.034-.005*P+.022*Ue(M*6+P),M+2.16*P)}for(let P=0;P<5;P++){let Z=K+P*et/5,N=U(Z-co/2);e.grid(4,2,(V,W)=>{let I=2*V-1,q=-.195+.255*W+(R?.56*W*W:-.082*W*W),O=.036+(R?.388:.516)*Re(W*1.78),j=X(Z,q,O).addScaledVector(N,A*.15*I*(.04+Re(W*co)));p(j,a(3167288,9083457,W),V===.5?1.14:.81,I,W,0,Z)},!1)}let[se,te,ne]=z3[D];for(let P=0;P<C;P++){let Z=K+2.49*P,N=K+P*et/C+.078*Ue(Z*6),V=U(N-co/2),W=U(N),I=.973+.064*Ue(Z*3),q=(R?.317:Re(co/C)*.99)*(.94+.14*Re(Z*7)),O=H+.11*Re(Z*4)+.103*(P%2),j=.129*Ue(Z*5);e.grid(R?4:8,R?4:8,(ee,ae)=>{let ie=2*ee-1,xe=Hi(ie),pe=ie*ie,Ee=q*(.049+Re(co*(.009+.958*ae))**.59)*(.61+.798*ae),he=ae*ae*ae,Se=.045*(1-xe)**3,ge=.021*Ue(ie*6+Z)+.011*Re(ie*14+Z*4)-Se,ke=.038+I*ae+he*(ge-.044*pe),We=.012+ae*(.14+O*ae)+he*(j+.063*Re(ie*6+Z)-.19)+pe*Ee*(.33+.14*Ue(Z))+.119*Ee*ie*(Re(Z*8)+.61)+.011*ae*Re(9*ie+Z*3);R&&(ke=.032+.38*Re(2.55*ae),We=.012+ae*1.04-.079*he*pe);let Ae=_.clone().addScaledVector(W,A*ke).addScaledVector(V,A*Ee*ie).addScaledVector(L,A*We),Tt=ae<.5?a(se,te,Math.min(1,2.3*ae)):a(te,ne,2*ae-1),Ye=(.86+.052*ae+.081*Ue(N))*(.96+.129*ie+.087*Ue(2*co*ie+Z)*ae-.172*xe**4);p(Ae,Tt,Ye,ie,ae,85,Z)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(P,Z)=>{let N=X(P*et,.788+.279*Z,.245*Ue(co*.5*Z));p(N,a(se,te,Z),.69+.26*Z)},[2,3]);return}e.grid(4,12,(P,Z)=>{let N=P*et,V=X(N,.026+.172*Re(co*.5*Z),.186*Ue(co*.5*Z));p(V,a(9782044,D===0?16761134:16230950,Z),.76+.42*Z+.12*Re(N),2*P-1,Z,127,K)},[3,2]);for(let P=0;P<15;P++){let Z=K+P*et/15+.066*Re(P*7),N=.029+.008*Ue(Z*8),V=X(Z,.145+.044*Re(Z*7),.234+.035*Ue(Z*7+K)),W=X(Z,.032,.14),I=U(Z-co/2),q=V.clone().addScaledVector(L,A*.034),O=V.clone().addScaledVector(L,-A*.034),j=p(W.clone().addScaledVector(I,-A*.013),11883814),ee=p(W.clone().addScaledVector(I,A*.013),11883814),ae=p(V.clone().addScaledVector(I,-A*.013),16766055),ie=p(V.clone().addScaledVector(I,A*.013),16766055);e.face(j,ee,ae,ie,!1);let xe=p(q,16772225,1.34),pe=p(O,12938258),Ee=P%3===1?16759848:16765510;for(let he=0;he<4;he++)p(V.clone().addScaledVector(U(Z+he*co/2),N*A),Ee,.98+.14*Re(Z+he));for(let he=0;he<4;he++){let Se=pe+1+he,ge=pe+1+(he+1)%4;e.face(Se,ge,xe,void 0,!1),e.face(ge,Se,pe,void 0,!1)}}}function h(w,g,M){let[y,s,E]=g,k=Math.atan2(E,y),b=de(w.x+y,s,w.z+E),T=ua(w,w.clone().add(de(.065*y,.104,.017)),b.clone().add(de(-.36*y,.027,-.26*E)),b);c(T,.004,.0021,5,M);for(let A=0;A<6;A++){let D=A*2.4+M,C=A>>1,H=.387+.227*C+.037*(A%2),R=.113+.023*Ue(D)-.009*C,_=.052-.011*C+.038*Re(4*D),L=k+(A%2?1:-1)*(.765+.481*Ue(D)+.26*C)+.298*Re(M);m(T(H),L,R,R*(.287+.059*Ue(3*D)),_,D)}m(b,k+.132*Re(M),.097+.028*Re(M*8),.03,.016+.027*Ue(M),M)}function x(w){for(let{x:M,z:y,seed:s,shoots:E,heads:k,buds:b}of w){i.push(e.mark());let T=de(An+M,.541,y),A=ua(T,de(T.x,.584,y+.011),de(T.x-.025*Re(s),.617,y),de(T.x+.025*Ue(s),.655,y+.026));c(A,.0061,.0042,5,s);for(let D=0;D<E.length;D++){let C=s+D*.896,H=T.clone().add(de(.043*Ue(C*3),0,.048*Re(C)));h(H,E[D],C)}for(let D=0;D<b.length;D++)f([...b[D],5,1.18],A(.46+D*.16),s+2.35+D);for(let D=0;D<k.length;D++)f(k[D],A(.52+.148*D),s+.91*D)}for(let M=0;M<8;M++){let y=M*2.48+(w===gc?.9:1.8),s=de(An-.397+.112*M,.548,.969+.019*Re(y)),E=s.clone().add(de(.026*Ue(y),.097+.025*Re(y*23),.051)),k=ua(s,s.clone().add(de(0,.059,.01)),E.clone().add(de(.021,0,-.03)),E);c(k,.0029,.0023,4,y);for(let b=0;b<5;b++){let T=y+b*2.379;m(k(.641+.089*b),1.57+2.49*Ue(T),.096+.022*Re(T),.032,.017+.013*Ue(T*3),T,!0)}}i.push(e.mark());let g=w===gc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[M,y,s,E]of g){let k=de(An+M,.548,.951),b=de(k.x+.332*s,.623,1.094),T=ua(k,k.clone().add(de(.014,.151,.061)),b.clone().add(de(-.005,.046,0)),b),A=de(k.x+s,y,1.104+.021*Ue(E)),D=ua(b,b.clone().add(de(.017,.48*(y-.623),.021)),A.clone().add(de(.035*Re(E),.031,.013)),A);c(T,.003,.0026,6,E),c(D,.0026,.0013,6,E);for(let H=0;H<3;H++){let R=E+2.4*H;m(T(.31+.189*H),1.57+Re(R),.094+.019*Re(R),.033,.006+.026*Ue(R),R)}let C=Math.ceil((.66-y)*29);for(let H=0;H<=C;H++){let R=H/C,_=D(R),L=E+3.71*H,B=(.054+.014*Ue(L))*(1-.32*R),F=H===C?.21*Re(L):(H%2?1:-1)*(.794+.35*Re(L)),U=-.143+.63*Ue(L*3);e.grid(5,4,(X,K)=>{let oe=2*X-1,Q=oe*.413*B*Re(co*(.005+.99*K))**.66*(1.36-.767*K),J=B*K-.29*Hi(Q),se=de(_.x+Re(F)*J+Ue(F)*Q,_.y-Ue(F)*J+Re(F)*Q,_.z+.28*B*Re(co*K)+.24*Hi(Q)+U*Q+.25*J),ne=H>=C-2?10795347:Ue(L)>.49?7442767:6133577;p(se,a(1654311,ne,.36+.63*K),.834-.197*oe+.127*Re(L*7),oe,K,42,L)},[4,3])}}gu(e,p,a)}x(gc),d=5.838-An,u=.043,x(k3);let v=e.finish("Kitchen wildflowers"),z=v.geometry,S=new Int8Array(4*z.attributes.position.count);S.set(o,i[1].vertex*4);for(let w=0;w<t.length;w+=5)S.set([Math.round(127*t[w+1]),Math.round(127*Math.min(1,t[w+2])),t[w+3],Math.round(125*Re(t[w+4]*19.3))],t[w]*4);return z.setAttribute("floret",new D1(S,4,!0)),T3(v,i,e.mark()),v}function T3(e,t,o){let n=e.geometry,r=n.attributes.position,i=de(0,0,0),a=new Pe,l=new io;for(let M=0;M<t.length;M++){let y=t[M],s=(t[M+1]??o).vertex;y.box=new ft;for(let E=y.vertex;E<s;E++)y.box.expandByPoint(i.fromBufferAttribute(r,E));y.box.expandByScalar(.195),y.wide=y.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let M=e.userData.lod;M.near===n.index&&!n.drawRange.start&&n.drawRange.count===1/0&&(d=n.index,n.setIndex(M.far))},e.onAfterShadow=()=>{d&&n.setIndex(d),d=null};let{near:u,far:p}=e.userData.lod,c=t[1].near-t[1].far,m=new Te(new u.array.constructor(p.count+c),1);m.array.set(u.array.subarray(0,t[1].near)),m.array.set(p.array.subarray(t[1].far),t[1].near);for(let M of[...t,o])M.mixed=M.far?M.far+c:0;let f=de(An,.705,.924),h=de(5.838,.662,.924),x=de(0,0,0),v=!1,z=!1,S=null,w=de(4.666,1.216,-8.097),g=(M,y)=>i.copy(M).applyMatrix4(e.matrixWorld).distanceToSquared(x)>y*y;e.onBeforeRender=(M,y,s)=>{if(n.drawRange.start||n.drawRange.count!==1/0||s.isArrayCamera||n.index!==u&&n.index!==p)return;let E=n.index===u?"near":"far";x.setFromMatrixPosition(s.matrixWorld),E==="near"&&g(f,6)&&g(h,6)&&(E=g(w,6)?"far":"mixed",n.setIndex(E==="far"?p:m),z=!0),a.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let k=0,b=t.length;S||=cs(new Pe);let T=!e.userData.seenThrough?.()&&S.from(i.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),A=C=>!l.intersectsBox(C.box)||T&&S.self.hides(C.wide);for(;k<b&&A(t[k]);)k++;for(;b>k+1&&A(t[b-1]);)b--;if(!k&&b===t.length)return;let D=(t[k]??o)[E];n.setDrawRange(D,(t[b]??o)[E]-D),v=!0},e.onAfterRender=()=>{z&&n.setIndex(u),z=!1,v&&n.setDrawRange(0,1/0),v=!1}}function wu(e){e.uniforms.uGardenBrush=Xo(),e.uniforms.uTimber=Jn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=wi+er+`varying vec4 vFloret;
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
    }`)}var{sin:De,cos:zt,abs:R3,PI:Sr}=Math,ls={x:1.466,y:2.511,z:-8.026,pitch:.36},_3=[.12,.42,.68,.88,.99,1,.86,.4],A3=[.1,.42,.74,.93,.97,.78,.46,.02];function Su(e,t,o,n,r,i,a,l,d,u=!1){let p=u?_3:A3,c=p.length-1;e.grid(c,4,(m,f,h,x)=>{let v=2*m-1,z=Math.abs(v),S=u?0:.05*De(f*23+d)+.04*De(f*37+v*2),w=p[x]*(1+S*z),g=f*f*f,M=u?f+g*(.05*z-.075*(1-z)**2+.02*De(v*7+d)):f-.03*z*f,y=u?(.52*v*v*w+f*f)*.64+g*(.1*De(v*4+d)-.16*z*z)+.06*De(d*3)*v:(.3*z*w+f*f)*.64+.1*z*De(f*15+d+v*2)*w,s=o.clone().addScaledVector(n,M).addScaledVector(r,v*w).addScaledVector(i,y);t(e.point(s,Di(a,l,f),(u?.98+.05*v:1.04-.09*v-.05*z)*(.78+.3*f)),v,f,u?85:42,d)},[4,u?5:4])}var L3=new Ie,H3=new Ie,Di=(e,t,o)=>L3.set(e).lerp(H3.set(t),Math.min(1,o*1.55)),bu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function D3(e,t,o,n,r,i,a,l,d,u){e.grid(bu.length-1,2,(p,c,m,f)=>{let[h,x]=bu[f],v=2*p-1,z=m===1?Math.max(0,h):h,S=.2*De(Sr*Math.max(0,h))-.17*h*h,w=o.clone().addScaledVector(r,a*z).addScaledVector(n,a*x*v).addScaledVector(i,a*(S-.24*x*Math.abs(v)));t(e.point(w,Di(l,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,h)),(m===1?1.26:.88+.14*v)*(.86+.12*zt(u*5))),v,Math.max(0,h),42,u)},[2,3])}function B3(e,t,o,n,r,i,a,l=5){let d=n.clone().normalize(),u=de(0,1,0).cross(d).normalize(),p=d.clone().cross(u);for(let m=0;m<l;m++){let f=et*m/l+a,h=r*(l===5?.54:.31),x=u.clone().multiplyScalar(zt(f)).addScaledVector(p,De(f)).multiplyScalar(r*(1+.13*De(m*13+a))),v=p.clone().multiplyScalar(zt(f)*h).addScaledVector(u,-De(f)*h);Su(e,t,o,x,v,d.clone().multiplyScalar(r*(.39+.26*zt(5*m+a))),...i,a+m*2.4,!0)}let c=(m,f,h)=>o.clone().addScaledVector(d,r*f).addScaledVector(u,r*h*zt(m)).addScaledVector(p,r*h*De(m));e.grid(3,8,(m,f)=>{let h=m*et;t(e.point(c(h,.02+.17*De(Sr*.5*f),.19*zt(Sr*.5*f)),Di(10115614,15905340,f),.78+.36*f+.1*De(h)),2*m-1,f,127,a)},[2,3]);for(let m=0;m<11;m++){let f=m*et/11+a,h=.17+.05*De(m*7),x=.27+.04*zt(m*5+a),v=e.point(c(f,h-.03,x-.045),14257954,.9),z=e.point(c(f-.13,h+.02,x),16764764,1),S=e.point(c(f+.13,h+.02,x),15773754,1),w=e.point(c(f,h+.05,x+.045),16770442,1.1);e.face(v,z,S,w,!1)}}function Mu(){let e=rs({lod:!0}),t=[],o=(a,l,d,u,p)=>t.push(a,l,d,u,p),n=[14268539,16773589],r=[12546915,15314325],i=1.09;e.grid(3,24,(a,l)=>{o(e.point(de(3.71+1.91*a,i+.007*De(Sr*l)+.0035*De(41*a+4*l)+.003*zt(29*l+23*a),-8.178+.332*l),Di(4140828,5915949,l),.62+.17*De(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,d,u,p]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=de(a,1.137,-8.051+.034*De(u)),m=de(a,i-.004,c.z);for(let f=0;f<18;f++){let h=u+f*2.4,x=.095+.07*(.5+.5*De(f*4+u)),v=de(x*De(h)+d*.5,l*(.48+.48*zt(f*3.7))+.055,x*zt(h)-.042),z=c.clone().addScaledVector(v,.31);e.tube(m,z,.0038,.0024,6844732,4,!1);let S=.029+.012*(.5+.5*De(f*2.3+u));Su(e,o,z,v,de(S*zt(h),.012*De(f),-S*De(h)),de(.002,-.105,-.029),f%3?4807993:4875079,f%3?9281112:9218677,h)}for(let f of p){let h=c.clone().add(de(d*.36+.055*zt(f),.141,-.06+.033*De(f))),x=h.clone().add(de(.073*De(f)+d,l+.053*zt(4*f),-.084+.063*zt(f)));e.tube(m,h,.004,.003,7963731,5,!1),e.tube(h,x,.003,.002,9543773,5,!1),Y1(e,h,f,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;B3(e,o,x,de(.72*De(f),.61+.44*De(3*f),-.87),.037+.011*zt(7*f),v?r:n,f,v?5:8)}}for(let[a,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let p=m=>de(a+d*m+.024*De(m*6+a*4),1.205+.035*De(Sr*Math.min(1,m*5))-l*m,-8.185-.095*Math.min(1,m*5)-.012*De(m*7+a*9)),c=p(0);e.tube(de(a-.01,i-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let m=1;m<=u;m++){let f=m/u,h=p(f),x=m*2.4+a*31,v=m%2?1:-1;e.tube(c,h,.0034-.0016*f,.0032-.0018*f,7039551,4,!1);let z=(.066-.026*f)*(1+.16*De(x)),S=v*(.62+.34*De(x*1.7))*(1-.45*(m===u)),w=de(zt(S),-De(S),.16*De(x*2.3)).normalize(),g=de(.25*v*zt(x),.34+.16*De(x*3),-1).normalize(),M=g.clone().cross(w).normalize();M.y>0&&M.negate();let y=h.clone().addScaledVector(w,v*(.026-.012*f)).add(de(0,.006,-.012-.006*De(x)));D3(e,o,y,w,M,g,z,f>.8?6586943:m%2?2902581:4088640,f>.8?11846760:m%2?6061385:9415004,x),c=h}}return yu(e,t)}var yc={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function Eu(){let e=rs({lod:!0}),t=5260085,o=8743241;function n(a,l,d,u,p,c,m,f=0){let h=[];for(let v of[-1,1])for(let z of[-1,1])for(let S of[-1,1]){let w=z*p*.5,g=S*c*.5;h.push(de(a+v*u*.5,l+w*zt(f)-g*De(f),d+g*zt(f)+w*De(f)))}function x(v,z,S,w,g){let M=e.point(h[v],m,g),y=e.point(h[z],m,g);e.face(M,y,e.point(h[S],m,g),e.point(h[w],m,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let l of[-1,1]){let d=a+l*.857,u=2.815+.011*De(6*d);for(let p=0;p<5;p++){let c=p*13+d,m=d+(p-2)*.099,f=u+.009*zt(c*4),h=1.277+.012*De(c*7);n(m,f+h*.5,-7.854,.097,h,.061,r[(p+(l===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*De(7*x+c),z=f+(x%2?1.276:0),S=(x%2?-1:1)*(.062+.057*De(3*x+c)),w=-7.8856,g=e.point(de(v-.008,z,w),11442037),M=e.point(de(v+.006,z,w),11836280);e.face(g,M,e.point(de(v+.003,z+S,w),9011560))}}for(let p of[.19,1.071]){let c=u+p;n(d,c,-7.901,.5,.079,.039,7633766),n(d,c+.038,-7.926,.5,.009,.009,10921346),n(d-l*.117,c,-7.926,.31,.028,.011,t),e.tube(de(d-l*.267,c-.038,-7.92),de(d-l*.267,c+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(d-l*m,c,-7.935,.01,.01,.005,10059869,0,4)}}let i=ls.x;for(let a of[-1,1]){let l=i+.643*a;n(l,2.33,-7.837,.063,.394,.081,6902584),n(l,2.449,-8.046,.058,.062,.47,8020550,-ls.pitch),n(l,2.321,-8.036,.064,.063,.428,o,.56)}for(let a=0;a<10;a++){let l=i+(a-4.5)*.165,d=.011*zt(a*1.35)-.016*De(a*Sr/9);n(l,ls.y+d*.4,ls.z,.163,.044,.598+.016*De(a*3),[8744275,9599835,9008734][a%3],-ls.pitch)}n(i,2.373,-8.289,1.683,.079,.054,7757896),n(i,2.417,-8.302,1.695,.019,.058,10127725);for(let a of yc.x){n(a,.706,-7.806,.062,.3,.052,6046258),n(a,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,u=[];for(let p=0;p<=l;p++){let c=p/l*Sr/2,m=.232,f=.594+m*De(c),h=-7.826-.25*(1-zt(c)),x=de(0,.25*De(c),m*zt(c)).normalize(),v=.019+.007*R3(2*p/l-1);u.push([-1,1].map(z=>[-1,1].map(S=>de(a+S*d,f+z*v*x.y,h+z*v*x.z))))}for(let p=0;p<l;p++){let[c,m]=[u[p],u[p+1]],f=6440757,h=.62+.4*p/l,x=(v,z,S,w,g)=>e.face(e.point(v,f,g),e.point(z,f,g),e.point(S,f,g),e.point(w,f,g));x(c[0][0],c[0][1],m[0][0],m[0][1],1.25-h*.5),x(c[1][1],c[1][0],m[1][1],m[1][0],h),x(c[0][1],c[1][1],m[0][1],m[1][1],.88),x(c[1][0],c[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Bi=1e-4,Ln=48;function zu(e,t,o=[]){let n=new Int16Array(e*4);for(let a=0;a<e;a++)n[a*4+3]=1;let r=new Int8Array(e).fill(-1),i=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((d,u)=>{r[d]=l,i[d]=u})),t.forEach(({ids:a,at:l},d)=>{let u=a.map(l),p=0,c=0;for(let[y,s]of u)p=Math.max(p,y),c=Math.max(c,s);let m=new Float32Array(Ln).fill(-1),f=new Float32Array(Ln).fill(9),h=new Float32Array(Ln).fill(-9),x=(y,s)=>Math.min(Ln-1,Math.max(0,Math.floor(y/s*Ln))),v=(y,s)=>{let E=x(y,p),k=x(s,c);m[E]=Math.max(m[E],s),f[k]=Math.min(f[k],y),h[k]=Math.max(h[k],y)};for(let[y,s]of u)v(y,s);for(let y=0;y<o.length;y++){let s=o[y],E=o[y%3===2?y-2:y+1];if(s>E||r[s]!==d||r[E]!==d)continue;let[k,b]=u[i[s]],[T,A]=u[i[E]],D=Math.ceil(2*Ln*Math.max(Math.abs(T-k)/p,Math.abs(A-b)/c));for(let C=1;C<D;C++)v(k+(T-k)*C/D,b+(A-b)*C/D)}let z=y=>y.map((s,E)=>{let k=[y[E-1],s,y[E+1]].filter(b=>b!==void 0&&Math.abs(b-s)<.03);return k.reduce((b,T)=>b+T,0)/k.length}),S=z(m),w=z(f),g=z(h),M=(y,s,E)=>{let k=Math.min(Ln-1,Math.max(0,s/E*Ln-.5)),b=Math.floor(k),T=Math.min(Ln-1,b+1);return Math.abs(y[b]-y[T])>.05?y[x(s,E)]:y[b]+(y[T]-y[b])*(k-b)};u.forEach(([y,s],E)=>{let k=Math.max(0,Math.min(M(S,y,p)-s,y-M(w,s,c),M(g,s,c)-y)),b=a[E]*4;n[b]=y/Bi,n[b+1]=s/Bi,n[b+2]=k/Bi,n[b+3]=d+2})}),n}var C3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${Q1}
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
`;function ku(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Bi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=`varying highp vec4 vCloth;
`+C3+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-posts",e}var{sin:Mr,cos:da,PI:Au,min:Er,max:ha,abs:ma,hypot:Tu,asin:P3,floor:W3}=Math,wc=Au*2,bc=(e,t,o)=>{let n=Er(1,ha(0,(o-e)/(t-e)));return n*n*(3-2*n)},Ut={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},F3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ci=e=>{let t=Er(21.9999,ha(0,(e+2.75)/.25)),o=W3(t),n=t-o,r=u=>F3[Er(22,ha(0,u))],[i,a,l,d]=[r(o-1),r(o),r(o+1),r(o+2)];return a+.5*n*(l-i+n*(2*i-5*a+4*l-d+n*(3*(a-l)+d-i)))},Sc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Hn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},N3=(e,t,o)=>{let n=e-Ut.mid[0],r=o-Ut.mid[1],i=n*Ut.along[0]+r*Ut.along[1];return[i,n*Ut.across[0]+r*Ut.across[1]-Ut.off,t-Ci(i)]},Pi=(e,t,o)=>[Ut.mid[0]+e*Ut.along[0]+(t+Ut.off)*Ut.across[0],o+Ci(e),Ut.mid[1]+e*Ut.along[1]+(t+Ut.off)*Ut.across[1]];function Lu(e,t){let o=e.attributes.position,n=o.count,r=new Uint8Array(n),i=[];for(let a=0;a<n;a++){let[l,d,u]=N3(o.getX(a),o.getY(a),o.getZ(a));if(ma(l)>2.6||u<-.2||u>.075||ma(d)>.11)continue;let p=Sc[0];for(let v of Sc)ma(v[0]-l)<ma(p[0]-l)&&(p=v);let c=ma(l-p[0]),m=t(a),f=l>2.262||l<-2.475,h=(!m||f)&&Tu(d,u)<(f?.024:.0175),x=!m&&c<.034&&u>.004;if(h||x){r[a]=1;let v=Er(1,.0028/ha(1e-4,Tu(d,u))),z=c<(f?.3:.17)?p[0]+Math.sign(l-p[0])*Er(c,.016):l;o.setXYZ(a,...Pi(z,d*v,u*v))}else{let v=(1-bc(.013,.062,c))*(1-bc(-.08,-.165,u));if(v>0){let z=ha(-Hn.nip,Er(Hn.nip,d*.16));o.setXYZ(a,...Pi(l,d+(z-d)*v,u))}}!m&&c<(ma(l)>2.45?.07:.3)&&i.push(a)}return o.needsUpdate=!0,{strays:i,gone:r,thin:a=>{let l=a.array,d=[];for(let u=0;u<l.length;u+=3)r[l[u]]&&r[l[u+1]]&&r[l[u+2]]||d.push(l[u],l[u+1],l[u+2]);return new Te(new l.constructor(d),1)}}}var Ru=0,_u=1,O3=2,I3=3;function q3(){let e=Jr(),t=Hn.r,o=a=>{let l=a?14:6;Sc.forEach(([p,c,m],f)=>{e.id=f;let h=1+.05*Mr(f*5.1),x=da(c),v=Mr(c),z=da(m),S=Mr(m);e.shift=([M,y,s])=>{let E=M*x-s*v,k=M*v+s*x;return Pi(p+E,y*z-k*S,y*S+k*z+Ci(p)-Ci(p+E))};let w=Hn.head*h,g=a?[[w,1e-4],[w-6e-4,.004],[w-.0024,.0073],[w-.0054,.0094],[w-.0086,.0098],[w-.0118,.0088],[w-.0142,.007],[w-.0162,.0064],[w-.0184,.0067],[w-.022,.008],[.019,t],[.015,t],[Hn.crotch,t]]:[[w,1e-4],[w-.004,.0088],[w-.01,.0096],[w-.016,.0064],[Hn.crotch,t]];e.net(g.length-1,l,(M,y,s,E)=>{let[k,b]=g[E],T=M*wc;e.put([b*da(T),b*Mr(T),k],M,k,Ru)}),a&&e.net(3,l,(M,y,s,E)=>{let k=M*wc,b=t+[2e-4,.001,.001,2e-4][E];e.put([b*da(k),b*Mr(k),[.0108,.011,.0182,.0184][E]],M,E/3,O3)});for(let M of[-1,1]){let y=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],s=(E,k)=>{let b=Hn.crotch+(Hn.foot*h-Hn.crotch)*E,T=t*(1-.1*E)*(E>.9?Math.sqrt(ha(.1,1-((E-.9)/.108)**2)):1),A=.004+.003*bc(.55,1,E),D=P3(Er(.94,.003/T)),C=D+(Au-2*D)*k;return[T*da(C),M*(A+T*Mr(C)-.003),b]};e.net(y.length-1,a?10:4,(E,k,b,T)=>e.put(s(y[T],E),.5+M*(.05+.4*E),s(y[T],E)[2],Ru)),e.net(y.length-1,1,(E,k,b,T)=>e.put(s(y[T],E),E,s(y[T],E)[2],_u)),a&&e.net(1,10,(E,k)=>{let b=s(1,E),T=s(1,.5);e.put(k?[0,(b[1]+T[1])/2,b[2]-8e-4]:b,E,k,_u)})}}),e.shift=p=>p,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(p,c)=>{let m=Ut.end*(2*c-1),f=p*wc;e.put(Pi(m,Ut.r*da(f),Ut.r*Mr(f)),p,m,I3)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new Te(i.slice(0,n),1),far:new Te(i.slice(n),1)}}var G3=`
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
`;function Hu(e){let{geometry:t,near:o,far:n}=q3(),r=new Et({side:Ze,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{i.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+G3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let l=new He(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:o,far:n,on:"near"},l}var Wi=.5,rr=8;function V3(e,t,o){let[n,r,i]=t,a=Array.from({length:Math.ceil((o-r)/Wi)},()=>[]);for(let c=0;c<e.count;c++){let m=e.getY(c);if(m<=r||m>=o)continue;let f=e.getX(c),h=e.getZ(c);Math.hypot(f-n,h-i)<4&&a[Math.floor((m-r)/Wi)]?.push(f,h)}let l=[],d=n,u=i,p=1;return a.forEach((c,m)=>{for(let f=0;f<4;f++){let h=[];for(let z=0;z<c.length;z+=2)Math.hypot(c[z]-d,c[z+1]-u)<p*1.45+.08&&h.push(c[z],c[z+1]);if(h.length<16)return;let x=z=>{let S=h.filter((w,g)=>g%2===z).sort((w,g)=>w-g);return(S[Math.floor(S.length*.03)]+S[Math.floor(S.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let z=0;z<h.length;z+=2)v.push(Math.hypot(h[z]-d,h[z+1]-u));p=v.sort((z,S)=>z-S)[v.length>>1]}l.push([d,r+(m+.5)*Wi,u,p])}),l}function Du(e,t,o){let n=V3(e,t,o);if(n.length<4)return null;let[r,i]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([i[0],i[1]+Wi,i[2],i[3]*.8]);let a=[],l=[];return n.forEach(([d,u,p,c],m)=>{for(let f=0;f<rr;f++){let h=f/rr*Math.PI*2;if(a.push(d+c*Math.cos(h),u,p+c*Math.sin(h)),!m)continue;let x=(m-1)*rr+f,v=(m-1)*rr+(f+1)%rr;l.push(x,x+rr,v,v,x+rr,v+rr)}}),Cu("Trunk shade",a,l)}function Bu({garments:e,rest:t}){if(!e.length)return null;let o=[],n=[],r=new Set;for(let{patch:u,binding:p}of e){let{nx:c,ny:m}=u,f=o.length/3,h=new Set;for(let{id:x,keys:v,blend:z}of p)r.add(x),z>.3&&h.add(v[0]);o.push(...u.rest);for(let x=0;x<m-1;x++)for(let v=0;v<c-1;v++){let z=x*c+v;h.has(z)&&n.push(f+z,f+z+c,f+z+1,f+z+1,f+z+c,f+z+c+1)}}let i=t.length/3,a=[[],[]],l=1/0,d=-1/0;for(let u=0;u<i;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<i;u++){let p=t[u*3];!r.has(u)&&(p-l<.16||d-p<.16)&&a[p-l<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let p=S=>{let w=u.map(g=>t[g*3+S]).sort((g,M)=>g-M);return[w[Math.floor(w.length*.05)],w[Math.floor(w.length*.95)],w[0],w[w.length-1]]},[c,m]=p(0),[,,f,h]=p(1),[x,v]=p(2),z=o.length/3;for(let S of[f,h])o.push(c,S,x,m,S,x,m,S,v,c,S,v);for(let S=0;S<4;S++){let w=(S+1)%4;n.push(z+S,z+S+4,z+w,z+w,z+S+4,z+w+4)}n.push(z+4,z+7,z+5,z+5,z+7,z+6)}return Cu("Laundry shade",o,n)}function Cu(e,t,o){let n=new ot;n.setAttribute("position",new $e(t,3)),n.setIndex(o);let r=new He(n,new Et({colorWrite:!1,depthWrite:!1,side:Ze}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Pu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Wu=`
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
`;var Fu=`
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
`;var fs={tile:{value:null},on:{value:0}},U3=`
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
`,$3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function Nu(e,t){let o=ta(e,U3,t,"bark-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=ta(e,$3,t,"bark",n.texture);await e.compileAsync(r.scene,r.camera),fs.tile.value=r.paint(!0,t<1024?1:8).texture,n.dispose(),fs.on.value=1}var Ou=`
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
`;var us={tile:{value:null},on:{value:0}},j3=`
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
`,K3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Iu(e,t){let o=ta(e,j3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=ta(e,K3,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),us.tile.value=r.paint().texture,n.dispose(),us.on.value=1}function qu(e,t,o=0){let n=new Int32Array(t*t),r=n.length,i=0,a=0,l=0;for(;l<r;){for(;a<24;)i|=(e[o++]|0)<<24-a,a+=8;let d=i>>>28,u=l+16<r?l+16:r;for(i<<=4,a-=4;l<u;l++){let p=0,c;for(;a<24;)i|=(e[o++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~i))>=a;)for(p+=a,i=a=0;a<24;)i|=(e[o++]|0)<<24-a,a+=8;for(p+=c,i=i<<c<<1,a-=c+1;a<24;)i|=(e[o++]|0)<<24-a,a+=8;let m=d?p<<d|i>>>32-d:p;i<<=d,a-=d;let f=l%t;n[l]=(m&1?-(m+1>>1):m>>1)+(l<t?f?n[l-1]:0:f?n[l-1]+n[l-t]-n[l-t-1]:n[l-t])}}return n}function Gu(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=qu(n,o.island.N),i=qu(n,o.ground.N,o.island.bytes),a=({N:l,x0:d,z0:u,cw:p,ch:c},m)=>{let f=new Float32Array(r.length);for(let h=0;h<f.length;h++)f[h]=(r[h]+(m?m[h]:0))/o.scale;return{N:l,x0:d,z0:u,cw:p,ch:c,h:f}};return{island:a(o.island),ground:a(o.ground,i),profile:o.profile}}function Vu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!X3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function X3(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Uu=`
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
`;var Dn=.02,pa=9.8,$u=new Y(.84,.24,.485).normalize(),Y3=`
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
  }`,Z3=`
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
  }`,ju=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Q3=`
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
  }`,J3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${ju}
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
  }`,ev=`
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
  }`,tv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,ov=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,nv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,rv=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${ju}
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
  }`;function Ku({scene:e,camera:t,rand:o=Math.random}){let n=(q,O)=>q+(O-q)*o(),r=0,i=[0,1,2].map(()=>{let q={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:$u},uSea:{value:Dn},uWet:{value:1}},O=new He(new ot,new _t({uniforms:q,vertexShader:Y3,fragmentShader:Z3,side:Ze,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:q,leap:null}}),a=i[0].mesh,l=!1;function d(q){for(let O of i)O.mesh.geometry=q;l=!0}let u=new G1(1,1,1,48,8,!0),p=Array.from({length:6},()=>{let q={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:$u},uC:{value:new Y}},O=new He(u,new _t({uniforms:q,vertexShader:Q3,fragmentShader:J3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:q,t0:-1e9,life:1}}),c=new yi(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let q={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Y}},O=new He(c,new _t({uniforms:q,vertexShader:nv,fragmentShader:rv,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,O.renderOrder=-1,e.add(O),{mesh:O,u:q,t0:-1e9,life:1,r:.5}}),f=new Zn(1,1),h={value:1},x=Array.from({length:8},()=>{let q={uAge:{value:0},uOpacity:{value:.2},uDay:h},O=new He(f,new _t({uniforms:q,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:ov,transparent:!0,depthWrite:!1,fog:!1}));return O.visible=!1,O.frustumCulled=!1,e.add(O),{mesh:O,u:q,t0:-1e9,life:1.3,p:new Y,size:.4}}),v=160,z=new ot,S=new Float32Array(v*12),w=[];for(let q=0;q<v;q++){S.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],q*12);let O=q*4;w.push(O,O+1,O+2,O,O+2,O+3)}z.setAttribute("position",new Te(S,3)),z.setIndex(w),z.userData.dynamic=!0;let g=new Te(new Float32Array(v*12),3),M=new Te(new Float32Array(v*12),3),y=new Te(new Float32Array(v*4).fill(-1e9),1),s=new Te(new Float32Array(v*4),1);z.setAttribute("aP0",g),z.setAttribute("aV0",M),z.setAttribute("aT0",y),z.setAttribute("aSize",s);let E={uT:{value:0},uPx:{value:.001},uSea:{value:Dn}},k=new He(z,new _t({uniforms:E,vertexShader:ev,fragmentShader:tv,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));k.frustumCulled=!1,k.visible=!1,e.add(k);let b=0,T=-1;function A(q,O,j,ee=r){let ae=b;b=(b+1)%v;for(let ie=ae*4;ie<ae*4+4;ie++)g.setXYZ(ie,q.x,q.y,q.z),M.setXYZ(ie,O.x,O.y,O.z),y.setX(ie,ee),s.setX(ie,j);g.needsUpdate=M.needsUpdate=y.needsUpdate=s.needsUpdate=!0,T=Math.max(T,ee+1.7)}let D=null,C=0,H=[-1e9,-1e9,-1e9,-1e9];function R(q){D=q}let _=q=>q.reduce((O,j)=>r-j.t0>j.life?j:r-O.t0>r-j.t0?O:j,q[0]),L=new Y,B=new Y;function F(q,O,j,ee,ae=0){let ie=j?1+.6*ae:.45,xe=j?.8:.4,pe=_(p);pe.t0=r,pe.life=xe,pe.mesh.position.set(q,Dn-.01,O),pe.mesh.visible=!0,pe.u.uR0.value=j?.08:.04,pe.u.uR1.value=j?.15*ie:.08,pe.u.uH.value=j?n(.4,.52)*ie:n(.22,.3),pe.u.uSeed.value=o(),pe.u.uC.value.set(q,Dn,O);let Ee=_(m);Ee.t0=r,Ee.life=j?3.2:2,Ee.r=j?.55*ie:.3,Ee.mesh.position.set(q,Dn+.004,O),Ee.mesh.visible=!0,Ee.u.uSeed.value=o(),Ee.u.uC.value.set(q,Dn,O);let he=Math.round(j?n(22,34)*Math.min(ie,1.4):n(8,12)),Se=pe.u.uR1.value;for(let ge=0;ge<he;ge++){let ke=n(0,Math.PI*2),We=n(55,80)*Math.PI/180,Ae=j?n(1.5,3):n(1.1,2.2);L.set(q+Math.cos(ke)*Se*.8,Dn+n(.02,.12),O+Math.sin(ke)*Se*.8),B.set(Math.cos(ke)*Math.cos(We)*Ae+ee.x*.15,Math.sin(We)*Ae,Math.sin(ke)*Math.cos(We)*Ae+ee.z*.15),A(L,B,n(.015,.03),r+(j?.06:0)+n(0,.05))}if(j)for(let ge=0;ge<3;ge++){let ke=_(x);ke.t0=r+.05*ge,ke.life=n(1,1.5),ke.size=n(.35,.6)*ie,ke.p.set(q+n(-.15,.15),Dn+n(.1,.25),O+n(-.15,.15)),ke.u.uOpacity.value=n(.05,.1)}if(D){let ge=C;C=(C+1)%4,D[ge].set(q,O,0,j?1:.6),H[ge]=r}}let U=new xo,X=new xo,K=new Pe,oe=new Y(0,1,0),Q=new Y(0,0,1),J=new Y,se=new Y,te=new Y;function ne(q,O,j=n(0,Math.PI*2)){let ee=l&&i.find(Tt=>!Tt.leap);if(!ee)return!1;let ae=n(.5,.66),ie=n(.4,.75),xe=.55*ae,pe=ie+xe,Ee=Math.sqrt(2*pe/pa),he=2*Ee,Se=pa*Ee,ge=n(1.7,2.6),ke=ge/he,We=(Se-Math.sqrt(Se*Se-2*pa*xe))/pa,Ae=o()<.55?n(.6,1):n(0,.3);return ee.leap={t0:r,L:ae,dur:he,vy:Se,vh:ke,dir:new Y(Math.cos(j),0,Math.sin(j)),x0:q,z0:O,depth:xe,tOut:We,tIn:he-We,roll:(o()<.5?-1:1)*(.15+.75*Ae),slap:Ae,kick:o()<.5?-1:1,phase:n(0,6.28),crossed:0},ee.mesh.scale.setScalar(ae),ee.mesh.visible=!0,!0}let P=[];function Z(q){if(!l)return!1;let O=r,j=n(0,Math.PI*2),ee=null;for(let ae of q){let ie=ae===ee;ee=ae,ie||(j=n(0,Math.PI*2)),P.push({at:O,x:ae.x+(ie?n(-1.6,1.6):0),z:ae.z+(ie?n(-1.6,1.6):0),a:j+n(-.5,.5)}),O+=ie?n(.25,1.1):n(.4,2.2)}return!0}function N(q,O,j){return j.set(q.x0+q.dir.x*q.vh*O,Dn-q.depth+q.vy*O-.5*pa*O*O,q.z0+q.dir.z*q.vh*O)}function V(q,O){let j=q.leap,ee=r-j.t0,ae=q.u;if(ee>j.dur+.25){q.leap=null,q.mesh.visible=!1;return}N(j,ee,q.mesh.position);let ie=Math.max(0,ee-.05);se.set(j.dir.x*j.vh,j.vy-pa*ie,j.dir.z*j.vh),K.lookAt(se,J,oe),U.setFromRotationMatrix(K);let xe=Math.min(1,Math.max(0,(ee-j.tOut)/Math.max(j.tIn-j.tOut,.01)));U.multiply(X.setFromAxisAngle(Q,j.roll*(xe*xe*(3-2*xe)))),q.mesh.quaternion.copy(U);let pe=ee-j.tOut,Ee=ee<j.tOut?1:Math.exp(-Math.max(0,pe)/.12);j.phase+=O*(ee<j.tOut?8:5)*6.2832,ae.uPhase.value=j.phase,ae.uAmp.value=.1*Ee+.012,ae.uFlex.value=j.kick*.5*(.15*W(.55,.95,xe)-.1*Math.exp(-Math.max(0,pe)/.1)*(ee>j.tOut?1:0)),pe>0&&pe<.22&&o()<Math.min(1,O*50)&&(q.mesh.localToWorld(te.set(0,0,-.42)),A(te,se.clone().multiplyScalar(.5).add(B.set(n(-.4,.4),n(-.2,.5),n(-.4,.4))),n(.025,.045))),j.crossed===0&&ee>=j.tOut&&(j.crossed=1,N(j,j.tOut,L),F(L.x,L.z,!1,se)),j.crossed===1&&ee>=j.tIn&&(j.crossed=2,N(j,j.tIn,L),F(L.x,L.z,!0,se,j.slap))}function W(q,O,j){let ee=Math.min(1,Math.max(0,(j-q)/(O-q)));return ee*ee*(3-2*ee)}function I(q){r+=q;for(let O=P.length-1;O>=0;O--)if(r>=P[O].at){let j=P.splice(O,1)[0];ne(j.x,j.z,j.a)}for(let O of i)O.leap&&V(O,q);for(let O of p){let j=(r-O.t0)/O.life;O.mesh.visible=j>=0&&j<=1,O.mesh.visible&&(O.u.uAge.value=j)}for(let O of m){let j=(r-O.t0)/O.life;O.mesh.visible=j>=0&&j<=1,O.mesh.visible&&(O.u.uAge.value=j,O.mesh.scale.setScalar(2*O.r*(.45+.55*(1-Math.pow(1-Math.min(1,j*3),2)))))}for(let O of x){let j=(r-O.t0)/O.life;O.mesh.visible=j>=0&&j<=1,O.mesh.visible&&(O.u.uAge.value=j,O.mesh.position.copy(O.p).y+=.12*j*O.life,O.mesh.quaternion.copy(t.quaternion),O.mesh.scale.setScalar(O.size*(.7+.6*j)))}if(k.visible=r<T,E.uT.value=r,k.visible&&(E.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let O=0;O<4;O++){let j=r-H[O];j>4.5?D[O].w=0:D[O].z=j}}return{fish:a,fishes:i.map(q=>q.mesh),setBody:d,setRipples:R,setDay(q){h.value=q},start:ne,school:Z,update:I,splash:F,parts:{crowns:p,foams:m,mists:x,drops:k},get active(){return P.length>0||i.some(q=>q.leap)},get ready(){return l}}}var{sin:va,cos:ds,PI:xa,min:zr,max:kr,hypot:av,abs:Zu}=Math,Mc=2*xa,sv=(e,t,o)=>e+(t-e)*o;var go=6,ga=7,Xu=[.9,1.02,1.08,1.04,.92,.66],iv=.088,Yu={full:[0,3,1,4,0,2,5,go,go,go,go,go,ga,ga],light:[0,3,1,4,2,go,go,go,ga,ga]},cv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],lv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],fv=(e,t)=>{let o=e.length-1,n=zr(o-1e-6,kr(0,t*o)),r=Math.floor(n),i=n-r,a=l=>e[kr(0,zr(o,l))];return[0,1].map(l=>{let d=a(r-1)[l],u=a(r)[l],p=a(r+1)[l],c=a(r+2)[l];return .5*(2*u+(p-d)*i+(2*d-5*u+4*p-c)*i*i+(3*u-d-3*p+c)*i*i*i)})};function uv(e,t,o){let n=fv(t?lv:cv,o),r=(l,d)=>kr(0,1-Zu(o-l)/d),i=kr(0,zr(1,(n[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*ds(o*Mc*11)+(e===2?0:.1*r(.5,.06)):.016*ds(o*Mc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[n[0]*a,n[1]*a]}function dv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[]},n=(a,l,d,u,p)=>(a.pos.push(...l),a.nor.push(...d),a.part.push(...u),a.ink.push(...p),a.pos.length/3-1);e.forEach((a,l)=>{let d=l*7%10/10,u=(c,m)=>c.forEach(([f,h,x,v,z],S)=>{let w=c[kr(0,S-1)],g=c[zr(c.length-1,S+1)],M=-(g[1]-w[1])/(Zu(g[0]-w[0])+1e-6);for(let y=0;y<m;y++){let s=y/m*Mc,E=av(1,M),k=n(t,[h*ds(s),v+x*va(s),f],[ds(s)/E,va(s)/E,M/E],[l,0,d,a],z);if(S){let b=k-m,T=k-y+(y+1)%m;t.index.push(b,T-m,k,T-m,T,k)}}}),p=(c,m,f)=>c.forEach((h,x)=>{let v=n(t,[h[0]-m,h[1],h[2]],[0,1,0],[l,0,d,a],f);n(t,[h[0]+m,h[1]+m,h[2]],[0,1,0],[l,0,d,a],f),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let c=iv*Xu[a],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],f=m.map(x=>x*.42),h=Xu[a];u([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([x,v,z,S,w])=>[x*h,v*h,z*h,S*h,w]),8);for(let x of[-1,1]){p([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(z=>z*h)),42e-5*h,[.1,.075,.055]),p([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(z=>z*h)),.0011*h,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])p([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(z=>z.map(S=>S*h)),4e-4*h,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let S=[.34,.72,1],w=v?5e-4:-.0085,g=n(t,[x*.0028*h,.0016,w*h],[0,1,0],[l,x*(1+v),0,a],[0,0,0]),M=S.map(y=>Array.from({length:27},(s,E)=>{let[k,b]=uv(a,v,E/26).map(A=>A*y),T=.055*va(zr(1,k)*xa)+(v?0:.01);return n(t,[x*(.0028*h+k*c),.0016+T*c,w*h-b*c],[-x*.16*ds(zr(1,k)*xa),1,0],[l,x*(1+v),y,a],[k,b,E/26])}));for(let y=0;y<26;y++){t.index.push(g,M[0][y],M[0][y+1]);for(let s of[0,1])t.index.push(M[s][y],M[s+1][y],M[s][y+1],M[s][y+1],M[s+1][y],M[s+1][y+1])}}}else if(a===go){let c=[.016,.014,.013],m=[.62,.37,.03],f=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let h of[-1,1]){p([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((x,v)=>p([[h*.0045,-.004,x],[h*.0085,-.0075,x+.001+.002*v],[h*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:c));for(let x of[0,1])r(l,h,x,x?.0125:.0185,x?.0052:.0068,[h*.0052,.0062,x?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],m=[.02,.2,.52],f=[.012,.022,.03],h=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,f]];for(let v=0;v<=18;v++){let z=v/18;x.push([z*.078,sv(.0032,.0021,z**.6)*(1+.22*kr(0,z-.8)*5),.0024,-.0016*va(z*xa*.9)-.004*z*z,v%2?m:v%4?[.016,.11,.3]:f])}x.push([.08,3e-4,3e-4,-.004,f]),u(x,8);for(let v of[-1,1]){p([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,f);for(let z of[0,1])r(l,v,z,.064,z?.0185:.015,[v*.003,.0062,z?-.005:-.015],a,z?-.1:.1)}}});function r(a,l,d,u,p,c,m,f){let h=m===go?7:12,x=-1;for(let v=0;v<=h;v++){let z=v/h,S=p*(m===go?va(xa*(.08+.88*z))**.7:zr(1,.22+3.2*z)**.7*(1-kr(0,(z-.72)/.28)**2.2)**.5*(d?1-.25*z:.78+.22*z)),w=-f*u*z,g=[.38,-.62].map(M=>n(o,[c[0]+l*z*u,c[1]+.04*u*va(z*xa),c[2]+w-M*S],[0,1,0],[a,l*(1+d),z,m],[z*u,M*S,M>0?0:1]));x>=0&&o.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let i=a=>{let l=new ot;for(let[d,u,p]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(d,new $e(p,u));return l.setIndex(a.index),l.boundingSphere=new Mo(new Y,1e4),l};return{solid:i(t),clear:i(o)}}var mv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Qu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,hv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,pv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Qu}
${hv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),vv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Qu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ju({scene:e,phone:t=!1}){let o=t?Yu.light:Yu.full,n=o.length,r=Array.from({length:n},()=>new Rt),i=Array.from({length:n},()=>new Rt),a={value:0},l={value:1},{solid:d,clear:u}=dv(o),p={flyAt:{value:r},flyHow:{value:i},flyClock:a,flyAll:l},c=(v,z,S)=>{let w=new He(v,new _t({uniforms:p,vertexShader:mv(n),fragmentShader:z,side:Ze,fog:!1,...S}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},m=c(d,pv,{}),f=c(u,vv,{transparent:!0,depthWrite:!1});m.name="insects",f.name="insect_wings",f.renderOrder=3;let h=v=>o.flatMap((z,S)=>(v==="butterfly"?z<6:z===v)?[S]:[]);function x(v,z,S,w,g,M,y,s,E=1){r[v].set(z,S,w,g),i[v].set(M,y,s,E)}return{mesh:m,wings:f,roll:o,of:h,pose:x,at:r,how:i,clock:a,all:l,held:!1,away:v=>{i[v].w=0},show(){let v=l.value>0;m.visible=v&&i.some(z=>z.w>0),f.visible=v&&o.some((z,S)=>z>=go&&i[S].w>0)}}}var{sin:zo,cos:ar,PI:zc,min:xv,max:gv,abs:kc,hypot:ed,sqrt:od}=Math,ya=2*zc,yv=(e,t,o)=>e+(t-e)*o,Fi=[36,52],hn=.02,Tc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],wv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],bv=(e,t)=>{let o=e-xt.centre[0],n=t-xt.centre[1];return kc(o*xt.axis[0]+n*xt.axis[1])<5.5&&kc(n*xt.axis[0]-o*xt.axis[1])<2.4},td=[-.72,-.17];function nd(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of Tc){let i=[];for(let a=0;a<9e3&&i.length<r.pads;a++){let l=o()*ya,d=r.r*od(o()),u=r.at[0]+ar(l)*d*1.25,p=r.at[1]+zo(l)*d,c=o()*ya,m=o(),f=e(u,p);if(f==null||f<td[0]||f>td[1]||wv.some(([x,v,z])=>ed(u-x,p-v)<z)||bv(u,p))continue;let h=.085+.085*m**1.3;i.some(x=>ed(x[0]-u,x[2]-p)<.98*(x[3]+h))||i.push([u,f,p,h,c,m])}n.push(...i)}return{pads:n}}function rd(e,{level:t,time:o},n=!1){let r=nd(e).pads,i=[],a=[],l=[],d=[],u=n?16:22,p=(x,v,z)=>(i.push(...x),a.push(v[0],v[1]),l.push(...z),i.length/3-1);for(let[x,,v,z,S,w]of r){let g=w>.82?.02:.004,M=[0,.5,.86,1],y=i.length/3;M.forEach((s,E)=>{for(let k=0;k<=u;k++){let b=S+.2+(ya-.4)*k/u,T=1+.03*zo(b*5+w*30)+.02*zo(b*9),A=z*s*(E?T:0),D=E?1:0;p([x+ar(b)*A*D,hn+.007+g*s**4*(1+.5*zo(b*3+w*9))+.0025*s*s*zo(b*4+w*20),v+zo(b)*A*D],[x,v],[w*.9,(b-S)/ya,s])}});for(let s=0;s<M.length-1;s++)for(let E=0;E<u;E++){let k=y+s*(u+1)+E;s&&d.push(k,k+1,k+u+1),d.push(k+1,k+u+2,k+u+1)}}let c=r.filter((x,v)=>v%4===1&&x[5]<.8);c.forEach(([x,,v,z,S,w],g)=>{let M=S+3,y=x+ar(M)*z*1.05,s=v+zo(M)*z*1.05,E=.07+.02*(w*7.3%1),k=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([T,A,D,C,H],R)=>{for(let _=0;_<T;_++){let L=S+(_+R*.37)/T*ya,B=E*A,F=yv(1.35,D,k),U=ar(L),X=zo(L),K=i.length/3;for(let oe=0;oe<=3;oe++)for(let Q=-1;Q<=1;Q++){let J=oe/3,se=C/.024*.3*E*zo(zc*xv(1,.12+J*.8))**.8*(oe===3?.1:1)*Q,te=B*zo(F)*J+B*.22*J*J-B*.16*(1-kc(Q))*zo(zc*J);p([y+U*(B*ar(F)*J+.006)-X*se,hn+.012+.004*R+te,s+X*(B*ar(F)*J+.006)+U*se],[x,v],[H+w*.9,Q,J])}for(let oe=0;oe<3;oe++)for(let Q=0;Q<2;Q++){let J=K+oe*3+Q;d.push(J,J+1,J+3,J+1,J+4,J+3)}}}),k===1)for(let T=0;T<14;T++){let A=T*2.4,D=.004+.016*od(T/14),C=ar(A),H=zo(A),R=hn+.03+.014*(1-T/20),_=i.length/3;p([y+C*D*.5-H*.002,hn+.018,s+H*D*.5+C*.002],[x,v],[3,0,0]),p([y+C*D*.5+H*.002,hn+.018,s+H*D*.5-C*.002],[x,v],[3,0,0]),p([y+C*D*1.3,R,s+H*D*1.3],[x,v],[3,0,1]),d.push(_,_+1,_+2)}});let m=new ot;m.setAttribute("position",new $e(i,3)),m.setAttribute("floats",new $e(a,2)),m.setAttribute("made",new $e(l,3)),m.setIndex(d),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let f=new Et({side:Ze});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:o}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${hn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(hn-.05).toFixed(3)}, floats.y), smoothstep(${Fi[0].toFixed(1)}, ${Fi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",Sv)};let h=new He(m,f);return h.name="water_lilies",h.userData.pads=r.length,h.userData.flowers=c.length,m.computeBoundingSphere(),h}var Ec={toward:[-.866,-.5],run:1.02};function ad(e,{level:t},o=!1){let n=o?9:14,r=[],i=[],a=[];for(let[p,,c,m,f]of nd(e).pads){let h=gv(.03,hn-e(p,c)),x=h*Ec.run;for(let[v,z,S,w,g,M]of[[-.012,-.008,1.02,1.2,0,.34],[Ec.toward[0]*x,Ec.toward[1]*x,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let y=r.length/3,s=p+v,E=c+z,k=(b,T,A)=>{r.push(s+ar(T)*m*b,hn+.0035,E+zo(T)*m*b),i.push(g,A)};k(0,0,M);for(let[b,T]of[[S*.82,M],[S*w,0]])for(let A=0;A<n;A++)k(b,f+A/n*ya,T);for(let b=0;b<n;b++){let T=y+1+b,A=y+1+(b+1)%n;a.push(y,A,T,T,A,T+n,A,A+n,T+n)}}}let l=new ot;l.setAttribute("position",new $e(r,3)),l.setAttribute("shade",new $e(i,2)),l.setIndex(a),l.computeBoundingSphere();let d=new _t({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${hn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Fi[0]*.7).toFixed(1)}, ${Fi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new He(l,d);return u.name="lily_shade",u.renderOrder=2,u}var Sv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ms=.02,Rc=new Y(14,0,0),wa={c:new Y(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function sd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ba=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function Mv(e,t={},{side:o=Ze,blending:n=E1}={}){return new _t({uniforms:{uColor:{value:new Ie},uColor2:{value:new Ie},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function id({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:i=null,seed:a=Math.random()*1e9|0}){let l=sd(a),d=($,G)=>$+(G-$)*l(),u=0,p=new Y,c=new Y;function m($,G,re=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let ce=Math.atan2(p.x,p.z)+(l()-.5)*re,le=d($,G);return new Y(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let f=Ju({scene:e,phone:r}),h=f.of("butterfly").map($=>({id:$,ph:l()*10,pos:new Y,vel:new Y,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},z=()=>!1;function S($,G,re){for(let ce=0;ce<30;ce++){let le=$?new Y($.x+d(-re,re),0,$.z+d(-re,re)):new Y(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!($&&Math.hypot(le.x-$.x,le.z-$.z)<G)&&o(le.x,le.z)>.25&&!z(le.x,le.z))return le}return null}let w=!1,g=!1,M=d(15,35);function y($){let G=h[0],re=$?new Y($.x,0,$.z):S(m(5,8,.3),0,1.5);return re?(G.pos.set(re.x,o(re.x,re.z)+G.h,re.z),G.goal=S(re,1,3),g=!0,!0):!1}let s=($,G)=>($[0]-G[0])**2+($[1]-G[1])**2+($[2]-G[2])**2;function E($,G){let re=x.filter(ce=>ce[3]>1&&!h.some(le=>le!==$&&le.perch&&s(le.perch,ce)<.06));return re.length?($.perch=G||re[Math.floor(l()*re.length)],$.sat=0,$.stay=d(9,26),!0):!1}function k($,G,re,ce){let le=$.perch,me=c.set(le[0]-$.pos.x,0,le[2]-$.pos.z),ye=me.length(),Ke=le[1]+.012;if($.sat){$.sat+=G,$.pos.lerp(c.set(le[0],Ke,le[2]),Math.min(1,G*5));let Oe=.16+1.3*ba(-.1,.75,Math.sin(re*.55)+.35*Math.sin(re*1.9));$.open+=(Oe-$.open)*Math.min(1,G*3.2),($.sat>$.stay||t.position.distanceToSquared($.pos)<.12)&&($.perch=null,$.rest=0,$.goal=S($.pos,2,6)||S()||$.goal,$.vel.set(0,0,.6))}else{let Oe=Math.min(1.1,.25+ye*.9),wt=Math.atan2(me.z,me.x)+Math.min(1,ye)*(.8*Math.sin(re*.9)+.5*Math.sin(re*2.3));$.vel.lerp(c.set(Math.cos(wt)*Oe,0,Math.sin(wt)*Oe),Math.min(1,G*4)),ye<.25?($.pos.x+=(le[0]-$.pos.x)*Math.min(1,G*3.5),$.pos.z+=(le[2]-$.pos.z)*Math.min(1,G*3.5)):$.pos.addScaledVector($.vel,G);let mt=Ke+Math.min(.7,ye*.6)+.06*Math.sin(re*3.1)*Math.min(1,ye);$.pos.y+=(mt-$.pos.y)*Math.min(1,G*3),$.vel.lengthSq()>1e-4&&ye>.12&&($.yaw=Math.atan2(-$.vel.x,-$.vel.z)),$.open=.22+1.02*(.5+.5*Math.sin(re*24)),ye<.02&&Math.abs(Ke-$.pos.y)<.02&&($.sat=.001)}f.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.03*Math.sin(re*1.3),$.sat?.22:.1,$.open,ce)}let b=f.of(go).map($=>({id:$,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function T($){let G=$.to||x[Math.floor(l()*x.length)],re=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(l()*x.length)],me=s(le,G);me>.004&&!b.some(ye=>ye.to===le)&&(!re||me<s(re,G)&&l()<.85)&&(re=le)}$.from=G,$.to=re||G,$.t0=u,$.fly=.7+Math.sqrt(s($.from,$.to))/.85,$.hold=d(1.2,5)}function A(){if(!x.length||n&&!D){b.forEach($=>f.away($.id));return}for(let $ of b){(!$.to||u-$.t0>$.fly+$.hold)&&T($);let G=Math.min(1,(u-$.t0)/$.fly),re=ba(0,1,G),ce=Math.sin(G*Math.PI),le=u*1.7+$.ph,me=[0,1,2].map(Oe=>$.to[Oe]-$.from[Oe]),ye=G>=1,Ke=ye?.9*Math.sin(le*.8):0;if(G<.85&&me[0]*me[0]+me[2]*me[2]>1e-4){let Oe=Math.atan2(-me[0],-me[2]);$.yaw+=Math.atan2(Math.sin(Oe-$.yaw),Math.cos(Oe-$.yaw))*.12}f.pose($.id,$.from[0]+me[0]*re+.05*ce*Math.sin(le*3.1),$.from[1]+me[1]*re+.012+ce*(.07+.05*Math.sin(le*2.3)),$.from[2]+me[2]*re+.05*ce*Math.cos(le*2.7),$.yaw+Ke,.1*ce*Math.sin(le*3.1),ye?.35+.08*Math.sin(le*4):-.12,ye?0:1)}}let D=!1;function C($){if(w||(w=!0,h.forEach(G=>{let re=S();re&&(G.pos.set(re.x,o(re.x,re.z)+.85,re.z),G.goal=S(re,2,8))})),n&&!g){h.forEach(G=>f.away(G.id));return}if(!n&&u>=M){let G=h[Math.floor(l()*h.length)],re=S(m(4,9,.5),0,1.5);re&&(G.goal=re),M=u+d(30,70)}h.forEach((G,re)=>{if(!G.goal)return;let ce=u+G.ph,le=!n||G===h[0]||G.stay>1e5?1:0;if(G.perch){k(G,$,ce,le);return}let me=c.set(G.goal.x-G.pos.x,0,G.goal.z-G.pos.z),ye=me.length();if(ye<.6&&(G.rest+=$,G.rest>d(.5,3))){if(x.length&&l()<.3&&E(G))return;G.goal=l()<.75?S(G.pos,2,7)||G.goal:S()||G.goal,G.rest=0}let Ke=Math.atan2(me.z,me.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+re),Oe=(ye<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(G.vel.lerp(new Y(Math.cos(Ke)*Oe,0,Math.sin(Ke)*Oe),Math.min(1,$*3)),z(G.pos.x,G.pos.z)){let Vt=S();Vt&&(G.pos.set(Vt.x,o(Vt.x,Vt.z)+G.h,Vt.z),G.goal=S(Vt,2,8)||Vt)}else z(G.pos.x+G.vel.x*$,G.pos.z+G.vel.z*$)?(G.vel.multiplyScalar(-.6),G.goal=S(G.pos,2,7)||S()||G.goal):G.pos.addScaledVector(G.vel,$);z(G.goal.x,G.goal.z)&&(G.goal=S(G.pos,2,7)||S()||G.goal);let wt=Math.sin(ce*24)*(Math.sin(ce*.7+re)>-.55?1:.12),mt=o(G.pos.x,G.pos.z);!(mt>.1)&&G.goal&&(G.goal=S(G.pos,0,4)||S()),G.pos.y+=(Math.max(mt,.02)+G.h+.3*Math.sin(ce*.8+re)+.08*wt-G.pos.y)*Math.min(1,$*4),G.vel.lengthSq()>1e-6&&(G.yaw=Math.atan2(-G.vel.x,-G.vel.z)),G.open=.22+1.02*(.5+.5*wt),f.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.15*Math.sin(ce*1.7),.12,G.open,le)})}let H=f.of(ga).map($=>({id:$,pos:new Y,yaw:0,from:new Y,to:new Y,t0:0,hold:0})),R=null,_=d(8,18);function L(){t.getWorldDirection(p);let $=Tc.filter(({at:[G,re]})=>{let ce=G-t.position.x,le=re-t.position.z,me=Math.hypot(ce,le);return me>2&&me<24&&(ce*p.x+le*p.z)/me>.3});if($.length){let{at:[G,re]}=$[Math.floor(l()*$.length)];return new Y(G,ms,re)}for(let G=0;G<24;G++){let re=m(3,16,1.1),ce=o(re.x,re.z);if(ce>-.25&&ce<.18)return re.y=Math.max(ce,ms),re}return null}function B($){let G=$||L();if(!G)return!1;let re=l()<.6?1:2;return R={t0:u,dur:d(26,48),c:G,n:re},H.forEach((ce,le)=>{ce.from.set(G.x+d(-1,1),G.y+d(.9,1.4),G.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=u,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=re&&f.away(ce.id)}),!0}function F(){if(!R){!n&&u>=_&&!B()&&(_=u+10);return}let $=u-R.t0;if($>R.dur){R=null,H.forEach(G=>f.away(G.id)),_=u+d(14,40);return}H.forEach((G,re)=>{if(re>=R.n)return;let ce=(u-G.t0)/.45;if(ce>=1&&u-G.t0>.45+G.hold){G.from.copy(G.pos);let Ke=R.c;G.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),G.to.y=Math.max(o(G.to.x,G.to.z),ms)+d(.85,1.5),$>R.dur-2&&(G.to.y+=6),G.t0=u,G.hold=d(.5,2.2)}let le=ba(0,1,Math.min(1,ce));G.pos.lerpVectors(G.from,G.to,le),G.pos.y+=.02*Math.sin(u*7+re);let me=G.to.clone().sub(G.from);if(me.lengthSq()>1e-6){let Ke=Math.atan2(-me.x,-me.z);G.yaw+=Math.atan2(Math.sin(Ke-G.yaw),Math.cos(Ke-G.yaw))*.2}let ye=ce>0&&ce<1?Math.sin(ce*Math.PI):0;f.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.12*Math.sin(u*2.1+re)*(1-ye),-.3*ye,1,Math.max(0,Math.min(1,$/.8,(R.dur-$)/.8)))})}let U=Ku({scene:e,camera:t,rand:l}),X=d(4,7),K=new io,oe=new Pe,Q=new Y(10,ms+.4,0),J=($,G)=>{let re=o($,G);return re===0||re<-.2},se=[0,1,2,3,4,5,6,7].map($=>[7*Math.cos($*Math.PI/4),7*Math.sin($*Math.PI/4)]),te=[10.75,15.08],ne=$=>J($.x,$.z)&&Math.hypot($.x-te[0],$.z-te[1])>20&&se.every(([G,re])=>o($.x+G,$.z+re)<.05),P=$=>[0,1,2,3,4,5,6,7].some(G=>{let re=G*Math.PI/4;return[11,16,21].some(ce=>o($.x+Math.cos(re)*ce,$.z+Math.sin(re)*ce)>.05)});function Z(){for(let $=0;$<80;$++){let G=new Y(d(-40,62),ms+.4,d(-38,48)),re=G.distanceTo(t.position);if(K.containsPoint(G)&&re>8&&re<Q.distanceTo(t.position)+4&&ne(G)&&P(G))return G}for(let $=0;$<24;$++){let G=m(12,40,.8);if(ne(G))return G}return null}function N($){t.updateMatrixWorld(),oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),K.setFromProjectionMatrix(oe);let G=$||Z();if(!G)return!1;let re=l()<.35?1:l()<.55?2:3,ce=[G];for(let le=1;le<re;le++)ce.push(l()<.45?ce[le-1]:Z()||ce[le-1]);return U.school(ce)}let V=!1;function W($){if(V=$,$)for(let G of[...U.fishes,...Object.values(U.parts).flat().map(re=>re.mesh)])G&&(G.visible=!1)}function I($){V||(U.update($),!U.active&&!n&&u>=X&&(X=u+(N()?d(12,22):2)))}let q=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,O=Array.from({length:5},()=>{let $=Mv(q),G=new He(new Zn(.13,.21),$);return G.visible=!1,e.add(G),{l:G,m:$,st:null}}),j=d(4,10);function ee($){let G=O.find(me=>!me.st);if(!G)return;let re=d(0,Math.PI*2),ce=wa.r*Math.sqrt(l()),le=$||new Y(wa.c.x+Math.cos(re)*ce,d(wa.y0,wa.y1),wa.c.z+Math.sin(re)*ce);G.st={t0:u,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Le(d(.15,.45),d(-.15,.15)),landed:-1},G.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),G.l.visible=!0,G.l.position.copy(le)}function ae(){!n&&u>=j&&(t.position.distanceTo(wa.c)<70&&ee(),j=u+d(6,16)),O.forEach($=>{let G=$.st;if(!G)return;let re=u-G.t0;if(G.landed<0){let ce=G.p0.y-G.fall*re,le=G.p0.x+G.drift.x*re+G.sway*Math.sin(re*6.283/G.per+G.ph),me=G.p0.z+G.drift.y*re+G.sway*.6*Math.cos(re*6.283/G.per+G.ph),ye=o(le,me)+.03;$.l.position.set(le,Math.max(ce,ye),me),$.l.rotation.set(re*G.spin,re*G.spin*.7+G.ph,.9*Math.sin(re*6.283/G.per+G.ph)),ce<=ye&&(G.landed=u,$.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(u-G.landed)/6;$.m.uniforms.uAlpha.value=1-ba(.5,1,ce),ce>1&&($.st=null,$.l.visible=!1,$.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function xe(){let $=[],G=[],re=[],ce=[],le=[],me=Fe=>new Ie(Fe),ye=me("#f3f4f2"),Ke=me("#a4adb5"),Oe=me("#e9bd3c"),wt=me("#1c1c1c");function mt(Fe,vt,Zt,Ht){return $.push(Fe[0],Fe[1],Fe[2]),G.push(vt.r,vt.g,vt.b),re.push(Zt),ce.push(Ht[0],Ht[1],Ht[2]),$.length/3-1}function to(Fe,vt,Zt,Ht,Dt,Uo,So=12,un=10,jr=0){let li=$.length/3;for(let Xe=0;Xe<=un;Xe++){let Ho=Xe/un*Math.PI,$o=Math.cos(Ho),zn=Math.sin(Ho);for(let Kr=0;Kr<=So;Kr++){let Ja=Kr/So*Math.PI*2,jo=zn*Math.cos(Ja),rc=zn*Math.sin(Ja),p3=typeof Uo=="function"?Uo(jo,rc,$o):Uo,w1=1-jr*Math.max(0,-$o);mt([jo*Ht*w1,vt+rc*Dt*w1,Fe+$o*Zt],p3,-9,[jo/Ht,rc/Dt,$o/Zt].map((v3,R4,x3)=>v3/Math.hypot(...x3)))}}for(let Xe=0;Xe<un;Xe++)for(let Ho=0;Ho<So;Ho++){let $o=li+Xe*(So+1)+Ho,zn=$o+So+1;le.push($o,zn,$o+1,$o+1,zn,zn+1)}}to(0,0,.26,.062,.06,(Fe,vt)=>vt>.35&&Math.abs(Fe)<.85?Ke:ye,12,10,.45),to(.265,.04,.06,.042,.045,(Fe,vt,Zt)=>Zt>.2&&vt>.25&&Math.abs(Fe)>.55&&Math.abs(Fe)<.85?wt:ye,8,6),to(.345,.03,.05,.012,.016,Oe,6,5);{let Fe=$.length/3,vt=[0,1,0];mt([0,.012,-.18],ye,-9,vt),mt([-.065,.006,-.33],ye,-9,vt),mt([.065,.006,-.33],ye,-9,vt),mt([0,.006,-.315],ye,-9,vt),le.push(Fe,Fe+1,Fe+3,Fe,Fe+3,Fe+2)}let Vt=ie/2,ln=.36,ci=Fe=>Fe<ln?.06+.04*Fe/ln:.1-.62*(Fe-ln),Qa=Fe=>Fe<ln?-.12+.005*Fe/ln:-.115-.3*(Fe-ln);for(let Fe of[1,-1]){let vt=$.length/3,Zt=14;for(let Ht=0;Ht<=Zt;Ht++){let Dt=.05+(Vt-.05)*Ht/Zt,Uo=ci(Dt),So=Qa(Dt),un=Math.max(0,(Dt-(Vt-.16))/.16),jr=So+(Uo-So)*Math.pow(un,1.5)*.92;mt([Fe*Dt,.03,Uo],ye,Fe*Dt,[0,1,0]),mt([Fe*Dt,.03,jr],ye,Fe*Dt,[0,1,0])}for(let Ht=0;Ht<Zt;Ht++){let Dt=vt+2*Ht;le.push(Dt,Dt+1,Dt+2,Dt+1,Dt+3,Dt+2)}}for(let Fe=0;Fe<le.length;Fe+=3){let[vt,Zt,Ht]=[le[Fe],le[Fe+1],le[Fe+2]];if(re[vt]===-9)continue;let Dt=$[Zt*3]-$[vt*3],Uo=$[Zt*3+2]-$[vt*3+2],So=$[Ht*3]-$[vt*3],un=$[Ht*3+2]-$[vt*3+2];Uo*So-Dt*un<0&&(le[Fe+1]=Ht,le[Fe+2]=Zt)}let fn=new ot;return fn.setAttribute("position",new $e($,3)),fn.setAttribute("color",new $e(G,3)),fn.setAttribute("span",new $e(re,1)),fn.setAttribute("normal",new $e(ce,3)),fn.setIndex(le),fn.boundingSphere=new Mo(new Y,1),fn}let pe=`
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
    }`,Ee=`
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
    }`,he=xe(),Se=5,ge=new _t({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Y(.84,.24,.485).normalize()}},vertexShader:pe,fragmentShader:Ee,side:Ze,fog:!1}),ke=new Do;ke.visible=!1,e.add(ke);let We=Array.from({length:Se},()=>{let $=ge.clone(),G=new He(he,$);return G.frustumCulled=!1,ke.add(G),{g:G,m:$,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),Ae=null,Tt=d(6,12),Ye=new Y,vo=new Y,sn=new Y,cn=new Y,ve=new Y,Ge=new Y,lt=new Pe,yt=new Y(0,1,0),st=new xo,Mt=new Y(0,0,1);function Nt(){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let $=Rc.clone().sub(t.position).setY(0);$.lengthSq()<1&&$.copy(p),$.normalize();let G=new Y(-$.z,0,$.x),re=Rc.clone().addScaledVector($,d(80,110)).addScaledVector(G,d(-5,15)).setY(0),ce=l()<.35,le=Rc.clone().addScaledVector(G,ce?d(2,16):d(24,34)).addScaledVector($,d(-8,8)).setY(0),me=2+Math.floor(l()*(Se-2)),ye=re.distanceTo(le),Ke=G.clone().multiplyScalar(.12).addScaledVector($,-1).normalize(),Oe=d(3.4,4.4),wt=d(5,9);Ae={t0:u,n:me,from:re,mid:le,L1:ye,on:Ke,speed:Oe,hold:wt,h0:d(12,16),h1:d(9,13),dur:wt+3+(ye+60)/Oe},We.forEach((mt,to)=>{mt.g.visible=to<me,mt.r=d(5,10),mt.w=(l()<.75?1:-1)*d(6.5,8.5)/mt.r,mt.ph=d(0,6.28),mt.y=d(-2,2),mt.bout=u+d(0,6),mt.boutLen=d(1.6,3.2),mt.off=[d(-6,6),d(-6,6)]}),ke.visible=!0}function Ct($,G,re){let ce=G-Ae.hold,le=.3*G+(ce<=0?0:ce<6?Ae.speed*ce*ce/12:Ae.speed*(ce-3)),me=le<Ae.L1?Ae.from.clone().lerp(Ae.mid,le/Ae.L1):Ae.mid.clone().addScaledVector(Ae.on,le-Ae.L1),ye=Math.min(1,le/Ae.L1),Ke=Ae.h0+(Ae.h1-Ae.h0)*ye*ye*(3-2*ye),Oe=$.ph+$.w*G;return re.set(me.x+$.off[0]+$.r*Math.cos(Oe),Ke+$.y+.8*Math.sin(G*.4+$.ph),me.z+$.off[1]+$.r*Math.sin(Oe))}function tt(){if(!Ae)if(!n&&u>=Tt)Nt();else return;let $=u-Ae.t0;if($>Ae.dur){Ae=null,ke.visible=!1,Tt=u+d(25,50);return}for(let G=0;G<Ae.n;G++){let re=We[G];Ct(re,$,re.g.position),Ct(re,$-.1,Ye),Ct(re,$+.1,vo),Ge.subVectors(vo,Ye).multiplyScalar(5),sn.copy(vo).add(Ye).addScaledVector(re.g.position,-2).multiplyScalar(100),lt.lookAt(Ge,ve,yt),re.g.quaternion.setFromRotationMatrix(lt),cn.setFromMatrixColumn(lt,0),re.g.quaternion.multiply(st.setFromAxisAngle(Mt,-Math.atan2(sn.dot(cn),9.8))),re.g.scale.setScalar(Math.min(1.5,Math.max(1,re.g.position.distanceTo(t.position)/90))),u>re.bout+re.boutLen&&(re.bout=u+d(3,9),re.boutLen=d(1.4,3));let ce=ba(re.bout,re.bout+.3,u)*(1-ba(re.bout+re.boutLen-.3,re.bout+re.boutLen,u)),le=(u-re.bout)*2.6*6.283+re.flapPh,me=Math.sin(le);re.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+G)+ce*.48*me,re.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let $ of[f.mesh,f.wings])$.userData.soon=!0;function eo($){U.setRipples($)}let At=null,Lt=!1;function Pt(){let $=t.position,G=(!n||Lt)&&!V&&$.x>6&&$.x<39&&$.y<9&&Math.abs($.z)<18;if(!At&&G){let re=sd(361),ce=[];for(let me=0;me<(r?44:92);me++){let ye=12+17*re(),Ke=15*re()-8,Oe=o(ye,Ke);Oe>.2&&ce.push(ye,Oe+.33,Ke)}if(!ce.length)return;let le=new ot;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,At=new q1(le,new _t({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=G,At.material.uniforms.seconds.value=u)}function Wt($){f.held||(f.clock.value=u%512,C($),A(),F(),f.show())}function fe($){n||(u+=$),Pt(),Wt($),I(n?0:$),ae(),tt()}function Ve($,G){$==="seeds"?(Lt=!0,Pt()):$==="butterflies"?y(G&&new Y(...G)):$==="bees"?D=!0:$==="settle"?h.forEach((re,ce)=>{let le=x.filter(me=>me[3]>1)[ce*9+3];le&&(g=!0,re.goal=new Y(...le),re.pos.set(le[0],le[1]+.012,le[2]),re.yaw=ce*2.1,E(re,le),re.sat=.001,re.stay=1e6,re.pos.y=le[1])}):$==="dragonflies"?B(G&&new Y(...G)):$==="fish"?N(G&&new Y(...G)):$==="leaf"?ee(G&&new Y(...G)):$==="flock"&&Nt()}function qe($){u+=$,Pt(),Wt($),I($),ae(),tt()}return{update:fe,show:Ve,step:qe,setRipples:eo,setQuiet:W,setKeepOut($){z=$},setPerches($){x=$},insects:f,get t(){return u},leap:U,parts:{flies:h,darters:H,bees:b,fish:U.fish,leaves:O,flock:ke}}}var cd=`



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
 float crest=.5+.5*sin(.571*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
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
`;function Ni(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function Ev(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),i=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),a=Math.min(n.N-2,Math.floor(r)),l=Math.min(n.N-2,Math.floor(i)),d=r-a,u=i-l,p=n.h[l*n.N+a],c=n.h[l*n.N+a+1],m=n.h[(l+1)*n.N+a],f=n.h[(l+1)*n.N+a+1];return(p+(c-p)*d)*(1-u)+(m+(f-m)*d)*u}function ld(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(o.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,a,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(i.matrixWorld),a)r.y=Ni(r.y,o);else{let p=Ev(r.x,r.z,o);r.y+=Ni(p,o)-p}r.applyMatrix4(l),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}function fd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let o=366,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function r(l,d,u,p,c,m){t.beginPath(),t.moveTo(l,d),t.lineTo(u,p),t.lineWidth=c,t.strokeStyle=m,t.stroke()}function i(l,d,u,p,c){let m=Math.hypot(u-l,p-d),f=(n()-.5)*c*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(p-d,u-l));let h=v=>f*4*v*(1-v),x=47+n()*24;for(let v of[-1,1]){let z=v<0?1.21:.85,S=c*(.84+.26*n()),w=y=>S*Math.pow(Math.sin(Math.PI*Math.pow(y,.86)),.74)*(1.14-.28*y);t.beginPath(),t.moveTo(0,0);for(let y=1;y<=20;y++){let s=y/20;t.lineTo(s*m,h(s)+v*w(s)*(y%2?.95+n()*.05:1))}t.quadraticCurveTo(m*.5,f*2,-1,0);let g=t.createLinearGradient(0,0,m,0),M=(y,s,E)=>"rgb("+x*z*y+","+x*z*s+","+x*z*E+")";g.addColorStop(0,M(1.34,1.96,1.05)),g.addColorStop(.56,M(1.9,2.36,1.09)),g.addColorStop(1,M(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let y=0;y<17;y++){let s=n()*.8,E=v*c*n()*.8;r(s*m,h(s)+E,(s+.25)*m,h(s+.25)+E+v*c*.4,.8+n()*5,y%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let y=1;y<5;y++){let s=y*.15;t.beginPath(),t.moveTo(s*m,h(s)),t.quadraticCurveTo((s+.073)*m,h(s)+v*w(s)*.65,(s+.26)*m,h(s+.26)+v*w(s+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,f*2,m*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(n()-.5)*29,u=l%3===0?2:3,p=c=>96+d*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(p(c),c,p(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let m of c%2?[1,-1]:[-1,1]){let f=c/(u-1),h=166-66*f-n()*12,x=(1-.24*f)*(.86+.22*n());i(p(h),h,96+m*84*x,h-(18+26*n()+24*f)*x,(17+7*n())*(1-.16*f))}i(p(88),88,70+n()*52,6+n()*12,17+n()*7),t.restore()}let a=new gi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=mn,a.userData.bled=!0,a}var lo=512,zv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},kv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],ud=e=>e-lo*Math.round(e/lo);function Tv(e,t){let{ground:o,tones:n,knots:r,cracks:i,worn:a=0,bare:l}=zv[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=(f,h)=>f+(h-f)*u(),c=(f,h)=>{let x=h;for(let[v,z,S]of r){let w=ud(f-v)/(S*3.4),g=ud(h-z);x+=Math.sign(g||1)*S*1.05*Math.exp(-w*w)*Math.exp(-Math.abs(g)/(S*1.7))}return x},m=(f,h,x)=>{for(let v of[-lo,0,lo])for(let z of[-lo,0,lo])if(!(f.every(([S,w])=>S+v<-20||w+z<-20)||f.every(([S])=>S+v>lo+20)||f.every(([,S])=>S+z>lo+20))){e.beginPath(),f.forEach(([S,w],g)=>e.lineTo(S+v,w+z-h(g)/2));for(let S=f.length-1;S>=0;S--)e.lineTo(f[S][0]+v,f[S][1]+z+h(S)/2*x);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,lo,lo);for(let[f,h,x,v,z,S]of kv)for(let w=0;w<f;w++){let g=u()*lo,M=u()*lo,y=p(h,x),s=p(v,z),E=(u()-.5)*5,k=9;e.fillStyle=`rgba(${n[Math.floor(u()*n.length)]},${(S*p(.55,1)).toFixed(2)})`,m(Array.from({length:k+1},(b,T)=>{let A=g+(T/k-.5)*y;return[A,c(A,M+E*(T/k-.5))]}),b=>s*Math.sin(Math.PI*(.06+.88*b/k))**.6,1)}for(let f=0;f<a;f++){let h=u()*lo,x=u()*lo,v=p(40,120),z=p(3,14);for(let S=0;S<26;S++){let w=u()+u()-1,g=u()+u()-1,M=p(10,62)*(1-.5*Math.abs(g)),y=p(.5,1.7),s=h+w*v,E=x+g*z;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${p(.35,.8).toFixed(2)})`,m(Array.from({length:6},(k,b)=>[s+(b/5-.5)*M,E+(u()-.5)*.7]),k=>y*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[f,h,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+v*.4,h,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,h,x]of i){let v=0,z=26,S=Array.from({length:z+1},(g,M)=>{let y=f+(M/z-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[y,c(y,h+v+(M/z-.5)*9)]}),w=S.map((g,M)=>Math.max(.35,Math.sin(Math.PI*M/z)*p(.8,2.5)));m(S,g=>w[g],1)}}var _c={};function dd(e){if(_c[e])return _c[e];let t=document.createElement("canvas");t.width=t.height=lo,Tv(t.getContext("2d"),e);let o=_c[e]=new gi(t);return o.name="painted "+e,o.wrapS=o.wrapT=_1,o.colorSpace=mn,o}var Ac={full:-.095,phone:-.14},md=`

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
`;var{sin:bt,cos:vn,PI:vs,min:xs,max:qi,abs:Rv,exp:Gi,hypot:_v}=Math,Tr=vs*2,Lc=(e,t,o)=>e+(t-e)*o,Ii=(e,t,o)=>{let n=xs(1,qi(0,(o-e)/(t-e)));return n*n*(3-2*n)},Hc=e=>e-Tr*Math.round(e/Tr),hd=0,pd=1,Oi=2,hs=8,ps=9,Dc=10,Po=Yo.log.len/2,Av=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Sa={x:-.21,long:.22,wide:.56},Co={x:-.43,a:.98,r:.044,out:.036},Lv=(e,t)=>Gi(-(((e-Sa.x)/Sa.long)**4)-(t/Sa.wide)**4);function pn(e,t){t=Hc(t);let o=qi(0,e),n=xs(Po-e,Po+e),r=qi(0,-vn(t)),i=Lv(e,t),a=Yo.log.r+.01*o+.055*o*o+.026*r*r-.01*Ii(-.35,-.72,e);for(let[d,u,p]of Av)a+=u*Ii(.2,.76,e)**1.35*Gi(-((Hc(t-d)/p)**2));a+=.011*vn(t-.8)*(1-2.1*(e/Po)**2),a+=(1-i)*(.0048*bt(3*t+1.3+e*2.1)+.0036*bt(5*t-e*3.4)+.0042*bt(11*t+1.8*bt(e*5.1+t)+e*2.3)*(.55+.45*bt(e*6.3+t*3)))-.0065*i;let l=_v((e-Co.x)*.9,Hc(t-Co.a)*Yo.log.r)/.1;return a+=.03*Gi(-l*l),a-.009*Ii(.022,0,n)}var Hv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function vd(e,t,o){let n=o?38:8,r=o?64:16;e.id=0,e.net(n,r,(i,a)=>{let l=2*a-1,d=Po*(o?Math.sign(l)*(1-(1-Rv(l))**1.25):l),u=vs-i*Tr;e.put(t(d,u,pn(d,u)),d,u,hd)});for(let i of[-1,1])e.id=i<0?0:1,e.net(o?3:1,o?64:16,(a,l)=>{let d=a*Tr*i-vs,u=pn(i*Po,d)*l;e.put(t(i*(Po+.003*(1-l*l)),d,u),l,d,pd)});{let i=o?16:6,a=pn(Co.x,Co.a)-.04,l=new Y(...t(Co.x,Co.a,a)),d=new Y(...t(Co.x-.03,Co.a-.1,a+.1)).sub(l).normalize(),u=.04+Co.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Co.r],[u,Co.r-.004]],hd,i,m=>1+.05*bt(3*m+1)+.03*bt(5*m)),e.id=3;let[p,c]=Dv(d);e.net(o?2:1,i,(m,f)=>{let h=m*Tr,x=(Co.r-.004)*f*(1+.05*bt(3*h+1)+.03*bt(5*h)),v=l.clone().addScaledVector(d,u+.002*(1-f)).addScaledVector(p,vn(h)*x).addScaledVector(c,bt(h)*x);e.put(v.toArray(),f,h,pd+.5)})}o&&Hv.forEach(([i,a,l,d,u],p)=>{e.id=p;let c=5,m=20,f=v=>1+.13*bt(3*v+p*2.1)+.09*bt(5*v+p)+.05*bt(8*v+p*1.7),h=(v,z)=>{let S=z*f(v),w=qi(-Po+.004,xs(Po-.004,i+l*S*vn(v))),g=a+d*S*bt(v),M=u*(1-z**2.4)*(.8+.12*bt(w*61+p)+.12*bt(g*15+w*23))-.004*z**4;return[w,g,M]};e.net(c,m,(v,z)=>{let[S,w,g]=h(-v*Tr,z);e.put(t(S,w,pn(S,w)+g),1-z,oo(p*7.7+v*m),Oi)});let x=Math.round(20+200*l);for(let v=0;v<x;v++){let z=(v+.6*oo(v+p*31))/x*Tr,S=.72+.26*oo(v*3.1+p),[w,g,M]=h(z,S),y=pn(w,g)+M,s=.013+.014*oo(v*5.3+p*3),E=.0034+.0022*oo(v*9.1),k=new Y(...t(w,g,y-.002)),b=new Y(...t(w,g,y+.01)).sub(k).normalize(),T=new Y(...t(w+.012*vn(z),g+.05*bt(z),y)).sub(k).normalize(),A=b.clone().cross(T).normalize(),D=k.clone().addScaledVector(T,s*.78).addScaledVector(b,s*.55);D.y-=s*.3;let C=e.count;e.put(k.clone().addScaledVector(A,E).toArray(),.3,oo(v),Oi+.5),e.put(k.clone().addScaledVector(A,-E).toArray(),.3,oo(v),Oi+.5),e.put(D.toArray(),.95,oo(v),Oi+.5),e.index.push(C,C+1,C+2)}})}var Dv=e=>{let t=new Y(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Y().crossVectors(e,t)]};function xd(e,t,o){for(let r=0;r<7;r++){let i=-.55+2.7*(r/6)+.2*(oo(r)-.5),a=.13+.08*oo(r*3+1),l=.15+.07*oo(r*5+2),d=[vn(i),bt(i)],u=10,p=m=>{let f=t[0]+d[0]*a*m,h=t[1]+d[1]*a*m;return new Y(f,o(t[0],t[1])-.01+l*(1.62*m-1.02*m*m),h)};e.id=r;let c=new Y(-d[1],0,d[0]);for(let m of[-1,1])for(let f=1;f<=u;f++){let h=.1+.88*f/u,x=p(h),v=p(xs(1,h+.085)).sub(x),z=.056*bt(vs*xs(1,.18+.82*h))**.7+.004,S=e.count,w=x.clone().addScaledVector(c,m*z).addScaledVector(v,.9);w.y-=z*.3;let g=.5+.5*oo(f+r*11);e.put(x.toArray(),h,g*.55,ps),e.put(x.clone().add(v).toArray(),h,g*.7,ps),e.put(w.toArray(),h,g,ps),m<0?e.index.push(S,S+1,S+2):e.index.push(S+1,S,S+2)}}}function gd(e,t,o){t.forEach(([n,r,i,a,l,d],u)=>{for(let p=0;p<d;p++){let c=y=>oo(u*17.3+p*5.9+y),m=n+.05*(c(1)-.5),f=r+.05*(c(2)-.5),h=Math.atan2(a,i)+2.3*(c(3)-.5),x=l*1.3*(.5+.62*c(4)),v=x*(.22+.55*c(5)),z=.0044+.0034*c(6),S=h+1.57+.8*(c(7)-.5),w=o(m,f)-.008,g=e.count,M=(y,s,E,k)=>e.put([m+vn(h)*v*y+vn(S)*z*E*k,w+x*s,f+bt(h)*v*y+bt(S)*z*E*k],s,c(8),Dc);e.id=u+p;for(let[y,s,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let k of[-1,1])M(y,s,E,k);M(1,1-.12*c(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function yd(e,t,o){let n=new Y(-bt(t.rod.az),0,vn(t.rod.az)),r=o?8:4;t.rests.forEach((i,a)=>{let l=new Y(i.f,i.g+i.h,i.r),d=a?[-.055,.035]:[-.02,.03],u=i.h+.1,p=a?1:1.25,c=o?a?9:5:2,m=Array.from({length:c+1},(h,x)=>{let v=x/c,z=1-v,S=bt(vs*v)*u*.03;return[l.x+d[0]*z+S*bt(v*6+a*2),l.y-.01-u*z,l.z+d[1]*z+S*vn(v*5+a)]}),f=h=>1+(o?.16*Gi(-(((h-.46)/.05)**2))+.22*Ii(.86,1,h):0);e.id=10+a,e.cord(m,h=>Lc(.0148,.0112,h)*f(h),hs,r);for(let[h,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let z=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,M])=>{let y=l.clone().addScaledVector(n,h*g*v*p);return y.y+=M,y.toArray()});e.id=12+a*2+(h>0?1:0),e.cord(o?z:[z[0],z[2],z[4]],g=>Lc(.0104,.0064,g),hs,r);let S=new Y(...z[4]),w=S.clone().sub(new Y(...z[3])).normalize();o&&e.turned(S.toArray(),w.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],hs+.5,r)}if(a&&o){let x=new Y(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>Lc(.0075,.005,v),hs,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],hs+.5,6)}})}var wd=`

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
`;var{sin:sr,cos:Bc,tan:Bv,max:Wc,min:Cc,abs:Pc,hypot:Cv,atan2:Pv}=Math,Wv=(e,t,o)=>{let n=Cc(1,Wc(0,(o-e)/(t-e)));return n*n*(3-2*n)},no={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},bd=(e,t)=>{let o=0;for(let n of[-.034,0,.034])for(let r of[-.15,0,.15])o=Wc(o,pn(e+n,t+r)-.1*Pc(n)-.012*Pc(r));return o};function Fc(e,t,o){let n=(o-.5)*2*no.half+.03*Bc(t*9),r=Pc(n),i=Math.sign(n),a=no.from+no.wide*t+.012*sr(o*5.2+t*3)*(1-.4*t),l=Cc(t,1-t)<.004||Cc(o,1-o)<.004?-.0055:0,d=t*6.2832,u=i>0?1.1:3.4,p=Wv(.75,1.95,r),c=(.0022+.0165*p)*(.62*sr(d*3.35+u+.7*sr(d*1.3+u))+.38*sr(d*6.2+u*2+1.1*o)),m=.0046*sr(d*1.6+n*2.1)*sr(d*.9-n*1.7+1),f=.0105+.0125*p+c+m+l,h,x;if(r<=no.turn){let v=bd(a,n)+f;h=v*sr(n),x=v*Bc(n)}else{let v=bd(a,i*no.turn),z=(r-no.turn)*no.down;h=i*v*sr(no.turn)+i*f*(1+.5*p)+i*.05*z*z,x=v*Bc(no.turn)-z;let S=Pv(h,x),w=pn(a,S)+.005+Wc(0,f*.5),g=Cv(h,x);g<w&&(h*=w/g,x>0&&(x*=w/g))}return de(h,x+e.axisY+a*Bv(e.pitch),a)}var Fv=de(.8,.55,.24).normalize(),Sd=e=>{let t=e.dot(Fv)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:fo,cos:ko,PI:Md}=Math,Nc=24,Nv=5.5/Nc;function Ov({net:e,log:t}){let o=de(ko(e.up),fo(e.up),0),n=de(0,fo(t.pitch),ko(t.pitch));n.addScaledVector(o,-n.dot(o)).normalize();let r=de(e.butt.f,e.butt.y,e.butt.r),i=l=>r.clone().addScaledVector(o,l),a=e.hoop*.5;return{axis:o,across:n,normal:o.clone().cross(n),on:i,r:a,center:i(e.handle+a)}}var Iv=.33;function gs({axis:e,across:t,center:o,r:n},r,i){i=Math.max(0,i);let a=de(e.x,0,e.z).normalize(),l=Math.min(1,i*1.25),d=e.clone().lerp(a,l*l*(3-2*l)),u=n*(1-.1*i)*Math.sqrt(1-.972*i**3.2),p=o.clone().addScaledVector(d,u*ko(r)).addScaledVector(t,u*fo(r));return p.y-=Iv*i**.92+.01*fo(3*r+1)*i,p}function Ed(e,t){let o=Ov(t),{axis:n,across:r,normal:i,on:a,r:l,center:d}=o,{handle:u}=t.net,p=[.31,.56,.83],c=x=>.0065*fo(Md*x)*fo(3.1*x+.6),m=x=>{let v=fo(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let z=et*x,S=Math.round(x*10)%10,w=p.reduce((E,k,b)=>E+.0032*Math.exp(-(((v-k)/.03)**2))*(.45+.55*ko(z-b*2.2)),0),g=.0162-.0038*v+w,M=a((u+.02)*v).addScaledVector(r,g*ko(z)+c(v)).addScaledVector(i,g*fo(z)),y=.5*m(S*7.3)+.3*m(S*3.1+Math.floor(v*5+S*.37))+.2*m(S+Math.floor(v*13)*1.7),s=p.reduce((E,k,b)=>E+Math.exp(-(((v-k)/.022)**2))*Math.max(0,ko(z-b*2.2))**3,0);e.point(M,11039807,(.74+.46*y)*(1-.52*Math.min(1,s))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*Sd(r.clone().multiplyScalar(ko(z)).addScaledVector(i,fo(z))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(u-.125).addScaledVector(r,x*.012),a(u+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(u-.108+x*.006),a(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let z=et*v,S=-et*x,w=l+.0125*ko(S),g=d.clone().addScaledVector(n,w*ko(z)).addScaledVector(r,w*fo(z)).addScaledVector(i,.0125*fo(S)),M=.5+.5*fo(S*2+.7),y=m(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*M+.2*y)*Sd(n.clone().multiplyScalar(ko(S)*ko(z)).addScaledVector(r,ko(S)*fo(z)).addScaledVector(i,fo(S))))});let f=12;for(let x of[-1,1])for(let v=0;v<Nc;v++)e.grid(f,1,(z,S,w,g)=>{let M=et*(v/Nc+x*Nv*S),y=gs(o,M,S),s=gs(o,M+x*.04,Math.min(1,S+.02)).sub(gs(o,M,S-.02)).normalize(),E=de(y.x-d.x,.15,y.z-d.z).normalize(),k=s.clone().cross(E).normalize();y.addScaledVector(k,(z-.5)*.0044).addScaledVector(E,x*.001),g===0&&y.lerp(d.clone().addScaledVector(n,l*ko(M)).addScaledVector(r,l*fo(M)),.8),e.point(y,x>0?13216626:11242071,1-.34*S)},v%2?!1:[1,5]);let h=gs(o,0,1).add(gs(o,Md,1)).multiplyScalar(.5);e.blob(h.x,h.y+.004,h.z,.046,.008,.046,11769184,0,8)}var{sin:yo,cos:Qo}=Math,ys=-.23,zd=11102266,Rr=13933150,qv=6109732,Bn=14265176,Gv=7027234;function kd(e,t,o,n){let r=t.yaw+.27,i=t.f+.012,a=t.r-.095,l=o(i,a),d=(h,x,v)=>{let z=h*Qo(r)-v*yo(r),S=h*yo(r)+v*Qo(r);return de(i+z,l+x+z*Math.tan(t.tiltF)+S*Math.tan(t.tiltR),a+S)},u=(h,x)=>{let v=e.mark().vertex;x();for(let z=v;z<e.mark().vertex;z++)n[z]=[-1,h]},p=0;function c(h,x,v,z,S,w,g,{tilt:M=0,coat:y=null,far:s=!0}={}){let E=[],k=[z,S,w],b=k.indexOf(Math.max(z,S,w));y===null&&p++;for(let T of[-.5,.5])for(let A of[-.5,.5])for(let D of[-.5,.5])E.push(d(h+T*z*Qo(M)-A*S*yo(M),x+A*S*Qo(M)+T*z*yo(M),v+D*w));for(let[T,A,D,C,H]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[T,A,D,C].map(R=>{let _=e.point(E[R],g,H),L=[R&4?.5:-.5,R&2?.5:-.5,R&1?.5:-.5].map((B,F)=>B*k[F]);return n[_]=y===null?[L[b]-20-p*.37%5,L[0]+L[1]+L[2]-L[b]+p*.119]:[-1,y],_}),s)}let m=(h,x)=>[.176-yo(ys)*h+Qo(ys)*x,.216+Qo(ys)*h+yo(ys)*x],f=(h,x,v,z,S,w,g,M)=>c(...m(h,x),v,S,z,w,g,{tilt:ys,...M});c(0,.012,0,.3,.02,.508,qv),c(0,.15,0,.284,.01,.49,8015665);for(let h of[-1,1]){for(let x=0;x<2;x++)c(.151*h,.054+x*.1075,0,.02,.1055,.506,[10247989,zd][x]);c(0,.1075,.256*h,.29,.213,.02,10641976),c(.151*h,.2195,0,.027,.011,.536,Rr),c(0,.2195,.2565*h,.276,.011,.024,Rr);for(let x of[-1,1])for(let v=0;v<6;v++){let z=.0205+v*.0352;v%2?c(.1555*x,z,.2565*h,.0125,.0335,.0205,8145963,{far:!1}):c(.151*x,z,.261*h,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{c(.147*x,.0195,.2675*h,.034,.037,.003,Bn,{coat:2,far:!1}),c(.1625*x,.0195,.252*h,.003,.037,.034,Bn,{coat:2,far:!1})});c(.1625,.196,.165*h,.003,.036,.052,Bn,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*h-.028),d(.1665,.2205,.165*h+.028),.0062,.0062,Bn,8))}f(.15,0,0,.262,.014,.492,zd);for(let h of[-1,1]){f(.15,0,.2555*h,.3,.03,.025,Rr);for(let x of[.014,.286])f(x,.0165,.2505*h,.034,.003,.039,Bn,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,Rr),f(.2885,0,0,.023,.03,.488,Rr),u(3,()=>e.grid(12,6,(h,x)=>{let v=-h*et,z=(x-.5)*.172,S=.0105+.03*yo(Math.PI*x)**.55,w=.0062+.003*yo(Math.PI*x)**2,[g,M]=m(.158+1.5*w*Qo(v),S+w*yo(v));e.point(d(g,M,z),Gv,.92+.22*yo(v))}));for(let h of[-1,1])f(.158,.01,.086*h,.03,.006,.024,Bn,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,Bn,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Bn,8)}),f(.3,-.006,0,.026,.004,.034,Bn,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,Rr),c(-.02,.18,.136,.01,.05,.226,Rr);for(let[h,x,v,z]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let S=e.mark().vertex;e.grid(9,14,(w,g,M,y)=>{let[s,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][y],k=-w*et;e.point(d(h+s*Qo(k),E,x+s*yo(k)),y===3||y===4||y===5?v:y===9?3810327:z,.94+.1*Qo(k))}),e.tube(d(h+.046,.18,x),d(h+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([h,x],v)=>{let z=v===2?.03:.034,S=v===2?1.12:.92,w=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(w.length-1,10,(M,y,s,E)=>{let[k,b,T]=w[E],A=-M*et;e.point(d(h+S*k*Qo(A),.158+.0238*S+S*k*yo(A),z+S*b+.012),T,.96+.06*yo(A))});for(let M=g;M<e.mark().vertex;M++)n[M]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([h,x,v,z],S)=>{let w=(g,M,y)=>{let[s,E]=m(x+g,-.0112-M);return d(s,E,h+y)};e.tube(w(-.017,.004,0),w(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let M=-.9+g*.45,y=e.point(w(.01,.004,0),z,.82);e.point(w(.012-.036*Qo(M),.013+.005*(g%2),.038*yo(M)),z,1.12),e.point(w(.002,.006,.012*(g<2?-1:1)),z,.95),e.face(y,y+1,y+2,void 0,!1)}})}var Vv=`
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
`,ut={f:-1.21,r:-.865,halfF:.568,halfR:.824},Uv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},$v=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Oc=.235,_r=.0135;function Rd(e,t,o,n){let r=rs({lod:!0}),{sin:i,cos:a,hypot:l,min:d,max:u,exp:p,PI:c}=Math,m=[],f=(W,I,q,O)=>{let j=r.grid(W,I,q,O);return m.push([j,W,I]),j},h=(W,I)=>t(e.x+W,e.z+I),{hat:x,mug:v,kettle:z,book:S}=Uv,w=(W,I,q)=>{let O=d(1,u(0,(q-W)/(I-W)));return O*O*(3-2*O)},g=[o.kit.f+.012,o.kit.r-.095],M=o.kit.yaw+.27,y=(W,I)=>{let q=0;for(let[ie,xe,pe]of[x,v,z,S])q=u(q,1-w(pe,pe+.1,l(W-ie,I-xe)));let O=W-g[0],j=I-g[1],ee=O*a(M)+j*i(M),ae=j*a(M)-O*i(M);return u(q,1-w(0,.09,l(u(0,Math.abs(ee)-.165),u(0,Math.abs(ae)-.27))))},s=(W,I)=>{let q=1-y(W,I),O=d(ut.halfF-Math.abs(W-ut.f),ut.halfR-Math.abs(I-ut.r)),j=.0205+.0022*i(11*W+7*I)+.0016*i(17*I-9*W);for(let[ee,ae,ie,xe,pe,Ee]of $v){let he=ie-ee,Se=xe-ae,ge=l(he,Se),ke=((W-ee)*he+(I-ae)*Se)/(ge*ge),We=((W-ee)*Se-(I-ae)*he)/ge+.018*i(ke*5+ee*9);ke>-.15&&ke<1.15&&(j+=q*pe*p(-We*We/(Ee*Ee*(We>0?.6:1.5)))*i(c*d(1,u(0,(ke+.15)/1.3)))**.8)}return h(W,I)+j-.0095*(1-w(0,.055,O))};function E(W,I){let q=ut.f+ut.halfF*(2*I-1)+.03*(2*W-1)+.014*i(W*13+I*4),O=ut.r+ut.halfR*(2*W-1)-.03*(2*I-1)+.012*i(17*I+W*3),j=0,ee=(Oc-2*ut.halfF*(1-I)-2*ut.halfR*(1-W))/Math.SQRT2;if(ee>0){let ae=d(c,ee/_r),ie=_r*i(ae)-u(0,ee-c*_r),xe=ee-ie;j=_r*(1-a(ae))+.006*w(c*_r,.11,ee),q-=xe/Math.SQRT2,O-=xe/Math.SQRT2}return de(q,s(q,O)+j,O)}let k=[],b=(W,I)=>{let q=r.mark().vertex;I();for(let O=q;O<r.mark().vertex;O++)k[O]=[-1,W]};r.grid(28,40,(W,I)=>{k[r.point(E(W,I),16048049,.97+.03*i(9*W+I*7))]=[W,I]});for(let W of[0,1])for(let I=0;I<49;I++){let q=(I+.5)/49,O=.026+.007*i(I*17);r.grid(2,1,(j,ee)=>{let ae=E(q+(j-.5)*.0085*(1-.45*ee)+.004*i(I*5)*ee,W+(2*W-1)*O*ee);ae.y-=.007*ee,r.point(ae,I%3?14796439:12878945,1-.23*ee)})}let T=[0,.012],A=[0,.007];for(let W=1;W<30;W++)T.push(.012+.976*W/30);T.push(.988,1);for(let W=1;W<28;W++)A.push(.007+.986*W/28);A.push(.993,1),r.grid(A.length-1,T.length-1,(W,I,q,O)=>{let j=Fc(o.log,T[q],A[O]);k[r.point(j,16777215,1)]=[T[q]-3,A[O]]});for(let W of[0,1])for(let I=0;I<31;I++){let q=Fc(o.log,.012+.976*(I+.5)/31,W),O=W?1:-1;r.grid(1,2,(j,ee)=>{let ae=q.clone(),ie=j*et;ae.x+=O*(.003+.006*ee*i(I*7))+.0062*(1-.25*ee)*a(ie),ae.y+=.004-ee*(.05+.008*i(I*5)),ae.z+=.0072*(1-.25*ee)*i(ie)+.008*i(I*3)*ee,r.point(ae,I%4?15521448:6263440,1.04-.2*ee)})}let[D,C]=x,H=s(D,C),R=(h(D+.18,C)-h(D-.18,C))/.36,_=(h(D,C+.18)-h(D,C-.18))/.36;function L(W,I,q){let O=I*a(W),j=I*1.065*i(W);return de(D+O,H+q+O*R+j*_,C+j)}f(16,40,(W,I,q,O)=>{let j=et*W,ee=.233*I*(1+.029*i(3*j)+.016*a(5*j)),ae=.01+I*I*(.022+.019*i(2*j+.6)+.017*i(j*3));r.point(L(j,ee,ae),O===16?13080658:15779444,(O%2?.92:1)*(.88+.06*i(11*j)+.13*I)*(1-.24*w(.8,.52,I)*w(.44,.52,I))),k[r.mark().vertex-1]=[.233*I-9,1.2*W]});let B=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],F=0;f(B.length-1,36,(W,I,q,O)=>{let[j,ee]=B[O],ae=-et*W;!q&&O&&(F+=l(j-B[O-1][0],ee-B[O-1][1]));let ie=r.point(L(ae,j*(1+.027*i(3*ae)),ee+.003*a(2*ae)),O===1||O===2?9913399:15251816,.89+.085*i(ae*19)+.08*a(ae*5)+.1*I);O>2&&(k[ie]=[F-8.7,1.2*W])});for(let W of[-1,1])r.grid(7,2,(I,q)=>{let O=2.53+W*q*.42;r.point(L(O,.117+.021*(I-.5)+.062*q,.061-.017*q+.009*i(5*q)),11227201,.9+.17*i(q*4))});let[U,X]=v,K=s(U,X)-.002,oe=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];b(1,()=>{f(oe.length-1,28,(W,I,q,O)=>{let[j,ee]=oe[O],ae=-et*W;r.point(de(U+j*a(ae),K+ee,X+j*i(ae)),O>=11?9061660:O>=5&&O<=8?3431268:16773072,O<9?.96+.08*a(ae)+.04*i(ae):O<11?.7:.78+.16*a(ae))}),f(12,8,(W,I)=>{let q=I*3.5-.18,O=-W*et,j=.034+.0075*a(O);r.point(de(U+.0075*1.45*i(O),K+.058+j*a(q),X+.054+j*i(q)),16771013,.94+.08*a(O))})}),Kv(r,S,s,k),Ed(r,o),kd(r,o.kit,s,k),b(1,()=>Xv(r,f,z[0],s(z[0],z[1])-.002,z[1]));let Q=r.finish("Tea on the fishing bank"),J=Q.geometry.attributes.normal,se=new Y,te=new Y;for(let[W,I,q]of m)for(let O=0;O<=I;O++){let j=W+O*(q+1),ee=j+q;se.fromBufferAttribute(J,j).add(te.fromBufferAttribute(J,ee)).normalize(),J.setXYZ(j,se.x,se.y,se.z),J.setXYZ(ee,se.x,se.y,se.z)}Q.position.set(e.x,0,e.z),Q.castShadow=!0;let ne=new Float32Array(Q.geometry.attributes.position.count*2).fill(-1);k.forEach((W,I)=>ne.set(W,2*I)),Q.geometry.setAttribute("blanket",new Te(ne,2));let P=Q.material;n(P);let Z=P.onBeforeCompile,N=P.customProgramCacheKey.bind(P),V=(W,I,q)=>`near_=max(near_,1.-smoothstep(0.,${q.toFixed(3)},length(vBankAt-vec2(${W[0].toFixed(3)},${W[1].toFixed(3)}))-${I.toFixed(3)}));`;return P.onBeforeCompile=(W,I)=>{Z.call(P,W,I),W.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),W.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Vv+jv+W.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*ut.halfF).toFixed(3)},${(2*ut.halfR).toFixed(3)}); float crease=${Oc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(_r*1.6*Math.SQRT2).toFixed(4)},${(_r*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Oc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${V(x,.205,.085)} ${V(v,.05,.05)} ${V(z,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(q=>q.toFixed(3)).join(",")}); q=vec2((${a(M).toFixed(4)})*q.x+(${i(M).toFixed(4)})*q.y,(${a(M).toFixed(4)})*q.y-(${i(M).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${S[0].toFixed(3)},${S[1].toFixed(3)}); q=vec2((${a(Ma).toFixed(4)})*q.x+(${i(Ma).toFixed(4)})*q.y,(${a(Ma).toFixed(4)})*q.y-(${i(Ma).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},P.customProgramCacheKey=()=>N()+"-blanket",Q}var Td=(2*no.half-2*no.turn)*no.down+2*no.turn*.262,jv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${no.wide.toFixed(2)},${Td.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Td.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${no.wide.toFixed(2)}-m.x);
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
`,Ma=.62;function Kv(e,[t,o],n,r){let{sin:i,cos:a}=Math,l=a(Ma),d=i(Ma),u=(m,f,h)=>{let x=t+m*l-h*d,v=o+m*d+h*l;return de(x,n(t,o)+f,v)},p=(m,f)=>{let h=Math.abs(m);return[.08*m*(1-.03*h),f+.034*(1-h**1.7)-.004*h]},c=e.mark().vertex;e.grid(1,12,(m,f)=>{let[h,x]=p(2*m-1,.01);e.point(u(h,x,(f-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(f,h)=>{let[x,v]=p(m*(2*f-1),.01-.0032*h);e.point(u(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(f,h)=>{let[x,v]=p(.94*m*(2*f-1),.0068-.0062*h);e.point(u(x,Math.max(8e-4,v-.012*h*(1-(2*f-1)**2)),m*.0985),15917757,1-.22*h)}),e.grid(1,1,(f,h)=>{let x=m*(.36+.3*f),[v,z]=p(x,.0106);e.point(u(v,z,m*(h-.5)*.12),14267754,1)});for(let m=c;m<e.mark().vertex;m++)r[m]=[-1,0];e.grid(5,1,(m,f)=>e.point(u(.01+(m-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function Xv(e,t,o,n,r){let{sin:i,cos:a}=Math,l=15785138,d=3693920,u=7619623,p=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(p.length-1,32,(c,m,f,h)=>{let[x,v,z]=p[h],S=-c*et;e.point(de(o+x*a(S),n+v,r+x*i(S)),z,.97+.06*a(S)+.03*i(2*S))}),e.tube(de(o,n+.228,r),de(o,n+.256,r),.015,.019,u),e.blob(o,n+.261,r,.035,.015,.035,u),t(12,12,(c,m)=>{let f=c*et,h=.052-.032*m+.006*m**12;e.point(de(o-.091-.144*m+.69*h*i(f),n+.073+.13*m-.021*i(et*m)+.73*h*i(f),r+h*a(f)),m>.95?d:l,.98+.04*i(f))}),e.tube(de(o-.235,n+.203,r),de(o-.237,n+.205,r),.019,.019,3944484),t(28,8,(c,m)=>{let f=Math.PI*m,h=-et*c,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(de(o+a(h)*v,n+.15+(.209+v*i(h))*i(f),r+(.132+v*i(h))*a(f)),x?u:d,.95+.12*i(h))});for(let c of[-1,1])e.tube(de(o,n+.15,r+c*.131),de(o,n+.15,r+c*.143),.0115,.0095,d,8,!1)}var{sin:Ot,cos:ro,PI:Wo,min:Ui,max:Vc,abs:Ic}=Math,xn=Wo*2,ir=(e,t,o)=>new Y(e,t,o),$i=(e,t,o)=>e+(t-e)*o,Vi=3,qc=4,Yv=5,_d=6,Gc=7,Uc={r:.24,rim:.375,lid:.05,stakes:28,rows:29},cr=e=>{let t=e/Uc.rim;return $i(.176,.214,t)+.064*Ot(Wo*Ui(1,t**.8))**.9-.006};function Zv(e){let t=[],o=(d,u)=>{let p=0;for(let c=1.2;c<2.2;c+=.1)p=Vc(p,pn(d,u*c)*Ot(c));return u*p};for(let[d,u,p,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([o(d,u),d,u,.5*(oo(d*9)-.5),p,c]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Po+.03,.2,1,u,6]);let{f:n,r,halfF:i,halfR:a}=ut,l=.022;for(let[d,u,p]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[n-i-l,r+d*a,1,.2,p,7]:u===1?[n+d*i,r-a-l,.2,1,p,7]:[n+d*i,r+a+l,.1,-1,p,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*ro(d),e.creel.r+.205*Ot(d),ro(d),Ot(d),u,7]);return t}function Qv(e,t=()=>e.creel.y){let o=Jr(),n=e.log.pitch,r=ir(0,Ot(n),ro(n)),i=ir(0,ro(n),-Ot(n)),a=ir(0,e.log.axisY,0),l=(y,s,E)=>{let k=a.clone().addScaledVector(r,y).addScaledVector(i,E*ro(s));return k.x+=E*Ot(s),[k.x,k.y,k.z]},d=e.creel,u=ir(ro(d.yaw),Math.tan(d.tiltF),Ot(d.yaw)).normalize(),p=ir(-Ot(d.yaw),Math.tan(d.tiltR),ro(d.yaw)).normalize(),c=p.clone().cross(u).normalize(),m=u.clone().cross(c).normalize(),f=m.clone().cross(c),h=(y,s,E)=>{let k=ir(d.f,d.y,d.r).addScaledVector(m,s*ro(y)).addScaledVector(c,E).addScaledVector(f,s*Ot(y));return[k.x,k.y,k.z]},x=Math.atan2(-f.x*.85-f.z*-.3,-m.x*.85-m.z*-.3),v=y=>{vd(o,l,y),y&&(xd(o,[.265,-.61],t),gd(o,Zv(e),t)),yd(o,e,y);let{rim:s,stakes:E,rows:k}=Uc;o.id=0,o.net(y?6:3,y?28:12,(T,A)=>{let D=$i(.004,s,A);o.put(h(-T*xn,cr(D)-.0085,D),T,A,y?Yv:Vi+.5)});let b=T=>s+.01+Uc.lid*(1-(T/.222)**2);if(!y)o.net(3,12,(T,A)=>{let D=.226*(1-A);o.put(h(-T*xn,D,b(D)),T,A,Vi+.5)});else{let T=(s-.016)/k,A=2,D=2,C=(_,L,B,F,U,X)=>{o.id=_,o.net(A,F,(K,oe)=>{let Q=K*xn,J=ro(Wo*(E*K+_)),se=(oe-.5)*Wo,[te,ne,P,Z]=B,N=X*J;o.put(h(-Q,te(ne)+(P?N+.0052*ro(se):U*Ot(se)*.5),ne+(P?Ot(se)*U*.56:0)+(P?0:N+.005*ro(se))),K*te(ne)*xn,oe,Vi+.49*(.5+.5*J))})};for(let _=0;_<k;_++)C(_,0,[cr,.01+T*(_+.5),1,0],E*D,T,.0042);for(let _=0;_<E;_++){let L=-_/E*xn;o.id=_,o.cord(Array.from({length:6},(B,F)=>{let U=.004+(s-.004)*F/5;return h(L,cr(U),U)}),.004,qc,4)}for(let[_,L,B,F]of[[cr(s)-.001,s+.001,.0068,15],[.224,s+.014,.0056,14]])for(let U=0;U<3;U++)o.id=40+U,o.cord(Array.from({length:57},(X,K)=>{let oe=K/56*xn,Q=oe*F+U*xn/3;return h(-oe,_+B*.72*ro(Q),L+B*.72*Ot(Q))}),B*.78,qc,3);for(let _=0;_<12;_++){let L=.216-_*.0172;o.id=60+_,o.net(2,E*D,(B,F)=>{let U=B*xn,X=ro(Wo*(E*B+_)),K=(F-.5)*Wo,oe=Vc(.002,L+Ot(K)*.0098);o.put(h(U,oe,b(L)+.0034*X*Ui(1,L/.06)+.0046*ro(K)+(L-oe)*.3),B*L*xn,F,Vi+.49*(.5+.5*X))})}for(let _=0;_<2;_++)o.id=80+_,o.cord(Array.from({length:33},(L,B)=>{let F=B/32,U=.01+.056*Ot(Wo*F)**.62,X=(F-.5)*.17,K=F*26+_*Wo,oe=x+Wo/2,Q=.0052*ro(K),J=b(Ic(X))-.008+U+.0052*Ot(K);return h(oe+Math.atan2(Q,X),Math.hypot(X,Q),J)}),.0052,qc,5);let H=(_,L,B,F)=>{o.id=F;let U=_.length-1,X=0,K=_.map(oe=>ir(...oe));o.net(U,5,(oe,Q,J,se)=>{let te=K[Ui(U,se+1)].clone().sub(K[Vc(0,se-1)]).normalize(),ne=ir(d.f,d.y+.2,d.r),P=K[se].clone().sub(ne);P.addScaledVector(te,-P.dot(te)).normalize();let Z=te.clone().cross(P);!J&&se&&(X+=K[se].distanceTo(K[se-1]));let[N,V]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],W=K[se].clone().addScaledVector(Z,N*L).addScaledVector(P,V);o.put([W.x,W.y,W.z],X,N,B)})},R=[];for(let _=0;_<=26;_++){let L=$i(-.222,.222,_/26);R.push(h(L<0?x+Wo:x,Ic(L),b(Ic(L))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let L=s-_;R.push(h(x,cr(Ui(L,s))+(_<.005?.015:.0118)+(_>.11?.003:0),L))}H(R,.0135,_d,0);{let _=s-.063,L=cr(_)+.015,B=.0205/L,F=[[-B,-.0125],[B,-.0125],[B,.0125],[-B,.0125],[-B,-.0125]];o.id=0,o.cord(F.map(([U,X])=>h(x+U,L,_+X)),.0021,Gc,6),o.cord([[-B*.1,.0125],[0,0],[B*.05,-.014]].map(([U,X])=>h(x+U,L+.0022,_+X)),.0014,Gc,5)}H(Array.from({length:41},(_,L)=>{let B=L/40,F=x+$i(-1.62,1.5,B),U=s-.017-.225*Ot(Wo*B)**.75-.018*B;return h(F,cr(U)+.011+.006*Ot(Wo*B),U)}),.0125,_d,1);for(let[_,L]of[[x-1.62,s-.017],[x+1.5,s-.035]])o.id=1,o.cord(Array.from({length:17},(B,F)=>{let U=F/16*xn;return h(_+ro(U)*.0165/.22,cr(L)+.0125,L+Ot(U)*.0165)}),.0023,Gc,6)}};v(!0);let z=o.index.length;v(!1);let S=o.mesh("","",null,"","").geometry,w=S.attributes.made,g=S.attributes.normal;for(let y=0;y<w.count;y++)w.getZ(y)>=ps&&g.setXYZ(y,.46,.8,.39);let M=S.index.array;return{geometry:S,near:new Te(M.slice(0,z),1),far:new Te(M.slice(z),1)}}var Jv=` if (made.z > ${Dc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Ad(e,t,o,n,r={value:0}){let{geometry:i,near:a,far:l}=Qv(t,n),d=new Et({side:Ze,fog:!0});i.setIndex(a),d.name="log-and-creel",o(d);let u=d.onBeforeCompile,p=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(m,f)=>{u.call(d,m,f),m.uniforms.uTuftTime=r,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Jv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+e5+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>p()+"|log-and-creel";let c=new He(i,d);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:a,far:l,on:"near"},c}var e5=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${wd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var t5=e=>.8*Math.min(1,5/Math.max(e,.1)),Qe={x:42.45,z:-12.6},gn={x0:Qe.x-4.5,x1:Qe.x+9.5,z0:Qe.z-12,z1:Qe.z+12},ji=Yo.log.len/2,Qt={f:.42,r:.32,w:.28},Ea={f:2.6,r:.15,w:.45},ws=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,o5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Qe.x.toFixed(3)}, ${Qe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-ji).toFixed(3)}), vec2(0.0, ${ji.toFixed(3)})) - ${(Yo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ws(Tn.creel)}), dKit = length(q - ${ws(Tn.kit)});
  float dPath = stationSeg(q, vec2(${Qt.f}, 0.0), vec2(${Ea.f}, ${Ea.r})) - ${Ea.w};
  vec2 rug = abs(q - ${ws(ut)}) - vec2(${ut.halfF}, ${ut.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Qt.f}, ${-Qt.r}), vec2(${Qt.f}, ${Qt.r})) - ${Qt.w},
              min(dRug,min(dCreel - ${(Yo.creel.w/2+.02).toFixed(3)}, dKit - ${(Yo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Ar=(e,t,o,n,r,i)=>{let a=r-o,l=i-n,d=Math.max(0,Math.min(1,((e-o)*a+(t-n)*l)/(a*a+l*l)));return Math.hypot(e-o-a*d,t-n-l*d)};function Ki(e,t){let o=e-Qe.x,n=t-Qe.z,r=Ar(o,n,0,-ji,0,ji)-Yo.log.r-.04,i=Math.hypot(o-Tn.creel.f,n-Tn.creel.r),a=Math.hypot(o-Tn.kit.f,n-Tn.kit.r),l=Math.max(Math.abs(o-ut.f)-ut.halfF,Math.abs(n-ut.r)-ut.halfR),d=Ar(o,n,Qt.f,-Qt.r,Qt.f,Qt.r)-Qt.w;return{things:Math.min(r,i-Yo.creel.w/2-.02,l),feet:d,edge:Math.min(r-.75,Ar(o,n,Qt.f,0,Ea.f,Ea.r)-Ea.w,i-.6,a-.8,l-.28,Ar(o,n,-2.55,.32,-.08,.58)-.24)}}function n5(e,t){let o=Ar(e,t,Qt.f,-Qt.r,Qt.f,Qt.r)-Qt.w,n=Ar(e,t,-.21,.55,2.3,-.09)-.18,r=Ar(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(o,n,r)+.08)/.5)))}var r5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",Ld="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Hd="// STATION_ROOT_SCALE";function Dd({scene:e,light:t,water:o=.02,time:n={value:0}}){let r=(M,y,s)=>new Y(Qe.x+M,y,Qe.z+s),i=[],l=Math.ceil((gn.x1-gn.x0)/.5),d=Math.ceil((gn.z1-gn.z0)/.5),u=Array.from({length:l*d},()=>[]),p=(M,y)=>[Math.floor((M-gn.x0)/.5),Math.floor((y-gn.z0)/.5)];function c(M){let y=M.geometry.attributes.position,s=M.geometry.index;if(!y)return;M.updateWorldMatrix(!0,!1);let E=[new Y,new Y,new Y],k=s?s.count:y.count;for(let b=0;b<k;b+=3){for(let F=0;F<3;F++)E[F].fromBufferAttribute(y,s?s.getX(b+F):b+F).applyMatrix4(M.matrixWorld);let T=Math.min(E[0].x,E[1].x,E[2].x),A=Math.max(E[0].x,E[1].x,E[2].x),D=Math.min(E[0].z,E[1].z,E[2].z),C=Math.max(E[0].z,E[1].z,E[2].z);if(A<gn.x0||T>gn.x1||C<gn.z0||D>gn.z1)continue;let H=i.length;i.push(E.map(F=>[F.x,F.y,F.z]));let[R,_]=p(T,D),[L,B]=p(A,C);for(let F=Math.max(0,R);F<=Math.min(l-1,L);F++)for(let U=Math.max(0,_);U<=Math.min(d-1,B);U++)u[U*l+F].push(H)}}function m(M,y,s=!1){let[E,k]=p(M,y);if(E<0||k<0||E>=l||k>=d)return s?o:null;let b=-1/0,T=1/0,A=o;for(let D of u[k*l+E]){let[C,H,R]=i[D],_=(H[2]-R[2])*(C[0]-R[0])+(R[0]-H[0])*(C[2]-R[2]);if(Math.abs(_)>1e-12){let L=((H[2]-R[2])*(M-R[0])+(R[0]-H[0])*(y-R[2]))/_,B=((R[2]-C[2])*(M-R[0])+(C[0]-R[0])*(y-R[2]))/_,F=1-L-B;L>=-1e-6&&B>=-1e-6&&F>=-1e-6&&(b=Math.max(b,L*C[1]+B*H[1]+F*R[1]))}if(s)for(let L of i[D]){let B=(L[0]-M)**2+(L[2]-y)**2;B<T&&(T=B,A=L[1])}}return b>-1/0?b:s?A:null}let f=(M,y)=>m(M,y,!0),h=(M,y=16777215)=>{let s=new Et({map:M,color:y,side:Ze,fog:!0});return t(s),s},x=(M,y)=>{let s=[],E=[],k=[],b=[],T=new Y,A=new Xr;for(let R of y)R.updateMatrixWorld(!0),R.traverse(_=>{if(!_.isMesh)return;let{position:L,normal:B,color:F}=_.geometry.attributes,U=s.length/3,X=_.material.color;A.getNormalMatrix(_.matrixWorld);for(let K=0;K<L.count;K++)s.push(...T.fromBufferAttribute(L,K).applyMatrix4(_.matrixWorld)),E.push(...T.fromBufferAttribute(B,K).applyMatrix3(A).normalize()),k.push(X.r*(F?F.getX(K):1),X.g*(F?F.getY(K):1),X.b*(F?F.getZ(K):1));for(let K of _.geometry.index.array)b.push(U+K);_.geometry.dispose()});let D=new ot;D.setIndex(b),D.setAttribute("position",new $e(s,3)),D.setAttribute("normal",new $e(E,3)),D.setAttribute("color",new $e(k,3));let C=h(null);C.vertexColors=!0;let H=new He(D,C);return H.name=M,H},v=new Do;v.name="fishing_station";async function z(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let M=bf((_,L)=>f(Qe.x+_,Qe.z+L),o);v.add(g.seat=Ad(Qe,M,t,(_,L)=>f(Qe.x+_,Qe.z+L),n));let y=Ef(g.finish);y.draw((_,L)=>{let B=M.rod.at(_);return L.set(Qe.x+B.f,B.y,Qe.z+B.r)});let s=[[.1,.03],...Sf.map(_=>[_,Mf(_)+.004])].map(([_,L])=>{let B=M.rod.at(_);return r(B.f,B.y-L,B.r)}),E=new I1(new ot().setFromPoints([...s,...M.line.pts.map(_=>r(_.f,_.y,_.r))]),new O1({color:15920868,transparent:!0,opacity:.8,fog:!0})),k=r(M.line.pts[0].f,M.line.pts[0].y,M.line.pts[0].r),b=new Y;E.onBeforeRender=(_,L,B)=>{E.material.opacity=t5(b.setFromMatrixPosition(B.matrixWorld).distanceTo(k))};let T=new He(wf(12),new Et({color:16777215})),A=M.line.pts[1];T.scale.setScalar(lc),T.position.copy(r(A.f,A.y-yf*lc,A.r));let D=y.group.children[0];y.group.remove(D);let C=x("rod_fittings",[y.group,T]);for(let _ of[D,C])_.castShadow=!0;D.frustumCulled=!0,v.add(D,C,E),g.resting=[D,C,E];let H=[],R=[];for(let _ of i){let L=_.map(B=>n5(B[0]-Qe.x,B[2]-Qe.z));if(!(Math.max(...L)<.01&&!_.some(B=>Math.abs(B[0]-Qe.x)<2.2&&Math.abs(B[2]-Qe.z)<2.1)))for(let B=0;B<3;B++)H.push(_[B][0],_[B][1]+.012,_[B][2]),R.push(L[B])}if(H.length){let _=new ot;_.setAttribute("position",new $e(H,3)),_.setAttribute("aWorn",new $e(R,1)),_.computeVertexNormals();let L=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(L);let B=L.onBeforeCompile,F=L.customProgramCacheKey.bind(L);L.onBeforeCompile=(X,K)=>{B.call(L,X,K),X.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),X.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+X.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Qe.x},${Qe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ws(ut)}) - vec2(${ut.halfF},${ut.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ws(Tn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},L.customProgramCacheKey=()=>F()+"|worn";let U=new He(_,L);U.renderOrder=1,v.add(U)}return g.picnic=Rd(Qe,f,M,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=M,console.info(`station: seat ${M.seat.y.toFixed(2)} m (${(M.seat.y-f(Qe.x,Qe.z)).toFixed(2)} over the turf), log pitched ${(M.log.pitch*57.3).toFixed(1)} deg, net at ${(M.net.up*57.3).toFixed(0)} deg, rod ${(M.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),M}function S(M,y=()=>null){let s=0,E=(b,T)=>{if(!b||b.userData.station)return;b.userData.station=!0;let A=b.onBeforeCompile,D=b.customProgramCacheKey.bind(b);b.onBeforeCompile=(C,H)=>{A.call(b,C,H);for(let[R,_]of T){if(!C.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",b.name||b.type,R);continue}C.vertexShader=C.vertexShader.replace(R,R+_)}C.vertexShader=o5+C.vertexShader,T[0][0]===Hd&&C.fragmentShader?.includes("vEntryRest")&&(C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Qe.x}, ${Qe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},b.customProgramCacheKey=()=>D()+"|station",b.needsUpdate=!0,s++},k=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return M.traverse(b=>{if(!b.isMesh)return;let T=b.material?.name||"";if(/blade/i.test(T))for(let A of[b.material,y(b.material)])E(A,[[Hd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[r5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(T)&&(E(b.material,[[Ld,k]]),E(b.customDepthMaterial,[[Ld,k]]))}),s}let g={finish:{material:M=>new Et({...M,fog:!0}),light:t},sampleGround:c,build:z,clearMeadow:S,ground:f,turfAt:m,group:v,layout:null,resting:[],SEAT:Qe,footprint:{...Qe,rug:ut,creel:Tn.creel}};return g}var Bd=`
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
`;var{sin:Cd,cos:$c,tan:a5,abs:s5,min:Xi,max:i5}=Math,St=(e,t,o)=>new Y(e,t,o),za=.3176,Yi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Pd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Cn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},lr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},It={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Pn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},c5=90,l5=tr;function Wd(e=St(1,1,1),t=!1,o=()=>It.foot){let{piece:n,bolt:r,mesh:i}=oa(e,t,c5),a=St(1,0,0),l=St(0,$c(za),-Cd(za));Yi.forEach((c,m)=>n(1+m,St(-c.l+.004*m,c.y,c.z),St(c.l-.003*m,c.y,c.z),St(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(f,h,x,v)=>{let z=v>.3?m<2:v<-.3?m>0:!1,S=(h+c.t)/(2*c.t);return(z?1-.72*Xi(1,S*1.8):1)*(h>0?.72:1)}})),Pd.forEach((c,m)=>n(4+m,St(-c.l,c.y,c.z),St(c.l,c.y,c.z),l,c.w,c.t,{r:.014,rows:m?26:46,dark:(f,h,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let c of[-1,1]){let m=a5(za),f=h=>St(c*Cn.x,h,Cn.z0-m*1.013*h);n(c>0?7:8,f(Cn.y[0]),f(Cn.y[1]),a,Cn.w,Cn.t,{rows:14,r:.013,dark:(h,x,v,z,S)=>((Cn.y[0]+Cn.y[1])/2+v*$c(za)<-.1?.72:1)*(S<-.3||S>.3?1:.94)}),n(c>0?9:10,St(c*lr.x,lr.y,lr.z[0]),St(c*lr.x,lr.y,lr.z[1]),a,lr.w,lr.t,{rows:8,dark:()=>.62}),It.z.forEach(([h,x],v)=>{let z=M=>St(c*It.x,M,h+x*(It.from-M)),S=()=>{let M=It.foot;for(let y=0;y<4;y++)M=i5(It.foot-.6,Xi(It.foot,o(c*It.x,h+x*(It.from-M))-.05));return M},w=S(),g=z(It.top).distanceTo(z(w))/2;n(11+v*2+(c>0?0:1),z(It.top),z(w),a,It.w,It.t,{rows:8,r:.013,dark:(M,y,s)=>.66+.34*Xi(1,(s+g)/.1)})}),n(c>0?15:16,St(c*Pn.x,Pn.y,Pn.z[0]),St(c*Pn.x,Pn.y,Pn.z[1]),a,Pn.w,Pn.t,{rows:7,r:.01,caps:[0,0],dark:(h,x,v)=>.7+.3*Xi(1,(.2875-s5(v)-.055)/.05)})}let d=0,u=St(0,Cd(za),$c(za));for(let c of[-1,1]){for(let[m,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of f)r(St(c*(.872+.006*l5(d)),Yi[m].y+Yi[m].t-4e-4,Yi[m].z+h),St(0,1,0),d++);Pd.forEach((m,f)=>{for(let h of f<2?[-.055,.055]:[0])r(St(c*Cn.x,m.y,m.z).addScaledVector(l,h).addScaledVector(u,m.t-4e-4),u,d++)});for(let m of[-.288])for(let[f,h]of It.z)r(St(c*(It.x+It.w-4e-4),m,f+h*(It.from-m)),St(c,0,0),d++);for(let m of[-.119,.426])r(St(c*(It.x+It.w-4e-4),Pn.y,m),St(c,0,0),d++)}let p=i();return p.computeBoundingSphere(),p.boundingBox=new ft(St(-1.081,-.841,-.567),St(1.08,.839,.564)).applyMatrix4(new Pe().makeScale(1/e.x,1/e.y,1/e.z)),p}var Fd=na+`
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
`;function Nd(e,t,o,n,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Fd+n+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Lr,sin:ka,cos:Od,pow:Id,max:bs}=Math;function qd(e){let t=0;for(let o=0;o<e.count;o++){if(Lr(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),i=ht.x[n<0?0:1],a=ht.z[r<0?0:1];Lr(n-i)>.17||Lr(r-a)>.13||(e.setX(o,i+(n<0?.082:-.082)),e.setZ(o,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Gd(e,t,o){let a=[],l=[],d=[];function u(h,x,v,z,S){let w=h*e*.5,g=x*o*.5,M=Lr(w),y=Lr(g),s=.082,E=bs(0,M-e*.5+s),k=bs(0,y-o*.5+s),b=1-s/bs(s,Math.sqrt(E*E+k*k)),T=Math.exp(-10*(w-.034)*(w-.034)),A=Id(bs(0,x),6),D=(X,K)=>bs(0,1-Lr(w-X)/K),C=A*(.023*D(-.49,.094)+.012*D(-.254,.042)+.027*D(.49,.061)+.009*D(.394,.092)),H=.0029*ka(17*w+7*g)+.002*ka(4*w-22*g+.7),R=Id(Lr(h),6),_=t*.5-z+H-.007*T-.003*A-C*S,L=.0023*Od(32*w+3*g)+.003*ka(12*w+7*g),B=w-h*(v+E*b)-h*R*(.006+.008*Od(14*g)+.002*ka(19*g+_*74)),F=g-x*(v+k*b)-A*(.006+.01*T+L+C*S*.69);a.push(B,_,F);let U=(.94+.027*ka(16*w+3*x)+.034*ka(3*w-8*g)+T*.106)*(1-.27*C/.024)*(1+.092*S);return l.push(.52*U,.437*U,.32*U),a.length/3-1}for(let h=0;h<=16;h++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*h/16-1,.034,0,0);!x||!h||(x===1&&h===1||x===36&&h===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let p=[];for(let h=0;h<36;h++)p.push(h);for(let h=0;h<16;h++)p.push(h*37+36);for(let h=36;h>0;h--)p.push(592+h);for(let h=16;h>0;h--)p.push(h*37);let c=p;for(let[h,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let z=p.map(S=>u(2*(S%37)/36-1,2*Math.floor(S/37)/16-1,h,x,v));for(let S=0;S<z.length;S++){let w=(S+1)%z.length;d.push(c[S],c[w],z[S],c[w],z[w],z[S])}c=z}let m=u(0,0,0,t,0);for(let h=0;h<c.length;h++)d.push(c[h],c[(h+1)%c.length],m);let f=new ot;return f.setAttribute("position",new $e(a,3)),f.setAttribute("color",new $e(l,3)),f.setIndex(d),f.computeVertexNormals(),f}function Vd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=Xo(),n.vertexShader=`varying vec3 vStone;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vStone=position;`),n.fragmentShader=`varying vec3 vStone;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Ud=`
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
}`;var f5=`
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
}`,u5=`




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
}`;function Zi(e,t,o,n,r,i=null,a=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a&&(l.uniforms.uTimber=Jn(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+ra+er+Ud+u5+f5+`varying vec3 vPlank;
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
        }`)),a&&(l.uniforms.uGardenBrush=Xo()),i&&(l.uniforms.uSillFlowerDetail={value:i},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),l.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+l.fragmentShader),l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),l.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+l.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),l.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+n+l.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!i+"-"+a}var d5=`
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
`;function $d(e,t,o,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||wu(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:o,uSillWorldToLocal:{value:n}}),a.vertexShader=d5+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var Ta=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Hr=16,Jo={rect:{value:Array.from({length:Hr},()=>new Rt(0,0,-1,-1))},no:{value:new Float32Array(Hr)},span:{value:Array.from({length:4},()=>new Le(0,0))},kind:{value:new Float32Array(Hr)},n:0},Ss=[];function jd(e,t=!1,o=-3.52,n=1.47){if(Jo.n>=Hr)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Jo.n++};i<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>o?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<n?2:3),Ss.push(a),Ss.sort((l,d)=>l.wall-d.wall||l.no-d.no),Ss.forEach((l,d)=>{Jo.rect.value[d].fromArray(l.rect),Jo.kind.value[d]=l.kind,Jo.no.value[d]=l.no}),Jo.span.value.forEach((l,d)=>l.set(Ss.filter(u=>u.wall<d).length,Ss.filter(u=>u.wall<=d).length))}var Kd=`uniform vec4 uHwOpen[${Hr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Hr}], uHwOpenKind[${Hr}];
`,Xd=`{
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
}`,Yd=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Zd=`{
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
}`,Qd=`{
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
}`;var Jd=Eo.has("house");function em(e,t,o,n,r,i,a=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:us.tile,uTrowelOn:us.on,uChimneySun:o,uChimneyLive:i,uChimneyLit:{value:l(a?[103,106,98]:Jd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:Jd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Ta+(a?"":kf)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Qd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var tm=`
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
`;var Qi=4,Ji=[128,64],m5=.68,{min:Ms,max:jc}=Math;function h5(){let[e,t]=Ji,o=e*Qi,n=new Uint8Array(o*t*2),r=977,i=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<Qi;a++){let l=new Float32Array(e*t),d=new Float32Array(e*t),u=26,p=Array.from({length:u},(c,m)=>{let f=(m+.5)/u-.5;return{order:i(),x:.5+.54*f+.05*(i()-.5),h:(1-1.5*f*f)*(.48+.47*i()),lean:.32*f+.14*(i()-.5),w:.01+.007*i(),g:i()}}).sort((c,m)=>c.order-m.order);for(let c of p)for(let m=0;m<t;m++){let f=(m+.5)/t,h=f/c.h;if(h>=1)break;let x=(c.x+c.lean*h*h)*e,v=c.w*e*(1-h**2.2)*(.7+.3*Ms(1,h*4)),z=Ms(1,jc(0,(.06+.84*h)*(.72+.5*c.g)*(.35+.65*c.h/.9)));for(let S=jc(0,Math.floor(x-v-1));S<=Ms(e-1,Math.ceil(x+v+1));S++){let w=Ms(1,jc(0,v+.5-Math.abs(S+.5-x)))*Ms(1,.15+5*h),g=m*e+S;l[g]=l[g]*(1-w)+z*w,d[g]+=(1-d[g])*w}}for(let c=0;c<t;c++)for(let m=0;m<e;m++){let f=(c*o+a*e+m)*2;n[f]=Math.round(255*l[c*e+m]),n[f+1]=Math.round(255*d[c*e+m])}}return n}var Kc=null;function rm(){if(Kc)return Kc;let e=new Qr(h5(),Ji[0]*Qi,Ji[1],L1,di);return e.wrapS=e.wrapT=fi,e.magFilter=dn,e.minFilter=ui,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",Kc={value:e}}var Xc=.37,om=.145,nm=.56,Yc=2,am=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float t){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${om.toFixed(3)}/rate,${(Xc*Yc).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(Ji[0]/nm).toFixed(1)})+.2), lit=0.,left=1.,sway=sin(1.7*t+.9*p.x+.7*p.y);
  for(int k=${Yc-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/Yc).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/Xc).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${Xc.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${om.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${nm.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/Qi).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(.86+.28*h.y); left*=1.-s.y; if(left<.03)break;
  }
  float v=(lit+left*.54)*${(1/m5).toFixed(4)};
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v)),come);
}
`;var To={half:55,near:200,far:700},sm={tan:.012,max:.5},e0=e=>e.toFixed(4),Es="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",cm=`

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
 float shK=4096./uShSize.x,texM=${e0(2*To.half)}/uShSize.x,rFar=${e0(sm.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${e0(To.far-To.near)}*${e0(sm.tan)}/texM;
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
`,uo=or+wi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${cm}vec3 sceneShadeTint(float lit){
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
`,p5=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, float shade, float low, float furrow, float foot) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)); if (.66 * patches + .24 * (shade - .5) + .25 * low + .18 * (furrow - .5) < .33) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 8., 12.) + 7.), ragged = mossNoise(p * 38.);
  float bed = .66 * patches + .24 * lobes + .10 * ragged + .24 * (shade - .5) + .25 * low - .12 + .18 * (furrow - .5), on = smoothstep(.55, .70, bed) * .85;
  float fine = 1. - smoothstep(.002, .009, foot), clump = 1. - smoothstep(.010, .030, foot), tuft = .5 + (fine > 0. ? .62 * fine * (mossNoise(p * 210.) - .5) : 0.) + (clump > 0. ? .75 * clump * (mossNoise(p * 58.) - .5) : 0.), crown = smoothstep(.56, .86, bed + .10 * (lobes - .5));
  vec3 c = mix(vec3(.044, .058, .018), vec3(.190, .212, .056), clamp(.16 + .52 * crown + .62 * (tuft - .5), 0., 1.));
  return vec4(c * (.70 + .30 * smoothstep(.56, .68, bed)), on);
}
`,v5=`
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
`,im="vec3(.97815,0.,.20791)",zs=`
#ifdef SHADE_AT_POINTS
${or}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${cm}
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
`;function Ro(e,t,o,n,{wind:r=!1,turf:i=!1,glass:a=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:p=!1,skim:c=!1,trim:m=!1,leafy:f=!1,low:h=!1,houseCentre:x=null,bank:v=null,ground:z=null,sward:S=!1}={}){let w=!!e.userData.glints,g=e.onBeforeCompile,M=e.customProgramCacheKey.bind(e);e.onBeforeCompile=y=>{g(y),(i||d||m)&&(y.uniforms.uGardenBrush=Xo()),l&&(y.uniforms.uLimeTile=ea.lime),y.vertexShader=y.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(y.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m&&(y.uniforms.uHouseCentre={value:x},y.uniforms.uTimber=Jn()),i&&z&&Object.assign(y.uniforms,z.uniforms),S&&=!!(i&&z&&v),S&&(y.uniforms.uSward=rm()),i&&z&&v&&Object.assign(y.uniforms,{uSea:v.level,uBankTime:v.time});let s=c&&v;s&&Object.assign(y.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let E=i&&z&&!r;y.vertexShader=(E?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Es+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+y.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${E?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||c)&&(y.vertexShader=`uniform vec3 uSceneSun;
`+y.vertexShader),d&&(y.vertexShader=`varying vec3 vWoodRest;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),y.fragmentShader=`varying vec3 vWoodRest;
`+p5+v5+Ou+y.fragmentShader,y.uniforms.uBarkTile=fs.tile,y.uniforms.uBarkOn=fs.on);let k=i&&z?`uniform mat4 uShMatrix;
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
`:"",b=c?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",T=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${i||d||f||w?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&z?"apronShadow(vSceneGround)":c?"timberShadow()":d||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${S?"outgoingLight*=sward(vSceneGround,normalize(vSceneNormal),cameraPosition-vSceneWorld,uBankTime);":""}
   ${i&&z?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&z&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      if(beside>0.){ vec4 cushion=barkMoss(p,1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.7-.1*hand,3.9-.2*hand,vSceneWorld.y),mix(1.-splitBark.g,.58+.42*deep,hand),length(fwidth(p)));
        cushion.a*=mix(1.,.86+.14*deep,hand*smoothstep(1.5,2.6,vSceneWorld.y)); cushion.rgb*=mix(1.,barkRise,hand);
        float under=dot(outgoingLight,vec3(.3,.6,.1));
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+4.2*min(under,.30)),cushion.a*beside*.90);
        #ifdef USE_COLOR_ALPHA

        float sod=vSceneWorld.y<2.2?1.-vColor.a:0.;
        if(sod>.02){ float torn=mossNoise(p*vec3(15.,9.,15.)),nap=mossNoise(p*46.); sod=smoothstep(.36,.66,sod+.50*(torn-.5)+.22*(nap-.5));
          outgoingLight=mix(outgoingLight,mix(vec3(.088,.108,.026),vec3(.270,.312,.074),smoothstep(.22,.80,.55*nap+.45*torn)),.88*sod*beside); }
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${im})*sign(dot(sceneKey,${im}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:f?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${h?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${h?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&z?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
   ${m?`{ vec3 tn=normalize(vSceneNormal);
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
    ${Eo.has("house")?Yd:""}

    ${Zd}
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
   ${s?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,A=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";y.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?er+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Ei+Ta+bi+ef:"")+`
`+uo+(i&&z?Rn:"")+(i&&z&&v?uf:"")+(S?am:"")+(s?tm:"")+k+b+y.fragmentShader.replace(A,T+A)},e.customProgramCacheKey=()=>M()+"-scene-light-v713b-"+(l?"hw-":"")+(p?"stiff-":"")+(c?"skim-":"")+(f?"leafy-":"")+(h?"low-":"")+(w?"glints-":"")+(S?"sward-":"")+[r,i,a,l,d,u,m,!!z,!!(i&&z&&v)].join("-"),e.needsUpdate=!0}function lm(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var t0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,fm=uo.slice(uo.indexOf("vec3 sceneTurfTint("),uo.indexOf("float sceneFacing("));function um(e,t,o,n,r){let i=[],a=[],l=[],d=[],u=[-1,1],p=2477,c=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function m(f,h){let x=sf(f,h),v=Cf(f,h);if(x>.46||c()+.92*x>1.13*v-.28||aa(f,h,o,n)<.63)return;let z=e(f-.18,h)-e(f+.18,h),S=e(f,h-.18)-e(f,h+.18),w=Math.atan2(S,z),g=w+.8*(c()-.5),M=Math.cos(w),y=Math.sin(w),s=.62+.25*v+.36*c(),E=new Ie(6260064),k=new Ie(13752944).lerp(new Ie(10009956),c());for(let b=0;b<4;b++){let T=g+(b-1.5)*.69+.46*(c()-.5),A=Math.cos(T),D=Math.sin(T),C=(c()-.5)*.11,H=.039+.043*(b%2),R=f-M*H-y*C,_=h-y*H+M*C,L=e(R,_)-.017,B=s*(.094+.097*c()),F=s*(.154+.184*c()),U=s*(.009+.007*c()),X=(.95+.2*c())*B,K=Math.min(.57,Math.sqrt(2.2*X)),oe=k.clone().multiplyScalar(.85+.32*c()),Q=E.clone().lerp(oe,.26),J=E.clone().lerp(oe,.61),se=i.length/3,te=b%2?.6:-.6,ne=(P,Z,N,V,W)=>{let I=N+te*P*(1-W)*.28;i.push(R+A*P-D*I,L+Z+te*N,_+D*P+A*I);let q=N<0?.89:1.06;a.push(V.r*q,V.g*q,V.b),l.push(R,L,_,W*K)};for(let P of u)ne(0,0,P*U*.12,E,0);for(let P of u)ne(.23*F,.41*B,P*U*.89,Q,.33);for(let P of u)ne(.56*F,.755*B,P*U*.53,J,.66);ne(F,X,0,oe,1);for(let P=se;P<se+4;P+=2)d.push(P,P+2,P+1,P+1,P+2,P+3);d.push(se+4,se+6,se+5)}}if(r){let{N:f,x0:h,z0:x,cw:v,ch:z,h:S}=r,w=.0225;for(let g=0;g<f-1;g++)for(let M=0;M<f-1;M++){let y=M+f*g,s=S[y],E=S[y+1],k=S[y+f],b=h+(M+.5)*v,T=x+(g+.5)*z;s<w!=E<w&&m(b+v*(w-s)/(E-s),T),s<w!=k<w&&m(b,T+z*(w-s)/(k-s))}}return ks(i,a,l,d,t,"path_grass")}function ks(e,t,o,n,r,i,a=null){let l=new ot;l.setAttribute("position",new $e(e,3)),l.setAttribute("color",new $e(t,3)),l.setAttribute("baseAndT",new $e(o,4)),l.setIndex(n);let d=new Float32Array(e.length);for(let c=1;c<d.length;c+=3)d[c]=1;l.setAttribute("normal",new Te(d,3));let u=new Et({side:Ze,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let p=new He(l,u);return p.name=i,p}var{sin:Wn,cos:Dr,PI:dm,hypot:x5,sqrt:g5}=Math,Zc=2*dm,y5=[9,17],w5=[6,18],b5=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function S5([e,t,o,n]){let r=e?Lf:Af,i=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[i],l=r[i+1],d=x5(l[0]-a[0],l[1]-a[1])||1,u=o*(Tf(t*18,e)*.92+.2+n);return[a[0]-(l[1]-a[1])/d*u,a[1]+(l[0]-a[0])/d*u]}var Qc=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function mm(e,t,o=()=>!1,n=!1){let r=764,i=()=>{r=r+1831565813|0;let h=Math.imul(r^r>>>15,1|r);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},a=[],l=[],d=[],u=[],p=(h,x,v,z,S,w)=>(a.push(h,x,v),l.push(...z),d.push(...S,w),a.length/3-1),c=0,m=0;for(let h of b5){let[x,v]=S5(h),z=h[4],S=Math.round(z*z*(n?520:1050));for(let w=0;w<S;w++){let g=g5((w+.5)/S),M=w*2.39996+.5*i(),y=1+.22*Wn(3*M+x)+.12*Wn(5*M+v),s=x+z*g*y*Dr(M)*1.2,E=v+z*g*y*Wn(M),k=e(s,E);if(k==null||k<.1||o(s,E,.06))continue;let b=g<.8&&i()<.035,T=(b?.12:.02+.058*(1-g*g))*(.8+.4*i()),A=[s,k,E],D=i()*Zc,C=.86+.28*i(),H=i()<.1?1:0,R=.035*Dr(D),_=.035*Wn(D),L=s+R,B=k+T,F=E+_,U=p(s-.0022*Wn(D),k-.01,E+.0022*Dr(D),[.05,.11,.035],A,0),X=p(s+.0022*Wn(D),k-.01,E-.0022*Dr(D),[.05,.11,.035],A,0),K=p(L,B,F,[.17,.3,.09],A,.5);if(u.push(U,X,K),b){m++;let ne=.0125,P=3,Z=7,N=a.length/3;for(let V=0;V<=P;V++)for(let W=0;W<Z;W++){let I=V/P*dm*.92,q=W/Z*Zc+V*.45,O=ne*Wn(I+.06)*(1+.2*((W+V)%2)),j=V/P;p(L+O*Dr(q),B+ne*(1-Dr(I))-.004,F+O*Wn(q),[.52+.28*j,.42+.32*j,.36+.26*j],A,.5)}for(let V=0;V<P;V++)for(let W=0;W<Z;W++){let I=N+V*Z+W,q=N+V*Z+(W+1)%Z;u.push(I,q,I+Z,q,q+Z,I+Z)}continue}c++;let oe=(.036+.017*i())*(1-.18*g),Q=.1+.22*i(),J=[.145*C,.265*C,.052*C],se=[(.262+.07*H)*C,.425*C,(.09-.02*H)*C],te=[.42*C,.54*C,.22*C];for(let ne=0;ne<3;ne++){let P=D+ne/3*Zc+.12*(i()-.5),Z=Dr(P),N=Wn(P),V=(q,O,j,ee)=>p(L+oe*(Z*O-N*q),B+oe*j,F+oe*(N*O+Z*q),ee,A,.5),W=a.length/3,I=V(0,.52,Q*.52-.1,te);for(let[q,O]of Qc)V(q,O,Q*O+.22*Math.abs(q)-.16*O*O,O<.05?J:se);for(let q=0;q<Qc.length;q++)u.push(I,W+1+q,W+1+(q+1)%Qc.length)}}}let f=ks(a,l,d,u,t,"path_clover",n?w5:y5);return f.userData.leaves=c,f.userData.heads=m,f}var ur={x:-7.86,z:-19.78,half:[.622,2.778]};function M5(e,t){let o=e-ur.x,n=t-ur.z;return Math.hypot(a0(0,mr(.849*o+.529*n)-ur.half[0]),a0(0,mr(.529*o-.849*n)-ur.half[1]))}function E5(e,t,o){let n=M5(e,t),r=dr(1,a0(0,(o-.036)/.014));if(n<.01||n>.72||!r)return 0;for(let[i,a]of Hf)if((e-i)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*dr(1,n/.45))}var{min:dr,max:a0,abs:mr,sin:Br,cos:fr,sqrt:o0,PI:n0}=Math,z5=.62;function hm(e,t){return mr(e-_n.x)<_n.w/2+.2&&t>0||mr(e-1.466)<1.16&&t<-7?0:t>0&&dr(mr(e+1.921),mr(e-5.838))<.62?.55:1}var r0=[new Ie(6063680),new Ie(10011234)],Jc=[new Ie(7310652),new Ie(11979872)],k5=[new Ie(6457918),new Ie(9942611)],T5=[new Ie(9075524),new Ie(15519882)],R5=[28,44];function Ts(e,t){let o=[],n=[],r=[],i=[],a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function l(u,p,c,m,f,h,x,v,[z,S],w){let g=o.length/3,M=-f,y=m,s=.86+.28*a(),E=(T,A)=>{let D=v*T*T,C=x*A*(T<.01?.45:1),H=z.clone().lerp(S,T**1.2);o.push(u+m*D+M*C,p+h*T*(1-.13*T*v/h),c+f*D+y*C);let R=s*(A<0?.9:1.05)*(.78+.22*dr(1,T*2.4));n.push(H.r*R,H.g*R,H.b*R),r.push(u,p,c,T*w)},k=t?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[T,A]of k)E(T,-A),E(T,A);E(1,0);let b=g+k.length*2-2;for(let T=g;T<b;T+=2)i.push(T,T+2,T+1,T+1,T+2,T+3);i.push(b,b+2,b+1)}return{rand:a,blade:l,sown:(u,p,c=t?R5:null)=>{let m=ks(o,n,r,i,u,p,c),f=m.geometry.index;return m.userData.lod={near:f,far:new Te(new f.array.constructor(0),1),on:"near"},m}}}function pm(e,t,o,n=!1,r=!1,i=[]){let a=new Pe().fromArray(o).invert(),l=new Y,d=new Y,{rand:u,blade:p,sown:c}=Ts(4127,n),{x:[m,f],z:[h,x]}=ht;for(let[v,z,S,w,g,M,y]of[[m,x,1,0,0,1,f-m],[m,h,1,0,0,-1,f-m],[m,h,0,1,-1,0,x-h],[f,h,0,1,1,0,x-h]])for(let s=-.04;s<y+.04;s+=.06+.085*u()){let E=.5+.5*Br(s*2.1+v*3+z)*fr(s*.83+z*2+1),k=.015+.1*u()*u(),b=v+S*s+g*k,T=z+w*s+M*k,A=hm(b,T),D=u()>.34+.8*E,C=u()<.13,H=u()<.1,R=u();if(!A)continue;l.set(b,0,T).applyMatrix4(a);let _=e(l.x,l.z)+fc(l.x,e(l.x,l.z),l.z,o)-.03,L=D?.1+.07*u():A*(.17+.28*E*(.45+.55*u())),B=n||D?3:C?4:5;for(let F=0;F<B;F++){let U=((F+.5)/B-.5)*n0*.92+(u()-.5)*.35,X=g*fr(U)+S*Br(U),K=M*fr(U)+w*Br(U);d.set(X,0,K).transformDirection(a);let oe=H&&F===1,Q=L*(oe?1.45:.62+.55*u())*(C?.62:1),J=oe?.0045:C?.03+.014*u():.014+.013*u();p(l.x+(u()-.5)*.05*d.z,_,l.z-(u()-.5)*.05*d.x,d.x,d.z,Q,J*(n?C?.42:.62:1),Q*(oe?.22:C?.95:.34+.5*u()),oe?T5:R+.3*u()>.58?Jc:r0,dr(.42,o0(a0(.02,Q))*.62))}}for(let[v,z,S,w,g,M,y]of[[m,x,1,0,0,1,f-m],[m,h,1,0,0,-1,f-m],[m,h,0,1,-1,0,x-h],[f,h,0,1,1,0,x-h]]){let s=Math.round(y*(n?30:34));for(let E=0;E<s;E++){let k=-.5+(y+1)*u(),b=.1+z5*u(),T=v+S*k+g*b,A=z+w*k+M*b,D=2*n0*u(),C=u(),H=u(),R=u();if(!hm(T,A)||M>0&&mr(T-_n.x)<_n.w/2+.4+.5*b||M<0&&mr(T-1.466)<1.3)continue;l.set(T,0,A).applyMatrix4(a);let _=e(l.x,l.z),L=_+fc(l.x,_,l.z,o)-.03,B=(.13+.17*H)*(.7+.55*b);d.set(fr(D),0,Br(D)),p(l.x,L,l.z,d.x,d.z,B,(.015+.014*H)*(n?.55:1),B*(.25+.45*R),C>.55?Jc:r0,dr(.42,o0(B)*.62))}}if(r)for(let v=0,z=n?2600:4200;v<z;v++){let S=(2*u()-1)*(ur.half[0]+.8),w=(2*u()-1)*(ur.half[1]+.8),g=ur.x+.849*S+.529*w,M=ur.z+.529*S-.849*w,y=2*n0*u(),s=u(),E=u(),k=u(),b=e(g,M),T=E5(g,M,b);if(!T)continue;let A=T*(.1+.12*E);p(g,b-.012,M,fr(y),Br(y),A,(.0036+.0036*E)*(n?1.4:1),A*(.25+.5*k),s>.5?k5:r0,dr(.42,o0(A)*.62))}for(let[v,,z]of i)for(let S=0,w=n?30:46;S<w;S++){let g=2*n0*(S+u())/w,M=.08+.115*u()*u(),y=v+M*fr(g),s=z+M*Br(g),E=(.07+.12*u())*(1.1-1.6*(M-.08))*(.88+.24*fr(g-3.6)),k=u();p(y,e(y,s)-.03,s,fr(g+.5*(u()-.5)),Br(g+.5*(u()-.5)),E,(.004+.004*u())*(n?1.25:1),E*(.22+.5*u()),k>.55?Jc:r0,dr(.42,o0(E)*.62))}return c(t,"wall_grass")}var{hypot:Rs,min:Ra,max:_s,sqrt:_5}=Math,vm=[.866,.5],A5=[12,20],L5=[new Ie(6719546),new Ie(11848792)],H5=[new Ie(4154934),new Ie(8234579)],D5=[new Ie(8747584),new Ie(14206592)];function B5(e,t,o,n=.045){let r=[],i=new Float32Array(e.length/3).fill(NaN),a=d=>{if(i[d]!==i[d]){let u=e[d*3+1];i[d]=u>Bo[1]+1.2?9:u-(o(e[d*3],e[d*3+2])??u-9)}return i[d]},l=0;for(let d=0;d<t.length;d+=3){let u=[t[d],t[d+1],t[d+2]],p=u.map(a);if(Ra(...p)>.012||_s(...p)<.012)continue;let c=[];for(let M=0;M<3;M++){let y=u[M],s=u[(M+1)%3],E=p[M]-.012,k=p[(M+1)%3]-.012;if(E<0==k<0)continue;let b=E/(E-k);c.push([0,1,2].map(T=>e[y*3+T]+b*(e[s*3+T]-e[y*3+T])))}if(c.length<2)continue;let[m,f,h]=u.map(M=>[e[M*3],e[M*3+1],e[M*3+2]]),x=f.map((M,y)=>M-m[y]),v=h.map((M,y)=>M-m[y]),z=x[1]*v[2]-x[2]*v[1],S=x[0]*v[1]-x[1]*v[0],w=Rs(z,S);if(w<1e-9)continue;z/=w,S/=w;let g=Rs(c[1][0]-c[0][0],c[1][2]-c[0][2]);for(l+=g;l>=n;l-=n){let M=g?Ra(1,_s(0,1-l/g)):0;r.push([c[0][0]+M*(c[1][0]-c[0][0]),c[0][2]+M*(c[1][2]-c[0][2]),z,S])}}return r}function xm(e,t,o,n=!1){let{rand:r,blade:i,sown:a}=Ts(8271,n),l=B5(e.geometry.attributes.position.array,e.geometry.index.array,t,n?.085:.042);for(let[u,p,c,m]of l){let f=Rs(u-Bo[0],p-Bo[2]),h=Ra(1,_s(0,(f-.75)/.8)),x=c*vm[0]+m*vm[1],v=1+(r()<.45+.55*h?1:0)+(r()<.55*h?1:0);if(!(r()<.26*(1-h)))for(let z=0;z<v;z++){let S=.004+.05*r()*r(),w=.05*(r()-.5),g=u+c*S-m*w,M=p+m*S+c*w,y=t(g,M);if(y==null)continue;let s=r()<.16+.34*h?-1:1,E=(r()-.5)*1.5,k=Rs(s,E),b=(c*s-m*E)/k,T=(m*s+c*E)/k,A=(.06+.075*r()+.05*h*r())*(s<0?.85:1),D=(.0036+.0034*r())*(n?1.5:1);i(g,y-.012,M,b,T,A,D,A*(.3+.45*r()),r()<.05?D5:x+.5*(r()-.5)>.05?L5:H5,Ra(.3,_5(A)*.5))}}let d=a(o,"root_grass",A5);return d.userData.points=l.length,d}function gm(e,t){let o=e.geometry.attributes.position,n=e.geometry.attributes.color;for(let r=0;r<o.count;r++){let i=o.getY(r);if(i>Bo[1]+.9)continue;let a=t(o.getX(r),o.getZ(r));if(a==null)continue;let l=Ra(1,_s(0,(Rs(o.getX(r)-Bo[0],o.getZ(r)-Bo[2])-.5)/.6));n.setW(r,Ra(1,_s(0,(i-a)/(.13+.07*l))))}n.needsUpdate=!0}var wm=e=>[[8826192,13886588],[8102990,11850088]].map(([t,o])=>[new Ie(t).multiplyScalar(1+.5*e),new Ie(o).multiplyScalar(1+.7*e)]),C5=wm(1),P5=wm(.12),{min:ym,max:el,sin:W5,cos:F5,sqrt:N5,PI:O5}=Math,_a={f:[-3.1,3.2],r:[-3.2,2.6]};function I5(e,t,o){let{things:n,feet:r,edge:i}=Ki(e,t),a=ym(1,el(0,(o-.07)/.1));return n<.015||i>.16||!a?0:a*(.66+.34*ym(1,el(0,(i+.3)/.55)))*(r<0?.55:1)}function bm(e,t,o=!1){let{rand:n,blade:r,sown:i}=Ts(7841,!0),a=o?12500:24e3;for(let l=0;l<a;l++){let d=Qe.x+_a.f[0]+(_a.f[1]-_a.f[0])*n(),u=Qe.z+_a.r[0]+(_a.r[1]-_a.r[0])*n(),p=2*O5*n(),c=n(),m=n(),f=n(),h=n(),x=e(d,u),v=x==null?0:I5(d,u,x);if(!v||h>1.1-4*el(0,Ki(d,u).edge))continue;let z=v*(.065+.065*m);r(d,x-.006,u,F5(p),W5(p),z,(.004+.0036*m)*(o?1.6:1),z*(.22+.55*f),(Ki(d,u).edge<-.24+.16*h?C5:P5)[c>.45?0:1],.3*N5(z))}return i(t,"camp_grass")}var Sm=`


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
`;var q5=Eo.has("house"),Mm={front:4.24,rear:4.28};function Em(e,t,o,n,r,i,a){let l=u=>new t.Color(...u.map(p=>p/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:l(o.lit_srgb)},uFrontLit:{value:l(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:l(o.shade_srgb)},uRearShade:{value:l(o.rear_shade_srgb)},uPlasterMedian:{value:l(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:n,uPlasterLive:a,uLimeTile:ea.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Jo.rect,uHwOpenSpan:Jo.span,uHwOpenNo:Jo.no,uHwOpenKind:Jo.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ei+bi+Ta+Kd+ra+Sm+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Xd}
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
      ${q5?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Mm.rear},${Mm.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var G5={z:.958,top:4.55},V5={z:.99,top:4.538};function zm({v:e,tri:t,grain:o}){let n=Qn[0],r=(n.x[0]+n.x[1])/2,i=9794382,a=7096885,l=(m,f,h,x,v)=>{t(m,f,h,v),t(m,h,x,v)};function d(m,f,h,x,v,z,S,w,g,M,y=!1){let s=b=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,A])=>{let D=T*v/2,C=A*z/2,H=m(f+D,h+C,x+b);return H.uv=y?[C+h,D+f+b,.8]:[D+f,C+h+b,.8],H}),E=s(0),k=s(S);o(b=>b.uv),l(...k,w),l(...E.slice().reverse(),g);for(let b=0;b<4;b++){let T=(b+1)%4;l(E[b],E[T],k[T],k[b],b===2?M:g)}o(null)}function u(m,f){let h=-6.91+.558*f,x=4.218,v=.683*f,z=(E,k=0)=>{let b=.043-k;return[m(h-b,x+k,E),m(h+b,x+k,E),m(h+b,x+.144,E),m(h-b,x+.144,E)]},S=z(.01),w=z(.244),g=z(.25,.005);for(let E of[0,1,3]){let k=(E+1)%4;o(b=>[b.z+v,(E?b.y:b.x)+.59*v,.8]),l(S[E],S[k],w[k],w[E],a),l(w[E],w[k],g[k],g[E],i)}let M=.33*Math.sin(f*2.64);o(E=>{let k=E.x-r-h,b=k/.038+M;return[v+1.6*k,.37*v+.87*(E.y-x)-.016*b*b,.9]});let y=g[0],s=g[3];for(let E=1;E<=4;E++){let k=g[0].clone().lerp(g[1],E/4),b=g[3].clone().lerp(g[2],E/4);l(y,k,b,s,i),y=k,s=b}o(null)}function p(){let m=(f,h,x)=>e(r+f,h,n.hinge[1]+x);for(let f=0;f<23;f++)u(m,f);c(e,G5)}function c(m,{z:f,top:h}){let x=-5.355,v=0;for(;x<8.285;){let z=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),S=h+.006*Math.sin(v*1.73),w=.004*Math.sin(v*3.1+.6);d(m,x+z/2,(S+h-.08)/2,f-.03+w,z+.001,S-h+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=z,v++}d(m,1.465,h-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>c((m,f,h)=>e(2.93-m,f,-7.025-h),V5)}}function km(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var Fn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Aa={v:.508,height:.056,run:.42};function Tm(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,i=new Set;for(let l=0;l<n.count;l+=3){let d=[n.getX(l),n.getX(l+1),n.getX(l+2)],u=d.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&o.getY(p)>.74&&o.getY(p)<.775);d.forEach(p=>(u?r:i).add(p))}let a=0;for(let l of r)if(!i.has(l)){let d=t.getX(l),u=t.getY(l),p=t.getZ(l),c=u+.8167*Math.abs(p+3.5125)-8.057,m=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(l,p*Aa.run,Aa.v+Aa.height*Math.min(1,Math.max(0,m>.9?.5+c*3.2:m*.5))),a++}return{count:a,shared:r.size-a}}function Rm(e){let{position:t,uv:o}=e.attributes,n=e.index,r=m=>{let f=t.getX(m),h=t.getY(m),x=t.getZ(m);return(f<Fn.x[0]||f>Fn.x[1])&&h>Fn.y[0]&&h<Fn.y[1]&&x>Fn.z[0]&&x<Fn.z[1]},i=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,a=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,l=new Set,d=new Set,u=0,p=0;for(let m=0;m<n.count;m+=3){let f=[n.getX(m),n.getX(m+1),n.getX(m+2)];if(f.every(i)){for(let x=1;x<3;x++)n.setX(m+x,f[0]);u++}if(f.every(a)){for(let x=1;x<3;x++)n.setX(m+x,f[0]);p++}let h=f.every(r)?l:d;f.forEach(x=>h.add(x))}let c=0;for(let m of l)if(!d.has(m)){let f=t.getX(m),h=t.getY(m),x=t.getZ(m);o.setXY(m,(f+x)*Aa.run,Aa.v+Aa.height*(h-Fn.y[0])/(Fn.y[1]-Fn.y[0])),c++}return{count:c,shared:l.size-c,planks:u,ribbons:p}}function _m(e,t,o,n=[],r=!1){let i=(S,w,g)=>new e.Vector3(S,w,g),a=[],l=[],d=[],u=null;function p(S,w,g,M){let y=new e.Color(M);for(let s of[S,w,g])a.push(s.x,s.y,s.z),l.push(y.r,y.g,y.b),u?d.push(...u(s)):d.push(0,0,0)}function c(S,w,g,M){let y=w.clone().sub(S).normalize(),s=y.clone().cross(Math.abs(y.z)<.9?i(0,0,1):i(0,1,0)).normalize(),E=y.clone().cross(s),k=b=>s.clone().multiplyScalar(g*Math.cos(b*Math.PI/3)).addScaledVector(E,g*Math.sin(b*Math.PI/3));for(let b=0;b<6;b++){let T=k(b),A=k(b+1),D=S.clone().add(T),C=w.clone().add(T),H=S.clone().add(A),R=w.clone().add(A);p(D,H,C,M),p(H,R,C,M),p(w,C,R,M)}}function m(S){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(a,3)),w.setAttribute("color",new e.Float32BufferAttribute(l,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=y=>{y.uniforms.uTimber=Jn(),y.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),y.fragmentShader=er+`varying vec3 vMill;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let M=new e.Mesh(w,g);return M.name=S,M.userData.doorHardware=!1,M.userData.houseWarp=!0,M.userData.keepPainted=!0,M.receiveShadow=!0,o.add(M),M}let f=S=>{let w=S.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},h=0;function x(S,w,g,{door:M,pair:y,wall:s,underEave:E,sunk:k=0}){let b=w/2,T=g/2,A=M?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function C(L,B,F,U,X,K,oe,Q=D){let J=X/2,se=Math.min(.011,J*.42),te=[[-J,K],[-J,oe-se],[-J+se,oe],[J-se,oe],[J,oe-se],[J,K]],ne=++h*.381;function P(V){return te.map(([W,I])=>{let q=L?S(B+W,F+V,I):S(B+V,F+W,I);return q.boardUV=[V+ne,W+I*.46+ne*.37,1],q})}let Z=P((L?-1:1)*U/2),N=P((L?1:-1)*U/2);u=V=>V.boardUV;for(let V=0;V<5;V++)p(Z[V],Z[V+1],N[V],Q[V]),p(N[V],Z[V+1],N[V+1],Q[V]),V>0&&V<5&&(p(Z[0],Z[V],Z[V+1],6047541),p(N[0],N[V],N[V+1],7559744));u=null}let H=[3615524,7821113,5325358,8874305,4272676],R=b+(M?.006:-.025),_=2*(R+A);for(let L of[-1,1]){let B=L*(R+A/2);C(!0,B,0,g,A,-.028,.053-k),C(!0,L*(R+.008),0,g,.016,.049,.067,H);for(let F of[T-.072,.082-T])c(S(B,F,.05),S(B,F,.058),.007,5193004)}if(E)s==="front"?(C(!1,0,T+.028,_,.056,-.026,.065),h+=2,C(!1,0,T+.064,_+.056,.022,.008,.094,H)):(h+=3,C(!1,0,T+.069,_+.104,.022,.008,.118,H));else{if(C(!1,0,T+.031,_,.062,-.026,.064),C(!1,0,T+.069,_+.044,.018,-.019,.077,H),C(!1,0,T+.095,_+.106,.034,-.025,M?.16:.108),y&&C(!0,0,0,g,.082,-.012,.063),M||y)return;C(!1,0,T+.117,_+.119,.013,.008,.116,H)}for(let L of[-T*.685,T*.67]){let B=R-.011;c(S(B,L-.042,.071),S(B,L+.042,.071),.012,5784622),c(S(B,L+.028,.071),S(B,L+.043,.071),.013,12095838)}if(s==="front"){C(!1,0,-T-.026,_,.055,-.026,.053);return}C(!1,0,-T-.063,_-.071,.072,-.032,.054,H),C(!1,0,-T-.015,_+.102,.049,-.036,.157),C(!1,0,-T-.047,_+.067,.017,.021,.135,H);for(let L of[-1,1]){let B=L*(b-.053),F=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],U=oe=>F.map(([Q,J])=>S(B+oe*.025,Q-T,J)),X=U(-1),K=U(1);for(let oe=1;oe<X.length;oe++)p(X[oe-1],K[oe-1],X[oe],5323305),p(K[oe],K[oe-1],X[oe],6769974),oe>1&&(p(X[0],X[oe-1],X[oe],5654063),p(K[0],K[oe-1],K[oe],8480330))}}let v=zm({v:i,tri:p,grain:S=>{u=S}}),z={};for(let S of[...n].sort((w,g)=>f(w).localeCompare(f(g)))){let D=function(H,R,_,L,B){let F=_*.5,U=[[-L,-.003],[-L,B-.005],[-L*.65,B],[L*.65,B],[L,B-.005],[L,-.003]],X=U.map(([Q,J])=>H?A(R+Q,-F,J):A(-F,R+Q,J)),K=U.map(([Q,J])=>H?A(R+Q,F,J):A(F,R+Q,J)),oe=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let Q=0;Q<5;Q++)p(X[Q],X[Q+1],K[Q],oe[Q]),p(K[Q],X[Q+1],K[Q+1],oe[Q])},w=f(S),g=z[w]??={start:a.length/3,count:0};if(!g.count&&r&&w!=="gable"){w==="front"?v.porch():v.rear();let H=Qn[w==="front"?0:1];x((R,_,L)=>i((H.x[0]+H.x[1])/2+H.side*R,(H.y[0]+H.y[1])/2+_,H.hinge[1]+H.side*L),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:w==="rear"?.035:0})}let M=S.geometry.boundingBox,y=M.getCenter(i()),s=M.getSize(i()),E=s.z>s.x,k=E?i(Math.sign(y.x-1.47),0,0):i(0,0,Math.sign(y.z+3.52)),b=i(0,1,0).cross(k),T=Math.max(s.x,s.z),A=(H,R,_)=>y.clone().addScaledVector(b,H).addScaledVector(k,_).setY(y.y+R);c(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),c(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),D(!0,0,.94*s.y,.016*T,.026),D(!1,0,.91*T,.009*s.y,.02);for(let H of[-1,1])D(!0,H*.452*T,.94*s.y,.012*T,.022),D(!1,H*.462*s.y,.92*T,.008*s.y,.023);w==="rear"&&y.y<2.4&&y.x>3?y.x<4.666&&x((H,R,_)=>A(H-T*.5,R,_),2*T,s.y,{pair:!0}):x(A,T,s.y,{wall:w,underEave:!E&&y.y>2.4}),g.count=a.length/3-g.start}a.length&&(m("window_beads").userData.sashRanges=z)}var{sin:en,cos:Cr,PI:yn,min:La,max:s0,hypot:Am}=Math,tl=2*yn,Dm=100,Bm=200,U5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Je=U5,ol={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},Cm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function Pm(e,t){let[o,n]=Cm(t),r=(u,p,c)=>[t.x[0]+u,t.y[0]+p,t.hinge[1]+t.side*c],i=[],a=e.count;e.shift=u=>{let p=r(...u);return i.push(p),p};function l(u,p){let c=e.index.length,m=r(...u);p();let f=0;for(let h=c;h<e.index.length;h+=3){let[x,v,z]=[0,1,2].map(S=>i[e.index[h+S]-a].map((w,g)=>w-m[g]));f+=x[0]*(v[1]*z[2]-v[2]*z[1])+x[1]*(v[2]*z[0]-v[0]*z[2])+x[2]*(v[0]*z[1]-v[1]*z[0])}if(f<0)for(let h=c;h<e.index.length;h+=3){let x=e.index[h+1];e.index[h+1]=e.index[h+2],e.index[h+2]=x}}function d(u,[p,c],m,f,{r:h=.005,id:x=1,kind:v=Je.wood,edges:z=[v,v],rows:S=4,dip:w=0,ends:g=!0}={}){let M=(m[0]+m[1])/2,y=(m[1]-m[0])/2,s=(p+c)/2,E=(C,H)=>w&&H>M?w*s0(0,1-((C-s)/(.4*(c-p)))**2)**2:0,k=(C,H,R)=>{let _=H-E(C,H);return u==="y"?[H,C,R]:[C,_,R]},b=h>0,T=b?[[[m[0]+h,f[1]],[m[1]-h,f[1]],v],[[m[1]-h,f[1]],[m[1],f[1]-h],Je.arris],[[m[1],f[1]-h],[m[1],f[0]+h],z[1]],[[m[1],f[0]+h],[m[1]-h,f[0]],Je.arris],[[m[1]-h,f[0]],[m[0]+h,f[0]],v],[[m[0]+h,f[0]],[m[0],f[0]+h],Je.arris],[[m[0],f[0]+h],[m[0],f[1]-h],z[0]],[[m[0],f[1]-h],[m[0]+h,f[1]],Je.arris]]:[[[m[0],f[1]],[m[1],f[1]],v],[[m[1],f[1]],[m[1],f[0]],z[1]],[[m[1],f[0]],[m[0],f[0]],v],[[m[0],f[0]],[m[0],f[1]],z[0]]],A=([C,H])=>[La(m[1]-h,s0(m[0]+h,C)),La(f[1]-h,s0(f[0]+h,H))],D=b?[[p,p+h,1,0],[p+h,c-h,S],[c-h,c,1,1]]:[[p,c,S]];e.id=x,l(k(s,M,(f[0]+f[1])/2),()=>{for(let[C,H,R]of T)for(let[_,L,B,F]of D)e.net(B,1,(U,X)=>{let K=[C[0]+(H[0]-C[0])*U,C[1]+(H[1]-C[1])*U],oe=_+(L-_)*X;(F===0&&X===0||F===1&&X===1)&&(K=A(K)),e.put(k(oe,...K),oe-s,K[0]-M,F===void 0?R:Je.arris)});if(g)for(let C of[p,c])e.net(1,1,(H,R)=>e.put(k(C,m[0]+h+H*2*(y-h),f[0]+h+R*(f[1]-f[0]-2*h)),H*2*y,R*(f[1]-f[0]),Je.end));if(g){let C=e.index.length;for(let H=C-6;H<C;H+=3){let R=e.index[H+1];e.index[H+1]=e.index[H+2],e.index[H+2]=R}}})}return{W:o,H:n,at:r,solid:l,stock:d}}function Lm(e,t,o){let{a:n,y:r,w:i,tall:a}=e,l=i+o;if(!a)return Array.from({length:t+1},(p,c)=>[n+l*Cr(c/t*tl),r+l*en(c/t*tl)]);let d=Array.from({length:t-5},(p,c)=>[n+l*Cr(c/(t-6)*yn),r+.04+l*en(c/(t-6)*yn)]),u=r-a-o;return[...d,d.at(-1),[n-l,u],[n-l,u],[n+l,u],[n+l,u],d[0]]}function $5(e,t,o){let n=ol[t.id],{W:r,H:i,solid:a,stock:l}=Pm(e,t),d=-sc,u=0;n.planks.forEach((v,z)=>{let S=z===n.planks.length-1,w=S?r:u+v,g=.0011*en(z*2.4+1);l("y",[.004,i],[u,w],[d-g,g],{r:o?.0058:0,id:z+1,edges:[z?Je.dark:Je.wood,S?Je.wood:Je.dark],rows:4}),u=w});for(let[v,z]of n.straps.entries()){l("a",[.046,r-.046],[z-n.ledge,z+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+v,rows:4});let S=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=o?S:S.filter((g,M)=>[0,1,4,6,9,11,13].includes(M));if(e.id=20+v,a([.11,z,-.002],()=>{for(let g=0;g<(o?4:1);g++)e.net(w.length-1,1,(M,y,s,E)=>{let[k,b]=w[E],T=La(.0042,b*.45),A=.0062-.0016*k/.23,D=o?[[-b,-.002],[-b+T,A],[0,A+(k>.176?.0036:.0012)],[b-T,A],[b,-.002]][g+s]:[s?b:-b,.005];e.put([k,z+D[0],D[1]],k,D[0],Je.iron)})}),a([0,z,0],()=>e.turned([0,z,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Je.iron,o?8:5)),o)for(let g of[.046,.118])a([g,z,.004],()=>e.turned([g,z,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Je.iron,7));if(o)for(let g=0;g<5;g++){let M=.105+g*(r-.21)/4;a([M,z,d-.029],()=>e.turned([M,z,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Je.iron,6))}}let{light:p}=n,c=o?p.tall?30:28:14;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=30+z;let S=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,g=S.map(([E])=>Lm(p,c,E));a([p.a,p.y,v],()=>e.net(S.length-1,g[0].length-1,(E,k,b,T)=>{b||(w=T?w+Am(S[T][0]-S[T-1][0],S[T][1]-S[T-1][1]):0),e.put([...g[T][b],v+z*S[T][1]],E*(p.tall?1.05:.75),w,Je.turned)}));let M=Lm(p,c,.001),y=v+z*.003;a([p.a,p.y,v-z*.02],()=>{let E=e.put([p.a,p.y,y],0,0,Je.pane),k=M.map(([b,T])=>e.put([b,T,y],b-p.a,T-p.y,Je.pane));for(let b=1;b<k.length;b++)e.index.push(E,k[b-1],k[b])});let s=(E,k,b)=>l(E,k,[b-.0055,b+.0055],z>0?[y-.002,y+.0105]:[y-.0105,y+.002],{r:o?.003:0,id:40,kind:Je.turned,rows:1,ends:!1});p.tall?(s("y",[p.y-p.tall,p.y+.04+p.w],p.a),s("a",[p.a-p.w,p.a+p.w],p.y+.012)):(s("y",[p.y-p.w,p.y+p.w],p.a),s("a",[p.a-p.w,p.a+p.w],p.y))}let[m,f]=n.hand;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=50;let S=(w,g)=>1+(g<.45?(n.ring?.115:.05)*Cr((n.ring?4:6)*w):0);if(a([m,f,v],()=>e.turned([m,f,v],[0,0,z],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Je.iron,o?20:8,S)),o){let w=f-.118;a([m,w,v],()=>e.turned([m,w,v],[0,0,z],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Je.iron,18,g=>1/Am(Cr(g)/.62,en(g)/1.25)*1)),a([m,w,v],()=>e.turned([m,w+.006,v+z*.0046],[0,0,z],[[0,.0058],[2e-4,0]],Je.dark,10)),a([m,w,v],()=>e.net(1,1,(g,M)=>e.put([m+(g-.5)*(.004+.004*(1-M)),w-.013+M*.018,v+z*.0048],0,0,Je.dark)))}if(e.id=50+Dm,a([m,f,v+z*.019],()=>e.turned([m,f,v+z*.019],[0,0,z],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Je.iron,o?12:6)),n.ring){let g=o?20:10,M=Array.from({length:g+1},(y,s)=>{let E=s/g*tl+yn/2;return[m+.046*Cr(E),f-.046+.006+.046*en(E),v+z*(.03-.012*(1-en(E)))]});a([m,f-.046,v+z*.03],()=>e.cord(M,y=>.0056+.0026*en(yn*y)**4,Je.iron,o?6:4,null,[0,0,1]))}else{let w=o?15:6,g=Array.from({length:w+1},(M,y)=>{let s=y/w,E=s0(0,s-.8)/.2;return[m-.15*La(s/.8,1)-.013*en(E*yn*.9),f+.01*en(s*yn)-.005*s-.016*(1-Cr(E*yn*.9)),v+z*(.034+.01*en(La(1,s*2.2)*yn/2))]});a([m-.07,f,v+z*.04],()=>e.cord(g,M=>M<.001||M>.999?4e-4:.0118-.0052*M+.0022*en(yn*La(1,M/.8))**2,Je.iron,o?8:5,M=>1+.16*Cr(2*M),[0,0,1]))}}let h=d-.003,x=f+.064;if(l("a",[r-.315,r-.031],[x-.0085,x+.0085],[h-.0085,h],{r:o?.0022:0,id:60+Bm,kind:Je.iron,rows:2}),e.id=61,o){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Je.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,Je.iron,6,null,[1,0,0]))}}function j5(e,t,o){let n=ol[t.id],{W:r,solid:i,stock:a}=Pm(e,t),l=-sc,d=n.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:Je.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[l-.036,l-.004],{r:.001,id:71,kind:Je.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[l-.03,l-.003],{r:.002,id:71,kind:Je.iron,rows:1}),i([r-.038,d,l-.016],()=>e.cord([[r-.036,d-.014,l-.016],[r-.043,d-.008,l-.016],[r-.046,d+.006,l-.016]],p=>.0045-.0015*p,Je.iron,5,null,[0,0,1])));let u=uc[t.id];e.shift=p=>p,Ff(e,u,t.side,o)}function Wm(e,t,o){let n=Jr();t(n,e,!0);let r=n.index.length;t(n,e,!1);let i=n.geometry(),a=i.index.array,l=new Te(a.slice(0,r),1),d=new Te(a.slice(r),1);return i.setIndex(l),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:l,far:null,on:"near",fine:[{error:o,index:d}]}}}var K5=e=>Wm(e,$5,.006),X5=e=>Wm(e,j5,.006),Y5=`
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
${Nf}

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

`;function Hm(e,t,o,n){let r=ol[e.id],[i,a]=Cm(e),l=uc[e.id],d=(f,h,x,v)=>({value:new Rt(f,h,x,v)}),u=new Et({name:o?"door "+e.id+" still":e.paint}),p={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Le(i,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Le(...r.straps)},uDoorPale:{value:new Y(...r.pale)},uDoorDeep:{value:new Y(...r.deep)},uDoorLamp:{value:new Y(l.x,l.y,l.z)},uDoorMoves:n};u.onBeforeCompile=f=>{Object.assign(f.uniforms,p),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${Dm}.?0.:own<${Bm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=ra+Y5+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let c=u.onBeforeCompile,m=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(f,h)=>{c(f,h),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>m()+"-doors",u}function Fm(e,t,o,n){let r={value:new Y},i=K5(t),a=X5(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=Hm(t,o,!1,r);let l=new He(a.geometry,Hm(t,o,!0,r));l.name="IQ_door_"+t.id;for(let[d,u]of[[e,i.lod],[l,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,n.add(l),[e,l]}var{sin:As,cos:i0,PI:nl,max:Nm,sqrt:Z5}=Math,Ls=2*nl;function Im(e){let t=[],o=e()*Ls,n=(i,a,l)=>{let d=Z5(1-a*a);t.push([d*i0(i),a,d*As(i),l])};n(o,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let i=0;i<r;i++)n(o+(i+.7*(e()-.5))/r*Ls,-.04+.3*e(),.76+.22*e());for(let i=0;i<4;i++)n(o+.6+(i+.8*(e()-.5))/4*Ls,.46+.26*e(),.78+.13*e());for(let i=0;i<5;i++)n(e()*Ls,.05+.8*e(),.9+.06*e());return t}function Q5(e,t,o,n,r=9){let i=0,a=0,l=0;for(let[d,u,p,c]of e){let m=Nm(0,(d*t+u*o+p*n)/c);i+=m**r,m>a?(l=a,a=m):m>l&&(l=m)}return[i**(-1/r),Nm(0,1-(a-l)/a/.1)]}var Om=-.42;function qm(e,t,o,n,r,i){let a=(u,p,c)=>{let m=i0(p)*i0(u),f=As(p),h=i0(p)*As(u),[x,v]=Q5(e,m,f,h),z=1+.012*As(9*m+5*f+e[0][3]*40)*As(7*h-8*f+e[1][3]*50);r(m*x*z,f*x*z,h*x*z,v,c)};for(let u=0;u<o;u++)for(let p=0;p<t;p++)a((p+u%2*.5)/t*Ls,Om+(nl/2-Om)*u/o,u);a(0,nl/2,o);for(let u=0;u+1<o;u++)for(let p=0;p<t;p++){let c=(p+1)%t,m=n+u*t;u%2?i.push(m+p,m+t+p,m+t+c,m+p,m+t+c,m+c):i.push(m+p,m+t+p,m+c,m+c,m+t+p,m+t+c)}let l=n+(o-1)*t,d=n+o*t;for(let u=0;u<t;u++)i.push(l+u,d,l+(u+1)%t)}var Gm=`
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
`;var{sin:rl,cos:al,PI:J5,hypot:Hs,abs:sl}=Math,Ha=2*J5,wo=[10,-1],Da={near:620,far:1e3,last:88,big:96},Um=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Vm=9;function ex(e,t){if(Um.some(([r,i,a])=>Hs(e-r,t-i)<a))return 0;let o=e-xt.centre[0],n=t-xt.centre[1];return sl(o*xt.axis[0]+n*xt.axis[1])<3.4&&sl(n*xt.axis[0]-o*xt.axis[1])<.95?0:1}function $m(e,t,o=()=>!1,n=!1,r=null){let i=7610,a=()=>{i=i+1831565813|0;let E=Math.imul(i^i>>>15,1|i);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},l=[],d=[],u=[],p=[],c=[],m=[],f=(E,k)=>{let b=e(E,k);return b??null},h=0,x=0;function v(E,k,b,T,A=.72,D=!1,C=!1){let H=f(E,k),R=a()*.3,_=.62+.28*a(),L=.56+.34*a(),B=(h*.618034+.21)%1,F=Im(a);if(H===null||H<t-.34||H>t+.3||o(E,k,b)||!C&&!ex(E,k)||m.some(([te,ne,P])=>Hs(E-te,k-ne)<A*(b+P)))return!1;if(m.push([E,k,b]),D)return h++,!0;let U=b>.115,X=b>.06,K=U?n?20:34:X?n?12:22:n?8:12,oe=U?n?8:13:X?n?5:8:n?3:5,Q=al(T),J=rl(T),se=l.length/3;return qm(F,K,oe,se,(te,ne,P,Z)=>{let N=b*te,V=b*_*P,W=E+Q*N-J*V,I=k+J*N+Q*V,q=H-(C?.28:.1)*b+b*L*(ne+R*te*.5);l.push(W,q,I),d.push(b),u.push(B,Z),p.push(q-(f(W,I)??H))},c),h++,U&&x++,!0}let z=E=>{let k=al(E),b=rl(E),T=12,A=12;for(;A<60;){let D=f(wo[0]+k*A,wo[1]+b*A);if(D===null||D<t)break;T=A,A+=.4}if(A>=60)return null;for(let D=0;D<9;D++){let C=(T+A)/2,H=f(wo[0]+k*C,wo[1]+b*C);H!==null&&H>=t?T=C:A=C}return[wo[0]+k*T,wo[1]+b*T]},S=r?[-1,1].map(E=>Math.atan2(r.z+E*3.1-wo[1],r.x+1.4-wo[0])):[],w=E=>S.slice(0,2).some(k=>sl(Math.atan2(rl(E-k),al(E-k)))<.26);for(let E=0;E<Vm;E++){let k=(E+.5+.62*(a()-.5))/Vm*Ha;(!r||!w(k))&&S.push(k)}for(let E of S){let k=z(E),b=z(E+.015);if(!k||!b)continue;let T=Hs(b[0]-k[0],b[1]-k[1])||1,A=[(b[0]-k[0])/T,(b[1]-k[1])/T],D=[A[1],-A[0]],C=Math.atan2(A[1],A[0]),H=(L,B)=>[k[0]+A[0]*L+D[0]*B,k[1]+A[1]*L+D[1]*B],R=.135+.055*a(),_=a()<.5?-1:1;if(v(...H(0,.1+.22*a()),R,C+.8*(a()-.5))){v(...H(_*R*(1.1+.3*a()),.04+.22*a()),R*(.62+.22*a()),C+1.4*(a()-.5)),v(...H(-_*R*(1.05+.4*a()),.2+.22*a()),R*(.4+.2*a()),a()*Ha),a()<.75&&v(...H(_*R*(1.9+.8*a()),.1+.4*a()),R*(.38+.22*a()),a()*Ha),a()<.6&&v(...H(-_*R*(2.6+1.6*a()),.28+.5*a()),R*(.45+.25*a()),a()*Ha);for(let L=0;L<8;L++){let B=(a()+a()+a()-1.5)*1.5;v(...H(B,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Ha,.9,n&&L%2>0)}}}let g=(E,k)=>m.filter(([b,T])=>Hs(E-b,k-T)<4),M=(E,k)=>g(E,k).length<13&&g(E,k).every(([b,T])=>g(b,T).length<14);for(let[E,k]of Um){let b=Math.atan2(k-wo[1],E-wo[0]);for(let T=0;T<6;T++){let A=T%3?1:-1,D=A*(.75+1.7*a()*a()),C=z(b+D/20),H=.026+.03*a(),R=-.16+.46*a(),_=a()*Ha;if(C){let L=Hs(C[0]-wo[0],C[1]-wo[1]),B=C[0]+(C[0]-wo[0])/L*R,F=C[1]+(C[1]-wo[1])/L*R;M(B,F)&&v(B,F,H,_,1.1,n&&T%2>0,!0)}}}let y=new ot;for(let[E,k,b]of[["position",l,3],["girth",d,1],["worn",u,2],["foot",p,1]])y.setAttribute(E,new $e(k,b));y.setIndex(c),y.computeVertexNormals();let s=new He(y,new Et);return s.name="shore_stones",s.userData.stones=h,s.userData.boulders=x,s.userData.lain=m,tx(s.material,t),s}function tx(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=o=>{o.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Da.far/Da.last).toFixed(2)}, ${(Da.far/Da.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Da.near}., ${Da.far}., away * max(1. / girth, last)); }`),o.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Df+Gm+o.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Ds(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==o))return e;let n=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),i=r.length-1,a=new(o>65535?Uint32Array:Uint16Array)(o),l=[],d=(u,p)=>{for(let{bytes:c,size:m}of n)for(let f=0,h=u*m,x=p*m;f<m;f++)if(c[h+f]!==c[x+f])return!1;return!0};for(let u=0;u<o;u++){let p=2166136261;for(let{bytes:m,size:f}of n)for(let h=u*f,x=h+f;h<x;h++)p=Math.imul(p^m[h],16777619);let c=(p^p>>>15)&i;for(;r[c]>=0&&!d(u,l[r[c]]);)c=c+1&i;r[c]<0&&(r[c]=l.length,l.push(u)),a[u]=r[c]}if(l.length>o*.9)return e;for(let[u,p]of t){let c=new p.array.constructor(l.length*p.itemSize);l.forEach((m,f)=>c.set(p.array.subarray(m*p.itemSize,(m+1)*p.itemSize),f*p.itemSize)),e.setAttribute(u,new Te(c,p.itemSize,p.normalized))}return e.setIndex(new Te(a,1)),e}function il(e,t){let o=new ot;for(let[n,r]of Object.entries(e.attributes)){let i=r.itemSize,a=new r.array.constructor(t.length*3*i);t.forEach((l,d)=>a.set(r.array.subarray(l*i,(l+3)*i),d*3*i)),o.setAttribute(n,new Te(a,i,r.normalized))}return o}function jm(e,t,o,n){let r=new He(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Km({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Y;l(),r&&d(),Ds(e.geometry);function l(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),p=u.attributes.position,c=[],m=-1e9,f=1e9;for(let z=0;z<p.count;z+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(p,z+g).applyMatrix4(i),yc.old(a.x,a.y,a.z))))continue;let S=0,w=0;for(let g=0;g<3;g++)a.fromBufferAttribute(p,z+g).applyMatrix4(i),S+=a.x/3,w+=a.z/3;if(!(S>1.3&&S<3.16&&w>.62&&w<1.56)){c.push(z);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(p,z+g).applyMatrix4(e.matrixWorld),m=Math.max(m,a.y),f=Math.min(f,a.y)}if(m<=-1e8)return;e.geometry.dispose(),e.geometry=il(u,c),f-=.23;let h=m-f,x=Gd(o.w,h,o.d);x.applyMatrix4(new Pe().makeBasis(o.x,new Y(0,1,0),o.z).setPosition(o.at.x,f+h/2,o.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();n(v),Vd(v),jm(e,x,v,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,p=u.attributes.position,c=[],m=[];for(let v=0;v<p.count;v+=3){let z=0,S=0,w=0,g=1e9;for(let y=0;y<3;y++)a.fromBufferAttribute(p,v+y).applyMatrix4(i),z+=a.x/3,S+=a.y/3,w+=a.z/3,g=Math.min(g,a.y);(z>r.x[0]-.08&&z<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&g>r.y[0]-.025&&S>r.y[0]+.01?m:c).push(v)}if(!m.length)return;let f=il(u,c),h=il(u,m);for(let v of[f,h])v.computeBoundingSphere(),v.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=f;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Ie(...r.tint)),x.name=e.material.name+"_frame",jm(e,h,x,"IQ_rear_door_frame"),Ds(h)}}function Xm(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,i=[],a=new Int32Array(n.count);for(let w=0;w<n.count;w++){let g=[n.getX(w),n.getY(w),n.getZ(w)],M=g.map(y=>Math.round(y*1e4)).join();r.has(M)||(r.set(M,i.length),i.push(g)),a[w]=r.get(M)}let l=i.length,d=(w,g)=>w<g?w*l+g:g*l+w,u=new Map;for(let w=0;w<o.count;w+=3)for(let g=0;g<3;g++){let M=a[o.getX(w+g)],y=a[o.getX(w+(g+1)%3)];M!==y&&u.set(d(M,y),(u.get(d(M,y))||0)+1)}let p=[...u].filter(([,w])=>w===1).map(([w])=>[Math.floor(w/l),w%l]),c=[...new Set(p.flat())],m=new Map;for(let[w,g]of p){let M=i[w],y=i[g].map((k,b)=>k-M[b]),s=Math.hypot(...y);if(s<2*.004)continue;let E=[];for(let k of c){let b=[i[k][0]-M[0],i[k][1]-M[1],i[k][2]-M[2]],T=(b[0]*y[0]+b[1]*y[1]+b[2]*y[2])/s/s;T*s<.004||(1-T)*s<.004||Math.hypot(b[0]-T*y[0],b[1]-T*y[1],b[2]-T*y[2])<.001&&E.push(k)}E.length&&m.set(d(w,g),E)}if(!m.size)return 0;let f=[],h=[...a],x=[],v=w=>i[h[w]],z=w=>{for(let g=0;g<3;g++){let M=w[g],y=w[(g+1)%3],s=w[(g+2)%3],E=v(M),k=v(y),b=m.get(d(h[M],h[y]))||m.get(w.cut?.[g]);if(!b)continue;let T=k.map((U,X)=>U-E[X]),A=T[0]**2+T[1]**2+T[2]**2,D=U=>((i[U][0]-E[0])*T[0]+(i[U][1]-E[1])*T[1]+(i[U][2]-E[2])*T[2])/A,C=b.map(U=>[D(U),U]).filter(([U])=>U>1e-4&&U<1-1e-4).sort((U,X)=>U[0]-X[0]);if(!C.length)continue;let[H,R]=C[C.length>>1],_=n.count+f.length,L=w.cut?.[g]??d(h[M],h[y]);f.push([M,y,H]),h.push(R);let B=[M,_,s],F=[_,y,s];B.cut=[L,void 0,w.cut?.[(g+2)%3]],F.cut=[L,w.cut?.[(g+1)%3],void 0],z(B),z(F);return}x.push(w[0],w[1],w[2])};for(let w=0;w<o.count;w+=3)z([o.getX(w),o.getX(w+1),o.getX(w+2)]);let S=n.count+f.length;for(let[w,g]of Object.entries(e.attributes)){let M=g.itemSize,y=new t(new g.array.constructor(S*M),M,g.normalized);for(let s=0;s<n.count;s++)for(let E=0;E<M;E++)y.setComponent(s,E,g.getComponent(s,E));f.forEach(([s,E,k],b)=>{let T=n.count+b;for(let A=0;A<M;A++)y.setComponent(T,A,w==="position"?i[h[T]][A]:y.getComponent(s,A)*(1-k)+y.getComponent(E,A)*k)}),e.setAttribute(w,y)}return e.setIndex(new t(new(S>65535?Uint32Array:Uint16Array)(x),1)),f.length}function Ym(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(p,c)=>c),i=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<o.count;p++){let c=[o.getX(p),o.getY(p),o.getZ(p)].map(m=>Math.round(m*1e3)).join();n.has(c)?r[i(p)]=i(n.get(c)):n.set(c,p)}for(let p=0;p<t.count;p+=3){let c=i(t.getX(p));r[i(t.getX(p+1))]=c,r[i(t.getX(p+2))]=c}let a=new Map;for(let p=0;p<t.count;p+=3){let c=i(t.getX(p)),m=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);m.n++;for(let f=0;f<3;f++){let h=t.getX(p+f);[o.getX(h),o.getY(h),o.getZ(h)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let l=p=>{let c=a.get(p),[m,f,h]=c.hi.map((x,v)=>x-c.lo[v]);return c.n<=24&&m<.4&&h<.4&&m>.1&&h>.1&&f>4},d=[];for(let p=0;p<t.count;p+=3)l(i(t.getX(p)))||d.push(t.getX(p),t.getX(p+1),t.getX(p+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Zm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var cl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var c0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Pr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var l0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Qm=[],Jm=e=>{Qm.push(e)},$t=e=>{for(let t of Qm)t(e);l0&&window.parent.postMessage({isola:"v1",...e},location.origin)},ix={opening:!1};function e2(e,t,o){return new Promise(n=>{let r=null,i=!1,a=()=>{clearTimeout(l),removeEventListener("message",d),n(r)},l=setTimeout(()=>{i||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(i=!0,ix.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),$t({type:"hello",glb:e,build:t,bytes:o})})}function t2(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new Y),i=new Uint8Array(32),a=new Y,l=new Te(new Float32Array(n.count*3),3);for(let h=0;h<n.count;h++){let x=Math.round(31*n.getX(h));if(x<0||x>31)return null;n.getY(h)<.99&&(r[x].add(a.fromBufferAttribute(o,h).applyMatrix4(e.matrixWorld)),i[x]++)}if(i.some(h=>h!==8))return null;let d=new Y(.006,0,.06),u=new Float32Array(32),p=new Y,c=0,m=0,f=0;for(let h=0;h<r.length;h++){let x=Math.max(0,(h-2)/29),v=4*x*(1-x);r[h].multiplyScalar(1/i[h]).addScaledVector(d,Ko.smoothstep(x,.9,1)),h&&(a.subVectors(r[h],r[h-1]),u[h]=u[h-1]+a.length(),a.normalize(),p.addScaledVector(a,x-m),c+=a.y*(v-f)),m=x,f=v}if(Math.abs(c)<.01)return null;for(let h=0;h<n.count;h++){let x=Math.round(31*n.getX(h));l.setXYZ(h,Math.max(0,(x-2)/29),u[x],n.getY(h))}return t.setAttribute("cord",l),{eye:r[2],sag:p.divideScalar(c),tie:d}}var o2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,n2=`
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
`;var{sin:Ba,cos:f0,PI:Bs,abs:Fo,min:jt,max:kt,hypot:Cs,floor:fl,sign:cx}=Math,it=(e,t,o)=>new Y(e,t,o),r2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},lx=1,fx=2,a2=3,ux=4,s2=5,dx=6,i2=7,c2=8,l2=9,f2=10,mx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],hx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ca=e=>e<=0?0:e>=12?13:e+.5,px=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],u2=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),Ws=(e,t)=>{if(e<0){let n=Ws(0,t),r=Ws(1,t);return n.map((i,a)=>2*i-r[a])}if(e>12){let n=Ws(12,t),r=Ws(11,t);return n.map((i,a)=>2*i-r[a])}if(e===0||e===12){let n=hx[e?1:-1][t];return[n[0],.0175,n[1]]}let o=mx[Fo(e-6)][t];return[px[e],o[0],o[1]]},vx=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>Ws(n-1,t))),tn=(e,t)=>{let o=jt(12.99999,kt(0,t*13)),n=jt(11,kt(0,o<1.5?0:fl(o-.5))),r=Ca(n),i=Ca(n+1),a=i-r,l=(o-r)/a,d=vx[e],u=(p,c)=>{let m=p?Ca(p)-Ca(p-1):1.5,f=p<12?Ca(p+1)-Ca(p):1.5,h=(d[p+1][c]-d[p][c])/m,x=(d[p+2][c]-d[p+1][c])/f;return(h*f+x*m)/(m+f)};return[0,1,2].map(p=>{let c=d[n+1][p],m=d[n+2][p],f=u(n,p)*a,h=u(n+1,p)*a,x=l*l,v=x*l;return(2*v-3*x+1)*c+(v-2*x+l)*f+(3*x-2*v)*m+(v-x)*h})},xx=(e,t)=>e<0?tn(0,t).map((o,n)=>2*o-tn(1,t)[n]):e>6?tn(6,t).map((o,n)=>2*o-tn(5,t)[n]):tn(e,t),Nn=(e,t)=>{let o=jt(5,fl(t)),n=t-o,r=[-1,0,1,2].map(i=>xx(o+i,e));return[0,1,2].map(i=>u2(r[0][i],r[1][i],r[2][i],r[3][i],n))},Fs=(e,t)=>{let n=Nn(kt(0,e-.004),t),r=Nn(jt(1,e+.004),t),i=Nn(e,kt(0,t-.05)),a=Nn(e,jt(6,t+.05)),l=it(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return it(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},ll=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;tn(4,r)[0]<e?t=r:o=r}return(t+o)/2},Wr=.027,u0=(e,t,o=Wr)=>{let n=Nn(e,t),r=Fs(e,t);return it(n[0]-r.x*o,n[2]-r.y*o,kt(.004,n[1]-r.z*o))},Ps=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;tn(6,r)[0]<e?t=r:o=r}return tn(6,(t+o)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function d2(e=!1){let{put:t,index:o,mesh:n}=oa(it(1,1,1),e,900),[r,i]=r2.c,[a,l]=r2.axis,d=(S,w)=>w?it(S.x*a-S.z*l,S.y,S.x*l+S.z*a):it(r+S.x*a-S.z*l,.02+S.y,i+S.x*l+S.z*a),u=(S,w,g,M,y)=>y?o.push(S,g,w,S,M,g):o.push(S,w,g,S,g,M),p=(S,w)=>S*20+w,c=(S,w,g=0)=>{let M=kt(0,jt(1,(Ps(kt(-1.2,jt(1.2,S)))[2]-w)/.2)),y=w<bo.y-.01?.3*kt(0,1-kt(0,Fo(Fo(S)-bo.x)-bo.w)/.07):0,s=.26*kt(0,jt(1,(Fo(S)-.8)/.25));return kt(.25,1-.38*M-y-s*(.4+.6*M))},m=e?26:46,f=.0062;for(let S of[1,-1])for(let w=0;w<6;w++)for(let g of[0,1]){let M=e?[0,.5,1]:[0,.33,.67,1],y=[],s=g?[...M.map(E=>[E,-Wr-f*.8*(1-E),0]),[1,-Wr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...M.map(E=>[E+(E?0:.02),f*(1-E),0])];for(let[E,k,b]of s){let T=[];for(let A=0;A<=m;A++){let D=A/m,C=D,H=jt(6,w+E),R=Nn(C,H),_=Fs(C,H),L=jt(1,jt(C,1-C)*14),B=g?k:k*L,F=it(R[0]+_.x*B,R[2]+_.y*B,kt(g?.003:0,R[1]+_.z*B)),U=it(0,1,0).addScaledVector(_,-_.y).normalize(),X=g?b?U.clone():_.clone().multiplyScalar(-1):b?U.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();X.normalize(),F.z*=S,X.z*=S;let K=R[0],oe=(E-.5)*2,Q=Cs(...tn(w+1,C).map((J,se)=>J-tn(w,C)[se]))/2;T.push(t(d(F),d(X,1),[K,oe*Q,b?1:0,p(g?fx:lx,w+(S<0?6:0))],[Q,1,1.2,g?c(K,R[2])*(b?.62:1):b?.5:1]))}y.push(T)}for(let E=0;E+1<y.length;E++){if(!g&&E===1)continue;let k=g&&E===y.length-2?S>0:S>0!=!!g;for(let b=0;b<m;b++)u(y[E][b],y[E+1][b],y[E+1][b+1],y[E][b+1],k)}}function h(S,w,g,M,y,{r:s=.004,caps:E=[1,1],shade:k=()=>1,h:b=null}={}){let T=e?1:2,A=4*(T+1),D=[],C=[];for(let F=0;F<=w;F++)C.push(g(F/w));let H=0,R=C.map(([F,U],X)=>{let K=C[kt(0,X-1)][0],oe=C[jt(w,X+1)][0],Q=oe.clone().sub(K).normalize(),J=U.clone().addScaledVector(Q,-U.dot(Q)).normalize();return[F,Q,J,Q.clone().cross(J)]}),_=C.reduce((F,U,X)=>F+(X?U[0].distanceTo(C[X-1][0]):0),0),L=(F,U)=>{let[X,K,oe,Q]=R[F],[J,se]=b?b(F/w):[M,y],te=[],ne=jt(s,J*.8,se*.8),P=U?ne*.45:0;for(let Z=0;Z<4;Z++)for(let N=0;N<=T;N++){let V=(Z+N/T)*Bs/2,W=[1,-1,-1,1][Z],I=[1,1,-1,-1][Z],q=f0(V),O=Ba(V),j=W*(J-ne-P)+q*ne,ee=I*(se-ne-P)+O*ne,ae=X.clone().addScaledVector(oe,j).addScaledVector(Q,ee),ie=oe.clone().multiplyScalar(q).addScaledVector(Q,O).addScaledVector(K,U*.8).normalize();te.push(t(d(ae),d(ie,1),[H-_/2,j,ee,S],[J,se,_/2,k(ae,ie)]))}return te},B=jt(.0035,_/w*.3);for(let F=0;F<=w;F++)if(F&&(H+=C[F][0].distanceTo(C[F-1][0])),F===0&&E[0])D.push(L(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],B),D.push(L(0,0));else if(F===w&&E[1]){let U=R[w][0].clone();R[w][0]=U.clone().addScaledVector(R[w][1],-B),D.push(L(w,0)),R[w][0]=U,D.push(L(w,1))}else D.push(L(F,0));for(let F=0;F+1<D.length;F++)for(let U=0;U<A;U++)u(D[F][U],D[F][(U+1)%A],D[F+1][(U+1)%A],D[F+1][U]);for(let F of[0,1])if(E[F]){let U=D[F?D.length-1:0],[X,K]=R[F?w:0],oe=K.clone().multiplyScalar(F?1:-1),Q=t(d(X),d(oe,1),[(F?1:-1)*_/2,0,0,S],[M,y,_/2,k(X,oe)]);for(let J=0;J<A;J++)F?o.push(Q,U[J],U[(J+1)%A]):o.push(Q,U[(J+1)%A],U[J])}}let x=it(0,0,1),v=it(0,1,0);{let S=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],w=S.length-1,g=s=>{let E=jt(w-1e-6,s*w),k=fl(E),b=E-k,T=D=>S[kt(0,jt(w,D))];return[0,1].map(D=>u2(T(k-1)[D],T(k)[D],T(k+1)[D],T(k+2)[D],b))},M=s=>.026+.012*kt(0,jt(1,(Fo(s)-.8)/.3)),y=s=>{let E=g(kt(0,s-.01)),k=g(jt(1,s+.01)),b=Cs(k[0]-E[0],k[1]-E[1]);return[-(k[1]-E[1])/b,(k[0]-E[0])/b]};h(p(i2,0),e?40:70,s=>{let E=g(s),k=y(s),b=M(E[0]);return[it(E[0]+k[0]*b,E[1]+k[1]*b,0),x]},.0175,.03,{r:.006,h:s=>[.0175+.002*kt(0,Fo(s-.5)*2-.93)/.07,M(g(s)[0])]});for(let s of[1,-1])h(p(i2,s>0?1:2),9,E=>{let k=s>0?1:0,b=E*5.9+.05,T=Nn(k,b);return[it(T[0]-s*(.04-.006*E),T[2]+.012*(1-E),0),x]},.023,.016,{r:.004,shade:E=>c(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((S,w)=>{let g=ll(S);h(p(a2,w),e?18:30,M=>{let y=M*2-1,s=Fo(y)*5.88,E=u0(g,s,Wr+.0085);if(s<.9){let k=u0(g,.9,Wr+.0085);E.y=kt(E.y,k.y)}return E.z*=cx(y)||1,Fo(y)<.02&&(E.z=0),[E,it(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:M=>c(M.x,M.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([S,w],g)=>{let M=y=>-.0585+.078*y*y+.002*Ba(g*2.1);h(p(ux,g),e?6:12,y=>{let s=(y*2-1)*w;return[it(s+.008*Ba(g*3),M(s),S*(1-.1*(s/w)**2)),x]},.048,.0065,{r:.0035,shade:(y,s)=>c(y.x,y.y+.03)*(s.y<-.3?.5:1)*(1-.22*kt(0,(Fo(y.z)-.2)/.06))})});for(let S of[1,-1])h(p(a2,S>0?10:11),e?10:18,w=>{let g=(w*2-1)*.74,M=ll(g),y=3,s=6;for(let k=0;k<18;k++){let b=(y+s)/2;Nn(M,b)[2]<.029?y=b:s=b}let E=u0(M,y,Wr+.021);return E.y=.029,E.z*=S,[E,v]},.0125,.0065,{r:.003,shade:w=>c(w.x,w.y)});for(let S of[1,-1]){let w=ll(S*bo.x),g=4,M=6;for(let s=0;s<18;s++){let E=(g+M)/2;Nn(w,E)[2]<bo.y?g=E:M=E}let y=u0(w,g,Wr+.004).z;h(p(c2,S>0?1:0),12,s=>[it(S*bo.x,bo.y+.003*f0((s-.5)*Bs),(s*2-1)*y),it(1,0,0)],bo.w,bo.t,{r:.006,shade:(s,E)=>(E.y<-.3?.42:1)*(1-.34*kt(0,(Fo(s.z)-.28)/.13))});for(let s of[1,-1]){let E=Ps(S*bo.x);h(p(c2,2+(S>0?2:0)+(s>0?1:0)),6,k=>{let b=k*Bs/2,T=E[2]-bo.y-.012;return[it(S*bo.x,bo.y+bo.t+.004+T*(1-f0(b))*.92,s*(y-.004-.07*(1-Ba(b))+.01*k)),it(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*Ba(k*Bs)],shade:()=>.86})}}for(let S of[1,-1]){let w=(g,M,y)=>{let s=g,E=tn(6,s),k=Fs(s,5.9),b=Cs(k.x,k.z)||1,T=it(k.x/b,0,k.z/b);return it(E[0]+T.x*M,E[2]+y,kt(.012,E[1]+T.z*M)*S)};h(p(s2,S>0?0:1),e?30:54,g=>{let M=Fs(g,5.9),y=Cs(M.x,M.z)||1;return[w(g,-.0145,.0275),it(M.x/y,.12,S*M.z/y)]},.0295,.0265,{r:.007,shade:(g,M)=>{let y=M.z*S<-.3;return M.y<-.4?.5:y?.74:1}}),h(p(dx,S>0?0:1),e?30:54,g=>{let M=Fs(g,5.8),y=Cs(M.x,M.z)||1;return[w(g,.0065,-.0165),it(0,1,0).addScaledVector(it(M.x/y,0,S*M.z/y),-.12)]},.0125,.0085,{r:.006,shade:(g,M)=>M.y<-.4?.72:1})}for(let[S,w,g]of[[1,.945,1.225],[-1,.93,1.262]]){let M=e?5:9,y=e?4:8,s=b=>kt(.003,Ps(S*b)[1]-.03),E=(b,T)=>Ps(S*b)[2]+.03+.008*(1-T*T),k=[];for(let b=0;b<=M;b++){let T=w+(g-w)*b/M,A=[];for(let D=0;D<=y;D++){let C=D/y*2-1,H=b===0?.035*(1-C*C):.035*(1-C*C)*(1-b/M)**2;A.push(t(d(it(S*(T+H),E(T,C),C*s(T))),d(it(0,1,.06*C).normalize(),1),[S*(T+H),C*s(T),0,p(l2,S>0?0:1)],[s(T),1,1.3,1-.3*kt(0,Fo(C)-.72)/.28]))}k.push(A)}for(let b=0;b<M;b++)for(let T=0;T<y;T++)u(k[b][T],k[b][T+1],k[b+1][T+1],k[b+1][T],S<0);h(p(l2,S>0?2:3),e?6:12,b=>{let T=b*2-1;return[it(S*(w+.035*(1-T*T)),E(w,T)-.01,T*(s(w)+.006)),v]},.0125,.007,{r:.004,shade:(b,T)=>T.y<-.3?.5:.95})}for(let S of[1,-1]){let g=Ps(.15),M=g[2]+.054,y=S*(g[1]-.016);h(p(s2,S>0?2:3),4,E=>[it(.15+(E-.5)*.17,M+.0045,y),x],.023,.0085,{r:.005});let s=E=>{let k=(E-.5)*1.36*Bs;return it(.15+.024*Ba(k)*(1+.1*Fo(E-.5)*2),M+.052-.03*f0(k),y)};h(p(f2,0),e?9:16,E=>[s(E),x],.0052,.0046,{r:.0044}),h(p(f2,1),2,E=>[it(.15,M+.008+.016*E,y),x],.0064,.0064,{r:.006})}return n()}var m2=`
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
`;var ct={c:{value:new Y(0,.02,0)},axis:{value:new Le(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function h2(e,t={value:.02}){ct.level=t,e.then(o=>{ct.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let i of o.polygon)for(let a of o.polygon){let l=a[0]-i[0],d=a[1]-i[1],u=l*l+d*d;u>n&&(n=u,r=[l,d])}ct.axis.value.set(r[0],r[1]).normalize(),ct.ready=!0}).catch(()=>{})}var Pa=e=>2*Math.PI/e;function p2(e,t=ct.level.value){ct.heave.value=t-.02+.02*Math.sin(e*Pa(4.3))+.008*Math.sin(e*Pa(3.1)+1.3),ct.roll.value=.021*Math.sin(e*Pa(4.7)+.7)+.009*Math.sin(e*Pa(3.3)),ct.pitch.value=.012*Math.sin(e*Pa(3.9)+2)+.005*Math.sin(e*Pa(5)+.4)}function v2(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&t2(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:ct.c,uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch,uBoatInv:r}),n&&Object.assign(a.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||(a.uniforms.uBoatSea=ct.level);let l=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?o2:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(o?"":na+m2)+a.fragmentShader.replace("#include <opaque_fragment>",(n?n2:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-v482")}var{sin:On,cos:d0,PI:gx,abs:Ns,min:x2,max:g2}=Math,wn=(e,t,o)=>new Y(e,t,o),ul=gx*2,qn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},bn={t:.335,w:.083,y:[.118,.283]},In={t:.372,w:.078,y:[.34,.418]},hr={r:.086,top:.876,foot:-1.25},Fr={r:.097,top:.868,tie:.735},dl={s:.092,t:.052,foot:-1.15},_o={s:.128,w:.04,y:[.04,.116],t:.7},y2=200,ml=150,hl=100,yx=()=>{let e=[],[t,o]=qn.s,n=29,r=t,i=Array.from({length:n},(d,u)=>.15+.062*tr(u+3)),a=Array.from({length:n-1},(d,u)=>.007+.01*tr(u+71)),l=(o-t-a.reduce((d,u)=>d+u,0))/i.reduce((d,u)=>d+u,0);return i.forEach((d,u)=>{e.push({s:r+d*l/2,w:d*l/2,k:u}),r+=d*l+(a[u]||0)}),e};function w2(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:i}=oa(wn(1,1,1),e,y2),[a,l]=xt.centre,[d,u]=xt.axis,p=wn(d,0,u),c=wn(-u,0,d),m=wn(0,1,0),f=(w,g,M)=>wn(a+d*w-u*g,M,l+u*w+d*g),h=1;for(let w of[-1,1])t(h++,f(qn.s[0]+.035,w*bn.t,(bn.y[0]+bn.y[1])/2),f(qn.s[1]-.04,w*bn.t,(bn.y[0]+bn.y[1])/2),m,(bn.y[1]-bn.y[0])/2,bn.w,{rows:14,r:.012,dark:(g,M)=>g>.02?.62:M*w>0?.8:.92});h=10;for(let{s:w,w:g,k:M}of yx()){let y=k=>tr(M*7+k)-.5,s=qn.top-qn.thick/2+.004*y(1),E=qn.t;t(h++,f(w+.006*y(2),-E+.02*y(3),s+.003*y(4)),f(w-.006*y(2),E+.02*y(5),s-.003*y(4)),p,g,qn.thick/2,{rows:9,r:.009,dark:(k,b,T,A)=>Ns(T)>E-.014?.5:(Ns(A)>.5?.5:1)*(b>0?.55:1)*(1-.3*g2(0,x2(1,(Ns(T)-.25)/.05)))})}h=50;for(let w of[-1,1]){let g=w<0?.42:-.36,M=(In.y[0]+In.y[1])/2;for(let[y,s]of[[qn.s[0]-.012,g-.004],[g+.004,qn.s[1]+.012]]){let E=tr(h*3)-.5;t(h++,f(y,w*In.t+.006*E,M),f(s,w*In.t-.006*E,M+.003*E),c,In.w,(In.y[1]-In.y[0])/2,{rows:16,r:.013,dark:(b,T)=>T>.01?.66:1});let k=Math.round((s-y)/.85);for(let b=0;b<k;b++)o(f(y+(s-y)*(b+.5)/k+.05*(tr(h*5+b)-.5),w*In.t,In.y[1]-6e-4),m,h*9+b-450)}}h=60;for(let w of[-1,1])for(let g of[-1,1])t(h++,f(w*xt.end[0],g*xt.end[1],dl.foot),f(w*xt.end[0],g*xt.end[1],bn.y[0]+.004),p,dl.s,dl.t,{rows:6,r:.012,dark:(M,y,s)=>s>.52?.62:1});for(let w of[-1,1])t(h++,f(w*_o.s,-_o.t-.012*w,(_o.y[0]+_o.y[1])/2),f(w*_o.s,_o.t-.01*w,(_o.y[0]+_o.y[1])/2),p,_o.w,(_o.y[1]-_o.y[0])/2,{rows:9,r:.01,dark:(g,M,y)=>Ns(y)<.44?.52:1});let x=60;for(let w of[-1,1])for(let g of[-1,1])o(f(w*(_o.s+_o.w-4e-4),g*xt.middle,.078),p.clone().multiplyScalar(w),x++);h=hl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((w,g)=>t(h++,f(0,w*xt.middle,hr.foot),f(v[g][0],w*xt.middle+v[g][1],hr.top-.02*g),p,hr.r,hr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(M,y,s)=>{let E=(hr.foot+hr.top)/2+s;return E<.42&&E>.1&&y*w<0?.74:1}}));let[z,S]=xt.mooring;t(h++,f(z,S,hr.foot),f(z-.004,S+.006,Fr.top),p,Fr.r,Fr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(w,g,M)=>{let y=(hr.foot+Fr.top)/2+M;return Ns(y-Fr.tie+.03)<.075?.66:1}});{let g=e?40:76,M=e?5:8,y=Fr.r*.985+.0135*.82,s=2.62,E=Math.atan2(.48-S,2.645-z),k=[],b=0,T=null,A=null;for(let H=0;H<=g;H++){let R=H/g,_=E-R*s*ul,L=wn(z+d0(_)*(y+.004*On(R*40)),S+On(_)*(y+.004*On(R*40)),Fr.tie-.003-R*s*.0135*1.92+.004*On(_*2+1));k.push(L)}{let H=k[g],R=E-s*ul,_=wn(d0(R),On(R),0),L=wn(On(R),-d0(R),0);for(let B=1;B<=10;B++){let F=B/10;k.push(H.clone().addScaledVector(_,.016*On(F*2.4)).addScaledVector(L,.04*On(F*1.6)).add(wn(0,0,-.19*F*(.45+.55*F))))}}let D=[];k.forEach((H,R)=>{let _=f(H.x,H.y,H.z),L=k[x2(R+1,k.length-1)],B=k[g2(R-1,0)],F=f(L.x,L.y,L.z).sub(f(B.x,B.y,B.z)).normalize(),U=wn(0,0,0);A=(A||m.clone()).addScaledVector(F,-(A||m).dot(F)).normalize(),U.crossVectors(F,A),T&&(b+=_.distanceTo(T)),T=_;let X=R===k.length-1,K=R>k.length-3?1.22:1;for(let oe=0;oe<M;oe++){let Q=oe/M*ul,J=A.clone().multiplyScalar(d0(Q)).addScaledVector(U,On(Q));D.push(n(_.clone().addScaledVector(J,.0135*(X?.55:K)),J,[b,Q,0,ml],[.0135,.0135,1,R<g?.86:1]))}});for(let H=0;H+1<k.length;H++)for(let R=0;R<M;R++){let _=D[H*M+R],L=D[H*M+(R+1)%M],B=D[(H+1)*M+R],F=D[(H+1)*M+(R+1)%M];r.push(_,L,B,L,F,B)}let C=(k.length-1)*M;for(let H=1;H+1<M;H++)r.push(D[C],D[C+H+1],D[C+H])}return i()}var wx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${y2-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${ml-.5}&&id<${ml+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${hl-.5}&&id<${hl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function b2(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),n.uniforms.uPierSea=t,n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+lf+na+wx+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function S2(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,l=.31,d=a+l,u=0;for(let p=0;p<n.count;p++){let c=n.getY(p)*i[5]+i[13];if(c>d||c<a-.002)continue;let m=n.getX(p)*i[0]+n.getZ(p)*i[8]+i[12],f=n.getX(p)*i[2]+n.getZ(p)*i[10]+i[14],h=a-t(m,f)+.045;if(!(h<=0||h>.61)){if(n.setY(p,n.getY(p)-h*(d-c)/(l*i[5])),r){let x=r.getX(p),v=r.getY(p)/(1+h/l),z=r.getZ(p),S=1/Math.max(1e-4,Math.sqrt(x*x+v*v+z*z));r.setXYZ(p,x*S,v*S,z*S)}u++}}return u&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),u}function M2(e,t,o,n,r,i){let a=e.position,l=e._root3q,d=n.elements,u=a.array,p=l.array;if(!(u instanceof Int16Array&&a.normalized&&p instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,m=a.offset||0,f=o.x/32767,h=o.y/32767,x=o.z/32767,v=d[0]/32767,z=d[5]/32767,S=d[10]/32767,w=r<=2.04?[2.04]:[1,4,8];function g(M,y,s,E,k,b,T){for(let A=M;A<y;A++){let D=t[A],C=t[A+1];if(D===C)continue;let H=p[D*4+3]*(8/32767);if(!H)continue;let R=d[12]+p[D*4]*v,_=d[13]+p[D*4+1]*z,L=d[14]+p[D*4+2]*S,B=(p[4*D]+32768>>11)*32+(p[4*D+2]+32768>>11),F=s[B];if(!F){F=new Float64Array(2+w.length*4);for(let te=0;te<F.length;te+=2)F[te]=1/0,F[te+1]=-1/0;s[B]=F,F.number=E.push(F)-1}T[A-M]=F.number,k[0]=Math.min(k[0],R),k[2]=Math.min(k[2],L),b[0]=Math.max(b[0],R),b[2]=Math.max(b[2],L);let U=0,X=0,K=0,oe=0,Q=0,J=0;for(let te=D*c+m,ne=C*c+m;te<ne;te+=c){let P=u[te],Z=u[te+2];U=Math.min(U,P),X=Math.max(X,P),K=Math.min(K,Z),oe=Math.max(oe,Z);let N=u[te+1];Q=Math.min(Q,N),J=Math.max(J,N)}let se=h*Math.min(1,H);F[0]=Math.min(F[0],_+Q*se),F[1]=Math.max(F[1],_+J*se);for(let te=0;te<w.length;te++){let ne=Math.min(H,w[te]),P=2+te*4;F[P]=Math.min(F[P],R+U*f*ne),F[P+1]=Math.max(F[P+1],R+X*f*ne),F[P+2]=Math.min(F[P+2],L+K*x*ne),F[P+3]=Math.max(F[P+3],L+oe*x*ne)}}}return(M,y)=>{let s=[],E=w.map(()=>[]),k=[1/0,0,1/0],b=[-1/0,0,-1/0],T=new Uint16Array(y-M);g(M,y,[],s,k,b,T);for(let A of s)for(let D=0;D<w.length;D++){let C=new ft,H=2+D*4;C.min.set(A[H]-.39,A[0]-.19,A[H+2]-.39),C.max.set(A[H+1]+.39,A[1]+.02,A[H+3]+.39),E[D].push(C)}return{min:k,max:b,groups:E,knobs:i,tileOf:T}}}var E2={path_shale:.08,path_grass:.07,rod_fittings:.08},Os=[],pl=new Mo;function z2(e){return Os.length=0,e.traverse(t=>{t.isMesh&&E2[t.name]&&Os.push(t)}),Os}function bx(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),pl.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),pl.center.distanceTo(t)-pl.radius>E2[e.name]*o}function k2(e,t,o,n=()=>null,r=()=>[],i=null,a=()=>null,l=()=>null){let d=new Pe,u=new io,p=[],c=new Pe,m=new io,f=new Y,h=new Le,x=0,v=[];function z(E,k,b,T){let A=v[x-1]||={at:new Pe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&A.look&&A.at.equals(E)&&A.block===b&&A.bank===T&&(!b||b.solid)||(A.n++,A.at.copy(E),A.look=k,A.block=b,A.bank=T),A.n}let S=Ti(new Pe);function w(){for(;p.length;)p.pop().isolaOccluded=!1}function g(E,k=!1){if(i)for(let b of i.bodies)b.mesh.isolaRanges=!k&&E>0&&b.shown?.[E-1]||null;for(let b of t)b.mesh.isolaRanges=E>0&&b.runs?.[E-1]?.live?b.runs[E-1]:null}let M=e.onBeforeRender,y=e.onAfterShadows,s=e.onAfterRender;return e.onBeforeRender=function(E,k,b){M.apply(this,arguments),x++;let T=o.bladeView!==!1&&!o.lodRangeOff&&b.isPerspectiveCamera&&!b.isArrayCamera;T&&u.setFromProjectionMatrix(d.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse));let A=T&&o.houseHides!==!1?n(b):null,D=T&&o.bankHides!==!1?l(b):null,C=D?A?{hides:L=>D.hides(L)||A.hides(L)}:D:A,H=T&&i?a(b):null,R=z(d,T,A,D);for(let L of t){let{mesh:B,c:F,width:U}=L;if(!F.cells)continue;let X=(L.runs||=[])[x-1]||={starts:new Int32Array(F.cells.first.length),counts:new Int32Array(F.cells.first.length),count:0,live:!1};if(X.live=!o.lodRangeOff,!X.live||!B.visible||B.isolaOccluded)continue;let K=F.cells.groups[U];(X.sight!==R||X.boxes!==K||X.culled!==B.frustumCulled||!$f(X.pass,L.pass))&&(jf(L,K,T&&B.frustumCulled?u:null,B.frustumCulled?C:null,X),X.sight=R,X.boxes=K,X.culled=B.frustumCulled,X.pass=L.pass),!X.count&&T&&B.frustumCulled&&(B.isolaOccluded=!0,p.push(B))}let _=null;if(i)for(let L of i.bodies){let{mesh:B}=L,F=L.shown||=[];T&&L.frame&&L.frame!==_&&(_=L.frame,m.setFromProjectionMatrix(c.copy(L.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(b.matrixWorld).applyMatrix4(L.frame),f.grain=Xf.px/(.5*b.projectionMatrix.elements[5]*E.getDrawingBufferSize(h).y)):f.grain=0),T&&B.userData.early&&B.visible&&B.onBeforeRender(E,k,b);let U=T&&o.bodyRuns!==!1&&B.visible&&!B.isolaOccluded?i.pass(L,x-1,L.frame?m:u,L.indoors?H:L.house&&A?.solid?o.houseSelf===!1?null:A.self||null:A,L.frame?f:null,H||A&&!A.solid?0:R):null;F[x-1]=U,U&&!U.count&&(B.isolaOccluded=!0,p.push(B))}if(T&&Os.length&&E?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(b.matrixWorld);let L=.5*Math.abs(b.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(h).y);for(let B of Os)B.visible&&!B.isolaOccluded&&bx(B,f,L)&&(B.isolaOccluded=!0,p.push(B))}if(A?.solid)for(let{mesh:L,drift:B}of r())L.visible&&!L.isolaOccluded&&L.geometry.boundingBox&&A.hides(S.local(L,B))&&(L.isolaOccluded=!0,p.push(L));g(x,!0)},e.onAfterShadows=function(){w(),g(x),y&&y.apply(this,arguments)},e.onAfterRender=function(){s&&s.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{w(),x=0,g(0)}}var Is=-3.52,T2=.812,m0=.28,Sx=.015,{abs:Mx,floor:R2,max:Ex,min:_2,round:A2}=Math;function zx(e){let t=ht.x[0]+.12,o=ht.x[1]-.12,n=_2(Is-ht.z[0],ht.z[1]-Is)-.12,r=A2((o-t)/m0),i=A2((n-.06)/m0),a=new Y,l=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[p,c]of e)for(let m=0;m<p.count;m++){a.fromBufferAttribute(p,m).applyMatrix4(c);let f=Mx(a.z-Is),h=R2((a.x-t)/m0),x=R2((f-.06)/m0),v=a.y+T2*f,z=u[a.z>Is?1:0];for(let S of[h,h+1])for(let w of[x,x+1])S>=0&&S<=r&&w>=0&&w<=i&&(z[w*(r+1)+S]=_2(z[w*(r+1)+S],v))}return u.forEach((p,c)=>{let m=l.length/3,f=0;for(let h of p)h<1/0&&(f=Ex(f,h));if(f)for(let h=0;h<=i;h++)for(let x=0;x<=r;x++){let v=p[h*(r+1)+x],z=.06+(n-.06)*h/i;if(l.push(t+(o-t)*x/r,(v<1/0?v:f-.25)-T2*z-Sx,Is+(c?z:-z)),x&&h){let S=m+h*(r+1)+x;d.push(S,S-1,S-r-1,S-1,S-r-2,S-r-1)}}}),{pos:l,index:d}}function L2(e,t,o){let n=new Pe().copy(o.matrixWorld).invert(),r=[];e.traverse(u=>{let p=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(u.matrixWorld)]))});let{pos:i,index:a}=zx(r);if(!a.length)return null;let l=new ot;l.setAttribute("position",new $e(i,3)),l.setAttribute("normal",new $e(i.map((u,p)=>p%3===1?1:0),3)),l.setIndex(a);let d=new He(l,new Et({color:3809557,side:Ze}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var kx=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:i},constant:a})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+i*(i>0?t.z:o.z)+a>=1e-6),vl=128,C2=2400,H2=2;function Tx(e,t=C2){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var Rx=new Pe;function D2(e,t,o,n=e.geometry.attributes.position,r=null){let i=(r?Rx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:n.count,l=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,u=n.offset||0,p=n.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,c=[];for(let m=0;m<a;m+=vl*3){let f=new ft,{min:h,max:x}=f;for(let v=m,z=Math.min(a,m+vl*3);v<z;v++){let S=(t?t[v]:v)*d+u,w=l[S]*p,g=l[S+1]*p,M=l[S+2]*p,y=i[0]*w+i[4]*g+i[8]*M+i[12],s=i[1]*w+i[5]*g+i[9]*M+i[13],E=i[2]*w+i[6]*g+i[10]*M+i[14];y<h.x&&(h.x=y),y>x.x&&(x.x=y),s<h.y&&(h.y=s),s>x.y&&(x.y=s),E<h.z&&(h.z=E),E>x.z&&(x.z=E)}c.push(f.expandByScalar(o))}return c}function P2(){let e=[],t=new WeakSet,o=[],n={};function r(c,m=.02,f=!1){if(t.has(c)||!Tx(c,f||c.userData.houseWarp?1:C2))return null;t.add(c),c.updateWorldMatrix(!0,!1);let h=c.geometry,x=new Map,v=c.matrixWorld.clone(),z=f?.isMatrix4?o.find(w=>w.equals(f))||o[o.push(f.clone())-1]:null;for(let w of new Set([h.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(w===void 0||w&&!w.array)continue;let g=D2(c,w?w.array:null,m,void 0,z),M=new ft;for(let y of g)M.union(y),z&&(y.room=!0,y.slack=Math.max(0,m-.02));x.set(w||n,{boxes:g,all:M,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:h.attributes.position.count})}let S={mesh:c,g:h,at:v,levels:x,runs:[],stray:m,indoors:!!f,frame:z,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Yr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...x.values()].map(w=>w.boxes.length))};return e.push(S),S}function i(c,m=null){let f=e.find(z=>z.mesh===c),h=c.userData.lod,x=c.geometry.attributes.position;if(!f||!h||!f.at.equals(c.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let z of[h.near,h.far,...(h.fine||[]).map(S=>S.index)])if(z?.array&&!f.levels.has(z)){let S=D2(c,z.array,f.stray,v,f.frame),w=new ft;for(let g of S)w.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(z,{boxes:S,all:w,bytes:z.array.BYTES_PER_ELEMENT,count:z.count}),S.length>f.most&&(f.most=S.length,f.runs.length=0)}}}function a(c,m,{whole:f,ranges:h,boxes:x,levels:v},z){let S=e.find(M=>M.mesh===c);if(!S||!S.frame||S.own||!S.levels.has(c.geometry.index))return!1;let w=[],g=new ft;for(let M=0;M<x.length;M+=6){let y=new ft;y.min.fromArray(x,M),y.max.fromArray(x,M+3),y.expandByScalar(S.stray),y.room=!0,y.slack=Math.max(0,S.stray-.02),w.push(y),g.union(y)}return S.levels.set(m,{boxes:w,all:g,bytes:m.array.BYTES_PER_ELEMENT,count:f,ranges:h,levels:v,errors:z}),w.length>S.most&&(S.most=w.length,S.runs.length=0),c.geometry.setIndex(m),c.geometry.setDrawRange(0,f),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,m,f,h,x=null,v=0){let{mesh:z,g:S,at:w}=c,g=z.geometry===S?c.levels.get(S.index||n):null;if(!g||!z.frustumCulled||!w.equals(z.matrixWorld))return null;let{count:M}=g,y=c.runs[m]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},s=Math.max(0,S.drawRange.start),E=Math.min(M,s+S.drawRange.count),k=x?x.grain:0;return v&&y.sight===v&&y.level===g&&y.block===h&&y.grain===k&&y.from===s&&y.upto===E?y.said:(y.sight=v,y.level=g,y.block=h,y.grain=k,y.from=s,y.upto=E,y.said=u(c,g,y,f,h,x,s,E))}function u(c,m,f,h,x,v,z,S){let{boxes:w,bytes:g}=m;if(f.count=f.drawn=0,!h.intersectsBox(m.all))return f;let M=kx(h,m.all);if(x?.apart?.(m.all)&&(x=null),c.own)return w.some(b=>(M||h.intersectsBox(b))&&!(x&&x.hides(b)))?null:l;if(m.ranges){let{ranges:b,levels:T,errors:A}=m,D=0,C=-1;for(let H=0;H<w.length;H++){let R=w[H];if(!(M||h.intersectsBox(R))||x&&x.hides(R))continue;let _=0;if(v){let F=Math.max(R.min.x-v.x,0,v.x-R.max.x),U=Math.max(R.min.y-v.y,0,v.y-R.max.y),X=Math.max(R.min.z-v.z,0,v.z-R.max.z),K=Math.sqrt(F*F+U*U+X*X)*v.grain;for(;_<A.length&&A[_]<=K;)_++}let L=b[(H*T+_)*2],B=b[(H*T+_)*2+1];B&&(L===C?f.counts[D-1]+=B:(f.starts[D]=L*g,f.counts[D++]=B),C=L+B,f.drawn+=B)}return f.count=D,f}let y=vl*3,s=0,E=-H2-2,k=0;for(let b=Math.floor(z/y),T=Math.min(w.length,Math.ceil(S/y));b<T;b++){if(!(M||h.intersectsBox(w[b]))||x&&x.hides(w[b]))continue;let A=Math.max(z,b*y),D=Math.min(S,(b+1)*y);s&&b-E<=H2+1?f.counts[s-1]+=D-k:(f.starts[s]=A*g,f.counts[s++]=D-A),E=b,k=D}f.count=s;for(let b=0;b<s;b++)f.drawn+=f.counts[b];return f}return{add:r,boxesNow:c=>e.find(f=>f.mesh===c&&!f.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(m=>m.mesh===c),levelsOf:i,graded:a,pass:d,bodies:e}}var B2={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Wa(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(B2[e.name])return B2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:0}var{abs:h0,atan2:p0,ceil:W2,cos:xl,floor:qs,max:Gs,min:_x,PI:gl,sin:yl,sqrt:F2}=Math,v0=(e,t)=>F2(e*e+t*t),Ao=300,Fa=.5,Ax=84,pr=W2(Ax/Fa),Lx=.06,Hx=.1,wl=.06,Dx=0;function N2(e,t=.02){let{N:o,x0:n,z0:r,cw:i,ch:a,h:l}=e,d=new Float32Array(Ao*pr),u=new Float32Array(Ao),p=NaN,c=0,m=0,f=0,h=2*gl/Ao,x=0,v=!0,z=0,S=new Float64Array(o*o).fill(-9);for(let b=0;b<o-1;b++)for(let T=0;T<o-1;T++){let A=b*o+T;S[A]=_x(l[A],l[A+1],l[A+o],l[A+o+1])}let w=new Float64Array(pr),g=new Float64Array(pr),M=new Int32Array(Ao);function y(b){M[b]=z;let T=o-1,A=t+Lx,D=xl(f+b*h),C=yl(f+b*h),H=-1/0,R=v,_=0;for(let L=0,B=b*pr;L<pr;L++,B++){let F=w[L],U=qs((p+D*F-n)/i-.5),X=qs((m+C*F-r)/a-.5),K=U<0||X<0||U>=T||X>=T?-9:S[X*o+U];if(K<A)H=-1/0,R=!1;else{let oe=(K-Hx-c)/g[L];oe>H&&(H=oe),R&&(_=g[L])}d[B]=H}u[b]=_}function s(b){if(!(b.y<t-.2))return!1;if(h0(b.x-p)+h0(b.y-c)+h0(b.z-m)<wl)return!0;p=b.x,c=b.y,m=b.z,z=++Dx;let T=n+o*i,A=r+o*a;if(x=qs(v0(Gs(n-p,0,p-T),Gs(r-m,0,m-A))/Fa)*Fa,v=x<4,f=-gl,h=2*gl/Ao,!v){let D=p0((r+A)/2-m,(n+T)/2-p),C=xl(D),H=yl(D),R=0;for(let _ of[n-p,T-p])for(let L of[r-m,A-m])R=Gs(R,h0(p0(C*L-H*_,C*_+H*L)));f=D-R,h=2*R/(Ao-1)}for(let D=0;D<pr;D++)w[D]=x+(D+.5)*Fa,g[D]=x+(D+1)*Fa;return!0}function E(b){return b.bank>>1!==z&&(b.bank=z*2+(k(b)?1:0)),(b.bank&1)===1}function k({min:b,max:T}){let A=Gs(b.x-p,0,p-T.x),D=Gs(b.z-m,0,m-T.z),C=v0(A,D)-wl,H=qs((C-x)/Fa)-2;if(H<0||H>=pr)return!1;let R=(b.x+T.x)/2-p,_=(b.z+T.z)/2-m,L=p0(_,R),B=v0(T.x-b.x,T.z-b.z)/2,F=v0(R,_);if(F<2*B)return!1;let U=B/F2(F*F-B*B),X=F+B,K=(T.y-c+wl)/C,oe=v?L-f:p0(yl(L-f-h*Ao/2),xl(L-f-h*Ao/2))+h*Ao/2,Q=qs((oe-U)/h)-1,J=W2((oe+U)/h)+1;if(!v&&(Q<0||J>=Ao))return!1;for(let se=Q;se<=J;se++){let te=(se%Ao+Ao)%Ao;if(M[te]!==z&&y(te),!(d[te*pr+H]>K)||u[te]&&X>u[te]-1)return!1}return!0}return{from:s,hides:E}}var O2=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Bx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Cx=[7,4,9,9,4,11,4,0,11,11,0,13],x0=[O2,Bx,Cx];function I2(e,t){let o=0,n=e.length*16;for(;o<n;){let r=o+n>>1;e[r>>4]>t?n=r:o=r+1}return o*3}function q2(e,t,o){let n=e.index.array,r=n.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let f=m*48,h=n[f];for(let v=1;v<48;v++)if(n[f+v]!==h+O2[v])return null;let x=Math.min(4095,Math.max(0,t(h)*4096|0));i[m]=x<<16|m}i.sort();for(let m=0;m<r;m++)a[m]=t(n[(i[m]&65535)*48]);let l=I2(a,o),d=l/48,u=[],p=0;for(let m of x0)u.push(p),p+=d*m.length;let c=new n.constructor(p);for(let m=0;m<d;m++){let f=n[(i[m]&65535)*48];x0.forEach((h,x)=>{for(let v=0;v<h.length;v++)c[u[x]+m*h.length+v]=f+h[v]})}return e.setIndex(new e.index.constructor(c,1)),{split:l,seeds:a,at:u}}function bl(e,{split:t,seeds:o,at:n},r,i,a){let l=I2(o,r)/48,d=a?2:Math.min(2,Math.floor(i)),u=x0[d].length,p=d<2&&l*48===t?Math.floor(l*(i-d)):0;e.setDrawRange(n[d]+p*u,(l-p)*u+(p?p*x0[d+1].length:0))}function G2(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let p=0;p<n;p++)r[p]=t(o[p*3]);let i=4096,a=new Uint32Array(i+1),l=p=>Math.min(i-1,Math.max(0,p*i|0));for(let p=0;p<n;p++)a[l(r[p])+1]++;for(let p=0;p<i;p++)a[p+1]+=a[p];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),u=new Float32Array(n);for(let p=0;p<n;p++){let c=a[l(r[p])]++;d[c*3]=o[p*3],d[c*3+1]=o[p*3+1],d[c*3+2]=o[p*3+2],u[c]=r[p]}return e.setIndex(new Te(d,1)),u}var V2=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},Na=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function U2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:o}},a=null,l=null,d=e,u=o,p=null,c=0;function m(x,v,z=!1){let S=x.geometry.index.count;if(p=z?q2(x.geometry,v,e):null,l=p?null:G2(x.geometry,v),a=x,f(d,u),p){let w=null,g=x.geometry;x.onBeforeShadow=()=>{w={...g.drawRange},bl(g,p,d,1,!0)},x.onAfterShadow=()=>{w&&g.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${S/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/S*100).toFixed(0)} %`)}function f(x,v,z=!1){i.uLeafKeep.value=x,i.uLeafScale.value=v,p?bl(a.geometry,p,x,c,z):a&&a.geometry.setDrawRange(0,V2(l,x))}function h(x,v=0){if(c=r?Na(10,17,x)+Na(18,30,x):Na(Math.max(10,.017*v),Math.max(18,.034*v),x)+Na(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let z=Na(r.from,r.to,x);d=e+(r.keep-e)*z,u=Math.min(Math.sqrt(.76/d),o)}return d}return{uniforms:i,attach:m,update:h,main:()=>f(d,u),mirror:()=>f(Math.min(t,d*(t/e)),r?u:n,!0),keep:e}}function $2({near:e=1,far:t=.3,from:o=40,to:n=90}){let r=[];function i(l,d){let u=G2(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function a(l){for(let{o:d,seeds:u}of r){let p=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),c=Math.hypot(l.position.x-p.x,l.position.z-p.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Y).x;d.geometry.setDrawRange(0,V2(u,e+(t-e)*Na(o,n,c)))}}return{attach:i,update:a}}var j2=!1;function Gn(e){j2||(j2=!0,$t({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),t.appendChild(o)}function K2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function X2(e){addEventListener("error",()=>{K2()&&Gn("The island could not load.")}),addEventListener("unhandledrejection",()=>{K2()&&Gn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Gn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Y2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var g0=8;function Z2({groundY:e,every:t=.2,radius:o=.7,fade:n=1.5}){let r=Array.from({length:g0},()=>new Rt(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Rt(1,1,-1,-1)}},a=-1e9,l=NaN,d=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);a=-1e9};function p(c,m){if(i.uPartNow.value=m,Math.hypot(c.x-l,c.z-d)>2.5&&u(),l=c.x,d=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(m-a>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let h=g0-1;h>1;h--)r[h].copy(r[h-1]);r[1].set(c.x,c.z,m,1),a=m}r[0].set(c.x,c.z,m,1)}let f=i.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let h of r)h.w>0&&m-h.z<n&&(f.x=Math.min(f.x,h.x-o),f.y=Math.min(f.y,h.y-o),f.z=Math.max(f.z,h.x+o),f.w=Math.max(f.w,h.y+o))}return{uniforms:i,update:p,clear:u,on:i.uPartOn}}var y0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${g0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${g0-1}; i++) {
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
`;var Q2=3,Kt=1,Ml={desk:2.2,phone:4},Px=(e,t="desk")=>Math.pow(Ml[t]/Math.max(e,Ml[t]),1.45),Sl=30,Wx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},J2={desk:2300,phone:760},Fx=e=>Wx[e].map(([t,o],n,r)=>{let i=n?r[n-1][0]:0;return{to:t,pairs:o,from:i,blades:Math.ceil(J2[e]*Px(i,e))}}),w0=(e,t,o)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(o,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},b0=(e,t,o)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,l=i*i*(3-2*i),d=a*a*(3-2*a),u=(p,c,m)=>p+(c-p)*m;return u(u(w0(n,r,o),w0(n+1,r,o),l),u(w0(n,r+1,o),w0(n+1,r+1,o),l),d)};function Nx(e,t){let o=.42*b0(.23*e+.11*t,.23*t-.11*e,1)+.33*b0(.61*e-.34*t,.61*t+.34*e,2)+.25*b0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(o-.5)*1.9+.5)),b0(.31*e-.2*t,.31*t+.2*e,4)]}function eh(e,t,o,n=320){let r=new Uint16Array(n*n*4),i=ts.toHalfFloat;for(let l=0,d=0;l<n;l++)for(let u=0;u<n;u++){let p=e.x+(u+.5)/n*e.z,c=e.y+(l+.5)/n*e.w,m=t(p,c);r[d++]=i(m),r[d++]=i(m>-.06?Math.max(-.5,Math.min(1,o(p,c))):-.5);let[f,h]=Nx(p,c);r[d++]=i(f),r[d++]=i(h)}let a=new Qr(r,n,n,mi,Xn);return a.magFilter=a.minFilter=dn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var Ox=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${Sl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${Sl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${Sl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.56+.86*tuft.z*tuft.z+.18*tuft.x)*(.64+.72*swell)*mix(.74,1.12,hill)*held*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*mix(.55,1.,rim);

  float low_=fract(g.z*41.7+h.x*3.1);
  #ifdef EASED
  L*=mix(.42,1.,smoothstep(0.,.70,low_));
  #else
  L*=mix(.47,1.,smoothstep(0.,.30,low_));
  #endif

  if(L<mix(.045,.012,smoothstep(.06,.14,soil.r)))return;

  float a=6.2831853*mix(h.z,soil.a+.42*(h.z-.5),.38); vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
  float bend=.22+.60*h.x*h.x+.18*tuft.x;

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.571*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));
  float beat=uWt*(8.2+5.6*h.x)+6.2831853*h.y; blown+=vec2(sin(beat),sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)+partPush(root)*.62;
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
`,Ix=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,qx=[],S0=[],Gx=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Vx(e,t,o,n,r){for(let i=0;i<e.length;i++){let{normal:a,constant:l}=e[i];if(!(a.x*(t+(a.x>0?Kt+.35:-.35))+a.y*(a.y>0?r+.35:n)+a.z*(o+(a.z>0?Kt+.35:-.35))+l>0))return!1}return!0}function Ux(e,t){let o=e.image.width,n=e.image.data,r=ts.fromHalfFloat,i=f=>Math.floor((t.x+(f+.5)/o*t.z)/Kt),a=f=>Math.floor((t.y+(f+.5)/o*t.w)/Kt),l=i(0),d=a(0),u=i(o-1)-l+1,p=a(o-1)-d+1,c=new Float64Array(u*p).fill(1/0),m=new Float64Array(u*p).fill(-1/0);for(let f=0;f<o;f++)for(let h=0;h<o;h++){let x=(f*o+h)*4,v=r(n[x]);if(r(n[x+1])<=0||v<.05)continue;let z=(i(h)-l)*p+a(f)-d;c[z]=Math.min(c[z],v),m[z]=Math.max(m[z],v)}return{a:l,c:d,w:u,h:p,low:c,high:m}}function $x(e,t,o,n,r){let{a:i,c:a,w:l,h:d,low:u,high:p}=n,c=o.at(-1).to,m=0,f=Math.max(i,Math.floor((e.x-c)/Kt)),h=Math.min(i+l-1,Math.floor((e.x+c)/Kt)),x=Math.max(a,Math.floor((e.z-c)/Kt)),v=Math.min(a+d-1,Math.floor((e.z+c)/Kt));for(let z=f;z<=h;z++)for(let S=x;S<=v;S++){let w=z*Kt,g=S*Kt,M=Math.max(w-e.x,0,e.x-w-Kt),y=Math.max(g-e.z,0,e.z-g-Kt);if(M*M+y*y>c*c*1.0001)continue;let s=(z-i)*d+S-a,E=u[s],k=p[s];if(k<E)continue;let b=Math.max(E-e.y,0,e.y-k),T=Math.sqrt(M*M+b*b+y*y);if(T>=c||t&&!Vx(t,w,g,E,k))continue;let A=qx[m]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<o.length&&!(T<o[D].to);)D++;A.x=w,A.z=g,A.d=T,A.level=D,S0[m++]=A}S0.length=m,S0.sort(Gx);for(let z=0;z<m;z++)r(S0[z]);return m}function th(e,t,o,n){t.uTurf.value=o;let r=Fx(e),i=new Do,a=new Pe,l=new io,d=new Le;i.name="fine_turf";let u=new _t({side:Ze,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:or+Rn+Mi+y0()+zs+fm+t0+Ox,fragmentShader:Ix,uniforms:{...t,uMost:{value:J2[e]},uReach:{value:r.at(-1).to},uFull:{value:Ml[e]},uPx:{value:.001}}});u.name="fine turf";let p=Ux(o,n),c=(S,w)=>(Math.round(S/Kt)-p.a)*p.h+Math.round(w/Kt)-p.c,m=r.map((S,w)=>{let g=new j1,M=r[w+1],y=e==="phone"?S.to+100*S.pairs+(M&&M.pairs<S.pairs?1e3*M.pairs:0):0,s=e==="phone"?1:{3:1.14,4:1.03}[S.pairs]||1,E=[],k=[],b=Math.ceil(Math.PI*((S.to/Kt+1.5)**2-Math.max(0,S.from/Kt-1)**2));for(let D=0;D<S.pairs;D++){let C=D/(S.pairs-1);E.push(C,-s,y,C,s,y),D&&(k.push(D*2-2,D*2-1,D*2),D<S.pairs-1&&k.push(D*2-1,D*2+1,D*2))}g.setAttribute("position",new $e(E,3)),g.setIndex(k);let T=new N1(new Float32Array(b*4),4,!1,S.blades);T.setUsage(hi),g.setAttribute("aSquare",T),g.instanceCount=0;let A=new He(g,u);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(Q2),i.add(A),{m:A,g,squares:T,most:b,count:0,blades:S.blades}}),f=()=>{for(let S of m)S.m.visible=S.count>0,S.g.instanceCount=S.count*S.blades,S.count&&(S.squares.clearUpdateRanges(),S.squares.addUpdateRange(0,S.count*4),S.squares.needsUpdate=!0)},h=({x:S,z:w,level:g})=>{let M=m[g];if(M.count>=M.most)return;let y=Math.sin(S*12.9898+w*78.233)*43758.5453,s=M.squares.array,E=M.count++*4;s[E]=S,s[E+1]=w,s[E+2]=y-Math.floor(y),s[E+3]=M.blades},x=new Map,v=(S,w)=>{let g=c(S,w),M=x.get(g);return M||x.set(g,M=new ft(new Y(S-.35,p.low[g]-.05,w-.35),new Y(S+Kt+.35,p.high[g]+.5,w+Kt+.35))),M},z={group:i,levels:r,material:u,on:!0,squares:0,update(S,w){if(i.visible=z.on&&S.position.y<24,!!i.visible){S.layers.enable(Q2),S.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse)),w.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(S.projectionMatrix.elements[5]*d.y);for(let g of m)g.count=0;z.squares=$x(S.position,l.planes,r,p,h),f()}},cut(S){if(!(!S||!i.visible)){z.squares=0;for(let w of m){let g=w.squares.array,M=0;for(let y=0;y<w.count;y++){let s=y*4;S.hides(v(g[s],g[s+1]))||(M!==y&&g.copyWithin(M*4,s,s+4),M++)}w.count=M,z.squares+=M}f()}}};return z}var jx=e=>e!==0&&(e&1)===0,oh=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,nh=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function rh(e,t,o,n,r,i){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let a=n+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/i.y);return a}function ah(e,t,o,n,r){let i=1/0,a=-1/0;for(let d=t;d<t+o;d++){let u=e.getY(d);u<i&&(i=u),u>a&&(a=u)}let l=n+i*r;return l>.03&&l<1&&(a-i)*r>.02?l+.02:0}function sh(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+o[r]-2),a=i+3,l=i-6,d=i-3,u=0,p=0;for(let m=0;m<3;m++){let f=e[i+m]+e[a+m]-e[l+m]-e[d+m],h=e[a+m]-e[i+m];u+=f*f/4,p+=h*h}let c=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(u)));for(let m=0;m<3;m++){let f=(e[i+m]+e[a+m])/2,h=f+c*(f-(e[l+m]+e[d+m])/2),x=.03*(e[a+m]-e[i+m]);e[i+m]=n(h-x),e[a+m]=n(h+x)}}}var Kx=.27,Xx=.23,El=.22;function ih(e,t,o,n){let r=0,i=[0,0,0,0];for(let a=o;a<n;){if(!jx(t[a*4+3])){a++;continue}let l=a*3;a+=8;let d=0,u=0,p=!1,c=0,m=0,f=0,h=0,x=0,v=0;for(let M=0;M<4;M++){let y=l+M*6,s=e[y+3]-e[y],E=e[y+4]-e[y+1],k=e[y+5]-e[y+2],b=(e[y]+e[y+3])/2,T=(e[y+1]+e[y+4])/2,A=(e[y+2]+e[y+5])/2;i[M]=Math.sqrt(s*s+E*E+k*k),i[M]>u&&(u=i[M]),M&&(d+=Math.sqrt((b-h)**2+(T-x)**2+(A-v)**2),s*c+E*m+k*f<0&&(p=!0)),c=s,m=E,f=k,h=b,x=T,v=A}if(!d||!p&&u<=Kx*d&&i[3]<=El*1.6*u)continue;r++;let z=Math.min(1,Xx*d/u),S=0,w=0,g=0;for(let M=0;M<4;M++){let y=l+M*6,s=(e[y+3]-e[y])*S+(e[y+4]-e[y+1])*w+(e[y+5]-e[y+2])*g<0?-1:1,E=s*.5*z*(M===3&&i[3]>El*u?El*u/i[3]:1);for(let k=0;k<3;k++){let b=(e[y+k]+e[y+k+3])/2,T=E*(e[y+k+3]-e[y+k]);e[y+k]=Math.round(b-T),e[y+k+3]=Math.round(b+T)}S=e[y+3]-e[y],w=e[y+4]-e[y+1],g=e[y+5]-e[y+2]}}return r}var Yx=2.823529411764706,Zx=2,Qx=130,zl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function ch(e,t,o=0,n=65536){let{nb:r,cnt:i,pat:a,root:l,phase:d,pos:u,hf:p,col:c}=e,m=new Uint32Array(r+1),f=new Map,h=new Map;for(let M=0;M<r;M++)m[M+1]=m[M]+i[M];let x=M=>a[M]*16+i[M],v=(M,y)=>(M+512)*1024+y+512,z=M=>[l[M*3]*1,l[M*3+2]*.68];for(let M=0;M<r;M++)if(d[M]<t){let[y,s]=z(M),E=v(Math.floor(y/256),Math.floor(s/256)),k=f.get(E);k||f.set(E,k=[]),k.push(M),k=h.get(x(M)),k||h.set(x(M),k=[]),k.push(M)}let S=new Float32Array(r);for(let M=0;M<r;M++)if(d[M]<t){let y=255;for(let s=m[M];s<m[M+1];s++)y=Math.min(y,p[s*4]);S[M]=y*Yx}let w=(M,y,s)=>{let E=l[M*3+1]*.033,k=Math.floor(y/256),b=Math.floor(s/256),T=0,A=0;for(let D=k-1;D<=k+1;D++)for(let C=b-1;C<=b+1;C++)for(let H of f.get(v(D,C))||[]){if(S[H]>600)continue;let R=l[H*3]*1-y,_=l[H*3+2]*.68-s,L=1/(R*R+_*_+900);T+=L*(l[H*3+1]*.033-S[H]),A+=L}return A?E-T/A:0},g=0;for(let M=0;M<r;M++){if(d[M]<t||d[M]>=n)continue;let[y,s]=z(M),E=zl(o+M),k=zl(o+M+1540483477),b=E*6.283185307179586,T=380+380*k,A=y+T*Math.cos(b),D=s+T*Math.sin(b),C=x(M),H=-1,R=1/0,_=Math.floor(A/256),L=Math.floor(D/256),B=w(M,y,s);if(B>Qx)continue;for(let J=0;J<=3&&(J-1)*256<R;J++)for(let se=_-J;se<=_+J;se++)for(let te=L-J;te<=L+J;te++)if(Math.max(Math.abs(se-_),Math.abs(te-L))===J)for(let ne of f.get(v(se,te))||[]){if(x(ne)!==C)continue;let P=Math.hypot(l[ne*3]*1-A,l[ne*3+2]*.68-D)+Zx*Math.abs(S[ne]-B);P<R&&(R=P,H=ne)}if(H<0){let J=h.get(C);if(!J)continue;H=J[Math.floor(k*J.length)]}let F=(zl(o+M+461845907)-.5)*.9,U=Math.cos(F),X=Math.sin(F),K=m[M]*4,oe=m[H]*4,Q=i[M]*4;for(let J=0;J<Q;J+=4){let se=u[oe+J],te=u[oe+J+2];u[K+J]=Math.round(U*se+X*te),u[K+J+1]=u[oe+J+1],u[K+J+2]=Math.round(U*te-X*se),p[K+J]=p[oe+J],c[K+J]=c[oe+J],c[K+J+1]=c[oe+J+1],c[K+J+2]=c[oe+J+2]}g++}return g}var _l="ISOLA_meadow_codec",Jx=843271497,Tl=11,M0=1<<Tl,lh=1<<23,E0=64,Rl=E0+88,eg=0,tg=1,og=11,ng=12,rg=13,ag=14,sg=24,mh=32,hh=mh+128,ph=hh+64,vh=ph+48,fh=vh+8;var uh=e=>e>>>1^-(e&1),ig=255/720,xh=8192,Al=32768,cg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function z0(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function T0(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function k0(e,t,o,n,r){let i=T0(e,t,o,r),a=o-.5-i*n,l=o+.5-i*n,d=a>e[t]?a:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=l,!1)}var lg=(e,t)=>e>>t&1&&e>>t+1===0;function kl(e,t,o,n,r,i,a){let l=new Float64Array(2),d=!1;for(let u=0;u<o;u++){if(lg(a,u))continue;if(!d){z0(l,0,e[(t+u)*4+n]),d=!0;continue}let p=e[(t+u)*4+n],c=T0(l,0,p,i),m=Math.round(c*r+l[0]),f=Math.round(c*r+l[1]);if(p!==m&&(p!==f||f===m)||!k0(l,0,p,r,i))return 0}return 1}function fg(e,t,o){let n=255;for(let i=0;i<o;i++)e[(t+i)*4]<n&&(n=e[(t+i)*4]);let r=0;for(let i=0;i<o;i++)e[(t+i)*4]===n&&(r|=1<<i);return r}function ug(e,t,o,n){let{nb:r,cnt:i,pat:a,root:l}=o,d=0,u=0,p=0;for(let m=0;m<r;m++){let f=i[m]=e.res(eg,8,i[m]);a[m]=e.res(tg+(f<9?f:9),0,a[m]),d=l[m*3]=e.res(og,d,l[m*3]),u=l[m*3+1]=e.res(ng,u,l[m*3+1]),p=l[m*3+2]=e.res(rg,p,l[m*3+2])}let c=new Uint32Array(r+1);for(let m=0;m<r;m++)c[m+1]=c[m]+i[m];dh(e,o,n,c,!0),t&&dh(t,o,n,c,!1)}function dh(e,t,o,n,r){let{nb:i,cnt:a,pat:l,phase:d,pos:u,hf:p,col:c}=t,m=e.enc,f=o.w,h=o.cw,x=o.cs,v=[o.step[0],o.step[2],o.step[1]],z=v.map(b=>1/b),S=new Float64Array(24),w=new Float64Array(32),g=new Float64Array(6),M=new Float64Array(3),y=[];for(let b of Object.keys(f)){let T=new Float64Array(256);f[b].forEach((A,D)=>{A&&A.forEach((C,H)=>C.forEach((R,_)=>{T[(D*4+H)*8+_]=R}))}),y[b]=T}let s=128,E=128,k=128;for(let b=0;b<i;b++){if(d[b]<xh!==r)continue;let T=n[b],A=a[b],D=l[b],C=D===0&&A===8?0:1,H=y[D],R=h[D],_=e.res(ag+(A<9?A:9),3,m?fg(p,T,A):0),L=e.res(sg+C,5,m?kl(u,T,A,0,v[0],z[0],_)|kl(u,T,A,1,v[1],z[1],_)<<1|kl(u,T,A,2,v[2],z[2],_)<<2:0),B=0,F=0,U=0,X=!1;for(let Q=0;Q<A;Q++){let J=(T+Q)*4,se=_>>Q&1,te=se&&_>>Q+1===0,ne=mh+(C*8+(Q<7?Q:7))*8;if(te)u[J]=e.res(ne+6,-B,u[J]),u[J+2]=e.res(ne+6,-U,u[J+2]),u[J+1]=e.res(ne+6,-F,u[J+1]);else{if(Q===0)M[0]=0,M[1]=0,M[2]=0;else if(H){let V=S[0],W=S[1],I=S[2],q=Q*32;for(let O=1;O<Q;O++){let j=w[O*4],ee=w[O*4+1],ae=w[O*4+2],ie=H[q+O-1],xe=H[q+8+O-1];V+=ie*j-xe*ae,I+=ie*ae+xe*j,W+=H[q+16+O-1]*ee+H[q+24+O-1]*w[O*4+3]}M[0]=V,M[1]=W,M[2]=I}else M[0]=S[(Q-1)*3],M[1]=S[(Q-1)*3+1],M[2]=S[(Q-1)*3+2];for(let V=0;V<3;V++){let W=J+V;if(X&&L>>V&1){let I=v[V],q=e.res(ne+3+V,T0(g,V*2,M[V],z[V]),m?T0(g,V*2,u[W],z[V]):0),O=q*I+g[V*2],j=q*I+g[V*2+1],ee=Math.round(O),ae=Math.round(j);if(ee===ae)u[W]=ee;else{let ie=(ee+.5-O)/(j-O),xe=ie<0?0:ie>=1?7:Math.floor(ie*8);u[W]=ee+e.res(vh+xe,0,u[W]-ee)}}else u[W]=e.res(ne+V,Math.round(M[V]),u[W])}}let P=u[J],Z=u[J+1],N=u[J+2];if(S[Q*3]=P,S[Q*3+1]=Z,S[Q*3+2]=N,Q){let V=P-S[0],W=N-S[2];w[Q*4]=V,w[Q*4+1]=Z-S[1],w[Q*4+2]=W,w[Q*4+3]=Math.sqrt(V*V+W*W)}se&&(B+=P,F+=Z,U+=N),!te&&(X?(L&1&&k0(g,0,P,v[0],z[0]),L&2&&k0(g,2,Z,v[1],z[1]),L&4&&k0(g,4,N,v[2],z[2])):(z0(g,0,P),z0(g,2,Z),z0(g,4,N),X=!0))}let K=-1;for(let Q=0;Q<A;Q++){let J=(T+Q)*4,se=_>>Q&1,te=hh+(C*8+(Q<7?Q:7))*4,ne;if(se&&K>=0)ne=e.res(te,K,p[J]);else{let P=-1,Z=-1;for(let V=Q-1;V>=0;V--){let W=p[(T+V)*4];if(W>0&&W<255){P=V;break}Z<0&&(Z=V)}let N=P>=0?1:2;if(P<0&&(P=Z),P>=0){let V=Math.round(p[(T+P)*4]+ig*(S[Q*3+1]-S[P*3+1]));V=V<0?0:V>255?255:V,ne=e.res(te+N,V,p[J])}else ne=e.res(te+3,0,p[J])}p[J]=ne,se&&K<0&&(K=ne)}let oe=T*4;for(let Q=0;Q<A;Q++){let J=(T+Q)*4,se=C*8+(Q<7?Q:7),te=ph+se*3,ne=R&&R[Q],P,Z,N;if(Q===0)P=E,Z=s,N=k;else if(ne){let j=c[oe],ee=c[oe+1],ae=c[oe+2],ie=ne[0],xe=ne[1],pe=ne[2];Z=j+ie[Q-1],P=ee+xe[Q-1],N=ae+pe[Q-1];for(let Ee=1;Ee<Q;Ee++){let he=oe+Ee*4;Z+=ie[Ee-1]*(c[he]-j),P+=xe[Ee-1]*(c[he+1]-ee),N+=pe[Ee-1]*(c[he+2]-ae)}}else Z=c[J-4],P=c[J-3],N=c[J-2];let V=e.res(te+1,Math.round(P),c[J+1]),W=V-P,I=x[se],q=e.res(te,Math.round(Z+I[0]*W),c[J]),O=e.res(te+2,Math.round(N+I[1]*W),c[J+2]);c[J]=q,c[J+1]=V,c[J+2]=O,Q===0&&(s=q,E=V,k=O)}}}function gh(e){let t=0,o=()=>{let a=0,l=0,d;do d=e[t++],a+=(d&127)*2**l,l+=7;while(d&128);return a},n=new Uint32Array(fh*Rl),r=new Uint8Array(fh*M0),i=o();for(let a=0;a<i;a++){let l=o(),d=o(),u=0,p=0;for(let c=0;c<d;c++){u+=o();let m=o();n[l*Rl+u]=m|p<<16,r.fill(u,l*M0+p,l*M0+p+m),p+=m}}return{fc:n,lut:r}}var R0=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&M0-1,i=this.lut[t<<Tl|r],a=this.fc[t*Rl+i];if(n=(a&65535)*(n>>>Tl)+r-(a>>>16),n<lh){let u=this.buf;do n=(n<<8|u[this.p++])>>>0;while(n<lh)}if(this.x=n,i<E0)return o+uh(i);let l=i-E0,d=l>>2;return o+uh(((4|l&3)<<d|this.raw(d))+E0-4)}};function yh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Jx)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function dg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function wh(e,t,o,n,r,i=!1){let a=dg(o.nb,o.nv);for(let l=0;l<o.nb;l++)a.phase[l]=cg(o.b0+l);return ug(new R0(e,n.rans,n.bits),r?new R0(e,r.rans,r.bits):null,a,t),i&&!r&&ch(a,xh,o.b0,i===!0?65536:i),mg(a)}var bh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function mg(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)o[a*4]=e.root[a*3],o[a*4+1]=e.root[a*3+1],o[a*4+2]=e.root[a*3+2],n[a*2]=e.phase[a],r[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:i.buffer}}function Ll(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+n.a,a={rans:r.subarray(i,i+n.aRans),bits:r.subarray(i+n.aRans,i+n.aRans+n.aBits)},l=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);l={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a,b:l}}function Hl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function hg(e){let t={},o=[];for(let[n,[r,i,a]]of Object.entries(bh)){let l=r*i,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*l);o.push({name:n,dst:u,stride:l,blade:d}),t[n]=u.buffer}return{views:t,put(n,r){let i=e.segments[n];for(let{name:a,dst:l,stride:d,blade:u}of o)l.set(new Uint8Array(r[a]),(u?i.b0:i.v0)*d)}}}var Sh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function pg(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let i=yh(e),a=i.segments,l=Math.min(a.length,n),d=hg(i),u=async()=>{let c=gh(Hl(i,e));for(let[m,f]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:h,b:x}=Ll(i,e,t,f);d.put(m,wh(c,i.params,f,h,x,r))}return{header:i,views:d.views}};if(!o||l<1||typeof Worker>"u")return u();let p=[];try{await new Promise((c,m)=>{let f=0,h=0,x=v=>{if(f>=a.length)return;let z=f++,{a:S,b:w}=Ll(i,e,t,a[z]),g={i:z,seg:a[z],params:i.params,twins:r,a:Sh(S),b:Sh(w)};v.tables||(g.tables=Hl(i,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let z=new Worker(o,{type:"module"});z.onmessage=({data:S})=>{if(S.error){m(new Error("meadow worker: "+S.error));return}try{d.put(S.i,S.views)}catch(w){m(w);return}++h===a.length?c():x(z)},z.onerror=S=>m(S.error||new Error("meadow worker: "+(S.message||"failed to start"))),p.push(z),x(z)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of p)c.terminate()}return{header:i,views:d.views}}var _0=class{constructor(t,o){this.name=_l,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[_l];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return pg(n,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(n=>n.views[o.stream])):null}};async function Mh(e,t,o,n){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await n();let d=e.getX(l);r[l+1]=r[l]+d,i[l]=Math.round(t.getX(l)*65535),(!o||i[l]<32768||i[l]===65535)&&(a+=d)}return{fileStart:r,bph:i,capacity:a}}async function Eh(e,t,o,n,r=!1){let i=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!l?.normalized||i.itemSize!==3||a.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||l.isInterleavedBufferAttribute||i.count!==a.count||i.count!==l.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=i.array,u=a.array,p=l.array,c=t.length-1,m=t[c],f=r||m===i.count,h=f?d:new Int16Array(3*m),x=f?u:new Uint8Array(4*m);function v(z,S){let w=3*t[z],g=4*t[z];for(let M=z;M<S;M++){let y=4*t[M+1];for(let s=4*o[M];g<y;s+=4)h[w++]=d[s],h[w++]=d[s+1],h[w++]=d[s+2],x[g++]=u[s],x[g++]=u[s+1],x[g++]=u[s+2],x[g++]=p[s]}}for(let z=0;z<c;z+=8192)z&&await n(),v(z,Math.min(z+8192,c));return{position:new Te(h.subarray(0,3*m),3,!0),paint(z,S,w){let g=new F1(x.subarray(4*S,4*w),4);z.setAttribute("color",new ns(g,3,0,!0)),z.setAttribute("_height4",new ns(g,1,3,!0))}}}var vr=e=>+(e/1048576).toFixed(1),A0="isola-visit";function zh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function vg(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,a=0;for(let d of Object.values(i.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*zh(d))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*zh(i.index)),o+=a;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[l]=(n[l]||0)+a}),{bytes:o,by:n}}function xg(e,t=[]){let o=new Set,n=0,r=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||o.has(a)||!a.image)return;o.add(a);let l=a.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let p=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);n+=p,r.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:vr(p)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))i(u&&u.value)}});for(let a of t)i(a);return r.sort((a,l)=>l.mb-a.mb),{bytes:n,list:r}}function kh(e){let{renderer:t,scene:o}=e,n=[],r=!1,i=null;try{let p=localStorage.getItem(A0);(p==="loading"||p==="ready")&&(i="died while "+p),localStorage.setItem(A0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(A0,"left")}catch{}});let a=null,l=-1e9,d=(p=!0)=>{let c=performance.now();(p||!a||c-l>1e4)&&(a={geo:vg(o),tex:xg(o,e.extraTextures||[])},l=c);let{geo:m,tex:f}=a,h=(e.targets?e.targets():[]).map(y=>({...y,mb:vr(y.w*y.h*y.bpp)})),x=+h.reduce((y,s)=>y+s.mb,0).toFixed(1),v=n.slice().sort((y,s)=>y-s),z=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,S=performance.memory?vr(performance.memory.usedJSHeapSize):null,w=e.load?e.load():{},g=y=>w[y]===void 0?null:Math.round(w[y]-w.t0),M=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[M.width,M.height],css:[innerWidth,innerHeight],geometryMB:vr(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((y,s)=>s[1]-y[1]).slice(0,12).map(([y,s])=>[y,vr(s)])),texturesMB:vr(f.bytes),textures:f.list.slice(0,12),targetsMB:x,targets:h,totalMB:+(vr(m.bytes)+vr(f.bytes)+x+(S||0)).toFixed(0),heapMB:S,frame:z,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let p=()=>{let c=d(!1),m=c.tier||{};u.textContent=[`${c.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(n.push(p),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(A0,"ready")}catch{}},snapshot:d}}var gg=.7,Th=.7,Rh=1.3,yg=1.5,Dl=.25,wg=[2,3];function _h({camera:e,grid:t,eye:o=1.8,pad:n=gg}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function i(h){let v=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let z=new Y,S=new ft().setFromObject(h),w={N:112,x0:S.min.x,z0:S.min.z,cw:(S.max.x-S.min.x)/112,ch:(S.max.z-S.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){z.fromBufferAttribute(v,g).applyMatrix4(h.matrixWorld);let M=Math.min(111,Math.max(0,Math.floor((z.x-w.x0)/w.cw))),s=Math.min(111,Math.max(0,Math.floor((z.z-w.z0)/w.ch)))*112+M;z.y>w.h[s]&&(w.h[s]=z.y)}for(let g=0;g<6;g++){let M=w.h.slice();for(let y=0;y<112;y++)for(let s=0;s<112;s++){let E=y*112+s;if(M[E]>-1e8)continue;let k=-1e9;for(let[b,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=s+b,D=y+T;if(A<0||D<0||A>=112||D>=112)continue;let C=M[D*112+A];C>k&&(k=C)}k>-1e8&&(w.h[E]=k)}}for(let g=0;g<12544;g++)w.h[g]<-1e8&&(w.h[g]=0);r.grid=w}function a(h,x){let v=r.grid;if(!v)return 0;let z=(h-v.x0)/v.cw-.5,S=(x-v.z0)/v.ch-.5;if(z<-1||S<-1||z>v.N||S>v.N)return 0;let w=Math.min(v.N-2,Math.max(0,Math.floor(z))),g=Math.min(v.N-2,Math.max(0,Math.floor(S))),M=Math.min(1,Math.max(0,z-w)),y=Math.min(1,Math.max(0,S-g)),s=v.h,E=v.N,k=s[g*E+w]*(1-M)+s[g*E+w+1]*M,b=s[(g+1)*E+w]*(1-M)+s[(g+1)*E+w+1]*M;return k*(1-y)+b*y}let l=new Y,d=new Y;function u(h,x,v){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let z=new Y;h.matrixWorld.decompose(new Y,new xo,z);let S=h.geometry.boundingBox.clone();S.min.x-=x/z.x,S.max.x+=x/z.x,S.min.y-=x/z.y,S.max.y+=x/z.y,S.min.z-=x/z.z,S.max.z+=x/z.z,r.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:S,tag:v})}function p(h,x){h.updateWorldMatrix(!0,!1);let v=h.geometry.attributes.position,z=new Y,S=[],w=0,g=0,M=-1e9;for(let C=0;C<v.count;C+=Math.max(1,Math.floor(v.count/2e3)))z.fromBufferAttribute(v,C).applyMatrix4(h.matrixWorld),S.push([z.x,z.z]),w+=z.x,g+=z.z,M=Math.max(M,z.y);w/=S.length,g/=S.length;let y=0,s=0,E=0;for(let[C,H]of S)y+=(C-w)**2,s+=(C-w)*(H-g),E+=(H-g)**2;let k=.5*Math.atan2(2*s,y-E),b=Math.cos(k),T=Math.sin(k),A=1e9,D=-1e9;for(let[C,H]of S){let R=(C-w)*b+(H-g)*T;A=Math.min(A,R),D=Math.max(D,R)}r.lines.push({ax:w+b*A,az:g+T*A,bx:w+b*D,bz:g+T*D,r:x,top:M+x})}function c(h,x){let v=h.dot(x);v<0&&h.addScaledVector(x,-v)}function m(h){let x=1e9;for(let z of r.boxes)x=Math.min(x,z.bb.clampPoint(l.copy(h).applyMatrix4(z.inv),l).applyMatrix4(z.mat).distanceTo(h));for(let z of r.lines){let S=z.bx-z.ax,w=z.bz-z.az,g=Math.min(1,Math.max(0,((h.x-z.ax)*S+(h.z-z.az)*w)/(S*S+w*w||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(h.x-z.ax-g*S,h.z-z.az-g*w)-z.r),Math.max(0,h.y-z.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(h.x-v.x,h.z-v.z)-v.r),Math.max(0,h.y-v.top)))),x}function f(h){let x=e.position;for(let g of r.boxes){if(l.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let M=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],y=0;for(let s=1;s<6;s++)M[s]<M[y]&&(y=s);y===0?l.x=g.bb.min.x:y===1?l.x=g.bb.max.x:y===3?l.y=g.bb.max.y:y===4?l.z=g.bb.min.z:l.z=g.bb.max.z,x.copy(l.applyMatrix4(g.mat)),h&&(d.set(y===0?-1:y===1?1:0,y===3?1:0,y===4?-1:y===5?1:0).transformDirection(g.mat),c(h,d))}for(let g of r.lines){if(x.y>g.top)continue;let M=g.bx-g.ax,y=g.bz-g.az,s=M*M+y*y||1,E=Math.min(1,Math.max(0,((x.x-g.ax)*M+(x.z-g.az)*y)/s)),k=x.x-(g.ax+E*M),b=x.z-(g.az+E*y),T=Math.hypot(k,b);if(T<g.r){let A=g.r/Math.max(T,1e-4);x.x=g.ax+E*M+k*A,x.z=g.az+E*y+b*A,h&&T>1e-4&&c(h,d.set(k/T,0,b/T))}}let v=r.trunk;if(v&&x.y<v.top){let g=x.x-v.x,M=x.z-v.z,y=Math.hypot(g,M);if(y<v.r){let s=v.r/Math.max(y,1e-4);x.x=v.x+g*s,x.z=v.z+M*s,h&&y>1e-4&&c(h,d.set(g/y,0,M/y))}}let z=m(x);r.close=z<wg[r.close?1:0];let S=r.close?Math.min(e.near,Dl):r.was&&!r.hold?yg:e.near;r.was=r.close,S!==e.near&&(e.near=S,e.updateProjectionMatrix());let w=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<w&&(x.y=w,h&&h.y<0&&(h.y=0))}return{COLLIDE:r,solid:m,groundY:a,registerBox:u,registerLine:p,buildGroundGrid:i,collideCamera:f}}function Ah({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:i,fov0:a,touchFirst:l,onHeroKey:d,groundY:u=null,locked:p=()=>!1}){let c=n,m=0,f={on:!0,vel:new Y,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function h(){let _=new Y;e.getWorldDirection(_),f.pitch=Math.asin(Ko.clamp(_.y,-1,1)),f.yaw=Math.atan2(-_.x,-_.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let x={f:0,r:0},v=!1;function z(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let S=_=>{_.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",_=>{if(!(p()||!f.on||_.button>1)&&(_.pointerType==="touch"&&z(),!f.drag)){f.drag=!0,f.dragId=_.pointerId,f.lastX=_.clientX,f.lastY=_.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(_.pointerId)}catch{}}}),addEventListener("pointermove",_=>{if(p()||!f.on||!f.drag||_.pointerId!==f.dragId)return;let L=_.pointerType==="touch"?.003:.0016,B=F=>Math.max(-150,Math.min(150,F));f.lookX-=B(_.clientX-f.lastX)*L,f.lookY-=B(_.clientY-f.lastY)*L,f.lastX=_.clientX,f.lastY=_.clientY}),addEventListener("pointerup",S),addEventListener("pointercancel",S),o.addEventListener("lostpointercapture",S),o.addEventListener("contextmenu",_=>{_.preventDefault(),f.drag&&S({pointerId:f.dragId})});let w=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function M(_){let L=_.clientX-g.cx,B=_.clientY-g.cy,F=Math.hypot(L,B),U=Math.min(F/g.R,1),X=F>0?L/F:0,K=F>0?B/F:0,oe=U<.12?0:(U-.12)/.88;x.r=X*oe,x.f=-K*oe,w.style.transform=`translate(${(X*U*g.R).toFixed(1)}px, ${(K*U*g.R).toFixed(1)}px)`}function y(_){_&&_.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",_=>{if(p()||g.id>=0)return;z();let L=r.getBoundingClientRect();g.cx=L.left+L.width/2,g.cy=L.top+L.height/2,g.id=_.pointerId,r.classList.add("live");try{r.setPointerCapture(_.pointerId)}catch{}M(_),_.preventDefault()}),r.addEventListener("pointermove",_=>{_.pointerId===g.id&&M(_)}),r.addEventListener("pointerup",y),r.addEventListener("pointercancel",y),r.addEventListener("lostpointercapture",y),l&&z();function s(_){if(p())return;let B=_>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!R()?1:1-Math.exp(-_*14),F=f.lookX*B,U=f.lookY*B;f.lookX-=F,f.lookY-=U,f.yaw+=F,f.pitch=Ko.clamp(f.pitch+U,-1.25,1.25);let X=f.yaw,K=f.pitch,oe=Math.cos(K);f.push.f=(b.w?1:0)-(b.s?1:0)+x.f,f.push.r=(b.d?1:0)-(b.a?1:0)+x.r;let Q=f.ground,J=Q&&Q.update(e.position,_),se=!!(J&&J.walk),te=se?A.set(-Math.sin(X),0,-Math.cos(X)):A.set(-Math.sin(X)*oe,Math.sin(K),-Math.cos(X)*oe),ne=D.set(Math.cos(X),0,-Math.sin(X)),P=C.set(0,0,0);b.w&&P.add(te),b.s&&P.sub(te),b.d&&P.add(ne),b.a&&P.sub(ne),(x.f||x.r)&&P.addScaledVector(te,x.f).addScaledVector(ne,x.r);let Z=P.lengthSq()>0,N=u?u(e.position.x,e.position.z):0,V=N>.15?1-Math.min(1,Math.max(0,(e.position.y-N-6)/14)):0,W=J?J.speed:18,I=W+(Math.min(W,9)-W)*V;if(Z){let O=P.length();P.multiplyScalar(I*Math.min(O,1)/O)}let q=Z?4:6;if(Z&&(m+=_,m>=.65&&c.classList.add("used")),f.vel.lerp(P,1-Math.exp(-_*q)),!Z&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,_),se)Q.constrain(e.position,f.vel,_);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let O=e.position.x-14.5,j=e.position.z,ee=Math.hypot(O,j);ee>300&&(e.position.x=14.5+O*300/ee,e.position.z=j*300/ee)}f.roll=0,e.rotation.set(K,X,0,"YXZ"),se||i(f.vel),t.target.copy(e.position).addScaledVector(te,60)}let E=new Set(["w","a","s","d"]);function k(_){return _ instanceof Element&&!!_.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",_=>{if(p()||_.repeat||_.isComposing||_.metaKey||_.ctrlKey||_.altKey||k(_.target))return;let L=_.key.toLowerCase();if(L==="h"){f.ground?.guiding||d();return}E.has(L)&&(b[L]=!0,c.querySelector(`[data-key="${L}"]`).classList.add("held"),_.preventDefault())}),addEventListener("keyup",_=>{let L=_.key.toLowerCase();E.has(L)&&(b[L]=!1,c.querySelector(`[data-key="${L}"]`).classList.remove("held"))});let b={w:!1,a:!1,s:!1,d:!1};function T(){for(let _ in b)b[_]=!1;c.querySelectorAll(".held").forEach(_=>_.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),y()}addEventListener("blur",T),addEventListener("focusin",_=>{k(_.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let A=new Y,D=new Y,C=new Y;function H(_){if(p()||!(b.w||b.a||b.s||b.d)||(e.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6))return;A.normalize(),D.set(-A.z,0,A.x);let L=Math.max(t.getDistance(),8)*.2*_;C.set(0,0,0),b.w&&C.addScaledVector(A,L),b.s&&C.addScaledVector(A,-L),b.d&&C.addScaledVector(D,L),b.a&&C.addScaledVector(D,-L),e.position.add(C),t.target.add(C);let B=t.target.x-14.5,F=t.target.z,U=Math.hypot(B,F);if(U>260){let X=260/U,K=new Y(B*(X-1),0,F*(X-1));t.target.add(K),e.position.add(K)}}function R(){return b.w||b.a||b.s||b.d||!!(x.f||x.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:x,KEYS:b,syncFromCamera:h,fly:s,walk:H,releaseMovement:T,enableTouch:z,active:R,get touchActive(){return v}}}function Lh({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:i,onDprChange:a,light:l=!1,hooks:d={}}){let u=o||t.get("tier")==="phone"||l;u&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=H=>Math.min(H,l?1:u?1.5:2),c=p(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,f=m(),h=u?2e6:42e5,x=H=>{let R=innerWidth*innerHeight*H*H;return R>h?H*Math.sqrt(h/R):H},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},z=1/0;function S(){e.setDrawingBufferSize(innerWidth,innerHeight,x(f)),a()}function w(H){f=H,S()}let g,M=!1;function y(){clearTimeout(g),M=!1,g=setTimeout(()=>{M=innerWidth>0&&innerHeight>0},100)}function s(){return M?(M=!1,S(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=p(devicePixelRatio),f=Math.min(m(),z),y(),E()},{once:!0})}E();function k(H){let R=[];if(H.dpr!==void 0){if(H.dpr>=f)return null;let _=z;z=H.dpr,w(Math.min(f,z)),R.push(()=>{z=_,w(Math.min(m(),z))})}if(H.mirror){let _=i();if(!_)return null;let L=_.width;_.setSize(H.mirror,H.mirror),R.push(()=>_.setSize(L,L))}if(H.shadow){let _=r.shadow;r.shadow=Math.min(r.shadow||4096,H.shadow),R.push(()=>{r.shadow=_})}if(H.mirrorHalf){let _=r.mirrorHalf;r.mirrorHalf=!0,R.push(()=>{r.mirrorHalf=_})}if(H.shadowHold){let _=r.shadowHold;r.shadowHold=!0,R.push(()=>{r.shadowHold=_})}if(H.kuwHalf&&d.kuwHalf){let _=d.kuwHalf(!0);R.push(()=>d.kuwHalf(_))}if(H.samples!==void 0&&d.samples){let _=d.samples(H.samples);R.push(()=>d.samples(_))}if(H.bladeNear!==void 0&&d.bladeNear){let _=d.bladeNear(H.bladeNear);R.push(()=>d.bladeNear(_))}return v.applied.push(H),console.info("tier: "+JSON.stringify(H)+" (late frames)"),()=>{for(let _ of R)_();v.applied.splice(v.applied.lastIndexOf(H),1),console.info("tier: back from "+JSON.stringify(H))}}let b=2e3,T=1e4;function A(H){return H.sort((R,_)=>R-_),H[Math.floor(H.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let H=[],R=0,_=performance.now(),L=B=>{let F=B-_;_=B,F>0&&F<200&&(H.push(F),R+=F),R>=b&&H.length>=30&&(v.period=Math.min(v.period,A(H)),H.length=0,R=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(B=>{_=B,requestAnimationFrame(L)})}function D(H,R,_=20){if(H>=200||(v.dts.push(H),v.span+=H,v.span<b||v.dts.length<30))return;let L=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(L));let B=Math.max(1.5*v.period,_),F=0;for(let X of L)X>B&&F++;if(v.late=F/L.length,v.late>.2){if(v.calm=0,R-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let X=v.step++,K=k(v.ladder[X]);if(K){v.undo.push({i:X,undo:K}),v.lastDown=R;break}}return}v.calm=v.late<.02?v.calm+b:0;let U=v.undo[v.undo.length-1];v.calm<T||!U||(v.ups[U.i]||0)>=2||(v.undo.pop(),U.undo(),v.step=U.i,v.ups[U.i]=(v.ups[U.i]||0)+1,v.calm=0,v.lastStepUp=R)}return{memory:u,light:l,TIER:v,get dpr(){return f},fitDpr:x,applyDpr:w,tierApply:k,tierStep:D,wholeLadder:()=>{for(let H of v.ladder)k(H);v.step=v.ladder.length},requestResize:y,resizeForFrame:s,get resizePending(){return M}}}function Bl(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function Hh(e){let o=new Uint8Array(131072),n=30263;function r(c,m){let f=new Float32Array(c*m);for(let h=0;h<f.length;h++)n=Math.imul(n,1664525)+1013904223>>>0,f[h]=n/4294967296-.5;return(h,x)=>{let v=h*c/256,z=x*m/256,S=Math.floor(v),w=Math.floor(z),g=v-S,M=z-w,y=s=>f[s*c+S]*(1-g)+f[s*c+(S+1)%c]*g;return y(w)*(1-M)+y((w+1)%m)*M}}let i=r(256,256),a=r(108,132),l=r(36,95),d=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let m=0;m<256;m++){let f=2*(c*256+m),h=l(m,c);o[f]=u(.54*i(m,c)+.67*a(m,c)+.38*h),o[f+1]=u(1.08*d(m,c)+.46*h)}let p=new e.DataTexture(o,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}function Dh({renderer:e,samples:t,halfKuwahara:o=!1}){let n=new Yn(2,2,{minFilter:dn,magFilter:dn,colorSpace:mn,samples:t});n.depthTexture=new xi(2,2),n.depthTexture.type=A1;let r=new Zr,i=new C1(-1,1,1,-1,0,1),a=new _t({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Hh(Ne)},tDiffuse:{value:n.texture},tDepth:{value:n.depthTexture},tBox:{value:null},uRes:{value:new Le(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new Zn(2,2),a));let l=o,d,u;function p(){let b=l?dn:wr,T={type:Xn,minFilter:b,magFilter:b,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Yn(2,2,{...T,minFilter:wr,magFilter:wr}),u=new Yn(2,2,T)}p();let c=new _t({glslVersion:ac,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new _t({glslVersion:ac,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),f=new Zr,h=new Zr;f.add(new He(new Zn(2,2),c)),h.add(new He(new Zn(2,2),m));let x=(()=>{let b=e.getContext();return!!(b.getExtension("EXT_color_buffer_float")||b.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let b=e.getPixelRatio(),T=Math.floor(innerWidth*b),A=Math.floor(innerHeight*b);n.setSize(T,A);let D=l?.5:1;d.setSize(Math.ceil(T*D),Math.ceil(A*D)),u.setSize(d.width,d.height),a.uniforms.tDepth.value=n.depthTexture,a.uniforms.uRes.value.set(T,A)}v();let z=null,S=b=>{z=b};function w(b,T,A){a.uniforms.uNear.value=T.near,a.uniforms.uFar.value=T.far,e.setRenderTarget(n),e.render(b,T);let D=z?z(n,T):n.texture;a.uniforms.tDiffuse.value=D;let C=x&&!A.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(C){let _=c.uniforms;_.tA.value=D,_.uStep.value.set(1/n.width,0),e.setRenderTarget(d),e.render(f,i),m.uniforms.tA.value=d.texture,m.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,i),a.uniforms.tBox.value=u.texture}let H=a.defines,R=a.uniforms.uCel.value>.001?1:0;(H.FAST!==+C||H.CEL!==R)&&(H.FAST=+C,H.CEL=R,a.needsUpdate=!0),e.setRenderTarget(null),e.render(r,i)}async function g(b,T,A=null,D=[]){let C=e.getRenderTarget(),H=b.fog;try{e.setRenderTarget(n);let R=A?e.compileAsync(M(A),T,b):e.compileAsync(b,T),_=null;try{b.fog=null,_=D.length&&e.compileAsync(M(D),T,b)}finally{b.fog=H}let L=x&&Promise.all([f,h].map(F=>e.compileAsync(F,i)));e.setRenderTarget(null),a.defines.FAST=+x;let B=e.compileAsync(r,i);await Promise.all([R,_,L,B])}finally{e.setRenderTarget(C)}}let M=b=>({traverse:T=>b.forEach(T),traverseVisible(){}});function y(b,T,A){let D=e.getRenderTarget();try{e.setRenderTarget(n),e.compile(M([b]),A,T)}finally{e.setRenderTarget(D)}}function s(b){n.samples!==b&&(n.samples=b,n.dispose())}function E(b){l!==!!b&&(l=!!b,p(),v())}return{material:a,resize:v,render:w,setDay:S,prepare:g,prepareOne:y,targets:()=>[{name:"painterly "+n.samples+"x",w:n.width,h:n.height,bpp:8*(n.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:s,setKuwaharaHalf:E,get kuwaharaHalf(){return l},get samples(){return n.samples},get target(){return n}}}function L0(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function Bh(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),i=Math.hypot(n,r);return i<=8?1:1-L0(8,32,i)*(1-L0(.06,.16,(t.y-.02)/i))}function Ch(e,t,o,n){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return o;let{width:a,height:l,data:d}=r,u=(t.x-i.x)*a/i.z-1,p=(t.z-i.y)*l/i.w-1;if(!(u>=-.5&&p>=-.5&&u<a-1&&p<l-1))return o;let c=Math.max(0,u),m=Math.max(0,p),f=Math.floor(c),h=Math.floor(m),x=c-f,v=m-h,z=4*(f+h*a)+3,S=z+4*a,w=d[z]+(d[z+4]-d[z])*x,g=d[S]+(d[S+4]-d[S])*x,M=8-(w+(g-w)*v)*(16/255),y=L0(2.9,6.3,M)*(1-L0(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*y}var Vs=class e extends He{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new pi;let n=this,r=o.color!==void 0?new Ie(o.color):new Ie(8355711),i=o.textureWidth||512,a=o.textureHeight||512,l=o.clipBias||0,d=o.shader||e.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,p=new vi,c=new Y,m=new Y,f=new Y,h=new Pe,x=new Y(0,0,-1),v=new Rt,z=new Y,S=new Y,w=new Rt,g=new Pe,M=new Pe,y=this.camera,s=new Yn(i,a,{samples:u,type:Xn}),E=new Pe;this.projectionInverse=E,o.soft&&(s.texture.generateMipmaps=!0,s.texture.minFilter=ui,s.depthTexture=new xi(i,a));let k=new _t({name:d.name!==void 0?d.name:"unspecified",uniforms:B1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});k.uniforms.tDiffuse.value=s.texture,k.uniforms.color.value=r,k.uniforms.textureMatrix.value=g,this.material=k,this.onBeforeRender=function(b,T,A){if(n.holdAll&&!n.holdDirection||(m.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),h.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(h),z.subVectors(m,f),z.dot(c)>0))return;if(z.reflect(c).negate(),z.add(m),h.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(h),x.add(f),S.subVectors(m,x),S.reflect(c).negate(),S.add(m),y.position.copy(z),n.holdAll){y.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(M),g.multiply(y.matrixWorldInverse),g.multiply(n.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(h),y.up.reflect(c),y.lookAt(S),y.far=A.far,y.updateMatrixWorld(),y.projectionMatrix.copy(A.projectionMatrix),y.projectionMatrix.elements[8]*=-1,n.margin>1){let L=y.projectionMatrix.elements,B=n.margin;L[0]/=B,L[5]/=B,L[8]/=B,L[9]/=B}{let L=y.projectionMatrix.elements,B=L[14]/(L[10]-1),F=6e4;L[10]=-(F+B)/(F-B),L[14]=-2*F*B/(F-B)}M.copy(y.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(y.projectionMatrix),g.multiply(y.matrixWorldInverse),g.multiply(n.matrixWorld),p.setFromNormalAndCoplanarPoint(c,m),p.applyMatrix4(y.matrixWorldInverse),v.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let D=y.projectionMatrix;if(w.x=(Math.sign(v.x)+D.elements[8])/D.elements[0],w.y=(Math.sign(v.y)+D.elements[9])/D.elements[5],w.z=-1,w.w=(1+D.elements[10])/D.elements[14],v.multiplyScalar(2/v.dot(w)),D.elements[2]=v.x,D.elements[6]=v.y,D.elements[10]=v.z+1-l,D.elements[14]=v.w,n.holdTexture)return;E.copy(D).invert(),n.visible=!1;let C=b.getRenderTarget(),H=b.xr.enabled,R=b.shadowMap.autoUpdate;b.xr.enabled=!1,b.shadowMap.autoUpdate=!1,b.setRenderTarget(s),b.state.buffers.depth.setMask(!0),b.autoClear===!1&&b.clear(),b.render(T,y),b.xr.enabled=H,b.shadowMap.autoUpdate=R,b.setRenderTarget(C);let _=A.viewport;_!==void 0&&b.state.viewport(_),n.visible=!0},this.getRenderTarget=function(){return s},this.dispose=function(){s.dispose(),n.material.dispose()}}};Vs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Ph(e){let t=null,o=!1,n=!1,r=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(n=r=!1,i=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(a,t),i=l+(r?75:240)))},end(){o&&(e.endQuery(a),o=!1)}}}function Wh(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function Fh({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:i,boatWaterline:a,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:p,MIRROR_KEEP:c,LOD:m,knobs:f,applyBladeLod:h,skip:x=[],leaf:v=null,holdFrame:z=null,lods:S=null}}){let w=new Vs(new yi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=n?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=di)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let g=w.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Y)},g.uniforms.uBoatCenter={value:new Le},a.then(R=>{bg(R).forEach((_,L)=>g.uniforms.uBoatPlanes.value[L].set(..._)),g.uniforms.uBoatCenter.value.set(...R.center),g.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let M=w.getRenderTarget(),y=Ph(e.getContext()),s=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:M.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Le(1,1)},uMirrorSize:{value:new Le(M.width,M.height)},uSoft:{value:new Le(.008,1)}}),g.uniforms.uSun=l;let E=Array.from({length:6},()=>new Rt(0,0,0,0));g.uniforms.uRip={value:E},g.uniforms.uGlitter={value:new Rt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch}),g.uniforms.uCamF={value:new Le(0,-1)},g.uniforms.uVfov={value:Ko.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:ea.bed}),n&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let R of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+R.toUpperCase()]:""});w.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=z1,g.blendSrcAlpha=k1,g.blendDstAlpha=T1),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*To.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${uo}
    ${u?`#define WATER_GROUND
`+Rn+tf:""}
    ${Uu}
    ${ff}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Es}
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
          const float BOX = ${(2*To.half).toFixed(1)};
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
    }`;{let R=w.onBeforeRender,_=new io,L=new Pe,B=[];w.drawMirror=function(...U){if(f.noMirror)return;let X=f.mirrorHoldMode!=="texture";w.holdAll=b&&X,w.holdDirection=f.mirrorHoldMode==="direction",w.holdTexture=b&&!X;let K=()=>{R.apply(this,U);let se=w.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(se[0]/2,se[5]/2),g.uniforms.uMirrorSize.value.set(M.width,M.height)};if(b){(!w.holdAll||w.holdDirection)&&K();return}T.copy(t.matrixWorld),A.copy(t.projectionMatrix),s=performance.now(),S&&S.mirror(),p.value=1;let oe=i.lite.value;oe&&f.mirrorPlain!==!1&&(i.lite.value=2);let Q=c.value;f.mirrorKeep===void 0&&(c.value=Ch(u,t.position,Q,n));let J=f.mirrorKeep===void 0?Bh(u,t.position):0;h(t,c.value,m.value>=.5,f.lodRangeOff,!0,J),v&&v.mirror();for(let se of x)B.push(se.visible),se.visible=!1;try{K()}finally{p.value=0,i.lite.value=oe,c.value=Q;for(let se=x.length-1;se>=0;se--)x[se].visible=B.pop();v&&v.main(),S&&S.main(),h(t,1,m.value>=.5,f.lodRangeOff)}};let F=o.onAfterShadows;o.onAfterShadows=function(U,X,K){F&&F.apply(this,arguments),!(K!==t||!w.visible)&&(L.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),_.setFromProjectionMatrix(L),(!w.frustumCulled||_.intersectsObject(w))&&w.drawMirror(U,X,K))},w.onBeforeRender=function(U,X,K){K===t&&y.begin(performance.now())},w.onAfterRender=function(U,X,K){K===t&&y.end()}}w.renderOrder=1,o.add(w);let k=new Y,b=!1,T=new Pe,A=new Pe,D=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:n)&&!f.mirrorEveryFrame&&!!(z?z():(C++&1)===1),C=0;function H(R,_,L=!1,B=null){let F=B?Math.hypot(R.position.x-B.x,R.position.z-B.z):1/0,U=L?0:Ko.smoothstep(F,3.2,6.4);_.value=w.position.y=.02+U*(cf(g.uniforms.uTime.value)-.02),w.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let X=T.equals(R.matrixWorld)&&A.equals(R.projectionMatrix),K=y.update(X),oe=performance.now()-s;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?b=D()&&(f.mirrorHold!=null||X):b=Wh(X,K,oe,n,D()),!(b&&f.mirrorHoldMode!=="texture")&&(R.getWorldDirection(k),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),w.material.uniforms.uVfov.value=Ko.degToRad(R.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),w.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:w,updateCamera:H,ripples:E}}function bg({polygon:e,center:t}){return e.map(([o,n],r)=>{let[i,a]=e[(r+1)%e.length],l=Math.hypot(i-o,a-n);if(!l)return[0,0,1];let d=(a-n)/l,u=(o-i)/l;return[d,u,d*(o-t[0])+u*(n-t[1])]})}var H0=.008333333333333333,Cl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Nh(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function Ih(){return{remainder:0,trunk:Nh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Nh(.53+.3*Cl(t),.3+.12*Cl(t+9),.95+.35*Cl(t+3),2.2))}}function Oh(e,t,o,n){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(o?.[l]||0),e.v[l]+=e.a[l]*n,e.d[l]+=e.v[l]*n}function qh(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=H0;)Oh(e.trunk,o,null,H0),e.branches.forEach((r,i)=>Oh(r,n[i],e.trunk.a,H0)),e.remainder-=H0}var Us={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Gh({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Le,bbox:null,dynamics:Ih(),uTrunk:{value:new Le},uBranch:{value:Array.from({length:6},()=>new Le)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Le},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let c=Array.from({length:6},(m,f)=>{let h=f*2.39996323;return u.at(this.cx+Math.cos(h)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(h)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});qh(this.dynamics,d,p,c),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,f)=>m.fromArray(this.dynamics.branches[f].d))}},n={centers:{value:Us.centers.map(d=>new Y(d[0],d[1],d[2]))},radii:{value:Us.radii.map(d=>new Y(...d))},right:{value:new Y(...Us.right)},depth:{value:new Y(...Us.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function i(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),p=d.image.width,c=d.image.height,m=document.createElement("canvas");m.width=p,m.height=c;let f=m.getContext("2d",{willReadFrequently:!0});f.drawImage(d.image,0,0);let h=f.getImageData(0,0,p,c),x=h.data,v=p*c,z=new Float32Array(v),S=0,w=0,g=0,M=0;for(let b=0;b<v;b++){let T=x[b*4],A=x[b*4+1],D=x[b*4+2],C=(Math.max(T,A,D)-Math.min(T,A,D))/255,H=Math.min(Math.max((C-.05)/.07,0),1),R=H*H*(3-2*H);z[b]=R,R>.95&&(S+=T,w+=A,g+=D,M++)}let y=S/Math.max(M,1),s=w/Math.max(M,1),E=g/Math.max(M,1),k=228;for(let b=0;b<v;b++){let T=z[b],A=b*4;if(T<.5)x[A]=y,x[A+1]=s,x[A+2]=E;else if(T<1)for(let D=0;D<3;D++)x[A+D]=Math.min(255,Math.max(0,(x[A+D]-(1-T)*k)/T));x[A+3]=Math.round(T*255)}f.putImageData(h,0,0),d.image=m,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${M} leaf texels of ${v}, backdrop -> (${y|0},${s|0},${E|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:o,TREE_VOLUME:n,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:i,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Vh({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:i}){let a=new Do,l={base:new Y(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new $1("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let f=m.shadow.camera;f.left=-To.half,f.right=To.half,f.top=To.half,f.bottom=-To.half,f.near=To.near,f.far=To.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let h=new Yr;h.position.set(8,2,0),a.add(h),m.target=h,a.add(m),a.add(new U1("#f4f2e8","#aeb492",.45)),l.light=m,d(.5)}function d(m){l.t=m;let f=(m-.5)*Math.PI*.85,h=l.base.clone().applyAxisAngle(new Y(0,1,0),f);t.value.copy(h).negate(),l.light.position.copy(h.multiplyScalar(-420)).add(l.light.target.position)}function u(m){o.value=m?1:0,n.value=m?1:0,m?e.add(a):e.remove(a)}function p(){if(!l.light)return;let m=i.shadow||4096;if(m!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(m,m),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let f=4096/m;l.light.shadow.bias=-8e-5*f,l.light.shadow.normalBias=.055*f}}function c(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=a.parent===e&&l.light.shadow.map?r.strength??1:0)}return{SUN:l,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:p,updateShadowUniforms:c}}var Mg=-4,Uh=.02,D0=1.15,Pl=new Pe,B0=new Y,$h=Array.from({length:5},()=>new vi);function Eg(e){let t=Pl.copy(e.projectionMatrix).elements;t[0]/=D0,t[5]/=D0,t[8]/=D0,t[9]/=D0,Pl.multiply(e.matrixWorldInverse);let o=Pl.elements;[[0,1],[0,-1],[1,1],[1,-1],[2,1]].forEach(([n,r],i)=>$h[i].setComponents(o[3]+r*o[n],o[7]+r*o[4+n],o[11]+r*o[8+n],o[15]+r*o[12+n]).normalize())}function zg(e,t,o){if(o.y>-.05)return!0;B0.copy(e).addScaledVector(o,Math.max(0,(e.y+t-Mg)/-o.y));for(let n of[1,-1]){let r=!1,i=n*e.y+(n<0?2*Uh:0),a=n*B0.y+(n<0?2*Uh:0);for(let{normal:l,constant:d}of $h)if(l.x*e.x+l.y*i+l.z*e.z+d<-t&&l.x*B0.x+l.y*a+l.z*B0.z+d<-t){r=!0;break}if(!r)return!0}return!1}var C0=e=>e.userData.castIndex||e.geometry.index;function jh({renderer:e,light:t,knobs:o}){let n=e.shadowMap,r=n.render,i=e.getContext(),a=new Do,l=new WeakSet,d=new WeakMap,u=[],p=[],c=[],m=[],f=[],h=[],x=null,v=!0,z=[],S=new Map,w=new Set,g=new Y,M=new Mo,y=new Y,s=new Pe,E=new Y,k=!0,b=null,T=2,A=.1,D=3;function C(P,Z,N,V,W=!1){let I=P.geometry;if(!I||P.isInstancedMesh||P.isBatchedMesh||P.isSkinnedMesh||P.morphTargetInfluences||(!I.boundingSphere&&I.attributes.position?.array&&I.computeBoundingSphere(),!I.boundingSphere||!isFinite(I.boundingSphere.radius)||!Z.camera.isOrthographicCamera))return null;M.copy(I.boundingSphere).applyMatrix4(P.matrixWorld);let q=Z.camera,O=N*q.zoom/(q.right-q.left),j=V*q.zoom/(q.top-q.bottom),ee=I.attributes._flower_root&&I.attributes.flowerWind?.normalized,ae=ee||W&&!P.customDepthMaterial?.52:T+A*M.radius,ie,xe;if((ee||W)&&I.boundingBox&&!I.boundingBox.isEmpty()){s.multiplyMatrices(Z.matrix,P.matrixWorld);let ge=s.elements;I.boundingBox.getCenter(y).applyMatrix4(s),I.boundingBox.getSize(E).multiplyScalar(.5),ie=(Math.abs(ge[0])*E.x+Math.abs(ge[4])*E.y+Math.abs(ge[8])*E.z)*N+ae*O,xe=(Math.abs(ge[1])*E.x+Math.abs(ge[5])*E.y+Math.abs(ge[9])*E.z)*V+ae*j}else y.copy(M.center).applyMatrix4(Z.matrix),ie=(M.radius+ae)*O,xe=(M.radius+ae)*j;let pe=Math.max(0,Math.floor(y.x*N-ie)-D),Ee=Math.min(N,Math.ceil(y.x*N+ie)+D),he=Math.max(0,Math.floor(y.y*V-xe)-D),Se=Math.min(V,Math.ceil(y.y*V+xe)+D);return isFinite(pe+he+Ee+Se)?Ee>pe&&Se>he?[pe,he,Ee,Se]:[0,0,0,0]:null}let H=(P,Z)=>!!C(P,Z,1,1)&&!zg(M.center,M.radius*(1+A)+T,g),R=P=>(P[2]-P[0])*(P[3]-P[1]);function _(P,Z){P[0]=Math.min(P[0],Z[0]),P[1]=Math.min(P[1],Z[1]),P[2]=Math.max(P[2],Z[2]),P[3]=Math.max(P[3],Z[3])}function L(P,Z){if(!z.length)return 0;if(z.length===1)return R(z[0])/(P*Z);let N=z[0].slice(),V=0;for(let W of z)_(N,W),V+=R(W);return z.length>1&&R(N)<=V&&(z.length=1,z[0]=N,V=R(N)),V/(P*Z)}let B={builds:0,away:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},F=()=>{},U=P=>!!(P.userData.shadowDynamic||P.customDepthMaterial&&!P.userData.shadowStatic||P.isSkinnedMesh||P.morphTargetInfluences||l.has(P)),X=P=>{f.push(P,P.visible,P.side,P.shadowSide,P.alphaTest,P.map,P.alphaMap)};function K(P){u.length=p.length=m.length=f.length=0;let Z=t.shadow;f.push(Z.mapSize.x,Z.mapSize.y);for(let N of Z.matrix.elements)f.push(N);P.traverseVisible(N=>{if(!N.castShadow||!(N.isMesh||N.isLine||N.isPoints))return;let V=d.get(N);if(V&&!l.has(N)&&!N.matrixWorld.equals(V.matrix)&&l.add(N),U(N)){m.push(N);return}u.push(N);let W=N.geometry;V&&V.index!==C0(N)&&p.push(N),f.push(N,W,W.drawRange.start,W.drawRange.count,N.frustumCulled,N.customDepthMaterial),Array.isArray(N.material)?N.material.forEach(X):X(N.material)}),B.staticCasters=u.length,B.dynamicCasters=m.length}let oe=P=>P.isMesh&&!P.isInstancedMesh&&!P.isBatchedMesh&&!Array.isArray(P.material)&&!P.material.displacementMap&&(!P.customDepthMaterial||P.customDepthMaterial.userData.warped);function Q(P,Z,N){let V=null;for(let W of p){let I=W.userData.lod,q=d.get(W).index,O=C0(W);if(!oe(W)||!I||!I.far||!(q===I.far&&O===I.near||q===I.near&&O===I.far))return null;let j=C(W,P,Z,N,!0);if(!j||!R(j))return null;V?_(V,j):V=j}return V&&R(V)<.5*Z*N?V:null}let J=()=>{if(f.length!==h.length)return!0;for(let P=0;P<f.length;P++)if(f[P]!==h[P])return!0;return!1},se=(P,Z)=>{let N=new Yn(P,Z,{minFilter:wr,magFilter:wr});return N.texture.name="sun.shadowCache",N},te=(P,Z)=>{let N=e.info.render,V=N.triangles,W=N.calls;P(),Z.tris=N.triangles-V,Z.calls=N.calls-W};return n.render=function(P,Z,N){let V=o.shadowCache===!1||this.type===S1;if(V&&x&&(x.dispose(),x=null,h.length=0),V||!this.enabled||!this.autoUpdate&&!this.needsUpdate||P.length!==1||P[0]!==t)return r.call(this,P,Z,N);let W=t.shadow,I=W.mapSize.x,q=W.mapSize.y,O=e.getRenderTarget(),j=e.getActiveCubeFace(),ee=e.getActiveMipmapLevel();if(W.map||(W.map=se(I,q),W.map.texture.name=t.name+".shadowMap",W.camera.updateProjectionMatrix()),W.updateMatrices(t),(!x||x.width!==I||x.height!==q)&&(x&&x.dispose(),x=se(I,q),v=!0,B.reason="size"),K(Z),J()&&(v=!0,B.reason=B.reason||"casters"),w.clear(),N?.isPerspectiveCamera&&o.shadowSight!==!1&&!o.shadowHold&&o.shadowEveryFrame!==!1){Eg(N),W.camera.getWorldDirection(g);for(let he of m)H(he,W)&&w.add(he)}z.length=0;for(let[he,Se]of S)w.has(he)||(z.push(Se),S.delete(he));if(v||p.length){let he=v||o.shadowPartial===!1?null:Q(W,I,q);if(he){let[ge,ke,We,Ae]=he;x.scissor.set(ge,ke,We-ge,Ae-ke),x.scissorTest=!0;for(let Tt of u){let Ye=oe(Tt)&&C(Tt,W,I,q,!0);Ye&&(Ye[0]>=We||Ye[1]>=Ae||Ye[2]<=ge||Ye[3]<=ke)&&c.push(Tt)}}let Se=W.map;W.map=x;for(let ge of m)ge.castShadow=!1;for(let ge of c)ge.castShadow=!1;try{this.needsUpdate=!0,te(()=>r.call(this,P,Z,N),B.build)}finally{for(let ge of m)ge.castShadow=!0;for(let ge of c)ge.castShadow=!0;c.length=0,W.map=Se,x.scissorTest=!1}for(let ge of u){let ke=d.get(ge);ke?(ke.matrix.copy(ge.matrixWorld),ke.index=C0(ge)):d.set(ge,{matrix:ge.matrixWorld.clone(),index:C0(ge)})}h.length=0;for(let ge of f)h.push(ge);v=!1,B.builds++,B.builtAt=performance.now(),B.lastReason=B.reason||"indices",B.reason="",he?z.push(he):k=!0}let ae=k||o.shadowPartial===!1||W.map!==b?1:L(I,q),ie=ae>.5;if(b=W.map,B.copied=ie?1:ae,ie&&S.clear(),B.away=w.size,w.size){let he=0;for(let Se of m)w.has(Se)||(m[he++]=Se);m.length=he}if(!m.length&&!z.length&&!ie){B.frame.tris=B.frame.calls=0,this.needsUpdate=!1;return}e.setRenderTarget(W.map);let xe=e.properties,pe=e.state;if(pe.setScissorTest(!1),pe.bindFramebuffer(i.READ_FRAMEBUFFER,xe.get(x).__webglFramebuffer),pe.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.get(W.map).__webglFramebuffer),ie)i.blitFramebuffer(0,0,I,q,0,0,I,q,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);else for(let he of z)i.blitFramebuffer(he[0],he[1],he[2],he[3],he[0],he[1],he[2],he[3],i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);pe.bindFramebuffer(i.READ_FRAMEBUFFER,null),pe.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k=!1;for(let he of m){let Se=C(he,W,I,q);if(!Se){k=!0;break}R(Se)&&S.set(he,Se)}a.children=m;let Ee=e.clear;e.clear=F;try{this.needsUpdate=!0,te(()=>r.call(this,P,a,N),B.frame)}finally{e.clear=Ee,a.children=[]}e.setRenderTarget(O,j,ee),this.needsUpdate=!1},{stats:B,invalidate:(P="invalidate")=>{v=!0,B.reason=P},get cache(){return x}}}function Kh(e,t,o){if(!o.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let n=e.projectionMatrix.elements;if(!(n[0]>0&&n[5]>0)||n[1]||n[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,i=r[0]/n[0],a=r[4]/n[5];if(!(-r[8]+i*n[8]+a*n[9]>Math.abs(i)+Math.abs(a)))return!1;let d=0;for(let p of o.uBranch.value)d=Math.max(d,p.length());let u=5+2*o.uTrunk.value.length()+4*d;return r[12]>o.bbox.max.x+u}var kg=18/36;function P0(e){return 2*Math.atan(kg/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(P0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Wl=-.135;function Tg(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(Wl+t*(-.2068-Wl))*o}var Xh=.122,tb={w:3840,h:1600,ax:3840*(.5-Wl),ay:1600*(.5+Xh)};function Yh({canvas:e}){let t=new pi(P0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:Xh,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Tg(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new Y(3,4.45,120),i=new Y(8,4.45,0);t.position.copy(r);let a=null,l=null,d={target:i.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>l||=import("./OrbitControls-OALI7SU5.js").then(({OrbitControls:S})=>{let w=new S(t,e);w.target=d.target,w.enableDamping=!0,w.dampingFactor=.06,w.minDistance=6,w.maxDistance=320,w.maxPolarAngle=Math.PI*.495,w.enabled=!p.on,a=w}),p=null,c=()=>{};function m(S){p=S.FLY,c=()=>S.syncFromCamera()}function f(S,w,g,M,y,s){return t.position.set(S,w,g),t.lookAt(M,y,s),c(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function h(S){if(p.on=S==="fly",p.on)d.update(),c(),a&&(a.enabled=!1);else{let g=new Y;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=p.fov0,n(),a?(a.enabled=!0,a.update()):u().catch(M=>{l=null,console.error("the orbit camera did not load",M)})}let w=document.getElementById("c-cam");w&&w.value!==S&&(w.value=S)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=P0(t.aspect),n(),t.updateProjectionMatrix(),p.on=!0,c();let S=document.getElementById("c-cam");S&&(S.value="fly")}let v=1.33;function z(){x(),t.position.lerpVectors(i,r,v),d.target.copy(i)}return{camera:t,controls:d,heroFov:P0,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:v,LOOKAT:f,setCamMode:h,restoreHero:x,restoreDefault:z,bindFly:m}}var mo=.008333333333333333,Rg=mo*mo,Fl=Math.exp(-.7*mo),_g=28,$s=class{constructor({nx:t,ny:o,positions:n,pins:r}){this.nx=t,this.ny=o,this.rest=Float64Array.from(n),this.x=Float64Array.from(n),this.previous=Float64Array.from(n),this.velocity=new Float64Array(n.length),this.inv=new Float64Array(n.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let i=[];this.accumulator=0,this.time=0;let a=(u,p,c)=>{let m=Math.hypot(...[0,1,2].map(f=>n[u*3+f]-n[p*3+f]));i.push({a:u,b:p,length:m,compliance:c})};for(let u=0;u<o;u++)for(let p=0;p<t;p++){let c=u*t+p;p+1<t&&a(c,c+1,1e-8),u+1<o&&a(c,c+t,1e-8),p+1<t&&u+1<o&&(a(c,c+t+1,5e-8),a(c+1,c+t,5e-8)),p+2<t&&a(c,c+2,2e-4),u+2<o&&a(c,c+2*t,2e-4)}let l=i.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,p)=>{this.give[p*2]=this.inv[u.a],this.give[p*2+1]=this.inv[u.b],this.ends[p*2]=u.a*3,this.ends[p*2+1]=u.b*3,this.length[p]=u.length,this.alpha[p]=u.compliance/Rg,this.share[p]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[p])}),this.taut=i.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let p=r[0],c=1/0;for(let m of r){let f=Math.hypot(...[0,1,2].map(h=>n[u*3+h]-n[m*3+h]));f<c&&(c=f,p=m)}this.tetherPin[u]=p*3,this.tetherLength[u]=c*1.015}}step(t,o,n=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=mo;)this.substep(o,n),this.accumulator-=mo}substep(t,o){let{x:n,previous:r,velocity:i,inv:a,rest:l,nx:d,ny:u}=this,p=a.length;r.set(n),this.time+=mo;let c=this.time*2.6,m=this.time*4.3;for(let y=0,s=0,E=0;y<p;y++,++E===d&&(E=0,s++)){let k=y*3;if(!a[y]){n[k]=l[k],n[k+1]=l[k+1],n[k+2]=l[k+2],i[k]=i[k+1]=i[k+2]=0;continue}let b=E>0?k-3:k,T=E+1<d?k+3:k,A=s>0?k-3*d:k,D=s+1<u?k+3*d:k,C=r[T]-r[b],H=r[T+1]-r[b+1],R=r[T+2]-r[b+2],_=r[D]-r[A],L=r[D+1]-r[A+1],B=r[D+2]-r[A+2],F=H*B-R*L,U=R*_-C*B,X=C*L-H*_,K=Math.sqrt(F*F+U*U+X*X)||1;F/=K,U/=K,X/=K;let oe=t(r[k],r[k+1],r[k+2]),Q=oe[0],J=oe[1],se=Q-i[k],te=-i[k+1],ne=J-i[k+2],P=se*F+te*U+ne*X,Z=Math.sqrt(Q*Q+J*J),N=Math.max(0,Math.min(1,(3.5-Z)/1.5)),V=1+3*N*N*(3-2*N),W=l[k]*.72+l[k+2]*.61,I=N*Math.min(1.3,Z*1.35)*(.72*Math.sin(c+W+l[k+1]*.65)+.28*Math.sin(m+W*1.7-l[k+1]*1.2)),q=P+I,O=Math.max(-28,Math.min(28,1.05*V*q*Math.abs(q))),j=(.06+.18*Math.min(10,Math.sqrt(se*se+te*te+ne*ne)))*(1+1.8*N);i[k]=(i[k]+(O*F+j*(se-P*F))*mo)*Fl,i[k+1]=(i[k+1]+(O*U+j*(te-P*U)-9.81)*mo)*Fl,i[k+2]=(i[k+2]+(O*X+j*(ne-P*X))*mo)*Fl,n[k]+=i[k]*mo,n[k+1]+=i[k+1]*mo,n[k+2]+=i[k+2]*mo}let{ends:f,give:h,length:x,alpha:v,lambda:z,share:S,tetherPin:w,tetherLength:g}=this,M=x.length;z.fill(0);for(let y=0;y<_g;y++){for(let s=0;s<M;s++){let E=f[s*2],k=f[s*2+1],b=n[k]-n[E],T=n[k+1]-n[E+1],A=n[k+2]-n[E+2],D=Math.sqrt(b*b+T*T+A*A)||1e-9,C=(x[s]-D-v[s]*z[s])*S[s];z[s]+=C;let H=C/D,R=h[s*2]*H,_=h[s*2+1]*H;n[E]-=R*b,n[E+1]-=R*T,n[E+2]-=R*A,n[k]+=_*b,n[k+1]+=_*T,n[k+2]+=_*A}for(let s=0;s<p;s++)if(a[s]){let E=s*3,k=w[s],b=g[s],T=n[E]-l[k],A=n[E+1]-l[k+1],D=n[E+2]-l[k+2],C=T*T+A*A+D*D;if(C>b*b){let H=b/Math.sqrt(C);n[E]=l[k]+T*H,n[E+1]=l[k+1]+A*H,n[E+2]=l[k+2]+D*H}n[E+1]<o&&(n[E+1]=o)}}for(let y=0;y<p;y++)if(a[y]){let s=y*3;i[s]=(n[s]-r[s])/mo,i[s+1]=(n[s+1]-r[s+1])/mo,i[s+2]=(n[s+2]-r[s+2])/mo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(o=>this.x[t.a*3+o]-this.x[t.b*3+o]))/t.length))}};function Zh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Ag(e)}function Ag(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Pe).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ft().setFromObject(e)}function Qh(e,t){let o=new Map,n=[],r=new Float64Array(e.length);for(let i=0;i<t.length;i+=3){let[a,l,d]=[t[i]*3,t[i+1]*3,t[i+2]*3],u=(c,m,f)=>e[c+f]-e[m+f],p=[0,1,2].map(c=>{let m=(c+1)%3,f=(c+2)%3;return u(d,l,m)*u(a,l,f)-u(d,l,f)*u(a,l,m)});for(let c of[a,l,d])for(let m=0;m<3;m++)r[c+m]+=p[m]}for(let i=0;i<r.length;i+=3){let a=1/(Math.hypot(r[i],r[i+1],r[i+2])||1);r[i]*=a,r[i+1]*=a,r[i+2]*=a}for(let i=0;i<e.length/3;i++){let a=Math.round(e[i*3]*2e4)+","+Math.round(e[i*3+1]*2e4)+","+Math.round(e[i*3+2]*2e4),l=o.get(a);if(!l){o.set(a,[[i]]);continue}let d=l.find(([u])=>r[u*3]*r[i*3]+r[u*3+1]*r[i*3+1]+r[u*3+2]*r[i*3+2]>.15);d?d.push(i):l.push([i])}for(let i of o.values())for(let a of i)a.length>1&&n.push(a.length,...a);return Int32Array.from(n)}function Jh(e,t){for(let o=0;o<t.length;o+=t[o]+1){let n=0,r=0,i=0,a=o+1+t[o];for(let d=o+1;d<a;d++){let u=t[d]*3;n+=e[u],r+=e[u+1],i+=e[u+2]}let l=1/(Math.sqrt(n*n+r*r+i*i)||1);n*=l,r*=l,i*=l;for(let d=o+1;d<a;d++){let u=t[d]*3;e[u]=n,e[u+1]=r,e[u+2]=i}}}function Lg(e){return e.garments.map(({patch:t,binding:o})=>{let n=new Int32Array(o.length),r=new Int32Array(4*n.length),i=new Float64Array(r.length),a=new Float64Array(n.length);for(let l=0;l<n.length;l++){let d=o[l];n[l]=d.id,a[l]=d.blend,r.set(d.keys,l*4),i.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:n,keys:r,weights:i,blend:a}})}var Hg=1/30;function ep(e,t,o=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(n){let r=this.bind(n);for(;!r.next().done;);},async prepare(n,r){let i=this.bind(n),a=performance.now();for(;!i.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(n){let r=n.geometry,i=r.attributes.position,a=Float32Array.from(i.array),l=i.count;n.updateWorldMatrix(!0,!1);for(let H=0;H<l;H++)a[H*3+1]=-i.getZ(H),a[H*3+2]=i.getY(H);let d=n.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),p=new e.Vector3(u.z,0,-u.x),c=H=>.208+.12*H*H,m=new Uint8Array(l),f=Int32Array.from({length:l},(H,R)=>R),h=H=>{for(;f[H]!==H;)f[H]=f[f[H]],H=f[H];return H},x=(H,R)=>{m[H]&&m[R]&&(f[h(H)]=h(R))},v=new Map;for(let H=0;H<l;H++){H%2048||(yield);let R=a[H*3],_=a[H*3+2];if(m[H]=Math.abs(R)<.858&&_<c(R)-.012,!m[H])continue;let L=R>.704?1:0,B=Math.round(R*1e4),F=Math.round(a[H*3+1]*1e4),U=Math.round(_*1e4),X=Math.abs(B)<5e4&&Math.abs(F)<5e4&&Math.abs(U)<5e4?(((B+5e4)*100001+(F+5e4))*100001+(U+5e4))*2+L:`${B},${F},${U},${L}`;v.has(X)?x(H,v.get(X)):v.set(X,H)}let z=r.index?.array||Uint32Array.from({length:l},(H,R)=>R);for(let H=0;H<z.length;H+=3)for(let R=0;R<3;R++){!R&&!(H%6144)&&(yield);let _=z[H+R],L=z[H+(R+1)%3];a[_*3]>.704==a[L*3]>.704&&x(_,L)}let S=new Map;for(let H=0;H<l;H++){if(H%4096||(yield),!m[H])continue;let R=h(H);S.has(R)||S.set(R,[]),S.get(R).push(H)}let w=[...S.values()].filter(H=>H.length>150),g=.004,M=.003,y=new Map,s=new Uint8Array(l),E=(H,R,_)=>Math.abs(H)<5e4&&Math.abs(R)<5e4&&Math.abs(_)<5e4?((H+5e4)*100001+(R+5e4))*100001+(_+5e4):`${H},${R},${_}`,k=0;for(let H=0;H<w.length;H++)for(let R of w[H]){k++%1024||(yield),s[R]=1;let _=E(Math.floor(a[R*3]/g),Math.floor(a[R*3+1]/g),Math.floor(a[R*3+2]/g));y.has(_)||y.set(_,[]),y.get(_).push({id:R,garment:H})}for(let H=0;H<l;H++)if(m[H]&&!s[H]){k++%384||(yield);let R=a[H*3],_=a[H*3+1],L=a[H*3+2],B=Math.floor(R/g),F=Math.floor(_/g),U=Math.floor(L/g),X=-1,K=M*M;for(let oe=-1;oe<=1;oe++)for(let Q=-1;Q<=1;Q++)for(let J=-1;J<=1;J++)for(let se of y.get(E(B+oe,F+Q,U+J))||[]){let te=se.id*3,ne=R-a[te],P=_-a[te+1],Z=L-a[te+2],N=ne*ne+P*P+Z*Z;N<K&&(K=N,X=se.garment)}X>=0&&w[X].push(H)}yield,Zh(n),r.computeBoundingSphere(),n.boundingSphere=r.boundingSphere.clone(),n.boundingSphere.radius+=3,n.frustumCulled=!0;let b=new Int8Array(l).fill(-1);w.forEach((H,R)=>{for(let _ of H)b[_]=R});let T=this.line=Lu(r,H=>b[H]>=0);r.index&&r.setIndex(T.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let H of w){let R=1/0,_=-1/0,L=1/0;for(let se of H)R=Math.min(R,a[se*3]),_=Math.max(_,a[se*3]),L=Math.min(L,a[se*3+2]);let B=d.getMaxScaleOnAxis(),F=(_-R)*B,U=Math.max(5,Math.ceil(F/.09)+1),X=Math.max(5,Math.ceil((c((R+_)/2)-L)*B/.09)+1),K=[],oe=new e.Vector3;for(let se=0;se<X;se++)for(let te=0;te<U;te++){let ne=R+(_-R)*te/(U-1),P=se/(X-1);oe.set(ne,0,c(ne)+(L-c(ne))*P).applyMatrix4(d),K.push(...oe.toArray())}let Q=new $s({nx:U,ny:X,positions:K,pins:[0,U-1]}),J=[];for(let se of H){k++%1024||(yield);let te=a[se*3],ne=a[se*3+2],P=Math.max(0,Math.min(U-1.00001,(te-R)/(_-R)*(U-1))),Z=Math.max(0,Math.min(X-1.00001,(c(te)-ne)/(c(te)-L)*(X-1))),N=Math.floor(P),V=Math.floor(Z),W=P-N,I=Z-V,q=[V*U+N,V*U+N+1,(V+1)*U+N,(V+1)*U+N+1],O=[(1-W)*(1-I),W*(1-I),(1-W)*I,W*I],j=(c(te)-ne)*B,ee=Math.min(1,Math.max(0,(j-.03)/.09));J.push({id:se,keys:q,weights:O,blend:ee})}this.garments.push({patch:Q,binding:J,normal:p}),A.push({ids:H,w:(_-R)*B,x:(R+_)/2,at:se=>[(a[se*3]-R)*B,(c(a[se*3])-a[se*3+2])*B]})}yield;let D=zu(l,A.sort((H,R)=>H.x-R.x),r.index?.array),C=A.map(H=>{let R=Math.ceil(H.w*100)+1,_=new Float64Array(R),L=new Uint16Array(R);for(let B of H.ids)if(D[B*4+1]<900){let U=Math.min(R-1,Math.floor(D[B*4]/100));_[U]+=D[B*4+2],L[U]++}return B=>{let F=B*100-.5,U=Math.floor(F),X=K=>{for(let oe=0;oe<9;oe++)for(let Q of[K-oe,K+oe])if(Q>=0&&Q<R&&L[Q])return _[Q]/L[Q];return 0};return X(U)+(X(U+1)-X(U))*(F-U)}});for(let H of T.strays){let R=-1,_=null,L=.1;A.forEach((B,F)=>{let U=B.at(H),X=Math.max(-U[0],U[0]-B.w,0);(X<L||X===L&&R>=0&&B.w<A[R].w)&&(L=X,R=F,_=[Math.min(B.w,Math.max(0,U[0])),Math.max(0,U[1])])}),R>=0&&(D[H*4]=_[0]*1e4,D[H*4+1]=_[1]*1e4,D[H*4+2]=C[R](_[0]),D[H*4+3]=R+2)}r.setAttribute("aCloth",new e.BufferAttribute(D,4)),this.mesh=n,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((H,R)=>H+R.binding.length,0),"bound vertices"),o&&typeof Worker<"u"&&this.startWorker(o)},startWorker(n){let r;try{r=new Worker(n.url,{type:"module"})}catch(p){console.warn("cloth worker unavailable, solving on the main thread",p);return}let i=this.mesh.geometry,a=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(p,c)=>c);r.onmessage=p=>{let c=p.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let m=new Float32Array(c.data),f=m.length,h=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let z=this.from,S=this.to,w=this.alpha;for(let g=0;g<f;g++)z[g]+=(S[g]-z[g])*w;h=S}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=h?h.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=p=>{console.warn("cloth worker failed, solving on the main thread",p.message||p),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=Lg(this),u=[a.buffer,l.buffer];for(let p of d)u.push(p.keys.buffer,p.weights.buffer,p.blend.buffer,p.ids.buffer);r.postMessage({type:"init",rest:l,index:a,garments:d,dir:n.dir,top:n.top},u),this.worker=r,this.cfg=n},step(n){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+n,Hg);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+n/this.blendDt),a)return;let l=this.from,d=this.to,u=this.alpha,p=this.position.array,c=this.normal.array,m=this.affected;for(let f=0;f<m.length;f++){let h=m[f]*3,x=f*6;p[h]=l[x]+(d[x]-l[x])*u,p[h+1]=l[x+1]+(d[x+1]-l[x+1])*u,p[h+2]=l[x+2]+(d[x+2]-l[x+2])*u;let v=l[x+3]+(d[x+3]-l[x+3])*u,z=l[x+4]+(d[x+4]-l[x+4])*u,S=l[x+5]+(d[x+5]-l[x+5])*u,w=Math.sqrt(v*v+z*z+S*S)||1;c[h]=v/w,c[h+1]=z/w,c[h+2]=S/w}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,i=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(n,t);for(let{id:d,keys:u,weights:p,blend:c}of l)for(let m=0;m<3;m++){let f=0;for(let h=0;h<4;h++)f+=(a.x[u[h]*3+m]-a.rest[u[h]*3+m])*p[h];r[d*3+m]=this.rest[d*3+m]+f*c,i[d*3+m]=this.restNormal[d*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Jh(this.normal.array,this.joined||=Qh(this.rest,this.mesh.geometry.index.array))}}}function tp({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Y(.9207,.3903,0)}},i=e;function a(g,M){let y=Math.sin(g*127.1+M*311.7)*43758.5453;return y-Math.floor(y)}let l=new Float64Array(256*6).fill(NaN);function d(g,M,y){l[g]=M,l[g+1]=y,l[g+2]=a(M,y),l[g+3]=a(M+1,y),l[g+4]=a(M,y+1),l[g+5]=a(M+1,y+1)}function u(g,M){let y=((M&15)*16+(g&15))*6;return(l[y]!==g||l[y+1]!==M)&&d(y,g,M),y+2}function p(g,M){let y=Math.floor(g),s=Math.floor(M),E=g-y,k=M-s;E=E*E*(3-2*E),k=k*k*(3-2*k);let b=u(y,s),T=l[b],A=l[b+1],D=l[b+2],C=l[b+3];return(T*(1-E)+A*E)*(1-k)+(D*(1-E)+C*E)*k}let c=new Float64Array(8),m=(g,M)=>{c[g]=l[M],c[g+1]=l[M+1],c[g+2]=l[M+2],c[g+3]=l[M+3]},f=ts.toHalfFloat;function h(){let g=0,M=0;for(;g===0;)g=Math.random();for(;M===0;)M=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*M)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Le(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+y*Math.sqrt(g)*h(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,M,y,s){return x.x=g,x.y=M,x.z=y,this.atPoint(x,s)},atPoint({x:g,y:M,z:y},s){let E=this.dir,k=g*E.x+y*E.y-this.adv,b=-g*E.y+y*E.x,T=p(k*.04,b*.1),A=p(k*.17+7.3,b*.24-3.1),D=.45+1*T+.35*(A-.5),C=.55+.45*Math.min(Math.max((M-i+.4)/5,0),1),H=this.U*D*C,R=(A-.5)*.45,_=Math.cos(R),L=Math.sin(R);return s.x=H*(E.x*_-E.y*L),s.y=H*(E.x*L+E.y*_),s}},z={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Le},uSize:{value:new Le(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let M=this.W*this.H;this.d=new Float32Array(M*2),this.v=new Float32Array(M*2),this.w0=new Float32Array(M);for(let y=0;y<this.H;y++)for(let s=0;s<this.W;s++)this.w0[y*this.W+s]=2*Math.PI*(1.15+.09*(p(s*.11,y*.13)-.5));this.data=new Uint16Array(M*4),this.tex=new Qr(this.data,this.W,this.H,mi,Xn),this.tex.minFilter=this.tex.magFilter=dn,this.tex.wrapS=this.tex.wrapT=fi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:M,H:y,d:s,v:E,w0:k,data:b}=this,T=this.uSize.value.x/M,A=this.uSize.value.y/y,D=this.uMin.value.x,C=this.uMin.value.y,H=.38,R=.7,_=.16,L=3,B=v.dir.x,F=v.dir.y,U=v.adv,X=v.U,K=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),oe=NaN,Q=NaN,J=NaN,se=NaN;for(let te=0;te<y;te++){let ne=C+(te+.5)*A,P=ne*F,Z=ne*B;for(let N=0;N<M;N++){let V=te*M+N,W=V*2,I=D+(N+.5)*T,q=I*B+P-U,O=-I*F+Z,j=q*.04,ee=O*.1,ae=Math.floor(j),ie=Math.floor(ee);j-=ae,ee-=ie,j=j*j*(3-2*j),ee=ee*ee*(3-2*ee),(ae!==oe||ie!==Q)&&(oe=ae,Q=ie,m(0,u(ae,ie)));let xe=(c[0]*(1-j)+c[1]*j)*(1-ee)+(c[2]*(1-j)+c[3]*j)*ee;j=q*.17+7.3,ee=O*.24-3.1,ae=Math.floor(j),ie=Math.floor(ee),j-=ae,ee-=ie,j=j*j*(3-2*j),ee=ee*ee*(3-2*ee),(ae!==J||ie!==se)&&(J=ae,se=ie,m(4,u(ae,ie)));let pe=(c[4]*(1-j)+c[5]*j)*(1-ee)+(c[6]*(1-j)+c[7]*j)*ee,Ee=X*(.45+1*xe+.35*(pe-.5))*K,he=(pe-.5)*.45,Se=Math.cos(he),ge=Math.sin(he),ke=Ee*(B*Se-F*ge),We=Ee*(B*ge+F*Se),Ae=Math.sqrt(ke*ke+We*We),Tt=k[V],Ye=N>0?W-2:W,vo=N<M-1?W+2:W,sn=te>0?W-2*M:W,cn=te<y-1?W+2*M:W,ve=s[Ye]+s[vo]+s[sn]+s[cn]-4*s[W],Ge=s[Ye+1]+s[vo+1]+s[sn+1]+s[cn+1]-4*s[W+1],lt=R*Ae*ke-Tt*Tt*s[W]-2*H*Tt*E[W]+L*ve,yt=R*Ae*We-Tt*Tt*s[W+1]-2*H*Tt*E[W+1]+L*Ge;E[W]+=lt*g,E[W+1]+=yt*g,s[W]+=E[W]*g,s[W+1]+=E[W+1]*g;let st=Math.sqrt(s[W]*s[W]+s[W+1]*s[W+1]);st>_&&(s[W]*=_/st,s[W+1]*=_/st),b[V*4]=f(s[W]),b[V*4+1]=f(s[W+1]),b[V*4+2]=f(Ae)}}this.tex.needsUpdate=!0}},S=new Le,w=ep(Ne,(g,M,y)=>(v.at(g,M,y,S),[S.x,S.y]),o?null:{url:t,dir:v.dir.toArray(),top:i,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:z,Cloth:w}}function op({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),i=-1,a=0,l=0,d=0,u="loading",p=f=>{if(!Number.isFinite(f))return;a=Math.max(a,Math.min(1,f));let h=a===1?100:Math.min(99,Math.round(a*100));h!==i&&(i=h,o?.report?.(h),n&&(n.style.transform="scaleX("+h/100+")"),r&&(r.textContent=h+"%"),o&&o.setAttribute("aria-valuenow",String(h)))},c=f=>{Number.isFinite(f)&&(l=Math.max(l,f),p(l))},m=f=>{clearInterval(d),d=setInterval(()=>{if(a>=f-5e-4){clearInterval(d);return}p(Math.max(l,a+(f-a)*.08))},120)};return p(.02),e(f=>{if(f.type==="progress"&&f.total)c(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];h&&typeof f.frac=="number"?(clearInterval(d),c(h[0]+(h[1]-h[0])*Math.min(1,f.frac))):h&&(c(h[0]),m(f.stage==="warming"?.855:h[1]))}else f.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||u==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&c(Math.min(.99,f.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var np=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),rp=e=>Math.atan2(Math.sin(e),Math.cos(e)),Dg=1.9;function ap({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:i,onChange:a,enabled:l,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},p=(N=innerWidth/innerHeight)=>{let V=np((N-.5)/1.1),W=u.tall,I=u.wide,q=W.fov+(I.fov-W.fov)*V,O=2*Math.atan(Math.tan(u.open*Math.PI/180)/N)*180/Math.PI;return{fov:Math.min(q,Math.max(32,O)),pitch:W.pitch+(I.pitch-W.pitch)*V}},c=0,m=N=>{N===c&&!N||(c=N,d(N,p().fov,u.near))},f=null,h=[],x="free",v=null,z=new K1,S=new Le;function w(N){N.updateWorldMatrix(!0,!1);let V=N.geometry;V.boundingBox||V.computeBoundingBox();let W=V.boundingBox.clone(),I=V.attributes.position,q=-1/0,O=new Y,j=(W.max.x-W.min.x)*.2,ee=(W.min.z+W.max.z)/2;if(I&&I.array)for(let pe=0;pe<I.count;pe++)O.fromBufferAttribute(I,pe),Math.abs(O.x)<j&&O.z>ee&&O.y>q&&(q=O.y);Number.isFinite(q)||(q=W.min.y+(W.max.y-W.min.y)*.4);let ae=N.matrixWorld.clone(),ie=new Y(0,q,ee+(W.max.z-ee)*.15).applyMatrix4(ae),xe=new Y().setFromMatrixColumn(ae,2);xe.y=0,xe.normalize(),f={mat:ae,inv:ae.clone().invert(),bb:W,seat:ie,fwd:xe}}function g(N,V=0){N.updateWorldMatrix(!0,!1);let W=N.geometry;W.boundingBox||W.computeBoundingBox();let I=W.boundingBox.clone();V&&I.expandByScalar(-V),h.push({inv:N.matrixWorld.clone().invert(),bb:I})}let M=new Y,y=new Y,s=new ft,E=new H1,k=new Y;function b(N,V,W,I,q){if(M.copy(W.origin).applyMatrix4(N),y.copy(W.direction).transformDirection(N),s.copy(V),I){let O=new Y().setFromMatrixColumn(q,0).length(),j=new Y().setFromMatrixColumn(q,1).length(),ee=new Y().setFromMatrixColumn(q,2).length();s.min.x-=I/O,s.max.x+=I/O,s.min.y-=I/j,s.max.y+=I/j,s.min.z-=I/ee,s.max.z+=I/ee}return E.set(M,y),E.intersectBox(s,k)?k.applyMatrix4(N.clone().invert()).distanceTo(W.origin):1/0}function T(N,V,W){if(!f||!l())return!1;let I=t.getBoundingClientRect();S.set((N-I.left)/I.width*2-1,-((V-I.top)/I.height)*2+1),e.updateMatrixWorld(),z.setFromCamera(S,e);let q=z.ray,O=f.seat.distanceTo(q.origin),j=I.height/2/Math.tan(e.fov*Math.PI/360),ee=Math.max(.05,(W?14:4)*O/j),ae=b(f.inv,f.bb,q,ee,f.mat);if(!Number.isFinite(ae))return!1;for(let ie of h)if(b(ie.inv,ie.bb,q,0,null)<ae-.3)return!1;if(i()){let ie=i(),xe=q.origin.x-ie.x,pe=q.origin.z-ie.z,Ee=q.direction.x,he=q.direction.z,Se=Ee*Ee+he*he,ge=2*(xe*Ee+pe*he),ke=xe*xe+pe*pe-.6*.6,We=ge*ge-4*Se*ke;if(Se>1e-9&&We>0){let Ae=(-ge-Math.sqrt(We))/(2*Se);if(Ae>0&&Ae<ae-.3&&q.origin.y+q.direction.y*Ae<ie.top)return!1}}return!0}let A=(N,V,W,I=new Y)=>I.set(f.seat.x+f.fwd.x*W-f.fwd.z*N,f.seat.y+V,f.seat.z+f.fwd.z*W+f.fwd.x*N),D=()=>Math.atan2(-f.fwd.x,-f.fwd.z);function C(N,V,W=new Y){A(0,u.up+Math.sin(V)*u.nod,u.ahead,W);let I=u.lean+u.dip*np((-V-.15)/.75);return W.x+=Math.sin(N)*I,W.z+=Math.cos(N)*I,W}let H=()=>{let N=D(),{pitch:V}=p();return{pos:C(N,V),yaw:N,pitch:V}};function R(){let N=new Y;f.mat.decompose(new Y,new xo,N);let V=f.seat.clone().applyMatrix4(f.inv),W=A(0,0,(f.bb.max.z-V.z)*N.z+Dg+.35),I=i();if(I){let q=W.x-I.x,O=W.z-I.z,j=Math.hypot(q,O);if(j<I.r+.2){let ee=(I.r+.2)/Math.max(j,.001);W.x=I.x+q*ee,W.z=I.z+O*ee}}return W.y=Math.max(1.2,r(W.x,W.z)+1.8),{pos:W,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let _=N=>(N=Math.pow(N,.85),N*N*N*(N*(6*N-15)+10));function L(N){let V=0;for(let ee=1;ee<N.length;ee++)V+=Math.hypot(N[ee].x-N[ee-1].x,N[ee].z-N[ee-1].z);let W=Math.min(600,Math.max(8,Math.ceil(V/.08))),I=V/W,q=[N[0]],O=1,j=0;for(let ee=1;ee<W;ee++){let ae=N[O-1],ie=N[O],xe=Math.hypot(ie.x-ae.x,ie.z-ae.z);for(;ee*I-j>xe&&O<N.length-1;)j+=xe,O++,ae=ie,ie=N[O],xe=Math.hypot(ie.x-ae.x,ie.z-ae.z);let pe=(ee*I-j)/(xe||1);q.push({x:ae.x+(ie.x-ae.x)*pe,z:ae.z+(ie.z-ae.z)*pe})}if(q.push(N.at(-1)),N.length>2)for(let ee=Math.ceil(2*(.4/I)**2)+6;ee--;){let ae=q[0];for(let ie=1;ie<W;ie++){let xe=q[ie];q[ie]={x:xe.x*.5+(ae.x+q[ie+1].x)*.25,z:xe.z*.5+(ae.z+q[ie+1].z)*.25},ae=xe}}return{p:q,L:V}}let B=.8,F=new Y;function U(N,V,W,I,q=rp(V.yaw-o.yaw)){let O=(I==="seated"?o.vel:F).clone().setY(0).clampLength(0,3);F.set(0,0,0),v={lens:c,T:W,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:q,end:V,way:W?L([{x:e.position.x,z:e.position.z},...N,{x:V.pos.x,z:V.pos.z}]):null,coast:O,t:0,next:I}}function X(N){let V=N.x-f.seat.x,W=N.z-f.seat.z,I=f.fwd,q=-V*I.z+W*I.x,O=V*I.x+W*I.z,j=i(),ee=q<0?-1:1,ae=[];if(O<.9&&!(Math.abs(q)<1.2&&O>.2)){if(j){let ie=A(ee*2.1,0,-.3),xe=ie.x-N.x,pe=ie.z-N.z,Ee=Math.min(1,Math.max(0,((j.x-N.x)*xe+(j.z-N.z)*pe)/(xe*xe+pe*pe||1)));Math.hypot(N.x+xe*Ee-j.x,N.z+pe*Ee-j.z)<1.1&&(ee=-ee)}(Math.abs(q)<1.6||O<-.6)&&ae.push(A(ee*2.15,0,-.3)),ae.push(A(ee*1.35,0,.95))}else O>1.1&&ae.push(A(Math.max(-.5,Math.min(.5,q)),0,.9));return{list:ae,way:ee}}function K(){let{list:N,way:V}=X(e.position),W=H(),I=rp(W.yaw-o.yaw);Math.abs(I)>2.6&&I*V>0&&(I-=V*2*Math.PI);let q=0,O=e.position;for(let j of[...N,W.pos])q+=Math.hypot(j.x-O.x,j.z-O.z),O=j;U(N,W,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(q,.62),2.2+.75*Math.abs(I))),"seated",I)}function oe(N){!f||x==="in"||x==="seated"||(x="in",a(!0),N?(U([],H(),0,"seated"),J(0)):K())}function Q(){if(x!=="seated"&&x!=="in")return;let N=x==="seated"||e.position.distanceTo(f.seat)<1.6,V=R(),W=N?[]:X(e.position).list;U(W,V,N?1.7:2.2,"free"),x="out",a(!1)}function J(N){if(x!=="free"){if((x==="seated"||x==="in")&&n()&&Q(),o.vel.set(0,0,0),v){let V=v;V.t=Math.min(V.T,V.t+N);let W=V.T>0?V.t/V.T:1,I=_(W),{from:q,end:O}=V;if(W<1){let{p:j}=V.way,ee=V.t<B?V.t*(1-V.t/B)**3:0,ae=I*(j.length-1),ie=Math.min(j.length-2,Math.floor(ae)),xe=ae-ie;F.copy(e.position),e.position.set(j[ie].x+(j[ie+1].x-j[ie].x)*xe+V.coast.x*ee,q.y+(O.pos.y-q.y)*I,j[ie].z+(j[ie+1].z-j[ie].z)*xe+V.coast.z*ee),N>0&&F.subVectors(e.position,F).divideScalar(N),o.yaw=q.yaw+V.turn*I,o.pitch=q.pitch+(O.pitch-q.pitch)*I}else e.position.copy(O.pos),o.yaw=q.yaw+V.turn,o.pitch=O.pitch,F.set(0,0,0);o.lookX=o.lookY=0,m(V.lens+((V.next==="seated"?1:0)-V.lens)*I),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),V.t>=V.T&&(x=V.next,v=null);return}x==="seated"&&(m(1),o.pitch=Math.max(u.down,Math.min(u.high,o.pitch)),C(o.yaw,o.pitch,e.position),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let se=null,te=0,ne=0,P=!1;t.addEventListener("pointerdown",N=>{N.isPrimary&&N.button===0&&(se={id:N.pointerId,x:N.clientX,y:N.clientY,t:performance.now()})}),addEventListener("pointerup",N=>{let V=se;if(se=null,!V||N.pointerId!==V.id)return;let W=N.pointerType!=="mouse",I=W?12:6;Math.hypot(N.clientX-V.x,N.clientY-V.y)>I||performance.now()-V.t>600||x==="free"&&T(N.clientX,N.clientY,W)&&oe(!1)}),t.addEventListener("pointermove",N=>{if(N.pointerType!=="mouse"||N.buttons){P&&Z(!1);return}let V=N.clientX,W=N.clientY,I=()=>{te=performance.now(),Z(x==="free"&&T(V,W,!1))};clearTimeout(ne),performance.now()-te>60?I():ne=setTimeout(I,60)}),t.addEventListener("pointerleave",()=>Z(!1));function Z(N){N!==P&&(P=N,document.body.classList.toggle("over-bench",N))}return{addBench:w,addOccluder:g,tick:J,sit:oe,stand:Q,pose:H,headAt:C,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,m(0),a(!1))},refit(){c&&d(c,p().fov,u.near)},lens:p,get state(){return x},ready:()=>!!f&&l(),far:N=>f?Math.hypot(N.x-f.seat.x,N.z-f.seat.z):1/0,get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:r(f.seat.x,f.seat.z)}},LOOK:u}}function sp(e,t){let o=e.matrixWorld.clone().invert(),n=new Pe,r=Ti(o),i=new io,a=new ft,l=new Y,d=new Y,u=[],p=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,v.matrixWorld),l.setFromMatrixPosition(n);let z=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!z||l.y<.2||l.y>3.2)return 0;let S=t.z[z>0?1:0];if(Math.abs(l.z-S)>5)return 0;n.multiply(v.projectionMatrixInverse);for(let w=0;w<4;w++)if(d.set(w&1?1:-1,w&2?1:-1,-1).applyMatrix4(n),(d.z-S)*z<.1||(d.sub(l),d.z*z>=0)||(d.multiplyScalar((S-.4*z-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return z}function m(v){v?.visible&&(v.visible=!1,u.push(v))}function f(v,z){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let S=p.get(v);S||(v.updateWorldMatrix(!0,!1),S=v.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,v.matrixWorld)),p.set(v,S)),(z>0?S.max.z<t.z[1]-1.5:S.min.z>t.z[0]+1.5)&&m(v)}function h(v,z,S,w,g){let M=c(v);if(M){if(m(z),g){n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(n);let y=t.z[M>0?1:0],s=(E,k)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,k)),M>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!i.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:k}of g)s(E,k);for(let E of S)s(E.mesh,1.05);for(let E of w)for(let k of E.meshes)s(k,1.05);return}for(let y of S)f(y.mesh,M);for(let y of w)for(let s of y.meshes)f(s,M)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:h,end:x}}function ip({world:e,camera:t,FLY:o,CTL:n,HORIZON:r,applyHorizon:i,doorButton:a,dev:l=!1}){let d={position:t.position.clone(),turn:t.quaternion.clone()},u=()=>new Promise(k=>{let b=setTimeout(k,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(b),k()},0))}),p=null,c=null,m=null,f=null,h=!1,x=!1,v=null,z=0,S=0,w=!1,g=document.createElement("style");g.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let M=k=>{k.key==="Escape"&&h&&(k.stopImmediatePropagation(),k.preventDefault(),y.leave())},y={load:()=>import("./brush-7NIQLOJI.js"),onLeave:null,get ready(){return!!c},get active(){return h},get busy(){return h&&(x||c.shown<1||!!m?.twin.busy)},get held(){return h&&x},get world(){return c},get other(){return m},want(){let k=z;return p||=(async()=>{let[b,T]=await Promise.all([y.load(),e()]);f=b,w=!!T.touch;let A=await b.createBrush(T,u);return await A.prepare(),k!==z?(A.dispose(),!1):(A.room&&(m=b.createOtherSide({house:T.house,painted:A,camera:t,renderer:T.renderer,FLY:o,touch:w,onHome:()=>E()})),c=A,!0)})().catch(b=>(console.warn("the painted island stays shut",b),l&&(window.BRUSH_ERR=String(b?.stack||b)),k===z&&(p=null),!1))},enter(k={}){return c?s(k):y.want().then(b=>b&&s(k))},leave(){!h||x||m?.twin.busy||(x=!0,c.close(),a().hide(),n.releaseMovement())},forget(){return h?!1:(z++,c?.dispose(),c=m=null,p=null,!0)},draw(k){let b=S?Math.min(.1,(k-S)/1e3):0;S=k,c.draw(k),x?c.shown<=0&&E():m?.twin.busy&&m.twin.after(b)}};function s({onGone:k=null,at:b=null,eye:T,look:A}){if(h)return!1;if(c.under(!!k),v=k,g.isConnected||document.head.append(g),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:o.yaw,pitch:o.pitch,ground:o.ground,on:o.on,hold:r.hold,near:t.near,fov:t.fov}),d.position.copy(t.position),d.turn.copy(t.quaternion),n.releaseMovement(),o.on=!0,r.hold=1,t.fov=o.fov0,m?.pen(!0),S=0,m&&b&&!T)t.near=.08,i(),o.ground=m.walk,m.twin.step(b,window.SCROLL?.doors[1]?.through);else{let D=f.arrival(t.aspect);o.ground=m?.walk||null,t.near=1.5,i(),t.position.set(...T||D.eye),t.lookAt(...A||D.look),n.syncFromCamera()}return c.shown=0,c.open(),x=!1,h=!0,a().hide(),addEventListener("keydown",M,!0),!0}function E(){let k=v?c.veil():null,b=v;v=null,c.under(!1),h=x=!1,removeEventListener("keydown",M,!0),document.body.classList.remove("brush-in","scroll-in"),d.scroll&&document.body.classList.add("scroll-in"),n.releaseMovement(),m?.pen(!1),m?.twin.rest(),m?.walk.shut(),a().hide(),o.on=d.on,o.ground=d.ground,r.hold=d.hold,t.near=d.near,t.fov=d.fov,i(),t.position.copy(d.position),o.yaw=d.yaw,o.pitch=d.pitch,t.quaternion.copy(d.turn),t.updateMatrixWorld(),b?.({veil:k}),y.onLeave?.()}return y}var Bg="6.0.21",Cg="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function cp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var mp=typeof window>"u";function Pg(e,t){if(!t)return;let o=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),n=/Version\/(\d+)/.exec(e),r=o?parseInt(o[1],10):void 0,i=n?parseInt(n[1],10):void 0;return r!==void 0&&i!==void 0?r>=7&&i>r?i:r:r??i}var Vn=(()=>{if(mp)return;let{userAgent:e,platform:t,maxTouchPoints:o}=window.navigator,n=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&o>0,i=/android/i.test(e),a=Pg(e,n||r);return{isIpad:r,isMobile:i||n||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),lp=34962;function Wg(e,t,o){if(!o)return[t];let n="801621810",r="8016218135",i="80162181161",a=Vn?.isIpad?[["a7",i,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",n,15],["a12x",n,15],["a12z",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["m1",n,15],["m2",n,15],["m3",n,15],["m4",n,15],["m5",n,15]]:[["a7",i,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",n,15],["a12",n,15],["a13",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["a18",n,15],["a18 pro",n,15],["a19",n,15],["a19 pro",n,15]];if(!(Vn?.iOSVersion!==void 0&&Vn.iOSVersion>=14)){let l=Ig(e);if(l==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===l);d.length&&(a=d)}}return a=Og(a,Vn?.iOSVersion,!!Vn?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var Fg=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function Ng(e,t){let o=Fg.findLast(n=>e>=n.minIOS);return o?t?o.ipad:o.iphone:0}function Og(e,t,o){if(!t)return e;let n=Ng(t,o);return n?e.filter(([r])=>{if(r.startsWith("m"))return!0;let i=/^a(\d+)/.exec(r);return i?parseInt(i[1],10)>=n:!0}):e}function Ig(e){let t=e.createShader(35633),o=e.createShader(35632),n=e.createProgram();if(!(o&&t&&n))return;e.shaderSource(t,`
    precision highp float;
    attribute vec3 aPosition;
    varying float vvv;
    void main() {
      vvv = 0.31622776601683794;
      gl_Position = vec4(aPosition, 1.0);
    }
  `),e.shaderSource(o,`
    precision highp float;
    varying float vvv;
    void main() {
      vec4 enc = vec4(1.0, 255.0, 65025.0, 16581375.0) * vvv;
      enc = fract(enc);
      enc -= enc.yzww * vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0, 0.0);
      gl_FragColor = enc;
    }
  `),e.compileShader(t),e.compileShader(o),e.attachShader(n,t),e.attachShader(n,o),e.linkProgram(n),e.detachShader(n,t),e.detachShader(n,o),e.deleteShader(t),e.deleteShader(o),e.useProgram(n);let r=e.createBuffer();e.bindBuffer(lp,r),e.bufferData(lp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(n,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(n),e.deleteBuffer(r),a.join("")}function qg(e,t,o){return t==="apple gpu"?Wg(e,t,o):[t]}function js(e){"@babel/helpers - typeof";return js=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},js(e)}function Gg(e,t){if(js(e)!="object"||!e)return e;var o=e[Symbol.toPrimitive];if(o!==void 0){var n=o.call(e,t||"default");if(js(n)!="object")return n;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Vg(e){var t=Gg(e,"string");return js(t)=="symbol"?t:t+""}function Ug(e,t,o){return(t=Vg(t))in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var fp=class extends Error{constructor(...e){super(...e),Ug(this,"name","OutdatedBenchmarksError")}};function $g(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Nl=[],up=[];function jg(e,t){if(e===t)return 0;let o=e;e.length>t.length&&(e=t,t=o);let n=e.length,r=t.length;for(;n>0&&e.charCodeAt(n-1)===t.charCodeAt(r-1);)n--,r--;let i=0;for(;i<n&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(n-=i,r-=i,n===0)return r;let a,l=0,d,u,p=0,c=0;for(;p<n;)up[p]=e.charCodeAt(i+p),Nl[p]=++p;for(;c<r;)for(a=t.charCodeAt(i+c),d=c++,l=c,p=0;p<n;p++)u=a===up[p]?d:d+1,d=Nl[p],l=Nl[p]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function Kg(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,o,n)=>o===0||t!==n[o-1]).join(" ")}function Xg(e,t=!1){let o={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete o.powerPreference,window.document.createElement("canvas").getContext("webgl",o)??void 0}function Yg(e){return e!=null}var hp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:o={},glContext:n,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${Bg}/dist/benchmarks`}={})=>{let a={},l=!1;if(mp)return{tier:0,type:"SSR"};let{isIpad:d=!!Vn?.isIpad,isMobile:u=!!Vn?.isMobile,screenSize:p=window.screen,loadBenchmarks:c=async y=>{let[s,...E]=await fetch(`${i}/${y}`).then(k=>k.json());if(parseInt(s.split(".")[0],10)<4)throw new fp("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=o,{renderer:m}=o,f=y=>{let s=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of s)if(y.includes(E))return E};async function h(y){let s=f(y);if(!s)return;let E=`${u?"m":"d"}-${s}${d?"-ipad":""}.json`,k=a[E]=a[E]??c(E),b;try{b=await k}catch(K){if(K instanceof fp)throw K;l=!0;return}let T=$g(y),A=b.filter(([,K])=>K===T);A.length||(A=b.filter(([K])=>K.includes(y)));let D=A.length;if(D===0)return;let C=Kg(y),[H,,,,R]=D>1?A.map(K=>[K,jg(C,K[2])]).sort(([,K],[,oe])=>K-oe)[0][0]:A[0],_=Number.MAX_VALUE,L,{devicePixelRatio:B}=window,F=p.width*B*p.height*B;for(let K of R){let[oe,Q]=K,J=oe*Q,se=Math.abs(F-J);se<_&&(_=se,L=K)}if(!L)return;let[,,U,X]=L;return[_,U,H,X]}let x=(y,s,E,k,b)=>({device:b,fps:k,gpu:E,isMobile:u,tier:y,type:s}),v,z="";if(m)m=cp(m),v=[m];else{let y=n||Xg(Vn?.isSafari12,r);if(!y)return x(0,"WEBGL_UNSUPPORTED");let s=Vn?.isFirefox?null:y.getExtension("WEBGL_debug_renderer_info");if(m=s?y.getParameter(s.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),!m)return x(1,"FALLBACK");z=m,m=cp(m),v=qg(y,m,u)}if(!u&&m==="apple gpu")return x(dp(60,t),"BENCHMARK","apple m-series",60);let S=(await Promise.all(v.map(h))).filter(Yg).sort(([y=Number.MAX_VALUE,s],[E=Number.MAX_VALUE,k])=>y===E?s-k:y-E);if(!S.length){let y=m.replace(/,/g,""),s=Cg.find(E=>y.includes(E));return s?x(0,"BLOCKLISTED",s):l?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${z})`):x(1,"FALLBACK",`${m} (${z})`)}let[,w,g,M]=S[0];return w===-1?x(0,"BLOCKLISTED",g,w,M):x(dp(w,u?e:t),"BENCHMARK",g,w,M)};function dp(e,t){for(let o=t.length-1;o>=0;o--)if(e>=t[o])return o;return 0}var Ol=5e4,pp=e=>e.isInterleavedBufferAttribute?e.data:e,Il=e=>{let t=e.getWorldScale(new Y);return Math.max(t.x,t.y,t.z)||1};function vp(e,t){let o=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))o.add(pp(i));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>o.has(pp(i)))&&n.push(r)}),n}function xp(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:i=null,farOnly:a=[],keep:l=new Set}){return new Promise((d,u)=>{let p;try{p=new Worker(o,{type:"module"})}catch(v){u(v);return}let c=[],m=performance.now(),f=0,h=(v,z,S,w)=>{let g=v.geometry,M=g.index,y=g.attributes.position;if(!M||!M.array||!y||g.groups.length)return;let s=y.count,E=new Float32Array(s*3);for(let b=0;b<s;b++)E[b*3]=y.getX(b),E[b*3+1]=y.getY(b),E[b*3+2]=y.getZ(b);let k=new Uint32Array(M.array);c.push({id:f,o:v,level:z,before:k.length/3,n:s}),p.postMessage({id:f++,index:k,positions:E,target:Math.max(3,Math.floor(k.length*S/3)*3),error:w/Il(v),lock:z==="near"},[k.buffer,E.buffer])};for(let v of e)h(v,"near",v.userData.lightenRatio||n,v.userData.lightenError||r),i&&h(v,"far",i.ratio,i.error);if(i)for(let v of a)h(v,"far",i.ratio,i.error);if(!c.length){p.terminate(),d([]);return}let x=new Map;p.onerror=v=>{p.terminate(),u(v.error||new Error(v.message))},p.onmessage=({data:{id:v,index:z}})=>{if(x.set(v,z),x.size<c.length)return;p.terminate();for(let g of t)g.geometry.dispose();let S=new Map;for(let g of c){let M=x.get(g.id),y=new Te(g.n<=65536?new Uint16Array(M):M,1),s=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(y),s.near=y):s.far=y;let E=S.get(g.o)||S.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);E[g.level==="near"?2:3]=M.length/3}for(let g of t)l.has(g.geometry)||sa(g,new Set);let w=[...S.values()];w.forEach(g=>g.push(Math.round(performance.now()-m))),d(w)}})}function gp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let i=0;i<n;i++)r[i*3]=o.getX(i),r[i*3+1]=o.getY(i),r[i*3+2]=o.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:Il(t)}})}function yp(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null}){return new Promise((i,a)=>{let l;try{l=new Worker(t,{type:"module"})}catch(m){a(m);return}let d=performance.now(),u=new Map,p=[];for(let m of e)if(m.before=m.index.length/3,p.push({j:m,ratio:o,error:n}),r)for(let f of r.errors)p.push({j:m,ratio:0,error:f,fine:!0});let c=p.length;if(!c){l.terminate(),i([]);return}l.onerror=m=>{l.terminate(),a(m.error||new Error(m.message))},l.onmessage=({data:{id:m,index:f}})=>{let{j:h,error:x,fine:v}=p[m],z=new Te(h.n<=65536?new Uint16Array(f):f,1),S=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),w=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(v?((S.fine||={})[x]=f.length/3,f.length<w.near.count/2&&((w.fine||=[]).push({error:x,index:z}),w.fine.sort((g,M)=>g.error-M.error))):(w.far=z,S[2]=f.length/3),--c===0){if(l.terminate(),r)for(let{o:M}of e){let{near:y,fine:s}=M.userData.lod;s&&Vl(M,r.moving.includes(M)?s.at(-1).index:y)}let g=[...u.values()];g.forEach(M=>M.push(Math.round(performance.now()-d))),i(g)}},p.forEach(({j:m,ratio:f,error:h},x)=>{let v=p[x+1]?.j!==m,z=v?m.index:m.index.slice(),S=v?m.positions:m.positions.slice();l.postMessage({id:x,index:z,positions:S,target:Math.max(3,Math.floor(m.before*f)*3),error:h/m.scale,lock:!1},[z.buffer,S.buffer]),v&&(m.index=m.positions=null)})})}var Zg=e=>{let t=e.getWorldScale(new Y),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function ql(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=i=>{let a=new Float32Array(n*i.itemSize);for(let l=0,d=0;l<n;l++)for(let u=0;u<i.itemSize;u++)a[d++]=i.getComponent(l,u);return a};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:Il(t),stretch:Zg(t),attributes:Object.keys(o.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:o.attributes[i].itemSize,array:r(o.attributes[i])}))}})}function Gl(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(a=>{a.isMesh&&n.set(a.geometry,(n.get(a.geometry)||0)+1)});let i=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==Yr.prototype.onBeforeRender||n.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===hi)||i(a)||o(a)||r.push(a)}),r}function wp(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){i(c);return}let l=[],d=performance.now(),u=0,p=()=>{let{o:c,index:m,positions:f,attributes:h,scale:x,stretch:v}=e[u];a.postMessage({mesh:{index:m,positions:f,attributes:h,scale:x,stretch:v,errors:o,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),i(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let m=e[u],f=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},h=f.near.count,x=[m.o.name,m.index.length/3,h/3];c.forEach((v,z)=>{v.length>h/1.5||(h=v.length,x.push(h/3),(f.fine||=[]).push({error:o[z],index:new Te(m.n<=65536?new Uint16Array(v):v,1)}))}),l.push(x),n(m),m.index=m.positions=m.attributes=null,++u<e.length?p():(a.terminate(),l.ms=Math.round(performance.now()-d),r(l))},p()})}function Vl(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Nr({at:e=80,back:t=65}){let o=[],n=new Y,r=new Y;function i(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),o.push(m)}let a=!1;function l(m){a=!1;for(let f of o){let h=f.userData.lod;if(!h||!h.far)continue;n.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let x=n.distanceTo(m.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);h.on==="near"&&x>e?(f.geometry.setIndex(h.far),h.on="far",a=!0):h.on==="far"&&x<t&&(f.geometry.setIndex(h.near),h.on="near",a=!0)}}function d(m){return l(m),a}function u(){for(let m of o){let f=m.userData.lod;f&&f.far&&f.on==="near"&&m.geometry.setIndex(f.far)}}function p(){for(let m of o){let f=m.userData.lod;if(f&&f.far&&f.on==="near"){let h=f.drawn||f.near;m.geometry.index!==h&&m.geometry.setIndex(h)}}}function c(m,f,h=1/3){for(let x of o){let v=x.userData.lod;if(!v.fine)continue;n.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let z=n.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),S=v.on==="far"?v.far:v.near;for(let{error:w,index:g}of v.fine)g.count<S.count&&z>(v.drawn===g?.9:1)*w*f/h&&(S=g);v.drawn=S,x.geometry.index!==S&&x.geometry.setIndex(S)}}return{add:i,update:d,meshes:o,mirror:u,main:p,eye:c}}var Kn=typeof WebAssembly=="object"&&ic.supported,No=Kn?ic:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Kn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Io="v836",Bp="v797",Cp,Qg=new Promise(e=>{Cp=e}),je=new URLSearchParams(location.search).has("dev");je&&document.body.classList.add("dev");var Pp=Promise.resolve(Zm).then(Vu),Ce=new URLSearchParams(location.search),Vo=matchMedia("(hover: none) and (pointer: coarse)").matches,rt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=rt;rt.slim=qf;var ze=(()=>{try{return new P1({powerPreference:Vo?"high-performance":"default",antialias:Ce.has("aa"),preserveDrawingBuffer:Ce.has("capture")})}catch(e){throw Gn("This browser could not start WebGL 2 for the island."),e}})();ze.debug.checkShaderErrors=je;var{WORLD_URL:Wp,GLB_URL:Fp,GLB_ABS:Zl,GLB_BYTES:Mp,MEADOW_URL:Jg,MEADOW_ABS:Np,MEADOW_SOURCE:u1,MEADOW_REST_URL:e4,MEADOW_REST_ABS:Op}=uu(Ce,je,Vo&&Kn);window.WORLD_URL=Wp;var Ql=()=>import("./ktx2-loader-WSFSKSNJ.js"),Jl=/island_world_phone/.test(Fp)?Ql():null;Jl?.catch(()=>{});Vo&&Bl(ze,4);J1(ze,{size:Vo?512:1024});var Q0=op({onReport:Jm,onEnd:()=>{nn.readyAt||(nn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),l0?1800:300)}}),t4=performance.now(),Ip=(async()=>{let e=l0?await e2(Zl,Io,Mp):null;return _i({url:Fp,abs:Zl,blob:e,size:Mp,cache:!Wp&&!je&&!e?"background":!1},(t,o)=>$t({type:"progress",loaded:t,total:o}))})().catch(e=>(console.error("island_world.glb failed to load",e),Gn("The island could not load."),null));X2(ze);ze.shadowMap.enabled=!0;ze.shadowMap.type=b1;var jn=!Vo&&!Ce.get("tier")&&!Ce.has("capture")?await hp({glContext:ze.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,d1=!!(jn&&jn.type==="BENCHMARK"&&jn.tier<=1),o4=d1||!Kn;Kn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");jn&&console.info(`gpu: ${jn.gpu||"?"} rank ${jn.tier} (${jn.type})${jn.fps?" (~"+jn.fps+" fps in the table)":""}${d1?" - the light tier":""}`);var qp=!1,an=Lh({renderer:ze,q:Ce,touchFirst:Vo,dev:je,knobs:rt,mirrorTarget:()=>Go&&Go.getRenderTarget(),onDprChange:()=>{qp&&so.resize()},light:o4,hooks:{samples:e=>{let t=so.samples;return so.setSamples(e),t},kuwHalf:e=>{let t=so.kuwaharaHalf;return so.setKuwaharaHalf(e),t},bladeNear:e=>{let t=ri.value;return ri.value=e,zi({near:e,far:tc.value,from:$r.value.x,to:$r.value.y,feet:oc.value}),t}}}),we=an.memory,nn=an.TIER;we&&Bl(ze,4);window.TIER=nn;window.applyDpr=an.applyDpr;Object.assign(ze.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ze.setDrawingBufferSize(innerWidth,innerHeight,an.fitDpr(an.dpr));addEventListener("resize",an.requestResize);ze.toneMapping=R1;ze.outputColorSpace=mn;document.getElementById("app").appendChild(ze.domElement);var Me=new Zr;Ce.has("noorder")||Jf(Ne,ze,Me);var e1=null,Xt=P2(),Gp=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ei?.from(e.position)?ei:null},n4=k2(Me,nr,rt,Gp,()=>r1,Xt,e=>rt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>e1?.from(e.position)?e1:null);Me.background=new Ie("#8b95ab");Me.fog=new W1("#98a0b2",900,3400);var Vp={value:null},si={value:new Y(.84,.242,.485).normalize()},m1={value:1},yr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Io)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return Gu(await e.arrayBuffer())}).catch(e=>{throw Gn("The island could not load."),e});e1=N2(yr.island);var $a={...yr.profile,originalGround:yr.ground},Jt=Rf?_f(yr.island,.02,{trunk:Bo}):null,Up=$a.offsets[ue.nodes.house],_e={state:"idle",pending:!1,door:null,load:()=>{}},Ft={value:1};for(let e of Object.values(c0.views))for(let t of["eye","target"])e[t][1]+=Up;var Vr=[],J0={value:new V1().load("./interior-warm.webp?v="+Bp)};we&&(J0.value.userData.halved=!0);Vr.push(J0.value);J0.value.colorSpace=mn;var Za=Ce.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,r4=!we&&(!Za||je||Ce.has("capture")),rn=af({scene:Me,build:Bp,phone:we&&!(je&&Ce.get("phonesky")==="0"),visibleSun:si,visibleSunOn:m1,billow:r4,still:Za,halve:e=>{we?Ri(e,1024):je&&Ce.get("sky")==="half"&&Ri(e,1024)}});Vr.push(rn.panoTex);rn.billowTex&&Vr.push(rn.billowTex);Vp.value=rn.panoTex;window.SKY=rn;var $p=Yh({canvas:ze.domElement}),{camera:be,controls:h1,heroFov:jp,HORIZON:ec,applyHorizon:ii,LOOKAT:p1,setCamMode:Kp,restoreHero:v1,restoreDefault:Xp}=$p,x1=e=>(...t)=>(po.release(),e(...t));window.LOOKAT=x1(p1);window.restoreHero=x1(v1);window.restoreDefault=x1(Xp);var{COLLIDE:Oo,groundY:gt,registerBox:Ep,registerLine:a4,buildGroundGrid:s4,collideCamera:Yp}=_h({camera:be,grid:yr.island}),j0=Z2({groundY:gt});window.COLLIDE=Oo;window.groundY=gt;var qo=Ah({camera:be,controls:h1,groundY:gt,locked:()=>_e.pending,canvas:ze.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{po.holds()||Yp(e)},fov0:jp(innerWidth/innerHeight),touchFirst:Vo,onHeroKey:()=>{po.release(),v1()}});$p.bindFly(qo);var{FLY:ho,MOVE:t1,fly:o1,walk:Zp}=qo;await new Promise(e=>setTimeout(e,0));var qr=id({scene:Me,camera:be,groundY:gt,still:Za,lightTier:we,wind:()=>Gt.gust.value});window.LIFE=qr;await new Promise(e=>setTimeout(e,0));var Qp=[],K0=null,Ul=(e,...t)=>{K0?K0[e](...t):Qp.push([e,t])},i4=()=>import("./songbird-GCP4L7C2.js").then(async({createSongbird:e})=>{let t=e({scene:Me,camera:be,groundY:gt,obstacles:Oo,still:Ce.has("capture"),calm:Za&&!Ce.has("capture"),sunward:si,visitor:()=>({seated:po.state==="seated"||Bt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:Q0.state==="done"}),hour:()=>ja?.dark?1:0});for(let[o,n]of Qp)t[o](...n);t.root.visible=t.shade.visible=!1;for(let o of[t.root,t.shade])await ze.compileAsync(o,be,Me);window.SONGBIRD=K0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=t1;var po=ap({camera:be,canvas:ze.domElement,FLY:ho,groundY:gt,trunk:()=>Oo.trunk,moving:()=>qo.KEYS.w||qo.KEYS.a||qo.KEYS.s||qo.KEYS.d||!!(t1.f||t1.r),enabled:()=>Q0.state==="done"&&ho.on&&!_e.pending&&!Ur.active,lens:(e,t,o)=>{ec.hold=1-e;{let n=Oo.close?Dl:1.5;be.near=n+(o-n)*Math.min(1,e*2.4)}be.fov=ho.fov0+(t-ho.fov0)*e,ii()},onChange:e=>{document.body.classList.toggle("seated",e),c4(e)}});je&&(window.OPENING=Q0,window.SEAT=po);var ja=null,zp=null;function c4(e){if(ja)return ja.sit(e);!e||!Ka||(zp||=import("./hours-CPJ36XDS.js").then(({createHours:t})=>{let o=[];return Me.traverse(n=>{n.material?.name?.startsWith(ue.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&o.push(n)}),t({renderer:ze,scene:Me,camera:be,sky:rn,sea:Go,sun:Gr,oilSun:pt,shadow:nt,post:so,seat:po,groundY:gt,panes:o,home:Me.getObjectByName(ue.nodes.house),house:()=>window.HOUSE_WALK,warpAt:Eo.has("warp")?n=>a3(n,Qs):null,life:qr,phone:we,still:Za})}).then(t=>{ja=t,je&&(window.HOURS=t),t.sit(po.state==="in"||po.state==="seated")}).catch(t=>{zp=null,console.warn("the hours did not load",t)}))}var Ur=window.BRUSH=ip({camera:be,FLY:ho,CTL:qo,HORIZON:ec,applyHorizon:ii,doorButton:kn,dev:je,world:async()=>{let e=null;return Me.traverse(t=>{t.isMesh&&t.material?.name===ue.materials.ground&&(e||=t)}),{renderer:ze,scene:Me,camera:be,post:so,sky:rn,names:ue,home:Me.getObjectByName(ue.nodes.house),island:e,ground:Jt.uniforms,groundY:gt,crown:await e3,decoder:No,sea:Go,phone:we,still:Za,touch:Vo,tree:Bo,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:Xt}:null}}}),$l=null,jl=!1;function l4(){let e=po.far(be.position);if($l)return $l.near(e);jl||e>16||!po.ready()||(jl=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{$l=t({seat:po,touch:Vo,taken:()=>!!Bt?.busy||!!window.HOUSE_WALK?.walking||kn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{jl=!1}))}var Ks=[],Js=[],ao=[],n1,r1=[],ei=null,W0=null,xr=Nr({at:38,back:32}),V0=Nr({at:54,back:51}),Zs=Nr(we?{at:45,back:40}:{at:90,back:80}),Sn=we&&Kn&&!Ce.has("fulldetail")?[]:null,Oa=we&&Kn&&!Ce.has("fulldetail"),Ga=!we&&Kn&&!(je&&Ce.get("mirrorlod")==="0")?[]:null,f4=[.003,.01],a1=Ga?Nr({at:1/0,back:-1/0}):null,g1=we&&!Ce.has("fullmeadow"),Lo=[],Go=null,Ka=null,Jp=Ni(2.45,$a),{WIND:Gt,Wind:Xa,Grass:qt,Cloth:at}=tp({islandTop:Jp,clothWorkerUrl:new URL("./cloth-worker.js?v="+Io,import.meta.url).href,syncCloth:Ce.has("syncCloth"),field:we?[96,48]:[160,80]}),{Tree:Yt,TREE_VOLUME:F0,LEAF_CUTOUT:kp,BARK_DECL:u4,BARK_GIRTH:d4,bleedLeafAtlas:m4}=Gh({wind:()=>Xa,collide:Oo}),e3=fetch("./crown.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),h4=fetch("./tree-foot.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),p4={value:new Ie(.269,.1863,.1262)},Tp=null,En=null,Ya=U2(we?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),tc={value:we?.06:.25},$r={value:new Le(we?6:5,we?60:38)},ri={value:we?.2:1},t3={value:we?2.04:1e3},oc={value:we?.26:0};zi({near:ri.value,far:tc.value,from:$r.value.x,to:$r.value.y,feet:oc.value});var nc=Of[we?"phone":"desk"],o3={value:new Le(...nc.bare)},n3={value:new Rt(...nc.kin)},v4={value:new Le(...nc.rise)};mc(nc.bare);je&&(window.NEARGRASS={BARE:o3,KIN:n3,setBare:mc,near:e=>{ri.value=e,zi({near:e,far:tc.value,from:$r.value.x,to:$r.value.y,feet:oc.value})}});var U0=we?$2({near:.6,far:.3,from:40,to:90}):null,Un=we?Nr({at:80,back:65}):null,s1=we?Nr({at:1/0,back:-1/0}):null,Xs=null;window.CROWN=En;var gr={level:{value:.02}};h2(Pp,gr.level);var Qs=new ft,pt=si,nt={map:{value:null},matrix:{value:new Pe},size:{value:new Le(2048,2048)},on:{value:0},lite:{value:we&&!Ce.has("fulldetail")&&!(je&&Ce.get("shlite")==="0")?1:0}},r3={value:0},X0={value:1},y1={value:we?.35:.25},Y0={c:{value:new Y},h:{value:new Y(1,1,1)}},Va=null,on={c:{value:new Rt(0,0,1,0)},half:{value:new Le(0,0)},hc:{value:new Rt(0,0,1,0)},hh:{value:new Le(0,0)}};function a3(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,a=r*o[0]+i*o[1],l=r*n[0]+i*n[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),p=(w,g,M)=>{let y=Math.min(1,Math.max(0,(M-w)/(g-w)));return y*y*(3-2*y)},c=a/6.87,m=l/4.63,f=w=>Math.min(1.2,Math.max(-1.2,w)),h=-.16*(1-c*c)*p(.45,1,u)+.045*Math.sin(c*5.1+1.3)*p(.4,.62,u),x=.055*u*(.6+.4*Math.sin(c*2.3+.7))*f(m),v=.04*u*(.6+.4*Math.sin(m*2.9+2.1))*f(c),z=n[0]*x+o[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,S=n[1]*x+o[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new Y(z,h,S)}var x4={value:Pr.points.slice(0,-1).map((e,t)=>new Rt(...e,...Pr.points[t+1]))},g4=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Es}
  ${t0}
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
  const float ISLAND_TOP = ${Jp.toFixed(2)};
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
`,Rp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,y4=`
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
  #endif`,w4=we?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); } }`,b4="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ia(e,t,o=!1,n=[1,1,1],r=!1,i=!1,a=!1,l=null){let[d,u,p]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Xo()),c.uniforms.uWt=Gt.t,t==="blade"&&(c.uniforms.uWindMean=Gt.spd,c.uniforms.uGustDir=Gt.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&l&&Object.assign(c.uniforms,l),c.uniforms.uMirror=r3,c.uniforms.uLod=X0,c.uniforms.uLodFar=tc,c.uniforms.uLodNear=ri,c.uniforms.uLodFeet=oc,c.uniforms.uLodRamp=$r,c.uniforms.uWidenMax=t3,c.uniforms.uBare=o3,c.uniforms.uKin=n3,c.uniforms.uRise=v4,c.uniforms.uMirrorKeep=y1,c.uniforms.uMirrorScale=Gf,c.uniforms.uStepC=on.c,c.uniforms.uStepHalf=on.half,c.uniforms.uHouseC=on.hc,c.uniforms.uHouseHalf=on.hh,Jt&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,Jt.uniforms),c.vertexShader=or+Rn+(t==="blade"?Mi:"")+c.vertexShader,c.fragmentShader=or+Rn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=Bd+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=cd+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="petal"&&o&&(c.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+c.vertexShader),t==="petal"&&i&&(c.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.fragmentShader.replace("#include <map_fragment>",""),c.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.vertexShader,c.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+c.vertexShader),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+c.vertexShader),t==="blade"&&i&&a?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=Y0.c,c.uniforms.uRootH=Y0.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=qt.uLean,c.uniforms.uGrassFlut=qt.uFlut,c.uniforms.uGrassTex=qt.uTex,c.uniforms.uGrassMin=qt.uMin,c.uniforms.uGrassSize=qt.uSize,c.uniforms.uTrunk=Yt.uTrunk,c.uniforms.uBranch=Yt.uBranch,t==="tree"&&(c.uniforms.uGustDir=Gt.gust),c.uniforms.uTreeBase=Yt.uBase,c.uniforms.uTreeH=Yt.uHeight,c.uniforms.uFlutter=Yt.uFlutter,c.uniforms.uTreeC=Yt.uCentre,c.uniforms.uTreeW=Yt.uWidth,c.uniforms.uLeafScale=Ya.uniforms.uLeafScale,c.uniforms.uShMatrix=nt.matrix,c.uniforms.uShMap=nt.map,c.uniforms.uShSize=nt.size,c.uniforms.uShOn=nt.on,c.uniforms.uShLite=nt.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,j0.uniforms),c.vertexShader=`#define HAS_PART
`+y0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=pt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Rp+zs+c.vertexShader,c.fragmentShader=Rp+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=x4,c.uniforms.uRearEntryBounds={value:new Rt(Math.min(...Pr.points.map(m=>m[0]))-.6,Math.min(...Pr.points.map(m=>m[1]))-.6,Math.max(...Pr.points.map(m=>m[0]))+.6,Math.max(...Pr.points.map(m=>m[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&Jt?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${vu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=uo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${y4}
         diffuseColor.rgb*=vDeep;
         ${b4}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),c.vertexShader=g4+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        ${t==="tree"?`vec3 anchor=treeAnchor(${o?"_leaf_pivot":"wpos"});
             ${o?"transformed.xyz = _leaf_pivot + 1.06 * uLeafScale * (leafMotion()*(wpos-_leaf_pivot));":""}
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
                 ${t==="blade"?w4:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${dc[0].toFixed(1)}, ${dc[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${we?".36":".18"}*keep)), keep-r1) : 1.;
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
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ai=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));No.useWorkers?.(ai);var i1=1,S4=()=>{i1++===0&&No.useWorkers?.(ai);let e=!0;return()=>{e&&--i1===0&&No.useWorkers?.(0),e=!1}},s3=new MessageChannel,i3=[];s3.port1.onmessage=()=>i3.shift()();var $n=()=>new Promise(e=>{i3.push(e),s3.port2.postMessage(0)}),c1=0,Mn=async e=>{performance.now()-c1<4||(e&&$t(e),await $n(),c1=performance.now())},Be={t0:t4,tiles:0};if(je){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...i){let a=performance.now();Be[n+"First"]||(Be[n+"First"]=a),Be[n+"N"]=(Be[n+"N"]||0)+1;let l=r.apply(this,i);return l&&l.then?l.then(d=>(Be[n+"Last"]=performance.now(),d)):l})};e(No,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ti=new Si().setMeshoptDecoder(No),oi=Jl?new(await Jl).KTX2Loader().setWorkerLimit(ai).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze):null;oi&&(ti.setKTX2Loader(oi),oi.init());var dt=Ce.get("fish")!=="0"?Dd({scene:Me,time:Gt.t,light:e=>Ro(e,pt,nt,Ft)}):null;dt&&ao.push(dt.group);var l1=[],Kl=[],Bt=null,$0=await Ip;Ip=null;$t({type:"stage",stage:"decoding"});Be.fetched=performance.now();var M4=je&&Ce.has("meadowrest")&&!u1&&!g1,c3=()=>Promise.all([_i({url:Jg,abs:Np,cache:"background"},()=>{}),M4?_i({url:e4,abs:Op,cache:"background"},()=>{}):null]);async function _p([e,t],o){Be.meadowFetched=performance.now();let n={rest:t,twins:t?0:g1?Al:65536,workerUrl:new URL("./meadow-worker.js?v="+Io,import.meta.url).href,workers:o},r=u1?ti:new Si().register(i=>n.plugin=new _0(i,n));try{let i=await r.parseAsync(e,"./");return n.plugin&&(Be.meadowDecode=Math.round(n.plugin.ms)),Be.meadowParsed=performance.now(),i}finally{n.rest=null}}var N0,Ua=$0&&c3();Ua&&Ua.catch(()=>{});$0&&ti.parse($0,"./",async e=>{$0=null,Be.parsed=performance.now(),!u1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ce.has("interior")&&!navigator.connection?.saveData&&(N0=Ua.then(s=>_p(s,1)),N0.catch(()=>{}),Ua=null),await Qg,$t({type:"stage",stage:"building",frac:0}),await $n();let t=e.scene;e=null,ld(t,Ne,$a);let o=t.getObjectByName(ue.nodes.house);o?.updateWorldMatrix(!0,!1);let n=o?.matrixWorld.clone().invert().elements,r={},i=new Map;{let s=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&s.push(E)});for(let E of s){let k=i.get(E.userData.lodOf)||{};k[E.userData.lodLevel]=E.geometry.index,i.set(E.userData.lodOf,k),E.removeFromParent()}s.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let a=s=>{let E=s;for(;E.parent;)E=E.parent;return E},l=async s=>{if(!s.isMesh)return;let E=s.geometry.userData&&s.geometry.userData.quant;if(E&&!s.geometry.userData.dequantized){s.geometry.userData.dequantized=!0;let te=performance.now();for(let[Z,N]of Object.entries(E)){let V=performance.now(),W=Z==="POSITION"?"position":Z==="TEXCOORD_0"?"uv":Z.startsWith("TEXCOORD_")?"uv"+Z.slice(9):Z.toLowerCase(),I=s.geometry.attributes[W];if(!I)continue;let q=I.isInterleavedBufferAttribute?I.data.array:I.array;if(!(q instanceof Int16Array))continue;let O=I.itemSize,j=I.count,ee=new Float32Array(j*O),ae=I.isInterleavedBufferAttribute?I.data.stride:O,ie=I.isInterleavedBufferAttribute?I.offset:0,xe=N.c,pe=N.h.map(Ee=>Ee/32767);for(let Ee=0;Ee<j;Ee+=16384){Ee&&await Mn();let he=Math.min(j,Ee+16384);for(let Se=Ee,ge=ie+Ee*ae;Se<he;Se++,ge+=ae)for(let ke=0;ke<O;ke++){let We=q[ge+ke];ee[Se*O+ke]=xe[ke]+pe[ke]*(We<-32767?-32767:We)}}s.geometry.setAttribute(W,new Te(ee,O)),je&&(Be.dequantDetail=Be.dequantDetail||[]).push([s.name,Z,+(performance.now()-V).toFixed(1),I.isInterleavedBufferAttribute?"IL":"BA"])}let ne=s.material?.name;if(ne===ue.materials.houseRoofBoards&&qd(s.geometry.attributes.position),ne===ue.materials.houseRoofBoards&&(Rm(s.geometry),Tm(s.geometry)),(ne===ue.materials.houseRoofBoards||ne===ue.materials.houseRoofEdgeTrim||ne?.startsWith(ue.prefixes.housePlaster))&&km(s.geometry.attributes.position),ne?.startsWith(ue.prefixes.housePlaster)){let Z=Ym(s.geometry);je&&Z&&(Be.posts=Z),Xm(s.geometry,Te)}let P=performance.now();s.geometry.boundingBox=null,s.geometry.boundingSphere=null,s.geometry.attributes._tree_id||s.geometry.computeBoundingSphere(),je&&(Be.dequant=Be.dequant||[]).push([s.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-P)])}if(s.material?.name?.endsWith(ue.substrings.oil)){if(!En){s.visible=!1;return}s.geometry=s.material.name.includes(ue.substrings.leaf)?En.leaf:En.wood;for(let te=s;te&&te!==t;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();s.updateWorldMatrix(!0,!1)}if(s.name.includes(ue.substrings.clothes)){let te=s.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let ne=new Float32Array(te.count*3);for(let P=0;P<te.count;P++)for(let Z=0;Z<3;Z++)ne[P*3+Z]=te.getComponent(P,Z);s.geometry.setAttribute("normal",new Te(ne,3))}}if(s.name.includes(ue.substrings.bench)){s.position.set(26.8,s.position.y,-2.3),s.updateWorldMatrix(!0,!1),s.geometry.dispose();let te=s.matrixWorld.elements,ne=s.scale;s.geometry=Wd(ne,we,(P,Z)=>gt(te[0]*P/ne.x+te[8]*Z/ne.z+te[12],te[2]*P/ne.x+te[10]*Z/ne.z+te[14])-te[13])}s.name.includes(ue.substrings.clothes)&&S2(s,gt),s.material?.name===ue.materials.pier&&(s.geometry.dispose(),s.geometry=w2(we)),s.material?.name===ue.materials.boat&&(s.geometry.dispose(),s.geometry=d2(we));let k=s.material,b=k&&(k.emissiveMap||k.map)||null;b&&(b.colorSpace=mn,s.userData.uniformPlaster=!!k?.name?.startsWith(ue.prefixes.housePlaster),k?.name?.startsWith(ue.prefixes.housePart)&&(b.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()))),Eo.has("warp")&&k?.name?.startsWith(ue.prefixes.housePart)&&(s.userData.houseWarp=!0,s.updateWorldMatrix(!0,!1),s.geometry.boundingBox||s.geometry.computeBoundingBox(),Qs.union(s.geometry.boundingBox.clone().applyMatrix4(s.matrixWorld))),s.geometry.attributes.color_1&&(s.geometry.setAttribute("color",s.geometry.attributes.color_1),s.geometry.deleteAttribute("color_1"));let T=!!s.geometry.attributes.color,A=!!k?.name?.includes(ue.substrings.bark),D=!!k?.name?.includes(ue.substrings.leaf),C=!!k?.name?.endsWith(ue.substrings.oil)&&(A||D);C&&D&&(b=fd());let H=Object.keys(ue.pictures).find(te=>b?.name===ue.pictures[te]);H&&(b=dd(H),b.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()));let R=D,_=!R&&k&&k.name&&k.name.includes(ue.substrings.petal);if(s.name===ue.nodes.water){Ka=Fh({renderer:ze,camera:be,scene:Me,memoryTier:we,time:Gt.t,shadow:nt,boatWaterline:Pp,sun:pt,dev:je&&Ce.get("wdev")?Ce.get("wdev").split(","):[],ground:Jt,mirror:{MIRROR:r3,MIRROR_KEEP:y1,LOD:X0,knobs:rt,applyBladeLod:hc,skip:Lo,leaf:Ya,holdFrame:()=>(f1&1)===1,lods:Un||a1}}),Go=Ka.mesh,qr.setRipples(Ka.ripples),s.visible=!1,s.userData.replaced=!0;return}let L=new Et({map:b,vertexColors:R||A?T:T&&!b,side:Ze,fog:!0});L.name=k?.name||"",k?.name===ue.materials.pier&&b2(L,gr.level),k?.userData.tint&&L.color.setRGB(...k.userData.tint);let B=k?.name===ue.materials.housePaintRetint||k?.name===ue.materials.houseRearDoor;if((B||k?.name?.startsWith(ue.prefixes.houseWindow)&&s.geometry.attributes.position.count===4)&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),jd(s.geometry.boundingBox,B)),(k?.name===ue.materials.boat||k?.name===ue.materials.rope)&&v2(L,s,k.name===ue.materials.rope),!b&&!T&&k&&L.color.copy(k.emissive&&k.emissive.getHex()?k.emissive:k.color),(_||R)&&(s.renderOrder=1),R&&(s.userData.treeCards=!0),A&&(s.userData.treeBark=!0),R&&(L.alphaTest=.5,L.transparent=!1,b||console.warn("tree cards: no atlas texture in the GLB")),k?.name?.startsWith(ue.prefixes.houseWindow)){s.geometry.boundingBox||s.geometry.computeBoundingBox();let te=Pu(s.geometry.boundingBox);s.geometry.attributes.position.count>4&&(L.polygonOffset=!0,L.polygonOffsetFactor=1,L.polygonOffsetUnits=0,s.renderOrder=.5),L.onBeforeCompile=ne=>{ne.uniforms.uWindowSky=Vp,ne.uniforms.uSkyShift=rn.shift,ne.uniforms.uSkyNear=rn.near,ne.uniforms.uVisibleSun=si,ne.uniforms.uVisibleSunOn=m1;let P=c0.materials[k.name]||{reflection:1,blur:1};ne.uniforms.uGlazing={value:new Le(P.reflection,P.blur)},ne.uniforms.uRoomPaint=J0,ne.uniforms.uDrape={value:te},ne.uniforms.uRoomSettings={value:new Le(P.interior||0,P.roomVariation||0)},ne.uniforms.uBlindOpening={value:P.blindOpening||0},ne.uniforms.uFrontDaylight={value:P.frontDaylight||0},ne.uniforms.uRoomSun=pt,ne.uniforms.uFrontGlazing={value:P.frontGlazing||0},ne.uniforms.uSideCurtains={value:P.sideCurtains||0},ne.uniforms.uGlazingLift={value:P.lift||0},ne.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ne.fragmentShader=of+nf+rf+Fu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          ${Eo.has("house")?`{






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
            ${Wu}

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
          #include <opaque_fragment>`)},L.customProgramCacheKey=()=>"painted-window-glass-v368b"}s.userData.uniformPlaster&&Em(L,Ne,cl,pt,nt,uo,Ft);let F=!!k?.name?.startsWith(ue.prefixes.houseChimney),U=!!k?.name?.startsWith(ue.prefixes.houseFlashing);F&&(s.geometry.dispose(),s.geometry=zf(we)),(F||U)&&em(L,Ne,pt,nt,uo,Ft,U);let X=s.name.includes(ue.substrings.bench);X&&Nd(L,pt,nt,uo,Ft);let K=!!k?.name?.startsWith(ue.prefixes.houseGarden);if(K&&Zi(L,pt,nt,uo,Ft,null,k.name===ue.materials.doorStep),k?.name?.startsWith(ue.materials.houseSillFlowers)&&(s.visible=!1,s.userData.replaced=!0),s.material=L,s.userData.basic=L,s.userData.oilTree=C,s.userData.keepPainted=K||X||F||U||s.userData.uniformPlaster||T&&!b||_||!C&&(A||D),Ks.push(s),lm(s.name,k?.name)){if(s.castShadow=!(we&&(A||s.name.includes(ue.substrings.clothes))),s.receiveShadow=!0,we&&(A||s.name.includes(ue.substrings.clothes))&&Lo.push(s),we&&A&&(s.userData.lightenRatio=.1,s.userData.lightenError=.06),we&&s.name.includes(ue.substrings.clothes)&&(s.userData.lightenRatio=.3),s.name.includes(ue.substrings.house)?(Ep(s,Oo.pad,"house"),po.addOccluder(s)):s.name.includes(ue.substrings.bench)&&Ep(s,Oo.pad),s.name.includes(ue.substrings.bench)){let te=new Y(1,0,0).transformDirection(s.matrixWorld),ne=new Y(0,0,1).transformDirection(s.matrixWorld),P=s.geometry.boundingBox.getCenter(new Y).applyMatrix4(s.matrixWorld),Z=s.geometry.attributes.position,N=new Y,V=-1e9;for(let I=0;I<Z.count;I++)V=Math.max(V,N.fromBufferAttribute(Z,I).applyMatrix4(s.matrixWorld).y);let W=new Map;for(let I=0;I<Z.count;I++){if(N.fromBufferAttribute(Z,I).applyMatrix4(s.matrixWorld),N.y<V-.12)continue;let q=N.clone().sub(P).dot(te),O=Math.round(q/.05),j=W.get(O);(!j||N.y>j.y)&&W.set(O,{a:O*.05,y:N.y,f:N.clone().sub(P).dot(ne)})}Ul("setPerch",{c:P,along:te,front:ne,bins:[...W.values()].sort((I,q)=>I.a-q.a)})}else s.name.includes(ue.substrings.clothes)&&a4(s,Th);s.name.includes(ue.substrings.bench)&&po.addBench(s)}else s.receiveShadow=!0;if(C&&D&&(s.receiveShadow=!0),s.name===ue.nodes.meadow||s.parent?.name===ue.nodes.meadow){let At=function(fe,Ve){let qe=1/0,$=1/0,G=1/0,re=-1/0,ce=-1/0,le=-1/0;for(let me=fe*3;me<Ve*3;me+=3){let ye=Ge[me],Ke=Ge[me+1],Oe=Ge[me+2];qe=Math.min(qe,ye),$=Math.min($,Ke),G=Math.min(G,Oe),re=Math.max(re,ye),ce=Math.max(ce,Ke),le=Math.max(le,Oe)}return{min:[qe,$,G],max:[re,ce,le]}},te=a(s).getObjectByName(ue.nodes.meadowTable),ne=te&&(te.geometry||te.children[0]?.geometry);if(!ne){console.warn("meadow repack: no WEB_meadow_table");return}let P=s.geometry,Z=P.userData||{};$t({type:"stage",stage:"expanding"});let N=Z.patterns||[],V={root:ne.attributes.position,col:ne.attributes.color||null,ph:ne.attributes._phase,cnt:ne.attributes._count,pat:ne.attributes._pattern},W=!!P.attributes.color,I=V.root.count,q=P.attributes.position.count,O=performance.now();te.updateWorldMatrix(!0,!1);let j=(te.geometry?te:te.children[0]).matrixWorld,ee=new Y,ae=Uint16Array.from({length:I},(fe,Ve)=>V.pat.getX(Ve)),ie=N.map(fe=>fe.join()===ki),xe=N.map(fe=>fe.length/3),pe=N.map(fe=>fe.join()===ki?If:fe),Ee=Pf(P,s.scale,n,Jt,dt?.footprint),he=g1,{fileStart:Se,bph:ge,capacity:ke}=await Mh(V.cnt,V.ph,he,Mn),We=new Int16Array(ke*4),Ae=W?null:new Uint8Array(ke*3),Tt=new Uint16Array(ke),Ye=0,vo=N.map(fe=>nh(Math.max(...fe)+1,fe,ki)),sn=[],cn=[],ve=new Uint32Array(I+1),Ge=new Float32Array(I*3);for(let fe=0;fe<I;fe++){(fe&16383)===0&&fe&&await Mn({type:"stage",stage:"expanding",frac:.6*fe/I});let Ve=Math.round(V.root.getX(fe)*32767),qe=Math.round(V.root.getY(fe)*32767),$=Math.round(V.root.getZ(fe)*32767);ee.set(Ve,qe,$).divideScalar(32767).applyMatrix4(j),Ge[fe*3]=ee.x,Ge[fe*3+1]=ee.y,Ge[fe*3+2]=ee.z;let G=Se[fe+1]-Se[fe],re=ge[fe];if(ve[fe]=Ye,ge[fe]=re===65535?0:re,he&&ge[fe]>=Al)continue;let ce=Ee(ee.x,ee.y,ee.z,Se[fe],G,ge[fe]/65535),le=ce?G:he?0:G&1;if(!le)continue;let me=ce?Bf(ee.x,ee.y,ee.z,n,gt,P.attributes.position,Se[fe],s.scale):0;ce&&!vo[ae[fe]]&&(me-=ah(P.attributes.position,Se[fe],G,ee.y+me-gt(ee.x,ee.z),s.scale.y));let ye=qe+Math.round(me*(32767/j.elements[5]));ce&&vo[ae[fe]]&&(sn.push(Ye),cn.push(G),rh(P.attributes.position,Se[fe],G,ee.y,gt(ee.x,ee.z),s.scale));let Ke=oh(ce,G===8&&ie[ae[fe]]);for(let Oe=0;Oe<le;Oe++){let wt=(Ye+Oe)*4;We[wt]=Ve,We[wt+1]=ye,We[wt+2]=$,We[wt+3]=Ke,Tt[Ye+Oe]=re}if(Ae){let Oe=Math.round(V.col.getX(fe)*255),wt=Math.round(V.col.getY(fe)*255),mt=Math.round(V.col.getZ(fe)*255);for(let to=0;to<le;to++)Ae[(Ye+to)*3]=Oe,Ae[(Ye+to)*3+1]=wt,Ae[(Ye+to)*3+2]=mt}Ye+=le}ve[I]=Ye,Se[I]!==q&&console.warn("meadow repack: vertex count mismatch",Se[I],q);let lt=fe=>ve[fe+1]>ve[fe]&&We[ve[fe]*4+3]!==0;{let fe=new Y,Ve=new xo,qe=new Y;j.decompose(fe,Ve,qe),Math.abs(Ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),Y0.c.value.copy(fe),Y0.h.value.copy(qe)}P.attributes._height&&!P.attributes._height4&&(P.setAttribute("_height4",P.attributes._height),P.deleteAttribute("_height"));let yt={},st=fe=>{let Ve=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,qe=fe.itemSize,$=fe.isInterleavedBufferAttribute?fe.data.stride:qe,G=fe.isInterleavedBufferAttribute?fe.offset:0,re=new Ve.constructor(Ye*qe);for(let ce=0;ce<I;ce++){let le=ve[ce+1]-ve[ce];if(!le)continue;let me=ve[ce]*qe,ye=Se[ce]*$+G;for(let Ke=0;Ke<le;Ke++,me+=qe,ye+=$)for(let Oe=0;Oe<qe;Oe++)re[me+Oe]=Ve[ye+Oe]}return new Te(re,qe,fe.normalized)},Mt=await Eh(P.attributes,ve,Se,Mn,!he);if(Mt){yt.position=Mt.position,sh(Mt.position.array,sn,cn);for(let fe=0;fe<I;fe+=32768)ih(Mt.position.array,We,ve[fe],ve[Math.min(I,fe+32768)]),await Mn()}else for(let[fe,Ve]of Object.entries(P.attributes))yt[fe]=Ye<q?st(Ve):Ve;he&&await Mn(),yt._root3q=new Te(We.subarray(0,Ye*4),4,!0),yt._phase=new Te(Tt.subarray(0,Ye),1,!0),Ae&&(yt.color=new Te(Ae.subarray(0,Ye*3),3,!0));let Nt=(fe,Ve,qe)=>fe.isInterleavedBufferAttribute?new ns(fe.data,fe.itemSize,fe.offset+Ve*fe.data.stride,fe.normalized):new Te(fe.array.subarray(Ve*fe.itemSize,qe*fe.itemSize),fe.itemSize,fe.normalized),Ct=ne.userData||{},tt=M2(yt,ve,s.scale,j,t3.value,rt),eo=Ct.bladeChunks&&Ct.bladeChunks.length?Ct.bladeChunks:[{bladeStart:0,bladeCount:I}],Lt=[];for(let fe=0;fe<eo.length;fe++){let Ve=eo[fe],qe=Ve.bladeStart+Ve.bladeCount,{min:$,max:G}=At(Ve.bladeStart,qe),re=Ve.max?[0,1,2].map(ye=>Math.max(Ve.max[ye]-G[ye],$[ye]-Ve.min[ye],0)):[1,1,1],ce=Math.ceil(Ve.bladeCount/4),le=he?ve:Se,me=Ve.bladeStart;for(;me<qe;){let ye=me,Ke=0;for(;ye<qe&&ye-me<ce;){let Xe=le[ye+1]-le[ye];if(Ke+Xe>65535)break;Ke+=Xe,ye++}ye===me&&(ye=me+1);let Oe=1048576,wt=tt(me,ye),{tileOf:mt}=wt,to=new Float64Array(ye-me),Vt=0,ln=0,ci=0;for(let Xe=me;Xe<ye;Xe++)lt(Xe)&&(to[Vt++]=(mt[Xe-me]*65536+ge[Xe])*Oe+(Xe-me),ln+=xe[ae[Xe]]||0,ci+=pe[ae[Xe]]?.length||0);to.subarray(0,Vt).sort();let Qa=new Uint16Array(ln*3+ci),fn=new Float32Array(Vt),Fe=new Uint32Array(Vt),vt=new Uint32Array(Vt),Zt=ln*3,Ht=ve[me],Dt=ve[ye],Uo=0,So=0,un=Zt;wt.first=new Uint32Array(wt.groups[0].length+1).fill(Vt),delete wt.tileOf;for(let Xe=0;Xe<Vt;Xe++){let Ho=me+to[Xe]%Oe,$o=ge[Ho];for(;So<=mt[Ho-me];)wt.first[So++]=Xe;let zn=N[ae[Ho]],Kr=ve[Ho]-Ht;for(let jo=0;jo<zn.length;jo++)Qa[Uo++]=Kr+zn[jo];fn[Xe]=Math.fround($o/65535),Fe[Xe]=Uo;let Ja=pe[ae[Ho]];for(let jo=0;jo<Ja.length;jo++)Qa[un++]=Kr+Ja[jo];vt[Xe]=un}let{min:jr,max:li}=At(me,ye);for(let Xe=0;Xe<3;Xe++)jr[Xe]-=re[Xe],li[Xe]+=re[Xe];Lt.push({vA:Ht,vB:Dt,index:Qa,min:jr,max:li,lodR1:fn,lodEnd:Fe,slimEnd:vt,whole:Zt,cells:wt}),me=ye}await Mn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/eo.length})}te.removeFromParent(),ne.dispose(),Be.meadow=performance.now(),console.info(`meadow repack: ${I} blades, ${Ye+" of "+q+(he?" verts (phone: half the blades)":" verts")}, ${N.length} patterns, ${Lt.length} sub-chunks (uint16) expanded in ${(performance.now()-O).toFixed(0)} ms`),s.updateWorldMatrix(!0,!1);let Pt=new Y;s.matrixWorld.decompose(new Y,new xo,Pt),L.vertexColors=!0,L.needsUpdate=!0,Ia(L,"blade",!0,Pt.toArray(),!0,!0,!0);let Wt=[];Lt.forEach((fe,Ve)=>{let qe=new ot;for(let[re,ce]of Object.entries(yt))qe.setAttribute(re,Nt(ce,fe.vA,fe.vB));Mt&&Mt.paint(qe,fe.vA,fe.vB),qe.setIndex(new Te(fe.index,1)),fe.index=null;let $=new ft;$.min.set(...fe.min).divide(s.scale),$.max.set(...fe.max).divide(s.scale),qe.boundingBox=$,qe.boundingSphere=$.getBoundingSphere(new Mo),qe.userData=P.userData;let G;Ve===0?(G=s,s.geometry=qe):(G=new He(qe,s.material),G.name=s.name+"_c"+Ve,G.userData=s.userData,G.castShadow=s.castShadow,G.receiveShadow=s.receiveShadow,s.parent.add(G),G.position.copy(s.position),G.quaternion.copy(s.quaternion),G.scale.copy(s.scale),Ks.push(G)),Wt.push(G),nr.push({mesh:G,c:fe})}),P.dispose(),console.info(`blades: ${Wt.length} frustum-culled sub-chunks`),s.userData.keepPainted=!0,s.userData.shadowRole={material:k?.name,cast:!1,receive:!0,response:"meadow"};return}if(s.name===ue.nodes.meadowTable||s.parent?.name===ue.nodes.meadowTable){s.visible=!1;return}if(_){s.updateWorldMatrix(!0,!1);let te=new Y;s.matrixWorld.decompose(new Y,new xo,te);let ne=await pu(s,Mn,yr.island?gt:null);if(ne){if(L.map=null,L.transparent=!1,Ia(L,"petal",!0,te.toArray(),!1,!0),U0){let Z=s.geometry.attributes._flower_root;U0.attach(s,N=>{let V=Math.sin(Z.getX(N)*12.9898+Z.getZ(N)*78.233)*43758.5453;return V-Math.floor(V)})}s.castShadow=!1;let P=mu(s,ne,!!U0);P&&(Js.push(P),Ks.push(...P.meshes)),we&&Lo.push(s,...P?.meshes||[])}else L.alphaTest=.5,L.forceSinglePass=!0}else if(s.parent&&s.parent.name===ue.nodes.island&&b&&!_){if(Jt){let te=Wf(s,n,yr.island,gr.level.value);Ro(te.material,pt,nt,Ft,{leafy:!0,low:!0}),Me.add(te),ao.push(te)}dt&&dt.sampleGround(s),Oo.grid||setTimeout(()=>{Oo.grid||s4(s)},1500)}else if(s.name===ue.nodes.tree||A){Yt.init(En.box),l1.push(s),Oo.trunk={x:Bo[0]+.2,z:Bo[2]+.03,r:Rh,top:Yt.base+.55*Yt.height};let te=cc(s.geometry);Ia(L,"tree",!1,[1,1,1],!1,!1,!1,te);let ne=new os({depthPacking:es,side:Ze});Ia(ne,"tree",!1,[1,1,1],!1,!1,!1,te),ne.customProgramCacheKey=()=>"wood-depth-v755";{let P=L.onBeforeCompile;L.onBeforeCompile=Z=>{P(Z),Z.uniforms.uBarkFlat=p4,Z.vertexShader=u4+Z.vertexShader.replace("#include <project_vertex>",d4+"#include <project_vertex>"),Z.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}s.customDepthMaterial=ne}else if(R){l1.push(s);let te=cc(s.geometry);Ia(L,"tree",as(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),C&&D&&m4(b);let ne=L.onBeforeCompile;if(L.onBeforeCompile=P=>{if(ne&&ne(P),C){P.uniforms.uOilSun=pt,P.uniforms.uOilLive=Ft,P.uniforms.uCanopyC=F0.centers,P.uniforms.uCanopyR=F0.radii,P.uniforms.uCanopyRight=F0.right,P.uniforms.uCanopyDepth=F0.depth;let Z=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,N=we?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",V=`uniform vec3 uOilSun; uniform float uOilLive;
`+(N&&N+Z+zs),W=as(s.geometry,"_leaf_seed");P.vertexShader=V+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+P.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${as(s.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${W?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${N&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),P.fragmentShader=uo+(N&&N+`varying float vShade;
`||Z)+md+`const float NEAR_LEVEL=${(we?Ac.phone:Ac.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+P.fragmentShader.replace("#include <map_fragment>",kp).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${N?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${N?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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

                float skin=${N?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${N?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},C){let P=new os({depthPacking:es,map:b,alphaTest:.5,side:Ze});Ia(P,"tree",as(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let Z=P.onBeforeCompile;P.onBeforeCompile=N=>{Z(N),N.fragmentShader=N.fragmentShader.replace("#include <map_fragment>",kp)},P.customProgramCacheKey=()=>"leaf-depth-v223-"+s.name,s.customDepthMaterial=P}L.customProgramCacheKey=()=>"treecards-"+s.name,console.log(`tree cards: ${s.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Yt.height.toFixed(1)} m x ${Yt.uWidth.value.toFixed(1)} m`)}else s.name.includes(ue.substrings.clothes)&&(s.userData.shadowDynamic=!0,ku(L),at.pending=s);let oe=T&&!b&&!K&&!(k?.name||"").startsWith(ue.prefixes.housePart)||_,Q=s.userData.uniformPlaster||F||U||X||K||R||oe;Q||Ro(L,pt,nt,Ft,{wind:s.name===ue.nodes.tree||A,turf:s.parent?.name===ue.nodes.island,glass:!!k?.name?.startsWith(ue.prefixes.houseWindow),roof:k?.name===ue.materials.roofPaint1||k?.name===ue.materials.roofPaint2,bark:A,soft:s.name.includes(ue.substrings.clothes),stiff:we&&s.name.includes(ue.substrings.clothes),skim:k?.name===ue.materials.boat||k?.name===ue.materials.pier,trim:k?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Y(...cl.center),ground:s.parent?.name===ue.nodes.island?Jt:null,bank:{level:gr.level,time:Gt.t},sward:we}),s.userData.keepPainted=!0,s.userData.shadowRole={material:k?.name,cast:s.castShadow,receive:s.receiveShadow,response:R?"translucent canopy":oe?"meadow":Q?"authored sun/fill":"shared sun/fill"};let J=s.geometry.userData.lod&&i.get(s.geometry.userData.lod.id),se=s.userData.uniformPlaster?"walls":k?.name===ue.materials.roofPaint1?"roof":null;if(se){r[se]=s;let te=s.geometry.attributes.position;for(let ne of new Set([s.geometry.index,J?.near,J?.far]))ne?.array&&Zf(ne.array,P=>te.getZ(P)+3.52)}Yf(r.roof,r.walls),k?.name===ue.materials.ground&&L.side===Ze&&(L.side=M1,L.shadowSide=Ze,Qf(s,L,Ne)),J&&Un?J.near?s.userData.lodPending={near:J.near,far:J.far||null}:J.far&&(s.userData.lod={near:s.geometry.index,far:J.far,on:"near"},Un.add(s)):Sn&&!J&&!oe&&!R&&!_&&s.geometry.index&&s.geometry.index.count>=Ol*3&&Sn.push(s),Ga&&!oe&&!R&&!_&&s.geometry.index&&s.geometry.index.count>=Ol*3&&Ga.push(s)},d=await e3;d&&await No.ready,En=d&&gf(xf(No,d),{keep:we?Ya.keep:1,phone:we});let u=[];t.traverse(s=>{s.isMesh&&u.push(s)});let p=[],c=performance.now();for(let s=0;s<u.length;s++){let E=u[s];performance.now()-c>4&&($t({type:"stage",stage:"building",frac:s/u.length}),await $n(),c=performance.now()),c1=performance.now();let k=performance.now();await l(E),je&&p.push([E.name,Math.round(performance.now()-k)])}je&&(Be.visits=p.sort((s,E)=>E[1]-s[1]).slice(0,8)),Be.visited=performance.now(),Me.add(t),ao.push(t),_e.doors=(()=>{let s=t.getObjectByName(ue.nodes.house);return s?Qn.map(E=>s.localToWorld(new Y(...E.at))):[]})(),o&&(_e.view=sp(o,ht)),_e.door=_e.doors[0]||null;{let s=t.getObjectByName(ue.nodes.house);if(s){s.updateWorldMatrix(!0,!1);let E=s.matrixWorld.clone().invert(),k=new Y;qr.setKeepOut((b,T)=>(k.set(b,s.matrixWorld.elements[13],T).applyMatrix4(E),k.x>-5.3&&k.x<8.32&&k.z>-8.18&&k.z<1.16))}}let m,f=!1;_e.prefetch=()=>{if(f||Ce.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let s=fu(Oa);Oa&&Ql().catch(()=>{}),m=caches.open("isola-world").then(async E=>{if(await E.match(s))return null;let k=await fetch(s,{priority:"low"});if(!k.ok)return null;let b=0,T=Oa?1972072:1909312,D=await(k.body&&typeof TransformStream=="function"?new Response(k.body.pipeThrough(new TransformStream({transform(C,H){b+=C.byteLength,_e.state==="loading"&&(_e.progress=Math.max(_e.progress||0,.55*Math.min(b/T,1))),H.enqueue(C)}}))):k).blob();return D.size!==(Oa?1972072:1909312)?null:(E.put(s,new Response(D)).catch(()=>{}),D)}).catch(()=>null),m.then(()=>setTimeout(()=>{m=null},15e3))},_e.load=async()=>{if(_e.state!=="idle"||Ce.has("nohouse"))return;_e.state="loading",_e.t0=performance.now();let s=_e.T={};_e.progress=0;let E=m;m=null;let k,b=ti;try{k=S4();let T=import("./interior-XHXJUGCI.js");if(T.catch(()=>{}),Oa){let D=new(await Ql()).KTX2Loader().setWorkerLimit(ai).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze);b=new Si().setMeshoptDecoder(No).setKTX2Loader(D)}let{loadInterior:A}=await T;await A({approaching:E,yieldTask:$n,THREE:Ne,scene:Me,loader:b,phone:Oa,still:Xt,levelsWorker:Ce.has("nolevels")?null:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,onProgress:D=>{_e.T===s&&_e.state==="loading"&&(_e.progress=Math.max(_e.progress,D))},root:t,collide:Oo,memoryTier:we,marks:s,lookat:p1,pose:Ce.get("interior"),renderer:ze,camera:be,fly:ho,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:Qs,names:ue}}),_e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-_e.t0)} ms`),_e.pending&&(kn().show("100%",null),window.HOUSE_WALK.enter())}catch(T){_e.state="failed",kn().hide(),console.error("the house failed to load",T)}finally{_e.pending&&(_e.pending=!1,qo.releaseMovement()),k?.(),b!==ti&&b.ktx2Loader.dispose()}},(Ce.has("interior")||je&&Ce.has("scroll"))&&_e.load();let h=()=>{--i1===0&&No.useWorkers?.(0),oi&&oi.dispose()},x=async()=>{let s=k=>$t({type:"stage",stage:"warming",frac:k}),E;for(let k=0;k<2;k++)try{s(.035),E=await(N0||(Ua||c3()).then(b=>_p(b,ai)));break}catch(b){console.warn("meadow load",b),await Promise.allSettled([Ai(Np),Ai(Op)])}finally{N0=Ua=null}if(h(),!E){Y2("The meadow could not load.");return}{s(.09);let k=E.scene;E=null,k.userData.terrainProfile!==$a.version&&console.warn("meadow: terrain profile "+k.userData.terrainProfile+" vs the core's "+$a.version);let b=[];k.traverse(T=>{T.isMesh&&b.push(T)});for(let T of b)await Mn(),await l(T);if(s(.19),dt&&dt.clearMeadow(k,Vf),sa(k,new Set),nr.length&&!Ce.has("capture")){k.updateMatrixWorld(!0);let T=nr[0].mesh,A=Uf().filter(D=>D!==T.material).map(D=>eu(T,D));await pc(Ne,ze,Me,k,A,"meadow",null,D=>s(.19+.19*D)).catch(D=>console.warn("meadow staging",D)),lu(k)}Me.add(k),ao.push(k),Be.meadowReady=performance.now(),du().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let s=null,E=null;if(t.traverse(b=>{b.isMesh&&b.userData.treeBark&&(s=b),b.isMesh&&b.userData.treeCards&&(E=b)}),E&&En){let b=mf(E.geometry,"_leaf_seed");Ya.attach(E,T=>b.getX(T),!0)}s&&En&&(s.userData.lod={near:s.geometry.index,far:En.far,on:"near"},xr.add(s),Vl(s,En.far));let k=s&&await h4;if(k&&(await No.ready,Tp=vf(s,pf(No,k),we)),s&&!s.castShadow){let b=Du(s.geometry.attributes.position,[31.38,hf+.5,-3.01],10.5);b&&(Me.add(b),Lo.push(b))}}Be.twigs=performance.now(),await $n();let v=df(t,ue);if(v){if(Eo.has("warp"))for(let s of v.spots)s.add(a3(s,Qs));Ul("setRoof",v.spots,v.yaw)}t.traverse(s=>{s.isMesh&&s.material?.name===ue.materials.chimneyFlue&&s.material.color.setHex(1971729)});{let s=t.getObjectByName(ue.nodes.house),E=null;if(t.traverse(k=>{k.isMesh&&k.material?.name===ue.materials.doorStep&&(E=k)}),s){s.updateWorldMatrix(!0,!1);let k,b,T=[];s.traverse(K=>{K.material?.name?.startsWith(ue.prefixes.houseWindow)&&K.geometry.attributes.position.count===4&&T.push(K),K.material?.name===ue.materials.houseRearDoor&&(k=K),K.material?.name===ue.materials.housePaintRetint&&(b=K)}),L2(t,ue,s);let A=Mu(),D=W0=Eu(),C=new Xr().setFromMatrix4(s.matrixWorld).invert();for(let K of[A,D])Zi(K.material,pt,nt,uo,Ft,null,K===D),K.userData.houseWarp=!0,K.castShadow=!0,K.userData.keepPainted=!0,s.add(K),xr.add(K);A.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,A.geometry.boundingSphere.radius+=.09,A.customDepthMaterial=new os({depthPacking:es,side:Ze});for(let K of[A.material,A.customDepthMaterial])$d(K,qt,Gt.t,C);let H=K=>Ro(K,pt,nt,Ft);_m(Ne,H,s,T,!0);{let K=s.getObjectByName("window_beads");K&&Ds(K.geometry)}[b,k].forEach((K,oe)=>{if(K)for(let Q of Fm(K,Qn[oe],H,s))s1?.add(Q)});let{w:R,d:_}=_n,L=s.localToWorld(new Y(_n.x,0,_n.z)),B=new Y(1,0,0).transformDirection(s.matrixWorld),F=new Y(0,0,1).transformDirection(s.matrixWorld),U=new Le(B.x,B.z).normalize();on.c.value.set(L.x,L.z,U.x,U.y),on.half.value.set(R/2+.06,_/2+.06),Jt&&(Jt.uniforms.uStoneFrame.value.copy(on.c.value),Jt.uniforms.uStoneHalf.value.set(R/2,_/2));let X=s.localToWorld(new Y((ht.x[0]+ht.x[1])/2,0,(ht.z[0]+ht.z[1])/2));on.hc.value.set(X.x,X.z,U.x,U.y),on.hh.value.set((ht.x[1]-ht.x[0])/2-.42,(ht.z[1]-ht.z[0])/2-.42),Jt&&(Jt.uniforms.uHomeFrame.value.copy(on.hc.value),Jt.uniforms.uHomeHalf.value.copy(on.hh.value)),E&&Km({planks:E,house:s,slab:{w:R,d:_,at:L,x:B,z:F},light:K=>Zi(K,pt,nt,uo,Ft),rear:Qn.find(K=>K.tint&&K.frame===ue.materials.doorStep)})}}je&&console.info("shadow audit "+JSON.stringify(Ks.map(s=>({name:s.name,...s.userData.shadowRole,movingDepth:!!s.customDepthMaterial}))));{let s=t.getObjectByName(ue.nodes.island),E=new ft().setFromObject(s||t);qt.init(E)}if(window.S=Me,window.RENDERER=ze,window.CAM=be,window.CTRL=h1,window.PHYS={Wind:Xa,Grass:qt,Tree:Yt,Cloth:at,Part:j0},d3(!0),Be.halve0=performance.now(),we){let s=[];vc(Me,E=>s.push(E),Vr);for(let E of s)Ri(E,1024)&&await Mn()}Be.halve=performance.now();let z=Sn&&Sn.length?vp(Me,Sn):[],S=Ga&&Ga.length?gp(Ga):null,w=s=>!!s.material?.name?.includes(ue.substrings.bark),g=s=>!!s.userData.sashRanges||(s.name===ue.nodes.island||s.parent?.name===ue.nodes.island)&&!s.userData.lod?.far||!!s.geometry.attributes._leaf_pivot||!!s.geometry.attributes._root3q||s===at.mesh||s===at.pending;if(Un&&Kn&&!Ce.has("fulldetail")){Xs=ql(Gl(Me,1500,g));for(let{o:s}of Xs)(w(s)||s.name===ue.nodes.island||s.parent?.name===ue.nodes.island)&&(s.userData.keepThin=0)}n1=Kf(Ks,ue),r1=[...n1,...Js.flatMap(s=>s.meshes).map(s=>({mesh:s,drift:.95}))],W0&&(W0.geometry.computeBoundingBox(),r1.push({mesh:W0,drift:.35}));{let s=t.getObjectByName(ue.nodes.house);s&&(s.updateWorldMatrix(!0,!1),ei=cs(s.matrixWorld))}Me.traverse(s=>{let E=Wa(s,ue);E&&Xt.add(s,E)});let M=sa(Me,new Set([(at.mesh||at.pending)&&(at.mesh||at.pending).geometry,...z.map(s=>s.geometry)]));if(console.info(`memory: ${(M/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Be.release=performance.now(),Eo.has("warp")){let s=Qs,E={uHB0:{value:s.min.clone()},uHB1:{value:s.max.clone()}},k=T=>{Object.assign(T.uniforms,E);let A=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},b=T=>{if(T.userData.warped)return;T.userData.warped=!0;let A=T.onBeforeCompile,D=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(C,H)=>{A&&A(C,H),k(C)},T.customProgramCacheKey=()=>D()+"-warp",T.needsUpdate=!0};Me.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let A of Array.isArray(T.material)?T.material:[T.material])b(A);T.castShadow&&(T.customDepthMaterial?b(T.customDepthMaterial):(T.customDepthMaterial=new os({depthPacking:es}),b(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let y=Tp;if(y&&(Me.add(y),ao.push(y),Xt.add(y,1),xr.add(y)),Jt&&Eo.has("grass")){let s=um(gt,qt,n,dt?.footprint,yr.island);Ro(s.material,pt,nt,Ft,{leafy:!0}),Me.add(s),ao.push(s),Xt.add(s,Wa(s,ue));{let b=mm(gt,qt,(T,A,D)=>aa(T,A,n,dt?.footprint)<D,we);Ro(b.material,pt,nt,Ft,{turf:!0}),Me.add(b),ao.push(b),Xt.add(b,.2),Lo.push(b)}if(Ce.get("turf")!=="0"){let b=Jt.uniforms.uGroundBox.value;Va=th(we?"phone":"desk",{...Jt.uniforms,...j0.uniforms,uGardenBrush:Xo(),uTurfSun:pt,uWt:Gt.t,uWindMean:Gt.spd,uGustDir:Gt.gust,uGrassLean:qt.uLean,uGrassFlut:qt.uFlut,uGrassTex:qt.uTex,uGrassMin:qt.uMin,uGrassSize:qt.uSize,uShMatrix:nt.matrix,uShMap:nt.map,uShSize:nt.size,uShOn:nt.on,uShLite:nt.lite},eh(b,gt,(T,A)=>aa(T,A,n,dt?.footprint)),b),Me.add(Va.group),ao.push(Va.group),je&&(window.TURF=Va)}let E=n&&pm(gt,qt,n,we,!0,Z1.map(b=>b.foot));if(E&&(Ro(E.material,pt,nt,Ft,{turf:!0}),Me.add(E),ao.push(E),Zs.add(E),Xt.add(E,Wa(E,ue))),y){gm(y,gt);let b=xm(y,gt,qt,we);Ro(b.material,pt,nt,Ft,{turf:!0}),Me.add(b),ao.push(b),Zs.add(b),Xt.add(b,Wa(b,ue)),we&&Lo.push(b)}let k=dt&&bm((b,T)=>dt?.ground(b,T)??gt(b,T),qt,we);k&&(Ro(k.material,pt,nt,Ft,{turf:!0}),Me.add(k),ao.push(k),Zs.add(k),Xt.add(k,Wa(k,ue)),we&&Lo.push(k));{let b=$m(gt,gr.level.value,(T,A,D)=>aa(T,A,n,dt?.footprint)<D,we,dt?.SEAT);Ro(b.material,pt,nt,Ft),Me.add(b),ao.push(b),Xt.add(b,.05),we&&Lo.push(b)}{let b=rd(gt,{level:gr.level,time:Gt.t},we);Ro(b.material,pt,nt,Ft,{leafy:!0}),Me.add(b),ao.push(b),b.userData.lod={near:b.geometry.index,far:new Te(new b.geometry.index.array.constructor(0),1),on:"near"},V0.add(b),Lo.push(b);let T=ad(gt,{level:gr.level},we);T.userData.lod={near:T.geometry.index,far:b.userData.lod.far,on:"near"},Me.add(T),ao.push(T),V0.add(T),Lo.push(T)}}(async()=>{$t({type:"stage",stage:"warming"});let s=Promise.resolve(null);dt&&(s=dt.build().catch(R=>(console.error("station failed",R),null)));try{await x()}catch(R){console.error("meadow",R),Gn("The meadow could not load.");return}let E=await s;dt&&E&&(xr.add(dt.picnic),xr.add(dt.seat)),await $n(),xr.update(be),Zs.update(be),V0.update(be);let k=ru(Ne,Me,be,{hides:ei?.from(be.position)?(R,_)=>!_.userData.houseWarp&&ei.hides(R):null,boxes:R=>Xt.boxesNow(R)});try{await so.prepare(Me,be,k.now,au(ze,Me,Gr.light))}catch(R){console.warn("compileAsync",R)}Be.compiled=performance.now();let b=[];if(vc(Me,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&b.push(R)}),await ou(ze,b,R=>$t({type:"stage",stage:"warming",frac:.415+.15*R})),Be.uploaded=performance.now(),Be.programs=await iu(ze,$n),Be.bindings=performance.now(),!Ce.has("capture")){let R=u.filter(_=>_.visible&&!_.isSkinnedMesh&&!_.geometry.userData.dynamic&&!Array.isArray(_.material)&&_.geometry.attributes.position?.count>=16e3);if(R.length){let _=L=>$t({type:"stage",stage:"warming",frac:.565+.185*L});await pc(Ne,ze,Me,new Do,R,"island",null,_).catch(L=>console.warn("island staging",L))}}Be.staged=performance.now(),$t({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let T=performance.now();Z0(),Be.warm=[Math.round(performance.now()-T)],$t({type:"stage",stage:"warming",frac:.94});let A=nu(ze.getContext());if(at.pending){let R=at.pending;await at.prepare(R,$n),at.pending=null;let _=Hu(B=>Ro(B,pt,nt,Ft));if(await so.prepare(Me,be,[_]),Me.add(_),ao.push(_),xr.add(_),we&&(_.castShadow=!1,Lo.push(_)),!R.castShadow){let B=Bu(at);B&&(Me.add(B),Lo.push(B))}let L=R.userData.lodPending;if(L&&Un){R.userData.lodPending=null;for(let B of["near","far"])L[B]&&(L[B]=at.line.thin(L[B]));R.userData.lod={near:L.near,far:L.far,on:"near"},R.geometry.setIndex(L.near),Un.add(R)}}await A,$t({type:"stage",stage:"warming",frac:1}),await $n(),Be.warmed=performance.now(),xc(Me,ze,Vr),setTimeout(()=>xc(Me,ze,Vr),15e3),Be.ready=performance.now(),je&&Ce.has("brush")&&Ur.enter(),setTimeout(()=>su(ze,k.later,R=>so.prepareOne(R,Me,be)).then(R=>{Be.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>Nu(ze,Vo?512:1024)).then(()=>Iu(ze,Vo?512:1024)).catch(R=>console.warn("the close tiles",R)).then(()=>{Be.tiles=performance.now()}),250),!Ce.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!Ce.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),dt&&dt.layout&&Ul("setCamp",dt.SEAT,dt.layout),i4(),dt&&E&&import("./host-EI4GEHZ4.js").then(({createSeat:R})=>{Bt=R({renderer:ze,camera:be,scene:Me,station:dt,sea:Go,pano:rn.panoTex,warm:_=>so.prepare(Me,be,_),lens:(_,L,B)=>{ec.hold=1-_,be.near=1.5+(B-1.5)*_,be.fov=ho.fov0+(L-ho.fov0)*_,ii()},onChange:_=>{qr.setQuiet(_),_?qo.releaseMovement():qo.syncFromCamera()}}),je&&(window.FISHSEAT=Bt),Bt&&Ce.get("fish")==="seat"&&Bt.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),dt&&je&&(window.STATION=dt);let D=(R,_)=>Math.round(Be[_]-Be[R]);console.info(`load: fetch ${D("t0","fetched")} ms, parse ${D("fetched","parsed")} ms, build ${D("parsed","visited")} ms, finish ${D("visited","ready")} ms (warm-up included)`),window.T_LOAD=Be;let C=document.getElementById("loading");if(C.style.opacity=0,setTimeout(()=>C.remove(),700),$t({type:"ready"}),f3.ready(),Un&&!Ce.has("fulldetail")&&z2(Me),Q0.ready(),je&&Ce.get("off")){let R=new Set(Ce.get("off").split(","));if(R.has("post")&&u3(!1),R.has("mirror")&&(rt.noMirror=!0),R.has("shadow")&&(ze.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:_}of nr)_.visible=!1;R.has("tree")&&Me.traverse(_=>{_.isMesh&&_.geometry.attributes._tree_id&&(_.visible=!1)}),R.has("water")&&Go&&(Go.visible=!1),console.info("off: "+[...R].join(", "))}if(import("./fish-body-NEKUQONR.js").then(({fishGeometry:R})=>qr.leap.setBody(R())).catch(R=>console.warn("the fish did not load; none leaps",R)),S){for(let R of S)Xt.has(R.o)&&(R.corners=R.positions.slice());Be.lightenPending=!0,yp(S,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,ratio:.04,error:.4,fine:{errors:f4,moving:[at.mesh,at.pending]}}).then(R=>{Be.mirrorFar=R;for(let _ of S)_.o.userData.lod&&a1.add(_.o),_.corners&&(Xt.levelsOf(_.o,_.corners),_.corners=null);console.info("mirror levels (desktop): "+R.map(_=>`${_[0]} ${_[1]} -> ${_[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).finally(()=>{Be.lightenPending=!1})}let H=()=>{if(!Xs)return;let R=Gl(Me,1500,L=>g(L)||Xs.some(B=>B.o===L)).filter(L=>L.geometry.attributes.position.array),_=at.mesh?.userData.lod?[at.mesh]:[];wp([...Xs,...ql([...R,..._])],{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,each:L=>{L.o.userData.lod.fine&&s1.add(L.o),Xt.has(L.o)&&Xt.levelsOf(L.o,L.positions)}}).then(L=>{Be.eyeLevels=L,console.info("eye levels (phone): "+L.map(B=>B.join(" ")).join("; ")+` in ${L.ms} ms`)},L=>console.warn("no eye levels; the near ones stay",L))};if(Sn?.length||H(),Sn&&Sn.length){Be.lightenPending=!0;let R=(at.mesh||at.pending)&&(at.mesh||at.pending).geometry;xp(Sn,z,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(_=>{Be.lightened=_;for(let L of Sn)L.userData.lod&&(Un.add(L),Xt.levelsOf(L));console.info("lightened (phone): "+_.map(L=>`${L[0]} ${L[1]} -> ${L[2]} near / ${L[3]} far tris`).join("; ")+` in ${_[0]?_[0][4]:0} ms`)},_=>{console.warn("lightening failed; the phone keeps every triangle",_),sa(Me,new Set([(at.mesh||at.pending)&&(at.mesh||at.pending).geometry]))}).finally(()=>{Be.lightenPending=!1,Be.lighten=performance.now(),H()})}if(nn.readyAt||(nn.readyAt=performance.now()),we){let R=new io,_=new Pe,L=new Mo;at.seen=()=>{let B=at.mesh;return!B||B.castShadow||!B.visible?!!B&&B.castShadow:(B.geometry.boundingSphere||B.geometry.computeBoundingSphere(),L.copy(B.geometry.boundingSphere).applyMatrix4(B.matrixWorld),L.radius+=1,_.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),R.setFromProjectionMatrix(_),R.intersectsSphere(L))}}Ce.get("tier")==="phone"&&an.wholeLadder()})()},e=>{Ai(Zl),console.error("island_world.glb failed to parse",e),Gn("The island could not load.")});var l3=!0,so=Dh({renderer:ze,samples:je&&+Ce.get("msaa")||(we&&!d1?4:2),halfKuwahara:!1});qp=!0;tu(so.target);je&&(window.POST=so);var f3=kh({renderer:ze,scene:Me,extraTextures:Vr,build:Io,overlay:Ce.has("stats"),tier:()=>({memory:we,touch:document.body.classList.contains("touch"),applied:nn.applied,ladderOn:nn.on}),load:()=>Be,targets:()=>{let e=ze.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...so.targets()),Go){let o=Go.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return Gr.light&&Gr.light.shadow.map&&t.push({name:"shadow",w:Gr.light.shadow.mapSize.x,h:Gr.light.shadow.mapSize.y,bpp:8}),ni.cache&&t.push({name:"shadow cache",w:ni.cache.width,h:ni.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Gt.on=!1);Xp();function u3(e){l3=e}var{SUN:Gr,placeSun:E4,setLiveLight:d3,updateShadowMapSize:z4,updateShadowUniforms:k4}=Vh({scene:Me,oilSun:pt,plasterLive:Ft,visibleSunOn:m1,shadow:nt,knobs:rt}),ni=jh({renderer:ze,light:Gr.light,knobs:rt});je&&(window.SHADOW_CACHE=ni);{let e=ze.shadowMap,t=e.render,o=Yt,n=new Le,r=o.uBranch.value.map(()=>new Le);e.render=function(...i){if(!(we&&rt.shadowHold&&rt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=o.uFlutter.value,l=[ct.heave.value,ct.roll.value,ct.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),o.uFlutter.value=0,ct.heave.value=ct.roll.value=ct.pitch.value=0;try{return t.apply(this,i)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,u)=>d.copy(r[u])),o.uFlutter.value=a,[ct.heave.value,ct.roll.value,ct.pitch.value]=l}}}if(je){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Y,MathUtils:Ko,camera:be,FLY:ho,setCamMode:Kp,restoreHero:v1,LOOKAT:p1,HOME_DROP:Up,postMat:so.material,Wind:Xa,WIND:Gt,placeSun:E4,HORIZON:ec,applyHorizon:ii,COLLIDE:Oo,groundY:gt,windowVariants:c0,TERRAIN_PROFILE:$a,setPainterly:u3,setLiveLight:d3,VISIBLE_SUN:si,BUILD:Io})}var T4=document.getElementById("fps"),O0=0,Xl=performance.now(),Ir=performance.now(),Or=0,Ys=0,qa=Vo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ir=performance.now()},{passive:!0});var Ap=0,I0=performance.now(),Yl=new Y;function m3(){if(!_e.door||_e.state==="ready"||_e.pending||Ce.has("nohouse"))return;be.getWorldDirection(Yl);let e=!1;for(let t of _e.doors){let o=t.x-be.position.x,n=t.z-be.position.z,r=Math.hypot(o,n);r>30||Math.abs(be.position.y-t.y)>3||(_e.state==="idle"&&r<20&&_e.prefetch(),r<4.5&&o*Yl.x+n*Yl.z>.35*r&&(e=!0))}_e.byDoor=e,e?kn().show(_e.state==="failed"?"try again":X1.in,()=>{ho.on||Kp("fly"),qo.releaseMovement(),_e.pending=!0,kn().show("0%",null),_e.state==="failed"&&(_e.state="idle"),_e.load()}):kn().hide()}var q0=cu(ze.getContext()),Lp={position:new Y,rotation:new xo,projection:new Pe,w:0,h:0,remember(){this.position.copy(be.position),this.rotation.copy(be.quaternion),this.projection.copy(be.projectionMatrix),this.w=ze.domElement.width,this.h=ze.domElement.height},unchanged(){return this.w===ze.domElement.width&&this.h===ze.domElement.height&&this.position.distanceToSquared(be.position)<1e-8&&1-Math.abs(this.rotation.dot(be.quaternion))<1e-10&&this.projection.equals(be.projectionMatrix)}};ze.setAnimationLoop(e=>{if(!Be.ready)return;let t=window.SCROLL;if(t?.busy&&!t.open&&(Ir=performance.now(),t.inside)){Ys=Or=0,I0=Ir,t.frame(e);return}let o=q0.ready(),n=performance.now(),r=_e.pending&&_e.state==="loading";if(r&&(kn().show(Math.min(99,Math.round(100*_e.progress))+"%",null),(!o||!an.resizePending)&&Lp.unchanged()&&(q0.slow||_e.view?.covered(be)))){Ys=Or=0,I0=n;return}(qo.active()||ja?.busy||Ur.busy||Bt&&Bt.moving)&&(Ir=n);let i=!(Bt&&Bt.busy)&&n-Ir>(qa?2e4:2e3),a=rt.dragFps!==!1&&n-Ir<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?qa?1e3/30:1e3/60:qa?1e3/20:1e3/30,u=r?1e3/12:i?d:qa&&!a?1e3/30:0;if(je&&(window.__rest={idle:i,minInterval:u,sinceInput:Math.round(n-Ir),touch:qa}),e>0||(e=n),u||(Or=0),u){if(e<Or-4)return;Or=e-Or>u?e+u:Or+u}let p=performance.now(),c=Ys?e-Ys:p-I0;Ys=e;let m=c/1e3,f=Math.min(m,i?1/15:1/30),h=Math.min(m,.1);if(nn.on&&nn.readyAt&&p-nn.readyAt>3e3&&!i&&!r&&an.tierStep(c,p,qa?40:20),nn.readyAt&&f3.frame(c),I0=p,Ur.active){Gt.on&&(Xa.step(f),at.step(f)),Ur.held||o1(h),o&&(O0++,Z0(e));return}Gt.on&&(Ap+=f,Xa.step(f),qt.step(f),Yt.step(f),at.step(f)),Gt.t.value=Ap,rn.update(h),qr.update(h),K0?.update(h),o&&h3(),Bt&&Bt.busy?Bt.tick(h):(ho.on?o1(h):Zp(h),m3(),po.tick(h)),ja?.tick(h),j0.update(be.position,p/1e3),p-Xl>=500&&(T4.textContent=`${Math.round(O0*1e3/(p-Xl))} fps \xB7 wind ${Xa.U.toFixed(1)} m/s`,O0=0,Xl=p),!ho.on&&!(Bt&&Bt.busy)&&(h1.update(),Yp(null)),Bt&&Bt.near(be.position),l4(),o&&(O0++,Z0(e),t?.busy&&t.after(f),_e.state==="loading"||_e.state==="idle"&&_e.byDoor?(Lp.remember(),q0.submitted()):q0.clear())});var G0=!0,Hp=-1,Dp=0,f1=0;function h3(){an.resizeForFrame()&&(be.aspect=innerWidth/innerHeight,ho.fov0=jp(be.aspect),Bt?.busy||(be.fov=ho.fov0),ii(),po.refit())}function Z0(e=performance.now()){if(an.resizePending&&h3(),Ur.active)return Ur.draw(e);window.HOUSE_WALK?.cat?.advance(e),f1++;let t=.5*ze.domElement.height*Math.abs(be.projectionMatrix.elements[5]),o=Ya.update(Math.hypot(be.position.x-Yt.cx,be.position.z-Yt.cz),t);if(Ya.main(),we){U0.update(be);let l=Un.update(be),d=performance.now();(rt.shadowHold&&rt.shadowEveryFrame!==!0?l||ni.stats.away||Math.abs(o-Hp)>.05||d-Dp>4e3:rt.shadowEveryFrame!==!1||(f1&1)===1)&&(G0=!0,Hp=o,Dp=d),ze.shadowMap.autoUpdate=!1,ze.shadowMap.needsUpdate=G0,G0=!1}xr.update(be)&&(G0=!0),rt.eyeLevel!==!1&&(a1||s1)?.eye(be,t,rt.eyePx),Zs.update(be),V0.update(be);for(let l of Js)l.update(be);Ka&&Ka.updateCamera(be,gr.level,Bt?.busy,Bt&&dt.SEAT),z4(),k4(),p2(Gt.t.value),X0.value=rt.lodOff?0:1,rt.mirrorKeep!==void 0&&(y1.value=rt.mirrorKeep),hc(be,1,X0.value>=.5,rt.lodRangeOff),Va?.update(be,ze);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:_e.byDoor)&&rt.doorView!==!1&&_e.view,i=rt.roomView!==!1&&n?.windows,a=Bt?.seated&&!we&&ze.shadowMap.autoUpdate&&rt.bankShadows!==!1&&Kh(be,pt.value,Yt);try{if(a)for(let d of l1)d.castShadow&&(Kl.push(d),d.castShadow=!1);let l=rt.sightLines===!1?null:n1;r&&r.begin(be,Go,nr,Js,l),i&&i.begin(be,n.doors,ze.shadowMap,ao,Go,nr,Js,rt.roomInMirror?null:Lo,rt.roomRanges!==!1,l,_e.view,rt.storeys!==!1?n.storeys:null),rt.turfCut!==!1&&Va?.cut(Gp(be)),l3?so.render(Me,be,rt):ze.render(Me,be)}finally{for(;Kl.length;)Kl.pop().castShadow=!0;n4(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=Z0;je&&(window.BODIES=Xt);window.STEP=e=>{ho.on?o1(e):Zp(e),m3()};window.HOUSE=_e;Cp();
