import{B as Of,D as If,F as qf,H as tc,I as Gf,J as Vf,K as Uf,L as $f,M as jf,N as Kf,O as Xf,Q as ra,R as oc,S as pi,T as nc,a as ui,b as or,c as Z0,d as Tf,e as Q0,f as J0,g as di,h as _f,i as Rf,j as Af,k as Lf,l as Hf,m as ec,n as Cf,o as Bf,p as Df,q as mi,t as Pf,x as Wf,y as Ff,z as Nf}from"./chunk-GPKKNBZ5.js";import{a as li,b as $0,c as cf,d as K0,e as lf,f as Qo,g as En,h as ff,i as uf,j as df,k as mf}from"./chunk-ZH337MNE.js";import{a as ts,b as tf,c as j0,d as os,e as of,f as nf,g as rf,h as af,k as sf}from"./chunk-LLNY3Z6K.js";import{a as pe,b as tt,c as es,d as N1,f as Qn,h as Jn,i as er,j as ea,k as ta,n as Yf,o as Zf,p as hi,q as Qf,r as vi}from"./chunk-GANPGKM7.js";import{a as O1,c as I1,d as ef,e as wf,f as kn,g as X0,h as bf,i as na,j as Sf,k as Mf,m as Ef}from"./chunk-7YZ2OR4G.js";import{b as X1,d as Y1,e as xt,f as Z1,g as Q1,h as fi,i as J1,j as Eo,l as pf,m as hf,q as vf,r as xf,s as gf,t as yf,u as tr,v as zn}from"./chunk-DIPEBKBA.js";import{a as U0,b as Zn,c as mt,d as F1,e as Mn,h as Zo,i as ii}from"./chunk-YSJTXRP3.js";import{a as U1,b as $1,c as j1,e as K1,f as oa,g as Y0,h as zf,i as kf}from"./chunk-IFCXG62J.js";import{a as to,e as Zr}from"./chunk-GY5P4EAL.js";import{a as Qr,b as Jr,c as q1,d as ci,e as G1,f as V1}from"./chunk-QQEILJJI.js";import{A as x1,Aa as b1,B as g1,Ba as $e,C as y1,Ca as Qe,Da as Le,E as Kn,F as ei,Fa as S1,Fb as C1,Ga as Rt,Gb as B1,Ha as oi,Ia as M1,Ja as so,Jb as D1,Ka as Yn,Lb as P1,Ma as E1,Na as ni,Oa as Qa,Ob as W1,Pa as Ho,Qa as z1,Qb as Ne,Ra as k1,Sa as Yr,Ta as T1,Ua as Ja,X as Ya,Ya as ri,Z as Lo,_a as _1,ab as R1,bb as A1,c as i1,ca as ti,d as c1,da as V0,e as l1,fa as Yo,fb as L1,g as Ye,ga as Ae,ha as Kr,i as f1,k as u1,ka as _t,kb as ai,la as Xn,n as d1,na as xo,nb as si,oa as Q,ob as H1,p as m1,pa as lt,qa as Mo,r as p1,ra as w1,s as h1,sa as Pe,t as v1,ua as Xr,v as gr,va as Ze,xa as Et,y as jn,ya as Za,za as Se}from"./chunk-D7VOEODD.js";import"./chunk-WOT6VMZA.js";var aa=[7,17];function Jf(e,t,o=!0){let n=e.geometry,a=n.attributes._flower_root,c=n.index;if(!a||!c)return null;let s=[],l=[],d=new Map,u=n.attributes.position,h=new Q;for(let k=0;k<c.count;k+=3){let E=c.getX(k),y=Math.floor(a.getX(E)/12)*128+Math.floor(a.getZ(E)/12),g=d.get(y);g||(g={box:new lt,indices:[],ordinal:[],far:[],starts:[]},d.set(y,g));let b=t?.get(E);if(b){for(let w=0;w<b.length;w+=3)l.push(k),g.starts.push(k);g.far.push(...b),s.push(...b)}g.ordinal.push(k);for(let w=k;w<k+3;w++){let r=c.getX(w);g.box.expandByPoint(h.fromBufferAttribute(u,r)),g.indices.push(r)}}if(d.size<2)return null;let i=s.length?Uint32Array.from(l):null;i&&n.setIndex(new Se(new c.array.constructor(s),1));let m=e.matrixWorld.getMaxScaleOnAxis(),p=[];for(let[k,E]of d){let y=new Qe;for(let[z,M]of Object.entries(n.attributes))y.setAttribute(z,M);let g=E.indices.length,b=new c.array.constructor(g+E.far.length);b.set(E.indices),b.set(E.far,g),y.setIndex(new Se(b,1)),y.setDrawRange(0,g),y.boundingBox=E.box,y.boundingSphere=E.box.getBoundingSphere(new Mo);let w=E.box.clone().applyMatrix4(e.matrixWorld).getSize(h);y.boundingSphere.radius=(w.length()*.5+.52)/m;let r=new Le(y,e.material);r.name=e.name+"_field_"+k,r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),r.updateMatrix(),r.matrixAutoUpdate=!1,r.customDepthMaterial=e.customDepthMaterial,r.castShadow=e.castShadow,r.receiveShadow=e.receiveShadow,r.renderOrder=e.renderOrder,r.userData=e.userData,e.parent.add(r);let S=E.box.clone().applyMatrix4(e.matrixWorld);p.push({mesh:r,ordinal:Uint32Array.from(E.ordinal),offset:g,region:S,far:E.starts.length?Uint32Array.from(E.starts):null,small:!1})}n.boundingSphere||n.computeBoundingSphere();let f=n.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(k,E){let y=0,g=k.length;for(;y<g;){let b=y+g>>>1;k[b]<E?y=b+1:g=b}return y*3}function v(k){let E=o?n.drawRange.count:1/0,y=k.position.distanceTo(f.center)>f.radius+21;e.visible=y,y&&i&&n.setDrawRange(0,x(i,E));for(let g of p){let{mesh:b,ordinal:w,offset:r,region:S,far:z}=g;if(y){g.small=!!z,b.visible=!1;continue}let M=z?S.distanceToPoint(k.position):0;if(o&&z&&M>aa[0]&&M<aa[1]){let A=z[Math.min(z.length-1,Math.floor(z.length*(M-aa[0])/(aa[1]-aa[0])))],C=x(w,A),B=x(z,A);g.small=!1,b.geometry.setDrawRange(C,r-C+B),b.visible=!0;continue}g.small=z&&M>(o?aa[1]-.01:g.small?15:19);let T=x(g.small?z:w,E);b.geometry.setDrawRange(g.small?r:0,T),b.visible=T!==0}}return{meshes:p.map(k=>k.mesh),update:v}}var ns=2*Math.PI,{sin:Jo,cos:sa}=Math,yr=e=>e-Math.floor(e),ia=e=>Math.min(1,Math.max(0,e));function Xh(e){let t=atob(e),o=new Uint8Array(t.length);for(let c=0;c<t.length;c++)o[c]=t.charCodeAt(c);let n=new Float32Array(o.buffer),a=[];for(let c=0;c<n.length;c+=8)a.push({x:n[c],y:n[c+1],z:n[c+2],n:n[c+3],dx:n[c+4],h:n[c+5],dz:n[c+6],yellow:n[c+7]<0?void 0:n[c+7]>0});return a}async function eu(e,t){let o=e.geometry;if(!o.userData.plants)return!1;let n=new Map,a=Xh(o.userData.plants),c=new Q,s=e.matrixWorld.clone().invert(),l=a.length*86,d=new Float32Array(l*3),u=new Float32Array(l*3),h=new Uint16Array(l*2),i=new Uint16Array(l),m=new Uint8Array(l),p=new Uint8Array(l),f=new Uint8Array(l),x=new Uint32Array(a.length*3*80),v=0,k=0,E=0;function y(b,w,r){x[k++]=b,x[k++]=w,x[k++]=r}for(let b of a){let O=function(xe,Ve,Oe,yt,st,ht,Tt,Lt){let ot=v++;return c.set(xe,Ve,Oe).applyMatrix4(s),d[ot*3]=c.x,d[ot*3+1]=c.y,d[ot*3+2]=c.z,u[ot*3]=w,u[ot*3+1]=r,u[ot*3+2]=S,h[2*ot]=Math.round(65535*ia(ht)),h[2*ot+1]=Math.round(65535*ia(Tt)),i[ot]=Math.round(65535*ia(yt)),m[ot]=st,f[ot]=ne,p[ot]=Math.round(255*ia(Lt/1.5)),ot},G=function(xe,Ve,Oe,yt,st){let ht=O(xe,Ve,Oe,yt,0,0,st,.74);O(xe,Ve,Oe,yt,0,1,st,1.08),W>=0&&(y(W,W+1,ht),y(ht,W+1,ht+1)),(st===0||st===.61||st===.95||st===1)&&P.push(ht),W=ht},ie=function(xe,Ve,Oe,yt,st,ht,Tt,Lt){let ot=sa(xe),qt=Jo(xe),ao=Ve*ot-Oe*qt,Pt=Ve*qt+Oe*ot,wt=ao*oe+yt*ae;return O(J+K*(C*wt-B*Pt),I+K*(yt*oe-ao*ae),Y+K*(B*wt+C*Pt),1,st,ht,Tt,Lt)};E&&!(E%32)&&await t(),E++;let{x:w,y:r,z:S}=b,z=yr(Jo(21.92*w+43.17*S)*31415.926),M=yr(z*23.47),T=yr(z*137.16),A=yr(z*317.13)*ns,C=sa(A),B=Jo(A),L=Jo(1.13*w+.62*S)*Jo(.84*S-.45*w),R=z<.1+.15*Math.max(0,L)?3:z>.96+.1*Math.min(0,L)?4:b.yellow??M>.5?2:1,H=R===4,_=R===2,D=R===3,F=b.n&&b.h/b.n>.13&&b.h/b.n<.65,Z=.62*(F?b.h/b.n:.32+.1*M)*(.96+.28*(T-.42)+.068*L+(H?.19:_?-.04:D?-.08:0)),K=(.046+.018*M)*ia(Z*3.8+.14)*(H?.66:D?.77:_?.87:1),ne=Math.round(255*ia(Z*2.45)),te=F?Math.min(.76,.57*Z/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,q=F?b.dx*te/b.n:.07*C,re=F?b.dz*te/b.n:.07*B,X=(H?.07:.022)+.012*M,J=w+q+C*X,I=r+Z,Y=S+re+B*X,j=v,N=[],P=[];n.set(j,N);let W=-1;for(let xe of[0,.32,.61,.82]){let Ve=xe*xe,Oe=xe*(1.16-.16*xe),yt=H?.028*Ve:X*Ve,st=w+q*Oe+C*yt,ht=r+xe*Z,Tt=S+re*Oe+B*yt;if(G(st,ht,Tt,Ve,xe),xe===0||xe>.7)continue;let Lt=A+(xe<.5?2.56:-.42)+T*.8,ot=sa(Lt),qt=Jo(Lt),ao=(xe<.5?.096:.072)*(.71+.49*M),Pt=(Ue,Ge,U,V)=>O(st+(ot*Ue-qt*Ge)*ao,ht+U*ao,Tt+(qt*Ue+ot*Ge)*ao,Ve,6,.5+Ge*1.98,Ue,V),wt=Pt(0,0,0,.67),Ht=Pt(.51,-.24,.37,.87),vo=Pt(.52,0,.31,1.18),$o=Pt(.55,.22,.4,.74),fe=Pt(1,0,.73+T*.19,1.21);N.push(wt,Ht,fe,wt,fe,$o),y(wt,Ht,vo),y(wt,vo,$o),y(Ht,fe,vo),y(vo,fe,$o)}H&&(G(J-.073*C,I+.002,Y-.073*B,.86,.91),G(J-.046*C,I+.026,Y-.046*B,.96,.95),G(J-.022*C,I+.014,Y-.022*B,.995,.98)),G(J,I,Y,1,1);for(let xe=1;xe<P.length;xe++){let Ve=P[xe-1],Oe=P[xe];N.push(Ve,Ve+1,Oe,Oe,Ve+1,Oe+1)}let ee=H?1.85+.28*M:.108+.5*yr(z*52.1),oe=sa(ee),ae=Jo(ee),de=ie(0,0,0,-.145,7,.5,0,.68),me=v;for(let xe=0;xe<5;xe++)ie(xe*ns/5,.306,0,.066,7,xe/4,1,.89+.19*Jo(xe*3+A));for(let xe=0;xe<5;xe++)y(de,me+xe,me+(xe+1)%5);let be=H||_||D?5:8,ke=H?1.25:_?.71:D?.28:.31+.12*T,we=ie(0,0,0,0,R,.5,0,.73),Te=[];for(let xe=0;xe<be;xe++){let Ve=z*ns+ns*xe/be,Oe=.91+.167*yr(z*27+9.13*xe),yt=(D?.335:H?.548:_?.5:.271)*Oe,st=ke*(.77+.47*yr(xe*4.31+17*z)),ht=.99+.161*sa(Ve+A-.45)+.103*Jo(xe*71.3+z),Tt=(Ht,vo,$o,fe)=>ie(Ve,Ht*Oe,vo*yt,$o,R,.5+.5*vo,Ht,fe*ht),Lt=Tt(.43,-.89,.39*st,.85),ot=Tt(.45,.91,.42*st,.98),qt=Tt(.748,-1,.8*st+.09,1.12),ao=Tt(.787,.98,.82*st+.073,.96),Pt=Tt(.96,-.491,st+.032,1.18),wt=Tt(1,.4,.906*st,1.02);if(Te.push(qt,wt),_||H){let Ht=Tt(.591,0,.34*st,.81);y(we,Lt,Ht),y(we,Ht,ot),y(Lt,qt,Ht),y(qt,Pt,Ht),y(Ht,Pt,wt),y(Ht,wt,ao),y(Ht,ao,ot)}else y(we,Lt,ot),y(Lt,qt,Pt),y(Lt,Pt,ot),y(ot,Pt,wt),y(ot,wt,ao)}for(let xe=0;xe<Te.length;xe++)N.push(we,Te[xe],Te[(xe+1)%Te.length]);let Re=ie(0,0,0,0,5,.5,.5,.48),Ie=ie(0,0,0,H?.53:_?.302:.244,5,.5,.5,1.19),We=v,Wt=H?5:_?6:8,pt=H?.107:_?.163:.193+.022*M,Uo=H?.344:_?.192:.122;for(let xe=0;xe<Wt;xe++){let Ve=ns*xe/Wt;ie(Ve,pt,0,Uo+.025*(xe%2),5,.5+.5*sa(Ve),.5+.5*Jo(Ve),.89+.137*Jo(Ve))}for(let xe=0;xe<Wt;xe++){let Ve=We+xe,Oe=We+(xe+1)%Wt;y(Ie,Ve,Oe),y(Re,Oe,Ve)}}if(v>l||k>x.length)throw Error("Flower field exceeded its bounds");let g=(b,w,r,S=!1)=>o.setAttribute(b,new Se(w.subarray(0,v*r),r,S));return g("position",d,3),g("_flower_root",u,3),g("uv",h,2,!0),g("_flower_flex",i,1,!0),g("flowerForm",m,1),g("flowerWind",f,1,!0),g("flowerTone",p,1,!0),o.deleteAttribute("normal"),o.setIndex(new Se(v<=65535?Uint16Array.from(x.subarray(0,k)):x.subarray(0,k),1)),o.computeBoundingBox(),o.computeBoundingSphere(),n}var tu=`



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
`;var Yh=.35,Zh=.7,rs={top:7.75,fall:.812,ridge:-3.52};function Qh(e=0){let t=Yh+e,[o,n]=mt.x,[a,c]=mt.z,s=Math.SQRT1_2,l=Math.hypot(1,rs.fall),d=[[1,0,0,n-t],[-1,0,0,-o-t],[0,0,1,c-t],[0,0,-1,-a-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let h of[1,-1]){let i=u>0?n-t:o+t,m=h>0?c-t:a+t;d.push([u*s,0,h*s,s*(u*i+h*m-Zh)])}for(let u of[1,-1])d.push([0,1/l,u*rs.fall/l,(rs.top-1.3*e+u*rs.fall*rs.ridge)/l]);return d}var Jh=.55;function as(e,t=0){let o=t?null:as(e,Jh),n=new Kr().setFromMatrix4(e),a=new Q().setFromMatrixPosition(e),c=new Q,s=Qh(t).map(([E,y,g,b])=>(c.set(E,y,g).applyMatrix3(n),[c.x,c.y,c.z,b+c.dot(a)])),l=s.length,d=new Float64Array(l),u=Float64Array.from(s.flat()),h=e.clone().invert(),i=0,m=0,p=0;function f(E){if(c.copy(E).applyMatrix4(h),c.x>mt.x[0]-.1&&c.x<mt.x[1]+.1&&c.z>mt.z[0]-.1&&c.z<mt.z[1]+.1)return!1;o?.from(E),i=E.x,m=E.y,p=E.z;for(let y=0;y<l;y++)d[y]=s[y][0]*i+s[y][1]*m+s[y][2]*p-s[y][3];return!0}function x(E,y,g){let b=0,w=1;for(let r=0,S=0;r<l;r++,S+=4){let z=d[r],M=u[S]*E+u[S+1]*y+u[S+2]*g-u[S+3];if(z>0){if(M>=0)return!1;let T=z/(z-M);T>b&&(b=T)}else if(M>0){let T=z/(z-M);T<w&&(w=T)}if(b>=w)return!1}return!0}function v({min:E,max:y}){if(!x((E.x+y.x)/2,(E.y+y.y)/2,(E.z+y.z)/2))return!1;for(let g=0;g<8;g++)if(!x(g&1?y.x:E.x,g&2?y.y:E.y,g&4?y.z:E.z))return!1;return!0}function k({min:E,max:y}){for(let g=0,b=0;g<l;g++,b+=4)if(d[g]>0&&u[b]*(u[b]>0?E.x:y.x)+u[b+1]*(u[b+1]>0?E.y:y.y)+u[b+2]*(u[b+2]>0?E.z:y.z)-u[b+3]>=0)return!0;return!1}return{from:f,hides:v,apart:k,through:x,solid:!0,self:o}}var{cos:xi,sin:ca,abs:ou,PI:e3}=Math,Tn=-1.921;function nu(e,t,o){function l(h,i,m,p,f,x,v=.004){let k=pe(...h),E=pe(...i).sub(k),y=E.length();E.normalize();let g=(ou(E.y)>.92?pe(0,0,1):pe(0,1,0)).cross(E).normalize(),b=E.clone().cross(g),w=m/2,r=p/2,S=v,z=[[-w,-r+S],[-w+S,-r],[w-S,-r],[w,-r+S],[w,r-S],[w-S,r],[-w+S,r],[-w,r-S]],M=ca(8*x)*.246,T=xi(7*x)*.726,A=(B,L)=>{let[R,H]=z[L%8],_=k.clone().addScaledVector(E,y*B).addScaledVector(g,R).addScaledVector(b,H),D=_.z<.798?.63:1,F=.53+.29*(1+H/r)+.18*ou(R)/w+.06*xi(x);return t(_,f,D*F,y*(B-.5)+M,T+.73*H+.64*R,-42,x)},C=e.mark().vertex;for(let B=0;B<8;B++)A(0,B),A(1,B);for(let B=0;B<8;B++){let L=C+B*2,R=C+(B+1)%8*2;e.face(L,R,L+1,R+1,!1),B>0&&B<7&&(e.face(C,R,L,void 0,!1),e.face(C+1,L+1,R+1,void 0,!1))}for(let B=0;B<16;B+=4){let L=C+B,R=C+(B+4)%16;e.farFace(L,R,L+1,R+1)}e.farFace(C,C+12,C+4,C+8),e.farFace(C+1,C+5,C+13,C+9)}function d(h,i,m,p){e.grid(3,8,(f,x)=>{let v=tt*f,k=p*(1-.93*x*x*x),E=pe(h+k*xi(v),i+k*ca(v),m+p*(1.71*x-1.56*x*x)-.001);t(E,x===1?5650464:x>0?13215074:5390387,.95+.31*ca(v))},!1)}let u=Tn;for(let h of[-1,1]){let i=u+h*.322;l([i,.239,.746],[i,.436,.746],.049,.093,6571570,2),l([i,.386,.738],[i,.386,1.062],.062,.034,7557691,5),l([i,.267,.77],[i,.379,.997],.041,.036,7557691,6),d(i,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let h of[-1,1]){let i=u+h*.474;l([i,.497,.747],[i,.497,1.023],.036,.177,8476727,h+4),l([i,.59,.74],[i,.59,1.028],.058,.03,9727815,h+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let h of[-1,1])for(let i of[.461,.536])d(u+h*.466,i,1.057,.006);e.grid(5,21,(h,i)=>{let m=.562+.008*ca(e3*i)+.004*ca(27*h+4*i)+.003*xi(28*i+h),p=pe(u+(h-.5)*.932,m,1.026-.247*i);t(p,o(4732704,6309936,i),.64+.18*ca(13*h+6*i),2*h-1,i,-85,0)},[3,2])}var{cos:qe,sin:ze,abs:gi,PI:io}=Math,t3=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],rc=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],o3=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function la(e,t,o,n){return a=>{let c=1-a;return e.clone().multiplyScalar(c*c*c).addScaledVector(t,3*c*c*a).addScaledVector(o,3*c*a*a).addScaledVector(n,a*a*a)}}function ru(e,t=[]){let o=[],n=new Ze,a=new Ze,c=[{vertex:0,near:0,far:0}],s=(y,g,b)=>n.set(y).lerp(a.set(g),b),l=pe(0,0,0),d=0,u=0;function h(y,g,b=1,w=0,r=0,S=0,z=0){let M=e.point(l.set(y.x+d,y.y-u,y.z),g,b);return o.push(Math.round(127*w),Math.round(127*r),S,Math.round(125*ze(z*19.3))),M}function i(y,g,b,w,r){let S,z,M;e.grid(w,4,(T,A,C)=>{if(!C){S=y(A);let H=y(A+.001).sub(y(A-.001)).normalize();z=H.clone().cross(pe(1,0,.47)).normalize(),M=H.cross(z)}let B=tt*T,L=g+(b-g)*A,R=S.clone().addScaledVector(z,L*qe(B)).addScaledVector(M,L*ze(B));h(R,s(4608817,9349972,A),.86+.26*qe(B+.5),2*T-1,A,0,r)},[1,w>7?4:3])}function m(y,g,b,w,r,S,z=!1){let M=qe(g),T=ze(g),A=.59*ze(S*7),C=ze(S*3.4)>.26,B=z?C?5276754:9675598:C?7379288:10990417,L=z?4:b>.105?7:5,R=z?2:4;e.grid(L,R,(H,_)=>{let D=2*H-1,F=gi(D),$=ze(io*(.005+.99*_)),Z=.96+.046*ze(_*27+S)+.043*ze(_*35+D),K=z?1+.13*ze(11*_+S)+.086*qe(7*_):1,ne=w*K*$**(z?.62:.86)*(.54+.97*_)*D*Z,te=_*b,q=.218*b*ze(S*4)*_*_,re=A+.53*ze(S*6+.7)*_+.128*ze(7*_+S),X=ne*qe(re)+q,J=r*_+b*(.26*ze(_*io*.97)-.095*_*_)+ne*ze(re)+w*$*(.163*F+.132*ze(_*8+S)*D),I=y.clone().add(pe(M*te-T*X,J,T*te+M*X));I.z=Math.max(.818,I.z);let Y=C?1129520:1327920,O=(.192+.73*_)*(.93+.15*ze(S)),j=.61+.28*_+.23*qe(g),N=(z?.98:1.06)*j*(1-.22*D+.14*F+.09*ze(_*7+S))*(.58+.51*Math.min(1,Math.max(0,(I.y-.54)*6.9)));h(I,s(Y,B,O),N,D,_,42,S)},[R,Math.ceil(L/2)])}function p(y,g,b){let[w,r,S,z,M,T,A,C,B,L]=y,R=L>1,H=pe(Tn+w,r,S),_=pe(z,M,T).normalize(),D=pe(0,1,0).cross(_).normalize(),F=_.clone().cross(D),$=I=>D.clone().multiplyScalar(qe(I)).addScaledVector(F,ze(I)),Z=(I,Y,O)=>H.clone().addScaledVector(_,A*Y).addScaledVector($(I),A*O),K=b*3.81,ne=g.clone().lerp(H,.43).add(pe(.03*ze(b),.024,-.019*qe(b*4))),te=la(g,ne,Z(0,-1.06,0),H);i(te,.0039,.0027,8,b);let q=Math.atan2(S-g.z,Tn+w-g.x);for(let I=0;I<(R?1:3);I++){let Y=.229+I*.176+.026*ze(b),O=.096+.021*qe(b*7+I)-.017*I,j=q+(I%2?1:-1)*(1.14+.45*qe(b+I));m(te(Y),j,O,O*(.298-.022*I),.034-.005*I+.022*qe(b*6+I),b+2.16*I)}for(let I=0;I<5;I++){let Y=K+I*tt/5,O=$(Y-io/2);e.grid(4,2,(j,N)=>{let P=2*j-1,W=-.195+.255*N+(R?.56*N*N:-.082*N*N),G=.036+(R?.388:.516)*ze(N*1.78),ee=Z(Y,W,G).addScaledVector(O,A*.15*P*(.04+ze(N*io)));h(ee,s(3167288,9083457,N),j===.5?1.14:.81,P,N,0,Y)},!1)}let[re,X,J]=t3[C];for(let I=0;I<B;I++){let Y=K+2.49*I,O=K+I*tt/B+.078*qe(Y*6),j=$(O-io/2),N=$(O),P=.973+.064*qe(Y*3),W=(R?.317:ze(io/B)*.99)*(.94+.14*ze(Y*7)),G=L+.11*ze(Y*4)+.103*(I%2),ee=.129*qe(Y*5);e.grid(R?4:8,R?4:8,(oe,ae)=>{let ie=2*oe-1,de=gi(ie),me=ie*ie,be=W*(.049+ze(io*(.009+.958*ae))**.59)*(.61+.798*ae),ke=ae*ae*ae,we=.045*(1-de)**3,Te=.021*qe(ie*6+Y)+.011*ze(ie*14+Y*4)-we,Re=.038+P*ae+ke*(Te-.044*me),Ie=.012+ae*(.14+G*ae)+ke*(ee+.063*ze(ie*6+Y)-.19)+me*be*(.33+.14*qe(Y))+.119*be*ie*(ze(Y*8)+.61)+.011*ae*ze(9*ie+Y*3);R&&(Re=.032+.38*ze(2.55*ae),Ie=.012+ae*1.04-.079*ke*me);let We=H.clone().addScaledVector(N,A*Re).addScaledVector(j,A*be*ie).addScaledVector(_,A*Ie),Wt=ae<.5?s(re,X,Math.min(1,2.3*ae)):s(X,J,2*ae-1),pt=(.86+.052*ae+.081*qe(O))*(.96+.129*ie+.087*qe(2*io*ie+Y)*ae-.172*de**4);h(We,Wt,pt,ie,ae,85,Y)},R?[2,2]:[4,3])}if(R){e.grid(3,8,(I,Y)=>{let O=Z(I*tt,.788+.279*Y,.245*qe(io*.5*Y));h(O,s(re,X,Y),.69+.26*Y)},[2,3]);return}e.grid(4,12,(I,Y)=>{let O=I*tt,j=Z(O,.026+.172*ze(io*.5*Y),.186*qe(io*.5*Y));h(j,s(9782044,C===0?16761134:16230950,Y),.76+.42*Y+.12*ze(O),2*I-1,Y,127,K)},[3,2]);for(let I=0;I<15;I++){let Y=K+I*tt/15+.066*ze(I*7),O=.029+.008*qe(Y*8),j=Z(Y,.145+.044*ze(Y*7),.234+.035*qe(Y*7+K)),N=Z(Y,.032,.14),P=$(Y-io/2),W=j.clone().addScaledVector(_,A*.034),G=j.clone().addScaledVector(_,-A*.034),ee=h(N.clone().addScaledVector(P,-A*.013),11883814),oe=h(N.clone().addScaledVector(P,A*.013),11883814),ae=h(j.clone().addScaledVector(P,-A*.013),16766055),ie=h(j.clone().addScaledVector(P,A*.013),16766055);e.face(ee,oe,ae,ie,!1);let de=h(W,16772225,1.34),me=h(G,12938258),be=I%3===1?16759848:16765510;for(let ke=0;ke<4;ke++)h(j.clone().addScaledVector($(Y+ke*io/2),O*A),be,.98+.14*ze(Y+ke));for(let ke=0;ke<4;ke++){let we=me+1+ke,Te=me+1+(ke+1)%4;e.face(we,Te,de,void 0,!1),e.face(Te,we,me,void 0,!1)}}}function f(y,g,b){let[w,r,S]=g,z=Math.atan2(S,w),M=pe(y.x+w,r,y.z+S),T=la(y,y.clone().add(pe(.065*w,.104,.017)),M.clone().add(pe(-.36*w,.027,-.26*S)),M);i(T,.004,.0021,5,b);for(let A=0;A<6;A++){let C=A*2.4+b,B=A>>1,L=.387+.227*B+.037*(A%2),R=.113+.023*qe(C)-.009*B,H=.052-.011*B+.038*ze(4*C),_=z+(A%2?1:-1)*(.765+.481*qe(C)+.26*B)+.298*ze(b);m(T(L),_,R,R*(.287+.059*qe(3*C)),H,C)}m(M,z+.132*ze(b),.097+.028*ze(b*8),.03,.016+.027*qe(b),b)}function x(y){for(let{x:b,z:w,seed:r,shoots:S,heads:z,buds:M}of y){c.push(e.mark());let T=pe(Tn+b,.541,w),A=la(T,pe(T.x,.584,w+.011),pe(T.x-.025*ze(r),.617,w),pe(T.x+.025*qe(r),.655,w+.026));i(A,.0061,.0042,5,r);for(let C=0;C<S.length;C++){let B=r+C*.896,L=T.clone().add(pe(.043*qe(B*3),0,.048*ze(B)));f(L,S[C],B)}for(let C=0;C<M.length;C++)p([...M[C],5,1.18],A(.46+C*.16),r+2.35+C);for(let C=0;C<z.length;C++)p(z[C],A(.52+.148*C),r+.91*C)}for(let b=0;b<8;b++){let w=b*2.48+(y===rc?.9:1.8),r=pe(Tn-.397+.112*b,.548,.969+.019*ze(w)),S=r.clone().add(pe(.026*qe(w),.097+.025*ze(w*23),.051)),z=la(r,r.clone().add(pe(0,.059,.01)),S.clone().add(pe(.021,0,-.03)),S);i(z,.0029,.0023,4,w);for(let M=0;M<5;M++){let T=w+M*2.379;m(z(.641+.089*M),1.57+2.49*qe(T),.096+.022*ze(T),.032,.017+.013*qe(T*3),T,!0)}}c.push(e.mark());let g=y===rc?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,w,r,S]of g){let z=pe(Tn+b,.548,.951),M=pe(z.x+.332*r,.623,1.094),T=la(z,z.clone().add(pe(.014,.151,.061)),M.clone().add(pe(-.005,.046,0)),M),A=pe(z.x+r,w,1.104+.021*qe(S)),C=la(M,M.clone().add(pe(.017,.48*(w-.623),.021)),A.clone().add(pe(.035*ze(S),.031,.013)),A);i(T,.003,.0026,6,S),i(C,.0026,.0013,6,S);for(let L=0;L<3;L++){let R=S+2.4*L;m(T(.31+.189*L),1.57+ze(R),.094+.019*ze(R),.033,.006+.026*qe(R),R)}let B=Math.ceil((.66-w)*29);for(let L=0;L<=B;L++){let R=L/B,H=C(R),_=S+3.71*L,D=(.054+.014*qe(_))*(1-.32*R),F=L===B?.21*ze(_):(L%2?1:-1)*(.794+.35*ze(_)),$=-.143+.63*qe(_*3);e.grid(5,4,(Z,K)=>{let ne=2*Z-1,te=ne*.413*D*ze(io*(.005+.99*K))**.66*(1.36-.767*K),q=D*K-.29*gi(te),re=pe(H.x+ze(F)*q+qe(F)*te,H.y-qe(F)*q+ze(F)*te,H.z+.28*D*ze(io*K)+.24*gi(te)+$*te+.25*q),J=L>=B-2?10795347:qe(_)>.49?7442767:6133577;h(re,s(1654311,J,.36+.63*K),.834-.197*ne+.127*ze(_*7),ne,K,42,_)},[4,3])}}nu(e,h,s)}x(rc),d=5.838-Tn,u=.043,x(o3);let v=e.finish("Kitchen wildflowers"),k=v.geometry,E=new Int8Array(4*k.attributes.position.count);E.set(o,c[1].vertex*4);for(let y=0;y<t.length;y+=5)E.set([Math.round(127*t[y+1]),Math.round(127*Math.min(1,t[y+2])),t[y+3],Math.round(125*ze(t[y+4]*19.3))],t[y]*4);return k.setAttribute("floret",new b1(E,4,!0)),n3(v,c,e.mark()),v}function n3(e,t,o){let n=e.geometry,a=n.attributes.position,c=pe(0,0,0),s=new Pe,l=new so;for(let b=0;b<t.length;b++){let w=t[b],r=(t[b+1]??o).vertex;w.box=new lt;for(let S=w.vertex;S<r;S++)w.box.expandByPoint(c.fromBufferAttribute(a,S));w.box.expandByScalar(.195),w.wide=w.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let b=e.userData.lod;b.near===n.index&&!n.drawRange.start&&n.drawRange.count===1/0&&(d=n.index,n.setIndex(b.far))},e.onAfterShadow=()=>{d&&n.setIndex(d),d=null};let{near:u,far:h}=e.userData.lod,i=t[1].near-t[1].far,m=new Se(new u.array.constructor(h.count+i),1);m.array.set(u.array.subarray(0,t[1].near)),m.array.set(h.array.subarray(t[1].far),t[1].near);for(let b of[...t,o])b.mixed=b.far?b.far+i:0;let p=pe(Tn,.705,.924),f=pe(5.838,.662,.924),x=pe(0,0,0),v=!1,k=!1,E=null,y=pe(4.666,1.216,-8.097),g=(b,w)=>c.copy(b).applyMatrix4(e.matrixWorld).distanceToSquared(x)>w*w;e.onBeforeRender=(b,w,r)=>{if(n.drawRange.start||n.drawRange.count!==1/0||r.isArrayCamera||n.index!==u&&n.index!==h)return;let S=n.index===u?"near":"far";x.setFromMatrixPosition(r.matrixWorld),S==="near"&&g(p,6)&&g(f,6)&&(S=g(y,6)?"far":"mixed",n.setIndex(S==="far"?h:m),k=!0),s.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(s);let z=0,M=t.length;E||=as(new Pe);let T=!e.userData.seenThrough?.()&&E.from(c.copy(x).applyMatrix4(s.copy(e.matrixWorld).invert())),A=B=>!l.intersectsBox(B.box)||T&&E.self.hides(B.wide);for(;z<M&&A(t[z]);)z++;for(;M>z+1&&A(t[M-1]);)M--;if(!z&&M===t.length)return;let C=(t[z]??o)[S];n.setDrawRange(C,(t[M]??o)[S]-C),v=!0},e.onAfterRender=()=>{k&&n.setIndex(u),k=!1,v&&n.setDrawRange(0,1/0),v=!1}}function au(e){e.uniforms.uGardenBrush=Zo(),e.uniforms.uTimber=Qn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=ii+Jn+`varying vec4 vFloret;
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
    }`)}var{sin:He,cos:zt,abs:r3,PI:wr}=Math,ss={x:1.466,y:2.511,z:-8.026,pitch:.36},a3=[.12,.42,.68,.88,.99,1,.86,.4],s3=[.1,.42,.74,.93,.97,.78,.46,.02];function iu(e,t,o,n,a,c,s,l,d,u=!1){let h=u?a3:s3,i=h.length-1;e.grid(i,4,(m,p,f,x)=>{let v=2*m-1,k=Math.abs(v),E=u?0:.05*He(p*23+d)+.04*He(p*37+v*2),y=h[x]*(1+E*k),g=p*p*p,b=u?p+g*(.05*k-.075*(1-k)**2+.02*He(v*7+d)):p-.03*k*p,w=u?(.52*v*v*y+p*p)*.64+g*(.1*He(v*4+d)-.16*k*k)+.06*He(d*3)*v:(.3*k*y+p*p)*.64+.1*k*He(p*15+d+v*2)*y,r=o.clone().addScaledVector(n,b).addScaledVector(a,v*y).addScaledVector(c,w);t(e.point(r,yi(s,l,p),(u?.98+.05*v:1.04-.09*v-.05*k)*(.78+.3*p)),v,p,u?85:42,d)},[4,u?5:4])}var i3=new Ze,c3=new Ze,yi=(e,t,o)=>i3.set(e).lerp(c3.set(t),Math.min(1,o*1.55)),su=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function l3(e,t,o,n,a,c,s,l,d,u){e.grid(su.length-1,2,(h,i,m,p)=>{let[f,x]=su[p],v=2*h-1,k=m===1?Math.max(0,f):f,E=.2*He(wr*Math.max(0,f))-.17*f*f,y=o.clone().addScaledVector(a,s*k).addScaledVector(n,s*x*v).addScaledVector(c,s*(E-.24*x*Math.abs(v)));t(e.point(y,yi(l,d,.18+.62*x*Math.abs(v)+.3*Math.max(0,f)),(m===1?1.26:.88+.14*v)*(.86+.12*zt(u*5))),v,Math.max(0,f),42,u)},[2,3])}function f3(e,t,o,n,a,c,s,l=5){let d=n.clone().normalize(),u=pe(0,1,0).cross(d).normalize(),h=d.clone().cross(u);for(let m=0;m<l;m++){let p=tt*m/l+s,f=a*(l===5?.54:.31),x=u.clone().multiplyScalar(zt(p)).addScaledVector(h,He(p)).multiplyScalar(a*(1+.13*He(m*13+s))),v=h.clone().multiplyScalar(zt(p)*f).addScaledVector(u,-He(p)*f);iu(e,t,o,x,v,d.clone().multiplyScalar(a*(.39+.26*zt(5*m+s))),...c,s+m*2.4,!0)}let i=(m,p,f)=>o.clone().addScaledVector(d,a*p).addScaledVector(u,a*f*zt(m)).addScaledVector(h,a*f*He(m));e.grid(3,8,(m,p)=>{let f=m*tt;t(e.point(i(f,.02+.17*He(wr*.5*p),.19*zt(wr*.5*p)),yi(10115614,15905340,p),.78+.36*p+.1*He(f)),2*m-1,p,127,s)},[2,3]);for(let m=0;m<11;m++){let p=m*tt/11+s,f=.17+.05*He(m*7),x=.27+.04*zt(m*5+s),v=e.point(i(p,f-.03,x-.045),14257954,.9),k=e.point(i(p-.13,f+.02,x),16764764,1),E=e.point(i(p+.13,f+.02,x),15773754,1),y=e.point(i(p,f+.05,x+.045),16770442,1.1);e.face(v,k,E,y,!1)}}function cu(){let e=es({lod:!0}),t=[],o=(s,l,d,u,h)=>t.push(s,l,d,u,h),n=[14268539,16773589],a=[12546915,15314325],c=1.09;e.grid(3,24,(s,l)=>{o(e.point(pe(3.71+1.91*s,c+.007*He(wr*l)+.0035*He(41*s+4*l)+.003*zt(29*l+23*s),-8.178+.332*l),yi(4140828,5915949,l),.62+.17*He(31*s+6*l)),2*s-1,l,-85,0)},[3,3]);for(let[s,l,d,u,h]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let i=pe(s,1.137,-8.051+.034*He(u)),m=pe(s,c-.004,i.z);for(let p=0;p<18;p++){let f=u+p*2.4,x=.095+.07*(.5+.5*He(p*4+u)),v=pe(x*He(f)+d*.5,l*(.48+.48*zt(p*3.7))+.055,x*zt(f)-.042),k=i.clone().addScaledVector(v,.31);e.tube(m,k,.0038,.0024,6844732,4,!1);let E=.029+.012*(.5+.5*He(p*2.3+u));iu(e,o,k,v,pe(E*zt(f),.012*He(p),-E*He(f)),pe(.002,-.105,-.029),p%3?4807993:4875079,p%3?9281112:9218677,f)}for(let p of h){let f=i.clone().add(pe(d*.36+.055*zt(p),.141,-.06+.033*He(p))),x=f.clone().add(pe(.073*He(p)+d,l+.053*zt(4*p),-.084+.063*zt(p)));e.tube(m,f,.004,.003,7963731,5,!1),e.tube(f,x,.003,.002,9543773,5,!1),N1(e,f,p,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;f3(e,o,x,pe(.72*He(p),.61+.44*He(3*p),-.87),.037+.011*zt(7*p),v?a:n,p,v?5:8)}}for(let[s,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let h=m=>pe(s+d*m+.024*He(m*6+s*4),1.205+.035*He(wr*Math.min(1,m*5))-l*m,-8.185-.095*Math.min(1,m*5)-.012*He(m*7+s*9)),i=h(0);e.tube(pe(s-.01,c-.004,-8.115),i,.0036,.0034,7039551,4,!1);for(let m=1;m<=u;m++){let p=m/u,f=h(p),x=m*2.4+s*31,v=m%2?1:-1;e.tube(i,f,.0034-.0016*p,.0032-.0018*p,7039551,4,!1);let k=(.066-.026*p)*(1+.16*He(x)),E=v*(.62+.34*He(x*1.7))*(1-.45*(m===u)),y=pe(zt(E),-He(E),.16*He(x*2.3)).normalize(),g=pe(.25*v*zt(x),.34+.16*He(x*3),-1).normalize(),b=g.clone().cross(y).normalize();b.y>0&&b.negate();let w=f.clone().addScaledVector(y,v*(.026-.012*p)).add(pe(0,.006,-.012-.006*He(x)));l3(e,o,w,y,b,g,k,p>.8?6586943:m%2?2902581:4088640,p>.8?11846760:m%2?6061385:9415004,x),i=f}}return ru(e,t)}var ac={x:[3.966,5.366],old:(e,t,o)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&o>-8.09&&o<-7.8};function lu(){let e=es({lod:!0}),t=5260085,o=8743241;function n(s,l,d,u,h,i,m,p=0){let f=[];for(let v of[-1,1])for(let k of[-1,1])for(let E of[-1,1]){let y=k*h*.5,g=E*i*.5;f.push(pe(s+v*u*.5,l+y*zt(p)-g*He(p),d+g*zt(p)+y*He(p)))}function x(v,k,E,y,g){let b=e.point(f[v],m,g),w=e.point(f[k],m,g);e.face(b,w,e.point(f[E],m,g),e.point(f[y],m,g))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let a=[8685940,8292471,8555900,7898229,8884603];for(let s of[4.6655,-1.6345])for(let l of[-1,1]){let d=s+l*.857,u=2.815+.011*He(6*d);for(let h=0;h<5;h++){let i=h*13+d,m=d+(h-2)*.099,p=u+.009*zt(i*4),f=1.277+.012*He(i*7);n(m,p+f*.5,-7.854,.097,f,.061,a[(h+(l===1?2:0))%5]);for(let x=0;x<7;x++){let v=m+.043*He(7*x+i),k=p+(x%2?1.276:0),E=(x%2?-1:1)*(.062+.057*He(3*x+i)),y=-7.8856,g=e.point(pe(v-.008,k,y),11442037),b=e.point(pe(v+.006,k,y),11836280);e.face(g,b,e.point(pe(v+.003,k+E,y),9011560))}}for(let h of[.19,1.071]){let i=u+h;n(d,i,-7.901,.5,.079,.039,7633766),n(d,i+.038,-7.926,.5,.009,.009,10921346),n(d-l*.117,i,-7.926,.31,.028,.011,t),e.tube(pe(d-l*.267,i-.038,-7.92),pe(d-l*.267,i+.038,-7.92),.014,.014,t,7);for(let m of[0,.19])e.blob(d-l*m,i,-7.935,.01,.01,.005,10059869,0,4)}}let c=ss.x;for(let s of[-1,1]){let l=c+.643*s;n(l,2.33,-7.837,.063,.394,.081,6902584),n(l,2.449,-8.046,.058,.062,.47,8020550,-ss.pitch),n(l,2.321,-8.036,.064,.063,.428,o,.56)}for(let s=0;s<10;s++){let l=c+(s-4.5)*.165,d=.011*zt(s*1.35)-.016*He(s*wr/9);n(l,ss.y+d*.4,ss.z,.163,.044,.598+.016*He(s*3),[8744275,9599835,9008734][s%3],-ss.pitch)}n(c,2.373,-8.289,1.683,.079,.054,7757896),n(c,2.417,-8.302,1.695,.019,.058,10127725);for(let s of ac.x){n(s,.706,-7.806,.062,.3,.052,6046258),n(s,.836,-7.964,.056,.04,.3,6703670);let l=7,d=.021,u=[];for(let h=0;h<=l;h++){let i=h/l*wr/2,m=.232,p=.594+m*He(i),f=-7.826-.25*(1-zt(i)),x=pe(0,.25*He(i),m*zt(i)).normalize(),v=.019+.007*r3(2*h/l-1);u.push([-1,1].map(k=>[-1,1].map(E=>pe(s+E*d,p+k*v*x.y,f+k*v*x.z))))}for(let h=0;h<l;h++){let[i,m]=[u[h],u[h+1]],p=6440757,f=.62+.4*h/l,x=(v,k,E,y,g)=>e.face(e.point(v,p,g),e.point(k,p,g),e.point(E,p,g),e.point(y,p,g));x(i[0][0],i[0][1],m[0][0],m[0][1],1.25-f*.5),x(i[1][1],i[1][0],m[1][1],m[1][0],f),x(i[0][1],i[1][1],m[0][1],m[1][1],.88),x(i[1][0],i[0][0],m[1][0],m[0][0],.88)}}return e.finish("Weathered shutters and rain board")}var wi=1e-4,_n=48;function fu(e,t,o=[]){let n=new Int16Array(e*4);for(let s=0;s<e;s++)n[s*4+3]=1;let a=new Int8Array(e).fill(-1),c=new Uint32Array(e);return t.forEach(({ids:s},l)=>s.forEach((d,u)=>{a[d]=l,c[d]=u})),t.forEach(({ids:s,at:l},d)=>{let u=s.map(l),h=0,i=0;for(let[w,r]of u)h=Math.max(h,w),i=Math.max(i,r);let m=new Float32Array(_n).fill(-1),p=new Float32Array(_n).fill(9),f=new Float32Array(_n).fill(-9),x=(w,r)=>Math.min(_n-1,Math.max(0,Math.floor(w/r*_n))),v=(w,r)=>{let S=x(w,h),z=x(r,i);m[S]=Math.max(m[S],r),p[z]=Math.min(p[z],w),f[z]=Math.max(f[z],w)};for(let[w,r]of u)v(w,r);for(let w=0;w<o.length;w++){let r=o[w],S=o[w%3===2?w-2:w+1];if(r>S||a[r]!==d||a[S]!==d)continue;let[z,M]=u[c[r]],[T,A]=u[c[S]],C=Math.ceil(2*_n*Math.max(Math.abs(T-z)/h,Math.abs(A-M)/i));for(let B=1;B<C;B++)v(z+(T-z)*B/C,M+(A-M)*B/C)}let k=w=>w.map((r,S)=>{let z=[w[S-1],r,w[S+1]].filter(M=>M!==void 0&&Math.abs(M-r)<.03);return z.reduce((M,T)=>M+T,0)/z.length}),E=k(m),y=k(p),g=k(f),b=(w,r,S)=>{let z=Math.min(_n-1,Math.max(0,r/S*_n-.5)),M=Math.floor(z),T=Math.min(_n-1,M+1);return Math.abs(w[M]-w[T])>.05?w[x(r,S)]:w[M]+(w[T]-w[M])*(z-M)};u.forEach(([w,r],S)=>{let z=Math.max(0,Math.min(b(E,w,h)-r,w-b(y,r,i),b(g,r,i)-w)),M=s[S]*4;n[M]=w/wi,n[M+1]=r/wi,n[M+2]=z/wi,n[M+3]=d+2})}),n}var u3=`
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
`;function uu(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(n,a)=>{t?.call(e,n,a),n.vertexShader=`attribute vec4 aCloth; varying highp vec4 vCloth;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${wi}, aCloth.w);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);
 if (aCloth.w < 1.5 && vCloth.y < 1.17) { transformed.y -= .12 / length(modelMatrix[1].xyz); vCloth.y -= .12; }`),n.fragmentShader=`varying highp vec4 vCloth;
`+u3+n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(vCloth);`)},e.customProgramCacheKey=()=>(o?o():"")+"-washing-posts",e}var{sin:br,cos:fa,PI:hu,min:Sr,max:da,abs:ua,hypot:du,asin:d3,floor:m3}=Math,sc=hu*2,ic=(e,t,o)=>{let n=Sr(1,da(0,(o-e)/(t-e)));return n*n*(3-2*n)},Vt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},p3=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],bi=e=>{let t=Sr(21.9999,da(0,(e+2.75)/.25)),o=m3(t),n=t-o,a=u=>p3[Sr(22,da(0,u))],[c,s,l,d]=[a(o-1),a(o),a(o+1),a(o+2)];return s+.5*n*(l-c+n*(2*c-5*s+4*l-d+n*(3*(s-l)+d-c)))},cc=[[-2.43,.05,.03],[-2.076,-.07,-.02],[-1.765,.04,.05],[-1.256,-.09,.02],[-.844,.06,-.04],[-.378,-.03,.03],[-.187,.08,.02],[.529,-.05,-.04],[.859,.03,.04],[1.162,-.08,-.02],[1.467,.07,.03],[2.023,.02,-.05],[2.212,-.06,.03]],Rn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},h3=(e,t,o)=>{let n=e-Vt.mid[0],a=o-Vt.mid[1],c=n*Vt.along[0]+a*Vt.along[1];return[c,n*Vt.across[0]+a*Vt.across[1]-Vt.off,t-bi(c)]},Si=(e,t,o)=>[Vt.mid[0]+e*Vt.along[0]+(t+Vt.off)*Vt.across[0],o+bi(e),Vt.mid[1]+e*Vt.along[1]+(t+Vt.off)*Vt.across[1]];function vu(e,t){let o=e.attributes.position,n=o.count,a=new Uint8Array(n),c=[];for(let s=0;s<n;s++){let[l,d,u]=h3(o.getX(s),o.getY(s),o.getZ(s));if(ua(l)>2.6||u<-.2||u>.075||ua(d)>.11)continue;let h=cc[0];for(let v of cc)ua(v[0]-l)<ua(h[0]-l)&&(h=v);let i=ua(l-h[0]),m=t(s),p=l>2.262||l<-2.475,f=(!m||p)&&du(d,u)<(p?.024:.0175),x=!m&&i<.034&&u>.004;if(f||x){a[s]=1;let v=Sr(1,.0028/da(1e-4,du(d,u))),k=i<(p?.3:.17)?h[0]+Math.sign(l-h[0])*Sr(i,.016):l;o.setXYZ(s,...Si(k,d*v,u*v))}else{let v=(1-ic(.013,.062,i))*(1-ic(-.08,-.165,u));if(v>0){let k=da(-Rn.nip,Sr(Rn.nip,d*.16));o.setXYZ(s,...Si(l,d+(k-d)*v,u))}}!m&&i<(ua(l)>2.45?.07:.3)&&c.push(s)}return o.needsUpdate=!0,{strays:c,gone:a,thin:s=>{let l=s.array,d=[];for(let u=0;u<l.length;u+=3)a[l[u]]&&a[l[u+1]]&&a[l[u+2]]||d.push(l[u],l[u+1],l[u+2]);return new Se(new l.constructor(d),1)}}}var mu=0,pu=1,v3=2,x3=3;function g3(){let e=Zr(),t=Rn.r,o=s=>{let l=s?14:6;cc.forEach(([h,i,m],p)=>{e.id=p;let f=1+.05*br(p*5.1),x=fa(i),v=br(i),k=fa(m),E=br(m);e.shift=([b,w,r])=>{let S=b*x-r*v,z=b*v+r*x;return Si(h+S,w*k-z*E,w*E+z*k+bi(h)-bi(h+S))};let y=Rn.head*f,g=s?[[y,1e-4],[y-6e-4,.004],[y-.0024,.0073],[y-.0054,.0094],[y-.0086,.0098],[y-.0118,.0088],[y-.0142,.007],[y-.0162,.0064],[y-.0184,.0067],[y-.022,.008],[.019,t],[.015,t],[Rn.crotch,t]]:[[y,1e-4],[y-.004,.0088],[y-.01,.0096],[y-.016,.0064],[Rn.crotch,t]];e.net(g.length-1,l,(b,w,r,S)=>{let[z,M]=g[S],T=b*sc;e.put([M*fa(T),M*br(T),z],b,z,mu)}),s&&e.net(3,l,(b,w,r,S)=>{let z=b*sc,M=t+[2e-4,.001,.001,2e-4][S];e.put([M*fa(z),M*br(z),[.0108,.011,.0182,.0184][S]],b,S/3,v3)});for(let b of[-1,1]){let w=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],r=(S,z)=>{let M=Rn.crotch+(Rn.foot*f-Rn.crotch)*S,T=t*(1-.1*S)*(S>.9?Math.sqrt(da(.1,1-((S-.9)/.108)**2)):1),A=.004+.003*ic(.55,1,S),C=d3(Sr(.94,.003/T)),B=C+(hu-2*C)*z;return[T*fa(B),b*(A+T*br(B)-.003),M]};e.net(w.length-1,s?10:4,(S,z,M,T)=>e.put(r(w[T],S),.5+b*(.05+.4*S),r(w[T],S)[2],mu)),e.net(w.length-1,1,(S,z,M,T)=>e.put(r(w[T],S),S,r(w[T],S)[2],pu)),s&&e.net(1,10,(S,z)=>{let M=r(1,S),T=r(1,.5);e.put(z?[0,(M[1]+T[1])/2,M[2]-8e-4]:M,S,z,pu)})}}),e.shift=h=>h,e.id=20;let d=s?150:40,u=s?9:4;e.net(d,u,(h,i)=>{let m=Vt.end*(2*i-1),p=h*sc;e.put(Si(m,Vt.r*fa(p),Vt.r*br(p)),h,m,x3)})};o(!0);let n=e.index.length;o(!1);let a=e.mesh("","",null,"","").geometry,c=a.index.array;return{geometry:a,near:new Se(c.slice(0,n),1),far:new Se(c.slice(n),1)}}var y3=`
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
`;function xu(e){let{geometry:t,near:o,far:n}=g3(),a=new Et({side:Ye,fog:!0});t.setIndex(o),t.computeBoundingSphere(),a.name="line-pegs",e(a);let c=a.onBeforeCompile,s=a.customProgramCacheKey.bind(a);a.onBeforeCompile=(d,u)=>{c.call(a,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+y3+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},a.customProgramCacheKey=()=>s()+"|line-pegs";let l=new Le(t,a);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:o,far:n,on:"near"},l}var Mi=.5,nr=8;function w3(e,t,o){let[n,a,c]=t,s=Array.from({length:Math.ceil((o-a)/Mi)},()=>[]);for(let i=0;i<e.count;i++){let m=e.getY(i);if(m<=a||m>=o)continue;let p=e.getX(i),f=e.getZ(i);Math.hypot(p-n,f-c)<4&&s[Math.floor((m-a)/Mi)]?.push(p,f)}let l=[],d=n,u=c,h=1;return s.forEach((i,m)=>{for(let p=0;p<4;p++){let f=[];for(let k=0;k<i.length;k+=2)Math.hypot(i[k]-d,i[k+1]-u)<h*1.45+.08&&f.push(i[k],i[k+1]);if(f.length<16)return;let x=k=>{let E=f.filter((y,g)=>g%2===k).sort((y,g)=>y-g);return(E[Math.floor(E.length*.03)]+E[Math.floor(E.length*.97)])/2};d=x(0),u=x(1);let v=[];for(let k=0;k<f.length;k+=2)v.push(Math.hypot(f[k]-d,f[k+1]-u));h=v.sort((k,E)=>k-E)[v.length>>1]}l.push([d,a+(m+.5)*Mi,u,h])}),l}function gu(e,t,o){let n=w3(e,t,o);if(n.length<4)return null;let[a,c]=[n[0],n[n.length-1]];n.unshift([a[0],a[1]-1,a[2],a[3]*1.15]),n.push([c[0],c[1]+Mi,c[2],c[3]*.8]);let s=[],l=[];return n.forEach(([d,u,h,i],m)=>{for(let p=0;p<nr;p++){let f=p/nr*Math.PI*2;if(s.push(d+i*Math.cos(f),u,h+i*Math.sin(f)),!m)continue;let x=(m-1)*nr+p,v=(m-1)*nr+(p+1)%nr;l.push(x,x+nr,v,v,x+nr,v+nr)}}),wu("Trunk shade",s,l)}function yu({garments:e,rest:t}){if(!e.length)return null;let o=[],n=[],a=new Set;for(let{patch:u,binding:h}of e){let{nx:i,ny:m}=u,p=o.length/3,f=new Set;for(let{id:x,keys:v,blend:k}of h)a.add(x),k>.3&&f.add(v[0]);o.push(...u.rest);for(let x=0;x<m-1;x++)for(let v=0;v<i-1;v++){let k=x*i+v;f.has(k)&&n.push(p+k,p+k+i,p+k+1,p+k+1,p+k+i,p+k+i+1)}}let c=t.length/3,s=[[],[]],l=1/0,d=-1/0;for(let u=0;u<c;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<c;u++){let h=t[u*3];!a.has(u)&&(h-l<.16||d-h<.16)&&s[h-l<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let h=E=>{let y=u.map(g=>t[g*3+E]).sort((g,b)=>g-b);return[y[Math.floor(y.length*.05)],y[Math.floor(y.length*.95)],y[0],y[y.length-1]]},[i,m]=h(0),[,,p,f]=h(1),[x,v]=h(2),k=o.length/3;for(let E of[p,f])o.push(i,E,x,m,E,x,m,E,v,i,E,v);for(let E=0;E<4;E++){let y=(E+1)%4;n.push(k+E,k+E+4,k+y,k+y,k+E+4,k+y+4)}n.push(k+4,k+7,k+5,k+5,k+7,k+6)}return wu("Laundry shade",o,n)}function wu(e,t,o){let n=new Qe;n.setAttribute("position",new $e(t,3)),n.setIndex(o);let a=new Le(n,new Et({colorWrite:!1,depthWrite:!1,side:Ye}));return a.name=e,a.castShadow=!0,a.userData.shadowStatic=!0,a}function bu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Su=`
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
`;var Mu=`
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
`;var is={tile:{value:null},on:{value:0}},b3=`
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
`,S3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return a.r + a.g / 255.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(1, 0); vec2 m = 2. * vec2(1.05, 2.1) / vec2(textureSize(uFrom, 0));
  vec2 slope = .020 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m;
  return vec4(clamp(.5 + .25 * slope, 0., 1.), up(p), at(p).b);
}
`;async function Eu(e,t){let o=Jr(e,b3,t,"bark-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),a=Jr(e,S3,t,"bark",n.texture);await e.compileAsync(a.scene,a.camera),is.tile.value=a.paint(!0,t<1024?1:8).texture,n.dispose(),is.on.value=1}var zu=`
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
`;var cs={tile:{value:null},on:{value:0}},M3=`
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
`,E3=`
vec4 at(ivec2 p) { ivec2 n = textureSize(uFrom, 0); return texelFetch(uFrom, (p + n) % n, 0); }
float up(ivec2 p) { vec4 a = at(p); return (a.r + a.g / 255.) * 5.; }
vec4 paint(vec2 uv) {
  ivec2 p = ivec2(gl_FragCoord.xy), i = ivec2(2, 0); float m = 4. * 3. / float(textureSize(uFrom, 0).x); vec4 a = at(p);
  return vec4(clamp(.5 + .5 * .008 * vec2(up(p + i) - up(p - i), up(p + i.yx) - up(p - i.yx)) / m, 0., 1.), a.b, a.a);
}
`;async function ku(e,t){let o=Jr(e,M3,t,"coat-height");await e.compileAsync(o.scene,o.camera);let n=o.paint(!1),a=Jr(e,E3,t,"trowel",n.texture);await e.compileAsync(a.scene,a.camera),cs.tile.value=a.paint().texture,n.dispose(),cs.on.value=1}function Tu(e,t,o=0){let n=new Int32Array(t*t),a=n.length,c=0,s=0,l=0;for(;l<a;){for(;s<24;)c|=(e[o++]|0)<<24-s,s+=8;let d=c>>>28,u=l+16<a?l+16:a;for(c<<=4,s-=4;l<u;l++){let h=0,i;for(;s<24;)c|=(e[o++]|0)<<24-s,s+=8;for(;(i=Math.clz32(~c))>=s;)for(h+=s,c=s=0;s<24;)c|=(e[o++]|0)<<24-s,s+=8;for(h+=i,c=c<<i<<1,s-=i+1;s<24;)c|=(e[o++]|0)<<24-s,s+=8;let m=d?h<<d|c>>>32-d:h;c<<=d,s-=d;let p=l%t;n[l]=(m&1?-(m+1>>1):m>>1)+(l<t?p?n[l-1]:0:p?n[l-1]+n[l-t]-n[l-t-1]:n[l-t])}}return n}function _u(e){let t=new DataView(e).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)).trimEnd()),n=new Uint8Array(e,4+t),a=Tu(n,o.island.N),c=Tu(n,o.ground.N,o.island.bytes),s=({N:l,x0:d,z0:u,cw:h,ch:i},m)=>{let p=new Float32Array(a.length);for(let f=0;f<p.length;f++)p[f]=(a[f]+(m?m[f]:0))/o.scale;return{N:l,x0:d,z0:u,cw:h,ch:i,h:p}};return{island:s(o.island),ground:s(o.ground,c),profile:o.profile}}function Ru(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(o=>Array.isArray(o)&&o.length===2&&o.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!z3(e.center,t)||t.some(o=>Math.hypot(o[0]-e.center[0],o[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function z3(e,t){return t.every((o,n)=>{let a=t[(n+1)%t.length];return(a[0]-o[0])*(e[1]-o[1])-(a[1]-o[1])*(e[0]-o[0])>=-1e-7})}var Au=`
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
`;var An=.02,ma=9.8,Lu=new Q(.84,.24,.485).normalize(),k3=`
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
  }`,T3=`
  uniform sampler2D uMap; uniform vec3 uSun; uniform float uSea, uWet;
  varying vec3 vW, vN; varying vec2 vUv, vFlank;
  void main() {
    if (vW.y < uSea - .004) discard;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.), V = normalize(cameraPosition - vW);


    float head = smoothstep(.24, .34, vFlank.x) * (1. - smoothstep(.055, .095, abs(vFlank.y)));
    vec3 fine = texture2D(uMap, vUv).rgb;
    float lay = .0042 * sin(vFlank.x * 31. + 2. * sin(vFlank.x * 13.)) + .0022 * sin(vFlank.x * 83. + vFlank.y * 160.), y = vFlank.y + lay;
    vec3 wash = mix(vec3(.66, .61, .50), vec3(.330, .430, .460), smoothstep(-.044, -.022, y)); wash = mix(wash, vec3(.030, .072, .098), smoothstep(.010, .024, y));
    float fin = smoothstep(.30, .40, -vFlank.x) + smoothstep(.100, .112, abs(vFlank.y)); wash = mix(wash, vec3(.060, .098, .112), min(fin, 1.) * .8);
    vec3 albedo = mix(wash, wash * (.55 + 1.3 * dot(fine, vec3(.33))), .35); albedo = mix(albedo, fine * vec3(1.06, 1.03, .97), .85 * head);

    float flank=(1.-smoothstep(.31,.45,abs(vFlank.x)))*(1.-smoothstep(.002,.022,abs(y+.012)));
    vec2 scales=vFlank*vec2(42.,64.); float visibleScale=1.-smoothstep(.19,.48,max(fwidth(scales.x),fwidth(scales.y))), arc=cos(6.28318*scales.x+1.4*sin(scales.y*6.28318));
    albedo+=vec3(.060,.082,.088)*flank*(1.+.36*visibleScale*arc);
    vec3 sky = vec3(.55, .66, .82), sea = vec3(.34, .42, .46), sun = vec3(1., .91, .76) * 1.3;
    float d = max(dot(N, uSun), 0.); d = mix(d, .16 + .62 * smoothstep(.20, .30, d + lay * 3.) + .22 * smoothstep(.62, .72, d), .7 * (1. - head));
    vec3 c = albedo * (mix(sea, sky, N.y * .5 + .5) * 1.05 + sun * d);
    float lum = dot(albedo, vec3(.3, .55, .15));
    float spec = pow(max(dot(N, normalize(uSun + V)), 0.), 60.) * (.5 + 1.5 * lum) * uWet;
    float fres = pow(1. - max(dot(N, V), 0.), 4.);
    c += sun * spec + sky * fres * .36 * uWet;
    c += flank * uWet * vec3(.28,.235,.15) * smoothstep(.54,.94,dot(reflect(-V,N),uSun));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,Hu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,_3=`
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
  }`,R3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${Hu}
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
  }`,A3=`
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
  }`,L3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,H3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,C3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,B3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${Hu}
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
  }`;function Cu({scene:e,camera:t,rand:o=Math.random}){let n=(P,W)=>P+(W-P)*o(),a=0,c=[0,1,2].map(()=>{let P={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:Lu},uSea:{value:An},uWet:{value:1}},W=new Le(new Qe,new Rt({uniforms:P,vertexShader:k3,fragmentShader:T3,side:Ye,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:P,leap:null}}),s=c[0].mesh,l=!1;function d(P){P.material.map&&(P.material.map.colorSpace=Lo);for(let W of c)W.mesh.geometry=P.geometry,W.u.uMap.value=P.material.map;l=!0}let u=new H1(1,1,1,48,8,!0),h=Array.from({length:6},()=>{let P={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:Lu},uC:{value:new Q}},W=new Le(u,new Rt({uniforms:P,vertexShader:_3,fragmentShader:R3,transparent:!0,depthWrite:!1,side:Ye,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:P,t0:-1e9,life:1}}),i=new si(.5,40).rotateX(-Math.PI/2),m=Array.from({length:6},()=>{let P={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new Q}},W=new Le(i,new Rt({uniforms:P,vertexShader:C3,fragmentShader:B3,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,W.renderOrder=-1,e.add(W),{mesh:W,u:P,t0:-1e9,life:1,r:.5}}),p=new Yn(1,1),f=Array.from({length:8},()=>{let P={uAge:{value:0},uOpacity:{value:.2}},W=new Le(p,new Rt({uniforms:P,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:H3,transparent:!0,depthWrite:!1,fog:!1}));return W.visible=!1,W.frustumCulled=!1,e.add(W),{mesh:W,u:P,t0:-1e9,life:1.3,p:new Q,size:.4}}),x=160,v=new Qe,k=new Float32Array(x*12),E=[];for(let P=0;P<x;P++){k.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],P*12);let W=P*4;E.push(W,W+1,W+2,W,W+2,W+3)}v.setAttribute("position",new Se(k,3)),v.setIndex(E),v.userData.dynamic=!0;let y=new Se(new Float32Array(x*12),3),g=new Se(new Float32Array(x*12),3),b=new Se(new Float32Array(x*4).fill(-1e9),1),w=new Se(new Float32Array(x*4),1);v.setAttribute("aP0",y),v.setAttribute("aV0",g),v.setAttribute("aT0",b),v.setAttribute("aSize",w);let r={uT:{value:0},uPx:{value:.001},uSea:{value:An}},S=new Le(v,new Rt({uniforms:r,vertexShader:A3,fragmentShader:L3,transparent:!0,depthWrite:!1,side:Ye,fog:!1}));S.frustumCulled=!1,S.visible=!1,e.add(S);let z=0,M=-1;function T(P,W,G,ee=a){let oe=z;z=(z+1)%x;for(let ae=oe*4;ae<oe*4+4;ae++)y.setXYZ(ae,P.x,P.y,P.z),g.setXYZ(ae,W.x,W.y,W.z),b.setX(ae,ee),w.setX(ae,G);y.needsUpdate=g.needsUpdate=b.needsUpdate=w.needsUpdate=!0,M=Math.max(M,ee+1.7)}let A=null,C=0,B=[-1e9,-1e9,-1e9,-1e9];function L(P){A=P}let R=P=>P.reduce((W,G)=>a-G.t0>G.life?G:a-W.t0>a-G.t0?W:G,P[0]),H=new Q,_=new Q;function D(P,W,G,ee,oe=0){let ae=G?1+.6*oe:.45,ie=G?.8:.4,de=R(h);de.t0=a,de.life=ie,de.mesh.position.set(P,An-.01,W),de.mesh.visible=!0,de.u.uR0.value=G?.08:.04,de.u.uR1.value=G?.15*ae:.08,de.u.uH.value=G?n(.4,.52)*ae:n(.22,.3),de.u.uSeed.value=o(),de.u.uC.value.set(P,An,W);let me=R(m);me.t0=a,me.life=G?3.2:2,me.r=G?.55*ae:.3,me.mesh.position.set(P,An+.004,W),me.mesh.visible=!0,me.u.uSeed.value=o(),me.u.uC.value.set(P,An,W);let be=Math.round(G?n(22,34)*Math.min(ae,1.4):n(8,12)),ke=de.u.uR1.value;for(let we=0;we<be;we++){let Te=n(0,Math.PI*2),Re=n(55,80)*Math.PI/180,Ie=G?n(1.5,3):n(1.1,2.2);H.set(P+Math.cos(Te)*ke*.8,An+n(.02,.12),W+Math.sin(Te)*ke*.8),_.set(Math.cos(Te)*Math.cos(Re)*Ie+ee.x*.15,Math.sin(Re)*Ie,Math.sin(Te)*Math.cos(Re)*Ie+ee.z*.15),T(H,_,n(.015,.03),a+(G?.06:0)+n(0,.05))}if(G)for(let we=0;we<3;we++){let Te=R(f);Te.t0=a+.05*we,Te.life=n(1,1.5),Te.size=n(.35,.6)*ae,Te.p.set(P+n(-.15,.15),An+n(.1,.25),W+n(-.15,.15)),Te.u.uOpacity.value=n(.05,.1)}if(A){let we=C;C=(C+1)%4,A[we].set(P,W,0,G?1:.6),B[we]=a}}let F=new xo,$=new xo,Z=new Pe,K=new Q(0,1,0),ne=new Q(0,0,1),te=new Q,q=new Q,re=new Q;function X(P,W,G=n(0,Math.PI*2)){let ee=l&&c.find(We=>!We.leap);if(!ee)return!1;let oe=n(.5,.66),ae=n(.4,.75),ie=.55*oe,de=ae+ie,me=Math.sqrt(2*de/ma),be=2*me,ke=ma*me,we=n(1.7,2.6),Te=we/be,Re=(ke-Math.sqrt(ke*ke-2*ma*ie))/ma,Ie=o()<.55?n(.6,1):n(0,.3);return ee.leap={t0:a,L:oe,dur:be,vy:ke,vh:Te,dir:new Q(Math.cos(G),0,Math.sin(G)),x0:P,z0:W,depth:ie,tOut:Re,tIn:be-Re,roll:(o()<.5?-1:1)*(.15+.75*Ie),slap:Ie,kick:o()<.5?-1:1,phase:n(0,6.28),crossed:0},ee.mesh.scale.setScalar(oe),ee.mesh.visible=!0,!0}let J=[];function I(P){if(!l)return!1;let W=a,G=n(0,Math.PI*2),ee=null;for(let oe of P){let ae=oe===ee;ee=oe,ae||(G=n(0,Math.PI*2)),J.push({at:W,x:oe.x+(ae?n(-1.6,1.6):0),z:oe.z+(ae?n(-1.6,1.6):0),a:G+n(-.5,.5)}),W+=ae?n(.25,1.1):n(.4,2.2)}return!0}function Y(P,W,G){return G.set(P.x0+P.dir.x*P.vh*W,An-P.depth+P.vy*W-.5*ma*W*W,P.z0+P.dir.z*P.vh*W)}function O(P,W){let G=P.leap,ee=a-G.t0,oe=P.u;if(ee>G.dur+.25){P.leap=null,P.mesh.visible=!1;return}Y(G,ee,P.mesh.position);let ae=Math.max(0,ee-.05);q.set(G.dir.x*G.vh,G.vy-ma*ae,G.dir.z*G.vh),Z.lookAt(q,te,K),F.setFromRotationMatrix(Z);let ie=Math.min(1,Math.max(0,(ee-G.tOut)/Math.max(G.tIn-G.tOut,.01)));F.multiply($.setFromAxisAngle(ne,G.roll*(ie*ie*(3-2*ie)))),P.mesh.quaternion.copy(F);let de=ee-G.tOut,me=ee<G.tOut?1:Math.exp(-Math.max(0,de)/.12);G.phase+=W*(ee<G.tOut?8:5)*6.2832,oe.uPhase.value=G.phase,oe.uAmp.value=.1*me+.012,oe.uFlex.value=G.kick*.5*(.15*j(.55,.95,ie)-.1*Math.exp(-Math.max(0,de)/.1)*(ee>G.tOut?1:0)),de>0&&de<.22&&o()<Math.min(1,W*50)&&(P.mesh.localToWorld(re.set(0,0,-.42)),T(re,q.clone().multiplyScalar(.5).add(_.set(n(-.4,.4),n(-.2,.5),n(-.4,.4))),n(.025,.045))),G.crossed===0&&ee>=G.tOut&&(G.crossed=1,Y(G,G.tOut,H),D(H.x,H.z,!1,q)),G.crossed===1&&ee>=G.tIn&&(G.crossed=2,Y(G,G.tIn,H),D(H.x,H.z,!0,q,G.slap))}function j(P,W,G){let ee=Math.min(1,Math.max(0,(G-P)/(W-P)));return ee*ee*(3-2*ee)}function N(P){a+=P;for(let W=J.length-1;W>=0;W--)if(a>=J[W].at){let G=J.splice(W,1)[0];X(G.x,G.z,G.a)}for(let W of c)W.leap&&O(W,P);for(let W of h){let G=(a-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G)}for(let W of m){let G=(a-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G,W.mesh.scale.setScalar(2*W.r*(.45+.55*(1-Math.pow(1-Math.min(1,G*3),2)))))}for(let W of f){let G=(a-W.t0)/W.life;W.mesh.visible=G>=0&&G<=1,W.mesh.visible&&(W.u.uAge.value=G,W.mesh.position.copy(W.p).y+=.12*G*W.life,W.mesh.quaternion.copy(t.quaternion),W.mesh.scale.setScalar(W.size*(.7+.6*G)))}if(S.visible=a<M,r.uT.value=a,S.visible&&(r.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),A)for(let W=0;W<4;W++){let G=a-B[W];G>4.5?A[W].w=0:A[W].z=G}}return{fish:s,fishes:c.map(P=>P.mesh),setModel:d,setRipples:L,start:X,school:I,update:N,splash:D,parts:{crowns:h,foams:m,mists:f,drops:S},get active(){return J.length>0||c.some(P=>P.leap)},get ready(){return l}}}var{sin:pa,cos:ls,PI:ha,min:Mr,max:Er,hypot:D3,abs:Pu}=Math,lc=2*ha,P3=(e,t,o)=>e+(t-e)*o;var go=6,va=7,Bu=[.9,1.02,1.08,1.04,.92,.66],W3=.088,Du={full:[0,3,1,4,0,2,5,go,go,go,go,go,va,va],light:[0,3,1,4,2,go,go,go,va,va]},F3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],N3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],O3=(e,t)=>{let o=e.length-1,n=Mr(o-1e-6,Er(0,t*o)),a=Math.floor(n),c=n-a,s=l=>e[Er(0,Mr(o,l))];return[0,1].map(l=>{let d=s(a-1)[l],u=s(a)[l],h=s(a+1)[l],i=s(a+2)[l];return .5*(2*u+(h-d)*c+(2*d-5*u+4*h-i)*c*c+(3*u-d-3*h+i)*c*c*c)})};function I3(e,t,o){let n=O3(t?N3:F3,o),a=(l,d)=>Er(0,1-Pu(o-l)/d),c=Er(0,Mr(1,(n[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*a(.5,.09):.1*a(.34,.07)-.05*a(.46,.12)),e>=2&&e<=4&&(s+=c*(t?.022*ls(o*lc*11)+(e===2?0:.1*a(.5,.06)):.016*ls(o*lc*14)+.055*a(.41,.05)-.045*a(.56,.1))),e===5&&(s-=t?.05:.03*a(.4,.2)),[n[0]*s,n[1]*s]}function q3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},o={pos:[],nor:[],part:[],ink:[],index:[]},n=(s,l,d,u,h)=>(s.pos.push(...l),s.nor.push(...d),s.part.push(...u),s.ink.push(...h),s.pos.length/3-1);e.forEach((s,l)=>{let d=l*7%10/10,u=(i,m)=>i.forEach(([p,f,x,v,k],E)=>{let y=i[Er(0,E-1)],g=i[Mr(i.length-1,E+1)],b=-(g[1]-y[1])/(Pu(g[0]-y[0])+1e-6);for(let w=0;w<m;w++){let r=w/m*lc,S=D3(1,b),z=n(t,[f*ls(r),v+x*pa(r),p],[ls(r)/S,pa(r)/S,b/S],[l,0,d,s],k);if(E){let M=z-m,T=z-w+(w+1)%m;t.index.push(M,T-m,z,T-m,T,z)}}}),h=(i,m,p)=>i.forEach((f,x)=>{let v=n(t,[f[0]-m,f[1],f[2]],[0,1,0],[l,0,d,s],p);n(t,[f[0]+m,f[1]+m,f[2]],[0,1,0],[l,0,d,s],p),x&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(s<6){let i=W3*Bu[s],m=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],p=m.map(x=>x*.42),f=Bu[s];u([[-.03,3e-4,3e-4,0,p],[-.0285,.0026,.0024,0,p],[-.024,.0033,.003,0,p],[-.0205,.0024,.0024,0,p],[-.016,.0044,.0044,4e-4,m],[-.008,.0054,.0052,6e-4,m],[-.001,.004,.004,0,m],[.004,.0032,.0031,0,p],[.014,.0036,.0034,-4e-4,p],[.026,.0026,.0025,-.0012,p],[.035,4e-4,4e-4,-.002,p]].map(([x,v,k,E,y])=>[x*f,v*f,k*f,E*f,y]),8);for(let x of[-1,1]){h([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(v=>v.map(k=>k*f)),42e-5*f,[.1,.075,.055]),h([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(v=>v.map(k=>k*f)),.0011*f,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])h([[x*.003,-.003,v],[x*.009,-.004,v-.003],[x*.012,-.013,v-.001]].map(k=>k.map(E=>E*f)),4e-4*f,[.08,.06,.045])}for(let x of[-1,1])for(let v of[1,0]){let E=[.34,.72,1],y=v?5e-4:-.0085,g=n(t,[x*.0028*f,.0016,y*f],[0,1,0],[l,x*(1+v),0,s],[0,0,0]),b=E.map(w=>Array.from({length:27},(r,S)=>{let[z,M]=I3(s,v,S/26).map(A=>A*w),T=.055*pa(Mr(1,z)*ha)+(v?0:.01);return n(t,[x*(.0028*f+z*i),.0016+T*i,y*f-M*i],[-x*.16*ls(Mr(1,z)*ha),1,0],[l,x*(1+v),w,s],[z,M,S/26])}));for(let w=0;w<26;w++){t.index.push(g,b[0][w],b[0][w+1]);for(let r of[0,1])t.index.push(b[r][w],b[r+1][w],b[r][w+1],b[r][w+1],b[r+1][w],b[r+1][w+1])}}}else if(s===go){let i=[.016,.014,.013],m=[.62,.37,.03],p=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,i],[-.0172,.0034,.0032,-.001,i],[-.0135,.0043,.0042,-6e-4,i],[-.0112,.004,.004,0,m],[-.0085,.0068,.0066,8e-4,m],[-.0062,.0077,.0075,.001,i],[-.001,.0076,.0074,8e-4,i],[.0015,.0066,.0064,4e-4,m],[.004,.008,.0076,2e-4,m],[.0058,.0085,.0081,0,i],[.011,.0084,.0079,-8e-4,i],[.0128,.0078,.0074,-.0012,p],[.0168,.0052,.005,-.0024,p],[.019,4e-4,4e-4,-.0032,p]],10);for(let f of[-1,1]){h([[f*.0012,.0016,-.0168],[f*.0036,.0052,-.0205],[f*.0052,.0034,-.0238]],45e-5,i),[-.008,-.004,.001].forEach((x,v)=>h([[f*.0045,-.004,x],[f*.0085,-.0075,x+.001+.002*v],[f*.0075,-.0125,x+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:i));for(let x of[0,1])a(l,f,x,x?.0125:.0185,x?.0052:.0068,[f*.0052,.0062,x?-.001:-.004],s,.28)}}else{let i=[.1,.3,.06],m=[.02,.2,.52],p=[.012,.022,.03],f=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,f],[-.032,.0048,.0036,0,f],[-.0285,.0062,.0046,0,f],[-.025,.005,.004,0,f],[-.0238,.0022,.0022,0,p],[-.0215,.0046,.0048,2e-4,i],[-.014,.0062,.0068,8e-4,i],[-.007,.0052,.0056,4e-4,i],[-.003,.0034,.0034,0,p]];for(let v=0;v<=18;v++){let k=v/18;x.push([k*.078,P3(.0032,.0021,k**.6)*(1+.22*Er(0,k-.8)*5),.0024,-.0016*pa(k*ha*.9)-.004*k*k,v%2?m:v%4?[.016,.11,.3]:p])}x.push([.08,3e-4,3e-4,-.004,p]),u(x,8);for(let v of[-1,1]){h([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,p);for(let k of[0,1])a(l,v,k,.064,k?.0185:.015,[v*.003,.0062,k?-.005:-.015],s,k?-.1:.1)}}});function a(s,l,d,u,h,i,m,p){let f=m===go?7:12,x=-1;for(let v=0;v<=f;v++){let k=v/f,E=h*(m===go?pa(ha*(.08+.88*k))**.7:Mr(1,.22+3.2*k)**.7*(1-Er(0,(k-.72)/.28)**2.2)**.5*(d?1-.25*k:.78+.22*k)),y=-p*u*k,g=[.38,-.62].map(b=>n(o,[i[0]+l*k*u,i[1]+.04*u*pa(k*ha),i[2]+y-b*E],[0,1,0],[s,l*(1+d),k,m],[k*u,b*E,b>0?0:1]));x>=0&&o.index.push(x,x+1,g[0],x+1,g[1],g[0]),x=g[0]}}let c=s=>{let l=new Qe;for(let[d,u,h]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])l.setAttribute(d,new $e(h,u));return l.setIndex(s.index),l.boundingSphere=new Mo(new Q,1e4),l};return{solid:c(t),clear:c(o)}}var G3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock, flyAll; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; h.w *= flyAll; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Wu=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,V3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,U3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Wu}
${V3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),$3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Wu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Fu({scene:e,phone:t=!1}){let o=t?Du.light:Du.full,n=o.length,a=Array.from({length:n},()=>new _t),c=Array.from({length:n},()=>new _t),s={value:0},l={value:1},{solid:d,clear:u}=q3(o),h={flyAt:{value:a},flyHow:{value:c},flyClock:s,flyAll:l},i=(v,k,E)=>{let y=new Le(v,new Rt({uniforms:h,vertexShader:G3(n),fragmentShader:k,side:Ye,fog:!1,...E}));return y.frustumCulled=!1,y.visible=!1,y.matrixAutoUpdate=!1,e.add(y),y},m=i(d,U3,{}),p=i(u,$3,{transparent:!0,depthWrite:!1});m.name="insects",p.name="insect_wings",p.renderOrder=3;let f=v=>o.flatMap((k,E)=>(v==="butterfly"?k<6:k===v)?[E]:[]);function x(v,k,E,y,g,b,w,r,S=1){a[v].set(k,E,y,g),c[v].set(b,w,r,S)}return{mesh:m,wings:p,roll:o,of:f,pose:x,at:a,how:c,clock:s,all:l,held:!1,away:v=>{c[v].w=0},show(){m.visible=c.some(v=>v.w>0),p.visible=o.some((v,k)=>v>=go&&c[k].w>0)}}}var{sin:zo,cos:rr,PI:uc,min:j3,max:K3,abs:dc,hypot:Nu,sqrt:Iu}=Math,xa=2*uc,X3=(e,t,o)=>e+(t-e)*o,Ei=[36,52],dn=.02,mc=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],Y3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Z3=(e,t)=>{let o=e-xt.centre[0],n=t-xt.centre[1];return dc(o*xt.axis[0]+n*xt.axis[1])<5.5&&dc(n*xt.axis[0]-o*xt.axis[1])<2.4},Ou=[-.72,-.17];function qu(e){let t=5190,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=[];for(let a of mc){let c=[];for(let s=0;s<9e3&&c.length<a.pads;s++){let l=o()*xa,d=a.r*Iu(o()),u=a.at[0]+rr(l)*d*1.25,h=a.at[1]+zo(l)*d,i=o()*xa,m=o(),p=e(u,h);if(p==null||p<Ou[0]||p>Ou[1]||Y3.some(([x,v,k])=>Nu(u-x,h-v)<k)||Z3(u,h))continue;let f=.085+.085*m**1.3;c.some(x=>Nu(x[0]-u,x[2]-h)<.98*(x[3]+f))||c.push([u,p,h,f,i,m])}n.push(...c)}return{pads:n}}function Gu(e,{level:t,time:o},n=!1){let a=qu(e).pads,c=[],s=[],l=[],d=[],u=n?16:22,h=(x,v,k)=>(c.push(...x),s.push(v[0],v[1]),l.push(...k),c.length/3-1);for(let[x,,v,k,E,y]of a){let g=y>.82?.02:.004,b=[0,.5,.86,1],w=c.length/3;b.forEach((r,S)=>{for(let z=0;z<=u;z++){let M=E+.2+(xa-.4)*z/u,T=1+.03*zo(M*5+y*30)+.02*zo(M*9),A=k*r*(S?T:0),C=S?1:0;h([x+rr(M)*A*C,dn+.007+g*r**4*(1+.5*zo(M*3+y*9))+.0025*r*r*zo(M*4+y*20),v+zo(M)*A*C],[x,v],[y*.9,(M-E)/xa,r])}});for(let r=0;r<b.length-1;r++)for(let S=0;S<u;S++){let z=w+r*(u+1)+S;r&&d.push(z,z+1,z+u+1),d.push(z+1,z+u+2,z+u+1)}}let i=a.filter((x,v)=>v%4===1&&x[5]<.8);i.forEach(([x,,v,k,E,y],g)=>{let b=E+3,w=x+rr(b)*k*1.05,r=v+zo(b)*k*1.05,S=.07+.02*(y*7.3%1),z=g%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([T,A,C,B,L],R)=>{for(let H=0;H<T;H++){let _=E+(H+R*.37)/T*xa,D=S*A,F=X3(1.35,C,z),$=rr(_),Z=zo(_),K=c.length/3;for(let ne=0;ne<=3;ne++)for(let te=-1;te<=1;te++){let q=ne/3,re=B/.024*.3*S*zo(uc*j3(1,.12+q*.8))**.8*(ne===3?.1:1)*te,X=D*zo(F)*q+D*.22*q*q-D*.16*(1-dc(te))*zo(uc*q);h([w+$*(D*rr(F)*q+.006)-Z*re,dn+.012+.004*R+X,r+Z*(D*rr(F)*q+.006)+$*re],[x,v],[L+y*.9,te,q])}for(let ne=0;ne<3;ne++)for(let te=0;te<2;te++){let q=K+ne*3+te;d.push(q,q+1,q+3,q+1,q+4,q+3)}}}),z===1)for(let T=0;T<14;T++){let A=T*2.4,C=.004+.016*Iu(T/14),B=rr(A),L=zo(A),R=dn+.03+.014*(1-T/20),H=c.length/3;h([w+B*C*.5-L*.002,dn+.018,r+L*C*.5+B*.002],[x,v],[3,0,0]),h([w+B*C*.5+L*.002,dn+.018,r+L*C*.5-B*.002],[x,v],[3,0,0]),h([w+B*C*1.3,R,r+L*C*1.3],[x,v],[3,0,1]),d.push(H,H+1,H+2)}});let m=new Qe;m.setAttribute("position",new $e(c,3)),m.setAttribute("floats",new $e(s,2)),m.setAttribute("made",new $e(l,3)),m.setIndex(d),m.computeVertexNormals();{let x=m.attributes.normal;for(let v=0;v<x.count;v++)x.getY(v)<0&&x.setXYZ(v,-x.getX(v),-x.getY(v),-x.getZ(v))}let p=new Et({side:Ye});p.name="water_lilies",p.customProgramCacheKey=()=>"water-lilies",p.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:o}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${dn.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(dn-.05).toFixed(3)}, floats.y), smoothstep(${Ei[0].toFixed(1)}, ${Ei[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",Q3)};let f=new Le(m,p);return f.name="water_lilies",f.userData.pads=a.length,f.userData.flowers=i.length,m.computeBoundingSphere(),f}var fc={toward:[-.866,-.5],run:1.02};function Vu(e,{level:t},o=!1){let n=o?9:14,a=[],c=[],s=[];for(let[h,,i,m,p]of qu(e).pads){let f=K3(.03,dn-e(h,i)),x=f*fc.run;for(let[v,k,E,y,g,b]of[[-.012,-.008,1.02,1.2,0,.34],[fc.toward[0]*x,fc.toward[1]*x,.84,1.1+.35*f,f/1.33,.52*Math.exp(-f*.9)]]){let w=a.length/3,r=h+v,S=i+k,z=(M,T,A)=>{a.push(r+rr(T)*m*M,dn+.0035,S+zo(T)*m*M),c.push(g,A)};z(0,0,b);for(let[M,T]of[[E*.82,b],[E*y,0]])for(let A=0;A<n;A++)z(M,p+A/n*xa,T);for(let M=0;M<n;M++){let T=w+1+M,A=w+1+(M+1)%n;s.push(w,A,T,T,A,T+n,A,A+n,T+n)}}}let l=new Qe;l.setAttribute("position",new $e(a,3)),l.setAttribute("shade",new $e(c,2)),l.setIndex(s),l.computeBoundingSphere();let d=new Rt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:Ye,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${dn.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Ei[0]*.7).toFixed(1)}, ${Ei[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Le(l,d);return u.name="lily_shade",u.renderOrder=2,u}var Q3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var fs=.02,pc=new Q(14,0,0),ga={c:new Q(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Uu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var ya=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function J3(e,t={},{side:o=Ye,blending:n=f1}={}){return new Rt({uniforms:{uColor:{value:new Ze},uColor2:{value:new Ze},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:o,blending:n,fog:!1})}function $u({scene:e,camera:t,groundY:o,still:n=!1,lightTier:a=!1,wind:c=null,seed:s=Math.random()*1e9|0}){let l=Uu(s),d=(U,V)=>U+(V-U)*l(),u=0,h=new Q,i=new Q;function m(U,V,se=.7){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let ce=Math.atan2(h.x,h.z)+(l()-.5)*se,le=d(U,V);return new Q(t.position.x+Math.sin(ce)*le,0,t.position.z+Math.cos(ce)*le)}let p=Fu({scene:e,phone:a}),f=p.of("butterfly").map(U=>({id:U,ph:l()*10,pos:new Q,vel:new Q,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],v={x0:-14,x1:38,z0:-20,z1:18},k=()=>!1;function E(U,V,se){for(let ce=0;ce<30;ce++){let le=U?new Q(U.x+d(-se,se),0,U.z+d(-se,se)):new Q(d(v.x0,v.x1),0,d(v.z0,v.z1));if(!(U&&Math.hypot(le.x-U.x,le.z-U.z)<V)&&o(le.x,le.z)>.25&&!k(le.x,le.z))return le}return null}let y=!1,g=!1,b=d(15,35);function w(U){let V=f[0],se=U?new Q(U.x,0,U.z):E(m(5,8,.3),0,1.5);return se?(V.pos.set(se.x,o(se.x,se.z)+V.h,se.z),V.goal=E(se,1,3),g=!0,!0):!1}let r=(U,V)=>(U[0]-V[0])**2+(U[1]-V[1])**2+(U[2]-V[2])**2;function S(U,V){let se=x.filter(ce=>ce[3]>1&&!f.some(le=>le!==U&&le.perch&&r(le.perch,ce)<.06));return se.length?(U.perch=V||se[Math.floor(l()*se.length)],U.sat=0,U.stay=d(9,26),!0):!1}function z(U,V,se,ce){let le=U.perch,he=i.set(le[0]-U.pos.x,0,le[2]-U.pos.z),ve=he.length(),Ke=le[1]+.012;if(U.sat){U.sat+=V,U.pos.lerp(i.set(le[0],Ke,le[2]),Math.min(1,V*5));let Fe=.16+1.3*ya(-.1,.75,Math.sin(se*.55)+.35*Math.sin(se*1.9));U.open+=(Fe-U.open)*Math.min(1,V*3.2),(U.sat>U.stay||t.position.distanceToSquared(U.pos)<.12)&&(U.perch=null,U.rest=0,U.goal=E(U.pos,2,6)||E()||U.goal,U.vel.set(0,0,.6))}else{let Fe=Math.min(1.1,.25+ve*.9),bt=Math.atan2(he.z,he.x)+Math.min(1,ve)*(.8*Math.sin(se*.9)+.5*Math.sin(se*2.3));U.vel.lerp(i.set(Math.cos(bt)*Fe,0,Math.sin(bt)*Fe),Math.min(1,V*4)),ve<.25?(U.pos.x+=(le[0]-U.pos.x)*Math.min(1,V*3.5),U.pos.z+=(le[2]-U.pos.z)*Math.min(1,V*3.5)):U.pos.addScaledVector(U.vel,V);let dt=Ke+Math.min(.7,ve*.6)+.06*Math.sin(se*3.1)*Math.min(1,ve);U.pos.y+=(dt-U.pos.y)*Math.min(1,V*3),U.vel.lengthSq()>1e-4&&ve>.12&&(U.yaw=Math.atan2(-U.vel.x,-U.vel.z)),U.open=.22+1.02*(.5+.5*Math.sin(se*24)),ve<.02&&Math.abs(Ke-U.pos.y)<.02&&(U.sat=.001)}p.pose(U.id,U.pos.x,U.pos.y,U.pos.z,U.yaw,.03*Math.sin(se*1.3),U.sat?.22:.1,U.open,ce)}let M=p.of(go).map(U=>({id:U,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function T(U){let V=U.to||x[Math.floor(l()*x.length)],se=null;for(let ce=0;ce<14;ce++){let le=x[Math.floor(l()*x.length)],he=r(le,V);he>.004&&!M.some(ve=>ve.to===le)&&(!se||he<r(se,V)&&l()<.85)&&(se=le)}U.from=V,U.to=se||V,U.t0=u,U.fly=.7+Math.sqrt(r(U.from,U.to))/.85,U.hold=d(1.2,5)}function A(){if(!x.length||n&&!C){M.forEach(U=>p.away(U.id));return}for(let U of M){(!U.to||u-U.t0>U.fly+U.hold)&&T(U);let V=Math.min(1,(u-U.t0)/U.fly),se=ya(0,1,V),ce=Math.sin(V*Math.PI),le=u*1.7+U.ph,he=[0,1,2].map(Fe=>U.to[Fe]-U.from[Fe]),ve=V>=1,Ke=ve?.9*Math.sin(le*.8):0;if(V<.85&&he[0]*he[0]+he[2]*he[2]>1e-4){let Fe=Math.atan2(-he[0],-he[2]);U.yaw+=Math.atan2(Math.sin(Fe-U.yaw),Math.cos(Fe-U.yaw))*.12}p.pose(U.id,U.from[0]+he[0]*se+.05*ce*Math.sin(le*3.1),U.from[1]+he[1]*se+.012+ce*(.07+.05*Math.sin(le*2.3)),U.from[2]+he[2]*se+.05*ce*Math.cos(le*2.7),U.yaw+Ke,.1*ce*Math.sin(le*3.1),ve?.35+.08*Math.sin(le*4):-.12,ve?0:1)}}let C=!1;function B(U){if(y||(y=!0,f.forEach(V=>{let se=E();se&&(V.pos.set(se.x,o(se.x,se.z)+.85,se.z),V.goal=E(se,2,8))})),n&&!g){f.forEach(V=>p.away(V.id));return}if(!n&&u>=b){let V=f[Math.floor(l()*f.length)],se=E(m(4,9,.5),0,1.5);se&&(V.goal=se),b=u+d(30,70)}f.forEach((V,se)=>{if(!V.goal)return;let ce=u+V.ph,le=!n||V===f[0]||V.stay>1e5?1:0;if(V.perch){z(V,U,ce,le);return}let he=i.set(V.goal.x-V.pos.x,0,V.goal.z-V.pos.z),ve=he.length();if(ve<.6&&(V.rest+=U,V.rest>d(.5,3))){if(x.length&&l()<.3&&S(V))return;V.goal=l()<.75?E(V.pos,2,7)||V.goal:E()||V.goal,V.rest=0}let Ke=Math.atan2(he.z,he.x)+1.1*Math.sin(ce*.9)+.6*Math.sin(ce*2.3+se),Fe=(ve<.6?.35:1.1)*(.75+.35*Math.sin(ce*3.1));if(V.vel.lerp(new Q(Math.cos(Ke)*Fe,0,Math.sin(Ke)*Fe),Math.min(1,U*3)),k(V.pos.x,V.pos.z)){let Gt=E();Gt&&(V.pos.set(Gt.x,o(Gt.x,Gt.z)+V.h,Gt.z),V.goal=E(Gt,2,8)||Gt)}else k(V.pos.x+V.vel.x*U,V.pos.z+V.vel.z*U)?(V.vel.multiplyScalar(-.6),V.goal=E(V.pos,2,7)||E()||V.goal):V.pos.addScaledVector(V.vel,U);k(V.goal.x,V.goal.z)&&(V.goal=E(V.pos,2,7)||E()||V.goal);let bt=Math.sin(ce*24)*(Math.sin(ce*.7+se)>-.55?1:.12),dt=o(V.pos.x,V.pos.z);!(dt>.1)&&V.goal&&(V.goal=E(V.pos,0,4)||E()),V.pos.y+=(Math.max(dt,.02)+V.h+.3*Math.sin(ce*.8+se)+.08*bt-V.pos.y)*Math.min(1,U*4),V.vel.lengthSq()>1e-6&&(V.yaw=Math.atan2(-V.vel.x,-V.vel.z)),V.open=.22+1.02*(.5+.5*bt),p.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.15*Math.sin(ce*1.7),.12,V.open,le)})}let L=p.of(va).map(U=>({id:U,pos:new Q,yaw:0,from:new Q,to:new Q,t0:0,hold:0})),R=null,H=d(8,18);function _(){t.getWorldDirection(h);let U=mc.filter(({at:[V,se]})=>{let ce=V-t.position.x,le=se-t.position.z,he=Math.hypot(ce,le);return he>2&&he<24&&(ce*h.x+le*h.z)/he>.3});if(U.length){let{at:[V,se]}=U[Math.floor(l()*U.length)];return new Q(V,fs,se)}for(let V=0;V<24;V++){let se=m(3,16,1.1),ce=o(se.x,se.z);if(ce>-.25&&ce<.18)return se.y=Math.max(ce,fs),se}return null}function D(U){let V=U||_();if(!V)return!1;let se=l()<.6?1:2;return R={t0:u,dur:d(26,48),c:V,n:se},L.forEach((ce,le)=>{ce.from.set(V.x+d(-1,1),V.y+d(.9,1.4),V.z+d(-1,1)),ce.to.copy(ce.from),ce.t0=u,ce.hold=d(.6,2),ce.pos.copy(ce.from),le>=se&&p.away(ce.id)}),!0}function F(){if(!R){!n&&u>=H&&!D()&&(H=u+10);return}let U=u-R.t0;if(U>R.dur){R=null,L.forEach(V=>p.away(V.id)),H=u+d(14,40);return}L.forEach((V,se)=>{if(se>=R.n)return;let ce=(u-V.t0)/.45;if(ce>=1&&u-V.t0>.45+V.hold){V.from.copy(V.pos);let Ke=R.c;V.to.set(Ke.x+d(-2.2,2.2),0,Ke.z+d(-2.2,2.2)),V.to.y=Math.max(o(V.to.x,V.to.z),fs)+d(.85,1.5),U>R.dur-2&&(V.to.y+=6),V.t0=u,V.hold=d(.5,2.2)}let le=ya(0,1,Math.min(1,ce));V.pos.lerpVectors(V.from,V.to,le),V.pos.y+=.02*Math.sin(u*7+se);let he=V.to.clone().sub(V.from);if(he.lengthSq()>1e-6){let Ke=Math.atan2(-he.x,-he.z);V.yaw+=Math.atan2(Math.sin(Ke-V.yaw),Math.cos(Ke-V.yaw))*.2}let ve=ce>0&&ce<1?Math.sin(ce*Math.PI):0;p.pose(V.id,V.pos.x,V.pos.y,V.pos.z,V.yaw,.12*Math.sin(u*2.1+se)*(1-ve),-.3*ve,1,Math.max(0,Math.min(1,U/.8,(R.dur-U)/.8)))})}let $=Cu({scene:e,camera:t,rand:l}),Z=d(4,7),K=new so,ne=new Pe,te=new Q(10,fs+.4,0),q=(U,V)=>{let se=o(U,V);return se===0||se<-.2},re=[0,1,2,3,4,5,6,7].map(U=>[7*Math.cos(U*Math.PI/4),7*Math.sin(U*Math.PI/4)]),X=[10.75,15.08],J=U=>q(U.x,U.z)&&Math.hypot(U.x-X[0],U.z-X[1])>20&&re.every(([V,se])=>o(U.x+V,U.z+se)<.05),I=U=>[0,1,2,3,4,5,6,7].some(V=>{let se=V*Math.PI/4;return[11,16,21].some(ce=>o(U.x+Math.cos(se)*ce,U.z+Math.sin(se)*ce)>.05)});function Y(){for(let U=0;U<80;U++){let V=new Q(d(-40,62),fs+.4,d(-38,48)),se=V.distanceTo(t.position);if(K.containsPoint(V)&&se>8&&se<te.distanceTo(t.position)+4&&J(V)&&I(V))return V}for(let U=0;U<24;U++){let V=m(12,40,.8);if(J(V))return V}return null}function O(U){t.updateMatrixWorld(),ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),K.setFromProjectionMatrix(ne);let V=U||Y();if(!V)return!1;let se=l()<.35?1:l()<.55?2:3,ce=[V];for(let le=1;le<se;le++)ce.push(l()<.45?ce[le-1]:Y()||ce[le-1]);return $.school(ce)}let j=!1;function N(U){if(j=U,U)for(let V of[...$.fishes,...Object.values($.parts).flat().map(se=>se.mesh)])V&&(V.visible=!1)}function P(U){j||($.update(U),!$.active&&!n&&u>=Z&&(Z=u+(O()?d(12,22):2)))}let W=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,G=Array.from({length:5},()=>{let U=J3(W),V=new Le(new Yn(.13,.21),U);return V.visible=!1,e.add(V),{l:V,m:U,st:null}}),ee=d(4,10);function oe(U){let V=G.find(he=>!he.st);if(!V)return;let se=d(0,Math.PI*2),ce=ga.r*Math.sqrt(l()),le=U||new Q(ga.c.x+Math.cos(se)*ce,d(ga.y0,ga.y1),ga.c.z+Math.sin(se)*ce);V.st={t0:u,p0:le.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new Ae(d(.15,.45),d(-.15,.15)),landed:-1},V.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),V.l.visible=!0,V.l.position.copy(le)}function ae(){!n&&u>=ee&&(t.position.distanceTo(ga.c)<70&&oe(),ee=u+d(6,16)),G.forEach(U=>{let V=U.st;if(!V)return;let se=u-V.t0;if(V.landed<0){let ce=V.p0.y-V.fall*se,le=V.p0.x+V.drift.x*se+V.sway*Math.sin(se*6.283/V.per+V.ph),he=V.p0.z+V.drift.y*se+V.sway*.6*Math.cos(se*6.283/V.per+V.ph),ve=o(le,he)+.03;U.l.position.set(le,Math.max(ce,ve),he),U.l.rotation.set(se*V.spin,se*V.spin*.7+V.ph,.9*Math.sin(se*6.283/V.per+V.ph)),ce<=ve&&(V.landed=u,U.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let ce=(u-V.landed)/6;U.m.uniforms.uAlpha.value=1-ya(.5,1,ce),ce>1&&(U.st=null,U.l.visible=!1,U.m.uniforms.uAlpha.value=1)}})}let ie=1.45;function de(){let U=[],V=[],se=[],ce=[],le=[],he=De=>new Ze(De),ve=he("#f3f4f2"),Ke=he("#a4adb5"),Fe=he("#e9bd3c"),bt=he("#1c1c1c");function dt(De,vt,Yt,Ct){return U.push(De[0],De[1],De[2]),V.push(vt.r,vt.g,vt.b),se.push(Yt),ce.push(Ct[0],Ct[1],Ct[2]),U.length/3-1}function eo(De,vt,Yt,Ct,Bt,jo,So=12,un=10,$r=0){let Js=U.length/3;for(let Xe=0;Xe<=un;Xe++){let Ao=Xe/un*Math.PI,Ko=Math.cos(Ao),Sn=Math.sin(Ao);for(let jr=0;jr<=So;jr++){let Xa=jr/So*Math.PI*2,Xo=Sn*Math.cos(Xa),G0=Sn*Math.sin(Xa),$h=typeof jo=="function"?jo(Xo,G0,Ko):jo,s1=1-$r*Math.max(0,-Ko);dt([Xo*Ct*s1,vt+G0*Bt*s1,De+Ko*Yt],$h,-9,[Xo/Ct,G0/Bt,Ko/Yt].map((jh,Zg,Kh)=>jh/Math.hypot(...Kh)))}}for(let Xe=0;Xe<un;Xe++)for(let Ao=0;Ao<So;Ao++){let Ko=Js+Xe*(So+1)+Ao,Sn=Ko+So+1;le.push(Ko,Sn,Ko+1,Ko+1,Sn,Sn+1)}}eo(0,0,.26,.062,.06,(De,vt)=>vt>.35&&Math.abs(De)<.85?Ke:ve,12,10,.45),eo(.265,.04,.06,.042,.045,(De,vt,Yt)=>Yt>.2&&vt>.25&&Math.abs(De)>.55&&Math.abs(De)<.85?bt:ve,8,6),eo(.345,.03,.05,.012,.016,Fe,6,5);{let De=U.length/3,vt=[0,1,0];dt([0,.012,-.18],ve,-9,vt),dt([-.065,.006,-.33],ve,-9,vt),dt([.065,.006,-.33],ve,-9,vt),dt([0,.006,-.315],ve,-9,vt),le.push(De,De+1,De+3,De,De+3,De+2)}let Gt=ie/2,ln=.36,Qs=De=>De<ln?.06+.04*De/ln:.1-.62*(De-ln),Ka=De=>De<ln?-.12+.005*De/ln:-.115-.3*(De-ln);for(let De of[1,-1]){let vt=U.length/3,Yt=14;for(let Ct=0;Ct<=Yt;Ct++){let Bt=.05+(Gt-.05)*Ct/Yt,jo=Qs(Bt),So=Ka(Bt),un=Math.max(0,(Bt-(Gt-.16))/.16),$r=So+(jo-So)*Math.pow(un,1.5)*.92;dt([De*Bt,.03,jo],ve,De*Bt,[0,1,0]),dt([De*Bt,.03,$r],ve,De*Bt,[0,1,0])}for(let Ct=0;Ct<Yt;Ct++){let Bt=vt+2*Ct;le.push(Bt,Bt+1,Bt+2,Bt+1,Bt+3,Bt+2)}}for(let De=0;De<le.length;De+=3){let[vt,Yt,Ct]=[le[De],le[De+1],le[De+2]];if(se[vt]===-9)continue;let Bt=U[Yt*3]-U[vt*3],jo=U[Yt*3+2]-U[vt*3+2],So=U[Ct*3]-U[vt*3],un=U[Ct*3+2]-U[vt*3+2];jo*So-Bt*un<0&&(le[De+1]=Ct,le[De+2]=Yt)}let fn=new Qe;return fn.setAttribute("position",new $e(U,3)),fn.setAttribute("color",new $e(V,3)),fn.setAttribute("span",new $e(se,1)),fn.setAttribute("normal",new $e(ce,3)),fn.setIndex(le),fn.boundingSphere=new Mo(new Q,1),fn}let me=`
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
    }`,be=`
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
    }`,ke=de(),we=5,Te=new Rt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new Q(.84,.24,.485).normalize()}},vertexShader:me,fragmentShader:be,side:Ye,fog:!1}),Re=new Ho;Re.visible=!1,e.add(Re);let Ie=Array.from({length:we},()=>{let U=Te.clone(),V=new Le(ke,U);return V.frustumCulled=!1,Re.add(V),{g:V,m:U,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),We=null,Wt=d(6,12),pt=new Q,Uo=new Q,xe=new Q,Ve=new Q,Oe=new Q,yt=new Q,st=new Pe,ht=new Q(0,1,0),Tt=new xo,Lt=new Q(0,0,1);function ot(){t.getWorldDirection(h),h.y=0,h.lengthSq()<1e-6&&h.set(0,0,-1),h.normalize();let U=pc.clone().sub(t.position).setY(0);U.lengthSq()<1&&U.copy(h),U.normalize();let V=new Q(-U.z,0,U.x),se=pc.clone().addScaledVector(U,d(80,110)).addScaledVector(V,d(-5,15)).setY(0),ce=l()<.35,le=pc.clone().addScaledVector(V,ce?d(2,16):d(24,34)).addScaledVector(U,d(-8,8)).setY(0),he=2+Math.floor(l()*(we-2)),ve=se.distanceTo(le),Ke=V.clone().multiplyScalar(.12).addScaledVector(U,-1).normalize(),Fe=d(3.4,4.4),bt=d(5,9);We={t0:u,n:he,from:se,mid:le,L1:ve,on:Ke,speed:Fe,hold:bt,h0:d(12,16),h1:d(9,13),dur:bt+3+(ve+60)/Fe},Ie.forEach((dt,eo)=>{dt.g.visible=eo<he,dt.r=d(5,10),dt.w=(l()<.75?1:-1)*d(6.5,8.5)/dt.r,dt.ph=d(0,6.28),dt.y=d(-2,2),dt.bout=u+d(0,6),dt.boutLen=d(1.6,3.2),dt.off=[d(-6,6),d(-6,6)]}),Re.visible=!0}function qt(U,V,se){let ce=V-We.hold,le=.3*V+(ce<=0?0:ce<6?We.speed*ce*ce/12:We.speed*(ce-3)),he=le<We.L1?We.from.clone().lerp(We.mid,le/We.L1):We.mid.clone().addScaledVector(We.on,le-We.L1),ve=Math.min(1,le/We.L1),Ke=We.h0+(We.h1-We.h0)*ve*ve*(3-2*ve),Fe=U.ph+U.w*V;return se.set(he.x+U.off[0]+U.r*Math.cos(Fe),Ke+U.y+.8*Math.sin(V*.4+U.ph),he.z+U.off[1]+U.r*Math.sin(Fe))}function ao(){if(!We)if(!n&&u>=Wt)ot();else return;let U=u-We.t0;if(U>We.dur){We=null,Re.visible=!1,Wt=u+d(25,50);return}for(let V=0;V<We.n;V++){let se=Ie[V];qt(se,U,se.g.position),qt(se,U-.1,pt),qt(se,U+.1,Uo),yt.subVectors(Uo,pt).multiplyScalar(5),xe.copy(Uo).add(pt).addScaledVector(se.g.position,-2).multiplyScalar(100),st.lookAt(yt,Oe,ht),se.g.quaternion.setFromRotationMatrix(st),Ve.setFromMatrixColumn(st,0),se.g.quaternion.multiply(Tt.setFromAxisAngle(Lt,-Math.atan2(xe.dot(Ve),9.8))),se.g.scale.setScalar(Math.min(1.5,Math.max(1,se.g.position.distanceTo(t.position)/90))),u>se.bout+se.boutLen&&(se.bout=u+d(3,9),se.boutLen=d(1.4,3));let ce=ya(se.bout,se.bout+.3,u)*(1-ya(se.bout+se.boutLen-.3,se.bout+se.boutLen,u)),le=(u-se.bout)*2.6*6.283+se.flapPh,he=Math.sin(le);se.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+V)+ce*.48*he,se.m.uniforms.uHand.value=-.22+ce*(.3*Math.sin(le-.7)-.05)}}for(let U of[p.mesh,p.wings])U.userData.soon=!0;function Pt(U){$.setRipples(U)}let wt=null,Ht=!1;function vo(){let U=t.position,V=(!n||Ht)&&!j&&U.x>6&&U.x<39&&U.y<9&&Math.abs(U.z)<18;if(!wt&&V){let se=Uu(361),ce=[];for(let he=0;he<(a?44:92);he++){let ve=12+17*se(),Ke=15*se()-8,Fe=o(ve,Ke);Fe>.2&&ce.push(ve,Fe+.33,Ke)}if(!ce.length)return;let le=new Qe;le.setAttribute("position",new $e(ce,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,wt=new L1(le,new Rt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),wt.name="meadow_seeds",e.add(wt)}wt&&(wt.visible=V,wt.material.uniforms.seconds.value=u)}function $o(U){p.held||(p.clock.value=u%512,B(U),A(),F(),p.show())}function fe(U){n||(u+=U),vo(),$o(U),P(n?0:U),ae(),ao()}function Ue(U,V){U==="seeds"?(Ht=!0,vo()):U==="butterflies"?w(V&&new Q(...V)):U==="bees"?C=!0:U==="settle"?f.forEach((se,ce)=>{let le=x.filter(he=>he[3]>1)[ce*9+3];le&&(g=!0,se.goal=new Q(...le),se.pos.set(le[0],le[1]+.012,le[2]),se.yaw=ce*2.1,S(se,le),se.sat=.001,se.stay=1e6,se.pos.y=le[1])}):U==="dragonflies"?D(V&&new Q(...V)):U==="fish"?O(V&&new Q(...V)):U==="leaf"?oe(V&&new Q(...V)):U==="flock"&&ot()}function Ge(U){u+=U,vo(),$o(U),P(U),ae(),ao()}return{update:fe,show:Ue,step:Ge,setRipples:Pt,setQuiet:N,setKeepOut(U){k=U},setPerches(U){x=U},insects:p,get t(){return u},leap:$,parts:{flies:f,darters:L,bees:M,fish:$.fish,leaves:G,flock:Re}}}var ju=`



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
`;function zi(e,t){let[o,n]=t.transition,a=Math.max(0,Math.min(1,(e-o)/(n-o)));return e*(1-t.reduction*a*a*(3-2*a))}function ev(e,t,o){let n=o.originalGround,a=Math.max(0,Math.min(n.N-1,(e-n.x0)/n.cw-.5)),c=Math.max(0,Math.min(n.N-1,(t-n.z0)/n.ch-.5)),s=Math.min(n.N-2,Math.floor(a)),l=Math.min(n.N-2,Math.floor(c)),d=a-s,u=c-l,h=n.h[l*n.N+s],i=n.h[l*n.N+s+1],m=n.h[(l+1)*n.N+s],p=n.h[(l+1)*n.N+s+1];return(h+(i-h)*d)*(1-u)+(m+(p-m)*d)*u}function Ku(e,t,o){if(e.userData.terrainProfile===o.version){console.info("terrain: baked profile "+o.version);return}e.updateMatrixWorld(!0);for(let[c,s]of Object.entries(o.offsets)){let l=e.getObjectByName(c);if(!l)throw Error("Missing grounded landmark: "+c);let d=new t.Vector3(0,s,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d)}e.updateMatrixWorld(!0);let n=e.getObjectByName("WEB_island");if(!n)throw Error("Missing island");let a=new t.Vector3;n.traverse(c=>{if(!c.isMesh)return;let s=c.material.name==="WEB_island_mat",l=c.matrixWorld.clone().invert(),d=c.geometry.attributes.position;for(let u=0;u<d.count;u++){if(a.fromBufferAttribute(d,u).applyMatrix4(c.matrixWorld),s)a.y=zi(a.y,o);else{let h=ev(a.x,a.z,o);a.y+=zi(h,o)-h}a.applyMatrix4(l),d.setXYZ(u,a.x,a.y,a.z)}d.needsUpdate=!0,s&&c.geometry.computeVertexNormals(),c.geometry.computeBoundingBox(),c.geometry.computeBoundingSphere()}),e.userData.terrainProfile=o.version}function Xu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let o=366,n=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;function a(l,d,u,h,i,m){t.beginPath(),t.moveTo(l,d),t.lineTo(u,h),t.lineWidth=i,t.strokeStyle=m,t.stroke()}function c(l,d,u,h,i){let m=Math.hypot(u-l,h-d),p=(n()-.5)*i*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(h-d,u-l));let f=v=>p*4*v*(1-v),x=47+n()*24;for(let v of[-1,1]){let k=v<0?1.21:.85,E=i*(.84+.26*n()),y=w=>E*Math.pow(Math.sin(Math.PI*Math.pow(w,.86)),.74)*(1.14-.28*w);t.beginPath(),t.moveTo(0,0);for(let w=1;w<=20;w++){let r=w/20;t.lineTo(r*m,f(r)+v*y(r)*(w%2?.95+n()*.05:1))}t.quadraticCurveTo(m*.5,p*2,-1,0);let g=t.createLinearGradient(0,0,m,0),b=(w,r,S)=>"rgb("+x*k*w+","+x*k*r+","+x*k*S+")";g.addColorStop(0,b(1.34,1.96,1.05)),g.addColorStop(.56,b(1.9,2.36,1.09)),g.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=g,t.fill(),t.save(),t.clip();for(let w=0;w<17;w++){let r=n()*.8,S=v*i*n()*.8;a(r*m,f(r)+S,(r+.25)*m,f(r+.25)+S+v*i*.4,.8+n()*5,w%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let w=1;w<5;w++){let r=w*.15;t.beginPath(),t.moveTo(r*m,f(r)),t.quadraticCurveTo((r+.073)*m,f(r)+v*y(r)*.65,(r+.26)*m,f(r+.26)+v*y(r+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(m*.5,p*2,m*.88,f(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(n()-.5)*29,u=l%3===0?2:3,h=i=>96+d*Math.sin((186-i)*.018);for(let i=186;i>83;i-=4)a(h(i),i,h(i-4),i-4,2.9,"#826533");for(let i=0;i<u;i++)for(let m of i%2?[1,-1]:[-1,1]){let p=i/(u-1),f=166-66*p-n()*12,x=(1-.24*p)*(.86+.22*n());c(h(f),f,96+m*84*x,f-(18+26*n()+24*p)*x,(17+7*n())*(1-.16*p))}c(h(88),88,70+n()*52,6+n()*12,17+n()*7),t.restore()}let s=new ai(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=Lo,s.userData.bled=!0,s}var co=512,tv={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},ov=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Yu=e=>e-co*Math.round(e/co);function nv(e,t){let{ground:o,tones:n,knots:a,cracks:c,worn:s=0,bare:l}=tv[t],d=756,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,h=(p,f)=>p+(f-p)*u(),i=(p,f)=>{let x=f;for(let[v,k,E]of a){let y=Yu(p-v)/(E*3.4),g=Yu(f-k);x+=Math.sign(g||1)*E*1.05*Math.exp(-y*y)*Math.exp(-Math.abs(g)/(E*1.7))}return x},m=(p,f,x)=>{for(let v of[-co,0,co])for(let k of[-co,0,co])if(!(p.every(([E,y])=>E+v<-20||y+k<-20)||p.every(([E])=>E+v>co+20)||p.every(([,E])=>E+k>co+20))){e.beginPath(),p.forEach(([E,y],g)=>e.lineTo(E+v,y+k-f(g)/2));for(let E=p.length-1;E>=0;E--)e.lineTo(p[E][0]+v,p[E][1]+k+f(E)/2*x);e.fill()}};e.fillStyle=`rgb(${o})`,e.fillRect(0,0,co,co);for(let[p,f,x,v,k,E]of ov)for(let y=0;y<p;y++){let g=u()*co,b=u()*co,w=h(f,x),r=h(v,k),S=(u()-.5)*5,z=9;e.fillStyle=`rgba(${n[Math.floor(u()*n.length)]},${(E*h(.55,1)).toFixed(2)})`,m(Array.from({length:z+1},(M,T)=>{let A=g+(T/z-.5)*w;return[A,i(A,b+S*(T/z-.5))]}),M=>r*Math.sin(Math.PI*(.06+.88*M/z))**.6,1)}for(let p=0;p<s;p++){let f=u()*co,x=u()*co,v=h(40,120),k=h(3,14);for(let E=0;E<26;E++){let y=u()+u()-1,g=u()+u()-1,b=h(10,62)*(1-.5*Math.abs(g)),w=h(.5,1.7),r=f+y*v,S=x+g*k;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${h(.35,.8).toFixed(2)})`,m(Array.from({length:6},(z,M)=>[r+(M/5-.5)*b,S+(u()-.5)*.7]),z=>w*Math.sin(Math.PI*(.08+.84*z/5)),1)}}for(let[p,f,x]of a)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(p+v*.4,f,x*v*.22,x*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[p,f,x]of c){let v=0,k=26,E=Array.from({length:k+1},(g,b)=>{let w=p+(b/k-.5)*x;return u()<.34&&(v+=(u()-.5)*3.4),[w,i(w,f+v+(b/k-.5)*9)]}),y=E.map((g,b)=>Math.max(.35,Math.sin(Math.PI*b/k)*h(.8,2.5)));m(E,g=>y[g],1)}}var hc={};function Zu(e){if(hc[e])return hc[e];let t=document.createElement("canvas");t.width=t.height=co,nv(t.getContext("2d"),e);let o=hc[e]=new ai(t);return o.name="painted "+e,o.wrapS=o.wrapT=h1,o.colorSpace=Lo,o}var vc={full:-.095,phone:-.14},Qu=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float r,float fine){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);
  lit+=fine*(fine>0.?mix(.35,1.,smoothstep(-.62,-.12,lit)):1.);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var{sin:St,cos:pn,PI:ms,min:ps,max:_i,abs:rv,exp:Ri,hypot:av}=Math,zr=ms*2,xc=(e,t,o)=>e+(t-e)*o,Ti=(e,t,o)=>{let n=ps(1,_i(0,(o-e)/(t-e)));return n*n*(3-2*n)},gc=e=>e-zr*Math.round(e/zr),Ju=0,ed=1,ki=2,us=8,ds=9,yc=10,Bo=Qo.log.len/2,sv=[[-1.02,.07,.4],[.1,.026,.26],[.92,.04,.34],[-2.12,.05,.36]],wa={x:-.21,long:.22,wide:.56},Co={x:-.43,a:.98,r:.044,out:.036},iv=(e,t)=>Ri(-(((e-wa.x)/wa.long)**4)-(t/wa.wide)**4);function mn(e,t){t=gc(t);let o=_i(0,e),n=ps(Bo-e,Bo+e),a=_i(0,-pn(t)),c=iv(e,t),s=Qo.log.r+.01*o+.055*o*o+.026*a*a-.01*Ti(-.35,-.72,e);for(let[d,u,h]of sv)s+=u*Ti(.2,.76,e)**1.35*Ri(-((gc(t-d)/h)**2));s+=.011*pn(t-.8)*(1-2.1*(e/Bo)**2),s+=(1-c)*(.0048*St(3*t+1.3+e*2.1)+.0036*St(5*t-e*3.4)+.0042*St(11*t+1.8*St(e*5.1+t)+e*2.3)*(.55+.45*St(e*6.3+t*3)))-.0065*c;let l=av((e-Co.x)*.9,gc(t-Co.a)*Qo.log.r)/.1;return s+=.03*Ri(-l*l),s-.009*Ti(.022,0,n)}var cv=[[-.345,-1.02,.15,.46,.026],[-.455,-1.6,.12,.36,.021],[-.25,-1.62,.095,.34,.019],[-.69,1.05,.034,.52,.017],[-.685,-1.4,.036,.55,.018],[-.515,1.62,.105,.3,.021],[-.35,1.8,.08,.22,.015],[.638,-.42,.078,.5,.024],[.628,-1.35,.082,.4,.021]];function td(e,t,o){let n=o?38:8,a=o?64:16;e.id=0,e.net(n,a,(c,s)=>{let l=2*s-1,d=Bo*(o?Math.sign(l)*(1-(1-rv(l))**1.25):l),u=ms-c*zr;e.put(t(d,u,mn(d,u)),d,u,Ju)});for(let c of[-1,1])e.id=c<0?0:1,e.net(o?3:1,o?64:16,(s,l)=>{let d=s*zr*c-ms,u=mn(c*Bo,d)*l;e.put(t(c*(Bo+.003*(1-l*l)),d,u),l,d,ed)});{let c=o?16:6,s=mn(Co.x,Co.a)-.04,l=new Q(...t(Co.x,Co.a,s)),d=new Q(...t(Co.x-.03,Co.a-.1,s+.1)).sub(l).normalize(),u=.04+Co.out;e.id=2,e.turned(l.toArray(),d.toArray(),[[0,.062],[.03,.056],[.046,.05],[.06,.047],[u-.005,Co.r],[u,Co.r-.004]],Ju,c,m=>1+.05*St(3*m+1)+.03*St(5*m)),e.id=3;let[h,i]=lv(d);e.net(o?2:1,c,(m,p)=>{let f=m*zr,x=(Co.r-.004)*p*(1+.05*St(3*f+1)+.03*St(5*f)),v=l.clone().addScaledVector(d,u+.002*(1-p)).addScaledVector(h,pn(f)*x).addScaledVector(i,St(f)*x);e.put(v.toArray(),p,f,ed+.5)})}o&&cv.forEach(([c,s,l,d,u],h)=>{e.id=h;let i=5,m=20,p=v=>1+.13*St(3*v+h*2.1)+.09*St(5*v+h)+.05*St(8*v+h*1.7),f=(v,k)=>{let E=k*p(v),y=_i(-Bo+.004,ps(Bo-.004,c+l*E*pn(v))),g=s+d*E*St(v),b=u*(1-k**2.4)*(.8+.12*St(y*61+h)+.12*St(g*15+y*23))-.004*k**4;return[y,g,b]};e.net(i,m,(v,k)=>{let[E,y,g]=f(-v*zr,k);e.put(t(E,y,mn(E,y)+g),1-k,to(h*7.7+v*m),ki)});let x=Math.round(20+200*l);for(let v=0;v<x;v++){let k=(v+.6*to(v+h*31))/x*zr,E=.72+.26*to(v*3.1+h),[y,g,b]=f(k,E),w=mn(y,g)+b,r=.013+.014*to(v*5.3+h*3),S=.0034+.0022*to(v*9.1),z=new Q(...t(y,g,w-.002)),M=new Q(...t(y,g,w+.01)).sub(z).normalize(),T=new Q(...t(y+.012*pn(k),g+.05*St(k),w)).sub(z).normalize(),A=M.clone().cross(T).normalize(),C=z.clone().addScaledVector(T,r*.78).addScaledVector(M,r*.55);C.y-=r*.3;let B=e.count;e.put(z.clone().addScaledVector(A,S).toArray(),.3,to(v),ki+.5),e.put(z.clone().addScaledVector(A,-S).toArray(),.3,to(v),ki+.5),e.put(C.toArray(),.95,to(v),ki+.5),e.index.push(B,B+1,B+2)}})}var lv=e=>{let t=new Q(0,0,1).addScaledVector(e,-e.z).normalize();return[t,new Q().crossVectors(e,t)]};function od(e,t,o){for(let a=0;a<7;a++){let c=-.55+2.7*(a/6)+.2*(to(a)-.5),s=.13+.08*to(a*3+1),l=.15+.07*to(a*5+2),d=[pn(c),St(c)],u=10,h=m=>{let p=t[0]+d[0]*s*m,f=t[1]+d[1]*s*m;return new Q(p,o(t[0],t[1])-.01+l*(1.62*m-1.02*m*m),f)};e.id=a;let i=new Q(-d[1],0,d[0]);for(let m of[-1,1])for(let p=1;p<=u;p++){let f=.1+.88*p/u,x=h(f),v=h(ps(1,f+.085)).sub(x),k=.056*St(ms*ps(1,.18+.82*f))**.7+.004,E=e.count,y=x.clone().addScaledVector(i,m*k).addScaledVector(v,.9);y.y-=k*.3;let g=.5+.5*to(p+a*11);e.put(x.toArray(),f,g*.55,ds),e.put(x.clone().add(v).toArray(),f,g*.7,ds),e.put(y.toArray(),f,g,ds),m<0?e.index.push(E,E+1,E+2):e.index.push(E+1,E,E+2)}}}function nd(e,t,o){t.forEach(([n,a,c,s,l,d],u)=>{for(let h=0;h<d;h++){let i=w=>to(u*17.3+h*5.9+w),m=n+.05*(i(1)-.5),p=a+.05*(i(2)-.5),f=Math.atan2(s,c)+2.3*(i(3)-.5),x=l*1.3*(.5+.62*i(4)),v=x*(.22+.55*i(5)),k=.0044+.0034*i(6),E=f+1.57+.8*(i(7)-.5),y=o(m,p)-.008,g=e.count,b=(w,r,S,z)=>e.put([m+pn(f)*v*w+pn(E)*k*S*z,y+x*r,p+St(f)*v*w+St(E)*k*S*z],r,i(8),yc);e.id=u+h;for(let[w,r,S]of[[0,0,1],[.19,.5,1.05],[.62,.84,.72]])for(let z of[-1,1])b(w,r,S,z);b(1,1-.12*i(9),0,1),e.index.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4,g+3,g+5,g+4,g+4,g+5,g+6)}})}function rd(e,t,o){let n=new Q(-St(t.rod.az),0,pn(t.rod.az)),a=o?8:4;t.rests.forEach((c,s)=>{let l=new Q(c.f,c.g+c.h,c.r),d=s?[-.055,.035]:[-.02,.03],u=c.h+.1,h=s?1:1.25,i=o?s?9:5:2,m=Array.from({length:i+1},(f,x)=>{let v=x/i,k=1-v,E=St(ms*v)*u*.03;return[l.x+d[0]*k+E*St(v*6+s*2),l.y-.01-u*k,l.z+d[1]*k+E*pn(v*5+s)]}),p=f=>1+(o?.16*Ri(-(((f-.46)/.05)**2))+.22*Ti(.86,1,f):0);e.id=10+s,e.cord(m,f=>xc(.0148,.0112,f)*p(f),us,a);for(let[f,x,v]of[[-1,s?.105:.058,1],[1,s?.072:.074,1.12]]){let k=[[0,-.024],[.011,-.014],[.0205,.004],[.026,.4*x],[.03+.012*x*8,x]].map(([g,b])=>{let w=l.clone().addScaledVector(n,f*g*v*h);return w.y+=b,w.toArray()});e.id=12+s*2+(f>0?1:0),e.cord(o?k:[k[0],k[2],k[4]],g=>xc(.0104,.0064,g),us,a);let E=new Q(...k[4]),y=E.clone().sub(new Q(...k[3])).normalize();o&&e.turned(E.toArray(),y.toArray(),[[-5e-4,.0066],[.0012,.005],[.0016,1e-4]],us+.5,a)}if(s&&o){let x=new Q(...m[5]);e.id=17,e.cord([x.toArray(),[x.x-.012,x.y+.013,x.z-.016],[x.x-.02,x.y+.03,x.z-.025]],v=>xc(.0075,.005,v),us,6),e.turned([x.x-.02,x.y+.03,x.z-.025],[-.3,.85,-.4],[[-5e-4,.0052],[.001,.004],[.0013,1e-4]],us+.5,6)}})}var ad=`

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
`;var{sin:ar,cos:wc,tan:fv,max:Mc,min:bc,abs:Sc,hypot:uv,atan2:dv}=Math,mv=(e,t,o)=>{let n=bc(1,Mc(0,(o-e)/(t-e)));return n*n*(3-2*n)},oo={from:-.103,wide:.62,down:.255,turn:1.42,half:2.07},sd=(e,t)=>{let o=0;for(let n of[-.034,0,.034])for(let a of[-.15,0,.15])o=Mc(o,mn(e+n,t+a)-.1*Sc(n)-.012*Sc(a));return o};function Ec(e,t,o){let n=(o-.5)*2*oo.half+.03*wc(t*9),a=Sc(n),c=Math.sign(n),s=oo.from+oo.wide*t+.012*ar(o*5.2+t*3)*(1-.4*t),l=bc(t,1-t)<.004||bc(o,1-o)<.004?-.0055:0,d=t*6.2832,u=c>0?1.1:3.4,h=mv(.75,1.95,a),i=(.0022+.0165*h)*(.62*ar(d*3.35+u+.7*ar(d*1.3+u))+.38*ar(d*6.2+u*2+1.1*o)),m=.0046*ar(d*1.6+n*2.1)*ar(d*.9-n*1.7+1),p=.0105+.0125*h+i+m+l,f,x;if(a<=oo.turn){let v=sd(s,n)+p;f=v*ar(n),x=v*wc(n)}else{let v=sd(s,c*oo.turn),k=(a-oo.turn)*oo.down;f=c*v*ar(oo.turn)+c*p*(1+.5*h)+c*.05*k*k,x=v*wc(oo.turn)-k;let E=dv(f,x),y=mn(s,E)+.005+Mc(0,p*.5),g=uv(f,x);g<y&&(f*=y/g,x>0&&(x*=y/g))}return pe(f,x+e.axisY+s*fv(e.pitch),s)}var pv=pe(.8,.55,.24).normalize(),id=e=>{let t=e.dot(pv)*.5+.5;return .56+.78*t*t*(3-2*t)},{sin:lo,cos:ko,PI:cd}=Math,zc=24,hv=5.5/zc;function vv({net:e,log:t}){let o=pe(ko(e.up),lo(e.up),0),n=pe(0,lo(t.pitch),ko(t.pitch));n.addScaledVector(o,-n.dot(o)).normalize();let a=pe(e.butt.f,e.butt.y,e.butt.r),c=l=>a.clone().addScaledVector(o,l),s=e.hoop*.5;return{axis:o,across:n,normal:o.clone().cross(n),on:c,r:s,center:c(e.handle+s)}}var xv=.33;function hs({axis:e,across:t,center:o,r:n},a,c){c=Math.max(0,c);let s=pe(e.x,0,e.z).normalize(),l=Math.min(1,c*1.25),d=e.clone().lerp(s,l*l*(3-2*l)),u=n*(1-.1*c)*Math.sqrt(1-.972*c**3.2),h=o.clone().addScaledVector(d,u*ko(a)).addScaledVector(t,u*lo(a));return h.y-=xv*c**.92+.01*lo(3*a+1)*c,h}function ld(e,t){let o=vv(t),{axis:n,across:a,normal:c,on:s,r:l,center:d}=o,{handle:u}=t.net,h=[.31,.56,.83],i=x=>.0065*lo(cd*x)*lo(3.1*x+.6),m=x=>{let v=lo(x*127.1)*43758.5453;return v-Math.floor(v)};e.grid(10,21,(x,v)=>{let k=tt*x,E=Math.round(x*10)%10,y=h.reduce((S,z,M)=>S+.0032*Math.exp(-(((v-z)/.03)**2))*(.45+.55*ko(k-M*2.2)),0),g=.0162-.0038*v+y,b=s((u+.02)*v).addScaledVector(a,g*ko(k)+i(v)).addScaledVector(c,g*lo(k)),w=.5*m(E*7.3)+.3*m(E*3.1+Math.floor(v*5+E*.37))+.2*m(E+Math.floor(v*13)*1.7),r=h.reduce((S,z,M)=>S+Math.exp(-(((v-z)/.022)**2))*Math.max(0,ko(k-M*2.2))**3,0);e.point(b,11039807,(.74+.46*w)*(1-.52*Math.min(1,r))*(.86+.16*Math.min(1,Math.abs(v-.42)*3))*id(a.clone().multiplyScalar(ko(k)).addScaledVector(c,lo(k))))}),e.tube(s(-.004),s(.225),.0205,.019,6241831,12),e.tube(s(-.01),s(.004),.017,.0215,12159566,12);for(let x=0;x<5;x++)e.tube(s(.226+x*.0052),s(.2312+x*.0052),.0198,.0198,x%2?13214052:14333564,10,!1);for(let x of[-1,1])e.tube(s(u-.125).addScaledVector(a,x*.012),s(u+.012).addScaledVector(a,x*.026),.0085,.0115,11040069,8);for(let x=0;x<9;x++)e.tube(s(u-.108+x*.006),s(u-.1022+x*.006),.0225,.0228,x%2?13214052:14663044,10,!1);e.grid(48,8,(x,v)=>{let k=tt*v,E=-tt*x,y=l+.0125*ko(E),g=d.clone().addScaledVector(n,y*ko(k)).addScaledVector(a,y*lo(k)).addScaledVector(c,.0125*lo(E)),b=.5+.5*lo(E*2+.7),w=m(Math.round(x*8)*5.1+Math.floor(v*9+x*3));e.point(g,11369029,(.76+.22*b+.2*w)*id(n.clone().multiplyScalar(ko(E)*ko(k)).addScaledVector(a,ko(E)*lo(k)).addScaledVector(c,lo(E))))});let p=12;for(let x of[-1,1])for(let v=0;v<zc;v++)e.grid(p,1,(k,E,y,g)=>{let b=tt*(v/zc+x*hv*E),w=hs(o,b,E),r=hs(o,b+x*.04,Math.min(1,E+.02)).sub(hs(o,b,E-.02)).normalize(),S=pe(w.x-d.x,.15,w.z-d.z).normalize(),z=r.clone().cross(S).normalize();w.addScaledVector(z,(k-.5)*.0044).addScaledVector(S,x*.001),g===0&&w.lerp(d.clone().addScaledVector(n,l*ko(b)).addScaledVector(a,l*lo(b)),.8),e.point(w,x>0?13216626:11242071,1-.34*E)},v%2?!1:[1,5]);let f=hs(o,0,1).add(hs(o,cd,1)).multiplyScalar(.5);e.blob(f.x,f.y+.004,f.z,.046,.008,.046,11769184,0,8)}var{sin:yo,cos:en}=Math,vs=-.23,fd=11102266,kr=13933150,gv=6109732,Ln=14265176,yv=7027234;function ud(e,t,o,n){let a=t.yaw+.27,c=t.f+.012,s=t.r-.095,l=o(c,s),d=(f,x,v)=>{let k=f*en(a)-v*yo(a),E=f*yo(a)+v*en(a);return pe(c+k,l+x+k*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),s+E)},u=(f,x)=>{let v=e.mark().vertex;x();for(let k=v;k<e.mark().vertex;k++)n[k]=[-1,f]},h=0;function i(f,x,v,k,E,y,g,{tilt:b=0,coat:w=null,far:r=!0}={}){let S=[],z=[k,E,y],M=z.indexOf(Math.max(k,E,y));w===null&&h++;for(let T of[-.5,.5])for(let A of[-.5,.5])for(let C of[-.5,.5])S.push(d(f+T*k*en(b)-A*E*yo(b),x+A*E*en(b)+T*k*yo(b),v+C*y));for(let[T,A,C,B,L]of[[0,1,2,3,.86],[6,7,4,5,1],[0,2,4,6,.9],[1,5,3,7,1.03],[2,3,6,7,1.12],[4,5,0,1,.66]])e.face(...[T,A,C,B].map(R=>{let H=e.point(S[R],g,L),_=[R&4?.5:-.5,R&2?.5:-.5,R&1?.5:-.5].map((D,F)=>D*z[F]);return n[H]=w===null?[_[M]-20-h*.37%5,_[0]+_[1]+_[2]-_[M]+h*.119]:[-1,w],H}),r)}let m=(f,x)=>[.176-yo(vs)*f+en(vs)*x,.216+en(vs)*f+yo(vs)*x],p=(f,x,v,k,E,y,g,b)=>i(...m(f,x),v,E,k,y,g,{tilt:vs,...b});i(0,.012,0,.3,.02,.508,gv),i(0,.15,0,.284,.01,.49,8015665);for(let f of[-1,1]){for(let x=0;x<2;x++)i(.151*f,.054+x*.1075,0,.02,.1055,.506,[10247989,fd][x]);i(0,.1075,.256*f,.29,.213,.02,10641976),i(.151*f,.2195,0,.027,.011,.536,kr),i(0,.2195,.2565*f,.276,.011,.024,kr);for(let x of[-1,1])for(let v=0;v<6;v++){let k=.0205+v*.0352;v%2?i(.1555*x,k,.2565*f,.0125,.0335,.0205,8145963,{far:!1}):i(.151*x,k,.261*f,.0208,.0335,.0125,8868911,{far:!1})}for(let x of[-1,1])u(2,()=>{i(.147*x,.0195,.2675*f,.034,.037,.003,Ln,{coat:2,far:!1}),i(.1625*x,.0195,.252*f,.003,.037,.034,Ln,{coat:2,far:!1})});i(.1625,.196,.165*f,.003,.036,.052,Ln,{coat:2,far:!1}),u(2,()=>e.tube(d(.1665,.2205,.165*f-.028),d(.1665,.2205,.165*f+.028),.0062,.0062,Ln,8))}p(.15,0,0,.262,.014,.492,fd);for(let f of[-1,1]){p(.15,0,.2555*f,.3,.03,.025,kr);for(let x of[.014,.286])p(x,.0165,.2505*f,.034,.003,.039,Ln,{coat:2,far:!1})}p(.0115,0,0,.023,.03,.488,kr),p(.2885,0,0,.023,.03,.488,kr),u(3,()=>e.grid(12,6,(f,x)=>{let v=-f*tt,k=(x-.5)*.172,E=.0105+.03*yo(Math.PI*x)**.55,y=.0062+.003*yo(Math.PI*x)**2,[g,b]=m(.158+1.5*y*en(v),E+y*yo(v));e.point(d(g,b,k),yv,.92+.22*yo(v))}));for(let f of[-1,1])p(.158,.01,.086*f,.03,.006,.024,Ln,{coat:2,far:!1});i(-.163,.186,0,.004,.046,.04,Ln,{coat:2}),u(2,()=>{e.tube(d(-.166,.176,0),d(-.173,.176,0),.0072,.006,Ln,8)}),p(.3,-.006,0,.026,.004,.034,Ln,{coat:2,far:!1}),i(-.012,.186,.018,.276,.062,.01,kr),i(-.02,.18,.136,.01,.05,.226,kr);for(let[f,x,v,k]of[[-.058,-.158,6261384,12946e3],[.058,-.09,11030586,12946e3]]){let E=e.mark().vertex;e.grid(9,14,(y,g,b,w)=>{let[r,S]=[[1e-4,.156],[.054,.156],[.055,.164],[.046,.172],[.044,.214],[.046,.236],[.055,.244],[.054,.253],[.011,.254],[1e-4,.25]][w],z=-y*tt;e.point(d(f+r*en(z),S,x+r*yo(z)),w===3||w===4||w===5?v:w===9?3810327:k,.94+.1*en(z))}),e.tube(d(f+.046,.18,x),d(f+.066,.16,x+.012),.0012,.0012,15326392,4,!1)}[[-.085,12863791],[-.05,14721087],[.062,12863791]].forEach(([f,x],v)=>{let k=v===2?.03:.034,E=v===2?1.12:.92,y=[[.0012,0,9398850],[.004,.002,9398850],[.0045,.05,9398850],[.013,.062,16181448],[.0215,.08,16181448],[.0238,.098,16181448],[.0238,.101,x],[.0205,.12,x],[.011,.134,x],[.0036,.138,5913128],[.003,.172,5913128],[1e-4,.173,5913128]],g=e.mark().vertex;e.grid(y.length-1,10,(b,w,r,S)=>{let[z,M,T]=y[S],A=-b*tt;e.point(d(f+E*z*en(A),.158+.0238*E+E*z*yo(A),k+E*M+.012),T,.96+.06*yo(A))});for(let b=g;b<e.mark().vertex;b++)n[b]=[-1,3]}),p(.17,-.009,.02,.105,.0035,.26,13217400,{coat:0,far:!1}),[[-.08,.185,11550764,15852221],[-.032,.15,4147765,14197322],[.02,.192,14260794,8079918],[.07,.152,4160902,15852221],[.118,.188,7155776,14271386]].forEach(([f,x,v,k],E)=>{let y=(g,b,w)=>{let[r,S]=m(x+g,-.0112-b);return d(r,S,f+w)};e.tube(y(-.017,.004,0),y(.016,.006,.002),.0032,.006,v,5,!1);for(let g=0;g<5;g++){let b=-.9+g*.45,w=e.point(y(.01,.004,0),k,.82);e.point(y(.012-.036*en(b),.013+.005*(g%2),.038*yo(b)),k,1.12),e.point(y(.002,.006,.012*(g<2?-1:1)),k,.95),e.face(w,w+1,w+2,void 0,!1)}})}var wv=`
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
`,ft={f:-1.21,r:-.865,halfF:.568,halfR:.824},bv={hat:[-1.435,-.37,.215],mug:[-.94,-.3,.075],kettle:[-1.405,-.89,.135],book:[-1.065,-.625,.105]},Sv=[[-1.72,-.63,-1.22,-.6,.019,.034],[-1.2,-.12,-.72,-.52,.018,.036],[-1.66,-1.3,-1.46,-1.66,.02,.038],[-1.62,-.1,-1.17,-.33,.013,.032],[-.8,-.62,-.68,-1.02,.014,.03],[-1.7,-.8,-1.6,-1.22,.012,.034]],kc=.235,Tr=.0135;function md(e,t,o,n){let a=es({lod:!0}),{sin:c,cos:s,hypot:l,min:d,max:u,exp:h,PI:i}=Math,m=[],p=(N,P,W,G)=>{let ee=a.grid(N,P,W,G);return m.push([ee,N,P]),ee},f=(N,P)=>t(e.x+N,e.z+P),{hat:x,mug:v,kettle:k,book:E}=bv,y=(N,P,W)=>{let G=d(1,u(0,(W-N)/(P-N)));return G*G*(3-2*G)},g=[o.kit.f+.012,o.kit.r-.095],b=o.kit.yaw+.27,w=(N,P)=>{let W=0;for(let[ie,de,me]of[x,v,k,E])W=u(W,1-y(me,me+.1,l(N-ie,P-de)));let G=N-g[0],ee=P-g[1],oe=G*s(b)+ee*c(b),ae=ee*s(b)-G*c(b);return u(W,1-y(0,.09,l(u(0,Math.abs(oe)-.165),u(0,Math.abs(ae)-.27))))},r=(N,P)=>{let W=1-w(N,P),G=d(ft.halfF-Math.abs(N-ft.f),ft.halfR-Math.abs(P-ft.r)),ee=.0205+.0022*c(11*N+7*P)+.0016*c(17*P-9*N);for(let[oe,ae,ie,de,me,be]of Sv){let ke=ie-oe,we=de-ae,Te=l(ke,we),Re=((N-oe)*ke+(P-ae)*we)/(Te*Te),Ie=((N-oe)*we-(P-ae)*ke)/Te+.018*c(Re*5+oe*9);Re>-.15&&Re<1.15&&(ee+=W*me*h(-Ie*Ie/(be*be*(Ie>0?.6:1.5)))*c(i*d(1,u(0,(Re+.15)/1.3)))**.8)}return f(N,P)+ee-.0095*(1-y(0,.055,G))};function S(N,P){let W=ft.f+ft.halfF*(2*P-1)+.03*(2*N-1)+.014*c(N*13+P*4),G=ft.r+ft.halfR*(2*N-1)-.03*(2*P-1)+.012*c(17*P+N*3),ee=0,oe=(kc-2*ft.halfF*(1-P)-2*ft.halfR*(1-N))/Math.SQRT2;if(oe>0){let ae=d(i,oe/Tr),ie=Tr*c(ae)-u(0,oe-i*Tr),de=oe-ie;ee=Tr*(1-s(ae))+.006*y(i*Tr,.11,oe),W-=de/Math.SQRT2,G-=de/Math.SQRT2}return pe(W,r(W,G)+ee,G)}let z=[],M=(N,P)=>{let W=a.mark().vertex;P();for(let G=W;G<a.mark().vertex;G++)z[G]=[-1,N]};a.grid(28,40,(N,P)=>{z[a.point(S(N,P),16048049,.97+.03*c(9*N+P*7))]=[N,P]});for(let N of[0,1])for(let P=0;P<49;P++){let W=(P+.5)/49,G=.026+.007*c(P*17);a.grid(2,1,(ee,oe)=>{let ae=S(W+(ee-.5)*.0085*(1-.45*oe)+.004*c(P*5)*oe,N+(2*N-1)*G*oe);ae.y-=.007*oe,a.point(ae,P%3?14796439:12878945,1-.23*oe)})}let T=[0,.012],A=[0,.007];for(let N=1;N<30;N++)T.push(.012+.976*N/30);T.push(.988,1);for(let N=1;N<28;N++)A.push(.007+.986*N/28);A.push(.993,1),a.grid(A.length-1,T.length-1,(N,P,W,G)=>{let ee=Ec(o.log,T[W],A[G]);z[a.point(ee,16777215,1)]=[T[W]-3,A[G]]});for(let N of[0,1])for(let P=0;P<31;P++){let W=Ec(o.log,.012+.976*(P+.5)/31,N),G=N?1:-1;a.grid(1,2,(ee,oe)=>{let ae=W.clone(),ie=ee*tt;ae.x+=G*(.003+.006*oe*c(P*7))+.0062*(1-.25*oe)*s(ie),ae.y+=.004-oe*(.05+.008*c(P*5)),ae.z+=.0072*(1-.25*oe)*c(ie)+.008*c(P*3)*oe,a.point(ae,P%4?15521448:6263440,1.04-.2*oe)})}let[C,B]=x,L=r(C,B),R=(f(C+.18,B)-f(C-.18,B))/.36,H=(f(C,B+.18)-f(C,B-.18))/.36;function _(N,P,W){let G=P*s(N),ee=P*1.065*c(N);return pe(C+G,L+W+G*R+ee*H,B+ee)}p(16,40,(N,P,W,G)=>{let ee=tt*N,oe=.233*P*(1+.029*c(3*ee)+.016*s(5*ee)),ae=.01+P*P*(.022+.019*c(2*ee+.6)+.017*c(ee*3));a.point(_(ee,oe,ae),G===16?13080658:15779444,(G%2?.92:1)*(.88+.06*c(11*ee)+.13*P)*(1-.24*y(.8,.52,P)*y(.44,.52,P))),z[a.mark().vertex-1]=[.233*P-9,1.2*N]});let D=[[.119,.01],[.12,.028],[.116,.062],[.116,.062],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],F=0;p(D.length-1,36,(N,P,W,G)=>{let[ee,oe]=D[G],ae=-tt*N;!W&&G&&(F+=l(ee-D[G-1][0],oe-D[G-1][1]));let ie=a.point(_(ae,ee*(1+.027*c(3*ae)),oe+.003*s(2*ae)),G===1||G===2?9913399:15251816,.89+.085*c(ae*19)+.08*s(ae*5)+.1*P);G>2&&(z[ie]=[F-8.7,1.2*N])});for(let N of[-1,1])a.grid(7,2,(P,W)=>{let G=2.53+N*W*.42;a.point(_(G,.117+.021*(P-.5)+.062*W,.061-.017*W+.009*c(5*W)),11227201,.9+.17*c(W*4))});let[$,Z]=v,K=r($,Z)-.002,ne=[[1e-4,.001],[.046,0],[.0525,.005],[.0565,.03],[.06,.106],[.0625,.11],[.0625,.114],[.0605,.1165],[.0575,.1155],[.056,.11],[.0545,.093],[.052,.091],[1e-4,.091]];M(1,()=>{p(ne.length-1,28,(N,P,W,G)=>{let[ee,oe]=ne[G],ae=-tt*N;a.point(pe($+ee*s(ae),K+oe,Z+ee*c(ae)),G>=11?9061660:G>=5&&G<=8?3431268:16773072,G<9?.96+.08*s(ae)+.04*c(ae):G<11?.7:.78+.16*s(ae))}),p(12,8,(N,P)=>{let W=P*3.5-.18,G=-N*tt,ee=.034+.0075*s(G);a.point(pe($+.0075*1.45*c(G),K+.058+ee*s(W),Z+.054+ee*c(W)),16771013,.94+.08*s(G))})}),Ev(a,E,r,z),ld(a,o),ud(a,o.kit,r,z),M(1,()=>zv(a,p,k[0],r(k[0],k[1])-.002,k[1]));let te=a.finish("Tea on the fishing bank"),q=te.geometry.attributes.normal,re=new Q,X=new Q;for(let[N,P,W]of m)for(let G=0;G<=P;G++){let ee=N+G*(W+1),oe=ee+W;re.fromBufferAttribute(q,ee).add(X.fromBufferAttribute(q,oe)).normalize(),q.setXYZ(ee,re.x,re.y,re.z),q.setXYZ(oe,re.x,re.y,re.z)}te.position.set(e.x,0,e.z),te.castShadow=!0;let J=new Float32Array(te.geometry.attributes.position.count*2).fill(-1);z.forEach((N,P)=>J.set(N,2*P)),te.geometry.setAttribute("blanket",new Se(J,2));let I=te.material;n(I);let Y=I.onBeforeCompile,O=I.customProgramCacheKey.bind(I),j=(N,P,W)=>`near_=max(near_,1.-smoothstep(0.,${W.toFixed(3)},length(vBankAt-vec2(${N[0].toFixed(3)},${N[1].toFixed(3)}))-${P.toFixed(3)}));`;return I.onBeforeCompile=(N,P)=>{Y.call(I,N,P),N.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket; vBankAt=position.xz; vBankN=normal; vBankEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;`),N.fragmentShader=`varying vec2 vBlanket, vBankAt; varying vec3 vBankN, vBankEye;
`+wv+Mv+N.fragmentShader.replace("#include <color_fragment>",`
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

        float near_=0.; ${j(x,.205,.085)} ${j(v,.05,.05)} ${j(k,.1,.085)}
        { vec2 q=vBankAt-vec2(${g.map(W=>W.toFixed(3)).join(",")}); q=vec2((${s(b).toFixed(4)})*q.x+(${c(b).toFixed(4)})*q.y,(${s(b).toFixed(4)})*q.y-(${c(b).toFixed(4)})*q.x); near_=max(near_,1.-smoothstep(0.,.085,length(max(abs(q)-vec2(.158,.262),0.)))); }
        { vec2 q=vBankAt-vec2(${E[0].toFixed(3)},${E[1].toFixed(3)}); q=vec2((${s(ba).toFixed(4)})*q.x+(${c(ba).toFixed(4)})*q.y,(${s(ba).toFixed(4)})*q.y-(${c(ba).toFixed(4)})*q.x); near_=max(near_,.8*(1.-smoothstep(0.,.030,length(max(abs(q)-vec2(.075,.100),0.))))); }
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
      }`)},I.customProgramCacheKey=()=>O()+"-blanket",te}var dd=(2*oo.half-2*oo.turn)*oo.down+2*oo.turn*.262,Mv=`

vec3 boxWood(vec3 base,vec2 m,float px){
  float broad=slub(vec2(m.x*5.,m.y*46.)), dab=slub(vec2(m.x*13.+7.,m.y*105.)), hair=slub(vec2(m.x*24.+3.,m.y*420.))*(1.-smoothstep(.0008,.0030,px));
  vec3 c=base*(1.+.52*broad+.30*dab+.26*hair); return mix(c,c*vec3(1.20,1.06,.80),smoothstep(0.,.38,broad)*.8); }

vec3 throwWool(vec2 at,vec3 n,vec3 eye){
  vec2 m=at*vec2(${oo.wide.toFixed(2)},${dd.toFixed(3)}), px=max(fwidth(m),vec2(.0003)); float end=min(m.y,${dd.toFixed(3)}-m.y)+.0022*slub(vec2(m.x*60.,3.)), side_=min(m.x,${oo.wide.toFixed(2)}-m.x);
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
`,ba=.62;function Ev(e,[t,o],n,a){let{sin:c,cos:s}=Math,l=s(ba),d=c(ba),u=(m,p,f)=>{let x=t+m*l-f*d,v=o+m*d+f*l;return pe(x,n(t,o)+p,v)},h=(m,p)=>{let f=Math.abs(m);return[.08*m*(1-.03*f),p+.034*(1-f**1.7)-.004*f]},i=e.mark().vertex;e.grid(1,12,(m,p)=>{let[f,x]=h(2*m-1,.01);e.point(u(f,x,(p-.5)*.205),Math.abs(m-.5)<.07?5200950:6714431,.98+.1*(1-Math.abs(2*m-1)))});for(let m of[-1,1])e.grid(1,12,(p,f)=>{let[x,v]=h(m*(2*p-1),.01-.0032*f);e.point(u(x,v,m*.1025),5003312,.85)}),e.grid(1,12,(p,f)=>{let[x,v]=h(.94*m*(2*p-1),.0068-.0062*f);e.point(u(x,Math.max(8e-4,v-.012*f*(1-(2*p-1)**2)),m*.0985),15917757,1-.22*f)}),e.grid(1,1,(p,f)=>{let x=m*(.36+.3*p),[v,k]=h(x,.0106);e.point(u(v,k,m*(f-.5)*.12),14267754,1)});for(let m=i;m<e.mark().vertex;m++)a[m]=[-1,0];e.grid(5,1,(m,p)=>e.point(u(.01+(m-.5)*.007+.02*p*p,.014*(1-p)+.002,.1+.055*p),11026479,1.05-.2*p))}function zv(e,t,o,n,a){let{sin:c,cos:s}=Math,l=15785138,d=3693920,u=7619623,h=[[1e-4,.002,d],[.09,0,d],[.112,.006,d],[.117,.011,d],[.1235,.018,l],[.133,.04,l],[.139,.074,l],[.139,.107,l],[.1345,.142,l],[.124,.172,l],[.108,.191,l],[.099,.1965,l],[.1025,.2,d],[.1035,.205,d],[.1005,.21,d],[.09,.217,l],[.062,.229,l],[.03,.2345,l],[0,.235,l]];t(h.length-1,32,(i,m,p,f)=>{let[x,v,k]=h[f],E=-i*tt;e.point(pe(o+x*s(E),n+v,a+x*c(E)),k,.97+.06*s(E)+.03*c(2*E))}),e.tube(pe(o,n+.228,a),pe(o,n+.256,a),.015,.019,u),e.blob(o,n+.261,a,.035,.015,.035,u),t(12,12,(i,m)=>{let p=i*tt,f=.052-.032*m+.006*m**12;e.point(pe(o-.091-.144*m+.69*f*c(p),n+.073+.13*m-.021*c(tt*m)+.73*f*c(p),a+f*s(p)),m>.95?d:l,.98+.04*c(p))}),e.tube(pe(o-.235,n+.203,a),pe(o-.237,n+.205,a),.019,.019,3944484),t(28,8,(i,m)=>{let p=Math.PI*m,f=-tt*i,x=m>.33&&m<.67,v=x?.0155:.0055;e.point(pe(o+s(f)*v,n+.15+(.209+v*c(f))*c(p),a+(.132+v*c(f))*s(p)),x?u:d,.95+.12*c(f))});for(let i of[-1,1])e.tube(pe(o,n+.15,a+i*.131),pe(o,n+.15,a+i*.143),.0115,.0095,d,8,!1)}var{sin:Ft,cos:no,PI:Do,min:Li,max:Ac,abs:Tc}=Math,hn=Do*2,sr=(e,t,o)=>new Q(e,t,o),Hi=(e,t,o)=>e+(t-e)*o,Ai=3,_c=4,kv=5,pd=6,Rc=7,Lc={r:.24,rim:.375,lid:.05,stakes:28,rows:29},ir=e=>{let t=e/Lc.rim;return Hi(.176,.214,t)+.064*Ft(Do*Li(1,t**.8))**.9-.006};function Tv(e){let t=[],o=(d,u)=>{let h=0;for(let i=1.2;i<2.2;i+=.1)h=Ac(h,mn(d,u*i)*Ft(i));return u*h};for(let[d,u,h,i]of[[-.66,1,.11,8],[-.36,1,.085,6],[-.17,1,.065,5],[.3,1,.05,5],[.57,1,.075,6],[.7,1,.12,8],[-.66,-1,.16,9],[-.5,-1,.11,6],[-.27,-1,.15,9],[-.12,-1,.1,5],[.53,-1,.13,7],[.66,-1,.17,9]])t.push([o(d,u),d,u,.5*(to(d*9)-.5),h,i]);for(let[d,u]of[[-.15,.13],[.02,.09],[.15,.12]])t.push([d,Bo+.03,.2,1,u,6]);let{f:n,r:a,halfF:c,halfR:s}=ft,l=.022;for(let[d,u,h]of[[-.93,0,.13],[-.6,0,.1],[-.12,0,.14],[.33,0,.1],[.72,0,.13],[-.8,1,.12],[-.15,1,.1],[.45,1,.13],[-.7,2,.1],[-.05,2,.12],[.55,2,.09]])t.push(u===0?[n-c-l,a+d*s,1,.2,h,7]:u===1?[n+d*c,a-s-l,.2,1,h,7]:[n+d*c,a+s+l,.1,-1,h,6]);for(let[d,u]of[[.4,.13],[1,.09],[-.6,.12],[-1.5,.14],[-2.4,.11]])t.push([e.creel.f+.205*no(d),e.creel.r+.205*Ft(d),no(d),Ft(d),u,7]);return t}function _v(e,t=()=>e.creel.y){let o=Zr(),n=e.log.pitch,a=sr(0,Ft(n),no(n)),c=sr(0,no(n),-Ft(n)),s=sr(0,e.log.axisY,0),l=(w,r,S)=>{let z=s.clone().addScaledVector(a,w).addScaledVector(c,S*no(r));return z.x+=S*Ft(r),[z.x,z.y,z.z]},d=e.creel,u=sr(no(d.yaw),Math.tan(d.tiltF),Ft(d.yaw)).normalize(),h=sr(-Ft(d.yaw),Math.tan(d.tiltR),no(d.yaw)).normalize(),i=h.clone().cross(u).normalize(),m=u.clone().cross(i).normalize(),p=m.clone().cross(i),f=(w,r,S)=>{let z=sr(d.f,d.y,d.r).addScaledVector(m,r*no(w)).addScaledVector(i,S).addScaledVector(p,r*Ft(w));return[z.x,z.y,z.z]},x=Math.atan2(-p.x*.85-p.z*-.3,-m.x*.85-m.z*-.3),v=w=>{td(o,l,w),w&&(od(o,[.265,-.61],t),nd(o,Tv(e),t)),rd(o,e,w);let{rim:r,stakes:S,rows:z}=Lc;o.id=0,o.net(w?6:3,w?28:12,(T,A)=>{let C=Hi(.004,r,A);o.put(f(-T*hn,ir(C)-.0085,C),T,A,w?kv:Ai+.5)});let M=T=>r+.01+Lc.lid*(1-(T/.222)**2);if(!w)o.net(3,12,(T,A)=>{let C=.226*(1-A);o.put(f(-T*hn,C,M(C)),T,A,Ai+.5)});else{let T=(r-.016)/z,A=2,C=2,B=(H,_,D,F,$,Z)=>{o.id=H,o.net(A,F,(K,ne)=>{let te=K*hn,q=no(Do*(S*K+H)),re=(ne-.5)*Do,[X,J,I,Y]=D,O=Z*q;o.put(f(-te,X(J)+(I?O+.0052*no(re):$*Ft(re)*.5),J+(I?Ft(re)*$*.56:0)+(I?0:O+.005*no(re))),K*X(J)*hn,ne,Ai+.49*(.5+.5*q))})};for(let H=0;H<z;H++)B(H,0,[ir,.01+T*(H+.5),1,0],S*C,T,.0042);for(let H=0;H<S;H++){let _=-H/S*hn;o.id=H,o.cord(Array.from({length:6},(D,F)=>{let $=.004+(r-.004)*F/5;return f(_,ir($),$)}),.004,_c,4)}for(let[H,_,D,F]of[[ir(r)-.001,r+.001,.0068,15],[.224,r+.014,.0056,14]])for(let $=0;$<3;$++)o.id=40+$,o.cord(Array.from({length:57},(Z,K)=>{let ne=K/56*hn,te=ne*F+$*hn/3;return f(-ne,H+D*.72*no(te),_+D*.72*Ft(te))}),D*.78,_c,3);for(let H=0;H<12;H++){let _=.216-H*.0172;o.id=60+H,o.net(2,S*C,(D,F)=>{let $=D*hn,Z=no(Do*(S*D+H)),K=(F-.5)*Do,ne=Ac(.002,_+Ft(K)*.0098);o.put(f($,ne,M(_)+.0034*Z*Li(1,_/.06)+.0046*no(K)+(_-ne)*.3),D*_*hn,F,Ai+.49*(.5+.5*Z))})}for(let H=0;H<2;H++)o.id=80+H,o.cord(Array.from({length:33},(_,D)=>{let F=D/32,$=.01+.056*Ft(Do*F)**.62,Z=(F-.5)*.17,K=F*26+H*Do,ne=x+Do/2,te=.0052*no(K),q=M(Tc(Z))-.008+$+.0052*Ft(K);return f(ne+Math.atan2(te,Z),Math.hypot(Z,te),q)}),.0052,_c,5);let L=(H,_,D,F)=>{o.id=F;let $=H.length-1,Z=0,K=H.map(ne=>sr(...ne));o.net($,5,(ne,te,q,re)=>{let X=K[Li($,re+1)].clone().sub(K[Ac(0,re-1)]).normalize(),J=sr(d.f,d.y+.2,d.r),I=K[re].clone().sub(J);I.addScaledVector(X,-I.dot(X)).normalize();let Y=X.clone().cross(I);!q&&re&&(Z+=K[re].distanceTo(K[re-1]));let[O,j]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][q],N=K[re].clone().addScaledVector(Y,O*_).addScaledVector(I,j);o.put([N.x,N.y,N.z],Z,O,D)})},R=[];for(let H=0;H<=26;H++){let _=Hi(-.222,.222,H/26);R.push(f(_<0?x+Do:x,Tc(_),M(Tc(_))+.0105))}for(let H of[-.017,0,.02,.045,.073,.099,.121]){let _=r-H;R.push(f(x,ir(Li(_,r))+(H<.005?.015:.0118)+(H>.11?.003:0),_))}L(R,.0135,pd,0);{let H=r-.063,_=ir(H)+.015,D=.0205/_,F=[[-D,-.0125],[D,-.0125],[D,.0125],[-D,.0125],[-D,-.0125]];o.id=0,o.cord(F.map(([$,Z])=>f(x+$,_,H+Z)),.0021,Rc,6),o.cord([[-D*.1,.0125],[0,0],[D*.05,-.014]].map(([$,Z])=>f(x+$,_+.0022,H+Z)),.0014,Rc,5)}L(Array.from({length:41},(H,_)=>{let D=_/40,F=x+Hi(-1.62,1.5,D),$=r-.017-.225*Ft(Do*D)**.75-.018*D;return f(F,ir($)+.011+.006*Ft(Do*D),$)}),.0125,pd,1);for(let[H,_]of[[x-1.62,r-.017],[x+1.5,r-.035]])o.id=1,o.cord(Array.from({length:17},(D,F)=>{let $=F/16*hn;return f(H+no($)*.0165/.22,ir(_)+.0125,_+Ft($)*.0165)}),.0023,Rc,6)}};v(!0);let k=o.index.length;v(!1);let E=o.mesh("","",null,"","").geometry,y=E.attributes.made,g=E.attributes.normal;for(let w=0;w<y.count;w++)y.getZ(w)>=ds&&g.setXYZ(w,.46,.8,.39);let b=E.index.array;return{geometry:E,near:new Se(b.slice(0,k),1),far:new Se(b.slice(k),1)}}var Rv=` if (made.z > ${yc-.5}) { float up_ = made.x * made.x, at_ = position.x * 2.1 + position.z * 1.3; transformed.xz += up_ * (vec2(.016, .010) * sin(uTuftTime * 1.3 - at_) + vec2(.006, -.005) * sin(uTuftTime * 4.1 + at_ * 5. + made.y * 6.28)); }
`;function hd(e,t,o,n,a={value:0}){let{geometry:c,near:s,far:l}=_v(t,n),d=new Et({side:Ye,fog:!0});c.setIndex(s),d.name="log-and-creel",o(d);let u=d.onBeforeCompile,h=d.customProgramCacheKey.bind(d);d.onBeforeCompile=(m,p)=>{u.call(d,m,p),m.uniforms.uTuftTime=a,m.vertexShader=`uniform float uTuftTime; attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Rv+" vCamp = vec4(made, own); vCampAt = position; vCampN = normal;"),m.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+Av+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},d.customProgramCacheKey=()=>h()+"|log-and-creel";let i=new Le(c,d);return i.name="The log and the creel",i.position.set(e.x,0,e.z),i.castShadow=!0,i.receiveShadow=!1,i.userData.lod={near:s,far:l,on:"near"},i}var Av=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }
${ad}vec3 campWood(vec3 p, vec3 n, vec4 m) {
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
`;var Lv=e=>.8*Math.min(1,5/Math.max(e,.1)),Je={x:42.45,z:-12.6},vn={x0:Je.x-4.5,x1:Je.x+9.5,z0:Je.z-12,z1:Je.z+12},Ci=Qo.log.len/2,Zt={f:.42,r:.32,w:.28},Sa={f:2.6,r:.15,w:.45},xs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Hv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Je.x.toFixed(3)}, ${Je.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Ci).toFixed(3)}), vec2(0.0, ${Ci.toFixed(3)})) - ${(Qo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${xs(En.creel)}), dKit = length(q - ${xs(En.kit)});
  float dPath = stationSeg(q, vec2(${Zt.f}, 0.0), vec2(${Sa.f}, ${Sa.r})) - ${Sa.w};
  vec2 rug = abs(q - ${xs(ft)}) - vec2(${ft.halfF}, ${ft.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${Zt.f}, ${-Zt.r}), vec2(${Zt.f}, ${Zt.r})) - ${Zt.w},
              min(dRug,min(dCreel - ${(Qo.creel.w/2+.02).toFixed(3)}, dKit - ${(Qo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,_r=(e,t,o,n,a,c)=>{let s=a-o,l=c-n,d=Math.max(0,Math.min(1,((e-o)*s+(t-n)*l)/(s*s+l*l)));return Math.hypot(e-o-s*d,t-n-l*d)};function Bi(e,t){let o=e-Je.x,n=t-Je.z,a=_r(o,n,0,-Ci,0,Ci)-Qo.log.r-.04,c=Math.hypot(o-En.creel.f,n-En.creel.r),s=Math.hypot(o-En.kit.f,n-En.kit.r),l=Math.max(Math.abs(o-ft.f)-ft.halfF,Math.abs(n-ft.r)-ft.halfR),d=_r(o,n,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w;return{things:Math.min(a,c-Qo.creel.w/2-.02,l),feet:d,edge:Math.min(a-.75,_r(o,n,Zt.f,0,Sa.f,Sa.r)-Sa.w,c-.6,s-.8,l-.28,_r(o,n,-2.55,.32,-.08,.58)-.24)}}function Cv(e,t){let o=_r(e,t,Zt.f,-Zt.r,Zt.f,Zt.r)-Zt.w,n=_r(e,t,-.21,.55,2.3,-.09)-.18,a=_r(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(o,n,a)+.08)/.5)))}var Bv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",vd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",xd="// STATION_ROOT_SCALE";function gd({scene:e,light:t,water:o=.02,time:n={value:0}}){let a=(b,w,r)=>new Q(Je.x+b,w,Je.z+r),c=[],l=Math.ceil((vn.x1-vn.x0)/.5),d=Math.ceil((vn.z1-vn.z0)/.5),u=Array.from({length:l*d},()=>[]),h=(b,w)=>[Math.floor((b-vn.x0)/.5),Math.floor((w-vn.z0)/.5)];function i(b){let w=b.geometry.attributes.position,r=b.geometry.index;if(!w)return;b.updateWorldMatrix(!0,!1);let S=[new Q,new Q,new Q],z=r?r.count:w.count;for(let M=0;M<z;M+=3){for(let F=0;F<3;F++)S[F].fromBufferAttribute(w,r?r.getX(M+F):M+F).applyMatrix4(b.matrixWorld);let T=Math.min(S[0].x,S[1].x,S[2].x),A=Math.max(S[0].x,S[1].x,S[2].x),C=Math.min(S[0].z,S[1].z,S[2].z),B=Math.max(S[0].z,S[1].z,S[2].z);if(A<vn.x0||T>vn.x1||B<vn.z0||C>vn.z1)continue;let L=c.length;c.push(S.map(F=>[F.x,F.y,F.z]));let[R,H]=h(T,C),[_,D]=h(A,B);for(let F=Math.max(0,R);F<=Math.min(l-1,_);F++)for(let $=Math.max(0,H);$<=Math.min(d-1,D);$++)u[$*l+F].push(L)}}function m(b,w,r=!1){let[S,z]=h(b,w);if(S<0||z<0||S>=l||z>=d)return r?o:null;let M=-1/0,T=1/0,A=o;for(let C of u[z*l+S]){let[B,L,R]=c[C],H=(L[2]-R[2])*(B[0]-R[0])+(R[0]-L[0])*(B[2]-R[2]);if(Math.abs(H)>1e-12){let _=((L[2]-R[2])*(b-R[0])+(R[0]-L[0])*(w-R[2]))/H,D=((R[2]-B[2])*(b-R[0])+(B[0]-R[0])*(w-R[2]))/H,F=1-_-D;_>=-1e-6&&D>=-1e-6&&F>=-1e-6&&(M=Math.max(M,_*B[1]+D*L[1]+F*R[1]))}if(r)for(let _ of c[C]){let D=(_[0]-b)**2+(_[2]-w)**2;D<T&&(T=D,A=_[1])}}return M>-1/0?M:r?A:null}let p=(b,w)=>m(b,w,!0),f=(b,w=16777215)=>{let r=new Et({map:b,color:w,side:Ye,fog:!0});return t(r),r},x=(b,w)=>{let r=[],S=[],z=[],M=[],T=new Q,A=new Kr;for(let R of w)R.updateMatrixWorld(!0),R.traverse(H=>{if(!H.isMesh)return;let{position:_,normal:D,color:F}=H.geometry.attributes,$=r.length/3,Z=H.material.color;A.getNormalMatrix(H.matrixWorld);for(let K=0;K<_.count;K++)r.push(...T.fromBufferAttribute(_,K).applyMatrix4(H.matrixWorld)),S.push(...T.fromBufferAttribute(D,K).applyMatrix3(A).normalize()),z.push(Z.r*(F?F.getX(K):1),Z.g*(F?F.getY(K):1),Z.b*(F?F.getZ(K):1));for(let K of H.geometry.index.array)M.push($+K);H.geometry.dispose()});let C=new Qe;C.setIndex(M),C.setAttribute("position",new $e(r,3)),C.setAttribute("normal",new $e(S,3)),C.setAttribute("color",new $e(z,3));let B=f(null);B.vertexColors=!0;let L=new Le(C,B);return L.name=b,L},v=new Ho;v.name="fishing_station";async function k(){if(!c.length)return console.warn("station: no turf sampled round the seat"),null;let b=ff((H,_)=>p(Je.x+H,Je.z+_),o);v.add(g.seat=hd(Je,b,t,(H,_)=>p(Je.x+H,Je.z+_),n));let w=mf(g.finish);w.draw((H,_)=>{let D=b.rod.at(H);return _.set(Je.x+D.f,D.y,Je.z+D.r)});let r=[[.1,.03],...uf.map(H=>[H,df(H)+.004])].map(([H,_])=>{let D=b.rod.at(H);return a(D.f,D.y-_,D.r)}),S=new A1(new Qe().setFromPoints([...r,...b.line.pts.map(H=>a(H.f,H.y,H.r))]),new R1({color:15920868,transparent:!0,opacity:.8,fog:!0})),z=a(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),M=new Q;S.onBeforeRender=(H,_,D)=>{S.material.opacity=Lv(M.setFromMatrixPosition(D.matrixWorld).distanceTo(z))};let T=new Le(lf(12),new Et({color:16777215})),A=b.line.pts[1];T.scale.setScalar(K0),T.position.copy(a(A.f,A.y-cf*K0,A.r));let C=w.group.children[0];w.group.remove(C);let B=x("rod_fittings",[w.group,T]);for(let H of[C,B])H.castShadow=!0;C.frustumCulled=!0,v.add(C,B,S),g.resting=[C,B,S];let L=[],R=[];for(let H of c){let _=H.map(D=>Cv(D[0]-Je.x,D[2]-Je.z));if(!(Math.max(..._)<.01&&!H.some(D=>Math.abs(D[0]-Je.x)<2.2&&Math.abs(D[2]-Je.z)<2.1)))for(let D=0;D<3;D++)L.push(H[D][0],H[D][1]+.012,H[D][2]),R.push(_[D])}if(L.length){let H=new Qe;H.setAttribute("position",new $e(L,3)),H.setAttribute("aWorn",new $e(R,1)),H.computeVertexNormals();let _=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let D=_.onBeforeCompile,F=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(Z,K)=>{D.call(_,Z,K),Z.vertexShader=`attribute float aWorn; varying float vWorn, vWornUp; varying vec2 vWornXZ;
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
            vec2 matEdge = max(abs(q-${xs(ft)}) - vec2(${ft.halfF},${ft.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${xs(En.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact) * smoothstep(.09,.19,vWornUp);      // (not on the sand, nor out under the water: a green haze had lain there, V785)`)},_.customProgramCacheKey=()=>F()+"|worn";let $=new Le(H,_);$.renderOrder=1,v.add($)}return g.picnic=md(Je,p,b,t),v.add(g.picnic),e.add(v),g.picnic.updateWorldMatrix(!0,!1),g.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-p(Je.x,Je.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${c.length} turf triangles`),b}function E(b,w=()=>null){let r=0,S=(M,T)=>{if(!M||M.userData.station)return;M.userData.station=!0;let A=M.onBeforeCompile,C=M.customProgramCacheKey.bind(M);M.onBeforeCompile=(B,L)=>{A.call(M,B,L);for(let[R,H]of T){if(!B.vertexShader.includes(R)){console.warn("station: meadow anchor missing in",M.name||M.type,R);continue}B.vertexShader=B.vertexShader.replace(R,R+H)}B.vertexShader=Hv+B.vertexShader,T[0][0]===xd&&B.fragmentShader?.includes("vEntryRest")&&(B.fragmentShader=B.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Je.x}, ${Je.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},M.customProgramCacheKey=()=>C()+"|station",M.needsUpdate=!0,r++},z=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(M=>{if(!M.isMesh)return;let T=M.material?.name||"";if(/blade/i.test(T))for(let A of[M.material,w(M.material)])S(A,[[xd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Bv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(T)&&(S(M.material,[[vd,z]]),S(M.customDepthMaterial,[[vd,z]]))}),r}let g={finish:{material:b=>new Et({...b,fog:!0}),light:t},sampleGround:i,build:k,clearMeadow:E,ground:p,turfAt:m,group:v,layout:null,resting:[],SEAT:Je,footprint:{...Je,rug:ft,creel:En.creel}};return g}var yd=`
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
`;var{sin:wd,cos:Hc,tan:Dv,abs:Pv,min:Di,max:Wv}=Math,Mt=(e,t,o)=>new Q(e,t,o),Ma=.3176,Pi=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),bd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),Hn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},cr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Nt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Cn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},Fv=90,Nv=er;function Sd(e=Mt(1,1,1),t=!1,o=()=>Nt.foot){let{piece:n,bolt:a,mesh:c}=ea(e,t,Fv),s=Mt(1,0,0),l=Mt(0,Hc(Ma),-wd(Ma));Pi.forEach((i,m)=>n(1+m,Mt(-i.l+.004*m,i.y,i.z),Mt(i.l-.003*m,i.y,i.z),Mt(0,0,1),i.w,i.t,{r:.014,rows:26,dark:(p,f,x,v)=>{let k=v>.3?m<2:v<-.3?m>0:!1,E=(f+i.t)/(2*i.t);return(k?1-.72*Di(1,E*1.8):1)*(f>0?.72:1)}})),bd.forEach((i,m)=>n(4+m,Mt(-i.l,i.y,i.z),Mt(i.l,i.y,i.z),l,i.w,i.t,{r:.014,rows:m?26:46,dark:(p,f,x,v)=>v<-.3&&m<2?.62:v>.3&&m>0?.8:1}));for(let i of[-1,1]){let m=Dv(Ma),p=f=>Mt(i*Hn.x,f,Hn.z0-m*1.013*f);n(i>0?7:8,p(Hn.y[0]),p(Hn.y[1]),s,Hn.w,Hn.t,{rows:14,r:.013,dark:(f,x,v,k,E)=>((Hn.y[0]+Hn.y[1])/2+v*Hc(Ma)<-.1?.72:1)*(E<-.3||E>.3?1:.94)}),n(i>0?9:10,Mt(i*cr.x,cr.y,cr.z[0]),Mt(i*cr.x,cr.y,cr.z[1]),s,cr.w,cr.t,{rows:8,dark:()=>.62}),Nt.z.forEach(([f,x],v)=>{let k=b=>Mt(i*Nt.x,b,f+x*(Nt.from-b)),E=()=>{let b=Nt.foot;for(let w=0;w<4;w++)b=Wv(Nt.foot-.6,Di(Nt.foot,o(i*Nt.x,f+x*(Nt.from-b))-.05));return b},y=E(),g=k(Nt.top).distanceTo(k(y))/2;n(11+v*2+(i>0?0:1),k(Nt.top),k(y),s,Nt.w,Nt.t,{rows:8,r:.013,dark:(b,w,r)=>.66+.34*Di(1,(r+g)/.1)})}),n(i>0?15:16,Mt(i*Cn.x,Cn.y,Cn.z[0]),Mt(i*Cn.x,Cn.y,Cn.z[1]),s,Cn.w,Cn.t,{rows:7,r:.01,caps:[0,0],dark:(f,x,v)=>.7+.3*Di(1,(.2875-Pv(v)-.055)/.05)})}let d=0,u=Mt(0,wd(Ma),Hc(Ma));for(let i of[-1,1]){for(let[m,p]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let f of p)a(Mt(i*(.872+.006*Nv(d)),Pi[m].y+Pi[m].t-4e-4,Pi[m].z+f),Mt(0,1,0),d++);bd.forEach((m,p)=>{for(let f of p<2?[-.055,.055]:[0])a(Mt(i*Hn.x,m.y,m.z).addScaledVector(l,f).addScaledVector(u,m.t-4e-4),u,d++)});for(let m of[-.288])for(let[p,f]of Nt.z)a(Mt(i*(Nt.x+Nt.w-4e-4),m,p+f*(Nt.from-m)),Mt(i,0,0),d++);for(let m of[-.119,.426])a(Mt(i*(Nt.x+Nt.w-4e-4),Cn.y,m),Mt(i,0,0),d++)}let h=c();return h.computeBoundingSphere(),h.boundingBox=new lt(Mt(-1.081,-.841,-.567),Mt(1.08,.839,.564)).applyMatrix4(new Pe().makeScale(1/e.x,1/e.y,1/e.z)),h}var Md=ta+`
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
`;function Ed(e,t,o,n,a){e.onBeforeCompile=c=>{Object.assign(c.uniforms,{uBenchSun:t,uBenchLive:a,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),c.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),c.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Md+n+c.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-laid"}var{abs:Rr,sin:Ea,cos:zd,pow:kd,max:gs}=Math;function Td(e){let t=0;for(let o=0;o<e.count;o++){if(Rr(e.getY(o))>.002)continue;let n=e.getX(o),a=e.getZ(o),c=mt.x[n<0?0:1],s=mt.z[a<0?0:1];Rr(n-c)>.17||Rr(a-s)>.13||(e.setX(o,c+(n<0?.082:-.082)),e.setZ(o,s+(a<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function _d(e,t,o){let s=[],l=[],d=[];function u(f,x,v,k,E){let y=f*e*.5,g=x*o*.5,b=Rr(y),w=Rr(g),r=.082,S=gs(0,b-e*.5+r),z=gs(0,w-o*.5+r),M=1-r/gs(r,Math.sqrt(S*S+z*z)),T=Math.exp(-10*(y-.034)*(y-.034)),A=kd(gs(0,x),6),C=(Z,K)=>gs(0,1-Rr(y-Z)/K),B=A*(.023*C(-.49,.094)+.012*C(-.254,.042)+.027*C(.49,.061)+.009*C(.394,.092)),L=.0029*Ea(17*y+7*g)+.002*Ea(4*y-22*g+.7),R=kd(Rr(f),6),H=t*.5-k+L-.007*T-.003*A-B*E,_=.0023*zd(32*y+3*g)+.003*Ea(12*y+7*g),D=y-f*(v+S*M)-f*R*(.006+.008*zd(14*g)+.002*Ea(19*g+H*74)),F=g-x*(v+z*M)-A*(.006+.01*T+_+B*E*.69);s.push(D,H,F);let $=(.94+.027*Ea(16*y+3*x)+.034*Ea(3*y-8*g)+T*.106)*(1-.27*B/.024)*(1+.092*E);return l.push(.52*$,.437*$,.32*$),s.length/3-1}for(let f=0;f<=16;f++)for(let x=0;x<=36;x++){let v=u(2*x/36-1,2*f/16-1,.034,0,0);!x||!f||(x===1&&f===1||x===36&&f===16?d.push(v-37-1,v-1,v,v-37-1,v,v-37):d.push(v-37-1,v-1,v-37,v-37,v-1,v))}let h=[];for(let f=0;f<36;f++)h.push(f);for(let f=0;f<16;f++)h.push(f*37+36);for(let f=36;f>0;f--)h.push(592+f);for(let f=16;f>0;f--)h.push(f*37);let i=h;for(let[f,x,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let k=h.map(E=>u(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,f,x,v));for(let E=0;E<k.length;E++){let y=(E+1)%k.length;d.push(i[E],i[y],k[E],i[y],k[y],k[E])}i=k}let m=u(0,0,0,t,0);for(let f=0;f<i.length;f++)d.push(i[f],i[(f+1)%i.length],m);let p=new Qe;return p.setAttribute("position",new $e(s,3)),p.setAttribute("color",new $e(l,3)),p.setIndex(d),p.computeVertexNormals(),p}function Rd(e){let t=e.onBeforeCompile,o=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=n=>{t(n),n.uniforms.uGardenBrush=Zo(),n.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>o()+"-limestone"}var Ad=`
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
}`;var Ov=`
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
}`,Iv=`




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
}`;function Wi(e,t,o,n,a,c=null,s=!1){e.onBeforeCompile=l=>{Object.assign(l.uniforms,{uGardenSun:t,uGardenLive:a,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),s&&(l.uniforms.uTimber=Qn(),l.vertexShader=`varying vec3 vPlank;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),l.fragmentShader=`uniform mat4 modelMatrix;
`+oa+Jn+Ad+Iv+Ov+`varying vec3 vPlank;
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
        }`)),s&&(l.uniforms.uGardenBrush=Zo()),c&&(l.uniforms.uSillFlowerDetail={value:c},l.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${c?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!c+"-"+s}var qv=`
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
`;function Ld(e,t,o,n){let a=e.onBeforeCompile,c=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{a(s),e.isMeshDepthMaterial||au(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:o,uSillWorldToLocal:{value:n}}),s.vertexShader=qv+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>c()+"-sill-wind-v369g"}var za=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Ar=16,tn={rect:{value:Array.from({length:Ar},()=>new _t(0,0,-1,-1))},no:{value:new Float32Array(Ar)},span:{value:Array.from({length:4},()=>new Ae(0,0))},kind:{value:new Float32Array(Ar)},n:0},ys=[];function Hd(e,t=!1,o=-3.52,n=1.47){if(tn.n>=Ar)return;let a=e.max.x-e.min.x,c=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:tn.n++};c<a?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>o?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<n?2:3),ys.push(s),ys.sort((l,d)=>l.wall-d.wall||l.no-d.no),ys.forEach((l,d)=>{tn.rect.value[d].fromArray(l.rect),tn.kind.value[d]=l.kind,tn.no.value[d]=l.no}),tn.span.value.forEach((l,d)=>l.set(ys.filter(u=>u.wall<d).length,ys.filter(u=>u.wall<=d).length))}var Cd=`uniform vec4 uHwOpen[${Ar}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ar}], uHwOpenKind[${Ar}];
`,Bd=`{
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
}`,Dd=`{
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
  vec3 baseTile=sampledDiffuseColor.rgb*diffuse;
  vec3 wash=softPic(map,vMapUv,5.).rgb*diffuse;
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
}`,Pd=`{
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
}`,Wd=`{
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
}`;var{sin:Cc,cos:Bc,PI:Gv,floor:Fi}=Math,Vv=[[-1.7015,-3.519],[5.169,-3.519]],Fd=.212,Uv=(e,t,o)=>{let n=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(o,1440662683);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Dc=(e,t,o)=>{let n=Fi(e),a=Fi(t),c=Fi(o),s=i=>i*i*(3-2*i),l=s(e-n),d=s(t-a),u=s(o-c),h=0;for(let i=0;i<8;i++)h+=Uv(n+(i&1),a+(i>>1&1),c+(i>>2))*(i&1?l:1-l)*(i&2?d:1-d)*(i&4?u:1-u);return h-.5},Nd=[[7.72,.36,.026,.01],[7.98,.36,.03,.014],[8.16,.36,.026,.015],[8.34,.36,.034,.016],[8.52,.36,.028,.015],[8.7,.36,.036,.014],[8.86,.36,.03,.011],[8.975,.36,.03,.007],[9.012,.364,.03,.005],[9.04,.381,.03,.006],[9.062,.388,.03,.007],[9.105,.39,.032,.008],[9.143,.388,.032,.006],[9.158,.4,.034,.005],[9.17,.416,.036,.006],[9.205,.42,.04,.01],[9.234,.416,.044,.011],[9.249,.402,.05,.01],[9.258,.35,.06,.009],[9.266,.285,.05,.008],[9.266,.232,.024,.004],[9.256,Fd,.012,0],[9.12,Fd,.012,0]];function Od(e=!1){let t=e?2:5,o=e?2:3,n=e?Nd.filter((h,i)=>![1,3,5,8,10,11,13,19].includes(i)):Nd,a=4*(t+o),c=[],s=[],l=[];Vv.forEach(([h,i],m)=>{let p=c.length/3,f=m?-.01:.012;n.forEach(([x,v,k,E],y)=>{for(let g=0;g<=a;g++){let b=Fi(g%a/(t+o)),w=g%a%(t+o),r=v-k,S,z;if(w<t)S=v,z=-r+2*r*w/t;else{let _=(w-t)/o*Gv/2;S=r+k*Bc(_),z=r+k*Cc(_)}let[M,T]=[[S,z],[-z,S],[-S,-z],[z,-S]][b],A=x>9.15,C=w>=t||w===0?.55:1,B=1+E*(1.5*Dc(M*3.1+7*m,x*2.3,T*3.1+5)+1*Dc(M*9+3,x*7,T*9+11*m))/v*C,L=A?(.008*M/v*(m?1:-1)+.005*T/v)*(v>.3?1:Math.max(0,(v-.215)/.085))*(x>9.2?1:.55)+(v>.25?.01*Dc(M*6,3+m,T*6)-.004:0):0,R=f*(A?-1.3:1);if(M*=B,T*=B,c.push(h+M*Bc(R)-T*Cc(R),x+L,i+T*Bc(R)+M*Cc(R)),s.push(.13+.37*m+(b%2?.22:0)+.24*z,.1+.4*(x-7.7)),!y||g===a)continue;let H=p+y*(a+1)+g;l.push(H-a-1,H,H+1,H-a-1,H+1,H-a)}})});let d=new Qe;d.setAttribute("position",new Se(new Float32Array(c),3)),d.setAttribute("uv",new Se(new Float32Array(s),2)),d.setIndex(l),d.computeVertexNormals();let u=d.attributes.normal;for(let h=0;h<u.count;h+=a+1){let i=h,m=h+a,p=[u.getX(i)+u.getX(m),u.getY(i)+u.getY(m),u.getZ(i)+u.getZ(m)],f=Math.hypot(...p)||1;for(let x of[i,m])u.setXYZ(x,p[0]/f,p[1]/f,p[2]/f)}return d.setAttribute("color",new Se(new Uint8Array(u.count*4).fill(255),4,!0)),d.computeBoundingBox(),d.computeBoundingSphere(),d}var Id=`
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
`;var qd=Eo.has("house");function Gd(e,t,o,n,a,c,s=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uTrowelTile:cs.tile,uTrowelOn:cs.on,uChimneySun:o,uChimneyLive:c,uChimneyLit:{value:l(s?[103,106,98]:qd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(s?[43,47,43]:qd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(s?[147,151,149]:[197,177,151])},uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+za+(s?"":Id)+a+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":Wd+`
   outgoingLight*=stackLime(vChimneyLocal,n,key,facing*visibility,1./gl_FragCoord.w);`}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"laid-chimney-"+s}var Vd=`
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
`;var To={half:55,near:200,far:700},Ud={tan:.012,max:.5},Ni=e=>e.toFixed(4),ws="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",jd=`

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
 float shK=4096./uShSize.x,texM=${Ni(2*To.half)}/uShSize.x,rFar=${Ni(Ud.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Ni(To.far-To.near)}*${Ni(Ud.tan)}/texM;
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
`,fo=tr+ii+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${jd}vec3 sceneShadeTint(float lit){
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


vec3 sceneTurfSoft(vec3 c,float away){
 float near=1.-smoothstep(16.,44.,away); if(near<=0.) return c;
 vec3 knee=vec3(.318,.380,1.), over=max(c-knee,0.);
 vec3 soft=min(c,knee)+over/(1.+over*vec3(2.35,1.5,0.)); soft.b+=.055*over.r;
 return mix(c,soft,near);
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

 stains*=mix(vec3(1.),vec3(.79,.955,.80),gold*(1.-smoothstep(30.,90.,dcam)));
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
`,$v=`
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
`,jv=`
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
`,$d="vec3(.97815,0.,.20791)",bs=`
#ifdef SHADE_AT_POINTS
${tr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${jd}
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
`;function Po(e,t,o,n,{wind:a=!1,turf:c=!1,glass:s=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:h=!1,skim:i=!1,trim:m=!1,leafy:p=!1,low:f=!1,houseCentre:x=null,bank:v=null,ground:k=null}={}){let E=!!e.userData.glints,y=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{y(b),(c||d||m)&&(b.uniforms.uGardenBrush=Zo()),l&&(b.uniforms.uLimeTile=Qr.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:n,uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m&&(b.uniforms.uHouseCentre={value:x},b.uniforms.uTimber=Qn()),c&&k&&Object.assign(b.uniforms,k.uniforms),c&&k&&v&&Object.assign(b.uniforms,{uSea:v.level,uBankTime:v.time});let w=i&&v;w&&Object.assign(b.uniforms,{uSkimSea:v.level,uSkimTime:v.time});let r=c&&k&&!a;b.vertexShader=(r?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ws+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(a?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${a?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":i?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${h?"+uSceneSun*.9":""},1.);`}
   ${r?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(h||i)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),d&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+$v+jv+zu+b.fragmentShader,b.uniforms.uBarkTile=is.tile,b.uniforms.uBarkOn=is.on);let S=c&&k?`uniform mat4 uShMatrix;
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
`:"",z=i?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.01||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",M=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${c||d||p||E?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${c&&k?"apronShadow(vSceneGround)":i?"timberShadow()":d||h?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${c?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${c&&k?"earthSun=mix(1.,sceneVisibility,uSceneLive);outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${c&&k&&v?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
        vec3 far=mix(vec3(1.16,1.10,1.02)*mix(.80,1.10,smoothstep(.34,.60,broad)),vec3(.43,.44,.50),away); far*=mix(vec3(1.),vec3(.50,.52,.50),roofed);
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
        outgoingLight=mix(outgoingLight,mix(bark*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30*(1.-.6*hand)),laid); }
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${$d})*sign(dot(sceneKey,${$d}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:p?`{
      float up=sceneFacing(vSceneNormal,sceneKey);${f?" up=mix(sceneFacing(vec3(0.,1.,0.),sceneKey),up,mix(.25,1.,sceneVisibility));":""}
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22))${f?"*mix(vec3(1.08,.99,.93),vec3(1.),sceneVisibility)":""},uSceneLive); }`:`outgoingLight *= mix(1.,${c?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${c?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);
      ${c&&k?"outgoingLight*=mix(vec3(1.),vec3(1.24,.965,.78),earthLaid*(1.-earthSun));      // (V781: earth in shade goes umber; by the grass's own cool tint it was wet cement)":""}`}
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


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${Eo.has("house")?Dd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Pd}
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
   ${w?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,T=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(m?Jn+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+ui+za+ci+G1:"")+`
`+fo+(c&&k?zn:"")+(c&&k&&v?J1:"")+(w?Vd:"")+S+z+b.fragmentShader.replace(T,M+T)},e.customProgramCacheKey=()=>g()+"-scene-light-v713b-"+(l?"hw-":"")+(h?"stiff-":"")+(i?"skim-":"")+(p?"leafy-":"")+(f?"low-":"")+(E?"glints-":"")+[a,c,s,l,d,u,m,!!k,!!(c&&k&&v)].join("-"),e.needsUpdate=!0}function Kd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var Oi=`float sceneTurfHill(vec2 q){ return .5+.5*sin(2.3*q.x+1.7*sin(1.1*q.y+.6*q.x))*sin(2.6*q.y-1.4*sin(.9*q.x-.7*q.y)); }
`,Xd=fo.slice(fo.indexOf("vec3 sceneTurfTint("),fo.indexOf("float sceneFacing("));function Yd(e,t,o,n,a){let c=[],s=[],l=[],d=[],u=[-1,1],h=2477,i=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function m(p,f){let x=X1(p,f),v=Sf(p,f);if(x>.46||i()+.92*x>1.13*v-.28||na(p,f,o,n)<.63)return;let k=e(p-.18,f)-e(p+.18,f),E=e(p,f-.18)-e(p,f+.18),y=Math.atan2(E,k),g=y+.8*(i()-.5),b=Math.cos(y),w=Math.sin(y),r=.62+.25*v+.36*i(),S=new Ze(6260064),z=new Ze(13752944).lerp(new Ze(10009956),i());for(let M=0;M<4;M++){let T=g+(M-1.5)*.69+.46*(i()-.5),A=Math.cos(T),C=Math.sin(T),B=(i()-.5)*.11,L=.039+.043*(M%2),R=p-b*L-w*B,H=f-w*L+b*B,_=e(R,H)-.017,D=r*(.094+.097*i()),F=r*(.154+.184*i()),$=r*(.009+.007*i()),Z=(.95+.2*i())*D,K=Math.min(.57,Math.sqrt(2.2*Z)),ne=z.clone().multiplyScalar(.85+.32*i()),te=S.clone().lerp(ne,.26),q=S.clone().lerp(ne,.61),re=c.length/3,X=M%2?.6:-.6,J=(I,Y,O,j,N)=>{let P=O+X*I*(1-N)*.28;c.push(R+A*I-C*P,_+Y+X*O,H+C*I+A*P);let W=O<0?.89:1.06;s.push(j.r*W,j.g*W,j.b),l.push(R,_,H,N*K)};for(let I of u)J(0,0,I*$*.12,S,0);for(let I of u)J(.23*F,.41*D,I*$*.89,te,.33);for(let I of u)J(.56*F,.755*D,I*$*.53,q,.66);J(F,Z,0,ne,1);for(let I=re;I<re+4;I+=2)d.push(I,I+2,I+1,I+1,I+2,I+3);d.push(re+4,re+6,re+5)}}if(a){let{N:p,x0:f,z0:x,cw:v,ch:k,h:E}=a,y=.0225;for(let g=0;g<p-1;g++)for(let b=0;b<p-1;b++){let w=b+p*g,r=E[w],S=E[w+1],z=E[w+p],M=f+(b+.5)*v,T=x+(g+.5)*k;r<y!=S<y&&m(M+v*(y-r)/(S-r),T),r<y!=z<y&&m(M,T+k*(y-r)/(z-r))}}return Ss(c,s,l,d,t,"path_grass")}function Ss(e,t,o,n,a,c,s=null){let l=new Qe;l.setAttribute("position",new $e(e,3)),l.setAttribute("color",new $e(t,3)),l.setAttribute("baseAndT",new $e(o,4)),l.setIndex(n);let d=new Float32Array(e.length);for(let i=1;i<d.length;i+=3)d[i]=1;l.setAttribute("normal",new Se(d,3));let u=new Et({side:Ye,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near-"+s:"verge",u.onBeforeCompile=i=>{i.fragmentShader&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${s?`      transformed.xz=mix(transformed.xz,base.xz,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let h=new Le(l,u);return h.name=c,h}var{sin:Bn,cos:Lr,PI:Zd,hypot:Kv,sqrt:Xv}=Math,Pc=2*Zd,Yv=[9,17],Zv=[6,18],Qv=[[0,.16,1,.06,.26],[0,.4,1,.02,.34],[0,.43,1,.1,.2],[0,.6,-1,.04,.32],[0,.73,1,.04,.28],[1,.16,-1,.04,.26],[1,.36,1,.04,.32],[1,.4,1,.12,.18],[1,.62,-1,.04,.3],[1,.8,1,.06,.26]];function Jv([e,t,o,n]){let a=e?gf:xf,c=Math.min(a.length-2,Math.floor(t*(a.length-1))),s=a[c],l=a[c+1],d=Kv(l[0]-s[0],l[1]-s[1])||1,u=o*(pf(t*18,e)*.92+.2+n);return[s[0]-(l[1]-s[1])/d*u,s[1]+(l[0]-s[0])/d*u]}var Wc=[[0,0],[.4,.34],[.47,.7],[.25,.98],[0,.84],[-.25,.98],[-.47,.7],[-.4,.34]];function Qd(e,t,o=()=>!1,n=!1){let a=764,c=()=>{a=a+1831565813|0;let f=Math.imul(a^a>>>15,1|a);return f=f+Math.imul(f^f>>>7,61|f)^f,((f^f>>>14)>>>0)/4294967296},s=[],l=[],d=[],u=[],h=(f,x,v,k,E,y)=>(s.push(f,x,v),l.push(...k),d.push(...E,y),s.length/3-1),i=0,m=0;for(let f of Qv){let[x,v]=Jv(f),k=f[4],E=Math.round(k*k*(n?520:1050));for(let y=0;y<E;y++){let g=Xv((y+.5)/E),b=y*2.39996+.5*c(),w=1+.22*Bn(3*b+x)+.12*Bn(5*b+v),r=x+k*g*w*Lr(b)*1.2,S=v+k*g*w*Bn(b),z=e(r,S);if(z==null||z<.1||o(r,S,.06))continue;let M=g<.8&&c()<.035,T=(M?.17:.026+.105*(1-g*g))*(.8+.4*c()),A=[r,z,S],C=c()*Pc,B=.86+.28*c(),L=c()<.1?1:0,R=.035*Lr(C),H=.035*Bn(C),_=r+R,D=z+T,F=S+H,$=h(r-.0022*Bn(C),z-.01,S+.0022*Lr(C),[.05,.11,.035],A,0),Z=h(r+.0022*Bn(C),z-.01,S-.0022*Lr(C),[.05,.11,.035],A,0),K=h(_,D,F,[.17,.3,.09],A,.5);if(u.push($,Z,K),M){m++;let J=.0125,I=3,Y=7,O=s.length/3;for(let j=0;j<=I;j++)for(let N=0;N<Y;N++){let P=j/I*Zd*.92,W=N/Y*Pc+j*.45,G=J*Bn(P+.06)*(1+.2*((N+j)%2)),ee=j/I;h(_+G*Lr(W),D+J*(1-Lr(P))-.004,F+G*Bn(W),[.52+.28*ee,.42+.32*ee,.36+.26*ee],A,.5)}for(let j=0;j<I;j++)for(let N=0;N<Y;N++){let P=O+j*Y+N,W=O+j*Y+(N+1)%Y;u.push(P,W,P+Y,W,W+Y,P+Y)}continue}i++;let ne=(.036+.017*c())*(1-.18*g),te=.1+.22*c(),q=[.115*B,.285*B,.08*B],re=[(.205+.07*L)*B,.425*B,(.11-.02*L)*B],X=[.4*B,.56*B,.25*B];for(let J=0;J<3;J++){let I=C+J/3*Pc+.12*(c()-.5),Y=Lr(I),O=Bn(I),j=(W,G,ee,oe)=>h(_+ne*(Y*G-O*W),D+ne*ee,F+ne*(O*G+Y*W),oe,A,.5),N=s.length/3,P=j(0,.52,te*.52-.1,X);for(let[W,G]of Wc)j(W,G,te*G+.22*Math.abs(W)-.16*G*G,G<.05?q:re);for(let W=0;W<Wc.length;W++)u.push(P,N+1+W,N+1+(W+1)%Wc.length)}}}let p=Ss(s,l,d,u,t,"path_clover",n?Zv:Yv);return p.userData.leaves=i,p.userData.heads=m,p}var fr={x:-7.86,z:-19.78,half:[.622,2.778]};function e5(e,t){let o=e-fr.x,n=t-fr.z;return Math.hypot(Vi(0,dr(.849*o+.529*n)-fr.half[0]),Vi(0,dr(.529*o-.849*n)-fr.half[1]))}function t5(e,t,o){let n=e5(e,t),a=ur(1,Vi(0,(o-.036)/.014));if(n<.01||n>.72||!a)return 0;for(let[c,s]of yf)if((e-c)**2+(t-s)**2<.52**2)return 0;return a*(.8+.2*ur(1,n/.45))}var{min:ur,max:Vi,abs:dr,sin:Hr,cos:lr,sqrt:Ii,PI:qi}=Math,o5=.62;function Jd(e,t){return dr(e-kn.x)<kn.w/2+.2&&t>0||dr(e-1.466)<1.16&&t<-7?0:t>0&&ur(dr(e+1.921),dr(e-5.838))<.62?.55:1}var Gi=[new Ze(6063680),new Ze(10011234)],Fc=[new Ze(7310652),new Ze(11979872)],n5=[new Ze(6457918),new Ze(9942611)],r5=[new Ze(9075524),new Ze(15519882)],a5=[28,44];function Nc(e,t){let o=[],n=[],a=[],c=[],s=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function l(u,h,i,m,p,f,x,v,[k,E],y){let g=o.length/3,b=-p,w=m,r=.86+.28*s(),S=(T,A)=>{let C=v*T*T,B=x*A*(T<.01?.45:1),L=k.clone().lerp(E,T**1.2);o.push(u+m*C+b*B,h+f*T*(1-.13*T*v/f),i+p*C+w*B);let R=r*(A<0?.9:1.05)*(.78+.22*ur(1,T*2.4));n.push(L.r*R,L.g*R,L.b*R),a.push(u,h,i,T*y)},z=t?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[T,A]of z)S(T,-A),S(T,A);S(1,0);let M=g+z.length*2-2;for(let T=g;T<M;T+=2)c.push(T,T+2,T+1,T+1,T+2,T+3);c.push(M,M+2,M+1)}return{rand:s,blade:l,sown:(u,h)=>{let i=Ss(o,n,a,c,u,h,t?a5:null),m=i.geometry.index;return i.userData.lod={near:m,far:new Se(new m.array.constructor(0),1),on:"near"},i}}}function em(e,t,o,n=!1,a=!1,c=[]){let s=new Pe().fromArray(o).invert(),l=new Q,d=new Q,{rand:u,blade:h,sown:i}=Nc(4127,n),{x:[m,p],z:[f,x]}=mt;for(let[v,k,E,y,g,b,w]of[[m,x,1,0,0,1,p-m],[m,f,1,0,0,-1,p-m],[m,f,0,1,-1,0,x-f],[p,f,0,1,1,0,x-f]])for(let r=-.04;r<w+.04;r+=.06+.085*u()){let S=.5+.5*Hr(r*2.1+v*3+k)*lr(r*.83+k*2+1),z=.015+.1*u()*u(),M=v+E*r+g*z,T=k+y*r+b*z,A=Jd(M,T),C=u()>.34+.8*S,B=u()<.13,L=u()<.1,R=u();if(!A)continue;l.set(M,0,T).applyMatrix4(s);let H=e(l.x,l.z)+X0(l.x,e(l.x,l.z),l.z,o)-.03,_=C?.1+.07*u():A*(.17+.28*S*(.45+.55*u())),D=n||C?3:B?4:5;for(let F=0;F<D;F++){let $=((F+.5)/D-.5)*qi*.92+(u()-.5)*.35,Z=g*lr($)+E*Hr($),K=b*lr($)+y*Hr($);d.set(Z,0,K).transformDirection(s);let ne=L&&F===1,te=_*(ne?1.45:.62+.55*u())*(B?.62:1),q=ne?.0045:B?.03+.014*u():.014+.013*u();h(l.x+(u()-.5)*.05*d.z,H,l.z-(u()-.5)*.05*d.x,d.x,d.z,te,q*(n?B?.8:1.25:1),te*(ne?.22:B?.95:.34+.5*u()),ne?r5:R+.3*u()>.58?Fc:Gi,ur(.42,Ii(Vi(.02,te))*.62))}}for(let[v,k,E,y,g,b,w]of[[m,x,1,0,0,1,p-m],[m,f,1,0,0,-1,p-m],[m,f,0,1,-1,0,x-f],[p,f,0,1,1,0,x-f]]){let r=Math.round(w*(n?30:34));for(let S=0;S<r;S++){let z=-.5+(w+1)*u(),M=.1+o5*u(),T=v+E*z+g*M,A=k+y*z+b*M,C=2*qi*u(),B=u(),L=u(),R=u();if(!Jd(T,A)||b>0&&dr(T-kn.x)<kn.w/2+.4+.5*M||b<0&&dr(T-1.466)<1.3)continue;l.set(T,0,A).applyMatrix4(s);let H=e(l.x,l.z),_=H+X0(l.x,H,l.z,o)-.03,D=(.13+.17*L)*(.7+.55*M);d.set(lr(C),0,Hr(C)),h(l.x,_,l.z,d.x,d.z,D,(.015+.014*L)*(n?1.4:1),D*(.25+.45*R),B>.55?Fc:Gi,ur(.42,Ii(D)*.62))}}if(a)for(let v=0,k=n?2600:4200;v<k;v++){let E=(2*u()-1)*(fr.half[0]+.8),y=(2*u()-1)*(fr.half[1]+.8),g=fr.x+.849*E+.529*y,b=fr.z+.529*E-.849*y,w=2*qi*u(),r=u(),S=u(),z=u(),M=e(g,b),T=t5(g,b,M);if(!T)continue;let A=T*(.12+.15*S);h(g,M-.012,b,lr(w),Hr(w),A,(.0075+.0075*S)*(n?1.5:1),A*(.25+.5*z),r>.5?n5:Gi,ur(.42,Ii(A)*.62))}for(let[v,,k]of c)for(let E=0,y=n?30:46;E<y;E++){let g=2*qi*(E+u())/y,b=.08+.115*u()*u(),w=v+b*lr(g),r=k+b*Hr(g),S=(.07+.12*u())*(1.1-1.6*(b-.08))*(.88+.24*lr(g-3.6)),z=u();h(w,e(w,r)-.03,r,lr(g+.5*(u()-.5)),Hr(g+.5*(u()-.5)),S,(.004+.004*u())*(n?1.25:1),S*(.22+.5*u()),z>.55?Fc:Gi,ur(.42,Ii(S)*.62))}return i(t,"wall_grass")}var om=e=>[[8826192,13886588],[8102990,11850088]].map(([t,o])=>[new Ze(t).multiplyScalar(1+.5*e),new Ze(o).multiplyScalar(1+.7*e)]),s5=om(1),i5=om(.12),{min:tm,max:Oc,sin:c5,cos:l5,sqrt:f5,PI:u5}=Math,ka={f:[-3.1,3.2],r:[-3.2,2.6]};function d5(e,t,o){let{things:n,feet:a,edge:c}=Bi(e,t),s=tm(1,Oc(0,(o-.07)/.1));return n<.015||c>.16||!s?0:s*(.66+.34*tm(1,Oc(0,(c+.3)/.55)))*(a<0?.55:1)}function nm(e,t,o=!1){let{rand:n,blade:a,sown:c}=Nc(7841,!0),s=o?12500:24e3;for(let l=0;l<s;l++){let d=Je.x+ka.f[0]+(ka.f[1]-ka.f[0])*n(),u=Je.z+ka.r[0]+(ka.r[1]-ka.r[0])*n(),h=2*u5*n(),i=n(),m=n(),p=n(),f=n(),x=e(d,u),v=x==null?0:d5(d,u,x);if(!v||f>1.1-4*Oc(0,Bi(d,u).edge))continue;let k=v*(.065+.065*m);a(d,x-.006,u,l5(h),c5(h),k,(.004+.0036*m)*(o?1.6:1),k*(.22+.55*p),(Bi(d,u).edge<-.24+.16*f?s5:i5)[i>.45?0:1],.3*f5(k))}return c(t,"camp_grass")}var rm=`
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
`;var m5=Eo.has("house"),am={front:4.24,rear:4.28};function sm(e,t,o,n,a,c,s){let l=u=>new t.Color(...u.map(h=>h/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...o.center)},uPlasterLit:{value:l(o.lit_srgb)},uFrontLit:{value:l(o.front_lit_srgb||o.lit_srgb)},uPlasterShade:{value:l(o.shade_srgb)},uRearShade:{value:l(o.rear_shade_srgb)},uPlasterMedian:{value:l(o.source_median_srgb)},uWearBounds:{value:new t.Vector4(...o.weathered_corners)},uSideTextureStrength:{value:o.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:n,uPlasterLive:s,uLimeTile:Qr.lime,uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite,uHwOpen:tn.rect,uHwOpenSpan:tn.span,uHwOpenNo:tn.no,uHwOpenKind:tn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ui+ci+za+Cd+oa+rm+c.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Bd}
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
      ${m5?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${am.rear},${am.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var p5={z:.958,top:4.55},h5={z:.99,top:4.538};function im({v:e,tri:t,grain:o}){let n=Zn[0],a=(n.x[0]+n.x[1])/2,c=9794382,s=7096885,l=(m,p,f,x,v)=>{t(m,p,f,v),t(m,f,x,v)};function d(m,p,f,x,v,k,E,y,g,b,w=!1){let r=M=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([T,A])=>{let C=T*v/2,B=A*k/2,L=m(p+C,f+B,x+M);return L.uv=w?[B+f,C+p+M,.8]:[C+p,B+f+M,.8],L}),S=r(0),z=r(E);o(M=>M.uv),l(...z,y),l(...S.slice().reverse(),g);for(let M=0;M<4;M++){let T=(M+1)%4;l(S[M],S[T],z[T],z[M],M===2?b:g)}o(null)}function u(m,p){let f=-6.91+.558*p,x=4.218,v=.683*p,k=(S,z=0)=>{let M=.043-z;return[m(f-M,x+z,S),m(f+M,x+z,S),m(f+M,x+.144,S),m(f-M,x+.144,S)]},E=k(.01),y=k(.244),g=k(.25,.005);for(let S of[0,1,3]){let z=(S+1)%4;o(M=>[M.z+v,(S?M.y:M.x)+.59*v,.8]),l(E[S],E[z],y[z],y[S],s),l(y[S],y[z],g[z],g[S],c)}let b=.33*Math.sin(p*2.64);o(S=>{let z=S.x-a-f,M=z/.038+b;return[v+1.6*z,.37*v+.87*(S.y-x)-.016*M*M,.9]});let w=g[0],r=g[3];for(let S=1;S<=4;S++){let z=g[0].clone().lerp(g[1],S/4),M=g[3].clone().lerp(g[2],S/4);l(w,z,M,r,c),w=z,r=M}o(null)}function h(){let m=(p,f,x)=>e(a+p,f,n.hinge[1]+x);for(let p=0;p<23;p++)u(m,p);i(e,p5)}function i(m,{z:p,top:f}){let x=-5.355,v=0;for(;x<8.285;){let k=Math.min(.36+.13*(.5+.5*Math.sin(v*2.39)),8.285-x),E=f+.006*Math.sin(v*1.73),y=.004*Math.sin(v*3.1+.6);d(m,x+k/2,(E+f-.08)/2,p-.03+y,k+.001,E-f+.08,.03,[10324588,10982517,9732452][v%3],8219731,11574396),x+=k,v++}d(m,1.465,f-.041,p-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>i((m,p,f)=>e(2.93-m,p,-7.025-f),h5)}}function cm(e){for(let t=0;t<e.count;t++){let o=e.getZ(t),n=e.getY(t),a=Math.min(5.36-.8167*o,11.108+.8167*o)-.085;n>a&&n>4.3&&e.setY(t,a)}}var Dn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},Ta={v:.508,height:.056,run:.42};function lm(e){let{position:t,uv:o}=e.attributes,n=e.index,a=new Set,c=new Set;for(let l=0;l<n.count;l+=3){let d=[n.getX(l),n.getX(l+1),n.getX(l+2)],u=d.every(h=>(t.getX(h)<-4.95||t.getX(h)>7.87)&&t.getY(h)>4.3&&o.getY(h)>.74&&o.getY(h)<.775);d.forEach(h=>(u?a:c).add(h))}let s=0;for(let l of a)if(!c.has(l)){let d=t.getX(l),u=t.getY(l),h=t.getZ(l),i=u+.8167*Math.abs(h+3.5125)-8.057,m=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);o.setXY(l,h*Ta.run,Ta.v+Ta.height*Math.min(1,Math.max(0,m>.9?.5+i*3.2:m*.5))),s++}return{count:s,shared:a.size-s}}function fm(e){let{position:t,uv:o}=e.attributes,n=e.index,a=m=>{let p=t.getX(m),f=t.getY(m),x=t.getZ(m);return(p<Dn.x[0]||p>Dn.x[1])&&f>Dn.y[0]&&f<Dn.y[1]&&x>Dn.z[0]&&x<Dn.z[1]},c=m=>t.getX(m)>7.89&&t.getY(m)>.004&&t.getY(m)<.09&&t.getZ(m)>-5.85&&t.getZ(m)<-4.57,s=m=>t.getX(m)>7.88&&t.getX(m)<7.915&&t.getZ(m)>.705&&t.getZ(m)<.74&&t.getY(m)>3.9&&t.getY(m)<4.74,l=new Set,d=new Set,u=0,h=0;for(let m=0;m<n.count;m+=3){let p=[n.getX(m),n.getX(m+1),n.getX(m+2)];if(p.every(c)){for(let x=1;x<3;x++)n.setX(m+x,p[0]);u++}if(p.every(s)){for(let x=1;x<3;x++)n.setX(m+x,p[0]);h++}let f=p.every(a)?l:d;p.forEach(x=>f.add(x))}let i=0;for(let m of l)if(!d.has(m)){let p=t.getX(m),f=t.getY(m),x=t.getZ(m);o.setXY(m,(p+x)*Ta.run,Ta.v+Ta.height*(f-Dn.y[0])/(Dn.y[1]-Dn.y[0])),i++}return{count:i,shared:l.size-i,planks:u,ribbons:h}}function um(e,t,o,n=[],a=!1){let c=(E,y,g)=>new e.Vector3(E,y,g),s=[],l=[],d=[],u=null;function h(E,y,g,b){let w=new e.Color(b);for(let r of[E,y,g])s.push(r.x,r.y,r.z),l.push(w.r,w.g,w.b),u?d.push(...u(r)):d.push(0,0,0)}function i(E,y,g,b){let w=y.clone().sub(E).normalize(),r=w.clone().cross(Math.abs(w.z)<.9?c(0,0,1):c(0,1,0)).normalize(),S=w.clone().cross(r),z=M=>r.clone().multiplyScalar(g*Math.cos(M*Math.PI/3)).addScaledVector(S,g*Math.sin(M*Math.PI/3));for(let M=0;M<6;M++){let T=z(M),A=z(M+1),C=E.clone().add(T),B=y.clone().add(T),L=E.clone().add(A),R=y.clone().add(A);h(C,L,B,b),h(L,R,B,b),h(y,B,R,b)}}function m(E){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(s,3)),y.setAttribute("color",new e.Float32BufferAttribute(l,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();let g=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});y.setAttribute("mill",new e.Float32BufferAttribute(d,3)),g.customProgramCacheKey=()=>"painted-sills",g.onBeforeCompile=w=>{w.uniforms.uTimber=Qn(),w.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),w.fragmentShader=Jn+`varying vec3 vMill;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)},t(g);let b=new e.Mesh(y,g);return b.name=E,b.userData.doorHardware=!1,b.userData.houseWarp=!0,b.userData.keepPainted=!0,b.receiveShadow=!0,o.add(b),b}let p=E=>{let y=E.geometry.boundingBox;return y.max.x-y.min.x<y.max.z-y.min.z?"gable":y.min.z>-3.52?"front":"rear"},f=0;function x(E,y,g,{door:b,pair:w,wall:r,underEave:S,sunk:z=0}){let M=y/2,T=g/2,A=b?.092:.066,C=[4601385,11045210,7760717,11835493,5589042];function B(_,D,F,$,Z,K,ne,te=C){let q=Z/2,re=Math.min(.011,q*.42),X=[[-q,K],[-q,ne-re],[-q+re,ne],[q-re,ne],[q,ne-re],[q,K]],J=++f*.381;function I(j){return X.map(([N,P])=>{let W=_?E(D+N,F+j,P):E(D+j,F+N,P);return W.boardUV=[j+J,N+P*.46+J*.37,1],W})}let Y=I((_?-1:1)*$/2),O=I((_?1:-1)*$/2);u=j=>j.boardUV;for(let j=0;j<5;j++)h(Y[j],Y[j+1],O[j],te[j]),h(O[j],Y[j+1],O[j+1],te[j]),j>0&&j<5&&(h(Y[0],Y[j],Y[j+1],6047541),h(O[0],O[j],O[j+1],7559744));u=null}let L=[3615524,7821113,5325358,8874305,4272676],R=M+(b?.006:-.025),H=2*(R+A);for(let _ of[-1,1]){let D=_*(R+A/2);B(!0,D,0,g,A,-.028,.053-z),B(!0,_*(R+.008),0,g,.016,.049,.067,L);for(let F of[T-.072,.082-T])i(E(D,F,.05),E(D,F,.058),.007,5193004)}if(S)r==="front"?(B(!1,0,T+.028,H,.056,-.026,.065),f+=2,B(!1,0,T+.064,H+.056,.022,.008,.094,L)):(f+=3,B(!1,0,T+.069,H+.104,.022,.008,.118,L));else{if(B(!1,0,T+.031,H,.062,-.026,.064),B(!1,0,T+.069,H+.044,.018,-.019,.077,L),B(!1,0,T+.095,H+.106,.034,-.025,b?.16:.108),w&&B(!0,0,0,g,.082,-.012,.063),b||w)return;B(!1,0,T+.117,H+.119,.013,.008,.116,L)}for(let _ of[-T*.685,T*.67]){let D=R-.011;i(E(D,_-.042,.071),E(D,_+.042,.071),.012,5784622),i(E(D,_+.028,.071),E(D,_+.043,.071),.013,12095838)}if(r==="front"){B(!1,0,-T-.026,H,.055,-.026,.053);return}B(!1,0,-T-.063,H-.071,.072,-.032,.054,L),B(!1,0,-T-.015,H+.102,.049,-.036,.157),B(!1,0,-T-.047,H+.067,.017,.021,.135,L);for(let _ of[-1,1]){let D=_*(M-.053),F=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],$=ne=>F.map(([te,q])=>E(D+ne*.025,te-T,q)),Z=$(-1),K=$(1);for(let ne=1;ne<Z.length;ne++)h(Z[ne-1],K[ne-1],Z[ne],5323305),h(K[ne],K[ne-1],Z[ne],6769974),ne>1&&(h(Z[0],Z[ne-1],Z[ne],5654063),h(K[0],K[ne-1],K[ne],8480330))}}let v=im({v:c,tri:h,grain:E=>{u=E}}),k={};for(let E of[...n].sort((y,g)=>p(y).localeCompare(p(g)))){let C=function(L,R,H,_,D){let F=H*.5,$=[[-_,-.003],[-_,D-.005],[-_*.65,D],[_*.65,D],[_,D-.005],[_,-.003]],Z=$.map(([te,q])=>L?A(R+te,-F,q):A(-F,R+te,q)),K=$.map(([te,q])=>L?A(R+te,F,q):A(F,R+te,q)),ne=L?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let te=0;te<5;te++)h(Z[te],Z[te+1],K[te],ne[te]),h(K[te],Z[te+1],K[te+1],ne[te])},y=p(E),g=k[y]??={start:s.length/3,count:0};if(!g.count&&a&&y!=="gable"){y==="front"?v.porch():v.rear();let L=Zn[y==="front"?0:1];x((R,H,_)=>c((L.x[0]+L.x[1])/2+L.side*R,(L.y[0]+L.y[1])/2+H,L.hinge[1]+L.side*_),L.x[1]-L.x[0],L.y[1]-L.y[0],{door:!0,sunk:y==="rear"?.035:0})}let b=E.geometry.boundingBox,w=b.getCenter(c()),r=b.getSize(c()),S=r.z>r.x,z=S?c(Math.sign(w.x-1.47),0,0):c(0,0,Math.sign(w.z+3.52)),M=c(0,1,0).cross(z),T=Math.max(r.x,r.z),A=(L,R,H)=>w.clone().addScaledVector(M,L).addScaledVector(z,H).setY(w.y+R);i(A(-.038,.005,.036),A(.022,.005,.036),.009,6705206),i(A(.018,.005,.036),A(.03,.028,.04),.01,11962696),C(!0,0,.94*r.y,.016*T,.026),C(!1,0,.91*T,.009*r.y,.02);for(let L of[-1,1])C(!0,L*.452*T,.94*r.y,.012*T,.022),C(!1,L*.462*r.y,.92*T,.008*r.y,.023);y==="rear"&&w.y<2.4&&w.x>3?w.x<4.666&&x((L,R,H)=>A(L-T*.5,R,H),2*T,r.y,{pair:!0}):x(A,T,r.y,{wall:y,underEave:!S&&w.y>2.4}),g.count=s.length/3-g.start}s.length&&(m("window_beads").userData.sashRanges=k)}var{sin:on,cos:Cr,PI:xn,min:_a,max:Ui,hypot:dm}=Math,Ic=2*xn,hm=100,vm=200,v5={wood:0,arris:1,end:2,iron:3,pane:4,turned:5,brass:6,dark:7,lamp:8,copper:9,sill:10},et=v5,qc={front:{planks:[.212,.222,.236,.216,.206],straps:[.232,1.285],ledge:.062,light:{a:.546,y:1.056,w:.104,tall:0},hand:[.962,.8],ring:!0,pale:[.59,.388,.184],deep:[.328,.178,.068]},rear:{planks:[.214,.226,.22,.232,.208],straps:[.268,1.622],ledge:.066,light:{a:.55,y:1.332,w:.118,tall:.15},hand:[.968,.985],ring:!1,pale:[.455,.228,.094],deep:[.232,.098,.038]}},xm=e=>[e.x[1]-e.x[0],e.y[1]-e.y[0]];function gm(e,t){let[o,n]=xm(t),a=(u,h,i)=>[t.x[0]+u,t.y[0]+h,t.hinge[1]+t.side*i],c=[],s=e.count;e.shift=u=>{let h=a(...u);return c.push(h),h};function l(u,h){let i=e.index.length,m=a(...u);h();let p=0;for(let f=i;f<e.index.length;f+=3){let[x,v,k]=[0,1,2].map(E=>c[e.index[f+E]-s].map((y,g)=>y-m[g]));p+=x[0]*(v[1]*k[2]-v[2]*k[1])+x[1]*(v[2]*k[0]-v[0]*k[2])+x[2]*(v[0]*k[1]-v[1]*k[0])}if(p<0)for(let f=i;f<e.index.length;f+=3){let x=e.index[f+1];e.index[f+1]=e.index[f+2],e.index[f+2]=x}}function d(u,[h,i],m,p,{r:f=.005,id:x=1,kind:v=et.wood,edges:k=[v,v],rows:E=4,dip:y=0,ends:g=!0}={}){let b=(m[0]+m[1])/2,w=(m[1]-m[0])/2,r=(h+i)/2,S=(B,L)=>y&&L>b?y*Ui(0,1-((B-r)/(.4*(i-h)))**2)**2:0,z=(B,L,R)=>{let H=L-S(B,L);return u==="y"?[L,B,R]:[B,H,R]},M=f>0,T=M?[[[m[0]+f,p[1]],[m[1]-f,p[1]],v],[[m[1]-f,p[1]],[m[1],p[1]-f],et.arris],[[m[1],p[1]-f],[m[1],p[0]+f],k[1]],[[m[1],p[0]+f],[m[1]-f,p[0]],et.arris],[[m[1]-f,p[0]],[m[0]+f,p[0]],v],[[m[0]+f,p[0]],[m[0],p[0]+f],et.arris],[[m[0],p[0]+f],[m[0],p[1]-f],k[0]],[[m[0],p[1]-f],[m[0]+f,p[1]],et.arris]]:[[[m[0],p[1]],[m[1],p[1]],v],[[m[1],p[1]],[m[1],p[0]],k[1]],[[m[1],p[0]],[m[0],p[0]],v],[[m[0],p[0]],[m[0],p[1]],k[0]]],A=([B,L])=>[_a(m[1]-f,Ui(m[0]+f,B)),_a(p[1]-f,Ui(p[0]+f,L))],C=M?[[h,h+f,1,0],[h+f,i-f,E],[i-f,i,1,1]]:[[h,i,E]];e.id=x,l(z(r,b,(p[0]+p[1])/2),()=>{for(let[B,L,R]of T)for(let[H,_,D,F]of C)e.net(D,1,($,Z)=>{let K=[B[0]+(L[0]-B[0])*$,B[1]+(L[1]-B[1])*$],ne=H+(_-H)*Z;(F===0&&Z===0||F===1&&Z===1)&&(K=A(K)),e.put(z(ne,...K),ne-r,K[0]-b,F===void 0?R:et.arris)});if(g)for(let B of[h,i])e.net(1,1,(L,R)=>e.put(z(B,m[0]+f+L*2*(w-f),p[0]+f+R*(p[1]-p[0]-2*f)),L*2*w,R*(p[1]-p[0]),et.end));if(g){let B=e.index.length;for(let L=B-6;L<B;L+=3){let R=e.index[L+1];e.index[L+1]=e.index[L+2],e.index[L+2]=R}}})}return{W:o,H:n,at:a,solid:l,stock:d}}function mm(e,t,o){let{a:n,y:a,w:c,tall:s}=e,l=c+o;if(!s)return Array.from({length:t+1},(h,i)=>[n+l*Cr(i/t*Ic),a+l*on(i/t*Ic)]);let d=Array.from({length:t-5},(h,i)=>[n+l*Cr(i/(t-6)*xn),a+.04+l*on(i/(t-6)*xn)]),u=a-s-o;return[...d,d.at(-1),[n-l,u],[n-l,u],[n+l,u],[n+l,u],d[0]]}function x5(e,t,o){let n=qc[t.id],{W:a,H:c,solid:s,stock:l}=gm(e,t),d=-U0,u=0;n.planks.forEach((v,k)=>{let E=k===n.planks.length-1,y=E?a:u+v,g=.0011*on(k*2.4+1);l("y",[.004,c],[u,y],[d-g,g],{r:o?.0058:0,id:k+1,edges:[k?et.dark:et.wood,E?et.wood:et.dark],rows:4}),u=y});for(let[v,k]of n.straps.entries()){l("a",[.046,a-.046],[k-n.ledge,k+n.ledge],[d-.03,d+.001],{r:o?.009:0,id:8+v,rows:4});let E=[[0,.01806],[.012,.02494],[.04,.02451],[.08,.02107],[.128,.01591],[.162,.01075],[.172,.00903],[.18,.01161],[.1888,.01935],[.1984,.02451],[.2088,.02236],[.2192,.01419],[.2288,.005332],[.2336,688e-6]],y=o?E:E.filter((g,b)=>[0,1,4,6,9,11,13].includes(b));if(e.id=20+v,s([.11,k,-.002],()=>{for(let g=0;g<(o?4:1);g++)e.net(y.length-1,1,(b,w,r,S)=>{let[z,M]=y[S],T=_a(.0042,M*.45),A=.0062-.0016*z/.23,C=o?[[-M,-.002],[-M+T,A],[0,A+(z>.176?.0036:.0012)],[M-T,A],[M,-.002]][g+r]:[r?M:-M,.005];e.put([z,k+C[0],C[1]],z,C[0],et.iron)})}),s([0,k,0],()=>e.turned([0,k,0],[0,1,0],o?[[-.071,0],[-.065,.0105],[-.057,.007],[-.055,.0128],[-.019,.0128],[-.019,.0116],[.019,.0116],[.019,.0128],[.055,.0128],[.057,.007],[.065,.0105],[.071,0]]:[[-.066,0],[-.066,.012],[.066,.012],[.066,0]],et.iron,o?8:5)),o)for(let g of[.046,.118])s([g,k,.004],()=>e.turned([g,k,.004],[0,0,1],[[0,.0088],[.0048,.007],[.007,0]],et.iron,7));if(o)for(let g=0;g<5;g++){let b=.105+g*(a-.21)/4;s([b,k,d-.029],()=>e.turned([b,k,d-.029],[0,0,-1],[[0,.008],[.0046,0]],et.iron,6))}}let{light:h}=n,i=o?h.tall?30:28:14;for(let[v,k]of[[.001,1],[d-.001,-1]]){e.id=30+k;let E=o?[[0,0],[0,.0175],[.005,.0228],[.0115,.0232],[.0185,.0155],[.026,.0133],[.0315,0]]:[[0,0],[.004,.022],[.022,.02],[.0315,0]],y=0,g=E.map(([S])=>mm(h,i,S));s([h.a,h.y,v],()=>e.net(E.length-1,g[0].length-1,(S,z,M,T)=>{M||(y=T?y+dm(E[T][0]-E[T-1][0],E[T][1]-E[T-1][1]):0),e.put([...g[T][M],v+k*E[T][1]],S*(h.tall?1.05:.75),y,et.turned)}));let b=mm(h,i,.001),w=v+k*.003;s([h.a,h.y,v-k*.02],()=>{let S=e.put([h.a,h.y,w],0,0,et.pane),z=b.map(([M,T])=>e.put([M,T,w],M-h.a,T-h.y,et.pane));for(let M=1;M<z.length;M++)e.index.push(S,z[M-1],z[M])});let r=(S,z,M)=>l(S,z,[M-.0055,M+.0055],k>0?[w-.002,w+.0105]:[w-.0105,w+.002],{r:o?.003:0,id:40,kind:et.turned,rows:1,ends:!1});h.tall?(r("y",[h.y-h.tall,h.y+.04+h.w],h.a),r("a",[h.a-h.w,h.a+h.w],h.y+.012)):(r("y",[h.y-h.w,h.y+h.w],h.a),r("a",[h.a-h.w,h.a+h.w],h.y))}let[m,p]=n.hand;for(let[v,k]of[[.001,1],[d-.001,-1]]){e.id=50;let E=(y,g)=>1+(g<.45?(n.ring?.115:.05)*Cr((n.ring?4:6)*y):0);if(s([m,p,v],()=>e.turned([m,p,v],[0,0,k],o?[[0,.046],[.0034,.046],[.0062,.041],[.008,.029],[.0145,.0212],[.0205,.0195]]:[[0,.046],[.006,.04],[.0205,.019]],et.iron,o?20:8,E)),o){let y=p-.118;s([m,y,v],()=>e.turned([m,y,v],[0,0,k],[[0,.026],[.0028,.025],[.004,.021],[.0044,0]],et.iron,18,g=>1/dm(Cr(g)/.62,on(g)/1.25)*1)),s([m,y,v],()=>e.turned([m,y+.006,v+k*.0046],[0,0,k],[[0,.0058],[2e-4,0]],et.dark,10)),s([m,y,v],()=>e.net(1,1,(g,b)=>e.put([m+(g-.5)*(.004+.004*(1-b)),y-.013+b*.018,v+k*.0048],0,0,et.dark)))}if(e.id=50+hm,s([m,p,v+k*.019],()=>e.turned([m,p,v+k*.019],[0,0,k],o?[[0,.0165],[.006,.0165],[.0085,.0145],[.0165,.0162],[.0245,.013],[.028,0]]:[[0,.016],[.026,.012],[.028,0]],et.iron,o?12:6)),n.ring){let g=o?20:10,b=Array.from({length:g+1},(w,r)=>{let S=r/g*Ic+xn/2;return[m+.046*Cr(S),p-.046+.006+.046*on(S),v+k*(.03-.012*(1-on(S)))]});s([m,p-.046,v+k*.03],()=>e.cord(b,w=>.0056+.0026*on(xn*w)**4,et.iron,o?6:4,null,[0,0,1]))}else{let y=o?15:6,g=Array.from({length:y+1},(b,w)=>{let r=w/y,S=Ui(0,r-.8)/.2;return[m-.15*_a(r/.8,1)-.013*on(S*xn*.9),p+.01*on(r*xn)-.005*r-.016*(1-Cr(S*xn*.9)),v+k*(.034+.01*on(_a(1,r*2.2)*xn/2))]});s([m-.07,p,v+k*.04],()=>e.cord(g,b=>b<.001||b>.999?4e-4:.0118-.0052*b+.0022*on(xn*_a(1,b/.8))**2,et.iron,o?8:5,b=>1+.16*Cr(2*b),[0,0,1]))}}let f=d-.003,x=p+.064;if(l("a",[a-.315,a-.031],[x-.0085,x+.0085],[f-.0085,f],{r:o?.0022:0,id:60+vm,kind:et.iron,rows:2}),e.id=61,o){s([a-.315,x,d],()=>e.turned([a-.305,x,d],[0,0,-1],[[0,.017],[.0125,.017],[.0155,.013],[.0165,0]],et.iron,12));let v=a-.165;s([v,x+.012,d-.008],()=>e.cord([[v,x-.024,d+.002],[v,x-.024,d-.012],[v,x-.016,d-.0185],[v,x+.032,d-.0185],[v,x+.04,d-.012],[v,x+.04,d+.002]],.0048,et.iron,6,null,[1,0,0]))}}function g5(e,t,o){let n=qc[t.id],{W:a,solid:c,stock:s}=gm(e,t),l=-U0,d=n.hand[1]+.064;s("a",[-.055,a+.055],[-.052,-.0015],[-.118,t.side>0?.03:.034],{r:o?.008:.004,id:70,kind:et.sill,rows:o?16:6,dip:o?.0085:.006}),o&&(e.id=71,s("y",[d-.038,d+.034],[a-.0275,a-.024],[l-.036,l-.004],{r:.001,id:71,kind:et.iron,rows:1}),s("y",[d-.02,d-.009],[a-.04,a-.026],[l-.03,l-.003],{r:.002,id:71,kind:et.iron,rows:1}),c([a-.038,d,l-.016],()=>e.cord([[a-.036,d-.014,l-.016],[a-.043,d-.008,l-.016],[a-.046,d+.006,l-.016]],h=>.0045-.0015*h,et.iron,5,null,[0,0,1])));let u=Y0[t.id];e.shift=h=>h,zf(e,u,t.side,o)}function ym(e,t,o){let n=Zr();t(n,e,!0);let a=n.index.length;t(n,e,!1);let c=n.geometry(),s=c.index.array,l=new Se(s.slice(0,a),1),d=new Se(s.slice(a),1);return c.setIndex(l),c.computeBoundingBox(),c.computeBoundingSphere(),{geometry:c,lod:{near:l,far:null,on:"near",fine:[{error:o,index:d}]}}}var y5=e=>ym(e,x5,.006),w5=e=>ym(e,g5,.006),b5=`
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

`;function pm(e,t,o,n){let a=qc[e.id],[c,s]=xm(e),l=Y0[e.id],d=(p,f,x,v)=>({value:new _t(p,f,x,v)}),u=new Et({name:o?"door "+e.id+" still":e.paint}),h={uDoorAt:d(e.x[0],e.y[0],e.hinge[1],e.side),uDoorSize:{value:new Ae(c,s)},uDoorLight:d(a.light.a,a.light.y,a.light.w,a.light.tall),uDoorHand:d(...a.hand,a.ring?1:0,a.ledge),uDoorStraps:{value:new Ae(...a.straps)},uDoorPale:{value:new Q(...a.pale)},uDoorDeep:{value:new Q(...a.deep)},uDoorLamp:{value:new Q(l.x,l.y,l.z)},uDoorMoves:n};u.onBeforeCompile=p=>{Object.assign(p.uniforms,h),p.vertexShader=`attribute vec3 made; attribute float own; uniform vec4 uDoorAt; uniform vec2 uDoorSize; uniform vec4 uDoorHand; uniform vec3 uDoorMoves; varying vec4 vDoor; varying vec3 vDoorP, vDoorN, vDoorEye;
vec3 drTurn(vec3 v,float a){ float s=sin(a),c=cos(a); return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z); }
`+p.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float drPart=own<50.?0.:own<${hm}.?0.:own<${vm}.?1.:2.;
      float drAngle=drPart<.5?0.:drPart<1.5?uDoorMoves.y*(uDoorHand.z>.5?-.95:.50):uDoorMoves.y*.20;
      if(drPart>.5)objectNormal=drTurn(objectNormal,drAngle);`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vDoorP=vec3(position.xy-uDoorAt.xy,(position.z-uDoorAt.z)*uDoorAt.w);
      if(drPart>.5){ vec2 c=uDoorAt.xy+(drPart<1.5?uDoorHand.xy:vec2(uDoorSize.x-.305,uDoorHand.y+.064)); transformed=vec3(c,0.)+drTurn(transformed-vec3(c,0.),drAngle); }
      vDoor=vec4(made,own-drPart*100.); vDoorN=objectNormal;
      vDoorEye=(cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz)*mat3(modelMatrix);`),p.fragmentShader=oa+b5+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float drShine,drLit; vec3 drN=normalize(vDoorN+vec3(0.,0.,1e-5)); drN.z*=uDoorAt.w; vec3 drE=normalize(vDoorEye); drE.z*=uDoorAt.w;
      diffuseColor.rgb=doorPaint(vDoorP,vDoor,drN,drE,length(fwidth(vDoorP)),drShine,drLit);`)},u.customProgramCacheKey=()=>"the doors",t(u);let i=u.onBeforeCompile,m=u.customProgramCacheKey.bind(u);return u.onBeforeCompile=(p,f)=>{i(p,f),p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},u.customProgramCacheKey=()=>m()+"-doors",u}function wm(e,t,o,n){let a={value:new Q},c=y5(t),s=w5(t);e.geometry.dispose(),e.geometry=c.geometry,e.material=pm(t,o,!1,a);let l=new Le(s.geometry,pm(t,o,!0,a));l.name="IQ_door_"+t.id;for(let[d,u]of[[e,c.lod],[l,s.lod]])Object.assign(d.userData,{lod:u,houseWarp:!0,keepPainted:!0,basic:d.material,doorMoves:a.value,doorHardware:d!==e}),d.receiveShadow=!0;return e.userData.beside=l,n.add(l),[e,l]}var{sin:Ms,cos:$i,PI:Gc,max:bm,sqrt:S5}=Math,Es=2*Gc;function Mm(e){let t=[],o=e()*Es,n=(c,s,l)=>{let d=S5(1-s*s);t.push([d*$i(c),s,d*Ms(c),l])};n(o,.93+.06*e(),.7+.14*e());let a=6+Math.floor(e()*2.99);for(let c=0;c<a;c++)n(o+(c+.7*(e()-.5))/a*Es,-.04+.3*e(),.76+.22*e());for(let c=0;c<4;c++)n(o+.6+(c+.8*(e()-.5))/4*Es,.46+.26*e(),.78+.13*e());for(let c=0;c<5;c++)n(e()*Es,.05+.8*e(),.9+.06*e());return t}function M5(e,t,o,n,a=20){let c=0,s=0,l=0;for(let[d,u,h,i]of e){let m=bm(0,(d*t+u*o+h*n)/i);c+=m**a,m>s?(l=s,s=m):m>l&&(l=m)}return[c**(-1/a),bm(0,1-(s-l)/s/.1)]}var Sm=-.42;function Em(e,t,o,n,a,c){let s=(u,h,i)=>{let m=$i(h)*$i(u),p=Ms(h),f=$i(h)*Ms(u),[x,v]=M5(e,m,p,f),k=1+.012*Ms(9*m+5*p+e[0][3]*40)*Ms(7*f-8*p+e[1][3]*50);a(m*x*k,p*x*k,f*x*k,v,i)};for(let u=0;u<o;u++)for(let h=0;h<t;h++)s((h+u%2*.5)/t*Es,Sm+(Gc/2-Sm)*u/o,u);s(0,Gc/2,o);for(let u=0;u+1<o;u++)for(let h=0;h<t;h++){let i=(h+1)%t,m=n+u*t;u%2?c.push(m+h,m+t+h,m+t+i,m+h,m+t+i,m+i):c.push(m+h,m+t+h,m+i,m+i,m+t+h,m+t+i)}let l=n+(o-1)*t,d=n+o*t;for(let u=0;u<t;u++)c.push(l+u,d,l+(u+1)%t)}var zm=`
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
`;var{sin:Vc,cos:Uc,PI:E5,hypot:zs,abs:$c}=Math,Ra=2*E5,wo=[10,-1],Aa={near:620,far:1e3,last:88,big:96},Tm=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],km=9;function z5(e,t){if(Tm.some(([a,c,s])=>zs(e-a,t-c)<s))return 0;let o=e-xt.centre[0],n=t-xt.centre[1];return $c(o*xt.axis[0]+n*xt.axis[1])<3.4&&$c(n*xt.axis[0]-o*xt.axis[1])<.95?0:1}function _m(e,t,o=()=>!1,n=!1,a=null){let c=7610,s=()=>{c=c+1831565813|0;let S=Math.imul(c^c>>>15,1|c);return S=S+Math.imul(S^S>>>7,61|S)^S,((S^S>>>14)>>>0)/4294967296},l=[],d=[],u=[],h=[],i=[],m=[],p=(S,z)=>{let M=e(S,z);return M??null},f=0,x=0;function v(S,z,M,T,A=.72,C=!1,B=!1){let L=p(S,z),R=s()*.3,H=.62+.28*s(),_=.56+.34*s(),D=(f*.618034+.21)%1,F=Mm(s);if(L===null||L<t-.34||L>t+.3||o(S,z,M)||!B&&!z5(S,z)||m.some(([X,J,I])=>zs(S-X,z-J)<A*(M+I)))return!1;if(m.push([S,z,M]),C)return f++,!0;let $=M>.115,Z=M>.06,K=$?n?20:34:Z?n?12:22:n?8:12,ne=$?n?8:13:Z?n?5:8:n?3:5,te=Uc(T),q=Vc(T),re=l.length/3;return Em(F,K,ne,re,(X,J,I,Y)=>{let O=M*X,j=M*H*I,N=S+te*O-q*j,P=z+q*O+te*j,W=L-(B?.28:.1)*M+M*_*(J+R*X*.5);l.push(N,W,P),d.push(M),u.push(D,Y),h.push(W-(p(N,P)??L))},i),f++,$&&x++,!0}let k=S=>{let z=Uc(S),M=Vc(S),T=12,A=12;for(;A<60;){let C=p(wo[0]+z*A,wo[1]+M*A);if(C===null||C<t)break;T=A,A+=.4}if(A>=60)return null;for(let C=0;C<9;C++){let B=(T+A)/2,L=p(wo[0]+z*B,wo[1]+M*B);L!==null&&L>=t?T=B:A=B}return[wo[0]+z*T,wo[1]+M*T]},E=a?[-1,1].map(S=>Math.atan2(a.z+S*3.1-wo[1],a.x+1.4-wo[0])):[],y=S=>E.slice(0,2).some(z=>$c(Math.atan2(Vc(S-z),Uc(S-z)))<.26);for(let S=0;S<km;S++){let z=(S+.5+.62*(s()-.5))/km*Ra;(!a||!y(z))&&E.push(z)}for(let S of E){let z=k(S),M=k(S+.015);if(!z||!M)continue;let T=zs(M[0]-z[0],M[1]-z[1])||1,A=[(M[0]-z[0])/T,(M[1]-z[1])/T],C=[A[1],-A[0]],B=Math.atan2(A[1],A[0]),L=(_,D)=>[z[0]+A[0]*_+C[0]*D,z[1]+A[1]*_+C[1]*D],R=.19+.09*s(),H=s()<.5?-1:1;if(v(...L(0,.1+.22*s()),R,B+.8*(s()-.5))){v(...L(H*R*(1.1+.3*s()),.04+.22*s()),R*(.62+.22*s()),B+1.4*(s()-.5)),v(...L(-H*R*(1.05+.4*s()),.2+.22*s()),R*(.4+.2*s()),s()*Ra),s()<.75&&v(...L(H*R*(1.9+.8*s()),.1+.4*s()),R*(.38+.22*s()),s()*Ra),s()<.6&&v(...L(-H*R*(2.6+1.6*s()),.28+.5*s()),R*(.45+.25*s()),s()*Ra);for(let _=0;_<9;_++){let D=(s()+s()+s()-1.5)*1.5;v(...L(D,.02+.6*s()),.022+.042*s()*s()+.012*s(),s()*Ra,.9,n&&_%2>0)}}}let g=(S,z)=>m.filter(([M,T])=>zs(S-M,z-T)<4),b=(S,z)=>g(S,z).length<13&&g(S,z).every(([M,T])=>g(M,T).length<14);for(let[S,z]of Tm){let M=Math.atan2(z-wo[1],S-wo[0]);for(let T=0;T<7;T++){let A=T%3?1:-1,C=A*(.75+1.7*s()*s()),B=k(M+C/20),L=.026+.03*s(),R=-.16+.46*s(),H=s()*Ra;if(B){let _=zs(B[0]-wo[0],B[1]-wo[1]),D=B[0]+(B[0]-wo[0])/_*R,F=B[1]+(B[1]-wo[1])/_*R;b(D,F)&&v(D,F,L,H,1.1,n&&T%2>0,!0)}}}let w=new Qe;for(let[S,z,M]of[["position",l,3],["girth",d,1],["worn",u,2],["foot",h,1]])w.setAttribute(S,new $e(z,M));w.setIndex(i),w.computeVertexNormals();let r=new Le(w,new Et);return r.name="shore_stones",r.userData.stones=f,r.userData.boulders=x,r.userData.lain=m,k5(r.material,t),r}function k5(e,t){e.customProgramCacheKey=()=>"crag-small-pale",e.onBeforeCompile=o=>{o.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Aa.far/Aa.last).toFixed(2)}, ${(Aa.far/Aa.big).toFixed(2)}, smoothstep(.10, .20, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Aa.near}., ${Aa.far}., away * max(1. / girth, last)); }`),o.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+wf+zm+o.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(mix(normalize(vCragN), normalize(cross(dFdx(vCragAt), dFdy(vCragAt))), .62)), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function Rm(e,t){let o=e.index,n=e.attributes.position;if(!o)return 0;let a=new Map,c=[],s=new Int32Array(n.count);for(let y=0;y<n.count;y++){let g=[n.getX(y),n.getY(y),n.getZ(y)],b=g.map(w=>Math.round(w*1e4)).join();a.has(b)||(a.set(b,c.length),c.push(g)),s[y]=a.get(b)}let l=c.length,d=(y,g)=>y<g?y*l+g:g*l+y,u=new Map;for(let y=0;y<o.count;y+=3)for(let g=0;g<3;g++){let b=s[o.getX(y+g)],w=s[o.getX(y+(g+1)%3)];b!==w&&u.set(d(b,w),(u.get(d(b,w))||0)+1)}let h=[...u].filter(([,y])=>y===1).map(([y])=>[Math.floor(y/l),y%l]),i=[...new Set(h.flat())],m=new Map;for(let[y,g]of h){let b=c[y],w=c[g].map((z,M)=>z-b[M]),r=Math.hypot(...w);if(r<2*.004)continue;let S=[];for(let z of i){let M=[c[z][0]-b[0],c[z][1]-b[1],c[z][2]-b[2]],T=(M[0]*w[0]+M[1]*w[1]+M[2]*w[2])/r/r;T*r<.004||(1-T)*r<.004||Math.hypot(M[0]-T*w[0],M[1]-T*w[1],M[2]-T*w[2])<.001&&S.push(z)}S.length&&m.set(d(y,g),S)}if(!m.size)return 0;let p=[],f=[...s],x=[],v=y=>c[f[y]],k=y=>{for(let g=0;g<3;g++){let b=y[g],w=y[(g+1)%3],r=y[(g+2)%3],S=v(b),z=v(w),M=m.get(d(f[b],f[w]))||m.get(y.cut?.[g]);if(!M)continue;let T=z.map(($,Z)=>$-S[Z]),A=T[0]**2+T[1]**2+T[2]**2,C=$=>((c[$][0]-S[0])*T[0]+(c[$][1]-S[1])*T[1]+(c[$][2]-S[2])*T[2])/A,B=M.map($=>[C($),$]).filter(([$])=>$>1e-4&&$<1-1e-4).sort(($,Z)=>$[0]-Z[0]);if(!B.length)continue;let[L,R]=B[B.length>>1],H=n.count+p.length,_=y.cut?.[g]??d(f[b],f[w]);p.push([b,w,L]),f.push(R);let D=[b,H,r],F=[H,w,r];D.cut=[_,void 0,y.cut?.[(g+2)%3]],F.cut=[_,y.cut?.[(g+1)%3],void 0],k(D),k(F);return}x.push(y[0],y[1],y[2])};for(let y=0;y<o.count;y+=3)k([o.getX(y),o.getX(y+1),o.getX(y+2)]);let E=n.count+p.length;for(let[y,g]of Object.entries(e.attributes)){let b=g.itemSize,w=new t(new g.array.constructor(E*b),b,g.normalized);for(let r=0;r<n.count;r++)for(let S=0;S<b;S++)w.setComponent(r,S,g.getComponent(r,S));p.forEach(([r,S,z],M)=>{let T=n.count+M;for(let A=0;A<b;A++)w.setComponent(T,A,y==="position"?c[f[T]][A]:w.getComponent(r,A)*(1-z)+w.getComponent(S,A)*z)}),e.setAttribute(y,w)}return e.setIndex(new t(new(E>65535?Uint32Array:Uint16Array)(x),1)),p.length}function Am(e){let t=e.index,o=e.attributes.position;if(!t)return 0;let n=new Map,a=Int32Array.from({length:o.count},(h,i)=>i),c=h=>{for(;a[h]!==h;)h=a[h]=a[a[h]];return h};for(let h=0;h<o.count;h++){let i=[o.getX(h),o.getY(h),o.getZ(h)].map(m=>Math.round(m*1e3)).join();n.has(i)?a[c(h)]=c(n.get(i)):n.set(i,h)}for(let h=0;h<t.count;h+=3){let i=c(t.getX(h));a[c(t.getX(h+1))]=i,a[c(t.getX(h+2))]=i}let s=new Map;for(let h=0;h<t.count;h+=3){let i=c(t.getX(h)),m=s.get(i)||s.set(i,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(i);m.n++;for(let p=0;p<3;p++){let f=t.getX(h+p);[o.getX(f),o.getY(f),o.getZ(f)].forEach((x,v)=>{m.lo[v]=Math.min(m.lo[v],x),m.hi[v]=Math.max(m.hi[v],x)})}}let l=h=>{let i=s.get(h),[m,p,f]=i.hi.map((x,v)=>x-i.lo[v]);return i.n<=24&&m<.4&&f<.4&&m>.1&&f>.1&&p>4},d=[];for(let h=0;h<t.count;h+=3)l(c(t.getX(h)))||d.push(t.getX(h),t.getX(h+1),t.getX(h+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Lm={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var jc={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var ji={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var Br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var ue={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var Ki=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Hm=[],Cm=e=>{Hm.push(e)},Ut=e=>{for(let t of Hm)t(e);Ki&&window.parent.postMessage({isola:"v1",...e},location.origin)},H5={opening:!1};function Bm(e,t,o){return new Promise(n=>{let a=null,c=!1,s=()=>{clearTimeout(l),removeEventListener("message",d),n(a)},l=setTimeout(()=>{c||s()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(c=!0,H5.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(a=u.data.world),s()))}addEventListener("message",d),Ut({type:"hello",glb:e,build:t,bytes:o})})}function Dm(e){let t=e.geometry,{position:o,uv:n}=t.attributes;if(n?.count!==288||o.count!==n.count)return null;let a=Array.from({length:32},()=>new Q),c=new Uint8Array(32),s=new Q,l=new Se(new Float32Array(n.count*3),3);for(let f=0;f<n.count;f++){let x=Math.round(31*n.getX(f));if(x<0||x>31)return null;n.getY(f)<.99&&(a[x].add(s.fromBufferAttribute(o,f).applyMatrix4(e.matrixWorld)),c[x]++)}if(c.some(f=>f!==8))return null;let d=new Q(.006,0,.06),u=new Float32Array(32),h=new Q,i=0,m=0,p=0;for(let f=0;f<a.length;f++){let x=Math.max(0,(f-2)/29),v=4*x*(1-x);a[f].multiplyScalar(1/c[f]).addScaledVector(d,Yo.smoothstep(x,.9,1)),f&&(s.subVectors(a[f],a[f-1]),u[f]=u[f-1]+s.length(),s.normalize(),h.addScaledVector(s,x-m),i+=s.y*(v-p)),m=x,p=v}if(Math.abs(i)<.01)return null;for(let f=0;f<n.count;f++){let x=Math.round(31*n.getX(f));l.setXYZ(f,Math.max(0,(x-2)/29),u[x],n.getY(f))}return t.setAttribute("cord",l),{eye:a[2],sag:h.divideScalar(i),tie:d}}var Pm=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Wm=`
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
`;var{sin:La,cos:Xi,PI:ks,abs:Wo,min:$t,max:kt,hypot:Ts,floor:Xc,sign:C5}=Math,it=(e,t,o)=>new Q(e,t,o),Fm={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},B5=1,D5=2,Nm=3,P5=4,Om=5,W5=6,Im=7,qm=8,Gm=9,Vm=10,F5=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],N5={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ha=e=>e<=0?0:e>=12?13:e+.5,O5=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Um=(e,t,o,n,a)=>t+.5*a*(o-e+a*(2*e-5*t+4*o-n+a*(3*(t-o)+n-e))),Rs=(e,t)=>{if(e<0){let n=Rs(0,t),a=Rs(1,t);return n.map((c,s)=>2*c-a[s])}if(e>12){let n=Rs(12,t),a=Rs(11,t);return n.map((c,s)=>2*c-a[s])}if(e===0||e===12){let n=N5[e?1:-1][t];return[n[0],.0175,n[1]]}let o=F5[Wo(e-6)][t];return[O5[e],o[0],o[1]]},I5=Array.from({length:7},(e,t)=>Array.from({length:15},(o,n)=>Rs(n-1,t))),nn=(e,t)=>{let o=$t(12.99999,kt(0,t*13)),n=$t(11,kt(0,o<1.5?0:Xc(o-.5))),a=Ha(n),c=Ha(n+1),s=c-a,l=(o-a)/s,d=I5[e],u=(h,i)=>{let m=h?Ha(h)-Ha(h-1):1.5,p=h<12?Ha(h+1)-Ha(h):1.5,f=(d[h+1][i]-d[h][i])/m,x=(d[h+2][i]-d[h+1][i])/p;return(f*p+x*m)/(m+p)};return[0,1,2].map(h=>{let i=d[n+1][h],m=d[n+2][h],p=u(n,h)*s,f=u(n+1,h)*s,x=l*l,v=x*l;return(2*v-3*x+1)*i+(v-2*x+l)*p+(3*x-2*v)*m+(v-x)*f})},q5=(e,t)=>e<0?nn(0,t).map((o,n)=>2*o-nn(1,t)[n]):e>6?nn(6,t).map((o,n)=>2*o-nn(5,t)[n]):nn(e,t),Pn=(e,t)=>{let o=$t(5,Xc(t)),n=t-o,a=[-1,0,1,2].map(c=>q5(o+c,e));return[0,1,2].map(c=>Um(a[0][c],a[1][c],a[2][c],a[3][c],n))},As=(e,t)=>{let n=Pn(kt(0,e-.004),t),a=Pn($t(1,e+.004),t),c=Pn(e,kt(0,t-.05)),s=Pn(e,$t(6,t+.05)),l=it(a[0]-n[0],a[2]-n[2],a[1]-n[1]);return it(s[0]-c[0],s[2]-c[2],s[1]-c[1]).cross(l).normalize().multiplyScalar(-1)},Kc=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;nn(4,a)[0]<e?t=a:o=a}return(t+o)/2},Dr=.027,Yi=(e,t,o=Dr)=>{let n=Pn(e,t),a=As(e,t);return it(n[0]-a.x*o,n[2]-a.y*o,kt(.004,n[1]-a.z*o))},_s=e=>{let t=0,o=1;for(let n=0;n<24;n++){let a=(t+o)/2;nn(6,a)[0]<e?t=a:o=a}return nn(6,(t+o)/2)},bo={x:.48,w:.05,y:.058,t:.0175};function $m(e=!1){let{put:t,index:o,mesh:n}=ea(it(1,1,1),e,900),[a,c]=Fm.c,[s,l]=Fm.axis,d=(E,y)=>y?it(E.x*s-E.z*l,E.y,E.x*l+E.z*s):it(a+E.x*s-E.z*l,.02+E.y,c+E.x*l+E.z*s),u=(E,y,g,b,w)=>w?o.push(E,g,y,E,b,g):o.push(E,y,g,E,g,b),h=(E,y)=>E*20+y,i=(E,y,g=0)=>{let b=kt(0,$t(1,(_s(kt(-1.2,$t(1.2,E)))[2]-y)/.2)),w=y<bo.y-.01?.3*kt(0,1-kt(0,Wo(Wo(E)-bo.x)-bo.w)/.07):0,r=.26*kt(0,$t(1,(Wo(E)-.8)/.25));return kt(.25,1-.38*b-w-r*(.4+.6*b))},m=e?26:46,p=.0062;for(let E of[1,-1])for(let y=0;y<6;y++)for(let g of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],w=[],r=g?[...b.map(S=>[S,-Dr-p*.8*(1-S),0]),[1,-Dr-p*.8,1]]:[[0,-.001,1],[0,p-.0014,1],...b.map(S=>[S+(S?0:.02),p*(1-S),0])];for(let[S,z,M]of r){let T=[];for(let A=0;A<=m;A++){let C=A/m,B=C,L=$t(6,y+S),R=Pn(B,L),H=As(B,L),_=$t(1,$t(B,1-B)*14),D=g?z:z*_,F=it(R[0]+H.x*D,R[2]+H.y*D,kt(g?.003:0,R[1]+H.z*D)),$=it(0,1,0).addScaledVector(H,-H.y).normalize(),Z=g?M?$.clone():H.clone().multiplyScalar(-1):M?$.clone().multiplyScalar(-1).addScaledVector(H,.35):H.clone();Z.normalize(),F.z*=E,Z.z*=E;let K=R[0],ne=(S-.5)*2,te=Ts(...nn(y+1,B).map((q,re)=>q-nn(y,B)[re]))/2;T.push(t(d(F),d(Z,1),[K,ne*te,M?1:0,h(g?D5:B5,y+(E<0?6:0))],[te,1,1.2,g?i(K,R[2])*(M?.62:1):M?.5:1]))}w.push(T)}for(let S=0;S+1<w.length;S++){if(!g&&S===1)continue;let z=g&&S===w.length-2?E>0:E>0!=!!g;for(let M=0;M<m;M++)u(w[S][M],w[S+1][M],w[S+1][M+1],w[S][M+1],z)}}function f(E,y,g,b,w,{r=.004,caps:S=[1,1],shade:z=()=>1,h:M=null}={}){let T=e?1:2,A=4*(T+1),C=[],B=[];for(let F=0;F<=y;F++)B.push(g(F/y));let L=0,R=B.map(([F,$],Z)=>{let K=B[kt(0,Z-1)][0],ne=B[$t(y,Z+1)][0],te=ne.clone().sub(K).normalize(),q=$.clone().addScaledVector(te,-$.dot(te)).normalize();return[F,te,q,te.clone().cross(q)]}),H=B.reduce((F,$,Z)=>F+(Z?$[0].distanceTo(B[Z-1][0]):0),0),_=(F,$)=>{let[Z,K,ne,te]=R[F],[q,re]=M?M(F/y):[b,w],X=[],J=$t(r,q*.8,re*.8),I=$?J*.45:0;for(let Y=0;Y<4;Y++)for(let O=0;O<=T;O++){let j=(Y+O/T)*ks/2,N=[1,-1,-1,1][Y],P=[1,1,-1,-1][Y],W=Xi(j),G=La(j),ee=N*(q-J-I)+W*J,oe=P*(re-J-I)+G*J,ae=Z.clone().addScaledVector(ne,ee).addScaledVector(te,oe),ie=ne.clone().multiplyScalar(W).addScaledVector(te,G).addScaledVector(K,$*.8).normalize();X.push(t(d(ae),d(ie,1),[L-H/2,ee,oe,E],[q,re,H/2,z(ae,ie)]))}return X},D=$t(.0035,H/y*.3);for(let F=0;F<=y;F++)if(F&&(L+=B[F][0].distanceTo(B[F-1][0])),F===0&&S[0])C.push(_(0,-1)),R[0][0]=R[0][0].clone().addScaledVector(R[0][1],D),C.push(_(0,0));else if(F===y&&S[1]){let $=R[y][0].clone();R[y][0]=$.clone().addScaledVector(R[y][1],-D),C.push(_(y,0)),R[y][0]=$,C.push(_(y,1))}else C.push(_(F,0));for(let F=0;F+1<C.length;F++)for(let $=0;$<A;$++)u(C[F][$],C[F][($+1)%A],C[F+1][($+1)%A],C[F+1][$]);for(let F of[0,1])if(S[F]){let $=C[F?C.length-1:0],[Z,K]=R[F?y:0],ne=K.clone().multiplyScalar(F?1:-1),te=t(d(Z),d(ne,1),[(F?1:-1)*H/2,0,0,E],[b,w,H/2,z(Z,ne)]);for(let q=0;q<A;q++)F?o.push(te,$[q],$[(q+1)%A]):o.push(te,$[(q+1)%A],$[q])}}let x=it(0,0,1),v=it(0,1,0);{let E=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],y=E.length-1,g=r=>{let S=$t(y-1e-6,r*y),z=Xc(S),M=S-z,T=C=>E[kt(0,$t(y,C))];return[0,1].map(C=>Um(T(z-1)[C],T(z)[C],T(z+1)[C],T(z+2)[C],M))},b=r=>.026+.012*kt(0,$t(1,(Wo(r)-.8)/.3)),w=r=>{let S=g(kt(0,r-.01)),z=g($t(1,r+.01)),M=Ts(z[0]-S[0],z[1]-S[1]);return[-(z[1]-S[1])/M,(z[0]-S[0])/M]};f(h(Im,0),e?40:70,r=>{let S=g(r),z=w(r),M=b(S[0]);return[it(S[0]+z[0]*M,S[1]+z[1]*M,0),x]},.0175,.03,{r:.006,h:r=>[.0175+.002*kt(0,Wo(r-.5)*2-.93)/.07,b(g(r)[0])]});for(let r of[1,-1])f(h(Im,r>0?1:2),9,S=>{let z=r>0?1:0,M=S*5.9+.05,T=Pn(z,M);return[it(T[0]-r*(.04-.006*S),T[2]+.012*(1-S),0),x]},.023,.016,{r:.004,shade:S=>i(S.x,S.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((E,y)=>{let g=Kc(E);f(h(Nm,y),e?18:30,b=>{let w=b*2-1,r=Wo(w)*5.88,S=Yi(g,r,Dr+.0085);if(r<.9){let z=Yi(g,.9,Dr+.0085);S.y=kt(S.y,z.y)}return S.z*=C5(w)||1,Wo(w)<.02&&(S.z=0),[S,it(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>i(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([E,y],g)=>{let b=w=>-.0585+.078*w*w+.002*La(g*2.1);f(h(P5,g),e?6:12,w=>{let r=(w*2-1)*y;return[it(r+.008*La(g*3),b(r),E*(1-.1*(r/y)**2)),x]},.048,.0065,{r:.0035,shade:(w,r)=>i(w.x,w.y+.03)*(r.y<-.3?.5:1)*(1-.22*kt(0,(Wo(w.z)-.2)/.06))})});for(let E of[1,-1])f(h(Nm,E>0?10:11),e?10:18,y=>{let g=(y*2-1)*.74,b=Kc(g),w=3,r=6;for(let z=0;z<18;z++){let M=(w+r)/2;Pn(b,M)[2]<.029?w=M:r=M}let S=Yi(b,w,Dr+.021);return S.y=.029,S.z*=E,[S,v]},.0125,.0065,{r:.003,shade:y=>i(y.x,y.y)});for(let E of[1,-1]){let y=Kc(E*bo.x),g=4,b=6;for(let r=0;r<18;r++){let S=(g+b)/2;Pn(y,S)[2]<bo.y?g=S:b=S}let w=Yi(y,g,Dr+.004).z;f(h(qm,E>0?1:0),12,r=>[it(E*bo.x,bo.y+.003*Xi((r-.5)*ks),(r*2-1)*w),it(1,0,0)],bo.w,bo.t,{r:.006,shade:(r,S)=>(S.y<-.3?.42:1)*(1-.34*kt(0,(Wo(r.z)-.28)/.13))});for(let r of[1,-1]){let S=_s(E*bo.x);f(h(qm,2+(E>0?2:0)+(r>0?1:0)),6,z=>{let M=z*ks/2,T=S[2]-bo.y-.012;return[it(E*bo.x,bo.y+bo.t+.004+T*(1-Xi(M))*.92,r*(w-.004-.07*(1-La(M))+.01*z)),it(1,0,0)]},.0095,.009,{r:.003,h:z=>[.0095,.007+.009*La(z*ks)],shade:()=>.86})}}for(let E of[1,-1]){let y=(g,b,w)=>{let r=g,S=nn(6,r),z=As(r,5.9),M=Ts(z.x,z.z)||1,T=it(z.x/M,0,z.z/M);return it(S[0]+T.x*b,S[2]+w,kt(.012,S[1]+T.z*b)*E)};f(h(Om,E>0?0:1),e?30:54,g=>{let b=As(g,5.9),w=Ts(b.x,b.z)||1;return[y(g,-.0145,.0275),it(b.x/w,.12,E*b.z/w)]},.0295,.0265,{r:.007,shade:(g,b)=>{let w=b.z*E<-.3;return b.y<-.4?.5:w?.74:1}}),f(h(W5,E>0?0:1),e?30:54,g=>{let b=As(g,5.8),w=Ts(b.x,b.z)||1;return[y(g,.0065,-.0165),it(0,1,0).addScaledVector(it(b.x/w,0,E*b.z/w),-.12)]},.0125,.0085,{r:.006,shade:(g,b)=>b.y<-.4?.72:1})}for(let[E,y,g]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,w=e?4:8,r=M=>kt(.003,_s(E*M)[1]-.03),S=(M,T)=>_s(E*M)[2]+.03+.008*(1-T*T),z=[];for(let M=0;M<=b;M++){let T=y+(g-y)*M/b,A=[];for(let C=0;C<=w;C++){let B=C/w*2-1,L=M===0?.035*(1-B*B):.035*(1-B*B)*(1-M/b)**2;A.push(t(d(it(E*(T+L),S(T,B),B*r(T))),d(it(0,1,.06*B).normalize(),1),[E*(T+L),B*r(T),0,h(Gm,E>0?0:1)],[r(T),1,1.3,1-.3*kt(0,Wo(B)-.72)/.28]))}z.push(A)}for(let M=0;M<b;M++)for(let T=0;T<w;T++)u(z[M][T],z[M][T+1],z[M+1][T+1],z[M+1][T],E<0);f(h(Gm,E>0?2:3),e?6:12,M=>{let T=M*2-1;return[it(E*(y+.035*(1-T*T)),S(y,T)-.01,T*(r(y)+.006)),v]},.0125,.007,{r:.004,shade:(M,T)=>T.y<-.3?.5:.95})}for(let E of[1,-1]){let g=_s(.15),b=g[2]+.054,w=E*(g[1]-.016);f(h(Om,E>0?2:3),4,S=>[it(.15+(S-.5)*.17,b+.0045,w),x],.023,.0085,{r:.005});let r=S=>{let z=(S-.5)*1.36*ks;return it(.15+.024*La(z)*(1+.1*Wo(S-.5)*2),b+.052-.03*Xi(z),w)};f(h(Vm,0),e?9:16,S=>[r(S),x],.0052,.0046,{r:.0044}),f(h(Vm,1),2,S=>[it(.15,b+.008+.016*S,w),x],.0064,.0064,{r:.006})}return n()}var jm=`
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
`;var ct={c:{value:new Q(0,.02,0)},axis:{value:new Ae(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function Km(e,t={value:.02}){ct.level=t,e.then(o=>{ct.c.value.set(o.center[0],.02,o.center[1]);let n=0,a=[1,0];for(let c of o.polygon)for(let s of o.polygon){let l=s[0]-c[0],d=s[1]-c[1],u=l*l+d*d;u>n&&(n=u,a=[l,d])}ct.axis.value.set(a[0],a[1]).normalize(),ct.ready=!0}).catch(()=>{})}var Ca=e=>2*Math.PI/e;function Xm(e,t=ct.level.value){ct.heave.value=t-.02+.02*Math.sin(e*Ca(4.3))+.008*Math.sin(e*Ca(3.1)+1.3),ct.roll.value=.021*Math.sin(e*Ca(4.7)+.7)+.009*Math.sin(e*Ca(3.3)),ct.pitch.value=.012*Math.sin(e*Ca(3.9)+2)+.005*Math.sin(e*Ca(5)+.4)}function Ym(e,t,o){t.updateWorldMatrix(!0,!1);let n=o&&Dm(t),a={value:t.matrixWorld.clone().invert()},c=e.onBeforeCompile;e.onBeforeCompile=s=>{c&&c.call(e,s),Object.assign(s.uniforms,{uBoatC:ct.c,uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch,uBoatInv:a}),n&&Object.assign(s.uniforms,{uEye:{value:n.eye},uSag:{value:n.sag},uTie:{value:n.tie}}),o||(s.uniforms.uBoatSea=ct.level);let l=n?"varying vec3 vLay;":o?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=l+(n?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":o?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${n?Pm:o?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=l+(o?"":ta+jm)+s.fragmentShader.replace("#include <opaque_fragment>",(n?Wm:o?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-worn-"+(n?"mooring":o?"rope":"hull-v482")}var{sin:Wn,cos:Zi,PI:G5,abs:Ls,min:Zm,max:Qm}=Math,gn=(e,t,o)=>new Q(e,t,o),Yc=G5*2,Nn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},yn={t:.335,w:.083,y:[.118,.283]},Fn={t:.372,w:.078,y:[.34,.418]},mr={r:.086,top:.876,foot:-1.25},Pr={r:.097,top:.868,tie:.735},Zc={s:.092,t:.052,foot:-1.15},_o={s:.128,w:.04,y:[.04,.116],t:.7},Jm=200,Qc=150,Jc=100,V5=()=>{let e=[],[t,o]=Nn.s,n=29,a=t,c=Array.from({length:n},(d,u)=>.15+.062*er(u+3)),s=Array.from({length:n-1},(d,u)=>.007+.01*er(u+71)),l=(o-t-s.reduce((d,u)=>d+u,0))/c.reduce((d,u)=>d+u,0);return c.forEach((d,u)=>{e.push({s:a+d*l/2,w:d*l/2,k:u}),a+=d*l+(s[u]||0)}),e};function e2(e=!1){let{piece:t,bolt:o,put:n,index:a,mesh:c}=ea(gn(1,1,1),e,Jm),[s,l]=xt.centre,[d,u]=xt.axis,h=gn(d,0,u),i=gn(-u,0,d),m=gn(0,1,0),p=(y,g,b)=>gn(s+d*y-u*g,b,l+u*y+d*g),f=1;for(let y of[-1,1])t(f++,p(Nn.s[0]+.035,y*yn.t,(yn.y[0]+yn.y[1])/2),p(Nn.s[1]-.04,y*yn.t,(yn.y[0]+yn.y[1])/2),m,(yn.y[1]-yn.y[0])/2,yn.w,{rows:14,r:.012,dark:(g,b)=>g>.02?.62:b*y>0?.8:.92});f=10;for(let{s:y,w:g,k:b}of V5()){let w=z=>er(b*7+z)-.5,r=Nn.top-Nn.thick/2+.004*w(1),S=Nn.t;t(f++,p(y+.006*w(2),-S+.02*w(3),r+.003*w(4)),p(y-.006*w(2),S+.02*w(5),r-.003*w(4)),h,g,Nn.thick/2,{rows:9,r:.009,dark:(z,M,T,A)=>Ls(T)>S-.014?.5:(Ls(A)>.5?.5:1)*(M>0?.55:1)*(1-.3*Qm(0,Zm(1,(Ls(T)-.25)/.05)))})}f=50;for(let y of[-1,1]){let g=y<0?.42:-.36,b=(Fn.y[0]+Fn.y[1])/2;for(let[w,r]of[[Nn.s[0]-.012,g-.004],[g+.004,Nn.s[1]+.012]]){let S=er(f*3)-.5;t(f++,p(w,y*Fn.t+.006*S,b),p(r,y*Fn.t-.006*S,b+.003*S),i,Fn.w,(Fn.y[1]-Fn.y[0])/2,{rows:16,r:.013,dark:(M,T)=>T>.01?.66:1});let z=Math.round((r-w)/.85);for(let M=0;M<z;M++)o(p(w+(r-w)*(M+.5)/z+.05*(er(f*5+M)-.5),y*Fn.t,Fn.y[1]-6e-4),m,f*9+M-450)}}f=60;for(let y of[-1,1])for(let g of[-1,1])t(f++,p(y*xt.end[0],g*xt.end[1],Zc.foot),p(y*xt.end[0],g*xt.end[1],yn.y[0]+.004),h,Zc.s,Zc.t,{rows:6,r:.012,dark:(b,w,r)=>r>.52?.62:1});for(let y of[-1,1])t(f++,p(y*_o.s,-_o.t-.012*y,(_o.y[0]+_o.y[1])/2),p(y*_o.s,_o.t-.01*y,(_o.y[0]+_o.y[1])/2),h,_o.w,(_o.y[1]-_o.y[0])/2,{rows:9,r:.01,dark:(g,b,w)=>Ls(w)<.44?.52:1});let x=60;for(let y of[-1,1])for(let g of[-1,1])o(p(y*(_o.s+_o.w-4e-4),g*xt.middle,.078),h.clone().multiplyScalar(y),x++);f=Jc;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((y,g)=>t(f++,p(0,y*xt.middle,mr.foot),p(v[g][0],y*xt.middle+v[g][1],mr.top-.02*g),h,mr.r,mr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,w,r)=>{let S=(mr.foot+mr.top)/2+r;return S<.42&&S>.1&&w*y<0?.74:1}}));let[k,E]=xt.mooring;t(f++,p(k,E,mr.foot),p(k-.004,E+.006,Pr.top),h,Pr.r,Pr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(y,g,b)=>{let w=(mr.foot+Pr.top)/2+b;return Ls(w-Pr.tie+.03)<.075?.66:1}});{let g=e?40:76,b=e?5:8,w=Pr.r*.985+.0135*.82,r=2.62,S=Math.atan2(.48-E,2.645-k),z=[],M=0,T=null,A=null;for(let L=0;L<=g;L++){let R=L/g,H=S-R*r*Yc,_=gn(k+Zi(H)*(w+.004*Wn(R*40)),E+Wn(H)*(w+.004*Wn(R*40)),Pr.tie-.003-R*r*.0135*1.92+.004*Wn(H*2+1));z.push(_)}{let L=z[g],R=S-r*Yc,H=gn(Zi(R),Wn(R),0),_=gn(Wn(R),-Zi(R),0);for(let D=1;D<=10;D++){let F=D/10;z.push(L.clone().addScaledVector(H,.016*Wn(F*2.4)).addScaledVector(_,.04*Wn(F*1.6)).add(gn(0,0,-.19*F*(.45+.55*F))))}}let C=[];z.forEach((L,R)=>{let H=p(L.x,L.y,L.z),_=z[Zm(R+1,z.length-1)],D=z[Qm(R-1,0)],F=p(_.x,_.y,_.z).sub(p(D.x,D.y,D.z)).normalize(),$=gn(0,0,0);A=(A||m.clone()).addScaledVector(F,-(A||m).dot(F)).normalize(),$.crossVectors(F,A),T&&(M+=H.distanceTo(T)),T=H;let Z=R===z.length-1,K=R>z.length-3?1.22:1;for(let ne=0;ne<b;ne++){let te=ne/b*Yc,q=A.clone().multiplyScalar(Zi(te)).addScaledVector($,Wn(te));C.push(n(H.clone().addScaledVector(q,.0135*(Z?.55:K)),q,[M,te,0,Qc],[.0135,.0135,1,R<g?.86:1]))}});for(let L=0;L+1<z.length;L++)for(let R=0;R<b;R++){let H=C[L*b+R],_=C[L*b+(R+1)%b],D=C[(L+1)*b+R],F=C[(L+1)*b+(R+1)%b];a.push(H,_,D,_,F,D)}let B=(z.length-1)*b;for(let L=1;L+1<b;L++)a.push(C[B],C[B+L+1],C[B+L])}return c()}var U5=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${Jm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Qc-.5}&&id<${Qc+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Jc-.5}&&id<${Jc+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function t2(e,t){let o=e.onBeforeCompile;e.onBeforeCompile=n=>{o.call(e,n),n.uniforms.uPierSea=t,n.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),n.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+Z1+ta+U5+n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-round"}function o2(e,t){let{geometry:o}=e,{position:n,normal:a}=o.attributes;e.updateWorldMatrix(!0,!1);let c=e.matrixWorld.elements;if(Math.abs(c[1])+Math.abs(c[9])+Math.abs(c[4])+Math.abs(c[6])>.001||c[5]<=0)return;let s=1.538,l=.31,d=s+l,u=0;for(let h=0;h<n.count;h++){let i=n.getY(h)*c[5]+c[13];if(i>d||i<s-.002)continue;let m=n.getX(h)*c[0]+n.getZ(h)*c[8]+c[12],p=n.getX(h)*c[2]+n.getZ(h)*c[10]+c[14],f=s-t(m,p)+.045;if(!(f<=0||f>.61)){if(n.setY(h,n.getY(h)-f*(d-i)/(l*c[5])),a){let x=a.getX(h),v=a.getY(h)/(1+f/l),k=a.getZ(h),E=1/Math.max(1e-4,Math.sqrt(x*x+v*v+k*k));a.setXYZ(h,x*E,v*E,k*E)}u++}}return u&&(n.needsUpdate=!0,a&&(a.needsUpdate=!0),o.boundingBox=null,o.computeBoundingSphere()),u}function n2(e,t,o,n,a,c){let s=e.position,l=e._root3q,d=n.elements,u=s.array,h=l.array;if(!(u instanceof Int16Array&&s.normalized&&h instanceof Int16Array))return()=>null;let i=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,m=s.offset||0,p=o.x/32767,f=o.y/32767,x=o.z/32767,v=d[0]/32767,k=d[5]/32767,E=d[10]/32767,y=a<=2.04?[2.04]:[1,4,8];function g(b,w,r,S,z,M,T){for(let A=b;A<w;A++){let C=t[A],B=t[A+1];if(C===B)continue;let L=h[C*4+3]*(8/32767);if(!L)continue;let R=d[12]+h[C*4]*v,H=d[13]+h[C*4+1]*k,_=d[14]+h[C*4+2]*E,D=(h[4*C]+32768>>11)*32+(h[4*C+2]+32768>>11),F=r[D];if(!F){F=new Float64Array(2+y.length*4);for(let X=0;X<F.length;X+=2)F[X]=1/0,F[X+1]=-1/0;r[D]=F,F.number=S.push(F)-1}T[A-b]=F.number,z[0]=Math.min(z[0],R),z[2]=Math.min(z[2],_),M[0]=Math.max(M[0],R),M[2]=Math.max(M[2],_);let $=0,Z=0,K=0,ne=0,te=0,q=0;for(let X=C*i+m,J=B*i+m;X<J;X+=i){let I=u[X],Y=u[X+2];$=Math.min($,I),Z=Math.max(Z,I),K=Math.min(K,Y),ne=Math.max(ne,Y);let O=u[X+1];te=Math.min(te,O),q=Math.max(q,O)}let re=f*Math.min(1,L);F[0]=Math.min(F[0],H+te*re),F[1]=Math.max(F[1],H+q*re);for(let X=0;X<y.length;X++){let J=Math.min(L,y[X]),I=2+X*4;F[I]=Math.min(F[I],R+$*p*J),F[I+1]=Math.max(F[I+1],R+Z*p*J),F[I+2]=Math.min(F[I+2],_+K*x*J),F[I+3]=Math.max(F[I+3],_+ne*x*J)}}}return(b,w)=>{let r=[],S=y.map(()=>[]),z=[1/0,0,1/0],M=[-1/0,0,-1/0],T=new Uint16Array(w-b);g(b,w,[],r,z,M,T);for(let A of r)for(let C=0;C<y.length;C++){let B=new lt,L=2+C*4;B.min.set(A[L]-.39,A[0]-.19,A[L+2]-.39),B.max.set(A[L+1]+.39,A[1]+.02,A[L+3]+.39),S[C].push(B)}return{min:z,max:M,groups:S,knobs:c,tileOf:T}}}var r2={path_shale:.08,path_grass:.07,rod_fittings:.08},Hs=[],el=new Mo;function a2(e){return Hs.length=0,e.traverse(t=>{t.isMesh&&r2[t.name]&&Hs.push(t)}),Hs}function $5(e,t,o){let n=e.geometry;return n.boundingSphere||n.computeBoundingSphere(),el.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),el.center.distanceTo(t)-el.radius>r2[e.name]*o}function s2(e,t,o,n=()=>null,a=()=>[],c=null,s=()=>null,l=()=>null){let d=new Pe,u=new so,h=[],i=new Pe,m=new so,p=new Q,f=new Ae,x=0,v=[];function k(S,z,M,T){let A=v[x-1]||={at:new Pe().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return z&&A.look&&A.at.equals(S)&&A.block===M&&A.bank===T&&(!M||M.solid)||(A.n++,A.at.copy(S),A.look=z,A.block=M,A.bank=T),A.n}let E=mi(new Pe);function y(){for(;h.length;)h.pop().isolaOccluded=!1}function g(S,z=!1){if(c)for(let M of c.bodies)M.mesh.isolaRanges=!z&&S>0&&M.shown?.[S-1]||null;for(let M of t)M.mesh.isolaRanges=S>0&&M.runs?.[S-1]?.live?M.runs[S-1]:null}let b=e.onBeforeRender,w=e.onAfterShadows,r=e.onAfterRender;return e.onBeforeRender=function(S,z,M){b.apply(this,arguments),x++;let T=o.bladeView!==!1&&!o.lodRangeOff&&M.isPerspectiveCamera&&!M.isArrayCamera;T&&u.setFromProjectionMatrix(d.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse));let A=T&&o.houseHides!==!1?n(M):null,C=T&&o.bankHides!==!1?l(M):null,B=C?A?{hides:_=>C.hides(_)||A.hides(_)}:C:A,L=T&&c?s(M):null,R=k(d,T,A,C);for(let _ of t){let{mesh:D,c:F,width:$}=_;if(!F.cells)continue;let Z=(_.runs||=[])[x-1]||={starts:new Int32Array(F.cells.first.length),counts:new Int32Array(F.cells.first.length),count:0,live:!1};if(Z.live=!o.lodRangeOff,!Z.live||!D.visible||D.isolaOccluded)continue;let K=F.cells.groups[$];(Z.sight!==R||Z.boxes!==K||Z.culled!==D.frustumCulled||!Cf(Z.pass,_.pass))&&(Bf(_,K,T&&D.frustumCulled?u:null,D.frustumCulled?B:null,Z),Z.sight=R,Z.boxes=K,Z.culled=D.frustumCulled,Z.pass=_.pass),!Z.count&&T&&D.frustumCulled&&(D.isolaOccluded=!0,h.push(D))}let H=null;if(c)for(let _ of c.bodies){let{mesh:D}=_,F=_.shown||=[];T&&_.frame&&_.frame!==H&&(H=_.frame,m.setFromProjectionMatrix(i.copy(_.frame).invert().premultiply(d)),S?.getDrawingBufferSize&&o.roomLevels!==!1?(p.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_.frame),p.grain=Pf.px/(.5*M.projectionMatrix.elements[5]*S.getDrawingBufferSize(f).y)):p.grain=0),T&&D.userData.early&&D.visible&&D.onBeforeRender(S,z,M);let $=T&&o.bodyRuns!==!1&&D.visible&&!D.isolaOccluded?c.pass(_,x-1,_.frame?m:u,_.indoors?L:_.house&&A?.solid?o.houseSelf===!1?null:A.self||null:A,_.frame?p:null,L||A&&!A.solid?0:R):null;F[x-1]=$,$&&!$.count&&(D.isolaOccluded=!0,h.push(D))}if(T&&Hs.length&&S?.getDrawingBufferSize&&o.faint!==!1){p.setFromMatrixPosition(M.matrixWorld);let _=.5*Math.abs(M.projectionMatrix.elements[5])*(S.getRenderTarget()?.height||S.getDrawingBufferSize(f).y);for(let D of Hs)D.visible&&!D.isolaOccluded&&$5(D,p,_)&&(D.isolaOccluded=!0,h.push(D))}if(A?.solid)for(let{mesh:_,drift:D}of a())_.visible&&!_.isolaOccluded&&_.geometry.boundingBox&&A.hides(E.local(_,D))&&(_.isolaOccluded=!0,h.push(_));g(x,!0)},e.onAfterShadows=function(){y(),g(x),w&&w.apply(this,arguments)},e.onAfterRender=function(){r&&r.apply(this,arguments),x=Math.max(0,x-1),g(x)},()=>{y(),x=0,g(0)}}function Qi(e){let t=Object.entries(e.attributes),o=e.attributes.position?.count||0;if(e.index||o<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==o))return e;let n=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),a=new Int32Array(2**Math.ceil(Math.log2(o*2))).fill(-1),c=a.length-1,s=new(o>65535?Uint32Array:Uint16Array)(o),l=[],d=(u,h)=>{for(let{bytes:i,size:m}of n)for(let p=0,f=u*m,x=h*m;p<m;p++)if(i[f+p]!==i[x+p])return!1;return!0};for(let u=0;u<o;u++){let h=2166136261;for(let{bytes:m,size:p}of n)for(let f=u*p,x=f+p;f<x;f++)h=Math.imul(h^m[f],16777619);let i=(h^h>>>15)&c;for(;a[i]>=0&&!d(u,l[a[i]]);)i=i+1&c;a[i]<0&&(a[i]=l.length,l.push(u)),s[u]=a[i]}if(l.length>o*.9)return e;for(let[u,h]of t){let i=new h.array.constructor(l.length*h.itemSize);l.forEach((m,p)=>i.set(h.array.subarray(m*h.itemSize,(m+1)*h.itemSize),p*h.itemSize)),e.setAttribute(u,new Se(i,h.itemSize,h.normalized))}return e.setIndex(new Se(s,1)),e}var Cs=-3.52,i2=.812,Ji=.28,j5=.015,{abs:K5,floor:c2,max:X5,min:l2,round:f2}=Math;function Y5(e){let t=mt.x[0]+.12,o=mt.x[1]-.12,n=l2(Cs-mt.z[0],mt.z[1]-Cs)-.12,a=f2((o-t)/Ji),c=f2((n-.06)/Ji),s=new Q,l=[],d=[],u=[0,1].map(()=>new Float32Array((a+1)*(c+1)).fill(1/0));for(let[h,i]of e)for(let m=0;m<h.count;m++){s.fromBufferAttribute(h,m).applyMatrix4(i);let p=K5(s.z-Cs),f=c2((s.x-t)/Ji),x=c2((p-.06)/Ji),v=s.y+i2*p,k=u[s.z>Cs?1:0];for(let E of[f,f+1])for(let y of[x,x+1])E>=0&&E<=a&&y>=0&&y<=c&&(k[y*(a+1)+E]=l2(k[y*(a+1)+E],v))}return u.forEach((h,i)=>{let m=l.length/3,p=0;for(let f of h)f<1/0&&(p=X5(p,f));if(p)for(let f=0;f<=c;f++)for(let x=0;x<=a;x++){let v=h[f*(a+1)+x],k=.06+(n-.06)*f/c;if(l.push(t+(o-t)*x/a,(v<1/0?v:p-.25)-i2*k-j5,Cs+(i?k:-k)),x&&f){let E=m+f*(a+1)+x;d.push(E,E-1,E-a-1,E-1,E-a-2,E-a-1)}}}),{pos:l,index:d}}function u2(e,t,o){let n=new Pe().copy(o.matrixWorld).invert(),a=[];e.traverse(u=>{let h=u.material?.name,i=u.isMesh&&u.geometry.attributes.position;i&&(h===t.materials.roofPaint1||h===t.materials.roofPaint2)&&(i.array||i.data?.array)&&(u.updateWorldMatrix(!0,!1),a.push([i,n.clone().multiply(u.matrixWorld)]))});let{pos:c,index:s}=Y5(a);if(!s.length)return null;let l=new Qe;l.setAttribute("position",new $e(c,3)),l.setAttribute("normal",new $e(c.map((u,h)=>h%3===1?1:0),3)),l.setIndex(s);let d=new Le(l,new Et({color:3809557,side:Ye}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,o.add(d),d}var Z5=({planes:e},{min:t,max:o})=>!!e&&e.every(({normal:{x:n,y:a,z:c},constant:s})=>n*(n>0?t.x:o.x)+a*(a>0?t.y:o.y)+c*(c>0?t.z:o.z)+s>=1e-6),tl=128,h2=2400,d2=2;function Q5(e,t=h2){let o=e.geometry,n=o?.attributes.position,a=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!o.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(a)&&!o.groups.length&&!o.morphAttributes.position&&!o.userData.dynamic&&!e.userData.dynamic&&n&&!n.isGLBufferAttribute&&(n.isInterleavedBufferAttribute?n.data.array:n.array)&&(!o.index||o.index.array)&&(o.index?o.index.count:n.count)>=t*3)}var J5=new Pe;function m2(e,t,o,n=e.geometry.attributes.position,a=null){let c=(a?J5.multiplyMatrices(a,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:n.count,l=n.isInterleavedBufferAttribute?n.data.array:n.array,d=n.isInterleavedBufferAttribute?n.data.stride:n.itemSize,u=n.offset||0,h=n.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,i=[];for(let m=0;m<s;m+=tl*3){let p=new lt,{min:f,max:x}=p;for(let v=m,k=Math.min(s,m+tl*3);v<k;v++){let E=(t?t[v]:v)*d+u,y=l[E]*h,g=l[E+1]*h,b=l[E+2]*h,w=c[0]*y+c[4]*g+c[8]*b+c[12],r=c[1]*y+c[5]*g+c[9]*b+c[13],S=c[2]*y+c[6]*g+c[10]*b+c[14];w<f.x&&(f.x=w),w>x.x&&(x.x=w),r<f.y&&(f.y=r),r>x.y&&(x.y=r),S<f.z&&(f.z=S),S>x.z&&(x.z=S)}i.push(p.expandByScalar(o))}return i}function v2(){let e=[],t=new WeakSet,o=[],n={};function a(i,m=.02,p=!1){if(t.has(i)||!Q5(i,p||i.userData.houseWarp?1:h2))return null;t.add(i),i.updateWorldMatrix(!0,!1);let f=i.geometry,x=new Map,v=i.matrixWorld.clone(),k=p?.isMatrix4?o.find(y=>y.equals(p))||o[o.push(p.clone())-1]:null;for(let y of new Set([f.index,i.userData.lod?.near,i.userData.lod?.far,...(i.userData.lod?.fine||[]).map(g=>g.index)])){if(y===void 0||y&&!y.array)continue;let g=m2(i,y?y.array:null,m,void 0,k),b=new lt;for(let w of g)b.union(w),k&&(w.room=!0,w.slack=Math.max(0,m-.02));x.set(y||n,{boxes:g,all:b,bytes:y?y.array.BYTES_PER_ELEMENT:1,count:y?y.count:f.attributes.position.count})}let E={mesh:i,g:f,at:v,levels:x,runs:[],stray:m,indoors:!!p,frame:k,house:!!i.userData.houseWarp,own:i.onBeforeRender!==Xr.prototype.onBeforeRender&&!i.userData.early,most:Math.max(...[...x.values()].map(y=>y.boxes.length))};return e.push(E),E}function c(i,m=null){let p=e.find(k=>k.mesh===i),f=i.userData.lod,x=i.geometry.attributes.position;if(!p||!f||!p.at.equals(i.matrixWorld))return;let v=m?{array:m,itemSize:3,count:m.length/3}:x;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let k of[f.near,f.far,...(f.fine||[]).map(E=>E.index)])if(k?.array&&!p.levels.has(k)){let E=m2(i,k.array,p.stray,v,p.frame),y=new lt;for(let g of E)y.union(g),p.frame&&(g.room=!0,g.slack=Math.max(0,p.stray-.02));p.levels.set(k,{boxes:E,all:y,bytes:k.array.BYTES_PER_ELEMENT,count:k.count}),E.length>p.most&&(p.most=E.length,p.runs.length=0)}}}function s(i,m,{whole:p,ranges:f,boxes:x,levels:v},k){let E=e.find(b=>b.mesh===i);if(!E||!E.frame||E.own||!E.levels.has(i.geometry.index))return!1;let y=[],g=new lt;for(let b=0;b<x.length;b+=6){let w=new lt;w.min.fromArray(x,b),w.max.fromArray(x,b+3),w.expandByScalar(E.stray),w.room=!0,w.slack=Math.max(0,E.stray-.02),y.push(w),g.union(w)}return E.levels.set(m,{boxes:y,all:g,bytes:m.array.BYTES_PER_ELEMENT,count:p,ranges:f,levels:v,errors:k}),y.length>E.most&&(E.most=y.length,E.runs.length=0),i.geometry.setIndex(m),i.geometry.setDrawRange(0,p),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(i,m,p,f,x=null,v=0){let{mesh:k,g:E,at:y}=i,g=k.geometry===E?i.levels.get(E.index||n):null;if(!g||!k.frustumCulled||!y.equals(k.matrixWorld))return null;let{count:b}=g,w=i.runs[m]||={starts:new Int32Array(i.most),counts:new Int32Array(i.most),count:0,drawn:0},r=Math.max(0,E.drawRange.start),S=Math.min(b,r+E.drawRange.count),z=x?x.grain:0;return v&&w.sight===v&&w.level===g&&w.block===f&&w.grain===z&&w.from===r&&w.upto===S?w.said:(w.sight=v,w.level=g,w.block=f,w.grain=z,w.from=r,w.upto=S,w.said=u(i,g,w,p,f,x,r,S))}function u(i,m,p,f,x,v,k,E){let{boxes:y,bytes:g}=m;if(p.count=p.drawn=0,!f.intersectsBox(m.all))return p;let b=Z5(f,m.all);if(x?.apart?.(m.all)&&(x=null),i.own)return y.some(M=>(b||f.intersectsBox(M))&&!(x&&x.hides(M)))?null:l;if(m.ranges){let{ranges:M,levels:T,errors:A}=m,C=0,B=-1;for(let L=0;L<y.length;L++){let R=y[L];if(!(b||f.intersectsBox(R))||x&&x.hides(R))continue;let H=0;if(v){let F=Math.max(R.min.x-v.x,0,v.x-R.max.x),$=Math.max(R.min.y-v.y,0,v.y-R.max.y),Z=Math.max(R.min.z-v.z,0,v.z-R.max.z),K=Math.sqrt(F*F+$*$+Z*Z)*v.grain;for(;H<A.length&&A[H]<=K;)H++}let _=M[(L*T+H)*2],D=M[(L*T+H)*2+1];D&&(_===B?p.counts[C-1]+=D:(p.starts[C]=_*g,p.counts[C++]=D),B=_+D,p.drawn+=D)}return p.count=C,p}let w=tl*3,r=0,S=-d2-2,z=0;for(let M=Math.floor(k/w),T=Math.min(y.length,Math.ceil(E/w));M<T;M++){if(!(b||f.intersectsBox(y[M]))||x&&x.hides(y[M]))continue;let A=Math.max(k,M*w),C=Math.min(E,(M+1)*w);r&&M-S<=d2+1?p.counts[r-1]+=C-z:(p.starts[r]=A*g,p.counts[r++]=C-A),S=M,z=C}p.count=r;for(let M=0;M<r;M++)p.drawn+=p.counts[M];return p}return{add:a,boxesNow:i=>e.find(p=>p.mesh===i&&!p.frame)?.levels.get(i.geometry.index||n)?.boxes||null,has:i=>e.some(m=>m.mesh===i),levelsOf:c,graded:s,pass:d,bodies:e}}var p2={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Bs(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(p2[e.name])return p2[e.name];let o=e.material?.name||"";return e.userData.houseWarp?.22:o===t.materials.pier||o==="WEB_island_mat"?.15:0}var{abs:e0,atan2:t0,ceil:x2,cos:ol,floor:Ds,max:Ps,min:ex,PI:nl,sin:rl,sqrt:g2}=Math,o0=(e,t)=>g2(e*e+t*t),Ro=300,Ba=.5,tx=84,pr=x2(tx/Ba),ox=.06,nx=.1,al=.06,rx=0;function y2(e,t=.02){let{N:o,x0:n,z0:a,cw:c,ch:s,h:l}=e,d=new Float32Array(Ro*pr),u=new Float32Array(Ro),h=NaN,i=0,m=0,p=0,f=2*nl/Ro,x=0,v=!0,k=0,E=new Float64Array(o*o).fill(-9);for(let M=0;M<o-1;M++)for(let T=0;T<o-1;T++){let A=M*o+T;E[A]=ex(l[A],l[A+1],l[A+o],l[A+o+1])}let y=new Float64Array(pr),g=new Float64Array(pr),b=new Int32Array(Ro);function w(M){b[M]=k;let T=o-1,A=t+ox,C=ol(p+M*f),B=rl(p+M*f),L=-1/0,R=v,H=0;for(let _=0,D=M*pr;_<pr;_++,D++){let F=y[_],$=Ds((h+C*F-n)/c-.5),Z=Ds((m+B*F-a)/s-.5),K=$<0||Z<0||$>=T||Z>=T?-9:E[Z*o+$];if(K<A)L=-1/0,R=!1;else{let ne=(K-nx-i)/g[_];ne>L&&(L=ne),R&&(H=g[_])}d[D]=L}u[M]=H}function r(M){if(!(M.y<t-.2))return!1;if(e0(M.x-h)+e0(M.y-i)+e0(M.z-m)<al)return!0;h=M.x,i=M.y,m=M.z,k=++rx;let T=n+o*c,A=a+o*s;if(x=Ds(o0(Ps(n-h,0,h-T),Ps(a-m,0,m-A))/Ba)*Ba,v=x<4,p=-nl,f=2*nl/Ro,!v){let C=t0((a+A)/2-m,(n+T)/2-h),B=ol(C),L=rl(C),R=0;for(let H of[n-h,T-h])for(let _ of[a-m,A-m])R=Ps(R,e0(t0(B*_-L*H,B*H+L*_)));p=C-R,f=2*R/(Ro-1)}for(let C=0;C<pr;C++)y[C]=x+(C+.5)*Ba,g[C]=x+(C+1)*Ba;return!0}function S(M){return M.bank>>1!==k&&(M.bank=k*2+(z(M)?1:0)),(M.bank&1)===1}function z({min:M,max:T}){let A=Ps(M.x-h,0,h-T.x),C=Ps(M.z-m,0,m-T.z),B=o0(A,C)-al,L=Ds((B-x)/Ba)-2;if(L<0||L>=pr)return!1;let R=(M.x+T.x)/2-h,H=(M.z+T.z)/2-m,_=t0(H,R),D=o0(T.x-M.x,T.z-M.z)/2,F=o0(R,H);if(F<2*D)return!1;let $=D/g2(F*F-D*D),Z=F+D,K=(T.y-i+al)/B,ne=v?_-p:t0(rl(_-p-f*Ro/2),ol(_-p-f*Ro/2))+f*Ro/2,te=Ds((ne-$)/f)-1,q=x2((ne+$)/f)+1;if(!v&&(te<0||q>=Ro))return!1;for(let re=te;re<=q;re++){let X=(re%Ro+Ro)%Ro;if(b[X]!==k&&w(X),!(d[X*pr+L]>K)||u[X]&&Z>u[X]-1)return!1}return!0}return{from:r,hides:S}}var w2=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],ax=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],sx=[7,4,9,9,4,11,4,0,11,11,0,13],n0=[w2,ax,sx];function b2(e,t){let o=0,n=e.length*16;for(;o<n;){let a=o+n>>1;e[a>>4]>t?n=a:o=a+1}return o*3}function S2(e,t,o){let n=e.index.array,a=n.length/48;if(!a||a>65536||!Number.isInteger(a))return null;let c=new Uint32Array(a),s=new Float32Array(a);for(let m=0;m<a;m++){let p=m*48,f=n[p];for(let v=1;v<48;v++)if(n[p+v]!==f+w2[v])return null;let x=Math.min(4095,Math.max(0,t(f)*4096|0));c[m]=x<<16|m}c.sort();for(let m=0;m<a;m++)s[m]=t(n[(c[m]&65535)*48]);let l=b2(s,o),d=l/48,u=[],h=0;for(let m of n0)u.push(h),h+=d*m.length;let i=new n.constructor(h);for(let m=0;m<d;m++){let p=n[(c[m]&65535)*48];n0.forEach((f,x)=>{for(let v=0;v<f.length;v++)i[u[x]+m*f.length+v]=p+f[v]})}return e.setIndex(new e.index.constructor(i,1)),{split:l,seeds:s,at:u}}function sl(e,{split:t,seeds:o,at:n},a,c,s){let l=b2(o,a)/48,d=s?2:Math.min(2,Math.floor(c)),u=n0[d].length,h=d<2&&l*48===t?Math.floor(l*(c-d)):0;e.setDrawRange(n[d]+h*u,(l-h)*u+(h?h*n0[d+1].length:0))}function M2(e,t){let o=e.index.array,n=o.length/3,a=new Float32Array(n);for(let h=0;h<n;h++)a[h]=t(o[h*3]);let c=4096,s=new Uint32Array(c+1),l=h=>Math.min(c-1,Math.max(0,h*c|0));for(let h=0;h<n;h++)s[l(a[h])+1]++;for(let h=0;h<c;h++)s[h+1]+=s[h];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(o.length),u=new Float32Array(n);for(let h=0;h<n;h++){let i=s[l(a[h])]++;d[i*3]=o[h*3],d[i*3+1]=o[h*3+1],d[i*3+2]=o[h*3+2],u[i]=a[h]}return e.setIndex(new Se(d,1)),u}var E2=(e,t)=>{let o=0,n=e.length;for(;o<n;){let a=o+n>>1;e[a]>t?n=a:o=a+1}return o*3},Da=(e,t,o)=>{let n=Math.min(Math.max((o-e)/(t-e),0),1);return n*n*(3-2*n)};function z2({keep:e=.76,mirrorKeep:t=.76,scale:o=1,mirrorScale:n=1,far:a=null}){let c={uLeafKeep:{value:e},uLeafScale:{value:o}},s=null,l=null,d=e,u=o,h=null,i=0;function m(x,v,k=!1){let E=x.geometry.index.count;if(h=k?S2(x.geometry,v,e):null,l=h?null:M2(x.geometry,v),s=x,p(d,u),h){let y=null,g=x.geometry;x.onBeforeShadow=()=>{y={...g.drawRange},sl(g,h,d,1,!0)},x.onAfterShadow=()=>{y&&g.setDrawRange(y.start,y.count),y=null}}console.info(`leaf cards: ${E/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/E*100).toFixed(0)} %`)}function p(x,v,k=!1){c.uLeafKeep.value=x,c.uLeafScale.value=v,h?sl(s.geometry,h,x,i,k):s&&s.geometry.setDrawRange(0,E2(l,x))}function f(x,v=0){if(i=a?Da(10,17,x)+Da(18,30,x):Da(Math.max(10,.017*v),Math.max(18,.034*v),x)+Da(Math.max(28,.049*v),Math.max(52,.096*v),x),a){let k=Da(a.from,a.to,x);d=e+(a.keep-e)*k,u=Math.min(Math.sqrt(.76/d),o)}return d}return{uniforms:c,attach:m,update:f,main:()=>p(d,u),mirror:()=>p(Math.min(t,d*(t/e)),a?u:n,!0),keep:e}}function k2({near:e=1,far:t=.3,from:o=40,to:n=90}){let a=[];function c(l,d){let u=M2(l.geometry,d);l.geometry.computeBoundingSphere(),a.push({o:l,seeds:u})}function s(l){for(let{o:d,seeds:u}of a){let h=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),i=Math.hypot(l.position.x-h.x,l.position.z-h.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new Q).x;d.geometry.setDrawRange(0,E2(u,e+(t-e)*Da(o,n,i)))}}return{attach:c,update:s}}var T2=!1;function On(e){T2||(T2=!0,Ut({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let o=document.createElement("button");o.textContent="Try again",o.style.font="inherit",o.style.marginLeft="8px",o.addEventListener("click",()=>location.reload()),t.appendChild(o)}function _2(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function R2(e){addEventListener("error",()=>{_2()&&On("The island could not load.")}),addEventListener("unhandledrejection",()=>{_2()&&On("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),On("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function A2(e,t=6e3){let o=document.createElement("div");o.textContent=e,Object.assign(o.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(o),setTimeout(()=>{o.style.opacity="0",setTimeout(()=>o.remove(),700)},t)}var r0=8;function L2({groundY:e,every:t=.2,radius:o=.7,fade:n=1.5}){let a=Array.from({length:r0},()=>new _t(0,0,-1e4,0)),c={uPart:{value:a},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new _t(1,1,-1,-1)}},s=-1e9,l=NaN,d=NaN,u=()=>{for(let i of a)i.set(0,0,-1e4,0);s=-1e9};function h(i,m){if(c.uPartNow.value=m,Math.hypot(i.x-l,i.z-d)>2.5&&u(),l=i.x,d=i.z,i.y-e(i.x,i.z)>2.6)a[0].w=0;else{if(m-s>t&&a[0].w>0&&Math.hypot(i.x-a[1].x,i.z-a[1].y)>.05){for(let f=r0-1;f>1;f--)a[f].copy(a[f-1]);a[1].set(i.x,i.z,m,1),s=m}a[0].set(i.x,i.z,m,1)}let p=c.uPartBox.value;p.set(1e9,1e9,-1e9,-1e9);for(let f of a)f.w>0&&m-f.z<n&&(p.x=Math.min(p.x,f.x-o),p.y=Math.min(p.y,f.y-o),p.z=Math.max(p.z,f.x+o),p.w=Math.max(p.w,f.y+o))}return{uniforms:c,update:h,clear:u,on:c.uPartOn}}var a0=(e=.7,t=1.5)=>`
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
`;var H2=3,jt=1,cl={desk:2.2,phone:4},ix=(e,t="desk")=>Math.pow(cl[t]/Math.max(e,cl[t]),1.45),il=30,cx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[3,4],[4.4,3],[5.8,3],[7.6,3],[10.5,2],[16,2]]},C2={desk:2300,phone:760},lx=e=>cx[e].map(([t,o],n,a)=>{let c=n?a[n-1][0]:0;return{to:t,pairs:o,from:c,blades:Math.ceil(C2[e]*ix(c,e))}}),s0=(e,t,o)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(o,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},i0=(e,t,o)=>{let n=Math.floor(e),a=Math.floor(t),c=e-n,s=t-a,l=c*c*(3-2*c),d=s*s*(3-2*s),u=(h,i,m)=>h+(i-h)*m;return u(u(s0(n,a,o),s0(n+1,a,o),l),u(s0(n,a+1,o),s0(n+1,a+1,o),l),d)};function fx(e,t){let o=.42*i0(.23*e+.11*t,.23*t-.11*e,1)+.33*i0(.61*e-.34*t,.61*t+.34*e,2)+.25*i0(.9*e+1.25*t,.9*t-1.25*e,3);return[Math.min(1,Math.max(0,(o-.5)*1.9+.5)),i0(.31*e-.2*t,.31*t+.2*e,4)]}function B2(e,t,o,n=320){let a=new Uint16Array(n*n*4),c=Za.toHalfFloat;for(let l=0,d=0;l<n;l++)for(let u=0;u<n;u++){let h=e.x+(u+.5)/n*e.z,i=e.y+(l+.5)/n*e.w,m=t(h,i);a[d++]=c(m),a[d++]=c(m>-.06?Math.max(-.5,Math.min(1,o(h,i))):-.5);let[p,f]=fx(h,i);a[d++]=c(p),a[d++]=c(f)}let s=new ri(a,n,n,ei,Kn);return s.magFilter=s.minFilter=jn,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var ux=`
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

  // blades in five stand loose, and the rest belong to one of the square's ${il} tufts, which lie anywhere, over its edge too: a few broad and full, most small.
  ivec2 plot=ivec2(aSquare.xy); vec3 h=lots(ivec3(n,plot)), g=lots(ivec3(n,plot)+ivec3(0,911,377));
  int whose=int(g.x*g.x*${il}.); vec3 tuft=lots(ivec3(whose,plot)+ivec3(5003,0,0)), t2=lots(ivec3(whose,plot)+ivec3(7001,0,0));
  vec2 heart=aSquare.xy+fract(aSquare.z*1.37+(float(whose)+1.)*vec2(.7548776662,.5698402910))+.34*(t2.xy-.5), from; float wide=mix(.155,.045,sqrt(float(whose)/${il}.))*(.6+.8*t2.z), turn=6.2831853*g.y;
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
  vC=sceneTurfSoft(c*sceneTurfLight(lit)*sceneTurfTint(lit),0.);
}
`,dx=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,mx=[],c0=[],px=(e,t)=>e.d<t.d?-1:e.d>t.d?1:0;function hx(e,t,o,n,a){for(let c=0;c<e.length;c++){let{normal:s,constant:l}=e[c];if(!(s.x*(t+(s.x>0?jt+.35:-.35))+s.y*(s.y>0?a+.35:n)+s.z*(o+(s.z>0?jt+.35:-.35))+l>0))return!1}return!0}function vx(e,t){let o=e.image.width,n=e.image.data,a=Za.fromHalfFloat,c=p=>Math.floor((t.x+(p+.5)/o*t.z)/jt),s=p=>Math.floor((t.y+(p+.5)/o*t.w)/jt),l=c(0),d=s(0),u=c(o-1)-l+1,h=s(o-1)-d+1,i=new Float64Array(u*h).fill(1/0),m=new Float64Array(u*h).fill(-1/0);for(let p=0;p<o;p++)for(let f=0;f<o;f++){let x=(p*o+f)*4,v=a(n[x]);if(a(n[x+1])<=0||v<.05)continue;let k=(c(f)-l)*h+s(p)-d;i[k]=Math.min(i[k],v),m[k]=Math.max(m[k],v)}return{a:l,c:d,w:u,h,low:i,high:m}}function xx(e,t,o,n,a){let{a:c,c:s,w:l,h:d,low:u,high:h}=n,i=o.at(-1).to,m=0,p=Math.max(c,Math.floor((e.x-i)/jt)),f=Math.min(c+l-1,Math.floor((e.x+i)/jt)),x=Math.max(s,Math.floor((e.z-i)/jt)),v=Math.min(s+d-1,Math.floor((e.z+i)/jt));for(let k=p;k<=f;k++)for(let E=x;E<=v;E++){let y=k*jt,g=E*jt,b=Math.max(y-e.x,0,e.x-y-jt),w=Math.max(g-e.z,0,e.z-g-jt);if(b*b+w*w>i*i*1.0001)continue;let r=(k-c)*d+E-s,S=u[r],z=h[r];if(z<S)continue;let M=Math.max(S-e.y,0,e.y-z),T=Math.sqrt(b*b+M*M+w*w);if(T>=i||t&&!hx(t,y,g,S,z))continue;let A=mx[m]||={x:.5,z:.5,d:.5,level:0},C=0;for(;C<o.length&&!(T<o[C].to);)C++;A.x=y,A.z=g,A.d=T,A.level=C,c0[m++]=A}c0.length=m,c0.sort(px);for(let k=0;k<m;k++)a(c0[k]);return m}function D2(e,t,o,n){t.uTurf.value=o;let a=lx(e),c=new Ho,s=new Pe,l=new so,d=new Ae;c.name="fine_turf";let u=new Rt({side:Ye,defines:{SHADE_AT_POINTS:1,...e==="phone"?{EASED:1}:{}},vertexShader:tr+zn+fi+a0()+bs+Xd+Oi+ux,fragmentShader:dx,uniforms:{...t,uMost:{value:C2[e]},uReach:{value:a.at(-1).to},uFull:{value:cl[e]},uPx:{value:.001}}});u.name="fine turf";let h=vx(o,n),i=(E,y)=>(Math.round(E/jt)-h.a)*h.h+Math.round(y/jt)-h.c,m=a.map((E,y)=>{let g=new P1,b=a[y+1],w=e==="phone"?E.to+100*E.pairs+(b&&b.pairs<E.pairs?1e3*b.pairs:0):0,r=e==="phone"?1:{3:1.14,4:1.03}[E.pairs]||1,S=[],z=[],M=Math.ceil(Math.PI*((E.to/jt+1.5)**2-Math.max(0,E.from/jt-1)**2));for(let C=0;C<E.pairs;C++){let B=C/(E.pairs-1);S.push(B,-r,w,B,r,w),C&&(z.push(C*2-2,C*2-1,C*2),C<E.pairs-1&&z.push(C*2-1,C*2+1,C*2))}g.setAttribute("position",new $e(S,3)),g.setIndex(z);let T=new _1(new Float32Array(M*4),4,!1,E.blades);T.setUsage(ti),g.setAttribute("aSquare",T),g.instanceCount=0;let A=new Le(g,u);return A.name="fine_turf",A.frustumCulled=A.castShadow=A.matrixAutoUpdate=!1,A.raycast=()=>{},A.renderOrder=-1,A.layers.set(H2),c.add(A),{m:A,g,squares:T,most:M,count:0,blades:E.blades}}),p=()=>{for(let E of m)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)},f=({x:E,z:y,level:g})=>{let b=m[g];if(b.count>=b.most)return;let w=Math.sin(E*12.9898+y*78.233)*43758.5453,r=b.squares.array,S=b.count++*4;r[S]=E,r[S+1]=y,r[S+2]=w-Math.floor(w),r[S+3]=b.blades},x=new Map,v=(E,y)=>{let g=i(E,y),b=x.get(g);return b||x.set(g,b=new lt(new Q(E-.35,h.low[g]-.05,y-.35),new Q(E+jt+.35,h.high[g]+.5,y+jt+.35))),b},k={group:c,levels:a,material:u,on:!0,squares:0,update(E,y){if(c.visible=k.on&&E.position.y<24,!!c.visible){E.layers.enable(H2),E.updateMatrixWorld(),l.setFromProjectionMatrix(s.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),y.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(E.projectionMatrix.elements[5]*d.y);for(let g of m)g.count=0;k.squares=xx(E.position,l.planes,a,h,f),p()}},cut(E){if(!(!E||!c.visible)){k.squares=0;for(let y of m){let g=y.squares.array,b=0;for(let w=0;w<y.count;w++){let r=w*4;E.hides(v(g[r],g[r+1]))||(b!==w&&g.copyWithin(b*4,r,r+4),b++)}y.count=b,k.squares+=b}p()}}};return k}var gx=e=>e!==0&&(e&1)===0,P2=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,W2=(e,t,o)=>(e===4||e===6)&&t.length===(e-2)*3&&o.startsWith(t.join()+",");function F2(e,t,o,n,a,c){if(e.getY(t+o-1)===e.getY(t)&&e.getX(t+o-1)===e.getX(t))return 0;let s=n+Math.min(e.getY(t),e.getY(t+1))*c.y-a;if(!(s>.05&&s<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(s+.02)/c.y);return s}function N2(e,t,o,n,a){let c=1/0,s=-1/0;for(let d=t;d<t+o;d++){let u=e.getY(d);u<c&&(c=u),u>s&&(s=u)}let l=n+c*a;return l>.03&&l<1&&(s-c)*a>.02?l+.02:0}function O2(e,t,o){let n=a=>Math.max(-32767,Math.min(32767,Math.round(a)));for(let a=0;a<t.length;a++){let c=3*(t[a]+o[a]-2),s=c+3,l=c-6,d=c-3,u=0,h=0;for(let m=0;m<3;m++){let p=e[c+m]+e[s+m]-e[l+m]-e[d+m],f=e[s+m]-e[c+m];u+=p*p/4,h+=f*f}let i=Math.min(.8,.9*Math.sqrt(h)/Math.max(1,Math.sqrt(u)));for(let m=0;m<3;m++){let p=(e[c+m]+e[s+m])/2,f=p+i*(p-(e[l+m]+e[d+m])/2),x=.03*(e[s+m]-e[c+m]);e[c+m]=n(f-x),e[s+m]=n(f+x)}}}var yx=.27,wx=.23,ll=.22;function I2(e,t,o,n){let a=0,c=[0,0,0,0];for(let s=o;s<n;){if(!gx(t[s*4+3])){s++;continue}let l=s*3;s+=8;let d=0,u=0,h=!1,i=0,m=0,p=0,f=0,x=0,v=0;for(let b=0;b<4;b++){let w=l+b*6,r=e[w+3]-e[w],S=e[w+4]-e[w+1],z=e[w+5]-e[w+2],M=(e[w]+e[w+3])/2,T=(e[w+1]+e[w+4])/2,A=(e[w+2]+e[w+5])/2;c[b]=Math.sqrt(r*r+S*S+z*z),c[b]>u&&(u=c[b]),b&&(d+=Math.sqrt((M-f)**2+(T-x)**2+(A-v)**2),r*i+S*m+z*p<0&&(h=!0)),i=r,m=S,p=z,f=M,x=T,v=A}if(!d||!h&&u<=yx*d&&c[3]<=ll*1.6*u)continue;a++;let k=Math.min(1,wx*d/u),E=0,y=0,g=0;for(let b=0;b<4;b++){let w=l+b*6,r=(e[w+3]-e[w])*E+(e[w+4]-e[w+1])*y+(e[w+5]-e[w+2])*g<0?-1:1,S=r*.5*k*(b===3&&c[3]>ll*u?ll*u/c[3]:1);for(let z=0;z<3;z++){let M=(e[w+z]+e[w+z+3])/2,T=S*(e[w+z+3]-e[w+z]);e[w+z]=Math.round(M-T),e[w+z+3]=Math.round(M+T)}E=e[w+3]-e[w],y=e[w+4]-e[w+1],g=e[w+5]-e[w+2]}}return a}var bx=2.823529411764706,Sx=2,Mx=130,fl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function q2(e,t,o=0,n=65536){let{nb:a,cnt:c,pat:s,root:l,phase:d,pos:u,hf:h,col:i}=e,m=new Uint32Array(a+1),p=new Map,f=new Map;for(let b=0;b<a;b++)m[b+1]=m[b]+c[b];let x=b=>s[b]*16+c[b],v=(b,w)=>(b+512)*1024+w+512,k=b=>[l[b*3]*1,l[b*3+2]*.68];for(let b=0;b<a;b++)if(d[b]<t){let[w,r]=k(b),S=v(Math.floor(w/256),Math.floor(r/256)),z=p.get(S);z||p.set(S,z=[]),z.push(b),z=f.get(x(b)),z||f.set(x(b),z=[]),z.push(b)}let E=new Float32Array(a);for(let b=0;b<a;b++)if(d[b]<t){let w=255;for(let r=m[b];r<m[b+1];r++)w=Math.min(w,h[r*4]);E[b]=w*bx}let y=(b,w,r)=>{let S=l[b*3+1]*.033,z=Math.floor(w/256),M=Math.floor(r/256),T=0,A=0;for(let C=z-1;C<=z+1;C++)for(let B=M-1;B<=M+1;B++)for(let L of p.get(v(C,B))||[]){if(E[L]>600)continue;let R=l[L*3]*1-w,H=l[L*3+2]*.68-r,_=1/(R*R+H*H+900);T+=_*(l[L*3+1]*.033-E[L]),A+=_}return A?S-T/A:0},g=0;for(let b=0;b<a;b++){if(d[b]<t||d[b]>=n)continue;let[w,r]=k(b),S=fl(o+b),z=fl(o+b+1540483477),M=S*6.283185307179586,T=380+380*z,A=w+T*Math.cos(M),C=r+T*Math.sin(M),B=x(b),L=-1,R=1/0,H=Math.floor(A/256),_=Math.floor(C/256),D=y(b,w,r);if(D>Mx)continue;for(let q=0;q<=3&&(q-1)*256<R;q++)for(let re=H-q;re<=H+q;re++)for(let X=_-q;X<=_+q;X++)if(Math.max(Math.abs(re-H),Math.abs(X-_))===q)for(let J of p.get(v(re,X))||[]){if(x(J)!==B)continue;let I=Math.hypot(l[J*3]*1-A,l[J*3+2]*.68-C)+Sx*Math.abs(E[J]-D);I<R&&(R=I,L=J)}if(L<0){let q=f.get(B);if(!q)continue;L=q[Math.floor(z*q.length)]}let F=(fl(o+b+461845907)-.5)*.9,$=Math.cos(F),Z=Math.sin(F),K=m[b]*4,ne=m[L]*4,te=c[b]*4;for(let q=0;q<te;q+=4){let re=u[ne+q],X=u[ne+q+2];u[K+q]=Math.round($*re+Z*X),u[K+q+1]=u[ne+q+1],u[K+q+2]=Math.round($*X-Z*re),h[K+q]=h[ne+q],i[K+q]=i[ne+q],i[K+q+1]=i[ne+q+1],i[K+q+2]=i[ne+q+2]}g++}return g}var pl="ISOLA_meadow_codec",Ex=843271497,dl=11,l0=1<<dl,G2=1<<23,f0=64,ml=f0+88,zx=0,kx=1,Tx=11,_x=12,Rx=13,Ax=14,Lx=24,j2=32,K2=j2+128,X2=K2+64,Y2=X2+48,V2=Y2+8;var U2=e=>e>>>1^-(e&1),Hx=255/720,Z2=8192,hl=32768,Cx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function u0(e,t,o){e[t]=o-.5,e[t+1]=o+.5}function m0(e,t,o,n){return Math.round((o-(e[t]+e[t+1])*.5)*n)}function d0(e,t,o,n,a){let c=m0(e,t,o,a),s=o-.5-c*n,l=o+.5-c*n,d=s>e[t]?s:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=s,e[t+1]=l,!1)}var Bx=(e,t)=>e>>t&1&&e>>t+1===0;function ul(e,t,o,n,a,c,s){let l=new Float64Array(2),d=!1;for(let u=0;u<o;u++){if(Bx(s,u))continue;if(!d){u0(l,0,e[(t+u)*4+n]),d=!0;continue}let h=e[(t+u)*4+n],i=m0(l,0,h,c),m=Math.round(i*a+l[0]),p=Math.round(i*a+l[1]);if(h!==m&&(h!==p||p===m)||!d0(l,0,h,a,c))return 0}return 1}function Dx(e,t,o){let n=255;for(let c=0;c<o;c++)e[(t+c)*4]<n&&(n=e[(t+c)*4]);let a=0;for(let c=0;c<o;c++)e[(t+c)*4]===n&&(a|=1<<c);return a}function Px(e,t,o,n){let{nb:a,cnt:c,pat:s,root:l}=o,d=0,u=0,h=0;for(let m=0;m<a;m++){let p=c[m]=e.res(zx,8,c[m]);s[m]=e.res(kx+(p<9?p:9),0,s[m]),d=l[m*3]=e.res(Tx,d,l[m*3]),u=l[m*3+1]=e.res(_x,u,l[m*3+1]),h=l[m*3+2]=e.res(Rx,h,l[m*3+2])}let i=new Uint32Array(a+1);for(let m=0;m<a;m++)i[m+1]=i[m]+c[m];$2(e,o,n,i,!0),t&&$2(t,o,n,i,!1)}function $2(e,t,o,n,a){let{nb:c,cnt:s,pat:l,phase:d,pos:u,hf:h,col:i}=t,m=e.enc,p=o.w,f=o.cw,x=o.cs,v=[o.step[0],o.step[2],o.step[1]],k=v.map(M=>1/M),E=new Float64Array(24),y=new Float64Array(32),g=new Float64Array(6),b=new Float64Array(3),w=[];for(let M of Object.keys(p)){let T=new Float64Array(256);p[M].forEach((A,C)=>{A&&A.forEach((B,L)=>B.forEach((R,H)=>{T[(C*4+L)*8+H]=R}))}),w[M]=T}let r=128,S=128,z=128;for(let M=0;M<c;M++){if(d[M]<Z2!==a)continue;let T=n[M],A=s[M],C=l[M],B=C===0&&A===8?0:1,L=w[C],R=f[C],H=e.res(Ax+(A<9?A:9),3,m?Dx(h,T,A):0),_=e.res(Lx+B,5,m?ul(u,T,A,0,v[0],k[0],H)|ul(u,T,A,1,v[1],k[1],H)<<1|ul(u,T,A,2,v[2],k[2],H)<<2:0),D=0,F=0,$=0,Z=!1;for(let te=0;te<A;te++){let q=(T+te)*4,re=H>>te&1,X=re&&H>>te+1===0,J=j2+(B*8+(te<7?te:7))*8;if(X)u[q]=e.res(J+6,-D,u[q]),u[q+2]=e.res(J+6,-$,u[q+2]),u[q+1]=e.res(J+6,-F,u[q+1]);else{if(te===0)b[0]=0,b[1]=0,b[2]=0;else if(L){let j=E[0],N=E[1],P=E[2],W=te*32;for(let G=1;G<te;G++){let ee=y[G*4],oe=y[G*4+1],ae=y[G*4+2],ie=L[W+G-1],de=L[W+8+G-1];j+=ie*ee-de*ae,P+=ie*ae+de*ee,N+=L[W+16+G-1]*oe+L[W+24+G-1]*y[G*4+3]}b[0]=j,b[1]=N,b[2]=P}else b[0]=E[(te-1)*3],b[1]=E[(te-1)*3+1],b[2]=E[(te-1)*3+2];for(let j=0;j<3;j++){let N=q+j;if(Z&&_>>j&1){let P=v[j],W=e.res(J+3+j,m0(g,j*2,b[j],k[j]),m?m0(g,j*2,u[N],k[j]):0),G=W*P+g[j*2],ee=W*P+g[j*2+1],oe=Math.round(G),ae=Math.round(ee);if(oe===ae)u[N]=oe;else{let ie=(oe+.5-G)/(ee-G),de=ie<0?0:ie>=1?7:Math.floor(ie*8);u[N]=oe+e.res(Y2+de,0,u[N]-oe)}}else u[N]=e.res(J+j,Math.round(b[j]),u[N])}}let I=u[q],Y=u[q+1],O=u[q+2];if(E[te*3]=I,E[te*3+1]=Y,E[te*3+2]=O,te){let j=I-E[0],N=O-E[2];y[te*4]=j,y[te*4+1]=Y-E[1],y[te*4+2]=N,y[te*4+3]=Math.sqrt(j*j+N*N)}re&&(D+=I,F+=Y,$+=O),!X&&(Z?(_&1&&d0(g,0,I,v[0],k[0]),_&2&&d0(g,2,Y,v[1],k[1]),_&4&&d0(g,4,O,v[2],k[2])):(u0(g,0,I),u0(g,2,Y),u0(g,4,O),Z=!0))}let K=-1;for(let te=0;te<A;te++){let q=(T+te)*4,re=H>>te&1,X=K2+(B*8+(te<7?te:7))*4,J;if(re&&K>=0)J=e.res(X,K,h[q]);else{let I=-1,Y=-1;for(let j=te-1;j>=0;j--){let N=h[(T+j)*4];if(N>0&&N<255){I=j;break}Y<0&&(Y=j)}let O=I>=0?1:2;if(I<0&&(I=Y),I>=0){let j=Math.round(h[(T+I)*4]+Hx*(E[te*3+1]-E[I*3+1]));j=j<0?0:j>255?255:j,J=e.res(X+O,j,h[q])}else J=e.res(X+3,0,h[q])}h[q]=J,re&&K<0&&(K=J)}let ne=T*4;for(let te=0;te<A;te++){let q=(T+te)*4,re=B*8+(te<7?te:7),X=X2+re*3,J=R&&R[te],I,Y,O;if(te===0)I=S,Y=r,O=z;else if(J){let ee=i[ne],oe=i[ne+1],ae=i[ne+2],ie=J[0],de=J[1],me=J[2];Y=ee+ie[te-1],I=oe+de[te-1],O=ae+me[te-1];for(let be=1;be<te;be++){let ke=ne+be*4;Y+=ie[be-1]*(i[ke]-ee),I+=de[be-1]*(i[ke+1]-oe),O+=me[be-1]*(i[ke+2]-ae)}}else Y=i[q-4],I=i[q-3],O=i[q-2];let j=e.res(X+1,Math.round(I),i[q+1]),N=j-I,P=x[re],W=e.res(X,Math.round(Y+P[0]*N),i[q]),G=e.res(X+2,Math.round(O+P[1]*N),i[q+2]);i[q]=W,i[q+1]=j,i[q+2]=G,te===0&&(r=W,S=j,z=G)}}}function Q2(e){let t=0,o=()=>{let s=0,l=0,d;do d=e[t++],s+=(d&127)*2**l,l+=7;while(d&128);return s},n=new Uint32Array(V2*ml),a=new Uint8Array(V2*l0),c=o();for(let s=0;s<c;s++){let l=o(),d=o(),u=0,h=0;for(let i=0;i<d;i++){u+=o();let m=o();n[l*ml+u]=m|h<<16,a.fill(u,l*l0+h,l*l0+h+m),h+=m}}return{fc:n,lut:a}}var p0=class{constructor(t,o,n){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=o,this.p=4,this.x=(o[0]|o[1]<<8|o[2]<<16|o[3]<<24)>>>0,this.bits=n,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let o=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,o}res(t,o){let n=this.x,a=n&l0-1,c=this.lut[t<<dl|a],s=this.fc[t*ml+c];if(n=(s&65535)*(n>>>dl)+a-(s>>>16),n<G2){let u=this.buf;do n=(n<<8|u[this.p++])>>>0;while(n<G2)}if(this.x=n,c<f0)return o+U2(c);let l=c-f0,d=l>>2;return o+U2(((4|l&3)<<d|this.raw(d))+f0-4)}};function J2(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(o.getUint32(0,!0)!==Ex)throw new Error("meadow codec: not a packed meadow (or an older one)");let n=o.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));return a.body=8+n,a}function Wx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function ep(e,t,o,n,a,c=!1){let s=Wx(o.nb,o.nv);for(let l=0;l<o.nb;l++)s.phase[l]=Cx(o.b0+l);return Px(new p0(e,n.rans,n.bits),a?new p0(e,a.rans,a.bits):null,s,t),c&&!a&&q2(s,Z2,o.b0,c===!0?65536:c),Fx(s)}var tp={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function Fx(e){let{nb:t}=e,o=new Int16Array(t*4),n=new Uint16Array(t*2),a=new Uint8Array(t*4),c=new Uint8Array(t*4);for(let s=0;s<t;s++)o[s*4]=e.root[s*3],o[s*4+1]=e.root[s*3+1],o[s*4+2]=e.root[s*3+2],n[s*2]=e.phase[s],a[s*4]=e.cnt[s],c[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:o.buffer,phase:n.buffer,count:a.buffer,pattern:c.buffer}}function vl(e,t,o,n){let a=t instanceof Uint8Array?t:new Uint8Array(t),c=e.body+e.tablesLength+n.a,s={rans:a.subarray(c,c+n.aRans),bits:a.subarray(c+n.aRans,c+n.aRans+n.aBits)},l=null;if(o){let d=o instanceof Uint8Array?o:new Uint8Array(o);l={rans:d.subarray(n.b,n.b+n.bRans),bits:d.subarray(n.b+n.bRans,n.b+n.bRans+n.bBits)}}return{a:s,b:l}}function xl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Nx(e){let t={},o=[];for(let[n,[a,c,s]]of Object.entries(tp)){let l=a*c,d=s==="b",u=new Uint8Array((d?e.nb:e.nv)*l);o.push({name:n,dst:u,stride:l,blade:d}),t[n]=u.buffer}return{views:t,put(n,a){let c=e.segments[n];for(let{name:s,dst:l,stride:d,blade:u}of o)l.set(new Uint8Array(a[s]),(u?c.b0:c.v0)*d)}}}var op=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Ox(e,t,{workerUrl:o,workers:n=4,twins:a=!1}={}){let c=J2(e),s=c.segments,l=Math.min(s.length,n),d=Nx(c),u=async()=>{let i=Q2(xl(c,e));for(let[m,p]of s.entries()){await new Promise(v=>setTimeout(v,0));let{a:f,b:x}=vl(c,e,t,p);d.put(m,ep(i,c.params,p,f,x,a))}return{header:c,views:d.views}};if(!o||l<1||typeof Worker>"u")return u();let h=[];try{await new Promise((i,m)=>{let p=0,f=0,x=v=>{if(p>=s.length)return;let k=p++,{a:E,b:y}=vl(c,e,t,s[k]),g={i:k,seg:s[k],params:c.params,twins:a,a:op(E),b:op(y)};v.tables||(g.tables=xl(c,e).slice(),v.tables=!0),v.postMessage(g,[g.a.rans.buffer,g.a.bits.buffer,...g.b?[g.b.rans.buffer,g.b.bits.buffer]:[],...g.tables?[g.tables.buffer]:[]])};for(let v=0;v<l;v++){let k=new Worker(o,{type:"module"});k.onmessage=({data:E})=>{if(E.error){m(new Error("meadow worker: "+E.error));return}try{d.put(E.i,E.views)}catch(y){m(y);return}++f===s.length?i():x(k)},k.onerror=E=>m(E.error||new Error("meadow worker: "+(E.message||"failed to start"))),h.push(k),x(k)}})}catch(i){return console.warn("meadow: decoding on the main thread ("+i.message+")"),u()}finally{for(let i of h)i.terminate()}return{header:c,views:d.views}}var h0=class{constructor(t,o){this.name=pl,this.parser=t,this.opts=o,this.decoded=null,this.ms=0}loadBufferView(t){let o=this.parser.json.bufferViews[t].extensions?.[pl];return o?(this.decoded||(this.decoded=this.parser.getDependency("buffer",o.buffer).then(n=>{let a=performance.now();return Ox(n,this.opts.rest,this.opts).then(c=>(this.ms=performance.now()-a,c))})),this.decoded.then(n=>n.views[o.stream])):null}};async function np(e,t,o,n){let a=new Uint32Array(e.count+1),c=new Uint16Array(e.count),s=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await n();let d=e.getX(l);a[l+1]=a[l]+d,c[l]=Math.round(t.getX(l)*65535),(!o||c[l]<32768||c[l]===65535)&&(s+=d)}return{fileStart:a,bph:c,capacity:s}}async function rp(e,t,o,n,a=!1){let c=e.position,s=e.color,l=e._height4;if(Object.keys(e).length!==3||!c?.normalized||!s?.normalized||!l?.normalized||c.itemSize!==3||s.itemSize!==3||l.itemSize!==4||c.data?.stride!==4||s.data?.stride!==4||c.offset||s.offset||l.isInterleavedBufferAttribute||c.count!==s.count||c.count!==l.count||!(c.array instanceof Int16Array&&s.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=c.array,u=s.array,h=l.array,i=t.length-1,m=t[i],p=a||m===c.count,f=p?d:new Int16Array(3*m),x=p?u:new Uint8Array(4*m);function v(k,E){let y=3*t[k],g=4*t[k];for(let b=k;b<E;b++){let w=4*t[b+1];for(let r=4*o[b];g<w;r+=4)f[y++]=d[r],f[y++]=d[r+1],f[y++]=d[r+2],x[g++]=u[r],x[g++]=u[r+1],x[g++]=u[r+2],x[g++]=h[r]}}for(let k=0;k<i;k+=8192)k&&await n(),v(k,Math.min(k+8192,i));return{position:new Se(f.subarray(0,3*m),3,!0),paint(k,E,y){let g=new T1(x.subarray(4*E,4*y),4);k.setAttribute("color",new Ja(g,3,0,!0)),k.setAttribute("_height4",new Ja(g,1,3,!0))}}}var hr=e=>+(e/1048576).toFixed(1),v0="isola-visit";function ap(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Ix(e){let t=new Set,o=0,n={};return e.traverse(a=>{if(!a.isMesh||!a.geometry)return;let c=a.geometry,s=0;for(let d of Object.values(c.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),s+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*ap(d))}c.index&&!t.has(c.index)&&(t.add(c.index),s+=c.index.count*ap(c.index)),o+=s;let l=a.name.replace(/_c\d+(_c\d+)?$/,"")||a.material&&a.material.name||"?";n[l]=(n[l]||0)+s}),{bytes:o,by:n}}function qx(e,t=[]){let o=new Set,n=0,a=[],c=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||o.has(s)||!s.image)return;o.add(s);let l=s.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let h=d*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);n+=h,a.push({name:s.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:hr(h)})};e.traverse(s=>{let l=s.material?[].concat(s.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])c(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))c(u&&u.value)}});for(let s of t)c(s);return a.sort((s,l)=>l.mb-s.mb),{bytes:n,list:a}}function sp(e){let{renderer:t,scene:o}=e,n=[],a=!1,c=null;try{let h=localStorage.getItem(v0);(h==="loading"||h==="ready")&&(c="died while "+h),localStorage.setItem(v0,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(v0,"left")}catch{}});let s=null,l=-1e9,d=(h=!0)=>{let i=performance.now();(h||!s||i-l>1e4)&&(s={geo:Ix(o),tex:qx(o,e.extraTextures||[])},l=i);let{geo:m,tex:p}=s,f=(e.targets?e.targets():[]).map(w=>({...w,mb:hr(w.w*w.h*w.bpp)})),x=+f.reduce((w,r)=>w+r.mb,0).toFixed(1),v=n.slice().sort((w,r)=>w-r),k=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,E=performance.memory?hr(performance.memory.usedJSHeapSize):null,y=e.load?e.load():{},g=w=>y[w]===void 0?null:Math.round(y[w]-y.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:hr(m.bytes),geometryBy:Object.fromEntries(Object.entries(m.by).sort((w,r)=>r[1]-w[1]).slice(0,12).map(([w,r])=>[w,hr(r)])),texturesMB:hr(p.bytes),textures:p.list.slice(0,12),targetsMB:x,targets:f,totalMB:+(hr(m.bytes)+hr(p.bytes)+x+(E||0)).toFixed(0),heapMB:E,frame:k,programs:(t.info.programs||[]).length,load:{fetched:g("fetched"),parsed:g("parsed"),meadow:g("meadow"),visited:g("visited"),ready:g("ready"),meadowFetched:g("meadowFetched"),meadowReady:g("meadowReady")},ready:a,lastVisit:c}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let h=()=>{let i=d(!1),m=i.tier||{};u.textContent=[`${i.build}  ${m.memory?"phone tier":"desktop tier"}${m.touch?" touch":""}  dpr ${i.dpr}  ${i.canvas[0]}x${i.canvas[1]}`,`gpu  geo ${i.geometryMB} + tex ${i.texturesMB} + targets ${i.targetsMB}${i.heapMB!=null?" + heap "+i.heapMB:""} = ${i.totalMB} MB`,`frame ${i.frame?i.frame.median+" ms (p90 "+i.frame.p90+")":"-"}  programs ${i.programs}${m.applied&&m.applied.length?"  ladder "+JSON.stringify(m.applied):""}`,`load  fetch ${i.load.fetched}  parse ${i.load.parsed}  build ${i.load.visited}  ready ${i.load.ready} ms  meadow ${i.load.meadowReady} ms`,i.lastVisit?`last visit: ${i.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(h,1e3),setTimeout(h,100)}return{frame(h){h>0&&h<500&&(n.push(h),n.length>240&&n.shift())},ready(){a=!0;try{localStorage.setItem(v0,"ready")}catch{}},snapshot:d}}var Gx=.7,ip=.7,cp=1.3,Vx=1.5,gl=.25,Ux=[2,3];function lp({camera:e,grid:t,eye:o=1.8,pad:n=Gx}){let a={grid:t,boxes:[],lines:[],trunk:null,eye:o,pad:n,room:1,close:!1,hold:!1};function c(f){let v=f.geometry.attributes.position;f.updateWorldMatrix(!0,!1);let k=new Q,E=new lt().setFromObject(f),y={N:112,x0:E.min.x,z0:E.min.z,cw:(E.max.x-E.min.x)/112,ch:(E.max.z-E.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<v.count;g++){k.fromBufferAttribute(v,g).applyMatrix4(f.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((k.x-y.x0)/y.cw))),r=Math.min(111,Math.max(0,Math.floor((k.z-y.z0)/y.ch)))*112+b;k.y>y.h[r]&&(y.h[r]=k.y)}for(let g=0;g<6;g++){let b=y.h.slice();for(let w=0;w<112;w++)for(let r=0;r<112;r++){let S=w*112+r;if(b[S]>-1e8)continue;let z=-1e9;for(let[M,T]of[[1,0],[-1,0],[0,1],[0,-1]]){let A=r+M,C=w+T;if(A<0||C<0||A>=112||C>=112)continue;let B=b[C*112+A];B>z&&(z=B)}z>-1e8&&(y.h[S]=z)}}for(let g=0;g<12544;g++)y.h[g]<-1e8&&(y.h[g]=0);a.grid=y}function s(f,x){let v=a.grid;if(!v)return 0;let k=(f-v.x0)/v.cw-.5,E=(x-v.z0)/v.ch-.5;if(k<-1||E<-1||k>v.N||E>v.N)return 0;let y=Math.min(v.N-2,Math.max(0,Math.floor(k))),g=Math.min(v.N-2,Math.max(0,Math.floor(E))),b=Math.min(1,Math.max(0,k-y)),w=Math.min(1,Math.max(0,E-g)),r=v.h,S=v.N,z=r[g*S+y]*(1-b)+r[g*S+y+1]*b,M=r[(g+1)*S+y]*(1-b)+r[(g+1)*S+y+1]*b;return z*(1-w)+M*w}let l=new Q,d=new Q;function u(f,x,v){f.updateWorldMatrix(!0,!1),f.geometry.computeBoundingBox();let k=new Q;f.matrixWorld.decompose(new Q,new xo,k);let E=f.geometry.boundingBox.clone();E.min.x-=x/k.x,E.max.x+=x/k.x,E.min.y-=x/k.y,E.max.y+=x/k.y,E.min.z-=x/k.z,E.max.z+=x/k.z,a.boxes.push({mat:f.matrixWorld.clone(),inv:f.matrixWorld.clone().invert(),bb:E,tag:v})}function h(f,x){f.updateWorldMatrix(!0,!1);let v=f.geometry.attributes.position,k=new Q,E=[],y=0,g=0,b=-1e9;for(let B=0;B<v.count;B+=Math.max(1,Math.floor(v.count/2e3)))k.fromBufferAttribute(v,B).applyMatrix4(f.matrixWorld),E.push([k.x,k.z]),y+=k.x,g+=k.z,b=Math.max(b,k.y);y/=E.length,g/=E.length;let w=0,r=0,S=0;for(let[B,L]of E)w+=(B-y)**2,r+=(B-y)*(L-g),S+=(L-g)**2;let z=.5*Math.atan2(2*r,w-S),M=Math.cos(z),T=Math.sin(z),A=1e9,C=-1e9;for(let[B,L]of E){let R=(B-y)*M+(L-g)*T;A=Math.min(A,R),C=Math.max(C,R)}a.lines.push({ax:y+M*A,az:g+T*A,bx:y+M*C,bz:g+T*C,r:x,top:b+x})}function i(f,x){let v=f.dot(x);v<0&&f.addScaledVector(x,-v)}function m(f){let x=1e9;for(let k of a.boxes)x=Math.min(x,k.bb.clampPoint(l.copy(f).applyMatrix4(k.inv),l).applyMatrix4(k.mat).distanceTo(f));for(let k of a.lines){let E=k.bx-k.ax,y=k.bz-k.az,g=Math.min(1,Math.max(0,((f.x-k.ax)*E+(f.z-k.az)*y)/(E*E+y*y||1)));x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(f.x-k.ax-g*E,f.z-k.az-g*y)-k.r),Math.max(0,f.y-k.top)))}let v=a.trunk;return v&&(x=Math.min(x,Math.hypot(Math.max(0,Math.hypot(f.x-v.x,f.z-v.z)-v.r),Math.max(0,f.y-v.top)))),x}function p(f){let x=e.position;for(let g of a.boxes){if(l.copy(x).applyMatrix4(g.inv),!g.bb.containsPoint(l))continue;let b=[l.x-g.bb.min.x,g.bb.max.x-l.x,1/0,g.bb.max.y-l.y,l.z-g.bb.min.z,g.bb.max.z-l.z],w=0;for(let r=1;r<6;r++)b[r]<b[w]&&(w=r);w===0?l.x=g.bb.min.x:w===1?l.x=g.bb.max.x:w===3?l.y=g.bb.max.y:w===4?l.z=g.bb.min.z:l.z=g.bb.max.z,x.copy(l.applyMatrix4(g.mat)),f&&(d.set(w===0?-1:w===1?1:0,w===3?1:0,w===4?-1:w===5?1:0).transformDirection(g.mat),i(f,d))}for(let g of a.lines){if(x.y>g.top)continue;let b=g.bx-g.ax,w=g.bz-g.az,r=b*b+w*w||1,S=Math.min(1,Math.max(0,((x.x-g.ax)*b+(x.z-g.az)*w)/r)),z=x.x-(g.ax+S*b),M=x.z-(g.az+S*w),T=Math.hypot(z,M);if(T<g.r){let A=g.r/Math.max(T,1e-4);x.x=g.ax+S*b+z*A,x.z=g.az+S*w+M*A,f&&T>1e-4&&i(f,d.set(z/T,0,M/T))}}let v=a.trunk;if(v&&x.y<v.top){let g=x.x-v.x,b=x.z-v.z,w=Math.hypot(g,b);if(w<v.r){let r=v.r/Math.max(w,1e-4);x.x=v.x+g*r,x.z=v.z+b*r,f&&w>1e-4&&i(f,d.set(g/w,0,b/w))}}let k=m(x);a.close=k<Ux[a.close?1:0];let E=a.close?Math.min(e.near,gl):a.was&&!a.hold?Vx:e.near;a.was=a.close,E!==e.near&&(e.near=E,e.updateProjectionMatrix());let y=Math.max(1.2,s(x.x,x.z)+a.eye);x.y<y&&(x.y=y,f&&f.y<0&&(f.y=0))}return{COLLIDE:a,solid:m,groundY:s,registerBox:u,registerLine:h,buildGroundGrid:c,collideCamera:p}}function fp({camera:e,controls:t,canvas:o,hud:n,stickEl:a,turnEl:c,collideCamera:s,fov0:l,touchFirst:d,onHeroKey:u,groundY:h=null,locked:i=()=>!1}){let m=n,p=0,f={on:!0,vel:new Q,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l,push:{f:0,r:0}};function x(){let _=new Q;e.getWorldDirection(_),f.pitch=Math.asin(Yo.clamp(_.y,-1,1)),f.yaw=Math.atan2(-_.x,-_.z),f.roll=0,f.vel.set(0,0,0),f.lookX=f.lookY=0}let v={f:0,r:0},k=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),k=!0,m.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let y=_=>{_.pointerId===f.dragId&&(f.drag=!1,document.body.classList.remove("dragging"))};o.addEventListener("pointerdown",_=>{if(!(i()||!f.on||_.button>1)&&(_.pointerType==="touch"&&E(),!f.drag)){f.drag=!0,f.dragId=_.pointerId,f.lastX=_.clientX,f.lastY=_.clientY,document.body.classList.add("dragging");try{o.setPointerCapture(_.pointerId)}catch{}}}),addEventListener("pointermove",_=>{if(i()||!f.on||!f.drag||_.pointerId!==f.dragId)return;let D=_.pointerType==="touch"?.003:.0016,F=$=>Math.max(-150,Math.min(150,$));f.lookX-=F(_.clientX-f.lastX)*D,f.lookY-=F(_.clientY-f.lastY)*D,f.lastX=_.clientX,f.lastY=_.clientY}),addEventListener("pointerup",y),addEventListener("pointercancel",y),o.addEventListener("lostpointercapture",y),o.addEventListener("contextmenu",_=>{_.preventDefault(),f.drag&&y({pointerId:f.dragId})});let g=a.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function w(_){let D=_.clientX-b.cx,F=_.clientY-b.cy,$=Math.hypot(D,F),Z=Math.min($/b.R,1),K=$>0?D/$:0,ne=$>0?F/$:0,te=Z<.12?0:(Z-.12)/.88;v.r=K*te,v.f=-ne*te,g.style.transform=`translate(${(K*Z*b.R).toFixed(1)}px, ${(ne*Z*b.R).toFixed(1)}px)`}function r(_){_&&_.pointerId!==b.id||(b.id=-1,v.f=v.r=0,a.classList.remove("live"),g.style.transform="")}a.addEventListener("pointerdown",_=>{if(i()||b.id>=0)return;E();let D=a.getBoundingClientRect();b.cx=D.left+D.width/2,b.cy=D.top+D.height/2,b.id=_.pointerId,a.classList.add("live");try{a.setPointerCapture(_.pointerId)}catch{}w(_),_.preventDefault()}),a.addEventListener("pointermove",_=>{_.pointerId===b.id&&w(_)}),a.addEventListener("pointerup",r),a.addEventListener("pointercancel",r),a.addEventListener("lostpointercapture",r),d&&E();function S(_){if(i())return;let F=_>0&&Math.abs(f.lookX)+Math.abs(f.lookY)<1e-7&&!H()?1:1-Math.exp(-_*14),$=f.lookX*F,Z=f.lookY*F;f.lookX-=$,f.lookY-=Z,f.yaw+=$,f.pitch=Yo.clamp(f.pitch+Z,-1.25,1.25);let K=f.yaw,ne=f.pitch,te=Math.cos(ne);f.push.f=(T.w?1:0)-(T.s?1:0)+v.f,f.push.r=(T.d?1:0)-(T.a?1:0)+v.r;let q=f.ground,re=q&&q.update(e.position,_),X=!!(re&&re.walk),J=X?C.set(-Math.sin(K),0,-Math.cos(K)):C.set(-Math.sin(K)*te,Math.sin(ne),-Math.cos(K)*te),I=B.set(Math.cos(K),0,-Math.sin(K)),Y=L.set(0,0,0);T.w&&Y.add(J),T.s&&Y.sub(J),T.d&&Y.add(I),T.a&&Y.sub(I),(v.f||v.r)&&Y.addScaledVector(J,v.f).addScaledVector(I,v.r);let O=Y.lengthSq()>0,j=h?h(e.position.x,e.position.z):0,N=j>.15?1-Math.min(1,Math.max(0,(e.position.y-j-6)/14)):0,P=re?re.speed:18,W=P+(Math.min(P,9)-P)*N;if(O){let ee=Y.length();Y.multiplyScalar(W*Math.min(ee,1)/ee)}let G=O?4:6;if(O&&(p+=_,p>=.65&&m.classList.add("used")),f.vel.lerp(Y,1-Math.exp(-_*G)),!O&&f.vel.lengthSq()<1e-4&&f.vel.set(0,0,0),e.position.addScaledVector(f.vel,_),X)q.constrain(e.position,f.vel,_);else{e.position.y<1.2&&(e.position.y=1.2,f.vel.y<0&&(f.vel.y=0));let ee=e.position.x-14.5,oe=e.position.z,ae=Math.hypot(ee,oe);ae>300&&(e.position.x=14.5+ee*300/ae,e.position.z=oe*300/ae)}f.roll=0,e.rotation.set(ne,K,0,"YXZ"),X||s(f.vel),t.target.copy(e.position).addScaledVector(J,60)}let z=new Set(["w","a","s","d"]);function M(_){return _ instanceof Element&&!!_.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",_=>{if(i()||_.repeat||_.isComposing||_.metaKey||_.ctrlKey||_.altKey||M(_.target))return;let D=_.key.toLowerCase();if(D==="h"){f.ground?.guiding||u();return}z.has(D)&&(T[D]=!0,m.querySelector(`[data-key="${D}"]`).classList.add("held"),_.preventDefault())}),addEventListener("keyup",_=>{let D=_.key.toLowerCase();z.has(D)&&(T[D]=!1,m.querySelector(`[data-key="${D}"]`).classList.remove("held"))});let T={w:!1,a:!1,s:!1,d:!1};function A(){for(let _ in T)T[_]=!1;m.querySelectorAll(".held").forEach(_=>_.classList.remove("held")),f.drag=!1,document.body.classList.remove("dragging"),f.lookX=f.lookY=0,f.vel.set(0,0,0),r()}addEventListener("blur",A),addEventListener("focusin",_=>{M(_.target)&&A()}),addEventListener("visibilitychange",()=>{document.hidden&&A()});let C=new Q,B=new Q,L=new Q;function R(_){if(i()||!(T.w||T.a||T.s||T.d)||(e.getWorldDirection(C),C.y=0,C.lengthSq()<1e-6))return;C.normalize(),B.set(-C.z,0,C.x);let D=Math.max(t.getDistance(),8)*.2*_;L.set(0,0,0),T.w&&L.addScaledVector(C,D),T.s&&L.addScaledVector(C,-D),T.d&&L.addScaledVector(B,D),T.a&&L.addScaledVector(B,-D),e.position.add(L),t.target.add(L);let F=t.target.x-14.5,$=t.target.z,Z=Math.hypot(F,$);if(Z>260){let K=260/Z,ne=new Q(F*(K-1),0,$*(K-1));t.target.add(ne),e.position.add(ne)}}function H(){return T.w||T.a||T.s||T.d||!!(v.f||v.r)||f.drag||f.vel.lengthSq()>1e-4||Math.abs(f.lookX)+Math.abs(f.lookY)>1e-4}return{FLY:f,MOVE:v,KEYS:T,syncFromCamera:x,fly:S,walk:R,releaseMovement:A,enableTouch:E,active:H,get touchActive(){return k}}}function up({renderer:e,q:t,touchFirst:o,dev:n,knobs:a,mirrorTarget:c,onDprChange:s,light:l=!1,hooks:d={}}){let u=o||t.get("tier")==="phone"||l;u&&(a.shadow=2048),n&&t.get("shadow")&&(a.shadow=+t.get("shadow"));let h=L=>Math.min(L,l?1:u?1.5:2),i=h(devicePixelRatio),m=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||i,i)):i,p=m(),f=u?2e6:42e5,x=L=>{let R=innerWidth*innerHeight*L*L;return R>f?L*Math.sqrt(f/R):L},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},k=1/0;function E(){e.setDrawingBufferSize(innerWidth,innerHeight,x(p)),s()}function y(L){p=L,E()}let g,b=!1;function w(){clearTimeout(g),b=!1,g=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function r(){return b?(b=!1,E(),!0):!1}function S(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{i=h(devicePixelRatio),p=Math.min(m(),k),w(),S()},{once:!0})}S();function z(L){let R=[];if(L.dpr!==void 0){if(L.dpr>=p)return null;let H=k;k=L.dpr,y(Math.min(p,k)),R.push(()=>{k=H,y(Math.min(m(),k))})}if(L.mirror){let H=c();if(!H)return null;let _=H.width;H.setSize(L.mirror,L.mirror),R.push(()=>H.setSize(_,_))}if(L.shadow){let H=a.shadow;a.shadow=Math.min(a.shadow||4096,L.shadow),R.push(()=>{a.shadow=H})}if(L.mirrorHalf){let H=a.mirrorHalf;a.mirrorHalf=!0,R.push(()=>{a.mirrorHalf=H})}if(L.shadowHold){let H=a.shadowHold;a.shadowHold=!0,R.push(()=>{a.shadowHold=H})}if(L.kuwHalf&&d.kuwHalf){let H=d.kuwHalf(!0);R.push(()=>d.kuwHalf(H))}if(L.samples!==void 0&&d.samples){let H=d.samples(L.samples);R.push(()=>d.samples(H))}if(L.bladeNear!==void 0&&d.bladeNear){let H=d.bladeNear(L.bladeNear);R.push(()=>d.bladeNear(H))}return v.applied.push(L),console.info("tier: "+JSON.stringify(L)+" (late frames)"),()=>{for(let H of R)H();v.applied.splice(v.applied.lastIndexOf(L),1),console.info("tier: back from "+JSON.stringify(L))}}let M=2e3,T=1e4;function A(L){return L.sort((R,H)=>R-H),L[Math.floor(L.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let L=[],R=0,H=performance.now(),_=D=>{let F=D-H;H=D,F>0&&F<200&&(L.push(F),R+=F),R>=M&&L.length>=30&&(v.period=Math.min(v.period,A(L)),L.length=0,R=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(_)};requestAnimationFrame(D=>{H=D,requestAnimationFrame(_)})}function C(L,R,H=20){if(L>=200||(v.dts.push(L),v.span+=L,v.span<M||v.dts.length<30))return;let _=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,A(_));let D=Math.max(1.5*v.period,H),F=0;for(let Z of _)Z>D&&F++;if(v.late=F/_.length,v.late>.2){if(v.calm=0,R-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let Z=v.step++,K=z(v.ladder[Z]);if(K){v.undo.push({i:Z,undo:K}),v.lastDown=R;break}}return}v.calm=v.late<.02?v.calm+M:0;let $=v.undo[v.undo.length-1];v.calm<T||!$||(v.ups[$.i]||0)>=2||(v.undo.pop(),$.undo(),v.step=$.i,v.ups[$.i]=(v.ups[$.i]||0)+1,v.calm=0,v.lastStepUp=R)}return{memory:u,light:l,TIER:v,get dpr(){return p},fitDpr:x,applyDpr:y,tierApply:z,tierStep:C,wholeLadder:()=>{for(let L of v.ladder)z(L);v.step=v.ladder.length},requestResize:w,resizeForFrame:r,get resizePending(){return b}}}function yl(e,t){let o=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,o)}function dp(e){let o=new Uint8Array(131072),n=30263;function a(i,m){let p=new Float32Array(i*m);for(let f=0;f<p.length;f++)n=Math.imul(n,1664525)+1013904223>>>0,p[f]=n/4294967296-.5;return(f,x)=>{let v=f*i/256,k=x*m/256,E=Math.floor(v),y=Math.floor(k),g=v-E,b=k-y,w=r=>p[r*i+E]*(1-g)+p[r*i+(E+1)%i]*g;return w(y)*(1-b)+w((y+1)%m)*b}}let c=a(256,256),s=a(108,132),l=a(36,95),d=a(21,18),u=i=>Math.min(255,Math.max(0,Math.round(127.5+255*i)));for(let i=0;i<256;i++)for(let m=0;m<256;m++){let p=2*(i*256+m),f=l(m,i);o[p]=u(.54*c(m,i)+.67*s(m,i)+.38*f),o[p+1]=u(1.08*d(m,i)+.46*f)}let h=new e.DataTexture(o,256,256,e.RGFormat);return h.wrapS=h.wrapT=e.RepeatWrapping,h.minFilter=h.magFilter=e.LinearFilter,h.needsUpdate=!0,h}function mp({renderer:e,samples:t,halfKuwahara:o=!1}){let n=new Xn(2,2,{minFilter:jn,magFilter:jn,colorSpace:Lo,samples:t});n.depthTexture=new ni(2,2),n.depthTexture.type=y1;let a=new Yr,c=new E1(-1,1,1,-1,0,1),s=new Rt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:dp(Ne)},tDiffuse:{value:n.texture},tDepth:{value:n.depthTexture},tBox:{value:null},uRes:{value:new Ae(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});a.add(new Le(new Yn(2,2),s));let l=o,d,u;function h(){let M=l?jn:gr,T={type:Kn,minFilter:M,magFilter:M,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Xn(2,2,{...T,minFilter:gr,magFilter:gr}),u=new Xn(2,2,T)}h();let i=new Rt({glslVersion:V0,uniforms:{tA:{value:null},uStep:{value:new Ae}},vertexShader:`varying vec2 vUv;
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
      }`}),m=new Rt({glslVersion:V0,uniforms:{tA:{value:null},uStep:{value:new Ae}},vertexShader:i.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),p=new Yr,f=new Yr;p.add(new Le(new Yn(2,2),i)),f.add(new Le(new Yn(2,2),m));let x=(()=>{let M=e.getContext();return!!(M.getExtension("EXT_color_buffer_float")||M.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let M=e.getPixelRatio(),T=Math.floor(innerWidth*M),A=Math.floor(innerHeight*M);n.setSize(T,A);let C=l?.5:1;d.setSize(Math.ceil(T*C),Math.ceil(A*C)),u.setSize(d.width,d.height),s.uniforms.tDepth.value=n.depthTexture,s.uniforms.uRes.value.set(T,A)}v();let k=null,E=M=>{k=M};function y(M,T,A){s.uniforms.uNear.value=T.near,s.uniforms.uFar.value=T.far,e.setRenderTarget(n),e.render(M,T);let C=k?k(n,T):n.texture;s.uniforms.tDiffuse.value=C;let B=x&&!A.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(B){let H=i.uniforms;H.tA.value=C,H.uStep.value.set(1/n.width,0),e.setRenderTarget(d),e.render(p,c),m.uniforms.tA.value=d.texture,m.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(f,c),s.uniforms.tBox.value=u.texture}let L=s.defines,R=s.uniforms.uCel.value>.001?1:0;(L.FAST!==+B||L.CEL!==R)&&(L.FAST=+B,L.CEL=R,s.needsUpdate=!0),e.setRenderTarget(null),e.render(a,c)}async function g(M,T,A=null,C=[]){let B=e.getRenderTarget(),L=M.fog;try{e.setRenderTarget(n);let R=A?e.compileAsync(b(A),T,M):e.compileAsync(M,T),H=null;try{M.fog=null,H=C.length&&e.compileAsync(b(C),T,M)}finally{M.fog=L}let _=x&&Promise.all([p,f].map(F=>e.compileAsync(F,c)));e.setRenderTarget(null),s.defines.FAST=+x;let D=e.compileAsync(a,c);await Promise.all([R,H,_,D])}finally{e.setRenderTarget(B)}}let b=M=>({traverse:T=>M.forEach(T),traverseVisible(){}});function w(M,T,A){let C=e.getRenderTarget();try{e.setRenderTarget(n),e.compile(b([M]),A,T)}finally{e.setRenderTarget(C)}}function r(M){n.samples!==M&&(n.samples=M,n.dispose())}function S(M){l!==!!M&&(l=!!M,h(),v())}return{material:s,resize:v,render:y,setDay:E,prepare:g,prepareOne:w,targets:()=>[{name:"painterly "+n.samples+"x",w:n.width,h:n.height,bpp:8*(n.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:r,setKuwaharaHalf:S,get kuwaharaHalf(){return l},get samples(){return n.samples},get target(){return n}}}function x0(e,t,o){let n=Math.max(0,Math.min(1,(o-e)/(t-e)));return n*n*(3-2*n)}function pp(e,t){let o=e?.uniforms?.uGroundBox?.value;if(!o)return 0;let n=Math.max(o.x-t.x,0,t.x-o.x-o.z),a=Math.max(o.y-t.z,0,t.z-o.y-o.w),c=Math.hypot(n,a);return c<=8?1:1-x0(8,32,c)*(1-x0(.06,.16,(t.y-.02)/c))}function hp(e,t,o,n){let a=e?.tex?.image,c=e?.uniforms?.uGroundBox?.value;if(!a?.data||!c||t.y>10||t.y<.5)return o;let{width:s,height:l,data:d}=a,u=(t.x-c.x)*s/c.z-1,h=(t.z-c.y)*l/c.w-1;if(!(u>=-.5&&h>=-.5&&u<s-1&&h<l-1))return o;let i=Math.max(0,u),m=Math.max(0,h),p=Math.floor(i),f=Math.floor(m),x=i-p,v=m-f,k=4*(p+f*s)+3,E=k+4*s,y=d[k]+(d[k+4]-d[k])*x,g=d[E]+(d[E+4]-d[E])*x,b=8-(y+(g-y)*v)*(16/255),w=x0(2.9,6.3,b)*(1-x0(5.5,10,t.y));return o+(Math.min(n?.085:.13,o)-o)*w}var Ws=class e extends Le{constructor(t,o={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new oi;let n=this,a=o.color!==void 0?new Ze(o.color):new Ze(8355711),c=o.textureWidth||512,s=o.textureHeight||512,l=o.clipBias||0,d=o.shader||e.ReflectorShader,u=o.multisample!==void 0?o.multisample:4,h=new M1,i=new Q,m=new Q,p=new Q,f=new Pe,x=new Q(0,0,-1),v=new _t,k=new Q,E=new Q,y=new _t,g=new Pe,b=new Pe,w=this.camera,r=new Xn(c,s,{samples:u,type:Kn}),S=new Pe;this.projectionInverse=S,o.soft&&(r.texture.generateMipmaps=!0,r.texture.minFilter=x1,r.depthTexture=new ni(c,s));let z=new Rt({name:d.name!==void 0?d.name:"unspecified",uniforms:S1.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});z.uniforms.tDiffuse.value=r.texture,z.uniforms.color.value=a,z.uniforms.textureMatrix.value=g,this.material=z,this.onBeforeRender=function(M,T,A){if(n.holdAll&&!n.holdDirection||(m.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(A.matrixWorld),f.extractRotation(n.matrixWorld),i.set(0,0,1),i.applyMatrix4(f),k.subVectors(m,p),k.dot(i)>0))return;if(k.reflect(i).negate(),k.add(m),f.extractRotation(A.matrixWorld),x.set(0,0,-1),x.applyMatrix4(f),x.add(p),E.subVectors(m,x),E.reflect(i).negate(),E.add(m),w.position.copy(k),n.holdAll){w.updateMatrixWorld(),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(b),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld);return}if(w.up.set(0,1,0),w.up.applyMatrix4(f),w.up.reflect(i),w.lookAt(E),w.far=A.far,w.updateMatrixWorld(),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrix.elements[8]*=-1,n.margin>1){let _=w.projectionMatrix.elements,D=n.margin;_[0]/=D,_[5]/=D,_[8]/=D,_[9]/=D}{let _=w.projectionMatrix.elements,D=_[14]/(_[10]-1),F=6e4;_[10]=-(F+D)/(F-D),_[14]=-2*F*D/(F-D)}b.copy(w.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(w.projectionMatrix),g.multiply(w.matrixWorldInverse),g.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(i,m),h.applyMatrix4(w.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=w.projectionMatrix;if(y.x=(Math.sign(v.x)+C.elements[8])/C.elements[0],y.y=(Math.sign(v.y)+C.elements[9])/C.elements[5],y.z=-1,y.w=(1+C.elements[10])/C.elements[14],v.multiplyScalar(2/v.dot(y)),C.elements[2]=v.x,C.elements[6]=v.y,C.elements[10]=v.z+1-l,C.elements[14]=v.w,n.holdTexture)return;S.copy(C).invert(),n.visible=!1;let B=M.getRenderTarget(),L=M.xr.enabled,R=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(r),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(T,w),M.xr.enabled=L,M.shadowMap.autoUpdate=R,M.setRenderTarget(B);let H=A.viewport;H!==void 0&&M.state.viewport(H),n.visible=!0},this.getRenderTarget=function(){return r},this.dispose=function(){r.dispose(),n.material.dispose()}}};Ws.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function vp(e){let t=null,o=!1,n=!1,a=!1,c=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(n=a=!1,c=0),t&&!o&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(a=n&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),a},begin(l){t||l<c||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(n=o=!0,e.beginQuery(s,t),c=l+(a?75:240)))},end(){o&&(e.endQuery(s),o=!1)}}}function xp(e,t,o,n,a=!1){return e&&o>=0&&o<(t?330:a?125:n?63:32)}function gp({renderer:e,camera:t,scene:o,memoryTier:n,time:a,shadow:c,boatWaterline:s,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:h,MIRROR_KEEP:i,LOD:m,knobs:p,applyBladeLod:f,skip:x=[],leaf:v=null,holdFrame:k=null,lods:E=null}}){let y=new Ws(new si(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:n&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});y.margin=n?1.12:1;{let R=e.getContext();!R.getExtension("EXT_color_buffer_float")&&!R.getExtension("EXT_color_buffer_half_float")&&(y.getRenderTarget().texture.type=g1)}y.rotation.x=-Math.PI/2,y.position.set(14.5,.02,0);let g=y.material;g.uniforms.uTime=a,g.uniforms.uAway={value:0},Object.assign(g.uniforms,{uShMatrix:c.matrix,uShMap:c.map,uShSize:c.size,uShOn:c.on,uShLite:c.lite}),g.uniforms.uBoatPointCount={value:0},g.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new Q)},g.uniforms.uBoatCenter={value:new Ae},s.then(R=>{$x(R).forEach((H,_)=>g.uniforms.uBoatPlanes.value[_].set(...H)),g.uniforms.uBoatCenter.value.set(...R.center),g.uniforms.uBoatPointCount.value=R.polygon.length}).catch(R=>console.error(R));let b=y.getRenderTarget(),w=vp(e.getContext()),r=-1/0;Object.assign(g.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:y.projectionInverse},uMirrorRad:{value:new Ae(1,1)},uMirrorSize:{value:new Ae(b.width,b.height)},uSoft:{value:new Ae(.008,1)}}),g.uniforms.uSun=l;let S=Array.from({length:6},()=>new _t(0,0,0,0));g.uniforms.uRip={value:S},g.uniforms.uGlitter={value:new _t(.1,1.05,.14,.78)},Object.assign(g.uniforms,{uBoatAxis:ct.axis,uBoatHeave:ct.heave,uBoatRoll:ct.roll,uBoatPitch:ct.pitch}),g.uniforms.uCamF={value:new Ae(0,-1)},g.uniforms.uVfov={value:Yo.degToRad(t.fov)},g.uniforms.uCamPitch={value:0},u&&Object.assign(g.uniforms,u.uniforms,{uBedTile:Qr.bed}),n&&(g.defines=Object.assign(g.defines||{},{CHEAP_WATER:""}));for(let R of d)g.defines=Object.assign(g.defines||{},{["WDEV_"+R.toUpperCase()]:""});y.updateMatrixWorld(!0),g.uniforms.uSeaWorldInverse={value:y.matrixWorld.clone().invert()},g.polygonOffset=!1,u&&(g.blending=u1,g.blendSrcAlpha=d1,g.blendDstAlpha=m1),g.vertexShader=`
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
    ${Au}
    ${Q1}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ws}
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
    }`;{let R=y.onBeforeRender,H=new so,_=new Pe,D=[];y.drawMirror=function(...$){if(p.noMirror)return;let Z=p.mirrorHoldMode!=="texture";y.holdAll=M&&Z,y.holdDirection=p.mirrorHoldMode==="direction",y.holdTexture=M&&!Z;let K=()=>{R.apply(this,$);let re=y.camera.projectionMatrix.elements;g.uniforms.uMirrorRad.value.set(re[0]/2,re[5]/2),g.uniforms.uMirrorSize.value.set(b.width,b.height)};if(M){(!y.holdAll||y.holdDirection)&&K();return}T.copy(t.matrixWorld),A.copy(t.projectionMatrix),r=performance.now(),E&&E.mirror(),h.value=1;let ne=c.lite.value;ne&&p.mirrorPlain!==!1&&(c.lite.value=2);let te=i.value;p.mirrorKeep===void 0&&(i.value=hp(u,t.position,te,n));let q=p.mirrorKeep===void 0?pp(u,t.position):0;f(t,i.value,m.value>=.5,p.lodRangeOff,!0,q),v&&v.mirror();for(let re of x)D.push(re.visible),re.visible=!1;try{K()}finally{h.value=0,c.lite.value=ne,i.value=te;for(let re=x.length-1;re>=0;re--)x[re].visible=D.pop();v&&v.main(),E&&E.main(),f(t,1,m.value>=.5,p.lodRangeOff)}};let F=o.onAfterShadows;o.onAfterShadows=function($,Z,K){F&&F.apply(this,arguments),!(K!==t||!y.visible)&&(_.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H.setFromProjectionMatrix(_),(!y.frustumCulled||H.intersectsObject(y))&&y.drawMirror($,Z,K))},y.onBeforeRender=function($,Z,K){K===t&&w.begin(performance.now())},y.onAfterRender=function($,Z,K){K===t&&w.end()}}y.renderOrder=1,o.add(y);let z=new Q,M=!1,T=new Pe,A=new Pe,C=()=>p.mirrorHold!==void 0&&p.mirrorHold!==null?!!p.mirrorHold:(p.mirrorHalf!==void 0?p.mirrorHalf:n)&&!p.mirrorEveryFrame&&!!(k?k():(B++&1)===1),B=0;function L(R,H,_=!1,D=null){let F=D?Math.hypot(R.position.x-D.x,R.position.z-D.z):1/0,$=_?0:Yo.smoothstep(F,3.2,6.4);H.value=y.position.y=.02+$*(Y1(g.uniforms.uTime.value)-.02),y.updateMatrixWorld(),g.uniforms.uSeaWorldInverse.value.copy(y.matrixWorld).invert(),R.updateWorldMatrix(!0,!1);let Z=T.equals(R.matrixWorld)&&A.equals(R.projectionMatrix),K=w.update(Z),ne=performance.now()-r;p.mirrorHold!=null||p.mirrorEveryFrame||p.mirrorHalf===!1?M=C()&&(p.mirrorHold!=null||Z):M=xp(Z,K,ne,n,C()),!(M&&p.mirrorHoldMode!=="texture")&&(R.getWorldDirection(z),y.material.uniforms.uCamPitch.value=Math.min(Math.max(-z.y,0),1),y.material.uniforms.uVfov.value=Yo.degToRad(R.fov),z.y=0,z.lengthSq()>1e-6&&(z.normalize(),y.material.uniforms.uCamF.value.set(z.x,z.z)))}return{mesh:y,updateCamera:L,ripples:S}}function $x({polygon:e,center:t}){return e.map(([o,n],a)=>{let[c,s]=e[(a+1)%e.length],l=Math.hypot(c-o,s-n);if(!l)return[0,0,1];let d=(s-n)/l,u=(o-c)/l;return[d,u,d*(o-t[0])+u*(n-t[1])]})}var g0=.008333333333333333,wl=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function yp(e,t,o,n){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:o,stiffening:n}}function bp(){return{remainder:0,trunk:yp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>yp(.53+.3*wl(t),.3+.12*wl(t+9),.95+.35*wl(t+3),2.2))}}function wp(e,t,o,n){let a=Math.hypot(...t),c=e.drag*a/(1+a*a/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=c*t[l]-s*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(o?.[l]||0),e.v[l]+=e.a[l]*n,e.d[l]+=e.v[l]*n}function Sp(e,t,o,n){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=g0;)wp(e.trunk,o,null,g0),e.branches.forEach((a,c)=>wp(a,n[c],e.trunk.a,g0)),e.remainder-=g0}var Fs={centers:[[28.627,9.169,-3.422],[29.807,11.739,-3.172],[30.407,10.414,-3.072],[32.167,10.289,-3.572],[31.942,8.319,-2.247],[33.517,13.904,-2.997]],radii:[[2.115,1.411,1.964],[2.037,1.334,1.479],[1.698,1.601,3.128],[1.271,1.77,2.013],[2.313,.917,1.503],[1.833,1.882,1.164]],right:[1,0,0],depth:[0,0,1]};function Mp({wind:e,collide:t}){let o={base:3,height:17,cx:24,cz:3,tmp:new Ae,bbox:null,dynamics:bp(),uTrunk:{value:new Ae},uBranch:{value:Array.from({length:6},()=>new Ae)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new Ae},uWidth:{value:12},init(d){this.bbox?this.bbox.union(d):this.bbox=d.clone(),d=this.bbox,this.base=d.min.y,this.height=d.max.y-d.min.y,this.cx=(d.min.x+d.max.x)/2,this.cz=(d.min.z+d.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(d.max.x-d.min.x,d.max.z-d.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(d){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let h=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let i=Array.from({length:6},(m,p)=>{let f=p*2.39996323;return u.at(this.cx+Math.cos(f)*this.uWidth.value*.3,this.base+this.height*(.42+p*.095),this.cz+Math.sin(f)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Sp(this.dynamics,d,h,i),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((m,p)=>m.fromArray(this.dynamics.branches[p].d))}},n={centers:{value:Fs.centers.map(d=>new Q(d[0],d[1],d[2]))},radii:{value:Fs.radii.map(d=>new Q(...d))},right:{value:new Q(...Fs.right)},depth:{value:new Q(...Fs.depth)}},a=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function c(d){if(d&&d.isCompressedTexture){d.userData.bled=!0;return}if(!d||!d.image||d.userData.bled)return;let u=performance.now(),h=d.image.width,i=d.image.height,m=document.createElement("canvas");m.width=h,m.height=i;let p=m.getContext("2d",{willReadFrequently:!0});p.drawImage(d.image,0,0);let f=p.getImageData(0,0,h,i),x=f.data,v=h*i,k=new Float32Array(v),E=0,y=0,g=0,b=0;for(let M=0;M<v;M++){let T=x[M*4],A=x[M*4+1],C=x[M*4+2],B=(Math.max(T,A,C)-Math.min(T,A,C))/255,L=Math.min(Math.max((B-.05)/.07,0),1),R=L*L*(3-2*L);k[M]=R,R>.95&&(E+=T,y+=A,g+=C,b++)}let w=E/Math.max(b,1),r=y/Math.max(b,1),S=g/Math.max(b,1),z=228;for(let M=0;M<v;M++){let T=k[M],A=M*4;if(T<.5)x[A]=w,x[A+1]=r,x[A+2]=S;else if(T<1)for(let C=0;C<3;C++)x[A+C]=Math.min(255,Math.max(0,(x[A+C]-(1-T)*z)/T));x[A+3]=Math.round(T*255)}p.putImageData(f,0,0),d.image=m,d.needsUpdate=!0,d.userData.bled=!0,console.info(`leaf atlas: ${b} leaf texels of ${v}, backdrop -> (${w|0},${r|0},${S|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:o,TREE_VOLUME:n,LEAF_CUTOUT:a,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:c,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function Ep({scene:e,oilSun:t,plasterLive:o,visibleSunOn:n,shadow:a,knobs:c}){let s=new Ho,l={base:new Q(-.84,-.242,-.485).normalize(),light:null,t:.5};{let m=new D1("#ffedd2",.55);m.castShadow=!0,m.shadow.mapSize.set(4096,4096);let p=m.shadow.camera;p.left=-To.half,p.right=To.half,p.top=To.half,p.bottom=-To.half,p.near=To.near,p.far=To.far,m.shadow.bias=-8e-5,m.shadow.normalBias=.055;let f=new Xr;f.position.set(8,2,0),s.add(f),m.target=f,s.add(m),s.add(new B1("#f4f2e8","#aeb492",.45)),l.light=m,d(.5)}function d(m){l.t=m;let p=(m-.5)*Math.PI*.85,f=l.base.clone().applyAxisAngle(new Q(0,1,0),p);t.value.copy(f).negate(),l.light.position.copy(f.multiplyScalar(-420)).add(l.light.target.position)}function u(m){o.value=m?1:0,n.value=m?1:0,m?e.add(s):e.remove(s)}function h(){if(!l.light)return;let m=c.shadow||4096;if(m!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(m,m),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let p=4096/m;l.light.shadow.bias=-8e-5*p,l.light.shadow.normalBias=.055*p}}function i(){l.light&&(l.light.shadow.map&&(a.map.value=l.light.shadow.map.texture,a.matrix.value.copy(l.light.shadow.matrix),a.size.value.copy(l.light.shadow.mapSize)),a.on.value=s.parent===e&&l.light.shadow.map?a.strength??1:0)}return{SUN:l,sunRig:s,placeSun:d,setLiveLight:u,updateShadowMapSize:h,updateShadowUniforms:i}}var y0=e=>e.userData.castIndex||e.geometry.index;function zp({renderer:e,light:t,knobs:o}){let n=e.shadowMap,a=n.render,c=e.getContext(),s=new Ho,l=new WeakSet,d=new WeakMap,u=[],h=[],i=[],m=[],p=[],f=[],x=null,v=!0,k=[],E=new Mo,y=new Q,g=new Pe,b=new Q,w=!0,r=null,S=2,z=.1,M=3;function T(q,re,X,J,I=!1){let Y=q.geometry;if(!Y||q.isInstancedMesh||q.isBatchedMesh||q.isSkinnedMesh||q.morphTargetInfluences||(!Y.boundingSphere&&Y.attributes.position?.array&&Y.computeBoundingSphere(),!Y.boundingSphere||!isFinite(Y.boundingSphere.radius)||!re.camera.isOrthographicCamera))return null;E.copy(Y.boundingSphere).applyMatrix4(q.matrixWorld);let O=re.camera,j=X*O.zoom/(O.right-O.left),N=J*O.zoom/(O.top-O.bottom),P=Y.attributes._flower_root&&Y.attributes.flowerWind?.normalized,W=P||I&&!q.customDepthMaterial?.52:S+z*E.radius,G,ee;if((P||I)&&Y.boundingBox&&!Y.boundingBox.isEmpty()){g.multiplyMatrices(re.matrix,q.matrixWorld);let me=g.elements;Y.boundingBox.getCenter(y).applyMatrix4(g),Y.boundingBox.getSize(b).multiplyScalar(.5),G=(Math.abs(me[0])*b.x+Math.abs(me[4])*b.y+Math.abs(me[8])*b.z)*X+W*j,ee=(Math.abs(me[1])*b.x+Math.abs(me[5])*b.y+Math.abs(me[9])*b.z)*J+W*N}else y.copy(E.center).applyMatrix4(re.matrix),G=(E.radius+W)*j,ee=(E.radius+W)*N;let oe=Math.max(0,Math.floor(y.x*X-G)-M),ae=Math.min(X,Math.ceil(y.x*X+G)+M),ie=Math.max(0,Math.floor(y.y*J-ee)-M),de=Math.min(J,Math.ceil(y.y*J+ee)+M);return isFinite(oe+ie+ae+de)?ae>oe&&de>ie?[oe,ie,ae,de]:[0,0,0,0]:null}let A=q=>(q[2]-q[0])*(q[3]-q[1]);function C(q,re){q[0]=Math.min(q[0],re[0]),q[1]=Math.min(q[1],re[1]),q[2]=Math.max(q[2],re[2]),q[3]=Math.max(q[3],re[3])}function B(q,re){if(!k.length)return 0;if(k.length===1)return A(k[0])/(q*re);let X=k[0].slice(),J=0;for(let I of k)C(X,I),J+=A(I);return k.length>1&&A(X)<=J&&(k.length=1,k[0]=X,J=A(X)),J/(q*re)}let L={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},R=()=>{},H=q=>!!(q.userData.shadowDynamic||q.customDepthMaterial&&!q.userData.shadowStatic||q.isSkinnedMesh||q.morphTargetInfluences||l.has(q)),_=q=>{p.push(q,q.visible,q.side,q.shadowSide,q.alphaTest,q.map,q.alphaMap)};function D(q){u.length=h.length=m.length=p.length=0;let re=t.shadow;p.push(re.mapSize.x,re.mapSize.y);for(let X of re.matrix.elements)p.push(X);q.traverseVisible(X=>{if(!X.castShadow||!(X.isMesh||X.isLine||X.isPoints))return;let J=d.get(X);if(J&&!l.has(X)&&!X.matrixWorld.equals(J.matrix)&&l.add(X),H(X)){m.push(X);return}u.push(X);let I=X.geometry;J&&J.index!==y0(X)&&h.push(X),p.push(X,I,I.drawRange.start,I.drawRange.count,X.frustumCulled,X.customDepthMaterial),Array.isArray(X.material)?X.material.forEach(_):_(X.material)}),L.staticCasters=u.length,L.dynamicCasters=m.length}let F=q=>q.isMesh&&!q.isInstancedMesh&&!q.isBatchedMesh&&!Array.isArray(q.material)&&!q.material.displacementMap&&(!q.customDepthMaterial||q.customDepthMaterial.userData.warped);function $(q,re,X){let J=null;for(let I of h){let Y=I.userData.lod,O=d.get(I).index,j=y0(I);if(!F(I)||!Y||!Y.far||!(O===Y.far&&j===Y.near||O===Y.near&&j===Y.far))return null;let N=T(I,q,re,X,!0);if(!N||!A(N))return null;J?C(J,N):J=N}return J&&A(J)<.5*re*X?J:null}let Z=()=>{if(p.length!==f.length)return!0;for(let q=0;q<p.length;q++)if(p[q]!==f[q])return!0;return!1},K=(q,re)=>{let X=new Xn(q,re,{minFilter:gr,magFilter:gr});return X.texture.name="sun.shadowCache",X},ne=(q,re)=>{let X=e.info.render,J=X.triangles,I=X.calls;q(),re.tris=X.triangles-J,re.calls=X.calls-I};return n.render=function(q,re,X){let J=o.shadowCache===!1||this.type===c1;if(J&&x&&(x.dispose(),x=null,f.length=0),J||!this.enabled||!this.autoUpdate&&!this.needsUpdate||q.length!==1||q[0]!==t)return a.call(this,q,re,X);let I=t.shadow,Y=I.mapSize.x,O=I.mapSize.y,j=e.getRenderTarget(),N=e.getActiveCubeFace(),P=e.getActiveMipmapLevel();if(I.map||(I.map=K(Y,O),I.map.texture.name=t.name+".shadowMap",I.camera.updateProjectionMatrix()),I.updateMatrices(t),(!x||x.width!==Y||x.height!==O)&&(x&&x.dispose(),x=K(Y,O),v=!0,L.reason="size"),D(re),Z()&&(v=!0,L.reason=L.reason||"casters"),v||h.length){let ie=v||o.shadowPartial===!1?null:$(I,Y,O);if(ie){let[me,be,ke,we]=ie;x.scissor.set(me,be,ke-me,we-be),x.scissorTest=!0;for(let Te of u){let Re=F(Te)&&T(Te,I,Y,O,!0);Re&&(Re[0]>=ke||Re[1]>=we||Re[2]<=me||Re[3]<=be)&&i.push(Te)}}let de=I.map;I.map=x;for(let me of m)me.castShadow=!1;for(let me of i)me.castShadow=!1;try{this.needsUpdate=!0,ne(()=>a.call(this,q,re,X),L.build)}finally{for(let me of m)me.castShadow=!0;for(let me of i)me.castShadow=!0;i.length=0,I.map=de,x.scissorTest=!1}for(let me of u){let be=d.get(me);be?(be.matrix.copy(me.matrixWorld),be.index=y0(me)):d.set(me,{matrix:me.matrixWorld.clone(),index:y0(me)})}f.length=0;for(let me of p)f.push(me);v=!1,L.builds++,L.builtAt=performance.now(),L.lastReason=L.reason||"indices",L.reason="",ie?k.push(ie):w=!0}let W=w||o.shadowPartial===!1||I.map!==r?1:B(Y,O),G=W>.5;r=I.map,L.copied=G?1:W,e.setRenderTarget(I.map);let ee=e.properties,oe=e.state;if(oe.setScissorTest(!1),oe.bindFramebuffer(c.READ_FRAMEBUFFER,ee.get(x).__webglFramebuffer),oe.bindFramebuffer(c.DRAW_FRAMEBUFFER,ee.get(I.map).__webglFramebuffer),G)c.blitFramebuffer(0,0,Y,O,0,0,Y,O,c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);else for(let ie of k)c.blitFramebuffer(ie[0],ie[1],ie[2],ie[3],ie[0],ie[1],ie[2],ie[3],c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT,c.NEAREST);oe.bindFramebuffer(c.READ_FRAMEBUFFER,null),oe.bindFramebuffer(c.DRAW_FRAMEBUFFER,null),k.length=0,w=!1;for(let ie of m){let de=T(ie,I,Y,O);if(!de){w=!0;break}A(de)&&k.push(de)}s.children=m;let ae=e.clear;e.clear=R;try{this.needsUpdate=!0,ne(()=>a.call(this,q,s,X),L.frame)}finally{e.clear=ae,s.children=[]}e.setRenderTarget(j,N,P),this.needsUpdate=!1},{stats:L,invalidate:(q="invalidate")=>{v=!0,L.reason=q},get cache(){return x}}}function kp(e,t,o){if(!o.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let n=e.projectionMatrix.elements;if(!(n[0]>0&&n[5]>0)||n[1]||n[4])return!1;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements,c=a[0]/n[0],s=a[4]/n[5];if(!(-a[8]+c*n[8]+s*n[9]>Math.abs(c)+Math.abs(s)))return!1;let d=0;for(let h of o.uBranch.value)d=Math.max(d,h.length());let u=5+2*o.uTrunk.value.length()+4*d;return a[12]>o.bbox.max.x+u}var Kx=18/36;function w0(e){return 2*Math.atan(Kx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(w0(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var bl=-.135;function Xx(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),o=Math.min(Math.max((e-1)/.6,0),1);return(bl+t*(-.2068-bl))*o}var Tp=.122,hb={w:3840,h:1600,ax:3840*(.5-bl),ay:1600*(.5+Tp)};function _p({canvas:e}){let t=new oi(w0(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),o={shift:Tp,hold:1};function n(){t.setViewOffset(innerWidth,innerHeight,Xx(innerWidth/innerHeight)*innerWidth*o.hold,-o.shift*innerHeight*o.hold,innerWidth,innerHeight)}n();let a=new Q(3,4.45,120),c=new Q(8,4.45,0);t.position.copy(a);let s=null,l=null,d={target:c.clone(),update(){s?.update()},getDistance:()=>t.position.distanceTo(d.target)};e.style.touchAction="none";let u=()=>l||=import("./OrbitControls-DF5R624B.js").then(({OrbitControls:E})=>{let y=new E(t,e);y.target=d.target,y.enableDamping=!0,y.dampingFactor=.06,y.minDistance=6,y.maxDistance=320,y.maxPolarAngle=Math.PI*.495,y.enabled=!h.on,s=y}),h=null,i=()=>{};function m(E){h=E.FLY,i=()=>E.syncFromCamera()}function p(E,y,g,b,w,r){return t.position.set(E,y,g),t.lookAt(b,w,r),i(),{eye:t.position.toArray(),yaw:h.yaw,pitch:h.pitch}}function f(E){if(h.on=E==="fly",h.on)d.update(),i(),s&&(s.enabled=!1);else{let g=new Q;t.getWorldDirection(g),d.target.copy(t.position).addScaledVector(g,60),t.rotation.z=0,t.fov=h.fov0,n(),s?(s.enabled=!0,s.update()):u().catch(b=>{l=null,console.error("the orbit camera did not load",b)})}let y=document.getElementById("c-cam");y&&y.value!==E&&(y.value=E)}function x(){s&&(s.enabled=!1),t.position.copy(a),d.target.copy(c),t.up.set(0,1,0),t.lookAt(c),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=h.fov0=w0(t.aspect),n(),t.updateProjectionMatrix(),h.on=!0,i();let E=document.getElementById("c-cam");E&&(E.value="fly")}let v=1.33;function k(){x(),t.position.lerpVectors(c,a,v),d.target.copy(c)}return{camera:t,controls:d,heroFov:w0,HORIZON:o,applyHorizon:n,HERO_POS:a,HERO_TARGET:c,DEFAULT_PULLBACK:v,LOOKAT:p,setCamMode:f,restoreHero:x,restoreDefault:k,bindFly:m}}var uo=.008333333333333333,Yx=uo*uo,Sl=Math.exp(-.7*uo),Zx=28,Ns=class{constructor({nx:t,ny:o,positions:n,pins:a}){this.nx=t,this.ny=o,this.rest=Float64Array.from(n),this.x=Float64Array.from(n),this.previous=Float64Array.from(n),this.velocity=new Float64Array(n.length),this.inv=new Float64Array(n.length/3).fill(1);for(let u of a)this.inv[u]=0;this.pins=a;let c=[];this.accumulator=0,this.time=0;let s=(u,h,i)=>{let m=Math.hypot(...[0,1,2].map(p=>n[u*3+p]-n[h*3+p]));c.push({a:u,b:h,length:m,compliance:i})};for(let u=0;u<o;u++)for(let h=0;h<t;h++){let i=u*t+h;h+1<t&&s(i,i+1,1e-8),u+1<o&&s(i,i+t,1e-8),h+1<t&&u+1<o&&(s(i,i+t+1,5e-8),s(i+1,i+t,5e-8)),h+2<t&&s(i,i+2,2e-4),u+2<o&&s(i,i+2*t,2e-4)}let l=c.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,h)=>{this.give[h*2]=this.inv[u.a],this.give[h*2+1]=this.inv[u.b],this.ends[h*2]=u.a*3,this.ends[h*2+1]=u.b*3,this.length[h]=u.length,this.alpha[h]=u.compliance/Yx,this.share[h]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[h])}),this.taut=c.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let h=a[0],i=1/0;for(let m of a){let p=Math.hypot(...[0,1,2].map(f=>n[u*3+f]-n[m*3+f]));p<i&&(i=p,h=m)}this.tetherPin[u]=h*3,this.tetherLength[u]=i*1.015}}step(t,o,n=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=uo;)this.substep(o,n),this.accumulator-=uo}substep(t,o){let{x:n,previous:a,velocity:c,inv:s,rest:l,nx:d,ny:u}=this,h=s.length;a.set(n),this.time+=uo;let i=this.time*2.6,m=this.time*4.3;for(let w=0,r=0,S=0;w<h;w++,++S===d&&(S=0,r++)){let z=w*3;if(!s[w]){n[z]=l[z],n[z+1]=l[z+1],n[z+2]=l[z+2],c[z]=c[z+1]=c[z+2]=0;continue}let M=S>0?z-3:z,T=S+1<d?z+3:z,A=r>0?z-3*d:z,C=r+1<u?z+3*d:z,B=a[T]-a[M],L=a[T+1]-a[M+1],R=a[T+2]-a[M+2],H=a[C]-a[A],_=a[C+1]-a[A+1],D=a[C+2]-a[A+2],F=L*D-R*_,$=R*H-B*D,Z=B*_-L*H,K=Math.sqrt(F*F+$*$+Z*Z)||1;F/=K,$/=K,Z/=K;let ne=t(a[z],a[z+1],a[z+2]),te=ne[0],q=ne[1],re=te-c[z],X=-c[z+1],J=q-c[z+2],I=re*F+X*$+J*Z,Y=Math.sqrt(te*te+q*q),O=Math.max(0,Math.min(1,(3.5-Y)/1.5)),j=1+3*O*O*(3-2*O),N=l[z]*.72+l[z+2]*.61,P=O*Math.min(1.3,Y*1.35)*(.72*Math.sin(i+N+l[z+1]*.65)+.28*Math.sin(m+N*1.7-l[z+1]*1.2)),W=I+P,G=Math.max(-28,Math.min(28,1.05*j*W*Math.abs(W))),ee=(.06+.18*Math.min(10,Math.sqrt(re*re+X*X+J*J)))*(1+1.8*O);c[z]=(c[z]+(G*F+ee*(re-I*F))*uo)*Sl,c[z+1]=(c[z+1]+(G*$+ee*(X-I*$)-9.81)*uo)*Sl,c[z+2]=(c[z+2]+(G*Z+ee*(J-I*Z))*uo)*Sl,n[z]+=c[z]*uo,n[z+1]+=c[z+1]*uo,n[z+2]+=c[z+2]*uo}let{ends:p,give:f,length:x,alpha:v,lambda:k,share:E,tetherPin:y,tetherLength:g}=this,b=x.length;k.fill(0);for(let w=0;w<Zx;w++){for(let r=0;r<b;r++){let S=p[r*2],z=p[r*2+1],M=n[z]-n[S],T=n[z+1]-n[S+1],A=n[z+2]-n[S+2],C=Math.sqrt(M*M+T*T+A*A)||1e-9,B=(x[r]-C-v[r]*k[r])*E[r];k[r]+=B;let L=B/C,R=f[r*2]*L,H=f[r*2+1]*L;n[S]-=R*M,n[S+1]-=R*T,n[S+2]-=R*A,n[z]+=H*M,n[z+1]+=H*T,n[z+2]+=H*A}for(let r=0;r<h;r++)if(s[r]){let S=r*3,z=y[r],M=g[r],T=n[S]-l[z],A=n[S+1]-l[z+1],C=n[S+2]-l[z+2],B=T*T+A*A+C*C;if(B>M*M){let L=M/Math.sqrt(B);n[S]=l[z]+T*L,n[S+1]=l[z+1]+A*L,n[S+2]=l[z+2]+C*L}n[S+1]<o&&(n[S+1]=o)}}for(let w=0;w<h;w++)if(s[w]){let r=w*3;c[r]=(n[r]-a[r])/uo,c[r+1]=(n[r+1]-a[r+1])/uo,c[r+2]=(n[r+2]-a[r+2])/uo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(o=>this.x[t.a*3+o]-this.x[t.b*3+o]))/t.length))}};function Rp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Qx(e)}function Qx(e){return(e.parent?e.parent.matrixWorld.clone().invert():new Pe).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new lt().setFromObject(e)}function Ap(e,t){let o=new Map,n=[],a=new Float64Array(e.length);for(let c=0;c<t.length;c+=3){let[s,l,d]=[t[c]*3,t[c+1]*3,t[c+2]*3],u=(i,m,p)=>e[i+p]-e[m+p],h=[0,1,2].map(i=>{let m=(i+1)%3,p=(i+2)%3;return u(d,l,m)*u(s,l,p)-u(d,l,p)*u(s,l,m)});for(let i of[s,l,d])for(let m=0;m<3;m++)a[i+m]+=h[m]}for(let c=0;c<a.length;c+=3){let s=1/(Math.hypot(a[c],a[c+1],a[c+2])||1);a[c]*=s,a[c+1]*=s,a[c+2]*=s}for(let c=0;c<e.length/3;c++){let s=Math.round(e[c*3]*2e4)+","+Math.round(e[c*3+1]*2e4)+","+Math.round(e[c*3+2]*2e4),l=o.get(s);if(!l){o.set(s,[[c]]);continue}let d=l.find(([u])=>a[u*3]*a[c*3]+a[u*3+1]*a[c*3+1]+a[u*3+2]*a[c*3+2]>.15);d?d.push(c):l.push([c])}for(let c of o.values())for(let s of c)s.length>1&&n.push(s.length,...s);return Int32Array.from(n)}function Lp(e,t){for(let o=0;o<t.length;o+=t[o]+1){let n=0,a=0,c=0,s=o+1+t[o];for(let d=o+1;d<s;d++){let u=t[d]*3;n+=e[u],a+=e[u+1],c+=e[u+2]}let l=1/(Math.sqrt(n*n+a*a+c*c)||1);n*=l,a*=l,c*=l;for(let d=o+1;d<s;d++){let u=t[d]*3;e[u]=n,e[u+1]=a,e[u+2]=c}}}function Jx(e){return e.garments.map(({patch:t,binding:o})=>{let n=new Int32Array(o.length),a=new Int32Array(4*n.length),c=new Float64Array(a.length),s=new Float64Array(n.length);for(let l=0;l<n.length;l++){let d=o[l];n[l]=d.id,s[l]=d.blend,a.set(d.keys,l*4),c.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:n,keys:a,weights:c,blend:s}})}var eg=1/30;function Hp(e,t,o=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(n){let a=this.bind(n);for(;!a.next().done;);},async prepare(n,a){let c=this.bind(n),s=performance.now();for(;!c.next().done;)performance.now()-s<4||(await a(),s=performance.now())},*bind(n){let a=n.geometry,c=a.attributes.position,s=Float32Array.from(c.array),l=c.count;n.updateWorldMatrix(!0,!1);for(let L=0;L<l;L++)s[L*3+1]=-c.getZ(L),s[L*3+2]=c.getY(L);let d=n.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),h=new e.Vector3(u.z,0,-u.x),i=L=>.208+.12*L*L,m=new Uint8Array(l),p=Int32Array.from({length:l},(L,R)=>R),f=L=>{for(;p[L]!==L;)p[L]=p[p[L]],L=p[L];return L},x=(L,R)=>{m[L]&&m[R]&&(p[f(L)]=f(R))},v=new Map;for(let L=0;L<l;L++){L%2048||(yield);let R=s[L*3],H=s[L*3+2];if(m[L]=Math.abs(R)<.858&&H<i(R)-.012,!m[L])continue;let _=R>.704?1:0,D=Math.round(R*1e4),F=Math.round(s[L*3+1]*1e4),$=Math.round(H*1e4),Z=Math.abs(D)<5e4&&Math.abs(F)<5e4&&Math.abs($)<5e4?(((D+5e4)*100001+(F+5e4))*100001+($+5e4))*2+_:`${D},${F},${$},${_}`;v.has(Z)?x(L,v.get(Z)):v.set(Z,L)}let k=a.index?.array||Uint32Array.from({length:l},(L,R)=>R);for(let L=0;L<k.length;L+=3)for(let R=0;R<3;R++){!R&&!(L%6144)&&(yield);let H=k[L+R],_=k[L+(R+1)%3];s[H*3]>.704==s[_*3]>.704&&x(H,_)}let E=new Map;for(let L=0;L<l;L++){if(L%4096||(yield),!m[L])continue;let R=f(L);E.has(R)||E.set(R,[]),E.get(R).push(L)}let y=[...E.values()].filter(L=>L.length>150),g=.004,b=.003,w=new Map,r=new Uint8Array(l),S=(L,R,H)=>Math.abs(L)<5e4&&Math.abs(R)<5e4&&Math.abs(H)<5e4?((L+5e4)*100001+(R+5e4))*100001+(H+5e4):`${L},${R},${H}`,z=0;for(let L=0;L<y.length;L++)for(let R of y[L]){z++%1024||(yield),r[R]=1;let H=S(Math.floor(s[R*3]/g),Math.floor(s[R*3+1]/g),Math.floor(s[R*3+2]/g));w.has(H)||w.set(H,[]),w.get(H).push({id:R,garment:L})}for(let L=0;L<l;L++)if(m[L]&&!r[L]){z++%384||(yield);let R=s[L*3],H=s[L*3+1],_=s[L*3+2],D=Math.floor(R/g),F=Math.floor(H/g),$=Math.floor(_/g),Z=-1,K=b*b;for(let ne=-1;ne<=1;ne++)for(let te=-1;te<=1;te++)for(let q=-1;q<=1;q++)for(let re of w.get(S(D+ne,F+te,$+q))||[]){let X=re.id*3,J=R-s[X],I=H-s[X+1],Y=_-s[X+2],O=J*J+I*I+Y*Y;O<K&&(K=O,Z=re.garment)}Z>=0&&y[Z].push(L)}yield,Rp(n),a.computeBoundingSphere(),n.boundingSphere=a.boundingSphere.clone(),n.boundingSphere.radius+=3,n.frustumCulled=!0;let M=new Int8Array(l).fill(-1);y.forEach((L,R)=>{for(let H of L)M[H]=R});let T=this.line=vu(a,L=>M[L]>=0);a.index&&a.setIndex(T.thin(a.index)),this.position=a.attributes.position,this.normal=a.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let A=[];for(let L of y){let R=1/0,H=-1/0,_=1/0;for(let re of L)R=Math.min(R,s[re*3]),H=Math.max(H,s[re*3]),_=Math.min(_,s[re*3+2]);let D=d.getMaxScaleOnAxis(),F=(H-R)*D,$=Math.max(5,Math.ceil(F/.09)+1),Z=Math.max(5,Math.ceil((i((R+H)/2)-_)*D/.09)+1),K=[],ne=new e.Vector3;for(let re=0;re<Z;re++)for(let X=0;X<$;X++){let J=R+(H-R)*X/($-1),I=re/(Z-1);ne.set(J,0,i(J)+(_-i(J))*I).applyMatrix4(d),K.push(...ne.toArray())}let te=new Ns({nx:$,ny:Z,positions:K,pins:[0,$-1]}),q=[];for(let re of L){z++%1024||(yield);let X=s[re*3],J=s[re*3+2],I=Math.max(0,Math.min($-1.00001,(X-R)/(H-R)*($-1))),Y=Math.max(0,Math.min(Z-1.00001,(i(X)-J)/(i(X)-_)*(Z-1))),O=Math.floor(I),j=Math.floor(Y),N=I-O,P=Y-j,W=[j*$+O,j*$+O+1,(j+1)*$+O,(j+1)*$+O+1],G=[(1-N)*(1-P),N*(1-P),(1-N)*P,N*P],ee=(i(X)-J)*D,oe=Math.min(1,Math.max(0,(ee-.03)/.09));q.push({id:re,keys:W,weights:G,blend:oe})}this.garments.push({patch:te,binding:q,normal:h}),A.push({ids:L,w:(H-R)*D,x:(R+H)/2,at:re=>[(s[re*3]-R)*D,(i(s[re*3])-s[re*3+2])*D]})}yield;let C=fu(l,A.sort((L,R)=>L.x-R.x),a.index?.array),B=A.map(L=>{let R=Math.ceil(L.w*100)+1,H=new Float64Array(R),_=new Uint16Array(R);for(let D of L.ids)if(C[D*4+1]<900){let $=Math.min(R-1,Math.floor(C[D*4]/100));H[$]+=C[D*4+2],_[$]++}return D=>{let F=D*100-.5,$=Math.floor(F),Z=K=>{for(let ne=0;ne<9;ne++)for(let te of[K-ne,K+ne])if(te>=0&&te<R&&_[te])return H[te]/_[te];return 0};return Z($)+(Z($+1)-Z($))*(F-$)}});for(let L of T.strays){let R=-1,H=null,_=.1;A.forEach((D,F)=>{let $=D.at(L),Z=Math.max(-$[0],$[0]-D.w,0);(Z<_||Z===_&&R>=0&&D.w<A[R].w)&&(_=Z,R=F,H=[Math.min(D.w,Math.max(0,$[0])),Math.max(0,$[1])])}),R>=0&&(C[L*4]=H[0]*1e4,C[L*4+1]=H[1]*1e4,C[L*4+2]=B[R](H[0]),C[L*4+3]=R+2)}a.setAttribute("aCloth",new e.BufferAttribute(C,4)),this.mesh=n,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((L,R)=>L+R.binding.length,0),"bound vertices"),o&&typeof Worker<"u"&&this.startWorker(o)},startWorker(n){let a;try{a=new Worker(n.url,{type:"module"})}catch(h){console.warn("cloth worker unavailable, solving on the main thread",h);return}let c=this.mesh.geometry,s=c.index?Int32Array.from(c.index.array):Int32Array.from({length:this.position.count},(h,i)=>i);a.onmessage=h=>{let i=h.data;if(i.type==="ready"){this.affected=i.affected,this.normal.array.set(i.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(i.type==="result"){let m=new Float32Array(i.data),p=m.length,f=this.from;if(!this.to)this.from=m.slice();else if(this.alpha===1)this.from=this.to;else{let k=this.from,E=this.to,y=this.alpha;for(let g=0;g<p;g++)k[g]+=(E[g]-k[g])*y;f=E}let x=performance.now(),v=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=m,this.alpha=0,this.blendDt=Math.max(i.dt||0,Math.min(v,.25),.001),this.buffer=f?f.buffer:null,this.inFlight=!1,this.lastMaxStretch=i.maxStretch}},a.onerror=h=>{console.warn("cloth worker failed, solving on the main thread",h.message||h),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=Jx(this),u=[s.buffer,l.buffer];for(let h of d)u.push(h.keys.buffer,h.weights.buffer,h.blend.buffer,h.ids.buffer);a.postMessage({type:"init",rest:l,index:s,garments:d,dir:n.dir,top:n.top},u),this.worker=a,this.cfg=n},step(n){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+n,eg);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+n/this.blendDt),s)return;let l=this.from,d=this.to,u=this.alpha,h=this.position.array,i=this.normal.array,m=this.affected;for(let p=0;p<m.length;p++){let f=m[p]*3,x=p*6;h[f]=l[x]+(d[x]-l[x])*u,h[f+1]=l[x+1]+(d[x+1]-l[x+1])*u,h[f+2]=l[x+2]+(d[x+2]-l[x+2])*u;let v=l[x+3]+(d[x+3]-l[x+3])*u,k=l[x+4]+(d[x+4]-l[x+4])*u,E=l[x+5]+(d[x+5]-l[x+5])*u,y=Math.sqrt(v*v+k*k+E*E)||1;i[f]=v/y,i[f+1]=k/y,i[f+2]=E/y}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let a=this.position.array,c=this.normal.array;for(let{patch:s,binding:l}of this.garments){s.step(n,t);for(let{id:d,keys:u,weights:h,blend:i}of l)for(let m=0;m<3;m++){let p=0;for(let f=0;f<4;f++)p+=(s.x[u[f]*3+m]-s.rest[u[f]*3+m])*h[f];a[d*3+m]=this.rest[d*3+m]+p*i,c[d*3+m]=this.restNormal[d*3+m]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Lp(this.normal.array,this.joined||=Ap(this.rest,this.mesh.geometry.index.array))}}}function Cp({islandTop:e,clothWorkerUrl:t,syncCloth:o,field:n=[160,80]}){let a={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new Q(.9207,.3903,0)}},c=e;function s(g,b){let w=Math.sin(g*127.1+b*311.7)*43758.5453;return w-Math.floor(w)}let l=new Float64Array(256*6).fill(NaN);function d(g,b,w){l[g]=b,l[g+1]=w,l[g+2]=s(b,w),l[g+3]=s(b+1,w),l[g+4]=s(b,w+1),l[g+5]=s(b+1,w+1)}function u(g,b){let w=((b&15)*16+(g&15))*6;return(l[w]!==g||l[w+1]!==b)&&d(w,g,b),w+2}function h(g,b){let w=Math.floor(g),r=Math.floor(b),S=g-w,z=b-r;S=S*S*(3-2*S),z=z*z*(3-2*z);let M=u(w,r),T=l[M],A=l[M+1],C=l[M+2],B=l[M+3];return(T*(1-S)+A*S)*(1-z)+(C*(1-S)+B*S)*z}let i=new Float64Array(8),m=(g,b)=>{i[g]=l[b],i[g+1]=l[b+1],i[g+2]=l[b+2],i[g+3]=l[b+3]},p=Za.toHalfFloat;function f(){let g=0,b=0;for(;g===0;)g=Math.random();for(;b===0;)b=Math.random();return Math.sqrt(-2*Math.log(g))*Math.cos(2*Math.PI*b)}let x={x:NaN,y:NaN,z:NaN},v={dir:new Ae(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(g){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*g+w*Math.sqrt(g)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*g,a.spd.value=this.U,a.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(g,b,w,r){return x.x=g,x.y=b,x.z=w,this.atPoint(x,r)},atPoint({x:g,y:b,z:w},r){let S=this.dir,z=g*S.x+w*S.y-this.adv,M=-g*S.y+w*S.x,T=h(z*.04,M*.1),A=h(z*.17+7.3,M*.24-3.1),C=.45+1*T+.35*(A-.5),B=.55+.45*Math.min(Math.max((b-c+.4)/5,0),1),L=this.U*C*B,R=(A-.5)*.45,H=Math.cos(R),_=Math.sin(R);return r.x=L*(S.x*H-S.y*_),r.y=L*(S.x*_+S.y*H),r}},k={W:n[0],H:n[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new Ae},uSize:{value:new Ae(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(g){this.box=g;let b=this.W*this.H;this.d=new Float32Array(b*2),this.v=new Float32Array(b*2),this.w0=new Float32Array(b);for(let w=0;w<this.H;w++)for(let r=0;r<this.W;r++)this.w0[w*this.W+r]=2*Math.PI*(1.15+.09*(h(r*.11,w*.13)-.5));this.data=new Uint16Array(b*4),this.tex=new ri(this.data,this.W,this.H,ei,Kn),this.tex.minFilter=this.tex.magFilter=jn,this.tex.wrapS=this.tex.wrapT=v1,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(g.min.x,g.min.z),this.uSize.value.set(g.max.x-g.min.x,g.max.z-g.min.z)},step(g){if(!this.box)return;let{W:b,H:w,d:r,v:S,w0:z,data:M}=this,T=this.uSize.value.x/b,A=this.uSize.value.y/w,C=this.uMin.value.x,B=this.uMin.value.y,L=.38,R=.7,H=.16,_=3,D=v.dir.x,F=v.dir.y,$=v.adv,Z=v.U,K=.55+.45*Math.min(Math.max((c+.4-c+.4)/5,0),1),ne=NaN,te=NaN,q=NaN,re=NaN;for(let X=0;X<w;X++){let J=B+(X+.5)*A,I=J*F,Y=J*D;for(let O=0;O<b;O++){let j=X*b+O,N=j*2,P=C+(O+.5)*T,W=P*D+I-$,G=-P*F+Y,ee=W*.04,oe=G*.1,ae=Math.floor(ee),ie=Math.floor(oe);ee-=ae,oe-=ie,ee=ee*ee*(3-2*ee),oe=oe*oe*(3-2*oe),(ae!==ne||ie!==te)&&(ne=ae,te=ie,m(0,u(ae,ie)));let de=(i[0]*(1-ee)+i[1]*ee)*(1-oe)+(i[2]*(1-ee)+i[3]*ee)*oe;ee=W*.17+7.3,oe=G*.24-3.1,ae=Math.floor(ee),ie=Math.floor(oe),ee-=ae,oe-=ie,ee=ee*ee*(3-2*ee),oe=oe*oe*(3-2*oe),(ae!==q||ie!==re)&&(q=ae,re=ie,m(4,u(ae,ie)));let me=(i[4]*(1-ee)+i[5]*ee)*(1-oe)+(i[6]*(1-ee)+i[7]*ee)*oe,be=Z*(.45+1*de+.35*(me-.5))*K,ke=(me-.5)*.45,we=Math.cos(ke),Te=Math.sin(ke),Re=be*(D*we-F*Te),Ie=be*(D*Te+F*we),We=Math.sqrt(Re*Re+Ie*Ie),Wt=z[j],pt=O>0?N-2:N,Uo=O<b-1?N+2:N,xe=X>0?N-2*b:N,Ve=X<w-1?N+2*b:N,Oe=r[pt]+r[Uo]+r[xe]+r[Ve]-4*r[N],yt=r[pt+1]+r[Uo+1]+r[xe+1]+r[Ve+1]-4*r[N+1],st=R*We*Re-Wt*Wt*r[N]-2*L*Wt*S[N]+_*Oe,ht=R*We*Ie-Wt*Wt*r[N+1]-2*L*Wt*S[N+1]+_*yt;S[N]+=st*g,S[N+1]+=ht*g,r[N]+=S[N]*g,r[N+1]+=S[N+1]*g;let Tt=Math.sqrt(r[N]*r[N]+r[N+1]*r[N+1]);Tt>H&&(r[N]*=H/Tt,r[N+1]*=H/Tt),M[j*4]=p(r[N]),M[j*4+1]=p(r[N+1]),M[j*4+2]=p(We)}}this.tex.needsUpdate=!0}},E=new Ae,y=Hp(Ne,(g,b,w)=>(v.at(g,b,w,E),[E.x,E.y]),o?null:{url:t,dir:v.dir.toArray(),top:c,state:()=>[v.U,v.adv]});return{WIND:a,Wind:v,Grass:k,Cloth:y}}function Bp({onReport:e,onEnd:t}){let o=document.getElementById("loading"),n=o&&o.querySelector(".fill"),a=o&&o.querySelector(".pct"),c=-1,s=0,l=0,d=0,u="loading",h=p=>{if(!Number.isFinite(p))return;s=Math.max(s,Math.min(1,p));let f=s===1?100:Math.min(99,Math.round(s*100));f!==c&&(c=f,o?.report?.(f),n&&(n.style.transform="scaleX("+f/100+")"),a&&(a.textContent=f+"%"),o&&o.setAttribute("aria-valuenow",String(f)))},i=p=>{Number.isFinite(p)&&(l=Math.max(l,p),h(l))},m=p=>{clearInterval(d),d=setInterval(()=>{if(s>=p-5e-4){clearInterval(d);return}h(Math.max(l,s+(p-s)*.08))},120)};return h(.02),e(p=>{if(p.type==="progress"&&p.total)i(.02+.43*Math.min(1,p.loaded/p.total));else if(p.type==="stage"){let f={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[p.stage];f&&typeof p.frac=="number"?(clearInterval(d),i(f[0]+(f[1]-f[0])*Math.min(1,p.frac))):f&&(i(f[0]),m(p.stage==="warming"?.855:f[1]))}else p.type==="ready"&&(clearInterval(d),i(1))}),addEventListener("message",p=>{p.origin!==location.origin||p.source!==window.parent||!p.data||u==="done"||p.data.isola==="progress"&&typeof p.data.f=="number"&&i(Math.min(.99,p.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var Dp=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Pp=e=>Math.atan2(Math.sin(e),Math.cos(e)),tg=1.9;function Wp({camera:e,canvas:t,FLY:o,moving:n,groundY:a,trunk:c,onChange:s,enabled:l,lens:d=()=>{}}){let u={up:1.2,ahead:.1,lean:.46,dip:.2,nod:.09,wide:{fov:48,pitch:-.035},tall:{fov:64,pitch:-.02},open:40.2,near:.12,down:-1.15,high:.75},h=(O=innerWidth/innerHeight)=>{let j=Dp((O-.5)/1.1),N=u.tall,P=u.wide,W=N.fov+(P.fov-N.fov)*j,G=2*Math.atan(Math.tan(u.open*Math.PI/180)/O)*180/Math.PI;return{fov:Math.min(W,Math.max(32,G)),pitch:N.pitch+(P.pitch-N.pitch)*j}},i=0,m=O=>{O===i&&!O||(i=O,d(O,h().fov,u.near))},p=null,f=[],x="free",v=null,k=new W1,E=new Ae;function y(O){O.updateWorldMatrix(!0,!1);let j=O.geometry;j.boundingBox||j.computeBoundingBox();let N=j.boundingBox.clone(),P=j.attributes.position,W=-1/0,G=new Q,ee=(N.max.x-N.min.x)*.2,oe=(N.min.z+N.max.z)/2;if(P&&P.array)for(let me=0;me<P.count;me++)G.fromBufferAttribute(P,me),Math.abs(G.x)<ee&&G.z>oe&&G.y>W&&(W=G.y);Number.isFinite(W)||(W=N.min.y+(N.max.y-N.min.y)*.4);let ae=O.matrixWorld.clone(),ie=new Q(0,W,oe+(N.max.z-oe)*.15).applyMatrix4(ae),de=new Q().setFromMatrixColumn(ae,2);de.y=0,de.normalize(),p={mat:ae,inv:ae.clone().invert(),bb:N,seat:ie,fwd:de}}function g(O,j=0){O.updateWorldMatrix(!0,!1);let N=O.geometry;N.boundingBox||N.computeBoundingBox();let P=N.boundingBox.clone();j&&P.expandByScalar(-j),f.push({inv:O.matrixWorld.clone().invert(),bb:P})}let b=new Q,w=new Q,r=new lt,S=new w1,z=new Q;function M(O,j,N,P,W){if(b.copy(N.origin).applyMatrix4(O),w.copy(N.direction).transformDirection(O),r.copy(j),P){let G=new Q().setFromMatrixColumn(W,0).length(),ee=new Q().setFromMatrixColumn(W,1).length(),oe=new Q().setFromMatrixColumn(W,2).length();r.min.x-=P/G,r.max.x+=P/G,r.min.y-=P/ee,r.max.y+=P/ee,r.min.z-=P/oe,r.max.z+=P/oe}return S.set(b,w),S.intersectBox(r,z)?z.applyMatrix4(O.clone().invert()).distanceTo(N.origin):1/0}function T(O,j,N){if(!p||!l())return!1;let P=t.getBoundingClientRect();E.set((O-P.left)/P.width*2-1,-((j-P.top)/P.height)*2+1),e.updateMatrixWorld(),k.setFromCamera(E,e);let W=k.ray,G=p.seat.distanceTo(W.origin),ee=P.height/2/Math.tan(e.fov*Math.PI/360),oe=Math.max(.05,(N?14:4)*G/ee),ae=M(p.inv,p.bb,W,oe,p.mat);if(!Number.isFinite(ae))return!1;for(let ie of f)if(M(ie.inv,ie.bb,W,0,null)<ae-.3)return!1;if(c()){let ie=c(),de=W.origin.x-ie.x,me=W.origin.z-ie.z,be=W.direction.x,ke=W.direction.z,we=be*be+ke*ke,Te=2*(de*be+me*ke),Re=de*de+me*me-.6*.6,Ie=Te*Te-4*we*Re;if(we>1e-9&&Ie>0){let We=(-Te-Math.sqrt(Ie))/(2*we);if(We>0&&We<ae-.3&&W.origin.y+W.direction.y*We<ie.top)return!1}}return!0}let A=(O,j,N,P=new Q)=>P.set(p.seat.x+p.fwd.x*N-p.fwd.z*O,p.seat.y+j,p.seat.z+p.fwd.z*N+p.fwd.x*O),C=()=>Math.atan2(-p.fwd.x,-p.fwd.z);function B(O,j,N=new Q){A(0,u.up+Math.sin(j)*u.nod,u.ahead,N);let P=u.lean+u.dip*Dp((-j-.15)/.75);return N.x+=Math.sin(O)*P,N.z+=Math.cos(O)*P,N}let L=()=>{let O=C(),{pitch:j}=h();return{pos:B(O,j),yaw:O,pitch:j}};function R(){let O=new Q;p.mat.decompose(new Q,new xo,O);let j=p.seat.clone().applyMatrix4(p.inv),N=A(0,0,(p.bb.max.z-j.z)*O.z+tg+.35),P=c();if(P){let W=N.x-P.x,G=N.z-P.z,ee=Math.hypot(W,G);if(ee<P.r+.2){let oe=(P.r+.2)/Math.max(ee,.001);N.x=P.x+W*oe,N.z=P.z+G*oe}}return N.y=Math.max(1.2,a(N.x,N.z)+1.8),{pos:N,yaw:o.yaw,pitch:Math.max(-.1,Math.min(.2,o.pitch))}}let H=O=>(O=Math.pow(O,.85),O*O*O*(O*(6*O-15)+10));function _(O){let j=0;for(let oe=1;oe<O.length;oe++)j+=Math.hypot(O[oe].x-O[oe-1].x,O[oe].z-O[oe-1].z);let N=Math.min(600,Math.max(8,Math.ceil(j/.08))),P=j/N,W=[O[0]],G=1,ee=0;for(let oe=1;oe<N;oe++){let ae=O[G-1],ie=O[G],de=Math.hypot(ie.x-ae.x,ie.z-ae.z);for(;oe*P-ee>de&&G<O.length-1;)ee+=de,G++,ae=ie,ie=O[G],de=Math.hypot(ie.x-ae.x,ie.z-ae.z);let me=(oe*P-ee)/(de||1);W.push({x:ae.x+(ie.x-ae.x)*me,z:ae.z+(ie.z-ae.z)*me})}if(W.push(O.at(-1)),O.length>2)for(let oe=Math.ceil(2*(.4/P)**2)+6;oe--;){let ae=W[0];for(let ie=1;ie<N;ie++){let de=W[ie];W[ie]={x:de.x*.5+(ae.x+W[ie+1].x)*.25,z:de.z*.5+(ae.z+W[ie+1].z)*.25},ae=de}}return{p:W,L:j}}let D=.8,F=new Q;function $(O,j,N,P,W=Pp(j.yaw-o.yaw)){let G=(P==="seated"?o.vel:F).clone().setY(0).clampLength(0,3);F.set(0,0,0),v={lens:i,T:N,from:{y:e.position.y,yaw:o.yaw,pitch:o.pitch},turn:W,end:j,way:N?_([{x:e.position.x,z:e.position.z},...O,{x:j.pos.x,z:j.pos.z}]):null,coast:G,t:0,next:P}}function Z(O){let j=O.x-p.seat.x,N=O.z-p.seat.z,P=p.fwd,W=-j*P.z+N*P.x,G=j*P.x+N*P.z,ee=c(),oe=W<0?-1:1,ae=[];if(G<.9&&!(Math.abs(W)<1.2&&G>.2)){if(ee){let ie=A(oe*2.1,0,-.3),de=ie.x-O.x,me=ie.z-O.z,be=Math.min(1,Math.max(0,((ee.x-O.x)*de+(ee.z-O.z)*me)/(de*de+me*me||1)));Math.hypot(O.x+de*be-ee.x,O.z+me*be-ee.z)<1.1&&(oe=-oe)}(Math.abs(W)<1.6||G<-.6)&&ae.push(A(oe*2.15,0,-.3)),ae.push(A(oe*1.35,0,.95))}else G>1.1&&ae.push(A(Math.max(-.5,Math.min(.5,W)),0,.9));return{list:ae,way:oe}}function K(){let{list:O,way:j}=Z(e.position),N=L(),P=Pp(N.yaw-o.yaw);Math.abs(P)>2.6&&P*j>0&&(P-=j*2*Math.PI);let W=0,G=e.position;for(let ee of[...O,N.pos])W+=Math.hypot(ee.x-G.x,ee.z-G.z),G=ee;$(O,N,Math.min(7.2,Math.max(2.9,1.6+.85*Math.pow(W,.62),2.2+.75*Math.abs(P))),"seated",P)}function ne(O){!p||x==="in"||x==="seated"||(x="in",s(!0),O?($([],L(),0,"seated"),q(0)):K())}function te(){if(x!=="seated"&&x!=="in")return;let O=x==="seated"||e.position.distanceTo(p.seat)<1.6,j=R(),N=O?[]:Z(e.position).list;$(N,j,O?1.7:2.2,"free"),x="out",s(!1)}function q(O){if(x!=="free"){if((x==="seated"||x==="in")&&n()&&te(),o.vel.set(0,0,0),v){let j=v;j.t=Math.min(j.T,j.t+O);let N=j.T>0?j.t/j.T:1,P=H(N),{from:W,end:G}=j;if(N<1){let{p:ee}=j.way,oe=j.t<D?j.t*(1-j.t/D)**3:0,ae=P*(ee.length-1),ie=Math.min(ee.length-2,Math.floor(ae)),de=ae-ie;F.copy(e.position),e.position.set(ee[ie].x+(ee[ie+1].x-ee[ie].x)*de+j.coast.x*oe,W.y+(G.pos.y-W.y)*P,ee[ie].z+(ee[ie+1].z-ee[ie].z)*de+j.coast.z*oe),O>0&&F.subVectors(e.position,F).divideScalar(O),o.yaw=W.yaw+j.turn*P,o.pitch=W.pitch+(G.pitch-W.pitch)*P}else e.position.copy(G.pos),o.yaw=W.yaw+j.turn,o.pitch=G.pitch,F.set(0,0,0);o.lookX=o.lookY=0,m(j.lens+((j.next==="seated"?1:0)-j.lens)*P),e.rotation.set(o.pitch,o.yaw,0,"YXZ"),j.t>=j.T&&(x=j.next,v=null);return}x==="seated"&&(m(1),o.pitch=Math.max(u.down,Math.min(u.high,o.pitch)),B(o.yaw,o.pitch,e.position),e.rotation.set(o.pitch,o.yaw,0,"YXZ"))}}let re=null,X=0,J=0,I=!1;t.addEventListener("pointerdown",O=>{O.isPrimary&&O.button===0&&(re={id:O.pointerId,x:O.clientX,y:O.clientY,t:performance.now()})}),addEventListener("pointerup",O=>{let j=re;if(re=null,!j||O.pointerId!==j.id)return;let N=O.pointerType!=="mouse",P=N?12:6;Math.hypot(O.clientX-j.x,O.clientY-j.y)>P||performance.now()-j.t>600||x==="free"&&T(O.clientX,O.clientY,N)&&ne(!1)}),t.addEventListener("pointermove",O=>{if(O.pointerType!=="mouse"||O.buttons){I&&Y(!1);return}let j=O.clientX,N=O.clientY,P=()=>{X=performance.now(),Y(x==="free"&&T(j,N,!1))};clearTimeout(J),performance.now()-X>60?P():J=setTimeout(P,60)}),t.addEventListener("pointerleave",()=>Y(!1));function Y(O){O!==I&&(I=O,document.body.classList.toggle("over-bench",O))}return{addBench:y,addOccluder:g,tick:q,sit:ne,stand:te,pose:L,headAt:B,holds:()=>x!=="free",release(){x!=="free"&&(x="free",v=null,m(0),s(!1))},refit(){i&&d(i,h().fov,u.near)},lens:h,get state(){return x},ready:()=>!!p&&l(),far:O=>p?Math.hypot(O.x-p.seat.x,O.z-p.seat.z):1/0,get info(){return p&&{seat:p.seat.toArray(),fwd:p.fwd.toArray(),ground:a(p.seat.x,p.seat.z)}},LOOK:u}}function Fp(e,t){let o=e.matrixWorld.clone().invert(),n=new Pe,a=mi(o),c=new so,s=new lt,l=new Q,d=new Q,u=[],h=new WeakMap;function i(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),n.multiplyMatrices(o,v.matrixWorld),l.setFromMatrixPosition(n);let k=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!k||l.y<.2||l.y>3.2)return 0;let E=t.z[k>0?1:0];if(Math.abs(l.z-E)>5)return 0;n.multiply(v.projectionMatrixInverse);for(let y=0;y<4;y++)if(d.set(y&1?1:-1,y&2?1:-1,-1).applyMatrix4(n),(d.z-E)*k<.1||(d.sub(l),d.z*k>=0)||(d.multiplyScalar((E-.4*k-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return k}function m(v){v?.visible&&(v.visible=!1,u.push(v))}function p(v,k){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let E=h.get(v);E||(v.updateWorldMatrix(!0,!1),E=v.geometry.boundingBox.clone().applyMatrix4(n.multiplyMatrices(o,v.matrixWorld)),h.set(v,E)),(k>0?E.max.z<t.z[1]-1.5:E.min.z>t.z[0]+1.5)&&m(v)}function f(v,k,E,y,g){let b=i(v);if(b){if(m(k),g){n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),c.setFromProjectionMatrix(n);let w=t.z[b>0?1:0],r=(S,z)=>{!S.visible||!S.geometry.boundingBox||(s.copy(a.local(S,z)),b>0?s.min.z=Math.max(s.min.z,w-.45):s.max.z=Math.min(s.max.z,w+.45),(s.isEmpty()||!c.intersectsBox(s))&&a.omit(S))};for(let{mesh:S,drift:z}of g)r(S,z);for(let S of E)r(S.mesh,1.05);for(let S of y)for(let z of S.meshes)r(z,1.05);return}for(let w of E)p(w.mesh,b);for(let w of y)for(let r of w.meshes)p(r,b)}}function x(){for(a.end();u.length;)u.pop().visible=!0}return{covered:i,begin:f,end:x}}function Np({world:e,camera:t,FLY:o,CTL:n,HORIZON:a,applyHorizon:c,doorButton:s,dev:l=!1}){let d={position:t.position.clone(),turn:t.quaternion.clone()},u=()=>new Promise(z=>{let M=setTimeout(z,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(M),z()},0))}),h=null,i=null,m=null,p=null,f=!1,x=!1,v=null,k=0,E=0,y=!1,g=document.createElement("style");g.textContent=".brush-in :is(.seat-chip, #fps, #hud, #turn) { display: none !important; }";let b=z=>{z.key==="Escape"&&f&&(z.stopImmediatePropagation(),z.preventDefault(),w.leave())},w={load:()=>import("./brush-7Z5TC66F.js"),onLeave:null,get ready(){return!!i},get active(){return f},get busy(){return f&&(x||i.shown<1||!!m?.twin.busy)},get held(){return f&&x},get world(){return i},get other(){return m},want(){let z=k;return h||=(async()=>{let[M,T]=await Promise.all([w.load(),e()]);p=M,y=!!T.touch;let A=await M.createBrush(T,u);return await A.prepare(),z!==k?(A.dispose(),!1):(A.room&&(m=M.createOtherSide({house:T.house,painted:A,camera:t,renderer:T.renderer,FLY:o,touch:y,onHome:()=>S()})),i=A,!0)})().catch(M=>(console.warn("the painted island stays shut",M),l&&(window.BRUSH_ERR=String(M?.stack||M)),z===k&&(h=null),!1))},enter(z={}){return i?r(z):w.want().then(M=>M&&r(z))},leave(){!f||x||m?.twin.busy||(x=!0,i.close(),s().hide(),n.releaseMovement())},forget(){return f?!1:(k++,i?.dispose(),i=m=null,h=null,!0)},draw(z){let M=E?Math.min(.1,(z-E)/1e3):0;E=z,i.draw(z),x?i.shown<=0&&S():m?.twin.busy&&m.twin.after(M)}};function r({onGone:z=null,at:M=null,eye:T,look:A}){if(f)return!1;if(i.under(!!z),v=z,g.isConnected||document.head.append(g),d.scroll=document.body.classList.contains("scroll-in"),document.body.classList.remove("scroll-in"),document.body.classList.add("brush-in"),Object.assign(d,{yaw:o.yaw,pitch:o.pitch,ground:o.ground,on:o.on,hold:a.hold,near:t.near,fov:t.fov}),d.position.copy(t.position),d.turn.copy(t.quaternion),n.releaseMovement(),o.on=!0,a.hold=1,t.fov=o.fov0,m?.pen(!0),E=0,m&&M&&!T)t.near=.08,c(),o.ground=m.walk,m.twin.step(M,window.SCROLL?.doors[1]?.through);else{let C=p.arrival(t.aspect);o.ground=m?.walk||null,t.near=1.5,c(),t.position.set(...T||C.eye),t.lookAt(...A||C.look),n.syncFromCamera()}return i.shown=0,i.open(),x=!1,f=!0,s().hide(),addEventListener("keydown",b,!0),!0}function S(){let z=v?i.veil():null,M=v;v=null,i.under(!1),f=x=!1,removeEventListener("keydown",b,!0),document.body.classList.remove("brush-in","scroll-in"),d.scroll&&document.body.classList.add("scroll-in"),n.releaseMovement(),m?.pen(!1),m?.twin.rest(),m?.walk.shut(),s().hide(),o.on=d.on,o.ground=d.ground,a.hold=d.hold,t.near=d.near,t.fov=d.fov,c(),t.position.copy(d.position),o.yaw=d.yaw,o.pitch=d.pitch,t.quaternion.copy(d.turn),t.updateMatrixWorld(),M?.({veil:z}),w.onLeave?.()}return w}var og="6.0.21",ng="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Op(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Up=typeof window>"u";function rg(e,t){if(!t)return;let o=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),n=/Version\/(\d+)/.exec(e),a=o?parseInt(o[1],10):void 0,c=n?parseInt(n[1],10):void 0;return a!==void 0&&c!==void 0?a>=7&&c>a?c:a:a??c}var In=(()=>{if(Up)return;let{userAgent:e,platform:t,maxTouchPoints:o}=window.navigator,n=/(iphone|ipod|ipad)/i.test(e),a=t==="iPad"||t==="MacIntel"&&o>0,c=/android/i.test(e),s=rg(e,n||a);return{isIpad:a,isMobile:c||n||a,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),Ip=34962;function ag(e,t,o){if(!o)return[t];let n="801621810",a="8016218135",c="80162181161",s=In?.isIpad?[["a7",c,12],["a8",a,15],["a8x",a,15],["a9",a,15],["a9x",a,15],["a10",a,15],["a10x",a,15],["a12",n,15],["a12x",n,15],["a12z",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["m1",n,15],["m2",n,15],["m3",n,15],["m4",n,15],["m5",n,15]]:[["a7",c,12],["a8",a,12],["a9",a,15],["a10",a,15],["a11",n,15],["a12",n,15],["a13",n,15],["a14",n,15],["a15",n,15],["a16",n,15],["a17 pro",n,15],["a18",n,15],["a18 pro",n,15],["a19",n,15],["a19 pro",n,15]];if(!(In?.iOSVersion!==void 0&&In.iOSVersion>=14)){let l=lg(e);if(l==="80162181255")s=s.filter(([,,d])=>d>=14);else{let d=s.filter(([,u])=>u===l);d.length&&(s=d)}}return s=cg(s,In?.iOSVersion,!!In?.isIpad),s.map(([l])=>`apple ${l} gpu`)}var sg=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ig(e,t){let o=sg.findLast(n=>e>=n.minIOS);return o?t?o.ipad:o.iphone:0}function cg(e,t,o){if(!t)return e;let n=ig(t,o);return n?e.filter(([a])=>{if(a.startsWith("m"))return!0;let c=/^a(\d+)/.exec(a);return c?parseInt(c[1],10)>=n:!0}):e}function lg(e){let t=e.createShader(35633),o=e.createShader(35632),n=e.createProgram();if(!(o&&t&&n))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(o),e.attachShader(n,t),e.attachShader(n,o),e.linkProgram(n),e.detachShader(n,t),e.detachShader(n,o),e.deleteShader(t),e.deleteShader(o),e.useProgram(n);let a=e.createBuffer();e.bindBuffer(Ip,a),e.bufferData(Ip,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let c=e.getAttribLocation(n,"aPosition");e.vertexAttribPointer(c,3,5126,!1,0,0),e.enableVertexAttribArray(c),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(n),e.deleteBuffer(a),s.join("")}function fg(e,t,o){return t==="apple gpu"?ag(e,t,o):[t]}function Os(e){"@babel/helpers - typeof";return Os=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Os(e)}function ug(e,t){if(Os(e)!="object"||!e)return e;var o=e[Symbol.toPrimitive];if(o!==void 0){var n=o.call(e,t||"default");if(Os(n)!="object")return n;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function dg(e){var t=ug(e,"string");return Os(t)=="symbol"?t:t+""}function mg(e,t,o){return(t=dg(t))in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}var qp=class extends Error{constructor(...e){super(...e),mg(this,"name","OutdatedBenchmarksError")}};function pg(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Ml=[],Gp=[];function hg(e,t){if(e===t)return 0;let o=e;e.length>t.length&&(e=t,t=o);let n=e.length,a=t.length;for(;n>0&&e.charCodeAt(n-1)===t.charCodeAt(a-1);)n--,a--;let c=0;for(;c<n&&e.charCodeAt(c)===t.charCodeAt(c);)c++;if(n-=c,a-=c,n===0)return a;let s,l=0,d,u,h=0,i=0;for(;h<n;)Gp[h]=e.charCodeAt(c+h),Ml[h]=++h;for(;i<a;)for(s=t.charCodeAt(c+i),d=i++,l=i,h=0;h<n;h++)u=s===Gp[h]?d:d+1,d=Ml[h],l=Ml[h]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function vg(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,o,n)=>o===0||t!==n[o-1]).join(" ")}function xg(e,t=!1){let o={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete o.powerPreference,window.document.createElement("canvas").getContext("webgl",o)??void 0}function gg(e){return e!=null}var $p=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:o={},glContext:n,failIfMajorPerformanceCaveat:a=!1,benchmarksURL:c=`https://unpkg.com/@pmndrs/detect-gpu@${og}/dist/benchmarks`}={})=>{let s={},l=!1;if(Up)return{tier:0,type:"SSR"};let{isIpad:d=!!In?.isIpad,isMobile:u=!!In?.isMobile,screenSize:h=window.screen,loadBenchmarks:i=async w=>{let[r,...S]=await fetch(`${c}/${w}`).then(z=>z.json());if(parseInt(r.split(".")[0],10)<4)throw new qp("Detect GPU benchmark data is out of date. Please update to version 4x");return S}}=o,{renderer:m}=o,p=w=>{let r=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let S of r)if(w.includes(S))return S};async function f(w){let r=p(w);if(!r)return;let S=`${u?"m":"d"}-${r}${d?"-ipad":""}.json`,z=s[S]=s[S]??i(S),M;try{M=await z}catch(K){if(K instanceof qp)throw K;l=!0;return}let T=pg(w),A=M.filter(([,K])=>K===T);A.length||(A=M.filter(([K])=>K.includes(w)));let C=A.length;if(C===0)return;let B=vg(w),[L,,,,R]=C>1?A.map(K=>[K,hg(B,K[2])]).sort(([,K],[,ne])=>K-ne)[0][0]:A[0],H=Number.MAX_VALUE,_,{devicePixelRatio:D}=window,F=h.width*D*h.height*D;for(let K of R){let[ne,te]=K,q=ne*te,re=Math.abs(F-q);re<H&&(H=re,_=K)}if(!_)return;let[,,$,Z]=_;return[H,$,L,Z]}let x=(w,r,S,z,M)=>({device:M,fps:z,gpu:S,isMobile:u,tier:w,type:r}),v,k="";if(m)m=Op(m),v=[m];else{let w=n||xg(In?.isSafari12,a);if(!w)return x(0,"WEBGL_UNSUPPORTED");let r=In?.isFirefox?null:w.getExtension("WEBGL_debug_renderer_info");if(m=r?w.getParameter(r.UNMASKED_RENDERER_WEBGL):w.getParameter(w.RENDERER),!m)return x(1,"FALLBACK");k=m,m=Op(m),v=fg(w,m,u)}if(!u&&m==="apple gpu")return x(Vp(60,t),"BENCHMARK","apple m-series",60);let E=(await Promise.all(v.map(f))).filter(gg).sort(([w=Number.MAX_VALUE,r],[S=Number.MAX_VALUE,z])=>w===S?r-z:w-S);if(!E.length){let w=m.replace(/,/g,""),r=ng.find(S=>w.includes(S));return r?x(0,"BLOCKLISTED",r):l?x(1,"BENCHMARK_FETCH_FAILED",`${m} (${k})`):x(1,"FALLBACK",`${m} (${k})`)}let[,y,g,b]=E[0];return y===-1?x(0,"BLOCKLISTED",g,y,b):x(Vp(y,u?e:t),"BENCHMARK",g,y,b)};function Vp(e,t){for(let o=t.length-1;o>=0;o--)if(e>=t[o])return o;return 0}var El=5e4,jp=e=>e.isInterleavedBufferAttribute?e.data:e,zl=e=>{let t=e.getWorldScale(new Q);return Math.max(t.x,t.y,t.z)||1};function Kp(e,t){let o=new Set;for(let a of t){for(let c of Object.values(a.geometry.attributes))o.add(jp(c));a.geometry.index&&o.add(a.geometry.index)}let n=[];return e.traverse(a=>{a.isMesh&&a.geometry&&Object.values(a.geometry.attributes).some(c=>o.has(jp(c)))&&n.push(a)}),n}function Xp(e,t,{workerUrl:o,ratio:n=.2,error:a=.03,far:c=null,farOnly:s=[],keep:l=new Set}){return new Promise((d,u)=>{let h;try{h=new Worker(o,{type:"module"})}catch(v){u(v);return}let i=[],m=performance.now(),p=0,f=(v,k,E,y)=>{let g=v.geometry,b=g.index,w=g.attributes.position;if(!b||!b.array||!w||g.groups.length)return;let r=w.count,S=new Float32Array(r*3);for(let M=0;M<r;M++)S[M*3]=w.getX(M),S[M*3+1]=w.getY(M),S[M*3+2]=w.getZ(M);let z=new Uint32Array(b.array);i.push({id:p,o:v,level:k,before:z.length/3,n:r}),h.postMessage({id:p++,index:z,positions:S,target:Math.max(3,Math.floor(z.length*E/3)*3),error:y/zl(v),lock:k==="near"},[z.buffer,S.buffer])};for(let v of e)f(v,"near",v.userData.lightenRatio||n,v.userData.lightenError||a),c&&f(v,"far",c.ratio,c.error);if(c)for(let v of s)f(v,"far",c.ratio,c.error);if(!i.length){h.terminate(),d([]);return}let x=new Map;h.onerror=v=>{h.terminate(),u(v.error||new Error(v.message))},h.onmessage=({data:{id:v,index:k}})=>{if(x.set(v,k),x.size<i.length)return;h.terminate();for(let g of t)g.geometry.dispose();let E=new Map;for(let g of i){let b=x.get(g.id),w=new Se(g.n<=65536?new Uint16Array(b):b,1),r=g.o.userData.lod||(g.o.userData.lod={near:g.o.geometry.index,far:null,on:"near"});g.level==="near"?(g.o.geometry.setIndex(w),r.near=w):r.far=w;let S=E.get(g.o)||E.set(g.o,[g.o.name,g.before,g.before,g.before]).get(g.o);S[g.level==="near"?2:3]=b.length/3}for(let g of t)l.has(g.geometry)||ra(g,new Set);let y=[...E.values()];y.forEach(g=>g.push(Math.round(performance.now()-m))),d(y)}})}function Yp(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry.attributes.position,n=o.count,a=new Float32Array(n*3);for(let c=0;c<n;c++)a[c*3]=o.getX(c),a[c*3+1]=o.getY(c),a[c*3+2]=o.getZ(c);return{o:t,positions:a,index:new Uint32Array(t.geometry.index.array),n,scale:zl(t)}})}function Zp(e,{workerUrl:t,ratio:o=.04,error:n=.4,fine:a=null}){return new Promise((c,s)=>{let l;try{l=new Worker(t,{type:"module"})}catch(m){s(m);return}let d=performance.now(),u=new Map,h=[];for(let m of e)if(m.before=m.index.length/3,h.push({j:m,ratio:o,error:n}),a)for(let p of a.errors)h.push({j:m,ratio:0,error:p,fine:!0});let i=h.length;if(!i){l.terminate(),c([]);return}l.onerror=m=>{l.terminate(),s(m.error||new Error(m.message))},l.onmessage=({data:{id:m,index:p}})=>{let{j:f,error:x,fine:v}=h[m],k=new Se(f.n<=65536?new Uint16Array(p):p,1),E=u.get(f)||u.set(f,[f.o.name,f.before,0]).get(f),y=f.o.userData.lod||(f.o.userData.lod={near:f.o.geometry.index,far:null,on:"near"});if(v?((E.fine||={})[x]=p.length/3,p.length<y.near.count/2&&((y.fine||=[]).push({error:x,index:k}),y.fine.sort((g,b)=>g.error-b.error))):(y.far=k,E[2]=p.length/3),--i===0){if(l.terminate(),a)for(let{o:b}of e){let{near:w,fine:r}=b.userData.lod;r&&wg(b,a.moving.includes(b)?r.at(-1).index:w)}let g=[...u.values()];g.forEach(b=>b.push(Math.round(performance.now()-d))),c(g)}},h.forEach(({j:m,ratio:p,error:f},x)=>{let v=h[x+1]?.j!==m,k=v?m.index:m.index.slice(),E=v?m.positions:m.positions.slice();l.postMessage({id:x,index:k,positions:E,target:Math.max(3,Math.floor(m.before*p)*3),error:f/m.scale,lock:!1},[k.buffer,E.buffer]),v&&(m.index=m.positions=null)})})}var yg=e=>{let t=e.getWorldScale(new Q),o=Math.max(t.x,t.y,t.z);return o/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(n=>n/o)};function kl(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let o=t.geometry,n=o.attributes.position.count,a=c=>{let s=new Float32Array(n*c.itemSize);for(let l=0,d=0;l<n;l++)for(let u=0;u<c.itemSize;u++)s[d++]=c.getComponent(l,u);return s};return{o:t,n,index:new Uint32Array((t.userData.lod?.near||o.index).array),positions:a(o.attributes.position),scale:zl(t),stretch:yg(t),attributes:Object.keys(o.attributes).filter(c=>c!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(c)).map(c=>({name:c,size:o.attributes[c].itemSize,array:a(o.attributes[c])}))}})}function Tl(e,t=3e3,o=()=>!1){let n=new Map,a=[];e.traverse(s=>{s.isMesh&&n.set(s.geometry,(n.get(s.geometry)||0)+1)});let c=s=>{for(;s;s=s.parent)if(s.userData.graded)return!0;return!1};return e.traverse(s=>{let l=s.geometry;!s.isMesh||!s.frustumCulled||/grass/.test(s.name)||s.isSkinnedMesh||s.isInstancedMesh||s.isBatchedMesh||l.isInstancedBufferGeometry||Array.isArray(s.material)||!l.index||(s.userData.lod?.near||l.index).count<t*3||l.groups.length||l.morphAttributes.position||l.drawRange.start||l.drawRange.count!==1/0||s.onBeforeRender!==Xr.prototype.onBeforeRender||n.get(l)>1||l.userData.dynamic||s.userData.dynamic||s.userData.lod?.fine||Object.values(l.attributes).some(d=>d.isInstancedBufferAttribute||d.usage===ti)||c(s)||o(s)||a.push(s)}),a}function Qp(e,{workerUrl:t,errors:o=[.003,.006,.01,.02],each:n=()=>{}}){return new Promise((a,c)=>{if(!e.length){a([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(i){c(i);return}let l=[],d=performance.now(),u=0,h=()=>{let{o:i,index:m,positions:p,attributes:f,scale:x,stretch:v}=e[u];s.postMessage({mesh:{index:m,positions:p,attributes:f,scale:x,stretch:v,errors:o,keep:i.userData.keepThin??.5}})};s.onerror=i=>{s.terminate(),c(i.error||new Error(i.message))},s.onmessage=({data:i})=>{let m=e[u],p=m.o.userData.lod||={near:m.o.geometry.index,far:null,on:"near"},f=p.near.count,x=[m.o.name,m.index.length/3,f/3];i.forEach((v,k)=>{v.length>f/1.5||(f=v.length,x.push(f/3),(p.fine||=[]).push({error:o[k],index:new Se(m.n<=65536?new Uint16Array(v):v,1)}))}),l.push(x),n(m),m.index=m.positions=m.attributes=null,++u<e.length?h():(s.terminate(),l.ms=Math.round(performance.now()-d),a(l))},h()})}function wg(e,t){let o=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{o=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{o&&e.geometry.setIndex(o),o=null}}function Wr({at:e=80,back:t=65}){let o=[],n=new Q,a=new Q;function c(m){m.geometry.boundingSphere||m.geometry.computeBoundingSphere(),o.push(m)}let s=!1;function l(m){s=!1;for(let p of o){let f=p.userData.lod;if(!f||!f.far)continue;n.copy(p.geometry.boundingSphere.center).applyMatrix4(p.matrixWorld),p.getWorldScale(a);let x=n.distanceTo(m.position)-p.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z);f.on==="near"&&x>e?(p.geometry.setIndex(f.far),f.on="far",s=!0):f.on==="far"&&x<t&&(p.geometry.setIndex(f.near),f.on="near",s=!0)}}function d(m){return l(m),s}function u(){for(let m of o){let p=m.userData.lod;p&&p.far&&p.on==="near"&&m.geometry.setIndex(p.far)}}function h(){for(let m of o){let p=m.userData.lod;if(p&&p.far&&p.on==="near"){let f=p.drawn||p.near;m.geometry.index!==f&&m.geometry.setIndex(f)}}}function i(m,p,f=1/3){for(let x of o){let v=x.userData.lod;if(!v.fine)continue;n.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(a);let k=n.distanceTo(m.position)-x.geometry.boundingSphere.radius*Math.max(a.x,a.y,a.z),E=v.on==="far"?v.far:v.near;for(let{error:y,index:g}of v.fine)g.count<E.count&&k>(v.drawn===g?.9:1)*y*p/f&&(E=g);v.drawn=E,x.geometry.index!==E&&x.geometry.setIndex(E)}}return{add:c,update:d,meshes:o,mirror:u,main:h,eye:i}}var $n=typeof WebAssembly=="object"&&$0.supported,No=$n?$0:(await import("./meshopt_decoder_reference.module-4HGMMLP2.js")).MeshoptDecoder;$n||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Io="v826",Kl="v797",dh,bg=new Promise(e=>{dh=e}),je=new URLSearchParams(location.search).has("dev");je&&document.body.classList.add("dev");var mh=Promise.resolve(Lm).then(Ru),Ce=new URLSearchParams(location.search),Vo=matchMedia("(hover: none) and (pointer: coarse)").matches,nt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=nt;nt.slim=Rf;var Me=(()=>{try{return new z1({powerPreference:Vo?"high-performance":"default",antialias:Ce.has("aa"),preserveDrawingBuffer:Ce.has("capture")})}catch(e){throw On("This browser could not start WebGL 2 for the island."),e}})();Me.debug.checkShaderErrors=je;var{WORLD_URL:ph,GLB_URL:hh,GLB_ABS:Bl,GLB_BYTES:th,MEADOW_URL:Sg,MEADOW_ABS:vh,MEADOW_SOURCE:Xl,MEADOW_REST_URL:Mg,MEADOW_REST_ABS:xh}=Zf(Ce,je,Vo&&$n);window.WORLD_URL=ph;var Dl=()=>import("./ktx2-loader-67JOSQEN.js"),Pl=/island_world_phone/.test(hh)?Dl():null;Pl?.catch(()=>{});Vo&&yl(Me,4);q1(Me,{size:Vo?512:1024});var N0=Bp({onReport:Cm,onEnd:()=>{an.readyAt||(an.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Ki?1800:300)}}),Eg=performance.now(),gh=(async()=>{let e=Ki?await Bm(Bl,Io,th):null;return hi({url:hh,abs:Bl,blob:e,size:th,cache:!ph&&!je&&!e?"background":!1},(t,o)=>Ut({type:"progress",loaded:t,total:o}))})().catch(e=>(console.error("island_world.glb failed to load",e),On("The island could not load."),null));R2(Me);Me.shadowMap.enabled=!0;Me.shadowMap.type=i1;var Un=!Vo&&!Ce.get("tier")&&!Ce.has("capture")?await $p({glContext:Me.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Yl=!!(Un&&Un.type==="BENCHMARK"&&Un.tier<=1),zg=Yl||!$n;$n||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");Un&&console.info(`gpu: ${Un.gpu||"?"} rank ${Un.tier} (${Un.type})${Un.fps?" (~"+Un.fps+" fps in the table)":""}${Yl?" - the light tier":""}`);var yh=!1,cn=up({renderer:Me,q:Ce,touchFirst:Vo,dev:je,knobs:nt,mirrorTarget:()=>Go&&Go.getRenderTarget(),onDprChange:()=>{yh&&ro.resize()},light:zg,hooks:{samples:e=>{let t=ro.samples;return ro.setSamples(e),t},kuwHalf:e=>{let t=ro.kuwaharaHalf;return ro.setKuwaharaHalf(e),t},bladeNear:e=>{let t=D0.value;return D0.value=e,J0({near:e,far:n1.value,from:Ks.value.x,to:Ks.value.y,feet:r1.value}),t}}}),ye=cn.memory,an=cn.TIER;ye&&yl(Me,4);window.TIER=an;window.applyDpr=cn.applyDpr;Object.assign(Me.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Me.setDrawingBufferSize(innerWidth,innerHeight,cn.fitDpr(cn.dpr));addEventListener("resize",cn.requestResize);Me.toneMapping=p1;Me.outputColorSpace=Lo;document.getElementById("app").appendChild(Me.domElement);var Ee=new Yr;Ce.has("noorder")||Of(Ne,Me,Ee);var Wl=null,Qt=v2(),wh=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:$s?.from(e.position)?$s:null},kg=s2(Ee,or,nt,wh,()=>Il,Qt,e=>nt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Wl?.from(e.position)?Wl:null);Ee.background=new Ze("#8b95ab");Ee.fog=new k1("#98a0b2",900,3400);var bh={value:null},Ys={value:new Q(.84,.242,.485).normalize()},Zl={value:1},Ur=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Io)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);return _u(await e.arrayBuffer())}).catch(e=>{throw On("The island could not load."),e});Wl=y2(Ur.island);var qa={...Ur.profile,originalGround:Ur.ground},Jt=hf?vf(Ur.island,.02,{trunk:os}):null,Sh=qa.offsets[ue.nodes.house],_e={state:"idle",pending:!1,door:null,load:()=>{}},Ot={value:1};for(let e of Object.values(ji.views))for(let t of["eye","target"])e[t][1]+=Sh;var Gr=[],O0={value:new C1().load("./interior-warm.webp?v="+Kl)};ye&&(O0.value.userData.halved=!0);Gr.push(O0.value);O0.value.colorSpace=Lo;var ja=Ce.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Tg=!ye&&(!ja||je||Ce.has("capture")),sn=K1({scene:Ee,build:Kl,phone:ye&&!(je&&Ce.get("phonesky")==="0"),visibleSun:Ys,visibleSunOn:Zl,billow:Tg,still:ja,halve:e=>{ye?pi(e,1024):je&&Ce.get("sky")==="half"&&pi(e,1024)}});Gr.push(sn.panoTex);sn.billowTex&&Gr.push(sn.billowTex);bh.value=sn.panoTex;window.SKY=sn;var Mh=_p({canvas:Me.domElement}),{camera:ge,controls:Ql,heroFov:Eh,HORIZON:I0,applyHorizon:Zs,LOOKAT:Jl,setCamMode:zh,restoreHero:e1,restoreDefault:kh}=Mh,t1=e=>(...t)=>(ho.release(),e(...t));window.LOOKAT=t1(Jl);window.restoreHero=t1(e1);window.restoreDefault=t1(kh);var{COLLIDE:Oo,groundY:At,registerBox:oh,registerLine:_g,buildGroundGrid:Rg,collideCamera:Th}=lp({camera:ge,grid:Ur.island}),C0=L2({groundY:At});window.COLLIDE=Oo;window.groundY=At;var qo=fp({camera:ge,controls:Ql,groundY:At,locked:()=>_e.pending,canvas:Me.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ho.holds()||Th(e)},fov0:Eh(innerWidth/innerHeight),touchFirst:Vo,onHeroKey:()=>{ho.release(),e1()}});Mh.bindFly(qo);var{FLY:po,MOVE:Fl,fly:Nl,walk:_h}=qo;await new Promise(e=>setTimeout(e,0));var Ir=$u({scene:Ee,camera:ge,groundY:At,still:ja,lightTier:ye,wind:()=>It.gust.value});window.LIFE=Ir;await new Promise(e=>setTimeout(e,0));var Rh=[],B0=null,_l=(e,...t)=>{B0?B0[e](...t):Rh.push([e,t])},Ag=()=>import("./songbird-H63DPYBT.js").then(async({createSongbird:e})=>{let t=e({scene:Ee,camera:ge,groundY:At,obstacles:Oo,still:Ce.has("capture"),calm:ja&&!Ce.has("capture"),sunward:Ys,visitor:()=>({seated:ho.state==="seated"||Dt?.seated,indoors:!!window.HOUSE_WALK?.walking,free:N0.state==="done"}),hour:()=>Ga?.dark?1:0});for(let[o,n]of Rh)t[o](...n);t.root.visible=t.shade.visible=!1;for(let o of[t.root,t.shade])await Me.compileAsync(o,ge,Ee);window.SONGBIRD=B0=t}).catch(e=>console.warn("the goldfinch did not come",e));window.MOVE=Fl;var ho=Wp({camera:ge,canvas:Me.domElement,FLY:po,groundY:At,trunk:()=>Oo.trunk,moving:()=>qo.KEYS.w||qo.KEYS.a||qo.KEYS.s||qo.KEYS.d||!!(Fl.f||Fl.r),enabled:()=>N0.state==="done"&&po.on&&!_e.pending&&!Vr.active,lens:(e,t,o)=>{I0.hold=1-e;{let n=Oo.close?gl:1.5;ge.near=n+(o-n)*Math.min(1,e*2.4)}ge.fov=po.fov0+(t-po.fov0)*e,Zs()},onChange:e=>{document.body.classList.toggle("seated",e),Lg(e)}});je&&(window.OPENING=N0,window.SEAT=ho);var Ga=null,nh=null;function Lg(e){if(Ga)return Ga.sit(e);!e||!Va||(nh||=import("./hours-63PB7QX5.js").then(({createHours:t})=>{let o=[];return Ee.traverse(n=>{n.material?.name?.startsWith(ue.prefixes.houseWindow)&&n.geometry.attributes.position.count===4&&o.push(n)}),t({renderer:Me,scene:Ee,camera:ge,sky:sn,sea:Go,sun:qr,oilSun:gt,shadow:at,post:ro,seat:ho,groundY:At,panes:o,house:()=>window.HOUSE_WALK,warpAt:Eo.has("warp")?n=>Ph(n,Vs):null,life:Ir,phone:ye,still:ja})}).then(t=>{Ga=t,je&&(window.HOURS=t),t.sit(ho.state==="in"||ho.state==="seated")}).catch(t=>{nh=null,console.warn("the hours did not load",t)}))}var Vr=window.BRUSH=Np({camera:ge,FLY:po,CTL:qo,HORIZON:I0,applyHorizon:Zs,doorButton:Mn,dev:je,world:async()=>{let e=null;return Ee.traverse(t=>{t.isMesh&&t.material?.name===ue.materials.ground&&(e||=t)}),{renderer:Me,scene:Ee,camera:ge,post:ro,sky:sn,names:ue,home:Ee.getObjectByName(ue.nodes.house),island:e,ground:Jt.uniforms,groundY:At,crown:await Lh,decoder:No,sea:Go,phone:ye,still:ja,touch:Vo,tree:os,house:window.HOUSE_WALK?{room:window.INTERIOR,walk:window.HOUSE_WALK,bodies:Qt}:null}}}),Rl=null,Al=!1;function Hg(){let e=ho.far(ge.position);if(Rl)return Rl.near(e);Al||e>16||!ho.ready()||(Al=!0,import("./bench-prompt-C5BOUKDF.js").then(({createBenchPrompt:t})=>{Rl=t({seat:ho,touch:Vo,taken:()=>!!Dt?.busy||!!window.HOUSE_WALK?.walking||Mn().asks||!!document.querySelector(".seat-chip.on")})}).catch(()=>{Al=!1}))}var Is=[],Us=[],mo=[],Ol,Il=[],$s=null,b0=null,vr=Wr({at:38,back:32}),_0=Wr({at:54,back:51}),R0=Wr(ye?{at:45,back:40}:{at:90,back:80}),wn=ye&&$n&&!Ce.has("fulldetail")?[]:null,Pa=ye&&$n&&!Ce.has("fulldetail"),Nr=!ye&&$n&&!(je&&Ce.get("mirrorlod")==="0")?[]:null,Cg=[.003,.01],ql=Nr?Wr({at:1/0,back:-1/0}):null,o1=ye&&!Ce.has("fullmeadow"),Fo=[],Go=null,Va=null,Ah=zi(2.45,qa),{WIND:It,Wind:Ua,Grass:Kt,Cloth:rt}=Cp({islandTop:Ah,clothWorkerUrl:new URL("./cloth-worker.js?v="+Io,import.meta.url).href,syncCloth:Ce.has("syncCloth"),field:ye?[96,48]:[160,80]}),{Tree:Xt,TREE_VOLUME:S0,LEAF_CUTOUT:rh,BARK_DECL:Bg,BARK_GIRTH:Dg,bleedLeafAtlas:Pg}=Mp({wind:()=>Ua,collide:Oo}),Lh=fetch("./crown.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Wg=fetch("./tree-foot.bin?v="+Io).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),Fg={value:new Ze(.269,.1863,.1262)},ah=null,qn=null,$a=z2(ye?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),n1={value:ye?.06:.25},Ks={value:new Ae(ye?6:5,ye?60:38)},D0={value:ye?.25:1},Hh={value:ye?2.04:1e3},r1={value:ye?.26:0};J0({near:D0.value,far:n1.value,from:Ks.value.x,to:Ks.value.y,feet:r1.value});var q0=Tf[ye?"phone":"desk"],Ch={value:new Ae(...q0.bare)},Bh={value:new _t(...q0.kin)},Ng={value:new Ae(...q0.rise)};Q0(q0.bare);je&&(window.NEARGRASS={BARE:Ch,KIN:Bh,setBare:Q0});var A0=ye?k2({near:.6,far:.3,from:40,to:90}):null,Gn=ye?Wr({at:80,back:65}):null,Gl=ye?Wr({at:1/0,back:-1/0}):null,qs=null;window.CROWN=qn;var xr={level:{value:.02}};Km(mh,xr.level);var Vs=new lt,gt=Ys,at={map:{value:null},matrix:{value:new Pe},size:{value:new Ae(2048,2048)},on:{value:0},lite:{value:ye&&!Ce.has("fulldetail")&&!(je&&Ce.get("shlite")==="0")?1:0}},Dh={value:0},P0={value:1},a1={value:ye?.35:.25},W0={c:{value:new Q},h:{value:new Q(1,1,1)}},Na=null,rn={c:{value:new _t(0,0,1,0)},half:{value:new Ae(0,0)},hc:{value:new _t(0,0,1,0)},hh:{value:new Ae(0,0)}};function Ph(e,t){let o=[.6436,-.7654],n=[-.7654,-.6436],a=e.x+1.75,c=e.z+4.387,s=a*o[0]+c*o[1],l=a*n[0]+c*n[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),h=(y,g,b)=>{let w=Math.min(1,Math.max(0,(b-y)/(g-y)));return w*w*(3-2*w)},i=s/6.87,m=l/4.63,p=y=>Math.min(1.2,Math.max(-1.2,y)),f=-.16*(1-i*i)*h(.45,1,u)+.045*Math.sin(i*5.1+1.3)*h(.4,.62,u),x=.055*u*(.6+.4*Math.sin(i*2.3+.7))*p(m),v=.04*u*(.6+.4*Math.sin(m*2.9+2.1))*p(i),k=n[0]*x+o[0]*v+.018*Math.sin(e.y*1.7+s*.9)*u,E=n[1]*x+o[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new Q(k,f,E)}var Og={value:Br.points.slice(0,-1).map((e,t)=>new _t(...e,...Br.points[t+1]))},Ig=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ws}
  ${Oi}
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
  const float ISLAND_TOP = ${Ah.toFixed(2)};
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
`,sh=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW, vDeep;
`,qg=`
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
  #endif`,Gg=`
  { float near_=1.-smoothstep(24.,58.,length(cameraPosition.xz-vEntryRest)); vDeep=vec3(1.);
  if(near_>0.){ vec2 q=vEntryRest; float hill=sceneTurfHill(q), open_=smoothstep(.02,mix(.92,.56,hill),clamp(vBladeH,0.,1.));
    vDeep=mix(vec3(1.),mix(vec3(.38,.51,.58),mix(vec3(.92,.96,.97),vec3(1.10,1.11,1.03),hill),open_),near_${ye?"*mix(.22,1.,smoothstep(8.,22.,length(cameraPosition.xz-vEntryRest)))":""}); } }`,Vg="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Wa(e,t,o=!1,n=[1,1,1],a=!1,c=!1,s=!1,l=null){let[d,u,h]=n.map(i=>i.toFixed(4));e.onBeforeCompile=i=>{(t==="blade"||t==="tree")&&(i.uniforms.uGardenBrush=Zo()),i.uniforms.uWt=It.t,t==="blade"&&(i.uniforms.uWindMean=It.spd,i.uniforms.uGustDir=It.gust,i.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+i.vertexShader),t==="tree"&&l&&Object.assign(i.uniforms,l),i.uniforms.uMirror=Dh,i.uniforms.uLod=P0,i.uniforms.uLodFar=n1,i.uniforms.uLodNear=D0,i.uniforms.uLodFeet=r1,i.uniforms.uLodRamp=Ks,i.uniforms.uWidenMax=Hh,i.uniforms.uBare=Ch,i.uniforms.uKin=Bh,i.uniforms.uRise=Ng,i.uniforms.uMirrorKeep=a1,i.uniforms.uMirrorScale=Af,i.uniforms.uStepC=rn.c,i.uniforms.uStepHalf=rn.half,i.uniforms.uHouseC=rn.hc,i.uniforms.uHouseHalf=rn.hh,Jt&&(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,Jt.uniforms),i.vertexShader=tr+zn+(t==="blade"?fi:"")+i.vertexShader,i.fragmentShader=tr+zn+i.fragmentShader),t==="tree"&&(i.vertexShader=i.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&o&&(i.vertexShader=yd+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(i.vertexShader=ju+i.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${o?"_leaf_pivot":"position"}).y)*boughRotation()*shootRotation()*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&o&&(i.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+i.vertexShader),t==="petal"&&o&&(i.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+i.vertexShader),t==="petal"&&c&&(i.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.fragmentShader.replace("#include <map_fragment>",""),i.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+i.vertexShader,i.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+i.vertexShader),t==="blade"&&a&&(i.vertexShader=`#define HAS_PHASE
attribute float _phase;
`+i.vertexShader),t==="blade"&&c&&s?(i.vertexShader=`#define HAS_ROOT
#define ROOT_REL
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+i.vertexShader,i.uniforms.uRootC=W0.c,i.uniforms.uRootH=W0.h,i.vertexShader=i.vertexShader.replace("attribute float _height;",`attribute vec4 _height4;
#define _height (_height4.x)`)):t==="blade"&&c&&(i.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+i.vertexShader),i.uniforms.uGrassLean=Kt.uLean,i.uniforms.uGrassFlut=Kt.uFlut,i.uniforms.uGrassTex=Kt.uTex,i.uniforms.uGrassMin=Kt.uMin,i.uniforms.uGrassSize=Kt.uSize,i.uniforms.uTrunk=Xt.uTrunk,i.uniforms.uBranch=Xt.uBranch,t==="tree"&&(i.uniforms.uGustDir=It.gust),i.uniforms.uTreeBase=Xt.uBase,i.uniforms.uTreeH=Xt.uHeight,i.uniforms.uFlutter=Xt.uFlutter,i.uniforms.uTreeC=Xt.uCentre,i.uniforms.uTreeW=Xt.uWidth,i.uniforms.uLeafScale=$a.uniforms.uLeafScale,i.uniforms.uShMatrix=at.matrix,i.uniforms.uShMap=at.map,i.uniforms.uShSize=at.size,i.uniforms.uShOn=at.on,i.uniforms.uShLite=at.lite,(t==="blade"||t==="petal")&&(Object.assign(i.uniforms,C0.uniforms),i.vertexShader=`#define HAS_PART
`+a0()+i.vertexShader),t==="blade"&&(i.uniforms.uBladeSun=gt,i.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+sh+bs+i.vertexShader,i.fragmentShader=sh+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+i.fragmentShader),t!=="tree"&&(i.uniforms.uRearEntry=Og,i.uniforms.uRearEntryBounds={value:new _t(Math.min(...Br.points.map(m=>m[0]))-.6,Math.min(...Br.points.map(m=>m[1]))-.6,Math.max(...Br.points.map(m=>m[0]))+.6,Math.max(...Br.points.map(m=>m[1]))+.6)},i.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"?`${tu}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),i.fragmentShader=fo+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${qg}
         diffuseColor.rgb*=vDeep;
         ${Vg}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); ${t==="blade"?"diffuseColor.rgb = sceneTurfSoft(diffuseColor.rgb, length(cameraPosition.xz - vEntryRest));":""} }`)),i.vertexShader=Ig+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
                 ${t==="blade"?Gg:""}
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
      }`)},(t==="blade"||t==="petal"&&c)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}var Xs=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));No.useWorkers?.(Xs);var Vl=1,Ug=()=>{Vl++===0&&No.useWorkers?.(Xs);let e=!0;return()=>{e&&--Vl===0&&No.useWorkers?.(0),e=!1}},Wh=new MessageChannel,Fh=[];Wh.port1.onmessage=()=>Fh.shift()();var Vn=()=>new Promise(e=>{Fh.push(e),Wh.port2.postMessage(0)}),Ul=0,bn=async e=>{performance.now()-Ul<4||(e&&Ut(e),await Vn(),Ul=performance.now())},Be={t0:Eg};if(je){let e=(t,o,n)=>{let a=t[o];a&&(t[o]=function(...c){let s=performance.now();Be[n+"First"]||(Be[n+"First"]=s),Be[n+"N"]=(Be[n+"N"]||0)+1;let l=a.apply(this,c);return l&&l.then?l.then(d=>(Be[n+"Last"]=performance.now(),d)):l})};e(No,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Oa=new li().setMeshoptDecoder(No),js=Pl?new(await Pl).KTX2Loader().setWorkerLimit(Xs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me):null;js&&(Oa.setKTX2Loader(js),js.init());var ut=Ce.get("fish")!=="0"?gd({scene:Ee,time:It.t,light:e=>Po(e,gt,at,Ot)}):null;ut&&mo.push(ut.group);var $l=[],Ll=[],Dt=null,L0=await gh;gh=null;Ut({type:"stage",stage:"decoding"});Be.fetched=performance.now();var $g=je&&Ce.has("meadowrest")&&!Xl&&!o1,Nh=()=>Promise.all([hi({url:Sg,abs:vh,cache:"background"},()=>{}),$g?hi({url:Mg,abs:xh,cache:"background"},()=>{}):null]);async function ih([e,t],o){Be.meadowFetched=performance.now();let n={rest:t,twins:t?0:o1?hl:65536,workerUrl:new URL("./meadow-worker.js?v="+Io,import.meta.url).href,workers:o},a=Xl?Oa:new li().register(c=>n.plugin=new h0(c,n));try{let c=await a.parseAsync(e,"./");return n.plugin&&(Be.meadowDecode=Math.round(n.plugin.ms)),Be.meadowParsed=performance.now(),c}finally{n.rest=null}}var M0,Ia=L0&&Nh();Ia&&Ia.catch(()=>{});L0&&Oa.parse(L0,"./",async e=>{L0=null,Be.parsed=performance.now(),!Xl&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ce.has("interior")&&!navigator.connection?.saveData&&(M0=Ia.then(r=>ih(r,1)),M0.catch(()=>{}),Ia=null),await bg,Ut({type:"stage",stage:"building",frac:0}),await Vn();let t=e.scene;e=null,Ku(t,Ne,qa);let o=t.getObjectByName(ue.nodes.house);o?.updateWorldMatrix(!0,!1);let n=o?.matrixWorld.clone().invert().elements,a={},c=new Map;{let r=[];t.traverse(S=>{S.isMesh&&S.userData.lodOf!==void 0&&r.push(S)});for(let S of r){let z=c.get(S.userData.lodOf)||{};z[S.userData.lodLevel]=S.geometry.index,c.set(S.userData.lodOf,z),S.removeFromParent()}r.length&&console.info(`phone levels: ${c.size} meshes baked in the file - no simplifier`)}let s=r=>{let S=r;for(;S.parent;)S=S.parent;return S},l=async r=>{if(!r.isMesh)return;let S=r.geometry.userData&&r.geometry.userData.quant;if(S&&!r.geometry.userData.dequantized){r.geometry.userData.dequantized=!0;let X=performance.now();for(let[Y,O]of Object.entries(S)){let j=performance.now(),N=Y==="POSITION"?"position":Y==="TEXCOORD_0"?"uv":Y.startsWith("TEXCOORD_")?"uv"+Y.slice(9):Y.toLowerCase(),P=r.geometry.attributes[N];if(!P)continue;let W=P.isInterleavedBufferAttribute?P.data.array:P.array;if(!(W instanceof Int16Array))continue;let G=P.itemSize,ee=P.count,oe=new Float32Array(ee*G),ae=P.isInterleavedBufferAttribute?P.data.stride:G,ie=P.isInterleavedBufferAttribute?P.offset:0,de=O.c,me=O.h.map(be=>be/32767);for(let be=0;be<ee;be+=16384){be&&await bn();let ke=Math.min(ee,be+16384);for(let we=be,Te=ie+be*ae;we<ke;we++,Te+=ae)for(let Re=0;Re<G;Re++){let Ie=W[Te+Re];oe[we*G+Re]=de[Re]+me[Re]*(Ie<-32767?-32767:Ie)}}r.geometry.setAttribute(N,new Se(oe,G)),je&&(Be.dequantDetail=Be.dequantDetail||[]).push([r.name,Y,+(performance.now()-j).toFixed(1),P.isInterleavedBufferAttribute?"IL":"BA"])}let J=r.material?.name;if(J===ue.materials.houseRoofBoards&&Td(r.geometry.attributes.position),J===ue.materials.houseRoofBoards&&(fm(r.geometry),lm(r.geometry)),(J===ue.materials.houseRoofBoards||J===ue.materials.houseRoofEdgeTrim||J?.startsWith(ue.prefixes.housePlaster))&&cm(r.geometry.attributes.position),J?.startsWith(ue.prefixes.housePlaster)){let Y=Am(r.geometry);je&&Y&&(Be.posts=Y),Rm(r.geometry,Se)}let I=performance.now();r.geometry.boundingBox=null,r.geometry.boundingSphere=null,r.geometry.attributes._tree_id||r.geometry.computeBoundingSphere(),je&&(Be.dequant=Be.dequant||[]).push([r.name,Math.round(performance.now()-X),"sphere",Math.round(performance.now()-I)])}if(r.material?.name?.endsWith(ue.substrings.oil)){if(!qn){r.visible=!1;return}r.geometry=r.material.name.includes(ue.substrings.leaf)?qn.leaf:qn.wood;for(let X=r;X&&X!==t;X=X.parent)X.position.set(0,0,0),X.quaternion.identity(),X.scale.set(1,1,1),X.updateMatrix();r.updateWorldMatrix(!0,!1)}if(r.name.includes(ue.substrings.clothes)){let X=r.geometry.attributes.normal;if(X&&!(X.array instanceof Float32Array)){let J=new Float32Array(X.count*3);for(let I=0;I<X.count;I++)for(let Y=0;Y<3;Y++)J[I*3+Y]=X.getComponent(I,Y);r.geometry.setAttribute("normal",new Se(J,3))}}if(r.name.includes(ue.substrings.bench)){r.position.set(26.8,r.position.y,-2.3),r.updateWorldMatrix(!0,!1),r.geometry.dispose();let X=r.matrixWorld.elements,J=r.scale;r.geometry=Sd(J,ye,(I,Y)=>At(X[0]*I/J.x+X[8]*Y/J.z+X[12],X[2]*I/J.x+X[10]*Y/J.z+X[14])-X[13])}r.name.includes(ue.substrings.clothes)&&o2(r,At),r.material?.name===ue.materials.pier&&(r.geometry.dispose(),r.geometry=e2(ye)),r.material?.name===ue.materials.boat&&(r.geometry.dispose(),r.geometry=$m(ye));let z=r.material,M=z&&(z.emissiveMap||z.map)||null;M&&(M.colorSpace=Lo,r.userData.uniformPlaster=!!z?.name?.startsWith(ue.prefixes.housePlaster),z?.name?.startsWith(ue.prefixes.housePart)&&(M.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()))),Eo.has("warp")&&z?.name?.startsWith(ue.prefixes.housePart)&&(r.userData.houseWarp=!0,r.updateWorldMatrix(!0,!1),r.geometry.boundingBox||r.geometry.computeBoundingBox(),Vs.union(r.geometry.boundingBox.clone().applyMatrix4(r.matrixWorld))),r.geometry.attributes.color_1&&(r.geometry.setAttribute("color",r.geometry.attributes.color_1),r.geometry.deleteAttribute("color_1"));let T=!!r.geometry.attributes.color,A=!!z?.name?.includes(ue.substrings.bark),C=!!z?.name?.includes(ue.substrings.leaf),B=!!z?.name?.endsWith(ue.substrings.oil)&&(A||C);B&&C&&(M=Xu());let L=Object.keys(ue.pictures).find(X=>M?.name===ue.pictures[X]);L&&(M=Zu(L),M.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()));let R=C,H=!R&&z&&z.name&&z.name.includes(ue.substrings.petal);if(r.name===ue.nodes.water){Va=gp({renderer:Me,camera:ge,scene:Ee,memoryTier:ye,time:It.t,shadow:at,boatWaterline:mh,sun:gt,dev:je&&Ce.get("wdev")?Ce.get("wdev").split(","):[],ground:Jt,mirror:{MIRROR:Dh,MIRROR_KEEP:a1,LOD:P0,knobs:nt,applyBladeLod:ec,skip:Fo,leaf:$a,holdFrame:()=>(jl&1)===1,lods:Gn||ql}}),Go=Va.mesh,Ir.setRipples(Va.ripples),r.visible=!1,r.userData.replaced=!0;return}let _=new Et({map:M,vertexColors:R||A?T:T&&!M,side:Ye,fog:!0});_.name=z?.name||"",z?.name===ue.materials.pier&&t2(_,xr.level),z?.userData.tint&&_.color.setRGB(...z.userData.tint);let D=z?.name===ue.materials.housePaintRetint||z?.name===ue.materials.houseRearDoor;if((D||z?.name?.startsWith(ue.prefixes.houseWindow)&&r.geometry.attributes.position.count===4)&&(r.geometry.boundingBox||r.geometry.computeBoundingBox(),Hd(r.geometry.boundingBox,D)),(z?.name===ue.materials.boat||z?.name===ue.materials.rope)&&Ym(_,r,z.name===ue.materials.rope),!M&&!T&&z&&_.color.copy(z.emissive&&z.emissive.getHex()?z.emissive:z.color),(H||R)&&(r.renderOrder=1),R&&(r.userData.treeCards=!0),A&&(r.userData.treeBark=!0),R&&(_.alphaTest=.5,_.transparent=!1,M||console.warn("tree cards: no atlas texture in the GLB")),z?.name?.startsWith(ue.prefixes.houseWindow)){r.geometry.boundingBox||r.geometry.computeBoundingBox();let X=bu(r.geometry.boundingBox);r.geometry.attributes.position.count>4&&(_.polygonOffset=!0,_.polygonOffsetFactor=1,_.polygonOffsetUnits=0,r.renderOrder=.5),_.onBeforeCompile=J=>{J.uniforms.uWindowSky=bh,J.uniforms.uSkyShift=sn.shift,J.uniforms.uSkyNear=sn.near,J.uniforms.uVisibleSun=Ys,J.uniforms.uVisibleSunOn=Zl;let I=ji.materials[z.name]||{reflection:1,blur:1};J.uniforms.uGlazing={value:new Ae(I.reflection,I.blur)},J.uniforms.uRoomPaint=O0,J.uniforms.uDrape={value:X},J.uniforms.uRoomSettings={value:new Ae(I.interior||0,I.roomVariation||0)},J.uniforms.uBlindOpening={value:I.blindOpening||0},J.uniforms.uFrontDaylight={value:I.frontDaylight||0},J.uniforms.uRoomSun=gt,J.uniforms.uFrontGlazing={value:I.frontGlazing||0},J.uniforms.uSideCurtains={value:I.sideCurtains||0},J.uniforms.uGlazingLift={value:I.lift||0},J.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),J.fragmentShader=U1+$1+j1+Mu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+J.fragmentShader.replace("#include <opaque_fragment>",`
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
            ${Su}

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
          #include <opaque_fragment>`)},_.customProgramCacheKey=()=>"painted-window-glass-v368b"}r.userData.uniformPlaster&&sm(_,Ne,jc,gt,at,fo,Ot);let F=!!z?.name?.startsWith(ue.prefixes.houseChimney),$=!!z?.name?.startsWith(ue.prefixes.houseFlashing);F&&(r.geometry.dispose(),r.geometry=Od(ye)),(F||$)&&Gd(_,Ne,gt,at,fo,Ot,$);let Z=r.name.includes(ue.substrings.bench);Z&&Ed(_,gt,at,fo,Ot);let K=!!z?.name?.startsWith(ue.prefixes.houseGarden);if(K&&Wi(_,gt,at,fo,Ot,null,z.name===ue.materials.doorStep),z?.name?.startsWith(ue.materials.houseSillFlowers)&&(r.visible=!1,r.userData.replaced=!0),r.material=_,r.userData.basic=_,r.userData.oilTree=B,r.userData.keepPainted=K||Z||F||$||r.userData.uniformPlaster||T&&!M||H||!B&&(A||C),Is.push(r),Kd(r.name,z?.name)){if(r.castShadow=!(ye&&(A||r.name.includes(ue.substrings.clothes))),r.receiveShadow=!0,ye&&(A||r.name.includes(ue.substrings.clothes))&&Fo.push(r),ye&&A&&(r.userData.lightenRatio=.1,r.userData.lightenError=.06),ye&&r.name.includes(ue.substrings.clothes)&&(r.userData.lightenRatio=.3),r.name.includes(ue.substrings.house)?(oh(r,Oo.pad,"house"),ho.addOccluder(r)):r.name.includes(ue.substrings.bench)&&oh(r,Oo.pad),r.name.includes(ue.substrings.bench)){let X=new Q(1,0,0).transformDirection(r.matrixWorld),J=new Q(0,0,1).transformDirection(r.matrixWorld),I=r.geometry.boundingBox.getCenter(new Q).applyMatrix4(r.matrixWorld),Y=r.geometry.attributes.position,O=new Q,j=-1e9;for(let P=0;P<Y.count;P++)j=Math.max(j,O.fromBufferAttribute(Y,P).applyMatrix4(r.matrixWorld).y);let N=new Map;for(let P=0;P<Y.count;P++){if(O.fromBufferAttribute(Y,P).applyMatrix4(r.matrixWorld),O.y<j-.12)continue;let W=O.clone().sub(I).dot(X),G=Math.round(W/.05),ee=N.get(G);(!ee||O.y>ee.y)&&N.set(G,{a:G*.05,y:O.y,f:O.clone().sub(I).dot(J)})}_l("setPerch",{c:I,along:X,front:J,bins:[...N.values()].sort((P,W)=>P.a-W.a)})}else r.name.includes(ue.substrings.clothes)&&_g(r,ip);r.name.includes(ue.substrings.bench)&&ho.addBench(r)}else r.receiveShadow=!0;if(B&&C&&(r.receiveShadow=!0),r.name===ue.nodes.meadow||r.parent?.name===ue.nodes.meadow){let wt=function(fe,Ue){let Ge=1/0,U=1/0,V=1/0,se=-1/0,ce=-1/0,le=-1/0;for(let he=fe*3;he<Ue*3;he+=3){let ve=yt[he],Ke=yt[he+1],Fe=yt[he+2];Ge=Math.min(Ge,ve),U=Math.min(U,Ke),V=Math.min(V,Fe),se=Math.max(se,ve),ce=Math.max(ce,Ke),le=Math.max(le,Fe)}return{min:[Ge,U,V],max:[se,ce,le]}},X=s(r).getObjectByName(ue.nodes.meadowTable),J=X&&(X.geometry||X.children[0]?.geometry);if(!J){console.warn("meadow repack: no WEB_meadow_table");return}let I=r.geometry,Y=I.userData||{};Ut({type:"stage",stage:"expanding"});let O=Y.patterns||[],j={root:J.attributes.position,col:J.attributes.color||null,ph:J.attributes._phase,cnt:J.attributes._count,pat:J.attributes._pattern},N=!!I.attributes.color,P=j.root.count,W=I.attributes.position.count,G=performance.now();X.updateWorldMatrix(!0,!1);let ee=(X.geometry?X:X.children[0]).matrixWorld,oe=new Q,ae=Uint16Array.from({length:P},(fe,Ue)=>j.pat.getX(Ue)),ie=O.map(fe=>fe.join()===di),de=O.map(fe=>fe.length/3),me=O.map(fe=>fe.join()===di?_f:fe),be=Mf(I,r.scale,n,Jt,ut?.footprint),ke=o1,{fileStart:we,bph:Te,capacity:Re}=await np(j.cnt,j.ph,ke,bn),Ie=new Int16Array(Re*4),We=N?null:new Uint8Array(Re*3),Wt=new Uint16Array(Re),pt=0,Uo=O.map(fe=>W2(Math.max(...fe)+1,fe,di)),xe=[],Ve=[],Oe=new Uint32Array(P+1),yt=new Float32Array(P*3);for(let fe=0;fe<P;fe++){(fe&16383)===0&&fe&&await bn({type:"stage",stage:"expanding",frac:.6*fe/P});let Ue=Math.round(j.root.getX(fe)*32767),Ge=Math.round(j.root.getY(fe)*32767),U=Math.round(j.root.getZ(fe)*32767);oe.set(Ue,Ge,U).divideScalar(32767).applyMatrix4(ee),yt[fe*3]=oe.x,yt[fe*3+1]=oe.y,yt[fe*3+2]=oe.z;let V=we[fe+1]-we[fe],se=Te[fe];if(Oe[fe]=pt,Te[fe]=se===65535?0:se,ke&&Te[fe]>=hl)continue;let ce=be(oe.x,oe.y,oe.z,we[fe],V,Te[fe]/65535),le=ce?V:ke?0:V&1;if(!le)continue;let he=ce?bf(oe.x,oe.y,oe.z,n,At,I.attributes.position,we[fe],r.scale):0;ce&&!Uo[ae[fe]]&&(he-=N2(I.attributes.position,we[fe],V,oe.y+he-At(oe.x,oe.z),r.scale.y));let ve=Ge+Math.round(he*(32767/ee.elements[5]));ce&&Uo[ae[fe]]&&(xe.push(pt),Ve.push(V),F2(I.attributes.position,we[fe],V,oe.y,At(oe.x,oe.z),r.scale));let Ke=P2(ce,V===8&&ie[ae[fe]]);for(let Fe=0;Fe<le;Fe++){let bt=(pt+Fe)*4;Ie[bt]=Ue,Ie[bt+1]=ve,Ie[bt+2]=U,Ie[bt+3]=Ke,Wt[pt+Fe]=se}if(We){let Fe=Math.round(j.col.getX(fe)*255),bt=Math.round(j.col.getY(fe)*255),dt=Math.round(j.col.getZ(fe)*255);for(let eo=0;eo<le;eo++)We[(pt+eo)*3]=Fe,We[(pt+eo)*3+1]=bt,We[(pt+eo)*3+2]=dt}pt+=le}Oe[P]=pt,we[P]!==W&&console.warn("meadow repack: vertex count mismatch",we[P],W);let st=fe=>Oe[fe+1]>Oe[fe]&&Ie[Oe[fe]*4+3]!==0;{let fe=new Q,Ue=new xo,Ge=new Q;ee.decompose(fe,Ue,Ge),Math.abs(Ue.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),W0.c.value.copy(fe),W0.h.value.copy(Ge)}I.attributes._height&&!I.attributes._height4&&(I.setAttribute("_height4",I.attributes._height),I.deleteAttribute("_height"));let ht={},Tt=fe=>{let Ue=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,Ge=fe.itemSize,U=fe.isInterleavedBufferAttribute?fe.data.stride:Ge,V=fe.isInterleavedBufferAttribute?fe.offset:0,se=new Ue.constructor(pt*Ge);for(let ce=0;ce<P;ce++){let le=Oe[ce+1]-Oe[ce];if(!le)continue;let he=Oe[ce]*Ge,ve=we[ce]*U+V;for(let Ke=0;Ke<le;Ke++,he+=Ge,ve+=U)for(let Fe=0;Fe<Ge;Fe++)se[he+Fe]=Ue[ve+Fe]}return new Se(se,Ge,fe.normalized)},Lt=await rp(I.attributes,Oe,we,bn,!ke);if(Lt){ht.position=Lt.position,O2(Lt.position.array,xe,Ve);for(let fe=0;fe<P;fe+=32768)I2(Lt.position.array,Ie,Oe[fe],Oe[Math.min(P,fe+32768)]),await bn()}else for(let[fe,Ue]of Object.entries(I.attributes))ht[fe]=pt<W?Tt(Ue):Ue;ke&&await bn(),ht._root3q=new Se(Ie.subarray(0,pt*4),4,!0),ht._phase=new Se(Wt.subarray(0,pt),1,!0),We&&(ht.color=new Se(We.subarray(0,pt*3),3,!0));let ot=(fe,Ue,Ge)=>fe.isInterleavedBufferAttribute?new Ja(fe.data,fe.itemSize,fe.offset+Ue*fe.data.stride,fe.normalized):new Se(fe.array.subarray(Ue*fe.itemSize,Ge*fe.itemSize),fe.itemSize,fe.normalized),qt=J.userData||{},ao=n2(ht,Oe,r.scale,ee,Hh.value,nt),Pt=qt.bladeChunks&&qt.bladeChunks.length?qt.bladeChunks:[{bladeStart:0,bladeCount:P}],Ht=[];for(let fe=0;fe<Pt.length;fe++){let Ue=Pt[fe],Ge=Ue.bladeStart+Ue.bladeCount,{min:U,max:V}=wt(Ue.bladeStart,Ge),se=Ue.max?[0,1,2].map(ve=>Math.max(Ue.max[ve]-V[ve],U[ve]-Ue.min[ve],0)):[1,1,1],ce=Math.ceil(Ue.bladeCount/4),le=ke?Oe:we,he=Ue.bladeStart;for(;he<Ge;){let ve=he,Ke=0;for(;ve<Ge&&ve-he<ce;){let Xe=le[ve+1]-le[ve];if(Ke+Xe>65535)break;Ke+=Xe,ve++}ve===he&&(ve=he+1);let Fe=1048576,bt=ao(he,ve),{tileOf:dt}=bt,eo=new Float64Array(ve-he),Gt=0,ln=0,Qs=0;for(let Xe=he;Xe<ve;Xe++)st(Xe)&&(eo[Gt++]=(dt[Xe-he]*65536+Te[Xe])*Fe+(Xe-he),ln+=de[ae[Xe]]||0,Qs+=me[ae[Xe]]?.length||0);eo.subarray(0,Gt).sort();let Ka=new Uint16Array(ln*3+Qs),fn=new Float32Array(Gt),De=new Uint32Array(Gt),vt=new Uint32Array(Gt),Yt=ln*3,Ct=Oe[he],Bt=Oe[ve],jo=0,So=0,un=Yt;bt.first=new Uint32Array(bt.groups[0].length+1).fill(Gt),delete bt.tileOf;for(let Xe=0;Xe<Gt;Xe++){let Ao=he+eo[Xe]%Fe,Ko=Te[Ao];for(;So<=dt[Ao-he];)bt.first[So++]=Xe;let Sn=O[ae[Ao]],jr=Oe[Ao]-Ct;for(let Xo=0;Xo<Sn.length;Xo++)Ka[jo++]=jr+Sn[Xo];fn[Xe]=Math.fround(Ko/65535),De[Xe]=jo;let Xa=me[ae[Ao]];for(let Xo=0;Xo<Xa.length;Xo++)Ka[un++]=jr+Xa[Xo];vt[Xe]=un}let{min:$r,max:Js}=wt(he,ve);for(let Xe=0;Xe<3;Xe++)$r[Xe]-=se[Xe],Js[Xe]+=se[Xe];Ht.push({vA:Ct,vB:Bt,index:Ka,min:$r,max:Js,lodR1:fn,lodEnd:De,slimEnd:vt,whole:Yt,cells:bt}),he=ve}await bn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/Pt.length})}X.removeFromParent(),J.dispose(),Be.meadow=performance.now(),console.info(`meadow repack: ${P} blades, ${pt+" of "+W+(ke?" verts (phone: half the blades)":" verts")}, ${O.length} patterns, ${Ht.length} sub-chunks (uint16) expanded in ${(performance.now()-G).toFixed(0)} ms`),r.updateWorldMatrix(!0,!1);let vo=new Q;r.matrixWorld.decompose(new Q,new xo,vo),_.vertexColors=!0,_.needsUpdate=!0,Wa(_,"blade",!0,vo.toArray(),!0,!0,!0);let $o=[];Ht.forEach((fe,Ue)=>{let Ge=new Qe;for(let[se,ce]of Object.entries(ht))Ge.setAttribute(se,ot(ce,fe.vA,fe.vB));Lt&&Lt.paint(Ge,fe.vA,fe.vB),Ge.setIndex(new Se(fe.index,1)),fe.index=null;let U=new lt;U.min.set(...fe.min).divide(r.scale),U.max.set(...fe.max).divide(r.scale),Ge.boundingBox=U,Ge.boundingSphere=U.getBoundingSphere(new Mo),Ge.userData=I.userData;let V;Ue===0?(V=r,r.geometry=Ge):(V=new Le(Ge,r.material),V.name=r.name+"_c"+Ue,V.userData=r.userData,V.castShadow=r.castShadow,V.receiveShadow=r.receiveShadow,r.parent.add(V),V.position.copy(r.position),V.quaternion.copy(r.quaternion),V.scale.copy(r.scale),Is.push(V)),$o.push(V),or.push({mesh:V,c:fe})}),I.dispose(),console.info(`blades: ${$o.length} frustum-culled sub-chunks`),r.userData.keepPainted=!0,r.userData.shadowRole={material:z?.name,cast:!1,receive:!0,response:"meadow"};return}if(r.name===ue.nodes.meadowTable||r.parent?.name===ue.nodes.meadowTable){r.visible=!1;return}if(H){r.updateWorldMatrix(!0,!1);let X=new Q;r.matrixWorld.decompose(new Q,new xo,X);let J=await eu(r,bn);if(J){if(_.map=null,_.transparent=!1,Wa(_,"petal",!0,X.toArray(),!1,!0),A0){let Y=r.geometry.attributes._flower_root;A0.attach(r,O=>{let j=Math.sin(Y.getX(O)*12.9898+Y.getZ(O)*78.233)*43758.5453;return j-Math.floor(j)})}r.castShadow=!1;let I=Jf(r,J,!!A0);I&&(Us.push(I),Is.push(...I.meshes)),ye&&Fo.push(r,...I?.meshes||[])}else _.alphaTest=.5,_.forceSinglePass=!0}else if(r.parent&&r.parent.name===ue.nodes.island&&M&&!H){if(Jt){let X=Ef(r,n,Ur.island,xr.level.value);Po(X.material,gt,at,Ot,{leafy:!0,low:!0}),Ee.add(X),mo.push(X)}ut&&ut.sampleGround(r),Oo.grid||setTimeout(()=>{Oo.grid||Rg(r)},1500)}else if(r.name===ue.nodes.tree||A){Xt.init(qn.box),$l.push(r),Oo.trunk={x:os[0]+.2,z:os[2]+.03,r:cp,top:Xt.base+.55*Xt.height};let X=j0(r.geometry);Wa(_,"tree",!1,[1,1,1],!1,!1,!1,X);let J=new Qa({depthPacking:Ya,side:Ye});Wa(J,"tree",!1,[1,1,1],!1,!1,!1,X),J.customProgramCacheKey=()=>"wood-depth-v755";{let I=_.onBeforeCompile;_.onBeforeCompile=Y=>{I(Y),Y.uniforms.uBarkFlat=Fg,Y.vertexShader=Bg+Y.vertexShader.replace("#include <project_vertex>",Dg+"#include <project_vertex>"),Y.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}r.customDepthMaterial=J}else if(R){$l.push(r);let X=j0(r.geometry);Wa(_,"tree",ts(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X),B&&C&&Pg(M);let J=_.onBeforeCompile;if(_.onBeforeCompile=I=>{if(J&&J(I),B){I.uniforms.uOilSun=gt,I.uniforms.uOilLive=Ot,I.uniforms.uCanopyC=S0.centers,I.uniforms.uCanopyR=S0.radii,I.uniforms.uCanopyRight=S0.right,I.uniforms.uCanopyDepth=S0.depth;let Y=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
`:"",j=`uniform vec3 uOilSun; uniform float uOilLive;
`+(O&&O+Y+bs),N=ts(r.geometry,"_leaf_seed");I.vertexShader=j+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
`+I.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${ts(r.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${N?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             vCrest = treeGust(_leaf_pivot,0.);
             ${O&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),I.fragmentShader=fo+(O&&O+`varying float vShade;
`||Y)+Qu+`const float NEAR_LEVEL=${(ye?vc.phone:vc.full).toFixed(3)}; uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump, vCrest;
            `+I.fragmentShader.replace("#include <map_fragment>",rh).replace("#include <opaque_fragment>",`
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
              #include <opaque_fragment>`)}I.fragmentShader=I.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},B){let I=new Qa({depthPacking:Ya,map:M,alphaTest:.5,side:Ye});Wa(I,"tree",ts(r.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,X);let Y=I.onBeforeCompile;I.onBeforeCompile=O=>{Y(O),O.fragmentShader=O.fragmentShader.replace("#include <map_fragment>",rh)},I.customProgramCacheKey=()=>"leaf-depth-v223-"+r.name,r.customDepthMaterial=I}_.customProgramCacheKey=()=>"treecards-"+r.name,console.log(`tree cards: ${r.geometry.attributes.position.count} verts, tint ${T?"COLOR_0":"none"}, canopy ${Xt.height.toFixed(1)} m x ${Xt.uWidth.value.toFixed(1)} m`)}else r.name.includes(ue.substrings.clothes)&&(r.userData.shadowDynamic=!0,uu(_),rt.pending=r);let ne=T&&!M&&!K&&!(z?.name||"").startsWith(ue.prefixes.housePart)||H,te=r.userData.uniformPlaster||F||$||Z||K||R||ne;ye&&r.parent?.name===ue.nodes.island&&(_.defines={..._.defines,EASED:1}),te||Po(_,gt,at,Ot,{wind:r.name===ue.nodes.tree||A,turf:r.parent?.name===ue.nodes.island,glass:!!z?.name?.startsWith(ue.prefixes.houseWindow),roof:z?.name===ue.materials.roofPaint1||z?.name===ue.materials.roofPaint2,bark:A,soft:r.name.includes(ue.substrings.clothes),stiff:ye&&r.name.includes(ue.substrings.clothes),skim:z?.name===ue.materials.boat||z?.name===ue.materials.pier,trim:z?.name===ue.materials.houseRoofEdgeTrim,houseCentre:new Q(...jc.center),ground:r.parent?.name===ue.nodes.island?Jt:null,bank:{level:xr.level,time:It.t}}),r.userData.keepPainted=!0,r.userData.shadowRole={material:z?.name,cast:r.castShadow,receive:r.receiveShadow,response:R?"translucent canopy":ne?"meadow":te?"authored sun/fill":"shared sun/fill"};let q=r.geometry.userData.lod&&c.get(r.geometry.userData.lod.id),re=r.userData.uniformPlaster?"walls":z?.name===ue.materials.roofPaint1?"roof":null;if(re){a[re]=r;let X=r.geometry.attributes.position;for(let J of new Set([r.geometry.index,q?.near,q?.far]))J?.array&&Ff(J.array,I=>X.getZ(I)+3.52)}Wf(a.roof,a.walls),z?.name===ue.materials.ground&&_.side===Ye&&(_.side=l1,_.shadowSide=Ye,Nf(r,_,Ne)),q&&Gn?q.near?r.userData.lodPending={near:q.near,far:q.far||null}:q.far&&(r.userData.lod={near:r.geometry.index,far:q.far,on:"near"},Gn.add(r)):wn&&!q&&!ne&&!R&&!H&&r.geometry.index&&r.geometry.index.count>=El*3&&wn.push(r),Nr&&!ne&&!R&&!H&&r.geometry.index&&r.geometry.index.count>=El*3&&Nr.push(r)},d=await Lh;d&&await No.ready,qn=d&&sf(af(No,d),{keep:ye?$a.keep:1,phone:ye});let u=[];t.traverse(r=>{r.isMesh&&u.push(r)});let h=[],i=performance.now();for(let r=0;r<u.length;r++){let S=u[r];performance.now()-i>4&&(Ut({type:"stage",stage:"building",frac:r/u.length}),await Vn(),i=performance.now()),Ul=performance.now();let z=performance.now();await l(S),je&&h.push([S.name,Math.round(performance.now()-z)])}je&&(Be.visits=h.sort((r,S)=>S[1]-r[1]).slice(0,8)),Be.visited=performance.now(),Ee.add(t),mo.push(t),_e.doors=(()=>{let r=t.getObjectByName(ue.nodes.house);return r?Zn.map(S=>r.localToWorld(new Q(...S.at))):[]})(),o&&(_e.view=Fp(o,mt)),_e.door=_e.doors[0]||null;{let r=t.getObjectByName(ue.nodes.house);if(r){r.updateWorldMatrix(!0,!1);let S=r.matrixWorld.clone().invert(),z=new Q;Ir.setKeepOut((M,T)=>(z.set(M,r.matrixWorld.elements[13],T).applyMatrix4(S),z.x>-5.3&&z.x<8.32&&z.z>-8.18&&z.z<1.16))}}let m,p=!1;_e.prefetch=()=>{if(p||Ce.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;p=!0;let r=Yf(Pa);Pa&&Dl().catch(()=>{}),m=caches.open("isola-world").then(async S=>{if(await S.match(r))return null;let z=await fetch(r,{priority:"low"});if(!z.ok)return null;let M=0,T=Pa?1972072:1909312,C=await(z.body&&typeof TransformStream=="function"?new Response(z.body.pipeThrough(new TransformStream({transform(B,L){M+=B.byteLength,_e.state==="loading"&&(_e.progress=Math.max(_e.progress||0,.55*Math.min(M/T,1))),L.enqueue(B)}}))):z).blob();return C.size!==(Pa?1972072:1909312)?null:(S.put(r,new Response(C)).catch(()=>{}),C)}).catch(()=>null),m.then(()=>setTimeout(()=>{m=null},15e3))},_e.load=async()=>{if(_e.state!=="idle"||Ce.has("nohouse"))return;_e.state="loading",_e.t0=performance.now();let r=_e.T={};_e.progress=0;let S=m;m=null;let z,M=Oa;try{z=Ug();let T=import("./interior-QLR6FAYD.js");if(T.catch(()=>{}),Pa){let C=new(await Dl()).KTX2Loader().setWorkerLimit(Xs).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Me);M=new li().setMeshoptDecoder(No).setKTX2Loader(C)}let{loadInterior:A}=await T;await A({approaching:S,yieldTask:Vn,THREE:Ne,scene:Ee,loader:M,phone:Pa,still:Qt,levelsWorker:Ce.has("nolevels")?null:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,onProgress:C=>{_e.T===r&&_e.state==="loading"&&(_e.progress=Math.max(_e.progress,C))},root:t,collide:Oo,memoryTier:ye,marks:r,lookat:Jl,pose:Ce.get("interior"),renderer:Me,camera:ge,fly:po,clipAlso:[ue.nodes.meadow,ue.nodes.island],roof:{box:Vs,names:ue}}),_e.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-_e.t0)} ms`),_e.pending&&(Mn().show("100%",null),window.HOUSE_WALK.enter())}catch(T){_e.state="failed",Mn().hide(),console.error("the house failed to load",T)}finally{_e.pending&&(_e.pending=!1,qo.releaseMovement()),z?.(),M!==Oa&&M.ktx2Loader.dispose()}},(Ce.has("interior")||je&&Ce.has("scroll"))&&_e.load();let f=()=>{--Vl===0&&No.useWorkers?.(0),js&&js.dispose()},x=async()=>{let r=z=>Ut({type:"stage",stage:"warming",frac:z}),S;for(let z=0;z<2;z++)try{r(.035),S=await(M0||(Ia||Nh()).then(M=>ih(M,Xs)));break}catch(M){console.warn("meadow load",M),await Promise.allSettled([vi(vh),vi(xh)])}finally{M0=Ia=null}if(f(),!S){A2("The meadow could not load.");return}{r(.09);let z=S.scene;S=null,z.userData.terrainProfile!==qa.version&&console.warn("meadow: terrain profile "+z.userData.terrainProfile+" vs the core's "+qa.version);let M=[];z.traverse(T=>{T.isMesh&&M.push(T)});for(let T of M)await bn(),await l(T);if(r(.19),ut&&ut.clearMeadow(z,Lf),ra(z,new Set),or.length&&!Ce.has("capture")){z.updateMatrixWorld(!0);let T=or[0].mesh,A=Hf().filter(C=>C!==T.material).map(C=>If(T,C));await tc(Ne,Me,Ee,z,A,"meadow",null,C=>r(.19+.19*C)).catch(C=>console.warn("meadow staging",C))}Ee.add(z),mo.push(z),Be.meadowReady=performance.now(),Qf().then(T=>{T&&console.info(`cache: ${T} old world file${T>1?"s":""} removed`)})}};{let r=null,S=null;if(t.traverse(M=>{M.isMesh&&M.userData.treeBark&&(r=M),M.isMesh&&M.userData.treeCards&&(S=M)}),S&&qn){let M=tf(S.geometry,"_leaf_seed");$a.attach(S,T=>M.getX(T),!0)}r&&qn&&(r.userData.lod={near:r.geometry.index,far:qn.far,on:"near"},vr.add(r));let z=r&&await Wg;if(z&&(await No.ready,ah=rf(r,nf(No,z),ye)),r&&!r.castShadow){let M=gu(r.geometry.attributes.position,[31.38,of+.5,-3.01],10.5);M&&(Ee.add(M),Fo.push(M))}}Be.twigs=performance.now(),await Vn();let v=ef(t,ue);if(v){if(Eo.has("warp"))for(let r of v.spots)r.add(Ph(r,Vs));_l("setRoof",v.spots,v.yaw)}t.traverse(r=>{r.isMesh&&r.material?.name===ue.materials.chimneyFlue&&r.material.color.setHex(1971729)});{let r=t.getObjectByName(ue.nodes.house),S=null;if(t.traverse(z=>{z.isMesh&&z.material?.name===ue.materials.doorStep&&(S=z)}),r){r.updateWorldMatrix(!0,!1);let z,M,T=[];r.traverse(K=>{K.material?.name?.startsWith(ue.prefixes.houseWindow)&&K.geometry.attributes.position.count===4&&T.push(K),K.material?.name===ue.materials.houseRearDoor&&(z=K),K.material?.name===ue.materials.housePaintRetint&&(M=K)}),u2(t,ue,r);let A=cu(),C=b0=lu(),B=new Kr().setFromMatrix4(r.matrixWorld).invert();for(let K of[A,C])Wi(K.material,gt,at,fo,Ot,null,K===C),K.userData.houseWarp=!0,K.castShadow=!0,K.userData.keepPainted=!0,r.add(K),vr.add(K);A.userData.seenThrough=()=>!!window.HOUSE_WALK?.ajar,A.geometry.boundingSphere.radius+=.09,A.customDepthMaterial=new Qa({depthPacking:Ya,side:Ye});for(let K of[A.material,A.customDepthMaterial])Ld(K,Kt,It.t,B);let L=K=>Po(K,gt,at,Ot);um(Ne,L,r,T,!0);{let K=r.getObjectByName("window_beads");K&&Qi(K.geometry)}[M,z].forEach((K,ne)=>{if(K)for(let te of wm(K,Zn[ne],L,r))Gl?.add(te)});let{w:R,d:H}=kn,_=r.localToWorld(new Q(kn.x,0,kn.z)),D=new Q(1,0,0).transformDirection(r.matrixWorld),F=new Q(0,0,1).transformDirection(r.matrixWorld),$=new Ae(D.x,D.z).normalize();rn.c.value.set(_.x,_.z,$.x,$.y),rn.half.value.set(R/2+.06,H/2+.06),Jt&&(Jt.uniforms.uStoneFrame.value.copy(rn.c.value),Jt.uniforms.uStoneHalf.value.set(R/2,H/2));let Z=r.localToWorld(new Q((mt.x[0]+mt.x[1])/2,0,(mt.z[0]+mt.z[1])/2));if(rn.hc.value.set(Z.x,Z.z,$.x,$.y),rn.hh.value.set((mt.x[1]-mt.x[0])/2-.42,(mt.z[1]-mt.z[0])/2-.42),Jt&&(Jt.uniforms.uHomeFrame.value.copy(rn.hc.value),Jt.uniforms.uHomeHalf.value.copy(rn.hh.value)),S){S.updateWorldMatrix(!0,!1);let K=S.geometry.index?S.geometry.toNonIndexed():S.geometry.clone(),ne=r.matrixWorld.clone().invert().multiply(S.matrixWorld),te=K.attributes.position,q=new Q,re=new Q,X=[],J=-1e9,I=1e9;for(let O=0;O<te.count;O+=3){if([0,1,2].every(W=>(q.fromBufferAttribute(te,O+W).applyMatrix4(ne),ac.old(q.x,q.y,q.z))))continue;let j=0,N=0;for(let W=0;W<3;W++)q.fromBufferAttribute(te,O+W).applyMatrix4(ne),j+=q.x/3,N+=q.z/3;if(!(j>1.3&&j<3.16&&N>.62&&N<1.56)){X.push(O);continue}for(let W=0;W<3;W++)re.fromBufferAttribute(te,O+W).applyMatrix4(S.matrixWorld),J=Math.max(J,re.y),I=Math.min(I,re.y)}if(J>-1e8){let O=new Qe;for(let[G,ee]of Object.entries(K.attributes)){let oe=new ee.array.constructor(X.length*3*ee.itemSize);X.forEach((ae,ie)=>oe.set(ee.array.subarray(ae*ee.itemSize,(ae+3)*ee.itemSize),ie*3*ee.itemSize)),O.setAttribute(G,new Se(oe,ee.itemSize,ee.normalized))}S.geometry.dispose(),S.geometry=O,I-=.23;let j=J-I,N=_d(R,j,H);N.applyMatrix4(new Pe().makeBasis(D,new Q(0,1,0),F).setPosition(_.x,I+j/2,_.z)),N.applyMatrix4(S.matrixWorld.clone().invert());let P=S.material.clone();Wi(P,gt,at,fo,Ot),Rd(P);let W=new Le(N,P);W.name="IQ_door_step_stone",W.castShadow=S.castShadow,W.receiveShadow=S.receiveShadow,W.userData={...S.userData},W.position.copy(S.position),W.quaternion.copy(S.quaternion),W.scale.copy(S.scale),S.parent.add(W)}let Y=Zn.find(O=>O.tint&&O.frame===ue.materials.doorStep);if(Y){let O=S.geometry.index?S.geometry.toNonIndexed():S.geometry,j=O.attributes.position,N=r.matrixWorld.clone().invert().multiply(S.matrixWorld),P=new Q,W=[],G=[];for(let ee=0;ee<j.count;ee+=3){let oe=0,ae=0,ie=0,de=1e9;for(let be=0;be<3;be++)P.fromBufferAttribute(j,ee+be).applyMatrix4(N),oe+=P.x/3,ae+=P.y/3,ie+=P.z/3,de=Math.min(de,P.y);(oe>Y.x[0]-.08&&oe<Y.x[1]+.08&&ie>Y.hinge[1]-.105&&ie<Y.hinge[1]+.035&&de>Y.y[0]-.025&&ae>Y.y[0]+.01?G:W).push(ee)}if(G.length){let ee=me=>{let be=new Qe;for(let[ke,we]of Object.entries(O.attributes)){let Te=new we.array.constructor(me.length*3*we.itemSize);me.forEach((Re,Ie)=>Te.set(we.array.subarray(Re*we.itemSize,(Re+3)*we.itemSize),Ie*3*we.itemSize)),be.setAttribute(ke,new Se(Te,we.itemSize,we.normalized))}return be},oe=ee(W),ae=ee(G);for(let me of[oe,ae])me.computeBoundingSphere(),me.computeBoundingBox();O!==S.geometry&&O.dispose(),S.geometry.dispose(),S.geometry=oe;let ie=S.material.clone();ie.onBeforeCompile=S.material.onBeforeCompile,ie.customProgramCacheKey=S.material.customProgramCacheKey,ie.color.multiply(new Ze(...Y.tint)),ie.name=S.material.name+"_frame";let de=new Le(ae,ie);de.name="IQ_rear_door_frame",de.castShadow=S.castShadow,de.receiveShadow=S.receiveShadow,de.userData={...S.userData},de.position.copy(S.position),de.quaternion.copy(S.quaternion),de.scale.copy(S.scale),S.parent.add(de),Qi(ae)}}Qi(S.geometry)}}}je&&console.info("shadow audit "+JSON.stringify(Is.map(r=>({name:r.name,...r.userData.shadowRole,movingDepth:!!r.customDepthMaterial}))));{let r=t.getObjectByName(ue.nodes.island),S=new lt().setFromObject(r||t);Kt.init(S)}if(window.S=Ee,window.RENDERER=Me,window.CAM=ge,window.CTRL=Ql,window.PHYS={Wind:Ua,Grass:Kt,Tree:Xt,Cloth:rt,Part:C0},Gh(!0),Be.halve0=performance.now(),ye){let r=[];oc(Ee,S=>r.push(S),Gr);for(let S of r)pi(S,1024)&&await bn()}Be.halve=performance.now();let k=wn&&wn.length?Kp(Ee,wn):[],E=Nr&&Nr.length?Yp(Nr):null,y=r=>!!r.material?.name?.includes(ue.substrings.bark),g=r=>!!r.userData.sashRanges||(r.name===ue.nodes.island||r.parent?.name===ue.nodes.island)&&!r.userData.lod?.far||!!r.geometry.attributes._leaf_pivot||!!r.geometry.attributes._root3q||r===rt.mesh||r===rt.pending;if(Gn&&$n&&!Ce.has("fulldetail")){qs=kl(Tl(Ee,1500,g));for(let{o:r}of qs)(y(r)||r.name===ue.nodes.island||r.parent?.name===ue.nodes.island)&&(r.userData.keepThin=0)}Ol=Df(Is,ue),Il=[...Ol,...Us.flatMap(r=>r.meshes).map(r=>({mesh:r,drift:.95}))],b0&&(b0.geometry.computeBoundingBox(),Il.push({mesh:b0,drift:.35}));{let r=t.getObjectByName(ue.nodes.house);r&&(r.updateWorldMatrix(!0,!1),$s=as(r.matrixWorld))}Ee.traverse(r=>{let S=Bs(r,ue);S&&Qt.add(r,S)});let b=ra(Ee,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry,...k.map(r=>r.geometry)]));if(console.info(`memory: ${(b/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Be.release=performance.now(),Eo.has("warp")){let r=Vs,S={uHB0:{value:r.min.clone()},uHB1:{value:r.max.clone()}},z=T=>{Object.assign(T.uniforms,S);let A=/uniform mat4 uShMatrix/.test(T.vertexShader)&&/vShCoord\s*=/.test(T.vertexShader);T.vertexShader=`uniform vec3 uHB0, uHB1;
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
          #include <project_vertex>`)},M=T=>{if(T.userData.warped)return;T.userData.warped=!0;let A=T.onBeforeCompile,C=T.customProgramCacheKey.bind(T);T.onBeforeCompile=(B,L)=>{A&&A(B,L),z(B)},T.customProgramCacheKey=()=>C()+"-warp",T.needsUpdate=!0};Ee.traverse(T=>{if(!(!T.isMesh||!T.userData.houseWarp)){for(let A of Array.isArray(T.material)?T.material:[T.material])M(A);T.castShadow&&(T.customDepthMaterial?M(T.customDepthMaterial):(T.customDepthMaterial=new Qa({depthPacking:Ya}),M(T.customDepthMaterial),T.userData.shadowStatic=!0))}})}let w=ah;if(w&&(Ee.add(w),mo.push(w),Qt.add(w,1),vr.add(w)),Jt&&Eo.has("grass")){let r=Yd(At,Kt,n,ut?.footprint,Ur.island);Po(r.material,gt,at,Ot,{leafy:!0}),Ee.add(r),mo.push(r),Qt.add(r,Bs(r,ue));{let M=Qd(At,Kt,(T,A,C)=>na(T,A,n,ut?.footprint)<C,ye);Po(M.material,gt,at,Ot,{turf:!0}),Ee.add(M),mo.push(M),Qt.add(M,.2),Fo.push(M)}if(Ce.get("turf")!=="0"){let M=Jt.uniforms.uGroundBox.value;Na=D2(ye?"phone":"desk",{...Jt.uniforms,...C0.uniforms,uGardenBrush:Zo(),uTurfSun:gt,uWt:It.t,uWindMean:It.spd,uGustDir:It.gust,uGrassLean:Kt.uLean,uGrassFlut:Kt.uFlut,uGrassTex:Kt.uTex,uGrassMin:Kt.uMin,uGrassSize:Kt.uSize,uShMatrix:at.matrix,uShMap:at.map,uShSize:at.size,uShOn:at.on,uShLite:at.lite},B2(M,At,(T,A)=>na(T,A,n,ut?.footprint)),M),Ee.add(Na.group),mo.push(Na.group),je&&(window.TURF=Na)}let S=n&&em(At,Kt,n,ye,!0,O1.map(M=>M.foot));S&&(Po(S.material,gt,at,Ot,{turf:!0}),Ee.add(S),mo.push(S),R0.add(S),Qt.add(S,Bs(S,ue)));let z=ut&&nm((M,T)=>ut?.ground(M,T)??At(M,T),Kt,ye);z&&(Po(z.material,gt,at,Ot,{turf:!0}),Ee.add(z),mo.push(z),R0.add(z),Qt.add(z,Bs(z,ue)),ye&&Fo.push(z));{let M=_m(At,xr.level.value,(T,A,C)=>na(T,A,n,ut?.footprint)<C,ye,ut?.SEAT);Po(M.material,gt,at,Ot),Ee.add(M),mo.push(M),Qt.add(M,.05),ye&&Fo.push(M)}{let M=Gu(At,{level:xr.level,time:It.t},ye);Po(M.material,gt,at,Ot,{leafy:!0}),Ee.add(M),mo.push(M),M.userData.lod={near:M.geometry.index,far:new Se(new M.geometry.index.array.constructor(0),1),on:"near"},_0.add(M),Fo.push(M);let T=Vu(At,{level:xr.level},ye);T.userData.lod={near:T.geometry.index,far:M.userData.lod.far,on:"near"},Ee.add(T),mo.push(T),_0.add(T),Fo.push(T)}}(async()=>{Ut({type:"stage",stage:"warming"});let r=Promise.resolve(null);ut&&(r=ut.build().catch(R=>(console.error("station failed",R),null)));try{await x()}catch(R){console.error("meadow",R),On("The meadow could not load.");return}let S=await r;ut&&S&&(vr.add(ut.picnic),vr.add(ut.seat)),await Vn(),vr.update(ge),R0.update(ge),_0.update(ge);let z=Uf(Ne,Ee,ge,{hides:$s?.from(ge.position)?(R,H)=>!H.userData.houseWarp&&$s.hides(R):null,boxes:R=>Qt.boxesNow(R)});try{await ro.prepare(Ee,ge,z.now,$f(Me,Ee,qr.light))}catch(R){console.warn("compileAsync",R)}Be.compiled=performance.now();let M=[];if(oc(Ee,R=>{!R.isDataTexture&&!R.isVideoTexture&&!R.isCubeTexture&&R.version&&R.image?.width&&R.image?.height&&R.image.complete!==!1&&M.push(R)}),await Gf(Me,M,R=>Ut({type:"stage",stage:"warming",frac:.415+.15*R})),Be.uploaded=performance.now(),Be.programs=await Kf(Me,Vn),Be.bindings=performance.now(),!Ce.has("capture")){let R=u.filter(H=>H.visible&&!H.isSkinnedMesh&&!H.geometry.userData.dynamic&&!Array.isArray(H.material)&&H.geometry.attributes.position?.count>=16e3);if(R.length){let H=_=>Ut({type:"stage",stage:"warming",frac:.565+.185*_});await tc(Ne,Me,Ee,new Ho,R,"island",null,H).catch(_=>console.warn("island staging",_))}}Be.staged=performance.now(),Ut({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(R=>requestAnimationFrame(R));let T=performance.now();F0(),Be.warm=[Math.round(performance.now()-T)],Ut({type:"stage",stage:"warming",frac:.94});let A=Vf(Me.getContext());if(rt.pending){let R=rt.pending;await rt.prepare(R,Vn),rt.pending=null;let H=xu(D=>Po(D,gt,at,Ot));if(await ro.prepare(Ee,ge,[H]),Ee.add(H),mo.push(H),vr.add(H),ye&&(H.castShadow=!1,Fo.push(H)),!R.castShadow){let D=yu(rt);D&&(Ee.add(D),Fo.push(D))}let _=R.userData.lodPending;if(_&&Gn){R.userData.lodPending=null;for(let D of["near","far"])_[D]&&(_[D]=rt.line.thin(_[D]));R.userData.lod={near:_.near,far:_.far,on:"near"},R.geometry.setIndex(_.near),Gn.add(R)}}await A,Ut({type:"stage",stage:"warming",frac:1}),await Vn(),Be.warmed=performance.now(),nc(Ee,Me,Gr),setTimeout(()=>nc(Ee,Me,Gr),15e3),Be.ready=performance.now(),je&&Ce.has("brush")&&Vr.enter(),setTimeout(()=>jf(Me,z.later,R=>ro.prepareOne(R,Ee,ge)).then(R=>{Be.allPrograms=[R,performance.now()]},R=>console.warn("later shaders",R)).then(()=>Eu(Me,Vo?512:1024)).then(()=>ku(Me,Vo?512:1024)).catch(R=>console.warn("the close tiles",R)),250),!Ce.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let R=document.querySelector("meta[name=rooms]")?.getAttribute("content");R&&!Ce.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:R,fetchPriority:"low"}))},4e3),ut&&ut.layout&&_l("setCamp",ut.SEAT,ut.layout),Ag(),ut&&S&&import("./host-HG5ERF4T.js").then(({createSeat:R})=>{Dt=R({renderer:Me,camera:ge,scene:Ee,station:ut,sea:Go,pano:sn.panoTex,warm:H=>ro.prepare(Ee,ge,H),lens:(H,_,D)=>{I0.hold=1-H,ge.near=1.5+(D-1.5)*H,ge.fov=po.fov0+(_-po.fov0)*H,Zs()},onChange:H=>{Ir.setQuiet(H),H?qo.releaseMovement():qo.syncFromCamera()}}),je&&(window.FISHSEAT=Dt),Dt&&Ce.get("fish")==="seat"&&Dt.sit()}).catch(R=>console.warn("the fishing seat did not load",R)),ut&&je&&(window.STATION=ut);let C=(R,H)=>Math.round(Be[H]-Be[R]);console.info(`load: fetch ${C("t0","fetched")} ms, parse ${C("fetched","parsed")} ms, build ${C("parsed","visited")} ms, finish ${C("visited","ready")} ms (warm-up included)`),window.T_LOAD=Be;let B=document.getElementById("loading");if(B.style.opacity=0,setTimeout(()=>B.remove(),700),Ut({type:"ready"}),Ih.ready(),Gn&&!Ce.has("fulldetail")&&a2(Ee),N0.ready(),je&&Ce.get("off")){let R=new Set(Ce.get("off").split(","));if(R.has("post")&&qh(!1),R.has("mirror")&&(nt.noMirror=!0),R.has("shadow")&&(Me.shadowMap.enabled=!1),R.has("meadow"))for(let{mesh:H}of or)H.visible=!1;R.has("tree")&&Ee.traverse(H=>{H.isMesh&&H.geometry.attributes._tree_id&&(H.visible=!1)}),R.has("water")&&Go&&(Go.visible=!1),console.info("off: "+[...R].join(", "))}if(Oa.loadAsync("./fish.glb?v="+Kl).then(R=>{let H=null;R.scene.traverse(_=>{_.isMesh&&!H&&(H=_)}),H&&Ir.leap.setModel(H)}).catch(R=>console.warn("fish.glb did not load; no fish leaps",R)),E){for(let R of E)Qt.has(R.o)&&(R.corners=R.positions.slice());Be.lightenPending=!0,Zp(E,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Cg,moving:Nr.filter(R=>R.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||R===rt.mesh||R===rt.pending)}}).then(R=>{Be.mirrorFar=R;for(let H of E)H.o.userData.lod&&ql.add(H.o),H.corners&&(Qt.levelsOf(H.o,H.corners),H.corners=null);console.info("mirror levels (desktop): "+R.map(H=>`${H[0]} ${H[1]} -> ${H[2]}`).join("; ")+` in ${R[0]?R[0][3]:0} ms`)},R=>console.warn("mirror levels failed; the mirror keeps every triangle",R)).finally(()=>{Be.lightenPending=!1})}let L=()=>{if(!qs)return;let R=Tl(Ee,1500,_=>g(_)||qs.some(D=>D.o===_)).filter(_=>_.geometry.attributes.position.array),H=rt.mesh?.userData.lod?[rt.mesh]:[];Qp([...qs,...kl([...R,...H])],{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,each:_=>{_.o.userData.lod.fine&&Gl.add(_.o),Qt.has(_.o)&&Qt.levelsOf(_.o,_.positions)}}).then(_=>{Be.eyeLevels=_,console.info("eye levels (phone): "+_.map(D=>D.join(" ")).join("; ")+` in ${_.ms} ms`)},_=>console.warn("no eye levels; the near ones stay",_))};if(wn?.length||L(),wn&&wn.length){Be.lightenPending=!0;let R=(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry;Xp(wn,k,{workerUrl:new URL("./simplify-worker.js?v="+Io,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([R])}).then(H=>{Be.lightened=H;for(let _ of wn)_.userData.lod&&(Gn.add(_),Qt.levelsOf(_));console.info("lightened (phone): "+H.map(_=>`${_[0]} ${_[1]} -> ${_[2]} near / ${_[3]} far tris`).join("; ")+` in ${H[0]?H[0][4]:0} ms`)},H=>{console.warn("lightening failed; the phone keeps every triangle",H),ra(Ee,new Set([(rt.mesh||rt.pending)&&(rt.mesh||rt.pending).geometry]))}).finally(()=>{Be.lightenPending=!1,Be.lighten=performance.now(),L()})}if(an.readyAt||(an.readyAt=performance.now()),ye){let R=new so,H=new Pe,_=new Mo;rt.seen=()=>{let D=rt.mesh;return!D||D.castShadow||!D.visible?!!D&&D.castShadow:(D.geometry.boundingSphere||D.geometry.computeBoundingSphere(),_.copy(D.geometry.boundingSphere).applyMatrix4(D.matrixWorld),_.radius+=1,H.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),R.setFromProjectionMatrix(H),R.intersectsSphere(_))}}Ce.get("tier")==="phone"&&cn.wholeLadder()})()},e=>{vi(Bl),console.error("island_world.glb failed to parse",e),On("The island could not load.")});var Oh=!0,ro=mp({renderer:Me,samples:je&&+Ce.get("msaa")||(ye&&!Yl?4:2),halfKuwahara:!1});yh=!0;qf(ro.target);je&&(window.POST=ro);var Ih=sp({renderer:Me,scene:Ee,extraTextures:Gr,build:Io,overlay:Ce.has("stats"),tier:()=>({memory:ye,touch:document.body.classList.contains("touch"),applied:an.applied,ladderOn:an.on}),load:()=>Be,targets:()=>{let e=Me.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...ro.targets()),Go){let o=Go.getRenderTarget();t.push({name:"mirror",w:o.width,h:o.height,bpp:8})}return qr.light&&qr.light.shadow.map&&t.push({name:"shadow",w:qr.light.shadow.mapSize.x,h:qr.light.shadow.mapSize.y,bpp:8}),H0.cache&&t.push({name:"shadow cache",w:H0.cache.width,h:H0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(It.on=!1);kh();function qh(e){Oh=e}var{SUN:qr,placeSun:jg,setLiveLight:Gh,updateShadowMapSize:Kg,updateShadowUniforms:Xg}=Ep({scene:Ee,oilSun:gt,plasterLive:Ot,visibleSunOn:Zl,shadow:at,knobs:nt}),H0=zp({renderer:Me,light:qr.light,knobs:nt});je&&(window.SHADOW_CACHE=H0);{let e=Me.shadowMap,t=e.render,o=Xt,n=new Ae,a=o.uBranch.value.map(()=>new Ae);e.render=function(...c){if(!(ye&&nt.shadowHold&&nt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,c);let s=o.uFlutter.value,l=[ct.heave.value,ct.roll.value,ct.pitch.value];n.copy(o.uTrunk.value),o.uTrunk.value.set(0,0),o.uBranch.value.forEach((d,u)=>{a[u].copy(d),d.set(0,0)}),o.uFlutter.value=0,ct.heave.value=ct.roll.value=ct.pitch.value=0;try{return t.apply(this,c)}finally{o.uTrunk.value.copy(n),o.uBranch.value.forEach((d,u)=>d.copy(a[u])),o.uFlutter.value=s,[ct.heave.value,ct.roll.value,ct.pitch.value]=l}}}if(je){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:Q,MathUtils:Yo,camera:ge,FLY:po,setCamMode:zh,restoreHero:e1,LOOKAT:Jl,HOME_DROP:Sh,postMat:ro.material,Wind:Ua,WIND:It,placeSun:jg,HORIZON:I0,applyHorizon:Zs,COLLIDE:Oo,groundY:At,windowVariants:ji,TERRAIN_PROFILE:qa,setPainterly:qh,setLiveLight:Gh,VISIBLE_SUN:Ys,BUILD:Io})}var Yg=document.getElementById("fps"),E0=0,Hl=performance.now(),Or=performance.now(),Fr=0,Gs=0,Fa=Vo;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Or=performance.now()},{passive:!0});var ch=0,z0=performance.now(),Cl=new Q;function Vh(){if(!_e.door||_e.state==="ready"||_e.pending||Ce.has("nohouse"))return;ge.getWorldDirection(Cl);let e=!1;for(let t of _e.doors){let o=t.x-ge.position.x,n=t.z-ge.position.z,a=Math.hypot(o,n);a>30||Math.abs(ge.position.y-t.y)>3||(_e.state==="idle"&&a<20&&_e.prefetch(),a<4.5&&o*Cl.x+n*Cl.z>.35*a&&(e=!0))}_e.byDoor=e,e?Mn().show(_e.state==="failed"?"try again":F1.in,()=>{po.on||zh("fly"),qo.releaseMovement(),_e.pending=!0,Mn().show("0%",null),_e.state==="failed"&&(_e.state="idle"),_e.load()}):Mn().hide()}var k0=Xf(Me.getContext()),lh={position:new Q,rotation:new xo,projection:new Pe,w:0,h:0,remember(){this.position.copy(ge.position),this.rotation.copy(ge.quaternion),this.projection.copy(ge.projectionMatrix),this.w=Me.domElement.width,this.h=Me.domElement.height},unchanged(){return this.w===Me.domElement.width&&this.h===Me.domElement.height&&this.position.distanceToSquared(ge.position)<1e-8&&1-Math.abs(this.rotation.dot(ge.quaternion))<1e-10&&this.projection.equals(ge.projectionMatrix)}};Me.setAnimationLoop(e=>{if(!Be.ready)return;let t=window.SCROLL;if(t?.busy&&!t.open&&(Or=performance.now(),t.inside)){Gs=Fr=0,z0=Or,t.frame(e);return}let o=k0.ready(),n=performance.now(),a=_e.pending&&_e.state==="loading";if(a&&(Mn().show(Math.min(99,Math.round(100*_e.progress))+"%",null),(!o||!cn.resizePending)&&lh.unchanged()&&(k0.slow||_e.view?.covered(ge)))){Gs=Fr=0,z0=n;return}(qo.active()||Ga?.busy||Vr.busy||Dt&&Dt.moving)&&(Or=n);let c=!(Dt&&Dt.busy)&&n-Or>(Fa?2e4:2e3),s=nt.dragFps!==!1&&n-Or<400,d=c&&window.HOUSE_WALK?.cat?.inAction()?Fa?1e3/30:1e3/60:Fa?1e3/20:1e3/30,u=a?1e3/12:c?d:Fa&&!s?1e3/30:0;if(je&&(window.__rest={idle:c,minInterval:u,sinceInput:Math.round(n-Or),touch:Fa}),e>0||(e=n),u||(Fr=0),u){if(e<Fr-4)return;Fr=e-Fr>u?e+u:Fr+u}let h=performance.now(),i=Gs?e-Gs:h-z0;Gs=e;let m=i/1e3,p=Math.min(m,c?1/15:1/30),f=Math.min(m,.1);if(an.on&&an.readyAt&&h-an.readyAt>3e3&&!c&&!a&&cn.tierStep(i,h,Fa?40:20),an.readyAt&&Ih.frame(i),z0=h,Vr.active){It.on&&(Ua.step(p),rt.step(p)),Vr.held||Nl(f),o&&(E0++,F0(e));return}It.on&&(ch+=p,Ua.step(p),Kt.step(p),Xt.step(p),rt.step(p)),It.t.value=ch,sn.update(f),Ir.update(f),B0?.update(f),o&&Uh(),Dt&&Dt.busy?Dt.tick(f):(po.on?Nl(f):_h(f),Vh(),ho.tick(f)),Ga?.tick(f),C0.update(ge.position,h/1e3),h-Hl>=500&&(Yg.textContent=`${Math.round(E0*1e3/(h-Hl))} fps \xB7 wind ${Ua.U.toFixed(1)} m/s`,E0=0,Hl=h),!po.on&&!(Dt&&Dt.busy)&&(Ql.update(),Th(null)),Dt&&Dt.near(ge.position),Hg(),o&&(E0++,F0(e),t?.busy&&t.after(p),_e.state==="loading"||_e.state==="idle"&&_e.byDoor?(lh.remember(),k0.submitted()):k0.clear())});var T0=!0,fh=-1,uh=0,jl=0;function Uh(){cn.resizeForFrame()&&(ge.aspect=innerWidth/innerHeight,po.fov0=Eh(ge.aspect),Dt?.busy||(ge.fov=po.fov0),Zs(),ho.refit())}function F0(e=performance.now()){if(cn.resizePending&&Uh(),Vr.active)return Vr.draw(e);window.HOUSE_WALK?.cat?.advance(e),jl++;let t=.5*Me.domElement.height*Math.abs(ge.projectionMatrix.elements[5]),o=$a.update(Math.hypot(ge.position.x-Xt.cx,ge.position.z-Xt.cz),t);if($a.main(),ye){A0.update(ge);let l=Gn.update(ge),d=performance.now();(nt.shadowHold&&nt.shadowEveryFrame!==!0?l||Math.abs(o-fh)>.05||d-uh>4e3:nt.shadowEveryFrame!==!1||(jl&1)===1)&&(T0=!0,fh=o,uh=d),Me.shadowMap.autoUpdate=!1,Me.shadowMap.needsUpdate=T0,T0=!1}vr.update(ge)&&(T0=!0),nt.eyeLevel!==!1&&(ql||Gl)?.eye(ge,t,nt.eyePx),R0.update(ge),_0.update(ge);for(let l of Us)l.update(ge);Va&&Va.updateCamera(ge,xr.level,Dt?.busy,Dt&&ut.SEAT),Kg(),Xg(),Xm(It.t.value),P0.value=nt.lodOff?0:1,nt.mirrorKeep!==void 0&&(a1.value=nt.mirrorKeep),ec(ge,1,P0.value>=.5,nt.lodRangeOff),Na?.update(ge,Me);let n=window.HOUSE_WALK,a=(n?n.byClosedWall:_e.byDoor)&&nt.doorView!==!1&&_e.view,c=nt.roomView!==!1&&n?.windows,s=Dt?.seated&&!ye&&Me.shadowMap.autoUpdate&&nt.bankShadows!==!1&&kp(ge,gt.value,Xt);try{if(s)for(let d of $l)d.castShadow&&(Ll.push(d),d.castShadow=!1);let l=nt.sightLines===!1?null:Ol;a&&a.begin(ge,Go,or,Us,l),c&&c.begin(ge,n.doors,Me.shadowMap,mo,Go,or,Us,nt.roomInMirror?null:Fo,nt.roomRanges!==!1,l,_e.view,nt.storeys!==!1?n.storeys:null),nt.turfCut!==!1&&Na?.cut(wh(ge)),Oh?ro.render(Ee,ge,nt):Me.render(Ee,ge)}finally{for(;Ll.length;)Ll.pop().castShadow=!0;kg(),c&&c.end(),a&&a.end()}}window.RENDER_ONCE=F0;je&&(window.BODIES=Qt);window.STEP=e=>{po.on?Nl(e):_h(e),Vh()};window.HOUSE=_e;dh();
