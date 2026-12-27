import{B as Gf,D as Vf,F as Uf,H as ac,I as $f,J as jf,K as Kf,L as Xf,M as Yf,N as Zf,O as Qf,Q as ra,R as Jf,S as sc,T as wi,U as ic,a as xi,b as nr,c as tc,d as Af,e as oc,f as nc,g as gi,h as Lf,i as Hf,j as Df,k as Bf,l as Cf,m as rc,n as Pf,o as Wf,p as Ff,q as yi,t as Nf,x as Of,y as If,z as qf}from"./chunk-BKNZGPKJ.js";import{a as pi,b as Y0,c as uf,d as Q0,e as df,f as Yo,g as zn,h as mf,i as hf,j as pf,k as vf}from"./chunk-ZH337MNE.js";import{a as ns,b as rf,c as Z0,d as Bo,e as af,f as sf,g as cf,h as lf,k as ff}from"./chunk-LLNY3Z6K.js";import{a as me,b as et,c as os,d as q1,f as Jn,h as er,i as tr,j as ea,k as ta,n as eu,o as tu,p as bi,q as ou,r as Si}from"./chunk-GANPGKM7.js";import{a as G1,c as V1,d as nf,e as Mf,f as Tn,g as J0,h as Ef,i as na,j as zf,k as kf,m as Tf}from"./chunk-XURUUYCB.js";import{b as Q1,d as J1,e as xt,f as ef,g as tf,h as vi,i as of,j as Eo,l as xf,m as gf,q as yf,r as wf,s as bf,t as Sf,u as or,v as kn}from"./chunk-SZ63SPFC.js";import{a as X0,b as Qn,c as ht,d as I1,e as En,h as Xo,i as mi}from"./chunk-YSJTXRP3.js";import{a as K1,b as X1,c as Y1,f as Z1,g as oa,h as ec,i as _f,j as Rf}from"./chunk-FIZR6HUT.js";import{a as oo,e as Zr}from"./chunk-GY5P4EAL.js";import{a as Qr,b as Jr,c as U1,d as hi,e as $1,f as j1}from"./chunk-QQEILJJI.js";import{A as w1,Aa as E1,B as b1,Ba as $e,C as S1,Ca as Ze,Da as Le,E as Xn,F as si,Fa as z1,Fb as P1,Ga as _t,Gb as W1,Ha as ci,Ia as k1,Ja as io,Jb as F1,Ka as Zn,Lb as N1,Ma as T1,Na as li,Oa as es,Ob as O1,Pa as Do,Qa as _1,Qb as Fe,Ra as R1,Sa as Yr,Ta as A1,Ua as ts,X as Qa,Ya as fi,Z as dn,_a as L1,ab as H1,bb as D1,c as f1,ca as ii,d as u1,da as K0,e as d1,fa as Ko,fb as B1,g as Ye,ga as Re,ha as Kr,i as m1,k as h1,ka as Tt,kb as ui,la as Yn,n as p1,na as xo,nb as di,oa as Q,ob as C1,p as v1,pa as lt,qa as Mo,r as x1,ra as M1,s as g1,sa as Pe,t as y1,ua as Xr,v as wr,va as Oe,xa as Et,y as Kn,ya as Ja,za as be}from"./chunk-D7VOEODD.js";import"./chunk-WOT6VMZA.js";var aa=[7,17];function nu(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,c=o.index;if(!r||!c)return null;let a=[],l=[],d=new Map,f=o.attributes.position,p=new Q;for(let z=0;z<c.count;z+=3){let M=c.getX(z),w=Math.floor(r.getX(M)/12)*128+Math.floor(r.getZ(M)/12),g=d.get(w);g||(g={box:new lt,indices:[],ordinal:[],far:[],starts:[]},d.set(w,g));let b=t?.get(M);if(b){for(let y=0;y<b.length;y+=3)l.push(z),g.starts.push(z);g.far.push(...b),a.push(...b)}g.ordinal.push(z);for(let y=z;y<z+3;y++){let s=c.getX(y);g.box.expandByPoint(p.fromBufferAttribute(f,s)),g.indices.push(s)}}if(d.size<2)return null;let i=a.length?Uint32Array.from(l):null;i&&o.setIndex(new be(new c.array.constructor(a),1));let m=e.matrixWorld.getMaxScaleOnAxis(),u=[];for(let[z,M]of d){let w=new Ze;for(let[k,S]of Object.entries(o.attributes))w.setAttribute(k,S);let g=M.indices.length,b=new c.array.constructor(g+M.far.length);b.set(M.indices),b.set(M.far,g),w.setIndex(new be(b,1)),w.setDrawRange(0,g),w.boundingBox=M.box,w.boundingSphere=M.box.getBoundingSphere(new Mo);let y=M.box.clone().applyMatrix4(e.matrixWorld).getSize(p);w.boundingSphere.radius=(y.length()*.5+.52)/m;let s=new Le(w,e.material);s.name=e.name+"_field_"+z,s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.scale.copy(e.scale),s.updateMatrix(),s.matrixAutoUpdate=!1,s.customDepthMaterial=e.customDepthMaterial,s.castShadow=e.castShadow,s.receiveShadow=e.receiveShadow,s.renderOrder=e.renderOrder,s.userData=e.userData,e.parent.add(s);let E=M.box.clone().applyMatrix4(e.matrixWorld);u.push({mesh:s,ordinal:Uint32Array.from(M.ordinal),offset:g,region:E,far:M.starts.length?Uint32Array.from(M.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(z,M){let w=0,g=z.length;for(;w<g;){let b=w+g>>>1;z[b]<M?w=b+1:g=b}return w*3}function v(z){let M=n?o.drawRange.count:1/0,w=z.position.distanceTo(h.center)>h.radius+21;e.visible=w,w&&i&&o.setDrawRange(0,x(i,M));for(let g of u){let{mesh:b,ordinal:y,offset:s,region:E,far:k}=g;if(w){g.small=!!k,b.visible=!1;continue}let S=k?E.distanceToPoint(z.position):0;if(n&&k&&S>aa[0]&&S<aa[1]){let R=k[Math.min(k.length-1,Math.floor(k.length*(S-aa[0])/(aa[1]-aa[0])))],D=x(y,R),B=x(k,R);g.small=!1,b.geometry.setDrawRange(D,s-D+B),b.visible=!0;continue}g.small=k&&S>(n?aa[1]-.01:g.small?15:19);let T=x(g.small?k:y,M);b.geometry.setDrawRange(g.small?s:0,T),b.visible=T!==0}}return{meshes:u.map(z=>z.mesh),update:v}}var rs=2*Math.PI,{sin:Zo,cos:sa}=Math,br=e=>e-Math.floor(e),ia=e=>Math.min(1,Math.max(0,e));function s3(e){let t=atob(e),n=new Uint8Array(t.length);for(let c=0;c<t.length;c++)n[c]=t.charCodeAt(c);let o=new Float32Array(n.buffer),r=[];for(let c=0;c<o.length;c+=8)r.push({x:o[c],y:o[c+1],z:o[c+2],n:o[c+3],dx:o[c+4],h:o[c+5],dz:o[c+6],yellow:o[c+7]<0?void 0:o[c+7]>0});return r}var ru=.165;function i3(e,t){let{x:n,z:o}=e,r=t(n,o);if(!(r<ru))return e;let c=Math.hypot(10-n,-1-o),a=(10-n)/c,l=(-1-o)/c;for(let d=0;d<30;d++){n+=.12*a,o+=.12*l;let f=t(n,o);if(f>=ru)return{...e,x:n+.25*a,z:o+.25*l,y:e.y+(t(n+.25*a,o+.25*l)??f)-r}}return e}async function au(e,t,n=null){let o=e.geometry;if(!o.userData.plants)return!1;let r=new Map,c=s3(o.userData.plants),a=new Q,l=e.matrixWorld.clone().invert(),d=c.length*86,f=new Float32Array(d*3),p=new Float32Array(d*3),i=new Uint16Array(d*2),m=new Uint16Array(d),u=new Uint8Array(d),h=new Uint8Array(d),x=new Uint8Array(d),v=new Uint32Array(c.length*3*80),z=0,M=0,w=0;function g(y,s,E){v[M++]=y,v[M++]=s,v[M++]=E}for(let y of c){let N=function(pe,Ge,ct,yt,at,Mt,Ft,Bt){let tt=z++;return a.set(pe,Ge,ct).applyMatrix4(l),f[tt*3]=a.x,f[tt*3+1]=a.y,f[tt*3+2]=a.z,p[tt*3]=E,p[tt*3+1]=k,p[tt*3+2]=S,i[2*tt]=Math.round(65535*ia(Mt)),i[2*tt+1]=Math.round(65535*ia(Ft)),m[tt]=Math.round(65535*ia(yt)),u[tt]=at,x[tt]=V,h[tt]=Math.round(255*ia(Bt/1.5)),tt},oe=function(pe,Ge,ct,yt,at){let Mt=N(pe,Ge,ct,yt,0,0,at,.74);N(pe,Ge,ct,yt,0,1,at,1.08),$>=0&&(g($,$+1,Mt),g(Mt,$+1,Mt+1)),(at===0||at===.61||at===.95||at===1)&&W.push(Mt),$=Mt},de=function(pe,Ge,ct,yt,at,Mt,Ft,Bt){let tt=sa(pe),eo=Zo(pe),Rt=Ge*tt-ct*eo,At=Ge*eo+ct*tt,Ct=Rt*ie+yt*ve;return N(J+te*(L*Ct-A*At),O+te*(yt*ie-Rt*ve),j+te*(A*Ct+L*At),1,at,Mt,Ft,Bt)},s=n?i3(y,n):y;w&&!(w%32)&&await t(),w++;let{x:E,y:k,z:S}=s,T=br(Zo(21.92*E+43.17*S)*31415.926),R=br(T*23.47),D=br(T*137.16),B=br(T*317.13)*rs,L=sa(B),A=Zo(B),_=Zo(1.13*E+.62*S)*Zo(.84*S-.45*E),H=T<.1+.15*Math.max(0,_)?3:T>.96+.1*Math.min(0,_)?4:s.yellow??R>.5?2:1,C=H===4,P=H===2,q=H===3,Z=s.n&&s.h/s.n>.13&&s.h/s.n<.65,ne=.62*(Z?s.h/s.n:.32+.1*R)*(.96+.28*(D-.42)+.068*_+(C?.19:P?-.04:q?-.08:0)),te=(.046+.018*R)*ia(ne*3.8+.14)*(C?.66:q?.77:P?.87:1),V=Math.round(255*ia(ne*2.45)),re=Z?Math.min(.76,.57*ne/Math.max(.001,Math.hypot(s.dx,s.dz)/s.n)):0,Y=Z?s.dx*re/s.n:.07*L,ee=Z?s.dz*re/s.n:.07*A,F=(C?.07:.022)+.012*R,J=E+Y+L*F,O=k+ne,j=S+ee+A*F,K=z,U=[],W=[];r.set(K,U);let $=-1;for(let pe of[0,.32,.61,.82]){let Ge=pe*pe,ct=pe*(1.16-.16*pe),yt=C?.028*Ge:F*Ge,at=E+Y*ct+L*yt,Mt=k+pe*ne,Ft=S+ee*ct+A*yt;if(oe(at,Mt,Ft,Ge,pe),pe===0||pe>.7)continue;let Bt=B+(pe<.5?2.56:-.42)+D*.8,tt=sa(Bt),eo=Zo(Bt),Rt=(pe<.5?.096:.072)*(.71+.49*R),At=(G,I,ae,ce)=>N(at+(tt*G-eo*I)*Rt,Mt+ae*Rt,Ft+(eo*G+tt*I)*Rt,Ge,6,.5+I*1.98,G,ce),Ct=At(0,0,0,.67),Pt=At(.51,-.24,.37,.87),fe=At(.52,0,.31,1.18),Ve=At(.55,.22,.4,.74),qe=At(1,0,.73+D*.19,1.21);U.push(Ct,Pt,qe,Ct,qe,Ve),g(Ct,Pt,fe),g(Ct,fe,Ve),g(Pt,qe,fe),g(fe,qe,Ve)}C&&(oe(J-.073*L,O+.002,j-.073*A,.86,.91),oe(J-.046*L,O+.026,j-.046*A,.96,.95),oe(J-.022*L,O+.014,j-.022*A,.995,.98)),oe(J,O,j,1,1);for(let pe=1;pe<W.length;pe++){let Ge=W[pe-1],ct=W[pe];U.push(Ge,Ge+1,ct,ct,Ge+1,ct+1)}let se=C?1.85+.28*R:.108+.5*br(T*52.1),ie=sa(se),ve=Zo(se),we=de(0,0,0,-.145,7,.5,0,.68),ke=z;for(let pe=0;pe<5;pe++)de(pe*rs/5,.306,0,.066,7,pe/4,1,.89+.19*Zo(pe*3+B));for(let pe=0;pe<5;pe++)g(we,ke+pe,ke+(pe+1)%5);let _e=C||P||q?5:8,Ce=C?1.25:P?.71:q?.28:.31+.12*D,ze=de(0,0,0,0,H,.5,0,.73),Ie=[];for(let pe=0;pe<_e;pe++){let Ge=T*rs+rs*pe/_e,ct=.91+.167*br(T*27+9.13*pe),yt=(q?.335:C?.548:P?.5:.271)*ct,at=Ce*(.77+.47*br(pe*4.31+17*T)),Mt=.99+.161*sa(Ge+B-.45)+.103*Zo(pe*71.3+T),Ft=(Pt,fe,Ve,qe)=>de(Ge,Pt*ct,fe*yt,Ve,H,.5+.5*fe,Pt,qe*Mt),Bt=Ft(.43,-.89,.39*at,.85),tt=Ft(.45,.91,.42*at,.98),eo=Ft(.748,-1,.8*at+.09,1.12),Rt=Ft(.787,.98,.82*at+.073,.96),At=Ft(.96,-.491,at+.032,1.18),Ct=Ft(1,.4,.906*at,1.02);if(Ie.push(eo,Ct),P||C){let Pt=Ft(.591,0,.34*at,.81);g(ze,Bt,Pt),g(ze,Pt,tt),g(Bt,eo,Pt),g(eo,At,Pt),g(Pt,At,Ct),g(Pt,Ct,Rt),g(Pt,Rt,tt)}else g(ze,Bt,tt),g(Bt,eo,At),g(Bt,At,tt),g(tt,At,Ct),g(tt,Ct,Rt)}for(let pe=0;pe<Ie.length;pe++)U.push(ze,Ie[pe],Ie[(pe+1)%Ie.length]);let Ae=de(0,0,0,0,5,.5,.5,.48),Gt=de(0,0,0,C?.53:P?.302:.244,5,.5,.5,1.19),dt=z,vo=C?5:P?6:8,sn=C?.107:P?.163:.193+.022*R,cn=C?.344:P?.192:.122;for(let pe=0;pe<vo;pe++){let Ge=rs*pe/vo;de(Ge,sn,0,cn+.025*(pe%2),5,.5+.5*sa(Ge),.5+.5*Zo(Ge),.89+.137*Zo(Ge))}for(let pe=0;pe<vo;pe++){let Ge=dt+pe,ct=dt+(pe+1)%vo;g(Gt,Ge,ct),g(Ae,ct,Ge)}}if(z>d||M>v.length)throw Error("Flower field exceeded its bounds");let b=(y,s,E,k=!1)=>o.setAttribute(y,new be(s.subarray(0,z*E),E,k));return b("position",f,3),b("_flower_root",p,3),b("uv",i,2,!0),b("_flower_flex",m,1,!0),b("flowerForm",u,1),b("flowerWind",x,1,!0),b("flowerTone",h,1,!0),o.deleteAttribute("normal"),o.setIndex(new be(z<=65535?Uint16Array.from(v.subarray(0,M)):v.subarray(0,M),1)),o.computeBoundingBox(),o.computeBoundingSphere(),r}var su=`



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
`;var c3=.35,l3=.7,as={top:7.75,fall:.812,ridge:-3.52};function f3(e=0){let t=c3+e,[n,o]=ht.x,[r,c]=ht.z,a=Math.SQRT1_2,l=Math.hypot(1,as.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,c-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let f of[1,-1])for(let p of[1,-1]){let i=f>0?o-t:n+t,m=p>0?c-t:r+t;d.push([f*a,0,p*a,a*(f*i+p*m-l3)])}for(let f of[1,-1])d.push([0,1/l,f*as.fall/l,(as.top-1.3*e+f*as.fall*as.ridge)/l]);return d}var u3=.55;function ss(e,t=0){let n=t?null:ss(e,u3),o=new Kr().setFromMatrix4(e),r=new Q().setFromMatrixPosition(e),c=new Q,a=f3(t).map(([M,w,g,b])=>(c.set(M,w,g).applyMatrix3(o),[c.x,c.y,c.z,b+c.dot(r)])),l=a.length,d=new Float64Array(l),f=Float64Array.from(a.flat()),p=e.clone().invert(),i=0,m=0,u=0;function h(M){if(c.copy(M).applyMatrix4(p),c.x>ht.x[0]-.1&&c.x<ht.x[1]+.1&&c.z>ht.z[0]-.1&&c.z<ht.z[1]+.1)return!1;n?.from(M),i=M.x,m=M.y,u=M.z;for(let w=0;w<l;w++)d[w]=a[w][0]*i+a[w][1]*m+a[w][2]*u-a[w][3];return!0}function x(M,w,g){let b=0,y=1;for(let s=0,E=0;s<l;s++,E+=4){let k=d[s],S=f[E]*M+f[E+1]*w+f[E+2]*g-f[E+3];if(k>0){if(S>=0)return!1;let T=k/(k-S);T>b&&(b=T)}else if(S>0){let T=k/(k-S);T<y&&(y=T)}if(b>=y)return!1}return!0}function v({min:M,max:w}){if(!x((M.x+w.x)/2,(M.y+w.y)/2,(M.z+w.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?w.x:M.x,g&2?w.y:M.y,g&4?w.z:M.z))return!1;return!0}function z({min:M,max:w}){for(let g=0,b=0;g<l;g++,b+=4)if(d[g]>0&&f[b]*(f[b]>0?M.x:w.x)+f[b+1]*(f[b+1]>0?M.y:w.y)+f[b+2]*(f[b+2]>0?M.z:w.z)-f[b+3]>=0)return!0;return!1}return{from:h,hides:v,apart:z,through:x,solid:!0,self:n}}var{cos:Mi,sin:ca,abs:iu,PI:d3}=Math,_n=-1.921;function cu(e,t,n){function l(p,i,m,u,h,x,v=.004){let z=me(...p),M=me(...i).sub(z),w=M.length();M.normalize();let g=(iu(M.y)>.92?me(0,0,1):me(0,1,0)).cross(M).normalize(),b=M.clone().cross(g),y=m/2,s=u/2,E=v,k=[[-y,-s+E],[-y+E,-s],[y-E,-s],[y,-s+E],[y,s-E],[y-E,s],[-y+E,s],[-y,s-E]],S=ca(8*x)*.246,T=Mi(7*x)*.726,R=(B,L)=>{let[A,_]=k[L%8],H=z.clone().addScaledVector(M,w*B).addScaledVector(g,A).addScaledVector(b,_),C=H.z<.798?.63:1,P=.53+.29*(1+_/s)+.18*iu(A)/y+.06*Mi(x);return t(H,h,C*P,w*(B-.5)+S,T+.73*_+.64*A,-42,x)},D=e.mark().vertex;for(let B=0;B<8;B++)R(0,B),R(1,B);for(let B=0;B<8;B++){let L=D+B*2,A=D+(B+1)%8*2;e.face(L,A,L+1,A+1,!1),B>0&&B<7&&(e.face(D,A,L,void 0,!1),e.face(D+1,L+1,A+1,void 0,!1))}for(let B=0;B<16;B+=4){let L=D+B,A=D+(B+4)%16;e.farFace(L,A,L+1,A+1)}e.farFace(D,D+12,D+4,D+8),e.farFace(D+1,D+5,D+13,D+9)}function d(p,i,m,u){e.grid(3,8,(h,x)=>{let v=et*h,z=u*(1-.93*x*x*x),M=me(p+z*Mi(v),i+z*ca(v),m+u*(1.71*x-1.56*x*x)-.001);t(M,x===1?5650464:x>0?13215074:5390387,.95+.31*ca(v))},!1)}let f=_n;for(let p of[-1,1]){let i=f+p*.322;l([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),l([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),l([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),d(i,.252,.793,.007)}l([f-.482,.413,.888],[f+.482,.413,.888],.328,.028,7557691,4),l([f-.478,.504,.769],[f+.478,.504,.769],.031,.153,6571570,1);for(let p of[-1,1]){let i=f+p*.474;l([i,.497,.747],[i,.497,1.023],.036,.177,8476727,p+4),l([i,.59,.74],[i,.59,1.028],.058,.03,9727815,p+7)}l([f-.492,.459,1.038],[f+.492,.459,1.038],.038,.084,8476727,3),l([f-.492,.544,1.038],[f+.492,.544,1.038],.038,.084,8476727,6),l([f-.5,.421,1.042],[f+.5,.421,1.042],.049,.021,6767919,8),l([f-.512,.59,1.043],[f+.512,.59,1.043],.058,.03,9727815,7);for(let p of[-1,1])for(let i of[.461,.536])d(f+p*.466,i,1.057,.006);e.grid(5,21,(p,i)=>{let m=.562+.008*ca(d3*i)+.004*ca(27*p+4*i)+.003*Mi(28*i+p),u=me(f+(p-.5)*.932,m,1.026-.247*i);t(u,n(4732704,6309936,i),.64+.18*ca(13*p+6*i),2*p-1,i,-85,0)},[3,2])}var{cos:Ue,sin:Ee,abs:Ei,PI:co}=Math,m3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],cc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],h3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function la(e,t,n,o){return r=>{let c=1-r;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*r).addScaledVector(n,3*c*r*r).addScaledVector(o,r*r*r)}}function lu(e,t=[]){let n=[],o=new Oe,r=new Oe,c=[{vertex:0,near:0,far:0}],a=(w,g,b)=>o.set(w).lerp(r.set(g),b),l=me(0,0,0),d=0,f=0;function p(w,g,b=1,y=0,s=0,E=0,k=0){let S=e.point(l.set(w.x+d,w.y-f,w.z),g,b);return n.push(Math.round(127*y),Math.round(127*s),E,Math.round(125*Ee(k*19.3))),S}function i(w,g,b,y,s){let E,k,S;e.grid(y,4,(T,R,D)=>{if(!D){E=w(R);let _=w(R+.001).sub(w(R-.001)).normalize();k=_.clone().cross(me(1,0,.47)).normalize(),S=_.cross(k)}let B=et*T,L=g+(b-g)*R,A=E.clone().addScaledVector(k,L*Ue(B)).addScaledVector(S,L*Ee(B));p(A,a(4608817,9349972,R),.86+.26*Ue(B+.5),2*T-1,R,0,s)},[1,y>7?4:3])}function m(w,g,b,y,s,E,k=!1){let S=Ue(g),T=Ee(g),R=.59*Ee(E*7),D=Ee(E*3.4)>.26,B=k?D?5276754:9675598:D?7379288:10990417,L=k?4:b>.105?7:5,A=k?2:4;e.grid(L,A,(_,H)=>{let C=2*_-1,P=Ei(C),q=Ee(co*(.005+.99*H)),Z=.96+.046*Ee(H*27+E)+.043*Ee(H*35+C),X=k?1+.13*Ee(11*H+E)+.086*Ue(7*H):1,ne=y*X*q**(k?.62:.86)*(.54+.97*H)*C*Z,te=H*b,V=.218*b*Ee(E*4)*H*H,re=R+.53*Ee(E*6+.7)*H+.128*Ee(7*H+E),Y=ne*Ue(re)+V,ee=s*H+b*(.26*Ee(H*co*.97)-.095*H*H)+ne*Ee(re)+y*q*(.163*P+.132*Ee(H*8+E)*C),F=w.clone().add(me(S*te-T*Y,ee,T*te+S*Y));F.z=Math.max(.818,F.z);let J=D?1129520:1327920,O=(.192+.73*H)*(.93+.15*Ee(E)),j=.61+.28*H+.23*Ue(g),N=(k?.98:1.06)*j*(1-.22*C+.14*P+.09*Ee(H*7+E))*(.58+.51*Math.min(1,Math.max(0,(F.y-.54)*6.9)));p(F,a(J,B,O),N,C,H,42,E)},[A,Math.ceil(L/2)])}function u(w,g,b){let[y,s,E,k,S,T,R,D,B,L]=w,A=L>1,_=me(_n+y,s,E),H=me(k,S,T).normalize(),C=me(0,1,0).cross(H).normalize(),P=H.clone().cross(C),q=F=>C.clone().multiplyScalar(Ue(F)).addScaledVector(P,Ee(F)),Z=(F,J,O)=>_.clone().addScaledVector(H,R*J).addScaledVector(q(F),R*O),X=b*3.81,ne=g.clone().lerp(_,.43).add(me(.03*Ee(b),.024,-.019*Ue(b*4))),te=la(g,ne,Z(0,-1.06,0),_);i(te,.0039,.0027,8,b);let V=Math.atan2(E-g.z,_n+y-g.x);for(let F=0;F<(A?1:3);F++){let J=.229+F*.176+.026*Ee(b),O=.096+.021*Ue(b*7+F)-.017*F,j=V+(F%2?1:-1)*(1.14+.45*Ue(b+F));m(te(J),j,O,O*(.298-.022*F),.034-.005*F+.022*Ue(b*6+F),b+2.16*F)}for(let F=0;F<5;F++){let J=X+F*et/5,O=q(J-co/2);e.grid(4,2,(j,N)=>{let K=2*j-1,U=-.195+.255*N+(A?.56*N*N:-.082*N*N),W=.036+(A?.388:.516)*Ee(N*1.78),$=Z(J,U,W).addScaledVector(O,R*.15*K*(.04+Ee(N*co)));p($,a(3167288,9083457,N),j===.5?1.14:.81,K,N,0,J)},!1)}let[re,Y,ee]=m3[D];for(let F=0;F<B;F++){let J=X+2.49*F,O=X+F*et/B+.078*Ue(J*6),j=q(O-co/2),N=q(O),K=.973+.064*Ue(J*3),U=(A?.317:Ee(co/B)*.99)*(.94+.14*Ee(J*7)),W=L+.11*Ee(J*4)+.103*(F%2),$=.129*Ue(J*5);e.grid(A?4:8,A?4:8,(oe,se)=>{let ie=2*oe-1,ve=Ei(ie),de=ie*ie,we=U*(.049+Ee(co*(.009+.958*se))**.59)*(.61+.798*se),ke=se*se*se,_e=.045*(1-ve)**3,Ce=.021*Ue(ie*6+J)+.011*Ee(ie*14+J*4)-_e,ze=.038+K*se+ke*(Ce-.044*de),Ie=.012+se*(.14+W*se)+ke*($+.063*Ee(ie*6+J)-.19)+de*we*(.33+.14*Ue(J))+.119*we*ie*(Ee(J*8)+.61)+.011*se*Ee(9*ie+J*3);A&&(ze=.032+.38*Ee(2.55*se),Ie=.012+se*1.04-.079*ke*de);let Ae=_.clone().addScaledVector(N,R*ze).addScaledVector(j,R*we*ie).addScaledVector(H,R*Ie),Gt=se<.5?a(re,Y,Math.min(1,2.3*se)):a(Y,ee,2*se-1),dt=(.86+.052*se+.081*Ue(O))*(.96+.129*ie+.087*Ue(2*co*ie+J)*se-.172*ve**4);p(Ae,Gt,dt,ie,se,85,J)},A?[2,2]:[4,3])}if(A){e.grid(3,8,(F,J)=>{let O=Z(F*et,.788+.279*J,.245*Ue(co*.5*J));p(O,a(re,Y,J),.69+.26*J)},[2,3]);return}e.grid(4,12,(F,J)=>{let O=F*et,j=Z(O,.026+.172*Ee(co*.5*J),.186*Ue(co*.5*J));p(j,a(9782044,D===0?16761134:16230950,J),.76+.42*J+.12*Ee(O),2*F-1,J,127,X)},[3,2]);for(let F=0;F<15;F++){let J=X+F*et/15+.066*Ee(F*7),O=.029+.008*Ue(J*8),j=Z(J,.145+.044*Ee(J*7),.234+.035*Ue(J*7+X)),N=Z(J,.032,.14),K=q(J-co/2),U=j.clone().addScaledVector(H,R*.034),W=j.clone().addScaledVector(H,-R*.034),$=p(N.clone().addScaledVector(K,-R*.013),11883814),oe=p(N.clone().addScaledVector(K,R*.013),11883814),se=p(j.clone().addScaledVector(K,-R*.013),16766055),ie=p(j.clone().addScaledVector(K,R*.013),16766055);e.face($,oe,se,ie,!1);let ve=p(U,16772225,1.34),de=p(W,12938258),we=F%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)p(j.clone().addScaledVector(q(J+ke*co/2),O*R),we,.98+.14*Ee(J+ke));for(let ke=0;ke<4;ke++){let _e=de+1+ke,Ce=de+1+(ke+1)%4;e.face(_e,Ce,ve,void 0,!1),e.face(Ce,_e,de,void 0,!1)}}}function h(w,g,b){let[y,s,E]=g,k=Math.atan2(E,y),S=me(w.x+y,s,w.z+E),T=la(w,w.clone().add(me(.065*y,.104,.017)),S.clone().add(me(-.36*y,.027,-.26*E)),S);i(T,.004,.0021,5,b);for(let R=0;R<6;R++){let D=R*2.4+b,B=R>>1,L=.387+.227*B+.037*(R%2),A=.113+.023*Ue(D)-.009*B,_=.052-.011*B+.038*Ee(4*D),H=k+(R%2?1:-1)*(.765+.481*Ue(D)+.26*B)+.298*Ee(b);m(T(L),H,A,A*(.287+.059*Ue(3*D)),_,D)}m(S,k+.132*Ee(b),.097+.028*Ee(b*8),.03,.016+.027*Ue(b),b)}function x(w){for(let{x:b,z:y,seed:s,shoots:E,heads:k,buds:S}of w){c.push(e.mark());let T=me(_n+b,.541,y),R=la(T,me(T.x,.584,y+.011),me(T.x-.025*Ee(s),.617,y),me(T.x+.025*Ue(s),.655,y+.026));i(R,.0061,.0042,5,s);for(let D=0;D<E.length;D++){let B=s+D*.896,L=T.clone().add(me(.043*Ue(B*3),0,.048*Ee(B)));h(L,E[D],B)}for(let D=0;D<S.length;D++)u([...S[D],5,1.18],R(.46+D*.16),s+2.35+D);for(let D=0;D<k.length;D++)u(k[D],R(.52+.148*D),s+.91*D)}for(let b=0;b<8;b++){let y=b*2.48+(w===cc?.9:1.8),s=me(_n-.397+.112*b,.548,.969+.019*Ee(y)),E=s.clone().add(me(.026*Ue(y),.097+.025*Ee(y*23),.051)),k=la(s,s.clone().add(me(0,.059,.01)),E.clone().add(me(.021,0,-.03)),E);i(k,.0029,.0023,4,y);for(let S=0;S<5;S++){let T=y+S*2.379;m(k(.641+.089*S),1.57+2.49*Ue(T),.096+.022*Ee(T),.032,.017+.013*Ue(T*3),T,!0)}}c.push(e.mark());let g=w===cc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,y,s,E]of g){let k=me(_n+b,.548,.951),S=me(k.x+.332*s,.623,1.094),T=la(k,k.clone().add(me(.014,.151,.061)),S.clone().add(me(-.005,.046,0)),S),R=me(k.x+s,y,1.104+.021*Ue(E)),D=la(S,S.clone().add(me(.017,.48*(y-.623),.021)),R.clone().add(me(.035*Ee(E),.031,.013)),R);i(T,.003,.0026,6,E),i(D,.0026,.0013,6,E);for(let L=0;L<3;L++){let A=E+2.4*L;m(T(.31+.189*L),1.57+Ee(A),.094+.019*Ee(A),.033,.006+.026*Ue(A),A)}let B=Math.ceil((.66-y)*29);for(let L=0;L<=B;L++){let A=L/B,_=D(A),H=E+3.71*L,C=(.054+.014*Ue(H))*(1-.32*A),P=L===B?.21*Ee(H):(L%2?1:-1)*(.794+.35*Ee(H)),q=-.143+.63*Ue(H*3);e.grid(5,4,(Z,X)=>{let ne=2*Z-1,te=ne*.413*C*Ee(co*(.005+.99*X))**.66*(1.36-.767*X),V=C*X-.29*Ei(te),re=me(_.x+Ee(P)*V+Ue(P)*te,_.y-Ue(P)*V+Ee(P)*te,_.z+.28*C*Ee(co*X)+.24*Ei(te)+q*te+.25*V),ee=L>=B-2?10795347:Ue(H)>.49?7442767:6133577;p(re,a(1654311,ee,.36+.63*X),.834-.197*ne+.127*Ee(H*7),ne,X,42,H)},[4,3])}}cu(e,p,a)}x(cc),d=5.838-_n,f=.043,x(h3);let v=e.finish("Kitchen wildflowers"),z=v.geometry,M=new Int8Array(4*z.attributes.position.count);M.set(n,c[1].vertex*4);for(let w=0;w<t.length;w+=5)M.set([Math.round(127*t[w+1]),Math.round(127*Math.min(1,t[w+2])),t[w+3],Math.round(125*Ee(t[w+4]*19.3))],t[w]*4);return z.setAttribute("floret",new E1(M,4,!0)),p3(v,c,e.mark()),v}function p3(e,t,n){let o=e.geometry,r=o.attributes.position,c=me(0,0,0),a=new Pe,l=new io;for(let b=0;b<t.length;b++){let y=t[b],s=(t[b+1]??n).vertex;y.box=new lt;for(let E=y.vertex;E<s;E++)y.box.expandByPoint(c.fromBufferAttribute(r,E));y.box.expandByScalar(.195),y.wide=y.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let b=e.userData.lod;b.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(b.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:f,far:p}=e.userData.lod,i=t[1].near-t[1].far,m=new be(new f.array.constructor(p.count+i),1);m.array.set(f.array.subarray(0,t[1].near)),m.array.set(p.array.subarray(t[1].far),t[1].near);for(let b of[...t,n])b.mixed=b.far?b.far+i:0;let u=me(_n,.705,.924),h=me(5.838,.662,.924),x=me(0,0,0),v=!1,z=!1,M=null,w=me(4.666,1.216,-8.097),g=(b,y)=>c.copy(b).applyMatrix4(e.matrixWorld).distanceToSquared(x)>y*y;e.onBeforeRender=(b,y,s)=>{if(o.drawRange.start||o.drawRange.count!==1/0||s.isArrayCamera||o.index!==f&&o.index!==p)return;let E=o.index===f?"near":"far";x.setFromMatrixPosition(s.matrixWorld),E==="near"&&g(u,6)&&g(h,6)&&(E=g(w,6)?"far":"mixed",o.setIndex(E==="far"?p:m),z=!0),a.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let k=0,S=t.length;M||=ss(new Pe);let T=!e.userData.seenThrough?.()&&M.from(c.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),R=B=>!l.intersectsBox(B.box)||T&&M.self.hides(B.wide);for(;k<S&&R(t[k]);)k++;for(;S>k+1&&R(t[S-1]);)S--;if(!k&&S===t.length)return;let D=(t[k]??n)[E];o.setDrawRange(D,(t[S]??n)[E]-D),v=!0},e.onAfterRender=()=>{z&&o.setIndex(f),z=!1,v&&o.setDrawRange(0,1/0),v=!1}}function fu(e){e.uniforms.uGardenBrush=Xo(),e.uniforms.uTimber=Jn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=mi+er+`varying vec4 vFloret;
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
    }`)}var{sin:He,cos:zt,abs:v3,PI:Sr}=Math,is={x:1.466,y:2.511,z:-8.026,pitch:.36},x3=[.12,.42,.68,.88,.99,1,.86,.4],g3=[.1,.42,.74,.93,.97,.78,.46,.02];function du(e,t,n,o,r,c,a,l,d,f=!1){let p=f?x3:g3,i=p.length-1;e.grid(i,4,(m,u,h,x)=>{let v=2*m-1,z=Math.abs(v),M=f?0:.05*He(u*23+d)+.04*He(u*37+v*2),w=p[x]*(1+M*z),g=u*u*u,b=f?u+g*(.05*z-.075*(1-z)**2+.02*He(v*7+d)):u-.03*z*u,y=f?(.52*v*v*w+u*u)*.64+g*(.1*He(v*4+d)-.16*z*z)+.06*He(d*3)*v:(.3*z*w+u*u)*.64+.1*z*He(u*15+d+v*2)*w,s=n.clone().addScaledVector(o,b).addScaledVector(r,v*w).addScaledVector(c,y);t(e.point(s,zi(a,l,u),(f?.98+.05*v:1.04-.09*v-.05*z)*(.78+.3*u)),v,u,f?85:42,d)},[4,f?5:4])}var y3=new Oe,w3=new Oe,zi=(e,t,n)=>y3.set(e).lerp(w3.set(t),Math.min(1,n*1.55)),uu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function b3(e,t,n,o,r,c,a,l,d,f){e.grid(uu.length-1,2,(p,i,m,u)=>{let[h,x]=uu[u],v=2*p-1,z=m===1?Math.max(0,h):h,M=.2*He(Sr*Math.max(0,h))-.17*h*h,w=n.clone().addScaledVector(r,a*z).addScaledVector(o,a*x*v).addScaledVector(c,a*(M-.24*x*Math.abs(v)));t(e.point(w,zi(l,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,h)),(m===1?1.26:.88+.14*v)*(.86+.12*zt(f*5))),v,Math.max(0,h),42,f)},[2,3])}function S3(e,t,n,o,r,c,a,l=5){let d=o.clone().normalize(),f=me(0,1,0).cross(d).normalize(),p=d.clone().cross(f);for(let m=0;m<l;m++){let u=et*m/l+a,h=r*(l===5?.54:.31),x=f.clone().multiplyScalar(zt(u)).addScaledVector(p,He(u)).multiplyScalar(r*(1+.13*He(m*13+a))),v=p.clone().multiplyScalar(zt(u)*h).addScaledVector(f,-He(u)*h);du(e,t,n,x,v,d.clone().multiplyScalar(r*(.39+.26*zt(5*m+a))),...c,a+m*2.4,!0)}let i=(m,u,h)=>n.clone().addScaledVector(d,r*u).addScaledVector(f,r*h*zt(m)).addScaledVector(p,r*h*He(m));e.grid(3,8,(m,u)=>{let h=m*et;t(e.point(i(h,.02+.17*He(Sr*.5*u),.19*zt(Sr*.5*u)),zi(10115614,15905340,u),.78+.36*u+.1*He(h)),2*m-1,u,127,a)},[2,3]);for(let m=0;m<11;m++){let u=m*et/11+a,h=.17+.05*He(m*7),x=.27+.04*zt(m*5+a),v=e.point(i(u,h-.03,x-.045),14257954,.9),z=e.point(i(u-.13,h+.02,x),16764764,1),M=e.point(i(u+.13,h+.02,x),15773754,1),w=e.point(i(u,h+.05,x+.045),16770442,1.1);e.face(v,z,M,w,!1)}}function mu(){let e=os({lod:!0}),t=[],n=(a,l,d,f,p)=>t.push(a,l,d,f,p),o=[14268539,16773589],r=[12546915,15314325],c=1.09;e.grid(3,24,(a,l)=>{n(e.point(me(3.71+1.91*a,c+.007*He(Sr*l)+.0035*He(41*a+4*l)+.003*zt(29*l+23*a),-8.178+.332*l),zi(4140828,5915949,l),.62+.17*He(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,d,f,p]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=me(a,1.137,-8.051+.034*He(f)),m=me(a,c-.004,i.z);for(let u=0;u<18;u++){let h=f+u*2.4,x=.095+.07*(.5+.5*He(u*4+f)),v=me(x*He(h)+d*.5,l*(.48+.48*zt(u*3.7))+.055,x*zt(h)-.042),z=i.clone().addScaledVector(v,.31);e.tube(m,z,.0038,.0024,6844732,4,!1);let M=.029+.012*(.5+.5*He(u*2.3+f));du(e,n,z,v,me(M*zt(h),.012*He(u),-M*He(h)),me(.002,-.105,-.029),u%3?4807993:4875079,u%3?9281112:9218677,h)}for(let u of p){let h=i.clone().add(me(d*.36+.055*zt(u),.141,-.06+.033*He(u))),x=h.clone().add(me(.073*He(u)+d,l+.053*zt(4*u),-.084+.063*zt(u)));e.tube(m,h,.004,.003,7963731,5,!1),e.tube(h,x,.003,.002,9543773,5,!1),q1(e,h,u,.017,.054,.083,5598023,10200425,.019);let v=f===3||f===5||f===7||f===15;S3(e,n,x,me(.72*He(u),.61+.44*He(3*u),-.87),.037+.011*zt(7*u),v?r:o,u,v?5:8)}}for(let[a,l,d,f]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let p=m=>me(a+d*m+.024*He(m*6+a*4),1.205+.035*He(Sr*Math.min(1,m*5))-l*m,-8.185-.095*Math.min(1,m*5)-.012*He(m*7+a*9)),i=p(0);e.tube(me(a-.01,c-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let m=1;m<=f;m++){let u=m/f,h=p(u),x=m*2.4+a*31,v=m%2?1:-1;e.tube(i,h,.0034-.0016*u,.0032-.0018*u,7039551,4,!1);let z=(.066-.026*u)*(1+.16*He(x)),M=v*(.62+.34*He(x*1.7))*(1-.45*(m===f)),w=me(zt(M),-He(M),.16*He(x*2.3)).normalize(),g=me(.25*v*zt(x),.34+.16*He(x*3),-1).normalize(),b=g.clone().cross(w).normalize();b.y>0&&b.negate();let y=h.clone().addScaledVector(w,v*(.026-.012*u)).add(me(0,.006,-.012-.006*He(x)));b3(e,n,y,w,b,g,z,u>.8?6586943:m%2?2902581:4088640,u>.8?11846760:m%2?6061385:9415004,x),i=h}}return lu(e,t)}var lc={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function hu(){let e=os({lod:!0}),t=5260085,n=8743241;function o(a,l,d,f,p,i,m,u=0){let h=[];for(let v of[-1,1])for(let z of[-1,1])for(let M of[-1,1]){let w=z*p*.5,g=M*i*.5;h.push(me(a+v*f*.5,l+w*zt(u)-g*He(u),d+g*zt(u)+w*He(u)))}function x(v,z,M,w,g){let b=e.point(h[v],m,g),y=e.point(h[z],m,g);e.face(b,y,e.point(h[M],m,g),e.point(h[w],m,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let l of[-1,1]){let d=a+l*.857,f=2.815+.011*He(6*d);for(let p=0;p<5;p++){let i=p*13+d,m=d+(p-2)*.099,u=f+.009*zt(i*4),h=1.277+.012*He(i*7);o(m,u+h*.5,-7.854,.097,h,.061,r[(p+(l===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*He(7*x+i),z=u+(x%2?1.276:0),M=(x%2?-1:1)*(.062+.057*He(3*x+i)),w=-7.8856,g=e.point(me(v-.008,z,w),11442037),b=e.point(me(v+.006,z,w),11836280);e.face(g,b,e.point(me(v+.003,z+M,w),9011560))}}for(let p of[.19,1.071]){let i=f+p;o(d,i,-7.901,.5,.079,.039,7633766),o(d,i+.038,-7.926,.5,.009,.009,10921346),o(d-l*.117,i,-7.926,.31,.028,.011,t),e.tube(me(d-l*.267,i-.038,-7.92),me(d-l*.267,i+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(d-l*m,i,-7.935,.01,.01,.005,10059869,0,4)}}let c=is.x;for(let a of[-1,1]){let l=c+.643*a;o(l,2.33,-7.837,.063,.394,.081,6902584),o(l,2.449,-8.046,.058,.062,.47,8020550,-is.pitch),o(l,2.321,-8.036,.064,.063,.428,n,.56)}for(let a=0;a<10;a++){let l=c+(a-4.5)*.165,d=.011*zt(a*1.35)-.016*He(a*Sr/9);o(l,is.y+d*.4,is.z,.163,.044,.598+.016*He(a*3),[8744275,9599835,9008734][a%3],-is.pitch)}o(c,2.373,-8.289,1.683,.079,.054,7757896),o(c,2.417,-8.302,1.695,.019,.058,10127725);for(let a of lc.x){o(a,.706,-7.806,.062,.3,.052,6046258),o(a,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,f=[];for(let p=0;p<=l;p++){let i=p/l*Sr/2,m=.232,u=.594+m*He(i),h=-7.826-.25*(1-zt(i)),x=me(0,.25*He(i),m*zt(i)).normalize(),v=.019+.007*v3(2*p/l-1);f.push([-1,1].map(z=>[-1,1].map(M=>me(a+M*d,u+z*v*x.y,h+z*v*x.z))))}for(let p=0;p<l;p++){let[i,m]=[f[p],f[p+1]],u=6440757,h=.62+.4*p/l,x=(v,z,M,w,g)=>e.face(e.point(v,u,g),e.point(z,u,g),e.point(M,u,g),e.point(w,u,g));x(i[0][0],i[0][1],m[0][0],m[0][1],1.25-h*.5),x(i[1][1],i[1][0],m[1][1],m[1][0],h),x(i[0][1],i[1][1],m[0][1],m[1][1],.88),x(i[1][0],i[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var ki=1e-4,Rn=48;function pu(e,t,n=[]){let o=new Int16Array(e*4);for(let a=0;a<e;a++)o[a*4+3]=1;let r=new Int8Array(e).fill(-1),c=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((d,f)=>{r[d]=l,c[d]=f})),t.forEach(({ids:a,at:l},d)=>{let f=a.map(l),p=0,i=0;for(let[y,s]of f)p=Math.max(p,y),i=Math.max(i,s);let m=new Float32Array(Rn).fill(-1),u=new Float32Array(Rn).fill(9),h=new Float32Array(Rn).fill(-9),x=(y,s)=>Math.min(Rn-1,Math.max(0,Math.floor(y/s*Rn))),v=(y,s)=>{let E=x(y,p),k=x(s,i);m[E]=Math.max(m[E],s),u[k]=Math.min(u[k],y),h[k]=Math.max(h[k],y)};for(let[y,s]of f)v(y,s);for(let y=0;y<n.length;y++){let s=n[y],E=n[y%3===2?y-2:y+1];if(s>E||r[s]!==d||r[E]!==d)continue;let[k,S]=f[c[s]],[T,R]=f[c[E]],D=Math.ceil(2*Rn*Math.max(Math.abs(T-k)/p,Math.abs(R-S)/i));for(let B=1;B<D;B++)v(k+(T-k)*B/D,S+(R-S)*B/D)}let z=y=>y.map((s,E)=>{let k=[y[E-1],s,y[E+1]].filter(S=>S!==void 0&&Math.abs(S-s)<.03);return k.reduce((S,T)=>S+T,0)/k.length}),M=z(m),w=z(u),g=z(h),b=(y,s,E)=>{let k=Math.min(Rn-1,Math.max(0,s/E*Rn-.5)),S=Math.floor(k),T=Math.min(Rn-1,S+1);return Math.abs(y[S]-y[T])>.05?y[x(s,E)]:y[S]+(y[T]-y[S])*(k-S)};f.forEach(([y,s],E)=>{let k=Math.max(0,Math.min(b(M,y,p)-s,y-b(w,s,i),b(g,s,i)-y)),S=a[E]*4;o[S]=y/ki,o[S+1]=s/ki,o[S+2]=k/ki,o[S+3]=d+2})}),o}var M3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${V1}
vec3 washed(vec4 q) {
  float near = 1. - smoothstep(9., 18., 1. / gl_FragCoord.w); if (q.w < 1.5) return linePosts(vec3(.325, .250, .130) * mix(1.25, 1., near), vec3(.325, .250, .130), q.xyz, near);

  float own = floor(q.w + .5); vec3 c = own < 2.5 ? vec3(.758, .515, .112) : own > 5.5 && own < 6.5 ? vec3(.655, .260, .222) : own > 7.5 ? vec3(.765, .667, .497) : vec3(.768, .720, .624); if (near <= 0.) return c;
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
  return mix(c, clamp(k, 0., 1.), near);
}
`;function vu(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${ki}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),o.fragmentShader=`varying highp vec4 vCloth;
`+M3+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Mr,cos:fa,PI:wu,min:Er,max:da,abs:ua,hypot:xu,asin:E3,floor:z3}=Math,fc=wu*2,uc=(e,t,n)=>{let o=Er(1,da(0,(n-e)/(t-e)));return o*o*(3-2*o)},Ut={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},k3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Ti=e=>{let t=Er(21.9999,da(0,(e+2.75)/.25)),n=z3(t),o=t-n,r=f=>k3[Er(22,da(0,f))],[c,a,l,d]=[r(n-1),r(n),r(n+1),r(n+2)];return a+.5*o*(l-c+o*(2*c-5*a+4*l-d+o*(3*(a-l)+d-c)))},dc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],An={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},T3=(e,t,n)=>{let o=e-Ut.mid[0],r=n-Ut.mid[1],c=o*Ut.along[0]+r*Ut.along[1];return[c,o*Ut.across[0]+r*Ut.across[1]-Ut.off,t-Ti(c)]},_i=(e,t,n)=>[Ut.mid[0]+e*Ut.along[0]+(t+Ut.off)*Ut.across[0],n+Ti(e),Ut.mid[1]+e*Ut.along[1]+(t+Ut.off)*Ut.across[1]];function bu(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),c=[];for(let a=0;a<o;a++){let[l,d,f]=T3(n.getX(a),n.getY(a),n.getZ(a));if(ua(l)>2.6||f<-.2||f>.075||ua(d)>.11)continue;let p=dc[0];for(let v of dc)ua(v[0]-l)<ua(p[0]-l)&&(p=v);let i=ua(l-p[0]),m=t(a),u=l>2.262||l<-2.475,h=(!m||u)&&xu(d,f)<(u?.024:.0175),x=!m&&i<.034&&f>.004;if(h||x){r[a]=1;let v=Er(1,.0028/da(1e-4,xu(d,f))),z=i<(u?.3:.17)?p[0]+Math.sign(l-p[0])*Er(i,.016):l;n.setXYZ(a,..._i(z,d*v,f*v))}else{let v=(1-uc(.013,.062,i))*(1-uc(-.08,-.165,f));if(v>0){let z=da(-An.nip,Er(An.nip,d*.16));n.setXYZ(a,..._i(l,d+(z-d)*v,f))}}!m&&i<(ua(l)>2.45?.07:.3)&&c.push(a)}return n.needsUpdate=!0,{strays:c,gone:r,thin:a=>{let l=a.array,d=[];for(let f=0;f<l.length;f+=3)r[l[f]]&&r[l[f+1]]&&r[l[f+2]]||d.push(l[f],l[f+1],l[f+2]);return new be(new l.constructor(d),1)}}}var gu=0,yu=1,_3=2,R3=3;function A3(){let e=Zr(),t=An.r,n=a=>{let l=a?14:6;dc.forEach(([p,i,m],u)=>{e.id=u;let h=1+.05*Mr(u*5.1),x=fa(i),v=Mr(i),z=fa(m),M=Mr(m);e.shift=([b,y,s])=>{let E=b*x-s*v,k=b*v+s*x;return _i(p+E,y*z-k*M,y*M+k*z+Ti(p)-Ti(p+E))};let w=An.head*h,g=a?[[w,1e-4],[w-6e-4,.004],[w-.0024,.0073],[w-.0054,.0094],[w-.0086,.0098],[w-.0118,.0088],[w-.0142,.007],[w-.0162,.0064],[w-.0184,.0067],[w-.022,.008],[.019,t],[.015,t],[An.crotch,t]]:[[w,1e-4],[w-.004,.0088],[w-.01,.0096],[w-.016,.0064],[An.crotch,t]];e.net(g.length-1,l,(b,y,s,E)=>{let[k,S]=g[E],T=b*fc;e.put([S*fa(T),S*Mr(T),k],b,k,gu)}),a&&e.net(3,l,(b,y,s,E)=>{let k=b*fc,S=t+[2e-4,.001,.001,2e-4][E];e.put([S*fa(k),S*Mr(k),[.0108,.011,.0182,.0184][E]],b,E/3,_3)});for(let b of[-1,1]){let y=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],s=(E,k)=>{let S=An.crotch+(An.foot*h-An.crotch)*E,T=t*(1-.1*E)*(E>.9?Math.sqrt(da(.1,1-((E-.9)/.108)**2)):1),R=.004+.003*uc(.55,1,E),D=E3(Er(.94,.003/T)),B=D+(wu-2*D)*k;return[T*fa(B),b*(R+T*Mr(B)-.003),S]};e.net(y.length-1,a?10:4,(E,k,S,T)=>e.put(s(y[T],E),.5+b*(.05+.4*E),s(y[T],E)[2],gu)),e.net(y.length-1,1,(E,k,S,T)=>e.put(s(y[T],E),E,s(y[T],E)[2],yu)),a&&e.net(1,10,(E,k)=>{let S=s(1,E),T=s(1,.5);e.put(k?[0,(S[1]+T[1])/2,S[2]-8e-4]:S,E,k,yu)})}}),e.shift=p=>p,e.id=20;let d=a?150:40,f=a?9:4;e.net(d,f,(p,i)=>{let m=Ut.end*(2*i-1),u=p*fc;e.put(_i(m,Ut.r*fa(u),Ut.r*Mr(u)),p,m,R3)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,c=r.index.array;return{geometry:r,near:new be(c.slice(0,o),1),far:new be(c.slice(o),1)}}var L3=`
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
`;function Su(e){let{geometry:t,near:n,far:o}=A3(),r=new Et({side:Ye,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let c=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,f)=>{c.call(r,d,f),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+L3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let l=new Le(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Ri=.5,rr=8;function H3(e,t,n){let[o,r,c]=t,a=Array.from({length:Math.ceil((n-r)/Ri)},()=>[]);for(let i=0;i<e.count;i++){let m=e.getY(i);if(m<=r||m>=n)continue;let u=e.getX(i),h=e.getZ(i);Math.hypot(u-o,h-c)<4&&a[Math.floor((m-r)/Ri)]?.push(u,h)}let l=[],d=o,f=c,p=1;return a.forEach((i,m)=>{for(let u=0;u<4;u++){let h=[];for(let z=0;z<i.length;z+=2)Math.hypot(i[z]-d,i[z+1]-f)<p*1.45+.08&&h.push(i[z],i[z+1]);if(h.length<16)return;let x=z=>{let M=h.filter((w,g)=>g%2===z).sort((w,g)=>w-g);return(M[Math.floor(M.length*.03)]+M[Math.floor(M.length*.97)])/2};d=x(0),f=x(1);let v=[];for(let z=0;z<h.length;z+=2)v.push(Math.hypot(h[z]-d,h[z+1]-f));p=v.sort((z,M)=>z-M)[v.length>>1]}l.push([d,r+(m+.5)*Ri,f,p])}),l}function Mu(e,t,n){let o=H3(e,t,n);if(o.length<4)return null;let[r,c]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([c[0],c[1]+Ri,c[2],c[3]*.8]);let a=[],l=[];return o.forEach(([d,f,p,i],m)=>{for(let u=0;u<rr;u++){let h=u/rr*Math.PI*2;if(a.push(d+i*Math.cos(h),f,p+i*Math.sin(h)),!m)continue;let x=(m-1)*rr+u,v=(m-1)*rr+(u+1)%rr;l.push(x,x+rr,v,v,x+rr,v+rr)}}),zu("Trunk shade",a,l)}function Eu({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:f,binding:p}of e){let{nx:i,ny:m}=f,u=n.length/3,h=new Set;for(let{id:x,keys:v,blend:z}of p)r.add(x),z>.3&&h.add(v[0]);n.push(...f.rest);for(let x=0;x<m-1;x++)for(let v=0;v<i-1;v++){let z=x*i+v;h.has(z)&&o.push(u+z,u+z+i,u+z+1,u+z+1,u+z+i,u+z+i+1)}}let c=t.length/3,a=[[],[]],l=1/0,d=-1/0;for(let f=0;f<c;f++)l=Math.min(l,t[f*3]),d=Math.max(d,t[f*3]);for(let f=0;f<c;f++){let p=t[f*3];!r.has(f)&&(p-l<.16||d-p<.16)&&a[p-l<.16?0:1].push(f)}for(let f of a){if(f.length<8)continue;let p=M=>{let w=f.map(g=>t[g*3+M]).sort((g,b)=>g-b);return[w[Math.floor(w.length*.05)],w[Math.floor(w.length*.95)],w[0],w[w.length-1]]},[i,m]=p(0),[,,u,h]=p(1),[x,v]=p(2),z=n.length/3;for(let M of[u,h])n.push(i,M,x,m,M,x,m,M,v,i,M,v);for(let M=0;M<4;M++){let w=(M+1)%4;o.push(z+M,z+M+4,z+w,z+w,z+M+4,z+w+4)}o.push(z+4,z+7,z+5,z+5,z+7,z+6)}return zu("Laundry shade",n,o)}function zu(e,t,n){let o=new Ze;o.setAttribute("position",new $e(t,3)),o.setIndex(n);let r=new Le(o,new Et({colorWrite:!1,depthWrite:!1,side:Ye}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function ku(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Tu=`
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
`;var _u=`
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
`;var cs={tile:{value:null},on:{value:0}},D3=`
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
`,B3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function Ru(e,t){let n=Jr(e,D3,t,"bark-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=Jr(e,B3,t,"bark",o.texture);await e.compileAsync(r.scene,r.camera),cs.tile.value=r.paint(!0,t<1024?1:8).texture,o.dispose(),cs.on.value=1}var Au=`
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
`;var ls={tile:{value:null},on:{value:0}},C3=`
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
`,P3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Lu(e,t){let n=Jr(e,C3,t,"coat-height");await e.compileAsync(n.scene,n.camera);let o=n.paint(!1),r=Jr(e,P3,t,"trowel",o.texture);await e.compileAsync(r.scene,r.camera),ls.tile.value=r.paint().texture,o.dispose(),ls.on.value=1}function Hu(e,t,n=0){let o=new Int32Array(t*t),r=o.length,c=0,a=0,l=0;for(;l<r;){for(;a<24;)c|=(e[n++]|0)<<24-a,a+=8;let d=c>>>28,f=l+16<r?l+16:r;for(c<<=4,a-=4;l<f;l++){let p=0,i;for(;a<24;)c|=(e[n++]|0)<<24-a,a+=8;for(;(i=Math.clz32(~c))>=a;)for(p+=a,c=a=0;a<24;)c|=(e[n++]|0)<<24-a,a+=8;for(p+=i,c=c<<i<<1,a-=i+1;a<24;)c|=(e[n++]|0)<<24-a,a+=8;let m=d?p<<d|c>>>32-d:p;c<<=d,a-=d;let u=l%t;o[l]=(m&1?-(m+1>>1):m>>1)+(l<t?u?o[l-1]:0:u?o[l-1]+o[l-t]-o[l-t-1]:o[l-t])}}return o}function Du(e){let t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),o=new Uint8Array(e,4+t),r=Hu(o,n.island.N),c=Hu(o,n.ground.N,n.island.bytes),a=({N:l,x0:d,z0:f,cw:p,ch:i},m)=>{let u=new Float32Array(r.length);for(let h=0;h<u.length;h++)u[h]=(r[h]+(m?m[h]:0))/n.scale;return{N:l,x0:d,z0:f,cw:p,ch:i,h:u}};return{island:a(n.island),ground:a(n.ground,c),profile:n.profile}}function Bu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!W3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function W3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var Cu=`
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
`;var Ln=.02,ma=9.8,Pu=new Q(.84,.24,.485).normalize(),F3=`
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
  }`,N3=`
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
  }`,Wu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,O3=`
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
  }`,I3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Wu}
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
  }`,q3=`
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
  }`,G3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,V3=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,U3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,$3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Wu}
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
  }`;function Fu({scene:e,camera:t,rand:n=Math.random}){let o=(U,W)=>U+(W-U)*n(),r=0,c=[0,1,2].map(()=>{let U={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Pu},uSea:{value:Ln},uWet:{value:1}},W=new Le(new Ze,new _t({uniforms:U,vertexShader:F3,fragmentShader:N3,side:Ye,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:U,leap:null}}),a=c[0].mesh,l=!1;function d(U){for(let W of c)W.mesh.geometry=U;l=!0}let f=new C1(1,1,1,48,8,!0),p=Array.from({length:6},()=>{let U={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Pu},uC:{value:new Q}},W=new Le(f,new _t({uniforms:U,vertexShader:O3,fragmentShader:I3,transparent:!0,depthWrite:!1,side:Ye,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:U,t0:-1e9,life:1}}),i=new di(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let U={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Q}},W=new Le(i,new _t({uniforms:U,vertexShader:U3,fragmentShader:$3,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,W.renderOrder=-1,e.add(W),{mesh:W,u:U,t0:-1e9,life:1,r:.5}}),u=new Zn(1,1),h={value:1},x=Array.from({length:8},()=>{let U={uAge:{value:0},uOpacity:{value:.2},uDay:h},W=new Le(u,new _t({uniforms:U,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:V3,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:U,t0:-1e9,life:1.3,p:new Q,size:.4}}),v=160,z=new Ze,M=new Float32Array(v*12),w=[];for(let U=0;U<v;U++){M.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],U*12);let W=U*4;w.push(W,W+1,W+2,W,W+2,W+3)}z.setAttribute("position",new be(M,3)),z.setIndex(w),z.userData.dynamic=!0;let g=new be(new Float32Array(v*12),3),b=new be(new Float32Array(v*12),3),y=new be(new Float32Array(v*4).fill(-1e9),1),s=new be(new Float32Array(v*4),1);z.setAttribute("aP0",g),z.setAttribute("aV0",b),z.setAttribute("aT0",y),z.setAttribute("aSize",s);let E={uT:{value:0},uPx:{value:.001},uSea:{value:Ln}},k=new Le(z,new _t({uniforms:E,vertexShader:q3,fragmentShader:G3,transparent:!0,depthWrite:!1,side:Ye,fog:!1}));k.frustumCulled=!1,k.visible=!1,e.add(k);let S=0,T=-1;function R(U,W,$,oe=r){let se=S;S=(S+1)%v;for(let ie=se*4;ie<se*4+4;ie++)g.setXYZ(ie,U.x,U.y,U.z),b.setXYZ(ie,W.x,W.y,W.z),y.setX(ie,oe),s.setX(ie,$);g.needsUpdate=b.needsUpdate=y.needsUpdate=s.needsUpdate=!0,T=Math.max(T,oe+1.7)}let D=null,B=0,L=[-1e9,-1e9,-1e9,-1e9];function A(U){D=U}let _=U=>U.reduce((W,$)=>r-$.t0>$.life?$:r-W.t0>r-$.t0?W:$,U[0]),H=new Q,C=new Q;function P(U,W,$,oe,se=0){let ie=$?1+.6*se:.45,ve=$?.8:.4,de=_(p);de.t0=r,de.life=ve,de.mesh.position.set(U,Ln-.01,W),de.mesh.visible=!0,de.u.uR0.value=$?.08:.04,de.u.uR1.value=$?.15*ie:.08,de.u.uH.value=$?o(.4,.52)*ie:o(.22,.3),de.u.uSeed.value=n(),de.u.uC.value.set(U,Ln,W);let we=_(m);we.t0=r,we.life=$?3.2:2,we.r=$?.55*ie:.3,we.mesh.position.set(U,Ln+.004,W),we.mesh.visible=!0,we.u.uSeed.value=n(),we.u.uC.value.set(U,Ln,W);let ke=Math.round($?o(22,34)*Math.min(ie,1.4):o(8,12)),_e=de.u.uR1.value;for(let Ce=0;Ce<ke;Ce++){let ze=o(0,Math.PI*2),Ie=o(55,80)*Math.PI/180,Ae=$?o(1.5,3):o(1.1,2.2);H.set(U+Math.cos(ze)*_e*.8,Ln+o(.02,.12),W+Math.sin(ze)*_e*.8),C.set(Math.cos(ze)*Math.cos(Ie)*Ae+oe.x*.15,Math.sin(Ie)*Ae,Math.sin(ze)*Math.cos(Ie)*Ae+oe.z*.15),R(H,C,o(.015,.03),r+($?.06:0)+o(0,.05))}if($)for(let Ce=0;Ce<3;Ce++){let ze=_(x);ze.t0=r+.05*Ce,ze.life=o(1,1.5),ze.size=o(.35,.6)*ie,ze.p.set(U+o(-.15,.15),Ln+o(.1,.25),W+o(-.15,.15)),ze.u.uOpacity.value=o(.05,.1)}if(D){let Ce=B;B=(B+1)%4,D[Ce].set(U,W,0,$?1:.6),L[Ce]=r}}let q=new xo,Z=new xo,X=new Pe,ne=new Q(0,1,0),te=new Q(0,0,1),V=new Q,re=new Q,Y=new Q;function ee(U,W,$=o(0,Math.PI*2)){let oe=l&&c.find(Gt=>!Gt.leap);if(!oe)return!1;let se=o(.5,.66),ie=o(.4,.75),ve=.55*se,de=ie+ve,we=Math.sqrt(2*de/ma),ke=2*we,_e=ma*we,Ce=o(1.7,2.6),ze=Ce/ke,Ie=(_e-Math.sqrt(_e*_e-2*ma*ve))/ma,Ae=n()<.55?o(.6,1):o(0,.3);return oe.leap={t0:r,L:se,dur:ke,vy:_e,vh:ze,dir:new Q(Math.cos($),0,Math.sin($)),x0:U,z0:W,depth:ve,tOut:Ie,tIn:ke-Ie,roll:(n()<.5?-1:1)*(.15+.75*Ae),slap:Ae,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},oe.mesh.scale.setScalar(se),oe.mesh.visible=!0,!0}let F=[];function J(U){if(!l)return!1;let W=r,$=o(0,Math.PI*2),oe=null;for(let se of U){let ie=se===oe;oe=se,ie||($=o(0,Math.PI*2)),F.push({at:W,x:se.x+(ie?o(-1.6,1.6):0),z:se.z+(ie?o(-1.6,1.6):0),a:$+o(-.5,.5)}),W+=ie?o(.25,1.1):o(.4,2.2)}return!0}function O(U,W,$){return $.set(U.x0+U.dir.x*U.vh*W,Ln-U.depth+U.vy*W-.5*ma*W*W,U.z0+U.dir.z*U.vh*W)}function j(U,W){let $=U.leap,oe=r-$.t0,se=U.u;if(oe>$.dur+.25){U.leap=null,U.mesh.visible=!1;return}O($,oe,U.mesh.position);let ie=Math.max(0,oe-.05);re.set($.dir.x*$.vh,$.vy-ma*ie,$.dir.z*$.vh),X.lookAt(re,V,ne),q.setFromRotationMatrix(X);let ve=Math.min(1,Math.max(0,(oe-$.tOut)/Math.max($.tIn-$.tOut,.01)));q.multiply(Z.setFromAxisAngle(te,$.roll*(ve*ve*(3-2*ve)))),U.mesh.quaternion.copy(q);let de=oe-$.tOut,we=oe<$.tOut?1:Math.exp(-Math.max(0,de)/.12);$.phase+=W*(oe<$.tOut?8:5)*6.2832,se.uPhase.value=$.phase,se.uAmp.value=.1*we+.012,se.uFlex.value=$.kick*.5*(.15*N(.55,.95,ve)-.1*Math.exp(-Math.max(0,de)/.1)*(oe>$.tOut?1:0)),de>0&&de<.22&&n()<Math.min(1,W*50)&&(U.mesh.localToWorld(Y.set(0,0,-.42)),R(Y,re.clone().multiplyScalar(.5).add(C.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),$.crossed===0&&oe>=$.tOut&&($.crossed=1,O($,$.tOut,H),P(H.x,H.z,!1,re)),$.crossed===1&&oe>=$.tIn&&($.crossed=2,O($,$.tIn,H),P(H.x,H.z,!0,re,$.slap))}function N(U,W,$){let oe=Math.min(1,Math.max(0,($-U)/(W-U)));return oe*oe*(3-2*oe)}function K(U){r+=U;for(let W=F.length-1;W>=0;W--)if(r>=F[W].at){let $=F.splice(W,1)[0];ee($.x,$.z,$.a)}for(let W of c)W.leap&&j(W,U);for(let W of p){let $=(r-W.t0)/W.life;W.mesh.visible=$>=0&&$<=1,W.mesh.visible&&(W.u.uAge.value=$)}for(let W of m){let $=(r-W.t0)/W.life;W.mesh.visible=$>=0&&$<=1,W.mesh.visible&&(W.u.uAge.value=$,W.mesh.scale.setScalar(2*W.r*(.45+.55*(1-Math.pow(1-Math.min(1,$*3),2)))))}for(let W of x){let $=(r-W.t0)/W.life;W.mesh.visible=$>=0&&$<=1,W.mesh.visible&&(W.u.uAge.value=$,W.mesh.position.copy(W.p).y+=.12*$*W.life,W.mesh.quaternion.copy(t.quaternion),W.mesh.scale.setScalar(W.size*(.7+.6*$)))}if(k.visible=r<T,E.uT.value=r,k.visible&&(E.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),D)for(let W=0;W<4;W++){let $=r-L[W];$>4.5?D[W].w=0:D[W].z=$}}return{fish:a,fishes:c.map(U=>U.mesh),setBody:d,setRipples:A,setDay(U){h.value=U},start:ee,school:J,update:K,splash:P,parts:{crowns:p,foams:m,mists:x,drops:k},get active(){return F.length>0||c.some(U=>U.leap)},get ready(){return l}}}var{sin:ha,cos:fs,PI:pa,min:zr,max:kr,hypot:j3,abs:Iu}=Math,mc=2*pa,K3=(e,t,n)=>e+(t-e)*n;var go=6,va=7,Nu=[.9,1.02,1.08,1.04,.92,.66],X3=.088,Ou={full:[0,3,1,4,0,2,5,go,go,go,go,go,va,va],light:[0,3,1,4,2,go,go,go,va,va]},Y3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Z3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Q3=(e,t)=>{let n=e.length-1,o=zr(n-1e-6,kr(0,t*n)),r=Math.floor(o),c=o-r,a=l=>e[kr(0,zr(n,l))];return[0,1].map(l=>{let d=a(r-1)[l],f=a(r)[l],p=a(r+1)[l],i=a(r+2)[l];return .5*(2*f+(p-d)*c+(2*d-5*f+4*p-i)*c*c+(3*f-d-3*p+i)*c*c*c)})};function J3(e,t,n){let o=Q3(t?Z3:Y3,n),r=(l,d)=>kr(0,1-Iu(n-l)/d),c=kr(0,zr(1,(o[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=c*(t?.022*fs(n*mc*11)+(e===2?0:.1*r(.5,.06)):.016*fs(n*mc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[o[0]*a,o[1]*a]}function ev(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(a,l,d,f,p)=>(a.pos.push(...l),a.nor.push(...d),a.part.push(...f),a.ink.push(...p),a.pos.length/3-1);e.forEach((a,l)=>{let d=l*7%10/10,f=(i,m)=>i.forEach(([u,h,x,v,z],M)=>{let w=i[kr(0,M-1)],g=i[zr(i.length-1,M+1)],b=-(g[1]-w[1])/(Iu(g[0]-w[0])+1e-6);for(let y=0;y<m;y++){let s=y/m*mc,E=j3(1,b),k=o(t,[h*fs(s),v+x*ha(s),u],[fs(s)/E,ha(s)/E,b/E],[l,0,d,a],z);if(M){let S=k-m,T=k-y+(y+1)%m;t.index.push(S,T-m,k,T-m,T,k)}}}),p=(i,m,u)=>i.forEach((h,x)=>{let v=o(t,[h[0]-m,h[1],h[2]],[0,1,0],[l,0,d,a],u);o(t,[h[0]+m,h[1]+m,h[2]],[0,1,0],[l,0,d,a],u),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let i=X3*Nu[a],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],u=m.map(x=>x*.42),h=Nu[a];f([[-.03,3e-4,3e-4,0,u],[-.0285,.0026,.0024,0,u],[-.024,.0033,.003,0,u],[-.0205,.0024,.0024,0,u],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,u],[.014,.0036,.0034,-4e-4,u],[.026,.0026,.0025,-.0012,u],[.035,4e-4,4e-4,-.002,u]].map(([x,v,z,M,w])=>[x*h,v*h,z*h,M*h,w]),8);for(let x of[-1,1]){p([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(z=>z*h)),42e-5*h,[.1,.075,.055]),p([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(z=>z*h)),.0011*h,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])p([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(z=>z.map(M=>M*h)),4e-4*h,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let M=[.34,.72,1],w=v?5e-4:-.0085,g=o(t,[x*.0028*h,.0016,w*h],[0,1,0],[l,x*(1+v),0,a],[0,0,0]),b=M.map(y=>Array.from({length:27},(s,E)=>{let[k,S]=J3(a,v,E/26).map(R=>R*y),T=.055*ha(zr(1,k)*pa)+(v?0:.01);return o(t,[x*(.0028*h+k*i),.0016+T*i,w*h-S*i],[-x*.16*fs(zr(1,k)*pa),1,0],[l,x*(1+v),y,a],[k,S,E/26])}));for(let y=0;y<26;y++){t.index.push(g,b[0][y],b[0][y+1]);for(let s of[0,1])t.index.push(b[s][y],b[s+1][y],b[s][y+1],b[s][y+1],b[s+1][y],b[s+1][y+1])}}}else if(a===go){let i=[.016,.014,.013],m=[.62,.37,.03],u=[.72,.68,.58];f([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,u],[.0168,.0052,.005,-.0024,u],[.019,4e-4,4e-4,-.0032,u]],10);for(let h of[-1,1]){p([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,v)=>p([[h*.0045,-.004,x],[h*.0085,-.0075,x+.001+.002*v],[h*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:i));for(let x of[0,1])r(l,h,x,x?.0125:.0185,x?.0052:.0068,[h*.0052,.0062,x?-.001:-.004],a,.28)}}else{let i=[.1,.3,.06],m=[.02,.2,.52],u=[.012,.022,.03],h=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,u],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,u]];for(let v=0;v<=18;v++){let z=v/18;x.push([z*.078,K3(.0032,.0021,z**.6)*(1+.22*kr(0,z-.8)*5),.0024,-.0016*ha(z*pa*.9)-.004*z*z,v%2?m:v%4?[.016,.11,.3]:u])}x.push([.08,3e-4,3e-4,-.004,u]),f(x,8);for(let v of[-1,1]){p([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,u);for(let z of[0,1])r(l,v,z,.064,z?.0185:.015,[v*.003,.0062,z?-.005:-.015],a,z?-.1:.1)}}});function r(a,l,d,f,p,i,m,u){let h=m===go?7:12,x=-1;for(let v=0;v<=h;v++){let z=v/h,M=p*(m===go?ha(pa*(.08+.88*z))**.7:zr(1,.22+3.2*z)**.7*(1-kr(0,(z-.72)/.28)**2.2)**.5*(d?1-.25*z:.78+.22*z)),w=-u*f*z,g=[.38,-.62].map(b=>o(n,[i[0]+l*z*f,i[1]+.04*f*ha(z*pa),i[2]+w-b*M],[0,1,0],[a,l*(1+d),z,m],[z*f,b*M,b>0?0:1]));x>=0&&n.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let c=a=>{let l=new Ze;for(let[d,f,p]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(d,new $e(p,f));return l.setIndex(a.index),l.boundingSphere=new Mo(new Q,1e4),l};return{solid:c(t),clear:c(n)}}var tv=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,qu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,ov=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,nv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${qu}
${ov}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),rv=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${qu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Gu({scene:e,phone:t=!1}){let n=t?Ou.light:Ou.full,o=n.length,r=Array.from({length:o},()=>new Tt),c=Array.from({length:o},()=>new Tt),a={value:0},l={value:1},{solid:d,clear:f}=ev(n),p={flyAt:{value:r},flyHow:{value:c},flyClock:a,flyAll:l},i=(v,z,M)=>{let w=new Le(v,new _t({uniforms:p,vertexShader:tv(o),fragmentShader:z,side:Ye,fog:!1,...M}));return w.frustumCulled=!1,w.visible=!1,w.matrixAutoUpdate=!1,e.add(w),w},m=i(d,nv,{}),u=i(f,rv,{transparent:!0,depthWrite:!1});m.name="insects",u.name="insect_wings",u.renderOrder=3;let h=v=>n.flatMap((z,M)=>(v==="butterfly"?z<6:z===v)?[M]:[]);function x(v,z,M,w,g,b,y,s,E=1){r[v].set(z,M,w,g),c[v].set(b,y,s,E)}return{mesh:m,wings:u,roll:n,of:h,pose:x,at:r,how:c,clock:a,all:l,held:!1,away:v=>{c[v].w=0},show(){m.visible=c.some(v=>v.w>0),u.visible=n.some((v,z)=>v>=go&&c[z].w>0)}}}var{sin:zo,cos:ar,PI:pc,min:av,max:sv,abs:vc,hypot:Vu,sqrt:$u}=Math,xa=2*pc,iv=(e,t,n)=>e+(t-e)*n,Ai=[36,52],mn=.02,xc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],cv=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],lv=(e,t)=>{let n=e-xt.centre[0],o=t-xt.centre[1];return vc(n*xt.axis[0]+o*xt.axis[1])<5.5&&vc(o*xt.axis[0]-n*xt.axis[1])<2.4},Uu=[-.72,-.17];function ju(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of xc){let c=[];for(let a=0;a<9e3&&c.length<r.pads;a++){let l=n()*xa,d=r.r*$u(n()),f=r.at[0]+ar(l)*d*1.25,p=r.at[1]+zo(l)*d,i=n()*xa,m=n(),u=e(f,p);if(u==null||u<Uu[0]||u>Uu[1]||cv.some(([x,v,z])=>Vu(f-x,p-v)<z)||lv(f,p))continue;let h=.085+.085*m**1.3;c.some(x=>Vu(x[0]-f,x[2]-p)<.98*(x[3]+h))||c.push([f,u,p,h,i,m])}o.push(...c)}return{pads:o}}function Ku(e,{level:t,time:n},o=!1){let r=ju(e).pads,c=[],a=[],l=[],d=[],f=o?16:22,p=(x,v,z)=>(c.push(...x),a.push(v[0],v[1]),l.push(...z),c.length/3-1);for(let[x,,v,z,M,w]of r){let g=w>.82?.02:.004,b=[0,.5,.86,1],y=c.length/3;b.forEach((s,E)=>{for(let k=0;k<=f;k++){let S=M+.2+(xa-.4)*k/f,T=1+.03*zo(S*5+w*30)+.02*zo(S*9),R=z*s*(E?T:0),D=E?1:0;p([x+ar(S)*R*D,mn+.007+g*s**4*(1+.5*zo(S*3+w*9))+.0025*s*s*zo(S*4+w*20),v+zo(S)*R*D],[x,v],[w*.9,(S-M)/xa,s])}});for(let s=0;s<b.length-1;s++)for(let E=0;E<f;E++){let k=y+s*(f+1)+E;s&&d.push(k,k+1,k+f+1),d.push(k+1,k+f+2,k+f+1)}}let i=r.filter((x,v)=>v%4===1&&x[5]<.8);i.forEach(([x,,v,z,M,w],g)=>{let b=M+3,y=x+ar(b)*z*1.05,s=v+zo(b)*z*1.05,E=.07+.02*(w*7.3%1),k=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([T,R,D,B,L],A)=>{for(let _=0;_<T;_++){let H=M+(_+A*.37)/T*xa,C=E*R,P=iv(1.35,D,k),q=ar(H),Z=zo(H),X=c.length/3;for(let ne=0;ne<=3;ne++)for(let te=-1;te<=1;te++){let V=ne/3,re=B/.024*.3*E*zo(pc*av(1,.12+V*.8))**.8*(ne===3?.1:1)*te,Y=C*zo(P)*V+C*.22*V*V-C*.16*(1-vc(te))*zo(pc*V);p([y+q*(C*ar(P)*V+.006)-Z*re,mn+.012+.004*A+Y,s+Z*(C*ar(P)*V+.006)+q*re],[x,v],[L+w*.9,te,V])}for(let ne=0;ne<3;ne++)for(let te=0;te<2;te++){let V=X+ne*3+te;d.push(V,V+1,V+3,V+1,V+4,V+3)}}}),k===1)for(let T=0;T<14;T++){let R=T*2.4,D=.004+.016*$u(T/14),B=ar(R),L=zo(R),A=mn+.03+.014*(1-T/20),_=c.length/3;p([y+B*D*.5-L*.002,mn+.018,s+L*D*.5+B*.002],[x,v],[3,0,0]),p([y+B*D*.5+L*.002,mn+.018,s+L*D*.5-B*.002],[x,v],[3,0,0]),p([y+B*D*1.3,A,s+L*D*1.3],[x,v],[3,0,1]),d.push(_,_+1,_+2)}});let m=new Ze;m.setAttribute("position",new $e(c,3)),m.setAttribute("floats",new $e(a,2)),m.setAttribute("made",new $e(l,3)),m.setIndex(d),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let u=new Et({side:Ye});u.name="water_lilies",u.customProgramCacheKey=()=>"water-lilies",u.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${mn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(mn-.05).toFixed(3)}, floats.y), smoothstep(${Ai[0].toFixed(1)}, ${Ai[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",fv)};let h=new Le(m,u);return h.name="water_lilies",h.userData.pads=r.length,h.userData.flowers=i.length,m.computeBoundingSphere(),h}var hc={toward:[-.866,-.5],run:1.02};function Xu(e,{level:t},n=!1){let o=n?9:14,r=[],c=[],a=[];for(let[p,,i,m,u]of ju(e).pads){let h=sv(.03,mn-e(p,i)),x=h*hc.run;for(let[v,z,M,w,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[hc.toward[0]*x,hc.toward[1]*x,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let y=r.length/3,s=p+v,E=i+z,k=(S,T,R)=>{r.push(s+ar(T)*m*S,mn+.0035,E+zo(T)*m*S),c.push(g,R)};k(0,0,b);for(let[S,T]of[[M*.82,b],[M*w,0]])for(let R=0;R<o;R++)k(S,u+R/o*xa,T);for(let S=0;S<o;S++){let T=y+1+S,R=y+1+(S+1)%o;a.push(y,R,T,T,R,T+o,R,R+o,T+o)}}}let l=new Ze;l.setAttribute("position",new $e(r,3)),l.setAttribute("shade",new $e(c,2)),l.setIndex(a),l.computeBoundingSphere();let d=new _t({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ye,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${mn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ai[0]*.7).toFixed(1)}, ${Ai[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),f=new Le(l,d);return f.name="lily_shade",f.renderOrder=2,f}var fv=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var us=.02,gc=new Q(14,0,0),ga={c:new Q(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Yu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ya=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function uv(e,t={},{side:n=Ye,blending:o=m1}={}){return new _t({uniforms:{uColor:{value:new Oe},uColor2:{value:new Oe},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Zu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:c=null,seed:a=Math.random()*1e9|0}){let l=Yu(a),d=(G,I)=>G+(I-G)*l(),f=0,p=new Q,i=new Q;function m(G,I,ae=.7){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let ce=Math.atan2(p.x,p.z)+(l()-.5)*ae,le=d(G,I);return new Q(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let u=Gu({scene:e,phone:r}),h=u.of("butterfly").map(G=>({id:G,ph:l()*10,pos:new Q,vel:new Q,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},z=()=>!1;function M(G,I,ae){for(let ce=0;ce<30;ce++){let le=G?new Q(G.x+d(-ae,ae),0,G.z+d(-ae,ae)):new Q(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(G&&Math.hypot(le.x-G.x,le.z-G.z)<I)&&n(le.x,le.z)>.25&&!z(le.x,le.z))return le}return null}let w=!1,g=!1,b=d(15,35);function y(G){let I=h[0],ae=G?new Q(G.x,0,G.z):M(m(5,8,.3),0,1.5);return ae?(I.pos.set(ae.x,n(ae.x,ae.z)+I.h,ae.z),I.goal=M(ae,1,3),g=!0,!0):!1}let s=(G,I)=>(G[0]-I[0])**2+(G[1]-I[1])**2+(G[2]-I[2])**2;function E(G,I){let ae=x.filter(ce=>ce[3]>1&&!h.some(le=>le!==G&&le.perch&&s(le.perch,ce)<.06));return ae.length?(G.perch=I||ae[Math.floor(l()*ae.length)],G.sat=0,G.stay=d(9,26),!0):!1}function k(G,I,ae,ce){let le=G.perch,he=i.set(le[0]-G.pos.x,0,le[2]-G.pos.z),xe=he.length(),Ke=le[1]+.012;if(G.sat){G.sat+=I,G.pos.lerp(i.set(le[0],Ke,le[2]),Math.min(1,I*5));let Ne=.16+1.3*ya(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));G.open+=(Ne-G.open)*Math.min(1,I*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=M(G.pos,2,6)||M()||G.goal,G.vel.set(0,0,.6))}else{let Ne=Math.min(1.1,.25+xe*.9),wt=Math.atan2(he.z,he.x)+Math.min(1,xe)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));G.vel.lerp(i.set(Math.cos(wt)*Ne,0,Math.sin(wt)*Ne),Math.min(1,I*4)),xe<.25?(G.pos.x+=(le[0]-G.pos.x)*Math.min(1,I*3.5),G.pos.z+=(le[2]-G.pos.z)*Math.min(1,I*3.5)):G.pos.addScaledVector(G.vel,I);let mt=Ke+Math.min(.7,xe*.6)+.06*Math.sin(ae*3.1)*Math.min(1,xe);G.pos.y+=(mt-G.pos.y)*Math.min(1,I*3),G.vel.lengthSq()>1e-4&&xe>.12&&(G.yaw=Math.atan2(-G.vel.x,-G.vel.z)),G.open=.22+1.02*(.5+.5*Math.sin(ae*24)),xe<.02&&Math.abs(Ke-G.pos.y)<.02&&(G.sat=.001)}u.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.03*Math.sin(ae*1.3),G.sat?.22:.1,G.open,ce)}let S=u.of(go).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function T(G){let I=G.to||x[Math.floor(l()*x.length)],ae=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(l()*x.length)],he=s(le,I);he>.004&&!S.some(xe=>xe.to===le)&&(!ae||he<s(ae,I)&&l()<.85)&&(ae=le)}G.from=I,G.to=ae||I,G.t0=f,G.fly=.7+Math.sqrt(s(G.from,G.to))/.85,G.hold=d(1.2,5)}function R(){if(!x.length||o&&!D){S.forEach(G=>u.away(G.id));return}for(let G of S){(!G.to||f-G.t0>G.fly+G.hold)&&T(G);let I=Math.min(1,(f-G.t0)/G.fly),ae=ya(0,1,I),ce=Math.sin(I*Math.PI),le=f*1.7+G.ph,he=[0,1,2].map(Ne=>G.to[Ne]-G.from[Ne]),xe=I>=1,Ke=xe?.9*Math.sin(le*.8):0;if(I<.85&&he[0]*he[0]+he[2]*he[2]>1e-4){let Ne=Math.atan2(-he[0],-he[2]);G.yaw+=Math.atan2(Math.sin(Ne-G.yaw),Math.cos(Ne-G.yaw))*.12}u.pose(G.id,G.from[0]+he[0]*ae+.05*ce*Math.sin(le*3.1),G.from[1]+he[1]*ae+.012+ce*(.07+.05*Math.sin(le*2.3)),G.from[2]+he[2]*ae+.05*ce*Math.cos(le*2.7),G.yaw+Ke,.1*ce*Math.sin(le*3.1),xe?.35+.08*Math.sin(le*4):-.12,xe?0:1)}}let D=!1;function B(G){if(w||(w=!0,h.forEach(I=>{let ae=M();ae&&(I.pos.set(ae.x,n(ae.x,ae.z)+.85,ae.z),I.goal=M(ae,2,8))})),o&&!g){h.forEach(I=>u.away(I.id));return}if(!o&&f>=b){let I=h[Math.floor(l()*h.length)],ae=M(m(4,9,.5),0,1.5);ae&&(I.goal=ae),b=f+d(30,70)}h.forEach((I,ae)=>{if(!I.goal)return;let ce=f+I.ph,le=!o||I===h[0]||I.stay>1e5?1:0;if(I.perch){k(I,G,ce,le);return}let he=i.set(I.goal.x-I.pos.x,0,I.goal.z-I.pos.z),xe=he.length();if(xe<.6&&(I.rest+=G,I.rest>d(.5,3))){if(x.length&&l()<.3&&E(I))return;I.goal=l()<.75?M(I.pos,2,7)||I.goal:M()||I.goal,I.rest=0}let Ke=Math.atan2(he.z,he.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+ae),Ne=(xe<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(I.vel.lerp(new Q(Math.cos(Ke)*Ne,0,Math.sin(Ke)*Ne),Math.min(1,G*3)),z(I.pos.x,I.pos.z)){let Vt=M();Vt&&(I.pos.set(Vt.x,n(Vt.x,Vt.z)+I.h,Vt.z),I.goal=M(Vt,2,8)||Vt)}else z(I.pos.x+I.vel.x*G,I.pos.z+I.vel.z*G)?(I.vel.multiplyScalar(-.6),I.goal=M(I.pos,2,7)||M()||I.goal):I.pos.addScaledVector(I.vel,G);z(I.goal.x,I.goal.z)&&(I.goal=M(I.pos,2,7)||M()||I.goal);let wt=Math.sin(ce*24)*(Math.sin(ce*.7+ae)>-.55?1:.12),mt=n(I.pos.x,I.pos.z);!(mt>.1)&&I.goal&&(I.goal=M(I.pos,0,4)||M()),I.pos.y+=(Math.max(mt,.02)+I.h+.3*Math.sin(ce*.8+ae)+.08*wt-I.pos.y)*Math.min(1,G*4),I.vel.lengthSq()>1e-6&&(I.yaw=Math.atan2(-I.vel.x,-I.vel.z)),I.open=.22+1.02*(.5+.5*wt),u.pose(I.id,I.pos.x,I.pos.y,I.pos.z,I.yaw,.15*Math.sin(ce*1.7),.12,I.open,le)})}let L=u.of(va).map(G=>({id:G,pos:new Q,yaw:0,from:new Q,to:new Q,t0:0,hold:0})),A=null,_=d(8,18);function H(){t.getWorldDirection(p);let G=xc.filter(({at:[I,ae]})=>{let ce=I-t.position.x,le=ae-t.position.z,he=Math.hypot(ce,le);return he>2&&he<24&&(ce*p.x+le*p.z)/he>.3});if(G.length){let{at:[I,ae]}=G[Math.floor(l()*G.length)];return new Q(I,us,ae)}for(let I=0;I<24;I++){let ae=m(3,16,1.1),ce=n(ae.x,ae.z);if(ce>-.25&&ce<.18)return ae.y=Math.max(ce,us),ae}return null}function C(G){let I=G||H();if(!I)return!1;let ae=l()<.6?1:2;return A={t0:f,dur:d(26,48),c:I,n:ae},L.forEach((ce,le)=>{ce.from.set(I.x+d(-1,1),I.y+d(.9,1.4),I.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=f,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=ae&&u.away(ce.id)}),!0}function P(){if(!A){!o&&f>=_&&!C()&&(_=f+10);return}let G=f-A.t0;if(G>A.dur){A=null,L.forEach(I=>u.away(I.id)),_=f+d(14,40);return}L.forEach((I,ae)=>{if(ae>=A.n)return;let ce=(f-I.t0)/.45;if(ce>=1&&f-I.t0>.45+I.hold){I.from.copy(I.pos);let Ke=A.c;I.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),I.to.y=Math.max(n(I.to.x,I.to.z),us)+d(.85,1.5),G>A.dur-2&&(I.to.y+=6),I.t0=f,I.hold=d(.5,2.2)}let le=ya(0,1,Math.min(1,ce));I.pos.lerpVectors(I.from,I.to,le),I.pos.y+=.02*Math.sin(f*7+ae);let he=I.to.clone().sub(I.from);if(he.lengthSq()>1e-6){let Ke=Math.atan2(-he.x,-he.z);I.yaw+=Math.atan2(Math.sin(Ke-I.yaw),Math.cos(Ke-I.yaw))*.2}let xe=ce>0&&ce<1?Math.sin(ce*Math.PI):0;u.pose(I.id,I.pos.x,I.pos.y,I.pos.z,I.yaw,.12*Math.sin(f*2.1+ae)*(1-xe),-.3*xe,1,Math.max(0,Math.min(1,G/.8,(A.dur-G)/.8)))})}let q=Fu({scene:e,camera:t,rand:l}),Z=d(4,7),X=new io,ne=new Pe,te=new Q(10,us+.4,0),V=(G,I)=>{let ae=n(G,I);return ae===0||ae<-.2},re=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),Y=[10.75,15.08],ee=G=>V(G.x,G.z)&&Math.hypot(G.x-Y[0],G.z-Y[1])>20&&re.every(([I,ae])=>n(G.x+I,G.z+ae)<.05),F=G=>[0,1,2,3,4,5,6,7].some(I=>{let ae=I*Math.PI/4;return[11,16,21].some(ce=>n(G.x+Math.cos(ae)*ce,G.z+Math.sin(ae)*ce)>.05)});function J(){for(let G=0;G<80;G++){let I=new Q(d(-40,62),us+.4,d(-38,48)),ae=I.distanceTo(t.position);if(X.containsPoint(I)&&ae>8&&ae<te.distanceTo(t.position)+4&&ee(I)&&F(I))return I}for(let G=0;G<24;G++){let I=m(12,40,.8);if(ee(I))return I}return null}function O(G){t.updateMatrixWorld(),ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),X.setFromProjectionMatrix(ne);let I=G||J();if(!I)return!1;let ae=l()<.35?1:l()<.55?2:3,ce=[I];for(let le=1;le<ae;le++)ce.push(l()<.45?ce[le-1]:J()||ce[le-1]);return q.school(ce)}let j=!1;function N(G){if(j=G,G)for(let I of[...q.fishes,...Object.values(q.parts).flat().map(ae=>ae.mesh)])I&&(I.visible=!1)}function K(G){j||(q.update(G),!q.active&&!o&&f>=Z&&(Z=f+(O()?d(12,22):2)))}let U=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,W=Array.from({length:5},()=>{let G=uv(U),I=new Le(new Zn(.13,.21),G);return I.visible=!1,e.add(I),{l:I,m:G,st:null}}),$=d(4,10);function oe(G){let I=W.find(he=>!he.st);if(!I)return;let ae=d(0,Math.PI*2),ce=ga.r*Math.sqrt(l()),le=G||new Q(ga.c.x+Math.cos(ae)*ce,d(ga.y0,ga.y1),ga.c.z+Math.sin(ae)*ce);I.st={t0:f,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Re(d(.15,.45),d(-.15,.15)),landed:-1},I.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),I.l.visible=!0,I.l.position.copy(le)}function se(){!o&&f>=$&&(t.position.distanceTo(ga.c)<70&&oe(),$=f+d(6,16)),W.forEach(G=>{let I=G.st;if(!I)return;let ae=f-I.t0;if(I.landed<0){let ce=I.p0.y-I.fall*ae,le=I.p0.x+I.drift.x*ae+I.sway*Math.sin(ae*6.283/I.per+I.ph),he=I.p0.z+I.drift.y*ae+I.sway*.6*Math.cos(ae*6.283/I.per+I.ph),xe=n(le,he)+.03;G.l.position.set(le,Math.max(ce,xe),he),G.l.rotation.set(ae*I.spin,ae*I.spin*.7+I.ph,.9*Math.sin(ae*6.283/I.per+I.ph)),ce<=xe&&(I.landed=f,G.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(f-I.landed)/6;G.m.uniforms.uAlpha.value=1-ya(.5,1,ce),ce>1&&(G.st=null,G.l.visible=!1,G.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function ve(){let G=[],I=[],ae=[],ce=[],le=[],he=We=>new Oe(We),xe=he("#f3f4f2"),Ke=he("#a4adb5"),Ne=he("#e9bd3c"),wt=he("#1c1c1c");function mt(We,vt,Zt,Lt){return G.push(We[0],We[1],We[2]),I.push(vt.r,vt.g,vt.b),ae.push(Zt),ce.push(Lt[0],Lt[1],Lt[2]),G.length/3-1}function to(We,vt,Zt,Lt,Ht,Uo,So=12,un=10,$r=0){let ai=G.length/3;for(let Xe=0;Xe<=un;Xe++){let Ho=Xe/un*Math.PI,$o=Math.cos(Ho),Mn=Math.sin(Ho);for(let jr=0;jr<=So;jr++){let Za=jr/So*Math.PI*2,jo=Mn*Math.cos(Za),j0=Mn*Math.sin(Za),n3=typeof Uo=="function"?Uo(jo,j0,$o):Uo,l1=1-$r*Math.max(0,-$o);mt([jo*Lt*l1,vt+j0*Ht*l1,We+$o*Zt],n3,-9,[jo/Lt,j0/Ht,$o/Zt].map((r3,p4,a3)=>r3/Math.hypot(...a3)))}}for(let Xe=0;Xe<un;Xe++)for(let Ho=0;Ho<So;Ho++){let $o=ai+Xe*(So+1)+Ho,Mn=$o+So+1;le.push($o,Mn,$o+1,$o+1,Mn,Mn+1)}}to(0,0,.26,.062,.06,(We,vt)=>vt>.35&&Math.abs(We)<.85?Ke:xe,12,10,.45),to(.265,.04,.06,.042,.045,(We,vt,Zt)=>Zt>.2&&vt>.25&&Math.abs(We)>.55&&Math.abs(We)<.85?wt:xe,8,6),to(.345,.03,.05,.012,.016,Ne,6,5);{let We=G.length/3,vt=[0,1,0];mt([0,.012,-.18],xe,-9,vt),mt([-.065,.006,-.33],xe,-9,vt),mt([.065,.006,-.33],xe,-9,vt),mt([0,.006,-.315],xe,-9,vt),le.push(We,We+1,We+3,We,We+3,We+2)}let Vt=ie/2,ln=.36,ri=We=>We<ln?.06+.04*We/ln:.1-.62*(We-ln),Ya=We=>We<ln?-.12+.005*We/ln:-.115-.3*(We-ln);for(let We of[1,-1]){let vt=G.length/3,Zt=14;for(let Lt=0;Lt<=Zt;Lt++){let Ht=.05+(Vt-.05)*Lt/Zt,Uo=ri(Ht),So=Ya(Ht),un=Math.max(0,(Ht-(Vt-.16))/.16),$r=So+(Uo-So)*Math.pow(un,1.5)*.92;mt([We*Ht,.03,Uo],xe,We*Ht,[0,1,0]),mt([We*Ht,.03,$r],xe,We*Ht,[0,1,0])}for(let Lt=0;Lt<Zt;Lt++){let Ht=vt+2*Lt;le.push(Ht,Ht+1,Ht+2,Ht+1,Ht+3,Ht+2)}}for(let We=0;We<le.length;We+=3){let[vt,Zt,Lt]=[le[We],le[We+1],le[We+2]];if(ae[vt]===-9)continue;let Ht=G[Zt*3]-G[vt*3],Uo=G[Zt*3+2]-G[vt*3+2],So=G[Lt*3]-G[vt*3],un=G[Lt*3+2]-G[vt*3+2];Uo*So-Ht*un<0&&(le[We+1]=Lt,le[We+2]=Zt)}let fn=new Ze;return fn.setAttribute("position",new $e(G,3)),fn.setAttribute("color",new $e(I,3)),fn.setAttribute("span",new $e(ae,1)),fn.setAttribute("normal",new $e(ce,3)),fn.setIndex(le),fn.boundingSphere=new Mo(new Q,1),fn}let de=`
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
    }`,we=`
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
    }`,ke=ve(),_e=5,Ce=new _t({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Q(.84,.24,.485).normalize()}},vertexShader:de,fragmentShader:we,side:Ye,fog:!1}),ze=new Do;ze.visible=!1,e.add(ze);let Ie=Array.from({length:_e},()=>{let G=Ce.clone(),I=new Le(ke,G);return I.frustumCulled=!1,ze.add(I),{g:I,m:G,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),Ae=null,Gt=d(6,12),dt=new Q,vo=new Q,sn=new Q,cn=new Q,pe=new Q,Ge=new Q,ct=new Pe,yt=new Q(0,1,0),at=new xo,Mt=new Q(0,0,1);function Ft(){t.getWorldDirection(p),p.y=0,p.lengthSq()<1e-6&&p.set(0,0,-1),p.normalize();let G=gc.clone().sub(t.position).setY(0);G.lengthSq()<1&&G.copy(p),G.normalize();let I=new Q(-G.z,0,G.x),ae=gc.clone().addScaledVector(G,d(80,110)).addScaledVector(I,d(-5,15)).setY(0),ce=l()<.35,le=gc.clone().addScaledVector(I,ce?d(2,16):d(24,34)).addScaledVector(G,d(-8,8)).setY(0),he=2+Math.floor(l()*(_e-2)),xe=ae.distanceTo(le),Ke=I.clone().multiplyScalar(.12).addScaledVector(G,-1).normalize(),Ne=d(3.4,4.4),wt=d(5,9);Ae={t0:f,n:he,from:ae,mid:le,L1:xe,on:Ke,speed:Ne,hold:wt,h0:d(12,16),h1:d(9,13),dur:wt+3+(xe+60)/Ne},Ie.forEach((mt,to)=>{mt.g.visible=to<he,mt.r=d(5,10),mt.w=(l()<.75?1:-1)*d(6.5,8.5)/mt.r,mt.ph=d(0,6.28),mt.y=d(-2,2),mt.bout=f+d(0,6),mt.boutLen=d(1.6,3.2),mt.off=[d(-6,6),d(-6,6)]}),ze.visible=!0}function Bt(G,I,ae){let ce=I-Ae.hold,le=.3*I+(ce<=0?0:ce<6?Ae.speed*ce*ce/12:Ae.speed*(ce-3)),he=le<Ae.L1?Ae.from.clone().lerp(Ae.mid,le/Ae.L1):Ae.mid.clone().addScaledVector(Ae.on,le-Ae.L1),xe=Math.min(1,le/Ae.L1),Ke=Ae.h0+(Ae.h1-Ae.h0)*xe*xe*(3-2*xe),Ne=G.ph+G.w*I;return ae.set(he.x+G.off[0]+G.r*Math.cos(Ne),Ke+G.y+.8*Math.sin(I*.4+G.ph),he.z+G.off[1]+G.r*Math.sin(Ne))}function tt(){if(!Ae)if(!o&&f>=Gt)Ft();else return;let G=f-Ae.t0;if(G>Ae.dur){Ae=null,ze.visible=!1,Gt=f+d(25,50);return}for(let I=0;I<Ae.n;I++){let ae=Ie[I];Bt(ae,G,ae.g.position),Bt(ae,G-.1,dt),Bt(ae,G+.1,vo),Ge.subVectors(vo,dt).multiplyScalar(5),sn.copy(vo).add(dt).addScaledVector(ae.g.position,-2).multiplyScalar(100),ct.lookAt(Ge,pe,yt),ae.g.quaternion.setFromRotationMatrix(ct),cn.setFromMatrixColumn(ct,0),ae.g.quaternion.multiply(at.setFromAxisAngle(Mt,-Math.atan2(sn.dot(cn),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(t.position)/90))),f>ae.bout+ae.boutLen&&(ae.bout=f+d(3,9),ae.boutLen=d(1.4,3));let ce=ya(ae.bout,ae.bout+.3,f)*(1-ya(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,f)),le=(f-ae.bout)*2.6*6.283+ae.flapPh,he=Math.sin(le);ae.m.uniforms.uArm.value=.13+.03*Math.sin(f*.7+I)+ce*.48*he,ae.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let G of[u.mesh,u.wings])G.userData.soon=!0;function eo(G){q.setRipples(G)}let Rt=null,At=!1;function Ct(){let G=t.position,I=(!o||At)&&!j&&G.x>6&&G.x<39&&G.y<9&&Math.abs(G.z)<18;if(!Rt&&I){let ae=Yu(361),ce=[];for(let he=0;he<(r?44:92);he++){let xe=12+17*ae(),Ke=15*ae()-8,Ne=n(xe,Ke);Ne>.2&&ce.push(xe,Ne+.33,Ke)}if(!ce.length)return;let le=new Ze;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,Rt=new B1(le,new _t({uniforms:{seconds:{value:f}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Rt.name="meadow_seeds",e.add(Rt)}Rt&&(Rt.visible=I,Rt.material.uniforms.seconds.value=f)}function Pt(G){u.held||(u.clock.value=f%512,B(G),R(),P(),u.show())}function fe(G){o||(f+=G),Ct(),Pt(G),K(o?0:G),se(),tt()}function Ve(G,I){G==="seeds"?(At=!0,Ct()):G==="butterflies"?y(I&&new Q(...I)):G==="bees"?D=!0:G==="settle"?h.forEach((ae,ce)=>{let le=x.filter(he=>he[3]>1)[ce*9+3];le&&(g=!0,ae.goal=new Q(...le),ae.pos.set(le[0],le[1]+.012,le[2]),ae.yaw=ce*2.1,E(ae,le),ae.sat=.001,ae.stay=1e6,ae.pos.y=le[1])}):G==="dragonflies"?C(I&&new Q(...I)):G==="fish"?O(I&&new Q(...I)):G==="leaf"?oe(I&&new Q(...I)):G==="flock"&&Ft()}function qe(G){f+=G,Ct(),Pt(G),K(G),se(),tt()}return{update:fe,show:Ve,step:qe,setRipples:eo,setQuiet:N,setKeepOut(G){z=G},setPerches(G){x=G},insects:u,get t(){return f},leap:q,parts:{flies:h,darters:L,bees:S,fish:q.fish,leaves:W,flock:ze}}}var Qu=`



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
`;function Li(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function dv(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),c=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),a=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(c)),d=r-a,f=c-l,p=o.h[l*o.N+a],i=o.h[l*o.N+a+1],m=o.h[(l+1)*o.N+a],u=o.h[(l+1)*o.N+a+1];return(p+(i-p)*d)*(1-f)+(m+(u-m)*d)*f}function Ju(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[c,a]of Object.entries(n.offsets)){let l=e.getObjectByName(c);if(!l)throw Error("Missing grounded landmark: "+c);let d=new t.Vector3(0,a,0);if(l.parent){let f=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(f))}l.position.add(d)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(c=>{if(!c.isMesh)return;let a=c.material.name==="WEB_island_mat",l=c.matrixWorld.clone().invert(),d=c.geometry.attributes.position;for(let f=0;f<d.count;f++){if(r.fromBufferAttribute(d,f).applyMatrix4(c.matrixWorld),a)r.y=Li(r.y,n);else{let p=dv(r.x,r.z,n);r.y+=Li(p,n)-p}r.applyMatrix4(l),d.setXYZ(f,r.x,r.y,r.z)}d.needsUpdate=!0,a&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function ed(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,d,f,p,i,m){t.beginPath(),t.moveTo(l,d),t.lineTo(f,p),t.lineWidth=i,t.strokeStyle=m,t.stroke()}function c(l,d,f,p,i){let m=Math.hypot(f-l,p-d),u=(o()-.5)*i*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(p-d,f-l));let h=v=>u*4*v*(1-v),x=47+o()*24;for(let v of[-1,1]){let z=v<0?1.21:.85,M=i*(.84+.26*o()),w=y=>M*Math.pow(Math.sin(Math.PI*Math.pow(y,.86)),.74)*(1.14-.28*y);t.beginPath(),t.moveTo(0,0);for(let y=1;y<=20;y++){let s=y/20;t.lineTo(s*m,h(s)+v*w(s)*(y%2?.95+o()*.05:1))}t.quadraticCurveTo(m*.5,u*2,-1,0);let g=t.createLinearGradient(0,0,m,0),b=(y,s,E)=>"rgb("+x*z*y+","+x*z*s+","+x*z*E+")";g.addColorStop(0,b(1.34,1.96,1.05)),g.addColorStop(.56,b(1.9,2.36,1.09)),g.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let y=0;y<17;y++){let s=o()*.8,E=v*i*o()*.8;r(s*m,h(s)+E,(s+.25)*m,h(s+.25)+E+v*i*.4,.8+o()*5,y%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let y=1;y<5;y++){let s=y*.15;t.beginPath(),t.moveTo(s*m,h(s)),t.quadraticCurveTo((s+.073)*m,h(s)+v*w(s)*.65,(s+.26)*m,h(s+.26)+v*w(s+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,u*2,m*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(o()-.5)*29,f=l%3===0?2:3,p=i=>96+d*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)r(p(i),i,p(i-4),i-4,2.9,"#826533");for(let i=0;i<f;i++)for(let m of i%2?[1,-1]:[-1,1]){let u=i/(f-1),h=166-66*u-o()*12,x=(1-.24*u)*(.86+.22*o());c(p(h),h,96+m*84*x,h-(18+26*o()+24*u)*x,(17+7*o())*(1-.16*u))}c(p(88),88,70+o()*52,6+o()*12,17+o()*7),t.restore()}let a=new ui(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=dn,a.userData.bled=!0,a}var lo=512,mv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},hv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],td=e=>e-lo*Math.round(e/lo);function pv(e,t){let{ground:n,tones:o,knots:r,cracks:c,worn:a=0,bare:l}=mv[t],d=756,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,p=(u,h)=>u+(h-u)*f(),i=(u,h)=>{let x=h;for(let[v,z,M]of r){let w=td(u-v)/(M*3.4),g=td(h-z);x+=Math.sign(g||1)*M*1.05*Math.exp(-w*w)*Math.exp(-Math.abs(g)/(M*1.7))}return x},m=(u,h,x)=>{for(let v of[-lo,0,lo])for(let z of[-lo,0,lo])if(!(u.every(([M,w])=>M+v<-20||w+z<-20)||u.every(([M])=>M+v>lo+20)||u.every(([,M])=>M+z>lo+20))){e.beginPath(),u.forEach(([M,w],g)=>e.lineTo(M+v,w+z-h(g)/2));for(let M=u.length-1;M>=0;M--)e.lineTo(u[M][0]+v,u[M][1]+z+h(M)/2*x);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,lo,lo);for(let[u,h,x,v,z,M]of hv)for(let w=0;w<u;w++){let g=f()*lo,b=f()*lo,y=p(h,x),s=p(v,z),E=(f()-.5)*5,k=9;e.fillStyle=`rgba(${o[Math.floor(f()*o.length)]},${(M*p(.55,1)).toFixed(2)})`,m(Array.from({length:k+1},(S,T)=>{let R=g+(T/k-.5)*y;return[R,i(R,b+E*(T/k-.5))]}),S=>s*Math.sin(Math.PI*(.06+.88*S/k))**.6,1)}for(let u=0;u<a;u++){let h=f()*lo,x=f()*lo,v=p(40,120),z=p(3,14);for(let M=0;M<26;M++){let w=f()+f()-1,g=f()+f()-1,b=p(10,62)*(1-.5*Math.abs(g)),y=p(.5,1.7),s=h+w*v,E=x+g*z;e.fillStyle=`rgba(${l[Math.floor(f()*l.length)]},${p(.35,.8).toFixed(2)})`,m(Array.from({length:6},(k,S)=>[s+(S/5-.5)*b,E+(f()-.5)*.7]),k=>y*Math.sin(Math.PI*(.08+.84*k/5)),1)}}for(let[u,h,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(u+v*.4,h,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[u,h,x]of c){let v=0,z=26,M=Array.from({length:z+1},(g,b)=>{let y=u+(b/z-.5)*x;return f()<.34&&(v+=(f()-.5)*3.4),[y,i(y,h+v+(b/z-.5)*9)]}),w=M.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/z)*p(.8,2.5)));m(M,g=>w[g],1)}}var yc={};function od(e){if(yc[e])return yc[e];let t=document.createElement("canvas");t.width=t.height=lo,pv(t.getContext("2d"),e);let n=yc[e]=new ui(t);return n.name="painted "+e,n.wrapS=n.wrapT=g1,n.colorSpace=dn,n}var wc={full:-.095,phone:-.14},nd=`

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
`;var{sin:bt,cos:pn,PI:hs,min:ps,max:Bi,abs:vv,exp:Ci,hypot:xv}=Math,Tr=hs*2,bc=(e,t,n)=>e+(t-e)*n,Di=(e,t,n)=>{let o=ps(1,Bi(0,(n-e)/(t-e)));return o*o*(3-2*o)},Sc=e=>e-Tr*Math.round(e/Tr),rd=0,ad=1,Hi=2,ds=8,ms=9,Mc=10,Po=Yo.log.len/2,gv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],wa={x:-.21,long:.22,wide:.56},Co={x:-.43,a:.98,r:.044,out:.036},yv=(e,t)=>Ci(-(((e-wa.x)/wa.long)**4)-(t/wa.wide)**4);function hn(e,t){t=Sc(t);let n=Bi(0,e),o=ps(Po-e,Po+e),r=Bi(0,-pn(t)),c=yv(e,t),a=Yo.log.r+.01*n+.055*n*n+.026*r*r-.01*Di(-.35,-.72,e);for(let[d,f,p]of gv)a+=f*Di(.2,.76,e)**1.35*Ci(-((Sc(t-d)/p)**2));a+=.011*pn(t-.8)*(1-2.1*(e/Po)**2),a+=(1-c)*(.0048*bt(3*t+1.3+e*2.1)+.0036*bt(5*t-e*3.4)+.0042*bt(11*t+1.8*bt(e*5.1+t)+e*2.3)*(.55+.45*bt(e*6.3+t*3)))-.0065*c;let l=xv((e-Co.x)*.9,Sc(t-Co.a)*Yo.log.r)/.1;return a+=.03*Ci(-l*l),a-.009*Di(.022,0,o)}var wv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function sd(e,t,n){let o=n?38:8,r=n?64:16;e.id=0,e.net(o,r,(c,a)=>{let l=2*a-1,d=Po*(n?Math.sign(l)*(1-(1-vv(l))**1.25):l),f=hs-c*Tr;e.put(t(d,f,hn(d,f)),d,f,rd)});for(let c of[-1,1])e.id=c<0?0:1,e.net(n?3:1,n?64:16,(a,l)=>{let d=a*Tr*c-hs,f=hn(c*Po,d)*l;e.put(t(c*(Po+.003*(1-l*l)),d,f),l,d,ad)});{let c=n?16:6,a=hn(Co.x,Co.a)-.04,l=new Q(...t(Co.x,Co.a,a)),d=new Q(...t(Co.x-.03,Co.a-.1,a+.1)).sub(l).normalize(),f=.04+Co.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[f-.005,Co.r],[f,Co.r-.004]],rd,c,m=>1+.05*bt(3*m+1)+.03*bt(5*m)),e.id=3;let[p,i]=bv(d);e.net(n?2:1,c,(m,u)=>{let h=m*Tr,x=(Co.r-.004)*u*(1+.05*bt(3*h+1)+.03*bt(5*h)),v=l.clone().addScaledVector(d,f+.002*(1-u)).addScaledVector(p,pn(h)*x).addScaledVector(i,bt(h)*x);e.put(v.toArray(),u,h,ad+.5)})}n&&wv.forEach(([c,a,l,d,f],p)=>{e.id=p;let i=5,m=20,u=v=>1+.13*bt(3*v+p*2.1)+.09*bt(5*v+p)+.05*bt(8*v+p*1.7),h=(v,z)=>{let M=z*u(v),w=Bi(-Po+.004,ps(Po-.004,c+l*M*pn(v))),g=a+d*M*bt(v),b=f*(1-z**2.4)*(.8+.12*bt(w*61+p)+.12*bt(g*15+w*23))-.004*z**4;return[w,g,b]};e.net(i,m,(v,z)=>{let[M,w,g]=h(-v*Tr,z);e.put(t(M,w,hn(M,w)+g),1-z,oo(p*7.7+v*m),Hi)});let x=Math.round(20+200*l);for(let v=0;v<x;v++){let z=(v+.6*oo(v+p*31))/x*Tr,M=.72+.26*oo(v*3.1+p),[w,g,b]=h(z,M),y=hn(w,g)+b,s=.013+.014*oo(v*5.3+p*3),E=.0034+.0022*oo(v*9.1),k=new Q(...t(w,g,y-.002)),S=new Q(...t(w,g,y+.01)).sub(k).normalize(),T=new Q(...t(w+.012*pn(z),g+.05*bt(z),y)).sub(k).normalize(),R=S.clone().cross(T).normalize(),D=k.clone().addScaledVector(T,s*.78).addScaledVector(S,s*.55);D.y-=s*.3;let B=e.count;e.put(k.clone().addScaledVector(R,E).toArray(),.3,oo(v),Hi+.5),e.put(k.clone().addScaledVector(R,-E).toArray(),.3,oo(v),Hi+.5),e.put(D.toArray(),.95,oo(v),Hi+.5),e.index.push(B,B+1,B+2)}})}var bv=e=>{let t=new Q(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Q().crossVectors(e,t)]};function id(e,t,n){for(let r=0;r<7;r++){let c=-.55+2.7*(r/6)+.2*(oo(r)-.5),a=.13+.08*oo(r*3+1),l=.15+.07*oo(r*5+2),d=[pn(c),bt(c)],f=10,p=m=>{let u=t[0]+d[0]*a*m,h=t[1]+d[1]*a*m;return new Q(u,n(t[0],t[1])-.01+l*(1.62*m-1.02*m*m),h)};e.id=r;let i=new Q(-d[1],0,d[0]);for(let m of[-1,1])for(let u=1;u<=f;u++){let h=.1+.88*u/f,x=p(h),v=p(ps(1,h+.085)).sub(x),z=.056*bt(hs*ps(1,.18+.82*h))**.7+.004,M=e.count,w=x.clone().addScaledVector(i,m*z).addScaledVector(v,.9);w.y-=z*.3;let g=.5+.5*oo(u+r*11);e.put(x.toArray(),h,g*.55,ms),e.put(x.clone().add(v).toArray(),h,g*.7,ms),e.put(w.toArray(),h,g,ms),m<0?e.index.push(M,M+1,M+2):e.index.push(M+1,M,M+2)}}}function cd(e,t,n){t.forEach(([o,r,c,a,l,d],f)=>{for(let p=0;p<d;p++){let i=y=>oo(f*17.3+p*5.9+y),m=o+.05*(i(1)-.5),u=r+.05*(i(2)-.5),h=Math.atan2(a,c)+2.3*(i(3)-.5),x=l*1.3*(.5+.62*i(4)),v=x*(.22+.55*i(5)),z=.0044+.0034*i(6),M=h+1.57+.8*(i(7)-.5),w=n(m,u)-.008,g=e.count,b=(y,s,E,k)=>e.put([m+pn(h)*v*y+pn(M)*z*E*k,w+x*s,u+bt(h)*v*y+bt(M)*z*E*k],s,i(8),Mc);e.id=f+p;for(let[y,s,E]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let k of[-1,1])b(y,s,E,k);b(1,1-.12*i(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function ld(e,t,n){let o=new Q(-bt(t.rod.az),0,pn(t.rod.az)),r=n?8:4;t.rests.forEach((c,a)=>{let l=new Q(c.f,c.g+c.h,c.r),d=a?[-.055,.035]:[-.02,.03],f=c.h+.1,p=a?1:1.25,i=n?a?9:5:2,m=Array.from({length:i+1},(h,x)=>{let v=x/i,z=1-v,M=bt(hs*v)*f*.03;return[l.x+d[0]*z+M*bt(v*6+a*2),l.y-.01-f*z,l.z+d[1]*z+M*pn(v*5+a)]}),u=h=>1+(n?.16*Ci(-(((h-.46)/.05)**2))+.22*Di(.86,1,h):0);e.id=10+a,e.cord(m,h=>bc(.0148,.0112,h)*u(h),ds,r);for(let[h,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let z=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,b])=>{let y=l.clone().addScaledVector(o,h*g*v*p);return y.y+=b,y.toArray()});e.id=12+a*2+(h>0?1:0),e.cord(n?z:[z[0],z[2],z[4]],g=>bc(.0104,.0064,g),ds,r);let M=new Q(...z[4]),w=M.clone().sub(new Q(...z[3])).normalize();n&&e.turned(M.toArray(),w.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],ds+.5,r)}if(a&&n){let x=new Q(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>bc(.0075,.005,v),ds,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],ds+.5,6)}})}var fd=`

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
`;var{sin:sr,cos:Ec,tan:Sv,max:Tc,min:zc,abs:kc,hypot:Mv,atan2:Ev}=Math,zv=(e,t,n)=>{let o=zc(1,Tc(0,(n-e)/(t-e)));return o*o*(3-2*o)},no={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},ud=(e,t)=>{let n=0;for(let o of[-.034,0,.034])for(let r of[-.15,0,.15])n=Tc(n,hn(e+o,t+r)-.1*kc(o)-.012*kc(r));return n};function _c(e,t,n){let o=(n-.5)*2*no.half+.03*Ec(t*9),r=kc(o),c=Math.sign(o),a=no.from+no.wide*t+.012*sr(n*5.2+t*3)*(1-.4*t),l=zc(t,1-t)<.004||zc(n,1-n)<.004?-.0055:0,d=t*6.2832,f=c>0?1.1:3.4,p=zv(.75,1.95,r),i=(.0022+.0165*p)*(.62*sr(d*3.35+f+.7*sr(d*1.3+f))+.38*sr(d*6.2+f*2+1.1*n)),m=.0046*sr(d*1.6+o*2.1)*sr(d*.9-o*1.7+1),u=.0105+.0125*p+i+m+l,h,x;if(r<=no.turn){let v=ud(a,o)+u;h=v*sr(o),x=v*Ec(o)}else{let v=ud(a,c*no.turn),z=(r-no.turn)*no.down;h=c*v*sr(no.turn)+c*u*(1+.5*p)+c*.05*z*z,x=v*Ec(no.turn)-z;let M=Ev(h,x),w=hn(a,M)+.005+Tc(0,u*.5),g=Mv(h,x);g<w&&(h*=w/g,x>0&&(x*=w/g))}return me(h,x+e.axisY+a*Sv(e.pitch),a)}var kv=me(.8,.55,.24).normalize(),dd=e=>{let t=e.dot(kv)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:fo,cos:ko,PI:md}=Math,Rc=24,Tv=5.5/Rc;function _v({net:e,log:t}){let n=me(ko(e.up),fo(e.up),0),o=me(0,fo(t.pitch),ko(t.pitch));o.addScaledVector(n,-o.dot(n)).normalize();let r=me(e.butt.f,e.butt.y,e.butt.r),c=l=>r.clone().addScaledVector(n,l),a=e.hoop*.5;return{axis:n,across:o,normal:n.clone().cross(o),on:c,r:a,center:c(e.handle+a)}}var Rv=.33;function vs({axis:e,across:t,center:n,r:o},r,c){c=Math.max(0,c);let a=me(e.x,0,e.z).normalize(),l=Math.min(1,c*1.25),d=e.clone().lerp(a,l*l*(3-2*l)),f=o*(1-.1*c)*Math.sqrt(1-.972*c**3.2),p=n.clone().addScaledVector(d,f*ko(r)).addScaledVector(t,f*fo(r));return p.y-=Rv*c**.92+.01*fo(3*r+1)*c,p}function hd(e,t){let n=_v(t),{axis:o,across:r,normal:c,on:a,r:l,center:d}=n,{handle:f}=t.net,p=[.31,.56,.83],i=x=>.0065*fo(md*x)*fo(3.1*x+.6),m=x=>{let v=fo(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let z=et*x,M=Math.round(x*10)%10,w=p.reduce((E,k,S)=>E+.0032*Math.exp(-(((v-k)/.03)**2))*(.45+.55*ko(z-S*2.2)),0),g=.0162-.0038*v+w,b=a((f+.02)*v).addScaledVector(r,g*ko(z)+i(v)).addScaledVector(c,g*fo(z)),y=.5*m(M*7.3)+.3*m(M*3.1+Math.floor(v*5+M*.37))+.2*m(M+Math.floor(v*13)*1.7),s=p.reduce((E,k,S)=>E+Math.exp(-(((v-k)/.022)**2))*Math.max(0,ko(z-S*2.2))**3,0);e.point(b,11039807,(.74+.46*y)*(1-.52*Math.min(1,s))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*dd(r.clone().multiplyScalar(ko(z)).addScaledVector(c,fo(z))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(f-.125).addScaledVector(r,x*.012),a(f+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(f-.108+x*.006),a(f-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let z=et*v,M=-et*x,w=l+.0125*ko(M),g=d.clone().addScaledVector(o,w*ko(z)).addScaledVector(r,w*fo(z)).addScaledVector(c,.0125*fo(M)),b=.5+.5*fo(M*2+.7),y=m(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*b+.2*y)*dd(o.clone().multiplyScalar(ko(M)*ko(z)).addScaledVector(r,ko(M)*fo(z)).addScaledVector(c,fo(M))))});let u=12;for(let x of[-1,1])for(let v=0;v<Rc;v++)e.grid(u,1,(z,M,w,g)=>{let b=et*(v/Rc+x*Tv*M),y=vs(n,b,M),s=vs(n,b+x*.04,Math.min(1,M+.02)).sub(vs(n,b,M-.02)).normalize(),E=me(y.x-d.x,.15,y.z-d.z).normalize(),k=s.clone().cross(E).normalize();y.addScaledVector(k,(z-.5)*.0044).addScaledVector(E,x*.001),g===0&&y.lerp(d.clone().addScaledVector(o,l*ko(b)).addScaledVector(r,l*fo(b)),.8),e.point(y,x>0?13216626:11242071,1-.34*M)},v%2?!1:[1,5]);let h=vs(n,0,1).add(vs(n,md,1)).multiplyScalar(.5);e.blob(h.x,h.y+.004,h.z,.046,.008,.046,11769184,0,8)}var{sin:yo,cos:Qo}=Math,xs=-.23,pd=11102266,_r=13933150,Av=6109732,Hn=14265176,Lv=7027234;function vd(e,t,n,o){let r=t.yaw+.27,c=t.f+.012,a=t.r-.095,l=n(c,a),d=(h,x,v)=>{let z=h*Qo(r)-v*yo(r),M=h*yo(r)+v*Qo(r);return me(c+z,l+x+z*Math.tan(t.tiltF)+M*Math.tan(t.tiltR),a+M)},f=(h,x)=>{let v=e.mark().vertex;x();for(let z=v;z<e.mark().vertex;z++)o[z]=[-1,h]},p=0;function i(h,x,v,z,M,w,g,{tilt:b=0,coat:y=null,far:s=!0}={}){let E=[],k=[z,M,w],S=k.indexOf(Math.max(z,M,w));y===null&&p++;for(let T of[-.5,.5])for(let R of[-.5,.5])for(let D of[-.5,.5])E.push(d(h+T*z*Qo(b)-R*M*yo(b),x+R*M*Qo(b)+T*z*yo(b),v+D*w));for(let[T,R,D,B,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[T,R,D,B].map(A=>{let _=e.point(E[A],g,L),H=[A&4?.5:-.5,A&2?.5:-.5,A&1?.5:-.5].map((C,P)=>C*k[P]);return o[_]=y===null?[H[S]-20-p*.37%5,H[0]+H[1]+H[2]-H[S]+p*.119]:[-1,y],_}),s)}let m=(h,x)=>[.176-yo(xs)*h+Qo(xs)*x,.216+Qo(xs)*h+yo(xs)*x],u=(h,x,v,z,M,w,g,b)=>i(...m(h,x),v,M,z,w,g,{tilt:xs,...b});i(0,.012,0,.3,.02,.508,Av),i(0,.15,0,.284,.01,.49,8015665);for(let h of[-1,1]){for(let x=0;x<2;x++)i(.151*h,.054+x*.1075,0,.02,.1055,.506,[10247989,pd][x]);i(0,.1075,.256*h,.29,.213,.02,10641976),i(.151*h,.2195,0,.027,.011,.536,_r),i(0,.2195,.2565*h,.276,.011,.024,_r);for(let x of[-1,1])for(let v=0;v<6;v++){let z=.0205+v*.0352;v%2?i(.1555*x,z,.2565*h,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,z,.261*h,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])f(2,()=>{i(.147*x,.0195,.2675*h,.034,.037,.003,Hn,{coat:2,far:!1}),i(.1625*x,.0195,.252*h,.003,.037,.034,Hn,{coat:2,far:!1})});i(.1625,.196,.165*h,.003,.036,.052,Hn,{coat:2,far:!1}),f(2,()=>e.tube(d(.1665,.2205,.165*h-.028),d(.1665,.2205,.165*h+.028),.0062,.0062,Hn,8))}u(.15,0,0,.262,.014,.492,pd);for(let h of[-1,1]){u(.15,0,.2555*h,.3,.03,.025,_r);for(let x of[.014,.286])u(x,.0165,.2505*h,.034,.003,.039,Hn,{coat:2,far:!1})}u(.0115,0,0,.023,.03,.488,_r),u(.2885,0,0,.023,.03,.488,_r),f(3,()=>e.grid(12,6,(h,x)=>{let v=-h*et,z=(x-.5)*.172,M=.0105+.03*yo(Math.PI*x)**.55,w=.0062+.003*yo(Math.PI*x)**2,[g,b]=m(.158+1.5*w*Qo(v),M+w*yo(v));e.point(d(g,b,z),Lv,.92+.22*yo(v))}));for(let h of[-1,1])u(.158,.01,.086*h,.03,.006,.024,Hn,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Hn,{coat:2}),f(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Hn,8)}),u(.3,-.006,0,.026,.004,.034,Hn,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,_r),i(-.02,.18,.136,.01,.05,.226,_r);for(let[h,x,v,z]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let M=e.mark().vertex;e.grid(9,14,(w,g,b,y)=>{let[s,E]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][y],k=-w*et;e.point(d(h+s*Qo(k),E,x+s*yo(k)),y===3||y===4||y===5?v:y===9?3810327:z,.94+.1*Qo(k))}),e.tube(d(h+.046,.18,x),d(h+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([h,x],v)=>{let z=v===2?.03:.034,M=v===2?1.12:.92,w=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(w.length-1,10,(b,y,s,E)=>{let[k,S,T]=w[E],R=-b*et;e.point(d(h+M*k*Qo(R),.158+.0238*M+M*k*yo(R),z+M*S+.012),T,.96+.06*yo(R))});for(let b=g;b<e.mark().vertex;b++)o[b]=[-1,3]}),u(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([h,x,v,z],M)=>{let w=(g,b,y)=>{let[s,E]=m(x+g,-.0112-b);return d(s,E,h+y)};e.tube(w(-.017,.004,0),w(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let b=-.9+g*.45,y=e.point(w(.01,.004,0),z,.82);e.point(w(.012-.036*Qo(b),.013+.005*(g%2),.038*yo(b)),z,1.12),e.point(w(.002,.006,.012*(g<2?-1:1)),z,.95),e.face(y,y+1,y+2,void 0,!1)}})}var Hv=`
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
`,ft={f:-1.21,r:-.865,halfF:.568,halfR:.824},Dv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Bv=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],Ac=.235,Rr=.0135;function gd(e,t,n,o){let r=os({lod:!0}),{sin:c,cos:a,hypot:l,min:d,max:f,exp:p,PI:i}=Math,m=[],u=(N,K,U,W)=>{let $=r.grid(N,K,U,W);return m.push([$,N,K]),$},h=(N,K)=>t(e.x+N,e.z+K),{hat:x,mug:v,kettle:z,book:M}=Dv,w=(N,K,U)=>{let W=d(1,f(0,(U-N)/(K-N)));return W*W*(3-2*W)},g=[n.kit.f+.012,n.kit.r-.095],b=n.kit.yaw+.27,y=(N,K)=>{let U=0;for(let[ie,ve,de]of[x,v,z,M])U=f(U,1-w(de,de+.1,l(N-ie,K-ve)));let W=N-g[0],$=K-g[1],oe=W*a(b)+$*c(b),se=$*a(b)-W*c(b);return f(U,1-w(0,.09,l(f(0,Math.abs(oe)-.165),f(0,Math.abs(se)-.27))))},s=(N,K)=>{let U=1-y(N,K),W=d(ft.halfF-Math.abs(N-ft.f),ft.halfR-Math.abs(K-ft.r)),$=.0205+.0022*c(11*N+7*K)+.0016*c(17*K-9*N);for(let[oe,se,ie,ve,de,we]of Bv){let ke=ie-oe,_e=ve-se,Ce=l(ke,_e),ze=((N-oe)*ke+(K-se)*_e)/(Ce*Ce),Ie=((N-oe)*_e-(K-se)*ke)/Ce+.018*c(ze*5+oe*9);ze>-.15&&ze<1.15&&($+=U*de*p(-Ie*Ie/(we*we*(Ie>0?.6:1.5)))*c(i*d(1,f(0,(ze+.15)/1.3)))**.8)}return h(N,K)+$-.0095*(1-w(0,.055,W))};function E(N,K){let U=ft.f+ft.halfF*(2*K-1)+.03*(2*N-1)+.014*c(N*13+K*4),W=ft.r+ft.halfR*(2*N-1)-.03*(2*K-1)+.012*c(17*K+N*3),$=0,oe=(Ac-2*ft.halfF*(1-K)-2*ft.halfR*(1-N))/Math.SQRT2;if(oe>0){let se=d(i,oe/Rr),ie=Rr*c(se)-f(0,oe-i*Rr),ve=oe-ie;$=Rr*(1-a(se))+.006*w(i*Rr,.11,oe),U-=ve/Math.SQRT2,W-=ve/Math.SQRT2}return me(U,s(U,W)+$,W)}let k=[],S=(N,K)=>{let U=r.mark().vertex;K();for(let W=U;W<r.mark().vertex;W++)k[W]=[-1,N]};r.grid(28,40,(N,K)=>{k[r.point(E(N,K),16048049,.97+.03*c(9*N+K*7))]=[N,K]});for(let N of[0,1])for(let K=0;K<49;K++){let U=(K+.5)/49,W=.026+.007*c(K*17);r.grid(2,1,($,oe)=>{let se=E(U+($-.5)*.0085*(1-.45*oe)+.004*c(K*5)*oe,N+(2*N-1)*W*oe);se.y-=.007*oe,r.point(se,K%3?14796439:12878945,1-.23*oe)})}let T=[0,.012],R=[0,.007];for(let N=1;N<30;N++)T.push(.012+.976*N/30);T.push(.988,1);for(let N=1;N<28;N++)R.push(.007+.986*N/28);R.push(.993,1),r.grid(R.length-1,T.length-1,(N,K,U,W)=>{let $=_c(n.log,T[U],R[W]);k[r.point($,16777215,1)]=[T[U]-3,R[W]]});for(let N of[0,1])for(let K=0;K<31;K++){let U=_c(n.log,.012+.976*(K+.5)/31,N),W=N?1:-1;r.grid(1,2,($,oe)=>{let se=U.clone(),ie=$*et;se.x+=W*(.003+.006*oe*c(K*7))+.0062*(1-.25*oe)*a(ie),se.y+=.004-oe*(.05+.008*c(K*5)),se.z+=.0072*(1-.25*oe)*c(ie)+.008*c(K*3)*oe,r.point(se,K%4?15521448:6263440,1.04-.2*oe)})}let[D,B]=x,L=s(D,B),A=(h(D+.18,B)-h(D-.18,B))/.36,_=(h(D,B+.18)-h(D,B-.18))/.36;function H(N,K,U){let W=K*a(N),$=K*1.065*c(N);return me(D+W,L+U+W*A+$*_,B+$)}u(16,40,(N,K,U,W)=>{let $=et*N,oe=.233*K*(1+.029*c(3*$)+.016*a(5*$)),se=.01+K*K*(.022+.019*c(2*$+.6)+.017*c($*3));r.point(H($,oe,se),W===16?13080658:15779444,(W%2?.92:1)*(.88+.06*c(11*$)+.13*K)*(1-.24*w(.8,.52,K)*w(.44,.52,K))),k[r.mark().vertex-1]=[.233*K-9,1.2*N]});let C=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;u(C.length-1,36,(N,K,U,W)=>{let[$,oe]=C[W],se=-et*N;!U&&W&&(P+=l($-C[W-1][0],oe-C[W-1][1]));let ie=r.point(H(se,$*(1+.027*c(3*se)),oe+.003*a(2*se)),W===1||W===2?9913399:15251816,.89+.085*c(se*19)+.08*a(se*5)+.1*K);W>2&&(k[ie]=[P-8.7,1.2*N])});for(let N of[-1,1])r.grid(7,2,(K,U)=>{let W=2.53+N*U*.42;r.point(H(W,.117+.021*(K-.5)+.062*U,.061-.017*U+.009*c(5*U)),11227201,.9+.17*c(U*4))});let[q,Z]=v,X=s(q,Z)-.002,ne=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];S(1,()=>{u(ne.length-1,28,(N,K,U,W)=>{let[$,oe]=ne[W],se=-et*N;r.point(me(q+$*a(se),X+oe,Z+$*c(se)),W>=11?9061660:W>=5&&W<=8?3431268:16773072,W<9?.96+.08*a(se)+.04*c(se):W<11?.7:.78+.16*a(se))}),u(12,8,(N,K)=>{let U=K*3.5-.18,W=-N*et,$=.034+.0075*a(W);r.point(me(q+.0075*1.45*c(W),X+.058+$*a(U),Z+.054+$*c(U)),16771013,.94+.08*a(W))})}),Pv(r,M,s,k),hd(r,n),vd(r,n.kit,s,k),S(1,()=>Wv(r,u,z[0],s(z[0],z[1])-.002,z[1]));let te=r.finish("Tea on the fishing bank"),V=te.geometry.attributes.normal,re=new Q,Y=new Q;for(let[N,K,U]of m)for(let W=0;W<=K;W++){let $=N+W*(U+1),oe=$+U;re.fromBufferAttribute(V,$).add(Y.fromBufferAttribute(V,oe)).normalize(),V.setXYZ($,re.x,re.y,re.z),V.setXYZ(oe,re.x,re.y,re.z)}te.position.set(e.x,0,e.z),te.castShadow=!0;let ee=new Float32Array(te.geometry.attributes.position.count*2).fill(-1);k.forEach((N,K)=>ee.set(N,2*K)),te.geometry.setAttribute("blanket",new be(ee,2));let F=te.material;o(F);let J=F.onBeforeCompile,O=F.customProgramCacheKey.bind(F),j=(N,K,U)=>`near_=max(near_,1.-smoothstep(0.,${U.toFixed(3)},length(vBankAt-vec2(${N[0].toFixed(3)},${N[1].toFixed(3)}))-${K.toFixed(3)}));`;return F.onBeforeCompile=(N,K)=>{J.call(F,N,K),N.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),N.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Hv+Cv+N.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5), in_=min(vBlanket,1.-vBlanket)*vec2(${(2*ft.halfR).toFixed(3)},${(2*ft.halfF).toFixed(3)});
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*ft.halfF).toFixed(3)},${(2*ft.halfR).toFixed(3)}); float crease=${Ac.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Rr*1.6*Math.SQRT2).toFixed(4)},${(Rr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(Ac-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${j(x,.205,.085)} ${j(v,.05,.05)} ${j(z,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(U=>U.toFixed(3)).join(",")}); q=vec2((${a(b).toFixed(4)})*q.x+(${c(b).toFixed(4)})*q.y,(${a(b).toFixed(4)})*q.y-(${c(b).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${M[0].toFixed(3)},${M[1].toFixed(3)}); q=vec2((${a(ba).toFixed(4)})*q.x+(${c(ba).toFixed(4)})*q.y,(${a(ba).toFixed(4)})*q.y-(${c(ba).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},F.customProgramCacheKey=()=>O()+"-blanket",te}var xd=(2*no.half-2*no.turn)*no.down+2*no.turn*.262,Cv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${no.wide.toFixed(2)},${xd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${xd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${no.wide.toFixed(2)}-m.x);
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
`,ba=.62;function Pv(e,[t,n],o,r){let{sin:c,cos:a}=Math,l=a(ba),d=c(ba),f=(m,u,h)=>{let x=t+m*l-h*d,v=n+m*d+h*l;return me(x,o(t,n)+u,v)},p=(m,u)=>{let h=Math.abs(m);return[.08*m*(1-.03*h),u+.034*(1-h**1.7)-.004*h]},i=e.mark().vertex;e.grid(1,12,(m,u)=>{let[h,x]=p(2*m-1,.01);e.point(f(h,x,(u-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(u,h)=>{let[x,v]=p(m*(2*u-1),.01-.0032*h);e.point(f(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(u,h)=>{let[x,v]=p(.94*m*(2*u-1),.0068-.0062*h);e.point(f(x,Math.max(8e-4,v-.012*h*(1-(2*u-1)**2)),m*.0985),15917757,1-.22*h)}),e.grid(1,1,(u,h)=>{let x=m*(.36+.3*u),[v,z]=p(x,.0106);e.point(f(v,z,m*(h-.5)*.12),14267754,1)});for(let m=i;m<e.mark().vertex;m++)r[m]=[-1,0];e.grid(5,1,(m,u)=>e.point(f(.01+(m-.5)*.007+.02*u*u,.014*(1-u)+.002,.1+.055*u),11026479,1.05-.2*u))}function Wv(e,t,n,o,r){let{sin:c,cos:a}=Math,l=15785138,d=3693920,f=7619623,p=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(p.length-1,32,(i,m,u,h)=>{let[x,v,z]=p[h],M=-i*et;e.point(me(n+x*a(M),o+v,r+x*c(M)),z,.97+.06*a(M)+.03*c(2*M))}),e.tube(me(n,o+.228,r),me(n,o+.256,r),.015,.019,f),e.blob(n,o+.261,r,.035,.015,.035,f),t(12,12,(i,m)=>{let u=i*et,h=.052-.032*m+.006*m**12;e.point(me(n-.091-.144*m+.69*h*c(u),o+.073+.13*m-.021*c(et*m)+.73*h*c(u),r+h*a(u)),m>.95?d:l,.98+.04*c(u))}),e.tube(me(n-.235,o+.203,r),me(n-.237,o+.205,r),.019,.019,3944484),t(28,8,(i,m)=>{let u=Math.PI*m,h=-et*i,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(me(n+a(h)*v,o+.15+(.209+v*c(h))*c(u),r+(.132+v*c(h))*a(u)),x?f:d,.95+.12*c(h))});for(let i of[-1,1])e.tube(me(n,o+.15,r+i*.131),me(n,o+.15,r+i*.143),.0115,.0095,d,8,!1)}var{sin:Nt,cos:ro,PI:Wo,min:Wi,max:Bc,abs:Lc}=Math,vn=Wo*2,ir=(e,t,n)=>new Q(e,t,n),Fi=(e,t,n)=>e+(t-e)*n,Pi=3,Hc=4,Fv=5,yd=6,Dc=7,Cc={r:.24,rim:.375,lid:.05,stakes:28,rows:29},cr=e=>{let t=e/Cc.rim;return Fi(.176,.214,t)+.064*Nt(Wo*Wi(1,t**.8))**.9-.006};function Nv(e){let t=[],n=(d,f)=>{let p=0;for(let i=1.2;i<2.2;i+=.1)p=Bc(p,hn(d,f*i)*Nt(i));return f*p};for(let[d,f,p,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([n(d,f),d,f,.5*(oo(d*9)-.5),p,i]);for(let[d,f]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Po+.03,.2,1,f,6]);let{f:o,r,halfF:c,halfR:a}=ft,l=.022;for(let[d,f,p]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(f===0?[o-c-l,r+d*a,1,.2,p,7]:f===1?[o+d*c,r-a-l,.2,1,p,7]:[o+d*c,r+a+l,.1,-1,p,6]);for(let[d,f]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*ro(d),e.creel.r+.205*Nt(d),ro(d),Nt(d),f,7]);return t}function Ov(e,t=()=>e.creel.y){let n=Zr(),o=e.log.pitch,r=ir(0,Nt(o),ro(o)),c=ir(0,ro(o),-Nt(o)),a=ir(0,e.log.axisY,0),l=(y,s,E)=>{let k=a.clone().addScaledVector(r,y).addScaledVector(c,E*ro(s));return k.x+=E*Nt(s),[k.x,k.y,k.z]},d=e.creel,f=ir(ro(d.yaw),Math.tan(d.tiltF),Nt(d.yaw)).normalize(),p=ir(-Nt(d.yaw),Math.tan(d.tiltR),ro(d.yaw)).normalize(),i=p.clone().cross(f).normalize(),m=f.clone().cross(i).normalize(),u=m.clone().cross(i),h=(y,s,E)=>{let k=ir(d.f,d.y,d.r).addScaledVector(m,s*ro(y)).addScaledVector(i,E).addScaledVector(u,s*Nt(y));return[k.x,k.y,k.z]},x=Math.atan2(-u.x*.85-u.z*-.3,-m.x*.85-m.z*-.3),v=y=>{sd(n,l,y),y&&(id(n,[.265,-.61],t),cd(n,Nv(e),t)),ld(n,e,y);let{rim:s,stakes:E,rows:k}=Cc;n.id=0,n.net(y?6:3,y?28:12,(T,R)=>{let D=Fi(.004,s,R);n.put(h(-T*vn,cr(D)-.0085,D),T,R,y?Fv:Pi+.5)});let S=T=>s+.01+Cc.lid*(1-(T/.222)**2);if(!y)n.net(3,12,(T,R)=>{let D=.226*(1-R);n.put(h(-T*vn,D,S(D)),T,R,Pi+.5)});else{let T=(s-.016)/k,R=2,D=2,B=(_,H,C,P,q,Z)=>{n.id=_,n.net(R,P,(X,ne)=>{let te=X*vn,V=ro(Wo*(E*X+_)),re=(ne-.5)*Wo,[Y,ee,F,J]=C,O=Z*V;n.put(h(-te,Y(ee)+(F?O+.0052*ro(re):q*Nt(re)*.5),ee+(F?Nt(re)*q*.56:0)+(F?0:O+.005*ro(re))),X*Y(ee)*vn,ne,Pi+.49*(.5+.5*V))})};for(let _=0;_<k;_++)B(_,0,[cr,.01+T*(_+.5),1,0],E*D,T,.0042);for(let _=0;_<E;_++){let H=-_/E*vn;n.id=_,n.cord(Array.from({length:6},(C,P)=>{let q=.004+(s-.004)*P/5;return h(H,cr(q),q)}),.004,Hc,4)}for(let[_,H,C,P]of[[cr(s)-.001,s+.001,.0068,15],[.224,s+.014,.0056,14]])for(let q=0;q<3;q++)n.id=40+q,n.cord(Array.from({length:57},(Z,X)=>{let ne=X/56*vn,te=ne*P+q*vn/3;return h(-ne,_+C*.72*ro(te),H+C*.72*Nt(te))}),C*.78,Hc,3);for(let _=0;_<12;_++){let H=.216-_*.0172;n.id=60+_,n.net(2,E*D,(C,P)=>{let q=C*vn,Z=ro(Wo*(E*C+_)),X=(P-.5)*Wo,ne=Bc(.002,H+Nt(X)*.0098);n.put(h(q,ne,S(H)+.0034*Z*Wi(1,H/.06)+.0046*ro(X)+(H-ne)*.3),C*H*vn,P,Pi+.49*(.5+.5*Z))})}for(let _=0;_<2;_++)n.id=80+_,n.cord(Array.from({length:33},(H,C)=>{let P=C/32,q=.01+.056*Nt(Wo*P)**.62,Z=(P-.5)*.17,X=P*26+_*Wo,ne=x+Wo/2,te=.0052*ro(X),V=S(Lc(Z))-.008+q+.0052*Nt(X);return h(ne+Math.atan2(te,Z),Math.hypot(Z,te),V)}),.0052,Hc,5);let L=(_,H,C,P)=>{n.id=P;let q=_.length-1,Z=0,X=_.map(ne=>ir(...ne));n.net(q,5,(ne,te,V,re)=>{let Y=X[Wi(q,re+1)].clone().sub(X[Bc(0,re-1)]).normalize(),ee=ir(d.f,d.y+.2,d.r),F=X[re].clone().sub(ee);F.addScaledVector(Y,-F.dot(Y)).normalize();let J=Y.clone().cross(F);!V&&re&&(Z+=X[re].distanceTo(X[re-1]));let[O,j]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][V],N=X[re].clone().addScaledVector(J,O*H).addScaledVector(F,j);n.put([N.x,N.y,N.z],Z,O,C)})},A=[];for(let _=0;_<=26;_++){let H=Fi(-.222,.222,_/26);A.push(h(H<0?x+Wo:x,Lc(H),S(Lc(H))+.0105))}for(let _ of[-.017,0,.02,.045,.073,.099,.121]){let H=s-_;A.push(h(x,cr(Wi(H,s))+(_<.005?.015:.0118)+(_>.11?.003:0),H))}L(A,.0135,yd,0);{let _=s-.063,H=cr(_)+.015,C=.0205/H,P=[[-C,-.0125],[C,-.0125],[C,.0125],[-C,.0125],[-C,-.0125]];n.id=0,n.cord(P.map(([q,Z])=>h(x+q,H,_+Z)),.0021,Dc,6),n.cord([[-C*.1,.0125],[0,0],[C*.05,-.014]].map(([q,Z])=>h(x+q,H+.0022,_+Z)),.0014,Dc,5)}L(Array.from({length:41},(_,H)=>{let C=H/40,P=x+Fi(-1.62,1.5,C),q=s-.017-.225*Nt(Wo*C)**.75-.018*C;return h(P,cr(q)+.011+.006*Nt(Wo*C),q)}),.0125,yd,1);for(let[_,H]of[[x-1.62,s-.017],[x+1.5,s-.035]])n.id=1,n.cord(Array.from({length:17},(C,P)=>{let q=P/16*vn;return h(_+ro(q)*.0165/.22,cr(H)+.0125,H+Nt(q)*.0165)}),.0023,Dc,6)}};v(!0);let z=n.index.length;v(!1);let M=n.mesh("","",null,"","").geometry,w=M.attributes.made,g=M.attributes.normal;for(let y=0;y<w.count;y++)w.getZ(y)>=ms&&g.setXYZ(y,.46,.8,.39);let b=M.index.array;return{geometry:M,near:new be(b.slice(0,z),1),far:new be(b.slice(z),1)}}var Iv=` if (made.z > ${Mc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function wd(e,t,n,o,r={value:0}){let{geometry:c,near:a,far:l}=Ov(t,o),d=new Et({side:Ye,fog:!0});c.setIndex(a),d.name="log-and-creel",n(d);let f=d.onBeforeCompile,p=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(m,u)=>{f.call(d,m,u),m.uniforms.uTuftTime=r,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Iv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+qv+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>p()+"|log-and-creel";let i=new Le(c,d);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:a,far:l,on:"near"},i}var qv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${fd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Gv=e=>.8*Math.min(1,5/Math.max(e,.1)),Qe={x:42.45,z:-12.6},xn={x0:Qe.x-4.5,x1:Qe.x+9.5,z0:Qe.z-12,z1:Qe.z+12},Ni=Yo.log.len/2,Qt={f:.42,r:.32,w:.28},Sa={f:2.6,r:.15,w:.45},gs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Vv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Qe.x.toFixed(3)}, ${Qe.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ni).toFixed(3)}), vec2(0.0, ${Ni.toFixed(3)})) - ${(Yo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${gs(zn.creel)}), dKit = length(q - ${gs(zn.kit)});
  float dPath = stationSeg(q, vec2(${Qt.f}, 0.0), vec2(${Sa.f}, ${Sa.r})) - ${Sa.w};
  vec2 rug = abs(q - ${gs(ft)}) - vec2(${ft.halfF}, ${ft.halfR});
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
`,Ar=(e,t,n,o,r,c)=>{let a=r-n,l=c-o,d=Math.max(0,Math.min(1,((e-n)*a+(t-o)*l)/(a*a+l*l)));return Math.hypot(e-n-a*d,t-o-l*d)};function Oi(e,t){let n=e-Qe.x,o=t-Qe.z,r=Ar(n,o,0,-Ni,0,Ni)-Yo.log.r-.04,c=Math.hypot(n-zn.creel.f,o-zn.creel.r),a=Math.hypot(n-zn.kit.f,o-zn.kit.r),l=Math.max(Math.abs(n-ft.f)-ft.halfF,Math.abs(o-ft.r)-ft.halfR),d=Ar(n,o,Qt.f,-Qt.r,Qt.f,Qt.r)-Qt.w;return{things:Math.min(r,c-Yo.creel.w/2-.02,l),feet:d,edge:Math.min(r-.75,Ar(n,o,Qt.f,0,Sa.f,Sa.r)-Sa.w,c-.6,a-.8,l-.28,Ar(n,o,-2.55,.32,-.08,.58)-.24)}}function Uv(e,t){let n=Ar(e,t,Qt.f,-Qt.r,Qt.f,Qt.r)-Qt.w,o=Ar(e,t,-.21,.55,2.3,-.09)-.18,r=Ar(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var $v="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",bd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",Sd="// STATION_ROOT_SCALE";function Md({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(b,y,s)=>new Q(Qe.x+b,y,Qe.z+s),c=[],l=Math.ceil((xn.x1-xn.x0)/.5),d=Math.ceil((xn.z1-xn.z0)/.5),f=Array.from({length:l*d},()=>[]),p=(b,y)=>[Math.floor((b-xn.x0)/.5),Math.floor((y-xn.z0)/.5)];function i(b){let y=b.geometry.attributes.position,s=b.geometry.index;if(!y)return;b.updateWorldMatrix(!0,!1);let E=[new Q,new Q,new Q],k=s?s.count:y.count;for(let S=0;S<k;S+=3){for(let P=0;P<3;P++)E[P].fromBufferAttribute(y,s?s.getX(S+P):S+P).applyMatrix4(b.matrixWorld);let T=Math.min(E[0].x,E[1].x,E[2].x),R=Math.max(E[0].x,E[1].x,E[2].x),D=Math.min(E[0].z,E[1].z,E[2].z),B=Math.max(E[0].z,E[1].z,E[2].z);if(R<xn.x0||T>xn.x1||B<xn.z0||D>xn.z1)continue;let L=c.length;c.push(E.map(P=>[P.x,P.y,P.z]));let[A,_]=p(T,D),[H,C]=p(R,B);for(let P=Math.max(0,A);P<=Math.min(l-1,H);P++)for(let q=Math.max(0,_);q<=Math.min(d-1,C);q++)f[q*l+P].push(L)}}function m(b,y,s=!1){let[E,k]=p(b,y);if(E<0||k<0||E>=l||k>=d)return s?n:null;let S=-1/0,T=1/0,R=n;for(let D of f[k*l+E]){let[B,L,A]=c[D],_=(L[2]-A[2])*(B[0]-A[0])+(A[0]-L[0])*(B[2]-A[2]);if(Math.abs(_)>1e-12){let H=((L[2]-A[2])*(b-A[0])+(A[0]-L[0])*(y-A[2]))/_,C=((A[2]-B[2])*(b-A[0])+(B[0]-A[0])*(y-A[2]))/_,P=1-H-C;H>=-1e-6&&C>=-1e-6&&P>=-1e-6&&(S=Math.max(S,H*B[1]+C*L[1]+P*A[1]))}if(s)for(let H of c[D]){let C=(H[0]-b)**2+(H[2]-y)**2;C<T&&(T=C,R=H[1])}}return S>-1/0?S:s?R:null}let u=(b,y)=>m(b,y,!0),h=(b,y=16777215)=>{let s=new Et({map:b,color:y,side:Ye,fog:!0});return t(s),s},x=(b,y)=>{let s=[],E=[],k=[],S=[],T=new Q,R=new Kr;for(let A of y)A.updateMatrixWorld(!0),A.traverse(_=>{if(!_.isMesh)return;let{position:H,normal:C,color:P}=_.geometry.attributes,q=s.length/3,Z=_.material.color;R.getNormalMatrix(_.matrixWorld);for(let X=0;X<H.count;X++)s.push(...T.fromBufferAttribute(H,X).applyMatrix4(_.matrixWorld)),E.push(...T.fromBufferAttribute(C,X).applyMatrix3(R).normalize()),k.push(Z.r*(P?P.getX(X):1),Z.g*(P?P.getY(X):1),Z.b*(P?P.getZ(X):1));for(let X of _.geometry.index.array)S.push(q+X);_.geometry.dispose()});let D=new Ze;D.setIndex(S),D.setAttribute("position",new $e(s,3)),D.setAttribute("normal",new $e(E,3)),D.setAttribute("color",new $e(k,3));let B=h(null);B.vertexColors=!0;let L=new Le(D,B);return L.name=b,L},v=new Do;v.name="fishing_station";async function z(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let b=mf((_,H)=>u(Qe.x+_,Qe.z+H),n);v.add(g.seat=wd(Qe,b,t,(_,H)=>u(Qe.x+_,Qe.z+H),o));let y=vf(g.finish);y.draw((_,H)=>{let C=b.rod.at(_);return H.set(Qe.x+C.f,C.y,Qe.z+C.r)});let s=[[.1,.03],...hf.map(_=>[_,pf(_)+.004])].map(([_,H])=>{let C=b.rod.at(_);return r(C.f,C.y-H,C.r)}),E=new D1(new Ze().setFromPoints([...s,...b.line.pts.map(_=>r(_.f,_.y,_.r))]),new H1({color:15920868,transparent:!0,opacity:.8,fog:!0})),k=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),S=new Q;E.onBeforeRender=(_,H,C)=>{E.material.opacity=Gv(S.setFromMatrixPosition(C.matrixWorld).distanceTo(k))};let T=new Le(df(12),new Et({color:16777215})),R=b.line.pts[1];T.scale.setScalar(Q0),T.position.copy(r(R.f,R.y-uf*Q0,R.r));let D=y.group.children[0];y.group.remove(D);let B=x("rod_fittings",[y.group,T]);for(let _ of[D,B])_.castShadow=!0;D.frustumCulled=!0,v.add(D,B,E),g.resting=[D,B,E];let L=[],A=[];for(let _ of c){let H=_.map(C=>Uv(C[0]-Qe.x,C[2]-Qe.z));if(!(Math.max(...H)<.01&&!_.some(C=>Math.abs(C[0]-Qe.x)<2.2&&Math.abs(C[2]-Qe.z)<2.1)))for(let C=0;C<3;C++)L.push(_[C][0],_[C][1]+.012,_[C][2]),A.push(H[C])}if(L.length){let _=new Ze;_.setAttribute("position",new $e(L,3)),_.setAttribute("aWorn",new $e(A,1)),_.computeVertexNormals();let H=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(H);let C=H.onBeforeCompile,P=H.customProgramCacheKey.bind(H);H.onBeforeCompile=(Z,X)=>{C.call(H,Z,X),Z.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),Z.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+Z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Qe.x},${Qe.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${gs(ft)}) - vec2(${ft.halfF},${ft.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${gs(zn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},H.customProgramCacheKey=()=>P()+"|worn";let q=new Le(_,H);q.renderOrder=1,v.add(q)}return g.picnic=gd(Qe,u,b,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-u(Qe.x,Qe.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),b}function M(b,y=()=>null){let s=0,E=(S,T)=>{if(!S||S.userData.station)return;S.userData.station=!0;let R=S.onBeforeCompile,D=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(B,L)=>{R.call(S,B,L);for(let[A,_]of T){if(!B.vertexShader.includes(A)){console.warn("station: meadow anchor missing in",S.name||S.type,A);continue}B.vertexShader=B.vertexShader.replace(A,A+_)}B.vertexShader=Vv+B.vertexShader,T[0][0]===Sd&&B.fragmentShader?.includes("vEntryRest")&&(B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Qe.x}, ${Qe.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},S.customProgramCacheKey=()=>D()+"|station",S.needsUpdate=!0,s++},k=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(S=>{if(!S.isMesh)return;let T=S.material?.name||"";if(/blade/i.test(T))for(let R of[S.material,y(S.material)])E(R,[[Sd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[$v," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(T)&&(E(S.material,[[bd,k]]),E(S.customDepthMaterial,[[bd,k]]))}),s}let g={finish:{material:b=>new Et({...b,fog:!0}),light:t},sampleGround:i,build:z,clearMeadow:M,ground:u,turfAt:m,group:v,layout:null,resting:[],SEAT:Qe,footprint:{...Qe,rug:ft,creel:zn.creel}};return g}var Ed=`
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
`;var{sin:zd,cos:Pc,tan:jv,abs:Kv,min:Ii,max:Xv}=Math,St=(e,t,n)=>new Q(e,t,n),Ma=.3176,qi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),kd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Dn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},lr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Ot={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Bn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Yv=90,Zv=tr;function Td(e=St(1,1,1),t=!1,n=()=>Ot.foot){let{piece:o,bolt:r,mesh:c}=ea(e,t,Yv),a=St(1,0,0),l=St(0,Pc(Ma),-zd(Ma));qi.forEach((i,m)=>o(1+m,St(-i.l+.004*m,i.y,i.z),St(i.l-.003*m,i.y,i.z),St(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(u,h,x,v)=>{let z=v>.3?m<2:v<-.3?m>0:!1,M=(h+i.t)/(2*i.t);return(z?1-.72*Ii(1,M*1.8):1)*(h>0?.72:1)}})),kd.forEach((i,m)=>o(4+m,St(-i.l,i.y,i.z),St(i.l,i.y,i.z),l,i.w,i.t,{r:.014,rows:m?26:46,dark:(u,h,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let i of[-1,1]){let m=jv(Ma),u=h=>St(i*Dn.x,h,Dn.z0-m*1.013*h);o(i>0?7:8,u(Dn.y[0]),u(Dn.y[1]),a,Dn.w,Dn.t,{rows:14,r:.013,dark:(h,x,v,z,M)=>((Dn.y[0]+Dn.y[1])/2+v*Pc(Ma)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),o(i>0?9:10,St(i*lr.x,lr.y,lr.z[0]),St(i*lr.x,lr.y,lr.z[1]),a,lr.w,lr.t,{rows:8,dark:()=>.62}),Ot.z.forEach(([h,x],v)=>{let z=b=>St(i*Ot.x,b,h+x*(Ot.from-b)),M=()=>{let b=Ot.foot;for(let y=0;y<4;y++)b=Xv(Ot.foot-.6,Ii(Ot.foot,n(i*Ot.x,h+x*(Ot.from-b))-.05));return b},w=M(),g=z(Ot.top).distanceTo(z(w))/2;o(11+v*2+(i>0?0:1),z(Ot.top),z(w),a,Ot.w,Ot.t,{rows:8,r:.013,dark:(b,y,s)=>.66+.34*Ii(1,(s+g)/.1)})}),o(i>0?15:16,St(i*Bn.x,Bn.y,Bn.z[0]),St(i*Bn.x,Bn.y,Bn.z[1]),a,Bn.w,Bn.t,{rows:7,r:.01,caps:[0,0],dark:(h,x,v)=>.7+.3*Ii(1,(.2875-Kv(v)-.055)/.05)})}let d=0,f=St(0,zd(Ma),Pc(Ma));for(let i of[-1,1]){for(let[m,u]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of u)r(St(i*(.872+.006*Zv(d)),qi[m].y+qi[m].t-4e-4,qi[m].z+h),St(0,1,0),d++);kd.forEach((m,u)=>{for(let h of u<2?[-.055,.055]:[0])r(St(i*Dn.x,m.y,m.z).addScaledVector(l,h).addScaledVector(f,m.t-4e-4),f,d++)});for(let m of[-.288])for(let[u,h]of Ot.z)r(St(i*(Ot.x+Ot.w-4e-4),m,u+h*(Ot.from-m)),St(i,0,0),d++);for(let m of[-.119,.426])r(St(i*(Ot.x+Ot.w-4e-4),Bn.y,m),St(i,0,0),d++)}let p=c();return p.computeBoundingSphere(),p.boundingBox=new lt(St(-1.081,-.841,-.567),St(1.08,.839,.564)).applyMatrix4(new Pe().makeScale(1/e.x,1/e.y,1/e.z)),p}var _d=ta+`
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
  return max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),1.,far);
}
`;function Rd(e,t,n,o,r){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),c.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+_d+o+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Lr,sin:Ea,cos:Ad,pow:Ld,max:ys}=Math;function Hd(e){let t=0;for(let n=0;n<e.count;n++){if(Lr(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),c=ht.x[o<0?0:1],a=ht.z[r<0?0:1];Lr(o-c)>.17||Lr(r-a)>.13||(e.setX(n,c+(o<0?.082:-.082)),e.setZ(n,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Dd(e,t,n){let a=[],l=[],d=[];function f(h,x,v,z,M){let w=h*e*.5,g=x*n*.5,b=Lr(w),y=Lr(g),s=.082,E=ys(0,b-e*.5+s),k=ys(0,y-n*.5+s),S=1-s/ys(s,Math.sqrt(E*E+k*k)),T=Math.exp(-10*(w-.034)*(w-.034)),R=Ld(ys(0,x),6),D=(Z,X)=>ys(0,1-Lr(w-Z)/X),B=R*(.023*D(-.49,.094)+.012*D(-.254,.042)+.027*D(.49,.061)+.009*D(.394,.092)),L=.0029*Ea(17*w+7*g)+.002*Ea(4*w-22*g+.7),A=Ld(Lr(h),6),_=t*.5-z+L-.007*T-.003*R-B*M,H=.0023*Ad(32*w+3*g)+.003*Ea(12*w+7*g),C=w-h*(v+E*S)-h*A*(.006+.008*Ad(14*g)+.002*Ea(19*g+_*74)),P=g-x*(v+k*S)-R*(.006+.01*T+H+B*M*.69);a.push(C,_,P);let q=(.94+.027*Ea(16*w+3*x)+.034*Ea(3*w-8*g)+T*.106)*(1-.27*B/.024)*(1+.092*M);return l.push(.52*q,.437*q,.32*q),a.length/3-1}for(let h=0;h<=16;h++)for(let x=0;x<=36;x++){let v=f(2*x/36-1,2*h/16-1,.034,0,0);!x||!h||(x===1&&h===1||x===36&&h===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let p=[];for(let h=0;h<36;h++)p.push(h);for(let h=0;h<16;h++)p.push(h*37+36);for(let h=36;h>0;h--)p.push(592+h);for(let h=16;h>0;h--)p.push(h*37);let i=p;for(let[h,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let z=p.map(M=>f(2*(M%37)/36-1,2*Math.floor(M/37)/16-1,h,x,v));for(let M=0;M<z.length;M++){let w=(M+1)%z.length;d.push(i[M],i[w],z[M],i[w],z[w],z[M])}i=z}let m=f(0,0,0,t,0);for(let h=0;h<i.length;h++)d.push(i[h],i[(h+1)%i.length],m);let u=new Ze;return u.setAttribute("position",new $e(a,3)),u.setAttribute("color",new $e(l,3)),u.setIndex(d),u.computeVertexNormals(),u}function Bd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=Xo(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Cd=`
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
}`;var Qv=`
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
}`,Jv=`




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
}`;function Gi(e,t,n,o,r,c=null,a=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a&&(l.uniforms.uTimber=Jn(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+oa+er+Cd+Jv+Qv+`varying vec3 vPlank;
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
        }`)),a&&(l.uniforms.uGardenBrush=Xo()),c&&(l.uniforms.uSillFlowerDetail={value:c},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${c?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!c+"-"+a}var e5=`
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
`;function Pd(e,t,n,o){let r=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||fu(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),a.vertexShader=e5+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var za=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Hr=16,Jo={rect:{value:Array.from({length:Hr},()=>new Tt(0,0,-1,-1))},no:{value:new Float32Array(Hr)},span:{value:Array.from({length:4},()=>new Re(0,0))},kind:{value:new Float32Array(Hr)},n:0},ws=[];function Wd(e,t=!1,n=-3.52,o=1.47){if(Jo.n>=Hr)return;let r=e.max.x-e.min.x,c=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:Jo.n++};c<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>n?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<o?2:3),ws.push(a),ws.sort((l,d)=>l.wall-d.wall||l.no-d.no),ws.forEach((l,d)=>{Jo.rect.value[d].fromArray(l.rect),Jo.kind.value[d]=l.kind,Jo.no.value[d]=l.no}),Jo.span.value.forEach((l,d)=>l.set(ws.filter(f=>f.wall<d).length,ws.filter(f=>f.wall<=d).length))}var Fd=`uniform vec4 uHwOpen[${Hr}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Hr}], uHwOpenKind[${Hr}];
`,Nd=`{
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
}`,Od=`{

  float tile=1.-smoothstep(.25,.80,length(fwidth(vec2((u+5.246)/.2685,vRoofLocal.y/.377))));
  #ifdef USE_MAP
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  outgoingLight*=mix(vec3(1.),softPic(map,vMapUv,5.).rgb*diffuse/max(baseTile,vec3(.018)),1.-.25*tile);
  #endif
}`,Id=`{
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
}`,qd=`{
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
}`;var{sin:Wc,cos:Fc,PI:t5,floor:Vi}=Math,o5=[[-1.7015,-3.519],[5.169,-3.519]],Gd=.212,n5=(e,t,n)=>{let o=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1440662683);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},Nc=(e,t,n)=>{let o=Vi(e),r=Vi(t),c=Vi(n),a=i=>i*i*(3-2*i),l=a(e-o),d=a(t-r),f=a(n-c),p=0;for(let i=0;i<8;i++)p+=n5(o+(i&1),r+(i>>1&1),c+(i>>2))*(i&1?l:1-l)*(i&2?d:1-d)*(i&4?f:1-f);return p-.5},Vd=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Gd,.012,0],[9.12,Gd,.012,0]];function Ud(e=!1){let t=e?2:5,n=e?2:3,o=e?Vd.filter((p,i)=>![1,3,5,8,10,11,13,19].includes(i)):Vd,r=4*(t+n),c=[],a=[],l=[];o5.forEach(([p,i],m)=>{let u=c.length/3,h=m?-.01:.012;o.forEach(([x,v,z,M],w)=>{for(let g=0;g<=r;g++){let b=Vi(g%r/(t+n)),y=g%r%(t+n),s=v-z,E,k;if(y<t)E=v,k=-s+2*s*y/t;else{let H=(y-t)/n*t5/2;E=s+z*Fc(H),k=s+z*Wc(H)}let[S,T]=[[E,k],[-k,E],[-E,-k],[k,-E]][b],R=x>9.15,D=y>=t||y===0?.55:1,B=1+M*(1.5*Nc(S*3.1+7*m,x*2.3,T*3.1+5)+1*Nc(S*9+3,x*7,T*9+11*m))/v*D,L=R?(.008*S/v*(m?1:-1)+.005*T/v)*(v>.3?1:Math.max(0,(v-.215)/.085))*(x>9.2?1:.55)+(v>.25?.01*Nc(S*6,3+m,T*6)-.004:0):0,A=h*(R?-1.3:1);if(S*=B,T*=B,c.push(p+S*Fc(A)-T*Wc(A),x+L,i+T*Fc(A)+S*Wc(A)),a.push(.13+.37*m+(b%2?.22:0)+.24*k,.1+.4*(x-7.7)),!w||g===r)continue;let _=u+w*(r+1)+g;l.push(_-r-1,_,_+1,_-r-1,_+1,_-r)}})});let d=new Ze;d.setAttribute("position",new be(new Float32Array(c),3)),d.setAttribute("uv",new be(new Float32Array(a),2)),d.setIndex(l),d.computeVertexNormals();let f=d.attributes.normal;for(let p=0;p<f.count;p+=r+1){let i=p,m=p+r,u=[f.getX(i)+f.getX(m),f.getY(i)+f.getY(m),f.getZ(i)+f.getZ(m)],h=Math.hypot(...u)||1;for(let x of[i,m])f.setXYZ(x,u[0]/h,u[1]/h,u[2]/h)}return d.setAttribute("color",new be(new Uint8Array(f.count*4).fill(255),4,!0)),d.computeBoundingBox(),d.computeBoundingSphere(),d}var $d=`
uniform sampler2D uTrowelTile; uniform float uTrowelOn;
vec3 stackLime(vec3 p, vec3 n, vec3 key, float lit, float far) {
  float second = step(1.7, p.x); vec2 d = p.xz - vec2(mix(-1.7015, 5.169, second), -3.519); float top = smoothstep(.55, .85, n.y), wide = max(abs(d.x), abs(d.y)); vec3 flue = mix(vec3(.15, .13, .125), vec3(1.), smoothstep(.214, .236, wide));
  float on = uTrowelOn * (1. - smoothstep(17., 32., far)); if (on <= 0.) return flue;
  float least = min(abs(d.x), abs(d.y)), face = step(abs(d.x), abs(d.y));
  vec2 at = mix(vec2(mix(d.y, d.x + 1.3, face) + 2.7 * second, p.y), d + 4.1, step(.5, top)); vec4 w = texture2D(uTrowelTile, at / 1.7);
  vec3 c = vec3(1. + clamp(-dot((w.rg - .5) * 2.2, mix(vec2(.2, .7), vec2(.55, .55), lit)), -.24, .22) + .30 * (w.b - .5) + .24 * (w.a - .5)); c *= mix(vec3(.97, .99, 1.05), vec3(1.03, 1.005, .95), w.b);
  float edge = smoothstep(.055, .012, wide - least) * (1. - top), rub = smoothstep(.34, .70, .55 * w.b + .45 * hwNoise(vec2(p.y * 6.3, 3. * second + sign(d.x) + 2. * sign(d.y)))); c *= 1. + .20 * edge * rub;
  float run = .6 * hwNoise(vec2(at.x * 13. + .5 * sin(p.y * 5. + at.x * 3.), 2. + p.y * .6)) + .4 * hwNoise(vec2(at.x * 41., p.y * 1.7)), under = 1. - smoothstep(.02, .10, 9.06 - p.y), stain = smoothstep(.50, .82, run) * smoothstep(8.10 + .7 * hwNoise(vec2(at.x * 9., 9.)), 9.05, p.y) * (1. - top);
  c *= mix(vec3(1.), vec3(.60, .575, .56), .62 * stain); c *= 1. - .22 * under * step(p.y, 9.045);
  float mouth = 1. - smoothstep(.235, .40, wide + .07 * (hwNoise(d * 17. + 5.) - .5)); c *= mix(vec3(1.), vec3(.40, .375, .37), .80 * mouth * top);
  float rain = smoothstep(.55, .9, hwNoise(vec2(at.x * 4.1 + 7., p.y * .8))) * (1. - smoothstep(8.0, 8.7, p.y)); c *= mix(vec3(1.), vec3(1.08, 1.065, 1.03), rain * (1. - top));
  return mix(vec3(1.), c, on) * flue;
}
`;var jd=Eo.has("house");function Kd(e,t,n,o,r,c,a=!1){let l=d=>new t.Color(...d.map(f=>f/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:ls.tile,uTrowelOn:ls.on,uChimneySun:n,uChimneyLive:c,uChimneyLit:{value:l(a?[103,106,98]:jd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:jd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+za+(a?"":$d)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":qd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Xd=`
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
`;var To={half:55,near:200,far:700},Yd={tan:.012,max:.5},Ui=e=>e.toFixed(4),bs="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Qd=`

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
 float shK=4096./uShSize.x,texM=${Ui(2*To.half)}/uShSize.x,rFar=${Ui(Yd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ui(To.far-To.near)}*${Ui(Yd.tan)}/texM;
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
`,uo=or+mi+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Qd}vec3 sceneShadeTint(float lit){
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
`,r5=`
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
`,a5=`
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
`,Zd="vec3(.97815,0.,.20791)",Ss=`
#ifdef SHADE_AT_POINTS
${or}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Qd}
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
`;function _o(e,t,n,o,{wind:r=!1,turf:c=!1,glass:a=!1,roof:l=!1,bark:d=!1,soft:f=!1,stiff:p=!1,skim:i=!1,trim:m=!1,leafy:u=!1,low:h=!1,houseCentre:x=null,bank:v=null,ground:z=null}={}){let M=!!e.userData.glints,w=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{w(b),(c||d||m)&&(b.uniforms.uGardenBrush=Xo()),l&&(b.uniforms.uLimeTile=Qr.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),m&&(b.uniforms.uHouseCentre={value:x},b.uniforms.uTimber=Jn()),c&&z&&Object.assign(b.uniforms,z.uniforms),c&&z&&v&&Object.assign(b.uniforms,{uSea:v.level,uBankTime:v.time});let y=i&&v;y&&Object.assign(b.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let s=c&&z&&!r;b.vertexShader=(s?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+bs+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${p?"+uSceneSun*.9":""},1.);`}
   ${s?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(p||i)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),d&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+r5+a5+Au+b.fragmentShader,b.uniforms.uBarkTile=cs.tile,b.uniforms.uBarkOn=cs.on);let E=c&&z?`uniform mat4 uShMatrix;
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
`:"",k=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",S=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${c||d||u||M?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${c&&z?"apronShadow(vSceneGround)":i?"timberShadow()":d||p?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${c?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${c&&z?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${c&&z&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:f?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Zd})*sign(dot(sceneKey,${Zd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:u?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${h?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${h?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${c?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${c?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${c&&z?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${Eo.has("house")?Od:""}

    ${Id}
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
   ${y?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,T=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?er+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+xi+za+hi+$1:"")+`
`+uo+(c&&z?kn:"")+(c&&z&&v?of:"")+(y?Xd:"")+E+k+b.fragmentShader.replace(T,S+T)},e.customProgramCacheKey=()=>g()+"-scene-light-v713b-"+(l?"hw-":"")+(p?"stiff-":"")+(i?"skim-":"")+(u?"leafy-":"")+(h?"low-":"")+(M?"glints-":"")+[r,c,a,l,d,f,m,!!z,!!(c&&z&&v)].join("-"),e.needsUpdate=!0}function Jd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var $i=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,e2=uo.slice(uo.indexOf("vec3 sceneTurfTint("),uo.indexOf("float sceneFacing("));function t2(e,t,n,o,r){let c=[],a=[],l=[],d=[],f=[-1,1],p=2477,i=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;function m(u,h){let x=Q1(u,h),v=zf(u,h);if(x>.46||i()+.92*x>1.13*v-.28||na(u,h,n,o)<.63)return;let z=e(u-.18,h)-e(u+.18,h),M=e(u,h-.18)-e(u,h+.18),w=Math.atan2(M,z),g=w+.8*(i()-.5),b=Math.cos(w),y=Math.sin(w),s=.62+.25*v+.36*i(),E=new Oe(6260064),k=new Oe(13752944).lerp(new Oe(10009956),i());for(let S=0;S<4;S++){let T=g+(S-1.5)*.69+.46*(i()-.5),R=Math.cos(T),D=Math.sin(T),B=(i()-.5)*.11,L=.039+.043*(S%2),A=u-b*L-y*B,_=h-y*L+b*B,H=e(A,_)-.017,C=s*(.094+.097*i()),P=s*(.154+.184*i()),q=s*(.009+.007*i()),Z=(.95+.2*i())*C,X=Math.min(.57,Math.sqrt(2.2*Z)),ne=k.clone().multiplyScalar(.85+.32*i()),te=E.clone().lerp(ne,.26),V=E.clone().lerp(ne,.61),re=c.length/3,Y=S%2?.6:-.6,ee=(F,J,O,j,N)=>{let K=O+Y*F*(1-N)*.28;c.push(A+R*F-D*K,H+J+Y*O,_+D*F+R*K);let U=O<0?.89:1.06;a.push(j.r*U,j.g*U,j.b),l.push(A,H,_,N*X)};for(let F of f)ee(0,0,F*q*.12,E,0);for(let F of f)ee(.23*P,.41*C,F*q*.89,te,.33);for(let F of f)ee(.56*P,.755*C,F*q*.53,V,.66);ee(P,Z,0,ne,1);for(let F=re;F<re+4;F+=2)d.push(F,F+2,F+1,F+1,F+2,F+3);d.push(re+4,re+6,re+5)}}if(r){let{N:u,x0:h,z0:x,cw:v,ch:z,h:M}=r,w=.0225;for(let g=0;g<u-1;g++)for(let b=0;b<u-1;b++){let y=b+u*g,s=M[y],E=M[y+1],k=M[y+u],S=h+(b+.5)*v,T=x+(g+.5)*z;s<w!=E<w&&m(S+v*(w-s)/(E-s),T),s<w!=k<w&&m(S,T+z*(w-s)/(k-s))}}return Ms(c,a,l,d,t,"path_grass")}function Ms(e,t,n,o,r,c,a=null){let l=new Ze;l.setAttribute("position",new $e(e,3)),l.setAttribute("color",new $e(t,3)),l.setAttribute("baseAndT",new $e(n,4)),l.setIndex(o);let d=new Float32Array(e.length);for(let i=1;i<d.length;i+=3)d[i]=1;l.setAttribute("normal",new be(d,3));let f=new Et({side:Ye,vertexColors:!0});f.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",f.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let p=new Le(l,f);return p.name=c,p}var{sin:Cn,cos:Dr,PI:o2,hypot:s5,sqrt:i5}=Math,Oc=2*o2,c5=[9,17],l5=[6,18],f5=[[0,.16,1,-.08,.24],[0,.27,-1,-.08,.22],[0,.4,1,-.1,.32],[0,.43,1,.02,.2],[0,.6,-1,-.1,.3],[0,.73,1,-.08,.26],[0,.84,-1,-.06,.24],[1,.16,-1,.02,.22],[1,.36,1,.02,.26],[1,.4,1,.04,.16],[1,.62,-1,.02,.24],[1,.8,1,.02,.22]];function u5([e,t,n,o]){let r=e?bf:wf,c=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[c],l=r[c+1],d=s5(l[0]-a[0],l[1]-a[1])||1,f=n*(xf(t*18,e)*.92+.2+o);return[a[0]-(l[1]-a[1])/d*f,a[1]+(l[0]-a[0])/d*f]}var Ic=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function n2(e,t,n=()=>!1,o=!1){let r=764,c=()=>{r=r+1831565813|0;let h=Math.imul(r^r>>>15,1|r);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296},a=[],l=[],d=[],f=[],p=(h,x,v,z,M,w)=>(a.push(h,x,v),l.push(...z),d.push(...M,w),a.length/3-1),i=0,m=0;for(let h of f5){let[x,v]=u5(h),z=h[4],M=Math.round(z*z*(o?520:1050));for(let w=0;w<M;w++){let g=i5((w+.5)/M),b=w*2.39996+.5*c(),y=1+.22*Cn(3*b+x)+.12*Cn(5*b+v),s=x+z*g*y*Dr(b)*1.2,E=v+z*g*y*Cn(b),k=e(s,E);if(k==null||k<.1||n(s,E,.06))continue;let S=g<.8&&c()<.035,T=(S?.12:.02+.058*(1-g*g))*(.8+.4*c()),R=[s,k,E],D=c()*Oc,B=.86+.28*c(),L=c()<.1?1:0,A=.035*Dr(D),_=.035*Cn(D),H=s+A,C=k+T,P=E+_,q=p(s-.0022*Cn(D),k-.01,E+.0022*Dr(D),[.05,.11,.035],R,0),Z=p(s+.0022*Cn(D),k-.01,E-.0022*Dr(D),[.05,.11,.035],R,0),X=p(H,C,P,[.17,.3,.09],R,.5);if(f.push(q,Z,X),S){m++;let ee=.0125,F=3,J=7,O=a.length/3;for(let j=0;j<=F;j++)for(let N=0;N<J;N++){let K=j/F*o2*.92,U=N/J*Oc+j*.45,W=ee*Cn(K+.06)*(1+.2*((N+j)%2)),$=j/F;p(H+W*Dr(U),C+ee*(1-Dr(K))-.004,P+W*Cn(U),[.52+.28*$,.42+.32*$,.36+.26*$],R,.5)}for(let j=0;j<F;j++)for(let N=0;N<J;N++){let K=O+j*J+N,U=O+j*J+(N+1)%J;f.push(K,U,K+J,U,U+J,K+J)}continue}i++;let ne=(.036+.017*c())*(1-.18*g),te=.1+.22*c(),V=[.145*B,.265*B,.052*B],re=[(.262+.07*L)*B,.425*B,(.09-.02*L)*B],Y=[.42*B,.54*B,.22*B];for(let ee=0;ee<3;ee++){let F=D+ee/3*Oc+.12*(c()-.5),J=Dr(F),O=Cn(F),j=(U,W,$,oe)=>p(H+ne*(J*W-O*U),C+ne*$,P+ne*(O*W+J*U),oe,R,.5),N=a.length/3,K=j(0,.52,te*.52-.1,Y);for(let[U,W]of Ic)j(U,W,te*W+.22*Math.abs(U)-.16*W*W,W<.05?V:re);for(let U=0;U<Ic.length;U++)f.push(K,N+1+U,N+1+(U+1)%Ic.length)}}}let u=Ms(a,l,d,f,t,"path_clover",o?l5:c5);return u.userData.leaves=i,u.userData.heads=m,u}var ur={x:-7.86,z:-19.78,half:[.622,2.778]};function d5(e,t){let n=e-ur.x,o=t-ur.z;return Math.hypot(Yi(0,mr(.849*n+.529*o)-ur.half[0]),Yi(0,mr(.529*n-.849*o)-ur.half[1]))}function m5(e,t,n){let o=d5(e,t),r=dr(1,Yi(0,(n-.036)/.014));if(o<.01||o>.72||!r)return 0;for(let[c,a]of Sf)if((e-c)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*dr(1,o/.45))}var{min:dr,max:Yi,abs:mr,sin:Br,cos:fr,sqrt:ji,PI:Ki}=Math,h5=.62;function r2(e,t){return mr(e-Tn.x)<Tn.w/2+.2&&t>0||mr(e-1.466)<1.16&&t<-7?0:t>0&&dr(mr(e+1.921),mr(e-5.838))<.62?.55:1}var Xi=[new Oe(6063680),new Oe(10011234)],qc=[new Oe(7310652),new Oe(11979872)],p5=[new Oe(6457918),new Oe(9942611)],v5=[new Oe(9075524),new Oe(15519882)],x5=[28,44];function Es(e,t){let n=[],o=[],r=[],c=[],a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function l(f,p,i,m,u,h,x,v,[z,M],w){let g=n.length/3,b=-u,y=m,s=.86+.28*a(),E=(T,R)=>{let D=v*T*T,B=x*R*(T<.01?.45:1),L=z.clone().lerp(M,T**1.2);n.push(f+m*D+b*B,p+h*T*(1-.13*T*v/h),i+u*D+y*B);let A=s*(R<0?.9:1.05)*(.78+.22*dr(1,T*2.4));o.push(L.r*A,L.g*A,L.b*A),r.push(f,p,i,T*w)},k=t?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[T,R]of k)E(T,-R),E(T,R);E(1,0);let S=g+k.length*2-2;for(let T=g;T<S;T+=2)c.push(T,T+2,T+1,T+1,T+2,T+3);c.push(S,S+2,S+1)}return{rand:a,blade:l,sown:(f,p,i=t?x5:null)=>{let m=Ms(n,o,r,c,f,p,i),u=m.geometry.index;return m.userData.lod={near:u,far:new be(new u.array.constructor(0),1),on:"near"},m}}}function a2(e,t,n,o=!1,r=!1,c=[]){let a=new Pe().fromArray(n).invert(),l=new Q,d=new Q,{rand:f,blade:p,sown:i}=Es(4127,o),{x:[m,u],z:[h,x]}=ht;for(let[v,z,M,w,g,b,y]of[[m,x,1,0,0,1,u-m],[m,h,1,0,0,-1,u-m],[m,h,0,1,-1,0,x-h],[u,h,0,1,1,0,x-h]])for(let s=-.04;s<y+.04;s+=.06+.085*f()){let E=.5+.5*Br(s*2.1+v*3+z)*fr(s*.83+z*2+1),k=.015+.1*f()*f(),S=v+M*s+g*k,T=z+w*s+b*k,R=r2(S,T),D=f()>.34+.8*E,B=f()<.13,L=f()<.1,A=f();if(!R)continue;l.set(S,0,T).applyMatrix4(a);let _=e(l.x,l.z)+J0(l.x,e(l.x,l.z),l.z,n)-.03,H=D?.1+.07*f():R*(.17+.28*E*(.45+.55*f())),C=o||D?3:B?4:5;for(let P=0;P<C;P++){let q=((P+.5)/C-.5)*Ki*.92+(f()-.5)*.35,Z=g*fr(q)+M*Br(q),X=b*fr(q)+w*Br(q);d.set(Z,0,X).transformDirection(a);let ne=L&&P===1,te=H*(ne?1.45:.62+.55*f())*(B?.62:1),V=ne?.0045:B?.03+.014*f():.014+.013*f();p(l.x+(f()-.5)*.05*d.z,_,l.z-(f()-.5)*.05*d.x,d.x,d.z,te,V*(o?B?.8:1.25:1),te*(ne?.22:B?.95:.34+.5*f()),ne?v5:A+.3*f()>.58?qc:Xi,dr(.42,ji(Yi(.02,te))*.62))}}for(let[v,z,M,w,g,b,y]of[[m,x,1,0,0,1,u-m],[m,h,1,0,0,-1,u-m],[m,h,0,1,-1,0,x-h],[u,h,0,1,1,0,x-h]]){let s=Math.round(y*(o?30:34));for(let E=0;E<s;E++){let k=-.5+(y+1)*f(),S=.1+h5*f(),T=v+M*k+g*S,R=z+w*k+b*S,D=2*Ki*f(),B=f(),L=f(),A=f();if(!r2(T,R)||b>0&&mr(T-Tn.x)<Tn.w/2+.4+.5*S||b<0&&mr(T-1.466)<1.3)continue;l.set(T,0,R).applyMatrix4(a);let _=e(l.x,l.z),H=_+J0(l.x,_,l.z,n)-.03,C=(.13+.17*L)*(.7+.55*S);d.set(fr(D),0,Br(D)),p(l.x,H,l.z,d.x,d.z,C,(.015+.014*L)*(o?1.4:1),C*(.25+.45*A),B>.55?qc:Xi,dr(.42,ji(C)*.62))}}if(r)for(let v=0,z=o?2600:4200;v<z;v++){let M=(2*f()-1)*(ur.half[0]+.8),w=(2*f()-1)*(ur.half[1]+.8),g=ur.x+.849*M+.529*w,b=ur.z+.529*M-.849*w,y=2*Ki*f(),s=f(),E=f(),k=f(),S=e(g,b),T=m5(g,b,S);if(!T)continue;let R=T*(.1+.12*E);p(g,S-.012,b,fr(y),Br(y),R,(.0036+.0036*E)*(o?1.4:1),R*(.25+.5*k),s>.5?p5:Xi,dr(.42,ji(R)*.62))}for(let[v,,z]of c)for(let M=0,w=o?30:46;M<w;M++){let g=2*Ki*(M+f())/w,b=.08+.115*f()*f(),y=v+b*fr(g),s=z+b*Br(g),E=(.07+.12*f())*(1.1-1.6*(b-.08))*(.88+.24*fr(g-3.6)),k=f();p(y,e(y,s)-.03,s,fr(g+.5*(f()-.5)),Br(g+.5*(f()-.5)),E,(.004+.004*f())*(o?1.25:1),E*(.22+.5*f()),k>.55?qc:Xi,dr(.42,ji(E)*.62))}return i(t,"wall_grass")}var{hypot:zs,min:ka,max:ks,sqrt:g5}=Math,s2=[.866,.5],y5=[12,20],w5=[new Oe(6719546),new Oe(11848792)],b5=[new Oe(4154934),new Oe(8234579)],S5=[new Oe(8747584),new Oe(14206592)];function M5(e,t,n,o=.045){let r=[],c=new Float32Array(e.length/3).fill(NaN),a=d=>{if(c[d]!==c[d]){let f=e[d*3+1];c[d]=f>Bo[1]+1.2?9:f-(n(e[d*3],e[d*3+2])??f-9)}return c[d]},l=0;for(let d=0;d<t.length;d+=3){let f=[t[d],t[d+1],t[d+2]],p=f.map(a);if(ka(...p)>.012||ks(...p)<.012)continue;let i=[];for(let b=0;b<3;b++){let y=f[b],s=f[(b+1)%3],E=p[b]-.012,k=p[(b+1)%3]-.012;if(E<0==k<0)continue;let S=E/(E-k);i.push([0,1,2].map(T=>e[y*3+T]+S*(e[s*3+T]-e[y*3+T])))}if(i.length<2)continue;let[m,u,h]=f.map(b=>[e[b*3],e[b*3+1],e[b*3+2]]),x=u.map((b,y)=>b-m[y]),v=h.map((b,y)=>b-m[y]),z=x[1]*v[2]-x[2]*v[1],M=x[0]*v[1]-x[1]*v[0],w=zs(z,M);if(w<1e-9)continue;z/=w,M/=w;let g=zs(i[1][0]-i[0][0],i[1][2]-i[0][2]);for(l+=g;l>=o;l-=o){let b=g?ka(1,ks(0,1-l/g)):0;r.push([i[0][0]+b*(i[1][0]-i[0][0]),i[0][2]+b*(i[1][2]-i[0][2]),z,M])}}return r}function i2(e,t,n,o=!1){let{rand:r,blade:c,sown:a}=Es(8271,o),l=M5(e.geometry.attributes.position.array,e.geometry.index.array,t,o?.085:.042);for(let[f,p,i,m]of l){let u=zs(f-Bo[0],p-Bo[2]),h=ka(1,ks(0,(u-.75)/.8)),x=i*s2[0]+m*s2[1],v=1+(r()<.45+.55*h?1:0)+(r()<.55*h?1:0);if(!(r()<.26*(1-h)))for(let z=0;z<v;z++){let M=.004+.05*r()*r(),w=.05*(r()-.5),g=f+i*M-m*w,b=p+m*M+i*w,y=t(g,b);if(y==null)continue;let s=r()<.16+.34*h?-1:1,E=(r()-.5)*1.5,k=zs(s,E),S=(i*s-m*E)/k,T=(m*s+i*E)/k,R=(.06+.075*r()+.05*h*r())*(s<0?.85:1),D=(.0036+.0034*r())*(o?1.5:1);c(g,y-.012,b,S,T,R,D,R*(.3+.45*r()),r()<.05?S5:x+.5*(r()-.5)>.05?w5:b5,ka(.3,g5(R)*.5))}}let d=a(n,"root_grass",y5);return d.userData.points=l.length,d}function c2(e,t){let n=e.geometry.attributes.position,o=e.geometry.attributes.color;for(let r=0;r<n.count;r++){let c=n.getY(r);if(c>Bo[1]+.9)continue;let a=t(n.getX(r),n.getZ(r));if(a==null)continue;let l=ka(1,ks(0,(zs(n.getX(r)-Bo[0],n.getZ(r)-Bo[2])-.5)/.6));o.setW(r,ka(1,ks(0,(c-a)/(.13+.07*l))))}o.needsUpdate=!0}var f2=e=>[[8826192,13886588],[8102990,11850088]].map(([t,n])=>[new Oe(t).multiplyScalar(1+.5*e),new Oe(n).multiplyScalar(1+.7*e)]),E5=f2(1),z5=f2(.12),{min:l2,max:Gc,sin:k5,cos:T5,sqrt:_5,PI:R5}=Math,Ta={f:[-3.1,3.2],r:[-3.2,2.6]};function A5(e,t,n){let{things:o,feet:r,edge:c}=Oi(e,t),a=l2(1,Gc(0,(n-.07)/.1));return o<.015||c>.16||!a?0:a*(.66+.34*l2(1,Gc(0,(c+.3)/.55)))*(r<0?.55:1)}function u2(e,t,n=!1){let{rand:o,blade:r,sown:c}=Es(7841,!0),a=n?12500:24e3;for(let l=0;l<a;l++){let d=Qe.x+Ta.f[0]+(Ta.f[1]-Ta.f[0])*o(),f=Qe.z+Ta.r[0]+(Ta.r[1]-Ta.r[0])*o(),p=2*R5*o(),i=o(),m=o(),u=o(),h=o(),x=e(d,f),v=x==null?0:A5(d,f,x);if(!v||h>1.1-4*Gc(0,Oi(d,f).edge))continue;let z=v*(.065+.065*m);r(d,x-.006,f,T5(p),k5(p),z,(.004+.0036*m)*(n?1.6:1),z*(.22+.55*u),(Oi(d,f).edge<-.24+.16*h?E5:z5)[i>.45?0:1],.3*_5(z))}return c(t,"camp_grass")}var d2=`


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
`;var L5=Eo.has("house"),m2={front:4.24,rear:4.28};function h2(e,t,n,o,r,c,a){let l=f=>new t.Color(...f.map(p=>p/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:a,uLimeTile:Qr.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:Jo.rect,uHwOpenSpan:Jo.span,uHwOpenNo:Jo.no,uHwOpenKind:Jo.kind};e.onBeforeCompile=f=>{Object.assign(f.uniforms,d),f.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
      varying vec3 vPlasterWorld; varying vec3 vPlasterNormal; varying vec3 vPlasterLocal; varying float vWallAxis;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlasterWorld=(modelMatrix*vec4(position,1.0)).xyz;
      vPlasterLocal=vec3(position.x,-position.z,position.y);





      vWallAxis=abs(normal.x)>abs(normal.z) ? 1. : 0.;
      vQuietSide=(abs(normal.x)>.75 && position.x<uWearBounds.x+.10) ? 1. : 0.;
      vec3 wallNormal=abs(normal.x)>abs(normal.z) ? vec3(sign(normal.x),0.,0.) : vec3(0.,0.,sign(normal.z));
      if(abs(normal.y)>.9) wallNormal=vec3(0.,sign(normal.y),0.);
      vPlasterNormal=inverseTransformDirection(normalize(normalMatrix*wallNormal),viewMatrix);
      vec3 radial=vec3(vPlasterWorld.x-uPlasterCenter.x,0.,vPlasterWorld.z-uPlasterCenter.z);
      if(dot(vPlasterNormal,radial)<0.)vPlasterNormal=-vPlasterNormal;
      vShCoord=uShMatrix*vec4(vPlasterWorld,1.0);   // (the house's bend is added after this, web/src/main.js)`),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP


      vec4 paint=plasterPaint(map,vMapUv); float run=max(uGablePaint,step(.5,vWallAxis));
      if(run>0.) paint.rgb=mix(paint.rgb,mix(softPic(map,vMapUv,6.+2.5*uGablePaint).rgb,paint.rgb,.20),run);
      diffuseColor*=paint;
      #endif`),f.fragmentShader=`
      vec4 plasterPaint(sampler2D pigmentMap,vec2 uv){


        return texture2D(pigmentMap,uv);
      }
      uniform mat4 uShMatrix; vec4 plasterSh;
      uniform vec3 uPlasterCenter,uFrontLit,uPlasterLit,uPlasterShade,uRearShade,uPlasterMedian,uPlasterSun;
      uniform float uPlasterLive,uSideTextureStrength,uGablePaint; uniform vec3 uGableMedian; varying float vQuietSide; uniform vec4 uWearBounds; varying vec3 vPlasterWorld,vPlasterNormal,vPlasterLocal; varying float vWallAxis;
`+xi+hi+za+Fd+oa+d2+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+f.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Nd}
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
      ${L5?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${m2.rear},${m2.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var H5={z:.958,top:4.55},D5={z:.99,top:4.538};function p2({v:e,tri:t,grain:n}){let o=Qn[0],r=(o.x[0]+o.x[1])/2,c=9794382,a=7096885,l=(m,u,h,x,v)=>{t(m,u,h,v),t(m,h,x,v)};function d(m,u,h,x,v,z,M,w,g,b,y=!1){let s=S=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,R])=>{let D=T*v/2,B=R*z/2,L=m(u+D,h+B,x+S);return L.uv=y?[B+h,D+u+S,.8]:[D+u,B+h+S,.8],L}),E=s(0),k=s(M);n(S=>S.uv),l(...k,w),l(...E.slice().reverse(),g);for(let S=0;S<4;S++){let T=(S+1)%4;l(E[S],E[T],k[T],k[S],S===2?b:g)}n(null)}function f(m,u){let h=-6.91+.558*u,x=4.218,v=.683*u,z=(E,k=0)=>{let S=.043-k;return[m(h-S,x+k,E),m(h+S,x+k,E),m(h+S,x+.144,E),m(h-S,x+.144,E)]},M=z(.01),w=z(.244),g=z(.25,.005);for(let E of[0,1,3]){let k=(E+1)%4;n(S=>[S.z+v,(E?S.y:S.x)+.59*v,.8]),l(M[E],M[k],w[k],w[E],a),l(w[E],w[k],g[k],g[E],c)}let b=.33*Math.sin(u*2.64);n(E=>{let k=E.x-r-h,S=k/.038+b;return[v+1.6*k,.37*v+.87*(E.y-x)-.016*S*S,.9]});let y=g[0],s=g[3];for(let E=1;E<=4;E++){let k=g[0].clone().lerp(g[1],E/4),S=g[3].clone().lerp(g[2],E/4);l(y,k,S,s,c),y=k,s=S}n(null)}function p(){let m=(u,h,x)=>e(r+u,h,o.hinge[1]+x);for(let u=0;u<23;u++)f(m,u);i(e,H5)}function i(m,{z:u,top:h}){let x=-5.355,v=0;for(;x<8.285;){let z=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),M=h+.006*Math.sin(v*1.73),w=.004*Math.sin(v*3.1+.6);d(m,x+z/2,(M+h-.08)/2,u-.03+w,z+.001,M-h+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=z,v++}d(m,1.465,h-.041,u-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:p,rear:()=>i((m,u,h)=>e(2.93-m,u,-7.025-h),D5)}}function v2(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var Pn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},_a={v:.508,height:.056,run:.42};function x2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,c=new Set;for(let l=0;l<o.count;l+=3){let d=[o.getX(l),o.getX(l+1),o.getX(l+2)],f=d.every(p=>(t.getX(p)<-4.95||t.getX(p)>7.87)&&t.getY(p)>4.3&&n.getY(p)>.74&&n.getY(p)<.775);d.forEach(p=>(f?r:c).add(p))}let a=0;for(let l of r)if(!c.has(l)){let d=t.getX(l),f=t.getY(l),p=t.getZ(l),i=f+.8167*Math.abs(p+3.5125)-8.057,m=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(l,p*_a.run,_a.v+_a.height*Math.min(1,Math.max(0,m>.9?.5+i*3.2:m*.5))),a++}return{count:a,shared:r.size-a}}function g2(e){let{position:t,uv:n}=e.attributes,o=e.index,r=m=>{let u=t.getX(m),h=t.getY(m),x=t.getZ(m);return(u<Pn.x[0]||u>Pn.x[1])&&h>Pn.y[0]&&h<Pn.y[1]&&x>Pn.z[0]&&x<Pn.z[1]},c=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,a=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,l=new Set,d=new Set,f=0,p=0;for(let m=0;m<o.count;m+=3){let u=[o.getX(m),o.getX(m+1),o.getX(m+2)];if(u.every(c)){for(let x=1;x<3;x++)o.setX(m+x,u[0]);f++}if(u.every(a)){for(let x=1;x<3;x++)o.setX(m+x,u[0]);p++}let h=u.every(r)?l:d;u.forEach(x=>h.add(x))}let i=0;for(let m of l)if(!d.has(m)){let u=t.getX(m),h=t.getY(m),x=t.getZ(m);n.setXY(m,(u+x)*_a.run,_a.v+_a.height*(h-Pn.y[0])/(Pn.y[1]-Pn.y[0])),i++}return{count:i,shared:l.size-i,planks:f,ribbons:p}}function y2(e,t,n,o=[],r=!1){let c=(M,w,g)=>new e.Vector3(M,w,g),a=[],l=[],d=[],f=null;function p(M,w,g,b){let y=new e.Color(b);for(let s of[M,w,g])a.push(s.x,s.y,s.z),l.push(y.r,y.g,y.b),f?d.push(...f(s)):d.push(0,0,0)}function i(M,w,g,b){let y=w.clone().sub(M).normalize(),s=y.clone().cross(Math.abs(y.z)<.9?c(0,0,1):c(0,1,0)).normalize(),E=y.clone().cross(s),k=S=>s.clone().multiplyScalar(g*Math.cos(S*Math.PI/3)).addScaledVector(E,g*Math.sin(S*Math.PI/3));for(let S=0;S<6;S++){let T=k(S),R=k(S+1),D=M.clone().add(T),B=w.clone().add(T),L=M.clone().add(R),A=w.clone().add(R);p(D,L,B,b),p(L,A,B,b),p(w,B,A,b)}}function m(M){let w=new e.BufferGeometry;w.setAttribute("position",new e.Float32BufferAttribute(a,3)),w.setAttribute("color",new e.Float32BufferAttribute(l,3)),w.computeVertexNormals(),w.computeBoundingBox(),w.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});w.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=y=>{y.uniforms.uTimber=Jn(),y.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),y.fragmentShader=er+`varying vec3 vMill;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let b=new e.Mesh(w,g);return b.name=M,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,n.add(b),b}let u=M=>{let w=M.geometry.boundingBox;return w.max.x-w.min.x<w.max.z-w.min.z?"gable":w.min.z>-3.52?"front":"rear"},h=0;function x(M,w,g,{door:b,pair:y,wall:s,underEave:E,sunk:k=0}){let S=w/2,T=g/2,R=b?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function B(H,C,P,q,Z,X,ne,te=D){let V=Z/2,re=Math.min(.011,V*.42),Y=[[-V,X],[-V,ne-re],[-V+re,ne],[V-re,ne],[V,ne-re],[V,X]],ee=++h*.381;function F(j){return Y.map(([N,K])=>{let U=H?M(C+N,P+j,K):M(C+j,P+N,K);return U.boardUV=[j+ee,N+K*.46+ee*.37,1],U})}let J=F((H?-1:1)*q/2),O=F((H?1:-1)*q/2);f=j=>j.boardUV;for(let j=0;j<5;j++)p(J[j],J[j+1],O[j],te[j]),p(O[j],J[j+1],O[j+1],te[j]),j>0&&j<5&&(p(J[0],J[j],J[j+1],6047541),p(O[0],O[j],O[j+1],7559744));f=null}let L=[3615524,7821113,5325358,8874305,4272676],A=S+(b?.006:-.025),_=2*(A+R);for(let H of[-1,1]){let C=H*(A+R/2);B(!0,C,0,g,R,-.028,.053-k),B(!0,H*(A+.008),0,g,.016,.049,.067,L);for(let P of[T-.072,.082-T])i(M(C,P,.05),M(C,P,.058),.007,5193004)}if(E)s==="front"?(B(!1,0,T+.028,_,.056,-.026,.065),h+=2,B(!1,0,T+.064,_+.056,.022,.008,.094,L)):(h+=3,B(!1,0,T+.069,_+.104,.022,.008,.118,L));else{if(B(!1,0,T+.031,_,.062,-.026,.064),B(!1,0,T+.069,_+.044,.018,-.019,.077,L),B(!1,0,T+.095,_+.106,.034,-.025,b?.16:.108),y&&B(!0,0,0,g,.082,-.012,.063),b||y)return;B(!1,0,T+.117,_+.119,.013,.008,.116,L)}for(let H of[-T*.685,T*.67]){let C=A-.011;i(M(C,H-.042,.071),M(C,H+.042,.071),.012,5784622),i(M(C,H+.028,.071),M(C,H+.043,.071),.013,12095838)}if(s==="front"){B(!1,0,-T-.026,_,.055,-.026,.053);return}B(!1,0,-T-.063,_-.071,.072,-.032,.054,L),B(!1,0,-T-.015,_+.102,.049,-.036,.157),B(!1,0,-T-.047,_+.067,.017,.021,.135,L);for(let H of[-1,1]){let C=H*(S-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],q=ne=>P.map(([te,V])=>M(C+ne*.025,te-T,V)),Z=q(-1),X=q(1);for(let ne=1;ne<Z.length;ne++)p(Z[ne-1],X[ne-1],Z[ne],5323305),p(X[ne],X[ne-1],Z[ne],6769974),ne>1&&(p(Z[0],Z[ne-1],Z[ne],5654063),p(X[0],X[ne-1],X[ne],8480330))}}let v=p2({v:c,tri:p,grain:M=>{f=M}}),z={};for(let M of[...o].sort((w,g)=>u(w).localeCompare(u(g)))){let D=function(L,A,_,H,C){let P=_*.5,q=[[-H,-.003],[-H,C-.005],[-H*.65,C],[H*.65,C],[H,C-.005],[H,-.003]],Z=q.map(([te,V])=>L?R(A+te,-P,V):R(-P,A+te,V)),X=q.map(([te,V])=>L?R(A+te,P,V):R(P,A+te,V)),ne=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let te=0;te<5;te++)p(Z[te],Z[te+1],X[te],ne[te]),p(X[te],Z[te+1],X[te+1],ne[te])},w=u(M),g=z[w]??={start:a.length/3,count:0};if(!g.count&&r&&w!=="gable"){w==="front"?v.porch():v.rear();let L=Qn[w==="front"?0:1];x((A,_,H)=>c((L.x[0]+L.x[1])/2+L.side*A,(L.y[0]+L.y[1])/2+_,L.hinge[1]+L.side*H),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:w==="rear"?.035:0})}let b=M.geometry.boundingBox,y=b.getCenter(c()),s=b.getSize(c()),E=s.z>s.x,k=E?c(Math.sign(y.x-1.47),0,0):c(0,0,Math.sign(y.z+3.52)),S=c(0,1,0).cross(k),T=Math.max(s.x,s.z),R=(L,A,_)=>y.clone().addScaledVector(S,L).addScaledVector(k,_).setY(y.y+A);i(R(-.038,.005,.036),R(.022,.005,.036),.009,6705206),i(R(.018,.005,.036),R(.03,.028,.04),.01,11962696),D(!0,0,.94*s.y,.016*T,.026),D(!1,0,.91*T,.009*s.y,.02);for(let L of[-1,1])D(!0,L*.452*T,.94*s.y,.012*T,.022),D(!1,L*.462*s.y,.92*T,.008*s.y,.023);w==="rear"&&y.y<2.4&&y.x>3?y.x<4.666&&x((L,A,_)=>R(L-T*.5,A,_),2*T,s.y,{pair:!0}):x(R,T,s.y,{wall:w,underEave:!E&&y.y>2.4}),g.count=a.length/3-g.start}a.length&&(m("window_beads").userData.sashRanges=z)}var{sin:en,cos:Cr,PI:gn,min:Ra,max:Zi,hypot:w2}=Math,Vc=2*gn,M2=100,E2=200,B5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},Je=B5,Uc={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},z2=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function k2(e,t){let[n,o]=z2(t),r=(f,p,i)=>[t.x[0]+f,t.y[0]+p,t.hinge[1]+t.side*i],c=[],a=e.count;e.shift=f=>{let p=r(...f);return c.push(p),p};function l(f,p){let i=e.index.length,m=r(...f);p();let u=0;for(let h=i;h<e.index.length;h+=3){let[x,v,z]=[0,1,2].map(M=>c[e.index[h+M]-a].map((w,g)=>w-m[g]));u+=x[0]*(v[1]*z[2]-v[2]*z[1])+x[1]*(v[2]*z[0]-v[0]*z[2])+x[2]*(v[0]*z[1]-v[1]*z[0])}if(u<0)for(let h=i;h<e.index.length;h+=3){let x=e.index[h+1];e.index[h+1]=e.index[h+2],e.index[h+2]=x}}function d(f,[p,i],m,u,{r:h=.005,id:x=1,kind:v=Je.wood,edges:z=[v,v],rows:M=4,dip:w=0,ends:g=!0}={}){let b=(m[0]+m[1])/2,y=(m[1]-m[0])/2,s=(p+i)/2,E=(B,L)=>w&&L>b?w*Zi(0,1-((B-s)/(.4*(i-p)))**2)**2:0,k=(B,L,A)=>{let _=L-E(B,L);return f==="y"?[L,B,A]:[B,_,A]},S=h>0,T=S?[[[m[0]+h,u[1]],[m[1]-h,u[1]],v],[[m[1]-h,u[1]],[m[1],u[1]-h],Je.arris],[[m[1],u[1]-h],[m[1],u[0]+h],z[1]],[[m[1],u[0]+h],[m[1]-h,u[0]],Je.arris],[[m[1]-h,u[0]],[m[0]+h,u[0]],v],[[m[0]+h,u[0]],[m[0],u[0]+h],Je.arris],[[m[0],u[0]+h],[m[0],u[1]-h],z[0]],[[m[0],u[1]-h],[m[0]+h,u[1]],Je.arris]]:[[[m[0],u[1]],[m[1],u[1]],v],[[m[1],u[1]],[m[1],u[0]],z[1]],[[m[1],u[0]],[m[0],u[0]],v],[[m[0],u[0]],[m[0],u[1]],z[0]]],R=([B,L])=>[Ra(m[1]-h,Zi(m[0]+h,B)),Ra(u[1]-h,Zi(u[0]+h,L))],D=S?[[p,p+h,1,0],[p+h,i-h,M],[i-h,i,1,1]]:[[p,i,M]];e.id=x,l(k(s,b,(u[0]+u[1])/2),()=>{for(let[B,L,A]of T)for(let[_,H,C,P]of D)e.net(C,1,(q,Z)=>{let X=[B[0]+(L[0]-B[0])*q,B[1]+(L[1]-B[1])*q],ne=_+(H-_)*Z;(P===0&&Z===0||P===1&&Z===1)&&(X=R(X)),e.put(k(ne,...X),ne-s,X[0]-b,P===void 0?A:Je.arris)});if(g)for(let B of[p,i])e.net(1,1,(L,A)=>e.put(k(B,m[0]+h+L*2*(y-h),u[0]+h+A*(u[1]-u[0]-2*h)),L*2*y,A*(u[1]-u[0]),Je.end));if(g){let B=e.index.length;for(let L=B-6;L<B;L+=3){let A=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=A}}})}return{W:n,H:o,at:r,solid:l,stock:d}}function b2(e,t,n){let{a:o,y:r,w:c,tall:a}=e,l=c+n;if(!a)return Array.from({length:t+1},(p,i)=>[o+l*Cr(i/t*Vc),r+l*en(i/t*Vc)]);let d=Array.from({length:t-5},(p,i)=>[o+l*Cr(i/(t-6)*gn),r+.04+l*en(i/(t-6)*gn)]),f=r-a-n;return[...d,d.at(-1),[o-l,f],[o-l,f],[o+l,f],[o+l,f],d[0]]}function C5(e,t,n){let o=Uc[t.id],{W:r,H:c,solid:a,stock:l}=k2(e,t),d=-X0,f=0;o.planks.forEach((v,z)=>{let M=z===o.planks.length-1,w=M?r:f+v,g=.0011*en(z*2.4+1);l("y",[.004,c],[f,w],[d-g,g],{r:n?.0058:0,id:z+1,edges:[z?Je.dark:Je.wood,M?Je.wood:Je.dark],rows:4}),f=w});for(let[v,z]of o.straps.entries()){l("a",[.046,r-.046],[z-o.ledge,z+o.ledge],[d-.03,d+.001],{r:n?.009:0,id:8+v,rows:4});let M=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],w=n?M:M.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+v,a([.11,z,-.002],()=>{for(let g=0;g<(n?4:1);g++)e.net(w.length-1,1,(b,y,s,E)=>{let[k,S]=w[E],T=Ra(.0042,S*.45),R=.0062-.0016*k/.23,D=n?[[-S,-.002],[-S+T,R],[0,R+(k>.176?.0036:.0012)],[S-T,R],[S,-.002]][g+s]:[s?S:-S,.005];e.put([k,z+D[0],D[1]],k,D[0],Je.iron)})}),a([0,z,0],()=>e.turned([0,z,0],[0,1,0],n?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],Je.iron,n?8:5)),n)for(let g of[.046,.118])a([g,z,.004],()=>e.turned([g,z,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],Je.iron,7));if(n)for(let g=0;g<5;g++){let b=.105+g*(r-.21)/4;a([b,z,d-.029],()=>e.turned([b,z,d-.029],[0,0,-1],[[0,.008],[.0046,0]],Je.iron,6))}}let{light:p}=o,i=n?p.tall?30:28:14;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=30+z;let M=n?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],w=0,g=M.map(([E])=>b2(p,i,E));a([p.a,p.y,v],()=>e.net(M.length-1,g[0].length-1,(E,k,S,T)=>{S||(w=T?w+w2(M[T][0]-M[T-1][0],M[T][1]-M[T-1][1]):0),e.put([...g[T][S],v+z*M[T][1]],E*(p.tall?1.05:.75),w,Je.turned)}));let b=b2(p,i,.001),y=v+z*.003;a([p.a,p.y,v-z*.02],()=>{let E=e.put([p.a,p.y,y],0,0,Je.pane),k=b.map(([S,T])=>e.put([S,T,y],S-p.a,T-p.y,Je.pane));for(let S=1;S<k.length;S++)e.index.push(E,k[S-1],k[S])});let s=(E,k,S)=>l(E,k,[S-.0055,S+.0055],z>0?[y-.002,y+.0105]:[y-.0105,y+.002],{r:n?.003:0,id:40,kind:Je.turned,rows:1,ends:!1});p.tall?(s("y",[p.y-p.tall,p.y+.04+p.w],p.a),s("a",[p.a-p.w,p.a+p.w],p.y+.012)):(s("y",[p.y-p.w,p.y+p.w],p.a),s("a",[p.a-p.w,p.a+p.w],p.y))}let[m,u]=o.hand;for(let[v,z]of[[.001,1],[d-.001,-1]]){e.id=50;let M=(w,g)=>1+(g<.45?(o.ring?.115:.05)*Cr((o.ring?4:6)*w):0);if(a([m,u,v],()=>e.turned([m,u,v],[0,0,z],n?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],Je.iron,n?20:8,M)),n){let w=u-.118;a([m,w,v],()=>e.turned([m,w,v],[0,0,z],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],Je.iron,18,g=>1/w2(Cr(g)/.62,en(g)/1.25)*1)),a([m,w,v],()=>e.turned([m,w+.006,v+z*.0046],[0,0,z],[[0,.0058],[2e-4,0]],Je.dark,10)),a([m,w,v],()=>e.net(1,1,(g,b)=>e.put([m+(g-.5)*(.004+.004*(1-b)),w-.013+b*.018,v+z*.0048],0,0,Je.dark)))}if(e.id=50+M2,a([m,u,v+z*.019],()=>e.turned([m,u,v+z*.019],[0,0,z],n?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],Je.iron,n?12:6)),o.ring){let g=n?20:10,b=Array.from({length:g+1},(y,s)=>{let E=s/g*Vc+gn/2;return[m+.046*Cr(E),u-.046+.006+.046*en(E),v+z*(.03-.012*(1-en(E)))]});a([m,u-.046,v+z*.03],()=>e.cord(b,y=>.0056+.0026*en(gn*y)**4,Je.iron,n?6:4,null,[0,0,1]))}else{let w=n?15:6,g=Array.from({length:w+1},(b,y)=>{let s=y/w,E=Zi(0,s-.8)/.2;return[m-.15*Ra(s/.8,1)-.013*en(E*gn*.9),u+.01*en(s*gn)-.005*s-.016*(1-Cr(E*gn*.9)),v+z*(.034+.01*en(Ra(1,s*2.2)*gn/2))]});a([m-.07,u,v+z*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*en(gn*Ra(1,b/.8))**2,Je.iron,n?8:5,b=>1+.16*Cr(2*b),[0,0,1]))}}let h=d-.003,x=u+.064;if(l("a",[r-.315,r-.031],[x-.0085,x+.0085],[h-.0085,h],{r:n?.0022:0,id:60+E2,kind:Je.iron,rows:2}),e.id=61,n){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],Je.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,Je.iron,6,null,[1,0,0]))}}function P5(e,t,n){let o=Uc[t.id],{W:r,solid:c,stock:a}=k2(e,t),l=-X0,d=o.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:n?.008:.004,id:70,kind:Je.sill,rows:n?16:6,dip:n?.0085:.006}),n&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[l-.036,l-.004],{r:.001,id:71,kind:Je.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[l-.03,l-.003],{r:.002,id:71,kind:Je.iron,rows:1}),c([r-.038,d,l-.016],()=>e.cord([[r-.036,d-.014,l-.016],[r-.043,d-.008,l-.016],[r-.046,d+.006,l-.016]],p=>.0045-.0015*p,Je.iron,5,null,[0,0,1])));let f=ec[t.id];e.shift=p=>p,_f(e,f,t.side,n)}function T2(e,t,n){let o=Zr();t(o,e,!0);let r=o.index.length;t(o,e,!1);let c=o.geometry(),a=c.index.array,l=new be(a.slice(0,r),1),d=new be(a.slice(r),1);return c.setIndex(l),c.computeBoundingBox(),c.computeBoundingSphere(),{geometry:c,lod:{near:l,far:null,on:"near",fine:[{error:n,index:d}]}}}var W5=e=>T2(e,C5,.006),F5=e=>T2(e,P5,.006),N5=`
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
${Rf}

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

`;function S2(e,t,n,o){let r=Uc[e.id],[c,a]=z2(e),l=ec[e.id],d=(u,h,x,v)=>({value:new Tt(u,h,x,v)}),f=new Et({name:n?"door "+e.id+" still":e.paint}),p={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Re(c,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Re(...r.straps)},uDoorPale:{value:new Q(...r.pale)},uDoorDeep:{value:new Q(...r.deep)},uDoorLamp:{value:new Q(l.x,l.y,l.z)},uDoorMoves:o};f.onBeforeCompile=u=>{Object.assign(u.uniforms,p),u.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+u.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${M2}.?0.:own<${E2}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),u.fragmentShader=oa+N5+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},f.customProgramCacheKey=()=>"the doors",t(f);let i=f.onBeforeCompile,m=f.customProgramCacheKey.bind(f);return f.onBeforeCompile=(u,h)=>{i(u,h),u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},f.customProgramCacheKey=()=>m()+"-doors",f}function _2(e,t,n,o){let r={value:new Q},c=W5(t),a=F5(t);e.geometry.dispose(),e.geometry=c.geometry,e.material=S2(t,n,!1,r);let l=new Le(a.geometry,S2(t,n,!0,r));l.name="IQ_door_"+t.id;for(let[d,f]of[[e,c.lod],[l,a.lod]])Object.assign(d.userData,{lod:f,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,o.add(l),[e,l]}var{sin:Ts,cos:Qi,PI:$c,max:R2,sqrt:O5}=Math,_s=2*$c;function L2(e){let t=[],n=e()*_s,o=(c,a,l)=>{let d=O5(1-a*a);t.push([d*Qi(c),a,d*Ts(c),l])};o(n,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let c=0;c<r;c++)o(n+(c+.7*(e()-.5))/r*_s,-.04+.3*e(),.76+.22*e());for(let c=0;c<4;c++)o(n+.6+(c+.8*(e()-.5))/4*_s,.46+.26*e(),.78+.13*e());for(let c=0;c<5;c++)o(e()*_s,.05+.8*e(),.9+.06*e());return t}function I5(e,t,n,o,r=9){let c=0,a=0,l=0;for(let[d,f,p,i]of e){let m=R2(0,(d*t+f*n+p*o)/i);c+=m**r,m>a?(l=a,a=m):m>l&&(l=m)}return[c**(-1/r),R2(0,1-(a-l)/a/.1)]}var A2=-.42;function H2(e,t,n,o,r,c){let a=(f,p,i)=>{let m=Qi(p)*Qi(f),u=Ts(p),h=Qi(p)*Ts(f),[x,v]=I5(e,m,u,h),z=1+.012*Ts(9*m+5*u+e[0][3]*40)*Ts(7*h-8*u+e[1][3]*50);r(m*x*z,u*x*z,h*x*z,v,i)};for(let f=0;f<n;f++)for(let p=0;p<t;p++)a((p+f%2*.5)/t*_s,A2+($c/2-A2)*f/n,f);a(0,$c/2,n);for(let f=0;f+1<n;f++)for(let p=0;p<t;p++){let i=(p+1)%t,m=o+f*t;f%2?c.push(m+p,m+t+p,m+t+i,m+p,m+t+i,m+i):c.push(m+p,m+t+p,m+i,m+i,m+t+p,m+t+i)}let l=o+(n-1)*t,d=o+n*t;for(let f=0;f<t;f++)c.push(l+f,d,l+(f+1)%t)}var D2=`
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
`;var{sin:jc,cos:Kc,PI:q5,hypot:Rs,abs:Xc}=Math,Aa=2*q5,wo=[10,-1],La={near:620,far:1e3,last:88,big:96},C2=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],B2=9;function G5(e,t){if(C2.some(([r,c,a])=>Rs(e-r,t-c)<a))return 0;let n=e-xt.centre[0],o=t-xt.centre[1];return Xc(n*xt.axis[0]+o*xt.axis[1])<3.4&&Xc(o*xt.axis[0]-n*xt.axis[1])<.95?0:1}function P2(e,t,n=()=>!1,o=!1,r=null){let c=7610,a=()=>{c=c+1831565813|0;let E=Math.imul(c^c>>>15,1|c);return E=E+Math.imul(E^E>>>7,61|E)^E,((E^E>>>14)>>>0)/4294967296},l=[],d=[],f=[],p=[],i=[],m=[],u=(E,k)=>{let S=e(E,k);return S??null},h=0,x=0;function v(E,k,S,T,R=.72,D=!1,B=!1){let L=u(E,k),A=a()*.3,_=.62+.28*a(),H=.56+.34*a(),C=(h*.618034+.21)%1,P=L2(a);if(L===null||L<t-.34||L>t+.3||n(E,k,S)||!B&&!G5(E,k)||m.some(([Y,ee,F])=>Rs(E-Y,k-ee)<R*(S+F)))return!1;if(m.push([E,k,S]),D)return h++,!0;let q=S>.115,Z=S>.06,X=q?o?20:34:Z?o?12:22:o?8:12,ne=q?o?8:13:Z?o?5:8:o?3:5,te=Kc(T),V=jc(T),re=l.length/3;return H2(P,X,ne,re,(Y,ee,F,J)=>{let O=S*Y,j=S*_*F,N=E+te*O-V*j,K=k+V*O+te*j,U=L-(B?.28:.1)*S+S*H*(ee+A*Y*.5);l.push(N,U,K),d.push(S),f.push(C,J),p.push(U-(u(N,K)??L))},i),h++,q&&x++,!0}let z=E=>{let k=Kc(E),S=jc(E),T=12,R=12;for(;R<60;){let D=u(wo[0]+k*R,wo[1]+S*R);if(D===null||D<t)break;T=R,R+=.4}if(R>=60)return null;for(let D=0;D<9;D++){let B=(T+R)/2,L=u(wo[0]+k*B,wo[1]+S*B);L!==null&&L>=t?T=B:R=B}return[wo[0]+k*T,wo[1]+S*T]},M=r?[-1,1].map(E=>Math.atan2(r.z+E*3.1-wo[1],r.x+1.4-wo[0])):[],w=E=>M.slice(0,2).some(k=>Xc(Math.atan2(jc(E-k),Kc(E-k)))<.26);for(let E=0;E<B2;E++){let k=(E+.5+.62*(a()-.5))/B2*Aa;(!r||!w(k))&&M.push(k)}for(let E of M){let k=z(E),S=z(E+.015);if(!k||!S)continue;let T=Rs(S[0]-k[0],S[1]-k[1])||1,R=[(S[0]-k[0])/T,(S[1]-k[1])/T],D=[R[1],-R[0]],B=Math.atan2(R[1],R[0]),L=(H,C)=>[k[0]+R[0]*H+D[0]*C,k[1]+R[1]*H+D[1]*C],A=.135+.055*a(),_=a()<.5?-1:1;if(v(...L(0,.1+.22*a()),A,B+.8*(a()-.5))){v(...L(_*A*(1.1+.3*a()),.04+.22*a()),A*(.62+.22*a()),B+1.4*(a()-.5)),v(...L(-_*A*(1.05+.4*a()),.2+.22*a()),A*(.4+.2*a()),a()*Aa),a()<.75&&v(...L(_*A*(1.9+.8*a()),.1+.4*a()),A*(.38+.22*a()),a()*Aa),a()<.6&&v(...L(-_*A*(2.6+1.6*a()),.28+.5*a()),A*(.45+.25*a()),a()*Aa);for(let H=0;H<8;H++){let C=(a()+a()+a()-1.5)*1.5;v(...L(C,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Aa,.9,o&&H%2>0)}}}let g=(E,k)=>m.filter(([S,T])=>Rs(E-S,k-T)<4),b=(E,k)=>g(E,k).length<13&&g(E,k).every(([S,T])=>g(S,T).length<14);for(let[E,k]of C2){let S=Math.atan2(k-wo[1],E-wo[0]);for(let T=0;T<6;T++){let R=T%3?1:-1,D=R*(.75+1.7*a()*a()),B=z(S+D/20),L=.026+.03*a(),A=-.16+.46*a(),_=a()*Aa;if(B){let H=Rs(B[0]-wo[0],B[1]-wo[1]),C=B[0]+(B[0]-wo[0])/H*A,P=B[1]+(B[1]-wo[1])/H*A;b(C,P)&&v(C,P,L,_,1.1,o&&T%2>0,!0)}}}let y=new Ze;for(let[E,k,S]of[["position",l,3],["girth",d,1],["worn",f,2],["foot",p,1]])y.setAttribute(E,new $e(k,S));y.setIndex(i),y.computeVertexNormals();let s=new Le(y,new Et);return s.name="shore_stones",s.userData.stones=h,s.userData.boulders=x,s.userData.lain=m,V5(s.material,t),s}function V5(e,t){e.customProgramCacheKey=()=>"crag-river",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(La.far/La.last).toFixed(2)}, ${(La.far/La.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${La.near}., ${La.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+Mf+D2+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function As(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,f])=>f.isInterleavedBufferAttribute||f.isInstancedBufferAttribute||f.isGLBufferAttribute||!f.array||f.count!==n))return e;let o=t.map(([,f])=>({bytes:new Uint8Array(f.array.buffer,f.array.byteOffset,f.array.byteLength),size:f.itemSize*f.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),c=r.length-1,a=new(n>65535?Uint32Array:Uint16Array)(n),l=[],d=(f,p)=>{for(let{bytes:i,size:m}of o)for(let u=0,h=f*m,x=p*m;u<m;u++)if(i[h+u]!==i[x+u])return!1;return!0};for(let f=0;f<n;f++){let p=2166136261;for(let{bytes:m,size:u}of o)for(let h=f*u,x=h+u;h<x;h++)p=Math.imul(p^m[h],16777619);let i=(p^p>>>15)&c;for(;r[i]>=0&&!d(f,l[r[i]]);)i=i+1&c;r[i]<0&&(r[i]=l.length,l.push(f)),a[f]=r[i]}if(l.length>n*.9)return e;for(let[f,p]of t){let i=new p.array.constructor(l.length*p.itemSize);l.forEach((m,u)=>i.set(p.array.subarray(m*p.itemSize,(m+1)*p.itemSize),u*p.itemSize)),e.setAttribute(f,new be(i,p.itemSize,p.normalized))}return e.setIndex(new be(a,1)),e}function Yc(e,t){let n=new Ze;for(let[o,r]of Object.entries(e.attributes)){let c=r.itemSize,a=new r.array.constructor(t.length*3*c);t.forEach((l,d)=>a.set(r.array.subarray(l*c,(l+3)*c),d*3*c)),n.setAttribute(o,new be(a,c,r.normalized))}return n}function W2(e,t,n,o){let r=new Le(t,n);r.name=o,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function F2({planks:e,house:t,slab:n,light:o,rear:r}){e.updateWorldMatrix(!0,!1);let c=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Q;l(),r&&d(),As(e.geometry);function l(){let f=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),p=f.attributes.position,i=[],m=-1e9,u=1e9;for(let z=0;z<p.count;z+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(p,z+g).applyMatrix4(c),lc.old(a.x,a.y,a.z))))continue;let M=0,w=0;for(let g=0;g<3;g++)a.fromBufferAttribute(p,z+g).applyMatrix4(c),M+=a.x/3,w+=a.z/3;if(!(M>1.3&&M<3.16&&w>.62&&w<1.56)){i.push(z);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(p,z+g).applyMatrix4(e.matrixWorld),m=Math.max(m,a.y),u=Math.min(u,a.y)}if(m<=-1e8)return;e.geometry.dispose(),e.geometry=Yc(f,i),u-=.23;let h=m-u,x=Dd(n.w,h,n.d);x.applyMatrix4(new Pe().makeBasis(n.x,new Q(0,1,0),n.z).setPosition(n.at.x,u+h/2,n.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();o(v),Bd(v),W2(e,x,v,"IQ_door_step_stone")}function d(){let f=e.geometry.index?e.geometry.toNonIndexed():e.geometry,p=f.attributes.position,i=[],m=[];for(let v=0;v<p.count;v+=3){let z=0,M=0,w=0,g=1e9;for(let y=0;y<3;y++)a.fromBufferAttribute(p,v+y).applyMatrix4(c),z+=a.x/3,M+=a.y/3,w+=a.z/3,g=Math.min(g,a.y);(z>r.x[0]-.08&&z<r.x[1]+.08&&w>r.hinge[1]-.105&&w<r.hinge[1]+.035&&g>r.y[0]-.025&&M>r.y[0]+.01?m:i).push(v)}if(!m.length)return;let u=Yc(f,i),h=Yc(f,m);for(let v of[u,h])v.computeBoundingSphere(),v.computeBoundingBox();f!==e.geometry&&f.dispose(),e.geometry.dispose(),e.geometry=u;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Oe(...r.tint)),x.name=e.material.name+"_frame",W2(e,h,x,"IQ_rear_door_frame"),As(h)}}function N2(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,c=[],a=new Int32Array(o.count);for(let w=0;w<o.count;w++){let g=[o.getX(w),o.getY(w),o.getZ(w)],b=g.map(y=>Math.round(y*1e4)).join();r.has(b)||(r.set(b,c.length),c.push(g)),a[w]=r.get(b)}let l=c.length,d=(w,g)=>w<g?w*l+g:g*l+w,f=new Map;for(let w=0;w<n.count;w+=3)for(let g=0;g<3;g++){let b=a[n.getX(w+g)],y=a[n.getX(w+(g+1)%3)];b!==y&&f.set(d(b,y),(f.get(d(b,y))||0)+1)}let p=[...f].filter(([,w])=>w===1).map(([w])=>[Math.floor(w/l),w%l]),i=[...new Set(p.flat())],m=new Map;for(let[w,g]of p){let b=c[w],y=c[g].map((k,S)=>k-b[S]),s=Math.hypot(...y);if(s<2*.004)continue;let E=[];for(let k of i){let S=[c[k][0]-b[0],c[k][1]-b[1],c[k][2]-b[2]],T=(S[0]*y[0]+S[1]*y[1]+S[2]*y[2])/s/s;T*s<.004||(1-T)*s<.004||Math.hypot(S[0]-T*y[0],S[1]-T*y[1],S[2]-T*y[2])<.001&&E.push(k)}E.length&&m.set(d(w,g),E)}if(!m.size)return 0;let u=[],h=[...a],x=[],v=w=>c[h[w]],z=w=>{for(let g=0;g<3;g++){let b=w[g],y=w[(g+1)%3],s=w[(g+2)%3],E=v(b),k=v(y),S=m.get(d(h[b],h[y]))||m.get(w.cut?.[g]);if(!S)continue;let T=k.map((q,Z)=>q-E[Z]),R=T[0]**2+T[1]**2+T[2]**2,D=q=>((c[q][0]-E[0])*T[0]+(c[q][1]-E[1])*T[1]+(c[q][2]-E[2])*T[2])/R,B=S.map(q=>[D(q),q]).filter(([q])=>q>1e-4&&q<1-1e-4).sort((q,Z)=>q[0]-Z[0]);if(!B.length)continue;let[L,A]=B[B.length>>1],_=o.count+u.length,H=w.cut?.[g]??d(h[b],h[y]);u.push([b,y,L]),h.push(A);let C=[b,_,s],P=[_,y,s];C.cut=[H,void 0,w.cut?.[(g+2)%3]],P.cut=[H,w.cut?.[(g+1)%3],void 0],z(C),z(P);return}x.push(w[0],w[1],w[2])};for(let w=0;w<n.count;w+=3)z([n.getX(w),n.getX(w+1),n.getX(w+2)]);let M=o.count+u.length;for(let[w,g]of Object.entries(e.attributes)){let b=g.itemSize,y=new t(new g.array.constructor(M*b),b,g.normalized);for(let s=0;s<o.count;s++)for(let E=0;E<b;E++)y.setComponent(s,E,g.getComponent(s,E));u.forEach(([s,E,k],S)=>{let T=o.count+S;for(let R=0;R<b;R++)y.setComponent(T,R,w==="position"?c[h[T]][R]:y.getComponent(s,R)*(1-k)+y.getComponent(E,R)*k)}),e.setAttribute(w,y)}return e.setIndex(new t(new(M>65535?Uint32Array:Uint16Array)(x),1)),u.length}function O2(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(p,i)=>i),c=p=>{for(;r[p]!==p;)p=r[p]=r[r[p]];return p};for(let p=0;p<n.count;p++){let i=[n.getX(p),n.getY(p),n.getZ(p)].map(m=>Math.round(m*1e3)).join();o.has(i)?r[c(p)]=c(o.get(i)):o.set(i,p)}for(let p=0;p<t.count;p+=3){let i=c(t.getX(p));r[c(t.getX(p+1))]=i,r[c(t.getX(p+2))]=i}let a=new Map;for(let p=0;p<t.count;p+=3){let i=c(t.getX(p)),m=a.get(i)||a.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);m.n++;for(let u=0;u<3;u++){let h=t.getX(p+u);[n.getX(h),n.getY(h),n.getZ(h)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let l=p=>{let i=a.get(p),[m,u,h]=i.hi.map((x,v)=>x-i.lo[v]);return i.n<=24&&m<.4&&h<.4&&m>.1&&h>.1&&u>4},d=[];for(let p=0;p<t.count;p+=3)l(c(t.getX(p)))||d.push(t.getX(p),t.getX(p+1),t.getX(p+2));let f=(t.count-d.length)/3;return f&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),f}var I2={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Zc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Ji={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Pr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var e0=new URLSearchParams(location.search).has("embed")&&window.parent!==window,q2=[],G2=e=>{q2.push(e)},$t=e=>{for(let t of q2)t(e);e0&&window.parent.postMessage({isola:"v1",...e},location.origin)},Y5={opening:!1};function V2(e,t,n){return new Promise(o=>{let r=null,c=!1,a=()=>{clearTimeout(l),removeEventListener("message",d),o(r)},l=setTimeout(()=>{c||a()},2500);function d(f){f.origin!==location.origin||!f.data||(f.data.isola==="ack"?(c=!0,Y5.opening=!!f.data.opening):f.data.isola==="go"&&(f.data.world instanceof Blob&&(r=f.data.world),a()))}addEventListener("message",d),$t({type:"hello",glb:e,build:t,bytes:n})})}function U2(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new Q),c=new Uint8Array(32),a=new Q,l=new be(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));if(x<0||x>31)return null;o.getY(h)<.99&&(r[x].add(a.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),c[x]++)}if(c.some(h=>h!==8))return null;let d=new Q(.006,0,.06),f=new Float32Array(32),p=new Q,i=0,m=0,u=0;for(let h=0;h<r.length;h++){let x=Math.max(0,(h-2)/29),v=4*x*(1-x);r[h].multiplyScalar(1/c[h]).addScaledVector(d,Ko.smoothstep(x,.9,1)),h&&(a.subVectors(r[h],r[h-1]),f[h]=f[h-1]+a.length(),a.normalize(),p.addScaledVector(a,x-m),i+=a.y*(v-u)),m=x,u=v}if(Math.abs(i)<.01)return null;for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));l.setXYZ(h,Math.max(0,(x-2)/29),f[x],o.getY(h))}return t.setAttribute("cord",l),{eye:r[2],sag:p.divideScalar(i),tie:d}}var $2=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,j2=`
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
`;var{sin:Ha,cos:t0,PI:Ls,abs:Fo,min:jt,max:kt,hypot:Hs,floor:Jc,sign:Z5}=Math,st=(e,t,n)=>new Q(e,t,n),K2={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Q5=1,J5=2,X2=3,ex=4,Y2=5,tx=6,Z2=7,Q2=8,J2=9,em=10,ox=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],nx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Da=e=>e<=0?0:e>=12?13:e+.5,rx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],tm=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Bs=(e,t)=>{if(e<0){let o=Bs(0,t),r=Bs(1,t);return o.map((c,a)=>2*c-r[a])}if(e>12){let o=Bs(12,t),r=Bs(11,t);return o.map((c,a)=>2*c-r[a])}if(e===0||e===12){let o=nx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=ox[Fo(e-6)][t];return[rx[e],n[0],n[1]]},ax=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Bs(o-1,t))),tn=(e,t)=>{let n=jt(12.99999,kt(0,t*13)),o=jt(11,kt(0,n<1.5?0:Jc(n-.5))),r=Da(o),c=Da(o+1),a=c-r,l=(n-r)/a,d=ax[e],f=(p,i)=>{let m=p?Da(p)-Da(p-1):1.5,u=p<12?Da(p+1)-Da(p):1.5,h=(d[p+1][i]-d[p][i])/m,x=(d[p+2][i]-d[p+1][i])/u;return(h*u+x*m)/(m+u)};return[0,1,2].map(p=>{let i=d[o+1][p],m=d[o+2][p],u=f(o,p)*a,h=f(o+1,p)*a,x=l*l,v=x*l;return(2*v-3*x+1)*i+(v-2*x+l)*u+(3*x-2*v)*m+(v-x)*h})},sx=(e,t)=>e<0?tn(0,t).map((n,o)=>2*n-tn(1,t)[o]):e>6?tn(6,t).map((n,o)=>2*n-tn(5,t)[o]):tn(e,t),Wn=(e,t)=>{let n=jt(5,Jc(t)),o=t-n,r=[-1,0,1,2].map(c=>sx(n+c,e));return[0,1,2].map(c=>tm(r[0][c],r[1][c],r[2][c],r[3][c],o))},Cs=(e,t)=>{let o=Wn(kt(0,e-.004),t),r=Wn(jt(1,e+.004),t),c=Wn(e,kt(0,t-.05)),a=Wn(e,jt(6,t+.05)),l=st(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return st(a[0]-c[0],a[2]-c[2],a[1]-c[1]).cross(l).normalize().multiplyScalar(-1)},Qc=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;tn(4,r)[0]<e?t=r:n=r}return(t+n)/2},Wr=.027,o0=(e,t,n=Wr)=>{let o=Wn(e,t),r=Cs(e,t);return st(o[0]-r.x*n,o[2]-r.y*n,kt(.004,o[1]-r.z*n))},Ds=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;tn(6,r)[0]<e?t=r:n=r}return tn(6,(t+n)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function om(e=!1){let{put:t,index:n,mesh:o}=ea(st(1,1,1),e,900),[r,c]=K2.c,[a,l]=K2.axis,d=(M,w)=>w?st(M.x*a-M.z*l,M.y,M.x*l+M.z*a):st(r+M.x*a-M.z*l,.02+M.y,c+M.x*l+M.z*a),f=(M,w,g,b,y)=>y?n.push(M,g,w,M,b,g):n.push(M,w,g,M,g,b),p=(M,w)=>M*20+w,i=(M,w,g=0)=>{let b=kt(0,jt(1,(Ds(kt(-1.2,jt(1.2,M)))[2]-w)/.2)),y=w<bo.y-.01?.3*kt(0,1-kt(0,Fo(Fo(M)-bo.x)-bo.w)/.07):0,s=.26*kt(0,jt(1,(Fo(M)-.8)/.25));return kt(.25,1-.38*b-y-s*(.4+.6*b))},m=e?26:46,u=.0062;for(let M of[1,-1])for(let w=0;w<6;w++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],y=[],s=g?[...b.map(E=>[E,-Wr-u*.8*(1-E),0]),[1,-Wr-u*.8,1]]:[[0,-.001,1],[0,u-.0014,1],...b.map(E=>[E+(E?0:.02),u*(1-E),0])];for(let[E,k,S]of s){let T=[];for(let R=0;R<=m;R++){let D=R/m,B=D,L=jt(6,w+E),A=Wn(B,L),_=Cs(B,L),H=jt(1,jt(B,1-B)*14),C=g?k:k*H,P=st(A[0]+_.x*C,A[2]+_.y*C,kt(g?.003:0,A[1]+_.z*C)),q=st(0,1,0).addScaledVector(_,-_.y).normalize(),Z=g?S?q.clone():_.clone().multiplyScalar(-1):S?q.clone().multiplyScalar(-1).addScaledVector(_,.35):_.clone();Z.normalize(),P.z*=M,Z.z*=M;let X=A[0],ne=(E-.5)*2,te=Hs(...tn(w+1,B).map((V,re)=>V-tn(w,B)[re]))/2;T.push(t(d(P),d(Z,1),[X,ne*te,S?1:0,p(g?J5:Q5,w+(M<0?6:0))],[te,1,1.2,g?i(X,A[2])*(S?.62:1):S?.5:1]))}y.push(T)}for(let E=0;E+1<y.length;E++){if(!g&&E===1)continue;let k=g&&E===y.length-2?M>0:M>0!=!!g;for(let S=0;S<m;S++)f(y[E][S],y[E+1][S],y[E+1][S+1],y[E][S+1],k)}}function h(M,w,g,b,y,{r:s=.004,caps:E=[1,1],shade:k=()=>1,h:S=null}={}){let T=e?1:2,R=4*(T+1),D=[],B=[];for(let P=0;P<=w;P++)B.push(g(P/w));let L=0,A=B.map(([P,q],Z)=>{let X=B[kt(0,Z-1)][0],ne=B[jt(w,Z+1)][0],te=ne.clone().sub(X).normalize(),V=q.clone().addScaledVector(te,-q.dot(te)).normalize();return[P,te,V,te.clone().cross(V)]}),_=B.reduce((P,q,Z)=>P+(Z?q[0].distanceTo(B[Z-1][0]):0),0),H=(P,q)=>{let[Z,X,ne,te]=A[P],[V,re]=S?S(P/w):[b,y],Y=[],ee=jt(s,V*.8,re*.8),F=q?ee*.45:0;for(let J=0;J<4;J++)for(let O=0;O<=T;O++){let j=(J+O/T)*Ls/2,N=[1,-1,-1,1][J],K=[1,1,-1,-1][J],U=t0(j),W=Ha(j),$=N*(V-ee-F)+U*ee,oe=K*(re-ee-F)+W*ee,se=Z.clone().addScaledVector(ne,$).addScaledVector(te,oe),ie=ne.clone().multiplyScalar(U).addScaledVector(te,W).addScaledVector(X,q*.8).normalize();Y.push(t(d(se),d(ie,1),[L-_/2,$,oe,M],[V,re,_/2,k(se,ie)]))}return Y},C=jt(.0035,_/w*.3);for(let P=0;P<=w;P++)if(P&&(L+=B[P][0].distanceTo(B[P-1][0])),P===0&&E[0])D.push(H(0,-1)),A[0][0]=A[0][0].clone().addScaledVector(A[0][1],C),D.push(H(0,0));else if(P===w&&E[1]){let q=A[w][0].clone();A[w][0]=q.clone().addScaledVector(A[w][1],-C),D.push(H(w,0)),A[w][0]=q,D.push(H(w,1))}else D.push(H(P,0));for(let P=0;P+1<D.length;P++)for(let q=0;q<R;q++)f(D[P][q],D[P][(q+1)%R],D[P+1][(q+1)%R],D[P+1][q]);for(let P of[0,1])if(E[P]){let q=D[P?D.length-1:0],[Z,X]=A[P?w:0],ne=X.clone().multiplyScalar(P?1:-1),te=t(d(Z),d(ne,1),[(P?1:-1)*_/2,0,0,M],[b,y,_/2,k(Z,ne)]);for(let V=0;V<R;V++)P?n.push(te,q[V],q[(V+1)%R]):n.push(te,q[(V+1)%R],q[V])}}let x=st(0,0,1),v=st(0,1,0);{let M=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],w=M.length-1,g=s=>{let E=jt(w-1e-6,s*w),k=Jc(E),S=E-k,T=D=>M[kt(0,jt(w,D))];return[0,1].map(D=>tm(T(k-1)[D],T(k)[D],T(k+1)[D],T(k+2)[D],S))},b=s=>.026+.012*kt(0,jt(1,(Fo(s)-.8)/.3)),y=s=>{let E=g(kt(0,s-.01)),k=g(jt(1,s+.01)),S=Hs(k[0]-E[0],k[1]-E[1]);return[-(k[1]-E[1])/S,(k[0]-E[0])/S]};h(p(Z2,0),e?40:70,s=>{let E=g(s),k=y(s),S=b(E[0]);return[st(E[0]+k[0]*S,E[1]+k[1]*S,0),x]},.0175,.03,{r:.006,h:s=>[.0175+.002*kt(0,Fo(s-.5)*2-.93)/.07,b(g(s)[0])]});for(let s of[1,-1])h(p(Z2,s>0?1:2),9,E=>{let k=s>0?1:0,S=E*5.9+.05,T=Wn(k,S);return[st(T[0]-s*(.04-.006*E),T[2]+.012*(1-E),0),x]},.023,.016,{r:.004,shade:E=>i(E.x,E.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((M,w)=>{let g=Qc(M);h(p(X2,w),e?18:30,b=>{let y=b*2-1,s=Fo(y)*5.88,E=o0(g,s,Wr+.0085);if(s<.9){let k=o0(g,.9,Wr+.0085);E.y=kt(E.y,k.y)}return E.z*=Z5(y)||1,Fo(y)<.02&&(E.z=0),[E,st(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>i(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([M,w],g)=>{let b=y=>-.0585+.078*y*y+.002*Ha(g*2.1);h(p(ex,g),e?6:12,y=>{let s=(y*2-1)*w;return[st(s+.008*Ha(g*3),b(s),M*(1-.1*(s/w)**2)),x]},.048,.0065,{r:.0035,shade:(y,s)=>i(y.x,y.y+.03)*(s.y<-.3?.5:1)*(1-.22*kt(0,(Fo(y.z)-.2)/.06))})});for(let M of[1,-1])h(p(X2,M>0?10:11),e?10:18,w=>{let g=(w*2-1)*.74,b=Qc(g),y=3,s=6;for(let k=0;k<18;k++){let S=(y+s)/2;Wn(b,S)[2]<.029?y=S:s=S}let E=o0(b,y,Wr+.021);return E.y=.029,E.z*=M,[E,v]},.0125,.0065,{r:.003,shade:w=>i(w.x,w.y)});for(let M of[1,-1]){let w=Qc(M*bo.x),g=4,b=6;for(let s=0;s<18;s++){let E=(g+b)/2;Wn(w,E)[2]<bo.y?g=E:b=E}let y=o0(w,g,Wr+.004).z;h(p(Q2,M>0?1:0),12,s=>[st(M*bo.x,bo.y+.003*t0((s-.5)*Ls),(s*2-1)*y),st(1,0,0)],bo.w,bo.t,{r:.006,shade:(s,E)=>(E.y<-.3?.42:1)*(1-.34*kt(0,(Fo(s.z)-.28)/.13))});for(let s of[1,-1]){let E=Ds(M*bo.x);h(p(Q2,2+(M>0?2:0)+(s>0?1:0)),6,k=>{let S=k*Ls/2,T=E[2]-bo.y-.012;return[st(M*bo.x,bo.y+bo.t+.004+T*(1-t0(S))*.92,s*(y-.004-.07*(1-Ha(S))+.01*k)),st(1,0,0)]},.0095,.009,{r:.003,h:k=>[.0095,.007+.009*Ha(k*Ls)],shade:()=>.86})}}for(let M of[1,-1]){let w=(g,b,y)=>{let s=g,E=tn(6,s),k=Cs(s,5.9),S=Hs(k.x,k.z)||1,T=st(k.x/S,0,k.z/S);return st(E[0]+T.x*b,E[2]+y,kt(.012,E[1]+T.z*b)*M)};h(p(Y2,M>0?0:1),e?30:54,g=>{let b=Cs(g,5.9),y=Hs(b.x,b.z)||1;return[w(g,-.0145,.0275),st(b.x/y,.12,M*b.z/y)]},.0295,.0265,{r:.007,shade:(g,b)=>{let y=b.z*M<-.3;return b.y<-.4?.5:y?.74:1}}),h(p(tx,M>0?0:1),e?30:54,g=>{let b=Cs(g,5.8),y=Hs(b.x,b.z)||1;return[w(g,.0065,-.0165),st(0,1,0).addScaledVector(st(b.x/y,0,M*b.z/y),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[M,w,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,y=e?4:8,s=S=>kt(.003,Ds(M*S)[1]-.03),E=(S,T)=>Ds(M*S)[2]+.03+.008*(1-T*T),k=[];for(let S=0;S<=b;S++){let T=w+(g-w)*S/b,R=[];for(let D=0;D<=y;D++){let B=D/y*2-1,L=S===0?.035*(1-B*B):.035*(1-B*B)*(1-S/b)**2;R.push(t(d(st(M*(T+L),E(T,B),B*s(T))),d(st(0,1,.06*B).normalize(),1),[M*(T+L),B*s(T),0,p(J2,M>0?0:1)],[s(T),1,1.3,1-.3*kt(0,Fo(B)-.72)/.28]))}k.push(R)}for(let S=0;S<b;S++)for(let T=0;T<y;T++)f(k[S][T],k[S][T+1],k[S+1][T+1],k[S+1][T],M<0);h(p(J2,M>0?2:3),e?6:12,S=>{let T=S*2-1;return[st(M*(w+.035*(1-T*T)),E(w,T)-.01,T*(s(w)+.006)),v]},.0125,.007,{r:.004,shade:(S,T)=>T.y<-.3?.5:.95})}for(let M of[1,-1]){let g=Ds(.15),b=g[2]+.054,y=M*(g[1]-.016);h(p(Y2,M>0?2:3),4,E=>[st(.15+(E-.5)*.17,b+.0045,y),x],.023,.0085,{r:.005});let s=E=>{let k=(E-.5)*1.36*Ls;return st(.15+.024*Ha(k)*(1+.1*Fo(E-.5)*2),b+.052-.03*t0(k),y)};h(p(em,0),e?9:16,E=>[s(E),x],.0052,.0046,{r:.0044}),h(p(em,1),2,E=>[st(.15,b+.008+.016*E,y),x],.0064,.0064,{r:.006})}return o()}var nm=`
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
`;var it={c:{value:new Q(0,.02,0)},axis:{value:new Re(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function rm(e,t={value:.02}){it.level=t,e.then(n=>{it.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let c of n.polygon)for(let a of n.polygon){let l=a[0]-c[0],d=a[1]-c[1],f=l*l+d*d;f>o&&(o=f,r=[l,d])}it.axis.value.set(r[0],r[1]).normalize(),it.ready=!0}).catch(()=>{})}var Ba=e=>2*Math.PI/e;function am(e,t=it.level.value){it.heave.value=t-.02+.02*Math.sin(e*Ba(4.3))+.008*Math.sin(e*Ba(3.1)+1.3),it.roll.value=.021*Math.sin(e*Ba(4.7)+.7)+.009*Math.sin(e*Ba(3.3)),it.pitch.value=.012*Math.sin(e*Ba(3.9)+2)+.005*Math.sin(e*Ba(5)+.4)}function sm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&U2(t),r={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=a=>{c&&c.call(e,a),Object.assign(a.uniforms,{uBoatC:it.c,uBoatAxis:it.axis,uBoatHeave:it.heave,uBoatRoll:it.roll,uBoatPitch:it.pitch,uBoatInv:r}),o&&Object.assign(a.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(a.uniforms.uBoatSea=it.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?$2:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(n?"":ta+nm)+a.fragmentShader.replace("#include <opaque_fragment>",(o?j2:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:Fn,cos:n0,PI:ix,abs:Ps,min:im,max:cm}=Math,yn=(e,t,n)=>new Q(e,t,n),el=ix*2,On={s:[-2.735,2.7],t:.446,top:.342,thick:.058},wn={t:.335,w:.083,y:[.118,.283]},Nn={t:.372,w:.078,y:[.34,.418]},hr={r:.086,top:.876,foot:-1.25},Fr={r:.097,top:.868,tie:.735},tl={s:.092,t:.052,foot:-1.15},Ro={s:.128,w:.04,y:[.04,.116],t:.7},lm=200,ol=150,nl=100,cx=()=>{let e=[],[t,n]=On.s,o=29,r=t,c=Array.from({length:o},(d,f)=>.15+.062*tr(f+3)),a=Array.from({length:o-1},(d,f)=>.007+.01*tr(f+71)),l=(n-t-a.reduce((d,f)=>d+f,0))/c.reduce((d,f)=>d+f,0);return c.forEach((d,f)=>{e.push({s:r+d*l/2,w:d*l/2,k:f}),r+=d*l+(a[f]||0)}),e};function fm(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:c}=ea(yn(1,1,1),e,lm),[a,l]=xt.centre,[d,f]=xt.axis,p=yn(d,0,f),i=yn(-f,0,d),m=yn(0,1,0),u=(w,g,b)=>yn(a+d*w-f*g,b,l+f*w+d*g),h=1;for(let w of[-1,1])t(h++,u(On.s[0]+.035,w*wn.t,(wn.y[0]+wn.y[1])/2),u(On.s[1]-.04,w*wn.t,(wn.y[0]+wn.y[1])/2),m,(wn.y[1]-wn.y[0])/2,wn.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*w>0?.8:.92});h=10;for(let{s:w,w:g,k:b}of cx()){let y=k=>tr(b*7+k)-.5,s=On.top-On.thick/2+.004*y(1),E=On.t;t(h++,u(w+.006*y(2),-E+.02*y(3),s+.003*y(4)),u(w-.006*y(2),E+.02*y(5),s-.003*y(4)),p,g,On.thick/2,{rows:9,r:.009,dark:(k,S,T,R)=>Ps(T)>E-.014?.5:(Ps(R)>.5?.5:1)*(S>0?.55:1)*(1-.3*cm(0,im(1,(Ps(T)-.25)/.05)))})}h=50;for(let w of[-1,1]){let g=w<0?.42:-.36,b=(Nn.y[0]+Nn.y[1])/2;for(let[y,s]of[[On.s[0]-.012,g-.004],[g+.004,On.s[1]+.012]]){let E=tr(h*3)-.5;t(h++,u(y,w*Nn.t+.006*E,b),u(s,w*Nn.t-.006*E,b+.003*E),i,Nn.w,(Nn.y[1]-Nn.y[0])/2,{rows:16,r:.013,dark:(S,T)=>T>.01?.66:1});let k=Math.round((s-y)/.85);for(let S=0;S<k;S++)n(u(y+(s-y)*(S+.5)/k+.05*(tr(h*5+S)-.5),w*Nn.t,Nn.y[1]-6e-4),m,h*9+S-450)}}h=60;for(let w of[-1,1])for(let g of[-1,1])t(h++,u(w*xt.end[0],g*xt.end[1],tl.foot),u(w*xt.end[0],g*xt.end[1],wn.y[0]+.004),p,tl.s,tl.t,{rows:6,r:.012,dark:(b,y,s)=>s>.52?.62:1});for(let w of[-1,1])t(h++,u(w*Ro.s,-Ro.t-.012*w,(Ro.y[0]+Ro.y[1])/2),u(w*Ro.s,Ro.t-.01*w,(Ro.y[0]+Ro.y[1])/2),p,Ro.w,(Ro.y[1]-Ro.y[0])/2,{rows:9,r:.01,dark:(g,b,y)=>Ps(y)<.44?.52:1});let x=60;for(let w of[-1,1])for(let g of[-1,1])n(u(w*(Ro.s+Ro.w-4e-4),g*xt.middle,.078),p.clone().multiplyScalar(w),x++);h=nl;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((w,g)=>t(h++,u(0,w*xt.middle,hr.foot),u(v[g][0],w*xt.middle+v[g][1],hr.top-.02*g),p,hr.r,hr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,y,s)=>{let E=(hr.foot+hr.top)/2+s;return E<.42&&E>.1&&y*w<0?.74:1}}));let[z,M]=xt.mooring;t(h++,u(z,M,hr.foot),u(z-.004,M+.006,Fr.top),p,Fr.r,Fr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(w,g,b)=>{let y=(hr.foot+Fr.top)/2+b;return Ps(y-Fr.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,y=Fr.r*.985+.0135*.82,s=2.62,E=Math.atan2(.48-M,2.645-z),k=[],S=0,T=null,R=null;for(let L=0;L<=g;L++){let A=L/g,_=E-A*s*el,H=yn(z+n0(_)*(y+.004*Fn(A*40)),M+Fn(_)*(y+.004*Fn(A*40)),Fr.tie-.003-A*s*.0135*1.92+.004*Fn(_*2+1));k.push(H)}{let L=k[g],A=E-s*el,_=yn(n0(A),Fn(A),0),H=yn(Fn(A),-n0(A),0);for(let C=1;C<=10;C++){let P=C/10;k.push(L.clone().addScaledVector(_,.016*Fn(P*2.4)).addScaledVector(H,.04*Fn(P*1.6)).add(yn(0,0,-.19*P*(.45+.55*P))))}}let D=[];k.forEach((L,A)=>{let _=u(L.x,L.y,L.z),H=k[im(A+1,k.length-1)],C=k[cm(A-1,0)],P=u(H.x,H.y,H.z).sub(u(C.x,C.y,C.z)).normalize(),q=yn(0,0,0);R=(R||m.clone()).addScaledVector(P,-(R||m).dot(P)).normalize(),q.crossVectors(P,R),T&&(S+=_.distanceTo(T)),T=_;let Z=A===k.length-1,X=A>k.length-3?1.22:1;for(let ne=0;ne<b;ne++){let te=ne/b*el,V=R.clone().multiplyScalar(n0(te)).addScaledVector(q,Fn(te));D.push(o(_.clone().addScaledVector(V,.0135*(Z?.55:X)),V,[S,te,0,ol],[.0135,.0135,1,A<g?.86:1]))}});for(let L=0;L+1<k.length;L++)for(let A=0;A<b;A++){let _=D[L*b+A],H=D[L*b+(A+1)%b],C=D[(L+1)*b+A],P=D[(L+1)*b+(A+1)%b];r.push(_,H,C,H,P,C)}let B=(k.length-1)*b;for(let L=1;L+1<b;L++)r.push(D[B],D[B+L+1],D[B+L])}return c()}var lx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${lm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${ol-.5}&&id<${ol+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${nl-.5}&&id<${nl+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function um(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+ef+ta+lx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function dm(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let a=1.538,l=.31,d=a+l,f=0;for(let p=0;p<o.count;p++){let i=o.getY(p)*c[5]+c[13];if(i>d||i<a-.002)continue;let m=o.getX(p)*c[0]+o.getZ(p)*c[8]+c[12],u=o.getX(p)*c[2]+o.getZ(p)*c[10]+c[14],h=a-t(m,u)+.045;if(!(h<=0||h>.61)){if(o.setY(p,o.getY(p)-h*(d-i)/(l*c[5])),r){let x=r.getX(p),v=r.getY(p)/(1+h/l),z=r.getZ(p),M=1/Math.max(1e-4,Math.sqrt(x*x+v*v+z*z));r.setXYZ(p,x*M,v*M,z*M)}f++}}return f&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),f}function mm(e,t,n,o,r,c){let a=e.position,l=e._root3q,d=o.elements,f=a.array,p=l.array;if(!(f instanceof Int16Array&&a.normalized&&p instanceof Int16Array))return()=>null;let i=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,m=a.offset||0,u=n.x/32767,h=n.y/32767,x=n.z/32767,v=d[0]/32767,z=d[5]/32767,M=d[10]/32767,w=r<=2.04?[2.04]:[1,4,8];function g(b,y,s,E,k,S,T){for(let R=b;R<y;R++){let D=t[R],B=t[R+1];if(D===B)continue;let L=p[D*4+3]*(8/32767);if(!L)continue;let A=d[12]+p[D*4]*v,_=d[13]+p[D*4+1]*z,H=d[14]+p[D*4+2]*M,C=(p[4*D]+32768>>11)*32+(p[4*D+2]+32768>>11),P=s[C];if(!P){P=new Float64Array(2+w.length*4);for(let Y=0;Y<P.length;Y+=2)P[Y]=1/0,P[Y+1]=-1/0;s[C]=P,P.number=E.push(P)-1}T[R-b]=P.number,k[0]=Math.min(k[0],A),k[2]=Math.min(k[2],H),S[0]=Math.max(S[0],A),S[2]=Math.max(S[2],H);let q=0,Z=0,X=0,ne=0,te=0,V=0;for(let Y=D*i+m,ee=B*i+m;Y<ee;Y+=i){let F=f[Y],J=f[Y+2];q=Math.min(q,F),Z=Math.max(Z,F),X=Math.min(X,J),ne=Math.max(ne,J);let O=f[Y+1];te=Math.min(te,O),V=Math.max(V,O)}let re=h*Math.min(1,L);P[0]=Math.min(P[0],_+te*re),P[1]=Math.max(P[1],_+V*re);for(let Y=0;Y<w.length;Y++){let ee=Math.min(L,w[Y]),F=2+Y*4;P[F]=Math.min(P[F],A+q*u*ee),P[F+1]=Math.max(P[F+1],A+Z*u*ee),P[F+2]=Math.min(P[F+2],H+X*x*ee),P[F+3]=Math.max(P[F+3],H+ne*x*ee)}}}return(b,y)=>{let s=[],E=w.map(()=>[]),k=[1/0,0,1/0],S=[-1/0,0,-1/0],T=new Uint16Array(y-b);g(b,y,[],s,k,S,T);for(let R of s)for(let D=0;D<w.length;D++){let B=new lt,L=2+D*4;B.min.set(R[L]-.39,R[0]-.19,R[L+2]-.39),B.max.set(R[L+1]+.39,R[1]+.02,R[L+3]+.39),E[D].push(B)}return{min:k,max:S,groups:E,knobs:c,tileOf:T}}}var hm={path_shale:.08,path_grass:.07,rod_fittings:.08},Ws=[],rl=new Mo;function pm(e){return Ws.length=0,e.traverse(t=>{t.isMesh&&hm[t.name]&&Ws.push(t)}),Ws}function fx(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),rl.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),rl.center.distanceTo(t)-rl.radius>hm[e.name]*n}function vm(e,t,n,o=()=>null,r=()=>[],c=null,a=()=>null,l=()=>null){let d=new Pe,f=new io,p=[],i=new Pe,m=new io,u=new Q,h=new Re,x=0,v=[];function z(E,k,S,T){let R=v[x-1]||={at:new Pe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return k&&R.look&&R.at.equals(E)&&R.block===S&&R.bank===T&&(!S||S.solid)||(R.n++,R.at.copy(E),R.look=k,R.block=S,R.bank=T),R.n}let M=yi(new Pe);function w(){for(;p.length;)p.pop().isolaOccluded=!1}function g(E,k=!1){if(c)for(let S of c.bodies)S.mesh.isolaRanges=!k&&E>0&&S.shown?.[E-1]||null;for(let S of t)S.mesh.isolaRanges=E>0&&S.runs?.[E-1]?.live?S.runs[E-1]:null}let b=e.onBeforeRender,y=e.onAfterShadows,s=e.onAfterRender;return e.onBeforeRender=function(E,k,S){b.apply(this,arguments),x++;let T=n.bladeView!==!1&&!n.lodRangeOff&&S.isPerspectiveCamera&&!S.isArrayCamera;T&&f.setFromProjectionMatrix(d.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse));let R=T&&n.houseHides!==!1?o(S):null,D=T&&n.bankHides!==!1?l(S):null,B=D?R?{hides:H=>D.hides(H)||R.hides(H)}:D:R,L=T&&c?a(S):null,A=z(d,T,R,D);for(let H of t){let{mesh:C,c:P,width:q}=H;if(!P.cells)continue;let Z=(H.runs||=[])[x-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(Z.live=!n.lodRangeOff,!Z.live||!C.visible||C.isolaOccluded)continue;let X=P.cells.groups[q];(Z.sight!==A||Z.boxes!==X||Z.culled!==C.frustumCulled||!Pf(Z.pass,H.pass))&&(Wf(H,X,T&&C.frustumCulled?f:null,C.frustumCulled?B:null,Z),Z.sight=A,Z.boxes=X,Z.culled=C.frustumCulled,Z.pass=H.pass),!Z.count&&T&&C.frustumCulled&&(C.isolaOccluded=!0,p.push(C))}let _=null;if(c)for(let H of c.bodies){let{mesh:C}=H,P=H.shown||=[];T&&H.frame&&H.frame!==_&&(_=H.frame,m.setFromProjectionMatrix(i.copy(H.frame).invert().premultiply(d)),E?.getDrawingBufferSize&&n.roomLevels!==!1?(u.setFromMatrixPosition(S.matrixWorld).applyMatrix4(H.frame),u.grain=Nf.px/(.5*S.projectionMatrix.elements[5]*E.getDrawingBufferSize(h).y)):u.grain=0),T&&C.userData.early&&C.visible&&C.onBeforeRender(E,k,S);let q=T&&n.bodyRuns!==!1&&C.visible&&!C.isolaOccluded?c.pass(H,x-1,H.frame?m:f,H.indoors?L:H.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,H.frame?u:null,L||R&&!R.solid?0:A):null;P[x-1]=q,q&&!q.count&&(C.isolaOccluded=!0,p.push(C))}if(T&&Ws.length&&E?.getDrawingBufferSize&&n.faint!==!1){u.setFromMatrixPosition(S.matrixWorld);let H=.5*Math.abs(S.projectionMatrix.elements[5])*(E.getRenderTarget()?.height||E.getDrawingBufferSize(h).y);for(let C of Ws)C.visible&&!C.isolaOccluded&&fx(C,u,H)&&(C.isolaOccluded=!0,p.push(C))}if(R?.solid)for(let{mesh:H,drift:C}of r())H.visible&&!H.isolaOccluded&&H.geometry.boundingBox&&R.hides(M.local(H,C))&&(H.isolaOccluded=!0,p.push(H));g(x,!0)},e.onAfterShadows=function(){w(),g(x),y&&y.apply(this,arguments)},e.onAfterRender=function(){s&&s.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{w(),x=0,g(0)}}var Fs=-3.52,xm=.812,r0=.28,ux=.015,{abs:dx,floor:gm,max:mx,min:ym,round:wm}=Math;function hx(e){let t=ht.x[0]+.12,n=ht.x[1]-.12,o=ym(Fs-ht.z[0],ht.z[1]-Fs)-.12,r=wm((n-t)/r0),c=wm((o-.06)/r0),a=new Q,l=[],d=[],f=[0,1].map(()=>new Float32Array((r+1)*(c+1)).fill(1/0));for(let[p,i]of e)for(let m=0;m<p.count;m++){a.fromBufferAttribute(p,m).applyMatrix4(i);let u=dx(a.z-Fs),h=gm((a.x-t)/r0),x=gm((u-.06)/r0),v=a.y+xm*u,z=f[a.z>Fs?1:0];for(let M of[h,h+1])for(let w of[x,x+1])M>=0&&M<=r&&w>=0&&w<=c&&(z[w*(r+1)+M]=ym(z[w*(r+1)+M],v))}return f.forEach((p,i)=>{let m=l.length/3,u=0;for(let h of p)h<1/0&&(u=mx(u,h));if(u)for(let h=0;h<=c;h++)for(let x=0;x<=r;x++){let v=p[h*(r+1)+x],z=.06+(o-.06)*h/c;if(l.push(t+(n-t)*x/r,(v<1/0?v:u-.25)-xm*z-ux,Fs+(i?z:-z)),x&&h){let M=m+h*(r+1)+x;d.push(M,M-1,M-r-1,M-1,M-r-2,M-r-1)}}}),{pos:l,index:d}}function bm(e,t,n){let o=new Pe().copy(n.matrixWorld).invert(),r=[];e.traverse(f=>{let p=f.material?.name,i=f.isMesh&&f.geometry.attributes.position;i&&(p===t.materials.roofPaint1||p===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(f.updateWorldMatrix(!0,!1),r.push([i,o.clone().multiply(f.matrixWorld)]))});let{pos:c,index:a}=hx(r);if(!a.length)return null;let l=new Ze;l.setAttribute("position",new $e(c,3)),l.setAttribute("normal",new $e(c.map((f,p)=>p%3===1?1:0),3)),l.setIndex(a);let d=new Le(l,new Et({color:3809557,side:Ye}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var px=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:c},constant:a})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+c*(c>0?t.z:n.z)+a>=1e-6),al=128,zm=2400,Sm=2;function vx(e,t=zm){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var xx=new Pe;function Mm(e,t,n,o=e.geometry.attributes.position,r=null){let c=(r?xx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,f=o.offset||0,p=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,i=[];for(let m=0;m<a;m+=al*3){let u=new lt,{min:h,max:x}=u;for(let v=m,z=Math.min(a,m+al*3);v<z;v++){let M=(t?t[v]:v)*d+f,w=l[M]*p,g=l[M+1]*p,b=l[M+2]*p,y=c[0]*w+c[4]*g+c[8]*b+c[12],s=c[1]*w+c[5]*g+c[9]*b+c[13],E=c[2]*w+c[6]*g+c[10]*b+c[14];y<h.x&&(h.x=y),y>x.x&&(x.x=y),s<h.y&&(h.y=s),s>x.y&&(x.y=s),E<h.z&&(h.z=E),E>x.z&&(x.z=E)}i.push(u.expandByScalar(n))}return i}function km(){let e=[],t=new WeakSet,n=[],o={};function r(i,m=.02,u=!1){if(t.has(i)||!vx(i,u||i.userData.houseWarp?1:zm))return null;t.add(i),i.updateWorldMatrix(!0,!1);let h=i.geometry,x=new Map,v=i.matrixWorld.clone(),z=u?.isMatrix4?n.find(w=>w.equals(u))||n[n.push(u.clone())-1]:null;for(let w of new Set([h.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(g=>g.index)])){if(w===void 0||w&&!w.array)continue;let g=Mm(i,w?w.array:null,m,void 0,z),b=new lt;for(let y of g)b.union(y),z&&(y.room=!0,y.slack=Math.max(0,m-.02));x.set(w||o,{boxes:g,all:b,bytes:w?w.array.BYTES_PER_ELEMENT:1,count:w?w.count:h.attributes.position.count})}let M={mesh:i,g:h,at:v,levels:x,runs:[],stray:m,indoors:!!u,frame:z,house:!!i.userData.houseWarp,own:i.onBeforeRender!==Xr.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(w=>w.boxes.length))};return e.push(M),M}function c(i,m=null){let u=e.find(z=>z.mesh===i),h=i.userData.lod,x=i.geometry.attributes.position;if(!u||!h||!u.at.equals(i.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let z of[h.near,h.far,...(h.fine||[]).map(M=>M.index)])if(z?.array&&!u.levels.has(z)){let M=Mm(i,z.array,u.stray,v,u.frame),w=new lt;for(let g of M)w.union(g),u.frame&&(g.room=!0,g.slack=Math.max(0,u.stray-.02));u.levels.set(z,{boxes:M,all:w,bytes:z.array.BYTES_PER_ELEMENT,count:z.count}),M.length>u.most&&(u.most=M.length,u.runs.length=0)}}}function a(i,m,{whole:u,ranges:h,boxes:x,levels:v},z){let M=e.find(b=>b.mesh===i);if(!M||!M.frame||M.own||!M.levels.has(i.geometry.index))return!1;let w=[],g=new lt;for(let b=0;b<x.length;b+=6){let y=new lt;y.min.fromArray(x,b),y.max.fromArray(x,b+3),y.expandByScalar(M.stray),y.room=!0,y.slack=Math.max(0,M.stray-.02),w.push(y),g.union(y)}return M.levels.set(m,{boxes:w,all:g,bytes:m.array.BYTES_PER_ELEMENT,count:u,ranges:h,levels:v,errors:z}),w.length>M.most&&(M.most=w.length,M.runs.length=0),i.geometry.setIndex(m),i.geometry.setDrawRange(0,u),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(i,m,u,h,x=null,v=0){let{mesh:z,g:M,at:w}=i,g=z.geometry===M?i.levels.get(M.index||o):null;if(!g||!z.frustumCulled||!w.equals(z.matrixWorld))return null;let{count:b}=g,y=i.runs[m]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},s=Math.max(0,M.drawRange.start),E=Math.min(b,s+M.drawRange.count),k=x?x.grain:0;return v&&y.sight===v&&y.level===g&&y.block===h&&y.grain===k&&y.from===s&&y.upto===E?y.said:(y.sight=v,y.level=g,y.block=h,y.grain=k,y.from=s,y.upto=E,y.said=f(i,g,y,u,h,x,s,E))}function f(i,m,u,h,x,v,z,M){let{boxes:w,bytes:g}=m;if(u.count=u.drawn=0,!h.intersectsBox(m.all))return u;let b=px(h,m.all);if(x?.apart?.(m.all)&&(x=null),i.own)return w.some(S=>(b||h.intersectsBox(S))&&!(x&&x.hides(S)))?null:l;if(m.ranges){let{ranges:S,levels:T,errors:R}=m,D=0,B=-1;for(let L=0;L<w.length;L++){let A=w[L];if(!(b||h.intersectsBox(A))||x&&x.hides(A))continue;let _=0;if(v){let P=Math.max(A.min.x-v.x,0,v.x-A.max.x),q=Math.max(A.min.y-v.y,0,v.y-A.max.y),Z=Math.max(A.min.z-v.z,0,v.z-A.max.z),X=Math.sqrt(P*P+q*q+Z*Z)*v.grain;for(;_<R.length&&R[_]<=X;)_++}let H=S[(L*T+_)*2],C=S[(L*T+_)*2+1];C&&(H===B?u.counts[D-1]+=C:(u.starts[D]=H*g,u.counts[D++]=C),B=H+C,u.drawn+=C)}return u.count=D,u}let y=al*3,s=0,E=-Sm-2,k=0;for(let S=Math.floor(z/y),T=Math.min(w.length,Math.ceil(M/y));S<T;S++){if(!(b||h.intersectsBox(w[S]))||x&&x.hides(w[S]))continue;let R=Math.max(z,S*y),D=Math.min(M,(S+1)*y);s&&S-E<=Sm+1?u.counts[s-1]+=D-k:(u.starts[s]=R*g,u.counts[s++]=D-R),E=S,k=D}u.count=s;for(let S=0;S<s;S++)u.drawn+=u.counts[S];return u}return{add:r,boxesNow:i=>e.find(u=>u.mesh===i&&!u.frame)?.levels.get(i.geometry.index||o)?.boxes||null,has:i=>e.some(m=>m.mesh===i),levelsOf:c,graded:a,pass:d,bodies:e}}var Em={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ca(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(Em[e.name])return Em[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var{abs:a0,atan2:s0,ceil:Tm,cos:sl,floor:Ns,max:Os,min:gx,PI:il,sin:cl,sqrt:_m}=Math,i0=(e,t)=>_m(e*e+t*t),Ao=300,Pa=.5,yx=84,pr=Tm(yx/Pa),wx=.06,bx=.1,ll=.06,Sx=0;function Rm(e,t=.02){let{N:n,x0:o,z0:r,cw:c,ch:a,h:l}=e,d=new Float32Array(Ao*pr),f=new Float32Array(Ao),p=NaN,i=0,m=0,u=0,h=2*il/Ao,x=0,v=!0,z=0,M=new Float64Array(n*n).fill(-9);for(let S=0;S<n-1;S++)for(let T=0;T<n-1;T++){let R=S*n+T;M[R]=gx(l[R],l[R+1],l[R+n],l[R+n+1])}let w=new Float64Array(pr),g=new Float64Array(pr),b=new Int32Array(Ao);function y(S){b[S]=z;let T=n-1,R=t+wx,D=sl(u+S*h),B=cl(u+S*h),L=-1/0,A=v,_=0;for(let H=0,C=S*pr;H<pr;H++,C++){let P=w[H],q=Ns((p+D*P-o)/c-.5),Z=Ns((m+B*P-r)/a-.5),X=q<0||Z<0||q>=T||Z>=T?-9:M[Z*n+q];if(X<R)L=-1/0,A=!1;else{let ne=(X-bx-i)/g[H];ne>L&&(L=ne),A&&(_=g[H])}d[C]=L}f[S]=_}function s(S){if(!(S.y<t-.2))return!1;if(a0(S.x-p)+a0(S.y-i)+a0(S.z-m)<ll)return!0;p=S.x,i=S.y,m=S.z,z=++Sx;let T=o+n*c,R=r+n*a;if(x=Ns(i0(Os(o-p,0,p-T),Os(r-m,0,m-R))/Pa)*Pa,v=x<4,u=-il,h=2*il/Ao,!v){let D=s0((r+R)/2-m,(o+T)/2-p),B=sl(D),L=cl(D),A=0;for(let _ of[o-p,T-p])for(let H of[r-m,R-m])A=Os(A,a0(s0(B*H-L*_,B*_+L*H)));u=D-A,h=2*A/(Ao-1)}for(let D=0;D<pr;D++)w[D]=x+(D+.5)*Pa,g[D]=x+(D+1)*Pa;return!0}function E(S){return S.bank>>1!==z&&(S.bank=z*2+(k(S)?1:0)),(S.bank&1)===1}function k({min:S,max:T}){let R=Os(S.x-p,0,p-T.x),D=Os(S.z-m,0,m-T.z),B=i0(R,D)-ll,L=Ns((B-x)/Pa)-2;if(L<0||L>=pr)return!1;let A=(S.x+T.x)/2-p,_=(S.z+T.z)/2-m,H=s0(_,A),C=i0(T.x-S.x,T.z-S.z)/2,P=i0(A,_);if(P<2*C)return!1;let q=C/_m(P*P-C*C),Z=P+C,X=(T.y-i+ll)/B,ne=v?H-u:s0(cl(H-u-h*Ao/2),sl(H-u-h*Ao/2))+h*Ao/2,te=Ns((ne-q)/h)-1,V=Tm((ne+q)/h)+1;if(!v&&(te<0||V>=Ao))return!1;for(let re=te;re<=V;re++){let Y=(re%Ao+Ao)%Ao;if(b[Y]!==z&&y(Y),!(d[Y*pr+L]>X)||f[Y]&&Z>f[Y]-1)return!1}return!0}return{from:s,hides:E}}var Am=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Mx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Ex=[7,4,9,9,4,11,4,0,11,11,0,13],c0=[Am,Mx,Ex];function Lm(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Hm(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let c=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let u=m*48,h=o[u];for(let v=1;v<48;v++)if(o[u+v]!==h+Am[v])return null;let x=Math.min(4095,Math.max(0,t(h)*4096|0));c[m]=x<<16|m}c.sort();for(let m=0;m<r;m++)a[m]=t(o[(c[m]&65535)*48]);let l=Lm(a,n),d=l/48,f=[],p=0;for(let m of c0)f.push(p),p+=d*m.length;let i=new o.constructor(p);for(let m=0;m<d;m++){let u=o[(c[m]&65535)*48];c0.forEach((h,x)=>{for(let v=0;v<h.length;v++)i[f[x]+m*h.length+v]=u+h[v]})}return e.setIndex(new e.index.constructor(i,1)),{split:l,seeds:a,at:f}}function fl(e,{split:t,seeds:n,at:o},r,c,a){let l=Lm(n,r)/48,d=a?2:Math.min(2,Math.floor(c)),f=c0[d].length,p=d<2&&l*48===t?Math.floor(l*(c-d)):0;e.setDrawRange(o[d]+p*f,(l-p)*f+(p?p*c0[d+1].length:0))}function Dm(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let p=0;p<o;p++)r[p]=t(n[p*3]);let c=4096,a=new Uint32Array(c+1),l=p=>Math.min(c-1,Math.max(0,p*c|0));for(let p=0;p<o;p++)a[l(r[p])+1]++;for(let p=0;p<c;p++)a[p+1]+=a[p];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),f=new Float32Array(o);for(let p=0;p<o;p++){let i=a[l(r[p])]++;d[i*3]=n[p*3],d[i*3+1]=n[p*3+1],d[i*3+2]=n[p*3+2],f[i]=r[p]}return e.setIndex(new be(d,1)),f}var Bm=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Wa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Cm({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:n}},a=null,l=null,d=e,f=n,p=null,i=0;function m(x,v,z=!1){let M=x.geometry.index.count;if(p=z?Hm(x.geometry,v,e):null,l=p?null:Dm(x.geometry,v),a=x,u(d,f),p){let w=null,g=x.geometry;x.onBeforeShadow=()=>{w={...g.drawRange},fl(g,p,d,1,!0)},x.onAfterShadow=()=>{w&&g.setDrawRange(w.start,w.count),w=null}}console.info(`leaf cards: ${M/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/M*100).toFixed(0)} %`)}function u(x,v,z=!1){c.uLeafKeep.value=x,c.uLeafScale.value=v,p?fl(a.geometry,p,x,i,z):a&&a.geometry.setDrawRange(0,Bm(l,x))}function h(x,v=0){if(i=r?Wa(10,17,x)+Wa(18,30,x):Wa(Math.max(10,.017*v),Math.max(18,.034*v),x)+Wa(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let z=Wa(r.from,r.to,x);d=e+(r.keep-e)*z,f=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:c,attach:m,update:h,main:()=>u(d,f),mirror:()=>u(Math.min(t,d*(t/e)),r?f:o,!0),keep:e}}function Pm({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function c(l,d){let f=Dm(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:f})}function a(l){for(let{o:d,seeds:f}of r){let p=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),i=Math.hypot(l.position.x-p.x,l.position.z-p.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Q).x;d.geometry.setDrawRange(0,Bm(f,e+(t-e)*Wa(n,o,i)))}}return{attach:c,update:a}}var Wm=!1;function In(e){Wm||(Wm=!0,$t({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Fm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Nm(e){addEventListener("error",()=>{Fm()&&In("The island could not load.")}),addEventListener("unhandledrejection",()=>{Fm()&&In("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),In("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Om(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var l0=8;function Im({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:l0},()=>new Tt(0,0,-1e4,0)),c={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Tt(1,1,-1,-1)}},a=-1e9,l=NaN,d=NaN,f=()=>{for(let i of r)i.set(0,0,-1e4,0);a=-1e9};function p(i,m){if(c.uPartNow.value=m,Math.hypot(i.x-l,i.z-d)>2.5&&f(),l=i.x,d=i.z,i.y-e(i.x,i.z)>2.6)r[0].w=0;else{if(m-a>t&&r[0].w>0&&Math.hypot(i.x-r[1].x,i.z-r[1].y)>.05){for(let h=l0-1;h>1;h--)r[h].copy(r[h-1]);r[1].set(i.x,i.z,m,1),a=m}r[0].set(i.x,i.z,m,1)}let u=c.uPartBox.value;u.set(1e9,1e9,-1e9,-1e9);for(let h of r)h.w>0&&m-h.z<o&&(u.x=Math.min(u.x,h.x-n),u.y=Math.min(u.y,h.y-n),u.z=Math.max(u.z,h.x+n),u.w=Math.max(u.w,h.y+n))}return{uniforms:c,update:p,clear:f,on:c.uPartOn}}var f0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${l0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${l0-1}; i++) {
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
`;var qm=3,Kt=1,dl={desk:2.2,phone:4},zx=(e,t="desk")=>Math.pow(dl[t]/Math.max(e,dl[t]),1.45),ul=30,kx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},Gm={desk:2300,phone:760},Tx=e=>kx[e].map(([t,n],o,r)=>{let c=o?r[o-1][0]:0;return{to:t,pairs:n,from:c,blades:Math.ceil(Gm[e]*zx(c,e))}}),u0=(e,t,n)=>{let o=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,1274126177)|0;return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296},d0=(e,t,n)=>{let o=Math.floor(e),r=Math.floor(t),c=e-o,a=t-r,l=c*c*(3-2*c),d=a*a*(3-2*a),f=(p,i,m)=>p+(i-p)*m;return f(f(u0(o,r,n),u0(o+1,r,n),l),f(u0(o,r+1,n),u0(o+1,r+1,n),l),d)};function _x(e,t){let n=.42*d0(.23*e+.11*t,.23*t-.11*e,1)+.33*d0(.61*e-.34*t,.61*t+.34*e,2)+.25*d0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(n-.5)*1.9+.5)),d0(.31*e-.2*t,.31*t+.2*e,4)]}function Vm(e,t,n,o=320){let r=new Uint16Array(o*o*4),c=Ja.toHalfFloat;for(let l=0,d=0;l<o;l++)for(let f=0;f<o;f++){let p=e.x+(f+.5)/o*e.z,i=e.y+(l+.5)/o*e.w,m=t(p,i);r[d++]=c(m),r[d++]=c(m>-.06?Math.max(-.5,Math.min(1,n(p,i))):-.5);let[u,h]=_x(p,i);r[d++]=c(u),r[d++]=c(h)}let a=new fi(r,o,o,si,Xn);return a.magFilter=a.minFilter=Kn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var Rx=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${ul} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${ul}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${ul}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,Ax=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Lx=[],m0=[],Hx=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function Dx(e,t,n,o,r){for(let c=0;c<e.length;c++){let{normal:a,constant:l}=e[c];if(!(a.x*(t+(a.x>0?Kt+.35:-.35))+a.y*(a.y>0?r+.35:o)+a.z*(n+(a.z>0?Kt+.35:-.35))+l>0))return!1}return!0}function Bx(e,t){let n=e.image.width,o=e.image.data,r=Ja.fromHalfFloat,c=u=>Math.floor((t.x+(u+.5)/n*t.z)/Kt),a=u=>Math.floor((t.y+(u+.5)/n*t.w)/Kt),l=c(0),d=a(0),f=c(n-1)-l+1,p=a(n-1)-d+1,i=new Float64Array(f*p).fill(1/0),m=new Float64Array(f*p).fill(-1/0);for(let u=0;u<n;u++)for(let h=0;h<n;h++){let x=(u*n+h)*4,v=r(o[x]);if(r(o[x+1])<=0||v<.05)continue;let z=(c(h)-l)*p+a(u)-d;i[z]=Math.min(i[z],v),m[z]=Math.max(m[z],v)}return{a:l,c:d,w:f,h:p,low:i,high:m}}function Cx(e,t,n,o,r){let{a:c,c:a,w:l,h:d,low:f,high:p}=o,i=n.at(-1).to,m=0,u=Math.max(c,Math.floor((e.x-i)/Kt)),h=Math.min(c+l-1,Math.floor((e.x+i)/Kt)),x=Math.max(a,Math.floor((e.z-i)/Kt)),v=Math.min(a+d-1,Math.floor((e.z+i)/Kt));for(let z=u;z<=h;z++)for(let M=x;M<=v;M++){let w=z*Kt,g=M*Kt,b=Math.max(w-e.x,0,e.x-w-Kt),y=Math.max(g-e.z,0,e.z-g-Kt);if(b*b+y*y>i*i*1.0001)continue;let s=(z-c)*d+M-a,E=f[s],k=p[s];if(k<E)continue;let S=Math.max(E-e.y,0,e.y-k),T=Math.sqrt(b*b+S*S+y*y);if(T>=i||t&&!Dx(t,w,g,E,k))continue;let R=Lx[m]||={x:.5,z:.5,d:.5,level:0},D=0;for(;D<n.length&&!(T<n[D].to);)D++;R.x=w,R.z=g,R.d=T,R.level=D,m0[m++]=R}m0.length=m,m0.sort(Hx);for(let z=0;z<m;z++)r(m0[z]);return m}function Um(e,t,n,o){t.uTurf.value=n;let r=Tx(e),c=new Do,a=new Pe,l=new io,d=new Re;c.name="fine_turf";let f=new _t({side:Ye,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:or+kn+vi+f0()+Ss+e2+$i+Rx,fragmentShader:Ax,uniforms:{...t,uMost:{value:Gm[e]},uReach:{value:r.at(-1).to},uFull:{value:dl[e]},uPx:{value:.001}}});f.name="fine turf";let p=Bx(n,o),i=(M,w)=>(Math.round(M/Kt)-p.a)*p.h+Math.round(w/Kt)-p.c,m=r.map((M,w)=>{let g=new N1,b=r[w+1],y=e==="phone"?M.to+100*M.pairs+(b&&b.pairs<M.pairs?1e3*b.pairs:0):0,s=e==="phone"?1:{3:1.14,4:1.03}[M.pairs]||1,E=[],k=[],S=Math.ceil(Math.PI*((M.to/Kt+1.5)**2-Math.max(0,M.from/Kt-1)**2));for(let D=0;D<M.pairs;D++){let B=D/(M.pairs-1);E.push(B,-s,y,B,s,y),D&&(k.push(D*2-2,D*2-1,D*2),D<M.pairs-1&&k.push(D*2-1,D*2+1,D*2))}g.setAttribute("position",new $e(E,3)),g.setIndex(k);let T=new L1(new Float32Array(S*4),4,!1,M.blades);T.setUsage(ii),g.setAttribute("aSquare",T),g.instanceCount=0;let R=new Le(g,f);return R.name="fine_turf",R.frustumCulled=R.castShadow=R.matrixAutoUpdate=!1,R.raycast=()=>{},R.renderOrder=-1,R.layers.set(qm),c.add(R),{m:R,g,squares:T,most:S,count:0,blades:M.blades}}),u=()=>{for(let M of m)M.m.visible=M.count>0,M.g.instanceCount=M.count*M.blades,M.count&&(M.squares.clearUpdateRanges(),M.squares.addUpdateRange(0,M.count*4),M.squares.needsUpdate=!0)},h=({x:M,z:w,level:g})=>{let b=m[g];if(b.count>=b.most)return;let y=Math.sin(M*12.9898+w*78.233)*43758.5453,s=b.squares.array,E=b.count++*4;s[E]=M,s[E+1]=w,s[E+2]=y-Math.floor(y),s[E+3]=b.blades},x=new Map,v=(M,w)=>{let g=i(M,w),b=x.get(g);return b||x.set(g,b=new lt(new Q(M-.35,p.low[g]-.05,w-.35),new Q(M+Kt+.35,p.high[g]+.5,w+Kt+.35))),b},z={group:c,levels:r,material:f,on:!0,squares:0,update(M,w){if(c.visible=z.on&&M.position.y<24,!!c.visible){M.layers.enable(qm),M.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),w.getDrawingBufferSize(d),f.uniforms.uPx.value=2/(M.projectionMatrix.elements[5]*d.y);for(let g of m)g.count=0;z.squares=Cx(M.position,l.planes,r,p,h),u()}},cut(M){if(!(!M||!c.visible)){z.squares=0;for(let w of m){let g=w.squares.array,b=0;for(let y=0;y<w.count;y++){let s=y*4;M.hides(v(g[s],g[s+1]))||(b!==y&&g.copyWithin(b*4,s,s+4),b++)}w.count=b,z.squares+=b}u()}}};return z}var Px=e=>e!==0&&(e&1)===0,$m=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,jm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function Km(e,t,n,o,r,c){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let a=o+Math.min(e.getY(t),e.getY(t+1))*c.y-r;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/c.y);return a}function Xm(e,t,n,o,r){let c=1/0,a=-1/0;for(let d=t;d<t+n;d++){let f=e.getY(d);f<c&&(c=f),f>a&&(a=f)}let l=o+c*r;return l>.03&&l<1&&(a-c)*r>.02?l+.02:0}function Ym(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let c=3*(t[r]+n[r]-2),a=c+3,l=c-6,d=c-3,f=0,p=0;for(let m=0;m<3;m++){let u=e[c+m]+e[a+m]-e[l+m]-e[d+m],h=e[a+m]-e[c+m];f+=u*u/4,p+=h*h}let i=Math.min(.8,.9*Math.sqrt(p)/Math.max(1,Math.sqrt(f)));for(let m=0;m<3;m++){let u=(e[c+m]+e[a+m])/2,h=u+i*(u-(e[l+m]+e[d+m])/2),x=.03*(e[a+m]-e[c+m]);e[c+m]=o(h-x),e[a+m]=o(h+x)}}}var Wx=.27,Fx=.23,ml=.22;function Zm(e,t,n,o){let r=0,c=[0,0,0,0];for(let a=n;a<o;){if(!Px(t[a*4+3])){a++;continue}let l=a*3;a+=8;let d=0,f=0,p=!1,i=0,m=0,u=0,h=0,x=0,v=0;for(let b=0;b<4;b++){let y=l+b*6,s=e[y+3]-e[y],E=e[y+4]-e[y+1],k=e[y+5]-e[y+2],S=(e[y]+e[y+3])/2,T=(e[y+1]+e[y+4])/2,R=(e[y+2]+e[y+5])/2;c[b]=Math.sqrt(s*s+E*E+k*k),c[b]>f&&(f=c[b]),b&&(d+=Math.sqrt((S-h)**2+(T-x)**2+(R-v)**2),s*i+E*m+k*u<0&&(p=!0)),i=s,m=E,u=k,h=S,x=T,v=R}if(!d||!p&&f<=Wx*d&&c[3]<=ml*1.6*f)continue;r++;let z=Math.min(1,Fx*d/f),M=0,w=0,g=0;for(let b=0;b<4;b++){let y=l+b*6,s=(e[y+3]-e[y])*M+(e[y+4]-e[y+1])*w+(e[y+5]-e[y+2])*g<0?-1:1,E=s*.5*z*(b===3&&c[3]>ml*f?ml*f/c[3]:1);for(let k=0;k<3;k++){let S=(e[y+k]+e[y+k+3])/2,T=E*(e[y+k+3]-e[y+k]);e[y+k]=Math.round(S-T),e[y+k+3]=Math.round(S+T)}M=e[y+3]-e[y],w=e[y+4]-e[y+1],g=e[y+5]-e[y+2]}}return r}var Nx=2.823529411764706,Ox=2,Ix=130,hl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Qm(e,t,n=0,o=65536){let{nb:r,cnt:c,pat:a,root:l,phase:d,pos:f,hf:p,col:i}=e,m=new Uint32Array(r+1),u=new Map,h=new Map;for(let b=0;b<r;b++)m[b+1]=m[b]+c[b];let x=b=>a[b]*16+c[b],v=(b,y)=>(b+512)*1024+y+512,z=b=>[l[b*3]*1,l[b*3+2]*.68];for(let b=0;b<r;b++)if(d[b]<t){let[y,s]=z(b),E=v(Math.floor(y/256),Math.floor(s/256)),k=u.get(E);k||u.set(E,k=[]),k.push(b),k=h.get(x(b)),k||h.set(x(b),k=[]),k.push(b)}let M=new Float32Array(r);for(let b=0;b<r;b++)if(d[b]<t){let y=255;for(let s=m[b];s<m[b+1];s++)y=Math.min(y,p[s*4]);M[b]=y*Nx}let w=(b,y,s)=>{let E=l[b*3+1]*.033,k=Math.floor(y/256),S=Math.floor(s/256),T=0,R=0;for(let D=k-1;D<=k+1;D++)for(let B=S-1;B<=S+1;B++)for(let L of u.get(v(D,B))||[]){if(M[L]>600)continue;let A=l[L*3]*1-y,_=l[L*3+2]*.68-s,H=1/(A*A+_*_+900);T+=H*(l[L*3+1]*.033-M[L]),R+=H}return R?E-T/R:0},g=0;for(let b=0;b<r;b++){if(d[b]<t||d[b]>=o)continue;let[y,s]=z(b),E=hl(n+b),k=hl(n+b+1540483477),S=E*6.283185307179586,T=380+380*k,R=y+T*Math.cos(S),D=s+T*Math.sin(S),B=x(b),L=-1,A=1/0,_=Math.floor(R/256),H=Math.floor(D/256),C=w(b,y,s);if(C>Ix)continue;for(let V=0;V<=3&&(V-1)*256<A;V++)for(let re=_-V;re<=_+V;re++)for(let Y=H-V;Y<=H+V;Y++)if(Math.max(Math.abs(re-_),Math.abs(Y-H))===V)for(let ee of u.get(v(re,Y))||[]){if(x(ee)!==B)continue;let F=Math.hypot(l[ee*3]*1-R,l[ee*3+2]*.68-D)+Ox*Math.abs(M[ee]-C);F<A&&(A=F,L=ee)}if(L<0){let V=h.get(B);if(!V)continue;L=V[Math.floor(k*V.length)]}let P=(hl(n+b+461845907)-.5)*.9,q=Math.cos(P),Z=Math.sin(P),X=m[b]*4,ne=m[L]*4,te=c[b]*4;for(let V=0;V<te;V+=4){let re=f[ne+V],Y=f[ne+V+2];f[X+V]=Math.round(q*re+Z*Y),f[X+V+1]=f[ne+V+1],f[X+V+2]=Math.round(q*Y-Z*re),p[X+V]=p[ne+V],i[X+V]=i[ne+V],i[X+V+1]=i[ne+V+1],i[X+V+2]=i[ne+V+2]}g++}return g}var gl="ISOLA_meadow_codec",qx=843271497,vl=11,h0=1<<vl,Jm=1<<23,p0=64,xl=p0+88,Gx=0,Vx=1,Ux=11,$x=12,jx=13,Kx=14,Xx=24,nh=32,rh=nh+128,ah=rh+64,sh=ah+48,eh=sh+8;var th=e=>e>>>1^-(e&1),Yx=255/720,ih=8192,yl=32768,Zx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function v0(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function g0(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function x0(e,t,n,o,r){let c=g0(e,t,n,r),a=n-.5-c*o,l=n+.5-c*o,d=a>e[t]?a:e[t],f=l<e[t+1]?l:e[t+1];return d<f?(e[t]=d,e[t+1]=f,!0):(e[t]=a,e[t+1]=l,!1)}var Qx=(e,t)=>e>>t&1&&e>>t+1===0;function pl(e,t,n,o,r,c,a){let l=new Float64Array(2),d=!1;for(let f=0;f<n;f++){if(Qx(a,f))continue;if(!d){v0(l,0,e[(t+f)*4+o]),d=!0;continue}let p=e[(t+f)*4+o],i=g0(l,0,p,c),m=Math.round(i*r+l[0]),u=Math.round(i*r+l[1]);if(p!==m&&(p!==u||u===m)||!x0(l,0,p,r,c))return 0}return 1}function Jx(e,t,n){let o=255;for(let c=0;c<n;c++)e[(t+c)*4]<o&&(o=e[(t+c)*4]);let r=0;for(let c=0;c<n;c++)e[(t+c)*4]===o&&(r|=1<<c);return r}function eg(e,t,n,o){let{nb:r,cnt:c,pat:a,root:l}=n,d=0,f=0,p=0;for(let m=0;m<r;m++){let u=c[m]=e.res(Gx,8,c[m]);a[m]=e.res(Vx+(u<9?u:9),0,a[m]),d=l[m*3]=e.res(Ux,d,l[m*3]),f=l[m*3+1]=e.res($x,f,l[m*3+1]),p=l[m*3+2]=e.res(jx,p,l[m*3+2])}let i=new Uint32Array(r+1);for(let m=0;m<r;m++)i[m+1]=i[m]+c[m];oh(e,n,o,i,!0),t&&oh(t,n,o,i,!1)}function oh(e,t,n,o,r){let{nb:c,cnt:a,pat:l,phase:d,pos:f,hf:p,col:i}=t,m=e.enc,u=n.w,h=n.cw,x=n.cs,v=[n.step[0],n.step[2],n.step[1]],z=v.map(S=>1/S),M=new Float64Array(24),w=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),y=[];for(let S of Object.keys(u)){let T=new Float64Array(256);u[S].forEach((R,D)=>{R&&R.forEach((B,L)=>B.forEach((A,_)=>{T[(D*4+L)*8+_]=A}))}),y[S]=T}let s=128,E=128,k=128;for(let S=0;S<c;S++){if(d[S]<ih!==r)continue;let T=o[S],R=a[S],D=l[S],B=D===0&&R===8?0:1,L=y[D],A=h[D],_=e.res(Kx+(R<9?R:9),3,m?Jx(p,T,R):0),H=e.res(Xx+B,5,m?pl(f,T,R,0,v[0],z[0],_)|pl(f,T,R,1,v[1],z[1],_)<<1|pl(f,T,R,2,v[2],z[2],_)<<2:0),C=0,P=0,q=0,Z=!1;for(let te=0;te<R;te++){let V=(T+te)*4,re=_>>te&1,Y=re&&_>>te+1===0,ee=nh+(B*8+(te<7?te:7))*8;if(Y)f[V]=e.res(ee+6,-C,f[V]),f[V+2]=e.res(ee+6,-q,f[V+2]),f[V+1]=e.res(ee+6,-P,f[V+1]);else{if(te===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let j=M[0],N=M[1],K=M[2],U=te*32;for(let W=1;W<te;W++){let $=w[W*4],oe=w[W*4+1],se=w[W*4+2],ie=L[U+W-1],ve=L[U+8+W-1];j+=ie*$-ve*se,K+=ie*se+ve*$,N+=L[U+16+W-1]*oe+L[U+24+W-1]*w[W*4+3]}b[0]=j,b[1]=N,b[2]=K}else b[0]=M[(te-1)*3],b[1]=M[(te-1)*3+1],b[2]=M[(te-1)*3+2];for(let j=0;j<3;j++){let N=V+j;if(Z&&H>>j&1){let K=v[j],U=e.res(ee+3+j,g0(g,j*2,b[j],z[j]),m?g0(g,j*2,f[N],z[j]):0),W=U*K+g[j*2],$=U*K+g[j*2+1],oe=Math.round(W),se=Math.round($);if(oe===se)f[N]=oe;else{let ie=(oe+.5-W)/($-W),ve=ie<0?0:ie>=1?7:Math.floor(ie*8);f[N]=oe+e.res(sh+ve,0,f[N]-oe)}}else f[N]=e.res(ee+j,Math.round(b[j]),f[N])}}let F=f[V],J=f[V+1],O=f[V+2];if(M[te*3]=F,M[te*3+1]=J,M[te*3+2]=O,te){let j=F-M[0],N=O-M[2];w[te*4]=j,w[te*4+1]=J-M[1],w[te*4+2]=N,w[te*4+3]=Math.sqrt(j*j+N*N)}re&&(C+=F,P+=J,q+=O),!Y&&(Z?(H&1&&x0(g,0,F,v[0],z[0]),H&2&&x0(g,2,J,v[1],z[1]),H&4&&x0(g,4,O,v[2],z[2])):(v0(g,0,F),v0(g,2,J),v0(g,4,O),Z=!0))}let X=-1;for(let te=0;te<R;te++){let V=(T+te)*4,re=_>>te&1,Y=rh+(B*8+(te<7?te:7))*4,ee;if(re&&X>=0)ee=e.res(Y,X,p[V]);else{let F=-1,J=-1;for(let j=te-1;j>=0;j--){let N=p[(T+j)*4];if(N>0&&N<255){F=j;break}J<0&&(J=j)}let O=F>=0?1:2;if(F<0&&(F=J),F>=0){let j=Math.round(p[(T+F)*4]+Yx*(M[te*3+1]-M[F*3+1]));j=j<0?0:j>255?255:j,ee=e.res(Y+O,j,p[V])}else ee=e.res(Y+3,0,p[V])}p[V]=ee,re&&X<0&&(X=ee)}let ne=T*4;for(let te=0;te<R;te++){let V=(T+te)*4,re=B*8+(te<7?te:7),Y=ah+re*3,ee=A&&A[te],F,J,O;if(te===0)F=E,J=s,O=k;else if(ee){let $=i[ne],oe=i[ne+1],se=i[ne+2],ie=ee[0],ve=ee[1],de=ee[2];J=$+ie[te-1],F=oe+ve[te-1],O=se+de[te-1];for(let we=1;we<te;we++){let ke=ne+we*4;J+=ie[we-1]*(i[ke]-$),F+=ve[we-1]*(i[ke+1]-oe),O+=de[we-1]*(i[ke+2]-se)}}else J=i[V-4],F=i[V-3],O=i[V-2];let j=e.res(Y+1,Math.round(F),i[V+1]),N=j-F,K=x[re],U=e.res(Y,Math.round(J+K[0]*N),i[V]),W=e.res(Y+2,Math.round(O+K[1]*N),i[V+2]);i[V]=U,i[V+1]=j,i[V+2]=W,te===0&&(s=U,E=j,k=W)}}}function ch(e){let t=0,n=()=>{let a=0,l=0,d;do d=e[t++],a+=(d&127)*2**l,l+=7;while(d&128);return a},o=new Uint32Array(eh*xl),r=new Uint8Array(eh*h0),c=n();for(let a=0;a<c;a++){let l=n(),d=n(),f=0,p=0;for(let i=0;i<d;i++){f+=n();let m=n();o[l*xl+f]=m|p<<16,r.fill(f,l*h0+p,l*h0+p+m),p+=m}}return{fc:o,lut:r}}var y0=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&h0-1,c=this.lut[t<<vl|r],a=this.fc[t*xl+c];if(o=(a&65535)*(o>>>vl)+r-(a>>>16),o<Jm){let f=this.buf;do o=(o<<8|f[this.p++])>>>0;while(o<Jm)}if(this.x=o,c<p0)return n+th(c);let l=c-p0,d=l>>2;return n+th(((4|l&3)<<d|this.raw(d))+p0-4)}};function lh(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==qx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function tg(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function fh(e,t,n,o,r,c=!1){let a=tg(n.nb,n.nv);for(let l=0;l<n.nb;l++)a.phase[l]=Zx(n.b0+l);return eg(new y0(e,o.rans,o.bits),r?new y0(e,r.rans,r.bits):null,a,t),c&&!r&&Qm(a,ih,n.b0,c===!0?65536:c),og(a)}var uh={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function og(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let a=0;a<t;a++)n[a*4]=e.root[a*3],n[a*4+1]=e.root[a*3+1],n[a*4+2]=e.root[a*3+2],o[a*2]=e.phase[a],r[a*4]=e.cnt[a],c[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:c.buffer}}function wl(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+o.a,a={rans:r.subarray(c,c+o.aRans),bits:r.subarray(c+o.aRans,c+o.aRans+o.aBits)},l=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a,b:l}}function bl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function ng(e){let t={},n=[];for(let[o,[r,c,a]]of Object.entries(uh)){let l=r*c,d=a==="b",f=new Uint8Array((d?e.nb:e.nv)*l);n.push({name:o,dst:f,stride:l,blade:d}),t[o]=f.buffer}return{views:t,put(o,r){let c=e.segments[o];for(let{name:a,dst:l,stride:d,blade:f}of n)l.set(new Uint8Array(r[a]),(f?c.b0:c.v0)*d)}}}var dh=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function rg(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let c=lh(e),a=c.segments,l=Math.min(a.length,o),d=ng(c),f=async()=>{let i=ch(bl(c,e));for(let[m,u]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:h,b:x}=wl(c,e,t,u);d.put(m,fh(i,c.params,u,h,x,r))}return{header:c,views:d.views}};if(!n||l<1||typeof Worker>"u")return f();let p=[];try{await new Promise((i,m)=>{let u=0,h=0,x=v=>{if(u>=a.length)return;let z=u++,{a:M,b:w}=wl(c,e,t,a[z]),g={i:z,seg:a[z],params:c.params,twins:r,a:dh(M),b:dh(w)};v.tables||(g.tables=bl(c,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let z=new Worker(n,{type:"module"});z.onmessage=({data:M})=>{if(M.error){m(new Error("meadow worker: "+M.error));return}try{d.put(M.i,M.views)}catch(w){m(w);return}++h===a.length?i():x(z)},z.onerror=M=>m(M.error||new Error("meadow worker: "+(M.message||"failed to start"))),p.push(z),x(z)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),f()}finally{for(let i of p)i.terminate()}return{header:c,views:d.views}}var w0=class{constructor(t,n){this.name=gl,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[gl];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return rg(o,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-r,c))})),this.decoded.then(o=>o.views[n.stream])):null}};async function mh(e,t,n,o){let r=new Uint32Array(e.count+1),c=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let d=e.getX(l);r[l+1]=r[l]+d,c[l]=Math.round(t.getX(l)*65535),(!n||c[l]<32768||c[l]===65535)&&(a+=d)}return{fileStart:r,bph:c,capacity:a}}async function hh(e,t,n,o,r=!1){let c=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!a?.normalized||!l?.normalized||c.itemSize!==3||a.itemSize!==3||l.itemSize!==4||c.data?.stride!==4||a.data?.stride!==4||c.offset||a.offset||l.isInterleavedBufferAttribute||c.count!==a.count||c.count!==l.count||!(c.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=c.array,f=a.array,p=l.array,i=t.length-1,m=t[i],u=r||m===c.count,h=u?d:new Int16Array(3*m),x=u?f:new Uint8Array(4*m);function v(z,M){let w=3*t[z],g=4*t[z];for(let b=z;b<M;b++){let y=4*t[b+1];for(let s=4*n[b];g<y;s+=4)h[w++]=d[s],h[w++]=d[s+1],h[w++]=d[s+2],x[g++]=f[s],x[g++]=f[s+1],x[g++]=f[s+2],x[g++]=p[s]}}for(let z=0;z<i;z+=8192)z&&await o(),v(z,Math.min(z+8192,i));return{position:new be(h.subarray(0,3*m),3,!0),paint(z,M,w){let g=new A1(x.subarray(4*M,4*w),4);z.setAttribute("color",new ts(g,3,0,!0)),z.setAttribute("_height4",new ts(g,1,3,!0))}}}var vr=e=>+(e/1048576).toFixed(1),b0="isola-visit";function ph(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function ag(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let c=r.geometry,a=0;for(let d of Object.values(c.attributes)){let f=d.isInterleavedBufferAttribute?d.data:d;t.has(f)||(t.add(f),a+=(d.isInterleavedBufferAttribute?f.stride*f.count:d.count*d.itemSize)*ph(d))}c.index&&!t.has(c.index)&&(t.add(c.index),a+=c.index.count*ph(c.index)),n+=a;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+a}),{bytes:n,by:o}}function sg(e,t=[]){let n=new Set,o=0,r=[],c=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||n.has(a)||!a.image)return;n.add(a);let l=a.image,d=l.width||0,f=l.height||0;if(!d||!f)return;let p=d*f*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);o+=p,r.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:f,mb:vr(p)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let d of l){for(let f of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(d[f]);if(d.uniforms)for(let f of Object.values(d.uniforms))c(f&&f.value)}});for(let a of t)c(a);return r.sort((a,l)=>l.mb-a.mb),{bytes:o,list:r}}function vh(e){let{renderer:t,scene:n}=e,o=[],r=!1,c=null;try{let p=localStorage.getItem(b0);(p==="loading"||p==="ready")&&(c="died while "+p),localStorage.setItem(b0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(b0,"left")}catch{}});let a=null,l=-1e9,d=(p=!0)=>{let i=performance.now();(p||!a||i-l>1e4)&&(a={geo:ag(n),tex:sg(n,e.extraTextures||[])},l=i);let{geo:m,tex:u}=a,h=(e.targets?e.targets():[]).map(y=>({...y,mb:vr(y.w*y.h*y.bpp)})),x=+h.reduce((y,s)=>y+s.mb,0).toFixed(1),v=o.slice().sort((y,s)=>y-s),z=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,M=performance.memory?vr(performance.memory.usedJSHeapSize):null,w=e.load?e.load():{},g=y=>w[y]===void 0?null:Math.round(w[y]-w.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:vr(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((y,s)=>s[1]-y[1]).slice(0,12).map(([y,s])=>[y,vr(s)])),texturesMB:vr(u.bytes),textures:u.list.slice(0,12),targetsMB:x,targets:h,totalMB:+(vr(m.bytes)+vr(u.bytes)+x+(M||0)).toFixed(0),heapMB:M,frame:z,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:c}};window.STATS=()=>d(!0);let f=null;if(e.overlay){f=document.createElement("pre"),f.id="stats",f.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(f);let p=()=>{let i=d(!1),m=i.tier||{};f.textContent=[`${i.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(p,1e3),setTimeout(p,100)}return{frame(p){p>0&&p<500&&(o.push(p),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(b0,"ready")}catch{}},snapshot:d}}var ig=.7,xh=.7,gh=1.3,cg=1.5,Sl=.25,lg=[2,3];function yh({camera:e,grid:t,eye:n=1.8,pad:o=ig}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o,room:1,close:!1,hold:!1};function c(h){let v=h.geometry.attributes.position;h.updateWorldMatrix(!0,!1);let z=new Q,M=new lt().setFromObject(h),w={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){z.fromBufferAttribute(v,g).applyMatrix4(h.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((z.x-w.x0)/w.cw))),s=Math.min(111,Math.max(0,Math.floor((z.z-w.z0)/w.ch)))*112+b;z.y>w.h[s]&&(w.h[s]=z.y)}for(let g=0;g<6;g++){let b=w.h.slice();for(let y=0;y<112;y++)for(let s=0;s<112;s++){let E=y*112+s;if(b[E]>-1e8)continue;let k=-1e9;for(let[S,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=s+S,D=y+T;if(R<0||D<0||R>=112||D>=112)continue;let B=b[D*112+R];B>k&&(k=B)}k>-1e8&&(w.h[E]=k)}}for(let g=0;g<12544;g++)w.h[g]<-1e8&&(w.h[g]=0);r.grid=w}function a(h,x){let v=r.grid;if(!v)return 0;let z=(h-v.x0)/v.cw-.5,M=(x-v.z0)/v.ch-.5;if(z<-1||M<-1||z>v.N||M>v.N)return 0;let w=Math.min(v.N-2,Math.max(0,Math.floor(z))),g=Math.min(v.N-2,Math.max(0,Math.floor(M))),b=Math.min(1,Math.max(0,z-w)),y=Math.min(1,Math.max(0,M-g)),s=v.h,E=v.N,k=s[g*E+w]*(1-b)+s[g*E+w+1]*b,S=s[(g+1)*E+w]*(1-b)+s[(g+1)*E+w+1]*b;return k*(1-y)+S*y}let l=new Q,d=new Q;function f(h,x,v){h.updateWorldMatrix(!0,!1),h.geometry.computeBoundingBox();let z=new Q;h.matrixWorld.decompose(new Q,new xo,z);let M=h.geometry.boundingBox.clone();M.min.x-=x/z.x,M.max.x+=x/z.x,M.min.y-=x/z.y,M.max.y+=x/z.y,M.min.z-=x/z.z,M.max.z+=x/z.z,r.boxes.push({mat:h.matrixWorld.clone(),inv:h.matrixWorld.clone().invert(),bb:M,tag:v})}function p(h,x){h.updateWorldMatrix(!0,!1);let v=h.geometry.attributes.position,z=new Q,M=[],w=0,g=0,b=-1e9;for(let B=0;B<v.count;B+=Math.max(1,Math.floor(v.count/2e3)))z.fromBufferAttribute(v,B).applyMatrix4(h.matrixWorld),M.push([z.x,z.z]),w+=z.x,g+=z.z,b=Math.max(b,z.y);w/=M.length,g/=M.length;let y=0,s=0,E=0;for(let[B,L]of M)y+=(B-w)**2,s+=(B-w)*(L-g),E+=(L-g)**2;let k=.5*Math.atan2(2*s,y-E),S=Math.cos(k),T=Math.sin(k),R=1e9,D=-1e9;for(let[B,L]of M){let A=(B-w)*S+(L-g)*T;R=Math.min(R,A),D=Math.max(D,A)}r.lines.push({ax:w+S*R,az:g+T*R,bx:w+S*D,bz:g+T*D,r:x,top:b+x})}function i(h,x){let v=h.dot(x);v<0&&h.addScaledVector(x,-v)}function m(h){let x=1e9;for(let z of r.boxes)x=Math.min(x,z.bb.clampPoint(l.copy(h).applyMatrix4(z.inv),l).applyMatrix4(z.mat).distanceTo(h));for(let z of r.lines){let M=z.bx-z.ax,w=z.bz-z.az,g=Math.min(1,Math.max(0,((h.x-z.ax)*M+(h.z-z.az)*w)/(M*M+w*w||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(h.x-z.ax-g*M,h.z-z.az-g*w)-z.r),Math.max(0,h.y-z.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(h.x-v.x,h.z-v.z)-v.r),Math.max(0,h.y-v.top)))),x}function u(h){let x=e.position;for(let g of r.boxes){if(l.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let b=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],y=0;for(let s=1;s<6;s++)b[s]<b[y]&&(y=s);y===0?l.x=g.bb.min.x:y===1?l.x=g.bb.max.x:y===3?l.y=g.bb.max.y:y===4?l.z=g.bb.min.z:l.z=g.bb.max.z,x.copy(l.applyMatrix4(g.mat)),h&&(d.set(y===0?-1:y===1?1:0,y===3?1:0,y===4?-1:y===5?1:0).transformDirection(g.mat),i(h,d))}for(let g of r.lines){if(x.y>g.top)continue;let b=g.bx-g.ax,y=g.bz-g.az,s=b*b+y*y||1,E=Math.min(1,Math.max(0,((x.x-g.ax)*b+(x.z-g.az)*y)/s)),k=x.x-(g.ax+E*b),S=x.z-(g.az+E*y),T=Math.hypot(k,S);if(T<g.r){let R=g.r/Math.max(T,1e-4);x.x=g.ax+E*b+k*R,x.z=g.az+E*y+S*R,h&&T>1e-4&&i(h,d.set(k/T,0,S/T))}}let v=r.trunk;if(v&&x.y<v.top){let g=x.x-v.x,b=x.z-v.z,y=Math.hypot(g,b);if(y<v.r){let s=v.r/Math.max(y,1e-4);x.x=v.x+g*s,x.z=v.z+b*s,h&&y>1e-4&&i(h,d.set(g/y,0,b/y))}}let z=m(x);r.close=z<lg[r.close?1:0];let M=r.close?Math.min(e.near,Sl):r.was&&!r.hold?cg:e.near;r.was=r.close,M!==e.near&&(e.near=M,e.updateProjectionMatrix());let w=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<w&&(x.y=w,h&&h.y<0&&(h.y=0))}return{COLLIDE:r,solid:m,groundY:a,registerBox:f,registerLine:p,buildGroundGrid:c,collideCamera:u}}function wh({camera:e,controls:t,canvas:n,hud:o,stickEl:r,collideCamera:c,fov0:a,touchFirst:l,onHeroKey:d,groundY:f=null,locked:p=()=>!1}){let i=o,m=0,u={on:!0,vel:new Q,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function h(){let _=new Q;e.getWorldDirection(_),u.pitch=Math.asin(Ko.clamp(_.y,-1,1)),u.yaw=Math.atan2(-_.x,-_.z),u.roll=0,u.vel.set(0,0,0),u.lookX=u.lookY=0}let x={f:0,r:0},v=!1;function z(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,i.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let M=_=>{_.pointerId===u.dragId&&(u.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",_=>{if(!(p()||!u.on||_.button>1)&&(_.pointerType==="touch"&&z(),!u.drag)){u.drag=!0,u.dragId=_.pointerId,u.lastX=_.clientX,u.lastY=_.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(_.pointerId)}catch{}}}),addEventListener("pointermove",_=>{if(p()||!u.on||!u.drag||_.pointerId!==u.dragId)return;let H=_.pointerType==="touch"?.003:.0016,C=P=>Math.max(-150,Math.min(150,P));u.lookX-=C(_.clientX-u.lastX)*H,u.lookY-=C(_.clientY-u.lastY)*H,u.lastX=_.clientX,u.lastY=_.clientY}),addEventListener("pointerup",M),addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("contextmenu",_=>{_.preventDefault(),u.drag&&M({pointerId:u.dragId})});let w=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function b(_){let H=_.clientX-g.cx,C=_.clientY-g.cy,P=Math.hypot(H,C),q=Math.min(P/g.R,1),Z=P>0?H/P:0,X=P>0?C/P:0,ne=q<.12?0:(q-.12)/.88;x.r=Z*ne,x.f=-X*ne,w.style.transform=`translate(${(Z*q*g.R).toFixed(1)}px, ${(X*q*g.R).toFixed(1)}px)`}function y(_){_&&_.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",_=>{if(p()||g.id>=0)return;z();let H=r.getBoundingClientRect();g.cx=H.left+H.width/2,g.cy=H.top+H.height/2,g.id=_.pointerId,r.classList.add("live");try{r.setPointerCapture(_.pointerId)}catch{}b(_),_.preventDefault()}),r.addEventListener("pointermove",_=>{_.pointerId===g.id&&b(_)}),r.addEventListener("pointerup",y),r.addEventListener("pointercancel",y),r.addEventListener("lostpointercapture",y),l&&z();function s(_){if(p())return;let C=_>0&&Math.abs(u.lookX)+Math.abs(u.lookY)<1e-7&&!A()?1:1-Math.exp(-_*14),P=u.lookX*C,q=u.lookY*C;u.lookX-=P,u.lookY-=q,u.yaw+=P,u.pitch=Ko.clamp(u.pitch+q,-1.25,1.25);let Z=u.yaw,X=u.pitch,ne=Math.cos(X);u.push.f=(S.w?1:0)-(S.s?1:0)+x.f,u.push.r=(S.d?1:0)-(S.a?1:0)+x.r;let te=u.ground,V=te&&te.update(e.position,_),re=!!(V&&V.walk),Y=re?R.set(-Math.sin(Z),0,-Math.cos(Z)):R.set(-Math.sin(Z)*ne,Math.sin(X),-Math.cos(Z)*ne),ee=D.set(Math.cos(Z),0,-Math.sin(Z)),F=B.set(0,0,0);S.w&&F.add(Y),S.s&&F.sub(Y),S.d&&F.add(ee),S.a&&F.sub(ee),(x.f||x.r)&&F.addScaledVector(Y,x.f).addScaledVector(ee,x.r);let J=F.lengthSq()>0,O=f?f(e.position.x,e.position.z):0,j=O>.15?1-Math.min(1,Math.max(0,(e.position.y-O-6)/14)):0,N=V?V.speed:18,K=N+(Math.min(N,9)-N)*j;if(J){let W=F.length();F.multiplyScalar(K*Math.min(W,1)/W)}let U=J?4:6;if(J&&(m+=_,m>=.65&&i.classList.add("used")),u.vel.lerp(F,1-Math.exp(-_*U)),!J&&u.vel.lengthSq()<1e-4&&u.vel.set(0,0,0),e.position.addScaledVector(u.vel,_),re)te.constrain(e.position,u.vel,_);else{e.position.y<1.2&&(e.position.y=1.2,u.vel.y<0&&(u.vel.y=0));let W=e.position.x-14.5,$=e.position.z,oe=Math.hypot(W,$);oe>300&&(e.position.x=14.5+W*300/oe,e.position.z=$*300/oe)}u.roll=0,e.rotation.set(X,Z,0,"YXZ"),re||c(u.vel),t.target.copy(e.position).addScaledVector(Y,60)}let E=new Set(["w","a","s","d"]);function k(_){return _ instanceof Element&&!!_.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",_=>{if(p()||_.repeat||_.isComposing||_.metaKey||_.ctrlKey||_.altKey||k(_.target))return;let H=_.key.toLowerCase();if(H==="h"){u.ground?.guiding||d();return}E.has(H)&&(S[H]=!0,i.querySelector(`[data-key="${H}"]`).classList.add("held"),_.preventDefault())}),addEventListener("keyup",_=>{let H=_.key.toLowerCase();E.has(H)&&(S[H]=!1,i.querySelector(`[data-key="${H}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function T(){for(let _ in S)S[_]=!1;i.querySelectorAll(".held").forEach(_=>_.classList.remove("held")),u.drag=!1,document.body.classList.remove("dragging"),u.lookX=u.lookY=0,u.vel.set(0,0,0),y()}addEventListener("blur",T),addEventListener("focusin",_=>{k(_.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new Q,D=new Q,B=new Q;function L(_){if(p()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),D.set(-R.z,0,R.x);let H=Math.max(t.getDistance(),8)*.2*_;B.set(0,0,0),S.w&&B.addScaledVector(R,H),S.s&&B.addScaledVector(R,-H),S.d&&B.addScaledVector(D,H),S.a&&B.addScaledVector(D,-H),e.position.add(B),t.target.add(B);let C=t.target.x-14.5,P=t.target.z,q=Math.hypot(C,P);if(q>260){let Z=260/q,X=new Q(C*(Z-1),0,P*(Z-1));t.target.add(X),e.position.add(X)}}function A(){return S.w||S.a||S.s||S.d||!!(x.f||x.r)||u.drag||u.vel.lengthSq()>1e-4||Math.abs(u.lookX)+Math.abs(u.lookY)>1e-4}return{FLY:u,MOVE:x,KEYS:S,syncFromCamera:h,fly:s,walk:L,releaseMovement:T,enableTouch:z,active:A,get touchActive(){return v}}}function bh({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:c,onDprChange:a,light:l=!1,hooks:d={}}){let f=n||t.get("tier")==="phone"||l;f&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let p=L=>Math.min(L,l?1:f?1.5:2),i=p(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,u=m(),h=f?2e6:42e5,x=L=>{let A=innerWidth*innerHeight*L*L;return A>h?L*Math.sqrt(h/A):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:f?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},z=1/0;function M(){e.setDrawingBufferSize(innerWidth,innerHeight,x(u)),a()}function w(L){u=L,M()}let g,b=!1;function y(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function s(){return b?(b=!1,M(),!0):!1}function E(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=p(devicePixelRatio),u=Math.min(m(),z),y(),E()},{once:!0})}E();function k(L){let A=[];if(L.dpr!==void 0){if(L.dpr>=u)return null;let _=z;z=L.dpr,w(Math.min(u,z)),A.push(()=>{z=_,w(Math.min(m(),z))})}if(L.mirror){let _=c();if(!_)return null;let H=_.width;_.setSize(L.mirror,L.mirror),A.push(()=>_.setSize(H,H))}if(L.shadow){let _=r.shadow;r.shadow=Math.min(r.shadow||4096,L.shadow),A.push(()=>{r.shadow=_})}if(L.mirrorHalf){let _=r.mirrorHalf;r.mirrorHalf=!0,A.push(()=>{r.mirrorHalf=_})}if(L.shadowHold){let _=r.shadowHold;r.shadowHold=!0,A.push(()=>{r.shadowHold=_})}if(L.kuwHalf&&d.kuwHalf){let _=d.kuwHalf(!0);A.push(()=>d.kuwHalf(_))}if(L.samples!==void 0&&d.samples){let _=d.samples(L.samples);A.push(()=>d.samples(_))}if(L.bladeNear!==void 0&&d.bladeNear){let _=d.bladeNear(L.bladeNear);A.push(()=>d.bladeNear(_))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let _ of A)_();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let S=2e3,T=1e4;function R(L){return L.sort((A,_)=>A-_),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],A=0,_=performance.now(),H=C=>{let P=C-_;_=C,P>0&&P<200&&(L.push(P),A+=P),A>=S&&L.length>=30&&(v.period=Math.min(v.period,R(L)),L.length=0,A=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(H)};requestAnimationFrame(C=>{_=C,requestAnimationFrame(H)})}function D(L,A,_=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<S||v.dts.length<30))return;let H=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,R(H));let C=Math.max(1.5*v.period,_),P=0;for(let Z of H)Z>C&&P++;if(v.late=P/H.length,v.late>.2){if(v.calm=0,A-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let Z=v.step++,X=k(v.ladder[Z]);if(X){v.undo.push({i:Z,undo:X}),v.lastDown=A;break}}return}v.calm=v.late<.02?v.calm+S:0;let q=v.undo[v.undo.length-1];v.calm<T||!q||(v.ups[q.i]||0)>=2||(v.undo.pop(),q.undo(),v.step=q.i,v.ups[q.i]=(v.ups[q.i]||0)+1,v.calm=0,v.lastStepUp=A)}return{memory:f,light:l,TIER:v,get dpr(){return u},fitDpr:x,applyDpr:w,tierApply:k,tierStep:D,wholeLadder:()=>{for(let L of v.ladder)k(L);v.step=v.ladder.length},requestResize:y,resizeForFrame:s,get resizePending(){return b}}}function Ml(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Sh(e){let n=new Uint8Array(131072),o=30263;function r(i,m){let u=new Float32Array(i*m);for(let h=0;h<u.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,u[h]=o/4294967296-.5;return(h,x)=>{let v=h*i/256,z=x*m/256,M=Math.floor(v),w=Math.floor(z),g=v-M,b=z-w,y=s=>u[s*i+M]*(1-g)+u[s*i+(M+1)%i]*g;return y(w)*(1-b)+y((w+1)%m)*b}}let c=r(256,256),a=r(108,132),l=r(36,95),d=r(21,18),f=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let m=0;m<256;m++){let u=2*(i*256+m),h=l(m,i);n[u]=f(.54*c(m,i)+.67*a(m,i)+.38*h),n[u+1]=f(1.08*d(m,i)+.46*h)}let p=new e.DataTexture(n,256,256,e.RGFormat);return p.wrapS=p.wrapT=e.RepeatWrapping,p.minFilter=p.magFilter=e.LinearFilter,p.needsUpdate=!0,p}function Mh({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Yn(2,2,{minFilter:Kn,magFilter:Kn,colorSpace:dn,samples:t});o.depthTexture=new li(2,2),o.depthTexture.type=S1;let r=new Yr,c=new T1(-1,1,1,-1,0,1),a=new _t({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Sh(Fe)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new Re(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Le(new Zn(2,2),a));let l=n,d,f;function p(){let S=l?Kn:wr,T={type:Xn,minFilter:S,magFilter:S,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),f?.dispose(),d=new Yn(2,2,{...T,minFilter:wr,magFilter:wr}),f=new Yn(2,2,T)}p();let i=new _t({glslVersion:K0,uniforms:{tA:{value:null},uStep:{value:new Re}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new _t({glslVersion:K0,uniforms:{tA:{value:null},uStep:{value:new Re}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),u=new Yr,h=new Yr;u.add(new Le(new Zn(2,2),i)),h.add(new Le(new Zn(2,2),m));let x=(()=>{let S=e.getContext();return!!(S.getExtension("EXT_color_buffer_float")||S.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let S=e.getPixelRatio(),T=Math.floor(innerWidth*S),R=Math.floor(innerHeight*S);o.setSize(T,R);let D=l?.5:1;d.setSize(Math.ceil(T*D),Math.ceil(R*D)),f.setSize(d.width,d.height),a.uniforms.tDepth.value=o.depthTexture,a.uniforms.uRes.value.set(T,R)}v();let z=null,M=S=>{z=S};function w(S,T,R){a.uniforms.uNear.value=T.near,a.uniforms.uFar.value=T.far,e.setRenderTarget(o),e.render(S,T);let D=z?z(o,T):o.texture;a.uniforms.tDiffuse.value=D;let B=x&&!R.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(B){let _=i.uniforms;_.tA.value=D,_.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(u,c),m.uniforms.tA.value=d.texture,m.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(f),e.render(h,c),a.uniforms.tBox.value=f.texture}let L=a.defines,A=a.uniforms.uCel.value>.001?1:0;(L.FAST!==+B||L.CEL!==A)&&(L.FAST=+B,L.CEL=A,a.needsUpdate=!0),e.setRenderTarget(null),e.render(r,c)}async function g(S,T,R=null,D=[]){let B=e.getRenderTarget(),L=S.fog;try{e.setRenderTarget(o);let A=R?e.compileAsync(b(R),T,S):e.compileAsync(S,T),_=null;try{S.fog=null,_=D.length&&e.compileAsync(b(D),T,S)}finally{S.fog=L}let H=x&&Promise.all([u,h].map(P=>e.compileAsync(P,c)));e.setRenderTarget(null),a.defines.FAST=+x;let C=e.compileAsync(r,c);await Promise.all([A,_,H,C])}finally{e.setRenderTarget(B)}}let b=S=>({traverse:T=>S.forEach(T),traverseVisible(){}});function y(S,T,R){let D=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(b([S]),R,T)}finally{e.setRenderTarget(D)}}function s(S){o.samples!==S&&(o.samples=S,o.dispose())}function E(S){l!==!!S&&(l=!!S,p(),v())}return{material:a,resize:v,render:w,setDay:M,prepare:g,prepareOne:y,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:s,setKuwaharaHalf:E,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function S0(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function Eh(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),c=Math.hypot(o,r);return c<=8?1:1-S0(8,32,c)*(1-S0(.06,.16,(t.y-.02)/c))}function zh(e,t,n,o){let r=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!r?.data||!c||t.y>10||t.y<.5)return n;let{width:a,height:l,data:d}=r,f=(t.x-c.x)*a/c.z-1,p=(t.z-c.y)*l/c.w-1;if(!(f>=-.5&&p>=-.5&&f<a-1&&p<l-1))return n;let i=Math.max(0,f),m=Math.max(0,p),u=Math.floor(i),h=Math.floor(m),x=i-u,v=m-h,z=4*(u+h*a)+3,M=z+4*a,w=d[z]+(d[z+4]-d[z])*x,g=d[M]+(d[M+4]-d[M])*x,b=8-(w+(g-w)*v)*(16/255),y=S0(2.9,6.3,b)*(1-S0(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*y}var Is=class e extends Le{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ci;let o=this,r=n.color!==void 0?new Oe(n.color):new Oe(8355711),c=n.textureWidth||512,a=n.textureHeight||512,l=n.clipBias||0,d=n.shader||e.ReflectorShader,f=n.multisample!==void 0?n.multisample:4,p=new k1,i=new Q,m=new Q,u=new Q,h=new Pe,x=new Q(0,0,-1),v=new Tt,z=new Q,M=new Q,w=new Tt,g=new Pe,b=new Pe,y=this.camera,s=new Yn(c,a,{samples:f,type:Xn}),E=new Pe;this.projectionInverse=E,n.soft&&(s.texture.generateMipmaps=!0,s.texture.minFilter=w1,s.depthTexture=new li(c,a));let k=new _t({name:d.name!==void 0?d.name:"unspecified",uniforms:z1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});k.uniforms.tDiffuse.value=s.texture,k.uniforms.color.value=r,k.uniforms.textureMatrix.value=g,this.material=k,this.onBeforeRender=function(S,T,R){if(o.holdAll&&!o.holdDirection||(m.setFromMatrixPosition(o.matrixWorld),u.setFromMatrixPosition(R.matrixWorld),h.extractRotation(o.matrixWorld),i.set(0,0,1),i.applyMatrix4(h),z.subVectors(m,u),z.dot(i)>0))return;if(z.reflect(i).negate(),z.add(m),h.extractRotation(R.matrixWorld),x.set(0,0,-1),x.applyMatrix4(h),x.add(u),M.subVectors(m,x),M.reflect(i).negate(),M.add(m),y.position.copy(z),o.holdAll){y.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(y.matrixWorldInverse),g.multiply(o.matrixWorld);return}if(y.up.set(0,1,0),y.up.applyMatrix4(h),y.up.reflect(i),y.lookAt(M),y.far=R.far,y.updateMatrixWorld(),y.projectionMatrix.copy(R.projectionMatrix),y.projectionMatrix.elements[8]*=-1,o.margin>1){let H=y.projectionMatrix.elements,C=o.margin;H[0]/=C,H[5]/=C,H[8]/=C,H[9]/=C}{let H=y.projectionMatrix.elements,C=H[14]/(H[10]-1),P=6e4;H[10]=-(P+C)/(P-C),H[14]=-2*P*C/(P-C)}b.copy(y.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(y.projectionMatrix),g.multiply(y.matrixWorldInverse),g.multiply(o.matrixWorld),p.setFromNormalAndCoplanarPoint(i,m),p.applyMatrix4(y.matrixWorldInverse),v.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let D=y.projectionMatrix;if(w.x=(Math.sign(v.x)+D.elements[8])/D.elements[0],w.y=(Math.sign(v.y)+D.elements[9])/D.elements[5],w.z=-1,w.w=(1+D.elements[10])/D.elements[14],v.multiplyScalar(2/v.dot(w)),D.elements[2]=v.x,D.elements[6]=v.y,D.elements[10]=v.z+1-l,D.elements[14]=v.w,o.holdTexture)return;E.copy(D).invert(),o.visible=!1;let B=S.getRenderTarget(),L=S.xr.enabled,A=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(s),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(T,y),S.xr.enabled=L,S.shadowMap.autoUpdate=A,S.setRenderTarget(B);let _=R.viewport;_!==void 0&&S.state.viewport(_),o.visible=!0},this.getRenderTarget=function(){return s},this.dispose=function(){s.dispose(),o.material.dispose()}}};Is.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function kh(e){let t=null,n=!1,o=!1,r=!1,c=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,c=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(a,t),c=l+(r?75:240)))},end(){n&&(e.endQuery(a),n=!1)}}}function Th(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function _h({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:c,boatWaterline:a,sun:l,dev:d=[],ground:f=null,mirror:{MIRROR:p,MIRROR_KEEP:i,LOD:m,knobs:u,applyBladeLod:h,skip:x=[],leaf:v=null,holdFrame:z=null,lods:M=null}}){let w=new Is(new di(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});w.margin=o?1.12:1;{let A=e.getContext();!A.getExtension("EXT_color_buffer_float")&&!A.getExtension("EXT_color_buffer_half_float")&&(w.getRenderTarget().texture.type=b1)}w.rotation.x=-Math.PI/2,w.position.set(14.5,.02,0);let g=w.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Q)},g.uniforms.uBoatCenter={value:new Re},a.then(A=>{fg(A).forEach((_,H)=>g.uniforms.uBoatPlanes.value[H].set(..._)),g.uniforms.uBoatCenter.value.set(...A.center),g.uniforms.uBoatPointCount.value=A.polygon.length}).catch(A=>console.error(A));let b=w.getRenderTarget(),y=kh(e.getContext()),s=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:w.projectionInverse},uMirrorRad:{value:new Re(1,1)},uMirrorSize:{value:new Re(b.width,b.height)},uSoft:{value:new Re(.008,1)}}),g.uniforms.uSun=l;let E=Array.from({length:6},()=>new Tt(0,0,0,0));g.uniforms.uRip={value:E},g.uniforms.uGlitter={value:new Tt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:it.axis,uBoatHeave:it.heave,uBoatRoll:it.roll,uBoatPitch:it.pitch}),g.uniforms.uCamF={value:new Re(0,-1)},g.uniforms.uVfov={value:Ko.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},f&&Object.assign(g.uniforms,f.uniforms,{uBedTile:Qr.bed}),o&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let A of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+A.toUpperCase()]:""});w.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:w.matrixWorld.clone().invert()},g.polygonOffset=!1,f&&(g.blending=h1,g.blendSrcAlpha=p1,g.blendDstAlpha=v1),g.vertexShader=`
    uniform mat4 uShMatrix; varying vec4 vShCoord;
    varying vec4 vWaterShadow;
    ${f?"uniform vec4 uGroundBox; uniform vec2 uShSize;":""}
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
      ${f?`



      vec2 halfGrid=.5*uGroundBox.zw, mid=uGroundBox.xy+halfGrid;
      vec2 centre=(uShMatrix*vec4(mid.x,15.,mid.y,1.)).xy;
      vec2 radius=abs(uShMatrix[0].xy)*halfGrid.x+abs(uShMatrix[2].xy)*halfGrid.y+abs(uShMatrix[1].xy)*17.;
      radius+=vec2(1.52/${(2*To.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,g.fragmentShader=`
    ${uo}
    ${f?`#define WATER_GROUND
`+kn+j1:""}
    ${Cu}
    ${tf}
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
    }`;{let A=w.onBeforeRender,_=new io,H=new Pe,C=[];w.drawMirror=function(...q){if(u.noMirror)return;let Z=u.mirrorHoldMode!=="texture";w.holdAll=S&&Z,w.holdDirection=u.mirrorHoldMode==="direction",w.holdTexture=S&&!Z;let X=()=>{A.apply(this,q);let re=w.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(re[0]/2,re[5]/2),g.uniforms.uMirrorSize.value.set(b.width,b.height)};if(S){(!w.holdAll||w.holdDirection)&&X();return}T.copy(t.matrixWorld),R.copy(t.projectionMatrix),s=performance.now(),M&&M.mirror(),p.value=1;let ne=c.lite.value;ne&&u.mirrorPlain!==!1&&(c.lite.value=2);let te=i.value;u.mirrorKeep===void 0&&(i.value=zh(f,t.position,te,o));let V=u.mirrorKeep===void 0?Eh(f,t.position):0;h(t,i.value,m.value>=.5,u.lodRangeOff,!0,V),v&&v.mirror();for(let re of x)C.push(re.visible),re.visible=!1;try{X()}finally{p.value=0,c.lite.value=ne,i.value=te;for(let re=x.length-1;re>=0;re--)x[re].visible=C.pop();v&&v.main(),M&&M.main(),h(t,1,m.value>=.5,u.lodRangeOff)}};let P=n.onAfterShadows;n.onAfterShadows=function(q,Z,X){P&&P.apply(this,arguments),!(X!==t||!w.visible)&&(H.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),_.setFromProjectionMatrix(H),(!w.frustumCulled||_.intersectsObject(w))&&w.drawMirror(q,Z,X))},w.onBeforeRender=function(q,Z,X){X===t&&y.begin(performance.now())},w.onAfterRender=function(q,Z,X){X===t&&y.end()}}w.renderOrder=1,n.add(w);let k=new Q,S=!1,T=new Pe,R=new Pe,D=()=>u.mirrorHold!==void 0&&u.mirrorHold!==null?!!u.mirrorHold:(u.mirrorHalf!==void 0?u.mirrorHalf:o)&&!u.mirrorEveryFrame&&!!(z?z():(B++&1)===1),B=0;function L(A,_,H=!1,C=null){let P=C?Math.hypot(A.position.x-C.x,A.position.z-C.z):1/0,q=H?0:Ko.smoothstep(P,3.2,6.4);_.value=w.position.y=.02+q*(J1(g.uniforms.uTime.value)-.02),w.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(w.matrixWorld).invert(),A.updateWorldMatrix(!0,!1);let Z=T.equals(A.matrixWorld)&&R.equals(A.projectionMatrix),X=y.update(Z),ne=performance.now()-s;u.mirrorHold!=null||u.mirrorEveryFrame||u.mirrorHalf===!1?S=D()&&(u.mirrorHold!=null||Z):S=Th(Z,X,ne,o,D()),!(S&&u.mirrorHoldMode!=="texture")&&(A.getWorldDirection(k),w.material.uniforms.uCamPitch.value=Math.min(Math.max(-k.y,0),1),w.material.uniforms.uVfov.value=Ko.degToRad(A.fov),k.y=0,k.lengthSq()>1e-6&&(k.normalize(),w.material.uniforms.uCamF.value.set(k.x,k.z)))}return{mesh:w,updateCamera:L,ripples:E}}function fg({polygon:e,center:t}){return e.map(([n,o],r)=>{let[c,a]=e[(r+1)%e.length],l=Math.hypot(c-n,a-o);if(!l)return[0,0,1];let d=(a-o)/l,f=(n-c)/l;return[d,f,d*(n-t[0])+f*(o-t[1])]})}var M0=.008333333333333333,El=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Rh(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function Lh(){return{remainder:0,trunk:Rh(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Rh(.53+.3*El(t),.3+.12*El(t+9),.95+.35*El(t+3),2.2))}}function Ah(e,t,n,o){let r=Math.hypot(...t),c=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=c*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function Hh(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=M0;)Ah(e.trunk,n,null,M0),e.branches.forEach((r,c)=>Ah(r,o[c],e.trunk.a,M0)),e.remainder-=M0}var qs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Dh({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new Re,bbox:null,dynamics:Lh(),uTrunk:{value:new Re},uBranch:{value:Array.from({length:6},()=>new Re)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Re},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let f=e();f.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let p=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(m,u)=>{let h=u*2.39996323;return f.at(this.cx+Math.cos(h)*this.uWidth.value*.3,this.base+this.height*(.42+u*.095),this.cz+Math.sin(h)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Hh(this.dynamics,d,p,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,u)=>m.fromArray(this.dynamics.branches[u].d))}},o={centers:{value:qs.centers.map(d=>new Q(d[0],d[1],d[2]))},radii:{value:qs.radii.map(d=>new Q(...d))},right:{value:new Q(...qs.right)},depth:{value:new Q(...qs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function c(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let f=performance.now(),p=d.image.width,i=d.image.height,m=document.createElement("canvas");m.width=p,m.height=i;let u=m.getContext("2d",{willReadFrequently:!0});u.drawImage(d.image,0,0);let h=u.getImageData(0,0,p,i),x=h.data,v=p*i,z=new Float32Array(v),M=0,w=0,g=0,b=0;for(let S=0;S<v;S++){let T=x[S*4],R=x[S*4+1],D=x[S*4+2],B=(Math.max(T,R,D)-Math.min(T,R,D))/255,L=Math.min(Math.max((B-.05)/.07,0),1),A=L*L*(3-2*L);z[S]=A,A>.95&&(M+=T,w+=R,g+=D,b++)}let y=M/Math.max(b,1),s=w/Math.max(b,1),E=g/Math.max(b,1),k=228;for(let S=0;S<v;S++){let T=z[S],R=S*4;if(T<.5)x[R]=y,x[R+1]=s,x[R+2]=E;else if(T<1)for(let D=0;D<3;D++)x[R+D]=Math.min(255,Math.max(0,(x[R+D]-(1-T)*k)/T));x[R+3]=Math.round(T*255)}u.putImageData(h,0,0),d.image=m,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${b} leaf texels of ${v}, backdrop -> (${y|0},${s|0},${E|0}), ${(performance.now()-f).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:c,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Bh({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:c}){let a=new Do,l={base:new Q(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new F1("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let u=m.shadow.camera;u.left=-To.half,u.right=To.half,u.top=To.half,u.bottom=-To.half,u.near=To.near,u.far=To.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let h=new Xr;h.position.set(8,2,0),a.add(h),m.target=h,a.add(m),a.add(new W1("#f4f2e8","#aeb492",.45)),l.light=m,d(.5)}function d(m){l.t=m;let u=(m-.5)*Math.PI*.85,h=l.base.clone().applyAxisAngle(new Q(0,1,0),u);t.value.copy(h).negate(),l.light.position.copy(h.multiplyScalar(-420)).add(l.light.target.position)}function f(m){n.value=m?1:0,o.value=m?1:0,m?e.add(a):e.remove(a)}function p(){if(!l.light)return;let m=c.shadow||4096;if(m!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(m,m),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let u=4096/m;l.light.shadow.bias=-8e-5*u,l.light.shadow.normalBias=.055*u}}function i(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=a.parent===e&&l.light.shadow.map?r.strength??1:0)}return{SUN:l,sunRig:a,placeSun:d,setLiveLight:f,updateShadowMapSize:p,updateShadowUniforms:i}}var E0=e=>e.userData.castIndex||e.geometry.index;function Ch({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,c=e.getContext(),a=new Do,l=new WeakSet,d=new WeakMap,f=[],p=[],i=[],m=[],u=[],h=[],x=null,v=!0,z=[],M=new Mo,w=new Q,g=new Pe,b=new Q,y=!0,s=null,E=2,k=.1,S=3;function T(V,re,Y,ee,F=!1){let J=V.geometry;if(!J||V.isInstancedMesh||V.isBatchedMesh||V.isSkinnedMesh||V.morphTargetInfluences||(!J.boundingSphere&&J.attributes.position?.array&&J.computeBoundingSphere(),!J.boundingSphere||!isFinite(J.boundingSphere.radius)||!re.camera.isOrthographicCamera))return null;M.copy(J.boundingSphere).applyMatrix4(V.matrixWorld);let O=re.camera,j=Y*O.zoom/(O.right-O.left),N=ee*O.zoom/(O.top-O.bottom),K=J.attributes._flower_root&&J.attributes.flowerWind?.normalized,U=K||F&&!V.customDepthMaterial?.52:E+k*M.radius,W,$;if((K||F)&&J.boundingBox&&!J.boundingBox.isEmpty()){g.multiplyMatrices(re.matrix,V.matrixWorld);let de=g.elements;J.boundingBox.getCenter(w).applyMatrix4(g),J.boundingBox.getSize(b).multiplyScalar(.5),W=(Math.abs(de[0])*b.x+Math.abs(de[4])*b.y+Math.abs(de[8])*b.z)*Y+U*j,$=(Math.abs(de[1])*b.x+Math.abs(de[5])*b.y+Math.abs(de[9])*b.z)*ee+U*N}else w.copy(M.center).applyMatrix4(re.matrix),W=(M.radius+U)*j,$=(M.radius+U)*N;let oe=Math.max(0,Math.floor(w.x*Y-W)-S),se=Math.min(Y,Math.ceil(w.x*Y+W)+S),ie=Math.max(0,Math.floor(w.y*ee-$)-S),ve=Math.min(ee,Math.ceil(w.y*ee+$)+S);return isFinite(oe+ie+se+ve)?se>oe&&ve>ie?[oe,ie,se,ve]:[0,0,0,0]:null}let R=V=>(V[2]-V[0])*(V[3]-V[1]);function D(V,re){V[0]=Math.min(V[0],re[0]),V[1]=Math.min(V[1],re[1]),V[2]=Math.max(V[2],re[2]),V[3]=Math.max(V[3],re[3])}function B(V,re){if(!z.length)return 0;if(z.length===1)return R(z[0])/(V*re);let Y=z[0].slice(),ee=0;for(let F of z)D(Y,F),ee+=R(F);return z.length>1&&R(Y)<=ee&&(z.length=1,z[0]=Y,ee=R(Y)),ee/(V*re)}let L={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},A=()=>{},_=V=>!!(V.userData.shadowDynamic||V.customDepthMaterial&&!V.userData.shadowStatic||V.isSkinnedMesh||V.morphTargetInfluences||l.has(V)),H=V=>{u.push(V,V.visible,V.side,V.shadowSide,V.alphaTest,V.map,V.alphaMap)};function C(V){f.length=p.length=m.length=u.length=0;let re=t.shadow;u.push(re.mapSize.x,re.mapSize.y);for(let Y of re.matrix.elements)u.push(Y);V.traverseVisible(Y=>{if(!Y.castShadow||!(Y.isMesh||Y.isLine||Y.isPoints))return;let ee=d.get(Y);if(ee&&!l.has(Y)&&!Y.matrixWorld.equals(ee.matrix)&&l.add(Y),_(Y)){m.push(Y);return}f.push(Y);let F=Y.geometry;ee&&ee.index!==E0(Y)&&p.push(Y),u.push(Y,F,F.drawRange.start,F.drawRange.count,Y.frustumCulled,Y.customDepthMaterial),Array.isArray(Y.material)?Y.material.forEach(H):H(Y.material)}),L.staticCasters=f.length,L.dynamicCasters=m.length}let P=V=>V.isMesh&&!V.isInstancedMesh&&!V.isBatchedMesh&&!Array.isArray(V.material)&&!V.material.displacementMap&&(!V.customDepthMaterial||V.customDepthMaterial.userData.warped);function q(V,re,Y){let ee=null;for(let F of p){let J=F.userData.lod,O=d.get(F).index,j=E0(F);if(!P(F)||!J||!J.far||!(O===J.far&&j===J.near||O===J.near&&j===J.far))return null;let N=T(F,V,re,Y,!0);if(!N||!R(N))return null;ee?D(ee,N):ee=N}return ee&&R(ee)<.5*re*Y?ee:null}let Z=()=>{if(u.length!==h.length)return!0;for(let V=0;V<u.length;V++)if(u[V]!==h[V])return!0;return!1},X=(V,re)=>{let Y=new Yn(V,re,{minFilter:wr,magFilter:wr});return Y.texture.name="sun.shadowCache",Y},ne=(V,re)=>{let Y=e.info.render,ee=Y.triangles,F=Y.calls;V(),re.tris=Y.triangles-ee,re.calls=Y.calls-F};return o.render=function(V,re,Y){let ee=n.shadowCache===!1||this.type===u1;if(ee&&x&&(x.dispose(),x=null,h.length=0),ee||!this.enabled||!this.autoUpdate&&!this.needsUpdate||V.length!==1||V[0]!==t)return r.call(this,V,re,Y);let F=t.shadow,J=F.mapSize.x,O=F.mapSize.y,j=e.getRenderTarget(),N=e.getActiveCubeFace(),K=e.getActiveMipmapLevel();if(F.map||(F.map=X(J,O),F.map.texture.name=t.name+".shadowMap",F.camera.updateProjectionMatrix()),F.updateMatrices(t),(!x||x.width!==J||x.height!==O)&&(x&&x.dispose(),x=X(J,O),v=!0,L.reason="size"),C(re),Z()&&(v=!0,L.reason=L.reason||"casters"),v||p.length){let ie=v||n.shadowPartial===!1?null:q(F,J,O);if(ie){let[de,we,ke,_e]=ie;x.scissor.set(de,we,ke-de,_e-we),x.scissorTest=!0;for(let Ce of f){let ze=P(Ce)&&T(Ce,F,J,O,!0);ze&&(ze[0]>=ke||ze[1]>=_e||ze[2]<=de||ze[3]<=we)&&i.push(Ce)}}let ve=F.map;F.map=x;for(let de of m)de.castShadow=!1;for(let de of i)de.castShadow=!1;try{this.needsUpdate=!0,ne(()=>r.call(this,V,re,Y),L.build)}finally{for(let de of m)de.castShadow=!0;for(let de of i)de.castShadow=!0;i.length=0,F.map=ve,x.scissorTest=!1}for(let de of f){let we=d.get(de);we?(we.matrix.copy(de.matrixWorld),we.index=E0(de)):d.set(de,{matrix:de.matrixWorld.clone(),index:E0(de)})}h.length=0;for(let de of u)h.push(de);v=!1,L.builds++,L.builtAt=performance.now(),L.lastReason=L.reason||"indices",L.reason="",ie?z.push(ie):y=!0}let U=y||n.shadowPartial===!1||F.map!==s?1:B(J,O),W=U>.5;s=F.map,L.copied=W?1:U,e.setRenderTarget(F.map);let $=e.properties,oe=e.state;if(oe.setScissorTest(!1),oe.bindFramebuffer(c.READ_FRAMEBUFFER,$.get(x).__webglFramebuffer),oe.bindFramebuffer(c.DRAW_FRAMEBUFFER,$.get(F.map).__webglFramebuffer),W)c.blitFramebuffer(0,0,J,O,0,0,J,O,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let ie of z)c.blitFramebuffer(ie[0],ie[1],ie[2],ie[3],ie[0],ie[1],ie[2],ie[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);oe.bindFramebuffer(c.READ_FRAMEBUFFER,null),oe.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),z.length=0,y=!1;for(let ie of m){let ve=T(ie,F,J,O);if(!ve){y=!0;break}R(ve)&&z.push(ve)}a.children=m;let se=e.clear;e.clear=A;try{this.needsUpdate=!0,ne(()=>r.call(this,V,a,Y),L.frame)}finally{e.clear=se,a.children=[]}e.setRenderTarget(j,N,K),this.needsUpdate=!1},{stats:L,invalidate:(V="invalidate")=>{v=!0,L.reason=V},get cache(){return x}}}function Ph(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,c=r[0]/o[0],a=r[4]/o[5];if(!(-r[8]+c*o[8]+a*o[9]>Math.abs(c)+Math.abs(a)))return!1;let d=0;for(let p of n.uBranch.value)d=Math.max(d,p.length());let f=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+f}var dg=18/36;function z0(e){return 2*Math.atan(dg/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(z0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var zl=-.135;function mg(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(zl+t*(-.2068-zl))*n}var Wh=.122,I8={w:3840,h:1600,ax:3840*(.5-zl),ay:1600*(.5+Wh)};function Fh({canvas:e}){let t=new ci(z0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:Wh,hold:1};function o(){t.setViewOffset(innerWidth,innerHeight,mg(innerWidth/innerHeight)*innerWidth*n.hold,-n.shift*innerHeight*n.hold,innerWidth,innerHeight)}o();let r=new Q(3,4.45,120),c=new Q(8,4.45,0);t.position.copy(r);let a=null,l=null,d={target:c.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let f=()=>l||=import("./OrbitControls-DF5R624B.js").then(({OrbitControls:M})=>{let w=new M(t,e);w.target=d.target,w.enableDamping=!0,w.dampingFactor=.06,w.minDistance=6,w.maxDistance=320,w.maxPolarAngle=Math.PI*.495,w.enabled=!p.on,a=w}),p=null,i=()=>{};function m(M){p=M.FLY,i=()=>M.syncFromCamera()}function u(M,w,g,b,y,s){return t.position.set(M,w,g),t.lookAt(b,y,s),i(),{eye:t.position.toArray(),yaw:p.yaw,pitch:p.pitch}}function h(M){if(p.on=M==="fly",p.on)d.update(),i(),a&&(a.enabled=!1);else{let g=new Q;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=p.fov0,o(),a?(a.enabled=!0,a.update()):f().catch(b=>{l=null,console.error("the orbit camera did not load",b)})}let w=document.getElementById("c-cam");w&&w.value!==M&&(w.value=M)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=p.fov0=z0(t.aspect),o(),t.updateProjectionMatrix(),p.on=!0,i();let M=document.getElementById("c-cam");M&&(M.value="fly")}let v=1.33;function z(){x(),t.position.lerpVectors(c,r,v),d.target.copy(c)}return{camera:t,controls:d,heroFov:z0,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:c,DEFAULT_PULLBACK:v,LOOKAT:u,setCamMode:h,restoreHero:x,restoreDefault:z,bindFly:m}}var mo=.008333333333333333,hg=mo*mo,kl=Math.exp(-.7*mo),pg=28,Gs=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let f of r)this.inv[f]=0;this.pins=r;let c=[];this.accumulator=0,this.time=0;let a=(f,p,i)=>{let m=Math.hypot(...[0,1,2].map(u=>o[f*3+u]-o[p*3+u]));c.push({a:f,b:p,length:m,compliance:i})};for(let f=0;f<n;f++)for(let p=0;p<t;p++){let i=f*t+p;p+1<t&&a(i,i+1,1e-8),f+1<n&&a(i,i+t,1e-8),p+1<t&&f+1<n&&(a(i,i+t+1,5e-8),a(i+1,i+t,5e-8)),p+2<t&&a(i,i+2,2e-4),f+2<n&&a(i,i+2*t,2e-4)}let l=c.filter(f=>this.inv[f.a]+this.inv[f.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((f,p)=>{this.give[p*2]=this.inv[f.a],this.give[p*2+1]=this.inv[f.b],this.ends[p*2]=f.a*3,this.ends[p*2+1]=f.b*3,this.length[p]=f.length,this.alpha[p]=f.compliance/hg,this.share[p]=1/(this.inv[f.a]+this.inv[f.b]+this.alpha[p])}),this.taut=c.filter(f=>f.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let f=0;f<this.inv.length;f++){let p=r[0],i=1/0;for(let m of r){let u=Math.hypot(...[0,1,2].map(h=>o[f*3+h]-o[m*3+h]));u<i&&(i=u,p=m)}this.tetherPin[f]=p*3,this.tetherLength[f]=i*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=mo;)this.substep(n,o),this.accumulator-=mo}substep(t,n){let{x:o,previous:r,velocity:c,inv:a,rest:l,nx:d,ny:f}=this,p=a.length;r.set(o),this.time+=mo;let i=this.time*2.6,m=this.time*4.3;for(let y=0,s=0,E=0;y<p;y++,++E===d&&(E=0,s++)){let k=y*3;if(!a[y]){o[k]=l[k],o[k+1]=l[k+1],o[k+2]=l[k+2],c[k]=c[k+1]=c[k+2]=0;continue}let S=E>0?k-3:k,T=E+1<d?k+3:k,R=s>0?k-3*d:k,D=s+1<f?k+3*d:k,B=r[T]-r[S],L=r[T+1]-r[S+1],A=r[T+2]-r[S+2],_=r[D]-r[R],H=r[D+1]-r[R+1],C=r[D+2]-r[R+2],P=L*C-A*H,q=A*_-B*C,Z=B*H-L*_,X=Math.sqrt(P*P+q*q+Z*Z)||1;P/=X,q/=X,Z/=X;let ne=t(r[k],r[k+1],r[k+2]),te=ne[0],V=ne[1],re=te-c[k],Y=-c[k+1],ee=V-c[k+2],F=re*P+Y*q+ee*Z,J=Math.sqrt(te*te+V*V),O=Math.max(0,Math.min(1,(3.5-J)/1.5)),j=1+3*O*O*(3-2*O),N=l[k]*.72+l[k+2]*.61,K=O*Math.min(1.3,J*1.35)*(.72*Math.sin(i+N+l[k+1]*.65)+.28*Math.sin(m+N*1.7-l[k+1]*1.2)),U=F+K,W=Math.max(-28,Math.min(28,1.05*j*U*Math.abs(U))),$=(.06+.18*Math.min(10,Math.sqrt(re*re+Y*Y+ee*ee)))*(1+1.8*O);c[k]=(c[k]+(W*P+$*(re-F*P))*mo)*kl,c[k+1]=(c[k+1]+(W*q+$*(Y-F*q)-9.81)*mo)*kl,c[k+2]=(c[k+2]+(W*Z+$*(ee-F*Z))*mo)*kl,o[k]+=c[k]*mo,o[k+1]+=c[k+1]*mo,o[k+2]+=c[k+2]*mo}let{ends:u,give:h,length:x,alpha:v,lambda:z,share:M,tetherPin:w,tetherLength:g}=this,b=x.length;z.fill(0);for(let y=0;y<pg;y++){for(let s=0;s<b;s++){let E=u[s*2],k=u[s*2+1],S=o[k]-o[E],T=o[k+1]-o[E+1],R=o[k+2]-o[E+2],D=Math.sqrt(S*S+T*T+R*R)||1e-9,B=(x[s]-D-v[s]*z[s])*M[s];z[s]+=B;let L=B/D,A=h[s*2]*L,_=h[s*2+1]*L;o[E]-=A*S,o[E+1]-=A*T,o[E+2]-=A*R,o[k]+=_*S,o[k+1]+=_*T,o[k+2]+=_*R}for(let s=0;s<p;s++)if(a[s]){let E=s*3,k=w[s],S=g[s],T=o[E]-l[k],R=o[E+1]-l[k+1],D=o[E+2]-l[k+2],B=T*T+R*R+D*D;if(B>S*S){let L=S/Math.sqrt(B);o[E]=l[k]+T*L,o[E+1]=l[k+1]+R*L,o[E+2]=l[k+2]+D*L}o[E+1]<n&&(o[E+1]=n)}}for(let y=0;y<p;y++)if(a[y]){let s=y*3;c[s]=(o[s]-r[s])/mo,c[s+1]=(o[s+1]-r[s+1])/mo,c[s+2]=(o[s+2]-r[s+2])/mo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function Nh(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),vg(e)}function vg(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Pe).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function Oh(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let c=0;c<t.length;c+=3){let[a,l,d]=[t[c]*3,t[c+1]*3,t[c+2]*3],f=(i,m,u)=>e[i+u]-e[m+u],p=[0,1,2].map(i=>{let m=(i+1)%3,u=(i+2)%3;return f(d,l,m)*f(a,l,u)-f(d,l,u)*f(a,l,m)});for(let i of[a,l,d])for(let m=0;m<3;m++)r[i+m]+=p[m]}for(let c=0;c<r.length;c+=3){let a=1/(Math.hypot(r[c],r[c+1],r[c+2])||1);r[c]*=a,r[c+1]*=a,r[c+2]*=a}for(let c=0;c<e.length/3;c++){let a=Math.round(e[c*3]*2e4)+","+Math.round(e[c*3+1]*2e4)+","+Math.round(e[c*3+2]*2e4),l=n.get(a);if(!l){n.set(a,[[c]]);continue}let d=l.find(([f])=>r[f*3]*r[c*3]+r[f*3+1]*r[c*3+1]+r[f*3+2]*r[c*3+2]>.15);d?d.push(c):l.push([c])}for(let c of n.values())for(let a of c)a.length>1&&o.push(a.length,...a);return Int32Array.from(o)}function Ih(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,c=0,a=n+1+t[n];for(let d=n+1;d<a;d++){let f=t[d]*3;o+=e[f],r+=e[f+1],c+=e[f+2]}let l=1/(Math.sqrt(o*o+r*r+c*c)||1);o*=l,r*=l,c*=l;for(let d=n+1;d<a;d++){let f=t[d]*3;e[f]=o,e[f+1]=r,e[f+2]=c}}}function xg(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),c=new Float64Array(r.length),a=new Float64Array(o.length);for(let l=0;l<o.length;l++){let d=n[l];o[l]=d.id,a[l]=d.blend,r.set(d.keys,l*4),c.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:c,blend:a}})}var gg=1/30;function qh(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let c=this.bind(o),a=performance.now();for(;!c.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(o){let r=o.geometry,c=r.attributes.position,a=Float32Array.from(c.array),l=c.count;o.updateWorldMatrix(!0,!1);for(let L=0;L<l;L++)a[L*3+1]=-c.getZ(L),a[L*3+2]=c.getY(L);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),f=new e.Vector3(1,0,0).transformDirection(d),p=new e.Vector3(f.z,0,-f.x),i=L=>.208+.12*L*L,m=new Uint8Array(l),u=Int32Array.from({length:l},(L,A)=>A),h=L=>{for(;u[L]!==L;)u[L]=u[u[L]],L=u[L];return L},x=(L,A)=>{m[L]&&m[A]&&(u[h(L)]=h(A))},v=new Map;for(let L=0;L<l;L++){L%2048||(yield);let A=a[L*3],_=a[L*3+2];if(m[L]=Math.abs(A)<.858&&_<i(A)-.012,!m[L])continue;let H=A>.704?1:0,C=Math.round(A*1e4),P=Math.round(a[L*3+1]*1e4),q=Math.round(_*1e4),Z=Math.abs(C)<5e4&&Math.abs(P)<5e4&&Math.abs(q)<5e4?(((C+5e4)*100001+(P+5e4))*100001+(q+5e4))*2+H:`${C},${P},${q},${H}`;v.has(Z)?x(L,v.get(Z)):v.set(Z,L)}let z=r.index?.array||Uint32Array.from({length:l},(L,A)=>A);for(let L=0;L<z.length;L+=3)for(let A=0;A<3;A++){!A&&!(L%6144)&&(yield);let _=z[L+A],H=z[L+(A+1)%3];a[_*3]>.704==a[H*3]>.704&&x(_,H)}let M=new Map;for(let L=0;L<l;L++){if(L%4096||(yield),!m[L])continue;let A=h(L);M.has(A)||M.set(A,[]),M.get(A).push(L)}let w=[...M.values()].filter(L=>L.length>150),g=.004,b=.003,y=new Map,s=new Uint8Array(l),E=(L,A,_)=>Math.abs(L)<5e4&&Math.abs(A)<5e4&&Math.abs(_)<5e4?((L+5e4)*100001+(A+5e4))*100001+(_+5e4):`${L},${A},${_}`,k=0;for(let L=0;L<w.length;L++)for(let A of w[L]){k++%1024||(yield),s[A]=1;let _=E(Math.floor(a[A*3]/g),Math.floor(a[A*3+1]/g),Math.floor(a[A*3+2]/g));y.has(_)||y.set(_,[]),y.get(_).push({id:A,garment:L})}for(let L=0;L<l;L++)if(m[L]&&!s[L]){k++%384||(yield);let A=a[L*3],_=a[L*3+1],H=a[L*3+2],C=Math.floor(A/g),P=Math.floor(_/g),q=Math.floor(H/g),Z=-1,X=b*b;for(let ne=-1;ne<=1;ne++)for(let te=-1;te<=1;te++)for(let V=-1;V<=1;V++)for(let re of y.get(E(C+ne,P+te,q+V))||[]){let Y=re.id*3,ee=A-a[Y],F=_-a[Y+1],J=H-a[Y+2],O=ee*ee+F*F+J*J;O<X&&(X=O,Z=re.garment)}Z>=0&&w[Z].push(L)}yield,Nh(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let S=new Int8Array(l).fill(-1);w.forEach((L,A)=>{for(let _ of L)S[_]=A});let T=this.line=bu(r,L=>S[L]>=0);r.index&&r.setIndex(T.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let L of w){let A=1/0,_=-1/0,H=1/0;for(let re of L)A=Math.min(A,a[re*3]),_=Math.max(_,a[re*3]),H=Math.min(H,a[re*3+2]);let C=d.getMaxScaleOnAxis(),P=(_-A)*C,q=Math.max(5,Math.ceil(P/.09)+1),Z=Math.max(5,Math.ceil((i((A+_)/2)-H)*C/.09)+1),X=[],ne=new e.Vector3;for(let re=0;re<Z;re++)for(let Y=0;Y<q;Y++){let ee=A+(_-A)*Y/(q-1),F=re/(Z-1);ne.set(ee,0,i(ee)+(H-i(ee))*F).applyMatrix4(d),X.push(...ne.toArray())}let te=new Gs({nx:q,ny:Z,positions:X,pins:[0,q-1]}),V=[];for(let re of L){k++%1024||(yield);let Y=a[re*3],ee=a[re*3+2],F=Math.max(0,Math.min(q-1.00001,(Y-A)/(_-A)*(q-1))),J=Math.max(0,Math.min(Z-1.00001,(i(Y)-ee)/(i(Y)-H)*(Z-1))),O=Math.floor(F),j=Math.floor(J),N=F-O,K=J-j,U=[j*q+O,j*q+O+1,(j+1)*q+O,(j+1)*q+O+1],W=[(1-N)*(1-K),N*(1-K),(1-N)*K,N*K],$=(i(Y)-ee)*C,oe=Math.min(1,Math.max(0,($-.03)/.09));V.push({id:re,keys:U,weights:W,blend:oe})}this.garments.push({patch:te,binding:V,normal:p}),R.push({ids:L,w:(_-A)*C,x:(A+_)/2,at:re=>[(a[re*3]-A)*C,(i(a[re*3])-a[re*3+2])*C]})}yield;let D=pu(l,R.sort((L,A)=>L.x-A.x),r.index?.array),B=R.map(L=>{let A=Math.ceil(L.w*100)+1,_=new Float64Array(A),H=new Uint16Array(A);for(let C of L.ids)if(D[C*4+1]<900){let q=Math.min(A-1,Math.floor(D[C*4]/100));_[q]+=D[C*4+2],H[q]++}return C=>{let P=C*100-.5,q=Math.floor(P),Z=X=>{for(let ne=0;ne<9;ne++)for(let te of[X-ne,X+ne])if(te>=0&&te<A&&H[te])return _[te]/H[te];return 0};return Z(q)+(Z(q+1)-Z(q))*(P-q)}});for(let L of T.strays){let A=-1,_=null,H=.1;R.forEach((C,P)=>{let q=C.at(L),Z=Math.max(-q[0],q[0]-C.w,0);(Z<H||Z===H&&A>=0&&C.w<R[A].w)&&(H=Z,A=P,_=[Math.min(C.w,Math.max(0,q[0])),Math.max(0,q[1])])}),A>=0&&(D[L*4]=_[0]*1e4,D[L*4+1]=_[1]*1e4,D[L*4+2]=B[A](_[0]),D[L*4+3]=A+2)}r.setAttribute("aCloth",new e.BufferAttribute(D,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,A)=>L+A.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(p){console.warn("cloth worker unavailable, solving on the main thread",p);return}let c=this.mesh.geometry,a=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(p,i)=>i);r.onmessage=p=>{let i=p.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let m=new Float32Array(i.data),u=m.length,h=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let z=this.from,M=this.to,w=this.alpha;for(let g=0;g<u;g++)z[g]+=(M[g]-z[g])*w;h=M}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(v,.25),.001),this.buffer=h?h.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},r.onerror=p=>{console.warn("cloth worker failed, solving on the main thread",p.message||p),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=xg(this),f=[a.buffer,l.buffer];for(let p of d)f.push(p.keys.buffer,p.weights.buffer,p.blend.buffer,p.ids.buffer);r.postMessage({type:"init",rest:l,index:a,garments:d,dir:o.dir,top:o.top},f),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,gg);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,d]=this.cfg.state(),f=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:f},f?[f]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),a)return;let l=this.from,d=this.to,f=this.alpha,p=this.position.array,i=this.normal.array,m=this.affected;for(let u=0;u<m.length;u++){let h=m[u]*3,x=u*6;p[h]=l[x]+(d[x]-l[x])*f,p[h+1]=l[x+1]+(d[x+1]-l[x+1])*f,p[h+2]=l[x+2]+(d[x+2]-l[x+2])*f;let v=l[x+3]+(d[x+3]-l[x+3])*f,z=l[x+4]+(d[x+4]-l[x+4])*f,M=l[x+5]+(d[x+5]-l[x+5])*f,w=Math.sqrt(v*v+z*z+M*M)||1;i[h]=v/w,i[h+1]=z/w,i[h+2]=M/w}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,c=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(o,t);for(let{id:d,keys:f,weights:p,blend:i}of l)for(let m=0;m<3;m++){let u=0;for(let h=0;h<4;h++)u+=(a.x[f[h]*3+m]-a.rest[f[h]*3+m])*p[h];r[d*3+m]=this.rest[d*3+m]+u*i,c[d*3+m]=this.restNormal[d*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Ih(this.normal.array,this.joined||=Oh(this.rest,this.mesh.geometry.index.array))}}}function Gh({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Q(.9207,.3903,0)}},c=e;function a(g,b){let y=Math.sin(g*127.1+b*311.7)*43758.5453;return y-Math.floor(y)}let l=new Float64Array(256*6).fill(NaN);function d(g,b,y){l[g]=b,l[g+1]=y,l[g+2]=a(b,y),l[g+3]=a(b+1,y),l[g+4]=a(b,y+1),l[g+5]=a(b+1,y+1)}function f(g,b){let y=((b&15)*16+(g&15))*6;return(l[y]!==g||l[y+1]!==b)&&d(y,g,b),y+2}function p(g,b){let y=Math.floor(g),s=Math.floor(b),E=g-y,k=b-s;E=E*E*(3-2*E),k=k*k*(3-2*k);let S=f(y,s),T=l[S],R=l[S+1],D=l[S+2],B=l[S+3];return(T*(1-E)+R*E)*(1-k)+(D*(1-E)+B*E)*k}let i=new Float64Array(8),m=(g,b)=>{i[g]=l[b],i[g+1]=l[b+1],i[g+2]=l[b+2],i[g+3]=l[b+3]},u=Ja.toHalfFloat;function h(){let g=0,b=0;for(;g===0;)g=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*b)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Re(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let y=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+y*Math.sqrt(g)*h(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,b,y,s){return x.x=g,x.y=b,x.z=y,this.atPoint(x,s)},atPoint({x:g,y:b,z:y},s){let E=this.dir,k=g*E.x+y*E.y-this.adv,S=-g*E.y+y*E.x,T=p(k*.04,S*.1),R=p(k*.17+7.3,S*.24-3.1),D=.45+1*T+.35*(R-.5),B=.55+.45*Math.min(Math.max((b-c+.4)/5,0),1),L=this.U*D*B,A=(R-.5)*.45,_=Math.cos(A),H=Math.sin(A);return s.x=L*(E.x*_-E.y*H),s.y=L*(E.x*H+E.y*_),s}},z={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Re},uSize:{value:new Re(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let y=0;y<this.H;y++)for(let s=0;s<this.W;s++)this.w0[y*this.W+s]=2*Math.PI*(1.15+.09*(p(s*.11,y*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new fi(this.data,this.W,this.H,si,Xn),this.tex.minFilter=this.tex.magFilter=Kn,this.tex.wrapS=this.tex.wrapT=y1,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:b,H:y,d:s,v:E,w0:k,data:S}=this,T=this.uSize.value.x/b,R=this.uSize.value.y/y,D=this.uMin.value.x,B=this.uMin.value.y,L=.38,A=.7,_=.16,H=3,C=v.dir.x,P=v.dir.y,q=v.adv,Z=v.U,X=.55+.45*Math.min(Math.max((c+.4-c+.4)/5,0),1),ne=NaN,te=NaN,V=NaN,re=NaN;for(let Y=0;Y<y;Y++){let ee=B+(Y+.5)*R,F=ee*P,J=ee*C;for(let O=0;O<b;O++){let j=Y*b+O,N=j*2,K=D+(O+.5)*T,U=K*C+F-q,W=-K*P+J,$=U*.04,oe=W*.1,se=Math.floor($),ie=Math.floor(oe);$-=se,oe-=ie,$=$*$*(3-2*$),oe=oe*oe*(3-2*oe),(se!==ne||ie!==te)&&(ne=se,te=ie,m(0,f(se,ie)));let ve=(i[0]*(1-$)+i[1]*$)*(1-oe)+(i[2]*(1-$)+i[3]*$)*oe;$=U*.17+7.3,oe=W*.24-3.1,se=Math.floor($),ie=Math.floor(oe),$-=se,oe-=ie,$=$*$*(3-2*$),oe=oe*oe*(3-2*oe),(se!==V||ie!==re)&&(V=se,re=ie,m(4,f(se,ie)));let de=(i[4]*(1-$)+i[5]*$)*(1-oe)+(i[6]*(1-$)+i[7]*$)*oe,we=Z*(.45+1*ve+.35*(de-.5))*X,ke=(de-.5)*.45,_e=Math.cos(ke),Ce=Math.sin(ke),ze=we*(C*_e-P*Ce),Ie=we*(C*Ce+P*_e),Ae=Math.sqrt(ze*ze+Ie*Ie),Gt=k[j],dt=O>0?N-2:N,vo=O<b-1?N+2:N,sn=Y>0?N-2*b:N,cn=Y<y-1?N+2*b:N,pe=s[dt]+s[vo]+s[sn]+s[cn]-4*s[N],Ge=s[dt+1]+s[vo+1]+s[sn+1]+s[cn+1]-4*s[N+1],ct=A*Ae*ze-Gt*Gt*s[N]-2*L*Gt*E[N]+H*pe,yt=A*Ae*Ie-Gt*Gt*s[N+1]-2*L*Gt*E[N+1]+H*Ge;E[N]+=ct*g,E[N+1]+=yt*g,s[N]+=E[N]*g,s[N+1]+=E[N+1]*g;let at=Math.sqrt(s[N]*s[N]+s[N+1]*s[N+1]);at>_&&(s[N]*=_/at,s[N+1]*=_/at),S[j*4]=u(s[N]),S[j*4+1]=u(s[N+1]),S[j*4+2]=u(Ae)}}this.tex.needsUpdate=!0}},M=new Re,w=qh(Fe,(g,b,y)=>(v.at(g,b,y,M),[M.x,M.y]),n?null:{url:t,dir:v.dir.toArray(),top:c,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:z,Cloth:w}}function Vh({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),c=-1,a=0,l=0,d=0,f="loading",p=u=>{if(!Number.isFinite(u))return;a=Math.max(a,Math.min(1,u));let h=a===1?100:Math.min(99,Math.round(a*100));h!==c&&(c=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),r&&(r.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},i=u=>{Number.isFinite(u)&&(l=Math.max(l,u),p(l))},m=u=>{clearInterval(d),d=setInterval(()=>{if(a>=u-5e-4){clearInterval(d);return}p(Math.max(l,a+(u-a)*.08))},120)};return p(.02),e(u=>{if(u.type==="progress"&&u.total)i(.02+.43*Math.min(1,u.loaded/u.total));else if(u.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[u.stage];h&&typeof u.frac=="number"?(clearInterval(d),i(h[0]+(h[1]-h[0])*Math.min(1,u.frac))):h&&(i(h[0]),m(u.stage==="warming"?.855:h[1]))}else u.type==="ready"&&(clearInterval(d),i(1))}),addEventListener("message",u=>{u.origin!==location.origin||u.source!==window.parent||!u.data||f==="done"||u.data.isola==="progress"&&typeof u.data.f=="number"&&i(Math.min(.99,u.data.f))}),{ready(){f!=="done"&&(f="done",clearInterval(d),t())},get state(){return f}}}var Uh=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),$h=e=>Math.atan2(Math.sin(e),Math.cos(e)),yg=1.9;function jh({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:c,onChange:a,enabled:l,lens:d=()=>{}}){let f={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},p=(O=innerWidth/innerHeight)=>{let j=Uh((O-.5)/1.1),N=f.tall,K=f.wide,U=N.fov+(K.fov-N.fov)*j,W=2*Math.atan(Math.tan(f.open*Math.PI/180)/O)*180/Math.PI;return{fov:Math.min(U,Math.max(32,W)),pitch:N.pitch+(K.pitch-N.pitch)*j}},i=0,m=O=>{O===i&&!O||(i=O,d(O,p().fov,f.near))},u=null,h=[],x="free",v=null,z=new O1,M=new Re;function w(O){O.updateWorldMatrix(!0,!1);let j=O.geometry;j.boundingBox||j.computeBoundingBox();let N=j.boundingBox.clone(),K=j.attributes.position,U=-1/0,W=new Q,$=(N.max.x-N.min.x)*.2,oe=(N.min.z+N.max.z)/2;if(K&&K.array)for(let de=0;de<K.count;de++)W.fromBufferAttribute(K,de),Math.abs(W.x)<$&&W.z>oe&&W.y>U&&(U=W.y);Number.isFinite(U)||(U=N.min.y+(N.max.y-N.min.y)*.4);let se=O.matrixWorld.clone(),ie=new Q(0,U,oe+(N.max.z-oe)*.15).applyMatrix4(se),ve=new Q().setFromMatrixColumn(se,2);ve.y=0,ve.normalize(),u={mat:se,inv:se.clone().invert(),bb:N,seat:ie,fwd:ve}}function g(O,j=0){O.updateWorldMatrix(!0,!1);let N=O.geometry;N.boundingBox||N.computeBoundingBox();let K=N.boundingBox.clone();j&&K.expandByScalar(-j),h.push({inv:O.matrixWorld.clone().invert(),bb:K})}let b=new Q,y=new Q,s=new lt,E=new M1,k=new Q;function S(O,j,N,K,U){if(b.copy(N.origin).applyMatrix4(O),y.copy(N.direction).transformDirection(O),s.copy(j),K){let W=new Q().setFromMatrixColumn(U,0).length(),$=new Q().setFromMatrixColumn(U,1).length(),oe=new Q().setFromMatrixColumn(U,2).length();s.min.x-=K/W,s.max.x+=K/W,s.min.y-=K/$,s.max.y+=K/$,s.min.z-=K/oe,s.max.z+=K/oe}return E.set(b,y),E.intersectBox(s,k)?k.applyMatrix4(O.clone().invert()).distanceTo(N.origin):1/0}function T(O,j,N){if(!u||!l())return!1;let K=t.getBoundingClientRect();M.set((O-K.left)/K.width*2-1,-((j-K.top)/K.height)*2+1),e.updateMatrixWorld(),z.setFromCamera(M,e);let U=z.ray,W=u.seat.distanceTo(U.origin),$=K.height/2/Math.tan(e.fov*Math.PI/360),oe=Math.max(.05,(N?14:4)*W/$),se=S(u.inv,u.bb,U,oe,u.mat);if(!Number.isFinite(se))return!1;for(let ie of h)if(S(ie.inv,ie.bb,U,0,null)<se-.3)return!1;if(c()){let ie=c(),ve=U.origin.x-ie.x,de=U.origin.z-ie.z,we=U.direction.x,ke=U.direction.z,_e=we*we+ke*ke,Ce=2*(ve*we+de*ke),ze=ve*ve+de*de-.6*.6,Ie=Ce*Ce-4*_e*ze;if(_e>1e-9&&Ie>0){let Ae=(-Ce-Math.sqrt(Ie))/(2*_e);if(Ae>0&&Ae<se-.3&&U.origin.y+U.direction.y*Ae<ie.top)return!1}}return!0}let R=(O,j,N,K=new Q)=>K.set(u.seat.x+u.fwd.x*N-u.fwd.z*O,u.seat.y+j,u.seat.z+u.fwd.z*N+u.fwd.x*O),D=()=>Math.atan2(-u.fwd.x,-u.fwd.z);function B(O,j,N=new Q){R(0,f.up+Math.sin(j)*f.nod,f.ahead,N);let K=f.lean+f.dip*Uh((-j-.15)/.75);return N.x+=Math.sin(O)*K,N.z+=Math.cos(O)*K,N}let L=()=>{let O=D(),{pitch:j}=p();return{pos:B(O,j),yaw:O,pitch:j}};function A(){let O=new Q;u.mat.decompose(new Q,new xo,O);let j=u.seat.clone().applyMatrix4(u.inv),N=R(0,0,(u.bb.max.z-j.z)*O.z+yg+.35),K=c();if(K){let U=N.x-K.x,W=N.z-K.z,$=Math.hypot(U,W);if($<K.r+.2){let oe=(K.r+.2)/Math.max($,.001);N.x=K.x+U*oe,N.z=K.z+W*oe}}return N.y=Math.max(1.2,r(N.x,N.z)+1.8),{pos:N,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}let _=O=>(O=Math.pow(O,.85),O*O*O*(O*(6*O-15)+10));function H(O){let j=0;for(let oe=1;oe<O.length;oe++)j+=Math.hypot(O[oe].x-O[oe-1].x,O[oe].z-O[oe-1].z);let N=Math.min(600,Math.max(8,Math.ceil(j/.08))),K=j/N,U=[O[0]],W=1,$=0;for(let oe=1;oe<N;oe++){let se=O[W-1],ie=O[W],ve=Math.hypot(ie.x-se.x,ie.z-se.z);for(;oe*K-$>ve&&W<O.length-1;)$+=ve,W++,se=ie,ie=O[W],ve=Math.hypot(ie.x-se.x,ie.z-se.z);let de=(oe*K-$)/(ve||1);U.push({x:se.x+(ie.x-se.x)*de,z:se.z+(ie.z-se.z)*de})}if(U.push(O.at(-1)),O.length>2)for(let oe=Math.ceil(2*(.4/K)**2)+6;oe--;){let se=U[0];for(let ie=1;ie<N;ie++){let ve=U[ie];U[ie]={x:ve.x*.5+(se.x+U[ie+1].x)*.25,z:ve.z*.5+(se.z+U[ie+1].z)*.25},se=ve}}return{p:U,L:j}}let C=.8,P=new Q;function q(O,j,N,K,U=$h(j.yaw-n.yaw)){let W=(K==="seated"?n.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),v={lens:i,T:N,from:{y:e.position.y,yaw:n.yaw,pitch:n.pitch},turn:U,end:j,way:N?H([{x:e.position.x,z:e.position.z},...O,{x:j.pos.x,z:j.pos.z}]):null,coast:W,t:0,next:K}}function Z(O){let j=O.x-u.seat.x,N=O.z-u.seat.z,K=u.fwd,U=-j*K.z+N*K.x,W=j*K.x+N*K.z,$=c(),oe=U<0?-1:1,se=[];if(W<.9&&!(Math.abs(U)<1.2&&W>.2)){if($){let ie=R(oe*2.1,0,-.3),ve=ie.x-O.x,de=ie.z-O.z,we=Math.min(1,Math.max(0,(($.x-O.x)*ve+($.z-O.z)*de)/(ve*ve+de*de||1)));Math.hypot(O.x+ve*we-$.x,O.z+de*we-$.z)<1.1&&(oe=-oe)}(Math.abs(U)<1.6||W<-.6)&&se.push(R(oe*2.15,0,-.3)),se.push(R(oe*1.35,0,.95))}else W>1.1&&se.push(R(Math.max(-.5,Math.min(.5,U)),0,.9));return{list:se,way:oe}}function X(){let{list:O,way:j}=Z(e.position),N=L(),K=$h(N.yaw-n.yaw);Math.abs(K)>2.6&&K*j>0&&(K-=j*2*Math.PI);let U=0,W=e.position;for(let $ of[...O,N.pos])U+=Math.hypot($.x-W.x,$.z-W.z),W=$;q(O,N,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(U,.62),2.2+.75*Math.abs(K))),"seated",K)}function ne(O){!u||x==="in"||x==="seated"||(x="in",a(!0),O?(q([],L(),0,"seated"),V(0)):X())}function te(){if(x!=="seated"&&x!=="in")return;let O=x==="seated"||e.position.distanceTo(u.seat)<1.6,j=A(),N=O?[]:Z(e.position).list;q(N,j,O?1.7:2.2,"free"),x="out",a(!1)}function V(O){if(x!=="free"){if((x==="seated"||x==="in")&&o()&&te(),n.vel.set(0,0,0),v){let j=v;j.t=Math.min(j.T,j.t+O);let N=j.T>0?j.t/j.T:1,K=_(N),{from:U,end:W}=j;if(N<1){let{p:$}=j.way,oe=j.t<C?j.t*(1-j.t/C)**3:0,se=K*($.length-1),ie=Math.min($.length-2,Math.floor(se)),ve=se-ie;P.copy(e.position),e.position.set($[ie].x+($[ie+1].x-$[ie].x)*ve+j.coast.x*oe,U.y+(W.pos.y-U.y)*K,$[ie].z+($[ie+1].z-$[ie].z)*ve+j.coast.z*oe),O>0&&P.subVectors(e.position,P).divideScalar(O),n.yaw=U.yaw+j.turn*K,n.pitch=U.pitch+(W.pitch-U.pitch)*K}else e.position.copy(W.pos),n.yaw=U.yaw+j.turn,n.pitch=W.pitch,P.set(0,0,0);n.lookX=n.lookY=0,m(j.lens+((j.next==="seated"?1:0)-j.lens)*K),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),j.t>=j.T&&(x=j.next,v=null);return}x==="seated"&&(m(1),n.pitch=Math.max(f.down,Math.min(f.high,n.pitch)),B(n.yaw,n.pitch,e.position),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let re=null,Y=0,ee=0,F=!1;t.addEventListener("pointerdown",O=>{O.isPrimary&&O.button===0&&(re={id:O.pointerId,x:O.clientX,y:O.clientY,t:performance.now()})}),addEventListener("pointerup",O=>{let j=re;if(re=null,!j||O.pointerId!==j.id)return;let N=O.pointerType!=="mouse",K=N?12:6;Math.hypot(O.clientX-j.x,O.clientY-j.y)>K||performance.now()-j.t>600||x==="free"&&T(O.clientX,O.clientY,N)&&ne(!1)}),t.addEventListener("pointermove",O=>{if(O.pointerType!=="mouse"||O.buttons){F&&J(!1);return}let j=O.clientX,N=O.clientY,K=()=>{Y=performance.now(),J(x==="free"&&T(j,N,!1))};clearTimeout(ee),performance.now()-Y>60?K():ee=setTimeout(K,60)}),t.addEventListener("pointerleave",()=>J(!1));function J(O){O!==F&&(F=O,document.body.classList.toggle("over-bench",O))}return{addBench:w,addOccluder:g,tick:V,sit:ne,stand:te,pose:L,headAt:B,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,m(0),a(!1))},refit(){i&&d(i,p().fov,f.near)},lens:p,get state(){return x},ready:()=>!!u&&l(),far:O=>u?Math.hypot(O.x-u.seat.x,O.z-u.seat.z):1/0,get info(){return u&&{seat:u.seat.toArray(),fwd:u.fwd.toArray(),ground:r(u.seat.x,u.seat.z)}},LOOK:f}}function Kh(e,t){let n=e.matrixWorld.clone().invert(),o=new Pe,r=yi(n),c=new io,a=new lt,l=new Q,d=new Q,f=[],p=new WeakMap;function i(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),l.setFromMatrixPosition(o);let z=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!z||l.y<.2||l.y>3.2)return 0;let M=t.z[z>0?1:0];if(Math.abs(l.z-M)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let w=0;w<4;w++)if(d.set(w&1?1:-1,w&2?1:-1,-1).applyMatrix4(o),(d.z-M)*z<.1||(d.sub(l),d.z*z>=0)||(d.multiplyScalar((M-.4*z-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return z}function m(v){v?.visible&&(v.visible=!1,f.push(v))}function u(v,z){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let M=p.get(v);M||(v.updateWorldMatrix(!0,!1),M=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),p.set(v,M)),(z>0?M.max.z<t.z[1]-1.5:M.min.z>t.z[0]+1.5)&&m(v)}function h(v,z,M,w,g){let b=i(v);if(b){if(m(z),g){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(o);let y=t.z[b>0?1:0],s=(E,k)=>{!E.visible||!E.geometry.boundingBox||(a.copy(r.local(E,k)),b>0?a.min.z=Math.max(a.min.z,y-.45):a.max.z=Math.min(a.max.z,y+.45),(a.isEmpty()||!c.intersectsBox(a))&&r.omit(E))};for(let{mesh:E,drift:k}of g)s(E,k);for(let E of M)s(E.mesh,1.05);for(let E of w)for(let k of E.meshes)s(k,1.05);return}for(let y of M)u(y.mesh,b);for(let y of w)for(let s of y.meshes)u(s,b)}}function x(){for(r.end();f.length;)f.pop().visible=!0}return{covered:i,begin:h,end:x}}function Xh({world:e,camera:t,FLY:n,CTL:o,HORIZON:r,applyHorizon:c,doorButton:a,dev:l=!1}){let d={position:t.position.clone(),turn:t.quaternion.clone()},f=()=>new Promise(k=>{let S=setTimeout(k,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(S),k()},0))}),p=null,i=null,m=null,u=null,h=!1,x=!1,v=null,z=0,M=0,w=!1,g=document.createElement("style");g.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let b=k=>{k.key==="Escape"&&h&&(k.stopImmediatePropagation(),k.preventDefault(),y.leave())},y={load:()=>import("./brush-2M2A7T2N.js"),onLeave:null,get ready(){return!!i},get active(){return h},get busy(){return h&&(x||i.shown<1||!!m?.twin.busy)},get held(){return h&&x},get world(){return i},get other(){return m},want(){let k=z;return p||=(async()=>{let[S,T]=await Promise.all([y.load(),e()]);u=S,w=!!T.touch;let R=await S.createBrush(T,f);return await R.prepare(),k!==z?(R.dispose(),!1):(R.room&&(m=S.createOtherSide({house:T.house,painted:R,camera:t,renderer:T.renderer,FLY:n,touch:w,onHome:()=>E()})),i=R,!0)})().catch(S=>(console.warn("the painted island stays shut",S),l&&(window.BRUSH_ERR=String(S?.stack||S)),k===z&&(p=null),!1))},enter(k={}){return i?s(k):y.want().then(S=>S&&s(k))},leave(){!h||x||m?.twin.busy||(x=!0,i.close(),a().hide(),o.releaseMovement())},forget(){return h?!1:(z++,i?.dispose(),i=m=null,p=null,!0)},draw(k){let S=M?Math.min(.1,(k-M)/1e3):0;M=k,i.draw(k),x?i.shown<=0&&E():m?.twin.busy&&m.twin.after(S)}};function s({onGone:k=null,at:S=null,eye:T,look:R}){if(h)return!1;if(i.under(!!k),v=k,g.isConnected||document.head.append(g),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:n.yaw,pitch:n.pitch,ground:n.ground,on:n.on,hold:r.hold,near:t.near,fov:t.fov}),d.position.copy(t.position),d.turn.copy(t.quaternion),o.releaseMovement(),n.on=!0,r.hold=1,t.fov=n.fov0,m?.pen(!0),M=0,m&&S&&!T)t.near=.08,c(),n.ground=m.walk,m.twin.step(S,window.SCROLL?.doors[1]?.through);else{let D=u.arrival(t.aspect);n.ground=m?.walk||null,t.near=1.5,c(),t.position.set(...T||D.eye),t.lookAt(...R||D.look),o.syncFromCamera()}return i.shown=0,i.open(),x=!1,h=!0,a().hide(),addEventListener("keydown",b,!0),!0}function E(){let k=v?i.veil():null,S=v;v=null,i.under(!1),h=x=!1,removeEventListener("keydown",b,!0),document.body.classList.remove("brush-in","scroll-in"),d.scroll&&document.body.classList.add("scroll-in"),o.releaseMovement(),m?.pen(!1),m?.twin.rest(),m?.walk.shut(),a().hide(),n.on=d.on,n.ground=d.ground,r.hold=d.hold,t.near=d.near,t.fov=d.fov,c(),t.position.copy(d.position),n.yaw=d.yaw,n.pitch=d.pitch,t.quaternion.copy(d.turn),t.updateMatrixWorld(),S?.({veil:k}),y.onLeave?.()}return y}var wg="6.0.21",bg="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Yh(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var tp=typeof window>"u";function Sg(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,c=o?parseInt(o[1],10):void 0;return r!==void 0&&c!==void 0?r>=7&&c>r?c:r:r??c}var qn=(()=>{if(tp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,c=/android/i.test(e),a=Sg(e,o||r);return{isIpad:r,isMobile:c||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Zh=34962;function Mg(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",c="80162181161",a=qn?.isIpad?[["a7",c,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",c,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(qn?.iOSVersion!==void 0&&qn.iOSVersion>=14)){let l=Tg(e);if(l==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,f])=>f===l);d.length&&(a=d)}}return a=kg(a,qn?.iOSVersion,!!qn?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var Eg=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function zg(e,t){let n=Eg.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function kg(e,t,n){if(!t)return e;let o=zg(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let c=/^a(\d+)/.exec(r);return c?parseInt(c[1],10)>=o:!0}):e}function Tg(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(Zh,r),e.bufferData(Zh,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(o),e.deleteBuffer(r),a.join("")}function _g(e,t,n){return t==="apple gpu"?Mg(e,t,n):[t]}function Vs(e){"@babel/helpers - typeof";return Vs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Vs(e)}function Rg(e,t){if(Vs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Vs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ag(e){var t=Rg(e,"string");return Vs(t)=="symbol"?t:t+""}function Lg(e,t,n){return(t=Ag(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Qh=class extends Error{constructor(...e){super(...e),Lg(this,"name","OutdatedBenchmarksError")}};function Hg(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Tl=[],Jh=[];function Dg(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let c=0;for(;c<o&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(o-=c,r-=c,o===0)return r;let a,l=0,d,f,p=0,i=0;for(;p<o;)Jh[p]=e.charCodeAt(c+p),Tl[p]=++p;for(;i<r;)for(a=t.charCodeAt(c+i),d=i++,l=i,p=0;p<o;p++)f=a===Jh[p]?d:d+1,d=Tl[p],l=Tl[p]=d>l?f>l?l+1:f:f>d?d+1:f;return l}function Bg(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function Cg(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function Pg(e){return e!=null}var op=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${wg}/dist/benchmarks`}={})=>{let a={},l=!1;if(tp)return{tier:0,type:"SSR"};let{isIpad:d=!!qn?.isIpad,isMobile:f=!!qn?.isMobile,screenSize:p=window.screen,loadBenchmarks:i=async y=>{let[s,...E]=await fetch(`${c}/${y}`).then(k=>k.json());if(parseInt(s.split(".")[0],10)<4)throw new Qh("Detect GPU benchmark data is out of date. Please update to version 4x");return E}}=n,{renderer:m}=n,u=y=>{let s=f?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let E of s)if(y.includes(E))return E};async function h(y){let s=u(y);if(!s)return;let E=`${f?"m":"d"}-${s}${d?"-ipad":""}.json`,k=a[E]=a[E]??i(E),S;try{S=await k}catch(X){if(X instanceof Qh)throw X;l=!0;return}let T=Hg(y),R=S.filter(([,X])=>X===T);R.length||(R=S.filter(([X])=>X.includes(y)));let D=R.length;if(D===0)return;let B=Bg(y),[L,,,,A]=D>1?R.map(X=>[X,Dg(B,X[2])]).sort(([,X],[,ne])=>X-ne)[0][0]:R[0],_=Number.MAX_VALUE,H,{devicePixelRatio:C}=window,P=p.width*C*p.height*C;for(let X of A){let[ne,te]=X,V=ne*te,re=Math.abs(P-V);re<_&&(_=re,H=X)}if(!H)return;let[,,q,Z]=H;return[_,q,L,Z]}let x=(y,s,E,k,S)=>({device:S,fps:k,gpu:E,isMobile:f,tier:y,type:s}),v,z="";if(m)m=Yh(m),v=[m];else{let y=o||Cg(qn?.isSafari12,r);if(!y)return x(0,"WEBGL_UNSUPPORTED");let s=qn?.isFirefox?null:y.getExtension("WEBGL_debug_renderer_info");if(m=s?y.getParameter(s.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),!m)return x(1,"FALLBACK");z=m,m=Yh(m),v=_g(y,m,f)}if(!f&&m==="apple gpu")return x(ep(60,t),"BENCHMARK","apple m-series",60);let M=(await Promise.all(v.map(h))).filter(Pg).sort(([y=Number.MAX_VALUE,s],[E=Number.MAX_VALUE,k])=>y===E?s-k:y-E);if(!M.length){let y=m.replace(/,/g,""),s=bg.find(E=>y.includes(E));return s?x(0,"BLOCKLISTED",s):l?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${z})`):x(1,"FALLBACK",`${m} (${z})`)}let[,w,g,b]=M[0];return w===-1?x(0,"BLOCKLISTED",g,w,b):x(ep(w,f?e:t),"BENCHMARK",g,w,b)};function ep(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var _l=5e4,np=e=>e.isInterleavedBufferAttribute?e.data:e,Rl=e=>{let t=e.getWorldScale(new Q);return Math.max(t.x,t.y,t.z)||1};function rp(e,t){let n=new Set;for(let r of t){for(let c of Object.values(r.geometry.attributes))n.add(np(c));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(c=>n.has(np(c)))&&o.push(r)}),o}function ap(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:c=null,farOnly:a=[],keep:l=new Set}){return new Promise((d,f)=>{let p;try{p=new Worker(n,{type:"module"})}catch(v){f(v);return}let i=[],m=performance.now(),u=0,h=(v,z,M,w)=>{let g=v.geometry,b=g.index,y=g.attributes.position;if(!b||!b.array||!y||g.groups.length)return;let s=y.count,E=new Float32Array(s*3);for(let S=0;S<s;S++)E[S*3]=y.getX(S),E[S*3+1]=y.getY(S),E[S*3+2]=y.getZ(S);let k=new Uint32Array(b.array);i.push({id:u,o:v,level:z,before:k.length/3,n:s}),p.postMessage({id:u++,index:k,positions:E,target:Math.max(3,Math.floor(k.length*M/3)*3),error:w/Rl(v),lock:z==="near"},[k.buffer,E.buffer])};for(let v of e)h(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),c&&h(v,"far",c.ratio,c.error);if(c)for(let v of a)h(v,"far",c.ratio,c.error);if(!i.length){p.terminate(),d([]);return}let x=new Map;p.onerror=v=>{p.terminate(),f(v.error||new Error(v.message))},p.onmessage=({data:{id:v,index:z}})=>{if(x.set(v,z),x.size<i.length)return;p.terminate();for(let g of t)g.geometry.dispose();let M=new Map;for(let g of i){let b=x.get(g.id),y=new be(g.n<=65536?new Uint16Array(b):b,1),s=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(y),s.near=y):s.far=y;let E=M.get(g.o)||M.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);E[g.level==="near"?2:3]=b.length/3}for(let g of t)l.has(g.geometry)||ra(g,new Set);let w=[...M.values()];w.forEach(g=>g.push(Math.round(performance.now()-m))),d(w)}})}function sp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let c=0;c<o;c++)r[c*3]=n.getX(c),r[c*3+1]=n.getY(c),r[c*3+2]=n.getZ(c);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:Rl(t)}})}function ip(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((c,a)=>{let l;try{l=new Worker(t,{type:"module"})}catch(m){a(m);return}let d=performance.now(),f=new Map,p=[];for(let m of e)if(m.before=m.index.length/3,p.push({j:m,ratio:n,error:o}),r)for(let u of r.errors)p.push({j:m,ratio:0,error:u,fine:!0});let i=p.length;if(!i){l.terminate(),c([]);return}l.onerror=m=>{l.terminate(),a(m.error||new Error(m.message))},l.onmessage=({data:{id:m,index:u}})=>{let{j:h,error:x,fine:v}=p[m],z=new be(h.n<=65536?new Uint16Array(u):u,1),M=f.get(h)||f.set(h,[h.o.name,h.before,0]).get(h),w=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(v?((M.fine||={})[x]=u.length/3,u.length<w.near.count/2&&((w.fine||=[]).push({error:x,index:z}),w.fine.sort((g,b)=>g.error-b.error))):(w.far=z,M[2]=u.length/3),--i===0){if(l.terminate(),r)for(let{o:b}of e){let{near:y,fine:s}=b.userData.lod;s&&Fg(b,r.moving.includes(b)?s.at(-1).index:y)}let g=[...f.values()];g.forEach(b=>b.push(Math.round(performance.now()-d))),c(g)}},p.forEach(({j:m,ratio:u,error:h},x)=>{let v=p[x+1]?.j!==m,z=v?m.index:m.index.slice(),M=v?m.positions:m.positions.slice();l.postMessage({id:x,index:z,positions:M,target:Math.max(3,Math.floor(m.before*u)*3),error:h/m.scale,lock:!1},[z.buffer,M.buffer]),v&&(m.index=m.positions=null)})})}var Wg=e=>{let t=e.getWorldScale(new Q),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Al(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=c=>{let a=new Float32Array(o*c.itemSize);for(let l=0,d=0;l<o;l++)for(let f=0;f<c.itemSize;f++)a[d++]=c.getComponent(l,f);return a};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Rl(t),stretch:Wg(t),attributes:Object.keys(n.attributes).filter(c=>c!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(c)).map(c=>({name:c,size:n.attributes[c].itemSize,array:r(n.attributes[c])}))}})}function Ll(e,t=3e3,n=()=>!1){let o=new Map,r=[];e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)});let c=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==Xr.prototype.onBeforeRender||o.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===ii)||c(a)||n(a)||r.push(a)}),r}function cp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,c)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(i){c(i);return}let l=[],d=performance.now(),f=0,p=()=>{let{o:i,index:m,positions:u,attributes:h,scale:x,stretch:v}=e[f];a.postMessage({mesh:{index:m,positions:u,attributes:h,scale:x,stretch:v,errors:n,keep:i.userData.keepThin??.5}})};a.onerror=i=>{a.terminate(),c(i.error||new Error(i.message))},a.onmessage=({data:i})=>{let m=e[f],u=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},h=u.near.count,x=[m.o.name,m.index.length/3,h/3];i.forEach((v,z)=>{v.length>h/1.5||(h=v.length,x.push(h/3),(u.fine||=[]).push({error:n[z],index:new be(m.n<=65536?new Uint16Array(v):v,1)}))}),l.push(x),o(m),m.index=m.positions=m.attributes=null,++f<e.length?p():(a.terminate(),l.ms=Math.round(performance.now()-d),r(l))},p()})}function Fg(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Nr({at:e=80,back:t=65}){let n=[],o=new Q,r=new Q;function c(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),n.push(m)}let a=!1;function l(m){a=!1;for(let u of n){let h=u.userData.lod;if(!h||!h.far)continue;o.copy(u.geometry.boundingSphere.center).applyMatrix4(u.matrixWorld),u.getWorldScale(r);let x=o.distanceTo(m.position)-u.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);h.on==="near"&&x>e?(u.geometry.setIndex(h.far),h.on="far",a=!0):h.on==="far"&&x<t&&(u.geometry.setIndex(h.near),h.on="near",a=!0)}}function d(m){return l(m),a}function f(){for(let m of n){let u=m.userData.lod;u&&u.far&&u.on==="near"&&m.geometry.setIndex(u.far)}}function p(){for(let m of n){let u=m.userData.lod;if(u&&u.far&&u.on==="near"){let h=u.drawn||u.near;m.geometry.index!==h&&m.geometry.setIndex(h)}}}function i(m,u,h=1/3){for(let x of n){let v=x.userData.lod;if(!v.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let z=o.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),M=v.on==="far"?v.far:v.near;for(let{error:w,index:g}of v.fine)g.count<M.count&&z>(v.drawn===g?.9:1)*w*u/h&&(M=g);v.drawn=M,x.geometry.index!==M&&x.geometry.setIndex(M)}}return{add:c,update:d,meshes:n,mirror:f,main:p,eye:i}}var jn=typeof WebAssembly=="object"&&Y0.supported,No=jn?Y0:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;jn||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Io="v833",Sp="v797",Mp,Ng=new Promise(e=>{Mp=e}),je=new URLSearchParams(location.search).has("dev");je&&document.body.classList.add("dev");var Ep=Promise.resolve(I2).then(Bu),Be=new URLSearchParams(location.search),Vo=matchMedia("(hover: none) and (pointer: coarse)").matches,nt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=nt;nt.slim=Hf;var Me=(()=>{try{return new _1({powerPreference:Vo?"high-performance":"default",antialias:Be.has("aa"),preserveDrawingBuffer:Be.has("capture")})}catch(e){throw In("This browser could not start WebGL 2 for the island."),e}})();Me.debug.checkShaderErrors=je;var{WORLD_URL:zp,GLB_URL:kp,GLB_ABS:Fl,GLB_BYTES:up,MEADOW_URL:Og,MEADOW_ABS:Tp,MEADOW_SOURCE:Ql,MEADOW_REST_URL:Ig,MEADOW_REST_ABS:_p}=tu(Be,je,Vo&&jn);window.WORLD_URL=zp;var Nl=()=>import("./ktx2-loader-67JOSQEN.js"),Ol=/island_world_phone/.test(kp)?Nl():null;Ol?.catch(()=>{});Vo&&Ml(Me,4);U1(Me,{size:Vo?512:1024});var G0=Vh({onReport:G2,onEnd:()=>{nn.readyAt||(nn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),e0?1800:300)}}),qg=performance.now(),Rp=(async()=>{let e=e0?await V2(Fl,Io,up):null;return bi({url:kp,abs:Fl,blob:e,size:up,cache:!zp&&!je&&!e?"background":!1},(t,n)=>$t({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),In("The island could not load."),null));Nm(Me);Me.shadowMap.enabled=!0;Me.shadowMap.type=f1;var $n=!Vo&&!Be.get("tier")&&!Be.has("capture")?await op({glContext:Me.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Jl=!!($n&&$n.type==="BENCHMARK"&&$n.tier<=1),Gg=Jl||!jn;jn||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");$n&&console.info(`gpu: ${$n.gpu||"?"} rank ${$n.tier} (${$n.type})${$n.fps?" (~"+$n.fps+" fps in the table)":""}${Jl?" - the light tier":""}`);var Ap=!1,an=bh({renderer:Me,q:Be,touchFirst:Vo,dev:je,knobs:nt,mirrorTarget:()=>Go&&Go.getRenderTarget(),onDprChange:()=>{Ap&&so.resize()},light:Gg,hooks:{samples:e=>{let t=so.samples;return so.setSamples(e),t},kuwHalf:e=>{let t=so.kuwaharaHalf;return so.setKuwaharaHalf(e),t},bladeNear:e=>{let t=N0.value;return N0.value=e,nc({near:e,far:s1.value,from:ei.value.x,to:ei.value.y,feet:i1.value}),t}}}),ge=an.memory,nn=an.TIER;ge&&Ml(Me,4);window.TIER=nn;window.applyDpr=an.applyDpr;Object.assign(Me.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Me.setDrawingBufferSize(innerWidth,innerHeight,an.fitDpr(an.dpr));addEventListener("resize",an.requestResize);Me.toneMapping=x1;Me.outputColorSpace=dn;document.getElementById("app").appendChild(Me.domElement);var Se=new Yr;Be.has("noorder")||Gf(Fe,Me,Se);var Il=null,Xt=km(),Lp=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:Zs?.from(e.position)?Zs:null},Vg=vm(Se,nr,nt,Lp,()=>Ul,Xt,e=>nt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Il?.from(e.position)?Il:null);Se.background=new Oe("#8b95ab");Se.fog=new R1("#98a0b2",900,3400);var Hp={value:null},oi={value:new Q(.84,.242,.485).normalize()},e1={value:1},yr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Io)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return Du(await e.arrayBuffer())}).catch(e=>{throw In("The island could not load."),e});Il=Rm(yr.island);var Va={...yr.profile,originalGround:yr.ground},Jt=gf?yf(yr.island,.02,{trunk:Bo}):null,Dp=Va.offsets[ue.nodes.house],Te={state:"idle",pending:!1,door:null,load:()=>{}},Wt={value:1};for(let e of Object.values(Ji.views))for(let t of["eye","target"])e[t][1]+=Dp;var Vr=[],V0={value:new P1().load("./interior-warm.webp?v="+Sp)};ge&&(V0.value.userData.halved=!0);Vr.push(V0.value);V0.value.colorSpace=dn;var Xa=Be.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Ug=!ge&&(!Xa||je||Be.has("capture")),rn=Z1({scene:Se,build:Sp,phone:ge&&!(je&&Be.get("phonesky")==="0"),visibleSun:oi,visibleSunOn:e1,billow:Ug,still:Xa,halve:e=>{ge?wi(e,1024):je&&Be.get("sky")==="half"&&wi(e,1024)}});Vr.push(rn.panoTex);rn.billowTex&&Vr.push(rn.billowTex);Hp.value=rn.panoTex;window.SKY=rn;var Bp=Fh({canvas:Me.domElement}),{camera:ye,controls:t1,heroFov:Cp,HORIZON:U0,applyHorizon:ni,LOOKAT:o1,setCamMode:Pp,restoreHero:n1,restoreDefault:Wp}=Bp,r1=e=>(...t)=>(po.release(),e(...t));window.LOOKAT=r1(o1);window.restoreHero=r1(n1);window.restoreDefault=r1(Wp);var{COLLIDE:Oo,groundY:gt,registerBox:dp,registerLine:$g,buildGroundGrid:jg,collideCamera:Fp}=yh({camera:ye,grid:yr.island}),W0=Im({groundY:gt});window.COLLIDE=Oo;window.groundY=gt;var qo=wh({camera:ye,controls:t1,groundY:gt,locked:()=>Te.pending,canvas:Me.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{po.holds()||Fp(e)},fov0:Cp(innerWidth/innerHeight),touchFirst:Vo,onHeroKey:()=>{po.release(),n1()}});Bp.bindFly(qo);var{FLY:ho,MOVE:ql,fly:Gl,walk:Np}=qo;await new Promise(e=>setTimeout(e,0));var qr=Zu({scene:Se,camera:ye,groundY:gt,still:Xa,lightTier:ge,wind:()=>qt.gust.value});window.LIFE=qr;await new Promise(e=>setTimeout(e,0));var Op=[],F0=null,Hl=(e,...t)=>{F0?F0[e](...t):Op.push([e,t])},Kg=()=>import("./songbird-VNKJUIIJ.js").then(async({createSongbird:e})=>{let t=e({scene:Se,camera:ye,groundY:gt,obstacles:Oo,still:Be.has("capture"),calm:Xa&&!Be.has("capture"),sunward:oi,visitor:()=>({seated:po.state==="seated"||Dt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:G0.state==="done"}),hour:()=>Ua?.dark?1:0});for(let[n,o]of Op)t[n](...o);t.root.visible=t.shade.visible=!1;for(let n of[t.root,t.shade])await Me.compileAsync(n,ye,Se);window.SONGBIRD=F0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=ql;var po=jh({camera:ye,canvas:Me.domElement,FLY:ho,groundY:gt,trunk:()=>Oo.trunk,moving:()=>qo.KEYS.w||qo.KEYS.a||qo.KEYS.s||qo.KEYS.d||!!(ql.f||ql.r),enabled:()=>G0.state==="done"&&ho.on&&!Te.pending&&!Ur.active,lens:(e,t,n)=>{U0.hold=1-e;{let o=Oo.close?Sl:1.5;ye.near=o+(n-o)*Math.min(1,e*2.4)}ye.fov=ho.fov0+(t-ho.fov0)*e,ni()},onChange:e=>{document.body.classList.toggle("seated",e),Xg(e)}});je&&(window.OPENING=G0,window.SEAT=po);var Ua=null,mp=null;function Xg(e){if(Ua)return Ua.sit(e);!e||!$a||(mp||=import("./hours-YEN6VUWX.js").then(({createHours:t})=>{let n=[];return Se.traverse(o=>{o.material?.name?.startsWith(ue.prefixes.houseWindow)&&o.geometry.attributes.position.count===4&&n.push(o)}),t({renderer:Me,scene:Se,camera:ye,sky:rn,sea:Go,sun:Gr,oilSun:pt,shadow:ot,post:so,seat:po,groundY:gt,panes:n,house:()=>window.HOUSE_WALK,warpAt:Eo.has("warp")?o=>jp(o,Xs):null,life:qr,phone:ge,still:Xa})}).then(t=>{Ua=t,je&&(window.HOURS=t),t.sit(po.state==="in"||po.state==="seated")}).catch(t=>{mp=null,console.warn("the hours did not load",t)}))}var Ur=window.BRUSH=Xh({camera:ye,FLY:ho,CTL:qo,HORIZON:U0,applyHorizon:ni,doorButton:En,dev:je,world:async()=>{let e=null;return Se.traverse(t=>{t.isMesh&&t.material?.name===ue.materials.ground&&(e||=t)}),{renderer:Me,scene:Se,camera:ye,post:so,sky:rn,names:ue,home:Se.getObjectByName(ue.nodes.house),island:e,ground:Jt.uniforms,groundY:gt,crown:await qp,decoder:No,sea:Go,phone:ge,still:Xa,touch:Vo,tree:Bo,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:Xt}:null}}}),Dl=null,Bl=!1;function Yg(){let e=po.far(ye.position);if(Dl)return Dl.near(e);Bl||e>16||!po.ready()||(Bl=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{Dl=t({seat:po,touch:Vo,taken:()=>!!Dt?.busy||!!window.HOUSE_WALK?.walking||En().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{Bl=!1}))}var Us=[],Ys=[],ao=[],Vl,Ul=[],Zs=null,k0=null,xr=Nr({at:38,back:32}),D0=Nr({at:54,back:51}),Ks=Nr(ge?{at:45,back:40}:{at:90,back:80}),bn=ge&&jn&&!Be.has("fulldetail")?[]:null,Fa=ge&&jn&&!Be.has("fulldetail"),Ia=!ge&&jn&&!(je&&Be.get("mirrorlod")==="0")?[]:null,Zg=[.003,.01],$l=Ia?Nr({at:1/0,back:-1/0}):null,a1=ge&&!Be.has("fullmeadow"),Lo=[],Go=null,$a=null,Ip=Li(2.45,Va),{WIND:qt,Wind:ja,Grass:It,Cloth:rt}=Gh({islandTop:Ip,clothWorkerUrl:new URL("./cloth-worker.js?v="+Io,import.meta.url).href,syncCloth:Be.has("syncCloth"),field:ge?[96,48]:[160,80]}),{Tree:Yt,TREE_VOLUME:T0,LEAF_CUTOUT:hp,BARK_DECL:Qg,BARK_GIRTH:Jg,bleedLeafAtlas:e4}=Dh({wind:()=>ja,collide:Oo}),qp=fetch("./crown.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),t4=fetch("./tree-foot.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),o4={value:new Oe(.269,.1863,.1262)},pp=null,Gn=null,Ka=Cm(ge?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),s1={value:ge?.06:.25},ei={value:new Re(ge?6:5,ge?60:38)},N0={value:ge?.25:1},Gp={value:ge?2.04:1e3},i1={value:ge?.26:0};nc({near:N0.value,far:s1.value,from:ei.value.x,to:ei.value.y,feet:i1.value});var $0=Af[ge?"phone":"desk"],Vp={value:new Re(...$0.bare)},Up={value:new Tt(...$0.kin)},n4={value:new Re(...$0.rise)};oc($0.bare);je&&(window.NEARGRASS={BARE:Vp,KIN:Up,setBare:oc});var B0=ge?Pm({near:.6,far:.3,from:40,to:90}):null,Vn=ge?Nr({at:80,back:65}):null,jl=ge?Nr({at:1/0,back:-1/0}):null,$s=null;window.CROWN=Gn;var gr={level:{value:.02}};rm(Ep,gr.level);var Xs=new lt,pt=oi,ot={map:{value:null},matrix:{value:new Pe},size:{value:new Re(2048,2048)},on:{value:0},lite:{value:ge&&!Be.has("fulldetail")&&!(je&&Be.get("shlite")==="0")?1:0}},$p={value:0},O0={value:1},c1={value:ge?.35:.25},I0={c:{value:new Q},h:{value:new Q(1,1,1)}},qa=null,on={c:{value:new Tt(0,0,1,0)},half:{value:new Re(0,0)},hc:{value:new Tt(0,0,1,0)},hh:{value:new Re(0,0)}};function jp(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,c=e.z+4.387,a=r*n[0]+c*n[1],l=r*o[0]+c*o[1],d=t.max.y-t.min.y,f=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),p=(w,g,b)=>{let y=Math.min(1,Math.max(0,(b-w)/(g-w)));return y*y*(3-2*y)},i=a/6.87,m=l/4.63,u=w=>Math.min(1.2,Math.max(-1.2,w)),h=-.16*(1-i*i)*p(.45,1,f)+.045*Math.sin(i*5.1+1.3)*p(.4,.62,f),x=.055*f*(.6+.4*Math.sin(i*2.3+.7))*u(m),v=.04*f*(.6+.4*Math.sin(m*2.9+2.1))*u(i),z=o[0]*x+n[0]*v+.018*Math.sin(e.y*1.7+a*.9)*f,M=o[1]*x+n[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*f;return new Q(z,h,M)}var r4={value:Pr.points.slice(0,-1).map((e,t)=>new Tt(...e,...Pr.points[t+1]))},a4=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${bs}
  ${$i}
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
  const float ISLAND_TOP = ${Ip.toFixed(2)};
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
`,vp=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,s4=`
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
  #endif`,i4=`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_${ge?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,c4="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Na(e,t,n=!1,o=[1,1,1],r=!1,c=!1,a=!1,l=null){let[d,f,p]=o.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Xo()),i.uniforms.uWt=qt.t,t==="blade"&&(i.uniforms.uWindMean=qt.spd,i.uniforms.uGustDir=qt.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&l&&Object.assign(i.uniforms,l),i.uniforms.uMirror=$p,i.uniforms.uLod=O0,i.uniforms.uLodFar=s1,i.uniforms.uLodNear=N0,i.uniforms.uLodFeet=i1,i.uniforms.uLodRamp=ei,i.uniforms.uWidenMax=Gp,i.uniforms.uBare=Vp,i.uniforms.uKin=Up,i.uniforms.uRise=n4,i.uniforms.uMirrorKeep=c1,i.uniforms.uMirrorScale=Df,i.uniforms.uStepC=on.c,i.uniforms.uStepHalf=on.half,i.uniforms.uHouseC=on.hc,i.uniforms.uHouseHalf=on.hh,Jt&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,Jt.uniforms),i.vertexShader=or+kn+(t==="blade"?vi:"")+i.vertexShader,i.fragmentShader=or+kn+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(i.vertexShader=Ed+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=Qu+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&n&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&c&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&r&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&c&&a?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=I0.c,i.uniforms.uRootH=I0.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&c&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=It.uLean,i.uniforms.uGrassFlut=It.uFlut,i.uniforms.uGrassTex=It.uTex,i.uniforms.uGrassMin=It.uMin,i.uniforms.uGrassSize=It.uSize,i.uniforms.uTrunk=Yt.uTrunk,i.uniforms.uBranch=Yt.uBranch,t==="tree"&&(i.uniforms.uGustDir=qt.gust),i.uniforms.uTreeBase=Yt.uBase,i.uniforms.uTreeH=Yt.uHeight,i.uniforms.uFlutter=Yt.uFlutter,i.uniforms.uTreeC=Yt.uCentre,i.uniforms.uTreeW=Yt.uWidth,i.uniforms.uLeafScale=Ka.uniforms.uLeafScale,i.uniforms.uShMatrix=ot.matrix,i.uniforms.uShMap=ot.map,i.uniforms.uShSize=ot.size,i.uniforms.uShOn=ot.on,i.uniforms.uShLite=ot.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,W0.uniforms),i.vertexShader=`#define HAS_PART
`+f0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=pt,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+vp+Ss+i.vertexShader,i.fragmentShader=vp+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=r4,i.uniforms.uRearEntryBounds={value:new Tt(Math.min(...Pr.points.map(m=>m[0]))-.6,Math.min(...Pr.points.map(m=>m[1]))-.6,Math.max(...Pr.points.map(m=>m[0]))+.6,Math.max(...Pr.points.map(m=>m[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${su}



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
         ${s4}
         diffuseColor.rgb*=vDeep;
         ${c4}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),i.vertexShader=a4+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${f}, ${p}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${f};
        #endif
        transformed += _root3 / vec3(${d}, ${f}, ${p});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${f},${p});
                 }
                 dspW+=vec2(cos(seed*6.28),sin(seed*6.28))*.017;


                 float curve = 4.*flex*(1.-flex);
                 dspW *= flex;
                 dspW += vec2(cos(seed*6.28),sin(seed*6.28))*(.009+.013*variation)*curve;
                 #ifdef HAS_FLOWER_ROOT
                 dspW*=flowerWind;
                 #endif
                 #endif
                 transformed.y -= 0.6 * dot(dspW,dspW) / ${f};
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
                 transformed.y-=hf*.72*.78*compressed/${f};
                 hf*=1.-.78*compressed;

                 vec2 homeDelta=wpos.xz-vec2(-1.75014,-4.38657);
                 vec2 homeLocal=vec2(dot(homeDelta,vec2(.6436,-.7654)),dot(homeDelta,vec2(-.7654,-.6436)));
                 vec2 outside=max(abs(homeLocal)-vec2(6.45,4.26),vec2(0.));
                 float foundation=1.-smoothstep(.25,2.4,length(outside));
                 transformed.y-=hf*.72*.43*foundation/${f};
                 hf*=1.-.43*foundation;
                 #endif
                 vBladeH = hf;
                 ${t==="blade"?i4:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${tc[0].toFixed(1)}, ${tc[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${ge?".36":".18"}*keep)), keep-r1) : 1.;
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
                 transformed.y -= (hgt - sqrt(max(hgt * hgt - dot(dspW, dspW), 0.0))) / ${f};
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
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var ti=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));No.useWorkers?.(ti);var Kl=1,l4=()=>{Kl++===0&&No.useWorkers?.(ti);let e=!0;return()=>{e&&--Kl===0&&No.useWorkers?.(0),e=!1}},Kp=new MessageChannel,Xp=[];Kp.port1.onmessage=()=>Xp.shift()();var Un=()=>new Promise(e=>{Xp.push(e),Kp.port2.postMessage(0)}),Xl=0,Sn=async e=>{performance.now()-Xl<4||(e&&$t(e),await Un(),Xl=performance.now())},De={t0:qg,tiles:0};if(je){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...c){let a=performance.now();De[o+"First"]||(De[o+"First"]=a),De[o+"N"]=(De[o+"N"]||0)+1;let l=r.apply(this,c);return l&&l.then?l.then(d=>(De[o+"Last"]=performance.now(),d)):l})};e(No,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Qs=new pi().setMeshoptDecoder(No),Js=Ol?new(await Ol).KTX2Loader().setWorkerLimit(ti).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me):null;Js&&(Qs.setKTX2Loader(Js),Js.init());var ut=Be.get("fish")!=="0"?Md({scene:Se,time:qt.t,light:e=>_o(e,pt,ot,Wt)}):null;ut&&ao.push(ut.group);var Yl=[],Cl=[],Dt=null,C0=await Rp;Rp=null;$t({type:"stage",stage:"decoding"});De.fetched=performance.now();var f4=je&&Be.has("meadowrest")&&!Ql&&!a1,Yp=()=>Promise.all([bi({url:Og,abs:Tp,cache:"background"},()=>{}),f4?bi({url:Ig,abs:_p,cache:"background"},()=>{}):null]);async function xp([e,t],n){De.meadowFetched=performance.now();let o={rest:t,twins:t?0:a1?yl:65536,workerUrl:new URL("./meadow-worker.js?v="+Io,import.meta.url).href,workers:n},r=Ql?Qs:new pi().register(c=>o.plugin=new w0(c,o));try{let c=await r.parseAsync(e,"./");return o.plugin&&(De.meadowDecode=Math.round(o.plugin.ms)),De.meadowParsed=performance.now(),c}finally{o.rest=null}}var _0,Ga=C0&&Yp();Ga&&Ga.catch(()=>{});C0&&Qs.parse(C0,"./",async e=>{C0=null,De.parsed=performance.now(),!Ql&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Be.has("interior")&&!navigator.connection?.saveData&&(_0=Ga.then(s=>xp(s,1)),_0.catch(()=>{}),Ga=null),await Ng,$t({type:"stage",stage:"building",frac:0}),await Un();let t=e.scene;e=null,Ju(t,Fe,Va);let n=t.getObjectByName(ue.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},c=new Map;{let s=[];t.traverse(E=>{E.isMesh&&E.userData.lodOf!==void 0&&s.push(E)});for(let E of s){let k=c.get(E.userData.lodOf)||{};k[E.userData.lodLevel]=E.geometry.index,c.set(E.userData.lodOf,k),E.removeFromParent()}s.length&&console.info(`phone levels: ${c.size} meshes baked in the file - no simplifier`)}let a=s=>{let E=s;for(;E.parent;)E=E.parent;return E},l=async s=>{if(!s.isMesh)return;let E=s.geometry.userData&&s.geometry.userData.quant;if(E&&!s.geometry.userData.dequantized){s.geometry.userData.dequantized=!0;let Y=performance.now();for(let[J,O]of Object.entries(E)){let j=performance.now(),N=J==="POSITION"?"position":J==="TEXCOORD_0"?"uv":J.startsWith("TEXCOORD_")?"uv"+J.slice(9):J.toLowerCase(),K=s.geometry.attributes[N];if(!K)continue;let U=K.isInterleavedBufferAttribute?K.data.array:K.array;if(!(U instanceof Int16Array))continue;let W=K.itemSize,$=K.count,oe=new Float32Array($*W),se=K.isInterleavedBufferAttribute?K.data.stride:W,ie=K.isInterleavedBufferAttribute?K.offset:0,ve=O.c,de=O.h.map(we=>we/32767);for(let we=0;we<$;we+=16384){we&&await Sn();let ke=Math.min($,we+16384);for(let _e=we,Ce=ie+we*se;_e<ke;_e++,Ce+=se)for(let ze=0;ze<W;ze++){let Ie=U[Ce+ze];oe[_e*W+ze]=ve[ze]+de[ze]*(Ie<-32767?-32767:Ie)}}s.geometry.setAttribute(N,new be(oe,W)),je&&(De.dequantDetail=De.dequantDetail||[]).push([s.name,J,+(performance.now()-j).toFixed(1),K.isInterleavedBufferAttribute?"IL":"BA"])}let ee=s.material?.name;if(ee===ue.materials.houseRoofBoards&&Hd(s.geometry.attributes.position),ee===ue.materials.houseRoofBoards&&(g2(s.geometry),x2(s.geometry)),(ee===ue.materials.houseRoofBoards||ee===ue.materials.houseRoofEdgeTrim||ee?.startsWith(ue.prefixes.housePlaster))&&v2(s.geometry.attributes.position),ee?.startsWith(ue.prefixes.housePlaster)){let J=O2(s.geometry);je&&J&&(De.posts=J),N2(s.geometry,be)}let F=performance.now();s.geometry.boundingBox=null,s.geometry.boundingSphere=null,s.geometry.attributes._tree_id||s.geometry.computeBoundingSphere(),je&&(De.dequant=De.dequant||[]).push([s.name,Math.round(performance.now()-Y),"sphere",Math.round(performance.now()-F)])}if(s.material?.name?.endsWith(ue.substrings.oil)){if(!Gn){s.visible=!1;return}s.geometry=s.material.name.includes(ue.substrings.leaf)?Gn.leaf:Gn.wood;for(let Y=s;Y&&Y!==t;Y=Y.parent)Y.position.set(0,0,0),Y.quaternion.identity(),Y.scale.set(1,1,1),Y.updateMatrix();s.updateWorldMatrix(!0,!1)}if(s.name.includes(ue.substrings.clothes)){let Y=s.geometry.attributes.normal;if(Y&&!(Y.array instanceof Float32Array)){let ee=new Float32Array(Y.count*3);for(let F=0;F<Y.count;F++)for(let J=0;J<3;J++)ee[F*3+J]=Y.getComponent(F,J);s.geometry.setAttribute("normal",new be(ee,3))}}if(s.name.includes(ue.substrings.bench)){s.position.set(26.8,s.position.y,-2.3),s.updateWorldMatrix(!0,!1),s.geometry.dispose();let Y=s.matrixWorld.elements,ee=s.scale;s.geometry=Td(ee,ge,(F,J)=>gt(Y[0]*F/ee.x+Y[8]*J/ee.z+Y[12],Y[2]*F/ee.x+Y[10]*J/ee.z+Y[14])-Y[13])}s.name.includes(ue.substrings.clothes)&&dm(s,gt),s.material?.name===ue.materials.pier&&(s.geometry.dispose(),s.geometry=fm(ge)),s.material?.name===ue.materials.boat&&(s.geometry.dispose(),s.geometry=om(ge));let k=s.material,S=k&&(k.emissiveMap||k.map)||null;S&&(S.colorSpace=dn,s.userData.uniformPlaster=!!k?.name?.startsWith(ue.prefixes.housePlaster),k?.name?.startsWith(ue.prefixes.housePart)&&(S.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()))),Eo.has("warp")&&k?.name?.startsWith(ue.prefixes.housePart)&&(s.userData.houseWarp=!0,s.updateWorldMatrix(!0,!1),s.geometry.boundingBox||s.geometry.computeBoundingBox(),Xs.union(s.geometry.boundingBox.clone().applyMatrix4(s.matrixWorld))),s.geometry.attributes.color_1&&(s.geometry.setAttribute("color",s.geometry.attributes.color_1),s.geometry.deleteAttribute("color_1"));let T=!!s.geometry.attributes.color,R=!!k?.name?.includes(ue.substrings.bark),D=!!k?.name?.includes(ue.substrings.leaf),B=!!k?.name?.endsWith(ue.substrings.oil)&&(R||D);B&&D&&(S=ed());let L=Object.keys(ue.pictures).find(Y=>S?.name===ue.pictures[Y]);L&&(S=od(L),S.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()));let A=D,_=!A&&k&&k.name&&k.name.includes(ue.substrings.petal);if(s.name===ue.nodes.water){$a=_h({renderer:Me,camera:ye,scene:Se,memoryTier:ge,time:qt.t,shadow:ot,boatWaterline:Ep,sun:pt,dev:je&&Be.get("wdev")?Be.get("wdev").split(","):[],ground:Jt,mirror:{MIRROR:$p,MIRROR_KEEP:c1,LOD:O0,knobs:nt,applyBladeLod:rc,skip:Lo,leaf:Ka,holdFrame:()=>(Zl&1)===1,lods:Vn||$l}}),Go=$a.mesh,qr.setRipples($a.ripples),s.visible=!1,s.userData.replaced=!0;return}let H=new Et({map:S,vertexColors:A||R?T:T&&!S,side:Ye,fog:!0});H.name=k?.name||"",k?.name===ue.materials.pier&&um(H,gr.level),k?.userData.tint&&H.color.setRGB(...k.userData.tint);let C=k?.name===ue.materials.housePaintRetint||k?.name===ue.materials.houseRearDoor;if((C||k?.name?.startsWith(ue.prefixes.houseWindow)&&s.geometry.attributes.position.count===4)&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),Wd(s.geometry.boundingBox,C)),(k?.name===ue.materials.boat||k?.name===ue.materials.rope)&&sm(H,s,k.name===ue.materials.rope),!S&&!T&&k&&H.color.copy(k.emissive&&k.emissive.getHex()?k.emissive:k.color),(_||A)&&(s.renderOrder=1),A&&(s.userData.treeCards=!0),R&&(s.userData.treeBark=!0),A&&(H.alphaTest=.5,H.transparent=!1,S||console.warn("tree cards: no atlas texture in the GLB")),k?.name?.startsWith(ue.prefixes.houseWindow)){s.geometry.boundingBox||s.geometry.computeBoundingBox();let Y=ku(s.geometry.boundingBox);s.geometry.attributes.position.count>4&&(H.polygonOffset=!0,H.polygonOffsetFactor=1,H.polygonOffsetUnits=0,s.renderOrder=.5),H.onBeforeCompile=ee=>{ee.uniforms.uWindowSky=Hp,ee.uniforms.uSkyShift=rn.shift,ee.uniforms.uSkyNear=rn.near,ee.uniforms.uVisibleSun=oi,ee.uniforms.uVisibleSunOn=e1;let F=Ji.materials[k.name]||{reflection:1,blur:1};ee.uniforms.uGlazing={value:new Re(F.reflection,F.blur)},ee.uniforms.uRoomPaint=V0,ee.uniforms.uDrape={value:Y},ee.uniforms.uRoomSettings={value:new Re(F.interior||0,F.roomVariation||0)},ee.uniforms.uBlindOpening={value:F.blindOpening||0},ee.uniforms.uFrontDaylight={value:F.frontDaylight||0},ee.uniforms.uRoomSun=pt,ee.uniforms.uFrontGlazing={value:F.frontGlazing||0},ee.uniforms.uSideCurtains={value:F.sideCurtains||0},ee.uniforms.uGlazingLift={value:F.lift||0},ee.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ee.fragmentShader=K1+X1+Y1+_u+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ee.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${Tu}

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
          #include <opaque_fragment>`)},H.customProgramCacheKey=()=>"painted-window-glass-v368b"}s.userData.uniformPlaster&&h2(H,Fe,Zc,pt,ot,uo,Wt);let P=!!k?.name?.startsWith(ue.prefixes.houseChimney),q=!!k?.name?.startsWith(ue.prefixes.houseFlashing);P&&(s.geometry.dispose(),s.geometry=Ud(ge)),(P||q)&&Kd(H,Fe,pt,ot,uo,Wt,q);let Z=s.name.includes(ue.substrings.bench);Z&&Rd(H,pt,ot,uo,Wt);let X=!!k?.name?.startsWith(ue.prefixes.houseGarden);if(X&&Gi(H,pt,ot,uo,Wt,null,k.name===ue.materials.doorStep),k?.name?.startsWith(ue.materials.houseSillFlowers)&&(s.visible=!1,s.userData.replaced=!0),s.material=H,s.userData.basic=H,s.userData.oilTree=B,s.userData.keepPainted=X||Z||P||q||s.userData.uniformPlaster||T&&!S||_||!B&&(R||D),Us.push(s),Jd(s.name,k?.name)){if(s.castShadow=!(ge&&(R||s.name.includes(ue.substrings.clothes))),s.receiveShadow=!0,ge&&(R||s.name.includes(ue.substrings.clothes))&&Lo.push(s),ge&&R&&(s.userData.lightenRatio=.1,s.userData.lightenError=.06),ge&&s.name.includes(ue.substrings.clothes)&&(s.userData.lightenRatio=.3),s.name.includes(ue.substrings.house)?(dp(s,Oo.pad,"house"),po.addOccluder(s)):s.name.includes(ue.substrings.bench)&&dp(s,Oo.pad),s.name.includes(ue.substrings.bench)){let Y=new Q(1,0,0).transformDirection(s.matrixWorld),ee=new Q(0,0,1).transformDirection(s.matrixWorld),F=s.geometry.boundingBox.getCenter(new Q).applyMatrix4(s.matrixWorld),J=s.geometry.attributes.position,O=new Q,j=-1e9;for(let K=0;K<J.count;K++)j=Math.max(j,O.fromBufferAttribute(J,K).applyMatrix4(s.matrixWorld).y);let N=new Map;for(let K=0;K<J.count;K++){if(O.fromBufferAttribute(J,K).applyMatrix4(s.matrixWorld),O.y<j-.12)continue;let U=O.clone().sub(F).dot(Y),W=Math.round(U/.05),$=N.get(W);(!$||O.y>$.y)&&N.set(W,{a:W*.05,y:O.y,f:O.clone().sub(F).dot(ee)})}Hl("setPerch",{c:F,along:Y,front:ee,bins:[...N.values()].sort((K,U)=>K.a-U.a)})}else s.name.includes(ue.substrings.clothes)&&$g(s,xh);s.name.includes(ue.substrings.bench)&&po.addBench(s)}else s.receiveShadow=!0;if(B&&D&&(s.receiveShadow=!0),s.name===ue.nodes.meadow||s.parent?.name===ue.nodes.meadow){let Rt=function(fe,Ve){let qe=1/0,G=1/0,I=1/0,ae=-1/0,ce=-1/0,le=-1/0;for(let he=fe*3;he<Ve*3;he+=3){let xe=Ge[he],Ke=Ge[he+1],Ne=Ge[he+2];qe=Math.min(qe,xe),G=Math.min(G,Ke),I=Math.min(I,Ne),ae=Math.max(ae,xe),ce=Math.max(ce,Ke),le=Math.max(le,Ne)}return{min:[qe,G,I],max:[ae,ce,le]}},Y=a(s).getObjectByName(ue.nodes.meadowTable),ee=Y&&(Y.geometry||Y.children[0]?.geometry);if(!ee){console.warn("meadow repack: no WEB_meadow_table");return}let F=s.geometry,J=F.userData||{};$t({type:"stage",stage:"expanding"});let O=J.patterns||[],j={root:ee.attributes.position,col:ee.attributes.color||null,ph:ee.attributes._phase,cnt:ee.attributes._count,pat:ee.attributes._pattern},N=!!F.attributes.color,K=j.root.count,U=F.attributes.position.count,W=performance.now();Y.updateWorldMatrix(!0,!1);let $=(Y.geometry?Y:Y.children[0]).matrixWorld,oe=new Q,se=Uint16Array.from({length:K},(fe,Ve)=>j.pat.getX(Ve)),ie=O.map(fe=>fe.join()===gi),ve=O.map(fe=>fe.length/3),de=O.map(fe=>fe.join()===gi?Lf:fe),we=kf(F,s.scale,o,Jt,ut?.footprint),ke=a1,{fileStart:_e,bph:Ce,capacity:ze}=await mh(j.cnt,j.ph,ke,Sn),Ie=new Int16Array(ze*4),Ae=N?null:new Uint8Array(ze*3),Gt=new Uint16Array(ze),dt=0,vo=O.map(fe=>jm(Math.max(...fe)+1,fe,gi)),sn=[],cn=[],pe=new Uint32Array(K+1),Ge=new Float32Array(K*3);for(let fe=0;fe<K;fe++){(fe&16383)===0&&fe&&await Sn({type:"stage",stage:"expanding",frac:.6*fe/K});let Ve=Math.round(j.root.getX(fe)*32767),qe=Math.round(j.root.getY(fe)*32767),G=Math.round(j.root.getZ(fe)*32767);oe.set(Ve,qe,G).divideScalar(32767).applyMatrix4($),Ge[fe*3]=oe.x,Ge[fe*3+1]=oe.y,Ge[fe*3+2]=oe.z;let I=_e[fe+1]-_e[fe],ae=Ce[fe];if(pe[fe]=dt,Ce[fe]=ae===65535?0:ae,ke&&Ce[fe]>=yl)continue;let ce=we(oe.x,oe.y,oe.z,_e[fe],I,Ce[fe]/65535),le=ce?I:ke?0:I&1;if(!le)continue;let he=ce?Ef(oe.x,oe.y,oe.z,o,gt,F.attributes.position,_e[fe],s.scale):0;ce&&!vo[se[fe]]&&(he-=Xm(F.attributes.position,_e[fe],I,oe.y+he-gt(oe.x,oe.z),s.scale.y));let xe=qe+Math.round(he*(32767/$.elements[5]));ce&&vo[se[fe]]&&(sn.push(dt),cn.push(I),Km(F.attributes.position,_e[fe],I,oe.y,gt(oe.x,oe.z),s.scale));let Ke=$m(ce,I===8&&ie[se[fe]]);for(let Ne=0;Ne<le;Ne++){let wt=(dt+Ne)*4;Ie[wt]=Ve,Ie[wt+1]=xe,Ie[wt+2]=G,Ie[wt+3]=Ke,Gt[dt+Ne]=ae}if(Ae){let Ne=Math.round(j.col.getX(fe)*255),wt=Math.round(j.col.getY(fe)*255),mt=Math.round(j.col.getZ(fe)*255);for(let to=0;to<le;to++)Ae[(dt+to)*3]=Ne,Ae[(dt+to)*3+1]=wt,Ae[(dt+to)*3+2]=mt}dt+=le}pe[K]=dt,_e[K]!==U&&console.warn("meadow repack: vertex count mismatch",_e[K],U);let ct=fe=>pe[fe+1]>pe[fe]&&Ie[pe[fe]*4+3]!==0;{let fe=new Q,Ve=new xo,qe=new Q;$.decompose(fe,Ve,qe),Math.abs(Ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),I0.c.value.copy(fe),I0.h.value.copy(qe)}F.attributes._height&&!F.attributes._height4&&(F.setAttribute("_height4",F.attributes._height),F.deleteAttribute("_height"));let yt={},at=fe=>{let Ve=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,qe=fe.itemSize,G=fe.isInterleavedBufferAttribute?fe.data.stride:qe,I=fe.isInterleavedBufferAttribute?fe.offset:0,ae=new Ve.constructor(dt*qe);for(let ce=0;ce<K;ce++){let le=pe[ce+1]-pe[ce];if(!le)continue;let he=pe[ce]*qe,xe=_e[ce]*G+I;for(let Ke=0;Ke<le;Ke++,he+=qe,xe+=G)for(let Ne=0;Ne<qe;Ne++)ae[he+Ne]=Ve[xe+Ne]}return new be(ae,qe,fe.normalized)},Mt=await hh(F.attributes,pe,_e,Sn,!ke);if(Mt){yt.position=Mt.position,Ym(Mt.position.array,sn,cn);for(let fe=0;fe<K;fe+=32768)Zm(Mt.position.array,Ie,pe[fe],pe[Math.min(K,fe+32768)]),await Sn()}else for(let[fe,Ve]of Object.entries(F.attributes))yt[fe]=dt<U?at(Ve):Ve;ke&&await Sn(),yt._root3q=new be(Ie.subarray(0,dt*4),4,!0),yt._phase=new be(Gt.subarray(0,dt),1,!0),Ae&&(yt.color=new be(Ae.subarray(0,dt*3),3,!0));let Ft=(fe,Ve,qe)=>fe.isInterleavedBufferAttribute?new ts(fe.data,fe.itemSize,fe.offset+Ve*fe.data.stride,fe.normalized):new be(fe.array.subarray(Ve*fe.itemSize,qe*fe.itemSize),fe.itemSize,fe.normalized),Bt=ee.userData||{},tt=mm(yt,pe,s.scale,$,Gp.value,nt),eo=Bt.bladeChunks&&Bt.bladeChunks.length?Bt.bladeChunks:[{bladeStart:0,bladeCount:K}],At=[];for(let fe=0;fe<eo.length;fe++){let Ve=eo[fe],qe=Ve.bladeStart+Ve.bladeCount,{min:G,max:I}=Rt(Ve.bladeStart,qe),ae=Ve.max?[0,1,2].map(xe=>Math.max(Ve.max[xe]-I[xe],G[xe]-Ve.min[xe],0)):[1,1,1],ce=Math.ceil(Ve.bladeCount/4),le=ke?pe:_e,he=Ve.bladeStart;for(;he<qe;){let xe=he,Ke=0;for(;xe<qe&&xe-he<ce;){let Xe=le[xe+1]-le[xe];if(Ke+Xe>65535)break;Ke+=Xe,xe++}xe===he&&(xe=he+1);let Ne=1048576,wt=tt(he,xe),{tileOf:mt}=wt,to=new Float64Array(xe-he),Vt=0,ln=0,ri=0;for(let Xe=he;Xe<xe;Xe++)ct(Xe)&&(to[Vt++]=(mt[Xe-he]*65536+Ce[Xe])*Ne+(Xe-he),ln+=ve[se[Xe]]||0,ri+=de[se[Xe]]?.length||0);to.subarray(0,Vt).sort();let Ya=new Uint16Array(ln*3+ri),fn=new Float32Array(Vt),We=new Uint32Array(Vt),vt=new Uint32Array(Vt),Zt=ln*3,Lt=pe[he],Ht=pe[xe],Uo=0,So=0,un=Zt;wt.first=new Uint32Array(wt.groups[0].length+1).fill(Vt),delete wt.tileOf;for(let Xe=0;Xe<Vt;Xe++){let Ho=he+to[Xe]%Ne,$o=Ce[Ho];for(;So<=mt[Ho-he];)wt.first[So++]=Xe;let Mn=O[se[Ho]],jr=pe[Ho]-Lt;for(let jo=0;jo<Mn.length;jo++)Ya[Uo++]=jr+Mn[jo];fn[Xe]=Math.fround($o/65535),We[Xe]=Uo;let Za=de[se[Ho]];for(let jo=0;jo<Za.length;jo++)Ya[un++]=jr+Za[jo];vt[Xe]=un}let{min:$r,max:ai}=Rt(he,xe);for(let Xe=0;Xe<3;Xe++)$r[Xe]-=ae[Xe],ai[Xe]+=ae[Xe];At.push({vA:Lt,vB:Ht,index:Ya,min:$r,max:ai,lodR1:fn,lodEnd:We,slimEnd:vt,whole:Zt,cells:wt}),he=xe}await Sn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/eo.length})}Y.removeFromParent(),ee.dispose(),De.meadow=performance.now(),console.info(`meadow repack: ${K} blades, ${dt+" of "+U+(ke?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${At.length} sub-chunks (uint16) expanded in ${(performance.now()-W).toFixed(0)} ms`),s.updateWorldMatrix(!0,!1);let Ct=new Q;s.matrixWorld.decompose(new Q,new xo,Ct),H.vertexColors=!0,H.needsUpdate=!0,Na(H,"blade",!0,Ct.toArray(),!0,!0,!0);let Pt=[];At.forEach((fe,Ve)=>{let qe=new Ze;for(let[ae,ce]of Object.entries(yt))qe.setAttribute(ae,Ft(ce,fe.vA,fe.vB));Mt&&Mt.paint(qe,fe.vA,fe.vB),qe.setIndex(new be(fe.index,1)),fe.index=null;let G=new lt;G.min.set(...fe.min).divide(s.scale),G.max.set(...fe.max).divide(s.scale),qe.boundingBox=G,qe.boundingSphere=G.getBoundingSphere(new Mo),qe.userData=F.userData;let I;Ve===0?(I=s,s.geometry=qe):(I=new Le(qe,s.material),I.name=s.name+"_c"+Ve,I.userData=s.userData,I.castShadow=s.castShadow,I.receiveShadow=s.receiveShadow,s.parent.add(I),I.position.copy(s.position),I.quaternion.copy(s.quaternion),I.scale.copy(s.scale),Us.push(I)),Pt.push(I),nr.push({mesh:I,c:fe})}),F.dispose(),console.info(`blades: ${Pt.length} frustum-culled sub-chunks`),s.userData.keepPainted=!0,s.userData.shadowRole={material:k?.name,cast:!1,receive:!0,response:"meadow"};return}if(s.name===ue.nodes.meadowTable||s.parent?.name===ue.nodes.meadowTable){s.visible=!1;return}if(_){s.updateWorldMatrix(!0,!1);let Y=new Q;s.matrixWorld.decompose(new Q,new xo,Y);let ee=await au(s,Sn,yr.island?gt:null);if(ee){if(H.map=null,H.transparent=!1,Na(H,"petal",!0,Y.toArray(),!1,!0),B0){let J=s.geometry.attributes._flower_root;B0.attach(s,O=>{let j=Math.sin(J.getX(O)*12.9898+J.getZ(O)*78.233)*43758.5453;return j-Math.floor(j)})}s.castShadow=!1;let F=nu(s,ee,!!B0);F&&(Ys.push(F),Us.push(...F.meshes)),ge&&Lo.push(s,...F?.meshes||[])}else H.alphaTest=.5,H.forceSinglePass=!0}else if(s.parent&&s.parent.name===ue.nodes.island&&S&&!_){if(Jt){let Y=Tf(s,o,yr.island,gr.level.value);_o(Y.material,pt,ot,Wt,{leafy:!0,low:!0}),Se.add(Y),ao.push(Y)}ut&&ut.sampleGround(s),Oo.grid||setTimeout(()=>{Oo.grid||jg(s)},1500)}else if(s.name===ue.nodes.tree||R){Yt.init(Gn.box),Yl.push(s),Oo.trunk={x:Bo[0]+.2,z:Bo[2]+.03,r:gh,top:Yt.base+.55*Yt.height};let Y=Z0(s.geometry);Na(H,"tree",!1,[1,1,1],!1,!1,!1,Y);let ee=new es({depthPacking:Qa,side:Ye});Na(ee,"tree",!1,[1,1,1],!1,!1,!1,Y),ee.customProgramCacheKey=()=>"wood-depth-v755";{let F=H.onBeforeCompile;H.onBeforeCompile=J=>{F(J),J.uniforms.uBarkFlat=o4,J.vertexShader=Qg+J.vertexShader.replace("#include <project_vertex>",Jg+"#include <project_vertex>"),J.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+J.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}s.customDepthMaterial=ee}else if(A){Yl.push(s);let Y=Z0(s.geometry);Na(H,"tree",ns(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Y),B&&D&&e4(S);let ee=H.onBeforeCompile;if(H.onBeforeCompile=F=>{if(ee&&ee(F),B){F.uniforms.uOilSun=pt,F.uniforms.uOilLive=Wt,F.uniforms.uCanopyC=T0.centers,F.uniforms.uCanopyR=T0.radii,F.uniforms.uCanopyRight=T0.right,F.uniforms.uCanopyDepth=T0.depth;let J=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,O=ge?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",j=`uniform vec3 uOilSun; uniform float uOilLive;
`+(O&&O+J+Ss),N=ns(s.geometry,"_leaf_seed");F.vertexShader=j+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+F.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ns(s.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${N?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${O&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),F.fragmentShader=uo+(O&&O+`varying float vShade;
`||J)+nd+`const float NEAR_LEVEL=${(ge?wc.phone:wc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+F.fragmentShader.replace("#include <map_fragment>",hp).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));
              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;



              ${O?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);
              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition)), nearLeaf=1.-group;
              float own=1.; ${O?"own=vShade;":"if(counts)own=meadowShadowFast();"}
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

                float skin=${O?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.003,.007,.004);
              }

              col+=group*(1.-smoothstep(.30,.75,value))*vec3(.005,.014,.010);

              if(vCrest>0.){
                float shown=smoothstep(.02,.34,dot(col,vec3(.2126,.7152,.0722)));
                col=mix(col,mix(vec3(.082,.142,.076),vec3(.400,.470,.215),shown),.62*vCrest*smoothstep(.55,.92,fract(vLeafSeed*61.7))*(1.-.45*plate));
                col*=1.+.24*vCrest*shown;
              }


              if(against>0.){
                float thin=${O?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              #include <opaque_fragment>`)}F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let F=new es({depthPacking:Qa,map:S,alphaTest:.5,side:Ye});Na(F,"tree",ns(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Y);let J=F.onBeforeCompile;F.onBeforeCompile=O=>{J(O),O.fragmentShader=O.fragmentShader.replace("#include <map_fragment>",hp)},F.customProgramCacheKey=()=>"leaf-depth-v223-"+s.name,s.customDepthMaterial=F}H.customProgramCacheKey=()=>"treecards-"+s.name,console.log(`tree cards: ${s.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Yt.height.toFixed(1)} m x ${Yt.uWidth.value.toFixed(1)} m`)}else s.name.includes(ue.substrings.clothes)&&(s.userData.shadowDynamic=!0,vu(H),rt.pending=s);let ne=T&&!S&&!X&&!(k?.name||"").startsWith(ue.prefixes.housePart)||_,te=s.userData.uniformPlaster||P||q||Z||X||A||ne;te||_o(H,pt,ot,Wt,{wind:s.name===ue.nodes.tree||R,turf:s.parent?.name===ue.nodes.island,glass:!!k?.name?.startsWith(ue.prefixes.houseWindow),roof:k?.name===ue.materials.roofPaint1||k?.name===ue.materials.roofPaint2,bark:R,soft:s.name.includes(ue.substrings.clothes),stiff:ge&&s.name.includes(ue.substrings.clothes),skim:k?.name===ue.materials.boat||k?.name===ue.materials.pier,trim:k?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Q(...Zc.center),ground:s.parent?.name===ue.nodes.island?Jt:null,bank:{level:gr.level,time:qt.t}}),s.userData.keepPainted=!0,s.userData.shadowRole={material:k?.name,cast:s.castShadow,receive:s.receiveShadow,response:A?"translucent canopy":ne?"meadow":te?"authored sun/fill":"shared sun/fill"};let V=s.geometry.userData.lod&&c.get(s.geometry.userData.lod.id),re=s.userData.uniformPlaster?"walls":k?.name===ue.materials.roofPaint1?"roof":null;if(re){r[re]=s;let Y=s.geometry.attributes.position;for(let ee of new Set([s.geometry.index,V?.near,V?.far]))ee?.array&&If(ee.array,F=>Y.getZ(F)+3.52)}Of(r.roof,r.walls),k?.name===ue.materials.ground&&H.side===Ye&&(H.side=d1,H.shadowSide=Ye,qf(s,H,Fe)),V&&Vn?V.near?s.userData.lodPending={near:V.near,far:V.far||null}:V.far&&(s.userData.lod={near:s.geometry.index,far:V.far,on:"near"},Vn.add(s)):bn&&!V&&!ne&&!A&&!_&&s.geometry.index&&s.geometry.index.count>=_l*3&&bn.push(s),Ia&&!ne&&!A&&!_&&s.geometry.index&&s.geometry.index.count>=_l*3&&Ia.push(s)},d=await qp;d&&await No.ready,Gn=d&&ff(lf(No,d),{keep:ge?Ka.keep:1,phone:ge});let f=[];t.traverse(s=>{s.isMesh&&f.push(s)});let p=[],i=performance.now();for(let s=0;s<f.length;s++){let E=f[s];performance.now()-i>4&&($t({type:"stage",stage:"building",frac:s/f.length}),await Un(),i=performance.now()),Xl=performance.now();let k=performance.now();await l(E),je&&p.push([E.name,Math.round(performance.now()-k)])}je&&(De.visits=p.sort((s,E)=>E[1]-s[1]).slice(0,8)),De.visited=performance.now(),Se.add(t),ao.push(t),Te.doors=(()=>{let s=t.getObjectByName(ue.nodes.house);return s?Qn.map(E=>s.localToWorld(new Q(...E.at))):[]})(),n&&(Te.view=Kh(n,ht)),Te.door=Te.doors[0]||null;{let s=t.getObjectByName(ue.nodes.house);if(s){s.updateWorldMatrix(!0,!1);let E=s.matrixWorld.clone().invert(),k=new Q;qr.setKeepOut((S,T)=>(k.set(S,s.matrixWorld.elements[13],T).applyMatrix4(E),k.x>-5.3&&k.x<8.32&&k.z>-8.18&&k.z<1.16))}}let m,u=!1;Te.prefetch=()=>{if(u||Be.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;u=!0;let s=eu(Fa);Fa&&Nl().catch(()=>{}),m=caches.open("isola-world").then(async E=>{if(await E.match(s))return null;let k=await fetch(s,{priority:"low"});if(!k.ok)return null;let S=0,T=Fa?1972072:1909312,D=await(k.body&&typeof TransformStream=="function"?new Response(k.body.pipeThrough(new TransformStream({transform(B,L){S+=B.byteLength,Te.state==="loading"&&(Te.progress=Math.max(Te.progress||0,.55*Math.min(S/T,1))),L.enqueue(B)}}))):k).blob();return D.size!==(Fa?1972072:1909312)?null:(E.put(s,new Response(D)).catch(()=>{}),D)}).catch(()=>null),m.then(()=>setTimeout(()=>{m=null},15e3))},Te.load=async()=>{if(Te.state!=="idle"||Be.has("nohouse"))return;Te.state="loading",Te.t0=performance.now();let s=Te.T={};Te.progress=0;let E=m;m=null;let k,S=Qs;try{k=l4();let T=import("./interior-OB3ESJAG.js");if(T.catch(()=>{}),Fa){let D=new(await Nl()).KTX2Loader().setWorkerLimit(ti).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me);S=new pi().setMeshoptDecoder(No).setKTX2Loader(D)}let{loadInterior:R}=await T;await R({approaching:E,yieldTask:Un,THREE:Fe,scene:Se,loader:S,phone:Fa,still:Xt,levelsWorker:Be.has("nolevels")?null:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,onProgress:D=>{Te.T===s&&Te.state==="loading"&&(Te.progress=Math.max(Te.progress,D))},root:t,collide:Oo,memoryTier:ge,marks:s,lookat:o1,pose:Be.get("interior"),renderer:Me,camera:ye,fly:ho,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:Xs,names:ue}}),Te.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Te.t0)} ms`),Te.pending&&(En().show("100%",null),window.HOUSE_WALK.enter())}catch(T){Te.state="failed",En().hide(),console.error("the house failed to load",T)}finally{Te.pending&&(Te.pending=!1,qo.releaseMovement()),k?.(),S!==Qs&&S.ktx2Loader.dispose()}},(Be.has("interior")||je&&Be.has("scroll"))&&Te.load();let h=()=>{--Kl===0&&No.useWorkers?.(0),Js&&Js.dispose()},x=async()=>{let s=k=>$t({type:"stage",stage:"warming",frac:k}),E;for(let k=0;k<2;k++)try{s(.035),E=await(_0||(Ga||Yp()).then(S=>xp(S,ti)));break}catch(S){console.warn("meadow load",S),await Promise.allSettled([Si(Tp),Si(_p)])}finally{_0=Ga=null}if(h(),!E){Om("The meadow could not load.");return}{s(.09);let k=E.scene;E=null,k.userData.terrainProfile!==Va.version&&console.warn("meadow: terrain profile "+k.userData.terrainProfile+" vs the core's "+Va.version);let S=[];k.traverse(T=>{T.isMesh&&S.push(T)});for(let T of S)await Sn(),await l(T);if(s(.19),ut&&ut.clearMeadow(k,Bf),ra(k,new Set),nr.length&&!Be.has("capture")){k.updateMatrixWorld(!0);let T=nr[0].mesh,R=Cf().filter(D=>D!==T.material).map(D=>Vf(T,D));await ac(Fe,Me,Se,k,R,"meadow",null,D=>s(.19+.19*D)).catch(D=>console.warn("meadow staging",D)),Jf(k)}Se.add(k),ao.push(k),De.meadowReady=performance.now(),ou().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let s=null,E=null;if(t.traverse(S=>{S.isMesh&&S.userData.treeBark&&(s=S),S.isMesh&&S.userData.treeCards&&(E=S)}),E&&Gn){let S=rf(E.geometry,"_leaf_seed");Ka.attach(E,T=>S.getX(T),!0)}s&&Gn&&(s.userData.lod={near:s.geometry.index,far:Gn.far,on:"near"},xr.add(s));let k=s&&await t4;if(k&&(await No.ready,pp=cf(s,sf(No,k),ge)),s&&!s.castShadow){let S=Mu(s.geometry.attributes.position,[31.38,af+.5,-3.01],10.5);S&&(Se.add(S),Lo.push(S))}}De.twigs=performance.now(),await Un();let v=nf(t,ue);if(v){if(Eo.has("warp"))for(let s of v.spots)s.add(jp(s,Xs));Hl("setRoof",v.spots,v.yaw)}t.traverse(s=>{s.isMesh&&s.material?.name===ue.materials.chimneyFlue&&s.material.color.setHex(1971729)});{let s=t.getObjectByName(ue.nodes.house),E=null;if(t.traverse(k=>{k.isMesh&&k.material?.name===ue.materials.doorStep&&(E=k)}),s){s.updateWorldMatrix(!0,!1);let k,S,T=[];s.traverse(X=>{X.material?.name?.startsWith(ue.prefixes.houseWindow)&&X.geometry.attributes.position.count===4&&T.push(X),X.material?.name===ue.materials.houseRearDoor&&(k=X),X.material?.name===ue.materials.housePaintRetint&&(S=X)}),bm(t,ue,s);let R=mu(),D=k0=hu(),B=new Kr().setFromMatrix4(s.matrixWorld).invert();for(let X of[R,D])Gi(X.material,pt,ot,uo,Wt,null,X===D),X.userData.houseWarp=!0,X.castShadow=!0,X.userData.keepPainted=!0,s.add(X),xr.add(X);R.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new es({depthPacking:Qa,side:Ye});for(let X of[R.material,R.customDepthMaterial])Pd(X,It,qt.t,B);let L=X=>_o(X,pt,ot,Wt);y2(Fe,L,s,T,!0);{let X=s.getObjectByName("window_beads");X&&As(X.geometry)}[S,k].forEach((X,ne)=>{if(X)for(let te of _2(X,Qn[ne],L,s))jl?.add(te)});let{w:A,d:_}=Tn,H=s.localToWorld(new Q(Tn.x,0,Tn.z)),C=new Q(1,0,0).transformDirection(s.matrixWorld),P=new Q(0,0,1).transformDirection(s.matrixWorld),q=new Re(C.x,C.z).normalize();on.c.value.set(H.x,H.z,q.x,q.y),on.half.value.set(A/2+.06,_/2+.06),Jt&&(Jt.uniforms.uStoneFrame.value.copy(on.c.value),Jt.uniforms.uStoneHalf.value.set(A/2,_/2));let Z=s.localToWorld(new Q((ht.x[0]+ht.x[1])/2,0,(ht.z[0]+ht.z[1])/2));on.hc.value.set(Z.x,Z.z,q.x,q.y),on.hh.value.set((ht.x[1]-ht.x[0])/2-.42,(ht.z[1]-ht.z[0])/2-.42),Jt&&(Jt.uniforms.uHomeFrame.value.copy(on.hc.value),Jt.uniforms.uHomeHalf.value.copy(on.hh.value)),E&&F2({planks:E,house:s,slab:{w:A,d:_,at:H,x:C,z:P},light:X=>Gi(X,pt,ot,uo,Wt),rear:Qn.find(X=>X.tint&&X.frame===ue.materials.doorStep)})}}je&&console.info("shadow audit "+JSON.stringify(Us.map(s=>({name:s.name,...s.userData.shadowRole,movingDepth:!!s.customDepthMaterial}))));{let s=t.getObjectByName(ue.nodes.island),E=new lt().setFromObject(s||t);It.init(E)}if(window.S=Se,window.RENDERER=Me,window.CAM=ye,window.CTRL=t1,window.PHYS={Wind:ja,Grass:It,Tree:Yt,Cloth:rt,Part:W0},e3(!0),De.halve0=performance.now(),ge){let s=[];sc(Se,E=>s.push(E),Vr);for(let E of s)wi(E,1024)&&await Sn()}De.halve=performance.now();let z=bn&&bn.length?rp(Se,bn):[],M=Ia&&Ia.length?sp(Ia):null,w=s=>!!s.material?.name?.includes(ue.substrings.bark),g=s=>!!s.userData.sashRanges||(s.name===ue.nodes.island||s.parent?.name===ue.nodes.island)&&!s.userData.lod?.far||!!s.geometry.attributes._leaf_pivot||!!s.geometry.attributes._root3q||s===rt.mesh||s===rt.pending;if(Vn&&jn&&!Be.has("fulldetail")){$s=Al(Ll(Se,1500,g));for(let{o:s}of $s)(w(s)||s.name===ue.nodes.island||s.parent?.name===ue.nodes.island)&&(s.userData.keepThin=0)}Vl=Ff(Us,ue),Ul=[...Vl,...Ys.flatMap(s=>s.meshes).map(s=>({mesh:s,drift:.95}))],k0&&(k0.geometry.computeBoundingBox(),Ul.push({mesh:k0,drift:.35}));{let s=t.getObjectByName(ue.nodes.house);s&&(s.updateWorldMatrix(!0,!1),Zs=ss(s.matrixWorld))}Se.traverse(s=>{let E=Ca(s,ue);E&&Xt.add(s,E)});let b=ra(Se,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry,...z.map(s=>s.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),De.release=performance.now(),Eo.has("warp")){let s=Xs,E={uHB0:{value:s.min.clone()},uHB1:{value:s.max.clone()}},k=T=>{Object.assign(T.uniforms,E);let R=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${R?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},S=T=>{if(T.userData.warped)return;T.userData.warped=!0;let R=T.onBeforeCompile,D=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(B,L)=>{R&&R(B,L),k(B)},T.customProgramCacheKey=()=>D()+"-warp",T.needsUpdate=!0};Se.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let R of Array.isArray(T.material)?T.material:[T.material])S(R);T.castShadow&&(T.customDepthMaterial?S(T.customDepthMaterial):(T.customDepthMaterial=new es({depthPacking:Qa}),S(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let y=pp;if(y&&(Se.add(y),ao.push(y),Xt.add(y,1),xr.add(y)),Jt&&Eo.has("grass")){let s=t2(gt,It,o,ut?.footprint,yr.island);_o(s.material,pt,ot,Wt,{leafy:!0}),Se.add(s),ao.push(s),Xt.add(s,Ca(s,ue));{let S=n2(gt,It,(T,R,D)=>na(T,R,o,ut?.footprint)<D,ge);_o(S.material,pt,ot,Wt,{turf:!0}),Se.add(S),ao.push(S),Xt.add(S,.2),Lo.push(S)}if(Be.get("turf")!=="0"){let S=Jt.uniforms.uGroundBox.value;qa=Um(ge?"phone":"desk",{...Jt.uniforms,...W0.uniforms,uGardenBrush:Xo(),uTurfSun:pt,uWt:qt.t,uWindMean:qt.spd,uGustDir:qt.gust,uGrassLean:It.uLean,uGrassFlut:It.uFlut,uGrassTex:It.uTex,uGrassMin:It.uMin,uGrassSize:It.uSize,uShMatrix:ot.matrix,uShMap:ot.map,uShSize:ot.size,uShOn:ot.on,uShLite:ot.lite},Vm(S,gt,(T,R)=>na(T,R,o,ut?.footprint)),S),Se.add(qa.group),ao.push(qa.group),je&&(window.TURF=qa)}let E=o&&a2(gt,It,o,ge,!0,G1.map(S=>S.foot));if(E&&(_o(E.material,pt,ot,Wt,{turf:!0}),Se.add(E),ao.push(E),Ks.add(E),Xt.add(E,Ca(E,ue))),y){c2(y,gt);let S=i2(y,gt,It,ge);_o(S.material,pt,ot,Wt,{turf:!0}),Se.add(S),ao.push(S),Ks.add(S),Xt.add(S,Ca(S,ue)),ge&&Lo.push(S)}let k=ut&&u2((S,T)=>ut?.ground(S,T)??gt(S,T),It,ge);k&&(_o(k.material,pt,ot,Wt,{turf:!0}),Se.add(k),ao.push(k),Ks.add(k),Xt.add(k,Ca(k,ue)),ge&&Lo.push(k));{let S=P2(gt,gr.level.value,(T,R,D)=>na(T,R,o,ut?.footprint)<D,ge,ut?.SEAT);_o(S.material,pt,ot,Wt),Se.add(S),ao.push(S),Xt.add(S,.05),ge&&Lo.push(S)}{let S=Ku(gt,{level:gr.level,time:qt.t},ge);_o(S.material,pt,ot,Wt,{leafy:!0}),Se.add(S),ao.push(S),S.userData.lod={near:S.geometry.index,far:new be(new S.geometry.index.array.constructor(0),1),on:"near"},D0.add(S),Lo.push(S);let T=Xu(gt,{level:gr.level},ge);T.userData.lod={near:T.geometry.index,far:S.userData.lod.far,on:"near"},Se.add(T),ao.push(T),D0.add(T),Lo.push(T)}}(async()=>{$t({type:"stage",stage:"warming"});let s=Promise.resolve(null);ut&&(s=ut.build().catch(A=>(console.error("station failed",A),null)));try{await x()}catch(A){console.error("meadow",A),In("The meadow could not load.");return}let E=await s;ut&&E&&(xr.add(ut.picnic),xr.add(ut.seat)),await Un(),xr.update(ye),Ks.update(ye),D0.update(ye);let k=Kf(Fe,Se,ye,{hides:Zs?.from(ye.position)?(A,_)=>!_.userData.houseWarp&&Zs.hides(A):null,boxes:A=>Xt.boxesNow(A)});try{await so.prepare(Se,ye,k.now,Xf(Me,Se,Gr.light))}catch(A){console.warn("compileAsync",A)}De.compiled=performance.now();let S=[];if(sc(Se,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&S.push(A)}),await $f(Me,S,A=>$t({type:"stage",stage:"warming",frac:.415+.15*A})),De.uploaded=performance.now(),De.programs=await Zf(Me,Un),De.bindings=performance.now(),!Be.has("capture")){let A=f.filter(_=>_.visible&&!_.isSkinnedMesh&&!_.geometry.userData.dynamic&&!Array.isArray(_.material)&&_.geometry.attributes.position?.count>=16e3);if(A.length){let _=H=>$t({type:"stage",stage:"warming",frac:.565+.185*H});await ac(Fe,Me,Se,new Do,A,"island",null,_).catch(H=>console.warn("island staging",H))}}De.staged=performance.now(),$t({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let T=performance.now();q0(),De.warm=[Math.round(performance.now()-T)],$t({type:"stage",stage:"warming",frac:.94});let R=jf(Me.getContext());if(rt.pending){let A=rt.pending;await rt.prepare(A,Un),rt.pending=null;let _=Su(C=>_o(C,pt,ot,Wt));if(await so.prepare(Se,ye,[_]),Se.add(_),ao.push(_),xr.add(_),ge&&(_.castShadow=!1,Lo.push(_)),!A.castShadow){let C=Eu(rt);C&&(Se.add(C),Lo.push(C))}let H=A.userData.lodPending;if(H&&Vn){A.userData.lodPending=null;for(let C of["near","far"])H[C]&&(H[C]=rt.line.thin(H[C]));A.userData.lod={near:H.near,far:H.far,on:"near"},A.geometry.setIndex(H.near),Vn.add(A)}}await R,$t({type:"stage",stage:"warming",frac:1}),await Un(),De.warmed=performance.now(),ic(Se,Me,Vr),setTimeout(()=>ic(Se,Me,Vr),15e3),De.ready=performance.now(),je&&Be.has("brush")&&Ur.enter(),setTimeout(()=>Yf(Me,k.later,A=>so.prepareOne(A,Se,ye)).then(A=>{De.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>Ru(Me,Vo?512:1024)).then(()=>Lu(Me,Vo?512:1024)).catch(A=>console.warn("the close tiles",A)).then(()=>{De.tiles=performance.now()}),250),!Be.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!Be.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),ut&&ut.layout&&Hl("setCamp",ut.SEAT,ut.layout),Kg(),ut&&E&&import("./host-67WYKYJ7.js").then(({createSeat:A})=>{Dt=A({renderer:Me,camera:ye,scene:Se,station:ut,sea:Go,pano:rn.panoTex,warm:_=>so.prepare(Se,ye,_),lens:(_,H,C)=>{U0.hold=1-_,ye.near=1.5+(C-1.5)*_,ye.fov=ho.fov0+(H-ho.fov0)*_,ni()},onChange:_=>{qr.setQuiet(_),_?qo.releaseMovement():qo.syncFromCamera()}}),je&&(window.FISHSEAT=Dt),Dt&&Be.get("fish")==="seat"&&Dt.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),ut&&je&&(window.STATION=ut);let D=(A,_)=>Math.round(De[_]-De[A]);console.info(`load: fetch ${D("t0","fetched")} ms, parse ${D("fetched","parsed")} ms, build ${D("parsed","visited")} ms, finish ${D("visited","ready")} ms (warm-up included)`),window.T_LOAD=De;let B=document.getElementById("loading");if(B.style.opacity=0,setTimeout(()=>B.remove(),700),$t({type:"ready"}),Qp.ready(),Vn&&!Be.has("fulldetail")&&pm(Se),G0.ready(),je&&Be.get("off")){let A=new Set(Be.get("off").split(","));if(A.has("post")&&Jp(!1),A.has("mirror")&&(nt.noMirror=!0),A.has("shadow")&&(Me.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:_}of nr)_.visible=!1;A.has("tree")&&Se.traverse(_=>{_.isMesh&&_.geometry.attributes._tree_id&&(_.visible=!1)}),A.has("water")&&Go&&(Go.visible=!1),console.info("off: "+[...A].join(", "))}if(import("./fish-body-ND5HQXTE.js").then(({fishGeometry:A})=>qr.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),M){for(let A of M)Xt.has(A.o)&&(A.corners=A.positions.slice());De.lightenPending=!0,ip(M,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Zg,moving:[rt.mesh,rt.pending]}}).then(A=>{De.mirrorFar=A;for(let _ of M)_.o.userData.lod&&$l.add(_.o),_.corners&&(Xt.levelsOf(_.o,_.corners),_.corners=null);console.info("mirror levels (desktop): "+A.map(_=>`${_[0]} ${_[1]} -> ${_[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).finally(()=>{De.lightenPending=!1})}let L=()=>{if(!$s)return;let A=Ll(Se,1500,H=>g(H)||$s.some(C=>C.o===H)).filter(H=>H.geometry.attributes.position.array),_=rt.mesh?.userData.lod?[rt.mesh]:[];cp([...$s,...Al([...A,..._])],{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,each:H=>{H.o.userData.lod.fine&&jl.add(H.o),Xt.has(H.o)&&Xt.levelsOf(H.o,H.positions)}}).then(H=>{De.eyeLevels=H,console.info("eye levels (phone): "+H.map(C=>C.join(" ")).join("; ")+` in ${H.ms} ms`)},H=>console.warn("no eye levels; the near ones stay",H))};if(bn?.length||L(),bn&&bn.length){De.lightenPending=!0;let A=(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry;ap(bn,z,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(_=>{De.lightened=_;for(let H of bn)H.userData.lod&&(Vn.add(H),Xt.levelsOf(H));console.info("lightened (phone): "+_.map(H=>`${H[0]} ${H[1]} -> ${H[2]} near / ${H[3]} far tris`).join("; ")+` in ${_[0]?_[0][4]:0} ms`)},_=>{console.warn("lightening failed; the phone keeps every triangle",_),ra(Se,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry]))}).finally(()=>{De.lightenPending=!1,De.lighten=performance.now(),L()})}if(nn.readyAt||(nn.readyAt=performance.now()),ge){let A=new io,_=new Pe,H=new Mo;rt.seen=()=>{let C=rt.mesh;return!C||C.castShadow||!C.visible?!!C&&C.castShadow:(C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),H.copy(C.geometry.boundingSphere).applyMatrix4(C.matrixWorld),H.radius+=1,_.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),A.setFromProjectionMatrix(_),A.intersectsSphere(H))}}Be.get("tier")==="phone"&&an.wholeLadder()})()},e=>{Si(Fl),console.error("island_world.glb failed to parse",e),In("The island could not load.")});var Zp=!0,so=Mh({renderer:Me,samples:je&&+Be.get("msaa")||(ge&&!Jl?4:2),halfKuwahara:!1});Ap=!0;Uf(so.target);je&&(window.POST=so);var Qp=vh({renderer:Me,scene:Se,extraTextures:Vr,build:Io,overlay:Be.has("stats"),tier:()=>({memory:ge,touch:document.body.classList.contains("touch"),applied:nn.applied,ladderOn:nn.on}),load:()=>De,targets:()=>{let e=Me.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...so.targets()),Go){let n=Go.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Gr.light&&Gr.light.shadow.map&&t.push({name:"shadow",w:Gr.light.shadow.mapSize.x,h:Gr.light.shadow.mapSize.y,bpp:8}),P0.cache&&t.push({name:"shadow cache",w:P0.cache.width,h:P0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(qt.on=!1);Wp();function Jp(e){Zp=e}var{SUN:Gr,placeSun:u4,setLiveLight:e3,updateShadowMapSize:d4,updateShadowUniforms:m4}=Bh({scene:Se,oilSun:pt,plasterLive:Wt,visibleSunOn:e1,shadow:ot,knobs:nt}),P0=Ch({renderer:Me,light:Gr.light,knobs:nt});je&&(window.SHADOW_CACHE=P0);{let e=Me.shadowMap,t=e.render,n=Yt,o=new Re,r=n.uBranch.value.map(()=>new Re);e.render=function(...c){if(!(ge&&nt.shadowHold&&nt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let a=n.uFlutter.value,l=[it.heave.value,it.roll.value,it.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,f)=>{r[f].copy(d),d.set(0,0)}),n.uFlutter.value=0,it.heave.value=it.roll.value=it.pitch.value=0;try{return t.apply(this,c)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,f)=>d.copy(r[f])),n.uFlutter.value=a,[it.heave.value,it.roll.value,it.pitch.value]=l}}}if(je){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Q,MathUtils:Ko,camera:ye,FLY:ho,setCamMode:Pp,restoreHero:n1,LOOKAT:o1,HOME_DROP:Dp,postMat:so.material,Wind:ja,WIND:qt,placeSun:u4,HORIZON:U0,applyHorizon:ni,COLLIDE:Oo,groundY:gt,windowVariants:Ji,TERRAIN_PROFILE:Va,setPainterly:Jp,setLiveLight:e3,VISIBLE_SUN:oi,BUILD:Io})}var h4=document.getElementById("fps"),R0=0,Pl=performance.now(),Ir=performance.now(),Or=0,js=0,Oa=Vo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ir=performance.now()},{passive:!0});var gp=0,A0=performance.now(),Wl=new Q;function t3(){if(!Te.door||Te.state==="ready"||Te.pending||Be.has("nohouse"))return;ye.getWorldDirection(Wl);let e=!1;for(let t of Te.doors){let n=t.x-ye.position.x,o=t.z-ye.position.z,r=Math.hypot(n,o);r>30||Math.abs(ye.position.y-t.y)>3||(Te.state==="idle"&&r<20&&Te.prefetch(),r<4.5&&n*Wl.x+o*Wl.z>.35*r&&(e=!0))}Te.byDoor=e,e?En().show(Te.state==="failed"?"try again":I1.in,()=>{ho.on||Pp("fly"),qo.releaseMovement(),Te.pending=!0,En().show("0%",null),Te.state==="failed"&&(Te.state="idle"),Te.load()}):En().hide()}var L0=Qf(Me.getContext()),yp={position:new Q,rotation:new xo,projection:new Pe,w:0,h:0,remember(){this.position.copy(ye.position),this.rotation.copy(ye.quaternion),this.projection.copy(ye.projectionMatrix),this.w=Me.domElement.width,this.h=Me.domElement.height},unchanged(){return this.w===Me.domElement.width&&this.h===Me.domElement.height&&this.position.distanceToSquared(ye.position)<1e-8&&1-Math.abs(this.rotation.dot(ye.quaternion))<1e-10&&this.projection.equals(ye.projectionMatrix)}};Me.setAnimationLoop(e=>{if(!De.ready)return;let t=window.SCROLL;if(t?.busy&&!t.open&&(Ir=performance.now(),t.inside)){js=Or=0,A0=Ir,t.frame(e);return}let n=L0.ready(),o=performance.now(),r=Te.pending&&Te.state==="loading";if(r&&(En().show(Math.min(99,Math.round(100*Te.progress))+"%",null),(!n||!an.resizePending)&&yp.unchanged()&&(L0.slow||Te.view?.covered(ye)))){js=Or=0,A0=o;return}(qo.active()||Ua?.busy||Ur.busy||Dt&&Dt.moving)&&(Ir=o);let c=!(Dt&&Dt.busy)&&o-Ir>(Oa?2e4:2e3),a=nt.dragFps!==!1&&o-Ir<400,d=c&&window.HOUSE_WALK?.cat?.inAction()?Oa?1e3/30:1e3/60:Oa?1e3/20:1e3/30,f=r?1e3/12:c?d:Oa&&!a?1e3/30:0;if(je&&(window.__rest={idle:c,minInterval:f,sinceInput:Math.round(o-Ir),touch:Oa}),e>0||(e=o),f||(Or=0),f){if(e<Or-4)return;Or=e-Or>f?e+f:Or+f}let p=performance.now(),i=js?e-js:p-A0;js=e;let m=i/1e3,u=Math.min(m,c?1/15:1/30),h=Math.min(m,.1);if(nn.on&&nn.readyAt&&p-nn.readyAt>3e3&&!c&&!r&&an.tierStep(i,p,Oa?40:20),nn.readyAt&&Qp.frame(i),A0=p,Ur.active){qt.on&&(ja.step(u),rt.step(u)),Ur.held||Gl(h),n&&(R0++,q0(e));return}qt.on&&(gp+=u,ja.step(u),It.step(u),Yt.step(u),rt.step(u)),qt.t.value=gp,rn.update(h),qr.update(h),F0?.update(h),n&&o3(),Dt&&Dt.busy?Dt.tick(h):(ho.on?Gl(h):Np(h),t3(),po.tick(h)),Ua?.tick(h),W0.update(ye.position,p/1e3),p-Pl>=500&&(h4.textContent=`${Math.round(R0*1e3/(p-Pl))} fps \xB7 wind ${ja.U.toFixed(1)} m/s`,R0=0,Pl=p),!ho.on&&!(Dt&&Dt.busy)&&(t1.update(),Fp(null)),Dt&&Dt.near(ye.position),Yg(),n&&(R0++,q0(e),t?.busy&&t.after(u),Te.state==="loading"||Te.state==="idle"&&Te.byDoor?(yp.remember(),L0.submitted()):L0.clear())});var H0=!0,wp=-1,bp=0,Zl=0;function o3(){an.resizeForFrame()&&(ye.aspect=innerWidth/innerHeight,ho.fov0=Cp(ye.aspect),Dt?.busy||(ye.fov=ho.fov0),ni(),po.refit())}function q0(e=performance.now()){if(an.resizePending&&o3(),Ur.active)return Ur.draw(e);window.HOUSE_WALK?.cat?.advance(e),Zl++;let t=.5*Me.domElement.height*Math.abs(ye.projectionMatrix.elements[5]),n=Ka.update(Math.hypot(ye.position.x-Yt.cx,ye.position.z-Yt.cz),t);if(Ka.main(),ge){B0.update(ye);let l=Vn.update(ye),d=performance.now();(nt.shadowHold&&nt.shadowEveryFrame!==!0?l||Math.abs(n-wp)>.05||d-bp>4e3:nt.shadowEveryFrame!==!1||(Zl&1)===1)&&(H0=!0,wp=n,bp=d),Me.shadowMap.autoUpdate=!1,Me.shadowMap.needsUpdate=H0,H0=!1}xr.update(ye)&&(H0=!0),nt.eyeLevel!==!1&&($l||jl)?.eye(ye,t,nt.eyePx),Ks.update(ye),D0.update(ye);for(let l of Ys)l.update(ye);$a&&$a.updateCamera(ye,gr.level,Dt?.busy,Dt&&ut.SEAT),d4(),m4(),am(qt.t.value),O0.value=nt.lodOff?0:1,nt.mirrorKeep!==void 0&&(c1.value=nt.mirrorKeep),rc(ye,1,O0.value>=.5,nt.lodRangeOff),qa?.update(ye,Me);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Te.byDoor)&&nt.doorView!==!1&&Te.view,c=nt.roomView!==!1&&o?.windows,a=Dt?.seated&&!ge&&Me.shadowMap.autoUpdate&&nt.bankShadows!==!1&&Ph(ye,pt.value,Yt);try{if(a)for(let d of Yl)d.castShadow&&(Cl.push(d),d.castShadow=!1);let l=nt.sightLines===!1?null:Vl;r&&r.begin(ye,Go,nr,Ys,l),c&&c.begin(ye,o.doors,Me.shadowMap,ao,Go,nr,Ys,nt.roomInMirror?null:Lo,nt.roomRanges!==!1,l,Te.view,nt.storeys!==!1?o.storeys:null),nt.turfCut!==!1&&qa?.cut(Lp(ye)),Zp?so.render(Se,ye,nt):Me.render(Se,ye)}finally{for(;Cl.length;)Cl.pop().castShadow=!0;Vg(),c&&c.end(),r&&r.end()}}window.RENDER_ONCE=q0;je&&(window.BODIES=Xt);window.STEP=e=>{ho.on?Gl(e):Np(e),t3()};window.HOUSE=Te;Mp();
