import{$ as ia,A as su,B as Ri,E as iu,I as cu,J as lu,K as fu,M as uu,O as du,Q as mu,S as yc,T as hu,U as pu,V as vu,W as xu,X as gu,Y as yu,Z as wu,a as de,aa as bu,b as et,ba as wc,c as rs,ca as Ai,d as pf,da as bc,ea as Su,f as or,fa as Mu,ga as Li,h as nr,ha as Eu,i as rr,ia as Hi,j as na,k as ra,l as Ti,m as sr,n as vc,o as Qf,p as xc,q as ki,r as _i,s as Jf,t as eu,u as tu,v as ou,w as nu,x as gc,y as ru,z as au}from"./chunk-D4QX3QXP.js";import{a as Ei,b as dc,c as Lf,d as mc,e as Hf,f as $o,g as kn,h as Df,i as Bf,j as Cf,k as Pf}from"./chunk-36MQXZPQ.js";import{A as jf,B as Kf,D as Xf,a as vf,c as xf,d as zf,e as Tf,f as xt,g as kf,h as _f,i as zi,j as Rf,k as Af,l as zo,n as Nf,o as Of,p as If,q as qf,r as Gf,s as Vf,t as ar,u as _n,v as Uf,w as Rn,x as hc,y as $f,z as sa}from"./chunk-Z3H4W7QJ.js";import{a as uc,b as er,c as ht,d as hf,e as tr,h as Uo,i as Si}from"./chunk-M4LJYVAQ.js";import{a as bf,b as Sf,c as Mf,f as Ef,g as aa,i as Wf,j as Ff,k as pc,l as Yf,m as Zf}from"./chunk-W4IHCIRQ.js";import{a as oo,e as ea}from"./chunk-LMONXKGM.js";import{a as ta,b as oa,c as gf,d as Mi,e as yf,f as wf}from"./chunk-BAVQYEY7.js";import{A as hi,Aa as Z1,B as pi,Ba as $e,C as j1,Ca as je,D as K1,Da as He,E as Yn,F as Yr,Fa as Q1,Fb as lf,Ga as _t,Gb as ff,H as X1,Ha as xi,Ia as gi,Ja as co,Jb as uf,Ka as Qn,Lb as df,Ma as J1,Na as yi,Oa as os,Ob as mf,Pa as Bo,Qa as ef,Qb as Fe,Ra as tf,Sa as Jr,Ta as of,Ua as ns,X as es,Ya as Jn,Z as dn,_a as nf,ab as rf,bb as af,c as F1,ca as vi,d as N1,da as fc,e as O1,fa as Vo,fb as sf,g as Ye,ga as De,ha as Zr,i as I1,k as q1,ka as kt,kb as wi,la as Zn,m as G1,na as xo,nb as bi,o as V1,oa as Z,ob as cf,pa as at,qa as Eo,r as U1,ra as Y1,s as $1,sa as Pe,t as mi,ua as Qr,v as Tn,va as Ie,xa as Et,y as un,ya as ts,za as we}from"./chunk-3CJ6TN35.js";import"./chunk-WOT6VMZA.js";var ca=[7,17];function zu(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,s=o.index;if(!r||!s)return null;let a=[],c=[],d=new Map,u=o.attributes.position,p=new Z;for(let z=0;z<s.count;z+=3){let b=s.getX(z),y=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),g=d.get(y);g||(g={box:new at,indices:[],ordinal:[],far:[],starts:[]},d.set(y,g));let S=t?.get(b);if(S){for(let w=0;w<S.length;w+=3)c.push(z),g.starts.push(z);g.far.push(...S),a.push(...S)}g.ordinal.push(z);for(let w=z;w<z+3;w++){let i=s.getX(w);g.box.expandByPoint(p.fromBufferAttribute(u,i)),g.indices.push(i)}}if(d.size<2)return null;let l=a.length?Uint32Array.from(c):null;l&&o.setIndex(new we(new s.array.constructor(a),1));let m=e.matrixWorld.getMaxScaleOnAxis(),f=[];for(let[z,b]of d){let y=new je;for(let[T,M]of Object.entries(o.attributes))y.setAttribute(T,M);let g=b.indices.length,S=new s.array.constructor(g+b.far.length);S.set(b.indices),S.set(b.far,g),y.setIndex(new we(S,1)),y.setDrawRange(0,g),y.boundingBox=b.box,y.boundingSphere=b.box.getBoundingSphere(new Eo);let w=b.box.clone().applyMatrix4(e.matrixWorld).getSize(p);y.boundingSphere.radius=(w.length()*.5+.52)/m;let i=new He(y,e.material);i.name=e.name+"_field_"+z,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let E=b.box.clone().applyMatrix4(e.matrixWorld);f.push({mesh:i,ordinal:Uint32Array.from(b.ordinal),offset:g,region:E,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(z,b){let y=0,g=z.length;for(;y<g;){let S=y+g>>>1;z[S]<b?y=S+1:g=S}return y*3}function v(z){let b=n?o.drawRange.count:1/0,y=z.position.distanceTo(h.center)>h.radius+21;e.visible=y,y&&l&&o.setDrawRange(0,x(l,b));for(let g of f){let{mesh:S,ordinal:w,offset:i,region:E,far:T}=g;if(y){g.small=!!T,S.visible=!1;continue}let M=T?E.distanceToPoint(z.position):0;if(n&&T&&M>ca[0]&&M<ca[1]){let _=T[Math.min(T.length-1,Math.floor(T.length*(M-ca[0])/(ca[1]-ca[0])))],D=x(w,_),B=x(T,_);g.small=!1,S.geometry.setDrawRange(D,i-D+B),S.visible=!0;continue}g.small=T&&M>(n?ca[1]-.01:g.small?15:19);let k=x(g.small?T:w,b);S.geometry.setDrawRange(g.small?i:0,k),S.visible=k!==0}}return{meshes:f.map(z=>z.mesh),update:v}}var as=2*Math.PI,{sin:jo,cos:la}=Math,Mr=e=>e-Math.floor(e),fa=e=>Math.min(1,Math.max(0,e));function q3(e){let t=atob(e),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);let o=new Float32Array(n.buffer),r=[];for(let s=0;s<o.length;s+=8)r.push({x:o[s],y:o[s+1],z:o[s+2],n:o[s+3],dx:o[s+4],h:o[s+5],dz:o[s+6],yellow:o[s+7]<0?void 0:o[s+7]>0});return r}var Tu=.165;function G3(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<Tu))return e;let s=Math.hypot(10-n,-1-o),a=(10-n)/s,c=(-1-o)/s;for(let d=0;d<30;d++){n+=.12*a,o+=.12*c;let u=t(n,o);if(u>=Tu)return{...e,x:n+.25*a,z:o+.25*c,y:e.y+(t(n+.25*a,o+.25*c)??u)-r}}return e}async function ku(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,s=q3(o.userData.plants),a=new Z,c=e.matrixWorld.clone().invert(),d=s.length*86,u=new Float32Array(d*3),p=new Float32Array(d*3),l=new Uint16Array(d*2),m=new Uint16Array(d),f=new Uint8Array(d),h=new Uint8Array(d),x=new Uint8Array(d),v=new Uint32Array(s.length*3*80),z=0,b=0,y=0;function g(w,i,E){v[b++]=w,v[b++]=i,v[b++]=E}for(let w of s){let W=function(ve,Ge,ft,yt,st,Mt,Ot,Pt){let nt=z++;return a.set(ve,Ge,ft).applyMatrix4(c),u[nt*3]=a.x,u[nt*3+1]=a.y,u[nt*3+2]=a.z,p[nt*3]=E,p[nt*3+1]=T,p[nt*3+2]=M,l[2*nt]=Math.round(65535*fa(Mt)),l[2*nt+1]=Math.round(65535*fa(Ot)),m[nt]=Math.round(65535*fa(yt)),f[nt]=st,x[nt]=J,h[nt]=Math.round(255*fa(Pt/1.5)),nt},ee=function(ve,Ge,ft,yt,st){let Mt=W(ve,Ge,ft,yt,0,0,st,.74);W(ve,Ge,ft,yt,0,1,st,1.08),j>=0&&(g(j,j+1,Mt),g(Mt,j+1,Mt+1)),(st===0||st===.61||st===.95||st===1)&&F.push(Mt),j=Mt},ge=function(ve,Ge,ft,yt,st,Mt,Ot,Pt){let nt=la(ve),eo=jo(ve),At=Ge*nt-ft*eo,Lt=Ge*eo+ft*nt,Wt=At*ie+yt*xe;return W(U+Q*(H*Wt-A*Lt),I+Q*(yt*ie-At*xe),N+Q*(A*Wt+H*Lt),1,st,Mt,Ot,Pt)},i=n?G3(w,n):w;y&&!(y%32)&&await t(),y++;let{x:E,y:T,z:M}=i,k=Mr(jo(21.92*E+43.17*M)*31415.926),_=Mr(k*23.47),D=Mr(k*137.16),B=Mr(k*317.13)*as,H=la(B),A=jo(B),R=jo(1.13*E+.62*M)*jo(.84*M-.45*E),L=k<.1+.15*Math.max(0,R)?3:k>.96+.1*Math.min(0,R)?4:i.yellow??_>.5?2:1,C=L===4,P=L===2,V=L===3,X=i.n&&i.h/i.n>.13&&i.h/i.n<.65,oe=.62*(X?i.h/i.n:.32+.1*_)*(.96+.28*(D-.42)+.068*R+(C?.19:P?-.04:V?-.08:0)),Q=(.046+.018*_)*fa(oe*3.8+.14)*(C?.66:V?.77:P?.87:1),J=Math.round(255*fa(oe*2.45)),se=X?Math.min(.76,.57*oe/Math.max(.001,Math.hypot(i.dx,i.dz)/i.n)):0,te=X?i.dx*se/i.n:.07*H,ne=X?i.dz*se/i.n:.07*A,K=(C?.07:.022)+.012*_,U=E+te+H*K,I=T+oe,N=M+ne+A*K,q=z,O=[],F=[];r.set(q,O);let j=-1;for(let ve of[0,.32,.61,.82]){let Ge=ve*ve,ft=ve*(1.16-.16*ve),yt=C?.028*Ge:K*Ge,st=E+te*ft+H*yt,Mt=T+ve*oe,Ot=M+ne*ft+A*yt;if(ee(st,Mt,Ot,Ge,ve),ve===0||ve>.7)continue;let Pt=B+(ve<.5?2.56:-.42)+D*.8,nt=la(Pt),eo=jo(Pt),At=(ve<.5?.096:.072)*(.71+.49*_),Lt=($,G,re,ce)=>W(st+(nt*$-eo*G)*At,Mt+re*At,Ot+(eo*$+nt*G)*At,Ge,6,.5+G*1.98,$,ce),Wt=Lt(0,0,0,.67),Ft=Lt(.51,-.24,.37,.87),fe=Lt(.52,0,.31,1.18),Ve=Lt(.55,.22,.4,.74),qe=Lt(1,0,.73+D*.19,1.21);O.push(Wt,Ft,qe,Wt,qe,Ve),g(Wt,Ft,fe),g(Wt,fe,Ve),g(Ft,qe,fe),g(fe,qe,Ve)}C&&(ee(U-.073*H,I+.002,N-.073*A,.86,.91),ee(U-.046*H,I+.026,N-.046*A,.96,.95),ee(U-.022*H,I+.014,N-.022*A,.995,.98)),ee(U,I,N,1,1);for(let ve=1;ve<F.length;ve++){let Ge=F[ve-1],ft=F[ve];O.push(Ge,Ge+1,ft,ft,Ge+1,ft+1)}let ae=C?1.85+.28*_:.108+.5*Mr(k*52.1),ie=la(ae),xe=jo(ae),Se=ge(0,0,0,-.145,7,.5,0,.68),_e=z;for(let ve=0;ve<5;ve++)ge(ve*as/5,.306,0,.066,7,ve/4,1,.89+.19*jo(ve*3+B));for(let ve=0;ve<5;ve++)g(Se,_e+ve,_e+(ve+1)%5);let he=C||P||V?5:8,Me=C?1.25:P?.71:V?.28:.31+.12*D,pe=ge(0,0,0,0,L,.5,0,.73),Le=[];for(let ve=0;ve<he;ve++){let Ge=k*as+as*ve/he,ft=.91+.167*Mr(k*27+9.13*ve),yt=(V?.335:C?.548:P?.5:.271)*ft,st=Me*(.77+.47*Mr(ve*4.31+17*k)),Mt=.99+.161*la(Ge+B-.45)+.103*jo(ve*71.3+k),Ot=(Ft,fe,Ve,qe)=>ge(Ge,Ft*ft,fe*yt,Ve,L,.5+.5*fe,Ft,qe*Mt),Pt=Ot(.43,-.89,.39*st,.85),nt=Ot(.45,.91,.42*st,.98),eo=Ot(.748,-1,.8*st+.09,1.12),At=Ot(.787,.98,.82*st+.073,.96),Lt=Ot(.96,-.491,st+.032,1.18),Wt=Ot(1,.4,.906*st,1.02);if(Le.push(eo,Wt),P||C){let Ft=Ot(.591,0,.34*st,.81);g(pe,Pt,Ft),g(pe,Ft,nt),g(Pt,eo,Ft),g(eo,Lt,Ft),g(Ft,Lt,Wt),g(Ft,Wt,At),g(Ft,At,nt)}else g(pe,Pt,nt),g(Pt,eo,Lt),g(Pt,Lt,nt),g(nt,Lt,Wt),g(nt,Wt,At)}for(let ve=0;ve<Le.length;ve++)O.push(pe,Le[ve],Le[(ve+1)%Le.length]);let Ae=ge(0,0,0,0,5,.5,.5,.48),Rt=ge(0,0,0,C?.53:P?.302:.244,5,.5,.5,1.19),ot=z,Ct=C?5:P?6:8,an=C?.107:P?.163:.193+.022*_,sn=C?.344:P?.192:.122;for(let ve=0;ve<Ct;ve++){let Ge=as*ve/Ct;ge(Ge,an,0,sn+.025*(ve%2),5,.5+.5*la(Ge),.5+.5*jo(Ge),.89+.137*jo(Ge))}for(let ve=0;ve<Ct;ve++){let Ge=ot+ve,ft=ot+(ve+1)%Ct;g(Rt,Ge,ft),g(Ae,ft,Ge)}}if(z>d||b>v.length)throw Error("Flower field exceeded its bounds");let S=(w,i,E,T=!1)=>o.setAttribute(w,new we(i.subarray(0,z*E),E,T));return S("position",u,3),S("_flower_root",p,3),S("uv",l,2,!0),S("_flower_flex",m,1,!0),S("flowerForm",f,1),S("flowerWind",x,1,!0),S("flowerTone",h,1,!0),o.deleteAttribute("normal"),o.setIndex(new we(z<=65535?Uint16Array.from(v.subarray(0,b)):v.subarray(0,b),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var _u=`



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
`;var V3=.35,U3=.7,ss={top:7.75,fall:.812,ridge:-3.52};function $3(e=0){let t=V3+e,[n,o]=ht.x,[r,s]=ht.z,a=Math.SQRT1_2,c=Math.hypot(1,ss.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,s-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let p of[1,-1]){let l=u>0?o-t:n+t,m=p>0?s-t:r+t;d.push([u*a,0,p*a,a*(u*l+p*m-U3)])}for(let u of[1,-1])d.push([0,1/c,u*ss.fall/c,(ss.top-1.3*e+u*ss.fall*ss.ridge)/c]);return d}var j3=.55;function is(e,t=0){let n=t?null:is(e,j3),o=new Zr().setFromMatrix4(e),r=new Z().setFromMatrixPosition(e),s=new Z,a=$3(t).map(([b,y,g,S])=>(s.set(b,y,g).applyMatrix3(o),[s.x,s.y,s.z,S+s.dot(r)])),c=a.length,d=new Float64Array(c),u=Float64Array.from(a.flat()),p=e.clone().invert(),l=0,m=0,f=0;function h(b){if(s.copy(b).applyMatrix4(p),s.x>ht.x[0]-.1&&s.x<ht.x[1]+.1&&s.z>ht.z[0]-.1&&s.z<ht.z[1]+.1)return!1;n?.from(b),l=b.x,m=b.y,f=b.z;for(let y=0;y<c;y++)d[y]=a[y][0]*l+a[y][1]*m+a[y][2]*f-a[y][3];return!0}function x(b,y,g){let S=0,w=1;for(let i=0,E=0;i<c;i++,E+=4){let T=d[i],M=u[E]*b+u[E+1]*y+u[E+2]*g-u[E+3];if(T>0){if(M>=0)return!1;let k=T/(T-M);k>S&&(S=k)}else if(M>0){let k=T/(T-M);k<w&&(w=k)}if(S>=w)return!1}return!0}function v({min:b,max:y}){if(!x((b.x+y.x)/2,(b.y+y.y)/2,(b.z+y.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?y.x:b.x,g&2?y.y:b.y,g&4?y.z:b.z))return!1;return!0}function z({min:b,max:y}){for(let g=0,S=0;g<c;g++,S+=4)if(d[g]>0&&u[S]*(u[S]>0?b.x:y.x)+u[S+1]*(u[S+1]>0?b.y:y.y)+u[S+2]*(u[S+2]>0?b.z:y.z)-u[S+3]>=0)return!0;return!1}return{from:h,hides:v,apart:z,through:x,solid:!0,self:n}}var{cos:Di,sin:ua,abs:Ru,PI:K3}=Math,An=-1.921;function Au(e,t,n){function c(p,l,m,f,h,x,v=.004){let z=de(...p),b=de(...l).sub(z),y=b.length();b.normalize();let g=(Ru(b.y)>.92?de(0,0,1):de(0,1,0)).cross(b).normalize(),S=b.clone().cross(g),w=m/2,i=f/2,E=v,T=[[-w,-i+E],[-w+E,-i],[w-E,-i],[w,-i+E],[w,i-E],[w-E,i],[-w+E,i],[-w,i-E]],M=ua(8*x)*.246,k=Di(7*x)*.726,_=(B,H)=>{let[A,R]=T[H%8],L=z.clone().addScaledVector(b,y*B).addScaledVector(g,A).addScaledVector(S,R),C=L.z<.798?.63:1,P=.53+.29*(1+R/i)+.18*Ru(A)/w+.06*Di(x);return t(L,h,C*P,y*(B-.5)+M,k+.73*R+.64*A,-42,x)},D=e.mark().vertex;for(let B=0;B<8;B++)_(0,B),_(1,B);for(let B=0;B<8;B++){let H=D+B*2,A=D+(B+1)%8*2;e.face(H,A,H+1,A+1,!1),B>0&&B<7&&(e.face(D,A,H,void 0,!1),e.face(D+1,H+1,A+1,void 0,!1))}for(let B=0;B<16;B+=4){let H=D+B,A=D+(B+4)%16;e.farFace(H,A,H+1,A+1)}e.farFace(D,D+12,D+4,D+8),e.farFace(D+1,D+5,D+13,D+9)}function d(p,l,m,f){e.grid(3,8,(h,x)=>{let v=et*h,z=f*(1-.93*x*x*x),b=de(p+z*Di(v),l+z*ua(v),m+f*(1.71*x-1.56*x*x)-.001);t(b,x===1?5650464:x>0?13215074:5390387,.95+.31*ua(v))},!1)}let u=An;for(let p of[-1,1]){let l=u+p*.322;c([l,.239,.746],[l,.436,.746],.049,.093,6571570,2),c([l,.386,.738],[l,.386,1.062],.062,.034,7557691,5),c([l,.267,.77],[l,.379,.997],.041,.036,7557691,6),d(l,.252,.793,.007)}c([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),c([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let p of[-1,1]){let l=u+p*.474;c([l,.497,.747],[l,.497,1.023],.036,.177,8476727,p+4),c([l,.59,.74],[l,.59,1.028],.058,.03,9727815,p+7)}c([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),c([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),c([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),c([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let p of[-1,1])for(let l of[.461,.536])d(u+p*.466,l,1.057,.006);e.grid(5,21,(p,l)=>{let m=.562+.008*ua(K3*l)+.004*ua(27*p+4*l)+.003*Di(28*l+p),f=de(u+(p-.5)*.932,m,1.026-.247*l);t(f,n(4732704,6309936,l),.64+.18*ua(13*p+6*l),2*p-1,l,-85,0)},[3,2])}var{cos:Ue,sin:ke,abs:Bi,PI:lo}=Math,X3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],Sc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],Y3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function da(e,t,n,o){return r=>{let s=1-r;return e.clone().multiplyScalar(s*s*s).addScaledVector(t,3*s*s*r).addScaledVector(n,3*s*r*r).addScaledVector(o,r*r*r)}}function Lu(e,t=[]){let n=[],o=new Ie,r=new Ie,s=[{vertex:0,near:0,far:0}],a=(y,g,S)=>o.set(y).lerp(r.set(g),S),c=de(0,0,0),d=0,u=0;function p(y,g,S=1,w=0,i=0,E=0,T=0){let M=e.point(c.set(y.x+d,y.y-u,y.z),g,S);return n.push(Math.round(127*w),Math.round(127*i),E,Math.round(125*ke(T*19.3))),M}function l(y,g,S,w,i){let E,T,M;e.grid(w,4,(k,_,D)=>{if(!D){E=y(_);let R=y(_+.001).sub(y(_-.001)).normalize();T=R.clone().cross(de(1,0,.47)).normalize(),M=R.cross(T)}let B=et*k,H=g+(S-g)*_,A=E.clone().addScaledVector(T,H*Ue(B)).addScaledVector(M,H*ke(B));p(A,a(4608817,9349972,_),.86+.26*Ue(B+.5),2*k-1,_,0,i)},[1,w>7?4:3])}function m(y,g,S,w,i,E,T=!1){let M=Ue(g),k=ke(g),_=.59*ke(E*7),D=ke(E*3.4)>.26,B=T?D?5276754:9675598:D?7379288:10990417,H=T?4:S>.105?7:5,A=T?2:4;e.grid(H,A,(R,L)=>{let C=2*R-1,P=Bi(C),V=ke(lo*(.005+.99*L)),X=.96+.046*ke(L*27+E)+.043*ke(L*35+C),Y=T?1+.13*ke(11*L+E)+.086*Ue(7*L):1,oe=w*Y*V**(T?.62:.86)*(.54+.97*L)*C*X,Q=L*S,J=.218*S*ke(E*4)*L*L,se=_+.53*ke(E*6+.7)*L+.128*ke(7*L+E),te=oe*Ue(se)+J,ne=i*L+S*(.26*ke(L*lo*.97)-.095*L*L)+oe*ke(se)+w*V*(.163*P+.132*ke(L*8+E)*C),K=y.clone().add(de(M*Q-k*te,ne,k*Q+M*te));K.z=Math.max(.818,K.z);let U=D?1129520:1327920,I=(.192+.73*L)*(.93+.15*ke(E)),N=.61+.28*L+.23*Ue(g),W=(T?.98:1.06)*N*(1-.22*C+.14*P+.09*ke(L*7+E))*(.58+.51*Math.min(1,Math.max(0,(K.y-.54)*6.9)));p(K,a(U,B,I),W,C,L,42,E)},[A,Math.ceil(H/2)])}function f(y,g,S){let[w,i,E,T,M,k,_,D,B,H]=y,A=H>1,R=de(An+w,i,E),L=de(T,M,k).normalize(),C=de(0,1,0).cross(L).normalize(),P=L.clone().cross(C),V=K=>C.clone().multiplyScalar(Ue(K)).addScaledVector(P,ke(K)),X=(K,U,I)=>R.clone().addScaledVector(L,_*U).addScaledVector(V(K),_*I),Y=S*3.81,oe=g.clone().lerp(R,.43).add(de(.03*ke(S),.024,-.019*Ue(S*4))),Q=da(g,oe,X(0,-1.06,0),R);l(Q,.0039,.0027,8,S);let J=Math.atan2(E-g.z,An+w-g.x);for(let K=0;K<(A?1:3);K++){let U=.229+K*.176+.026*ke(S),I=.096+.021*Ue(S*7+K)-.017*K,N=J+(K%2?1:-1)*(1.14+.45*Ue(S+K));m(Q(U),N,I,I*(.298-.022*K),.034-.005*K+.022*Ue(S*6+K),S+2.16*K)}for(let K=0;K<5;K++){let U=Y+K*et/5,I=V(U-lo/2);e.grid(4,2,(N,W)=>{let q=2*N-1,O=-.195+.255*W+(A?.56*W*W:-.082*W*W),F=.036+(A?.388:.516)*ke(W*1.78),j=X(U,O,F).addScaledVector(I,_*.15*q*(.04+ke(W*lo)));p(j,a(3167288,9083457,W),N===.5?1.14:.81,q,W,0,U)},!1)}let[se,te,ne]=X3[D];for(let K=0;K<B;K++){let U=Y+2.49*K,I=Y+K*et/B+.078*Ue(U*6),N=V(I-lo/2),W=V(I),q=.973+.064*Ue(U*3),O=(A?.317:ke(lo/B)*.99)*(.94+.14*ke(U*7)),F=H+.11*ke(U*4)+.103*(K%2),j=.129*Ue(U*5);e.grid(A?4:8,A?4:8,(ee,ae)=>{let ie=2*ee-1,xe=Bi(ie),ge=ie*ie,Se=O*(.049+ke(lo*(.009+.958*ae))**.59)*(.61+.798*ae),_e=ae*ae*ae,he=.045*(1-xe)**3,Me=.021*Ue(ie*6+U)+.011*ke(ie*14+U*4)-he,pe=.038+q*ae+_e*(Me-.044*ge),Le=.012+ae*(.14+F*ae)+_e*(j+.063*ke(ie*6+U)-.19)+ge*Se*(.33+.14*Ue(U))+.119*Se*ie*(ke(U*8)+.61)+.011*ae*ke(9*ie+U*3);A&&(pe=.032+.38*ke(2.55*ae),Le=.012+ae*1.04-.079*_e*ge);let Ae=R.clone().addScaledVector(W,_*pe).addScaledVector(N,_*Se*ie).addScaledVector(L,_*Le),Rt=ae<.5?a(se,te,Math.min(1,2.3*ae)):a(te,ne,2*ae-1),ot=(.86+.052*ae+.081*Ue(I))*(.96+.129*ie+.087*Ue(2*lo*ie+U)*ae-.172*xe**4);p(Ae,Rt,ot,ie,ae,85,U)},A?[2,2]:[4,3])}if(A){e.grid(3,8,(K,U)=>{let I=X(K*et,.788+.279*U,.245*Ue(lo*.5*U));p(I,a(se,te,U),.69+.26*U)},[2,3]);return}e.grid(4,12,(K,U)=>{let I=K*et,N=X(I,.026+.172*ke(lo*.5*U),.186*Ue(lo*.5*U));p(N,a(9782044,D===0?16761134:16230950,U),.76+.42*U+.12*ke(I),2*K-1,U,127,Y)},[3,2]);for(let K=0;K<15;K++){let U=Y+K*et/15+.066*ke(K*7),I=.029+.008*Ue(U*8),N=X(U,.145+.044*ke(U*7),.234+.035*Ue(U*7+Y)),W=X(U,.032,.14),q=V(U-lo/2),O=N.clone().addScaledVector(L,_*.034),F=N.clone().addScaledVector(L,-_*.034),j=p(W.clone().addScaledVector(q,-_*.013),11883814),ee=p(W.clone().addScaledVector(q,_*.013),11883814),ae=p(N.clone().addScaledVector(q,-_*.013),16766055),ie=p(N.clone().addScaledVector(q,_*.013),16766055);e.face(j,ee,ae,ie,!1);let xe=p(O,16772225,1.34),ge=p(F,12938258),Se=K%3===1?16759848:16765510;for(let _e=0;_e<4;_e++)p(N.clone().addScaledVector(V(U+_e*lo/2),I*_),Se,.98+.14*ke(U+_e));for(let _e=0;_e<4;_e++){let he=ge+1+_e,Me=ge+1+(_e+1)%4;e.face(he,Me,xe,void 0,!1),e.face(Me,he,ge,void 0,!1)}}}function h(y,g,S){let[w,i,E]=g,T=Math.atan2(E,w),M=de(y.x+w,i,y.z+E),k=da(y,y.clone().add(de(.065*w,.104,.017)),M.clone().add(de(-.36*w,.027,-.26*E)),M);l(k,.004,.0021,5,S);for(let _=0;_<6;_++){let D=_*2.4+S,B=_>>1,H=.387+.227*B+.037*(_%2),A=.113+.023*Ue(D)-.009*B,R=.052-.011*B+.038*ke(4*D),L=T+(_%2?1:-1)*(.765+.481*Ue(D)+.26*B)+.298*ke(S);m(k(H),L,A,A*(.287+.059*Ue(3*D)),R,D)}m(M,T+.132*ke(S),.097+.028*ke(S*8),.03,.016+.027*Ue(S),S)}function x(y){for(let{x:S,z:w,seed:i,shoots:E,heads:T,buds:M}of y){s.push(e.mark());let k=de(An+S,.541,w),_=da(k,de(k.x,.584,w+.011),de(k.x-.025*ke(i),.617,w),de(k.x+.025*Ue(i),.655,w+.026));l(_,.0061,.0042,5,i);for(let D=0;D<E.length;D++){let B=i+D*.896,H=k.clone().add(de(.043*Ue(B*3),0,.048*ke(B)));h(H,E[D],B)}for(let D=0;D<M.length;D++)f([...M[D],5,1.18],_(.46+D*.16),i+2.35+D);for(let D=0;D<T.length;D++)f(T[D],_(.52+.148*D),i+.91*D)}for(let S=0;S<8;S++){let w=S*2.48+(y===Sc?.9:1.8),i=de(An-.397+.112*S,.548,.969+.019*ke(w)),E=i.clone().add(de(.026*Ue(w),.097+.025*ke(w*23),.051)),T=da(i,i.clone().add(de(0,.059,.01)),E.clone().add(de(.021,0,-.03)),E);l(T,.0029,.0023,4,w);for(let M=0;M<5;M++){let k=w+M*2.379;m(T(.641+.089*M),1.57+2.49*Ue(k),.096+.022*ke(k),.032,.017+.013*Ue(k*3),k,!0)}}s.push(e.mark());let g=y===Sc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[S,w,i,E]of g){let T=de(An+S,.548,.951),M=de(T.x+.332*i,.623,1.094),k=da(T,T.clone().add(de(.014,.151,.061)),M.clone().add(de(-.005,.046,0)),M),_=de(T.x+i,w,1.104+.021*Ue(E)),D=da(M,M.clone().add(de(.017,.48*(w-.623),.021)),_.clone().add(de(.035*ke(E),.031,.013)),_);l(k,.003,.0026,6,E),l(D,.0026,.0013,6,E);for(let H=0;H<3;H++){let A=E+2.4*H;m(k(.31+.189*H),1.57+ke(A),.094+.019*ke(A),.033,.006+.026*Ue(A),A)}let B=Math.ceil((.66-w)*29);for(let H=0;H<=B;H++){let A=H/B,R=D(A),L=E+3.71*H,C=(.054+.014*Ue(L))*(1-.32*A),P=H===B?.21*ke(L):(H%2?1:-1)*(.794+.35*ke(L)),V=-.143+.63*Ue(L*3);e.grid(5,4,(X,Y)=>{let oe=2*X-1,Q=oe*.413*C*ke(lo*(.005+.99*Y))**.66*(1.36-.767*Y),J=C*Y-.29*Bi(Q),se=de(R.x+ke(P)*J+Ue(P)*Q,R.y-Ue(P)*J+ke(P)*Q,R.z+.28*C*ke(lo*Y)+.24*Bi(Q)+V*Q+.25*J),ne=H>=B-2?10795347:Ue(L)>.49?7442767:6133577;p(se,a(1654311,ne,.36+.63*Y),.834-.197*oe+.127*ke(L*7),oe,Y,42,L)},[4,3])}}Au(e,p,a)}x(Sc),d=5.838-An,u=.043,x(Y3);let v=e.finish("Kitchen wildflowers"),z=v.geometry,b=new Int8Array(4*z.attributes.position.count);b.set(n,s[1].vertex*4);for(let y=0;y<t.length;y+=5)b.set([Math.round(127*t[y+1]),Math.round(127*Math.min(1,t[y+2])),t[y+3],Math.round(125*ke(t[y+4]*19.3))],t[y]*4);return z.setAttribute("floret",new Z1(b,4,!0)),Z3(v,s,e.mark()),v}function Z3(e,t,n){let o=e.geometry,r=o.attributes.position,s=de(0,0,0),a=new Pe,c=new co;for(let S=0;S<t.length;S++){let w=t[S],i=(t[S+1]??n).vertex;w.box=new at;for(let E=w.vertex;E<i;E++)w.box.expandByPoint(s.fromBufferAttribute(r,E));w.box.expandByScalar(.195),w.wide=w.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let S=e.userData.lod;S.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(S.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:p}=e.userData.lod,l=t[1].near-t[1].far,m=new we(new u.array.constructor(p.count+l),1);m.array.set(u.array.subarray(0,t[1].near)),m.array.set(p.array.subarray(t[1].far),t[1].near);for(let S of[...t,n])S.mixed=S.far?S.far+l:0;let f=de(An,.705,.924),h=de(5.838,.662,.924),x=de(0,0,0),v=!1,z=!1,b=null,y=de(4.666,1.216,-8.097),g=(S,w)=>s.copy(S).applyMatrix4(e.matrixWorld).distanceToSquared(x)>w*w;e.onBeforeRender=(S,w,i)=>{if(o.drawRange.start||o.drawRange.count!==1/0||i.isArrayCamera||o.index!==u&&o.index!==p)return;let E=o.index===u?"near":"far";x.setFromMatrixPosition(i.matrixWorld),E==="near"&&g(f,6)&&g(h,6)&&(E=g(y,6)?"far":"mixed",o.setIndex(E==="far"?p:m),z=!0),a.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(a);let T=0,M=t.length;b||=is(new Pe);let k=!e.userData.seenThrough?.()&&b.from(s.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),_=B=>!c.intersectsBox(B.box)||k&&b.self.hides(B.wide);for(;T<M&&_(t[T]);)T++;for(;M>T+1&&_(t[M-1]);)M--;if(!T&&M===t.length)return;let D=(t[T]??n)[E];o.setDrawRange(D,(t[M]??n)[E]-D),v=!0},e.onAfterRender=()=>{z&&o.setIndex(u),z=!1,v&&o.setDrawRange(0,1/0),v=!1}}function Hu(e){e.uniforms.uGardenBrush=Uo(),e.uniforms.uTimber=or(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Si+nr+`varying vec4 vFloret;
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
    }`)}var{sin:Be,cos:zt,abs:Q3,PI:Er}=Math,cs={x:1.466,y:2.511,z:-8.026,pitch:.36},J3=[.12,.42,.68,.88,.99,1,.86,.4],ev=[.1,.42,.74,.93,.97,.78,.46,.02];function Bu(e,t,n,o,r,s,a,c,d,u=!1){let p=u?J3:ev,l=p.length-1;e.grid(l,4,(m,f,h,x)=>{let v=2*m-1,z=Math.abs(v),b=u?0:.05*Be(f*23+d)+.04*Be(f*37+v*2),y=p[x]*(1+b*z),g=f*f*f,S=u?f+g*(.05*z-.075*(1-z)**2+.02*Be(v*7+d)):f-.03*z*f,w=u?(.52*v*v*y+f*f)*.64+g*(.1*Be(v*4+d)-.16*z*z)+.06*Be(d*3)*v:(.3*z*y+f*f)*.64+.1*z*Be(f*15+d+v*2)*y,i=n.clone().addScaledVector(o,S).addScaledVector(r,v*y).addScaledVector(s,w);t(e.point(i,Ci(a,c,f),(u?.98+.05*v:1.04-.09*v-.05*z)*(.78+.3*f)),v,f,u?85:42,d)},[4,u?5:4])}var tv=new Ie,ov=new Ie,Ci=(e,t,n)=>tv.set(e).lerp(ov.set(t),Math.min(1,n*1.55)),Du=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function nv(e,t,n,o,r,s,a,c,d,u){e.grid(Du.length-1,2,(p,l,m,f)=>{let[h,x]=Du[f],v=2*p-1,z=m===1?Math.max(0,h):h,b=.2*Be(Er*Math.max(0,h))-.17*h*h,y=n.clone().addScaledVector(r,a*z).addScaledVector(o,a*x*v).addScaledVector(s,a*(b-.24*x*Math.abs(v)));t(e.point(y,Ci(c,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,h)),(m===1?1.26:.88+.14*v)*(.86+.12*zt(u*5))),v,Math.max(0,h),42,u)},[2,3])}function rv(e,t,n,o,r,s,a,c=5){let d=o.clone().normalize(),u=de(0,1,0).cross(d).normalize(),p=d.clone().cross(u);for(let m=0;m<c;m++){let f=et*m/c+a,h=r*(c===5?.54:.31),x=u.clone().multiplyScalar(zt(f)).addScaledVector(p,Be(f)).multiplyScalar(r*(1+.13*Be(m*13+a))),v=p.clone().multiplyScalar(zt(f)*h).addScaledVector(u,-Be(f)*h);Bu(e,t,n,x,v,d.clone().multiplyScalar(r*(.39+.26*zt(5*m+a))),...s,a+m*2.4,!0)}let l=(m,f,h)=>n.clone().addScaledVector(d,r*f).addScaledVector(u,r*h*zt(m)).addScaledVector(p,r*h*Be(m));e.grid(3,8,(m,f)=>{let h=m*et;t(e.point(l(h,.02+.17*Be(Er*.5*f),.19*zt(Er*.5*f)),Ci(10115614,15905340,f),.78+.36*f+.1*Be(h)),2*m-1,f,127,a)},[2,3]);for(let m=0;m<11;m++){let f=m*et/11+a,h=.17+.05*Be(m*7),x=.27+.04*zt(m*5+a),v=e.point(l(f,h-.03,x-.045),14257954,.9),z=e.point(l(f-.13,h+.02,x),16764764,1),b=e.point(l(f+.13,h+.02,x),15773754,1),y=e.point(l(f,h+.05,x+.045),16770442,1.1);e.face(v,z,b,y,!1)}}function Cu(){let e=rs({lod:!0}),t=[],n=(a,c,d,u,p)=>t.push(a,c,d,u,p),o=[14268539,16773589],r=[12546915,15314325],s=1.09;e.grid(3,24,(a,c)=>{n(e.point(de(3.71+1.91*a,s+.007*Be(Er*c)+.0035*Be(41*a+4*c)+.003*zt(29*c+23*a),-8.178+.332*c),Ci(4140828,5915949,c),.62+.17*Be(31*a+6*c)),2*a-1,c,-85,0)},[3,3]);for(let[a,c,d,u,p]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let l=de(a,1.137,-8.051+.034*Be(u)),m=de(a,s-.004,l.z);for(let f=0;f<18;f++){let h=u+f*2.4,x=.095+.07*(.5+.5*Be(f*4+u)),v=de(x*Be(h)+d*.5,c*(.48+.48*zt(f*3.7))+.055,x*zt(h)-.042),z=l.clone().addScaledVector(v,.31);e.tube(m,z,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*Be(f*2.3+u));Bu(e,n,z,v,de(b*zt(h),.012*Be(f),-b*Be(h)),de(.002,-.105,-.029),f%3?4807993:4875079,f%3?9281112:9218677,h)}for(let f of p){let h=l.clone().add(de(d*.36+.055*zt(f),.141,-.06+.033*Be(f))),x=h.clone().add(de(.073*Be(f)+d,c+.053*zt(4*f),-.084+.063*zt(f)));e.tube(m,h,.004,.003,7963731,5,!1),e.tube(h,x,.003,.002,9543773,5,!1),pf(e,h,f,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;rv(e,n,x,de(.72*Be(f),.61+.44*Be(3*f),-.87),.037+.011*zt(7*f),v?r:o,f,v?5:8)}}for(let[a,c,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let p=m=>de(a+d*m+.024*Be(m*6+a*4),1.205+.035*Be(Er*Math.min(1,m*5))-c*m,-8.185-.095*Math.min(1,m*5)-.012*Be(m*7+a*9)),l=p(0);e.tube(de(a-.01,s-.004,-8.115),l,.0036,.0034,7039551,4,!1);for(let m=1;m<=u;m++){let f=m/u,h=p(f),x=m*2.4+a*31,v=m%2?1:-1;e.tube(l,h,.0034-.0016*f,.0032-.0018*f,7039551,4,!1);let z=(.066-.026*f)*(1+.16*Be(x)),b=v*(.62+.34*Be(x*1.7))*(1-.45*(m===u)),y=de(zt(b),-Be(b),.16*Be(x*2.3)).normalize(),g=de(.25*v*zt(x),.34+.16*Be(x*3),-1).normalize(),S=g.clone().cross(y).normalize();S.y>0&&S.negate();let w=h.clone().addScaledVector(y,v*(.026-.012*f)).add(de(0,.006,-.012-.006*Be(x)));nv(e,n,w,y,S,g,z,f>.8?6586943:m%2?2902581:4088640,f>.8?11846760:m%2?6061385:9415004,x),l=h}}return Lu(e,t)}var Mc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function Pu(){let e=rs({lod:!0}),t=5260085,n=8743241;function o(a,c,d,u,p,l,m,f=0){let h=[];for(let v of[-1,1])for(let z of[-1,1])for(let b of[-1,1]){let y=z*p*.5,g=b*l*.5;h.push(de(a+v*u*.5,c+y*zt(f)-g*Be(f),d+g*zt(f)+y*Be(f)))}function x(v,z,b,y,g){let S=e.point(h[v],m,g),w=e.point(h[z],m,g);e.face(S,w,e.point(h[b],m,g),e.point(h[y],m,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let c of[-1,1]){let d=a+c*.857,u=2.815+.011*Be(6*d);for(let p=0;p<5;p++){let l=p*13+d,m=d+(p-2)*.099,f=u+.009*zt(l*4),h=1.277+.012*Be(l*7);o(m,f+h*.5,-7.854,.097,h,.061,r[(p+(c===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*Be(7*x+l),z=f+(x%2?1.276:0),b=(x%2?-1:1)*(.062+.057*Be(3*x+l)),y=-7.8856,g=e.point(de(v-.008,z,y),11442037),S=e.point(de(v+.006,z,y),11836280);e.face(g,S,e.point(de(v+.003,z+b,y),9011560))}}for(let p of[.19,1.071]){let l=u+p;o(d,l,-7.901,.5,.079,.039,7633766),o(d,l+.038,-7.926,.5,.009,.009,10921346),o(d-c*.117,l,-7.926,.31,.028,.011,t),e.tube(de(d-c*.267,l-.038,-7.92),de(d-c*.267,l+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(d-c*m,l,-7.935,.01,.01,.005,10059869,0,4)}}let s=cs.x;for(let a of[-1,1]){let c=s+.643*a;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-cs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let c=s+(a-4.5)*.165,d=.011*zt(a*1.35)-.016*Be(a*Er/9);o(c,cs.y+d*.4,cs.z,.163,.044,.598+.016*Be(a*3),[8744275,9599835,9008734][a%3],-cs.pitch)}o(s,2.373,-8.289,1.683,.079,.054,7757896),o(s,2.417,-8.302,1.695,.019,.058,10127725);for(let a of Mc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let c=7,d=.021,u=[];for(let p=0;p<=c;p++){let l=p/c*Er/2,m=.232,f=.594+m*Be(l),h=-7.826-.25*(1-zt(l)),x=de(0,.25*Be(l),m*zt(l)).normalize(),v=.019+.007*Q3(2*p/c-1);u.push([-1,1].map(z=>[-1,1].map(b=>de(a+b*d,f+z*v*x.y,h+z*v*x.z))))}for(let p=0;p<c;p++){let[l,m]=[u[p],u[p+1]],f=6440757,h=.62+.4*p/c,x=(v,z,b,y,g)=>e.face(e.point(v,f,g),e.point(z,f,g),e.point(b,f,g),e.point(y,f,g));x(l[0][0],l[0][1],m[0][0],m[0][1],1.25-h*.5),x(l[1][1],l[1][0],m[1][1],m[1][0],h),x(l[0][1],l[1][1],m[0][1],m[1][1],.88),x(l[1][0],l[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var Pi=1e-4,Ln=48;function Wu(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),s=new Uint32Array(e);return t.forEach(({ids:a},c)=>a.forEach((d,u)=>{r[d]=c,s[d]=u})),t.forEach(({ids:a,at:c},d)=>{let u=a.map(c),p=0,l=0;for(let[w,i]of u)p=Math.max(p,w),l=Math.max(l,i);let m=new Float32Array(Ln).fill(-1),f=new Float32Array(Ln).fill(9),h=new Float32Array(Ln).fill(-9),x=(w,i)=>Math.min(Ln-1,Math.max(0,Math.floor(w/i*Ln))),v=(w,i)=>{let E=x(w,p),T=x(i,l);m[E]=Math.max(m[E],i),f[T]=Math.min(f[T],w),h[T]=Math.max(h[T],w)};for(let[w,i]of u)v(w,i);for(let w=0;w<n.length;w++){let i=n[w],E=n[w%3===2?w-2:w+1];if(i>E||r[i]!==d||r[E]!==d)continue;let[T,M]=u[s[i]],[k,_]=u[s[E]],D=Math.ceil(2*Ln*Math.max(Math.abs(k-T)/p,Math.abs(_-M)/l));for(let B=1;B<D;B++)v(T+(k-T)*B/D,M+(_-M)*B/D)}let z=w=>w.map((i,E)=>{let T=[w[E-1],i,w[E+1]].filter(M=>M!==void 0&&Math.abs(M-i)<.03);return T.reduce((M,k)=>M+k,0)/T.length}),b=z(m),y=z(f),g=z(h),S=(w,i,E)=>{let T=Math.min(Ln-1,Math.max(0,i/E*Ln-.5)),M=Math.floor(T),k=Math.min(Ln-1,M+1);return Math.abs(w[M]-w[k])>.05?w[x(i,E)]:w[M]+(w[k]-w[M])*(T-M)};u.forEach(([w,i],E)=>{let T=Math.max(0,Math.min(S(b,w,p)-i,w-S(y,i,l),S(g,i,l)-w)),M=a[E]*4;o[M]=w/Pi,o[M+1]=i/Pi,o[M+2]=T/Pi,o[M+3]=d+2})}),o}var av=`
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
`;function Fu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Pi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+av+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:zr,cos:ma,PI:qu,min:Tr,max:pa,abs:ha,hypot:Nu,asin:sv,floor:iv}=Math,Ec=qu*2,zc=(e,t,n)=>{let o=Tr(1,pa(0,(n-e)/(t-e)));return o*o*(3-2*o)},$t={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},cv=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Wi=e=>{let t=Tr(21.9999,pa(0,(e+2.75)/.25)),n=iv(t),o=t-n,r=u=>cv[Tr(22,pa(0,u))],[s,a,c,d]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(c-s+o*(2*s-5*a+4*c-d+o*(3*(a-c)+d-s)))},Tc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Hn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},lv=(e,t,n)=>{let o=e-$t.mid[0],r=n-$t.mid[1],s=o*$t.along[0]+r*$t.along[1];return[s,o*$t.across[0]+r*$t.across[1]-$t.off,t-Wi(s)]},Fi=(e,t,n)=>[$t.mid[0]+e*$t.along[0]+(t+$t.off)*$t.across[0],n+Wi(e),$t.mid[1]+e*$t.along[1]+(t+$t.off)*$t.across[1]];function Gu(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),s=[];for(let a=0;a<o;a++){let[c,d,u]=lv(n.getX(a),n.getY(a),n.getZ(a));if(ha(c)>2.6||u<-.2||u>.075||ha(d)>.11)continue;let p=Tc[0];for(let v of Tc)ha(v[0]-c)<ha(p[0]-c)&&(p=v);let l=ha(c-p[0]),m=t(a),f=c>2.262||c<-2.475,h=(!m||f)&&Nu(d,u)<(f?.024:.0175),x=!m&&l<.034&&u>.004;if(h||x){r[a]=1;let v=Tr(1,.0028/pa(1e-4,Nu(d,u))),z=l<(f?.3:.17)?p[0]+Math.sign(c-p[0])*Tr(l,.016):c;n.setXYZ(a,...Fi(z,d*v,u*v))}else{let v=(1-zc(.013,.062,l))*(1-zc(-.08,-.165,u));if(v>0){let z=pa(-Hn.nip,Tr(Hn.nip,d*.16));n.setXYZ(a,...Fi(c,d+(z-d)*v,u))}}!m&&l<(ha(c)>2.45?.07:.3)&&s.push(a)}return n.needsUpdate=!0,{strays:s,gone:r,thin:a=>{let c=a.array,d=[];for(let u=0;u<c.length;u+=3)r[c[u]]&&r[c[u+1]]&&r[c[u+2]]||d.push(c[u],c[u+1],c[u+2]);return new we(new c.constructor(d),1)}}}var Ou=0,Iu=1,fv=2,uv=3;function dv(){let e=ea(),t=Hn.r,n=a=>{let c=a?14:6;Tc.forEach(([p,l,m],f)=>{e.id=f;let h=1+.05*zr(f*5.1),x=ma(l),v=zr(l),z=ma(m),b=zr(m);e.shift=([S,w,i])=>{let E=S*x-i*v,T=S*v+i*x;return Fi(p+E,w*z-T*b,w*b+T*z+Wi(p)-Wi(p+E))};let y=Hn.head*h,g=a?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[Hn.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[Hn.crotch,t]];e.net(g.length-1,c,(S,w,i,E)=>{let[T,M]=g[E],k=S*Ec;e.put([M*ma(k),M*zr(k),T],S,T,Ou)}),a&&e.net(3,c,(S,w,i,E)=>{let T=S*Ec,M=t+[2e-4,.001,.001,2e-4][E];e.put([M*ma(T),M*zr(T),[.0108,.011,.0182,.0184][E]],S,E/3,fv)});for(let S of[-1,1]){let w=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(E,T)=>{let M=Hn.crotch+(Hn.foot*h-Hn.crotch)*E,k=t*(1-.1*E)*(E>.9?Math.sqrt(pa(.1,1-((E-.9)/.108)**2)):1),_=.004+.003*zc(.55,1,E),D=sv(Tr(.94,.003/k)),B=D+(qu-2*D)*T;return[k*ma(B),S*(_+k*zr(B)-.003),M]};e.net(w.length-1,a?10:4,(E,T,M,k)=>e.put(i(w[k],E),.5+S*(.05+.4*E),i(w[k],E)[2],Ou)),e.net(w.length-1,1,(E,T,M,k)=>e.put(i(w[k],E),E,i(w[k],E)[2],Iu)),a&&e.net(1,10,(E,T)=>{let M=i(1,E),k=i(1,.5);e.put(T?[0,(M[1]+k[1])/2,M[2]-8e-4]:M,E,T,Iu)})}}),e.shift=p=>p,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(p,l)=>{let m=$t.end*(2*l-1),f=p*Ec;e.put(Fi(m,$t.r*ma(f),$t.r*zr(f)),p,m,uv)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,s=r.index.array;return{geometry:r,near:new we(s.slice(0,o),1),far:new we(s.slice(o),1)}}var mv=`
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
`;function Vu(e){let{geometry:t,near:n,far:o}=dv(),r=new Et({side:Ye,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let s=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{s.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+mv+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let c=new He(t,r);return c.name="The line and its pegs",c.castShadow=!0,c.receiveShadow=!1,c.userData.keepPainted=!0,c.userData.lod={near:n,far:o,on:"near"},c}var Ni=.5,ir=8;function hv(e,t,n){let[o,r,s]=t,a=Array.from({length:Math.ceil((n-r)/Ni)},()=>[]);for(let l=0;l<e.count;l++){let m=e.getY(l);if(m<=r||m>=n)continue;let f=e.getX(l),h=e.getZ(l);Math.hypot(f-o,h-s)<4&&a[Math.floor((m-r)/Ni)]?.push(f,h)}let c=[],d=o,u=s,p=1;return a.forEach((l,m)=>{for(let f=0;f<4;f++){let h=[];for(let z=0;z<l.length;z+=2)Math.hypot(l[z]-d,l[z+1]-u)<p*1.45+.08&&h.push(l[z],l[z+1]);if(h.length<16)return;let x=z=>{let b=h.filter((y,g)=>g%2===z).sort((y,g)=>y-g);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let z=0;z<h.length;z+=2)v.push(Math.hypot(h[z]-d,h[z+1]-u));p=v.sort((z,b)=>z-b)[v.length>>1]}c.push([d,r+(m+.5)*Ni,u,p])}),c}function Uu(e,t,n){let o=hv(e,t,n);if(o.length<4)return null;let[r,s]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([s[0],s[1]+Ni,s[2],s[3]*.8]);let a=[],c=[];return o.forEach(([d,u,p,l],m)=>{for(let f=0;f<ir;f++){let h=f/ir*Math.PI*2;if(a.push(d+l*Math.cos(h),u,p+l*Math.sin(h)),!m)continue;let x=(m-1)*ir+f,v=(m-1)*ir+(f+1)%ir;c.push(x,x+ir,v,v,x+ir,v+ir)}}),ju("Trunk shade",a,c)}function $u({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:p}of e){let{nx:l,ny:m}=u,f=n.length/3,h=new Set;for(let{id:x,keys:v,blend:z}of p)r.add(x),z>.3&&h.add(v[0]);n.push(...u.rest);for(let x=0;x<m-1;x++)for(let v=0;v<l-1;v++){let z=x*l+v;h.has(z)&&o.push(f+z,f+z+l,f+z+1,f+z+1,f+z+l,f+z+l+1)}}let s=t.length/3,a=[[],[]],c=1/0,d=-1/0;for(let u=0;u<s;u++)c=Math.min(c,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<s;u++){let p=t[u*3];!r.has(u)&&(p-c<.16||d-p<.16)&&a[p-c<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let p=b=>{let y=u.map(g=>t[g*3+b]).sort((g,S)=>g-S);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[l,m]=p(0),[,,f,h]=p(1),[x,v]=p(2),z=n.length/3;for(let b of[f,h])n.push(l,b,x,m,b,x,m,b,v,l,b,v);for(let b=0;b<4;b++){let y=(b+1)%4;o.push(z+b,z+b+4,z+y,z+y,z+b+4,z+y+4)}o.push(z+4,z+7,z+5,z+5,z+7,z+6)}return ju("Laundry shade",n,o)}function ju(e,t,n){let o=new je;o.setAttribute("position",new $e(t,3)),o.setIndex(n);let r=new He(o,new Et({colorWrite:!1,depthWrite:!1,side:Ye}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Ku(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Xu=`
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
`;var ls={tile:{value:null},on:{value:0}},pv=`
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
`,vv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function Zu(e,t){let n=oa(e,pv,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=oa(e,vv,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),ls.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),ls.on.value=1}var Qu=`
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
`;var fs={tile:{value:null},on:{value:0}},xv=`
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
`,gv=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Ju(e,t){let n=oa(e,xv,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=oa(e,gv,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),fs.tile.value=r.paint().texture,o.dispose(),fs.on.value=1}function ed(e,t,n=0){let o=new Int32Array(t*t),r=o.length,s=0,a=0,c=0;for(;c<r;){for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let d=s>>>28,u=c+16<r?c+16:r;for(s<<=4,a-=4;c<u;c++){let p=0,l;for(;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(;(l=Math.clz32(~s))>=a;)for(p+=a,s=a=0;a<24;)s|=(e[n++]|0)<<24-a,a+=8;for(p+=l,s=s<<l<<1,a-=l+1;a<24;)s|=(e[n++]|0)<<24-a,a+=8;let m=d?p<<d|s>>>32-d:p;s<<=d,a-=d;let f=c%t;o[c]=(m&1?-(m+1>>1):m>>1)+(c<t?f?o[c-1]:0:f?o[c-1]+o[c-t]-o[c-t-1]:o[c-t])}}return o}function td(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=ed(o,n.island.N),s=ed(o,n.ground.N,n.island.bytes),a=({N:c,x0:d,z0:u,cw:p,ch:l},m)=>{let f=new Float32Array(r.length);for(let h=0;h<f.length;h++)f[h]=(r[h]+(m?m[h]:0))/n.scale;return{N:c,x0:d,z0:u,cw:p,ch:l,h:f}};return{island:a(n.island),ground:a(n.ground,s),profile:n.profile}}function od(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!yv(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function yv(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var nd=`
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
`;var Dn=.02,va=9.8,rd=new Z(.84,.24,.485).normalize(),wv=`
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
  }`,bv=`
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
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,Sv=`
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
  }`,Mv=`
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
  }`,Ev=`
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
  }`,zv=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Tv=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,kv=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,_v=`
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
  }`;function sd({scene:e,camera:t,rand:n=Math.random}){let o=(O,F)=>O+(F-O)*n(),r=0,s=[0,1,2].map(()=>{let O={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:rd},uSea:{value:Dn},uWet:{value:1}},F=new He(new je,new _t({uniforms:O,vertexShader:wv,fragmentShader:bv,side:Ye,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:O,leap:null}}),a=s[0].mesh,c=!1;function d(O){for(let F of s)F.mesh.geometry=O;c=!0}let u=new cf(1,1,1,48,8,!0),p=Array.from({length:6},()=>{let O={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:rd},uC:{value:new Z}},F=new He(u,new _t({uniforms:O,vertexShader:Sv,fragmentShader:Mv,transparent:!0,depthWrite:!1,side:Ye,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:O,t0:-1e9,life:1}}),l=new bi(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let O={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Z}},F=new He(l,new _t({uniforms:O,vertexShader:kv,fragmentShader:_v,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:O,t0:-1e9,life:1,r:.5}}),f=new Qn(1,1),h={value:1},x=Array.from({length:8},()=>{let O={uAge:{value:0},uOpacity:{value:.2},uDay:h},F=new He(f,new _t({uniforms:O,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Tv,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:O,t0:-1e9,life:1.3,p:new Z,size:.4}}),v=160,z=new je,b=new Float32Array(v*12),y=[];for(let O=0;O<v;O++){b.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],O*12);let F=O*4;y.push(F,F+1,F+2,F,F+2,F+3)}z.setAttribute("position",new we(b,3)),z.setIndex(y),z.userData.dynamic=!0;let g=new we(new Float32Array(v*12),3),S=new we(new Float32Array(v*12),3),w=new we(new Float32Array(v*4).fill(-1e9),1),i=new we(new Float32Array(v*4),1);z.setAttribute("aP0",g),z.setAttribute("aV0",S),z.setAttribute("aT0",w),z.setAttribute("aSize",i);let E={uT:{value:0},uPx:{value:.001},uSea:{value:Dn}},T=new He(z,new _t({uniforms:E,vertexShader:Ev,fragmentShader:zv,transparent:!0,depthWrite:!1,side:Ye,fog:!1}));T.frustumCulled=!1,T.visible=!1,e.add(T);let M=0,k=-1;function _(O,F,j,ee=r){let ae=M;M=(M+1)%v;for(let ie=ae*4;ie<ae*4+4;ie++)g.setXYZ(ie,O.x,O.y,O.z),S.setXYZ(ie,F.x,F.y,F.z),w.setX(ie,ee),i.setX(ie,j);g.needsUpdate=S.needsUpdate=w.needsUpdate=i.needsUpdate=!0,k=Math.max(k,ee+1.7)}let D=null,B=0,H=[-1e9,-1e9,-1e9,-1e9];function A(O){D=O}let R=O=>O.reduce((F,j)=>r-j.t0>j.life?j:r-F.t0>r-j.t0?F:j,O[0]),L=new Z,C=new Z;function P(O,F,j,ee,ae=0){let ie=j?1+.6*ae:.45,xe=j?.8:.4,ge=R(p);ge.t0=r,ge.life=xe,ge.mesh.position.set(O,Dn-.01,F),ge.mesh.visible=!0,ge.u.uR0.value=j?.08:.04,ge.u.uR1.value=j?.15*ie:.08,ge.u.uH.value=j?o(.4,.52)*ie:o(.22,.3),ge.u.uSeed.value=n(),ge.u.uC.value.set(O,Dn,F);let Se=R(m);Se.t0=r,Se.life=j?3.2:2,Se.r=j?.55*ie:.3,Se.mesh.position.set(O,Dn+.004,F),Se.mesh.visible=!0,Se.u.uSeed.value=n(),Se.u.uC.value.set(O,Dn,F);let _e=Math.round(j?o(22,34)*Math.min(ie,1.4):o(8,12)),he=ge.u.uR1.value;for(let Me=0;Me<_e;Me++){let pe=o(0,Math.PI*2),Le=o(55,80)*Math.PI/180,Ae=j?o(1.5,3):o(1.1,2.2);L.set(O+Math.cos(pe)*he*.8,Dn+o(.02,.12),F+Math.sin(pe)*he*.8),C.set(Math.cos(pe)*Math.cos(Le)*Ae+ee.x*.15,Math.sin(Le)*Ae,Math.sin(pe)*Math.cos(Le)*Ae+ee.z*.15),_(L,C,o(.015,.03),r+(j?.06:0)+o(0,.05))}if(j)for(let Me=0;Me<3;Me++){let pe=R(x);pe.t0=r+.05*Me,pe.life=o(1,1.5),pe.size=o(.35,.6)*ie,pe.p.set(O+o(-.15,.15),Dn+o(.1,.25),F+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(D){let Me=B;B=(B+1)%4,D[Me].set(O,F,0,j?1:.6),H[Me]=r}}let V=new xo,X=new xo,Y=new Pe,oe=new Z(0,1,0),Q=new Z(0,0,1),J=new Z,se=new Z,te=new Z;function ne(O,F,j=o(0,Math.PI*2)){let ee=c&&s.find(Rt=>!Rt.leap);if(!ee)return!1;let ae=o(.5,.66),ie=o(.4,.75),xe=.55*ae,ge=ie+xe,Se=Math.sqrt(2*ge/va),_e=2*Se,he=va*Se,Me=o(1.7,2.6),pe=Me/_e,Le=(he-Math.sqrt(he*he-2*va*xe))/va,Ae=n()<.55?o(.6,1):o(0,.3);return ee.leap={t0:r,L:ae,dur:_e,vy:he,vh:pe,dir:new Z(Math.cos(j),0,Math.sin(j)),x0:O,z0:F,depth:xe,tOut:Le,tIn:_e-Le,roll:(n()<.5?-1:1)*(.15+.75*Ae),slap:Ae,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ee.mesh.scale.setScalar(ae),ee.mesh.visible=!0,!0}let K=[];function U(O){if(!c)return!1;let F=r,j=o(0,Math.PI*2),ee=null;for(let ae of O){let ie=ae===ee;ee=ae,ie||(j=o(0,Math.PI*2)),K.push({at:F,x:ae.x+(ie?o(-1.6,1.6):0),z:ae.z+(ie?o(-1.6,1.6):0),a:j+o(-.5,.5)}),F+=ie?o(.25,1.1):o(.4,2.2)}return!0}function I(O,F,j){return j.set(O.x0+O.dir.x*O.vh*F,Dn-O.depth+O.vy*F-.5*va*F*F,O.z0+O.dir.z*O.vh*F)}function N(O,F){let j=O.leap,ee=r-j.t0,ae=O.u;if(ee>j.dur+.25){O.leap=null,O.mesh.visible=!1;return}I(j,ee,O.mesh.position);let ie=Math.max(0,ee-.05);se.set(j.dir.x*j.vh,j.vy-va*ie,j.dir.z*j.vh),Y.lookAt(se,J,oe),V.setFromRotationMatrix(Y);let xe=Math.min(1,Math.max(0,(ee-j.tOut)/Math.max(j.tIn-j.tOut,.01)));V.multiply(X.setFromAxisAngle(Q,j.roll*(xe*xe*(3-2*xe)))),O.mesh.quaternion.copy(V);let ge=ee-j.tOut,Se=ee<j.tOut?1:Math.exp(-Math.max(0,ge)/.12);j.phase+=F*(ee<j.tOut?8:5)*6.2832,ae.uPhase.value=j.phase,ae.uAmp.value=.1*Se+.012,ae.uFlex.value=j.kick*.5*(.15*W(.55,.95,xe)-.1*Math.exp(-Math.max(0,ge)/.1)*(ee>j.tOut?1:0)),ge>0&&ge<.22&&n()<Math.min(1,F*50)&&(O.mesh.localToWorld(te.set(0,0,-.42)),_(te,se.clone().multiplyScalar(.5).add(C.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),j.crossed===0&&ee>=j.tOut&&(j.crossed=1,I(j,j.tOut,L),P(L.x,L.z,!1,se)),j.crossed===1&&ee>=j.tIn&&(j.crossed=2,I(j,j.tIn,L),P(L.x,L.z,!0,se,j.slap))}function W(O,F,j){let ee=Math.min(1,Math.max(0,(j-O)/(F-O)));return ee*ee*(3-2*ee)}function q(O){r+=O;for(let F=K.length-1;F>=0;F--)if(r>=K[F].at){let j=K.splice(F,1)[0];ne(j.x,j.z,j.a)}for(let F of s)F.leap&&N(F,O);for(let F of p){let j=(r-F.t0)/F.life;F.mesh.visible=j>=0&&j<=1,F.mesh.visible&&(F.u.uAge.value=j)}for(let F of m){let j=(r-F.t0)/F.life;F.mesh.visible=j>=0&&j<=1,F.mesh.visible&&(F.u.uAge.value=j,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,j*3),2)))))}for(let F of x){let j=(r-F.t0)/F.life;F.mesh.visible=j>=0&&j<=1,F.mesh.visible&&(F.u.uAge.value=j,F.mesh.position.copy(F.p).y+=.12*j*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*j)))}if(T.visible=r<k,E.uT.value=r,T.visible&&(E.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let F=0;F<4;F++){let j=r-H[F];j>4.5?D[F].w=0:D[F].z=j}}return{fish:a,fishes:s.map(O=>O.mesh),setBody:d,setRipples:A,setDay(O){h.value=O},start:ne,school:U,update:q,splash:P,parts:{crowns:p,foams:m,mists:x,drops:T},get active(){return K.length>0||s.some(O=>O.leap)},get ready(){return c}}}var{sin:xa,cos:us,PI:ga,min:kr,max:_r,hypot:Rv,abs:ld}=Math,kc=2*ga,Av=(e,t,n)=>e+(t-e)*n;var go=6,ya=7,id=[.9,1.02,1.08,1.04,.92,.66],Lv=.088,cd={full:[0,3,1,4,0,2,5,go,go,go,go,go,ya,ya],light:[0,3,1,4,2,go,go,go,ya,ya]},Hv=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Dv=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Bv=(e,t)=>{let n=e.length-1,o=kr(n-1e-6,_r(0,t*n)),r=Math.floor(o),s=o-r,a=c=>e[_r(0,kr(n,c))];return[0,1].map(c=>{let d=a(r-1)[c],u=a(r)[c],p=a(r+1)[c],l=a(r+2)[c];return .5*(2*u+(p-d)*s+(2*d-5*u+4*p-l)*s*s+(3*u-d-3*p+l)*s*s*s)})};function Cv(e,t,n){let o=Bv(t?Dv:Hv,n),r=(c,d)=>_r(0,1-ld(n-c)/d),s=_r(0,kr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=s*(t?.022*us(n*kc*11)+(e===2?0:.1*r(.5,.06)):.016*us(n*kc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function Pv(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,c,d,u,p)=>(a.pos.push(...c),a.nor.push(...d),a.part.push(...u),a.ink.push(...p),a.pos.length/3-1);e.forEach((a,c)=>{let d=c*7%10/10,u=(l,m)=>l.forEach(([f,h,x,v,z],b)=>{let y=l[_r(0,b-1)],g=l[kr(l.length-1,b+1)],S=-(g[1]-y[1])/(ld(g[0]-y[0])+1e-6);for(let w=0;w<m;w++){let i=w/m*kc,E=Rv(1,S),T=o(t,[h*us(i),v+x*xa(i),f],[us(i)/E,xa(i)/E,S/E],[c,0,d,a],z);if(b){let M=T-m,k=T-w+(w+1)%m;t.index.push(M,k-m,T,k-m,k,T)}}}),p=(l,m,f)=>l.forEach((h,x)=>{let v=o(t,[h[0]-m,h[1],h[2]],[0,1,0],[c,0,d,a],f);o(t,[h[0]+m,h[1]+m,h[2]],[0,1,0],[c,0,d,a],f),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let l=Lv*id[a],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],f=m.map(x=>x*.42),h=id[a];u([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([x,v,z,b,y])=>[x*h,v*h,z*h,b*h,y]),8);for(let x of[-1,1]){p([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(z=>z*h)),42e-5*h,[.1,.075,.055]),p([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(z=>z*h)),.0011*h,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])p([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(z=>z.map(b=>b*h)),4e-4*h,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let b=[.34,.72,1],y=v?5e-4:-.0085,g=o(t,[x*.0028*h,.0016,y*h],[0,1,0],[c,x*(1+v),0,a],[0,0,0]),S=b.map(w=>Array.from({length:27},(i,E)=>{let[T,M]=Cv(a,v,E/26).map(_=>_*w),k=.055*xa(kr(1,T)*ga)+(v?0:.01);return o(t,[x*(.0028*h+T*l),.0016+k*l,y*h-M*l],[-x*.16*us(kr(1,T)*ga),1,0],[c,x*(1+v),w,a],[T,M,E/26])}));for(let w=0;w<26;w++){t.index.push(g,S[0][w],S[0][w+1]);for(let i of[0,1])t.index.push(S[i][w],S[i+1][w],S[i][w+1],S[i][w+1],S[i+1][w],S[i+1][w+1])}}}else if(a===go){let l=[.016,.014,.013],m=[.62,.37,.03],f=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,l],[-.0172,.0034,.0032,-.001,l],[-.0135,.0043,.0042,-6e-4,l],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,l],[-.001,.0076,.0074,8e-4,l],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,l],[.011,.0084,.0079,-8e-4,l],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let h of[-1,1]){p([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,l),[-.008,-.004,.001].forEach((x,v)=>p([[h*.0045,-.004,x],[h*.0085,-.0075,x+.001+.002*v],[h*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:l));for(let x of[0,1])r(c,h,x,x?.0125:.0185,x?.0052:.0068,[h*.0052,.0062,x?-.001:-.004],a,.28)}}else{let l=[.1,.3,.06],m=[.02,.2,.52],f=[.012,.022,.03],h=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,l],[-.014,.0062,.0068,8e-4,l],[-.007,.0052,.0056,4e-4,l],[-.003,.0034,.0034,0,f]];for(let v=0;v<=18;v++){let z=v/18;x.push([z*.078,Av(.0032,.0021,z**.6)*(1+.22*_r(0,z-.8)*5),.0024,-.0016*xa(z*ga*.9)-.004*z*z,v%2?m:v%4?[.016,.11,.3]:f])}x.push([.08,3e-4,3e-4,-.004,f]),u(x,8);for(let v of[-1,1]){p([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,f);for(let z of[0,1])r(c,v,z,.064,z?.0185:.015,[v*.003,.0062,z?-.005:-.015],a,z?-.1:.1)}}});function r(a,c,d,u,p,l,m,f){let h=m===go?7:12,x=-1;for(let v=0;v<=h;v++){let z=v/h,b=p*(m===go?xa(ga*(.08+.88*z))**.7:kr(1,.22+3.2*z)**.7*(1-_r(0,(z-.72)/.28)**2.2)**.5*(d?1-.25*z:.78+.22*z)),y=-f*u*z,g=[.38,-.62].map(S=>o(n,[l[0]+c*z*u,l[1]+.04*u*xa(z*ga),l[2]+y-S*b],[0,1,0],[a,c*(1+d),z,m],[z*u,S*b,S>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let s=a=>{let c=new je;for(let[d,u,p]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])c.setAttribute(d,new $e(p,u));return c.setIndex(a.index),c.boundingSphere=new Eo(new Z,1e4),c};return{solid:s(t),clear:s(n)}}var Wv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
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
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Fv=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Nv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${fd}
${Fv}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Ov=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${fd}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ud({scene:e,phone:t=!1}){let n=t?cd.light:cd.full,o=n.length,r=Array.from({length:o},()=>new kt),s=Array.from({length:o},()=>new kt),a={value:0},c={value:1},{solid:d,clear:u}=Pv(n),p={flyAt:{value:r},flyHow:{value:s},flyClock:a,flyAll:c},l=(v,z,b)=>{let y=new He(v,new _t({uniforms:p,vertexShader:Wv(o),fragmentShader:z,side:Ye,fog:!1,...b}));return y.frustumCulled=!1,y.visible=!1,y.matrixAutoUpdate=!1,e.add(y),y},m=l(d,Nv,{}),f=l(u,Ov,{transparent:!0,depthWrite:!1});m.name="insects",f.name="insect_wings",f.renderOrder=3;let h=v=>n.flatMap((z,b)=>(v==="butterfly"?z<6:z===v)?[b]:[]);function x(v,z,b,y,g,S,w,i,E=1){r[v].set(z,b,y,g),s[v].set(S,w,i,E)}return{mesh:m,wings:f,roll:n,of:h,pose:x,at:r,how:s,clock:a,all:c,held:!1,away:v=>{s[v].w=0},show(){let v=c.value>0;m.visible=v&&s.some(z=>z.w>0),f.visible=v&&n.some((z,b)=>z>=go&&s[b].w>0)}}}var{sin:To,cos:cr,PI:Rc,min:Iv,max:qv,abs:Ac,hypot:dd,sqrt:hd}=Math,wa=2*Rc,Gv=(e,t,n)=>e+(t-e)*n,Oi=[36,52],mn=.02,Lc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Vv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Uv=(e,t)=>{let n=e-xt.centre[0],o=t-xt.centre[1];return Ac(n*xt.axis[0]+o*xt.axis[1])<5.5&&Ac(o*xt.axis[0]-n*xt.axis[1])<2.4},md=[-.72,-.17];function pd(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of Lc){let s=[];for(let a=0;a<9e3&&s.length<r.pads;a++){let c=n()*wa,d=r.r*hd(n()),u=r.at[0]+cr(c)*d*1.25,p=r.at[1]+To(c)*d,l=n()*wa,m=n(),f=e(u,p);if(f==null||f<md[0]||f>md[1]||Vv.some(([x,v,z])=>dd(u-x,p-v)<z)||Uv(u,p))continue;let h=.085+.085*m**1.3;s.some(x=>dd(x[0]-u,x[2]-p)<.98*(x[3]+h))||s.push([u,f,p,h,l,m])}o.push(...s)}return{pads:o}}function vd(e,{level:t,time:n},o=!1){let r=pd(e).pads,s=[],a=[],c=[],d=[],u=o?16:22,p=(x,v,z)=>(s.push(...x),a.push(v[0],v[1]),c.push(...z),s.length/3-1);for(let[x,,v,z,b,y]of r){let g=y>.82?.02:.004,S=[0,.5,.86,1],w=s.length/3;S.forEach((i,E)=>{for(let T=0;T<=u;T++){let M=b+.2+(wa-.4)*T/u,k=1+.03*To(M*5+y*30)+.02*To(M*9),_=z*i*(E?k:0),D=E?1:0;p([x+cr(M)*_*D,mn+.007+g*i**4*(1+.5*To(M*3+y*9))+.0025*i*i*To(M*4+y*20),v+To(M)*_*D],[x,v],[y*.9,(M-b)/wa,i])}});for(let i=0;i<S.length-1;i++)for(let E=0;E<u;E++){let T=w+i*(u+1)+E;i&&d.push(T,T+1,T+u+1),d.push(T+1,T+u+2,T+u+1)}}let l=r.filter((x,v)=>v%4===1&&x[5]<.8);l.forEach(([x,,v,z,b,y],g)=>{let S=b+3,w=x+cr(S)*z*1.05,i=v+To(S)*z*1.05,E=.07+.02*(y*7.3%1),T=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([k,_,D,B,H],A)=>{for(let R=0;R<k;R++){let L=b+(R+A*.37)/k*wa,C=E*_,P=Gv(1.35,D,T),V=cr(L),X=To(L),Y=s.length/3;for(let oe=0;oe<=3;oe++)for(let Q=-1;Q<=1;Q++){let J=oe/3,se=B/.024*.3*E*To(Rc*Iv(1,.12+J*.8))**.8*(oe===3?.1:1)*Q,te=C*To(P)*J+C*.22*J*J-C*.16*(1-Ac(Q))*To(Rc*J);p([w+V*(C*cr(P)*J+.006)-X*se,mn+.012+.004*A+te,i+X*(C*cr(P)*J+.006)+V*se],[x,v],[H+y*.9,Q,J])}for(let oe=0;oe<3;oe++)for(let Q=0;Q<2;Q++){let J=Y+oe*3+Q;d.push(J,J+1,J+3,J+1,J+4,J+3)}}}),T===1)for(let k=0;k<14;k++){let _=k*2.4,D=.004+.016*hd(k/14),B=cr(_),H=To(_),A=mn+.03+.014*(1-k/20),R=s.length/3;p([w+B*D*.5-H*.002,mn+.018,i+H*D*.5+B*.002],[x,v],[3,0,0]),p([w+B*D*.5+H*.002,mn+.018,i+H*D*.5-B*.002],[x,v],[3,0,0]),p([w+B*D*1.3,A,i+H*D*1.3],[x,v],[3,0,1]),d.push(R,R+1,R+2)}});let m=new je;m.setAttribute("position",new $e(s,3)),m.setAttribute("floats",new $e(a,2)),m.setAttribute("made",new $e(c,3)),m.setIndex(d),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let f=new Et({side:Ye});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${mn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(mn-.05).toFixed(3)}, floats.y), smoothstep(${Oi[0].toFixed(1)}, ${Oi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",$v)};let h=new He(m,f);return h.name="water_lilies",h.userData.pads=r.length,h.userData.flowers=l.length,m.computeBoundingSphere(),h}var _c={toward:[-.866,-.5],run:1.02};function xd(e,{level:t},n=!1){let o=n?9:14,r=[],s=[],a=[];for(let[p,,l,m,f]of pd(e).pads){let h=qv(.03,mn-e(p,l)),x=h*_c.run;for(let[v,z,b,y,g,S]of[[-.012,-.008,1.02,1.2,0,.34],[_c.toward[0]*x,_c.toward[1]*x,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let w=r.length/3,i=p+v,E=l+z,T=(M,k,_)=>{r.push(i+cr(k)*m*M,mn+.0035,E+To(k)*m*M),s.push(g,_)};T(0,0,S);for(let[M,k]of[[b*.82,S],[b*y,0]])for(let _=0;_<o;_++)T(M,f+_/o*wa,k);for(let M=0;M<o;M++){let k=w+1+M,_=w+1+(M+1)%o;a.push(w,_,k,k,_,k+o,_,_+o,k+o)}}}let c=new je;c.setAttribute("position",new $e(r,3)),c.setAttribute("shade",new $e(s,2)),c.setIndex(a),c.computeBoundingSphere();let d=new _t({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ye,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${mn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Oi[0]*.7).toFixed(1)}, ${Oi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new He(c,d);return u.name="lily_shade",u.renderOrder=2,u}var $v=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ds=.02,Hc=new Z(14,0,0),ba={c:new Z(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function gd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Sa=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function jv(e,t={},{side:n=Ye,blending:o=I1}={}){return new _t({uniforms:{uColor:{value:new Ie},uColor2:{value:new Ie},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function yd({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:s=null,seed:a=Math.random()*1e9|0}){let c=gd(a),d=($,G)=>$+(G-$)*c(),u=0,p=new Z,l=new Z;function m($,G,re=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let ce=Math.atan2(p.x,p.z)+(c()-.5)*re,le=d($,G);return new Z(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let f=ud({scene:e,phone:r}),h=f.of("butterfly").map($=>({id:$,ph:c()*10,pos:new Z,vel:new Z,goal:null,rest:0,h:.85,yaw:c()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},z=()=>!1;function b($,G,re){for(let ce=0;ce<30;ce++){let le=$?new Z($.x+d(-re,re),0,$.z+d(-re,re)):new Z(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!($&&Math.hypot(le.x-$.x,le.z-$.z)<G)&&n(le.x,le.z)>.25&&!z(le.x,le.z))return le}return null}let y=!1,g=!1,S=d(15,35);function w($){let G=h[0],re=$?new Z($.x,0,$.z):b(m(5,8,.3),0,1.5);return re?(G.pos.set(re.x,n(re.x,re.z)+G.h,re.z),G.goal=b(re,1,3),g=!0,!0):!1}let i=($,G)=>($[0]-G[0])**2+($[1]-G[1])**2+($[2]-G[2])**2;function E($,G){let re=x.filter(ce=>ce[3]>1&&!h.some(le=>le!==$&&le.perch&&i(le.perch,ce)<.06));return re.length?($.perch=G||re[Math.floor(c()*re.length)],$.sat=0,$.stay=d(9,26),!0):!1}function T($,G,re,ce){let le=$.perch,me=l.set(le[0]-$.pos.x,0,le[2]-$.pos.z),ye=me.length(),Ke=le[1]+.012;if($.sat){$.sat+=G,$.pos.lerp(l.set(le[0],Ke,le[2]),Math.min(1,G*5));let Oe=.16+1.3*Sa(-.1,.75,Math.sin(re*.55)+.35*Math.sin(re*1.9));$.open+=(Oe-$.open)*Math.min(1,G*3.2),($.sat>$.stay||t.position.distanceToSquared($.pos)<.12)&&($.perch=null,$.rest=0,$.goal=b($.pos,2,6)||b()||$.goal,$.vel.set(0,0,.6))}else{let Oe=Math.min(1.1,.25+ye*.9),wt=Math.atan2(me.z,me.x)+Math.min(1,ye)*(.8*Math.sin(re*.9)+.5*Math.sin(re*2.3));$.vel.lerp(l.set(Math.cos(wt)*Oe,0,Math.sin(wt)*Oe),Math.min(1,G*4)),ye<.25?($.pos.x+=(le[0]-$.pos.x)*Math.min(1,G*3.5),$.pos.z+=(le[2]-$.pos.z)*Math.min(1,G*3.5)):$.pos.addScaledVector($.vel,G);let mt=Ke+Math.min(.7,ye*.6)+.06*Math.sin(re*3.1)*Math.min(1,ye);$.pos.y+=(mt-$.pos.y)*Math.min(1,G*3),$.vel.lengthSq()>1e-4&&ye>.12&&($.yaw=Math.atan2(-$.vel.x,-$.vel.z)),$.open=.22+1.02*(.5+.5*Math.sin(re*24)),ye<.02&&Math.abs(Ke-$.pos.y)<.02&&($.sat=.001)}f.pose($.id,$.pos.x,$.pos.y,$.pos.z,$.yaw,.03*Math.sin(re*1.3),$.sat?.22:.1,$.open,ce)}let M=f.of(go).map($=>({id:$,from:null,to:null,t0:0,fly:1,hold:1,ph:c()*9,yaw:0}));function k($){let G=$.to||x[Math.floor(c()*x.length)],re=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(c()*x.length)],me=i(le,G);me>.004&&!M.some(ye=>ye.to===le)&&(!re||me<i(re,G)&&c()<.85)&&(re=le)}$.from=G,$.to=re||G,$.t0=u,$.fly=.7+Math.sqrt(i($.from,$.to))/.85,$.hold=d(1.2,5)}function _(){if(!x.length||o&&!D){M.forEach($=>f.away($.id));return}for(let $ of M){(!$.to||u-$.t0>$.fly+$.hold)&&k($);let G=Math.min(1,(u-$.t0)/$.fly),re=Sa(0,1,G),ce=Math.sin(G*Math.PI),le=u*1.7+$.ph,me=[0,1,2].map(Oe=>$.to[Oe]-$.from[Oe]),ye=G>=1,Ke=ye?.9*Math.sin(le*.8):0;if(G<.85&&me[0]*me[0]+me[2]*me[2]>1e-4){let Oe=Math.atan2(-me[0],-me[2]);$.yaw+=Math.atan2(Math.sin(Oe-$.yaw),Math.cos(Oe-$.yaw))*.12}f.pose($.id,$.from[0]+me[0]*re+.05*ce*Math.sin(le*3.1),$.from[1]+me[1]*re+.012+ce*(.07+.05*Math.sin(le*2.3)),$.from[2]+me[2]*re+.05*ce*Math.cos(le*2.7),$.yaw+Ke,.1*ce*Math.sin(le*3.1),ye?.35+.08*Math.sin(le*4):-.12,ye?0:1)}}let D=!1;function B($){if(y||(y=!0,h.forEach(G=>{let re=b();re&&(G.pos.set(re.x,n(re.x,re.z)+.85,re.z),G.goal=b(re,2,8))})),o&&!g){h.forEach(G=>f.away(G.id));return}if(!o&&u>=S){let G=h[Math.floor(c()*h.length)],re=b(m(4,9,.5),0,1.5);re&&(G.goal=re),S=u+d(30,70)}h.forEach((G,re)=>{if(!G.goal)return;let ce=u+G.ph,le=!o||G===h[0]||G.stay>1e5?1:0;if(G.perch){T(G,$,ce,le);return}let me=l.set(G.goal.x-G.pos.x,0,G.goal.z-G.pos.z),ye=me.length();if(ye<.6&&(G.rest+=$,G.rest>d(.5,3))){if(x.length&&c()<.3&&E(G))return;G.goal=c()<.75?b(G.pos,2,7)||G.goal:b()||G.goal,G.rest=0}let Ke=Math.atan2(me.z,me.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+re),Oe=(ye<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(G.vel.lerp(new Z(Math.cos(Ke)*Oe,0,Math.sin(Ke)*Oe),Math.min(1,$*3)),z(G.pos.x,G.pos.z)){let Ut=b();Ut&&(G.pos.set(Ut.x,n(Ut.x,Ut.z)+G.h,Ut.z),G.goal=b(Ut,2,8)||Ut)}else z(G.pos.x+G.vel.x*$,G.pos.z+G.vel.z*$)?(G.vel.multiplyScalar(-.6),G.goal=b(G.pos,2,7)||b()||G.goal):G.pos.addScaledVector(G.vel,$);z(G.goal.x,G.goal.z)&&(G.goal=b(G.pos,2,7)||b()||G.goal);let wt=Math.sin(ce*24)*(Math.sin(ce*.7+re)>-.55?1:.12),mt=n(G.pos.x,G.pos.z);!(mt>.1)&&G.goal&&(G.goal=b(G.pos,0,4)||b()),G.pos.y+=(Math.max(mt,.02)+G.h+.3*Math.sin(ce*.8+re)+.08*wt-G.pos.y)*Math.min(1,$*4),G.vel.lengthSq()>1e-6&&(G.yaw=Math.atan2(-G.vel.x,-G.vel.z)),G.open=.22+1.02*(.5+.5*wt),f.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.15*Math.sin(ce*1.7),.12,G.open,le)})}let H=f.of(ya).map($=>({id:$,pos:new Z,yaw:0,from:new Z,to:new Z,t0:0,hold:0})),A=null,R=d(8,18);function L(){t.getWorldDirection(p);let $=Lc.filter(({at:[G,re]})=>{let ce=G-t.position.x,le=re-t.position.z,me=Math.hypot(ce,le);return me>2&&me<24&&(ce*p.x+le*p.z)/me>.3});if($.length){let{at:[G,re]}=$[Math.floor(c()*$.length)];return new Z(G,ds,re)}for(let G=0;G<24;G++){let re=m(3,16,1.1),ce=n(re.x,re.z);if(ce>-.25&&ce<.18)return re.y=Math.max(ce,ds),re}return null}function C($){let G=$||L();if(!G)return!1;let re=c()<.6?1:2;return A={t0:u,dur:d(26,48),c:G,n:re},H.forEach((ce,le)=>{ce.from.set(G.x+d(-1,1),G.y+d(.9,1.4),G.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=u,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=re&&f.away(ce.id)}),!0}function P(){if(!A){!o&&u>=R&&!C()&&(R=u+10);return}let $=u-A.t0;if($>A.dur){A=null,H.forEach(G=>f.away(G.id)),R=u+d(14,40);return}H.forEach((G,re)=>{if(re>=A.n)return;let ce=(u-G.t0)/.45;if(ce>=1&&u-G.t0>.45+G.hold){G.from.copy(G.pos);let Ke=A.c;G.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),G.to.y=Math.max(n(G.to.x,G.to.z),ds)+d(.85,1.5),$>A.dur-2&&(G.to.y+=6),G.t0=u,G.hold=d(.5,2.2)}let le=Sa(0,1,Math.min(1,ce));G.pos.lerpVectors(G.from,G.to,le),G.pos.y+=.02*Math.sin(u*7+re);let me=G.to.clone().sub(G.from);if(me.lengthSq()>1e-6){let Ke=Math.atan2(-me.x,-me.z);G.yaw+=Math.atan2(Math.sin(Ke-G.yaw),Math.cos(Ke-G.yaw))*.2}let ye=ce>0&&ce<1?Math.sin(ce*Math.PI):0;f.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.12*Math.sin(u*2.1+re)*(1-ye),-.3*ye,1,Math.max(0,Math.min(1,$/.8,(A.dur-$)/.8)))})}let V=sd({scene:e,camera:t,rand:c}),X=d(4,7),Y=new co,oe=new Pe,Q=new Z(10,ds+.4,0),J=($,G)=>{let re=n($,G);return re===0||re<-.2},se=[0,1,2,3,4,5,6,7].map($=>[7*Math.cos($*Math.PI/4),7*Math.sin($*Math.PI/4)]),te=[10.75,15.08],ne=$=>J($.x,$.z)&&Math.hypot($.x-te[0],$.z-te[1])>20&&se.every(([G,re])=>n($.x+G,$.z+re)<.05),K=$=>[0,1,2,3,4,5,6,7].some(G=>{let re=G*Math.PI/4;return[11,16,21].some(ce=>n($.x+Math.cos(re)*ce,$.z+Math.sin(re)*ce)>.05)});function U(){for(let $=0;$<80;$++){let G=new Z(d(-40,62),ds+.4,d(-38,48)),re=G.distanceTo(t.position);if(Y.containsPoint(G)&&re>8&&re<Q.distanceTo(t.position)+4&&ne(G)&&K(G))return G}for(let $=0;$<24;$++){let G=m(12,40,.8);if(ne(G))return G}return null}function I($){t.updateMatrixWorld(),oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Y.setFromProjectionMatrix(oe);let G=$||U();if(!G)return!1;let re=c()<.35?1:c()<.55?2:3,ce=[G];for(let le=1;le<re;le++)ce.push(c()<.45?ce[le-1]:U()||ce[le-1]);return V.school(ce)}let N=!1;function W($){if(N=$,$)for(let G of[...V.fishes,...Object.values(V.parts).flat().map(re=>re.mesh)])G&&(G.visible=!1)}function q($){N||(V.update($),!V.active&&!o&&u>=X&&(X=u+(I()?d(12,22):2)))}let O=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,F=Array.from({length:5},()=>{let $=jv(O),G=new He(new Qn(.13,.21),$);return G.visible=!1,e.add(G),{l:G,m:$,st:null}}),j=d(4,10);function ee($){let G=F.find(me=>!me.st);if(!G)return;let re=d(0,Math.PI*2),ce=ba.r*Math.sqrt(c()),le=$||new Z(ba.c.x+Math.cos(re)*ce,d(ba.y0,ba.y1),ba.c.z+Math.sin(re)*ce);G.st={t0:u,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new De(d(.15,.45),d(-.15,.15)),landed:-1},G.m.uniforms.uColor.value.set(c()<.6?"#7d9a3c":c()<.5?"#b7a640":"#a7863a"),G.l.visible=!0,G.l.position.copy(le)}function ae(){!o&&u>=j&&(t.position.distanceTo(ba.c)<70&&ee(),j=u+d(6,16)),F.forEach($=>{let G=$.st;if(!G)return;let re=u-G.t0;if(G.landed<0){let ce=G.p0.y-G.fall*re,le=G.p0.x+G.drift.x*re+G.sway*Math.sin(re*6.283/G.per+G.ph),me=G.p0.z+G.drift.y*re+G.sway*.6*Math.cos(re*6.283/G.per+G.ph),ye=n(le,me)+.03;$.l.position.set(le,Math.max(ce,ye),me),$.l.rotation.set(re*G.spin,re*G.spin*.7+G.ph,.9*Math.sin(re*6.283/G.per+G.ph)),ce<=ye&&(G.landed=u,$.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(u-G.landed)/6;$.m.uniforms.uAlpha.value=1-Sa(.5,1,ce),ce>1&&($.st=null,$.l.visible=!1,$.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function xe(){let $=[],G=[],re=[],ce=[],le=[],me=Ne=>new Ie(Ne),ye=me("#f3f4f2"),Ke=me("#a4adb5"),Oe=me("#e9bd3c"),wt=me("#1c1c1c");function mt(Ne,vt,Zt,Ht){return $.push(Ne[0],Ne[1],Ne[2]),G.push(vt.r,vt.g,vt.b),re.push(Zt),ce.push(Ht[0],Ht[1],Ht[2]),$.length/3-1}function to(Ne,vt,Zt,Ht,Dt,Io,Mo=12,fn=10,Kr=0){let di=$.length/3;for(let Xe=0;Xe<=fn;Xe++){let Do=Xe/fn*Math.PI,qo=Math.cos(Do),zn=Math.sin(Do);for(let Xr=0;Xr<=Mo;Xr++){let Ja=Xr/Mo*Math.PI*2,Go=zn*Math.cos(Ja),lc=zn*Math.sin(Ja),N3=typeof Io=="function"?Io(Go,lc,qo):Io,W1=1-Kr*Math.max(0,-qo);mt([Go*Ht*W1,vt+lc*Dt*W1,Ne+qo*Zt],N3,-9,[Go/Ht,lc/Dt,qo/Zt].map((O3,fy,I3)=>O3/Math.hypot(...I3)))}}for(let Xe=0;Xe<fn;Xe++)for(let Do=0;Do<Mo;Do++){let qo=di+Xe*(Mo+1)+Do,zn=qo+Mo+1;le.push(qo,zn,qo+1,qo+1,zn,zn+1)}}to(0,0,.26,.062,.06,(Ne,vt)=>vt>.35&&Math.abs(Ne)<.85?Ke:ye,12,10,.45),to(.265,.04,.06,.042,.045,(Ne,vt,Zt)=>Zt>.2&&vt>.25&&Math.abs(Ne)>.55&&Math.abs(Ne)<.85?wt:ye,8,6),to(.345,.03,.05,.012,.016,Oe,6,5);{let Ne=$.length/3,vt=[0,1,0];mt([0,.012,-.18],ye,-9,vt),mt([-.065,.006,-.33],ye,-9,vt),mt([.065,.006,-.33],ye,-9,vt),mt([0,.006,-.315],ye,-9,vt),le.push(Ne,Ne+1,Ne+3,Ne,Ne+3,Ne+2)}let Ut=ie/2,cn=.36,ui=Ne=>Ne<cn?.06+.04*Ne/cn:.1-.62*(Ne-cn),Qa=Ne=>Ne<cn?-.12+.005*Ne/cn:-.115-.3*(Ne-cn);for(let Ne of[1,-1]){let vt=$.length/3,Zt=14;for(let Ht=0;Ht<=Zt;Ht++){let Dt=.05+(Ut-.05)*Ht/Zt,Io=ui(Dt),Mo=Qa(Dt),fn=Math.max(0,(Dt-(Ut-.16))/.16),Kr=Mo+(Io-Mo)*Math.pow(fn,1.5)*.92;mt([Ne*Dt,.03,Io],ye,Ne*Dt,[0,1,0]),mt([Ne*Dt,.03,Kr],ye,Ne*Dt,[0,1,0])}for(let Ht=0;Ht<Zt;Ht++){let Dt=vt+2*Ht;le.push(Dt,Dt+1,Dt+2,Dt+1,Dt+3,Dt+2)}}for(let Ne=0;Ne<le.length;Ne+=3){let[vt,Zt,Ht]=[le[Ne],le[Ne+1],le[Ne+2]];if(re[vt]===-9)continue;let Dt=$[Zt*3]-$[vt*3],Io=$[Zt*3+2]-$[vt*3+2],Mo=$[Ht*3]-$[vt*3],fn=$[Ht*3+2]-$[vt*3+2];Io*Mo-Dt*fn<0&&(le[Ne+1]=Ht,le[Ne+2]=Zt)}let ln=new je;return ln.setAttribute("position",new $e($,3)),ln.setAttribute("color",new $e(G,3)),ln.setAttribute("span",new $e(re,1)),ln.setAttribute("normal",new $e(ce,3)),ln.setIndex(le),ln.boundingSphere=new Eo(new Z,1),ln}let ge=`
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
    }`,Se=`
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
    }`,_e=xe(),he=5,Me=new _t({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Z(.84,.24,.485).normalize()}},vertexShader:ge,fragmentShader:Se,side:Ye,fog:!1}),pe=new Bo;pe.visible=!1,e.add(pe);let Le=Array.from({length:he},()=>{let $=Me.clone(),G=new He(_e,$);return G.frustumCulled=!1,pe.add(G),{g:G,m:$,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:c()*6.28}}),Ae=null,Rt=d(6,12),ot=new Z,Ct=new Z,an=new Z,sn=new Z,ve=new Z,Ge=new Z,ft=new Pe,yt=new Z(0,1,0),st=new xo,Mt=new Z(0,0,1);function Ot(){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let $=Hc.clone().sub(t.position).setY(0);$.lengthSq()<1&&$.copy(p),$.normalize();let G=new Z(-$.z,0,$.x),re=Hc.clone().addScaledVector($,d(80,110)).addScaledVector(G,d(-5,15)).setY(0),ce=c()<.35,le=Hc.clone().addScaledVector(G,ce?d(2,16):d(24,34)).addScaledVector($,d(-8,8)).setY(0),me=2+Math.floor(c()*(he-2)),ye=re.distanceTo(le),Ke=G.clone().multiplyScalar(.12).addScaledVector($,-1).normalize(),Oe=d(3.4,4.4),wt=d(5,9);Ae={t0:u,n:me,from:re,mid:le,L1:ye,on:Ke,speed:Oe,hold:wt,h0:d(12,16),h1:d(9,13),dur:wt+3+(ye+60)/Oe},Le.forEach((mt,to)=>{mt.g.visible=to<me,mt.r=d(5,10),mt.w=(c()<.75?1:-1)*d(6.5,8.5)/mt.r,mt.ph=d(0,6.28),mt.y=d(-2,2),mt.bout=u+d(0,6),mt.boutLen=d(1.6,3.2),mt.off=[d(-6,6),d(-6,6)]}),pe.visible=!0}function Pt($,G,re){let ce=G-Ae.hold,le=.3*G+(ce<=0?0:ce<6?Ae.speed*ce*ce/12:Ae.speed*(ce-3)),me=le<Ae.L1?Ae.from.clone().lerp(Ae.mid,le/Ae.L1):Ae.mid.clone().addScaledVector(Ae.on,le-Ae.L1),ye=Math.min(1,le/Ae.L1),Ke=Ae.h0+(Ae.h1-Ae.h0)*ye*ye*(3-2*ye),Oe=$.ph+$.w*G;return re.set(me.x+$.off[0]+$.r*Math.cos(Oe),Ke+$.y+.8*Math.sin(G*.4+$.ph),me.z+$.off[1]+$.r*Math.sin(Oe))}function nt(){if(!Ae)if(!o&&u>=Rt)Ot();else return;let $=u-Ae.t0;if($>Ae.dur){Ae=null,pe.visible=!1,Rt=u+d(25,50);return}for(let G=0;G<Ae.n;G++){let re=Le[G];Pt(re,$,re.g.position),Pt(re,$-.1,ot),Pt(re,$+.1,Ct),Ge.subVectors(Ct,ot).multiplyScalar(5),an.copy(Ct).add(ot).addScaledVector(re.g.position,-2).multiplyScalar(100),ft.lookAt(Ge,ve,yt),re.g.quaternion.setFromRotationMatrix(ft),sn.setFromMatrixColumn(ft,0),re.g.quaternion.multiply(st.setFromAxisAngle(Mt,-Math.atan2(an.dot(sn),9.8))),re.g.scale.setScalar(Math.min(1.5,Math.max(1,re.g.position.distanceTo(t.position)/90))),u>re.bout+re.boutLen&&(re.bout=u+d(3,9),re.boutLen=d(1.4,3));let ce=Sa(re.bout,re.bout+.3,u)*(1-Sa(re.bout+re.boutLen-.3,re.bout+re.boutLen,u)),le=(u-re.bout)*2.6*6.283+re.flapPh,me=Math.sin(le);re.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+G)+ce*.48*me,re.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let $ of[f.mesh,f.wings])$.userData.soon=!0;function eo($){V.setRipples($)}let At=null,Lt=!1;function Wt(){let $=t.position,G=(!o||Lt)&&!N&&$.x>6&&$.x<39&&$.y<9&&Math.abs($.z)<18;if(!At&&G){let re=gd(361),ce=[];for(let me=0;me<(r?44:92);me++){let ye=12+17*re(),Ke=15*re()-8,Oe=n(ye,Ke);Oe>.2&&ce.push(ye,Oe+.33,Ke)}if(!ce.length)return;let le=new je;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,At=new sf(le,new _t({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=G,At.material.uniforms.seconds.value=u)}function Ft($){f.held||(f.clock.value=u%512,B($),_(),P(),f.show())}function fe($){o||(u+=$),Wt(),Ft($),q(o?0:$),ae(),nt()}function Ve($,G){$==="seeds"?(Lt=!0,Wt()):$==="butterflies"?w(G&&new Z(...G)):$==="bees"?D=!0:$==="settle"?h.forEach((re,ce)=>{let le=x.filter(me=>me[3]>1)[ce*9+3];le&&(g=!0,re.goal=new Z(...le),re.pos.set(le[0],le[1]+.012,le[2]),re.yaw=ce*2.1,E(re,le),re.sat=.001,re.stay=1e6,re.pos.y=le[1])}):$==="dragonflies"?C(G&&new Z(...G)):$==="fish"?I(G&&new Z(...G)):$==="leaf"?ee(G&&new Z(...G)):$==="flock"&&Ot()}function qe($){u+=$,Wt(),Ft($),q($),ae(),nt()}return{update:fe,show:Ve,step:qe,setRipples:eo,setQuiet:W,setKeepOut($){z=$},setPerches($){x=$},insects:f,get t(){return u},leap:V,parts:{flies:h,darters:H,bees:M,fish:V.fish,leaves:F,flock:pe}}}var wd=`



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
`;function Ii(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function Kv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),s=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),c=Math.min(o.N-2,Math.floor(s)),d=r-a,u=s-c,p=o.h[c*o.N+a],l=o.h[c*o.N+a+1],m=o.h[(c+1)*o.N+a],f=o.h[(c+1)*o.N+a+1];return(p+(l-p)*d)*(1-u)+(m+(f-m)*d)*u}function bd(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[s,a]of Object.entries(n.offsets)){let c=e.getObjectByName(s);if(!c)throw Error("Missing grounded landmark: "+s);let d=new t.Vector3(0,a,0);if(c.parent){let u=c.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}c.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(s=>{if(!s.isMesh)return;let a=s.material.name==="WEB_island_mat",c=s.matrixWorld.clone().invert(),d=s.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(s.matrixWorld),a)r.y=Ii(r.y,n);else{let p=Kv(r.x,r.z,n);r.y+=Ii(p,n)-p}r.applyMatrix4(c),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&s.geometry.computeVertexNormals(),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function Sd(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(c,d,u,p,l,m){t.beginPath(),t.moveTo(c,d),t.lineTo(u,p),t.lineWidth=l,t.strokeStyle=m,t.stroke()}function s(c,d,u,p,l){let m=Math.hypot(u-c,p-d),f=(o()-.5)*l*.79;t.save(),t.translate(c,d),t.rotate(Math.atan2(p-d,u-c));let h=v=>f*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let z=v<0?1.21:.85,b=l*(.84+.26*o()),y=w=>b*Math.pow(Math.sin(Math.PI*Math.pow(w,.86)),.74)*(1.14-.28*w);t.beginPath(),t.moveTo(0,0);for(let w=1;w<=20;w++){let i=w/20;t.lineTo(i*m,h(i)+v*y(i)*(w%2?.95+o()*.05:1))}t.quadraticCurveTo(m*.5,f*2,-1,0);let g=t.createLinearGradient(0,0,m,0),S=(w,i,E)=>"rgb("+x*z*w+","+x*z*i+","+x*z*E+")";g.addColorStop(0,S(1.34,1.96,1.05)),g.addColorStop(.56,S(1.9,2.36,1.09)),g.addColorStop(1,S(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let w=0;w<17;w++){let i=o()*.8,E=v*l*o()*.8;r(i*m,h(i)+E,(i+.25)*m,h(i+.25)+E+v*l*.4,.8+o()*5,w%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let w=1;w<5;w++){let i=w*.15;t.beginPath(),t.moveTo(i*m,h(i)),t.quadraticCurveTo((i+.073)*m,h(i)+v*y(i)*.65,(i+.26)*m,h(i+.26)+v*y(i+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,f*2,m*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let c=0;c<16;c++){t.save(),t.translate(c%4*192,Math.floor(c/4)*192);let d=(o()-.5)*29,u=c%3===0?2:3,p=l=>96+d*Math.sin((186-l)*.018);for(let l=186;l>83;l-=4)r(p(l),l,p(l-4),l-4,2.9,"#826533");for(let l=0;l<u;l++)for(let m of l%2?[1,-1]:[-1,1]){let f=l/(u-1),h=166-66*f-o()*12,x=(1-.24*f)*(.86+.22*o());s(p(h),h,96+m*84*x,h-(18+26*o()+24*f)*x,(17+7*o())*(1-.16*f))}s(p(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new wi(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=dn,a.userData.bled=!0,a}var fo=512,Xv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},Yv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Md=e=>e-fo*Math.round(e/fo);function Zv(e,t){let{ground:n,tones:o,knots:r,cracks:s,worn:a=0,bare:c}=Xv[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=(f,h)=>f+(h-f)*u(),l=(f,h)=>{let x=h;for(let[v,z,b]of r){let y=Md(f-v)/(b*3.4),g=Md(h-z);x+=Math.sign(g||1)*b*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(b*1.7))}return x},m=(f,h,x)=>{for(let v of[-fo,0,fo])for(let z of[-fo,0,fo])if(!(f.every(([b,y])=>b+v<-20||y+z<-20)||f.every(([b])=>b+v>fo+20)||f.every(([,b])=>b+z>fo+20))){e.beginPath(),f.forEach(([b,y],g)=>e.lineTo(b+v,y+z-h(g)/2));for(let b=f.length-1;b>=0;b--)e.lineTo(f[b][0]+v,f[b][1]+z+h(b)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,fo,fo);for(let[f,h,x,v,z,b]of Yv)for(let y=0;y<f;y++){let g=u()*fo,S=u()*fo,w=p(h,x),i=p(v,z),E=(u()-.5)*5,T=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(b*p(.55,1)).toFixed(2)})`,m(Array.from({length:T+1},(M,k)=>{let _=g+(k/T-.5)*w;return[_,l(_,S+E*(k/T-.5))]}),M=>i*Math.sin(Math.PI*(.06+.88*M/T))**.6,1)}for(let f=0;f<a;f++){let h=u()*fo,x=u()*fo,v=p(40,120),z=p(3,14);for(let b=0;b<26;b++){let y=u()+u()-1,g=u()+u()-1,S=p(10,62)*(1-.5*Math.abs(g)),w=p(.5,1.7),i=h+y*v,E=x+g*z;e.fillStyle=`rgba(${c[Math.floor(u()*c.length)]},${p(.35,.8).toFixed(2)})`,m(Array.from({length:6},(T,M)=>[i+(M/5-.5)*S,E+(u()-.5)*.7]),T=>w*Math.sin(Math.PI*(.08+.84*T/5)),1)}}for(let[f,h,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+v*.4,h,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,h,x]of s){let v=0,z=26,b=Array.from({length:z+1},(g,S)=>{let w=f+(S/z-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[w,l(w,h+v+(S/z-.5)*9)]}),y=b.map((g,S)=>Math.max(.35,Math.sin(Math.PI*S/z)*p(.8,2.5)));m(b,g=>y[g],1)}}var Dc={};function Ed(e){if(Dc[e])return Dc[e];let t=document.createElement("canvas");t.width=t.height=fo,Zv(t.getContext("2d"),e);let n=Dc[e]=new wi(t);return n.name="painted "+e,n.wrapS=n.wrapT=$1,n.colorSpace=dn,n}var Bc={full:-.095,phone:-.14},zd=`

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
`;var Cc={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Pc=new Map,ms=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in Cc);function Td(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in Cc))return null;let r=Cc[t],{rows:s,ids:a}=o,c=(d,u)=>s[a.getX(d)*20+r+u];return{count:a.count,getX:d=>c(d,0),getY:d=>c(d,1),getZ:d=>c(d,2)}}function kd(e,t,n){if(Pc.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),s=new Float32Array(1024*r*4);s.set(n);let a=new Jn(s,1024,r,Yr,K1);a.magFilter=a.minFilter=Tn,a.needsUpdate=!0,Pc.set(t,{rows:n,uniforms:{uTreeTab:{value:a},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var Wc=e=>e.userData.treeRows?Pc.get(e.userData.treeTable).uniforms:null;var no=[29.507,1.114,-3.097],_d=6.75,Fc=[.96,.94,.87],Nc=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},Qv=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function Rd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([l,m])=>new Uint8Array(t,4+n+l,m),s={count:o.count,levels:[]};Qv.forEach(([l,m,,f],h)=>{let x=new Uint8Array(o.count*f);e.decodeVertexBuffer(x,o.count,f,r(o.streams[h])),s[l]=new m(x.buffer)});for(let l of o.levels){let m=new Uint8Array(l[2]*2);e.decodeIndexBuffer(m,l[2],2,r(l)),s.levels.push({index:new Uint16Array(m.buffer),error:l[3]})}let[a,c]=o.box,d=s.position,u=new Float32Array(o.count*3),p=new Float32Array(o.count);for(let l=0;l<o.count;l++){for(let m=0;m<3;m++)u[l*3+m]=a[m]+d[l*4+m]/65535*c[m];p[l]=d[l*4+3]/65535}return{...s,position:u,sky:p}}function Ad(e,t,n){let o=new je,r=new Float32Array(t.count*2),s=new Uint8Array(t.count*4);for(let p=0;p<t.count;p++){let[l,m,f]=[t.position[p*3],t.position[p*3+1],t.position[p*3+2]],h=.095*(m-1.1)+.85*Math.max(0,m-5);r[p*2]=.62*(l-h)-.74*(f-.12*Math.max(0,m-5)),r[p*2+1]=.16*m;for(let x=0;x<3;x++)s[p*4+x]=Math.min(255,Math.round(Fc[x]*Nc(m)*(.42+.62*t.sky[p])*255));s[p*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(s,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[a,c,d]=t.levels.map(p=>new we(p.index,1));o.setIndex(n?c:a),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new He(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?c:a,far:d,on:"near"}}),u}var{sin:hs,cos:Vi,min:$i,max:Ui,abs:Gc,hypot:Vc,PI:Ld,exp:Jv,log:uw,floor:qi,round:Bd}=Math,Uc=(e,t=0,n=1)=>$i(n,Ui(t,e)),Ma=(e,t,n)=>e+(t-e)*n,Oc=1/2048,Ic=[8,12],Hd=[.4,.6],e5=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},ps=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],qc=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Bn=e=>{let t=Vc(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function Cd(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),s=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(s,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let a=new Int16Array(r.buffer),c=new Uint16Array(s.buffer),d=[],u=0;for(let p=0;p<o.chains;p++){let l=[];for(let m=0;m<c[p*4];m++,u++)l.push([a[u*4]*Oc+no[0]+1.5,a[u*4+1]*Oc+no[1]+9,a[u*4+2]*Oc+no[2],.001*Jv(a[u*4+3]/4096)]);d.push({P:l,row:c[p*4+1],leafy:c[p*4+2]===1,lobe:c[p*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:d}}var Gi=Bn([.84,.242,.485]);function t5(e,t,n,o){let r=e5(n*7919+17),s=e.P,a=s.length,c=s[a-1],d=Ic[0]+qi(r()*(Ic[1]-Ic[0]+1)),u=Bn([(c[0]-t[0])/t[3]**2,(c[1]-t[1])/t[4]**2,(c[2]-t[2])/t[5]**2]),p=r()*6.28;for(let l=0;l<d;l++){let m=l===d-1,f=m?1:Ma(.3,1,(l+.3+.5*r())/d),h=$i(f*(a-1),a-1.001),x=qi(h),v=s[x],z=s[x+1],b=[0,1,2].map(_=>Ma(v[_],z[_],h-x)),y=Bn([z[0]-v[0],z[1]-v[1],z[2]-v[2]]),g=Bn(ps(y,Gc(y[1])<.9?[0,1,0]:[1,0,0])),S=ps(g,y),w=p+l*2.39996,i=m?.15:Ma(1.15,.7,f),E=Bn([0,1,2].map(_=>y[_]*.9+(g[_]*Vi(w)+S[_]*hs(w))*i+u[_]*.55+(_===1?-.22:0)+(r()-.5)*.25)),T=[0,1,2].map(_=>u[_]*.62+Gi[_]*.3+(_===1?.62:0)+(r()-.5)*.85),M=qc(T,E),k=Bn(T.map((_,D)=>_-E[D]*M));o({at:b,axis:E,normal:k,long:Ma(Hd[0],Hd[1],r())*(m?1.08:1),cell:qi(r()*16),seed:r(),bend:Ma(.1,.42,r()),fold:Ma(.1,.34,r()),out:u})}}var o5=.58,Dd=Bn([Gi[0],Gi[1]+.75,Gi[2]]),n5=(e,t)=>{let n=9;for(let o of t)n=$i(n,Vc((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return Uc((.9-n)/.34)},r5=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(s=>(e[s]-n[s])/o5):[0,0,0];return Uc(qc(o,Dd)*.52+qc(r,Dd)*.86,-1,1)},a5=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],s5=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function i5({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((f,h)=>{f.leafy&&t5(f,t[f.lobe],h,x=>{x.seed<=o&&r.push({...x,row:f.row,lobe:t[f.lobe]})})});let s=new Map;for(let f of r){let h=s.get(f.row)||[0,0,0,0];for(let x=0;x<3;x++)h[x]+=f.at[x];h[3]++,s.set(f.row,h)}for(let f of s.values())for(let h=0;h<3;h++)f[h]/=f[3];let a=r.length,c=new Float32Array(a*45),d=new Int8Array(a*60),u=new Uint16Array(a*30),p=new Uint16Array(a*15),l=new Uint32Array(a*48),m=new Float32Array((n.length+a)*20);return n.forEach((f,h)=>m.set(f,h*20)),r.forEach((f,h)=>{let{at:x,axis:v,normal:z,long:b,cell:y,bend:g,fold:S}=f,w=ps(v,z),i=n.length+h,E=i*20;m.set(n[f.row],E),m.set(x,E+12),m.set(v,E+15),m[E+18]=f.seed,m[E+19]=Ui(-1,r5(x,f.lobe,s.get(f.row))-.95*n5(x,t));let T=b*.46,M=y%4/4,k=qi(y/4)/4;for(let _=0;_<5;_++){let D=_/4,B=g*D,H=Vi(B),A=hs(B),R=T*(1-.12*D);for(let L=0;L<3;L++){let C=h*15+a5[_][L],P=L-1,V=Gc(P)*S;for(let X=0;X<3;X++)c[C*3+X]=x[X]+b*D*(v[X]*H-z[X]*A*.55)+w[X]*P*R*Vi(S)+z[X]*V*R*.8,d[C*4+X]=Bd(Uc((z[X]*H+v[X]*A)*.92-w[X]*P*S,-1,1)*127);u[C*2]=(M+.004+.121*L)*65535,u[C*2+1]=(k+.246-.242*D)*65535,p[C]=i}}for(let _=0;_<48;_++)l[h*48+_]=h*15+s5[_]}),{n:a,position:c,normal:d,uv:u,id:p,index:l,table:m}}function c5({chains:e},t=!1){let n=[],o=[],r=[],s=[],a=[],c=[],d=[],u=[],p=0;for(let l of e){let m=l.P[0][3],f=t?m>.1?9:m>.045?6:m>.016?4:3:m>.1?14:m>.045?9:m>.016?6:3,h=t&&l.leafy?[l.P[0],l.P.at(-1)]:l.P,x=h.length,v=null,z=0;for(let b=0;b<x;b++){let y=h[Ui(0,b-1)],g=h[$i(x-1,b+1)],S=Bn([g[0]-y[0],g[1]-y[1],g[2]-y[2]]);v||(v=Gc(S[1])<.9?[0,1,0]:[1,0,0]);let w=Bn(ps(S,v)),i=ps(w,S);v=i,b&&(z+=Vc(h[b][0]-h[b-1][0],h[b][1]-h[b-1][1],h[b][2]-h[b-1][2]));for(let E=0;E<=f;E++){let T=E/f*2*Ld,M=Vi(T),k=hs(T),_=h[b][3]*(m>.045?1+.07*hs(3*T+z*1.7)+.05*hs(5*T-z*2.3):1);for(let D=0;D<3;D++){let B=w[D]*M+i[D]*k;n.push(h[b][D]+B*_),o.push(Bd(B*127))}o.push(0),r.push(E/f*2*Ld*Ui(.05,m)*.97,z*.16),s.push(l.row),a.push(h[b][3]),c.push(36+M*m,9.6+z*1.05+l.row*1.3,k*m)}if(b)for(let E=0;E<f;E++){let T=p+(b-1)*(f+1)+E,M=T+f+1,k=[T,T+1,M,M,T+1,M+1];d.push(...k),m>.02&&u.push(...k)}}p+=x*(f+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(s),girth:Float32Array.from(a),grain:Float32Array.from(c),near:Uint32Array.from(d),far:Uint32Array.from(u)}}function Pd(e,{keep:t,phone:n}){let o=i5(e,t),r=c5(e,n),s=new je,a=new je,c=(d,u,p,l,m=!1)=>d.setAttribute(u,new we(p,l,m));c(s,"position",r.position,3),c(s,"normal",r.normal,4,!0),c(s,"uv",r.uv,2),c(s,"_tree_id",r.id,1),c(s,"_girth",r.girth,1),c(s,"color",Uint8Array.from({length:r.girth.length*4},(d,u)=>u%4===3?255:Fc[u%4]*255*Nc(r.position[(u>>2)*3+1])),4,!0),c(s,"_grain",r.grain,3),s.setIndex(new we(r.near,1)),c(a,"position",o.position,3),c(a,"normal",o.normal,4,!0),c(a,"uv",o.uv,2,!0),c(a,"_tree_id",o.id,1),a.setIndex(new we(o.index,1));for(let d of[s,a])kd(d,"crown",o.table),d.computeBoundingBox(),d.computeBoundingSphere();return{wood:s,leaf:a,far:new we(r.far,1),box:new at(new Z(...no)).union(s.boundingBox).union(a.boundingBox),sprays:o.n}}var{sin:bt,cos:pn,PI:gs,min:ys,max:Xi,abs:l5,exp:Yi,hypot:f5}=Math,Rr=gs*2,$c=(e,t,n)=>e+(t-e)*n,Ki=(e,t,n)=>{let o=ys(1,Xi(0,(n-e)/(t-e)));return o*o*(3-2*o)},jc=e=>e-Rr*Math.round(e/Rr),Wd=0,Fd=1,ji=2,vs=8,xs=9,Kc=10,Po=$o.log.len/2,u5=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],Ea={x:-.21,long:.22,wide:.56},Co={x:-.43,a:.98,r:.044,out:.036},d5=(e,t)=>Yi(-(((e-Ea.x)/Ea.long)**4)-(t/Ea.wide)**4);function hn(e,t){t=jc(t);let n=Xi(0,e),o=ys(Po-e,Po+e),r=Xi(0,-pn(t)),s=d5(e,t),a=$o.log.r+.01*n+.055*n*n+.026*r*r-.01*Ki(-.35,-.72,e);for(let[d,u,p]of u5)a+=u*Ki(.2,.76,e)**1.35*Yi(-((jc(t-d)/p)**2));a+=.011*pn(t-.8)*(1-2.1*(e/Po)**2),a+=(1-s)*(.0048*bt(3*t+1.3+e*2.1)+.0036*bt(5*t-e*3.4)+.0042*bt(11*t+1.8*bt(e*5.1+t)+e*2.3)*(.55+.45*bt(e*6.3+t*3)))-.0065*s;let c=f5((e-Co.x)*.9,jc(t-Co.a)*$o.log.r)/.1;return a+=.03*Yi(-c*c),a-.009*Ki(.022,0,o)}var m5=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function Nd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(s,a)=>{let c=2*a-1,d=Po*(n?Math.sign(c)*(1-(1-l5(c))**1.25):c),u=gs-s*Rr;e.put(t(d,u,hn(d,u)),d,u,Wd)});for(let s of[-1,1])e.id=s<0?0:1,e.net(n?3:1,n?64:16,(a,c)=>{let d=a*Rr*s-gs,u=hn(s*Po,d)*c;e.put(t(s*(Po+.003*(1-c*c)),d,u),c,d,Fd)});{let s=n?16:6,a=hn(Co.x,Co.a)-.04,c=new Z(...t(Co.x,Co.a,a)),d=new Z(...t(Co.x-.03,Co.a-.1,a+.1)).sub(c).normalize(),u=.04+Co.out;e.id=2,e.turned(c.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Co.r],[u,Co.r-.004]],Wd,s,m=>1+.05*bt(3*m+1)+.03*bt(5*m)),e.id=3;let[p,l]=h5(d);e.net(n?2:1,s,(m,f)=>{let h=m*Rr,x=(Co.r-.004)*f*(1+.05*bt(3*h+1)+.03*bt(5*h)),v=c.clone().addScaledVector(d,u+.002*(1-f)).addScaledVector(p,pn(h)*x).addScaledVector(l,bt(h)*x);e.put(v.toArray(),f,h,Fd+.5)})}n&&m5.forEach(([s,a,c,d,u],p)=>{e.id=p;let l=5,m=20,f=v=>1+.13*bt(3*v+p*2.1)+.09*bt(5*v+p)+.05*bt(8*v+p*1.7),h=(v,z)=>{let b=z*f(v),y=Xi(-Po+.004,ys(Po-.004,s+c*b*pn(v))),g=a+d*b*bt(v),S=u*(1-z**2.4)*(.8+.12*bt(y*61+p)+.12*bt(g*15+y*23))-.004*z**4;return[y,g,S]};e.net(l,m,(v,z)=>{let[b,y,g]=h(-v*Rr,z);e.put(t(b,y,hn(b,y)+g),1-z,oo(p*7.7+v*m),ji)});let x=Math.round(20+200*c);for(let v=0;v<x;v++){let z=(v+.6*oo(v+p*31))/x*Rr,b=.72+.26*oo(v*3.1+p),[y,g,S]=h(z,b),w=hn(y,g)+S,i=.013+.014*oo(v*5.3+p*3),E=.0034+.0022*oo(v*9.1),T=new Z(...t(y,g,w-.002)),M=new Z(...t(y,g,w+.01)).sub(T).normalize(),k=new Z(...t(y+.012*pn(z),g+.05*bt(z),w)).sub(T).normalize(),_=M.clone().cross(k).normalize(),D=T.clone().addScaledVector(k,i*.78).addScaledVector(M,i*.55);D.y-=i*.3;let B=e.count;e.put(T.clone().addScaledVector(_,E).toArray(),.3,oo(v),ji+.5),e.put(T.clone().addScaledVector(_,-E).toArray(),.3,oo(v),ji+.5),e.put(D.toArray(),.95,oo(v),ji+.5),e.index.push(B,B+1,B+2)}})}var h5=e=>{let t=new Z(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Z().crossVectors(e,t)]};function Od(e,t,n){for(let r=0;r<7;r++){let s=-.55+2.7*(r/6)+.2*(oo(r)-.5),a=.13+.08*oo(r*3+1),c=.15+.07*oo(r*5+2),d=[pn(s),bt(s)],u=10,p=m=>{let f=t[0]+d[0]*a*m,h=t[1]+d[1]*a*m;return new Z(f,n(t[0],t[1])-.01+c*(1.62*m-1.02*m*m),h)};e.id=r;let l=new Z(-d[1],0,d[0]);for(let m of[-1,1])for(let f=1;f<=u;f++){let h=.1+.88*f/u,x=p(h),v=p(ys(1,h+.085)).sub(x),z=.056*bt(gs*ys(1,.18+.82*h))**.7+.004,b=e.count,y=x.clone().addScaledVector(l,m*z).addScaledVector(v,.9);y.y-=z*.3;let g=.5+.5*oo(f+r*11);e.put(x.toArray(),h,g*.55,xs),e.put(x.clone().add(v).toArray(),h,g*.7,xs),e.put(y.toArray(),h,g,xs),m<0?e.index.push(b,b+1,b+2):e.index.push(b+1,b,b+2)}}}function Id(e,t,n){t.forEach(([o,r,s,a,c,d],u)=>{for(let p=0;p<d;p++){let l=w=>oo(u*17.3+p*5.9+w),m=o+.05*(l(1)-.5),f=r+.05*(l(2)-.5),h=Math.atan2(a,s)+2.3*(l(3)-.5),x=c*1.3*(.5+.62*l(4)),v=x*(.22+.55*l(5)),z=.0044+.0034*l(6),b=h+1.57+.8*(l(7)-.5),y=n(m,f)-.008,g=e.count,S=(w,i,E,T)=>e.put([m+pn(h)*v*w+pn(b)*z*E*T,y+x*i,f+bt(h)*v*w+bt(b)*z*E*T],i,l(8),Kc);e.id=u+p;for(let[w,i,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let T of[-1,1])S(w,i,E,T);S(1,1-.12*l(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function qd(e,t,n){let o=new Z(-bt(t.rod.az),0,pn(t.rod.az)),r=n?8:4;t.rests.forEach((s,a)=>{let c=new Z(s.f,s.g+s.h,s.r),d=a?[-.055,.035]:[-.02,.03],u=s.h+.1,p=a?1:1.25,l=n?a?9:5:2,m=Array.from({length:l+1},(h,x)=>{let v=x/l,z=1-v,b=bt(gs*v)*u*.03;return[c.x+d[0]*z+b*bt(v*6+a*2),c.y-.01-u*z,c.z+d[1]*z+b*pn(v*5+a)]}),f=h=>1+(n?.16*Yi(-(((h-.46)/.05)**2))+.22*Ki(.86,1,h):0);e.id=10+a,e.cord(m,h=>$c(.0148,.0112,h)*f(h),vs,r);for(let[h,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let z=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,S])=>{let w=c.clone().addScaledVector(o,h*g*v*p);return w.y+=S,w.toArray()});e.id=12+a*2+(h>0?1:0),e.cord(n?z:[z[0],z[2],z[4]],g=>$c(.0104,.0064,g),vs,r);let b=new Z(...z[4]),y=b.clone().sub(new Z(...z[3])).normalize();n&&e.turned(b.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],vs+.5,r)}if(a&&n){let x=new Z(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>$c(.0075,.005,v),vs,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],vs+.5,6)}})}var Gd=`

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
`;var{sin:lr,cos:Xc,tan:p5,max:Qc,min:Yc,abs:Zc,hypot:v5,atan2:x5}=Math,g5=(e,t,n)=>{let o=Yc(1,Qc(0,(n-e)/(t-e)));return o*o*(3-2*o)},ro={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},Vd=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=Qc(n,hn(e+o,t+r)-.1*Zc(o)-.012*Zc(r));return n};function Jc(e,t,n){let o=(n-.5)*2*ro.half+.03*Xc(t*9),r=Zc(o),s=Math.sign(o),a=ro.from+ro.wide*t+.012*lr(n*5.2+t*3)*(1-.4*t),c=Yc(t,1-t)<.004||Yc(n,1-n)<.004?-.0055:0,d=t*6.2832,u=s>0?1.1:3.4,p=g5(.75,1.95,r),l=(.0022+.0165*p)*(.62*lr(d*3.35+u+.7*lr(d*1.3+u))+.38*lr(d*6.2+u*2+1.1*n)),m=.0046*lr(d*1.6+o*2.1)*lr(d*.9-o*1.7+1),f=.0105+.0125*p+l+m+c,h,x;if(r<=ro.turn){let v=Vd(a,o)+f;h=v*lr(o),x=v*Xc(o)}else{let v=Vd(a,s*ro.turn),z=(r-ro.turn)*ro.down;h=s*v*lr(ro.turn)+s*f*(1+.5*p)+s*.05*z*z,x=v*Xc(ro.turn)-z;let b=x5(h,x),y=hn(a,b)+.005+Qc(0,f*.5),g=v5(h,x);g<y&&(h*=y/g,x>0&&(x*=y/g))}return de(h,x+e.axisY+a*p5(e.pitch),a)}var y5=de(.8,.55,.24).normalize(),Ud=e=>{let t=e.dot(y5)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:uo,cos:ko,PI:$d}=Math,el=24,w5=5.5/el;function b5({net:e,log:t}){let n=de(ko(e.up),uo(e.up),0),o=de(0,uo(t.pitch),ko(t.pitch));o.addScaledVector(n,-o.dot(n)).normalize();let r=de(e.butt.f,e.butt.y,e.butt.r),s=c=>r.clone().addScaledVector(n,c),a=e.hoop*.5;return{axis:n,across:o,normal:n.clone().cross(o),on:s,r:a,center:s(e.handle+a)}}var S5=.33;function ws({axis:e,across:t,center:n,r:o},r,s){s=Math.max(0,s);let a=de(e.x,0,e.z).normalize(),c=Math.min(1,s*1.25),d=e.clone().lerp(a,c*c*(3-2*c)),u=o*(1-.1*s)*Math.sqrt(1-.972*s**3.2),p=n.clone().addScaledVector(d,u*ko(r)).addScaledVector(t,u*uo(r));return p.y-=S5*s**.92+.01*uo(3*r+1)*s,p}function jd(e,t){let n=b5(t),{axis:o,across:r,normal:s,on:a,r:c,center:d}=n,{handle:u}=t.net,p=[.31,.56,.83],l=x=>.0065*uo($d*x)*uo(3.1*x+.6),m=x=>{let v=uo(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let z=et*x,b=Math.round(x*10)%10,y=p.reduce((E,T,M)=>E+.0032*Math.exp(-(((v-T)/.03)**2))*(.45+.55*ko(z-M*2.2)),0),g=.0162-.0038*v+y,S=a((u+.02)*v).addScaledVector(r,g*ko(z)+l(v)).addScaledVector(s,g*uo(z)),w=.5*m(b*7.3)+.3*m(b*3.1+Math.floor(v*5+b*.37))+.2*m(b+Math.floor(v*13)*1.7),i=p.reduce((E,T,M)=>E+Math.exp(-(((v-T)/.022)**2))*Math.max(0,ko(z-M*2.2))**3,0);e.point(S,11039807,(.74+.46*w)*(1-.52*Math.min(1,i))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*Ud(r.clone().multiplyScalar(ko(z)).addScaledVector(s,uo(z))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(u-.125).addScaledVector(r,x*.012),a(u+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(u-.108+x*.006),a(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let z=et*v,b=-et*x,y=c+.0125*ko(b),g=d.clone().addScaledVector(o,y*ko(z)).addScaledVector(r,y*uo(z)).addScaledVector(s,.0125*uo(b)),S=.5+.5*uo(b*2+.7),w=m(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*S+.2*w)*Ud(o.clone().multiplyScalar(ko(b)*ko(z)).addScaledVector(r,ko(b)*uo(z)).addScaledVector(s,uo(b))))});let f=12;for(let x of[-1,1])for(let v=0;v<el;v++)e.grid(f,1,(z,b,y,g)=>{let S=et*(v/el+x*w5*b),w=ws(n,S,b),i=ws(n,S+x*.04,Math.min(1,b+.02)).sub(ws(n,S,b-.02)).normalize(),E=de(w.x-d.x,.15,w.z-d.z).normalize(),T=i.clone().cross(E).normalize();w.addScaledVector(T,(z-.5)*.0044).addScaledVector(E,x*.001),g===0&&w.lerp(d.clone().addScaledVector(o,c*ko(S)).addScaledVector(r,c*uo(S)),.8),e.point(w,x>0?13216626:11242071,1-.34*b)},v%2?!1:[1,5]);let h=ws(n,0,1).add(ws(n,$d,1)).multiplyScalar(.5);e.blob(h.x,h.y+.004,h.z,.046,.008,.046,11769184,0,8)}var{sin:yo,cos:Ko}=Math,bs=-.23,Kd=11102266,Ar=13933150,M5=6109732,Cn=14265176,E5=7027234;function Xd(e,t,n,o){let r=t.yaw+.27,s=t.f+.012,a=t.r-.095,c=n(s,a),d=(h,x,v)=>{let z=h*Ko(r)-v*yo(r),b=h*yo(r)+v*Ko(r);return de(s+z,c+x+z*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),a+b)},u=(h,x)=>{let v=e.mark().vertex;x();for(let z=v;z<e.mark().vertex;z++)o[z]=[-1,h]},p=0;function l(h,x,v,z,b,y,g,{tilt:S=0,coat:w=null,far:i=!0}={}){let E=[],T=[z,b,y],M=T.indexOf(Math.max(z,b,y));w===null&&p++;for(let k of[-.5,.5])for(let _ of[-.5,.5])for(let D of[-.5,.5])E.push(d(h+k*z*Ko(S)-_*b*yo(S),x+_*b*Ko(S)+k*z*yo(S),v+D*y));for(let[k,_,D,B,H]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[k,_,D,B].map(A=>{let R=e.point(E[A],g,H),L=[A&4?.5:-.5,A&2?.5:-.5,A&1?.5:-.5].map((C,P)=>C*T[P]);return o[R]=w===null?[L[M]-20-p*.37%5,L[0]+L[1]+L[2]-L[M]+p*.119]:[-1,w],R}),i)}let m=(h,x)=>[.176-yo(bs)*h+Ko(bs)*x,.216+Ko(bs)*h+yo(bs)*x],f=(h,x,v,z,b,y,g,S)=>l(...m(h,x),v,b,z,y,g,{tilt:bs,...S});l(0,.012,0,.3,.02,.508,M5),l(0,.15,0,.284,.01,.49,8015665);for(let h of[-1,1]){for(let x=0;x<2;x++)l(.151*h,.054+x*.1075,0,.02,.1055,.506,[10247989,Kd][x]);l(0,.1075,.256*h,.29,.213,.02,10641976),l(.151*h,.2195,0,.027,.011,.536,Ar),l(0,.2195,.2565*h,.276,.011,.024,Ar);for(let x of[-1,1])for(let v=0;v<6;v++){let z=.0205+v*.0352;v%2?l(.1555*x,z,.2565*h,.0125,.0335,.0205,8145963,{far:!1}):l(.151*x,z,.261*h,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{l(.147*x,.0195,.2675*h,.034,.037,.003,Cn,{coat:2,far:!1}),l(.1625*x,.0195,.252*h,.003,.037,.034,Cn,{coat:2,far:!1})});l(.1625,.196,.165*h,.003,.036,.052,Cn,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*h-.028),d(.1665,.2205,.165*h+.028),.0062,.0062,Cn,8))}f(.15,0,0,.262,.014,.492,Kd);for(let h of[-1,1]){f(.15,0,.2555*h,.3,.03,.025,Ar);for(let x of[.014,.286])f(x,.0165,.2505*h,.034,.003,.039,Cn,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,Ar),f(.2885,0,0,.023,.03,.488,Ar),u(3,()=>e.grid(12,6,(h,x)=>{let v=-h*et,z=(x-.5)*.172,b=.0105+.03*yo(Math.PI*x)**.55,y=.0062+.003*yo(Math.PI*x)**2,[g,S]=m(.158+1.5*y*Ko(v),b+y*yo(v));e.point(d(g,S,z),E5,.92+.22*yo(v))}));for(let h of[-1,1])f(.158,.01,.086*h,.03,.006,.024,Cn,{coat:2,far:!1});l(-.163,.186,0,.004,.046,.04,Cn,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Cn,8)}),f(.3,-.006,0,.026,.004,.034,Cn,{coat:2,far:!1}),l(-.012,.186,.018,.276,.062,.01,Ar),l(-.02,.18,.136,.01,.05,.226,Ar);for(let[h,x,v,z]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let b=e.mark().vertex;e.grid(9,14,(y,g,S,w)=>{let[i,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][w],T=-y*et;e.point(d(h+i*Ko(T),E,x+i*yo(T)),w===3||w===4||w===5?v:w===9?3810327:z,.94+.1*Ko(T))}),e.tube(d(h+.046,.18,x),d(h+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([h,x],v)=>{let z=v===2?.03:.034,b=v===2?1.12:.92,y=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(S,w,i,E)=>{let[T,M,k]=y[E],_=-S*et;e.point(d(h+b*T*Ko(_),.158+.0238*b+b*T*yo(_),z+b*M+.012),k,.96+.06*yo(_))});for(let S=g;S<e.mark().vertex;S++)o[S]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([h,x,v,z],b)=>{let y=(g,S,w)=>{let[i,E]=m(x+g,-.0112-S);return d(i,E,h+w)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let S=-.9+g*.45,w=e.point(y(.01,.004,0),z,.82);e.point(y(.012-.036*Ko(S),.013+.005*(g%2),.038*yo(S)),z,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),z,.95),e.face(w,w+1,w+2,void 0,!1)}})}var z5=`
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
`,ut={f:-1.21,r:-.865,halfF:.568,halfR:.824},T5={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},k5=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],tl=.235,Lr=.0135;function Zd(e,t,n,o){let r=rs({lod:!0}),{sin:s,cos:a,hypot:c,min:d,max:u,exp:p,PI:l}=Math,m=[],f=(W,q,O,F)=>{let j=r.grid(W,q,O,F);return m.push([j,W,q]),j},h=(W,q)=>t(e.x+W,e.z+q),{hat:x,mug:v,kettle:z,book:b}=T5,y=(W,q,O)=>{let F=d(1,u(0,(O-W)/(q-W)));return F*F*(3-2*F)},g=[n.kit.f+.012,n.kit.r-.095],S=n.kit.yaw+.27,w=(W,q)=>{let O=0;for(let[ie,xe,ge]of[x,v,z,b])O=u(O,1-y(ge,ge+.1,c(W-ie,q-xe)));let F=W-g[0],j=q-g[1],ee=F*a(S)+j*s(S),ae=j*a(S)-F*s(S);return u(O,1-y(0,.09,c(u(0,Math.abs(ee)-.165),u(0,Math.abs(ae)-.27))))},i=(W,q)=>{let O=1-w(W,q),F=d(ut.halfF-Math.abs(W-ut.f),ut.halfR-Math.abs(q-ut.r)),j=.0205+.0022*s(11*W+7*q)+.0016*s(17*q-9*W);for(let[ee,ae,ie,xe,ge,Se]of k5){let _e=ie-ee,he=xe-ae,Me=c(_e,he),pe=((W-ee)*_e+(q-ae)*he)/(Me*Me),Le=((W-ee)*he-(q-ae)*_e)/Me+.018*s(pe*5+ee*9);pe>-.15&&pe<1.15&&(j+=O*ge*p(-Le*Le/(Se*Se*(Le>0?.6:1.5)))*s(l*d(1,u(0,(pe+.15)/1.3)))**.8)}return h(W,q)+j-.0095*(1-y(0,.055,F))};function E(W,q){let O=ut.f+ut.halfF*(2*q-1)+.03*(2*W-1)+.014*s(W*13+q*4),F=ut.r+ut.halfR*(2*W-1)-.03*(2*q-1)+.012*s(17*q+W*3),j=0,ee=(tl-2*ut.halfF*(1-q)-2*ut.halfR*(1-W))/Math.SQRT2;if(ee>0){let ae=d(l,ee/Lr),ie=Lr*s(ae)-u(0,ee-l*Lr),xe=ee-ie;j=Lr*(1-a(ae))+.006*y(l*Lr,.11,ee),O-=xe/Math.SQRT2,F-=xe/Math.SQRT2}return de(O,i(O,F)+j,F)}let T=[],M=(W,q)=>{let O=r.mark().vertex;q();for(let F=O;F<r.mark().vertex;F++)T[F]=[-1,W]};r.grid(28,40,(W,q)=>{T[r.point(E(W,q),16048049,.97+.03*s(9*W+q*7))]=[W,q]});for(let W of[0,1])for(let q=0;q<49;q++){let O=(q+.5)/49,F=.026+.007*s(q*17);r.grid(2,1,(j,ee)=>{let ae=E(O+(j-.5)*.0085*(1-.45*ee)+.004*s(q*5)*ee,W+(2*W-1)*F*ee);ae.y-=.007*ee,r.point(ae,q%3?14796439:12878945,1-.23*ee)})}let k=[0,.012],_=[0,.007];for(let W=1;W<30;W++)k.push(.012+.976*W/30);k.push(.988,1);for(let W=1;W<28;W++)_.push(.007+.986*W/28);_.push(.993,1),r.grid(_.length-1,k.length-1,(W,q,O,F)=>{let j=Jc(n.log,k[O],_[F]);T[r.point(j,16777215,1)]=[k[O]-3,_[F]]});for(let W of[0,1])for(let q=0;q<31;q++){let O=Jc(n.log,.012+.976*(q+.5)/31,W),F=W?1:-1;r.grid(1,2,(j,ee)=>{let ae=O.clone(),ie=j*et;ae.x+=F*(.003+.006*ee*s(q*7))+.0062*(1-.25*ee)*a(ie),ae.y+=.004-ee*(.05+.008*s(q*5)),ae.z+=.0072*(1-.25*ee)*s(ie)+.008*s(q*3)*ee,r.point(ae,q%4?15521448:6263440,1.04-.2*ee)})}let[D,B]=x,H=i(D,B),A=(h(D+.18,B)-h(D-.18,B))/.36,R=(h(D,B+.18)-h(D,B-.18))/.36;function L(W,q,O){let F=q*a(W),j=q*1.065*s(W);return de(D+F,H+O+F*A+j*R,B+j)}f(16,40,(W,q,O,F)=>{let j=et*W,ee=.233*q*(1+.029*s(3*j)+.016*a(5*j)),ae=.01+q*q*(.022+.019*s(2*j+.6)+.017*s(j*3));r.point(L(j,ee,ae),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*s(11*j)+.13*q)*(1-.24*y(.8,.52,q)*y(.44,.52,q))),T[r.mark().vertex-1]=[.233*q-9,1.2*W]});let C=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;f(C.length-1,36,(W,q,O,F)=>{let[j,ee]=C[F],ae=-et*W;!O&&F&&(P+=c(j-C[F-1][0],ee-C[F-1][1]));let ie=r.point(L(ae,j*(1+.027*s(3*ae)),ee+.003*a(2*ae)),F===1||F===2?9913399:15251816,.89+.085*s(ae*19)+.08*a(ae*5)+.1*q);F>2&&(T[ie]=[P-8.7,1.2*W])});for(let W of[-1,1])r.grid(7,2,(q,O)=>{let F=2.53+W*O*.42;r.point(L(F,.117+.021*(q-.5)+.062*O,.061-.017*O+.009*s(5*O)),11227201,.9+.17*s(O*4))});let[V,X]=v,Y=i(V,X)-.002,oe=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];M(1,()=>{f(oe.length-1,28,(W,q,O,F)=>{let[j,ee]=oe[F],ae=-et*W;r.point(de(V+j*a(ae),Y+ee,X+j*s(ae)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(ae)+.04*s(ae):F<11?.7:.78+.16*a(ae))}),f(12,8,(W,q)=>{let O=q*3.5-.18,F=-W*et,j=.034+.0075*a(F);r.point(de(V+.0075*1.45*s(F),Y+.058+j*a(O),X+.054+j*s(O)),16771013,.94+.08*a(F))})}),R5(r,b,i,T),jd(r,n),Xd(r,n.kit,i,T),M(1,()=>A5(r,f,z[0],i(z[0],z[1])-.002,z[1]));let Q=r.finish("Tea on the fishing bank"),J=Q.geometry.attributes.normal,se=new Z,te=new Z;for(let[W,q,O]of m)for(let F=0;F<=q;F++){let j=W+F*(O+1),ee=j+O;se.fromBufferAttribute(J,j).add(te.fromBufferAttribute(J,ee)).normalize(),J.setXYZ(j,se.x,se.y,se.z),J.setXYZ(ee,se.x,se.y,se.z)}Q.position.set(e.x,0,e.z),Q.castShadow=!0;let ne=new Float32Array(Q.geometry.attributes.position.count*2).fill(-1);T.forEach((W,q)=>ne.set(W,2*q)),Q.geometry.setAttribute("blanket",new we(ne,2));let K=Q.material;o(K);let U=K.onBeforeCompile,I=K.customProgramCacheKey.bind(K),N=(W,q,O)=>`near_=max(near_,1.-smoothstep(0.,${O.toFixed(3)},length(vBankAt-vec2(${W[0].toFixed(3)},${W[1].toFixed(3)}))-${q.toFixed(3)}));`;return K.onBeforeCompile=(W,q)=>{U.call(K,W,q),W.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),W.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+z5+_5+W.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*ut.halfF).toFixed(3)},${(2*ut.halfR).toFixed(3)}); float crease=${tl.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Lr*1.6*Math.SQRT2).toFixed(4)},${(Lr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(tl-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${N(x,.205,.085)} ${N(v,.05,.05)} ${N(z,.1,.085)}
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
      }`)},K.customProgramCacheKey=()=>I()+"-blanket",Q}var Yd=(2*ro.half-2*ro.turn)*ro.down+2*ro.turn*.262,_5=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${ro.wide.toFixed(2)},${Yd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${Yd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${ro.wide.toFixed(2)}-m.x);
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
`,za=.62;function R5(e,[t,n],o,r){let{sin:s,cos:a}=Math,c=a(za),d=s(za),u=(m,f,h)=>{let x=t+m*c-h*d,v=n+m*d+h*c;return de(x,o(t,n)+f,v)},p=(m,f)=>{let h=Math.abs(m);return[.08*m*(1-.03*h),f+.034*(1-h**1.7)-.004*h]},l=e.mark().vertex;e.grid(1,12,(m,f)=>{let[h,x]=p(2*m-1,.01);e.point(u(h,x,(f-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(f,h)=>{let[x,v]=p(m*(2*f-1),.01-.0032*h);e.point(u(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(f,h)=>{let[x,v]=p(.94*m*(2*f-1),.0068-.0062*h);e.point(u(x,Math.max(8e-4,v-.012*h*(1-(2*f-1)**2)),m*.0985),15917757,1-.22*h)}),e.grid(1,1,(f,h)=>{let x=m*(.36+.3*f),[v,z]=p(x,.0106);e.point(u(v,z,m*(h-.5)*.12),14267754,1)});for(let m=l;m<e.mark().vertex;m++)r[m]=[-1,0];e.grid(5,1,(m,f)=>e.point(u(.01+(m-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function A5(e,t,n,o,r){let{sin:s,cos:a}=Math,c=15785138,d=3693920,u=7619623,p=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,c],[.133,.04,c],[.139,.074,c],[.139,.107,c],[.1345,.142,c],[.124,.172,c],[.108,.191,c],[.099,.1965,c],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,c],[.062,.229,c],[.03,.2345,c],[0,.235,c]];t(p.length-1,32,(l,m,f,h)=>{let[x,v,z]=p[h],b=-l*et;e.point(de(n+x*a(b),o+v,r+x*s(b)),z,.97+.06*a(b)+.03*s(2*b))}),e.tube(de(n,o+.228,r),de(n,o+.256,r),.015,.019,u),e.blob(n,o+.261,r,.035,.015,.035,u),t(12,12,(l,m)=>{let f=l*et,h=.052-.032*m+.006*m**12;e.point(de(n-.091-.144*m+.69*h*s(f),o+.073+.13*m-.021*s(et*m)+.73*h*s(f),r+h*a(f)),m>.95?d:c,.98+.04*s(f))}),e.tube(de(n-.235,o+.203,r),de(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(l,m)=>{let f=Math.PI*m,h=-et*l,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(de(n+a(h)*v,o+.15+(.209+v*s(h))*s(f),r+(.132+v*s(h))*a(f)),x?u:d,.95+.12*s(h))});for(let l of[-1,1])e.tube(de(n,o+.15,r+l*.131),de(n,o+.15,r+l*.143),.0115,.0095,d,8,!1)}var{sin:It,cos:ao,PI:Wo,min:Qi,max:al,abs:ol}=Math,vn=Wo*2,fr=(e,t,n)=>new Z(e,t,n),Ji=(e,t,n)=>e+(t-e)*n,Zi=3,nl=4,L5=5,Qd=6,rl=7,sl={r:.24,rim:.375,lid:.05,stakes:28,rows:29},ur=e=>{let t=e/sl.rim;return Ji(.176,.214,t)+.064*It(Wo*Qi(1,t**.8))**.9-.006};function H5(e){let t=[],n=(d,u)=>{let p=0;for(let l=1.2;l<2.2;l+=.1)p=al(p,hn(d,u*l)*It(l));return u*p};for(let[d,u,p,l]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(d,u),d,u,.5*(oo(d*9)-.5),p,l]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Po+.03,.2,1,u,6]);let{f:o,r,halfF:s,halfR:a}=ut,c=.022;for(let[d,u,p]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[o-s-c,r+d*a,1,.2,p,7]:u===1?[o+d*s,r-a-c,.2,1,p,7]:[o+d*s,r+a+c,.1,-1,p,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*ao(d),e.creel.r+.205*It(d),ao(d),It(d),u,7]);return t}function D5(e,t=()=>e.creel.y){let n=ea(),o=e.log.pitch,r=fr(0,It(o),ao(o)),s=fr(0,ao(o),-It(o)),a=fr(0,e.log.axisY,0),c=(w,i,E)=>{let T=a.clone().addScaledVector(r,w).addScaledVector(s,E*ao(i));return T.x+=E*It(i),[T.x,T.y,T.z]},d=e.creel,u=fr(ao(d.yaw),Math.tan(d.tiltF),It(d.yaw)).normalize(),p=fr(-It(d.yaw),Math.tan(d.tiltR),ao(d.yaw)).normalize(),l=p.clone().cross(u).normalize(),m=u.clone().cross(l).normalize(),f=m.clone().cross(l),h=(w,i,E)=>{let T=fr(d.f,d.y,d.r).addScaledVector(m,i*ao(w)).addScaledVector(l,E).addScaledVector(f,i*It(w));return[T.x,T.y,T.z]},x=Math.atan2(-f.x*.85-f.z*-.3,-m.x*.85-m.z*-.3),v=w=>{Nd(n,c,w),w&&(Od(n,[.265,-.61],t),Id(n,H5(e),t)),qd(n,e,w);let{rim:i,stakes:E,rows:T}=sl;n.id=0,n.net(w?6:3,w?28:12,(k,_)=>{let D=Ji(.004,i,_);n.put(h(-k*vn,ur(D)-.0085,D),k,_,w?L5:Zi+.5)});let M=k=>i+.01+sl.lid*(1-(k/.222)**2);if(!w)n.net(3,12,(k,_)=>{let D=.226*(1-_);n.put(h(-k*vn,D,M(D)),k,_,Zi+.5)});else{let k=(i-.016)/T,_=2,D=2,B=(R,L,C,P,V,X)=>{n.id=R,n.net(_,P,(Y,oe)=>{let Q=Y*vn,J=ao(Wo*(E*Y+R)),se=(oe-.5)*Wo,[te,ne,K,U]=C,I=X*J;n.put(h(-Q,te(ne)+(K?I+.0052*ao(se):V*It(se)*.5),ne+(K?It(se)*V*.56:0)+(K?0:I+.005*ao(se))),Y*te(ne)*vn,oe,Zi+.49*(.5+.5*J))})};for(let R=0;R<T;R++)B(R,0,[ur,.01+k*(R+.5),1,0],E*D,k,.0042);for(let R=0;R<E;R++){let L=-R/E*vn;n.id=R,n.cord(Array.from({length:6},(C,P)=>{let V=.004+(i-.004)*P/5;return h(L,ur(V),V)}),.004,nl,4)}for(let[R,L,C,P]of[[ur(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let V=0;V<3;V++)n.id=40+V,n.cord(Array.from({length:57},(X,Y)=>{let oe=Y/56*vn,Q=oe*P+V*vn/3;return h(-oe,R+C*.72*ao(Q),L+C*.72*It(Q))}),C*.78,nl,3);for(let R=0;R<12;R++){let L=.216-R*.0172;n.id=60+R,n.net(2,E*D,(C,P)=>{let V=C*vn,X=ao(Wo*(E*C+R)),Y=(P-.5)*Wo,oe=al(.002,L+It(Y)*.0098);n.put(h(V,oe,M(L)+.0034*X*Qi(1,L/.06)+.0046*ao(Y)+(L-oe)*.3),C*L*vn,P,Zi+.49*(.5+.5*X))})}for(let R=0;R<2;R++)n.id=80+R,n.cord(Array.from({length:33},(L,C)=>{let P=C/32,V=.01+.056*It(Wo*P)**.62,X=(P-.5)*.17,Y=P*26+R*Wo,oe=x+Wo/2,Q=.0052*ao(Y),J=M(ol(X))-.008+V+.0052*It(Y);return h(oe+Math.atan2(Q,X),Math.hypot(X,Q),J)}),.0052,nl,5);let H=(R,L,C,P)=>{n.id=P;let V=R.length-1,X=0,Y=R.map(oe=>fr(...oe));n.net(V,5,(oe,Q,J,se)=>{let te=Y[Qi(V,se+1)].clone().sub(Y[al(0,se-1)]).normalize(),ne=fr(d.f,d.y+.2,d.r),K=Y[se].clone().sub(ne);K.addScaledVector(te,-K.dot(te)).normalize();let U=te.clone().cross(K);!J&&se&&(X+=Y[se].distanceTo(Y[se-1]));let[I,N]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][J],W=Y[se].clone().addScaledVector(U,I*L).addScaledVector(K,N);n.put([W.x,W.y,W.z],X,I,C)})},A=[];for(let R=0;R<=26;R++){let L=Ji(-.222,.222,R/26);A.push(h(L<0?x+Wo:x,ol(L),M(ol(L))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let L=i-R;A.push(h(x,ur(Qi(L,i))+(R<.005?.015:.0118)+(R>.11?.003:0),L))}H(A,.0135,Qd,0);{let R=i-.063,L=ur(R)+.015,C=.0205/L,P=[[-C,-.0125],[C,-.0125],[C,.0125],[-C,.0125],[-C,-.0125]];n.id=0,n.cord(P.map(([V,X])=>h(x+V,L,R+X)),.0021,rl,6),n.cord([[-C*.1,.0125],[0,0],[C*.05,-.014]].map(([V,X])=>h(x+V,L+.0022,R+X)),.0014,rl,5)}H(Array.from({length:41},(R,L)=>{let C=L/40,P=x+Ji(-1.62,1.5,C),V=i-.017-.225*It(Wo*C)**.75-.018*C;return h(P,ur(V)+.011+.006*It(Wo*C),V)}),.0125,Qd,1);for(let[R,L]of[[x-1.62,i-.017],[x+1.5,i-.035]])n.id=1,n.cord(Array.from({length:17},(C,P)=>{let V=P/16*vn;return h(R+ao(V)*.0165/.22,ur(L)+.0125,L+It(V)*.0165)}),.0023,rl,6)}};v(!0);let z=n.index.length;v(!1);let b=n.mesh("","",null,"","").geometry,y=b.attributes.made,g=b.attributes.normal;for(let w=0;w<y.count;w++)y.getZ(w)>=xs&&g.setXYZ(w,.46,.8,.39);let S=b.index.array;return{geometry:b,near:new we(S.slice(0,z),1),far:new we(S.slice(z),1)}}var B5=` if (made.z > ${Kc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function Jd(e,t,n,o,r={value:0}){let{geometry:s,near:a,far:c}=D5(t,o),d=new Et({side:Ye,fog:!0});s.setIndex(a),d.name="log-and-creel",n(d);let u=d.onBeforeCompile,p=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(m,f)=>{u.call(d,m,f),m.uniforms.uTuftTime=r,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+B5+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+C5+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>p()+"|log-and-creel";let l=new He(s,d);return l.name="The log and the creel",l.position.set(e.x,0,e.z),l.castShadow=!0,l.receiveShadow=!1,l.userData.lod={near:a,far:c,on:"near"},l}var C5=`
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
`;var P5=e=>.8*Math.min(1,5/Math.max(e,.1)),Ze={x:42.45,z:-12.6},xn={x0:Ze.x-4.5,x1:Ze.x+9.5,z0:Ze.z-12,z1:Ze.z+12},e0=$o.log.len/2,Qt={f:.42,r:.32,w:.28},Ta={f:2.6,r:.15,w:.45},Ss=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,W5=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Ze.x.toFixed(3)}, ${Ze.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-e0).toFixed(3)}), vec2(0.0, ${e0.toFixed(3)})) - ${($o.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Ss(kn.creel)}), dKit = length(q - ${Ss(kn.kit)});
  float dPath = stationSeg(q, vec2(${Qt.f}, 0.0), vec2(${Ta.f}, ${Ta.r})) - ${Ta.w};
  vec2 rug = abs(q - ${Ss(ut)}) - vec2(${ut.halfF}, ${ut.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Qt.f}, ${-Qt.r}), vec2(${Qt.f}, ${Qt.r})) - ${Qt.w},
              min(dRug,min(dCreel - ${($o.creel.w/2+.02).toFixed(3)}, dKit - ${($o.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Hr=(e,t,n,o,r,s)=>{let a=r-n,c=s-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*c)/(a*a+c*c)));return Math.hypot(e-n-a*d,t-o-c*d)};function t0(e,t){let n=e-Ze.x,o=t-Ze.z,r=Hr(n,o,0,-e0,0,e0)-$o.log.r-.04,s=Math.hypot(n-kn.creel.f,o-kn.creel.r),a=Math.hypot(n-kn.kit.f,o-kn.kit.r),c=Math.max(Math.abs(n-ut.f)-ut.halfF,Math.abs(o-ut.r)-ut.halfR),d=Hr(n,o,Qt.f,-Qt.r,Qt.f,Qt.r)-Qt.w;return{things:Math.min(r,s-$o.creel.w/2-.02,c),feet:d,edge:Math.min(r-.75,Hr(n,o,Qt.f,0,Ta.f,Ta.r)-Ta.w,s-.6,a-.8,c-.28,Hr(n,o,-2.55,.32,-.08,.58)-.24)}}function F5(e,t){let n=Hr(e,t,Qt.f,-Qt.r,Qt.f,Qt.r)-Qt.w,o=Hr(e,t,-.21,.55,2.3,-.09)-.18,r=Hr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var N5="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",e2="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",t2="// STATION_ROOT_SCALE";function o2({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(S,w,i)=>new Z(Ze.x+S,w,Ze.z+i),s=[],c=Math.ceil((xn.x1-xn.x0)/.5),d=Math.ceil((xn.z1-xn.z0)/.5),u=Array.from({length:c*d},()=>[]),p=(S,w)=>[Math.floor((S-xn.x0)/.5),Math.floor((w-xn.z0)/.5)];function l(S){let w=S.geometry.attributes.position,i=S.geometry.index;if(!w)return;S.updateWorldMatrix(!0,!1);let E=[new Z,new Z,new Z],T=i?i.count:w.count;for(let M=0;M<T;M+=3){for(let P=0;P<3;P++)E[P].fromBufferAttribute(w,i?i.getX(M+P):M+P).applyMatrix4(S.matrixWorld);let k=Math.min(E[0].x,E[1].x,E[2].x),_=Math.max(E[0].x,E[1].x,E[2].x),D=Math.min(E[0].z,E[1].z,E[2].z),B=Math.max(E[0].z,E[1].z,E[2].z);if(_<xn.x0||k>xn.x1||B<xn.z0||D>xn.z1)continue;let H=s.length;s.push(E.map(P=>[P.x,P.y,P.z]));let[A,R]=p(k,D),[L,C]=p(_,B);for(let P=Math.max(0,A);P<=Math.min(c-1,L);P++)for(let V=Math.max(0,R);V<=Math.min(d-1,C);V++)u[V*c+P].push(H)}}function m(S,w,i=!1){let[E,T]=p(S,w);if(E<0||T<0||E>=c||T>=d)return i?n:null;let M=-1/0,k=1/0,_=n;for(let D of u[T*c+E]){let[B,H,A]=s[D],R=(H[2]-A[2])*(B[0]-A[0])+(A[0]-H[0])*(B[2]-A[2]);if(Math.abs(R)>1e-12){let L=((H[2]-A[2])*(S-A[0])+(A[0]-H[0])*(w-A[2]))/R,C=((A[2]-B[2])*(S-A[0])+(B[0]-A[0])*(w-A[2]))/R,P=1-L-C;L>=-1e-6&&C>=-1e-6&&P>=-1e-6&&(M=Math.max(M,L*B[1]+C*H[1]+P*A[1]))}if(i)for(let L of s[D]){let C=(L[0]-S)**2+(L[2]-w)**2;C<k&&(k=C,_=L[1])}}return M>-1/0?M:i?_:null}let f=(S,w)=>m(S,w,!0),h=(S,w=16777215)=>{let i=new Et({map:S,color:w,side:Ye,fog:!0});return t(i),i},x=(S,w)=>{let i=[],E=[],T=[],M=[],k=new Z,_=new Zr;for(let A of w)A.updateMatrixWorld(!0),A.traverse(R=>{if(!R.isMesh)return;let{position:L,normal:C,color:P}=R.geometry.attributes,V=i.length/3,X=R.material.color;_.getNormalMatrix(R.matrixWorld);for(let Y=0;Y<L.count;Y++)i.push(...k.fromBufferAttribute(L,Y).applyMatrix4(R.matrixWorld)),E.push(...k.fromBufferAttribute(C,Y).applyMatrix3(_).normalize()),T.push(X.r*(P?P.getX(Y):1),X.g*(P?P.getY(Y):1),X.b*(P?P.getZ(Y):1));for(let Y of R.geometry.index.array)M.push(V+Y);R.geometry.dispose()});let D=new je;D.setIndex(M),D.setAttribute("position",new $e(i,3)),D.setAttribute("normal",new $e(E,3)),D.setAttribute("color",new $e(T,3));let B=h(null);B.vertexColors=!0;let H=new He(D,B);return H.name=S,H},v=new Bo;v.name="fishing_station";async function z(){if(!s.length)return console.warn("station: no turf sampled round the seat"),null;let S=Df((R,L)=>f(Ze.x+R,Ze.z+L),n);v.add(g.seat=Jd(Ze,S,t,(R,L)=>f(Ze.x+R,Ze.z+L),o));let w=Pf(g.finish);w.draw((R,L)=>{let C=S.rod.at(R);return L.set(Ze.x+C.f,C.y,Ze.z+C.r)});let i=[[.1,.03],...Bf.map(R=>[R,Cf(R)+.004])].map(([R,L])=>{let C=S.rod.at(R);return r(C.f,C.y-L,C.r)}),E=new af(new je().setFromPoints([...i,...S.line.pts.map(R=>r(R.f,R.y,R.r))]),new rf({color:15920868,transparent:!0,opacity:.8,fog:!0})),T=r(S.line.pts[0].f,S.line.pts[0].y,S.line.pts[0].r),M=new Z;E.onBeforeRender=(R,L,C)=>{E.material.opacity=P5(M.setFromMatrixPosition(C.matrixWorld).distanceTo(T))};let k=new He(Hf(12),new Et({color:16777215})),_=S.line.pts[1];k.scale.setScalar(mc),k.position.copy(r(_.f,_.y-Lf*mc,_.r));let D=w.group.children[0];w.group.remove(D);let B=x("rod_fittings",[w.group,k]);for(let R of[D,B])R.castShadow=!0;D.frustumCulled=!0,v.add(D,B,E),g.resting=[D,B,E];let H=[],A=[];for(let R of s){let L=R.map(C=>F5(C[0]-Ze.x,C[2]-Ze.z));if(!(Math.max(...L)<.01&&!R.some(C=>Math.abs(C[0]-Ze.x)<2.2&&Math.abs(C[2]-Ze.z)<2.1)))for(let C=0;C<3;C++)H.push(R[C][0],R[C][1]+.012,R[C][2]),A.push(L[C])}if(H.length){let R=new je;R.setAttribute("position",new $e(H,3)),R.setAttribute("aWorn",new $e(A,1)),R.computeVertexNormals();let L=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(L);let C=L.onBeforeCompile,P=L.customProgramCacheKey.bind(L);L.onBeforeCompile=(X,Y)=>{C.call(L,X,Y),X.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+X.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),X.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+X.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Ze.x},${Ze.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Ss(ut)}) - vec2(${ut.halfF},${ut.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Ss(kn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},L.customProgramCacheKey=()=>P()+"|worn";let V=new He(R,L);V.renderOrder=1,v.add(V)}return g.picnic=Zd(Ze,f,S,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=S,console.info(`station: seat ${S.seat.y.toFixed(2)} m (${(S.seat.y-f(Ze.x,Ze.z)).toFixed(2)} over the turf), log pitched ${(S.log.pitch*57.3).toFixed(1)} deg, net at ${(S.net.up*57.3).toFixed(0)} deg, rod ${(S.rod.pitch*57.3).toFixed(0)} deg, ${s.length} turf triangles`),S}function b(S,w=()=>null){let i=0,E=(M,k)=>{if(!M||M.userData.station)return;M.userData.station=!0;let _=M.onBeforeCompile,D=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(B,H)=>{_.call(M,B,H);for(let[A,R]of k){if(!B.vertexShader.includes(A)){console.warn("station: meadow anchor missing in",M.name||M.type,A);continue}B.vertexShader=B.vertexShader.replace(A,A+R)}B.vertexShader=W5+B.vertexShader,k[0][0]===t2&&B.fragmentShader?.includes("vEntryRest")&&(B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Ze.x}, ${Ze.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},M.customProgramCacheKey=()=>D()+"|station",M.needsUpdate=!0,i++},T=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return S.traverse(M=>{if(!M.isMesh)return;let k=M.material?.name||"";if(/blade/i.test(k))for(let _ of[M.material,w(M.material)])E(_,[[t2,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[N5," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(k)&&(E(M.material,[[e2,T]]),E(M.customDepthMaterial,[[e2,T]]))}),i}let g={finish:{material:S=>new Et({...S,fog:!0}),light:t},sampleGround:l,build:z,clearMeadow:b,ground:f,turfAt:m,group:v,layout:null,resting:[],SEAT:Ze,footprint:{...Ze,rug:ut,creel:kn.creel}};return g}var n2=`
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
`;var{sin:r2,cos:il,tan:O5,abs:I5,min:o0,max:q5}=Math,St=(e,t,n)=>new Z(e,t,n),ka=.3176,n0=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),a2=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Pn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},dr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Wn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},G5=90,V5=rr;function s2(e=St(1,1,1),t=!1,n=()=>qt.foot){let{piece:o,bolt:r,mesh:s}=na(e,t,G5),a=St(1,0,0),c=St(0,il(ka),-r2(ka));n0.forEach((l,m)=>o(1+m,St(-l.l+.004*m,l.y,l.z),St(l.l-.003*m,l.y,l.z),St(0,0,1),l.w,l.t,{r:.014,rows:26,dark:(f,h,x,v)=>{let z=v>.3?m<2:v<-.3?m>0:!1,b=(h+l.t)/(2*l.t);return(z?1-.72*o0(1,b*1.8):1)*(h>0?.72:1)}})),a2.forEach((l,m)=>o(4+m,St(-l.l,l.y,l.z),St(l.l,l.y,l.z),c,l.w,l.t,{r:.014,rows:m?26:46,dark:(f,h,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let l of[-1,1]){let m=O5(ka),f=h=>St(l*Pn.x,h,Pn.z0-m*1.013*h);o(l>0?7:8,f(Pn.y[0]),f(Pn.y[1]),a,Pn.w,Pn.t,{rows:14,r:.013,dark:(h,x,v,z,b)=>((Pn.y[0]+Pn.y[1])/2+v*il(ka)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(l>0?9:10,St(l*dr.x,dr.y,dr.z[0]),St(l*dr.x,dr.y,dr.z[1]),a,dr.w,dr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([h,x],v)=>{let z=S=>St(l*qt.x,S,h+x*(qt.from-S)),b=()=>{let S=qt.foot;for(let w=0;w<4;w++)S=q5(qt.foot-.6,o0(qt.foot,n(l*qt.x,h+x*(qt.from-S))-.05));return S},y=b(),g=z(qt.top).distanceTo(z(y))/2;o(11+v*2+(l>0?0:1),z(qt.top),z(y),a,qt.w,qt.t,{rows:8,r:.013,dark:(S,w,i)=>.66+.34*o0(1,(i+g)/.1)})}),o(l>0?15:16,St(l*Wn.x,Wn.y,Wn.z[0]),St(l*Wn.x,Wn.y,Wn.z[1]),a,Wn.w,Wn.t,{rows:7,r:.01,caps:[0,0],dark:(h,x,v)=>.7+.3*o0(1,(.2875-I5(v)-.055)/.05)})}let d=0,u=St(0,r2(ka),il(ka));for(let l of[-1,1]){for(let[m,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of f)r(St(l*(.872+.006*V5(d)),n0[m].y+n0[m].t-4e-4,n0[m].z+h),St(0,1,0),d++);a2.forEach((m,f)=>{for(let h of f<2?[-.055,.055]:[0])r(St(l*Pn.x,m.y,m.z).addScaledVector(c,h).addScaledVector(u,m.t-4e-4),u,d++)});for(let m of[-.288])for(let[f,h]of qt.z)r(St(l*(qt.x+qt.w-4e-4),m,f+h*(qt.from-m)),St(l,0,0),d++);for(let m of[-.119,.426])r(St(l*(qt.x+qt.w-4e-4),Wn.y,m),St(l,0,0),d++)}let p=s();return p.computeBoundingSphere(),p.boundingBox=new at(St(-1.081,-.841,-.567),St(1.08,.839,.564)).applyMatrix4(new Pe().makeScale(1/e.x,1/e.y,1/e.z)),p}var i2=ra+`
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
`;function c2(e,t,n,o,r){e.onBeforeCompile=s=>{Object.assign(s.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),s.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+i2+o+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Dr,sin:_a,cos:l2,pow:f2,max:Ms}=Math;function u2(e){let t=0;for(let n=0;n<e.count;n++){if(Dr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),s=ht.x[o<0?0:1],a=ht.z[r<0?0:1];Dr(o-s)>.17||Dr(r-a)>.13||(e.setX(n,s+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function d2(e,t,n){let a=[],c=[],d=[];function u(h,x,v,z,b){let y=h*e*.5,g=x*n*.5,S=Dr(y),w=Dr(g),i=.082,E=Ms(0,S-e*.5+i),T=Ms(0,w-n*.5+i),M=1-i/Ms(i,Math.sqrt(E*E+T*T)),k=Math.exp(-10*(y-.034)*(y-.034)),_=f2(Ms(0,x),6),D=(X,Y)=>Ms(0,1-Dr(y-X)/Y),B=_*(.023*D(-.49,.094)+.012*D(-.254,.042)+.027*D(.49,.061)+.009*D(.394,.092)),H=.0029*_a(17*y+7*g)+.002*_a(4*y-22*g+.7),A=f2(Dr(h),6),R=t*.5-z+H-.007*k-.003*_-B*b,L=.0023*l2(32*y+3*g)+.003*_a(12*y+7*g),C=y-h*(v+E*M)-h*A*(.006+.008*l2(14*g)+.002*_a(19*g+R*74)),P=g-x*(v+T*M)-_*(.006+.01*k+L+B*b*.69);a.push(C,R,P);let V=(.94+.027*_a(16*y+3*x)+.034*_a(3*y-8*g)+k*.106)*(1-.27*B/.024)*(1+.092*b);return c.push(.52*V,.437*V,.32*V),a.length/3-1}for(let h=0;h<=16;h++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*h/16-1,.034,0,0);!x||!h||(x===1&&h===1||x===36&&h===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let p=[];for(let h=0;h<36;h++)p.push(h);for(let h=0;h<16;h++)p.push(h*37+36);for(let h=36;h>0;h--)p.push(592+h);for(let h=16;h>0;h--)p.push(h*37);let l=p;for(let[h,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let z=p.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,h,x,v));for(let b=0;b<z.length;b++){let y=(b+1)%z.length;d.push(l[b],l[y],z[b],l[y],z[y],z[b])}l=z}let m=u(0,0,0,t,0);for(let h=0;h<l.length;h++)d.push(l[h],l[(h+1)%l.length],m);let f=new je;return f.setAttribute("position",new $e(a,3)),f.setAttribute("color",new $e(c,3)),f.setIndex(d),f.computeVertexNormals(),f}function m2(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Uo(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var h2=`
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
}`;var U5=`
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
}`,$5=`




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
}`;function r0(e,t,n,o,r,s=null,a=!1){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(c.uniforms.uTimber=or(),c.vertexShader=`varying vec3 vPlank;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),c.fragmentShader=`uniform mat4 modelMatrix;
`+aa+nr+h2+$5+U5+`varying vec3 vPlank;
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
        }`)),a&&(c.uniforms.uGardenBrush=Uo()),s&&(c.uniforms.uSillFlowerDetail={value:s},c.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!s+"-"+a}var j5=`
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
`;function p2(e,t,n,o){let r=e.onBeforeCompile,s=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||Hu(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=j5+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>s()+"-sill-wind-v369g"}var Ra=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Br=16,Xo={rect:{value:Array.from({length:Br},()=>new kt(0,0,-1,-1))},no:{value:new Float32Array(Br)},span:{value:Array.from({length:4},()=>new De(0,0))},kind:{value:new Float32Array(Br)},n:0},Es=[];function v2(e,t=!1,n=-3.52,o=1.47){if(Xo.n>=Br)return;let r=e.max.x-e.min.x,s=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Xo.n++};s<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),Es.push(a),Es.sort((c,d)=>c.wall-d.wall||c.no-d.no),Es.forEach((c,d)=>{Xo.rect.value[d].fromArray(c.rect),Xo.kind.value[d]=c.kind,Xo.no.value[d]=c.no}),Xo.span.value.forEach((c,d)=>c.set(Es.filter(u=>u.wall<d).length,Es.filter(u=>u.wall<=d).length))}var x2=`uniform vec4 uHwOpen[${Br}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Br}], uHwOpenKind[${Br}];
`,g2=`{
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
}`,y2=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,w2=`{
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
}`,b2=`{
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
}`;var S2=zo.has("house");function M2(e,t,n,o,r,s,a=!1){let c=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:fs.tile,uTrowelOn:fs.on,uChimneySun:n,uChimneyLive:s,uChimneyLit:{value:c(a?[103,106,98]:S2?[152,120,92]:[169,155,128])},uChimneyShade:{value:c(a?[43,47,43]:S2?[54,41,26]:[49,54,45])},uChimneyMedian:{value:c(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Ra+(a?"":Ff)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":b2+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var E2=`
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
`;var a0=4,s0=[128,64],K5=.68,{min:zs,max:cl}=Math;function X5(){let[e,t]=s0,n=e*a0,o=new Uint8Array(n*t*2),r=977,s=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<a0;a++){let c=new Float32Array(e*t),d=new Float32Array(e*t),u=26,p=Array.from({length:u},(l,m)=>{let f=(m+.5)/u-.5;return{order:s(),x:.5+.54*f+.05*(s()-.5),h:(1-1.5*f*f)*(.48+.47*s()),lean:.32*f+.14*(s()-.5),w:.01+.007*s(),g:s()}}).sort((l,m)=>l.order-m.order);for(let l of p)for(let m=0;m<t;m++){let f=(m+.5)/t,h=f/l.h;if(h>=1)break;let x=(l.x+l.lean*h*h)*e,v=l.w*e*(1-h**2.2)*(.7+.3*zs(1,h*4)),z=zs(1,cl(0,(.06+.84*h)*(.72+.5*l.g)*(.35+.65*l.h/.9)));for(let b=cl(0,Math.floor(x-v-1));b<=zs(e-1,Math.ceil(x+v+1));b++){let y=zs(1,cl(0,v+.5-Math.abs(b+.5-x)))*zs(1,.15+5*h),g=m*e+b;c[g]=c[g]*(1-y)+z*y,d[g]+=(1-d[g])*y}}for(let l=0;l<t;l++)for(let m=0;m<e;m++){let f=(l*n+a*e+m)*2;o[f]=Math.round(255*c[l*e+m]),o[f+1]=Math.round(255*d[l*e+m])}}return o}var ll=null;function k2(){if(ll)return ll;let e=new Jn(X5(),s0[0]*a0,s0[1],X1,pi);return e.wrapS=e.wrapT=mi,e.magFilter=un,e.minFilter=hi,e.generateMipmaps=!0,e.needsUpdate=!0,e.name="sward",ll={value:e}}var fl=.37,z2=.145,T2=.56,ul=2,_2=`
uniform sampler2D uSward;
vec2 swardBend(vec2 a){ return .36*abs(fract(a.yx*vec2(.71,.83)+vec2(.2,.7))-.5); }

vec3 sward(vec2 p,vec3 n,vec3 eye,float crest){
  vec2 dx=dFdx(p),dy=dFdy(p); float px=length(abs(dx)+abs(dy)),come=smoothstep(.005,.016,px)*(1.-smoothstep(.24,.62,px));
  if(come<.01)return vec3(1.);
  float far=max(length(eye.xz),.01); vec2 to=eye.xz/far, side=vec2(-to.y,to.x);
  float rate=max(eye.y/far+dot(n.xz,to)/max(n.y,.3),.035), reach=min(${z2.toFixed(3)}/rate,${(fl*ul).toFixed(3)});

  vec2 q=mat2(.891,.454,-.454,.891)*p, tq=mat2(.891,.454,-.454,.891)*to, sq=vec2(-tq.y,tq.x);
  float lod=max(0.,log2(length(vec2(dot(dx,side),dot(dy,side)))*${(s0[0]/T2).toFixed(1)})+.2), lit=0.,left=1.,sway=2.4*crest,over=smoothstep(.10,.32,rate),tone=.28-.24*over;
  for(int k=${ul-1};k>=0;k--){
    vec2 a=q+tq*((float(k)+.5)*${(1/ul).toFixed(4)}*reach),c=floor((a+swardBend(a))*${(1/fl).toFixed(5)});
    vec3 h=fract(sin(dot(c,vec2(12.71,31.17)))*vec3(43758.55,22578.15,19642.35));
    vec2 v=(c+.5+(h.xy-.5)*.80)*${fl.toFixed(3)}; v-=swardBend(v)+q; float up=dot(v,tq)*rate, size=.70+.55*h.z, y=up/(${z2.toFixed(3)}*size), x=(dot(v,sq)+.020*y*y*sway)/(${T2.toFixed(3)}*size);
    if(up<=0.||y>=1.||abs(x)>=.5)continue;
    vec2 s=textureLod(uSward,vec2((floor(h.x*3.99)+.5+(h.y>.5?x:-x)*.97)*${(1/a0).toFixed(4)},y),min(lod,5.)).rg*smoothstep(1.,.8,y);
    lit+=left*(s.y*.54+.80*s.x)*(1.+tone*(h.y-.5)); left*=1.-s.y; if(left<.03)break;
  }
  float v=mix((lit+left*.54)*${(1/K5).toFixed(4)},1.,.66*over);
  return mix(vec3(1.),v*mix(vec3(.93,1.,1.12),vec3(1.05,1.01,.92),smoothstep(.72,1.35,v))*(1.+crest*vec3(.40,.34,.19)),come);
}
`,R2=`
uniform vec3 uGustDir; uniform float uWindMean; varying float vCrest;
float meadowCrest(vec2 at){
  float along=dot(at,uGustDir.xy),over=dot(at,vec2(-uGustDir.y,uGustDir.x)),run=along-uGustDir.z;
  float crest=.5+.5*sin(.400*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7));
  return crest*crest*(1.5-.5*crest)*smoothstep(.3,1.2,uWindMean);
}
`;var _o={half:55,near:200,far:700},A2={tan:.012,max:.5},i0=e=>e.toFixed(4),Ts="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",H2=`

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
 float shK=4096./uShSize.x,texM=${i0(2*_o.half)}/uShSize.x,rFar=${i0(A2.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${i0(_o.far-_o.near)}*${i0(A2.tan)}/texM;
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
`,mo=ar+Si+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${H2}vec3 sceneShadeTint(float lit){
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
`,Y5=`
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
`,Z5=`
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
`,L2="vec3(.97815,0.,.20791)",ks=`
#ifdef SHADE_AT_POINTS
${ar}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${H2}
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
`;function Ro(e,t,n,o,{wind:r=!1,turf:s=!1,glass:a=!1,roof:c=!1,bark:d=!1,soft:u=!1,stiff:p=!1,skim:l=!1,trim:m=!1,leafy:f=!1,low:h=!1,houseCentre:x=null,bank:v=null,ground:z=null,sward:b=!1,breeze:y=null}={}){let g=!!e.userData.glints,S=e.onBeforeCompile,w=e.customProgramCacheKey.bind(e);e.onBeforeCompile=i=>{S(i),(s||d||m)&&(i.uniforms.uGardenBrush=Uo()),c&&(i.uniforms.uLimeTile=ta.lime),i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(i.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),m&&(i.uniforms.uHouseCentre={value:x},i.uniforms.uTimber=or()),s&&z&&Object.assign(i.uniforms,z.uniforms),b&&=!!(s&&z&&v&&y),b&&(i.uniforms.uSward=k2(),i.uniforms.uGustDir=y.gust,i.uniforms.uWindMean=y.spd),s&&z&&v&&Object.assign(i.uniforms,{uSea:v.level,uBankTime:v.time});let E=l&&v;E&&Object.assign(i.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let T=s&&z&&!r;i.vertexShader=(b?R2:"")+(T?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ts+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(c?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+i.vertexShader.replace("#include <project_vertex>",`${c?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;${b?" vCrest=meadowCrest(vSceneGround);":""}
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${c?".012":l?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${T?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||l)&&(i.vertexShader=`uniform vec3 uSceneSun;
`+i.vertexShader),d&&(i.vertexShader=`varying vec3 vWoodRest;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),i.fragmentShader=`varying vec3 vWoodRest;
`+Y5+Z5+Qu+i.fragmentShader,i.uniforms.uBarkTile=ls.tile,i.uniforms.uBarkOn=ls.on);let M=s&&z?`uniform mat4 uShMatrix;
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
`:"",k=l?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",_=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${s||d||f||g?"":`shFaces=${c?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${c?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${s&&z?"apronShadow(vSceneGround)":l?"timberShadow()":d||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${L2})*sign(dot(sceneKey,${L2}))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:f?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${h?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      float against=max(0.,dot(normalize(vSceneWorld-cameraPosition),sceneKey));
      float through=against*against*against*sceneVisibility;
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${h?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${s?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${s?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${s&&z?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
   ${c?`{

    float hewn=1.-smoothstep(.075,.20,length(fwidth(vRoofLocal.xz)));
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.99,.22,hewn)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${zo.has("house")?y2:""}

    ${w2}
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
  `,D=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";i.fragmentShader=(b?`#define TURF_THIN 1.
varying float vCrest;
`:"")+"uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?nr+" uniform vec3 uHouseCentre;":"")+(c?" varying vec3 vRoofLocal, vSlopeNormal;"+Ti+Ra+Mi+yf:"")+`
`+mo+(s&&z?_n:"")+(s&&z&&v?Rf:"")+(b?_2:"")+(E?E2:"")+M+k+i.fragmentShader.replace(D,_+D)},e.customProgramCacheKey=()=>w()+"-scene-light-v713b-"+(c?"hw-":"")+(p?"stiff-":"")+(l?"skim-":"")+(f?"leafy-":"")+(h?"low-":"")+(g?"glints-":"")+(b?"sward-":"")+[r,s,a,c,d,u,m,!!z,!!(s&&z&&v)].join("-"),e.needsUpdate=!0}function D2(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var c0=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,B2=mo.slice(mo.indexOf("vec3 sceneTurfTint("),mo.indexOf("float sceneFacing("));function C2(e,t,n,o,r){let s=[],a=[],c=[],d=[],u=[-1,1],p=2477,l=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function m(f,h){let x=zf(f,h),v=jf(f,h);if(x>.46||l()+.92*x>1.13*v-.28||sa(f,h,n,o)<.63)return;let z=e(f-.18,h)-e(f+.18,h),b=e(f,h-.18)-e(f,h+.18),y=Math.atan2(b,z),g=y+.8*(l()-.5),S=Math.cos(y),w=Math.sin(y),i=.62+.25*v+.36*l(),E=new Ie(6260064),T=new Ie(13752944).lerp(new Ie(10009956),l());for(let M=0;M<4;M++){let k=g+(M-1.5)*.69+.46*(l()-.5),_=Math.cos(k),D=Math.sin(k),B=(l()-.5)*.11,H=.34+.16*l(),A=f-S*H-w*B,R=h-w*H+S*B,L=e(A,R),C=L-.017;if(!(L>.062))continue;let P=i*(.094+.097*l()),V=i*(.154+.184*l()),X=i*(.0042+.0034*l()),Y=(.95+.2*l())*P,oe=Math.min(.57,Math.sqrt(2.2*Y)),Q=T.clone().multiplyScalar(.85+.32*l()),J=E.clone().lerp(Q,.26),se=E.clone().lerp(Q,.61),te=s.length/3,ne=M%2?.6:-.6,K=(U,I,N,W,q)=>{let O=N+ne*U*(1-q)*.28;s.push(A+_*U-D*O,C+I+ne*N,R+D*U+_*O);let F=N<0?.89:1.06;a.push(W.r*F,W.g*F,W.b),c.push(A,C,R,q*oe)};for(let U of u)K(0,0,U*X*.12,E,0);for(let U of u)K(.23*V,.41*P,U*X*.89,J,.33);for(let U of u)K(.56*V,.755*P,U*X*.53,se,.66);K(V,Y,0,Q,1);for(let U=te;U<te+4;U+=2)d.push(U,U+2,U+1,U+1,U+2,U+3);d.push(te+4,te+6,te+5)}}if(r){let{N:f,x0:h,z0:x,cw:v,ch:z,h:b}=r,y=.0225;for(let g=0;g<f-1;g++)for(let S=0;S<f-1;S++){let w=S+f*g,i=b[w],E=b[w+1],T=b[w+f],M=h+(S+.5)*v,k=x+(g+.5)*z;i<y!=E<y&&m(M+v*(y-i)/(E-i),k),i<y!=T<y&&m(M,k+z*(y-i)/(T-i))}}return _s(s,a,c,d,t,"path_grass")}function _s(e,t,n,o,r,s,a=null){let c=new je;c.setAttribute("position",new $e(e,3)),c.setAttribute("color",new $e(t,3)),c.setAttribute("baseAndT",new $e(n,4)),c.setIndex(o);let d=new Float32Array(e.length);for(let l=1;l<d.length;l+=3)d[l]=1;c.setAttribute("normal",new we(d,3));let u=new Et({side:Ye,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=l=>{l.fragmentShader&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(l.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),l.vertexShader=`attribute vec4 baseAndT;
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
${a?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${a[0].toFixed(1)},${a[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let p=new He(c,u);return p.name=s,p}var{sin:Fn,cos:Cr,PI:P2,hypot:Q5,sqrt:J5}=Math,dl=2*P2,ex=[9,17],tx=[6,18],ox=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function nx([e,t,n,o]){let r=e?Gf:qf,s=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[s],c=r[s+1],d=Q5(c[0]-a[0],c[1]-a[1])||1,u=n*(Nf(t*18,e)*.92+.2+o);return[a[0]-(c[1]-a[1])/d*u,a[1]+(c[0]-a[0])/d*u]}var ml=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function W2(e,t,n=()=>!1,o=!1){let r=764,s=()=>{r=r+1831565813|0;let h=Math.imul(r^r>>>15,1|r);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},a=[],c=[],d=[],u=[],p=(h,x,v,z,b,y)=>(a.push(h,x,v),c.push(...z),d.push(...b,y),a.length/3-1),l=0,m=0;for(let h of ox){let[x,v]=nx(h),z=h[4],b=Math.round(z*z*(o?520:1050));for(let y=0;y<b;y++){let g=J5((y+.5)/b),S=y*2.39996+.5*s(),w=1+.22*Fn(3*S+x)+.12*Fn(5*S+v),i=x+z*g*w*Cr(S)*1.2,E=v+z*g*w*Fn(S),T=e(i,E);if(T==null||T<.1||n(i,E,.06))continue;let M=g<.8&&s()<.035,k=(M?.12:.02+.058*(1-g*g))*(.8+.4*s()),_=[i,T,E],D=s()*dl,B=.86+.28*s(),H=s()<.1?1:0,A=.035*Cr(D),R=.035*Fn(D),L=i+A,C=T+k,P=E+R,V=p(i-.0022*Fn(D),T-.01,E+.0022*Cr(D),[.05,.11,.035],_,0),X=p(i+.0022*Fn(D),T-.01,E-.0022*Cr(D),[.05,.11,.035],_,0),Y=p(L,C,P,[.17,.3,.09],_,.5);if(u.push(V,X,Y),M){m++;let ne=.0125,K=3,U=7,I=a.length/3;for(let N=0;N<=K;N++)for(let W=0;W<U;W++){let q=N/K*P2*.92,O=W/U*dl+N*.45,F=ne*Fn(q+.06)*(1+.2*((W+N)%2)),j=N/K;p(L+F*Cr(O),C+ne*(1-Cr(q))-.004,P+F*Fn(O),[.52+.28*j,.42+.32*j,.36+.26*j],_,.5)}for(let N=0;N<K;N++)for(let W=0;W<U;W++){let q=I+N*U+W,O=I+N*U+(W+1)%U;u.push(q,O,q+U,O,O+U,q+U)}continue}l++;let oe=(.036+.017*s())*(1-.18*g),Q=.1+.22*s(),J=[.145*B,.265*B,.052*B],se=[(.262+.07*H)*B,.425*B,(.09-.02*H)*B],te=[.42*B,.54*B,.22*B];for(let ne=0;ne<3;ne++){let K=D+ne/3*dl+.12*(s()-.5),U=Cr(K),I=Fn(K),N=(O,F,j,ee)=>p(L+oe*(U*F-I*O),C+oe*j,P+oe*(I*F+U*O),ee,_,.5),W=a.length/3,q=N(0,.52,Q*.52-.1,te);for(let[O,F]of ml)N(O,F,Q*F+.22*Math.abs(O)-.16*F*F,F<.05?J:se);for(let O=0;O<ml.length;O++)u.push(q,W+1+O,W+1+(O+1)%ml.length)}}}let f=_s(a,c,d,u,t,"path_clover",o?tx:ex);return f.userData.leaves=l,f.userData.heads=m,f}var hr={x:-7.86,z:-19.78,half:[.622,2.778]};function rx(e,t){let n=e-hr.x,o=t-hr.z;return Math.hypot(d0(0,vr(.849*n+.529*o)-hr.half[0]),d0(0,vr(.529*n-.849*o)-hr.half[1]))}function ax(e,t,n){let o=rx(e,t),r=pr(1,d0(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[s,a]of Vf)if((e-s)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*pr(1,o/.45))}var{min:pr,max:d0,abs:vr,sin:Pr,cos:mr,sqrt:l0,PI:f0}=Math,sx=.62;function F2(e,t){return vr(e-Rn.x)<Rn.w/2+.2&&t>0||vr(e-1.466)<1.16&&t<-7?0:t>0&&pr(vr(e+1.921),vr(e-5.838))<.62?.55:1}var u0=[new Ie(6063680),new Ie(10011234)],hl=[new Ie(7310652),new Ie(11979872)],ix=[new Ie(6457918),new Ie(9942611)],cx=[new Ie(9075524),new Ie(15519882)],lx=[28,44];function Rs(e,t,n=t){let o=[],r=[],s=[],a=[],c=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function d(p,l,m,f,h,x,v,z,[b,y],g){let S=o.length/3,w=-h,i=f,E=.86+.28*c(),T=(_,D)=>{let B=z*_*_,H=v*D*(_<.01?.45:1),A=b.clone().lerp(y,_**1.2);o.push(p+f*B+w*H,l+x*_*(1-.13*_*z/x),m+h*B+i*H);let R=E*(D<0?.9:1.05)*(.78+.22*pr(1,_*2.4));r.push(A.r*R,A.g*R,A.b*R),s.push(p,l,m,_*g)},M=n?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[_,D]of M)T(_,-D),T(_,D);T(1,0);let k=S+M.length*2-2;for(let _=S;_<k;_+=2)a.push(_,_+2,_+1,_+1,_+2,_+3);a.push(k,k+2,k+1)}return{rand:c,blade:d,sown:(p,l,m=t?lx:null)=>{let f=_s(o,r,s,a,p,l,m),h=f.geometry.index;return f.userData.lod={near:h,far:new we(new h.array.constructor(0),1),on:"near"},f}}}function N2(e,t,n,o=!1,r=!1,s=[]){let a=new Pe().fromArray(n).invert(),c=new Z,d=new Z,{rand:u,blade:p,sown:l}=Rs(4127,o,!0),{x:[m,f],z:[h,x]}=ht;for(let[v,z,b,y,g,S,w]of[[m,x,1,0,0,1,f-m],[m,h,1,0,0,-1,f-m],[m,h,0,1,-1,0,x-h],[f,h,0,1,1,0,x-h]])for(let i=-.04;i<w+.04;i+=.06+.085*u()){let E=.5+.5*Pr(i*2.1+v*3+z)*mr(i*.83+z*2+1),T=.01+.09*u()*u(),M=v+b*i+g*T,k=z+y*i+S*T,_=F2(M,k),D=u()>.34+.8*E,B=u()<.13,H=u()<.1,A=u();if(!_)continue;c.set(M,0,k).applyMatrix4(a);let R=e(c.x,c.z)+hc(c.x,e(c.x,c.z),c.z,n)-.03,L=D?.13+.09*u():_*(.17+.28*E*(.45+.55*u())),C=o?3:D?5:8;for(let P=0;P<C;P++){let V=((P+.5)/C-.5)*f0*.92+(u()-.5)*.35,X=g*mr(V)+b*Pr(V),Y=S*mr(V)+y*Pr(V);d.set(X,0,Y).transformDirection(a);let oe=H&&P===1,Q=L*(oe?1.45:.62+.55*u())*(B?.62:1),J=oe?.0032:B?.0095+.004*u():.0048+.0042*u();p(c.x+(u()-.5)*.05*d.z,R,c.z-(u()-.5)*.05*d.x,d.x,d.z,Q,J*(o?1.3:1),Q*(oe?.22:B?.95:.34+.5*u()),oe?cx:A+.3*u()>.58?hl:u0,pr(.42,l0(d0(.02,Q))*.62))}}for(let[v,z,b,y,g,S,w]of[[m,x,1,0,0,1,f-m],[m,h,1,0,0,-1,f-m],[m,h,0,1,-1,0,x-h],[f,h,0,1,1,0,x-h]]){let i=Math.round(w*(o?30:66));for(let E=0;E<i;E++){let T=-.5+(w+1)*u(),M=.1+sx*u(),k=v+b*T+g*M,_=z+y*T+S*M,D=2*f0*u(),B=u(),H=u(),A=u();if(!F2(k,_)||S>0&&vr(k-Rn.x)<Rn.w/2+.4+.5*M||S<0&&vr(k-1.466)<1.3)continue;c.set(k,0,_).applyMatrix4(a);let R=e(c.x,c.z),L=R+hc(c.x,R,c.z,n)-.03,C=(.13+.17*H)*(.7+.55*M);d.set(mr(D),0,Pr(D)),p(c.x,L,c.z,d.x,d.z,C,(.0046+.0044*H)*(o?1.4:1),C*(.25+.45*A),B>.55?hl:u0,pr(.42,l0(C)*.62))}}if(r)for(let v=0,z=o?2600:4200;v<z;v++){let b=(2*u()-1)*(hr.half[0]+.8),y=(2*u()-1)*(hr.half[1]+.8),g=hr.x+.849*b+.529*y,S=hr.z+.529*b-.849*y,w=2*f0*u(),i=u(),E=u(),T=u(),M=e(g,S),k=ax(g,S,M);if(!k)continue;let _=k*(.1+.12*E);p(g,M-.012,S,mr(w),Pr(w),_,(.0036+.0036*E)*(o?1.4:1),_*(.25+.5*T),i>.5?ix:u0,pr(.42,l0(_)*.62))}for(let[v,,z]of s)for(let b=0,y=o?30:46;b<y;b++){let g=2*f0*(b+u())/y,S=.08+.115*u()*u(),w=v+S*mr(g),i=z+S*Pr(g),E=(.07+.12*u())*(1.1-1.6*(S-.08))*(.88+.24*mr(g-3.6)),T=u();p(w,e(w,i)-.03,i,mr(g+.5*(u()-.5)),Pr(g+.5*(u()-.5)),E,(.004+.004*u())*(o?1.25:1),E*(.22+.5*u()),T>.55?hl:u0,pr(.42,l0(E)*.62))}return l(t,"wall_grass")}var{hypot:As,min:Aa,max:Ls,sqrt:fx}=Math,O2=[.866,.5],ux=[12,20],dx=[new Ie(6719546),new Ie(11848792)],mx=[new Ie(4154934),new Ie(8234579)],hx=[new Ie(8747584),new Ie(14206592)];function px(e,t,n,o=.045){let r=[],s=new Float32Array(e.length/3).fill(NaN),a=d=>{if(s[d]!==s[d]){let u=e[d*3+1];s[d]=u>no[1]+1.2?9:u-(n(e[d*3],e[d*3+2])??u-9)}return s[d]},c=0;for(let d=0;d<t.length;d+=3){let u=[t[d],t[d+1],t[d+2]],p=u.map(a);if(Aa(...p)>.012||Ls(...p)<.012)continue;let l=[];for(let S=0;S<3;S++){let w=u[S],i=u[(S+1)%3],E=p[S]-.012,T=p[(S+1)%3]-.012;if(E<0==T<0)continue;let M=E/(E-T);l.push([0,1,2].map(k=>e[w*3+k]+M*(e[i*3+k]-e[w*3+k])))}if(l.length<2)continue;let[m,f,h]=u.map(S=>[e[S*3],e[S*3+1],e[S*3+2]]),x=f.map((S,w)=>S-m[w]),v=h.map((S,w)=>S-m[w]),z=x[1]*v[2]-x[2]*v[1],b=x[0]*v[1]-x[1]*v[0],y=As(z,b);if(y<1e-9)continue;z/=y,b/=y;let g=As(l[1][0]-l[0][0],l[1][2]-l[0][2]);for(c+=g;c>=o;c-=o){let S=g?Aa(1,Ls(0,1-c/g)):0;r.push([l[0][0]+S*(l[1][0]-l[0][0]),l[0][2]+S*(l[1][2]-l[0][2]),z,b])}}return r}function I2(e,t,n,o=!1){let{rand:r,blade:s,sown:a}=Rs(8271,o),c=px(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.042);for(let[u,p,l,m]of c){let f=As(u-no[0],p-no[2]),h=Aa(1,Ls(0,(f-.75)/.8)),x=l*O2[0]+m*O2[1],v=1+(r()<.45+.55*h?1:0)+(r()<.55*h?1:0);if(!(r()<.26*(1-h)))for(let z=0;z<v;z++){let b=.004+.05*r()*r(),y=.05*(r()-.5),g=u+l*b-m*y,S=p+m*b+l*y,w=t(g,S);if(w==null)continue;let i=r()<.16+.34*h?-1:1,E=(r()-.5)*1.5,T=As(i,E),M=(l*i-m*E)/T,k=(m*i+l*E)/T,_=(.06+.075*r()+.05*h*r())*(i<0?.85:1),D=(.0036+.0034*r())*(o?1.5:1);s(g,w-.012,S,M,k,_,D,_*(.3+.45*r()),r()<.05?hx:x+.5*(r()-.5)>.05?dx:mx,Aa(.3,fx(_)*.5))}}let d=a(n,"root_grass",ux);return d.userData.points=c.length,d}function q2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let s=n.getY(r);if(s>no[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let c=Aa(1,Ls(0,(As(n.getX(r)-no[0],n.getZ(r)-no[2])-.5)/.6));o.setW(r,Aa(1,Ls(0,(s-a)/(.13+.07*c))))}o.needsUpdate=!0}var V2=e=>[[8826192,13886588],[8102990,11850088]].map(([t,n])=>[new Ie(t).multiplyScalar(1+.5*e),new Ie(n).multiplyScalar(1+.7*e)]),vx=V2(1),xx=V2(.12),{min:G2,max:pl,sin:gx,cos:yx,sqrt:wx,PI:bx}=Math,La={f:[-3.1,3.2],r:[-3.2,2.6]};function Sx(e,t,n){let{things:o,feet:r,edge:s}=t0(e,t),a=G2(1,pl(0,(n-.07)/.1));return o<.015||s>.16||!a?0:a*(.66+.34*G2(1,pl(0,(s+.3)/.55)))*(r<0?.55:1)}function U2(e,t,n=!1){let{rand:o,blade:r,sown:s}=Rs(7841,!0),a=n?12500:24e3;for(let c=0;c<a;c++){let d=Ze.x+La.f[0]+(La.f[1]-La.f[0])*o(),u=Ze.z+La.r[0]+(La.r[1]-La.r[0])*o(),p=2*bx*o(),l=o(),m=o(),f=o(),h=o(),x=e(d,u),v=x==null?0:Sx(d,u,x);if(!v||h>1.1-4*pl(0,t0(d,u).edge))continue;let z=v*(.065+.065*m);r(d,x-.006,u,yx(p),gx(p),z,(.004+.0036*m)*(n?1.6:1),z*(.22+.55*f),(t0(d,u).edge<-.24+.16*h?vx:xx)[l>.45?0:1],.3*wx(z))}return s(t,"camp_grass")}var $2=`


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
`;var Mx=zo.has("house"),j2={front:4.24,rear:4.28};function K2(e,t,n,o,r,s,a){let c=u=>new t.Color(...u.map(p=>p/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:c(n.lit_srgb)},uFrontLit:{value:c(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:c(n.shade_srgb)},uRearShade:{value:c(n.rear_shade_srgb)},uPlasterMedian:{value:c(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:c([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:ta.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Xo.rect,uHwOpenSpan:Xo.span,uHwOpenNo:Xo.no,uHwOpenKind:Xo.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ti+Mi+Ra+x2+aa+$2+s.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${g2}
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
      ${Mx?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${j2.rear},${j2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var Ex={z:.958,top:4.55},zx={z:.99,top:4.538};function X2({v:e,tri:t,grain:n}){let o=er[0],r=(o.x[0]+o.x[1])/2,s=9794382,a=7096885,c=(m,f,h,x,v)=>{t(m,f,h,v),t(m,h,x,v)};function d(m,f,h,x,v,z,b,y,g,S,w=!1){let i=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k,_])=>{let D=k*v/2,B=_*z/2,H=m(f+D,h+B,x+M);return H.uv=w?[B+h,D+f+M,.8]:[D+f,B+h+M,.8],H}),E=i(0),T=i(b);n(M=>M.uv),c(...T,y),c(...E.slice().reverse(),g);for(let M=0;M<4;M++){let k=(M+1)%4;c(E[M],E[k],T[k],T[M],M===2?S:g)}n(null)}function u(m,f){let h=-6.91+.558*f,x=4.218,v=.683*f,z=(E,T=0)=>{let M=.043-T;return[m(h-M,x+T,E),m(h+M,x+T,E),m(h+M,x+.144,E),m(h-M,x+.144,E)]},b=z(.01),y=z(.244),g=z(.25,.005);for(let E of[0,1,3]){let T=(E+1)%4;n(M=>[M.z+v,(E?M.y:M.x)+.59*v,.8]),c(b[E],b[T],y[T],y[E],a),c(y[E],y[T],g[T],g[E],s)}let S=.33*Math.sin(f*2.64);n(E=>{let T=E.x-r-h,M=T/.038+S;return[v+1.6*T,.37*v+.87*(E.y-x)-.016*M*M,.9]});let w=g[0],i=g[3];for(let E=1;E<=4;E++){let T=g[0].clone().lerp(g[1],E/4),M=g[3].clone().lerp(g[2],E/4);c(w,T,M,i,s),w=T,i=M}n(null)}function p(){let m=(f,h,x)=>e(r+f,h,o.hinge[1]+x);for(let f=0;f<23;f++)u(m,f);l(e,Ex)}function l(m,{z:f,top:h}){let x=-5.355,v=0;for(;x<8.285;){let z=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),b=h+.006*Math.sin(v*1.73),y=.004*Math.sin(v*3.1+.6);d(m,x+z/2,(b+h-.08)/2,f-.03+y,z+.001,b-h+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=z,v++}d(m,1.465,h-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>l((m,f,h)=>e(2.93-m,f,-7.025-h),zx)}}function Y2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Nn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ha={v:.508,height:.056,run:.42};function Z2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,s=new Set;for(let c=0;c<o.count;c+=3){let d=[o.getX(c),o.getX(c+1),o.getX(c+2)],u=d.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&n.getY(p)>.74&&n.getY(p)<.775);d.forEach(p=>(u?r:s).add(p))}let a=0;for(let c of r)if(!s.has(c)){let d=t.getX(c),u=t.getY(c),p=t.getZ(c),l=u+.8167*Math.abs(p+3.5125)-8.057,m=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(c,p*Ha.run,Ha.v+Ha.height*Math.min(1,Math.max(0,m>.9?.5+l*3.2:m*.5))),a++}return{count:a,shared:r.size-a}}function Q2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=m=>{let f=t.getX(m),h=t.getY(m),x=t.getZ(m);return(f<Nn.x[0]||f>Nn.x[1])&&h>Nn.y[0]&&h<Nn.y[1]&&x>Nn.z[0]&&x<Nn.z[1]},s=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,a=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,c=new Set,d=new Set,u=0,p=0;for(let m=0;m<o.count;m+=3){let f=[o.getX(m),o.getX(m+1),o.getX(m+2)];if(f.every(s)){for(let x=1;x<3;x++)o.setX(m+x,f[0]);u++}if(f.every(a)){for(let x=1;x<3;x++)o.setX(m+x,f[0]);p++}let h=f.every(r)?c:d;f.forEach(x=>h.add(x))}let l=0;for(let m of c)if(!d.has(m)){let f=t.getX(m),h=t.getY(m),x=t.getZ(m);n.setXY(m,(f+x)*Ha.run,Ha.v+Ha.height*(h-Nn.y[0])/(Nn.y[1]-Nn.y[0])),l++}return{count:l,shared:c.size-l,planks:u,ribbons:p}}function J2(e,t,n,o=[],r=!1){let s=(b,y,g)=>new e.Vector3(b,y,g),a=[],c=[],d=[],u=null;function p(b,y,g,S){let w=new e.Color(S);for(let i of[b,y,g])a.push(i.x,i.y,i.z),c.push(w.r,w.g,w.b),u?d.push(...u(i)):d.push(0,0,0)}function l(b,y,g,S){let w=y.clone().sub(b).normalize(),i=w.clone().cross(Math.abs(w.z)<.9?s(0,0,1):s(0,1,0)).normalize(),E=w.clone().cross(i),T=M=>i.clone().multiplyScalar(g*Math.cos(M*Math.PI/3)).addScaledVector(E,g*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let k=T(M),_=T(M+1),D=b.clone().add(k),B=y.clone().add(k),H=b.clone().add(_),A=y.clone().add(_);p(D,H,B,S),p(H,A,B,S),p(y,B,A,S)}}function m(b){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(a,3)),y.setAttribute("color",new e.Float32BufferAttribute(c,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=w=>{w.uniforms.uTimber=or(),w.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),w.fragmentShader=nr+`varying vec3 vMill;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let S=new e.Mesh(y,g);return S.name=b,S.userData.doorHardware=!1,S.userData.houseWarp=!0,S.userData.keepPainted=!0,S.receiveShadow=!0,n.add(S),S}let f=b=>{let y=b.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},h=0;function x(b,y,g,{door:S,pair:w,wall:i,underEave:E,sunk:T=0}){let M=y/2,k=g/2,_=S?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function B(L,C,P,V,X,Y,oe,Q=D){let J=X/2,se=Math.min(.011,J*.42),te=[[-J,Y],[-J,oe-se],[-J+se,oe],[J-se,oe],[J,oe-se],[J,Y]],ne=++h*.381;function K(N){return te.map(([W,q])=>{let O=L?b(C+W,P+N,q):b(C+N,P+W,q);return O.boardUV=[N+ne,W+q*.46+ne*.37,1],O})}let U=K((L?-1:1)*V/2),I=K((L?1:-1)*V/2);u=N=>N.boardUV;for(let N=0;N<5;N++)p(U[N],U[N+1],I[N],Q[N]),p(I[N],U[N+1],I[N+1],Q[N]),N>0&&N<5&&(p(U[0],U[N],U[N+1],6047541),p(I[0],I[N],I[N+1],7559744));u=null}let H=[3615524,7821113,5325358,8874305,4272676],A=M+(S?.006:-.025),R=2*(A+_);for(let L of[-1,1]){let C=L*(A+_/2);B(!0,C,0,g,_,-.028,.053-T),B(!0,L*(A+.008),0,g,.016,.049,.067,H);for(let P of[k-.072,.082-k])l(b(C,P,.05),b(C,P,.058),.007,5193004)}if(E)i==="front"?(B(!1,0,k+.028,R,.056,-.026,.065),h+=2,B(!1,0,k+.064,R+.056,.022,.008,.094,H)):(h+=3,B(!1,0,k+.069,R+.104,.022,.008,.118,H));else{if(B(!1,0,k+.031,R,.062,-.026,.064),B(!1,0,k+.069,R+.044,.018,-.019,.077,H),B(!1,0,k+.095,R+.106,.034,-.025,S?.16:.108),w&&B(!0,0,0,g,.082,-.012,.063),S||w)return;B(!1,0,k+.117,R+.119,.013,.008,.116,H)}for(let L of[-k*.685,k*.67]){let C=A-.011;l(b(C,L-.042,.071),b(C,L+.042,.071),.012,5784622),l(b(C,L+.028,.071),b(C,L+.043,.071),.013,12095838)}if(i==="front"){B(!1,0,-k-.026,R,.055,-.026,.053);return}B(!1,0,-k-.063,R-.071,.072,-.032,.054,H),B(!1,0,-k-.015,R+.102,.049,-.036,.157),B(!1,0,-k-.047,R+.067,.017,.021,.135,H);for(let L of[-1,1]){let C=L*(M-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],V=oe=>P.map(([Q,J])=>b(C+oe*.025,Q-k,J)),X=V(-1),Y=V(1);for(let oe=1;oe<X.length;oe++)p(X[oe-1],Y[oe-1],X[oe],5323305),p(Y[oe],Y[oe-1],X[oe],6769974),oe>1&&(p(X[0],X[oe-1],X[oe],5654063),p(Y[0],Y[oe-1],Y[oe],8480330))}}let v=X2({v:s,tri:p,grain:b=>{u=b}}),z={};for(let b of[...o].sort((y,g)=>f(y).localeCompare(f(g)))){let D=function(H,A,R,L,C){let P=R*.5,V=[[-L,-.003],[-L,C-.005],[-L*.65,C],[L*.65,C],[L,C-.005],[L,-.003]],X=V.map(([Q,J])=>H?_(A+Q,-P,J):_(-P,A+Q,J)),Y=V.map(([Q,J])=>H?_(A+Q,P,J):_(P,A+Q,J)),oe=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let Q=0;Q<5;Q++)p(X[Q],X[Q+1],Y[Q],oe[Q]),p(Y[Q],X[Q+1],Y[Q+1],oe[Q])},y=f(b),g=z[y]??={start:a.length/3,count:0};if(!g.count&&r&&y!=="gable"){y==="front"?v.porch():v.rear();let H=er[y==="front"?0:1];x((A,R,L)=>s((H.x[0]+H.x[1])/2+H.side*A,(H.y[0]+H.y[1])/2+R,H.hinge[1]+H.side*L),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:y==="rear"?.035:0})}let S=b.geometry.boundingBox,w=S.getCenter(s()),i=S.getSize(s()),E=i.z>i.x,T=E?s(Math.sign(w.x-1.47),0,0):s(0,0,Math.sign(w.z+3.52)),M=s(0,1,0).cross(T),k=Math.max(i.x,i.z),_=(H,A,R)=>w.clone().addScaledVector(M,H).addScaledVector(T,R).setY(w.y+A);l(_(-.038,.005,.036),_(.022,.005,.036),.009,6705206),l(_(.018,.005,.036),_(.03,.028,.04),.01,11962696),D(!0,0,.94*i.y,.016*k,.026),D(!1,0,.91*k,.009*i.y,.02);for(let H of[-1,1])D(!0,H*.452*k,.94*i.y,.012*k,.022),D(!1,H*.462*i.y,.92*k,.008*i.y,.023);y==="rear"&&w.y<2.4&&w.x>3?w.x<4.666&&x((H,A,R)=>_(H-k*.5,A,R),2*k,i.y,{pair:!0}):x(_,k,i.y,{wall:y,underEave:!E&&w.y>2.4}),g.count=a.length/3-g.start}a.length&&(m("window_beads").userData.sashRanges=z)}var{sin:Yo,cos:Wr,PI:gn,min:Da,max:m0,hypot:em}=Math,vl=2*gn,nm=100,rm=200,Tx={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Qe=Tx,xl={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},am=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function sm(e,t){let[n,o]=am(t),r=(u,p,l)=>[t.x[0]+u,t.y[0]+p,t.hinge[1]+t.side*l],s=[],a=e.count;e.shift=u=>{let p=r(...u);return s.push(p),p};function c(u,p){let l=e.index.length,m=r(...u);p();let f=0;for(let h=l;h<e.index.length;h+=3){let[x,v,z]=[0,1,2].map(b=>s[e.index[h+b]-a].map((y,g)=>y-m[g]));f+=x[0]*(v[1]*z[2]-v[2]*z[1])+x[1]*(v[2]*z[0]-v[0]*z[2])+x[2]*(v[0]*z[1]-v[1]*z[0])}if(f<0)for(let h=l;h<e.index.length;h+=3){let x=e.index[h+1];e.index[h+1]=e.index[h+2],e.index[h+2]=x}}function d(u,[p,l],m,f,{r:h=.005,id:x=1,kind:v=Qe.wood,edges:z=[v,v],rows:b=4,dip:y=0,ends:g=!0}={}){let S=(m[0]+m[1])/2,w=(m[1]-m[0])/2,i=(p+l)/2,E=(B,H)=>y&&H>S?y*m0(0,1-((B-i)/(.4*(l-p)))**2)**2:0,T=(B,H,A)=>{let R=H-E(B,H);return u==="y"?[H,B,A]:[B,R,A]},M=h>0,k=M?[[[m[0]+h,f[1]],[m[1]-h,f[1]],v],[[m[1]-h,f[1]],[m[1],f[1]-h],Qe.arris],[[m[1],f[1]-h],[m[1],f[0]+h],z[1]],[[m[1],f[0]+h],[m[1]-h,f[0]],Qe.arris],[[m[1]-h,f[0]],[m[0]+h,f[0]],v],[[m[0]+h,f[0]],[m[0],f[0]+h],Qe.arris],[[m[0],f[0]+h],[m[0],f[1]-h],z[0]],[[m[0],f[1]-h],[m[0]+h,f[1]],Qe.arris]]:[[[m[0],f[1]],[m[1],f[1]],v],[[m[1],f[1]],[m[1],f[0]],z[1]],[[m[1],f[0]],[m[0],f[0]],v],[[m[0],f[0]],[m[0],f[1]],z[0]]],_=([B,H])=>[Da(m[1]-h,m0(m[0]+h,B)),Da(f[1]-h,m0(f[0]+h,H))],D=M?[[p,p+h,1,0],[p+h,l-h,b],[l-h,l,1,1]]:[[p,l,b]];e.id=x,c(T(i,S,(f[0]+f[1])/2),()=>{for(let[B,H,A]of k)for(let[R,L,C,P]of D)e.net(C,1,(V,X)=>{let Y=[B[0]+(H[0]-B[0])*V,B[1]+(H[1]-B[1])*V],oe=R+(L-R)*X;(P===0&&X===0||P===1&&X===1)&&(Y=_(Y)),e.put(T(oe,...Y),oe-i,Y[0]-S,P===void 0?A:Qe.arris)});if(g)for(let B of[p,l])e.net(1,1,(H,A)=>e.put(T(B,m[0]+h+H*2*(w-h),f[0]+h+A*(f[1]-f[0]-2*h)),H*2*w,A*(f[1]-f[0]),Qe.end));if(g){let B=e.index.length;for(let H=B-6;H<B;H+=3){let A=e.index[H+1];e.index[H+1]=e.index[H+2],e.index[H+2]=A}}})}return{W:n,H:o,at:r,solid:c,stock:d}}function tm(e,t,n){let{a:o,y:r,w:s,tall:a}=e,c=s+n;if(!a)return Array.from({length:t+1},(p,l)=>[o+c*Wr(l/t*vl),r+c*Yo(l/t*vl)]);let d=Array.from({length:t-5},(p,l)=>[o+c*Wr(l/(t-6)*gn),r+.04+c*Yo(l/(t-6)*gn)]),u=r-a-n;return[...d,d.at(-1),[o-c,u],[o-c,u],[o+c,u],[o+c,u],d[0]]}function kx(e,t,n){let o=xl[t.id],{W:r,H:s,solid:a,stock:c}=sm(e,t),d=-uc,u=0;o.planks.forEach((v,z)=>{let b=z===o.planks.length-1,y=b?r:u+v,g=.0011*Yo(z*2.4+1);c("y",[.004,s],[u,y],[d-g,g],{r:n?.0058:0,id:z+1,edges:[z?Qe.dark:Qe.wood,b?Qe.wood:Qe.dark],rows:4}),u=y});for(let[v,z]of o.straps.entries()){c("a",[.046,r-.046],[z-o.ledge,z+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+v,rows:4});let b=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=n?b:b.filter((g,S)=>[0,1,4,6,9,11,13].includes(S));if(e.id=20+v,a([.11,z,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(y.length-1,1,(S,w,i,E)=>{let[T,M]=y[E],k=Da(.0042,M*.45),_=.0062-.0016*T/.23,D=n?[[-M,-.002],[-M+k,_],[0,_+(T>.176?.0036:.0012)],[M-k,_],[M,-.002]][g+i]:[i?M:-M,.005];e.put([T,z+D[0],D[1]],T,D[0],Qe.iron)})}),a([0,z,0],()=>e.turned([0,z,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Qe.iron,n?8:5)),n)for(let g of[.046,.118])a([g,z,.004],()=>e.turned([g,z,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Qe.iron,7));if(n)for(let g=0;g<5;g++){let S=.105+g*(r-.21)/4;a([S,z,d-.029],()=>e.turned([S,z,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Qe.iron,6))}}let{light:p}=o,l=n?p.tall?30:28:14;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=30+z;let b=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=b.map(([E])=>tm(p,l,E));a([p.a,p.y,v],()=>e.net(b.length-1,g[0].length-1,(E,T,M,k)=>{M||(y=k?y+em(b[k][0]-b[k-1][0],b[k][1]-b[k-1][1]):0),e.put([...g[k][M],v+z*b[k][1]],E*(p.tall?1.05:.75),y,Qe.turned)}));let S=tm(p,l,.001),w=v+z*.003;a([p.a,p.y,v-z*.02],()=>{let E=e.put([p.a,p.y,w],0,0,Qe.pane),T=S.map(([M,k])=>e.put([M,k,w],M-p.a,k-p.y,Qe.pane));for(let M=1;M<T.length;M++)e.index.push(E,T[M-1],T[M])});let i=(E,T,M)=>c(E,T,[M-.0055,M+.0055],z>0?[w-.002,w+.0105]:[w-.0105,w+.002],{r:n?.003:0,id:40,kind:Qe.turned,rows:1,ends:!1});p.tall?(i("y",[p.y-p.tall,p.y+.04+p.w],p.a),i("a",[p.a-p.w,p.a+p.w],p.y+.012)):(i("y",[p.y-p.w,p.y+p.w],p.a),i("a",[p.a-p.w,p.a+p.w],p.y))}let[m,f]=o.hand;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=50;let b=(y,g)=>1+(g<.45?(o.ring?.115:.05)*Wr((o.ring?4:6)*y):0);if(a([m,f,v],()=>e.turned([m,f,v],[0,0,z],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Qe.iron,n?20:8,b)),n){let y=f-.118;a([m,y,v],()=>e.turned([m,y,v],[0,0,z],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Qe.iron,18,g=>1/em(Wr(g)/.62,Yo(g)/1.25)*1)),a([m,y,v],()=>e.turned([m,y+.006,v+z*.0046],[0,0,z],[[0,.0058],[2e-4,0]],Qe.dark,10)),a([m,y,v],()=>e.net(1,1,(g,S)=>e.put([m+(g-.5)*(.004+.004*(1-S)),y-.013+S*.018,v+z*.0048],0,0,Qe.dark)))}if(e.id=50+nm,a([m,f,v+z*.019],()=>e.turned([m,f,v+z*.019],[0,0,z],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Qe.iron,n?12:6)),o.ring){let g=n?20:10,S=Array.from({length:g+1},(w,i)=>{let E=i/g*vl+gn/2;return[m+.046*Wr(E),f-.046+.006+.046*Yo(E),v+z*(.03-.012*(1-Yo(E)))]});a([m,f-.046,v+z*.03],()=>e.cord(S,w=>.0056+.0026*Yo(gn*w)**4,Qe.iron,n?6:4,null,[0,0,1]))}else{let y=n?15:6,g=Array.from({length:y+1},(S,w)=>{let i=w/y,E=m0(0,i-.8)/.2;return[m-.15*Da(i/.8,1)-.013*Yo(E*gn*.9),f+.01*Yo(i*gn)-.005*i-.016*(1-Wr(E*gn*.9)),v+z*(.034+.01*Yo(Da(1,i*2.2)*gn/2))]});a([m-.07,f,v+z*.04],()=>e.cord(g,S=>S<.001||S>.999?4e-4:.0118-.0052*S+.0022*Yo(gn*Da(1,S/.8))**2,Qe.iron,n?8:5,S=>1+.16*Wr(2*S),[0,0,1]))}}let h=d-.003,x=f+.064;if(c("a",[r-.315,r-.031],[x-.0085,x+.0085],[h-.0085,h],{r:n?.0022:0,id:60+rm,kind:Qe.iron,rows:2}),e.id=61,n){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Qe.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,Qe.iron,6,null,[1,0,0]))}}function _x(e,t,n){let o=xl[t.id],{W:r,solid:s,stock:a}=sm(e,t),c=-uc,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Qe.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[c-.036,c-.004],{r:.001,id:71,kind:Qe.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[c-.03,c-.003],{r:.002,id:71,kind:Qe.iron,rows:1}),s([r-.038,d,c-.016],()=>e.cord([[r-.036,d-.014,c-.016],[r-.043,d-.008,c-.016],[r-.046,d+.006,c-.016]],p=>.0045-.0015*p,Qe.iron,5,null,[0,0,1])));let u=pc[t.id];e.shift=p=>p,Yf(e,u,t.side,n)}function im(e,t,n){let o=ea();t(o,e,!0);let r=o.index.length;t(o,e,!1);let s=o.geometry(),a=s.index.array,c=new we(a.slice(0,r),1),d=new we(a.slice(r),1);return s.setIndex(c),s.computeBoundingBox(),s.computeBoundingSphere(),{geometry:s,lod:{near:c,far:null,on:"near",fine:[{error:n,index:d}]}}}var Rx=e=>im(e,kx,.006),Ax=e=>im(e,_x,.006),Lx=`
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

`;function om(e,t,n,o){let r=xl[e.id],[s,a]=am(e),c=pc[e.id],d=(f,h,x,v)=>({value:new kt(f,h,x,v)}),u=new Et({name:n?"door "+e.id+" still":e.paint}),p={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new De(s,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new De(...r.straps)},uDoorPale:{value:new Z(...r.pale)},uDoorDeep:{value:new Z(...r.deep)},uDoorLamp:{value:new Z(c.x,c.y,c.z)},uDoorMoves:o};u.onBeforeCompile=f=>{Object.assign(f.uniforms,p),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${nm}.?0.:own<${rm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=aa+Lx+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let l=u.onBeforeCompile,m=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(f,h)=>{l(f,h),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>m()+"-doors",u}function cm(e,t,n,o){let r={value:new Z},s=Rx(t),a=Ax(t);e.geometry.dispose(),e.geometry=s.geometry,e.material=om(t,n,!1,r);let c=new He(a.geometry,om(t,n,!0,r));c.name="IQ_door_"+t.id;for(let[d,u]of[[e,s.lod],[c,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=c,o.add(c),[e,c]}var{sin:Hs,cos:h0,PI:gl,max:lm,sqrt:Hx}=Math,Ds=2*gl;function um(e){let t=[],n=e()*Ds,o=(s,a,c)=>{let d=Hx(1-a*a);t.push([d*h0(s),a,d*Hs(s),c])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let s=0;s<r;s++)o(n+(s+.7*(e()-.5))/r*Ds,-.04+.3*e(),.76+.22*e());for(let s=0;s<4;s++)o(n+.6+(s+.8*(e()-.5))/4*Ds,.46+.26*e(),.78+.13*e());for(let s=0;s<5;s++)o(e()*Ds,.05+.8*e(),.9+.06*e());return t}function Dx(e,t,n,o,r=9){let s=0,a=0,c=0;for(let[d,u,p,l]of e){let m=lm(0,(d*t+u*n+p*o)/l);s+=m**r,m>a?(c=a,a=m):m>c&&(c=m)}return[s**(-1/r),lm(0,1-(a-c)/a/.1)]}var fm=-.42;function dm(e,t,n,o,r,s){let a=(u,p,l)=>{let m=h0(p)*h0(u),f=Hs(p),h=h0(p)*Hs(u),[x,v]=Dx(e,m,f,h),z=1+.012*Hs(9*m+5*f+e[0][3]*40)*Hs(7*h-8*f+e[1][3]*50);r(m*x*z,f*x*z,h*x*z,v,l)};for(let u=0;u<n;u++)for(let p=0;p<t;p++)a((p+u%2*.5)/t*Ds,fm+(gl/2-fm)*u/n,u);a(0,gl/2,n);for(let u=0;u+1<n;u++)for(let p=0;p<t;p++){let l=(p+1)%t,m=o+u*t;u%2?s.push(m+p,m+t+p,m+t+l,m+p,m+t+l,m+l):s.push(m+p,m+t+p,m+l,m+l,m+t+p,m+t+l)}let c=o+(n-1)*t,d=o+n*t;for(let u=0;u<t;u++)s.push(c+u,d,c+(u+1)%t)}var mm=`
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
`;var{sin:yl,cos:wl,PI:Bx,hypot:Bs,abs:bl}=Math,Ba=2*Bx,wo=[10,-1],Ca={near:620,far:1e3,last:88,big:96},pm=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],hm=9;function Cx(e,t){if(pm.some(([r,s,a])=>Bs(e-r,t-s)<a))return 0;let n=e-xt.centre[0],o=t-xt.centre[1];return bl(n*xt.axis[0]+o*xt.axis[1])<3.4&&bl(o*xt.axis[0]-n*xt.axis[1])<.95?0:1}function vm(e,t,n=()=>!1,o=!1,r=null){let s=7610,a=()=>{s=s+1831565813|0;let E=Math.imul(s^s>>>15,1|s);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},c=[],d=[],u=[],p=[],l=[],m=[],f=(E,T)=>{let M=e(E,T);return M??null},h=0,x=0;function v(E,T,M,k,_=.72,D=!1,B=!1){let H=f(E,T),A=a()*.3,R=.62+.28*a(),L=.56+.34*a(),C=(h*.618034+.21)%1,P=um(a);if(H===null||H<t-.34||H>t+.3||n(E,T,M)||!B&&!Cx(E,T)||m.some(([te,ne,K])=>Bs(E-te,T-ne)<_*(M+K)))return!1;if(m.push([E,T,M]),D)return h++,!0;let V=M>.115,X=M>.06,Y=V?o?20:34:X?o?12:22:o?8:12,oe=V?o?8:13:X?o?5:8:o?3:5,Q=wl(k),J=yl(k),se=c.length/3;return dm(P,Y,oe,se,(te,ne,K,U)=>{let I=M*te,N=M*R*K,W=E+Q*I-J*N,q=T+J*I+Q*N,O=H-(B?.28:.1)*M+M*L*(ne+A*te*.5);c.push(W,O,q),d.push(M),u.push(C,U),p.push(O-(f(W,q)??H))},l),h++,V&&x++,!0}let z=E=>{let T=wl(E),M=yl(E),k=12,_=12;for(;_<60;){let D=f(wo[0]+T*_,wo[1]+M*_);if(D===null||D<t)break;k=_,_+=.4}if(_>=60)return null;for(let D=0;D<9;D++){let B=(k+_)/2,H=f(wo[0]+T*B,wo[1]+M*B);H!==null&&H>=t?k=B:_=B}return[wo[0]+T*k,wo[1]+M*k]},b=r?[-1,1].map(E=>Math.atan2(r.z+E*3.1-wo[1],r.x+1.4-wo[0])):[],y=E=>b.slice(0,2).some(T=>bl(Math.atan2(yl(E-T),wl(E-T)))<.26);for(let E=0;E<hm;E++){let T=(E+.5+.62*(a()-.5))/hm*Ba;(!r||!y(T))&&b.push(T)}for(let E of b){let T=z(E),M=z(E+.015);if(!T||!M)continue;let k=Bs(M[0]-T[0],M[1]-T[1])||1,_=[(M[0]-T[0])/k,(M[1]-T[1])/k],D=[_[1],-_[0]],B=Math.atan2(_[1],_[0]),H=(L,C)=>[T[0]+_[0]*L+D[0]*C,T[1]+_[1]*L+D[1]*C],A=.135+.055*a(),R=a()<.5?-1:1;if(v(...H(0,.1+.22*a()),A,B+.8*(a()-.5))){v(...H(R*A*(1.1+.3*a()),.04+.22*a()),A*(.62+.22*a()),B+1.4*(a()-.5)),v(...H(-R*A*(1.05+.4*a()),.2+.22*a()),A*(.4+.2*a()),a()*Ba),a()<.75&&v(...H(R*A*(1.9+.8*a()),.1+.4*a()),A*(.38+.22*a()),a()*Ba),a()<.6&&v(...H(-R*A*(2.6+1.6*a()),.28+.5*a()),A*(.45+.25*a()),a()*Ba);for(let L=0;L<8;L++){let C=(a()+a()+a()-1.5)*1.5;v(...H(C,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Ba,.9,o&&L%2>0)}}}let g=(E,T)=>m.filter(([M,k])=>Bs(E-M,T-k)<4),S=(E,T)=>g(E,T).length<13&&g(E,T).every(([M,k])=>g(M,k).length<14);for(let[E,T]of pm){let M=Math.atan2(T-wo[1],E-wo[0]);for(let k=0;k<6;k++){let _=k%3?1:-1,D=_*(.75+1.7*a()*a()),B=z(M+D/20),H=.026+.03*a(),A=-.16+.46*a(),R=a()*Ba;if(B){let L=Bs(B[0]-wo[0],B[1]-wo[1]),C=B[0]+(B[0]-wo[0])/L*A,P=B[1]+(B[1]-wo[1])/L*A;S(C,P)&&v(C,P,H,R,1.1,o&&k%2>0,!0)}}}let w=new je;for(let[E,T,M]of[["position",c,3],["girth",d,1],["worn",u,2],["foot",p,1]])w.setAttribute(E,new $e(T,M));w.setIndex(l),w.computeVertexNormals();let i=new He(w,new Et);return i.name="shore_stones",i.userData.stones=h,i.userData.boulders=x,i.userData.lain=m,Px(i.material,t),i}function Px(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Ca.far/Ca.last).toFixed(2)}, ${(Ca.far/Ca.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Ca.near}., ${Ca.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Uf+mm+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Cs(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),s=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),c=[],d=(u,p)=>{for(let{bytes:l,size:m}of o)for(let f=0,h=u*m,x=p*m;f<m;f++)if(l[h+f]!==l[x+f])return!1;return!0};for(let u=0;u<n;u++){let p=2166136261;for(let{bytes:m,size:f}of o)for(let h=u*f,x=h+f;h<x;h++)p=Math.imul(p^m[h],16777619);let l=(p^p>>>15)&s;for(;r[l]>=0&&!d(u,c[r[l]]);)l=l+1&s;r[l]<0&&(r[l]=c.length,c.push(u)),a[u]=r[l]}if(c.length>n*.9)return e;for(let[u,p]of t){let l=new p.array.constructor(c.length*p.itemSize);c.forEach((m,f)=>l.set(p.array.subarray(m*p.itemSize,(m+1)*p.itemSize),f*p.itemSize)),e.setAttribute(u,new we(l,p.itemSize,p.normalized))}return e.setIndex(new we(a,1)),e}function Sl(e,t){let n=new je;for(let[o,r]of Object.entries(e.attributes)){let s=r.itemSize,a=new r.array.constructor(t.length*3*s);t.forEach((c,d)=>a.set(r.array.subarray(c*s,(c+3)*s),d*3*s)),n.setAttribute(o,new we(a,s,r.normalized))}return n}function xm(e,t,n,o){let r=new He(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function gm({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let s=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Z;c(),r&&d(),Cs(e.geometry);function c(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),p=u.attributes.position,l=[],m=-1e9,f=1e9;for(let z=0;z<p.count;z+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(p,z+g).applyMatrix4(s),Mc.old(a.x,a.y,a.z))))continue;let b=0,y=0;for(let g=0;g<3;g++)a.fromBufferAttribute(p,z+g).applyMatrix4(s),b+=a.x/3,y+=a.z/3;if(!(b>1.3&&b<3.16&&y>.62&&y<1.56)){l.push(z);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(p,z+g).applyMatrix4(e.matrixWorld),m=Math.max(m,a.y),f=Math.min(f,a.y)}if(m<=-1e8)return;e.geometry.dispose(),e.geometry=Sl(u,l),f-=.23;let h=m-f,x=d2(n.w,h,n.d);x.applyMatrix4(new Pe().makeBasis(n.x,new Z(0,1,0),n.z).setPosition(n.at.x,f+h/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),m2(v),xm(e,x,v,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,p=u.attributes.position,l=[],m=[];for(let v=0;v<p.count;v+=3){let z=0,b=0,y=0,g=1e9;for(let w=0;w<3;w++)a.fromBufferAttribute(p,v+w).applyMatrix4(s),z+=a.x/3,b+=a.y/3,y+=a.z/3,g=Math.min(g,a.y);(z>r.x[0]-.08&&z<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&g>r.y[0]-.025&&b>r.y[0]+.01?m:l).push(v)}if(!m.length)return;let f=Sl(u,l),h=Sl(u,m);for(let v of[f,h])v.computeBoundingSphere(),v.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=f;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Ie(...r.tint)),x.name=e.material.name+"_frame",xm(e,h,x,"IQ_rear_door_frame"),Cs(h)}}function ym(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,s=[],a=new Int32Array(o.count);for(let y=0;y<o.count;y++){let g=[o.getX(y),o.getY(y),o.getZ(y)],S=g.map(w=>Math.round(w*1e4)).join();r.has(S)||(r.set(S,s.length),s.push(g)),a[y]=r.get(S)}let c=s.length,d=(y,g)=>y<g?y*c+g:g*c+y,u=new Map;for(let y=0;y<n.count;y+=3)for(let g=0;g<3;g++){let S=a[n.getX(y+g)],w=a[n.getX(y+(g+1)%3)];S!==w&&u.set(d(S,w),(u.get(d(S,w))||0)+1)}let p=[...u].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/c),y%c]),l=[...new Set(p.flat())],m=new Map;for(let[y,g]of p){let S=s[y],w=s[g].map((T,M)=>T-S[M]),i=Math.hypot(...w);if(i<2*.004)continue;let E=[];for(let T of l){let M=[s[T][0]-S[0],s[T][1]-S[1],s[T][2]-S[2]],k=(M[0]*w[0]+M[1]*w[1]+M[2]*w[2])/i/i;k*i<.004||(1-k)*i<.004||Math.hypot(M[0]-k*w[0],M[1]-k*w[1],M[2]-k*w[2])<.001&&E.push(T)}E.length&&m.set(d(y,g),E)}if(!m.size)return 0;let f=[],h=[...a],x=[],v=y=>s[h[y]],z=y=>{for(let g=0;g<3;g++){let S=y[g],w=y[(g+1)%3],i=y[(g+2)%3],E=v(S),T=v(w),M=m.get(d(h[S],h[w]))||m.get(y.cut?.[g]);if(!M)continue;let k=T.map((V,X)=>V-E[X]),_=k[0]**2+k[1]**2+k[2]**2,D=V=>((s[V][0]-E[0])*k[0]+(s[V][1]-E[1])*k[1]+(s[V][2]-E[2])*k[2])/_,B=M.map(V=>[D(V),V]).filter(([V])=>V>1e-4&&V<1-1e-4).sort((V,X)=>V[0]-X[0]);if(!B.length)continue;let[H,A]=B[B.length>>1],R=o.count+f.length,L=y.cut?.[g]??d(h[S],h[w]);f.push([S,w,H]),h.push(A);let C=[S,R,i],P=[R,w,i];C.cut=[L,void 0,y.cut?.[(g+2)%3]],P.cut=[L,y.cut?.[(g+1)%3],void 0],z(C),z(P);return}x.push(y[0],y[1],y[2])};for(let y=0;y<n.count;y+=3)z([n.getX(y),n.getX(y+1),n.getX(y+2)]);let b=o.count+f.length;for(let[y,g]of Object.entries(e.attributes)){let S=g.itemSize,w=new t(new g.array.constructor(b*S),S,g.normalized);for(let i=0;i<o.count;i++)for(let E=0;E<S;E++)w.setComponent(i,E,g.getComponent(i,E));f.forEach(([i,E,T],M)=>{let k=o.count+M;for(let _=0;_<S;_++)w.setComponent(k,_,y==="position"?s[h[k]][_]:w.getComponent(i,_)*(1-T)+w.getComponent(E,_)*T)}),e.setAttribute(y,w)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(x),1)),f.length}function wm(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(p,l)=>l),s=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<n.count;p++){let l=[n.getX(p),n.getY(p),n.getZ(p)].map(m=>Math.round(m*1e3)).join();o.has(l)?r[s(p)]=s(o.get(l)):o.set(l,p)}for(let p=0;p<t.count;p+=3){let l=s(t.getX(p));r[s(t.getX(p+1))]=l,r[s(t.getX(p+2))]=l}let a=new Map;for(let p=0;p<t.count;p+=3){let l=s(t.getX(p)),m=a.get(l)||a.set(l,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(l);m.n++;for(let f=0;f<3;f++){let h=t.getX(p+f);[n.getX(h),n.getY(h),n.getZ(h)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let c=p=>{let l=a.get(p),[m,f,h]=l.hi.map((x,v)=>x-l.lo[v]);return l.n<=24&&m<.4&&h<.4&&m>.1&&h>.1&&f>4},d=[];for(let p=0;p<t.count;p+=3)c(s(t.getX(p)))||d.push(t.getX(p),t.getX(p+1),t.getX(p+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var bm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Ml={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var p0={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Fr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var v0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Sm=[],Mm=e=>{Sm.push(e)},jt=e=>{for(let t of Sm)t(e);v0&&window.parent.postMessage({isola:"v1",...e},location.origin)},qx={opening:!1};function Em(e,t,n){return new Promise(o=>{let r=null,s=!1,a=()=>{clearTimeout(c),removeEventListener("message",d),o(r)},c=setTimeout(()=>{s||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(s=!0,qx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),jt({type:"hello",glb:e,build:t,bytes:n})})}function zm(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new Z),s=new Uint8Array(32),a=new Z,c=new we(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));if(x<0||x>31)return null;o.getY(h)<.99&&(r[x].add(a.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),s[x]++)}if(s.some(h=>h!==8))return null;let d=new Z(.006,0,.06),u=new Float32Array(32),p=new Z,l=0,m=0,f=0;for(let h=0;h<r.length;h++){let x=Math.max(0,(h-2)/29),v=4*x*(1-x);r[h].multiplyScalar(1/s[h]).addScaledVector(d,Vo.smoothstep(x,.9,1)),h&&(a.subVectors(r[h],r[h-1]),u[h]=u[h-1]+a.length(),a.normalize(),p.addScaledVector(a,x-m),l+=a.y*(v-f)),m=x,f=v}if(Math.abs(l)<.01)return null;for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));c.setXYZ(h,Math.max(0,(x-2)/29),u[x],o.getY(h))}return t.setAttribute("cord",c),{eye:r[2],sag:p.divideScalar(l),tie:d}}var Tm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,km=`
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
`;var{sin:Pa,cos:x0,PI:Ps,abs:Fo,min:Kt,max:Tt,hypot:Ws,floor:zl,sign:Gx}=Math,it=(e,t,n)=>new Z(e,t,n),_m={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Vx=1,Ux=2,Rm=3,$x=4,Am=5,jx=6,Lm=7,Hm=8,Dm=9,Bm=10,Kx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Xx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Wa=e=>e<=0?0:e>=12?13:e+.5,Yx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Cm=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ns=(e,t)=>{if(e<0){let o=Ns(0,t),r=Ns(1,t);return o.map((s,a)=>2*s-r[a])}if(e>12){let o=Ns(12,t),r=Ns(11,t);return o.map((s,a)=>2*s-r[a])}if(e===0||e===12){let o=Xx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Kx[Fo(e-6)][t];return[Yx[e],n[0],n[1]]},Zx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ns(o-1,t))),Zo=(e,t)=>{let n=Kt(12.99999,Tt(0,t*13)),o=Kt(11,Tt(0,n<1.5?0:zl(n-.5))),r=Wa(o),s=Wa(o+1),a=s-r,c=(n-r)/a,d=Zx[e],u=(p,l)=>{let m=p?Wa(p)-Wa(p-1):1.5,f=p<12?Wa(p+1)-Wa(p):1.5,h=(d[p+1][l]-d[p][l])/m,x=(d[p+2][l]-d[p+1][l])/f;return(h*f+x*m)/(m+f)};return[0,1,2].map(p=>{let l=d[o+1][p],m=d[o+2][p],f=u(o,p)*a,h=u(o+1,p)*a,x=c*c,v=x*c;return(2*v-3*x+1)*l+(v-2*x+c)*f+(3*x-2*v)*m+(v-x)*h})},Qx=(e,t)=>e<0?Zo(0,t).map((n,o)=>2*n-Zo(1,t)[o]):e>6?Zo(6,t).map((n,o)=>2*n-Zo(5,t)[o]):Zo(e,t),On=(e,t)=>{let n=Kt(5,zl(t)),o=t-n,r=[-1,0,1,2].map(s=>Qx(n+s,e));return[0,1,2].map(s=>Cm(r[0][s],r[1][s],r[2][s],r[3][s],o))},Os=(e,t)=>{let o=On(Tt(0,e-.004),t),r=On(Kt(1,e+.004),t),s=On(e,Tt(0,t-.05)),a=On(e,Kt(6,t+.05)),c=it(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return it(a[0]-s[0],a[2]-s[2],a[1]-s[1]).cross(c).normalize().multiplyScalar(-1)},El=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Zo(4,r)[0]<e?t=r:n=r}return(t+n)/2},Nr=.027,g0=(e,t,n=Nr)=>{let o=On(e,t),r=Os(e,t);return it(o[0]-r.x*n,o[2]-r.y*n,Tt(.004,o[1]-r.z*n))},Fs=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;Zo(6,r)[0]<e?t=r:n=r}return Zo(6,(t+n)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function Pm(e=!1){let{put:t,index:n,mesh:o}=na(it(1,1,1),e,900),[r,s]=_m.c,[a,c]=_m.axis,d=(b,y)=>y?it(b.x*a-b.z*c,b.y,b.x*c+b.z*a):it(r+b.x*a-b.z*c,.02+b.y,s+b.x*c+b.z*a),u=(b,y,g,S,w)=>w?n.push(b,g,y,b,S,g):n.push(b,y,g,b,g,S),p=(b,y)=>b*20+y,l=(b,y,g=0)=>{let S=Tt(0,Kt(1,(Fs(Tt(-1.2,Kt(1.2,b)))[2]-y)/.2)),w=y<bo.y-.01?.3*Tt(0,1-Tt(0,Fo(Fo(b)-bo.x)-bo.w)/.07):0,i=.26*Tt(0,Kt(1,(Fo(b)-.8)/.25));return Tt(.25,1-.38*S-w-i*(.4+.6*S))},m=e?26:46,f=.0062;for(let b of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let S=e?[0,.5,1]:[0,.33,.67,1],w=[],i=g?[...S.map(E=>[E,-Nr-f*.8*(1-E),0]),[1,-Nr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...S.map(E=>[E+(E?0:.02),f*(1-E),0])];for(let[E,T,M]of i){let k=[];for(let _=0;_<=m;_++){let D=_/m,B=D,H=Kt(6,y+E),A=On(B,H),R=Os(B,H),L=Kt(1,Kt(B,1-B)*14),C=g?T:T*L,P=it(A[0]+R.x*C,A[2]+R.y*C,Tt(g?.003:0,A[1]+R.z*C)),V=it(0,1,0).addScaledVector(R,-R.y).normalize(),X=g?M?V.clone():R.clone().multiplyScalar(-1):M?V.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();X.normalize(),P.z*=b,X.z*=b;let Y=A[0],oe=(E-.5)*2,Q=Ws(...Zo(y+1,B).map((J,se)=>J-Zo(y,B)[se]))/2;k.push(t(d(P),d(X,1),[Y,oe*Q,M?1:0,p(g?Ux:Vx,y+(b<0?6:0))],[Q,1,1.2,g?l(Y,A[2])*(M?.62:1):M?.5:1]))}w.push(k)}for(let E=0;E+1<w.length;E++){if(!g&&E===1)continue;let T=g&&E===w.length-2?b>0:b>0!=!!g;for(let M=0;M<m;M++)u(w[E][M],w[E+1][M],w[E+1][M+1],w[E][M+1],T)}}function h(b,y,g,S,w,{r:i=.004,caps:E=[1,1],shade:T=()=>1,h:M=null}={}){let k=e?1:2,_=4*(k+1),D=[],B=[];for(let P=0;P<=y;P++)B.push(g(P/y));let H=0,A=B.map(([P,V],X)=>{let Y=B[Tt(0,X-1)][0],oe=B[Kt(y,X+1)][0],Q=oe.clone().sub(Y).normalize(),J=V.clone().addScaledVector(Q,-V.dot(Q)).normalize();return[P,Q,J,Q.clone().cross(J)]}),R=B.reduce((P,V,X)=>P+(X?V[0].distanceTo(B[X-1][0]):0),0),L=(P,V)=>{let[X,Y,oe,Q]=A[P],[J,se]=M?M(P/y):[S,w],te=[],ne=Kt(i,J*.8,se*.8),K=V?ne*.45:0;for(let U=0;U<4;U++)for(let I=0;I<=k;I++){let N=(U+I/k)*Ps/2,W=[1,-1,-1,1][U],q=[1,1,-1,-1][U],O=x0(N),F=Pa(N),j=W*(J-ne-K)+O*ne,ee=q*(se-ne-K)+F*ne,ae=X.clone().addScaledVector(oe,j).addScaledVector(Q,ee),ie=oe.clone().multiplyScalar(O).addScaledVector(Q,F).addScaledVector(Y,V*.8).normalize();te.push(t(d(ae),d(ie,1),[H-R/2,j,ee,b],[J,se,R/2,T(ae,ie)]))}return te},C=Kt(.0035,R/y*.3);for(let P=0;P<=y;P++)if(P&&(H+=B[P][0].distanceTo(B[P-1][0])),P===0&&E[0])D.push(L(0,-1)),A[0][0]=A[0][0].clone().addScaledVector(A[0][1],C),D.push(L(0,0));else if(P===y&&E[1]){let V=A[y][0].clone();A[y][0]=V.clone().addScaledVector(A[y][1],-C),D.push(L(y,0)),A[y][0]=V,D.push(L(y,1))}else D.push(L(P,0));for(let P=0;P+1<D.length;P++)for(let V=0;V<_;V++)u(D[P][V],D[P][(V+1)%_],D[P+1][(V+1)%_],D[P+1][V]);for(let P of[0,1])if(E[P]){let V=D[P?D.length-1:0],[X,Y]=A[P?y:0],oe=Y.clone().multiplyScalar(P?1:-1),Q=t(d(X),d(oe,1),[(P?1:-1)*R/2,0,0,b],[S,w,R/2,T(X,oe)]);for(let J=0;J<_;J++)P?n.push(Q,V[J],V[(J+1)%_]):n.push(Q,V[(J+1)%_],V[J])}}let x=it(0,0,1),v=it(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=b.length-1,g=i=>{let E=Kt(y-1e-6,i*y),T=zl(E),M=E-T,k=D=>b[Tt(0,Kt(y,D))];return[0,1].map(D=>Cm(k(T-1)[D],k(T)[D],k(T+1)[D],k(T+2)[D],M))},S=i=>.026+.012*Tt(0,Kt(1,(Fo(i)-.8)/.3)),w=i=>{let E=g(Tt(0,i-.01)),T=g(Kt(1,i+.01)),M=Ws(T[0]-E[0],T[1]-E[1]);return[-(T[1]-E[1])/M,(T[0]-E[0])/M]};h(p(Lm,0),e?40:70,i=>{let E=g(i),T=w(i),M=S(E[0]);return[it(E[0]+T[0]*M,E[1]+T[1]*M,0),x]},.0175,.03,{r:.006,h:i=>[.0175+.002*Tt(0,Fo(i-.5)*2-.93)/.07,S(g(i)[0])]});for(let i of[1,-1])h(p(Lm,i>0?1:2),9,E=>{let T=i>0?1:0,M=E*5.9+.05,k=On(T,M);return[it(k[0]-i*(.04-.006*E),k[2]+.012*(1-E),0),x]},.023,.016,{r:.004,shade:E=>l(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,y)=>{let g=El(b);h(p(Rm,y),e?18:30,S=>{let w=S*2-1,i=Fo(w)*5.88,E=g0(g,i,Nr+.0085);if(i<.9){let T=g0(g,.9,Nr+.0085);E.y=Tt(E.y,T.y)}return E.z*=Gx(w)||1,Fo(w)<.02&&(E.z=0),[E,it(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:S=>l(S.x,S.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,y],g)=>{let S=w=>-.0585+.078*w*w+.002*Pa(g*2.1);h(p($x,g),e?6:12,w=>{let i=(w*2-1)*y;return[it(i+.008*Pa(g*3),S(i),b*(1-.1*(i/y)**2)),x]},.048,.0065,{r:.0035,shade:(w,i)=>l(w.x,w.y+.03)*(i.y<-.3?.5:1)*(1-.22*Tt(0,(Fo(w.z)-.2)/.06))})});for(let b of[1,-1])h(p(Rm,b>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,S=El(g),w=3,i=6;for(let T=0;T<18;T++){let M=(w+i)/2;On(S,M)[2]<.029?w=M:i=M}let E=g0(S,w,Nr+.021);return E.y=.029,E.z*=b,[E,v]},.0125,.0065,{r:.003,shade:y=>l(y.x,y.y)});for(let b of[1,-1]){let y=El(b*bo.x),g=4,S=6;for(let i=0;i<18;i++){let E=(g+S)/2;On(y,E)[2]<bo.y?g=E:S=E}let w=g0(y,g,Nr+.004).z;h(p(Hm,b>0?1:0),12,i=>[it(b*bo.x,bo.y+.003*x0((i-.5)*Ps),(i*2-1)*w),it(1,0,0)],bo.w,bo.t,{r:.006,shade:(i,E)=>(E.y<-.3?.42:1)*(1-.34*Tt(0,(Fo(i.z)-.28)/.13))});for(let i of[1,-1]){let E=Fs(b*bo.x);h(p(Hm,2+(b>0?2:0)+(i>0?1:0)),6,T=>{let M=T*Ps/2,k=E[2]-bo.y-.012;return[it(b*bo.x,bo.y+bo.t+.004+k*(1-x0(M))*.92,i*(w-.004-.07*(1-Pa(M))+.01*T)),it(1,0,0)]},.0095,.009,{r:.003,h:T=>[.0095,.007+.009*Pa(T*Ps)],shade:()=>.86})}}for(let b of[1,-1]){let y=(g,S,w)=>{let i=g,E=Zo(6,i),T=Os(i,5.9),M=Ws(T.x,T.z)||1,k=it(T.x/M,0,T.z/M);return it(E[0]+k.x*S,E[2]+w,Tt(.012,E[1]+k.z*S)*b)};h(p(Am,b>0?0:1),e?30:54,g=>{let S=Os(g,5.9),w=Ws(S.x,S.z)||1;return[y(g,-.0145,.0275),it(S.x/w,.12,b*S.z/w)]},.0295,.0265,{r:.007,shade:(g,S)=>{let w=S.z*b<-.3;return S.y<-.4?.5:w?.74:1}}),h(p(jx,b>0?0:1),e?30:54,g=>{let S=Os(g,5.8),w=Ws(S.x,S.z)||1;return[y(g,.0065,-.0165),it(0,1,0).addScaledVector(it(S.x/w,0,b*S.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,S)=>S.y<-.4?.72:1})}for(let[b,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let S=e?5:9,w=e?4:8,i=M=>Tt(.003,Fs(b*M)[1]-.03),E=(M,k)=>Fs(b*M)[2]+.03+.008*(1-k*k),T=[];for(let M=0;M<=S;M++){let k=y+(g-y)*M/S,_=[];for(let D=0;D<=w;D++){let B=D/w*2-1,H=M===0?.035*(1-B*B):.035*(1-B*B)*(1-M/S)**2;_.push(t(d(it(b*(k+H),E(k,B),B*i(k))),d(it(0,1,.06*B).normalize(),1),[b*(k+H),B*i(k),0,p(Dm,b>0?0:1)],[i(k),1,1.3,1-.3*Tt(0,Fo(B)-.72)/.28]))}T.push(_)}for(let M=0;M<S;M++)for(let k=0;k<w;k++)u(T[M][k],T[M][k+1],T[M+1][k+1],T[M+1][k],b<0);h(p(Dm,b>0?2:3),e?6:12,M=>{let k=M*2-1;return[it(b*(y+.035*(1-k*k)),E(y,k)-.01,k*(i(y)+.006)),v]},.0125,.007,{r:.004,shade:(M,k)=>k.y<-.3?.5:.95})}for(let b of[1,-1]){let g=Fs(.15),S=g[2]+.054,w=b*(g[1]-.016);h(p(Am,b>0?2:3),4,E=>[it(.15+(E-.5)*.17,S+.0045,w),x],.023,.0085,{r:.005});let i=E=>{let T=(E-.5)*1.36*Ps;return it(.15+.024*Pa(T)*(1+.1*Fo(E-.5)*2),S+.052-.03*x0(T),w)};h(p(Bm,0),e?9:16,E=>[i(E),x],.0052,.0046,{r:.0044}),h(p(Bm,1),2,E=>[it(.15,S+.008+.016*E,w),x],.0064,.0064,{r:.006})}return o()}var Wm=`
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
`;var ct={c:{value:new Z(0,.02,0)},axis:{value:new De(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Fm(e,t={value:.02}){ct.level=t,e.then(n=>{ct.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let s of n.polygon)for(let a of n.polygon){let c=a[0]-s[0],d=a[1]-s[1],u=c*c+d*d;u>o&&(o=u,r=[c,d])}ct.axis.value.set(r[0],r[1]).normalize(),ct.ready=!0}).catch(()=>{})}var Fa=e=>2*Math.PI/e;function Nm(e,t=ct.level.value){ct.heave.value=t-.02+.02*Math.sin(e*Fa(4.3))+.008*Math.sin(e*Fa(3.1)+1.3),ct.roll.value=.021*Math.sin(e*Fa(4.7)+.7)+.009*Math.sin(e*Fa(3.3)),ct.pitch.value=.012*Math.sin(e*Fa(3.9)+2)+.005*Math.sin(e*Fa(5)+.4)}function Om(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&zm(t),r={value:t.matrixWorld.clone().invert()},s=e.onBeforeCompile;e.onBeforeCompile=a=>{s&&s.call(e,a),Object.assign(a.uniforms,{uBoatC:ct.c,uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=ct.level);let c=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=c+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Tm:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=c+(n?"":ra+Wm)+a.fragmentShader.replace("#include <opaque_fragment>",(o?km:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:In,cos:y0,PI:Jx,abs:Is,min:Im,max:qm}=Math,yn=(e,t,n)=>new Z(e,t,n),Tl=Jx*2,Gn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},wn={t:.335,w:.083,y:[.118,.283]},qn={t:.372,w:.078,y:[.34,.418]},xr={r:.086,top:.876,foot:-1.25},Or={r:.097,top:.868,tie:.735},kl={s:.092,t:.052,foot:-1.15},Ao={s:.128,w:.04,y:[.04,.116],t:.7},Gm=200,_l=150,Rl=100,eg=()=>{let e=[],[t,n]=Gn.s,o=29,r=t,s=Array.from({length:o},(d,u)=>.15+.062*rr(u+3)),a=Array.from({length:o-1},(d,u)=>.007+.01*rr(u+71)),c=(n-t-a.reduce((d,u)=>d+u,0))/s.reduce((d,u)=>d+u,0);return s.forEach((d,u)=>{e.push({s:r+d*c/2,w:d*c/2,k:u}),r+=d*c+(a[u]||0)}),e};function Vm(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:s}=na(yn(1,1,1),e,Gm),[a,c]=xt.centre,[d,u]=xt.axis,p=yn(d,0,u),l=yn(-u,0,d),m=yn(0,1,0),f=(y,g,S)=>yn(a+d*y-u*g,S,c+u*y+d*g),h=1;for(let y of[-1,1])t(h++,f(Gn.s[0]+.035,y*wn.t,(wn.y[0]+wn.y[1])/2),f(Gn.s[1]-.04,y*wn.t,(wn.y[0]+wn.y[1])/2),m,(wn.y[1]-wn.y[0])/2,wn.w,{rows:14,r:.012,dark:(g,S)=>g>.02?.62:S*y>0?.8:.92});h=10;for(let{s:y,w:g,k:S}of eg()){let w=T=>rr(S*7+T)-.5,i=Gn.top-Gn.thick/2+.004*w(1),E=Gn.t;t(h++,f(y+.006*w(2),-E+.02*w(3),i+.003*w(4)),f(y-.006*w(2),E+.02*w(5),i-.003*w(4)),p,g,Gn.thick/2,{rows:9,r:.009,dark:(T,M,k,_)=>Is(k)>E-.014?.5:(Is(_)>.5?.5:1)*(M>0?.55:1)*(1-.3*qm(0,Im(1,(Is(k)-.25)/.05)))})}h=50;for(let y of[-1,1]){let g=y<0?.42:-.36,S=(qn.y[0]+qn.y[1])/2;for(let[w,i]of[[Gn.s[0]-.012,g-.004],[g+.004,Gn.s[1]+.012]]){let E=rr(h*3)-.5;t(h++,f(w,y*qn.t+.006*E,S),f(i,y*qn.t-.006*E,S+.003*E),l,qn.w,(qn.y[1]-qn.y[0])/2,{rows:16,r:.013,dark:(M,k)=>k>.01?.66:1});let T=Math.round((i-w)/.85);for(let M=0;M<T;M++)n(f(w+(i-w)*(M+.5)/T+.05*(rr(h*5+M)-.5),y*qn.t,qn.y[1]-6e-4),m,h*9+M-450)}}h=60;for(let y of[-1,1])for(let g of[-1,1])t(h++,f(y*xt.end[0],g*xt.end[1],kl.foot),f(y*xt.end[0],g*xt.end[1],wn.y[0]+.004),p,kl.s,kl.t,{rows:6,r:.012,dark:(S,w,i)=>i>.52?.62:1});for(let y of[-1,1])t(h++,f(y*Ao.s,-Ao.t-.012*y,(Ao.y[0]+Ao.y[1])/2),f(y*Ao.s,Ao.t-.01*y,(Ao.y[0]+Ao.y[1])/2),p,Ao.w,(Ao.y[1]-Ao.y[0])/2,{rows:9,r:.01,dark:(g,S,w)=>Is(w)<.44?.52:1});let x=60;for(let y of[-1,1])for(let g of[-1,1])n(f(y*(Ao.s+Ao.w-4e-4),g*xt.middle,.078),p.clone().multiplyScalar(y),x++);h=Rl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(h++,f(0,y*xt.middle,xr.foot),f(v[g][0],y*xt.middle+v[g][1],xr.top-.02*g),p,xr.r,xr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(S,w,i)=>{let E=(xr.foot+xr.top)/2+i;return E<.42&&E>.1&&w*y<0?.74:1}}));let[z,b]=xt.mooring;t(h++,f(z,b,xr.foot),f(z-.004,b+.006,Or.top),p,Or.r,Or.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,S)=>{let w=(xr.foot+Or.top)/2+S;return Is(w-Or.tie+.03)<.075?.66:1}});{let g=e?40:76,S=e?5:8,w=Or.r*.985+.0135*.82,i=2.62,E=Math.atan2(.48-b,2.645-z),T=[],M=0,k=null,_=null;for(let H=0;H<=g;H++){let A=H/g,R=E-A*i*Tl,L=yn(z+y0(R)*(w+.004*In(A*40)),b+In(R)*(w+.004*In(A*40)),Or.tie-.003-A*i*.0135*1.92+.004*In(R*2+1));T.push(L)}{let H=T[g],A=E-i*Tl,R=yn(y0(A),In(A),0),L=yn(In(A),-y0(A),0);for(let C=1;C<=10;C++){let P=C/10;T.push(H.clone().addScaledVector(R,.016*In(P*2.4)).addScaledVector(L,.04*In(P*1.6)).add(yn(0,0,-.19*P*(.45+.55*P))))}}let D=[];T.forEach((H,A)=>{let R=f(H.x,H.y,H.z),L=T[Im(A+1,T.length-1)],C=T[qm(A-1,0)],P=f(L.x,L.y,L.z).sub(f(C.x,C.y,C.z)).normalize(),V=yn(0,0,0);_=(_||m.clone()).addScaledVector(P,-(_||m).dot(P)).normalize(),V.crossVectors(P,_),k&&(M+=R.distanceTo(k)),k=R;let X=A===T.length-1,Y=A>T.length-3?1.22:1;for(let oe=0;oe<S;oe++){let Q=oe/S*Tl,J=_.clone().multiplyScalar(y0(Q)).addScaledVector(V,In(Q));D.push(o(R.clone().addScaledVector(J,.0135*(X?.55:Y)),J,[M,Q,0,_l],[.0135,.0135,1,A<g?.86:1]))}});for(let H=0;H+1<T.length;H++)for(let A=0;A<S;A++){let R=D[H*S+A],L=D[H*S+(A+1)%S],C=D[(H+1)*S+A],P=D[(H+1)*S+(A+1)%S];r.push(R,L,C,L,P,C)}let B=(T.length-1)*S;for(let H=1;H+1<S;H++)r.push(D[B],D[B+H+1],D[B+H])}return s()}var tg=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Gm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${_l-.5}&&id<${_l+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Rl-.5}&&id<${Rl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function Um(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+kf+ra+tg+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function $m(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let s=e.matrixWorld.elements;if(Math.abs(s[1])+Math.abs(s[9])+Math.abs(s[4])+Math.abs(s[6])>.001||s[5]<=0)return;let a=1.538,c=.31,d=a+c,u=0;for(let p=0;p<o.count;p++){let l=o.getY(p)*s[5]+s[13];if(l>d||l<a-.002)continue;let m=o.getX(p)*s[0]+o.getZ(p)*s[8]+s[12],f=o.getX(p)*s[2]+o.getZ(p)*s[10]+s[14],h=a-t(m,f)+.045;if(!(h<=0||h>.61)){if(o.setY(p,o.getY(p)-h*(d-l)/(c*s[5])),r){let x=r.getX(p),v=r.getY(p)/(1+h/c),z=r.getZ(p),b=1/Math.max(1e-4,Math.sqrt(x*x+v*v+z*z));r.setXYZ(p,x*b,v*b,z*b)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function jm(e,t,n,o,r,s){let a=e.position,c=e._root3q,d=o.elements,u=a.array,p=c.array;if(!(u instanceof Int16Array&&a.normalized&&p instanceof Int16Array))return()=>null;let l=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,m=a.offset||0,f=n.x/32767,h=n.y/32767,x=n.z/32767,v=d[0]/32767,z=d[5]/32767,b=d[10]/32767,y=r<=2.04?[2.04]:[1,4,8];function g(S,w,i,E,T,M,k){for(let _=S;_<w;_++){let D=t[_],B=t[_+1];if(D===B)continue;let H=p[D*4+3]*(8/32767);if(!H)continue;let A=d[12]+p[D*4]*v,R=d[13]+p[D*4+1]*z,L=d[14]+p[D*4+2]*b,C=(p[4*D]+32768>>11)*32+(p[4*D+2]+32768>>11),P=i[C];if(!P){P=new Float64Array(2+y.length*4);for(let te=0;te<P.length;te+=2)P[te]=1/0,P[te+1]=-1/0;i[C]=P,P.number=E.push(P)-1}k[_-S]=P.number,T[0]=Math.min(T[0],A),T[2]=Math.min(T[2],L),M[0]=Math.max(M[0],A),M[2]=Math.max(M[2],L);let V=0,X=0,Y=0,oe=0,Q=0,J=0;for(let te=D*l+m,ne=B*l+m;te<ne;te+=l){let K=u[te],U=u[te+2];V=Math.min(V,K),X=Math.max(X,K),Y=Math.min(Y,U),oe=Math.max(oe,U);let I=u[te+1];Q=Math.min(Q,I),J=Math.max(J,I)}let se=h*Math.min(1,H);P[0]=Math.min(P[0],R+Q*se),P[1]=Math.max(P[1],R+J*se);for(let te=0;te<y.length;te++){let ne=Math.min(H,y[te]),K=2+te*4;P[K]=Math.min(P[K],A+V*f*ne),P[K+1]=Math.max(P[K+1],A+X*f*ne),P[K+2]=Math.min(P[K+2],L+Y*x*ne),P[K+3]=Math.max(P[K+3],L+oe*x*ne)}}}return(S,w)=>{let i=[],E=y.map(()=>[]),T=[1/0,0,1/0],M=[-1/0,0,-1/0],k=new Uint16Array(w-S);g(S,w,[],i,T,M,k);for(let _ of i)for(let D=0;D<y.length;D++){let B=new at,H=2+D*4;B.min.set(_[H]-.39,_[0]-.19,_[H+2]-.39),B.max.set(_[H+1]+.39,_[1]+.02,_[H+3]+.39),E[D].push(B)}return{min:T,max:M,groups:E,knobs:s,tileOf:k}}}var Km={path_shale:.08,path_grass:.07,rod_fittings:.08},qs=[],Al=new Eo;function Xm(e){return qs.length=0,e.traverse(t=>{t.isMesh&&Km[t.name]&&qs.push(t)}),qs}function og(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Al.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),Al.center.distanceTo(t)-Al.radius>Km[e.name]*n}function Ym(e,t,n,o=()=>null,r=()=>[],s=null,a=()=>null,c=()=>null){let d=new Pe,u=new co,p=[],l=new Pe,m=new co,f=new Z,h=new De,x=0,v=[];function z(E,T,M,k){let _=v[x-1]||={at:new Pe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return T&&_.look&&_.at.equals(E)&&_.block===M&&_.bank===k&&(!M||M.solid)||(_.n++,_.at.copy(E),_.look=T,_.block=M,_.bank=k),_.n}let b=Ri(new Pe);function y(){for(;p.length;)p.pop().isolaOccluded=!1}function g(E,T=!1){if(s)for(let M of s.bodies)M.mesh.isolaRanges=!T&&E>0&&M.shown?.[E-1]||null;for(let M of t)M.mesh.isolaRanges=E>0&&M.runs?.[E-1]?.live?M.runs[E-1]:null}let S=e.onBeforeRender,w=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(E,T,M){S.apply(this,arguments),x++;let k=n.bladeView!==!1&&!n.lodRangeOff&&M.isPerspectiveCamera&&!M.isArrayCamera;k&&u.setFromProjectionMatrix(d.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let _=k&&n.houseHides!==!1?o(M):null,D=k&&n.bankHides!==!1?c(M):null,B=D?_?{hides:L=>D.hides(L)||_.hides(L)}:D:_,H=k&&s?a(M):null,A=z(d,k,_,D);for(let L of t){let{mesh:C,c:P,width:V}=L;if(!P.cells)continue;let X=(L.runs||=[])[x-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(X.live=!n.lodRangeOff,!X.live||!C.visible||C.isolaOccluded)continue;let Y=P.cells.groups[V];(X.sight!==A||X.boxes!==Y||X.culled!==C.frustumCulled||!ru(X.pass,L.pass))&&(au(L,Y,k&&C.frustumCulled?u:null,C.frustumCulled?B:null,X),X.sight=A,X.boxes=Y,X.culled=C.frustumCulled,X.pass=L.pass),!X.count&&k&&C.frustumCulled&&(C.isolaOccluded=!0,p.push(C))}let R=null;if(s)for(let L of s.bodies){let{mesh:C}=L,P=L.shown||=[];k&&L.frame&&L.frame!==R&&(R=L.frame,m.setFromProjectionMatrix(l.copy(L.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(f.setFromMatrixPosition(M.matrixWorld).applyMatrix4(L.frame),f.grain=iu.px/(.5*M.projectionMatrix.elements[5]*E.getDrawingBufferSize(h).y)):f.grain=0),k&&C.userData.early&&C.visible&&C.onBeforeRender(E,T,M);let V=k&&n.bodyRuns!==!1&&C.visible&&!C.isolaOccluded?s.pass(L,x-1,L.frame?m:u,L.indoors?H:L.house&&_?.solid?n.houseSelf===!1?null:_.self||null:_,L.frame?f:null,H||_&&!_.solid?0:A):null;P[x-1]=V,V&&!V.count&&(C.isolaOccluded=!0,p.push(C))}if(k&&qs.length&&E?.getDrawingBufferSize&&n.faint!==!1){f.setFromMatrixPosition(M.matrixWorld);let L=.5*Math.abs(M.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(h).y);for(let C of qs)C.visible&&!C.isolaOccluded&&og(C,f,L)&&(C.isolaOccluded=!0,p.push(C))}if(_?.solid)for(let{mesh:L,drift:C}of r())L.visible&&!L.isolaOccluded&&L.geometry.boundingBox&&_.hides(b.local(L,C))&&(L.isolaOccluded=!0,p.push(L));g(x,!0)},e.onAfterShadows=function(){y(),g(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{y(),x=0,g(0)}}var Gs=-3.52,Zm=.812,w0=.28,ng=.015,{abs:rg,floor:Qm,max:ag,min:Jm,round:eh}=Math;function sg(e){let t=ht.x[0]+.12,n=ht.x[1]-.12,o=Jm(Gs-ht.z[0],ht.z[1]-Gs)-.12,r=eh((n-t)/w0),s=eh((o-.06)/w0),a=new Z,c=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(s+1)).fill(1/0));for(let[p,l]of e)for(let m=0;m<p.count;m++){a.fromBufferAttribute(p,m).applyMatrix4(l);let f=rg(a.z-Gs),h=Qm((a.x-t)/w0),x=Qm((f-.06)/w0),v=a.y+Zm*f,z=u[a.z>Gs?1:0];for(let b of[h,h+1])for(let y of[x,x+1])b>=0&&b<=r&&y>=0&&y<=s&&(z[y*(r+1)+b]=Jm(z[y*(r+1)+b],v))}return u.forEach((p,l)=>{let m=c.length/3,f=0;for(let h of p)h<1/0&&(f=ag(f,h));if(f)for(let h=0;h<=s;h++)for(let x=0;x<=r;x++){let v=p[h*(r+1)+x],z=.06+(o-.06)*h/s;if(c.push(t+(n-t)*x/r,(v<1/0?v:f-.25)-Zm*z-ng,Gs+(l?z:-z)),x&&h){let b=m+h*(r+1)+x;d.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:c,index:d}}function th(e,t,n){let o=new Pe().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let p=u.material?.name,l=u.isMesh&&u.geometry.attributes.position;l&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(l.array||l.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([l,o.clone().multiply(u.matrixWorld)]))});let{pos:s,index:a}=sg(r);if(!a.length)return null;let c=new je;c.setAttribute("position",new $e(s,3)),c.setAttribute("normal",new $e(s.map((u,p)=>p%3===1?1:0),3)),c.setIndex(a);let d=new He(c,new Et({color:3809557,side:Ye}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var ig=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:s},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+s*(s>0?t.z:n.z)+a>=1e-6),Ll=128,ah=2400,oh=2;function cg(e,t=ah){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var lg=new Pe;function nh(e,t,n,o=e.geometry.attributes.position,r=null){let s=(r?lg.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,c=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,p=o.normalized?c instanceof Int16Array?1/32767:c instanceof Uint16Array?1/65535:c instanceof Int8Array?1/127:1/255:1,l=[];for(let m=0;m<a;m+=Ll*3){let f=new at,{min:h,max:x}=f;for(let v=m,z=Math.min(a,m+Ll*3);v<z;v++){let b=(t?t[v]:v)*d+u,y=c[b]*p,g=c[b+1]*p,S=c[b+2]*p,w=s[0]*y+s[4]*g+s[8]*S+s[12],i=s[1]*y+s[5]*g+s[9]*S+s[13],E=s[2]*y+s[6]*g+s[10]*S+s[14];w<h.x&&(h.x=w),w>x.x&&(x.x=w),i<h.y&&(h.y=i),i>x.y&&(x.y=i),E<h.z&&(h.z=E),E>x.z&&(x.z=E)}l.push(f.expandByScalar(n))}return l}function sh(){let e=[],t=new WeakSet,n=[],o={};function r(l,m=.02,f=!1){if(t.has(l)||!cg(l,f||l.userData.houseWarp?1:ah))return null;t.add(l),l.updateWorldMatrix(!0,!1);let h=l.geometry,x=new Map,v=l.matrixWorld.clone(),z=f?.isMatrix4?n.find(y=>y.equals(f))||n[n.push(f.clone())-1]:null;for(let y of new Set([h.index,l.userData.lod?.near,l.userData.lod?.far,...(l.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=nh(l,y?y.array:null,m,void 0,z),S=new at;for(let w of g)S.union(w),z&&(w.room=!0,w.slack=Math.max(0,m-.02));x.set(y||o,{boxes:g,all:S,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:h.attributes.position.count})}let b={mesh:l,g:h,at:v,levels:x,runs:[],stray:m,indoors:!!f,frame:z,house:!!l.userData.houseWarp,own:l.onBeforeRender!==Qr.prototype.onBeforeRender&&!l.userData.early,most:Math.max(...[...x.values()].map(y=>y.boxes.length))};return e.push(b),b}function s(l,m=null){let f=e.find(z=>z.mesh===l),h=l.userData.lod,x=l.geometry.attributes.position;if(!f||!h||!f.at.equals(l.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let z of[h.near,h.far,...(h.fine||[]).map(b=>b.index)])if(z?.array&&!f.levels.has(z)){let b=nh(l,z.array,f.stray,v,f.frame),y=new at;for(let g of b)y.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(z,{boxes:b,all:y,bytes:z.array.BYTES_PER_ELEMENT,count:z.count}),b.length>f.most&&(f.most=b.length,f.runs.length=0)}}}function a(l,m,{whole:f,ranges:h,boxes:x,levels:v},z){let b=e.find(S=>S.mesh===l);if(!b||!b.frame||b.own||!b.levels.has(l.geometry.index))return!1;let y=[],g=new at;for(let S=0;S<x.length;S+=6){let w=new at;w.min.fromArray(x,S),w.max.fromArray(x,S+3),w.expandByScalar(b.stray),w.room=!0,w.slack=Math.max(0,b.stray-.02),y.push(w),g.union(w)}return b.levels.set(m,{boxes:y,all:g,bytes:m.array.BYTES_PER_ELEMENT,count:f,ranges:h,levels:v,errors:z}),y.length>b.most&&(b.most=y.length,b.runs.length=0),l.geometry.setIndex(m),l.geometry.setDrawRange(0,f),!0}let c={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(l,m,f,h,x=null,v=0){let{mesh:z,g:b,at:y}=l,g=z.geometry===b?l.levels.get(b.index||o):null;if(!g||!z.frustumCulled||!y.equals(z.matrixWorld))return null;let{count:S}=g,w=l.runs[m]||={starts:new Int32Array(l.most),counts:new Int32Array(l.most),count:0,drawn:0},i=Math.max(0,b.drawRange.start),E=Math.min(S,i+b.drawRange.count),T=x?x.grain:0;return v&&w.sight===v&&w.level===g&&w.block===h&&w.grain===T&&w.from===i&&w.upto===E?w.said:(w.sight=v,w.level=g,w.block=h,w.grain=T,w.from=i,w.upto=E,w.said=u(l,g,w,f,h,x,i,E))}function u(l,m,f,h,x,v,z,b){let{boxes:y,bytes:g}=m;if(f.count=f.drawn=0,!h.intersectsBox(m.all))return f;let S=ig(h,m.all);if(x?.apart?.(m.all)&&(x=null),l.own)return y.some(M=>(S||h.intersectsBox(M))&&!(x&&x.hides(M)))?null:c;if(m.ranges){let{ranges:M,levels:k,errors:_}=m,D=0,B=-1;for(let H=0;H<y.length;H++){let A=y[H];if(!(S||h.intersectsBox(A))||x&&x.hides(A))continue;let R=0;if(v){let P=Math.max(A.min.x-v.x,0,v.x-A.max.x),V=Math.max(A.min.y-v.y,0,v.y-A.max.y),X=Math.max(A.min.z-v.z,0,v.z-A.max.z),Y=Math.sqrt(P*P+V*V+X*X)*v.grain;for(;R<_.length&&_[R]<=Y;)R++}let L=M[(H*k+R)*2],C=M[(H*k+R)*2+1];C&&(L===B?f.counts[D-1]+=C:(f.starts[D]=L*g,f.counts[D++]=C),B=L+C,f.drawn+=C)}return f.count=D,f}let w=Ll*3,i=0,E=-oh-2,T=0;for(let M=Math.floor(z/w),k=Math.min(y.length,Math.ceil(b/w));M<k;M++){if(!(S||h.intersectsBox(y[M]))||x&&x.hides(y[M]))continue;let _=Math.max(z,M*w),D=Math.min(b,(M+1)*w);i&&M-E<=oh+1?f.counts[i-1]+=D-T:(f.starts[i]=_*g,f.counts[i++]=D-_),E=M,T=D}f.count=i;for(let M=0;M<i;M++)f.drawn+=f.counts[M];return f}return{add:r,boxesNow:l=>e.find(f=>f.mesh===l&&!f.frame)?.levels.get(l.geometry.index||o)?.boxes||null,has:l=>e.some(m=>m.mesh===l),levelsOf:s,graded:a,pass:d,bodies:e}}var rh={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Na(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(rh[e.name])return rh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:b0,atan2:S0,ceil:ih,cos:Hl,floor:Vs,max:Us,min:fg,PI:Dl,sin:Bl,sqrt:ch}=Math,M0=(e,t)=>ch(e*e+t*t),Lo=300,Oa=.5,ug=84,gr=ih(ug/Oa),dg=.06,mg=.1,Cl=.06,hg=0;function lh(e,t=.02){let{N:n,x0:o,z0:r,cw:s,ch:a,h:c}=e,d=new Float32Array(Lo*gr),u=new Float32Array(Lo),p=NaN,l=0,m=0,f=0,h=2*Dl/Lo,x=0,v=!0,z=0,b=new Float64Array(n*n).fill(-9);for(let M=0;M<n-1;M++)for(let k=0;k<n-1;k++){let _=M*n+k;b[_]=fg(c[_],c[_+1],c[_+n],c[_+n+1])}let y=new Float64Array(gr),g=new Float64Array(gr),S=new Int32Array(Lo);function w(M){S[M]=z;let k=n-1,_=t+dg,D=Hl(f+M*h),B=Bl(f+M*h),H=-1/0,A=v,R=0;for(let L=0,C=M*gr;L<gr;L++,C++){let P=y[L],V=Vs((p+D*P-o)/s-.5),X=Vs((m+B*P-r)/a-.5),Y=V<0||X<0||V>=k||X>=k?-9:b[X*n+V];if(Y<_)H=-1/0,A=!1;else{let oe=(Y-mg-l)/g[L];oe>H&&(H=oe),A&&(R=g[L])}d[C]=H}u[M]=R}function i(M){if(!(M.y<t-.2))return!1;if(b0(M.x-p)+b0(M.y-l)+b0(M.z-m)<Cl)return!0;p=M.x,l=M.y,m=M.z,z=++hg;let k=o+n*s,_=r+n*a;if(x=Vs(M0(Us(o-p,0,p-k),Us(r-m,0,m-_))/Oa)*Oa,v=x<4,f=-Dl,h=2*Dl/Lo,!v){let D=S0((r+_)/2-m,(o+k)/2-p),B=Hl(D),H=Bl(D),A=0;for(let R of[o-p,k-p])for(let L of[r-m,_-m])A=Us(A,b0(S0(B*L-H*R,B*R+H*L)));f=D-A,h=2*A/(Lo-1)}for(let D=0;D<gr;D++)y[D]=x+(D+.5)*Oa,g[D]=x+(D+1)*Oa;return!0}function E(M){return M.bank>>1!==z&&(M.bank=z*2+(T(M)?1:0)),(M.bank&1)===1}function T({min:M,max:k}){let _=Us(M.x-p,0,p-k.x),D=Us(M.z-m,0,m-k.z),B=M0(_,D)-Cl,H=Vs((B-x)/Oa)-2;if(H<0||H>=gr)return!1;let A=(M.x+k.x)/2-p,R=(M.z+k.z)/2-m,L=S0(R,A),C=M0(k.x-M.x,k.z-M.z)/2,P=M0(A,R);if(P<2*C)return!1;let V=C/ch(P*P-C*C),X=P+C,Y=(k.y-l+Cl)/B,oe=v?L-f:S0(Bl(L-f-h*Lo/2),Hl(L-f-h*Lo/2))+h*Lo/2,Q=Vs((oe-V)/h)-1,J=ih((oe+V)/h)+1;if(!v&&(Q<0||J>=Lo))return!1;for(let se=Q;se<=J;se++){let te=(se%Lo+Lo)%Lo;if(S[te]!==z&&w(te),!(d[te*gr+H]>Y)||u[te]&&X>u[te]-1)return!1}return!0}return{from:i,hides:E}}var fh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],pg=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],vg=[7,4,9,9,4,11,4,0,11,11,0,13],E0=[fh,pg,vg];function uh(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function dh(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let s=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let f=m*48,h=o[f];for(let v=1;v<48;v++)if(o[f+v]!==h+fh[v])return null;let x=Math.min(4095,Math.max(0,t(h)*4096|0));s[m]=x<<16|m}s.sort();for(let m=0;m<r;m++)a[m]=t(o[(s[m]&65535)*48]);let c=uh(a,n),d=c/48,u=[],p=0;for(let m of E0)u.push(p),p+=d*m.length;let l=new o.constructor(p);for(let m=0;m<d;m++){let f=o[(s[m]&65535)*48];E0.forEach((h,x)=>{for(let v=0;v<h.length;v++)l[u[x]+m*h.length+v]=f+h[v]})}return e.setIndex(new e.index.constructor(l,1)),{split:c,seeds:a,at:u}}function Pl(e,{split:t,seeds:n,at:o},r,s,a){let c=uh(n,r)/48,d=a?2:Math.min(2,Math.floor(s)),u=E0[d].length,p=d<2&&c*48===t?Math.floor(c*(s-d)):0;e.setDrawRange(o[d]+p*u,(c-p)*u+(p?p*E0[d+1].length:0))}function mh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let p=0;p<o;p++)r[p]=t(n[p*3]);let s=4096,a=new Uint32Array(s+1),c=p=>Math.min(s-1,Math.max(0,p*s|0));for(let p=0;p<o;p++)a[c(r[p])+1]++;for(let p=0;p<s;p++)a[p+1]+=a[p];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let p=0;p<o;p++){let l=a[c(r[p])]++;d[l*3]=n[p*3],d[l*3+1]=n[p*3+1],d[l*3+2]=n[p*3+2],u[l]=r[p]}return e.setIndex(new we(d,1)),u}var hh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Ia=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function ph({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let s={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,c=null,d=e,u=n,p=null,l=0;function m(x,v,z=!1){let b=x.geometry.index.count;if(p=z?dh(x.geometry,v,e):null,c=p?null:mh(x.geometry,v),a=x,f(d,u),p){let y=null,g=x.geometry;x.onBeforeShadow=()=>{y={...g.drawRange},Pl(g,p,d,1,!0)},x.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/b*100).toFixed(0)} %`)}function f(x,v,z=!1){s.uLeafKeep.value=x,s.uLeafScale.value=v,p?Pl(a.geometry,p,x,l,z):a&&a.geometry.setDrawRange(0,hh(c,x))}function h(x,v=0){if(l=r?Ia(10,17,x)+Ia(18,30,x):Ia(Math.max(10,.017*v),Math.max(18,.034*v),x)+Ia(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let z=Ia(r.from,r.to,x);d=e+(r.keep-e)*z,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:s,attach:m,update:h,main:()=>f(d,u),mirror:()=>f(Math.min(t,d*(t/e)),r?u:o,!0),keep:e}}function vh({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function s(c,d){let u=mh(c.geometry,d);c.geometry.computeBoundingSphere(),r.push({o:c,seeds:u})}function a(c){for(let{o:d,seeds:u}of r){let p=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),l=Math.hypot(c.position.x-p.x,c.position.z-p.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Z).x;d.geometry.setDrawRange(0,hh(u,e+(t-e)*Ia(n,o,l)))}}return{attach:s,update:a}}var xh=!1;function Vn(e){xh||(xh=!0,jt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function gh(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function yh(e){addEventListener("error",()=>{gh()&&Vn("The island could not load.")}),addEventListener("unhandledrejection",()=>{gh()&&Vn("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),Vn("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function wh(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var z0=8;function bh({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:z0},()=>new kt(0,0,-1e4,0)),s={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new kt(1,1,-1,-1)}},a=-1e9,c=NaN,d=NaN,u=()=>{for(let l of r)l.set(0,0,-1e4,0);a=-1e9};function p(l,m){if(s.uPartNow.value=m,Math.hypot(l.x-c,l.z-d)>2.5&&u(),c=l.x,d=l.z,l.y-e(l.x,l.z)>2.6)r[0].w=0;else{if(m-a>t&&r[0].w>0&&Math.hypot(l.x-r[1].x,l.z-r[1].y)>.05){for(let h=z0-1;h>1;h--)r[h].copy(r[h-1]);r[1].set(l.x,l.z,m,1),a=m}r[0].set(l.x,l.z,m,1)}let f=s.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let h of r)h.w>0&&m-h.z<o&&(f.x=Math.min(f.x,h.x-n),f.y=Math.min(f.y,h.y-n),f.z=Math.max(f.z,h.x+n),f.w=Math.max(f.w,h.y+n))}return{uniforms:s,update:p,clear:u,on:s.uPartOn}}var T0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${z0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${z0-1}; i++) {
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
`;var Sh=3,Xt=1,Fl={desk:2.2,phone:3.1},xg=(e,t="desk")=>Math.pow(Fl[t]/Math.max(e,Fl[t]),1.45),Wl=30,gg={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Mh={desk:2300,phone:1100},yg=e=>gg[e].map(([t,n],o,r)=>{let s=o?r[o-1][0]:0;return{to:t,pairs:n,from:s,blades:Math.ceil(Mh[e]*xg(s,e))}}),k0=(e,t,n)=>{let o=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},_0=(e,t,n)=>{let o=Math.floor(e),r=Math.floor(t),s=e-o,a=t-r,c=s*s*(3-2*s),d=a*a*(3-2*a),u=(p,l,m)=>p+(l-p)*m;return u(u(k0(o,r,n),k0(o+1,r,n),c),u(k0(o,r+1,n),k0(o+1,r+1,n),c),d)};function wg(e,t){let n=.42*_0(.23*e+.11*t,.23*t-.11*e,1)+.33*_0(.61*e-.34*t,.61*t+.34*e,2)+.25*_0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),_0(.31*e-.2*t,.31*t+.2*e,4)]}function Eh(e,t,n,o=320){let r=new Uint16Array(o*o*4),s=ts.toHalfFloat;for(let c=0,d=0;c<o;c++)for(let u=0;u<o;u++){let p=e.x+(u+.5)/o*e.z,l=e.y+(c+.5)/o*e.w,m=t(p,l);r[d++]=s(m),r[d++]=s(m>-.06?Math.max(-.5,Math.min(1,n(p,l))):-.5);let[f,h]=wg(p,l);r[d++]=s(f),r[d++]=s(h)}let a=new Jn(r,o,o,Yr,Yn);return a.magFilter=a.minFilter=un,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var bg=`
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
`,Sg=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Mg=[],R0=[],Eg=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function zg(e,t,n,o,r){for(let s=0;s<e.length;s++){let{normal:a,constant:c}=e[s];if(!(a.x*(t+(a.x>0?Xt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Xt+.35:-.35))+c>0))return!1}return!0}function Tg(e,t){let n=e.image.width,o=e.image.data,r=ts.fromHalfFloat,s=f=>Math.floor((t.x+(f+.5)/n*t.z)/Xt),a=f=>Math.floor((t.y+(f+.5)/n*t.w)/Xt),c=s(0),d=a(0),u=s(n-1)-c+1,p=a(n-1)-d+1,l=new Float64Array(u*p).fill(1/0),m=new Float64Array(u*p).fill(-1/0);for(let f=0;f<n;f++)for(let h=0;h<n;h++){let x=(f*n+h)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let z=(s(h)-c)*p+a(f)-d;l[z]=Math.min(l[z],v),m[z]=Math.max(m[z],v)}return{a:c,c:d,w:u,h:p,low:l,high:m}}function kg(e,t,n,o,r){let{a:s,c:a,w:c,h:d,low:u,high:p}=o,l=n.at(-1).to,m=0,f=Math.max(s,Math.floor((e.x-l)/Xt)),h=Math.min(s+c-1,Math.floor((e.x+l)/Xt)),x=Math.max(a,Math.floor((e.z-l)/Xt)),v=Math.min(a+d-1,Math.floor((e.z+l)/Xt));for(let z=f;z<=h;z++)for(let b=x;b<=v;b++){let y=z*Xt,g=b*Xt,S=Math.max(y-e.x,0,e.x-y-Xt),w=Math.max(g-e.z,0,e.z-g-Xt);if(S*S+w*w>l*l*1.0001)continue;let i=(z-s)*d+b-a,E=u[i],T=p[i];if(T<E)continue;let M=Math.max(E-e.y,0,e.y-T),k=Math.sqrt(S*S+M*M+w*w);if(k>=l||t&&!zg(t,y,g,E,T))continue;let _=Mg[m]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<n.length&&!(k<n[D].to);)D++;_.x=y,_.z=g,_.d=k,_.level=D,R0[m++]=_}R0.length=m,R0.sort(Eg);for(let z=0;z<m;z++)r(R0[z]);return m}function zh(e,t,n,o){t.uTurf.value=n;let r=yg(e),s=new Bo,a=new Pe,c=new co,d=new De;s.name="fine_turf";let u=new _t({side:Ye,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:ar+_n+zi+T0()+ks+B2+c0+bg,fragmentShader:Sg,uniforms:{...t,uMost:{value:Mh[e]},uReach:{value:r.at(-1).to},uFull:{value:Fl[e]},uPx:{value:.001}}});u.name="fine turf";let p=Tg(n,o),l=(b,y)=>(Math.round(b/Xt)-p.a)*p.h+Math.round(y/Xt)-p.c,m=r.map((b,y)=>{let g=new df,S=r[y+1],w=e==="phone"?b.to+100*b.pairs+(S&&S.pairs<b.pairs?1e3*S.pairs:0):0,i=e==="phone"?1:{3:1.14,4:1.03}[b.pairs]||1,E=[],T=[],M=Math.ceil(Math.PI*((b.to/Xt+1.5)**2-Math.max(0,b.from/Xt-1)**2));for(let D=0;D<b.pairs;D++){let B=D/(b.pairs-1);E.push(B,-i,w,B,i,w),D&&(T.push(D*2-2,D*2-1,D*2),D<b.pairs-1&&T.push(D*2-1,D*2+1,D*2))}g.setAttribute("position",new $e(E,3)),g.setIndex(T);let k=new nf(new Float32Array(M*4),4,!1,b.blades);k.setUsage(vi),g.setAttribute("aSquare",k),g.instanceCount=0;let _=new He(g,u);return _.name="fine_turf",_.frustumCulled=_.castShadow=_.matrixAutoUpdate=!1,_.raycast=()=>{},_.renderOrder=-1,_.layers.set(Sh),s.add(_),{m:_,g,squares:k,most:M,count:0,blades:b.blades}}),f=()=>{for(let b of m)b.m.visible=b.count>0,b.g.instanceCount=b.count*b.blades,b.count&&(b.squares.clearUpdateRanges(),b.squares.addUpdateRange(0,b.count*4),b.squares.needsUpdate=!0)},h=({x:b,z:y,level:g})=>{let S=m[g];if(S.count>=S.most)return;let w=Math.sin(b*12.9898+y*78.233)*43758.5453,i=S.squares.array,E=S.count++*4;i[E]=b,i[E+1]=y,i[E+2]=w-Math.floor(w),i[E+3]=S.blades},x=new Map,v=(b,y)=>{let g=l(b,y),S=x.get(g);return S||x.set(g,S=new at(new Z(b-.35,p.low[g]-.05,y-.35),new Z(b+Xt+.35,p.high[g]+.5,y+Xt+.35))),S},z={group:s,levels:r,material:u,on:!0,squares:0,update(b,y){if(s.visible=z.on&&b.position.y<24,!!s.visible){b.layers.enable(Sh),b.updateMatrixWorld(),c.setFromProjectionMatrix(a.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),y.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*d.y);for(let g of m)g.count=0;z.squares=kg(b.position,c.planes,r,p,h),f()}},cut(b){if(!(!b||!s.visible)){z.squares=0;for(let y of m){let g=y.squares.array,S=0;for(let w=0;w<y.count;w++){let i=w*4;b.hides(v(g[i],g[i+1]))||(S!==w&&g.copyWithin(S*4,i,i+4),S++)}y.count=S,z.squares+=S}f()}}};return z}var _g=e=>e!==0&&(e&1)===0,Th=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,kh=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function _h(e,t,n,o,r,s){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*s.y-r;if(!(a>.05&&a<.8))return 0;for(let c=t;c<t+2;c++)e.setY(c,e.getY(c)-(a+.02)/s.y);return a}function Rh(e,t,n,o,r){let s=1/0,a=-1/0;for(let d=t;d<t+n;d++){let u=e.getY(d);u<s&&(s=u),u>a&&(a=u)}let c=o+s*r;return c>.03&&c<1&&(a-s)*r>.02?c+.02:0}function Ah(e,t,n,o,r){if(!(o>.05&&o<1))return 0;let s=1/0,a=-1/0;for(let c=t;c<t+n;c++){let d=e.getY(c);d<s&&(s=d),d>a&&(a=d)}if(o+s*r>.06||(a-s)*r<.02)return 0;for(let c=t;c<t+n;c++)e.setY(c,e.getY(c)+o/r);return o}function Lh(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let s=3*(t[r]+n[r]-2),a=s+3,c=s-6,d=s-3,u=0,p=0;for(let m=0;m<3;m++){let f=e[s+m]+e[a+m]-e[c+m]-e[d+m],h=e[a+m]-e[s+m];u+=f*f/4,p+=h*h}let l=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(u)));for(let m=0;m<3;m++){let f=(e[s+m]+e[a+m])/2,h=f+l*(f-(e[c+m]+e[d+m])/2),x=.03*(e[a+m]-e[s+m]);e[s+m]=o(h-x),e[a+m]=o(h+x)}}}var Rg=.27,Ag=.23,Nl=.22;function Hh(e,t,n,o){let r=0,s=[0,0,0,0];for(let a=n;a<o;){if(!_g(t[a*4+3])){a++;continue}let c=a*3;a+=8;let d=0,u=0,p=!1,l=0,m=0,f=0,h=0,x=0,v=0;for(let S=0;S<4;S++){let w=c+S*6,i=e[w+3]-e[w],E=e[w+4]-e[w+1],T=e[w+5]-e[w+2],M=(e[w]+e[w+3])/2,k=(e[w+1]+e[w+4])/2,_=(e[w+2]+e[w+5])/2;s[S]=Math.sqrt(i*i+E*E+T*T),s[S]>u&&(u=s[S]),S&&(d+=Math.sqrt((M-h)**2+(k-x)**2+(_-v)**2),i*l+E*m+T*f<0&&(p=!0)),l=i,m=E,f=T,h=M,x=k,v=_}if(!d||!p&&u<=Rg*d&&s[3]<=Nl*1.6*u)continue;r++;let z=Math.min(1,Ag*d/u),b=0,y=0,g=0;for(let S=0;S<4;S++){let w=c+S*6,i=(e[w+3]-e[w])*b+(e[w+4]-e[w+1])*y+(e[w+5]-e[w+2])*g<0?-1:1,E=i*.5*z*(S===3&&s[3]>Nl*u?Nl*u/s[3]:1);for(let T=0;T<3;T++){let M=(e[w+T]+e[w+T+3])/2,k=E*(e[w+T+3]-e[w+T]);e[w+T]=Math.round(M-k),e[w+T+3]=Math.round(M+k)}b=e[w+3]-e[w],y=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return r}var Lg=2.823529411764706,Hg=2,Dg=130,Ol=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Dh(e,t,n=0,o=65536){let{nb:r,cnt:s,pat:a,root:c,phase:d,pos:u,hf:p,col:l}=e,m=new Uint32Array(r+1),f=new Map,h=new Map;for(let S=0;S<r;S++)m[S+1]=m[S]+s[S];let x=S=>a[S]*16+s[S],v=(S,w)=>(S+512)*1024+w+512,z=S=>[c[S*3]*1,c[S*3+2]*.68];for(let S=0;S<r;S++)if(d[S]<t){let[w,i]=z(S),E=v(Math.floor(w/256),Math.floor(i/256)),T=f.get(E);T||f.set(E,T=[]),T.push(S),T=h.get(x(S)),T||h.set(x(S),T=[]),T.push(S)}let b=new Float32Array(r);for(let S=0;S<r;S++)if(d[S]<t){let w=255;for(let i=m[S];i<m[S+1];i++)w=Math.min(w,p[i*4]);b[S]=w*Lg}let y=(S,w,i)=>{let E=c[S*3+1]*.033,T=Math.floor(w/256),M=Math.floor(i/256),k=0,_=0;for(let D=T-1;D<=T+1;D++)for(let B=M-1;B<=M+1;B++)for(let H of f.get(v(D,B))||[]){if(b[H]>600)continue;let A=c[H*3]*1-w,R=c[H*3+2]*.68-i,L=1/(A*A+R*R+900);k+=L*(c[H*3+1]*.033-b[H]),_+=L}return _?E-k/_:0},g=0;for(let S=0;S<r;S++){if(d[S]<t||d[S]>=o)continue;let[w,i]=z(S),E=Ol(n+S),T=Ol(n+S+1540483477),M=E*6.283185307179586,k=380+380*T,_=w+k*Math.cos(M),D=i+k*Math.sin(M),B=x(S),H=-1,A=1/0,R=Math.floor(_/256),L=Math.floor(D/256),C=y(S,w,i);if(C>Dg)continue;for(let J=0;J<=3&&(J-1)*256<A;J++)for(let se=R-J;se<=R+J;se++)for(let te=L-J;te<=L+J;te++)if(Math.max(Math.abs(se-R),Math.abs(te-L))===J)for(let ne of f.get(v(se,te))||[]){if(x(ne)!==B)continue;let K=Math.hypot(c[ne*3]*1-_,c[ne*3+2]*.68-D)+Hg*Math.abs(b[ne]-C);K<A&&(A=K,H=ne)}if(H<0){let J=h.get(B);if(!J)continue;H=J[Math.floor(T*J.length)]}let P=(Ol(n+S+461845907)-.5)*.9,V=Math.cos(P),X=Math.sin(P),Y=m[S]*4,oe=m[H]*4,Q=s[S]*4;for(let J=0;J<Q;J+=4){let se=u[oe+J],te=u[oe+J+2];u[Y+J]=Math.round(V*se+X*te),u[Y+J+1]=u[oe+J+1],u[Y+J+2]=Math.round(V*te-X*se),p[Y+J]=p[oe+J],l[Y+J]=l[oe+J],l[Y+J+1]=l[oe+J+1],l[Y+J+2]=l[oe+J+2]}g++}return g}var Vl="ISOLA_meadow_codec",Bg=843271497,ql=11,A0=1<<ql,Bh=1<<23,L0=64,Gl=L0+88,Cg=0,Pg=1,Wg=11,Fg=12,Ng=13,Og=14,Ig=24,Fh=32,Nh=Fh+128,Oh=Nh+64,Ih=Oh+48,Ch=Ih+8;var Ph=e=>e>>>1^-(e&1),qg=255/720,qh=8192,Ul=32768,Gg=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function H0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function B0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function D0(e,t,n,o,r){let s=B0(e,t,n,r),a=n-.5-s*o,c=n+.5-s*o,d=a>e[t]?a:e[t],u=c<e[t+1]?c:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=c,!1)}var Vg=(e,t)=>e>>t&1&&e>>t+1===0;function Il(e,t,n,o,r,s,a){let c=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(Vg(a,u))continue;if(!d){H0(c,0,e[(t+u)*4+o]),d=!0;continue}let p=e[(t+u)*4+o],l=B0(c,0,p,s),m=Math.round(l*r+c[0]),f=Math.round(l*r+c[1]);if(p!==m&&(p!==f||f===m)||!D0(c,0,p,r,s))return 0}return 1}function Ug(e,t,n){let o=255;for(let s=0;s<n;s++)e[(t+s)*4]<o&&(o=e[(t+s)*4]);let r=0;for(let s=0;s<n;s++)e[(t+s)*4]===o&&(r|=1<<s);return r}function $g(e,t,n,o){let{nb:r,cnt:s,pat:a,root:c}=n,d=0,u=0,p=0;for(let m=0;m<r;m++){let f=s[m]=e.res(Cg,8,s[m]);a[m]=e.res(Pg+(f<9?f:9),0,a[m]),d=c[m*3]=e.res(Wg,d,c[m*3]),u=c[m*3+1]=e.res(Fg,u,c[m*3+1]),p=c[m*3+2]=e.res(Ng,p,c[m*3+2])}let l=new Uint32Array(r+1);for(let m=0;m<r;m++)l[m+1]=l[m]+s[m];Wh(e,n,o,l,!0),t&&Wh(t,n,o,l,!1)}function Wh(e,t,n,o,r){let{nb:s,cnt:a,pat:c,phase:d,pos:u,hf:p,col:l}=t,m=e.enc,f=n.w,h=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],z=v.map(M=>1/M),b=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),S=new Float64Array(3),w=[];for(let M of Object.keys(f)){let k=new Float64Array(256);f[M].forEach((_,D)=>{_&&_.forEach((B,H)=>B.forEach((A,R)=>{k[(D*4+H)*8+R]=A}))}),w[M]=k}let i=128,E=128,T=128;for(let M=0;M<s;M++){if(d[M]<qh!==r)continue;let k=o[M],_=a[M],D=c[M],B=D===0&&_===8?0:1,H=w[D],A=h[D],R=e.res(Og+(_<9?_:9),3,m?Ug(p,k,_):0),L=e.res(Ig+B,5,m?Il(u,k,_,0,v[0],z[0],R)|Il(u,k,_,1,v[1],z[1],R)<<1|Il(u,k,_,2,v[2],z[2],R)<<2:0),C=0,P=0,V=0,X=!1;for(let Q=0;Q<_;Q++){let J=(k+Q)*4,se=R>>Q&1,te=se&&R>>Q+1===0,ne=Fh+(B*8+(Q<7?Q:7))*8;if(te)u[J]=e.res(ne+6,-C,u[J]),u[J+2]=e.res(ne+6,-V,u[J+2]),u[J+1]=e.res(ne+6,-P,u[J+1]);else{if(Q===0)S[0]=0,S[1]=0,S[2]=0;else if(H){let N=b[0],W=b[1],q=b[2],O=Q*32;for(let F=1;F<Q;F++){let j=y[F*4],ee=y[F*4+1],ae=y[F*4+2],ie=H[O+F-1],xe=H[O+8+F-1];N+=ie*j-xe*ae,q+=ie*ae+xe*j,W+=H[O+16+F-1]*ee+H[O+24+F-1]*y[F*4+3]}S[0]=N,S[1]=W,S[2]=q}else S[0]=b[(Q-1)*3],S[1]=b[(Q-1)*3+1],S[2]=b[(Q-1)*3+2];for(let N=0;N<3;N++){let W=J+N;if(X&&L>>N&1){let q=v[N],O=e.res(ne+3+N,B0(g,N*2,S[N],z[N]),m?B0(g,N*2,u[W],z[N]):0),F=O*q+g[N*2],j=O*q+g[N*2+1],ee=Math.round(F),ae=Math.round(j);if(ee===ae)u[W]=ee;else{let ie=(ee+.5-F)/(j-F),xe=ie<0?0:ie>=1?7:Math.floor(ie*8);u[W]=ee+e.res(Ih+xe,0,u[W]-ee)}}else u[W]=e.res(ne+N,Math.round(S[N]),u[W])}}let K=u[J],U=u[J+1],I=u[J+2];if(b[Q*3]=K,b[Q*3+1]=U,b[Q*3+2]=I,Q){let N=K-b[0],W=I-b[2];y[Q*4]=N,y[Q*4+1]=U-b[1],y[Q*4+2]=W,y[Q*4+3]=Math.sqrt(N*N+W*W)}se&&(C+=K,P+=U,V+=I),!te&&(X?(L&1&&D0(g,0,K,v[0],z[0]),L&2&&D0(g,2,U,v[1],z[1]),L&4&&D0(g,4,I,v[2],z[2])):(H0(g,0,K),H0(g,2,U),H0(g,4,I),X=!0))}let Y=-1;for(let Q=0;Q<_;Q++){let J=(k+Q)*4,se=R>>Q&1,te=Nh+(B*8+(Q<7?Q:7))*4,ne;if(se&&Y>=0)ne=e.res(te,Y,p[J]);else{let K=-1,U=-1;for(let N=Q-1;N>=0;N--){let W=p[(k+N)*4];if(W>0&&W<255){K=N;break}U<0&&(U=N)}let I=K>=0?1:2;if(K<0&&(K=U),K>=0){let N=Math.round(p[(k+K)*4]+qg*(b[Q*3+1]-b[K*3+1]));N=N<0?0:N>255?255:N,ne=e.res(te+I,N,p[J])}else ne=e.res(te+3,0,p[J])}p[J]=ne,se&&Y<0&&(Y=ne)}let oe=k*4;for(let Q=0;Q<_;Q++){let J=(k+Q)*4,se=B*8+(Q<7?Q:7),te=Oh+se*3,ne=A&&A[Q],K,U,I;if(Q===0)K=E,U=i,I=T;else if(ne){let j=l[oe],ee=l[oe+1],ae=l[oe+2],ie=ne[0],xe=ne[1],ge=ne[2];U=j+ie[Q-1],K=ee+xe[Q-1],I=ae+ge[Q-1];for(let Se=1;Se<Q;Se++){let _e=oe+Se*4;U+=ie[Se-1]*(l[_e]-j),K+=xe[Se-1]*(l[_e+1]-ee),I+=ge[Se-1]*(l[_e+2]-ae)}}else U=l[J-4],K=l[J-3],I=l[J-2];let N=e.res(te+1,Math.round(K),l[J+1]),W=N-K,q=x[se],O=e.res(te,Math.round(U+q[0]*W),l[J]),F=e.res(te+2,Math.round(I+q[1]*W),l[J+2]);l[J]=O,l[J+1]=N,l[J+2]=F,Q===0&&(i=O,E=N,T=F)}}}function Gh(e){let t=0,n=()=>{let a=0,c=0,d;do d=e[t++],a+=(d&127)*2**c,c+=7;while(d&128);return a},o=new Uint32Array(Ch*Gl),r=new Uint8Array(Ch*A0),s=n();for(let a=0;a<s;a++){let c=n(),d=n(),u=0,p=0;for(let l=0;l<d;l++){u+=n();let m=n();o[c*Gl+u]=m|p<<16,r.fill(u,c*A0+p,c*A0+p+m),p+=m}}return{fc:o,lut:r}}var C0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&A0-1,s=this.lut[t<<ql|r],a=this.fc[t*Gl+s];if(o=(a&65535)*(o>>>ql)+r-(a>>>16),o<Bh){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Bh)}if(this.x=o,s<L0)return n+Ph(s);let c=s-L0,d=c>>2;return n+Ph(((4|c&3)<<d|this.raw(d))+L0-4)}};function Vh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==Bg)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function jg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Uh(e,t,n,o,r,s=!1){let a=jg(n.nb,n.nv);for(let c=0;c<n.nb;c++)a.phase[c]=Gg(n.b0+c);return $g(new C0(e,o.rans,o.bits),r?new C0(e,r.rans,r.bits):null,a,t),s&&!r&&Dh(a,qh,n.b0,s===!0?65536:s),Kg(a)}var $h={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Kg(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),s=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],s[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:s.buffer}}function $l(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),s=e.body+e.tablesLength+o.a,a={rans:r.subarray(s,s+o.aRans),bits:r.subarray(s+o.aRans,s+o.aRans+o.aBits)},c=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);c={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:c}}function jl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Xg(e){let t={},n=[];for(let[o,[r,s,a]]of Object.entries($h)){let c=r*s,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*c);n.push({name:o,dst:u,stride:c,blade:d}),t[o]=u.buffer}return{views:t,put(o,r){let s=e.segments[o];for(let{name:a,dst:c,stride:d,blade:u}of n)c.set(new Uint8Array(r[a]),(u?s.b0:s.v0)*d)}}}var jh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Yg(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let s=Vh(e),a=s.segments,c=Math.min(a.length,o),d=Xg(s),u=async()=>{let l=Gh(jl(s,e));for(let[m,f]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:h,b:x}=$l(s,e,t,f);d.put(m,Uh(l,s.params,f,h,x,r))}return{header:s,views:d.views}};if(!n||c<1||typeof Worker>"u")return u();let p=[];try{await new Promise((l,m)=>{let f=0,h=0,x=v=>{if(f>=a.length)return;let z=f++,{a:b,b:y}=$l(s,e,t,a[z]),g={i:z,seg:a[z],params:s.params,twins:r,a:jh(b),b:jh(y)};v.tables||(g.tables=jl(s,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<c;v++){let z=new Worker(n,{type:"module"});z.onmessage=({data:b})=>{if(b.error){m(new Error("meadow worker: "+b.error));return}try{d.put(b.i,b.views)}catch(y){m(y);return}++h===a.length?l():x(z)},z.onerror=b=>m(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),p.push(z),x(z)}})}catch(l){return console.warn("meadow: decoding on the main thread ("+l.message+")"),u()}finally{for(let l of p)l.terminate()}return{header:s,views:d.views}}var P0=class{constructor(t,n){this.name=Vl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Vl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return Yg(o,this.opts.rest,this.opts).then(s=>(this.ms=performance.now()-r,s))})),this.decoded.then(o=>o.views[n.stream])):null}};async function Kh(e,t,n,o){let r=new Uint32Array(e.count+1),s=new Uint16Array(e.count),a=0;for(let c=0;c<e.count;c++){c&&!(c&16383)&&await o();let d=e.getX(c);r[c+1]=r[c]+d,s[c]=Math.round(t.getX(c)*65535),(!n||s[c]<32768||s[c]===65535)&&(a+=d)}return{fileStart:r,bph:s,capacity:a}}async function Xh(e,t,n,o,r=!1){let s=e.position,a=e.color,c=e._height4;if(Object.keys(e).length!==3||!s?.normalized||!a?.normalized||!c?.normalized||s.itemSize!==3||a.itemSize!==3||c.itemSize!==4||s.data?.stride!==4||a.data?.stride!==4||s.offset||a.offset||c.isInterleavedBufferAttribute||s.count!==a.count||s.count!==c.count||!(s.array instanceof Int16Array&&a.array instanceof Uint8Array&&c.array instanceof Uint8Array))return null;let d=s.array,u=a.array,p=c.array,l=t.length-1,m=t[l],f=r||m===s.count,h=f?d:new Int16Array(3*m),x=f?u:new Uint8Array(4*m);function v(z,b){let y=3*t[z],g=4*t[z];for(let S=z;S<b;S++){let w=4*t[S+1];for(let i=4*n[S];g<w;i+=4)h[y++]=d[i],h[y++]=d[i+1],h[y++]=d[i+2],x[g++]=u[i],x[g++]=u[i+1],x[g++]=u[i+2],x[g++]=p[i]}}for(let z=0;z<l;z+=8192)z&&await o(),v(z,Math.min(z+8192,l));return{position:new we(h.subarray(0,3*m),3,!0),paint(z,b,y){let g=new of(x.subarray(4*b,4*y),4);z.setAttribute("color",new ns(g,3,0,!0)),z.setAttribute("_height4",new ns(g,1,3,!0))}}}var yr=e=>+(e/1048576).toFixed(1),W0="isola-visit";function Yh(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Zg(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let s=r.geometry,a=0;for(let d of Object.values(s.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*Yh(d))}s.index&&!t.has(s.index)&&(t.add(s.index),a+=s.index.count*Yh(s.index)),n+=a;let c=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[c]=(o[c]||0)+a}),{bytes:n,by:o}}function Qg(e,t=[]){let n=new Set,o=0,r=[],s=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let c=a.image,d=c.width||0,u=c.height||0;if(!d||!u)return;let p=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=p,r.push({name:a.name||(c.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:yr(p)})};e.traverse(a=>{let c=a.material?[].concat(a.material):[];for(let d of c){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])s(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))s(u&&u.value)}});for(let a of t)s(a);return r.sort((a,c)=>c.mb-a.mb),{bytes:o,list:r}}function Zh(e){let{renderer:t,scene:n}=e,o=[],r=!1,s=null;try{let p=localStorage.getItem(W0);(p==="loading"||p==="ready")&&(s="died while "+p),localStorage.setItem(W0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(W0,"left")}catch{}});let a=null,c=-1e9,d=(p=!0)=>{let l=performance.now();(p||!a||l-c>1e4)&&(a={geo:Zg(n),tex:Qg(n,e.extraTextures||[])},c=l);let{geo:m,tex:f}=a,h=(e.targets?e.targets():[]).map(w=>({...w,mb:yr(w.w*w.h*w.bpp)})),x=+h.reduce((w,i)=>w+i.mb,0).toFixed(1),v=o.slice().sort((w,i)=>w-i),z=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,b=performance.memory?yr(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=w=>y[w]===void 0?null:Math.round(y[w]-y.t0),S=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[S.width,S.height],css:[innerWidth,innerHeight],geometryMB:yr(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((w,i)=>i[1]-w[1]).slice(0,12).map(([w,i])=>[w,yr(i)])),texturesMB:yr(f.bytes),textures:f.list.slice(0,12),targetsMB:x,targets:h,totalMB:+(yr(m.bytes)+yr(f.bytes)+x+(b||0)).toFixed(0),heapMB:b,frame:z,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:s}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let p=()=>{let l=d(!1),m=l.tier||{};u.textContent=[`${l.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${l.dpr}  ${l.canvas[0]}x${l.canvas[1]}`,`gpu  geo ${l.geometryMB} + tex ${l.texturesMB} + targets ${l.targetsMB}${l.heapMB!=null?" + heap "+l.heapMB:""} = ${l.totalMB} MB`,`frame ${l.frame?l.frame.median+" ms (p90 "+l.frame.p90+")":"-"}  programs ${l.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${l.load.fetched}  parse ${l.load.parsed}  build ${l.load.visited}  ready ${l.load.ready} ms  meadow ${l.load.meadowReady} ms`,l.lastVisit?`last visit: ${l.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(o.push(p),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(W0,"ready")}catch{}},snapshot:d}}var Jg=.7,Qh=.7,Jh=1.3,e4=1.5,Kl=.25,t4=[2,3];function ep({camera:e,grid:t,eye:n=1.8,pad:o=Jg}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function s(h){let v=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let z=new Z,b=new at().setFromObject(h),y={N:112,x0:b.min.x,z0:b.min.z,cw:(b.max.x-b.min.x)/112,ch:(b.max.z-b.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){z.fromBufferAttribute(v,g).applyMatrix4(h.matrixWorld);let S=Math.min(111,Math.max(0,Math.floor((z.x-y.x0)/y.cw))),i=Math.min(111,Math.max(0,Math.floor((z.z-y.z0)/y.ch)))*112+S;z.y>y.h[i]&&(y.h[i]=z.y)}for(let g=0;g<6;g++){let S=y.h.slice();for(let w=0;w<112;w++)for(let i=0;i<112;i++){let E=w*112+i;if(S[E]>-1e8)continue;let T=-1e9;for(let[M,k]of[[1,0],[-1,0],[0,1],[0,-1]]){let _=i+M,D=w+k;if(_<0||D<0||_>=112||D>=112)continue;let B=S[D*112+_];B>T&&(T=B)}T>-1e8&&(y.h[E]=T)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);r.grid=y}function a(h,x){let v=r.grid;if(!v)return 0;let z=(h-v.x0)/v.cw-.5,b=(x-v.z0)/v.ch-.5;if(z<-1||b<-1||z>v.N||b>v.N)return 0;let y=Math.min(v.N-2,Math.max(0,Math.floor(z))),g=Math.min(v.N-2,Math.max(0,Math.floor(b))),S=Math.min(1,Math.max(0,z-y)),w=Math.min(1,Math.max(0,b-g)),i=v.h,E=v.N,T=i[g*E+y]*(1-S)+i[g*E+y+1]*S,M=i[(g+1)*E+y]*(1-S)+i[(g+1)*E+y+1]*S;return T*(1-w)+M*w}let c=new Z,d=new Z;function u(h,x,v){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let z=new Z;h.matrixWorld.decompose(new Z,new xo,z);let b=h.geometry.boundingBox.clone();b.min.x-=x/z.x,b.max.x+=x/z.x,b.min.y-=x/z.y,b.max.y+=x/z.y,b.min.z-=x/z.z,b.max.z+=x/z.z,r.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:b,tag:v})}function p(h,x){h.updateWorldMatrix(!0,!1);let v=h.geometry.attributes.position,z=new Z,b=[],y=0,g=0,S=-1e9;for(let B=0;B<v.count;B+=Math.max(1,Math.floor(v.count/2e3)))z.fromBufferAttribute(v,B).applyMatrix4(h.matrixWorld),b.push([z.x,z.z]),y+=z.x,g+=z.z,S=Math.max(S,z.y);y/=b.length,g/=b.length;let w=0,i=0,E=0;for(let[B,H]of b)w+=(B-y)**2,i+=(B-y)*(H-g),E+=(H-g)**2;let T=.5*Math.atan2(2*i,w-E),M=Math.cos(T),k=Math.sin(T),_=1e9,D=-1e9;for(let[B,H]of b){let A=(B-y)*M+(H-g)*k;_=Math.min(_,A),D=Math.max(D,A)}r.lines.push({ax:y+M*_,az:g+k*_,bx:y+M*D,bz:g+k*D,r:x,top:S+x})}function l(h,x){let v=h.dot(x);v<0&&h.addScaledVector(x,-v)}function m(h){let x=1e9;for(let z of r.boxes)x=Math.min(x,z.bb.clampPoint(c.copy(h).applyMatrix4(z.inv),c).applyMatrix4(z.mat).distanceTo(h));for(let z of r.lines){let b=z.bx-z.ax,y=z.bz-z.az,g=Math.min(1,Math.max(0,((h.x-z.ax)*b+(h.z-z.az)*y)/(b*b+y*y||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(h.x-z.ax-g*b,h.z-z.az-g*y)-z.r),Math.max(0,h.y-z.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(h.x-v.x,h.z-v.z)-v.r),Math.max(0,h.y-v.top)))),x}function f(h){let x=e.position;for(let g of r.boxes){if(c.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(c))continue;let S=[c.x-g.bb.min.x,g.bb.max.x-c.x,1/0,g.bb.max.y-c.y,c.z-g.bb.min.z,g.bb.max.z-c.z],w=0;for(let i=1;i<6;i++)S[i]<S[w]&&(w=i);w===0?c.x=g.bb.min.x:w===1?c.x=g.bb.max.x:w===3?c.y=g.bb.max.y:w===4?c.z=g.bb.min.z:c.z=g.bb.max.z,x.copy(c.applyMatrix4(g.mat)),h&&(d.set(w===0?-1:w===1?1:0,w===3?1:0,w===4?-1:w===5?1:0).transformDirection(g.mat),l(h,d))}for(let g of r.lines){if(x.y>g.top)continue;let S=g.bx-g.ax,w=g.bz-g.az,i=S*S+w*w||1,E=Math.min(1,Math.max(0,((x.x-g.ax)*S+(x.z-g.az)*w)/i)),T=x.x-(g.ax+E*S),M=x.z-(g.az+E*w),k=Math.hypot(T,M);if(k<g.r){let _=g.r/Math.max(k,1e-4);x.x=g.ax+E*S+T*_,x.z=g.az+E*w+M*_,h&&k>1e-4&&l(h,d.set(T/k,0,M/k))}}let v=r.trunk;if(v&&x.y<v.top){let g=x.x-v.x,S=x.z-v.z,w=Math.hypot(g,S);if(w<v.r){let i=v.r/Math.max(w,1e-4);x.x=v.x+g*i,x.z=v.z+S*i,h&&w>1e-4&&l(h,d.set(g/w,0,S/w))}}let z=m(x);r.close=z<t4[r.close?1:0];let b=r.close?Math.min(e.near,Kl):r.was&&!r.hold?e4:e.near;r.was=r.close,b!==e.near&&(e.near=b,e.updateProjectionMatrix());let y=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<y&&(x.y=y,h&&h.y<0&&(h.y=0))}return{COLLIDE:r,solid:m,groundY:a,registerBox:u,registerLine:p,buildGroundGrid:s,collideCamera:f}}function tp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:s,fov0:a,touchFirst:c,onHeroKey:d,groundY:u=null,locked:p=()=>!1}){let l=o,m=0,f={on:!0,vel:new Z,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function h(){let R=new Z;e.getWorldDirection(R),f.pitch=Math.asin(Vo.clamp(R.y,-1,1)),f.yaw=Math.atan2(-R.x,-R.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let x={f:0,r:0},v=!1;function z(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,l.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let b=R=>{R.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",R=>{if(!(p()||!f.on||R.button>1)&&(R.pointerType==="touch"&&z(),!f.drag)){f.drag=!0,f.dragId=R.pointerId,f.lastX=R.clientX,f.lastY=R.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(p()||!f.on||!f.drag||R.pointerId!==f.dragId)return;let L=R.pointerType==="touch"?.003:.0016,C=P=>Math.max(-150,Math.min(150,P));f.lookX-=C(R.clientX-f.lastX)*L,f.lookY-=C(R.clientY-f.lastY)*L,f.lastX=R.clientX,f.lastY=R.clientY}),addEventListener("pointerup",b),addEventListener("pointercancel",b),n.addEventListener("lostpointercapture",b),n.addEventListener("contextmenu",R=>{R.preventDefault(),f.drag&&b({pointerId:f.dragId})});let y=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function S(R){let L=R.clientX-g.cx,C=R.clientY-g.cy,P=Math.hypot(L,C),V=Math.min(P/g.R,1),X=P>0?L/P:0,Y=P>0?C/P:0,oe=V<.12?0:(V-.12)/.88;x.r=X*oe,x.f=-Y*oe,y.style.transform=`translate(${(X*V*g.R).toFixed(1)}px, ${(Y*V*g.R).toFixed(1)}px)`}function w(R){R&&R.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",R=>{if(p()||g.id>=0)return;z();let L=r.getBoundingClientRect();g.cx=L.left+L.width/2,g.cy=L.top+L.height/2,g.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}S(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===g.id&&S(R)}),r.addEventListener("pointerup",w),r.addEventListener("pointercancel",w),r.addEventListener("lostpointercapture",w),c&&z();function i(R){if(p())return;let C=R>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!A()?1:1-Math.exp(-R*14),P=f.lookX*C,V=f.lookY*C;f.lookX-=P,f.lookY-=V,f.yaw+=P,f.pitch=Vo.clamp(f.pitch+V,-1.25,1.25);let X=f.yaw,Y=f.pitch,oe=Math.cos(Y);f.push.f=(M.w?1:0)-(M.s?1:0)+x.f,f.push.r=(M.d?1:0)-(M.a?1:0)+x.r;let Q=f.ground,J=Q&&Q.update(e.position,R),se=!!(J&&J.walk),te=se?_.set(-Math.sin(X),0,-Math.cos(X)):_.set(-Math.sin(X)*oe,Math.sin(Y),-Math.cos(X)*oe),ne=D.set(Math.cos(X),0,-Math.sin(X)),K=B.set(0,0,0);M.w&&K.add(te),M.s&&K.sub(te),M.d&&K.add(ne),M.a&&K.sub(ne),(x.f||x.r)&&K.addScaledVector(te,x.f).addScaledVector(ne,x.r);let U=K.lengthSq()>0,I=u?u(e.position.x,e.position.z):0,N=I>.15?1-Math.min(1,Math.max(0,(e.position.y-I-6)/14)):0,W=J?J.speed:18,q=W+(Math.min(W,9)-W)*N;if(U){let F=K.length();K.multiplyScalar(q*Math.min(F,1)/F)}let O=U?4:6;if(U&&(m+=R,m>=.65&&l.classList.add("used")),f.vel.lerp(K,1-Math.exp(-R*O)),!U&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,R),se)Q.constrain(e.position,f.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let F=e.position.x-14.5,j=e.position.z,ee=Math.hypot(F,j);ee>300&&(e.position.x=14.5+F*300/ee,e.position.z=j*300/ee)}f.roll=0,e.rotation.set(Y,X,0,"YXZ"),se||s(f.vel),t.target.copy(e.position).addScaledVector(te,60)}let E=new Set(["w","a","s","d"]);function T(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(p()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||T(R.target))return;let L=R.key.toLowerCase();if(L==="h"){f.ground?.guiding||d();return}E.has(L)&&(M[L]=!0,l.querySelector(`[data-key="${L}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let L=R.key.toLowerCase();E.has(L)&&(M[L]=!1,l.querySelector(`[data-key="${L}"]`).classList.remove("held"))});let M={w:!1,a:!1,s:!1,d:!1};function k(){for(let R in M)M[R]=!1;l.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),w()}addEventListener("blur",k),addEventListener("focusin",R=>{T(R.target)&&k()}),addEventListener("visibilitychange",()=>{document.hidden&&k()});let _=new Z,D=new Z,B=new Z;function H(R){if(p()||!(M.w||M.a||M.s||M.d)||(e.getWorldDirection(_),_.y=0,_.lengthSq()<1e-6))return;_.normalize(),D.set(-_.z,0,_.x);let L=Math.max(t.getDistance(),8)*.2*R;B.set(0,0,0),M.w&&B.addScaledVector(_,L),M.s&&B.addScaledVector(_,-L),M.d&&B.addScaledVector(D,L),M.a&&B.addScaledVector(D,-L),e.position.add(B),t.target.add(B);let C=t.target.x-14.5,P=t.target.z,V=Math.hypot(C,P);if(V>260){let X=260/V,Y=new Z(C*(X-1),0,P*(X-1));t.target.add(Y),e.position.add(Y)}}function A(){return M.w||M.a||M.s||M.d||!!(x.f||x.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:x,KEYS:M,syncFromCamera:h,fly:i,walk:H,releaseMovement:k,enableTouch:z,active:A,get touchActive(){return v}}}function op({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:s,onDprChange:a,light:c=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||c;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=H=>Math.min(H,c?1:u?1.5:2),l=p(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||l,l)):l,f=m(),h=u?2e6:42e5,x=H=>{let A=innerWidth*innerHeight*H*H;return A>h?H*Math.sqrt(h/A):H},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},z=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,x(f)),a()}function y(H){f=H,b()}let g,S=!1;function w(){clearTimeout(g),S=!1,g=setTimeout(()=>{S=innerWidth>0&&innerHeight>0},100)}function i(){return S?(S=!1,b(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{l=p(devicePixelRatio),f=Math.min(m(),z),w(),E()},{once:!0})}E();function T(H){let A=[];if(H.dpr!==void 0){if(H.dpr>=f)return null;let R=z;z=H.dpr,y(Math.min(f,z)),A.push(()=>{z=R,y(Math.min(m(),z))})}if(H.mirror){let R=s();if(!R)return null;let L=R.width;R.setSize(H.mirror,H.mirror),A.push(()=>R.setSize(L,L))}if(H.shadow){let R=r.shadow;r.shadow=Math.min(r.shadow||4096,H.shadow),A.push(()=>{r.shadow=R})}if(H.mirrorHalf){let R=r.mirrorHalf;r.mirrorHalf=!0,A.push(()=>{r.mirrorHalf=R})}if(H.shadowHold){let R=r.shadowHold;r.shadowHold=!0,A.push(()=>{r.shadowHold=R})}if(H.kuwHalf&&d.kuwHalf){let R=d.kuwHalf(!0);A.push(()=>d.kuwHalf(R))}if(H.samples!==void 0&&d.samples){let R=d.samples(H.samples);A.push(()=>d.samples(R))}if(H.bladeNear!==void 0&&d.bladeNear){let R=d.bladeNear(H.bladeNear);A.push(()=>d.bladeNear(R))}return v.applied.push(H),console.info("tier: "+JSON.stringify(H)+" (late frames)"),()=>{for(let R of A)R();v.applied.splice(v.applied.lastIndexOf(H),1),console.info("tier: back from "+JSON.stringify(H))}}let M=2e3,k=1e4;function _(H){return H.sort((A,R)=>A-R),H[Math.floor(H.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let H=[],A=0,R=performance.now(),L=C=>{let P=C-R;R=C,P>0&&P<200&&(H.push(P),A+=P),A>=M&&H.length>=30&&(v.period=Math.min(v.period,_(H)),H.length=0,A=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(C=>{R=C,requestAnimationFrame(L)})}function D(H,A,R=20){if(H>=200||(v.dts.push(H),v.span+=H,v.span<M||v.dts.length<30))return;let L=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,_(L));let C=Math.max(1.5*v.period,R),P=0;for(let X of L)X>C&&P++;if(v.late=P/L.length,v.late>.2){if(v.calm=0,A-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let X=v.step++,Y=T(v.ladder[X]);if(Y){v.undo.push({i:X,undo:Y}),v.lastDown=A;break}}return}v.calm=v.late<.02?v.calm+M:0;let V=v.undo[v.undo.length-1];v.calm<k||!V||(v.ups[V.i]||0)>=2||(v.undo.pop(),V.undo(),v.step=V.i,v.ups[V.i]=(v.ups[V.i]||0)+1,v.calm=0,v.lastStepUp=A)}return{memory:u,light:c,TIER:v,get dpr(){return f},fitDpr:x,applyDpr:y,tierApply:T,tierStep:D,wholeLadder:()=>{for(let H of v.ladder)T(H);v.step=v.ladder.length},requestResize:w,resizeForFrame:i,get resizePending(){return S}}}function Xl(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function np(e){let n=new Uint8Array(131072),o=30263;function r(l,m){let f=new Float32Array(l*m);for(let h=0;h<f.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,f[h]=o/4294967296-.5;return(h,x)=>{let v=h*l/256,z=x*m/256,b=Math.floor(v),y=Math.floor(z),g=v-b,S=z-y,w=i=>f[i*l+b]*(1-g)+f[i*l+(b+1)%l]*g;return w(y)*(1-S)+w((y+1)%m)*S}}let s=r(256,256),a=r(108,132),c=r(36,95),d=r(21,18),u=l=>Math.min(255,Math.max(0,Math.round(127.5+255*l)));for(let l=0;l<256;l++)for(let m=0;m<256;m++){let f=2*(l*256+m),h=c(m,l);n[f]=u(.54*s(m,l)+.67*a(m,l)+.38*h),n[f+1]=u(1.08*d(m,l)+.46*h)}let p=new e.DataTexture(n,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}function rp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Zn(2,2,{minFilter:un,magFilter:un,colorSpace:dn,samples:t});o.depthTexture=new yi(2,2),o.depthTexture.type=j1;let r=new Jr,s=new J1(-1,1,1,-1,0,1),a=new _t({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:np(Fe)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new De(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new Qn(2,2),a));let c=n,d,u;function p(){let M=c?un:Tn,k={type:Yn,minFilter:M,magFilter:M,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Zn(2,2,{...k,minFilter:Tn,magFilter:Tn}),u=new Zn(2,2,k)}p();let l=new _t({glslVersion:fc,uniforms:{tA:{value:null},uStep:{value:new De}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new _t({glslVersion:fc,uniforms:{tA:{value:null},uStep:{value:new De}},vertexShader:l.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),f=new Jr,h=new Jr;f.add(new He(new Qn(2,2),l)),h.add(new He(new Qn(2,2),m));let x=(()=>{let M=e.getContext();return!!(M.getExtension("EXT_color_buffer_float")||M.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let M=e.getPixelRatio(),k=Math.floor(innerWidth*M),_=Math.floor(innerHeight*M);o.setSize(k,_);let D=c?.5:1;d.setSize(Math.ceil(k*D),Math.ceil(_*D)),u.setSize(d.width,d.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(k,_)}v();let z=null,b=M=>{z=M};function y(M,k,_){a.uniforms.uNear.value=k.near,a.uniforms.uFar.value=k.far,e.setRenderTarget(o),e.render(M,k);let D=z?z(o,k):o.texture;a.uniforms.tDiffuse.value=D;let B=x&&!_.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(B){let R=l.uniforms;R.tA.value=D,R.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(f,s),m.uniforms.tA.value=d.texture,m.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,s),a.uniforms.tBox.value=u.texture}let H=a.defines,A=a.uniforms.uCel.value>.001?1:0;(H.FAST!==+B||H.CEL!==A)&&(H.FAST=+B,H.CEL=A,a.needsUpdate=!0),e.setRenderTarget(null),e.render(r,s)}async function g(M,k,_=null,D=[]){let B=e.getRenderTarget(),H=M.fog;try{e.setRenderTarget(o);let A=_?e.compileAsync(S(_),k,M):e.compileAsync(M,k),R=null;try{M.fog=null,R=D.length&&e.compileAsync(S(D),k,M)}finally{M.fog=H}let L=x&&Promise.all([f,h].map(P=>e.compileAsync(P,s)));e.setRenderTarget(null),a.defines.FAST=+x;let C=e.compileAsync(r,s);await Promise.all([A,R,L,C])}finally{e.setRenderTarget(B)}}let S=M=>({traverse:k=>M.forEach(k),traverseVisible(){}});function w(M,k,_){let D=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(S([M]),_,k)}finally{e.setRenderTarget(D)}}function i(M){o.samples!==M&&(o.samples=M,o.dispose())}function E(M){c!==!!M&&(c=!!M,p(),v())}return{material:a,resize:v,render:y,setDay:b,prepare:g,prepareOne:w,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:i,setKuwaharaHalf:E,get kuwaharaHalf(){return c},get samples(){return o.samples},get target(){return o}}}function F0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ap(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),s=Math.hypot(o,r);return s<=8?1:1-F0(8,32,s)*(1-F0(.06,.16,(t.y-.02)/s))}function sp(e,t,n,o){let r=e?.tex?.image,s=e?.uniforms?.uGroundBox?.value;if(!r?.data||!s||t.y>10||t.y<.5)return n;let{width:a,height:c,data:d}=r,u=(t.x-s.x)*a/s.z-1,p=(t.z-s.y)*c/s.w-1;if(!(u>=-.5&&p>=-.5&&u<a-1&&p<c-1))return n;let l=Math.max(0,u),m=Math.max(0,p),f=Math.floor(l),h=Math.floor(m),x=l-f,v=m-h,z=4*(f+h*a)+3,b=z+4*a,y=d[z]+(d[z+4]-d[z])*x,g=d[b]+(d[b+4]-d[b])*x,S=8-(y+(g-y)*v)*(16/255),w=F0(2.9,6.3,S)*(1-F0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*w}var $s=class e extends He{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new xi;let o=this,r=n.color!==void 0?new Ie(n.color):new Ie(8355711),s=n.textureWidth||512,a=n.textureHeight||512,c=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,p=new gi,l=new Z,m=new Z,f=new Z,h=new Pe,x=new Z(0,0,-1),v=new kt,z=new Z,b=new Z,y=new kt,g=new Pe,S=new Pe,w=this.camera,i=new Zn(s,a,{samples:u,type:Yn}),E=new Pe;this.projectionInverse=E,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=hi,i.depthTexture=new yi(s,a));let T=new _t({name:d.name!==void 0?d.name:"unspecified",uniforms:Q1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});T.uniforms.tDiffuse.value=i.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=g,this.material=T,this.onBeforeRender=function(M,k,_){if(o.holdAll&&!o.holdDirection||(m.setFromMatrixPosition(o.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),h.extractRotation(o.matrixWorld),l.set(0,0,1),l.applyMatrix4(h),z.subVectors(m,f),z.dot(l)>0))return;if(z.reflect(l).negate(),z.add(m),h.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(h),x.add(f),b.subVectors(m,x),b.reflect(l).negate(),b.add(m),w.position.copy(z),o.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(S),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(h),w.up.reflect(l),w.lookAt(b),w.far=_.far,w.updateMatrixWorld(),w.projectionMatrix.copy(_.projectionMatrix),w.projectionMatrix.elements[8]*=-1,o.margin>1){let L=w.projectionMatrix.elements,C=o.margin;L[0]/=C,L[5]/=C,L[8]/=C,L[9]/=C}{let L=w.projectionMatrix.elements,C=L[14]/(L[10]-1),P=6e4;L[10]=-(P+C)/(P-C),L[14]=-2*P*C/(P-C)}S.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(o.matrixWorld),p.setFromNormalAndCoplanarPoint(l,m),p.applyMatrix4(w.matrixWorldInverse),v.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let D=w.projectionMatrix;if(y.x=(Math.sign(v.x)+D.elements[8])/D.elements[0],y.y=(Math.sign(v.y)+D.elements[9])/D.elements[5],y.z=-1,y.w=(1+D.elements[10])/D.elements[14],v.multiplyScalar(2/v.dot(y)),D.elements[2]=v.x,D.elements[6]=v.y,D.elements[10]=v.z+1-c,D.elements[14]=v.w,o.holdTexture)return;E.copy(D).invert(),o.visible=!1;let B=M.getRenderTarget(),H=M.xr.enabled,A=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(i),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(k,w),M.xr.enabled=H,M.shadowMap.autoUpdate=A,M.setRenderTarget(B);let R=_.viewport;R!==void 0&&M.state.viewport(R),o.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),o.material.dispose()}}};$s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ip(e){let t=null,n=!1,o=!1,r=!1,s=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(c){return c||(o=r=!1,s=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(c){t||c<s||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),s=c+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function cp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function lp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:s,boatWaterline:a,sun:c,dev:d=[],ground:u=null,mirror:{MIRROR:p,MIRROR_KEEP:l,LOD:m,knobs:f,applyBladeLod:h,skip:x=[],leaf:v=null,holdFrame:z=null,lods:b=null}}){let y=new $s(new bi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=o?1.12:1;{let A=e.getContext();!A.getExtension("EXT_color_buffer_float")&&!A.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=pi)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Z)},g.uniforms.uBoatCenter={value:new De},a.then(A=>{o4(A).forEach((R,L)=>g.uniforms.uBoatPlanes.value[L].set(...R)),g.uniforms.uBoatCenter.value.set(...A.center),g.uniforms.uBoatPointCount.value=A.polygon.length}).catch(A=>console.error(A));let S=y.getRenderTarget(),w=ip(e.getContext()),i=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:S.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new De(1,1)},uMirrorSize:{value:new De(S.width,S.height)},uSoft:{value:new De(.008,1)}}),g.uniforms.uSun=c;let E=Array.from({length:6},()=>new kt(0,0,0,0));g.uniforms.uRip={value:E},g.uniforms.uGlitter={value:new kt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch}),g.uniforms.uCamF={value:new De(0,-1)},g.uniforms.uVfov={value:Vo.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:ta.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let A of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+A.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=q1,g.blendSrcAlpha=G1,g.blendDstAlpha=V1),g.vertexShader=`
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
      radius+=vec2(1.52/${(2*_o.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${mo}
    ${u?`#define WATER_GROUND
`+_n+wf:""}
    ${nd}
    ${_f}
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
          const float BOX = ${(2*_o.half).toFixed(1)};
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
    }`;{let A=y.onBeforeRender,R=new co,L=new Pe,C=[];y.drawMirror=function(...V){if(f.noMirror)return;let X=f.mirrorHoldMode!=="texture";y.holdAll=M&&X,y.holdDirection=f.mirrorHoldMode==="direction",y.holdTexture=M&&!X;let Y=()=>{A.apply(this,V);let se=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(se[0]/2,se[5]/2),g.uniforms.uMirrorSize.value.set(S.width,S.height)};if(M){(!y.holdAll||y.holdDirection)&&Y();return}k.copy(t.matrixWorld),_.copy(t.projectionMatrix),i=performance.now(),b&&b.mirror(),p.value=1;let oe=s.lite.value;oe&&f.mirrorPlain!==!1&&(s.lite.value=2);let Q=l.value;f.mirrorKeep===void 0&&(l.value=sp(u,t.position,Q,o));let J=f.mirrorKeep===void 0?ap(u,t.position):0;h(t,l.value,m.value>=.5,f.lodRangeOff,!0,J),v&&v.mirror();for(let se of x)C.push(se.visible),se.visible=!1;try{Y()}finally{p.value=0,s.lite.value=oe,l.value=Q;for(let se=x.length-1;se>=0;se--)x[se].visible=C.pop();v&&v.main(),b&&b.main(),h(t,1,m.value>=.5,f.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(V,X,Y){P&&P.apply(this,arguments),!(Y!==t||!y.visible)&&(L.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),R.setFromProjectionMatrix(L),(!y.frustumCulled||R.intersectsObject(y))&&y.drawMirror(V,X,Y))},y.onBeforeRender=function(V,X,Y){Y===t&&w.begin(performance.now())},y.onAfterRender=function(V,X,Y){Y===t&&w.end()}}y.renderOrder=1,n.add(y);let T=new Z,M=!1,k=new Pe,_=new Pe,D=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:o)&&!f.mirrorEveryFrame&&!!(z?z():(B++&1)===1),B=0;function H(A,R,L=!1,C=null){let P=C?Math.hypot(A.position.x-C.x,A.position.z-C.z):1/0,V=L?0:Vo.smoothstep(P,3.2,6.4);R.value=y.position.y=.02+V*(Tf(g.uniforms.uTime.value)-.02),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),A.updateWorldMatrix(!0,!1);let X=k.equals(A.matrixWorld)&&_.equals(A.projectionMatrix),Y=w.update(X),oe=performance.now()-i;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?M=D()&&(f.mirrorHold!=null||X):M=cp(X,Y,oe,o,D()),!(M&&f.mirrorHoldMode!=="texture")&&(A.getWorldDirection(T),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-T.y,0),1),y.material.uniforms.uVfov.value=Vo.degToRad(A.fov),T.y=0,T.lengthSq()>1e-6&&(T.normalize(),y.material.uniforms.uCamF.value.set(T.x,T.z)))}return{mesh:y,updateCamera:H,ripples:E}}function o4({polygon:e,center:t}){return e.map(([n,o],r)=>{let[s,a]=e[(r+1)%e.length],c=Math.hypot(s-n,a-o);if(!c)return[0,0,1];let d=(a-o)/c,u=(n-s)/c;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var N0=.008333333333333333,Yl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function fp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function dp(){return{remainder:0,trunk:fp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>fp(.53+.3*Yl(t),.3+.12*Yl(t+9),.95+.35*Yl(t+3),2.2))}}function up(e,t,n,o){let r=Math.hypot(...t),s=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let c=0;c<2;c++)e.a[c]=s*t[c]-a*e.d[c]-2*e.damping*e.w*e.v[c]-.24*(n?.[c]||0),e.v[c]+=e.a[c]*o,e.d[c]+=e.v[c]*o}function mp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=N0;)up(e.trunk,n,null,N0),e.branches.forEach((r,s)=>up(r,o[s],e.trunk.a,N0)),e.remainder-=N0}var js={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function hp({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new De,bbox:null,dynamics:dp(),uTrunk:{value:new De},uBranch:{value:Array.from({length:6},()=>new De)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new De},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let l=Array.from({length:6},(m,f)=>{let h=f*2.39996323;return u.at(this.cx+Math.cos(h)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(h)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});mp(this.dynamics,d,p,l),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,f)=>m.fromArray(this.dynamics.branches[f].d))}},o={centers:{value:js.centers.map(d=>new Z(d[0],d[1],d[2]))},radii:{value:js.radii.map(d=>new Z(...d))},right:{value:new Z(...js.right)},depth:{value:new Z(...js.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function s(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),p=d.image.width,l=d.image.height,m=document.createElement("canvas");m.width=p,m.height=l;let f=m.getContext("2d",{willReadFrequently:!0});f.drawImage(d.image,0,0);let h=f.getImageData(0,0,p,l),x=h.data,v=p*l,z=new Float32Array(v),b=0,y=0,g=0,S=0;for(let M=0;M<v;M++){let k=x[M*4],_=x[M*4+1],D=x[M*4+2],B=(Math.max(k,_,D)-Math.min(k,_,D))/255,H=Math.min(Math.max((B-.05)/.07,0),1),A=H*H*(3-2*H);z[M]=A,A>.95&&(b+=k,y+=_,g+=D,S++)}let w=b/Math.max(S,1),i=y/Math.max(S,1),E=g/Math.max(S,1),T=228;for(let M=0;M<v;M++){let k=z[M],_=M*4;if(k<.5)x[_]=w,x[_+1]=i,x[_+2]=E;else if(k<1)for(let D=0;D<3;D++)x[_+D]=Math.min(255,Math.max(0,(x[_+D]-(1-k)*T)/k));x[_+3]=Math.round(k*255)}f.putImageData(h,0,0),d.image=m,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${S} leaf texels of ${v}, backdrop -> (${w|0},${i|0},${E|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:s,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function pp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:s}){let a=new Bo,c={base:new Z(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new uf("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let f=m.shadow.camera;f.left=-_o.half,f.right=_o.half,f.top=_o.half,f.bottom=-_o.half,f.near=_o.near,f.far=_o.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let h=new Qr;h.position.set(8,2,0),a.add(h),m.target=h,a.add(m),a.add(new ff("#f4f2e8","#aeb492",.45)),c.light=m,d(.5)}function d(m){c.t=m;let f=(m-.5)*Math.PI*.85,h=c.base.clone().applyAxisAngle(new Z(0,1,0),f);t.value.copy(h).negate(),c.light.position.copy(h.multiplyScalar(-420)).add(c.light.target.position)}function u(m){n.value=m?1:0,o.value=m?1:0,m?e.add(a):e.remove(a)}function p(){if(!c.light)return;let m=s.shadow||4096;if(m!==c.light.shadow.mapSize.x){c.light.shadow.mapSize.set(m,m),c.light.shadow.map&&(c.light.shadow.map.dispose(),c.light.shadow.map=null);let f=4096/m;c.light.shadow.bias=-8e-5*f,c.light.shadow.normalBias=.055*f}}function l(){c.light&&(c.light.shadow.map&&(r.map.value=c.light.shadow.map.texture,r.matrix.value.copy(c.light.shadow.matrix),r.size.value.copy(c.light.shadow.mapSize)),r.on.value=a.parent===e&&c.light.shadow.map?r.strength??1:0)}return{SUN:c,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:p,updateShadowUniforms:l}}var r4=-4,vp=.02,O0=1.15,Zl=new Pe,I0=new Z,xp=Array.from({length:5},()=>new gi);function a4(e){let t=Zl.copy(e.projectionMatrix).elements;t[0]/=O0,t[5]/=O0,t[8]/=O0,t[9]/=O0,Zl.multiply(e.matrixWorldInverse);let n=Zl.elements;[[0,1],[0,-1],[1,1],[1,-1],[2,1]].forEach(([o,r],s)=>xp[s].setComponents(n[3]+r*n[o],n[7]+r*n[4+o],n[11]+r*n[8+o],n[15]+r*n[12+o]).normalize())}function s4(e,t,n){if(n.y>-.05)return!0;I0.copy(e).addScaledVector(n,Math.max(0,(e.y+t-r4)/-n.y));for(let o of[1,-1]){let r=!1,s=o*e.y+(o<0?2*vp:0),a=o*I0.y+(o<0?2*vp:0);for(let{normal:c,constant:d}of xp)if(c.x*e.x+c.y*s+c.z*e.z+d<-t&&c.x*I0.x+c.y*a+c.z*I0.z+d<-t){r=!0;break}if(!r)return!0}return!1}var q0=e=>e.userData.castIndex||e.geometry.index;function gp({renderer:e,light:t,knobs:n,on:o=null}){let r=e.shadowMap,s=r.render,a=e.getContext(),c=new Bo,d=new WeakSet,u=new WeakMap,p=[],l=[],m=[],f=[],h=[],x=[],v=null,z=!0,b=[],y=new Map,g=new Set,S=new Z,w=new Eo,i=new Z,E=new Pe,T=new Z,M=!0,k=null,_=2,D=.1,B=3;function H(U,I,N,W,q=!1){let O=U.geometry;if(!O||U.isInstancedMesh||U.isBatchedMesh||U.isSkinnedMesh||U.morphTargetInfluences||(!O.boundingSphere&&O.attributes.position?.array&&O.computeBoundingSphere(),!O.boundingSphere||!isFinite(O.boundingSphere.radius)||!I.camera.isOrthographicCamera))return null;w.copy(O.boundingSphere).applyMatrix4(U.matrixWorld);let F=I.camera,j=N*F.zoom/(F.right-F.left),ee=W*F.zoom/(F.top-F.bottom),ae=O.attributes._flower_root&&O.attributes.flowerWind?.normalized,ie=ae||q&&!U.customDepthMaterial?.52:_+D*w.radius,xe,ge;if((ae||q)&&O.boundingBox&&!O.boundingBox.isEmpty()){E.multiplyMatrices(I.matrix,U.matrixWorld);let pe=E.elements;O.boundingBox.getCenter(i).applyMatrix4(E),O.boundingBox.getSize(T).multiplyScalar(.5),xe=(Math.abs(pe[0])*T.x+Math.abs(pe[4])*T.y+Math.abs(pe[8])*T.z)*N+ie*j,ge=(Math.abs(pe[1])*T.x+Math.abs(pe[5])*T.y+Math.abs(pe[9])*T.z)*W+ie*ee}else i.copy(w.center).applyMatrix4(I.matrix),xe=(w.radius+ie)*j,ge=(w.radius+ie)*ee;let Se=Math.max(0,Math.floor(i.x*N-xe)-B),_e=Math.min(N,Math.ceil(i.x*N+xe)+B),he=Math.max(0,Math.floor(i.y*W-ge)-B),Me=Math.min(W,Math.ceil(i.y*W+ge)+B);return isFinite(Se+he+_e+Me)?_e>Se&&Me>he?[Se,he,_e,Me]:[0,0,0,0]:null}let A=(U,I)=>!!H(U,I,1,1)&&!s4(w.center,w.radius*(1+D)+_,S),R=U=>(U[2]-U[0])*(U[3]-U[1]);function L(U,I){U[0]=Math.min(U[0],I[0]),U[1]=Math.min(U[1],I[1]),U[2]=Math.max(U[2],I[2]),U[3]=Math.max(U[3],I[3])}function C(U,I){if(!b.length)return 0;if(b.length===1)return R(b[0])/(U*I);let N=b[0].slice(),W=0;for(let q of b)L(N,q),W+=R(q);return b.length>1&&R(N)<=W&&(b.length=1,b[0]=N,W=R(N)),W/(U*I)}let P={builds:0,away:0,bare:!1,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},V=()=>{},X=U=>!!(U.userData.shadowDynamic||U.customDepthMaterial&&!U.userData.shadowStatic||U.isSkinnedMesh||U.morphTargetInfluences||d.has(U)),Y=U=>{h.push(U,U.visible,U.side,U.shadowSide,U.alphaTest,U.map,U.alphaMap)};function oe(U){p.length=l.length=f.length=h.length=0;let I=t.shadow;h.push(I.mapSize.x,I.mapSize.y);for(let N of I.matrix.elements)h.push(N);U.traverseVisible(N=>{if(!N.castShadow||!(N.isMesh||N.isLine||N.isPoints))return;let W=u.get(N);if(W&&!d.has(N)&&!N.matrixWorld.equals(W.matrix)&&d.add(N),X(N)){f.push(N);return}p.push(N);let q=N.geometry;W&&W.index!==q0(N)&&l.push(N),h.push(N,q,q.drawRange.start,q.drawRange.count,N.frustumCulled,N.customDepthMaterial),Array.isArray(N.material)?N.material.forEach(Y):Y(N.material)}),P.staticCasters=p.length,P.dynamicCasters=f.length}let Q=U=>U.isMesh&&!U.isInstancedMesh&&!U.isBatchedMesh&&!Array.isArray(U.material)&&!U.material.displacementMap&&(!U.customDepthMaterial||U.customDepthMaterial.userData.warped);function J(U,I,N){let W=null;for(let q of l){let O=q.userData.lod,F=u.get(q).index,j=q0(q);if(!Q(q)||!O||!O.far||!(F===O.far&&j===O.near||F===O.near&&j===O.far))return null;let ee=H(q,U,I,N,!0);if(!ee||!R(ee))return null;W?L(W,ee):W=ee}return W&&R(W)<.5*I*N?W:null}let se=()=>{if(h.length!==x.length)return!0;for(let U=0;U<h.length;U++)if(h[U]!==x[U])return!0;return!1},te=(U,I)=>{let N=new Zn(U,I,{minFilter:Tn,magFilter:Tn});return N.texture.name="sun.shadowCache",N},ne=(U,I)=>{let N=e.info.render,W=N.triangles,q=N.calls;U(),I.tris=N.triangles-W,I.calls=N.calls-q};return r.render=function(U,I,N){let W=n.shadowCache===!1||this.type===N1;if(W&&v&&(v.dispose(),v=null,x.length=0),W||!this.enabled||!this.autoUpdate&&!this.needsUpdate||U.length!==1||U[0]!==t)return s.call(this,U,I,N);let q=t.shadow,O=q.mapSize.x,F=q.mapSize.y,j=e.getRenderTarget(),ee=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(q.map||(q.map=te(O,F),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!v||v.width!==O||v.height!==F)&&(v&&v.dispose(),v=te(O,F),z=!0,P.reason="size"),oe(I),se()&&(z=!0,P.reason=P.reason||"casters"),g.clear(),P.bare=!1,N?.isPerspectiveCamera&&n.shadowSight!==!1&&!n.shadowHold&&n.shadowEveryFrame!==!1){a4(N),q.camera.getWorldDirection(S);for(let Me of f)A(Me,q)&&g.add(Me);let he=g.size===f.length;for(let Me=0;he&&Me<p.length;Me++)he=A(p[Me],q);P.bare=he,he&&o&&(o.value=0)}b.length=0;for(let[he,Me]of y)g.has(he)||(b.push(Me),y.delete(he));if(z||l.length){let he=z||n.shadowPartial===!1?null:J(q,O,F);if(he){let[pe,Le,Ae,Rt]=he;v.scissor.set(pe,Le,Ae-pe,Rt-Le),v.scissorTest=!0;for(let ot of p){let Ct=Q(ot)&&H(ot,q,O,F,!0);Ct&&(Ct[0]>=Ae||Ct[1]>=Rt||Ct[2]<=pe||Ct[3]<=Le)&&m.push(ot)}}let Me=q.map;q.map=v;for(let pe of f)pe.castShadow=!1;for(let pe of m)pe.castShadow=!1;try{this.needsUpdate=!0,ne(()=>s.call(this,U,I,N),P.build)}finally{for(let pe of f)pe.castShadow=!0;for(let pe of m)pe.castShadow=!0;m.length=0,q.map=Me,v.scissorTest=!1}for(let pe of p){let Le=u.get(pe);Le?(Le.matrix.copy(pe.matrixWorld),Le.index=q0(pe)):u.set(pe,{matrix:pe.matrixWorld.clone(),index:q0(pe)})}x.length=0;for(let pe of h)x.push(pe);z=!1,P.builds++,P.builtAt=performance.now(),P.lastReason=P.reason||"indices",P.reason="",he?b.push(he):M=!0}let ie=M||n.shadowPartial===!1||q.map!==k?1:C(O,F),xe=ie>.5;if(k=q.map,P.copied=xe?1:ie,xe&&y.clear(),P.away=g.size,g.size){let he=0;for(let Me of f)g.has(Me)||(f[he++]=Me);f.length=he}if(!f.length&&!b.length&&!xe){P.frame.tris=P.frame.calls=0,this.needsUpdate=!1;return}e.setRenderTarget(q.map);let ge=e.properties,Se=e.state;if(Se.setScissorTest(!1),Se.bindFramebuffer(a.READ_FRAMEBUFFER,ge.get(v).__webglFramebuffer),Se.bindFramebuffer(a.DRAW_FRAMEBUFFER,ge.get(q.map).__webglFramebuffer),xe)a.blitFramebuffer(0,0,O,F,0,0,O,F,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let he of b)a.blitFramebuffer(he[0],he[1],he[2],he[3],he[0],he[1],he[2],he[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);Se.bindFramebuffer(a.READ_FRAMEBUFFER,null),Se.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),M=!1;for(let he of f){let Me=H(he,q,O,F);if(!Me){M=!0;break}R(Me)&&y.set(he,Me)}c.children=f;let _e=e.clear;e.clear=V;try{this.needsUpdate=!0,ne(()=>s.call(this,U,c,N),P.frame)}finally{e.clear=_e,c.children=[]}e.setRenderTarget(j,ee,ae),this.needsUpdate=!1},{stats:P,invalidate:(U="invalidate")=>{z=!0,P.reason=U},get cache(){return v}}}function yp(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,s=r[0]/o[0],a=r[4]/o[5];if(!(-r[8]+s*o[8]+a*o[9]>Math.abs(s)+Math.abs(a)))return!1;let d=0;for(let p of n.uBranch.value)d=Math.max(d,p.length());let u=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+u}var i4=18/36;function G0(e){return 2*Math.atan(i4/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(G0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Ql=-.135;function c4(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Ql+t*(-.2068-Ql))*n}var wp=.122,Ub={w:3840,h:1600,ax:3840*(.5-Ql),ay:1600*(.5+wp)};function bp({canvas:e}){let t=new xi(G0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:wp,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,c4(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new Z(3,4.45,120),s=new Z(8,4.45,0);t.position.copy(r);let a=null,c=null,d={target:s.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>c||=import("./OrbitControls-6KGTPVU4.js").then(({OrbitControls:b})=>{let y=new b(t,e);y.target=d.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!p.on,a=y}),p=null,l=()=>{};function m(b){p=b.FLY,l=()=>b.syncFromCamera()}function f(b,y,g,S,w,i){return t.position.set(b,y,g),t.lookAt(S,w,i),l(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function h(b){if(p.on=b==="fly",p.on)d.update(),l(),a&&(a.enabled=!1);else{let g=new Z;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=p.fov0,o(),a?(a.enabled=!0,a.update()):u().catch(S=>{c=null,console.error("the orbit camera did not load",S)})}let y=document.getElementById("c-cam");y&&y.value!==b&&(y.value=b)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(s),t.up.set(0,1,0),t.lookAt(s),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=G0(t.aspect),o(),t.updateProjectionMatrix(),p.on=!0,l();let b=document.getElementById("c-cam");b&&(b.value="fly")}let v=1.33;function z(){x(),t.position.lerpVectors(s,r,v),d.target.copy(s)}return{camera:t,controls:d,heroFov:G0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:s,DEFAULT_PULLBACK:v,LOOKAT:f,setCamMode:h,restoreHero:x,restoreDefault:z,bindFly:m}}var ho=.008333333333333333,l4=ho*ho,Jl=Math.exp(-.7*ho),f4=28,Ks=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let s=[];this.accumulator=0,this.time=0;let a=(u,p,l)=>{let m=Math.hypot(...[0,1,2].map(f=>o[u*3+f]-o[p*3+f]));s.push({a:u,b:p,length:m,compliance:l})};for(let u=0;u<n;u++)for(let p=0;p<t;p++){let l=u*t+p;p+1<t&&a(l,l+1,1e-8),u+1<n&&a(l,l+t,1e-8),p+1<t&&u+1<n&&(a(l,l+t+1,5e-8),a(l+1,l+t,5e-8)),p+2<t&&a(l,l+2,2e-4),u+2<n&&a(l,l+2*t,2e-4)}let c=s.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=c.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),c.forEach((u,p)=>{this.give[p*2]=this.inv[u.a],this.give[p*2+1]=this.inv[u.b],this.ends[p*2]=u.a*3,this.ends[p*2+1]=u.b*3,this.length[p]=u.length,this.alpha[p]=u.compliance/l4,this.share[p]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[p])}),this.taut=s.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let p=r[0],l=1/0;for(let m of r){let f=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[m*3+h]));f<l&&(l=f,p=m)}this.tetherPin[u]=p*3,this.tetherLength[u]=l*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=ho;)this.substep(n,o),this.accumulator-=ho}substep(t,n){let{x:o,previous:r,velocity:s,inv:a,rest:c,nx:d,ny:u}=this,p=a.length;r.set(o),this.time+=ho;let l=this.time*2.6,m=this.time*4.3;for(let w=0,i=0,E=0;w<p;w++,++E===d&&(E=0,i++)){let T=w*3;if(!a[w]){o[T]=c[T],o[T+1]=c[T+1],o[T+2]=c[T+2],s[T]=s[T+1]=s[T+2]=0;continue}let M=E>0?T-3:T,k=E+1<d?T+3:T,_=i>0?T-3*d:T,D=i+1<u?T+3*d:T,B=r[k]-r[M],H=r[k+1]-r[M+1],A=r[k+2]-r[M+2],R=r[D]-r[_],L=r[D+1]-r[_+1],C=r[D+2]-r[_+2],P=H*C-A*L,V=A*R-B*C,X=B*L-H*R,Y=Math.sqrt(P*P+V*V+X*X)||1;P/=Y,V/=Y,X/=Y;let oe=t(r[T],r[T+1],r[T+2]),Q=oe[0],J=oe[1],se=Q-s[T],te=-s[T+1],ne=J-s[T+2],K=se*P+te*V+ne*X,U=Math.sqrt(Q*Q+J*J),I=Math.max(0,Math.min(1,(3.5-U)/1.5)),N=1+3*I*I*(3-2*I),W=c[T]*.72+c[T+2]*.61,q=I*Math.min(1.3,U*1.35)*(.72*Math.sin(l+W+c[T+1]*.65)+.28*Math.sin(m+W*1.7-c[T+1]*1.2)),O=K+q,F=Math.max(-28,Math.min(28,1.05*N*O*Math.abs(O))),j=(.06+.18*Math.min(10,Math.sqrt(se*se+te*te+ne*ne)))*(1+1.8*I);s[T]=(s[T]+(F*P+j*(se-K*P))*ho)*Jl,s[T+1]=(s[T+1]+(F*V+j*(te-K*V)-9.81)*ho)*Jl,s[T+2]=(s[T+2]+(F*X+j*(ne-K*X))*ho)*Jl,o[T]+=s[T]*ho,o[T+1]+=s[T+1]*ho,o[T+2]+=s[T+2]*ho}let{ends:f,give:h,length:x,alpha:v,lambda:z,share:b,tetherPin:y,tetherLength:g}=this,S=x.length;z.fill(0);for(let w=0;w<f4;w++){for(let i=0;i<S;i++){let E=f[i*2],T=f[i*2+1],M=o[T]-o[E],k=o[T+1]-o[E+1],_=o[T+2]-o[E+2],D=Math.sqrt(M*M+k*k+_*_)||1e-9,B=(x[i]-D-v[i]*z[i])*b[i];z[i]+=B;let H=B/D,A=h[i*2]*H,R=h[i*2+1]*H;o[E]-=A*M,o[E+1]-=A*k,o[E+2]-=A*_,o[T]+=R*M,o[T+1]+=R*k,o[T+2]+=R*_}for(let i=0;i<p;i++)if(a[i]){let E=i*3,T=y[i],M=g[i],k=o[E]-c[T],_=o[E+1]-c[T+1],D=o[E+2]-c[T+2],B=k*k+_*_+D*D;if(B>M*M){let H=M/Math.sqrt(B);o[E]=c[T]+k*H,o[E+1]=c[T+1]+_*H,o[E+2]=c[T+2]+D*H}o[E+1]<n&&(o[E+1]=n)}}for(let w=0;w<p;w++)if(a[w]){let i=w*3;s[i]=(o[i]-r[i])/ho,s[i+1]=(o[i+1]-r[i+1])/ho,s[i+2]=(o[i+2]-r[i+2])/ho}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Sp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),u4(e)}function u4(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Pe).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new at().setFromObject(e)}function Mp(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let s=0;s<t.length;s+=3){let[a,c,d]=[t[s]*3,t[s+1]*3,t[s+2]*3],u=(l,m,f)=>e[l+f]-e[m+f],p=[0,1,2].map(l=>{let m=(l+1)%3,f=(l+2)%3;return u(d,c,m)*u(a,c,f)-u(d,c,f)*u(a,c,m)});for(let l of[a,c,d])for(let m=0;m<3;m++)r[l+m]+=p[m]}for(let s=0;s<r.length;s+=3){let a=1/(Math.hypot(r[s],r[s+1],r[s+2])||1);r[s]*=a,r[s+1]*=a,r[s+2]*=a}for(let s=0;s<e.length/3;s++){let a=Math.round(e[s*3]*2e4)+","+Math.round(e[s*3+1]*2e4)+","+Math.round(e[s*3+2]*2e4),c=n.get(a);if(!c){n.set(a,[[s]]);continue}let d=c.find(([u])=>r[u*3]*r[s*3]+r[u*3+1]*r[s*3+1]+r[u*3+2]*r[s*3+2]>.15);d?d.push(s):c.push([s])}for(let s of n.values())for(let a of s)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Ep(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,s=0,a=n+1+t[n];for(let d=n+1;d<a;d++){let u=t[d]*3;o+=e[u],r+=e[u+1],s+=e[u+2]}let c=1/(Math.sqrt(o*o+r*r+s*s)||1);o*=c,r*=c,s*=c;for(let d=n+1;d<a;d++){let u=t[d]*3;e[u]=o,e[u+1]=r,e[u+2]=s}}}function d4(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),s=new Float64Array(r.length),a=new Float64Array(o.length);for(let c=0;c<o.length;c++){let d=n[c];o[c]=d.id,a[c]=d.blend,r.set(d.keys,c*4),s.set(d.weights,c*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:s,blend:a}})}var m4=1/30;function zp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let s=this.bind(o),a=performance.now();for(;!s.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,s=r.attributes.position,a=Float32Array.from(s.array),c=s.count;o.updateWorldMatrix(!0,!1);for(let H=0;H<c;H++)a[H*3+1]=-s.getZ(H),a[H*3+2]=s.getY(H);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),p=new e.Vector3(u.z,0,-u.x),l=H=>.208+.12*H*H,m=new Uint8Array(c),f=Int32Array.from({length:c},(H,A)=>A),h=H=>{for(;f[H]!==H;)f[H]=f[f[H]],H=f[H];return H},x=(H,A)=>{m[H]&&m[A]&&(f[h(H)]=h(A))},v=new Map;for(let H=0;H<c;H++){H%2048||(yield);let A=a[H*3],R=a[H*3+2];if(m[H]=Math.abs(A)<.858&&R<l(A)-.012,!m[H])continue;let L=A>.704?1:0,C=Math.round(A*1e4),P=Math.round(a[H*3+1]*1e4),V=Math.round(R*1e4),X=Math.abs(C)<5e4&&Math.abs(P)<5e4&&Math.abs(V)<5e4?(((C+5e4)*100001+(P+5e4))*100001+(V+5e4))*2+L:`${C},${P},${V},${L}`;v.has(X)?x(H,v.get(X)):v.set(X,H)}let z=r.index?.array||Uint32Array.from({length:c},(H,A)=>A);for(let H=0;H<z.length;H+=3)for(let A=0;A<3;A++){!A&&!(H%6144)&&(yield);let R=z[H+A],L=z[H+(A+1)%3];a[R*3]>.704==a[L*3]>.704&&x(R,L)}let b=new Map;for(let H=0;H<c;H++){if(H%4096||(yield),!m[H])continue;let A=h(H);b.has(A)||b.set(A,[]),b.get(A).push(H)}let y=[...b.values()].filter(H=>H.length>150),g=.004,S=.003,w=new Map,i=new Uint8Array(c),E=(H,A,R)=>Math.abs(H)<5e4&&Math.abs(A)<5e4&&Math.abs(R)<5e4?((H+5e4)*100001+(A+5e4))*100001+(R+5e4):`${H},${A},${R}`,T=0;for(let H=0;H<y.length;H++)for(let A of y[H]){T++%1024||(yield),i[A]=1;let R=E(Math.floor(a[A*3]/g),Math.floor(a[A*3+1]/g),Math.floor(a[A*3+2]/g));w.has(R)||w.set(R,[]),w.get(R).push({id:A,garment:H})}for(let H=0;H<c;H++)if(m[H]&&!i[H]){T++%384||(yield);let A=a[H*3],R=a[H*3+1],L=a[H*3+2],C=Math.floor(A/g),P=Math.floor(R/g),V=Math.floor(L/g),X=-1,Y=S*S;for(let oe=-1;oe<=1;oe++)for(let Q=-1;Q<=1;Q++)for(let J=-1;J<=1;J++)for(let se of w.get(E(C+oe,P+Q,V+J))||[]){let te=se.id*3,ne=A-a[te],K=R-a[te+1],U=L-a[te+2],I=ne*ne+K*K+U*U;I<Y&&(Y=I,X=se.garment)}X>=0&&y[X].push(H)}yield,Sp(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let M=new Int8Array(c).fill(-1);y.forEach((H,A)=>{for(let R of H)M[R]=A});let k=this.line=Gu(r,H=>M[H]>=0);r.index&&r.setIndex(k.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let _=[];for(let H of y){let A=1/0,R=-1/0,L=1/0;for(let se of H)A=Math.min(A,a[se*3]),R=Math.max(R,a[se*3]),L=Math.min(L,a[se*3+2]);let C=d.getMaxScaleOnAxis(),P=(R-A)*C,V=Math.max(5,Math.ceil(P/.09)+1),X=Math.max(5,Math.ceil((l((A+R)/2)-L)*C/.09)+1),Y=[],oe=new e.Vector3;for(let se=0;se<X;se++)for(let te=0;te<V;te++){let ne=A+(R-A)*te/(V-1),K=se/(X-1);oe.set(ne,0,l(ne)+(L-l(ne))*K).applyMatrix4(d),Y.push(...oe.toArray())}let Q=new Ks({nx:V,ny:X,positions:Y,pins:[0,V-1]}),J=[];for(let se of H){T++%1024||(yield);let te=a[se*3],ne=a[se*3+2],K=Math.max(0,Math.min(V-1.00001,(te-A)/(R-A)*(V-1))),U=Math.max(0,Math.min(X-1.00001,(l(te)-ne)/(l(te)-L)*(X-1))),I=Math.floor(K),N=Math.floor(U),W=K-I,q=U-N,O=[N*V+I,N*V+I+1,(N+1)*V+I,(N+1)*V+I+1],F=[(1-W)*(1-q),W*(1-q),(1-W)*q,W*q],j=(l(te)-ne)*C,ee=Math.min(1,Math.max(0,(j-.03)/.09));J.push({id:se,keys:O,weights:F,blend:ee})}this.garments.push({patch:Q,binding:J,normal:p}),_.push({ids:H,w:(R-A)*C,x:(A+R)/2,at:se=>[(a[se*3]-A)*C,(l(a[se*3])-a[se*3+2])*C]})}yield;let D=Wu(c,_.sort((H,A)=>H.x-A.x),r.index?.array),B=_.map(H=>{let A=Math.ceil(H.w*100)+1,R=new Float64Array(A),L=new Uint16Array(A);for(let C of H.ids)if(D[C*4+1]<900){let V=Math.min(A-1,Math.floor(D[C*4]/100));R[V]+=D[C*4+2],L[V]++}return C=>{let P=C*100-.5,V=Math.floor(P),X=Y=>{for(let oe=0;oe<9;oe++)for(let Q of[Y-oe,Y+oe])if(Q>=0&&Q<A&&L[Q])return R[Q]/L[Q];return 0};return X(V)+(X(V+1)-X(V))*(P-V)}});for(let H of k.strays){let A=-1,R=null,L=.1;_.forEach((C,P)=>{let V=C.at(H),X=Math.max(-V[0],V[0]-C.w,0);(X<L||X===L&&A>=0&&C.w<_[A].w)&&(L=X,A=P,R=[Math.min(C.w,Math.max(0,V[0])),Math.max(0,V[1])])}),A>=0&&(D[H*4]=R[0]*1e4,D[H*4+1]=R[1]*1e4,D[H*4+2]=B[A](R[0]),D[H*4+3]=A+2)}r.setAttribute("aCloth",new e.BufferAttribute(D,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((H,A)=>H+A.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(p){console.warn("cloth worker unavailable, solving on the main thread",p);return}let s=this.mesh.geometry,a=s.index?Int32Array.from(s.index.array):Int32Array.from({length:this.position.count},(p,l)=>l);r.onmessage=p=>{let l=p.data;if(l.type==="ready"){this.affected=l.affected,this.normal.array.set(l.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(l.type==="result"){let m=new Float32Array(l.data),f=m.length,h=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let z=this.from,b=this.to,y=this.alpha;for(let g=0;g<f;g++)z[g]+=(b[g]-z[g])*y;h=b}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(l.dt||0,Math.min(v,.25),.001),this.buffer=h?h.buffer:null,this.inFlight=!1,this.lastMaxStretch=l.maxStretch}},r.onerror=p=>{console.warn("cloth worker failed, solving on the main thread",p.message||p),this.worker=null,this.workerReady=!1,this.inFlight=!1};let c=Float32Array.from(this.rest),d=d4(this),u=[a.buffer,c.buffer];for(let p of d)u.push(p.keys.buffer,p.weights.buffer,p.blend.buffer,p.ids.buffer);r.postMessage({type:"init",rest:c,index:a,garments:d,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,m4);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[c,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:c,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let c=this.from,d=this.to,u=this.alpha,p=this.position.array,l=this.normal.array,m=this.affected;for(let f=0;f<m.length;f++){let h=m[f]*3,x=f*6;p[h]=c[x]+(d[x]-c[x])*u,p[h+1]=c[x+1]+(d[x+1]-c[x+1])*u,p[h+2]=c[x+2]+(d[x+2]-c[x+2])*u;let v=c[x+3]+(d[x+3]-c[x+3])*u,z=c[x+4]+(d[x+4]-c[x+4])*u,b=c[x+5]+(d[x+5]-c[x+5])*u,y=Math.sqrt(v*v+z*z+b*b)||1;l[h]=v/y,l[h+1]=z/y,l[h+2]=b/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,s=this.normal.array;for(let{patch:a,binding:c}of this.garments){a.step(o,t);for(let{id:d,keys:u,weights:p,blend:l}of c)for(let m=0;m<3;m++){let f=0;for(let h=0;h<4;h++)f+=(a.x[u[h]*3+m]-a.rest[u[h]*3+m])*p[h];r[d*3+m]=this.rest[d*3+m]+f*l,s[d*3+m]=this.restNormal[d*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Ep(this.normal.array,this.joined||=Mp(this.rest,this.mesh.geometry.index.array))}}}function Tp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Z(.9207,.3903,0)}},s=e;function a(g,S){let w=Math.sin(g*127.1+S*311.7)*43758.5453;return w-Math.floor(w)}let c=new Float64Array(256*6).fill(NaN);function d(g,S,w){c[g]=S,c[g+1]=w,c[g+2]=a(S,w),c[g+3]=a(S+1,w),c[g+4]=a(S,w+1),c[g+5]=a(S+1,w+1)}function u(g,S){let w=((S&15)*16+(g&15))*6;return(c[w]!==g||c[w+1]!==S)&&d(w,g,S),w+2}function p(g,S){let w=Math.floor(g),i=Math.floor(S),E=g-w,T=S-i;E=E*E*(3-2*E),T=T*T*(3-2*T);let M=u(w,i),k=c[M],_=c[M+1],D=c[M+2],B=c[M+3];return(k*(1-E)+_*E)*(1-T)+(D*(1-E)+B*E)*T}let l=new Float64Array(8),m=(g,S)=>{l[g]=c[S],l[g+1]=c[S+1],l[g+2]=c[S+2],l[g+3]=c[S+3]},f=ts.toHalfFloat;function h(){let g=0,S=0;for(;g===0;)g=Math.random();for(;S===0;)S=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*S)}let x={x:NaN,y:NaN,z:NaN},v={dir:new De(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*h(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,S,w,i){return x.x=g,x.y=S,x.z=w,this.atPoint(x,i)},atPoint({x:g,y:S,z:w},i){let E=this.dir,T=g*E.x+w*E.y-this.adv,M=-g*E.y+w*E.x,k=p(T*.04,M*.1),_=p(T*.17+7.3,M*.24-3.1),D=.45+1*k+.35*(_-.5),B=.55+.45*Math.min(Math.max((S-s+.4)/5,0),1),H=this.U*D*B,A=(_-.5)*.45,R=Math.cos(A),L=Math.sin(A);return i.x=H*(E.x*R-E.y*L),i.y=H*(E.x*L+E.y*R),i}},z={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new De},uSize:{value:new De(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let S=this.W*this.H;this.d=new Float32Array(S*2),this.v=new Float32Array(S*2),this.w0=new Float32Array(S);for(let w=0;w<this.H;w++)for(let i=0;i<this.W;i++)this.w0[w*this.W+i]=2*Math.PI*(1.15+.09*(p(i*.11,w*.13)-.5));this.data=new Uint16Array(S*4),this.tex=new Jn(this.data,this.W,this.H,Yr,Yn),this.tex.minFilter=this.tex.magFilter=un,this.tex.wrapS=this.tex.wrapT=mi,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:S,H:w,d:i,v:E,w0:T,data:M}=this,k=this.uSize.value.x/S,_=this.uSize.value.y/w,D=this.uMin.value.x,B=this.uMin.value.y,H=.38,A=.7,R=.16,L=3,C=v.dir.x,P=v.dir.y,V=v.adv,X=v.U,Y=.55+.45*Math.min(Math.max((s+.4-s+.4)/5,0),1),oe=NaN,Q=NaN,J=NaN,se=NaN;for(let te=0;te<w;te++){let ne=B+(te+.5)*_,K=ne*P,U=ne*C;for(let I=0;I<S;I++){let N=te*S+I,W=N*2,q=D+(I+.5)*k,O=q*C+K-V,F=-q*P+U,j=O*.04,ee=F*.1,ae=Math.floor(j),ie=Math.floor(ee);j-=ae,ee-=ie,j=j*j*(3-2*j),ee=ee*ee*(3-2*ee),(ae!==oe||ie!==Q)&&(oe=ae,Q=ie,m(0,u(ae,ie)));let xe=(l[0]*(1-j)+l[1]*j)*(1-ee)+(l[2]*(1-j)+l[3]*j)*ee;j=O*.17+7.3,ee=F*.24-3.1,ae=Math.floor(j),ie=Math.floor(ee),j-=ae,ee-=ie,j=j*j*(3-2*j),ee=ee*ee*(3-2*ee),(ae!==J||ie!==se)&&(J=ae,se=ie,m(4,u(ae,ie)));let ge=(l[4]*(1-j)+l[5]*j)*(1-ee)+(l[6]*(1-j)+l[7]*j)*ee,Se=X*(.45+1*xe+.35*(ge-.5))*Y,_e=(ge-.5)*.45,he=Math.cos(_e),Me=Math.sin(_e),pe=Se*(C*he-P*Me),Le=Se*(C*Me+P*he),Ae=Math.sqrt(pe*pe+Le*Le),Rt=T[N],ot=I>0?W-2:W,Ct=I<S-1?W+2:W,an=te>0?W-2*S:W,sn=te<w-1?W+2*S:W,ve=i[ot]+i[Ct]+i[an]+i[sn]-4*i[W],Ge=i[ot+1]+i[Ct+1]+i[an+1]+i[sn+1]-4*i[W+1],ft=A*Ae*pe-Rt*Rt*i[W]-2*H*Rt*E[W]+L*ve,yt=A*Ae*Le-Rt*Rt*i[W+1]-2*H*Rt*E[W+1]+L*Ge;E[W]+=ft*g,E[W+1]+=yt*g,i[W]+=E[W]*g,i[W+1]+=E[W+1]*g;let st=Math.sqrt(i[W]*i[W]+i[W+1]*i[W+1]);st>R&&(i[W]*=R/st,i[W+1]*=R/st),M[N*4]=f(i[W]),M[N*4+1]=f(i[W+1]),M[N*4+2]=f(Ae)}}this.tex.needsUpdate=!0}},b=new De,y=zp(Fe,(g,S,w)=>(v.at(g,S,w,b),[b.x,b.y]),n?null:{url:t,dir:v.dir.toArray(),top:s,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:z,Cloth:y}}function kp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),s=-1,a=0,c=0,d=0,u="loading",p=f=>{if(!Number.isFinite(f))return;a=Math.max(a,Math.min(1,f));let h=a===1?100:Math.min(99,Math.round(a*100));h!==s&&(s=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),r&&(r.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},l=f=>{Number.isFinite(f)&&(c=Math.max(c,f),p(c))},m=f=>{clearInterval(d),d=setInterval(()=>{if(a>=f-5e-4){clearInterval(d);return}p(Math.max(c,a+(f-a)*.08))},120)};return p(.02),e(f=>{if(f.type==="progress"&&f.total)l(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];h&&typeof f.frac=="number"?(clearInterval(d),l(h[0]+(h[1]-h[0])*Math.min(1,f.frac))):h&&(l(h[0]),m(f.stage==="warming"?.855:h[1]))}else f.type==="ready"&&(clearInterval(d),l(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||u==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&l(Math.min(.99,f.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var _p=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Rp=e=>Math.atan2(Math.sin(e),Math.cos(e)),h4=1.9;function Ap({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:s,onChange:a,enabled:c,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},p=(I=innerWidth/innerHeight)=>{let N=_p((I-.5)/1.1),W=u.tall,q=u.wide,O=W.fov+(q.fov-W.fov)*N,F=2*Math.atan(Math.tan(u.open*Math.PI/180)/I)*180/Math.PI;return{fov:Math.min(O,Math.max(32,F)),pitch:W.pitch+(q.pitch-W.pitch)*N}},l=0,m=I=>{I===l&&!I||(l=I,d(I,p().fov,u.near))},f=null,h=[],x="free",v=null,z=new mf,b=new De;function y(I){I.updateWorldMatrix(!0,!1);let N=I.geometry;N.boundingBox||N.computeBoundingBox();let W=N.boundingBox.clone(),q=N.attributes.position,O=-1/0,F=new Z,j=(W.max.x-W.min.x)*.2,ee=(W.min.z+W.max.z)/2;if(q&&q.array)for(let ge=0;ge<q.count;ge++)F.fromBufferAttribute(q,ge),Math.abs(F.x)<j&&F.z>ee&&F.y>O&&(O=F.y);Number.isFinite(O)||(O=W.min.y+(W.max.y-W.min.y)*.4);let ae=I.matrixWorld.clone(),ie=new Z(0,O,ee+(W.max.z-ee)*.15).applyMatrix4(ae),xe=new Z().setFromMatrixColumn(ae,2);xe.y=0,xe.normalize(),f={mat:ae,inv:ae.clone().invert(),bb:W,seat:ie,fwd:xe}}function g(I,N=0){I.updateWorldMatrix(!0,!1);let W=I.geometry;W.boundingBox||W.computeBoundingBox();let q=W.boundingBox.clone();N&&q.expandByScalar(-N),h.push({inv:I.matrixWorld.clone().invert(),bb:q})}let S=new Z,w=new Z,i=new at,E=new Y1,T=new Z;function M(I,N,W,q,O){if(S.copy(W.origin).applyMatrix4(I),w.copy(W.direction).transformDirection(I),i.copy(N),q){let F=new Z().setFromMatrixColumn(O,0).length(),j=new Z().setFromMatrixColumn(O,1).length(),ee=new Z().setFromMatrixColumn(O,2).length();i.min.x-=q/F,i.max.x+=q/F,i.min.y-=q/j,i.max.y+=q/j,i.min.z-=q/ee,i.max.z+=q/ee}return E.set(S,w),E.intersectBox(i,T)?T.applyMatrix4(I.clone().invert()).distanceTo(W.origin):1/0}function k(I,N,W){if(!f||!c())return!1;let q=t.getBoundingClientRect();b.set((I-q.left)/q.width*2-1,-((N-q.top)/q.height)*2+1),e.updateMatrixWorld(),z.setFromCamera(b,e);let O=z.ray,F=f.seat.distanceTo(O.origin),j=q.height/2/Math.tan(e.fov*Math.PI/360),ee=Math.max(.05,(W?14:4)*F/j),ae=M(f.inv,f.bb,O,ee,f.mat);if(!Number.isFinite(ae))return!1;for(let ie of h)if(M(ie.inv,ie.bb,O,0,null)<ae-.3)return!1;if(s()){let ie=s(),xe=O.origin.x-ie.x,ge=O.origin.z-ie.z,Se=O.direction.x,_e=O.direction.z,he=Se*Se+_e*_e,Me=2*(xe*Se+ge*_e),pe=xe*xe+ge*ge-.6*.6,Le=Me*Me-4*he*pe;if(he>1e-9&&Le>0){let Ae=(-Me-Math.sqrt(Le))/(2*he);if(Ae>0&&Ae<ae-.3&&O.origin.y+O.direction.y*Ae<ie.top)return!1}}return!0}let _=(I,N,W,q=new Z)=>q.set(f.seat.x+f.fwd.x*W-f.fwd.z*I,f.seat.y+N,f.seat.z+f.fwd.z*W+f.fwd.x*I),D=()=>Math.atan2(-f.fwd.x,-f.fwd.z);function B(I,N,W=new Z){_(0,u.up+Math.sin(N)*u.nod,u.ahead,W);let q=u.lean+u.dip*_p((-N-.15)/.75);return W.x+=Math.sin(I)*q,W.z+=Math.cos(I)*q,W}let H=()=>{let I=D(),{pitch:N}=p();return{pos:B(I,N),yaw:I,pitch:N}};function A(){let I=new Z;f.mat.decompose(new Z,new xo,I);let N=f.seat.clone().applyMatrix4(f.inv),W=_(0,0,(f.bb.max.z-N.z)*I.z+h4+.35),q=s();if(q){let O=W.x-q.x,F=W.z-q.z,j=Math.hypot(O,F);if(j<q.r+.2){let ee=(q.r+.2)/Math.max(j,.001);W.x=q.x+O*ee,W.z=q.z+F*ee}}return W.y=Math.max(1.2,r(W.x,W.z)+1.8),{pos:W,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let R=I=>(I=Math.pow(I,.85),I*I*I*(I*(6*I-15)+10));function L(I){let N=0;for(let ee=1;ee<I.length;ee++)N+=Math.hypot(I[ee].x-I[ee-1].x,I[ee].z-I[ee-1].z);let W=Math.min(600,Math.max(8,Math.ceil(N/.08))),q=N/W,O=[I[0]],F=1,j=0;for(let ee=1;ee<W;ee++){let ae=I[F-1],ie=I[F],xe=Math.hypot(ie.x-ae.x,ie.z-ae.z);for(;ee*q-j>xe&&F<I.length-1;)j+=xe,F++,ae=ie,ie=I[F],xe=Math.hypot(ie.x-ae.x,ie.z-ae.z);let ge=(ee*q-j)/(xe||1);O.push({x:ae.x+(ie.x-ae.x)*ge,z:ae.z+(ie.z-ae.z)*ge})}if(O.push(I.at(-1)),I.length>2)for(let ee=Math.ceil(2*(.4/q)**2)+6;ee--;){let ae=O[0];for(let ie=1;ie<W;ie++){let xe=O[ie];O[ie]={x:xe.x*.5+(ae.x+O[ie+1].x)*.25,z:xe.z*.5+(ae.z+O[ie+1].z)*.25},ae=xe}}return{p:O,L:N}}let C=.8,P=new Z;function V(I,N,W,q,O=Rp(N.yaw-n.yaw)){let F=(q==="seated"?n.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),v={lens:l,T:W,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:O,end:N,way:W?L([{x:e.position.x,z:e.position.z},...I,{x:N.pos.x,z:N.pos.z}]):null,coast:F,t:0,next:q}}function X(I){let N=I.x-f.seat.x,W=I.z-f.seat.z,q=f.fwd,O=-N*q.z+W*q.x,F=N*q.x+W*q.z,j=s(),ee=O<0?-1:1,ae=[];if(F<.9&&!(Math.abs(O)<1.2&&F>.2)){if(j){let ie=_(ee*2.1,0,-.3),xe=ie.x-I.x,ge=ie.z-I.z,Se=Math.min(1,Math.max(0,((j.x-I.x)*xe+(j.z-I.z)*ge)/(xe*xe+ge*ge||1)));Math.hypot(I.x+xe*Se-j.x,I.z+ge*Se-j.z)<1.1&&(ee=-ee)}(Math.abs(O)<1.6||F<-.6)&&ae.push(_(ee*2.15,0,-.3)),ae.push(_(ee*1.35,0,.95))}else F>1.1&&ae.push(_(Math.max(-.5,Math.min(.5,O)),0,.9));return{list:ae,way:ee}}function Y(){let{list:I,way:N}=X(e.position),W=H(),q=Rp(W.yaw-n.yaw);Math.abs(q)>2.6&&q*N>0&&(q-=N*2*Math.PI);let O=0,F=e.position;for(let j of[...I,W.pos])O+=Math.hypot(j.x-F.x,j.z-F.z),F=j;V(I,W,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(O,.62),2.2+.75*Math.abs(q))),"seated",q)}function oe(I){!f||x==="in"||x==="seated"||(x="in",a(!0),I?(V([],H(),0,"seated"),J(0)):Y())}function Q(){if(x!=="seated"&&x!=="in")return;let I=x==="seated"||e.position.distanceTo(f.seat)<1.6,N=A(),W=I?[]:X(e.position).list;V(W,N,I?1.7:2.2,"free"),x="out",a(!1)}function J(I){if(x!=="free"){if((x==="seated"||x==="in")&&o()&&Q(),n.vel.set(0,0,0),v){let N=v;N.t=Math.min(N.T,N.t+I);let W=N.T>0?N.t/N.T:1,q=R(W),{from:O,end:F}=N;if(W<1){let{p:j}=N.way,ee=N.t<C?N.t*(1-N.t/C)**3:0,ae=q*(j.length-1),ie=Math.min(j.length-2,Math.floor(ae)),xe=ae-ie;P.copy(e.position),e.position.set(j[ie].x+(j[ie+1].x-j[ie].x)*xe+N.coast.x*ee,O.y+(F.pos.y-O.y)*q,j[ie].z+(j[ie+1].z-j[ie].z)*xe+N.coast.z*ee),I>0&&P.subVectors(e.position,P).divideScalar(I),n.yaw=O.yaw+N.turn*q,n.pitch=O.pitch+(F.pitch-O.pitch)*q}else e.position.copy(F.pos),n.yaw=O.yaw+N.turn,n.pitch=F.pitch,P.set(0,0,0);n.lookX=n.lookY=0,m(N.lens+((N.next==="seated"?1:0)-N.lens)*q),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),N.t>=N.T&&(x=N.next,v=null);return}x==="seated"&&(m(1),n.pitch=Math.max(u.down,Math.min(u.high,n.pitch)),B(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let se=null,te=0,ne=0,K=!1;t.addEventListener("pointerdown",I=>{I.isPrimary&&I.button===0&&(se={id:I.pointerId,x:I.clientX,y:I.clientY,t:performance.now()})}),addEventListener("pointerup",I=>{let N=se;if(se=null,!N||I.pointerId!==N.id)return;let W=I.pointerType!=="mouse",q=W?12:6;Math.hypot(I.clientX-N.x,I.clientY-N.y)>q||performance.now()-N.t>600||x==="free"&&k(I.clientX,I.clientY,W)&&oe(!1)}),t.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||I.buttons){K&&U(!1);return}let N=I.clientX,W=I.clientY,q=()=>{te=performance.now(),U(x==="free"&&k(N,W,!1))};clearTimeout(ne),performance.now()-te>60?q():ne=setTimeout(q,60)}),t.addEventListener("pointerleave",()=>U(!1));function U(I){I!==K&&(K=I,document.body.classList.toggle("over-bench",I))}return{addBench:y,addOccluder:g,tick:J,sit:oe,stand:Q,pose:H,headAt:B,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,m(0),a(!1))},refit(){l&&d(l,p().fov,u.near)},lens:p,get state(){return x},ready:()=>!!f&&c(),far:I=>f?Math.hypot(I.x-f.seat.x,I.z-f.seat.z):1/0,get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:r(f.seat.x,f.seat.z)}},LOOK:u}}function Lp(e,t){let n=e.matrixWorld.clone().invert(),o=new Pe,r=Ri(n),s=new co,a=new at,c=new Z,d=new Z,u=[],p=new WeakMap;function l(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),c.setFromMatrixPosition(o);let z=c.z>t.z[1]?1:c.z<t.z[0]?-1:0;if(!z||c.y<.2||c.y>3.2)return 0;let b=t.z[z>0?1:0];if(Math.abs(c.z-b)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let y=0;y<4;y++)if(d.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(o),(d.z-b)*z<.1||(d.sub(c),d.z*z>=0)||(d.multiplyScalar((b-.4*z-c.z)/d.z).add(c),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return z}function m(v){v?.visible&&(v.visible=!1,u.push(v))}function f(v,z){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let b=p.get(v);b||(v.updateWorldMatrix(!0,!1),b=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),p.set(v,b)),(z>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&m(v)}function h(v,z,b,y,g){let S=l(v);if(S){if(m(z),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),s.setFromProjectionMatrix(o);let w=t.z[S>0?1:0],i=(E,T)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,T)),S>0?a.min.z=Math.max(a.min.z,w-.45):a.max.z=Math.min(a.max.z,w+.45),(a.isEmpty()||!s.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:T}of g)i(E,T);for(let E of b)i(E.mesh,1.05);for(let E of y)for(let T of E.meshes)i(T,1.05);return}for(let w of b)f(w.mesh,S);for(let w of y)for(let i of w.meshes)f(i,S)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:l,begin:h,end:x}}var p4="6.0.21",v4="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Hp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Wp=typeof window>"u";function x4(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,s=o?parseInt(o[1],10):void 0;return r!==void 0&&s!==void 0?r>=7&&s>r?s:r:r??s}var Un=(()=>{if(Wp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,s=/android/i.test(e),a=x4(e,o||r);return{isIpad:r,isMobile:s||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Dp=34962;function g4(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",s="80162181161",a=Un?.isIpad?[["a7",s,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",s,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(Un?.iOSVersion!==void 0&&Un.iOSVersion>=14)){let c=S4(e);if(c==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===c);d.length&&(a=d)}}return a=b4(a,Un?.iOSVersion,!!Un?.isIpad),a.map(([c])=>`apple ${c} gpu`)}var y4=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function w4(e,t){let n=y4.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function b4(e,t,n){if(!t)return e;let o=w4(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let s=/^a(\d+)/.exec(r);return s?parseInt(s[1],10)>=o:!0}):e}function S4(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Dp,r),e.bufferData(Dp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let s=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(s,3,5126,!1,0,0),e.enableVertexAttribArray(s),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function M4(e,t,n){return t==="apple gpu"?g4(e,t,n):[t]}function Xs(e){"@babel/helpers - typeof";return Xs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Xs(e)}function E4(e,t){if(Xs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Xs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function z4(e){var t=E4(e,"string");return Xs(t)=="symbol"?t:t+""}function T4(e,t,n){return(t=z4(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Bp=class extends Error{constructor(...e){super(...e),T4(this,"name","OutdatedBenchmarksError")}};function k4(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var e1=[],Cp=[];function _4(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let s=0;for(;s<o&&e.charCodeAt(s)===t.charCodeAt(s);)s++;if(o-=s,r-=s,o===0)return r;let a,c=0,d,u,p=0,l=0;for(;p<o;)Cp[p]=e.charCodeAt(s+p),e1[p]=++p;for(;l<r;)for(a=t.charCodeAt(s+l),d=l++,c=l,p=0;p<o;p++)u=a===Cp[p]?d:d+1,d=e1[p],c=e1[p]=d>c?u>c?c+1:u:u>d?d+1:u;return c}function R4(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function A4(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function L4(e){return e!=null}var Fp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:s=`https://unpkg.com/@pmndrs/detect-gpu@${p4}/dist/benchmarks`}={})=>{let a={},c=!1;if(Wp)return{tier:0,type:"SSR"};let{isIpad:d=!!Un?.isIpad,isMobile:u=!!Un?.isMobile,screenSize:p=window.screen,loadBenchmarks:l=async w=>{let[i,...E]=await fetch(`${s}/${w}`).then(T=>T.json());if(parseInt(i.split(".")[0],10)<4)throw new Bp("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:m}=n,f=w=>{let i=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of i)if(w.includes(E))return E};async function h(w){let i=f(w);if(!i)return;let E=`${u?"m":"d"}-${i}${d?"-ipad":""}.json`,T=a[E]=a[E]??l(E),M;try{M=await T}catch(Y){if(Y instanceof Bp)throw Y;c=!0;return}let k=k4(w),_=M.filter(([,Y])=>Y===k);_.length||(_=M.filter(([Y])=>Y.includes(w)));let D=_.length;if(D===0)return;let B=R4(w),[H,,,,A]=D>1?_.map(Y=>[Y,_4(B,Y[2])]).sort(([,Y],[,oe])=>Y-oe)[0][0]:_[0],R=Number.MAX_VALUE,L,{devicePixelRatio:C}=window,P=p.width*C*p.height*C;for(let Y of A){let[oe,Q]=Y,J=oe*Q,se=Math.abs(P-J);se<R&&(R=se,L=Y)}if(!L)return;let[,,V,X]=L;return[R,V,H,X]}let x=(w,i,E,T,M)=>({device:M,fps:T,gpu:E,isMobile:u,tier:w,type:i}),v,z="";if(m)m=Hp(m),v=[m];else{let w=o||A4(Un?.isSafari12,r);if(!w)return x(0,"WEBGL_UNSUPPORTED");let i=Un?.isFirefox?null:w.getExtension("WEBGL_debug_renderer_info");if(m=i?w.getParameter(i.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER),!m)return x(1,"FALLBACK");z=m,m=Hp(m),v=M4(w,m,u)}if(!u&&m==="apple gpu")return x(Pp(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(v.map(h))).filter(L4).sort(([w=Number.MAX_VALUE,i],[E=Number.MAX_VALUE,T])=>w===E?i-T:w-E);if(!b.length){let w=m.replace(/,/g,""),i=v4.find(E=>w.includes(E));return i?x(0,"BLOCKLISTED",i):c?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${z})`):x(1,"FALLBACK",`${m} (${z})`)}let[,y,g,S]=b[0];return y===-1?x(0,"BLOCKLISTED",g,y,S):x(Pp(y,u?e:t),"BENCHMARK",g,y,S)};function Pp(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var t1=5e4,Np=e=>e.isInterleavedBufferAttribute?e.data:e,o1=e=>{let t=e.getWorldScale(new Z);return Math.max(t.x,t.y,t.z)||1};function Op(e,t){let n=new Set;for(let r of t){for(let s of Object.values(r.geometry.attributes))n.add(Np(s));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(s=>n.has(Np(s)))&&o.push(r)}),o}function Ip(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:s=null,farOnly:a=[],keep:c=new Set}){return new Promise((d,u)=>{let p;try{p=new Worker(n,{type:"module"})}catch(v){u(v);return}let l=[],m=performance.now(),f=0,h=(v,z,b,y)=>{let g=v.geometry,S=g.index,w=g.attributes.position;if(!S||!S.array||!w||g.groups.length)return;let i=w.count,E=new Float32Array(i*3);for(let M=0;M<i;M++)E[M*3]=w.getX(M),E[M*3+1]=w.getY(M),E[M*3+2]=w.getZ(M);let T=new Uint32Array(S.array);l.push({id:f,o:v,level:z,before:T.length/3,n:i}),p.postMessage({id:f++,index:T,positions:E,target:Math.max(3,Math.floor(T.length*b/3)*3),error:y/o1(v),lock:z==="near"},[T.buffer,E.buffer])};for(let v of e)h(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),s&&h(v,"far",s.ratio,s.error);if(s)for(let v of a)h(v,"far",s.ratio,s.error);if(!l.length){p.terminate(),d([]);return}let x=new Map;p.onerror=v=>{p.terminate(),u(v.error||new Error(v.message))},p.onmessage=({data:{id:v,index:z}})=>{if(x.set(v,z),x.size<l.length)return;p.terminate();for(let g of t)g.geometry.dispose();let b=new Map;for(let g of l){let S=x.get(g.id),w=new we(g.n<=65536?new Uint16Array(S):S,1),i=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),i.near=w):i.far=w;let E=b.get(g.o)||b.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);E[g.level==="near"?2:3]=S.length/3}for(let g of t)c.has(g.geometry)||ia(g,new Set);let y=[...b.values()];y.forEach(g=>g.push(Math.round(performance.now()-m))),d(y)}})}function qp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let s=0;s<o;s++)r[s*3]=n.getX(s),r[s*3+1]=n.getY(s),r[s*3+2]=n.getZ(s);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:o1(t)}})}function Gp(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((s,a)=>{let c;try{c=new Worker(t,{type:"module"})}catch(m){a(m);return}let d=performance.now(),u=new Map,p=[];for(let m of e)if(m.before=m.index.length/3,p.push({j:m,ratio:n,error:o}),r)for(let f of r.errors)p.push({j:m,ratio:0,error:f,fine:!0});let l=p.length;if(!l){c.terminate(),s([]);return}c.onerror=m=>{c.terminate(),a(m.error||new Error(m.message))},c.onmessage=({data:{id:m,index:f}})=>{let{j:h,error:x,fine:v}=p[m],z=new we(h.n<=65536?new Uint16Array(f):f,1),b=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),y=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(v?((b.fine||={})[x]=f.length/3,f.length<y.near.count/2&&((y.fine||=[]).push({error:x,index:z}),y.fine.sort((g,S)=>g.error-S.error))):(y.far=z,b[2]=f.length/3),--l===0){if(c.terminate(),r)for(let{o:S}of e){let{near:w,fine:i}=S.userData.lod;i&&a1(S,r.moving.includes(S)?i.at(-1).index:w)}let g=[...u.values()];g.forEach(S=>S.push(Math.round(performance.now()-d))),s(g)}},p.forEach(({j:m,ratio:f,error:h},x)=>{let v=p[x+1]?.j!==m,z=v?m.index:m.index.slice(),b=v?m.positions:m.positions.slice();c.postMessage({id:x,index:z,positions:b,target:Math.max(3,Math.floor(m.before*f)*3),error:h/m.scale,lock:!1},[z.buffer,b.buffer]),v&&(m.index=m.positions=null)})})}var H4=e=>{let t=e.getWorldScale(new Z),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function n1(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=s=>{let a=new Float32Array(o*s.itemSize);for(let c=0,d=0;c<o;c++)for(let u=0;u<s.itemSize;u++)a[d++]=s.getComponent(c,u);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:o1(t),stretch:H4(t),attributes:Object.keys(n.attributes).filter(s=>s!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(s)).map(s=>({name:s,size:n.attributes[s].itemSize,array:r(n.attributes[s])}))}})}function r1(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let s=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let c=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||c.isInstancedBufferGeometry||Array.isArray(a.material)||!c.index||(a.userData.lod?.near||c.index).count<t*3||c.groups.length||c.morphAttributes.position||c.drawRange.start||c.drawRange.count!==1/0||a.onBeforeRender!==Qr.prototype.onBeforeRender||o.get(c)>1||c.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(c.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===vi)||s(a)||n(a)||r.push(a)}),r}function Vp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,s)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(l){s(l);return}let c=[],d=performance.now(),u=0,p=()=>{let{o:l,index:m,positions:f,attributes:h,scale:x,stretch:v}=e[u];a.postMessage({mesh:{index:m,positions:f,attributes:h,scale:x,stretch:v,errors:n,keep:l.userData.keepThin??.5}})};a.onerror=l=>{a.terminate(),s(l.error||new Error(l.message))},a.onmessage=({data:l})=>{let m=e[u],f=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},h=f.near.count,x=[m.o.name,m.index.length/3,h/3];l.forEach((v,z)=>{v.length>h/1.5||(h=v.length,x.push(h/3),(f.fine||=[]).push({error:n[z],index:new we(m.n<=65536?new Uint16Array(v):v,1)}))}),c.push(x),o(m),m.index=m.positions=m.attributes=null,++u<e.length?p():(a.terminate(),c.ms=Math.round(performance.now()-d),r(c))},p()})}function a1(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Ir({at:e=80,back:t=65}){let n=[],o=new Z,r=new Z;function s(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),n.push(m)}let a=!1;function c(m){a=!1;for(let f of n){let h=f.userData.lod;if(!h||!h.far)continue;o.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let x=o.distanceTo(m.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);h.on==="near"&&x>e?(f.geometry.setIndex(h.far),h.on="far",a=!0):h.on==="far"&&x<t&&(f.geometry.setIndex(h.near),h.on="near",a=!0)}}function d(m){return c(m),a}function u(){for(let m of n){let f=m.userData.lod;f&&f.far&&f.on==="near"&&m.geometry.setIndex(f.far)}}function p(){for(let m of n){let f=m.userData.lod;if(f&&f.far&&f.on==="near"){let h=f.drawn||f.near;m.geometry.index!==h&&m.geometry.setIndex(h)}}}function l(m,f,h=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let z=o.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=v.on==="far"?v.far:v.near;for(let{error:y,index:g}of v.fine)g.count<b.count&&z>(v.drawn===g?.9:1)*y*f/h&&(b=g);v.drawn=b,x.geometry.index!==b&&x.geometry.setIndex(b)}}return{add:s,update:d,meshes:n,mirror:u,main:p,eye:l}}var Xn=typeof WebAssembly=="object"&&dc.supported,Jo=Xn?dc:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;Xn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Oo="v842",r3="v797",a3,D4=new Promise(e=>{a3=e}),Je=new URLSearchParams(location.search).has("dev");Je&&document.body.classList.add("dev");var s3=Promise.resolve(bm).then(od),We=new URLSearchParams(location.search),nn=matchMedia("(hover: none) and (pointer: coarse)").matches,rt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=rt;rt.slim=eu;var ze=(()=>{try{return new ef({powerPreference:nn?"high-performance":"default",antialias:We.has("aa"),preserveDrawingBuffer:We.has("capture")})}catch(e){throw Vn("This browser could not start WebGL 2 for the island."),e}})();ze.debug.checkShaderErrors=Je;var{WORLD_URL:i3,GLB_URL:c3,GLB_ABS:m1,GLB_BYTES:jp,MEADOW_URL:B4,MEADOW_ABS:l3,MEADOW_SOURCE:T1,MEADOW_REST_URL:C4,MEADOW_REST_ABS:f3}=Mu(We,Je,nn&&Xn);window.WORLD_URL=i3;var h1=()=>import("./ktx2-loader-DP73EJ3R.js"),p1=/island_world_phone/.test(c3)?h1():null;p1?.catch(()=>{});nn&&Xl(ze,4);gf(ze,{size:nn?512:1024});var nc=kp({onReport:Mm,onEnd:()=>{en.readyAt||(en.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),v0?1800:300)}}),P4=performance.now(),u3=(async()=>{let e=v0?await Em(m1,Oo,jp):null;return Li({url:c3,abs:m1,blob:e,size:jp,cache:!i3&&!Je&&!e?"background":!1},(t,n)=>jt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),Vn("The island could not load."),null));yh(ze);ze.shadowMap.enabled=!0;ze.shadowMap.type=F1;var Kn=!nn&&!We.get("tier")&&!We.has("capture")?await Fp({glContext:ze.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,k1=!!(Kn&&Kn.type==="BENCHMARK"&&Kn.tier<=1),W4=k1||!Xn;Xn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Kn&&console.info(`gpu: ${Kn.gpu||"?"} rank ${Kn.tier} (${Kn.type})${Kn.fps?" (~"+Kn.fps+" fps in the table)":""}${k1?" - the light tier":""}`);var d3=!1,rn=op({renderer:ze,q:We,touchFirst:nn,dev:Je,knobs:rt,mirrorTarget:()=>on&&on.getRenderTarget(),onDprChange:()=>{d3&&po.resize()},light:W4,hooks:{samples:e=>{let t=po.samples;return po.setSamples(e),t},kuwHalf:e=>{let t=po.kuwaharaHalf;return po.setKuwaharaHalf(e),t},bladeNear:e=>{let t=ii.value;return ii.value=e,ki({near:e,far:sc.value,from:jr.value.x,to:jr.value.y,feet:ic.value}),t}}}),be=rn.memory,en=rn.TIER;be&&Xl(ze,4);window.TIER=en;window.applyDpr=rn.applyDpr;Object.assign(ze.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});ze.setDrawingBufferSize(innerWidth,innerHeight,rn.fitDpr(rn.dpr));addEventListener("resize",rn.requestResize);ze.toneMapping=U1;ze.outputColorSpace=dn;document.getElementById("app").appendChild(ze.domElement);var Te=new Jr;We.has("noorder")||uu(Fe,ze,Te);var v1=null,Jt=sh(),m3=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:oi?.from(e.position)?oi:null},F4=Ym(Te,sr,rt,m3,()=>y1,Jt,e=>rt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>v1?.from(e.position)?v1:null);Te.background=new Ie("#8b95ab");Te.fog=new tf("#98a0b2",900,3400);var h3={value:null},li={value:new Z(.84,.242,.485).normalize()},_1={value:1},Sr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Oo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return td(await e.arrayBuffer())}).catch(e=>{throw Vn("The island could not load."),e});v1=lh(Sr.island);var Ka={...Sr.profile,originalGround:Sr.ground},io=Of?If(Sr.island,.02,{trunk:no}):null,p3=Ka.offsets[ue.nodes.house],Re={state:"idle",pending:!1,door:null,load:()=>{}},Nt={value:1};for(let e of Object.values(p0.views))for(let t of["eye","target"])e[t][1]+=p3;var $r=[],rc={value:new lf().load("./interior-warm.webp?v="+r3)};be&&(rc.value.userData.halved=!0);$r.push(rc.value);rc.value.colorSpace=dn;var fi=We.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,N4=!be&&(!fi||Je||We.has("capture")),En=Ef({scene:Te,build:r3,phone:be&&!(Je&&We.get("phonesky")==="0"),visibleSun:li,visibleSunOn:_1,billow:N4,still:fi,halve:e=>{be?Ai(e,1024):Je&&We.get("sky")==="half"&&Ai(e,1024)}});$r.push(En.panoTex);En.billowTex&&$r.push(En.billowTex);h3.value=En.panoTex;window.SKY=En;var v3=bp({canvas:ze.domElement}),{camera:Ee,controls:R1,heroFov:x3,HORIZON:A1,applyHorizon:ac,LOOKAT:L1,setCamMode:g3,restoreHero:H1,restoreDefault:y3}=v3,D1=e=>(...t)=>(vo.release(),e(...t));window.LOOKAT=D1(L1);window.restoreHero=D1(H1);window.restoreDefault=D1(y3);var{COLLIDE:No,groundY:gt,registerBox:Kp,registerLine:O4,buildGroundGrid:I4,collideCamera:w3}=ep({camera:Ee,grid:Sr.island}),J0=bh({groundY:gt});window.COLLIDE=No;window.groundY=gt;var tn=tp({camera:Ee,controls:R1,groundY:gt,locked:()=>Re.pending,canvas:ze.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{vo.holds()||w3(e)},fov0:x3(innerWidth/innerHeight),touchFirst:nn,onHeroKey:()=>{vo.release(),H1()}});v3.bindFly(tn);var{FLY:So,MOVE:x1,fly:b3,walk:S3}=tn;await new Promise(e=>setTimeout(e,0));var Vr=yd({scene:Te,camera:Ee,groundY:gt,still:fi,lightTier:be,wind:()=>Vt.gust.value});window.LIFE=Vr;await new Promise(e=>setTimeout(e,0));var M3=[],ec=null,s1=(e,...t)=>{ec?ec[e](...t):M3.push([e,t])},q4=()=>import("./songbird-R672V7RK.js").then(async({createSongbird:e})=>{let t=e({scene:Te,camera:Ee,groundY:gt,obstacles:No,still:We.has("capture"),calm:fi&&!We.has("capture"),sunward:li,visitor:()=>({seated:vo.state==="seated"||Bt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:nc.state==="done"}),hour:()=>Xa?.dark?1:0});for(let[n,o]of M3)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await ze.compileAsync(n,Ee,Te);window.SONGBIRD=ec=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=x1;var vo=Ap({camera:Ee,canvas:ze.domElement,FLY:So,groundY:gt,trunk:()=>No.trunk,moving:()=>tn.KEYS.w||tn.KEYS.a||tn.KEYS.s||tn.KEYS.d||!!(x1.f||x1.r),enabled:()=>nc.state==="done"&&So.on&&!Re.pending,lens:(e,t,n)=>{A1.hold=1-e;{let o=No.close?Kl:1.5;Ee.near=o+(n-o)*Math.min(1,e*2.4)}Ee.fov=So.fov0+(t-So.fov0)*e,ac()},onChange:e=>{document.body.classList.toggle("seated",e),G4(e)}});Je&&(window.OPENING=nc,window.SEAT=vo);var Xa=null,Xp=null;function G4(e){if(Xa)return Xa.sit(e);!e||!Ya||(Xp||=import("./hours-AQDQY34B.js").then(({createHours:t})=>{let n=[];return Te.traverse(o=>{o.material?.name?.startsWith(ue.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:ze,scene:Te,camera:Ee,sky:En,sea:on,sun:Ur,oilSun:pt,shadow:tt,post:po,seat:vo,groundY:gt,panes:n,home:Te.getObjectByName(ue.nodes.house),house:()=>window.HOUSE_WALK,warpAt:zo.has("warp")?o=>R3(o,ei):null,life:Vr,phone:be,still:fi})}).then(t=>{Xa=t,Je&&(window.HOURS=t),t.sit(vo.state==="in"||vo.state==="seated")}).catch(t=>{Xp=null,console.warn("the hours did not load",t)}))}var i1=null,c1=!1;function V4(){let e=vo.far(Ee.position);if(i1)return i1.near(e);c1||e>16||!vo.ready()||(c1=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{i1=t({seat:vo,touch:nn,taken:()=>!!Bt?.busy||!!window.HOUSE_WALK?.walking||tr().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{c1=!1}))}var Ys=[],ti=[],so=[],g1,y1=[],oi=null,V0=null,wr=Ir({at:38,back:32}),Y0=Ir({at:54,back:51}),Js=Ir(be?{at:45,back:40}:{at:90,back:80}),bn=be&&Xn&&!We.has("fulldetail")?[]:null,qa=be&&Xn&&!We.has("fulldetail"),Ua=!be&&Xn&&!(Je&&We.get("mirrorlod")==="0")?[]:null,U4=[.003,.01],w1=Ua?Ir({at:1/0,back:-1/0}):null,B1=be&&!We.has("fullmeadow"),Ho=[],on=null,Ya=null,E3=Ii(2.45,Ka),{WIND:Vt,Wind:si,Grass:Gt,Cloth:lt}=Tp({islandTop:E3,clothWorkerUrl:new URL("./cloth-worker.js?v="+Oo,import.meta.url).href,syncCloth:We.has("syncCloth"),field:be?[96,48]:[160,80]}),{Tree:Yt,TREE_VOLUME:U0,LEAF_CUTOUT:Yp,BARK_DECL:$4,BARK_GIRTH:j4,bleedLeafAtlas:K4}=hp({wind:()=>si,collide:No}),X4=fetch("./crown.bin?v="+Oo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Y4=fetch("./tree-foot.bin?v="+Oo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Z4={value:new Ie(.269,.1863,.1262)},Zp=null,Mn=null,Za=ph(be?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),sc={value:be?.06:.25},jr={value:new De(be?6:5,be?60:38)},ii={value:be?.2:1},z3={value:be?2.04:1e3},ic={value:be?.26:0};ki({near:ii.value,far:sc.value,from:jr.value.x,to:jr.value.y,feet:ic.value});var cc=Qf[be?"phone":"desk"],T3={value:new De(...cc.bare)},k3={value:new kt(...cc.kin)},Q4={value:new De(...cc.rise)};xc(cc.bare);Je&&(window.NEARGRASS={BARE:T3,KIN:k3,setBare:xc,near:e=>{ii.value=e,ki({near:e,far:sc.value,from:jr.value.x,to:jr.value.y,feet:ic.value})}});var Z0=be?vh({near:.6,far:.3,from:40,to:90}):null,$n=be?Ir({at:80,back:65}):null,b1=be?Ir({at:1/0,back:-1/0}):null,Zs=null;window.CROWN=Mn;var br={level:{value:.02}};Fm(s3,br.level);var ei=new at,pt=li,tt={map:{value:null},matrix:{value:new Pe},size:{value:new De(2048,2048)},on:{value:0},lite:{value:be&&!We.has("fulldetail")&&!(Je&&We.get("shlite")==="0")?1:0}},_3={value:0},tc={value:1},C1={value:be?.35:.25},oc={c:{value:new Z},h:{value:new Z(1,1,1)}},$a=null,Qo={c:{value:new kt(0,0,1,0)},half:{value:new De(0,0)},hc:{value:new kt(0,0,1,0)},hh:{value:new De(0,0)}};function R3(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,s=e.z+4.387,a=r*n[0]+s*n[1],c=r*o[0]+s*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),p=(y,g,S)=>{let w=Math.min(1,Math.max(0,(S-y)/(g-y)));return w*w*(3-2*w)},l=a/6.87,m=c/4.63,f=y=>Math.min(1.2,Math.max(-1.2,y)),h=-.16*(1-l*l)*p(.45,1,u)+.045*Math.sin(l*5.1+1.3)*p(.4,.62,u),x=.055*u*(.6+.4*Math.sin(l*2.3+.7))*f(m),v=.04*u*(.6+.4*Math.sin(m*2.9+2.1))*f(l),z=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,b=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+c*1.1)*u;return new Z(z,h,b)}var J4={value:Fr.points.slice(0,-1).map((e,t)=>new kt(...e,...Fr.points[t+1]))},ey=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ts}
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
  const float ISLAND_TOP = ${E3.toFixed(2)};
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
`,Qp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,ty=`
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
  #endif`,oy=be?`
  vDeep=mix(mix(vec3(1.26,1.27,1.24),vec3(.99,1.01,.95),clamp(vBladeH,0.,1.)),vec3(.90,.92,.93),smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest)));`:`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_); } }`,ny="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ga(e,t,n=!1,o=[1,1,1],r=!1,s=!1,a=!1,c=null){let[d,u,p]=o.map(l=>l.toFixed(4));e.onBeforeCompile=l=>{(t==="blade"||t==="tree")&&(l.uniforms.uGardenBrush=Uo()),l.uniforms.uWt=Vt.t,t==="blade"&&(l.uniforms.uWindMean=Vt.spd,l.uniforms.uGustDir=Vt.gust,l.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+l.vertexShader),t==="tree"&&c&&Object.assign(l.uniforms,c),l.uniforms.uMirror=_3,l.uniforms.uLod=tc,l.uniforms.uLodFar=sc,l.uniforms.uLodNear=ii,l.uniforms.uLodFeet=ic,l.uniforms.uLodRamp=jr,l.uniforms.uWidenMax=z3,l.uniforms.uBare=T3,l.uniforms.uKin=k3,l.uniforms.uRise=Q4,l.uniforms.uMirrorKeep=C1,l.uniforms.uMirrorScale=tu,l.uniforms.uStepC=Qo.c,l.uniforms.uStepHalf=Qo.half,l.uniforms.uHouseC=Qo.hc,l.uniforms.uHouseHalf=Qo.hh,io&&(t==="blade"||t==="petal")&&(Object.assign(l.uniforms,io.uniforms),l.vertexShader=ar+_n+(t==="blade"?zi:"")+l.vertexShader,l.fragmentShader=ar+_n+l.fragmentShader),t==="tree"&&(l.vertexShader=l.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(l.vertexShader=n2+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(l.vertexShader=wd+l.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(l.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+l.vertexShader),t==="petal"&&n&&(l.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+l.vertexShader),t==="petal"&&s&&(l.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+l.fragmentShader.replace("#include <map_fragment>",""),l.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+l.vertexShader,l.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+l.vertexShader),t==="blade"&&r&&(l.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+l.vertexShader),t==="blade"&&s&&a?(l.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+l.vertexShader,l.uniforms.uRootC=oc.c,l.uniforms.uRootH=oc.h,l.vertexShader=l.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&s&&(l.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+l.vertexShader),l.uniforms.uGrassLean=Gt.uLean,l.uniforms.uGrassFlut=Gt.uFlut,l.uniforms.uGrassTex=Gt.uTex,l.uniforms.uGrassMin=Gt.uMin,l.uniforms.uGrassSize=Gt.uSize,l.uniforms.uTrunk=Yt.uTrunk,l.uniforms.uBranch=Yt.uBranch,t==="tree"&&(l.uniforms.uGustDir=Vt.gust),l.uniforms.uTreeBase=Yt.uBase,l.uniforms.uTreeH=Yt.uHeight,l.uniforms.uFlutter=Yt.uFlutter,l.uniforms.uTreeC=Yt.uCentre,l.uniforms.uTreeW=Yt.uWidth,l.uniforms.uLeafScale=Za.uniforms.uLeafScale,l.uniforms.uShMatrix=tt.matrix,l.uniforms.uShMap=tt.map,l.uniforms.uShSize=tt.size,l.uniforms.uShOn=tt.on,l.uniforms.uShLite=tt.lite,(t==="blade"||t==="petal")&&(Object.assign(l.uniforms,J0.uniforms),l.vertexShader=`#define HAS_PART
`+T0()+l.vertexShader),t==="blade"&&(l.uniforms.uBladeSun=pt,l.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+Qp+ks+l.vertexShader,l.fragmentShader=Qp+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+l.fragmentShader),t!=="tree"&&(l.uniforms.uRearEntry=J4,l.uniforms.uRearEntryBounds={value:new kt(Math.min(...Fr.points.map(m=>m[0]))-.6,Math.min(...Fr.points.map(m=>m[1]))-.6,Math.max(...Fr.points.map(m=>m[0]))+.6,Math.max(...Fr.points.map(m=>m[1]))+.6)},l.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${_u}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),l.fragmentShader=mo+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${ty}
         diffuseColor.rgb*=vDeep;
         ${ny}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),l.vertexShader=ey+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                 ${t==="blade"?oy:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${vc[0].toFixed(1)}, ${vc[1].toFixed(1)}, lodDist)), uLod);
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
      }`)},(t==="blade"||t==="petal"&&s)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ci=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Jo.useWorkers?.(ci);var S1=1,ry=()=>{S1++===0&&Jo.useWorkers?.(ci);let e=!0;return()=>{e&&--S1===0&&Jo.useWorkers?.(0),e=!1}},A3=new MessageChannel,L3=[];A3.port1.onmessage=()=>L3.shift()();var jn=()=>new Promise(e=>{L3.push(e),A3.port2.postMessage(0)}),M1=0,Sn=async e=>{performance.now()-M1<4||(e&&jt(e),await jn(),M1=performance.now())},Ce={t0:P4,tiles:0};if(Je){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...s){let a=performance.now();Ce[o+"First"]||(Ce[o+"First"]=a),Ce[o+"N"]=(Ce[o+"N"]||0)+1;let c=r.apply(this,s);return c&&c.then?c.then(d=>(Ce[o+"Last"]=performance.now(),d)):c})};e(Jo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ni=new Ei().setMeshoptDecoder(Jo),ri=p1?new(await p1).KTX2Loader().setWorkerLimit(ci).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze):null;ri&&(ni.setKTX2Loader(ri),ri.init());var dt=We.get("fish")!=="0"?o2({scene:Te,time:Vt.t,light:e=>Ro(e,pt,tt,Nt)}):null;dt&&so.push(dt.group);var E1=[],l1=[],Bt=null,Q0=await u3;u3=null;jt({type:"stage",stage:"decoding"});Ce.fetched=performance.now();var ay=Je&&We.has("meadowrest")&&!T1&&!B1,H3=()=>Promise.all([Li({url:B4,abs:l3,cache:"background"},()=>{}),ay?Li({url:C4,abs:f3,cache:"background"},()=>{}):null]);async function Jp([e,t],n){Ce.meadowFetched=performance.now();let o={rest:t,twins:t?0:B1?Ul:65536,workerUrl:new URL("./meadow-worker.js?v="+Oo,import.meta.url).href,workers:n},r=T1?ni:new Ei().register(s=>o.plugin=new P0(s,o));try{let s=await r.parseAsync(e,"./");return o.plugin&&(Ce.meadowDecode=Math.round(o.plugin.ms)),Ce.meadowParsed=performance.now(),s}finally{o.rest=null}}var $0,ja=Q0&&H3();ja&&ja.catch(()=>{});Q0&&ni.parse(Q0,"./",async e=>{Q0=null,Ce.parsed=performance.now(),!T1&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!We.has("interior")&&!navigator.connection?.saveData&&($0=ja.then(i=>Jp(i,1)),$0.catch(()=>{}),ja=null),await D4,jt({type:"stage",stage:"building",frac:0}),await jn();let t=e.scene;e=null,bd(t,Fe,Ka);let n=t.getObjectByName(ue.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},s=new Map;{let i=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&i.push(E)});for(let E of i){let T=s.get(E.userData.lodOf)||{};T[E.userData.lodLevel]=E.geometry.index,s.set(E.userData.lodOf,T),E.removeFromParent()}i.length&&console.info(`phone levels: ${s.size} meshes baked in the file - no simplifier`)}let a=i=>{let E=i;for(;E.parent;)E=E.parent;return E},c=async i=>{if(!i.isMesh)return;let E=i.geometry.userData&&i.geometry.userData.quant;if(E&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let te=performance.now();for(let[U,I]of Object.entries(E)){let N=performance.now(),W=U==="POSITION"?"position":U==="TEXCOORD_0"?"uv":U.startsWith("TEXCOORD_")?"uv"+U.slice(9):U.toLowerCase(),q=i.geometry.attributes[W];if(!q)continue;let O=q.isInterleavedBufferAttribute?q.data.array:q.array;if(!(O instanceof Int16Array))continue;let F=q.itemSize,j=q.count,ee=new Float32Array(j*F),ae=q.isInterleavedBufferAttribute?q.data.stride:F,ie=q.isInterleavedBufferAttribute?q.offset:0,xe=I.c,ge=I.h.map(Se=>Se/32767);for(let Se=0;Se<j;Se+=16384){Se&&await Sn();let _e=Math.min(j,Se+16384);for(let he=Se,Me=ie+Se*ae;he<_e;he++,Me+=ae)for(let pe=0;pe<F;pe++){let Le=O[Me+pe];ee[he*F+pe]=xe[pe]+ge[pe]*(Le<-32767?-32767:Le)}}i.geometry.setAttribute(W,new we(ee,F)),Je&&(Ce.dequantDetail=Ce.dequantDetail||[]).push([i.name,U,+(performance.now()-N).toFixed(1),q.isInterleavedBufferAttribute?"IL":"BA"])}let ne=i.material?.name;if(ne===ue.materials.houseRoofBoards&&u2(i.geometry.attributes.position),ne===ue.materials.houseRoofBoards&&(Q2(i.geometry),Z2(i.geometry)),(ne===ue.materials.houseRoofBoards||ne===ue.materials.houseRoofEdgeTrim||ne?.startsWith(ue.prefixes.housePlaster))&&Y2(i.geometry.attributes.position),ne?.startsWith(ue.prefixes.housePlaster)){let U=wm(i.geometry);Je&&U&&(Ce.posts=U),ym(i.geometry,we)}let K=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),Je&&(Ce.dequant=Ce.dequant||[]).push([i.name,Math.round(performance.now()-te),"sphere",Math.round(performance.now()-K)])}if(i.material?.name?.endsWith(ue.substrings.oil)){if(!Mn){i.visible=!1;return}i.geometry=i.material.name.includes(ue.substrings.leaf)?Mn.leaf:Mn.wood;for(let te=i;te&&te!==t;te=te.parent)te.position.set(0,0,0),te.quaternion.identity(),te.scale.set(1,1,1),te.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(ue.substrings.clothes)){let te=i.geometry.attributes.normal;if(te&&!(te.array instanceof Float32Array)){let ne=new Float32Array(te.count*3);for(let K=0;K<te.count;K++)for(let U=0;U<3;U++)ne[K*3+U]=te.getComponent(K,U);i.geometry.setAttribute("normal",new we(ne,3))}}if(i.name.includes(ue.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let te=i.matrixWorld.elements,ne=i.scale;i.geometry=s2(ne,be,(K,U)=>gt(te[0]*K/ne.x+te[8]*U/ne.z+te[12],te[2]*K/ne.x+te[10]*U/ne.z+te[14])-te[13])}i.name.includes(ue.substrings.clothes)&&$m(i,gt),i.material?.name===ue.materials.pier&&(i.geometry.dispose(),i.geometry=Vm(be)),i.material?.name===ue.materials.boat&&(i.geometry.dispose(),i.geometry=Pm(be));let T=i.material,M=T&&(T.emissiveMap||T.map)||null;M&&(M.colorSpace=dn,i.userData.uniformPlaster=!!T?.name?.startsWith(ue.prefixes.housePlaster),T?.name?.startsWith(ue.prefixes.housePart)&&(M.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()))),zo.has("warp")&&T?.name?.startsWith(ue.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),ei.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let k=!!i.geometry.attributes.color,_=!!T?.name?.includes(ue.substrings.bark),D=!!T?.name?.includes(ue.substrings.leaf),B=!!T?.name?.endsWith(ue.substrings.oil)&&(_||D);B&&D&&(M=Sd());let H=Object.keys(ue.pictures).find(te=>M?.name===ue.pictures[te]);H&&(M=Ed(H),M.anisotropy=Math.min(8,ze.capabilities.getMaxAnisotropy()));let A=D,R=!A&&T&&T.name&&T.name.includes(ue.substrings.petal);if(i.name===ue.nodes.water){Ya=lp({renderer:ze,camera:Ee,scene:Te,memoryTier:be,time:Vt.t,shadow:tt,boatWaterline:s3,sun:pt,dev:Je&&We.get("wdev")?We.get("wdev").split(","):[],ground:io,mirror:{MIRROR:_3,MIRROR_KEEP:C1,LOD:tc,knobs:rt,applyBladeLod:gc,skip:Ho,leaf:Za,holdFrame:()=>(z1&1)===1,lods:$n||w1}}),on=Ya.mesh,Vr.setRipples(Ya.ripples),i.visible=!1,i.userData.replaced=!0;return}let L=new Et({map:M,vertexColors:A||_?k:k&&!M,side:Ye,fog:!0});L.name=T?.name||"",T?.name===ue.materials.pier&&Um(L,br.level),T?.userData.tint&&L.color.setRGB(...T.userData.tint);let C=T?.name===ue.materials.housePaintRetint||T?.name===ue.materials.houseRearDoor;if((C||T?.name?.startsWith(ue.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),v2(i.geometry.boundingBox,C)),(T?.name===ue.materials.boat||T?.name===ue.materials.rope)&&Om(L,i,T.name===ue.materials.rope),!M&&!k&&T&&L.color.copy(T.emissive&&T.emissive.getHex()?T.emissive:T.color),(R||A)&&(i.renderOrder=1),A&&(i.userData.treeCards=!0),_&&(i.userData.treeBark=!0),A&&(L.alphaTest=.5,L.transparent=!1,M||console.warn("tree cards: no atlas texture in the GLB")),T?.name?.startsWith(ue.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let te=Ku(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(L.polygonOffset=!0,L.polygonOffsetFactor=1,L.polygonOffsetUnits=0,i.renderOrder=.5),L.onBeforeCompile=ne=>{ne.uniforms.uWindowSky=h3,ne.uniforms.uSkyShift=En.shift,ne.uniforms.uSkyNear=En.near,ne.uniforms.uVisibleSun=li,ne.uniforms.uVisibleSunOn=_1;let K=p0.materials[T.name]||{reflection:1,blur:1};ne.uniforms.uGlazing={value:new De(K.reflection,K.blur)},ne.uniforms.uRoomPaint=rc,ne.uniforms.uDrape={value:te},ne.uniforms.uRoomSettings={value:new De(K.interior||0,K.roomVariation||0)},ne.uniforms.uBlindOpening={value:K.blindOpening||0},ne.uniforms.uFrontDaylight={value:K.frontDaylight||0},ne.uniforms.uRoomSun=pt,ne.uniforms.uFrontGlazing={value:K.frontGlazing||0},ne.uniforms.uSideCurtains={value:K.sideCurtains||0},ne.uniforms.uGlazingLift={value:K.lift||0},ne.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ne.fragmentShader=bf+Sf+Mf+Yu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
          #include <opaque_fragment>`)},L.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&K2(L,Fe,Ml,pt,tt,mo,Nt);let P=!!T?.name?.startsWith(ue.prefixes.houseChimney),V=!!T?.name?.startsWith(ue.prefixes.houseFlashing);P&&(i.geometry.dispose(),i.geometry=Wf(be)),(P||V)&&M2(L,Fe,pt,tt,mo,Nt,V);let X=i.name.includes(ue.substrings.bench);X&&c2(L,pt,tt,mo,Nt);let Y=!!T?.name?.startsWith(ue.prefixes.houseGarden);if(Y&&r0(L,pt,tt,mo,Nt,null,T.name===ue.materials.doorStep),T?.name?.startsWith(ue.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=L,i.userData.basic=L,i.userData.oilTree=B,i.userData.keepPainted=Y||X||P||V||i.userData.uniformPlaster||k&&!M||R||!B&&(_||D),Ys.push(i),D2(i.name,T?.name)){if(i.castShadow=!(be&&(_||i.name.includes(ue.substrings.clothes))),i.receiveShadow=!0,be&&(_||i.name.includes(ue.substrings.clothes))&&Ho.push(i),be&&_&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),be&&i.name.includes(ue.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(ue.substrings.house)?(Kp(i,No.pad,"house"),vo.addOccluder(i)):i.name.includes(ue.substrings.bench)&&Kp(i,No.pad),i.name.includes(ue.substrings.bench)){let te=new Z(1,0,0).transformDirection(i.matrixWorld),ne=new Z(0,0,1).transformDirection(i.matrixWorld),K=i.geometry.boundingBox.getCenter(new Z).applyMatrix4(i.matrixWorld),U=i.geometry.attributes.position,I=new Z,N=-1e9;for(let q=0;q<U.count;q++)N=Math.max(N,I.fromBufferAttribute(U,q).applyMatrix4(i.matrixWorld).y);let W=new Map;for(let q=0;q<U.count;q++){if(I.fromBufferAttribute(U,q).applyMatrix4(i.matrixWorld),I.y<N-.12)continue;let O=I.clone().sub(K).dot(te),F=Math.round(O/.05),j=W.get(F);(!j||I.y>j.y)&&W.set(F,{a:F*.05,y:I.y,f:I.clone().sub(K).dot(ne)})}s1("setPerch",{c:K,along:te,front:ne,bins:[...W.values()].sort((q,O)=>q.a-O.a)})}else i.name.includes(ue.substrings.clothes)&&O4(i,Qh);i.name.includes(ue.substrings.bench)&&vo.addBench(i)}else i.receiveShadow=!0;if(B&&D&&(i.receiveShadow=!0),i.name===ue.nodes.meadow||i.parent?.name===ue.nodes.meadow){let At=function(fe,Ve){let qe=1/0,$=1/0,G=1/0,re=-1/0,ce=-1/0,le=-1/0;for(let me=fe*3;me<Ve*3;me+=3){let ye=Ge[me],Ke=Ge[me+1],Oe=Ge[me+2];qe=Math.min(qe,ye),$=Math.min($,Ke),G=Math.min(G,Oe),re=Math.max(re,ye),ce=Math.max(ce,Ke),le=Math.max(le,Oe)}return{min:[qe,$,G],max:[re,ce,le]}},te=a(i).getObjectByName(ue.nodes.meadowTable),ne=te&&(te.geometry||te.children[0]?.geometry);if(!ne){console.warn("meadow repack: no WEB_meadow_table");return}let K=i.geometry,U=K.userData||{};jt({type:"stage",stage:"expanding"});let I=U.patterns||[],N={root:ne.attributes.position,col:ne.attributes.color||null,ph:ne.attributes._phase,cnt:ne.attributes._count,pat:ne.attributes._pattern},W=!!K.attributes.color,q=N.root.count,O=K.attributes.position.count,F=performance.now();te.updateWorldMatrix(!0,!1);let j=(te.geometry?te:te.children[0]).matrixWorld,ee=new Z,ae=Uint16Array.from({length:q},(fe,Ve)=>N.pat.getX(Ve)),ie=I.map(fe=>fe.join()===_i),xe=I.map(fe=>fe.length/3),ge=I.map(fe=>fe.join()===_i?Jf:fe),Se=Kf(K,i.scale,o,io,dt?.footprint),_e=B1,{fileStart:he,bph:Me,capacity:pe}=await Kh(N.cnt,N.ph,_e,Sn),Le=new Int16Array(pe*4),Ae=W?null:new Uint8Array(pe*3),Rt=new Uint16Array(pe),ot=0,Ct=I.map(fe=>kh(Math.max(...fe)+1,fe,_i)),an=[],sn=[],ve=new Uint32Array(q+1),Ge=new Float32Array(q*3);for(let fe=0;fe<q;fe++){(fe&16383)===0&&fe&&await Sn({type:"stage",stage:"expanding",frac:.6*fe/q});let Ve=Math.round(N.root.getX(fe)*32767),qe=Math.round(N.root.getY(fe)*32767),$=Math.round(N.root.getZ(fe)*32767);ee.set(Ve,qe,$).divideScalar(32767).applyMatrix4(j),Ge[fe*3]=ee.x,Ge[fe*3+1]=ee.y,Ge[fe*3+2]=ee.z;let G=he[fe+1]-he[fe],re=Me[fe];if(ve[fe]=ot,Me[fe]=re===65535?0:re,_e&&Me[fe]>=Ul)continue;let ce=Se(ee.x,ee.y,ee.z,he[fe],G,Me[fe]/65535),le=ce?G:_e?0:G&1;if(!le)continue;let me=ce?$f(ee.x,ee.y,ee.z,o,gt,K.attributes.position,he[fe],i.scale):0;ce&&!Ct[ae[fe]]&&(me-=Rh(K.attributes.position,he[fe],G,ee.y+me-gt(ee.x,ee.z),i.scale.y)),ce&&Ct[ae[fe]]&&(an.push(ot),sn.push(G),_h(K.attributes.position,he[fe],G,ee.y,gt(ee.x,ee.z),i.scale)),ce&&(me-=Ah(K.attributes.position,he[fe],G,ee.y+me-gt(ee.x,ee.z),i.scale.y));let ye=qe+Math.round(me*(32767/j.elements[5])),Ke=Th(ce,G===8&&ie[ae[fe]]);for(let Oe=0;Oe<le;Oe++){let wt=(ot+Oe)*4;Le[wt]=Ve,Le[wt+1]=ye,Le[wt+2]=$,Le[wt+3]=Ke,Rt[ot+Oe]=re}if(Ae){let Oe=Math.round(N.col.getX(fe)*255),wt=Math.round(N.col.getY(fe)*255),mt=Math.round(N.col.getZ(fe)*255);for(let to=0;to<le;to++)Ae[(ot+to)*3]=Oe,Ae[(ot+to)*3+1]=wt,Ae[(ot+to)*3+2]=mt}ot+=le}ve[q]=ot,he[q]!==O&&console.warn("meadow repack: vertex count mismatch",he[q],O);let ft=fe=>ve[fe+1]>ve[fe]&&Le[ve[fe]*4+3]!==0;{let fe=new Z,Ve=new xo,qe=new Z;j.decompose(fe,Ve,qe),Math.abs(Ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),oc.c.value.copy(fe),oc.h.value.copy(qe)}K.attributes._height&&!K.attributes._height4&&(K.setAttribute("_height4",K.attributes._height),K.deleteAttribute("_height"));let yt={},st=fe=>{let Ve=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,qe=fe.itemSize,$=fe.isInterleavedBufferAttribute?fe.data.stride:qe,G=fe.isInterleavedBufferAttribute?fe.offset:0,re=new Ve.constructor(ot*qe);for(let ce=0;ce<q;ce++){let le=ve[ce+1]-ve[ce];if(!le)continue;let me=ve[ce]*qe,ye=he[ce]*$+G;for(let Ke=0;Ke<le;Ke++,me+=qe,ye+=$)for(let Oe=0;Oe<qe;Oe++)re[me+Oe]=Ve[ye+Oe]}return new we(re,qe,fe.normalized)},Mt=await Xh(K.attributes,ve,he,Sn,!_e);if(Mt){yt.position=Mt.position,Lh(Mt.position.array,an,sn);for(let fe=0;fe<q;fe+=32768)Hh(Mt.position.array,Le,ve[fe],ve[Math.min(q,fe+32768)]),await Sn()}else for(let[fe,Ve]of Object.entries(K.attributes))yt[fe]=ot<O?st(Ve):Ve;_e&&await Sn(),yt._root3q=new we(Le.subarray(0,ot*4),4,!0),yt._phase=new we(Rt.subarray(0,ot),1,!0),Ae&&(yt.color=new we(Ae.subarray(0,ot*3),3,!0));let Ot=(fe,Ve,qe)=>fe.isInterleavedBufferAttribute?new ns(fe.data,fe.itemSize,fe.offset+Ve*fe.data.stride,fe.normalized):new we(fe.array.subarray(Ve*fe.itemSize,qe*fe.itemSize),fe.itemSize,fe.normalized),Pt=ne.userData||{},nt=jm(yt,ve,i.scale,j,z3.value,rt),eo=Pt.bladeChunks&&Pt.bladeChunks.length?Pt.bladeChunks:[{bladeStart:0,bladeCount:q}],Lt=[];for(let fe=0;fe<eo.length;fe++){let Ve=eo[fe],qe=Ve.bladeStart+Ve.bladeCount,{min:$,max:G}=At(Ve.bladeStart,qe),re=Ve.max?[0,1,2].map(ye=>Math.max(Ve.max[ye]-G[ye],$[ye]-Ve.min[ye],0)):[1,1,1],ce=Math.ceil(Ve.bladeCount/4),le=_e?ve:he,me=Ve.bladeStart;for(;me<qe;){let ye=me,Ke=0;for(;ye<qe&&ye-me<ce;){let Xe=le[ye+1]-le[ye];if(Ke+Xe>65535)break;Ke+=Xe,ye++}ye===me&&(ye=me+1);let Oe=1048576,wt=nt(me,ye),{tileOf:mt}=wt,to=new Float64Array(ye-me),Ut=0,cn=0,ui=0;for(let Xe=me;Xe<ye;Xe++)ft(Xe)&&(to[Ut++]=(mt[Xe-me]*65536+Me[Xe])*Oe+(Xe-me),cn+=xe[ae[Xe]]||0,ui+=ge[ae[Xe]]?.length||0);to.subarray(0,Ut).sort();let Qa=new Uint16Array(cn*3+ui),ln=new Float32Array(Ut),Ne=new Uint32Array(Ut),vt=new Uint32Array(Ut),Zt=cn*3,Ht=ve[me],Dt=ve[ye],Io=0,Mo=0,fn=Zt;wt.first=new Uint32Array(wt.groups[0].length+1).fill(Ut),delete wt.tileOf;for(let Xe=0;Xe<Ut;Xe++){let Do=me+to[Xe]%Oe,qo=Me[Do];for(;Mo<=mt[Do-me];)wt.first[Mo++]=Xe;let zn=I[ae[Do]],Xr=ve[Do]-Ht;for(let Go=0;Go<zn.length;Go++)Qa[Io++]=Xr+zn[Go];ln[Xe]=Math.fround(qo/65535),Ne[Xe]=Io;let Ja=ge[ae[Do]];for(let Go=0;Go<Ja.length;Go++)Qa[fn++]=Xr+Ja[Go];vt[Xe]=fn}let{min:Kr,max:di}=At(me,ye);for(let Xe=0;Xe<3;Xe++)Kr[Xe]-=re[Xe],di[Xe]+=re[Xe];Lt.push({vA:Ht,vB:Dt,index:Qa,min:Kr,max:di,lodR1:ln,lodEnd:Ne,slimEnd:vt,whole:Zt,cells:wt}),me=ye}await Sn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/eo.length})}te.removeFromParent(),ne.dispose(),Ce.meadow=performance.now(),console.info(`meadow repack: ${q} blades, ${ot+" of "+O+(_e?" verts (phone: half the blades)":" verts")}, ${I.length} patterns, ${Lt.length} sub-chunks (uint16) expanded in ${(performance.now()-F).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Wt=new Z;i.matrixWorld.decompose(new Z,new xo,Wt),L.vertexColors=!0,L.needsUpdate=!0,Ga(L,"blade",!0,Wt.toArray(),!0,!0,!0);let Ft=[];Lt.forEach((fe,Ve)=>{let qe=new je;for(let[re,ce]of Object.entries(yt))qe.setAttribute(re,Ot(ce,fe.vA,fe.vB));Mt&&Mt.paint(qe,fe.vA,fe.vB),qe.setIndex(new we(fe.index,1)),fe.index=null;let $=new at;$.min.set(...fe.min).divide(i.scale),$.max.set(...fe.max).divide(i.scale),qe.boundingBox=$,qe.boundingSphere=$.getBoundingSphere(new Eo),qe.userData=K.userData;let G;Ve===0?(G=i,i.geometry=qe):(G=new He(qe,i.material),G.name=i.name+"_c"+Ve,G.userData=i.userData,G.castShadow=i.castShadow,G.receiveShadow=i.receiveShadow,i.parent.add(G),G.position.copy(i.position),G.quaternion.copy(i.quaternion),G.scale.copy(i.scale),Ys.push(G)),Ft.push(G),sr.push({mesh:G,c:fe})}),K.dispose(),console.info(`blades: ${Ft.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:T?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===ue.nodes.meadowTable||i.parent?.name===ue.nodes.meadowTable){i.visible=!1;return}if(R){i.updateWorldMatrix(!0,!1);let te=new Z;i.matrixWorld.decompose(new Z,new xo,te);let ne=await ku(i,Sn,Sr.island?gt:null);if(ne){if(L.map=null,L.transparent=!1,Ga(L,"petal",!0,te.toArray(),!1,!0),Z0){let U=i.geometry.attributes._flower_root;Z0.attach(i,I=>{let N=Math.sin(U.getX(I)*12.9898+U.getZ(I)*78.233)*43758.5453;return N-Math.floor(N)})}i.castShadow=!1;let K=zu(i,ne,!!Z0);K&&(ti.push(K),Ys.push(...K.meshes)),be&&Ho.push(i,...K?.meshes||[])}else L.alphaTest=.5,L.forceSinglePass=!0}else if(i.parent&&i.parent.name===ue.nodes.island&&M&&!R){if(io){let te=Xf(i,o,Sr.island,br.level.value);Ro(te.material,pt,tt,Nt,{leafy:!0,low:!0}),Te.add(te),so.push(te)}dt&&dt.sampleGround(i),No.grid||setTimeout(()=>{No.grid||I4(i)},1500)}else if(i.name===ue.nodes.tree||_){Yt.init(Mn.box),E1.push(i),No.trunk={x:no[0]+.2,z:no[2]+.03,r:Jh,top:Yt.base+.55*Yt.height};let te=Wc(i.geometry);Ga(L,"tree",!1,[1,1,1],!1,!1,!1,te);let ne=new os({depthPacking:es,side:Ye});Ga(ne,"tree",!1,[1,1,1],!1,!1,!1,te),ne.customProgramCacheKey=()=>"wood-depth-v755";{let K=L.onBeforeCompile;L.onBeforeCompile=U=>{K(U),U.uniforms.uBarkFlat=Z4,U.vertexShader=$4+U.vertexShader.replace("#include <project_vertex>",j4+"#include <project_vertex>"),U.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=ne}else if(A){E1.push(i);let te=Wc(i.geometry);Ga(L,"tree",ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te),B&&D&&K4(M);let ne=L.onBeforeCompile;if(L.onBeforeCompile=K=>{if(ne&&ne(K),B){K.uniforms.uOilSun=pt,K.uniforms.uOilLive=Nt,K.uniforms.uCanopyC=U0.centers,K.uniforms.uCanopyR=U0.radii,K.uniforms.uCanopyRight=U0.right,K.uniforms.uCanopyDepth=U0.depth;let U=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,I=be?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",N=`uniform vec3 uOilSun; uniform float uOilLive;
`+(I&&I+U+ks),W=ms(i.geometry,"_leaf_seed");K.vertexShader=N+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+K.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ms(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${W?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${I&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),K.fragmentShader=mo+(I&&I+`varying float vShade;
`||U)+zd+`const float NEAR_LEVEL=${(be?Bc.phone:Bc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+K.fragmentShader.replace("#include <map_fragment>",Yp).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${I?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${I?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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

                float skin=${I?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${I?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}K.fragmentShader=K.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let K=new os({depthPacking:es,map:M,alphaTest:.5,side:Ye});Ga(K,"tree",ms(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,te);let U=K.onBeforeCompile;K.onBeforeCompile=I=>{U(I),I.fragmentShader=I.fragmentShader.replace("#include <map_fragment>",Yp)},K.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=K}L.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${k?"COLOR_0":"none"}, canopy ${Yt.height.toFixed(1)} m x ${Yt.uWidth.value.toFixed(1)} m`)}else i.name.includes(ue.substrings.clothes)&&(i.userData.shadowDynamic=!0,Fu(L),lt.pending=i);let oe=k&&!M&&!Y&&!(T?.name||"").startsWith(ue.prefixes.housePart)||R,Q=i.userData.uniformPlaster||P||V||X||Y||A||oe;Q||Ro(L,pt,tt,Nt,{wind:i.name===ue.nodes.tree||_,turf:i.parent?.name===ue.nodes.island,glass:!!T?.name?.startsWith(ue.prefixes.houseWindow),roof:T?.name===ue.materials.roofPaint1||T?.name===ue.materials.roofPaint2,bark:_,soft:i.name.includes(ue.substrings.clothes),stiff:be&&i.name.includes(ue.substrings.clothes),skim:T?.name===ue.materials.boat||T?.name===ue.materials.pier,trim:T?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Z(...Ml.center),ground:i.parent?.name===ue.nodes.island?io:null,bank:{level:br.level,time:Vt.t},sward:be,breeze:Vt}),i.userData.keepPainted=!0,i.userData.shadowRole={material:T?.name,cast:i.castShadow,receive:i.receiveShadow,response:A?"translucent canopy":oe?"meadow":Q?"authored sun/fill":"shared sun/fill"};let J=i.geometry.userData.lod&&s.get(i.geometry.userData.lod.id),se=i.userData.uniformPlaster?"walls":T?.name===ue.materials.roofPaint1?"roof":null;if(se){r[se]=i;let te=i.geometry.attributes.position;for(let ne of new Set([i.geometry.index,J?.near,J?.far]))ne?.array&&lu(ne.array,K=>te.getZ(K)+3.52)}cu(r.roof,r.walls),T?.name===ue.materials.ground&&L.side===Ye&&(L.side=O1,L.shadowSide=Ye,fu(i,L,Fe)),J&&$n?J.near?i.userData.lodPending={near:J.near,far:J.far||null}:J.far&&(i.userData.lod={near:i.geometry.index,far:J.far,on:"near"},$n.add(i)):bn&&!J&&!oe&&!A&&!R&&i.geometry.index&&i.geometry.index.count>=t1*3&&bn.push(i),Ua&&!oe&&!A&&!R&&i.geometry.index&&i.geometry.index.count>=t1*3&&Ua.push(i)},d=await X4;d&&await Jo.ready,Mn=d&&Pd(Cd(Jo,d),{keep:be?Za.keep:1,phone:be});let u=[];t.traverse(i=>{i.isMesh&&u.push(i)});let p=[],l=performance.now();for(let i=0;i<u.length;i++){let E=u[i];performance.now()-l>4&&(jt({type:"stage",stage:"building",frac:i/u.length}),await jn(),l=performance.now()),M1=performance.now();let T=performance.now();await c(E),Je&&p.push([E.name,Math.round(performance.now()-T)])}Je&&(Ce.visits=p.sort((i,E)=>E[1]-i[1]).slice(0,8)),Ce.visited=performance.now(),Te.add(t),so.push(t),Re.doors=(()=>{let i=t.getObjectByName(ue.nodes.house);return i?er.map(E=>i.localToWorld(new Z(...E.at))):[]})(),n&&(Re.view=Lp(n,ht)),Re.door=Re.doors[0]||null;{let i=t.getObjectByName(ue.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let E=i.matrixWorld.clone().invert(),T=new Z;Vr.setKeepOut((M,k)=>(T.set(M,i.matrixWorld.elements[13],k).applyMatrix4(E),T.x>-5.3&&T.x<8.32&&T.z>-8.18&&T.z<1.16))}}let m,f=!1;Re.prefetch=()=>{if(f||We.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let i=Su(qa);qa&&h1().catch(()=>{}),m=caches.open("isola-world").then(async E=>{if(await E.match(i))return null;let T=await fetch(i,{priority:"low"});if(!T.ok)return null;let M=0,k=qa?1972072:1909312,D=await(T.body&&typeof TransformStream=="function"?new Response(T.body.pipeThrough(new TransformStream({transform(B,H){M+=B.byteLength,Re.state==="loading"&&(Re.progress=Math.max(Re.progress||0,.55*Math.min(M/k,1))),H.enqueue(B)}}))):T).blob();return D.size!==(qa?1972072:1909312)?null:(E.put(i,new Response(D)).catch(()=>{}),D)}).catch(()=>null),m.then(()=>setTimeout(()=>{m=null},15e3))},Re.load=async()=>{if(Re.state!=="idle"||We.has("nohouse"))return;Re.state="loading",Re.t0=performance.now();let i=Re.T={};Re.progress=0;let E=m;m=null;let T,M=ni;try{T=ry();let k=import("./interior-I5I6ISKA.js");if(k.catch(()=>{}),qa){let D=new(await h1()).KTX2Loader().setWorkerLimit(ci).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(ze);M=new Ei().setMeshoptDecoder(Jo).setKTX2Loader(D)}let{loadInterior:_}=await k;await _({approaching:E,yieldTask:jn,THREE:Fe,scene:Te,loader:M,phone:qa,still:Jt,levelsWorker:We.has("nolevels")?null:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,onProgress:D=>{Re.T===i&&Re.state==="loading"&&(Re.progress=Math.max(Re.progress,D))},root:t,collide:No,memoryTier:be,marks:i,lookat:L1,pose:We.get("interior"),renderer:ze,camera:Ee,fly:So,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:ei,names:ue}}),Re.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Re.t0)} ms`),Re.pending&&(tr().show("100%",null),window.HOUSE_WALK.enter())}catch(k){Re.state="failed",tr().hide(),console.error("the house failed to load",k)}finally{Re.pending&&(Re.pending=!1,tn.releaseMovement()),T?.(),M!==ni&&M.ktx2Loader.dispose()}},(We.has("interior")||Je&&We.has("scroll"))&&Re.load();let h=()=>{--S1===0&&Jo.useWorkers?.(0),ri&&ri.dispose()},x=async()=>{let i=T=>jt({type:"stage",stage:"warming",frac:T}),E;for(let T=0;T<2;T++)try{i(.035),E=await($0||(ja||H3()).then(M=>Jp(M,ci)));break}catch(M){console.warn("meadow load",M),await Promise.allSettled([Hi(l3),Hi(f3)])}finally{$0=ja=null}if(h(),!E){wh("The meadow could not load.");return}{i(.09);let T=E.scene;E=null,T.userData.terrainProfile!==Ka.version&&console.warn("meadow: terrain profile "+T.userData.terrainProfile+" vs the core's "+Ka.version);let M=[];T.traverse(k=>{k.isMesh&&M.push(k)});for(let k of M)await Sn(),await c(k);if(i(.19),dt&&dt.clearMeadow(T,ou),ia(T,new Set),sr.length&&!We.has("capture")){T.updateMatrixWorld(!0);let k=sr[0].mesh,_=nu().filter(D=>D!==k.material).map(D=>du(k,D));await yc(Fe,ze,Te,T,_,"meadow",null,D=>i(.19+.19*D)).catch(D=>console.warn("meadow staging",D)),bu(T)}Te.add(T),so.push(T),Ce.meadowReady=performance.now(),Eu().then(k=>{k&&console.info(`cache: ${k} old world file${k>1?"s":""} removed`)})}};{let i=null,E=null;if(t.traverse(M=>{M.isMesh&&M.userData.treeBark&&(i=M),M.isMesh&&M.userData.treeCards&&(E=M)}),E&&Mn){let M=Td(E.geometry,"_leaf_seed");Za.attach(E,k=>M.getX(k),!0)}i&&Mn&&(i.userData.lod={near:i.geometry.index,far:Mn.far,on:"near"},wr.add(i),a1(i,Mn.far));let T=i&&await Y4;if(T&&(await Jo.ready,Zp=Ad(i,Rd(Jo,T),be)),i&&!i.castShadow){let M=Uu(i.geometry.attributes.position,[31.38,_d+.5,-3.01],10.5);M&&(Te.add(M),Ho.push(M))}}Ce.twigs=performance.now(),await jn();let v=Af(t,ue);if(v){if(zo.has("warp"))for(let i of v.spots)i.add(R3(i,ei));s1("setRoof",v.spots,v.yaw)}t.traverse(i=>{i.isMesh&&i.material?.name===ue.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=t.getObjectByName(ue.nodes.house),E=null;if(t.traverse(T=>{T.isMesh&&T.material?.name===ue.materials.doorStep&&(E=T)}),i){i.updateWorldMatrix(!0,!1);let T,M,k=[];i.traverse(Y=>{Y.material?.name?.startsWith(ue.prefixes.houseWindow)&&Y.geometry.attributes.position.count===4&&k.push(Y),Y.material?.name===ue.materials.houseRearDoor&&(T=Y),Y.material?.name===ue.materials.housePaintRetint&&(M=Y)}),th(t,ue,i);let _=Cu(),D=V0=Pu(),B=new Zr().setFromMatrix4(i.matrixWorld).invert();for(let Y of[_,D])r0(Y.material,pt,tt,mo,Nt,null,Y===D),Y.userData.houseWarp=!0,Y.castShadow=!0,Y.userData.keepPainted=!0,i.add(Y),wr.add(Y);_.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,_.geometry.boundingSphere.radius+=.09,_.customDepthMaterial=new os({depthPacking:es,side:Ye});for(let Y of[_.material,_.customDepthMaterial])p2(Y,Gt,Vt.t,B);let H=Y=>Ro(Y,pt,tt,Nt);J2(Fe,H,i,k,!0);{let Y=i.getObjectByName("window_beads");Y&&Cs(Y.geometry)}[M,T].forEach((Y,oe)=>{if(Y)for(let Q of cm(Y,er[oe],H,i))b1?.add(Q)});let{w:A,d:R}=Rn,L=i.localToWorld(new Z(Rn.x,0,Rn.z)),C=new Z(1,0,0).transformDirection(i.matrixWorld),P=new Z(0,0,1).transformDirection(i.matrixWorld),V=new De(C.x,C.z).normalize();Qo.c.value.set(L.x,L.z,V.x,V.y),Qo.half.value.set(A/2+.06,R/2+.06),io&&(io.uniforms.uStoneFrame.value.copy(Qo.c.value),io.uniforms.uStoneHalf.value.set(A/2,R/2));let X=i.localToWorld(new Z((ht.x[0]+ht.x[1])/2,0,(ht.z[0]+ht.z[1])/2));Qo.hc.value.set(X.x,X.z,V.x,V.y),Qo.hh.value.set((ht.x[1]-ht.x[0])/2-.42,(ht.z[1]-ht.z[0])/2-.42),io&&(io.uniforms.uHomeFrame.value.copy(Qo.hc.value),io.uniforms.uHomeHalf.value.copy(Qo.hh.value)),E&&gm({planks:E,house:i,slab:{w:A,d:R,at:L,x:C,z:P},light:Y=>r0(Y,pt,tt,mo,Nt),rear:er.find(Y=>Y.tint&&Y.frame===ue.materials.doorStep)})}}Je&&console.info("shadow audit "+JSON.stringify(Ys.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=t.getObjectByName(ue.nodes.island),E=new at().setFromObject(i||t);Gt.init(E)}if(window.S=Te,window.RENDERER=ze,window.CAM=Ee,window.CTRL=R1,window.PHYS={Wind:si,Grass:Gt,Tree:Yt,Cloth:lt,Part:J0},P3(!0),Ce.halve0=performance.now(),be){let i=[];wc(Te,E=>i.push(E),$r);for(let E of i)Ai(E,1024)&&await Sn()}Ce.halve=performance.now();let z=bn&&bn.length?Op(Te,bn):[],b=Ua&&Ua.length?qp(Ua):null,y=i=>!!i.material?.name?.includes(ue.substrings.bark),g=i=>!!i.userData.sashRanges||(i.name===ue.nodes.island||i.parent?.name===ue.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===lt.mesh||i===lt.pending;if($n&&Xn&&!We.has("fulldetail")){Zs=n1(r1(Te,1500,g));for(let{o:i}of Zs)(y(i)||i.name===ue.nodes.island||i.parent?.name===ue.nodes.island)&&(i.userData.keepThin=0)}g1=su(Ys,ue),y1=[...g1,...ti.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],V0&&(V0.geometry.computeBoundingBox(),y1.push({mesh:V0,drift:.35}));{let i=t.getObjectByName(ue.nodes.house);i&&(i.updateWorldMatrix(!0,!1),oi=is(i.matrixWorld))}Te.traverse(i=>{let E=Na(i,ue);E&&Jt.add(i,E)});let S=ia(Te,new Set([(lt.mesh||lt.pending)&&(lt.mesh||lt.pending).geometry,...z.map(i=>i.geometry)]));if(console.info(`memory: ${(S/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ce.release=performance.now(),zo.has("warp")){let i=ei,E={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},T=k=>{Object.assign(k.uniforms,E);let _=/uniform mat4 uShMatrix/.test(k.vertexShader)&&/vShCoord\s*=/.test(k.vertexShader);k.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${_?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},M=k=>{if(k.userData.warped)return;k.userData.warped=!0;let _=k.onBeforeCompile,D=k.customProgramCacheKey.bind(k);k.onBeforeCompile=(B,H)=>{_&&_(B,H),T(B)},k.customProgramCacheKey=()=>D()+"-warp",k.needsUpdate=!0};Te.traverse(k=>{if(!(!k.isMesh||!k.userData.houseWarp)){for(let _ of Array.isArray(k.material)?k.material:[k.material])M(_);k.castShadow&&(k.customDepthMaterial?M(k.customDepthMaterial):(k.customDepthMaterial=new os({depthPacking:es}),M(k.customDepthMaterial),k.userData.shadowStatic=!0))}})}let w=Zp;if(w&&(Te.add(w),so.push(w),Jt.add(w,1),wr.add(w)),io&&zo.has("grass")){let i=C2(gt,Gt,o,dt?.footprint,Sr.island);Ro(i.material,pt,tt,Nt,{leafy:!0}),Te.add(i),so.push(i),Jt.add(i,Na(i,ue));{let M=W2(gt,Gt,(k,_,D)=>sa(k,_,o,dt?.footprint)<D,be);Ro(M.material,pt,tt,Nt,{turf:!0}),Te.add(M),so.push(M),Jt.add(M,.2),Ho.push(M)}if(We.get("turf")!=="0"){let M=io.uniforms.uGroundBox.value;$a=zh(be?"phone":"desk",{...io.uniforms,...J0.uniforms,uGardenBrush:Uo(),uTurfSun:pt,uWt:Vt.t,uWindMean:Vt.spd,uGustDir:Vt.gust,uGrassLean:Gt.uLean,uGrassFlut:Gt.uFlut,uGrassTex:Gt.uTex,uGrassMin:Gt.uMin,uGrassSize:Gt.uSize,uShMatrix:tt.matrix,uShMap:tt.map,uShSize:tt.size,uShOn:tt.on,uShLite:tt.lite},Eh(M,gt,(k,_)=>sa(k,_,o,dt?.footprint)),M),Te.add($a.group),so.push($a.group),Je&&(window.TURF=$a)}let E=o&&N2(gt,Gt,o,be,!0,vf.map(M=>M.foot));if(E&&(Ro(E.material,pt,tt,Nt,{turf:!0}),Te.add(E),so.push(E),Js.add(E),Jt.add(E,Na(E,ue))),w){q2(w,gt);let M=I2(w,gt,Gt,be);Ro(M.material,pt,tt,Nt,{turf:!0}),Te.add(M),so.push(M),Js.add(M),Jt.add(M,Na(M,ue)),be&&Ho.push(M)}let T=dt&&U2((M,k)=>dt?.ground(M,k)??gt(M,k),Gt,be);T&&(Ro(T.material,pt,tt,Nt,{turf:!0}),Te.add(T),so.push(T),Js.add(T),Jt.add(T,Na(T,ue)),be&&Ho.push(T));{let M=vm(gt,br.level.value,(k,_,D)=>sa(k,_,o,dt?.footprint)<D,be,dt?.SEAT);Ro(M.material,pt,tt,Nt),Te.add(M),so.push(M),Jt.add(M,.05),be&&Ho.push(M)}{let M=vd(gt,{level:br.level,time:Vt.t},be);Ro(M.material,pt,tt,Nt,{leafy:!0}),Te.add(M),so.push(M),M.userData.lod={near:M.geometry.index,far:new we(new M.geometry.index.array.constructor(0),1),on:"near"},Y0.add(M),Ho.push(M);let k=xd(gt,{level:br.level},be);k.userData.lod={near:k.geometry.index,far:M.userData.lod.far,on:"near"},Te.add(k),so.push(k),Y0.add(k),Ho.push(k)}}(async()=>{jt({type:"stage",stage:"warming"});let i=Promise.resolve(null);dt&&(i=dt.build().catch(A=>(console.error("station failed",A),null)));try{await x()}catch(A){console.error("meadow",A),Vn("The meadow could not load.");return}let E=await i;dt&&E&&(wr.add(dt.picnic),wr.add(dt.seat)),await jn(),wr.update(Ee),Js.update(Ee),Y0.update(Ee);let T=vu(Fe,Te,Ee,{hides:oi?.from(Ee.position)?(A,R)=>!R.userData.houseWarp&&oi.hides(A):null,boxes:A=>Jt.boxesNow(A)});try{await po.prepare(Te,Ee,T.now,xu(ze,Te,Ur.light))}catch(A){console.warn("compileAsync",A)}Ce.compiled=performance.now();let M=[];if(wc(Te,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&M.push(A)}),await hu(ze,M,A=>jt({type:"stage",stage:"warming",frac:.415+.15*A})),Ce.uploaded=performance.now(),Ce.programs=await yu(ze,jn),Ce.bindings=performance.now(),!We.has("capture")){let A=u.filter(R=>R.visible&&!R.isSkinnedMesh&&!R.geometry.userData.dynamic&&!Array.isArray(R.material)&&R.geometry.attributes.position?.count>=16e3);if(A.length){let R=L=>jt({type:"stage",stage:"warming",frac:.565+.185*L});await yc(Fe,ze,Te,new Bo,A,"island",null,R).catch(L=>console.warn("island staging",L))}}Ce.staged=performance.now(),jt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let k=performance.now();P1(),Ce.warm=[Math.round(performance.now()-k)],jt({type:"stage",stage:"warming",frac:.94});let _=pu(ze.getContext());if(lt.pending){let A=lt.pending;await lt.prepare(A,jn),lt.pending=null;let R=Vu(C=>Ro(C,pt,tt,Nt));if(await po.prepare(Te,Ee,[R]),Te.add(R),so.push(R),wr.add(R),be&&(R.castShadow=!1,Ho.push(R)),!A.castShadow){let C=$u(lt);C&&(Te.add(C),Ho.push(C))}let L=A.userData.lodPending;if(L&&$n){A.userData.lodPending=null;for(let C of["near","far"])L[C]&&(L[C]=lt.line.thin(L[C]));A.userData.lod={near:L.near,far:L.far,on:"near"},A.geometry.setIndex(L.near),$n.add(A)}}await _,jt({type:"stage",stage:"warming",frac:1}),await jn(),Ce.warmed=performance.now(),bc(Te,ze,$r),setTimeout(()=>bc(Te,ze,$r),15e3),Ce.ready=performance.now(),setTimeout(()=>gu(ze,T.later,A=>po.prepareOne(A,Te,Ee)).then(A=>{Ce.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>Zu(ze,nn?512:1024)).then(()=>Ju(ze,nn?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{Ce.tiles=performance.now()}),250),!We.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!We.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),dt&&dt.layout&&s1("setCamp",dt.SEAT,dt.layout),q4(),dt&&E&&import("./host-ACPUFQM2.js").then(({createSeat:A})=>{Bt=A({renderer:ze,camera:Ee,scene:Te,station:dt,sea:on,pano:En.panoTex,warm:R=>po.prepare(Te,Ee,R),lens:(R,L,C)=>{A1.hold=1-R,Ee.near=1.5+(C-1.5)*R,Ee.fov=So.fov0+(L-So.fov0)*R,ac()},onChange:R=>{Vr.setQuiet(R),R?tn.releaseMovement():tn.syncFromCamera()}}),Je&&(window.FISHSEAT=Bt),Bt&&We.get("fish")==="seat"&&Bt.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),dt&&Je&&(window.STATION=dt);let D=(A,R)=>Math.round(Ce[R]-Ce[A]);console.info(`load: fetch ${D("t0","fetched")} ms, parse ${D("fetched","parsed")} ms, build ${D("parsed","visited")} ms, finish ${D("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ce;let B=document.getElementById("loading");if(B.style.opacity=0,setTimeout(()=>B.remove(),700),jt({type:"ready"}),B3.ready(),$n&&!We.has("fulldetail")&&Xm(Te),nc.ready(),Je&&We.get("off")){let A=new Set(We.get("off").split(","));if(A.has("post")&&C3(!1),A.has("mirror")&&(rt.noMirror=!0),A.has("shadow")&&(ze.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:R}of sr)R.visible=!1;A.has("tree")&&Te.traverse(R=>{R.isMesh&&R.geometry.attributes._tree_id&&(R.visible=!1)}),A.has("water")&&on&&(on.visible=!1),console.info("off: "+[...A].join(", "))}if(import("./fish-body-DE3OQLSD.js").then(({fishGeometry:A})=>Vr.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),b){for(let A of b)Jt.has(A.o)&&(A.corners=A.positions.slice());Ce.lightenPending=!0,Gp(b,{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:U4,moving:[lt.mesh,lt.pending]}}).then(A=>{Ce.mirrorFar=A;for(let R of b)R.o.userData.lod&&w1.add(R.o),R.corners&&(Jt.levelsOf(R.o,R.corners),R.corners=null);console.info("mirror levels (desktop): "+A.map(R=>`${R[0]} ${R[1]} -> ${R[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).finally(()=>{Ce.lightenPending=!1})}let H=()=>{if(!Zs)return;let A=r1(Te,1500,L=>g(L)||Zs.some(C=>C.o===L)).filter(L=>L.geometry.attributes.position.array),R=lt.mesh?.userData.lod?[lt.mesh]:[];Vp([...Zs,...n1([...A,...R])],{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,each:L=>{L.o.userData.lod.fine&&b1.add(L.o),Jt.has(L.o)&&Jt.levelsOf(L.o,L.positions)}}).then(L=>{Ce.eyeLevels=L,console.info("eye levels (phone): "+L.map(C=>C.join(" ")).join("; ")+` in ${L.ms} ms`)},L=>console.warn("no eye levels; the near ones stay",L))};if(bn?.length||H(),bn&&bn.length){Ce.lightenPending=!0;let A=(lt.mesh||lt.pending)&&(lt.mesh||lt.pending).geometry;Ip(bn,z,{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(R=>{Ce.lightened=R;for(let L of bn)L.userData.lod&&($n.add(L),Jt.levelsOf(L));console.info("lightened (phone): "+R.map(L=>`${L[0]} ${L[1]} -> ${L[2]} near / ${L[3]} far tris`).join("; ")+` in ${R[0]?R[0][4]:0} ms`)},R=>{console.warn("lightening failed; the phone keeps every triangle",R),ia(Te,new Set([(lt.mesh||lt.pending)&&(lt.mesh||lt.pending).geometry]))}).finally(()=>{Ce.lightenPending=!1,Ce.lighten=performance.now(),H()})}if(en.readyAt||(en.readyAt=performance.now()),be){let A=new co,R=new Pe,L=new Eo;lt.seen=()=>{let C=lt.mesh;return!C||C.castShadow||!C.visible?!!C&&C.castShadow:(C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),L.copy(C.geometry.boundingSphere).applyMatrix4(C.matrixWorld),L.radius+=1,R.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),A.setFromProjectionMatrix(R),A.intersectsSphere(L))}}We.get("tier")==="phone"&&rn.wholeLadder()})()},e=>{Hi(m1),console.error("island_world.glb failed to parse",e),Vn("The island could not load.")});var D3=!0,po=rp({renderer:ze,samples:Je&&+We.get("msaa")||(be&&!k1?4:2),halfKuwahara:!1});d3=!0;mu(po.target);Je&&(window.POST=po);var B3=Zh({renderer:ze,scene:Te,extraTextures:$r,build:Oo,overlay:We.has("stats"),tier:()=>({memory:be,touch:document.body.classList.contains("touch"),applied:en.applied,ladderOn:en.on}),load:()=>Ce,targets:()=>{let e=ze.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...po.targets()),on){let n=on.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ur.light&&Ur.light.shadow.map&&t.push({name:"shadow",w:Ur.light.shadow.mapSize.x,h:Ur.light.shadow.mapSize.y,bpp:8}),ai.cache&&t.push({name:"shadow cache",w:ai.cache.width,h:ai.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(Vt.on=!1);y3();function C3(e){D3=e}var{SUN:Ur,placeSun:sy,setLiveLight:P3,updateShadowMapSize:iy,updateShadowUniforms:cy}=pp({scene:Te,oilSun:pt,plasterLive:Nt,visibleSunOn:_1,shadow:tt,knobs:rt}),ai=gp({renderer:ze,light:Ur.light,knobs:rt,on:tt.on});Je&&(window.SHADOW_CACHE=ai);{let e=ze.shadowMap,t=e.render,n=Yt,o=new De,r=n.uBranch.value.map(()=>new De);e.render=function(...s){if(!(be&&rt.shadowHold&&rt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,s);let a=n.uFlutter.value,c=[ct.heave.value,ct.roll.value,ct.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,ct.heave.value=ct.roll.value=ct.pitch.value=0;try{return t.apply(this,s)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(r[u])),n.uFlutter.value=a,[ct.heave.value,ct.roll.value,ct.pitch.value]=c}}}if(Je){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Z,MathUtils:Vo,camera:Ee,FLY:So,setCamMode:g3,restoreHero:H1,LOOKAT:L1,HOME_DROP:p3,postMat:po.material,Wind:si,WIND:Vt,placeSun:sy,HORIZON:A1,applyHorizon:ac,COLLIDE:No,groundY:gt,windowVariants:p0,TERRAIN_PROFILE:Ka,setPainterly:C3,setLiveLight:P3,VISIBLE_SUN:li,BUILD:Oo})}var ly=document.getElementById("fps"),f1=0,u1=performance.now(),Gr=performance.now(),qr=0,Qs=0,Va=nn;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Gr=performance.now()},{passive:!0});var e3=0,j0=performance.now(),d1=new Z;function W3(){if(!Re.door||Re.state==="ready"||Re.pending||We.has("nohouse"))return;Ee.getWorldDirection(d1);let e=!1;for(let t of Re.doors){let n=t.x-Ee.position.x,o=t.z-Ee.position.z,r=Math.hypot(n,o);r>30||Math.abs(Ee.position.y-t.y)>3||(Re.state==="idle"&&r<20&&Re.prefetch(),r<4.5&&n*d1.x+o*d1.z>.35*r&&(e=!0))}Re.byDoor=e,e?tr().show(Re.state==="failed"?"try again":hf.in,()=>{So.on||g3("fly"),tn.releaseMovement(),Re.pending=!0,tr().show("0%",null),Re.state==="failed"&&(Re.state="idle"),Re.load()}):tr().hide()}var K0=wu(ze.getContext()),t3={position:new Z,rotation:new xo,projection:new Pe,w:0,h:0,remember(){this.position.copy(Ee.position),this.rotation.copy(Ee.quaternion),this.projection.copy(Ee.projectionMatrix),this.w=ze.domElement.width,this.h=ze.domElement.height},unchanged(){return this.w===ze.domElement.width&&this.h===ze.domElement.height&&this.position.distanceToSquared(Ee.position)<1e-8&&1-Math.abs(this.rotation.dot(Ee.quaternion))<1e-10&&this.projection.equals(Ee.projectionMatrix)}};ze.setAnimationLoop(e=>{if(!Ce.ready)return;let t=window.SCROLL;if(t?.busy&&(Gr=performance.now(),t.inside)){Qs=qr=0,j0=Gr,t.frame(e);return}let n=K0.ready(),o=performance.now(),r=Re.pending&&Re.state==="loading";if(r&&(tr().show(Math.min(99,Math.round(100*Re.progress))+"%",null),(!n||!rn.resizePending)&&t3.unchanged()&&(K0.slow||Re.view?.covered(Ee)))){Qs=qr=0,j0=o;return}(tn.active()||Bt&&Bt.moving)&&(Gr=o);let s=!(Bt&&Bt.busy)&&!Xa?.busy&&o-Gr>(Va?2e4:2e3),a=rt.dragFps!==!1&&o-Gr<400,d=s&&window.HOUSE_WALK?.cat?.inAction()?Va?1e3/30:1e3/60:Va?1e3/20:1e3/30,u=r?1e3/12:s?d:Va&&!a?1e3/30:0;if(Je&&(window.__rest={idle:s,minInterval:u,sinceInput:Math.round(o-Gr),touch:Va}),e>0||(e=o),u||(qr=0),u){if(e<qr-4)return;qr=e-qr>u?e+u:qr+u}let p=performance.now(),l=Qs?e-Qs:p-j0;Qs=e;let m=l/1e3,f=Math.min(m,s?1/15:1/30),h=Math.min(m,.1);en.on&&en.readyAt&&p-en.readyAt>3e3&&!s&&!r&&rn.tierStep(l,p,Va?40:20),en.readyAt&&B3.frame(l),j0=p,Vt.on&&(e3+=f,si.step(f),Gt.step(f),Yt.step(f),lt.step(f)),Vt.t.value=e3,En.update(h),Vr.update(h),ec?.update(h),n&&F3(),Bt&&Bt.busy?Bt.tick(h):(So.on?b3(h):S3(h),W3(),vo.tick(h)),Xa?.tick(h),J0.update(Ee.position,p/1e3),p-u1>=500&&(ly.textContent=`${Math.round(f1*1e3/(p-u1))} fps \xB7 wind ${si.U.toFixed(1)} m/s`,f1=0,u1=p),!So.on&&!(Bt&&Bt.busy)&&(R1.update(),w3(null)),Bt&&Bt.near(Ee.position),V4(),n&&(f1++,P1(e),t?.busy&&t.after(f),Re.state==="loading"||Re.state==="idle"&&Re.byDoor?(t3.remember(),K0.submitted()):K0.clear())});var X0=!0,o3=-1,n3=0,z1=0;function F3(){rn.resizeForFrame()&&(Ee.aspect=innerWidth/innerHeight,So.fov0=x3(Ee.aspect),Bt?.busy||(Ee.fov=So.fov0),ac(),vo.refit())}function P1(e=performance.now()){rn.resizePending&&F3(),window.HOUSE_WALK?.cat?.advance(e),z1++;let t=.5*ze.domElement.height*Math.abs(Ee.projectionMatrix.elements[5]),n=Za.update(Math.hypot(Ee.position.x-Yt.cx,Ee.position.z-Yt.cz),t);if(Za.main(),be){Z0.update(Ee);let c=$n.update(Ee),d=performance.now();(rt.shadowHold&&rt.shadowEveryFrame!==!0?c||ai.stats.away||Math.abs(n-o3)>.05||d-n3>4e3:rt.shadowEveryFrame!==!1||(z1&1)===1)&&(X0=!0,o3=n,n3=d),ze.shadowMap.autoUpdate=!1,ze.shadowMap.needsUpdate=X0,X0=!1}wr.update(Ee)&&(X0=!0),rt.eyeLevel!==!1&&(w1||b1)?.eye(Ee,t,rt.eyePx),Js.update(Ee),Y0.update(Ee);for(let c of ti)c.update(Ee);Ya&&Ya.updateCamera(Ee,br.level,Bt?.busy,Bt&&dt.SEAT),iy(),cy(),Nm(Vt.t.value),tc.value=rt.lodOff?0:1,rt.mirrorKeep!==void 0&&(C1.value=rt.mirrorKeep),gc(Ee,1,tc.value>=.5,rt.lodRangeOff),$a?.update(Ee,ze);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Re.byDoor)&&rt.doorView!==!1&&Re.view,s=rt.roomView!==!1&&o?.windows,a=Bt?.seated&&!be&&ze.shadowMap.autoUpdate&&rt.bankShadows!==!1&&yp(Ee,pt.value,Yt);try{if(a)for(let d of E1)d.castShadow&&(l1.push(d),d.castShadow=!1);let c=rt.sightLines===!1?null:g1;r&&r.begin(Ee,on,sr,ti,c),s&&s.begin(Ee,o.doors,ze.shadowMap,so,on,sr,ti,rt.roomInMirror?null:Ho,rt.roomRanges!==!1,c,Re.view,rt.storeys!==!1?o.storeys:null),rt.turfCut!==!1&&$a?.cut(m3(Ee)),D3?po.render(Te,Ee,rt):ze.render(Te,Ee)}finally{for(;l1.length;)l1.pop().castShadow=!0;F4(),s&&s.end(),r&&r.end()}}window.RENDER_ONCE=P1;Je&&(window.BODIES=Jt);window.STEP=e=>{So.on?b3(e):S3(e),W3()};window.HOUSE=Re;a3();
