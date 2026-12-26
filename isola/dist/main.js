import{$ as p1,A as Xl,B as $l,C as Ji,D as n1,E as r1,F as Xi,G as a1,H as s1,I as i1,J as Zl,K as c1,L as l1,M as Cr,N as Oa,O as Wa,P as $i,Q as d1,R as Zi,U as h1,Z as m1,a as $n,b as yt,ba as t0,c as $A,ca as g1,d as Jr,da as v1,ea as x1,fa as y1,g as we,ga as w1,h as Qt,ha as E1,i as Xr,ia as b1,j as ZA,ka as Ua,l as tn,la as o0,ma as ec,n as on,na as n0,o as ho,oa as B1,p as Dn,pa as I1,qa as tc,ra as C1,sa as oc,t as Ki,u as zn,v as e1,w as Yi,x as t1,y as o1,z as fn}from"./chunk-UHVO3DCY.js";import{a as ji,b as Jl,c as f1,d as e0,e as A1,f as u1}from"./chunk-LMJNKKNI.js";import{$ as TA,A as Ho,Ab as Vi,B as La,Ba as LA,Bb as Xn,C as Tn,Ca as xt,Cb as jA,D as yA,Da as Gi,E as wA,Ea as Oi,F as EA,Fa as uo,Fb as JA,G as bA,Ga as No,H as BA,Hb as Ga,I as IA,Ia as FA,J as CA,Ja as Wi,K as SA,Ka as jr,Kb as Yl,L as Ul,La as qt,Lb as XA,M as MA,Ma as HA,Mb as jl,Na as NA,Nb as Ye,Oa as Na,Pa as PA,Qa as Jn,S as Yr,T as br,U as Eo,Ua as Ro,V as RA,W as QA,Wa as GA,X as kA,Ya as OA,Z as Fa,Za as WA,_ as ql,a as qr,aa as zt,b as Vr,ba as ze,bb as UA,c as fA,ca as Br,cb as Vl,d as AA,db as qA,e as uA,eb as VA,f as Wl,fa as gt,fb as Ui,g as at,ga as Ir,gb as KA,h as dA,ha as DA,i as hA,ia as no,ib as qi,j as mA,ja as j,jb as Qo,k as pA,ka as At,kb as Kl,l as gA,la as Yt,m as vA,ma as Pi,n as Ws,na as et,o as Yn,ob as Pa,pa as Ha,q as jn,qa as lt,sa as ut,t as Ot,ta as Us,ua as He,v as Ni,va as zA,w as go,wa as _A,x as xA,xa as De,y as Kr,ya as nt,z as Fo,za as Re,zb as YA}from"./chunk-W3DDAQ6W.js";import"./chunk-WOT6VMZA.js";function S1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let s=[],i=[],d=new Map,u=o.attributes.position,A=new j;for(let I=0;I<a.count;I+=3){let b=a.getX(I),g=Math.floor(r.getX(b)/12)*128+Math.floor(r.getZ(b)/12),w=d.get(g);w||(w={box:new At,indices:[],ordinal:[],far:[],starts:[]},d.set(g,w));let E=t?.get(b);if(E){for(let v=0;v<E.length;v+=3)i.push(I),w.starts.push(I);w.far.push(...E),s.push(...E)}w.ordinal.push(I);for(let v=I;v<I+3;v++){let l=a.getX(v);w.box.expandByPoint(A.fromBufferAttribute(u,l)),w.indices.push(l)}}if(d.size<2)return null;let c=s.length?Uint32Array.from(i):null;c&&o.setIndex(new He(new a.array.constructor(s),1));let f=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[I,b]of d){let g=new nt;for(let[B,C]of Object.entries(o.attributes))g.setAttribute(B,C);let w=b.indices.length,E=new a.array.constructor(w+b.far.length);E.set(b.indices),E.set(b.far,w),g.setIndex(new He(E,1)),g.setDrawRange(0,w),g.boundingBox=b.box,g.boundingSphere=b.box.getBoundingSphere(new Yt);let v=b.box.clone().applyMatrix4(e.matrixWorld).getSize(A);g.boundingSphere.radius=(v.length()*.5+.52)/f;let l=new Re(g,e.material);l.name=e.name+"_field_"+I,l.position.copy(e.position),l.quaternion.copy(e.quaternion),l.scale.copy(e.scale),l.updateMatrix(),l.matrixAutoUpdate=!1,l.customDepthMaterial=e.customDepthMaterial,l.castShadow=e.castShadow,l.receiveShadow=e.receiveShadow,l.renderOrder=e.renderOrder,l.userData=e.userData,e.parent.add(l);let y=b.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:l,ordinal:Uint32Array.from(b.ordinal),offset:w,region:y,far:b.starts.length?Uint32Array.from(b.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function x(I,b){let g=0,w=I.length;for(;g<w;){let E=g+w>>>1;I[E]<b?g=E+1:w=E}return g*3}function p(I){let b=n?o.drawRange.count:1/0,g=I.position.distanceTo(h.center)>h.radius+21;e.visible=g,g&&c&&o.setDrawRange(0,x(c,b));for(let w of m){let{mesh:E,ordinal:v,offset:l,region:y,far:B}=w;if(g){w.small=!!B,E.visible=!1;continue}w.small=B&&y.distanceToPoint(I.position)>(n?w.small?10:13:w.small?15:19);let C=x(w.small?B:v,b);E.geometry.setDrawRange(w.small?l:0,C),E.visible=C!==0}}return{meshes:m.map(I=>I.mesh),update:p}}var qs=2*Math.PI,{sin:An,cos:qa}=Math,$r=e=>e-Math.floor(e),Va=e=>Math.min(1,Math.max(0,e));function Sg(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function M1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=Sg(n.userData.plants),a=new j,s=e.matrixWorld.clone().invert(),i=r.length*86,d=new Float32Array(i*3),u=new Float32Array(i*3),A=new Uint16Array(i*2),c=new Uint16Array(i),f=new Uint8Array(i),m=new Uint8Array(i),h=new Uint8Array(i),x=new Uint32Array(r.length*3*80),p=0,I=0,b=0;function g(E,v,l){x[I++]=E,x[I++]=v,x[I++]=l}for(let E of r){let oe=function(ne,xe,ue,Me,Y,fe,Ce,_e){let ke=p++;return a.set(ne,xe,ue).applyMatrix4(s),d[ke*3]=a.x,d[ke*3+1]=a.y,d[ke*3+2]=a.z,u[ke*3]=v,u[ke*3+1]=l,u[ke*3+2]=y,A[2*ke]=Math.round(65535*Va(fe)),A[2*ke+1]=Math.round(65535*Va(Ce)),c[ke]=Math.round(65535*Va(Me)),f[ke]=Y,h[ke]=N,m[ke]=Math.round(255*Va(_e/1.5)),ke},Z=function(ne,xe,ue,Me,Y){let fe=oe(ne,xe,ue,Me,0,0,Y,.74);oe(ne,xe,ue,Me,0,1,Y,1.08),ee>=0&&(g(ee,ee+1,fe),g(fe,ee+1,fe+1)),(Y===0||Y===.61||Y===.95||Y===1)&&$.push(fe),ee=fe},ve=function(ne,xe,ue,Me,Y,fe,Ce,_e){let ke=qa(ne),tt=An(ne),$e=xe*ke-ue*tt,Pe=xe*tt+ue*ke,ct=$e*Ae+Me*ie;return oe(q+P*(R*ct-_*Pe),W+P*(Me*Ae-$e*ie),V+P*(_*ct+R*Pe),1,Y,fe,Ce,_e)};b&&!(b%32)&&await t(),b++;let{x:v,y:l,z:y}=E,B=$r(An(21.92*v+43.17*y)*31415.926),C=$r(B*23.47),S=$r(B*137.16),Q=$r(B*317.13)*qs,R=qa(Q),_=An(Q),M=An(1.13*v+.62*y)*An(.84*y-.45*v),D=B<.1+.15*Math.max(0,M)?3:B>.96+.1*Math.min(0,M)?4:E.yellow??C>.5?2:1,T=D===4,k=D===2,F=D===3,L=E.n&&E.h/E.n>.13&&E.h/E.n<.65,H=(L?E.h/E.n:.32+.1*C)*(.96+.28*(S-.42)+.068*M+(T?.19:k?-.04:F?-.08:0)),P=(.046+.018*C)*Va(H*3.8+.14)*(T?.66:F?.77:k?.87:1),N=Math.round(255*Va(H*2.45)),G=L?Math.min(.76,.57*H/Math.max(.001,Math.hypot(E.dx,E.dz)/E.n)):0,O=L?E.dx*G/E.n:.07*R,K=L?E.dz*G/E.n:.07*_,U=(T?.07:.022)+.012*C,q=v+O+R*U,W=l+H,V=y+K+_*U,te=p,ae=[],$=[];o.set(te,ae);let ee=-1;for(let ne of[0,.32,.61,.82]){let xe=ne*ne,ue=ne*(1.16-.16*ne),Me=T?.028*xe:U*xe,Y=v+O*ue+R*Me,fe=l+ne*H,Ce=y+K*ue+_*Me;if(Z(Y,fe,Ce,xe,ne),ne===0||ne>.7)continue;let _e=Q+(ne<.5?2.56:-.42)+S*.8,ke=qa(_e),tt=An(_e),$e=(ne<.5?.096:.072)*(.71+.49*C),Pe=(ht,rt,mt,Ct)=>oe(Y+(ke*ht-tt*rt)*$e,fe+mt*$e,Ce+(tt*ht+ke*rt)*$e,xe,6,.5+rt*1.98,ht,Ct),ct=Pe(0,0,0,.67),Xe=Pe(.51,-.24,.37,.87),he=Pe(.52,0,.31,1.18),Ve=Pe(.55,.22,.4,.74),Ge=Pe(1,0,.73+S*.19,1.21);ae.push(ct,Xe,Ge,ct,Ge,Ve),g(ct,Xe,he),g(ct,he,Ve),g(Xe,Ge,he),g(he,Ge,Ve)}T&&(Z(q-.073*R,W+.002,V-.073*_,.86,.91),Z(q-.046*R,W+.026,V-.046*_,.96,.95),Z(q-.022*R,W+.014,V-.022*_,.995,.98)),Z(q,W,V,1,1);for(let ne=1;ne<$.length;ne++){let xe=$[ne-1],ue=$[ne];ae.push(xe,xe+1,ue,ue,xe+1,ue+1)}let de=T?1.85+.28*C:.108+.5*$r(B*52.1),Ae=qa(de),ie=An(de),me=ve(0,0,0,-.145,7,.5,0,.68),Se=p;for(let ne=0;ne<5;ne++)ve(ne*qs/5,.306,0,.066,7,ne/4,1,.89+.19*An(ne*3+Q));for(let ne=0;ne<5;ne++)g(me,Se+ne,Se+(ne+1)%5);let Ie=T||k||F?5:8,Be=T?1.25:k?.71:F?.28:.31+.12*S,se=ve(0,0,0,0,D,.5,0,.73),pe=[];for(let ne=0;ne<Ie;ne++){let xe=B*qs+qs*ne/Ie,ue=.91+.167*$r(B*27+9.13*ne),Me=(F?.335:T?.548:k?.5:.271)*ue,Y=Be*(.77+.47*$r(ne*4.31+17*B)),fe=.99+.161*qa(xe+Q-.45)+.103*An(ne*71.3+B),Ce=(Xe,he,Ve,Ge)=>ve(xe,Xe*ue,he*Me,Ve,D,.5+.5*he,Xe,Ge*fe),_e=Ce(.43,-.89,.39*Y,.85),ke=Ce(.45,.91,.42*Y,.98),tt=Ce(.748,-1,.8*Y+.09,1.12),$e=Ce(.787,.98,.82*Y+.073,.96),Pe=Ce(.96,-.491,Y+.032,1.18),ct=Ce(1,.4,.906*Y,1.02);if(pe.push(tt,ct),k||T){let Xe=Ce(.591,0,.34*Y,.81);g(se,_e,Xe),g(se,Xe,ke),g(_e,tt,Xe),g(tt,Pe,Xe),g(Xe,Pe,ct),g(Xe,ct,$e),g(Xe,$e,ke)}else g(se,_e,ke),g(_e,tt,Pe),g(_e,Pe,ke),g(ke,Pe,ct),g(ke,ct,$e)}for(let ne=0;ne<pe.length;ne++)ae.push(se,pe[ne],pe[(ne+1)%pe.length]);let re=ve(0,0,0,0,5,.5,.5,.48),le=ve(0,0,0,T?.53:k?.302:.244,5,.5,.5,1.19),ge=p,Qe=T?5:k?6:8,Te=T?.107:k?.163:.193+.022*C,Fe=T?.344:k?.192:.122;for(let ne=0;ne<Qe;ne++){let xe=qs*ne/Qe;ve(xe,Te,0,Fe+.025*(ne%2),5,.5+.5*qa(xe),.5+.5*An(xe),.89+.137*An(xe))}for(let ne=0;ne<Qe;ne++){let xe=ge+ne,ue=ge+(ne+1)%Qe;g(le,xe,ue),g(re,ue,xe)}}if(p>i||I>x.length)throw Error("Flower field exceeded its bounds");let w=(E,v,l,y=!1)=>n.setAttribute(E,new He(v.subarray(0,p*l),l,y));return w("position",d,3),w("_flower_root",u,3),w("uv",A,2,!0),w("_flower_flex",c,1,!0),w("flowerForm",f,1),w("flowerWind",h,1,!0),w("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new He(p<=65535?Uint16Array.from(x.subarray(0,I)):x.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var R1=`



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
`;var Mg=.35,Rg=.7,Vs={top:7.75,fall:.812,ridge:-3.52};function Qg(e=0){let t=Mg+e,[n,o]=yt.x,[r,a]=yt.z,s=Math.SQRT1_2,i=Math.hypot(1,Vs.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let c=u>0?o-t:n+t,f=A>0?a-t:r+t;d.push([u*s,0,A*s,s*(u*c+A*f-Rg)])}for(let u of[1,-1])d.push([0,1/i,u*Vs.fall/i,(Vs.top-1.3*e+u*Vs.fall*Vs.ridge)/i]);return d}var kg=.55;function Ks(e,t=0){let n=t?null:Ks(e,kg),o=new Br().setFromMatrix4(e),r=new j().setFromMatrixPosition(e),a=new j,s=Qg(t).map(([b,g,w,E])=>(a.set(b,g,w).applyMatrix3(o),[a.x,a.y,a.z,E+a.dot(r)])),i=s.length,d=new Float64Array(i),u=Float64Array.from(s.flat()),A=e.clone().invert(),c=0,f=0,m=0;function h(b){if(a.copy(b).applyMatrix4(A),a.x>yt.x[0]-.1&&a.x<yt.x[1]+.1&&a.z>yt.z[0]-.1&&a.z<yt.z[1]+.1)return!1;n?.from(b),c=b.x,f=b.y,m=b.z;for(let g=0;g<i;g++)d[g]=s[g][0]*c+s[g][1]*f+s[g][2]*m-s[g][3];return!0}function x(b,g,w){let E=0,v=1;for(let l=0,y=0;l<i;l++,y+=4){let B=d[l],C=u[y]*b+u[y+1]*g+u[y+2]*w-u[y+3];if(B>0){if(C>=0)return!1;let S=B/(B-C);S>E&&(E=S)}else if(C>0){let S=B/(B-C);S<v&&(v=S)}if(E>=v)return!1}return!0}function p({min:b,max:g}){if(!x((b.x+g.x)/2,(b.y+g.y)/2,(b.z+g.z)/2))return!1;for(let w=0;w<8;w++)if(!x(w&1?g.x:b.x,w&2?g.y:b.y,w&4?g.z:b.z))return!1;return!0}function I({min:b,max:g}){for(let w=0,E=0;w<i;w++,E+=4)if(d[w]>0&&u[E]*(u[E]>0?b.x:g.x)+u[E+1]*(u[E+1]>0?b.y:g.y)+u[E+2]*(u[E+2]>0?b.z:g.z)-u[E+3]>=0)return!0;return!1}return{from:h,hides:p,apart:I,through:x,solid:!0,self:n}}var{cos:nc,sin:Ka,abs:Q1,PI:Tg}=Math,Zn=-1.921;function k1(e,t,n){function i(A,c,f,m,h,x,p=.004){let I=we(...A),b=we(...c).sub(I),g=b.length();b.normalize();let w=(Q1(b.y)>.92?we(0,0,1):we(0,1,0)).cross(b).normalize(),E=b.clone().cross(w),v=f/2,l=m/2,y=p,B=[[-v,-l+y],[-v+y,-l],[v-y,-l],[v,-l+y],[v,l-y],[v-y,l],[-v+y,l],[-v,l-y]],C=Ka(8*x)*.246,S=nc(7*x)*.726,Q=(_,M)=>{let[D,T]=B[M%8],k=I.clone().addScaledVector(b,g*_).addScaledVector(w,D).addScaledVector(E,T),F=k.z<.798?.63:1,L=.53+.29*(1+T/l)+.18*Q1(D)/v+.06*nc(x);return t(k,h,F*L,g*(_-.5)+C,S+.73*T+.64*D,-42,x)},R=e.mark().vertex;for(let _=0;_<8;_++)Q(0,_),Q(1,_);for(let _=0;_<8;_++){let M=R+_*2,D=R+(_+1)%8*2;e.face(M,D,M+1,D+1,!1),_>0&&_<7&&(e.face(R,D,M,void 0,!1),e.face(R+1,M+1,D+1,void 0,!1))}for(let _=0;_<16;_+=4){let M=R+_,D=R+(_+4)%16;e.farFace(M,D,M+1,D+1)}e.farFace(R,R+12,R+4,R+8),e.farFace(R+1,R+5,R+13,R+9)}function d(A,c,f,m){e.grid(3,8,(h,x)=>{let p=Qt*h,I=m*(1-.93*x*x*x),b=we(A+I*nc(p),c+I*Ka(p),f+m*(1.71*x-1.56*x*x)-.001);t(b,x===1?5650464:x>0?13215074:5390387,.95+.31*Ka(p))},!1)}let u=Zn;for(let A of[-1,1]){let c=u+A*.322;i([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),i([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),i([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),d(c,.252,.793,.007)}i([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),i([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let c=u+A*.474;i([c,.497,.747],[c,.497,1.023],.036,.177,8476727,A+4),i([c,.59,.74],[c,.59,1.028],.058,.03,9727815,A+7)}i([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),i([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),i([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),i([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let c of[.461,.536])d(u+A*.466,c,1.057,.006);e.grid(5,21,(A,c)=>{let f=.562+.008*Ka(Tg*c)+.004*Ka(27*A+4*c)+.003*nc(28*c+A),m=we(u+(A-.5)*.932,f,1.026-.247*c);t(m,n(4732704,6309936,c),.64+.18*Ka(13*A+6*c),2*A-1,c,-85,0)},[3,2])}var{cos:it,sin:Oe,abs:rc,PI:bo}=Math,Dg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],r0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],zg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function Ya(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function T1(e,t=[]){let n=[],o=new lt,r=new lt,a=[{vertex:0,near:0,far:0}],s=(g,w,E)=>o.set(g).lerp(r.set(w),E),i=we(0,0,0),d=0,u=0;function A(g,w,E=1,v=0,l=0,y=0,B=0){let C=e.point(i.set(g.x+d,g.y-u,g.z),w,E);return n.push(Math.round(127*v),Math.round(127*l),y,Math.round(125*Oe(B*19.3))),C}function c(g,w,E,v,l){let y,B,C;e.grid(v,4,(S,Q,R)=>{if(!R){y=g(Q);let T=g(Q+.001).sub(g(Q-.001)).normalize();B=T.clone().cross(we(1,0,.47)).normalize(),C=T.cross(B)}let _=Qt*S,M=w+(E-w)*Q,D=y.clone().addScaledVector(B,M*it(_)).addScaledVector(C,M*Oe(_));A(D,s(4608817,9349972,Q),.86+.26*it(_+.5),2*S-1,Q,0,l)},[1,v>7?4:3])}function f(g,w,E,v,l,y,B=!1){let C=it(w),S=Oe(w),Q=.59*Oe(y*7),R=Oe(y*3.4)>.26,_=B?R?5276754:9675598:R?7379288:10990417,M=B?4:E>.105?7:5,D=B?2:4;e.grid(M,D,(T,k)=>{let F=2*T-1,L=rc(F),z=Oe(bo*(.005+.99*k)),H=.96+.046*Oe(k*27+y)+.043*Oe(k*35+F),P=B?1+.13*Oe(11*k+y)+.086*it(7*k):1,N=v*P*z**(B?.62:.86)*(.54+.97*k)*F*H,G=k*E,O=.218*E*Oe(y*4)*k*k,K=Q+.53*Oe(y*6+.7)*k+.128*Oe(7*k+y),U=N*it(K)+O,q=l*k+E*(.26*Oe(k*bo*.97)-.095*k*k)+N*Oe(K)+v*z*(.163*L+.132*Oe(k*8+y)*F),W=g.clone().add(we(C*G-S*U,q,S*G+C*U));W.z=Math.max(.818,W.z);let V=R?1129520:1327920,oe=(.192+.73*k)*(.93+.15*Oe(y)),te=.61+.28*k+.23*it(w),ae=(B?.98:1.06)*te*(1-.22*F+.14*L+.09*Oe(k*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));A(W,s(V,_,oe),ae,F,k,42,y)},[D,Math.ceil(M/2)])}function m(g,w,E){let[v,l,y,B,C,S,Q,R,_,M]=g,D=M>1,T=we(Zn+v,l,y),k=we(B,C,S).normalize(),F=we(0,1,0).cross(k).normalize(),L=k.clone().cross(F),z=W=>F.clone().multiplyScalar(it(W)).addScaledVector(L,Oe(W)),H=(W,V,oe)=>T.clone().addScaledVector(k,Q*V).addScaledVector(z(W),Q*oe),P=E*3.81,N=w.clone().lerp(T,.43).add(we(.03*Oe(E),.024,-.019*it(E*4))),G=Ya(w,N,H(0,-1.06,0),T);c(G,.0039,.0027,8,E);let O=Math.atan2(y-w.z,Zn+v-w.x);for(let W=0;W<(D?1:3);W++){let V=.229+W*.176+.026*Oe(E),oe=.096+.021*it(E*7+W)-.017*W,te=O+(W%2?1:-1)*(1.14+.45*it(E+W));f(G(V),te,oe,oe*(.298-.022*W),.034-.005*W+.022*it(E*6+W),E+2.16*W)}for(let W=0;W<5;W++){let V=P+W*Qt/5,oe=z(V-bo/2);e.grid(4,2,(te,ae)=>{let $=2*te-1,ee=-.195+.255*ae+(D?.56*ae*ae:-.082*ae*ae),Z=.036+(D?.388:.516)*Oe(ae*1.78),de=H(V,ee,Z).addScaledVector(oe,Q*.15*$*(.04+Oe(ae*bo)));A(de,s(3167288,9083457,ae),te===.5?1.14:.81,$,ae,0,V)},!1)}let[K,U,q]=Dg[R];for(let W=0;W<_;W++){let V=P+2.49*W,oe=P+W*Qt/_+.078*it(V*6),te=z(oe-bo/2),ae=z(oe),$=.973+.064*it(V*3),ee=(D?.317:Oe(bo/_)*.99)*(.94+.14*Oe(V*7)),Z=M+.11*Oe(V*4)+.103*(W%2),de=.129*it(V*5);e.grid(D?4:8,D?4:8,(Ae,ie)=>{let ve=2*Ae-1,me=rc(ve),Se=ve*ve,Ie=ee*(.049+Oe(bo*(.009+.958*ie))**.59)*(.61+.798*ie),Be=ie*ie*ie,se=.045*(1-me)**3,pe=.021*it(ve*6+V)+.011*Oe(ve*14+V*4)-se,re=.038+$*ie+Be*(pe-.044*Se),le=.012+ie*(.14+Z*ie)+Be*(de+.063*Oe(ve*6+V)-.19)+Se*Ie*(.33+.14*it(V))+.119*Ie*ve*(Oe(V*8)+.61)+.011*ie*Oe(9*ve+V*3);D&&(re=.032+.38*Oe(2.55*ie),le=.012+ie*1.04-.079*Be*Se);let ge=T.clone().addScaledVector(ae,Q*re).addScaledVector(te,Q*Ie*ve).addScaledVector(k,Q*le),Qe=ie<.5?s(K,U,Math.min(1,2.3*ie)):s(U,q,2*ie-1),Te=(.86+.052*ie+.081*it(oe))*(.96+.129*ve+.087*it(2*bo*ve+V)*ie-.172*me**4);A(ge,Qe,Te,ve,ie,85,V)},D?[2,2]:[4,3])}if(D){e.grid(3,8,(W,V)=>{let oe=H(W*Qt,.788+.279*V,.245*it(bo*.5*V));A(oe,s(K,U,V),.69+.26*V)},[2,3]);return}e.grid(4,12,(W,V)=>{let oe=W*Qt,te=H(oe,.026+.172*Oe(bo*.5*V),.186*it(bo*.5*V));A(te,s(9782044,R===0?16761134:16230950,V),.76+.42*V+.12*Oe(oe),2*W-1,V,127,P)},[3,2]);for(let W=0;W<15;W++){let V=P+W*Qt/15+.066*Oe(W*7),oe=.029+.008*it(V*8),te=H(V,.145+.044*Oe(V*7),.234+.035*it(V*7+P)),ae=H(V,.032,.14),$=z(V-bo/2),ee=te.clone().addScaledVector(k,Q*.034),Z=te.clone().addScaledVector(k,-Q*.034),de=A(ae.clone().addScaledVector($,-Q*.013),11883814),Ae=A(ae.clone().addScaledVector($,Q*.013),11883814),ie=A(te.clone().addScaledVector($,-Q*.013),16766055),ve=A(te.clone().addScaledVector($,Q*.013),16766055);e.face(de,Ae,ie,ve,!1);let me=A(ee,16772225,1.34),Se=A(Z,12938258),Ie=W%3===1?16759848:16765510;for(let Be=0;Be<4;Be++)A(te.clone().addScaledVector(z(V+Be*bo/2),oe*Q),Ie,.98+.14*Oe(V+Be));for(let Be=0;Be<4;Be++){let se=Se+1+Be,pe=Se+1+(Be+1)%4;e.face(se,pe,me,void 0,!1),e.face(pe,se,Se,void 0,!1)}}}function h(g,w,E){let[v,l,y]=w,B=Math.atan2(y,v),C=we(g.x+v,l,g.z+y),S=Ya(g,g.clone().add(we(.065*v,.104,.017)),C.clone().add(we(-.36*v,.027,-.26*y)),C);c(S,.004,.0021,5,E);for(let Q=0;Q<6;Q++){let R=Q*2.4+E,_=Q>>1,M=.387+.227*_+.037*(Q%2),D=.113+.023*it(R)-.009*_,T=.052-.011*_+.038*Oe(4*R),k=B+(Q%2?1:-1)*(.765+.481*it(R)+.26*_)+.298*Oe(E);f(S(M),k,D,D*(.287+.059*it(3*R)),T,R)}f(C,B+.132*Oe(E),.097+.028*Oe(E*8),.03,.016+.027*it(E),E)}function x(g){for(let{x:E,z:v,seed:l,shoots:y,heads:B,buds:C}of g){a.push(e.mark());let S=we(Zn+E,.541,v),Q=Ya(S,we(S.x,.584,v+.011),we(S.x-.025*Oe(l),.617,v),we(S.x+.025*it(l),.655,v+.026));c(Q,.0061,.0042,5,l);for(let R=0;R<y.length;R++){let _=l+R*.896,M=S.clone().add(we(.043*it(_*3),0,.048*Oe(_)));h(M,y[R],_)}for(let R=0;R<C.length;R++)m([...C[R],5,1.18],Q(.46+R*.16),l+2.35+R);for(let R=0;R<B.length;R++)m(B[R],Q(.52+.148*R),l+.91*R)}for(let E=0;E<8;E++){let v=E*2.48+(g===r0?.9:1.8),l=we(Zn-.397+.112*E,.548,.969+.019*Oe(v)),y=l.clone().add(we(.026*it(v),.097+.025*Oe(v*23),.051)),B=Ya(l,l.clone().add(we(0,.059,.01)),y.clone().add(we(.021,0,-.03)),y);c(B,.0029,.0023,4,v);for(let C=0;C<5;C++){let S=v+C*2.379;f(B(.641+.089*C),1.57+2.49*it(S),.096+.022*Oe(S),.032,.017+.013*it(S*3),S,!0)}}a.push(e.mark());let w=g===r0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[E,v,l,y]of w){let B=we(Zn+E,.548,.951),C=we(B.x+.332*l,.623,1.094),S=Ya(B,B.clone().add(we(.014,.151,.061)),C.clone().add(we(-.005,.046,0)),C),Q=we(B.x+l,v,1.104+.021*it(y)),R=Ya(C,C.clone().add(we(.017,.48*(v-.623),.021)),Q.clone().add(we(.035*Oe(y),.031,.013)),Q);c(S,.003,.0026,6,y),c(R,.0026,.0013,6,y);for(let M=0;M<3;M++){let D=y+2.4*M;f(S(.31+.189*M),1.57+Oe(D),.094+.019*Oe(D),.033,.006+.026*it(D),D)}let _=Math.ceil((.66-v)*29);for(let M=0;M<=_;M++){let D=M/_,T=R(D),k=y+3.71*M,F=(.054+.014*it(k))*(1-.32*D),L=M===_?.21*Oe(k):(M%2?1:-1)*(.794+.35*Oe(k)),z=-.143+.63*it(k*3);e.grid(5,4,(H,P)=>{let N=2*H-1,G=N*.413*F*Oe(bo*(.005+.99*P))**.66*(1.36-.767*P),O=F*P-.29*rc(G),K=we(T.x+Oe(L)*O+it(L)*G,T.y-it(L)*O+Oe(L)*G,T.z+.28*F*Oe(bo*P)+.24*rc(G)+z*G+.25*O),q=M>=_-2?10795347:it(k)>.49?7442767:6133577;A(K,s(1654311,q,.36+.63*P),.834-.197*N+.127*Oe(k*7),N,P,42,k)},[4,3])}}k1(e,A,s)}x(r0),d=5.838-Zn,u=.043,x(zg);let p=e.finish("Kitchen wildflowers"),I=p.geometry,b=new Int8Array(4*I.attributes.position.count);b.set(n,a[1].vertex*4);for(let g=0;g<t.length;g+=5)b.set([Math.round(127*t[g+1]),Math.round(127*Math.min(1,t[g+2])),t[g+3],Math.round(125*Oe(t[g+4]*19.3))],t[g]*4);return I.setAttribute("floret",new zA(b,4,!0)),_g(p,a,e.mark()),p}function _g(e,t,n){let o=e.geometry,r=o.attributes.position,a=we(0,0,0),s=new et,i=new uo;for(let E=0;E<t.length;E++){let v=t[E],l=(t[E+1]??n).vertex;v.box=new At;for(let y=v.vertex;y<l;y++)v.box.expandByPoint(a.fromBufferAttribute(r,y));v.box.expandByScalar(.195),v.wide=v.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let E=e.userData.lod;E.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(E.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:A}=e.userData.lod,c=t[1].near-t[1].far,f=new He(new u.array.constructor(A.count+c),1);f.array.set(u.array.subarray(0,t[1].near)),f.array.set(A.array.subarray(t[1].far),t[1].near);for(let E of[...t,n])E.mixed=E.far?E.far+c:0;let m=we(Zn,.705,.924),h=we(5.838,.662,.924),x=we(0,0,0),p=!1,I=!1,b=null,g=we(4.666,1.216,-8.097),w=(E,v)=>a.copy(E).applyMatrix4(e.matrixWorld).distanceToSquared(x)>v*v;e.onBeforeRender=(E,v,l)=>{if(o.drawRange.start||o.drawRange.count!==1/0||l.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";x.setFromMatrixPosition(l.matrixWorld),y==="near"&&w(m,6)&&w(h,6)&&(y=w(g,6)?"far":"mixed",o.setIndex(y==="far"?A:f),I=!0),s.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse).multiply(e.matrixWorld),i.setFromProjectionMatrix(s);let B=0,C=t.length;b||=Ks(new et);let S=b.from(a.copy(x).applyMatrix4(s.copy(e.matrixWorld).invert())),Q=_=>!i.intersectsBox(_.box)||S&&b.self.hides(_.wide);for(;B<C&&Q(t[B]);)B++;for(;C>B+1&&Q(t[C-1]);)C--;if(!B&&C===t.length)return;let R=(t[B]??n)[y];o.setDrawRange(R,(t[C]??n)[y]-R),p=!0},e.onAfterRender=()=>{I&&o.setIndex(u),I=!1,p&&o.setDrawRange(0,1/0),p=!1}}function D1(e){e.uniforms.uGardenBrush=ho(),e.uniforms.uTimber=tn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Dn+on+`varying vec4 vFloret;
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
    }`)}var{sin:Le,cos:wt,pow:z1,abs:Lg,PI:er}=Math,Ys={x:1.466,y:2.511,z:-8.026,pitch:.36};function L1([e,,t],n,o=null){let r=Xr({lod:!0}),a=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([d,u,A,c,f,m],h)=>{function x(g){let w=.135+u*g,E=f*(Le(5*g)*g+.24*Le(10*g));return we(e+.156*(1-g)**5+w*wt(d)-E*Le(d),0,t+w*Le(d)+E*wt(d))}function p(g,w,E,v,l){r.grid(l?12:25,l?10:22,(y,B)=>{let C=2*y-1,S=g(B),Q=Le(15*B+h*13)*Le(er*B),R=Le(12*y+.6*Le(5*B+h)+h)*(1-C*C),_=C*E*(1.12-B*.8)*(1+.07*Q);S.x-=_*Le(w),S.z+=_*wt(w);let M=z1(1-B,l?1.7:5.2),D=z1(Math.max(0,1-C*C),.92),T=v*(.8*M+.17*(1-B))+.04*Q,k=D*(T+.098)*(1+.055*R)-.086-.19*B**3;S.y=n(S.x,S.z)+k;let F=k<.084+.035*R+.041*Q&&B>.29,L=.94+.084*R+.055*Le(49*y+h+3*B)+.083*Q,z=o?F?14014367:16775662:F?9602121:8807239;r.point(S,z,L*(.72+.32*D+.043*C)),a.push(.02+.067*h+y*E*.59+.009*Le(7*B+h),.05+.89*B-.017*R)})}p(x,d,c,A,!1);let I=x(.3+.047*Le(17*h)),b=d+m;h%2===0&&p(g=>I.clone().add(we(wt(b)*1.29*g+f*Le(7*g)*g,0,Le(b)*1.29*g+.08*Le(5*g))),b,.178,.287,!0)});let i=r.finish("Exposed tree roots");return o&&(i.geometry.setAttribute("uv",new De(a,2)),i.material.map=o),i}var Fg=[.12,.42,.68,.88,.99,1,.86,.4],Hg=[.1,.42,.74,.93,.97,.78,.46,.02];function F1(e,t,n,o,r,a,s,i,d,u=!1){let A=u?Fg:Hg,c=A.length-1;e.grid(c,4,(f,m,h,x)=>{let p=2*f-1,I=Math.abs(p),b=u?0:.05*Le(m*23+d)+.04*Le(m*37+p*2),g=A[x]*(1+b*I),w=m*m*m,E=u?m+w*(.05*I-.075*(1-I)**2+.02*Le(p*7+d)):m-.03*I*m,v=u?(.52*p*p*g+m*m)*.64+w*(.1*Le(p*4+d)-.16*I*I)+.06*Le(d*3)*p:(.3*I*g+m*m)*.64+.1*I*Le(m*15+d+p*2)*g,l=n.clone().addScaledVector(o,E).addScaledVector(r,p*g).addScaledVector(a,v);t(e.point(l,ac(s,i,m),(u?.98+.05*p:1.04-.09*p-.05*I)*(.78+.3*m)),p,m,u?85:42,d)},[4,u?5:4])}var Ng=new lt,Pg=new lt,ac=(e,t,n)=>Ng.set(e).lerp(Pg.set(t),Math.min(1,n*1.55)),_1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Gg(e,t,n,o,r,a,s,i,d,u){e.grid(_1.length-1,2,(A,c,f,m)=>{let[h,x]=_1[m],p=2*A-1,I=f===1?Math.max(0,h):h,b=.2*Le(er*Math.max(0,h))-.17*h*h,g=n.clone().addScaledVector(r,s*I).addScaledVector(o,s*x*p).addScaledVector(a,s*(b-.24*x*Math.abs(p)));t(e.point(g,ac(i,d,.18+.62*x*Math.abs(p)+.3*Math.max(0,h)),(f===1?1.26:.88+.14*p)*(.86+.12*wt(u*5))),p,Math.max(0,h),42,u)},[2,3])}function Og(e,t,n,o,r,a,s,i=5){let d=o.clone().normalize(),u=we(0,1,0).cross(d).normalize(),A=d.clone().cross(u);for(let f=0;f<i;f++){let m=Qt*f/i+s,h=r*(i===5?.54:.31),x=u.clone().multiplyScalar(wt(m)).addScaledVector(A,Le(m)).multiplyScalar(r*(1+.13*Le(f*13+s))),p=A.clone().multiplyScalar(wt(m)*h).addScaledVector(u,-Le(m)*h);F1(e,t,n,x,p,d.clone().multiplyScalar(r*(.39+.26*wt(5*f+s))),...a,s+f*2.4,!0)}let c=(f,m,h)=>n.clone().addScaledVector(d,r*m).addScaledVector(u,r*h*wt(f)).addScaledVector(A,r*h*Le(f));e.grid(3,8,(f,m)=>{let h=f*Qt;t(e.point(c(h,.02+.17*Le(er*.5*m),.19*wt(er*.5*m)),ac(10115614,15905340,m),.78+.36*m+.1*Le(h)),2*f-1,m,127,s)},[2,3]);for(let f=0;f<11;f++){let m=f*Qt/11+s,h=.17+.05*Le(f*7),x=.27+.04*wt(f*5+s),p=e.point(c(m,h-.03,x-.045),14257954,.9),I=e.point(c(m-.13,h+.02,x),16764764,1),b=e.point(c(m+.13,h+.02,x),15773754,1),g=e.point(c(m,h+.05,x+.045),16770442,1.1);e.face(p,I,b,g,!1)}}function H1(){let e=Xr({lod:!0}),t=[],n=(s,i,d,u,A)=>t.push(s,i,d,u,A),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(s,i)=>{n(e.point(we(3.71+1.91*s,a+.007*Le(er*i)+.0035*Le(41*s+4*i)+.003*wt(29*i+23*s),-8.178+.332*i),ac(4140828,5915949,i),.62+.17*Le(31*s+6*i)),2*s-1,i,-85,0)},[3,3]);for(let[s,i,d,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=we(s,1.137,-8.051+.034*Le(u)),f=we(s,a-.004,c.z);for(let m=0;m<18;m++){let h=u+m*2.4,x=.095+.07*(.5+.5*Le(m*4+u)),p=we(x*Le(h)+d*.5,i*(.48+.48*wt(m*3.7))+.055,x*wt(h)-.042),I=c.clone().addScaledVector(p,.31);e.tube(f,I,.0038,.0024,6844732,4,!1);let b=.029+.012*(.5+.5*Le(m*2.3+u));F1(e,n,I,p,we(b*wt(h),.012*Le(m),-b*Le(h)),we(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,h)}for(let m of A){let h=c.clone().add(we(d*.36+.055*wt(m),.141,-.06+.033*Le(m))),x=h.clone().add(we(.073*Le(m)+d,i+.053*wt(4*m),-.084+.063*wt(m)));e.tube(f,h,.004,.003,7963731,5,!1),e.tube(h,x,.003,.002,9543773,5,!1),ZA(e,h,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;Og(e,n,x,we(.72*Le(m),.61+.44*Le(3*m),-.87),.037+.011*wt(7*m),p?r:o,m,p?5:8)}}for(let[s,i,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=f=>we(s+d*f+.024*Le(f*6+s*4),1.205+.035*Le(er*Math.min(1,f*5))-i*f,-8.185-.095*Math.min(1,f*5)-.012*Le(f*7+s*9)),c=A(0);e.tube(we(s-.01,a-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let f=1;f<=u;f++){let m=f/u,h=A(m),x=f*2.4+s*31,p=f%2?1:-1;e.tube(c,h,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let I=(.066-.026*m)*(1+.16*Le(x)),b=p*(.62+.34*Le(x*1.7))*(1-.45*(f===u)),g=we(wt(b),-Le(b),.16*Le(x*2.3)).normalize(),w=we(.25*p*wt(x),.34+.16*Le(x*3),-1).normalize(),E=w.clone().cross(g).normalize();E.y>0&&E.negate();let v=h.clone().addScaledVector(g,p*(.026-.012*m)).add(we(0,.006,-.012-.006*Le(x)));Gg(e,n,v,g,E,w,I,m>.8?6586943:f%2?2902581:4088640,m>.8?11846760:f%2?6061385:9415004,x),c=h}}return T1(e,t)}var a0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function N1(){let e=Xr({lod:!0}),t=5260085,n=8743241;function o(A,c,f,m,h,x,p,I=0){let b=[];for(let w of[-1,1])for(let E of[-1,1])for(let v of[-1,1]){let l=E*h*.5,y=v*x*.5;b.push(we(A+w*m*.5,c+l*wt(I)-y*Le(I),f+y*wt(I)+l*Le(I)))}function g(w,E,v,l,y){let B=e.point(b[w],p,y),C=e.point(b[E],p,y);e.face(B,C,e.point(b[v],p,y),e.point(b[l],p,y))}g(0,2,4,6,1),g(1,5,3,7,.68),g(0,1,2,3,.61),g(4,6,5,7,.84),g(2,3,6,7,1.23),g(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let c of[-1,1]){let f=A+c*.857,m=2.815+.011*Le(6*f);for(let h=0;h<5;h++){let x=h*13+f,p=f+(h-2)*.099,I=m+.009*wt(x*4),b=1.277+.012*Le(x*7);o(p,I+b*.5,-7.854,.097,b,.061,r[(h+(c===1?2:0))%5]);for(let g=0;g<7;g++){let w=p+.043*Le(7*g+x),E=I+(g%2?1.276:0),v=(g%2?-1:1)*(.062+.057*Le(3*g+x)),l=-7.8856,y=e.point(we(w-.008,E,l),11442037),B=e.point(we(w+.006,E,l),11836280);e.face(y,B,e.point(we(w+.003,E+v,l),9011560))}}for(let h of[.19,1.071]){let x=m+h;o(f,x,-7.901,.5,.079,.039,7633766),o(f,x+.038,-7.926,.5,.009,.009,10921346),o(f-c*.117,x,-7.926,.31,.028,.011,t),e.tube(we(f-c*.267,x-.038,-7.92),we(f-c*.267,x+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(f-c*p,x,-7.935,.01,.01,.005,10059869,0,4)}}let a=Ys.x;for(let A of[-1,1]){let c=a+.643*A;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-Ys.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let c=a+(A-4.5)*.165,f=.011*wt(A*1.35)-.016*Le(A*er/9);o(c,Ys.y+f*.4,Ys.z,.163,.044,.598+.016*Le(A*3),[8744275,9599835,9008734][A%3],-Ys.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let A of a0.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let c=7,f=.021,m=[];for(let h=0;h<=c;h++){let x=h/c*er/2,p=.232,I=.594+p*Le(x),b=-7.826-.25*(1-wt(x)),g=we(0,.25*Le(x),p*wt(x)).normalize(),w=.019+.007*Lg(2*h/c-1);m.push([-1,1].map(E=>[-1,1].map(v=>we(A+v*f,I+E*w*g.y,b+E*w*g.z))))}for(let h=0;h<c;h++){let[x,p]=[m[h],m[h+1]],I=6440757,b=.62+.4*h/c,g=(w,E,v,l,y)=>e.face(e.point(w,I,y),e.point(E,I,y),e.point(v,I,y),e.point(l,I,y));g(x[0][0],x[0][1],p[0][0],p[0][1],1.25-b*.5),g(x[1][1],x[1][0],p[1][1],p[1][0],b),g(x[0][1],x[1][1],p[0][1],p[1][1],.88),g(x[1][0],x[0][0],p[1][0],p[0][0],.88)}}let s=2.377,i=-8.098,d={x:s,z:i,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),d.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(we(s,2.08,i),we(s,1.961,i),.012,.012,t),d.hood=e.mark().vertex,e.tube(we(s,1.89,i),we(s,1.993,i),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(we(s,1.626,i),we(s,1.895,i),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let A=0;A<8;A++){let c=A*er/4;e.tube(we(s+.096*wt(c),1.627,i+.096*Le(c)),we(s+.126*wt(c),1.89,i+.126*Le(c)),.009,.009,t,5)}d.foot=e.mark().vertex,e.tube(we(s,1.581,i),we(s,1.645,i),.048,.119,t,8),d.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=d,u}var sc=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],P1=[3.215,3.375],Wg=.112;var _n=e=>e.toFixed(4),G1=({foot:e,lean:t})=>`vec2(${_n(e[0])}, ${_n(e[2])}) + vec2(${_n(t[0])}, ${_n(t[1])}) * (p.y - ${_n(e[1])})`,O1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${G1(sc[1])} : ${G1(sc[0])}); float r = length(d), up = p.y - (second > .5 ? ${_n(sc[1].ground)} : ${_n(sc[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${_n(Wg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${_n(P1[0])}, p.y) * step(p.y, ${_n(P1[1])}) * smoothstep(.081, .085, r);
  if (inLash > .5) {
    float lay = sin((turn * 44. + p.y * 58.) * 6.2831853), seen = 1. - smoothstep(.0022, .0060, px);
    vec3 rope = mix(c, calm * vec3(.93, .84, .68), .5); rope *= 1. + seen * (.20 * lay - .10); return mix(c, rope, near);
  }

  float h = p.y + second * 3.7, sway = wRound(vec2(turn * 4., h * 1.3), 4.), t = turn + .012 * (sway - .5), dab = .66 * wRound(vec2(t * 15., h * 2.1), 15.) + .34 * wRound(vec2(t * 34., h * 4.6 + 9.), 34.), hair = mix(.5, wRound(vec2(t * 96., h * 9.), 96.), 1. - smoothstep(.0012, .0045, px));
  float soft = .03 + 14. * px, cleft = 1. - smoothstep(.375 - soft, .375 + soft, dab), pale = smoothstep(.54 - 2. * soft, .54 + 2. * soft, dab);
  vec3 k = mix(c, calm, .85); float lum = dot(k, vec3(.3, .55, .15));
  k = mix(k * vec3(.84, .74, .62), vec3(lum) * vec3(.95, .91, .84), .34 + .30 * pale + .30 * (sway - .3)); k *= mix(.90, 1.13, pale) * (1. - .34 * cleft) * (1. + .14 * (hair - .5));

  float col = floor(round_ * 9.), row = floor(p.y / .83 + .5 * mod(col, 2.)); vec2 id = vec2(col + 11. * second, row);
  float some = wHash(id + 3.1), where = wHash(id + 7.7), len = .13 + .24 * wHash(id + 1.3), along = fract(p.y / .83 + .5 * mod(col, 2.)), taper = clamp(1. - abs(along - .5) / len, 0., 1.);
  float off = ((fract(round_ * 9.) - .28 - .44 * where) / 9. + .0040 * sin(p.y * 19. + 40. * some)) * 6.2831853 * .078, half_ = .0034 * sqrt(taper) * step(.42, some);
  float w = max(px * .7, .0004), split = (1. - smoothstep(half_ - w, half_ + w, abs(off))) * step(.0003, half_) * min(1., half_ / w), lip = (1. - smoothstep(0., .003 + w, abs(off - half_ - .002))) * step(.0003, half_);
  k *= 1. + .16 * lip; k *= 1. - .74 * split;

  float lee = smoothstep(-.1, .9, dot(d / max(r, .001), normalize(vec2(-.55, -.83)))), patch_ = .62 * wRound(vec2(turn * 7., h * 9.), 7.) + .22 * wRound(vec2(turn * 21., h * 26.), 21.);
  float damp = 1. - smoothstep(.10, .62, up + .20 * (sway - .5) + .10 * (patch_ - .4)); k *= mix(vec3(1.), vec3(.36, .36, .28), damp);
  k = mix(k, vec3(.060, .078, .018) * (.6 + 1.1 * patch_), .75 * damp * smoothstep(.34, .60, patch_ + .18 * lee));

  float top_ = smoothstep(.70, .90, abs(normalize(cross(dx, dy)).y)) * step(3.3, p.y);
  float ring = .5 + .5 * sin(r * 460. + 2. * sin(turn * 6.2831853 * 3.)), ray = smoothstep(.93, .99, cos(turn * 6.2831853 * 5. + 9. * r)) * smoothstep(.006, .03, r);
  k = mix(k, vec3(lum) * vec3(.74, .69, .60) * (1. + (.26 * ring - .13) * (1. - smoothstep(.0012, .003, px))) * (1. - .6 * ray), top_);
  return mix(c, clamp(k, 0., 1.), near);
}
`;var ic=1e-4,tr=48;function W1(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:s},i)=>s.forEach((d,u)=>{r[d]=i,a[d]=u})),t.forEach(({ids:s,at:i},d)=>{let u=s.map(i),A=0,c=0;for(let[v,l]of u)A=Math.max(A,v),c=Math.max(c,l);let f=new Float32Array(tr).fill(-1),m=new Float32Array(tr).fill(9),h=new Float32Array(tr).fill(-9),x=(v,l)=>Math.min(tr-1,Math.max(0,Math.floor(v/l*tr))),p=(v,l)=>{let y=x(v,A),B=x(l,c);f[y]=Math.max(f[y],l),m[B]=Math.min(m[B],v),h[B]=Math.max(h[B],v)};for(let[v,l]of u)p(v,l);for(let v=0;v<n.length;v++){let l=n[v],y=n[v%3===2?v-2:v+1];if(l>y||r[l]!==d||r[y]!==d)continue;let[B,C]=u[a[l]],[S,Q]=u[a[y]],R=Math.ceil(2*tr*Math.max(Math.abs(S-B)/A,Math.abs(Q-C)/c));for(let _=1;_<R;_++)p(B+(S-B)*_/R,C+(Q-C)*_/R)}let I=v=>v.map((l,y)=>{let B=[v[y-1],l,v[y+1]].filter(C=>C!==void 0&&Math.abs(C-l)<.03);return B.reduce((C,S)=>C+S,0)/B.length}),b=I(f),g=I(m),w=I(h),E=(v,l,y)=>{let B=Math.min(tr-1,Math.max(0,l/y*tr-.5)),C=Math.floor(B),S=Math.min(tr-1,C+1);return Math.abs(v[C]-v[S])>.05?v[x(l,y)]:v[C]+(v[S]-v[C])*(B-C)};u.forEach(([v,l],y)=>{let B=Math.max(0,Math.min(E(b,v,A)-l,v-E(g,l,c),E(w,l,c)-v)),C=s[y]*4;o[C]=v/ic,o[C+1]=l/ic,o[C+2]=B/ic,o[C+3]=d+2})}),o}var Ug=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${O1}
vec3 washed(vec3 c, vec3 calm, vec4 q) {
  float near = 1. - smoothstep(9., 18., 1. / gl_FragCoord.w); if (near <= 0.) return c; if (q.w < 1.5) return linePosts(c, calm, q.xyz, near);
  vec2 p = q.xy; float hem = q.z, own = floor(q.w + .5), px = max(length(fwidth(p)), .00005), shirt = own < 3.5 || own > 5.5 && own < 6.5 ? 1. : 0.;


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
`;function U1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${ic}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Ug+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:Zr,cos:ja,PI:K1,min:ea,max:ta,abs:Ja,hypot:s0,asin:qg,floor:Vg}=Math,i0=K1*2,Xa=(e,t,n)=>{let o=ea(1,ta(0,(n-e)/(t-e)));return o*o*(3-2*o)},ro={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Kg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],cc=e=>{let t=ea(21.9999,ta(0,(e+2.75)/.25)),n=Vg(t),o=t-n,r=u=>Kg[ea(22,ta(0,u))],[a,s,i,d]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*o*(i-a+o*(2*a-5*s+4*i-d+o*(3*(s-i)+d-a)))},Sr=[[.6,.57,.49],[.68,.62,.52]],c0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Sr],[-1.256,-.09,.02,...Sr],[-.844,.06,-.04,...Sr],[-.378,-.03,.03,...Sr],[-.187,.08,.02,...Sr],[.529,-.05,-.04,...Sr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Sr],[2.023,.02,-.05,...Sr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],or={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Yg=(e,t,n)=>{let o=e-ro.mid[0],r=n-ro.mid[1],a=o*ro.along[0]+r*ro.along[1];return[a,o*ro.across[0]+r*ro.across[1]-ro.off,t-cc(a)]},lc=(e,t,n)=>[ro.mid[0]+e*ro.along[0]+(t+ro.off)*ro.across[0],n+cc(e),ro.mid[1]+e*ro.along[1]+(t+ro.off)*ro.across[1]];function Y1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),s=[];for(let i=0;i<o;i++){let[d,u,A]=Yg(n.getX(i),n.getY(i),n.getZ(i));if(Ja(d)>2.6||A<-.2||A>.075||Ja(u)>.11)continue;let c=c0[0];for(let g of c0)Ja(g[0]-d)<Ja(c[0]-d)&&(c=g);let f=Ja(d-c[0]),m=t(i),h=d>2.262||d<-2.475,x=(!m||h)&&s0(u,A)<(h?.024:.0175),p=!m&&f<.034&&A>.004;if(x||p){r[i]=1;let g=ea(1,.0028/ta(1e-4,s0(u,A))),w=f<(h?.3:.17)?c[0]+Math.sign(d-c[0])*ea(f,.016):d;n.setXYZ(i,...lc(w,u*g,A*g))}else{let g=(1-Xa(.013,.062,f))*(1-Xa(-.08,-.165,A));if(g>0){let w=ta(-or.nip,ea(or.nip,u*.16));n.setXYZ(i,...lc(d,u+(w-u)*g,A))}}!m&&f<(Ja(d)>2.45?.07:.3)&&s.push(i);let I=ta((1-Xa(.03,.046,f))*(1-Xa(-.078,-.112,A)),r[i]?1:1-Xa(.018,.03,s0(u,A)));if(I<=0||f>.3)continue;let b=c[u>0?3:4];for(let g=0;g<3;g++)a[i*4+g]=255*Math.sqrt(b[g]);a[i*4+3]=255*(1-I)}return e.setAttribute("aDye",new He(a,4,!0)),n.needsUpdate=!0,{strays:s,gone:r,thin:i=>{let d=i.array,u=[];for(let A=0;A<d.length;A+=3)r[d[A]]&&r[d[A+1]]&&r[d[A+2]]||u.push(d[A],d[A+1],d[A+2]);return new He(new d.constructor(u),1)}}}var q1=0,V1=1,jg=2,Jg=3;function Xg(){let e=Ki(),t=or.r,n=s=>{let i=s?14:6;c0.forEach(([A,c,f],m)=>{e.id=m;let h=1+.05*Zr(m*5.1),x=ja(c),p=Zr(c),I=ja(f),b=Zr(f);e.shift=([E,v,l])=>{let y=E*x-l*p,B=E*p+l*x;return lc(A+y,v*I-B*b,v*b+B*I+cc(A)-cc(A+y))};let g=or.head*h,w=s?[[g,1e-4],[g-6e-4,.004],[g-.0024,.0073],[g-.0054,.0094],[g-.0086,.0098],[g-.0118,.0088],[g-.0142,.007],[g-.0162,.0064],[g-.0184,.0067],[g-.022,.008],[.019,t],[.015,t],[or.crotch,t]]:[[g,1e-4],[g-.004,.0088],[g-.01,.0096],[g-.016,.0064],[or.crotch,t]];e.net(w.length-1,i,(E,v,l,y)=>{let[B,C]=w[y],S=E*i0;e.put([C*ja(S),C*Zr(S),B],E,B,q1)}),s&&e.net(3,i,(E,v,l,y)=>{let B=E*i0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*ja(B),C*Zr(B),[.0108,.011,.0182,.0184][y]],E,y/3,jg)});for(let E of[-1,1]){let v=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],l=(y,B)=>{let C=or.crotch+(or.foot*h-or.crotch)*y,S=t*(1-.1*y)*(y>.9?Math.sqrt(ta(.1,1-((y-.9)/.108)**2)):1),Q=.004+.003*Xa(.55,1,y),R=qg(ea(.94,.003/S)),_=R+(K1-2*R)*B;return[S*ja(_),E*(Q+S*Zr(_)-.003),C]};e.net(v.length-1,s?10:4,(y,B,C,S)=>e.put(l(v[S],y),.5+E*(.05+.4*y),l(v[S],y)[2],q1)),e.net(v.length-1,1,(y,B,C,S)=>e.put(l(v[S],y),y,l(v[S],y)[2],V1)),s&&e.net(1,10,(y,B)=>{let C=l(1,y),S=l(1,.5);e.put(B?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,B,V1)})}}),e.shift=A=>A,e.id=20;let d=s?150:40,u=s?9:4;e.net(d,u,(A,c)=>{let f=ro.end*(2*c-1),m=A*i0;e.put(lc(f,ro.r*ja(m),ro.r*Zr(m)),A,f,Jg)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new He(a.slice(0,o),1),far:new He(a.slice(o),1)}}var $g=`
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
`;function j1(e){let{geometry:t,near:n,far:o}=Xg(),r=new ut({side:at,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{a.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+$g+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let i=new Re(t,r);return i.name="The line and its pegs",i.castShadow=!0,i.receiveShadow=!1,i.userData.keepPainted=!0,i.userData.lod={near:n,far:o,on:"near"},i}var fc=.5,Mr=8;function Zg(e,t,n){let[o,r,a]=t,s=Array.from({length:Math.ceil((n-r)/fc)},()=>[]);for(let c=0;c<e.count;c++){let f=e.getY(c);if(f<=r||f>=n)continue;let m=e.getX(c),h=e.getZ(c);Math.hypot(m-o,h-a)<4&&s[Math.floor((f-r)/fc)]?.push(m,h)}let i=[],d=o,u=a,A=1;return s.forEach((c,f)=>{for(let m=0;m<4;m++){let h=[];for(let I=0;I<c.length;I+=2)Math.hypot(c[I]-d,c[I+1]-u)<A*1.45+.08&&h.push(c[I],c[I+1]);if(h.length<16)return;let x=I=>{let b=h.filter((g,w)=>w%2===I).sort((g,w)=>g-w);return(b[Math.floor(b.length*.03)]+b[Math.floor(b.length*.97)])/2};d=x(0),u=x(1);let p=[];for(let I=0;I<h.length;I+=2)p.push(Math.hypot(h[I]-d,h[I+1]-u));A=p.sort((I,b)=>I-b)[p.length>>1]}i.push([d,r+(f+.5)*fc,u,A])}),i}function J1(e,t,n){let o=Zg(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+fc,a[2],a[3]*.8]);let s=[],i=[];return o.forEach(([d,u,A,c],f)=>{for(let m=0;m<Mr;m++){let h=m/Mr*Math.PI*2;if(s.push(d+c*Math.cos(h),u,A+c*Math.sin(h)),!f)continue;let x=(f-1)*Mr+m,p=(f-1)*Mr+(m+1)%Mr;i.push(x,x+Mr,p,p,x+Mr,p+Mr)}}),$1("Trunk shade",s,i)}function X1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:A}of e){let{nx:c,ny:f}=u,m=n.length/3,h=new Set;for(let{id:x,keys:p,blend:I}of A)r.add(x),I>.3&&h.add(p[0]);n.push(...u.rest);for(let x=0;x<f-1;x++)for(let p=0;p<c-1;p++){let I=x*c+p;h.has(I)&&o.push(m+I,m+I+c,m+I+1,m+I+1,m+I+c,m+I+c+1)}}let a=t.length/3,s=[[],[]],i=1/0,d=-1/0;for(let u=0;u<a;u++)i=Math.min(i,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<a;u++){let A=t[u*3];!r.has(u)&&(A-i<.16||d-A<.16)&&s[A-i<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let A=b=>{let g=u.map(w=>t[w*3+b]).sort((w,E)=>w-E);return[g[Math.floor(g.length*.05)],g[Math.floor(g.length*.95)],g[0],g[g.length-1]]},[c,f]=A(0),[,,m,h]=A(1),[x,p]=A(2),I=n.length/3;for(let b of[m,h])n.push(c,b,x,f,b,x,f,b,p,c,b,p);for(let b=0;b<4;b++){let g=(b+1)%4;o.push(I+b,I+b+4,I+g,I+g,I+b+4,I+g+4)}o.push(I+4,I+7,I+5,I+5,I+7,I+6)}return $1("Laundry shade",n,o)}function $1(e,t,n){let o=new nt;o.setAttribute("position",new De(t,3)),o.setIndex(n);let r=new Re(o,new ut({colorWrite:!1,depthWrite:!1,side:at}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function Z1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var eu=`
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
`;var tu=`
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
`;var Go={};Go.supported=!0;Go.ready=Promise.resolve();function Po(e){if(!e)throw new Error("Assertion failed")}function Ac(e){return(e&1)!==0?~(e>>>1):e>>>1}Go.decodeVertexBuffer=(e,t,n,o,r)=>{Po(o[0]===160||o[0]===161);let a=o[0]&15,s=Math.min(8192/n&-16,256),i=new Uint8Array(s*n),d=a===0?n:n+n/4,u=o.length-d,A=o.slice(u,u+n),c=a===0?null:o.slice(u+n,u+d),f=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<t;x+=s){let p=Math.min(t-x,s),I=(p+15&-16)>>>4,b=(I+3&-4)>>>2,g=f;f+=a===0?0:n/4,i.fill(0);for(let w=0;w<n;w++){let E=w*p,v=a===0?0:o[g+(w>>>2)]>>>((w&3)<<1)&3;if(v===2)continue;if(v===3){i.set(o.subarray(f,f+p),E),f+=p;continue}let l=f;f+=b;for(let y=0;y<I;y++){let B=o[l+(y>>>2)]>>>((y&3)<<1)&3,C=m[a===0?0:v+1][B],S=E+(y<<4);if(C!==0)if(C===1){let Q=f;f+=2;for(let R=0;R<16;R++){let _=R&7,M=o[Q+(R>>>3)]>>>_&1;M===1&&(M=o[f++]),i[S+R]=M}}else if(C===2){let Q=f;f+=4;for(let R=0;R<16;R++){let _=6-((R&3)<<1),M=o[Q+(R>>>2)]>>>_&3;M===3&&(M=o[f++]),i[S+R]=M}}else if(C===4){let Q=f;f+=8;for(let R=0;R<16;R++){let _=4-((R&1)<<2),M=o[Q+(R>>>1)]>>>_&15;M===15&&(M=o[f++]),i[S+R]=M}}else i.set(o.subarray(f,f+16),S),f+=16}}for(let w=0;w<p;w++){let E=x+w;for(let v=0;v<n;v+=4){let l=a===0?0:c[v>>>2]&3;if(Po(l!==3),l===0)for(let y=v;y<v+4;y++){let B=Ac(i[y*p+w]),C=A[y]+B&255,S=E*n+y;e[S]=A[y]=C}else if(l===1)for(let y=v;y<v+4;y+=2){let B=Ac(i[y*p+w]+(i[(y+1)*p+w]<<8)),C=A[y]+(A[y+1]<<8);C=C+B&65535;let S=E*n+y;e[S]=A[y]=C&255,e[S+1]=A[y+1]=C>>>8}else if(l===2){let y=v,B=i[y*p+w]+(i[(y+1)*p+w]<<8)+(i[(y+2)*p+w]<<16)+(i[(y+3)*p+w]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),S=c[v>>>2]>>>4;C=C^(B>>>S|B<<32-S);let Q=E*n+y;e[Q]=A[y]=C&255,e[Q+1]=A[y+1]=C>>>8&255,e[Q+2]=A[y+2]=C>>>16&255,e[Q+3]=A[y+3]=C>>>24}}}}let h=Math.max(d,a===0?32:24);if(Po(f==o.length-h),r==="OCTAHEDRAL"){Po(n===4||n===8);let x=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let I=0;I<4*t;I+=4){let b=x[I+0],g=x[I+1],w=x[I+2];b/=w,g/=w;let E=1-Math.abs(b)-Math.abs(g),v=Math.max(-E,0);b-=b>=0?v:-v,g-=g>=0?v:-v;let l=p/Math.hypot(b,g,E);x[I+0]=Math.round(b*l),x[I+1]=Math.round(g*l),x[I+2]=Math.round(E*l)}}else if(r==="QUATERNION"){Po(n===8);let x=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let I=x[p+3],b=I&3,g=Math.SQRT1_2/(I|3),w=x[p+0]*g,E=x[p+1]*g,v=x[p+2]*g,l=Math.sqrt(Math.max(0,1-w**2-E**2-v**2));x[p+(b+1)%4]=Math.round(w*32767),x[p+(b+2)%4]=Math.round(E*32767),x[p+(b+3)%4]=Math.round(v*32767),x[p+(b+0)%4]=Math.round(l*32767)}}else if(r==="EXPONENTIAL"){Po((n&3)===0);let x=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let I=0;I<n*t/4;I++){let b=x[I],g=b>>24,w=b<<8>>8;p[I]=2**g*w}}else if(r==="COLOR"){Po(n===4||n===8);let x=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let b=0;b<t*4;b+=4){let g=p[b+0],w=I[b+1],E=I[b+2],v=p[b+3],y=(1<<31-Math.clz32(v)+1)-1,B=g+w-E,C=g+E,S=g-w-E,Q=v&y>>1;Q=Q<<1|Q&1;let R=x/y;p[b+0]=Math.round(B*R),p[b+1]=Math.round(C*R),p[b+2]=Math.round(S*R),p[b+3]=Math.round(Q*R)}}};function jt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Go.decodeIndexBuffer=(e,t,n,o)=>{Po(o[0]===225),Po(t%3===0),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,s=1,i=s+a,d=o.length-16;function u(){let p=0;for(let I=0;;I+=7){let b=o[i++];if(p|=(b&127)<<I,b<128)return p}}let A=0,c=0,f=new Uint32Array(32),m=new Uint32Array(16);function h(p){return c+=Ac(p)}let x=0;for(let p=0;p<a;p++){let I=o[s++],b=I>>>4,g=I&15;if(b<15){let w=f[(b<<1)+0],E=f[(b<<1)+1],v=-1;if(g===0)v=A++,jt(m,v);else if(g<13)v=m[g];else if(g===13)v=--c,jt(m,v);else if(g===14)v=++c,jt(m,v);else if(g===15){let l=u();v=h(l),jt(m,v)}jt(f,E),jt(f,v),jt(f,v),jt(f,w),r[x++]=w,r[x++]=E,r[x++]=v}else{let w=-1,E=-1,v=-1;if(g<14){let l=o[d+g],y=l>>>4,B=l&15;w=A++,y===0?E=A++:E=m[y-1],B===0?v=A++:v=m[B-1],jt(m,w),y===0&&jt(m,E),B===0&&jt(m,v)}else{let l=o[i++];l===0&&(A=0);let y=l>>>4,B=l&15;g===14?w=A++:w=h(u()),y===0?E=A++:y===15?E=h(u()):E=m[y-1],B===0?v=A++:B===15?v=h(u()):v=m[B-1],jt(m,w),(y===0||y===15)&&jt(m,E),(B===0||B===15)&&jt(m,v)}jt(f,w),jt(f,E),jt(f,E),jt(f,v),jt(f,v),jt(f,w),r[x++]=w,r[x++]=E,r[x++]=v}}};Go.decodeIndexSequence=(e,t,n,o)=>{Po(o[0]===209),Po(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function s(){let d=0;for(let u=0;;u+=7){let A=o[a++];if(d|=(A&127)<<u,A<128)return d}}let i=new Uint32Array(2);for(let d=0;d<t;d++){let u=s(),A=u&1,c=Ac(u>>>1);r[d]=i[A]+=c}};Go.decodeGltfBuffer=(e,t,n,o,r,a)=>{let s={ATTRIBUTES:Go.decodeVertexBuffer,TRIANGLES:Go.decodeIndexBuffer,INDICES:Go.decodeIndexSequence};Po(s[r]!==void 0),s[r](e,t,n,o,a)};Go.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return Go.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function ou(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!e3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function e3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var nu=`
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
`;var uc=`
uniform vec3 uVisibleSun;
uniform float uVisibleSunOn;
vec3 paintedSun(vec3 direction, vec3 sky, float shift) {
 vec3 ray=normalize(direction), sun=normalize(uVisibleSun);
 float r=length(ray-sun);
 float aa=clamp(.74*fwidth(r),.00048,.005);
 if (r>.69 || uVisibleSunOn<.5) return sky;
 float clearSky=smoothstep(.018,.152,sky.b-sky.r)
               *smoothstep(.89,1.13,sky.b/max(sky.g,.001));
 float edge=1.-smoothstep(.0184-aa,.0184+aa,r);
 float halo=.19*exp(-r*r/.0048)+.25*exp(-r*r/.00105)+.046*exp(-r*r/.033);
 float elev=sun.y-ray.y;


 float beside=dot(ray,normalize(vec3(sun.z,0.,-sun.x)))+.03*sin(ray.y*17.+shift*40.), low=smoothstep(-.10,.24,elev);
 float air=exp(-beside*beside/mix(.018,.115,low)-elev*elev/mix(.012,.085,step(0.,elev)))*(.90+.10*sin(ray.y*52.+3.*beside))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.735,.43)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(1.,.80,.49),smoothstep(.05,.30,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var js={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var o3=1.5,ru=[378,137],au=[.85,.15],n3=2.35,r3=[31,47,71],dc=e=>e.toFixed(5),a3="float skyRate(float v){ float r = "+dc(js.rateStops[0][1])+`;
`+js.rateStops.slice(1).map(([e,t],n)=>{let[o]=js.rateStops[n];return` r = mix(r, ${dc(t)}, clamp((v - ${dc(o)}) / ${dc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,l0=`uniform float uSkyShift, uSkyNear;
`+a3+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,f0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,hc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],su=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,s3=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
vec3 highSky(vec3 c){
  vec3 d = normalize(vDomeDirection); float up = smoothstep(.36, .60, d.y);
  vec2 q = d.xz / (max(d.y, 0.) + .22); q = vec2(.891 * q.x + .454 * q.y, .891 * q.y - .454 * q.x);
  vec3 wide = texture2D(uAirTile, q * .29 + vec2(.13 + uAirDrift, .37)).rgb, near_ = texture2D(uAirTile, q * .83 + vec2(.61 + uAirDrift * 1.7, .08)).rgb;
  float stroke = (wide.g - .5) * 1.3 + (near_.g - .5) * .9, sun = smoothstep(.1, .95, dot(d, uVisibleSun));
  c *= 1. + up * stroke * vec3(.30, .17, .10);
  float fine = texture2D(uAirTile, q * vec2(1.3, 2.1) + vec2(.27 + uAirDrift * 1.7, .44)).g;
  float ice = up * clamp(wide.r * smoothstep(.22, .78, .55 * near_.g + .45 * fine) * 1.25 + .10 * wide.b, 0., 1.);
  return c + ice * mix(vec3(62., 62., 46.), vec3(96., 76., 48.), sun);
}
`,i3=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${su(hc[0][1])};
  ${hc.slice(1).map(([e,t],n)=>`c = mix(c, ${su(t)}, clamp((t - ${hc[n][0].toFixed(2)}) / ${(e-hc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,mc=[.16,.72];function iu({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:s=!0,still:i=!1}){let d=new Re(new Pa(2900,48,32),new ut({side:Wl,fog:!1,depthWrite:!1}));d.material.defines={USE_UV:""};let u={value:0};d.material.onBeforeCompile=k=>{k.uniforms.uAirTile=zn.air,k.uniforms.uAirDrift=u,k.uniforms.uVisibleSun=r,k.vertexShader=`varying vec3 vDomeDirection;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),k.fragmentShader=s3+i3+k.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},d.material.customProgramCacheKey=()=>"sky-dome",d.renderOrder=2,e.add(d);let A=new Xn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,k=>{o&&!n&&o(k),y.visible=!0});n&&(A.userData.halved=!0),A.colorSpace=Eo,A.wrapS=Ws;let c={value:0},f={value:0},m={value:new j},h=null;s&&(h=new Xn().load("./sky_billow.png?v="+t),h.wrapS=Ws,h.wrapT=Yn,h.minFilter=Ot,h.generateMipmaps=!1);let x=2500,p=Math.tan(28.74*Math.PI/180),I=Math.tan(-12.196*Math.PI/180),b=x*.747*(p-I),g=k=>new ut({map:A,side:Wl,fog:!1,depthWrite:!1,transparent:k}),w=g(!0),E=g(!1);w.onBeforeCompile=E.onBeforeCompile=k=>{k.uniforms.uVisibleSun=r,k.uniforms.uVisibleSunOn=a,k.uniforms.uSkyShift=c,k.uniforms.uSkyNear=f,h&&(k.uniforms.uSkyBillow=m,k.uniforms.uSkyBillowMap={value:h}),k.vertexShader=`varying vec3 vSkyDirection;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),k.fragmentShader=uc+`varying vec3 vSkyDirection;
`+l0+f0+(h?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+k.fragmentShader,k.fragmentShader=k.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
         float vv = v < hv ? v : hv + (v - hv) / 1.22;
         vec2 suv = skySway(vec2(vMapUv.x, vv));
#ifdef SKY_BILLOW
         vec4 bA = texture2D(uSkyBillowMap, suv), bB = texture2D(uSkyBillowMap, suv + vec2(0.5, 0.0));
         vec2 bd = (bA.rg * 2.0 - 1.0) * uSkyBillow.x + (bA.ba * 2.0 - 1.0) * uSkyBillow.y + (bB.rg * 2.0 - 1.0) * uSkyBillow.z;
         suv += bd * vec2(1.0 / 8192.0, -1.0 / 1024.0);
#endif


         float bank=smoothstep(.30,.37,vv)*(1.-smoothstep(.50,.65,vv));
         float scallop=sin(94.25*suv.x+uSkyShift*15.)+.48*sin(175.93*suv.x-uSkyShift*48.);
         suv.y+=bank*.0027*scallop;
         vec4 sampledDiffuseColor = texture2D(map,suv);


         vec3 c=sampledDiffuseColor.rgb;
         vec3 soft=texture2D(map,suv,1.55).rgb;
         float clouds=smoothstep(-.25,.06,c.r-c.b)*smoothstep(.27,.37,vv);
         c+=clamp(c-soft,-.085,.085)*.62*clouds;
         sampledDiffuseColor.rgb=paintedSun(vSkyDirection,cloudWash(skyJoin(c,suv),vv),uSkyShift);
         diffuseColor *= sampledDiffuseColor; }`),k.fragmentShader=k.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${mc[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${mc[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let v=new Re(new Qo(x,x,b,96,3,!0),w),l=v.geometry,y=new Re(l.clone(),E);for(let k of[l,y.geometry]){let{position:F,uv:L}=k.attributes,z=97,H=[];[mc[1],mc[0]].forEach((P,N)=>{for(let G=(N+1)*z;G<(N+2)*z;G++)F.setY(G,(P-.5)*b),L.setY(G,P)});for(let P of k===l?[0,2]:[1])for(let N=0;N<z-1;N++){let G=P*z+N,O=G+z;H.push(G,O,G+1,O,O+1,G+1)}k.setIndex(H)}y.renderOrder=3,y.visible=!!A.version,v.add(y),v.position.y=x*.747*I+b/2,v.renderOrder=-2,v.onBeforeRender=y.onBeforeRender=(k,F,L)=>{let z=L.matrixWorld.elements;f.value=1-zt.smoothstep(Math.hypot(z[12]-14,z[14]),45,100)},e.add(v);let B=d.geometry.index.array,C=d.geometry.parameters.widthSegments*6,S=13.5*C,Q=B.slice(S,S+2*C);B.copyWithin(S,S+2*C),B.set(Q.subarray(C),B.length-2*C),B.set(Q.subarray(0,C),B.length-C),d.material.onBeforeRender=(k,F,L,z)=>{let H=L.matrixWorld.elements,P=0;if(A.version&&v.visible&&w.visible&&w.opacity===1&&v.layers.test(L.layers)&&L.isPerspectiveCamera&&L.near<5&&H[12]**2+H[14]**2<1e6&&H[13]>-100&&H[13]<500){let N=L.projectionMatrix.elements;P=H[13]<0||N[2]||N[6]?1:2}z.setDrawRange(0,z.index.count-C*P)};let R=0,_=Math.PI*2,M=n3*js.billowPeak/Math.sqrt(1.5);function D(k){R=k;let F=au[0]*Math.sin(_*R/ru[0])+au[1]*Math.sin(_*R/ru[1]);c.value=o3/360*F,u.value=R/9e3,m.value.set(...r3.map(L=>M*Math.sin(_*R/L)))}function T(k){i||D(R+k)}return{panoTex:A,billowTex:h,dome:d,band:v,mid:y,shift:c,near:f,update:T,setTime:D,get t(){return R}}}var nr=.02,$a=9.8,cu=new j(.84,.24,.485).normalize(),c3=`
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
  }`,l3=`
  uniform sampler2D uMap; uniform vec3 uSun; uniform float uSea, uWet;
  varying vec3 vW, vN; varying vec2 vUv, vFlank;
  void main() {
    if (vW.y < uSea - .004) discard;
    vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.), V = normalize(cameraPosition - vW);
    vec3 albedo = texture2D(uMap, vUv).rgb;


    float belly=1.-smoothstep(-.065,.045,vFlank.y);
    float flank=(1.-smoothstep(.31,.45,abs(vFlank.x)))*(1.-smoothstep(.008,.059,abs(vFlank.y)));
    albedo*=mix(vec3(.77,.96,1.08),vec3(1.11,1.06,.94),belly);
    vec2 scales=vFlank*vec2(42.,64.);
    float visibleScale=1.-smoothstep(.19,.48,max(fwidth(scales.x),fwidth(scales.y)));
    float arc=cos(6.28318*scales.x+1.4*sin(scales.y*6.28318));
    albedo+=vec3(.055,.082,.096)*flank*(1.+.44*visibleScale*arc);
    vec3 sky = vec3(.55, .66, .82), sea = vec3(.34, .42, .46), sun = vec3(1., .91, .76) * 1.3;
    float d = max(dot(N, uSun), 0.);
    vec3 c = albedo * (mix(sea, sky, N.y * .5 + .5) * 1.05 + sun * d);
    float lum = dot(albedo, vec3(.3, .55, .15));
    float spec = pow(max(dot(N, normalize(uSun + V)), 0.), 60.) * (.5 + 1.5 * lum) * uWet;
    float fres = pow(1. - max(dot(N, V), 0.), 4.);
    c += sun * spec + sky * fres * .36 * uWet;
    c += flank * uWet * vec3(.28,.235,.15) * smoothstep(.54,.94,dot(reflect(-V,N),uSun));
    gl_FragColor = vec4(c, 1.);
    #include <colorspace_fragment>
  }`,lu=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,f3=`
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
  }`,A3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${lu}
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
  }`,u3=`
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
  }`,d3=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,h3=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,m3=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,p3=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${lu}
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
  }`;function fu({scene:e,camera:t,rand:n=Math.random}){let o=($,ee)=>$+(ee-$)*n(),r=0,a=[0,1,2].map(()=>{let $={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:cu},uSea:{value:nr},uWet:{value:1}},ee=new Re(new nt,new xt({uniforms:$,vertexShader:c3,fragmentShader:l3,side:at,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,leap:null}}),s=a[0].mesh,i=!1;function d($){$.material.map&&($.material.map.colorSpace=Eo);for(let ee of a)ee.mesh.geometry=$.geometry,ee.u.uMap.value=$.material.map;i=!0}let u=new Qo(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let $={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:cu},uC:{value:new j}},ee=new Re(u,new xt({uniforms:$,vertexShader:f3,fragmentShader:A3,transparent:!0,depthWrite:!1,side:at,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1}}),c=new qi(.5,40).rotateX(-Math.PI/2),f=Array.from({length:6},()=>{let $={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},ee=new Re(c,new xt({uniforms:$,vertexShader:m3,fragmentShader:p3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,ee.renderOrder=-1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1,r:.5}}),m=new No(1,1),h=Array.from({length:8},()=>{let $={uAge:{value:0},uOpacity:{value:.2}},ee=new Re(m,new xt({uniforms:$,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:h3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1.3,p:new j,size:.4}}),x=160,p=new nt,I=new Float32Array(x*12),b=[];for(let $=0;$<x;$++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],$*12);let ee=$*4;b.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}p.setAttribute("position",new He(I,3)),p.setIndex(b),p.userData.dynamic=!0;let g=new He(new Float32Array(x*12),3),w=new He(new Float32Array(x*12),3),E=new He(new Float32Array(x*4).fill(-1e9),1),v=new He(new Float32Array(x*4),1);p.setAttribute("aP0",g),p.setAttribute("aV0",w),p.setAttribute("aT0",E),p.setAttribute("aSize",v);let l={uT:{value:0},uPx:{value:.001},uSea:{value:nr}},y=new Re(p,new xt({uniforms:l,vertexShader:u3,fragmentShader:d3,transparent:!0,depthWrite:!1,side:at,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function S($,ee,Z,de=r){let Ae=B;B=(B+1)%x;for(let ie=Ae*4;ie<Ae*4+4;ie++)g.setXYZ(ie,$.x,$.y,$.z),w.setXYZ(ie,ee.x,ee.y,ee.z),E.setX(ie,de),v.setX(ie,Z);g.needsUpdate=w.needsUpdate=E.needsUpdate=v.needsUpdate=!0,C=Math.max(C,de+1.7)}let Q=null,R=0,_=[-1e9,-1e9,-1e9,-1e9];function M($){Q=$}let D=$=>$.reduce((ee,Z)=>r-Z.t0>Z.life?Z:r-ee.t0>r-Z.t0?ee:Z,$[0]),T=new j,k=new j;function F($,ee,Z,de,Ae=0){let ie=Z?1+.6*Ae:.45,ve=Z?.8:.4,me=D(A);me.t0=r,me.life=ve,me.mesh.position.set($,nr-.01,ee),me.mesh.visible=!0,me.u.uR0.value=Z?.08:.04,me.u.uR1.value=Z?.15*ie:.08,me.u.uH.value=Z?o(.4,.52)*ie:o(.22,.3),me.u.uSeed.value=n(),me.u.uC.value.set($,nr,ee);let Se=D(f);Se.t0=r,Se.life=Z?3.2:2,Se.r=Z?.55*ie:.3,Se.mesh.position.set($,nr+.004,ee),Se.mesh.visible=!0,Se.u.uSeed.value=n(),Se.u.uC.value.set($,nr,ee);let Ie=Math.round(Z?o(22,34)*Math.min(ie,1.4):o(8,12)),Be=me.u.uR1.value;for(let se=0;se<Ie;se++){let pe=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,le=Z?o(1.5,3):o(1.1,2.2);T.set($+Math.cos(pe)*Be*.8,nr+o(.02,.12),ee+Math.sin(pe)*Be*.8),k.set(Math.cos(pe)*Math.cos(re)*le+de.x*.15,Math.sin(re)*le,Math.sin(pe)*Math.cos(re)*le+de.z*.15),S(T,k,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let se=0;se<3;se++){let pe=D(h);pe.t0=r+.05*se,pe.life=o(1,1.5),pe.size=o(.35,.6)*ie,pe.p.set($+o(-.15,.15),nr+o(.1,.25),ee+o(-.15,.15)),pe.u.uOpacity.value=o(.05,.1)}if(Q){let se=R;R=(R+1)%4,Q[se].set($,ee,0,Z?1:.6),_[se]=r}}let L=new no,z=new no,H=new et,P=new j(0,1,0),N=new j(0,0,1),G=new j,O=new j,K=new j;function U($,ee,Z=o(0,Math.PI*2)){let de=i&&a.find(ge=>!ge.leap);if(!de)return!1;let Ae=o(.5,.66),ie=o(.4,.75),ve=.55*Ae,me=ie+ve,Se=Math.sqrt(2*me/$a),Ie=2*Se,Be=$a*Se,se=o(1.7,2.6),pe=se/Ie,re=(Be-Math.sqrt(Be*Be-2*$a*ve))/$a,le=n()<.55?o(.6,1):o(0,.3);return de.leap={t0:r,L:Ae,dur:Ie,vy:Be,vh:pe,dir:new j(Math.cos(Z),0,Math.sin(Z)),x0:$,z0:ee,depth:ve,tOut:re,tIn:Ie-re,roll:(n()<.5?-1:1)*(.15+.75*le),slap:le,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},de.mesh.scale.setScalar(Ae),de.mesh.visible=!0,!0}let q=[];function W($){if(!i)return!1;let ee=r,Z=o(0,Math.PI*2),de=null;for(let Ae of $){let ie=Ae===de;de=Ae,ie||(Z=o(0,Math.PI*2)),q.push({at:ee,x:Ae.x+(ie?o(-1.6,1.6):0),z:Ae.z+(ie?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),ee+=ie?o(.25,1.1):o(.4,2.2)}return!0}function V($,ee,Z){return Z.set($.x0+$.dir.x*$.vh*ee,nr-$.depth+$.vy*ee-.5*$a*ee*ee,$.z0+$.dir.z*$.vh*ee)}function oe($,ee){let Z=$.leap,de=r-Z.t0,Ae=$.u;if(de>Z.dur+.25){$.leap=null,$.mesh.visible=!1;return}V(Z,de,$.mesh.position);let ie=Math.max(0,de-.05);O.set(Z.dir.x*Z.vh,Z.vy-$a*ie,Z.dir.z*Z.vh),H.lookAt(O,G,P),L.setFromRotationMatrix(H);let ve=Math.min(1,Math.max(0,(de-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));L.multiply(z.setFromAxisAngle(N,Z.roll*(ve*ve*(3-2*ve)))),$.mesh.quaternion.copy(L);let me=de-Z.tOut,Se=de<Z.tOut?1:Math.exp(-Math.max(0,me)/.12);Z.phase+=ee*(de<Z.tOut?8:5)*6.2832,Ae.uPhase.value=Z.phase,Ae.uAmp.value=.1*Se+.012,Ae.uFlex.value=Z.kick*.5*(.15*te(.55,.95,ve)-.1*Math.exp(-Math.max(0,me)/.1)*(de>Z.tOut?1:0)),me>0&&me<.22&&n()<Math.min(1,ee*50)&&($.mesh.localToWorld(K.set(0,0,-.42)),S(K,O.clone().multiplyScalar(.5).add(k.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&de>=Z.tOut&&(Z.crossed=1,V(Z,Z.tOut,T),F(T.x,T.z,!1,O)),Z.crossed===1&&de>=Z.tIn&&(Z.crossed=2,V(Z,Z.tIn,T),F(T.x,T.z,!0,O,Z.slap))}function te($,ee,Z){let de=Math.min(1,Math.max(0,(Z-$)/(ee-$)));return de*de*(3-2*de)}function ae($){r+=$;for(let ee=q.length-1;ee>=0;ee--)if(r>=q[ee].at){let Z=q.splice(ee,1)[0];U(Z.x,Z.z,Z.a)}for(let ee of a)ee.leap&&oe(ee,$);for(let ee of A){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z)}for(let ee of f){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.scale.setScalar(2*ee.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let ee of h){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.position.copy(ee.p).y+=.12*Z*ee.life,ee.mesh.quaternion.copy(t.quaternion),ee.mesh.scale.setScalar(ee.size*(.7+.6*Z)))}if(y.visible=r<C,l.uT.value=r,y.visible&&(l.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),Q)for(let ee=0;ee<4;ee++){let Z=r-_[ee];Z>4.5?Q[ee].w=0:Q[ee].z=Z}}return{fish:s,fishes:a.map($=>$.mesh),setModel:d,setRipples:M,start:U,school:W,update:ae,splash:F,parts:{crowns:A,foams:f,mists:h,drops:y},get active(){return q.length>0||a.some($=>$.leap)},get ready(){return i}}}var Pt={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},g3=Pt.step.toFixed(2),v3=10,pc=8,nn=36,un=12,uu=e=>e!==0&&(e&1)===0,du=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,hu=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function mu(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let i=t;i<t+2;i++)e.setY(i,e.getY(i)-(s+.02)/a.y);return s}function pu(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),s=a+3,i=a-6,d=a-3,u=0,A=0;for(let f=0;f<3;f++){let m=e[a+f]+e[s+f]-e[i+f]-e[d+f],h=e[s+f]-e[a+f];u+=m*m/4,A+=h*h}let c=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let f=0;f<3;f++){let m=(e[a+f]+e[s+f])/2,h=m+c*(m-(e[i+f]+e[d+f])/2),x=.03*(e[s+f]-e[a+f]);e[a+f]=o(h-x),e[s+f]=o(h+x)}}}var x3=.27,y3=.23,A0=.22;function gu(e,t,n,o){let r=0,a=[0,0,0,0];for(let s=n;s<o;){if(!uu(t[s*4+3])){s++;continue}let i=s*3;s+=pc;let d=0,u=0,A=!1,c=0,f=0,m=0,h=0,x=0,p=0;for(let E=0;E<4;E++){let v=i+E*6,l=e[v+3]-e[v],y=e[v+4]-e[v+1],B=e[v+5]-e[v+2],C=(e[v]+e[v+3])/2,S=(e[v+1]+e[v+4])/2,Q=(e[v+2]+e[v+5])/2;a[E]=Math.sqrt(l*l+y*y+B*B),a[E]>u&&(u=a[E]),E&&(d+=Math.sqrt((C-h)**2+(S-x)**2+(Q-p)**2),l*c+y*f+B*m<0&&(A=!0)),c=l,f=y,m=B,h=C,x=S,p=Q}if(!d||!A&&u<=x3*d&&a[3]<=A0*1.6*u)continue;r++;let I=Math.min(1,y3*d/u),b=0,g=0,w=0;for(let E=0;E<4;E++){let v=i+E*6,l=(e[v+3]-e[v])*b+(e[v+4]-e[v+1])*g+(e[v+5]-e[v+2])*w<0?-1:1,y=l*.5*I*(E===3&&a[3]>A0*u?A0*u/a[3]:1);for(let B=0;B<3;B++){let C=(e[v+B]+e[v+B+3])/2,S=y*(e[v+B+3]-e[v+B]);e[v+B]=Math.round(C-S),e[v+B+3]=Math.round(C+S)}b=e[v+3]-e[v],g=e[v+4]-e[v+1],w=e[v+5]-e[v+2]}}return r}function w3(e,t,n,o){let r=n.length/4,a=0,s=c=>{for(let f=0;f<r;)uu(n[f*4+3])?((e[(f+6)*3+1]||e[(f+7)*3+1])&&c(f),f+=pc):f++};s(()=>a++);let i=new Int16Array(a*nn),d=new Uint8Array(a*un),u=new Float32Array(a),A=0;return s(c=>{let f=A*nn,m=A*un;for(let h=c;h<c+pc;h++)i[f++]=e[h*3],i[f++]=e[h*3+1],i[f++]=e[h*3+2],i[f++]=h-c&1?h-c===1?o[c]-32768:0:Math.round(t[h*4+3]*32767/255);for(let h=0;h<4;h++)i[f++]=n[c*4+h];for(let h=c;h<c+pc;h+=2)for(let x=0;x<3;x++)d[m++]=t[h*4+x]+t[h*4+4+x]+1>>1;u[A++]=o[c]/65535}),{count:a,shape:i,tint:d,own:u}}var vu="swA swB swC swD swE swF swG swH".split(" "),xu=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${vu.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${g3}, away = smoothstep(.66 * far, far, off);
    vec4 soft = vec4(u * u * u, 3. * u * u * t, 3. * u * t * t, t * t * t), hard = max(1. - abs(vec4(0., 1., 2., 3.) - at), 0.), w = mix(soft, hard, away);
    bool other = (gl_VertexID & 1) == 1;
    vec3 a = swA.xyz, b = swC.xyz, c = swE.xyz, d = swG.xyz, a1 = swB.xyz, b1 = swD.xyz, c1 = swF.xyz, d1 = swH.xyz;
    vec3 spine = .5 * mat4x3(a + a1, b + b1, c + c1, d + d1) * w, half_ = .5 * mat4x3(a1 - a, b1 - b, c1 - c, d1 - d) * w * mix(1.22 * mix(.30, 1., smoothstep(0., .30, t)), 1., away);

    vec3 foot = uRootC + uRootH * _root3q.xyz, mid = foot + .25 * SWARD_SCALE * (b + b1 + c + c1), tip = foot + .5 * SWARD_SCALE * (d + d1);
    half_ *= mix(.26, 1., smoothstep(.25, 1.35, min(distance(cameraPosition, mid), distance(cameraPosition, tip))));
    swPos = (spine + (other ? half_ : -half_)) * mix(1., 1. - smoothstep(.45 * far, .98 * far, off), step(.5, swD.w));
    _height4 = vec4(dot(vec4(swA.w, swC.w, swE.w, swG.w), w)); _phase = (swB.w * 32767. + 32768.) / 65535.;
    swTint = mat4x3(swT0.rgb, vec3(swT0.a, swT1.rg), vec3(swT1.ba, swT2.r), swT2.gba) * w;

    float tone = dot(swTint, vec3(.2126, .7152, .0722)), low = (1. - smoothstep(.75, 1.20, foot.y)) * (1. - away);
    swTint *= mix(1., max(1., mix(1., .40 / max(tone, .08), .78)), low);
  }
  #endif
`,yu=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function E3(e,t,n,o){let r=f=>{let m=Math.sin(n*917.3+f*78.2)*43758.5;return m-Math.floor(m)},a=1.5*(r(1)-.5),s=Math.cos(a)*(.78+.18*r(2)),i=Math.sin(a)*(.78+.18*r(2)),d=6.2832*r(3),u=.08+.11*r(4),A=.74+.24*r(5);for(let f=t;f<t+32;f+=4){let m=e[f],h=e[f+2];e[f]=s*m+i*h,e[f+1]*=A,e[f+2]=s*h-i*m}e[t+15]=32767;let c=(f,m)=>{e[t+f]=Math.max(-32767,Math.min(32767,e[t+f]+m/o[f-32]))};c(32,u*Math.cos(d)),c(33,-.012),c(34,u*Math.sin(d))}function b3(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+un;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var oa=3,dn=12,Oo=1.2,B3=.9,I3=(e,t)=>e*e+t*t<Oo*Oo?0:1+Math.min(dn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*dn/2)),rr=[2,3],C3=e=>e<rr[0]?0:e<rr[1]?1:2,Au=(e,t)=>e<0?0:e===0?Oo:e>rr.length?t:rr[e-1],S3=(e,t,n=Oo)=>[e,e+1].flatMap(o=>{let r=(o*2/dn-1)*Math.PI;return[n*Math.cos(Math.PI/dn),t/Math.cos(Math.PI/dn)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),M3=[[-Oo,-Oo],[-Oo,Oo],[Oo,-Oo],[Oo,Oo]];function R3(e,t,n,o,r,a,s,i=Oo){let d=t<0?M3:S3(t,r,i);return e.every(({normal:u,constant:A})=>d.some(([c,f])=>u.x*(n+c)+u.z*(o+f)+Math.max(u.y*a,u.y*s)+A>-B3))}function wu(e,t,{pairs:n=10,reach:o=Pt.reach,thick:r=!1,points:a=!1,sync:s=!1}={}){Pt.reach=o,Pt.sync=s;let i=e.getContext(),d=new et,u=new uo,A=new Map,c=new ze(1e6,1e6),f=null,m=null,h=0,x=[],p=[],I=[],b,g,w=!0,E=0,v=0,l=[];function y(_){let M=[],D=new He(new Float32Array(n*6),3);h=_;for(let k=2;k<n*2;k+=2)M.push(k-2,k-1,k,k-1,k+1,k);b=new Yl(new Int16Array(_*nn),nn),g=new Yl(new Uint8Array(_*un),un);for(let k of[b,g])k.setUsage(Fa);let T=new _A(M,1);return Array.from({length:dn+1},()=>Array.from({length:rr.length+1},()=>{let k=new Ga;return k.setIndex(T),k.setAttribute("position",D),k.boundingSphere=new Yt,B(k,0,0),k}))}function B(_,M,D){let T=M*nn,k=M*un;_.instanceCount=D,_.userData.from=M,_.userData.filled=v,vu.forEach((F,L)=>_.setAttribute(F,new Jn(b,4,T+L*4,!0))),_.setAttribute("_root3q",new Jn(b,4,T+32,!0));for(let F=0;F<3;F++)_.setAttribute("swT"+F,new Jn(g,4,k+F*4,!0))}function C(_){return m||(m=_.clone(),m.onBeforeCompile=_.onBeforeCompile,Object.hasOwn(_,"customProgramCacheKey")&&(m.customProgramCacheKey=_.customProgramCacheKey),m.defines={..._.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},m.name=(_.name||"blade")+" sward",m)}function S(_){let M=_.mesh.geometry,D=M.attributes,T=D.position.count,k=[D.position,D.color,D._root3q,D._phase].map(N=>e.isolaAttributes.get(N)?.buffer);if(k.some(N=>!N))return null;let F=[T*6,T*4,T*8,T*2],L=F.reduce((N,G)=>N+G),z=i.createBuffer(),H=0;i.bindBuffer(i.COPY_WRITE_BUFFER,z),i.bufferData(i.COPY_WRITE_BUFFER,L,i.STREAM_READ),k.forEach((N,G)=>{i.bindBuffer(i.COPY_READ_BUFFER,N),i.copyBufferSubData(i.COPY_READ_BUFFER,i.COPY_WRITE_BUFFER,0,H,F[G]),H+=F[G]}),i.bindBuffer(i.COPY_READ_BUFFER,null),i.bindBuffer(i.COPY_WRITE_BUFFER,null);let P=Pt.sync?null:i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);return i.flush(),{buffer:z,wait:P,n:T,total:L,seen:E,blades:null}}function Q(_){if(_.blades)return!0;if(_.wait){let T=i.clientWaitSync(_.wait,0,0);if(T!==i.ALREADY_SIGNALED&&T!==i.CONDITION_SATISFIED)return!1;i.deleteSync(_.wait)}let M=new ArrayBuffer(_.total),D=_.n;return i.bindBuffer(i.COPY_READ_BUFFER,_.buffer),i.getBufferSubData(i.COPY_READ_BUFFER,0,new Uint8Array(M)),i.bindBuffer(i.COPY_READ_BUFFER,null),i.deleteBuffer(_.buffer),_.buffer=_.wait=null,_.blades=w3(new Int16Array(M,0,D*3),new Uint8Array(M,D*6,D*4),new Int16Array(M,D*10,D*4),new Uint16Array(M,D*18,D)),w=!0,!0}function R(_,M,D){let T=t.c.value,k=t.h.value,F=[k.x/32767,k.y/32767,k.z/32767],L=Pt.reach*Pt.reach,z=Math.ceil(Pt.reach*3),H=Array.from({length:(dn+1)*z},()=>[]),P=0,N=0;if(D.forEach(({blades:O},K)=>{for(let U=0;U<O.count;U++){let q=U*nn+32,W=T.x+F[0]*O.shape[q]-_,V=T.z+F[2]*O.shape[q+2]-M,oe=W*W+V*V;if(oe>=L)continue;let te=Math.sqrt(oe);O.own[U]<=Math.max(Xi(Math.max(0,te-1)),Xi(te),Xi(te+1))+1e-4&&(H[I3(W,V)*z+Math.floor(te*3)].push(K*65536+U),P+=r?2:1)}}),P>h){for(let O of l.flat())O.dispose();l=y(Math.ceil(P*1.35)),f.children.forEach((O,K)=>{O.geometry=l[K][0]})}let G=rr.length+1;v++,I=Array((dn+1)*G+1).fill(0),x=Array((dn+1)*G).fill(1e9),p=Array((dn+1)*G).fill(-1e9);for(let O=0;O<H.length;O++){let K=O%z,U=Math.floor(O/z)*G+C3((K+.5)/3);(K===0||K===rr[0]*3||K===rr[1]*3)&&(I[U]=N);for(let q of H[O]){let W=D[q>>>16].blades,V=q&65535,oe=T.y+F[1]*W.shape[V*nn+33];oe<x[U]&&(x[U]=oe),oe>p[U]&&(p[U]=oe);for(let te=0;te<=+r;te++)b.array.set(W.shape.subarray(V*nn,(V+1)*nn),N*nn),g.array.set(W.tint.subarray(V*un,(V+1)*un),N*un),te&&(E3(b.array,N*nn,W.own[V],F),b3(g.array,N*un,W.own[V])),N++}}for(let[O,K]of[[b,nn],[g,un]])O.clearUpdateRanges(),O.addUpdateRange(0,P*K),O.needsUpdate=!0;I[(dn+1)*G]=P,c.set(_,M),w=!1}return{get mesh(){return f},held:A,state:Pt,material:C,update(_){let M=Pt.uniform.value,D=fn[0];if(!D?.near||!D.mesh.parent)return;if(!f){f=new qt,f.name="near_sward",f.matrixAutoUpdate=!1,f.matrix.copy(D.mesh.matrix),D.mesh.parent.add(f),l=y(1024);for(let[O]of l){let K=new Re(O,C(D.near));K.name="near_sward",K.renderOrder=-1,K.castShadow=K.frustumCulled=K.matrixAutoUpdate=!1,K.raycast=()=>{},K.layers.set(oa),f.add(K)}f.updateMatrixWorld(!0)}m.clippingPlanes!==D.near.clippingPlanes&&(m.clippingPlanes=D.near.clippingPlanes,m.clipIntersection=D.near.clipIntersection,m.needsUpdate=!0),E++;let{x:T,y:k,z:F}=_.position,L=Pt.reach+Pt.step,z=[],H=Pt.on,P=!1;if(Pt.on)for(let O of fn){let{min:K,max:U}=O.c,q=Math.max(K[0]-T,0,T-U[0]),W=Math.max(K[1]-k,0,k-U[1]),V=Math.max(K[2]-F,0,F-U[2]);if(q*q+W*W+V*V>L*L)continue;P=!0;let oe=A.get(O);if(!oe){if(oe=S(O),!oe){H=!1;continue}A.set(O,oe)}oe.seen=E,Q(oe)?z.push(oe):H=!1}let N=Math.hypot(T-c.x,F-c.y);if(H&&P&&(w||N>Pt.step)){R(T,F,z);for(let[O,K]of A)A.size>v3&&K.seen!==E&&K.blades&&A.delete(O)}let G=Pt.on&&P&&Math.hypot(T-c.x,F-c.y)<1.2&&I.at(-1)>0;if(M.set(c.x,c.y,G?Pt.reach*Pt.reach:-1),f.visible=G,G){_.layers.enable(oa),_.updateMatrixWorld(),u.setFromProjectionMatrix(d.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse));let O=rr.length+1;f.children.forEach((K,U)=>{let q=-1,W=0;for(let ae=0,$=U*O;ae<O;ae++,$++)I[$+1]>I[$]&&(Pt.whole||R3(u.planes,U-1,c.x,c.y,Au(ae+1,Pt.reach),x[$]-.05,p[$],Au(ae,Pt.reach)))&&(q<0&&(q=ae),W=ae);if(K.visible=q>=0,!K.visible)return;let V=l[U][q],oe=I[U*O+q],te=I[U*O+W+1]-oe;(V.userData.from!==oe||V.userData.filled!==v)&&B(V,oe,te),V.instanceCount=te,K.geometry=V})}}}}var Q3=34,Za=21,Eu=2.5,bu=2.4,k3=Za/Eu+bu;function Bu(e,t,n,o,r=0){let a=e.x-t.x*Za*.45,s=e.z-t.y*Za*.45,i=[];for(let d=0;d<=Za+.01;d+=Za/10)for(let u of[-1.3,0,1.3]){let A=a+t.x*d-t.y*u,c=s+t.y*d+t.x*u;if(o(A,c))return null;u===0&&i.push(Math.max(r,n(A,c)))}return i[0]<r+.2?null:{from:new ze(a,s),ground:new j(i[0],Math.max(i[4],i[5],i[6]),i[10])}}function T3(){let e=[],t=[];[[0,.1,0],[.25,.34,.05],[.55,.48,.13],[.82,.4,.24],[1,.2,.34]].forEach(([r,a,s],i)=>{for(let d of[-1,0,1])e.push(d*a,r-.5-(d===0&&i===4?.13:0),s+(d?.1:0)*r);if(i)for(let d of[0,1]){let u=i*3+d,A=u-3;t.push(A,A+1,u,A+1,u+1,u)}});let o=new Ga;return o.setAttribute("position",new De(e,3)),o.setIndex(t),o.instanceCount=Q3,o}var D3=`
uniform vec2 uFrom, uWay; uniform vec3 uGround; uniform float uAge, uOwn; varying vec3 vPaint;
float lot(float a,float b){ return fract(sin(a*12.9898+b*78.233+uOwn*3.17)*43758.5453); }
void main(){
  float n=float(gl_InstanceID)+1., h1=lot(n,1.), h2=lot(n,2.), h3=lot(n,3.), h4=lot(n,4.);
  float age=uAge-${bu.toFixed(1)}*h1*h1, s=${Eu.toFixed(1)}*age, k=clamp(s/${Za.toFixed(1)},0.,1.);
  float size=(.052+.040*h2)*smoothstep(.0,.10,k)*(1.-smoothstep(.86,1.,k));
  gl_Position=vec4(2.,2.,2.,1.); vPaint=vec3(0.); if(size<=.0005)return;
  float ground=k<.5?mix(uGround.x,uGround.y,k*2.):mix(uGround.y,uGround.z,k*2.-1.);

  float turn=6.2831853*smoothstep(.30,.60,k), wide=.95;
  float along=s-wide*sin(turn), up=.20+1.35*smoothstep(.0,.42,k)+wide*(1.-cos(turn))*.62+.28*sin(.55*s+uOwn), side=.75*sin(.33*s+uOwn*2.);

  float a=6.2831853*h3+.9*age*(h4-.5), r=(.10+.85*sqrt(h2))*(.35+.65*k);
  side+=r*cos(a)+.10*sin(2.9*age+7.*h4); up+=.62*r*sin(a)+.07*sin(3.7*age+9.*h1);
  vec3 at=vec3(uFrom.x+uWay.x*along-uWay.y*side,ground+max(up,.05),uFrom.y+uWay.y*along+uWay.x*side);

  float p=6.28*h1+age*(1.6+2.2*h2), q=6.28*h4+age*(1.1+1.9*h3); vec3 v=position; v.z=abs(v.z);
  v.yz=mat2(cos(p),sin(p),-sin(p),cos(p))*v.yz; v.xz=mat2(cos(q),sin(q),-sin(q),cos(q))*v.xz;
  float lit=.5+.5*sin(p+1.1)*cos(q);
  vPaint=mix(vec3(.66,.130,.235),vec3(.84,.330,.40),smoothstep(.2,.8,h3)); vPaint=mix(vPaint,vec3(.90,.70,.64),step(.80,h1)); vPaint*=mix(vec3(.62,.62,.80),vec3(1.14,1.06,.96),lit)*(.86+.30*(position.y+.5));
  gl_Position=projectionMatrix*viewMatrix*vec4(at+v*size,1.);
}
`;function Iu(e){let t={uFrom:{value:new ze},uWay:{value:new ze(1,0)},uGround:{value:new j},uAge:{value:0},uOwn:{value:0}},n=new xt({uniforms:t,side:at,vertexShader:D3,fragmentShader:`varying vec3 vPaint;
void main(){ gl_FragColor=vec4(vPaint,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Re(T3(),n);o.name="petals on the wind",o.frustumCulled=o.castShadow=o.matrixAutoUpdate=o.visible=!1,o.layers.set(oa),o.raycast=()=>{},e.add(o);let r=null;return{mesh:o,get flying(){return r!==null},start(a,s,i,d){t.uFrom.value.copy(s.from),t.uGround.value.copy(s.ground),t.uWay.value.copy(i),t.uOwn.value=d,r=a},update(a){if(r===null)return;let s=a-r;if(s>k3){r=null,o.visible=!1;return}o.visible=!0,t.uAge.value=s}}}var{sin:es,cos:Js,PI:ts,min:na,max:ra,hypot:z3,abs:Mu}=Math,u0=2*ts,_3=(e,t,n)=>e+(t-e)*n;var ko=6,os=7,Cu=[.9,1.02,1.08,1.04,.92,.66],L3=.088,Su={full:[0,3,1,4,0,2,5,ko,ko,ko,ko,ko,os,os],light:[0,3,1,4,2,ko,ko,ko,os,os]},F3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],H3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],N3=(e,t)=>{let n=e.length-1,o=na(n-1e-6,ra(0,t*n)),r=Math.floor(o),a=o-r,s=i=>e[ra(0,na(n,i))];return[0,1].map(i=>{let d=s(r-1)[i],u=s(r)[i],A=s(r+1)[i],c=s(r+2)[i];return .5*(2*u+(A-d)*a+(2*d-5*u+4*A-c)*a*a+(3*u-d-3*A+c)*a*a*a)})};function P3(e,t,n){let o=N3(t?H3:F3,n),r=(i,d)=>ra(0,1-Mu(n-i)/d),a=ra(0,na(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(t?.022*Js(n*u0*11)+(e===2?0:.1*r(.5,.06)):.016*Js(n*u0*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[o[0]*s,o[1]*s]}function G3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,i,d,u,A)=>(s.pos.push(...i),s.nor.push(...d),s.part.push(...u),s.ink.push(...A),s.pos.length/3-1);e.forEach((s,i)=>{let d=i*7%10/10,u=(c,f)=>c.forEach(([m,h,x,p,I],b)=>{let g=c[ra(0,b-1)],w=c[na(c.length-1,b+1)],E=-(w[1]-g[1])/(Mu(w[0]-g[0])+1e-6);for(let v=0;v<f;v++){let l=v/f*u0,y=z3(1,E),B=o(t,[h*Js(l),p+x*es(l),m],[Js(l)/y,es(l)/y,E/y],[i,0,d,s],I);if(b){let C=B-f,S=B-v+(v+1)%f;t.index.push(C,S-f,B,S-f,S,B)}}}),A=(c,f,m)=>c.forEach((h,x)=>{let p=o(t,[h[0]-f,h[1],h[2]],[0,1,0],[i,0,d,s],m);o(t,[h[0]+f,h[1]+f,h[2]],[0,1,0],[i,0,d,s],m),x&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(s<6){let c=L3*Cu[s],f=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],m=f.map(x=>x*.42),h=Cu[s];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,f],[-.008,.0054,.0052,6e-4,f],[-.001,.004,.004,0,f],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([x,p,I,b,g])=>[x*h,p*h,I*h,b*h,g]),8);for(let x of[-1,1]){A([[x*.0014,.002,-.0275],[x*.007,.006,-.0385],[x*.012,.0085,-.048]].map(p=>p.map(I=>I*h)),42e-5*h,[.1,.075,.055]),A([[x*.0118,.0084,-.0476],[x*.013,.009,-.05]].map(p=>p.map(I=>I*h)),.0011*h,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])A([[x*.003,-.003,p],[x*.009,-.004,p-.003],[x*.012,-.013,p-.001]].map(I=>I.map(b=>b*h)),4e-4*h,[.08,.06,.045])}for(let x of[-1,1])for(let p of[1,0]){let b=[.34,.72,1],g=p?5e-4:-.0085,w=o(t,[x*.0028*h,.0016,g*h],[0,1,0],[i,x*(1+p),0,s],[0,0,0]),E=b.map(v=>Array.from({length:27},(l,y)=>{let[B,C]=P3(s,p,y/26).map(Q=>Q*v),S=.055*es(na(1,B)*ts)+(p?0:.01);return o(t,[x*(.0028*h+B*c),.0016+S*c,g*h-C*c],[-x*.16*Js(na(1,B)*ts),1,0],[i,x*(1+p),v,s],[B,C,y/26])}));for(let v=0;v<26;v++){t.index.push(w,E[0][v],E[0][v+1]);for(let l of[0,1])t.index.push(E[l][v],E[l+1][v],E[l][v+1],E[l][v+1],E[l+1][v],E[l+1][v+1])}}}else if(s===ko){let c=[.016,.014,.013],f=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,f],[-.0085,.0068,.0066,8e-4,f],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,f],[.004,.008,.0076,2e-4,f],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let h of[-1,1]){A([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((x,p)=>A([[h*.0045,-.004,x],[h*.0085,-.0075,x+.001+.002*p],[h*.0075,-.0125,x+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:c));for(let x of[0,1])r(i,h,x,x?.0125:.0185,x?.0052:.0068,[h*.0052,.0062,x?-.001:-.004],s,.28)}}else{let c=[.1,.3,.06],f=[.02,.2,.52],m=[.012,.022,.03],h=[.03,.16,.12],x=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let I=p/18;x.push([I*.078,_3(.0032,.0021,I**.6)*(1+.22*ra(0,I-.8)*5),.0024,-.0016*es(I*ts*.9)-.004*I*I,p%2?f:p%4?[.016,.11,.3]:m])}x.push([.08,3e-4,3e-4,-.004,m]),u(x,8);for(let p of[-1,1]){A([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let I of[0,1])r(i,p,I,.064,I?.0185:.015,[p*.003,.0062,I?-.005:-.015],s,I?-.1:.1)}}});function r(s,i,d,u,A,c,f,m){let h=f===ko?7:12,x=-1;for(let p=0;p<=h;p++){let I=p/h,b=A*(f===ko?es(ts*(.08+.88*I))**.7:na(1,.22+3.2*I)**.7*(1-ra(0,(I-.72)/.28)**2.2)**.5*(d?1-.25*I:.78+.22*I)),g=-m*u*I,w=[.38,-.62].map(E=>o(n,[c[0]+i*I*u,c[1]+.04*u*es(I*ts),c[2]+g-E*b],[0,1,0],[s,i*(1+d),I,f],[I*u,E*b,E>0?0:1]));x>=0&&n.index.push(x,x+1,w[0],x+1,w[1],w[0]),x=w[0]}}let a=s=>{let i=new nt;for(let[d,u,A]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])i.setAttribute(d,new De(A,u));return i.setIndex(s.index),i.boundingSphere=new Yt(new j,1e4),i};return{solid:a(t),clear:a(n)}}var O3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Ru=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,W3=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,U3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ru}
${W3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),q3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Ru}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Qu({scene:e,phone:t=!1}){let n=t?Su.light:Su.full,o=n.length,r=Array.from({length:o},()=>new gt),a=Array.from({length:o},()=>new gt),s={value:0},{solid:i,clear:d}=G3(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:s},A=(x,p,I)=>{let b=new Re(x,new xt({uniforms:u,vertexShader:O3(o),fragmentShader:p,side:at,fog:!1,...I}));return b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,e.add(b),b},c=A(i,U3,{}),f=A(d,q3,{transparent:!0,depthWrite:!1});c.name="insects",f.name="insect_wings",f.renderOrder=3;let m=x=>n.flatMap((p,I)=>(x==="butterfly"?p<6:p===x)?[I]:[]);function h(x,p,I,b,g,w,E,v,l=1){r[x].set(p,I,b,g),a[x].set(w,E,v,l)}return{mesh:c,wings:f,roll:n,of:m,pose:h,at:r,how:a,clock:s,held:!1,away:x=>{a[x].w=0},show(){c.visible=a.some(x=>x.w>0),f.visible=n.some((x,p)=>x>=ko&&a[p].w>0)}}}var V3=e=>Math.min(1,Math.max(0,e));function rn(e){let t=V3(e);return t*t*(3-2*t)}function ku(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let s=(t-e.x0)/e.cw-.5,i=(o-e.z0)/e.ch-.5,d=Math.floor(s),u=Math.floor(i),A=e.N;if(d<2||d>=A-3||u<2||u>=A-3)return n;let c=s-d,f=i-u,m=0;for(let x=0,p=d-2+A*(u-2);x<6;x++,p+=A){let I=x===0?1-f:x===1?4-3*f:x===2?6-2*f:x===3?4+2*f:x===4?1+3*f:f,b=e.h;m+=I*((1-c)*b[p]+(4-3*c)*b[p+1]+(6-2*c)*b[p+2]+(4+2*c)*b[p+3]+(1+3*c)*b[p+4]+c*b[p+5])}let h=m/256-n;return n+Math.max(-.011,Math.min(.011,h))*rn((.054-a)/.035)*rn((a+.05)/.031)*rn((.036-Math.abs(h))/.02)}function gc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-rn((n-1.16)/1.81)*(1-.68*rn((o-.22)/.69))}function Tu(e,t){let n=rn((t-13.55)/1.67),o=10.6-.29*rn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function Du(e,t){return Math.max(11.85-t,t-15.66,Tu(e,t))}function K3(e,t){let n=e<10.45?1.7:4.4,o=rn((t-12.2)/.9);return Tu(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*rn((t-14.05)/1.05)}function zu(e,t){return rn((t-11.65)/1.3)*rn((15.7-t)/.45)*(1-rn(K3(e,t)/.31))}function _u(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var pt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},d0=`
const vec2 pierCentre=vec2(${pt.centre}), pierAxis=vec2(${pt.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${pt.end[0]}*pair,abs(q.y)-mix(${pt.middle},${pt.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${pt.mooring}))*.76);
}
`,h0=d0+`
float pierContact(vec2 p){
  vec2 d=p-pierCentre;
  if(dot(d,d)>10.24)return 0.;
  vec2 q=pierFrame(d),foot=pierFoot(q);
  foot.x*=mix(1.,.64,step(1.26,abs(q.x)));
  float nearPost=1.-smoothstep(.087,.239,min(length(foot),mooringFoot(q)));
  float covered=1.-smoothstep(.024,.46,length(max(abs(q)-vec2(2.42,.31),0.)));
  vec2 eye=cameraPosition.xz-pierCentre;
  return min(1.,.39*covered+.76*nearPost)*(1.-smoothstep(64.,676.,dot(eye,eye)));
}
`,Lu=`
${h0}
uniform float uSea, uBankTime;
float sandCove(vec2 q){
  float radius=min(length(q-vec2(10.75,15.08)),length(q+vec2(8.9,18.1)));
  float bare=.57*sin(.63*q.x+.42*q.y)+.43*sin(1.37*q.y-.89*q.x+1.6);
  return 1.-smoothstep(1.16,2.97,radius)*(1.-.68*smoothstep(.22,.91,bare));
}
vec3 paintBank(vec3 c,vec3 p,float px){
  float h=p.y-.02;
  if(h>.115||h<-.10)return c;
  vec2 q=p.xz;
  float d=max(0.,(.5-groundMask(coastPoint(q)).a)*16.);
  if(d>1.64 && h>.025)return c;
  vec2 warp=vec2(q.x+.37*q.y,q.y-.26*q.x);
  vec4 pool=texture2D(uGardenBrush,warp*vec2(.28,.4));
  vec4 pebble=texture2D(uGardenBrush,warp.yx*vec2(.69,.94)+pool.g*.13);
  float grit=.388+.45*(pebble.r-.5);
  float silt=smoothstep(.23,.76,.55*pool.r+.25*grit+.2*pebble.g);
  float erosion=.58*(pool.g-.5)+.266*(pebble.r-.5)+.24*(grit-.5);
  float inset=mix(d,max(h*24.,0.),.36);
  float cove=sandCove(q);
  float dry=smoothstep(.04,.51,inset+erosion);
  float reach=.10+.43*cove;
  float grass=smoothstep(-.27,.27,inset-reach+.69*erosion+.26*(pool.r-.5));
  float light=1.+.25*(pool.g-.5)+.18*(grit-.5)+.21*(pebble.g-.5);
  vec3 wet=mix(vec3(.102,.099,.062),vec3(.28,.248,.115),silt);
  vec3 sand=mix(vec3(.41,.299,.147),vec3(.626,.485,.243),silt);
  vec3 moss=mix(vec3(.067,.129,.058),vec3(.275,.319,.085),silt);
  vec3 clay=mix(wet,sand,dry*(.30+.70*cove));
  vec3 bank=mix(clay,moss,grass)*light+vec3(.155,.139,.062)*(pebble.b+.34*pebble.a);
  vec3 turf=mix(c*vec3(.68,.81,.76),c,smoothstep(.03,.085,h));
  vec3 shore=mix(bank,turf,grass*smoothstep(.14,.70,inset));


  vec3 beach=c; float calm=(1.-smoothstep(.022,.075,px))*mix(.62,.94,cove);
  if(calm>.01){
    float line=max(.022,px*2.2), skin=dirtSkin(q+.10*vec2(gpNoise(q*4.3),gpNoise(q*4.3+17.)))+.09*(pebble.r-.5);
    beach=mix(vec3(.590,.390,.196),vec3(.770,.540,.276),smoothstep(.50-line,.50+line,skin))*(.93+.14*pool.r);
    beach=mix(mix(vec3(.262,.214,.106),vec3(.352,.284,.140),smoothstep(.46-line,.46+line,skin)),beach,smoothstep(.10,.62,cove));
    float tide=.21+.10*(gpNoise(q*1.9)-.5)+.05*(pool.g-.5), damp_=1.-smoothstep(tide-.05-px,tide+.05+px,inset);
    beach*=mix(vec3(1.),vec3(.64,.65,.66),damp_);

    float lip=smoothstep(-.27,.27,inset-reach+.16*(pool.r-.5))*smoothstep(.10,.66,inset)+.26*(gpNoise(q*2.6+9.)-.5)+.12*(gpNoise(q*7.)-.5)+.045*(pebble.g-.5);
    float sward=smoothstep(.50-2.*line,.50+2.*line,lip), under=smoothstep(.22,.50,lip)*(1.-sward);
    beach*=1.-vec3(.30,.27,.30)*under*(1.-.6*damp_);
    vec3 young=mix(c*vec3(1.02,1.0,.84),c,smoothstep(.50,.86,lip));
    shore=mix(shore,mix(beach,young,sward),calm);
  }
  if(q.y>11.65 && q.y<15.7 && q.x>9. && q.x<12.){


    vec2 tr=footTraffic(q);
    float worn=smoothstep(.075,.57,dot(tr,vec2(.84,.16))+.36*tr.x*erosion);
    vec3 damp=mix(wet,sand,.24)*light+vec3(.148,.122,.077)*pebble.b;
    damp=mix(damp,beach,calm);
    vec3 trail=mix(damp,c,smoothstep(-.03,.65,inset+.31*erosion*(1.-.75*calm)-.10*calm));
    shore=mix(shore,trail,worn);
  }
  c=shore*(1.-vec3(.48,.42,.34)*pierContact(q));
  float above=(p.y-uSea)*25.;
  float crest=sin(1.53*uBankTime+.52+.82*sin(.74*q.x-.57*q.y)+1.08*(pool.g-.5));
  float line=.021+.034*crest+.043*(pebble.r-.5);
  float film=1.-smoothstep(.0,.053+.50*px,abs(above-line));
  float flakes=smoothstep(.48,.84,pool.r+.34*crest+.47*(pebble.r-.5));
  float lap=1.-smoothstep(.0,.19,above);
  c=mix(c,vec3(.195,.241,.197),lap*.37);
  return mix(c,vec3(.81,.802,.697),film*(.012+.28*flakes)/(1.+px*5.));
}
`;var{sin:Wo,cos:Rr,PI:p0,min:Y3,max:j3,abs:g0,hypot:Fu,sqrt:Nu}=Math,ns=2*p0,J3=(e,t,n)=>e+(t-e)*n,vc=[36,52],Ln=.02,v0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],X3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],$3=(e,t)=>{let n=e-pt.centre[0],o=t-pt.centre[1];return g0(n*pt.axis[0]+o*pt.axis[1])<5.5&&g0(o*pt.axis[0]-n*pt.axis[1])<2.4},Hu=[-.72,-.17];function Pu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of v0){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let i=n()*ns,d=r.r*Nu(n()),u=r.at[0]+Rr(i)*d*1.25,A=r.at[1]+Wo(i)*d,c=n()*ns,f=n(),m=e(u,A);if(m==null||m<Hu[0]||m>Hu[1]||X3.some(([x,p,I])=>Fu(u-x,A-p)<I)||$3(u,A))continue;let h=.085+.085*f**1.3;a.some(x=>Fu(x[0]-u,x[2]-A)<.98*(x[3]+h))||a.push([u,m,A,h,c,f])}o.push(...a)}return{pads:o}}function Gu(e,{level:t,time:n},o=!1){let r=Pu(e).pads,a=[],s=[],i=[],d=[],u=o?16:22,A=(x,p,I)=>(a.push(...x),s.push(p[0],p[1]),i.push(...I),a.length/3-1);for(let[x,,p,I,b,g]of r){let w=g>.82?.02:.004,E=[0,.5,.86,1],v=a.length/3;E.forEach((l,y)=>{for(let B=0;B<=u;B++){let C=b+.2+(ns-.4)*B/u,S=1+.03*Wo(C*5+g*30)+.02*Wo(C*9),Q=I*l*(y?S:0),R=y?1:0;A([x+Rr(C)*Q*R,Ln+.007+w*l**4*(1+.5*Wo(C*3+g*9))+.0025*l*l*Wo(C*4+g*20),p+Wo(C)*Q*R],[x,p],[g*.9,(C-b)/ns,l])}});for(let l=0;l<E.length-1;l++)for(let y=0;y<u;y++){let B=v+l*(u+1)+y;l&&d.push(B,B+1,B+u+1),d.push(B+1,B+u+2,B+u+1)}}let c=r.filter((x,p)=>p%4===1&&x[5]<.8);c.forEach(([x,,p,I,b,g],w)=>{let E=b+3,v=x+Rr(E)*I*1.05,l=p+Wo(E)*I*1.05,y=.07+.02*(g*7.3%1),B=w%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,Q,R,_,M],D)=>{for(let T=0;T<S;T++){let k=b+(T+D*.37)/S*ns,F=y*Q,L=J3(1.35,R,B),z=Rr(k),H=Wo(k),P=a.length/3;for(let N=0;N<=3;N++)for(let G=-1;G<=1;G++){let O=N/3,K=_/.024*.3*y*Wo(p0*Y3(1,.12+O*.8))**.8*(N===3?.1:1)*G,U=F*Wo(L)*O+F*.22*O*O-F*.16*(1-g0(G))*Wo(p0*O);A([v+z*(F*Rr(L)*O+.006)-H*K,Ln+.012+.004*D+U,l+H*(F*Rr(L)*O+.006)+z*K],[x,p],[M+g*.9,G,O])}for(let N=0;N<3;N++)for(let G=0;G<2;G++){let O=P+N*3+G;d.push(O,O+1,O+3,O+1,O+4,O+3)}}}),B===1)for(let S=0;S<14;S++){let Q=S*2.4,R=.004+.016*Nu(S/14),_=Rr(Q),M=Wo(Q),D=Ln+.03+.014*(1-S/20),T=a.length/3;A([v+_*R*.5-M*.002,Ln+.018,l+M*R*.5+_*.002],[x,p],[3,0,0]),A([v+_*R*.5+M*.002,Ln+.018,l+M*R*.5-_*.002],[x,p],[3,0,0]),A([v+_*R*1.3,D,l+M*R*1.3],[x,p],[3,0,1]),d.push(T,T+1,T+2)}});let f=new nt;f.setAttribute("position",new De(a,3)),f.setAttribute("floats",new De(s,2)),f.setAttribute("made",new De(i,3)),f.setIndex(d),f.computeVertexNormals();{let x=f.attributes.normal;for(let p=0;p<x.count;p++)x.getY(p)<0&&x.setXYZ(p,-x.getX(p),-x.getY(p),-x.getZ(p))}let m=new ut({side:at});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=x=>{Object.assign(x.uniforms,{lilyLevel:t,lilyTime:n}),x.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+x.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${Ln.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(Ln-.05).toFixed(3)}, floats.y), smoothstep(${vc[0].toFixed(1)}, ${vc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),x.fragmentShader=`varying vec3 vLily;
`+x.fragmentShader.replace("#include <color_fragment>",Z3)};let h=new Re(f,m);return h.name="water_lilies",h.userData.pads=r.length,h.userData.flowers=c.length,f.computeBoundingSphere(),h}var m0={toward:[-.866,-.5],run:1.02};function Ou(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],s=[];for(let[A,,c,f,m]of Pu(e).pads){let h=j3(.03,Ln-e(A,c)),x=h*m0.run;for(let[p,I,b,g,w,E]of[[-.012,-.008,1.02,1.2,0,.34],[m0.toward[0]*x,m0.toward[1]*x,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let v=r.length/3,l=A+p,y=c+I,B=(C,S,Q)=>{r.push(l+Rr(S)*f*C,Ln+.0035,y+Wo(S)*f*C),a.push(w,Q)};B(0,0,E);for(let[C,S]of[[b*.82,E],[b*g,0]])for(let Q=0;Q<o;Q++)B(C,m+Q/o*ns,S);for(let C=0;C<o;C++){let S=v+1+C,Q=v+1+(C+1)%o;s.push(v,Q,S,S,Q,S+o,Q,Q+o,S+o)}}}let i=new nt;i.setAttribute("position",new De(r,3)),i.setAttribute("shade",new De(a,2)),i.setIndex(s),i.computeBoundingSphere();let d=new xt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:at,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${Ln.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(vc[0]*.7).toFixed(1)}, ${vc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Re(i,d);return u.name="lily_shade",u.renderOrder=2,u}var Z3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Fn=.02,x0=new j(14,0,0),rs={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Wu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var as=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function xc(e,t={},{side:n=at,blending:o=dA}={}){return new xt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function Uu(e,t=null){let n=[],o=[],r=[],a=[];e.forEach((i,d)=>{let u=n.length/3,A=t&&new lt(t[d]);for(let c of i.index.array)a.push(c+u);if(n.push(...i.attributes.position.array),o.push(...i.attributes.normal.array),A)for(let c=0;c<i.attributes.position.count;c++)r.push(A.r,A.g,A.b)});let s=new nt;for(let[i,d]of[["position",n],["normal",o],...t?[["color",r]]:[]])s.setAttribute(i,new De(d,3));return s.setIndex(a),s}function qu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let i=Wu(s),d=(J,X)=>J+(X-J)*i(),u=0,A=new j,c=new j;function f(J,X,ce=.7){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let Ee=Math.atan2(A.x,A.z)+(i()-.5)*ce,ye=d(J,X);return new j(t.position.x+Math.sin(Ee)*ye,0,t.position.z+Math.cos(Ee)*ye)}let m=Qu({scene:e,phone:r}),h=m.of("butterfly").map(J=>({id:J,ph:i()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:i()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),x=[],p={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function b(J,X,ce){for(let Ee=0;Ee<30;Ee++){let ye=J?new j(J.x+d(-ce,ce),0,J.z+d(-ce,ce)):new j(d(p.x0,p.x1),0,d(p.z0,p.z1));if(!(J&&Math.hypot(ye.x-J.x,ye.z-J.z)<X)&&n(ye.x,ye.z)>.25&&!I(ye.x,ye.z))return ye}return null}let g=!1,w=!1,E=d(15,35);function v(J){let X=h[0],ce=J?new j(J.x,0,J.z):b(f(5,8,.3),0,1.5);return ce?(X.pos.set(ce.x,n(ce.x,ce.z)+X.h,ce.z),X.goal=b(ce,1,3),w=!0,!0):!1}let l=(J,X)=>(J[0]-X[0])**2+(J[1]-X[1])**2+(J[2]-X[2])**2;function y(J,X){let ce=x.filter(Ee=>Ee[3]>1&&!h.some(ye=>ye!==J&&ye.perch&&l(ye.perch,Ee)<.06));return ce.length?(J.perch=X||ce[Math.floor(i()*ce.length)],J.sat=0,J.stay=d(9,26),!0):!1}function B(J,X,ce,Ee){let ye=J.perch,We=c.set(ye[0]-J.pos.x,0,ye[2]-J.pos.z),ot=We.length(),Ft=ye[1]+.012;if(J.sat){J.sat+=X,J.pos.lerp(c.set(ye[0],Ft,ye[2]),Math.min(1,X*5));let Dt=.16+1.3*as(-.1,.75,Math.sin(ce*.55)+.35*Math.sin(ce*1.9));J.open+=(Dt-J.open)*Math.min(1,X*3.2),(J.sat>J.stay||t.position.distanceToSquared(J.pos)<.12)&&(J.perch=null,J.rest=0,J.goal=b(J.pos,2,6)||b()||J.goal,J.vel.set(0,0,.6))}else{let Dt=Math.min(1.1,.25+ot*.9),So=Math.atan2(We.z,We.x)+Math.min(1,ot)*(.8*Math.sin(ce*.9)+.5*Math.sin(ce*2.3));J.vel.lerp(c.set(Math.cos(So)*Dt,0,Math.sin(So)*Dt),Math.min(1,X*4)),ot<.25?(J.pos.x+=(ye[0]-J.pos.x)*Math.min(1,X*3.5),J.pos.z+=(ye[2]-J.pos.z)*Math.min(1,X*3.5)):J.pos.addScaledVector(J.vel,X);let Ht=Ft+Math.min(.7,ot*.6)+.06*Math.sin(ce*3.1)*Math.min(1,ot);J.pos.y+=(Ht-J.pos.y)*Math.min(1,X*3),J.vel.lengthSq()>1e-4&&ot>.12&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*Math.sin(ce*24)),ot<.02&&Math.abs(Ft-J.pos.y)<.02&&(J.sat=.001)}m.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.03*Math.sin(ce*1.3),J.sat?.22:.1,J.open,Ee)}let C=m.of(ko).map(J=>({id:J,from:null,to:null,t0:0,fly:1,hold:1,ph:i()*9,yaw:0}));function S(J){let X=J.to||x[Math.floor(i()*x.length)],ce=null;for(let Ee=0;Ee<14;Ee++){let ye=x[Math.floor(i()*x.length)],We=l(ye,X);We>.004&&!C.some(ot=>ot.to===ye)&&(!ce||We<l(ce,X)&&i()<.85)&&(ce=ye)}J.from=X,J.to=ce||X,J.t0=u,J.fly=.7+Math.sqrt(l(J.from,J.to))/.85,J.hold=d(1.2,5)}function Q(){if(!x.length||o&&!R){C.forEach(J=>m.away(J.id));return}for(let J of C){(!J.to||u-J.t0>J.fly+J.hold)&&S(J);let X=Math.min(1,(u-J.t0)/J.fly),ce=as(0,1,X),Ee=Math.sin(X*Math.PI),ye=u*1.7+J.ph,We=[0,1,2].map(Dt=>J.to[Dt]-J.from[Dt]),ot=X>=1,Ft=ot?.9*Math.sin(ye*.8):0;if(X<.85&&We[0]*We[0]+We[2]*We[2]>1e-4){let Dt=Math.atan2(-We[0],-We[2]);J.yaw+=Math.atan2(Math.sin(Dt-J.yaw),Math.cos(Dt-J.yaw))*.12}m.pose(J.id,J.from[0]+We[0]*ce+.05*Ee*Math.sin(ye*3.1),J.from[1]+We[1]*ce+.012+Ee*(.07+.05*Math.sin(ye*2.3)),J.from[2]+We[2]*ce+.05*Ee*Math.cos(ye*2.7),J.yaw+Ft,.1*Ee*Math.sin(ye*3.1),ot?.35+.08*Math.sin(ye*4):-.12,ot?0:1)}}let R=!1;function _(J){if(g||(g=!0,h.forEach(X=>{let ce=b();ce&&(X.pos.set(ce.x,n(ce.x,ce.z)+.85,ce.z),X.goal=b(ce,2,8))})),o&&!w){h.forEach(X=>m.away(X.id));return}if(!o&&u>=E){let X=h[Math.floor(i()*h.length)],ce=b(f(4,9,.5),0,1.5);ce&&(X.goal=ce),E=u+d(30,70)}h.forEach((X,ce)=>{if(!X.goal)return;let Ee=u+X.ph,ye=!o||X===h[0]||X.stay>1e5?1:0;if(X.perch){B(X,J,Ee,ye);return}let We=c.set(X.goal.x-X.pos.x,0,X.goal.z-X.pos.z),ot=We.length();if(ot<.6&&(X.rest+=J,X.rest>d(.5,3))){if(x.length&&i()<.3&&y(X))return;X.goal=i()<.75?b(X.pos,2,7)||X.goal:b()||X.goal,X.rest=0}let Ft=Math.atan2(We.z,We.x)+1.1*Math.sin(Ee*.9)+.6*Math.sin(Ee*2.3+ce),Dt=(ot<.6?.35:1.1)*(.75+.35*Math.sin(Ee*3.1));if(X.vel.lerp(new j(Math.cos(Ft)*Dt,0,Math.sin(Ft)*Dt),Math.min(1,J*3)),I(X.pos.x,X.pos.z)){let Xt=b();Xt&&(X.pos.set(Xt.x,n(Xt.x,Xt.z)+X.h,Xt.z),X.goal=b(Xt,2,8)||Xt)}else I(X.pos.x+X.vel.x*J,X.pos.z+X.vel.z*J)?(X.vel.multiplyScalar(-.6),X.goal=b(X.pos,2,7)||b()||X.goal):X.pos.addScaledVector(X.vel,J);I(X.goal.x,X.goal.z)&&(X.goal=b(X.pos,2,7)||b()||X.goal);let So=Math.sin(Ee*24)*(Math.sin(Ee*.7+ce)>-.55?1:.12),Ht=n(X.pos.x,X.pos.z);!(Ht>.1)&&X.goal&&(X.goal=b(X.pos,0,4)||b()),X.pos.y+=(Math.max(Ht,.02)+X.h+.3*Math.sin(Ee*.8+ce)+.08*So-X.pos.y)*Math.min(1,J*4),X.vel.lengthSq()>1e-6&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*So),m.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.15*Math.sin(Ee*1.7),.12,X.open,ye)})}let M=m.of(os).map(J=>({id:J,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),D=null,T=d(8,18);function k(){t.getWorldDirection(A);let J=v0.filter(({at:[X,ce]})=>{let Ee=X-t.position.x,ye=ce-t.position.z,We=Math.hypot(Ee,ye);return We>2&&We<24&&(Ee*A.x+ye*A.z)/We>.3});if(J.length){let{at:[X,ce]}=J[Math.floor(i()*J.length)];return new j(X,Fn,ce)}for(let X=0;X<24;X++){let ce=f(3,16,1.1),Ee=n(ce.x,ce.z);if(Ee>-.25&&Ee<.18)return ce.y=Math.max(Ee,Fn),ce}return null}function F(J){let X=J||k();if(!X)return!1;let ce=i()<.6?1:2;return D={t0:u,dur:d(26,48),c:X,n:ce},M.forEach((Ee,ye)=>{Ee.from.set(X.x+d(-1,1),X.y+d(.9,1.4),X.z+d(-1,1)),Ee.to.copy(Ee.from),Ee.t0=u,Ee.hold=d(.6,2),Ee.pos.copy(Ee.from),ye>=ce&&m.away(Ee.id)}),!0}function L(){if(!D){!o&&u>=T&&!F()&&(T=u+10);return}let J=u-D.t0;if(J>D.dur){D=null,M.forEach(X=>m.away(X.id)),T=u+d(14,40);return}M.forEach((X,ce)=>{if(ce>=D.n)return;let Ee=(u-X.t0)/.45;if(Ee>=1&&u-X.t0>.45+X.hold){X.from.copy(X.pos);let Ft=D.c;X.to.set(Ft.x+d(-2.2,2.2),0,Ft.z+d(-2.2,2.2)),X.to.y=Math.max(n(X.to.x,X.to.z),Fn)+d(.85,1.5),J>D.dur-2&&(X.to.y+=6),X.t0=u,X.hold=d(.5,2.2)}let ye=as(0,1,Math.min(1,Ee));X.pos.lerpVectors(X.from,X.to,ye),X.pos.y+=.02*Math.sin(u*7+ce);let We=X.to.clone().sub(X.from);if(We.lengthSq()>1e-6){let Ft=Math.atan2(-We.x,-We.z);X.yaw+=Math.atan2(Math.sin(Ft-X.yaw),Math.cos(Ft-X.yaw))*.2}let ot=Ee>0&&Ee<1?Math.sin(Ee*Math.PI):0;m.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.12*Math.sin(u*2.1+ce)*(1-ot),-.3*ot,1,Math.max(0,Math.min(1,J/.8,(D.dur-J)/.8)))})}let z=fu({scene:e,camera:t,rand:i}),H=d(4,7),P=new uo,N=new et,G=new j(10,Fn+.4,0),O=(J,X)=>{let ce=n(J,X);return ce===0||ce<-.2},K=[0,1,2,3,4,5,6,7].map(J=>[7*Math.cos(J*Math.PI/4),7*Math.sin(J*Math.PI/4)]),U=[10.75,15.08],q=J=>O(J.x,J.z)&&Math.hypot(J.x-U[0],J.z-U[1])>20&&K.every(([X,ce])=>n(J.x+X,J.z+ce)<.05),W=J=>[0,1,2,3,4,5,6,7].some(X=>{let ce=X*Math.PI/4;return[11,16,21].some(Ee=>n(J.x+Math.cos(ce)*Ee,J.z+Math.sin(ce)*Ee)>.05)});function V(){for(let J=0;J<80;J++){let X=new j(d(-40,62),Fn+.4,d(-38,48)),ce=X.distanceTo(t.position);if(P.containsPoint(X)&&ce>8&&ce<G.distanceTo(t.position)+4&&q(X)&&W(X))return X}for(let J=0;J<24;J++){let X=f(12,40,.8);if(q(X))return X}return null}function oe(J){t.updateMatrixWorld(),N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(N);let X=J||V();if(!X)return!1;let ce=i()<.35?1:i()<.55?2:3,Ee=[X];for(let ye=1;ye<ce;ye++)Ee.push(i()<.45?Ee[ye-1]:V()||Ee[ye-1]);return z.school(Ee)}let te=!1;function ae(J){if(te=J,J)for(let X of[...z.fishes,...Object.values(z.parts).flat().map(ce=>ce.mesh)])X&&(X.visible=!1)}function $(J){te||(z.update(J),!z.active&&!o&&u>=H&&(H=u+(oe()?d(12,22):2)))}let ee=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let J=xc(ee),X=new Re(new No(.13,.21),J);return X.visible=!1,e.add(X),{l:X,m:J,st:null}}),de=d(4,10);function Ae(J){let X=Z.find(We=>!We.st);if(!X)return;let ce=d(0,Math.PI*2),Ee=rs.r*Math.sqrt(i()),ye=J||new j(rs.c.x+Math.cos(ce)*Ee,d(rs.y0,rs.y1),rs.c.z+Math.sin(ce)*Ee);X.st={t0:u,p0:ye.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new ze(d(.15,.45),d(-.15,.15)),landed:-1},X.m.uniforms.uColor.value.set(i()<.6?"#7d9a3c":i()<.5?"#b7a640":"#a7863a"),X.l.visible=!0,X.l.position.copy(ye)}function ie(){!o&&u>=de&&(t.position.distanceTo(rs.c)<70&&Ae(),de=u+d(6,16)),Z.forEach(J=>{let X=J.st;if(!X)return;let ce=u-X.t0;if(X.landed<0){let Ee=X.p0.y-X.fall*ce,ye=X.p0.x+X.drift.x*ce+X.sway*Math.sin(ce*6.283/X.per+X.ph),We=X.p0.z+X.drift.y*ce+X.sway*.6*Math.cos(ce*6.283/X.per+X.ph),ot=n(ye,We)+.03;J.l.position.set(ye,Math.max(Ee,ot),We),J.l.rotation.set(ce*X.spin,ce*X.spin*.7+X.ph,.9*Math.sin(ce*6.283/X.per+X.ph)),Ee<=ot&&(X.landed=u,J.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let Ee=(u-X.landed)/6;J.m.uniforms.uAlpha.value=1-as(.5,1,Ee),Ee>1&&(J.st=null,J.l.visible=!1,J.m.uniforms.uAlpha.value=1)}})}let ve=1.45;function me(){let J=[],X=[],ce=[],Ee=[],ye=[],We=st=>new lt(st),ot=We("#f3f4f2"),Ft=We("#a4adb5"),Dt=We("#e9bd3c"),So=We("#1c1c1c");function Ht(st,Ut,Mo,oo){return J.push(st[0],st[1],st[2]),X.push(Ut.r,Ut.g,Ut.b),ce.push(Mo),Ee.push(oo[0],oo[1],oo[2]),J.length/3-1}function Ao(st,Ut,Mo,oo,$t,Er,kn=12,Wr=10,Nl=0){let bg=J.length/3;for(let Ur=0;Ur<=Wr;Ur++){let za=Ur/Wr*Math.PI,Kn=Math.cos(za),_a=Math.sin(za);for(let Pl=0;Pl<=kn;Pl++){let cA=Pl/kn*Math.PI*2,Gl=_a*Math.cos(cA),Ol=_a*Math.sin(cA),Bg=typeof Er=="function"?Er(Gl,Ol,Kn):Er,lA=1-Nl*Math.max(0,-Kn);Ht([Gl*oo*lA,Ut+Ol*$t*lA,st+Kn*Mo],Bg,-9,[Gl/oo,Ol/$t,Kn/Mo].map((Ig,jy,Cg)=>Ig/Math.hypot(...Cg)))}}for(let Ur=0;Ur<Wr;Ur++)for(let za=0;za<kn;za++){let Kn=bg+Ur*(kn+1)+za,_a=Kn+kn+1;ye.push(Kn,_a,Kn+1,Kn+1,_a,_a+1)}}Ao(0,0,.26,.062,.06,(st,Ut)=>Ut>.35&&Math.abs(st)<.85?Ft:ot,12,10,.45),Ao(.265,.04,.06,.042,.045,(st,Ut,Mo)=>Mo>.2&&Ut>.25&&Math.abs(st)>.55&&Math.abs(st)<.85?So:ot,8,6),Ao(.345,.03,.05,.012,.016,Dt,6,5);{let st=J.length/3,Ut=[0,1,0];Ht([0,.012,-.18],ot,-9,Ut),Ht([-.065,.006,-.33],ot,-9,Ut),Ht([.065,.006,-.33],ot,-9,Ut),Ht([0,.006,-.315],ot,-9,Ut),ye.push(st,st+1,st+3,st,st+3,st+2)}let Xt=ve/2,en=.36,Hl=st=>st<en?.06+.04*st/en:.1-.62*(st-en),Eg=st=>st<en?-.12+.005*st/en:-.115-.3*(st-en);for(let st of[1,-1]){let Ut=J.length/3,Mo=14;for(let oo=0;oo<=Mo;oo++){let $t=.05+(Xt-.05)*oo/Mo,Er=Hl($t),kn=Eg($t),Wr=Math.max(0,($t-(Xt-.16))/.16),Nl=kn+(Er-kn)*Math.pow(Wr,1.5)*.92;Ht([st*$t,.03,Er],ot,st*$t,[0,1,0]),Ht([st*$t,.03,Nl],ot,st*$t,[0,1,0])}for(let oo=0;oo<Mo;oo++){let $t=Ut+2*oo;ye.push($t,$t+1,$t+2,$t+1,$t+3,$t+2)}}for(let st=0;st<ye.length;st+=3){let[Ut,Mo,oo]=[ye[st],ye[st+1],ye[st+2]];if(ce[Ut]===-9)continue;let $t=J[Mo*3]-J[Ut*3],Er=J[Mo*3+2]-J[Ut*3+2],kn=J[oo*3]-J[Ut*3],Wr=J[oo*3+2]-J[Ut*3+2];Er*kn-$t*Wr<0&&(ye[st+1]=oo,ye[st+2]=Mo)}let Or=new nt;return Or.setAttribute("position",new De(J,3)),Or.setAttribute("color",new De(X,3)),Or.setAttribute("span",new De(ce,1)),Or.setAttribute("normal",new De(Ee,3)),Or.setIndex(ye),Or.boundingSphere=new Yt(new j,1),Or}let Se=`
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
        vWing = 1.; vSpan = s / ${(ve/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,Ie=`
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
    }`,Be=me(),se=5,pe=new xt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:Se,fragmentShader:Ie,side:at,fog:!1}),re=new qt;re.visible=!1,e.add(re);let le=Array.from({length:se},()=>{let J=pe.clone(),X=new Re(Be,J);return X.frustumCulled=!1,re.add(X),{g:X,m:J,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:i()*6.28}}),ge=null,Qe=d(6,12),Te=new j,Fe=new j,ne=new j,xe=new j,ue=new j,Me=new j,Y=new et,fe=new j(0,1,0),Ce=new no,_e=new j(0,0,1);function ke(){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let J=x0.clone().sub(t.position).setY(0);J.lengthSq()<1&&J.copy(A),J.normalize();let X=new j(-J.z,0,J.x),ce=x0.clone().addScaledVector(J,d(80,110)).addScaledVector(X,d(-5,15)).setY(0),Ee=i()<.35,ye=x0.clone().addScaledVector(X,Ee?d(2,16):d(24,34)).addScaledVector(J,d(-8,8)).setY(0),We=2+Math.floor(i()*(se-2)),ot=ce.distanceTo(ye),Ft=X.clone().multiplyScalar(.12).addScaledVector(J,-1).normalize(),Dt=d(3.4,4.4),So=d(5,9);ge={t0:u,n:We,from:ce,mid:ye,L1:ot,on:Ft,speed:Dt,hold:So,h0:d(12,16),h1:d(9,13),dur:So+3+(ot+60)/Dt},le.forEach((Ht,Ao)=>{Ht.g.visible=Ao<We,Ht.r=d(5,10),Ht.w=(i()<.75?1:-1)*d(6.5,8.5)/Ht.r,Ht.ph=d(0,6.28),Ht.y=d(-2,2),Ht.bout=u+d(0,6),Ht.boutLen=d(1.6,3.2),Ht.off=[d(-6,6),d(-6,6)]}),re.visible=!0}function tt(J,X,ce){let Ee=X-ge.hold,ye=.3*X+(Ee<=0?0:Ee<6?ge.speed*Ee*Ee/12:ge.speed*(Ee-3)),We=ye<ge.L1?ge.from.clone().lerp(ge.mid,ye/ge.L1):ge.mid.clone().addScaledVector(ge.on,ye-ge.L1),ot=Math.min(1,ye/ge.L1),Ft=ge.h0+(ge.h1-ge.h0)*ot*ot*(3-2*ot),Dt=J.ph+J.w*X;return ce.set(We.x+J.off[0]+J.r*Math.cos(Dt),Ft+J.y+.8*Math.sin(X*.4+J.ph),We.z+J.off[1]+J.r*Math.sin(Dt))}function $e(){if(!ge)if(!o&&u>=Qe)ke();else return;let J=u-ge.t0;if(J>ge.dur){ge=null,re.visible=!1,Qe=u+d(25,50);return}for(let X=0;X<ge.n;X++){let ce=le[X];tt(ce,J,ce.g.position),tt(ce,J-.1,Te),tt(ce,J+.1,Fe),Me.subVectors(Fe,Te).multiplyScalar(5),ne.copy(Fe).add(Te).addScaledVector(ce.g.position,-2).multiplyScalar(100),Y.lookAt(Me,ue,fe),ce.g.quaternion.setFromRotationMatrix(Y),xe.setFromMatrixColumn(Y,0),ce.g.quaternion.multiply(Ce.setFromAxisAngle(_e,-Math.atan2(ne.dot(xe),9.8))),ce.g.scale.setScalar(Math.min(1.5,Math.max(1,ce.g.position.distanceTo(t.position)/90))),u>ce.bout+ce.boutLen&&(ce.bout=u+d(3,9),ce.boutLen=d(1.4,3));let Ee=as(ce.bout,ce.bout+.3,u)*(1-as(ce.bout+ce.boutLen-.3,ce.bout+ce.boutLen,u)),ye=(u-ce.bout)*2.6*6.283+ce.flapPh,We=Math.sin(ye);ce.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+X)+Ee*.48*We,ce.m.uniforms.uHand.value=-.22+Ee*(.3*Math.sin(ye-.7)-.05)}}let Pe=new qt,ct=new xt({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),Xe=(J,X,ce,Ee,ye,We=!1)=>new Qo(J,X,ce,Ee,1,We).translate(0,ye,0),he=Uu([Xe(.038,.04,.17,14,0),Xe(.016,.038,.045,14,.1075,!0),Xe(.015,.016,.05,12,.155,!0)]),Ve=Uu([Xe(.018,.018,.12,10,0),Xe(.0195,.0195,.008,10,0),Xe(.0135,.0125,.03,10,.185)],["#e8dcc0","#a8423a","#9a7350"]),Ge=new qt;Ge.add(new Re(Ve,new ut({vertexColors:!0})),new Re(he,ct)),Ge.rotation.z=Math.PI/2-.12,Pe.add(Ge);let rt=xc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:hA}),mt=new Re(new No(.4,.4),rt);mt.visible=!1,Pe.scale.setScalar(2.6),e.add(Pe,mt),Pe.visible=!1;let Ct=0,po=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,St=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,vt=[0,1].map(()=>{let J=xc(St);J.uniforms.uColor2.value.setRGB(i(),0,0);let X=new Re(new No(1,1).rotateX(-Math.PI/2),J);return X.visible=!1,e.add(X),{r:X,m:J}}),Lo=xc(po),Lt=new Re(new No(2.2,2.2).rotateX(-Math.PI/2),Lo);Lt.visible=!1,e.add(Lt);for(let J of[...Ge.children,Lt,m.mesh,m.wings])J.userData.soon=!0;let Kt=null,Rn=0,Zo=d(5,10),ln=[-1e9,-1e9],Pr=[new ze,new ze];function Fi(J){Kt=J,z.setRipples(J)}let ka=new j(35,Fn,23);function Ls(J){if(o||(Ct+=J),o&&!Pe.userData.shown){Pe.visible=!1,mt.visible=!1,Lt.visible=!1,vt.forEach(Ao=>{Ao.r.visible=!1});return}let X=Ct*.004,ce=ka.x+2*Math.sin(X*6.283)+.6*Math.sin(X*17.1),Ee=ka.z+1.2*Math.sin(X*12.566+.7)+.4*Math.cos(X*23.3),ye=2*6.283*Math.cos(X*6.283),We=1.2*12.566*Math.cos(X*12.566+.7);Pe.visible=!0;let ot=2*Math.PI/5.2,Ft=2*Math.PI/2.3,Dt=2*Math.PI/3.7;if(Pe.position.set(ce,Fn+.005+.01*Math.sin(u*ot)+.003*Math.sin(u*Ft+1),Ee),Pe.rotation.set(.012*Math.sin(u*ot+1.4),Math.atan2(-We,ye)+.6*Math.sin(u*.05),.03*Math.sin(u*Dt+.5)),Lt.visible=!0,Lt.position.set(ce,Fn+.006,Ee),Lt.rotation.y=Pe.rotation.y,Lo.uniforms.uAlpha.value=1,u>=Zo&&(Rn=1-Rn,ln[Rn]=u,Zo=u+d(7,14),Pr[Rn].set(ce,Ee),Kt&&Kt[4+Rn].set(ce,Ee,.5,.25)),Kt)for(let Ao of[0,1]){let Xt=u-ln[Ao];Xt>4?Kt[4+Ao].w=0:Kt[4+Ao].z=.5+Xt}for(let Ao of[0,1]){let Xt=u-ln[Ao],en=vt[Ao];if(en.r.visible=Xt>=0&&Xt<4,en.r.visible){let Hl=.45+.42*Xt;en.r.position.set(Pr[Ao].x,Fn+.005,Pr[Ao].y),en.r.scale.setScalar(Hl/.8*2),en.m.uniforms.uAlpha.value=.6*Math.min(1,Xt*3)*(1-Xt/4)}}let So=Math.max(0,Math.sin(u*.9))**24,Ht=t.position.distanceTo(Pe.position);mt.visible=So>.02&&Ht<160,mt.visible&&(mt.position.copy(Pe.position).y+=.13,mt.quaternion.copy(t.quaternion),mt.scale.setScalar((.6+.4*So)*Math.max(1,Ht/25)),rt.uniforms.uAlpha.value=So)}let Qn=null,Fs=!1;function Ta(){let J=t.position,X=(!o||Fs)&&!te&&J.x>6&&J.x<39&&J.y<9&&Math.abs(J.z)<18;if(!Qn&&X){let ce=Wu(361),Ee=[];for(let We=0;We<(r?44:92);We++){let ot=12+17*ce(),Ft=15*ce()-8,Dt=n(ot,Ft);Dt>.2&&Ee.push(ot,Dt+.33,Ft)}if(!Ee.length)return;let ye=new nt;ye.setAttribute("position",new De(Ee,3)),ye.computeBoundingSphere(),ye.boundingSphere.radius+=2.5,Qn=new UA(ye,new xt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Qn.name="meadow_seeds",e.add(Qn)}Qn&&(Qn.visible=X,Qn.material.uniforms.seconds.value=u)}let Hs=Iu(e),Da=new ze,Ns=d(9,16);function Ps(J){let X=a?.();X&&Math.hypot(X.x,X.y)>.001?Da.set(X.x,X.y).normalize():Da.set(.8,.6);for(let ce=0;ce<8;ce++){let Ee=Bu(J??f(3.5,6.5,.7),Da,n,I,Fn);if(Ee)return Hs.start(u,Ee,Da,d(0,6)),!0;if(J)break}return!1}function Gs(){if(!o&&u>=Ns){let J=t.position,X=!I(J.x,J.z)&&J.y<n(J.x,J.z)+7;Ns=u+(X&&Ps()?d(32,70):d(4,9))}Hs.update(u)}function Os(J){m.held||(m.clock.value=u%512,_(J),Q(),L(),m.show())}function Hi(J){o||(u+=J),Ta(),Os(J),$(o?0:J),ie(),Gs(),$e(),Ls(J)}function Mt(J,X){J==="seeds"?(Fs=!0,Ta()):J==="butterflies"?v(X&&new j(...X)):J==="bees"?R=!0:J==="settle"?h.forEach((ce,Ee)=>{let ye=x.filter(We=>We[3]>1)[Ee*9+3];ye&&(w=!0,ce.goal=new j(...ye),ce.pos.set(ye[0],ye[1]+.012,ye[2]),ce.yaw=Ee*2.1,y(ce,ye),ce.sat=.001,ce.stay=1e6,ce.pos.y=ye[1])}):J==="dragonflies"?F(X&&new j(...X)):J==="fish"?oe(X&&new j(...X)):J==="leaf"?Ae(X&&new j(...X)):J==="petals"?Ps(X&&new j(...X)):J==="flock"?ke():J==="bottle"&&(Pe.userData.shown=!0,X&&(Ct=X[0]*250))}function Gr(J){u+=J,Ta(),Os(J),$(J),ie(),Gs(),$e(),Ls(0)}return{update:Hi,show:Mt,step:Gr,setRipples:Fi,setQuiet:ae,setKeepOut(J){I=J},setPerches(J){x=J},insects:m,get t(){return u},leap:z,parts:{flies:h,darters:M,bees:C,fish:z.fish,leaves:Z,flock:re,bottle:Pe},get bottleAt(){return Pe.position.toArray().map(J=>+J.toFixed(2))}}}var hn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},aa=e=>e.toFixed(3),ev=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${aa(hn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${aa(Math.exp(2.1)-1)}, a = uClock - p * ${aa(hn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${aa(hn.rise)} * (1. - exp(-2.1 * s)) / ${aa(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${aa(hn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${hn.at.map(aa).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
  vec4 e = viewMatrix * vec4(c, 1.); e.xy += position.xy * r; vAt = position.xy; vOwn = vec3(s, born, smoothstep(0., .05, p) * (1. - smoothstep(.34, .98, p)));
  vSun = (viewMatrix * vec4(.840, .242, .485, 0.)).xy; gl_Position = projectionMatrix * e;
}`,tv=`uniform float uShow; varying vec2 vAt, vSun; varying vec3 vOwn;
float sHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float sNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(sHash(i), sHash(i + vec2(1., 0.)), u.x), mix(sHash(i + vec2(0., 1.)), sHash(i + 1.), u.x), u.y); }
void main() {
  float d = length(vAt); if (d > 1.) discard;
  float n = sNoise(vAt * 1.5 + vOwn.y * vec2(3.1, 1.7) + 40.), torn = smoothstep(.05, .75, vOwn.x), a = 1. - smoothstep(.15, 1., d + (n - .5) * .9 * torn);
  a *= mix(1., smoothstep(.25, .75, n), .75 * torn) * (1. - smoothstep(.8, 1., d)) * vOwn.z * uShow * .32; if (a < .004) discard;
  gl_FragColor = vec4(mix(vec3(.50, .42, .47), vec3(1.02, .87, .68), smoothstep(-.60, .60, dot(vAt, vSun) + (n - .5) * .5)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ov(e=hn.puffs){let t=[],n=[],o=[];for(let a=0;a<e;a++){let s=a*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let i=0;i<4;i++)n.push(a/e,a*.618%1);o.push(s,s+1,s+2,s,s+2,s+3)}let r=new nt;return r.setAttribute("position",new De(t,3)),r.setAttribute("how",new De(n,2)),r.setIndex(o),r}function Vu({scene:e,camera:t,wind:n,still:o=!1}){let r={uFlow:{value:new j(.92,.39,1)},uClock:{value:40},uShow:{value:0}},a=new j(...hn.at),s=hn.life*300,i=new Re(ov(),new xt({uniforms:r,vertexShader:ev,fragmentShader:tv,transparent:!0,depthWrite:!1,fog:!1}));i.name="chimney smoke",i.frustumCulled=!1,i.renderOrder=2,i.visible=!1,e.add(i);let d=r.uFlow.value,u={mesh:i,still:o,update:c},A=1;return u;function c(f){let m=t.position.distanceTo(a),h=u.still?0:1-Math.min(1,Math.max(0,(m-hn.near)/(hn.far-hn.near)));if(i.visible=h>0,!i.visible)return;let x=n.gust.value,p=Math.hypot(x.x,x.y)||1;A+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-A)*Math.min(1,f*.25),d.set(x.x/p,x.y/p,A),r.uClock.value+=f,r.uClock.value>s*2&&(r.uClock.value-=s),r.uShow.value=h*h*(3-2*h)}}function y0(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var Xs=new j;function nv(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,a-s.z)<(r>s.top-3?6.8:s.r+.35))return!1;for(let i of t.lines){let d=i.bx-i.ax,u=i.bz-i.az,A=zt.clamp(((o-i.ax)*d+(a-i.az)*u)/(d*d+u*u||1),0,1);if(Math.hypot(o-i.ax-d*A,a-i.az-u*A)<i.r+.35)return!1}for(let{inv:i,bb:d}of t.boxes)if(Xs.copy(e).applyMatrix4(i),Xs.x>d.min.x&&Xs.x<d.max.x&&Xs.z>d.min.z&&Xs.z<d.max.z)return!1;return!0}function Ku(e,t,n,o,r){if(!y0(e,t))return null;let a=e.position,s=e.getWorldDirection(new j);if(Math.abs(s.y)>.78)return null;let i=zt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let d=new j(-s.z,0,s.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],c=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let f of[u,A,c])for(let m of[o,-o]){let h=f.map(([w,E,v])=>a.clone().addScaledVector(s,E*r).addScaledVector(d,w*m*r).setY(a.y+i+v)),x=new KA(h),p=x.getLength(),I=Math.ceil(p/.22),b=!0,g=new j;for(let w=0;w<=I;w++)if(x.getPointAt(w/I,g),g.distanceTo(a)<2.25||!nv(g,n,t)){b=!1;break}if(b)return{curve:x,length:p,kind:f===c?"skim":"orbit"}}return null}function Yu(e,t){let n=[],o=[],r=new j,a=f=>.6436*(f.x+1.75)-.7654*(f.z+4.387),s=-1/0;if(e.traverse(f=>{if(!f.isMesh||!f.geometry.attributes.position?.array)return;let m=f.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){f.updateWorldMatrix(!0,!1);let h=f.geometry.attributes.position,x=f.matrixWorld,p=x.elements,I=p[1]===0&&p[9]===0;if(n.push({p:h,world:x,upright:I}),I)for(let b=0;b<h.count;b++)s=Math.max(s,h.getY(b)*p[5]+p[13]);else for(let b=0;b<h.count;b++)s=Math.max(s,r.fromBufferAttribute(h,b).applyMatrix4(x).y)}else m.startsWith(t.prefixes.houseChimney)&&(f.updateWorldMatrix(!0,!1),o.push(a(new At().setFromObject(f).getCenter(r))))}),!Number.isFinite(s))return null;let i=[],d=[],u=s-.08,A=1/0,c=-1/0;for(let{p:f,world:m,upright:h}of n){let x=m.elements;for(let p=0;p<f.count;p++){if(h&&f.getY(p)*x[5]+x[13]<=u||(r.fromBufferAttribute(f,p).applyMatrix4(m),r.y<=u))continue;let I=a(r);i.push({x:r.x,y:r.y,z:r.z,a:I}),A=Math.min(A,I),c=Math.max(c,I)}}for(let f=A+.8;f<=c-.8;f+=.3){if(o.some(p=>Math.abs(p-f)<1))continue;let m=new j,h=0,x=-1/0;for(let p of i)Math.abs(p.a-f)>=.06||(m.add(p),x=Math.max(x,p.y),h++);h&&d.push(m.divideScalar(h).setY(x))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var rv=new j(.84,.24,.485).normalize(),sa=1.9,Hn=(e,t,n)=>e+(t-e)*n,kt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},av=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,sv=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){
    vec3 n = normalize(gl_FrontFacing ? vN : -vN), v = normalize(cameraPosition - vW);
    vec3 c = uCol;
    vec3 u = normalize(vL);
    if (uMode == 1) { c = mix(uCol2, uCol, smoothstep(-.6, .2, u.y));
      c = mix(c, c * vec3(.80, .78, .55), smoothstep(.3, .9, u.y) * smoothstep(-.2, .6, u.z));
      c = mix(c, vec3(.93, .92, .86), smoothstep(.55, .95, u.z) * (1.-smoothstep(-.5,.1,u.y))); }


    float closeUp = 1.-smoothstep(.03,.11,length(fwidth(vL)));
    if (uMode == 1 || uMode == 2) {
      vec2 p = vec2(u.z+.21*u.y,u.y-.15*u.z);
      float row=floor(p.y*9.);
      float fan=fract(11.*p.x+.5*row)-.5;
      float scallop=fract(p.y*9.)-.98*fan*fan;
      float dab=smoothstep(.52,.81,scallop)*(1.-smoothstep(.2,.5,abs(fan)));
      float down=sin(106.*p.y+5.*sin(12.*p.x))*sin(48.*p.x+5.*p.y);
      c*=1.+closeUp*(.027*down+.077*dab);
      if(uMode==1){
        float bib=smoothstep(-.74,-.38,u.z)*smoothstep(.03,.6,-u.y+.06*dab);
        c=mix(c,vec3(1.,.879,.588),bib*.84);
        c*=mix(vec3(1.),vec3(.84,.63,.47),smoothstep(.58,.86,u.y-u.z*.43)*.62);
      }else{
        float cheek=length((u.zy+vec2(.26,.22))*vec2(.86,1.23))+.016*down*closeUp;
        c=mix(c,vec3(1.,.86,.43),1.-smoothstep(.34,.57,cheek));
        c=mix(c,vec3(.96,.39,.12),.49*(1.-smoothstep(.09,.34,cheek)));
        c*=mix(vec3(1.),vec3(.88,.62,.51),smoothstep(.32,.97,u.y)*.71);
        float ring=length(u.zy-vec2(-.545,.15));
        c=mix(c,vec3(1.,.87,.48),1.-smoothstep(.22,.26,ring));
        c=mix(c,vec3(.22,.09,.03),(1.-uBlink)*(1.-smoothstep(.175,.211,ring)));
      }
    }
    if (uMode == 6) {

      float a=vL.z+.0008;
      c=mix(vec3(.7,.245,.10),vec3(1.,.59,.26),smoothstep(-.002,.004,a));
      c*=1.-.68*(1.-smoothstep(.0001,.00098,abs(a)));
      c*=1.-.38*smoothstep(.003,.011,vL.y);
    }
    if (uMode == 7) {

      float x=vUv.x, y=vUv.y;
      float f=fract(6.*y+.44*x)-.5;
      float a=x+.065*(y-.5)+.09*f*f+.047*y*y;
      float ink=1.-smoothstep(.18,.62,fwidth(y)*6.);
      c=mix(vec3(.017,.013,.032),vec3(.126,.145,.189),y);
      c*=1.+ink*(.55*f-.6*smoothstep(.32,.5,abs(f)));
      float band=min(abs(a-.345),abs(a-.505)*1.44);
      float chalk=max(1.-smoothstep(.022,.042,band),smoothstep(.894,.962,a));
      c=mix(c,vec3(.94,.84,.61),chalk*(1.-.73*smoothstep(.33,.49,abs(f)))*ink);
      c=mix(c,vec3(.89,.414,.043),1.-smoothstep(.155,.278,a+.045*abs(f)));
      c=mix(c,uCol,1.-smoothstep(.075,.19,x));
    }
    if (uMode == 3) {
      float s=vUv.x, t=vUv.y;
      float f=fract(s)-.5;
      float fine=1.-smoothstep(.23,.85,fwidth(s));
      float outer=smoothstep(7.,15.,s);
      float scallop=f*f*.30*fine;
      float q=t+scallop+.024*sin(.89*s)+.018*sin(s*2.1)*fine;
      float fade=max(.012,.55*fwidth(t));

      float shaft=1.-smoothstep(.02,.09,abs(f+.095*sin(t*3.)));
      float lip=smoothstep(.29,.5,abs(f));
      float barb=sin(73.*t-7.*abs(f))*(1.-smoothstep(.014,.036,fwidth(t)));
      c=mix(vec3(.032,.025,.051),vec3(.079,.098,.154),t);
      c*=1.+fine*(.48*f+.33*shaft-.57*lip+.049*barb+.078*cos(floor(s)*9.));


      float cover=1.-smoothstep(8.,13.,s);
      float band=min(abs(q-.285-.056*outer),abs(q-.49-.042*outer)*1.45);
      float chalk=(1.-smoothstep(.027,.054+fade,band))*cover;
      float spot=smoothstep(.79-fade,.94+fade,t-.22*f*f+.042*sin(3.4*s))*smoothstep(5.,12.,s);
      c=mix(c,vec3(.97,.875,.68),max(chalk,.77*spot)*(1.-.68*lip*fine));
      float gold=(1.-smoothstep(.07,.195+fade,q))*(1.-smoothstep(6.,10.,s));
      c=mix(c,mix(uCol,vec3(.93,.42,.037),.62),gold);
      c=mix(c,uCol,1.-smoothstep(1.5,4.35,s+.49*t+.42*lip*fine));
      c=mix(c,vec3(.72,.57,.35),.17*smoothstep(.04,.72,-n.y));
    }
    if (uMode == 4) {
      float edge=abs(vUv.x-.5), quill=fract(edge*8.);
      c=mix(vec3(.028,.021,.043),vec3(.106,.115,.156),quill);
      c=mix(c,vec3(.96,.87,.7),smoothstep(.58,.81,vUv.y)*smoothstep(.23,.41,edge));
    }
    float l = dot(n, uKey);
    float lit = .55 + .55 * max(l, 0.) + .18 * max(-l, 0.) * .3;
    vec3 sky = vec3(.62, .72, .86) * .18 * (.5 + .5 * n.y);
    float rim = pow(1. - max(dot(n, v), 0.), 3.) * .25;
    vec3 col = c * lit + c * sky + vec3(1., .96, .86) * rim * (.4 + .6 * max(l, 0.));
    if (uMode == 5) {
      float glint=dot(n,normalize(v+vec3(.21,.47,.12)));
      col=mix(c,vec3(.094,.042,.018),smoothstep(.28,.84,-n.y));
      col+=vec3(.036,.052,.079)*smoothstep(.21,.78,n.y);
      col+=vec3(1.,.98,.89)*smoothstep(.976,.992,glint);
    }
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`;function ar(e,t=0,n=e){return new xt({uniforms:{uKey:{value:rv},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:av,fragmentShader:sv,side:at})}function iv(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let i=0;i<e.length-1;i++){let d=e[i],u=e[i+1],A=u[2]-d[2],c=u[3]-d[3],f=Math.hypot(A,c);for(let m of[0,.21,.54,.82,1]){let h=d[0]+m*(u[0]-d[0]),x=d[1]+m*(u[1]-d[1]),p=Math.sin(m*Math.PI),I=kt(6,14,i),b=(1-p)*(.75+3.5*I),g=d[2]+m*A+b*c/f,w=d[3]+m*c-b*A/f,E=Math.min(1,(i+m)/2,(16-i-m)/1.5);for(let v=0;v<a;v++){let l=t[v],y=v<=a/2,B=Math.sin(Math.PI*l),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-l)**2,S=4.4*B+C+p*(.58+I*.41)*l,Q=3.2*Math.sin(h*.042)-.034*h,R=kt(.82,1,l)*(.5-m)*(.04+.21*I),_=n.length/3;if(n.push((h+(g-h)*l+A*R)*.001,(Q+E*S)*.001,(x+(w-x)*l+c*R)*.001),o.push(i+m,l),m>0){let M=v===a-1?_-v:_+1;r.push(_-a,M-a,_,_,M-a,M)}}}}let s=new nt;return s.setAttribute("position",new De(n,3)),s.setAttribute("uv",new De(o,2)),s.setIndex(r),s.computeVertexNormals(),s.boundingSphere=new Yt(new j,.16),s}var cv=`
  varying vec3 vN, vL, vW; varying vec2 vUv;
  uniform vec4 uPose;
  mat2 turn(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }
  void main(){
    float spread=uPose.x, lift=uPose.y, bend=uPose.z, recovery=uPose.w;
    vec3 p=position, n=normal;
    vL=p; vUv=uv;
    float hand=smoothstep(.037,.084,p.x);
    mat2 pitch=turn(.09+.30*recovery*hand-.14*lift+.94*(1.-spread));
    p.yz=pitch*p.yz; n.yz=pitch*n.yz;
    vec2 wrist=vec2(.052,-.008);
    mat2 sweep=turn(hand*(.28*recovery+.44*(1.-spread)));
    p.xz=wrist+sweep*(p.xz-wrist); n.xz=sweep*n.xz;
    mat2 flex=turn(hand*bend);
    p.xy=vec2(wrist.x,0.)+flex*(p.xy-vec2(wrist.x,0.)); n.xy=flex*n.xy;
    mat2 stroke=turn(.09+lift*.88);
    p.xy=stroke*p.xy; n.xy=stroke*n.xy;
    mat2 fold=turn(1.57*(1.-spread)-.04*spread);
    p.xz=fold*p.xz; n.xz=fold*n.xz;
    p*=mix(.57,1.,spread*(2.-spread));
    p.yz*=mix(vec2(.31,.75),vec2(1.),smoothstep(.02,.76,spread));
    vN=normalize(mat3(modelMatrix)*n);
    vec4 w=modelMatrix*vec4(p,1.);
    vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w;
  }`;function lv(){let e=new No(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),s=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*s)}return e.computeVertexNormals(),e}function fv(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let s=a/20,i=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let d=0;d<=10;d++){let u=d/5-1,A=-.032+.105*s,c=u*i*.68+.21-.24*s,f=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*s*s)+.0048*i*(1-u*u);e.push(r*f*Math.cos(c),f*Math.sin(c),A),t.push(s,d/10);let m=t.length/2-1;a&&d&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new nt;return o.setAttribute("position",new De(e,3)),o.setAttribute("uv",new De(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function ju({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:s=Math.random()*1e9|0}){let i=s>>>0,d=()=>{i=i+1831565813>>>0;let re=i;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,le)=>re+(le-re)*d(),A="#f4b410",c="#ffe39b",f=new qt,m=new qt,h=new qt,x=new qt;f.add(m);let p=new Re(new Pa(1,28,20),ar(A,1,c));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),h.position.set(0,.028,-.048),m.add(h);let I=new Re(new Pa(1,24,18),ar(A,2));I.scale.set(.028,.027,.03),h.add(I);let b=new Re(new Kl(.0095,.02,16),ar("#e9ab88",6));b.rotation.x=-Math.PI/2,b.position.set(0,-.003,-.036),h.add(b);let g=[];for(let re of[-1,1]){let le=new Re(new Pa(.0063,18,14),ar("#0b0908",5));le.position.set(re*.0205,.004,-.0148),h.add(le),g.push(le)}let w=new Re(fv(),ar(A,7));m.add(w);let E=iv(),v=ar(A,3),l=new gt;v.uniforms.uPose={value:l},v.vertexShader=cv;let y=[-1,1].map(re=>{let le=new Re(E,v);return le.position.set(re*.016,.011,-.015),le.scale.x=re,m.add(le),le});x.position.set(0,.008,.05),m.add(x),x.add(new Re(lv(),ar("#111",4)));let B=ar("#a98478"),C=new Qo(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=ar("#2a2220"),Q=[-1,1].map(re=>{let le=new Re(new Qo(.0024,.0028,.032,6),B);le.position.set(re*.012,.016,.002),f.add(le);for(let[ge,Qe]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let Te=new Re(C,B);Te.scale.set(1,1,Qe),Te.position.set(0,-.0145,0),Te.rotation.set(0,ge+re*.08,0,"YXZ");let Fe=new Re(new Kl(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Fe.position.set(0,-2e-4,-1),Fe.scale.set(1,1,1/Qe),Te.add(Fe),le.add(Te)}return le});f.scale.setScalar(sa),f.visible=!1,e.add(f);function R(re,le,ge=0){let Qe=le*re,Te=kt(-.28,.92,ge)*re;l.set(re,Qe,(-.13-.46*ge-.17*le)*re,Te);for(let Fe of y)Fe.visible=re>.002;w.scale.x=1-.32*kt(.04,.61,re),w.visible=re<.65}let _=null,M=[],D=0;function T(re){_={...re,p:re.c.clone()}}function k(re,le){M=re.map(ge=>ge.clone().setY(ge.y+F)),D=le}let F=(.0022-.0015)*sa+3e-4;function L(re){let le=_.bins.reduce((Qe,Te)=>Math.abs(Te.a-re)<Math.abs(Qe.a-re)?Te:Qe,_.bins[0]),ge=Math.max(..._.bins.filter(Qe=>Math.abs(Qe.a-le.a)<=.07).map(Qe=>Qe.y));return _.c.clone().addScaledVector(_.along,le.a).addScaledVector(_.front,le.f).setY(ge+F)}let z=()=>{let re=_.bins.map(le=>le.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},H=0,P="away",N={},G=u(18,35),O=!1,K=new j,U=new j,q=(re,le,ge,Qe,Te)=>Te.set(0,0,0).addScaledVector(re,(1-Qe)*(1-Qe)).addScaledVector(le,2*Qe*(1-Qe)).addScaledVector(ge,Qe*Qe),W=()=>Math.atan2(-_.front.x,-_.front.z);function V(re,le,ge,Qe,Te){let Fe=le.clone().lerp(re,.45);Fe.y=Math.max(le.y,re.y)+1,P="in",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:Te,from:re.clone(),ctrl:Fe,spot:le,yaw:ge,where:Qe,crouch:Qe==="roof"?.22:0},f.visible=!0}function oe(){if(!_)return!1;let[re,le]=z(),ge=L(u(re,le)),Qe=_.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),Te=ge.clone().addScaledVector(Qe,u(14,20));return Te.y+=u(3,6),V(Te,ge,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function te(re,le,ge){P="perch",N={t0:H,dur:ge==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:le,where:ge,hop:null,nextAct:H+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=M[Math.floor(d()*M.length)].clone();V(N.spot,re,D+(d()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function $(){let re=N.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),le=N.spot.clone().addScaledVector(re,u(24,32));le.y+=u(5,9);let ge=N.spot.clone().lerp(le,.35);ge.y=N.spot.y+.6,P="out",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:u(2.8,3.6),from:N.spot.clone(),ctrl:ge,to:le,crouch:.22}}function ee(re){let le=re/N.crouch;m.rotation.z=0;let Qe=Math.atan2(N.from.x-N.ctrl.x,N.from.z-N.ctrl.z)-N.fromYaw;f.rotation.y=N.fromYaw+Math.atan2(Math.sin(Qe),Math.cos(Qe))*kt(0,1,le),f.position.copy(N.from);for(let Te of Q)Te.visible=!0;f.position.y-=.02*Math.sin(le*Math.PI),m.rotation.set(.42-.35*le,0,0),h.rotation.set(-.38*(1-le),N.look*(1-le),N.tilt*(1-le)),x.rotation.set(-.05+.1*le,0,0),R(.55*le,.65*le)}function Z(re,le,ge,Qe){let Te=(re+.12)%.62,Fe=re*Math.PI*2*5/.62+.82,ne=kt(0,.12,Te)*(1-kt(.414,.55,Te)),xe=N.crouch?1-kt(0,.065,re):0,ue=Qe?kt(.825,.91,le):0,Me=Qe?kt(.94,1,le):0,Y=(re-.825*N.dur)*30,fe=Hn(Hn(Math.sin(Fe),.65,xe),.56+.43*Math.sin(Y),ue),Ce=Hn(Math.cos(Fe),.43*Math.cos(Y),ue)*(1-xe),_e=Hn(Hn(ne,.55,xe),1,ue)*(1-Me),ke=P==="visit"?kt(.18,.235,le)*(1-kt(.28,.335,le)):0;R(Hn(_e,.94,ke),Hn(fe,.21,ke),Ce*(1-ke));let tt=.05*Math.sin(2*Math.PI*Te/.62-.78);if(f.position.y+=tt*(1-ue)*kt(0,.1,re),ge.lengthSq()>1e-10&&(f.rotation.y=Math.atan2(-ge.x,-ge.z)),ue){let Pe=N.yaw-f.rotation.y;f.rotation.y+=Math.atan2(Math.sin(Pe),Math.cos(Pe))*kt(.845,.984,le)}let $e=Hn(.05-.13*(1-ne),.86-.44*Me,ue);m.rotation.set($e,0,0),x.rotation.set(Hn(.05,.33-.38*Me,ue),0,0),x.scale.x=1+.43*ue*(1-Me);for(let Pe of Q)Pe.visible=Qe&&le>.902;h.rotation.set((-.65+.27*Me)*ue,0,0)}let de=7,Ae=0,ie=new j,ve=new j,me=new j;function Se(){let re=Ku(t,n,o,d()<.5?1:-1,u(.93,1.13));return re?(P="visit",N={...re,t0:H,dur:re.length/u(4.7,5.7),dodge:0},f.visible=!0,!0):!1}function Ie(re,le){let ge=Math.min(1,re/N.dur),Qe=N.curve,Te=ge+.034*Math.sin(4*Math.PI*ge);Qe.getPointAt(Te,f.position),Qe.getPointAt(Math.max(0,Te-.018),ie),Qe.getPointAt(Math.min(1,Te+.018),ve),U.subVectors(ve,ie).normalize(),ie.subVectors(f.position,ie).normalize(),ve.sub(f.position).normalize();let Fe=zt.clamp(2.3*(ie.z*ve.x-ie.x*ve.z),-.8,.8),ne=Math.hypot(t.position.x-f.position.x,t.position.z-f.position.z),xe=(1-kt(.9,2.3,ne))*Math.max(0,t.position.y+1.7-f.position.y);N.dodge+=(Math.min(2.6,xe)-N.dodge)*(1-Math.exp(-le*9)),f.position.y+=N.dodge,Z(re,ge,U,!1);let ue=Fe*kt(0,.08,ge)*(1-kt(.88,1,ge));m.rotation.z=ue,m.rotation.x+=Math.asin(zt.clamp(U.y,-.65,.65))*.81,x.rotation.y=.27*ue,x.scale.x=1+.42*Math.abs(ue);let Me=(1-kt(3,6,ne))*kt(0,.7,re);me.subVectors(t.position,f.position).normalize(),h.rotation.y=.76*Me*(U.z*me.x-U.x*me.z),h.rotation.z=-ue*.71,h.rotation.x=-.22*U.y+Me*.33*me.y,f.scale.setScalar(sa*kt(0,.075,ge)*(1-kt(.9,1,ge))),ge>=1&&(f.visible=!1,f.scale.setScalar(sa),P="away",G=H+u(8,17),de=H+u(50,90))}function Be(re){if(a||(H+=re),a&&!O){f.visible=!1;return}if(P==="away"){if(!a&&_&&H>=de&&H>=Ae&&r()&&(Ae=H+3,Se())){Ie(0,0);return}!a&&H>=G&&!oe()&&(G=H+10);return}let le=H-N.t0,ge=(le+.13*Math.sin(.83*le))%4.7,Qe=P==="perch"?kt(2.33,2.4,ge)*(1-kt(2.4,2.51,ge)):0;I.material.uniforms.uBlink.value=Qe;for(let Te of g)Te.scale.y=1-.85*Qe;if(P==="visit"){Ie(le,re);return}if(P==="in"){if(le<N.crouch){ee(le);return}let Te=Math.min(1,(le-N.crouch)/N.dur),Fe=1-Math.pow(1-Te,1.6);q(N.from,N.ctrl,N.spot,Fe,K),q(N.from,N.ctrl,N.spot,Math.min(1,Fe+.02),U),U.sub(K),f.position.copy(K),Z(le-N.crouch,Te,U,!0),Te>=1&&te(N.spot,N.yaw,N.where);return}if(P==="perch"){if(x.scale.x=1,Q.forEach(ue=>{ue.visible=!0}),H>=N.nextAct){let ue=d();if(ue<.45)N.lookTo=u(-1,1);else if(ue<.62)N.tiltTo=u(-.45,.45);else if(ue<.85&&!N.hop)if(N.where==="bench"){let Me=N.spot.clone().sub(_.c).dot(_.along)+u(.1,.22)*(d()<.5?-1:1),[Y,fe]=z();Me>Y&&Me<fe&&(N.hop={t0:H,from:N.spot.clone(),to:L(Me),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else N.hop={t0:H,from:N.spot.clone(),to:N.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*u(.3,1)};else N.tailK=1;N.nextAct=H+u(.35,1.4)}N.look+=(N.lookTo-N.look)*Math.min(1,re*14),N.tilt+=(N.tiltTo-N.tilt)*Math.min(1,re*10),N.tailK=Math.max(0,N.tailK-re*5);let Te=0,Fe=0;if(N.hop){let ue=(H-N.hop.t0)/.24;ue>=1?(N.spot.copy(N.hop.to),N.yaw+=N.hop.turn,N.hop=null):(f.position.lerpVectors(N.hop.from,N.hop.to,ue),Te=.05*Math.sin(ue*Math.PI),Fe=.35*Math.sin(ue*Math.PI),f.rotation.y=N.yaw+N.hop.turn*ue)}if(N.hop||(f.position.copy(N.spot),f.rotation.y=N.yaw),f.position.y+=Te,m.position.y=.05+.003*Math.sin(H*2.2),R(Fe,.3*Fe),m.rotation.set(.42+.03*Math.sin(H*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(H*1.3),N.look,N.tilt),x.rotation.set(-.05-.45*Math.sin(N.tailK*Math.PI),0,0),!N.hop){let ue=le%8.4,Me=(tt,$e)=>1-kt(0,$e,Math.abs(ue-tt)),Y=Me(1.28,.19)+.81*Me(1.69,.16),fe=kt(1.9,2.24,ue)*(1-kt(3.23,3.61,ue)),Ce=Me(5.28,.45),_e=fe*(1-kt(3,14,t.position.distanceTo(N.spot)));me.subVectors(t.position,f.position).normalize();let ke=Math.atan2(-me.x,-me.z)-N.yaw;m.rotation.x-=.91*Y,m.position.y-=.01*Y,h.rotation.x-=.36*Y,h.rotation.y=Hn(h.rotation.y,zt.clamp(Math.atan2(Math.sin(ke),Math.cos(ke)),-1,1),_e),h.rotation.z+=.32*fe,x.rotation.x-=.31*Y,m.rotation.z=.095*Ce*Math.sin(ue*41),Ce&&R(Ce*(.27+.095*Math.sin(ue*38)),.44)}let ne=t.position.distanceTo(N.spot)<(N.where==="roof"?9:3.2),xe=N.where==="roof"&&le>14&&H>de&&r()&&y0(t,n);!a&&!N.hop&&(le>N.dur||ne||xe)&&(N.where==="bench"&&M.length?ae():$());return}if(P==="out"){if(le<N.crouch){ee(le);return}let Te=Math.min(1,(le-N.crouch)/N.dur),Fe=Math.pow(Te,1.3);q(N.from,N.ctrl,N.to,Fe,K),q(N.from,N.ctrl,N.to,Math.min(1,Fe+.02),U),U.sub(K),f.position.copy(K),Z(le-N.crouch,Te,U,!1),f.scale.setScalar(sa*Math.min(1,(1-Te)*6)),Te>=1&&(P="away",f.visible=!1,f.scale.setScalar(sa),G=H+u(45,110),Ae=H+5)}}function se(re="perch",le=0){if(O=!0,f.visible=!0,f.scale.setScalar(sa),re==="visit")return Se()?(N.t0=H-le*N.dur,Be(0),!0):(f.visible=!1,P="away",!1);_&&(re==="in"?(oe(),N.t0=H-le*N.dur):re==="roof"&&M.length?(te(M[Math.floor(M.length/2)],D,"roof"),N.dur=1e9):re==="toroof"?(te(L(0),W()-.5,"bench"),ae(),N.t0=H-le*(N.dur+N.crouch)):(te(L(0),W()-.5,"bench"),N.dur=1e9),Be(0))}function pe(re){H+=re,Be(0)}return{update:Be,show:se,step:pe,setPerch:T,setRoof:k,root:f,get state(){return P},get where(){return P==="away"?void 0:N.where||N.kind},get roofSpots(){return M}}}var Ju=`
#ifdef TREE_TAB



attribute float _tree_id;
uniform highp sampler2D uTreeTab; uniform float uTreeTabW;
vec4 treeRow(int k) { int i = int(_tree_id + 0.5) * 5 + k; int w = int(uTreeTabW); return texelFetch(uTreeTab, ivec2(i - (i / w) * w, i / w), 0); }
#define _broot (treeRow(0).xyz)
#define _bmeta (vec3(treeRow(0).w, treeRow(1).xy))
#define _sroot (vec3(treeRow(1).zw, treeRow(2).x))
#define _smeta (treeRow(2).yzw)
#elif defined(TREE_Q)
attribute vec3 _brootq; attribute vec3 _bmetaq; attribute vec3 _srootq; attribute vec3 _smetaq;
uniform vec3 uBrootC, uBrootH, uBmetaC, uBmetaH, uSrootC, uSrootH, uSmetaC, uSmetaH;
#define _broot (uBrootC + uBrootH * _brootq)
#define _bmeta (uBmetaC + uBmetaH * _bmetaq)
#define _sroot (uSrootC + uSrootH * _srootq)
#define _smeta (uSmetaC + uSmetaH * _smetaq)
#else
attribute vec3 _broot;
attribute vec3 _bmeta;
attribute vec3 _sroot;
attribute vec3 _smeta;
#endif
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
vec3 moveBranch(vec3 point) {
 point=_sroot+branchRotation(_smeta,.85)*(point-_sroot);
 return _broot+branchRotation(_bmeta,.55)*(point-_broot);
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
`;function yc(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function Av(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(r)),i=Math.min(o.N-2,Math.floor(a)),d=r-s,u=a-i,A=o.h[i*o.N+s],c=o.h[i*o.N+s+1],f=o.h[(i+1)*o.N+s],m=o.h[(i+1)*o.N+s+1];return(A+(c-A)*d)*(1-u)+(f+(m-f)*d)*u}function Xu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let i=e.getObjectByName(a);if(!i)throw Error("Missing grounded landmark: "+a);let d=new t.Vector3(0,s,0);if(i.parent){let u=i.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}i.position.add(d),a==="WEB_HM_tree_og"&&i.traverse(u=>{if(u.isMesh)for(let A of["_broot","_sroot","_leaf_pivot"]){let c=u.geometry.attributes[A];if(c){for(let f=0;f<c.count;f++)c.setY(f,c.getY(f)+s);c.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",i=a.matrixWorld.clone().invert(),d=a.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(a.matrixWorld),s)r.y=yc(r.y,n);else{let A=Av(r.x,r.z,n);r.y+=yc(A,n)-A}r.applyMatrix4(i),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function $u(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(i,d,u,A,c,f){t.beginPath(),t.moveTo(i,d),t.lineTo(u,A),t.lineWidth=c,t.strokeStyle=f,t.stroke()}function a(i,d,u,A,c){let f=Math.hypot(u-i,A-d),m=(o()-.5)*c*.79;t.save(),t.translate(i,d),t.rotate(Math.atan2(A-d,u-i));let h=p=>m*4*p*(1-p),x=47+o()*24;for(let p of[-1,1]){let I=p<0?1.21:.85,b=c*(.84+.26*o()),g=v=>b*Math.pow(Math.sin(Math.PI*v),.69)*(1.19-.46*v);t.beginPath(),t.moveTo(0,0);for(let v=1;v<=20;v++){let l=v/20;t.lineTo(l*f,h(l)+p*g(l)*(v%2?.91+o()*.075:1))}t.quadraticCurveTo(f*.5,m*2,-1,0);let w=t.createLinearGradient(0,0,f,0),E=(v,l,y)=>"rgb("+x*I*v+","+x*I*l+","+x*I*y+")";w.addColorStop(0,E(1.34,1.96,1.05)),w.addColorStop(.56,E(1.9,2.36,1.09)),w.addColorStop(1,E(2.55,2.78,1.23)),t.fillStyle=w,t.fill(),t.save(),t.clip();for(let v=0;v<17;v++){let l=o()*.8,y=p*c*o()*.8;r(l*f,h(l)+y,(l+.25)*f,h(l+.25)+y+p*c*.4,.8+o()*5,v%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let v=1;v<5;v++){let l=v*.15;t.beginPath(),t.moveTo(l*f,h(l)),t.quadraticCurveTo((l+.073)*f,h(l)+p*g(l)*.65,(l+.26)*f,h(l+.26)+p*g(l+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(f*.5,m*2,f*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let i=0;i<16;i++){t.save(),t.translate(i%4*192,Math.floor(i/4)*192);let d=(o()-.5)*29,u=i%3===0?2:3,A=c=>96+d*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(A(c),c,A(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let f of[-1,1]){let m=163-65*c/(u-1)-o()*16;a(A(m),m,96+f*(70+o()*14-10*c),m-18-o()*30-10*c,15+o()*8)}a(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new Ui(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=Eo,s.userData.bled=!0,s}var Zu=`
vec3 crownHash(vec3 q){ q=fract(q*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yxx)*q.zyx); }
vec3 paintedCrown(vec3 p,float side,float r){
  vec3 q=p*vec3(.44,.52,.44), base=floor(q-.5); float near=9.; vec3 to=vec3(0.);
  for(int i=0;i<8;i++){
    vec3 cell=base+vec3(float(i&1),float((i>>1)&1),float((i>>2)&1)), d=q-(cell+.5+.55*(crownHash(cell)-.5));
    float far=dot(d,d); if(far<near){ near=far; to=d; }
  }
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));

  float whole=.42*side+.085*(p.x-30.6)+.035*(p.y-11.);
  float lit=.80*dot(to,vec3(.80,1.05,.40))+clamp(whole,-.62,.50)+.95*(stroke.r-.5)+.16*(r-.5);
  vec3 belly=mix(vec3(.019,.030,.017),vec3(.033,.066,.055),smoothstep(.45,.75,stroke.g+.12*(r-.5)));
  vec3 c=mix(belly,vec3(.085,.115,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.33,.34,.045),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.60,.53,.070),smoothstep(.28,.78,lit));
}
`,ed=`
vec3 clumpHash(vec3 q){ q=fract(q*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yxx)*q.zyx); }
float crownClump(vec3 p,vec3 sun){
  vec3 q=p*vec3(.72,.92,.72), base=floor(q-.5); float near=9.; vec3 to=vec3(0.);
  for(int i=0;i<8;i++){ vec3 cell=base+vec3(float(i&1),float((i>>1)&1),float((i>>2)&1)), d=q-(cell+.5+.55*(clumpHash(cell)-.5)); float far=dot(d,d); if(far<near){ near=far; to=d; } }
  return clamp(1.55*dot(to,normalize(sun+vec3(0.,.75,0.)))+.05,-1.,1.);
}
`;var{sin:ss,cos:is,PI:w0,abs:td,max:$s,sqrt:od}=Math,uv=2*w0,E0=(e,t=.04)=>.5*(e+od(e*e+t));function wc({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(s=>{let i=e[0]+s*1.62+.5*ss(e[1]+s*2),d=s?.16+.34*td(ss(e[2]+s*1.7)):.93,u=od(1-d*d);return[u*is(i),d,u*ss(i),(s?.84:.93)+.08*ss(e[1]*3+s*2.3)]}):[];return(s,i)=>{let d=is(i),u=ss(i),A=r?.86:.92,c=$s(0,d)**A,f=1+t[0]*.7*is(2*s+e[0])+.5*t[1]*is(3*s+e[1]+u)+(r?t[2]*.5*is(5*s+e[2]+2*u):0),m=c*is(s)*f+o[0]*.6*$s(0,u)*(1-$s(0,u)**3),h=Math.sign(u)*td(u)**A,x=c*ss(s)*f+o[1]*.6*$s(0,u)*(1-$s(0,u)**3);for(let[p,I,b,g]of a){let w=E0(m*p+h*I+x*b-g)*.8;m-=p*w,h-=I*w,x-=b*w}return[m,h*(1+n*m*.55),x]}}function Ec(e,t,n,o,r,a,s=1){let i=(A,c,f)=>r(...e(A,c),f);for(let A=0;A<n;A++)for(let c=0;c<t;c++)i((c+A%2*.5)/t*uv,-.34+(w0/2+.34)*(A/n)**s,A);i(0,w0/2,n);for(let A=0;A+1<n;A++)for(let c=0;c<t;c++){let f=(c+1)%t,m=o+A*t;A%2?a.push(m+c,m+t+c,m+t+f,m+c,m+t+f,m+f):a.push(m+c,m+t+c,m+f,m+f,m+t+c,m+t+f)}let d=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)a.push(d+A,u,d+(A+1)%t)}var cs=`
float wsHash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float wsNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); vec2 e = vec2(0., 1.);
  return mix(mix(mix(wsHash(i), wsHash(i + e.yxx), u.x), mix(wsHash(i + e.xyx), wsHash(i + e.yyx), u.x), u.y), mix(mix(wsHash(i + e.xxy), wsHash(i + e.yxy), u.x), mix(wsHash(i + e.xyy), wsHash(i + 1.), u.x), u.y), u.z); }

vec4 wornRock(vec3 tone, vec3 p, vec3 n, vec3 m, float sea) {
  float px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.004, .014, px), close = 1. - smoothstep(.0009, .0030, px), up = m.y, rock = fract(m.x * 7.31), id = m.x * 91.; vec3 q = p + id;
  float cloud = wsNoise(q * 9.), mid = near > 0. ? wsNoise(q * 38.) : .5, fine = close > 0. ? wsNoise(q * 210.) : .5;
  vec3 c = tone * (.80 + .40 * cloud);
  if (rock < .40) {
    float grain = near > 0. ? wsNoise(q * 95.) : .5, mica = close > 0. ? wsNoise(q * 330. + 7.) : .5; c *= 1. + near * .42 * (grain - .5) + close * .22 * (fine - .5); c = mix(c, c * .50, close * smoothstep(.62, .84, mica) * .7); c = mix(c, c * 1.18 + .03, close * smoothstep(.66, .86, fine) * .6);
  } else if (rock < .74) {
    vec3 lie = normalize(vec3(sin(id), 1.6, cos(id * 1.7))); float d = dot(q, lie) + .010 * cloud + .003 * mid, bed = d * 48. + 3.2 * wsNoise(vec3(d * 17., id, 2.)); float soft_ = clamp(px * 62., .08, 1.);
    float line = smoothstep(.5 - soft_, .5 + soft_, abs(fract(bed) * 2. - 1.)) * wsHash(vec3(floor(bed + .5), 3., 9.)); c *= 1. - .34 * line * (1. - smoothstep(.35, .9, px * 62.)); c *= 1. + near * .16 * (mid - .5);
  } else {
    c *= vec3(.74, .76, .80) * (1. + near * .22 * (mid - .5)); vec3 lie = normalize(vec3(cos(id * 2.3), .8, sin(id * 1.3))); float d = abs(dot(q, lie) * 7. + .22 * cloud + .05 * mid - floor(dot(q, lie) * 7. + .22 * cloud + .05 * mid) - .5);
    float wide = .004 + .026 * wsNoise(q * 5. + 11.) * wsNoise(q * 23. + 4.) * 2.;
    c = mix(c, vec3(.66, .62, .55), (1. - smoothstep(wide * .6, wide + px * 7., d)) * .8 * step(.38, fract(m.x * 23.7)));
  }
  c *= 1. - close * .20 * smoothstep(.34, .20, wsNoise(q * 118. + 2.)) + close * .10 * (fine - .5);

  float dry = p.y - sea, high = smoothstep(.07, .14, dry) * smoothstep(.12, .17, m.z) * smoothstep(.25, .8, n.y);
  if (high > 0.) { vec3 w = q + .030 * vec3(mid, cloud, 1. - mid); float patch_ = .72 * wsNoise(w * 17.) + .46 * wsNoise(w * 53. + 5.) + .16 * (fine - .5), yolk = step(.66, wsNoise(q * 6. + 3.)); c = mix(c, mix(vec3(.40, .43, .33), vec3(.52, .34, .09), yolk) * (.78 + .44 * mid), high * smoothstep(.72, .80 + px * 21., patch_) * .72); }

  float edge = dry + .010 * (cloud - .5), reach = min(.026, m.z * .22), wet = 1. - smoothstep(reach * .75, reach * 1.35, edge), tide = smoothstep(reach * 1.2, reach * 1.6, edge) * (1. - smoothstep(reach * 1.7, reach * 2.6, edge)); c *= 1. + .20 * tide * near;
  return vec4(c, wet);
}
vec3 wornStone(vec3 tone, vec3 p, vec3 n, vec3 eye, vec3 m, float sea) {
  vec4 rock = wornRock(tone, p, n, m, sea); float wet = rock.w, dry = p.y - sea, reach = min(.026, m.z * .22);

  vec3 sun = vec3(.840, .242, .485); float lit = (.52 + .34 * n.y + .60 * smoothstep(-.10, 1., dot(n, sun))) * (.46 + .54 * smoothstep(-.22, .34, m.y));

  vec3 c = mix(rock.rgb, rock.rgb * vec3(.44, .47, .52), wet) * lit * (.62 + .38 * smoothstep(-.004, reach * .8, dry)); vec3 look = normalize(eye - p), mid_ = normalize(look + sun); float sheen = pow(max(dot(n, mid_), 0.), 40.) * .22 + .08 * pow(1. - max(dot(n, look), 0.), 4.);
  return c + wet * sheen * vec3(1., .86, .66);
}
`;var dv=(e,t,n)=>Math.max(t,Math.min(n,e)),bc=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function nd(e,t,n,o,[r,a,s],i,d,u){let A=Math.max(r,s),c=A>.23?26:A>.1?16:8,f=A>.23?9:A>.1?6:4,m=[];for(let p=0;p<6;p++){let I=Qt*(p+.7*bc(d,p))/5,b=p===5?.95:.08+.5*bc(d,p+11),g=Math.sqrt(1-b*b);m.push([we(g*Math.cos(I),b,g*Math.sin(I)),p===5?.76+.1*bc(d,31):.74+.16*bc(d,p+23)+.36*(b-.08)])}let h=we(0,0,0);return{start:e.grid(f,c,(p,I)=>{let b=-p*Qt,g=-.52+I*(Math.PI/2+.52);h.set(Math.cos(g)*Math.cos(b),Math.sin(g),Math.cos(g)*Math.sin(b)),h.multiplyScalar(1+.045*Math.sin(2*b+d)+.03*Math.sin(3*b+2.3*d));for(let[E,v]of m)h.addScaledVector(E,-.86*E0(h.dot(E)-v,.024));let w=we(t+h.x*r,n+h.y*a,o+h.z*s);e.point(w,i,.58+.42*dv(u(w)/(.05+.24*A),0,1))}),cols:c,rows:f}}function rd(e,t){let n=e.attributes.normal,o=we(0,0,0),r=we(0,0,0),a=s=>{o.set(0,0,0);for(let i of s)o.add(r.fromBufferAttribute(n,i));o.normalize();for(let i of s)n.setXYZ(i,o.x,o.y,o.z)};for(let{start:s,cols:i,rows:d}of t){for(let u=0;u<d;u++)a([s+u*(i+1),s+u*(i+1)+i]);a(Array.from({length:i+1},(u,A)=>s+d*(i+1)+A))}}var ad=Dn+`varying float vStone; uniform float bankTime;
`+cs,sd=e=>`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    vec4 wash=texture2D(uGardenBrush,vec2(vSceneWorld.x-vSceneWorld.z,vSceneWorld.y*1.5)*.93), grit=texture2D(uGardenBrush,vSceneWorld.xz*2.7);
    vec4 rock=wornRock(diffuseColor.rgb*1.12,vSceneWorld,sn,vec3(fract(floor((vStone-1.)*256.+.5)*.618034),1.,.17),${e.toFixed(3)});
    vec3 pig=rock.rgb;
    float over=vSceneWorld.y-${e.toFixed(3)}+.05*(wash.g-.5);

    float damp=1.-smoothstep(.03,.2,over);
    pig=mix(pig,vec3(.15,.17,.075),.34*damp*smoothstep(.35,.65,grit.g+.3*(wash.r-.5)));
    pig*=mix(vec3(1.),vec3(.44,.47,.52),rock.w);

    float lick=vSceneWorld.y-${e.toFixed(3)}-.007-.006*sin(1.5*bankTime+4.*(vSceneWorld.x+vSceneWorld.z));
    float fine=fwidth(vSceneWorld.y), thin=.009+.5*fine;
    pig=mix(pig,vec3(.50,.58,.57),(1.-smoothstep(.35*thin,thin,abs(lick)))
      *smoothstep(.34,.62,wash.r+.3*(grit.g-.5))*(1.-smoothstep(.72,.93,sn.y))*(1.-smoothstep(.006,.022,fine))*.30);
    diffuseColor.rgb=pig;
  }`,id=`
  if(vStone>.5){
    vec3 sn=normalize(vSceneNormal);
    float sun=sceneFacing(sn,sceneKey)*sceneVisibility;

    outgoingLight*=mix(vec3(.70,.76,.90),vec3(1.26,1.15,.98),smoothstep(.06,.72,.74*sun+.34*max(sn.y,0.)));
  }`;function cd(e,t,n,o,r){let a=Xr(),s=[],i=661,d=()=>(i=i*16807%2147483647)/2147483647,u=(p,I)=>t(e.x+p,e.z+I);function A(p,I,b){let g=u(p,I)-b*.18,w=[11377027,8685185,7240060,12431511,7895157,9668989],E=b*(.8+.6*d()),v=w[Math.floor(d()*6)];s.push(nd(a,p,g,I,[b*1.15,b*.76,E],v,s.length,l=>l.y-u(l.x,l.z)))}for(let p of[-1,1]){for(let I=0;I<72;I++){let b=p*(.54+d()**.65*4.3),g=1.55+d()*2.2-.07*b*b,w=(.045+d()**3*.42)*Math.min(1,Math.abs(b)*.68),E=u(g,b)-n;I%3===0&&E<.05&&E>-.22&&A(g,b,w)}i=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let I=-1.5+d()*3.6,b=(d()-.5)*1.6,g=.024+d()*.052;(I>-.45||b>.06)&&I>1.6&&u(I,b)-n<.05&&A(I,b,g)}let c=a.finish("East bank");rd(c.geometry,s),c.position.set(e.x,0,e.z);let f=c.material;o(f);let m=f.onBeforeCompile,h=f.customProgramCacheKey.bind(f),x=new Float32Array(c.geometry.attributes.position.count);return s.forEach(({start:p,cols:I,rows:b},g)=>x.fill(-1-g/256,p,p+(b+1)*(I+1))),c.geometry.setAttribute("laid",new He(x,1)),f.onBeforeCompile=(p,I)=>{m.call(f,p,I),p.uniforms.bankTime=r,p.uniforms.uGardenBrush=ho(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${sd(n)}`),p.fragmentShader=ad+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${id}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},f.customProgramCacheKey=()=>h()+"-stones",c}var hv=`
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
`,an={f:-1.21,r:-.865,halfF:.568,halfR:.824};function ld(e,t,n,o){let r=Xr({lod:!0}),{sin:a,cos:s,hypot:i}=Math,d=(L,z)=>t(e.x+L,e.z+z),u=[-1.435,-.37],A=[-.94,-.3],c=(L,z)=>d(L,z)+.024+.004*a(25*L+10*z)+.005*a(16*z-9*L)+.003*s(39*z+L);function f(L,z){let H=an.f+an.halfF*(2*z-1)+.03*(2*L-1)+.014*a(L*13+z*4),P=an.r+an.halfR*(2*L-1)-.03*(2*z-1)+.012*a(17*z+L*3);return we(H,c(H,P),P)}let m=[];r.grid(24,36,(L,z)=>{let H=f(L,z),P=H.x,N=H.z,G=(K,U,q)=>Math.max(0,Math.min(1,(q-i(P-K,N-U))/(.39*q))),O=.48*G(...u,.29)+.54*G(...A,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);r.point(H,16048049,(1-O)*(.91+.07*a(24*P+N*12)+.04*a(22*N-5*P))),m.push(L,z)});for(let L of[0,1])for(let z=0;z<49;z++){let H=f((z+.5)/49,L),P=(2*L-1)*(.043+.013*a(z*17));r.grid(2,1,(N,G)=>{let O=H.x+G*P,K=H.z+(N-.5)*.017+.01*a(z)*G;r.point(we(O,c(O,K)-.012*G,K),z%3?14796439:12878945,1-.23*G)})}function h(L,z){let H=-.103+.62*L+.017*a(z*5.2+L*3),P=(z-.5)*4.14+.053*s(L*12),N=Math.max(0,Math.abs(P)-1.57),G=.008*a(25*L+z*4)+.004*s(53*L-z*9),O=.253+.117*H*H+G,K=.272+.148*H*H+G,U=a(Math.max(-1.57,Math.min(1.57,P)))*(O+.034*N),q=n.log.axisY+K*s(P)+H*Math.tan(n.log.pitch);return we(U,q,H)}let x=[],p=r.grid(36,32,(L,z,H,P)=>{let N=Math.min(P,36-P),G=Math.min(H,32-H),O=N===2||G===2?16771253:N===4?14722638:G<2||N<2?3761253:5344144;r.point(h(L,z),O,.81+.18*s((z-.5)*4.14)+.096*a(L*25+4*z)+.048*s(L*76))});for(let L=0;L<=36;L++)for(let z=0;z<=32;z++)x[p+L*33+z]=[z/32-3,L/36];for(let L of[0,1])for(let z=0;z<30;z++){let H=h((z+.5)/30,L);r.grid(2,1,(P,N)=>{r.point(H.clone().add(we(.008*N*s(z),-N*(.041+.01*a(z*5)),.012*(P-.5)+.008*a(z)*N)),z%3?15125917:8432293,.88-.2*N)})}let[I,b]=u,g=c(I,b),w=(d(I+.18,b)-d(I-.18,b))/.36,E=(d(I,b+.18)-d(I,b-.18))/.36;function v(L,z,H){let P=z*s(L),N=z*1.065*a(L);return we(I+P,g+H+P*w+N*E,b+N)}r.grid(16,40,(L,z,H,P)=>{let N=Qt*L,G=.233*z*(1+.029*a(3*N)+.016*s(5*N)),O=.016+z*z*(.023+.019*a(2*N+.6)+.017*a(N*3));r.point(v(N,G,O),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*a(11*N)+.13*z)),x[r.mark().vertex-1]=[.233*z-9,1.2*L]});let l=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(l.length-1,36,(L,z,H,P)=>{let[N,G]=l[P],O=-Qt*L;!H&&P&&(y+=i(N-l[P-1][0],G-l[P-1][1]));let K=r.point(v(O,N*(1+.027*a(3*O)),G+.003*s(2*O)),P===1||P===2?9913399:15251816,.89+.085*a(O*19)+.08*s(O*5)+.1*z);P>2&&(x[K]=[y-8.7,1.2*L])});for(let L of[-1,1])r.grid(7,2,(z,H)=>{let P=2.53+L*H*.42;r.point(v(P,.115+.021*(z-.5)+.062*H,.061-.017*H+.009*a(5*H)),11227201,.9+.17*a(H*4))});let[B,C]=A,S=c(B,C)-.003,Q=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(Q.length-1,24,(L,z,H,P)=>{let[N,G]=Q[P],O=-Qt*L;r.point(we(B+N*s(O),S+G,C+N*a(O)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*s(O)+.06*a(O):.72+.3*s(O))}),r.grid(12,7,(L,z)=>{let H=z*3.6-.24,P=L*Qt,N=.037+.009*s(P);r.point(we(B+.009*a(P),S+.057+N*s(H),C+.054+N*a(H)),16771013,.86+.16*s(P))}),mv(r,n),pv(r,n.kit,c,x);let R=-1.405,_=-.89;gv(r,R,c(R,_)-.003,_);let M=r.finish("Tea on the fishing bank");M.position.set(e.x,0,e.z),M.castShadow=!0;let D=new Float32Array(M.geometry.attributes.position.count*2).fill(-1);D.set(m),x.forEach((L,z)=>D.set(L,2*z)),M.geometry.setAttribute("blanket",new He(D,2));let T=M.material;o(T);let k=T.onBeforeCompile,F=T.customProgramCacheKey.bind(T);return T.onBeforeCompile=(L,z)=>{k.call(T,L,z),L.uniforms.uTimber=tn(),L.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),L.fragmentShader=`varying vec2 vBlanket;
`+on+hv+L.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 thread=vBlanket*vec2(8.,5.5);
      float blur=max(.016,length(fwidth(thread))*.37);
      if(vBlanket.x>=0.){
        vec2 k=abs(fract(thread)-.5);
        vec2 band=1.-smoothstep(.155-blur,.155+blur,k);
        vec2 pin=1.-smoothstep(.014,.014+blur,abs(k-.253));
        vec3 dye=vec3(.85,.324,.248);
        vec3 weave=mix(vec3(1.),dye,.87*band.x)*mix(vec3(1.),dye,.87*band.y);
        weave*=1.-.43*max(pin.x,pin.y);
        diffuseColor.rgb*=mix(weave,vec3(.85,.60,.54),smoothstep(.09,.42,blur));
        diffuseColor.rgb*=yarn(vBlanket*vec2(1.14,1.65),260.,.16);
      }else if(vBlanket.x<-10.){
        diffuseColor.rgb=timberFinish(diffuseColor.rgb,vBlanket,0.);
      }else if(vBlanket.x<-6.){

        vec2 p=(vBlanket+vec2(9.,0.))*vec2(111.,111.), w=max(fwidth(p),1e-4);
        float near_=1.-smoothstep(.22,.7,max(w.x,w.y)), row=fract(p.x)-.5;
        float strand=abs(fract(p.y*1.4+abs(row)*1.3+floor(p.x)*.37)-.5);
        diffuseColor.rgb*=1.+near_*(.30*(strand-.25)*2.-.34*smoothstep(.34,.5,abs(row))+.05)+.10*slub(vec2(p.x*.9,p.y*.22));
      }else if(vBlanket.x<-1.5){
        diffuseColor.rgb*=yarn((vBlanket+vec2(3.,0.))*vec2(.62,1.2),150.,.30);
      }`)},T.customProgramCacheKey=()=>F()+"-blanket",M}function mv(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=we(r(t.up),o(t.up),0),s=we(0,o(n.pitch),r(n.pitch));s.addScaledVector(a,-s.dot(a)).normalize();let i=a.clone().cross(s),d=we(t.butt.f,t.butt.y,t.butt.r),u=f=>d.clone().addScaledVector(a,f);e.tube(d,u(t.handle+.045),.017,.012,9791547),e.tube(d,u(.23),.021,.02,6636586);for(let f of[.01,.215,.87,.925,.952])e.tube(u(f),u(f+.012),.022,.022,14265703);let A=t.hoop*.5,c=u(t.handle+A);e.grid(48,8,(f,m,h,x)=>{let p=Qt*m,I=Qt*f,b=A+.014*r(I),g=c.clone().addScaledVector(a,b*r(p)).addScaledVector(s,b*o(p)).addScaledVector(i,.014*o(I));e.point(g,x%4===0?15057795:10843200,.87+.21*o(I)+.08*r(3*I))});for(let f of[-1,1])for(let m=0;m<14;m++){let h=(m-6.5)/7,x=Math.sqrt(1-h*h);e.grid(16,1,(p,I)=>{let b=(2*I-1)*x,g=h+(p-.5)*.014,w=.218*(1-b*b-h*h),E=c.clone().addScaledVector(a,A*.7071*(b+g)).addScaledVector(s,A*.7071*(b-g)*f);E.y-=w,e.point(E,f===1?12098153:8874570,.94-.9*w)})}}function pv(e,t,n,o){let{sin:r,cos:a}=Math,s=t.yaw+.27,i=t.f+.012,d=t.r-.095,u=n(i,d),A=(p,I,b)=>{let g=p*a(s)-b*r(s),w=p*r(s)+b*a(s);return we(i+g,u+I+g*Math.tan(t.tiltF)+w*Math.tan(t.tiltR),d+w)},c=0;function f(p,I,b,g,w,E,v,l=0){let y=[],B=[g,w,E],C=B.indexOf(Math.max(g,w,E)),S=v!==m&&++c;for(let Q of[-.5,.5])for(let R of[-.5,.5])for(let _ of[-.5,.5])y.push(A(p+Q*g*a(l)-R*w*r(l),I+R*w*a(l)+Q*g*r(l),b+_*E));for(let[Q,R,_,M,D]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[Q,R,_,M].map(T=>{let k=e.point(y[T],v,D),F=[T&4?.5:-.5,T&2?.5:-.5,T&1?.5:-.5].map((L,z)=>L*B[z]);return S&&(o[k]=[F[C]-20-c*.37%5,F[0]+F[1]+F[2]-F[C]+c*.119]),k}))}let m=13542229,h=9852985,x=14064221;f(0,.078,0,.302,.16,.51,7357482),f(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let I=0;I<3;I++)f(.15*p,.038+I*.07,0,.022,.068,.52,[9918519,11627583,11100219][I]);f(.15*p,.217,0,.025,.012,.524,x),f(0,.114,.255*p,.3,.212,.023,h),f(0,.217,.255*p,.3,.014,.025,x),f(.191,.362,p*.249,.041,.298,.028,x,-.23),f(-.163,.105,p*.218,.008,.193,.027,5850170);for(let I of[.038,.165])e.tube(A(-.166,I,p*.218),A(-.172,I,p*.218),.006,.006,m,6);f(.145,.22,.175*p,.038,.025,.056,m)}f(.202,.362,0,.024,.3,.518,h,-.23),f(.221,.508,0,.052,.02,.52,x,-.23),f(-.17,.169,0,.018,.061,.052,m),f(-.182,.173,0,.012,.023,.031,7755321),f(-.012,.2,.018,.276,.058,.013,x);for(let[p,I,b]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[g,w,E,v]of[[.171,.012,.059,x],[.183,.068,.048,b],[.251,.01,.059,x],[.261,.002,.013,5714463]])e.tube(A(p,g,I),A(p,g+w,I),E,E,v,12);for(let p=0;p<3;p++){let I=p*.075-.075;e.tube(A(I,.199,.056),A(I,.199,.216),.006,.006,x,5),e.tube(A(I,.199,.081),A(I,.199,.135),.009,.031,16178867),e.tube(A(I,.199,.135),A(I,.199,.173),.031,.008,p===1?14719551:12273200)}}function gv(e,t,n,o){let{sin:r,cos:a}=Math,s=15785138,i=3693920,d=7619623,u=[[.09,0,i],[.117,.01,i],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,i],[.101,.21,i],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(u.length-1,28,(A,c,f,m)=>{let[h,x,p]=u[m],I=-A*Qt;e.point(we(t+h*a(I),n+x,o+h*r(I)),p,.91+.16*a(I)+.07*r(2*I))}),e.tube(we(t,n+.228,o),we(t,n+.256,o),.015,.019,d),e.blob(t,n+.261,o,.035,.015,.035,d),e.grid(12,12,(A,c)=>{let f=A*Qt,m=.052-.032*c+.006*c**12;e.point(we(t-.091-.144*c+.69*m*r(f),n+.073+.13*c-.021*r(Qt*c)+.73*m*r(f),o+m*a(f)),c>.95?i:s,.92+.14*r(f))}),e.tube(we(t-.235,n+.203,o),we(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,c)=>{let f=Math.PI*c,m=Qt*A,h=c>.33&&c<.67,x=h?.017:.006;e.point(we(t+a(m)*x,n+.15+(.209+x*r(m))*r(f),o+(.132+x*r(m))*a(f)),h?d:i,.91+.22*r(m))})}var vo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},mn={creel:{f:-.05,r:-(vo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},b0=(e,t,n)=>Math.max(t,Math.min(n,e));function fd(e,t,n,o,r,a,s=.09){let i=Math.cos(o),d=Math.sin(o),u=[];for(let[x,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=x*a/2,b=p*r/2;u.push({lf:I,lr:b,g:e(t+I*i-b*d,n+I*d+b*i)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),c=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),f=b0(Math.atan(A),-s,s),m=b0(Math.atan(c),-s,s),h=-1/0;for(let x of u)h=Math.max(h,x.g-(x.lf*Math.tan(f)+x.lr*Math.tan(m)));return{f:t,r:n,y:h,yaw:o,tiltF:f,tiltR:m}}function Ad(e,t=.02){let n=vo.log,o={},r=(c,f)=>{let m=-1/0;for(let h=0;h<=8;h++){let x=c+(f-c)*h/8;m=Math.max(m,e(0,x))}return m},a=r(-n.len/2,0),s=r(0,n.len/2),i=a+n.axisUp-n.sink,d=s+n.axisUp-n.sink,u=Math.atan2(d-i,n.len/2),A=(i+d)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=fd(e,mn.creel.f,mn.creel.r,mn.creel.yaw,vo.creel.w,vo.creel.d),o.kit=fd(e,mn.kit.f,mn.kit.r,mn.kit.yaw,vo.kit.w,vo.kit.d);{let c=vo.net,f=-(n.len/2-c.hoop/2+.13),m=n.r+c.handleR,h=c.rests,x=Math.hypot(h,m),p=h,I=e(-p,f),b=A-I;for(let v=0;v<6;v++)p=Math.sqrt(Math.max(.01,x*x-b*b)),I=e(-p,f),b=A-I;let g=Math.atan2(b,p),w=Math.asin(b0(m/x,-1,1)),E=g+w;o.net={butt:{f:-p,r:f,y:I},up:E,toward:1,hoop:c.hoop,handle:c.handle,reach:h,contact:{f:-p+h*Math.cos(E),y:I+h*Math.sin(E)}}}{let c=vo.rod,f=.62,m={f:.35,r:f},h={f:1.4,r:f+.28},x=e(m.f,m.r),p=e(h.f,h.r),I={f:m.f-.05,r:m.r-.01,y:x+c.butt},b={f:h.f,r:h.r,y:p+c.rest},g=Math.hypot(b.f-I.f,b.r-I.r),w=b.y-I.y,E=Math.atan2(w,g),v=Math.atan2(b.r-I.r,b.f-I.f),l=Math.hypot(g,w)/c.len,y=C=>{let S=C*c.len,Q=Math.max(0,C-l),R=.06*Q*Q/(1-l)**2;return{f:I.f+Math.cos(E)*Math.cos(v)*S,r:I.r+Math.cos(E)*Math.sin(v)*S,y:I.y+Math.sin(E)*S-R}};o.rod={butt:I,pitch:E,az:v,atRest:l,len:c.len,at:y,tip:y(1)},o.rests=[m,h].map((C,S)=>{let Q=Math.hypot(C.f-I.f,C.r-I.r)/Math.cos(E)/c.len,R=y(Q),_=S?p:x;return{f:R.f,r:R.r,g:_,u:Q,h:R.y-_-(S?.0105:.0155)}});let B=o.rod.tip;o.float={f:B.f,r:B.r,y:B.y-c.hang},o.line={pts:[B,{f:B.f,r:B.r,y:o.float.y+.14}]}}return o}var{sin:Rt,cos:mo,PI:To,min:ei,max:ca,abs:ti}=Math,sn=To*2,Nn=(e,t,n)=>new j(e,t,n),Zs=(e,t,n)=>e+(t-e)*n,ia=(e,t,n)=>{let o=ei(1,ca(0,(n-e)/(t-e)));return o*o*(3-2*o)},ud=0,dd=1,Bc=3,B0=4,vv=5,hd=6,I0=7,kr=vo.log.len/2,xv=vo.log.r,yv=e=>-kr+.03+.014*Rt(2*e+.6)+.008*Rt(5*e+2),wv=e=>kr-.026+.01*Rt(4*e)+.006*Rt(9*e+1);function md(e,t){let n=ca(0,mo(t)),o=ca(0,-mo(t)),r=ca(0,e),a=ia(2.35,2.05,ti(t))*ia(-.2,-.12,e)*ia(.62,.56,e),s=1-.75*a,i=ca(ia(-.012,.012,yv(t)-e),ia(-.012,.012,e-wv(t)));return xv+.01*r+.08*r*r+.014*n*ia(-.45,-.1,e)+.024*o*o-.01*i-.009*a*ia(.35,.9,ti(t))+s*(.005*Rt(3*t+1.3+e*2.1)+.003*Rt(5*t-e*3.4)+(1-i)*.005*Rt(t*23+2.2*Rt(e*7+t*2))*(.4+.6*Rt(e*11+t*5)**2))}var C0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},Qr=e=>{let t=e/C0.rim;return Zs(.176,.214,t)+.064*Rt(To*ei(1,t**.8))**.9-.006};function Ev(e){let t=Ki(),n=e.log.pitch,o=Nn(0,Rt(n),mo(n)),r=Nn(0,mo(n),-Rt(n)),a=Nn(0,e.log.axisY,0),s=(g,w,E)=>{let v=a.clone().addScaledVector(o,g).addScaledVector(r,E*mo(w));return v.x+=E*Rt(w),[v.x,v.y,v.z]},i=e.creel,d=Nn(mo(i.yaw),Math.tan(i.tiltF),Rt(i.yaw)).normalize(),u=Nn(-Rt(i.yaw),Math.tan(i.tiltR),mo(i.yaw)).normalize(),A=u.clone().cross(d).normalize(),c=d.clone().cross(A).normalize(),f=c.clone().cross(A),m=(g,w,E)=>{let v=Nn(i.f,i.y,i.r).addScaledVector(c,w*mo(g)).addScaledVector(A,E).addScaledVector(f,w*Rt(g));return[v.x,v.y,v.z]},h=Math.atan2(-f.x*.85-f.z*-.3,-c.x*.85-c.z*-.3),x=g=>{let w=(S,Q,R)=>{let _=t.count;return t.net(S,Q,R),_};t.id=0,w(g?40:8,g?68:16,(S,Q)=>{let R=Zs(-kr,kr,Q),_=S*sn-To;t.put(s(R,_,md(R,_)),R,_,ud)});for(let S of[-1,1])t.id=S<0?0:1,t.net(g?3:1,g?48:16,(Q,R)=>{let _=Q*sn*-S-To,M=md(S*kr,_)*R;t.put(s(S*(kr+.0012*(1-R)*Rt(_*3)),_,M),M*Rt(_),M*mo(_),dd)});{let S=[-.34,2.36,.19],Q=Nn(...s(-.42,2.36,.6)).sub(Nn(...s(...S))).normalize(),R=s(...S),_=g?16:6;t.id=2,t.turned(R,[Q.x,Q.y,Q.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],ud,_,M=>1+.05*Rt(3*M+1)),t.id=3,t.turned(R,[Q.x,Q.y,Q.z],[[.15,.036],[.1515,.018],[.151,2e-4]],dd+.5,_)}let{rim:l,stakes:y,rows:B}=C0;t.id=0,t.net(g?6:3,g?28:12,(S,Q)=>{let R=Zs(.004,l,Q);t.put(m(-S*sn,Qr(R)-.0085,R),S,Q,g?vv:Bc+.5)});let C=S=>l+.01+C0.lid*(1-(S/.222)**2);if(!g)t.net(3,12,(S,Q)=>{let R=.226*(1-Q);t.put(m(-S*sn,R,C(R)),S,Q,Bc+.5)});else{let S=(l-.016)/B,Q=2,R=2,_=(T,k,F,L,z,H)=>{t.id=T,t.net(Q,L,(P,N)=>{let G=P*sn,O=mo(To*(y*P+T)),K=(N-.5)*To,[U,q,W,V]=F,oe=H*O;t.put(m(-G,U(q)+(W?oe+.0052*mo(K):z*Rt(K)*.5),q+(W?Rt(K)*z*.56:0)+(W?0:oe+.005*mo(K))),P*U(q)*sn,N,Bc+.49*(.5+.5*O))})};for(let T=0;T<B;T++)_(T,0,[Qr,.01+S*(T+.5),1,0],y*R,S,.0042);for(let T=0;T<y;T++){let k=-T/y*sn;t.id=T,t.cord(Array.from({length:6},(F,L)=>{let z=.004+(l-.004)*L/5;return m(k,Qr(z),z)}),.004,B0,4)}for(let[T,k,F,L]of[[Qr(l)-.001,l+.001,.0068,15],[.224,l+.014,.0056,14]])for(let z=0;z<3;z++)t.id=40+z,t.cord(Array.from({length:73},(H,P)=>{let N=P/72*sn,G=N*L+z*sn/3;return m(-N,T+F*.72*mo(G),k+F*.72*Rt(G))}),F*.78,B0,3);for(let T=0;T<12;T++){let k=.216-T*.0172;t.id=60+T,t.net(2,y*R,(F,L)=>{let z=F*sn,H=mo(To*(y*F+T)),P=(L-.5)*To,N=ca(.002,k+Rt(P)*.0098);t.put(m(-z,N,C(k)+.0034*H*ei(1,k/.06)+.0046*mo(P)+(k-N)*.3),F*k*sn,L,Bc+.49*(.5+.5*H))})}for(let T=0;T<2;T++)t.id=80+T,t.cord(Array.from({length:33},(k,F)=>{let L=F/32,z=.01+.056*Rt(To*L)**.62,H=(L-.5)*.17,P=L*26+T*To,N=h+To/2,G=.0052*mo(P),O=C(ti(H))-.008+z+.0052*Rt(P);return m(N+Math.atan2(G,H),Math.hypot(H,G),O)}),.0052,B0,5);let M=(T,k,F,L)=>{t.id=L;let z=T.length-1,H=0,P=T.map(N=>Nn(...N));t.net(z,5,(N,G,O,K)=>{let U=P[ei(z,K+1)].clone().sub(P[ca(0,K-1)]).normalize(),q=Nn(i.f,i.y+.2,i.r),W=P[K].clone().sub(q);W.addScaledVector(U,-W.dot(U)).normalize();let V=U.clone().cross(W);!O&&K&&(H+=P[K].distanceTo(P[K-1]));let[oe,te]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],ae=P[K].clone().addScaledVector(V,oe*k).addScaledVector(W,te);t.put([ae.x,ae.y,ae.z],H,oe,F)})},D=[];for(let T=0;T<=26;T++){let k=Zs(-.222,.222,T/26);D.push(m(k<0?h+To:h,ti(k),C(ti(k))+.0105))}for(let T of[-.017,0,.02,.045,.073,.099,.121]){let k=l-T;D.push(m(h,Qr(ei(k,l))+(T<.005?.015:.0118)+(T>.11?.003:0),k))}M(D,.0135,hd,0);{let T=l-.063,k=Qr(T)+.015,F=.0205/k,L=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(L.map(([z,H])=>m(h+z,k,T+H)),.0021,I0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([z,H])=>m(h+z,k+.0022,T+H)),.0014,I0,5)}M(Array.from({length:41},(T,k)=>{let F=k/40,L=h+Zs(-1.62,1.5,F),z=l-.017-.225*Rt(To*F)**.75-.018*F;return m(L,Qr(z)+.011+.006*Rt(To*F),z)}),.0125,hd,1);for(let[T,k]of[[h-1.62,l-.017],[h+1.5,l-.035]])t.id=1,t.cord(Array.from({length:17},(F,L)=>{let z=L/16*sn;return m(T+mo(z)*.0165/.22,Qr(k)+.0125,k+Rt(z)*.0165)}),.0023,I0,6)}};x(!0);let p=t.index.length;x(!1);let I=t.mesh("","",null,"","").geometry,b=I.index.array;return{geometry:I,near:new He(b.slice(0,p),1),far:new He(b.slice(p),1)}}function pd(e,t,n){let{geometry:o,near:r,far:a}=Ev(t),s=new ut({side:at,fog:!0});o.setIndex(r),s.name="log-and-creel",n(s);let i=s.onBeforeCompile,d=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(A,c)=>{i.call(s,A,c),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+bv+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>d()+"|log-and-creel";let u=new Re(o,s);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var bv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(kr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(kr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
    float bare = smoothstep(-px, px, edge);
    float sway = cwNoise(q * vec2(3.1, 6.)), hair = mix(.5, cwNoise(q * vec2(14., 150.) + 3.), near), soft = .015 + 5. * px; vec2 w = q + vec2(0., .030 * (sway - .5));
    float h = cwBark(w) + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.390 - soft, .390 + soft, h), plate = smoothstep(.555 - 2. * soft, .555 + 2. * soft, h);
    c = mix(mix(vec3(.225, .147, .094), vec3(.350, .243, .152), plate), vec3(.104, .066, .048), cleft * .82);
    c *= 1. + clamp(1.7 * (cwBark(w) - cwBark(w + vec2(.485, .84 * cos(a) - .242 * sin(a)) * .006)), -.16, .24) * near; c *= mix(vec3(.94, .97, 1.07), vec3(1.07, 1.01, .92), smoothstep(.3, .7, sway)) * (1. + .13 * (hair - .5));
    float moss = smoothstep(.55, .63, cwNoise(q * vec2(6., 11.) + 11.) * .74 + .10 * cwNoise(q * vec2(30., 60.)) + .34 * smoothstep(.15, -.65, n.x) * smoothstep(-.7, .3, n.y)); c = mix(c, mix(vec3(.118, .168, .034), vec3(.205, .262, .056), smoothstep(.35, .65, cwNoise(q * vec2(40., 70.)))), moss * .86);

    float s = q.y, g1 = smoothstep(.25, .75, cwNoise(vec2(x * 3. + 4., s * 42.))), g2 = cwNoise(vec2(x * 9., s * 160.)); vec3 wood = mix(vec3(.440, .258, .118), vec3(.700, .480, .255), g1 * .65 + g2 * .35 * near + .17 * (1. - near)); wood = mix(wood, vec3(.580, .490, .360), .28 * smoothstep(.2, 1., n.y));
    float lane = s * 15. + .5 * cwNoise(vec2(x * 3.4, 2.)), cell = floor(lane), open_ = .0017 * smoothstep(.44, .80, cwNoise(vec2(x * 4.3 + cell * 7., cell))); wood *= 1. - .66 * step(.50, cwHash(vec2(cell, 6.))) * (1. - smoothstep(open_, open_ + .0009 + px, abs(fract(lane) - .5) / 15.)) * step(.0003, open_);
    wood *= 1. - .55 * smoothstep(.020, .0, edge); c = mix(c, wood, bare); return c * mix(.60, 1., smoothstep(-1.05, -.1, n.y));
  }
  if (kind < 1.5) {
    float r0 = part > .25 ? .0355 : .255; vec2 w = part > .25 ? vec2(cos(m.x * 6.2832), sin(m.x * 6.2832)) * max(0., .0365 - m.y) : m.xy; if (part > .25) w = p.xz * 0. + vec2(cos(m.x * 6.2832), sin(m.x * 6.2832)) * .018;
    vec2 q = w - vec2(.014, .010) * (r0 / .255); float r = length(q), t = atan(q.y, q.x), rr = r / r0, ring = r + .0045 * sin(3. * t + 1.) * rr + .0025 * sin(7. * t + r * 30.), turn = ring / .0165 + 1.2 * cwNoise(vec2(ring * 60., 1.));
    c = mix(vec3(.300, .170, .078), vec3(.600, .420, .230), smoothstep(.10, .80, rr)); c *= 1. - .30 * pow(.5 + .5 * sin(6.2832 * turn), 2.4) * (1. - smoothstep(.3, .9, fwidth(turn))); c *= .88 + .24 * cwNoise(w * 34.);
    c = mix(c, vec3(.560, .450, .310), .28 * smoothstep(.35, .75, cwNoise(w * 14. + id * 5.)));
    for (int k = 0; k < 3; k++) { float f = float(k), b = 2.0944 * (f + .7 * cwHash(vec2(f, id + 1.))), off = abs(mod(t - b + 3.1416 + .05 * (cwNoise(vec2(r * 26., f + id * 9.)) - .5), 6.2832) - 3.1416) * r, reach = .30 + .45 * cwHash(vec2(f, id + 7.)), wide = .0024 * smoothstep(reach, 1.05, rr); c *= 1. - .70 * (1. - smoothstep(wide, wide + .0007 + px, off)) * step(.0002, wide); }
    float bark = smoothstep(r0 - .013, r0 - .013 + px + .0006, length(w) + .0035 * sin(t * 13.)); if (part < .25) c = mix(c, id > .5 ? vec3(.180, .112, .062) * (.6 + .7 * cwNoise(w * 210.)) : c * .72, bark); return c;
  }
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
`;var Bv=e=>.8*Math.min(1,5/Math.max(e,.1)),Tt={x:42.45,z:-12.6},Pn={x0:Tt.x-4.5,x1:Tt.x+9.5,z0:Tt.z-12,z1:Tt.z+12},gd=vo.log.len/2,pn={f:.42,r:.32,w:.28},S0={f:2.6,r:.15,w:.45},oi=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Iv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Tt.x.toFixed(3)}, ${Tt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-gd).toFixed(3)}), vec2(0.0, ${gd.toFixed(3)})) - ${(vo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${oi(mn.creel)}), dKit = length(q - ${oi(mn.kit)});
  float dPath = stationSeg(q, vec2(${pn.f}, 0.0), vec2(${S0.f}, ${S0.r})) - ${S0.w};
  vec2 rug = abs(q - ${oi(an)}) - vec2(${an.halfF}, ${an.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${pn.f}, ${-pn.r}), vec2(${pn.f}, ${pn.r})) - ${pn.w},
              min(dRug,min(dCreel - ${(vo.creel.w/2+.02).toFixed(3)}, dKit - ${(vo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,M0=(e,t,n,o,r,a)=>{let s=r-n,i=a-o,d=Math.max(0,Math.min(1,((e-n)*s+(t-o)*i)/(s*s+i*i)));return Math.hypot(e-n-s*d,t-o-i*d)};function Cv(e,t){let n=M0(e,t,pn.f,-pn.r,pn.f,pn.r)-pn.w,o=M0(e,t,-.21,.55,2.3,-.09)-.18,r=M0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var Sv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",vd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",xd="// STATION_ROOT_SCALE";function yd({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(w,E,v)=>new j(Tt.x+w,E,Tt.z+v),a=[],i=Math.ceil((Pn.x1-Pn.x0)/.5),d=Math.ceil((Pn.z1-Pn.z0)/.5),u=Array.from({length:i*d},()=>[]),A=(w,E)=>[Math.floor((w-Pn.x0)/.5),Math.floor((E-Pn.z0)/.5)];function c(w){let E=w.geometry.attributes.position,v=w.geometry.index;if(!E)return;w.updateWorldMatrix(!0,!1);let l=[new j,new j,new j],y=v?v.count:E.count;for(let B=0;B<y;B+=3){for(let F=0;F<3;F++)l[F].fromBufferAttribute(E,v?v.getX(B+F):B+F).applyMatrix4(w.matrixWorld);let C=Math.min(l[0].x,l[1].x,l[2].x),S=Math.max(l[0].x,l[1].x,l[2].x),Q=Math.min(l[0].z,l[1].z,l[2].z),R=Math.max(l[0].z,l[1].z,l[2].z);if(S<Pn.x0||C>Pn.x1||R<Pn.z0||Q>Pn.z1)continue;let _=a.length;a.push(l.map(F=>[F.x,F.y,F.z]));let[M,D]=A(C,Q),[T,k]=A(S,R);for(let F=Math.max(0,M);F<=Math.min(i-1,T);F++)for(let L=Math.max(0,D);L<=Math.min(d-1,k);L++)u[L*i+F].push(_)}}function f(w,E,v=!1){let[l,y]=A(w,E);if(l<0||y<0||l>=i||y>=d)return v?n:null;let B=-1/0,C=1/0,S=n;for(let Q of u[y*i+l]){let[R,_,M]=a[Q],D=(_[2]-M[2])*(R[0]-M[0])+(M[0]-_[0])*(R[2]-M[2]);if(Math.abs(D)>1e-12){let T=((_[2]-M[2])*(w-M[0])+(M[0]-_[0])*(E-M[2]))/D,k=((M[2]-R[2])*(w-M[0])+(R[0]-M[0])*(E-M[2]))/D,F=1-T-k;T>=-1e-6&&k>=-1e-6&&F>=-1e-6&&(B=Math.max(B,T*R[1]+k*_[1]+F*M[1]))}if(v)for(let T of a[Q]){let k=(T[0]-w)**2+(T[2]-E)**2;k<C&&(C=k,S=T[1])}}return B>-1/0?B:v?S:null}let m=(w,E)=>f(w,E,!0),h=(w,E=16777215)=>{let v=new ut({map:w,color:E,side:at,fog:!0});return t(v),v},x=(w,E)=>{let v=[],l=[],y=[],B=[],C=new j,S=new Br;for(let M of E)M.updateMatrixWorld(!0),M.traverse(D=>{if(!D.isMesh)return;let{position:T,normal:k,color:F}=D.geometry.attributes,L=v.length/3,z=D.material.color;S.getNormalMatrix(D.matrixWorld);for(let H=0;H<T.count;H++)v.push(...C.fromBufferAttribute(T,H).applyMatrix4(D.matrixWorld)),l.push(...C.fromBufferAttribute(k,H).applyMatrix3(S).normalize()),y.push(z.r*(F?F.getX(H):1),z.g*(F?F.getY(H):1),z.b*(F?F.getZ(H):1));for(let H of D.geometry.index.array)B.push(L+H);D.geometry.dispose()});let Q=new nt;Q.setIndex(B),Q.setAttribute("position",new De(v,3)),Q.setAttribute("normal",new De(l,3)),Q.setAttribute("color",new De(y,3));let R=h(null);R.vertexColors=!0;let _=new Re(Q,R);return _.name=w,_},p=new qt;p.name="fishing_station";async function I(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let w=Ad((L,z)=>m(Tt.x+L,Tt.z+z),n);p.add(g.seat=pd(Tt,w,t));let E=u1({material:L=>new ut({...L,fog:!0}),light:t});E.draw((L,z)=>{let H=w.rod.at(L);return z.set(Tt.x+H.f,H.y,Tt.z+H.r)});let v=new qt,l=new ut({color:7230779}),y=w.rod.az,B=new j(-Math.sin(y),0,Math.cos(y));for(let L of w.rests){let z=r(L.f,L.g+L.h,L.r),H=new Re(new Qo(.011,.014,L.h+.1,6),l);H.position.copy(z).add(new j(0,-(L.h+.1)/2,0)),v.add(H);for(let P of[-1,1]){let N=new j(0,1,0).addScaledVector(B,P*.75).normalize(),G=new Re(new Qo(.006,.009,.07,5),l);G.position.copy(z).addScaledVector(N,.035),G.quaternion.setFromUnitVectors(new j(0,1,0),N),v.add(G)}}let C=new WA(new nt().setFromPoints(w.line.pts.map(L=>r(L.f,L.y,L.r))),new OA({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=r(w.line.pts[0].f,w.line.pts[0].y,w.line.pts[0].r),Q=new j;C.onBeforeRender=(L,z,H)=>{C.material.opacity=Bv(Q.setFromMatrixPosition(H.matrixWorld).distanceTo(S))};let R=new Re(A1(12),new ut({color:16777215})),_=w.line.pts[1];R.scale.setScalar(e0),R.position.copy(r(_.f,_.y-f1*e0,_.r));let M=E.group.children[0];E.group.remove(M);let D=x("rod_fittings",[E.group,R]),T=x("rod_rests",[v]);for(let L of[M,D,T])L.castShadow=!0;M.frustumCulled=!0,p.add(M,D,T,C),g.resting=[M,D,C];let k=[],F=[];for(let L of a){let z=L.map(H=>Cv(H[0]-Tt.x,H[2]-Tt.z));if(!(Math.max(...z)<.01&&!L.some(H=>Math.abs(H[0]-Tt.x)<2.2&&Math.abs(H[2]-Tt.z)<2.1)))for(let H=0;H<3;H++)k.push(L[H][0],L[H][1]+.012,L[H][2]),F.push(z[H])}if(k.length){let L=new nt;L.setAttribute("position",new De(k,3)),L.setAttribute("aWorn",new De(F,1)),L.computeVertexNormals();let z=new ut({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(z);let H=z.onBeforeCompile,P=z.customProgramCacheKey.bind(z);z.onBeforeCompile=(G,O)=>{H.call(z,G,O),G.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),G.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Tt.x},${Tt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${oi(an)}) - vec2(${an.halfF},${an.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${oi(mn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},z.customProgramCacheKey=()=>P()+"|worn";let N=new Re(L,z);N.renderOrder=1,p.add(N)}return g.picnic=ld(Tt,m,w,t),p.add(cd(Tt,m,n,t,o),g.picnic),e.add(p),g.picnic.updateWorldMatrix(!0,!1),g.layout=w,console.info(`station: seat ${w.seat.y.toFixed(2)} m (${(w.seat.y-m(Tt.x,Tt.z)).toFixed(2)} over the turf), log pitched ${(w.log.pitch*57.3).toFixed(1)} deg, net at ${(w.net.up*57.3).toFixed(0)} deg, rod ${(w.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),w}function b(w,E=()=>null){let v=0,l=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(R,_)=>{S.call(B,R,_);for(let[M,D]of C){if(!R.vertexShader.includes(M)){console.warn("station: meadow anchor missing in",B.name||B.type,M);continue}R.vertexShader=R.vertexShader.replace(M,M+D)}R.vertexShader=Iv+R.vertexShader,C[0][0]===xd&&R.fragmentShader?.includes("vEntryRest")&&(R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Tt.x}, ${Tt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>Q()+"|station",B.needsUpdate=!0,v++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return w.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let S of[B.material,E(B.material)])l(S,[[xd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Sv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(l(B.material,[[vd,y]]),l(B.customDepthMaterial,[[vd,y]]))}),v}let g={sampleGround:c,build:I,clearMeadow:b,ground:m,turfAt:f,group:p,layout:null,resting:[],SEAT:Tt,footprint:{...Tt,rug:an,creel:mn.creel}};return g}var wd=`
#ifdef TREE_TAB
#define _leaf_pivot (treeRow(3).xyz)
#define _leaf_axis (vec3(treeRow(3).w, treeRow(4).xy))
#define _leaf_seed (treeRow(4).z)
#elif defined(TREE_Q)
attribute vec3 _leaf_pivotq; attribute vec3 _leaf_axisq; attribute float _leaf_seedq;
uniform vec3 uLeafPivotC, uLeafPivotH, uLeafAxisC, uLeafAxisH; uniform float uLeafSeedC, uLeafSeedH;
#define _leaf_pivot (uLeafPivotC + uLeafPivotH * _leaf_pivotq)
#define _leaf_axis (uLeafAxisC + uLeafAxisH * _leaf_axisq)
#define _leaf_seed (uLeafSeedC + uLeafSeedH * _leaf_seedq)
#else
attribute vec3 _leaf_pivot;
attribute vec3 _leaf_axis;
attribute float _leaf_seed;
#endif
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
 float amplitude=min(.34,max(0.0,uFlutter)*.075)*gust;
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(4.0+9.0*fract(seed*93.1))+phase*1.31)*.7
            +sin(uWt*19.3+phase*2.9)*.3;
 return leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist);
}
`;var{sin:Ed,cos:R0,tan:Mv,abs:Rv,min:Ic,max:Qv}=Math,Gt=(e,t,n)=>new j(e,t,n),ls=.3176,Cc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),bd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),sr={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Tr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Zt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},ir={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},kv=90,Tv=Cr;function Bd(e=Gt(1,1,1),t=!1,n=()=>Zt.foot){let{piece:o,bolt:r,mesh:a}=Oa(e,t,kv),s=Gt(1,0,0),i=Gt(0,R0(ls),-Ed(ls));Cc.forEach((c,f)=>o(1+f,Gt(-c.l+.004*f,c.y,c.z),Gt(c.l-.003*f,c.y,c.z),Gt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(m,h,x,p)=>{let I=p>.3?f<2:p<-.3?f>0:!1,b=(h+c.t)/(2*c.t);return(I?1-.72*Ic(1,b*1.8):1)*(h>0?.72:1)}})),bd.forEach((c,f)=>o(4+f,Gt(-c.l,c.y,c.z),Gt(c.l,c.y,c.z),i,c.w,c.t,{r:.014,rows:f?26:46,dark:(m,h,x,p)=>p<-.3&&f<2?.62:p>.3&&f>0?.8:1}));for(let c of[-1,1]){let f=Mv(ls),m=h=>Gt(c*sr.x,h,sr.z0-f*1.013*h);o(c>0?7:8,m(sr.y[0]),m(sr.y[1]),s,sr.w,sr.t,{rows:14,r:.013,dark:(h,x,p,I,b)=>((sr.y[0]+sr.y[1])/2+p*R0(ls)<-.1?.72:1)*(b<-.3||b>.3?1:.94)}),o(c>0?9:10,Gt(c*Tr.x,Tr.y,Tr.z[0]),Gt(c*Tr.x,Tr.y,Tr.z[1]),s,Tr.w,Tr.t,{rows:8,dark:()=>.62}),Zt.z.forEach(([h,x],p)=>{let I=E=>Gt(c*Zt.x,E,h+x*(Zt.from-E)),b=()=>{let E=Zt.foot;for(let v=0;v<4;v++)E=Qv(Zt.foot-.6,Ic(Zt.foot,n(c*Zt.x,h+x*(Zt.from-E))-.05));return E},g=b(),w=I(Zt.top).distanceTo(I(g))/2;o(11+p*2+(c>0?0:1),I(Zt.top),I(g),s,Zt.w,Zt.t,{rows:8,r:.013,dark:(E,v,l)=>.66+.34*Ic(1,(l+w)/.1)})}),o(c>0?15:16,Gt(c*ir.x,ir.y,ir.z[0]),Gt(c*ir.x,ir.y,ir.z[1]),s,ir.w,ir.t,{rows:7,r:.01,caps:[0,0],dark:(h,x,p)=>.7+.3*Ic(1,(.2875-Rv(p)-.055)/.05)})}let d=0,u=Gt(0,Ed(ls),R0(ls));for(let c of[-1,1]){for(let[f,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of m)r(Gt(c*(.872+.006*Tv(d)),Cc[f].y+Cc[f].t-4e-4,Cc[f].z+h),Gt(0,1,0),d++);bd.forEach((f,m)=>{for(let h of m<2?[-.055,.055]:[0])r(Gt(c*sr.x,f.y,f.z).addScaledVector(i,h).addScaledVector(u,f.t-4e-4),u,d++)});for(let f of[-.288])for(let[m,h]of Zt.z)r(Gt(c*(Zt.x+Zt.w-4e-4),f,m+h*(Zt.from-f)),Gt(c,0,0),d++);for(let f of[-.119,.426])r(Gt(c*(Zt.x+Zt.w-4e-4),ir.y,f),Gt(c,0,0),d++)}let A=a();return A.computeBoundingSphere(),A.boundingBox=new At(Gt(-1.081,-.841,-.567),Gt(1.08,.839,.564)).applyMatrix4(new et().makeScale(1/e.x,1/e.y,1/e.z)),A}var Id=Wa+`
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
  vec3 c=mix(vec3(.101,.0725,.0285),vec3(.138,.094,.035),sun);
  c*=.66+.36*coarse+.34*broad; c*=1.+near*.26*(fibre-.5); c*=1.-.26*ring*(1.-.4*end)-.05; c*=1.-.30*(1.-end)*(1.-smoothstep(.26,.34,.7*bnNoise(vec2(o.x*1.9+id*2.,s*24.))+.3*bnNoise(vec2(o.x*4.1,s*57.+id))));
  c=mix(c,c*vec3(1.16,.96,.78),smoothstep(.45,.85,bnNoise(vec2(o.x*.9+id*3.,s*7.))));

  float lane=s*31.+.45*bnNoise(vec2(o.x*3.1,id)),cell=floor(lane),has=bnHash(vec2(cell,id+.5)),at=(bnHash(vec2(cell+7.,id))-.5)*1.7*h.z,reach=.05+.34*bnHash(vec2(cell,id+2.)),gone=smoothstep(reach,reach*.35,abs(o.x-at));
  float slit=abs(fract(lane)-.5-.2*(has-.8))/31.,w=.0017*gone; c*=1.-.80*step(.66,has)*(1.-end)*gone*(1.-smoothstep(w,w+.0006+px*.8,slit))/(1.+px*140.);
  if(end>.01){ vec3 e=c*1.12; float a=atan(q.y,q.x); for(int k=0;k<5;k++){ float f=float(k),b=6.2832*bnHash(vec2(f,id+1.)),off=abs(mod(a-b+3.1416+.05*(bnNoise(vec2(r*46.,f+id))-.5),6.2832)-3.1416)*r,open_=.0014*smoothstep(.0,.05,r)*bnNoise(vec2(r*30.,f*3.+id)); e*=1.-.70*(1.-smoothstep(open_,open_+.0006+px*.7,off))*step(.35,bnNoise(vec2(r*17.,f*9.+id))); } e*=.80+.34*bnNoise(o.yz*210.+id); c=mix(c,e,end); }

  float open=smoothstep(.30,.85,n.y),silver=smoothstep(.40,.76,fibre*.5+coarse*.5)*(.26+.50*open);
  c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(1.42,1.34,1.22),silver*.62);
  float rub=1.-smoothstep(.0060,.0160+.014*bnNoise(vec2(o.x*13.,s*9.+id)),arris),bare=smoothstep(.16,.52,bnNoise(vec2(o.x*11.+id*9.,s*4.))+.16*(coarse-.5));
  c=mix(c,vec3(.318,.222,.108)*(.72+.40*coarse+.24*(fibre-.5)),rub*bare*.84);
  float seam=smoothstep(.0105,.0150,arris)*(1.-smoothstep(.0150,.0240,arris)); c*=1.-.22*seam*bare*near;
  float low=smoothstep(-.60,-1.02,(id>10.5&&id<14.5)?-.23-(o.x+h.z)*.92:0.),moss=smoothstep(.46,.72,bnNoise(vec2(o.x*21.,s*17.))*.6+bnNoise(vec2(o.x*70.,s*61.))*.4+.22*low+.10*(1.-h.w));
  c=mix(c,vec3(.090,.098,.030)*(.7+.6*fibre),moss*(.10+.52*low+.30*(1.-h.w)));
  return c*mix(.34,1.,smoothstep(.2,1.,h.w));
}
`;function Cd(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Id+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Sc(e,t,n){let{x:o,z:r,plate:a,arm:s,hood:i,glass:d,cage:u,foot:A,end:c}=t;e.userData.lantern=t;let f=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),h="-lantern-v647-"+JSON.stringify(t),x=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+h,e.onBeforeCompile=(p,I)=>{f(p,I),p.uniforms.uGardenBrush=ho(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${c}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${i}?2.:gl_VertexID<${d}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),p.fragmentShader=`varying vec4 vLantern;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${r.toFixed(5)});
        const float height=${n?".215":".245"};
        float sun=${n?"sceneFacing(vSceneNormal,sceneKey)*sceneVisibility":"facing*visibility"};
        vec3 eye=normalize(vLantern.xyz);


        vec3 facet=cross(dFdx(p),dFdy(p));
        vec3 n=facet*inversesqrt(max(1e-25,dot(facet,facet))), ray=reflect(-eye,n);
        vec2 axis=n.xz*inversesqrt(max(dot(n.xz,n.xz),1e-6));
        float across=dot(p.xz,vec2(-axis.y,axis.x));

        float halfWidth=abs(dot(axis,p.xz))*${x};
        float seam=halfWidth-abs(across), inset=min(p.y,height-p.y);
        float pixel=length(fwidth(p));
        float fine=1.-smoothstep(.003,.014,pixel);
        vec4 wash=texture2D(uGardenBrush,vec2(p.x-.67*p.z,p.y+.42*p.z)*2.2);
        float dry=.19*(wash.r-.5)+.12*(wash.g-.5);
        float graze=1.-clamp(dot(n,eye),0.,1.);
        vec3 paint=outgoingLight;
        if(vLantern.w>3.5 && vLantern.w<4.5){


          float u=across/max(.001,halfWidth), v=p.y/height;
          float sky=smoothstep(.28,.89,v+.26*ray.y+.13*u+.24*dry);
          float reflection=(.095+.68*sky+.37*graze*graze)*(1.-.83*sun);
          paint=mix(paint,vec3(.36,.55,.735),min(.90,reflection));
          paint*=1.08+.54*dry-.12*smoothstep(.51,.99,v);
          paint+=vec3(.022,.018,.011)*(1.-sky);

          vec3 cup=p-eye*max(0.,dot(p.xz,eye.xz)/max(.035,dot(eye.xz,eye.xz)));
          vec3 farSide=2.*cup-p;
          vec2 back=abs(farSide.xz);
          float bar=${n?"min(back.y,abs(.866*back.x-.5*back.y))":"min(min(back.x,back.y),.707*abs(back.x-back.y))"};
          float through=smoothstep(.002,.055,min(farSide.y,height-farSide.y));
          paint*=1.-.145*through*(1.-smoothstep(.003,.017+pixel,bar));

          vec3 q=p-vec3(0.,.002,0.), shape=vec3(1.,2.34,1.);
          float bowl=length(cross(q*shape,normalize(eye*shape)))-.037;
          float d=length(cup.xz);
          float brass=min(bowl,max(d-.014,abs(cup.y-.020)-.011));
          float wick=max(d-.003,abs(cup.y-.035)-.007);
          float lip=1.-smoothstep(.001,.005+pixel,abs(cup.y-.021));
          vec3 brassPaint=vec3(.15,.083,.041)*(.68+.56*sun+.84*lip);
          paint*=.62+.38*smoothstep(-.017,.012,cup.y);
          paint=mix(paint,brassPaint,.74*(1.-smoothstep(-.004,.006+pixel,min(brass,wick))));
          float streak=v-.105*u+.11*ray.y-.15*ray.x+.18*dry;
          float wide=1.-smoothstep(.03,.16,abs(streak-.64));
          float line=1.-smoothstep(.002,.022+2.*pixel,abs(streak-.793));
          vec3 gleam=mix(vec3(.75,.87,.95),vec3(1.,.96,.74),sun);
          paint=mix(paint,gleam,(.35*wide+.30*line*fine)*(.65+.35*ray.x));


          float bevel=1.-smoothstep(.0006,.0024+pixel,abs(seam-.013));
          float flare=1.-smoothstep(.03,.18,abs(u+.56+.19*ray.x-.21*v));
          paint+=gleam*(.16*fine*bevel+.117*flare*smoothstep(.16,.70,v)+.09*wash.a+.048*wash.b);
          ${n?"":`
          vec2 fl=vec2(length(cup.xz),cup.y-.092); float body=length(vec2(fl.x*(1.+5.*max(0.,fl.y+.012)),fl.y*.40)), halo=exp(-22.*length(vec2(fl.x,fl.y*.72)));
          vec3 lit=vec3(1.02,.60,.205)*(.50+.70*halo)*(1.+.30*dry)+vec3(.10,.09,.07)*wide*(1.-sky);
          lit=mix(lit,vec3(1.30,1.05,.62),1.-smoothstep(.006,.013+pixel,body));
          paint=mix(paint,lit,.88-.34*graze*graze);`}
          paint*=(.46+.54*smoothstep(.003,.021,seam))*(.45+.55*smoothstep(.001,.033,inset));
        }else{


          float flash=1.-smoothstep(.035,.32,abs(ray.y-.32*ray.x-.17));
          vec3 gold=vec3(.48,.272,.093)*(.40+.53*sun+.23*flash+dry);
          paint*=.81+dry+.18*n.x+.13*n.y;
          paint+=vec3(.016,.019,.025)*(.58+.75*graze+.68*ray.y);
          paint+=gold*(.03+.21*flash+.11*graze*graze+.12*wash.b+.22*wash.a);
          if(vLantern.w<1.5 && abs(n.z)>.8){
            vec2 plate=abs(p.xy-vec2(0.,${n?".245":".382"}));
            float pin=length(plate-vec2(0.,${n?".092":".096"}));
            float edge=min(${n?".047":".0525"}-plate.x,${n?".112":".1195"}-plate.y);
            paint*=.70+.30*smoothstep(.002,.009,edge);
            paint+=gold*fine*(.31*(1.-smoothstep(.0005,.002+pixel,abs(edge-.005)))
                   +.94*(1.-smoothstep(.004,.008+pixel,pin)));
          }else if((vLantern.w>2.5 && vLantern.w<3.5) || vLantern.w>5.5){
            bool cap=vLantern.w<3.5;
            float y=cap?p.y-height:-p.y;
            float band=min(abs(y-.010),abs(y-(cap?.090:.046)));
            float rib=1.-smoothstep(.0007,.003+pixel,abs(band-.004));
            paint*=.80+.32*smoothstep(.0,.018,y);
            paint+=gold*fine*(.54*(1.-smoothstep(.001,.004+pixel,band))+.13*rib);
            if(cap && n.y>0.){
              float vent=length(vec2(min(abs(across),abs(abs(across)-.014)),max(0.,abs(y-.055)-.003)*.72));
              paint=mix(paint,vec3(.075,.109,.092),.44*smoothstep(.046,.098,y+dry*.2));
              paint+=gold*fine*(.24*(1.-smoothstep(.0004,.003+pixel,seam))
                       +.15*(1.-smoothstep(.003,.006+pixel,vent)));
              paint*=1.-.84*fine*(1.-smoothstep(.0014,.0034+pixel,vent));
            }
          }else if(vLantern.w>4.5){
            paint+=gold*fine*.68*(1.-smoothstep(.001,.004+pixel,abs(inset-.014)));
          }
        }
        outgoingLight=mix(outgoingLight,paint,1.-smoothstep(6.,15.,length(vLantern.xyz))${n?"":"*step(.5,abs(vLantern.w-4.))"});
      }
      #include <opaque_fragment>`)}}var Dv=[2.377,1.745,-8.098],zv=e=>e.toFixed(3),fs=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Dv.map(zv).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:la,sin:As,cos:Sd,pow:Md,max:ni}=Math;function Rd(e){let t=0;for(let n=0;n<e.count;n++){if(la(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=yt.x[o<0?0:1],s=yt.z[r<0?0:1];la(o-a)>.17||la(r-s)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Qd(e,t,n){let s=[],i=[],d=[];function u(h,x,p,I,b){let g=h*e*.5,w=x*n*.5,E=la(g),v=la(w),l=.082,y=ni(0,E-e*.5+l),B=ni(0,v-n*.5+l),C=1-l/ni(l,Math.sqrt(y*y+B*B)),S=Math.exp(-10*(g-.034)*(g-.034)),Q=Md(ni(0,x),6),R=(H,P)=>ni(0,1-la(g-H)/P),_=Q*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),M=.0029*As(17*g+7*w)+.002*As(4*g-22*w+.7),D=Md(la(h),6),T=t*.5-I+M-.007*S-.003*Q-_*b,k=.0023*Sd(32*g+3*w)+.003*As(12*g+7*w),F=g-h*(p+y*C)-h*D*(.006+.008*Sd(14*w)+.002*As(19*w+T*74)),L=w-x*(p+B*C)-Q*(.006+.01*S+k+_*b*.69);s.push(F,T,L);let z=(.94+.027*As(16*g+3*x)+.034*As(3*g-8*w)+S*.106)*(1-.27*_/.024)*(1+.092*b);return i.push(.52*z,.437*z,.32*z),s.length/3-1}for(let h=0;h<=16;h++)for(let x=0;x<=36;x++){let p=u(2*x/36-1,2*h/16-1,.034,0,0);!x||!h||(x===1&&h===1||x===36&&h===16?d.push(p-37-1,p-1,p,p-37-1,p,p-37):d.push(p-37-1,p-1,p-37,p-37,p-1,p))}let A=[];for(let h=0;h<36;h++)A.push(h);for(let h=0;h<16;h++)A.push(h*37+36);for(let h=36;h>0;h--)A.push(592+h);for(let h=16;h>0;h--)A.push(h*37);let c=A;for(let[h,x,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let I=A.map(b=>u(2*(b%37)/36-1,2*Math.floor(b/37)/16-1,h,x,p));for(let b=0;b<I.length;b++){let g=(b+1)%I.length;d.push(c[b],c[g],I[b],c[g],I[g],I[b])}c=I}let f=u(0,0,0,t,0);for(let h=0;h<c.length;h++)d.push(c[h],c[(h+1)%c.length],f);let m=new nt;return m.setAttribute("position",new De(s,3)),m.setAttribute("color",new De(i,3)),m.setIndex(d),m.computeVertexNormals(),m}function kd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=ho(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Td=`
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
}`;var _v=`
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
}`,Lv=`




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
}`;function Mc(e,t,n,o,r,a=null,s=!1){let i=s&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(d.uniforms.uTimber=tn(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=`uniform mat4 modelMatrix;
`+fs+on+Td+Lv+_v+`varying vec3 vPlank;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${i?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),s&&(d.uniforms.uGardenBrush=ho()),a&&(d.uniforms.uSillFlowerDetail={value:a},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),d.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+d.fragmentShader),d.vertexShader=d.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),d.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+d.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),d.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+d.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${s?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s,i&&Sc(e,i,!1)}var Fv=`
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
`;function Dd(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{r(s),e.isMeshDepthMaterial||D1(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=Fv+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var Hv=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Nv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Pv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),Gv=new Set(["tree"]),ao=new Set(Hv.filter(e=>!Nv.has(e)&&(!Gv.has(e)||Pv.has(e)))),zd=[...ao].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var Aa=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,fa=16,gn={rect:{value:Array.from({length:fa},()=>new gt(0,0,-1,-1))},no:{value:new Float32Array(fa)},span:{value:Array.from({length:4},()=>new ze(0,0))},kind:{value:new Float32Array(fa)},n:0},ri=[];function _d(e,t=!1,n=-3.52,o=1.47){if(gn.n>=fa)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:gn.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<o?2:3),ri.push(s),ri.sort((i,d)=>i.wall-d.wall||i.no-d.no),ri.forEach((i,d)=>{gn.rect.value[d].fromArray(i.rect),gn.kind.value[d]=i.kind,gn.no.value[d]=i.no}),gn.span.value.forEach((i,d)=>i.set(ri.filter(u=>u.wall<d).length,ri.filter(u=>u.wall<=d).length))}var Ld=`uniform vec4 uHwOpen[${fa}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${fa}], uHwOpenKind[${fa}];
`,Fd=`{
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
      float lamp=1.-smoothstep(.09,.22,length(vec2(along-1.19,(h-1.44)*.64)));
      W*=1.-vec3(.18,.19,.17)*lamp;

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
}`,Hd=`{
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
  vec3 baseTile=sampledDiffuseColor.rgb;
  vec3 wash=softPic(map,vMapUv,5.).rgb;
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
}`,Nd=`{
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
}`,Pd=`{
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
}`,Ov=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,Wv=`{
  vec2 du=vMapUv; float foot=1.-du.y;



  vec2 clear=abs(du-vec2(.855,.455));
  float oldHandle=(1.-smoothstep(.083,.102,clear.x))*(1.-smoothstep(.078,.103,clear.y));
  vec3 timberUnder=texture2D(map,du+vec2(0.,.204)).rgb*diffuse;
  diffuseColor.rgb=mix(diffuseColor.rgb,timberUnder,oldHandle);
  float n=hwFbm(du*vec2(16.,4.5));

  float worn=(1.-smoothstep(.02,.10+.20*n,foot))*smoothstep(.30,.70,.45*hwFbm(du*vec2(7.,11.)+3.)+.55*hwFbm(du*vec2(46.,5.)+7.));
  float l=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(l)*vec3(1.16,1.0,.72)*1.06,worn*.55);
  float kick=1.-smoothstep(.0,.055+.03*n,foot);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.70,.68),kick*.8);

  float brush=hwNoise(du*vec2(98.,8.)+n*2.);
  diffuseColor.rgb*=1.+(brush-.5)*.26*hwNear()*(1.-smoothstep(.003,.012,fwidth(du.x)));


  float fine=1.-smoothstep(.003,.019,fwidth(du.x));
  float joint=du.x<.31?.217:du.x<.505?.405:du.x<.696?.601:.787;
  float board=step(.217,du.x)+step(.405,du.x)+step(.601,du.x)+step(.787,du.x);
  diffuseColor.rgb=timberFinish(diffuseColor.rgb,du.yx*vec2(1.74,1.08)+board*vec2(.39,.137),.12);
  float gap=du.x-joint+.0027*(brush-.5);
  float raised=1.-smoothstep(.001,.009,abs(gap-.010));
  float recess=1.-smoothstep(.001,.010,abs(gap+.003));
  float planks=smoothstep(.012,.027,min(du.y,foot));
  diffuseColor.rgb*=1.-.42*recess*fine*planks;
  diffuseColor.rgb+=vec3(.16,.114,.056)*raised*fine*(.32+.68*n)*planks;
  vec2 knot=vec2((du.x-.338)*18.,(du.y-.765)*8.);
  float ring=length(knot)+.32*n;
  float fibre=.5+.5*sin(25.*du.x+1.8*n+3.*brush+17.*ring);
  diffuseColor.rgb*=1.-.25*fibre*fine*(1.-smoothstep(.38,1.35,ring));
  float rubbed=length((du-vec2(.845,.462))*vec2(7.,9.));
  diffuseColor.rgb*=1.+.29*hwNear()*(1.-smoothstep(.15,.97,rubbed))*(.3+.7*brush);
  vec2 unit=abs(uDoorSize);
  vec3 eye=normalize(vDoorEye);
  bool outside=eye.z*uDoorSize.y>0.;

  if(!outside)diffuseColor.rgb=oiledPlank(diffuseColor.rgb,max(dot(texture2D(map,du,5.).rgb*diffuse,vec3(.2126,.7152,.0722)),.004),du*unit,board,fine);
  float approach=1.-smoothstep(4.,15.,1./gl_FragCoord.w);


  vec2 h=(du-vec2(.823,.454))*unit;
  float edge=max(abs(h.x)-.023,abs(h.y-.009)-.074);
  float rose=1.-smoothstep(-.004,.016,edge);
  vec2 lever=h-vec2(.004,.034);
  lever.x+=clamp(-lever.x,.0,.127);
  float handleCast=1.-smoothstep(.003,.042,length(lever));
  float straps=0.;
  if(outside){
    float width=mix(.034,.013,smoothstep(.076,.241,du.x));
    vec2 d=abs(vec2(du.x-.148,(min(du.y-.006,foot+.006)-.17)*unit.y));
    straps=1.-smoothstep(-.003,.019,max(d.x-.141,d.y-width));
  }
  float jointShade=max(.54*rose+.26*handleCast,.48*straps);
  diffuseColor.rgb*=1.-approach*jointShade;


  vec2 tile=(du-vec2(.5,.198))/vec2(.055,.047);
  float diamond=abs(tile.x)+abs(tile.y);
  float aa=clamp(fwidth(diamond),.008,.26);
  float pane=(1.-smoothstep(.9-aa,.9+aa,diamond))*approach;
  float socket=1.-smoothstep(.955,1.33+aa,abs(tile.x-.034)+abs(tile.y-.044));
  diffuseColor.rgb*=1.-.61*socket*approach;
  if(pane>.002){
    vec2 view=tile+eye.xy*vec2(.66,-.77);
    float horizon=smoothstep(-.075,.19,view.y+.16*view.x+.039*(brush-.5));
    vec3 reflection=outside?mix(vec3(.151,.302,.385),vec3(.066,.124,.135),horizon):
      mix(vec3(.156,.134,.094),vec3(.047,.054,.074),horizon);
    float streak=view.x+.54*view.y+.15;
    float glint=(1.-smoothstep(.043,.139+aa,abs(streak)))+
       .48*(1.-smoothstep(.006,.046+aa,abs(streak-.21)));
    float bevel=smoothstep(.56,.825,diamond);
    vec3 trim=tile.x+tile.y>0.?vec3(.60,.43,.252):vec3(.082,.073,.056);
    reflection+=glint*(outside?vec3(.40,.422,.37):vec3(.36,.216,.081));
    reflection=mix(reflection,trim,.78*bevel);
    reflection+=.09*(1.-abs(eye.z));
    diffuseColor.rgb=mix(diffuseColor.rgb,reflection,pane);
  }
  float side=1.-smoothstep(.0,.035,min(du.x,1.-du.x));
  diffuseColor.rgb*=mix(1.,.86,side*(.5+.5*n));
}`;function Gd(e,t){let n=new ze(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=tn(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?fs:"")+on+Aa+Ov+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Wv+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var Od=ao.has("house");function Wd(e,t,n,o,r,a,s=!1){let i=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:i(s?[103,106,98]:Od?[152,120,92]:[169,155,128])},uChimneyShade:{value:i(s?[43,47,43]:Od?[54,41,26]:[49,54,45])},uChimneyMedian:{value:i(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+Aa+r+d.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${s?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${s?"":Pd}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+s}var Ud=`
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
`;var Uo=.05,cr=800,us=720,ds=-12,ai=-20,{smoothstep:qd}=zt;function si(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function ii(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Vd(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(cr*us*2);function r(u,A,c,f,m){let h=(u-ds)/Uo-.5,x=(A-ai)/Uo-.5;for(let p=Math.max(0,Math.ceil(x-11));p<=Math.min(us-1,x+11);p++)for(let I=Math.max(0,Math.ceil(h-11));I<=Math.min(cr-1,h+11);I++){let b=(I-h)*Uo,g=(p-x)*Uo,w=b*c+g*f,E=g*c-b*f,v=1-w*w*20-E*E*64,l=1-w*w*3.45-E*E*5.4,y=2*(p*cr+I);v>0&&(o[y]+=m*v*v),l>0&&(o[y+1]+=m*l*l)}}for(let[u,A]of e.entries()){let c=0,f=A.slice(1).map(([x,p],I)=>{let[b,g]=A[I],w=x-b,E=p-g,v=Math.hypot(w,E);return c+=v,{x:b,z:g,u:w/v,v:E/v,start:c-v,end:c}}),m=[132,48,138][u],h=[4.3,3.1,1.35][u];for(let x=0;x<m;x++){let p=x%9===0,I=(n()+n()+n()-1.5)*.78+(p?(x%2?1:-1)*1.13:0),b=6.283*n(),g=.51+.21*n(),w=x%2?1:-1,E=0,v=c-n()**2*h;for(let l=n()*g;l<v;l+=g+.11*(n()-.5)){for(;l>f[E].end;)E++;let y=f[E],B=l-y.start,C=u===1?0:1-qd(l,.15,2.2),S=ii(l,u)+.3*C,Q=I+.19*Math.sin(b+l*1.12)+.13*(n()-.5),R=si(l,u)+S*Q+w*(.068+.042*n()),_=y.x+B*y.u-R*y.v,M=y.z+B*y.v+R*y.u;r(_,M,y.u,y.v,(p?.72:1)*(1-qd(l,v-.85,v))),w=-w}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-ai)/Uo);u<us;u++){let A=ai+(u+.5)*Uo;for(let c=Math.floor((9-ds)/Uo);c<(12-ds)/Uo;c++){let f=ds+(c+.5)*Uo,m=zu(f,A);if(!m)continue;let h=2*(u*cr+c);a[h]=Math.max(a[h],Math.round(255*.73*m)),a[h+1]=Math.max(a[h+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let s=new Ro(a,cr,us,Tn);s.minFilter=s.magFilter=Ot,s.needsUpdate=!0;let i=new gt(ds,ai,Uo*cr,Uo*us);function d(u,A,c=0){let f=(u-ds)/Uo-.5,m=(A-ai)/Uo-.5,h=Math.floor(f),x=Math.floor(m);if(h<0||x<0||h>=cr-1||x>=us-1)return 0;let p=(x*cr+h)*2+c,I=p+2*cr;return((a[p]*(1-f+h)+a[p+2]*(f-h))*(1-m+x)+(a[I]*(1-f+h)+a[I+2]*(f-h))*(m-x))/255}return{texture:s,frame:i,sample:d}}var Kd=ao.has("ground"),Yd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],jd=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Jd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Uv(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let i=7.839999999999999;for(let d of[Yd,Jd,jd])for(let u=1;u<d.length;u++){let[A,c]=d[u-1],[f,m]=d[u],h=f-A,x=m-c,p=h*h+x*x,I=Math.max(0,Math.floor((Math.min(A,f)-2.8-n)/r)),b=Math.min(t-1,Math.ceil((Math.max(A,f)+2.8-n)/r)),g=Math.max(0,Math.floor((Math.min(c,m)-2.8-o)/a)),w=Math.min(t-1,Math.ceil((Math.max(c,m)+2.8-o)/a));for(let E=g;E<=w;E++){let v=o+E*a-c;for(let l=I;l<=b;l++){let y=n+l*r-A,B=Math.max(0,Math.min(1,(y*h+v*x)/p)),C=y-B*h,S=v-B*x,Q=C*C+S*S;if(Q>=i)continue;let R=(E*t+l)*4;e[R]=Math.max(e[R],Math.round(255*(1-hs(1.6,2.8,Math.sqrt(Q)))))}}}}var hs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function qv(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Q0(e,t,n,o=0,r=0){let{N:a,x0:s,z0:i,cw:d,ch:u}=e;function A(h,x,p,I){let b=new Int32Array(a),g=new Float64Array(a),w=Math.floor(h*p+I);for(let E=0;E<a;E++){let v=(h+E*x)*p+I,l=Math.floor(v),y=v-l;b[E]=l-w,g[E]=y*y*(3-2*y)}return{first:w,index:b,weight:g,n:b[a-1]+2}}let c=A(s,d,t,o),f=A(i,u,n,r),m=new Float64Array(c.n*f.n);for(let h=0;h<f.n;h++)for(let x=0;x<c.n;x++)m[x+h*c.n]=qv(c.first+x,f.first+h);return(h,x)=>{let p=c.index[h]+f.index[x]*c.n,I=c.weight[h],b=f.weight[x],g=m[p]*(1-I)+m[p+1]*I,w=m[p+c.n]*(1-I)+m[p+c.n+1]*I;return g*(1-b)+w*b}}function Vv({N:e,cw:t,ch:n,h:o},r,a,s){let i=(t+n)*.25,d=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let c=0;c<e;c++,A++){let f=s[A]-a[A],m=Math.abs(f),h=f-Math.sign(f)*Math.min(i,m*.5);if(m<2*d&&c>0&&c<e-1&&u>0&&u<e-1){let x=(o[A+1]-o[A-1])/(2*t),p=(o[A+e]-o[A-e])/(2*n),I=Math.sqrt(x*x+p*p);if(I>.001){let b=Math.max(-m,Math.min(m,(r-o[A])/I));h+=(b-h)*(1-hs(d,2*d,m))}}s[A]=Math.max(-8,Math.min(8,h))}return s}function Xd(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:s,ch:i,h:d}=e,u=Math.hypot(s,i),A=E=>{let v=new Float32Array(o*o);for(let l=0;l<o*o;l++)v[l]=E(l)?1e9:0;for(let l=0;l<o;l++)for(let y=0;y<o;y++){let B=l*o+y;if(!v[B])continue;let C=v[B];y>0&&(C=Math.min(C,v[B-1]+s)),l>0&&(C=Math.min(C,v[B-o]+i),y>0&&(C=Math.min(C,v[B-o-1]+u)),y<o-1&&(C=Math.min(C,v[B-o+1]+u))),v[B]=C}for(let l=o-1;l>=0;l--)for(let y=o-1;y>=0;y--){let B=l*o+y;if(!v[B])continue;let C=v[B];y<o-1&&(C=Math.min(C,v[B+1]+s)),l<o-1&&(C=Math.min(C,v[B+o]+i),y<o-1&&(C=Math.min(C,v[B+o+1]+u)),y>0&&(C=Math.min(C,v[B+o-1]+u))),v[B]=C}return v},c=A(E=>d[E]>t),f=A(E=>!(d[E]>t)),m=Vv(e,t,c,f),h=new Uint8Array(o*o*4);Uv(h,e);let x=Q0(e,.075,.15,1.3,2.1),p=Q0(e,.17,.3,5,9),I=ao.has("band")?Q0(e,.3,.3):null;for(let E=0;E<o;E++)for(let v=0;v<o;v++){let l=E*o+v,y=r+v*s,B=a+E*i,C=Math.max(v-1,0),S=Math.min(v+1,o-1),Q=Math.max(E-1,0),R=Math.min(E+1,o-1),_=(d[E*o+S]-d[E*o+C])/((S-C)*s),M=(d[R*o+v]-d[Q*o+v])/((R-Q)*i),D=Math.sqrt(_*_+1+M*M),T=(-_*.84+.242-M*.485)/D,k=Math.min(Math.max(1+.85*(T/.242-1),.75),1.3),F=.62*(x(v,E)-.5)+.38*(p(v,E)-.5);if(F=Math.tanh(4*F)*.5,k*=1+.3*F,I){let K=Math.hypot(15.3,5.4),U=((y-11.5)*15.3+(B- -7.7)*5.4)/(K*K),q=-5.4/K,W=15.3/K,V=(y-11.5)*q+(B- -7.7)*W+2.5*(I(v,E)-.5),oe=hs(-1,1.5,V)*(1-hs(4,14,V))*hs(-.1,.1,U)*(1-hs(.92,1.12,U));k*=1-.52*oe}let L=Math.min(1,Math.max(0,.5+(k-1)/.84));h[l*4+1]=Math.round(Math.min(c[l]/6,1)*255),h[l*4+2]=Math.round(L*255),h[l*4+3]=Math.round((.5+m[l]/16)*255)}let b=new Ro(h,o,o,Ho,go);b.magFilter=Ot,b.minFilter=Ot,b.generateMipmaps=!1,b.wrapS=b.wrapT=Yn,b.flipY=!1,b.needsUpdate=!0;let g=new gt(r-.5*s,a-.5*i,o*s,o*i),w=Vd([Rc,Qc,kc]);return{tex:b,wear:w,uniforms:{uTurf:{value:null},uBedTile:zn.bed,uTread:{value:w.texture},uTreadFrame:{value:w.frame},uTreeFoot:{value:new ze(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new gt},uStoneHalf:{value:new ze},uHomeFrame:{value:new gt},uHomeHalf:{value:new ze},uGround:{value:b},uGroundBox:{value:g}}}}function k0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],s=e[Math.min(n+2,e.length-1)],i=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let d=0;d<i;d++){let u=d/i,A=u*u,c=A*u;t.push([0,1].map(f=>.5*(2*r[f]+(-o[f]+a[f])*u+(2*o[f]-5*r[f]+4*a[f]-s[f])*A+(-o[f]+3*r[f]-3*a[f]+s[f])*c)))}}return t.push(e[e.length-1]),t}var T0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),Rc=k0(Yd),Qc=k0(Jd),kc=k0(jd),oE=T0(Rc),nE=T0(Qc),rE=T0(kc),Dr=zd,lr=Dn+`
uniform vec2 uTreeFoot; uniform vec4 uStoneFrame; uniform vec2 uStoneHalf;
uniform sampler2D uGround; uniform vec4 uGroundBox;
uniform sampler2D uTurf;



float sodLay(vec2 p,float soft){
  vec2 i=floor(p),f=fract(p)-.5;
  vec3 h=fract(sin(vec3(dot(i,vec2(12.71,31.17)),dot(i,vec2(26.95,18.33)),dot(i,vec2(41.92,37.19))))*43758.55);
  float a=(h.x-.5)*2.6,ca=cos(a),sa=sin(a);
  f-=(h.yz-.5)*.26; f=vec2(ca*f.x-sa*f.y,sa*f.x+ca*f.y);
  float t=clamp((f.y+.44)/.88,0.,1.),bend=(h.y-.5)*.34*t*t;
  return (1.-smoothstep(-soft,soft,abs(f.x-bend)-.150*(1.-t)*(.75+.5*h.z)))*(.30+.70*t)*(.72+.28*h.x);
}
vec3 turfSod(vec3 c,vec2 p,float worn,float w){
  float d=distance(cameraPosition.xz,p),k=(1.-smoothstep(4.,10.,d))*(1.-smoothstep(.55,.90,worn));
  if(k<.01)return c;
  float v=max(sodLay(vec2(.92*p.x-.39*p.y,.39*p.x+.92*p.y)/.050,.05+w/.050),max(.80*sodLay(vec2(.62*p.x+.78*p.y,-.78*p.x+.62*p.y)/.036+7.3,.05+w/.036),.55*sodLay(vec2(-.35*p.x+.94*p.y,-.94*p.x-.35*p.y)/.068+3.1,.05+w/.068)));
  k*=1.-smoothstep(.008,.026,w);

  float bare=smoothstep(.06,.30,worn);
  return c*mix(vec3(1.),mix(mix(vec3(.60,.70,.72),vec3(.36,.56,.46),bare),mix(vec3(1.62,1.46,1.02),vec3(1.70,1.86,1.25),bare),v),k);
}
vec3 turfDepth(vec3 c,vec2 p,float worn,float pixel){
  c=turfSod(c,p,worn,pixel);
  vec2 lawn=texture2D(uTurf,(p-uGroundBox.xy)/uGroundBox.zw).rg;
  float under=smoothstep(.0,.40,lawn.g)*smoothstep(.045,.20,lawn.r)*(1.-smoothstep(3.,13.,distance(cameraPosition.xz,p)))*(1.-.72*smoothstep(.06,.34,worn));
  return c*mix(vec3(1.),vec3(.50,.60,.62),under);
}
float gpNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.99,78.23)))*43758.55), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.99,78.23)))*43758.55), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.99,78.23)))*43758.55), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.99,78.23)))*43758.55); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }


vec2 coastPoint(vec2 xz){ return xz-.5*uGroundBox.zw/vec2(textureSize(uGround,0)); }
vec4 groundMask(vec2 xz){ return texture2D(uGround, (xz - uGroundBox.xy) / uGroundBox.zw); }


uniform sampler2D uTread;
uniform sampler2D uBedTile;
uniform vec4 uTreadFrame;
vec2 footTraffic(vec2 p){
  return texture2D(uTread,(p-uTreadFrame.xy)/uTreadFrame.zw).rg;
}
float pathEarth(vec2 traffic,float h){
  float wear=dot(traffic,vec2(.69,.31));
  float tooth=(h-.5)*.31*smoothstep(.025,.23,wear);
  return smoothstep(.120,.585,wear+tooth);
}


float groundBladeScale(vec2 root,float camDist,out float footSink,out float bladeWidth){
  float k=1.;
  float narrow=.5;
  footSink=0.;
  if(groundMask(root).r>.004){
    vec2 tr=footTraffic(root);
    float pressure=dot(tr,vec2(.33,.67));
    float seed=fract(sin(dot(root,vec2(91.7,47.3)))*15731.7);
    float keep=1.-smoothstep(.19,.63,pressure+.14*(tr.x-.35));
    float pressed=smoothstep(.0,.61,sqrt(pressure)*(.89+.21*seed));
    narrow+=.27*pressed;
    k=step(seed,keep)*mix(1.,.074+.076*seed,pressed);

    footSink=-.069*smoothstep(.23,.69,pressure);
  }
  #ifdef LOOK_LAWN
  k*=mix(1.,.89,smoothstep(45.,110.,camDist));
  #endif


  vec2 offset=root-uTreeFoot;
  float d2=dot(offset,offset);
  if(d2<7.3){
    float fringe=fract(sin(dot(root,vec2(41.35,37.12)))*8311.5);
    k*=mix(.30+.30*fringe,1.,smoothstep(.79,3.76+2.73*fringe,d2));
  }
  k*=1.+.105*smoothstep(24.,72.,camDist);
  bladeWidth=mix(1.,k,narrow);


  k*=1.-.50*smoothstep(60.,112.,camDist);
  return k;
}


vec3 gardenContact(vec3 c,vec2 p) {
  if(uStoneHalf.x>.01&&p.x> -9.&&p.x<4.&&p.y<-.45&&p.y> -10.){
    vec2 axis=uStoneFrame.zw, delta=p-uStoneFrame.xy;
    vec2 q=vec2(dot(delta,axis),dot(delta,vec2(-axis.y,axis.x)));


    bool rear=q.y< -5.;
    if(rear)q+=vec2(.763,9.422);
    vec2 size=rear?vec2(.896,.284):uStoneHalf;
    vec2 edge=abs(q)-size;
    if(max(edge.x,edge.y)<.36){
      vec4 tooth=texture2D(uGardenBrush,q*vec2(2.63,3.04));
      float gap=length(max(edge+.037,vec2(0.)))-.037;
      float dirt=1.-smoothstep(.021,.237,gap+.115*(tooth.r-.5));
      float soft=1.-smoothstep(.0,.215,gap);
      float tight=1.-smoothstep(.0,.062,gap);
      float apex=1.-smoothstep(-.006,.019,gap);
      vec3 flecks=mix(vec3(.123,.073,.039),vec3(.337,.293,.181),tooth.g);
      c=mix(c,flecks,dirt*(.27+.55*tooth.b));
      c*=1.+.39*dirt*(tooth.g-.5);
      c*=1.-.39*soft;
      c*=1.-.5*tight;
      return c*(1.-.426*apex);
    }
  }
  if (p.x<8.4||p.x>28.2||p.y>-.8||p.y< -8.8)return c;
  vec2 d;
  if(p.x>25.1){
    vec2 b=p-vec2(26.71,-2.185);
    d=abs(abs(vec2(dot(b,vec2(.788,.6157)),dot(b,vec2(.6157,-.788))))-vec2(.883,.351))-vec2(.065,.058);
  }else if(p.x<14.66&&p.y< -6.68){
    d=vec2(length(p-(p.x<11.?vec2(8.956,-8.255):vec2(14.102,-7.162)))-.068,0.);
  }else return c;
  d=max(d,vec2(0.));
  float r=dot(d,d);
  float dark=.5*(1.-smoothstep(.0,.008,r))+.29*(1.-smoothstep(.0003,.095,r));
  return c*(1.-dark*vec3(.96,1.,.83));
}
float dirtSkin(vec2 p){ return .66*gpNoise(p*vec2(1.7,2.1))+.34*gpNoise(p*4.9+5.); }
vec3 groundDirt(vec3 c,vec2 xz,float footprint){
  if(groundMask(xz).r<.004)return c;
  vec2 tr=footTraffic(xz);
  if(tr.y<.002)return c;
  vec2 paper=vec2(xz.x+.46*xz.y,xz.y-.42*xz.x);
  vec4 wash=texture2D(uGardenBrush,paper*vec2(.24,.41));
  vec4 crumbs=texture2D(uGardenBrush,paper.yx*vec2(.71,.86)+.13*wash.r);

  float nap=.5+.25*(crumbs.r-.5), high=.388+.45*(wash.r-.5);
  float nearDirt=1.-smoothstep(.012,.047,footprint);

  float calm=(1.-smoothstep(.040,.150,footprint))*(1.-smoothstep(26.,44.,length(cameraPosition.xz-xz)));
  float soil=pathEarth(tr,high), trod=pathEarth(tr,.5);
  float pressure=dot(tr,vec2(.7,.3));
  float broken=(crumbs.r-.5)*.88+(crumbs.g-.5)*.46+.39*(nap-.5);
  float middle=4.*soil*(1.-soil);


  soil=clamp(soil+middle*broken+.53*middle*(wash.b-crumbs.b),0.,1.);
  soil=mix(soil,smoothstep(.34,.66,soil+.22*(crumbs.g-.5)),.75*nearDirt);

  float line=max(.018,footprint*2.2), rim=trod+1.9*trod*(1.-trod)*(.70*(gpNoise(xz*vec2(1.5,1.9)+31.)-.5)+.40*(crumbs.r-.5)+.24*(crumbs.g-.5)+.20*(wash.b-crumbs.b));

  float fringe=(1.-smoothstep(4.,9.,distance(cameraPosition.xz,xz)))*step(.12,rim)*step(rim,.80);
  if(fringe>.01) rim-=fringe*(.26*max(sodLay(vec2(.81*xz.x-.59*xz.y,.59*xz.x+.81*xz.y)/.062+5.7,.05+footprint/.062),.8*sodLay(vec2(.45*xz.x+.89*xz.y,-.89*xz.x+.45*xz.y)/.047+2.9,.05+footprint/.047))-.07);
  soil=mix(soil,smoothstep(.45-2.*line,.45+2.*line,rim),.90*calm);

  float lip=calm*nearDirt*smoothstep(.45,.45+line,rim)*(1.-smoothstep(.47,.74,rim+.10*(crumbs.r-.5)));
  float dust=smoothstep(.36,.82,pressure+.16*(wash.r-.5));
  float bank=gpNoise(xz*vec2(2.6,3.9));

  float edge_=mix(.195,.045,nearDirt), bristle=nearDirt*(.30*(crumbs.r-.5)+.16*(crumbs.g-.5));
  float clay=smoothstep(.495-edge_,.495+edge_,.67*wash.r+.33*bank+bristle);
  vec3 pigment=mix(vec3(.55,.325,.172),vec3(.80,.545,.282),clay);
  float dry=smoothstep(.45-.62*edge_,.45+.62*edge_,bank+.19*(crumbs.g-.5)+bristle);
  pigment=mix(pigment,vec3(.91,.665,.372),dry*dust*.50);
  vec3 e=mix(vec3(.522,.365,.142),pigment,.76);
  e*=.83+.245*dust+.23*(wash.g-.5)+.14*(bank-.5);
  e*=1.+nearDirt*(.19*(crumbs.g-.5)+.13*smoothstep(.57,.82,high));
  e+=vec3(.215,.17,.101)*(crumbs.a+.54*mix(wash.b,.5*crumbs.b,nearDirt))+vec3(.21,.15,.08)*crumbs.b*mix(1.,.6,nearDirt);


  float matting=smoothstep(mix(.025,.15,nearDirt),mix(.52,.36,nearDirt),tr.y+.09*broken+.55*bristle);
  vec3 turf=c*mix(1.,.61+.78*nap,matting);
  vec3 straw=mix(turf,vec3(.54,.373,.105),.51+.32*(wash.r-.5));
  turf=mix(turf,straw,matting*(.74+.23*broken));
  turf+=vec3(.23,.155,.051)*matting*(crumbs.a+wash.b);


  float tuft=smoothstep(.30,.67,crumbs.b+.57*wash.b+.32*nap);
  turf=mix(turf,c*vec3(.86,.96,.87),tuft*matting);

  turf=mix(turf,mix(c,c*vec3(1.16,1.04,.80)+vec3(.020,.012,.0),smoothstep(.01,.30,trod+.12*(crumbs.g-.5))),.86*calm);
  e=mix(e,mix(turf,e,mix(.74,1.,calm)),1.-dust);


  vec3 sprouts=mix(c*vec3(.66,.84,.65),vec3(.45,.478,.098),crumbs.g);
  e=mix(e,sprouts,tuft*(1.-dust)*mix(.79,.0,max(calm,.67*nearDirt)));
  e*=1.-.23*middle*smoothstep(.33,.83,bank+.23*broken);


  if(calm>.01){
    vec2 ray=vec2(.866,.500);


    vec2 q=xz+.10*vec2(gpNoise(xz*4.3),gpNoise(xz*4.3+17.));
    float skin=dirtSkin(q)+.20*(dust-.5)+.10*(crumbs.r-.5)+.07*(crumbs.g-.5), worn=smoothstep(.50-line,.50+line,skin), hollow=1.-smoothstep(.335-line,.335+line,skin);
    vec3 laid=mix(vec3(.600,.375,.180),vec3(.795,.530,.258),worn)*(1.-.15*hollow)*(.90+.20*wash.r+.12*(crumbs.g-.5));
    laid*=1.+clamp(5.5*(dirtSkin(q-ray*.022)-dirtSkin(q+ray*.022)),-.13,.13)*(1.-smoothstep(.0,.16,abs(skin-.50)));
    e=mix(e,laid,.88*calm*smoothstep(.25,.75,soil));
    float dent=gpNoise((xz+ray*.05)*5.3)-gpNoise((xz-ray*.05)*5.3)+.6*(gpNoise((xz+ray*.03)*11.7+3.)-gpNoise((xz-ray*.03)*11.7+3.));
    e*=1.+nearDirt*soil*clamp(-.42*dent*dust,-.20,.20);
  }
  e*=mix(vec3(1.),vec3(.58,.60,.72),.80*lip);

  float across=smoothstep(50.,105.,length(cameraPosition.xz-xz));
  return mix(turf,e*mix(vec3(1.),vec3(.60,.62,.50),across),soil*(1.-.30*across));
}

vec3 groundPaint(vec3 c, vec2 xz){
  vec4 g = groundMask(xz);
  vec2 fromTrunk=xz-uTreeFoot;
  float r2=dot(fromTrunk,fromTrunk);
  if(r2<5.2) {
    float shade=1.-smoothstep(.56,2.48+1.23*gpNoise(xz*4.),r2);
    c=mix(c,vec3(.25,.205,.078)*(.8+.46*gpNoise(xz*9.)),shade*.39);
  }
  if (g.r > .004) {
    vec2 tr=footTraffic(xz);
    float straw=smoothstep(.055,.65,tr.y);
    float l=dot(c,vec3(.2126,.7152,.0722));
    c=mix(c,vec3(1.35*l+.095,1.02*l+.035,.46*l+.016),straw*.79);
  }
  #ifdef LOOK_PATCH

  float pv = (g.b - 0.5) * 2.0;
  c *= 1.0 + 0.42 * pv;
  c *= mix(vec3(1.0), pv < 0.0 ? vec3(0.90, 0.98, 1.14) : vec3(1.04, 1.01, 0.90), abs(pv));
  #endif
  return c;
}
`;var qo={half:55,near:200,far:700},$d={tan:.012,max:.5},Tc=e=>e.toFixed(4),ci="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",eh=`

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
 return v/float(taps);
}
#ifdef LOOK_SOFT




float sceneSoft(vec3 c,vec2 slope){
 float shK=4096./uShSize.x,texM=${Tc(2*qo.half)}/uShSize.x,rFar=${Tc($d.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${Tc(qo.far-qo.near)}*${Tc($d.tan)}/texM;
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
`,xo=Dr+Dn+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${eh}vec3 sceneShadeTint(float lit){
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
 if(uShOn<.5)return 1.;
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
 if(uShOn<.5)return 1.;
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
`,Kv=`
float mossHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float mossNoise(vec3 p) { vec3 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u);
  return mix(mix(mix(mossHash(i), mossHash(i + vec3(1., 0., 0.)), u.x), mix(mossHash(i + vec3(0., 1., 0.)), mossHash(i + vec3(1., 1., 0.)), u.x), u.y),
    mix(mix(mossHash(i + vec3(0., 0., 1.)), mossHash(i + vec3(1., 0., 1.)), u.x), mix(mossHash(i + vec3(0., 1., 1.)), mossHash(i + 1.), u.x), u.y), u.z); }
vec4 barkMoss(vec3 p, float shade, float low, float furrow, float foot) {
  float patches = mossNoise(p * vec3(3.1, 1.7, 3.1)); if (.66 * patches + .24 * (shade - .5) + .17 * low + .18 * (furrow - .5) < .33) return vec4(0.);
  float lobes = mossNoise(p * vec3(12., 8., 12.) + 7.), ragged = mossNoise(p * 38.);
  float bed = .66 * patches + .24 * lobes + .10 * ragged + .24 * (shade - .5) + .17 * low - .12 + .18 * (furrow - .5), on = smoothstep(.55, .70, bed) * .85;
  float fine = 1. - smoothstep(.002, .009, foot), tuft = fine > 0. ? mix(.5, mossNoise(p * 210.), fine) : .5, crown = smoothstep(.56, .86, bed + .10 * (lobes - .5));
  vec3 c = mix(vec3(.044, .058, .018), vec3(.190, .212, .056), clamp(.16 + .52 * crown + .62 * (tuft - .5), 0., 1.));
  return vec4(c * (.70 + .30 * smoothstep(.56, .68, bed)), on);
}
`,Yv=`
vec3 barkWay(vec3 p) {
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), low = 1. - smoothstep(1.6, 2.9, p.y), fork = clamp(p.y - 5.15, 0., 4.);
  vec2 lean = vec2(.14 * p.y + .70 * fork, -.02 * p.y + .13 * fork), foot = .42 * out_ / r + vec2(29.507, -3.097), way = mix(p.xz, foot, low) - lean;
  return vec3(way.x, p.y * (1. + .22 * min(fork, 1.)) - 1.1 * low * max(r - .35, 0.), way.y);
}
float barkFace(vec3 q) { return .64 * mossNoise(q * vec3(15., .95, 15.)) + .36 * mossNoise(q * vec3(29., 2.1, 29.) + 11.); }


float barkPlate(vec3 q, vec3 spread, float out_) {
  float d = out_ < 1. ? abs(mossNoise(q * vec3(19., 1.35, 19.) + 41.) - .5) : 0.; return out_ > 0. ? mix(d, abs(mossNoise((q + spread) * vec3(19., 2.1, 19.) + 41.) - .5), out_) : d; }
vec3 barkNear(vec3 c, vec3 p, vec3 q, vec3 sun, float px, float lit) {
  float near = 1. - smoothstep(.0028, .0075, px); if (near <= 0.) return c;
  vec2 out_ = p.xz - vec2(29.507, -3.097); float r = max(length(out_), .001), root = smoothstep(.62, .98, r) * (1. - smoothstep(1.6, 2.9, p.y)); vec3 spread = vec3(out_.x, 0., out_.y) * (1.75 / r);
  vec3 bent = q + vec3(.016, 0., .016) * (mossNoise(q * vec3(31., 9., 31.)) - .5); float d = barkPlate(bent, spread, root), worn = mossNoise(q * vec3(9., 2.6, 9.) + 17.);
  float wide = mix(.018, .072, smoothstep(.25, .75, worn)) + .022 * root, seam = 1. - smoothstep(wide * .35, wide + 9. * px, d);
  float rise = smoothstep(0., .17, d) - smoothstep(0., .17, barkPlate(bent + vec3(sun.x, .12, sun.z) * .0075, spread, root));
  float check = 1. - smoothstep(.012, .034 + 9. * px, abs(mossNoise(q * vec3(23., 12.5, 23.) + 63.) - .5)); check *= smoothstep(.45, .70, worn) * smoothstep(.03, .10, d);
  c *= 1. + near * clamp((1.5 + .9 * root) * rise, -.30, .34) * (.45 + .55 * lit);
  return mix(c, c * vec3(.40, .35, .37), near * max(seam * .86, check * .50));
}
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 6. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(1.7 * lip, -.16, .24) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  return barkNear(c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5)), p, q, sun, px, lit);
}
`,Zd="vec3(.97815,0.,.20791)",li=`
#ifdef SHADE_AT_POINTS
${Dr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${eh}
float pointShadeFast(vec3 c){ return uShOn<.5||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.?1.:scenePcf(c,vec2(0.),1.); }
float pointShade(vec3 c){
 if(uShOn<.5||min(min(c.x,c.y),c.z)<0.||max(max(c.x,c.y),c.z)>1.)return 1.;
 #ifdef LOOK_SOFT
 return sceneSoft(c,vec2(0.));
 #else
 return scenePcf(c,vec2(0.),1.);
 #endif
}
#endif
`;function vn(e,t,n,o,{wind:r=!1,turf:a=!1,glass:s=!1,roof:i=!1,bark:d=!1,soft:u=!1,stiff:A=!1,skim:c=!1,trim:f=!1,leafy:m=!1,houseCentre:h=null,bank:x=null,ground:p=null}={}){let I=!!e.userData.glints,b=e.onBeforeCompile,g=e.customProgramCacheKey.bind(e);e.onBeforeCompile=w=>{b(w),(a||d||f)&&(w.uniforms.uGardenBrush=ho()),i&&(w.uniforms.uLimeTile=zn.lime),w.vertexShader=w.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(w.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(w.uniforms.uHouseCentre={value:h},w.uniforms.uTimber=tn()),a&&p&&Object.assign(w.uniforms,p.uniforms),a&&p&&x&&Object.assign(w.uniforms,{uSea:x.level,uBankTime:x.time});let E=c&&x;E&&Object.assign(w.uniforms,{uSkimSea:x.level,uSkimTime:x.time});let v=a&&p&&!r;w.vertexShader=(v?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ci+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(i?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+w.vertexShader.replace("#include <project_vertex>",`${i?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${i?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${v?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||c)&&(w.vertexShader=`uniform vec3 uSceneSun;
`+w.vertexShader),d&&(w.vertexShader=`varying vec3 vWoodRest;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),w.fragmentShader=`varying vec3 vWoodRest;
`+Kv+Yv+w.fragmentShader);let l=a&&p?`uniform mat4 uShMatrix;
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
      if(plane.z>0.&&uShOn>.5){
        vec3 c=vShCoord.xyz/vShCoord.w; float crisp=scenePcf(c,plane.xy,1.);
        return plane.z>.999?crisp:mix(meadowShadow(plane),crisp,plane.z);
      }
      return meadowShadow(plane);
    }
    if(uShOn<.5)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    float closeTap=sceneBilinear(c.xy,c,vec2(0.),1.);
    if(r2<2.2)return closeTap;
    return mix(closeTap,meadowShadow(),smoothstep(2.2,7.,r2));
  }
`:"",y=c?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",B=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||d||m||I?"":`shFaces=${i?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${i?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&p?"apronShadow(vSceneGround)":c?"timberShadow()":d||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&p?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&p&&x?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${d?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


      vec3 p=vWoodRest;


      vec2 ridges=vec2(p.x-.63*p.z,p.y);
      vec4 splitBark=texture2D(uGardenBrush,ridges*vec2(3.4,.45));
      float foot=1.-smoothstep(1.1,2.18,vSceneWorld.y+.37*splitBark.g);
      vec2 grain=vec2(p.y+.17*p.x,p.x+.69*p.z-.15*p.y);
      vec4 wood=texture2D(uGardenBrush,grain*vec2(.48,1.26));
      vec4 moss=texture2D(uGardenBrush,vec2(p.x-.68*p.z,p.y)*.64);
      float light=smoothstep(.06,.83,f+.30*(wood.r-.5));
      vec3 glaze=mix(vec3(.70,.79,1.27),vec3(1.34,1.11,.85),light);
      outgoingLight*=glaze*(.81+.39*wood.g+.18*(wood.r-.5));
      outgoingLight+=vec3(.098,.075,.052)*wood.b*.2;
      float fleck=(.12+.55*moss.b+.42*moss.a)*smoothstep(.48,.75,moss.r+.18*wood.r);
      float beside=1.-smoothstep(9.,24.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,vec3(.255,.32,.135),fleck*.79*(1.-beside));
      outgoingLight+=vec3(.09,.064,.037)*wood.a*.2;
      outgoingLight*=.69+.46*splitBark.g+.21*splitBark.r;
      outgoingLight=mix(outgoingLight,vec3(.178,.158,.063),foot*(.34+.15*splitBark.g));
      float intimate=1.-smoothstep(5.,23.,distance(cameraPosition,vSceneWorld)), laid=.94*(1.-smoothstep(30.,55.,distance(cameraPosition,vSceneWorld)));
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif
      if(laid>0.)outgoingLight=mix(outgoingLight,mix(barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30),laid);
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));


        vec3 cut=p-vec3(29.601,5.352,-3.012);
        vec2 radial=cut.xz+vec2(.277,.046)*cut.y;
        float ring=length(radial)+.009*(wood.r-.5);
        float cap=(1.-smoothstep(.04,.10,cut.y))*smoothstep(-.024,-.001,cut.y-.278*cut.x)*(1.-smoothstep(.06,.091,ring));
        float scar=(1.-smoothstep(.083,.145,ring))*(1.-smoothstep(.055,.148,abs(cut.y+.33)));
        outgoingLight*=1.+intimate*scar*(.095+.139*sin(48.*cut.y+wood.r*4.));
        vec3 heart=vec3(.30,.149,.068)*(1.+.124*sin(348.*ring)*scale+.18*(wood.r-.5));
        outgoingLight=mix(outgoingLight,heart,cap*intimate*.77);
      }
      if(beside>0.){ vec4 cushion=barkMoss(p,1.-smoothstep(-.35,.45,dot(normalize(vSceneNormal),sceneKey)),1.-smoothstep(1.7,3.9,vSceneWorld.y),1.-splitBark.g,length(fwidth(p)));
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${Zd})*sign(dot(sceneKey,${Zd}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:m?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
   ${f?`{ vec3 tn=normalize(vSceneNormal);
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
   ${i?`{


    float distRoof=length(cameraPosition-vSceneWorld);
    float roofFar=smoothstep(17.,78.,distRoof);
    float u=vRoofLocal.x, v=vRoofLocal.y*1.56;
    float facingRoof=sceneFacing(vSceneNormal,sceneKey);
    float oldLight=sceneSurfaceLight(facingRoof,sceneVisibility);
    float face=sceneFacing(vSlopeNormal,sceneKey);
    float planeLight=sceneSurfaceLight(face,sceneVisibility);


    float planarShare=mix(.22,.99,roofFar)*uSceneLive;
    outgoingLight*=mix(1.,planeLight/max(oldLight,.01),planarShare);
    ${ao.has("house")?Hd:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${Nd}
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
   ${E?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,C=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";w.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(f?on+" uniform vec3 uHouseCentre;":"")+(i?" varying vec3 vRoofLocal, vSlopeNormal;"+$i+Aa+Yi+t1:"")+`
`+xo+(a&&p?lr:"")+(a&&p&&x?Lu:"")+(E?Ud:"")+l+y+w.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>g()+"-scene-light-v713-"+(i?"hw-":"")+(A?"stiff-":"")+(c?"skim-":"")+(m?"leafy-":"")+(I?"glints-":"")+[r,a,s,i,d,u,f,!!p,!!(a&&p&&x)].join("-"),e.needsUpdate=!0}function th(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var oh=xo.slice(xo.indexOf("vec3 sceneTurfTint("),xo.indexOf("float sceneFacing("));var{abs:ms,min:so,max:ua,sqrt:nh}=Math,Gn={x:2.229,z:1.014,w:1.4,d:.62},Dc=Gn;function Do(e,t,n,o){let r=ua(ms(e)-n,0),a=ua(ms(t)-o,0);return nh(r*r+a*a)}function jv(e,t){let{x:[n,o],z:[r,a]}=yt,s=Do(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),i=Do(e-Dc.x,t-Dc.z,Dc.w*.5+.045,Dc.d*.5+.048),d=Do(e-1.466,t+8.19,.94,.54),u=.048+Do(e-1.466,t+8.708,1.036,.298),A=so(ms(e+1.921),ms(e-5.838)),c=.074+Do(A,t-.927,.524,.208);return so(s,i,d,u,c)}function ps(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,s=so(1,Do(r,a,1.04,.485)/.53);return so(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function rh(e,t,n,o,r,a,s,i){if(t>=.6)return ps(e,t,n,o);let d=r(e,n);if(d>=.25)return 0;let u=d-t,A=so(1,(.25-d)/.1),c=A*A*(3-2*A);if(a){let f=1-.54*c;for(let m=s;m<s+2;m++){let h=a.getX(m),x=a.getZ(m),p=a.getY(m);(h*i.x)**2+(x*i.z)**2>.11**2||a.setXYZ(m,h*f,p+so(0,-.016/i.y-p)*c,x*f)}}return(u-ua(.012,so(.023,u)))*c}function gs(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=jv(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=so(r,.96*ua(0,Du(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,s=t+19.78;r=so(r,Do(.849*a+.529*s,.529*a-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,s=t+2.185,i=ms(.788*a+.6157*s),d=ms(.6157*a-.788*s);r=so(r,Do(i-.882,d-.338,.112,.111),.249+Do(i,d,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=so(r,Do(e-8.956,t+8.255,.109,.105),Do(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,s=t-o.z;r=so(r,Do(a,s,.27,.75),Do(a-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Do(a-o.creel.f,s-o.creel.r,.34,.34))}return r}function D0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function ah(e,t,n,o,r){let a=e.attributes.position,s=e.attributes._height??e.attributes._height4,i=o?.tex?.image,d=o?.uniforms.uGroundBox.value,u=i?.data,A=i?.width,c=i?.height,f=t.x,m=t.z;return(h,x,p,I,b,g=0)=>{let w=gs(h,p,n,r),E=1/0;if(u&&x<.6){let R=(h-d.x)*A/d.z-1,_=(p-d.y)*c/d.w-1,M=Math.floor(R),D=Math.floor(_),T=R-M,k=_-D;if(M>=0&&M<A-1&&D>=0&&D<c-1){let F=4*(M+D*A)+3,L=F+4*A,z=u[F]+(u[F+4]-u[F])*T,H=u[L]+(u[L+4]-u[L])*T,P=8-(z+(H-z)*k)*(16/255);if(P<2.3){if(P<.044)return 0;let N=gc(h,p),G=D0(h,p),O=.075+.403*N-(.6-.36*N)*G,K=P-O;if(K<.133)return 0;w=so(w,K*(.85+.15*so(1,K/.75))),E=.22+.205*G+.54*P}else w=so(w,P)}}if(w<.035)return 0;if(w>5.84||(w-.39)*g>.68)return 32767;let v=0,l=0;for(let R=I;R<I+b;R++){let _=a.getX(R)*f,M=a.getZ(R)*m;v=ua(v,_*_+M*M),l=ua(l,s.getX(R))}let y=nh(v),B=.367*l,C=w-.022,S=y+B,Q=C<S?C/S:(C-B)/ua(1e-4,y);return E<1/0&&(l>E&&(Q=so(Q,E/l)),l*so(1,Q)<.115)||Q<.081?0:so(32767,Math.floor(Q*(32767/8)))}}var{smoothstep:da}=zt,zc=[];for(let[e,t]of[Rc,Qc,kc].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],s=t[o][0]-r,i=t[o][1]-a,d=Math.hypot(s,i);zc.push({x:r,z:a,along:n,route:e,len:d,u:s/d,v:i/d}),n+=d}}function ih(e,t){let n=t===1?1:da(e,1.14,2.4),o=t===0?da(e,13,16):t===1?da(e,14,16):da(e,10,12);return n*(1-o)}function Jv(e,t){let n=2,o,r,a;for(let c of zc){let f=e-c.x,m=t-c.z;if(Math.abs(f)>2||Math.abs(m)>2)continue;let h=f*c.u+m*c.v,x=m*c.u-f*c.v,p=Math.max(0,Math.min(h,c.len)),I=(h-p)**2+x*x;I>=n||(n=I,o=c,r=p,a=x)}if(!o)return 0;let s=o.route,i=o.along+r,d=Math.abs((a<0?-1:1)*Math.sqrt(n)-si(i,s))/ii(i,s),u=1-da(d,.22,1.13),A=da(d,.75,1.16)*(1-da(d,1.16,1.86));return ih(i,s)*(-.072*u+A*(.023+.012*Math.sin(i*4.3)))}function Xv(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,s=r.index.array,i=e.matrixWorld,d=new j(0,1,0).transformDirection(i),u=new j().setFromMatrixScale(i);if(d.y<.999)throw Error("Expected upright island");let A=new Float32Array(a.count*3),c=new Uint8Array(a.count),f=new j,m=new Map;for(let h=0;h<a.count;h++){if(f.fromBufferAttribute(a,h).applyMatrix4(i),f.y<.09&&f.y>-.04){let x=ku(n,f.x,f.y,f.z,o);x!==f.y&&(a.setY(h,a.getY(h)+(x-f.y)/u.y),f.y=x)}if(f.x>-12&&f.x<28&&f.z>-19&&f.z<16&&f.y>.14){let x=Jv(f.x,f.z)+ps(f.x,f.y,f.z,t);x!==0&&(a.setY(h,a.getY(h)+x/u.y),f.y+=x,c[h]=1)}n&&f.y<.17&&f.y>-.058&&(f.z>13&&f.z<18&&f.x>8&&f.x<14||f.z<-16&&f.z>-21&&f.x>-11&&f.x<-6)&&(c[h]=1),f.toArray(A,h*3)}a.needsUpdate=!0;for(let h=0;h<s.length;h+=3){if(!(c[s[h]]||c[s[h+1]]||c[s[h+2]]))continue;let x=3*s[h],p=3*s[h+1],I=3*s[h+2],b=A[x],g=A[x+2],w=A[p]-b,E=A[p+2]-g,v=A[I]-b,l=A[I+2]-g,y=w*l-E*v;if(Math.abs(y)<1e-7)continue;let B={i:x,j:p,l:I,x:b,z:g,u:w,v:E,a:v,b:l,det:y};for(let C=Math.floor(b+Math.min(0,w,v));C<=b+Math.max(0,w,v);C++)for(let S=Math.floor(g+Math.min(0,E,l));S<=g+Math.max(0,E,l);S++){let Q=128*C+S;m.has(Q)||m.set(Q,[]),m.get(Q).push(B)}}return(h,x)=>{for(let p of m.get(Math.floor(h)*128+Math.floor(x))||[]){let I=h-p.x,b=x-p.z,g=(I*p.b-b*p.a)/p.det,w=(b*p.u-I*p.v)/p.det;if(g>=-1e-5&&w>=-1e-5&&g+w<=1.00001){let E=A[p.i+1],v=A[p.j+1]-E,l=A[p.l+1]-E;return{y:E+g*v+w*l,sx:(v*p.b-l*p.v)/p.det,sz:(l*p.u-v*p.a)/p.det}}}}}function sh([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function $v(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function ch(e,t,n,o){let r=Xv(e,t,n,o),a=1366,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,i=[],d=[],u=[],A=[],c=[],f=new lt,m=0;function h(y,B,C,S,Q,R,_,M=!1){let D=r(y,B);if(!D||Math.abs(D.sx)+Math.abs(D.sz)>.65)return;f.set(_);let T=Math.cos(Q),k=Math.sin(Q);for(let U=0,q=1+5*(C>.12?9:6);U<q;U++)s();let F=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(B*991),19349663)|1,L=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,z=C>.12,H=z?22:C>=.049?13:7,P=z?6:C>=.049?4:2,N=i.length/3,G=++m*.618034%1,O=wc({lobes:[L()*6.28,L()*6.28,L()*6.28],deep:[.05+.09*L(),.03+.05*L(),.04*L()],lean:(L()-.5)*.5,off:[(L()-.5)*.3,(L()-.5)*.3],big:z}),K=6.28*G;M&&(D.y+=$v((U,q)=>{let[W,V,oe]=sh(O(U,q),K),te=T*C*W-k*S*oe,ae=k*C*W+T*S*oe,$=r(y+te,B+ae);return $?$.y-(D.y+D.sx*te+D.sz*ae+R*V):-1})),Ec(M?(U,q)=>sh(O(U,q),K):O,H,P,N,(U,q,W,V)=>{let oe=T*C*U-k*S*W,te=k*C*U+T*S*W,ae=D.y+D.sx*oe+D.sz*te,$=V===0?r(y+oe,B+te):null;i.push(y+oe,$?Math.min($.y,ae)-.012-.05*C:ae+R*q,B+te),d.push(f.r,f.g,f.b),A.push(M?-C:C),c.push(G,M?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(V/P)**.62)):q)},u,M?.62:1)}let x=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of zc){let B=s()*y.len,C=y.along+B,S=y.route;if(ih(C,S)<.78||s()<.25)continue;let Q=s()<.5?-1:1,R=si(C,S)+Q*ii(C,S)*(.62+s()*.51),_=y.x+y.u*B-y.v*R,M=y.z+y.v*B+y.u*R,D=Math.atan2(y.v,y.u),T=s()<.39?.122+s()*.1:.052+s()*.05;h(_,M,T*1.12,T*(.8+.26*s()),D+s()*2-1,.009+.055*T,x[Math.floor(s()*5)],!0)}let p=u.length,I=i.length/3,b=0;if(n){let C=function(S,Q,R,_,M,D){let T=Math.cos(R),k=Math.sin(R);for(let F=0;F<M;F++){let L=F?_*(.09+.49*s()**2):_,z=F?(s()-.5)*D:0,H=F?(s()-.5)*(.34+.65*L):0,P=S+T*z-k*H,N=Q+k*z+T*H,G=r(P,N);if(!G||G.y<o-.23*L||G.y>o+.04||B.some(([U,q,W])=>(P-U)**2+(N-q)**2<(.88*(L+W))**2))continue;B.push([P,N,L]);let O=.002+L*(.21+.24*s()),K=y[Math.floor(s()*y.length)];h(P,N,L,L*(.55+.33*s()),R+.9*(s()-.5),O,K)}};a=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],B=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),a=409,b=u.length;for(let S of zc){if(S.route===1)continue;let Q=S.route===0?13.6:10.2,R=ii(S.along,S.route);if(!(S.along<Q))for(let _=0;_<2;_++){let M=s()*S.len,D=_%2?1:-1,T=s()<.34,k=T?.085+.1*s():.026+.045*s(),F=si(S.along+M,S.route)+D*R*(.66+.42*s()),L=S.x+S.u*M-S.v*F,z=S.z+S.v*M+S.u*F,H=r(L,z);if(!(!H||H.y<o+.012||B.some(([P,N,G])=>(L-P)**2+(z-N)**2<(k+G)**2))){B.push([L,z,k]),h(L,z,k,k*(.55+.3*s()),s()*6,.01+.17*k,x[Math.floor(s()*5)]);for(let P=0;P<1+(T?1:0);P++){let N=6.28*s(),G=k*1.3+.22*s(),O=.01+.022*s();h(L+G*Math.cos(N),z+G*Math.sin(N),O,O*(.55+.4*s()),s()*5,.005+.3*O,x[Math.floor(s()*6)])}}}}}let g=new nt;g.setAttribute("position",new De(i,3)),g.setAttribute("color",new De(d,3)),g.setAttribute("girth",new De(A,1)),g.setAttribute("worn",new De(c,2)),g.setIndex(u),g.computeVertexNormals();let w=new Re(g,new ut({vertexColors:!0,side:at}));w.name="path_shale",w.userData.shingleTriangles=(u.length-p)/3,w.userData.landingTriangles=b?(u.length-b)/3:0;let E=u.length>p;E&&(w.userData.early=!0,w.onBeforeRender=(y,B,C)=>{let{x:S,y:Q,z:R}=C.position,_=(S-11)**2+(R-15)**2+Q*Q<36**2||(S+9)**2+(R+18)**2+Q*Q<36**2;g.setDrawRange(0,_?u.length:p)});let v=E?`
    if(gl_VertexID>=${I}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",l=w.material;return l.customProgramCacheKey=()=>"worn-path-"+I,l.onBeforeCompile=y=>{y.uniforms.uGardenBrush=ho(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${v}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Dn+`varying vec3 vWorn,vWornAt,vWornN;
`+cs+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);


      if(vWorn.z<0.){
        vec3 n_=normalize(vWornN); float to=dot(n_.xz,vec2(.866,.500))/max(length(n_.xz),.05)*smoothstep(.02,.22,length(n_.xz)), away=smoothstep(.25,-.65,to), in_=vWorn.y+mix(.03,.12,away)*(wash.r-.5);
        float seam=(1.-smoothstep(.02,mix(.07,.17,away),in_))*mix(.42,.72,away), lip=smoothstep(.05,.14,in_)*(1.-smoothstep(.16,.44,in_)), id_=vWorn.x*61.;
        float broad=wsNoise(vec3(vWornAt.xz*13.,id_)), hollow=smoothstep(.40,.74,broad*.62+wash.b*.42), grown=smoothstep(.70,.78,wsNoise(vec3(vWornAt.xz*46.,id_+4.))*.62+broad*.42);
        rock=rock*mix(vec3(1.05,.98,.88),vec3(1.14,1.02,.80),fract(vWorn.x*5.7))*(.84+.34*broad);
        rock=mix(rock,vec3(.50,.375,.225)*(.74+.52*wash.g),.30+.45*hollow*smoothstep(.1,.5,in_));
        rock=mix(rock,vec3(.335,.350,.235)*(.8+.4*wash.g),.55*grown*smoothstep(.16,.40,in_)*step(.45,fract(vWorn.x*9.1)));
        rock*=1.+lip*mix(.06,-.10,away)-.20*(1.-away)*(1.-smoothstep(.04,.16,in_)); rock=mix(rock,rock*vec3(1.08,.98,.78),(1.-smoothstep(.2,.5,in_))*(1.-away));
        rock*=mix(vec3(1.04,.99,.86),vec3(1.24,1.21,1.12),smoothstep(.16,.42,in_)); { float v=dot(rock,vec3(.2126,.7152,.0722)); rock*=(min(v,.25)+.30*max(0.,v-.25))/max(v,.01); }
        rock=mix(rock,vec3(.215,.140,.074),seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},w}function lh(e,t,n,o,r){let a=[],s=[],i=[],d=[],u=[-1,1],A=2477,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function f(m,h){let x=gc(m,h),p=D0(m,h);if(x>.46||c()+.92*x>1.13*p-.28||gs(m,h,n,o)<.63)return;let I=e(m-.18,h)-e(m+.18,h),b=e(m,h-.18)-e(m,h+.18),g=Math.atan2(b,I),w=g+.8*(c()-.5),E=Math.cos(g),v=Math.sin(g),l=.62+.25*p+.36*c(),y=new lt(6260064),B=new lt(13752944).lerp(new lt(10009956),c());for(let C=0;C<4;C++){let S=w+(C-1.5)*.69+.46*(c()-.5),Q=Math.cos(S),R=Math.sin(S),_=(c()-.5)*.11,M=.039+.043*(C%2),D=m-E*M-v*_,T=h-v*M+E*_,k=e(D,T)-.017,F=l*(.094+.097*c()),L=l*(.154+.184*c()),z=l*(.009+.007*c()),H=(.95+.2*c())*F,P=Math.min(.57,Math.sqrt(2.2*H)),N=B.clone().multiplyScalar(.85+.32*c()),G=y.clone().lerp(N,.26),O=y.clone().lerp(N,.61),K=a.length/3,U=C%2?.6:-.6,q=(W,V,oe,te,ae)=>{let $=oe+U*W*(1-ae)*.28;a.push(D+Q*W-R*$,k+V+U*oe,T+R*W+Q*$);let ee=oe<0?.89:1.06;s.push(te.r*ee,te.g*ee,te.b),i.push(D,k,T,ae*P)};for(let W of u)q(0,0,W*z*.12,y,0);for(let W of u)q(.23*L,.41*F,W*z*.89,G,.33);for(let W of u)q(.56*L,.755*F,W*z*.53,O,.66);q(L,H,0,N,1);for(let W=K;W<K+4;W+=2)d.push(W,W+2,W+1,W+1,W+2,W+3);d.push(K+4,K+6,K+5)}}if(r){let{N:m,x0:h,z0:x,cw:p,ch:I,h:b}=r,g=.0225;for(let w=0;w<m-1;w++)for(let E=0;E<m-1;E++){let v=E+m*w,l=b[v],y=b[v+1],B=b[v+m],C=h+(E+.5)*p,S=x+(w+.5)*I;l<g!=y<g&&f(C+p*(g-l)/(y-l),S),l<g!=B<g&&f(C,S+I*(g-l)/(B-l))}}return z0(a,s,i,d,t,"path_grass")}function z0(e,t,n,o,r,a,s=null){let i=new nt;i.setAttribute("position",new De(e,3)),i.setAttribute("color",new De(t,3)),i.setAttribute("baseAndT",new De(n,4)),i.setIndex(o);let d=new Float32Array(e.length);for(let c=1;c<d.length;c+=3)d[c]=1;i.setAttribute("normal",new He(d,3));let u=new ut({side:at,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near":"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${s?`      transformed=mix(transformed,base,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Re(i,u);return A.name=a,A}var{min:Fc,max:Zv,abs:vs,sin:_c,cos:Lc,sqrt:fh,PI:Ah}=Math,ex=.62;function uh(e,t){return vs(e-Gn.x)<Gn.w/2+.2&&t>0||vs(e-1.466)<1.16&&t<-7?0:t>0&&Fc(vs(e+1.921),vs(e-5.838))<.62?.55:1}function dh(e,t,n,o=!1){let r=[],a=[],s=[],i=[],d=new et().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,c=new j,f=new j,m=[new lt(6063680),new lt(10011234)],h=[new lt(7310652),new lt(11979872)],x=[new lt(9075524),new lt(15519882)];function p(l,y,B,C,S,Q,R,_,[M,D],T){let k=r.length/3,F=-S,L=C,z=.86+.28*A(),H=(G,O)=>{let K=_*G*G,U=R*O*(G<.01?.45:1),q=M.clone().lerp(D,G**1.2);r.push(l+C*K+F*U,y+Q*G*(1-.13*G*_/Q),B+S*K+L*U);let W=z*(O<0?.9:1.05)*(.78+.22*Fc(1,G*2.4));a.push(q.r*W,q.g*W,q.b*W),s.push(l,y,B,G*T)},P=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[G,O]of P)H(G,-O),H(G,O);H(1,0);let N=k+P.length*2-2;for(let G=k;G<N;G+=2)i.push(G,G+2,G+1,G+1,G+2,G+3);i.push(N,N+2,N+1)}let{x:[I,b],z:[g,w]}=yt;for(let[l,y,B,C,S,Q,R]of[[I,w,1,0,0,1,b-I],[I,g,1,0,0,-1,b-I],[I,g,0,1,-1,0,w-g],[b,g,0,1,1,0,w-g]])for(let _=-.04;_<R+.04;_+=.06+.085*A()){let M=.5+.5*_c(_*2.1+l*3+y)*Lc(_*.83+y*2+1),D=.015+.1*A()*A(),T=l+B*_+S*D,k=y+C*_+Q*D,F=uh(T,k),L=A()>.34+.8*M,z=A()<.13,H=A()<.1,P=A();if(!F)continue;c.set(T,0,k).applyMatrix4(d);let N=e(c.x,c.z)+ps(c.x,e(c.x,c.z),c.z,n)-.03,G=L?.1+.07*A():F*(.17+.28*M*(.45+.55*A())),O=o||L?3:z?4:5;for(let K=0;K<O;K++){let U=((K+.5)/O-.5)*Ah*.92+(A()-.5)*.35,q=S*Lc(U)+B*_c(U),W=Q*Lc(U)+C*_c(U);f.set(q,0,W).transformDirection(d);let V=H&&K===1,oe=G*(V?1.45:.62+.55*A())*(z?.62:1),te=V?.0045:z?.03+.014*A():.014+.013*A();p(c.x+(A()-.5)*.05*f.z,N,c.z-(A()-.5)*.05*f.x,f.x,f.z,oe,te*(o?z?.8:1.25:1),oe*(V?.22:z?.95:.34+.5*A()),V?x:P+.3*A()>.58?h:m,Fc(.42,fh(Zv(.02,oe))*.62))}}for(let[l,y,B,C,S,Q,R]of[[I,w,1,0,0,1,b-I],[I,g,1,0,0,-1,b-I],[I,g,0,1,-1,0,w-g],[b,g,0,1,1,0,w-g]]){let _=Math.round(R*(o?30:34));for(let M=0;M<_;M++){let D=-.5+(R+1)*A(),T=.1+ex*A(),k=l+B*D+S*T,F=y+C*D+Q*T,L=2*Ah*A(),z=A(),H=A(),P=A();if(!uh(k,F)||Q>0&&vs(k-Gn.x)<Gn.w/2+.4+.5*T||Q<0&&vs(k-1.466)<1.3)continue;c.set(k,0,F).applyMatrix4(d);let N=e(c.x,c.z),G=N+ps(c.x,N,c.z,n)-.03,O=(.13+.17*H)*(.7+.55*T);f.set(Lc(L),0,_c(L)),p(c.x,G,c.z,f.x,f.z,O,(.015+.014*H)*(o?1.4:1),O*(.25+.45*P),z>.55?h:m,Fc(.42,fh(O)*.62))}}let E=z0(r,a,s,i,t,"wall_grass"),v=E.geometry.index;return E.userData.lod={near:v,far:new He(new v.array.constructor(0),1),on:"near"},E}var hh=1,mh=e=>e.toArray?e.toArray():e,tx=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Hc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},ph=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],_0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function ox(e,t,n){return _0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function gh(e,t,n,o){let r=(i,d)=>Hc(tx(mh(e[d].p),mh(e[i].p))),a=r(t,n);if(o===0&&e[t].parent>=0&&_0(e,t)===n){let i=r(e[t].parent,t);a=Hc([a[0]+i[0],a[1]+i[1],a[2]+i[2]])}if(o===1&&e[n].kids.length){let i=r(n,_0(e,n));a=Hc([a[0]+i[0],a[1]+i[1],a[2]+i[2]])}let s=Hc(ph(a,Math.abs(a[1])<.95?[0,1,0]:[1,0,0]));return{t:a,u:s,w:ph(a,s)}}var vh=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Nc=`
uniform vec2 uTrunkSway, uWindDir; uniform float uTreeBase, uTreeHeight, uGTime, uWindAdv, uRock;
vec3 trunkShift(float y) {
  float height = max(uTreeHeight - .35, .5), h = clamp((y - uTreeBase - .35) / height, 0., 1.), angle = 2. * length(uTrunkSway) / height;
  if (angle <= .0001) return vec3(0.);
  float arc = angle * h, side = height * 2. * sin(arc * .5) * sin(arc * .5) / angle; vec2 d = normalize(uTrunkSway);
  return vec3(d.x * side, height * (sin(arc) / angle - h), d.y * side);
}
float gHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float gNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(gHash(i), gHash(i + vec2(1., 0.)), f.x), mix(gHash(i + vec2(0., 1.)), gHash(i + vec2(1., 1.)), f.x), f.y); }
float gustAt(vec2 xz) { float p = dot(xz, uWindDir) - uWindAdv, q = -xz.x * uWindDir.y + xz.y * uWindDir.x;
  return .45 + gNoise(vec2(p * .040, q * .10)) + .35 * (gNoise(vec2(p * .17 + 7.3, q * .24 - 3.1)) - .5); }
vec3 rockAbout(vec3 rel, vec3 pivot, float ph) {
  float a = .045 * uRock * gustAt(pivot.xz) * (.55 + .45 * sin(uGTime * (1.5 + 1.2 * ph) + ph * 40.));
  a *= inversesqrt(1. + a * a / (.22 * .22));
  vec3 ax = vec3(-uWindDir.y, 0., uWindDir.x);
  rel = rel * cos(a) + cross(ax, rel) * sin(a) + ax * dot(ax, rel) * (1. - cos(a));
  float tw = .6 * a * sin(uGTime * (2.3 + 1.7 * ph) + ph * 17.), c = cos(tw), s = sin(tw);
  rel.xz = vec2(c * rel.x - s * rel.z, s * rel.x + c * rel.z);
  return rel;
}`;function xh({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:r,sun:a,shadow:s,shadowFrag:i,tree:d,time:u,paint:A,trunk:c,wind:f,sceneSun:m,sceneLive:h}){let{nodes:x,L:p}=e,I=new j(0,1,0),b=a.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),g=(se,pe)=>{let re=se.clone().normalize(),le=new j().crossVectors(Math.abs(re.y)<.95?I:new j(1,0,0),re).normalize(),ge=new j().crossVectors(re,le),Qe=new Map,Te=Fe=>Math.floor(Fe.dot(le)/pe)*4096+Math.floor(Fe.dot(ge)/pe);for(let Fe of p){let ne=Te(Fe.c),xe=Fe.c.dot(re),ue=Qe.get(ne);(ue===void 0||xe>ue)&&Qe.set(ne,xe)}return Fe=>{let ne=0,xe=0,ue=Math.floor(Fe.dot(le)/pe),Me=Math.floor(Fe.dot(ge)/pe);for(let Y=-1;Y<=1;Y++)for(let fe=-1;fe<=1;fe++){let Ce=Qe.get((ue+Y)*4096+Me+fe);if(Ce!==void 0){let _e=Y||fe?.5:1;ne+=Ce*_e,xe+=_e}}return xe?Math.max(0,ne/xe-Fe.dot(re)):0}},w=g(b,.35),E=g(new j(.1,1,.05),.45),v=r.map(se=>({c:new j(...se.c),r:new j(...se.r)})),l=se=>{let pe=-1e9,re=I.clone();for(let le of v){let ge=se.clone().sub(le.c).divide(le.r),Qe=1-ge.length();Qe>pe&&(pe=Qe,re=ge.divide(le.r).normalize())}return re},y=se=>Object.assign(se.uniforms,{uSunG:{value:b},uTrunkSway:d.uTrunk,uTreeBase:d.uBase,uTreeHeight:d.uHeight,uGTime:u,uWindDir:{value:f.dir},uWindAdv:{get value(){return f.adv}},uRock:d.uFlutter,uPaintV:{value:A.tex},uPaintBox:{value:A.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),B=[],C=[],S=[],Q=[],R=[],_=[],M=[],D=[],T=[];p.forEach((se,pe)=>{let re=new j().crossVectors(se.n,se.t).normalize(),le=se.s*.4,ge=se.s*.55,Qe=Math.exp(-.5*w(se.c)),Te=Math.exp(-.42*E(se.c)),Fe=l(se.c),ne=x[se.k].p,xe=vh(se.k),ue=se.cell%4/4,Me=(se.cell/4|0)/4,Y=.01,fe=pe*4;for(let[Ce,_e,ke,tt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])B.push(se.c.x+re.x*Ce*le+se.t.x*_e*ge,se.c.y+re.y*Ce*le+se.t.y*_e*ge,se.c.z+re.z*Ce*le+se.t.z*_e*ge),C.push(ue+Y+ke*(.25-2*Y),Me+Y+(1-tt)*(.25-2*Y)),S.push(Qe,Te),Q.push(se.c.x,se.c.y,se.c.z),R.push(se.seed),_.push(se.n.x,se.n.y,se.n.z),M.push(Fe.x,Fe.y,Fe.z),D.push(ne.x,ne.y,ne.z,xe);T.push(fe,fe+1,fe+2,fe,fe+2,fe+3)});let k=new nt;k.setAttribute("position",new De(B,3)),k.setAttribute("uv",new De(C,2)),k.setAttribute("aLight",new De(S,2)),k.setAttribute("aLeaf",new De(Q,3)),k.setAttribute("aSeed",new De(R,1)),k.setAttribute("aLeafN",new De(_,3)),k.setAttribute("aHull",new De(M,3)),k.setAttribute("aClus",new De(D,4)),k.setIndex(T),k.computeBoundingSphere();let F=new ut({map:t,alphaTest:.5,side:at});F.onBeforeCompile=se=>{y(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Nc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y);
        vec3 V = normalize(cameraPosition - aLeaf);
        float face = mix(abs(dot(normalize(aLeafN), uSunG)), clamp(dot(aHull, uSunG) * .5 + .5, 0., 1.), .75);
        vLit = aLight.x * (.30 + .70 * face);
        vSky = aLight.y * (.55 + .45 * max(aHull.y, 0.));
        vGlow = aLight.x * pow(max(dot(-V, uSunG), 0.), 3.);
        vUnder = smoothstep(.15, .85, -V.y) * (1. - smoothstep(25., 60., distance(cameraPosition, aLeaf)));
        vSeed = aSeed;
        vClus = fract(sin(aClus.w * 91.37 + aClus.x * 3.1) * 437.58);
        vFar = smoothstep(18., 60., distance(cameraPosition, aLeaf));
        vPaint = texture2D(uPaintV, clamp((aLeaf.xy - uPaintBox.xy) * uPaintBox.zw, 0., 1.)).r;
        vPW = smoothstep(.35, .9, abs(normalize(cameraPosition.xz - aLeaf.xz).y)) * smoothstep(40., 90., distance(cameraPosition, aLeaf));
        vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
`+i+se.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
      float brush = clamp(dot(diffuseColor.rgb, vec3(.2126,.7152,.0722)) / .21, .70, 1.18);
      float L = .85 * vLit * mix(1., meadowShadow(), .15) + .36 * vSky + .10 * (vSeed - .5);
      L = mix(L, 1.28 * (vPaint - .12), .80 * vPW);



      L += vFar * (.36 * (vClus - .5) + .14 * (vSeed - .5));
      float lit = smoothstep(.18, .56, L);
      vec3 shadeCol = vec3(.030, .050, .038), midCol = vec3(.105, .132, .037), litCol = vec3(.47, .49, .080);
      vec3 col = lit < .5 ? mix(shadeCol, midCol, lit * 2.) : mix(midCol, litCol, (lit - .5) * 2.);
      col = mix(col, vec3(.075, .100, .118), .35 * vSky * (1. - lit));
      col *= brush * (.92 + .16 * vSeed);
      col += vec3(.36, .40, .06) * .55 * vGlow * brush;
      col = mix(col, vec3(.20, .27, .07) * brush, .75 * vUnder * (.60 + .40 * vSky) * (1. - lit));
      outgoingLight = col;
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let L=new Re(k,F);L.name="GrownLeaves",L.castShadow=!0,L.renderOrder=1;let z=(se,pe)=>{let re=new jr({depthPacking:Yr});return re.onBeforeCompile=le=>{y(le),le.vertexShader=se(le.vertexShader)},re.customProgramCacheKey=()=>pe,re};L.customDepthMaterial=z(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Nc}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let H=[],P=[],N=[],G=[],O=[],K=[],U=[],q=[],W=new Float32Array(x.length);for(let se=1;se<x.length;se++)W[se]=W[x[se].parent]+x[se].p.distanceTo(x[x[se].parent].p);let V=c.uv.v0+c.uv.dv*(x[0].p.y-c.cutY),oe=c.uv.dv,te=c.uv.u0+.5,ae=new Int32Array(x.length).fill(-1);for(let se=e.hangFrom;se<x.length;se++){let pe=se;for(;pe>=e.hangFrom;)pe=x[pe].parent;ae[se]=pe}let $=(se,pe)=>[Math.exp(-.5*w(se)),Math.exp(-.42*E(se)),pe],ee=(se,pe,re,le,ge,Qe,Te)=>{let[Fe,ne]=$(se,re);for(let xe=0;xe<=le;xe++){let ue=xe/le*Math.PI*2,Me=[0,1,2].map(Y=>pe.u[Y]*Math.cos(ue)+pe.w[Y]*Math.sin(ue));Te.push(H.length/3),H.push(se.x+Me[0]*re,se.y+Me[1]*re,se.z+Me[2]*re),P.push(...Me),N.push(te+hh*xe/le,ge),G.push(te+hh*xe/le,ge),O.push(0),K.push(Fe,ne,re),U.push(...Qe)}};for(let se=1;se<x.length;se++){let pe=x[se],re=pe.parent,le=x[re];if(pe.p.distanceTo(le.p)<1e-4)continue;let ge=ox(x,re,se),Qe=Math.max(ge,pe.r),Te=Qe>.15?16:Qe>.08?12:Qe>.03?6:4,Fe=[],ne=[],xe=ae[se]>=0?[x[ae[se]].p.x,x[ae[se]].p.y,x[ae[se]].p.z,vh(ae[se])]:[0,0,0,0];ee(le.p,gh(x,re,se,0),ge,Te,V+oe*W[re],xe,Fe),ee(pe.p,gh(x,re,se,1),pe.kids.length?pe.r:pe.r*.12,Te,V+oe*W[se],xe,ne);for(let ue=0;ue<Te;ue++)q.push(Fe[ue],ne[ue],Fe[ue+1],Fe[ue+1],ne[ue],ne[ue+1])}let Z=e.junction,de=H.length/3;if(Z){let se=new j;for(let pe=0;pe<Z.count;pe++){se.fromArray(Z.P,pe*3);let[re,le]=$(se,.25);H.push(Z.P[pe*3],Z.P[pe*3+1],Z.P[pe*3+2]),P.push(Z.N[pe*3],Z.N[pe*3+1],Z.N[pe*3+2]),N.push(Z.UV[pe*2],Z.UV[pe*2+1]),G.push(Z.UV2[pe*2],Z.UV2[pe*2+1]),O.push(Z.W[pe]),K.push(re,le,.25),U.push(0,0,0,0)}for(let pe of Z.I)q.push(de+pe)}let Ae=new nt;Ae.setAttribute("position",new De(H,3)),Ae.setAttribute("normal",new De(P,3)),Ae.setAttribute("uv",new De(N,2)),Ae.setAttribute("aUv2",new De(G,2)),Ae.setAttribute("aBlend",new De(O,1)),Ae.setAttribute("aLight",new De(K,3)),Ae.setAttribute("aRock",new De(U,4)),Ae.setIndex(q),Ae.computeBoundingSphere();let ie=new ut({map:n||Object.assign(new Ro(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});ie.onBeforeCompile=se=>{y(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:h,uForkY:{value:x[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Nc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+i+se.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},ie.customProgramCacheKey=()=>"grown-bark-2";let ve=new Re(Ae,ie);ve.name="GrownBark",ve.castShadow=!0,ve.customDepthMaterial=z(se=>`attribute vec4 aRock;
${Nc}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let me=new Qo(.27,.42,1,10,1,!0),[Se,Ie]=[new j(...c.base),x[0].p],Be=new Re(me,new ut({colorWrite:!1,depthWrite:!1}));Be.position.copy(Se).lerp(Ie,.5),Be.scale.set(1,Se.distanceTo(Ie),1),Be.quaternion.setFromUnitVectors(I,Ie.clone().sub(Se).normalize()),Be.castShadow=!0,Be.name="GrownTrunkShadow";for(let se of[ve,L,Be])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${x.length} nodes (${x.length-e.hangFrom} hanging), ${p.length} leaves, ${q.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[ve,L,Be]}var nx=843534932,rx=80,ax=20,sx=18,ix=18;function yh(e){let t=new DataView(e);if(t.getUint32(0,!0)!==nx)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),r=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),a=m=>t.getFloat32(40+m*4,!0),s=t.getUint32(32,!0),i=t.getUint32(36,!0),d={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:a(0),v0:a(1),dv:a(2)},treeBox:[[a(3),a(4),a(5)],[a(6),a(7),a(8)]],nodes:[],L:[],junction:null},{nodes:u,L:A}=d,c=rx;for(let m=0;m<n;m++,c+=ax){let h={p:new j(t.getFloat32(c,!0),t.getFloat32(c+4,!0),t.getFloat32(c+8,!0)),r:t.getFloat32(c+12,!0),parent:t.getInt32(c+16,!0),kids:[]};u.push(h),h.parent>=0&&u[h.parent].kids.push(m)}let f=m=>t.getInt8(c+m)/127;for(let m=0;m<o;m++,c+=sx)A.push({c:new j(r[0]+t.getInt16(c,!0)/1e3,r[1]+t.getInt16(c+2,!0)/1e3,r[2]+t.getInt16(c+4,!0)/1e3),n:new j(f(6),f(7),f(8)).normalize(),t:new j(f(9),f(10),f(11)).normalize(),s:.1+t.getUint8(c+12)/255*.4,cell:t.getUint8(c+13),seed:t.getUint8(c+14)/255,k:t.getUint16(c+16,!0)});if(s){let m=d.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(i)};for(let h=0;h<s;h++,c+=ix){for(let x=0;x<3;x++)m.P[h*3+x]=r[x]+t.getInt16(c+x*2,!0)/1e3,m.N[h*3+x]=t.getInt8(c+6+x)/127;m.W[h]=t.getUint8(c+9)/255;for(let x=0;x<2;x++)m.UV[h*2+x]=t.getInt16(c+10+x*2,!0)/2048,m.UV2[h*2+x]=t.getInt16(c+14+x*2,!0)/2048}for(let h=0;h<i;h++,c+=2)m.I[h]=t.getUint16(c,!0)}return d.origin=r,d}var ha={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var wh=`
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
`;var lx=ao.has("house"),Eh={front:4.24,rear:4.28};function bh(e,t,n,o,r,a,s){let i=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:i(n.lit_srgb)},uFrontLit:{value:i(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:i(n.shade_srgb)},uRearShade:{value:i(n.rear_shade_srgb)},uPlasterMedian:{value:i(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:i([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:zn.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:gn.rect,uHwOpenSpan:gn.span,uHwOpenNo:gn.no,uHwOpenKind:gn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+$i+Yi+Aa+Ld+fs+wh+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Fd}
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
      ${lx?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${Eh.rear},${Eh.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var fx={z:.958,top:4.55},Ax={z:.99,top:4.538};function Bh({v:e,tri:t,rod:n,grain:o,mark:r}){let a=$n[0],s=(a.x[0]+a.x[1])/2,i=9794382,d=7096885,u=5850422,A=12161886,c=(p,I,b,g,w)=>{t(p,I,b,w),t(p,b,g,w)};function f(p,I,b,g,w,E,v,l,y,B,C=!1){let S=_=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,D])=>{let T=M*w/2,k=D*E/2,F=p(I+T,b+k,g+_);return F.uv=C?[k+b,T+I+_,.8]:[T+I,k+b+_,.8],F}),Q=S(0),R=S(v);o(_=>_.uv),c(...R,l),c(...Q.slice().reverse(),y);for(let _=0;_<4;_++){let M=(_+1)%4;c(Q[_],Q[M],R[M],R[_],_===2?B:y)}o(null)}function m(p,I){let b=-6.91+.558*I,g=4.218,w=.683*I,E=(Q,R=0)=>{let _=.043-R;return[p(b-_,g+R,Q),p(b+_,g+R,Q),p(b+_,g+.144,Q),p(b-_,g+.144,Q)]},v=E(.01),l=E(.244),y=E(.25,.005);for(let Q of[0,1,3]){let R=(Q+1)%4;o(_=>[_.z+w,(Q?_.y:_.x)+.59*w,.8]),c(v[Q],v[R],l[R],l[Q],d),c(l[Q],l[R],y[R],y[Q],i)}let B=.33*Math.sin(I*2.64);o(Q=>{let R=Q.x-s-b,_=R/.038+B;return[w+1.6*R,.37*w+.87*(Q.y-g)-.016*_*_,.9]});let C=y[0],S=y[3];for(let Q=1;Q<=4;Q++){let R=y[0].clone().lerp(y[1],Q/4),_=y[3].clone().lerp(y[2],Q/4);c(C,R,_,S,i),C=R,S=_}o(null)}function h(){let p=(v,l,y)=>e(s+v,l,a.hinge[1]+y),b={x:s+-1.11,z:a.hinge[1]+.235,plate:r()};f(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),b.arm=r(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,A);let g=(v,l,y)=>p(-1.11+y*Math.cos(v*Math.PI/3),l,.235+y*Math.sin(v*Math.PI/3)),w=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function E(v,l){for(let y=v;y<l;y++){let[B,C]=w[y],[S,Q]=w[y+1];for(let R=0;R<6;R++)c(g(R,B,C),g(R,S,Q),g(R+1,S,Q),g(R+1,B,C),[u,A,R%2?16764800:16770722,u,7823428,A][y])}}b.hood=r(),E(3,6),b.glass=r(),E(2,3),b.cage=r();for(let v=0;v<6;v++)n(g(v,1.33,.095),g(v,1.556,.122),.007,u);b.foot=r(),E(0,2),b.end=r();for(let v=0;v<23;v++)m(p,v);return x(e,fx),b}function x(p,{z:I,top:b}){let g=-5.355,w=0;for(;g<8.285;){let E=Math.min(.36+.13*(.5+.5*Math.sin(w*2.39)),8.285-g),v=b+.006*Math.sin(w*1.73),l=.004*Math.sin(w*3.1+.6);f(p,g+E/2,(v+b-.08)/2,I-.03+l,E+.001,v-b+.08,.03,[10324588,10982517,9732452][w%3],8219731,11574396),g+=E,w++}f(p,1.465,b-.041,I-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>x((p,I,b)=>e(2.93-p,I,-7.025-b),Ax)}}function Ih(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var fr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},xs={v:.508,height:.056,run:.42};function Ch(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let i=0;i<o.count;i+=3){let d=[o.getX(i),o.getX(i+1),o.getX(i+2)],u=d.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);d.forEach(A=>(u?r:a).add(A))}let s=0;for(let i of r)if(!a.has(i)){let d=t.getX(i),u=t.getY(i),A=t.getZ(i),c=u+.8167*Math.abs(A+3.5125)-8.057,f=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(i,A*xs.run,xs.v+xs.height*Math.min(1,Math.max(0,f>.9?.5+c*3.2:f*.5))),s++}return{count:s,shared:r.size-s}}function Sh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=f=>{let m=t.getX(f),h=t.getY(f),x=t.getZ(f);return(m<fr.x[0]||m>fr.x[1])&&h>fr.y[0]&&h<fr.y[1]&&x>fr.z[0]&&x<fr.z[1]},a=f=>t.getX(f)>7.89&&t.getY(f)>.004&&t.getY(f)<.09&&t.getZ(f)>-5.85&&t.getZ(f)<-4.57,s=f=>t.getX(f)>7.88&&t.getX(f)<7.915&&t.getZ(f)>.705&&t.getZ(f)<.74&&t.getY(f)>3.9&&t.getY(f)<4.74,i=new Set,d=new Set,u=0,A=0;for(let f=0;f<o.count;f+=3){let m=[o.getX(f),o.getX(f+1),o.getX(f+2)];if(m.every(a)){for(let x=1;x<3;x++)o.setX(f+x,m[0]);u++}if(m.every(s)){for(let x=1;x<3;x++)o.setX(f+x,m[0]);A++}let h=m.every(r)?i:d;m.forEach(x=>h.add(x))}let c=0;for(let f of i)if(!d.has(f)){let m=t.getX(f),h=t.getY(f),x=t.getZ(f);n.setXY(f,(m+x)*xs.run,xs.v+xs.height*(h-fr.y[0])/(fr.y[1]-fr.y[0])),c++}return{count:c,shared:i.size-c,planks:u,ribbons:A}}function Mh(e,t,n,o,r,a=[]){let s=(v,l,y)=>new e.Vector3(v,l,y),i=[],d=[],u=[],A=[],c=null,f,m=null;function h(v,l,y,B){let C=new e.Color(B),S=i.length/3;m?.all&&m.push(S,S+1,S+2);for(let Q of[v,l,y]){Q.formNormal&&A.push([i.length/3,Q.formNormal]),i.push(Q.x,Q.y,Q.z);let R=Q.formTint||C;d.push(R.r,R.g,R.b),c?u.push(...c(Q)):u.push(0,0,0)}}function x(v,l,y,B){let C=l.clone().sub(v).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?s(0,0,1):s(0,1,0)).normalize(),Q=C.clone().cross(S),R=_=>S.clone().multiplyScalar(y*Math.cos(_*Math.PI/3)).addScaledVector(Q,y*Math.sin(_*Math.PI/3));for(let _=0;_<6;_++){let M=R(_),D=R(_+1),T=v.clone().add(M),k=l.clone().add(M),F=v.clone().add(D),L=l.clone().add(D);h(T,F,k,B),h(F,L,k,B),h(l,k,L,B)}}function p(v,l){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(i,3)),y.setAttribute("color",new e.Float32BufferAttribute(d,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,Q]of A)y.attributes.normal.setXYZ(S,Q.x,Q.y,Q.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(v===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=S=>{S.uniforms.uTimber=tn(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=on+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${f?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),v!==r&&(B.userData.glints=!0),n(B),v===r&&f&&Sc(B,f,!0),v!==r){let S=B.onBeforeCompile,Q=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(R,_)=>{S(R,_),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 toEye=cameraPosition-vSceneWorld;
          float nearMetal=1.-smoothstep(3.8,13.,length(toEye));
          vec3 look=normalize(toEye), metalNormal=normalize(vSceneNormal);
          if(dot(look,metalNormal)<0.)metalNormal=-metalNormal;
          vec3 ray=reflect(-look,metalNormal);
          float polish=smoothstep(.058,.158,vColor.g);
          float sky=smoothstep(.16,.43,ray.y);
          float band=1.-smoothstep(.033,.203,abs(ray.y-.48-.08*ray.x));
          float rim=pow(1.-clamp(dot(metalNormal,look),0.,1.),3.);
          float warm=pow(max(.0,dot(ray,normalize(vec3(.85,.54,.43)))),24.);
          float catchLight=(.245*band+.45*warm+.156*rim)*(.42+.58*sceneVisibility);
          outgoingLight*=1.+nearMetal*(.34*sky-.12);
          outgoingLight+=nearMetal*mix(.13,1.,polish)*(
             vec3(1.,.715,.356)*catchLight+vec3(.048,.044,.044)*sky);
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>Q()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=l,C.userData.doorHardware=v!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,v.add(C),m&&(C.userData.broad=m),m=null,i.length=d.length=u.length=0,C}for(let[v,l]of[o,t].entries()){if(!l)continue;let y=$n[v],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];m=[];let S=(Q,R,_)=>s(y.x[0]+B*Q,y.y[1]-C*R,_);for(let Q of[!1,!0]){let L=function(P,N){let G,O=[];P.forEach(([U,q,W,V,oe],te)=>{let ae=P[Math.max(0,te-1)],$=P[Math.min(P.length-1,te+1)],ee=Math.atan2(ae[0]-$[0],$[2]-ae[2]),Z=s($[0]-ae[0],$[1]-ae[1],R*($[2]-ae[2])),de=($[3]-ae[3])/Math.max(1e-4,Z.length());Z.normalize();let Ae=[],ie=Q?12947025:12883546;function ve(me){let Se=Math.max(0,Math.cos(me-1.07));return new e.Color(ie).multiplyScalar(oe*(.6+.31*Math.sin(me)+.66*Se**16+.26*Math.cos(3*me+.5)**8))}for(let me=0;me<N;me++){let Se=me*2*Math.PI/N,Ie=V*Math.cos(Se),Be=V*Math.sin(Se),se=s(k.x+U+Ie*Math.cos(ee),k.y+q+Be,_+R*(W+Ie*Math.sin(ee)));if(te>=9){let pe=s(Math.cos(Se)*Math.cos(ee),Math.sin(Se),R*Math.cos(Se)*Math.sin(ee));se.formNormal=pe.addScaledVector(Z,-pe.dot(Z)-de).normalize(),se.formTint=ve(Se)}Ae.push(se)}if(O.push([]),G)for(let me=0;me<N;me++){let Se=i.length/3;te===1&&(O[0][me]=Se),O[te][me]=Se+1;let Ie=(me+1)%N,Be=te>9?ie:ve((me+.5)*2*Math.PI/N);V>0&&h(G[me],Ae[me],Ae[Ie],Be),h(G[me],Ae[Ie],G[Ie],Be)}G=Ae});let K=[1,9,13,15,17,20,P.length-1];for(let U=1;U<K.length;U++)for(let q=0;q<N;q+=6){let W=O[K[U-1]],V=O[K[U]],oe=(q+6)%N;m.push(W[q],V[q],V[oe],W[q],V[oe],W[oe])}},R=Q?-y.side:y.side,_=Q?y.inner:y.hinge[1],M=(P,N,G)=>S(P,N,_+R*G),D=Q?9856308:10975296,T=Q?4599331:6899249,k=M(.823,.454,0),F=(P,N,G)=>{let[O,K]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return s(k.x+O*(.023-N),k.y+K*(.074-N)-.009,_+R*G)};m.all=!0;for(let P=0;P<8;P++){let N=F(P,0,.001),G=F(P+1,0,.001),O=F(P,.003,.005),K=F(P+1,.003,.005);h(N,G,O,D),h(O,G,K,P<3?T:D),h(O,K,M(.823,.454,.005),T)}m.all=!1,L([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/C,.454+.069/C])x(M(.823,P,0),M(.823,P,.008),.005,D),x(M(.82,P-6e-4,.0082),M(.826,P+6e-4,.0082),72e-5,T);let z=.454+.044/C;x(M(.823,z,.005),M(.823,z,.006),.0058,2431252),h(M(.823,z,.006),M(.818,z+.007,.006),M(.828,z+.007,.006),2431252),m.all=!0;let H=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let P=0;P<4;P++)x(H[P],H[(P+1)%4],.008,P<2?T:D);m.all=!1}m.all=!0;for(let Q of[.17,.83]){let R=(M,D,T)=>S(M,Q+D/C,y.hinge[1]+y.side*T),_=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<_.length;M++){let D=_[M],T=_[(M+1)%_.length];h(R(.063,0,.017),R(...D,.014),R(...T,.014),M<4?6047028:5455405),h(R(...D,0),R(...T,0),R(...T,.014),3155234),h(R(...D,0),R(...T,.014),R(...D,.014),M<4?9729101:3155234)}m.all=!1;for(let M of[.061,.137,.25]){x(R(M,0,.014),R(M,0,.019),.011,5322530),x(R(M,0,.019),R(M,0,.023),.009,11700563),x(R(M,0,.023),R(M,0,.024),.0068,14858102);let D=.0028*Math.sin(38*M);x(R(M-.004,-D,.0241),R(M+.004,D,.0241),96e-5,5255716)}m.all=!0,x(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}p(l,y.id+"_lever")}let I=v=>{let l=v.geometry.boundingBox;return l.max.x-l.min.x<l.max.z-l.min.z?"gable":l.min.z>-3.52?"front":"rear"},b=0;function g(v,l,y,{door:B,pair:C,wall:S,underEave:Q,sunk:R=0}){let _=l/2,M=y/2,D=B?.092:.066,T=[4601385,11045210,7760717,11835493,5589042];function k(H,P,N,G,O,K,U,q=T){let W=O/2,V=Math.min(.011,W*.42),oe=[[-W,K],[-W,U-V],[-W+V,U],[W-V,U],[W,U-V],[W,K]],te=++b*.381;function ae(Z){return oe.map(([de,Ae])=>{let ie=H?v(P+de,N+Z,Ae):v(P+Z,N+de,Ae);return ie.boardUV=[Z+te,de+Ae*.46+te*.37,1],ie})}let $=ae((H?-1:1)*G/2),ee=ae((H?1:-1)*G/2);c=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)h($[Z],$[Z+1],ee[Z],q[Z]),h(ee[Z],$[Z+1],ee[Z+1],q[Z]),Z>0&&Z<5&&(h($[0],$[Z],$[Z+1],6047541),h(ee[0],ee[Z],ee[Z+1],7559744));c=null}let F=[3615524,7821113,5325358,8874305,4272676],L=_+(B?.006:-.025),z=2*(L+D);for(let H of[-1,1]){let P=H*(L+D/2);k(!0,P,0,y,D,-.028,.053-R),k(!0,H*(L+.008),0,y,.016,.049,.067,F);for(let N of[M-.072,.082-M])x(v(P,N,.05),v(P,N,.058),.007,5193004)}if(Q)S==="front"?(k(!1,0,M+.028,z,.056,-.026,.065),b+=2,k(!1,0,M+.064,z+.056,.022,.008,.094,F)):(b+=3,k(!1,0,M+.069,z+.104,.022,.008,.118,F));else{if(k(!1,0,M+.031,z,.062,-.026,.064),k(!1,0,M+.069,z+.044,.018,-.019,.077,F),k(!1,0,M+.095,z+.106,.034,-.025,B?.16:.108),C&&k(!0,0,0,y,.082,-.012,.063),B||C)return;k(!1,0,M+.117,z+.119,.013,.008,.116,F)}for(let H of[-M*.685,M*.67]){let P=L-.011;x(v(P,H-.042,.071),v(P,H+.042,.071),.012,5784622),x(v(P,H+.028,.071),v(P,H+.043,.071),.013,12095838)}if(S==="front"){k(!1,0,-M-.026,z,.055,-.026,.053);return}k(!1,0,-M-.063,z-.071,.072,-.032,.054,F),k(!1,0,-M-.015,z+.102,.049,-.036,.157),k(!1,0,-M-.047,z+.067,.017,.021,.135,F);for(let H of[-1,1]){let P=H*(_-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=U=>N.map(([q,W])=>v(P+U*.025,q-M,W)),O=G(-1),K=G(1);for(let U=1;U<O.length;U++)h(O[U-1],K[U-1],O[U],5323305),h(K[U],K[U-1],O[U],6769974),U>1&&(h(O[0],O[U-1],O[U],5654063),h(K[0],K[U-1],K[U],8480330))}}let w=Bh({v:s,tri:h,rod:x,grain:v=>{c=v},mark:()=>i.length/3}),E={};for(let v of[...a].sort((l,y)=>I(l).localeCompare(I(y)))){let T=function(F,L,z,H,P){let N=z*.5,G=[[-H,-.003],[-H,P-.005],[-H*.65,P],[H*.65,P],[H,P-.005],[H,-.003]],O=G.map(([q,W])=>F?D(L+q,-N,W):D(-N,L+q,W)),K=G.map(([q,W])=>F?D(L+q,N,W):D(N,L+q,W)),U=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)h(O[q],O[q+1],K[q],U[q]),h(K[q],O[q+1],K[q+1],U[q])},l=I(v),y=E[l]??={start:i.length/3,count:0};if(!y.count&&(l==="front"&&o||l==="rear"&&t)){l==="front"?f=w.porch():w.rear();let F=$n[l==="front"?0:1];g((L,z,H)=>s((F.x[0]+F.x[1])/2+F.side*L,(F.y[0]+F.y[1])/2+z,F.hinge[1]+F.side*H),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:l==="rear"?.035:0})}let B=v.geometry.boundingBox,C=B.getCenter(s()),S=B.getSize(s()),Q=S.z>S.x,R=Q?s(Math.sign(C.x-1.47),0,0):s(0,0,Math.sign(C.z+3.52)),_=s(0,1,0).cross(R),M=Math.max(S.x,S.z),D=(F,L,z)=>C.clone().addScaledVector(_,F).addScaledVector(R,z).setY(C.y+L);x(D(-.038,.005,.036),D(.022,.005,.036),.009,6705206),x(D(.018,.005,.036),D(.03,.028,.04),.01,11962696),T(!0,0,.94*S.y,.016*M,.026),T(!1,0,.91*M,.009*S.y,.02);for(let F of[-1,1])T(!0,F*.452*M,.94*S.y,.012*M,.022),T(!1,F*.462*S.y,.92*M,.008*S.y,.023);l==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&g((F,L,z)=>D(F-M*.5,L,z),2*M,S.y,{pair:!0}):g(D,M,S.y,{wall:l,underEave:!Q&&C.y>2.4}),y.count=i.length/3-y.start}i.length&&(p(r,"window_beads").userData.sashRanges=E)}var{sin:fi,cos:L0,PI:ux,hypot:kh,abs:Rh,min:dx,max:Th,floor:Pc}=Math,ys=2*ux,ws=[10,-1],Gc={near:320,far:520,last:46},hx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Qh=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],mx=[28,14,7],px=(e,t,n)=>{let o=dx(1,Th(0,(n-e)/(t-e)));return o*o*(3-2*o)};function gx(e,t){if(hx.some(([r,a,s])=>kh(e-r,t-a)<s))return 0;let n=e-pt.centre[0],o=t-pt.centre[1];return Rh(n*pt.axis[0]+o*pt.axis[1])<3.4&&Rh(o*pt.axis[0]-n*pt.axis[1])<.95?0:px(-.42,.55,.62*fi(.41*e+.57*t+1.1)+.38*fi(1.13*t-.74*e+2.3))}function Dh(e,t,n=()=>!1,o=!1,r=()=>!1){let a=4580,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,i=[],d=[],u=[],A=[],c=[],f=new Map,m=new lt,h=(l,y)=>Pc(l)*512+Pc(y),x=(l,y,B)=>{for(let C=-1;C<=1;C++)for(let S=-1;S<=1;S++)for(let[Q,R,_]of f.get(h(l+C,y+S))||[])if(kh(l-Q,y-R)<.86*(B+_))return!0;return!1},p=0,I=0,b=0;function g(l,y,B){let C=e(l,y);if(C==null||C<t-.055-.3*B||C>t+.075||n(l,y,B)||x(l,y,B))return!1;let S=h(l,y);f.has(S)||f.set(S,[]),f.get(S).push([l,y,B]);let Q=B>.14,R=mx[Q?0:B>.045?1:2]-(o&&B>.045?Q?6:2:0),_=Q?o?6:9:B>.045?3:2,M=s()*ys,D=.6+.34*s(),T=B*(Q?.36+.3*s():.34+.3*s()),k=[s()*ys,s()*ys,s()*ys],F=[.04+.08*s(),.03+.05*s(),.05*s()],L=(s()-.5)*.7,z=[(s()-.5)*.34,(s()-.5)*.34],H=L0(M),P=fi(M),N=i.length/3,G=m.set(Qh[Pc(s()*Qh.length)]).multiplyScalar(.82+.3*s()).toArray(),O=(p+b)*.618034%1;return r(l,y,B)?(b++,!0):(Ec(wc({lobes:k,deep:F,lean:L,off:z,big:Q}),R,_,N,(K,U,q)=>{let W=B*K,V=B*D*q;i.push(l+H*W-P*V,C+T*U,y+P*W+H*V),d.push(...G),u.push(B),A.push(O,U)},c,Q?1:.9),p++,B>.14&&I++,!0)}let w=null;for(let l=0;l<ys;){let y=L0(l),B=fi(l),C=w===null?12:Th(12,w-3),S=C;for(;S<60;){let F=e(ws[0]+y*S,ws[1]+B*S);if(F==null||F<t)break;C=S,S+=.4}if(S>=60){l+=.02,w=null;continue}for(let F=0;F<7;F++){let L=(C+S)/2,z=e(ws[0]+y*L,ws[1]+B*L);z!=null&&z>=t?C=L:S=L}w=C;let Q=ws[0]+y*C,R=ws[1]+B*C,_=gx(Q,R),M=.3+.34*s();if(l+=M/C,s()>.72*_)continue;let D=(F,L)=>[Q-B*F+y*L,R+y*F+B*L],T=s();if(_>.3&&T<.12){let F=.15+.19*s()**1.5,L=D(0,.1+.55*s());if(g(...L,F))for(let z=0;z<3;z++){let H=s()*ys,P=.03+.07*s()**2;g(L[0]+L0(H)*(F+P)*1.02,L[1]+fi(H)*(F+P)*1.02,P)}}let k=Pc((o?.5:1)*(1+3.4*_));for(let F=0;F<k;F++)g(...D((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let E=new nt;for(let[l,y,B]of[["position",i,3],["color",d,3],["girth",u,1],["worn",A,2]])E.setAttribute(l,new De(y,B));E.setIndex(c),E.computeVertexNormals();let v=new Re(E,new ut({vertexColors:!0}));return v.name="shore_stones",v.userData.stones=p,v.userData.boulders=I,vx(v.material,t),v}function vx(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Gc.near}., ${Gc.far}., away * max(1. / girth, ${(Gc.far/Gc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+cs+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function zh(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(o.count);for(let g=0;g<o.count;g++){let w=[o.getX(g),o.getY(g),o.getZ(g)],E=w.map(v=>Math.round(v*1e4)).join();r.has(E)||(r.set(E,a.length),a.push(w)),s[g]=r.get(E)}let i=a.length,d=(g,w)=>g<w?g*i+w:w*i+g,u=new Map;for(let g=0;g<n.count;g+=3)for(let w=0;w<3;w++){let E=s[n.getX(g+w)],v=s[n.getX(g+(w+1)%3)];E!==v&&u.set(d(E,v),(u.get(d(E,v))||0)+1)}let A=[...u].filter(([,g])=>g===1).map(([g])=>[Math.floor(g/i),g%i]),c=[...new Set(A.flat())],f=new Map;for(let[g,w]of A){let E=a[g],v=a[w].map((B,C)=>B-E[C]),l=Math.hypot(...v);if(l<2*.004)continue;let y=[];for(let B of c){let C=[a[B][0]-E[0],a[B][1]-E[1],a[B][2]-E[2]],S=(C[0]*v[0]+C[1]*v[1]+C[2]*v[2])/l/l;S*l<.004||(1-S)*l<.004||Math.hypot(C[0]-S*v[0],C[1]-S*v[1],C[2]-S*v[2])<.001&&y.push(B)}y.length&&f.set(d(g,w),y)}if(!f.size)return 0;let m=[],h=[...s],x=[],p=g=>a[h[g]],I=g=>{for(let w=0;w<3;w++){let E=g[w],v=g[(w+1)%3],l=g[(w+2)%3],y=p(E),B=p(v),C=f.get(d(h[E],h[v]))||f.get(g.cut?.[w]);if(!C)continue;let S=B.map((z,H)=>z-y[H]),Q=S[0]**2+S[1]**2+S[2]**2,R=z=>((a[z][0]-y[0])*S[0]+(a[z][1]-y[1])*S[1]+(a[z][2]-y[2])*S[2])/Q,_=C.map(z=>[R(z),z]).filter(([z])=>z>1e-4&&z<1-1e-4).sort((z,H)=>z[0]-H[0]);if(!_.length)continue;let[M,D]=_[_.length>>1],T=o.count+m.length,k=g.cut?.[w]??d(h[E],h[v]);m.push([E,v,M]),h.push(D);let F=[E,T,l],L=[T,v,l];F.cut=[k,void 0,g.cut?.[(w+2)%3]],L.cut=[k,g.cut?.[(w+1)%3],void 0],I(F),I(L);return}x.push(g[0],g[1],g[2])};for(let g=0;g<n.count;g+=3)I([n.getX(g),n.getX(g+1),n.getX(g+2)]);let b=o.count+m.length;for(let[g,w]of Object.entries(e.attributes)){let E=w.itemSize,v=new t(new w.array.constructor(b*E),E,w.normalized);for(let l=0;l<o.count;l++)for(let y=0;y<E;y++)v.setComponent(l,y,w.getComponent(l,y));m.forEach(([l,y,B],C)=>{let S=o.count+C;for(let Q=0;Q<E;Q++)v.setComponent(S,Q,g==="position"?a[h[S]][Q]:v.getComponent(l,Q)*(1-B)+v.getComponent(y,Q)*B)}),e.setAttribute(g,v)}return e.setIndex(new t(new(b>65535?Uint32Array:Uint16Array)(x),1)),m.length}function _h(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(A,c)=>c),a=A=>{for(;r[A]!==A;)A=r[A]=r[r[A]];return A};for(let A=0;A<n.count;A++){let c=[n.getX(A),n.getY(A),n.getZ(A)].map(f=>Math.round(f*1e3)).join();o.has(c)?r[a(A)]=a(o.get(c)):o.set(c,A)}for(let A=0;A<t.count;A+=3){let c=a(t.getX(A));r[a(t.getX(A+1))]=c,r[a(t.getX(A+2))]=c}let s=new Map;for(let A=0;A<t.count;A+=3){let c=a(t.getX(A)),f=s.get(c)||s.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);f.n++;for(let m=0;m<3;m++){let h=t.getX(A+m);[n.getX(h),n.getY(h),n.getZ(h)].forEach((x,p)=>{f.lo[p]=Math.min(f.lo[p],x),f.hi[p]=Math.max(f.hi[p],x)})}}let i=A=>{let c=s.get(A),[f,m,h]=c.hi.map((x,p)=>x-c.lo[p]);return c.n<=24&&f<.4&&h<.4&&f>.1&&h>.1&&m>4},d=[];for(let A=0;A<t.count;A+=3)i(a(t.getX(A)))||d.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Lh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var F0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Oc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var zr={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var be={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function H0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Fh(e)}function Fh(e){return(e.parent?e.parent.matrixWorld.clone().invert():new et).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new At().setFromObject(e)}async function Hh(e,t){let n=e.geometry,{position:o,normal:r,tangent:a}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return H0(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,i=new Br().getNormalMatrix(s),d=new j,u=new At;for(let A=0;A<o.count;A++)A%8192||await t(),d.fromBufferAttribute(o,A).applyMatrix4(s),o.setXYZ(A,d.x,d.y,d.z),u.expandByPoint(d.fromBufferAttribute(o,A));o.needsUpdate=!0;for(let A of[r,a])if(A){for(let c=0;c<A.count;c++)c%8192||await t(),d.fromBufferAttribute(A,c),A===r?d.applyNormalMatrix(i):d.transformDirection(s),A.setXYZ(c,d.x,d.y,d.z);A.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Yt),Fh(e)}var Wc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Nh=[],Ph=e=>{Nh.push(e)},io=e=>{for(let t of Nh)t(e);Wc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Bx={opening:!1};function Gh(e,t,n){return new Promise(o=>{let r=null,a=!1,s=()=>{clearTimeout(i),removeEventListener("message",d),o(r)},i=setTimeout(()=>{a||s()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,Bx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),s()))}addEventListener("message",d),io({type:"hello",glb:e,build:t,bytes:n})})}function Oh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new j),a=new Uint8Array(32),s=new j,i=new He(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));if(x<0||x>31)return null;o.getY(h)<.99&&(r[x].add(s.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),a[x]++)}if(a.some(h=>h!==8))return null;let d=new j(.006,0,.06),u=new Float32Array(32),A=new j,c=0,f=0,m=0;for(let h=0;h<r.length;h++){let x=Math.max(0,(h-2)/29),p=4*x*(1-x);r[h].multiplyScalar(1/a[h]).addScaledVector(d,zt.smoothstep(x,.9,1)),h&&(s.subVectors(r[h],r[h-1]),u[h]=u[h-1]+s.length(),s.normalize(),A.addScaledVector(s,x-f),c+=s.y*(p-m)),f=x,m=p}if(Math.abs(c)<.01)return null;for(let h=0;h<o.count;h++){let x=Math.round(31*o.getX(h));i.setXYZ(h,Math.max(0,(x-2)/29),u[x],o.getY(h))}return t.setAttribute("cord",i),{eye:r[2],sag:A.divideScalar(c),tie:d}}var Wh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,Uh=`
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
`;var{sin:Es,cos:Uc,PI:Ai,abs:cn,min:co,max:Wt,hypot:ui,floor:P0,sign:Ix}=Math,Et=(e,t,n)=>new j(e,t,n),qh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Cx=1,Sx=2,Vh=3,Mx=4,Kh=5,Rx=6,Yh=7,jh=8,Jh=9,Xh=10,Qx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],kx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},bs=e=>e<=0?0:e>=12?13:e+.5,Tx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],$h=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),hi=(e,t)=>{if(e<0){let o=hi(0,t),r=hi(1,t);return o.map((a,s)=>2*a-r[s])}if(e>12){let o=hi(12,t),r=hi(11,t);return o.map((a,s)=>2*a-r[s])}if(e===0||e===12){let o=kx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Qx[cn(e-6)][t];return[Tx[e],n[0],n[1]]},Dx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>hi(o-1,t))),xn=(e,t)=>{let n=co(12.99999,Wt(0,t*13)),o=co(11,Wt(0,n<1.5?0:P0(n-.5))),r=bs(o),a=bs(o+1),s=a-r,i=(n-r)/s,d=Dx[e],u=(A,c)=>{let f=A?bs(A)-bs(A-1):1.5,m=A<12?bs(A+1)-bs(A):1.5,h=(d[A+1][c]-d[A][c])/f,x=(d[A+2][c]-d[A+1][c])/m;return(h*m+x*f)/(f+m)};return[0,1,2].map(A=>{let c=d[o+1][A],f=d[o+2][A],m=u(o,A)*s,h=u(o+1,A)*s,x=i*i,p=x*i;return(2*p-3*x+1)*c+(p-2*x+i)*m+(3*x-2*p)*f+(p-x)*h})},zx=(e,t)=>e<0?xn(0,t).map((n,o)=>2*n-xn(1,t)[o]):e>6?xn(6,t).map((n,o)=>2*n-xn(5,t)[o]):xn(e,t),Ar=(e,t)=>{let n=co(5,P0(t)),o=t-n,r=[-1,0,1,2].map(a=>zx(n+a,e));return[0,1,2].map(a=>$h(r[0][a],r[1][a],r[2][a],r[3][a],o))},mi=(e,t)=>{let o=Ar(Wt(0,e-.004),t),r=Ar(co(1,e+.004),t),a=Ar(e,Wt(0,t-.05)),s=Ar(e,co(6,t+.05)),i=Et(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return Et(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(i).normalize().multiplyScalar(-1)},N0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;xn(4,r)[0]<e?t=r:n=r}return(t+n)/2},ma=.027,qc=(e,t,n=ma)=>{let o=Ar(e,t),r=mi(e,t);return Et(o[0]-r.x*n,o[2]-r.y*n,Wt(.004,o[1]-r.z*n))},di=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;xn(6,r)[0]<e?t=r:n=r}return xn(6,(t+n)/2)},zo={x:.48,w:.05,y:.058,t:.0175};function Zh(e=!1){let{put:t,index:n,mesh:o}=Oa(Et(1,1,1),e,900),[r,a]=qh.c,[s,i]=qh.axis,d=(b,g)=>g?Et(b.x*s-b.z*i,b.y,b.x*i+b.z*s):Et(r+b.x*s-b.z*i,.02+b.y,a+b.x*i+b.z*s),u=(b,g,w,E,v)=>v?n.push(b,w,g,b,E,w):n.push(b,g,w,b,w,E),A=(b,g)=>b*20+g,c=(b,g,w=0)=>{let E=Wt(0,co(1,(di(Wt(-1.2,co(1.2,b)))[2]-g)/.2)),v=g<zo.y-.01?.3*Wt(0,1-Wt(0,cn(cn(b)-zo.x)-zo.w)/.07):0,l=.26*Wt(0,co(1,(cn(b)-.8)/.25));return Wt(.25,1-.38*E-v-l*(.4+.6*E))},f=e?26:46,m=.0062;for(let b of[1,-1])for(let g=0;g<6;g++)for(let w of[0,1]){let E=e?[0,.5,1]:[0,.33,.67,1],v=[],l=w?[...E.map(y=>[y,-ma-m*.8*(1-y),0]),[1,-ma-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...E.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,B,C]of l){let S=[];for(let Q=0;Q<=f;Q++){let R=Q/f,_=R,M=co(6,g+y),D=Ar(_,M),T=mi(_,M),k=co(1,co(_,1-_)*14),F=w?B:B*k,L=Et(D[0]+T.x*F,D[2]+T.y*F,Wt(w?.003:0,D[1]+T.z*F)),z=Et(0,1,0).addScaledVector(T,-T.y).normalize(),H=w?C?z.clone():T.clone().multiplyScalar(-1):C?z.clone().multiplyScalar(-1).addScaledVector(T,.35):T.clone();H.normalize(),L.z*=b,H.z*=b;let P=D[0],N=(y-.5)*2,G=ui(...xn(g+1,_).map((O,K)=>O-xn(g,_)[K]))/2;S.push(t(d(L),d(H,1),[P,N*G,C?1:0,A(w?Sx:Cx,g+(b<0?6:0))],[G,1,1.2,w?c(P,D[2])*(C?.62:1):C?.5:1]))}v.push(S)}for(let y=0;y+1<v.length;y++){if(!w&&y===1)continue;let B=w&&y===v.length-2?b>0:b>0!=!!w;for(let C=0;C<f;C++)u(v[y][C],v[y+1][C],v[y+1][C+1],v[y][C+1],B)}}function h(b,g,w,E,v,{r:l=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let S=e?1:2,Q=4*(S+1),R=[],_=[];for(let L=0;L<=g;L++)_.push(w(L/g));let M=0,D=_.map(([L,z],H)=>{let P=_[Wt(0,H-1)][0],N=_[co(g,H+1)][0],G=N.clone().sub(P).normalize(),O=z.clone().addScaledVector(G,-z.dot(G)).normalize();return[L,G,O,G.clone().cross(O)]}),T=_.reduce((L,z,H)=>L+(H?z[0].distanceTo(_[H-1][0]):0),0),k=(L,z)=>{let[H,P,N,G]=D[L],[O,K]=C?C(L/g):[E,v],U=[],q=co(l,O*.8,K*.8),W=z?q*.45:0;for(let V=0;V<4;V++)for(let oe=0;oe<=S;oe++){let te=(V+oe/S)*Ai/2,ae=[1,-1,-1,1][V],$=[1,1,-1,-1][V],ee=Uc(te),Z=Es(te),de=ae*(O-q-W)+ee*q,Ae=$*(K-q-W)+Z*q,ie=H.clone().addScaledVector(N,de).addScaledVector(G,Ae),ve=N.clone().multiplyScalar(ee).addScaledVector(G,Z).addScaledVector(P,z*.8).normalize();U.push(t(d(ie),d(ve,1),[M-T/2,de,Ae,b],[O,K,T/2,B(ie,ve)]))}return U},F=co(.0035,T/g*.3);for(let L=0;L<=g;L++)if(L&&(M+=_[L][0].distanceTo(_[L-1][0])),L===0&&y[0])R.push(k(0,-1)),D[0][0]=D[0][0].clone().addScaledVector(D[0][1],F),R.push(k(0,0));else if(L===g&&y[1]){let z=D[g][0].clone();D[g][0]=z.clone().addScaledVector(D[g][1],-F),R.push(k(g,0)),D[g][0]=z,R.push(k(g,1))}else R.push(k(L,0));for(let L=0;L+1<R.length;L++)for(let z=0;z<Q;z++)u(R[L][z],R[L][(z+1)%Q],R[L+1][(z+1)%Q],R[L+1][z]);for(let L of[0,1])if(y[L]){let z=R[L?R.length-1:0],[H,P]=D[L?g:0],N=P.clone().multiplyScalar(L?1:-1),G=t(d(H),d(N,1),[(L?1:-1)*T/2,0,0,b],[E,v,T/2,B(H,N)]);for(let O=0;O<Q;O++)L?n.push(G,z[O],z[(O+1)%Q]):n.push(G,z[(O+1)%Q],z[O])}}let x=Et(0,0,1),p=Et(0,1,0);{let b=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],g=b.length-1,w=l=>{let y=co(g-1e-6,l*g),B=P0(y),C=y-B,S=R=>b[Wt(0,co(g,R))];return[0,1].map(R=>$h(S(B-1)[R],S(B)[R],S(B+1)[R],S(B+2)[R],C))},E=l=>.026+.012*Wt(0,co(1,(cn(l)-.8)/.3)),v=l=>{let y=w(Wt(0,l-.01)),B=w(co(1,l+.01)),C=ui(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};h(A(Yh,0),e?40:70,l=>{let y=w(l),B=v(l),C=E(y[0]);return[Et(y[0]+B[0]*C,y[1]+B[1]*C,0),x]},.0175,.03,{r:.006,h:l=>[.0175+.002*Wt(0,cn(l-.5)*2-.93)/.07,E(w(l)[0])]});for(let l of[1,-1])h(A(Yh,l>0?1:2),9,y=>{let B=l>0?1:0,C=y*5.9+.05,S=Ar(B,C);return[Et(S[0]-l*(.04-.006*y),S[2]+.012*(1-y),0),x]},.023,.016,{r:.004,shade:y=>c(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((b,g)=>{let w=N0(b);h(A(Vh,g),e?18:30,E=>{let v=E*2-1,l=cn(v)*5.88,y=qc(w,l,ma+.0085);if(l<.9){let B=qc(w,.9,ma+.0085);y.y=Wt(y.y,B.y)}return y.z*=Ix(v)||1,cn(v)<.02&&(y.z=0),[y,Et(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:E=>c(E.x,E.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([b,g],w)=>{let E=v=>-.0585+.078*v*v+.002*Es(w*2.1);h(A(Mx,w),e?6:12,v=>{let l=(v*2-1)*g;return[Et(l+.008*Es(w*3),E(l),b*(1-.1*(l/g)**2)),x]},.048,.0065,{r:.0035,shade:(v,l)=>c(v.x,v.y+.03)*(l.y<-.3?.5:1)*(1-.22*Wt(0,(cn(v.z)-.2)/.06))})});for(let b of[1,-1])h(A(Vh,b>0?10:11),e?10:18,g=>{let w=(g*2-1)*.74,E=N0(w),v=3,l=6;for(let B=0;B<18;B++){let C=(v+l)/2;Ar(E,C)[2]<.029?v=C:l=C}let y=qc(E,v,ma+.021);return y.y=.029,y.z*=b,[y,p]},.0125,.0065,{r:.003,shade:g=>c(g.x,g.y)});for(let b of[1,-1]){let g=N0(b*zo.x),w=4,E=6;for(let l=0;l<18;l++){let y=(w+E)/2;Ar(g,y)[2]<zo.y?w=y:E=y}let v=qc(g,w,ma+.004).z;h(A(jh,b>0?1:0),12,l=>[Et(b*zo.x,zo.y+.003*Uc((l-.5)*Ai),(l*2-1)*v),Et(1,0,0)],zo.w,zo.t,{r:.006,shade:(l,y)=>(y.y<-.3?.42:1)*(1-.34*Wt(0,(cn(l.z)-.28)/.13))});for(let l of[1,-1]){let y=di(b*zo.x);h(A(jh,2+(b>0?2:0)+(l>0?1:0)),6,B=>{let C=B*Ai/2,S=y[2]-zo.y-.012;return[Et(b*zo.x,zo.y+zo.t+.004+S*(1-Uc(C))*.92,l*(v-.004-.07*(1-Es(C))+.01*B)),Et(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*Es(B*Ai)],shade:()=>.86})}}for(let b of[1,-1]){let g=(w,E,v)=>{let l=w,y=xn(6,l),B=mi(l,5.9),C=ui(B.x,B.z)||1,S=Et(B.x/C,0,B.z/C);return Et(y[0]+S.x*E,y[2]+v,Wt(.012,y[1]+S.z*E)*b)};h(A(Kh,b>0?0:1),e?30:54,w=>{let E=mi(w,5.9),v=ui(E.x,E.z)||1;return[g(w,-.0145,.0275),Et(E.x/v,.12,b*E.z/v)]},.0295,.0265,{r:.007,shade:(w,E)=>{let v=E.z*b<-.3;return E.y<-.4?.5:v?.74:1}}),h(A(Rx,b>0?0:1),e?30:54,w=>{let E=mi(w,5.8),v=ui(E.x,E.z)||1;return[g(w,.0065,-.0165),Et(0,1,0).addScaledVector(Et(E.x/v,0,b*E.z/v),-.12)]},.0125,.0085,{r:.006,shade:(w,E)=>E.y<-.4?.72:1})}for(let[b,g,w]of[[1,.945,1.225],[-1,.93,1.262]]){let E=e?5:9,v=e?4:8,l=C=>Wt(.003,di(b*C)[1]-.03),y=(C,S)=>di(b*C)[2]+.03+.008*(1-S*S),B=[];for(let C=0;C<=E;C++){let S=g+(w-g)*C/E,Q=[];for(let R=0;R<=v;R++){let _=R/v*2-1,M=C===0?.035*(1-_*_):.035*(1-_*_)*(1-C/E)**2;Q.push(t(d(Et(b*(S+M),y(S,_),_*l(S))),d(Et(0,1,.06*_).normalize(),1),[b*(S+M),_*l(S),0,A(Jh,b>0?0:1)],[l(S),1,1.3,1-.3*Wt(0,cn(_)-.72)/.28]))}B.push(Q)}for(let C=0;C<E;C++)for(let S=0;S<v;S++)u(B[C][S],B[C][S+1],B[C+1][S+1],B[C+1][S],b<0);h(A(Jh,b>0?2:3),e?6:12,C=>{let S=C*2-1;return[Et(b*(g+.035*(1-S*S)),y(g,S)-.01,S*(l(g)+.006)),p]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let b of[1,-1]){let w=di(.15),E=w[2]+.054,v=b*(w[1]-.016);h(A(Kh,b>0?2:3),4,y=>[Et(.15+(y-.5)*.17,E+.0045,v),x],.023,.0085,{r:.005});let l=y=>{let B=(y-.5)*1.36*Ai;return Et(.15+.024*Es(B)*(1+.1*cn(y-.5)*2),E+.052-.03*Uc(B),v)};h(A(Xh,0),e?9:16,y=>[l(y),x],.0052,.0046,{r:.0044}),h(A(Xh,1),2,y=>[Et(.15,E+.008+.016*y,v),x],.0064,.0064,{r:.006})}return o()}var em=`
vec3 boatPaint(vec4 o,vec4 h,vec4 hull){
  float code=floor(o.w+.5),kind=floor(code/20.),n=code-kind*20.,px=length(fwidth(o.xyz)),near=1.-smoothstep(.0010,.0050,px),shade=mix(.24,1.,smoothstep(.2,1.,h.w));
  float s=o.y+o.z*1.31+code*.413,coarse=bnNoise(vec2(o.x*3.1+code*5.,s*82.)),fibre=bnNoise(vec2(o.x*10.,s*470.)),broad=bnNoise(vec2(o.x*1.5+code*2.,s*15.)),speck=bnNoise(vec2(o.x*55.+code,s*190.));
  float grain=(.76+.30*coarse+.20*broad)*(1.+near*.40*(fibre-.5));
  if(kind==10.){ float r=smoothstep(.45,.70,bnNoise(o.xy*160.+code)); return mix(vec3(.150,.160,.165),vec3(.150,.074,.034),.55*r)*(.7+.5*fibre)*shade; }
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
        float cut=abs(abs(o.x+.04)-.41+o.y*1.6); c*=1.-.66*(1.-smoothstep(.0009,.0018+px*.6,cut/1.89));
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
`;var bt={c:{value:new j(0,.02,0)},axis:{value:new ze(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function tm(e,t={value:.02}){bt.level=t,e.then(n=>{bt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let i=s[0]-a[0],d=s[1]-a[1],u=i*i+d*d;u>o&&(o=u,r=[i,d])}bt.axis.value.set(r[0],r[1]).normalize(),bt.ready=!0}).catch(()=>{})}var Bs=e=>2*Math.PI/e;function om(e,t=bt.level.value){bt.heave.value=t-.02+.02*Math.sin(e*Bs(4.3))+.008*Math.sin(e*Bs(3.1)+1.3),bt.roll.value=.021*Math.sin(e*Bs(4.7)+.7)+.009*Math.sin(e*Bs(3.3)),bt.pitch.value=.012*Math.sin(e*Bs(3.9)+2)+.005*Math.sin(e*Bs(5)+.4)}function nm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Oh(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:bt.c,uBoatAxis:bt.axis,uBoatHeave:bt.heave,uBoatRoll:bt.roll,uBoatPitch:bt.pitch,uBoatInv:r}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=bt.level);let i=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=i+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?Wh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),s.fragmentShader=i+(n?"":Wa+em)+s.fragmentShader.replace("#include <opaque_fragment>",(o?Uh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:ur,cos:Vc,PI:_x,abs:pi,min:rm,max:am}=Math,On=(e,t,n)=>new j(e,t,n),G0=_x*2,hr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Wn={t:.335,w:.083,y:[.118,.283]},dr={t:.372,w:.078,y:[.34,.418]},_r={r:.086,top:.876,foot:-1.25},pa={r:.097,top:.868,tie:.735},O0={s:.092,t:.052,foot:-1.15},Vo={s:.128,w:.04,y:[.04,.116],t:.7},sm=200,W0=150,U0=100,Lx=()=>{let e=[],[t,n]=hr.s,o=29,r=t,a=Array.from({length:o},(d,u)=>.15+.062*Cr(u+3)),s=Array.from({length:o-1},(d,u)=>.007+.01*Cr(u+71)),i=(n-t-s.reduce((d,u)=>d+u,0))/a.reduce((d,u)=>d+u,0);return a.forEach((d,u)=>{e.push({s:r+d*i/2,w:d*i/2,k:u}),r+=d*i+(s[u]||0)}),e};function im(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=Oa(On(1,1,1),e,sm),[s,i]=pt.centre,[d,u]=pt.axis,A=On(d,0,u),c=On(-u,0,d),f=On(0,1,0),m=(g,w,E)=>On(s+d*g-u*w,E,i+u*g+d*w),h=1;for(let g of[-1,1])t(h++,m(hr.s[0]+.035,g*Wn.t,(Wn.y[0]+Wn.y[1])/2),m(hr.s[1]-.04,g*Wn.t,(Wn.y[0]+Wn.y[1])/2),f,(Wn.y[1]-Wn.y[0])/2,Wn.w,{rows:14,r:.012,dark:(w,E)=>w>.02?.62:E*g>0?.8:.92});h=10;for(let{s:g,w,k:E}of Lx()){let v=B=>Cr(E*7+B)-.5,l=hr.top-hr.thick/2+.004*v(1),y=hr.t;t(h++,m(g+.006*v(2),-y+.02*v(3),l+.003*v(4)),m(g-.006*v(2),y+.02*v(5),l-.003*v(4)),A,w,hr.thick/2,{rows:9,r:.009,dark:(B,C,S,Q)=>pi(S)>y-.014?.5:(pi(Q)>.5?.5:1)*(C>0?.55:1)*(1-.3*am(0,rm(1,(pi(S)-.25)/.05)))})}h=50;for(let g of[-1,1]){let w=g<0?.42:-.36,E=(dr.y[0]+dr.y[1])/2;for(let[v,l]of[[hr.s[0]-.012,w-.004],[w+.004,hr.s[1]+.012]]){let y=Cr(h*3)-.5;t(h++,m(v,g*dr.t+.006*y,E),m(l,g*dr.t-.006*y,E+.003*y),c,dr.w,(dr.y[1]-dr.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let B=Math.round((l-v)/.85);for(let C=0;C<B;C++)n(m(v+(l-v)*(C+.5)/B+.05*(Cr(h*5+C)-.5),g*dr.t,dr.y[1]-6e-4),f,h*9+C-450)}}h=60;for(let g of[-1,1])for(let w of[-1,1])t(h++,m(g*pt.end[0],w*pt.end[1],O0.foot),m(g*pt.end[0],w*pt.end[1],Wn.y[0]+.004),A,O0.s,O0.t,{rows:6,r:.012,dark:(E,v,l)=>l>.52?.62:1});for(let g of[-1,1])t(h++,m(g*Vo.s,-Vo.t-.012*g,(Vo.y[0]+Vo.y[1])/2),m(g*Vo.s,Vo.t-.01*g,(Vo.y[0]+Vo.y[1])/2),A,Vo.w,(Vo.y[1]-Vo.y[0])/2,{rows:9,r:.01,dark:(w,E,v)=>pi(v)<.44?.52:1});let x=60;for(let g of[-1,1])for(let w of[-1,1])n(m(g*(Vo.s+Vo.w-4e-4),w*pt.middle,.078),A.clone().multiplyScalar(g),x++);h=U0;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((g,w)=>t(h++,m(0,g*pt.middle,_r.foot),m(p[w][0],g*pt.middle+p[w][1],_r.top-.02*w),A,_r.r,_r.r,{round:!0,taper:.045,rows:14,r:.014,dark:(E,v,l)=>{let y=(_r.foot+_r.top)/2+l;return y<.42&&y>.1&&v*g<0?.74:1}}));let[I,b]=pt.mooring;t(h++,m(I,b,_r.foot),m(I-.004,b+.006,pa.top),A,pa.r,pa.r,{round:!0,taper:.03,rows:14,r:.016,dark:(g,w,E)=>{let v=(_r.foot+pa.top)/2+E;return pi(v-pa.tie+.03)<.075?.66:1}});{let w=e?40:76,E=e?5:8,v=pa.r*.985+.0135*.82,l=2.62,y=Math.atan2(.48-b,2.645-I),B=[],C=0,S=null,Q=null;for(let M=0;M<=w;M++){let D=M/w,T=y-D*l*G0,k=On(I+Vc(T)*(v+.004*ur(D*40)),b+ur(T)*(v+.004*ur(D*40)),pa.tie-.003-D*l*.0135*1.92+.004*ur(T*2+1));B.push(k)}{let M=B[w],D=y-l*G0,T=On(Vc(D),ur(D),0),k=On(ur(D),-Vc(D),0);for(let F=1;F<=10;F++){let L=F/10;B.push(M.clone().addScaledVector(T,.016*ur(L*2.4)).addScaledVector(k,.04*ur(L*1.6)).add(On(0,0,-.19*L*(.45+.55*L))))}}let R=[];B.forEach((M,D)=>{let T=m(M.x,M.y,M.z),k=B[rm(D+1,B.length-1)],F=B[am(D-1,0)],L=m(k.x,k.y,k.z).sub(m(F.x,F.y,F.z)).normalize(),z=On(0,0,0);Q=(Q||f.clone()).addScaledVector(L,-(Q||f).dot(L)).normalize(),z.crossVectors(L,Q),S&&(C+=T.distanceTo(S)),S=T;let H=D===B.length-1,P=D>B.length-3?1.22:1;for(let N=0;N<E;N++){let G=N/E*G0,O=Q.clone().multiplyScalar(Vc(G)).addScaledVector(z,ur(G));R.push(o(T.clone().addScaledVector(O,.0135*(H?.55:P)),O,[C,G,0,W0],[.0135,.0135,1,D<w?.86:1]))}});for(let M=0;M+1<B.length;M++)for(let D=0;D<E;D++){let T=R[M*E+D],k=R[M*E+(D+1)%E],F=R[(M+1)*E+D],L=R[(M+1)*E+(D+1)%E];r.push(T,k,F,k,L,F)}let _=(B.length-1)*E;for(let M=1;M+1<E;M++)r.push(R[_],R[_+M+1],R[_+M])}return a()}var Fx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${sm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${W0-.5}&&id<${W0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${U0-.5}&&id<${U0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
  vec2 own=vec2(bnHash(vec2(id,3.7)),bnHash(vec2(id*1.7,9.1)));
  float endd=h.z-abs(o.x),end=1.-smoothstep(.0015,.0045,endd),turnA=atan(o.z,o.y);
  float arris=round_?endd:min(max(h.x-abs(o.y),h.y-abs(o.z)),max(endd,min(h.x-abs(o.y),h.y-abs(o.z))));
  vec2 heart=round_?h.xy*(own-.5)*.35:h.xy*vec2((own.x-.5)*2.,own.y>.5?1.4+own.x:-1.4-own.x),q=o.yz-heart-.016*vec2(bnNoise(vec2(o.x*1.7+id,1.))-.5,bnNoise(vec2(o.x*1.4,id+4.))-.5);
  float r=length(q),space=.0105+.0050*own.y,turn=r/space+1.2*bnNoise(vec2(r*50.,id*3.))+.6*bnNoise(vec2(o.x*2.1,r*28.+id));
  float s=round_?turnA*h.x+id*.7:o.y+o.z*1.37+id*.37, late=round_?1.-smoothstep(.27,.43,.75*bnNoise(vec2(o.x*2.1+id,s*30.))+.25*bnNoise(vec2(o.x*4.3,s*71.+id))):.5+.5*sin(6.2832*turn);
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
`;function cm(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+d0+Wa+Fx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function lm(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,i=.31,d=s+i,u=0;for(let A=0;A<o.count;A++){let c=o.getY(A)*a[5]+a[13];if(c>d||c<s-.002)continue;let f=o.getX(A)*a[0]+o.getZ(A)*a[8]+a[12],m=o.getX(A)*a[2]+o.getZ(A)*a[10]+a[14],h=s-t(f,m)+.045;if(!(h<=0||h>.61)){if(o.setY(A,o.getY(A)-h*(d-c)/(i*a[5])),r){let x=r.getX(A),p=r.getY(A)/(1+h/i),I=r.getZ(A),b=1/Math.max(1e-4,Math.sqrt(x*x+p*p+I*I));r.setXYZ(A,x*b,p*b,I*b)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function fm(e,t,n,o,r,a){let s=e.position,i=e._root3q,d=o.elements,u=s.array,A=i.array;if(!(u instanceof Int16Array&&s.normalized&&A instanceof Int16Array))return()=>null;let c=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,f=s.offset||0,m=n.x/32767,h=n.y/32767,x=n.z/32767,p=d[0]/32767,I=d[5]/32767,b=d[10]/32767,g=r<=2.04?[2.04]:[1,4,8];function w(E,v,l,y,B,C,S){for(let Q=E;Q<v;Q++){let R=t[Q],_=t[Q+1];if(R===_)continue;let M=A[R*4+3]*(8/32767);if(!M)continue;let D=d[12]+A[R*4]*p,T=d[13]+A[R*4+1]*I,k=d[14]+A[R*4+2]*b,F=(A[4*R]+32768>>11)*32+(A[4*R+2]+32768>>11),L=l[F];if(!L){L=new Float64Array(2+g.length*4);for(let U=0;U<L.length;U+=2)L[U]=1/0,L[U+1]=-1/0;l[F]=L,L.number=y.push(L)-1}S[Q-E]=L.number,B[0]=Math.min(B[0],D),B[2]=Math.min(B[2],k),C[0]=Math.max(C[0],D),C[2]=Math.max(C[2],k);let z=0,H=0,P=0,N=0,G=0,O=0;for(let U=R*c+f,q=_*c+f;U<q;U+=c){let W=u[U],V=u[U+2];z=Math.min(z,W),H=Math.max(H,W),P=Math.min(P,V),N=Math.max(N,V);let oe=u[U+1];G=Math.min(G,oe),O=Math.max(O,oe)}let K=h*Math.min(1,M);L[0]=Math.min(L[0],T+G*K),L[1]=Math.max(L[1],T+O*K);for(let U=0;U<g.length;U++){let q=Math.min(M,g[U]),W=2+U*4;L[W]=Math.min(L[W],D+z*m*q),L[W+1]=Math.max(L[W+1],D+H*m*q),L[W+2]=Math.min(L[W+2],k+P*x*q),L[W+3]=Math.max(L[W+3],k+N*x*q)}}}return(E,v)=>{let l=[],y=g.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(v-E);w(E,v,[],l,B,C,S);for(let Q of l)for(let R=0;R<g.length;R++){let _=new At,M=2+R*4;_.min.set(Q[M]-.39,Q[0]-.19,Q[M+2]-.39),_.max.set(Q[M+1]+.39,Q[1]+.02,Q[M+3]+.39),y[R].push(_)}return{min:B,max:C,groups:y,knobs:a,tileOf:S}}}var Am={path_shale:.08,path_grass:.07,rod_fittings:.08},gi=[],q0=new Yt;function um(e){return gi.length=0,e.traverse(t=>{t.isMesh&&Am[t.name]&&gi.push(t)}),gi}function Hx(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),q0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),q0.center.distanceTo(t)-q0.radius>Am[e.name]*n}function dm(e,t,n,o=()=>null,r=()=>[],a=null,s=()=>null,i=()=>null){let d=new et,u=new uo,A=[],c=new et,f=new uo,m=new j,h=new ze,x=0,p=[];function I(y,B,C,S){let Q=p[x-1]||={at:new et().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return B&&Q.look&&Q.at.equals(y)&&Q.block===C&&Q.bank===S&&(!C||C.solid)||(Q.n++,Q.at.copy(y),Q.look=B,Q.block=C,Q.bank=S),Q.n}let b=Zi(new et);function g(){for(;A.length;)A.pop().isolaOccluded=!1}function w(y,B=!1){if(a)for(let C of a.bodies)C.mesh.isolaRanges=!B&&y>0&&C.shown?.[y-1]||null;for(let C of t)C.mesh.isolaRanges=y>0&&C.runs?.[y-1]?.live?C.runs[y-1]:null}let E=e.onBeforeRender,v=e.onAfterShadows,l=e.onAfterRender;return e.onBeforeRender=function(y,B,C){E.apply(this,arguments),x++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(d.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let Q=S&&n.houseHides!==!1?o(C):null,R=S&&n.bankHides!==!1?i(C):null,_=R?Q?{hides:k=>R.hides(k)||Q.hides(k)}:R:Q,M=S&&a?s(C):null,D=I(d,S,Q,R);for(let k of t){let{mesh:F,c:L,width:z}=k;if(!L.cells)continue;let H=(k.runs||=[])[x-1]||={starts:new Int32Array(L.cells.first.length),counts:new Int32Array(L.cells.first.length),count:0,live:!1};if(H.live=!n.lodRangeOff,!H.live||!F.visible||F.isolaOccluded)continue;let P=L.cells.groups[z];(H.sight!==D||H.boxes!==P||H.culled!==F.frustumCulled||!c1(H.pass,k.pass))&&(l1(k,P,S&&F.frustumCulled?u:null,F.frustumCulled?_:null,H),H.sight=D,H.boxes=P,H.culled=F.frustumCulled,H.pass=k.pass),!H.count&&S&&F.frustumCulled&&(F.isolaOccluded=!0,A.push(F))}let T=null;if(a)for(let k of a.bodies){let{mesh:F}=k,L=k.shown||=[];S&&k.frame&&k.frame!==T&&(T=k.frame,f.setFromProjectionMatrix(c.copy(k.frame).invert().premultiply(d)),y?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(C.matrixWorld).applyMatrix4(k.frame),m.grain=h1.px/(.5*C.projectionMatrix.elements[5]*y.getDrawingBufferSize(h).y)):m.grain=0),S&&F.userData.early&&F.visible&&F.onBeforeRender(y,B,C);let z=S&&n.bodyRuns!==!1&&F.visible&&!F.isolaOccluded?a.pass(k,x-1,k.frame?f:u,k.indoors?M:k.house&&Q?.solid?n.houseSelf===!1?null:Q.self||null:Q,k.frame?m:null,M||Q&&!Q.solid?0:D):null;L[x-1]=z,z&&!z.count&&(F.isolaOccluded=!0,A.push(F))}if(S&&gi.length&&y?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(C.matrixWorld);let k=.5*Math.abs(C.projectionMatrix.elements[5])*(y.getRenderTarget()?.height||y.getDrawingBufferSize(h).y);for(let F of gi)F.visible&&!F.isolaOccluded&&Hx(F,m,k)&&(F.isolaOccluded=!0,A.push(F))}if(Q?.solid)for(let{mesh:k,drift:F}of r())k.visible&&!k.isolaOccluded&&k.geometry.boundingBox&&Q.hides(b.local(k,F))&&(k.isolaOccluded=!0,A.push(k));w(x,!0)},e.onAfterShadows=function(){g(),w(x),v&&v.apply(this,arguments)},e.onAfterRender=function(){l&&l.apply(this,arguments),x=Math.max(0,x-1),w(x)},()=>{g(),x=0,w(0)}}function Kc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),i=[],d=(u,A)=>{for(let{bytes:c,size:f}of o)for(let m=0,h=u*f,x=A*f;m<f;m++)if(c[h+m]!==c[x+m])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:f,size:m}of o)for(let h=u*m,x=h+m;h<x;h++)A=Math.imul(A^f[h],16777619);let c=(A^A>>>15)&a;for(;r[c]>=0&&!d(u,i[r[c]]);)c=c+1&a;r[c]<0&&(r[c]=i.length,i.push(u)),s[u]=r[c]}if(i.length>n*.9)return e;for(let[u,A]of t){let c=new A.array.constructor(i.length*A.itemSize);i.forEach((f,m)=>c.set(A.array.subarray(f*A.itemSize,(f+1)*A.itemSize),m*A.itemSize)),e.setAttribute(u,new He(c,A.itemSize,A.normalized))}return e.setIndex(new He(s,1)),e}var vi=-3.52,hm=.812,Yc=.28,Nx=.015,{abs:Px,floor:mm,max:Gx,min:pm,round:gm}=Math;function Ox(e){let t=yt.x[0]+.12,n=yt.x[1]-.12,o=pm(vi-yt.z[0],yt.z[1]-vi)-.12,r=gm((n-t)/Yc),a=gm((o-.06)/Yc),s=new j,i=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[A,c]of e)for(let f=0;f<A.count;f++){s.fromBufferAttribute(A,f).applyMatrix4(c);let m=Px(s.z-vi),h=mm((s.x-t)/Yc),x=mm((m-.06)/Yc),p=s.y+hm*m,I=u[s.z>vi?1:0];for(let b of[h,h+1])for(let g of[x,x+1])b>=0&&b<=r&&g>=0&&g<=a&&(I[g*(r+1)+b]=pm(I[g*(r+1)+b],p))}return u.forEach((A,c)=>{let f=i.length/3,m=0;for(let h of A)h<1/0&&(m=Gx(m,h));if(m)for(let h=0;h<=a;h++)for(let x=0;x<=r;x++){let p=A[h*(r+1)+x],I=.06+(o-.06)*h/a;if(i.push(t+(n-t)*x/r,(p<1/0?p:m-.25)-hm*I-Nx,vi+(c?I:-I)),x&&h){let b=f+h*(r+1)+x;d.push(b,b-1,b-r-1,b-1,b-r-2,b-r-1)}}}),{pos:i,index:d}}function vm(e,t,n){let o=new et().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let A=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:s}=Ox(r);if(!s.length)return null;let i=new nt;i.setAttribute("position",new De(a,3)),i.setAttribute("normal",new De(a.map((u,A)=>A%3===1?1:0),3)),i.setIndex(s);let d=new Re(i,new ut({color:3809557,side:at}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var Wx=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:s})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+s>=1e-6),V0=128,Em=2400,xm=2;function Ux(e,t=Em){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var qx=new et;function ym(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?qx.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,i=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?i instanceof Int16Array?1/32767:i instanceof Uint16Array?1/65535:i instanceof Int8Array?1/127:1/255:1,c=[];for(let f=0;f<s;f+=V0*3){let m=new At,{min:h,max:x}=m;for(let p=f,I=Math.min(s,f+V0*3);p<I;p++){let b=(t?t[p]:p)*d+u,g=i[b]*A,w=i[b+1]*A,E=i[b+2]*A,v=a[0]*g+a[4]*w+a[8]*E+a[12],l=a[1]*g+a[5]*w+a[9]*E+a[13],y=a[2]*g+a[6]*w+a[10]*E+a[14];v<h.x&&(h.x=v),v>x.x&&(x.x=v),l<h.y&&(h.y=l),l>x.y&&(x.y=l),y<h.z&&(h.z=y),y>x.z&&(x.z=y)}c.push(m.expandByScalar(n))}return c}function bm(){let e=[],t=new WeakSet,n=[],o={};function r(c,f=.02,m=!1){if(t.has(c)||!Ux(c,m||c.userData.houseWarp?1:Em))return null;t.add(c),c.updateWorldMatrix(!0,!1);let h=c.geometry,x=new Map,p=c.matrixWorld.clone(),I=m?.isMatrix4?n.find(g=>g.equals(m))||n[n.push(m.clone())-1]:null;for(let g of new Set([h.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(w=>w.index)])){if(g===void 0||g&&!g.array)continue;let w=ym(c,g?g.array:null,f,void 0,I),E=new At;for(let v of w)E.union(v),I&&(v.room=!0,v.slack=Math.max(0,f-.02));x.set(g||o,{boxes:w,all:E,bytes:g?g.array.BYTES_PER_ELEMENT:1,count:g?g.count:h.attributes.position.count})}let b={mesh:c,g:h,at:p,levels:x,runs:[],stray:f,indoors:!!m,frame:I,house:!!c.userData.houseWarp,own:c.onBeforeRender!==Ha.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...x.values()].map(g=>g.boxes.length))};return e.push(b),b}function a(c,f=null){let m=e.find(I=>I.mesh===c),h=c.userData.lod,x=c.geometry.attributes.position;if(!m||!h||!m.at.equals(c.matrixWorld))return;let p=f?{array:f,itemSize:3,count:f.length/3}:x;if(p.isInterleavedBufferAttribute?p.data.array:p.array){for(let I of[h.near,h.far,...(h.fine||[]).map(b=>b.index)])if(I?.array&&!m.levels.has(I)){let b=ym(c,I.array,m.stray,p,m.frame),g=new At;for(let w of b)g.union(w),m.frame&&(w.room=!0,w.slack=Math.max(0,m.stray-.02));m.levels.set(I,{boxes:b,all:g,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),b.length>m.most&&(m.most=b.length,m.runs.length=0)}}}function s(c,f,{whole:m,ranges:h,boxes:x,levels:p},I){let b=e.find(E=>E.mesh===c);if(!b||!b.frame||b.own||!b.levels.has(c.geometry.index))return!1;let g=[],w=new At;for(let E=0;E<x.length;E+=6){let v=new At;v.min.fromArray(x,E),v.max.fromArray(x,E+3),v.expandByScalar(b.stray),v.room=!0,v.slack=Math.max(0,b.stray-.02),g.push(v),w.union(v)}return b.levels.set(f,{boxes:g,all:w,bytes:f.array.BYTES_PER_ELEMENT,count:m,ranges:h,levels:p,errors:I}),g.length>b.most&&(b.most=g.length,b.runs.length=0),c.geometry.setIndex(f),c.geometry.setDrawRange(0,m),!0}let i={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(c,f,m,h,x=null,p=0){let{mesh:I,g:b,at:g}=c,w=I.geometry===b?c.levels.get(b.index||o):null;if(!w||!I.frustumCulled||!g.equals(I.matrixWorld))return null;let{count:E}=w,v=c.runs[f]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},l=Math.max(0,b.drawRange.start),y=Math.min(E,l+b.drawRange.count),B=x?x.grain:0;return p&&v.sight===p&&v.level===w&&v.block===h&&v.grain===B&&v.from===l&&v.upto===y?v.said:(v.sight=p,v.level=w,v.block=h,v.grain=B,v.from=l,v.upto=y,v.said=u(c,w,v,m,h,x,l,y))}function u(c,f,m,h,x,p,I,b){let{boxes:g,bytes:w}=f;if(m.count=m.drawn=0,!h.intersectsBox(f.all))return m;let E=Wx(h,f.all);if(x?.apart?.(f.all)&&(x=null),c.own)return g.some(C=>(E||h.intersectsBox(C))&&!(x&&x.hides(C)))?null:i;if(f.ranges){let{ranges:C,levels:S,errors:Q}=f,R=0,_=-1;for(let M=0;M<g.length;M++){let D=g[M];if(!(E||h.intersectsBox(D))||x&&x.hides(D))continue;let T=0;if(p){let L=Math.max(D.min.x-p.x,0,p.x-D.max.x),z=Math.max(D.min.y-p.y,0,p.y-D.max.y),H=Math.max(D.min.z-p.z,0,p.z-D.max.z),P=Math.sqrt(L*L+z*z+H*H)*p.grain;for(;T<Q.length&&Q[T]<=P;)T++}let k=C[(M*S+T)*2],F=C[(M*S+T)*2+1];F&&(k===_?m.counts[R-1]+=F:(m.starts[R]=k*w,m.counts[R++]=F),_=k+F,m.drawn+=F)}return m.count=R,m}let v=V0*3,l=0,y=-xm-2,B=0;for(let C=Math.floor(I/v),S=Math.min(g.length,Math.ceil(b/v));C<S;C++){if(!(E||h.intersectsBox(g[C]))||x&&x.hides(g[C]))continue;let Q=Math.max(I,C*v),R=Math.min(b,(C+1)*v);l&&C-y<=xm+1?m.counts[l-1]+=R-B:(m.starts[l]=Q*w,m.counts[l++]=R-Q),y=C,B=R}m.count=l;for(let C=0;C<l;C++)m.drawn+=m.counts[C];return m}return{add:r,boxesNow:c=>e.find(m=>m.mesh===c&&!m.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(f=>f.mesh===c),levelsOf:a,graded:s,pass:d,bodies:e}}var wm={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function jc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(wm[e.name])return wm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Vx=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,K0=new Map,Bm=(e,t)=>{e&&t&&e!==t&&K0.set(e,t)};function Im(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],s=e[r+1],i=e[r+2];t(a)+t(s)+t(i)>=0?(e[o++]=a,e[o++]=s,e[o++]=i):n.push(a,s,i)}return e.set(n,o),o}function Cm(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;t.userData.under=o,e.userData.early=!0,e.onBeforeRender=function(s,i,d,...u){r.call(this,s,i,d,...u),t.side=d.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...s){t.side=n,a.apply(this,s)}}function Sm(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,s=n.onBeforeRender;n.onBeforeRender=function(u,A,c,f){s.call(this,u,A,c,f),o.setFromMatrixPosition(c.matrixWorld),a.clear()};let i=u=>{let A=a.get(u);if(A===void 0){let c=u.boundingSphere||u.geometry.boundingSphere;A=c?Vx(o,r.copy(c.center).applyMatrix4(u.matrixWorld),c.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,K0.has(u)&&(A=Math.max(A,i(K0.get(u))*1.0001+.001)),a.set(u,A)}return A},d=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let c=i(u.object),f=i(A.object);return c===f?u.material.id-A.material.id||u.id-A.id:c<f?-1:1};return t.setOpaqueSort(d),d}var{abs:Jc,atan2:Xc,ceil:Mm,cos:Y0,floor:xi,max:Is,min:Kx,PI:j0,sin:J0,sqrt:Rm}=Math,$c=(e,t)=>Rm(e*e+t*t),Ko=300,Lr=.5,Yx=84,yi=Mm(Yx/Lr),jx=.06,Jx=.1,X0=.06,Xx=0;function Qm(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:s,h:i}=e,d=new Float32Array(Ko*yi),u=new Float32Array(Ko),A=NaN,c=0,f=0,m=0,h=2*j0/Ko,x=0,p=!0,I=0,b=(v,l)=>{let y=xi((v-o)/a-.5),B=xi((l-r)/s-.5);if(y<0||B<0||y>=n-1||B>=n-1)return-9;let C=B*n+y;return Kx(i[C],i[C+1],i[C+n],i[C+n+1])};function g(v){if(!(v.y<t-.2))return!1;if(Jc(v.x-A)+Jc(v.y-c)+Jc(v.z-f)<X0)return!0;A=v.x,c=v.y,f=v.z,I=++Xx;let l=o+n*a,y=r+n*s;if(x=xi($c(Is(o-A,0,A-l),Is(r-f,0,f-y))/Lr)*Lr,p=x<4,m=-j0,h=2*j0/Ko,!p){let B=Xc((r+y)/2-f,(o+l)/2-A),C=Y0(B),S=J0(B),Q=0;for(let R of[o-A,l-A])for(let _ of[r-f,y-f])Q=Is(Q,Jc(Xc(C*_-S*R,C*R+S*_)));m=B-Q,h=2*Q/(Ko-1)}for(let B=0;B<Ko;B++){let C=Y0(m+B*h),S=J0(m+B*h),Q=-1/0,R=!0;u[B]=0;for(let _=0,M=B*yi;_<yi;_++,M++){let D=b(A+C*(x+(_+.5)*Lr),f+S*(x+(_+.5)*Lr));D<t+jx?(Q=-1/0,R=!1):(Q=Is(Q,(D-Jx-c)/(x+(_+1)*Lr)),R&&p&&(u[B]=x+(_+1)*Lr)),d[M]=Q}}return!0}function w(v){return v.bank>>1!==I&&(v.bank=I*2+(E(v)?1:0)),(v.bank&1)===1}function E({min:v,max:l}){let y=Is(v.x-A,0,A-l.x),B=Is(v.z-f,0,f-l.z),C=$c(y,B)-X0,S=xi((C-x)/Lr)-2;if(S<0||S>=yi)return!1;let Q=(v.x+l.x)/2-A,R=(v.z+l.z)/2-f,_=Xc(R,Q),M=$c(l.x-v.x,l.z-v.z)/2,D=$c(Q,R);if(D<2*M)return!1;let T=M/Rm(D*D-M*M),k=D+M,F=(l.y-c+X0)/C,L=p?_-m:Xc(J0(_-m-h*Ko/2),Y0(_-m-h*Ko/2))+h*Ko/2,z=xi((L-T)/h)-1,H=Mm((L+T)/h)+1;if(!p&&(z<0||H>=Ko))return!1;for(let P=z;P<=H;P++){let N=(P%Ko+Ko)%Ko;if(!(d[N*yi+S]>F)||u[N]&&k>u[N]-1)return!1}return!0}return{from:g,hides:w}}var km=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],$x=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Zx=[7,4,9,9,4,11,4,0,11,11,0,13],Zc=[km,$x,Zx];function Tm(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Dm(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let f=0;f<r;f++){let m=f*48,h=o[m];for(let p=1;p<48;p++)if(o[m+p]!==h+km[p])return null;let x=Math.min(4095,Math.max(0,t(h)*4096|0));a[f]=x<<16|f}a.sort();for(let f=0;f<r;f++)s[f]=t(o[(a[f]&65535)*48]);let i=Tm(s,n),d=i/48,u=[],A=0;for(let f of Zc)u.push(A),A+=d*f.length;let c=new o.constructor(A);for(let f=0;f<d;f++){let m=o[(a[f]&65535)*48];Zc.forEach((h,x)=>{for(let p=0;p<h.length;p++)c[u[x]+f*h.length+p]=m+h[p]})}return e.setIndex(new e.index.constructor(c,1)),{split:i,seeds:s,at:u}}function $0(e,{split:t,seeds:n,at:o},r,a,s){let i=Tm(n,r)/48,d=s?2:Math.min(2,Math.floor(a)),u=Zc[d].length,A=d<2&&i*48===t?Math.floor(i*(a-d)):0;e.setDrawRange(o[d]+A*u,(i-A)*u+(A?A*Zc[d+1].length:0))}function zm(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let A=0;A<o;A++)r[A]=t(n[A*3]);let a=4096,s=new Uint32Array(a+1),i=A=>Math.min(a-1,Math.max(0,A*a|0));for(let A=0;A<o;A++)s[i(r[A])+1]++;for(let A=0;A<a;A++)s[A+1]+=s[A];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let c=s[i(r[A])]++;d[c*3]=n[A*3],d[c*3+1]=n[A*3+1],d[c*3+2]=n[A*3+2],u[c]=r[A]}return e.setIndex(new He(d,1)),u}var _m=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Cs=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Lm({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,i=null,d=e,u=n,A=null,c=0;function f(x,p,I=!1){let b=x.geometry.index.count;if(A=I?Dm(x.geometry,p,e):null,i=A?null:zm(x.geometry,p),s=x,m(d,u),A){let g=null,w=x.geometry;x.onBeforeShadow=()=>{g={...w.drawRange},$0(w,A,d,1,!0)},x.onAfterShadow=()=>{g&&w.setDrawRange(g.start,g.count),g=null}}console.info(`leaf cards: ${b/3} triangles sorted by seed; the main pass draws ${(x.geometry.drawRange.count/b*100).toFixed(0)} %`)}function m(x,p,I=!1){a.uLeafKeep.value=x,a.uLeafScale.value=p,A?$0(s.geometry,A,x,c,I):s&&s.geometry.setDrawRange(0,_m(i,x))}function h(x,p=0){if(c=r?Cs(10,17,x)+Cs(18,30,x):Cs(Math.max(10,.017*p),Math.max(18,.034*p),x)+Cs(Math.max(28,.049*p),Math.max(52,.096*p),x),r){let I=Cs(r.from,r.to,x);d=e+(r.keep-e)*I,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:a,attach:f,update:h,main:()=>m(d,u),mirror:()=>m(Math.min(t,d*(t/e)),r?u:o,!0),keep:e}}function Fm({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(i,d){let u=zm(i.geometry,d);i.geometry.computeBoundingSphere(),r.push({o:i,seeds:u})}function s(i){for(let{o:d,seeds:u}of r){let A=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),c=Math.hypot(i.position.x-A.x,i.position.z-A.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new j).x;d.geometry.setDrawRange(0,_m(u,e+(t-e)*Cs(n,o,c)))}}return{attach:a,update:s}}var Hm=!1;function mr(e){Hm||(Hm=!0,io({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Nm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Pm(e){addEventListener("error",()=>{Nm()&&mr("The island could not load.")}),addEventListener("unhandledrejection",()=>{Nm()&&mr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),mr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Gm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var el=8;function Om({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:el},()=>new gt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new gt(1,1,-1,-1)}},s=-1e9,i=NaN,d=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);s=-1e9};function A(c,f){if(a.uPartNow.value=f,Math.hypot(c.x-i,c.z-d)>2.5&&u(),i=c.x,d=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(f-s>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let h=el-1;h>1;h--)r[h].copy(r[h-1]);r[1].set(c.x,c.z,f,1),s=f}r[0].set(c.x,c.z,f,1)}let m=a.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let h of r)h.w>0&&f-h.z<o&&(m.x=Math.min(m.x,h.x-n),m.y=Math.min(m.y,h.y-n),m.z=Math.max(m.z,h.x+n),m.w=Math.max(m.w,h.y+n))}return{uniforms:a,update:A,clear:u,on:a.uPartOn}}var tl=(e=.7,t=1.5)=>`
uniform vec4 uPart[${el}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${el-1}; i++) {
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
`;var Vt=1,ol=2.2,e5=e=>Math.pow(ol/Math.max(e,ol),1.45),t5={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},Wm={desk:1800,phone:1e3},o5=e=>t5[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(Wm[e]*e5(a))}});function Um(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=Us.toHalfFloat;for(let i=0,d=0;i<o;i++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,c=e.y+(i+.5)/o*e.w,f=t(A,c);r[d++]=a(f),r[d++]=a(f>.02?Math.max(-.5,Math.min(1,n(A,c))):-.5)}let s=new Ro(r,o,o,Tn,Fo);return s.magFilter=s.minFilter=Ot,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var n5=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Vt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${ol.toFixed(1)}/max(d,${ol.toFixed(1)}),1.45);
  float grow=clamp((share-rank)/(.30*share),0.,1.)*(1.-smoothstep(.62,1.,d/uReach));
  if(grow<=0.||soil.g<=.01)return;
  float sink, slim, held=groundBladeScale(root,d,sink,slim);

  vec2 trod=footTraffic(root); float worn=dot(trod,vec2(.69,.31)), tough=.55*tuft.y+.45*h.x;
  if(worn>.002){ if(worn>.215+.24*tough*tough*tough+.09*tough)return; held=mix(1.,.46,smoothstep(.02,.36,worn))*(.72+.56*tuft.y); sink=-.05*smoothstep(.23,.69,worn); }
  float swell=.5+.5*sin(.74*root.x+.48*root.y)*sin(.58*root.y-.32*root.x);
  float L=(.130+.17*h.y*h.y+.060*h.x)*(.62+.72*tuft.z)*(.80+.40*swell)*held*grow*smoothstep(.0,.28,soil.g)*mix(.66,1.,smoothstep(.05,.36,soil.r))*smoothstep(.008+.034*tuft.y,.030+.045*tuft.y,soil.r);
  if(L<.012)return;

  float a=6.2831853*h.z; vec2 own=vec2(cos(a),sin(a)), out_=from/max(length(from),.001), way=normalize(own+1.1*out_*smoothstep(.0,.07,length(from))+.001);
  float bend=.22+.60*h.x*h.x+.18*tuft.x;

  vec4 air=texture2D(uGrassTex,(root-uGrassMin)/uGrassSize); float speed=air.b;
  float along=dot(root,uGustDir.xy), over=dot(root,vec2(-uGustDir.y,uGustDir.x)), run=along-uGustDir.z;
  float crest=.5+.5*sin(.571*run+1.35*sin(.19*over+.6*sin(.05*run))+.8*sin(.083*over-.021*uGustDir.z+1.7)); crest*=crest*(1.5-.5*crest);
  float gust=crest*smoothstep(.45,1.05,speed/max(uWindMean*.62,.25))*smoothstep(.3,1.2,uWindMean)*min(uGrassLean*.1,1.);
  vec2 blown=air.rg*uGrassLean*(1.04+.68*h.y)*(1.+.7*gust); blown*=inversesqrt(1.+dot(blown,blown)/(.36*.36));
  float beat=uWt*(8.2+5.6*h.x)+6.2831853*h.y; blown+=vec2(sin(beat),sin(beat*.79+1.3))*min(uGrassFlut*speed,.12)+partPush(root)*.62;
  blown*=min(1.,.80/max(length(blown),1e-4));
  vec2 lie=way*bend*t*t+blown*t*sqrt(t); float down=dot(lie,lie), up=t*(1.-.18*bend*t);
  vec3 at=vec3(root.x+L*lie.x,soil.r+sink-.014+L*max(up*sqrt(max(1.-.55*down,.05)),.04*t),root.y+L*lie.y);

  vec2 v=off/max(length(off),.01), cross_=vec2(-v.y,v.x), flat_=vec2(-way.y,way.x); flat_*=dot(flat_,cross_)<0.?-1.:1.;
  float broad=max(0.0052*(.70+.60*h.z)*min(inversesqrt(share),3.2),.58*uPx*d)*(1.-pow(t,2.2))*mix(.62,1.,smoothstep(0.,.30,t));

  float bare=smoothstep(.13,.32,worn)*(1.-smoothstep(.02,.36,t)); broad*=1.-.62*bare;
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.0,.62,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach));
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),mix(.45,1.,thick)); c+=vec3(.100,.085,.016)*t*t*(.5+.5*h.y); c=mix(c,vec3(.56,.375,.165),.80*bare);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.62,.56,.06)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=c*sceneTurfLight(lit)*sceneTurfTint(lit);
}
`,r5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function a5(e,t,n,o,r,a){let s=n.at(-1).to,i=Math.floor((e.x-s)/Vt),d=Math.floor((e.x+s)/Vt),u=Math.floor((e.z-s)/Vt),A=Math.floor((e.z+s)/Vt),c=[];for(let f=i;f<=d;f++)for(let m=u;m<=A;m++){let h=f*Vt,x=m*Vt,p=o(h,x),I=r(h,x);if(I<p)continue;let b=Math.max(h-e.x,0,e.x-h-Vt),g=Math.max(x-e.z,0,e.z-x-Vt),w=Math.max(p-e.y,0,e.y-I),E=Math.hypot(b,w,g);E>=s||t&&!t.every(({normal:v,constant:l})=>v.x*(h+(v.x>0?Vt+.2:-.2))+v.y*(v.y>0?I+.35:p)+v.z*(x+(v.z>0?Vt+.2:-.2))+l>0)||c.push({x:h,z:x,d:E,level:n.findIndex(v=>E<v.to)})}c.sort((f,m)=>f.d-m.d);for(let f of c)a(f);return c.length}function qm(e,t,n,o){t.uTurf.value=n;let r=o5(e),a=new qt,s=new et,i=new uo,d=new ze;a.name="fine_turf";let u=new xt({side:at,defines:{SHADE_AT_POINTS:1},vertexShader:Dr+lr+tl()+li+oh+n5,fragmentShader:r5,uniforms:{...t,uMost:{value:Wm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,c=Us.fromHalfFloat,f=new Map,m=(E,v)=>Math.round(E/Vt)*4096+Math.round(v/Vt);{let E=n.image.data;for(let v=0;v<A;v++)for(let l=0;l<A;l++){let y=(v*A+l)*2,B=c(E[y]);if(c(E[y+1])<=0||B<.05)continue;let C=o.x+(l+.5)/A*o.z,S=o.y+(v+.5)/A*o.w,Q=m(Math.floor(C/Vt)*Vt,Math.floor(S/Vt)*Vt),R=f.get(Q);R?(R[0]=Math.min(R[0],B),R[1]=Math.max(R[1],B)):f.set(Q,[B,B])}}let h=(E,v)=>f.get(m(E,v))?.[0]??1,x=(E,v)=>f.get(m(E,v))?.[1]??0,p=r.map(E=>{let v=new Ga,l=[],y=[],B=Math.ceil(Math.PI*((E.to/Vt+1.5)**2-Math.max(0,E.from/Vt-1)**2));for(let Q=0;Q<E.pairs;Q++){let R=Q/(E.pairs-1);l.push(R,-1,0,R,1,0),Q&&(y.push(Q*2-2,Q*2-1,Q*2),Q<E.pairs-1&&y.push(Q*2-1,Q*2+1,Q*2))}v.setAttribute("position",new De(l,3)),v.setIndex(y);let C=new GA(new Float32Array(B*4),4,!1,E.blades);C.setUsage(Fa),v.setAttribute("aSquare",C),v.instanceCount=0;let S=new Re(v,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set(oa),a.add(S),{m:S,g:v,squares:C,most:B,count:0,blades:E.blades}}),I=()=>{for(let E of p)E.m.visible=E.count>0,E.g.instanceCount=E.count*E.blades,E.count&&(E.squares.clearUpdateRanges(),E.squares.addUpdateRange(0,E.count*4),E.squares.needsUpdate=!0)},b=new Map,g=(E,v)=>{let l=m(E,v),y=b.get(l);return y||b.set(l,y=new At(new j(E-.15,h(E,v)-.05,v-.15),new j(E+Vt+.15,x(E,v)+.5,v+Vt+.15))),y},w={group:a,levels:r,material:u,on:!0,squares:0,update(E,v){if(a.visible=w.on&&E.position.y<24,!!a.visible){E.layers.enable(oa),E.updateMatrixWorld(),i.setFromProjectionMatrix(s.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse)),v.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(E.projectionMatrix.elements[5]*d.y);for(let l of p)l.count=0;w.squares=a5(E.position,i.planes,r,h,x,({x:l,z:y,level:B})=>{let C=p[B];if(C.count>=C.most)return;let S=Math.sin(l*12.9898+y*78.233)*43758.5453;C.squares.array.set([l,y,S-Math.floor(S),C.blades],C.count++*4)}),I()}},cut(E){if(!(!E||!a.visible)){w.squares=0;for(let v of p){let l=v.squares.array,y=0;for(let B=0;B<v.count;B++){let C=B*4;E.hides(g(l[C],l[C+1]))||(y!==B&&l.copyWithin(y*4,C,C+4),y++)}v.count=y,w.squares+=y}I()}}};return w}var s5=2.823529411764706,i5=2,c5=130,Z0=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Vm(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:s,root:i,phase:d,pos:u,hf:A,col:c}=e,f=new Uint32Array(r+1),m=new Map,h=new Map;for(let E=0;E<r;E++)f[E+1]=f[E]+a[E];let x=E=>s[E]*16+a[E],p=(E,v)=>(E+512)*1024+v+512,I=E=>[i[E*3]*1,i[E*3+2]*.68];for(let E=0;E<r;E++)if(d[E]<t){let[v,l]=I(E),y=p(Math.floor(v/256),Math.floor(l/256)),B=m.get(y);B||m.set(y,B=[]),B.push(E),B=h.get(x(E)),B||h.set(x(E),B=[]),B.push(E)}let b=new Float32Array(r);for(let E=0;E<r;E++)if(d[E]<t){let v=255;for(let l=f[E];l<f[E+1];l++)v=Math.min(v,A[l*4]);b[E]=v*s5}let g=(E,v,l)=>{let y=i[E*3+1]*.033,B=Math.floor(v/256),C=Math.floor(l/256),S=0,Q=0;for(let R=B-1;R<=B+1;R++)for(let _=C-1;_<=C+1;_++)for(let M of m.get(p(R,_))||[]){if(b[M]>600)continue;let D=i[M*3]*1-v,T=i[M*3+2]*.68-l,k=1/(D*D+T*T+900);S+=k*(i[M*3+1]*.033-b[M]),Q+=k}return Q?y-S/Q:0},w=0;for(let E=0;E<r;E++){if(d[E]<t||d[E]>=o)continue;let[v,l]=I(E),y=Z0(n+E),B=Z0(n+E+1540483477),C=y*6.283185307179586,S=380+380*B,Q=v+S*Math.cos(C),R=l+S*Math.sin(C),_=x(E),M=-1,D=1/0,T=Math.floor(Q/256),k=Math.floor(R/256),F=g(E,v,l);if(F>c5)continue;for(let O=0;O<=3&&(O-1)*256<D;O++)for(let K=T-O;K<=T+O;K++)for(let U=k-O;U<=k+O;U++)if(Math.max(Math.abs(K-T),Math.abs(U-k))===O)for(let q of m.get(p(K,U))||[]){if(x(q)!==_)continue;let W=Math.hypot(i[q*3]*1-Q,i[q*3+2]*.68-R)+i5*Math.abs(b[q]-F);W<D&&(D=W,M=q)}if(M<0){let O=h.get(_);if(!O)continue;M=O[Math.floor(B*O.length)]}let L=(Z0(n+E+461845907)-.5)*.9,z=Math.cos(L),H=Math.sin(L),P=f[E]*4,N=f[M]*4,G=a[E]*4;for(let O=0;O<G;O+=4){let K=u[N+O],U=u[N+O+2];u[P+O]=Math.round(z*K+H*U),u[P+O+1]=u[N+O+1],u[P+O+2]=Math.round(z*U-H*K),A[P+O]=A[N+O],c[P+O]=c[N+O],c[P+O+1]=c[N+O+1],c[P+O+2]=c[N+O+2]}w++}return w}var nf="ISOLA_meadow_codec",l5=843271497,tf=11,nl=1<<tf,Km=1<<23,rl=64,of=rl+88,f5=0,A5=1,u5=11,d5=12,h5=13,m5=14,p5=24,Xm=32,$m=Xm+128,Zm=$m+64,ep=Zm+48,Ym=ep+8;var jm=e=>e>>>1^-(e&1),g5=255/720,tp=8192,rf=32768,v5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function al(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function il(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function sl(e,t,n,o,r){let a=il(e,t,n,r),s=n-.5-a*o,i=n+.5-a*o,d=s>e[t]?s:e[t],u=i<e[t+1]?i:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=s,e[t+1]=i,!1)}var x5=(e,t)=>e>>t&1&&e>>t+1===0;function ef(e,t,n,o,r,a,s){let i=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(x5(s,u))continue;if(!d){al(i,0,e[(t+u)*4+o]),d=!0;continue}let A=e[(t+u)*4+o],c=il(i,0,A,a),f=Math.round(c*r+i[0]),m=Math.round(c*r+i[1]);if(A!==f&&(A!==m||m===f)||!sl(i,0,A,r,a))return 0}return 1}function y5(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function w5(e,t,n,o){let{nb:r,cnt:a,pat:s,root:i}=n,d=0,u=0,A=0;for(let f=0;f<r;f++){let m=a[f]=e.res(f5,8,a[f]);s[f]=e.res(A5+(m<9?m:9),0,s[f]),d=i[f*3]=e.res(u5,d,i[f*3]),u=i[f*3+1]=e.res(d5,u,i[f*3+1]),A=i[f*3+2]=e.res(h5,A,i[f*3+2])}let c=new Uint32Array(r+1);for(let f=0;f<r;f++)c[f+1]=c[f]+a[f];Jm(e,n,o,c,!0),t&&Jm(t,n,o,c,!1)}function Jm(e,t,n,o,r){let{nb:a,cnt:s,pat:i,phase:d,pos:u,hf:A,col:c}=t,f=e.enc,m=n.w,h=n.cw,x=n.cs,p=[n.step[0],n.step[2],n.step[1]],I=p.map(C=>1/C),b=new Float64Array(24),g=new Float64Array(32),w=new Float64Array(6),E=new Float64Array(3),v=[];for(let C of Object.keys(m)){let S=new Float64Array(256);m[C].forEach((Q,R)=>{Q&&Q.forEach((_,M)=>_.forEach((D,T)=>{S[(R*4+M)*8+T]=D}))}),v[C]=S}let l=128,y=128,B=128;for(let C=0;C<a;C++){if(d[C]<tp!==r)continue;let S=o[C],Q=s[C],R=i[C],_=R===0&&Q===8?0:1,M=v[R],D=h[R],T=e.res(m5+(Q<9?Q:9),3,f?y5(A,S,Q):0),k=e.res(p5+_,5,f?ef(u,S,Q,0,p[0],I[0],T)|ef(u,S,Q,1,p[1],I[1],T)<<1|ef(u,S,Q,2,p[2],I[2],T)<<2:0),F=0,L=0,z=0,H=!1;for(let G=0;G<Q;G++){let O=(S+G)*4,K=T>>G&1,U=K&&T>>G+1===0,q=Xm+(_*8+(G<7?G:7))*8;if(U)u[O]=e.res(q+6,-F,u[O]),u[O+2]=e.res(q+6,-z,u[O+2]),u[O+1]=e.res(q+6,-L,u[O+1]);else{if(G===0)E[0]=0,E[1]=0,E[2]=0;else if(M){let te=b[0],ae=b[1],$=b[2],ee=G*32;for(let Z=1;Z<G;Z++){let de=g[Z*4],Ae=g[Z*4+1],ie=g[Z*4+2],ve=M[ee+Z-1],me=M[ee+8+Z-1];te+=ve*de-me*ie,$+=ve*ie+me*de,ae+=M[ee+16+Z-1]*Ae+M[ee+24+Z-1]*g[Z*4+3]}E[0]=te,E[1]=ae,E[2]=$}else E[0]=b[(G-1)*3],E[1]=b[(G-1)*3+1],E[2]=b[(G-1)*3+2];for(let te=0;te<3;te++){let ae=O+te;if(H&&k>>te&1){let $=p[te],ee=e.res(q+3+te,il(w,te*2,E[te],I[te]),f?il(w,te*2,u[ae],I[te]):0),Z=ee*$+w[te*2],de=ee*$+w[te*2+1],Ae=Math.round(Z),ie=Math.round(de);if(Ae===ie)u[ae]=Ae;else{let ve=(Ae+.5-Z)/(de-Z),me=ve<0?0:ve>=1?7:Math.floor(ve*8);u[ae]=Ae+e.res(ep+me,0,u[ae]-Ae)}}else u[ae]=e.res(q+te,Math.round(E[te]),u[ae])}}let W=u[O],V=u[O+1],oe=u[O+2];if(b[G*3]=W,b[G*3+1]=V,b[G*3+2]=oe,G){let te=W-b[0],ae=oe-b[2];g[G*4]=te,g[G*4+1]=V-b[1],g[G*4+2]=ae,g[G*4+3]=Math.sqrt(te*te+ae*ae)}K&&(F+=W,L+=V,z+=oe),!U&&(H?(k&1&&sl(w,0,W,p[0],I[0]),k&2&&sl(w,2,V,p[1],I[1]),k&4&&sl(w,4,oe,p[2],I[2])):(al(w,0,W),al(w,2,V),al(w,4,oe),H=!0))}let P=-1;for(let G=0;G<Q;G++){let O=(S+G)*4,K=T>>G&1,U=$m+(_*8+(G<7?G:7))*4,q;if(K&&P>=0)q=e.res(U,P,A[O]);else{let W=-1,V=-1;for(let te=G-1;te>=0;te--){let ae=A[(S+te)*4];if(ae>0&&ae<255){W=te;break}V<0&&(V=te)}let oe=W>=0?1:2;if(W<0&&(W=V),W>=0){let te=Math.round(A[(S+W)*4]+g5*(b[G*3+1]-b[W*3+1]));te=te<0?0:te>255?255:te,q=e.res(U+oe,te,A[O])}else q=e.res(U+3,0,A[O])}A[O]=q,K&&P<0&&(P=q)}let N=S*4;for(let G=0;G<Q;G++){let O=(S+G)*4,K=_*8+(G<7?G:7),U=Zm+K*3,q=D&&D[G],W,V,oe;if(G===0)W=y,V=l,oe=B;else if(q){let de=c[N],Ae=c[N+1],ie=c[N+2],ve=q[0],me=q[1],Se=q[2];V=de+ve[G-1],W=Ae+me[G-1],oe=ie+Se[G-1];for(let Ie=1;Ie<G;Ie++){let Be=N+Ie*4;V+=ve[Ie-1]*(c[Be]-de),W+=me[Ie-1]*(c[Be+1]-Ae),oe+=Se[Ie-1]*(c[Be+2]-ie)}}else V=c[O-4],W=c[O-3],oe=c[O-2];let te=e.res(U+1,Math.round(W),c[O+1]),ae=te-W,$=x[K],ee=e.res(U,Math.round(V+$[0]*ae),c[O]),Z=e.res(U+2,Math.round(oe+$[1]*ae),c[O+2]);c[O]=ee,c[O+1]=te,c[O+2]=Z,G===0&&(l=ee,y=te,B=Z)}}}function op(e){let t=0,n=()=>{let s=0,i=0,d;do d=e[t++],s+=(d&127)*2**i,i+=7;while(d&128);return s},o=new Uint32Array(Ym*of),r=new Uint8Array(Ym*nl),a=n();for(let s=0;s<a;s++){let i=n(),d=n(),u=0,A=0;for(let c=0;c<d;c++){u+=n();let f=n();o[i*of+u]=f|A<<16,r.fill(u,i*nl+A,i*nl+A+f),A+=f}}return{fc:o,lut:r}}var cl=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&nl-1,a=this.lut[t<<tf|r],s=this.fc[t*of+a];if(o=(s&65535)*(o>>>tf)+r-(s>>>16),o<Km){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Km)}if(this.x=o,a<rl)return n+jm(a);let i=a-rl,d=i>>2;return n+jm(((4|i&3)<<d|this.raw(d))+rl-4)}};function np(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==l5)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function E5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function rp(e,t,n,o,r,a=!1){let s=E5(n.nb,n.nv);for(let i=0;i<n.nb;i++)s.phase[i]=v5(n.b0+i);return w5(new cl(e,o.rans,o.bits),r?new cl(e,r.rans,r.bits):null,s,t),a&&!r&&Vm(s,tp,n.b0,a===!0?65536:a),b5(s)}var ap={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function b5(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function af(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,s={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},i=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);i={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:i}}function sf(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function B5(e){let t={},n=[];for(let[o,[r,a,s]]of Object.entries(ap)){let i=r*a,d=s==="b",u=new Uint8Array((d?e.nb:e.nv)*i);n.push({name:o,dst:u,stride:i,blade:d}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:s,dst:i,stride:d,blade:u}of n)i.set(new Uint8Array(r[s]),(u?a.b0:a.v0)*d)}}}var sp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function I5(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=np(e),s=a.segments,i=Math.min(s.length,o),d=B5(a),u=async()=>{let c=op(sf(a,e));for(let[f,m]of s.entries()){await new Promise(p=>setTimeout(p,0));let{a:h,b:x}=af(a,e,t,m);d.put(f,rp(c,a.params,m,h,x,r))}return{header:a,views:d.views}};if(!n||i<1||typeof Worker>"u")return u();let A=[];try{await new Promise((c,f)=>{let m=0,h=0,x=p=>{if(m>=s.length)return;let I=m++,{a:b,b:g}=af(a,e,t,s[I]),w={i:I,seg:s[I],params:a.params,twins:r,a:sp(b),b:sp(g)};p.tables||(w.tables=sf(a,e).slice(),p.tables=!0),p.postMessage(w,[w.a.rans.buffer,w.a.bits.buffer,...w.b?[w.b.rans.buffer,w.b.bits.buffer]:[],...w.tables?[w.tables.buffer]:[]])};for(let p=0;p<i;p++){let I=new Worker(n,{type:"module"});I.onmessage=({data:b})=>{if(b.error){f(new Error("meadow worker: "+b.error));return}try{d.put(b.i,b.views)}catch(g){f(g);return}++h===s.length?c():x(I)},I.onerror=b=>f(b.error||new Error("meadow worker: "+(b.message||"failed to start"))),A.push(I),x(I)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of A)c.terminate()}return{header:a,views:d.views}}var ll=class{constructor(t,n){this.name=nf,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[nf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return I5(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function ip(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let i=0;i<e.count;i++){i&&!(i&16383)&&await o();let d=e.getX(i);r[i+1]=r[i]+d,a[i]=Math.round(t.getX(i)*65535),(!n||a[i]<32768||a[i]===65535)&&(s+=d)}return{fileStart:r,bph:a,capacity:s}}async function cp(e,t,n,o,r=!1){let a=e.position,s=e.color,i=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!i?.normalized||a.itemSize!==3||s.itemSize!==3||i.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||i.isInterleavedBufferAttribute||a.count!==s.count||a.count!==i.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&i.array instanceof Uint8Array))return null;let d=a.array,u=s.array,A=i.array,c=t.length-1,f=t[c],m=r||f===a.count,h=m?d:new Int16Array(3*f),x=m?u:new Uint8Array(4*f);function p(I,b){let g=3*t[I],w=4*t[I];for(let E=I;E<b;E++){let v=4*t[E+1];for(let l=4*n[E];w<v;l+=4)h[g++]=d[l],h[g++]=d[l+1],h[g++]=d[l+2],x[w++]=u[l],x[w++]=u[l+1],x[w++]=u[l+2],x[w++]=A[l]}}for(let I=0;I<c;I+=8192)I&&await o(),p(I,Math.min(I+8192,c));return{position:new He(h.subarray(0,3*f),3,!0),paint(I,b,g){let w=new PA(x.subarray(4*b,4*g),4);I.setAttribute("color",new Jn(w,3,0,!0)),I.setAttribute("_height4",new Jn(w,1,3,!0))}}}var C5=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},S5=0,lp=2,M5=1,fp=2,R5=0,Q5=1,k5=10,T5=0,dp=9,hp=15,mp=16,pp=22,gp=37,vp=43,xp=76,yp=83,wp=97,Ep=100,bp=103,Bp=109,Ip=165,Cp=166,D5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},wi=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},ob=new Uint8Array([0]),Bo=[171,75,84,88,32,50,48,187,13,10,26,10];function Ap(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function z5(e){let t=new Uint8Array(e.buffer,e.byteOffset,Bo.length);if(t[0]!==Bo[0]||t[1]!==Bo[1]||t[2]!==Bo[2]||t[3]!==Bo[3]||t[4]!==Bo[4]||t[5]!==Bo[5]||t[6]!==Bo[6]||t[7]!==Bo[7]||t[8]!==Bo[8]||t[9]!==Bo[9]||t[10]!==Bo[10]||t[11]!==Bo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new D5,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new wi(e,Bo.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let s=r._nextUint32(),i=r._nextUint32(),d=r._nextUint32(),u=r._nextUint32(),A=r._nextUint64(),c=r._nextUint64(),f=new wi(e,Bo.length+o,3*a*8,!0);for(let T=0;T<a;T++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let m=new wi(e,s,i,!0),h={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},x=(h.descriptorBlockSize/4-6)/4;for(let T=0;T<x;T++){let k={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&k.channelType?(k.sampleLower=m._nextInt32(),k.sampleUpper=m._nextInt32()):(k.sampleLower=m._nextUint32(),k.sampleUpper=m._nextUint32()),h.samples[T]=k}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let p=new wi(e,d,u,!0);for(;p._offset<u;){let T=p._nextUint32(),k=p._scan(T),F=Ap(k),L=p._scan(T-k.byteLength);n.keyValue[F]=F.match(/^ktx/i)?Ap(L):L,p._offset%4&&p._skip(4-p._offset%4)}if(c<=0)return n;let I=new wi(e,A,c,!0),b=I._nextUint16(),g=I._nextUint16(),w=I._nextUint32(),E=I._nextUint32(),v=I._nextUint32(),l=I._nextUint32(),y=[];for(let T=0;T<a;T++)y.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let B=A+I._offset,C=B+w,S=C+E,Q=S+v,R=new Uint8Array(e.buffer,e.byteOffset+B,w),_=new Uint8Array(e.buffer,e.byteOffset+C,E),M=new Uint8Array(e.buffer,e.byteOffset+S,v),D=new Uint8Array(e.buffer,e.byteOffset+Q,l);return n.globalData={endpointCount:b,selectorCount:g,imageDescs:y,endpointsData:R,selectorsData:_,tablesData:M,extendedData:D},n}var cf,pr,mf,lf={env:{emscripten_notify_memory_growth:function(e){mf=new Uint8Array(pr.exports.memory.buffer)}}},_5=class{init(){return cf||(cf=typeof fetch<"u"?fetch("data:application/wasm;base64,"+up).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,lf)).then(this._init):WebAssembly.instantiate(Buffer.from(up,"base64"),lf).then(this._init),cf)}_init(e){pr=e.instance,lf.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!pr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=pr.exports.malloc(n);mf.set(e,o),t=t||Number(pr.exports.ZSTD_findDecompressedSize(o,n));let r=pr.exports.malloc(t),a=pr.exports.ZSTD_decompress(r,t,o,n),s=mf.slice(r,r+a);return pr.exports.free(o),pr.exports.free(r),s}},up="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",ff=new WeakMap,Af=0,uf,ga=class Ei extends YA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new C5,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Vi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Vi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,s])=>{let i=Ei.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify(Ei.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(Ei.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Ei.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",i.substring(i.indexOf("{")+1,i.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),Af>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Af++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Vi(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,s=>{if(ff.has(s))return ff.get(s).promise.then(n).catch(r);this._createTexture(s).then(i=>n?n(i):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:s,type:i,error:d,dfdFlags:u}=t;if(i==="error")return Promise.reject(d);let A;if(n.faceCount===6)A=new VA(o,s,go);else{let c=o[0].mipmaps;A=n.layerCount>1?new qA(c,r,a,n.layerCount,s,go):new Vl(c,r,a,s,go)}return A.minFilter=o[0].mipmaps.length===1?Ot:Ni,A.magFilter=Ot,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Sp(n),A.premultiplyAlpha=!!(u&M5),A}async _createTexture(t,n={}){let o=z5(new Uint8Array(t));if(o.vkFormat!==T5)return F5(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(s=>this._createTextureFrom(s.data,o));return ff.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Af--,this}};ga.BasisFormat={ETC1S:0,UASTC_4x4:1};ga.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};ga.EngineFormat={RGBAFormat:Ho,RGBA_ASTC_4x4_Format:SA,RGBA_BPTC_Format:MA,RGBA_ETC2_EAC_Format:CA,RGBA_PVRTC_4BPPV1_Format:bA,RGBA_S3TC_DXT5_Format:wA,RGB_ETC1_Format:BA,RGB_ETC2_Format:IA,RGB_PVRTC_4BPPV1_Format:EA,RGBA_S3TC_DXT1_Format:yA};ga.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(h){let x=h.data;switch(x.type){case"init":e=x.config,s(x.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:I,width:b,height:g,hasAlpha:w,format:E,dfdFlags:v}=i(x.buffer);self.postMessage({type:"transcode",id:x.id,faces:p,width:b,height:g,hasAlpha:w,format:E,dfdFlags:v},I)}catch(p){console.error(p),self.postMessage({type:"error",id:x.id,error:p.message})}});break}});function s(h){t=new Promise(x=>{n={wasmBinary:h,onRuntimeInitialized:x},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function i(h){let x=new n.KTX2File(new Uint8Array(h));function p(){x.close(),x.delete()}if(!x.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=x.isUASTC()?a.UASTC_4x4:a.ETC1S,b=x.getWidth(),g=x.getHeight(),w=x.getLayers()||1,E=x.getLevels(),v=x.getFaces(),l=x.getHasAlpha(),y=x.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=c(I,b,g,l);if(!b||!g||!E)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!x.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],Q=[];for(let R=0;R<v;R++){let _=[];for(let M=0;M<E;M++){let D=[],T,k;for(let L=0;L<w;L++){let z=x.getImageLevelInfo(M,L,R);R===0&&M===0&&L===0&&(z.origWidth%4!==0||z.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),E>1?(T=z.origWidth,k=z.origHeight):(T=z.width,k=z.height);let H=new Uint8Array(x.getImageTranscodedSizeInBytes(M,L,0,B));if(!x.transcodeImage(H,M,L,R,B,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");D.push(H)}let F=m(D);_.push({data:F,width:T,height:k}),Q.push(F.buffer)}S.push({mipmaps:_,width:b,height:g,format:C})}return p(),{faces:S,buffers:Q,width:b,height:g,hasAlpha:l,format:C,dfdFlags:y}}let d=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=d.sort(function(h,x){return h.priorityETC1S-x.priorityETC1S}),A=d.sort(function(h,x){return h.priorityUASTC-x.priorityUASTC});function c(h,x,p,I){let b,g,w=h===a.ETC1S?u:A;for(let E=0;E<w.length;E++){let v=w[E];if(e[v.if]&&v.basisFormat.includes(h)&&!(I&&v.transcoderFormat.length<2)&&!(v.needsPowerOfTwo&&!(f(x)&&f(p))))return b=v.transcoderFormat[I?1:0],g=v.engineFormat[I?1:0],{transcoderFormat:b,engineFormat:g}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),b=r.RGBA32,g=o.RGBAFormat,{transcoderFormat:b,engineFormat:g}}function f(h){return h<=2?!0:(h&h-1)===0&&h!==0}function m(h){if(h.length===1)return h[0];let x=0;for(let b=0;b<h.length;b++){let g=h[b];x+=g.byteLength}let p=new Uint8Array(x),I=0;for(let b=0;b<h.length;b++){let g=h[b];p.set(g,I),I+=g.byteLength}return p}};var L5=new Set([Ho,Tn,La]),df={[Bp]:Ho,[wp]:Ho,[gp]:Ho,[vp]:Ho,[bp]:Tn,[yp]:Tn,[mp]:Tn,[pp]:Tn,[Ep]:La,[xp]:La,[hp]:La,[dp]:La,[Cp]:Ul,[Ip]:Ul},hf={[Bp]:Kr,[wp]:Fo,[gp]:go,[vp]:go,[bp]:Kr,[yp]:Fo,[mp]:go,[pp]:go,[Ep]:Kr,[xp]:Fo,[hp]:go,[dp]:go,[Cp]:go,[Ip]:go};async function F5(e){let{vkFormat:t}=e;if(df[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===lp&&(uf||(uf=new Promise(async a=>{let s=new _5;await s.init(),a(s)})),n=await uf);let o=[];for(let a=0;a<e.levels.length;a++){let s=Math.max(1,e.pixelWidth>>a),i=Math.max(1,e.pixelHeight>>a),d=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],A;if(e.supercompressionScheme===S5)A=u.levelData;else if(e.supercompressionScheme===lp)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let c;hf[t]===Kr?c=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):hf[t]===Fo?c=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):c=A,o.push({data:c,width:s,height:i,depth:d})}let r;if(L5.has(df[t]))r=e.pixelDepth===0?new Ro(o[0].data,e.pixelWidth,e.pixelHeight):new DA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new Vl(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=hf[t],r.format=df[t],r.colorSpace=Sp(e),r.needsUpdate=!0,Promise.resolve(r)}function Sp(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Q5?t.transferFunction===fp?Eo:RA:t.colorPrimaries===k5?t.transferFunction===fp?QA:kA:t.colorPrimaries===R5?br:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),br)}var Fr=e=>+(e/1048576).toFixed(1),fl="isola-visit";function Mp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function H5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let d of Object.values(a.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),s+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*Mp(d))}a.index&&!t.has(a.index)&&(t.add(a.index),s+=a.index.count*Mp(a.index)),n+=s;let i=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[i]=(o[i]||0)+s}),{bytes:n,by:o}}function N5(e,t=[]){let n=new Set,o=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let i=s.image,d=i.width||0,u=i.height||0;if(!d||!u)return;let A=d*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=A,r.push({name:s.name||(i.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Fr(A)})};e.traverse(s=>{let i=s.material?[].concat(s.material):[];for(let d of i){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))a(u&&u.value)}});for(let s of t)a(s);return r.sort((s,i)=>i.mb-s.mb),{bytes:o,list:r}}function Rp(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let A=localStorage.getItem(fl);(A==="loading"||A==="ready")&&(a="died while "+A),localStorage.setItem(fl,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(fl,"left")}catch{}});let s=null,i=-1e9,d=(A=!0)=>{let c=performance.now();(A||!s||c-i>1e4)&&(s={geo:H5(n),tex:N5(n,e.extraTextures||[])},i=c);let{geo:f,tex:m}=s,h=(e.targets?e.targets():[]).map(v=>({...v,mb:Fr(v.w*v.h*v.bpp)})),x=+h.reduce((v,l)=>v+l.mb,0).toFixed(1),p=o.slice().sort((v,l)=>v-l),I=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,b=performance.memory?Fr(performance.memory.usedJSHeapSize):null,g=e.load?e.load():{},w=v=>g[v]===void 0?null:Math.round(g[v]-g.t0),E=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[E.width,E.height],css:[innerWidth,innerHeight],geometryMB:Fr(f.bytes),geometryBy:Object.fromEntries(Object.entries(f.by).sort((v,l)=>l[1]-v[1]).slice(0,12).map(([v,l])=>[v,Fr(l)])),texturesMB:Fr(m.bytes),textures:m.list.slice(0,12),targetsMB:x,targets:h,totalMB:+(Fr(f.bytes)+Fr(m.bytes)+x+(b||0)).toFixed(0),heapMB:b,frame:I,programs:(t.info.programs||[]).length,load:{fetched:w("fetched"),parsed:w("parsed"),meadow:w("meadow"),visited:w("visited"),ready:w("ready"),meadowFetched:w("meadowFetched"),meadowReady:w("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let c=d(!1),f=c.tier||{};u.textContent=[`${c.build}  ${f.memory?"phone tier":"desktop tier"}${f.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${f.applied&&f.applied.length?"  ladder "+JSON.stringify(f.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(fl,"ready")}catch{}},snapshot:d}}function Qp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(m){let x=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new j,I=new At().setFromObject(m),b={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let g=0;g<x.count;g++){p.fromBufferAttribute(x,g).applyMatrix4(m.matrixWorld);let w=Math.min(111,Math.max(0,Math.floor((p.x-b.x0)/b.cw))),v=Math.min(111,Math.max(0,Math.floor((p.z-b.z0)/b.ch)))*112+w;p.y>b.h[v]&&(b.h[v]=p.y)}for(let g=0;g<6;g++){let w=b.h.slice();for(let E=0;E<112;E++)for(let v=0;v<112;v++){let l=E*112+v;if(w[l]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=v+B,Q=E+C;if(S<0||Q<0||S>=112||Q>=112)continue;let R=w[Q*112+S];R>y&&(y=R)}y>-1e8&&(b.h[l]=y)}}for(let g=0;g<12544;g++)b.h[g]<-1e8&&(b.h[g]=0);r.grid=b}function s(m,h){let x=r.grid;if(!x)return 0;let p=(m-x.x0)/x.cw-.5,I=(h-x.z0)/x.ch-.5;if(p<-1||I<-1||p>x.N||I>x.N)return 0;let b=Math.min(x.N-2,Math.max(0,Math.floor(p))),g=Math.min(x.N-2,Math.max(0,Math.floor(I))),w=Math.min(1,Math.max(0,p-b)),E=Math.min(1,Math.max(0,I-g)),v=x.h,l=x.N,y=v[g*l+b]*(1-w)+v[g*l+b+1]*w,B=v[(g+1)*l+b]*(1-w)+v[(g+1)*l+b+1]*w;return y*(1-E)+B*E}let i=new j,d=new j;function u(m,h,x){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new j;m.matrixWorld.decompose(new j,new no,p);let I=m.geometry.boundingBox.clone();I.min.x-=h/p.x,I.max.x+=h/p.x,I.min.y-=h/p.y,I.max.y+=h/p.y,I.min.z-=h/p.z,I.max.z+=h/p.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:I,tag:x})}function A(m,h){m.updateWorldMatrix(!0,!1);let x=m.geometry.attributes.position,p=new j,I=[],b=0,g=0,w=-1e9;for(let R=0;R<x.count;R+=Math.max(1,Math.floor(x.count/2e3)))p.fromBufferAttribute(x,R).applyMatrix4(m.matrixWorld),I.push([p.x,p.z]),b+=p.x,g+=p.z,w=Math.max(w,p.y);b/=I.length,g/=I.length;let E=0,v=0,l=0;for(let[R,_]of I)E+=(R-b)**2,v+=(R-b)*(_-g),l+=(_-g)**2;let y=.5*Math.atan2(2*v,E-l),B=Math.cos(y),C=Math.sin(y),S=1e9,Q=-1e9;for(let[R,_]of I){let M=(R-b)*B+(_-g)*C;S=Math.min(S,M),Q=Math.max(Q,M)}r.lines.push({ax:b+B*S,az:g+C*S,bx:b+B*Q,bz:g+C*Q,r:h,top:w+h})}function c(m,h){let x=m.dot(h);x<0&&m.addScaledVector(h,-x)}function f(m){let h=e.position;for(let I of r.boxes){if(i.copy(h).applyMatrix4(I.inv),!I.bb.containsPoint(i))continue;let b=[i.x-I.bb.min.x,I.bb.max.x-i.x,1/0,I.bb.max.y-i.y,i.z-I.bb.min.z,I.bb.max.z-i.z],g=0;for(let w=1;w<6;w++)b[w]<b[g]&&(g=w);g===0?i.x=I.bb.min.x:g===1?i.x=I.bb.max.x:g===3?i.y=I.bb.max.y:g===4?i.z=I.bb.min.z:i.z=I.bb.max.z,h.copy(i.applyMatrix4(I.mat)),m&&(d.set(g===0?-1:g===1?1:0,g===3?1:0,g===4?-1:g===5?1:0).transformDirection(I.mat),c(m,d))}for(let I of r.lines){if(h.y>I.top)continue;let b=I.bx-I.ax,g=I.bz-I.az,w=b*b+g*g||1,E=Math.min(1,Math.max(0,((h.x-I.ax)*b+(h.z-I.az)*g)/w)),v=h.x-(I.ax+E*b),l=h.z-(I.az+E*g),y=Math.hypot(v,l);if(y<I.r){let B=I.r/Math.max(y,1e-4);h.x=I.ax+E*b+v*B,h.z=I.az+E*g+l*B,m&&y>1e-4&&c(m,d.set(v/y,0,l/y))}}let x=r.trunk;if(x&&h.y<x.top){let I=h.x-x.x,b=h.z-x.z,g=Math.hypot(I,b);if(g<x.r){let w=x.r/Math.max(g,1e-4);h.x=x.x+I*w,h.z=x.z+b*w,m&&g>1e-4&&c(m,d.set(I/g,0,b/g))}}let p=Math.max(1.2,s(h.x,h.z)+r.eye);h.y<p&&(h.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,groundY:s,registerBox:u,registerLine:A,buildGroundGrid:a,collideCamera:f}}function kp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:s,fov0:i,touchFirst:d,onHeroKey:u,groundY:A=null,locked:c=()=>!1}){let f=o,m=0,h={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:i};function x(){let k=new j;e.getWorldDirection(k),h.pitch=Math.asin(zt.clamp(k.y,-1,1)),h.yaw=Math.atan2(-k.x,-k.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let p={f:0,r:0},I=!1;function b(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,f.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let g=k=>{k.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",k=>{if(!(c()||!h.on||k.button>1)&&(k.pointerType==="touch"&&b(),!h.drag)){h.drag=!0,h.dragId=k.pointerId,h.lastX=k.clientX,h.lastY=k.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(k.pointerId)}catch{}}}),addEventListener("pointermove",k=>{if(c()||!h.on||!h.drag||k.pointerId!==h.dragId)return;let F=k.pointerType==="touch"?.003:.0016,L=z=>Math.max(-150,Math.min(150,z));h.lookX-=L(k.clientX-h.lastX)*F,h.lookY-=L(k.clientY-h.lastY)*F,h.lastX=k.clientX,h.lastY=k.clientY}),addEventListener("pointerup",g),addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("contextmenu",k=>{k.preventDefault(),h.drag&&g({pointerId:h.dragId})});let w=r.querySelector(".knob"),E={id:-1,cx:0,cy:0,R:40};function v(k){let F=k.clientX-E.cx,L=k.clientY-E.cy,z=Math.hypot(F,L),H=Math.min(z/E.R,1),P=z>0?F/z:0,N=z>0?L/z:0,G=H<.12?0:(H-.12)/.88;p.r=P*G,p.f=-N*G,w.style.transform=`translate(${(P*H*E.R).toFixed(1)}px, ${(N*H*E.R).toFixed(1)}px)`}function l(k){k&&k.pointerId!==E.id||(E.id=-1,p.f=p.r=0,r.classList.remove("live"),w.style.transform="")}r.addEventListener("pointerdown",k=>{if(c()||E.id>=0)return;b();let F=r.getBoundingClientRect();E.cx=F.left+F.width/2,E.cy=F.top+F.height/2,E.id=k.pointerId,r.classList.add("live");try{r.setPointerCapture(k.pointerId)}catch{}v(k),k.preventDefault()}),r.addEventListener("pointermove",k=>{k.pointerId===E.id&&v(k)}),r.addEventListener("pointerup",l),r.addEventListener("pointercancel",l),r.addEventListener("lostpointercapture",l),d&&b();function y(k){if(c())return;let L=k>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!T()?1:1-Math.exp(-k*14),z=h.lookX*L,H=h.lookY*L;h.lookX-=z,h.lookY-=H,h.yaw+=z,h.pitch=zt.clamp(h.pitch+H,-1.25,1.25);let P=h.yaw,N=h.pitch,G=Math.cos(N),O=h.ground&&h.ground.update(e.position,k),K=!!(O&&O.walk),U=K?R.set(-Math.sin(P),0,-Math.cos(P)):R.set(-Math.sin(P)*G,Math.sin(N),-Math.cos(P)*G),q=_.set(Math.cos(P),0,-Math.sin(P)),W=M.set(0,0,0);S.w&&W.add(U),S.s&&W.sub(U),S.d&&W.add(q),S.a&&W.sub(q),(p.f||p.r)&&W.addScaledVector(U,p.f).addScaledVector(q,p.r);let V=W.lengthSq()>0,oe=A?A(e.position.x,e.position.z):0,te=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,ae=O?O.speed:18,$=ae+(Math.min(ae,9)-ae)*te;if(V){let Z=W.length();W.multiplyScalar($*Math.min(Z,1)/Z)}let ee=V?4:6;if(V&&(m+=k,m>=.65&&f.classList.add("used")),h.vel.lerp(W,1-Math.exp(-k*ee)),!V&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,k),K)h.ground.constrain(e.position,h.vel,k);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let Z=e.position.x-14.5,de=e.position.z,Ae=Math.hypot(Z,de);Ae>300&&(e.position.x=14.5+Z*300/Ae,e.position.z=de*300/Ae)}h.roll=0,e.rotation.set(N,P,0,"YXZ"),K||s(h.vel),t.target.copy(e.position).addScaledVector(U,60)}let B=new Set(["w","a","s","d"]);function C(k){return k instanceof Element&&!!k.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",k=>{if(c()||k.repeat||k.isComposing||k.metaKey||k.ctrlKey||k.altKey||C(k.target))return;let F=k.key.toLowerCase();if(F==="h"){h.ground?.guiding||u();return}B.has(F)&&(S[F]=!0,f.querySelector(`[data-key="${F}"]`).classList.add("held"),k.preventDefault())}),addEventListener("keyup",k=>{let F=k.key.toLowerCase();B.has(F)&&(S[F]=!1,f.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function Q(){for(let k in S)S[k]=!1;f.querySelectorAll(".held").forEach(k=>k.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),l()}addEventListener("blur",Q),addEventListener("focusin",k=>{C(k.target)&&Q()}),addEventListener("visibilitychange",()=>{document.hidden&&Q()});let R=new j,_=new j,M=new j;function D(k){if(c()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),_.set(-R.z,0,R.x);let F=Math.max(t.getDistance(),8)*.2*k;M.set(0,0,0),S.w&&M.addScaledVector(R,F),S.s&&M.addScaledVector(R,-F),S.d&&M.addScaledVector(_,F),S.a&&M.addScaledVector(_,-F),e.position.add(M),t.target.add(M);let L=t.target.x-14.5,z=t.target.z,H=Math.hypot(L,z);if(H>260){let P=260/H,N=new j(L*(P-1),0,z*(P-1));t.target.add(N),e.position.add(N)}}function T(){return S.w||S.a||S.s||S.d||!!(p.f||p.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:p,KEYS:S,syncFromCamera:x,fly:y,walk:D,releaseMovement:Q,enableTouch:b,active:T,get touchActive(){return I}}}function Tp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:s,light:i=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||i;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let A=M=>Math.min(M,i?1:u?1.5:2),c=A(devicePixelRatio),f=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,m=f(),h=u?2e6:42e5,x=M=>{let D=innerWidth*innerHeight*M*M;return D>h?M*Math.sqrt(h/D):M},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function b(){e.setDrawingBufferSize(innerWidth,innerHeight,x(m)),s()}function g(M){m=M,b()}let w,E=!1;function v(){clearTimeout(w),E=!1,w=setTimeout(()=>{E=innerWidth>0&&innerHeight>0},100)}function l(){return E?(E=!1,b(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=A(devicePixelRatio),m=Math.min(f(),I),v(),y()},{once:!0})}y();function B(M){let D=[];if(M.dpr!==void 0){if(M.dpr>=m)return null;let T=I;I=M.dpr,g(Math.min(m,I)),D.push(()=>{I=T,g(Math.min(f(),I))})}if(M.mirror){let T=a();if(!T)return null;let k=T.width;T.setSize(M.mirror,M.mirror),D.push(()=>T.setSize(k,k))}if(M.shadow){let T=r.shadow;r.shadow=Math.min(r.shadow||4096,M.shadow),D.push(()=>{r.shadow=T})}if(M.mirrorHalf){let T=r.mirrorHalf;r.mirrorHalf=!0,D.push(()=>{r.mirrorHalf=T})}if(M.shadowHold){let T=r.shadowHold;r.shadowHold=!0,D.push(()=>{r.shadowHold=T})}if(M.kuwHalf&&d.kuwHalf){let T=d.kuwHalf(!0);D.push(()=>d.kuwHalf(T))}if(M.samples!==void 0&&d.samples){let T=d.samples(M.samples);D.push(()=>d.samples(T))}if(M.bladeNear!==void 0&&d.bladeNear){let T=d.bladeNear(M.bladeNear);D.push(()=>d.bladeNear(T))}return p.applied.push(M),console.info("tier: "+JSON.stringify(M)+" (late frames)"),()=>{for(let T of D)T();p.applied.splice(p.applied.lastIndexOf(M),1),console.info("tier: back from "+JSON.stringify(M))}}let C=2e3,S=1e4;function Q(M){return M.sort((D,T)=>D-T),M[Math.floor(M.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let M=[],D=0,T=performance.now(),k=F=>{let L=F-T;T=F,L>0&&L<200&&(M.push(L),D+=L),D>=C&&M.length>=30&&(p.period=Math.min(p.period,Q(M)),M.length=0,D=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(k)};requestAnimationFrame(F=>{T=F,requestAnimationFrame(k)})}function R(M,D,T=20){if(M>=200||(p.dts.push(M),p.span+=M,p.span<C||p.dts.length<30))return;let k=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,Q(k));let F=Math.max(1.5*p.period,T),L=0;for(let H of k)H>F&&L++;if(p.late=L/k.length,p.late>.2){if(p.calm=0,D-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let H=p.step++,P=B(p.ladder[H]);if(P){p.undo.push({i:H,undo:P}),p.lastDown=D;break}}return}p.calm=p.late<.02?p.calm+C:0;let z=p.undo[p.undo.length-1];p.calm<S||!z||(p.ups[z.i]||0)>=2||(p.undo.pop(),z.undo(),p.step=z.i,p.ups[z.i]=(p.ups[z.i]||0)+1,p.calm=0,p.lastStepUp=D)}return{memory:u,light:i,TIER:p,get dpr(){return m},fitDpr:x,applyDpr:g,tierApply:B,tierStep:R,wholeLadder:()=>{for(let M of p.ladder)B(M);p.step=p.ladder.length},requestResize:v,resizeForFrame:l,get resizePending(){return E}}}function pf(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Dp(e){let n=new Uint8Array(131072),o=30263;function r(c,f){let m=new Float32Array(c*f);for(let h=0;h<m.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,m[h]=o/4294967296-.5;return(h,x)=>{let p=h*c/256,I=x*f/256,b=Math.floor(p),g=Math.floor(I),w=p-b,E=I-g,v=l=>m[l*c+b]*(1-w)+m[l*c+(b+1)%c]*w;return v(g)*(1-E)+v((g+1)%f)*E}}let a=r(256,256),s=r(108,132),i=r(36,95),d=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let f=0;f<256;f++){let m=2*(c*256+f),h=i(f,c);n[m]=u(.54*a(f,c)+.67*s(f,c)+.38*h),n[m+1]=u(1.08*d(f,c)+.46*h)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function zp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Ir(2,2,{minFilter:Ot,magFilter:Ot,colorSpace:Eo,samples:t});o.depthTexture=new Wi(2,2),o.depthTexture.type=xA;let r=new Na,a=new FA(-1,1,1,-1,0,1),s=new xt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Dp(Ye)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ze(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Re(new No(2,2),s));let i=n,d,u;function A(){let y=i?Ot:jn,B={type:Fo,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Ir(2,2,{...B,minFilter:jn,magFilter:jn}),u=new Ir(2,2,B)}A();let c=new xt({glslVersion:ql,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:`varying vec2 vUv;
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
      }`}),f=new xt({glslVersion:ql,uniforms:{tA:{value:null},uStep:{value:new ze}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Na,h=new Na;m.add(new Re(new No(2,2),c)),h.add(new Re(new No(2,2),f));let x=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();x||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(B,C);let S=i?.5:1;d.setSize(Math.ceil(B*S),Math.ceil(C*S)),u.setSize(d.width,d.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(B,C)}p();function I(y,B,C){s.uniforms.uNear.value=B.near,s.uniforms.uFar.value=B.far,e.setRenderTarget(o),e.render(y,B);let S=x&&!C.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(S){let _=c.uniforms;_.tA.value=o.texture,_.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(m,a),f.uniforms.tA.value=d.texture,f.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,a),s.uniforms.tBox.value=u.texture}let Q=s.defines,R=s.uniforms.uCel.value>.001?1:0;(Q.FAST!==+S||Q.CEL!==R)&&(Q.FAST=+S,Q.CEL=R,s.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function b(y,B,C=null,S=[]){let Q=e.getRenderTarget(),R=y.fog;try{e.setRenderTarget(o);let _=C?e.compileAsync(g(C),B,y):e.compileAsync(y,B),M=null;try{y.fog=null,M=S.length&&e.compileAsync(g(S),B,y)}finally{y.fog=R}let D=x&&Promise.all([m,h].map(k=>e.compileAsync(k,a)));e.setRenderTarget(null),s.defines.FAST=+x;let T=e.compileAsync(r,a);await Promise.all([_,M,D,T])}finally{e.setRenderTarget(Q)}}let g=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function w(y,B,C){let S=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(g([y]),C,B)}finally{e.setRenderTarget(S)}}function E(y){o.samples!==y&&(o.samples=y,o.dispose())}function v(y){i!==!!y&&(i=!!y,A(),p())}return{material:s,resize:p,render:I,prepare:b,prepareOne:w,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:E,setKuwaharaHalf:v,get kuwaharaHalf(){return i},get samples(){return o.samples},get target(){return o}}}function Al(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function _p(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-Al(8,32,a)*(1-Al(.06,.16,(t.y-.02)/a))}function Lp(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:s,height:i,data:d}=r,u=(t.x-a.x)*s/a.z-1,A=(t.z-a.y)*i/a.w-1;if(!(u>=-.5&&A>=-.5&&u<s-1&&A<i-1))return n;let c=Math.max(0,u),f=Math.max(0,A),m=Math.floor(c),h=Math.floor(f),x=c-m,p=f-h,I=4*(m+h*s)+3,b=I+4*s,g=d[I]+(d[I+4]-d[I])*x,w=d[b]+(d[b+4]-d[b])*x,E=8-(g+(w-g)*p)*(16/255),v=Al(2.9,6.3,E)*(1-Al(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*v}var bi=class e extends Re{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Gi;let o=this,r=n.color!==void 0?new lt(n.color):new lt(8355711),a=n.textureWidth||512,s=n.textureHeight||512,i=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new Oi,c=new j,f=new j,m=new j,h=new et,x=new j(0,0,-1),p=new gt,I=new j,b=new j,g=new gt,w=new et,E=new et,v=this.camera,l=new Ir(a,s,{samples:u,type:Fo}),y=new et;this.projectionInverse=y,n.soft&&(l.texture.generateMipmaps=!0,l.texture.minFilter=Ni,l.depthTexture=new Wi(a,s));let B=new xt({name:d.name!==void 0?d.name:"unspecified",uniforms:LA.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});B.uniforms.tDiffuse.value=l.texture,B.uniforms.color.value=r,B.uniforms.textureMatrix.value=w,this.material=B,this.onBeforeRender=function(C,S,Q){if(o.holdAll&&!o.holdDirection||(f.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(Q.matrixWorld),h.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(h),I.subVectors(f,m),I.dot(c)>0))return;if(I.reflect(c).negate(),I.add(f),h.extractRotation(Q.matrixWorld),x.set(0,0,-1),x.applyMatrix4(h),x.add(m),b.subVectors(f,x),b.reflect(c).negate(),b.add(f),v.position.copy(I),o.holdAll){v.updateMatrixWorld(),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(E),w.multiply(v.matrixWorldInverse),w.multiply(o.matrixWorld);return}if(v.up.set(0,1,0),v.up.applyMatrix4(h),v.up.reflect(c),v.lookAt(b),v.far=Q.far,v.updateMatrixWorld(),v.projectionMatrix.copy(Q.projectionMatrix),v.projectionMatrix.elements[8]*=-1,o.margin>1){let k=v.projectionMatrix.elements,F=o.margin;k[0]/=F,k[5]/=F,k[8]/=F,k[9]/=F}{let k=v.projectionMatrix.elements,F=k[14]/(k[10]-1),L=6e4;k[10]=-(L+F)/(L-F),k[14]=-2*L*F/(L-F)}E.copy(v.projectionMatrix),w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(v.projectionMatrix),w.multiply(v.matrixWorldInverse),w.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(c,f),A.applyMatrix4(v.matrixWorldInverse),p.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let R=v.projectionMatrix;if(g.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],g.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],g.z=-1,g.w=(1+R.elements[10])/R.elements[14],p.multiplyScalar(2/p.dot(g)),R.elements[2]=p.x,R.elements[6]=p.y,R.elements[10]=p.z+1-i,R.elements[14]=p.w,o.holdTexture)return;y.copy(R).invert(),o.visible=!1;let _=C.getRenderTarget(),M=C.xr.enabled,D=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(l),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,v),C.xr.enabled=M,C.shadowMap.autoUpdate=D,C.setRenderTarget(_);let T=Q.viewport;T!==void 0&&C.state.viewport(T),o.visible=!0},this.getRenderTarget=function(){return l},this.dispose=function(){l.dispose(),o.material.dispose()}}};bi.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Fp(e){let t=null,n=!1,o=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(i){return i||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(i){t||i<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),a=i+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Hp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Np({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:s,sun:i,dev:d=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:c,LOD:f,knobs:m,applyBladeLod:h,skip:x=[],leaf:p=null,holdFrame:I=null,lods:b=null}}){let g=new bi(new qi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});g.margin=o?1.12:1;{let D=e.getContext();!D.getExtension("EXT_color_buffer_float")&&!D.getExtension("EXT_color_buffer_half_float")&&(g.getRenderTarget().texture.type=go)}g.rotation.x=-Math.PI/2,g.position.set(14.5,.02,0);let w=g.material;w.uniforms.uTime=r,Object.assign(w.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),w.uniforms.uBoatPointCount={value:0},w.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},w.uniforms.uBoatCenter={value:new ze},s.then(D=>{P5(D).forEach((T,k)=>w.uniforms.uBoatPlanes.value[k].set(...T)),w.uniforms.uBoatCenter.value.set(...D.center),w.uniforms.uBoatPointCount.value=D.polygon.length}).catch(D=>console.error(D));let E=g.getRenderTarget(),v=Fp(e.getContext()),l=-1/0;Object.assign(w.uniforms,{tMirrorDepth:{value:E.depthTexture},uMirrorProjInv:{value:g.projectionInverse},uMirrorRad:{value:new ze(1,1)},uMirrorSize:{value:new ze(E.width,E.height)},uSoft:{value:new ze(.008,1)}}),w.uniforms.uSun=i;let y=Array.from({length:6},()=>new gt(0,0,0,0));w.uniforms.uRip={value:y},w.uniforms.uGlitter={value:new gt(.1,1.05,.14,.78)},Object.assign(w.uniforms,{uBoatAxis:bt.axis,uBoatHeave:bt.heave,uBoatRoll:bt.roll,uBoatPitch:bt.pitch}),w.uniforms.uCamF={value:new ze(0,-1)},w.uniforms.uVfov={value:zt.degToRad(t.fov)},w.uniforms.uCamPitch={value:0},u&&Object.assign(w.uniforms,u.uniforms,{uBedTile:zn.bed}),o&&(w.defines=Object.assign(w.defines||{},{CHEAP_WATER:""}));for(let D of d)w.defines=Object.assign(w.defines||{},{["WDEV_"+D.toUpperCase()]:""});g.updateMatrixWorld(!0),w.uniforms.uSeaWorldInverse={value:g.matrixWorld.clone().invert()},w.polygonOffset=!1,u&&(w.blending=mA,w.blendSrcAlpha=pA,w.blendDstAlpha=gA),w.vertexShader=`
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
      radius+=vec2(1.52/${(2*qo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,w.fragmentShader=`
    ${xo}
    ${u?`#define WATER_GROUND
`+lr+o1:""}
    ${nu}
    ${h0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ci}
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



      float solid = 0.0;
      #ifndef WDEV_NOSOFT
      {
        vec2 sd = vec2(st.x, min(st.y, yTop));
        float z = texture2D(tMirrorDepth, sd).r;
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
          const float BOX = ${(2*qo.half).toFixed(1)};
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
        col += vec3(.80,.78,.70)*see*shallow*litSun*smoothstep(.25,.9,coast)*bedSpark(vWorld.xz,normalize(vec2(-toP.z,toP.x)+1e-5),uTime,planePx);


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

      col = mix(col, vec3(0.600,0.570,0.540), smoothstep(1400.0, 2500.0, d));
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
      col*=1.-vec3(.31,.245,.17)*pierContact(vWorld.xz);
      #ifdef LOOK_ROWS


      float gold=smoothstep(-.06,.15,refl.r-refl.b);
      col*=1.-vec3(.161,.134,.102)*trough;
      float lightEdge = smoothstep(2.6,8.,ang) * (1.-.75*shelter);
      col+=mix(vec3(.065,.085,.105),vec3(.163,.114,.072),gold)
          * (.58*crest + lightEdge*(.21*crest+1.25*lip));
      #endif
      if (inBoat) discard;
      col*=1.-vec3(.25,.18,.12)*hullShade;
      gl_FragColor = vec4(srgb2lin(col), 1.-transmission);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;{let D=g.onBeforeRender,T=new uo,k=new et,F=[];g.drawMirror=function(...z){if(m.noMirror)return;let H=m.mirrorHoldMode!=="texture";g.holdAll=C&&H,g.holdDirection=m.mirrorHoldMode==="direction",g.holdTexture=C&&!H;let P=()=>{D.apply(this,z);let K=g.camera.projectionMatrix.elements;w.uniforms.uMirrorRad.value.set(K[0]/2,K[5]/2),w.uniforms.uMirrorSize.value.set(E.width,E.height)};if(C){(!g.holdAll||g.holdDirection)&&P();return}S.copy(t.matrixWorld),Q.copy(t.projectionMatrix),l=performance.now(),b&&b.mirror(),A.value=1;let N=a.lite.value;N&&m.mirrorPlain!==!1&&(a.lite.value=2);let G=c.value;m.mirrorKeep===void 0&&(c.value=Lp(u,t.position,G,o));let O=m.mirrorKeep===void 0?_p(u,t.position):0;h(t,c.value,f.value>=.5,m.lodRangeOff,!0,O),p&&p.mirror();for(let K of x)F.push(K.visible),K.visible=!1;try{P()}finally{A.value=0,a.lite.value=N,c.value=G;for(let K=x.length-1;K>=0;K--)x[K].visible=F.pop();p&&p.main(),b&&b.main(),h(t,1,f.value>=.5,m.lodRangeOff)}};let L=n.onAfterShadows;n.onAfterShadows=function(z,H,P){L&&L.apply(this,arguments),!(P!==t||!g.visible)&&(k.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),T.setFromProjectionMatrix(k),(!g.frustumCulled||T.intersectsObject(g))&&g.drawMirror(z,H,P))},g.onBeforeRender=function(z,H,P){P===t&&v.begin(performance.now())},g.onAfterRender=function(z,H,P){P===t&&v.end()}}g.renderOrder=1,n.add(g);let B=new j,C=!1,S=new et,Q=new et,R=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(I?I():(_++&1)===1),_=0;function M(D,T,k=!1,F=null){let L=F?Math.hypot(D.position.x-F.x,D.position.z-F.z):1/0,z=k?0:zt.smoothstep(L,3.2,6.4);T.value=g.position.y=.02+z*(_u(w.uniforms.uTime.value)-.02),g.updateMatrixWorld(),w.uniforms.uSeaWorldInverse.value.copy(g.matrixWorld).invert(),D.updateWorldMatrix(!0,!1);let H=S.equals(D.matrixWorld)&&Q.equals(D.projectionMatrix),P=v.update(H),N=performance.now()-l;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=R()&&(m.mirrorHold!=null||H):C=Hp(H,P,N,o,R()),!(C&&m.mirrorHoldMode!=="texture")&&(D.getWorldDirection(B),g.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),g.material.uniforms.uVfov.value=zt.degToRad(D.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),g.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:g,updateCamera:M,ripples:y}}function P5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,s]=e[(r+1)%e.length],i=Math.hypot(a-n,s-o);if(!i)return[0,0,1];let d=(s-o)/i,u=(n-a)/i;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var Pp=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),gf={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Yo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in gf);function vf(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in gf){let i=gf[t],d=o.rows,u=o.ids,A=(c,f)=>d[u.getX(c)*20+i+f];return{count:u.count,getX:c=>A(c,0),getY:c=>A(c,1),getZ:c=>A(c,2)}}let r=e.attributes[t+"q"],a=e.userData.quantGpu&&e.userData.quantGpu[t];if(!r||!a)return null;let s=(i,d)=>a.c[d]+a.h[d]*r.getComponent(i,d);return{count:r.count,getX:i=>s(i,0),getY:i=>s(i,1),getZ:i=>s(i,2)}}var ul=new Map;async function Gp(e,t,n){let o=e.userData.treeTable,r=e.attributes._tree_id;if(!o||!r)return;let a=ul.get(o);if(!a){let s=t.getObjectByName(o),i=s&&(s.geometry||s.children[0]?.geometry);if(!i){console.warn("tree table missing: "+o);return}let d=p=>{let I=p==="_BROOT"?"position":p.toLowerCase(),b=i.attributes[I]||i.attributes[I+"q"],g=i.userData.quant&&i.userData.quant[p==="_BROOT"?"POSITION":p]||i.userData.quantGpu&&i.userData.quantGpu[I],w=b.isInterleavedBufferAttribute?b.data.array:b.array,E=w instanceof Int16Array;return{count:b.count,n:b.itemSize,get:(v,l)=>E?g.c[l]+g.h[l]*b.getComponent(v,l):b.getComponent(v,l)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(d),A=u[0].count,c=new Float32Array(A*20);for(let p=0;p<A;p++){n&&!(p%2048)&&await n();let I=p*20;for(let b of u)for(let g=0;g<b.n;g++)c[I++]=b.get(p,g)}let f=1024,m=Math.ceil(A*5/f),h=new Float32Array(f*m*4);h.set(c.subarray(0,Math.min(c.length,f*m*4)));let x=new Ro(h,f,m,Ho,Kr);x.magFilter=x.minFilter=jn,x.needsUpdate=!0,a={rows:c,tex:x,n:A,uniforms:{uTreeTab:{value:x},uTreeTabW:{value:f}}},ul.set(o,a),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${A} records, ${f}x${m} float texels`)}e.userData.treeRows={rows:a.rows,ids:r}}function Op(e,t){let n=e.userData.treeRows&&ul.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let r=0;r<n.n;r++)n.rows[r*20+19]=t[r],r*20+19<o.length&&(o[r*20+19]=t[r]);return n.tex.needsUpdate=!0,!0}var va=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function xf(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...ul.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[r,a]of Object.entries(o)){let s=t[r];s&&(n["u"+a+"C"]={value:s.c.length===1?s.c[0]:new j(...s.c)},n["u"+a+"H"]={value:s.h.length===1?s.h[0]:new j(...s.h)})}return{__define:"TREE_Q",...n}}var dl=.008333333333333333,yf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Wp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function qp(){return{remainder:0,trunk:Wp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Wp(.53+.3*yf(t),.3+.12*yf(t+9),.95+.35*yf(t+3),2.2))}}function Up(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let i=0;i<2;i++)e.a[i]=a*t[i]-s*e.d[i]-2*e.damping*e.w*e.v[i]-.24*(n?.[i]||0),e.v[i]+=e.a[i]*o,e.d[i]+=e.v[i]*o}function Vp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=dl;)Up(e.trunk,n,null,dl),e.branches.forEach((r,a)=>Up(r,o[a],e.trunk.a,dl)),e.remainder-=dl}var Bi={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Kp=`varying vec3 vSnag;
float snagHash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
float snagNoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(snagHash(i),snagHash(i+vec2(1.,0.)),f.x),mix(snagHash(i+vec2(0.,1.)),snagHash(i+vec2(1.,1.)),f.x),f.y); }
`,Yp=`
 { vec2 o=vSnag.xz+vec2(.277,.046)*vSnag.y; float r=length(o), y=vSnag.y;
   if(r<.150&&y>-.47&&y<.30){
     vec2 e=o/max(r,1e-4); float on=(1.-smoothstep(.128,.148,r))*smoothstep(-.46,-.30,y);

     float splinter=snagNoise(e*9.+3.)*.6+snagNoise(e*23.)*.4, rim=-.018-.115*splinter*splinter-.030*step(.62,snagNoise(e*15.+7.))+.045*e.y;
     rim=min(rim,-.028+.012*splinter);
     if(y>rim) discard;
     float fibre=snagNoise(vec2(e.x*21.+e.y*17.,y*7.)), fine=snagNoise(vec2(e.x*47.-e.y*39.,y*19.+4.));
     vec3 torn=vec3(.50,.335,.19)*(.62+.46*fibre+.30*fine);
     if(!gl_FrontFacing) diffuseColor.rgb=torn*mix(.10,.92,smoothstep(-.21,-.02,y));
     else {
       float plate=snagNoise(e*5.2+vec2(y*3.1,-y*2.2)), crack=smoothstep(.30,.52,snagNoise(vec2(e.x*7.+e.y*2.3,e.y*7.-e.x*1.7)+vec2(.8*sin(y*13.),y*4.)));
       vec3 bark=uBarkFlat*mix(.48,1.22,crack)*(.72+.42*plate+.34*(fine-.5)+.22*(fibre-.5));
       bark=mix(bark,torn*1.05,smoothstep(-.026,-.006,y-rim+.012*(fine-.5)));
       diffuseColor.rgb=mix(diffuseColor.rgb,bark,on);
     }
   } }
`;function jp({wind:e,collide:t,treeDrop:n,names:o,build:r}){let a=null,s={base:3,height:17,cx:24,cz:3,tmp:new ze,bbox:null,dynamics:qp(),uTrunk:{value:new ze},uBranch:{value:Array.from({length:6},()=>new ze)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ze},uWidth:{value:12},init(I){this.bbox?this.bbox.union(I):this.bbox=I.clone(),I=this.bbox,this.base=I.min.y,this.height=I.max.y-I.min.y,this.cx=(I.min.x+I.max.x)/2,this.cz=(I.min.z+I.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(I.max.x-I.min.x,I.max.z-I.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(I){let b=e();b.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let g=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let w=Array.from({length:6},(E,v)=>{let l=v*2.39996323;return b.at(this.cx+Math.cos(l)*this.uWidth.value*.3,this.base+this.height*(.42+v*.095),this.cz+Math.sin(l)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Vp(this.dynamics,I,g,w),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((E,v)=>E.fromArray(this.dynamics.branches[v].d))}},i={centers:{value:Bi.centers.map(I=>new j(I[0],I[1]+n,I[2]))},radii:{value:Bi.radii.map(I=>new j(...I))},right:{value:new j(...Bi.right)},depth:{value:new j(...Bi.depth)}},d=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(I){if(I&&I.isCompressedTexture){I.userData.bled=!0;return}if(!I||!I.image||I.userData.bled)return;let b=performance.now(),g=I.image.width,w=I.image.height,E=document.createElement("canvas");E.width=g,E.height=w;let v=E.getContext("2d",{willReadFrequently:!0});v.drawImage(I.image,0,0);let l=v.getImageData(0,0,g,w),y=l.data,B=g*w,C=new Float32Array(B),S=0,Q=0,R=0,_=0;for(let F=0;F<B;F++){let L=y[F*4],z=y[F*4+1],H=y[F*4+2],P=(Math.max(L,z,H)-Math.min(L,z,H))/255,N=Math.min(Math.max((P-.05)/.07,0),1),G=N*N*(3-2*N);C[F]=G,G>.95&&(S+=L,Q+=z,R+=H,_++)}let M=S/Math.max(_,1),D=Q/Math.max(_,1),T=R/Math.max(_,1),k=228;for(let F=0;F<B;F++){let L=C[F],z=F*4;if(L<.5)y[z]=M,y[z+1]=D,y[z+2]=T;else if(L<1)for(let H=0;H<3;H++)y[z+H]=Math.min(255,Math.max(0,(y[z+H]-(1-L)*k)/L));y[z+3]=Math.round(L*255)}v.putImageData(l,0,0),I.image=E,I.needsUpdate=!0,I.userData.bled=!0,console.info(`leaf atlas: ${_} leaf texels of ${B}, backdrop -> (${M|0},${D|0},${T|0}), ${(performance.now()-b).toFixed(0)} ms`)}let A={mask:{value:null},box:{value:new gt(0,0,1,1)}};{let I=ha;A.box.value.set(I.x0,I.y0,1/(I.x1-I.x0),1/(I.y1-I.y0)),a=new Promise((b,g)=>new Xn().load("./tree-crown-mask.png?v="+r,w=>{w.minFilter=Ot,w.magFilter=Ot,w.generateMipmaps=!1,w.wrapS=Yn,w.wrapT=Yn,w.colorSpace=br,b(w)},void 0,g)).catch(b=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",b);let g=document.createElement("canvas");g.width=g.height=1;let w=g.getContext("2d");w.fillStyle="rgb(255,128,0)",w.fillRect(0,0,1,1);let E=new Ui(g);return E.colorSpace=br,E})}let c=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



    vec3 limbCurve(vec3 p) {
      vec3 d=p-vec3(30.8,10.,-3.1);
      float branch=smoothstep(5.2,8.2,p.y);
      float leader=smoothstep(10.8,14.8,p.y);
      float low=1.-smoothstep(8.7,11.8,p.y);
      float reach=dot(d.xz,d.xz);
      float bend=.32*sin(1.04*p.y+.34*d.z)-.18*sin(.81*p.y+.5*d.x);
      float drift=.2*sin(1.4*d.x+.47*p.y);
      vec3 sweep=vec3(bend+.5*leader-d.x*(.11+.2*leader),
         -.036*reach*low+.18*d.x*leader+drift,
         .24*d.x-.15*d.z+.38*sin(.83*p.y));
      return branch*sweep;
    }
    vec2 crownSpread(vec2 pxz, vec2 c) {
      vec2 d = pxz - c;
      float leftness = 1.0 - smoothstep(-2.0, 0.5, pxz.x - c.x);
      return d * 0.18 + vec2(0.0, d.y * 0.35 * leftness);
    }
  `,f=`varying float vGirth; varying vec3 vSnag;
`,m=`
 vSnag = position-vec3(29.601,5.352,-3.012);
#ifdef TREE_TAB
 vGirth = treeRow(4).w > 0.0 ? treeRow(4).w : 1.0;   // (0: no sidecar - thick)
#else
 vGirth = 1.0;
#endif
`,h=`
    vec2 shift=crownSpread(position.xz,uTreeC)*smoothstep(uCrownBox.y+1.,uCrownBox.y+4.5,position.y);


    vec3 cut=position-vec3(29.601,5.352,-3.012);
    if (abs(cut.y)<.53 && cut.x<.22 && abs(cut.z)<.23) {
      vec2 centre=cut.xz+vec2(.277,.046)*cut.y;
      float zone=1.-smoothstep(.101,.146,length(centre));
      float roll=1.-smoothstep(.04,.157,abs(cut.y+.33));
      transformed.xz+=centre*zone*(.41*roll+.086*sin(centre.x*62.+cut.y));
      transformed.y+=zone*smoothstep(-.09,.0,cut.y)*(.016*sin(centre.y*51.)+.008*cos(centre.x*79.));
    }
    transformed.xz+=shift;
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,x=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function p(I,b,g,w=null,E=null){let v=null,l=null;if(I.traverse(ne=>{if(!ne.isMesh)return;let xe=ne.material?.name||"";xe.includes(o.bark)&&Yo(ne.geometry,"_sroot")?v=ne:xe.includes(o.leaf)&&Yo(ne.geometry,"_leaf_pivot")&&(l=ne)}),!v||!l||!A.mask.value||!g)return null;let y=va(v.geometry),B=va(l.geometry);if(!y||!B)return null;let C=performance.now(),S=A.mask.value.image,Q=S.width,R=S.height,_=document.createElement("canvas");_.width=Q,_.height=R;let M=_.getContext("2d",{willReadFrequently:!0});M.drawImage(S,0,0);let D=M.getImageData(0,0,Q,R).data,T=A.box.value,k=s.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),L=(ne,xe)=>{let ue=F((ne-T.x)*T.z),Me=F((xe-T.y)*T.w),Y=Math.min(Q-1,Math.floor(ue*Q)),fe=Math.min(R-1,Math.floor((1-Me)*R));return D[(fe*Q+Y)*4]/255},z=(ne,xe)=>{let ue=F((ne-T.x)*T.z)*Q-.5,Me=(1-F((xe-T.y)*T.w))*R-.5,Y=Math.floor(ue),fe=Math.floor(Me),Ce=ue-Y,_e=Me-fe,ke=(tt,$e)=>D[(Math.min(R-1,Math.max(0,$e))*Q+Math.min(Q-1,Math.max(0,tt)))*4]/255;return(ke(Y,fe)*(1-Ce)+ke(Y+1,fe)*Ce)*(1-_e)+(ke(Y,fe+1)*(1-Ce)+ke(Y+1,fe+1)*Ce)*_e},H=(ne,xe,ue)=>{let Me=F((ue-ne)/(xe-ne));return Me*Me*(3-2*Me)},P=ne=>ne+(ne-k.x)*.18,N=(ne,xe)=>{let ue=xe-k.y,Me=1-H(-2,.5,ne-k.x);return xe+(ue*.18+ue*.35*Me)},G=.25,O=2,K=T.x-1,U=T.y-1,q=k.y-8,W=Math.ceil(18/G),V=Math.ceil(20/G),oe=Math.ceil(16/G),te=new Uint8Array(W*V*oe),ae=new Uint8Array(te.length),$=l.geometry.attributes._tree_id,ee=new Uint32Array(g.n1);for(let ne=0;ne<$.count;ne+=3)ee[$.getX(ne)]++;let Z=new Uint32Array(g.nu),de=0;for(let ne=0;ne<ee.length;ne++){if(E&&!(ne%2048)&&await E(),!ee[ne]||w&&w(ne))continue;let xe=ne*20,ue=B[xe+18];if(ue>b)continue;let Me=B[xe+12],Y=B[xe+13],fe=P(Me);if(ue>b*H(.1,.35,L(fe,Y)))continue;let Ce=g.unitOf1[ne],_e=N(Me,B[xe+14]);Ce===65535?de+=ee[ne]:Z[Ce]+=ee[ne];let ke=Math.floor((fe-K)/G),tt=Math.floor((Y-U)/G),$e=Math.floor((_e-q)/G);if(ke>=0&&tt>=0&&$e>=0&&ke<W&&tt<V&&$e<oe){let Pe=($e*V+tt)*W+ke;if(ae[Pe])continue;ae[Pe]=1}for(let Pe=-O;Pe<=O;Pe++)for(let ct=-O;ct<=O;ct++)for(let Xe=-O;Xe<=O;Xe++){if(Pe*Pe+ct*ct+Xe*Xe>O*O+1)continue;let he=ke+Pe,Ve=tt+ct,Ge=$e+Xe;he<0||Ve<0||Ge<0||he>=W||Ve>=V||Ge>=oe||(te[(Ge*V+Ve)*W+he]|=Pe*Pe+ct*ct+Xe*Xe<2?3:1)}}let Ae=v.geometry.attributes.position,ie=v.geometry.attributes._tree_id,ve=Ae.count,me=new Float32Array(g.nu*3),Se=new Int16Array(g.nu).fill(-1);for(let ne=0;ne<ve;ne++){let xe=ie.getX(ne),ue=g.unitOf0[xe];ue===65535||g.girth[xe]<=Se[ue]||(Se[ue]=g.girth[xe],me[ue*3]=Ae.getX(ne),me[ue*3+1]=Ae.getY(ne),me[ue*3+2]=Ae.getZ(ne))}let Ie=(ne,xe,ue,Me,Y)=>{let fe=Math.abs(y[ne+6])>1;return Math.hypot(ue-(fe?y[ne+6]:me[xe*3]),Me-(fe?y[ne+7]:me[xe*3+1]),Y-(fe?y[ne+8]:me[xe*3+2]))},Be=new Float32Array(ve),se=new Float32Array(g.nu),pe=new Uint32Array(g.nu),re=new Uint32Array(g.nu),le=new Uint8Array(g.nu),ge=new Uint8Array(g.nu),Qe=T.y+4.5;for(let ne=0;ne<ve;ne++){E&&ne%8192===0&&await E();let xe=ie.getX(ne),ue=g.unitOf0[xe];if(ue===65535)continue;let Me=xe*20,Y=y[Me+11]>=.5;pe[ue]++,ge[ue]||(ge[ue]=1,Y&&y[Me+7]>Qe&&z(y[Me+6],y[Me+7])<.4&&(le[ue]=1));let fe=Ae.getX(ne),Ce=Ae.getY(ne),_e=Ae.getZ(ne);if(Ce<Qe)continue;let ke=P(fe),tt=N(fe,_e),$e=Math.floor((ke-K)/G),Pe=Math.floor((Ce-U)/G),ct=Math.floor((tt-q)/G),Xe=$e>=0&&Pe>=0&&ct>=0&&$e<W&&Pe<V&&ct<oe,he=Xe?te[(ct*V+Pe)*W+$e]:0,Ve=!he,Ge=Be[ne]=Ie(Me,ue,fe,Ce,_e);if(he>1&&Ge>se[ue]&&(se[ue]=Ge),L(ke,Ce)<.45){re[ue]++;continue}Y&&Ve&&re[ue]++}let Te=new Float32Array(g.nu),Fe=new Uint32Array(g.nu).fill(4294967295);for(let ne=0;ne<g.n0;ne++)g.unitOf0[ne]!==65535&&(Fe[g.unitOf0[ne]]=ne*20);for(let ne=0;ne<g.nu;ne++){let xe=Fe[ne],ue=g.parent[ne]===65535?4294967295:Fe[g.parent[ne]];xe!==4294967295&&ue!==4294967295&&(Te[ne]=Ie(ue,g.parent[ne],y[xe+6],y[xe+7],y[xe+8]))}return{total:pe,out:re,rootOut:le,far:Be,leafy:se,on:Te,drawn:Z,drawnNone:de,ms:Math.round(performance.now()-C)}}return{Tree:s,TREE_VOLUME:i,CROWN:A,LEAF_CUTOUT:d,LEAF_SHAPE_DECL:c,BARK_DECL:f,BARK_SHAPE:h,LEAF_SHAPE:x,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>a.then(I=>{A.mask.value=I})}}var jo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},hl=["all","cross","off"],Jp="cross",O5=1314017364,W5=288;function Xp(e){let t=new DataView(e);if(t.getUint32(0,!0)!==O5)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),r=t.getUint32(16,!0),a=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),s=[0,1].map(m=>Array.from({length:8},(h,x)=>{let p=32+m*128+x*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),i=W5,d=m=>{let h=new Uint16Array(e,i,m);return i+=2*m,h},u=d(n),A=d(o),c=d(r),f=new Uint8Array(e,i,r);return i+=r,{n0:n,n1:o,nu:r,flat:a,samples:s,unitOf0:u,unitOf1:A,parent:c,flags:f,girth:new Uint8Array(e,i,n)}}function $p(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,r)=>e.samples[r].every(([a,s,i,d])=>Math.abs(o[a*20+6]-s)<.002&&Math.abs(o[a*20+7]-i)<.002&&Math.abs(o[a*20+8]-d)<.002))}function U5(e,t,n,o=.5,r=5){let a=t==="all"?jo.ALL:t==="cross"?jo.CROSS:0,s=new Uint8Array(e.nu),i=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=r);for(let u=0;u<e.nu;u++)e.flags[u]&jo.SECONDARY||(s[u]=e.flags[u]&a||i(u)?1:0);let d=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&jo.SECONDARY)&&!s[u]&&e.parent[u]!==jo.NONE&&(d[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&jo.SECONDARY&&(s[u]=i(u)&&!d[u]?1:0);return s}function q5(e,t,n,o=.3,r=25){if(!t?.far)return n;for(let a=0;a<e.nu;a++){let s=e.parent[a];!n[a]&&s!==jo.NONE&&t.drawn[a]<=r&&t.on[a]>t.leafy[s]+o&&(n[a]=1)}return n}function V5(e,t,n,o){if(!t?.far)return null;let{far:r,on:a}=t,s=Float32Array.from(t.leafy),i=new Uint8Array(r.length);for(let d=0;d<e.nu;d++){let u=e.parent[d];!n[d]&&u!==jo.NONE&&t.leafy[d]>0&&a[d]>s[u]&&(s[u]=a[d])}for(let d=0;d<i.length;d++){let u=e.unitOf0[o[d]];u!==jo.NONE&&r[d]>s[u]+.05&&(i[d]=1)}return i}function wf(e,t,n,o,r=null){let a=e,s=new a.constructor(a.length),i=0,d=A=>{let c=n[t[A]];return c!==jo.NONE&&o[c]===1},u=A=>r!==null&&r[a[A]]+r[a[A+1]]+r[a[A+2]]>0;for(let A=0;A<a.length;A+=3)!d(a[A])&&!d(a[A+1])&&!d(a[A+2])&&!u(A)&&(s[i++]=a[A],s[i++]=a[A+1],s[i++]=a[A+2]);return s.slice(0,i)}function Zp({data:e,bark:t,leaf:n,leafLod:o,leafRows:r,judge:a=()=>null,keepFull:s=!1}){let i=w=>{if(!w.isInterleavedBufferAttribute)return w.array;let E=new w.data.array.constructor(w.count);for(let v=0;v<w.count;v++)E[v]=w.getX(v);return E},d=i(t.geometry.attributes._tree_id),u=n?i(n.geometry.attributes._tree_id):null,A=t.userData.lod,c=t.geometry.index.constructor,f={near:(A?A.near:t.geometry.index).array,far:A&&A.far?A.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:f.near.length/3,barkFar:f.far?f.far.length/3:0,leaf:f.leaf?f.leaf.length/3:0},h=null,x={},p=new Map,I=w=>p.has(w)?p.get(w):p.set(w,a(w)).get(w),b=w=>r[u[w]*20+18];if(s)for(let w of hl)I(w);function g(w){if(w===h||!f)return x;let E=performance.now();h=w;let v=I(w),l=q5(e,v,U5(e,w,v)),y=w==="all"?jo.ALL:w==="cross"?jo.CROSS:0,B=V5(e,v,l,d),C=new c(wf(f.near,d,e.unitOf0,l,B),1),S=t.userData.lod;S?(S.near=C,f.far&&(S.far=new c(wf(f.far,d,e.unitOf0,l,B),1)),t.geometry.setIndex(S.on==="far"&&S.far?S.far:S.near)):t.geometry.setIndex(C);let Q=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(wf(f.leaf,u,e.unitOf1,l),1)),Q=n.geometry.index.count/3,o&&o.attach(n,b,!0));let R=p.get("off")||v,_=R?R.drawnNone:0,M=_;if(R)for(let L=0;L<e.nu;L++)_+=R.drawn[L],l[L]||(M+=R.drawn[L]);let D=0,T=0,k=0,F=0;for(let L=0;L<e.nu;L++){if(e.flags[L]&jo.SECONDARY){F+=l[L];continue}D++,T+=l[L],l[L]&&!(e.flags[L]&y)&&k++}return Object.assign(x,{mode:w,shoots:D,shootsDropped:T,judged:k,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:S&&f.far?[m.barkFar,S.far.count/3]:null,leaf:n?[m.leaf,Q]:null,leavesDrawn:R?+(M/Math.max(_,1)).toFixed(3):null,ms:Math.round(performance.now()-E),judgeMs:v?v.ms:0}),s||(f=null),x}return{apply:g,get mode(){return h},out:x,stats:w=>p.get(w)||null}}function e2({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let s=new qt,i={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let f=new JA("#ffedd2",.55);f.castShadow=!0,f.shadow.mapSize.set(4096,4096);let m=f.shadow.camera;m.left=-qo.half,m.right=qo.half,m.top=qo.half,m.bottom=-qo.half,m.near=qo.near,m.far=qo.far,f.shadow.bias=-8e-5,f.shadow.normalBias=.055;let h=new Ha;h.position.set(8,2,0),s.add(h),f.target=h,s.add(f),s.add(new jA("#f4f2e8","#aeb492",.45)),i.light=f,d(.5)}function d(f){i.t=f;let m=(f-.5)*Math.PI*.85,h=i.base.clone().applyAxisAngle(new j(0,1,0),m);t.value.copy(h).negate(),i.light.position.copy(h.multiplyScalar(-420)).add(i.light.target.position)}function u(f){n.value=f?1:0,o.value=f?1:0,f?e.add(s):e.remove(s)}function A(){if(!i.light)return;let f=a.shadow||4096;if(f!==i.light.shadow.mapSize.x){i.light.shadow.mapSize.set(f,f),i.light.shadow.map&&(i.light.shadow.map.dispose(),i.light.shadow.map=null);let m=4096/f;i.light.shadow.bias=-8e-5*m,i.light.shadow.normalBias=.055*m}}function c(){i.light&&(i.light.shadow.map&&(r.map.value=i.light.shadow.map.texture,r.matrix.value.copy(i.light.shadow.matrix),r.size.value.copy(i.light.shadow.mapSize)),r.on.value=s.parent===e&&i.light.shadow.map?1:0)}return{SUN:i,sunRig:s,placeSun:d,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:c}}var ml=e=>e.userData.castIndex||e.geometry.index;function t2({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),s=new qt,i=new WeakSet,d=new WeakMap,u=[],A=[],c=[],f=[],m=[],h=[],x=null,p=!0,I=[],b=new Yt,g=new j,w=new et,E=new j,v=!0,l=null,y=2,B=.1,C=3;function S(G,O,K,U,q=!1){let W=G.geometry;if(!W||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;b.copy(W.boundingSphere).applyMatrix4(G.matrixWorld);let V=O.camera,oe=K*V.zoom/(V.right-V.left),te=U*V.zoom/(V.top-V.bottom),ae=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,$=ae||q&&!G.customDepthMaterial?.52:y+B*b.radius,ee,Z;if((ae||q)&&W.boundingBox&&!W.boundingBox.isEmpty()){w.multiplyMatrices(O.matrix,G.matrixWorld);let me=w.elements;W.boundingBox.getCenter(g).applyMatrix4(w),W.boundingBox.getSize(E).multiplyScalar(.5),ee=(Math.abs(me[0])*E.x+Math.abs(me[4])*E.y+Math.abs(me[8])*E.z)*K+$*oe,Z=(Math.abs(me[1])*E.x+Math.abs(me[5])*E.y+Math.abs(me[9])*E.z)*U+$*te}else g.copy(b.center).applyMatrix4(O.matrix),ee=(b.radius+$)*oe,Z=(b.radius+$)*te;let de=Math.max(0,Math.floor(g.x*K-ee)-C),Ae=Math.min(K,Math.ceil(g.x*K+ee)+C),ie=Math.max(0,Math.floor(g.y*U-Z)-C),ve=Math.min(U,Math.ceil(g.y*U+Z)+C);return isFinite(de+ie+Ae+ve)?Ae>de&&ve>ie?[de,ie,Ae,ve]:[0,0,0,0]:null}let Q=G=>(G[2]-G[0])*(G[3]-G[1]);function R(G,O){G[0]=Math.min(G[0],O[0]),G[1]=Math.min(G[1],O[1]),G[2]=Math.max(G[2],O[2]),G[3]=Math.max(G[3],O[3])}function _(G,O){if(!I.length)return 0;if(I.length===1)return Q(I[0])/(G*O);let K=I[0].slice(),U=0;for(let q of I)R(K,q),U+=Q(q);return I.length>1&&Q(K)<=U&&(I.length=1,I[0]=K,U=Q(K)),U/(G*O)}let M={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},D=()=>{},T=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||i.has(G));function k(G){u.length=A.length=f.length=m.length=0;let O=t.shadow;m.push(O.mapSize.x,O.mapSize.y);for(let K of O.matrix.elements)m.push(K);G.traverseVisible(K=>{if(!K.castShadow||!(K.isMesh||K.isLine||K.isPoints))return;let U=d.get(K);if(U&&!i.has(K)&&!K.matrixWorld.equals(U.matrix)&&i.add(K),T(K)){f.push(K);return}u.push(K);let q=K.geometry,W=Array.isArray(K.material)?K.material:[K.material];U&&U.index!==ml(K)&&A.push(K),m.push(K,q,q.drawRange.start,q.drawRange.count,K.frustumCulled,K.customDepthMaterial);for(let V of W)m.push(V,V.visible,V.side,V.shadowSide,V.alphaTest,V.map,V.alphaMap)}),M.staticCasters=u.length,M.dynamicCasters=f.length}let F=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function L(G,O,K){let U=null;for(let q of A){let W=q.userData.lod,V=d.get(q).index,oe=ml(q);if(!F(q)||!W||!W.far||!(V===W.far&&oe===W.near||V===W.near&&oe===W.far))return null;let te=S(q,G,O,K,!0);if(!te||!Q(te))return null;U?R(U,te):U=te}return U&&Q(U)<.5*O*K?U:null}let z=()=>{if(m.length!==h.length)return!0;for(let G=0;G<m.length;G++)if(m[G]!==h[G])return!0;return!1},H=(G,O)=>{let K=new Ir(G,O,{minFilter:jn,magFilter:jn});return K.texture.name="sun.shadowCache",K},P=(G,O)=>{let K=e.info.render,U=K.triangles,q=K.calls;G(),O.tris=K.triangles-U,O.calls=K.calls-q};return o.render=function(G,O,K){let U=n.shadowCache===!1||this.type===AA;if(U&&x&&(x.dispose(),x=null,h.length=0),U||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return r.call(this,G,O,K);let q=t.shadow,W=q.mapSize.x,V=q.mapSize.y,oe=e.getRenderTarget(),te=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(q.map||(q.map=H(W,V),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!x||x.width!==W||x.height!==V)&&(x&&x.dispose(),x=H(W,V),p=!0,M.reason="size"),k(O),z()&&(p=!0,M.reason=M.reason||"casters"),p||A.length){let ie=p||n.shadowPartial===!1?null:L(q,W,V);if(ie){let[me,Se,Ie,Be]=ie;x.scissor.set(me,Se,Ie-me,Be-Se),x.scissorTest=!0;for(let se of u){let pe=F(se)&&S(se,q,W,V,!0);pe&&(pe[0]>=Ie||pe[1]>=Be||pe[2]<=me||pe[3]<=Se)&&c.push(se)}}let ve=q.map;q.map=x;for(let me of f)me.castShadow=!1;for(let me of c)me.castShadow=!1;try{this.needsUpdate=!0,P(()=>r.call(this,G,O,K),M.build)}finally{for(let me of f)me.castShadow=!0;for(let me of c)me.castShadow=!0;c.length=0,q.map=ve,x.scissorTest=!1}for(let me of u){let Se=d.get(me);Se?(Se.matrix.copy(me.matrixWorld),Se.index=ml(me)):d.set(me,{matrix:me.matrixWorld.clone(),index:ml(me)})}h.length=0;for(let me of m)h.push(me);p=!1,M.builds++,M.builtAt=performance.now(),M.lastReason=M.reason||"indices",M.reason="",ie?I.push(ie):v=!0}let $=v||n.shadowPartial===!1||q.map!==l?1:_(W,V),ee=$>.5;l=q.map,M.copied=ee?1:$,e.setRenderTarget(q.map);let Z=e.properties,de=e.state;if(de.setScissorTest(!1),de.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(x).__webglFramebuffer),de.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(q.map).__webglFramebuffer),ee)a.blitFramebuffer(0,0,W,V,0,0,W,V,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let ie of I)a.blitFramebuffer(ie[0],ie[1],ie[2],ie[3],ie[0],ie[1],ie[2],ie[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);de.bindFramebuffer(a.READ_FRAMEBUFFER,null),de.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),I.length=0,v=!1;for(let ie of f){let ve=S(ie,q,W,V);if(!ve){v=!0;break}Q(ve)&&I.push(ve)}s.children=f;let Ae=e.clear;e.clear=D;try{this.needsUpdate=!0,P(()=>r.call(this,G,s,K),M.frame)}finally{e.clear=Ae,s.children=[]}e.setRenderTarget(oe,te,ae),this.needsUpdate=!1},{stats:M,invalidate:(G="invalidate")=>{p=!0,M.reason=G},get cache(){return x}}}function o2(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],s=r[4]/o[5];if(!(-r[8]+a*o[8]+s*o[9]>Math.abs(a)+Math.abs(s)))return!1;let d=0;for(let A of n.uBranch.value)d=Math.max(d,A.length());let u=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+u}var n2={type:"change"},Ef={type:"start"},r2={type:"end"},pl=new Pi,a2=new Oi,K5=Math.cos(70*zt.DEG2RAD),gl=class extends TA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qr.ROTATE,MIDDLE:qr.DOLLY,RIGHT:qr.PAN},this.touches={ONE:Vr.ROTATE,TWO:Vr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return i.phi},this.getAzimuthalAngle=function(){return i.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Y){Y.addEventListener("keydown",re),this._domElementKeyEvents=Y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(n2),o.update(),a=r.NONE},this.update=(function(){let Y=new j,fe=new no().setFromUnitVectors(t.up,new j(0,1,0)),Ce=fe.clone().invert(),_e=new j,ke=new no,tt=new j,$e=2*Math.PI;return function(ct=null){let Xe=o.object.position;Y.copy(Xe).sub(o.target),Y.applyQuaternion(fe),i.setFromVector3(Y),o.autoRotate&&a===r.NONE&&Q(C(ct)),o.enableDamping?(i.theta+=d.theta*o.dampingFactor,i.phi+=d.phi*o.dampingFactor):(i.theta+=d.theta,i.phi+=d.phi);let he=o.minAzimuthAngle,Ve=o.maxAzimuthAngle;isFinite(he)&&isFinite(Ve)&&(he<-Math.PI?he+=$e:he>Math.PI&&(he-=$e),Ve<-Math.PI?Ve+=$e:Ve>Math.PI&&(Ve-=$e),he<=Ve?i.theta=Math.max(he,Math.min(Ve,i.theta)):i.theta=i.theta>(he+Ve)/2?Math.max(he,i.theta):Math.min(Ve,i.theta)),i.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,i.phi)),i.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let Ge=!1;if(o.zoomToCursor&&v||o.object.isOrthographicCamera)i.radius=L(i.radius);else{let ht=i.radius;i.radius=L(i.radius*u),Ge=ht!=i.radius}if(Y.setFromSpherical(i),Y.applyQuaternion(Ce),Xe.copy(o.target).add(Y),o.object.lookAt(o.target),o.enableDamping===!0?(d.theta*=1-o.dampingFactor,d.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(d.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&v){let ht=null;if(o.object.isPerspectiveCamera){let rt=Y.length();ht=L(rt*u);let mt=rt-ht;o.object.position.addScaledVector(w,mt),o.object.updateMatrixWorld(),Ge=!!mt}else if(o.object.isOrthographicCamera){let rt=new j(E.x,E.y,0);rt.unproject(o.object);let mt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),Ge=mt!==o.object.zoom;let Ct=new j(E.x,E.y,0);Ct.unproject(o.object),o.object.position.sub(Ct).add(rt),o.object.updateMatrixWorld(),ht=Y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ht!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ht).add(o.object.position):(pl.origin.copy(o.object.position),pl.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(pl.direction))<K5?t.lookAt(o.target):(a2.setFromNormalAndCoplanarPoint(o.object.up,o.target),pl.intersectPlane(a2,o.target))))}else if(o.object.isOrthographicCamera){let ht=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),ht!==o.object.zoom&&(o.object.updateProjectionMatrix(),Ge=!0)}return u=1,v=!1,Ge||_e.distanceToSquared(o.object.position)>s||8*(1-ke.dot(o.object.quaternion))>s||tt.distanceToSquared(o.target)>s?(o.dispatchEvent(n2),_e.copy(o.object.position),ke.copy(o.object.quaternion),tt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Qe),o.domElement.removeEventListener("pointerdown",Ae),o.domElement.removeEventListener("pointercancel",ve),o.domElement.removeEventListener("wheel",Ie),o.domElement.removeEventListener("pointermove",ie),o.domElement.removeEventListener("pointerup",ve),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,i=new jl,d=new jl,u=1,A=new j,c=new ze,f=new ze,m=new ze,h=new ze,x=new ze,p=new ze,I=new ze,b=new ze,g=new ze,w=new j,E=new ze,v=!1,l=[],y={},B=!1;function C(Y){return Y!==null?2*Math.PI/60*o.autoRotateSpeed*Y:2*Math.PI/60/60*o.autoRotateSpeed}function S(Y){let fe=Math.abs(Y*.01);return Math.pow(.95,o.zoomSpeed*fe)}function Q(Y){d.theta-=Y}function R(Y){d.phi-=Y}let _=(function(){let Y=new j;return function(Ce,_e){Y.setFromMatrixColumn(_e,0),Y.multiplyScalar(-Ce),A.add(Y)}})(),M=(function(){let Y=new j;return function(Ce,_e){o.screenSpacePanning===!0?Y.setFromMatrixColumn(_e,1):(Y.setFromMatrixColumn(_e,0),Y.crossVectors(o.object.up,Y)),Y.multiplyScalar(Ce),A.add(Y)}})(),D=(function(){let Y=new j;return function(Ce,_e){let ke=o.domElement;if(o.object.isPerspectiveCamera){let tt=o.object.position;Y.copy(tt).sub(o.target);let $e=Y.length();$e*=Math.tan(o.object.fov/2*Math.PI/180),_(2*Ce*$e/ke.clientHeight,o.object.matrix),M(2*_e*$e/ke.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(_(Ce*(o.object.right-o.object.left)/o.object.zoom/ke.clientWidth,o.object.matrix),M(_e*(o.object.top-o.object.bottom)/o.object.zoom/ke.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function T(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function k(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(Y,fe){if(!o.zoomToCursor)return;v=!0;let Ce=o.domElement.getBoundingClientRect(),_e=Y-Ce.left,ke=fe-Ce.top,tt=Ce.width,$e=Ce.height;E.x=_e/tt*2-1,E.y=-(ke/$e)*2+1,w.set(E.x,E.y,1).unproject(o.object).sub(o.object.position).normalize()}function L(Y){return Math.max(o.minDistance,Math.min(o.maxDistance,Y))}function z(Y){c.set(Y.clientX,Y.clientY)}function H(Y){F(Y.clientX,Y.clientX),I.set(Y.clientX,Y.clientY)}function P(Y){h.set(Y.clientX,Y.clientY)}function N(Y){f.set(Y.clientX,Y.clientY),m.subVectors(f,c).multiplyScalar(o.rotateSpeed);let fe=o.domElement;Q(2*Math.PI*m.x/fe.clientHeight),R(2*Math.PI*m.y/fe.clientHeight),c.copy(f),o.update()}function G(Y){b.set(Y.clientX,Y.clientY),g.subVectors(b,I),g.y>0?T(S(g.y)):g.y<0&&k(S(g.y)),I.copy(b),o.update()}function O(Y){x.set(Y.clientX,Y.clientY),p.subVectors(x,h).multiplyScalar(o.panSpeed),D(p.x,p.y),h.copy(x),o.update()}function K(Y){F(Y.clientX,Y.clientY),Y.deltaY<0?k(S(Y.deltaY)):Y.deltaY>0&&T(S(Y.deltaY)),o.update()}function U(Y){let fe=!1;switch(Y.code){case o.keys.UP:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(0,o.keyPanSpeed),fe=!0;break;case o.keys.BOTTOM:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(0,-o.keyPanSpeed),fe=!0;break;case o.keys.LEFT:Y.ctrlKey||Y.metaKey||Y.shiftKey?Q(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(o.keyPanSpeed,0),fe=!0;break;case o.keys.RIGHT:Y.ctrlKey||Y.metaKey||Y.shiftKey?Q(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):D(-o.keyPanSpeed,0),fe=!0;break}fe&&(Y.preventDefault(),o.update())}function q(Y){if(l.length===1)c.set(Y.pageX,Y.pageY);else{let fe=ue(Y),Ce=.5*(Y.pageX+fe.x),_e=.5*(Y.pageY+fe.y);c.set(Ce,_e)}}function W(Y){if(l.length===1)h.set(Y.pageX,Y.pageY);else{let fe=ue(Y),Ce=.5*(Y.pageX+fe.x),_e=.5*(Y.pageY+fe.y);h.set(Ce,_e)}}function V(Y){let fe=ue(Y),Ce=Y.pageX-fe.x,_e=Y.pageY-fe.y,ke=Math.sqrt(Ce*Ce+_e*_e);I.set(0,ke)}function oe(Y){o.enableZoom&&V(Y),o.enablePan&&W(Y)}function te(Y){o.enableZoom&&V(Y),o.enableRotate&&q(Y)}function ae(Y){if(l.length==1)f.set(Y.pageX,Y.pageY);else{let Ce=ue(Y),_e=.5*(Y.pageX+Ce.x),ke=.5*(Y.pageY+Ce.y);f.set(_e,ke)}m.subVectors(f,c).multiplyScalar(o.rotateSpeed);let fe=o.domElement;Q(2*Math.PI*m.x/fe.clientHeight),R(2*Math.PI*m.y/fe.clientHeight),c.copy(f)}function $(Y){if(l.length===1)x.set(Y.pageX,Y.pageY);else{let fe=ue(Y),Ce=.5*(Y.pageX+fe.x),_e=.5*(Y.pageY+fe.y);x.set(Ce,_e)}p.subVectors(x,h).multiplyScalar(o.panSpeed),D(p.x,p.y),h.copy(x)}function ee(Y){let fe=ue(Y),Ce=Y.pageX-fe.x,_e=Y.pageY-fe.y,ke=Math.sqrt(Ce*Ce+_e*_e);b.set(0,ke),g.set(0,Math.pow(b.y/I.y,o.zoomSpeed)),T(g.y),I.copy(b);let tt=(Y.pageX+fe.x)*.5,$e=(Y.pageY+fe.y)*.5;F(tt,$e)}function Z(Y){o.enableZoom&&ee(Y),o.enablePan&&$(Y)}function de(Y){o.enableZoom&&ee(Y),o.enableRotate&&ae(Y)}function Ae(Y){o.enabled!==!1&&(l.length===0&&(o.domElement.setPointerCapture(Y.pointerId),o.domElement.addEventListener("pointermove",ie),o.domElement.addEventListener("pointerup",ve)),!ne(Y)&&(Te(Y),Y.pointerType==="touch"?le(Y):me(Y)))}function ie(Y){o.enabled!==!1&&(Y.pointerType==="touch"?ge(Y):Se(Y))}function ve(Y){switch(Fe(Y),l.length){case 0:o.domElement.releasePointerCapture(Y.pointerId),o.domElement.removeEventListener("pointermove",ie),o.domElement.removeEventListener("pointerup",ve),o.dispatchEvent(r2),a=r.NONE;break;case 1:let fe=l[0],Ce=y[fe];le({pointerId:fe,pageX:Ce.x,pageY:Ce.y});break}}function me(Y){let fe;switch(Y.button){case 0:fe=o.mouseButtons.LEFT;break;case 1:fe=o.mouseButtons.MIDDLE;break;case 2:fe=o.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case qr.DOLLY:if(o.enableZoom===!1)return;H(Y),a=r.DOLLY;break;case qr.ROTATE:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enablePan===!1)return;P(Y),a=r.PAN}else{if(o.enableRotate===!1)return;z(Y),a=r.ROTATE}break;case qr.PAN:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enableRotate===!1)return;z(Y),a=r.ROTATE}else{if(o.enablePan===!1)return;P(Y),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(Ef)}function Se(Y){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;N(Y);break;case r.DOLLY:if(o.enableZoom===!1)return;G(Y);break;case r.PAN:if(o.enablePan===!1)return;O(Y);break}}function Ie(Y){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(Y.preventDefault(),o.dispatchEvent(Ef),K(Be(Y)),o.dispatchEvent(r2))}function Be(Y){let fe=Y.deltaMode,Ce={clientX:Y.clientX,clientY:Y.clientY,deltaY:Y.deltaY};switch(fe){case 1:Ce.deltaY*=16;break;case 2:Ce.deltaY*=100;break}return Y.ctrlKey&&!B&&(Ce.deltaY*=10),Ce}function se(Y){Y.key==="Control"&&(B=!0,o.domElement.getRootNode().addEventListener("keyup",pe,{passive:!0,capture:!0}))}function pe(Y){Y.key==="Control"&&(B=!1,o.domElement.getRootNode().removeEventListener("keyup",pe,{passive:!0,capture:!0}))}function re(Y){o.enabled===!1||o.enablePan===!1||U(Y)}function le(Y){switch(xe(Y),l.length){case 1:switch(o.touches.ONE){case Vr.ROTATE:if(o.enableRotate===!1)return;q(Y),a=r.TOUCH_ROTATE;break;case Vr.PAN:if(o.enablePan===!1)return;W(Y),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case Vr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;oe(Y),a=r.TOUCH_DOLLY_PAN;break;case Vr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;te(Y),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(Ef)}function ge(Y){switch(xe(Y),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(Y),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;$(Y),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(Y),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;de(Y),o.update();break;default:a=r.NONE}}function Qe(Y){o.enabled!==!1&&Y.preventDefault()}function Te(Y){l.push(Y.pointerId)}function Fe(Y){delete y[Y.pointerId];for(let fe=0;fe<l.length;fe++)if(l[fe]==Y.pointerId){l.splice(fe,1);return}}function ne(Y){for(let fe=0;fe<l.length;fe++)if(l[fe]==Y.pointerId)return!0;return!1}function xe(Y){let fe=y[Y.pointerId];fe===void 0&&(fe=new ze,y[Y.pointerId]=fe),fe.set(Y.pageX,Y.pageY)}function ue(Y){let fe=Y.pointerId===l[0]?l[1]:l[0];return y[fe]}o.domElement.addEventListener("contextmenu",Qe),o.domElement.addEventListener("pointerdown",Ae),o.domElement.addEventListener("pointercancel",ve),o.domElement.addEventListener("wheel",Ie,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var Y5=18/36;function vl(e){return 2*Math.atan(Y5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(vl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var bf=-.135;function j5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(bf+t*(-.2068-bf))*n}var s2=.122,Ub={w:3840,h:1600,ax:3840*(.5-bf),ay:1600*(.5+s2)};function i2({canvas:e}){let t=new Gi(vl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:s2};function o(){t.setViewOffset(innerWidth,innerHeight,j5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new j(3,4.45,120),a=new j(8,4.45,0);t.position.copy(r);let s=new gl(t,e);s.target.copy(a),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let i=null,d=()=>{};function u(x){i=x.FLY,d=()=>x.syncFromCamera()}function A(x,p,I,b,g,w){return t.position.set(x,p,I),t.lookAt(b,g,w),d(),{eye:t.position.toArray(),yaw:i.yaw,pitch:i.pitch}}function c(x){if(i.on=x==="fly",i.on)s.update(),d(),s.enabled=!1;else{let I=new j;t.getWorldDirection(I),s.target.copy(t.position).addScaledVector(I,60),t.rotation.z=0,t.fov=i.fov0,o(),s.enabled=!0,s.update()}let p=document.getElementById("c-cam");p&&p.value!==x&&(p.value=x)}function f(){s.enabled=!1,t.position.copy(r),s.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=i.fov0=vl(t.aspect),o(),t.updateProjectionMatrix(),i.on=!0,d();let x=document.getElementById("c-cam");x&&(x.value="fly")}let m=1.33;function h(){f(),t.position.lerpVectors(a,r,m),s.target.copy(a)}return{camera:t,controls:s,heroFov:vl,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:m,LOOKAT:A,setCamMode:c,restoreHero:f,restoreDefault:h,bindFly:u}}var Io=.008333333333333333,J5=Io*Io,Bf=Math.exp(-.7*Io),X5=28,Ii=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(u,A,c)=>{let f=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[A*3+m]));a.push({a:u,b:A,length:f,compliance:c})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let c=u*t+A;A+1<t&&s(c,c+1,1e-8),u+1<n&&s(c,c+t,1e-8),A+1<t&&u+1<n&&(s(c,c+t+1,5e-8),s(c+1,c+t,5e-8)),A+2<t&&s(c,c+2,2e-4),u+2<n&&s(c,c+2*t,2e-4)}let i=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=i.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),i.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/J5,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=r[0],c=1/0;for(let f of r){let m=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[f*3+h]));m<c&&(c=m,A=f)}this.tetherPin[u]=A*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=Io;)this.substep(n,o),this.accumulator-=Io}substep(t,n){let{x:o,previous:r,velocity:a,inv:s,rest:i,nx:d,ny:u}=this,A=s.length;r.set(o),this.time+=Io;let c=this.time*2.6,f=this.time*4.3;for(let v=0,l=0,y=0;v<A;v++,++y===d&&(y=0,l++)){let B=v*3;if(!s[v]){o[B]=i[B],o[B+1]=i[B+1],o[B+2]=i[B+2],a[B]=a[B+1]=a[B+2]=0;continue}let C=y>0?B-3:B,S=y+1<d?B+3:B,Q=l>0?B-3*d:B,R=l+1<u?B+3*d:B,_=r[S]-r[C],M=r[S+1]-r[C+1],D=r[S+2]-r[C+2],T=r[R]-r[Q],k=r[R+1]-r[Q+1],F=r[R+2]-r[Q+2],L=M*F-D*k,z=D*T-_*F,H=_*k-M*T,P=Math.sqrt(L*L+z*z+H*H)||1;L/=P,z/=P,H/=P;let N=t(r[B],r[B+1],r[B+2]),G=N[0],O=N[1],K=G-a[B],U=-a[B+1],q=O-a[B+2],W=K*L+U*z+q*H,V=Math.sqrt(G*G+O*O),oe=Math.max(0,Math.min(1,(3.5-V)/1.5)),te=1+3*oe*oe*(3-2*oe),ae=i[B]*.72+i[B+2]*.61,$=oe*Math.min(1.3,V*1.35)*(.72*Math.sin(c+ae+i[B+1]*.65)+.28*Math.sin(f+ae*1.7-i[B+1]*1.2)),ee=W+$,Z=Math.max(-28,Math.min(28,1.05*te*ee*Math.abs(ee))),de=(.06+.18*Math.min(10,Math.sqrt(K*K+U*U+q*q)))*(1+1.8*oe);a[B]=(a[B]+(Z*L+de*(K-W*L))*Io)*Bf,a[B+1]=(a[B+1]+(Z*z+de*(U-W*z)-9.81)*Io)*Bf,a[B+2]=(a[B+2]+(Z*H+de*(q-W*H))*Io)*Bf,o[B]+=a[B]*Io,o[B+1]+=a[B+1]*Io,o[B+2]+=a[B+2]*Io}let{ends:m,give:h,length:x,alpha:p,lambda:I,share:b,tetherPin:g,tetherLength:w}=this,E=x.length;I.fill(0);for(let v=0;v<X5;v++){for(let l=0;l<E;l++){let y=m[l*2],B=m[l*2+1],C=o[B]-o[y],S=o[B+1]-o[y+1],Q=o[B+2]-o[y+2],R=Math.sqrt(C*C+S*S+Q*Q)||1e-9,_=(x[l]-R-p[l]*I[l])*b[l];I[l]+=_;let M=_/R,D=h[l*2]*M,T=h[l*2+1]*M;o[y]-=D*C,o[y+1]-=D*S,o[y+2]-=D*Q,o[B]+=T*C,o[B+1]+=T*S,o[B+2]+=T*Q}for(let l=0;l<A;l++)if(s[l]){let y=l*3,B=g[l],C=w[l],S=o[y]-i[B],Q=o[y+1]-i[B+1],R=o[y+2]-i[B+2],_=S*S+Q*Q+R*R;if(_>C*C){let M=C/Math.sqrt(_);o[y]=i[B]+S*M,o[y+1]=i[B+1]+Q*M,o[y+2]=i[B+2]+R*M}o[y+1]<n&&(o[y+1]=n)}}for(let v=0;v<A;v++)if(s[v]){let l=v*3;a[l]=(o[l]-r[l])/Io,a[l+1]=(o[l+1]-r[l+1])/Io,a[l+2]=(o[l+2]-r[l+2])/Io}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function c2(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[s,i,d]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(c,f,m)=>e[c+m]-e[f+m],A=[0,1,2].map(c=>{let f=(c+1)%3,m=(c+2)%3;return u(d,i,f)*u(s,i,m)-u(d,i,m)*u(s,i,f)});for(let c of[s,i,d])for(let f=0;f<3;f++)r[c+f]+=A[f]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),i=n.get(s);if(!i){n.set(s,[[a]]);continue}let d=i.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);d?d.push(a):i.push([a])}for(let a of n.values())for(let s of a)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function l2(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,s=n+1+t[n];for(let d=n+1;d<s;d++){let u=t[d]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let i=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=i,r*=i,a*=i;for(let d=n+1;d<s;d++){let u=t[d]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function $5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),s=new Float64Array(o.length);for(let i=0;i<o.length;i++){let d=n[i];o[i]=d.id,s[i]=d.blend,r.set(d.keys,i*4),a.set(d.weights,i*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:s}})}var Z5=1/30;function f2(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,s=Float32Array.from(a.array),i=a.count;o.updateWorldMatrix(!0,!1);for(let M=0;M<i;M++)s[M*3+1]=-a.getZ(M),s[M*3+2]=a.getY(M);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),A=new e.Vector3(u.z,0,-u.x),c=M=>.208+.12*M*M,f=new Uint8Array(i),m=Int32Array.from({length:i},(M,D)=>D),h=M=>{for(;m[M]!==M;)m[M]=m[m[M]],M=m[M];return M},x=(M,D)=>{f[M]&&f[D]&&(m[h(M)]=h(D))},p=new Map;for(let M=0;M<i;M++){M%2048||(yield);let D=s[M*3],T=s[M*3+2];if(f[M]=Math.abs(D)<.858&&T<c(D)-.012,!f[M])continue;let k=D>.704?1:0,F=Math.round(D*1e4),L=Math.round(s[M*3+1]*1e4),z=Math.round(T*1e4),H=Math.abs(F)<5e4&&Math.abs(L)<5e4&&Math.abs(z)<5e4?(((F+5e4)*100001+(L+5e4))*100001+(z+5e4))*2+k:`${F},${L},${z},${k}`;p.has(H)?x(M,p.get(H)):p.set(H,M)}let I=r.index?.array||Uint32Array.from({length:i},(M,D)=>D);for(let M=0;M<I.length;M+=3)for(let D=0;D<3;D++){!D&&!(M%6144)&&(yield);let T=I[M+D],k=I[M+(D+1)%3];s[T*3]>.704==s[k*3]>.704&&x(T,k)}let b=new Map;for(let M=0;M<i;M++){if(M%4096||(yield),!f[M])continue;let D=h(M);b.has(D)||b.set(D,[]),b.get(D).push(M)}let g=[...b.values()].filter(M=>M.length>150),w=.004,E=.003,v=new Map,l=new Uint8Array(i),y=(M,D,T)=>Math.abs(M)<5e4&&Math.abs(D)<5e4&&Math.abs(T)<5e4?((M+5e4)*100001+(D+5e4))*100001+(T+5e4):`${M},${D},${T}`,B=0;for(let M=0;M<g.length;M++)for(let D of g[M]){B++%1024||(yield),l[D]=1;let T=y(Math.floor(s[D*3]/w),Math.floor(s[D*3+1]/w),Math.floor(s[D*3+2]/w));v.has(T)||v.set(T,[]),v.get(T).push({id:D,garment:M})}for(let M=0;M<i;M++)if(f[M]&&!l[M]){B++%384||(yield);let D=s[M*3],T=s[M*3+1],k=s[M*3+2],F=Math.floor(D/w),L=Math.floor(T/w),z=Math.floor(k/w),H=-1,P=E*E;for(let N=-1;N<=1;N++)for(let G=-1;G<=1;G++)for(let O=-1;O<=1;O++)for(let K of v.get(y(F+N,L+G,z+O))||[]){let U=K.id*3,q=D-s[U],W=T-s[U+1],V=k-s[U+2],oe=q*q+W*W+V*V;oe<P&&(P=oe,H=K.garment)}H>=0&&g[H].push(M)}yield,H0(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(i).fill(-1);g.forEach((M,D)=>{for(let T of M)C[T]=D});let S=this.line=Y1(r,M=>C[M]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let Q=[];for(let M of g){let D=1/0,T=-1/0,k=1/0;for(let K of M)D=Math.min(D,s[K*3]),T=Math.max(T,s[K*3]),k=Math.min(k,s[K*3+2]);let F=d.getMaxScaleOnAxis(),L=(T-D)*F,z=Math.max(5,Math.ceil(L/.09)+1),H=Math.max(5,Math.ceil((c((D+T)/2)-k)*F/.09)+1),P=[],N=new e.Vector3;for(let K=0;K<H;K++)for(let U=0;U<z;U++){let q=D+(T-D)*U/(z-1),W=K/(H-1);N.set(q,0,c(q)+(k-c(q))*W).applyMatrix4(d),P.push(...N.toArray())}let G=new Ii({nx:z,ny:H,positions:P,pins:[0,z-1]}),O=[];for(let K of M){B++%1024||(yield);let U=s[K*3],q=s[K*3+2],W=Math.max(0,Math.min(z-1.00001,(U-D)/(T-D)*(z-1))),V=Math.max(0,Math.min(H-1.00001,(c(U)-q)/(c(U)-k)*(H-1))),oe=Math.floor(W),te=Math.floor(V),ae=W-oe,$=V-te,ee=[te*z+oe,te*z+oe+1,(te+1)*z+oe,(te+1)*z+oe+1],Z=[(1-ae)*(1-$),ae*(1-$),(1-ae)*$,ae*$],de=(c(U)-q)*F,Ae=Math.min(1,Math.max(0,(de-.03)/.09));O.push({id:K,keys:ee,weights:Z,blend:Ae})}this.garments.push({patch:G,binding:O,normal:A}),Q.push({ids:M,w:(T-D)*F,x:(D+T)/2,at:K=>[(s[K*3]-D)*F,(c(s[K*3])-s[K*3+2])*F]})}yield;let R=W1(i,Q.sort((M,D)=>M.x-D.x),r.index?.array),_=Q.map(M=>{let D=Math.ceil(M.w*100)+1,T=new Float64Array(D),k=new Uint16Array(D);for(let F of M.ids)if(R[F*4+1]<900){let z=Math.min(D-1,Math.floor(R[F*4]/100));T[z]+=R[F*4+2],k[z]++}return F=>{let L=F*100-.5,z=Math.floor(L),H=P=>{for(let N=0;N<9;N++)for(let G of[P-N,P+N])if(G>=0&&G<D&&k[G])return T[G]/k[G];return 0};return H(z)+(H(z+1)-H(z))*(L-z)}});for(let M of S.strays){let D=-1,T=null,k=.1;Q.forEach((F,L)=>{let z=F.at(M),H=Math.max(-z[0],z[0]-F.w,0);(H<k||H===k&&D>=0&&F.w<Q[D].w)&&(k=H,D=L,T=[Math.min(F.w,Math.max(0,z[0])),Math.max(0,z[1])])}),D>=0&&(R[M*4]=T[0]*1e4,R[M*4+1]=T[1]*1e4,R[M*4+2]=_[D](T[0]),R[M*4+3]=D+2)}r.setAttribute("aCloth",new e.BufferAttribute(R,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((M,D)=>M+D.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(A,c)=>c);r.onmessage=A=>{let c=A.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let f=new Float32Array(c.data),m=f.length,h=this.from;if(!this.to)this.from=f.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,b=this.to,g=this.alpha;for(let w=0;w<m;w++)I[w]+=(b[w]-I[w])*g;h=b}let x=performance.now(),p=this.lastResultAt?(x-this.lastResultAt)/1e3:0;this.lastResultAt=x,this.to=f,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(p,.25),.001),this.buffer=h?h.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let i=Float32Array.from(this.rest),d=$5(this),u=[s.buffer,i.buffer];for(let A of d)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);r.postMessage({type:"init",rest:i,index:s,garments:d,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,Z5);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[i,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:i,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let i=this.from,d=this.to,u=this.alpha,A=this.position.array,c=this.normal.array,f=this.affected;for(let m=0;m<f.length;m++){let h=f[m]*3,x=m*6;A[h]=i[x]+(d[x]-i[x])*u,A[h+1]=i[x+1]+(d[x+1]-i[x+1])*u,A[h+2]=i[x+2]+(d[x+2]-i[x+2])*u;let p=i[x+3]+(d[x+3]-i[x+3])*u,I=i[x+4]+(d[x+4]-i[x+4])*u,b=i[x+5]+(d[x+5]-i[x+5])*u,g=Math.sqrt(p*p+I*I+b*b)||1;c[h]=p/g,c[h+1]=I/g,c[h+2]=b/g}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:i}of this.garments){s.step(o,t);for(let{id:d,keys:u,weights:A,blend:c}of i)for(let f=0;f<3;f++){let m=0;for(let h=0;h<4;h++)m+=(s.x[u[h]*3+f]-s.rest[u[h]*3+f])*A[h];r[d*3+f]=this.rest[d*3+f]+m*c,a[d*3+f]=this.restNormal[d*3+f]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),l2(this.normal.array,this.joined||=c2(this.rest,this.mesh.geometry.index.array))}}}function A2({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},a=e;function s(b,g){let w=Math.sin(b*127.1+g*311.7)*43758.5453;return w-Math.floor(w)}let i=new Float64Array(256*6).fill(NaN);function d(b,g,w){i[b]=g,i[b+1]=w,i[b+2]=s(g,w),i[b+3]=s(g+1,w),i[b+4]=s(g,w+1),i[b+5]=s(g+1,w+1)}function u(b,g){let w=((g&15)*16+(b&15))*6;return(i[w]!==b||i[w+1]!==g)&&d(w,b,g),w+2}function A(b,g){let w=Math.floor(b),E=Math.floor(g),v=b-w,l=g-E;v=v*v*(3-2*v),l=l*l*(3-2*l);let y=u(w,E),B=i[y],C=i[y+1],S=i[y+2],Q=i[y+3];return(B*(1-v)+C*v)*(1-l)+(S*(1-v)+Q*v)*l}let c=Us.toHalfFloat;function f(){let b=0,g=0;for(;b===0;)b=Math.random();for(;g===0;)g=Math.random();return Math.sqrt(-2*Math.log(b))*Math.cos(2*Math.PI*g)}let m={x:NaN,y:NaN,z:NaN},h={dir:new ze(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(b){let w=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*b+w*Math.sqrt(b)*f(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*b,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(b,g,w,E){return m.x=b,m.y=g,m.z=w,this.atPoint(m,E)},atPoint({x:b,y:g,z:w},E){let v=this.dir,l=b*v.x+w*v.y-this.adv,y=-b*v.y+w*v.x,B=A(l*.04,y*.1),C=A(l*.17+7.3,y*.24-3.1),S=.45+1*B+.35*(C-.5),Q=.55+.45*Math.min(Math.max((g-a+.4)/5,0),1),R=this.U*S*Q,_=(C-.5)*.45,M=Math.cos(_),D=Math.sin(_);return E.x=R*(v.x*M-v.y*D),E.y=R*(v.x*D+v.y*M),E}},x={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ze},uSize:{value:new ze(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(b){this.box=b;let g=this.W*this.H;this.d=new Float32Array(g*2),this.v=new Float32Array(g*2),this.w0=new Float32Array(g);for(let w=0;w<this.H;w++)for(let E=0;E<this.W;E++)this.w0[w*this.W+E]=2*Math.PI*(1.15+.09*(A(E*.11,w*.13)-.5));this.data=new Uint16Array(g*4),this.tex=new Ro(this.data,this.W,this.H,Ho,Fo),this.tex.minFilter=this.tex.magFilter=Ot,this.tex.wrapS=this.tex.wrapT=Yn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(b.min.x,b.min.z),this.uSize.value.set(b.max.x-b.min.x,b.max.z-b.min.z)},step(b){if(!this.box)return;let{W:g,H:w,d:E,v,w0:l,data:y}=this,B=this.uSize.value.x/g,C=this.uSize.value.y/w,S=this.uMin.value.x,Q=this.uMin.value.y,R=.38,_=.7,M=.16,D=3,T=h.dir.x,k=h.dir.y,F=h.adv,L=h.U,z=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),H=NaN,P=NaN,N=0,G=0,O=0,K=0,U=NaN,q=NaN,W=0,V=0,oe=0,te=0;for(let ae=0;ae<w;ae++){let $=Q+(ae+.5)*C,ee=$*k,Z=$*T;for(let de=0;de<g;de++){let Ae=ae*g+de,ie=Ae*2,ve=S+(de+.5)*B,me=ve*T+ee-F,Se=-ve*k+Z,Ie=me*.04,Be=Se*.1,se=Math.floor(Ie),pe=Math.floor(Be);if(Ie-=se,Be-=pe,Ie=Ie*Ie*(3-2*Ie),Be=Be*Be*(3-2*Be),se!==H||pe!==P){H=se,P=pe;let Xe=u(se,pe);N=i[Xe],G=i[Xe+1],O=i[Xe+2],K=i[Xe+3]}let re=(N*(1-Ie)+G*Ie)*(1-Be)+(O*(1-Ie)+K*Ie)*Be;if(Ie=me*.17+7.3,Be=Se*.24-3.1,se=Math.floor(Ie),pe=Math.floor(Be),Ie-=se,Be-=pe,Ie=Ie*Ie*(3-2*Ie),Be=Be*Be*(3-2*Be),se!==U||pe!==q){U=se,q=pe;let Xe=u(se,pe);W=i[Xe],V=i[Xe+1],oe=i[Xe+2],te=i[Xe+3]}let le=(W*(1-Ie)+V*Ie)*(1-Be)+(oe*(1-Ie)+te*Ie)*Be,ge=L*(.45+1*re+.35*(le-.5))*z,Qe=(le-.5)*.45,Te=Math.cos(Qe),Fe=Math.sin(Qe),ne=ge*(T*Te-k*Fe),xe=ge*(T*Fe+k*Te),ue=Math.sqrt(ne*ne+xe*xe),Me=l[Ae],Y=de>0?ie-2:ie,fe=de<g-1?ie+2:ie,Ce=ae>0?ie-2*g:ie,_e=ae<w-1?ie+2*g:ie,ke=E[Y]+E[fe]+E[Ce]+E[_e]-4*E[ie],tt=E[Y+1]+E[fe+1]+E[Ce+1]+E[_e+1]-4*E[ie+1],$e=_*ue*ne-Me*Me*E[ie]-2*R*Me*v[ie]+D*ke,Pe=_*ue*xe-Me*Me*E[ie+1]-2*R*Me*v[ie+1]+D*tt;v[ie]+=$e*b,v[ie+1]+=Pe*b,E[ie]+=v[ie]*b,E[ie+1]+=v[ie+1]*b;let ct=Math.sqrt(E[ie]*E[ie]+E[ie+1]*E[ie+1]);ct>M&&(E[ie]*=M/ct,E[ie+1]*=M/ct),y[Ae*4]=c(E[ie]),y[Ae*4+1]=c(E[ie+1]),y[Ae*4+2]=c(ue)}}this.tex.needsUpdate=!0}},p=new ze,I=f2(Ye,(b,g,w)=>(h.at(b,g,w,p),[p.x,p.y]),n?null:{url:t,dir:h.dir.toArray(),top:a,state:()=>[h.U,h.adv]});return{WIND:r,Wind:h,Grass:x,Cloth:I}}function u2({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,i=0,d=0,u="loading",A=m=>{if(!Number.isFinite(m))return;s=Math.max(s,Math.min(1,m));let h=s===1?100:Math.min(99,Math.round(s*100));h!==a&&(a=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),r&&(r.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},c=m=>{Number.isFinite(m)&&(i=Math.max(i,m),A(i))},f=m=>{clearInterval(d),d=setInterval(()=>{if(s>=m-5e-4){clearInterval(d);return}A(Math.max(i,s+(m-s)*.08))},120)};return A(.02),e(m=>{if(m.type==="progress"&&m.total)c(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];h&&typeof m.frac=="number"?(clearInterval(d),c(h[0]+(h[1]-h[0])*Math.min(1,m.frac))):h&&(c(h[0]),f(m.stage==="warming"?.855:h[1]))}else m.type==="ready"&&(clearInterval(d),c(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&c(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var ey=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),d2=e=>Math.atan2(Math.sin(e),Math.cos(e)),h2=1.9;function m2({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:s,enabled:i}){let d={eye:.62,yawOff:null,pitch:.035},u=()=>{if(d.yawOff!==null)return d.yawOff;let z=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*z*z*(3-2*z)},A=null,c=[],f="free",m=null,h=new XA,x=new ze,p=new j;function I(z){z.updateWorldMatrix(!0,!1);let H=z.geometry;H.boundingBox||H.computeBoundingBox();let P=H.boundingBox.clone(),N=H.attributes.position,G=-1/0,O=new j,K=(P.max.x-P.min.x)*.2,U=(P.min.z+P.max.z)/2;if(N&&N.array)for(let oe=0;oe<N.count;oe++)O.fromBufferAttribute(N,oe),Math.abs(O.x)<K&&O.z>U&&O.y>G&&(G=O.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let q=z.matrixWorld.clone(),W=new j(0,G,U+(P.max.z-U)*.15).applyMatrix4(q),V=new j().setFromMatrixColumn(q,2);V.y=0,V.normalize(),A={mat:q,inv:q.clone().invert(),bb:P,seat:W,fwd:V}}function b(z,H=0){z.updateWorldMatrix(!0,!1);let P=z.geometry;P.boundingBox||P.computeBoundingBox();let N=P.boundingBox.clone();H&&N.expandByScalar(-H),c.push({inv:z.matrixWorld.clone().invert(),bb:N})}let g=new j,w=new j,E=new At,v=new Pi,l=new j;function y(z,H,P,N,G){if(g.copy(P.origin).applyMatrix4(z),w.copy(P.direction).transformDirection(z),E.copy(H),N){let O=new j().setFromMatrixColumn(G,0).length(),K=new j().setFromMatrixColumn(G,1).length(),U=new j().setFromMatrixColumn(G,2).length();E.min.x-=N/O,E.max.x+=N/O,E.min.y-=N/K,E.max.y+=N/K,E.min.z-=N/U,E.max.z+=N/U}return v.set(g,w),v.intersectBox(E,l)?l.applyMatrix4(z.clone().invert()).distanceTo(P.origin):1/0}function B(z,H,P){if(!A||!i())return!1;let N=t.getBoundingClientRect();x.set((z-N.left)/N.width*2-1,-((H-N.top)/N.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(x,e);let G=h.ray,O=A.seat.distanceTo(G.origin),K=N.height/2/Math.tan(e.fov*Math.PI/360),U=Math.max(.05,(P?14:4)*O/K),q=y(A.inv,A.bb,G,U,A.mat);if(!Number.isFinite(q))return!1;for(let W of c)if(y(W.inv,W.bb,G,0,null)<q-.3)return!1;if(a()){let W=a(),V=G.origin.x-W.x,oe=G.origin.z-W.z,te=G.direction.x,ae=G.direction.z,$=te*te+ae*ae,ee=2*(V*te+oe*ae),Z=V*V+oe*oe-.6*.6,de=ee*ee-4*$*Z;if($>1e-9&&de>0){let Ae=(-ee-Math.sqrt(de))/(2*$);if(Ae>0&&Ae<q-.3&&G.origin.y+G.direction.y*Ae<W.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(p.set(0,d.eye,0)),yaw:d2(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:d.pitch}}function S(){let z=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),H=A.seat.clone().applyMatrix4(A.inv),P=z.clone().transformDirection(A.inv),N=new j;A.mat.decompose(new j,new no,N);let G=1/0;for(let U of["x","z"])Math.abs(P[U])>1e-6&&(G=Math.min(G,((P[U]>0?A.bb.max[U]+h2/N[U]:A.bb.min[U]-h2/N[U])-H[U])/P[U]));let O=H.addScaledVector(P,G).applyMatrix4(A.mat).addScaledVector(z,.35),K=a();if(K){let U=O.x-K.x,q=O.z-K.z,W=Math.hypot(U,q);if(W<K.r+.2){let V=(K.r+.2)/Math.max(W,.001);O.x=K.x+U*V,O.z=K.z+q*V}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function Q(z,H,P){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:z,t:0,T:H,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(z.pos)*.06):0}}function R(z){if(!A||f==="in"||f==="seated")return;let H=C(),P=e.position.distanceTo(H.pos);f="in",s(!0),Q(H,z?0:Math.min(4.2,1.5+P/45),"seated"),z&&M(0)}function _(){f!=="seated"&&f!=="in"||(f="out",s(!1),Q(S(),1,"free"))}function M(z){if(f!=="free"){if((f==="seated"||f==="in")&&o()&&_(),n.vel.set(0,0,0),m){m.t+=z;let H=m.T>0?ey(m.t/m.T):1,P=m.from,N=m.to;e.position.lerpVectors(P.pos,N.pos,H),e.position.y+=m.lift*Math.sin(Math.PI*H),n.yaw=P.yaw+d2(N.yaw-P.yaw)*H,n.pitch=P.pitch+(N.pitch-P.pitch)*H,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),H>=1&&(f=m.next,m=null);return}f==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let D=null,T=0,k=0,F=!1;t.addEventListener("pointerdown",z=>{z.isPrimary&&z.button===0&&(D={id:z.pointerId,x:z.clientX,y:z.clientY,t:performance.now()})}),addEventListener("pointerup",z=>{let H=D;if(D=null,!H||z.pointerId!==H.id)return;let P=z.pointerType!=="mouse",N=P?12:6;Math.hypot(z.clientX-H.x,z.clientY-H.y)>N||performance.now()-H.t>600||f==="free"&&B(z.clientX,z.clientY,P)&&R(!1)}),t.addEventListener("pointermove",z=>{if(z.pointerType!=="mouse"||z.buttons){F&&L(!1);return}let H=z.clientX,P=z.clientY,N=()=>{T=performance.now(),L(f==="free"&&B(H,P,!1))};clearTimeout(k),performance.now()-T>60?N():k=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>L(!1));function L(z){z!==F&&(F=z,document.body.classList.toggle("over-bench",z))}return{addBench:I,addOccluder:b,tick:M,sit:R,stand:_,holds:()=>f!=="free",release(){f!=="free"&&(f="free",m=null,s(!1))},get state(){return f},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:d}}function p2(e,t){let n=e.matrixWorld.clone().invert(),o=new et,r=Zi(n),a=new uo,s=new At,i=new j,d=new j,u=[],A=new WeakMap;function c(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),i.setFromMatrixPosition(o);let I=i.z>t.z[1]?1:i.z<t.z[0]?-1:0;if(!I||i.y<.2||i.y>3.2)return 0;let b=t.z[I>0?1:0];if(Math.abs(i.z-b)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let g=0;g<4;g++)if(d.set(g&1?1:-1,g&2?1:-1,-1).applyMatrix4(o),(d.z-b)*I<.1||(d.sub(i),d.z*I>=0)||(d.multiplyScalar((b-.4*I-i.z)/d.z).add(i),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return I}function f(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,I){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let b=A.get(p);b||(p.updateWorldMatrix(!0,!1),b=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),A.set(p,b)),(I>0?b.max.z<t.z[1]-1.5:b.min.z>t.z[0]+1.5)&&f(p)}function h(p,I,b,g,w){let E=c(p);if(E){if(f(I),w){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let v=t.z[E>0?1:0],l=(y,B)=>{!y.visible||!y.geometry.boundingBox||(s.copy(r.local(y,B)),E>0?s.min.z=Math.max(s.min.z,v-.45):s.max.z=Math.min(s.max.z,v+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(y))};for(let{mesh:y,drift:B}of w)l(y,B);for(let y of b)l(y.mesh,1.05);for(let y of g)for(let B of y.meshes)l(B,1.05);return}for(let v of b)m(v.mesh,E);for(let v of g)for(let l of v.meshes)m(l,E)}}function x(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:h,end:x}}var ty="6.0.21",oy="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function g2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var E2=typeof window>"u";function ny(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var gr=(()=>{if(E2)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),s=ny(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),v2=34962;function ry(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",s=gr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(gr?.iOSVersion!==void 0&&gr.iOSVersion>=14)){let i=cy(e);if(i==="80162181255")s=s.filter(([,,d])=>d>=14);else{let d=s.filter(([,u])=>u===i);d.length&&(s=d)}}return s=iy(s,gr?.iOSVersion,!!gr?.isIpad),s.map(([i])=>`apple ${i} gpu`)}var ay=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function sy(e,t){let n=ay.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function iy(e,t,n){if(!t)return e;let o=sy(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function cy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(v2,r),e.bufferData(v2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(r),s.join("")}function ly(e,t,n){return t==="apple gpu"?ry(e,t,n):[t]}function Ci(e){"@babel/helpers - typeof";return Ci=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ci(e)}function fy(e,t){if(Ci(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Ci(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Ay(e){var t=fy(e,"string");return Ci(t)=="symbol"?t:t+""}function uy(e,t,n){return(t=Ay(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var x2=class extends Error{constructor(...e){super(...e),uy(this,"name","OutdatedBenchmarksError")}};function dy(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var If=[],y2=[];function hy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let s,i=0,d,u,A=0,c=0;for(;A<o;)y2[A]=e.charCodeAt(a+A),If[A]=++A;for(;c<r;)for(s=t.charCodeAt(a+c),d=c++,i=c,A=0;A<o;A++)u=s===y2[A]?d:d+1,d=If[A],i=If[A]=d>i?u>i?i+1:u:u>d?d+1:u;return i}function my(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function py(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function gy(e){return e!=null}var b2=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${ty}/dist/benchmarks`}={})=>{let s={},i=!1;if(E2)return{tier:0,type:"SSR"};let{isIpad:d=!!gr?.isIpad,isMobile:u=!!gr?.isMobile,screenSize:A=window.screen,loadBenchmarks:c=async v=>{let[l,...y]=await fetch(`${a}/${v}`).then(B=>B.json());if(parseInt(l.split(".")[0],10)<4)throw new x2("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:f}=n,m=v=>{let l=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of l)if(v.includes(y))return y};async function h(v){let l=m(v);if(!l)return;let y=`${u?"m":"d"}-${l}${d?"-ipad":""}.json`,B=s[y]=s[y]??c(y),C;try{C=await B}catch(P){if(P instanceof x2)throw P;i=!0;return}let S=dy(v),Q=C.filter(([,P])=>P===S);Q.length||(Q=C.filter(([P])=>P.includes(v)));let R=Q.length;if(R===0)return;let _=my(v),[M,,,,D]=R>1?Q.map(P=>[P,hy(_,P[2])]).sort(([,P],[,N])=>P-N)[0][0]:Q[0],T=Number.MAX_VALUE,k,{devicePixelRatio:F}=window,L=A.width*F*A.height*F;for(let P of D){let[N,G]=P,O=N*G,K=Math.abs(L-O);K<T&&(T=K,k=P)}if(!k)return;let[,,z,H]=k;return[T,z,M,H]}let x=(v,l,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:v,type:l}),p,I="";if(f)f=g2(f),p=[f];else{let v=o||py(gr?.isSafari12,r);if(!v)return x(0,"WEBGL_UNSUPPORTED");let l=gr?.isFirefox?null:v.getExtension("WEBGL_debug_renderer_info");if(f=l?v.getParameter(l.UNMASKED_RENDERER_WEBGL):v.getParameter(v.RENDERER),!f)return x(1,"FALLBACK");I=f,f=g2(f),p=ly(v,f,u)}if(!u&&f==="apple gpu")return x(w2(60,t),"BENCHMARK","apple m-series",60);let b=(await Promise.all(p.map(h))).filter(gy).sort(([v=Number.MAX_VALUE,l],[y=Number.MAX_VALUE,B])=>v===y?l-B:v-y);if(!b.length){let v=f.replace(/,/g,""),l=oy.find(y=>v.includes(y));return l?x(0,"BLOCKLISTED",l):i?x(1,"BENCHMARK_FETCH_FAILED",`${f} (${I})`):x(1,"FALLBACK",`${f} (${I})`)}let[,g,w,E]=b[0];return g===-1?x(0,"BLOCKLISTED",w,g,E):x(w2(g,u?e:t),"BENCHMARK",w,g,E)};function w2(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Cf=5e4,B2=e=>e.isInterleavedBufferAttribute?e.data:e,Sf=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function I2(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(B2(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(B2(a)))&&o.push(r)}),o}function C2(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:s=[],keep:i=new Set}){return new Promise((d,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(p){u(p);return}let c=[],f=performance.now(),m=0,h=(p,I,b,g)=>{let w=p.geometry,E=w.index,v=w.attributes.position;if(!E||!E.array||!v||w.groups.length)return;let l=v.count,y=new Float32Array(l*3);for(let C=0;C<l;C++)y[C*3]=v.getX(C),y[C*3+1]=v.getY(C),y[C*3+2]=v.getZ(C);let B=new Uint32Array(E.array);c.push({id:m,o:p,level:I,before:B.length/3,n:l}),A.postMessage({id:m++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*b/3)*3),error:g/Sf(p),lock:I==="near"},[B.buffer,y.buffer])};for(let p of e)h(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||r),a&&h(p,"far",a.ratio,a.error);if(a)for(let p of s)h(p,"far",a.ratio,a.error);if(!c.length){A.terminate(),d([]);return}let x=new Map;A.onerror=p=>{A.terminate(),u(p.error||new Error(p.message))},A.onmessage=({data:{id:p,index:I}})=>{if(x.set(p,I),x.size<c.length)return;A.terminate();for(let w of t)w.geometry.dispose();let b=new Map;for(let w of c){let E=x.get(w.id),v=new He(w.n<=65536?new Uint16Array(E):E,1),l=w.o.userData.lod||(w.o.userData.lod={near:w.o.geometry.index,far:null,on:"near"});w.level==="near"?(w.o.geometry.setIndex(v),l.near=v):l.far=v;let y=b.get(w.o)||b.set(w.o,[w.o.name,w.before,w.before,w.before]).get(w.o);y[w.level==="near"?2:3]=E.length/3}for(let w of t)i.has(w.geometry)||Ua(w,new Set);let g=[...b.values()];g.forEach(w=>w.push(Math.round(performance.now()-f))),d(g)}})}function S2(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:Sf(t)}})}function M2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,s)=>{let i;try{i=new Worker(t,{type:"module"})}catch(f){s(f);return}let d=performance.now(),u=new Map,A=[];for(let f of e)if(f.before=f.index.length/3,A.push({j:f,ratio:n,error:o}),r)for(let m of r.errors)A.push({j:f,ratio:0,error:m,fine:!0});let c=A.length;if(!c){i.terminate(),a([]);return}i.onerror=f=>{i.terminate(),s(f.error||new Error(f.message))},i.onmessage=({data:{id:f,index:m}})=>{let{j:h,error:x,fine:p}=A[f],I=new He(h.n<=65536?new Uint16Array(m):m,1),b=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),g=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(p?((b.fine||={})[x]=m.length/3,m.length<g.near.count/2&&((g.fine||=[]).push({error:x,index:I}),g.fine.sort((w,E)=>w.error-E.error))):(g.far=I,b[2]=m.length/3),--c===0){if(i.terminate(),r)for(let{o:E}of e){let{near:v,fine:l}=E.userData.lod;l&&xy(E,r.moving.includes(E)?l.at(-1).index:v)}let w=[...u.values()];w.forEach(E=>E.push(Math.round(performance.now()-d))),a(w)}},A.forEach(({j:f,ratio:m,error:h},x)=>{let p=A[x+1]?.j!==f,I=p?f.index:f.index.slice(),b=p?f.positions:f.positions.slice();i.postMessage({id:x,index:I,positions:b,target:Math.max(3,Math.floor(f.before*m)*3),error:h/f.scale,lock:!1},[I.buffer,b.buffer]),p&&(f.index=f.positions=null)})})}var vy=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function Mf(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let s=new Float32Array(o*a.itemSize);for(let i=0,d=0;i<o;i++)for(let u=0;u<a.itemSize;u++)s[d++]=a.getComponent(i,u);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Sf(t),stretch:vy(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function Rf(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let s=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(a.material)||!s.index||(a.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||a.onBeforeRender!==Ha.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(s.attributes).some(i=>i.isInstancedBufferAttribute||i.usage===Fa)||n(a)||r.push(a)}),r}function R2(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(c){a(c);return}let i=[],d=performance.now(),u=0,A=()=>{let{o:c,index:f,positions:m,attributes:h,scale:x,stretch:p}=e[u];s.postMessage({mesh:{index:f,positions:m,attributes:h,scale:x,stretch:p,errors:n,keep:c.userData.keepThin??.5}})};s.onerror=c=>{s.terminate(),a(c.error||new Error(c.message))},s.onmessage=({data:c})=>{let f=e[u],m=f.o.userData.lod||={near:f.o.geometry.index,far:null,on:"near"},h=m.near.count,x=[f.o.name,f.index.length/3,h/3];c.forEach((p,I)=>{p.length>h/1.5||(h=p.length,x.push(h/3),(m.fine||=[]).push({error:n[I],index:new He(f.n<=65536?new Uint16Array(p):p,1)}))}),i.push(x),o(f),f.index=f.positions=f.attributes=null,++u<e.length?A():(s.terminate(),i.ms=Math.round(performance.now()-d),r(i))},A()})}function xy(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function xa({at:e=80,back:t=65}){let n=[],o=new j,r=new j;function a(f){f.geometry.boundingSphere||f.geometry.computeBoundingSphere(),n.push(f)}let s=!1;function i(f){s=!1;for(let m of n){let h=m.userData.lod;if(!h||!h.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(r);let x=o.distanceTo(f.position)-m.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);h.on==="near"&&x>e?(m.geometry.setIndex(h.far),h.on="far",s=!0):h.on==="far"&&x<t&&(m.geometry.setIndex(h.near),h.on="near",s=!0)}}function d(f){return i(f),s}function u(){for(let f of n){let m=f.userData.lod;m&&m.far&&m.on==="near"&&f.geometry.setIndex(m.far)}}function A(){for(let f of n){let m=f.userData.lod;if(m&&m.far&&m.on==="near"){let h=m.drawn||m.near;f.geometry.index!==h&&f.geometry.setIndex(h)}}}function c(f,m,h=1/3){for(let x of n){let p=x.userData.lod;if(!p.fine)continue;o.copy(x.geometry.boundingSphere.center).applyMatrix4(x.matrixWorld),x.getWorldScale(r);let I=o.distanceTo(f.position)-x.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),b=p.on==="far"?p.far:p.near;for(let{error:g,index:w}of p.fine)w.count<b.count&&I>(p.drawn===w?.9:1)*g*m/h&&(b=w);p.drawn=b,x.geometry.index!==b&&x.geometry.setIndex(b)}}return{add:a,update:d,meshes:n,mirror:u,main:A,eye:c}}var wr=typeof WebAssembly=="object"&&Jl.supported,Ma=wr?Jl:Go;wr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var qn="v751",bn="v399",U2,yy=new Promise(e=>{U2=e}),dt=new URLSearchParams(location.search).has("dev");dt&&document.body.classList.add("dev");var q2=Promise.resolve(Lh).then(ou),Ze=new URLSearchParams(location.search),Nr=matchMedia("(hover: none) and (pointer: coarse)").matches,ft={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:hl.includes(Ze.get("treeprune"))?Ze.get("treeprune"):Jp};window.KNOBS=ft;ft.slim=r1;var qe=(()=>{try{return new HA({powerPreference:Nr?"high-performance":"default",antialias:Ze.has("aa"),preserveDrawingBuffer:Ze.has("capture")})}catch(e){throw mr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:V2,GLB_URL:K2,GLB_ABS:Ff,GLB_BYTES:T2,MEADOW_URL:wy,MEADOW_ABS:Y2,MEADOW_SOURCE:Yf,MEADOW_REST_URL:Ey,MEADOW_REST_ABS:j2}=I1(Ze,dt,Nr&&wr);window.WORLD_URL=V2;Nr&&pf(qe,4);e1(qe,{size:Nr?512:1024});var _l=u2({onReport:Ph,onEnd:()=>{In.readyAt||(In.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),Wc?1800:300)}}),by=performance.now(),J2=(async()=>{let e=Wc?await Gh(Ff,qn,T2):null;return tc({url:K2,abs:Ff,blob:e,size:T2,cache:!V2&&!dt&&!e?"background":!1},(t,n)=>io({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),mr("The island could not load."),null));Pm(qe);qe.shadowMap.enabled=!0;qe.shadowMap.type=fA;var xr=!Nr&&!Ze.get("tier")&&!Ze.has("capture")?await b2({glContext:qe.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,jf=!!(xr&&xr.type==="BENCHMARK"&&xr.tier<=1),By=jf||!wr;wr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xr&&console.info(`gpu: ${xr.gpu||"?"} rank ${xr.tier} (${xr.type})${xr.fps?" (~"+xr.fps+" fps in the table)":""}${jf?" - the light tier":""}`);var X2=!1,Sn=Tp({renderer:qe,q:Ze,touchFirst:Nr,dev:dt,knobs:ft,mirrorTarget:()=>Vn&&Vn.getRenderTarget(),onDprChange:()=>{X2&&$o.resize()},light:By,hooks:{samples:e=>{let t=$o.samples;return $o.setSamples(e),t},kuwHalf:e=>{let t=$o.kuwaharaHalf;return $o.setKuwaharaHalf(e),t},bladeNear:e=>{let t=Dl.value;return Dl.value=e,$l({near:e,far:nA.value,from:Di.value.x,to:Di.value.y,feet:rA.value}),t}}}),Ue=Sn.memory,In=Sn.TIER;Ue&&pf(qe,4);window.TIER=In;window.applyDpr=Sn.applyDpr;Object.assign(qe.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});qe.setDrawingBufferSize(innerWidth,innerHeight,Sn.fitDpr(Sn.dpr));addEventListener("resize",Sn.requestResize);qe.toneMapping=vA;qe.outputColorSpace=Eo;document.getElementById("app").appendChild(qe.domElement);var Ke=new Na;Ze.has("noorder")||Sm(Ye,qe,Ke);var Hf=null,_o=bm(),$2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ki?.from(e.position)?ki:null},Iy=dm(Ke,fn,ft,$2,()=>Gf,_o,e=>ft.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Hf?.from(e.position)?Hf:null);Ke.background=new lt("#8b95ab");Ke.fog=new NA("#98a0b2",900,3400);var Z2={value:null},Ll={value:new j(.84,.242,.485).normalize()},Jf={value:1},Ra=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+qn)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(d,u)=>{let A=new Int16Array(t,u,d.count),c=new Float32Array(d.count);for(let f=0;f<d.count;f++)c[f]=A[f]/r.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:c}},s=4+o,i=s+r.island.count*2;return{island:a(r.island,s),ground:a(r.ground,i),profile:r.profile}}).catch(e=>{throw mr("The island could not load."),e});Hf=Qm(Ra.island);var Ca={...Ra.profile,originalGround:Ra.ground},yo=Kd?Xd(Ra.island,.02,{trunk:ha.trunk_base_world}):null,eg=Ca.offsets[be.nodes.house],je={state:"idle",pending:!1,door:null,load:()=>{}},eo={value:1};for(let e of Object.values(Oc.views))for(let t of["eye","target"])e[t][1]+=eg;var Sa=[],Fl={value:new Xn().load("./interior-warm.webp?v="+bn)};Ue&&(Fl.value.userData.halved=!0);Sa.push(Fl.value);Fl.value.colorSpace=Eo;var Li=Ze.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,Cy=!Ue&&(!Li||dt||Ze.has("capture")),yr=iu({scene:Ke,build:bn,phone:Ue&&!(dt&&Ze.get("phonesky")==="0"),visibleSun:Ll,visibleSunOn:Jf,billow:Cy,still:Li,halve:e=>{Ue?ec(e,1024):dt&&Ze.get("sky")==="half"&&ec(e,1024)}});Sa.push(yr.panoTex);yr.billowTex&&Sa.push(yr.billowTex);Z2.value=yr.panoTex;window.SKY=yr;var tg=i2({canvas:qe.domElement}),{camera:Ne,controls:Xf,heroFov:og,HORIZON:Sy,applyHorizon:ng,LOOKAT:$f,setCamMode:rg,restoreHero:Zf,restoreDefault:ag}=tg,eA=e=>(...t)=>(Qa.release(),e(...t));window.LOOKAT=eA($f);window.restoreHero=eA(Zf);window.restoreDefault=eA(ag);var{COLLIDE:Co,groundY:lo,registerBox:D2,registerLine:My,buildGroundGrid:Ry,collideCamera:sg}=Qp({camera:Ne,grid:Ra.island}),kl=Om({groundY:lo});window.COLLIDE=Co;window.groundY=lo;var Cn=kp({camera:Ne,controls:Xf,groundY:lo,locked:()=>je.pending,canvas:qe.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Qa.holds()||sg(e)},fov0:og(innerWidth/innerHeight),touchFirst:Nr,onHeroKey:()=>{Qa.release(),Zf()}});tg.bindFly(Cn);var{FLY:Mn,MOVE:Nf,fly:ig,walk:cg}=Cn;await new Promise(e=>setTimeout(e,0));var Rs=qu({scene:Ke,camera:Ne,groundY:lo,still:Li,lightTier:Ue,wind:()=>to.gust.value});window.LIFE=Rs;await new Promise(e=>setTimeout(e,0));var Tl=ju({scene:Ke,camera:Ne,groundY:lo,obstacles:Co,still:Li,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!fo?.busy&&_l.state==="done"});window.SONGBIRD=Tl;window.MOVE=Nf;var Qa=m2({camera:Ne,canvas:qe.domElement,FLY:Mn,groundY:lo,trunk:()=>Co.trunk,moving:()=>Cn.KEYS.w||Cn.KEYS.a||Cn.KEYS.s||Cn.KEYS.d||!!(Nf.f||Nf.r),enabled:()=>_l.state==="done"&&Mn.on&&!je.pending,onChange:e=>document.body.classList.toggle("seated",e)});dt&&(window.OPENING=_l,window.SEAT=Qa);var wa=[],Qi=[],Xo=[],Pf,Gf=[],ki=null,xl=null,Ea=xa({at:38,back:32}),Cl=xa({at:54,back:51}),Of=xa(Ue?{at:45,back:40}:{at:90,back:80}),Un=Ue&&wr&&!Ze.has("fulldetail")?[]:null,Si=Ue&&wr&&!Ze.has("fulldetail"),ba=!Ue&&wr&&!(dt&&Ze.get("mirrorlod")==="0")?[]:null,Qy=[.003,.01],Wf=ba?xa({at:1/0,back:-1/0}):null,tA=Ue&&!Ze.has("fullmeadow"),wn=[],Vn=null,Ti=null,lg=yc(2.45,Ca),{WIND:to,Wind:_s,Grass:wo,Cloth:Bt}=A2({islandTop:lg,clothWorkerUrl:new URL("./cloth-worker.js?v="+qn,import.meta.url).href,syncCloth:Ze.has("syncCloth"),field:Ue?[96,48]:[160,80]}),oA=Vu({scene:Ke,camera:Ne,wind:to,still:Li});Ue&&wn.push(oA.mesh);window.SMOKE=oA;var fg=jp({wind:()=>_s,collide:Co,treeDrop:Ca.offsets[be.nodes.tree],names:be.substrings,build:bn});await fg.ready();var{Tree:_t,TREE_VOLUME:yl,CROWN:Ba,LEAF_CUTOUT:Qf,LEAF_SHAPE_DECL:kf,BARK_DECL:ky,BARK_SHAPE:Ty,BARK_GIRTH:Dy,LEAF_SHAPE:z2,bleedLeafAtlas:_2,judgeTwigs:zy}=fg,_y=fetch("./tree-prune.bin?v="+bn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?Xp(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),L2={value:new lt(.269,.1863,.1262)},zs=null,En=Lm(Ue?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),nA={value:Ue?.06:.25},Di={value:new ze(Ue?6:5,Ue?60:38)},Dl={value:Ue?.24:1},Ag={value:Ue?2.04:1e3},rA={value:Ue?.3:0};$l({near:Dl.value,far:nA.value,from:Di.value.x,to:Di.value.y,feet:rA.value});var Sl=Ue?Fm({near:.6,far:.3,from:40,to:90}):null,vr=Ue?xa({at:80,back:65}):null,Ml=Ue?xa({at:1/0,back:-1/0}):null,Mi=null;window.CROWN=Ba;var Hr={level:{value:.02}};tm(q2,Hr.level);var wl=new At,Nt=Ll,It={map:{value:null},matrix:{value:new et},size:{value:new ze(2048,2048)},on:{value:0},lite:{value:Ue&&!Ze.has("fulldetail")&&!(dt&&Ze.get("shlite")==="0")?1:0}},ug={value:0},zl={value:1},aA={value:Ue?.35:.25},zi={c:{value:new j},h:{value:new j(1,1,1)}},sA=wu(qe,zi,{pairs:Ue?7:10,reach:Ue?4.2:5.4,points:Ue,sync:Ze.has("capture")});Ze.get("sward")==="0"&&(Pt.on=!1);var Qs=null;dt&&(window.SWARD_AT=sA);var Bn={c:{value:new gt(0,0,1,0)},half:{value:new ze(0,0)},hc:{value:new gt(0,0,1,0)},hh:{value:new ze(0,0)}};function Ly(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],i=r*o[0]+a*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),A=(g,w,E)=>{let v=Math.min(1,Math.max(0,(E-g)/(w-g)));return v*v*(3-2*v)},c=s/6.87,f=i/4.63,m=g=>Math.min(1.2,Math.max(-1.2,g)),h=-.16*(1-c*c)*A(.45,1,u)+.045*Math.sin(c*5.1+1.3)*A(.4,.62,u),x=.055*u*(.6+.4*Math.sin(c*2.3+.7))*m(f),p=.04*u*(.6+.4*Math.sin(f*2.9+2.1))*m(c),I=o[0]*x+n[0]*p+.018*Math.sin(e.y*1.7+s*.9)*u,b=o[1]*x+n[1]*p+.018*Math.sin(e.y*1.3+i*1.1)*u;return new j(I,h,b)}var Fy={value:zr.points.slice(0,-1).map((e,t)=>new gt(...e,...zr.points[t+1]))},Hy=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ci}
  vec2 shDab = vec2(0.);
  uniform float uWt;
  uniform float uMirror;
  uniform float uLod, uLodFar, uLodNear, uLodFeet, uWidenMax; uniform vec2 uLodRamp;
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
  const float ISLAND_TOP = ${lg.toFixed(2)};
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
`,F2=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,Ny=`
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
    vec3 stroke=diffuseColor.rgb*mix(vec3(1.26,1.28,1.24),vec3(1.12,1.10,.94),tip)*(.95+.10*stain.r);
    stroke+=vec3(.15,.125,.030)*tip*tip;

    float through=max(0.,dot(normalize(vBladeW-cameraPosition),normalize(uBladeSun)));
    stroke+=stroke*vec3(.34,.32,.03)*through*through*through*tip;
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
  #endif`,Py="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function ya(e,t,n=!1,o=[1,1,1],r=!1,a=!1,s=!1,i=null){let[d,u,A]=o.map(c=>c.toFixed(4));t==="tree"&&i&&(e.defines=Object.assign(e.defines||{},{[i.__define]:""})),e.onBeforeCompile=c=>{if((t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=ho()),c.uniforms.uWt=to.t,t==="blade"&&(c.uniforms.uWindMean=to.spd,c.uniforms.uGustDir=to.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&i)for(let[f,m]of Object.entries(i))f!=="__define"&&(c.uniforms[f]=m);c.uniforms.uMirror=ug,c.uniforms.uLod=zl,c.uniforms.uLodFar=nA,c.uniforms.uLodNear=Dl,c.uniforms.uLodFeet=rA,c.uniforms.uLodRamp=Di,c.uniforms.uWidenMax=Ag,c.uniforms.uMirrorKeep=aA,c.uniforms.uMirrorScale=a1,c.uniforms.uStepC=Bn.c,c.uniforms.uStepHalf=Bn.half,c.uniforms.uHouseC=Bn.hc,c.uniforms.uHouseHalf=Bn.hh,yo&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,yo.uniforms),c.vertexShader=Dr+lr+c.vertexShader,c.fragmentShader=Dr+lr+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=wd+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=Ju+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(c.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+c.vertexShader),t==="petal"&&n&&(c.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+c.vertexShader),t==="petal"&&a&&(c.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.fragmentShader.replace("#include <map_fragment>",""),c.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+c.vertexShader,c.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+c.vertexShader),t==="blade"&&r&&(c.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+c.vertexShader),t==="blade"&&a&&s?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=zi.c,c.uniforms.uRootH=zi.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),c.vertexShader=`#define SWARD_SCALE vec3(${d}, ${u}, ${A})
`+xu+c.vertexShader,c.uniforms.uSward=Pt.uniform):t==="blade"&&a&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=wo.uLean,c.uniforms.uGrassFlut=wo.uFlut,c.uniforms.uGrassTex=wo.uTex,c.uniforms.uGrassMin=wo.uMin,c.uniforms.uGrassSize=wo.uSize,c.uniforms.uTrunk=_t.uTrunk,c.uniforms.uBranch=_t.uBranch,c.uniforms.uTreeBase=_t.uBase,c.uniforms.uTreeH=_t.uHeight,c.uniforms.uFlutter=_t.uFlutter,c.uniforms.uTreeC=_t.uCentre,c.uniforms.uTreeW=_t.uWidth,c.uniforms.uLeafScale=En.uniforms.uLeafScale,c.uniforms.uShMatrix=It.matrix,c.uniforms.uShMap=It.map,c.uniforms.uShSize=It.size,c.uniforms.uShOn=It.on,c.uniforms.uShLite=It.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,kl.uniforms),c.vertexShader=`#define HAS_PART
`+tl()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=Nt,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+F2+li+c.vertexShader,c.fragmentShader=F2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=Fy,c.uniforms.uRearEntryBounds={value:new gt(Math.min(...zr.points.map(f=>f[0]))-.6,Math.min(...zr.points.map(f=>f[1]))-.6,Math.max(...zr.points.map(f=>f[0]))+.6,Math.max(...zr.points.map(f=>f[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&yo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${R1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),c.fragmentShader=xo+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Ny}
         ${Py}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),c.vertexShader=Hy+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        #ifdef SWARD
        transformed = swPos;
        #endif
        #ifdef ROOT_REL
        float clearance=8.*_root3q.w;
        float hem=min(1.,clearance);
        transformed*=hem;
        #ifdef LOOK_GROUND
        float footSink, bladeWidth;
        float gk = groundBladeScale(_root, length(cameraPosition.xz - _root),footSink,bladeWidth);


        float pasture=.5+.5*sin(.74*_root.x+.48*_root.y)*sin(.58*_root.y-.32*_root.x);
        gk*=.659+.152*pasture;
        bladeWidth*=(.773+.099*pasture)*mix(.52,1.,smoothstep(8.,24.,length(cameraPosition.xz-_root)));
        transformed *= gk < .02 ? vec3(0.) : vec3(bladeWidth,gk,bladeWidth);
        #endif
        // STATION_ROOT_SCALE
        #ifdef BLADE_NEAR

        vBladeAlong=length(transformed*vec3(${d}, ${u}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${d}, ${u}, ${A});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${u},${A});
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
                 vec2 dsp = dspW / vec2(${d}, ${A});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${Xl[0].toFixed(1)}, ${Xl[1].toFixed(1)}, lodDist)), uLod);
                   widest = mix(1.2, uWidenMax, smoothstep(2., 9., lodDist));
                 }



                 float fade=1.-keep, widthShare=keep;
                 if (uMirror > 0.5) {
                   widthShare=min(keep,uMirrorKeep);
                   float farShare=min(uMirrorKeep,.085);
                   keep=min(keep,mix(uMirrorKeep,farShare,smoothstep(2.6,8.,lodDist*uMirrorScale)));
                   fade=widthShare-keep;
                 }
                 if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);


                 float grow = uMirror < .5 || fade>0. ? smoothstep(0., max(.0001,min(fade,.18*keep)), keep-r1) : 1.;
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
                 vec2 fromRoot=(wpos.xz-_root)*(spread*grow-1.);
                 transformed.x += fromRoot.x / ${d};
                 transformed.z += fromRoot.y / ${A};
                 #ifdef ROOT_REL
                 ${yu}
                 #endif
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
                 vec2 dsp = dspW / vec2(${d}, ${A});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Gy(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let i=e.matrixWorld.elements,d=a.count,u=[];for(let x=0;x<8;x++){let p=t[x],I=t[x+1];u.push(p&&I?[p[0],p[1],I[0],I[1]]:[0,0,0,0])}let A=(x,p,I)=>{let b=Math.min(Math.max((I-x)/(p-x),0),1);return b*b*(3-2*b)},c=1/n.y,f=performance.now(),m=a.array,h=r.array;for(let x=0;x<d;x++){let p=m[x*3],I=m[x*3+1],b=m[x*3+2],g=i[0]*p+i[4]*I+i[8]*b+i[12],w=i[2]*p+i[6]*I+i[10]*b+i[14],E=Math.min(Math.max(h[x],0),1),v=1e3;for(let[D,T,k,F]of u){let L=k-D,z=F-T,H=Math.min(Math.max(((g-D)*L+(w-T)*z)/Math.max(L*L+z*z,1e-5),0),1),P=g-(D+H*L),N=w-(T+H*z);v=Math.min(v,Math.hypot(P,N))}let l=1-A(.3,1.05,v),y=E*.72*.78*l;E*=1-.78*l;let B=g+1.75014,C=w+4.38657,S=B*.6436-C*.7654,Q=-B*.7654-C*.6436,R=Math.max(Math.abs(S)-6.45,0),_=Math.max(Math.abs(Q)-4.26,0),M=1-A(.25,2.4,Math.hypot(R,_));y+=E*.72*.43*M,E*=1-.43*M,m[x*3+1]=I-y*c,h[x]=E}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-f).toFixed(0)} ms`)}for(let i of["normal","uv","_flower_flex"])o.attributes[i]&&o.deleteAttribute(i);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let i=new Uint8Array(s.count*s.itemSize);for(let d=0;d<i.length;d++)i[d]=Math.round(Math.min(Math.max(s.array[d],0),1)*255);o.setAttribute("color",new He(i,s.itemSize,!0))}}function Oy(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,s=new j,i=t.map(u=>{let A=new nt;for(let[f,m]of Object.entries(o.attributes))A.setAttribute(f,m);A.setIndex(new He(a.subarray(u.start,u.start+u.count),1));let c=new At;if(o.userData.meadowRepack&&u.min&&u.max)c.min.set(...u.min).divide(e.scale),c.max.set(...u.max).divide(e.scale);else for(let f=u.start;f<u.start+u.count;f++)c.expandByPoint(s.fromBufferAttribute(r,a[f]));return A.boundingBox=c,A.boundingSphere=c.getBoundingSphere(new Yt),A.userData=o.userData,A});e.geometry=i[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let d=[e];for(let u=1;u<i.length;u++){let A=new Re(i[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),wa.push(A),d.push(A)}return console.info(`blades: split into ${i.length} frustum-culled chunks`),d}async function H2(e){let t=performance.now(),n=await Hh(e,Jo);return dt&&(Je.bake=Je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var _i=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Ma.useWorkers?.(_i);var Uf=1,Wy=()=>{Uf++===0&&Ma.useWorkers?.(_i);let e=!0;return()=>{e&&--Uf===0&&Ma.useWorkers?.(0),e=!1}},dg=new MessageChannel,hg=[];dg.port1.onmessage=()=>hg.shift()();var yn=()=>new Promise(e=>{hg.push(e),dg.port2.postMessage(0)}),qf=0,Jo=async e=>{performance.now()-qf<4||(e&&io(e),await yn(),qf=performance.now())},Je={t0:by};if(dt){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let s=performance.now();Je[o+"First"]||(Je[o+"First"]=s),Je[o+"N"]=(Je[o+"N"]||0)+1;let i=r.apply(this,a);return i&&i.then?i.then(d=>(Je[o+"Last"]=performance.now(),d)):i})};e(Ma,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var ks=new ji().setMeshoptDecoder(Ma),Ia=/island_world_phone/.test(K2)?new ga().setWorkerLimit(_i).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(qe):null;Ia&&(ks.setKTX2Loader(Ia),Ia.init());var Jt=Ze.get("fish")!=="0"?yd({scene:Ke,time:to.t,light:e=>vn(e,Nt,It,eo)}):null;Jt&&Xo.push(Jt.group);var Vf=[],Tf=[],fo=null,Rl=await J2;J2=null;io({type:"stage",stage:"decoding"});Je.fetched=performance.now();var Uy=dt&&Ze.has("meadowrest")&&!Yf&&!tA,mg=()=>Promise.all([tc({url:wy,abs:Y2,cache:"background"},()=>{}),Uy?tc({url:Ey,abs:j2,cache:"background"},()=>{}):null]);async function N2([e,t],n){Je.meadowFetched=performance.now();let o={rest:t,twins:t?0:tA?rf:65536,workerUrl:new URL("./meadow-worker.js?v="+qn,import.meta.url).href,workers:n},r=Yf?ks:new ji().register(a=>o.plugin=new ll(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Je.meadowDecode=Math.round(o.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{o.rest=null}}var El,Ts=Rl&&mg();Ts&&Ts.catch(()=>{});Rl&&ks.parse(Rl,"./",async e=>{Rl=null,Je.parsed=performance.now(),!Yf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Ze.has("interior")&&!navigator.connection?.saveData&&(El=Ts.then(l=>N2(l,1)),El.catch(()=>{}),Ts=null),await yy,io({type:"stage",stage:"building",frac:0}),await yn();let t=e.scene;e=null,Xu(t,Ye,Ca);let n=t.getObjectByName(be.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let l=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&l.push(y)});for(let y of l){let B=a.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,B),y.removeFromParent()}l.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=l=>{let y=l;for(;y.parent;)y=y.parent;return y},i=async l=>{if(!l.isMesh)return;let y=l.geometry.userData&&l.geometry.userData.quant;if(y&&!l.geometry.userData.dequantized){l.geometry.userData.dequantized=!0;let U=performance.now();for(let[V,oe]of Object.entries(y)){let te=performance.now(),ae=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),$=l.geometry.attributes[ae];if(!$)continue;let ee=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(ee instanceof Int16Array))continue;if(Pp.has(V)){l.geometry.setAttribute(ae+"q",$),l.geometry.deleteAttribute(ae),(l.geometry.userData.quantGpu=l.geometry.userData.quantGpu||{})[ae]={c:oe.c.slice(),h:oe.h.slice()};continue}let Z=$.itemSize,de=$.count,Ae=new Float32Array(de*Z),ie=$.isInterleavedBufferAttribute?$.data.stride:Z,ve=$.isInterleavedBufferAttribute?$.offset:0,me=oe.c,Se=oe.h.map(Ie=>Ie/32767);for(let Ie=0;Ie<de;Ie+=16384){Ie&&await Jo();let Be=Math.min(de,Ie+16384);for(let se=Ie,pe=ve+Ie*ie;se<Be;se++,pe+=ie)for(let re=0;re<Z;re++){let le=ee[pe+re];Ae[se*Z+re]=me[re]+Se[re]*(le<-32767?-32767:le)}}l.geometry.setAttribute(ae,new He(Ae,Z)),dt&&(Je.dequantDetail=Je.dequantDetail||[]).push([l.name,V,+(performance.now()-te).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let q=l.material?.name;if(q===be.materials.houseRoofBoards&&Rd(l.geometry.attributes.position),q===be.materials.houseRoofBoards&&(Sh(l.geometry),Ch(l.geometry)),(q===be.materials.houseRoofBoards||q===be.materials.houseRoofEdgeTrim||q?.startsWith(be.prefixes.housePlaster))&&Ih(l.geometry.attributes.position),q?.startsWith(be.prefixes.housePlaster)){let V=_h(l.geometry);dt&&V&&(Je.posts=V),zh(l.geometry,He)}let W=performance.now();l.geometry.boundingBox=null,l.geometry.boundingSphere=null,l.geometry.attributes._tree_id||l.geometry.computeBoundingSphere(),dt&&(Je.dequant=Je.dequant||[]).push([l.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-W)])}if(l.geometry.attributes._tree_id&&await Gp(l.geometry,s(l),Jo),l.name.startsWith(be.prefixes.treeTable)){l.visible=!1;return}if(l.name.includes(be.substrings.clothes)){let U=l.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let q=new Float32Array(U.count*3);for(let W=0;W<U.count;W++)for(let V=0;V<3;V++)q[W*3+V]=U.getComponent(W,V);l.geometry.setAttribute("normal",new He(q,3))}}if(l.name.includes(be.substrings.bench)){l.position.set(26.8,l.position.y,-2.3),l.updateWorldMatrix(!0,!1),l.geometry.dispose();let U=l.matrixWorld.elements,q=l.scale;l.geometry=Bd(q,Ue,(W,V)=>lo(U[0]*W/q.x+U[8]*V/q.z+U[12],U[2]*W/q.x+U[10]*V/q.z+U[14])-U[13])}l.name.includes(be.substrings.clothes)&&lm(l,lo),l.material?.name===be.materials.pier&&(l.geometry.dispose(),l.geometry=im(Ue)),l.material?.name===be.materials.boat&&(l.geometry.dispose(),l.geometry=Zh(Ue));let B=l.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=Eo,l.userData.uniformPlaster=!!B?.name?.startsWith(be.prefixes.housePlaster),B?.name?.startsWith(be.prefixes.housePart)&&(C.anisotropy=Math.min(8,qe.capabilities.getMaxAnisotropy()))),ao.has("warp")&&B?.name?.startsWith(be.prefixes.housePart)&&(l.userData.houseWarp=!0,l.updateWorldMatrix(!0,!1),l.geometry.boundingBox||l.geometry.computeBoundingBox(),wl.union(l.geometry.boundingBox.clone().applyMatrix4(l.matrixWorld))),l.geometry.attributes.color_1&&(l.geometry.setAttribute("color",l.geometry.attributes.color_1),l.geometry.deleteAttribute("color_1"));let S=!!l.geometry.attributes.color,Q=!!B?.name?.includes(be.substrings.bark),R=!!B?.name?.includes(be.substrings.leaf),_=!!B?.name?.endsWith(be.substrings.oil)&&(Q||R);_&&R&&!ao.has("tree")&&(C=$u());let M=R,D=!M&&B&&B.name&&B.name.includes(be.substrings.petal);if(l.name===be.nodes.water){Ti=Np({renderer:qe,camera:Ne,scene:Ke,memoryTier:Ue,time:to.t,shadow:It,boatWaterline:q2,sun:Nt,dev:dt&&Ze.get("wdev")?Ze.get("wdev").split(","):[],ground:yo,mirror:{MIRROR:ug,MIRROR_KEEP:aA,LOD:zl,knobs:ft,applyBladeLod:Zl,skip:wn,leaf:En,holdFrame:()=>(Kf&1)===1,lods:vr||Wf}}),Vn=Ti.mesh,Rs.setRipples(Ti.ripples),l.visible=!1,l.userData.replaced=!0;return}let T=new ut({map:C,vertexColors:M||Q?S:S&&!C,side:at,fog:!0});T.name=B?.name||"",B?.name===be.materials.pier&&cm(T,Hr.level),B?.name===be.materials.housePaintRetint&&T.color.setRGB(.86,.82,.76),B?.userData.tint&&T.color.setRGB(...B.userData.tint),B?.name===be.materials.houseRearDoor&&T.color.setRGB(4.5,2.9,1.9);let k=B?.name===be.materials.housePaintRetint||B?.name===be.materials.houseRearDoor;if((k||B?.name?.startsWith(be.prefixes.houseWindow)&&l.geometry.attributes.position.count===4)&&(l.geometry.boundingBox||l.geometry.computeBoundingBox(),_d(l.geometry.boundingBox,k)),B?.name===be.materials.houseRearDoor){let U=l.geometry.attributes.uv;for(let q=0;q<U.count;q++)U.setX(q,1-U.getX(q));U.needsUpdate=!0}if(k&&Gd(T,$n[B.name===be.materials.houseRearDoor?1:0]),(B?.name===be.materials.boat||B?.name===be.materials.rope)&&nm(T,l,B.name===be.materials.rope),!C&&!S&&B&&T.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(D||M)&&(l.renderOrder=1),M&&(l.userData.treeCards=!0),Q&&(l.userData.treeBark=!0),M&&(T.alphaTest=.5,T.transparent=!1,S||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(be.prefixes.houseWindow)){l.geometry.boundingBox||l.geometry.computeBoundingBox();let U=Z1(l.geometry.boundingBox);l.geometry.attributes.position.count>4&&(T.polygonOffset=!0,T.polygonOffsetFactor=1,T.polygonOffsetUnits=0,l.renderOrder=.5),T.onBeforeCompile=q=>{q.uniforms.uWindowSky=Z2,q.uniforms.uSkyShift=yr.shift,q.uniforms.uSkyNear=yr.near,q.uniforms.uVisibleSun=Ll,q.uniforms.uVisibleSunOn=Jf;let W=Oc.materials[B.name]||{reflection:1,blur:1};q.uniforms.uGlazing={value:new ze(W.reflection,W.blur)},q.uniforms.uRoomPaint=Fl,q.uniforms.uDrape={value:U},q.uniforms.uRoomSettings={value:new ze(W.interior||0,W.roomVariation||0)},q.uniforms.uBlindOpening={value:W.blindOpening||0},q.uniforms.uFrontDaylight={value:W.frontDaylight||0},q.uniforms.uRoomSun=Nt,q.uniforms.uFrontGlazing={value:W.frontGlazing||0},q.uniforms.uSideCurtains={value:W.sideCurtains||0},q.uniforms.uGlazingLift={value:W.lift||0},q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),q.fragmentShader=uc+l0+f0+tu+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${ao.has("house")?`{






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
            ${eu}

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
          #include <opaque_fragment>`)},T.customProgramCacheKey=()=>"painted-window-glass-v368b"}l.userData.uniformPlaster&&bh(T,Ye,F0,Nt,It,xo,eo);let F=!!B?.name?.startsWith(be.prefixes.houseChimney),L=!!B?.name?.startsWith(be.prefixes.houseFlashing);(F||L)&&Wd(T,Ye,Nt,It,xo,eo,L);let z=l.name.includes(be.substrings.bench);z&&Cd(T,Nt,It,xo,eo);let H=!!B?.name?.startsWith(be.prefixes.houseGarden);if(H&&Mc(T,Nt,It,xo,eo,null,B.name===be.materials.doorStep),B?.name?.startsWith(be.materials.houseSillFlowers)&&(l.visible=!1,l.userData.replaced=!0),l.material=T,l.userData.basic=T,l.userData.oilTree=_,l.userData.keepPainted=H||z||F||L||l.userData.uniformPlaster||S&&!C||D||!_&&(Q||R),wa.push(l),th(l.name,B?.name)){if(l.castShadow=!(Ue&&(Q||l.name.includes(be.substrings.clothes))),l.receiveShadow=!0,Ue&&(Q||l.name.includes(be.substrings.clothes))&&wn.push(l),Ue&&Q&&(l.userData.lightenRatio=.1,l.userData.lightenError=.06),Ue&&l.name.includes(be.substrings.clothes)&&(l.userData.lightenRatio=.3),l.name.includes(be.substrings.house)?(D2(l,Co.pad,"house"),Qa.addOccluder(l)):l.name.includes(be.substrings.bench)&&D2(l,1.9),l.name.includes(be.substrings.bench)){let U=new j(1,0,0).transformDirection(l.matrixWorld),q=new j(0,0,1).transformDirection(l.matrixWorld),W=l.geometry.boundingBox.getCenter(new j).applyMatrix4(l.matrixWorld),V=l.geometry.attributes.position,oe=new j,te=-1e9;for(let $=0;$<V.count;$++)te=Math.max(te,oe.fromBufferAttribute(V,$).applyMatrix4(l.matrixWorld).y);let ae=new Map;for(let $=0;$<V.count;$++){if(oe.fromBufferAttribute(V,$).applyMatrix4(l.matrixWorld),oe.y<te-.12)continue;let ee=oe.clone().sub(W).dot(U),Z=Math.round(ee/.05),de=ae.get(Z);(!de||oe.y>de.y)&&ae.set(Z,{a:Z*.05,y:oe.y,f:oe.clone().sub(W).dot(q)})}Tl.setPerch({c:W,along:U,front:q,bins:[...ae.values()].sort(($,ee)=>$.a-ee.a)})}else l.name.includes(be.substrings.clothes)&&My(l,1.8);l.name.includes(be.substrings.bench)&&Qa.addBench(l)}else l.receiveShadow=!0;if(_&&R&&(l.receiveShadow=!0),l.name===be.nodes.meadow||l.parent?.name===be.nodes.meadow){let $e=function(he,Ve){let Ge=1/0,ht=1/0,rt=1/0,mt=-1/0,Ct=-1/0,po=-1/0;for(let St=he*3;St<Ve*3;St+=3){let vt=xe[St],Lo=xe[St+1],Lt=xe[St+2];Ge=Math.min(Ge,vt),ht=Math.min(ht,Lo),rt=Math.min(rt,Lt),mt=Math.max(mt,vt),Ct=Math.max(Ct,Lo),po=Math.max(po,Lt)}return{min:[Ge,ht,rt],max:[mt,Ct,po]}},U=s(l).getObjectByName(be.nodes.meadowTable),q=U&&(U.geometry||U.children[0]?.geometry);if(!q){console.warn("meadow repack: no WEB_meadow_table");return}let W=l.geometry,V=W.userData||{};io({type:"stage",stage:"expanding"});let oe=V.patterns||[],te={root:q.attributes.position,col:q.attributes.color||null,ph:q.attributes._phase,cnt:q.attributes._count,pat:q.attributes._pattern},ae=!!W.attributes.color,$=te.root.count,ee=W.attributes.position.count,Z=performance.now();U.updateWorldMatrix(!0,!1);let de=(U.geometry?U:U.children[0]).matrixWorld,Ae=new j,ie=oe.map(he=>he.length/3),ve=oe.map(he=>he.join()===Ji?n1:he),me=ah(W,l.scale,o,yo,Jt?.footprint),Se=tA,{fileStart:Ie,bph:Be,capacity:se}=await ip(te.cnt,te.ph,Se,Jo),pe=new Int16Array(se*4),re=ae?null:new Uint8Array(se*3),le=new Uint16Array(se),ge=0,Qe=oe.map(he=>hu(Math.max(...he)+1,he,Ji)),Te=[],Fe=[],ne=new Uint32Array($+1),xe=new Float32Array($*3);for(let he=0;he<$;he++){(he&16383)===0&&he&&await Jo({type:"stage",stage:"expanding",frac:.6*he/$});let Ve=Math.round(te.root.getX(he)*32767),Ge=Math.round(te.root.getY(he)*32767),ht=Math.round(te.root.getZ(he)*32767);Ae.set(Ve,Ge,ht).divideScalar(32767).applyMatrix4(de),xe[he*3]=Ae.x,xe[he*3+1]=Ae.y,xe[he*3+2]=Ae.z;let rt=Ie[he+1]-Ie[he],mt=Be[he];if(ne[he]=ge,Be[he]=mt===65535?0:mt,Se&&Be[he]>=rf)continue;let Ct=me(Ae.x,Ae.y,Ae.z,Ie[he],rt,Be[he]/65535),po=Ct?rt:Se?0:rt&1;if(!po)continue;let St=Ct?rh(Ae.x,Ae.y,Ae.z,o,lo,W.attributes.position,Ie[he],l.scale):0,vt=Ge+Math.round(St*(32767/de.elements[5]));Ct&&Qe[te.pat.getX(he)]&&(Te.push(ge),Fe.push(rt),mu(W.attributes.position,Ie[he],rt,Ae.y,lo(Ae.x,Ae.z),l.scale));let Lo=du(Ct,rt===8&&oe[te.pat.getX(he)]?.join()===Ji);for(let Lt=0;Lt<po;Lt++){let Kt=(ge+Lt)*4;pe[Kt]=Ve,pe[Kt+1]=vt,pe[Kt+2]=ht,pe[Kt+3]=Lo,le[ge+Lt]=mt}if(re){let Lt=Math.round(te.col.getX(he)*255),Kt=Math.round(te.col.getY(he)*255),Rn=Math.round(te.col.getZ(he)*255);for(let Zo=0;Zo<po;Zo++)re[(ge+Zo)*3]=Lt,re[(ge+Zo)*3+1]=Kt,re[(ge+Zo)*3+2]=Rn}ge+=po}ne[$]=ge,Ie[$]!==ee&&console.warn("meadow repack: vertex count mismatch",Ie[$],ee);let ue=he=>ne[he+1]>ne[he]&&pe[ne[he]*4+3]!==0;{let he=new j,Ve=new no,Ge=new j;de.decompose(he,Ve,Ge),Math.abs(Ve.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),zi.c.value.copy(he),zi.h.value.copy(Ge)}W.attributes._height&&!W.attributes._height4&&(W.setAttribute("_height4",W.attributes._height),W.deleteAttribute("_height"));let Me={},Y=he=>{let Ve=he.isInterleavedBufferAttribute?he.data.array:he.array,Ge=he.itemSize,ht=he.isInterleavedBufferAttribute?he.data.stride:Ge,rt=he.isInterleavedBufferAttribute?he.offset:0,mt=new Ve.constructor(ge*Ge);for(let Ct=0;Ct<$;Ct++){let po=ne[Ct+1]-ne[Ct];if(!po)continue;let St=ne[Ct]*Ge,vt=Ie[Ct]*ht+rt;for(let Lo=0;Lo<po;Lo++,St+=Ge,vt+=ht)for(let Lt=0;Lt<Ge;Lt++)mt[St+Lt]=Ve[vt+Lt]}return new He(mt,Ge,he.normalized)},fe=await cp(W.attributes,ne,Ie,Jo,!Se);if(fe){Me.position=fe.position,pu(fe.position.array,Te,Fe);for(let he=0;he<$;he+=32768)gu(fe.position.array,pe,ne[he],ne[Math.min($,he+32768)]),await Jo()}else for(let[he,Ve]of Object.entries(W.attributes))Me[he]=ge<ee?Y(Ve):Ve;Se&&await Jo(),Me._root3q=new He(pe.subarray(0,ge*4),4,!0),Me._phase=new He(le.subarray(0,ge),1,!0),re&&(Me.color=new He(re.subarray(0,ge*3),3,!0));let Ce=(he,Ve,Ge)=>he.isInterleavedBufferAttribute?new Jn(he.data,he.itemSize,he.offset+Ve*he.data.stride,he.normalized):new He(he.array.subarray(Ve*he.itemSize,Ge*he.itemSize),he.itemSize,he.normalized),_e=q.userData||{},ke=fm(Me,ne,l.scale,de,Ag.value,ft),tt=_e.bladeChunks&&_e.bladeChunks.length?_e.bladeChunks:[{bladeStart:0,bladeCount:$}],Pe=[];for(let he=0;he<tt.length;he++){let Ve=tt[he],Ge=Ve.bladeStart+Ve.bladeCount,{min:ht,max:rt}=$e(Ve.bladeStart,Ge),mt=Ve.max?[0,1,2].map(vt=>Math.max(Ve.max[vt]-rt[vt],ht[vt]-Ve.min[vt],0)):[1,1,1],Ct=Math.ceil(Ve.bladeCount/4),po=Se?ne:Ie,St=Ve.bladeStart;for(;St<Ge;){let vt=St,Lo=0;for(;vt<Ge&&vt-St<Ct;){let Mt=po[vt+1]-po[vt];if(Lo+Mt>65535)break;Lo+=Mt,vt++}vt===St&&(vt=St+1);let Lt=1048576,Kt=ke(St,vt),{tileOf:Rn}=Kt,Zo=new Float64Array(vt-St),ln=0,Pr=0,Fi=0;for(let Mt=St;Mt<vt;Mt++)ue(Mt)&&(Zo[ln++]=(Rn[Mt-St]*65536+Be[Mt])*Lt+(Mt-St),Pr+=ie[te.pat.getX(Mt)]||0,Fi+=ve[te.pat.getX(Mt)]?.length||0);Zo.subarray(0,ln).sort();let ka=new Uint16Array(Pr*3+Fi),Ls=new Float32Array(ln),Qn=new Uint32Array(ln),Fs=new Uint32Array(ln),Ta=Pr*3,Hs=ne[St],Da=ne[vt],Ns=0,Ps=0,Gs=Ta;Kt.first=new Uint32Array(Kt.groups[0].length+1).fill(ln),delete Kt.tileOf;for(let Mt=0;Mt<ln;Mt++){let Gr=St+Zo[Mt]%Lt,J=Be[Gr];for(;Ps<=Rn[Gr-St];)Kt.first[Ps++]=Mt;let X=oe[te.pat.getX(Gr)],ce=ne[Gr]-Hs;for(let ye=0;ye<X.length;ye++)ka[Ns++]=ce+X[ye];Ls[Mt]=Math.fround(J/65535),Qn[Mt]=Ns;let Ee=ve[te.pat.getX(Gr)];for(let ye=0;ye<Ee.length;ye++)ka[Gs++]=ce+Ee[ye];Fs[Mt]=Gs}let{min:Os,max:Hi}=$e(St,vt);for(let Mt=0;Mt<3;Mt++)Os[Mt]-=mt[Mt],Hi[Mt]+=mt[Mt];Pe.push({vA:Hs,vB:Da,index:ka,min:Os,max:Hi,lodR1:Ls,lodEnd:Qn,slimEnd:Fs,whole:Ta,cells:Kt}),St=vt}await Jo({type:"stage",stage:"expanding",frac:.6+.4*(he+1)/tt.length})}U.removeFromParent(),q.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${ge+" of "+ee+(Se?" verts (phone: half the blades)":" verts")}, ${oe.length} patterns, ${Pe.length} sub-chunks (uint16) expanded in ${(performance.now()-Z).toFixed(0)} ms`),l.updateWorldMatrix(!0,!1);let ct=new j;l.matrixWorld.decompose(new j,new no,ct),T.vertexColors=!0,T.needsUpdate=!0,ya(T,"blade",!0,ct.toArray(),!0,!0,!0);let Xe=[];Pe.forEach((he,Ve)=>{let Ge=new nt;for(let[mt,Ct]of Object.entries(Me))Ge.setAttribute(mt,Ce(Ct,he.vA,he.vB));fe&&fe.paint(Ge,he.vA,he.vB),Ge.setIndex(new He(he.index,1)),he.index=null;let ht=new At;ht.min.set(...he.min).divide(l.scale),ht.max.set(...he.max).divide(l.scale),Ge.boundingBox=ht,Ge.boundingSphere=ht.getBoundingSphere(new Yt),Ge.userData=W.userData;let rt;Ve===0?(rt=l,l.geometry=Ge):(rt=new Re(Ge,l.material),rt.name=l.name+"_c"+Ve,rt.userData=l.userData,rt.castShadow=l.castShadow,rt.receiveShadow=l.receiveShadow,l.parent.add(rt),rt.position.copy(l.position),rt.quaternion.copy(l.quaternion),rt.scale.copy(l.scale),wa.push(rt)),Xe.push(rt),fn.push({mesh:rt,c:he})}),W.dispose(),console.info(`blades: ${Xe.length} frustum-culled sub-chunks`),l.userData.keepPainted=!0,l.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(l.name===be.nodes.meadowTable||l.parent?.name===be.nodes.meadowTable){l.visible=!1;return}let P=(B?.name||"").startsWith(be.prefixes.housePart);if(S&&!C&&!H&&!P){l.updateWorldMatrix(!0,!1);let U=new j;l.matrixWorld.decompose(new j,new no,U),Gy(l,zr.points,U),ya(T,"blade",!!l.geometry.attributes._height,U.toArray(),!!l.geometry.attributes._phase,!!l.geometry.attributes._root),l.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Oy(l),l.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){l.updateWorldMatrix(!0,!1);let U=new j;l.matrixWorld.decompose(new j,new no,U);let q=await M1(l,Jo);if(q){if(T.map=null,T.transparent=!1,ya(T,"petal",!0,U.toArray(),!1,!0),Sl){let V=l.geometry.attributes._flower_root;Sl.attach(l,oe=>{let te=Math.sin(V.getX(oe)*12.9898+V.getZ(oe)*78.233)*43758.5453;return te-Math.floor(te)})}l.castShadow=!1;let W=S1(l,q,!!Sl);W&&(Qi.push(W),wa.push(...W.meshes)),Ue&&wn.push(l,...W?.meshes||[])}else T.alphaTest=.5,T.forceSinglePass=!0}else if(l.parent&&l.parent.name===be.nodes.island&&C&&!D){if(yo){let U=ch(l,o,Ra.island,Hr.level.value);vn(U.material,Nt,It,eo,{leafy:!0}),Ke.add(U),Xo.push(U)}Jt&&Jt.sampleGround(l),Co.grid||setTimeout(()=>{Co.grid||Ry(l)},1500)}else if(l.name===be.nodes.tree||Q){let U=await H2(l);_t.init(U),Vf.push(l);{let V=l.geometry.attributes.position,oe=U.min.y+.04*(U.max.y-U.min.y),te=0,ae=0,$=0;for(let ee=0;ee<V.count;ee++)V.getY(ee)<=oe&&(te+=V.getX(ee),ae+=V.getZ(ee),$++);Co.trunk={x:$?te/$:_t.cx,z:$?ae/$:_t.cz,r:2.2,top:_t.base+.55*_t.height},console.log(`tree: root (${Co.trunk.x.toFixed(2)}, ${Co.trunk.z.toFixed(2)}) from ${$} verts, crown centre (${_t.cx.toFixed(2)}, ${_t.cz.toFixed(2)}), ${_t.height.toFixed(1)} m tall`)}let q=xf(l.geometry);ya(T,"tree",!1,[1,1,1],!1,!1,!1,q);let W=new jr({depthPacking:Yr,side:at});if(ya(W,"tree",!1,[1,1,1],!1,!1,!1,q),W.customProgramCacheKey=()=>"wood-depth-v166",Q&&Yo(l.geometry,"_sroot")){let V=(oe,te)=>{let ae=oe.onBeforeCompile;oe.onBeforeCompile=$=>{ae&&ae($),$.uniforms.uCrownMask=Ba.mask,$.uniforms.uCrownBox=Ba.box,$.uniforms.uLeafKeep=En.uniforms.uLeafKeep,$.uniforms.uBarkFlat=L2,$.vertexShader=kf+ky+$.vertexShader.replace("#include <project_vertex>",Ty+Dy+"#include <project_vertex>"),te&&($.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Kp+$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Yp))}};V(T,!0),V(W,!1),W.customProgramCacheKey=()=>"wood-depth-v346"}l.customDepthMaterial=W}else if(M){let U=await H2(l);_t.init(U),Vf.push(l);let q=xf(l.geometry);ya(T,"tree",Yo(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),_&&R&&_2(C);let W=T.onBeforeCompile;if(T.onBeforeCompile=V=>{if(W&&W(V),_){V.uniforms.uOilSun=Nt,V.uniforms.uOilLive=eo,V.uniforms.uCanopyC=yl.centers,V.uniforms.uCanopyR=yl.radii,V.uniforms.uCanopyRight=yl.right,V.uniforms.uCanopyDepth=yl.depth;let oe=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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

            float canopySkin(vec3 p) {
              float r=9.;
              for(int i=0;i<6;i++) {
                vec3 offset=p-uCanopyC[i];
                r=min(r,length(vec3(dot(offset,uCanopyRight),offset.y,dot(offset,uCanopyDepth))/uCanopyR[i]));
              }
              return smoothstep(.35,1.1,r);
            }
            `,te=Ue?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ae=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+oe+li),$=Yo(l.geometry,"_leaf_pivot")?z2:"";$&&(V.uniforms.uCrownMask=Ba.mask,V.uniforms.uCrownBox=Ba.box,V.uniforms.uLeafKeep=En.uniforms.uLeafKeep);let ee=Yo(l.geometry,"_leaf_seed");V.vertexShader=ae+($?kf:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+ed+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${$}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${Yo(l.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             vClump = crownClump(${Yo(l.geometry,"_leaf_pivot")?"_leaf_pivot":"position"},normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)));
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?canopyTransmission(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),V.fragmentShader=xo+(te&&te+`varying float vShade;
`||oe)+Zu+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",Qf).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${te?"float shell=vCanopy.x;":"float shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float thr=mix(0.66,0.33,form)+0.10*(1.0-${te?"vShade":"meadowShadowFast()"})-0.6*vLightBias;
              float lit=smoothstep(thr-.22,thr+.22,score);


              float skyFace=smoothstep(-.57,.63,vOilNormal.y);
              float spray=.5+.5*sin(dot(vLeafRest,vec3(2.17,3.11,2.81))+1.6*r1);
              float broken=score-.21*(1.-spray)-.17*(1.-skyFace)-.16*(1.-r2);
              float nearLeaf=1.-group;
              lit=mix(lit,smoothstep(thr-.29,thr+.48,broken),nearLeaf*.86);
              float brush=clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))/.216,.64,1.27);




              vec2 xy=vec2(vLeafRest.x+.48*vLeafRest.z,vLeafRest.y-.31*vLeafRest.z);
              vec4 paint=texture2D(uGardenBrush,xy*.34);
              float value=clamp(lit+.39*(paint.r-.5)+.07*(paint.g-.5),0.,1.);


              float honey=smoothstep(10.2,15.8,vLeafRest.y+.35*(vLeafRest.x-31.));
              float skylight=smoothstep(-.45,.72,vOilNormal.y);
              value=clamp(value*.87+.047*honey+.13*(paint.r-.52)-.10*(1.-skylight),0.,1.);
              value=clamp(value+nearLeaf*(.54*vClump+.07),0.,1.);
              vec3 shadeCol=mix(vec3(.014,.042,.036),vec3(.050,.092,.032),paint.r);
              vec3 midCol=mix(vec3(.074,.180,.062),vec3(.195,.256,.034),honey);
              vec3 litCol=mix(vec3(.245,.39,.061),vec3(.582,.509,.071),(.45*form+.55*honey)*(1.-.49*nearLeaf));
              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 col=mix(shadeCol,midCol,smoothstep(.02,.56,value));
              col=mix(col,litCol,smoothstep(.45,.98,value));
              col*=1.+(.17-.10*group)*(r2-.5)+.24*(paint.g-.5);
              col+=vec3(.19,.155,.045)*paint.b*(.18+value);
              col+=vec3(.32,.21,.09)*paint.a*smoothstep(.31,.75,value);
              col+=vec3(.156,.122,.048)*max(0.,brush-.88)*value;

              { float crestLit=nearLeaf*smoothstep(.52,.96,value), belly=nearLeaf*smoothstep(-.05,-.70,vClump)*(1.-smoothstep(.25,.60,value));
                col=mix(col,mix(vec3(.355,.450,.092),vec3(.450,.455,.135),honey*form)*(.76+.34*r1)*(.82+.32*paint.r),.66*crestLit); col*=mix(vec3(1.),vec3(.52,.70,.80),belly); }
              float backlit=pow(max(0.,dot(normalize(vOilPosition-cameraPosition),sunDir)),4.);
              float amber=nearLeaf*backlit*shell*(.22+.78*skyFace);
              col+=amber*vec3(.114,.080,.009);


              if(nearLeaf>0.){
                float skin=${te?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.012,.036,.024);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,r2),plate);


              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              if(against>0.){
                float thin=pow(${te?"max(vCanopy.y,0.)":"canopyTransmission(vOilPosition,through)"},.30);
                thin=clamp(smoothstep(.16,.92,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5),0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.150,.255,.038),smoothstep(.12,.52,thin)); glow=mix(glow,vec3(.285,.405,.052),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}V.fragmentShader=V.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},_){let V=new jr({depthPacking:Yr,map:C,alphaTest:.5,side:at});ya(V,"tree",Yo(l.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let oe=V.onBeforeCompile;V.onBeforeCompile=te=>{oe(te),Yo(l.geometry,"_leaf_pivot")&&(te.uniforms.uCrownMask=Ba.mask,te.uniforms.uCrownBox=Ba.box,te.uniforms.uLeafKeep=En.uniforms.uLeafKeep,te.vertexShader=kf+te.vertexShader.replace("#include <project_vertex>",z2+`
#include <project_vertex>`)),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",Qf)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+l.name,l.customDepthMaterial=V}T.customProgramCacheKey=()=>"treecards-"+l.name,console.log(`tree cards: ${l.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${_t.height.toFixed(1)} m x ${_t.uWidth.value.toFixed(1)} m`)}else l.name.includes(be.substrings.clothes)&&(l.userData.shadowDynamic=!0,U1(T),Bt.pending=l);let N=S&&!C&&!H&&!(B?.name||"").startsWith(be.prefixes.housePart)||D,G=l.userData.uniformPlaster||F||L||z||H||M||N;G||vn(T,Nt,It,eo,{wind:l.name===be.nodes.tree||Q,turf:l.parent?.name===be.nodes.island,glass:!!B?.name?.startsWith(be.prefixes.houseWindow),roof:B?.name===be.materials.roofPaint1||B?.name===be.materials.roofPaint2,bark:Q,soft:l.name.includes(be.substrings.clothes),stiff:Ue&&l.name.includes(be.substrings.clothes),skim:B?.name===be.materials.boat||B?.name===be.materials.pier,trim:B?.name===be.materials.houseRoofEdgeTrim,houseCentre:new j(...F0.center),ground:l.parent?.name===be.nodes.island?yo:null,bank:{level:Hr.level,time:to.t}}),l.userData.keepPainted=!0,l.userData.shadowRole={material:B?.name,cast:l.castShadow,receive:l.receiveShadow,response:M?"translucent canopy":N?"meadow":G?"authored sun/fill":"shared sun/fill"};let O=l.geometry.userData.lod&&a.get(l.geometry.userData.lod.id),K=l.userData.uniformPlaster?"walls":B?.name===be.materials.roofPaint1?"roof":null;if(K){r[K]=l;let U=l.geometry.attributes.position;for(let q of new Set([l.geometry.index,O?.near,O?.far]))q?.array&&Im(q.array,W=>U.getZ(W)+3.52)}Bm(r.roof,r.walls),B?.name===be.materials.ground&&T.side===at&&(T.side=uA,T.shadowSide=at,Cm(l,T,Ye)),O&&vr?O.near?l.userData.lodPending={near:O.near,far:O.far||null}:O.far&&(l.userData.lod={near:l.geometry.index,far:O.far,on:"near"},vr.add(l)):Un&&!O&&!N&&!M&&!D&&l.geometry.index&&l.geometry.index.count>=Cf*3&&Un.push(l),ba&&!N&&!M&&!D&&l.geometry.index&&l.geometry.index.count>=Cf*3&&ba.push(l)},d=[];t.traverse(l=>{l.isMesh&&d.push(l)});let u=[],A=performance.now();for(let l=0;l<d.length;l++){let y=d[l];performance.now()-A>4&&(io({type:"stage",stage:"building",frac:l/d.length}),await yn(),A=performance.now()),qf=performance.now();let B=performance.now();await i(y),dt&&u.push([y.name,Math.round(performance.now()-B)])}dt&&(Je.visits=u.sort((l,y)=>y[1]-l[1]).slice(0,8)),Je.visited=performance.now(),Ke.add(t),Xo.push(t),je.doors=(()=>{let l=t.getObjectByName(be.nodes.house);return l?$n.map(y=>l.localToWorld(new j(...y.at))):[]})(),n&&(je.view=p2(n,yt)),je.door=je.doors[0]||null;{let l=t.getObjectByName(be.nodes.house);if(l){l.updateWorldMatrix(!0,!1);let y=l.matrixWorld.clone().invert(),B=new j;Rs.setKeepOut((C,S)=>(B.set(C,l.matrixWorld.elements[13],S).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let c,f=!1;je.prefetch=()=>{if(f||Ze.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;f=!0;let l=B1(Si);c=caches.open("isola-world").then(async y=>{if(await y.match(l))return null;let B=await fetch(l,{priority:"low"});if(!B.ok)return null;let C=0,S=Si?2667608:2463164,R=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(_,M){C+=_.byteLength,je.state==="loading"&&(je.progress=Math.max(je.progress||0,.55*Math.min(C/S,1))),M.enqueue(_)}}))):B).blob();return R.size!==(Si?2667608:2463164)?null:(y.put(l,new Response(R)).catch(()=>{}),R)}).catch(()=>null),c.then(()=>setTimeout(()=>{c=null},15e3))},je.load=async()=>{if(je.state!=="idle"||Ze.has("nohouse"))return;je.state="loading",je.t0=performance.now();let l=je.T={};je.progress=0;let y=c;c=null;let B,C=ks;try{if(B=Wy(),Si){let Q=new ga().setWorkerLimit(_i).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(qe);C=new ji().setMeshoptDecoder(Ma).setKTX2Loader(Q)}let{loadInterior:S}=await import("./interior-SCOVT7L5.js");await S({approaching:y,yieldTask:yn,THREE:Ye,scene:Ke,loader:C,phone:Si,still:_o,levelsWorker:Ze.has("nolevels")?null:new URL("./simplify-worker.js?v="+qn,import.meta.url).href,onProgress:Q=>{je.T===l&&je.state==="loading"&&(je.progress=Math.max(je.progress,Q))},root:t,collide:Co,memoryTier:Ue,marks:l,lookat:$f,pose:Ze.get("interior"),renderer:qe,camera:Ne,fly:Mn,clipAlso:[be.nodes.meadow,be.nodes.island],roof:{box:wl,names:be}}),je.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-je.t0)} ms`),je.pending&&(Jr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){je.state="failed",Jr().hide(),console.error("the house failed to load",S)}finally{je.pending&&(je.pending=!1,Cn.releaseMovement()),B?.(),C!==ks&&C.ktx2Loader.dispose()}},Ze.has("interior")&&je.load();let m=()=>{--Uf===0&&Ma.useWorkers?.(0),Ia&&Ia.dispose()},h=async()=>{let l=B=>io({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{l(.035),y=await(El||(Ts||mg()).then(C=>N2(C,_i)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([oc(Y2),oc(j2)])}finally{El=Ts=null}if(m(),!y){Gm("The meadow could not load.");return}{l(.09);let B=y.scene;y=null,B.userData.terrainProfile!==Ca.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+Ca.version);let C=[];B.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Jo(),await i(S);if(l(.19),Jt&&Jt.clearMeadow(B,s1),Ua(B,new Set),fn.length&&!Ze.has("capture")){B.updateMatrixWorld(!0);let S=fn[0].mesh,Q=[...i1(),sA.material(S.material)].filter(R=>R!==S.material).map(R=>m1(S,R));await t0(Ye,qe,Ke,B,Q,"meadow",null,R=>l(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Ke.add(B),Xo.push(B),Je.meadowReady=performance.now(),C1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let l=await _y,y=null,B=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&C.geometry.attributes._tree_id&&(y=C),C.isMesh&&C.userData.treeCards&&C.geometry.index&&Yo(C.geometry,"_leaf_pivot")&&(B=C)}),y&&l&&$p(l,va(y.geometry),B&&va(B.geometry)))if(L2.value.setRGB(...l.flat),Op(y.geometry,Float32Array.from(l.girth,C=>C>=255?1:C/1e3)),y.geometry.userData.pruned===(Ue?"phone":"full")){if(Je.treePrune={mode:"baked"},B){let C=vf(B.geometry,"_leaf_seed");En.attach(B,S=>C.getX(S),!0)}}else{let C=R=>zy(t,En.keep,l,R==="off"?null:_=>{let M=l.unitOf1[_];return M!==65535&&(l.flags[M]&(R==="all"?1:2))!==0},Jo),S=new Map;for(let R of dt?hl:[ft.treePrune])await yn(),S.set(R,await C(R));await yn(),zs=Zp({data:l,bark:y,leaf:B,leafLod:En,leafRows:B&&va(B.geometry),judge:R=>S.get(R),keepFull:dt});let Q=zs.apply(ft.treePrune);Je.treePrune=Q,console.info(`crown (${Q.mode}): ${Q.shootsDropped} of ${Q.shoots} shoots out (${Q.judged} judged bare or outside), bark ${Q.bark[0]} -> ${Q.bark[1]} tris${Q.barkFar?`, its far level ${Q.barkFar[0]} -> ${Q.barkFar[1]}`:""}, leaves ${Q.leaf?Q.leaf[0]+" -> "+Q.leaf[1]:"-"} tris (drawn ${Q.leavesDrawn}) in ${Q.ms} ms`)}else if(y&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),B){let C=vf(B.geometry,"_leaf_seed");En.attach(B,S=>C.getX(S))}if(dt&&(window.CROWN_PRUNE=zs),y&&!y.castShadow){let C=J1(y.geometry.attributes.position,ha.trunk_base_world,10.5);C&&(Ke.add(C),wn.push(C))}}Je.twigs=performance.now(),await yn();let x=Yu(t,be);if(x){if(ao.has("warp"))for(let l of x.spots)l.add(Ly(l,wl));Tl.setRoof(x.spots,x.yaw)}t.traverse(l=>{l.isMesh&&l.material?.name===be.materials.chimneyFlue&&l.material.color.setHex(1971729)});{let l=t.getObjectByName(be.nodes.house),y=null;if(t.traverse(B=>{B.isMesh&&B.material?.name===be.materials.doorStep&&(y=B)}),l){l.updateWorldMatrix(!0,!1);let B,C,S=[];l.traverse(H=>{H.material?.name?.startsWith(be.prefixes.houseWindow)&&H.geometry.attributes.position.count===4&&S.push(H),H.material?.name===be.materials.houseRearDoor&&(B=H),H.material?.name===be.materials.housePaintRetint&&(C=H)}),vm(t,be,l);let Q=H1(),R=xl=N1(),_=new Br().setFromMatrix4(l.matrixWorld).invert();for(let H of[Q,R])Mc(H.material,Nt,It,xo,eo,null,H===R),H.userData.houseWarp=!0,H.castShadow=!0,H.userData.keepPainted=!0,l.add(H),Ea.add(H);Q.geometry.boundingSphere.radius+=.09,Q.customDepthMaterial=new jr({depthPacking:Yr,side:at});for(let H of[Q.material,Q.customDepthMaterial])Dd(H,wo,to.t,_);Mh(Ye,B,H=>vn(H,Nt,It,eo),C,l,S),l.traverse(H=>{if(H.userData.doorHardware===void 0)return;Kc(H.geometry);let{broad:P}=H.userData,N=H.geometry.index?.array;delete H.userData.broad,P&&N&&Ml&&(H.userData.lod={near:H.geometry.index,far:null,on:"near",fine:[{error:.004,index:new He(Uint16Array.from(P,G=>N[G]),1)}]},Ml.add(H))});let{w:M,d:D}=Gn,T=l.localToWorld(new j(Gn.x,0,Gn.z)),k=new j(1,0,0).transformDirection(l.matrixWorld),F=new j(0,0,1).transformDirection(l.matrixWorld),L=new ze(k.x,k.z).normalize();Bn.c.value.set(T.x,T.z,L.x,L.y),Bn.half.value.set(M/2+.06,D/2+.06),yo&&(yo.uniforms.uStoneFrame.value.copy(Bn.c.value),yo.uniforms.uStoneHalf.value.set(M/2,D/2));let z=l.localToWorld(new j((yt.x[0]+yt.x[1])/2,0,(yt.z[0]+yt.z[1])/2));if(Bn.hc.value.set(z.x,z.z,L.x,L.y),Bn.hh.value.set((yt.x[1]-yt.x[0])/2-.42,(yt.z[1]-yt.z[0])/2-.42),yo&&(yo.uniforms.uHomeFrame.value.copy(Bn.hc.value),yo.uniforms.uHomeHalf.value.copy(Bn.hh.value)),y){y.updateWorldMatrix(!0,!1);let H=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=l.matrixWorld.clone().invert().multiply(y.matrixWorld),N=H.attributes.position,G=new j,O=new j,K=[],U=-1e9,q=1e9;for(let V=0;V<N.count;V+=3){if([0,1,2].every($=>(G.fromBufferAttribute(N,V+$).applyMatrix4(P),a0.old(G.x,G.y,G.z))))continue;let oe=0,te=0;for(let $=0;$<3;$++)G.fromBufferAttribute(N,V+$).applyMatrix4(P),oe+=G.x/3,te+=G.z/3;if(!(oe>1.3&&oe<3.16&&te>.62&&te<1.56)){K.push(V);continue}for(let $=0;$<3;$++)O.fromBufferAttribute(N,V+$).applyMatrix4(y.matrixWorld),U=Math.max(U,O.y),q=Math.min(q,O.y)}if(U>-1e8){let V=new nt;for(let[ee,Z]of Object.entries(H.attributes)){let de=new Z.array.constructor(K.length*3*Z.itemSize);K.forEach((Ae,ie)=>de.set(Z.array.subarray(Ae*Z.itemSize,(Ae+3)*Z.itemSize),ie*3*Z.itemSize)),V.setAttribute(ee,new He(de,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=V,q-=.23;let oe=U-q,te=Qd(M,oe,D);te.applyMatrix4(new et().makeBasis(k,new j(0,1,0),F).setPosition(T.x,q+oe/2,T.z)),te.applyMatrix4(y.matrixWorld.clone().invert());let ae=y.material.clone();Mc(ae,Nt,It,xo,eo),kd(ae);let $=new Re(te,ae);$.name="IQ_door_step_stone",$.castShadow=y.castShadow,$.receiveShadow=y.receiveShadow,$.userData={...y.userData},$.position.copy(y.position),$.quaternion.copy(y.quaternion),$.scale.copy(y.scale),y.parent.add($)}let W=$n.find(V=>V.tint&&V.frame===be.materials.doorStep);if(W){let V=y.geometry.index?y.geometry.toNonIndexed():y.geometry,oe=V.attributes.position,te=l.matrixWorld.clone().invert().multiply(y.matrixWorld),ae=new j,$=[],ee=[];for(let Z=0;Z<oe.count;Z+=3){let de=0,Ae=0,ie=0,ve=1e9;for(let Se=0;Se<3;Se++)ae.fromBufferAttribute(oe,Z+Se).applyMatrix4(te),de+=ae.x/3,Ae+=ae.y/3,ie+=ae.z/3,ve=Math.min(ve,ae.y);(de>W.x[0]-.08&&de<W.x[1]+.08&&ie>W.hinge[1]-.105&&ie<W.hinge[1]+.035&&ve>W.y[0]-.025&&Ae>W.y[0]+.01?ee:$).push(Z)}if(ee.length){let Z=me=>{let Se=new nt;for(let[Ie,Be]of Object.entries(V.attributes)){let se=new Be.array.constructor(me.length*3*Be.itemSize);me.forEach((pe,re)=>se.set(Be.array.subarray(pe*Be.itemSize,(pe+3)*Be.itemSize),re*3*Be.itemSize)),Se.setAttribute(Ie,new He(se,Be.itemSize,Be.normalized))}return Se},de=Z($),Ae=Z(ee);for(let me of[de,Ae])me.computeBoundingSphere(),me.computeBoundingBox();V!==y.geometry&&V.dispose(),y.geometry.dispose(),y.geometry=de;let ie=y.material.clone();ie.onBeforeCompile=y.material.onBeforeCompile,ie.customProgramCacheKey=y.material.customProgramCacheKey,ie.color.multiply(new lt(...W.tint)),ie.name=y.material.name+"_frame";let ve=new Re(Ae,ie);ve.name="IQ_rear_door_frame",ve.castShadow=y.castShadow,ve.receiveShadow=y.receiveShadow,ve.userData={...y.userData},ve.position.copy(y.position),ve.quaternion.copy(y.quaternion),ve.scale.copy(y.scale),y.parent.add(ve),Kc(Ae)}}Kc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(wa.map(l=>({name:l.name,...l.userData.shadowRole,movingDepth:!!l.customDepthMaterial}))));{let l=t.getObjectByName(be.nodes.island),y=new At().setFromObject(l||t);wo.init(y)}if(window.S=Ke,window.RENDERER=qe,window.CAM=Ne,window.CTRL=Xf,window.PHYS={Wind:_s,Grass:wo,Tree:_t,Cloth:Bt,Part:kl},xg(!0),Je.halve0=performance.now(),Ue){let l=[];o0(Ke,y=>l.push(y),Sa);for(let y of l)ec(y,1024)&&await Jo()}Je.halve=performance.now();let p=Un&&Un.length?I2(Ke,Un):[],I=ba&&ba.length?S2(ba):null,b=l=>!!l.material?.name?.includes(be.substrings.bark),g=l=>!!l.userData.sashRanges||(l.name===be.nodes.island||l.parent?.name===be.nodes.island)&&!l.userData.lod?.far||!!l.geometry.attributes._leaf_pivot||!!l.geometry.attributes._root3q||l===Bt.mesh||l===Bt.pending;if(vr&&wr&&!Ze.has("fulldetail")){Mi=Mf(Rf(Ke,1500,g));for(let{o:l}of Mi)(b(l)||l.name===be.nodes.island||l.parent?.name===be.nodes.island)&&(l.userData.keepThin=0)}Pf=d1(wa,be),Gf=[...Pf,...Qi.flatMap(l=>l.meshes).map(l=>({mesh:l,drift:.95}))],xl&&(xl.geometry.computeBoundingBox(),Gf.push({mesh:xl,drift:.35}));{let l=t.getObjectByName(be.nodes.house);l&&(l.updateWorldMatrix(!0,!1),ki=Ks(l.matrixWorld))}Ke.traverse(l=>{let y=jc(l,be);y&&_o.add(l,y)});let w=Ua(Ke,new Set([(Bt.mesh||Bt.pending)&&(Bt.mesh||Bt.pending).geometry,...p.map(l=>l.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),ao.has("warp")){let l=wl,y={uHB0:{value:l.min.clone()},uHB1:{value:l.max.clone()}},B=S=>{Object.assign(S.uniforms,y);let Q=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
`+S.vertexShader.replace("#include <project_vertex>",`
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
            transformed += inverse(mat3(modelMatrix)) * d;${Q?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let Q=S.onBeforeCompile,R=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(_,M)=>{Q&&Q(_,M),B(_)},S.customProgramCacheKey=()=>R()+"-warp",S.needsUpdate=!0};Ke.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let Q of Array.isArray(S.material)?S.material:[S.material])C(Q);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new jr({depthPacking:Yr}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let E=wa.find(l=>l.userData.treeBark)?.material.map,v=L1(ha.trunk_base_world,lo,E);if(vn(v.material,Nt,It,eo,{bark:!0}),v.castShadow=!0,v.userData.shadowStatic=!0,Ke.add(v),Xo.push(v),_o.add(v,.05),Ea.add(v),yo&&ao.has("grass")){let l=lh(lo,wo,o,Jt?.footprint,Ra.island);if(vn(l.material,Nt,It,eo,{leafy:!0}),Ke.add(l),Xo.push(l),_o.add(l,jc(l,be)),Ze.get("turf")!=="0"){let B=yo.uniforms.uGroundBox.value;Qs=qm(Ue?"phone":"desk",{...yo.uniforms,...kl.uniforms,uGardenBrush:ho(),uTurfSun:Nt,uWt:to.t,uWindMean:to.spd,uGustDir:to.gust,uGrassLean:wo.uLean,uGrassFlut:wo.uFlut,uGrassTex:wo.uTex,uGrassMin:wo.uMin,uGrassSize:wo.uSize,uShMatrix:It.matrix,uShMap:It.map,uShSize:It.size,uShOn:It.on,uShLite:It.lite},Um(B,lo,(C,S)=>gs(C,S,o,Jt?.footprint)),B),Ke.add(Qs.group),Xo.push(Qs.group),dt&&(window.TURF=Qs)}let y=o&&dh(lo,wo,o,Ue);y&&(vn(y.material,Nt,It,eo,{turf:!0}),Ke.add(y),Xo.push(y),Of.add(y),_o.add(y,jc(y,be)));{let B=Dh(lo,Hr.level.value,(C,S,Q)=>gs(C,S,o,Jt?.footprint)<Q,Ue);vn(B.material,Nt,It,eo),Ke.add(B),Xo.push(B),_o.add(B,.05),Ue&&wn.push(B)}{let B=Gu(lo,{level:Hr.level,time:to.t},Ue);vn(B.material,Nt,It,eo,{leafy:!0}),Ke.add(B),Xo.push(B),B.userData.lod={near:B.geometry.index,far:new He(new B.geometry.index.array.constructor(0),1),on:"near"},Cl.add(B),wn.push(B);let C=Ou(lo,{level:Hr.level},Ue);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},Ke.add(C),Xo.push(C),Cl.add(C),wn.push(C)}}if(ao.has("tree")){let[l,y,B,C]=await Promise.all([fetch("./tree-grown.bin?v="+bn).then(T=>T.arrayBuffer()).then(yh),fetch("./tree-masses.json?v="+bn).then(T=>T.json()),fetch("./tree-paint-value.json?v="+bn).then(T=>T.json()),new Xn().loadAsync("./tree-paint-value.png?v="+bn)]);C.colorSpace=br,C.minFilter=Ot,C.generateMipmaps=!1;let S=ha.trunk_base_world,Q=l.cutY,R=null,_=null;if(Ke.traverse(T=>{if(T.userData.treeCards&&(R=R||T.material.map,T.visible=!1,T.castShadow=!1),T.userData.treeBark){_=_||T.material.map;let k=T.material,F=k.onBeforeCompile,L=k.customProgramCacheKey.bind(k);k.onBeforeCompile=(z,H)=>{F&&F(z,H),z.vertexShader=`varying float vCutY;
`+z.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),z.fragmentShader=`varying float vCutY;
`+z.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+Q.toFixed(3)+") discard;")},k.customProgramCacheKey=()=>L()+"-cut",k.needsUpdate=!0,T.castShadow=!1}}),!R){R=Ia?await Ia.loadAsync("./tree-leaf-atlas.ktx2?v="+bn):await new Xn().loadAsync("./tree-leaf-atlas.webp?v="+bn),R.flipY=!1,R.colorSpace=Eo,R.wrapS=R.wrapT=Ws,R.needsUpdate=!0,_2(R);let[T,k]=l.treeBox;_t.init(new At(new j(...T),new j(...k))),Co.trunk&&(Co.trunk.x=S[0],Co.trunk.z=S[2])}let M=B.base,D={tex:C,box:new gt(M[0]+B.x0,M[1]+B.y0,1/(B.x1-B.x0),1/(B.y1-B.y0))};for(let T of xh({grown:l,atlas:R,barkMap:_,leafCutout:Qf,domes:y.masses,sun:Nt,shadow:It,shadowFrag:xo,tree:_t,time:to.t,paint:D,trunk:{cutY:Q,uv:l.run,base:S},wind:_s,sceneSun:Nt,sceneLive:eo}))Ke.add(T)}(async()=>{io({type:"stage",stage:"warming"});let l=Promise.resolve(null);Jt&&(l=Jt.build().catch(D=>(console.error("station failed",D),null)));try{await h()}catch(D){console.error("meadow",D),mr("The meadow could not load.");return}let y=await l;Jt&&y&&(Ea.add(Jt.picnic),Ea.add(Jt.seat)),await yn(),Ea.update(Ne),Of.update(Ne),Cl.update(Ne);let B=x1(Ye,Ke,Ne,{hides:ki?.from(Ne.position)?(D,T)=>!T.userData.houseWarp&&ki.hides(D):null,boxes:D=>_o.boxesNow(D)});try{await $o.prepare(Ke,Ne,B.now,y1(qe,Ke,Ds.light))}catch(D){console.warn("compileAsync",D)}Je.compiled=performance.now();let C=[];if(o0(Ke,D=>{!D.isDataTexture&&!D.isVideoTexture&&!D.isCubeTexture&&D.version&&D.image?.width&&D.image?.height&&D.image.complete!==!1&&C.push(D)}),await g1(qe,C,D=>io({type:"stage",stage:"warming",frac:.415+.15*D})),Je.uploaded=performance.now(),Je.programs=await E1(qe,yn),Je.bindings=performance.now(),!Ze.has("capture")){let D=d.filter(T=>T.visible&&!T.isSkinnedMesh&&!T.geometry.userData.dynamic&&!Array.isArray(T.material)&&T.geometry.attributes.position?.count>=16e3);if(D.length){let T=k=>io({type:"stage",stage:"warming",frac:.565+.185*k});await t0(Ye,qe,Ke,new qt,D,"island",null,T).catch(k=>console.warn("island staging",k))}}Je.staged=performance.now(),io({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(D=>requestAnimationFrame(D));let S=performance.now();iA(),Je.warm=[Math.round(performance.now()-S)],io({type:"stage",stage:"warming",frac:.94});let Q=v1(qe.getContext());if(Bt.pending){let D=Bt.pending;await Bt.prepare(D,yn),Bt.pending=null;let T=j1(F=>vn(F,Nt,It,eo));if(await $o.prepare(Ke,Ne,[T]),Ke.add(T),Xo.push(T),Ea.add(T),Ue&&(T.castShadow=!1,wn.push(T)),!D.castShadow){let F=X1(Bt);F&&(Ke.add(F),wn.push(F))}let k=D.userData.lodPending;if(k&&vr){D.userData.lodPending=null;for(let F of["near","far"])k[F]&&(k[F]=Bt.line.thin(k[F]));D.userData.lod={near:k.near,far:k.far,on:"near"},D.geometry.setIndex(k.near),vr.add(D)}}await Q,io({type:"stage",stage:"warming",frac:1}),await yn(),Je.warmed=performance.now(),n0(Ke,qe,Sa),setTimeout(()=>n0(Ke,qe,Sa),15e3),Je.ready=performance.now(),setTimeout(()=>w1(qe,B.later,D=>$o.prepareOne(D,Ke,Ne)).then(D=>{Je.allPrograms=[D,performance.now()]},D=>console.warn("later shaders",D)),250),!Ze.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let D=document.querySelector("meta[name=rooms]")?.getAttribute("content");D&&!Ze.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:D,fetchPriority:"low"}))},4e3),Jt&&y&&import("./host-K4SIZ6PN.js").then(({createSeat:D})=>{fo=D({renderer:qe,camera:Ne,scene:Ke,station:Jt,sea:Vn,pano:yr.panoTex,onChange:T=>{Rs.setQuiet(T),T||(Ne.fov=Mn.fov0,Ne.updateProjectionMatrix(),Cn.releaseMovement(),Cn.syncFromCamera())}}),dt&&(window.FISHSEAT=fo),fo&&Ze.get("fish")==="seat"&&fo.sit()}).catch(D=>console.warn("the fishing seat did not load",D)),Jt&&dt&&(window.STATION=Jt);let R=(D,T)=>Math.round(Je[T]-Je[D]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let _=document.getElementById("loading");if(_.style.opacity=0,setTimeout(()=>_.remove(),700),io({type:"ready"}),gg.ready(),vr&&!Ze.has("fulldetail")&&um(Ke),_l.ready(),dt&&Ze.get("off")){let D=new Set(Ze.get("off").split(","));if(D.has("post")&&vg(!1),D.has("mirror")&&(ft.noMirror=!0),D.has("shadow")&&(qe.shadowMap.enabled=!1),D.has("meadow"))for(let{mesh:T}of fn)T.visible=!1;D.has("tree")&&Ke.traverse(T=>{T.isMesh&&T.geometry.attributes._tree_id&&(T.visible=!1)}),D.has("water")&&Vn&&(Vn.visible=!1),console.info("off: "+[...D].join(", "))}if(ks.loadAsync("./fish.glb?v="+bn).then(D=>{let T=null;D.scene.traverse(k=>{k.isMesh&&!T&&(T=k)}),T&&Rs.leap.setModel(T)}).catch(D=>console.warn("fish.glb did not load; no fish leaps",D)),I){for(let D of I)_o.has(D.o)&&(D.corners=D.positions.slice());Je.lightenPending=!0,M2(I,{workerUrl:new URL("./simplify-worker.js?v="+qn,import.meta.url).href,ratio:.04,error:.4,fine:{errors:Qy,moving:ba.filter(D=>D.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||D===Bt.mesh||D===Bt.pending)}}).then(D=>{Je.mirrorFar=D;for(let T of I)T.o.userData.lod&&Wf.add(T.o),T.corners&&(_o.levelsOf(T.o,T.corners),T.corners=null);console.info("mirror levels (desktop): "+D.map(T=>`${T[0]} ${T[1]} -> ${T[2]}`).join("; ")+` in ${D[0]?D[0][3]:0} ms`)},D=>console.warn("mirror levels failed; the mirror keeps every triangle",D)).finally(()=>{Je.lightenPending=!1})}let M=()=>{if(!Mi)return;let D=Rf(Ke,1500,k=>g(k)||Mi.some(F=>F.o===k)).filter(k=>k.geometry.attributes.position.array),T=Bt.mesh?.userData.lod?[Bt.mesh]:[];R2([...Mi,...Mf([...D,...T])],{workerUrl:new URL("./simplify-worker.js?v="+qn,import.meta.url).href,each:k=>{k.o.userData.lod.fine&&Ml.add(k.o),_o.has(k.o)&&_o.levelsOf(k.o,k.positions)}}).then(k=>{Je.eyeLevels=k,console.info("eye levels (phone): "+k.map(F=>F.join(" ")).join("; ")+` in ${k.ms} ms`)},k=>console.warn("no eye levels; the near ones stay",k))};if(Un?.length||M(),Un&&Un.length){Je.lightenPending=!0;let D=(Bt.mesh||Bt.pending)&&(Bt.mesh||Bt.pending).geometry;C2(Un,p,{workerUrl:new URL("./simplify-worker.js?v="+qn,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([D])}).then(T=>{Je.lightened=T;for(let k of Un)k.userData.lod&&(vr.add(k),_o.levelsOf(k));console.info("lightened (phone): "+T.map(k=>`${k[0]} ${k[1]} -> ${k[2]} near / ${k[3]} far tris`).join("; ")+` in ${T[0]?T[0][4]:0} ms`)},T=>{console.warn("lightening failed; the phone keeps every triangle",T),Ua(Ke,new Set([(Bt.mesh||Bt.pending)&&(Bt.mesh||Bt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),M()})}if(In.readyAt||(In.readyAt=performance.now()),Ue){let D=new uo,T=new et,k=new Yt;Bt.seen=()=>{let F=Bt.mesh;return!F||F.castShadow||!F.visible?!!F&&F.castShadow:(F.geometry.boundingSphere||F.geometry.computeBoundingSphere(),k.copy(F.geometry.boundingSphere).applyMatrix4(F.matrixWorld),k.radius+=1,T.multiplyMatrices(Ne.projectionMatrix,Ne.matrixWorldInverse),D.setFromProjectionMatrix(T),D.intersectsSphere(k))}}Ze.get("tier")==="phone"&&Sn.wholeLadder()})()},e=>{oc(Ff),console.error("island_world.glb failed to parse",e),mr("The island could not load.")});var pg=!0,$o=zp({renderer:qe,samples:dt&&+Ze.get("msaa")||(Ue&&!jf?4:2),halfKuwahara:!1});X2=!0;p1($o.target);dt&&(window.POST=$o);var gg=Rp({renderer:qe,scene:Ke,extraTextures:Sa,build:qn,overlay:Ze.has("stats"),tier:()=>({memory:Ue,touch:document.body.classList.contains("touch"),applied:In.applied,ladderOn:In.on}),load:()=>Je,targets:()=>{let e=qe.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...$o.targets()),Vn){let n=Vn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Ds.light&&Ds.light.shadow.map&&t.push({name:"shadow",w:Ds.light.shadow.mapSize.x,h:Ds.light.shadow.mapSize.y,bpp:8}),Ql.cache&&t.push({name:"shadow cache",w:Ql.cache.width,h:Ql.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(to.on=!1);ag();function vg(e){pg=e}var{SUN:Ds,placeSun:qy,setLiveLight:xg,updateShadowMapSize:Vy,updateShadowUniforms:Ky}=e2({scene:Ke,oilSun:Nt,plasterLive:eo,visibleSunOn:Jf,shadow:It,knobs:ft}),Ql=t2({renderer:qe,light:Ds.light,knobs:ft});dt&&(window.SHADOW_CACHE=Ql);{let e=qe.shadowMap,t=e.render,n=_t,o=new ze,r=n.uBranch.value.map(()=>new ze);e.render=function(...a){if(!(Ue&&ft.shadowHold&&ft.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let s=n.uFlutter.value,i=[bt.heave.value,bt.roll.value,bt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,bt.heave.value=bt.roll.value=bt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(r[u])),n.uFlutter.value=s,[bt.heave.value,bt.roll.value,bt.pitch.value]=i}}}if(dt){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:zt,camera:Ne,FLY:Mn,setCamMode:rg,restoreHero:Zf,LOOKAT:$f,HOME_DROP:eg,postMat:$o.material,Wind:_s,WIND:to,placeSun:qy,HORIZON:Sy,applyHorizon:ng,COLLIDE:Co,groundY:lo,windowVariants:Oc,TERRAIN_PROFILE:Ca,setPainterly:vg,setLiveLight:xg,VISIBLE_SUN:Ll,BUILD:qn})}var Yy=document.getElementById("fps"),Df=0,zf=performance.now(),Ri=performance.now(),Ss=0,bl=0,Ms=Nr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ri=performance.now()},{passive:!0});var P2=0,_f=performance.now(),Lf=new j;function yg(){if(!je.door||je.state==="ready"||je.pending||Ze.has("nohouse"))return;Ne.getWorldDirection(Lf);let e=!1;for(let t of je.doors){let n=t.x-Ne.position.x,o=t.z-Ne.position.z,r=Math.hypot(n,o);r>30||Math.abs(Ne.position.y-t.y)>3||(je.state==="idle"&&r<20&&je.prefetch(),r<4.5&&n*Lf.x+o*Lf.z>.35*r&&(e=!0))}je.byDoor=e,e?Jr().show(je.state==="failed"?"try again":$A.in,()=>{Mn.on||rg("fly"),Cn.releaseMovement(),je.pending=!0,Jr().show("0%",null),je.state==="failed"&&(je.state="idle"),je.load()}):Jr().hide()}var Bl=b1(qe.getContext()),G2={position:new j,rotation:new no,projection:new et,w:0,h:0,remember(){this.position.copy(Ne.position),this.rotation.copy(Ne.quaternion),this.projection.copy(Ne.projectionMatrix),this.w=qe.domElement.width,this.h=qe.domElement.height},unchanged(){return this.w===qe.domElement.width&&this.h===qe.domElement.height&&this.position.distanceToSquared(Ne.position)<1e-8&&1-Math.abs(this.rotation.dot(Ne.quaternion))<1e-10&&this.projection.equals(Ne.projectionMatrix)}};qe.setAnimationLoop(e=>{if(!Je.ready)return;let t=Bl.ready(),n=performance.now(),o=je.pending&&je.state==="loading";if(o&&(Jr().show(Math.min(99,Math.round(100*je.progress))+"%",null),(!t||!Sn.resizePending)&&G2.unchanged()&&(Bl.slow||je.view?.covered(Ne)))){bl=Ss=0,_f=n;return}Cn.active()&&(Ri=n);let r=!(fo&&fo.busy)&&n-Ri>(Ms?2e4:2e3),a=ft.dragFps!==!1&&n-Ri<400,i=r&&window.HOUSE_WALK?.cat?.inAction()?Ms?1e3/30:1e3/60:Ms?1e3/20:1e3/30,d=o?1e3/12:r?i:Ms&&!a?1e3/30:0;if(dt&&(window.__rest={idle:r,minInterval:d,sinceInput:Math.round(n-Ri),touch:Ms}),e>0||(e=n),d||(Ss=0),d){if(e<Ss-4)return;Ss=e-Ss>d?e+d:Ss+d}let u=performance.now(),A=bl?e-bl:u-_f;bl=e;let c=A/1e3,f=Math.min(c,r?1/15:1/30),m=Math.min(c,.1);In.on&&In.readyAt&&u-In.readyAt>3e3&&!r&&!o&&Sn.tierStep(A,u,Ms?40:20),In.readyAt&&gg.frame(A),_f=u,to.on&&(P2+=f,_s.step(f),wo.step(f),_t.step(f),Bt.step(f)),to.t.value=P2,yr.update(m),Rs.update(m),oA.update(m),Tl.update(m),t&&wg(),fo&&fo.busy?fo.tick(m):(Mn.on?ig(m):cg(m),yg(),Qa.tick(m)),kl.update(Ne.position,u/1e3),u-zf>=500&&(Yy.textContent=`${Math.round(Df*1e3/(u-zf))} fps \xB7 wind ${_s.U.toFixed(1)} m/s`,Df=0,zf=u),!Mn.on&&!(fo&&fo.busy)&&(Xf.update(),sg(null)),fo&&fo.near(Ne.position),t&&(Df++,iA(e),je.state==="loading"||je.state==="idle"&&je.byDoor?(G2.remember(),Bl.submitted()):Bl.clear())});var Il=!0,O2=-1,W2=0,Kf=0;function wg(){Sn.resizeForFrame()&&(Ne.aspect=innerWidth/innerHeight,Mn.fov0=og(Ne.aspect),fo?.busy||(Ne.fov=Mn.fov0),ng())}function iA(e=performance.now()){Sn.resizePending&&wg(),window.HOUSE_WALK?.cat?.advance(e),zs&&ft.treePrune!==zs.mode&&zs.apply(ft.treePrune),Kf++;let t=.5*qe.domElement.height*Math.abs(Ne.projectionMatrix.elements[5]),n=En.update(Math.hypot(Ne.position.x-_t.cx,Ne.position.z-_t.cz),t);if(En.main(),Ue){Sl.update(Ne);let i=vr.update(Ne),d=performance.now();(ft.shadowHold&&ft.shadowEveryFrame!==!0?i||Math.abs(n-O2)>.05||d-W2>4e3:ft.shadowEveryFrame!==!1||(Kf&1)===1)&&(Il=!0,O2=n,W2=d),qe.shadowMap.autoUpdate=!1,qe.shadowMap.needsUpdate=Il,Il=!1}Ea.update(Ne)&&(Il=!0),ft.eyeLevel!==!1&&(Wf||Ml)?.eye(Ne,t,ft.eyePx),Of.update(Ne),Cl.update(Ne);for(let i of Qi)i.update(Ne);Ti&&Ti.updateCamera(Ne,Hr.level,fo?.busy,fo&&Jt.SEAT),Vy(),Ky(),om(to.t.value),zl.value=ft.lodOff?0:1,ft.mirrorKeep!==void 0&&(aA.value=ft.mirrorKeep),Zl(Ne,1,zl.value>=.5,ft.lodRangeOff),sA.update(Ne),Qs?.update(Ne,qe);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:je.byDoor)&&ft.doorView!==!1&&je.view,a=ft.roomView!==!1&&o?.windows,s=fo?.seated&&!Ue&&qe.shadowMap.autoUpdate&&ft.bankShadows!==!1&&o2(Ne,Nt.value,_t);try{if(s)for(let d of Vf)d.castShadow&&(Tf.push(d),d.castShadow=!1);let i=ft.sightLines===!1?null:Pf;r&&r.begin(Ne,Vn,fn,Qi,i),a&&a.begin(Ne,o.doors,qe.shadowMap,Xo,Vn,fn,Qi,ft.roomInMirror?null:wn,ft.roomRanges!==!1,i,je.view,ft.storeys!==!1?o.storeys:null),ft.turfCut!==!1&&Qs?.cut($2(Ne)),pg?$o.render(Ke,Ne,ft):qe.render(Ke,Ne)}finally{for(;Tf.length;)Tf.pop().castShadow=!0;Iy(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=iA;dt&&(window.BODIES=_o);window.STEP=e=>{Mn.on?ig(e):cg(e),yg()};window.HOUSE=je;U2();
