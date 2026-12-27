import{B as Of,D as If,F as qf,H as tc,I as Gf,J as Vf,K as Uf,L as $f,M as jf,N as Kf,O as Xf,Q as na,R as Yf,S as oc,T as hi,U as nc,a as di,b as or,c as Z0,d as Tf,e as Q0,f as J0,g as mi,h as Rf,i as _f,j as Af,k as Lf,l as Hf,m as ec,n as Bf,o as Df,p as Cf,q as pi,t as Pf,x as Wf,y as Ff,z as Nf}from"./chunk-BKNZGPKJ.js";import{a as fi,b as $0,c as cf,d as K0,e as lf,f as Zo,g as En,h as ff,i as uf,j as df,k as mf}from"./chunk-ZH337MNE.js";import{a as es,b as tf,c as j0,d as ts,e as of,f as nf,g as rf,h as af,k as sf}from"./chunk-LLNY3Z6K.js";import{a as me,b as tt,c as Ja,d as N1,f as Qn,h as Jn,i as er,j as Jr,k as ea,n as Zf,o as Qf,p as vi,q as Jf,r as xi}from"./chunk-GANPGKM7.js";import{a as O1,c as I1,d as ef,e as wf,f as kn,g as X0,h as bf,i as oa,j as Sf,k as Mf,m as Ef}from"./chunk-7YZ2OR4G.js";import{b as X1,d as Y1,e as xt,f as Z1,g as Q1,h as ui,i as J1,j as Eo,l as pf,m as hf,q as vf,r as xf,s as gf,t as yf,u as tr,v as zn}from"./chunk-DIPEBKBA.js";import{a as U0,b as Zn,c as mt,d as F1,e as Mn,h as Yo,i as ci}from"./chunk-YSJTXRP3.js";import{a as U1,b as $1,c as j1,f as K1,g as ta,h as Y0,i as zf,j as kf}from"./chunk-FIZR6HUT.js";import{a as to,e as Yr}from"./chunk-GY5P4EAL.js";import{a as Zr,b as Qr,c as q1,d as li,e as G1,f as V1}from"./chunk-QQEILJJI.js";import{A as x1,Aa as b1,B as g1,Ba as $e,C as y1,Ca as Qe,Da as He,E as Kn,F as ti,Fa as S1,Fb as B1,Ga as _t,Gb as D1,Ha as ni,Ia as M1,Ja as so,Jb as C1,Ka as Yn,Lb as P1,Ma as E1,Na as ri,Oa as Za,Ob as W1,Pa as Lo,Qa as z1,Qb as Fe,Ra as k1,Sa as Xr,Ta as T1,Ua as Qa,X as Xa,Ya as ai,Z as un,_a as R1,ab as _1,bb as A1,c as i1,ca as oi,d as c1,da as V0,e as l1,fa as Xo,fb as L1,g as Ze,ga as Le,ha as jr,i as f1,k as u1,ka as Rt,kb as si,la as Xn,n as d1,na as xo,nb as ii,oa as Q,ob as H1,p as m1,pa as lt,qa as Mo,r as p1,ra as w1,s as h1,sa as Pe,t as v1,ua as Kr,v as gr,va as Ye,xa as Et,y as jn,ya as Ya,za as be}from"./chunk-D7VOEODD.js";import"./chunk-WOT6VMZA.js";var ra=[7,17];function eu(e,t,o=!0){let n=e.geometry,r=n.attributes._flower_root,i=n.index;if(!r||!i)return null;let a=[],l=[],d=new Map,u=n.attributes.position,h=new Q;for(let k=0;k<i.count;k+=3){let M=i.getX(k),y=Math.floor(r.getX(M)/12)*128+Math.floor(r.getZ(M)/12),g=d.get(y);g||(g={box:new lt,indices:[],ordinal:[],far:[],starts:[]},d.set(y,g));let b=t?.get(M);if(b){for(let w=0;w<b.length;w+=3)l.push(k),g.starts.push(k);g.far.push(...b),a.push(...b)}g.ordinal.push(k);for(let w=k;w<k+3;w++){let s=i.getX(w);g.box.expandByPoint(h.fromBufferAttribute(u,s)),g.indices.push(s)}}if(d.size<2)return null;let c=a.length?Uint32Array.from(l):null;c&&n.setIndex(new be(new i.array.constructor(a),1));let m=e.matrixWorld.getMaxScaleOnAxis(),f=[];for(let[k,M]of d){let y=new Qe;for(let[E,S]of Object.entries(n.attributes))y.setAttribute(E,S);let g=M.indices.length,b=new i.array.constructor(g+M.far.length);b.set(M.indices),b.set(M.far,g),y.setIndex(new be(b,1)),y.setDrawRange(0,g),y.boundingBox=M.box,y.boundingSphere=M.box.getBoundingSphere(new Mo);let w=M.box.clone().applyMatrix4(e.matrixWorld).getSize(h);y.boundingSphere.radius=(w.length()*.5+.52)/m;let s=new He(y,e.material);s.name=e.name+"_field_"+k,s.position.copy(e.position),s.quaternion.copy(e.quaternion),s.scale.copy(e.scale),s.updateMatrix(),s.matrixAutoUpdate=!1,s.customDepthMaterial=e.customDepthMaterial,s.castShadow=e.castShadow,s.receiveShadow=e.receiveShadow,s.renderOrder=e.renderOrder,s.userData=e.userData,e.parent.add(s);let z=M.box.clone().applyMatrix4(e.matrixWorld);f.push({mesh:s,ordinal:Uint32Array.from(M.ordinal),offset:g,region:z,far:M.starts.length?Uint32Array.from(M.starts):null,small:!1})}n.boundingSphere||n.computeBoundingSphere();let p=n.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(k,M){let y=0,g=k.length;for(;y<g;){let b=y+g>>>1;k[b]<M?y=b+1:g=b}return y*3}function v(k){let M=o?n.drawRange.count:1/0,y=k.position.distanceTo(p.center)>p.radius+21;e.visible=y,y&&c&&n.setDrawRange(0,x(c,M));for(let g of f){let{mesh:b,ordinal:w,offset:s,region:z,far:E}=g;if(y){g.small=!!E,b.visible=!1;continue}let S=E?z.distanceToPoint(k.position):0;if(o&&E&&S>ra[0]&&S<ra[1]){let _=E[Math.min(E.length-1,Math.floor(E.length*(S-ra[0])/(ra[1]-ra[0])))],B=x(w,_),D=x(E,_);g.small=!1,b.geometry.setDrawRange(B,s-B+D),b.visible=!0;continue}g.small=E&&S>(o?ra[1]-.01:g.small?15:19);let T=x(g.small?E:w,M);b.geometry.setDrawRange(g.small?s:0,T),b.visible=T!==0}}return{meshes:f.map(k=>k.mesh),update:v}}var os=2*Math.PI,{sin:Qo,cos:aa}=Math,yr=e=>e-Math.floor(e),sa=e=>Math.min(1,Math.max(0,e));function Jh(e){let t=atob(e),o=new Uint8Array(t.length);for(let i=0;i<t.length;i++)o[i]=t.charCodeAt(i);let n=new Float32Array(o.buffer),r=[];for(let i=0;i<n.length;i+=8)r.push({x:n[i],y:n[i+1],z:n[i+2],n:n[i+3],dx:n[i+4],h:n[i+5],dz:n[i+6],yellow:n[i+7]<0?void 0:n[i+7]>0});return r}async function tu(e,t){let o=e.geometry;if(!o.userData.plants)return!1;let n=new Map,r=Jh(o.userData.plants),i=new Q,a=e.matrixWorld.clone().invert(),l=r.length*86,d=new Float32Array(l*3),u=new Float32Array(l*3),h=new Uint16Array(l*2),c=new Uint16Array(l),m=new Uint8Array(l),f=new Uint8Array(l),p=new Uint8Array(l),x=new Uint32Array(r.length*3*80),v=0,k=0,M=0;function y(b,w,s){x[k++]=b,x[k++]=w,x[k++]=s}for(let b of r){let O=function(xe,Ve,Oe,yt,st,ht,Tt,Ht){let ot=v++;return i.set(xe,Ve,Oe).applyMatrix4(a),d[ot*3]=i.x,d[ot*3+1]=i.y,d[ot*3+2]=i.z,u[ot*3]=w,u[ot*3+1]=s,u[ot*3+2]=z,h[2*ot]=Math.round(65535*sa(ht)),h[2*ot+1]=Math.round(65535*sa(Tt)),c[ot]=Math.round(65535*sa(yt)),m[ot]=st,p[ot]=re,f[ot]=Math.round(255*sa(Ht/1.5)),ot},F=function(xe,Ve,Oe,yt,st){let ht=O(xe,Ve,Oe,yt,0,0,st,.74);O(xe,Ve,Oe,yt,0,1,st,1.08),U>=0&&(y(U,U+1,ht),y(ht,U+1,ht+1)),(st===0||st===.61||st===.95||st===1)&&$.push(ht),U=ht},ie=function(xe,Ve,Oe,yt,st,ht,Tt,Ht){let ot=aa(xe),qt=Qo(xe),ao=Ve*ot-Oe*qt,Wt=Ve*qt+Oe*ot,wt=ao*oe+yt*se;return O(ee+X*(B*wt-D*Wt),W+X*(yt*oe-ao*se),J+X*(D*wt+B*Wt),1,st,ht,Tt,Ht)};M&&!(M%32)&&await t(),M++;let{x:w,y:s,z}=b,E=yr(Qo(21.92*w+43.17*z)*31415.926),S=yr(E*23.47),T=yr(E*137.16),_=yr(E*317.13)*os,B=aa(_),D=Qo(_),H=Qo(1.13*w+.62*z)*Qo(.84*z-.45*w),A=E<.1+.15*Math.max(0,H)?3:E>.96+.1*Math.min(0,H)?4:b.yellow??S>.5?2:1,R=A===4,L=A===2,C=A===3,P=b.n&&b.h/b.n>.13&&b.h/b.n<.65,Z=.62*(P?b.h/b.n:.32+.1*S)*(.96+.28*(T-.42)+.068*H+(R?.19:L?-.04:C?-.08:0)),X=(.046+.018*S)*sa(Z*3.8+.14)*(R?.66:C?.77:L?.87:1),re=Math.round(255*sa(Z*2.45)),te=P?Math.min(.76,.57*Z/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,q=P?b.dx*te/b.n:.07*B,ne=P?b.dz*te/b.n:.07*D,Y=(R?.07:.022)+.012*S,ee=w+q+B*Y,W=s+Z,J=z+ne+D*Y,K=v,N=[],$=[];n.set(K,N);let U=-1;for(let xe of[0,.32,.61,.82]){let Ve=xe*xe,Oe=xe*(1.16-.16*xe),yt=R?.028*Ve:Y*Ve,st=w+q*Oe+B*yt,ht=s+xe*Z,Tt=z+ne*Oe+D*yt;if(F(st,ht,Tt,Ve,xe),xe===0||xe>.7)continue;let Ht=_+(xe<.5?2.56:-.42)+T*.8,ot=aa(Ht),qt=Qo(Ht),ao=(xe<.5?.096:.072)*(.71+.49*S),Wt=(Ue,qe,G,I)=>O(st+(ot*Ue-qt*qe)*ao,ht+G*ao,Tt+(qt*Ue+ot*qe)*ao,Ve,6,.5+qe*1.98,Ue,I),wt=Wt(0,0,0,.67),Bt=Wt(.51,-.24,.37,.87),vo=Wt(.52,0,.31,1.18),Uo=Wt(.55,.22,.4,.74),fe=Wt(1,0,.73+T*.19,1.21);N.push(wt,Bt,fe,wt,fe,Uo),y(wt,Bt,vo),y(wt,vo,Uo),y(Bt,fe,vo),y(vo,fe,Uo)}R&&(F(ee-.073*B,W+.002,J-.073*D,.86,.91),F(ee-.046*B,W+.026,J-.046*D,.96,.95),F(ee-.022*B,W+.014,J-.022*D,.995,.98)),F(ee,W,J,1,1);for(let xe=1;xe<$.length;xe++){let Ve=$[xe-1],Oe=$[xe];N.push(Ve,Ve+1,Oe,Oe,Ve+1,Oe+1)}let j=R?1.85+.28*S:.108+.5*yr(E*52.1),oe=aa(j),se=Qo(j),he=ie(0,0,0,-.145,7,.5,0,.68),de=v;for(let xe=0;xe<5;xe++)ie(xe*os/5,.306,0,.066,7,xe/4,1,.89+.19*Qo(xe*3+_));for(let xe=0;xe<5;xe++)y(he,de+xe,de+(xe+1)%5);let we=R||L||C?5:8,ke=R?1.25:L?.71:C?.28:.31+.12*T,Te=ie(0,0,0,0,A,.5,0,.73),_e=[];for(let xe=0;xe<we;xe++){let Ve=E*os+os*xe/we,Oe=.91+.167*yr(E*27+9.13*xe),yt=(C?.335:R?.548:L?.5:.271)*Oe,st=ke*(.77+.47*yr(xe*4.31+17*E)),ht=.99+.161*aa(Ve+_-.45)+.103*Qo(xe*71.3+E),Tt=(Bt,vo,Uo,fe)=>ie(Ve,Bt*Oe,vo*yt,Uo,A,.5+.5*vo,Bt,fe*ht),Ht=Tt(.43,-.89,.39*st,.85),ot=Tt(.45,.91,.42*st,.98),qt=Tt(.748,-1,.8*st+.09,1.12),ao=Tt(.787,.98,.82*st+.073,.96),Wt=Tt(.96,-.491,st+.032,1.18),wt=Tt(1,.4,.906*st,1.02);if(_e.push(qt,wt),L||R){let Bt=Tt(.591,0,.34*st,.81);y(Te,Ht,Bt),y(Te,Bt,ot),y(Ht,qt,Bt),y(qt,Wt,Bt),y(Bt,Wt,wt),y(Bt,wt,ao),y(Bt,ao,ot)}else y(Te,Ht,ot),y(Ht,qt,Wt),y(Ht,Wt,ot),y(ot,Wt,wt),y(ot,wt,ao)}for(let xe=0;xe<_e.length;xe++)N.push(Te,_e[xe],_e[(xe+1)%_e.length]);let ze=ie(0,0,0,0,5,.5,.5,.48),Ge=ie(0,0,0,R?.53:L?.302:.244,5,.5,.5,1.19),Ae=v,Lt=R?5:L?6:8,pt=R?.107:L?.163:.193+.022*S,Vo=R?.344:L?.192:.122;for(let xe=0;xe<Lt;xe++){let Ve=os*xe/Lt;ie(Ve,pt,0,Vo+.025*(xe%2),5,.5+.5*aa(Ve),.5+.5*Qo(Ve),.89+.137*Qo(Ve))}for(let xe=0;xe<Lt;xe++){let Ve=Ae+xe,Oe=Ae+(xe+1)%Lt;y(Ge,Ve,Oe),y(ze,Oe,Ve)}}if(v>l||k>x.length)throw Error("Flower field exceeded its bounds");let g=(b,w,s,z=!1)=>o.setAttribute(b,new be(w.subarray(0,v*s),s,z));return g("position",d,3),g("_flower_root",u,3),g("uv",h,2,!0),g("_flower_flex",c,1,!0),g("flowerForm",m,1),g("flowerWind",p,1,!0),g("flowerTone",f,1,!0),o.deleteAttribute("normal"),o.setIndex(new be(v<=65535?Uint16Array.from(x.subarray(0,k)):x.subarray(0,k),1)),o.computeBoundingBox(),o.computeBoundingSphere(),n}var ou=`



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
`;var e3=.35,t3=.7,ns={top:7.75,fall:.812,ridge:-3.52};function o3(e=0){let t=e3+e,[o,n]=mt.x,[r,i]=mt.z,a=Math.SQRT1_2,l=Math.hypot(1,ns.fall),d=[[1,0,0,n-t],[-1,0,0,-o-t],[0,0,1,i-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let h of[1,-1]){let c=u>0?n-t:o+t,m=h>0?i-t:r+t;d.push([u*a,0,h*a,a*(u*c+h*m-t3)])}for(let u of[1,-1])d.push([0,1/l,u*ns.fall/l,(ns.top-1.3*e+u*ns.fall*ns.ridge)/l]);return d}var n3=.55;function rs(e,t=0){let o=t?null:rs(e,n3),n=new jr().setFromMatrix4(e),r=new Q().setFromMatrixPosition(e),i=new Q,a=o3(t).map(([M,y,g,b])=>(i.set(M,y,g).applyMatrix3(n),[i.x,i.y,i.z,b+i.dot(r)])),l=a.length,d=new Float64Array(l),u=Float64Array.from(a.flat()),h=e.clone().invert(),c=0,m=0,f=0;function p(M){if(i.copy(M).applyMatrix4(h),i.x>mt.x[0]-.1&&i.x<mt.x[1]+.1&&i.z>mt.z[0]-.1&&i.z<mt.z[1]+.1)return!1;o?.from(M),c=M.x,m=M.y,f=M.z;for(let y=0;y<l;y++)d[y]=a[y][0]*c+a[y][1]*m+a[y][2]*f-a[y][3];return!0}function x(M,y,g){let b=0,w=1;for(let s=0,z=0;s<l;s++,z+=4){let E=d[s],S=u[z]*M+u[z+1]*y+u[z+2]*g-u[z+3];if(E>0){if(S>=0)return!1;let T=E/(E-S);T>b&&(b=T)}else if(S>0){let T=E/(E-S);T<w&&(w=T)}if(b>=w)return!1}return!0}function v({min:M,max:y}){if(!x((M.x+y.x)/2,(M.y+y.y)/2,(M.z+y.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?y.x:M.x,g&2?y.y:M.y,g&4?y.z:M.z))return!1;return!0}function k({min:M,max:y}){for(let g=0,b=0;g<l;g++,b+=4)if(d[g]>0&&u[b]*(u[b]>0?M.x:y.x)+u[b+1]*(u[b+1]>0?M.y:y.y)+u[b+2]*(u[b+2]>0?M.z:y.z)-u[b+3]>=0)return!0;return!1}return{from:p,hides:v,apart:k,through:x,solid:!0,self:o}}var{cos:gi,sin:ia,abs:nu,PI:r3}=Math,Tn=-1.921;function ru(e,t,o){function l(h,c,m,f,p,x,v=.004){let k=me(...h),M=me(...c).sub(k),y=M.length();M.normalize();let g=(nu(M.y)>.92?me(0,0,1):me(0,1,0)).cross(M).normalize(),b=M.clone().cross(g),w=m/2,s=f/2,z=v,E=[[-w,-s+z],[-w+z,-s],[w-z,-s],[w,-s+z],[w,s-z],[w-z,s],[-w+z,s],[-w,s-z]],S=ia(8*x)*.246,T=gi(7*x)*.726,_=(D,H)=>{let[A,R]=E[H%8],L=k.clone().addScaledVector(M,y*D).addScaledVector(g,A).addScaledVector(b,R),C=L.z<.798?.63:1,P=.53+.29*(1+R/s)+.18*nu(A)/w+.06*gi(x);return t(L,p,C*P,y*(D-.5)+S,T+.73*R+.64*A,-42,x)},B=e.mark().vertex;for(let D=0;D<8;D++)_(0,D),_(1,D);for(let D=0;D<8;D++){let H=B+D*2,A=B+(D+1)%8*2;e.face(H,A,H+1,A+1,!1),D>0&&D<7&&(e.face(B,A,H,void 0,!1),e.face(B+1,H+1,A+1,void 0,!1))}for(let D=0;D<16;D+=4){let H=B+D,A=B+(D+4)%16;e.farFace(H,A,H+1,A+1)}e.farFace(B,B+12,B+4,B+8),e.farFace(B+1,B+5,B+13,B+9)}function d(h,c,m,f){e.grid(3,8,(p,x)=>{let v=tt*p,k=f*(1-.93*x*x*x),M=me(h+k*gi(v),c+k*ia(v),m+f*(1.71*x-1.56*x*x)-.001);t(M,x===1?5650464:x>0?13215074:5390387,.95+.31*ia(v))},!1)}let u=Tn;for(let h of[-1,1]){let c=u+h*.322;l([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),l([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),l([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),d(c,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let c=u+h*.474;l([c,.497,.747],[c,.497,1.023],.036,.177,8476727,h+4),l([c,.59,.74],[c,.59,1.028],.058,.03,9727815,h+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let c of[.461,.536])d(u+h*.466,c,1.057,.006);e.grid(5,21,(h,c)=>{let m=.562+.008*ia(r3*c)+.004*ia(27*h+4*c)+.003*gi(28*c+h),f=me(u+(h-.5)*.932,m,1.026-.247*c);t(f,o(4732704,6309936,c),.64+.18*ia(13*h+6*c),2*h-1,c,-85,0)},[3,2])}var{cos:Ie,sin:Ee,abs:yi,PI:io}=Math,a3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],rc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],s3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function ca(e,t,o,n){return r=>{let i=1-r;return e.clone().multiplyScalar(i*i*i).addScaledVector(t,3*i*i*r).addScaledVector(o,3*i*r*r).addScaledVector(n,r*r*r)}}function au(e,t=[]){let o=[],n=new Ye,r=new Ye,i=[{vertex:0,near:0,far:0}],a=(y,g,b)=>n.set(y).lerp(r.set(g),b),l=me(0,0,0),d=0,u=0;function h(y,g,b=1,w=0,s=0,z=0,E=0){let S=e.point(l.set(y.x+d,y.y-u,y.z),g,b);return o.push(Math.round(127*w),Math.round(127*s),z,Math.round(125*Ee(E*19.3))),S}function c(y,g,b,w,s){let z,E,S;e.grid(w,4,(T,_,B)=>{if(!B){z=y(_);let R=y(_+.001).sub(y(_-.001)).normalize();E=R.clone().cross(me(1,0,.47)).normalize(),S=R.cross(E)}let D=tt*T,H=g+(b-g)*_,A=z.clone().addScaledVector(E,H*Ie(D)).addScaledVector(S,H*Ee(D));h(A,a(4608817,9349972,_),.86+.26*Ie(D+.5),2*T-1,_,0,s)},[1,w>7?4:3])}function m(y,g,b,w,s,z,E=!1){let S=Ie(g),T=Ee(g),_=.59*Ee(z*7),B=Ee(z*3.4)>.26,D=E?B?5276754:9675598:B?7379288:10990417,H=E?4:b>.105?7:5,A=E?2:4;e.grid(H,A,(R,L)=>{let C=2*R-1,P=yi(C),V=Ee(io*(.005+.99*L)),Z=.96+.046*Ee(L*27+z)+.043*Ee(L*35+C),X=E?1+.13*Ee(11*L+z)+.086*Ie(7*L):1,re=w*X*V**(E?.62:.86)*(.54+.97*L)*C*Z,te=L*b,q=.218*b*Ee(z*4)*L*L,ne=_+.53*Ee(z*6+.7)*L+.128*Ee(7*L+z),Y=re*Ie(ne)+q,ee=s*L+b*(.26*Ee(L*io*.97)-.095*L*L)+re*Ee(ne)+w*V*(.163*P+.132*Ee(L*8+z)*C),W=y.clone().add(me(S*te-T*Y,ee,T*te+S*Y));W.z=Math.max(.818,W.z);let J=B?1129520:1327920,O=(.192+.73*L)*(.93+.15*Ee(z)),K=.61+.28*L+.23*Ie(g),N=(E?.98:1.06)*K*(1-.22*C+.14*P+.09*Ee(L*7+z))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));h(W,a(J,D,O),N,C,L,42,z)},[A,Math.ceil(H/2)])}function f(y,g,b){let[w,s,z,E,S,T,_,B,D,H]=y,A=H>1,R=me(Tn+w,s,z),L=me(E,S,T).normalize(),C=me(0,1,0).cross(L).normalize(),P=L.clone().cross(C),V=W=>C.clone().multiplyScalar(Ie(W)).addScaledVector(P,Ee(W)),Z=(W,J,O)=>R.clone().addScaledVector(L,_*J).addScaledVector(V(W),_*O),X=b*3.81,re=g.clone().lerp(R,.43).add(me(.03*Ee(b),.024,-.019*Ie(b*4))),te=ca(g,re,Z(0,-1.06,0),R);c(te,.0039,.0027,8,b);let q=Math.atan2(z-g.z,Tn+w-g.x);for(let W=0;W<(A?1:3);W++){let J=.229+W*.176+.026*Ee(b),O=.096+.021*Ie(b*7+W)-.017*W,K=q+(W%2?1:-1)*(1.14+.45*Ie(b+W));m(te(J),K,O,O*(.298-.022*W),.034-.005*W+.022*Ie(b*6+W),b+2.16*W)}for(let W=0;W<5;W++){let J=X+W*tt/5,O=V(J-io/2);e.grid(4,2,(K,N)=>{let $=2*K-1,U=-.195+.255*N+(A?.56*N*N:-.082*N*N),F=.036+(A?.388:.516)*Ee(N*1.78),j=Z(J,U,F).addScaledVector(O,_*.15*$*(.04+Ee(N*io)));h(j,a(3167288,9083457,N),K===.5?1.14:.81,$,N,0,J)},!1)}let[ne,Y,ee]=a3[B];for(let W=0;W<D;W++){let J=X+2.49*W,O=X+W*tt/D+.078*Ie(J*6),K=V(O-io/2),N=V(O),$=.973+.064*Ie(J*3),U=(A?.317:Ee(io/D)*.99)*(.94+.14*Ee(J*7)),F=H+.11*Ee(J*4)+.103*(W%2),j=.129*Ie(J*5);e.grid(A?4:8,A?4:8,(oe,se)=>{let ie=2*oe-1,he=yi(ie),de=ie*ie,we=U*(.049+Ee(io*(.009+.958*se))**.59)*(.61+.798*se),ke=se*se*se,Te=.045*(1-he)**3,_e=.021*Ie(ie*6+J)+.011*Ee(ie*14+J*4)-Te,ze=.038+$*se+ke*(_e-.044*de),Ge=.012+se*(.14+F*se)+ke*(j+.063*Ee(ie*6+J)-.19)+de*we*(.33+.14*Ie(J))+.119*we*ie*(Ee(J*8)+.61)+.011*se*Ee(9*ie+J*3);A&&(ze=.032+.38*Ee(2.55*se),Ge=.012+se*1.04-.079*ke*de);let Ae=R.clone().addScaledVector(N,_*ze).addScaledVector(K,_*we*ie).addScaledVector(L,_*Ge),Lt=se<.5?a(ne,Y,Math.min(1,2.3*se)):a(Y,ee,2*se-1),pt=(.86+.052*se+.081*Ie(O))*(.96+.129*ie+.087*Ie(2*io*ie+J)*se-.172*he**4);h(Ae,Lt,pt,ie,se,85,J)},A?[2,2]:[4,3])}if(A){e.grid(3,8,(W,J)=>{let O=Z(W*tt,.788+.279*J,.245*Ie(io*.5*J));h(O,a(ne,Y,J),.69+.26*J)},[2,3]);return}e.grid(4,12,(W,J)=>{let O=W*tt,K=Z(O,.026+.172*Ee(io*.5*J),.186*Ie(io*.5*J));h(K,a(9782044,B===0?16761134:16230950,J),.76+.42*J+.12*Ee(O),2*W-1,J,127,X)},[3,2]);for(let W=0;W<15;W++){let J=X+W*tt/15+.066*Ee(W*7),O=.029+.008*Ie(J*8),K=Z(J,.145+.044*Ee(J*7),.234+.035*Ie(J*7+X)),N=Z(J,.032,.14),$=V(J-io/2),U=K.clone().addScaledVector(L,_*.034),F=K.clone().addScaledVector(L,-_*.034),j=h(N.clone().addScaledVector($,-_*.013),11883814),oe=h(N.clone().addScaledVector($,_*.013),11883814),se=h(K.clone().addScaledVector($,-_*.013),16766055),ie=h(K.clone().addScaledVector($,_*.013),16766055);e.face(j,oe,se,ie,!1);let he=h(U,16772225,1.34),de=h(F,12938258),we=W%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)h(K.clone().addScaledVector(V(J+ke*io/2),O*_),we,.98+.14*Ee(J+ke));for(let ke=0;ke<4;ke++){let Te=de+1+ke,_e=de+1+(ke+1)%4;e.face(Te,_e,he,void 0,!1),e.face(_e,Te,de,void 0,!1)}}}function p(y,g,b){let[w,s,z]=g,E=Math.atan2(z,w),S=me(y.x+w,s,y.z+z),T=ca(y,y.clone().add(me(.065*w,.104,.017)),S.clone().add(me(-.36*w,.027,-.26*z)),S);c(T,.004,.0021,5,b);for(let _=0;_<6;_++){let B=_*2.4+b,D=_>>1,H=.387+.227*D+.037*(_%2),A=.113+.023*Ie(B)-.009*D,R=.052-.011*D+.038*Ee(4*B),L=E+(_%2?1:-1)*(.765+.481*Ie(B)+.26*D)+.298*Ee(b);m(T(H),L,A,A*(.287+.059*Ie(3*B)),R,B)}m(S,E+.132*Ee(b),.097+.028*Ee(b*8),.03,.016+.027*Ie(b),b)}function x(y){for(let{x:b,z:w,seed:s,shoots:z,heads:E,buds:S}of y){i.push(e.mark());let T=me(Tn+b,.541,w),_=ca(T,me(T.x,.584,w+.011),me(T.x-.025*Ee(s),.617,w),me(T.x+.025*Ie(s),.655,w+.026));c(_,.0061,.0042,5,s);for(let B=0;B<z.length;B++){let D=s+B*.896,H=T.clone().add(me(.043*Ie(D*3),0,.048*Ee(D)));p(H,z[B],D)}for(let B=0;B<S.length;B++)f([...S[B],5,1.18],_(.46+B*.16),s+2.35+B);for(let B=0;B<E.length;B++)f(E[B],_(.52+.148*B),s+.91*B)}for(let b=0;b<8;b++){let w=b*2.48+(y===rc?.9:1.8),s=me(Tn-.397+.112*b,.548,.969+.019*Ee(w)),z=s.clone().add(me(.026*Ie(w),.097+.025*Ee(w*23),.051)),E=ca(s,s.clone().add(me(0,.059,.01)),z.clone().add(me(.021,0,-.03)),z);c(E,.0029,.0023,4,w);for(let S=0;S<5;S++){let T=w+S*2.379;m(E(.641+.089*S),1.57+2.49*Ie(T),.096+.022*Ee(T),.032,.017+.013*Ie(T*3),T,!0)}}i.push(e.mark());let g=y===rc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,w,s,z]of g){let E=me(Tn+b,.548,.951),S=me(E.x+.332*s,.623,1.094),T=ca(E,E.clone().add(me(.014,.151,.061)),S.clone().add(me(-.005,.046,0)),S),_=me(E.x+s,w,1.104+.021*Ie(z)),B=ca(S,S.clone().add(me(.017,.48*(w-.623),.021)),_.clone().add(me(.035*Ee(z),.031,.013)),_);c(T,.003,.0026,6,z),c(B,.0026,.0013,6,z);for(let H=0;H<3;H++){let A=z+2.4*H;m(T(.31+.189*H),1.57+Ee(A),.094+.019*Ee(A),.033,.006+.026*Ie(A),A)}let D=Math.ceil((.66-w)*29);for(let H=0;H<=D;H++){let A=H/D,R=B(A),L=z+3.71*H,C=(.054+.014*Ie(L))*(1-.32*A),P=H===D?.21*Ee(L):(H%2?1:-1)*(.794+.35*Ee(L)),V=-.143+.63*Ie(L*3);e.grid(5,4,(Z,X)=>{let re=2*Z-1,te=re*.413*C*Ee(io*(.005+.99*X))**.66*(1.36-.767*X),q=C*X-.29*yi(te),ne=me(R.x+Ee(P)*q+Ie(P)*te,R.y-Ie(P)*q+Ee(P)*te,R.z+.28*C*Ee(io*X)+.24*yi(te)+V*te+.25*q),ee=H>=D-2?10795347:Ie(L)>.49?7442767:6133577;h(ne,a(1654311,ee,.36+.63*X),.834-.197*re+.127*Ee(L*7),re,X,42,L)},[4,3])}}ru(e,h,a)}x(rc),d=5.838-Tn,u=.043,x(s3);let v=e.finish("Kitchen wildflowers"),k=v.geometry,M=new Int8Array(4*k.attributes.position.count);M.set(o,i[1].vertex*4);for(let y=0;y<t.length;y+=5)M.set([Math.round(127*t[y+1]),Math.round(127*Math.min(1,t[y+2])),t[y+3],Math.round(125*Ee(t[y+4]*19.3))],t[y]*4);return k.setAttribute("floret",new b1(M,4,!0)),i3(v,i,e.mark()),v}function i3(e,t,o){let n=e.geometry,r=n.attributes.position,i=me(0,0,0),a=new Pe,l=new so;for(let b=0;b<t.length;b++){let w=t[b],s=(t[b+1]??o).vertex;w.box=new lt;for(let z=w.vertex;z<s;z++)w.box.expandByPoint(i.fromBufferAttribute(r,z));w.box.expandByScalar(.195),w.wide=w.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let b=e.userData.lod;b.near===n.index&&!n.drawRange.start&&n.drawRange.count===1/0&&(d=n.index,n.setIndex(b.far))},e.onAfterShadow=()=>{d&&n.setIndex(d),d=null};let{near:u,far:h}=e.userData.lod,c=t[1].near-t[1].far,m=new be(new u.array.constructor(h.count+c),1);m.array.set(u.array.subarray(0,t[1].near)),m.array.set(h.array.subarray(t[1].far),t[1].near);for(let b of[...t,o])b.mixed=b.far?b.far+c:0;let f=me(Tn,.705,.924),p=me(5.838,.662,.924),x=me(0,0,0),v=!1,k=!1,M=null,y=me(4.666,1.216,-8.097),g=(b,w)=>i.copy(b).applyMatrix4(e.matrixWorld).distanceToSquared(x)>w*w;e.onBeforeRender=(b,w,s)=>{if(n.drawRange.start||n.drawRange.count!==1/0||s.isArrayCamera||n.index!==u&&n.index!==h)return;let z=n.index===u?"near":"far";x.setFromMatrixPosition(s.matrixWorld),z==="near"&&g(f,6)&&g(p,6)&&(z=g(y,6)?"far":"mixed",n.setIndex(z==="far"?h:m),k=!0),a.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(a);let E=0,S=t.length;M||=rs(new Pe);let T=!e.userData.seenThrough?.()&&M.from(i.copy(x).applyMatrix4(a.copy(e.matrixWorld).invert())),_=D=>!l.intersectsBox(D.box)||T&&M.self.hides(D.wide);for(;E<S&&_(t[E]);)E++;for(;S>E+1&&_(t[S-1]);)S--;if(!E&&S===t.length)return;let B=(t[E]??o)[z];n.setDrawRange(B,(t[S]??o)[z]-B),v=!0},e.onAfterRender=()=>{k&&n.setIndex(u),k=!1,v&&n.setDrawRange(0,1/0),v=!1}}function su(e){e.uniforms.uGardenBrush=Yo(),e.uniforms.uTimber=Qn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=ci+Jn+`varying vec4 vFloret;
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
    }`)}var{sin:Be,cos:zt,abs:c3,PI:wr}=Math,as={x:1.466,y:2.511,z:-8.026,pitch:.36},l3=[.12,.42,.68,.88,.99,1,.86,.4],f3=[.1,.42,.74,.93,.97,.78,.46,.02];function cu(e,t,o,n,r,i,a,l,d,u=!1){let h=u?l3:f3,c=h.length-1;e.grid(c,4,(m,f,p,x)=>{let v=2*m-1,k=Math.abs(v),M=u?0:.05*Be(f*23+d)+.04*Be(f*37+v*2),y=h[x]*(1+M*k),g=f*f*f,b=u?f+g*(.05*k-.075*(1-k)**2+.02*Be(v*7+d)):f-.03*k*f,w=u?(.52*v*v*y+f*f)*.64+g*(.1*Be(v*4+d)-.16*k*k)+.06*Be(d*3)*v:(.3*k*y+f*f)*.64+.1*k*Be(f*15+d+v*2)*y,s=o.clone().addScaledVector(n,b).addScaledVector(r,v*y).addScaledVector(i,w);t(e.point(s,wi(a,l,f),(u?.98+.05*v:1.04-.09*v-.05*k)*(.78+.3*f)),v,f,u?85:42,d)},[4,u?5:4])}var u3=new Ye,d3=new Ye,wi=(e,t,o)=>u3.set(e).lerp(d3.set(t),Math.min(1,o*1.55)),iu=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function m3(e,t,o,n,r,i,a,l,d,u){e.grid(iu.length-1,2,(h,c,m,f)=>{let[p,x]=iu[f],v=2*h-1,k=m===1?Math.max(0,p):p,M=.2*Be(wr*Math.max(0,p))-.17*p*p,y=o.clone().addScaledVector(r,a*k).addScaledVector(n,a*x*v).addScaledVector(i,a*(M-.24*x*Math.abs(v)));t(e.point(y,wi(l,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,p)),(m===1?1.26:.88+.14*v)*(.86+.12*zt(u*5))),v,Math.max(0,p),42,u)},[2,3])}function p3(e,t,o,n,r,i,a,l=5){let d=n.clone().normalize(),u=me(0,1,0).cross(d).normalize(),h=d.clone().cross(u);for(let m=0;m<l;m++){let f=tt*m/l+a,p=r*(l===5?.54:.31),x=u.clone().multiplyScalar(zt(f)).addScaledVector(h,Be(f)).multiplyScalar(r*(1+.13*Be(m*13+a))),v=h.clone().multiplyScalar(zt(f)*p).addScaledVector(u,-Be(f)*p);cu(e,t,o,x,v,d.clone().multiplyScalar(r*(.39+.26*zt(5*m+a))),...i,a+m*2.4,!0)}let c=(m,f,p)=>o.clone().addScaledVector(d,r*f).addScaledVector(u,r*p*zt(m)).addScaledVector(h,r*p*Be(m));e.grid(3,8,(m,f)=>{let p=m*tt;t(e.point(c(p,.02+.17*Be(wr*.5*f),.19*zt(wr*.5*f)),wi(10115614,15905340,f),.78+.36*f+.1*Be(p)),2*m-1,f,127,a)},[2,3]);for(let m=0;m<11;m++){let f=m*tt/11+a,p=.17+.05*Be(m*7),x=.27+.04*zt(m*5+a),v=e.point(c(f,p-.03,x-.045),14257954,.9),k=e.point(c(f-.13,p+.02,x),16764764,1),M=e.point(c(f+.13,p+.02,x),15773754,1),y=e.point(c(f,p+.05,x+.045),16770442,1.1);e.face(v,k,M,y,!1)}}function lu(){let e=Ja({lod:!0}),t=[],o=(a,l,d,u,h)=>t.push(a,l,d,u,h),n=[14268539,16773589],r=[12546915,15314325],i=1.09;e.grid(3,24,(a,l)=>{o(e.point(me(3.71+1.91*a,i+.007*Be(wr*l)+.0035*Be(41*a+4*l)+.003*zt(29*l+23*a),-8.178+.332*l),wi(4140828,5915949,l),.62+.17*Be(31*a+6*l)),2*a-1,l,-85,0)},[3,3]);for(let[a,l,d,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=me(a,1.137,-8.051+.034*Be(u)),m=me(a,i-.004,c.z);for(let f=0;f<18;f++){let p=u+f*2.4,x=.095+.07*(.5+.5*Be(f*4+u)),v=me(x*Be(p)+d*.5,l*(.48+.48*zt(f*3.7))+.055,x*zt(p)-.042),k=c.clone().addScaledVector(v,.31);e.tube(m,k,.0038,.0024,6844732,4,!1);let M=.029+.012*(.5+.5*Be(f*2.3+u));cu(e,o,k,v,me(M*zt(p),.012*Be(f),-M*Be(p)),me(.002,-.105,-.029),f%3?4807993:4875079,f%3?9281112:9218677,p)}for(let f of h){let p=c.clone().add(me(d*.36+.055*zt(f),.141,-.06+.033*Be(f))),x=p.clone().add(me(.073*Be(f)+d,l+.053*zt(4*f),-.084+.063*zt(f)));e.tube(m,p,.004,.003,7963731,5,!1),e.tube(p,x,.003,.002,9543773,5,!1),N1(e,p,f,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;p3(e,o,x,me(.72*Be(f),.61+.44*Be(3*f),-.87),.037+.011*zt(7*f),v?r:n,f,v?5:8)}}for(let[a,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=m=>me(a+d*m+.024*Be(m*6+a*4),1.205+.035*Be(wr*Math.min(1,m*5))-l*m,-8.185-.095*Math.min(1,m*5)-.012*Be(m*7+a*9)),c=h(0);e.tube(me(a-.01,i-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let m=1;m<=u;m++){let f=m/u,p=h(f),x=m*2.4+a*31,v=m%2?1:-1;e.tube(c,p,.0034-.0016*f,.0032-.0018*f,7039551,4,!1);let k=(.066-.026*f)*(1+.16*Be(x)),M=v*(.62+.34*Be(x*1.7))*(1-.45*(m===u)),y=me(zt(M),-Be(M),.16*Be(x*2.3)).normalize(),g=me(.25*v*zt(x),.34+.16*Be(x*3),-1).normalize(),b=g.clone().cross(y).normalize();b.y>0&&b.negate();let w=p.clone().addScaledVector(y,v*(.026-.012*f)).add(me(0,.006,-.012-.006*Be(x)));m3(e,o,w,y,b,g,k,f>.8?6586943:m%2?2902581:4088640,f>.8?11846760:m%2?6061385:9415004,x),c=p}}return au(e,t)}var ac={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function fu(){let e=Ja({lod:!0}),t=5260085,o=8743241;function n(a,l,d,u,h,c,m,f=0){let p=[];for(let v of[-1,1])for(let k of[-1,1])for(let M of[-1,1]){let y=k*h*.5,g=M*c*.5;p.push(me(a+v*u*.5,l+y*zt(f)-g*Be(f),d+g*zt(f)+y*Be(f)))}function x(v,k,M,y,g){let b=e.point(p[v],m,g),w=e.point(p[k],m,g);e.face(b,w,e.point(p[M],m,g),e.point(p[y],m,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let a of[4.6655,-1.6345])for(let l of[-1,1]){let d=a+l*.857,u=2.815+.011*Be(6*d);for(let h=0;h<5;h++){let c=h*13+d,m=d+(h-2)*.099,f=u+.009*zt(c*4),p=1.277+.012*Be(c*7);n(m,f+p*.5,-7.854,.097,p,.061,r[(h+(l===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*Be(7*x+c),k=f+(x%2?1.276:0),M=(x%2?-1:1)*(.062+.057*Be(3*x+c)),y=-7.8856,g=e.point(me(v-.008,k,y),11442037),b=e.point(me(v+.006,k,y),11836280);e.face(g,b,e.point(me(v+.003,k+M,y),9011560))}}for(let h of[.19,1.071]){let c=u+h;n(d,c,-7.901,.5,.079,.039,7633766),n(d,c+.038,-7.926,.5,.009,.009,10921346),n(d-l*.117,c,-7.926,.31,.028,.011,t),e.tube(me(d-l*.267,c-.038,-7.92),me(d-l*.267,c+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(d-l*m,c,-7.935,.01,.01,.005,10059869,0,4)}}let i=as.x;for(let a of[-1,1]){let l=i+.643*a;n(l,2.33,-7.837,.063,.394,.081,6902584),n(l,2.449,-8.046,.058,.062,.47,8020550,-as.pitch),n(l,2.321,-8.036,.064,.063,.428,o,.56)}for(let a=0;a<10;a++){let l=i+(a-4.5)*.165,d=.011*zt(a*1.35)-.016*Be(a*wr/9);n(l,as.y+d*.4,as.z,.163,.044,.598+.016*Be(a*3),[8744275,9599835,9008734][a%3],-as.pitch)}n(i,2.373,-8.289,1.683,.079,.054,7757896),n(i,2.417,-8.302,1.695,.019,.058,10127725);for(let a of ac.x){n(a,.706,-7.806,.062,.3,.052,6046258),n(a,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,u=[];for(let h=0;h<=l;h++){let c=h/l*wr/2,m=.232,f=.594+m*Be(c),p=-7.826-.25*(1-zt(c)),x=me(0,.25*Be(c),m*zt(c)).normalize(),v=.019+.007*c3(2*h/l-1);u.push([-1,1].map(k=>[-1,1].map(M=>me(a+M*d,f+k*v*x.y,p+k*v*x.z))))}for(let h=0;h<l;h++){let[c,m]=[u[h],u[h+1]],f=6440757,p=.62+.4*h/l,x=(v,k,M,y,g)=>e.face(e.point(v,f,g),e.point(k,f,g),e.point(M,f,g),e.point(y,f,g));x(c[0][0],c[0][1],m[0][0],m[0][1],1.25-p*.5),x(c[1][1],c[1][0],m[1][1],m[1][0],p),x(c[0][1],c[1][1],m[0][1],m[1][1],.88),x(c[1][0],c[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var bi=1e-4,Rn=48;function uu(e,t,o=[]){let n=new Int16Array(e*4);for(let a=0;a<e;a++)n[a*4+3]=1;let r=new Int8Array(e).fill(-1),i=new Uint32Array(e);return t.forEach(({ids:a},l)=>a.forEach((d,u)=>{r[d]=l,i[d]=u})),t.forEach(({ids:a,at:l},d)=>{let u=a.map(l),h=0,c=0;for(let[w,s]of u)h=Math.max(h,w),c=Math.max(c,s);let m=new Float32Array(Rn).fill(-1),f=new Float32Array(Rn).fill(9),p=new Float32Array(Rn).fill(-9),x=(w,s)=>Math.min(Rn-1,Math.max(0,Math.floor(w/s*Rn))),v=(w,s)=>{let z=x(w,h),E=x(s,c);m[z]=Math.max(m[z],s),f[E]=Math.min(f[E],w),p[E]=Math.max(p[E],w)};for(let[w,s]of u)v(w,s);for(let w=0;w<o.length;w++){let s=o[w],z=o[w%3===2?w-2:w+1];if(s>z||r[s]!==d||r[z]!==d)continue;let[E,S]=u[i[s]],[T,_]=u[i[z]],B=Math.ceil(2*Rn*Math.max(Math.abs(T-E)/h,Math.abs(_-S)/c));for(let D=1;D<B;D++)v(E+(T-E)*D/B,S+(_-S)*D/B)}let k=w=>w.map((s,z)=>{let E=[w[z-1],s,w[z+1]].filter(S=>S!==void 0&&Math.abs(S-s)<.03);return E.reduce((S,T)=>S+T,0)/E.length}),M=k(m),y=k(f),g=k(p),b=(w,s,z)=>{let E=Math.min(Rn-1,Math.max(0,s/z*Rn-.5)),S=Math.floor(E),T=Math.min(Rn-1,S+1);return Math.abs(w[S]-w[T])>.05?w[x(s,z)]:w[S]+(w[T]-w[S])*(E-S)};u.forEach(([w,s],z)=>{let E=Math.max(0,Math.min(b(M,w,h)-s,w-b(y,s,c),b(g,s,c)-w)),S=a[z]*4;n[S]=w/bi,n[S+1]=s/bi,n[S+2]=E/bi,n[S+3]=d+2})}),n}var h3=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${I1}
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
`;function du(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${bi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=`varying highp vec4 vCloth;
`+h3+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-posts",e}var{sin:br,cos:la,PI:vu,min:Sr,max:ua,abs:fa,hypot:mu,asin:v3,floor:x3}=Math,sc=vu*2,ic=(e,t,o)=>{let n=Sr(1,ua(0,(o-e)/(t-e)));return n*n*(3-2*n)},Vt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},g3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Si=e=>{let t=Sr(21.9999,ua(0,(e+2.75)/.25)),o=x3(t),n=t-o,r=u=>g3[Sr(22,ua(0,u))],[i,a,l,d]=[r(o-1),r(o),r(o+1),r(o+2)];return a+.5*n*(l-i+n*(2*i-5*a+4*l-d+n*(3*(a-l)+d-i)))},cc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],_n={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},y3=(e,t,o)=>{let n=e-Vt.mid[0],r=o-Vt.mid[1],i=n*Vt.along[0]+r*Vt.along[1];return[i,n*Vt.across[0]+r*Vt.across[1]-Vt.off,t-Si(i)]},Mi=(e,t,o)=>[Vt.mid[0]+e*Vt.along[0]+(t+Vt.off)*Vt.across[0],o+Si(e),Vt.mid[1]+e*Vt.along[1]+(t+Vt.off)*Vt.across[1]];function xu(e,t){let o=e.attributes.position,n=o.count,r=new Uint8Array(n),i=[];for(let a=0;a<n;a++){let[l,d,u]=y3(o.getX(a),o.getY(a),o.getZ(a));if(fa(l)>2.6||u<-.2||u>.075||fa(d)>.11)continue;let h=cc[0];for(let v of cc)fa(v[0]-l)<fa(h[0]-l)&&(h=v);let c=fa(l-h[0]),m=t(a),f=l>2.262||l<-2.475,p=(!m||f)&&mu(d,u)<(f?.024:.0175),x=!m&&c<.034&&u>.004;if(p||x){r[a]=1;let v=Sr(1,.0028/ua(1e-4,mu(d,u))),k=c<(f?.3:.17)?h[0]+Math.sign(l-h[0])*Sr(c,.016):l;o.setXYZ(a,...Mi(k,d*v,u*v))}else{let v=(1-ic(.013,.062,c))*(1-ic(-.08,-.165,u));if(v>0){let k=ua(-_n.nip,Sr(_n.nip,d*.16));o.setXYZ(a,...Mi(l,d+(k-d)*v,u))}}!m&&c<(fa(l)>2.45?.07:.3)&&i.push(a)}return o.needsUpdate=!0,{strays:i,gone:r,thin:a=>{let l=a.array,d=[];for(let u=0;u<l.length;u+=3)r[l[u]]&&r[l[u+1]]&&r[l[u+2]]||d.push(l[u],l[u+1],l[u+2]);return new be(new l.constructor(d),1)}}}var pu=0,hu=1,w3=2,b3=3;function S3(){let e=Yr(),t=_n.r,o=a=>{let l=a?14:6;cc.forEach(([h,c,m],f)=>{e.id=f;let p=1+.05*br(f*5.1),x=la(c),v=br(c),k=la(m),M=br(m);e.shift=([b,w,s])=>{let z=b*x-s*v,E=b*v+s*x;return Mi(h+z,w*k-E*M,w*M+E*k+Si(h)-Si(h+z))};let y=_n.head*p,g=a?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[_n.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[_n.crotch,t]];e.net(g.length-1,l,(b,w,s,z)=>{let[E,S]=g[z],T=b*sc;e.put([S*la(T),S*br(T),E],b,E,pu)}),a&&e.net(3,l,(b,w,s,z)=>{let E=b*sc,S=t+[2e-4,.001,.001,2e-4][z];e.put([S*la(E),S*br(E),[.0108,.011,.0182,.0184][z]],b,z/3,w3)});for(let b of[-1,1]){let w=a?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],s=(z,E)=>{let S=_n.crotch+(_n.foot*p-_n.crotch)*z,T=t*(1-.1*z)*(z>.9?Math.sqrt(ua(.1,1-((z-.9)/.108)**2)):1),_=.004+.003*ic(.55,1,z),B=v3(Sr(.94,.003/T)),D=B+(vu-2*B)*E;return[T*la(D),b*(_+T*br(D)-.003),S]};e.net(w.length-1,a?10:4,(z,E,S,T)=>e.put(s(w[T],z),.5+b*(.05+.4*z),s(w[T],z)[2],pu)),e.net(w.length-1,1,(z,E,S,T)=>e.put(s(w[T],z),z,s(w[T],z)[2],hu)),a&&e.net(1,10,(z,E)=>{let S=s(1,z),T=s(1,.5);e.put(E?[0,(S[1]+T[1])/2,S[2]-8e-4]:S,z,E,hu)})}}),e.shift=h=>h,e.id=20;let d=a?150:40,u=a?9:4;e.net(d,u,(h,c)=>{let m=Vt.end*(2*c-1),f=h*sc;e.put(Mi(m,Vt.r*la(f),Vt.r*br(f)),h,m,b3)})};o(!0);let n=e.index.length;o(!1);let r=e.mesh("","",null,"","").geometry,i=r.index.array;return{geometry:r,near:new be(i.slice(0,n),1),far:new be(i.slice(n),1)}}var M3=`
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
`;function gu(e){let{geometry:t,near:o,far:n}=S3(),r=new Et({side:Ze,fog:!0});t.setIndex(o),t.computeBoundingSphere(),r.name="line-pegs",e(r);let i=r.onBeforeCompile,a=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{i.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+M3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>a()+"|line-pegs";let l=new He(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:o,far:n,on:"near"},l}var Ei=.5,nr=8;function E3(e,t,o){let[n,r,i]=t,a=Array.from({length:Math.ceil((o-r)/Ei)},()=>[]);for(let c=0;c<e.count;c++){let m=e.getY(c);if(m<=r||m>=o)continue;let f=e.getX(c),p=e.getZ(c);Math.hypot(f-n,p-i)<4&&a[Math.floor((m-r)/Ei)]?.push(f,p)}let l=[],d=n,u=i,h=1;return a.forEach((c,m)=>{for(let f=0;f<4;f++){let p=[];for(let k=0;k<c.length;k+=2)Math.hypot(c[k]-d,c[k+1]-u)<h*1.45+.08&&p.push(c[k],c[k+1]);if(p.length<16)return;let x=k=>{let M=p.filter((y,g)=>g%2===k).sort((y,g)=>y-g);return(M[Math.floor(M.length*.03)]+M[Math.floor(M.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let k=0;k<p.length;k+=2)v.push(Math.hypot(p[k]-d,p[k+1]-u));h=v.sort((k,M)=>k-M)[v.length>>1]}l.push([d,r+(m+.5)*Ei,u,h])}),l}function yu(e,t,o){let n=E3(e,t,o);if(n.length<4)return null;let[r,i]=[n[0],n[n.length-1]];n.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),n.push([i[0],i[1]+Ei,i[2],i[3]*.8]);let a=[],l=[];return n.forEach(([d,u,h,c],m)=>{for(let f=0;f<nr;f++){let p=f/nr*Math.PI*2;if(a.push(d+c*Math.cos(p),u,h+c*Math.sin(p)),!m)continue;let x=(m-1)*nr+f,v=(m-1)*nr+(f+1)%nr;l.push(x,x+nr,v,v,x+nr,v+nr)}}),bu("Trunk shade",a,l)}function wu({garments:e,rest:t}){if(!e.length)return null;let o=[],n=[],r=new Set;for(let{patch:u,binding:h}of e){let{nx:c,ny:m}=u,f=o.length/3,p=new Set;for(let{id:x,keys:v,blend:k}of h)r.add(x),k>.3&&p.add(v[0]);o.push(...u.rest);for(let x=0;x<m-1;x++)for(let v=0;v<c-1;v++){let k=x*c+v;p.has(k)&&n.push(f+k,f+k+c,f+k+1,f+k+1,f+k+c,f+k+c+1)}}let i=t.length/3,a=[[],[]],l=1/0,d=-1/0;for(let u=0;u<i;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<i;u++){let h=t[u*3];!r.has(u)&&(h-l<.16||d-h<.16)&&a[h-l<.16?0:1].push(u)}for(let u of a){if(u.length<8)continue;let h=M=>{let y=u.map(g=>t[g*3+M]).sort((g,b)=>g-b);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[c,m]=h(0),[,,f,p]=h(1),[x,v]=h(2),k=o.length/3;for(let M of[f,p])o.push(c,M,x,m,M,x,m,M,v,c,M,v);for(let M=0;M<4;M++){let y=(M+1)%4;n.push(k+M,k+M+4,k+y,k+y,k+M+4,k+y+4)}n.push(k+4,k+7,k+5,k+5,k+7,k+6)}return bu("Laundry shade",o,n)}function bu(e,t,o){let n=new Qe;n.setAttribute("position",new $e(t,3)),n.setIndex(o);let r=new He(n,new Et({colorWrite:!1,depthWrite:!1,side:Ze}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Su(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Mu=`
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
`;var Eu=`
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
`;var ss={tile:{value:null},on:{value:0}},z3=`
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
`,k3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function zu(e,t){let o=Qr(e,z3,t,"bark-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Qr(e,k3,t,"bark",n.texture);await e.compileAsync(r.scene,r.camera),ss.tile.value=r.paint(!0,t<1024?1:8).texture,n.dispose(),ss.on.value=1}var ku=`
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
`;var is={tile:{value:null},on:{value:0}},T3=`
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
`,R3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function Tu(e,t){let o=Qr(e,T3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),r=Qr(e,R3,t,"trowel",n.texture);await e.compileAsync(r.scene,r.camera),is.tile.value=r.paint().texture,n.dispose(),is.on.value=1}function Ru(e,t,o=0){let n=new Int32Array(t*t),r=n.length,i=0,a=0,l=0;for(;l<r;){for(;a<24;)i|=(e[o++]|0)<<24-a,a+=8;let d=i>>>28,u=l+16<r?l+16:r;for(i<<=4,a-=4;l<u;l++){let h=0,c;for(;a<24;)i|=(e[o++]|0)<<24-a,a+=8;for(;(c=Math.clz32(~i))>=a;)for(h+=a,i=a=0;a<24;)i|=(e[o++]|0)<<24-a,a+=8;for(h+=c,i=i<<c<<1,a-=c+1;a<24;)i|=(e[o++]|0)<<24-a,a+=8;let m=d?h<<d|i>>>32-d:h;i<<=d,a-=d;let f=l%t;n[l]=(m&1?-(m+1>>1):m>>1)+(l<t?f?n[l-1]:0:f?n[l-1]+n[l-t]-n[l-t-1]:n[l-t])}}return n}function _u(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),r=Ru(n,o.island.N),i=Ru(n,o.ground.N,o.island.bytes),a=({N:l,x0:d,z0:u,cw:h,ch:c},m)=>{let f=new Float32Array(r.length);for(let p=0;p<f.length;p++)f[p]=(r[p]+(m?m[p]:0))/o.scale;return{N:l,x0:d,z0:u,cw:h,ch:c,h:f}};return{island:a(o.island),ground:a(o.ground,i),profile:o.profile}}function Au(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!_3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function _3(e,t){return t.every((o,n)=>{let r=t[(n+1)%t.length];return(r[0]-o[0])*(e[1]-o[1])-(r[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Lu=`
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
`;var An=.02,da=9.8,Hu=new Q(.84,.24,.485).normalize(),A3=`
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
  }`,L3=`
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
  }`,Bu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,H3=`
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
  }`,B3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Bu}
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
  }`,D3=`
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
  }`,C3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,P3=`
  uniform float uAge, uOpacity, uDay; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * uDay * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,W3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,F3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Bu}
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
  }`;function Du({scene:e,camera:t,rand:o=Math.random}){let n=(U,F)=>U+(F-U)*o(),r=0,i=[0,1,2].map(()=>{let U={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uSun:{value:Hu},uSea:{value:An},uWet:{value:1}},F=new He(new Qe,new _t({uniforms:U,vertexShader:A3,fragmentShader:L3,side:Ze,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:U,leap:null}}),a=i[0].mesh,l=!1;function d(U){for(let F of i)F.mesh.geometry=U;l=!0}let u=new H1(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let U={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Hu},uC:{value:new Q}},F=new He(u,new _t({uniforms:U,vertexShader:H3,fragmentShader:B3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:U,t0:-1e9,life:1}}),c=new ii(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let U={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Q}},F=new He(c,new _t({uniforms:U,vertexShader:W3,fragmentShader:F3,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,F.renderOrder=-1,e.add(F),{mesh:F,u:U,t0:-1e9,life:1,r:.5}}),f=new Yn(1,1),p={value:1},x=Array.from({length:8},()=>{let U={uAge:{value:0},uOpacity:{value:.2},uDay:p},F=new He(f,new _t({uniforms:U,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:P3,transparent:!0,depthWrite:!1,fog:!1}));return F.visible=!1,F.frustumCulled=!1,e.add(F),{mesh:F,u:U,t0:-1e9,life:1.3,p:new Q,size:.4}}),v=160,k=new Qe,M=new Float32Array(v*12),y=[];for(let U=0;U<v;U++){M.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],U*12);let F=U*4;y.push(F,F+1,F+2,F,F+2,F+3)}k.setAttribute("position",new be(M,3)),k.setIndex(y),k.userData.dynamic=!0;let g=new be(new Float32Array(v*12),3),b=new be(new Float32Array(v*12),3),w=new be(new Float32Array(v*4).fill(-1e9),1),s=new be(new Float32Array(v*4),1);k.setAttribute("aP0",g),k.setAttribute("aV0",b),k.setAttribute("aT0",w),k.setAttribute("aSize",s);let z={uT:{value:0},uPx:{value:.001},uSea:{value:An}},E=new He(k,new _t({uniforms:z,vertexShader:D3,fragmentShader:C3,transparent:!0,depthWrite:!1,side:Ze,fog:!1}));E.frustumCulled=!1,E.visible=!1,e.add(E);let S=0,T=-1;function _(U,F,j,oe=r){let se=S;S=(S+1)%v;for(let ie=se*4;ie<se*4+4;ie++)g.setXYZ(ie,U.x,U.y,U.z),b.setXYZ(ie,F.x,F.y,F.z),w.setX(ie,oe),s.setX(ie,j);g.needsUpdate=b.needsUpdate=w.needsUpdate=s.needsUpdate=!0,T=Math.max(T,oe+1.7)}let B=null,D=0,H=[-1e9,-1e9,-1e9,-1e9];function A(U){B=U}let R=U=>U.reduce((F,j)=>r-j.t0>j.life?j:r-F.t0>r-j.t0?F:j,U[0]),L=new Q,C=new Q;function P(U,F,j,oe,se=0){let ie=j?1+.6*se:.45,he=j?.8:.4,de=R(h);de.t0=r,de.life=he,de.mesh.position.set(U,An-.01,F),de.mesh.visible=!0,de.u.uR0.value=j?.08:.04,de.u.uR1.value=j?.15*ie:.08,de.u.uH.value=j?n(.4,.52)*ie:n(.22,.3),de.u.uSeed.value=o(),de.u.uC.value.set(U,An,F);let we=R(m);we.t0=r,we.life=j?3.2:2,we.r=j?.55*ie:.3,we.mesh.position.set(U,An+.004,F),we.mesh.visible=!0,we.u.uSeed.value=o(),we.u.uC.value.set(U,An,F);let ke=Math.round(j?n(22,34)*Math.min(ie,1.4):n(8,12)),Te=de.u.uR1.value;for(let _e=0;_e<ke;_e++){let ze=n(0,Math.PI*2),Ge=n(55,80)*Math.PI/180,Ae=j?n(1.5,3):n(1.1,2.2);L.set(U+Math.cos(ze)*Te*.8,An+n(.02,.12),F+Math.sin(ze)*Te*.8),C.set(Math.cos(ze)*Math.cos(Ge)*Ae+oe.x*.15,Math.sin(Ge)*Ae,Math.sin(ze)*Math.cos(Ge)*Ae+oe.z*.15),_(L,C,n(.015,.03),r+(j?.06:0)+n(0,.05))}if(j)for(let _e=0;_e<3;_e++){let ze=R(x);ze.t0=r+.05*_e,ze.life=n(1,1.5),ze.size=n(.35,.6)*ie,ze.p.set(U+n(-.15,.15),An+n(.1,.25),F+n(-.15,.15)),ze.u.uOpacity.value=n(.05,.1)}if(B){let _e=D;D=(D+1)%4,B[_e].set(U,F,0,j?1:.6),H[_e]=r}}let V=new xo,Z=new xo,X=new Pe,re=new Q(0,1,0),te=new Q(0,0,1),q=new Q,ne=new Q,Y=new Q;function ee(U,F,j=n(0,Math.PI*2)){let oe=l&&i.find(Lt=>!Lt.leap);if(!oe)return!1;let se=n(.5,.66),ie=n(.4,.75),he=.55*se,de=ie+he,we=Math.sqrt(2*de/da),ke=2*we,Te=da*we,_e=n(1.7,2.6),ze=_e/ke,Ge=(Te-Math.sqrt(Te*Te-2*da*he))/da,Ae=o()<.55?n(.6,1):n(0,.3);return oe.leap={t0:r,L:se,dur:ke,vy:Te,vh:ze,dir:new Q(Math.cos(j),0,Math.sin(j)),x0:U,z0:F,depth:he,tOut:Ge,tIn:ke-Ge,roll:(o()<.5?-1:1)*(.15+.75*Ae),slap:Ae,kick:o()<.5?-1:1,phase:n(0,6.28),crossed:0},oe.mesh.scale.setScalar(se),oe.mesh.visible=!0,!0}let W=[];function J(U){if(!l)return!1;let F=r,j=n(0,Math.PI*2),oe=null;for(let se of U){let ie=se===oe;oe=se,ie||(j=n(0,Math.PI*2)),W.push({at:F,x:se.x+(ie?n(-1.6,1.6):0),z:se.z+(ie?n(-1.6,1.6):0),a:j+n(-.5,.5)}),F+=ie?n(.25,1.1):n(.4,2.2)}return!0}function O(U,F,j){return j.set(U.x0+U.dir.x*U.vh*F,An-U.depth+U.vy*F-.5*da*F*F,U.z0+U.dir.z*U.vh*F)}function K(U,F){let j=U.leap,oe=r-j.t0,se=U.u;if(oe>j.dur+.25){U.leap=null,U.mesh.visible=!1;return}O(j,oe,U.mesh.position);let ie=Math.max(0,oe-.05);ne.set(j.dir.x*j.vh,j.vy-da*ie,j.dir.z*j.vh),X.lookAt(ne,q,re),V.setFromRotationMatrix(X);let he=Math.min(1,Math.max(0,(oe-j.tOut)/Math.max(j.tIn-j.tOut,.01)));V.multiply(Z.setFromAxisAngle(te,j.roll*(he*he*(3-2*he)))),U.mesh.quaternion.copy(V);let de=oe-j.tOut,we=oe<j.tOut?1:Math.exp(-Math.max(0,de)/.12);j.phase+=F*(oe<j.tOut?8:5)*6.2832,se.uPhase.value=j.phase,se.uAmp.value=.1*we+.012,se.uFlex.value=j.kick*.5*(.15*N(.55,.95,he)-.1*Math.exp(-Math.max(0,de)/.1)*(oe>j.tOut?1:0)),de>0&&de<.22&&o()<Math.min(1,F*50)&&(U.mesh.localToWorld(Y.set(0,0,-.42)),_(Y,ne.clone().multiplyScalar(.5).add(C.set(n(-.4,.4),n(-.2,.5),n(-.4,.4))),n(.025,.045))),j.crossed===0&&oe>=j.tOut&&(j.crossed=1,O(j,j.tOut,L),P(L.x,L.z,!1,ne)),j.crossed===1&&oe>=j.tIn&&(j.crossed=2,O(j,j.tIn,L),P(L.x,L.z,!0,ne,j.slap))}function N(U,F,j){let oe=Math.min(1,Math.max(0,(j-U)/(F-U)));return oe*oe*(3-2*oe)}function $(U){r+=U;for(let F=W.length-1;F>=0;F--)if(r>=W[F].at){let j=W.splice(F,1)[0];ee(j.x,j.z,j.a)}for(let F of i)F.leap&&K(F,U);for(let F of h){let j=(r-F.t0)/F.life;F.mesh.visible=j>=0&&j<=1,F.mesh.visible&&(F.u.uAge.value=j)}for(let F of m){let j=(r-F.t0)/F.life;F.mesh.visible=j>=0&&j<=1,F.mesh.visible&&(F.u.uAge.value=j,F.mesh.scale.setScalar(2*F.r*(.45+.55*(1-Math.pow(1-Math.min(1,j*3),2)))))}for(let F of x){let j=(r-F.t0)/F.life;F.mesh.visible=j>=0&&j<=1,F.mesh.visible&&(F.u.uAge.value=j,F.mesh.position.copy(F.p).y+=.12*j*F.life,F.mesh.quaternion.copy(t.quaternion),F.mesh.scale.setScalar(F.size*(.7+.6*j)))}if(E.visible=r<T,z.uT.value=r,E.visible&&(z.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),B)for(let F=0;F<4;F++){let j=r-H[F];j>4.5?B[F].w=0:B[F].z=j}}return{fish:a,fishes:i.map(U=>U.mesh),setBody:d,setRipples:A,setDay(U){p.value=U},start:ee,school:J,update:$,splash:P,parts:{crowns:h,foams:m,mists:x,drops:E},get active(){return W.length>0||i.some(U=>U.leap)},get ready(){return l}}}var{sin:ma,cos:cs,PI:pa,min:Mr,max:Er,hypot:N3,abs:Wu}=Math,lc=2*pa,O3=(e,t,o)=>e+(t-e)*o;var go=6,ha=7,Cu=[.9,1.02,1.08,1.04,.92,.66],I3=.088,Pu={full:[0,3,1,4,0,2,5,go,go,go,go,go,ha,ha],light:[0,3,1,4,2,go,go,go,ha,ha]},q3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],G3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],V3=(e,t)=>{let o=e.length-1,n=Mr(o-1e-6,Er(0,t*o)),r=Math.floor(n),i=n-r,a=l=>e[Er(0,Mr(o,l))];return[0,1].map(l=>{let d=a(r-1)[l],u=a(r)[l],h=a(r+1)[l],c=a(r+2)[l];return .5*(2*u+(h-d)*i+(2*d-5*u+4*h-c)*i*i+(3*u-d-3*h+c)*i*i*i)})};function U3(e,t,o){let n=V3(t?G3:q3,o),r=(l,d)=>Er(0,1-Wu(o-l)/d),i=Er(0,Mr(1,(n[0]-.35)/.3)),a=1;return e===1&&(a+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(a+=i*(t?.022*cs(o*lc*11)+(e===2?0:.1*r(.5,.06)):.016*cs(o*lc*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(a-=t?.05:.03*r(.4,.2)),[n[0]*a,n[1]*a]}function $3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[]},n=(a,l,d,u,h)=>(a.pos.push(...l),a.nor.push(...d),a.part.push(...u),a.ink.push(...h),a.pos.length/3-1);e.forEach((a,l)=>{let d=l*7%10/10,u=(c,m)=>c.forEach(([f,p,x,v,k],M)=>{let y=c[Er(0,M-1)],g=c[Mr(c.length-1,M+1)],b=-(g[1]-y[1])/(Wu(g[0]-y[0])+1e-6);for(let w=0;w<m;w++){let s=w/m*lc,z=N3(1,b),E=n(t,[p*cs(s),v+x*ma(s),f],[cs(s)/z,ma(s)/z,b/z],[l,0,d,a],k);if(M){let S=E-m,T=E-w+(w+1)%m;t.index.push(S,T-m,E,T-m,T,E)}}}),h=(c,m,f)=>c.forEach((p,x)=>{let v=n(t,[p[0]-m,p[1],p[2]],[0,1,0],[l,0,d,a],f);n(t,[p[0]+m,p[1]+m,p[2]],[0,1,0],[l,0,d,a],f),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(a<6){let c=I3*Cu[a],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][a],f=m.map(x=>x*.42),p=Cu[a];u([[-.03,3e-4,3e-4,0,f],[-.0285,.0026,.0024,0,f],[-.024,.0033,.003,0,f],[-.0205,.0024,.0024,0,f],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,f],[.014,.0036,.0034,-4e-4,f],[.026,.0026,.0025,-.0012,f],[.035,4e-4,4e-4,-.002,f]].map(([x,v,k,M,y])=>[x*p,v*p,k*p,M*p,y]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(k=>k*p)),42e-5*p,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(k=>k*p)),.0011*p,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(k=>k.map(M=>M*p)),4e-4*p,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let M=[.34,.72,1],y=v?5e-4:-.0085,g=n(t,[x*.0028*p,.0016,y*p],[0,1,0],[l,x*(1+v),0,a],[0,0,0]),b=M.map(w=>Array.from({length:27},(s,z)=>{let[E,S]=U3(a,v,z/26).map(_=>_*w),T=.055*ma(Mr(1,E)*pa)+(v?0:.01);return n(t,[x*(.0028*p+E*c),.0016+T*c,y*p-S*c],[-x*.16*cs(Mr(1,E)*pa),1,0],[l,x*(1+v),w,a],[E,S,z/26])}));for(let w=0;w<26;w++){t.index.push(g,b[0][w],b[0][w+1]);for(let s of[0,1])t.index.push(b[s][w],b[s+1][w],b[s][w+1],b[s][w+1],b[s+1][w],b[s+1][w+1])}}}else if(a===go){let c=[.016,.014,.013],m=[.62,.37,.03],f=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,f],[.0168,.0052,.005,-.0024,f],[.019,4e-4,4e-4,-.0032,f]],10);for(let p of[-1,1]){h([[p*.0012,.0016,-.0168],[p*.0036,.0052,-.0205],[p*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((x,v)=>h([[p*.0045,-.004,x],[p*.0085,-.0075,x+.001+.002*v],[p*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:c));for(let x of[0,1])r(l,p,x,x?.0125:.0185,x?.0052:.0068,[p*.0052,.0062,x?-.001:-.004],a,.28)}}else{let c=[.1,.3,.06],m=[.02,.2,.52],f=[.012,.022,.03],p=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,p],[-.032,.0048,.0036,0,p],[-.0285,.0062,.0046,0,p],[-.025,.005,.004,0,p],[-.0238,.0022,.0022,0,f],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,f]];for(let v=0;v<=18;v++){let k=v/18;x.push([k*.078,O3(.0032,.0021,k**.6)*(1+.22*Er(0,k-.8)*5),.0024,-.0016*ma(k*pa*.9)-.004*k*k,v%2?m:v%4?[.016,.11,.3]:f])}x.push([.08,3e-4,3e-4,-.004,f]),u(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,f);for(let k of[0,1])r(l,v,k,.064,k?.0185:.015,[v*.003,.0062,k?-.005:-.015],a,k?-.1:.1)}}});function r(a,l,d,u,h,c,m,f){let p=m===go?7:12,x=-1;for(let v=0;v<=p;v++){let k=v/p,M=h*(m===go?ma(pa*(.08+.88*k))**.7:Mr(1,.22+3.2*k)**.7*(1-Er(0,(k-.72)/.28)**2.2)**.5*(d?1-.25*k:.78+.22*k)),y=-f*u*k,g=[.38,-.62].map(b=>n(o,[c[0]+l*k*u,c[1]+.04*u*ma(k*pa),c[2]+y-b*M],[0,1,0],[a,l*(1+d),k,m],[k*u,b*M,b>0?0:1]));x>=0&&o.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let i=a=>{let l=new Qe;for(let[d,u,h]of[["position",3,a.pos],["normal",3,a.nor],["part",4,a.part],["ink",3,a.ink]])l.setAttribute(d,new $e(h,u));return l.setIndex(a.index),l.boundingSphere=new Mo(new Q,1e4),l};return{solid:i(t),clear:i(o)}}var j3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Fu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,K3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,X3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Fu}
${K3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Y3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Fu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Nu({scene:e,phone:t=!1}){let o=t?Pu.light:Pu.full,n=o.length,r=Array.from({length:n},()=>new Rt),i=Array.from({length:n},()=>new Rt),a={value:0},l={value:1},{solid:d,clear:u}=$3(o),h={flyAt:{value:r},flyHow:{value:i},flyClock:a,flyAll:l},c=(v,k,M)=>{let y=new He(v,new _t({uniforms:h,vertexShader:j3(n),fragmentShader:k,side:Ze,fog:!1,...M}));return y.frustumCulled=!1,y.visible=!1,y.matrixAutoUpdate=!1,e.add(y),y},m=c(d,X3,{}),f=c(u,Y3,{transparent:!0,depthWrite:!1});m.name="insects",f.name="insect_wings",f.renderOrder=3;let p=v=>o.flatMap((k,M)=>(v==="butterfly"?k<6:k===v)?[M]:[]);function x(v,k,M,y,g,b,w,s,z=1){r[v].set(k,M,y,g),i[v].set(b,w,s,z)}return{mesh:m,wings:f,roll:o,of:p,pose:x,at:r,how:i,clock:a,all:l,held:!1,away:v=>{i[v].w=0},show(){m.visible=i.some(v=>v.w>0),f.visible=o.some((v,k)=>v>=go&&i[k].w>0)}}}var{sin:zo,cos:rr,PI:uc,min:Z3,max:Q3,abs:dc,hypot:Ou,sqrt:qu}=Math,va=2*uc,J3=(e,t,o)=>e+(t-e)*o,zi=[36,52],dn=.02,mc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],ev=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],tv=(e,t)=>{let o=e-xt.centre[0],n=t-xt.centre[1];return dc(o*xt.axis[0]+n*xt.axis[1])<5.5&&dc(n*xt.axis[0]-o*xt.axis[1])<2.4},Iu=[-.72,-.17];function Gu(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let r of mc){let i=[];for(let a=0;a<9e3&&i.length<r.pads;a++){let l=o()*va,d=r.r*qu(o()),u=r.at[0]+rr(l)*d*1.25,h=r.at[1]+zo(l)*d,c=o()*va,m=o(),f=e(u,h);if(f==null||f<Iu[0]||f>Iu[1]||ev.some(([x,v,k])=>Ou(u-x,h-v)<k)||tv(u,h))continue;let p=.085+.085*m**1.3;i.some(x=>Ou(x[0]-u,x[2]-h)<.98*(x[3]+p))||i.push([u,f,h,p,c,m])}n.push(...i)}return{pads:n}}function Vu(e,{level:t,time:o},n=!1){let r=Gu(e).pads,i=[],a=[],l=[],d=[],u=n?16:22,h=(x,v,k)=>(i.push(...x),a.push(v[0],v[1]),l.push(...k),i.length/3-1);for(let[x,,v,k,M,y]of r){let g=y>.82?.02:.004,b=[0,.5,.86,1],w=i.length/3;b.forEach((s,z)=>{for(let E=0;E<=u;E++){let S=M+.2+(va-.4)*E/u,T=1+.03*zo(S*5+y*30)+.02*zo(S*9),_=k*s*(z?T:0),B=z?1:0;h([x+rr(S)*_*B,dn+.007+g*s**4*(1+.5*zo(S*3+y*9))+.0025*s*s*zo(S*4+y*20),v+zo(S)*_*B],[x,v],[y*.9,(S-M)/va,s])}});for(let s=0;s<b.length-1;s++)for(let z=0;z<u;z++){let E=w+s*(u+1)+z;s&&d.push(E,E+1,E+u+1),d.push(E+1,E+u+2,E+u+1)}}let c=r.filter((x,v)=>v%4===1&&x[5]<.8);c.forEach(([x,,v,k,M,y],g)=>{let b=M+3,w=x+rr(b)*k*1.05,s=v+zo(b)*k*1.05,z=.07+.02*(y*7.3%1),E=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([T,_,B,D,H],A)=>{for(let R=0;R<T;R++){let L=M+(R+A*.37)/T*va,C=z*_,P=J3(1.35,B,E),V=rr(L),Z=zo(L),X=i.length/3;for(let re=0;re<=3;re++)for(let te=-1;te<=1;te++){let q=re/3,ne=D/.024*.3*z*zo(uc*Z3(1,.12+q*.8))**.8*(re===3?.1:1)*te,Y=C*zo(P)*q+C*.22*q*q-C*.16*(1-dc(te))*zo(uc*q);h([w+V*(C*rr(P)*q+.006)-Z*ne,dn+.012+.004*A+Y,s+Z*(C*rr(P)*q+.006)+V*ne],[x,v],[H+y*.9,te,q])}for(let re=0;re<3;re++)for(let te=0;te<2;te++){let q=X+re*3+te;d.push(q,q+1,q+3,q+1,q+4,q+3)}}}),E===1)for(let T=0;T<14;T++){let _=T*2.4,B=.004+.016*qu(T/14),D=rr(_),H=zo(_),A=dn+.03+.014*(1-T/20),R=i.length/3;h([w+D*B*.5-H*.002,dn+.018,s+H*B*.5+D*.002],[x,v],[3,0,0]),h([w+D*B*.5+H*.002,dn+.018,s+H*B*.5-D*.002],[x,v],[3,0,0]),h([w+D*B*1.3,A,s+H*B*1.3],[x,v],[3,0,1]),d.push(R,R+1,R+2)}});let m=new Qe;m.setAttribute("position",new $e(i,3)),m.setAttribute("floats",new $e(a,2)),m.setAttribute("made",new $e(l,3)),m.setIndex(d),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let f=new Et({side:Ze});f.name="water_lilies",f.customProgramCacheKey=()=>"water-lilies",f.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:o}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${dn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(dn-.05).toFixed(3)}, floats.y), smoothstep(${zi[0].toFixed(1)}, ${zi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",ov)};let p=new He(m,f);return p.name="water_lilies",p.userData.pads=r.length,p.userData.flowers=c.length,m.computeBoundingSphere(),p}var fc={toward:[-.866,-.5],run:1.02};function Uu(e,{level:t},o=!1){let n=o?9:14,r=[],i=[],a=[];for(let[h,,c,m,f]of Gu(e).pads){let p=Q3(.03,dn-e(h,c)),x=p*fc.run;for(let[v,k,M,y,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[fc.toward[0]*x,fc.toward[1]*x,.84,1.1+.35*p,p/1.33,.52*Math.exp(-p*.9)]]){let w=r.length/3,s=h+v,z=c+k,E=(S,T,_)=>{r.push(s+rr(T)*m*S,dn+.0035,z+zo(T)*m*S),i.push(g,_)};E(0,0,b);for(let[S,T]of[[M*.82,b],[M*y,0]])for(let _=0;_<n;_++)E(S,f+_/n*va,T);for(let S=0;S<n;S++){let T=w+1+S,_=w+1+(S+1)%n;a.push(w,_,T,T,_,T+n,_,_+n,T+n)}}}let l=new Qe;l.setAttribute("position",new $e(r,3)),l.setAttribute("shade",new $e(i,2)),l.setIndex(a),l.computeBoundingSphere();let d=new _t({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ze,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${dn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(zi[0]*.7).toFixed(1)}, ${zi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new He(l,d);return u.name="lily_shade",u.renderOrder=2,u}var ov=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ls=.02,pc=new Q(14,0,0),xa={c:new Q(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function $u(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ga=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function nv(e,t={},{side:o=Ze,blending:n=f1}={}){return new _t({uniforms:{uColor:{value:new Ye},uColor2:{value:new Ye},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function ju({scene:e,camera:t,groundY:o,still:n=!1,lightTier:r=!1,wind:i=null,seed:a=Math.random()*1e9|0}){let l=$u(a),d=(G,I)=>G+(I-G)*l(),u=0,h=new Q,c=new Q;function m(G,I,ae=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let ce=Math.atan2(h.x,h.z)+(l()-.5)*ae,le=d(G,I);return new Q(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let f=Nu({scene:e,phone:r}),p=f.of("butterfly").map(G=>({id:G,ph:l()*10,pos:new Q,vel:new Q,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},k=()=>!1;function M(G,I,ae){for(let ce=0;ce<30;ce++){let le=G?new Q(G.x+d(-ae,ae),0,G.z+d(-ae,ae)):new Q(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(G&&Math.hypot(le.x-G.x,le.z-G.z)<I)&&o(le.x,le.z)>.25&&!k(le.x,le.z))return le}return null}let y=!1,g=!1,b=d(15,35);function w(G){let I=p[0],ae=G?new Q(G.x,0,G.z):M(m(5,8,.3),0,1.5);return ae?(I.pos.set(ae.x,o(ae.x,ae.z)+I.h,ae.z),I.goal=M(ae,1,3),g=!0,!0):!1}let s=(G,I)=>(G[0]-I[0])**2+(G[1]-I[1])**2+(G[2]-I[2])**2;function z(G,I){let ae=x.filter(ce=>ce[3]>1&&!p.some(le=>le!==G&&le.perch&&s(le.perch,ce)<.06));return ae.length?(G.perch=I||ae[Math.floor(l()*ae.length)],G.sat=0,G.stay=d(9,26),!0):!1}function E(G,I,ae,ce){let le=G.perch,pe=c.set(le[0]-G.pos.x,0,le[2]-G.pos.z),ve=pe.length(),Ke=le[1]+.012;if(G.sat){G.sat+=I,G.pos.lerp(c.set(le[0],Ke,le[2]),Math.min(1,I*5));let Ne=.16+1.3*ga(-.1,.75,Math.sin(ae*.55)+.35*Math.sin(ae*1.9));G.open+=(Ne-G.open)*Math.min(1,I*3.2),(G.sat>G.stay||t.position.distanceToSquared(G.pos)<.12)&&(G.perch=null,G.rest=0,G.goal=M(G.pos,2,6)||M()||G.goal,G.vel.set(0,0,.6))}else{let Ne=Math.min(1.1,.25+ve*.9),bt=Math.atan2(pe.z,pe.x)+Math.min(1,ve)*(.8*Math.sin(ae*.9)+.5*Math.sin(ae*2.3));G.vel.lerp(c.set(Math.cos(bt)*Ne,0,Math.sin(bt)*Ne),Math.min(1,I*4)),ve<.25?(G.pos.x+=(le[0]-G.pos.x)*Math.min(1,I*3.5),G.pos.z+=(le[2]-G.pos.z)*Math.min(1,I*3.5)):G.pos.addScaledVector(G.vel,I);let dt=Ke+Math.min(.7,ve*.6)+.06*Math.sin(ae*3.1)*Math.min(1,ve);G.pos.y+=(dt-G.pos.y)*Math.min(1,I*3),G.vel.lengthSq()>1e-4&&ve>.12&&(G.yaw=Math.atan2(-G.vel.x,-G.vel.z)),G.open=.22+1.02*(.5+.5*Math.sin(ae*24)),ve<.02&&Math.abs(Ke-G.pos.y)<.02&&(G.sat=.001)}f.pose(G.id,G.pos.x,G.pos.y,G.pos.z,G.yaw,.03*Math.sin(ae*1.3),G.sat?.22:.1,G.open,ce)}let S=f.of(go).map(G=>({id:G,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function T(G){let I=G.to||x[Math.floor(l()*x.length)],ae=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(l()*x.length)],pe=s(le,I);pe>.004&&!S.some(ve=>ve.to===le)&&(!ae||pe<s(ae,I)&&l()<.85)&&(ae=le)}G.from=I,G.to=ae||I,G.t0=u,G.fly=.7+Math.sqrt(s(G.from,G.to))/.85,G.hold=d(1.2,5)}function _(){if(!x.length||n&&!B){S.forEach(G=>f.away(G.id));return}for(let G of S){(!G.to||u-G.t0>G.fly+G.hold)&&T(G);let I=Math.min(1,(u-G.t0)/G.fly),ae=ga(0,1,I),ce=Math.sin(I*Math.PI),le=u*1.7+G.ph,pe=[0,1,2].map(Ne=>G.to[Ne]-G.from[Ne]),ve=I>=1,Ke=ve?.9*Math.sin(le*.8):0;if(I<.85&&pe[0]*pe[0]+pe[2]*pe[2]>1e-4){let Ne=Math.atan2(-pe[0],-pe[2]);G.yaw+=Math.atan2(Math.sin(Ne-G.yaw),Math.cos(Ne-G.yaw))*.12}f.pose(G.id,G.from[0]+pe[0]*ae+.05*ce*Math.sin(le*3.1),G.from[1]+pe[1]*ae+.012+ce*(.07+.05*Math.sin(le*2.3)),G.from[2]+pe[2]*ae+.05*ce*Math.cos(le*2.7),G.yaw+Ke,.1*ce*Math.sin(le*3.1),ve?.35+.08*Math.sin(le*4):-.12,ve?0:1)}}let B=!1;function D(G){if(y||(y=!0,p.forEach(I=>{let ae=M();ae&&(I.pos.set(ae.x,o(ae.x,ae.z)+.85,ae.z),I.goal=M(ae,2,8))})),n&&!g){p.forEach(I=>f.away(I.id));return}if(!n&&u>=b){let I=p[Math.floor(l()*p.length)],ae=M(m(4,9,.5),0,1.5);ae&&(I.goal=ae),b=u+d(30,70)}p.forEach((I,ae)=>{if(!I.goal)return;let ce=u+I.ph,le=!n||I===p[0]||I.stay>1e5?1:0;if(I.perch){E(I,G,ce,le);return}let pe=c.set(I.goal.x-I.pos.x,0,I.goal.z-I.pos.z),ve=pe.length();if(ve<.6&&(I.rest+=G,I.rest>d(.5,3))){if(x.length&&l()<.3&&z(I))return;I.goal=l()<.75?M(I.pos,2,7)||I.goal:M()||I.goal,I.rest=0}let Ke=Math.atan2(pe.z,pe.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+ae),Ne=(ve<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(I.vel.lerp(new Q(Math.cos(Ke)*Ne,0,Math.sin(Ke)*Ne),Math.min(1,G*3)),k(I.pos.x,I.pos.z)){let Gt=M();Gt&&(I.pos.set(Gt.x,o(Gt.x,Gt.z)+I.h,Gt.z),I.goal=M(Gt,2,8)||Gt)}else k(I.pos.x+I.vel.x*G,I.pos.z+I.vel.z*G)?(I.vel.multiplyScalar(-.6),I.goal=M(I.pos,2,7)||M()||I.goal):I.pos.addScaledVector(I.vel,G);k(I.goal.x,I.goal.z)&&(I.goal=M(I.pos,2,7)||M()||I.goal);let bt=Math.sin(ce*24)*(Math.sin(ce*.7+ae)>-.55?1:.12),dt=o(I.pos.x,I.pos.z);!(dt>.1)&&I.goal&&(I.goal=M(I.pos,0,4)||M()),I.pos.y+=(Math.max(dt,.02)+I.h+.3*Math.sin(ce*.8+ae)+.08*bt-I.pos.y)*Math.min(1,G*4),I.vel.lengthSq()>1e-6&&(I.yaw=Math.atan2(-I.vel.x,-I.vel.z)),I.open=.22+1.02*(.5+.5*bt),f.pose(I.id,I.pos.x,I.pos.y,I.pos.z,I.yaw,.15*Math.sin(ce*1.7),.12,I.open,le)})}let H=f.of(ha).map(G=>({id:G,pos:new Q,yaw:0,from:new Q,to:new Q,t0:0,hold:0})),A=null,R=d(8,18);function L(){t.getWorldDirection(h);let G=mc.filter(({at:[I,ae]})=>{let ce=I-t.position.x,le=ae-t.position.z,pe=Math.hypot(ce,le);return pe>2&&pe<24&&(ce*h.x+le*h.z)/pe>.3});if(G.length){let{at:[I,ae]}=G[Math.floor(l()*G.length)];return new Q(I,ls,ae)}for(let I=0;I<24;I++){let ae=m(3,16,1.1),ce=o(ae.x,ae.z);if(ce>-.25&&ce<.18)return ae.y=Math.max(ce,ls),ae}return null}function C(G){let I=G||L();if(!I)return!1;let ae=l()<.6?1:2;return A={t0:u,dur:d(26,48),c:I,n:ae},H.forEach((ce,le)=>{ce.from.set(I.x+d(-1,1),I.y+d(.9,1.4),I.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=u,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=ae&&f.away(ce.id)}),!0}function P(){if(!A){!n&&u>=R&&!C()&&(R=u+10);return}let G=u-A.t0;if(G>A.dur){A=null,H.forEach(I=>f.away(I.id)),R=u+d(14,40);return}H.forEach((I,ae)=>{if(ae>=A.n)return;let ce=(u-I.t0)/.45;if(ce>=1&&u-I.t0>.45+I.hold){I.from.copy(I.pos);let Ke=A.c;I.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),I.to.y=Math.max(o(I.to.x,I.to.z),ls)+d(.85,1.5),G>A.dur-2&&(I.to.y+=6),I.t0=u,I.hold=d(.5,2.2)}let le=ga(0,1,Math.min(1,ce));I.pos.lerpVectors(I.from,I.to,le),I.pos.y+=.02*Math.sin(u*7+ae);let pe=I.to.clone().sub(I.from);if(pe.lengthSq()>1e-6){let Ke=Math.atan2(-pe.x,-pe.z);I.yaw+=Math.atan2(Math.sin(Ke-I.yaw),Math.cos(Ke-I.yaw))*.2}let ve=ce>0&&ce<1?Math.sin(ce*Math.PI):0;f.pose(I.id,I.pos.x,I.pos.y,I.pos.z,I.yaw,.12*Math.sin(u*2.1+ae)*(1-ve),-.3*ve,1,Math.max(0,Math.min(1,G/.8,(A.dur-G)/.8)))})}let V=Du({scene:e,camera:t,rand:l}),Z=d(4,7),X=new so,re=new Pe,te=new Q(10,ls+.4,0),q=(G,I)=>{let ae=o(G,I);return ae===0||ae<-.2},ne=[0,1,2,3,4,5,6,7].map(G=>[7*Math.cos(G*Math.PI/4),7*Math.sin(G*Math.PI/4)]),Y=[10.75,15.08],ee=G=>q(G.x,G.z)&&Math.hypot(G.x-Y[0],G.z-Y[1])>20&&ne.every(([I,ae])=>o(G.x+I,G.z+ae)<.05),W=G=>[0,1,2,3,4,5,6,7].some(I=>{let ae=I*Math.PI/4;return[11,16,21].some(ce=>o(G.x+Math.cos(ae)*ce,G.z+Math.sin(ae)*ce)>.05)});function J(){for(let G=0;G<80;G++){let I=new Q(d(-40,62),ls+.4,d(-38,48)),ae=I.distanceTo(t.position);if(X.containsPoint(I)&&ae>8&&ae<te.distanceTo(t.position)+4&&ee(I)&&W(I))return I}for(let G=0;G<24;G++){let I=m(12,40,.8);if(ee(I))return I}return null}function O(G){t.updateMatrixWorld(),re.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),X.setFromProjectionMatrix(re);let I=G||J();if(!I)return!1;let ae=l()<.35?1:l()<.55?2:3,ce=[I];for(let le=1;le<ae;le++)ce.push(l()<.45?ce[le-1]:J()||ce[le-1]);return V.school(ce)}let K=!1;function N(G){if(K=G,G)for(let I of[...V.fishes,...Object.values(V.parts).flat().map(ae=>ae.mesh)])I&&(I.visible=!1)}function $(G){K||(V.update(G),!V.active&&!n&&u>=Z&&(Z=u+(O()?d(12,22):2)))}let U=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,F=Array.from({length:5},()=>{let G=nv(U),I=new He(new Yn(.13,.21),G);return I.visible=!1,e.add(I),{l:I,m:G,st:null}}),j=d(4,10);function oe(G){let I=F.find(pe=>!pe.st);if(!I)return;let ae=d(0,Math.PI*2),ce=xa.r*Math.sqrt(l()),le=G||new Q(xa.c.x+Math.cos(ae)*ce,d(xa.y0,xa.y1),xa.c.z+Math.sin(ae)*ce);I.st={t0:u,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Le(d(.15,.45),d(-.15,.15)),landed:-1},I.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),I.l.visible=!0,I.l.position.copy(le)}function se(){!n&&u>=j&&(t.position.distanceTo(xa.c)<70&&oe(),j=u+d(6,16)),F.forEach(G=>{let I=G.st;if(!I)return;let ae=u-I.t0;if(I.landed<0){let ce=I.p0.y-I.fall*ae,le=I.p0.x+I.drift.x*ae+I.sway*Math.sin(ae*6.283/I.per+I.ph),pe=I.p0.z+I.drift.y*ae+I.sway*.6*Math.cos(ae*6.283/I.per+I.ph),ve=o(le,pe)+.03;G.l.position.set(le,Math.max(ce,ve),pe),G.l.rotation.set(ae*I.spin,ae*I.spin*.7+I.ph,.9*Math.sin(ae*6.283/I.per+I.ph)),ce<=ve&&(I.landed=u,G.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(u-I.landed)/6;G.m.uniforms.uAlpha.value=1-ga(.5,1,ce),ce>1&&(G.st=null,G.l.visible=!1,G.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function he(){let G=[],I=[],ae=[],ce=[],le=[],pe=We=>new Ye(We),ve=pe("#f3f4f2"),Ke=pe("#a4adb5"),Ne=pe("#e9bd3c"),bt=pe("#1c1c1c");function dt(We,vt,Yt,Dt){return G.push(We[0],We[1],We[2]),I.push(vt.r,vt.g,vt.b),ae.push(Yt),ce.push(Dt[0],Dt[1],Dt[2]),G.length/3-1}function eo(We,vt,Yt,Dt,Ct,$o,So=12,fn=10,Ur=0){let ei=G.length/3;for(let Xe=0;Xe<=fn;Xe++){let Ao=Xe/fn*Math.PI,jo=Math.cos(Ao),Sn=Math.sin(Ao);for(let $r=0;$r<=So;$r++){let Ka=$r/So*Math.PI*2,Ko=Sn*Math.cos(Ka),G0=Sn*Math.sin(Ka),Yh=typeof $o=="function"?$o(Ko,G0,jo):$o,s1=1-Ur*Math.max(0,-jo);dt([Ko*Dt*s1,vt+G0*Ct*s1,We+jo*Yt],Yh,-9,[Ko/Dt,G0/Ct,jo/Yt].map((Zh,t4,Qh)=>Zh/Math.hypot(...Qh)))}}for(let Xe=0;Xe<fn;Xe++)for(let Ao=0;Ao<So;Ao++){let jo=ei+Xe*(So+1)+Ao,Sn=jo+So+1;le.push(jo,Sn,jo+1,jo+1,Sn,Sn+1)}}eo(0,0,.26,.062,.06,(We,vt)=>vt>.35&&Math.abs(We)<.85?Ke:ve,12,10,.45),eo(.265,.04,.06,.042,.045,(We,vt,Yt)=>Yt>.2&&vt>.25&&Math.abs(We)>.55&&Math.abs(We)<.85?bt:ve,8,6),eo(.345,.03,.05,.012,.016,Ne,6,5);{let We=G.length/3,vt=[0,1,0];dt([0,.012,-.18],ve,-9,vt),dt([-.065,.006,-.33],ve,-9,vt),dt([.065,.006,-.33],ve,-9,vt),dt([0,.006,-.315],ve,-9,vt),le.push(We,We+1,We+3,We,We+3,We+2)}let Gt=ie/2,cn=.36,Js=We=>We<cn?.06+.04*We/cn:.1-.62*(We-cn),ja=We=>We<cn?-.12+.005*We/cn:-.115-.3*(We-cn);for(let We of[1,-1]){let vt=G.length/3,Yt=14;for(let Dt=0;Dt<=Yt;Dt++){let Ct=.05+(Gt-.05)*Dt/Yt,$o=Js(Ct),So=ja(Ct),fn=Math.max(0,(Ct-(Gt-.16))/.16),Ur=So+($o-So)*Math.pow(fn,1.5)*.92;dt([We*Ct,.03,$o],ve,We*Ct,[0,1,0]),dt([We*Ct,.03,Ur],ve,We*Ct,[0,1,0])}for(let Dt=0;Dt<Yt;Dt++){let Ct=vt+2*Dt;le.push(Ct,Ct+1,Ct+2,Ct+1,Ct+3,Ct+2)}}for(let We=0;We<le.length;We+=3){let[vt,Yt,Dt]=[le[We],le[We+1],le[We+2]];if(ae[vt]===-9)continue;let Ct=G[Yt*3]-G[vt*3],$o=G[Yt*3+2]-G[vt*3+2],So=G[Dt*3]-G[vt*3],fn=G[Dt*3+2]-G[vt*3+2];$o*So-Ct*fn<0&&(le[We+1]=Dt,le[We+2]=Yt)}let ln=new Qe;return ln.setAttribute("position",new $e(G,3)),ln.setAttribute("color",new $e(I,3)),ln.setAttribute("span",new $e(ae,1)),ln.setAttribute("normal",new $e(ce,3)),ln.setIndex(le),ln.boundingSphere=new Mo(new Q,1),ln}let de=`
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
    }`,ke=he(),Te=5,_e=new _t({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Q(.84,.24,.485).normalize()}},vertexShader:de,fragmentShader:we,side:Ze,fog:!1}),ze=new Lo;ze.visible=!1,e.add(ze);let Ge=Array.from({length:Te},()=>{let G=_e.clone(),I=new He(ke,G);return I.frustumCulled=!1,ze.add(I),{g:I,m:G,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),Ae=null,Lt=d(6,12),pt=new Q,Vo=new Q,xe=new Q,Ve=new Q,Oe=new Q,yt=new Q,st=new Pe,ht=new Q(0,1,0),Tt=new xo,Ht=new Q(0,0,1);function ot(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let G=pc.clone().sub(t.position).setY(0);G.lengthSq()<1&&G.copy(h),G.normalize();let I=new Q(-G.z,0,G.x),ae=pc.clone().addScaledVector(G,d(80,110)).addScaledVector(I,d(-5,15)).setY(0),ce=l()<.35,le=pc.clone().addScaledVector(I,ce?d(2,16):d(24,34)).addScaledVector(G,d(-8,8)).setY(0),pe=2+Math.floor(l()*(Te-2)),ve=ae.distanceTo(le),Ke=I.clone().multiplyScalar(.12).addScaledVector(G,-1).normalize(),Ne=d(3.4,4.4),bt=d(5,9);Ae={t0:u,n:pe,from:ae,mid:le,L1:ve,on:Ke,speed:Ne,hold:bt,h0:d(12,16),h1:d(9,13),dur:bt+3+(ve+60)/Ne},Ge.forEach((dt,eo)=>{dt.g.visible=eo<pe,dt.r=d(5,10),dt.w=(l()<.75?1:-1)*d(6.5,8.5)/dt.r,dt.ph=d(0,6.28),dt.y=d(-2,2),dt.bout=u+d(0,6),dt.boutLen=d(1.6,3.2),dt.off=[d(-6,6),d(-6,6)]}),ze.visible=!0}function qt(G,I,ae){let ce=I-Ae.hold,le=.3*I+(ce<=0?0:ce<6?Ae.speed*ce*ce/12:Ae.speed*(ce-3)),pe=le<Ae.L1?Ae.from.clone().lerp(Ae.mid,le/Ae.L1):Ae.mid.clone().addScaledVector(Ae.on,le-Ae.L1),ve=Math.min(1,le/Ae.L1),Ke=Ae.h0+(Ae.h1-Ae.h0)*ve*ve*(3-2*ve),Ne=G.ph+G.w*I;return ae.set(pe.x+G.off[0]+G.r*Math.cos(Ne),Ke+G.y+.8*Math.sin(I*.4+G.ph),pe.z+G.off[1]+G.r*Math.sin(Ne))}function ao(){if(!Ae)if(!n&&u>=Lt)ot();else return;let G=u-Ae.t0;if(G>Ae.dur){Ae=null,ze.visible=!1,Lt=u+d(25,50);return}for(let I=0;I<Ae.n;I++){let ae=Ge[I];qt(ae,G,ae.g.position),qt(ae,G-.1,pt),qt(ae,G+.1,Vo),yt.subVectors(Vo,pt).multiplyScalar(5),xe.copy(Vo).add(pt).addScaledVector(ae.g.position,-2).multiplyScalar(100),st.lookAt(yt,Oe,ht),ae.g.quaternion.setFromRotationMatrix(st),Ve.setFromMatrixColumn(st,0),ae.g.quaternion.multiply(Tt.setFromAxisAngle(Ht,-Math.atan2(xe.dot(Ve),9.8))),ae.g.scale.setScalar(Math.min(1.5,Math.max(1,ae.g.position.distanceTo(t.position)/90))),u>ae.bout+ae.boutLen&&(ae.bout=u+d(3,9),ae.boutLen=d(1.4,3));let ce=ga(ae.bout,ae.bout+.3,u)*(1-ga(ae.bout+ae.boutLen-.3,ae.bout+ae.boutLen,u)),le=(u-ae.bout)*2.6*6.283+ae.flapPh,pe=Math.sin(le);ae.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+I)+ce*.48*pe,ae.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let G of[f.mesh,f.wings])G.userData.soon=!0;function Wt(G){V.setRipples(G)}let wt=null,Bt=!1;function vo(){let G=t.position,I=(!n||Bt)&&!K&&G.x>6&&G.x<39&&G.y<9&&Math.abs(G.z)<18;if(!wt&&I){let ae=$u(361),ce=[];for(let pe=0;pe<(r?44:92);pe++){let ve=12+17*ae(),Ke=15*ae()-8,Ne=o(ve,Ke);Ne>.2&&ce.push(ve,Ne+.33,Ke)}if(!ce.length)return;let le=new Qe;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,wt=new L1(le,new _t({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),wt.name="meadow_seeds",e.add(wt)}wt&&(wt.visible=I,wt.material.uniforms.seconds.value=u)}function Uo(G){f.held||(f.clock.value=u%512,D(G),_(),P(),f.show())}function fe(G){n||(u+=G),vo(),Uo(G),$(n?0:G),se(),ao()}function Ue(G,I){G==="seeds"?(Bt=!0,vo()):G==="butterflies"?w(I&&new Q(...I)):G==="bees"?B=!0:G==="settle"?p.forEach((ae,ce)=>{let le=x.filter(pe=>pe[3]>1)[ce*9+3];le&&(g=!0,ae.goal=new Q(...le),ae.pos.set(le[0],le[1]+.012,le[2]),ae.yaw=ce*2.1,z(ae,le),ae.sat=.001,ae.stay=1e6,ae.pos.y=le[1])}):G==="dragonflies"?C(I&&new Q(...I)):G==="fish"?O(I&&new Q(...I)):G==="leaf"?oe(I&&new Q(...I)):G==="flock"&&ot()}function qe(G){u+=G,vo(),Uo(G),$(G),se(),ao()}return{update:fe,show:Ue,step:qe,setRipples:Wt,setQuiet:N,setKeepOut(G){k=G},setPerches(G){x=G},insects:f,get t(){return u},leap:V,parts:{flies:p,darters:H,bees:S,fish:V.fish,leaves:F,flock:ze}}}var Ku=`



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
`;function ki(e,t){let[o,n]=t.transition,r=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*r*r*(3-2*r))}function rv(e,t,o){let n=o.originalGround,r=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),i=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),a=Math.min(n.N-2,Math.floor(r)),l=Math.min(n.N-2,Math.floor(i)),d=r-a,u=i-l,h=n.h[l*n.N+a],c=n.h[l*n.N+a+1],m=n.h[(l+1)*n.N+a],f=n.h[(l+1)*n.N+a+1];return(h+(c-h)*d)*(1-u)+(m+(f-m)*d)*u}function Xu(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[i,a]of Object.entries(o.offsets)){let l=e.getObjectByName(i);if(!l)throw Error("Missing grounded landmark: "+i);let d=new t.Vector3(0,a,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let r=new t.Vector3;n.traverse(i=>{if(!i.isMesh)return;let a=i.material.name==="WEB_island_mat",l=i.matrixWorld.clone().invert(),d=i.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(i.matrixWorld),a)r.y=ki(r.y,o);else{let h=rv(r.x,r.z,o);r.y+=ki(h,o)-h}r.applyMatrix4(l),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,a&&i.geometry.computeVertexNormals(),i.geometry.computeBoundingBox(),i.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}function Yu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let o=366,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function r(l,d,u,h,c,m){t.beginPath(),t.moveTo(l,d),t.lineTo(u,h),t.lineWidth=c,t.strokeStyle=m,t.stroke()}function i(l,d,u,h,c){let m=Math.hypot(u-l,h-d),f=(n()-.5)*c*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(h-d,u-l));let p=v=>f*4*v*(1-v),x=47+n()*24;for(let v of[-1,1]){let k=v<0?1.21:.85,M=c*(.84+.26*n()),y=w=>M*Math.pow(Math.sin(Math.PI*Math.pow(w,.86)),.74)*(1.14-.28*w);t.beginPath(),t.moveTo(0,0);for(let w=1;w<=20;w++){let s=w/20;t.lineTo(s*m,p(s)+v*y(s)*(w%2?.95+n()*.05:1))}t.quadraticCurveTo(m*.5,f*2,-1,0);let g=t.createLinearGradient(0,0,m,0),b=(w,s,z)=>"rgb("+x*k*w+","+x*k*s+","+x*k*z+")";g.addColorStop(0,b(1.34,1.96,1.05)),g.addColorStop(.56,b(1.9,2.36,1.09)),g.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let w=0;w<17;w++){let s=n()*.8,z=v*c*n()*.8;r(s*m,p(s)+z,(s+.25)*m,p(s+.25)+z+v*c*.4,.8+n()*5,w%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let w=1;w<5;w++){let s=w*.15;t.beginPath(),t.moveTo(s*m,p(s)),t.quadraticCurveTo((s+.073)*m,p(s)+v*y(s)*.65,(s+.26)*m,p(s+.26)+v*y(s+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,f*2,m*.88,p(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(n()-.5)*29,u=l%3===0?2:3,h=c=>96+d*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(h(c),c,h(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let m of c%2?[1,-1]:[-1,1]){let f=c/(u-1),p=166-66*f-n()*12,x=(1-.24*f)*(.86+.22*n());i(h(p),p,96+m*84*x,p-(18+26*n()+24*f)*x,(17+7*n())*(1-.16*f))}i(h(88),88,70+n()*52,6+n()*12,17+n()*7),t.restore()}let a=new si(e);return a.anisotropy=2,a.flipY=!1,a.colorSpace=un,a.userData.bled=!0,a}var co=512,av={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},sv=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Zu=e=>e-co*Math.round(e/co);function iv(e,t){let{ground:o,tones:n,knots:r,cracks:i,worn:a=0,bare:l}=av[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,h=(f,p)=>f+(p-f)*u(),c=(f,p)=>{let x=p;for(let[v,k,M]of r){let y=Zu(f-v)/(M*3.4),g=Zu(p-k);x+=Math.sign(g||1)*M*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(M*1.7))}return x},m=(f,p,x)=>{for(let v of[-co,0,co])for(let k of[-co,0,co])if(!(f.every(([M,y])=>M+v<-20||y+k<-20)||f.every(([M])=>M+v>co+20)||f.every(([,M])=>M+k>co+20))){e.beginPath(),f.forEach(([M,y],g)=>e.lineTo(M+v,y+k-p(g)/2));for(let M=f.length-1;M>=0;M--)e.lineTo(f[M][0]+v,f[M][1]+k+p(M)/2*x);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,co,co);for(let[f,p,x,v,k,M]of sv)for(let y=0;y<f;y++){let g=u()*co,b=u()*co,w=h(p,x),s=h(v,k),z=(u()-.5)*5,E=9;e.fillStyle=`rgba(${n[Math.floor(u()*n.length)]},${(M*h(.55,1)).toFixed(2)})`,m(Array.from({length:E+1},(S,T)=>{let _=g+(T/E-.5)*w;return[_,c(_,b+z*(T/E-.5))]}),S=>s*Math.sin(Math.PI*(.06+.88*S/E))**.6,1)}for(let f=0;f<a;f++){let p=u()*co,x=u()*co,v=h(40,120),k=h(3,14);for(let M=0;M<26;M++){let y=u()+u()-1,g=u()+u()-1,b=h(10,62)*(1-.5*Math.abs(g)),w=h(.5,1.7),s=p+y*v,z=x+g*k;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${h(.35,.8).toFixed(2)})`,m(Array.from({length:6},(E,S)=>[s+(S/5-.5)*b,z+(u()-.5)*.7]),E=>w*Math.sin(Math.PI*(.08+.84*E/5)),1)}}for(let[f,p,x]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(f+v*.4,p,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[f,p,x]of i){let v=0,k=26,M=Array.from({length:k+1},(g,b)=>{let w=f+(b/k-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[w,c(w,p+v+(b/k-.5)*9)]}),y=M.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/k)*h(.8,2.5)));m(M,g=>y[g],1)}}var hc={};function Qu(e){if(hc[e])return hc[e];let t=document.createElement("canvas");t.width=t.height=co,iv(t.getContext("2d"),e);let o=hc[e]=new si(t);return o.name="painted "+e,o.wrapS=o.wrapT=h1,o.colorSpace=un,o}var vc={full:-.095,phone:-.14},Ju=`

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
`;var{sin:St,cos:pn,PI:ds,min:ms,max:_i,abs:cv,exp:Ai,hypot:lv}=Math,zr=ds*2,xc=(e,t,o)=>e+(t-e)*o,Ri=(e,t,o)=>{let n=ms(1,_i(0,(o-e)/(t-e)));return n*n*(3-2*n)},gc=e=>e-zr*Math.round(e/zr),ed=0,td=1,Ti=2,fs=8,us=9,yc=10,Bo=Zo.log.len/2,fv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],ya={x:-.21,long:.22,wide:.56},Ho={x:-.43,a:.98,r:.044,out:.036},uv=(e,t)=>Ai(-(((e-ya.x)/ya.long)**4)-(t/ya.wide)**4);function mn(e,t){t=gc(t);let o=_i(0,e),n=ms(Bo-e,Bo+e),r=_i(0,-pn(t)),i=uv(e,t),a=Zo.log.r+.01*o+.055*o*o+.026*r*r-.01*Ri(-.35,-.72,e);for(let[d,u,h]of fv)a+=u*Ri(.2,.76,e)**1.35*Ai(-((gc(t-d)/h)**2));a+=.011*pn(t-.8)*(1-2.1*(e/Bo)**2),a+=(1-i)*(.0048*St(3*t+1.3+e*2.1)+.0036*St(5*t-e*3.4)+.0042*St(11*t+1.8*St(e*5.1+t)+e*2.3)*(.55+.45*St(e*6.3+t*3)))-.0065*i;let l=lv((e-Ho.x)*.9,gc(t-Ho.a)*Zo.log.r)/.1;return a+=.03*Ai(-l*l),a-.009*Ri(.022,0,n)}var dv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function od(e,t,o){let n=o?38:8,r=o?64:16;e.id=0,e.net(n,r,(i,a)=>{let l=2*a-1,d=Bo*(o?Math.sign(l)*(1-(1-cv(l))**1.25):l),u=ds-i*zr;e.put(t(d,u,mn(d,u)),d,u,ed)});for(let i of[-1,1])e.id=i<0?0:1,e.net(o?3:1,o?64:16,(a,l)=>{let d=a*zr*i-ds,u=mn(i*Bo,d)*l;e.put(t(i*(Bo+.003*(1-l*l)),d,u),l,d,td)});{let i=o?16:6,a=mn(Ho.x,Ho.a)-.04,l=new Q(...t(Ho.x,Ho.a,a)),d=new Q(...t(Ho.x-.03,Ho.a-.1,a+.1)).sub(l).normalize(),u=.04+Ho.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Ho.r],[u,Ho.r-.004]],ed,i,m=>1+.05*St(3*m+1)+.03*St(5*m)),e.id=3;let[h,c]=mv(d);e.net(o?2:1,i,(m,f)=>{let p=m*zr,x=(Ho.r-.004)*f*(1+.05*St(3*p+1)+.03*St(5*p)),v=l.clone().addScaledVector(d,u+.002*(1-f)).addScaledVector(h,pn(p)*x).addScaledVector(c,St(p)*x);e.put(v.toArray(),f,p,td+.5)})}o&&dv.forEach(([i,a,l,d,u],h)=>{e.id=h;let c=5,m=20,f=v=>1+.13*St(3*v+h*2.1)+.09*St(5*v+h)+.05*St(8*v+h*1.7),p=(v,k)=>{let M=k*f(v),y=_i(-Bo+.004,ms(Bo-.004,i+l*M*pn(v))),g=a+d*M*St(v),b=u*(1-k**2.4)*(.8+.12*St(y*61+h)+.12*St(g*15+y*23))-.004*k**4;return[y,g,b]};e.net(c,m,(v,k)=>{let[M,y,g]=p(-v*zr,k);e.put(t(M,y,mn(M,y)+g),1-k,to(h*7.7+v*m),Ti)});let x=Math.round(20+200*l);for(let v=0;v<x;v++){let k=(v+.6*to(v+h*31))/x*zr,M=.72+.26*to(v*3.1+h),[y,g,b]=p(k,M),w=mn(y,g)+b,s=.013+.014*to(v*5.3+h*3),z=.0034+.0022*to(v*9.1),E=new Q(...t(y,g,w-.002)),S=new Q(...t(y,g,w+.01)).sub(E).normalize(),T=new Q(...t(y+.012*pn(k),g+.05*St(k),w)).sub(E).normalize(),_=S.clone().cross(T).normalize(),B=E.clone().addScaledVector(T,s*.78).addScaledVector(S,s*.55);B.y-=s*.3;let D=e.count;e.put(E.clone().addScaledVector(_,z).toArray(),.3,to(v),Ti+.5),e.put(E.clone().addScaledVector(_,-z).toArray(),.3,to(v),Ti+.5),e.put(B.toArray(),.95,to(v),Ti+.5),e.index.push(D,D+1,D+2)}})}var mv=e=>{let t=new Q(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Q().crossVectors(e,t)]};function nd(e,t,o){for(let r=0;r<7;r++){let i=-.55+2.7*(r/6)+.2*(to(r)-.5),a=.13+.08*to(r*3+1),l=.15+.07*to(r*5+2),d=[pn(i),St(i)],u=10,h=m=>{let f=t[0]+d[0]*a*m,p=t[1]+d[1]*a*m;return new Q(f,o(t[0],t[1])-.01+l*(1.62*m-1.02*m*m),p)};e.id=r;let c=new Q(-d[1],0,d[0]);for(let m of[-1,1])for(let f=1;f<=u;f++){let p=.1+.88*f/u,x=h(p),v=h(ms(1,p+.085)).sub(x),k=.056*St(ds*ms(1,.18+.82*p))**.7+.004,M=e.count,y=x.clone().addScaledVector(c,m*k).addScaledVector(v,.9);y.y-=k*.3;let g=.5+.5*to(f+r*11);e.put(x.toArray(),p,g*.55,us),e.put(x.clone().add(v).toArray(),p,g*.7,us),e.put(y.toArray(),p,g,us),m<0?e.index.push(M,M+1,M+2):e.index.push(M+1,M,M+2)}}}function rd(e,t,o){t.forEach(([n,r,i,a,l,d],u)=>{for(let h=0;h<d;h++){let c=w=>to(u*17.3+h*5.9+w),m=n+.05*(c(1)-.5),f=r+.05*(c(2)-.5),p=Math.atan2(a,i)+2.3*(c(3)-.5),x=l*1.3*(.5+.62*c(4)),v=x*(.22+.55*c(5)),k=.0044+.0034*c(6),M=p+1.57+.8*(c(7)-.5),y=o(m,f)-.008,g=e.count,b=(w,s,z,E)=>e.put([m+pn(p)*v*w+pn(M)*k*z*E,y+x*s,f+St(p)*v*w+St(M)*k*z*E],s,c(8),yc);e.id=u+h;for(let[w,s,z]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let E of[-1,1])b(w,s,z,E);b(1,1-.12*c(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function ad(e,t,o){let n=new Q(-St(t.rod.az),0,pn(t.rod.az)),r=o?8:4;t.rests.forEach((i,a)=>{let l=new Q(i.f,i.g+i.h,i.r),d=a?[-.055,.035]:[-.02,.03],u=i.h+.1,h=a?1:1.25,c=o?a?9:5:2,m=Array.from({length:c+1},(p,x)=>{let v=x/c,k=1-v,M=St(ds*v)*u*.03;return[l.x+d[0]*k+M*St(v*6+a*2),l.y-.01-u*k,l.z+d[1]*k+M*pn(v*5+a)]}),f=p=>1+(o?.16*Ai(-(((p-.46)/.05)**2))+.22*Ri(.86,1,p):0);e.id=10+a,e.cord(m,p=>xc(.0148,.0112,p)*f(p),fs,r);for(let[p,x,v]of[[-1,a?.105:.058,1],[1,a?.072:.074,1.12]]){let k=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,b])=>{let w=l.clone().addScaledVector(n,p*g*v*h);return w.y+=b,w.toArray()});e.id=12+a*2+(p>0?1:0),e.cord(o?k:[k[0],k[2],k[4]],g=>xc(.0104,.0064,g),fs,r);let M=new Q(...k[4]),y=M.clone().sub(new Q(...k[3])).normalize();o&&e.turned(M.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],fs+.5,r)}if(a&&o){let x=new Q(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>xc(.0075,.005,v),fs,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],fs+.5,6)}})}var sd=`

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
      float ragged = cwNoise(q * vec2(16., 40.) + 5.), dx = (x - (${ya.x.toFixed(3)})) / ${ya.long.toFixed(3)}, da = a / ${ya.wide.toFixed(3)};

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
`;var{sin:ar,cos:wc,tan:pv,max:Mc,min:bc,abs:Sc,hypot:hv,atan2:vv}=Math,xv=(e,t,o)=>{let n=bc(1,Mc(0,(o-e)/(t-e)));return n*n*(3-2*n)},oo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},id=(e,t)=>{let o=0;for(let n of[-.034,0,.034])for(let r of[-.15,0,.15])o=Mc(o,mn(e+n,t+r)-.1*Sc(n)-.012*Sc(r));return o};function Ec(e,t,o){let n=(o-.5)*2*oo.half+.03*wc(t*9),r=Sc(n),i=Math.sign(n),a=oo.from+oo.wide*t+.012*ar(o*5.2+t*3)*(1-.4*t),l=bc(t,1-t)<.004||bc(o,1-o)<.004?-.0055:0,d=t*6.2832,u=i>0?1.1:3.4,h=xv(.75,1.95,r),c=(.0022+.0165*h)*(.62*ar(d*3.35+u+.7*ar(d*1.3+u))+.38*ar(d*6.2+u*2+1.1*o)),m=.0046*ar(d*1.6+n*2.1)*ar(d*.9-n*1.7+1),f=.0105+.0125*h+c+m+l,p,x;if(r<=oo.turn){let v=id(a,n)+f;p=v*ar(n),x=v*wc(n)}else{let v=id(a,i*oo.turn),k=(r-oo.turn)*oo.down;p=i*v*ar(oo.turn)+i*f*(1+.5*h)+i*.05*k*k,x=v*wc(oo.turn)-k;let M=vv(p,x),y=mn(a,M)+.005+Mc(0,f*.5),g=hv(p,x);g<y&&(p*=y/g,x>0&&(x*=y/g))}return me(p,x+e.axisY+a*pv(e.pitch),a)}var gv=me(.8,.55,.24).normalize(),cd=e=>{let t=e.dot(gv)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:lo,cos:ko,PI:ld}=Math,zc=24,yv=5.5/zc;function wv({net:e,log:t}){let o=me(ko(e.up),lo(e.up),0),n=me(0,lo(t.pitch),ko(t.pitch));n.addScaledVector(o,-n.dot(o)).normalize();let r=me(e.butt.f,e.butt.y,e.butt.r),i=l=>r.clone().addScaledVector(o,l),a=e.hoop*.5;return{axis:o,across:n,normal:o.clone().cross(n),on:i,r:a,center:i(e.handle+a)}}var bv=.33;function ps({axis:e,across:t,center:o,r:n},r,i){i=Math.max(0,i);let a=me(e.x,0,e.z).normalize(),l=Math.min(1,i*1.25),d=e.clone().lerp(a,l*l*(3-2*l)),u=n*(1-.1*i)*Math.sqrt(1-.972*i**3.2),h=o.clone().addScaledVector(d,u*ko(r)).addScaledVector(t,u*lo(r));return h.y-=bv*i**.92+.01*lo(3*r+1)*i,h}function fd(e,t){let o=wv(t),{axis:n,across:r,normal:i,on:a,r:l,center:d}=o,{handle:u}=t.net,h=[.31,.56,.83],c=x=>.0065*lo(ld*x)*lo(3.1*x+.6),m=x=>{let v=lo(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let k=tt*x,M=Math.round(x*10)%10,y=h.reduce((z,E,S)=>z+.0032*Math.exp(-(((v-E)/.03)**2))*(.45+.55*ko(k-S*2.2)),0),g=.0162-.0038*v+y,b=a((u+.02)*v).addScaledVector(r,g*ko(k)+c(v)).addScaledVector(i,g*lo(k)),w=.5*m(M*7.3)+.3*m(M*3.1+Math.floor(v*5+M*.37))+.2*m(M+Math.floor(v*13)*1.7),s=h.reduce((z,E,S)=>z+Math.exp(-(((v-E)/.022)**2))*Math.max(0,ko(k-S*2.2))**3,0);e.point(b,11039807,(.74+.46*w)*(1-.52*Math.min(1,s))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*cd(r.clone().multiplyScalar(ko(k)).addScaledVector(i,lo(k))))}),e.tube(a(-.004),a(.225),.0205,.019,6241831,12),e.tube(a(-.01),a(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(a(.226+x*.0052),a(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(a(u-.125).addScaledVector(r,x*.012),a(u+.012).addScaledVector(r,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(a(u-.108+x*.006),a(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let k=tt*v,M=-tt*x,y=l+.0125*ko(M),g=d.clone().addScaledVector(n,y*ko(k)).addScaledVector(r,y*lo(k)).addScaledVector(i,.0125*lo(M)),b=.5+.5*lo(M*2+.7),w=m(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*b+.2*w)*cd(n.clone().multiplyScalar(ko(M)*ko(k)).addScaledVector(r,ko(M)*lo(k)).addScaledVector(i,lo(M))))});let f=12;for(let x of[-1,1])for(let v=0;v<zc;v++)e.grid(f,1,(k,M,y,g)=>{let b=tt*(v/zc+x*yv*M),w=ps(o,b,M),s=ps(o,b+x*.04,Math.min(1,M+.02)).sub(ps(o,b,M-.02)).normalize(),z=me(w.x-d.x,.15,w.z-d.z).normalize(),E=s.clone().cross(z).normalize();w.addScaledVector(E,(k-.5)*.0044).addScaledVector(z,x*.001),g===0&&w.lerp(d.clone().addScaledVector(n,l*ko(b)).addScaledVector(r,l*lo(b)),.8),e.point(w,x>0?13216626:11242071,1-.34*M)},v%2?!1:[1,5]);let p=ps(o,0,1).add(ps(o,ld,1)).multiplyScalar(.5);e.blob(p.x,p.y+.004,p.z,.046,.008,.046,11769184,0,8)}var{sin:yo,cos:Jo}=Math,hs=-.23,ud=11102266,kr=13933150,Sv=6109732,Ln=14265176,Mv=7027234;function dd(e,t,o,n){let r=t.yaw+.27,i=t.f+.012,a=t.r-.095,l=o(i,a),d=(p,x,v)=>{let k=p*Jo(r)-v*yo(r),M=p*yo(r)+v*Jo(r);return me(i+k,l+x+k*Math.tan(t.tiltF)+M*Math.tan(t.tiltR),a+M)},u=(p,x)=>{let v=e.mark().vertex;x();for(let k=v;k<e.mark().vertex;k++)n[k]=[-1,p]},h=0;function c(p,x,v,k,M,y,g,{tilt:b=0,coat:w=null,far:s=!0}={}){let z=[],E=[k,M,y],S=E.indexOf(Math.max(k,M,y));w===null&&h++;for(let T of[-.5,.5])for(let _ of[-.5,.5])for(let B of[-.5,.5])z.push(d(p+T*k*Jo(b)-_*M*yo(b),x+_*M*Jo(b)+T*k*yo(b),v+B*y));for(let[T,_,B,D,H]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[T,_,B,D].map(A=>{let R=e.point(z[A],g,H),L=[A&4?.5:-.5,A&2?.5:-.5,A&1?.5:-.5].map((C,P)=>C*E[P]);return n[R]=w===null?[L[S]-20-h*.37%5,L[0]+L[1]+L[2]-L[S]+h*.119]:[-1,w],R}),s)}let m=(p,x)=>[.176-yo(hs)*p+Jo(hs)*x,.216+Jo(hs)*p+yo(hs)*x],f=(p,x,v,k,M,y,g,b)=>c(...m(p,x),v,M,k,y,g,{tilt:hs,...b});c(0,.012,0,.3,.02,.508,Sv),c(0,.15,0,.284,.01,.49,8015665);for(let p of[-1,1]){for(let x=0;x<2;x++)c(.151*p,.054+x*.1075,0,.02,.1055,.506,[10247989,ud][x]);c(0,.1075,.256*p,.29,.213,.02,10641976),c(.151*p,.2195,0,.027,.011,.536,kr),c(0,.2195,.2565*p,.276,.011,.024,kr);for(let x of[-1,1])for(let v=0;v<6;v++){let k=.0205+v*.0352;v%2?c(.1555*x,k,.2565*p,.0125,.0335,.0205,8145963,{far:!1}):c(.151*x,k,.261*p,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{c(.147*x,.0195,.2675*p,.034,.037,.003,Ln,{coat:2,far:!1}),c(.1625*x,.0195,.252*p,.003,.037,.034,Ln,{coat:2,far:!1})});c(.1625,.196,.165*p,.003,.036,.052,Ln,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*p-.028),d(.1665,.2205,.165*p+.028),.0062,.0062,Ln,8))}f(.15,0,0,.262,.014,.492,ud);for(let p of[-1,1]){f(.15,0,.2555*p,.3,.03,.025,kr);for(let x of[.014,.286])f(x,.0165,.2505*p,.034,.003,.039,Ln,{coat:2,far:!1})}f(.0115,0,0,.023,.03,.488,kr),f(.2885,0,0,.023,.03,.488,kr),u(3,()=>e.grid(12,6,(p,x)=>{let v=-p*tt,k=(x-.5)*.172,M=.0105+.03*yo(Math.PI*x)**.55,y=.0062+.003*yo(Math.PI*x)**2,[g,b]=m(.158+1.5*y*Jo(v),M+y*yo(v));e.point(d(g,b,k),Mv,.92+.22*yo(v))}));for(let p of[-1,1])f(.158,.01,.086*p,.03,.006,.024,Ln,{coat:2,far:!1});c(-.163,.186,0,.004,.046,.04,Ln,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Ln,8)}),f(.3,-.006,0,.026,.004,.034,Ln,{coat:2,far:!1}),c(-.012,.186,.018,.276,.062,.01,kr),c(-.02,.18,.136,.01,.05,.226,kr);for(let[p,x,v,k]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let M=e.mark().vertex;e.grid(9,14,(y,g,b,w)=>{let[s,z]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][w],E=-y*tt;e.point(d(p+s*Jo(E),z,x+s*yo(E)),w===3||w===4||w===5?v:w===9?3810327:k,.94+.1*Jo(E))}),e.tube(d(p+.046,.18,x),d(p+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([p,x],v)=>{let k=v===2?.03:.034,M=v===2?1.12:.92,y=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(b,w,s,z)=>{let[E,S,T]=y[z],_=-b*tt;e.point(d(p+M*E*Jo(_),.158+.0238*M+M*E*yo(_),k+M*S+.012),T,.96+.06*yo(_))});for(let b=g;b<e.mark().vertex;b++)n[b]=[-1,3]}),f(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([p,x,v,k],M)=>{let y=(g,b,w)=>{let[s,z]=m(x+g,-.0112-b);return d(s,z,p+w)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let b=-.9+g*.45,w=e.point(y(.01,.004,0),k,.82);e.point(y(.012-.036*Jo(b),.013+.005*(g%2),.038*yo(b)),k,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),k,.95),e.face(w,w+1,w+2,void 0,!1)}})}var Ev=`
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
`,ft={f:-1.21,r:-.865,halfF:.568,halfR:.824},zv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},kv=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],kc=.235,Tr=.0135;function pd(e,t,o,n){let r=Ja({lod:!0}),{sin:i,cos:a,hypot:l,min:d,max:u,exp:h,PI:c}=Math,m=[],f=(N,$,U,F)=>{let j=r.grid(N,$,U,F);return m.push([j,N,$]),j},p=(N,$)=>t(e.x+N,e.z+$),{hat:x,mug:v,kettle:k,book:M}=zv,y=(N,$,U)=>{let F=d(1,u(0,(U-N)/($-N)));return F*F*(3-2*F)},g=[o.kit.f+.012,o.kit.r-.095],b=o.kit.yaw+.27,w=(N,$)=>{let U=0;for(let[ie,he,de]of[x,v,k,M])U=u(U,1-y(de,de+.1,l(N-ie,$-he)));let F=N-g[0],j=$-g[1],oe=F*a(b)+j*i(b),se=j*a(b)-F*i(b);return u(U,1-y(0,.09,l(u(0,Math.abs(oe)-.165),u(0,Math.abs(se)-.27))))},s=(N,$)=>{let U=1-w(N,$),F=d(ft.halfF-Math.abs(N-ft.f),ft.halfR-Math.abs($-ft.r)),j=.0205+.0022*i(11*N+7*$)+.0016*i(17*$-9*N);for(let[oe,se,ie,he,de,we]of kv){let ke=ie-oe,Te=he-se,_e=l(ke,Te),ze=((N-oe)*ke+($-se)*Te)/(_e*_e),Ge=((N-oe)*Te-($-se)*ke)/_e+.018*i(ze*5+oe*9);ze>-.15&&ze<1.15&&(j+=U*de*h(-Ge*Ge/(we*we*(Ge>0?.6:1.5)))*i(c*d(1,u(0,(ze+.15)/1.3)))**.8)}return p(N,$)+j-.0095*(1-y(0,.055,F))};function z(N,$){let U=ft.f+ft.halfF*(2*$-1)+.03*(2*N-1)+.014*i(N*13+$*4),F=ft.r+ft.halfR*(2*N-1)-.03*(2*$-1)+.012*i(17*$+N*3),j=0,oe=(kc-2*ft.halfF*(1-$)-2*ft.halfR*(1-N))/Math.SQRT2;if(oe>0){let se=d(c,oe/Tr),ie=Tr*i(se)-u(0,oe-c*Tr),he=oe-ie;j=Tr*(1-a(se))+.006*y(c*Tr,.11,oe),U-=he/Math.SQRT2,F-=he/Math.SQRT2}return me(U,s(U,F)+j,F)}let E=[],S=(N,$)=>{let U=r.mark().vertex;$();for(let F=U;F<r.mark().vertex;F++)E[F]=[-1,N]};r.grid(28,40,(N,$)=>{E[r.point(z(N,$),16048049,.97+.03*i(9*N+$*7))]=[N,$]});for(let N of[0,1])for(let $=0;$<49;$++){let U=($+.5)/49,F=.026+.007*i($*17);r.grid(2,1,(j,oe)=>{let se=z(U+(j-.5)*.0085*(1-.45*oe)+.004*i($*5)*oe,N+(2*N-1)*F*oe);se.y-=.007*oe,r.point(se,$%3?14796439:12878945,1-.23*oe)})}let T=[0,.012],_=[0,.007];for(let N=1;N<30;N++)T.push(.012+.976*N/30);T.push(.988,1);for(let N=1;N<28;N++)_.push(.007+.986*N/28);_.push(.993,1),r.grid(_.length-1,T.length-1,(N,$,U,F)=>{let j=Ec(o.log,T[U],_[F]);E[r.point(j,16777215,1)]=[T[U]-3,_[F]]});for(let N of[0,1])for(let $=0;$<31;$++){let U=Ec(o.log,.012+.976*($+.5)/31,N),F=N?1:-1;r.grid(1,2,(j,oe)=>{let se=U.clone(),ie=j*tt;se.x+=F*(.003+.006*oe*i($*7))+.0062*(1-.25*oe)*a(ie),se.y+=.004-oe*(.05+.008*i($*5)),se.z+=.0072*(1-.25*oe)*i(ie)+.008*i($*3)*oe,r.point(se,$%4?15521448:6263440,1.04-.2*oe)})}let[B,D]=x,H=s(B,D),A=(p(B+.18,D)-p(B-.18,D))/.36,R=(p(B,D+.18)-p(B,D-.18))/.36;function L(N,$,U){let F=$*a(N),j=$*1.065*i(N);return me(B+F,H+U+F*A+j*R,D+j)}f(16,40,(N,$,U,F)=>{let j=tt*N,oe=.233*$*(1+.029*i(3*j)+.016*a(5*j)),se=.01+$*$*(.022+.019*i(2*j+.6)+.017*i(j*3));r.point(L(j,oe,se),F===16?13080658:15779444,(F%2?.92:1)*(.88+.06*i(11*j)+.13*$)*(1-.24*y(.8,.52,$)*y(.44,.52,$))),E[r.mark().vertex-1]=[.233*$-9,1.2*N]});let C=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],P=0;f(C.length-1,36,(N,$,U,F)=>{let[j,oe]=C[F],se=-tt*N;!U&&F&&(P+=l(j-C[F-1][0],oe-C[F-1][1]));let ie=r.point(L(se,j*(1+.027*i(3*se)),oe+.003*a(2*se)),F===1||F===2?9913399:15251816,.89+.085*i(se*19)+.08*a(se*5)+.1*$);F>2&&(E[ie]=[P-8.7,1.2*N])});for(let N of[-1,1])r.grid(7,2,($,U)=>{let F=2.53+N*U*.42;r.point(L(F,.117+.021*($-.5)+.062*U,.061-.017*U+.009*i(5*U)),11227201,.9+.17*i(U*4))});let[V,Z]=v,X=s(V,Z)-.002,re=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];S(1,()=>{f(re.length-1,28,(N,$,U,F)=>{let[j,oe]=re[F],se=-tt*N;r.point(me(V+j*a(se),X+oe,Z+j*i(se)),F>=11?9061660:F>=5&&F<=8?3431268:16773072,F<9?.96+.08*a(se)+.04*i(se):F<11?.7:.78+.16*a(se))}),f(12,8,(N,$)=>{let U=$*3.5-.18,F=-N*tt,j=.034+.0075*a(F);r.point(me(V+.0075*1.45*i(F),X+.058+j*a(U),Z+.054+j*i(U)),16771013,.94+.08*a(F))})}),Rv(r,M,s,E),fd(r,o),dd(r,o.kit,s,E),S(1,()=>_v(r,f,k[0],s(k[0],k[1])-.002,k[1]));let te=r.finish("Tea on the fishing bank"),q=te.geometry.attributes.normal,ne=new Q,Y=new Q;for(let[N,$,U]of m)for(let F=0;F<=$;F++){let j=N+F*(U+1),oe=j+U;ne.fromBufferAttribute(q,j).add(Y.fromBufferAttribute(q,oe)).normalize(),q.setXYZ(j,ne.x,ne.y,ne.z),q.setXYZ(oe,ne.x,ne.y,ne.z)}te.position.set(e.x,0,e.z),te.castShadow=!0;let ee=new Float32Array(te.geometry.attributes.position.count*2).fill(-1);E.forEach((N,$)=>ee.set(N,2*$)),te.geometry.setAttribute("blanket",new be(ee,2));let W=te.material;n(W);let J=W.onBeforeCompile,O=W.customProgramCacheKey.bind(W),K=(N,$,U)=>`near_=max(near_,1.-smoothstep(0.,${U.toFixed(3)},length(vBankAt-vec2(${N[0].toFixed(3)},${N[1].toFixed(3)}))-${$.toFixed(3)}));`;return W.onBeforeCompile=(N,$)=>{J.call(W,N,$),N.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),N.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+Ev+Tv+N.fragmentShader.replace("#include <color_fragment>",`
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

        vec2 from_=vec2(1.-vBlanket.y,1.-vBlanket.x)*vec2(${(2*ft.halfF).toFixed(3)},${(2*ft.halfR).toFixed(3)}); float crease=${kc.toFixed(3)}-from_.x-from_.y;
        float lining=smoothstep(${(Tr*1.6*Math.SQRT2).toFixed(4)},${(Tr*2.1*Math.SQRT2).toFixed(4)},crease);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.52,.33)*(.94+.10*slub(vBlanket*vec2(30.,21.))),lining*.86);
        diffuseColor.rgb*=1.-.50*step(crease,0.)*(1.-smoothstep(0.,.045,max(0.,max(from_.x,from_.y)-${(kc-.012).toFixed(3)})));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);

        float hem=min(in_.x,in_.y), px=max(length(fwidth(vBlanket*vec2(1.65,1.14))),.0004);
        diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.0012+px,abs(hem-.021)))*(1.-smoothstep(.002,.008,px)); diffuseColor.rgb*=mix(1.07,1.,smoothstep(.018,.021+px,hem));

        float near_=0.; ${K(x,.205,.085)} ${K(v,.05,.05)} ${K(k,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(U=>U.toFixed(3)).join(",")}); q=vec2((${a(b).toFixed(4)})*q.x+(${i(b).toFixed(4)})*q.y,(${a(b).toFixed(4)})*q.y-(${i(b).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${M[0].toFixed(3)},${M[1].toFixed(3)}); q=vec2((${a(wa).toFixed(4)})*q.x+(${i(wa).toFixed(4)})*q.y,(${a(wa).toFixed(4)})*q.y-(${i(wa).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},W.customProgramCacheKey=()=>O()+"-blanket",te}var md=(2*oo.half-2*oo.turn)*oo.down+2*oo.turn*.262,Tv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${oo.wide.toFixed(2)},${md.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${md.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${oo.wide.toFixed(2)}-m.x);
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
`,wa=.62;function Rv(e,[t,o],n,r){let{sin:i,cos:a}=Math,l=a(wa),d=i(wa),u=(m,f,p)=>{let x=t+m*l-p*d,v=o+m*d+p*l;return me(x,n(t,o)+f,v)},h=(m,f)=>{let p=Math.abs(m);return[.08*m*(1-.03*p),f+.034*(1-p**1.7)-.004*p]},c=e.mark().vertex;e.grid(1,12,(m,f)=>{let[p,x]=h(2*m-1,.01);e.point(u(p,x,(f-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(f,p)=>{let[x,v]=h(m*(2*f-1),.01-.0032*p);e.point(u(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(f,p)=>{let[x,v]=h(.94*m*(2*f-1),.0068-.0062*p);e.point(u(x,Math.max(8e-4,v-.012*p*(1-(2*f-1)**2)),m*.0985),15917757,1-.22*p)}),e.grid(1,1,(f,p)=>{let x=m*(.36+.3*f),[v,k]=h(x,.0106);e.point(u(v,k,m*(p-.5)*.12),14267754,1)});for(let m=c;m<e.mark().vertex;m++)r[m]=[-1,0];e.grid(5,1,(m,f)=>e.point(u(.01+(m-.5)*.007+.02*f*f,.014*(1-f)+.002,.1+.055*f),11026479,1.05-.2*f))}function _v(e,t,o,n,r){let{sin:i,cos:a}=Math,l=15785138,d=3693920,u=7619623,h=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(h.length-1,32,(c,m,f,p)=>{let[x,v,k]=h[p],M=-c*tt;e.point(me(o+x*a(M),n+v,r+x*i(M)),k,.97+.06*a(M)+.03*i(2*M))}),e.tube(me(o,n+.228,r),me(o,n+.256,r),.015,.019,u),e.blob(o,n+.261,r,.035,.015,.035,u),t(12,12,(c,m)=>{let f=c*tt,p=.052-.032*m+.006*m**12;e.point(me(o-.091-.144*m+.69*p*i(f),n+.073+.13*m-.021*i(tt*m)+.73*p*i(f),r+p*a(f)),m>.95?d:l,.98+.04*i(f))}),e.tube(me(o-.235,n+.203,r),me(o-.237,n+.205,r),.019,.019,3944484),t(28,8,(c,m)=>{let f=Math.PI*m,p=-tt*c,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(me(o+a(p)*v,n+.15+(.209+v*i(p))*i(f),r+(.132+v*i(p))*a(f)),x?u:d,.95+.12*i(p))});for(let c of[-1,1])e.tube(me(o,n+.15,r+c*.131),me(o,n+.15,r+c*.143),.0115,.0095,d,8,!1)}var{sin:Ft,cos:no,PI:Do,min:Hi,max:Ac,abs:Tc}=Math,hn=Do*2,sr=(e,t,o)=>new Q(e,t,o),Bi=(e,t,o)=>e+(t-e)*o,Li=3,Rc=4,Av=5,hd=6,_c=7,Lc={r:.24,rim:.375,lid:.05,stakes:28,rows:29},ir=e=>{let t=e/Lc.rim;return Bi(.176,.214,t)+.064*Ft(Do*Hi(1,t**.8))**.9-.006};function Lv(e){let t=[],o=(d,u)=>{let h=0;for(let c=1.2;c<2.2;c+=.1)h=Ac(h,mn(d,u*c)*Ft(c));return u*h};for(let[d,u,h,c]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([o(d,u),d,u,.5*(to(d*9)-.5),h,c]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Bo+.03,.2,1,u,6]);let{f:n,r,halfF:i,halfR:a}=ft,l=.022;for(let[d,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[n-i-l,r+d*a,1,.2,h,7]:u===1?[n+d*i,r-a-l,.2,1,h,7]:[n+d*i,r+a+l,.1,-1,h,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*no(d),e.creel.r+.205*Ft(d),no(d),Ft(d),u,7]);return t}function Hv(e,t=()=>e.creel.y){let o=Yr(),n=e.log.pitch,r=sr(0,Ft(n),no(n)),i=sr(0,no(n),-Ft(n)),a=sr(0,e.log.axisY,0),l=(w,s,z)=>{let E=a.clone().addScaledVector(r,w).addScaledVector(i,z*no(s));return E.x+=z*Ft(s),[E.x,E.y,E.z]},d=e.creel,u=sr(no(d.yaw),Math.tan(d.tiltF),Ft(d.yaw)).normalize(),h=sr(-Ft(d.yaw),Math.tan(d.tiltR),no(d.yaw)).normalize(),c=h.clone().cross(u).normalize(),m=u.clone().cross(c).normalize(),f=m.clone().cross(c),p=(w,s,z)=>{let E=sr(d.f,d.y,d.r).addScaledVector(m,s*no(w)).addScaledVector(c,z).addScaledVector(f,s*Ft(w));return[E.x,E.y,E.z]},x=Math.atan2(-f.x*.85-f.z*-.3,-m.x*.85-m.z*-.3),v=w=>{od(o,l,w),w&&(nd(o,[.265,-.61],t),rd(o,Lv(e),t)),ad(o,e,w);let{rim:s,stakes:z,rows:E}=Lc;o.id=0,o.net(w?6:3,w?28:12,(T,_)=>{let B=Bi(.004,s,_);o.put(p(-T*hn,ir(B)-.0085,B),T,_,w?Av:Li+.5)});let S=T=>s+.01+Lc.lid*(1-(T/.222)**2);if(!w)o.net(3,12,(T,_)=>{let B=.226*(1-_);o.put(p(-T*hn,B,S(B)),T,_,Li+.5)});else{let T=(s-.016)/E,_=2,B=2,D=(R,L,C,P,V,Z)=>{o.id=R,o.net(_,P,(X,re)=>{let te=X*hn,q=no(Do*(z*X+R)),ne=(re-.5)*Do,[Y,ee,W,J]=C,O=Z*q;o.put(p(-te,Y(ee)+(W?O+.0052*no(ne):V*Ft(ne)*.5),ee+(W?Ft(ne)*V*.56:0)+(W?0:O+.005*no(ne))),X*Y(ee)*hn,re,Li+.49*(.5+.5*q))})};for(let R=0;R<E;R++)D(R,0,[ir,.01+T*(R+.5),1,0],z*B,T,.0042);for(let R=0;R<z;R++){let L=-R/z*hn;o.id=R,o.cord(Array.from({length:6},(C,P)=>{let V=.004+(s-.004)*P/5;return p(L,ir(V),V)}),.004,Rc,4)}for(let[R,L,C,P]of[[ir(s)-.001,s+.001,.0068,15],[.224,s+.014,.0056,14]])for(let V=0;V<3;V++)o.id=40+V,o.cord(Array.from({length:57},(Z,X)=>{let re=X/56*hn,te=re*P+V*hn/3;return p(-re,R+C*.72*no(te),L+C*.72*Ft(te))}),C*.78,Rc,3);for(let R=0;R<12;R++){let L=.216-R*.0172;o.id=60+R,o.net(2,z*B,(C,P)=>{let V=C*hn,Z=no(Do*(z*C+R)),X=(P-.5)*Do,re=Ac(.002,L+Ft(X)*.0098);o.put(p(V,re,S(L)+.0034*Z*Hi(1,L/.06)+.0046*no(X)+(L-re)*.3),C*L*hn,P,Li+.49*(.5+.5*Z))})}for(let R=0;R<2;R++)o.id=80+R,o.cord(Array.from({length:33},(L,C)=>{let P=C/32,V=.01+.056*Ft(Do*P)**.62,Z=(P-.5)*.17,X=P*26+R*Do,re=x+Do/2,te=.0052*no(X),q=S(Tc(Z))-.008+V+.0052*Ft(X);return p(re+Math.atan2(te,Z),Math.hypot(Z,te),q)}),.0052,Rc,5);let H=(R,L,C,P)=>{o.id=P;let V=R.length-1,Z=0,X=R.map(re=>sr(...re));o.net(V,5,(re,te,q,ne)=>{let Y=X[Hi(V,ne+1)].clone().sub(X[Ac(0,ne-1)]).normalize(),ee=sr(d.f,d.y+.2,d.r),W=X[ne].clone().sub(ee);W.addScaledVector(Y,-W.dot(Y)).normalize();let J=Y.clone().cross(W);!q&&ne&&(Z+=X[ne].distanceTo(X[ne-1]));let[O,K]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][q],N=X[ne].clone().addScaledVector(J,O*L).addScaledVector(W,K);o.put([N.x,N.y,N.z],Z,O,C)})},A=[];for(let R=0;R<=26;R++){let L=Bi(-.222,.222,R/26);A.push(p(L<0?x+Do:x,Tc(L),S(Tc(L))+.0105))}for(let R of[-.017,0,.02,.045,.073,.099,.121]){let L=s-R;A.push(p(x,ir(Hi(L,s))+(R<.005?.015:.0118)+(R>.11?.003:0),L))}H(A,.0135,hd,0);{let R=s-.063,L=ir(R)+.015,C=.0205/L,P=[[-C,-.0125],[C,-.0125],[C,.0125],[-C,.0125],[-C,-.0125]];o.id=0,o.cord(P.map(([V,Z])=>p(x+V,L,R+Z)),.0021,_c,6),o.cord([[-C*.1,.0125],[0,0],[C*.05,-.014]].map(([V,Z])=>p(x+V,L+.0022,R+Z)),.0014,_c,5)}H(Array.from({length:41},(R,L)=>{let C=L/40,P=x+Bi(-1.62,1.5,C),V=s-.017-.225*Ft(Do*C)**.75-.018*C;return p(P,ir(V)+.011+.006*Ft(Do*C),V)}),.0125,hd,1);for(let[R,L]of[[x-1.62,s-.017],[x+1.5,s-.035]])o.id=1,o.cord(Array.from({length:17},(C,P)=>{let V=P/16*hn;return p(R+no(V)*.0165/.22,ir(L)+.0125,L+Ft(V)*.0165)}),.0023,_c,6)}};v(!0);let k=o.index.length;v(!1);let M=o.mesh("","",null,"","").geometry,y=M.attributes.made,g=M.attributes.normal;for(let w=0;w<y.count;w++)y.getZ(w)>=us&&g.setXYZ(w,.46,.8,.39);let b=M.index.array;return{geometry:M,near:new be(b.slice(0,k),1),far:new be(b.slice(k),1)}}var Bv=` if (made.z > ${yc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function vd(e,t,o,n,r={value:0}){let{geometry:i,near:a,far:l}=Hv(t,n),d=new Et({side:Ze,fog:!0});i.setIndex(a),d.name="log-and-creel",o(d);let u=d.onBeforeCompile,h=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(m,f)=>{u.call(d,m,f),m.uniforms.uTuftTime=r,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Bv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Dv+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>h()+"|log-and-creel";let c=new He(i,d);return c.name="The log and the creel",c.position.set(e.x,0,e.z),c.castShadow=!0,c.receiveShadow=!1,c.userData.lod={near:a,far:l,on:"near"},c}var Dv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${sd}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Cv=e=>.8*Math.min(1,5/Math.max(e,.1)),Je={x:42.45,z:-12.6},vn={x0:Je.x-4.5,x1:Je.x+9.5,z0:Je.z-12,z1:Je.z+12},Di=Zo.log.len/2,Zt={f:.42,r:.32,w:.28},ba={f:2.6,r:.15,w:.45},vs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Pv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Je.x.toFixed(3)}, ${Je.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Di).toFixed(3)}), vec2(0.0, ${Di.toFixed(3)})) - ${(Zo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${vs(En.creel)}), dKit = length(q - ${vs(En.kit)});
  float dPath = stationSeg(q, vec2(${Zt.f}, 0.0), vec2(${ba.f}, ${ba.r})) - ${ba.w};
  vec2 rug = abs(q - ${vs(ft)}) - vec2(${ft.halfF}, ${ft.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Zt.f}, ${-Zt.r}), vec2(${Zt.f}, ${Zt.r})) - ${Zt.w},
              min(dRug,min(dCreel - ${(Zo.creel.w/2+.02).toFixed(3)}, dKit - ${(Zo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,Rr=(e,t,o,n,r,i)=>{let a=r-o,l=i-n,d=Math.max(0,Math.min(1,((e-o)*a+(t-n)*l)/(a*a+l*l)));return Math.hypot(e-o-a*d,t-n-l*d)};function Ci(e,t){let o=e-Je.x,n=t-Je.z,r=Rr(o,n,0,-Di,0,Di)-Zo.log.r-.04,i=Math.hypot(o-En.creel.f,n-En.creel.r),a=Math.hypot(o-En.kit.f,n-En.kit.r),l=Math.max(Math.abs(o-ft.f)-ft.halfF,Math.abs(n-ft.r)-ft.halfR),d=Rr(o,n,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w;return{things:Math.min(r,i-Zo.creel.w/2-.02,l),feet:d,edge:Math.min(r-.75,Rr(o,n,Zt.f,0,ba.f,ba.r)-ba.w,i-.6,a-.8,l-.28,Rr(o,n,-2.55,.32,-.08,.58)-.24)}}function Wv(e,t){let o=Rr(e,t,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w,n=Rr(e,t,-.21,.55,2.3,-.09)-.18,r=Rr(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(o,n,r)+.08)/.5)))}var Fv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",xd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",gd="// STATION_ROOT_SCALE";function yd({scene:e,light:t,water:o=.02,time:n={value:0}}){let r=(b,w,s)=>new Q(Je.x+b,w,Je.z+s),i=[],l=Math.ceil((vn.x1-vn.x0)/.5),d=Math.ceil((vn.z1-vn.z0)/.5),u=Array.from({length:l*d},()=>[]),h=(b,w)=>[Math.floor((b-vn.x0)/.5),Math.floor((w-vn.z0)/.5)];function c(b){let w=b.geometry.attributes.position,s=b.geometry.index;if(!w)return;b.updateWorldMatrix(!0,!1);let z=[new Q,new Q,new Q],E=s?s.count:w.count;for(let S=0;S<E;S+=3){for(let P=0;P<3;P++)z[P].fromBufferAttribute(w,s?s.getX(S+P):S+P).applyMatrix4(b.matrixWorld);let T=Math.min(z[0].x,z[1].x,z[2].x),_=Math.max(z[0].x,z[1].x,z[2].x),B=Math.min(z[0].z,z[1].z,z[2].z),D=Math.max(z[0].z,z[1].z,z[2].z);if(_<vn.x0||T>vn.x1||D<vn.z0||B>vn.z1)continue;let H=i.length;i.push(z.map(P=>[P.x,P.y,P.z]));let[A,R]=h(T,B),[L,C]=h(_,D);for(let P=Math.max(0,A);P<=Math.min(l-1,L);P++)for(let V=Math.max(0,R);V<=Math.min(d-1,C);V++)u[V*l+P].push(H)}}function m(b,w,s=!1){let[z,E]=h(b,w);if(z<0||E<0||z>=l||E>=d)return s?o:null;let S=-1/0,T=1/0,_=o;for(let B of u[E*l+z]){let[D,H,A]=i[B],R=(H[2]-A[2])*(D[0]-A[0])+(A[0]-H[0])*(D[2]-A[2]);if(Math.abs(R)>1e-12){let L=((H[2]-A[2])*(b-A[0])+(A[0]-H[0])*(w-A[2]))/R,C=((A[2]-D[2])*(b-A[0])+(D[0]-A[0])*(w-A[2]))/R,P=1-L-C;L>=-1e-6&&C>=-1e-6&&P>=-1e-6&&(S=Math.max(S,L*D[1]+C*H[1]+P*A[1]))}if(s)for(let L of i[B]){let C=(L[0]-b)**2+(L[2]-w)**2;C<T&&(T=C,_=L[1])}}return S>-1/0?S:s?_:null}let f=(b,w)=>m(b,w,!0),p=(b,w=16777215)=>{let s=new Et({map:b,color:w,side:Ze,fog:!0});return t(s),s},x=(b,w)=>{let s=[],z=[],E=[],S=[],T=new Q,_=new jr;for(let A of w)A.updateMatrixWorld(!0),A.traverse(R=>{if(!R.isMesh)return;let{position:L,normal:C,color:P}=R.geometry.attributes,V=s.length/3,Z=R.material.color;_.getNormalMatrix(R.matrixWorld);for(let X=0;X<L.count;X++)s.push(...T.fromBufferAttribute(L,X).applyMatrix4(R.matrixWorld)),z.push(...T.fromBufferAttribute(C,X).applyMatrix3(_).normalize()),E.push(Z.r*(P?P.getX(X):1),Z.g*(P?P.getY(X):1),Z.b*(P?P.getZ(X):1));for(let X of R.geometry.index.array)S.push(V+X);R.geometry.dispose()});let B=new Qe;B.setIndex(S),B.setAttribute("position",new $e(s,3)),B.setAttribute("normal",new $e(z,3)),B.setAttribute("color",new $e(E,3));let D=p(null);D.vertexColors=!0;let H=new He(B,D);return H.name=b,H},v=new Lo;v.name="fishing_station";async function k(){if(!i.length)return console.warn("station: no turf sampled round the seat"),null;let b=ff((R,L)=>f(Je.x+R,Je.z+L),o);v.add(g.seat=vd(Je,b,t,(R,L)=>f(Je.x+R,Je.z+L),n));let w=mf(g.finish);w.draw((R,L)=>{let C=b.rod.at(R);return L.set(Je.x+C.f,C.y,Je.z+C.r)});let s=[[.1,.03],...uf.map(R=>[R,df(R)+.004])].map(([R,L])=>{let C=b.rod.at(R);return r(C.f,C.y-L,C.r)}),z=new A1(new Qe().setFromPoints([...s,...b.line.pts.map(R=>r(R.f,R.y,R.r))]),new _1({color:15920868,transparent:!0,opacity:.8,fog:!0})),E=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),S=new Q;z.onBeforeRender=(R,L,C)=>{z.material.opacity=Cv(S.setFromMatrixPosition(C.matrixWorld).distanceTo(E))};let T=new He(lf(12),new Et({color:16777215})),_=b.line.pts[1];T.scale.setScalar(K0),T.position.copy(r(_.f,_.y-cf*K0,_.r));let B=w.group.children[0];w.group.remove(B);let D=x("rod_fittings",[w.group,T]);for(let R of[B,D])R.castShadow=!0;B.frustumCulled=!0,v.add(B,D,z),g.resting=[B,D,z];let H=[],A=[];for(let R of i){let L=R.map(C=>Wv(C[0]-Je.x,C[2]-Je.z));if(!(Math.max(...L)<.01&&!R.some(C=>Math.abs(C[0]-Je.x)<2.2&&Math.abs(C[2]-Je.z)<2.1)))for(let C=0;C<3;C++)H.push(R[C][0],R[C][1]+.012,R[C][2]),A.push(L[C])}if(H.length){let R=new Qe;R.setAttribute("position",new $e(H,3)),R.setAttribute("aWorn",new $e(A,1)),R.computeVertexNormals();let L=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(L);let C=L.onBeforeCompile,P=L.customProgramCacheKey.bind(L);L.onBeforeCompile=(Z,X)=>{C.call(L,Z,X),Z.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz; vWornUp = position.y;`),Z.fragmentShader=`varying float vWorn, vWornUp; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+Z.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Je.x},${Je.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${vs(ft)}) - vec2(${ft.halfF},${ft.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${vs(En.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},L.customProgramCacheKey=()=>P()+"|worn";let V=new He(R,L);V.renderOrder=1,v.add(V)}return g.picnic=pd(Je,f,b,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-f(Je.x,Je.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${i.length} turf triangles`),b}function M(b,w=()=>null){let s=0,z=(S,T)=>{if(!S||S.userData.station)return;S.userData.station=!0;let _=S.onBeforeCompile,B=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(D,H)=>{_.call(S,D,H);for(let[A,R]of T){if(!D.vertexShader.includes(A)){console.warn("station: meadow anchor missing in",S.name||S.type,A);continue}D.vertexShader=D.vertexShader.replace(A,A+R)}D.vertexShader=Pv+D.vertexShader,T[0][0]===gd&&D.fragmentShader?.includes("vEntryRest")&&(D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Je.x}, ${Je.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},S.customProgramCacheKey=()=>B()+"|station",S.needsUpdate=!0,s++},E=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(S=>{if(!S.isMesh)return;let T=S.material?.name||"";if(/blade/i.test(T))for(let _ of[S.material,w(S.material)])z(_,[[gd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Fv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(T)&&(z(S.material,[[xd,E]]),z(S.customDepthMaterial,[[xd,E]]))}),s}let g={finish:{material:b=>new Et({...b,fog:!0}),light:t},sampleGround:c,build:k,clearMeadow:M,ground:f,turfAt:m,group:v,layout:null,resting:[],SEAT:Je,footprint:{...Je,rug:ft,creel:En.creel}};return g}var wd=`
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
`;var{sin:bd,cos:Hc,tan:Nv,abs:Ov,min:Pi,max:Iv}=Math,Mt=(e,t,o)=>new Q(e,t,o),Sa=.3176,Wi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Sd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Hn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},cr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Nt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Bn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},qv=90,Gv=er;function Md(e=Mt(1,1,1),t=!1,o=()=>Nt.foot){let{piece:n,bolt:r,mesh:i}=Jr(e,t,qv),a=Mt(1,0,0),l=Mt(0,Hc(Sa),-bd(Sa));Wi.forEach((c,m)=>n(1+m,Mt(-c.l+.004*m,c.y,c.z),Mt(c.l-.003*m,c.y,c.z),Mt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(f,p,x,v)=>{let k=v>.3?m<2:v<-.3?m>0:!1,M=(p+c.t)/(2*c.t);return(k?1-.72*Pi(1,M*1.8):1)*(p>0?.72:1)}})),Sd.forEach((c,m)=>n(4+m,Mt(-c.l,c.y,c.z),Mt(c.l,c.y,c.z),l,c.w,c.t,{r:.014,rows:m?26:46,dark:(f,p,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let c of[-1,1]){let m=Nv(Sa),f=p=>Mt(c*Hn.x,p,Hn.z0-m*1.013*p);n(c>0?7:8,f(Hn.y[0]),f(Hn.y[1]),a,Hn.w,Hn.t,{rows:14,r:.013,dark:(p,x,v,k,M)=>((Hn.y[0]+Hn.y[1])/2+v*Hc(Sa)<-.1?.72:1)*(M<-.3||M>.3?1:.94)}),n(c>0?9:10,Mt(c*cr.x,cr.y,cr.z[0]),Mt(c*cr.x,cr.y,cr.z[1]),a,cr.w,cr.t,{rows:8,dark:()=>.62}),Nt.z.forEach(([p,x],v)=>{let k=b=>Mt(c*Nt.x,b,p+x*(Nt.from-b)),M=()=>{let b=Nt.foot;for(let w=0;w<4;w++)b=Iv(Nt.foot-.6,Pi(Nt.foot,o(c*Nt.x,p+x*(Nt.from-b))-.05));return b},y=M(),g=k(Nt.top).distanceTo(k(y))/2;n(11+v*2+(c>0?0:1),k(Nt.top),k(y),a,Nt.w,Nt.t,{rows:8,r:.013,dark:(b,w,s)=>.66+.34*Pi(1,(s+g)/.1)})}),n(c>0?15:16,Mt(c*Bn.x,Bn.y,Bn.z[0]),Mt(c*Bn.x,Bn.y,Bn.z[1]),a,Bn.w,Bn.t,{rows:7,r:.01,caps:[0,0],dark:(p,x,v)=>.7+.3*Pi(1,(.2875-Ov(v)-.055)/.05)})}let d=0,u=Mt(0,bd(Sa),Hc(Sa));for(let c of[-1,1]){for(let[m,f]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let p of f)r(Mt(c*(.872+.006*Gv(d)),Wi[m].y+Wi[m].t-4e-4,Wi[m].z+p),Mt(0,1,0),d++);Sd.forEach((m,f)=>{for(let p of f<2?[-.055,.055]:[0])r(Mt(c*Hn.x,m.y,m.z).addScaledVector(l,p).addScaledVector(u,m.t-4e-4),u,d++)});for(let m of[-.288])for(let[f,p]of Nt.z)r(Mt(c*(Nt.x+Nt.w-4e-4),m,f+p*(Nt.from-m)),Mt(c,0,0),d++);for(let m of[-.119,.426])r(Mt(c*(Nt.x+Nt.w-4e-4),Bn.y,m),Mt(c,0,0),d++)}let h=i();return h.computeBoundingSphere(),h.boundingBox=new lt(Mt(-1.081,-.841,-.567),Mt(1.08,.839,.564)).applyMatrix4(new Pe().makeScale(1/e.x,1/e.y,1/e.z)),h}var Ed=ea+`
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
`;function zd(e,t,o,n,r){e.onBeforeCompile=i=>{Object.assign(i.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),i.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),i.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Ed+n+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:_r,sin:Ma,cos:kd,pow:Td,max:xs}=Math;function Rd(e){let t=0;for(let o=0;o<e.count;o++){if(_r(e.getY(o))>.002)continue;let n=e.getX(o),r=e.getZ(o),i=mt.x[n<0?0:1],a=mt.z[r<0?0:1];_r(n-i)>.17||_r(r-a)>.13||(e.setX(o,i+(n<0?.082:-.082)),e.setZ(o,a+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function _d(e,t,o){let a=[],l=[],d=[];function u(p,x,v,k,M){let y=p*e*.5,g=x*o*.5,b=_r(y),w=_r(g),s=.082,z=xs(0,b-e*.5+s),E=xs(0,w-o*.5+s),S=1-s/xs(s,Math.sqrt(z*z+E*E)),T=Math.exp(-10*(y-.034)*(y-.034)),_=Td(xs(0,x),6),B=(Z,X)=>xs(0,1-_r(y-Z)/X),D=_*(.023*B(-.49,.094)+.012*B(-.254,.042)+.027*B(.49,.061)+.009*B(.394,.092)),H=.0029*Ma(17*y+7*g)+.002*Ma(4*y-22*g+.7),A=Td(_r(p),6),R=t*.5-k+H-.007*T-.003*_-D*M,L=.0023*kd(32*y+3*g)+.003*Ma(12*y+7*g),C=y-p*(v+z*S)-p*A*(.006+.008*kd(14*g)+.002*Ma(19*g+R*74)),P=g-x*(v+E*S)-_*(.006+.01*T+L+D*M*.69);a.push(C,R,P);let V=(.94+.027*Ma(16*y+3*x)+.034*Ma(3*y-8*g)+T*.106)*(1-.27*D/.024)*(1+.092*M);return l.push(.52*V,.437*V,.32*V),a.length/3-1}for(let p=0;p<=16;p++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*p/16-1,.034,0,0);!x||!p||(x===1&&p===1||x===36&&p===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let p=0;p<36;p++)h.push(p);for(let p=0;p<16;p++)h.push(p*37+36);for(let p=36;p>0;p--)h.push(592+p);for(let p=16;p>0;p--)h.push(p*37);let c=h;for(let[p,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let k=h.map(M=>u(2*(M%37)/36-1,2*Math.floor(M/37)/16-1,p,x,v));for(let M=0;M<k.length;M++){let y=(M+1)%k.length;d.push(c[M],c[y],k[M],c[y],k[y],k[M])}c=k}let m=u(0,0,0,t,0);for(let p=0;p<c.length;p++)d.push(c[p],c[(p+1)%c.length],m);let f=new Qe;return f.setAttribute("position",new $e(a,3)),f.setAttribute("color",new $e(l,3)),f.setIndex(d),f.computeVertexNormals(),f}function Ad(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=Yo(),n.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Ld=`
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
}`;var Vv=`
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
}`,Uv=`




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
}`;function Fi(e,t,o,n,r,i=null,a=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),a&&(l.uniforms.uTimber=Qn(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+ta+Jn+Ld+Uv+Vv+`varying vec3 vPlank;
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
        }`)),a&&(l.uniforms.uGardenBrush=Yo()),i&&(l.uniforms.uSillFlowerDetail={value:i},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!i+"-"+a}var $v=`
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
`;function Hd(e,t,o,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey.bind(e);e.onBeforeCompile=a=>{r(a),e.isMeshDepthMaterial||su(a),Object.assign(a.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:o,uSillWorldToLocal:{value:n}}),a.vertexShader=$v+a.vertexShader,a.vertexShader=a.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),a.vertexShader=a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>i()+"-sill-wind-v369g"}var Ea=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }
`,Ar=16,en={rect:{value:Array.from({length:Ar},()=>new Rt(0,0,-1,-1))},no:{value:new Float32Array(Ar)},span:{value:Array.from({length:4},()=>new Le(0,0))},kind:{value:new Float32Array(Ar)},n:0},gs=[];function Bd(e,t=!1,o=-3.52,n=1.47){if(en.n>=Ar)return;let r=e.max.x-e.min.x,i=e.max.z-e.min.z,a={rect:null,wall:0,kind:t?1:0,no:en.n++};i<r?(a.rect=[e.min.x,e.min.y,e.max.x,e.max.y],a.wall=e.min.z>o?0:1):(a.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],a.wall=e.min.x<n?2:3),gs.push(a),gs.sort((l,d)=>l.wall-d.wall||l.no-d.no),gs.forEach((l,d)=>{en.rect.value[d].fromArray(l.rect),en.kind.value[d]=l.kind,en.no.value[d]=l.no}),en.span.value.forEach((l,d)=>l.set(gs.filter(u=>u.wall<d).length,gs.filter(u=>u.wall<=d).length))}var Dd=`uniform vec4 uHwOpen[${Ar}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ar}], uHwOpenKind[${Ar}];
`,Cd=`{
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
}`,Pd=`{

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
}`,Fd=`{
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
}`;var{sin:Bc,cos:Dc,PI:jv,floor:Ni}=Math,Kv=[[-1.7015,-3.519],[5.169,-3.519]],Nd=.212,Xv=(e,t,o)=>{let n=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(o,1440662683);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Cc=(e,t,o)=>{let n=Ni(e),r=Ni(t),i=Ni(o),a=c=>c*c*(3-2*c),l=a(e-n),d=a(t-r),u=a(o-i),h=0;for(let c=0;c<8;c++)h+=Xv(n+(c&1),r+(c>>1&1),i+(c>>2))*(c&1?l:1-l)*(c&2?d:1-d)*(c&4?u:1-u);return h-.5},Od=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Nd,.012,0],[9.12,Nd,.012,0]];function Id(e=!1){let t=e?2:5,o=e?2:3,n=e?Od.filter((h,c)=>![1,3,5,8,10,11,13,19].includes(c)):Od,r=4*(t+o),i=[],a=[],l=[];Kv.forEach(([h,c],m)=>{let f=i.length/3,p=m?-.01:.012;n.forEach(([x,v,k,M],y)=>{for(let g=0;g<=r;g++){let b=Ni(g%r/(t+o)),w=g%r%(t+o),s=v-k,z,E;if(w<t)z=v,E=-s+2*s*w/t;else{let L=(w-t)/o*jv/2;z=s+k*Dc(L),E=s+k*Bc(L)}let[S,T]=[[z,E],[-E,z],[-z,-E],[E,-z]][b],_=x>9.15,B=w>=t||w===0?.55:1,D=1+M*(1.5*Cc(S*3.1+7*m,x*2.3,T*3.1+5)+1*Cc(S*9+3,x*7,T*9+11*m))/v*B,H=_?(.008*S/v*(m?1:-1)+.005*T/v)*(v>.3?1:Math.max(0,(v-.215)/.085))*(x>9.2?1:.55)+(v>.25?.01*Cc(S*6,3+m,T*6)-.004:0):0,A=p*(_?-1.3:1);if(S*=D,T*=D,i.push(h+S*Dc(A)-T*Bc(A),x+H,c+T*Dc(A)+S*Bc(A)),a.push(.13+.37*m+(b%2?.22:0)+.24*E,.1+.4*(x-7.7)),!y||g===r)continue;let R=f+y*(r+1)+g;l.push(R-r-1,R,R+1,R-r-1,R+1,R-r)}})});let d=new Qe;d.setAttribute("position",new be(new Float32Array(i),3)),d.setAttribute("uv",new be(new Float32Array(a),2)),d.setIndex(l),d.computeVertexNormals();let u=d.attributes.normal;for(let h=0;h<u.count;h+=r+1){let c=h,m=h+r,f=[u.getX(c)+u.getX(m),u.getY(c)+u.getY(m),u.getZ(c)+u.getZ(m)],p=Math.hypot(...f)||1;for(let x of[c,m])u.setXYZ(x,f[0]/p,f[1]/p,f[2]/p)}return d.setAttribute("color",new be(new Uint8Array(u.count*4).fill(255),4,!0)),d.computeBoundingBox(),d.computeBoundingSphere(),d}var qd=`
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
`;var Gd=Eo.has("house");function Vd(e,t,o,n,r,i,a=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:is.tile,uTrowelOn:is.on,uChimneySun:o,uChimneyLive:i,uChimneyLit:{value:l(a?[103,106,98]:Gd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(a?[43,47,43]:Gd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(a?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Ea+(a?"":qd)+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${a?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${a?"":Fd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+a}var Ud=`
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
`;var To={half:55,near:200,far:700},$d={tan:.012,max:.5},Oi=e=>e.toFixed(4),ys="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",Kd=`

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
 float shK=4096./uShSize.x,texM=${Oi(2*To.half)}/uShSize.x,rFar=${Oi($d.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Oi(To.far-To.near)}*${Oi($d.tan)}/texM;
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
`,fo=tr+ci+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${Kd}vec3 sceneShadeTint(float lit){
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
`,Yv=`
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
`,Zv=`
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
`,jd="vec3(.97815,0.,.20791)",ws=`
#ifdef SHADE_AT_POINTS
${tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${Kd}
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
`;function Co(e,t,o,n,{wind:r=!1,turf:i=!1,glass:a=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:h=!1,skim:c=!1,trim:m=!1,leafy:f=!1,low:p=!1,houseCentre:x=null,bank:v=null,ground:k=null}={}){let M=!!e.userData.glints,y=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{y(b),(i||d||m)&&(b.uniforms.uGardenBrush=Yo()),l&&(b.uniforms.uLimeTile=Zr.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m&&(b.uniforms.uHouseCentre={value:x},b.uniforms.uTimber=Qn()),i&&k&&Object.assign(b.uniforms,k.uniforms),i&&k&&v&&Object.assign(b.uniforms,{uSea:v.level,uBankTime:v.time});let w=c&&v;w&&Object.assign(b.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let s=i&&k&&!r;b.vertexShader=(s?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ys+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${s?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||c)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),d&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+Yv+Zv+ku+b.fragmentShader,b.uniforms.uBarkTile=ss.tile,b.uniforms.uBarkOn=ss.on);let z=i&&k?`uniform mat4 uShMatrix;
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
`:"",E=c?`uniform mat4 uShMatrix;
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
   ${i||d||f||M?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${i&&k?"apronShadow(vSceneGround)":c?"timberShadow()":d||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${i?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${i&&k?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${i&&k&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
        outgoingLight=mix(outgoingLight,cushion.rgb*(.62+4.2*min(under,.30)),cushion.a*beside*.90); }
      outgoingLight *= mix(1.,(.46+.80*f)*sceneShadowContrast(f),uSceneLive);

      vec3 look=normalize(vSceneWorld-cameraPosition), skin=normalize(vSceneNormal); if(dot(skin,look)>0.)skin=-skin;
      float graze=1.-min(1.,-dot(skin,look)), against=max(0.,dot(look,sceneKey));
      float rim=smoothstep(.58,1.,graze)*smoothstep(-.42,.12,dot(skin,sceneKey))*against*against*mix(.6,1.,sceneVisibility)*(1.-smoothstep(14.,38.,distance(cameraPosition,vSceneWorld)));
      outgoingLight+=rim*(.30+1.2*splitBark.g)*vec3(.74,.37,.10); }`:u?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;
      outgoingLight *= mix(1.,(.80+.28*f)*mix(.86,1.,smoothstep(0.,.85,f)),uSceneLive);

      vec3 look=vSceneWorld-cameraPosition; float away=length(look); look/=away; vec3 toEye=vSceneNormal/max(length(vSceneNormal),1e-4);
      if(dot(toEye,look)>0.)toEye=-toEye;

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${jd})*sign(dot(sceneKey,${jd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:f?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${p?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${p?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${i?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${i?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${i&&k?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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
    ${Eo.has("house")?Pd:""}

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
   ${w?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,T=a?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?Jn+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+di+Ea+li+G1:"")+`
`+fo+(i&&k?zn:"")+(i&&k&&v?J1:"")+(w?Ud:"")+z+E+b.fragmentShader.replace(T,S+T)},e.customProgramCacheKey=()=>g()+"-scene-light-v713b-"+(l?"hw-":"")+(h?"stiff-":"")+(c?"skim-":"")+(f?"leafy-":"")+(p?"low-":"")+(M?"glints-":"")+[r,i,a,l,d,u,m,!!k,!!(i&&k&&v)].join("-"),e.needsUpdate=!0}function Xd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Ii=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Yd=fo.slice(fo.indexOf("vec3 sceneTurfTint("),fo.indexOf("float sceneFacing("));function Zd(e,t,o,n,r){let i=[],a=[],l=[],d=[],u=[-1,1],h=2477,c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function m(f,p){let x=X1(f,p),v=Sf(f,p);if(x>.46||c()+.92*x>1.13*v-.28||oa(f,p,o,n)<.63)return;let k=e(f-.18,p)-e(f+.18,p),M=e(f,p-.18)-e(f,p+.18),y=Math.atan2(M,k),g=y+.8*(c()-.5),b=Math.cos(y),w=Math.sin(y),s=.62+.25*v+.36*c(),z=new Ye(6260064),E=new Ye(13752944).lerp(new Ye(10009956),c());for(let S=0;S<4;S++){let T=g+(S-1.5)*.69+.46*(c()-.5),_=Math.cos(T),B=Math.sin(T),D=(c()-.5)*.11,H=.039+.043*(S%2),A=f-b*H-w*D,R=p-w*H+b*D,L=e(A,R)-.017,C=s*(.094+.097*c()),P=s*(.154+.184*c()),V=s*(.009+.007*c()),Z=(.95+.2*c())*C,X=Math.min(.57,Math.sqrt(2.2*Z)),re=E.clone().multiplyScalar(.85+.32*c()),te=z.clone().lerp(re,.26),q=z.clone().lerp(re,.61),ne=i.length/3,Y=S%2?.6:-.6,ee=(W,J,O,K,N)=>{let $=O+Y*W*(1-N)*.28;i.push(A+_*W-B*$,L+J+Y*O,R+B*W+_*$);let U=O<0?.89:1.06;a.push(K.r*U,K.g*U,K.b),l.push(A,L,R,N*X)};for(let W of u)ee(0,0,W*V*.12,z,0);for(let W of u)ee(.23*P,.41*C,W*V*.89,te,.33);for(let W of u)ee(.56*P,.755*C,W*V*.53,q,.66);ee(P,Z,0,re,1);for(let W=ne;W<ne+4;W+=2)d.push(W,W+2,W+1,W+1,W+2,W+3);d.push(ne+4,ne+6,ne+5)}}if(r){let{N:f,x0:p,z0:x,cw:v,ch:k,h:M}=r,y=.0225;for(let g=0;g<f-1;g++)for(let b=0;b<f-1;b++){let w=b+f*g,s=M[w],z=M[w+1],E=M[w+f],S=p+(b+.5)*v,T=x+(g+.5)*k;s<y!=z<y&&m(S+v*(y-s)/(z-s),T),s<y!=E<y&&m(S,T+k*(y-s)/(E-s))}}return bs(i,a,l,d,t,"path_grass")}function bs(e,t,o,n,r,i,a=null){let l=new Qe;l.setAttribute("position",new $e(e,3)),l.setAttribute("color",new $e(t,3)),l.setAttribute("baseAndT",new $e(o,4)),l.setIndex(n);let d=new Float32Array(e.length);for(let c=1;c<d.length;c+=3)d[c]=1;l.setAttribute("normal",new be(d,3));let u=new Et({side:Ze,vertexColors:!0});u.customProgramCacheKey=()=>a?"verge-near-"+a:"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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

    `)};let h=new He(l,u);return h.name=i,h}var{sin:Dn,cos:Lr,PI:Qd,hypot:Qv,sqrt:Jv}=Math,Pc=2*Qd,e5=[9,17],t5=[6,18],o5=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function n5([e,t,o,n]){let r=e?gf:xf,i=Math.min(r.length-2,Math.floor(t*(r.length-1))),a=r[i],l=r[i+1],d=Qv(l[0]-a[0],l[1]-a[1])||1,u=o*(pf(t*18,e)*.92+.2+n);return[a[0]-(l[1]-a[1])/d*u,a[1]+(l[0]-a[0])/d*u]}var Wc=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Jd(e,t,o=()=>!1,n=!1){let r=764,i=()=>{r=r+1831565813|0;let p=Math.imul(r^r>>>15,1|r);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296},a=[],l=[],d=[],u=[],h=(p,x,v,k,M,y)=>(a.push(p,x,v),l.push(...k),d.push(...M,y),a.length/3-1),c=0,m=0;for(let p of o5){let[x,v]=n5(p),k=p[4],M=Math.round(k*k*(n?520:1050));for(let y=0;y<M;y++){let g=Jv((y+.5)/M),b=y*2.39996+.5*i(),w=1+.22*Dn(3*b+x)+.12*Dn(5*b+v),s=x+k*g*w*Lr(b)*1.2,z=v+k*g*w*Dn(b),E=e(s,z);if(E==null||E<.1||o(s,z,.06))continue;let S=g<.8&&i()<.035,T=(S?.17:.026+.105*(1-g*g))*(.8+.4*i()),_=[s,E,z],B=i()*Pc,D=.86+.28*i(),H=i()<.1?1:0,A=.035*Lr(B),R=.035*Dn(B),L=s+A,C=E+T,P=z+R,V=h(s-.0022*Dn(B),E-.01,z+.0022*Lr(B),[.05,.11,.035],_,0),Z=h(s+.0022*Dn(B),E-.01,z-.0022*Lr(B),[.05,.11,.035],_,0),X=h(L,C,P,[.17,.3,.09],_,.5);if(u.push(V,Z,X),S){m++;let ee=.0125,W=3,J=7,O=a.length/3;for(let K=0;K<=W;K++)for(let N=0;N<J;N++){let $=K/W*Qd*.92,U=N/J*Pc+K*.45,F=ee*Dn($+.06)*(1+.2*((N+K)%2)),j=K/W;h(L+F*Lr(U),C+ee*(1-Lr($))-.004,P+F*Dn(U),[.52+.28*j,.42+.32*j,.36+.26*j],_,.5)}for(let K=0;K<W;K++)for(let N=0;N<J;N++){let $=O+K*J+N,U=O+K*J+(N+1)%J;u.push($,U,$+J,U,U+J,$+J)}continue}c++;let re=(.036+.017*i())*(1-.18*g),te=.1+.22*i(),q=[.115*D,.285*D,.08*D],ne=[(.205+.07*H)*D,.425*D,(.11-.02*H)*D],Y=[.4*D,.56*D,.25*D];for(let ee=0;ee<3;ee++){let W=B+ee/3*Pc+.12*(i()-.5),J=Lr(W),O=Dn(W),K=(U,F,j,oe)=>h(L+re*(J*F-O*U),C+re*j,P+re*(O*F+J*U),oe,_,.5),N=a.length/3,$=K(0,.52,te*.52-.1,Y);for(let[U,F]of Wc)K(U,F,te*F+.22*Math.abs(U)-.16*F*F,F<.05?q:ne);for(let U=0;U<Wc.length;U++)u.push($,N+1+U,N+1+(U+1)%Wc.length)}}}let f=bs(a,l,d,u,t,"path_clover",n?t5:e5);return f.userData.leaves=c,f.userData.heads=m,f}var fr={x:-7.86,z:-19.78,half:[.622,2.778]};function r5(e,t){let o=e-fr.x,n=t-fr.z;return Math.hypot(Ui(0,dr(.849*o+.529*n)-fr.half[0]),Ui(0,dr(.529*o-.849*n)-fr.half[1]))}function a5(e,t,o){let n=r5(e,t),r=ur(1,Ui(0,(o-.036)/.014));if(n<.01||n>.72||!r)return 0;for(let[i,a]of yf)if((e-i)**2+(t-a)**2<.52**2)return 0;return r*(.8+.2*ur(1,n/.45))}var{min:ur,max:Ui,abs:dr,sin:Hr,cos:lr,sqrt:qi,PI:Gi}=Math,s5=.62;function em(e,t){return dr(e-kn.x)<kn.w/2+.2&&t>0||dr(e-1.466)<1.16&&t<-7?0:t>0&&ur(dr(e+1.921),dr(e-5.838))<.62?.55:1}var Vi=[new Ye(6063680),new Ye(10011234)],Fc=[new Ye(7310652),new Ye(11979872)],i5=[new Ye(6457918),new Ye(9942611)],c5=[new Ye(9075524),new Ye(15519882)],l5=[28,44];function Nc(e,t){let o=[],n=[],r=[],i=[],a=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function l(u,h,c,m,f,p,x,v,[k,M],y){let g=o.length/3,b=-f,w=m,s=.86+.28*a(),z=(T,_)=>{let B=v*T*T,D=x*_*(T<.01?.45:1),H=k.clone().lerp(M,T**1.2);o.push(u+m*B+b*D,h+p*T*(1-.13*T*v/p),c+f*B+w*D);let A=s*(_<0?.9:1.05)*(.78+.22*ur(1,T*2.4));n.push(H.r*A,H.g*A,H.b*A),r.push(u,h,c,T*y)},E=t?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[T,_]of E)z(T,-_),z(T,_);z(1,0);let S=g+E.length*2-2;for(let T=g;T<S;T+=2)i.push(T,T+2,T+1,T+1,T+2,T+3);i.push(S,S+2,S+1)}return{rand:a,blade:l,sown:(u,h)=>{let c=bs(o,n,r,i,u,h,t?l5:null),m=c.geometry.index;return c.userData.lod={near:m,far:new be(new m.array.constructor(0),1),on:"near"},c}}}function tm(e,t,o,n=!1,r=!1,i=[]){let a=new Pe().fromArray(o).invert(),l=new Q,d=new Q,{rand:u,blade:h,sown:c}=Nc(4127,n),{x:[m,f],z:[p,x]}=mt;for(let[v,k,M,y,g,b,w]of[[m,x,1,0,0,1,f-m],[m,p,1,0,0,-1,f-m],[m,p,0,1,-1,0,x-p],[f,p,0,1,1,0,x-p]])for(let s=-.04;s<w+.04;s+=.06+.085*u()){let z=.5+.5*Hr(s*2.1+v*3+k)*lr(s*.83+k*2+1),E=.015+.1*u()*u(),S=v+M*s+g*E,T=k+y*s+b*E,_=em(S,T),B=u()>.34+.8*z,D=u()<.13,H=u()<.1,A=u();if(!_)continue;l.set(S,0,T).applyMatrix4(a);let R=e(l.x,l.z)+X0(l.x,e(l.x,l.z),l.z,o)-.03,L=B?.1+.07*u():_*(.17+.28*z*(.45+.55*u())),C=n||B?3:D?4:5;for(let P=0;P<C;P++){let V=((P+.5)/C-.5)*Gi*.92+(u()-.5)*.35,Z=g*lr(V)+M*Hr(V),X=b*lr(V)+y*Hr(V);d.set(Z,0,X).transformDirection(a);let re=H&&P===1,te=L*(re?1.45:.62+.55*u())*(D?.62:1),q=re?.0045:D?.03+.014*u():.014+.013*u();h(l.x+(u()-.5)*.05*d.z,R,l.z-(u()-.5)*.05*d.x,d.x,d.z,te,q*(n?D?.8:1.25:1),te*(re?.22:D?.95:.34+.5*u()),re?c5:A+.3*u()>.58?Fc:Vi,ur(.42,qi(Ui(.02,te))*.62))}}for(let[v,k,M,y,g,b,w]of[[m,x,1,0,0,1,f-m],[m,p,1,0,0,-1,f-m],[m,p,0,1,-1,0,x-p],[f,p,0,1,1,0,x-p]]){let s=Math.round(w*(n?30:34));for(let z=0;z<s;z++){let E=-.5+(w+1)*u(),S=.1+s5*u(),T=v+M*E+g*S,_=k+y*E+b*S,B=2*Gi*u(),D=u(),H=u(),A=u();if(!em(T,_)||b>0&&dr(T-kn.x)<kn.w/2+.4+.5*S||b<0&&dr(T-1.466)<1.3)continue;l.set(T,0,_).applyMatrix4(a);let R=e(l.x,l.z),L=R+X0(l.x,R,l.z,o)-.03,C=(.13+.17*H)*(.7+.55*S);d.set(lr(B),0,Hr(B)),h(l.x,L,l.z,d.x,d.z,C,(.015+.014*H)*(n?1.4:1),C*(.25+.45*A),D>.55?Fc:Vi,ur(.42,qi(C)*.62))}}if(r)for(let v=0,k=n?2600:4200;v<k;v++){let M=(2*u()-1)*(fr.half[0]+.8),y=(2*u()-1)*(fr.half[1]+.8),g=fr.x+.849*M+.529*y,b=fr.z+.529*M-.849*y,w=2*Gi*u(),s=u(),z=u(),E=u(),S=e(g,b),T=a5(g,b,S);if(!T)continue;let _=T*(.12+.15*z);h(g,S-.012,b,lr(w),Hr(w),_,(.0075+.0075*z)*(n?1.5:1),_*(.25+.5*E),s>.5?i5:Vi,ur(.42,qi(_)*.62))}for(let[v,,k]of i)for(let M=0,y=n?30:46;M<y;M++){let g=2*Gi*(M+u())/y,b=.08+.115*u()*u(),w=v+b*lr(g),s=k+b*Hr(g),z=(.07+.12*u())*(1.1-1.6*(b-.08))*(.88+.24*lr(g-3.6)),E=u();h(w,e(w,s)-.03,s,lr(g+.5*(u()-.5)),Hr(g+.5*(u()-.5)),z,(.004+.004*u())*(n?1.25:1),z*(.22+.5*u()),E>.55?Fc:Vi,ur(.42,qi(z)*.62))}return c(t,"wall_grass")}var nm=e=>[[8826192,13886588],[8102990,11850088]].map(([t,o])=>[new Ye(t).multiplyScalar(1+.5*e),new Ye(o).multiplyScalar(1+.7*e)]),f5=nm(1),u5=nm(.12),{min:om,max:Oc,sin:d5,cos:m5,sqrt:p5,PI:h5}=Math,za={f:[-3.1,3.2],r:[-3.2,2.6]};function v5(e,t,o){let{things:n,feet:r,edge:i}=Ci(e,t),a=om(1,Oc(0,(o-.07)/.1));return n<.015||i>.16||!a?0:a*(.66+.34*om(1,Oc(0,(i+.3)/.55)))*(r<0?.55:1)}function rm(e,t,o=!1){let{rand:n,blade:r,sown:i}=Nc(7841,!0),a=o?12500:24e3;for(let l=0;l<a;l++){let d=Je.x+za.f[0]+(za.f[1]-za.f[0])*n(),u=Je.z+za.r[0]+(za.r[1]-za.r[0])*n(),h=2*h5*n(),c=n(),m=n(),f=n(),p=n(),x=e(d,u),v=x==null?0:v5(d,u,x);if(!v||p>1.1-4*Oc(0,Ci(d,u).edge))continue;let k=v*(.065+.065*m);r(d,x-.006,u,m5(h),d5(h),k,(.004+.0036*m)*(o?1.6:1),k*(.22+.55*f),(Ci(d,u).edge<-.24+.16*p?f5:u5)[c>.45?0:1],.3*p5(k))}return i(t,"camp_grass")}var am=`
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
`;var x5=Eo.has("house"),sm={front:4.24,rear:4.28};function im(e,t,o,n,r,i,a){let l=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:l(o.lit_srgb)},uFrontLit:{value:l(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:l(o.shade_srgb)},uRearShade:{value:l(o.rear_shade_srgb)},uPlasterMedian:{value:l(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:n,uPlasterLive:a,uLimeTile:Zr.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:en.rect,uHwOpenSpan:en.span,uHwOpenNo:en.no,uHwOpenKind:en.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+di+li+Ea+Dd+ta+am+i.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Cd}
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
      ${x5?`{




        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${sm.rear},${sm.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var g5={z:.958,top:4.55},y5={z:.99,top:4.538};function cm({v:e,tri:t,grain:o}){let n=Zn[0],r=(n.x[0]+n.x[1])/2,i=9794382,a=7096885,l=(m,f,p,x,v)=>{t(m,f,p,v),t(m,p,x,v)};function d(m,f,p,x,v,k,M,y,g,b,w=!1){let s=S=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,_])=>{let B=T*v/2,D=_*k/2,H=m(f+B,p+D,x+S);return H.uv=w?[D+p,B+f+S,.8]:[B+f,D+p+S,.8],H}),z=s(0),E=s(M);o(S=>S.uv),l(...E,y),l(...z.slice().reverse(),g);for(let S=0;S<4;S++){let T=(S+1)%4;l(z[S],z[T],E[T],E[S],S===2?b:g)}o(null)}function u(m,f){let p=-6.91+.558*f,x=4.218,v=.683*f,k=(z,E=0)=>{let S=.043-E;return[m(p-S,x+E,z),m(p+S,x+E,z),m(p+S,x+.144,z),m(p-S,x+.144,z)]},M=k(.01),y=k(.244),g=k(.25,.005);for(let z of[0,1,3]){let E=(z+1)%4;o(S=>[S.z+v,(z?S.y:S.x)+.59*v,.8]),l(M[z],M[E],y[E],y[z],a),l(y[z],y[E],g[E],g[z],i)}let b=.33*Math.sin(f*2.64);o(z=>{let E=z.x-r-p,S=E/.038+b;return[v+1.6*E,.37*v+.87*(z.y-x)-.016*S*S,.9]});let w=g[0],s=g[3];for(let z=1;z<=4;z++){let E=g[0].clone().lerp(g[1],z/4),S=g[3].clone().lerp(g[2],z/4);l(w,E,S,s,i),w=E,s=S}o(null)}function h(){let m=(f,p,x)=>e(r+f,p,n.hinge[1]+x);for(let f=0;f<23;f++)u(m,f);c(e,g5)}function c(m,{z:f,top:p}){let x=-5.355,v=0;for(;x<8.285;){let k=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),M=p+.006*Math.sin(v*1.73),y=.004*Math.sin(v*3.1+.6);d(m,x+k/2,(M+p-.08)/2,f-.03+y,k+.001,M-p+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=k,v++}d(m,1.465,p-.041,f-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>c((m,f,p)=>e(2.93-m,f,-7.025-p),y5)}}function lm(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),r=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>r&&n>4.3&&e.setY(t,r)}}var Cn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ka={v:.508,height:.056,run:.42};function fm(e){let{position:t,uv:o}=e.attributes,n=e.index,r=new Set,i=new Set;for(let l=0;l<n.count;l+=3){let d=[n.getX(l),n.getX(l+1),n.getX(l+2)],u=d.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&o.getY(h)>.74&&o.getY(h)<.775);d.forEach(h=>(u?r:i).add(h))}let a=0;for(let l of r)if(!i.has(l)){let d=t.getX(l),u=t.getY(l),h=t.getZ(l),c=u+.8167*Math.abs(h+3.5125)-8.057,m=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(l,h*ka.run,ka.v+ka.height*Math.min(1,Math.max(0,m>.9?.5+c*3.2:m*.5))),a++}return{count:a,shared:r.size-a}}function um(e){let{position:t,uv:o}=e.attributes,n=e.index,r=m=>{let f=t.getX(m),p=t.getY(m),x=t.getZ(m);return(f<Cn.x[0]||f>Cn.x[1])&&p>Cn.y[0]&&p<Cn.y[1]&&x>Cn.z[0]&&x<Cn.z[1]},i=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,a=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,l=new Set,d=new Set,u=0,h=0;for(let m=0;m<n.count;m+=3){let f=[n.getX(m),n.getX(m+1),n.getX(m+2)];if(f.every(i)){for(let x=1;x<3;x++)n.setX(m+x,f[0]);u++}if(f.every(a)){for(let x=1;x<3;x++)n.setX(m+x,f[0]);h++}let p=f.every(r)?l:d;f.forEach(x=>p.add(x))}let c=0;for(let m of l)if(!d.has(m)){let f=t.getX(m),p=t.getY(m),x=t.getZ(m);o.setXY(m,(f+x)*ka.run,ka.v+ka.height*(p-Cn.y[0])/(Cn.y[1]-Cn.y[0])),c++}return{count:c,shared:l.size-c,planks:u,ribbons:h}}function dm(e,t,o,n=[],r=!1){let i=(M,y,g)=>new e.Vector3(M,y,g),a=[],l=[],d=[],u=null;function h(M,y,g,b){let w=new e.Color(b);for(let s of[M,y,g])a.push(s.x,s.y,s.z),l.push(w.r,w.g,w.b),u?d.push(...u(s)):d.push(0,0,0)}function c(M,y,g,b){let w=y.clone().sub(M).normalize(),s=w.clone().cross(Math.abs(w.z)<.9?i(0,0,1):i(0,1,0)).normalize(),z=w.clone().cross(s),E=S=>s.clone().multiplyScalar(g*Math.cos(S*Math.PI/3)).addScaledVector(z,g*Math.sin(S*Math.PI/3));for(let S=0;S<6;S++){let T=E(S),_=E(S+1),B=M.clone().add(T),D=y.clone().add(T),H=M.clone().add(_),A=y.clone().add(_);h(B,H,D,b),h(H,A,D,b),h(y,D,A,b)}}function m(M){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(a,3)),y.setAttribute("color",new e.Float32BufferAttribute(l,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=w=>{w.uniforms.uTimber=Qn(),w.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),w.fragmentShader=Jn+`varying vec3 vMill;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let b=new e.Mesh(y,g);return b.name=M,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,o.add(b),b}let f=M=>{let y=M.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},p=0;function x(M,y,g,{door:b,pair:w,wall:s,underEave:z,sunk:E=0}){let S=y/2,T=g/2,_=b?.092:.066,B=[4601385,11045210,7760717,11835493,5589042];function D(L,C,P,V,Z,X,re,te=B){let q=Z/2,ne=Math.min(.011,q*.42),Y=[[-q,X],[-q,re-ne],[-q+ne,re],[q-ne,re],[q,re-ne],[q,X]],ee=++p*.381;function W(K){return Y.map(([N,$])=>{let U=L?M(C+N,P+K,$):M(C+K,P+N,$);return U.boardUV=[K+ee,N+$*.46+ee*.37,1],U})}let J=W((L?-1:1)*V/2),O=W((L?1:-1)*V/2);u=K=>K.boardUV;for(let K=0;K<5;K++)h(J[K],J[K+1],O[K],te[K]),h(O[K],J[K+1],O[K+1],te[K]),K>0&&K<5&&(h(J[0],J[K],J[K+1],6047541),h(O[0],O[K],O[K+1],7559744));u=null}let H=[3615524,7821113,5325358,8874305,4272676],A=S+(b?.006:-.025),R=2*(A+_);for(let L of[-1,1]){let C=L*(A+_/2);D(!0,C,0,g,_,-.028,.053-E),D(!0,L*(A+.008),0,g,.016,.049,.067,H);for(let P of[T-.072,.082-T])c(M(C,P,.05),M(C,P,.058),.007,5193004)}if(z)s==="front"?(D(!1,0,T+.028,R,.056,-.026,.065),p+=2,D(!1,0,T+.064,R+.056,.022,.008,.094,H)):(p+=3,D(!1,0,T+.069,R+.104,.022,.008,.118,H));else{if(D(!1,0,T+.031,R,.062,-.026,.064),D(!1,0,T+.069,R+.044,.018,-.019,.077,H),D(!1,0,T+.095,R+.106,.034,-.025,b?.16:.108),w&&D(!0,0,0,g,.082,-.012,.063),b||w)return;D(!1,0,T+.117,R+.119,.013,.008,.116,H)}for(let L of[-T*.685,T*.67]){let C=A-.011;c(M(C,L-.042,.071),M(C,L+.042,.071),.012,5784622),c(M(C,L+.028,.071),M(C,L+.043,.071),.013,12095838)}if(s==="front"){D(!1,0,-T-.026,R,.055,-.026,.053);return}D(!1,0,-T-.063,R-.071,.072,-.032,.054,H),D(!1,0,-T-.015,R+.102,.049,-.036,.157),D(!1,0,-T-.047,R+.067,.017,.021,.135,H);for(let L of[-1,1]){let C=L*(S-.053),P=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],V=re=>P.map(([te,q])=>M(C+re*.025,te-T,q)),Z=V(-1),X=V(1);for(let re=1;re<Z.length;re++)h(Z[re-1],X[re-1],Z[re],5323305),h(X[re],X[re-1],Z[re],6769974),re>1&&(h(Z[0],Z[re-1],Z[re],5654063),h(X[0],X[re-1],X[re],8480330))}}let v=cm({v:i,tri:h,grain:M=>{u=M}}),k={};for(let M of[...n].sort((y,g)=>f(y).localeCompare(f(g)))){let B=function(H,A,R,L,C){let P=R*.5,V=[[-L,-.003],[-L,C-.005],[-L*.65,C],[L*.65,C],[L,C-.005],[L,-.003]],Z=V.map(([te,q])=>H?_(A+te,-P,q):_(-P,A+te,q)),X=V.map(([te,q])=>H?_(A+te,P,q):_(P,A+te,q)),re=H?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let te=0;te<5;te++)h(Z[te],Z[te+1],X[te],re[te]),h(X[te],Z[te+1],X[te+1],re[te])},y=f(M),g=k[y]??={start:a.length/3,count:0};if(!g.count&&r&&y!=="gable"){y==="front"?v.porch():v.rear();let H=Zn[y==="front"?0:1];x((A,R,L)=>i((H.x[0]+H.x[1])/2+H.side*A,(H.y[0]+H.y[1])/2+R,H.hinge[1]+H.side*L),H.x[1]-H.x[0],H.y[1]-H.y[0],{door:!0,sunk:y==="rear"?.035:0})}let b=M.geometry.boundingBox,w=b.getCenter(i()),s=b.getSize(i()),z=s.z>s.x,E=z?i(Math.sign(w.x-1.47),0,0):i(0,0,Math.sign(w.z+3.52)),S=i(0,1,0).cross(E),T=Math.max(s.x,s.z),_=(H,A,R)=>w.clone().addScaledVector(S,H).addScaledVector(E,R).setY(w.y+A);c(_(-.038,.005,.036),_(.022,.005,.036),.009,6705206),c(_(.018,.005,.036),_(.03,.028,.04),.01,11962696),B(!0,0,.94*s.y,.016*T,.026),B(!1,0,.91*T,.009*s.y,.02);for(let H of[-1,1])B(!0,H*.452*T,.94*s.y,.012*T,.022),B(!1,H*.462*s.y,.92*T,.008*s.y,.023);y==="rear"&&w.y<2.4&&w.x>3?w.x<4.666&&x((H,A,R)=>_(H-T*.5,A,R),2*T,s.y,{pair:!0}):x(_,T,s.y,{wall:y,underEave:!z&&w.y>2.4}),g.count=a.length/3-g.start}a.length&&(m("window_beads").userData.sashRanges=k)}var{sin:tn,cos:Br,PI:xn,min:Ta,max:$i,hypot:mm}=Math,Ic=2*xn,vm=100,xm=200,w5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},et=w5,qc={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},gm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function ym(e,t){let[o,n]=gm(t),r=(u,h,c)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*c],i=[],a=e.count;e.shift=u=>{let h=r(...u);return i.push(h),h};function l(u,h){let c=e.index.length,m=r(...u);h();let f=0;for(let p=c;p<e.index.length;p+=3){let[x,v,k]=[0,1,2].map(M=>i[e.index[p+M]-a].map((y,g)=>y-m[g]));f+=x[0]*(v[1]*k[2]-v[2]*k[1])+x[1]*(v[2]*k[0]-v[0]*k[2])+x[2]*(v[0]*k[1]-v[1]*k[0])}if(f<0)for(let p=c;p<e.index.length;p+=3){let x=e.index[p+1];e.index[p+1]=e.index[p+2],e.index[p+2]=x}}function d(u,[h,c],m,f,{r:p=.005,id:x=1,kind:v=et.wood,edges:k=[v,v],rows:M=4,dip:y=0,ends:g=!0}={}){let b=(m[0]+m[1])/2,w=(m[1]-m[0])/2,s=(h+c)/2,z=(D,H)=>y&&H>b?y*$i(0,1-((D-s)/(.4*(c-h)))**2)**2:0,E=(D,H,A)=>{let R=H-z(D,H);return u==="y"?[H,D,A]:[D,R,A]},S=p>0,T=S?[[[m[0]+p,f[1]],[m[1]-p,f[1]],v],[[m[1]-p,f[1]],[m[1],f[1]-p],et.arris],[[m[1],f[1]-p],[m[1],f[0]+p],k[1]],[[m[1],f[0]+p],[m[1]-p,f[0]],et.arris],[[m[1]-p,f[0]],[m[0]+p,f[0]],v],[[m[0]+p,f[0]],[m[0],f[0]+p],et.arris],[[m[0],f[0]+p],[m[0],f[1]-p],k[0]],[[m[0],f[1]-p],[m[0]+p,f[1]],et.arris]]:[[[m[0],f[1]],[m[1],f[1]],v],[[m[1],f[1]],[m[1],f[0]],k[1]],[[m[1],f[0]],[m[0],f[0]],v],[[m[0],f[0]],[m[0],f[1]],k[0]]],_=([D,H])=>[Ta(m[1]-p,$i(m[0]+p,D)),Ta(f[1]-p,$i(f[0]+p,H))],B=S?[[h,h+p,1,0],[h+p,c-p,M],[c-p,c,1,1]]:[[h,c,M]];e.id=x,l(E(s,b,(f[0]+f[1])/2),()=>{for(let[D,H,A]of T)for(let[R,L,C,P]of B)e.net(C,1,(V,Z)=>{let X=[D[0]+(H[0]-D[0])*V,D[1]+(H[1]-D[1])*V],re=R+(L-R)*Z;(P===0&&Z===0||P===1&&Z===1)&&(X=_(X)),e.put(E(re,...X),re-s,X[0]-b,P===void 0?A:et.arris)});if(g)for(let D of[h,c])e.net(1,1,(H,A)=>e.put(E(D,m[0]+p+H*2*(w-p),f[0]+p+A*(f[1]-f[0]-2*p)),H*2*w,A*(f[1]-f[0]),et.end));if(g){let D=e.index.length;for(let H=D-6;H<D;H+=3){let A=e.index[H+1];e.index[H+1]=e.index[H+2],e.index[H+2]=A}}})}return{W:o,H:n,at:r,solid:l,stock:d}}function pm(e,t,o){let{a:n,y:r,w:i,tall:a}=e,l=i+o;if(!a)return Array.from({length:t+1},(h,c)=>[n+l*Br(c/t*Ic),r+l*tn(c/t*Ic)]);let d=Array.from({length:t-5},(h,c)=>[n+l*Br(c/(t-6)*xn),r+.04+l*tn(c/(t-6)*xn)]),u=r-a-o;return[...d,d.at(-1),[n-l,u],[n-l,u],[n+l,u],[n+l,u],d[0]]}function b5(e,t,o){let n=qc[t.id],{W:r,H:i,solid:a,stock:l}=ym(e,t),d=-U0,u=0;n.planks.forEach((v,k)=>{let M=k===n.planks.length-1,y=M?r:u+v,g=.0011*tn(k*2.4+1);l("y",[.004,i],[u,y],[d-g,g],{r:o?.0058:0,id:k+1,edges:[k?et.dark:et.wood,M?et.wood:et.dark],rows:4}),u=y});for(let[v,k]of n.straps.entries()){l("a",[.046,r-.046],[k-n.ledge,k+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+v,rows:4});let M=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=o?M:M.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+v,a([.11,k,-.002],()=>{for(let g=0;g<(o?4:1);g++)e.net(y.length-1,1,(b,w,s,z)=>{let[E,S]=y[z],T=Ta(.0042,S*.45),_=.0062-.0016*E/.23,B=o?[[-S,-.002],[-S+T,_],[0,_+(E>.176?.0036:.0012)],[S-T,_],[S,-.002]][g+s]:[s?S:-S,.005];e.put([E,k+B[0],B[1]],E,B[0],et.iron)})}),a([0,k,0],()=>e.turned([0,k,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],et.iron,o?8:5)),o)for(let g of[.046,.118])a([g,k,.004],()=>e.turned([g,k,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],et.iron,7));if(o)for(let g=0;g<5;g++){let b=.105+g*(r-.21)/4;a([b,k,d-.029],()=>e.turned([b,k,d-.029],[0,0,-1],[[0,.008],[.0046,0]],et.iron,6))}}let{light:h}=n,c=o?h.tall?30:28:14;for(let[v,k]of[[.001,1],[d-.001,-1]]){e.id=30+k;let M=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=M.map(([z])=>pm(h,c,z));a([h.a,h.y,v],()=>e.net(M.length-1,g[0].length-1,(z,E,S,T)=>{S||(y=T?y+mm(M[T][0]-M[T-1][0],M[T][1]-M[T-1][1]):0),e.put([...g[T][S],v+k*M[T][1]],z*(h.tall?1.05:.75),y,et.turned)}));let b=pm(h,c,.001),w=v+k*.003;a([h.a,h.y,v-k*.02],()=>{let z=e.put([h.a,h.y,w],0,0,et.pane),E=b.map(([S,T])=>e.put([S,T,w],S-h.a,T-h.y,et.pane));for(let S=1;S<E.length;S++)e.index.push(z,E[S-1],E[S])});let s=(z,E,S)=>l(z,E,[S-.0055,S+.0055],k>0?[w-.002,w+.0105]:[w-.0105,w+.002],{r:o?.003:0,id:40,kind:et.turned,rows:1,ends:!1});h.tall?(s("y",[h.y-h.tall,h.y+.04+h.w],h.a),s("a",[h.a-h.w,h.a+h.w],h.y+.012)):(s("y",[h.y-h.w,h.y+h.w],h.a),s("a",[h.a-h.w,h.a+h.w],h.y))}let[m,f]=n.hand;for(let[v,k]of[[.001,1],[d-.001,-1]]){e.id=50;let M=(y,g)=>1+(g<.45?(n.ring?.115:.05)*Br((n.ring?4:6)*y):0);if(a([m,f,v],()=>e.turned([m,f,v],[0,0,k],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],et.iron,o?20:8,M)),o){let y=f-.118;a([m,y,v],()=>e.turned([m,y,v],[0,0,k],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],et.iron,18,g=>1/mm(Br(g)/.62,tn(g)/1.25)*1)),a([m,y,v],()=>e.turned([m,y+.006,v+k*.0046],[0,0,k],[[0,.0058],[2e-4,0]],et.dark,10)),a([m,y,v],()=>e.net(1,1,(g,b)=>e.put([m+(g-.5)*(.004+.004*(1-b)),y-.013+b*.018,v+k*.0048],0,0,et.dark)))}if(e.id=50+vm,a([m,f,v+k*.019],()=>e.turned([m,f,v+k*.019],[0,0,k],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],et.iron,o?12:6)),n.ring){let g=o?20:10,b=Array.from({length:g+1},(w,s)=>{let z=s/g*Ic+xn/2;return[m+.046*Br(z),f-.046+.006+.046*tn(z),v+k*(.03-.012*(1-tn(z)))]});a([m,f-.046,v+k*.03],()=>e.cord(b,w=>.0056+.0026*tn(xn*w)**4,et.iron,o?6:4,null,[0,0,1]))}else{let y=o?15:6,g=Array.from({length:y+1},(b,w)=>{let s=w/y,z=$i(0,s-.8)/.2;return[m-.15*Ta(s/.8,1)-.013*tn(z*xn*.9),f+.01*tn(s*xn)-.005*s-.016*(1-Br(z*xn*.9)),v+k*(.034+.01*tn(Ta(1,s*2.2)*xn/2))]});a([m-.07,f,v+k*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*tn(xn*Ta(1,b/.8))**2,et.iron,o?8:5,b=>1+.16*Br(2*b),[0,0,1]))}}let p=d-.003,x=f+.064;if(l("a",[r-.315,r-.031],[x-.0085,x+.0085],[p-.0085,p],{r:o?.0022:0,id:60+xm,kind:et.iron,rows:2}),e.id=61,o){a([r-.315,x,d],()=>e.turned([r-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],et.iron,12));let v=r-.165;a([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,et.iron,6,null,[1,0,0]))}}function S5(e,t,o){let n=qc[t.id],{W:r,solid:i,stock:a}=ym(e,t),l=-U0,d=n.hand[1]+.064;a("a",[-.055,r+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:et.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,a("y",[d-.038,d+.034],[r-.0275,r-.024],[l-.036,l-.004],{r:.001,id:71,kind:et.iron,rows:1}),a("y",[d-.02,d-.009],[r-.04,r-.026],[l-.03,l-.003],{r:.002,id:71,kind:et.iron,rows:1}),i([r-.038,d,l-.016],()=>e.cord([[r-.036,d-.014,l-.016],[r-.043,d-.008,l-.016],[r-.046,d+.006,l-.016]],h=>.0045-.0015*h,et.iron,5,null,[0,0,1])));let u=Y0[t.id];e.shift=h=>h,zf(e,u,t.side,o)}function wm(e,t,o){let n=Yr();t(n,e,!0);let r=n.index.length;t(n,e,!1);let i=n.geometry(),a=i.index.array,l=new be(a.slice(0,r),1),d=new be(a.slice(r),1);return i.setIndex(l),i.computeBoundingBox(),i.computeBoundingSphere(),{geometry:i,lod:{near:l,far:null,on:"near",fine:[{error:o,index:d}]}}}var M5=e=>wm(e,b5,.006),E5=e=>wm(e,S5,.006),z5=`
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
${kf}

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

`;function hm(e,t,o,n){let r=qc[e.id],[i,a]=gm(e),l=Y0[e.id],d=(f,p,x,v)=>({value:new Rt(f,p,x,v)}),u=new Et({name:o?"door "+e.id+" still":e.paint}),h={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Le(i,a)},uDoorLight:d(r.light.a,r.light.y,r.light.w,r.light.tall),uDoorHand:d(...r.hand,r.ring?1:0,r.ledge),uDoorStraps:{value:new Le(...r.straps)},uDoorPale:{value:new Q(...r.pale)},uDoorDeep:{value:new Q(...r.deep)},uDoorLamp:{value:new Q(l.x,l.y,l.z)},uDoorMoves:n};u.onBeforeCompile=f=>{Object.assign(f.uniforms,h),f.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${vm}.?0.:own<${xm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),f.fragmentShader=ta+z5+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let c=u.onBeforeCompile,m=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(f,p)=>{c(f,p),f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>m()+"-doors",u}function bm(e,t,o,n){let r={value:new Q},i=M5(t),a=E5(t);e.geometry.dispose(),e.geometry=i.geometry,e.material=hm(t,o,!1,r);let l=new He(a.geometry,hm(t,o,!0,r));l.name="IQ_door_"+t.id;for(let[d,u]of[[e,i.lod],[l,a.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:r.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,n.add(l),[e,l]}var{sin:Ss,cos:ji,PI:Gc,max:Sm,sqrt:k5}=Math,Ms=2*Gc;function Em(e){let t=[],o=e()*Ms,n=(i,a,l)=>{let d=k5(1-a*a);t.push([d*ji(i),a,d*Ss(i),l])};n(o,.93+.06*e(),.7+.14*e());let r=6+Math.floor(e()*2.99);for(let i=0;i<r;i++)n(o+(i+.7*(e()-.5))/r*Ms,-.04+.3*e(),.76+.22*e());for(let i=0;i<4;i++)n(o+.6+(i+.8*(e()-.5))/4*Ms,.46+.26*e(),.78+.13*e());for(let i=0;i<5;i++)n(e()*Ms,.05+.8*e(),.9+.06*e());return t}function T5(e,t,o,n,r=20){let i=0,a=0,l=0;for(let[d,u,h,c]of e){let m=Sm(0,(d*t+u*o+h*n)/c);i+=m**r,m>a?(l=a,a=m):m>l&&(l=m)}return[i**(-1/r),Sm(0,1-(a-l)/a/.1)]}var Mm=-.42;function zm(e,t,o,n,r,i){let a=(u,h,c)=>{let m=ji(h)*ji(u),f=Ss(h),p=ji(h)*Ss(u),[x,v]=T5(e,m,f,p),k=1+.012*Ss(9*m+5*f+e[0][3]*40)*Ss(7*p-8*f+e[1][3]*50);r(m*x*k,f*x*k,p*x*k,v,c)};for(let u=0;u<o;u++)for(let h=0;h<t;h++)a((h+u%2*.5)/t*Ms,Mm+(Gc/2-Mm)*u/o,u);a(0,Gc/2,o);for(let u=0;u+1<o;u++)for(let h=0;h<t;h++){let c=(h+1)%t,m=n+u*t;u%2?i.push(m+h,m+t+h,m+t+c,m+h,m+t+c,m+c):i.push(m+h,m+t+h,m+c,m+c,m+t+h,m+t+c)}let l=n+(o-1)*t,d=n+o*t;for(let u=0;u<t;u++)i.push(l+u,d,l+(u+1)%t)}var km=`
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float small = 1. - smoothstep(.050, .068, m.y), id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0010, .0034, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(6.5, 9., 6.5)), dab = wsNoise(q * vec3(24., 40., 24.) + 3.), fine = near > 0. ? wsNoise(q * 105.) : .5, grit = close > 0. ? wsNoise(q * 390.) : .5;

  float kind = fract(m.x * 7.31); kind = mix(kind, kind < .74 ? .20 : .90, small);
  vec3 deep = kind < .48 ? vec3(.330, .300, .255) : kind < .78 ? vec3(.235, .262, .295) : vec3(.350, .270, .232), pale = kind < .48 ? vec3(.560, .515, .430) : kind < .78 ? vec3(.420, .445, .455) : vec3(.575, .470, .400);
  vec3 c = mix(deep, pale, smoothstep(.26, .70, cloud * .62 + .38 * dab)) * (.88 + .26 * fract(m.x * 5.3)); c = mix(c, vec3(.640, .590, .495) * (.82 + .30 * cloud) * (.90 + .20 * fract(m.x * 5.3)), .72 * small); c *= 1. + near * .26 * (fine - .5);

  vec3 lie = normalize(vec3(1.5 * sin(id), 1., 1.5 * cos(id * 1.7))); float bed = dot(q, lie) * 30. + .8 * cloud + .3 * dab, line = abs(fract(bed) - .5), which = wsHash(vec3(floor(bed), 3., 9.)), runs = smoothstep(.36, .58, wsNoise(vec3(q.xz * 9., floor(bed) * 7.))), sharp = 1. - smoothstep(.006, .020, px);
  c *= 1. + sharp * .13 * (which - .5); float crack = sharp * step(.70, which) * runs * (1. - smoothstep(.02, .07 + px * 24., line)); c = mix(c, vec3(.115, .108, .120), .60 * crack);

  float vein_ = abs(dot(q, normalize(vec3(sin(id * 2.3), .55, cos(id * 3.1)))) - id * .37 + .010 * (dab - .5) + .006 * (fine - .5)); vein_ = abs(mod(vein_, .19) - .095);
  float vein = step(.64, fract(m.x * 11.7)) * (1. - smoothstep(.0016, .0036 + px, vein_)) * smoothstep(.30, .46, cloud); c = mix(c, vec3(.760, .720, .640), .72 * vein);

  c *= 1. + close * (.40 * smoothstep(.66, .82, grit) - .42 * smoothstep(.32, .18, grit));

  float sun = dot(n, vec3(.840, .242, .485)) + .42 * max(n.y, 0.), lit = smoothstep(.16, .42, sun + .17 * (dab - .5) + .08 * (fine - .5)); c *= mix(vec3(.80, .86, .98), vec3(1.42, 1.27, 1.02), mix(lit, .35 + .65 * lit, small)); c *= .86 + .24 * max(n.y, 0.);

  c += vec3(.022, .040, .042) * (1. - lit) * (1. - smoothstep(.0, .16, dry)) * smoothstep(.3, .7, dab);

  float worn_ = smoothstep(.40, .92, m.z + .55 * (dab - .5) + .25 * (fine - .5)) * smoothstep(-.25, .30, n.y); c = mix(c, mix(vec3(.520, .520, .540), vec3(.960, .870, .710), lit), .66 * worn_ * (1. - crack));

  float spot = smoothstep(.70, .74 + px * 14., .62 * wsNoise(q * 34. + 40.) + .42 * wsNoise(q * 105. + 11.)) * smoothstep(.05, .10, dry); c = mix(c, mix(vec3(.500, .520, .400), vec3(.620, .440, .160), step(.72, wsNoise(q * 7. + 5.))) * mix(.62, 1.1, lit), .62 * spot);

  float moss = step(.62, fract(m.x * 3.7)) * smoothstep(.56, .66, .50 * dab + .30 * fine + .42 * cloud - 2.2 * foot + .10) * smoothstep(.03, .07, dry); c = mix(c, mix(vec3(.105, .150, .035), vec3(.290, .335, .080), fine) * mix(.7, 1.15, lit), .85 * moss);

  float edge = dry - .022 * (dab - .5) - .012 * (cloud - .5), wet = 1. - smoothstep(.020, .034, edge); c = mix(c, c * vec3(.62, .66, .68) + vec3(.030, .040, .046) * smoothstep(.55, .9, n.y + .3 * (fine - .5)), wet * (1. - .70 * small));
  c = mix(c, vec3(.130, .150, .070), .38 * (1. - .85 * small) * (1. - smoothstep(-.012, .010, edge))); c *= 1. + .16 * smoothstep(.030, .036, edge) * (1. - smoothstep(.036, .052, edge));

  return c * mix(.50, 1., smoothstep(-.004, mix(.040, .30 * m.y, small), foot + .012 * (dab - .5) * (1. - small)));
}
`;var{sin:Vc,cos:Uc,PI:R5,hypot:Es,abs:$c}=Math,Ra=2*R5,wo=[10,-1],_a={near:620,far:1e3,last:88,big:96},Rm=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Tm=9;function _5(e,t){if(Rm.some(([r,i,a])=>Es(e-r,t-i)<a))return 0;let o=e-xt.centre[0],n=t-xt.centre[1];return $c(o*xt.axis[0]+n*xt.axis[1])<3.4&&$c(n*xt.axis[0]-o*xt.axis[1])<.95?0:1}function _m(e,t,o=()=>!1,n=!1,r=null){let i=7610,a=()=>{i=i+1831565813|0;let z=Math.imul(i^i>>>15,1|i);return z=z+Math.imul(z^z>>>7,61|z)^z,((z^z>>>14)>>>0)/4294967296},l=[],d=[],u=[],h=[],c=[],m=[],f=(z,E)=>{let S=e(z,E);return S??null},p=0,x=0;function v(z,E,S,T,_=.72,B=!1,D=!1){let H=f(z,E),A=a()*.3,R=.62+.28*a(),L=.56+.34*a(),C=(p*.618034+.21)%1,P=Em(a);if(H===null||H<t-.34||H>t+.3||o(z,E,S)||!D&&!_5(z,E)||m.some(([Y,ee,W])=>Es(z-Y,E-ee)<_*(S+W)))return!1;if(m.push([z,E,S]),B)return p++,!0;let V=S>.115,Z=S>.06,X=V?n?20:34:Z?n?12:22:n?8:12,re=V?n?8:13:Z?n?5:8:n?3:5,te=Uc(T),q=Vc(T),ne=l.length/3;return zm(P,X,re,ne,(Y,ee,W,J)=>{let O=S*Y,K=S*R*W,N=z+te*O-q*K,$=E+q*O+te*K,U=H-(D?.28:.1)*S+S*L*(ee+A*Y*.5);l.push(N,U,$),d.push(S),u.push(C,J),h.push(U-(f(N,$)??H))},c),p++,V&&x++,!0}let k=z=>{let E=Uc(z),S=Vc(z),T=12,_=12;for(;_<60;){let B=f(wo[0]+E*_,wo[1]+S*_);if(B===null||B<t)break;T=_,_+=.4}if(_>=60)return null;for(let B=0;B<9;B++){let D=(T+_)/2,H=f(wo[0]+E*D,wo[1]+S*D);H!==null&&H>=t?T=D:_=D}return[wo[0]+E*T,wo[1]+S*T]},M=r?[-1,1].map(z=>Math.atan2(r.z+z*3.1-wo[1],r.x+1.4-wo[0])):[],y=z=>M.slice(0,2).some(E=>$c(Math.atan2(Vc(z-E),Uc(z-E)))<.26);for(let z=0;z<Tm;z++){let E=(z+.5+.62*(a()-.5))/Tm*Ra;(!r||!y(E))&&M.push(E)}for(let z of M){let E=k(z),S=k(z+.015);if(!E||!S)continue;let T=Es(S[0]-E[0],S[1]-E[1])||1,_=[(S[0]-E[0])/T,(S[1]-E[1])/T],B=[_[1],-_[0]],D=Math.atan2(_[1],_[0]),H=(L,C)=>[E[0]+_[0]*L+B[0]*C,E[1]+_[1]*L+B[1]*C],A=.19+.09*a(),R=a()<.5?-1:1;if(v(...H(0,.1+.22*a()),A,D+.8*(a()-.5))){v(...H(R*A*(1.1+.3*a()),.04+.22*a()),A*(.62+.22*a()),D+1.4*(a()-.5)),v(...H(-R*A*(1.05+.4*a()),.2+.22*a()),A*(.4+.2*a()),a()*Ra),a()<.75&&v(...H(R*A*(1.9+.8*a()),.1+.4*a()),A*(.38+.22*a()),a()*Ra),a()<.6&&v(...H(-R*A*(2.6+1.6*a()),.28+.5*a()),A*(.45+.25*a()),a()*Ra);for(let L=0;L<9;L++){let C=(a()+a()+a()-1.5)*1.5;v(...H(C,.02+.6*a()),.022+.042*a()*a()+.012*a(),a()*Ra,.9,n&&L%2>0)}}}let g=(z,E)=>m.filter(([S,T])=>Es(z-S,E-T)<4),b=(z,E)=>g(z,E).length<13&&g(z,E).every(([S,T])=>g(S,T).length<14);for(let[z,E]of Rm){let S=Math.atan2(E-wo[1],z-wo[0]);for(let T=0;T<7;T++){let _=T%3?1:-1,B=_*(.75+1.7*a()*a()),D=k(S+B/20),H=.026+.03*a(),A=-.16+.46*a(),R=a()*Ra;if(D){let L=Es(D[0]-wo[0],D[1]-wo[1]),C=D[0]+(D[0]-wo[0])/L*A,P=D[1]+(D[1]-wo[1])/L*A;b(C,P)&&v(C,P,H,R,1.1,n&&T%2>0,!0)}}}let w=new Qe;for(let[z,E,S]of[["position",l,3],["girth",d,1],["worn",u,2],["foot",h,1]])w.setAttribute(z,new $e(E,S));w.setIndex(c),w.computeVertexNormals();let s=new He(w,new Et);return s.name="shore_stones",s.userData.stones=p,s.userData.boulders=x,s.userData.lain=m,A5(s.material,t),s}function A5(e,t){e.customProgramCacheKey=()=>"crag-small-pale",e.onBeforeCompile=o=>{o.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(_a.far/_a.last).toFixed(2)}, ${(_a.far/_a.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${_a.near}., ${_a.far}., away * max(1. / girth, last)); }`),o.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+wf+km+o.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function zs(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==o))return e;let n=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),i=r.length-1,a=new(o>65535?Uint32Array:Uint16Array)(o),l=[],d=(u,h)=>{for(let{bytes:c,size:m}of n)for(let f=0,p=u*m,x=h*m;f<m;f++)if(c[p+f]!==c[x+f])return!1;return!0};for(let u=0;u<o;u++){let h=2166136261;for(let{bytes:m,size:f}of n)for(let p=u*f,x=p+f;p<x;p++)h=Math.imul(h^m[p],16777619);let c=(h^h>>>15)&i;for(;r[c]>=0&&!d(u,l[r[c]]);)c=c+1&i;r[c]<0&&(r[c]=l.length,l.push(u)),a[u]=r[c]}if(l.length>o*.9)return e;for(let[u,h]of t){let c=new h.array.constructor(l.length*h.itemSize);l.forEach((m,f)=>c.set(h.array.subarray(m*h.itemSize,(m+1)*h.itemSize),f*h.itemSize)),e.setAttribute(u,new be(c,h.itemSize,h.normalized))}return e.setIndex(new be(a,1)),e}function jc(e,t){let o=new Qe;for(let[n,r]of Object.entries(e.attributes)){let i=r.itemSize,a=new r.array.constructor(t.length*3*i);t.forEach((l,d)=>a.set(r.array.subarray(l*i,(l+3)*i),d*3*i)),o.setAttribute(n,new be(a,i,r.normalized))}return o}function Am(e,t,o,n){let r=new He(t,o);r.name=n,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.userData={...e.userData},r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.parent.add(r)}function Lm({planks:e,house:t,slab:o,light:n,rear:r}){e.updateWorldMatrix(!0,!1);let i=t.matrixWorld.clone().invert().multiply(e.matrixWorld),a=new Q;l(),r&&d(),zs(e.geometry);function l(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone(),h=u.attributes.position,c=[],m=-1e9,f=1e9;for(let k=0;k<h.count;k+=3){if([0,1,2].every(g=>(a.fromBufferAttribute(h,k+g).applyMatrix4(i),ac.old(a.x,a.y,a.z))))continue;let M=0,y=0;for(let g=0;g<3;g++)a.fromBufferAttribute(h,k+g).applyMatrix4(i),M+=a.x/3,y+=a.z/3;if(!(M>1.3&&M<3.16&&y>.62&&y<1.56)){c.push(k);continue}for(let g=0;g<3;g++)a.fromBufferAttribute(h,k+g).applyMatrix4(e.matrixWorld),m=Math.max(m,a.y),f=Math.min(f,a.y)}if(m<=-1e8)return;e.geometry.dispose(),e.geometry=jc(u,c),f-=.23;let p=m-f,x=_d(o.w,p,o.d);x.applyMatrix4(new Pe().makeBasis(o.x,new Q(0,1,0),o.z).setPosition(o.at.x,f+p/2,o.at.z)),x.applyMatrix4(e.matrixWorld.clone().invert());let v=e.material.clone();n(v),Ad(v),Am(e,x,v,"IQ_door_step_stone")}function d(){let u=e.geometry.index?e.geometry.toNonIndexed():e.geometry,h=u.attributes.position,c=[],m=[];for(let v=0;v<h.count;v+=3){let k=0,M=0,y=0,g=1e9;for(let w=0;w<3;w++)a.fromBufferAttribute(h,v+w).applyMatrix4(i),k+=a.x/3,M+=a.y/3,y+=a.z/3,g=Math.min(g,a.y);(k>r.x[0]-.08&&k<r.x[1]+.08&&y>r.hinge[1]-.105&&y<r.hinge[1]+.035&&g>r.y[0]-.025&&M>r.y[0]+.01?m:c).push(v)}if(!m.length)return;let f=jc(u,c),p=jc(u,m);for(let v of[f,p])v.computeBoundingSphere(),v.computeBoundingBox();u!==e.geometry&&u.dispose(),e.geometry.dispose(),e.geometry=f;let x=e.material.clone();x.onBeforeCompile=e.material.onBeforeCompile,x.customProgramCacheKey=e.material.customProgramCacheKey,x.color.multiply(new Ye(...r.tint)),x.name=e.material.name+"_frame",Am(e,p,x,"IQ_rear_door_frame"),zs(p)}}function Hm(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let r=new Map,i=[],a=new Int32Array(n.count);for(let y=0;y<n.count;y++){let g=[n.getX(y),n.getY(y),n.getZ(y)],b=g.map(w=>Math.round(w*1e4)).join();r.has(b)||(r.set(b,i.length),i.push(g)),a[y]=r.get(b)}let l=i.length,d=(y,g)=>y<g?y*l+g:g*l+y,u=new Map;for(let y=0;y<o.count;y+=3)for(let g=0;g<3;g++){let b=a[o.getX(y+g)],w=a[o.getX(y+(g+1)%3)];b!==w&&u.set(d(b,w),(u.get(d(b,w))||0)+1)}let h=[...u].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/l),y%l]),c=[...new Set(h.flat())],m=new Map;for(let[y,g]of h){let b=i[y],w=i[g].map((E,S)=>E-b[S]),s=Math.hypot(...w);if(s<2*.004)continue;let z=[];for(let E of c){let S=[i[E][0]-b[0],i[E][1]-b[1],i[E][2]-b[2]],T=(S[0]*w[0]+S[1]*w[1]+S[2]*w[2])/s/s;T*s<.004||(1-T)*s<.004||Math.hypot(S[0]-T*w[0],S[1]-T*w[1],S[2]-T*w[2])<.001&&z.push(E)}z.length&&m.set(d(y,g),z)}if(!m.size)return 0;let f=[],p=[...a],x=[],v=y=>i[p[y]],k=y=>{for(let g=0;g<3;g++){let b=y[g],w=y[(g+1)%3],s=y[(g+2)%3],z=v(b),E=v(w),S=m.get(d(p[b],p[w]))||m.get(y.cut?.[g]);if(!S)continue;let T=E.map((V,Z)=>V-z[Z]),_=T[0]**2+T[1]**2+T[2]**2,B=V=>((i[V][0]-z[0])*T[0]+(i[V][1]-z[1])*T[1]+(i[V][2]-z[2])*T[2])/_,D=S.map(V=>[B(V),V]).filter(([V])=>V>1e-4&&V<1-1e-4).sort((V,Z)=>V[0]-Z[0]);if(!D.length)continue;let[H,A]=D[D.length>>1],R=n.count+f.length,L=y.cut?.[g]??d(p[b],p[w]);f.push([b,w,H]),p.push(A);let C=[b,R,s],P=[R,w,s];C.cut=[L,void 0,y.cut?.[(g+2)%3]],P.cut=[L,y.cut?.[(g+1)%3],void 0],k(C),k(P);return}x.push(y[0],y[1],y[2])};for(let y=0;y<o.count;y+=3)k([o.getX(y),o.getX(y+1),o.getX(y+2)]);let M=n.count+f.length;for(let[y,g]of Object.entries(e.attributes)){let b=g.itemSize,w=new t(new g.array.constructor(M*b),b,g.normalized);for(let s=0;s<n.count;s++)for(let z=0;z<b;z++)w.setComponent(s,z,g.getComponent(s,z));f.forEach(([s,z,E],S)=>{let T=n.count+S;for(let _=0;_<b;_++)w.setComponent(T,_,y==="position"?i[p[T]][_]:w.getComponent(s,_)*(1-E)+w.getComponent(z,_)*E)}),e.setAttribute(y,w)}return e.setIndex(new t(new(M>65535?Uint32Array:Uint16Array)(x),1)),f.length}function Bm(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,r=Int32Array.from({length:o.count},(h,c)=>c),i=h=>{for(;r[h]!==h;)h=r[h]=r[r[h]];return h};for(let h=0;h<o.count;h++){let c=[o.getX(h),o.getY(h),o.getZ(h)].map(m=>Math.round(m*1e3)).join();n.has(c)?r[i(h)]=i(n.get(c)):n.set(c,h)}for(let h=0;h<t.count;h+=3){let c=i(t.getX(h));r[i(t.getX(h+1))]=c,r[i(t.getX(h+2))]=c}let a=new Map;for(let h=0;h<t.count;h+=3){let c=i(t.getX(h)),m=a.get(c)||a.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);m.n++;for(let f=0;f<3;f++){let p=t.getX(h+f);[o.getX(p),o.getY(p),o.getZ(p)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let l=h=>{let c=a.get(h),[m,f,p]=c.hi.map((x,v)=>x-c.lo[v]);return c.n<=24&&m<.4&&p<.4&&m>.1&&p>.1&&f>4},d=[];for(let h=0;h<t.count;h+=3)l(i(t.getX(h)))||d.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Dm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var Kc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Ki={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Dr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Xi=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Cm=[],Pm=e=>{Cm.push(e)},Ut=e=>{for(let t of Cm)t(e);Xi&&window.parent.postMessage({isola:"v1",...e},location.origin)},P5={opening:!1};function Wm(e,t,o){return new Promise(n=>{let r=null,i=!1,a=()=>{clearTimeout(l),removeEventListener("message",d),n(r)},l=setTimeout(()=>{i||a()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(i=!0,P5.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),a()))}addEventListener("message",d),Ut({type:"hello",glb:e,build:t,bytes:o})})}function Fm(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let r=Array.from({length:32},()=>new Q),i=new Uint8Array(32),a=new Q,l=new be(new Float32Array(n.count*3),3);for(let p=0;p<n.count;p++){let x=Math.round(31*n.getX(p));if(x<0||x>31)return null;n.getY(p)<.99&&(r[x].add(a.fromBufferAttribute(o,p).applyMatrix4(e.matrixWorld)),i[x]++)}if(i.some(p=>p!==8))return null;let d=new Q(.006,0,.06),u=new Float32Array(32),h=new Q,c=0,m=0,f=0;for(let p=0;p<r.length;p++){let x=Math.max(0,(p-2)/29),v=4*x*(1-x);r[p].multiplyScalar(1/i[p]).addScaledVector(d,Xo.smoothstep(x,.9,1)),p&&(a.subVectors(r[p],r[p-1]),u[p]=u[p-1]+a.length(),a.normalize(),h.addScaledVector(a,x-m),c+=a.y*(v-f)),m=x,f=v}if(Math.abs(c)<.01)return null;for(let p=0;p<n.count;p++){let x=Math.round(31*n.getX(p));l.setXYZ(p,Math.max(0,(x-2)/29),u[x],n.getY(p))}return t.setAttribute("cord",l),{eye:r[2],sag:h.divideScalar(c),tie:d}}var Nm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Om=`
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
`;var{sin:Aa,cos:Yi,PI:ks,abs:Po,min:$t,max:kt,hypot:Ts,floor:Yc,sign:W5}=Math,it=(e,t,o)=>new Q(e,t,o),Im={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},F5=1,N5=2,qm=3,O5=4,Gm=5,I5=6,Vm=7,Um=8,$m=9,jm=10,q5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],G5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},La=e=>e<=0?0:e>=12?13:e+.5,V5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Km=(e,t,o,n,r)=>t+.5*r*(o-e+r*(2*e-5*t+4*o-n+r*(3*(t-o)+n-e))),_s=(e,t)=>{if(e<0){let n=_s(0,t),r=_s(1,t);return n.map((i,a)=>2*i-r[a])}if(e>12){let n=_s(12,t),r=_s(11,t);return n.map((i,a)=>2*i-r[a])}if(e===0||e===12){let n=G5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=q5[Po(e-6)][t];return[V5[e],o[0],o[1]]},U5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>_s(n-1,t))),on=(e,t)=>{let o=$t(12.99999,kt(0,t*13)),n=$t(11,kt(0,o<1.5?0:Yc(o-.5))),r=La(n),i=La(n+1),a=i-r,l=(o-r)/a,d=U5[e],u=(h,c)=>{let m=h?La(h)-La(h-1):1.5,f=h<12?La(h+1)-La(h):1.5,p=(d[h+1][c]-d[h][c])/m,x=(d[h+2][c]-d[h+1][c])/f;return(p*f+x*m)/(m+f)};return[0,1,2].map(h=>{let c=d[n+1][h],m=d[n+2][h],f=u(n,h)*a,p=u(n+1,h)*a,x=l*l,v=x*l;return(2*v-3*x+1)*c+(v-2*x+l)*f+(3*x-2*v)*m+(v-x)*p})},$5=(e,t)=>e<0?on(0,t).map((o,n)=>2*o-on(1,t)[n]):e>6?on(6,t).map((o,n)=>2*o-on(5,t)[n]):on(e,t),Pn=(e,t)=>{let o=$t(5,Yc(t)),n=t-o,r=[-1,0,1,2].map(i=>$5(o+i,e));return[0,1,2].map(i=>Km(r[0][i],r[1][i],r[2][i],r[3][i],n))},As=(e,t)=>{let n=Pn(kt(0,e-.004),t),r=Pn($t(1,e+.004),t),i=Pn(e,kt(0,t-.05)),a=Pn(e,$t(6,t+.05)),l=it(r[0]-n[0],r[2]-n[2],r[1]-n[1]);return it(a[0]-i[0],a[2]-i[2],a[1]-i[1]).cross(l).normalize().multiplyScalar(-1)},Xc=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;on(4,r)[0]<e?t=r:o=r}return(t+o)/2},Cr=.027,Zi=(e,t,o=Cr)=>{let n=Pn(e,t),r=As(e,t);return it(n[0]-r.x*o,n[2]-r.y*o,kt(.004,n[1]-r.z*o))},Rs=e=>{let t=0,o=1;for(let n=0;n<24;n++){let r=(t+o)/2;on(6,r)[0]<e?t=r:o=r}return on(6,(t+o)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function Xm(e=!1){let{put:t,index:o,mesh:n}=Jr(it(1,1,1),e,900),[r,i]=Im.c,[a,l]=Im.axis,d=(M,y)=>y?it(M.x*a-M.z*l,M.y,M.x*l+M.z*a):it(r+M.x*a-M.z*l,.02+M.y,i+M.x*l+M.z*a),u=(M,y,g,b,w)=>w?o.push(M,g,y,M,b,g):o.push(M,y,g,M,g,b),h=(M,y)=>M*20+y,c=(M,y,g=0)=>{let b=kt(0,$t(1,(Rs(kt(-1.2,$t(1.2,M)))[2]-y)/.2)),w=y<bo.y-.01?.3*kt(0,1-kt(0,Po(Po(M)-bo.x)-bo.w)/.07):0,s=.26*kt(0,$t(1,(Po(M)-.8)/.25));return kt(.25,1-.38*b-w-s*(.4+.6*b))},m=e?26:46,f=.0062;for(let M of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],w=[],s=g?[...b.map(z=>[z,-Cr-f*.8*(1-z),0]),[1,-Cr-f*.8,1]]:[[0,-.001,1],[0,f-.0014,1],...b.map(z=>[z+(z?0:.02),f*(1-z),0])];for(let[z,E,S]of s){let T=[];for(let _=0;_<=m;_++){let B=_/m,D=B,H=$t(6,y+z),A=Pn(D,H),R=As(D,H),L=$t(1,$t(D,1-D)*14),C=g?E:E*L,P=it(A[0]+R.x*C,A[2]+R.y*C,kt(g?.003:0,A[1]+R.z*C)),V=it(0,1,0).addScaledVector(R,-R.y).normalize(),Z=g?S?V.clone():R.clone().multiplyScalar(-1):S?V.clone().multiplyScalar(-1).addScaledVector(R,.35):R.clone();Z.normalize(),P.z*=M,Z.z*=M;let X=A[0],re=(z-.5)*2,te=Ts(...on(y+1,D).map((q,ne)=>q-on(y,D)[ne]))/2;T.push(t(d(P),d(Z,1),[X,re*te,S?1:0,h(g?N5:F5,y+(M<0?6:0))],[te,1,1.2,g?c(X,A[2])*(S?.62:1):S?.5:1]))}w.push(T)}for(let z=0;z+1<w.length;z++){if(!g&&z===1)continue;let E=g&&z===w.length-2?M>0:M>0!=!!g;for(let S=0;S<m;S++)u(w[z][S],w[z+1][S],w[z+1][S+1],w[z][S+1],E)}}function p(M,y,g,b,w,{r:s=.004,caps:z=[1,1],shade:E=()=>1,h:S=null}={}){let T=e?1:2,_=4*(T+1),B=[],D=[];for(let P=0;P<=y;P++)D.push(g(P/y));let H=0,A=D.map(([P,V],Z)=>{let X=D[kt(0,Z-1)][0],re=D[$t(y,Z+1)][0],te=re.clone().sub(X).normalize(),q=V.clone().addScaledVector(te,-V.dot(te)).normalize();return[P,te,q,te.clone().cross(q)]}),R=D.reduce((P,V,Z)=>P+(Z?V[0].distanceTo(D[Z-1][0]):0),0),L=(P,V)=>{let[Z,X,re,te]=A[P],[q,ne]=S?S(P/y):[b,w],Y=[],ee=$t(s,q*.8,ne*.8),W=V?ee*.45:0;for(let J=0;J<4;J++)for(let O=0;O<=T;O++){let K=(J+O/T)*ks/2,N=[1,-1,-1,1][J],$=[1,1,-1,-1][J],U=Yi(K),F=Aa(K),j=N*(q-ee-W)+U*ee,oe=$*(ne-ee-W)+F*ee,se=Z.clone().addScaledVector(re,j).addScaledVector(te,oe),ie=re.clone().multiplyScalar(U).addScaledVector(te,F).addScaledVector(X,V*.8).normalize();Y.push(t(d(se),d(ie,1),[H-R/2,j,oe,M],[q,ne,R/2,E(se,ie)]))}return Y},C=$t(.0035,R/y*.3);for(let P=0;P<=y;P++)if(P&&(H+=D[P][0].distanceTo(D[P-1][0])),P===0&&z[0])B.push(L(0,-1)),A[0][0]=A[0][0].clone().addScaledVector(A[0][1],C),B.push(L(0,0));else if(P===y&&z[1]){let V=A[y][0].clone();A[y][0]=V.clone().addScaledVector(A[y][1],-C),B.push(L(y,0)),A[y][0]=V,B.push(L(y,1))}else B.push(L(P,0));for(let P=0;P+1<B.length;P++)for(let V=0;V<_;V++)u(B[P][V],B[P][(V+1)%_],B[P+1][(V+1)%_],B[P+1][V]);for(let P of[0,1])if(z[P]){let V=B[P?B.length-1:0],[Z,X]=A[P?y:0],re=X.clone().multiplyScalar(P?1:-1),te=t(d(Z),d(re,1),[(P?1:-1)*R/2,0,0,M],[b,w,R/2,E(Z,re)]);for(let q=0;q<_;q++)P?o.push(te,V[q],V[(q+1)%_]):o.push(te,V[(q+1)%_],V[q])}}let x=it(0,0,1),v=it(0,1,0);{let M=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=M.length-1,g=s=>{let z=$t(y-1e-6,s*y),E=Yc(z),S=z-E,T=B=>M[kt(0,$t(y,B))];return[0,1].map(B=>Km(T(E-1)[B],T(E)[B],T(E+1)[B],T(E+2)[B],S))},b=s=>.026+.012*kt(0,$t(1,(Po(s)-.8)/.3)),w=s=>{let z=g(kt(0,s-.01)),E=g($t(1,s+.01)),S=Ts(E[0]-z[0],E[1]-z[1]);return[-(E[1]-z[1])/S,(E[0]-z[0])/S]};p(h(Vm,0),e?40:70,s=>{let z=g(s),E=w(s),S=b(z[0]);return[it(z[0]+E[0]*S,z[1]+E[1]*S,0),x]},.0175,.03,{r:.006,h:s=>[.0175+.002*kt(0,Po(s-.5)*2-.93)/.07,b(g(s)[0])]});for(let s of[1,-1])p(h(Vm,s>0?1:2),9,z=>{let E=s>0?1:0,S=z*5.9+.05,T=Pn(E,S);return[it(T[0]-s*(.04-.006*z),T[2]+.012*(1-z),0),x]},.023,.016,{r:.004,shade:z=>c(z.x,z.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((M,y)=>{let g=Xc(M);p(h(qm,y),e?18:30,b=>{let w=b*2-1,s=Po(w)*5.88,z=Zi(g,s,Cr+.0085);if(s<.9){let E=Zi(g,.9,Cr+.0085);z.y=kt(z.y,E.y)}return z.z*=W5(w)||1,Po(w)<.02&&(z.z=0),[z,it(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>c(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([M,y],g)=>{let b=w=>-.0585+.078*w*w+.002*Aa(g*2.1);p(h(O5,g),e?6:12,w=>{let s=(w*2-1)*y;return[it(s+.008*Aa(g*3),b(s),M*(1-.1*(s/y)**2)),x]},.048,.0065,{r:.0035,shade:(w,s)=>c(w.x,w.y+.03)*(s.y<-.3?.5:1)*(1-.22*kt(0,(Po(w.z)-.2)/.06))})});for(let M of[1,-1])p(h(qm,M>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,b=Xc(g),w=3,s=6;for(let E=0;E<18;E++){let S=(w+s)/2;Pn(b,S)[2]<.029?w=S:s=S}let z=Zi(b,w,Cr+.021);return z.y=.029,z.z*=M,[z,v]},.0125,.0065,{r:.003,shade:y=>c(y.x,y.y)});for(let M of[1,-1]){let y=Xc(M*bo.x),g=4,b=6;for(let s=0;s<18;s++){let z=(g+b)/2;Pn(y,z)[2]<bo.y?g=z:b=z}let w=Zi(y,g,Cr+.004).z;p(h(Um,M>0?1:0),12,s=>[it(M*bo.x,bo.y+.003*Yi((s-.5)*ks),(s*2-1)*w),it(1,0,0)],bo.w,bo.t,{r:.006,shade:(s,z)=>(z.y<-.3?.42:1)*(1-.34*kt(0,(Po(s.z)-.28)/.13))});for(let s of[1,-1]){let z=Rs(M*bo.x);p(h(Um,2+(M>0?2:0)+(s>0?1:0)),6,E=>{let S=E*ks/2,T=z[2]-bo.y-.012;return[it(M*bo.x,bo.y+bo.t+.004+T*(1-Yi(S))*.92,s*(w-.004-.07*(1-Aa(S))+.01*E)),it(1,0,0)]},.0095,.009,{r:.003,h:E=>[.0095,.007+.009*Aa(E*ks)],shade:()=>.86})}}for(let M of[1,-1]){let y=(g,b,w)=>{let s=g,z=on(6,s),E=As(s,5.9),S=Ts(E.x,E.z)||1,T=it(E.x/S,0,E.z/S);return it(z[0]+T.x*b,z[2]+w,kt(.012,z[1]+T.z*b)*M)};p(h(Gm,M>0?0:1),e?30:54,g=>{let b=As(g,5.9),w=Ts(b.x,b.z)||1;return[y(g,-.0145,.0275),it(b.x/w,.12,M*b.z/w)]},.0295,.0265,{r:.007,shade:(g,b)=>{let w=b.z*M<-.3;return b.y<-.4?.5:w?.74:1}}),p(h(I5,M>0?0:1),e?30:54,g=>{let b=As(g,5.8),w=Ts(b.x,b.z)||1;return[y(g,.0065,-.0165),it(0,1,0).addScaledVector(it(b.x/w,0,M*b.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[M,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,w=e?4:8,s=S=>kt(.003,Rs(M*S)[1]-.03),z=(S,T)=>Rs(M*S)[2]+.03+.008*(1-T*T),E=[];for(let S=0;S<=b;S++){let T=y+(g-y)*S/b,_=[];for(let B=0;B<=w;B++){let D=B/w*2-1,H=S===0?.035*(1-D*D):.035*(1-D*D)*(1-S/b)**2;_.push(t(d(it(M*(T+H),z(T,D),D*s(T))),d(it(0,1,.06*D).normalize(),1),[M*(T+H),D*s(T),0,h($m,M>0?0:1)],[s(T),1,1.3,1-.3*kt(0,Po(D)-.72)/.28]))}E.push(_)}for(let S=0;S<b;S++)for(let T=0;T<w;T++)u(E[S][T],E[S][T+1],E[S+1][T+1],E[S+1][T],M<0);p(h($m,M>0?2:3),e?6:12,S=>{let T=S*2-1;return[it(M*(y+.035*(1-T*T)),z(y,T)-.01,T*(s(y)+.006)),v]},.0125,.007,{r:.004,shade:(S,T)=>T.y<-.3?.5:.95})}for(let M of[1,-1]){let g=Rs(.15),b=g[2]+.054,w=M*(g[1]-.016);p(h(Gm,M>0?2:3),4,z=>[it(.15+(z-.5)*.17,b+.0045,w),x],.023,.0085,{r:.005});let s=z=>{let E=(z-.5)*1.36*ks;return it(.15+.024*Aa(E)*(1+.1*Po(z-.5)*2),b+.052-.03*Yi(E),w)};p(h(jm,0),e?9:16,z=>[s(z),x],.0052,.0046,{r:.0044}),p(h(jm,1),2,z=>[it(.15,b+.008+.016*z,w),x],.0064,.0064,{r:.006})}return n()}var Ym=`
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
`;var ct={c:{value:new Q(0,.02,0)},axis:{value:new Le(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Zm(e,t={value:.02}){ct.level=t,e.then(o=>{ct.c.value.set(o.center[0],.02,o.center[1]);let n=0,r=[1,0];for(let i of o.polygon)for(let a of o.polygon){let l=a[0]-i[0],d=a[1]-i[1],u=l*l+d*d;u>n&&(n=u,r=[l,d])}ct.axis.value.set(r[0],r[1]).normalize(),ct.ready=!0}).catch(()=>{})}var Ha=e=>2*Math.PI/e;function Qm(e,t=ct.level.value){ct.heave.value=t-.02+.02*Math.sin(e*Ha(4.3))+.008*Math.sin(e*Ha(3.1)+1.3),ct.roll.value=.021*Math.sin(e*Ha(4.7)+.7)+.009*Math.sin(e*Ha(3.3)),ct.pitch.value=.012*Math.sin(e*Ha(3.9)+2)+.005*Math.sin(e*Ha(5)+.4)}function Jm(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Fm(t),r={value:t.matrixWorld.clone().invert()},i=e.onBeforeCompile;e.onBeforeCompile=a=>{i&&i.call(e,a),Object.assign(a.uniforms,{uBoatC:ct.c,uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch,uBoatInv:r}),n&&Object.assign(a.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||(a.uniforms.uBoatSea=ct.level);let l=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf;";a.vertexShader=l+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Nm:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),a.fragmentShader=l+(o?"":ea+Ym)+a.fragmentShader.replace("#include <opaque_fragment>",(n?Om:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-v482")}var{sin:Wn,cos:Qi,PI:j5,abs:Ls,min:e2,max:t2}=Math,gn=(e,t,o)=>new Q(e,t,o),Zc=j5*2,Nn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},yn={t:.335,w:.083,y:[.118,.283]},Fn={t:.372,w:.078,y:[.34,.418]},mr={r:.086,top:.876,foot:-1.25},Pr={r:.097,top:.868,tie:.735},Qc={s:.092,t:.052,foot:-1.15},Ro={s:.128,w:.04,y:[.04,.116],t:.7},o2=200,Jc=150,el=100,K5=()=>{let e=[],[t,o]=Nn.s,n=29,r=t,i=Array.from({length:n},(d,u)=>.15+.062*er(u+3)),a=Array.from({length:n-1},(d,u)=>.007+.01*er(u+71)),l=(o-t-a.reduce((d,u)=>d+u,0))/i.reduce((d,u)=>d+u,0);return i.forEach((d,u)=>{e.push({s:r+d*l/2,w:d*l/2,k:u}),r+=d*l+(a[u]||0)}),e};function n2(e=!1){let{piece:t,bolt:o,put:n,index:r,mesh:i}=Jr(gn(1,1,1),e,o2),[a,l]=xt.centre,[d,u]=xt.axis,h=gn(d,0,u),c=gn(-u,0,d),m=gn(0,1,0),f=(y,g,b)=>gn(a+d*y-u*g,b,l+u*y+d*g),p=1;for(let y of[-1,1])t(p++,f(Nn.s[0]+.035,y*yn.t,(yn.y[0]+yn.y[1])/2),f(Nn.s[1]-.04,y*yn.t,(yn.y[0]+yn.y[1])/2),m,(yn.y[1]-yn.y[0])/2,yn.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*y>0?.8:.92});p=10;for(let{s:y,w:g,k:b}of K5()){let w=E=>er(b*7+E)-.5,s=Nn.top-Nn.thick/2+.004*w(1),z=Nn.t;t(p++,f(y+.006*w(2),-z+.02*w(3),s+.003*w(4)),f(y-.006*w(2),z+.02*w(5),s-.003*w(4)),h,g,Nn.thick/2,{rows:9,r:.009,dark:(E,S,T,_)=>Ls(T)>z-.014?.5:(Ls(_)>.5?.5:1)*(S>0?.55:1)*(1-.3*t2(0,e2(1,(Ls(T)-.25)/.05)))})}p=50;for(let y of[-1,1]){let g=y<0?.42:-.36,b=(Fn.y[0]+Fn.y[1])/2;for(let[w,s]of[[Nn.s[0]-.012,g-.004],[g+.004,Nn.s[1]+.012]]){let z=er(p*3)-.5;t(p++,f(w,y*Fn.t+.006*z,b),f(s,y*Fn.t-.006*z,b+.003*z),c,Fn.w,(Fn.y[1]-Fn.y[0])/2,{rows:16,r:.013,dark:(S,T)=>T>.01?.66:1});let E=Math.round((s-w)/.85);for(let S=0;S<E;S++)o(f(w+(s-w)*(S+.5)/E+.05*(er(p*5+S)-.5),y*Fn.t,Fn.y[1]-6e-4),m,p*9+S-450)}}p=60;for(let y of[-1,1])for(let g of[-1,1])t(p++,f(y*xt.end[0],g*xt.end[1],Qc.foot),f(y*xt.end[0],g*xt.end[1],yn.y[0]+.004),h,Qc.s,Qc.t,{rows:6,r:.012,dark:(b,w,s)=>s>.52?.62:1});for(let y of[-1,1])t(p++,f(y*Ro.s,-Ro.t-.012*y,(Ro.y[0]+Ro.y[1])/2),f(y*Ro.s,Ro.t-.01*y,(Ro.y[0]+Ro.y[1])/2),h,Ro.w,(Ro.y[1]-Ro.y[0])/2,{rows:9,r:.01,dark:(g,b,w)=>Ls(w)<.44?.52:1});let x=60;for(let y of[-1,1])for(let g of[-1,1])o(f(y*(Ro.s+Ro.w-4e-4),g*xt.middle,.078),h.clone().multiplyScalar(y),x++);p=el;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(p++,f(0,y*xt.middle,mr.foot),f(v[g][0],y*xt.middle+v[g][1],mr.top-.02*g),h,mr.r,mr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,w,s)=>{let z=(mr.foot+mr.top)/2+s;return z<.42&&z>.1&&w*y<0?.74:1}}));let[k,M]=xt.mooring;t(p++,f(k,M,mr.foot),f(k-.004,M+.006,Pr.top),h,Pr.r,Pr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,b)=>{let w=(mr.foot+Pr.top)/2+b;return Ls(w-Pr.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,w=Pr.r*.985+.0135*.82,s=2.62,z=Math.atan2(.48-M,2.645-k),E=[],S=0,T=null,_=null;for(let H=0;H<=g;H++){let A=H/g,R=z-A*s*Zc,L=gn(k+Qi(R)*(w+.004*Wn(A*40)),M+Wn(R)*(w+.004*Wn(A*40)),Pr.tie-.003-A*s*.0135*1.92+.004*Wn(R*2+1));E.push(L)}{let H=E[g],A=z-s*Zc,R=gn(Qi(A),Wn(A),0),L=gn(Wn(A),-Qi(A),0);for(let C=1;C<=10;C++){let P=C/10;E.push(H.clone().addScaledVector(R,.016*Wn(P*2.4)).addScaledVector(L,.04*Wn(P*1.6)).add(gn(0,0,-.19*P*(.45+.55*P))))}}let B=[];E.forEach((H,A)=>{let R=f(H.x,H.y,H.z),L=E[e2(A+1,E.length-1)],C=E[t2(A-1,0)],P=f(L.x,L.y,L.z).sub(f(C.x,C.y,C.z)).normalize(),V=gn(0,0,0);_=(_||m.clone()).addScaledVector(P,-(_||m).dot(P)).normalize(),V.crossVectors(P,_),T&&(S+=R.distanceTo(T)),T=R;let Z=A===E.length-1,X=A>E.length-3?1.22:1;for(let re=0;re<b;re++){let te=re/b*Zc,q=_.clone().multiplyScalar(Qi(te)).addScaledVector(V,Wn(te));B.push(n(R.clone().addScaledVector(q,.0135*(Z?.55:X)),q,[S,te,0,Jc],[.0135,.0135,1,A<g?.86:1]))}});for(let H=0;H+1<E.length;H++)for(let A=0;A<b;A++){let R=B[H*b+A],L=B[H*b+(A+1)%b],C=B[(H+1)*b+A],P=B[(H+1)*b+(A+1)%b];r.push(R,L,C,L,P,C)}let D=(E.length-1)*b;for(let H=1;H+1<b;H++)r.push(B[D],B[D+H+1],B[D+H])}return i()}var X5=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${o2-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Jc-.5}&&id<${Jc+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${el-.5}&&id<${el+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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

  float soak=at.y-sea+.030*(coarse-.5),wet=1.-smoothstep(.021,.119,soak);
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.62,.68,.50),.55*wet); c*=1.-vec3(.40,.32,.18)*wet; c+=vec3(.018,.026,.022)*near*(1.-smoothstep(.0005,.008,abs(soak-.013)));
  return c*shade;
}
`;function r2(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),n.uniforms.uPierSea=t,n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Z1+ea+X5+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function a2(e,t){let{geometry:o}=e,{position:n,normal:r}=o.attributes;e.updateWorldMatrix(!0,!1);let i=e.matrixWorld.elements;if(Math.abs(i[1])+Math.abs(i[9])+Math.abs(i[4])+Math.abs(i[6])>.001||i[5]<=0)return;let a=1.538,l=.31,d=a+l,u=0;for(let h=0;h<n.count;h++){let c=n.getY(h)*i[5]+i[13];if(c>d||c<a-.002)continue;let m=n.getX(h)*i[0]+n.getZ(h)*i[8]+i[12],f=n.getX(h)*i[2]+n.getZ(h)*i[10]+i[14],p=a-t(m,f)+.045;if(!(p<=0||p>.61)){if(n.setY(h,n.getY(h)-p*(d-c)/(l*i[5])),r){let x=r.getX(h),v=r.getY(h)/(1+p/l),k=r.getZ(h),M=1/Math.max(1e-4,Math.sqrt(x*x+v*v+k*k));r.setXYZ(h,x*M,v*M,k*M)}u++}}return u&&(n.needsUpdate=!0,r&&(r.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),u}function s2(e,t,o,n,r,i){let a=e.position,l=e._root3q,d=n.elements,u=a.array,h=l.array;if(!(u instanceof Int16Array&&a.normalized&&h instanceof Int16Array))return()=>null;let c=a.isInterleavedBufferAttribute?a.data.stride:a.itemSize,m=a.offset||0,f=o.x/32767,p=o.y/32767,x=o.z/32767,v=d[0]/32767,k=d[5]/32767,M=d[10]/32767,y=r<=2.04?[2.04]:[1,4,8];function g(b,w,s,z,E,S,T){for(let _=b;_<w;_++){let B=t[_],D=t[_+1];if(B===D)continue;let H=h[B*4+3]*(8/32767);if(!H)continue;let A=d[12]+h[B*4]*v,R=d[13]+h[B*4+1]*k,L=d[14]+h[B*4+2]*M,C=(h[4*B]+32768>>11)*32+(h[4*B+2]+32768>>11),P=s[C];if(!P){P=new Float64Array(2+y.length*4);for(let Y=0;Y<P.length;Y+=2)P[Y]=1/0,P[Y+1]=-1/0;s[C]=P,P.number=z.push(P)-1}T[_-b]=P.number,E[0]=Math.min(E[0],A),E[2]=Math.min(E[2],L),S[0]=Math.max(S[0],A),S[2]=Math.max(S[2],L);let V=0,Z=0,X=0,re=0,te=0,q=0;for(let Y=B*c+m,ee=D*c+m;Y<ee;Y+=c){let W=u[Y],J=u[Y+2];V=Math.min(V,W),Z=Math.max(Z,W),X=Math.min(X,J),re=Math.max(re,J);let O=u[Y+1];te=Math.min(te,O),q=Math.max(q,O)}let ne=p*Math.min(1,H);P[0]=Math.min(P[0],R+te*ne),P[1]=Math.max(P[1],R+q*ne);for(let Y=0;Y<y.length;Y++){let ee=Math.min(H,y[Y]),W=2+Y*4;P[W]=Math.min(P[W],A+V*f*ee),P[W+1]=Math.max(P[W+1],A+Z*f*ee),P[W+2]=Math.min(P[W+2],L+X*x*ee),P[W+3]=Math.max(P[W+3],L+re*x*ee)}}}return(b,w)=>{let s=[],z=y.map(()=>[]),E=[1/0,0,1/0],S=[-1/0,0,-1/0],T=new Uint16Array(w-b);g(b,w,[],s,E,S,T);for(let _ of s)for(let B=0;B<y.length;B++){let D=new lt,H=2+B*4;D.min.set(_[H]-.39,_[0]-.19,_[H+2]-.39),D.max.set(_[H+1]+.39,_[1]+.02,_[H+3]+.39),z[B].push(D)}return{min:E,max:S,groups:z,knobs:i,tileOf:T}}}var i2={path_shale:.08,path_grass:.07,rod_fittings:.08},Hs=[],tl=new Mo;function c2(e){return Hs.length=0,e.traverse(t=>{t.isMesh&&i2[t.name]&&Hs.push(t)}),Hs}function Y5(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),tl.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),tl.center.distanceTo(t)-tl.radius>i2[e.name]*o}function l2(e,t,o,n=()=>null,r=()=>[],i=null,a=()=>null,l=()=>null){let d=new Pe,u=new so,h=[],c=new Pe,m=new so,f=new Q,p=new Le,x=0,v=[];function k(z,E,S,T){let _=v[x-1]||={at:new Pe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return E&&_.look&&_.at.equals(z)&&_.block===S&&_.bank===T&&(!S||S.solid)||(_.n++,_.at.copy(z),_.look=E,_.block=S,_.bank=T),_.n}let M=pi(new Pe);function y(){for(;h.length;)h.pop().isolaOccluded=!1}function g(z,E=!1){if(i)for(let S of i.bodies)S.mesh.isolaRanges=!E&&z>0&&S.shown?.[z-1]||null;for(let S of t)S.mesh.isolaRanges=z>0&&S.runs?.[z-1]?.live?S.runs[z-1]:null}let b=e.onBeforeRender,w=e.onAfterShadows,s=e.onAfterRender;return e.onBeforeRender=function(z,E,S){b.apply(this,arguments),x++;let T=o.bladeView!==!1&&!o.lodRangeOff&&S.isPerspectiveCamera&&!S.isArrayCamera;T&&u.setFromProjectionMatrix(d.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse));let _=T&&o.houseHides!==!1?n(S):null,B=T&&o.bankHides!==!1?l(S):null,D=B?_?{hides:L=>B.hides(L)||_.hides(L)}:B:_,H=T&&i?a(S):null,A=k(d,T,_,B);for(let L of t){let{mesh:C,c:P,width:V}=L;if(!P.cells)continue;let Z=(L.runs||=[])[x-1]||={starts:new Int32Array(P.cells.first.length),counts:new Int32Array(P.cells.first.length),count:0,live:!1};if(Z.live=!o.lodRangeOff,!Z.live||!C.visible||C.isolaOccluded)continue;let X=P.cells.groups[V];(Z.sight!==A||Z.boxes!==X||Z.culled!==C.frustumCulled||!Bf(Z.pass,L.pass))&&(Df(L,X,T&&C.frustumCulled?u:null,C.frustumCulled?D:null,Z),Z.sight=A,Z.boxes=X,Z.culled=C.frustumCulled,Z.pass=L.pass),!Z.count&&T&&C.frustumCulled&&(C.isolaOccluded=!0,h.push(C))}let R=null;if(i)for(let L of i.bodies){let{mesh:C}=L,P=L.shown||=[];T&&L.frame&&L.frame!==R&&(R=L.frame,m.setFromProjectionMatrix(c.copy(L.frame).invert().premultiply(d)),z?.getDrawingBufferSize&&o.roomLevels!==!1?(f.setFromMatrixPosition(S.matrixWorld).applyMatrix4(L.frame),f.grain=Pf.px/(.5*S.projectionMatrix.elements[5]*z.getDrawingBufferSize(p).y)):f.grain=0),T&&C.userData.early&&C.visible&&C.onBeforeRender(z,E,S);let V=T&&o.bodyRuns!==!1&&C.visible&&!C.isolaOccluded?i.pass(L,x-1,L.frame?m:u,L.indoors?H:L.house&&_?.solid?o.houseSelf===!1?null:_.self||null:_,L.frame?f:null,H||_&&!_.solid?0:A):null;P[x-1]=V,V&&!V.count&&(C.isolaOccluded=!0,h.push(C))}if(T&&Hs.length&&z?.getDrawingBufferSize&&o.faint!==!1){f.setFromMatrixPosition(S.matrixWorld);let L=.5*Math.abs(S.projectionMatrix.elements[5])*(z.getRenderTarget()?.height||z.getDrawingBufferSize(p).y);for(let C of Hs)C.visible&&!C.isolaOccluded&&Y5(C,f,L)&&(C.isolaOccluded=!0,h.push(C))}if(_?.solid)for(let{mesh:L,drift:C}of r())L.visible&&!L.isolaOccluded&&L.geometry.boundingBox&&_.hides(M.local(L,C))&&(L.isolaOccluded=!0,h.push(L));g(x,!0)},e.onAfterShadows=function(){y(),g(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){s&&s.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{y(),x=0,g(0)}}var Bs=-3.52,f2=.812,Ji=.28,Z5=.015,{abs:Q5,floor:u2,max:J5,min:d2,round:m2}=Math;function ex(e){let t=mt.x[0]+.12,o=mt.x[1]-.12,n=d2(Bs-mt.z[0],mt.z[1]-Bs)-.12,r=m2((o-t)/Ji),i=m2((n-.06)/Ji),a=new Q,l=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(i+1)).fill(1/0));for(let[h,c]of e)for(let m=0;m<h.count;m++){a.fromBufferAttribute(h,m).applyMatrix4(c);let f=Q5(a.z-Bs),p=u2((a.x-t)/Ji),x=u2((f-.06)/Ji),v=a.y+f2*f,k=u[a.z>Bs?1:0];for(let M of[p,p+1])for(let y of[x,x+1])M>=0&&M<=r&&y>=0&&y<=i&&(k[y*(r+1)+M]=d2(k[y*(r+1)+M],v))}return u.forEach((h,c)=>{let m=l.length/3,f=0;for(let p of h)p<1/0&&(f=J5(f,p));if(f)for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let v=h[p*(r+1)+x],k=.06+(n-.06)*p/i;if(l.push(t+(o-t)*x/r,(v<1/0?v:f-.25)-f2*k-Z5,Bs+(c?k:-k)),x&&p){let M=m+p*(r+1)+x;d.push(M,M-1,M-r-1,M-1,M-r-2,M-r-1)}}}),{pos:l,index:d}}function p2(e,t,o){let n=new Pe().copy(o.matrixWorld).invert(),r=[];e.traverse(u=>{let h=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,n.clone().multiply(u.matrixWorld)]))});let{pos:i,index:a}=ex(r);if(!a.length)return null;let l=new Qe;l.setAttribute("position",new $e(i,3)),l.setAttribute("normal",new $e(i.map((u,h)=>h%3===1?1:0),3)),l.setIndex(a);let d=new He(l,new Et({color:3809557,side:Ze}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var tx=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:r,z:i},constant:a})=>n*(n>0?t.x:o.x)+r*(r>0?t.y:o.y)+i*(i>0?t.z:o.z)+a>=1e-6),ol=128,g2=2400,h2=2;function ox(e,t=g2){let o=e.geometry,n=o?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var nx=new Pe;function v2(e,t,o,n=e.geometry.attributes.position,r=null){let i=(r?nx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,a=t?t.length:n.count,l=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,u=n.offset||0,h=n.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,c=[];for(let m=0;m<a;m+=ol*3){let f=new lt,{min:p,max:x}=f;for(let v=m,k=Math.min(a,m+ol*3);v<k;v++){let M=(t?t[v]:v)*d+u,y=l[M]*h,g=l[M+1]*h,b=l[M+2]*h,w=i[0]*y+i[4]*g+i[8]*b+i[12],s=i[1]*y+i[5]*g+i[9]*b+i[13],z=i[2]*y+i[6]*g+i[10]*b+i[14];w<p.x&&(p.x=w),w>x.x&&(x.x=w),s<p.y&&(p.y=s),s>x.y&&(x.y=s),z<p.z&&(p.z=z),z>x.z&&(x.z=z)}c.push(f.expandByScalar(o))}return c}function y2(){let e=[],t=new WeakSet,o=[],n={};function r(c,m=.02,f=!1){if(t.has(c)||!ox(c,f||c.userData.houseWarp?1:g2))return null;t.add(c),c.updateWorldMatrix(!0,!1);let p=c.geometry,x=new Map,v=c.matrixWorld.clone(),k=f?.isMatrix4?o.find(y=>y.equals(f))||o[o.push(f.clone())-1]:null;for(let y of new Set([p.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=v2(c,y?y.array:null,m,void 0,k),b=new lt;for(let w of g)b.union(w),k&&(w.room=!0,w.slack=Math.max(0,m-.02));x.set(y||n,{boxes:g,all:b,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:p.attributes.position.count})}let M={mesh:c,g:p,at:v,levels:x,runs:[],stray:m,indoors:!!f,frame:k,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Kr.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...x.values()].map(y=>y.boxes.length))};return e.push(M),M}function i(c,m=null){let f=e.find(k=>k.mesh===c),p=c.userData.lod,x=c.geometry.attributes.position;if(!f||!p||!f.at.equals(c.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let k of[p.near,p.far,...(p.fine||[]).map(M=>M.index)])if(k?.array&&!f.levels.has(k)){let M=v2(c,k.array,f.stray,v,f.frame),y=new lt;for(let g of M)y.union(g),f.frame&&(g.room=!0,g.slack=Math.max(0,f.stray-.02));f.levels.set(k,{boxes:M,all:y,bytes:k.array.BYTES_PER_ELEMENT,count:k.count}),M.length>f.most&&(f.most=M.length,f.runs.length=0)}}}function a(c,m,{whole:f,ranges:p,boxes:x,levels:v},k){let M=e.find(b=>b.mesh===c);if(!M||!M.frame||M.own||!M.levels.has(c.geometry.index))return!1;let y=[],g=new lt;for(let b=0;b<x.length;b+=6){let w=new lt;w.min.fromArray(x,b),w.max.fromArray(x,b+3),w.expandByScalar(M.stray),w.room=!0,w.slack=Math.max(0,M.stray-.02),y.push(w),g.union(w)}return M.levels.set(m,{boxes:y,all:g,bytes:m.array.BYTES_PER_ELEMENT,count:f,ranges:p,levels:v,errors:k}),y.length>M.most&&(M.most=y.length,M.runs.length=0),c.geometry.setIndex(m),c.geometry.setDrawRange(0,f),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,m,f,p,x=null,v=0){let{mesh:k,g:M,at:y}=c,g=k.geometry===M?c.levels.get(M.index||n):null;if(!g||!k.frustumCulled||!y.equals(k.matrixWorld))return null;let{count:b}=g,w=c.runs[m]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},s=Math.max(0,M.drawRange.start),z=Math.min(b,s+M.drawRange.count),E=x?x.grain:0;return v&&w.sight===v&&w.level===g&&w.block===p&&w.grain===E&&w.from===s&&w.upto===z?w.said:(w.sight=v,w.level=g,w.block=p,w.grain=E,w.from=s,w.upto=z,w.said=u(c,g,w,f,p,x,s,z))}function u(c,m,f,p,x,v,k,M){let{boxes:y,bytes:g}=m;if(f.count=f.drawn=0,!p.intersectsBox(m.all))return f;let b=tx(p,m.all);if(x?.apart?.(m.all)&&(x=null),c.own)return y.some(S=>(b||p.intersectsBox(S))&&!(x&&x.hides(S)))?null:l;if(m.ranges){let{ranges:S,levels:T,errors:_}=m,B=0,D=-1;for(let H=0;H<y.length;H++){let A=y[H];if(!(b||p.intersectsBox(A))||x&&x.hides(A))continue;let R=0;if(v){let P=Math.max(A.min.x-v.x,0,v.x-A.max.x),V=Math.max(A.min.y-v.y,0,v.y-A.max.y),Z=Math.max(A.min.z-v.z,0,v.z-A.max.z),X=Math.sqrt(P*P+V*V+Z*Z)*v.grain;for(;R<_.length&&_[R]<=X;)R++}let L=S[(H*T+R)*2],C=S[(H*T+R)*2+1];C&&(L===D?f.counts[B-1]+=C:(f.starts[B]=L*g,f.counts[B++]=C),D=L+C,f.drawn+=C)}return f.count=B,f}let w=ol*3,s=0,z=-h2-2,E=0;for(let S=Math.floor(k/w),T=Math.min(y.length,Math.ceil(M/w));S<T;S++){if(!(b||p.intersectsBox(y[S]))||x&&x.hides(y[S]))continue;let _=Math.max(k,S*w),B=Math.min(M,(S+1)*w);s&&S-z<=h2+1?f.counts[s-1]+=B-E:(f.starts[s]=_*g,f.counts[s++]=B-_),z=S,E=B}f.count=s;for(let S=0;S<s;S++)f.drawn+=f.counts[S];return f}return{add:r,boxesNow:c=>e.find(f=>f.mesh===c&&!f.frame)?.levels.get(c.geometry.index||n)?.boxes||null,has:c=>e.some(m=>m.mesh===c),levelsOf:i,graded:a,pass:d,bodies:e}}var x2={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ds(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(x2[e.name])return x2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:0}var{abs:e0,atan2:t0,ceil:w2,cos:nl,floor:Cs,max:Ps,min:rx,PI:rl,sin:al,sqrt:b2}=Math,o0=(e,t)=>b2(e*e+t*t),_o=300,Ba=.5,ax=84,pr=w2(ax/Ba),sx=.06,ix=.1,sl=.06,cx=0;function S2(e,t=.02){let{N:o,x0:n,z0:r,cw:i,ch:a,h:l}=e,d=new Float32Array(_o*pr),u=new Float32Array(_o),h=NaN,c=0,m=0,f=0,p=2*rl/_o,x=0,v=!0,k=0,M=new Float64Array(o*o).fill(-9);for(let S=0;S<o-1;S++)for(let T=0;T<o-1;T++){let _=S*o+T;M[_]=rx(l[_],l[_+1],l[_+o],l[_+o+1])}let y=new Float64Array(pr),g=new Float64Array(pr),b=new Int32Array(_o);function w(S){b[S]=k;let T=o-1,_=t+sx,B=nl(f+S*p),D=al(f+S*p),H=-1/0,A=v,R=0;for(let L=0,C=S*pr;L<pr;L++,C++){let P=y[L],V=Cs((h+B*P-n)/i-.5),Z=Cs((m+D*P-r)/a-.5),X=V<0||Z<0||V>=T||Z>=T?-9:M[Z*o+V];if(X<_)H=-1/0,A=!1;else{let re=(X-ix-c)/g[L];re>H&&(H=re),A&&(R=g[L])}d[C]=H}u[S]=R}function s(S){if(!(S.y<t-.2))return!1;if(e0(S.x-h)+e0(S.y-c)+e0(S.z-m)<sl)return!0;h=S.x,c=S.y,m=S.z,k=++cx;let T=n+o*i,_=r+o*a;if(x=Cs(o0(Ps(n-h,0,h-T),Ps(r-m,0,m-_))/Ba)*Ba,v=x<4,f=-rl,p=2*rl/_o,!v){let B=t0((r+_)/2-m,(n+T)/2-h),D=nl(B),H=al(B),A=0;for(let R of[n-h,T-h])for(let L of[r-m,_-m])A=Ps(A,e0(t0(D*L-H*R,D*R+H*L)));f=B-A,p=2*A/(_o-1)}for(let B=0;B<pr;B++)y[B]=x+(B+.5)*Ba,g[B]=x+(B+1)*Ba;return!0}function z(S){return S.bank>>1!==k&&(S.bank=k*2+(E(S)?1:0)),(S.bank&1)===1}function E({min:S,max:T}){let _=Ps(S.x-h,0,h-T.x),B=Ps(S.z-m,0,m-T.z),D=o0(_,B)-sl,H=Cs((D-x)/Ba)-2;if(H<0||H>=pr)return!1;let A=(S.x+T.x)/2-h,R=(S.z+T.z)/2-m,L=t0(R,A),C=o0(T.x-S.x,T.z-S.z)/2,P=o0(A,R);if(P<2*C)return!1;let V=C/b2(P*P-C*C),Z=P+C,X=(T.y-c+sl)/D,re=v?L-f:t0(al(L-f-p*_o/2),nl(L-f-p*_o/2))+p*_o/2,te=Cs((re-V)/p)-1,q=w2((re+V)/p)+1;if(!v&&(te<0||q>=_o))return!1;for(let ne=te;ne<=q;ne++){let Y=(ne%_o+_o)%_o;if(b[Y]!==k&&w(Y),!(d[Y*pr+H]>X)||u[Y]&&Z>u[Y]-1)return!1}return!0}return{from:s,hides:z}}var M2=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],lx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],fx=[7,4,9,9,4,11,4,0,11,11,0,13],n0=[M2,lx,fx];function E2(e,t){let o=0,n=e.length*16;for(;o<n;){let r=o+n>>1;e[r>>4]>t?n=r:o=r+1}return o*3}function z2(e,t,o){let n=e.index.array,r=n.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let i=new Uint32Array(r),a=new Float32Array(r);for(let m=0;m<r;m++){let f=m*48,p=n[f];for(let v=1;v<48;v++)if(n[f+v]!==p+M2[v])return null;let x=Math.min(4095,Math.max(0,t(p)*4096|0));i[m]=x<<16|m}i.sort();for(let m=0;m<r;m++)a[m]=t(n[(i[m]&65535)*48]);let l=E2(a,o),d=l/48,u=[],h=0;for(let m of n0)u.push(h),h+=d*m.length;let c=new n.constructor(h);for(let m=0;m<d;m++){let f=n[(i[m]&65535)*48];n0.forEach((p,x)=>{for(let v=0;v<p.length;v++)c[u[x]+m*p.length+v]=f+p[v]})}return e.setIndex(new e.index.constructor(c,1)),{split:l,seeds:a,at:u}}function il(e,{split:t,seeds:o,at:n},r,i,a){let l=E2(o,r)/48,d=a?2:Math.min(2,Math.floor(i)),u=n0[d].length,h=d<2&&l*48===t?Math.floor(l*(i-d)):0;e.setDrawRange(n[d]+h*u,(l-h)*u+(h?h*n0[d+1].length:0))}function k2(e,t){let o=e.index.array,n=o.length/3,r=new Float32Array(n);for(let h=0;h<n;h++)r[h]=t(o[h*3]);let i=4096,a=new Uint32Array(i+1),l=h=>Math.min(i-1,Math.max(0,h*i|0));for(let h=0;h<n;h++)a[l(r[h])+1]++;for(let h=0;h<i;h++)a[h+1]+=a[h];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),u=new Float32Array(n);for(let h=0;h<n;h++){let c=a[l(r[h])]++;d[c*3]=o[h*3],d[c*3+1]=o[h*3+1],d[c*3+2]=o[h*3+2],u[c]=r[h]}return e.setIndex(new be(d,1)),u}var T2=(e,t)=>{let o=0,n=e.length;for(;o<n;){let r=o+n>>1;e[r]>t?n=r:o=r+1}return o*3},Da=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function R2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:r=null}){let i={uLeafKeep:{value:e},uLeafScale:{value:o}},a=null,l=null,d=e,u=o,h=null,c=0;function m(x,v,k=!1){let M=x.geometry.index.count;if(h=k?z2(x.geometry,v,e):null,l=h?null:k2(x.geometry,v),a=x,f(d,u),h){let y=null,g=x.geometry;x.onBeforeShadow=()=>{y={...g.drawRange},il(g,h,d,1,!0)},x.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${M/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/M*100).toFixed(0)} %`)}function f(x,v,k=!1){i.uLeafKeep.value=x,i.uLeafScale.value=v,h?il(a.geometry,h,x,c,k):a&&a.geometry.setDrawRange(0,T2(l,x))}function p(x,v=0){if(c=r?Da(10,17,x)+Da(18,30,x):Da(Math.max(10,.017*v),Math.max(18,.034*v),x)+Da(Math.max(28,.049*v),Math.max(52,.096*v),x),r){let k=Da(r.from,r.to,x);d=e+(r.keep-e)*k,u=Math.min(Math.sqrt(.76/d),o)}return d}return{uniforms:i,attach:m,update:p,main:()=>f(d,u),mirror:()=>f(Math.min(t,d*(t/e)),r?u:n,!0),keep:e}}function _2({near:e=1,far:t=.3,from:o=40,to:n=90}){let r=[];function i(l,d){let u=k2(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function a(l){for(let{o:d,seeds:u}of r){let h=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),c=Math.hypot(l.position.x-h.x,l.position.z-h.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Q).x;d.geometry.setDrawRange(0,T2(u,e+(t-e)*Da(o,n,c)))}}return{attach:i,update:a}}var A2=!1;function On(e){A2||(A2=!0,Ut({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),t.appendChild(o)}function L2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function H2(e){addEventListener("error",()=>{L2()&&On("The island could not load.")}),addEventListener("unhandledrejection",()=>{L2()&&On("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),On("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function B2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var r0=8;function D2({groundY:e,every:t=.2,radius:o=.7,fade:n=1.5}){let r=Array.from({length:r0},()=>new Rt(0,0,-1e4,0)),i={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new Rt(1,1,-1,-1)}},a=-1e9,l=NaN,d=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);a=-1e9};function h(c,m){if(i.uPartNow.value=m,Math.hypot(c.x-l,c.z-d)>2.5&&u(),l=c.x,d=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(m-a>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let p=r0-1;p>1;p--)r[p].copy(r[p-1]);r[1].set(c.x,c.z,m,1),a=m}r[0].set(c.x,c.z,m,1)}let f=i.uPartBox.value;f.set(1e9,1e9,-1e9,-1e9);for(let p of r)p.w>0&&m-p.z<n&&(f.x=Math.min(f.x,p.x-o),f.y=Math.min(f.y,p.y-o),f.z=Math.max(f.z,p.x+o),f.w=Math.max(f.w,p.y+o))}return{uniforms:i,update:h,clear:u,on:i.uPartOn}}var a0=(e=.7,t=1.5)=>`
uniform vec4 uPart[${r0}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${r0-1}; i++) {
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
`;var C2=3,jt=1,ll={desk:2.2,phone:4},ux=(e,t="desk")=>Math.pow(ll[t]/Math.max(e,ll[t]),1.45),cl=30,dx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},P2={desk:2300,phone:760},mx=e=>dx[e].map(([t,o],n,r)=>{let i=n?r[n-1][0]:0;return{to:t,pairs:o,from:i,blades:Math.ceil(P2[e]*ux(i,e))}}),s0=(e,t,o)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(o,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},i0=(e,t,o)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,l=i*i*(3-2*i),d=a*a*(3-2*a),u=(h,c,m)=>h+(c-h)*m;return u(u(s0(n,r,o),s0(n+1,r,o),l),u(s0(n,r+1,o),s0(n+1,r+1,o),l),d)};function px(e,t){let o=.42*i0(.23*e+.11*t,.23*t-.11*e,1)+.33*i0(.61*e-.34*t,.61*t+.34*e,2)+.25*i0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(o-.5)*1.9+.5)),i0(.31*e-.2*t,.31*t+.2*e,4)]}function W2(e,t,o,n=320){let r=new Uint16Array(n*n*4),i=Ya.toHalfFloat;for(let l=0,d=0;l<n;l++)for(let u=0;u<n;u++){let h=e.x+(u+.5)/n*e.z,c=e.y+(l+.5)/n*e.w,m=t(h,c);r[d++]=i(m),r[d++]=i(m>-.06?Math.max(-.5,Math.min(1,o(h,c))):-.5);let[f,p]=px(h,c);r[d++]=i(f),r[d++]=i(p)}let a=new ai(r,n,n,ti,Kn);return a.magFilter=a.minFilter=jn,a.generateMipmaps=!1,a.needsUpdate=!0,a.name="turf-map",a}var hx=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${cl} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${cl}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${cl}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
`,vx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,xx=[],c0=[],gx=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function yx(e,t,o,n,r){for(let i=0;i<e.length;i++){let{normal:a,constant:l}=e[i];if(!(a.x*(t+(a.x>0?jt+.35:-.35))+a.y*(a.y>0?r+.35:n)+a.z*(o+(a.z>0?jt+.35:-.35))+l>0))return!1}return!0}function wx(e,t){let o=e.image.width,n=e.image.data,r=Ya.fromHalfFloat,i=f=>Math.floor((t.x+(f+.5)/o*t.z)/jt),a=f=>Math.floor((t.y+(f+.5)/o*t.w)/jt),l=i(0),d=a(0),u=i(o-1)-l+1,h=a(o-1)-d+1,c=new Float64Array(u*h).fill(1/0),m=new Float64Array(u*h).fill(-1/0);for(let f=0;f<o;f++)for(let p=0;p<o;p++){let x=(f*o+p)*4,v=r(n[x]);if(r(n[x+1])<=0||v<.05)continue;let k=(i(p)-l)*h+a(f)-d;c[k]=Math.min(c[k],v),m[k]=Math.max(m[k],v)}return{a:l,c:d,w:u,h,low:c,high:m}}function bx(e,t,o,n,r){let{a:i,c:a,w:l,h:d,low:u,high:h}=n,c=o.at(-1).to,m=0,f=Math.max(i,Math.floor((e.x-c)/jt)),p=Math.min(i+l-1,Math.floor((e.x+c)/jt)),x=Math.max(a,Math.floor((e.z-c)/jt)),v=Math.min(a+d-1,Math.floor((e.z+c)/jt));for(let k=f;k<=p;k++)for(let M=x;M<=v;M++){let y=k*jt,g=M*jt,b=Math.max(y-e.x,0,e.x-y-jt),w=Math.max(g-e.z,0,e.z-g-jt);if(b*b+w*w>c*c*1.0001)continue;let s=(k-i)*d+M-a,z=u[s],E=h[s];if(E<z)continue;let S=Math.max(z-e.y,0,e.y-E),T=Math.sqrt(b*b+S*S+w*w);if(T>=c||t&&!yx(t,y,g,z,E))continue;let _=xx[m]||={x:.5,z:.5,d:.5,level:0},B=0;for(;B<o.length&&!(T<o[B].to);)B++;_.x=y,_.z=g,_.d=T,_.level=B,c0[m++]=_}c0.length=m,c0.sort(gx);for(let k=0;k<m;k++)r(c0[k]);return m}function F2(e,t,o,n){t.uTurf.value=o;let r=mx(e),i=new Lo,a=new Pe,l=new so,d=new Le;i.name="fine_turf";let u=new _t({side:Ze,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:tr+zn+ui+a0()+ws+Yd+Ii+hx,fragmentShader:vx,uniforms:{...t,uMost:{value:P2[e]},uReach:{value:r.at(-1).to},uFull:{value:ll[e]},uPx:{value:.001}}});u.name="fine turf";let h=wx(o,n),c=(M,y)=>(Math.round(M/jt)-h.a)*h.h+Math.round(y/jt)-h.c,m=r.map((M,y)=>{let g=new P1,b=r[y+1],w=e==="phone"?M.to+100*M.pairs+(b&&b.pairs<M.pairs?1e3*b.pairs:0):0,s=e==="phone"?1:{3:1.14,4:1.03}[M.pairs]||1,z=[],E=[],S=Math.ceil(Math.PI*((M.to/jt+1.5)**2-Math.max(0,M.from/jt-1)**2));for(let B=0;B<M.pairs;B++){let D=B/(M.pairs-1);z.push(D,-s,w,D,s,w),B&&(E.push(B*2-2,B*2-1,B*2),B<M.pairs-1&&E.push(B*2-1,B*2+1,B*2))}g.setAttribute("position",new $e(z,3)),g.setIndex(E);let T=new R1(new Float32Array(S*4),4,!1,M.blades);T.setUsage(oi),g.setAttribute("aSquare",T),g.instanceCount=0;let _=new He(g,u);return _.name="fine_turf",_.frustumCulled=_.castShadow=_.matrixAutoUpdate=!1,_.raycast=()=>{},_.renderOrder=-1,_.layers.set(C2),i.add(_),{m:_,g,squares:T,most:S,count:0,blades:M.blades}}),f=()=>{for(let M of m)M.m.visible=M.count>0,M.g.instanceCount=M.count*M.blades,M.count&&(M.squares.clearUpdateRanges(),M.squares.addUpdateRange(0,M.count*4),M.squares.needsUpdate=!0)},p=({x:M,z:y,level:g})=>{let b=m[g];if(b.count>=b.most)return;let w=Math.sin(M*12.9898+y*78.233)*43758.5453,s=b.squares.array,z=b.count++*4;s[z]=M,s[z+1]=y,s[z+2]=w-Math.floor(w),s[z+3]=b.blades},x=new Map,v=(M,y)=>{let g=c(M,y),b=x.get(g);return b||x.set(g,b=new lt(new Q(M-.35,h.low[g]-.05,y-.35),new Q(M+jt+.35,h.high[g]+.5,y+jt+.35))),b},k={group:i,levels:r,material:u,on:!0,squares:0,update(M,y){if(i.visible=k.on&&M.position.y<24,!!i.visible){M.layers.enable(C2),M.updateMatrixWorld(),l.setFromProjectionMatrix(a.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),y.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(M.projectionMatrix.elements[5]*d.y);for(let g of m)g.count=0;k.squares=bx(M.position,l.planes,r,h,p),f()}},cut(M){if(!(!M||!i.visible)){k.squares=0;for(let y of m){let g=y.squares.array,b=0;for(let w=0;w<y.count;w++){let s=w*4;M.hides(v(g[s],g[s+1]))||(b!==w&&g.copyWithin(b*4,s,s+4),b++)}y.count=b,k.squares+=b}f()}}};return k}var Sx=e=>e!==0&&(e&1)===0,N2=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,O2=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function I2(e,t,o,n,r,i){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let a=n+Math.min(e.getY(t),e.getY(t+1))*i.y-r;if(!(a>.05&&a<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(a+.02)/i.y);return a}function q2(e,t,o,n,r){let i=1/0,a=-1/0;for(let d=t;d<t+o;d++){let u=e.getY(d);u<i&&(i=u),u>a&&(a=u)}let l=n+i*r;return l>.03&&l<1&&(a-i)*r>.02?l+.02:0}function G2(e,t,o){let n=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let i=3*(t[r]+o[r]-2),a=i+3,l=i-6,d=i-3,u=0,h=0;for(let m=0;m<3;m++){let f=e[i+m]+e[a+m]-e[l+m]-e[d+m],p=e[a+m]-e[i+m];u+=f*f/4,h+=p*p}let c=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let m=0;m<3;m++){let f=(e[i+m]+e[a+m])/2,p=f+c*(f-(e[l+m]+e[d+m])/2),x=.03*(e[a+m]-e[i+m]);e[i+m]=n(p-x),e[a+m]=n(p+x)}}}var Mx=.27,Ex=.23,fl=.22;function V2(e,t,o,n){let r=0,i=[0,0,0,0];for(let a=o;a<n;){if(!Sx(t[a*4+3])){a++;continue}let l=a*3;a+=8;let d=0,u=0,h=!1,c=0,m=0,f=0,p=0,x=0,v=0;for(let b=0;b<4;b++){let w=l+b*6,s=e[w+3]-e[w],z=e[w+4]-e[w+1],E=e[w+5]-e[w+2],S=(e[w]+e[w+3])/2,T=(e[w+1]+e[w+4])/2,_=(e[w+2]+e[w+5])/2;i[b]=Math.sqrt(s*s+z*z+E*E),i[b]>u&&(u=i[b]),b&&(d+=Math.sqrt((S-p)**2+(T-x)**2+(_-v)**2),s*c+z*m+E*f<0&&(h=!0)),c=s,m=z,f=E,p=S,x=T,v=_}if(!d||!h&&u<=Mx*d&&i[3]<=fl*1.6*u)continue;r++;let k=Math.min(1,Ex*d/u),M=0,y=0,g=0;for(let b=0;b<4;b++){let w=l+b*6,s=(e[w+3]-e[w])*M+(e[w+4]-e[w+1])*y+(e[w+5]-e[w+2])*g<0?-1:1,z=s*.5*k*(b===3&&i[3]>fl*u?fl*u/i[3]:1);for(let E=0;E<3;E++){let S=(e[w+E]+e[w+E+3])/2,T=z*(e[w+E+3]-e[w+E]);e[w+E]=Math.round(S-T),e[w+E+3]=Math.round(S+T)}M=e[w+3]-e[w],y=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return r}var zx=2.823529411764706,kx=2,Tx=130,ul=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function U2(e,t,o=0,n=65536){let{nb:r,cnt:i,pat:a,root:l,phase:d,pos:u,hf:h,col:c}=e,m=new Uint32Array(r+1),f=new Map,p=new Map;for(let b=0;b<r;b++)m[b+1]=m[b]+i[b];let x=b=>a[b]*16+i[b],v=(b,w)=>(b+512)*1024+w+512,k=b=>[l[b*3]*1,l[b*3+2]*.68];for(let b=0;b<r;b++)if(d[b]<t){let[w,s]=k(b),z=v(Math.floor(w/256),Math.floor(s/256)),E=f.get(z);E||f.set(z,E=[]),E.push(b),E=p.get(x(b)),E||p.set(x(b),E=[]),E.push(b)}let M=new Float32Array(r);for(let b=0;b<r;b++)if(d[b]<t){let w=255;for(let s=m[b];s<m[b+1];s++)w=Math.min(w,h[s*4]);M[b]=w*zx}let y=(b,w,s)=>{let z=l[b*3+1]*.033,E=Math.floor(w/256),S=Math.floor(s/256),T=0,_=0;for(let B=E-1;B<=E+1;B++)for(let D=S-1;D<=S+1;D++)for(let H of f.get(v(B,D))||[]){if(M[H]>600)continue;let A=l[H*3]*1-w,R=l[H*3+2]*.68-s,L=1/(A*A+R*R+900);T+=L*(l[H*3+1]*.033-M[H]),_+=L}return _?z-T/_:0},g=0;for(let b=0;b<r;b++){if(d[b]<t||d[b]>=n)continue;let[w,s]=k(b),z=ul(o+b),E=ul(o+b+1540483477),S=z*6.283185307179586,T=380+380*E,_=w+T*Math.cos(S),B=s+T*Math.sin(S),D=x(b),H=-1,A=1/0,R=Math.floor(_/256),L=Math.floor(B/256),C=y(b,w,s);if(C>Tx)continue;for(let q=0;q<=3&&(q-1)*256<A;q++)for(let ne=R-q;ne<=R+q;ne++)for(let Y=L-q;Y<=L+q;Y++)if(Math.max(Math.abs(ne-R),Math.abs(Y-L))===q)for(let ee of f.get(v(ne,Y))||[]){if(x(ee)!==D)continue;let W=Math.hypot(l[ee*3]*1-_,l[ee*3+2]*.68-B)+kx*Math.abs(M[ee]-C);W<A&&(A=W,H=ee)}if(H<0){let q=p.get(D);if(!q)continue;H=q[Math.floor(E*q.length)]}let P=(ul(o+b+461845907)-.5)*.9,V=Math.cos(P),Z=Math.sin(P),X=m[b]*4,re=m[H]*4,te=i[b]*4;for(let q=0;q<te;q+=4){let ne=u[re+q],Y=u[re+q+2];u[X+q]=Math.round(V*ne+Z*Y),u[X+q+1]=u[re+q+1],u[X+q+2]=Math.round(V*Y-Z*ne),h[X+q]=h[re+q],c[X+q]=c[re+q],c[X+q+1]=c[re+q+1],c[X+q+2]=c[re+q+2]}g++}return g}var hl="ISOLA_meadow_codec",Rx=843271497,ml=11,l0=1<<ml,$2=1<<23,f0=64,pl=f0+88,_x=0,Ax=1,Lx=11,Hx=12,Bx=13,Dx=14,Cx=24,Y2=32,Z2=Y2+128,Q2=Z2+64,J2=Q2+48,j2=J2+8;var K2=e=>e>>>1^-(e&1),Px=255/720,ep=8192,vl=32768,Wx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function u0(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function m0(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function d0(e,t,o,n,r){let i=m0(e,t,o,r),a=o-.5-i*n,l=o+.5-i*n,d=a>e[t]?a:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=a,e[t+1]=l,!1)}var Fx=(e,t)=>e>>t&1&&e>>t+1===0;function dl(e,t,o,n,r,i,a){let l=new Float64Array(2),d=!1;for(let u=0;u<o;u++){if(Fx(a,u))continue;if(!d){u0(l,0,e[(t+u)*4+n]),d=!0;continue}let h=e[(t+u)*4+n],c=m0(l,0,h,i),m=Math.round(c*r+l[0]),f=Math.round(c*r+l[1]);if(h!==m&&(h!==f||f===m)||!d0(l,0,h,r,i))return 0}return 1}function Nx(e,t,o){let n=255;for(let i=0;i<o;i++)e[(t+i)*4]<n&&(n=e[(t+i)*4]);let r=0;for(let i=0;i<o;i++)e[(t+i)*4]===n&&(r|=1<<i);return r}function Ox(e,t,o,n){let{nb:r,cnt:i,pat:a,root:l}=o,d=0,u=0,h=0;for(let m=0;m<r;m++){let f=i[m]=e.res(_x,8,i[m]);a[m]=e.res(Ax+(f<9?f:9),0,a[m]),d=l[m*3]=e.res(Lx,d,l[m*3]),u=l[m*3+1]=e.res(Hx,u,l[m*3+1]),h=l[m*3+2]=e.res(Bx,h,l[m*3+2])}let c=new Uint32Array(r+1);for(let m=0;m<r;m++)c[m+1]=c[m]+i[m];X2(e,o,n,c,!0),t&&X2(t,o,n,c,!1)}function X2(e,t,o,n,r){let{nb:i,cnt:a,pat:l,phase:d,pos:u,hf:h,col:c}=t,m=e.enc,f=o.w,p=o.cw,x=o.cs,v=[o.step[0],o.step[2],o.step[1]],k=v.map(S=>1/S),M=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),w=[];for(let S of Object.keys(f)){let T=new Float64Array(256);f[S].forEach((_,B)=>{_&&_.forEach((D,H)=>D.forEach((A,R)=>{T[(B*4+H)*8+R]=A}))}),w[S]=T}let s=128,z=128,E=128;for(let S=0;S<i;S++){if(d[S]<ep!==r)continue;let T=n[S],_=a[S],B=l[S],D=B===0&&_===8?0:1,H=w[B],A=p[B],R=e.res(Dx+(_<9?_:9),3,m?Nx(h,T,_):0),L=e.res(Cx+D,5,m?dl(u,T,_,0,v[0],k[0],R)|dl(u,T,_,1,v[1],k[1],R)<<1|dl(u,T,_,2,v[2],k[2],R)<<2:0),C=0,P=0,V=0,Z=!1;for(let te=0;te<_;te++){let q=(T+te)*4,ne=R>>te&1,Y=ne&&R>>te+1===0,ee=Y2+(D*8+(te<7?te:7))*8;if(Y)u[q]=e.res(ee+6,-C,u[q]),u[q+2]=e.res(ee+6,-V,u[q+2]),u[q+1]=e.res(ee+6,-P,u[q+1]);else{if(te===0)b[0]=0,b[1]=0,b[2]=0;else if(H){let K=M[0],N=M[1],$=M[2],U=te*32;for(let F=1;F<te;F++){let j=y[F*4],oe=y[F*4+1],se=y[F*4+2],ie=H[U+F-1],he=H[U+8+F-1];K+=ie*j-he*se,$+=ie*se+he*j,N+=H[U+16+F-1]*oe+H[U+24+F-1]*y[F*4+3]}b[0]=K,b[1]=N,b[2]=$}else b[0]=M[(te-1)*3],b[1]=M[(te-1)*3+1],b[2]=M[(te-1)*3+2];for(let K=0;K<3;K++){let N=q+K;if(Z&&L>>K&1){let $=v[K],U=e.res(ee+3+K,m0(g,K*2,b[K],k[K]),m?m0(g,K*2,u[N],k[K]):0),F=U*$+g[K*2],j=U*$+g[K*2+1],oe=Math.round(F),se=Math.round(j);if(oe===se)u[N]=oe;else{let ie=(oe+.5-F)/(j-F),he=ie<0?0:ie>=1?7:Math.floor(ie*8);u[N]=oe+e.res(J2+he,0,u[N]-oe)}}else u[N]=e.res(ee+K,Math.round(b[K]),u[N])}}let W=u[q],J=u[q+1],O=u[q+2];if(M[te*3]=W,M[te*3+1]=J,M[te*3+2]=O,te){let K=W-M[0],N=O-M[2];y[te*4]=K,y[te*4+1]=J-M[1],y[te*4+2]=N,y[te*4+3]=Math.sqrt(K*K+N*N)}ne&&(C+=W,P+=J,V+=O),!Y&&(Z?(L&1&&d0(g,0,W,v[0],k[0]),L&2&&d0(g,2,J,v[1],k[1]),L&4&&d0(g,4,O,v[2],k[2])):(u0(g,0,W),u0(g,2,J),u0(g,4,O),Z=!0))}let X=-1;for(let te=0;te<_;te++){let q=(T+te)*4,ne=R>>te&1,Y=Z2+(D*8+(te<7?te:7))*4,ee;if(ne&&X>=0)ee=e.res(Y,X,h[q]);else{let W=-1,J=-1;for(let K=te-1;K>=0;K--){let N=h[(T+K)*4];if(N>0&&N<255){W=K;break}J<0&&(J=K)}let O=W>=0?1:2;if(W<0&&(W=J),W>=0){let K=Math.round(h[(T+W)*4]+Px*(M[te*3+1]-M[W*3+1]));K=K<0?0:K>255?255:K,ee=e.res(Y+O,K,h[q])}else ee=e.res(Y+3,0,h[q])}h[q]=ee,ne&&X<0&&(X=ee)}let re=T*4;for(let te=0;te<_;te++){let q=(T+te)*4,ne=D*8+(te<7?te:7),Y=Q2+ne*3,ee=A&&A[te],W,J,O;if(te===0)W=z,J=s,O=E;else if(ee){let j=c[re],oe=c[re+1],se=c[re+2],ie=ee[0],he=ee[1],de=ee[2];J=j+ie[te-1],W=oe+he[te-1],O=se+de[te-1];for(let we=1;we<te;we++){let ke=re+we*4;J+=ie[we-1]*(c[ke]-j),W+=he[we-1]*(c[ke+1]-oe),O+=de[we-1]*(c[ke+2]-se)}}else J=c[q-4],W=c[q-3],O=c[q-2];let K=e.res(Y+1,Math.round(W),c[q+1]),N=K-W,$=x[ne],U=e.res(Y,Math.round(J+$[0]*N),c[q]),F=e.res(Y+2,Math.round(O+$[1]*N),c[q+2]);c[q]=U,c[q+1]=K,c[q+2]=F,te===0&&(s=U,z=K,E=F)}}}function tp(e){let t=0,o=()=>{let a=0,l=0,d;do d=e[t++],a+=(d&127)*2**l,l+=7;while(d&128);return a},n=new Uint32Array(j2*pl),r=new Uint8Array(j2*l0),i=o();for(let a=0;a<i;a++){let l=o(),d=o(),u=0,h=0;for(let c=0;c<d;c++){u+=o();let m=o();n[l*pl+u]=m|h<<16,r.fill(u,l*l0+h,l*l0+h+m),h+=m}}return{fc:n,lut:r}}var p0=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,r=n&l0-1,i=this.lut[t<<ml|r],a=this.fc[t*pl+i];if(n=(a&65535)*(n>>>ml)+r-(a>>>16),n<$2){let u=this.buf;do n=(n<<8|u[this.p++])>>>0;while(n<$2)}if(this.x=n,i<f0)return o+K2(i);let l=i-f0,d=l>>2;return o+K2(((4|l&3)<<d|this.raw(d))+f0-4)}};function op(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Rx)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return r.body=8+n,r}function Ix(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function np(e,t,o,n,r,i=!1){let a=Ix(o.nb,o.nv);for(let l=0;l<o.nb;l++)a.phase[l]=Wx(o.b0+l);return Ox(new p0(e,n.rans,n.bits),r?new p0(e,r.rans,r.bits):null,a,t),i&&!r&&U2(a,ep,o.b0,i===!0?65536:i),qx(a)}var rp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function qx(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),r=new Uint8Array(t*4),i=new Uint8Array(t*4);for(let a=0;a<t;a++)o[a*4]=e.root[a*3],o[a*4+1]=e.root[a*3+1],o[a*4+2]=e.root[a*3+2],n[a*2]=e.phase[a],r[a*4]=e.cnt[a],i[a*4]=e.pat[a];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:r.buffer,pattern:i.buffer}}function xl(e,t,o,n){let r=t instanceof Uint8Array?t:new Uint8Array(t),i=e.body+e.tablesLength+n.a,a={rans:r.subarray(i,i+n.aRans),bits:r.subarray(i+n.aRans,i+n.aRans+n.aBits)},l=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);l={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a,b:l}}function gl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Gx(e){let t={},o=[];for(let[n,[r,i,a]]of Object.entries(rp)){let l=r*i,d=a==="b",u=new Uint8Array((d?e.nb:e.nv)*l);o.push({name:n,dst:u,stride:l,blade:d}),t[n]=u.buffer}return{views:t,put(n,r){let i=e.segments[n];for(let{name:a,dst:l,stride:d,blade:u}of o)l.set(new Uint8Array(r[a]),(u?i.b0:i.v0)*d)}}}var ap=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Vx(e,t,{workerUrl:o,workers:n=4,twins:r=!1}={}){let i=op(e),a=i.segments,l=Math.min(a.length,n),d=Gx(i),u=async()=>{let c=tp(gl(i,e));for(let[m,f]of a.entries()){await new Promise(v=>setTimeout(v,0));let{a:p,b:x}=xl(i,e,t,f);d.put(m,np(c,i.params,f,p,x,r))}return{header:i,views:d.views}};if(!o||l<1||typeof Worker>"u")return u();let h=[];try{await new Promise((c,m)=>{let f=0,p=0,x=v=>{if(f>=a.length)return;let k=f++,{a:M,b:y}=xl(i,e,t,a[k]),g={i:k,seg:a[k],params:i.params,twins:r,a:ap(M),b:ap(y)};v.tables||(g.tables=gl(i,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let k=new Worker(o,{type:"module"});k.onmessage=({data:M})=>{if(M.error){m(new Error("meadow worker: "+M.error));return}try{d.put(M.i,M.views)}catch(y){m(y);return}++p===a.length?c():x(k)},k.onerror=M=>m(M.error||new Error("meadow worker: "+(M.message||"failed to start"))),h.push(k),x(k)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of h)c.terminate()}return{header:i,views:d.views}}var h0=class{constructor(t,o){this.name=hl,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[hl];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let r=performance.now();return Vx(n,this.opts.rest,this.opts).then(i=>(this.ms=performance.now()-r,i))})),this.decoded.then(n=>n.views[o.stream])):null}};async function sp(e,t,o,n){let r=new Uint32Array(e.count+1),i=new Uint16Array(e.count),a=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await n();let d=e.getX(l);r[l+1]=r[l]+d,i[l]=Math.round(t.getX(l)*65535),(!o||i[l]<32768||i[l]===65535)&&(a+=d)}return{fileStart:r,bph:i,capacity:a}}async function ip(e,t,o,n,r=!1){let i=e.position,a=e.color,l=e._height4;if(Object.keys(e).length!==3||!i?.normalized||!a?.normalized||!l?.normalized||i.itemSize!==3||a.itemSize!==3||l.itemSize!==4||i.data?.stride!==4||a.data?.stride!==4||i.offset||a.offset||l.isInterleavedBufferAttribute||i.count!==a.count||i.count!==l.count||!(i.array instanceof Int16Array&&a.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=i.array,u=a.array,h=l.array,c=t.length-1,m=t[c],f=r||m===i.count,p=f?d:new Int16Array(3*m),x=f?u:new Uint8Array(4*m);function v(k,M){let y=3*t[k],g=4*t[k];for(let b=k;b<M;b++){let w=4*t[b+1];for(let s=4*o[b];g<w;s+=4)p[y++]=d[s],p[y++]=d[s+1],p[y++]=d[s+2],x[g++]=u[s],x[g++]=u[s+1],x[g++]=u[s+2],x[g++]=h[s]}}for(let k=0;k<c;k+=8192)k&&await n(),v(k,Math.min(k+8192,c));return{position:new be(p.subarray(0,3*m),3,!0),paint(k,M,y){let g=new T1(x.subarray(4*M,4*y),4);k.setAttribute("color",new Qa(g,3,0,!0)),k.setAttribute("_height4",new Qa(g,1,3,!0))}}}var hr=e=>+(e/1048576).toFixed(1),v0="isola-visit";function cp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Ux(e){let t=new Set,o=0,n={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let i=r.geometry,a=0;for(let d of Object.values(i.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),a+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*cp(d))}i.index&&!t.has(i.index)&&(t.add(i.index),a+=i.index.count*cp(i.index)),o+=a;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";n[l]=(n[l]||0)+a}),{bytes:o,by:n}}function $x(e,t=[]){let o=new Set,n=0,r=[],i=a=>{if(!a||!a.isTexture||a.isRenderTargetTexture||o.has(a)||!a.image)return;o.add(a);let l=a.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let h=d*u*(a.isCompressedTexture?1:4)*(a.generateMipmaps||a.isCompressedTexture&&a.mipmaps&&a.mipmaps.length>1?4/3:1);n+=h,r.push({name:a.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:hr(h)})};e.traverse(a=>{let l=a.material?[].concat(a.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])i(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))i(u&&u.value)}});for(let a of t)i(a);return r.sort((a,l)=>l.mb-a.mb),{bytes:n,list:r}}function lp(e){let{renderer:t,scene:o}=e,n=[],r=!1,i=null;try{let h=localStorage.getItem(v0);(h==="loading"||h==="ready")&&(i="died while "+h),localStorage.setItem(v0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(v0,"left")}catch{}});let a=null,l=-1e9,d=(h=!0)=>{let c=performance.now();(h||!a||c-l>1e4)&&(a={geo:Ux(o),tex:$x(o,e.extraTextures||[])},l=c);let{geo:m,tex:f}=a,p=(e.targets?e.targets():[]).map(w=>({...w,mb:hr(w.w*w.h*w.bpp)})),x=+p.reduce((w,s)=>w+s.mb,0).toFixed(1),v=n.slice().sort((w,s)=>w-s),k=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,M=performance.memory?hr(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=w=>y[w]===void 0?null:Math.round(y[w]-y.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:hr(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((w,s)=>s[1]-w[1]).slice(0,12).map(([w,s])=>[w,hr(s)])),texturesMB:hr(f.bytes),textures:f.list.slice(0,12),targetsMB:x,targets:p,totalMB:+(hr(m.bytes)+hr(f.bytes)+x+(M||0)).toFixed(0),heapMB:M,frame:k,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:r,lastVisit:i}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let c=d(!1),m=c.tier||{};u.textContent=[`${c.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(n.push(h),n.length>240&&n.shift())},ready(){r=!0;try{localStorage.setItem(v0,"ready")}catch{}},snapshot:d}}var jx=.7,fp=.7,up=1.3,Kx=1.5,yl=.25,Xx=[2,3];function dp({camera:e,grid:t,eye:o=1.8,pad:n=jx}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function i(p){let v=p.geometry.attributes.position;p.updateWorldMatrix(!0,!1);let k=new Q,M=new lt().setFromObject(p),y={N:112,x0:M.min.x,z0:M.min.z,cw:(M.max.x-M.min.x)/112,ch:(M.max.z-M.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){k.fromBufferAttribute(v,g).applyMatrix4(p.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((k.x-y.x0)/y.cw))),s=Math.min(111,Math.max(0,Math.floor((k.z-y.z0)/y.ch)))*112+b;k.y>y.h[s]&&(y.h[s]=k.y)}for(let g=0;g<6;g++){let b=y.h.slice();for(let w=0;w<112;w++)for(let s=0;s<112;s++){let z=w*112+s;if(b[z]>-1e8)continue;let E=-1e9;for(let[S,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let _=s+S,B=w+T;if(_<0||B<0||_>=112||B>=112)continue;let D=b[B*112+_];D>E&&(E=D)}E>-1e8&&(y.h[z]=E)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);r.grid=y}function a(p,x){let v=r.grid;if(!v)return 0;let k=(p-v.x0)/v.cw-.5,M=(x-v.z0)/v.ch-.5;if(k<-1||M<-1||k>v.N||M>v.N)return 0;let y=Math.min(v.N-2,Math.max(0,Math.floor(k))),g=Math.min(v.N-2,Math.max(0,Math.floor(M))),b=Math.min(1,Math.max(0,k-y)),w=Math.min(1,Math.max(0,M-g)),s=v.h,z=v.N,E=s[g*z+y]*(1-b)+s[g*z+y+1]*b,S=s[(g+1)*z+y]*(1-b)+s[(g+1)*z+y+1]*b;return E*(1-w)+S*w}let l=new Q,d=new Q;function u(p,x,v){p.updateWorldMatrix(!0,!1),p.geometry.computeBoundingBox();let k=new Q;p.matrixWorld.decompose(new Q,new xo,k);let M=p.geometry.boundingBox.clone();M.min.x-=x/k.x,M.max.x+=x/k.x,M.min.y-=x/k.y,M.max.y+=x/k.y,M.min.z-=x/k.z,M.max.z+=x/k.z,r.boxes.push({mat:p.matrixWorld.clone(),inv:p.matrixWorld.clone().invert(),bb:M,tag:v})}function h(p,x){p.updateWorldMatrix(!0,!1);let v=p.geometry.attributes.position,k=new Q,M=[],y=0,g=0,b=-1e9;for(let D=0;D<v.count;D+=Math.max(1,Math.floor(v.count/2e3)))k.fromBufferAttribute(v,D).applyMatrix4(p.matrixWorld),M.push([k.x,k.z]),y+=k.x,g+=k.z,b=Math.max(b,k.y);y/=M.length,g/=M.length;let w=0,s=0,z=0;for(let[D,H]of M)w+=(D-y)**2,s+=(D-y)*(H-g),z+=(H-g)**2;let E=.5*Math.atan2(2*s,w-z),S=Math.cos(E),T=Math.sin(E),_=1e9,B=-1e9;for(let[D,H]of M){let A=(D-y)*S+(H-g)*T;_=Math.min(_,A),B=Math.max(B,A)}r.lines.push({ax:y+S*_,az:g+T*_,bx:y+S*B,bz:g+T*B,r:x,top:b+x})}function c(p,x){let v=p.dot(x);v<0&&p.addScaledVector(x,-v)}function m(p){let x=1e9;for(let k of r.boxes)x=Math.min(x,k.bb.clampPoint(l.copy(p).applyMatrix4(k.inv),l).applyMatrix4(k.mat).distanceTo(p));for(let k of r.lines){let M=k.bx-k.ax,y=k.bz-k.az,g=Math.min(1,Math.max(0,((p.x-k.ax)*M+(p.z-k.az)*y)/(M*M+y*y||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(p.x-k.ax-g*M,p.z-k.az-g*y)-k.r),Math.max(0,p.y-k.top)))}let v=r.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(p.x-v.x,p.z-v.z)-v.r),Math.max(0,p.y-v.top)))),x}function f(p){let x=e.position;for(let g of r.boxes){if(l.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let b=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],w=0;for(let s=1;s<6;s++)b[s]<b[w]&&(w=s);w===0?l.x=g.bb.min.x:w===1?l.x=g.bb.max.x:w===3?l.y=g.bb.max.y:w===4?l.z=g.bb.min.z:l.z=g.bb.max.z,x.copy(l.applyMatrix4(g.mat)),p&&(d.set(w===0?-1:w===1?1:0,w===3?1:0,w===4?-1:w===5?1:0).transformDirection(g.mat),c(p,d))}for(let g of r.lines){if(x.y>g.top)continue;let b=g.bx-g.ax,w=g.bz-g.az,s=b*b+w*w||1,z=Math.min(1,Math.max(0,((x.x-g.ax)*b+(x.z-g.az)*w)/s)),E=x.x-(g.ax+z*b),S=x.z-(g.az+z*w),T=Math.hypot(E,S);if(T<g.r){let _=g.r/Math.max(T,1e-4);x.x=g.ax+z*b+E*_,x.z=g.az+z*w+S*_,p&&T>1e-4&&c(p,d.set(E/T,0,S/T))}}let v=r.trunk;if(v&&x.y<v.top){let g=x.x-v.x,b=x.z-v.z,w=Math.hypot(g,b);if(w<v.r){let s=v.r/Math.max(w,1e-4);x.x=v.x+g*s,x.z=v.z+b*s,p&&w>1e-4&&c(p,d.set(g/w,0,b/w))}}let k=m(x);r.close=k<Xx[r.close?1:0];let M=r.close?Math.min(e.near,yl):r.was&&!r.hold?Kx:e.near;r.was=r.close,M!==e.near&&(e.near=M,e.updateProjectionMatrix());let y=Math.max(1.2,a(x.x,x.z)+r.eye);x.y<y&&(x.y=y,p&&p.y<0&&(p.y=0))}return{COLLIDE:r,solid:m,groundY:a,registerBox:u,registerLine:h,buildGroundGrid:i,collideCamera:f}}function mp({camera:e,controls:t,canvas:o,hud:n,stickEl:r,collideCamera:i,fov0:a,touchFirst:l,onHeroKey:d,groundY:u=null,locked:h=()=>!1}){let c=n,m=0,f={on:!0,vel:new Q,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:a,push:{f:0,r:0}};function p(){let R=new Q;e.getWorldDirection(R),f.pitch=Math.asin(Xo.clamp(R.y,-1,1)),f.yaw=Math.atan2(-R.x,-R.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let x={f:0,r:0},v=!1;function k(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),v=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let M=R=>{R.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",R=>{if(!(h()||!f.on||R.button>1)&&(R.pointerType==="touch"&&k(),!f.drag)){f.drag=!0,f.dragId=R.pointerId,f.lastX=R.clientX,f.lastY=R.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(R.pointerId)}catch{}}}),addEventListener("pointermove",R=>{if(h()||!f.on||!f.drag||R.pointerId!==f.dragId)return;let L=R.pointerType==="touch"?.003:.0016,C=P=>Math.max(-150,Math.min(150,P));f.lookX-=C(R.clientX-f.lastX)*L,f.lookY-=C(R.clientY-f.lastY)*L,f.lastX=R.clientX,f.lastY=R.clientY}),addEventListener("pointerup",M),addEventListener("pointercancel",M),o.addEventListener("lostpointercapture",M),o.addEventListener("contextmenu",R=>{R.preventDefault(),f.drag&&M({pointerId:f.dragId})});let y=r.querySelector(".knob"),g={id:-1,cx:0,cy:0,R:40};function b(R){let L=R.clientX-g.cx,C=R.clientY-g.cy,P=Math.hypot(L,C),V=Math.min(P/g.R,1),Z=P>0?L/P:0,X=P>0?C/P:0,re=V<.12?0:(V-.12)/.88;x.r=Z*re,x.f=-X*re,y.style.transform=`translate(${(Z*V*g.R).toFixed(1)}px, ${(X*V*g.R).toFixed(1)}px)`}function w(R){R&&R.pointerId!==g.id||(g.id=-1,x.f=x.r=0,r.classList.remove("live"),y.style.transform="")}r.addEventListener("pointerdown",R=>{if(h()||g.id>=0)return;k();let L=r.getBoundingClientRect();g.cx=L.left+L.width/2,g.cy=L.top+L.height/2,g.id=R.pointerId,r.classList.add("live");try{r.setPointerCapture(R.pointerId)}catch{}b(R),R.preventDefault()}),r.addEventListener("pointermove",R=>{R.pointerId===g.id&&b(R)}),r.addEventListener("pointerup",w),r.addEventListener("pointercancel",w),r.addEventListener("lostpointercapture",w),l&&k();function s(R){if(h())return;let C=R>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!A()?1:1-Math.exp(-R*14),P=f.lookX*C,V=f.lookY*C;f.lookX-=P,f.lookY-=V,f.yaw+=P,f.pitch=Xo.clamp(f.pitch+V,-1.25,1.25);let Z=f.yaw,X=f.pitch,re=Math.cos(X);f.push.f=(S.w?1:0)-(S.s?1:0)+x.f,f.push.r=(S.d?1:0)-(S.a?1:0)+x.r;let te=f.ground,q=te&&te.update(e.position,R),ne=!!(q&&q.walk),Y=ne?_.set(-Math.sin(Z),0,-Math.cos(Z)):_.set(-Math.sin(Z)*re,Math.sin(X),-Math.cos(Z)*re),ee=B.set(Math.cos(Z),0,-Math.sin(Z)),W=D.set(0,0,0);S.w&&W.add(Y),S.s&&W.sub(Y),S.d&&W.add(ee),S.a&&W.sub(ee),(x.f||x.r)&&W.addScaledVector(Y,x.f).addScaledVector(ee,x.r);let J=W.lengthSq()>0,O=u?u(e.position.x,e.position.z):0,K=O>.15?1-Math.min(1,Math.max(0,(e.position.y-O-6)/14)):0,N=q?q.speed:18,$=N+(Math.min(N,9)-N)*K;if(J){let F=W.length();W.multiplyScalar($*Math.min(F,1)/F)}let U=J?4:6;if(J&&(m+=R,m>=.65&&c.classList.add("used")),f.vel.lerp(W,1-Math.exp(-R*U)),!J&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,R),ne)te.constrain(e.position,f.vel,R);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let F=e.position.x-14.5,j=e.position.z,oe=Math.hypot(F,j);oe>300&&(e.position.x=14.5+F*300/oe,e.position.z=j*300/oe)}f.roll=0,e.rotation.set(X,Z,0,"YXZ"),ne||i(f.vel),t.target.copy(e.position).addScaledVector(Y,60)}let z=new Set(["w","a","s","d"]);function E(R){return R instanceof Element&&!!R.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",R=>{if(h()||R.repeat||R.isComposing||R.metaKey||R.ctrlKey||R.altKey||E(R.target))return;let L=R.key.toLowerCase();if(L==="h"){f.ground?.guiding||d();return}z.has(L)&&(S[L]=!0,c.querySelector(`[data-key="${L}"]`).classList.add("held"),R.preventDefault())}),addEventListener("keyup",R=>{let L=R.key.toLowerCase();z.has(L)&&(S[L]=!1,c.querySelector(`[data-key="${L}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function T(){for(let R in S)S[R]=!1;c.querySelectorAll(".held").forEach(R=>R.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),w()}addEventListener("blur",T),addEventListener("focusin",R=>{E(R.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let _=new Q,B=new Q,D=new Q;function H(R){if(h()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(_),_.y=0,_.lengthSq()<1e-6))return;_.normalize(),B.set(-_.z,0,_.x);let L=Math.max(t.getDistance(),8)*.2*R;D.set(0,0,0),S.w&&D.addScaledVector(_,L),S.s&&D.addScaledVector(_,-L),S.d&&D.addScaledVector(B,L),S.a&&D.addScaledVector(B,-L),e.position.add(D),t.target.add(D);let C=t.target.x-14.5,P=t.target.z,V=Math.hypot(C,P);if(V>260){let Z=260/V,X=new Q(C*(Z-1),0,P*(Z-1));t.target.add(X),e.position.add(X)}}function A(){return S.w||S.a||S.s||S.d||!!(x.f||x.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:x,KEYS:S,syncFromCamera:p,fly:s,walk:H,releaseMovement:T,enableTouch:k,active:A,get touchActive(){return v}}}function pp({renderer:e,q:t,touchFirst:o,dev:n,knobs:r,mirrorTarget:i,onDprChange:a,light:l=!1,hooks:d={}}){let u=o||t.get("tier")==="phone"||l;u&&(r.shadow=2048),n&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let h=H=>Math.min(H,l?1:u?1.5:2),c=h(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,f=m(),p=u?2e6:42e5,x=H=>{let A=innerWidth*innerHeight*H*H;return A>p?H*Math.sqrt(p/A):H},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},k=1/0;function M(){e.setDrawingBufferSize(innerWidth,innerHeight,x(f)),a()}function y(H){f=H,M()}let g,b=!1;function w(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function s(){return b?(b=!1,M(),!0):!1}function z(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=h(devicePixelRatio),f=Math.min(m(),k),w(),z()},{once:!0})}z();function E(H){let A=[];if(H.dpr!==void 0){if(H.dpr>=f)return null;let R=k;k=H.dpr,y(Math.min(f,k)),A.push(()=>{k=R,y(Math.min(m(),k))})}if(H.mirror){let R=i();if(!R)return null;let L=R.width;R.setSize(H.mirror,H.mirror),A.push(()=>R.setSize(L,L))}if(H.shadow){let R=r.shadow;r.shadow=Math.min(r.shadow||4096,H.shadow),A.push(()=>{r.shadow=R})}if(H.mirrorHalf){let R=r.mirrorHalf;r.mirrorHalf=!0,A.push(()=>{r.mirrorHalf=R})}if(H.shadowHold){let R=r.shadowHold;r.shadowHold=!0,A.push(()=>{r.shadowHold=R})}if(H.kuwHalf&&d.kuwHalf){let R=d.kuwHalf(!0);A.push(()=>d.kuwHalf(R))}if(H.samples!==void 0&&d.samples){let R=d.samples(H.samples);A.push(()=>d.samples(R))}if(H.bladeNear!==void 0&&d.bladeNear){let R=d.bladeNear(H.bladeNear);A.push(()=>d.bladeNear(R))}return v.applied.push(H),console.info("tier: "+JSON.stringify(H)+" (late frames)"),()=>{for(let R of A)R();v.applied.splice(v.applied.lastIndexOf(H),1),console.info("tier: back from "+JSON.stringify(H))}}let S=2e3,T=1e4;function _(H){return H.sort((A,R)=>A-R),H[Math.floor(H.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let H=[],A=0,R=performance.now(),L=C=>{let P=C-R;R=C,P>0&&P<200&&(H.push(P),A+=P),A>=S&&H.length>=30&&(v.period=Math.min(v.period,_(H)),H.length=0,A=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(L)};requestAnimationFrame(C=>{R=C,requestAnimationFrame(L)})}function B(H,A,R=20){if(H>=200||(v.dts.push(H),v.span+=H,v.span<S||v.dts.length<30))return;let L=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,_(L));let C=Math.max(1.5*v.period,R),P=0;for(let Z of L)Z>C&&P++;if(v.late=P/L.length,v.late>.2){if(v.calm=0,A-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let Z=v.step++,X=E(v.ladder[Z]);if(X){v.undo.push({i:Z,undo:X}),v.lastDown=A;break}}return}v.calm=v.late<.02?v.calm+S:0;let V=v.undo[v.undo.length-1];v.calm<T||!V||(v.ups[V.i]||0)>=2||(v.undo.pop(),V.undo(),v.step=V.i,v.ups[V.i]=(v.ups[V.i]||0)+1,v.calm=0,v.lastStepUp=A)}return{memory:u,light:l,TIER:v,get dpr(){return f},fitDpr:x,applyDpr:y,tierApply:E,tierStep:B,wholeLadder:()=>{for(let H of v.ladder)E(H);v.step=v.ladder.length},requestResize:w,resizeForFrame:s,get resizePending(){return b}}}function wl(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function hp(e){let o=new Uint8Array(131072),n=30263;function r(c,m){let f=new Float32Array(c*m);for(let p=0;p<f.length;p++)n=Math.imul(n,1664525)+1013904223>>>0,f[p]=n/4294967296-.5;return(p,x)=>{let v=p*c/256,k=x*m/256,M=Math.floor(v),y=Math.floor(k),g=v-M,b=k-y,w=s=>f[s*c+M]*(1-g)+f[s*c+(M+1)%c]*g;return w(y)*(1-b)+w((y+1)%m)*b}}let i=r(256,256),a=r(108,132),l=r(36,95),d=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let m=0;m<256;m++){let f=2*(c*256+m),p=l(m,c);o[f]=u(.54*i(m,c)+.67*a(m,c)+.38*p),o[f+1]=u(1.08*d(m,c)+.46*p)}let h=new e.DataTexture(o,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}function vp({renderer:e,samples:t,halfKuwahara:o=!1}){let n=new Xn(2,2,{minFilter:jn,magFilter:jn,colorSpace:un,samples:t});n.depthTexture=new ri(2,2),n.depthTexture.type=y1;let r=new Xr,i=new E1(-1,1,1,-1,0,1),a=new _t({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:hp(Fe)},tDiffuse:{value:n.texture},tDepth:{value:n.depthTexture},tBox:{value:null},uRes:{value:new Le(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new He(new Yn(2,2),a));let l=o,d,u;function h(){let S=l?jn:gr,T={type:Kn,minFilter:S,magFilter:S,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Xn(2,2,{...T,minFilter:gr,magFilter:gr}),u=new Xn(2,2,T)}h();let c=new _t({glslVersion:V0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new _t({glslVersion:V0,uniforms:{tA:{value:null},uStep:{value:new Le}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),f=new Xr,p=new Xr;f.add(new He(new Yn(2,2),c)),p.add(new He(new Yn(2,2),m));let x=(()=>{let S=e.getContext();return!!(S.getExtension("EXT_color_buffer_float")||S.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let S=e.getPixelRatio(),T=Math.floor(innerWidth*S),_=Math.floor(innerHeight*S);n.setSize(T,_);let B=l?.5:1;d.setSize(Math.ceil(T*B),Math.ceil(_*B)),u.setSize(d.width,d.height),a.uniforms.tDepth.value=n.depthTexture,a.uniforms.uRes.value.set(T,_)}v();let k=null,M=S=>{k=S};function y(S,T,_){a.uniforms.uNear.value=T.near,a.uniforms.uFar.value=T.far,e.setRenderTarget(n),e.render(S,T);let B=k?k(n,T):n.texture;a.uniforms.tDiffuse.value=B;let D=x&&!_.kuwLoop&&a.uniforms.uRadius.value===4&&a.uniforms.uMix.value>.001;if(D){let R=c.uniforms;R.tA.value=B,R.uStep.value.set(1/n.width,0),e.setRenderTarget(d),e.render(f,i),m.uniforms.tA.value=d.texture,m.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(p,i),a.uniforms.tBox.value=u.texture}let H=a.defines,A=a.uniforms.uCel.value>.001?1:0;(H.FAST!==+D||H.CEL!==A)&&(H.FAST=+D,H.CEL=A,a.needsUpdate=!0),e.setRenderTarget(null),e.render(r,i)}async function g(S,T,_=null,B=[]){let D=e.getRenderTarget(),H=S.fog;try{e.setRenderTarget(n);let A=_?e.compileAsync(b(_),T,S):e.compileAsync(S,T),R=null;try{S.fog=null,R=B.length&&e.compileAsync(b(B),T,S)}finally{S.fog=H}let L=x&&Promise.all([f,p].map(P=>e.compileAsync(P,i)));e.setRenderTarget(null),a.defines.FAST=+x;let C=e.compileAsync(r,i);await Promise.all([A,R,L,C])}finally{e.setRenderTarget(D)}}let b=S=>({traverse:T=>S.forEach(T),traverseVisible(){}});function w(S,T,_){let B=e.getRenderTarget();try{e.setRenderTarget(n),e.compile(b([S]),_,T)}finally{e.setRenderTarget(B)}}function s(S){n.samples!==S&&(n.samples=S,n.dispose())}function z(S){l!==!!S&&(l=!!S,h(),v())}return{material:a,resize:v,render:y,setDay:M,prepare:g,prepareOne:w,targets:()=>[{name:"painterly "+n.samples+"x",w:n.width,h:n.height,bpp:8*(n.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:s,setKuwaharaHalf:z,get kuwaharaHalf(){return l},get samples(){return n.samples},get target(){return n}}}function x0(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function xp(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),r=Math.max(o.y-t.z,0,t.z-o.y-o.w),i=Math.hypot(n,r);return i<=8?1:1-x0(8,32,i)*(1-x0(.06,.16,(t.y-.02)/i))}function gp(e,t,o,n){let r=e?.tex?.image,i=e?.uniforms?.uGroundBox?.value;if(!r?.data||!i||t.y>10||t.y<.5)return o;let{width:a,height:l,data:d}=r,u=(t.x-i.x)*a/i.z-1,h=(t.z-i.y)*l/i.w-1;if(!(u>=-.5&&h>=-.5&&u<a-1&&h<l-1))return o;let c=Math.max(0,u),m=Math.max(0,h),f=Math.floor(c),p=Math.floor(m),x=c-f,v=m-p,k=4*(f+p*a)+3,M=k+4*a,y=d[k]+(d[k+4]-d[k])*x,g=d[M]+(d[M+4]-d[M])*x,b=8-(y+(g-y)*v)*(16/255),w=x0(2.9,6.3,b)*(1-x0(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*w}var Ws=class e extends He{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ni;let n=this,r=o.color!==void 0?new Ye(o.color):new Ye(8355711),i=o.textureWidth||512,a=o.textureHeight||512,l=o.clipBias||0,d=o.shader||e.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,h=new M1,c=new Q,m=new Q,f=new Q,p=new Pe,x=new Q(0,0,-1),v=new Rt,k=new Q,M=new Q,y=new Rt,g=new Pe,b=new Pe,w=this.camera,s=new Xn(i,a,{samples:u,type:Kn}),z=new Pe;this.projectionInverse=z,o.soft&&(s.texture.generateMipmaps=!0,s.texture.minFilter=x1,s.depthTexture=new ri(i,a));let E=new _t({name:d.name!==void 0?d.name:"unspecified",uniforms:S1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});E.uniforms.tDiffuse.value=s.texture,E.uniforms.color.value=r,E.uniforms.textureMatrix.value=g,this.material=E,this.onBeforeRender=function(S,T,_){if(n.holdAll&&!n.holdDirection||(m.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),p.extractRotation(n.matrixWorld),c.set(0,0,1),c.applyMatrix4(p),k.subVectors(m,f),k.dot(c)>0))return;if(k.reflect(c).negate(),k.add(m),p.extractRotation(_.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),M.subVectors(m,x),M.reflect(c).negate(),M.add(m),w.position.copy(k),n.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(c),w.lookAt(M),w.far=_.far,w.updateMatrixWorld(),w.projectionMatrix.copy(_.projectionMatrix),w.projectionMatrix.elements[8]*=-1,n.margin>1){let L=w.projectionMatrix.elements,C=n.margin;L[0]/=C,L[5]/=C,L[8]/=C,L[9]/=C}{let L=w.projectionMatrix.elements,C=L[14]/(L[10]-1),P=6e4;L[10]=-(P+C)/(P-C),L[14]=-2*P*C/(P-C)}b.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(c,m),h.applyMatrix4(w.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=w.projectionMatrix;if(y.x=(Math.sign(v.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(v.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14],v.multiplyScalar(2/v.dot(y)),B.elements[2]=v.x,B.elements[6]=v.y,B.elements[10]=v.z+1-l,B.elements[14]=v.w,n.holdTexture)return;z.copy(B).invert(),n.visible=!1;let D=S.getRenderTarget(),H=S.xr.enabled,A=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(s),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(T,w),S.xr.enabled=H,S.shadowMap.autoUpdate=A,S.setRenderTarget(D);let R=_.viewport;R!==void 0&&S.state.viewport(R),n.visible=!0},this.getRenderTarget=function(){return s},this.dispose=function(){s.dispose(),n.material.dispose()}}};Ws.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yp(e){let t=null,o=!1,n=!1,r=!1,i=0,a=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(n=r=!1,i=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<i||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(a,t),i=l+(r?75:240)))},end(){o&&(e.endQuery(a),o=!1)}}}function wp(e,t,o,n,r=!1){return e&&o>=0&&o<(t?330:r?125:n?63:32)}function bp({renderer:e,camera:t,scene:o,memoryTier:n,time:r,shadow:i,boatWaterline:a,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:h,MIRROR_KEEP:c,LOD:m,knobs:f,applyBladeLod:p,skip:x=[],leaf:v=null,holdFrame:k=null,lods:M=null}}){let y=new Ws(new ii(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=n?1.12:1;{let A=e.getContext();!A.getExtension("EXT_color_buffer_float")&&!A.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=g1)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uTime=r,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:i.matrix,uShMap:i.map,uShSize:i.size,uShOn:i.on,uShLite:i.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Q)},g.uniforms.uBoatCenter={value:new Le},a.then(A=>{Yx(A).forEach((R,L)=>g.uniforms.uBoatPlanes.value[L].set(...R)),g.uniforms.uBoatCenter.value.set(...A.center),g.uniforms.uBoatPointCount.value=A.polygon.length}).catch(A=>console.error(A));let b=y.getRenderTarget(),w=yp(e.getContext()),s=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new Le(1,1)},uMirrorSize:{value:new Le(b.width,b.height)},uSoft:{value:new Le(.008,1)}}),g.uniforms.uSun=l;let z=Array.from({length:6},()=>new Rt(0,0,0,0));g.uniforms.uRip={value:z},g.uniforms.uGlitter={value:new Rt(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch}),g.uniforms.uCamF={value:new Le(0,-1)},g.uniforms.uVfov={value:Xo.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:Zr.bed}),n&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let A of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+A.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=u1,g.blendSrcAlpha=d1,g.blendDstAlpha=m1),g.vertexShader=`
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
    ${fo}
    ${u?`#define WATER_GROUND
`+zn+V1:""}
    ${Lu}
    ${Q1}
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
    }`;{let A=y.onBeforeRender,R=new so,L=new Pe,C=[];y.drawMirror=function(...V){if(f.noMirror)return;let Z=f.mirrorHoldMode!=="texture";y.holdAll=S&&Z,y.holdDirection=f.mirrorHoldMode==="direction",y.holdTexture=S&&!Z;let X=()=>{A.apply(this,V);let ne=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(ne[0]/2,ne[5]/2),g.uniforms.uMirrorSize.value.set(b.width,b.height)};if(S){(!y.holdAll||y.holdDirection)&&X();return}T.copy(t.matrixWorld),_.copy(t.projectionMatrix),s=performance.now(),M&&M.mirror(),h.value=1;let re=i.lite.value;re&&f.mirrorPlain!==!1&&(i.lite.value=2);let te=c.value;f.mirrorKeep===void 0&&(c.value=gp(u,t.position,te,n));let q=f.mirrorKeep===void 0?xp(u,t.position):0;p(t,c.value,m.value>=.5,f.lodRangeOff,!0,q),v&&v.mirror();for(let ne of x)C.push(ne.visible),ne.visible=!1;try{X()}finally{h.value=0,i.lite.value=re,c.value=te;for(let ne=x.length-1;ne>=0;ne--)x[ne].visible=C.pop();v&&v.main(),M&&M.main(),p(t,1,m.value>=.5,f.lodRangeOff)}};let P=o.onAfterShadows;o.onAfterShadows=function(V,Z,X){P&&P.apply(this,arguments),!(X!==t||!y.visible)&&(L.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),R.setFromProjectionMatrix(L),(!y.frustumCulled||R.intersectsObject(y))&&y.drawMirror(V,Z,X))},y.onBeforeRender=function(V,Z,X){X===t&&w.begin(performance.now())},y.onAfterRender=function(V,Z,X){X===t&&w.end()}}y.renderOrder=1,o.add(y);let E=new Q,S=!1,T=new Pe,_=new Pe,B=()=>f.mirrorHold!==void 0&&f.mirrorHold!==null?!!f.mirrorHold:(f.mirrorHalf!==void 0?f.mirrorHalf:n)&&!f.mirrorEveryFrame&&!!(k?k():(D++&1)===1),D=0;function H(A,R,L=!1,C=null){let P=C?Math.hypot(A.position.x-C.x,A.position.z-C.z):1/0,V=L?0:Xo.smoothstep(P,3.2,6.4);R.value=y.position.y=.02+V*(Y1(g.uniforms.uTime.value)-.02),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),A.updateWorldMatrix(!0,!1);let Z=T.equals(A.matrixWorld)&&_.equals(A.projectionMatrix),X=w.update(Z),re=performance.now()-s;f.mirrorHold!=null||f.mirrorEveryFrame||f.mirrorHalf===!1?S=B()&&(f.mirrorHold!=null||Z):S=wp(Z,X,re,n,B()),!(S&&f.mirrorHoldMode!=="texture")&&(A.getWorldDirection(E),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-E.y,0),1),y.material.uniforms.uVfov.value=Xo.degToRad(A.fov),E.y=0,E.lengthSq()>1e-6&&(E.normalize(),y.material.uniforms.uCamF.value.set(E.x,E.z)))}return{mesh:y,updateCamera:H,ripples:z}}function Yx({polygon:e,center:t}){return e.map(([o,n],r)=>{let[i,a]=e[(r+1)%e.length],l=Math.hypot(i-o,a-n);if(!l)return[0,0,1];let d=(a-n)/l,u=(o-i)/l;return[d,u,d*(o-t[0])+u*(n-t[1])]})}var g0=.008333333333333333,bl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Sp(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function Ep(){return{remainder:0,trunk:Sp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Sp(.53+.3*bl(t),.3+.12*bl(t+9),.95+.35*bl(t+3),2.2))}}function Mp(e,t,o,n){let r=Math.hypot(...t),i=e.drag*r/(1+r*r/36),a=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=i*t[l]-a*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(o?.[l]||0),e.v[l]+=e.a[l]*n,e.d[l]+=e.v[l]*n}function zp(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=g0;)Mp(e.trunk,o,null,g0),e.branches.forEach((r,i)=>Mp(r,n[i],e.trunk.a,g0)),e.remainder-=g0}var Fs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function kp({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Le,bbox:null,dynamics:Ep(),uTrunk:{value:new Le},uBranch:{value:Array.from({length:6},()=>new Le)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Le},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let c=Array.from({length:6},(m,f)=>{let p=f*2.39996323;return u.at(this.cx+Math.cos(p)*this.uWidth.value*.3,this.base+this.height*(.42+f*.095),this.cz+Math.sin(p)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});zp(this.dynamics,d,h,c),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,f)=>m.fromArray(this.dynamics.branches[f].d))}},n={centers:{value:Fs.centers.map(d=>new Q(d[0],d[1],d[2]))},radii:{value:Fs.radii.map(d=>new Q(...d))},right:{value:new Q(...Fs.right)},depth:{value:new Q(...Fs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function i(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),h=d.image.width,c=d.image.height,m=document.createElement("canvas");m.width=h,m.height=c;let f=m.getContext("2d",{willReadFrequently:!0});f.drawImage(d.image,0,0);let p=f.getImageData(0,0,h,c),x=p.data,v=h*c,k=new Float32Array(v),M=0,y=0,g=0,b=0;for(let S=0;S<v;S++){let T=x[S*4],_=x[S*4+1],B=x[S*4+2],D=(Math.max(T,_,B)-Math.min(T,_,B))/255,H=Math.min(Math.max((D-.05)/.07,0),1),A=H*H*(3-2*H);k[S]=A,A>.95&&(M+=T,y+=_,g+=B,b++)}let w=M/Math.max(b,1),s=y/Math.max(b,1),z=g/Math.max(b,1),E=228;for(let S=0;S<v;S++){let T=k[S],_=S*4;if(T<.5)x[_]=w,x[_+1]=s,x[_+2]=z;else if(T<1)for(let B=0;B<3;B++)x[_+B]=Math.min(255,Math.max(0,(x[_+B]-(1-T)*E)/T));x[_+3]=Math.round(T*255)}f.putImageData(p,0,0),d.image=m,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${b} leaf texels of ${v}, backdrop -> (${w|0},${s|0},${z|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:o,TREE_VOLUME:n,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:i,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Tp({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:r,knobs:i}){let a=new Lo,l={base:new Q(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new C1("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let f=m.shadow.camera;f.left=-To.half,f.right=To.half,f.top=To.half,f.bottom=-To.half,f.near=To.near,f.far=To.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let p=new Kr;p.position.set(8,2,0),a.add(p),m.target=p,a.add(m),a.add(new D1("#f4f2e8","#aeb492",.45)),l.light=m,d(.5)}function d(m){l.t=m;let f=(m-.5)*Math.PI*.85,p=l.base.clone().applyAxisAngle(new Q(0,1,0),f);t.value.copy(p).negate(),l.light.position.copy(p.multiplyScalar(-420)).add(l.light.target.position)}function u(m){o.value=m?1:0,n.value=m?1:0,m?e.add(a):e.remove(a)}function h(){if(!l.light)return;let m=i.shadow||4096;if(m!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(m,m),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let f=4096/m;l.light.shadow.bias=-8e-5*f,l.light.shadow.normalBias=.055*f}}function c(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=a.parent===e&&l.light.shadow.map?r.strength??1:0)}return{SUN:l,sunRig:a,placeSun:d,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:c}}var y0=e=>e.userData.castIndex||e.geometry.index;function Rp({renderer:e,light:t,knobs:o}){let n=e.shadowMap,r=n.render,i=e.getContext(),a=new Lo,l=new WeakSet,d=new WeakMap,u=[],h=[],c=[],m=[],f=[],p=[],x=null,v=!0,k=[],M=new Mo,y=new Q,g=new Pe,b=new Q,w=!0,s=null,z=2,E=.1,S=3;function T(q,ne,Y,ee,W=!1){let J=q.geometry;if(!J||q.isInstancedMesh||q.isBatchedMesh||q.isSkinnedMesh||q.morphTargetInfluences||(!J.boundingSphere&&J.attributes.position?.array&&J.computeBoundingSphere(),!J.boundingSphere||!isFinite(J.boundingSphere.radius)||!ne.camera.isOrthographicCamera))return null;M.copy(J.boundingSphere).applyMatrix4(q.matrixWorld);let O=ne.camera,K=Y*O.zoom/(O.right-O.left),N=ee*O.zoom/(O.top-O.bottom),$=J.attributes._flower_root&&J.attributes.flowerWind?.normalized,U=$||W&&!q.customDepthMaterial?.52:z+E*M.radius,F,j;if(($||W)&&J.boundingBox&&!J.boundingBox.isEmpty()){g.multiplyMatrices(ne.matrix,q.matrixWorld);let de=g.elements;J.boundingBox.getCenter(y).applyMatrix4(g),J.boundingBox.getSize(b).multiplyScalar(.5),F=(Math.abs(de[0])*b.x+Math.abs(de[4])*b.y+Math.abs(de[8])*b.z)*Y+U*K,j=(Math.abs(de[1])*b.x+Math.abs(de[5])*b.y+Math.abs(de[9])*b.z)*ee+U*N}else y.copy(M.center).applyMatrix4(ne.matrix),F=(M.radius+U)*K,j=(M.radius+U)*N;let oe=Math.max(0,Math.floor(y.x*Y-F)-S),se=Math.min(Y,Math.ceil(y.x*Y+F)+S),ie=Math.max(0,Math.floor(y.y*ee-j)-S),he=Math.min(ee,Math.ceil(y.y*ee+j)+S);return isFinite(oe+ie+se+he)?se>oe&&he>ie?[oe,ie,se,he]:[0,0,0,0]:null}let _=q=>(q[2]-q[0])*(q[3]-q[1]);function B(q,ne){q[0]=Math.min(q[0],ne[0]),q[1]=Math.min(q[1],ne[1]),q[2]=Math.max(q[2],ne[2]),q[3]=Math.max(q[3],ne[3])}function D(q,ne){if(!k.length)return 0;if(k.length===1)return _(k[0])/(q*ne);let Y=k[0].slice(),ee=0;for(let W of k)B(Y,W),ee+=_(W);return k.length>1&&_(Y)<=ee&&(k.length=1,k[0]=Y,ee=_(Y)),ee/(q*ne)}let H={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},A=()=>{},R=q=>!!(q.userData.shadowDynamic||q.customDepthMaterial&&!q.userData.shadowStatic||q.isSkinnedMesh||q.morphTargetInfluences||l.has(q)),L=q=>{f.push(q,q.visible,q.side,q.shadowSide,q.alphaTest,q.map,q.alphaMap)};function C(q){u.length=h.length=m.length=f.length=0;let ne=t.shadow;f.push(ne.mapSize.x,ne.mapSize.y);for(let Y of ne.matrix.elements)f.push(Y);q.traverseVisible(Y=>{if(!Y.castShadow||!(Y.isMesh||Y.isLine||Y.isPoints))return;let ee=d.get(Y);if(ee&&!l.has(Y)&&!Y.matrixWorld.equals(ee.matrix)&&l.add(Y),R(Y)){m.push(Y);return}u.push(Y);let W=Y.geometry;ee&&ee.index!==y0(Y)&&h.push(Y),f.push(Y,W,W.drawRange.start,W.drawRange.count,Y.frustumCulled,Y.customDepthMaterial),Array.isArray(Y.material)?Y.material.forEach(L):L(Y.material)}),H.staticCasters=u.length,H.dynamicCasters=m.length}let P=q=>q.isMesh&&!q.isInstancedMesh&&!q.isBatchedMesh&&!Array.isArray(q.material)&&!q.material.displacementMap&&(!q.customDepthMaterial||q.customDepthMaterial.userData.warped);function V(q,ne,Y){let ee=null;for(let W of h){let J=W.userData.lod,O=d.get(W).index,K=y0(W);if(!P(W)||!J||!J.far||!(O===J.far&&K===J.near||O===J.near&&K===J.far))return null;let N=T(W,q,ne,Y,!0);if(!N||!_(N))return null;ee?B(ee,N):ee=N}return ee&&_(ee)<.5*ne*Y?ee:null}let Z=()=>{if(f.length!==p.length)return!0;for(let q=0;q<f.length;q++)if(f[q]!==p[q])return!0;return!1},X=(q,ne)=>{let Y=new Xn(q,ne,{minFilter:gr,magFilter:gr});return Y.texture.name="sun.shadowCache",Y},re=(q,ne)=>{let Y=e.info.render,ee=Y.triangles,W=Y.calls;q(),ne.tris=Y.triangles-ee,ne.calls=Y.calls-W};return n.render=function(q,ne,Y){let ee=o.shadowCache===!1||this.type===c1;if(ee&&x&&(x.dispose(),x=null,p.length=0),ee||!this.enabled||!this.autoUpdate&&!this.needsUpdate||q.length!==1||q[0]!==t)return r.call(this,q,ne,Y);let W=t.shadow,J=W.mapSize.x,O=W.mapSize.y,K=e.getRenderTarget(),N=e.getActiveCubeFace(),$=e.getActiveMipmapLevel();if(W.map||(W.map=X(J,O),W.map.texture.name=t.name+".shadowMap",W.camera.updateProjectionMatrix()),W.updateMatrices(t),(!x||x.width!==J||x.height!==O)&&(x&&x.dispose(),x=X(J,O),v=!0,H.reason="size"),C(ne),Z()&&(v=!0,H.reason=H.reason||"casters"),v||h.length){let ie=v||o.shadowPartial===!1?null:V(W,J,O);if(ie){let[de,we,ke,Te]=ie;x.scissor.set(de,we,ke-de,Te-we),x.scissorTest=!0;for(let _e of u){let ze=P(_e)&&T(_e,W,J,O,!0);ze&&(ze[0]>=ke||ze[1]>=Te||ze[2]<=de||ze[3]<=we)&&c.push(_e)}}let he=W.map;W.map=x;for(let de of m)de.castShadow=!1;for(let de of c)de.castShadow=!1;try{this.needsUpdate=!0,re(()=>r.call(this,q,ne,Y),H.build)}finally{for(let de of m)de.castShadow=!0;for(let de of c)de.castShadow=!0;c.length=0,W.map=he,x.scissorTest=!1}for(let de of u){let we=d.get(de);we?(we.matrix.copy(de.matrixWorld),we.index=y0(de)):d.set(de,{matrix:de.matrixWorld.clone(),index:y0(de)})}p.length=0;for(let de of f)p.push(de);v=!1,H.builds++,H.builtAt=performance.now(),H.lastReason=H.reason||"indices",H.reason="",ie?k.push(ie):w=!0}let U=w||o.shadowPartial===!1||W.map!==s?1:D(J,O),F=U>.5;s=W.map,H.copied=F?1:U,e.setRenderTarget(W.map);let j=e.properties,oe=e.state;if(oe.setScissorTest(!1),oe.bindFramebuffer(i.READ_FRAMEBUFFER,j.get(x).__webglFramebuffer),oe.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.get(W.map).__webglFramebuffer),F)i.blitFramebuffer(0,0,J,O,0,0,J,O,i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);else for(let ie of k)i.blitFramebuffer(ie[0],ie[1],ie[2],ie[3],ie[0],ie[1],ie[2],ie[3],i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT,i.NEAREST);oe.bindFramebuffer(i.READ_FRAMEBUFFER,null),oe.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k.length=0,w=!1;for(let ie of m){let he=T(ie,W,J,O);if(!he){w=!0;break}_(he)&&k.push(he)}a.children=m;let se=e.clear;e.clear=A;try{this.needsUpdate=!0,re(()=>r.call(this,q,a,Y),H.frame)}finally{e.clear=se,a.children=[]}e.setRenderTarget(K,N,$),this.needsUpdate=!1},{stats:H,invalidate:(q="invalidate")=>{v=!0,H.reason=q},get cache(){return x}}}function _p(e,t,o){if(!o.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let n=e.projectionMatrix.elements;if(!(n[0]>0&&n[5]>0)||n[1]||n[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,i=r[0]/n[0],a=r[4]/n[5];if(!(-r[8]+i*n[8]+a*n[9]>Math.abs(i)+Math.abs(a)))return!1;let d=0;for(let h of o.uBranch.value)d=Math.max(d,h.length());let u=5+2*o.uTrunk.value.length()+4*d;return r[12]>o.bbox.max.x+u}var Qx=18/36;function w0(e){return 2*Math.atan(Qx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(w0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Sl=-.135;function Jx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(Sl+t*(-.2068-Sl))*o}var Ap=.122,M8={w:3840,h:1600,ax:3840*(.5-Sl),ay:1600*(.5+Ap)};function Lp({canvas:e}){let t=new ni(w0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:Ap,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Jx(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let r=new Q(3,4.45,120),i=new Q(8,4.45,0);t.position.copy(r);let a=null,l=null,d={target:i.clone(),update(){a?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>l||=import("./OrbitControls-DF5R624B.js").then(({OrbitControls:M})=>{let y=new M(t,e);y.target=d.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!h.on,a=y}),h=null,c=()=>{};function m(M){h=M.FLY,c=()=>M.syncFromCamera()}function f(M,y,g,b,w,s){return t.position.set(M,y,g),t.lookAt(b,w,s),c(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function p(M){if(h.on=M==="fly",h.on)d.update(),c(),a&&(a.enabled=!1);else{let g=new Q;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,n(),a?(a.enabled=!0,a.update()):u().catch(b=>{l=null,console.error("the orbit camera did not load",b)})}let y=document.getElementById("c-cam");y&&y.value!==M&&(y.value=M)}function x(){a&&(a.enabled=!1),t.position.copy(r),d.target.copy(i),t.up.set(0,1,0),t.lookAt(i),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=w0(t.aspect),n(),t.updateProjectionMatrix(),h.on=!0,c();let M=document.getElementById("c-cam");M&&(M.value="fly")}let v=1.33;function k(){x(),t.position.lerpVectors(i,r,v),d.target.copy(i)}return{camera:t,controls:d,heroFov:w0,HORIZON:o,applyHorizon:n,HERO_POS:r,HERO_TARGET:i,DEFAULT_PULLBACK:v,LOOKAT:f,setCamMode:p,restoreHero:x,restoreDefault:k,bindFly:m}}var uo=.008333333333333333,eg=uo*uo,Ml=Math.exp(-.7*uo),tg=28,Ns=class{constructor({nx:t,ny:o,positions:n,pins:r}){this.nx=t,this.ny=o,this.rest=Float64Array.from(n),this.x=Float64Array.from(n),this.previous=Float64Array.from(n),this.velocity=new Float64Array(n.length),this.inv=new Float64Array(n.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let i=[];this.accumulator=0,this.time=0;let a=(u,h,c)=>{let m=Math.hypot(...[0,1,2].map(f=>n[u*3+f]-n[h*3+f]));i.push({a:u,b:h,length:m,compliance:c})};for(let u=0;u<o;u++)for(let h=0;h<t;h++){let c=u*t+h;h+1<t&&a(c,c+1,1e-8),u+1<o&&a(c,c+t,1e-8),h+1<t&&u+1<o&&(a(c,c+t+1,5e-8),a(c+1,c+t,5e-8)),h+2<t&&a(c,c+2,2e-4),u+2<o&&a(c,c+2*t,2e-4)}let l=i.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/eg,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=i.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=r[0],c=1/0;for(let m of r){let f=Math.hypot(...[0,1,2].map(p=>n[u*3+p]-n[m*3+p]));f<c&&(c=f,h=m)}this.tetherPin[u]=h*3,this.tetherLength[u]=c*1.015}}step(t,o,n=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=uo;)this.substep(o,n),this.accumulator-=uo}substep(t,o){let{x:n,previous:r,velocity:i,inv:a,rest:l,nx:d,ny:u}=this,h=a.length;r.set(n),this.time+=uo;let c=this.time*2.6,m=this.time*4.3;for(let w=0,s=0,z=0;w<h;w++,++z===d&&(z=0,s++)){let E=w*3;if(!a[w]){n[E]=l[E],n[E+1]=l[E+1],n[E+2]=l[E+2],i[E]=i[E+1]=i[E+2]=0;continue}let S=z>0?E-3:E,T=z+1<d?E+3:E,_=s>0?E-3*d:E,B=s+1<u?E+3*d:E,D=r[T]-r[S],H=r[T+1]-r[S+1],A=r[T+2]-r[S+2],R=r[B]-r[_],L=r[B+1]-r[_+1],C=r[B+2]-r[_+2],P=H*C-A*L,V=A*R-D*C,Z=D*L-H*R,X=Math.sqrt(P*P+V*V+Z*Z)||1;P/=X,V/=X,Z/=X;let re=t(r[E],r[E+1],r[E+2]),te=re[0],q=re[1],ne=te-i[E],Y=-i[E+1],ee=q-i[E+2],W=ne*P+Y*V+ee*Z,J=Math.sqrt(te*te+q*q),O=Math.max(0,Math.min(1,(3.5-J)/1.5)),K=1+3*O*O*(3-2*O),N=l[E]*.72+l[E+2]*.61,$=O*Math.min(1.3,J*1.35)*(.72*Math.sin(c+N+l[E+1]*.65)+.28*Math.sin(m+N*1.7-l[E+1]*1.2)),U=W+$,F=Math.max(-28,Math.min(28,1.05*K*U*Math.abs(U))),j=(.06+.18*Math.min(10,Math.sqrt(ne*ne+Y*Y+ee*ee)))*(1+1.8*O);i[E]=(i[E]+(F*P+j*(ne-W*P))*uo)*Ml,i[E+1]=(i[E+1]+(F*V+j*(Y-W*V)-9.81)*uo)*Ml,i[E+2]=(i[E+2]+(F*Z+j*(ee-W*Z))*uo)*Ml,n[E]+=i[E]*uo,n[E+1]+=i[E+1]*uo,n[E+2]+=i[E+2]*uo}let{ends:f,give:p,length:x,alpha:v,lambda:k,share:M,tetherPin:y,tetherLength:g}=this,b=x.length;k.fill(0);for(let w=0;w<tg;w++){for(let s=0;s<b;s++){let z=f[s*2],E=f[s*2+1],S=n[E]-n[z],T=n[E+1]-n[z+1],_=n[E+2]-n[z+2],B=Math.sqrt(S*S+T*T+_*_)||1e-9,D=(x[s]-B-v[s]*k[s])*M[s];k[s]+=D;let H=D/B,A=p[s*2]*H,R=p[s*2+1]*H;n[z]-=A*S,n[z+1]-=A*T,n[z+2]-=A*_,n[E]+=R*S,n[E+1]+=R*T,n[E+2]+=R*_}for(let s=0;s<h;s++)if(a[s]){let z=s*3,E=y[s],S=g[s],T=n[z]-l[E],_=n[z+1]-l[E+1],B=n[z+2]-l[E+2],D=T*T+_*_+B*B;if(D>S*S){let H=S/Math.sqrt(D);n[z]=l[E]+T*H,n[z+1]=l[E+1]+_*H,n[z+2]=l[E+2]+B*H}n[z+1]<o&&(n[z+1]=o)}}for(let w=0;w<h;w++)if(a[w]){let s=w*3;i[s]=(n[s]-r[s])/uo,i[s+1]=(n[s+1]-r[s+1])/uo,i[s+2]=(n[s+2]-r[s+2])/uo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(o=>this.x[t.a*3+o]-this.x[t.b*3+o]))/t.length))}};function Hp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),og(e)}function og(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Pe).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function Bp(e,t){let o=new Map,n=[],r=new Float64Array(e.length);for(let i=0;i<t.length;i+=3){let[a,l,d]=[t[i]*3,t[i+1]*3,t[i+2]*3],u=(c,m,f)=>e[c+f]-e[m+f],h=[0,1,2].map(c=>{let m=(c+1)%3,f=(c+2)%3;return u(d,l,m)*u(a,l,f)-u(d,l,f)*u(a,l,m)});for(let c of[a,l,d])for(let m=0;m<3;m++)r[c+m]+=h[m]}for(let i=0;i<r.length;i+=3){let a=1/(Math.hypot(r[i],r[i+1],r[i+2])||1);r[i]*=a,r[i+1]*=a,r[i+2]*=a}for(let i=0;i<e.length/3;i++){let a=Math.round(e[i*3]*2e4)+","+Math.round(e[i*3+1]*2e4)+","+Math.round(e[i*3+2]*2e4),l=o.get(a);if(!l){o.set(a,[[i]]);continue}let d=l.find(([u])=>r[u*3]*r[i*3]+r[u*3+1]*r[i*3+1]+r[u*3+2]*r[i*3+2]>.15);d?d.push(i):l.push([i])}for(let i of o.values())for(let a of i)a.length>1&&n.push(a.length,...a);return Int32Array.from(n)}function Dp(e,t){for(let o=0;o<t.length;o+=t[o]+1){let n=0,r=0,i=0,a=o+1+t[o];for(let d=o+1;d<a;d++){let u=t[d]*3;n+=e[u],r+=e[u+1],i+=e[u+2]}let l=1/(Math.sqrt(n*n+r*r+i*i)||1);n*=l,r*=l,i*=l;for(let d=o+1;d<a;d++){let u=t[d]*3;e[u]=n,e[u+1]=r,e[u+2]=i}}}function ng(e){return e.garments.map(({patch:t,binding:o})=>{let n=new Int32Array(o.length),r=new Int32Array(4*n.length),i=new Float64Array(r.length),a=new Float64Array(n.length);for(let l=0;l<n.length;l++){let d=o[l];n[l]=d.id,a[l]=d.blend,r.set(d.keys,l*4),i.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:n,keys:r,weights:i,blend:a}})}var rg=1/30;function Cp(e,t,o=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(n){let r=this.bind(n);for(;!r.next().done;);},async prepare(n,r){let i=this.bind(n),a=performance.now();for(;!i.next().done;)performance.now()-a<4||(await r(),a=performance.now())},*bind(n){let r=n.geometry,i=r.attributes.position,a=Float32Array.from(i.array),l=i.count;n.updateWorldMatrix(!0,!1);for(let H=0;H<l;H++)a[H*3+1]=-i.getZ(H),a[H*3+2]=i.getY(H);let d=n.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),h=new e.Vector3(u.z,0,-u.x),c=H=>.208+.12*H*H,m=new Uint8Array(l),f=Int32Array.from({length:l},(H,A)=>A),p=H=>{for(;f[H]!==H;)f[H]=f[f[H]],H=f[H];return H},x=(H,A)=>{m[H]&&m[A]&&(f[p(H)]=p(A))},v=new Map;for(let H=0;H<l;H++){H%2048||(yield);let A=a[H*3],R=a[H*3+2];if(m[H]=Math.abs(A)<.858&&R<c(A)-.012,!m[H])continue;let L=A>.704?1:0,C=Math.round(A*1e4),P=Math.round(a[H*3+1]*1e4),V=Math.round(R*1e4),Z=Math.abs(C)<5e4&&Math.abs(P)<5e4&&Math.abs(V)<5e4?(((C+5e4)*100001+(P+5e4))*100001+(V+5e4))*2+L:`${C},${P},${V},${L}`;v.has(Z)?x(H,v.get(Z)):v.set(Z,H)}let k=r.index?.array||Uint32Array.from({length:l},(H,A)=>A);for(let H=0;H<k.length;H+=3)for(let A=0;A<3;A++){!A&&!(H%6144)&&(yield);let R=k[H+A],L=k[H+(A+1)%3];a[R*3]>.704==a[L*3]>.704&&x(R,L)}let M=new Map;for(let H=0;H<l;H++){if(H%4096||(yield),!m[H])continue;let A=p(H);M.has(A)||M.set(A,[]),M.get(A).push(H)}let y=[...M.values()].filter(H=>H.length>150),g=.004,b=.003,w=new Map,s=new Uint8Array(l),z=(H,A,R)=>Math.abs(H)<5e4&&Math.abs(A)<5e4&&Math.abs(R)<5e4?((H+5e4)*100001+(A+5e4))*100001+(R+5e4):`${H},${A},${R}`,E=0;for(let H=0;H<y.length;H++)for(let A of y[H]){E++%1024||(yield),s[A]=1;let R=z(Math.floor(a[A*3]/g),Math.floor(a[A*3+1]/g),Math.floor(a[A*3+2]/g));w.has(R)||w.set(R,[]),w.get(R).push({id:A,garment:H})}for(let H=0;H<l;H++)if(m[H]&&!s[H]){E++%384||(yield);let A=a[H*3],R=a[H*3+1],L=a[H*3+2],C=Math.floor(A/g),P=Math.floor(R/g),V=Math.floor(L/g),Z=-1,X=b*b;for(let re=-1;re<=1;re++)for(let te=-1;te<=1;te++)for(let q=-1;q<=1;q++)for(let ne of w.get(z(C+re,P+te,V+q))||[]){let Y=ne.id*3,ee=A-a[Y],W=R-a[Y+1],J=L-a[Y+2],O=ee*ee+W*W+J*J;O<X&&(X=O,Z=ne.garment)}Z>=0&&y[Z].push(H)}yield,Hp(n),r.computeBoundingSphere(),n.boundingSphere=r.boundingSphere.clone(),n.boundingSphere.radius+=3,n.frustumCulled=!0;let S=new Int8Array(l).fill(-1);y.forEach((H,A)=>{for(let R of H)S[R]=A});let T=this.line=xu(r,H=>S[H]>=0);r.index&&r.setIndex(T.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let _=[];for(let H of y){let A=1/0,R=-1/0,L=1/0;for(let ne of H)A=Math.min(A,a[ne*3]),R=Math.max(R,a[ne*3]),L=Math.min(L,a[ne*3+2]);let C=d.getMaxScaleOnAxis(),P=(R-A)*C,V=Math.max(5,Math.ceil(P/.09)+1),Z=Math.max(5,Math.ceil((c((A+R)/2)-L)*C/.09)+1),X=[],re=new e.Vector3;for(let ne=0;ne<Z;ne++)for(let Y=0;Y<V;Y++){let ee=A+(R-A)*Y/(V-1),W=ne/(Z-1);re.set(ee,0,c(ee)+(L-c(ee))*W).applyMatrix4(d),X.push(...re.toArray())}let te=new Ns({nx:V,ny:Z,positions:X,pins:[0,V-1]}),q=[];for(let ne of H){E++%1024||(yield);let Y=a[ne*3],ee=a[ne*3+2],W=Math.max(0,Math.min(V-1.00001,(Y-A)/(R-A)*(V-1))),J=Math.max(0,Math.min(Z-1.00001,(c(Y)-ee)/(c(Y)-L)*(Z-1))),O=Math.floor(W),K=Math.floor(J),N=W-O,$=J-K,U=[K*V+O,K*V+O+1,(K+1)*V+O,(K+1)*V+O+1],F=[(1-N)*(1-$),N*(1-$),(1-N)*$,N*$],j=(c(Y)-ee)*C,oe=Math.min(1,Math.max(0,(j-.03)/.09));q.push({id:ne,keys:U,weights:F,blend:oe})}this.garments.push({patch:te,binding:q,normal:h}),_.push({ids:H,w:(R-A)*C,x:(A+R)/2,at:ne=>[(a[ne*3]-A)*C,(c(a[ne*3])-a[ne*3+2])*C]})}yield;let B=uu(l,_.sort((H,A)=>H.x-A.x),r.index?.array),D=_.map(H=>{let A=Math.ceil(H.w*100)+1,R=new Float64Array(A),L=new Uint16Array(A);for(let C of H.ids)if(B[C*4+1]<900){let V=Math.min(A-1,Math.floor(B[C*4]/100));R[V]+=B[C*4+2],L[V]++}return C=>{let P=C*100-.5,V=Math.floor(P),Z=X=>{for(let re=0;re<9;re++)for(let te of[X-re,X+re])if(te>=0&&te<A&&L[te])return R[te]/L[te];return 0};return Z(V)+(Z(V+1)-Z(V))*(P-V)}});for(let H of T.strays){let A=-1,R=null,L=.1;_.forEach((C,P)=>{let V=C.at(H),Z=Math.max(-V[0],V[0]-C.w,0);(Z<L||Z===L&&A>=0&&C.w<_[A].w)&&(L=Z,A=P,R=[Math.min(C.w,Math.max(0,V[0])),Math.max(0,V[1])])}),A>=0&&(B[H*4]=R[0]*1e4,B[H*4+1]=R[1]*1e4,B[H*4+2]=D[A](R[0]),B[H*4+3]=A+2)}r.setAttribute("aCloth",new e.BufferAttribute(B,4)),this.mesh=n,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((H,A)=>H+A.binding.length,0),"bound vertices"),o&&typeof Worker<"u"&&this.startWorker(o)},startWorker(n){let r;try{r=new Worker(n.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let i=this.mesh.geometry,a=i.index?Int32Array.from(i.index.array):Int32Array.from({length:this.position.count},(h,c)=>c);r.onmessage=h=>{let c=h.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let m=new Float32Array(c.data),f=m.length,p=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let k=this.from,M=this.to,y=this.alpha;for(let g=0;g<f;g++)k[g]+=(M[g]-k[g])*y;p=M}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=p?p.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=ng(this),u=[a.buffer,l.buffer];for(let h of d)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);r.postMessage({type:"init",rest:l,index:a,garments:d,dir:n.dir,top:n.top},u),this.worker=r,this.cfg=n},step(n){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+n,rg);let a=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(a&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+n/this.blendDt),a)return;let l=this.from,d=this.to,u=this.alpha,h=this.position.array,c=this.normal.array,m=this.affected;for(let f=0;f<m.length;f++){let p=m[f]*3,x=f*6;h[p]=l[x]+(d[x]-l[x])*u,h[p+1]=l[x+1]+(d[x+1]-l[x+1])*u,h[p+2]=l[x+2]+(d[x+2]-l[x+2])*u;let v=l[x+3]+(d[x+3]-l[x+3])*u,k=l[x+4]+(d[x+4]-l[x+4])*u,M=l[x+5]+(d[x+5]-l[x+5])*u,y=Math.sqrt(v*v+k*k+M*M)||1;c[p]=v/y,c[p+1]=k/y,c[p+2]=M/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,i=this.normal.array;for(let{patch:a,binding:l}of this.garments){a.step(n,t);for(let{id:d,keys:u,weights:h,blend:c}of l)for(let m=0;m<3;m++){let f=0;for(let p=0;p<4;p++)f+=(a.x[u[p]*3+m]-a.rest[u[p]*3+m])*h[p];r[d*3+m]=this.rest[d*3+m]+f*c,i[d*3+m]=this.restNormal[d*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Dp(this.normal.array,this.joined||=Bp(this.rest,this.mesh.geometry.index.array))}}}function Pp({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Q(.9207,.3903,0)}},i=e;function a(g,b){let w=Math.sin(g*127.1+b*311.7)*43758.5453;return w-Math.floor(w)}let l=new Float64Array(256*6).fill(NaN);function d(g,b,w){l[g]=b,l[g+1]=w,l[g+2]=a(b,w),l[g+3]=a(b+1,w),l[g+4]=a(b,w+1),l[g+5]=a(b+1,w+1)}function u(g,b){let w=((b&15)*16+(g&15))*6;return(l[w]!==g||l[w+1]!==b)&&d(w,g,b),w+2}function h(g,b){let w=Math.floor(g),s=Math.floor(b),z=g-w,E=b-s;z=z*z*(3-2*z),E=E*E*(3-2*E);let S=u(w,s),T=l[S],_=l[S+1],B=l[S+2],D=l[S+3];return(T*(1-z)+_*z)*(1-E)+(B*(1-z)+D*z)*E}let c=new Float64Array(8),m=(g,b)=>{c[g]=l[b],c[g+1]=l[b+1],c[g+2]=l[b+2],c[g+3]=l[b+3]},f=Ya.toHalfFloat;function p(){let g=0,b=0;for(;g===0;)g=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*b)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Le(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*p(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,b,w,s){return x.x=g,x.y=b,x.z=w,this.atPoint(x,s)},atPoint({x:g,y:b,z:w},s){let z=this.dir,E=g*z.x+w*z.y-this.adv,S=-g*z.y+w*z.x,T=h(E*.04,S*.1),_=h(E*.17+7.3,S*.24-3.1),B=.45+1*T+.35*(_-.5),D=.55+.45*Math.min(Math.max((b-i+.4)/5,0),1),H=this.U*B*D,A=(_-.5)*.45,R=Math.cos(A),L=Math.sin(A);return s.x=H*(z.x*R-z.y*L),s.y=H*(z.x*L+z.y*R),s}},k={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Le},uSize:{value:new Le(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let w=0;w<this.H;w++)for(let s=0;s<this.W;s++)this.w0[w*this.W+s]=2*Math.PI*(1.15+.09*(h(s*.11,w*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new ai(this.data,this.W,this.H,ti,Kn),this.tex.minFilter=this.tex.magFilter=jn,this.tex.wrapS=this.tex.wrapT=v1,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:b,H:w,d:s,v:z,w0:E,data:S}=this,T=this.uSize.value.x/b,_=this.uSize.value.y/w,B=this.uMin.value.x,D=this.uMin.value.y,H=.38,A=.7,R=.16,L=3,C=v.dir.x,P=v.dir.y,V=v.adv,Z=v.U,X=.55+.45*Math.min(Math.max((i+.4-i+.4)/5,0),1),re=NaN,te=NaN,q=NaN,ne=NaN;for(let Y=0;Y<w;Y++){let ee=D+(Y+.5)*_,W=ee*P,J=ee*C;for(let O=0;O<b;O++){let K=Y*b+O,N=K*2,$=B+(O+.5)*T,U=$*C+W-V,F=-$*P+J,j=U*.04,oe=F*.1,se=Math.floor(j),ie=Math.floor(oe);j-=se,oe-=ie,j=j*j*(3-2*j),oe=oe*oe*(3-2*oe),(se!==re||ie!==te)&&(re=se,te=ie,m(0,u(se,ie)));let he=(c[0]*(1-j)+c[1]*j)*(1-oe)+(c[2]*(1-j)+c[3]*j)*oe;j=U*.17+7.3,oe=F*.24-3.1,se=Math.floor(j),ie=Math.floor(oe),j-=se,oe-=ie,j=j*j*(3-2*j),oe=oe*oe*(3-2*oe),(se!==q||ie!==ne)&&(q=se,ne=ie,m(4,u(se,ie)));let de=(c[4]*(1-j)+c[5]*j)*(1-oe)+(c[6]*(1-j)+c[7]*j)*oe,we=Z*(.45+1*he+.35*(de-.5))*X,ke=(de-.5)*.45,Te=Math.cos(ke),_e=Math.sin(ke),ze=we*(C*Te-P*_e),Ge=we*(C*_e+P*Te),Ae=Math.sqrt(ze*ze+Ge*Ge),Lt=E[K],pt=O>0?N-2:N,Vo=O<b-1?N+2:N,xe=Y>0?N-2*b:N,Ve=Y<w-1?N+2*b:N,Oe=s[pt]+s[Vo]+s[xe]+s[Ve]-4*s[N],yt=s[pt+1]+s[Vo+1]+s[xe+1]+s[Ve+1]-4*s[N+1],st=A*Ae*ze-Lt*Lt*s[N]-2*H*Lt*z[N]+L*Oe,ht=A*Ae*Ge-Lt*Lt*s[N+1]-2*H*Lt*z[N+1]+L*yt;z[N]+=st*g,z[N+1]+=ht*g,s[N]+=z[N]*g,s[N+1]+=z[N+1]*g;let Tt=Math.sqrt(s[N]*s[N]+s[N+1]*s[N+1]);Tt>R&&(s[N]*=R/Tt,s[N+1]*=R/Tt),S[K*4]=f(s[N]),S[K*4+1]=f(s[N+1]),S[K*4+2]=f(Ae)}}this.tex.needsUpdate=!0}},M=new Le,y=Cp(Fe,(g,b,w)=>(v.at(g,b,w,M),[M.x,M.y]),o?null:{url:t,dir:v.dir.toArray(),top:i,state:()=>[v.U,v.adv]});return{WIND:r,Wind:v,Grass:k,Cloth:y}}function Wp({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),r=o&&o.querySelector(".pct"),i=-1,a=0,l=0,d=0,u="loading",h=f=>{if(!Number.isFinite(f))return;a=Math.max(a,Math.min(1,f));let p=a===1?100:Math.min(99,Math.round(a*100));p!==i&&(i=p,o?.report?.(p),n&&(n.style.transform="scaleX("+p/100+")"),r&&(r.textContent=p+"%"),o&&o.setAttribute("aria-valuenow",String(p)))},c=f=>{Number.isFinite(f)&&(l=Math.max(l,f),h(l))},m=f=>{clearInterval(d),d=setInterval(()=>{if(a>=f-5e-4){clearInterval(d);return}h(Math.max(l,a+(f-a)*.08))},120)};return h(.02),e(f=>{if(f.type==="progress"&&f.total)c(.02+.43*Math.min(1,f.loaded/f.total));else if(f.type==="stage"){let p={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[f.stage];p&&typeof f.frac=="number"?(clearInterval(d),c(p[0]+(p[1]-p[0])*Math.min(1,f.frac))):p&&(c(p[0]),m(f.stage==="warming"?.855:p[1]))}else f.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",f=>{f.origin!==location.origin||f.source!==window.parent||!f.data||u==="done"||f.data.isola==="progress"&&typeof f.data.f=="number"&&c(Math.min(.99,f.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Fp=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Np=e=>Math.atan2(Math.sin(e),Math.cos(e)),ag=1.9;function Op({camera:e,canvas:t,FLY:o,moving:n,groundY:r,trunk:i,onChange:a,enabled:l,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(O=innerWidth/innerHeight)=>{let K=Fp((O-.5)/1.1),N=u.tall,$=u.wide,U=N.fov+($.fov-N.fov)*K,F=2*Math.atan(Math.tan(u.open*Math.PI/180)/O)*180/Math.PI;return{fov:Math.min(U,Math.max(32,F)),pitch:N.pitch+($.pitch-N.pitch)*K}},c=0,m=O=>{O===c&&!O||(c=O,d(O,h().fov,u.near))},f=null,p=[],x="free",v=null,k=new W1,M=new Le;function y(O){O.updateWorldMatrix(!0,!1);let K=O.geometry;K.boundingBox||K.computeBoundingBox();let N=K.boundingBox.clone(),$=K.attributes.position,U=-1/0,F=new Q,j=(N.max.x-N.min.x)*.2,oe=(N.min.z+N.max.z)/2;if($&&$.array)for(let de=0;de<$.count;de++)F.fromBufferAttribute($,de),Math.abs(F.x)<j&&F.z>oe&&F.y>U&&(U=F.y);Number.isFinite(U)||(U=N.min.y+(N.max.y-N.min.y)*.4);let se=O.matrixWorld.clone(),ie=new Q(0,U,oe+(N.max.z-oe)*.15).applyMatrix4(se),he=new Q().setFromMatrixColumn(se,2);he.y=0,he.normalize(),f={mat:se,inv:se.clone().invert(),bb:N,seat:ie,fwd:he}}function g(O,K=0){O.updateWorldMatrix(!0,!1);let N=O.geometry;N.boundingBox||N.computeBoundingBox();let $=N.boundingBox.clone();K&&$.expandByScalar(-K),p.push({inv:O.matrixWorld.clone().invert(),bb:$})}let b=new Q,w=new Q,s=new lt,z=new w1,E=new Q;function S(O,K,N,$,U){if(b.copy(N.origin).applyMatrix4(O),w.copy(N.direction).transformDirection(O),s.copy(K),$){let F=new Q().setFromMatrixColumn(U,0).length(),j=new Q().setFromMatrixColumn(U,1).length(),oe=new Q().setFromMatrixColumn(U,2).length();s.min.x-=$/F,s.max.x+=$/F,s.min.y-=$/j,s.max.y+=$/j,s.min.z-=$/oe,s.max.z+=$/oe}return z.set(b,w),z.intersectBox(s,E)?E.applyMatrix4(O.clone().invert()).distanceTo(N.origin):1/0}function T(O,K,N){if(!f||!l())return!1;let $=t.getBoundingClientRect();M.set((O-$.left)/$.width*2-1,-((K-$.top)/$.height)*2+1),e.updateMatrixWorld(),k.setFromCamera(M,e);let U=k.ray,F=f.seat.distanceTo(U.origin),j=$.height/2/Math.tan(e.fov*Math.PI/360),oe=Math.max(.05,(N?14:4)*F/j),se=S(f.inv,f.bb,U,oe,f.mat);if(!Number.isFinite(se))return!1;for(let ie of p)if(S(ie.inv,ie.bb,U,0,null)<se-.3)return!1;if(i()){let ie=i(),he=U.origin.x-ie.x,de=U.origin.z-ie.z,we=U.direction.x,ke=U.direction.z,Te=we*we+ke*ke,_e=2*(he*we+de*ke),ze=he*he+de*de-.6*.6,Ge=_e*_e-4*Te*ze;if(Te>1e-9&&Ge>0){let Ae=(-_e-Math.sqrt(Ge))/(2*Te);if(Ae>0&&Ae<se-.3&&U.origin.y+U.direction.y*Ae<ie.top)return!1}}return!0}let _=(O,K,N,$=new Q)=>$.set(f.seat.x+f.fwd.x*N-f.fwd.z*O,f.seat.y+K,f.seat.z+f.fwd.z*N+f.fwd.x*O),B=()=>Math.atan2(-f.fwd.x,-f.fwd.z);function D(O,K,N=new Q){_(0,u.up+Math.sin(K)*u.nod,u.ahead,N);let $=u.lean+u.dip*Fp((-K-.15)/.75);return N.x+=Math.sin(O)*$,N.z+=Math.cos(O)*$,N}let H=()=>{let O=B(),{pitch:K}=h();return{pos:D(O,K),yaw:O,pitch:K}};function A(){let O=new Q;f.mat.decompose(new Q,new xo,O);let K=f.seat.clone().applyMatrix4(f.inv),N=_(0,0,(f.bb.max.z-K.z)*O.z+ag+.35),$=i();if($){let U=N.x-$.x,F=N.z-$.z,j=Math.hypot(U,F);if(j<$.r+.2){let oe=($.r+.2)/Math.max(j,.001);N.x=$.x+U*oe,N.z=$.z+F*oe}}return N.y=Math.max(1.2,r(N.x,N.z)+1.8),{pos:N,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let R=O=>(O=Math.pow(O,.85),O*O*O*(O*(6*O-15)+10));function L(O){let K=0;for(let oe=1;oe<O.length;oe++)K+=Math.hypot(O[oe].x-O[oe-1].x,O[oe].z-O[oe-1].z);let N=Math.min(600,Math.max(8,Math.ceil(K/.08))),$=K/N,U=[O[0]],F=1,j=0;for(let oe=1;oe<N;oe++){let se=O[F-1],ie=O[F],he=Math.hypot(ie.x-se.x,ie.z-se.z);for(;oe*$-j>he&&F<O.length-1;)j+=he,F++,se=ie,ie=O[F],he=Math.hypot(ie.x-se.x,ie.z-se.z);let de=(oe*$-j)/(he||1);U.push({x:se.x+(ie.x-se.x)*de,z:se.z+(ie.z-se.z)*de})}if(U.push(O.at(-1)),O.length>2)for(let oe=Math.ceil(2*(.4/$)**2)+6;oe--;){let se=U[0];for(let ie=1;ie<N;ie++){let he=U[ie];U[ie]={x:he.x*.5+(se.x+U[ie+1].x)*.25,z:he.z*.5+(se.z+U[ie+1].z)*.25},se=he}}return{p:U,L:K}}let C=.8,P=new Q;function V(O,K,N,$,U=Np(K.yaw-o.yaw)){let F=($==="seated"?o.vel:P).clone().setY(0).clampLength(0,3);P.set(0,0,0),v={lens:c,T:N,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:U,end:K,way:N?L([{x:e.position.x,z:e.position.z},...O,{x:K.pos.x,z:K.pos.z}]):null,coast:F,t:0,next:$}}function Z(O){let K=O.x-f.seat.x,N=O.z-f.seat.z,$=f.fwd,U=-K*$.z+N*$.x,F=K*$.x+N*$.z,j=i(),oe=U<0?-1:1,se=[];if(F<.9&&!(Math.abs(U)<1.2&&F>.2)){if(j){let ie=_(oe*2.1,0,-.3),he=ie.x-O.x,de=ie.z-O.z,we=Math.min(1,Math.max(0,((j.x-O.x)*he+(j.z-O.z)*de)/(he*he+de*de||1)));Math.hypot(O.x+he*we-j.x,O.z+de*we-j.z)<1.1&&(oe=-oe)}(Math.abs(U)<1.6||F<-.6)&&se.push(_(oe*2.15,0,-.3)),se.push(_(oe*1.35,0,.95))}else F>1.1&&se.push(_(Math.max(-.5,Math.min(.5,U)),0,.9));return{list:se,way:oe}}function X(){let{list:O,way:K}=Z(e.position),N=H(),$=Np(N.yaw-o.yaw);Math.abs($)>2.6&&$*K>0&&($-=K*2*Math.PI);let U=0,F=e.position;for(let j of[...O,N.pos])U+=Math.hypot(j.x-F.x,j.z-F.z),F=j;V(O,N,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(U,.62),2.2+.75*Math.abs($))),"seated",$)}function re(O){!f||x==="in"||x==="seated"||(x="in",a(!0),O?(V([],H(),0,"seated"),q(0)):X())}function te(){if(x!=="seated"&&x!=="in")return;let O=x==="seated"||e.position.distanceTo(f.seat)<1.6,K=A(),N=O?[]:Z(e.position).list;V(N,K,O?1.7:2.2,"free"),x="out",a(!1)}function q(O){if(x!=="free"){if((x==="seated"||x==="in")&&n()&&te(),o.vel.set(0,0,0),v){let K=v;K.t=Math.min(K.T,K.t+O);let N=K.T>0?K.t/K.T:1,$=R(N),{from:U,end:F}=K;if(N<1){let{p:j}=K.way,oe=K.t<C?K.t*(1-K.t/C)**3:0,se=$*(j.length-1),ie=Math.min(j.length-2,Math.floor(se)),he=se-ie;P.copy(e.position),e.position.set(j[ie].x+(j[ie+1].x-j[ie].x)*he+K.coast.x*oe,U.y+(F.pos.y-U.y)*$,j[ie].z+(j[ie+1].z-j[ie].z)*he+K.coast.z*oe),O>0&&P.subVectors(e.position,P).divideScalar(O),o.yaw=U.yaw+K.turn*$,o.pitch=U.pitch+(F.pitch-U.pitch)*$}else e.position.copy(F.pos),o.yaw=U.yaw+K.turn,o.pitch=F.pitch,P.set(0,0,0);o.lookX=o.lookY=0,m(K.lens+((K.next==="seated"?1:0)-K.lens)*$),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),K.t>=K.T&&(x=K.next,v=null);return}x==="seated"&&(m(1),o.pitch=Math.max(u.down,Math.min(u.high,o.pitch)),D(o.yaw,o.pitch,e.position),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let ne=null,Y=0,ee=0,W=!1;t.addEventListener("pointerdown",O=>{O.isPrimary&&O.button===0&&(ne={id:O.pointerId,x:O.clientX,y:O.clientY,t:performance.now()})}),addEventListener("pointerup",O=>{let K=ne;if(ne=null,!K||O.pointerId!==K.id)return;let N=O.pointerType!=="mouse",$=N?12:6;Math.hypot(O.clientX-K.x,O.clientY-K.y)>$||performance.now()-K.t>600||x==="free"&&T(O.clientX,O.clientY,N)&&re(!1)}),t.addEventListener("pointermove",O=>{if(O.pointerType!=="mouse"||O.buttons){W&&J(!1);return}let K=O.clientX,N=O.clientY,$=()=>{Y=performance.now(),J(x==="free"&&T(K,N,!1))};clearTimeout(ee),performance.now()-Y>60?$():ee=setTimeout($,60)}),t.addEventListener("pointerleave",()=>J(!1));function J(O){O!==W&&(W=O,document.body.classList.toggle("over-bench",O))}return{addBench:y,addOccluder:g,tick:q,sit:re,stand:te,pose:H,headAt:D,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,m(0),a(!1))},refit(){c&&d(c,h().fov,u.near)},lens:h,get state(){return x},ready:()=>!!f&&l(),far:O=>f?Math.hypot(O.x-f.seat.x,O.z-f.seat.z):1/0,get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:r(f.seat.x,f.seat.z)}},LOOK:u}}function Ip(e,t){let o=e.matrixWorld.clone().invert(),n=new Pe,r=pi(o),i=new so,a=new lt,l=new Q,d=new Q,u=[],h=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,v.matrixWorld),l.setFromMatrixPosition(n);let k=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!k||l.y<.2||l.y>3.2)return 0;let M=t.z[k>0?1:0];if(Math.abs(l.z-M)>5)return 0;n.multiply(v.projectionMatrixInverse);for(let y=0;y<4;y++)if(d.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(n),(d.z-M)*k<.1||(d.sub(l),d.z*k>=0)||(d.multiplyScalar((M-.4*k-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return k}function m(v){v?.visible&&(v.visible=!1,u.push(v))}function f(v,k){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let M=h.get(v);M||(v.updateWorldMatrix(!0,!1),M=v.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,v.matrixWorld)),h.set(v,M)),(k>0?M.max.z<t.z[1]-1.5:M.min.z>t.z[0]+1.5)&&m(v)}function p(v,k,M,y,g){let b=c(v);if(b){if(m(k),g){n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(n);let w=t.z[b>0?1:0],s=(z,E)=>{!z.visible||!z.geometry.boundingBox||(a.copy(r.local(z,E)),b>0?a.min.z=Math.max(a.min.z,w-.45):a.max.z=Math.min(a.max.z,w+.45),(a.isEmpty()||!i.intersectsBox(a))&&r.omit(z))};for(let{mesh:z,drift:E}of g)s(z,E);for(let z of M)s(z.mesh,1.05);for(let z of y)for(let E of z.meshes)s(E,1.05);return}for(let w of M)f(w.mesh,b);for(let w of y)for(let s of w.meshes)f(s,b)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:p,end:x}}function qp({world:e,camera:t,FLY:o,CTL:n,HORIZON:r,applyHorizon:i,doorButton:a,dev:l=!1}){let d={position:t.position.clone(),turn:t.quaternion.clone()},u=()=>new Promise(E=>{let S=setTimeout(E,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(S),E()},0))}),h=null,c=null,m=null,f=null,p=!1,x=!1,v=null,k=0,M=0,y=!1,g=document.createElement("style");g.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let b=E=>{E.key==="Escape"&&p&&(E.stopImmediatePropagation(),E.preventDefault(),w.leave())},w={load:()=>import("./brush-NZYDVZ63.js"),onLeave:null,get ready(){return!!c},get active(){return p},get busy(){return p&&(x||c.shown<1||!!m?.twin.busy)},get held(){return p&&x},get world(){return c},get other(){return m},want(){let E=k;return h||=(async()=>{let[S,T]=await Promise.all([w.load(),e()]);f=S,y=!!T.touch;let _=await S.createBrush(T,u);return await _.prepare(),E!==k?(_.dispose(),!1):(_.room&&(m=S.createOtherSide({house:T.house,painted:_,camera:t,renderer:T.renderer,FLY:o,touch:y,onHome:()=>z()})),c=_,!0)})().catch(S=>(console.warn("the painted island stays shut",S),l&&(window.BRUSH_ERR=String(S?.stack||S)),E===k&&(h=null),!1))},enter(E={}){return c?s(E):w.want().then(S=>S&&s(E))},leave(){!p||x||m?.twin.busy||(x=!0,c.close(),a().hide(),n.releaseMovement())},forget(){return p?!1:(k++,c?.dispose(),c=m=null,h=null,!0)},draw(E){let S=M?Math.min(.1,(E-M)/1e3):0;M=E,c.draw(E),x?c.shown<=0&&z():m?.twin.busy&&m.twin.after(S)}};function s({onGone:E=null,at:S=null,eye:T,look:_}){if(p)return!1;if(c.under(!!E),v=E,g.isConnected||document.head.append(g),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:o.yaw,pitch:o.pitch,ground:o.ground,on:o.on,hold:r.hold,near:t.near,fov:t.fov}),d.position.copy(t.position),d.turn.copy(t.quaternion),n.releaseMovement(),o.on=!0,r.hold=1,t.fov=o.fov0,m?.pen(!0),M=0,m&&S&&!T)t.near=.08,i(),o.ground=m.walk,m.twin.step(S,window.SCROLL?.doors[1]?.through);else{let B=f.arrival(t.aspect);o.ground=m?.walk||null,t.near=1.5,i(),t.position.set(...T||B.eye),t.lookAt(..._||B.look),n.syncFromCamera()}return c.shown=0,c.open(),x=!1,p=!0,a().hide(),addEventListener("keydown",b,!0),!0}function z(){let E=v?c.veil():null,S=v;v=null,c.under(!1),p=x=!1,removeEventListener("keydown",b,!0),document.body.classList.remove("brush-in","scroll-in"),d.scroll&&document.body.classList.add("scroll-in"),n.releaseMovement(),m?.pen(!1),m?.twin.rest(),m?.walk.shut(),a().hide(),o.on=d.on,o.ground=d.ground,r.hold=d.hold,t.near=d.near,t.fov=d.fov,i(),t.position.copy(d.position),o.yaw=d.yaw,o.pitch=d.pitch,t.quaternion.copy(d.turn),t.updateMatrixWorld(),S?.({veil:E}),w.onLeave?.()}return w}var sg="6.0.21",ig="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Gp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Kp=typeof window>"u";function cg(e,t){if(!t)return;let o=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),n=/Version\/(\d+)/.exec(e),r=o?parseInt(o[1],10):void 0,i=n?parseInt(n[1],10):void 0;return r!==void 0&&i!==void 0?r>=7&&i>r?i:r:r??i}var In=(()=>{if(Kp)return;let{userAgent:e,platform:t,maxTouchPoints:o}=window.navigator,n=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&o>0,i=/android/i.test(e),a=cg(e,n||r);return{isIpad:r,isMobile:i||n||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:a}})(),Vp=34962;function lg(e,t,o){if(!o)return[t];let n="801621810",r="8016218135",i="80162181161",a=In?.isIpad?[["a7",i,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",n,15],["a12x",n,15],["a12z",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["m1",n,15],["m2",n,15],["m3",n,15],["m4",n,15],["m5",n,15]]:[["a7",i,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",n,15],["a12",n,15],["a13",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["a18",n,15],["a18 pro",n,15],["a19",n,15],["a19 pro",n,15]];if(!(In?.iOSVersion!==void 0&&In.iOSVersion>=14)){let l=mg(e);if(l==="80162181255")a=a.filter(([,,d])=>d>=14);else{let d=a.filter(([,u])=>u===l);d.length&&(a=d)}}return a=dg(a,In?.iOSVersion,!!In?.isIpad),a.map(([l])=>`apple ${l} gpu`)}var fg=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ug(e,t){let o=fg.findLast(n=>e>=n.minIOS);return o?t?o.ipad:o.iphone:0}function dg(e,t,o){if(!t)return e;let n=ug(t,o);return n?e.filter(([r])=>{if(r.startsWith("m"))return!0;let i=/^a(\d+)/.exec(r);return i?parseInt(i[1],10)>=n:!0}):e}function mg(e){let t=e.createShader(35633),o=e.createShader(35632),n=e.createProgram();if(!(o&&t&&n))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(o),e.attachShader(n,t),e.attachShader(n,o),e.linkProgram(n),e.detachShader(n,t),e.detachShader(n,o),e.deleteShader(t),e.deleteShader(o),e.useProgram(n);let r=e.createBuffer();e.bindBuffer(Vp,r),e.bufferData(Vp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let i=e.getAttribLocation(n,"aPosition");e.vertexAttribPointer(i,3,5126,!1,0,0),e.enableVertexAttribArray(i),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let a=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,a),e.deleteProgram(n),e.deleteBuffer(r),a.join("")}function pg(e,t,o){return t==="apple gpu"?lg(e,t,o):[t]}function Os(e){"@babel/helpers - typeof";return Os=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Os(e)}function hg(e,t){if(Os(e)!="object"||!e)return e;var o=e[Symbol.toPrimitive];if(o!==void 0){var n=o.call(e,t||"default");if(Os(n)!="object")return n;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function vg(e){var t=hg(e,"string");return Os(t)=="symbol"?t:t+""}function xg(e,t,o){return(t=vg(t))in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var Up=class extends Error{constructor(...e){super(...e),xg(this,"name","OutdatedBenchmarksError")}};function gg(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var El=[],$p=[];function yg(e,t){if(e===t)return 0;let o=e;e.length>t.length&&(e=t,t=o);let n=e.length,r=t.length;for(;n>0&&e.charCodeAt(n-1)===t.charCodeAt(r-1);)n--,r--;let i=0;for(;i<n&&e.charCodeAt(i)===t.charCodeAt(i);)i++;if(n-=i,r-=i,n===0)return r;let a,l=0,d,u,h=0,c=0;for(;h<n;)$p[h]=e.charCodeAt(i+h),El[h]=++h;for(;c<r;)for(a=t.charCodeAt(i+c),d=c++,l=c,h=0;h<n;h++)u=a===$p[h]?d:d+1,d=El[h],l=El[h]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function wg(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,o,n)=>o===0||t!==n[o-1]).join(" ")}function bg(e,t=!1){let o={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete o.powerPreference,window.document.createElement("canvas").getContext("webgl",o)??void 0}function Sg(e){return e!=null}var Xp=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:o={},glContext:n,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:i=`https://unpkg.com/@pmndrs/detect-gpu@${sg}/dist/benchmarks`}={})=>{let a={},l=!1;if(Kp)return{tier:0,type:"SSR"};let{isIpad:d=!!In?.isIpad,isMobile:u=!!In?.isMobile,screenSize:h=window.screen,loadBenchmarks:c=async w=>{let[s,...z]=await fetch(`${i}/${w}`).then(E=>E.json());if(parseInt(s.split(".")[0],10)<4)throw new Up("Detect GPU benchmark data is out of date. Please update to version 4x");return z}}=o,{renderer:m}=o,f=w=>{let s=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let z of s)if(w.includes(z))return z};async function p(w){let s=f(w);if(!s)return;let z=`${u?"m":"d"}-${s}${d?"-ipad":""}.json`,E=a[z]=a[z]??c(z),S;try{S=await E}catch(X){if(X instanceof Up)throw X;l=!0;return}let T=gg(w),_=S.filter(([,X])=>X===T);_.length||(_=S.filter(([X])=>X.includes(w)));let B=_.length;if(B===0)return;let D=wg(w),[H,,,,A]=B>1?_.map(X=>[X,yg(D,X[2])]).sort(([,X],[,re])=>X-re)[0][0]:_[0],R=Number.MAX_VALUE,L,{devicePixelRatio:C}=window,P=h.width*C*h.height*C;for(let X of A){let[re,te]=X,q=re*te,ne=Math.abs(P-q);ne<R&&(R=ne,L=X)}if(!L)return;let[,,V,Z]=L;return[R,V,H,Z]}let x=(w,s,z,E,S)=>({device:S,fps:E,gpu:z,isMobile:u,tier:w,type:s}),v,k="";if(m)m=Gp(m),v=[m];else{let w=n||bg(In?.isSafari12,r);if(!w)return x(0,"WEBGL_UNSUPPORTED");let s=In?.isFirefox?null:w.getExtension("WEBGL_debug_renderer_info");if(m=s?w.getParameter(s.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER),!m)return x(1,"FALLBACK");k=m,m=Gp(m),v=pg(w,m,u)}if(!u&&m==="apple gpu")return x(jp(60,t),"BENCHMARK","apple m-series",60);let M=(await Promise.all(v.map(p))).filter(Sg).sort(([w=Number.MAX_VALUE,s],[z=Number.MAX_VALUE,E])=>w===z?s-E:w-z);if(!M.length){let w=m.replace(/,/g,""),s=ig.find(z=>w.includes(z));return s?x(0,"BLOCKLISTED",s):l?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${k})`):x(1,"FALLBACK",`${m} (${k})`)}let[,y,g,b]=M[0];return y===-1?x(0,"BLOCKLISTED",g,y,b):x(jp(y,u?e:t),"BENCHMARK",g,y,b)};function jp(e,t){for(let o=t.length-1;o>=0;o--)if(e>=t[o])return o;return 0}var zl=5e4,Yp=e=>e.isInterleavedBufferAttribute?e.data:e,kl=e=>{let t=e.getWorldScale(new Q);return Math.max(t.x,t.y,t.z)||1};function Zp(e,t){let o=new Set;for(let r of t){for(let i of Object.values(r.geometry.attributes))o.add(Yp(i));r.geometry.index&&o.add(r.geometry.index)}let n=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(i=>o.has(Yp(i)))&&n.push(r)}),n}function Qp(e,t,{workerUrl:o,ratio:n=.2,error:r=.03,far:i=null,farOnly:a=[],keep:l=new Set}){return new Promise((d,u)=>{let h;try{h=new Worker(o,{type:"module"})}catch(v){u(v);return}let c=[],m=performance.now(),f=0,p=(v,k,M,y)=>{let g=v.geometry,b=g.index,w=g.attributes.position;if(!b||!b.array||!w||g.groups.length)return;let s=w.count,z=new Float32Array(s*3);for(let S=0;S<s;S++)z[S*3]=w.getX(S),z[S*3+1]=w.getY(S),z[S*3+2]=w.getZ(S);let E=new Uint32Array(b.array);c.push({id:f,o:v,level:k,before:E.length/3,n:s}),h.postMessage({id:f++,index:E,positions:z,target:Math.max(3,Math.floor(E.length*M/3)*3),error:y/kl(v),lock:k==="near"},[E.buffer,z.buffer])};for(let v of e)p(v,"near",v.userData.lightenRatio||n,v.userData.lightenError||r),i&&p(v,"far",i.ratio,i.error);if(i)for(let v of a)p(v,"far",i.ratio,i.error);if(!c.length){h.terminate(),d([]);return}let x=new Map;h.onerror=v=>{h.terminate(),u(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:k}})=>{if(x.set(v,k),x.size<c.length)return;h.terminate();for(let g of t)g.geometry.dispose();let M=new Map;for(let g of c){let b=x.get(g.id),w=new be(g.n<=65536?new Uint16Array(b):b,1),s=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),s.near=w):s.far=w;let z=M.get(g.o)||M.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);z[g.level==="near"?2:3]=b.length/3}for(let g of t)l.has(g.geometry)||na(g,new Set);let y=[...M.values()];y.forEach(g=>g.push(Math.round(performance.now()-m))),d(y)}})}function Jp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,r=new Float32Array(n*3);for(let i=0;i<n;i++)r[i*3]=o.getX(i),r[i*3+1]=o.getY(i),r[i*3+2]=o.getZ(i);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n,scale:kl(t)}})}function eh(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:r=null}){return new Promise((i,a)=>{let l;try{l=new Worker(t,{type:"module"})}catch(m){a(m);return}let d=performance.now(),u=new Map,h=[];for(let m of e)if(m.before=m.index.length/3,h.push({j:m,ratio:o,error:n}),r)for(let f of r.errors)h.push({j:m,ratio:0,error:f,fine:!0});let c=h.length;if(!c){l.terminate(),i([]);return}l.onerror=m=>{l.terminate(),a(m.error||new Error(m.message))},l.onmessage=({data:{id:m,index:f}})=>{let{j:p,error:x,fine:v}=h[m],k=new be(p.n<=65536?new Uint16Array(f):f,1),M=u.get(p)||u.set(p,[p.o.name,p.before,0]).get(p),y=p.o.userData.lod||(p.o.userData.lod={near:p.o.geometry.index,far:null,on:"near"});if(v?((M.fine||={})[x]=f.length/3,f.length<y.near.count/2&&((y.fine||=[]).push({error:x,index:k}),y.fine.sort((g,b)=>g.error-b.error))):(y.far=k,M[2]=f.length/3),--c===0){if(l.terminate(),r)for(let{o:b}of e){let{near:w,fine:s}=b.userData.lod;s&&Eg(b,r.moving.includes(b)?s.at(-1).index:w)}let g=[...u.values()];g.forEach(b=>b.push(Math.round(performance.now()-d))),i(g)}},h.forEach(({j:m,ratio:f,error:p},x)=>{let v=h[x+1]?.j!==m,k=v?m.index:m.index.slice(),M=v?m.positions:m.positions.slice();l.postMessage({id:x,index:k,positions:M,target:Math.max(3,Math.floor(m.before*f)*3),error:p/m.scale,lock:!1},[k.buffer,M.buffer]),v&&(m.index=m.positions=null)})})}var Mg=e=>{let t=e.getWorldScale(new Q),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function Tl(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,r=i=>{let a=new Float32Array(n*i.itemSize);for(let l=0,d=0;l<n;l++)for(let u=0;u<i.itemSize;u++)a[d++]=i.getComponent(l,u);return a};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:r(o.attributes.position),scale:kl(t),stretch:Mg(t),attributes:Object.keys(o.attributes).filter(i=>i!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(i)).map(i=>({name:i,size:o.attributes[i].itemSize,array:r(o.attributes[i])}))}})}function Rl(e,t=3e3,o=()=>!1){let n=new Map,r=[];e.traverse(a=>{a.isMesh&&n.set(a.geometry,(n.get(a.geometry)||0)+1)});let i=a=>{for(;a;a=a.parent)if(a.userData.graded)return!0;return!1};return e.traverse(a=>{let l=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(a.material)||!l.index||(a.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||a.onBeforeRender!==Kr.prototype.onBeforeRender||n.get(l)>1||l.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===oi)||i(a)||o(a)||r.push(a)}),r}function th(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((r,i)=>{if(!e.length){r([]);return}let a;try{a=new Worker(t,{type:"module"})}catch(c){i(c);return}let l=[],d=performance.now(),u=0,h=()=>{let{o:c,index:m,positions:f,attributes:p,scale:x,stretch:v}=e[u];a.postMessage({mesh:{index:m,positions:f,attributes:p,scale:x,stretch:v,errors:o,keep:c.userData.keepThin??.5}})};a.onerror=c=>{a.terminate(),i(c.error||new Error(c.message))},a.onmessage=({data:c})=>{let m=e[u],f=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},p=f.near.count,x=[m.o.name,m.index.length/3,p/3];c.forEach((v,k)=>{v.length>p/1.5||(p=v.length,x.push(p/3),(f.fine||=[]).push({error:o[k],index:new be(m.n<=65536?new Uint16Array(v):v,1)}))}),l.push(x),n(m),m.index=m.positions=m.attributes=null,++u<e.length?h():(a.terminate(),l.ms=Math.round(performance.now()-d),r(l))},h()})}function Eg(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Wr({at:e=80,back:t=65}){let o=[],n=new Q,r=new Q;function i(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),o.push(m)}let a=!1;function l(m){a=!1;for(let f of o){let p=f.userData.lod;if(!p||!p.far)continue;n.copy(f.geometry.boundingSphere.center).applyMatrix4(f.matrixWorld),f.getWorldScale(r);let x=n.distanceTo(m.position)-f.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);p.on==="near"&&x>e?(f.geometry.setIndex(p.far),p.on="far",a=!0):p.on==="far"&&x<t&&(f.geometry.setIndex(p.near),p.on="near",a=!0)}}function d(m){return l(m),a}function u(){for(let m of o){let f=m.userData.lod;f&&f.far&&f.on==="near"&&m.geometry.setIndex(f.far)}}function h(){for(let m of o){let f=m.userData.lod;if(f&&f.far&&f.on==="near"){let p=f.drawn||f.near;m.geometry.index!==p&&m.geometry.setIndex(p)}}}function c(m,f,p=1/3){for(let x of o){let v=x.userData.lod;if(!v.fine)continue;n.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let k=n.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),M=v.on==="far"?v.far:v.near;for(let{error:y,index:g}of v.fine)g.count<M.count&&k>(v.drawn===g?.9:1)*y*f/p&&(M=g);v.drawn=M,x.geometry.index!==M&&x.geometry.setIndex(M)}}return{add:i,update:d,meshes:o,mirror:u,main:h,eye:c}}var $n=typeof WebAssembly=="object"&&$0.supported,Fo=$n?$0:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;$n||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Oo="v829",hh="v797",vh,zg=new Promise(e=>{vh=e}),je=new URLSearchParams(location.search).has("dev");je&&document.body.classList.add("dev");var xh=Promise.resolve(Dm).then(Au),De=new URLSearchParams(location.search),Go=matchMedia("(hover: none) and (pointer: coarse)").matches,nt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=nt;nt.slim=_f;var Se=(()=>{try{return new z1({powerPreference:Go?"high-performance":"default",antialias:De.has("aa"),preserveDrawingBuffer:De.has("capture")})}catch(e){throw On("This browser could not start WebGL 2 for the island."),e}})();Se.debug.checkShaderErrors=je;var{WORLD_URL:gh,GLB_URL:yh,GLB_ABS:Cl,GLB_BYTES:rh,MEADOW_URL:kg,MEADOW_ABS:wh,MEADOW_SOURCE:Xl,MEADOW_REST_URL:Tg,MEADOW_REST_ABS:bh}=Qf(De,je,Go&&$n);window.WORLD_URL=gh;var Pl=()=>import("./ktx2-loader-67JOSQEN.js"),Wl=/island_world_phone/.test(yh)?Pl():null;Wl?.catch(()=>{});Go&&wl(Se,4);q1(Se,{size:Go?512:1024});var N0=Wp({onReport:Pm,onEnd:()=>{rn.readyAt||(rn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Xi?1800:300)}}),Rg=performance.now(),Sh=(async()=>{let e=Xi?await Wm(Cl,Oo,rh):null;return vi({url:yh,abs:Cl,blob:e,size:rh,cache:!gh&&!je&&!e?"background":!1},(t,o)=>Ut({type:"progress",loaded:t,total:o}))})().catch(e=>(console.error("island_world.glb failed to load",e),On("The island could not load."),null));H2(Se);Se.shadowMap.enabled=!0;Se.shadowMap.type=i1;var Un=!Go&&!De.get("tier")&&!De.has("capture")?await Xp({glContext:Se.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Yl=!!(Un&&Un.type==="BENCHMARK"&&Un.tier<=1),_g=Yl||!$n;$n||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Un&&console.info(`gpu: ${Un.gpu||"?"} rank ${Un.tier} (${Un.type})${Un.fps?" (~"+Un.fps+" fps in the table)":""}${Yl?" - the light tier":""}`);var Mh=!1,sn=pp({renderer:Se,q:De,touchFirst:Go,dev:je,knobs:nt,mirrorTarget:()=>qo&&qo.getRenderTarget(),onDprChange:()=>{Mh&&ro.resize()},light:_g,hooks:{samples:e=>{let t=ro.samples;return ro.setSamples(e),t},kuwHalf:e=>{let t=ro.kuwaharaHalf;return ro.setKuwaharaHalf(e),t},bladeNear:e=>{let t=C0.value;return C0.value=e,J0({near:e,far:n1.value,from:Xs.value.x,to:Xs.value.y,feet:r1.value}),t}}}),ye=sn.memory,rn=sn.TIER;ye&&wl(Se,4);window.TIER=rn;window.applyDpr=sn.applyDpr;Object.assign(Se.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Se.setDrawingBufferSize(innerWidth,innerHeight,sn.fitDpr(sn.dpr));addEventListener("resize",sn.requestResize);Se.toneMapping=p1;Se.outputColorSpace=un;document.getElementById("app").appendChild(Se.domElement);var Me=new Xr;De.has("noorder")||Of(Fe,Se,Me);var Fl=null,Qt=y2(),Eh=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:$s?.from(e.position)?$s:null},Ag=l2(Me,or,nt,Eh,()=>ql,Qt,e=>nt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Fl?.from(e.position)?Fl:null);Me.background=new Ye("#8b95ab");Me.fog=new k1("#98a0b2",900,3400);var zh={value:null},Zs={value:new Q(.84,.242,.485).normalize()},Zl={value:1},Vr=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Oo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return _u(await e.arrayBuffer())}).catch(e=>{throw On("The island could not load."),e});Fl=S2(Vr.island);var Ia={...Vr.profile,originalGround:Vr.ground},Jt=hf?vf(Vr.island,.02,{trunk:ts}):null,kh=Ia.offsets[ue.nodes.house],Re={state:"idle",pending:!1,door:null,load:()=>{}},Ot={value:1};for(let e of Object.values(Ki.views))for(let t of["eye","target"])e[t][1]+=kh;var qr=[],O0={value:new B1().load("./interior-warm.webp?v="+hh)};ye&&(O0.value.userData.halved=!0);qr.push(O0.value);O0.value.colorSpace=un;var $a=De.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Lg=!ye&&(!$a||je||De.has("capture")),an=K1({scene:Me,build:hh,phone:ye&&!(je&&De.get("phonesky")==="0"),visibleSun:Zs,visibleSunOn:Zl,billow:Lg,still:$a,halve:e=>{ye?hi(e,1024):je&&De.get("sky")==="half"&&hi(e,1024)}});qr.push(an.panoTex);an.billowTex&&qr.push(an.billowTex);zh.value=an.panoTex;window.SKY=an;var Th=Lp({canvas:Se.domElement}),{camera:ge,controls:Ql,heroFov:Rh,HORIZON:I0,applyHorizon:Qs,LOOKAT:Jl,setCamMode:_h,restoreHero:e1,restoreDefault:Ah}=Th,t1=e=>(...t)=>(ho.release(),e(...t));window.LOOKAT=t1(Jl);window.restoreHero=t1(e1);window.restoreDefault=t1(Ah);var{COLLIDE:No,groundY:At,registerBox:ah,registerLine:Hg,buildGroundGrid:Bg,collideCamera:Lh}=dp({camera:ge,grid:Vr.island}),B0=D2({groundY:At});window.COLLIDE=No;window.groundY=At;var Io=mp({camera:ge,controls:Ql,groundY:At,locked:()=>Re.pending,canvas:Se.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),collideCamera:e=>{ho.holds()||Lh(e)},fov0:Rh(innerWidth/innerHeight),touchFirst:Go,onHeroKey:()=>{ho.release(),e1()}});Th.bindFly(Io);var{FLY:po,MOVE:Nl,fly:Ol,walk:Hh}=Io;await new Promise(e=>setTimeout(e,0));var Or=ju({scene:Me,camera:ge,groundY:At,still:$a,lightTier:ye,wind:()=>It.gust.value});window.LIFE=Or;await new Promise(e=>setTimeout(e,0));var Bh=[],D0=null,_l=(e,...t)=>{D0?D0[e](...t):Bh.push([e,t])},Dg=()=>import("./songbird-H63DPYBT.js").then(async({createSongbird:e})=>{let t=e({scene:Me,camera:ge,groundY:At,obstacles:No,still:De.has("capture"),calm:$a&&!De.has("capture"),sunward:Zs,visitor:()=>({seated:ho.state==="seated"||Pt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:N0.state==="done"}),hour:()=>qa?.dark?1:0});for(let[o,n]of Bh)t[o](...n);t.root.visible=t.shade.visible=!1;for(let o of[t.root,t.shade])await Se.compileAsync(o,ge,Me);window.SONGBIRD=D0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Nl;var ho=Op({camera:ge,canvas:Se.domElement,FLY:po,groundY:At,trunk:()=>No.trunk,moving:()=>Io.KEYS.w||Io.KEYS.a||Io.KEYS.s||Io.KEYS.d||!!(Nl.f||Nl.r),enabled:()=>N0.state==="done"&&po.on&&!Re.pending&&!Gr.active,lens:(e,t,o)=>{I0.hold=1-e;{let n=No.close?yl:1.5;ge.near=n+(o-n)*Math.min(1,e*2.4)}ge.fov=po.fov0+(t-po.fov0)*e,Qs()},onChange:e=>{document.body.classList.toggle("seated",e),Cg(e)}});je&&(window.OPENING=N0,window.SEAT=ho);var qa=null,sh=null;function Cg(e){if(qa)return qa.sit(e);!e||!Ga||(sh||=import("./hours-TYI66AME.js").then(({createHours:t})=>{let o=[];return Me.traverse(n=>{n.material?.name?.startsWith(ue.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&o.push(n)}),t({renderer:Se,scene:Me,camera:ge,sky:an,sea:qo,sun:Ir,oilSun:gt,shadow:at,post:ro,seat:ho,groundY:At,panes:o,house:()=>window.HOUSE_WALK,warpAt:Eo.has("warp")?n=>Oh(n,Vs):null,life:Or,phone:ye,still:$a})}).then(t=>{qa=t,je&&(window.HOURS=t),t.sit(ho.state==="in"||ho.state==="seated")}).catch(t=>{sh=null,console.warn("the hours did not load",t)}))}var Gr=window.BRUSH=qp({camera:ge,FLY:po,CTL:Io,HORIZON:I0,applyHorizon:Qs,doorButton:Mn,dev:je,world:async()=>{let e=null;return Me.traverse(t=>{t.isMesh&&t.material?.name===ue.materials.ground&&(e||=t)}),{renderer:Se,scene:Me,camera:ge,post:ro,sky:an,names:ue,home:Me.getObjectByName(ue.nodes.house),island:e,ground:Jt.uniforms,groundY:At,crown:await Ch,decoder:Fo,sea:qo,phone:ye,still:$a,touch:Go,tree:ts,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:Qt}:null}}}),Al=null,Ll=!1;function Pg(){let e=ho.far(ge.position);if(Al)return Al.near(e);Ll||e>16||!ho.ready()||(Ll=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{Al=t({seat:ho,touch:Go,taken:()=>!!Pt?.busy||!!window.HOUSE_WALK?.walking||Mn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{Ll=!1}))}var Is=[],Us=[],mo=[],Il,ql=[],$s=null,b0=null,vr=Wr({at:38,back:32}),R0=Wr({at:54,back:51}),_0=Wr(ye?{at:45,back:40}:{at:90,back:80}),wn=ye&&$n&&!De.has("fulldetail")?[]:null,Ca=ye&&$n&&!De.has("fulldetail"),Fa=!ye&&$n&&!(je&&De.get("mirrorlod")==="0")?[]:null,Wg=[.003,.01],Gl=Fa?Wr({at:1/0,back:-1/0}):null,o1=ye&&!De.has("fullmeadow"),Wo=[],qo=null,Ga=null,Dh=ki(2.45,Ia),{WIND:It,Wind:Va,Grass:Kt,Cloth:rt}=Pp({islandTop:Dh,clothWorkerUrl:new URL("./cloth-worker.js?v="+Oo,import.meta.url).href,syncCloth:De.has("syncCloth"),field:ye?[96,48]:[160,80]}),{Tree:Xt,TREE_VOLUME:S0,LEAF_CUTOUT:ih,BARK_DECL:Fg,BARK_GIRTH:Ng,bleedLeafAtlas:Og}=kp({wind:()=>Va,collide:No}),Ch=fetch("./crown.bin?v="+Oo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Ig=fetch("./tree-foot.bin?v="+Oo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),qg={value:new Ye(.269,.1863,.1262)},ch=null,qn=null,Ua=R2(ye?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),n1={value:ye?.06:.25},Xs={value:new Le(ye?6:5,ye?60:38)},C0={value:ye?.25:1},Ph={value:ye?2.04:1e3},r1={value:ye?.26:0};J0({near:C0.value,far:n1.value,from:Xs.value.x,to:Xs.value.y,feet:r1.value});var q0=Tf[ye?"phone":"desk"],Wh={value:new Le(...q0.bare)},Fh={value:new Rt(...q0.kin)},Gg={value:new Le(...q0.rise)};Q0(q0.bare);je&&(window.NEARGRASS={BARE:Wh,KIN:Fh,setBare:Q0});var A0=ye?_2({near:.6,far:.3,from:40,to:90}):null,Gn=ye?Wr({at:80,back:65}):null,Vl=ye?Wr({at:1/0,back:-1/0}):null,qs=null;window.CROWN=qn;var xr={level:{value:.02}};Zm(xh,xr.level);var Vs=new lt,gt=Zs,at={map:{value:null},matrix:{value:new Pe},size:{value:new Le(2048,2048)},on:{value:0},lite:{value:ye&&!De.has("fulldetail")&&!(je&&De.get("shlite")==="0")?1:0}},Nh={value:0},P0={value:1},a1={value:ye?.35:.25},W0={c:{value:new Q},h:{value:new Q(1,1,1)}},Na=null,nn={c:{value:new Rt(0,0,1,0)},half:{value:new Le(0,0)},hc:{value:new Rt(0,0,1,0)},hh:{value:new Le(0,0)}};function Oh(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],r=e.x+1.75,i=e.z+4.387,a=r*o[0]+i*o[1],l=r*n[0]+i*n[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),h=(y,g,b)=>{let w=Math.min(1,Math.max(0,(b-y)/(g-y)));return w*w*(3-2*w)},c=a/6.87,m=l/4.63,f=y=>Math.min(1.2,Math.max(-1.2,y)),p=-.16*(1-c*c)*h(.45,1,u)+.045*Math.sin(c*5.1+1.3)*h(.4,.62,u),x=.055*u*(.6+.4*Math.sin(c*2.3+.7))*f(m),v=.04*u*(.6+.4*Math.sin(m*2.9+2.1))*f(c),k=n[0]*x+o[0]*v+.018*Math.sin(e.y*1.7+a*.9)*u,M=n[1]*x+o[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new Q(k,p,M)}var Vg={value:Dr.points.slice(0,-1).map((e,t)=>new Rt(...e,...Dr.points[t+1]))},Ug=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ys}
  ${Ii}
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
  const float ISLAND_TOP = ${Dh.toFixed(2)};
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
`,lh=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,$g=`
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
  #endif`,jg=`
  { float off_=length(cameraPosition.xz-vEntryRest), near_=1.-smoothstep(16.,40.,off_); vDeep=vec3(.90,.92,.93);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vDeep,mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_)*mix(.93,1.30,smoothstep(4.,27.,off_)),near_${ye?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,Kg="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Pa(e,t,o=!1,n=[1,1,1],r=!1,i=!1,a=!1,l=null){let[d,u,h]=n.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=Yo()),c.uniforms.uWt=It.t,t==="blade"&&(c.uniforms.uWindMean=It.spd,c.uniforms.uGustDir=It.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&l&&Object.assign(c.uniforms,l),c.uniforms.uMirror=Nh,c.uniforms.uLod=P0,c.uniforms.uLodFar=n1,c.uniforms.uLodNear=C0,c.uniforms.uLodFeet=r1,c.uniforms.uLodRamp=Xs,c.uniforms.uWidenMax=Ph,c.uniforms.uBare=Wh,c.uniforms.uKin=Fh,c.uniforms.uRise=Gg,c.uniforms.uMirrorKeep=a1,c.uniforms.uMirrorScale=Af,c.uniforms.uStepC=nn.c,c.uniforms.uStepHalf=nn.half,c.uniforms.uHouseC=nn.hc,c.uniforms.uHouseHalf=nn.hh,Jt&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,Jt.uniforms),c.vertexShader=tr+zn+(t==="blade"?ui:"")+c.vertexShader,c.fragmentShader=tr+zn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(c.vertexShader=wd+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Ku+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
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
`+c.vertexShader,c.uniforms.uRootC=W0.c,c.uniforms.uRootH=W0.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&i&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=Kt.uLean,c.uniforms.uGrassFlut=Kt.uFlut,c.uniforms.uGrassTex=Kt.uTex,c.uniforms.uGrassMin=Kt.uMin,c.uniforms.uGrassSize=Kt.uSize,c.uniforms.uTrunk=Xt.uTrunk,c.uniforms.uBranch=Xt.uBranch,t==="tree"&&(c.uniforms.uGustDir=It.gust),c.uniforms.uTreeBase=Xt.uBase,c.uniforms.uTreeH=Xt.uHeight,c.uniforms.uFlutter=Xt.uFlutter,c.uniforms.uTreeC=Xt.uCentre,c.uniforms.uTreeW=Xt.uWidth,c.uniforms.uLeafScale=Ua.uniforms.uLeafScale,c.uniforms.uShMatrix=at.matrix,c.uniforms.uShMap=at.map,c.uniforms.uShSize=at.size,c.uniforms.uShOn=at.on,c.uniforms.uShLite=at.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,B0.uniforms),c.vertexShader=`#define HAS_PART
`+a0()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=gt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+lh+ws+c.vertexShader,c.fragmentShader=lh+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Vg,c.uniforms.uRearEntryBounds={value:new Rt(Math.min(...Dr.points.map(m=>m[0]))-.6,Math.min(...Dr.points.map(m=>m[1]))-.6,Math.max(...Dr.points.map(m=>m[0]))+.6,Math.max(...Dr.points.map(m=>m[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${ou}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=fo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${$g}
         diffuseColor.rgb*=vDeep;
         ${Kg}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb);":""} }`)),c.vertexShader=Ug+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                 ${t==="blade"?jg:""}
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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Z0[0].toFixed(1)}, ${Z0[1].toFixed(1)}, lodDist)), uLod);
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


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,${ye?".36":".18"}*keep)), keep-r1) : 1.;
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
      }`)},(t==="blade"||t==="petal"&&i)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Ys=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Fo.useWorkers?.(Ys);var Ul=1,Xg=()=>{Ul++===0&&Fo.useWorkers?.(Ys);let e=!0;return()=>{e&&--Ul===0&&Fo.useWorkers?.(0),e=!1}},Ih=new MessageChannel,qh=[];Ih.port1.onmessage=()=>qh.shift()();var Vn=()=>new Promise(e=>{qh.push(e),Ih.port2.postMessage(0)}),$l=0,bn=async e=>{performance.now()-$l<4||(e&&Ut(e),await Vn(),$l=performance.now())},Ce={t0:Rg};if(je){let e=(t,o,n)=>{let r=t[o];r&&(t[o]=function(...i){let a=performance.now();Ce[n+"First"]||(Ce[n+"First"]=a),Ce[n+"N"]=(Ce[n+"N"]||0)+1;let l=r.apply(this,i);return l&&l.then?l.then(d=>(Ce[n+"Last"]=performance.now(),d)):l})};e(Fo,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var js=new fi().setMeshoptDecoder(Fo),Ks=Wl?new(await Wl).KTX2Loader().setWorkerLimit(Ys).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Se):null;Ks&&(js.setKTX2Loader(Ks),Ks.init());var ut=De.get("fish")!=="0"?yd({scene:Me,time:It.t,light:e=>Co(e,gt,at,Ot)}):null;ut&&mo.push(ut.group);var jl=[],Hl=[],Pt=null,L0=await Sh;Sh=null;Ut({type:"stage",stage:"decoding"});Ce.fetched=performance.now();var Yg=je&&De.has("meadowrest")&&!Xl&&!o1,Gh=()=>Promise.all([vi({url:kg,abs:wh,cache:"background"},()=>{}),Yg?vi({url:Tg,abs:bh,cache:"background"},()=>{}):null]);async function fh([e,t],o){Ce.meadowFetched=performance.now();let n={rest:t,twins:t?0:o1?vl:65536,workerUrl:new URL("./meadow-worker.js?v="+Oo,import.meta.url).href,workers:o},r=Xl?js:new fi().register(i=>n.plugin=new h0(i,n));try{let i=await r.parseAsync(e,"./");return n.plugin&&(Ce.meadowDecode=Math.round(n.plugin.ms)),Ce.meadowParsed=performance.now(),i}finally{n.rest=null}}var M0,Oa=L0&&Gh();Oa&&Oa.catch(()=>{});L0&&js.parse(L0,"./",async e=>{L0=null,Ce.parsed=performance.now(),!Xl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!De.has("interior")&&!navigator.connection?.saveData&&(M0=Oa.then(s=>fh(s,1)),M0.catch(()=>{}),Oa=null),await zg,Ut({type:"stage",stage:"building",frac:0}),await Vn();let t=e.scene;e=null,Xu(t,Fe,Ia);let o=t.getObjectByName(ue.nodes.house);o?.updateWorldMatrix(!0,!1);let n=o?.matrixWorld.clone().invert().elements,r={},i=new Map;{let s=[];t.traverse(z=>{z.isMesh&&z.userData.lodOf!==void 0&&s.push(z)});for(let z of s){let E=i.get(z.userData.lodOf)||{};E[z.userData.lodLevel]=z.geometry.index,i.set(z.userData.lodOf,E),z.removeFromParent()}s.length&&console.info(`phone levels: ${i.size} meshes baked in the file - no simplifier`)}let a=s=>{let z=s;for(;z.parent;)z=z.parent;return z},l=async s=>{if(!s.isMesh)return;let z=s.geometry.userData&&s.geometry.userData.quant;if(z&&!s.geometry.userData.dequantized){s.geometry.userData.dequantized=!0;let Y=performance.now();for(let[J,O]of Object.entries(z)){let K=performance.now(),N=J==="POSITION"?"position":J==="TEXCOORD_0"?"uv":J.startsWith("TEXCOORD_")?"uv"+J.slice(9):J.toLowerCase(),$=s.geometry.attributes[N];if(!$)continue;let U=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(U instanceof Int16Array))continue;let F=$.itemSize,j=$.count,oe=new Float32Array(j*F),se=$.isInterleavedBufferAttribute?$.data.stride:F,ie=$.isInterleavedBufferAttribute?$.offset:0,he=O.c,de=O.h.map(we=>we/32767);for(let we=0;we<j;we+=16384){we&&await bn();let ke=Math.min(j,we+16384);for(let Te=we,_e=ie+we*se;Te<ke;Te++,_e+=se)for(let ze=0;ze<F;ze++){let Ge=U[_e+ze];oe[Te*F+ze]=he[ze]+de[ze]*(Ge<-32767?-32767:Ge)}}s.geometry.setAttribute(N,new be(oe,F)),je&&(Ce.dequantDetail=Ce.dequantDetail||[]).push([s.name,J,+(performance.now()-K).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let ee=s.material?.name;if(ee===ue.materials.houseRoofBoards&&Rd(s.geometry.attributes.position),ee===ue.materials.houseRoofBoards&&(um(s.geometry),fm(s.geometry)),(ee===ue.materials.houseRoofBoards||ee===ue.materials.houseRoofEdgeTrim||ee?.startsWith(ue.prefixes.housePlaster))&&lm(s.geometry.attributes.position),ee?.startsWith(ue.prefixes.housePlaster)){let J=Bm(s.geometry);je&&J&&(Ce.posts=J),Hm(s.geometry,be)}let W=performance.now();s.geometry.boundingBox=null,s.geometry.boundingSphere=null,s.geometry.attributes._tree_id||s.geometry.computeBoundingSphere(),je&&(Ce.dequant=Ce.dequant||[]).push([s.name,Math.round(performance.now()-Y),"sphere",Math.round(performance.now()-W)])}if(s.material?.name?.endsWith(ue.substrings.oil)){if(!qn){s.visible=!1;return}s.geometry=s.material.name.includes(ue.substrings.leaf)?qn.leaf:qn.wood;for(let Y=s;Y&&Y!==t;Y=Y.parent)Y.position.set(0,0,0),Y.quaternion.identity(),Y.scale.set(1,1,1),Y.updateMatrix();s.updateWorldMatrix(!0,!1)}if(s.name.includes(ue.substrings.clothes)){let Y=s.geometry.attributes.normal;if(Y&&!(Y.array instanceof Float32Array)){let ee=new Float32Array(Y.count*3);for(let W=0;W<Y.count;W++)for(let J=0;J<3;J++)ee[W*3+J]=Y.getComponent(W,J);s.geometry.setAttribute("normal",new be(ee,3))}}if(s.name.includes(ue.substrings.bench)){s.position.set(26.8,s.position.y,-2.3),s.updateWorldMatrix(!0,!1),s.geometry.dispose();let Y=s.matrixWorld.elements,ee=s.scale;s.geometry=Md(ee,ye,(W,J)=>At(Y[0]*W/ee.x+Y[8]*J/ee.z+Y[12],Y[2]*W/ee.x+Y[10]*J/ee.z+Y[14])-Y[13])}s.name.includes(ue.substrings.clothes)&&a2(s,At),s.material?.name===ue.materials.pier&&(s.geometry.dispose(),s.geometry=n2(ye)),s.material?.name===ue.materials.boat&&(s.geometry.dispose(),s.geometry=Xm(ye));let E=s.material,S=E&&(E.emissiveMap||E.map)||null;S&&(S.colorSpace=un,s.userData.uniformPlaster=!!E?.name?.startsWith(ue.prefixes.housePlaster),E?.name?.startsWith(ue.prefixes.housePart)&&(S.anisotropy=Math.min(8,Se.capabilities.getMaxAnisotropy()))),Eo.has("warp")&&E?.name?.startsWith(ue.prefixes.housePart)&&(s.userData.houseWarp=!0,s.updateWorldMatrix(!0,!1),s.geometry.boundingBox||s.geometry.computeBoundingBox(),Vs.union(s.geometry.boundingBox.clone().applyMatrix4(s.matrixWorld))),s.geometry.attributes.color_1&&(s.geometry.setAttribute("color",s.geometry.attributes.color_1),s.geometry.deleteAttribute("color_1"));let T=!!s.geometry.attributes.color,_=!!E?.name?.includes(ue.substrings.bark),B=!!E?.name?.includes(ue.substrings.leaf),D=!!E?.name?.endsWith(ue.substrings.oil)&&(_||B);D&&B&&(S=Yu());let H=Object.keys(ue.pictures).find(Y=>S?.name===ue.pictures[Y]);H&&(S=Qu(H),S.anisotropy=Math.min(8,Se.capabilities.getMaxAnisotropy()));let A=B,R=!A&&E&&E.name&&E.name.includes(ue.substrings.petal);if(s.name===ue.nodes.water){Ga=bp({renderer:Se,camera:ge,scene:Me,memoryTier:ye,time:It.t,shadow:at,boatWaterline:xh,sun:gt,dev:je&&De.get("wdev")?De.get("wdev").split(","):[],ground:Jt,mirror:{MIRROR:Nh,MIRROR_KEEP:a1,LOD:P0,knobs:nt,applyBladeLod:ec,skip:Wo,leaf:Ua,holdFrame:()=>(Kl&1)===1,lods:Gn||Gl}}),qo=Ga.mesh,Or.setRipples(Ga.ripples),s.visible=!1,s.userData.replaced=!0;return}let L=new Et({map:S,vertexColors:A||_?T:T&&!S,side:Ze,fog:!0});L.name=E?.name||"",E?.name===ue.materials.pier&&r2(L,xr.level),E?.userData.tint&&L.color.setRGB(...E.userData.tint);let C=E?.name===ue.materials.housePaintRetint||E?.name===ue.materials.houseRearDoor;if((C||E?.name?.startsWith(ue.prefixes.houseWindow)&&s.geometry.attributes.position.count===4)&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),Bd(s.geometry.boundingBox,C)),(E?.name===ue.materials.boat||E?.name===ue.materials.rope)&&Jm(L,s,E.name===ue.materials.rope),!S&&!T&&E&&L.color.copy(E.emissive&&E.emissive.getHex()?E.emissive:E.color),(R||A)&&(s.renderOrder=1),A&&(s.userData.treeCards=!0),_&&(s.userData.treeBark=!0),A&&(L.alphaTest=.5,L.transparent=!1,S||console.warn("tree cards: no atlas texture in the GLB")),E?.name?.startsWith(ue.prefixes.houseWindow)){s.geometry.boundingBox||s.geometry.computeBoundingBox();let Y=Su(s.geometry.boundingBox);s.geometry.attributes.position.count>4&&(L.polygonOffset=!0,L.polygonOffsetFactor=1,L.polygonOffsetUnits=0,s.renderOrder=.5),L.onBeforeCompile=ee=>{ee.uniforms.uWindowSky=zh,ee.uniforms.uSkyShift=an.shift,ee.uniforms.uSkyNear=an.near,ee.uniforms.uVisibleSun=Zs,ee.uniforms.uVisibleSunOn=Zl;let W=Ki.materials[E.name]||{reflection:1,blur:1};ee.uniforms.uGlazing={value:new Le(W.reflection,W.blur)},ee.uniforms.uRoomPaint=O0,ee.uniforms.uDrape={value:Y},ee.uniforms.uRoomSettings={value:new Le(W.interior||0,W.roomVariation||0)},ee.uniforms.uBlindOpening={value:W.blindOpening||0},ee.uniforms.uFrontDaylight={value:W.frontDaylight||0},ee.uniforms.uRoomSun=gt,ee.uniforms.uFrontGlazing={value:W.frontGlazing||0},ee.uniforms.uSideCurtains={value:W.sideCurtains||0},ee.uniforms.uGlazingLift={value:W.lift||0},ee.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),ee.fragmentShader=U1+$1+j1+Eu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${Mu}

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
          #include <opaque_fragment>`)},L.customProgramCacheKey=()=>"painted-window-glass-v368b"}s.userData.uniformPlaster&&im(L,Fe,Kc,gt,at,fo,Ot);let P=!!E?.name?.startsWith(ue.prefixes.houseChimney),V=!!E?.name?.startsWith(ue.prefixes.houseFlashing);P&&(s.geometry.dispose(),s.geometry=Id(ye)),(P||V)&&Vd(L,Fe,gt,at,fo,Ot,V);let Z=s.name.includes(ue.substrings.bench);Z&&zd(L,gt,at,fo,Ot);let X=!!E?.name?.startsWith(ue.prefixes.houseGarden);if(X&&Fi(L,gt,at,fo,Ot,null,E.name===ue.materials.doorStep),E?.name?.startsWith(ue.materials.houseSillFlowers)&&(s.visible=!1,s.userData.replaced=!0),s.material=L,s.userData.basic=L,s.userData.oilTree=D,s.userData.keepPainted=X||Z||P||V||s.userData.uniformPlaster||T&&!S||R||!D&&(_||B),Is.push(s),Xd(s.name,E?.name)){if(s.castShadow=!(ye&&(_||s.name.includes(ue.substrings.clothes))),s.receiveShadow=!0,ye&&(_||s.name.includes(ue.substrings.clothes))&&Wo.push(s),ye&&_&&(s.userData.lightenRatio=.1,s.userData.lightenError=.06),ye&&s.name.includes(ue.substrings.clothes)&&(s.userData.lightenRatio=.3),s.name.includes(ue.substrings.house)?(ah(s,No.pad,"house"),ho.addOccluder(s)):s.name.includes(ue.substrings.bench)&&ah(s,No.pad),s.name.includes(ue.substrings.bench)){let Y=new Q(1,0,0).transformDirection(s.matrixWorld),ee=new Q(0,0,1).transformDirection(s.matrixWorld),W=s.geometry.boundingBox.getCenter(new Q).applyMatrix4(s.matrixWorld),J=s.geometry.attributes.position,O=new Q,K=-1e9;for(let $=0;$<J.count;$++)K=Math.max(K,O.fromBufferAttribute(J,$).applyMatrix4(s.matrixWorld).y);let N=new Map;for(let $=0;$<J.count;$++){if(O.fromBufferAttribute(J,$).applyMatrix4(s.matrixWorld),O.y<K-.12)continue;let U=O.clone().sub(W).dot(Y),F=Math.round(U/.05),j=N.get(F);(!j||O.y>j.y)&&N.set(F,{a:F*.05,y:O.y,f:O.clone().sub(W).dot(ee)})}_l("setPerch",{c:W,along:Y,front:ee,bins:[...N.values()].sort(($,U)=>$.a-U.a)})}else s.name.includes(ue.substrings.clothes)&&Hg(s,fp);s.name.includes(ue.substrings.bench)&&ho.addBench(s)}else s.receiveShadow=!0;if(D&&B&&(s.receiveShadow=!0),s.name===ue.nodes.meadow||s.parent?.name===ue.nodes.meadow){let wt=function(fe,Ue){let qe=1/0,G=1/0,I=1/0,ae=-1/0,ce=-1/0,le=-1/0;for(let pe=fe*3;pe<Ue*3;pe+=3){let ve=yt[pe],Ke=yt[pe+1],Ne=yt[pe+2];qe=Math.min(qe,ve),G=Math.min(G,Ke),I=Math.min(I,Ne),ae=Math.max(ae,ve),ce=Math.max(ce,Ke),le=Math.max(le,Ne)}return{min:[qe,G,I],max:[ae,ce,le]}},Y=a(s).getObjectByName(ue.nodes.meadowTable),ee=Y&&(Y.geometry||Y.children[0]?.geometry);if(!ee){console.warn("meadow repack: no WEB_meadow_table");return}let W=s.geometry,J=W.userData||{};Ut({type:"stage",stage:"expanding"});let O=J.patterns||[],K={root:ee.attributes.position,col:ee.attributes.color||null,ph:ee.attributes._phase,cnt:ee.attributes._count,pat:ee.attributes._pattern},N=!!W.attributes.color,$=K.root.count,U=W.attributes.position.count,F=performance.now();Y.updateWorldMatrix(!0,!1);let j=(Y.geometry?Y:Y.children[0]).matrixWorld,oe=new Q,se=Uint16Array.from({length:$},(fe,Ue)=>K.pat.getX(Ue)),ie=O.map(fe=>fe.join()===mi),he=O.map(fe=>fe.length/3),de=O.map(fe=>fe.join()===mi?Rf:fe),we=Mf(W,s.scale,n,Jt,ut?.footprint),ke=o1,{fileStart:Te,bph:_e,capacity:ze}=await sp(K.cnt,K.ph,ke,bn),Ge=new Int16Array(ze*4),Ae=N?null:new Uint8Array(ze*3),Lt=new Uint16Array(ze),pt=0,Vo=O.map(fe=>O2(Math.max(...fe)+1,fe,mi)),xe=[],Ve=[],Oe=new Uint32Array($+1),yt=new Float32Array($*3);for(let fe=0;fe<$;fe++){(fe&16383)===0&&fe&&await bn({type:"stage",stage:"expanding",frac:.6*fe/$});let Ue=Math.round(K.root.getX(fe)*32767),qe=Math.round(K.root.getY(fe)*32767),G=Math.round(K.root.getZ(fe)*32767);oe.set(Ue,qe,G).divideScalar(32767).applyMatrix4(j),yt[fe*3]=oe.x,yt[fe*3+1]=oe.y,yt[fe*3+2]=oe.z;let I=Te[fe+1]-Te[fe],ae=_e[fe];if(Oe[fe]=pt,_e[fe]=ae===65535?0:ae,ke&&_e[fe]>=vl)continue;let ce=we(oe.x,oe.y,oe.z,Te[fe],I,_e[fe]/65535),le=ce?I:ke?0:I&1;if(!le)continue;let pe=ce?bf(oe.x,oe.y,oe.z,n,At,W.attributes.position,Te[fe],s.scale):0;ce&&!Vo[se[fe]]&&(pe-=q2(W.attributes.position,Te[fe],I,oe.y+pe-At(oe.x,oe.z),s.scale.y));let ve=qe+Math.round(pe*(32767/j.elements[5]));ce&&Vo[se[fe]]&&(xe.push(pt),Ve.push(I),I2(W.attributes.position,Te[fe],I,oe.y,At(oe.x,oe.z),s.scale));let Ke=N2(ce,I===8&&ie[se[fe]]);for(let Ne=0;Ne<le;Ne++){let bt=(pt+Ne)*4;Ge[bt]=Ue,Ge[bt+1]=ve,Ge[bt+2]=G,Ge[bt+3]=Ke,Lt[pt+Ne]=ae}if(Ae){let Ne=Math.round(K.col.getX(fe)*255),bt=Math.round(K.col.getY(fe)*255),dt=Math.round(K.col.getZ(fe)*255);for(let eo=0;eo<le;eo++)Ae[(pt+eo)*3]=Ne,Ae[(pt+eo)*3+1]=bt,Ae[(pt+eo)*3+2]=dt}pt+=le}Oe[$]=pt,Te[$]!==U&&console.warn("meadow repack: vertex count mismatch",Te[$],U);let st=fe=>Oe[fe+1]>Oe[fe]&&Ge[Oe[fe]*4+3]!==0;{let fe=new Q,Ue=new xo,qe=new Q;j.decompose(fe,Ue,qe),Math.abs(Ue.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),W0.c.value.copy(fe),W0.h.value.copy(qe)}W.attributes._height&&!W.attributes._height4&&(W.setAttribute("_height4",W.attributes._height),W.deleteAttribute("_height"));let ht={},Tt=fe=>{let Ue=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,qe=fe.itemSize,G=fe.isInterleavedBufferAttribute?fe.data.stride:qe,I=fe.isInterleavedBufferAttribute?fe.offset:0,ae=new Ue.constructor(pt*qe);for(let ce=0;ce<$;ce++){let le=Oe[ce+1]-Oe[ce];if(!le)continue;let pe=Oe[ce]*qe,ve=Te[ce]*G+I;for(let Ke=0;Ke<le;Ke++,pe+=qe,ve+=G)for(let Ne=0;Ne<qe;Ne++)ae[pe+Ne]=Ue[ve+Ne]}return new be(ae,qe,fe.normalized)},Ht=await ip(W.attributes,Oe,Te,bn,!ke);if(Ht){ht.position=Ht.position,G2(Ht.position.array,xe,Ve);for(let fe=0;fe<$;fe+=32768)V2(Ht.position.array,Ge,Oe[fe],Oe[Math.min($,fe+32768)]),await bn()}else for(let[fe,Ue]of Object.entries(W.attributes))ht[fe]=pt<U?Tt(Ue):Ue;ke&&await bn(),ht._root3q=new be(Ge.subarray(0,pt*4),4,!0),ht._phase=new be(Lt.subarray(0,pt),1,!0),Ae&&(ht.color=new be(Ae.subarray(0,pt*3),3,!0));let ot=(fe,Ue,qe)=>fe.isInterleavedBufferAttribute?new Qa(fe.data,fe.itemSize,fe.offset+Ue*fe.data.stride,fe.normalized):new be(fe.array.subarray(Ue*fe.itemSize,qe*fe.itemSize),fe.itemSize,fe.normalized),qt=ee.userData||{},ao=s2(ht,Oe,s.scale,j,Ph.value,nt),Wt=qt.bladeChunks&&qt.bladeChunks.length?qt.bladeChunks:[{bladeStart:0,bladeCount:$}],Bt=[];for(let fe=0;fe<Wt.length;fe++){let Ue=Wt[fe],qe=Ue.bladeStart+Ue.bladeCount,{min:G,max:I}=wt(Ue.bladeStart,qe),ae=Ue.max?[0,1,2].map(ve=>Math.max(Ue.max[ve]-I[ve],G[ve]-Ue.min[ve],0)):[1,1,1],ce=Math.ceil(Ue.bladeCount/4),le=ke?Oe:Te,pe=Ue.bladeStart;for(;pe<qe;){let ve=pe,Ke=0;for(;ve<qe&&ve-pe<ce;){let Xe=le[ve+1]-le[ve];if(Ke+Xe>65535)break;Ke+=Xe,ve++}ve===pe&&(ve=pe+1);let Ne=1048576,bt=ao(pe,ve),{tileOf:dt}=bt,eo=new Float64Array(ve-pe),Gt=0,cn=0,Js=0;for(let Xe=pe;Xe<ve;Xe++)st(Xe)&&(eo[Gt++]=(dt[Xe-pe]*65536+_e[Xe])*Ne+(Xe-pe),cn+=he[se[Xe]]||0,Js+=de[se[Xe]]?.length||0);eo.subarray(0,Gt).sort();let ja=new Uint16Array(cn*3+Js),ln=new Float32Array(Gt),We=new Uint32Array(Gt),vt=new Uint32Array(Gt),Yt=cn*3,Dt=Oe[pe],Ct=Oe[ve],$o=0,So=0,fn=Yt;bt.first=new Uint32Array(bt.groups[0].length+1).fill(Gt),delete bt.tileOf;for(let Xe=0;Xe<Gt;Xe++){let Ao=pe+eo[Xe]%Ne,jo=_e[Ao];for(;So<=dt[Ao-pe];)bt.first[So++]=Xe;let Sn=O[se[Ao]],$r=Oe[Ao]-Dt;for(let Ko=0;Ko<Sn.length;Ko++)ja[$o++]=$r+Sn[Ko];ln[Xe]=Math.fround(jo/65535),We[Xe]=$o;let Ka=de[se[Ao]];for(let Ko=0;Ko<Ka.length;Ko++)ja[fn++]=$r+Ka[Ko];vt[Xe]=fn}let{min:Ur,max:ei}=wt(pe,ve);for(let Xe=0;Xe<3;Xe++)Ur[Xe]-=ae[Xe],ei[Xe]+=ae[Xe];Bt.push({vA:Dt,vB:Ct,index:ja,min:Ur,max:ei,lodR1:ln,lodEnd:We,slimEnd:vt,whole:Yt,cells:bt}),pe=ve}await bn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/Wt.length})}Y.removeFromParent(),ee.dispose(),Ce.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${pt+" of "+U+(ke?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${Bt.length} sub-chunks (uint16) expanded in ${(performance.now()-F).toFixed(0)} ms`),s.updateWorldMatrix(!0,!1);let vo=new Q;s.matrixWorld.decompose(new Q,new xo,vo),L.vertexColors=!0,L.needsUpdate=!0,Pa(L,"blade",!0,vo.toArray(),!0,!0,!0);let Uo=[];Bt.forEach((fe,Ue)=>{let qe=new Qe;for(let[ae,ce]of Object.entries(ht))qe.setAttribute(ae,ot(ce,fe.vA,fe.vB));Ht&&Ht.paint(qe,fe.vA,fe.vB),qe.setIndex(new be(fe.index,1)),fe.index=null;let G=new lt;G.min.set(...fe.min).divide(s.scale),G.max.set(...fe.max).divide(s.scale),qe.boundingBox=G,qe.boundingSphere=G.getBoundingSphere(new Mo),qe.userData=W.userData;let I;Ue===0?(I=s,s.geometry=qe):(I=new He(qe,s.material),I.name=s.name+"_c"+Ue,I.userData=s.userData,I.castShadow=s.castShadow,I.receiveShadow=s.receiveShadow,s.parent.add(I),I.position.copy(s.position),I.quaternion.copy(s.quaternion),I.scale.copy(s.scale),Is.push(I)),Uo.push(I),or.push({mesh:I,c:fe})}),W.dispose(),console.info(`blades: ${Uo.length} frustum-culled sub-chunks`),s.userData.keepPainted=!0,s.userData.shadowRole={material:E?.name,cast:!1,receive:!0,response:"meadow"};return}if(s.name===ue.nodes.meadowTable||s.parent?.name===ue.nodes.meadowTable){s.visible=!1;return}if(R){s.updateWorldMatrix(!0,!1);let Y=new Q;s.matrixWorld.decompose(new Q,new xo,Y);let ee=await tu(s,bn);if(ee){if(L.map=null,L.transparent=!1,Pa(L,"petal",!0,Y.toArray(),!1,!0),A0){let J=s.geometry.attributes._flower_root;A0.attach(s,O=>{let K=Math.sin(J.getX(O)*12.9898+J.getZ(O)*78.233)*43758.5453;return K-Math.floor(K)})}s.castShadow=!1;let W=eu(s,ee,!!A0);W&&(Us.push(W),Is.push(...W.meshes)),ye&&Wo.push(s,...W?.meshes||[])}else L.alphaTest=.5,L.forceSinglePass=!0}else if(s.parent&&s.parent.name===ue.nodes.island&&S&&!R){if(Jt){let Y=Ef(s,n,Vr.island,xr.level.value);Co(Y.material,gt,at,Ot,{leafy:!0,low:!0}),Me.add(Y),mo.push(Y)}ut&&ut.sampleGround(s),No.grid||setTimeout(()=>{No.grid||Bg(s)},1500)}else if(s.name===ue.nodes.tree||_){Xt.init(qn.box),jl.push(s),No.trunk={x:ts[0]+.2,z:ts[2]+.03,r:up,top:Xt.base+.55*Xt.height};let Y=j0(s.geometry);Pa(L,"tree",!1,[1,1,1],!1,!1,!1,Y);let ee=new Za({depthPacking:Xa,side:Ze});Pa(ee,"tree",!1,[1,1,1],!1,!1,!1,Y),ee.customProgramCacheKey=()=>"wood-depth-v755";{let W=L.onBeforeCompile;L.onBeforeCompile=J=>{W(J),J.uniforms.uBarkFlat=qg,J.vertexShader=Fg+J.vertexShader.replace("#include <project_vertex>",Ng+"#include <project_vertex>"),J.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+J.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}s.customDepthMaterial=ee}else if(A){jl.push(s);let Y=j0(s.geometry);Pa(L,"tree",es(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Y),D&&B&&Og(S);let ee=L.onBeforeCompile;if(L.onBeforeCompile=W=>{if(ee&&ee(W),D){W.uniforms.uOilSun=gt,W.uniforms.uOilLive=Ot,W.uniforms.uCanopyC=S0.centers,W.uniforms.uCanopyR=S0.radii,W.uniforms.uCanopyRight=S0.right,W.uniforms.uCanopyDepth=S0.depth;let J=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,O=ye?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",K=`uniform vec3 uOilSun; uniform float uOilLive;
`+(O&&O+J+ws),N=es(s.geometry,"_leaf_seed");W.vertexShader=K+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+W.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${es(s.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${N?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${O&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),W.fragmentShader=fo+(O&&O+`varying float vShade;
`||J)+Ju+`const float NEAR_LEVEL=${(ye?vc.phone:vc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+W.fragmentShader.replace("#include <map_fragment>",ih).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}W.fragmentShader=W.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},D){let W=new Za({depthPacking:Xa,map:S,alphaTest:.5,side:Ze});Pa(W,"tree",es(s.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,Y);let J=W.onBeforeCompile;W.onBeforeCompile=O=>{J(O),O.fragmentShader=O.fragmentShader.replace("#include <map_fragment>",ih)},W.customProgramCacheKey=()=>"leaf-depth-v223-"+s.name,s.customDepthMaterial=W}L.customProgramCacheKey=()=>"treecards-"+s.name,console.log(`tree cards: ${s.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Xt.height.toFixed(1)} m x ${Xt.uWidth.value.toFixed(1)} m`)}else s.name.includes(ue.substrings.clothes)&&(s.userData.shadowDynamic=!0,du(L),rt.pending=s);let re=T&&!S&&!X&&!(E?.name||"").startsWith(ue.prefixes.housePart)||R,te=s.userData.uniformPlaster||P||V||Z||X||A||re;ye&&s.parent?.name===ue.nodes.island&&(L.defines={...L.defines,EASED:1}),te||Co(L,gt,at,Ot,{wind:s.name===ue.nodes.tree||_,turf:s.parent?.name===ue.nodes.island,glass:!!E?.name?.startsWith(ue.prefixes.houseWindow),roof:E?.name===ue.materials.roofPaint1||E?.name===ue.materials.roofPaint2,bark:_,soft:s.name.includes(ue.substrings.clothes),stiff:ye&&s.name.includes(ue.substrings.clothes),skim:E?.name===ue.materials.boat||E?.name===ue.materials.pier,trim:E?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Q(...Kc.center),ground:s.parent?.name===ue.nodes.island?Jt:null,bank:{level:xr.level,time:It.t}}),s.userData.keepPainted=!0,s.userData.shadowRole={material:E?.name,cast:s.castShadow,receive:s.receiveShadow,response:A?"translucent canopy":re?"meadow":te?"authored sun/fill":"shared sun/fill"};let q=s.geometry.userData.lod&&i.get(s.geometry.userData.lod.id),ne=s.userData.uniformPlaster?"walls":E?.name===ue.materials.roofPaint1?"roof":null;if(ne){r[ne]=s;let Y=s.geometry.attributes.position;for(let ee of new Set([s.geometry.index,q?.near,q?.far]))ee?.array&&Ff(ee.array,W=>Y.getZ(W)+3.52)}Wf(r.roof,r.walls),E?.name===ue.materials.ground&&L.side===Ze&&(L.side=l1,L.shadowSide=Ze,Nf(s,L,Fe)),q&&Gn?q.near?s.userData.lodPending={near:q.near,far:q.far||null}:q.far&&(s.userData.lod={near:s.geometry.index,far:q.far,on:"near"},Gn.add(s)):wn&&!q&&!re&&!A&&!R&&s.geometry.index&&s.geometry.index.count>=zl*3&&wn.push(s),Fa&&!re&&!A&&!R&&s.geometry.index&&s.geometry.index.count>=zl*3&&Fa.push(s)},d=await Ch;d&&await Fo.ready,qn=d&&sf(af(Fo,d),{keep:ye?Ua.keep:1,phone:ye});let u=[];t.traverse(s=>{s.isMesh&&u.push(s)});let h=[],c=performance.now();for(let s=0;s<u.length;s++){let z=u[s];performance.now()-c>4&&(Ut({type:"stage",stage:"building",frac:s/u.length}),await Vn(),c=performance.now()),$l=performance.now();let E=performance.now();await l(z),je&&h.push([z.name,Math.round(performance.now()-E)])}je&&(Ce.visits=h.sort((s,z)=>z[1]-s[1]).slice(0,8)),Ce.visited=performance.now(),Me.add(t),mo.push(t),Re.doors=(()=>{let s=t.getObjectByName(ue.nodes.house);return s?Zn.map(z=>s.localToWorld(new Q(...z.at))):[]})(),o&&(Re.view=Ip(o,mt)),Re.door=Re.doors[0]||null;{let s=t.getObjectByName(ue.nodes.house);if(s){s.updateWorldMatrix(!0,!1);let z=s.matrixWorld.clone().invert(),E=new Q;Or.setKeepOut((S,T)=>(E.set(S,s.matrixWorld.elements[13],T).applyMatrix4(z),E.x>-5.3&&E.x<8.32&&E.z>-8.18&&E.z<1.16))}}let m,f=!1;Re.prefetch=()=>{if(f||De.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let s=Zf(Ca);Ca&&Pl().catch(()=>{}),m=caches.open("isola-world").then(async z=>{if(await z.match(s))return null;let E=await fetch(s,{priority:"low"});if(!E.ok)return null;let S=0,T=Ca?1972072:1909312,B=await(E.body&&typeof TransformStream=="function"?new Response(E.body.pipeThrough(new TransformStream({transform(D,H){S+=D.byteLength,Re.state==="loading"&&(Re.progress=Math.max(Re.progress||0,.55*Math.min(S/T,1))),H.enqueue(D)}}))):E).blob();return B.size!==(Ca?1972072:1909312)?null:(z.put(s,new Response(B)).catch(()=>{}),B)}).catch(()=>null),m.then(()=>setTimeout(()=>{m=null},15e3))},Re.load=async()=>{if(Re.state!=="idle"||De.has("nohouse"))return;Re.state="loading",Re.t0=performance.now();let s=Re.T={};Re.progress=0;let z=m;m=null;let E,S=js;try{E=Xg();let T=import("./interior-TSTX6ZUW.js");if(T.catch(()=>{}),Ca){let B=new(await Pl()).KTX2Loader().setWorkerLimit(Ys).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Se);S=new fi().setMeshoptDecoder(Fo).setKTX2Loader(B)}let{loadInterior:_}=await T;await _({approaching:z,yieldTask:Vn,THREE:Fe,scene:Me,loader:S,phone:Ca,still:Qt,levelsWorker:De.has("nolevels")?null:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,onProgress:B=>{Re.T===s&&Re.state==="loading"&&(Re.progress=Math.max(Re.progress,B))},root:t,collide:No,memoryTier:ye,marks:s,lookat:Jl,pose:De.get("interior"),renderer:Se,camera:ge,fly:po,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:Vs,names:ue}}),Re.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Re.t0)} ms`),Re.pending&&(Mn().show("100%",null),window.HOUSE_WALK.enter())}catch(T){Re.state="failed",Mn().hide(),console.error("the house failed to load",T)}finally{Re.pending&&(Re.pending=!1,Io.releaseMovement()),E?.(),S!==js&&S.ktx2Loader.dispose()}},(De.has("interior")||je&&De.has("scroll"))&&Re.load();let p=()=>{--Ul===0&&Fo.useWorkers?.(0),Ks&&Ks.dispose()},x=async()=>{let s=E=>Ut({type:"stage",stage:"warming",frac:E}),z;for(let E=0;E<2;E++)try{s(.035),z=await(M0||(Oa||Gh()).then(S=>fh(S,Ys)));break}catch(S){console.warn("meadow load",S),await Promise.allSettled([xi(wh),xi(bh)])}finally{M0=Oa=null}if(p(),!z){B2("The meadow could not load.");return}{s(.09);let E=z.scene;z=null,E.userData.terrainProfile!==Ia.version&&console.warn("meadow: terrain profile "+E.userData.terrainProfile+" vs the core's "+Ia.version);let S=[];E.traverse(T=>{T.isMesh&&S.push(T)});for(let T of S)await bn(),await l(T);if(s(.19),ut&&ut.clearMeadow(E,Lf),na(E,new Set),or.length&&!De.has("capture")){E.updateMatrixWorld(!0);let T=or[0].mesh,_=Hf().filter(B=>B!==T.material).map(B=>If(T,B));await tc(Fe,Se,Me,E,_,"meadow",null,B=>s(.19+.19*B)).catch(B=>console.warn("meadow staging",B)),Yf(E)}Me.add(E),mo.push(E),Ce.meadowReady=performance.now(),Jf().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let s=null,z=null;if(t.traverse(S=>{S.isMesh&&S.userData.treeBark&&(s=S),S.isMesh&&S.userData.treeCards&&(z=S)}),z&&qn){let S=tf(z.geometry,"_leaf_seed");Ua.attach(z,T=>S.getX(T),!0)}s&&qn&&(s.userData.lod={near:s.geometry.index,far:qn.far,on:"near"},vr.add(s));let E=s&&await Ig;if(E&&(await Fo.ready,ch=rf(s,nf(Fo,E),ye)),s&&!s.castShadow){let S=yu(s.geometry.attributes.position,[31.38,of+.5,-3.01],10.5);S&&(Me.add(S),Wo.push(S))}}Ce.twigs=performance.now(),await Vn();let v=ef(t,ue);if(v){if(Eo.has("warp"))for(let s of v.spots)s.add(Oh(s,Vs));_l("setRoof",v.spots,v.yaw)}t.traverse(s=>{s.isMesh&&s.material?.name===ue.materials.chimneyFlue&&s.material.color.setHex(1971729)});{let s=t.getObjectByName(ue.nodes.house),z=null;if(t.traverse(E=>{E.isMesh&&E.material?.name===ue.materials.doorStep&&(z=E)}),s){s.updateWorldMatrix(!0,!1);let E,S,T=[];s.traverse(X=>{X.material?.name?.startsWith(ue.prefixes.houseWindow)&&X.geometry.attributes.position.count===4&&T.push(X),X.material?.name===ue.materials.houseRearDoor&&(E=X),X.material?.name===ue.materials.housePaintRetint&&(S=X)}),p2(t,ue,s);let _=lu(),B=b0=fu(),D=new jr().setFromMatrix4(s.matrixWorld).invert();for(let X of[_,B])Fi(X.material,gt,at,fo,Ot,null,X===B),X.userData.houseWarp=!0,X.castShadow=!0,X.userData.keepPainted=!0,s.add(X),vr.add(X);_.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,_.geometry.boundingSphere.radius+=.09,_.customDepthMaterial=new Za({depthPacking:Xa,side:Ze});for(let X of[_.material,_.customDepthMaterial])Hd(X,Kt,It.t,D);let H=X=>Co(X,gt,at,Ot);dm(Fe,H,s,T,!0);{let X=s.getObjectByName("window_beads");X&&zs(X.geometry)}[S,E].forEach((X,re)=>{if(X)for(let te of bm(X,Zn[re],H,s))Vl?.add(te)});let{w:A,d:R}=kn,L=s.localToWorld(new Q(kn.x,0,kn.z)),C=new Q(1,0,0).transformDirection(s.matrixWorld),P=new Q(0,0,1).transformDirection(s.matrixWorld),V=new Le(C.x,C.z).normalize();nn.c.value.set(L.x,L.z,V.x,V.y),nn.half.value.set(A/2+.06,R/2+.06),Jt&&(Jt.uniforms.uStoneFrame.value.copy(nn.c.value),Jt.uniforms.uStoneHalf.value.set(A/2,R/2));let Z=s.localToWorld(new Q((mt.x[0]+mt.x[1])/2,0,(mt.z[0]+mt.z[1])/2));nn.hc.value.set(Z.x,Z.z,V.x,V.y),nn.hh.value.set((mt.x[1]-mt.x[0])/2-.42,(mt.z[1]-mt.z[0])/2-.42),Jt&&(Jt.uniforms.uHomeFrame.value.copy(nn.hc.value),Jt.uniforms.uHomeHalf.value.copy(nn.hh.value)),z&&Lm({planks:z,house:s,slab:{w:A,d:R,at:L,x:C,z:P},light:X=>Fi(X,gt,at,fo,Ot),rear:Zn.find(X=>X.tint&&X.frame===ue.materials.doorStep)})}}je&&console.info("shadow audit "+JSON.stringify(Is.map(s=>({name:s.name,...s.userData.shadowRole,movingDepth:!!s.customDepthMaterial}))));{let s=t.getObjectByName(ue.nodes.island),z=new lt().setFromObject(s||t);Kt.init(z)}if(window.S=Me,window.RENDERER=Se,window.CAM=ge,window.CTRL=Ql,window.PHYS={Wind:Va,Grass:Kt,Tree:Xt,Cloth:rt,Part:B0},jh(!0),Ce.halve0=performance.now(),ye){let s=[];oc(Me,z=>s.push(z),qr);for(let z of s)hi(z,1024)&&await bn()}Ce.halve=performance.now();let k=wn&&wn.length?Zp(Me,wn):[],M=Fa&&Fa.length?Jp(Fa):null,y=s=>!!s.material?.name?.includes(ue.substrings.bark),g=s=>!!s.userData.sashRanges||(s.name===ue.nodes.island||s.parent?.name===ue.nodes.island)&&!s.userData.lod?.far||!!s.geometry.attributes._leaf_pivot||!!s.geometry.attributes._root3q||s===rt.mesh||s===rt.pending;if(Gn&&$n&&!De.has("fulldetail")){qs=Tl(Rl(Me,1500,g));for(let{o:s}of qs)(y(s)||s.name===ue.nodes.island||s.parent?.name===ue.nodes.island)&&(s.userData.keepThin=0)}Il=Cf(Is,ue),ql=[...Il,...Us.flatMap(s=>s.meshes).map(s=>({mesh:s,drift:.95}))],b0&&(b0.geometry.computeBoundingBox(),ql.push({mesh:b0,drift:.35}));{let s=t.getObjectByName(ue.nodes.house);s&&(s.updateWorldMatrix(!0,!1),$s=rs(s.matrixWorld))}Me.traverse(s=>{let z=Ds(s,ue);z&&Qt.add(s,z)});let b=na(Me,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry,...k.map(s=>s.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Ce.release=performance.now(),Eo.has("warp")){let s=Vs,z={uHB0:{value:s.min.clone()},uHB1:{value:s.max.clone()}},E=T=>{Object.assign(T.uniforms,z);let _=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${_?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},S=T=>{if(T.userData.warped)return;T.userData.warped=!0;let _=T.onBeforeCompile,B=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(D,H)=>{_&&_(D,H),E(D)},T.customProgramCacheKey=()=>B()+"-warp",T.needsUpdate=!0};Me.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let _ of Array.isArray(T.material)?T.material:[T.material])S(_);T.castShadow&&(T.customDepthMaterial?S(T.customDepthMaterial):(T.customDepthMaterial=new Za({depthPacking:Xa}),S(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let w=ch;if(w&&(Me.add(w),mo.push(w),Qt.add(w,1),vr.add(w)),Jt&&Eo.has("grass")){let s=Zd(At,Kt,n,ut?.footprint,Vr.island);Co(s.material,gt,at,Ot,{leafy:!0}),Me.add(s),mo.push(s),Qt.add(s,Ds(s,ue));{let S=Jd(At,Kt,(T,_,B)=>oa(T,_,n,ut?.footprint)<B,ye);Co(S.material,gt,at,Ot,{turf:!0}),Me.add(S),mo.push(S),Qt.add(S,.2),Wo.push(S)}if(De.get("turf")!=="0"){let S=Jt.uniforms.uGroundBox.value;Na=F2(ye?"phone":"desk",{...Jt.uniforms,...B0.uniforms,uGardenBrush:Yo(),uTurfSun:gt,uWt:It.t,uWindMean:It.spd,uGustDir:It.gust,uGrassLean:Kt.uLean,uGrassFlut:Kt.uFlut,uGrassTex:Kt.uTex,uGrassMin:Kt.uMin,uGrassSize:Kt.uSize,uShMatrix:at.matrix,uShMap:at.map,uShSize:at.size,uShOn:at.on,uShLite:at.lite},W2(S,At,(T,_)=>oa(T,_,n,ut?.footprint)),S),Me.add(Na.group),mo.push(Na.group),je&&(window.TURF=Na)}let z=n&&tm(At,Kt,n,ye,!0,O1.map(S=>S.foot));z&&(Co(z.material,gt,at,Ot,{turf:!0}),Me.add(z),mo.push(z),_0.add(z),Qt.add(z,Ds(z,ue)));let E=ut&&rm((S,T)=>ut?.ground(S,T)??At(S,T),Kt,ye);E&&(Co(E.material,gt,at,Ot,{turf:!0}),Me.add(E),mo.push(E),_0.add(E),Qt.add(E,Ds(E,ue)),ye&&Wo.push(E));{let S=_m(At,xr.level.value,(T,_,B)=>oa(T,_,n,ut?.footprint)<B,ye,ut?.SEAT);Co(S.material,gt,at,Ot),Me.add(S),mo.push(S),Qt.add(S,.05),ye&&Wo.push(S)}{let S=Vu(At,{level:xr.level,time:It.t},ye);Co(S.material,gt,at,Ot,{leafy:!0}),Me.add(S),mo.push(S),S.userData.lod={near:S.geometry.index,far:new be(new S.geometry.index.array.constructor(0),1),on:"near"},R0.add(S),Wo.push(S);let T=Uu(At,{level:xr.level},ye);T.userData.lod={near:T.geometry.index,far:S.userData.lod.far,on:"near"},Me.add(T),mo.push(T),R0.add(T),Wo.push(T)}}(async()=>{Ut({type:"stage",stage:"warming"});let s=Promise.resolve(null);ut&&(s=ut.build().catch(A=>(console.error("station failed",A),null)));try{await x()}catch(A){console.error("meadow",A),On("The meadow could not load.");return}let z=await s;ut&&z&&(vr.add(ut.picnic),vr.add(ut.seat)),await Vn(),vr.update(ge),_0.update(ge),R0.update(ge);let E=Uf(Fe,Me,ge,{hides:$s?.from(ge.position)?(A,R)=>!R.userData.houseWarp&&$s.hides(A):null,boxes:A=>Qt.boxesNow(A)});try{await ro.prepare(Me,ge,E.now,$f(Se,Me,Ir.light))}catch(A){console.warn("compileAsync",A)}Ce.compiled=performance.now();let S=[];if(oc(Me,A=>{!A.isDataTexture&&!A.isVideoTexture&&!A.isCubeTexture&&A.version&&A.image?.width&&A.image?.height&&A.image.complete!==!1&&S.push(A)}),await Gf(Se,S,A=>Ut({type:"stage",stage:"warming",frac:.415+.15*A})),Ce.uploaded=performance.now(),Ce.programs=await Kf(Se,Vn),Ce.bindings=performance.now(),!De.has("capture")){let A=u.filter(R=>R.visible&&!R.isSkinnedMesh&&!R.geometry.userData.dynamic&&!Array.isArray(R.material)&&R.geometry.attributes.position?.count>=16e3);if(A.length){let R=L=>Ut({type:"stage",stage:"warming",frac:.565+.185*L});await tc(Fe,Se,Me,new Lo,A,"island",null,R).catch(L=>console.warn("island staging",L))}}Ce.staged=performance.now(),Ut({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(A=>requestAnimationFrame(A));let T=performance.now();F0(),Ce.warm=[Math.round(performance.now()-T)],Ut({type:"stage",stage:"warming",frac:.94});let _=Vf(Se.getContext());if(rt.pending){let A=rt.pending;await rt.prepare(A,Vn),rt.pending=null;let R=gu(C=>Co(C,gt,at,Ot));if(await ro.prepare(Me,ge,[R]),Me.add(R),mo.push(R),vr.add(R),ye&&(R.castShadow=!1,Wo.push(R)),!A.castShadow){let C=wu(rt);C&&(Me.add(C),Wo.push(C))}let L=A.userData.lodPending;if(L&&Gn){A.userData.lodPending=null;for(let C of["near","far"])L[C]&&(L[C]=rt.line.thin(L[C]));A.userData.lod={near:L.near,far:L.far,on:"near"},A.geometry.setIndex(L.near),Gn.add(A)}}await _,Ut({type:"stage",stage:"warming",frac:1}),await Vn(),Ce.warmed=performance.now(),nc(Me,Se,qr),setTimeout(()=>nc(Me,Se,qr),15e3),Ce.ready=performance.now(),je&&De.has("brush")&&Gr.enter(),setTimeout(()=>jf(Se,E.later,A=>ro.prepareOne(A,Me,ge)).then(A=>{Ce.allPrograms=[A,performance.now()]},A=>console.warn("later shaders",A)).then(()=>zu(Se,Go?512:1024)).then(()=>Tu(Se,Go?512:1024)).catch(A=>console.warn("the close tiles",A)),250),!De.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let A=document.querySelector("meta[name=rooms]")?.getAttribute("content");A&&!De.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:A,fetchPriority:"low"}))},4e3),ut&&ut.layout&&_l("setCamp",ut.SEAT,ut.layout),Dg(),ut&&z&&import("./host-5ESM5XUP.js").then(({createSeat:A})=>{Pt=A({renderer:Se,camera:ge,scene:Me,station:ut,sea:qo,pano:an.panoTex,warm:R=>ro.prepare(Me,ge,R),lens:(R,L,C)=>{I0.hold=1-R,ge.near=1.5+(C-1.5)*R,ge.fov=po.fov0+(L-po.fov0)*R,Qs()},onChange:R=>{Or.setQuiet(R),R?Io.releaseMovement():Io.syncFromCamera()}}),je&&(window.FISHSEAT=Pt),Pt&&De.get("fish")==="seat"&&Pt.sit()}).catch(A=>console.warn("the fishing seat did not load",A)),ut&&je&&(window.STATION=ut);let B=(A,R)=>Math.round(Ce[R]-Ce[A]);console.info(`load: fetch ${B("t0","fetched")} ms, parse ${B("fetched","parsed")} ms, build ${B("parsed","visited")} ms, finish ${B("visited","ready")} ms (warm-up included)`),window.T_LOAD=Ce;let D=document.getElementById("loading");if(D.style.opacity=0,setTimeout(()=>D.remove(),700),Ut({type:"ready"}),Uh.ready(),Gn&&!De.has("fulldetail")&&c2(Me),N0.ready(),je&&De.get("off")){let A=new Set(De.get("off").split(","));if(A.has("post")&&$h(!1),A.has("mirror")&&(nt.noMirror=!0),A.has("shadow")&&(Se.shadowMap.enabled=!1),A.has("meadow"))for(let{mesh:R}of or)R.visible=!1;A.has("tree")&&Me.traverse(R=>{R.isMesh&&R.geometry.attributes._tree_id&&(R.visible=!1)}),A.has("water")&&qo&&(qo.visible=!1),console.info("off: "+[...A].join(", "))}if(import("./fish-body-ND5HQXTE.js").then(({fishGeometry:A})=>Or.leap.setBody(A())).catch(A=>console.warn("the fish did not load; none leaps",A)),M){for(let A of M)Qt.has(A.o)&&(A.corners=A.positions.slice());Ce.lightenPending=!0,eh(M,{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Wg,moving:[rt.mesh,rt.pending]}}).then(A=>{Ce.mirrorFar=A;for(let R of M)R.o.userData.lod&&Gl.add(R.o),R.corners&&(Qt.levelsOf(R.o,R.corners),R.corners=null);console.info("mirror levels (desktop): "+A.map(R=>`${R[0]} ${R[1]} -> ${R[2]}`).join("; ")+` in ${A[0]?A[0][3]:0} ms`)},A=>console.warn("mirror levels failed; the mirror keeps every triangle",A)).finally(()=>{Ce.lightenPending=!1})}let H=()=>{if(!qs)return;let A=Rl(Me,1500,L=>g(L)||qs.some(C=>C.o===L)).filter(L=>L.geometry.attributes.position.array),R=rt.mesh?.userData.lod?[rt.mesh]:[];th([...qs,...Tl([...A,...R])],{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,each:L=>{L.o.userData.lod.fine&&Vl.add(L.o),Qt.has(L.o)&&Qt.levelsOf(L.o,L.positions)}}).then(L=>{Ce.eyeLevels=L,console.info("eye levels (phone): "+L.map(C=>C.join(" ")).join("; ")+` in ${L.ms} ms`)},L=>console.warn("no eye levels; the near ones stay",L))};if(wn?.length||H(),wn&&wn.length){Ce.lightenPending=!0;let A=(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry;Qp(wn,k,{workerUrl:new URL("./simplify-worker.js?v="+Oo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([A])}).then(R=>{Ce.lightened=R;for(let L of wn)L.userData.lod&&(Gn.add(L),Qt.levelsOf(L));console.info("lightened (phone): "+R.map(L=>`${L[0]} ${L[1]} -> ${L[2]} near / ${L[3]} far tris`).join("; ")+` in ${R[0]?R[0][4]:0} ms`)},R=>{console.warn("lightening failed; the phone keeps every triangle",R),na(Me,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry]))}).finally(()=>{Ce.lightenPending=!1,Ce.lighten=performance.now(),H()})}if(rn.readyAt||(rn.readyAt=performance.now()),ye){let A=new so,R=new Pe,L=new Mo;rt.seen=()=>{let C=rt.mesh;return!C||C.castShadow||!C.visible?!!C&&C.castShadow:(C.geometry.boundingSphere||C.geometry.computeBoundingSphere(),L.copy(C.geometry.boundingSphere).applyMatrix4(C.matrixWorld),L.radius+=1,R.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),A.setFromProjectionMatrix(R),A.intersectsSphere(L))}}De.get("tier")==="phone"&&sn.wholeLadder()})()},e=>{xi(Cl),console.error("island_world.glb failed to parse",e),On("The island could not load.")});var Vh=!0,ro=vp({renderer:Se,samples:je&&+De.get("msaa")||(ye&&!Yl?4:2),halfKuwahara:!1});Mh=!0;qf(ro.target);je&&(window.POST=ro);var Uh=lp({renderer:Se,scene:Me,extraTextures:qr,build:Oo,overlay:De.has("stats"),tier:()=>({memory:ye,touch:document.body.classList.contains("touch"),applied:rn.applied,ladderOn:rn.on}),load:()=>Ce,targets:()=>{let e=Se.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...ro.targets()),qo){let o=qo.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return Ir.light&&Ir.light.shadow.map&&t.push({name:"shadow",w:Ir.light.shadow.mapSize.x,h:Ir.light.shadow.mapSize.y,bpp:8}),H0.cache&&t.push({name:"shadow cache",w:H0.cache.width,h:H0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(It.on=!1);Ah();function $h(e){Vh=e}var{SUN:Ir,placeSun:Zg,setLiveLight:jh,updateShadowMapSize:Qg,updateShadowUniforms:Jg}=Tp({scene:Me,oilSun:gt,plasterLive:Ot,visibleSunOn:Zl,shadow:at,knobs:nt}),H0=Rp({renderer:Se,light:Ir.light,knobs:nt});je&&(window.SHADOW_CACHE=H0);{let e=Se.shadowMap,t=e.render,o=Xt,n=new Le,r=o.uBranch.value.map(()=>new Le);e.render=function(...i){if(!(ye&&nt.shadowHold&&nt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,i);let a=o.uFlutter.value,l=[ct.heave.value,ct.roll.value,ct.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),o.uFlutter.value=0,ct.heave.value=ct.roll.value=ct.pitch.value=0;try{return t.apply(this,i)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,u)=>d.copy(r[u])),o.uFlutter.value=a,[ct.heave.value,ct.roll.value,ct.pitch.value]=l}}}if(je){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Q,MathUtils:Xo,camera:ge,FLY:po,setCamMode:_h,restoreHero:e1,LOOKAT:Jl,HOME_DROP:kh,postMat:ro.material,Wind:Va,WIND:It,placeSun:Zg,HORIZON:I0,applyHorizon:Qs,COLLIDE:No,groundY:At,windowVariants:Ki,TERRAIN_PROFILE:Ia,setPainterly:$h,setLiveLight:jh,VISIBLE_SUN:Zs,BUILD:Oo})}var e4=document.getElementById("fps"),E0=0,Bl=performance.now(),Nr=performance.now(),Fr=0,Gs=0,Wa=Go;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Nr=performance.now()},{passive:!0});var uh=0,z0=performance.now(),Dl=new Q;function Kh(){if(!Re.door||Re.state==="ready"||Re.pending||De.has("nohouse"))return;ge.getWorldDirection(Dl);let e=!1;for(let t of Re.doors){let o=t.x-ge.position.x,n=t.z-ge.position.z,r=Math.hypot(o,n);r>30||Math.abs(ge.position.y-t.y)>3||(Re.state==="idle"&&r<20&&Re.prefetch(),r<4.5&&o*Dl.x+n*Dl.z>.35*r&&(e=!0))}Re.byDoor=e,e?Mn().show(Re.state==="failed"?"try again":F1.in,()=>{po.on||_h("fly"),Io.releaseMovement(),Re.pending=!0,Mn().show("0%",null),Re.state==="failed"&&(Re.state="idle"),Re.load()}):Mn().hide()}var k0=Xf(Se.getContext()),dh={position:new Q,rotation:new xo,projection:new Pe,w:0,h:0,remember(){this.position.copy(ge.position),this.rotation.copy(ge.quaternion),this.projection.copy(ge.projectionMatrix),this.w=Se.domElement.width,this.h=Se.domElement.height},unchanged(){return this.w===Se.domElement.width&&this.h===Se.domElement.height&&this.position.distanceToSquared(ge.position)<1e-8&&1-Math.abs(this.rotation.dot(ge.quaternion))<1e-10&&this.projection.equals(ge.projectionMatrix)}};Se.setAnimationLoop(e=>{if(!Ce.ready)return;let t=window.SCROLL;if(t?.busy&&!t.open&&(Nr=performance.now(),t.inside)){Gs=Fr=0,z0=Nr,t.frame(e);return}let o=k0.ready(),n=performance.now(),r=Re.pending&&Re.state==="loading";if(r&&(Mn().show(Math.min(99,Math.round(100*Re.progress))+"%",null),(!o||!sn.resizePending)&&dh.unchanged()&&(k0.slow||Re.view?.covered(ge)))){Gs=Fr=0,z0=n;return}(Io.active()||qa?.busy||Gr.busy||Pt&&Pt.moving)&&(Nr=n);let i=!(Pt&&Pt.busy)&&n-Nr>(Wa?2e4:2e3),a=nt.dragFps!==!1&&n-Nr<400,d=i&&window.HOUSE_WALK?.cat?.inAction()?Wa?1e3/30:1e3/60:Wa?1e3/20:1e3/30,u=r?1e3/12:i?d:Wa&&!a?1e3/30:0;if(je&&(window.__rest={idle:i,minInterval:u,sinceInput:Math.round(n-Nr),touch:Wa}),e>0||(e=n),u||(Fr=0),u){if(e<Fr-4)return;Fr=e-Fr>u?e+u:Fr+u}let h=performance.now(),c=Gs?e-Gs:h-z0;Gs=e;let m=c/1e3,f=Math.min(m,i?1/15:1/30),p=Math.min(m,.1);if(rn.on&&rn.readyAt&&h-rn.readyAt>3e3&&!i&&!r&&sn.tierStep(c,h,Wa?40:20),rn.readyAt&&Uh.frame(c),z0=h,Gr.active){It.on&&(Va.step(f),rt.step(f)),Gr.held||Ol(p),o&&(E0++,F0(e));return}It.on&&(uh+=f,Va.step(f),Kt.step(f),Xt.step(f),rt.step(f)),It.t.value=uh,an.update(p),Or.update(p),D0?.update(p),o&&Xh(),Pt&&Pt.busy?Pt.tick(p):(po.on?Ol(p):Hh(p),Kh(),ho.tick(p)),qa?.tick(p),B0.update(ge.position,h/1e3),h-Bl>=500&&(e4.textContent=`${Math.round(E0*1e3/(h-Bl))} fps \xB7 wind ${Va.U.toFixed(1)} m/s`,E0=0,Bl=h),!po.on&&!(Pt&&Pt.busy)&&(Ql.update(),Lh(null)),Pt&&Pt.near(ge.position),Pg(),o&&(E0++,F0(e),t?.busy&&t.after(f),Re.state==="loading"||Re.state==="idle"&&Re.byDoor?(dh.remember(),k0.submitted()):k0.clear())});var T0=!0,mh=-1,ph=0,Kl=0;function Xh(){sn.resizeForFrame()&&(ge.aspect=innerWidth/innerHeight,po.fov0=Rh(ge.aspect),Pt?.busy||(ge.fov=po.fov0),Qs(),ho.refit())}function F0(e=performance.now()){if(sn.resizePending&&Xh(),Gr.active)return Gr.draw(e);window.HOUSE_WALK?.cat?.advance(e),Kl++;let t=.5*Se.domElement.height*Math.abs(ge.projectionMatrix.elements[5]),o=Ua.update(Math.hypot(ge.position.x-Xt.cx,ge.position.z-Xt.cz),t);if(Ua.main(),ye){A0.update(ge);let l=Gn.update(ge),d=performance.now();(nt.shadowHold&&nt.shadowEveryFrame!==!0?l||Math.abs(o-mh)>.05||d-ph>4e3:nt.shadowEveryFrame!==!1||(Kl&1)===1)&&(T0=!0,mh=o,ph=d),Se.shadowMap.autoUpdate=!1,Se.shadowMap.needsUpdate=T0,T0=!1}vr.update(ge)&&(T0=!0),nt.eyeLevel!==!1&&(Gl||Vl)?.eye(ge,t,nt.eyePx),_0.update(ge),R0.update(ge);for(let l of Us)l.update(ge);Ga&&Ga.updateCamera(ge,xr.level,Pt?.busy,Pt&&ut.SEAT),Qg(),Jg(),Qm(It.t.value),P0.value=nt.lodOff?0:1,nt.mirrorKeep!==void 0&&(a1.value=nt.mirrorKeep),ec(ge,1,P0.value>=.5,nt.lodRangeOff),Na?.update(ge,Se);let n=window.HOUSE_WALK,r=(n?n.byClosedWall:Re.byDoor)&&nt.doorView!==!1&&Re.view,i=nt.roomView!==!1&&n?.windows,a=Pt?.seated&&!ye&&Se.shadowMap.autoUpdate&&nt.bankShadows!==!1&&_p(ge,gt.value,Xt);try{if(a)for(let d of jl)d.castShadow&&(Hl.push(d),d.castShadow=!1);let l=nt.sightLines===!1?null:Il;r&&r.begin(ge,qo,or,Us,l),i&&i.begin(ge,n.doors,Se.shadowMap,mo,qo,or,Us,nt.roomInMirror?null:Wo,nt.roomRanges!==!1,l,Re.view,nt.storeys!==!1?n.storeys:null),nt.turfCut!==!1&&Na?.cut(Eh(ge)),Vh?ro.render(Me,ge,nt):Se.render(Me,ge)}finally{for(;Hl.length;)Hl.pop().castShadow=!0;Ag(),i&&i.end(),r&&r.end()}}window.RENDER_ONCE=F0;je&&(window.BODIES=Qt);window.STEP=e=>{po.on?Ol(e):Hh(e),Kh()};window.HOUSE=Re;vh();
