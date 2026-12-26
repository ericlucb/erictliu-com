import{$ as KA,A as ma,B as pa,C as Ii,D as Zo,E as B0,F as I0,G as Ci,H as FA,I as HA,J as Si,K as NA,L as PA,M as GA,N as C0,O as WA,P as OA,Q as UA,R as Mi,U as qA,Z as VA,a as Fn,b as mt,ba as S0,c as QA,ca as YA,d as Dr,da as jA,ea as JA,fa as XA,g as ge,ga as $A,h as Tt,ha as ZA,i as hs,ia as e1,j as RA,ka as ga,l as Wo,la as M0,ma as Qi,n as Oo,na as Q0,o as po,oa as t1,p as ur,pa as o1,qa as Ri,ra as n1,sa as ki,t as Ei,u as yn,v as kA,w as bi,x as TA,y as DA,z as dr}from"./chunk-C2CK6PAR.js";import{a as Bi,b as E0,c as zA,d as b0,e as _A,f as LA}from"./chunk-SPIK5QBZ.js";import{$ as g0,A as Qo,Aa as Ce,B as Ro,Bb as IA,C as la,Ca as dA,Cb as yi,D as gn,Da as kt,Db as ds,E as Xf,Ea as mi,Eb as CA,F as $f,Fa as pi,G as Zf,Ga as no,H as eA,Ha as vn,Hb as SA,I as tA,J as oA,Ja as hA,Jb as wi,K as nA,Ka as gi,L as rA,La as us,M as m0,Ma as Ot,Mb as y0,N as aA,Na as mA,Nb as MA,Oa as pA,Ob as w0,Pa as da,Pb as Ve,Qa as gA,Ra as Ln,T as fs,U as p0,V as lo,Va as Go,W as sA,X as iA,Xa as vA,Y as cA,Za as xA,_ as fa,_a as yA,a as Rr,aa as lA,b as kr,ba as Ct,c as Wf,ca as ke,cb as wA,d as Of,da as Aa,e as Uf,eb as v0,f as h0,fb as EA,g as ot,ga as wt,gb as bA,ha as Ar,hb as vi,i as qf,ia as fA,ib as BA,ja as Kt,k as Vf,ka as X,kb as xi,l as Kf,la as ct,lb as xn,m as Yf,ma as Yt,mb as x0,n as jf,na as hi,o as ls,oa as je,p as ca,qa as ua,qb as ha,r as _n,ra as lt,ta as Et,u as Vt,ua as As,va as we,w as di,wa as AA,x as co,xa as uA,y as Jf,ya as Ye,z as Tr,za as et}from"./chunk-Y3J2SMRY.js";import"./chunk-WOT6VMZA.js";function r1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let f=[],l=[],m=new Map,u=o.attributes.position,A=new X;for(let I=0;I<a.count;I+=3){let E=a.getX(I),x=Math.floor(r.getX(E)/12)*128+Math.floor(r.getZ(E)/12),b=m.get(x);b||(b={box:new ct,indices:[],ordinal:[],far:[],starts:[]},m.set(x,b));let w=t?.get(E);if(w){for(let p=0;p<w.length;p+=3)l.push(I),b.starts.push(I);b.far.push(...w),f.push(...w)}b.ordinal.push(I);for(let p=I;p<I+3;p++){let i=a.getX(p);b.box.expandByPoint(A.fromBufferAttribute(u,i)),b.indices.push(i)}}if(m.size<2)return null;let c=f.length?Uint32Array.from(l):null;c&&o.setIndex(new we(new a.array.constructor(f),1));let s=e.matrixWorld.getMaxScaleOnAxis(),d=[];for(let[I,E]of m){let x=new et;for(let[B,C]of Object.entries(o.attributes))x.setAttribute(B,C);let b=E.indices.length,w=new a.array.constructor(b+E.far.length);w.set(E.indices),w.set(E.far,b),x.setIndex(new we(w,1)),x.setDrawRange(0,b),x.boundingBox=E.box,x.boundingSphere=E.box.getBoundingSphere(new Yt);let p=E.box.clone().applyMatrix4(e.matrixWorld).getSize(A);x.boundingSphere.radius=(p.length()*.5+.52)/s;let i=new Ce(x,e.material);i.name=e.name+"_field_"+I,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let y=E.box.clone().applyMatrix4(e.matrixWorld);d.push({mesh:i,ordinal:Uint32Array.from(E.ordinal),offset:b,region:y,far:E.starts.length?Uint32Array.from(E.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(I,E){let x=0,b=I.length;for(;x<b;){let w=x+b>>>1;I[w]<E?x=w+1:b=w}return x*3}function v(I){let E=n?o.drawRange.count:1/0,x=I.position.distanceTo(h.center)>h.radius+21;e.visible=x,x&&c&&o.setDrawRange(0,g(c,E));for(let b of d){let{mesh:w,ordinal:p,offset:i,region:y,far:B}=b;if(x){b.small=!!B,w.visible=!1;continue}b.small=B&&y.distanceToPoint(I.position)>(n?b.small?10:13:b.small?15:19);let C=g(b.small?B:p,E);w.geometry.setDrawRange(b.small?i:0,C),w.visible=C!==0}}return{meshes:d.map(I=>I.mesh),update:v}}var ms=2*Math.PI,{sin:en,cos:va}=Math,zr=e=>e-Math.floor(e),xa=e=>Math.min(1,Math.max(0,e));function H2(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function a1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=H2(n.userData.plants),a=new X,f=e.matrixWorld.clone().invert(),l=r.length*86,m=new Float32Array(l*3),u=new Float32Array(l*3),A=new Uint16Array(l*2),c=new Uint16Array(l),s=new Uint8Array(l),d=new Uint8Array(l),h=new Uint8Array(l),g=new Uint32Array(r.length*3*80),v=0,I=0,E=0;function x(w,p,i){g[I++]=w,g[I++]=p,g[I++]=i}for(let w of r){let ee=function(ye,qe,be,Le,Y,pe,Ee,Ge){let Re=v++;return a.set(ye,qe,be).applyMatrix4(f),m[Re*3]=a.x,m[Re*3+1]=a.y,m[Re*3+2]=a.z,u[Re*3]=p,u[Re*3+1]=i,u[Re*3+2]=y,A[2*Re]=Math.round(65535*xa(pe)),A[2*Re+1]=Math.round(65535*xa(Ee)),c[Re]=Math.round(65535*xa(Le)),s[Re]=Y,h[Re]=H,d[Re]=Math.round(255*xa(Ge/1.5)),Re},Z=function(ye,qe,be,Le,Y){let pe=ee(ye,qe,be,Le,0,0,Y,.74);ee(ye,qe,be,Le,0,1,Y,1.08),$>=0&&(x($,$+1,pe),x(pe,$+1,pe+1)),(Y===0||Y===.61||Y===.95||Y===1)&&te.push(pe),$=pe},he=function(ye,qe,be,Le,Y,pe,Ee,Ge){let Re=va(ye),ft=en(ye),nt=qe*Re-be*ft,It=qe*ft+be*Re,At=nt*de+Le*re;return ee(q+P*(k*At-z*It),W+P*(Le*de-nt*re),V+P*(z*At+k*It),1,Y,pe,Ee,Ge)};E&&!(E%32)&&await t(),E++;let{x:p,y:i,z:y}=w,B=zr(en(21.92*p+43.17*y)*31415.926),C=zr(B*23.47),S=zr(B*137.16),R=zr(B*317.13)*ms,k=va(R),z=en(R),M=en(1.13*p+.62*y)*en(.84*y-.45*p),T=B<.1+.15*Math.max(0,M)?3:B>.96+.1*Math.min(0,M)?4:w.yellow??C>.5?2:1,D=T===4,Q=T===2,N=T===3,F=w.n&&w.h/w.n>.13&&w.h/w.n<.65,L=(F?w.h/w.n:.32+.1*C)*(.96+.28*(S-.42)+.068*M+(D?.19:Q?-.04:N?-.08:0)),P=(.046+.018*C)*xa(L*3.8+.14)*(D?.66:N?.77:Q?.87:1),H=Math.round(255*xa(L*2.45)),G=F?Math.min(.76,.57*L/Math.max(.001,Math.hypot(w.dx,w.dz)/w.n)):0,O=F?w.dx*G/w.n:.07*k,U=F?w.dz*G/w.n:.07*z,J=(D?.07:.022)+.012*C,q=p+O+k*J,W=i+L,V=y+U+z*J,oe=v,ae=[],te=[];o.set(oe,ae);let $=-1;for(let ye of[0,.32,.61,.82]){let qe=ye*ye,be=ye*(1.16-.16*ye),Le=D?.028*qe:J*qe,Y=p+O*be+k*Le,pe=i+ye*L,Ee=y+U*be+z*Le;if(Z(Y,pe,Ee,qe,ye),ye===0||ye>.7)continue;let Ge=R+(ye<.5?2.56:-.42)+S*.8,Re=va(Ge),ft=en(Ge),nt=(ye<.5?.096:.072)*(.71+.49*C),It=(fe,Ze,K,j)=>ee(Y+(Re*fe-ft*Ze)*nt,pe+K*nt,Ee+(ft*fe+Re*Ze)*nt,qe,6,.5+Ze*1.98,fe,j),At=It(0,0,0,.67),st=It(.51,-.24,.37,.87),Mt=It(.52,0,.31,1.18),Ht=It(.55,.22,.4,.74),to=It(1,0,.73+S*.19,1.21);ae.push(At,st,to,At,to,Ht),x(At,st,Mt),x(At,Mt,Ht),x(st,to,Mt),x(Mt,to,Ht)}D&&(Z(q-.073*k,W+.002,V-.073*z,.86,.91),Z(q-.046*k,W+.026,V-.046*z,.96,.95),Z(q-.022*k,W+.014,V-.022*z,.995,.98)),Z(q,W,V,1,1);for(let ye=1;ye<te.length;ye++){let qe=te[ye-1],be=te[ye];ae.push(qe,qe+1,be,be,qe+1,be+1)}let ie=D?1.85+.28*C:.108+.5*zr(B*52.1),de=va(ie),re=en(ie),Ae=he(0,0,0,-.145,7,.5,0,.68),Se=v;for(let ye=0;ye<5;ye++)he(ye*ms/5,.306,0,.066,7,ye/4,1,.89+.19*en(ye*3+R));for(let ye=0;ye<5;ye++)x(Ae,Se+ye,Se+(ye+1)%5);let Be=D||Q||N?5:8,xe=D?1.25:Q?.71:N?.28:.31+.12*S,Te=he(0,0,0,0,T,.5,0,.73),Me=[];for(let ye=0;ye<Be;ye++){let qe=B*ms+ms*ye/Be,be=.91+.167*zr(B*27+9.13*ye),Le=(N?.335:D?.548:Q?.5:.271)*be,Y=xe*(.77+.47*zr(ye*4.31+17*B)),pe=.99+.161*va(qe+R-.45)+.103*en(ye*71.3+B),Ee=(st,Mt,Ht,to)=>he(qe,st*be,Mt*Le,Ht,T,.5+.5*Mt,st,to*pe),Ge=Ee(.43,-.89,.39*Y,.85),Re=Ee(.45,.91,.42*Y,.98),ft=Ee(.748,-1,.8*Y+.09,1.12),nt=Ee(.787,.98,.82*Y+.073,.96),It=Ee(.96,-.491,Y+.032,1.18),At=Ee(1,.4,.906*Y,1.02);if(Me.push(ft,At),Q||D){let st=Ee(.591,0,.34*Y,.81);x(Te,Ge,st),x(Te,st,Re),x(Ge,ft,st),x(ft,It,st),x(st,It,At),x(st,At,nt),x(st,nt,Re)}else x(Te,Ge,Re),x(Ge,ft,It),x(Ge,It,Re),x(Re,It,At),x(Re,At,nt)}for(let ye=0;ye<Me.length;ye++)ae.push(Te,Me[ye],Me[(ye+1)%Me.length]);let se=he(0,0,0,0,5,.5,.5,.48),ce=he(0,0,0,D?.53:Q?.302:.244,5,.5,.5,1.19),ve=v,De=D?5:Q?6:8,_e=D?.107:Q?.163:.193+.022*C,Pe=D?.344:Q?.192:.122;for(let ye=0;ye<De;ye++){let qe=ms*ye/De;he(qe,_e,0,Pe+.025*(ye%2),5,.5+.5*va(qe),.5+.5*en(qe),.89+.137*en(qe))}for(let ye=0;ye<De;ye++){let qe=ve+ye,be=ve+(ye+1)%De;x(ce,qe,be),x(se,be,qe)}}if(v>l||I>g.length)throw Error("Flower field exceeded its bounds");let b=(w,p,i,y=!1)=>n.setAttribute(w,new we(p.subarray(0,v*i),i,y));return b("position",m,3),b("_flower_root",u,3),b("uv",A,2,!0),b("_flower_flex",c,1,!0),b("flowerForm",s,1),b("flowerWind",h,1,!0),b("flowerTone",d,1,!0),n.deleteAttribute("normal"),n.setIndex(new we(v<=65535?Uint16Array.from(g.subarray(0,I)):g.subarray(0,I),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var s1=`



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
`;var N2=.35,P2=.7,ps={top:7.75,fall:.812,ridge:-3.52};function G2(e=0){let t=N2+e,[n,o]=mt.x,[r,a]=mt.z,f=Math.SQRT1_2,l=Math.hypot(1,ps.fall),m=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let A of[1,-1]){let c=u>0?o-t:n+t,s=A>0?a-t:r+t;m.push([u*f,0,A*f,f*(u*c+A*s-P2)])}for(let u of[1,-1])m.push([0,1/l,u*ps.fall/l,(ps.top-1.3*e+u*ps.fall*ps.ridge)/l]);return m}var W2=.55;function gs(e,t=0){let n=t?null:gs(e,W2),o=new Aa().setFromMatrix4(e),r=new X().setFromMatrixPosition(e),a=new X,f=G2(t).map(([E,x,b,w])=>(a.set(E,x,b).applyMatrix3(o),[a.x,a.y,a.z,w+a.dot(r)])),l=f.length,m=new Float64Array(l),u=Float64Array.from(f.flat()),A=e.clone().invert(),c=0,s=0,d=0;function h(E){if(a.copy(E).applyMatrix4(A),a.x>mt.x[0]-.1&&a.x<mt.x[1]+.1&&a.z>mt.z[0]-.1&&a.z<mt.z[1]+.1)return!1;n?.from(E),c=E.x,s=E.y,d=E.z;for(let x=0;x<l;x++)m[x]=f[x][0]*c+f[x][1]*s+f[x][2]*d-f[x][3];return!0}function g(E,x,b){let w=0,p=1;for(let i=0,y=0;i<l;i++,y+=4){let B=m[i],C=u[y]*E+u[y+1]*x+u[y+2]*b-u[y+3];if(B>0){if(C>=0)return!1;let S=B/(B-C);S>w&&(w=S)}else if(C>0){let S=B/(B-C);S<p&&(p=S)}if(w>=p)return!1}return!0}function v({min:E,max:x}){if(!g((E.x+x.x)/2,(E.y+x.y)/2,(E.z+x.z)/2))return!1;for(let b=0;b<8;b++)if(!g(b&1?x.x:E.x,b&2?x.y:E.y,b&4?x.z:E.z))return!1;return!0}function I({min:E,max:x}){for(let b=0,w=0;b<l;b++,w+=4)if(m[b]>0&&u[w]*(u[w]>0?E.x:x.x)+u[w+1]*(u[w+1]>0?E.y:x.y)+u[w+2]*(u[w+2]>0?E.z:x.z)-u[w+3]>=0)return!0;return!1}return{from:h,hides:v,apart:I,through:g,solid:!0,self:n}}var{cos:Ti,sin:ya,abs:i1,PI:O2}=Math,Hn=-1.921;function c1(e,t,n){function l(A,c,s,d,h,g,v=.004){let I=ge(...A),E=ge(...c).sub(I),x=E.length();E.normalize();let b=(i1(E.y)>.92?ge(0,0,1):ge(0,1,0)).cross(E).normalize(),w=E.clone().cross(b),p=s/2,i=d/2,y=v,B=[[-p,-i+y],[-p+y,-i],[p-y,-i],[p,-i+y],[p,i-y],[p-y,i],[-p+y,i],[-p,i-y]],C=ya(8*g)*.246,S=Ti(7*g)*.726,R=(z,M)=>{let[T,D]=B[M%8],Q=I.clone().addScaledVector(E,x*z).addScaledVector(b,T).addScaledVector(w,D),N=Q.z<.798?.63:1,F=.53+.29*(1+D/i)+.18*i1(T)/p+.06*Ti(g);return t(Q,h,N*F,x*(z-.5)+C,S+.73*D+.64*T,-42,g)},k=e.mark().vertex;for(let z=0;z<8;z++)R(0,z),R(1,z);for(let z=0;z<8;z++){let M=k+z*2,T=k+(z+1)%8*2;e.face(M,T,M+1,T+1,!1),z>0&&z<7&&(e.face(k,T,M,void 0,!1),e.face(k+1,M+1,T+1,void 0,!1))}for(let z=0;z<16;z+=4){let M=k+z,T=k+(z+4)%16;e.farFace(M,T,M+1,T+1)}e.farFace(k,k+12,k+4,k+8),e.farFace(k+1,k+5,k+13,k+9)}function m(A,c,s,d){e.grid(3,8,(h,g)=>{let v=Tt*h,I=d*(1-.93*g*g*g),E=ge(A+I*Ti(v),c+I*ya(v),s+d*(1.71*g-1.56*g*g)-.001);t(E,g===1?5650464:g>0?13215074:5390387,.95+.31*ya(v))},!1)}let u=Hn;for(let A of[-1,1]){let c=u+A*.322;l([c,.239,.746],[c,.436,.746],.049,.093,6571570,2),l([c,.386,.738],[c,.386,1.062],.062,.034,7557691,5),l([c,.267,.77],[c,.379,.997],.041,.036,7557691,6),m(c,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let A of[-1,1]){let c=u+A*.474;l([c,.497,.747],[c,.497,1.023],.036,.177,8476727,A+4),l([c,.59,.74],[c,.59,1.028],.058,.03,9727815,A+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let A of[-1,1])for(let c of[.461,.536])m(u+A*.466,c,1.057,.006);e.grid(5,21,(A,c)=>{let s=.562+.008*ya(O2*c)+.004*ya(27*A+4*c)+.003*Ti(28*c+A),d=ge(u+(A-.5)*.932,s,1.026-.247*c);t(d,n(4732704,6309936,c),.64+.18*ya(13*A+6*c),2*A-1,c,-85,0)},[3,2])}var{cos:tt,sin:Fe,abs:Di,PI:go}=Math,U2=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],R0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],q2=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function wa(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function l1(e,t=[]){let n=[],o=new lt,r=new lt,a=[{vertex:0,near:0,far:0}],f=(x,b,w)=>o.set(x).lerp(r.set(b),w),l=ge(0,0,0),m=0,u=0;function A(x,b,w=1,p=0,i=0,y=0,B=0){let C=e.point(l.set(x.x+m,x.y-u,x.z),b,w);return n.push(Math.round(127*p),Math.round(127*i),y,Math.round(125*Fe(B*19.3))),C}function c(x,b,w,p,i){let y,B,C;e.grid(p,4,(S,R,k)=>{if(!k){y=x(R);let D=x(R+.001).sub(x(R-.001)).normalize();B=D.clone().cross(ge(1,0,.47)).normalize(),C=D.cross(B)}let z=Tt*S,M=b+(w-b)*R,T=y.clone().addScaledVector(B,M*tt(z)).addScaledVector(C,M*Fe(z));A(T,f(4608817,9349972,R),.86+.26*tt(z+.5),2*S-1,R,0,i)},[1,p>7?4:3])}function s(x,b,w,p,i,y,B=!1){let C=tt(b),S=Fe(b),R=.59*Fe(y*7),k=Fe(y*3.4)>.26,z=B?k?5276754:9675598:k?7379288:10990417,M=B?4:w>.105?7:5,T=B?2:4;e.grid(M,T,(D,Q)=>{let N=2*D-1,F=Di(N),_=Fe(go*(.005+.99*Q)),L=.96+.046*Fe(Q*27+y)+.043*Fe(Q*35+N),P=B?1+.13*Fe(11*Q+y)+.086*tt(7*Q):1,H=p*P*_**(B?.62:.86)*(.54+.97*Q)*N*L,G=Q*w,O=.218*w*Fe(y*4)*Q*Q,U=R+.53*Fe(y*6+.7)*Q+.128*Fe(7*Q+y),J=H*tt(U)+O,q=i*Q+w*(.26*Fe(Q*go*.97)-.095*Q*Q)+H*Fe(U)+p*_*(.163*F+.132*Fe(Q*8+y)*N),W=x.clone().add(ge(C*G-S*J,q,S*G+C*J));W.z=Math.max(.818,W.z);let V=k?1129520:1327920,ee=(.192+.73*Q)*(.93+.15*Fe(y)),oe=.61+.28*Q+.23*tt(b),ae=(B?.98:1.06)*oe*(1-.22*N+.14*F+.09*Fe(Q*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));A(W,f(V,z,ee),ae,N,Q,42,y)},[T,Math.ceil(M/2)])}function d(x,b,w){let[p,i,y,B,C,S,R,k,z,M]=x,T=M>1,D=ge(Hn+p,i,y),Q=ge(B,C,S).normalize(),N=ge(0,1,0).cross(Q).normalize(),F=Q.clone().cross(N),_=W=>N.clone().multiplyScalar(tt(W)).addScaledVector(F,Fe(W)),L=(W,V,ee)=>D.clone().addScaledVector(Q,R*V).addScaledVector(_(W),R*ee),P=w*3.81,H=b.clone().lerp(D,.43).add(ge(.03*Fe(w),.024,-.019*tt(w*4))),G=wa(b,H,L(0,-1.06,0),D);c(G,.0039,.0027,8,w);let O=Math.atan2(y-b.z,Hn+p-b.x);for(let W=0;W<(T?1:3);W++){let V=.229+W*.176+.026*Fe(w),ee=.096+.021*tt(w*7+W)-.017*W,oe=O+(W%2?1:-1)*(1.14+.45*tt(w+W));s(G(V),oe,ee,ee*(.298-.022*W),.034-.005*W+.022*tt(w*6+W),w+2.16*W)}for(let W=0;W<5;W++){let V=P+W*Tt/5,ee=_(V-go/2);e.grid(4,2,(oe,ae)=>{let te=2*oe-1,$=-.195+.255*ae+(T?.56*ae*ae:-.082*ae*ae),Z=.036+(T?.388:.516)*Fe(ae*1.78),ie=L(V,$,Z).addScaledVector(ee,R*.15*te*(.04+Fe(ae*go)));A(ie,f(3167288,9083457,ae),oe===.5?1.14:.81,te,ae,0,V)},!1)}let[U,J,q]=U2[k];for(let W=0;W<z;W++){let V=P+2.49*W,ee=P+W*Tt/z+.078*tt(V*6),oe=_(ee-go/2),ae=_(ee),te=.973+.064*tt(V*3),$=(T?.317:Fe(go/z)*.99)*(.94+.14*Fe(V*7)),Z=M+.11*Fe(V*4)+.103*(W%2),ie=.129*tt(V*5);e.grid(T?4:8,T?4:8,(de,re)=>{let he=2*de-1,Ae=Di(he),Se=he*he,Be=$*(.049+Fe(go*(.009+.958*re))**.59)*(.61+.798*re),xe=re*re*re,Te=.045*(1-Ae)**3,Me=.021*tt(he*6+V)+.011*Fe(he*14+V*4)-Te,se=.038+te*re+xe*(Me-.044*Se),ce=.012+re*(.14+Z*re)+xe*(ie+.063*Fe(he*6+V)-.19)+Se*Be*(.33+.14*tt(V))+.119*Be*he*(Fe(V*8)+.61)+.011*re*Fe(9*he+V*3);T&&(se=.032+.38*Fe(2.55*re),ce=.012+re*1.04-.079*xe*Se);let ve=D.clone().addScaledVector(ae,R*se).addScaledVector(oe,R*Be*he).addScaledVector(Q,R*ce),De=re<.5?f(U,J,Math.min(1,2.3*re)):f(J,q,2*re-1),_e=(.86+.052*re+.081*tt(ee))*(.96+.129*he+.087*tt(2*go*he+V)*re-.172*Ae**4);A(ve,De,_e,he,re,85,V)},T?[2,2]:[4,3])}if(T){e.grid(3,8,(W,V)=>{let ee=L(W*Tt,.788+.279*V,.245*tt(go*.5*V));A(ee,f(U,J,V),.69+.26*V)},[2,3]);return}e.grid(4,12,(W,V)=>{let ee=W*Tt,oe=L(ee,.026+.172*Fe(go*.5*V),.186*tt(go*.5*V));A(oe,f(9782044,k===0?16761134:16230950,V),.76+.42*V+.12*Fe(ee),2*W-1,V,127,P)},[3,2]);for(let W=0;W<15;W++){let V=P+W*Tt/15+.066*Fe(W*7),ee=.029+.008*tt(V*8),oe=L(V,.145+.044*Fe(V*7),.234+.035*tt(V*7+P)),ae=L(V,.032,.14),te=_(V-go/2),$=oe.clone().addScaledVector(Q,R*.034),Z=oe.clone().addScaledVector(Q,-R*.034),ie=A(ae.clone().addScaledVector(te,-R*.013),11883814),de=A(ae.clone().addScaledVector(te,R*.013),11883814),re=A(oe.clone().addScaledVector(te,-R*.013),16766055),he=A(oe.clone().addScaledVector(te,R*.013),16766055);e.face(ie,de,re,he,!1);let Ae=A($,16772225,1.34),Se=A(Z,12938258),Be=W%3===1?16759848:16765510;for(let xe=0;xe<4;xe++)A(oe.clone().addScaledVector(_(V+xe*go/2),ee*R),Be,.98+.14*Fe(V+xe));for(let xe=0;xe<4;xe++){let Te=Se+1+xe,Me=Se+1+(xe+1)%4;e.face(Te,Me,Ae,void 0,!1),e.face(Me,Te,Se,void 0,!1)}}}function h(x,b,w){let[p,i,y]=b,B=Math.atan2(y,p),C=ge(x.x+p,i,x.z+y),S=wa(x,x.clone().add(ge(.065*p,.104,.017)),C.clone().add(ge(-.36*p,.027,-.26*y)),C);c(S,.004,.0021,5,w);for(let R=0;R<6;R++){let k=R*2.4+w,z=R>>1,M=.387+.227*z+.037*(R%2),T=.113+.023*tt(k)-.009*z,D=.052-.011*z+.038*Fe(4*k),Q=B+(R%2?1:-1)*(.765+.481*tt(k)+.26*z)+.298*Fe(w);s(S(M),Q,T,T*(.287+.059*tt(3*k)),D,k)}s(C,B+.132*Fe(w),.097+.028*Fe(w*8),.03,.016+.027*tt(w),w)}function g(x){for(let{x:w,z:p,seed:i,shoots:y,heads:B,buds:C}of x){a.push(e.mark());let S=ge(Hn+w,.541,p),R=wa(S,ge(S.x,.584,p+.011),ge(S.x-.025*Fe(i),.617,p),ge(S.x+.025*tt(i),.655,p+.026));c(R,.0061,.0042,5,i);for(let k=0;k<y.length;k++){let z=i+k*.896,M=S.clone().add(ge(.043*tt(z*3),0,.048*Fe(z)));h(M,y[k],z)}for(let k=0;k<C.length;k++)d([...C[k],5,1.18],R(.46+k*.16),i+2.35+k);for(let k=0;k<B.length;k++)d(B[k],R(.52+.148*k),i+.91*k)}for(let w=0;w<8;w++){let p=w*2.48+(x===R0?.9:1.8),i=ge(Hn-.397+.112*w,.548,.969+.019*Fe(p)),y=i.clone().add(ge(.026*tt(p),.097+.025*Fe(p*23),.051)),B=wa(i,i.clone().add(ge(0,.059,.01)),y.clone().add(ge(.021,0,-.03)),y);c(B,.0029,.0023,4,p);for(let C=0;C<5;C++){let S=p+C*2.379;s(B(.641+.089*C),1.57+2.49*tt(S),.096+.022*Fe(S),.032,.017+.013*tt(S*3),S,!0)}}a.push(e.mark());let b=x===R0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[w,p,i,y]of b){let B=ge(Hn+w,.548,.951),C=ge(B.x+.332*i,.623,1.094),S=wa(B,B.clone().add(ge(.014,.151,.061)),C.clone().add(ge(-.005,.046,0)),C),R=ge(B.x+i,p,1.104+.021*tt(y)),k=wa(C,C.clone().add(ge(.017,.48*(p-.623),.021)),R.clone().add(ge(.035*Fe(y),.031,.013)),R);c(S,.003,.0026,6,y),c(k,.0026,.0013,6,y);for(let M=0;M<3;M++){let T=y+2.4*M;s(S(.31+.189*M),1.57+Fe(T),.094+.019*Fe(T),.033,.006+.026*tt(T),T)}let z=Math.ceil((.66-p)*29);for(let M=0;M<=z;M++){let T=M/z,D=k(T),Q=y+3.71*M,N=(.054+.014*tt(Q))*(1-.32*T),F=M===z?.21*Fe(Q):(M%2?1:-1)*(.794+.35*Fe(Q)),_=-.143+.63*tt(Q*3);e.grid(5,4,(L,P)=>{let H=2*L-1,G=H*.413*N*Fe(go*(.005+.99*P))**.66*(1.36-.767*P),O=N*P-.29*Di(G),U=ge(D.x+Fe(F)*O+tt(F)*G,D.y-tt(F)*O+Fe(F)*G,D.z+.28*N*Fe(go*P)+.24*Di(G)+_*G+.25*O),q=M>=z-2?10795347:tt(Q)>.49?7442767:6133577;A(U,f(1654311,q,.36+.63*P),.834-.197*H+.127*Fe(Q*7),H,P,42,Q)},[4,3])}}c1(e,A,f)}g(R0),m=5.838-Hn,u=.043,g(q2);let v=e.finish("Kitchen wildflowers"),I=v.geometry,E=new Int8Array(4*I.attributes.position.count);E.set(n,a[1].vertex*4);for(let x=0;x<t.length;x+=5)E.set([Math.round(127*t[x+1]),Math.round(127*Math.min(1,t[x+2])),t[x+3],Math.round(125*Fe(t[x+4]*19.3))],t[x]*4);return I.setAttribute("floret",new AA(E,4,!0)),V2(v,a,e.mark()),v}function V2(e,t,n){let o=e.geometry,r=o.attributes.position,a=ge(0,0,0),f=new je,l=new no;for(let w=0;w<t.length;w++){let p=t[w],i=(t[w+1]??n).vertex;p.box=new ct;for(let y=p.vertex;y<i;y++)p.box.expandByPoint(a.fromBufferAttribute(r,y));p.box.expandByScalar(.195),p.wide=p.box.clone().expandByScalar(.15)}let m=null;e.onBeforeShadow=()=>{let w=e.userData.lod;w.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(m=o.index,o.setIndex(w.far))},e.onAfterShadow=()=>{m&&o.setIndex(m),m=null};let{near:u,far:A}=e.userData.lod,c=t[1].near-t[1].far,s=new we(new u.array.constructor(A.count+c),1);s.array.set(u.array.subarray(0,t[1].near)),s.array.set(A.array.subarray(t[1].far),t[1].near);for(let w of[...t,n])w.mixed=w.far?w.far+c:0;let d=ge(Hn,.705,.924),h=ge(5.838,.662,.924),g=ge(0,0,0),v=!1,I=!1,E=null,x=ge(4.666,1.216,-8.097),b=(w,p)=>a.copy(w).applyMatrix4(e.matrixWorld).distanceToSquared(g)>p*p;e.onBeforeRender=(w,p,i)=>{if(o.drawRange.start||o.drawRange.count!==1/0||i.isArrayCamera||o.index!==u&&o.index!==A)return;let y=o.index===u?"near":"far";g.setFromMatrixPosition(i.matrixWorld),y==="near"&&b(d,6)&&b(h,6)&&(y=b(x,6)?"far":"mixed",o.setIndex(y==="far"?A:s),I=!0),f.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(f);let B=0,C=t.length;E||=gs(new je);let S=E.from(a.copy(g).applyMatrix4(f.copy(e.matrixWorld).invert())),R=z=>!l.intersectsBox(z.box)||S&&E.self.hides(z.wide);for(;B<C&&R(t[B]);)B++;for(;C>B+1&&R(t[C-1]);)C--;if(!B&&C===t.length)return;let k=(t[B]??n)[y];o.setDrawRange(k,(t[C]??n)[y]-k),v=!0},e.onAfterRender=()=>{I&&o.setIndex(u),I=!1,v&&o.setDrawRange(0,1/0),v=!1}}function f1(e){e.uniforms.uGardenBrush=po(),e.uniforms.uTimber=Wo(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=ur+Oo+`varying vec4 vFloret;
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
    }`)}var{sin:Ke,cos:Rt,abs:K2,PI:hr}=Math,vs={x:1.466,y:2.511,z:-8.026,pitch:.36},Y2=[.12,.42,.68,.88,.99,1,.86,.4],j2=[.1,.42,.74,.93,.97,.78,.46,.02];function u1(e,t,n,o,r,a,f,l,m,u=!1){let A=u?Y2:j2,c=A.length-1;e.grid(c,4,(s,d,h,g)=>{let v=2*s-1,I=Math.abs(v),E=u?0:.05*Ke(d*23+m)+.04*Ke(d*37+v*2),x=A[g]*(1+E*I),b=d*d*d,w=u?d+b*(.05*I-.075*(1-I)**2+.02*Ke(v*7+m)):d-.03*I*d,p=u?(.52*v*v*x+d*d)*.64+b*(.1*Ke(v*4+m)-.16*I*I)+.06*Ke(m*3)*v:(.3*I*x+d*d)*.64+.1*I*Ke(d*15+m+v*2)*x,i=n.clone().addScaledVector(o,w).addScaledVector(r,v*x).addScaledVector(a,p);t(e.point(i,zi(f,l,d),(u?.98+.05*v:1.04-.09*v-.05*I)*(.78+.3*d)),v,d,u?85:42,m)},[4,u?5:4])}var J2=new lt,X2=new lt,zi=(e,t,n)=>J2.set(e).lerp(X2.set(t),Math.min(1,n*1.55)),A1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function $2(e,t,n,o,r,a,f,l,m,u){e.grid(A1.length-1,2,(A,c,s,d)=>{let[h,g]=A1[d],v=2*A-1,I=s===1?Math.max(0,h):h,E=.2*Ke(hr*Math.max(0,h))-.17*h*h,x=n.clone().addScaledVector(r,f*I).addScaledVector(o,f*g*v).addScaledVector(a,f*(E-.24*g*Math.abs(v)));t(e.point(x,zi(l,m,.18+.62*g*Math.abs(v)+.3*Math.max(0,h)),(s===1?1.26:.88+.14*v)*(.86+.12*Rt(u*5))),v,Math.max(0,h),42,u)},[2,3])}function Z2(e,t,n,o,r,a,f,l=5){let m=o.clone().normalize(),u=ge(0,1,0).cross(m).normalize(),A=m.clone().cross(u);for(let s=0;s<l;s++){let d=Tt*s/l+f,h=r*(l===5?.54:.31),g=u.clone().multiplyScalar(Rt(d)).addScaledVector(A,Ke(d)).multiplyScalar(r*(1+.13*Ke(s*13+f))),v=A.clone().multiplyScalar(Rt(d)*h).addScaledVector(u,-Ke(d)*h);u1(e,t,n,g,v,m.clone().multiplyScalar(r*(.39+.26*Rt(5*s+f))),...a,f+s*2.4,!0)}let c=(s,d,h)=>n.clone().addScaledVector(m,r*d).addScaledVector(u,r*h*Rt(s)).addScaledVector(A,r*h*Ke(s));e.grid(3,8,(s,d)=>{let h=s*Tt;t(e.point(c(h,.02+.17*Ke(hr*.5*d),.19*Rt(hr*.5*d)),zi(10115614,15905340,d),.78+.36*d+.1*Ke(h)),2*s-1,d,127,f)},[2,3]);for(let s=0;s<11;s++){let d=s*Tt/11+f,h=.17+.05*Ke(s*7),g=.27+.04*Rt(s*5+f),v=e.point(c(d,h-.03,g-.045),14257954,.9),I=e.point(c(d-.13,h+.02,g),16764764,1),E=e.point(c(d+.13,h+.02,g),15773754,1),x=e.point(c(d,h+.05,g+.045),16770442,1.1);e.face(v,I,E,x,!1)}}function d1(){let e=hs({lod:!0}),t=[],n=(f,l,m,u,A)=>t.push(f,l,m,u,A),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(f,l)=>{n(e.point(ge(3.71+1.91*f,a+.007*Ke(hr*l)+.0035*Ke(41*f+4*l)+.003*Rt(29*l+23*f),-8.178+.332*l),zi(4140828,5915949,l),.62+.17*Ke(31*f+6*l)),2*f-1,l,-85,0)},[3,3]);for(let[f,l,m,u,A]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let c=ge(f,1.137,-8.051+.034*Ke(u)),s=ge(f,a-.004,c.z);for(let d=0;d<18;d++){let h=u+d*2.4,g=.095+.07*(.5+.5*Ke(d*4+u)),v=ge(g*Ke(h)+m*.5,l*(.48+.48*Rt(d*3.7))+.055,g*Rt(h)-.042),I=c.clone().addScaledVector(v,.31);e.tube(s,I,.0038,.0024,6844732,4,!1);let E=.029+.012*(.5+.5*Ke(d*2.3+u));u1(e,n,I,v,ge(E*Rt(h),.012*Ke(d),-E*Ke(h)),ge(.002,-.105,-.029),d%3?4807993:4875079,d%3?9281112:9218677,h)}for(let d of A){let h=c.clone().add(ge(m*.36+.055*Rt(d),.141,-.06+.033*Ke(d))),g=h.clone().add(ge(.073*Ke(d)+m,l+.053*Rt(4*d),-.084+.063*Rt(d)));e.tube(s,h,.004,.003,7963731,5,!1),e.tube(h,g,.003,.002,9543773,5,!1),RA(e,h,d,.017,.054,.083,5598023,10200425,.019);let v=u===3||u===5||u===7||u===15;Z2(e,n,g,ge(.72*Ke(d),.61+.44*Ke(3*d),-.87),.037+.011*Rt(7*d),v?r:o,d,v?5:8)}}for(let[f,l,m,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let A=s=>ge(f+m*s+.024*Ke(s*6+f*4),1.205+.035*Ke(hr*Math.min(1,s*5))-l*s,-8.185-.095*Math.min(1,s*5)-.012*Ke(s*7+f*9)),c=A(0);e.tube(ge(f-.01,a-.004,-8.115),c,.0036,.0034,7039551,4,!1);for(let s=1;s<=u;s++){let d=s/u,h=A(d),g=s*2.4+f*31,v=s%2?1:-1;e.tube(c,h,.0034-.0016*d,.0032-.0018*d,7039551,4,!1);let I=(.066-.026*d)*(1+.16*Ke(g)),E=v*(.62+.34*Ke(g*1.7))*(1-.45*(s===u)),x=ge(Rt(E),-Ke(E),.16*Ke(g*2.3)).normalize(),b=ge(.25*v*Rt(g),.34+.16*Ke(g*3),-1).normalize(),w=b.clone().cross(x).normalize();w.y>0&&w.negate();let p=h.clone().addScaledVector(x,v*(.026-.012*d)).add(ge(0,.006,-.012-.006*Ke(g)));$2(e,n,p,x,w,b,I,d>.8?6586943:s%2?2902581:4088640,d>.8?11846760:s%2?6061385:9415004,g),c=h}}return l1(e,t)}var k0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function h1(){let e=hs({lod:!0}),t=5260085,n=8743241;function o(A,c,s,d,h,g,v,I=0){let E=[];for(let b of[-1,1])for(let w of[-1,1])for(let p of[-1,1]){let i=w*h*.5,y=p*g*.5;E.push(ge(A+b*d*.5,c+i*Rt(I)-y*Ke(I),s+y*Rt(I)+i*Ke(I)))}function x(b,w,p,i,y){let B=e.point(E[b],v,y),C=e.point(E[w],v,y);e.face(B,C,e.point(E[p],v,y),e.point(E[i],v,y))}x(0,2,4,6,1),x(1,5,3,7,.68),x(0,1,2,3,.61),x(4,6,5,7,.84),x(2,3,6,7,1.23),x(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let A of[4.6655,-1.6345])for(let c of[-1,1]){let s=A+c*.857,d=2.815+.011*Ke(6*s);for(let h=0;h<5;h++){let g=h*13+s,v=s+(h-2)*.099,I=d+.009*Rt(g*4),E=1.277+.012*Ke(g*7);o(v,I+E*.5,-7.854,.097,E,.061,r[(h+(c===1?2:0))%5]);for(let x=0;x<7;x++){let b=v+.043*Ke(7*x+g),w=I+(x%2?1.276:0),p=(x%2?-1:1)*(.062+.057*Ke(3*x+g)),i=-7.8856,y=e.point(ge(b-.008,w,i),11442037),B=e.point(ge(b+.006,w,i),11836280);e.face(y,B,e.point(ge(b+.003,w+p,i),9011560))}}for(let h of[.19,1.071]){let g=d+h;o(s,g,-7.901,.5,.079,.039,7633766),o(s,g+.038,-7.926,.5,.009,.009,10921346),o(s-c*.117,g,-7.926,.31,.028,.011,t),e.tube(ge(s-c*.267,g-.038,-7.92),ge(s-c*.267,g+.038,-7.92),.014,.014,t,7);for(let v of[0,.19])e.blob(s-c*v,g,-7.935,.01,.01,.005,10059869,0,4)}}let a=vs.x;for(let A of[-1,1]){let c=a+.643*A;o(c,2.33,-7.837,.063,.394,.081,6902584),o(c,2.449,-8.046,.058,.062,.47,8020550,-vs.pitch),o(c,2.321,-8.036,.064,.063,.428,n,.56)}for(let A=0;A<10;A++){let c=a+(A-4.5)*.165,s=.011*Rt(A*1.35)-.016*Ke(A*hr/9);o(c,vs.y+s*.4,vs.z,.163,.044,.598+.016*Ke(A*3),[8744275,9599835,9008734][A%3],-vs.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let A of k0.x){o(A,.706,-7.806,.062,.3,.052,6046258),o(A,.836,-7.964,.056,.04,.3,6703670);let c=7,s=.021,d=[];for(let h=0;h<=c;h++){let g=h/c*hr/2,v=.232,I=.594+v*Ke(g),E=-7.826-.25*(1-Rt(g)),x=ge(0,.25*Ke(g),v*Rt(g)).normalize(),b=.019+.007*K2(2*h/c-1);d.push([-1,1].map(w=>[-1,1].map(p=>ge(A+p*s,I+w*b*x.y,E+w*b*x.z))))}for(let h=0;h<c;h++){let[g,v]=[d[h],d[h+1]],I=6440757,E=.62+.4*h/c,x=(b,w,p,i,y)=>e.face(e.point(b,I,y),e.point(w,I,y),e.point(p,I,y),e.point(i,I,y));x(g[0][0],g[0][1],v[0][0],v[0][1],1.25-E*.5),x(g[1][1],g[1][0],v[1][1],v[1][0],E),x(g[0][1],g[1][1],v[0][1],v[1][1],.88),x(g[1][0],g[0][0],v[1][0],v[0][0],.88)}}let f=2.377,l=-8.098,m={x:f,z:l,plate:e.mark().vertex};o(f,2.027,-7.824,.105,.239,.064,t),m.arm=e.mark().vertex,o(f,2.082,-7.962,.032,.034,.341,t),e.tube(ge(f,2.08,l),ge(f,1.961,l),.012,.012,t),m.hood=e.mark().vertex,e.tube(ge(f,1.89,l),ge(f,1.993,l),.167,.029,6969410,8),m.glass=e.mark().vertex,e.tube(ge(f,1.626,l),ge(f,1.895,l),.096,.126,14797206,8),m.cage=e.mark().vertex;for(let A=0;A<8;A++){let c=A*hr/4;e.tube(ge(f+.096*Rt(c),1.627,l+.096*Ke(c)),ge(f+.126*Rt(c),1.89,l+.126*Ke(c)),.009,.009,t,5)}m.foot=e.mark().vertex,e.tube(ge(f,1.581,l),ge(f,1.645,l),.048,.119,t,8),m.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=m,u}var _i=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],m1=[3.215,3.375],eg=.112;var wn=e=>e.toFixed(4),p1=({foot:e,lean:t})=>`vec2(${wn(e[0])}, ${wn(e[2])}) + vec2(${wn(t[0])}, ${wn(t[1])}) * (p.y - ${wn(e[1])})`,g1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${p1(_i[1])} : ${p1(_i[0])}); float r = length(d), up = p.y - (second > .5 ? ${wn(_i[1].ground)} : ${wn(_i[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${wn(eg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${wn(m1[0])}, p.y) * step(p.y, ${wn(m1[1])}) * smoothstep(.081, .085, r);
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
`;var Li=1e-4,Nn=48;function v1(e,t,n=[]){let o=new Int16Array(e*4);for(let f=0;f<e;f++)o[f*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:f},l)=>f.forEach((m,u)=>{r[m]=l,a[m]=u})),t.forEach(({ids:f,at:l},m)=>{let u=f.map(l),A=0,c=0;for(let[p,i]of u)A=Math.max(A,p),c=Math.max(c,i);let s=new Float32Array(Nn).fill(-1),d=new Float32Array(Nn).fill(9),h=new Float32Array(Nn).fill(-9),g=(p,i)=>Math.min(Nn-1,Math.max(0,Math.floor(p/i*Nn))),v=(p,i)=>{let y=g(p,A),B=g(i,c);s[y]=Math.max(s[y],i),d[B]=Math.min(d[B],p),h[B]=Math.max(h[B],p)};for(let[p,i]of u)v(p,i);for(let p=0;p<n.length;p++){let i=n[p],y=n[p%3===2?p-2:p+1];if(i>y||r[i]!==m||r[y]!==m)continue;let[B,C]=u[a[i]],[S,R]=u[a[y]],k=Math.ceil(2*Nn*Math.max(Math.abs(S-B)/A,Math.abs(R-C)/c));for(let z=1;z<k;z++)v(B+(S-B)*z/k,C+(R-C)*z/k)}let I=p=>p.map((i,y)=>{let B=[p[y-1],i,p[y+1]].filter(C=>C!==void 0&&Math.abs(C-i)<.03);return B.reduce((C,S)=>C+S,0)/B.length}),E=I(s),x=I(d),b=I(h),w=(p,i,y)=>{let B=Math.min(Nn-1,Math.max(0,i/y*Nn-.5)),C=Math.floor(B),S=Math.min(Nn-1,C+1);return Math.abs(p[C]-p[S])>.05?p[g(i,y)]:p[C]+(p[S]-p[C])*(B-C)};u.forEach(([p,i],y)=>{let B=Math.max(0,Math.min(w(E,p,A)-i,p-w(x,i,c),w(b,i,c)-p)),C=f[y]*4;o[C]=p/Li,o[C+1]=i/Li,o[C+2]=B/Li,o[C+3]=m+2})}),o}var tg=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${g1}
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
`;function x1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${Li}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+tg+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:_r,cos:Ea,PI:E1,min:Lr,max:Fr,abs:ba,hypot:T0,asin:og,floor:ng}=Math,D0=E1*2,Ba=(e,t,n)=>{let o=Lr(1,Fr(0,(n-e)/(t-e)));return o*o*(3-2*o)},jt={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},rg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],Fi=e=>{let t=Lr(21.9999,Fr(0,(e+2.75)/.25)),n=ng(t),o=t-n,r=u=>rg[Lr(22,Fr(0,u))],[a,f,l,m]=[r(n-1),r(n),r(n+1),r(n+2)];return f+.5*o*(l-a+o*(2*a-5*f+4*l-m+o*(3*(f-l)+m-a)))},mr=[[.6,.57,.49],[.68,.62,.52]],z0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...mr],[-1.256,-.09,.02,...mr],[-.844,.06,-.04,...mr],[-.378,-.03,.03,...mr],[-.187,.08,.02,...mr],[.529,-.05,-.04,...mr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...mr],[2.023,.02,-.05,...mr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],Pn={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},ag=(e,t,n)=>{let o=e-jt.mid[0],r=n-jt.mid[1],a=o*jt.along[0]+r*jt.along[1];return[a,o*jt.across[0]+r*jt.across[1]-jt.off,t-Fi(a)]},Hi=(e,t,n)=>[jt.mid[0]+e*jt.along[0]+(t+jt.off)*jt.across[0],n+Fi(e),jt.mid[1]+e*jt.along[1]+(t+jt.off)*jt.across[1]];function b1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),f=[];for(let l=0;l<o;l++){let[m,u,A]=ag(n.getX(l),n.getY(l),n.getZ(l));if(ba(m)>2.6||A<-.2||A>.075||ba(u)>.11)continue;let c=z0[0];for(let x of z0)ba(x[0]-m)<ba(c[0]-m)&&(c=x);let s=ba(m-c[0]),d=t(l),h=m>2.262||m<-2.475,g=(!d||h)&&T0(u,A)<(h?.024:.0175),v=!d&&s<.034&&A>.004;if(g||v){r[l]=1;let x=Lr(1,.0028/Fr(1e-4,T0(u,A))),b=s<(h?.3:.17)?c[0]+Math.sign(m-c[0])*Lr(s,.016):m;n.setXYZ(l,...Hi(b,u*x,A*x))}else{let x=(1-Ba(.013,.062,s))*(1-Ba(-.08,-.165,A));if(x>0){let b=Fr(-Pn.nip,Lr(Pn.nip,u*.16));n.setXYZ(l,...Hi(m,u+(b-u)*x,A))}}!d&&s<(ba(m)>2.45?.07:.3)&&f.push(l);let I=Fr((1-Ba(.03,.046,s))*(1-Ba(-.078,-.112,A)),r[l]?1:1-Ba(.018,.03,T0(u,A)));if(I<=0||s>.3)continue;let E=c[u>0?3:4];for(let x=0;x<3;x++)a[l*4+x]=255*Math.sqrt(E[x]);a[l*4+3]=255*(1-I)}return e.setAttribute("aDye",new we(a,4,!0)),n.needsUpdate=!0,{strays:f,gone:r,thin:l=>{let m=l.array,u=[];for(let A=0;A<m.length;A+=3)r[m[A]]&&r[m[A+1]]&&r[m[A+2]]||u.push(m[A],m[A+1],m[A+2]);return new we(new m.constructor(u),1)}}}var y1=0,w1=1,sg=2,ig=3;function cg(){let e=Ei(),t=Pn.r,n=f=>{let l=f?14:6;z0.forEach(([A,c,s],d)=>{e.id=d;let h=1+.05*_r(d*5.1),g=Ea(c),v=_r(c),I=Ea(s),E=_r(s);e.shift=([w,p,i])=>{let y=w*g-i*v,B=w*v+i*g;return Hi(A+y,p*I-B*E,p*E+B*I+Fi(A)-Fi(A+y))};let x=Pn.head*h,b=f?[[x,1e-4],[x-6e-4,.004],[x-.0024,.0073],[x-.0054,.0094],[x-.0086,.0098],[x-.0118,.0088],[x-.0142,.007],[x-.0162,.0064],[x-.0184,.0067],[x-.022,.008],[.019,t],[.015,t],[Pn.crotch,t]]:[[x,1e-4],[x-.004,.0088],[x-.01,.0096],[x-.016,.0064],[Pn.crotch,t]];e.net(b.length-1,l,(w,p,i,y)=>{let[B,C]=b[y],S=w*D0;e.put([C*Ea(S),C*_r(S),B],w,B,y1)}),f&&e.net(3,l,(w,p,i,y)=>{let B=w*D0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*Ea(B),C*_r(B),[.0108,.011,.0182,.0184][y]],w,y/3,sg)});for(let w of[-1,1]){let p=f?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(y,B)=>{let C=Pn.crotch+(Pn.foot*h-Pn.crotch)*y,S=t*(1-.1*y)*(y>.9?Math.sqrt(Fr(.1,1-((y-.9)/.108)**2)):1),R=.004+.003*Ba(.55,1,y),k=og(Lr(.94,.003/S)),z=k+(E1-2*k)*B;return[S*Ea(z),w*(R+S*_r(z)-.003),C]};e.net(p.length-1,f?10:4,(y,B,C,S)=>e.put(i(p[S],y),.5+w*(.05+.4*y),i(p[S],y)[2],y1)),e.net(p.length-1,1,(y,B,C,S)=>e.put(i(p[S],y),y,i(p[S],y)[2],w1)),f&&e.net(1,10,(y,B)=>{let C=i(1,y),S=i(1,.5);e.put(B?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,B,w1)})}}),e.shift=A=>A,e.id=20;let m=f?150:40,u=f?9:4;e.net(m,u,(A,c)=>{let s=jt.end*(2*c-1),d=A*D0;e.put(Hi(s,jt.r*Ea(d),jt.r*_r(d)),A,s,ig)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new we(a.slice(0,o),1),far:new we(a.slice(o),1)}}var lg=`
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
`;function B1(e){let{geometry:t,near:n,far:o}=cg(),r=new Et({side:ot,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,f=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(m,u)=>{a.call(r,m,u),m.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),m.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+lg+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>f()+"|line-pegs";let l=new Ce(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var Ni=.5,pr=8;function fg(e,t,n){let[o,r,a]=t,f=Array.from({length:Math.ceil((n-r)/Ni)},()=>[]);for(let c=0;c<e.count;c++){let s=e.getY(c);if(s<=r||s>=n)continue;let d=e.getX(c),h=e.getZ(c);Math.hypot(d-o,h-a)<4&&f[Math.floor((s-r)/Ni)]?.push(d,h)}let l=[],m=o,u=a,A=1;return f.forEach((c,s)=>{for(let d=0;d<4;d++){let h=[];for(let I=0;I<c.length;I+=2)Math.hypot(c[I]-m,c[I+1]-u)<A*1.45+.08&&h.push(c[I],c[I+1]);if(h.length<16)return;let g=I=>{let E=h.filter((x,b)=>b%2===I).sort((x,b)=>x-b);return(E[Math.floor(E.length*.03)]+E[Math.floor(E.length*.97)])/2};m=g(0),u=g(1);let v=[];for(let I=0;I<h.length;I+=2)v.push(Math.hypot(h[I]-m,h[I+1]-u));A=v.sort((I,E)=>I-E)[v.length>>1]}l.push([m,r+(s+.5)*Ni,u,A])}),l}function I1(e,t,n){let o=fg(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+Ni,a[2],a[3]*.8]);let f=[],l=[];return o.forEach(([m,u,A,c],s)=>{for(let d=0;d<pr;d++){let h=d/pr*Math.PI*2;if(f.push(m+c*Math.cos(h),u,A+c*Math.sin(h)),!s)continue;let g=(s-1)*pr+d,v=(s-1)*pr+(d+1)%pr;l.push(g,g+pr,v,v,g+pr,v+pr)}}),S1("Trunk shade",f,l)}function C1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:A}of e){let{nx:c,ny:s}=u,d=n.length/3,h=new Set;for(let{id:g,keys:v,blend:I}of A)r.add(g),I>.3&&h.add(v[0]);n.push(...u.rest);for(let g=0;g<s-1;g++)for(let v=0;v<c-1;v++){let I=g*c+v;h.has(I)&&o.push(d+I,d+I+c,d+I+1,d+I+1,d+I+c,d+I+c+1)}}let a=t.length/3,f=[[],[]],l=1/0,m=-1/0;for(let u=0;u<a;u++)l=Math.min(l,t[u*3]),m=Math.max(m,t[u*3]);for(let u=0;u<a;u++){let A=t[u*3];!r.has(u)&&(A-l<.16||m-A<.16)&&f[A-l<.16?0:1].push(u)}for(let u of f){if(u.length<8)continue;let A=E=>{let x=u.map(b=>t[b*3+E]).sort((b,w)=>b-w);return[x[Math.floor(x.length*.05)],x[Math.floor(x.length*.95)],x[0],x[x.length-1]]},[c,s]=A(0),[,,d,h]=A(1),[g,v]=A(2),I=n.length/3;for(let E of[d,h])n.push(c,E,g,s,E,g,s,E,v,c,E,v);for(let E=0;E<4;E++){let x=(E+1)%4;o.push(I+E,I+E+4,I+x,I+x,I+E+4,I+x+4)}o.push(I+4,I+7,I+5,I+5,I+7,I+6)}return S1("Laundry shade",n,o)}function S1(e,t,n){let o=new et;o.setAttribute("position",new Ye(t,3)),o.setIndex(n);let r=new Ce(o,new Et({colorWrite:!1,depthWrite:!1,side:ot}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function M1(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var Q1=`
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
`;var R1=`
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
`;var To={};To.supported=!0;To.ready=Promise.resolve();function ko(e){if(!e)throw new Error("Assertion failed")}function Pi(e){return(e&1)!==0?~(e>>>1):e>>>1}To.decodeVertexBuffer=(e,t,n,o,r)=>{ko(o[0]===160||o[0]===161);let a=o[0]&15,f=Math.min(8192/n&-16,256),l=new Uint8Array(f*n),m=a===0?n:n+n/4,u=o.length-m,A=o.slice(u,u+n),c=a===0?null:o.slice(u+n,u+m),s=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=f){let v=Math.min(t-g,f),I=(v+15&-16)>>>4,E=(I+3&-4)>>>2,x=s;s+=a===0?0:n/4,l.fill(0);for(let b=0;b<n;b++){let w=b*v,p=a===0?0:o[x+(b>>>2)]>>>((b&3)<<1)&3;if(p===2)continue;if(p===3){l.set(o.subarray(s,s+v),w),s+=v;continue}let i=s;s+=E;for(let y=0;y<I;y++){let B=o[i+(y>>>2)]>>>((y&3)<<1)&3,C=d[a===0?0:p+1][B],S=w+(y<<4);if(C!==0)if(C===1){let R=s;s+=2;for(let k=0;k<16;k++){let z=k&7,M=o[R+(k>>>3)]>>>z&1;M===1&&(M=o[s++]),l[S+k]=M}}else if(C===2){let R=s;s+=4;for(let k=0;k<16;k++){let z=6-((k&3)<<1),M=o[R+(k>>>2)]>>>z&3;M===3&&(M=o[s++]),l[S+k]=M}}else if(C===4){let R=s;s+=8;for(let k=0;k<16;k++){let z=4-((k&1)<<2),M=o[R+(k>>>1)]>>>z&15;M===15&&(M=o[s++]),l[S+k]=M}}else l.set(o.subarray(s,s+16),S),s+=16}}for(let b=0;b<v;b++){let w=g+b;for(let p=0;p<n;p+=4){let i=a===0?0:c[p>>>2]&3;if(ko(i!==3),i===0)for(let y=p;y<p+4;y++){let B=Pi(l[y*v+b]),C=A[y]+B&255,S=w*n+y;e[S]=A[y]=C}else if(i===1)for(let y=p;y<p+4;y+=2){let B=Pi(l[y*v+b]+(l[(y+1)*v+b]<<8)),C=A[y]+(A[y+1]<<8);C=C+B&65535;let S=w*n+y;e[S]=A[y]=C&255,e[S+1]=A[y+1]=C>>>8}else if(i===2){let y=p,B=l[y*v+b]+(l[(y+1)*v+b]<<8)+(l[(y+2)*v+b]<<16)+(l[(y+3)*v+b]<<24),C=A[y]+(A[y+1]<<8)+(A[y+2]<<16)+(A[y+3]<<24),S=c[p>>>2]>>>4;C=C^(B>>>S|B<<32-S);let R=w*n+y;e[R]=A[y]=C&255,e[R+1]=A[y+1]=C>>>8&255,e[R+2]=A[y+2]=C>>>16&255,e[R+3]=A[y+3]=C>>>24}}}}let h=Math.max(m,a===0?32:24);if(ko(s==o.length-h),r==="OCTAHEDRAL"){ko(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),v=n===4?127:32767;for(let I=0;I<4*t;I+=4){let E=g[I+0],x=g[I+1],b=g[I+2];E/=b,x/=b;let w=1-Math.abs(E)-Math.abs(x),p=Math.max(-w,0);E-=E>=0?p:-p,x-=x>=0?p:-p;let i=v/Math.hypot(E,x,w);g[I+0]=Math.round(E*i),g[I+1]=Math.round(x*i),g[I+2]=Math.round(w*i)}}else if(r==="QUATERNION"){ko(n===8);let g=new Int16Array(e.buffer);for(let v=0;v<4*t;v+=4){let I=g[v+3],E=I&3,x=Math.SQRT1_2/(I|3),b=g[v+0]*x,w=g[v+1]*x,p=g[v+2]*x,i=Math.sqrt(Math.max(0,1-b**2-w**2-p**2));g[v+(E+1)%4]=Math.round(b*32767),g[v+(E+2)%4]=Math.round(w*32767),g[v+(E+3)%4]=Math.round(p*32767),g[v+(E+0)%4]=Math.round(i*32767)}}else if(r==="EXPONENTIAL"){ko((n&3)===0);let g=new Int32Array(e.buffer),v=new Float32Array(e.buffer);for(let I=0;I<n*t/4;I++){let E=g[I],x=E>>24,b=E<<8>>8;v[I]=2**x*b}}else if(r==="COLOR"){ko(n===4||n===8);let g=(1<<n*2)-1,v=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),I=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let E=0;E<t*4;E+=4){let x=v[E+0],b=I[E+1],w=I[E+2],p=v[E+3],y=(1<<31-Math.clz32(p)+1)-1,B=x+b-w,C=x+w,S=x-b-w,R=p&y>>1;R=R<<1|R&1;let k=g/y;v[E+0]=Math.round(B*k),v[E+1]=Math.round(C*k),v[E+2]=Math.round(S*k),v[E+3]=Math.round(R*k)}}};function Ut(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}To.decodeIndexBuffer=(e,t,n,o)=>{ko(o[0]===225),ko(t%3===0),ko(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,f=1,l=f+a,m=o.length-16;function u(){let v=0;for(let I=0;;I+=7){let E=o[l++];if(v|=(E&127)<<I,E<128)return v}}let A=0,c=0,s=new Uint32Array(32),d=new Uint32Array(16);function h(v){return c+=Pi(v)}let g=0;for(let v=0;v<a;v++){let I=o[f++],E=I>>>4,x=I&15;if(E<15){let b=s[(E<<1)+0],w=s[(E<<1)+1],p=-1;if(x===0)p=A++,Ut(d,p);else if(x<13)p=d[x];else if(x===13)p=--c,Ut(d,p);else if(x===14)p=++c,Ut(d,p);else if(x===15){let i=u();p=h(i),Ut(d,p)}Ut(s,w),Ut(s,p),Ut(s,p),Ut(s,b),r[g++]=b,r[g++]=w,r[g++]=p}else{let b=-1,w=-1,p=-1;if(x<14){let i=o[m+x],y=i>>>4,B=i&15;b=A++,y===0?w=A++:w=d[y-1],B===0?p=A++:p=d[B-1],Ut(d,b),y===0&&Ut(d,w),B===0&&Ut(d,p)}else{let i=o[l++];i===0&&(A=0);let y=i>>>4,B=i&15;x===14?b=A++:b=h(u()),y===0?w=A++:y===15?w=h(u()):w=d[y-1],B===0?p=A++:B===15?p=h(u()):p=d[B-1],Ut(d,b),(y===0||y===15)&&Ut(d,w),(B===0||B===15)&&Ut(d,p)}Ut(s,b),Ut(s,w),Ut(s,w),Ut(s,p),Ut(s,p),Ut(s,b),r[g++]=b,r[g++]=w,r[g++]=p}}};To.decodeIndexSequence=(e,t,n,o)=>{ko(o[0]===209),ko(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function f(){let m=0;for(let u=0;;u+=7){let A=o[a++];if(m|=(A&127)<<u,A<128)return m}}let l=new Uint32Array(2);for(let m=0;m<t;m++){let u=f(),A=u&1,c=Pi(u>>>1);r[m]=l[A]+=c}};To.decodeGltfBuffer=(e,t,n,o,r,a)=>{let f={ATTRIBUTES:To.decodeVertexBuffer,TRIANGLES:To.decodeIndexBuffer,INDICES:To.decodeIndexSequence};ko(f[r]!==void 0),f[r](e,t,n,o,a)};To.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return To.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function k1(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!Ag(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function Ag(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var T1=`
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
`;var Gi=`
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
`;var xs={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var dg=1.5,D1=[378,137],z1=[.85,.15],hg=2.35,mg=[31,47,71],Wi=e=>e.toFixed(5),pg="float skyRate(float v){ float r = "+Wi(xs.rateStops[0][1])+`;
`+xs.rateStops.slice(1).map(([e,t],n)=>{let[o]=xs.rateStops[n];return` r = mix(r, ${Wi(t)}, clamp((v - ${Wi(o)}) / ${Wi(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,_0=`uniform float uSkyShift, uSkyNear;
`+pg+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,L0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,Oi=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],_1=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,gg=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
`,vg=`vec3 domeBlue(float t, vec2 px){
  vec3 c = ${_1(Oi[0][1])};
  ${Oi.slice(1).map(([e,t],n)=>`c = mix(c, ${_1(t)}, clamp((t - ${Oi[n][0].toFixed(2)}) / ${(e-Oi[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,Ui=[.16,.72];function L1({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:f=!0,still:l=!1}){let m=new Ce(new ha(2900,48,32),new Et({side:h0,fog:!1,depthWrite:!1}));m.material.defines={USE_UV:""};let u={value:0};m.material.onBeforeCompile=Q=>{Q.uniforms.uAirTile=yn.air,Q.uniforms.uAirDrift=u,Q.uniforms.uVisibleSun=r,Q.vertexShader=`varying vec3 vDomeDirection;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),Q.fragmentShader=gg+vg+Q.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},m.material.customProgramCacheKey=()=>"sky-dome",m.renderOrder=2,e.add(m);let A=new ds().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,Q=>{o&&!n&&o(Q),y.visible=!0});n&&(A.userData.halved=!0),A.colorSpace=lo,A.wrapS=ls;let c={value:0},s={value:0},d={value:new X},h=null;f&&(h=new ds().load("./sky_billow.png?v="+t),h.wrapS=ls,h.wrapT=ca,h.minFilter=Vt,h.generateMipmaps=!1);let g=2500,v=Math.tan(28.74*Math.PI/180),I=Math.tan(-12.196*Math.PI/180),E=g*.747*(v-I),x=Q=>new Et({map:A,side:h0,fog:!1,depthWrite:!1,transparent:Q}),b=x(!0),w=x(!1);b.onBeforeCompile=w.onBeforeCompile=Q=>{Q.uniforms.uVisibleSun=r,Q.uniforms.uVisibleSunOn=a,Q.uniforms.uSkyShift=c,Q.uniforms.uSkyNear=s,h&&(Q.uniforms.uSkyBillow=d,Q.uniforms.uSkyBillowMap={value:h}),Q.vertexShader=`varying vec3 vSkyDirection;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),Q.fragmentShader=Gi+`varying vec3 vSkyDirection;
`+_0+L0+(h?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+Q.fragmentShader,Q.fragmentShader=Q.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),Q.fragmentShader=Q.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${Ui[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${Ui[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let p=new Ce(new xn(g,g,E,96,3,!0),b),i=p.geometry,y=new Ce(i.clone(),w);for(let Q of[i,y.geometry]){let{position:N,uv:F}=Q.attributes,_=97,L=[];[Ui[1],Ui[0]].forEach((P,H)=>{for(let G=(H+1)*_;G<(H+2)*_;G++)N.setY(G,(P-.5)*E),F.setY(G,P)});for(let P of Q===i?[0,2]:[1])for(let H=0;H<_-1;H++){let G=P*_+H,O=G+_;L.push(G,O,G+1,O,O+1,G+1)}Q.setIndex(L)}y.renderOrder=3,y.visible=!!A.version,p.add(y),p.position.y=g*.747*I+E/2,p.renderOrder=-2,p.onBeforeRender=y.onBeforeRender=(Q,N,F)=>{let _=F.matrixWorld.elements;s.value=1-Ct.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(p);let B=m.geometry.index.array,C=m.geometry.parameters.widthSegments*6,S=13.5*C,R=B.slice(S,S+2*C);B.copyWithin(S,S+2*C),B.set(R.subarray(C),B.length-2*C),B.set(R.subarray(0,C),B.length-C),m.material.onBeforeRender=(Q,N,F,_)=>{let L=F.matrixWorld.elements,P=0;if(A.version&&p.visible&&b.visible&&b.opacity===1&&p.layers.test(F.layers)&&F.isPerspectiveCamera&&F.near<5&&L[12]**2+L[14]**2<1e6&&L[13]>-100&&L[13]<500){let H=F.projectionMatrix.elements;P=L[13]<0||H[2]||H[6]?1:2}_.setDrawRange(0,_.index.count-C*P)};let k=0,z=Math.PI*2,M=hg*xs.billowPeak/Math.sqrt(1.5);function T(Q){k=Q;let N=z1[0]*Math.sin(z*k/D1[0])+z1[1]*Math.sin(z*k/D1[1]);c.value=dg/360*N,u.value=k/9e3,d.value.set(...mg.map(F=>M*Math.sin(z*k/F)))}function D(Q){l||T(k+Q)}return{panoTex:A,billowTex:h,dome:m,band:p,mid:y,shift:c,near:s,update:D,setTime:T,get t(){return k}}}var Gn=.02,Ia=9.8,F1=new X(.84,.24,.485).normalize(),xg=`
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
  }`,yg=`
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
  }`,H1=`
  float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
  float vn3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
  float fbm3(vec3 p) { return .55 * vn3(p) + .30 * vn3(p * 2.03 + 7.1) + .15 * vn3(p * 4.11 + 3.3); }`,wg=`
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
  }`,Eg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uSun, uC;
  varying vec3 vW, vN; varying float vV;
  ${H1}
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
  }`,bg=`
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
  }`,Bg=`
  varying vec2 vQ; varying float vA;
  void main() {
    float d = length(vec2(vQ.x, vQ.y * .9));
    float a = (1. - smoothstep(.55, 1., d)) * vA * .9;
    if (a < .03) discard;
    gl_FragColor = vec4(mix(vec3(.43,.64,.77), vec3(1.,.91,.74), smoothstep(-.62,.52,vQ.y)), a);
    #include <colorspace_fragment>
  }`,Ig=`
  uniform float uAge, uOpacity; varying vec2 vUv;
  void main() { float d = length(vUv - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * uOpacity * (1. - uAge) * min(1., uAge * 8.);
    if (a < .01) discard; gl_FragColor = vec4(.93, .95, .97, a);
    #include <colorspace_fragment>
  }`,Cg=`
  varying vec3 vW; varying vec2 vQ;
  void main() { vQ = position.xz * 2.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Sg=`
  uniform float uAge, uSeed, uOpacity; uniform vec3 uC;
  varying vec3 vW; varying vec2 vQ;
  ${H1}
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
  }`;function N1({scene:e,camera:t,rand:n=Math.random}){let o=(te,$)=>te+($-te)*n(),r=0,a=[0,1,2].map(()=>{let te={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:F1},uSea:{value:Gn},uWet:{value:1}},$=new Ce(new et,new kt({uniforms:te,vertexShader:xg,fragmentShader:yg,side:ot,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,leap:null}}),f=a[0].mesh,l=!1;function m(te){te.material.map&&(te.material.map.colorSpace=lo);for(let $ of a)$.mesh.geometry=te.geometry,$.u.uMap.value=te.material.map;l=!0}let u=new xn(1,1,1,48,8,!0),A=Array.from({length:6},()=>{let te={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:F1},uC:{value:new X}},$=new Ce(u,new kt({uniforms:te,vertexShader:wg,fragmentShader:Eg,transparent:!0,depthWrite:!1,side:ot,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1}}),c=new xi(.5,40).rotateX(-Math.PI/2),s=Array.from({length:6},()=>{let te={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new X}},$=new Ce(c,new kt({uniforms:te,vertexShader:Cg,fragmentShader:Sg,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,$.renderOrder=-1,e.add($),{mesh:$,u:te,t0:-1e9,life:1,r:.5}}),d=new vn(1,1),h=Array.from({length:8},()=>{let te={uAge:{value:0},uOpacity:{value:.2}},$=new Ce(d,new kt({uniforms:te,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Ig,transparent:!0,depthWrite:!1,fog:!1}));return $.visible=!1,$.frustumCulled=!1,e.add($),{mesh:$,u:te,t0:-1e9,life:1.3,p:new X,size:.4}}),g=160,v=new et,I=new Float32Array(g*12),E=[];for(let te=0;te<g;te++){I.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],te*12);let $=te*4;E.push($,$+1,$+2,$,$+2,$+3)}v.setAttribute("position",new we(I,3)),v.setIndex(E),v.userData.dynamic=!0;let x=new we(new Float32Array(g*12),3),b=new we(new Float32Array(g*12),3),w=new we(new Float32Array(g*4).fill(-1e9),1),p=new we(new Float32Array(g*4),1);v.setAttribute("aP0",x),v.setAttribute("aV0",b),v.setAttribute("aT0",w),v.setAttribute("aSize",p);let i={uT:{value:0},uPx:{value:.001},uSea:{value:Gn}},y=new Ce(v,new kt({uniforms:i,vertexShader:bg,fragmentShader:Bg,transparent:!0,depthWrite:!1,side:ot,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let B=0,C=-1;function S(te,$,Z,ie=r){let de=B;B=(B+1)%g;for(let re=de*4;re<de*4+4;re++)x.setXYZ(re,te.x,te.y,te.z),b.setXYZ(re,$.x,$.y,$.z),w.setX(re,ie),p.setX(re,Z);x.needsUpdate=b.needsUpdate=w.needsUpdate=p.needsUpdate=!0,C=Math.max(C,ie+1.7)}let R=null,k=0,z=[-1e9,-1e9,-1e9,-1e9];function M(te){R=te}let T=te=>te.reduce(($,Z)=>r-Z.t0>Z.life?Z:r-$.t0>r-Z.t0?$:Z,te[0]),D=new X,Q=new X;function N(te,$,Z,ie,de=0){let re=Z?1+.6*de:.45,he=Z?.8:.4,Ae=T(A);Ae.t0=r,Ae.life=he,Ae.mesh.position.set(te,Gn-.01,$),Ae.mesh.visible=!0,Ae.u.uR0.value=Z?.08:.04,Ae.u.uR1.value=Z?.15*re:.08,Ae.u.uH.value=Z?o(.4,.52)*re:o(.22,.3),Ae.u.uSeed.value=n(),Ae.u.uC.value.set(te,Gn,$);let Se=T(s);Se.t0=r,Se.life=Z?3.2:2,Se.r=Z?.55*re:.3,Se.mesh.position.set(te,Gn+.004,$),Se.mesh.visible=!0,Se.u.uSeed.value=n(),Se.u.uC.value.set(te,Gn,$);let Be=Math.round(Z?o(22,34)*Math.min(re,1.4):o(8,12)),xe=Ae.u.uR1.value;for(let Te=0;Te<Be;Te++){let Me=o(0,Math.PI*2),se=o(55,80)*Math.PI/180,ce=Z?o(1.5,3):o(1.1,2.2);D.set(te+Math.cos(Me)*xe*.8,Gn+o(.02,.12),$+Math.sin(Me)*xe*.8),Q.set(Math.cos(Me)*Math.cos(se)*ce+ie.x*.15,Math.sin(se)*ce,Math.sin(Me)*Math.cos(se)*ce+ie.z*.15),S(D,Q,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let Te=0;Te<3;Te++){let Me=T(h);Me.t0=r+.05*Te,Me.life=o(1,1.5),Me.size=o(.35,.6)*re,Me.p.set(te+o(-.15,.15),Gn+o(.1,.25),$+o(-.15,.15)),Me.u.uOpacity.value=o(.05,.1)}if(R){let Te=k;k=(k+1)%4,R[Te].set(te,$,0,Z?1:.6),z[Te]=r}}let F=new Kt,_=new Kt,L=new je,P=new X(0,1,0),H=new X(0,0,1),G=new X,O=new X,U=new X;function J(te,$,Z=o(0,Math.PI*2)){let ie=l&&a.find(ve=>!ve.leap);if(!ie)return!1;let de=o(.5,.66),re=o(.4,.75),he=.55*de,Ae=re+he,Se=Math.sqrt(2*Ae/Ia),Be=2*Se,xe=Ia*Se,Te=o(1.7,2.6),Me=Te/Be,se=(xe-Math.sqrt(xe*xe-2*Ia*he))/Ia,ce=n()<.55?o(.6,1):o(0,.3);return ie.leap={t0:r,L:de,dur:Be,vy:xe,vh:Me,dir:new X(Math.cos(Z),0,Math.sin(Z)),x0:te,z0:$,depth:he,tOut:se,tIn:Be-se,roll:(n()<.5?-1:1)*(.15+.75*ce),slap:ce,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},ie.mesh.scale.setScalar(de),ie.mesh.visible=!0,!0}let q=[];function W(te){if(!l)return!1;let $=r,Z=o(0,Math.PI*2),ie=null;for(let de of te){let re=de===ie;ie=de,re||(Z=o(0,Math.PI*2)),q.push({at:$,x:de.x+(re?o(-1.6,1.6):0),z:de.z+(re?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),$+=re?o(.25,1.1):o(.4,2.2)}return!0}function V(te,$,Z){return Z.set(te.x0+te.dir.x*te.vh*$,Gn-te.depth+te.vy*$-.5*Ia*$*$,te.z0+te.dir.z*te.vh*$)}function ee(te,$){let Z=te.leap,ie=r-Z.t0,de=te.u;if(ie>Z.dur+.25){te.leap=null,te.mesh.visible=!1;return}V(Z,ie,te.mesh.position);let re=Math.max(0,ie-.05);O.set(Z.dir.x*Z.vh,Z.vy-Ia*re,Z.dir.z*Z.vh),L.lookAt(O,G,P),F.setFromRotationMatrix(L);let he=Math.min(1,Math.max(0,(ie-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));F.multiply(_.setFromAxisAngle(H,Z.roll*(he*he*(3-2*he)))),te.mesh.quaternion.copy(F);let Ae=ie-Z.tOut,Se=ie<Z.tOut?1:Math.exp(-Math.max(0,Ae)/.12);Z.phase+=$*(ie<Z.tOut?8:5)*6.2832,de.uPhase.value=Z.phase,de.uAmp.value=.1*Se+.012,de.uFlex.value=Z.kick*.5*(.15*oe(.55,.95,he)-.1*Math.exp(-Math.max(0,Ae)/.1)*(ie>Z.tOut?1:0)),Ae>0&&Ae<.22&&n()<Math.min(1,$*50)&&(te.mesh.localToWorld(U.set(0,0,-.42)),S(U,O.clone().multiplyScalar(.5).add(Q.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&ie>=Z.tOut&&(Z.crossed=1,V(Z,Z.tOut,D),N(D.x,D.z,!1,O)),Z.crossed===1&&ie>=Z.tIn&&(Z.crossed=2,V(Z,Z.tIn,D),N(D.x,D.z,!0,O,Z.slap))}function oe(te,$,Z){let ie=Math.min(1,Math.max(0,(Z-te)/($-te)));return ie*ie*(3-2*ie)}function ae(te){r+=te;for(let $=q.length-1;$>=0;$--)if(r>=q[$].at){let Z=q.splice($,1)[0];J(Z.x,Z.z,Z.a)}for(let $ of a)$.leap&&ee($,te);for(let $ of A){let Z=(r-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z)}for(let $ of s){let Z=(r-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.scale.setScalar(2*$.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let $ of h){let Z=(r-$.t0)/$.life;$.mesh.visible=Z>=0&&Z<=1,$.mesh.visible&&($.u.uAge.value=Z,$.mesh.position.copy($.p).y+=.12*Z*$.life,$.mesh.quaternion.copy(t.quaternion),$.mesh.scale.setScalar($.size*(.7+.6*Z)))}if(y.visible=r<C,i.uT.value=r,y.visible&&(i.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),R)for(let $=0;$<4;$++){let Z=r-z[$];Z>4.5?R[$].w=0:R[$].z=Z}}return{fish:f,fishes:a.map(te=>te.mesh),setModel:m,setRipples:M,start:J,school:W,update:ae,splash:N,parts:{crowns:A,foams:s,mists:h,drops:y},get active(){return q.length>0||a.some(te=>te.leap)},get ready(){return l}}}var{sin:Ca,cos:ys,PI:Sa,min:Hr,max:Nr,hypot:Mg,abs:W1}=Math,F0=2*Sa,Qg=(e,t,n)=>e+(t-e)*n;var bo=6,Ma=7,P1=[.9,1.02,1.08,1.04,.92,.66],Rg=.088,G1={full:[0,3,1,4,0,2,5,bo,bo,bo,bo,bo,Ma,Ma],light:[0,3,1,4,2,bo,bo,bo,Ma,Ma]},kg=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],Tg=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],Dg=(e,t)=>{let n=e.length-1,o=Hr(n-1e-6,Nr(0,t*n)),r=Math.floor(o),a=o-r,f=l=>e[Nr(0,Hr(n,l))];return[0,1].map(l=>{let m=f(r-1)[l],u=f(r)[l],A=f(r+1)[l],c=f(r+2)[l];return .5*(2*u+(A-m)*a+(2*m-5*u+4*A-c)*a*a+(3*u-m-3*A+c)*a*a*a)})};function zg(e,t,n){let o=Dg(t?Tg:kg,n),r=(l,m)=>Nr(0,1-W1(n-l)/m),a=Nr(0,Hr(1,(o[0]-.35)/.3)),f=1;return e===1&&(f+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(f+=a*(t?.022*ys(n*F0*11)+(e===2?0:.1*r(.5,.06)):.016*ys(n*F0*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(f-=t?.05:.03*r(.4,.2)),[o[0]*f,o[1]*f]}function _g(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(f,l,m,u,A)=>(f.pos.push(...l),f.nor.push(...m),f.part.push(...u),f.ink.push(...A),f.pos.length/3-1);e.forEach((f,l)=>{let m=l*7%10/10,u=(c,s)=>c.forEach(([d,h,g,v,I],E)=>{let x=c[Nr(0,E-1)],b=c[Hr(c.length-1,E+1)],w=-(b[1]-x[1])/(W1(b[0]-x[0])+1e-6);for(let p=0;p<s;p++){let i=p/s*F0,y=Mg(1,w),B=o(t,[h*ys(i),v+g*Ca(i),d],[ys(i)/y,Ca(i)/y,w/y],[l,0,m,f],I);if(E){let C=B-s,S=B-p+(p+1)%s;t.index.push(C,S-s,B,S-s,S,B)}}}),A=(c,s,d)=>c.forEach((h,g)=>{let v=o(t,[h[0]-s,h[1],h[2]],[0,1,0],[l,0,m,f],d);o(t,[h[0]+s,h[1]+s,h[2]],[0,1,0],[l,0,m,f],d),g&&t.index.push(v-2,v-1,v,v-1,v+1,v)});if(f<6){let c=Rg*P1[f],s=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][f],d=s.map(g=>g*.42),h=P1[f];u([[-.03,3e-4,3e-4,0,d],[-.0285,.0026,.0024,0,d],[-.024,.0033,.003,0,d],[-.0205,.0024,.0024,0,d],[-.016,.0044,.0044,4e-4,s],[-.008,.0054,.0052,6e-4,s],[-.001,.004,.004,0,s],[.004,.0032,.0031,0,d],[.014,.0036,.0034,-4e-4,d],[.026,.0026,.0025,-.0012,d],[.035,4e-4,4e-4,-.002,d]].map(([g,v,I,E,x])=>[g*h,v*h,I*h,E*h,x]),8);for(let g of[-1,1]){A([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(v=>v.map(I=>I*h)),42e-5*h,[.1,.075,.055]),A([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(v=>v.map(I=>I*h)),.0011*h,[.16,.1,.05]);for(let v of[-.016,-.009,-.003])A([[g*.003,-.003,v],[g*.009,-.004,v-.003],[g*.012,-.013,v-.001]].map(I=>I.map(E=>E*h)),4e-4*h,[.08,.06,.045])}for(let g of[-1,1])for(let v of[1,0]){let E=[.34,.72,1],x=v?5e-4:-.0085,b=o(t,[g*.0028*h,.0016,x*h],[0,1,0],[l,g*(1+v),0,f],[0,0,0]),w=E.map(p=>Array.from({length:27},(i,y)=>{let[B,C]=zg(f,v,y/26).map(R=>R*p),S=.055*Ca(Hr(1,B)*Sa)+(v?0:.01);return o(t,[g*(.0028*h+B*c),.0016+S*c,x*h-C*c],[-g*.16*ys(Hr(1,B)*Sa),1,0],[l,g*(1+v),p,f],[B,C,y/26])}));for(let p=0;p<26;p++){t.index.push(b,w[0][p],w[0][p+1]);for(let i of[0,1])t.index.push(w[i][p],w[i+1][p],w[i][p+1],w[i][p+1],w[i+1][p],w[i+1][p+1])}}}else if(f===bo){let c=[.016,.014,.013],s=[.62,.37,.03],d=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,c],[-.0172,.0034,.0032,-.001,c],[-.0135,.0043,.0042,-6e-4,c],[-.0112,.004,.004,0,s],[-.0085,.0068,.0066,8e-4,s],[-.0062,.0077,.0075,.001,c],[-.001,.0076,.0074,8e-4,c],[.0015,.0066,.0064,4e-4,s],[.004,.008,.0076,2e-4,s],[.0058,.0085,.0081,0,c],[.011,.0084,.0079,-8e-4,c],[.0128,.0078,.0074,-.0012,d],[.0168,.0052,.005,-.0024,d],[.019,4e-4,4e-4,-.0032,d]],10);for(let h of[-1,1]){A([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,c),[-.008,-.004,.001].forEach((g,v)=>A([[h*.0045,-.004,g],[h*.0085,-.0075,g+.001+.002*v],[h*.0075,-.0125,g+.003+.003*v]],v===2?.0013:7e-4,v===2?[.42,.22,.02]:c));for(let g of[0,1])r(l,h,g,g?.0125:.0185,g?.0052:.0068,[h*.0052,.0062,g?-.001:-.004],f,.28)}}else{let c=[.1,.3,.06],s=[.02,.2,.52],d=[.012,.022,.03],h=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,d],[-.0215,.0046,.0048,2e-4,c],[-.014,.0062,.0068,8e-4,c],[-.007,.0052,.0056,4e-4,c],[-.003,.0034,.0034,0,d]];for(let v=0;v<=18;v++){let I=v/18;g.push([I*.078,Qg(.0032,.0021,I**.6)*(1+.22*Nr(0,I-.8)*5),.0024,-.0016*Ca(I*Sa*.9)-.004*I*I,v%2?s:v%4?[.016,.11,.3]:d])}g.push([.08,3e-4,3e-4,-.004,d]),u(g,8);for(let v of[-1,1]){A([[v*.001,-.004,.078],[v*.0026,-.0042,.0865]],9e-4,d);for(let I of[0,1])r(l,v,I,.064,I?.0185:.015,[v*.003,.0062,I?-.005:-.015],f,I?-.1:.1)}}});function r(f,l,m,u,A,c,s,d){let h=s===bo?7:12,g=-1;for(let v=0;v<=h;v++){let I=v/h,E=A*(s===bo?Ca(Sa*(.08+.88*I))**.7:Hr(1,.22+3.2*I)**.7*(1-Nr(0,(I-.72)/.28)**2.2)**.5*(m?1-.25*I:.78+.22*I)),x=-d*u*I,b=[.38,-.62].map(w=>o(n,[c[0]+l*I*u,c[1]+.04*u*Ca(I*Sa),c[2]+x-w*E],[0,1,0],[f,l*(1+m),I,s],[I*u,w*E,w>0?0:1]));g>=0&&n.index.push(g,g+1,b[0],g+1,b[1],b[0]),g=b[0]}}let a=f=>{let l=new et;for(let[m,u,A]of[["position",3,f.pos],["normal",3,f.nor],["part",4,f.part],["ink",3,f.ink]])l.setAttribute(m,new Ye(A,u));return l.setIndex(f.index),l.boundingSphere=new Yt(new X,1e4),l};return{solid:a(t),clear:a(n)}}var Lg=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,O1=`const vec3 SUN = vec3(.840, .242, .485);
vec3 daylight(vec3 n, float thin) { float d = dot(n, SUN); return vec3(1.02, .88, .68) * (max(d, 0.) * .85 + thin * max(-d, 0.) * .62 + .10) + vec3(.34, .42, .50) * (.62 + .38 * n.y); }`,Fg=`float wpSpot(vec2 q, vec2 at, vec2 r, float px) { float d = length((q - at) / r); return 1. - smoothstep(1. - px / r.x, 1. + px / r.x, d); }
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
}`,Hg=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${O1}
${Fg}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),Ng=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${O1}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function U1({scene:e,phone:t=!1}){let n=t?G1.light:G1.full,o=n.length,r=Array.from({length:o},()=>new wt),a=Array.from({length:o},()=>new wt),f={value:0},{solid:l,clear:m}=_g(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:f},A=(g,v,I)=>{let E=new Ce(g,new kt({uniforms:u,vertexShader:Lg(o),fragmentShader:v,side:ot,fog:!1,...I}));return E.frustumCulled=!1,E.visible=!1,E.matrixAutoUpdate=!1,e.add(E),E},c=A(l,Hg,{}),s=A(m,Ng,{transparent:!0,depthWrite:!1});c.name="insects",s.name="insect_wings",s.renderOrder=3;let d=g=>n.flatMap((v,I)=>(g==="butterfly"?v<6:v===g)?[I]:[]);function h(g,v,I,E,x,b,w,p,i=1){r[g].set(v,I,E,x),a[g].set(b,w,p,i)}return{mesh:c,wings:s,roll:n,of:d,pose:h,at:r,how:a,clock:f,held:!1,away:g=>{a[g].w=0},show(){c.visible=a.some(g=>g.w>0),s.visible=n.some((g,v)=>g>=bo&&a[v].w>0)}}}var Pg=e=>Math.min(1,Math.max(0,e));function Uo(e){let t=Pg(e);return t*t*(3-2*t)}function q1(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let f=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,m=Math.floor(f),u=Math.floor(l),A=e.N;if(m<2||m>=A-3||u<2||u>=A-3)return n;let c=f-m,s=l-u,d=0;for(let g=0,v=m-2+A*(u-2);g<6;g++,v+=A){let I=g===0?1-s:g===1?4-3*s:g===2?6-2*s:g===3?4+2*s:g===4?1+3*s:s,E=e.h;d+=I*((1-c)*E[v]+(4-3*c)*E[v+1]+(6-2*c)*E[v+2]+(4+2*c)*E[v+3]+(1+3*c)*E[v+4]+c*E[v+5])}let h=d/256-n;return n+Math.max(-.011,Math.min(.011,h))*Uo((.054-a)/.035)*Uo((a+.05)/.031)*Uo((.036-Math.abs(h))/.02)}function qi(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-Uo((n-1.16)/1.81)*(1-.68*Uo((o-.22)/.69))}function V1(e,t){let n=Uo((t-13.55)/1.67),o=10.6-.29*Uo((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function K1(e,t){return Math.max(11.85-t,t-15.66,V1(e,t))}function Gg(e,t){let n=e<10.45?1.7:4.4,o=Uo((t-12.2)/.9);return V1(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*Uo((t-14.05)/1.05)}function Y1(e,t){return Uo((t-11.65)/1.3)*Uo((15.7-t)/.45)*(1-Uo(Gg(e,t)/.31))}function j1(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var ut={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},H0=`
const vec2 pierCentre=vec2(${ut.centre}), pierAxis=vec2(${ut.axis});
vec2 pierFrame(vec2 p){
  return vec2(dot(pierAxis,p),dot(vec2(-pierAxis.y,pierAxis.x),p));
}
vec2 pierFoot(vec2 q){
  float pair=step(1.26,abs(q.x));
  return vec2(abs(q.x)-${ut.end[0]}*pair,abs(q.y)-mix(${ut.middle},${ut.end[1]},pair));
}
float mooringFoot(vec2 q){
  return length((q-vec2(${ut.mooring}))*.76);
}
`,N0=H0+`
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
`,J1=`
${N0}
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
`;var{sin:Do,cos:gr,PI:G0,min:Wg,max:Og,abs:W0,hypot:X1,sqrt:Z1}=Math,Qa=2*G0,Ug=(e,t,n)=>e+(t-e)*n,Vi=[36,52],En=.02,O0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],qg=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],Vg=(e,t)=>{let n=e-ut.centre[0],o=t-ut.centre[1];return W0(n*ut.axis[0]+o*ut.axis[1])<5.5&&W0(o*ut.axis[0]-n*ut.axis[1])<2.4},$1=[-.72,-.17];function eu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of O0){let a=[];for(let f=0;f<9e3&&a.length<r.pads;f++){let l=n()*Qa,m=r.r*Z1(n()),u=r.at[0]+gr(l)*m*1.25,A=r.at[1]+Do(l)*m,c=n()*Qa,s=n(),d=e(u,A);if(d==null||d<$1[0]||d>$1[1]||qg.some(([g,v,I])=>X1(u-g,A-v)<I)||Vg(u,A))continue;let h=.085+.085*s**1.3;a.some(g=>X1(g[0]-u,g[2]-A)<.98*(g[3]+h))||a.push([u,d,A,h,c,s])}o.push(...a)}return{pads:o}}function tu(e,{level:t,time:n},o=!1){let r=eu(e).pads,a=[],f=[],l=[],m=[],u=o?16:22,A=(g,v,I)=>(a.push(...g),f.push(v[0],v[1]),l.push(...I),a.length/3-1);for(let[g,,v,I,E,x]of r){let b=x>.82?.02:.004,w=[0,.5,.86,1],p=a.length/3;w.forEach((i,y)=>{for(let B=0;B<=u;B++){let C=E+.2+(Qa-.4)*B/u,S=1+.03*Do(C*5+x*30)+.02*Do(C*9),R=I*i*(y?S:0),k=y?1:0;A([g+gr(C)*R*k,En+.007+b*i**4*(1+.5*Do(C*3+x*9))+.0025*i*i*Do(C*4+x*20),v+Do(C)*R*k],[g,v],[x*.9,(C-E)/Qa,i])}});for(let i=0;i<w.length-1;i++)for(let y=0;y<u;y++){let B=p+i*(u+1)+y;i&&m.push(B,B+1,B+u+1),m.push(B+1,B+u+2,B+u+1)}}let c=r.filter((g,v)=>v%4===1&&g[5]<.8);c.forEach(([g,,v,I,E,x],b)=>{let w=E+3,p=g+gr(w)*I*1.05,i=v+Do(w)*I*1.05,y=.07+.02*(x*7.3%1),B=b%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,R,k,z,M],T)=>{for(let D=0;D<S;D++){let Q=E+(D+T*.37)/S*Qa,N=y*R,F=Ug(1.35,k,B),_=gr(Q),L=Do(Q),P=a.length/3;for(let H=0;H<=3;H++)for(let G=-1;G<=1;G++){let O=H/3,U=z/.024*.3*y*Do(G0*Wg(1,.12+O*.8))**.8*(H===3?.1:1)*G,J=N*Do(F)*O+N*.22*O*O-N*.16*(1-W0(G))*Do(G0*O);A([p+_*(N*gr(F)*O+.006)-L*U,En+.012+.004*T+J,i+L*(N*gr(F)*O+.006)+_*U],[g,v],[M+x*.9,G,O])}for(let H=0;H<3;H++)for(let G=0;G<2;G++){let O=P+H*3+G;m.push(O,O+1,O+3,O+1,O+4,O+3)}}}),B===1)for(let S=0;S<14;S++){let R=S*2.4,k=.004+.016*Z1(S/14),z=gr(R),M=Do(R),T=En+.03+.014*(1-S/20),D=a.length/3;A([p+z*k*.5-M*.002,En+.018,i+M*k*.5+z*.002],[g,v],[3,0,0]),A([p+z*k*.5+M*.002,En+.018,i+M*k*.5-z*.002],[g,v],[3,0,0]),A([p+z*k*1.3,T,i+M*k*1.3],[g,v],[3,0,1]),m.push(D,D+1,D+2)}});let s=new et;s.setAttribute("position",new Ye(a,3)),s.setAttribute("floats",new Ye(f,2)),s.setAttribute("made",new Ye(l,3)),s.setIndex(m),s.computeVertexNormals();{let g=s.attributes.normal;for(let v=0;v<g.count;v++)g.getY(v)<0&&g.setXYZ(v,-g.getX(v),-g.getY(v),-g.getZ(v))}let d=new Et({side:ot});d.name="water_lilies",d.customProgramCacheKey=()=>"water-lilies",d.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${En.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(En-.05).toFixed(3)}, floats.y), smoothstep(${Vi[0].toFixed(1)}, ${Vi[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",Kg)};let h=new Ce(s,d);return h.name="water_lilies",h.userData.pads=r.length,h.userData.flowers=c.length,s.computeBoundingSphere(),h}var P0={toward:[-.866,-.5],run:1.02};function ou(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],f=[];for(let[A,,c,s,d]of eu(e).pads){let h=Og(.03,En-e(A,c)),g=h*P0.run;for(let[v,I,E,x,b,w]of[[-.012,-.008,1.02,1.2,0,.34],[P0.toward[0]*g,P0.toward[1]*g,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let p=r.length/3,i=A+v,y=c+I,B=(C,S,R)=>{r.push(i+gr(S)*s*C,En+.0035,y+Do(S)*s*C),a.push(b,R)};B(0,0,w);for(let[C,S]of[[E*.82,w],[E*x,0]])for(let R=0;R<o;R++)B(C,d+R/o*Qa,S);for(let C=0;C<o;C++){let S=p+1+C,R=p+1+(C+1)%o;f.push(p,R,S,S,R,S+o,R,R+o,S+o)}}}let l=new et;l.setAttribute("position",new Ye(r,3)),l.setAttribute("shade",new Ye(a,2)),l.setIndex(f),l.computeBoundingSphere();let m=new kt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:ot,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${En.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(Vi[0]*.7).toFixed(1)}, ${Vi[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Ce(l,m);return u.name="lily_shade",u.renderOrder=2,u}var Kg=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var ws=.02,U0=new X(14,0,0),Ra={c:new X(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function nu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ka=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function Yg(e,t={},{side:n=ot,blending:o=qf}={}){return new kt({uniforms:{uColor:{value:new lt},uColor2:{value:new lt},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function ru({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:f=Math.random()*1e9|0}){let l=nu(f),m=(K,j)=>K+(j-K)*l(),u=0,A=new X,c=new X;function s(K,j,ne=.7){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let ue=Math.atan2(A.x,A.z)+(l()-.5)*ne,le=m(K,j);return new X(t.position.x+Math.sin(ue)*le,0,t.position.z+Math.cos(ue)*le)}let d=U1({scene:e,phone:r}),h=d.of("butterfly").map(K=>({id:K,ph:l()*10,pos:new X,vel:new X,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],v={x0:-14,x1:38,z0:-20,z1:18},I=()=>!1;function E(K,j,ne){for(let ue=0;ue<30;ue++){let le=K?new X(K.x+m(-ne,ne),0,K.z+m(-ne,ne)):new X(m(v.x0,v.x1),0,m(v.z0,v.z1));if(!(K&&Math.hypot(le.x-K.x,le.z-K.z)<j)&&n(le.x,le.z)>.25&&!I(le.x,le.z))return le}return null}let x=!1,b=!1,w=m(15,35);function p(K){let j=h[0],ne=K?new X(K.x,0,K.z):E(s(5,8,.3),0,1.5);return ne?(j.pos.set(ne.x,n(ne.x,ne.z)+j.h,ne.z),j.goal=E(ne,1,3),b=!0,!0):!1}let i=(K,j)=>(K[0]-j[0])**2+(K[1]-j[1])**2+(K[2]-j[2])**2;function y(K,j){let ne=g.filter(ue=>ue[3]>1&&!h.some(le=>le!==K&&le.perch&&i(le.perch,ue)<.06));return ne.length?(K.perch=j||ne[Math.floor(l()*ne.length)],K.sat=0,K.stay=m(9,26),!0):!1}function B(K,j,ne,ue){let le=K.perch,Qe=c.set(le[0]-K.pos.x,0,le[2]-K.pos.z),Ie=Qe.length(),We=le[1]+.012;if(K.sat){K.sat+=j,K.pos.lerp(c.set(le[0],We,le[2]),Math.min(1,j*5));let at=.16+1.3*ka(-.1,.75,Math.sin(ne*.55)+.35*Math.sin(ne*1.9));K.open+=(at-K.open)*Math.min(1,j*3.2),(K.sat>K.stay||t.position.distanceToSquared(K.pos)<.12)&&(K.perch=null,K.rest=0,K.goal=E(K.pos,2,6)||E()||K.goal,K.vel.set(0,0,.6))}else{let at=Math.min(1.1,.25+Ie*.9),xt=Math.atan2(Qe.z,Qe.x)+Math.min(1,Ie)*(.8*Math.sin(ne*.9)+.5*Math.sin(ne*2.3));K.vel.lerp(c.set(Math.cos(xt)*at,0,Math.sin(xt)*at),Math.min(1,j*4)),Ie<.25?(K.pos.x+=(le[0]-K.pos.x)*Math.min(1,j*3.5),K.pos.z+=(le[2]-K.pos.z)*Math.min(1,j*3.5)):K.pos.addScaledVector(K.vel,j);let rt=We+Math.min(.7,Ie*.6)+.06*Math.sin(ne*3.1)*Math.min(1,Ie);K.pos.y+=(rt-K.pos.y)*Math.min(1,j*3),K.vel.lengthSq()>1e-4&&Ie>.12&&(K.yaw=Math.atan2(-K.vel.x,-K.vel.z)),K.open=.22+1.02*(.5+.5*Math.sin(ne*24)),Ie<.02&&Math.abs(We-K.pos.y)<.02&&(K.sat=.001)}d.pose(K.id,K.pos.x,K.pos.y,K.pos.z,K.yaw,.03*Math.sin(ne*1.3),K.sat?.22:.1,K.open,ue)}let C=d.of(bo).map(K=>({id:K,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function S(K){let j=K.to||g[Math.floor(l()*g.length)],ne=null;for(let ue=0;ue<14;ue++){let le=g[Math.floor(l()*g.length)],Qe=i(le,j);Qe>.004&&!C.some(Ie=>Ie.to===le)&&(!ne||Qe<i(ne,j)&&l()<.85)&&(ne=le)}K.from=j,K.to=ne||j,K.t0=u,K.fly=.7+Math.sqrt(i(K.from,K.to))/.85,K.hold=m(1.2,5)}function R(){if(!g.length||o&&!k){C.forEach(K=>d.away(K.id));return}for(let K of C){(!K.to||u-K.t0>K.fly+K.hold)&&S(K);let j=Math.min(1,(u-K.t0)/K.fly),ne=ka(0,1,j),ue=Math.sin(j*Math.PI),le=u*1.7+K.ph,Qe=[0,1,2].map(at=>K.to[at]-K.from[at]),Ie=j>=1,We=Ie?.9*Math.sin(le*.8):0;if(j<.85&&Qe[0]*Qe[0]+Qe[2]*Qe[2]>1e-4){let at=Math.atan2(-Qe[0],-Qe[2]);K.yaw+=Math.atan2(Math.sin(at-K.yaw),Math.cos(at-K.yaw))*.12}d.pose(K.id,K.from[0]+Qe[0]*ne+.05*ue*Math.sin(le*3.1),K.from[1]+Qe[1]*ne+.012+ue*(.07+.05*Math.sin(le*2.3)),K.from[2]+Qe[2]*ne+.05*ue*Math.cos(le*2.7),K.yaw+We,.1*ue*Math.sin(le*3.1),Ie?.35+.08*Math.sin(le*4):-.12,Ie?0:1)}}let k=!1;function z(K){if(x||(x=!0,h.forEach(j=>{let ne=E();ne&&(j.pos.set(ne.x,n(ne.x,ne.z)+.85,ne.z),j.goal=E(ne,2,8))})),o&&!b){h.forEach(j=>d.away(j.id));return}if(!o&&u>=w){let j=h[Math.floor(l()*h.length)],ne=E(s(4,9,.5),0,1.5);ne&&(j.goal=ne),w=u+m(30,70)}h.forEach((j,ne)=>{if(!j.goal)return;let ue=u+j.ph,le=!o||j===h[0]||j.stay>1e5?1:0;if(j.perch){B(j,K,ue,le);return}let Qe=c.set(j.goal.x-j.pos.x,0,j.goal.z-j.pos.z),Ie=Qe.length();if(Ie<.6&&(j.rest+=K,j.rest>m(.5,3))){if(g.length&&l()<.3&&y(j))return;j.goal=l()<.75?E(j.pos,2,7)||j.goal:E()||j.goal,j.rest=0}let We=Math.atan2(Qe.z,Qe.x)+1.1*Math.sin(ue*.9)+.6*Math.sin(ue*2.3+ne),at=(Ie<.6?.35:1.1)*(.75+.35*Math.sin(ue*3.1));if(j.vel.lerp(new X(Math.cos(We)*at,0,Math.sin(We)*at),Math.min(1,K*3)),I(j.pos.x,j.pos.z)){let Wt=E();Wt&&(j.pos.set(Wt.x,n(Wt.x,Wt.z)+j.h,Wt.z),j.goal=E(Wt,2,8)||Wt)}else I(j.pos.x+j.vel.x*K,j.pos.z+j.vel.z*K)?(j.vel.multiplyScalar(-.6),j.goal=E(j.pos,2,7)||E()||j.goal):j.pos.addScaledVector(j.vel,K);I(j.goal.x,j.goal.z)&&(j.goal=E(j.pos,2,7)||E()||j.goal);let xt=Math.sin(ue*24)*(Math.sin(ue*.7+ne)>-.55?1:.12),rt=n(j.pos.x,j.pos.z);!(rt>.1)&&j.goal&&(j.goal=E(j.pos,0,4)||E()),j.pos.y+=(Math.max(rt,.02)+j.h+.3*Math.sin(ue*.8+ne)+.08*xt-j.pos.y)*Math.min(1,K*4),j.vel.lengthSq()>1e-6&&(j.yaw=Math.atan2(-j.vel.x,-j.vel.z)),j.open=.22+1.02*(.5+.5*xt),d.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.15*Math.sin(ue*1.7),.12,j.open,le)})}let M=d.of(Ma).map(K=>({id:K,pos:new X,yaw:0,from:new X,to:new X,t0:0,hold:0})),T=null,D=m(8,18);function Q(){t.getWorldDirection(A);let K=O0.filter(({at:[j,ne]})=>{let ue=j-t.position.x,le=ne-t.position.z,Qe=Math.hypot(ue,le);return Qe>2&&Qe<24&&(ue*A.x+le*A.z)/Qe>.3});if(K.length){let{at:[j,ne]}=K[Math.floor(l()*K.length)];return new X(j,ws,ne)}for(let j=0;j<24;j++){let ne=s(3,16,1.1),ue=n(ne.x,ne.z);if(ue>-.25&&ue<.18)return ne.y=Math.max(ue,ws),ne}return null}function N(K){let j=K||Q();if(!j)return!1;let ne=l()<.6?1:2;return T={t0:u,dur:m(26,48),c:j,n:ne},M.forEach((ue,le)=>{ue.from.set(j.x+m(-1,1),j.y+m(.9,1.4),j.z+m(-1,1)),ue.to.copy(ue.from),ue.t0=u,ue.hold=m(.6,2),ue.pos.copy(ue.from),le>=ne&&d.away(ue.id)}),!0}function F(){if(!T){!o&&u>=D&&!N()&&(D=u+10);return}let K=u-T.t0;if(K>T.dur){T=null,M.forEach(j=>d.away(j.id)),D=u+m(14,40);return}M.forEach((j,ne)=>{if(ne>=T.n)return;let ue=(u-j.t0)/.45;if(ue>=1&&u-j.t0>.45+j.hold){j.from.copy(j.pos);let We=T.c;j.to.set(We.x+m(-2.2,2.2),0,We.z+m(-2.2,2.2)),j.to.y=Math.max(n(j.to.x,j.to.z),ws)+m(.85,1.5),K>T.dur-2&&(j.to.y+=6),j.t0=u,j.hold=m(.5,2.2)}let le=ka(0,1,Math.min(1,ue));j.pos.lerpVectors(j.from,j.to,le),j.pos.y+=.02*Math.sin(u*7+ne);let Qe=j.to.clone().sub(j.from);if(Qe.lengthSq()>1e-6){let We=Math.atan2(-Qe.x,-Qe.z);j.yaw+=Math.atan2(Math.sin(We-j.yaw),Math.cos(We-j.yaw))*.2}let Ie=ue>0&&ue<1?Math.sin(ue*Math.PI):0;d.pose(j.id,j.pos.x,j.pos.y,j.pos.z,j.yaw,.12*Math.sin(u*2.1+ne)*(1-Ie),-.3*Ie,1,Math.max(0,Math.min(1,K/.8,(T.dur-K)/.8)))})}let _=N1({scene:e,camera:t,rand:l}),L=m(4,7),P=new no,H=new je,G=new X(10,ws+.4,0),O=(K,j)=>{let ne=n(K,j);return ne===0||ne<-.2},U=[0,1,2,3,4,5,6,7].map(K=>[7*Math.cos(K*Math.PI/4),7*Math.sin(K*Math.PI/4)]),J=[10.75,15.08],q=K=>O(K.x,K.z)&&Math.hypot(K.x-J[0],K.z-J[1])>20&&U.every(([j,ne])=>n(K.x+j,K.z+ne)<.05),W=K=>[0,1,2,3,4,5,6,7].some(j=>{let ne=j*Math.PI/4;return[11,16,21].some(ue=>n(K.x+Math.cos(ne)*ue,K.z+Math.sin(ne)*ue)>.05)});function V(){for(let K=0;K<80;K++){let j=new X(m(-40,62),ws+.4,m(-38,48)),ne=j.distanceTo(t.position);if(P.containsPoint(j)&&ne>8&&ne<G.distanceTo(t.position)+4&&q(j)&&W(j))return j}for(let K=0;K<24;K++){let j=s(12,40,.8);if(q(j))return j}return null}function ee(K){t.updateMatrixWorld(),H.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),P.setFromProjectionMatrix(H);let j=K||V();if(!j)return!1;let ne=l()<.35?1:l()<.55?2:3,ue=[j];for(let le=1;le<ne;le++)ue.push(l()<.45?ue[le-1]:V()||ue[le-1]);return _.school(ue)}let oe=!1;function ae(K){if(oe=K,K)for(let j of[..._.fishes,...Object.values(_.parts).flat().map(ne=>ne.mesh)])j&&(j.visible=!1)}function te(K){oe||(_.update(K),!_.active&&!o&&u>=L&&(L=u+(ee()?m(12,22):2)))}let $=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let K=Yg($),j=new Ce(new vn(.13,.21),K);return j.visible=!1,e.add(j),{l:j,m:K,st:null}}),ie=m(4,10);function de(K){let j=Z.find(Qe=>!Qe.st);if(!j)return;let ne=m(0,Math.PI*2),ue=Ra.r*Math.sqrt(l()),le=K||new X(Ra.c.x+Math.cos(ne)*ue,m(Ra.y0,Ra.y1),Ra.c.z+Math.sin(ne)*ue);j.st={t0:u,p0:le.clone(),fall:m(.55,.85),sway:m(.25,.5),per:m(1.3,2.2),ph:m(0,6),spin:m(2,5),drift:new ke(m(.15,.45),m(-.15,.15)),landed:-1},j.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),j.l.visible=!0,j.l.position.copy(le)}function re(){!o&&u>=ie&&(t.position.distanceTo(Ra.c)<70&&de(),ie=u+m(6,16)),Z.forEach(K=>{let j=K.st;if(!j)return;let ne=u-j.t0;if(j.landed<0){let ue=j.p0.y-j.fall*ne,le=j.p0.x+j.drift.x*ne+j.sway*Math.sin(ne*6.283/j.per+j.ph),Qe=j.p0.z+j.drift.y*ne+j.sway*.6*Math.cos(ne*6.283/j.per+j.ph),Ie=n(le,Qe)+.03;K.l.position.set(le,Math.max(ue,Ie),Qe),K.l.rotation.set(ne*j.spin,ne*j.spin*.7+j.ph,.9*Math.sin(ne*6.283/j.per+j.ph)),ue<=Ie&&(j.landed=u,K.l.rotation.set(-Math.PI/2+m(-.3,.3),0,m(0,6)))}else{let ue=(u-j.landed)/6;K.m.uniforms.uAlpha.value=1-ka(.5,1,ue),ue>1&&(K.st=null,K.l.visible=!1,K.m.uniforms.uAlpha.value=1)}})}let he=1.45;function Ae(){let K=[],j=[],ne=[],ue=[],le=[],Qe=$e=>new lt($e),Ie=Qe("#f3f4f2"),We=Qe("#a4adb5"),at=Qe("#e9bd3c"),xt=Qe("#1c1c1c");function rt($e,Qt,oo,Nt){return K.push($e[0],$e[1],$e[2]),j.push(Qt.r,Qt.g,Qt.b),ne.push(oo),ue.push(Nt[0],Nt[1],Nt[2]),K.length/3-1}function Jo($e,Qt,oo,Nt,Lt,hn,Mo=12,mn=10,aa=0){let ui=K.length/3;for(let pn=0;pn<=mn;pn++){let it=pn/mn*Math.PI,mo=Math.cos(it),fr=Math.sin(it);for(let sa=0;sa<=Mo;sa++){let cs=sa/Mo*Math.PI*2,ia=fr*Math.cos(cs),$o=fr*Math.sin(cs),_2=typeof hn=="function"?hn(ia,$o,mo):hn,Gf=1-aa*Math.max(0,-mo);rt([ia*Nt*Gf,Qt+$o*Lt*Gf,$e+mo*oo],_2,-9,[ia/Nt,$o/Lt,mo/oo].map((L2,ey,F2)=>L2/Math.hypot(...F2)))}}for(let pn=0;pn<mn;pn++)for(let it=0;it<Mo;it++){let mo=ui+pn*(Mo+1)+it,fr=mo+Mo+1;le.push(mo,fr,mo+1,mo+1,fr,fr+1)}}Jo(0,0,.26,.062,.06,($e,Qt)=>Qt>.35&&Math.abs($e)<.85?We:Ie,12,10,.45),Jo(.265,.04,.06,.042,.045,($e,Qt,oo)=>oo>.2&&Qt>.25&&Math.abs($e)>.55&&Math.abs($e)<.85?xt:Ie,8,6),Jo(.345,.03,.05,.012,.016,at,6,5);{let $e=K.length/3,Qt=[0,1,0];rt([0,.012,-.18],Ie,-9,Qt),rt([-.065,.006,-.33],Ie,-9,Qt),rt([.065,.006,-.33],Ie,-9,Qt),rt([0,.006,-.315],Ie,-9,Qt),le.push($e,$e+1,$e+3,$e,$e+3,$e+2)}let Wt=he/2,Eo=.36,is=$e=>$e<Eo?.06+.04*$e/Eo:.1-.62*($e-Eo),Ai=$e=>$e<Eo?-.12+.005*$e/Eo:-.115-.3*($e-Eo);for(let $e of[1,-1]){let Qt=K.length/3,oo=14;for(let Nt=0;Nt<=oo;Nt++){let Lt=.05+(Wt-.05)*Nt/oo,hn=is(Lt),Mo=Ai(Lt),mn=Math.max(0,(Lt-(Wt-.16))/.16),aa=Mo+(hn-Mo)*Math.pow(mn,1.5)*.92;rt([$e*Lt,.03,hn],Ie,$e*Lt,[0,1,0]),rt([$e*Lt,.03,aa],Ie,$e*Lt,[0,1,0])}for(let Nt=0;Nt<oo;Nt++){let Lt=Qt+2*Nt;le.push(Lt,Lt+1,Lt+2,Lt+1,Lt+3,Lt+2)}}for(let $e=0;$e<le.length;$e+=3){let[Qt,oo,Nt]=[le[$e],le[$e+1],le[$e+2]];if(ne[Qt]===-9)continue;let Lt=K[oo*3]-K[Qt*3],hn=K[oo*3+2]-K[Qt*3+2],Mo=K[Nt*3]-K[Qt*3],mn=K[Nt*3+2]-K[Qt*3+2];hn*Mo-Lt*mn<0&&(le[$e+1]=Nt,le[$e+2]=oo)}let Xo=new et;return Xo.setAttribute("position",new Ye(K,3)),Xo.setAttribute("color",new Ye(j,3)),Xo.setAttribute("span",new Ye(ne,1)),Xo.setAttribute("normal",new Ye(ue,3)),Xo.setIndex(le),Xo.boundingSphere=new Yt(new X,1),Xo}let Se=`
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
        vWing = 1.; vSpan = s / ${(he/2).toFixed(3)};
        float zl = s < WRIST ? 0.06 + 0.04 * s / WRIST : 0.10 - 0.62 * (s - WRIST);
        float zt = s < WRIST ? -0.12 + 0.005 * s / WRIST : -0.115 - 0.30 * (s - WRIST);
        vChord = clamp((zl - p.z) / max(zl - zt, 0.01), 0., 1.);
      }
      vN = normalize(mat3(modelMatrix) * n);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }`,Be=`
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
    }`,xe=Ae(),Te=5,Me=new kt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new X(.84,.24,.485).normalize()}},vertexShader:Se,fragmentShader:Be,side:ot,fog:!1}),se=new Ot;se.visible=!1,e.add(se);let ce=Array.from({length:Te},()=>{let K=Me.clone(),j=new Ce(xe,K);return j.frustumCulled=!1,se.add(j),{g:j,m:K,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),ve=null,De=m(6,12),_e=new X,Pe=new X,ye=new X,qe=new X,be=new X,Le=new X,Y=new je,pe=new X(0,1,0),Ee=new Kt,Ge=new X(0,0,1);function Re(){t.getWorldDirection(A),A.y=0,A.lengthSq()<1e-6&&A.set(0,0,-1),A.normalize();let K=U0.clone().sub(t.position).setY(0);K.lengthSq()<1&&K.copy(A),K.normalize();let j=new X(-K.z,0,K.x),ne=U0.clone().addScaledVector(K,m(80,110)).addScaledVector(j,m(-5,15)).setY(0),ue=l()<.35,le=U0.clone().addScaledVector(j,ue?m(2,16):m(24,34)).addScaledVector(K,m(-8,8)).setY(0),Qe=2+Math.floor(l()*(Te-2)),Ie=ne.distanceTo(le),We=j.clone().multiplyScalar(.12).addScaledVector(K,-1).normalize(),at=m(3.4,4.4),xt=m(5,9);ve={t0:u,n:Qe,from:ne,mid:le,L1:Ie,on:We,speed:at,hold:xt,h0:m(12,16),h1:m(9,13),dur:xt+3+(Ie+60)/at},ce.forEach((rt,Jo)=>{rt.g.visible=Jo<Qe,rt.r=m(5,10),rt.w=(l()<.75?1:-1)*m(6.5,8.5)/rt.r,rt.ph=m(0,6.28),rt.y=m(-2,2),rt.bout=u+m(0,6),rt.boutLen=m(1.6,3.2),rt.off=[m(-6,6),m(-6,6)]}),se.visible=!0}function ft(K,j,ne){let ue=j-ve.hold,le=.3*j+(ue<=0?0:ue<6?ve.speed*ue*ue/12:ve.speed*(ue-3)),Qe=le<ve.L1?ve.from.clone().lerp(ve.mid,le/ve.L1):ve.mid.clone().addScaledVector(ve.on,le-ve.L1),Ie=Math.min(1,le/ve.L1),We=ve.h0+(ve.h1-ve.h0)*Ie*Ie*(3-2*Ie),at=K.ph+K.w*j;return ne.set(Qe.x+K.off[0]+K.r*Math.cos(at),We+K.y+.8*Math.sin(j*.4+K.ph),Qe.z+K.off[1]+K.r*Math.sin(at))}function nt(){if(!ve)if(!o&&u>=De)Re();else return;let K=u-ve.t0;if(K>ve.dur){ve=null,se.visible=!1,De=u+m(25,50);return}for(let j=0;j<ve.n;j++){let ne=ce[j];ft(ne,K,ne.g.position),ft(ne,K-.1,_e),ft(ne,K+.1,Pe),Le.subVectors(Pe,_e).multiplyScalar(5),ye.copy(Pe).add(_e).addScaledVector(ne.g.position,-2).multiplyScalar(100),Y.lookAt(Le,be,pe),ne.g.quaternion.setFromRotationMatrix(Y),qe.setFromMatrixColumn(Y,0),ne.g.quaternion.multiply(Ee.setFromAxisAngle(Ge,-Math.atan2(ye.dot(qe),9.8))),ne.g.scale.setScalar(Math.min(1.5,Math.max(1,ne.g.position.distanceTo(t.position)/90))),u>ne.bout+ne.boutLen&&(ne.bout=u+m(3,9),ne.boutLen=m(1.4,3));let ue=ka(ne.bout,ne.bout+.3,u)*(1-ka(ne.bout+ne.boutLen-.3,ne.bout+ne.boutLen,u)),le=(u-ne.bout)*2.6*6.283+ne.flapPh,Qe=Math.sin(le);ne.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+j)+ue*.48*Qe,ne.m.uniforms.uHand.value=-.22+ue*(.3*Math.sin(le-.7)-.05)}}for(let K of[d.mesh,d.wings])K.userData.soon=!0;function It(K){_.setRipples(K)}let At=null,st=!1;function Mt(){let K=t.position,j=(!o||st)&&!oe&&K.x>6&&K.x<39&&K.y<9&&Math.abs(K.z)<18;if(!At&&j){let ne=nu(361),ue=[];for(let Qe=0;Qe<(r?44:92);Qe++){let Ie=12+17*ne(),We=15*ne()-8,at=n(Ie,We);at>.2&&ue.push(Ie,at+.33,We)}if(!ue.length)return;let le=new et;le.setAttribute("position",new Ye(ue,3)),le.computeBoundingSphere(),le.boundingSphere.radius+=2.5,At=new wA(le,new kt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),At.name="meadow_seeds",e.add(At)}At&&(At.visible=j,At.material.uniforms.seconds.value=u)}function Ht(K){d.held||(d.clock.value=u%512,z(K),R(),F(),d.show())}function to(K){o||(u+=K),Mt(),Ht(K),te(o?0:K),re(),nt()}function fe(K,j){K==="seeds"?(st=!0,Mt()):K==="butterflies"?p(j&&new X(...j)):K==="bees"?k=!0:K==="settle"?h.forEach((ne,ue)=>{let le=g.filter(Qe=>Qe[3]>1)[ue*9+3];le&&(b=!0,ne.goal=new X(...le),ne.pos.set(le[0],le[1]+.012,le[2]),ne.yaw=ue*2.1,y(ne,le),ne.sat=.001,ne.stay=1e6,ne.pos.y=le[1])}):K==="dragonflies"?N(j&&new X(...j)):K==="fish"?ee(j&&new X(...j)):K==="leaf"?de(j&&new X(...j)):K==="flock"&&Re()}function Ze(K){u+=K,Mt(),Ht(K),te(K),re(),nt()}return{update:to,show:fe,step:Ze,setRipples:It,setQuiet:ae,setKeepOut(K){I=K},setPerches(K){g=K},insects:d,get t(){return u},leap:_,parts:{flies:h,darters:M,bees:C,fish:_.fish,leaves:Z,flock:se}}}function q0(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var Es=new X;function jg(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let f=t.trunk;if(f&&Math.hypot(o-f.x,a-f.z)<(r>f.top-3?6.8:f.r+.35))return!1;for(let l of t.lines){let m=l.bx-l.ax,u=l.bz-l.az,A=Ct.clamp(((o-l.ax)*m+(a-l.az)*u)/(m*m+u*u||1),0,1);if(Math.hypot(o-l.ax-m*A,a-l.az-u*A)<l.r+.35)return!1}for(let{inv:l,bb:m}of t.boxes)if(Es.copy(e).applyMatrix4(l),Es.x>m.min.x&&Es.x<m.max.x&&Es.z>m.min.z&&Es.z<m.max.z)return!1;return!0}function au(e,t,n,o,r){if(!q0(e,t))return null;let a=e.position,f=e.getWorldDirection(new X);if(Math.abs(f.y)>.78)return null;let l=Ct.clamp(f.y*2.6,-.66,.52);f.setY(0).normalize();let m=new X(-f.z,0,f.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],A=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],c=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let s of[u,A,c])for(let d of[o,-o]){let h=s.map(([b,w,p])=>a.clone().addScaledVector(f,w*r).addScaledVector(m,b*d*r).setY(a.y+l+p)),g=new BA(h),v=g.getLength(),I=Math.ceil(v/.22),E=!0,x=new X;for(let b=0;b<=I;b++)if(g.getPointAt(b/I,x),x.distanceTo(a)<2.25||!jg(x,n,t)){E=!1;break}if(E)return{curve:g,length:v,kind:s===c?"skim":"orbit"}}return null}function su(e,t){let n=[],o=[],r=new X,a=s=>.6436*(s.x+1.75)-.7654*(s.z+4.387),f=-1/0;if(e.traverse(s=>{if(!s.isMesh||!s.geometry.attributes.position?.array)return;let d=s.material?.name||"";if(d===t.materials.roofPaint1||d===t.materials.roofPaint2){s.updateWorldMatrix(!0,!1);let h=s.geometry.attributes.position,g=s.matrixWorld,v=g.elements,I=v[1]===0&&v[9]===0;if(n.push({p:h,world:g,upright:I}),I)for(let E=0;E<h.count;E++)f=Math.max(f,h.getY(E)*v[5]+v[13]);else for(let E=0;E<h.count;E++)f=Math.max(f,r.fromBufferAttribute(h,E).applyMatrix4(g).y)}else d.startsWith(t.prefixes.houseChimney)&&(s.updateWorldMatrix(!0,!1),o.push(a(new ct().setFromObject(s).getCenter(r))))}),!Number.isFinite(f))return null;let l=[],m=[],u=f-.08,A=1/0,c=-1/0;for(let{p:s,world:d,upright:h}of n){let g=d.elements;for(let v=0;v<s.count;v++){if(h&&s.getY(v)*g[5]+g[13]<=u||(r.fromBufferAttribute(s,v).applyMatrix4(d),r.y<=u))continue;let I=a(r);l.push({x:r.x,y:r.y,z:r.z,a:I}),A=Math.min(A,I),c=Math.max(c,I)}}for(let s=A+.8;s<=c-.8;s+=.3){if(o.some(v=>Math.abs(v-s)<1))continue;let d=new X,h=0,g=-1/0;for(let v of l)Math.abs(v.a-s)>=.06||(d.add(v),g=Math.max(g,v.y),h++);h&&m.push(d.divideScalar(h).setY(g))}return{spots:m,yaw:Math.atan2(.7654,.6436)}}var Jg=new X(.84,.24,.485).normalize(),Pr=1.9,bn=(e,t,n)=>e+(t-e)*n,bt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},Xg=`varying vec3 vN, vL, vW; varying vec2 vUv;
  void main(){ vL = position; vUv = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,$g=`uniform vec3 uKey, uCol, uCol2; uniform int uMode; uniform float uBlink; varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function Wn(e,t=0,n=e){return new kt({uniforms:{uKey:{value:Jg},uCol:{value:new lt(e)},uCol2:{value:new lt(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:Xg,fragmentShader:$g,side:ot})}function Zg(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let l=0;l<e.length-1;l++){let m=e[l],u=e[l+1],A=u[2]-m[2],c=u[3]-m[3],s=Math.hypot(A,c);for(let d of[0,.21,.54,.82,1]){let h=m[0]+d*(u[0]-m[0]),g=m[1]+d*(u[1]-m[1]),v=Math.sin(d*Math.PI),I=bt(6,14,l),E=(1-v)*(.75+3.5*I),x=m[2]+d*A+E*c/s,b=m[3]+d*c-E*A/s,w=Math.min(1,(l+d)/2,(16-l-d)/1.5);for(let p=0;p<a;p++){let i=t[p],y=p<=a/2,B=Math.sin(Math.PI*i),C=(y?1:-1)*5.2*Math.sqrt(B)*(1-i)**2,S=4.4*B+C+v*(.58+I*.41)*i,R=3.2*Math.sin(h*.042)-.034*h,k=bt(.82,1,i)*(.5-d)*(.04+.21*I),z=n.length/3;if(n.push((h+(x-h)*i+A*k)*.001,(R+w*S)*.001,(g+(b-g)*i+c*k)*.001),o.push(l+d,i),d>0){let M=p===a-1?z-p:z+1;r.push(z-a,M-a,z,z,M-a,M)}}}}let f=new et;return f.setAttribute("position",new Ye(n,3)),f.setAttribute("uv",new Ye(o,2)),f.setIndex(r),f.computeVertexNormals(),f.boundingSphere=new Yt(new X,.16),f}var e3=`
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
  }`;function t3(){let e=new vn(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),f=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*f)}return e.computeVertexNormals(),e}function o3(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let f=a/20,l=Math.sqrt(1-(2*f-1)**2)*(1.22-.71*f);for(let m=0;m<=10;m++){let u=m/5-1,A=-.032+.105*f,c=u*l*.68+.21-.24*f,s=Math.max(.035*Math.sqrt(Math.max(0,1-(A/.062)**2)),.028-.021*f*f)+.0048*l*(1-u*u);e.push(r*s*Math.cos(c),s*Math.sin(c),A),t.push(f,m/10);let d=t.length/2-1;a&&m&&n.push(d-12,d-1,d,d-12,d,d-11)}}let o=new et;return o.setAttribute("position",new Ye(e,3)),o.setAttribute("uv",new Ye(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function iu({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:f=Math.random()*1e9|0}){let l=f>>>0,m=()=>{l=l+1831565813>>>0;let se=l;return se=Math.imul(se^se>>>15,se|1),se^=se+Math.imul(se^se>>>7,se|61),((se^se>>>14)>>>0)/4294967296},u=(se,ce)=>se+(ce-se)*m(),A="#f4b410",c="#ffe39b",s=new Ot,d=new Ot,h=new Ot,g=new Ot;s.add(d);let v=new Ce(new ha(1,28,20),Wn(A,1,c));v.scale.set(.034,.034,.062),d.add(v),d.position.set(0,.05,0),h.position.set(0,.028,-.048),d.add(h);let I=new Ce(new ha(1,24,18),Wn(A,2));I.scale.set(.028,.027,.03),h.add(I);let E=new Ce(new x0(.0095,.02,16),Wn("#e9ab88",6));E.rotation.x=-Math.PI/2,E.position.set(0,-.003,-.036),h.add(E);let x=[];for(let se of[-1,1]){let ce=new Ce(new ha(.0063,18,14),Wn("#0b0908",5));ce.position.set(se*.0205,.004,-.0148),h.add(ce),x.push(ce)}let b=new Ce(o3(),Wn(A,7));d.add(b);let w=Zg(),p=Wn(A,3),i=new wt;p.uniforms.uPose={value:i},p.vertexShader=e3;let y=[-1,1].map(se=>{let ce=new Ce(w,p);return ce.position.set(se*.016,.011,-.015),ce.scale.x=se,d.add(ce),ce});g.position.set(0,.008,.05),d.add(g),g.add(new Ce(t3(),Wn("#111",4)));let B=Wn("#a98478"),C=new xn(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=Wn("#2a2220"),R=[-1,1].map(se=>{let ce=new Ce(new xn(.0024,.0028,.032,6),B);ce.position.set(se*.012,.016,.002),s.add(ce);for(let[ve,De]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let _e=new Ce(C,B);_e.scale.set(1,1,De),_e.position.set(0,-.0145,0),_e.rotation.set(0,ve+se*.08,0,"YXZ");let Pe=new Ce(new x0(.0011,.004,5).rotateX(-Math.PI/2-.35),S);Pe.position.set(0,-2e-4,-1),Pe.scale.set(1,1,1/De),_e.add(Pe),ce.add(_e)}return ce});s.scale.setScalar(Pr),s.visible=!1,e.add(s);function k(se,ce,ve=0){let De=ce*se,_e=bt(-.28,.92,ve)*se;i.set(se,De,(-.13-.46*ve-.17*ce)*se,_e);for(let Pe of y)Pe.visible=se>.002;b.scale.x=1-.32*bt(.04,.61,se),b.visible=se<.65}let z=null,M=[],T=0;function D(se){z={...se,p:se.c.clone()}}function Q(se,ce){M=se.map(ve=>ve.clone().setY(ve.y+N)),T=ce}let N=(.0022-.0015)*Pr+3e-4;function F(se){let ce=z.bins.reduce((De,_e)=>Math.abs(_e.a-se)<Math.abs(De.a-se)?_e:De,z.bins[0]),ve=Math.max(...z.bins.filter(De=>Math.abs(De.a-ce.a)<=.07).map(De=>De.y));return z.c.clone().addScaledVector(z.along,ce.a).addScaledVector(z.front,ce.f).setY(ve+N)}let _=()=>{let se=z.bins.map(ce=>ce.a);return[Math.min(...se)+.15,Math.max(...se)-.15]},L=0,P="away",H={},G=u(18,35),O=!1,U=new X,J=new X,q=(se,ce,ve,De,_e)=>_e.set(0,0,0).addScaledVector(se,(1-De)*(1-De)).addScaledVector(ce,2*De*(1-De)).addScaledVector(ve,De*De),W=()=>Math.atan2(-z.front.x,-z.front.z);function V(se,ce,ve,De,_e){let Pe=ce.clone().lerp(se,.45);Pe.y=Math.max(ce.y,se.y)+1,P="in",H={t0:L,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:_e,from:se.clone(),ctrl:Pe,spot:ce,yaw:ve,where:De,crouch:De==="roof"?.22:0},s.visible=!0}function ee(){if(!z)return!1;let[se,ce]=_(),ve=F(u(se,ce)),De=z.front.clone().applyAxisAngle(new X(0,1,0),u(-1.2,1.2)),_e=ve.clone().addScaledVector(De,u(14,20));return _e.y+=u(3,6),V(_e,ve,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function oe(se,ce,ve){P="perch",H={t0:L,dur:ve==="roof"?u(120,240):u(9,16),spot:se.clone(),yaw:ce,where:ve,hop:null,nextAct:L+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let se=M[Math.floor(m()*M.length)].clone();V(H.spot,se,T+(m()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function te(){let se=H.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new X(0,1,0),u(-.8,.8)),ce=H.spot.clone().addScaledVector(se,u(24,32));ce.y+=u(5,9);let ve=H.spot.clone().lerp(ce,.35);ve.y=H.spot.y+.6,P="out",H={t0:L,fromYaw:H.yaw,look:H.look,tilt:H.tilt,dur:u(2.8,3.6),from:H.spot.clone(),ctrl:ve,to:ce,crouch:.22}}function $(se){let ce=se/H.crouch;d.rotation.z=0;let De=Math.atan2(H.from.x-H.ctrl.x,H.from.z-H.ctrl.z)-H.fromYaw;s.rotation.y=H.fromYaw+Math.atan2(Math.sin(De),Math.cos(De))*bt(0,1,ce),s.position.copy(H.from);for(let _e of R)_e.visible=!0;s.position.y-=.02*Math.sin(ce*Math.PI),d.rotation.set(.42-.35*ce,0,0),h.rotation.set(-.38*(1-ce),H.look*(1-ce),H.tilt*(1-ce)),g.rotation.set(-.05+.1*ce,0,0),k(.55*ce,.65*ce)}function Z(se,ce,ve,De){let _e=(se+.12)%.62,Pe=se*Math.PI*2*5/.62+.82,ye=bt(0,.12,_e)*(1-bt(.414,.55,_e)),qe=H.crouch?1-bt(0,.065,se):0,be=De?bt(.825,.91,ce):0,Le=De?bt(.94,1,ce):0,Y=(se-.825*H.dur)*30,pe=bn(bn(Math.sin(Pe),.65,qe),.56+.43*Math.sin(Y),be),Ee=bn(Math.cos(Pe),.43*Math.cos(Y),be)*(1-qe),Ge=bn(bn(ye,.55,qe),1,be)*(1-Le),Re=P==="visit"?bt(.18,.235,ce)*(1-bt(.28,.335,ce)):0;k(bn(Ge,.94,Re),bn(pe,.21,Re),Ee*(1-Re));let ft=.05*Math.sin(2*Math.PI*_e/.62-.78);if(s.position.y+=ft*(1-be)*bt(0,.1,se),ve.lengthSq()>1e-10&&(s.rotation.y=Math.atan2(-ve.x,-ve.z)),be){let It=H.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(It),Math.cos(It))*bt(.845,.984,ce)}let nt=bn(.05-.13*(1-ye),.86-.44*Le,be);d.rotation.set(nt,0,0),g.rotation.set(bn(.05,.33-.38*Le,be),0,0),g.scale.x=1+.43*be*(1-Le);for(let It of R)It.visible=De&&ce>.902;h.rotation.set((-.65+.27*Le)*be,0,0)}let ie=7,de=0,re=new X,he=new X,Ae=new X;function Se(){let se=au(t,n,o,m()<.5?1:-1,u(.93,1.13));return se?(P="visit",H={...se,t0:L,dur:se.length/u(4.7,5.7),dodge:0},s.visible=!0,!0):!1}function Be(se,ce){let ve=Math.min(1,se/H.dur),De=H.curve,_e=ve+.034*Math.sin(4*Math.PI*ve);De.getPointAt(_e,s.position),De.getPointAt(Math.max(0,_e-.018),re),De.getPointAt(Math.min(1,_e+.018),he),J.subVectors(he,re).normalize(),re.subVectors(s.position,re).normalize(),he.sub(s.position).normalize();let Pe=Ct.clamp(2.3*(re.z*he.x-re.x*he.z),-.8,.8),ye=Math.hypot(t.position.x-s.position.x,t.position.z-s.position.z),qe=(1-bt(.9,2.3,ye))*Math.max(0,t.position.y+1.7-s.position.y);H.dodge+=(Math.min(2.6,qe)-H.dodge)*(1-Math.exp(-ce*9)),s.position.y+=H.dodge,Z(se,ve,J,!1);let be=Pe*bt(0,.08,ve)*(1-bt(.88,1,ve));d.rotation.z=be,d.rotation.x+=Math.asin(Ct.clamp(J.y,-.65,.65))*.81,g.rotation.y=.27*be,g.scale.x=1+.42*Math.abs(be);let Le=(1-bt(3,6,ye))*bt(0,.7,se);Ae.subVectors(t.position,s.position).normalize(),h.rotation.y=.76*Le*(J.z*Ae.x-J.x*Ae.z),h.rotation.z=-be*.71,h.rotation.x=-.22*J.y+Le*.33*Ae.y,s.scale.setScalar(Pr*bt(0,.075,ve)*(1-bt(.9,1,ve))),ve>=1&&(s.visible=!1,s.scale.setScalar(Pr),P="away",G=L+u(8,17),ie=L+u(50,90))}function xe(se){if(a||(L+=se),a&&!O){s.visible=!1;return}if(P==="away"){if(!a&&z&&L>=ie&&L>=de&&r()&&(de=L+3,Se())){Be(0,0);return}!a&&L>=G&&!ee()&&(G=L+10);return}let ce=L-H.t0,ve=(ce+.13*Math.sin(.83*ce))%4.7,De=P==="perch"?bt(2.33,2.4,ve)*(1-bt(2.4,2.51,ve)):0;I.material.uniforms.uBlink.value=De;for(let _e of x)_e.scale.y=1-.85*De;if(P==="visit"){Be(ce,se);return}if(P==="in"){if(ce<H.crouch){$(ce);return}let _e=Math.min(1,(ce-H.crouch)/H.dur),Pe=1-Math.pow(1-_e,1.6);q(H.from,H.ctrl,H.spot,Pe,U),q(H.from,H.ctrl,H.spot,Math.min(1,Pe+.02),J),J.sub(U),s.position.copy(U),Z(ce-H.crouch,_e,J,!0),_e>=1&&oe(H.spot,H.yaw,H.where);return}if(P==="perch"){if(g.scale.x=1,R.forEach(be=>{be.visible=!0}),L>=H.nextAct){let be=m();if(be<.45)H.lookTo=u(-1,1);else if(be<.62)H.tiltTo=u(-.45,.45);else if(be<.85&&!H.hop)if(H.where==="bench"){let Le=H.spot.clone().sub(z.c).dot(z.along)+u(.1,.22)*(m()<.5?-1:1),[Y,pe]=_();Le>Y&&Le<pe&&(H.hop={t0:L,from:H.spot.clone(),to:F(Le),turn:m()<.3?Math.PI*(m()<.5?1:-1)*.5:0})}else H.hop={t0:L,from:H.spot.clone(),to:H.spot.clone(),turn:Math.PI*(m()<.5?1:-1)*u(.3,1)};else H.tailK=1;H.nextAct=L+u(.35,1.4)}H.look+=(H.lookTo-H.look)*Math.min(1,se*14),H.tilt+=(H.tiltTo-H.tilt)*Math.min(1,se*10),H.tailK=Math.max(0,H.tailK-se*5);let _e=0,Pe=0;if(H.hop){let be=(L-H.hop.t0)/.24;be>=1?(H.spot.copy(H.hop.to),H.yaw+=H.hop.turn,H.hop=null):(s.position.lerpVectors(H.hop.from,H.hop.to,be),_e=.05*Math.sin(be*Math.PI),Pe=.35*Math.sin(be*Math.PI),s.rotation.y=H.yaw+H.hop.turn*be)}if(H.hop||(s.position.copy(H.spot),s.rotation.y=H.yaw),s.position.y+=_e,d.position.y=.05+.003*Math.sin(L*2.2),k(Pe,.3*Pe),d.rotation.set(.42+.03*Math.sin(L*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(L*1.3),H.look,H.tilt),g.rotation.set(-.05-.45*Math.sin(H.tailK*Math.PI),0,0),!H.hop){let be=ce%8.4,Le=(ft,nt)=>1-bt(0,nt,Math.abs(be-ft)),Y=Le(1.28,.19)+.81*Le(1.69,.16),pe=bt(1.9,2.24,be)*(1-bt(3.23,3.61,be)),Ee=Le(5.28,.45),Ge=pe*(1-bt(3,14,t.position.distanceTo(H.spot)));Ae.subVectors(t.position,s.position).normalize();let Re=Math.atan2(-Ae.x,-Ae.z)-H.yaw;d.rotation.x-=.91*Y,d.position.y-=.01*Y,h.rotation.x-=.36*Y,h.rotation.y=bn(h.rotation.y,Ct.clamp(Math.atan2(Math.sin(Re),Math.cos(Re)),-1,1),Ge),h.rotation.z+=.32*pe,g.rotation.x-=.31*Y,d.rotation.z=.095*Ee*Math.sin(be*41),Ee&&k(Ee*(.27+.095*Math.sin(be*38)),.44)}let ye=t.position.distanceTo(H.spot)<(H.where==="roof"?9:3.2),qe=H.where==="roof"&&ce>14&&L>ie&&r()&&q0(t,n);!a&&!H.hop&&(ce>H.dur||ye||qe)&&(H.where==="bench"&&M.length?ae():te());return}if(P==="out"){if(ce<H.crouch){$(ce);return}let _e=Math.min(1,(ce-H.crouch)/H.dur),Pe=Math.pow(_e,1.3);q(H.from,H.ctrl,H.to,Pe,U),q(H.from,H.ctrl,H.to,Math.min(1,Pe+.02),J),J.sub(U),s.position.copy(U),Z(ce-H.crouch,_e,J,!1),s.scale.setScalar(Pr*Math.min(1,(1-_e)*6)),_e>=1&&(P="away",s.visible=!1,s.scale.setScalar(Pr),G=L+u(45,110),de=L+5)}}function Te(se="perch",ce=0){if(O=!0,s.visible=!0,s.scale.setScalar(Pr),se==="visit")return Se()?(H.t0=L-ce*H.dur,xe(0),!0):(s.visible=!1,P="away",!1);z&&(se==="in"?(ee(),H.t0=L-ce*H.dur):se==="roof"&&M.length?(oe(M[Math.floor(M.length/2)],T,"roof"),H.dur=1e9):se==="toroof"?(oe(F(0),W()-.5,"bench"),ae(),H.t0=L-ce*(H.dur+H.crouch)):(oe(F(0),W()-.5,"bench"),H.dur=1e9),xe(0))}function Me(se){L+=se,xe(0)}return{update:xe,show:Te,step:Me,setPerch:D,setRoof:Q,root:s,get state(){return P},get where(){return P==="away"?void 0:H.where||H.kind},get roofSpots(){return M}}}var cu=`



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
`;function Ki(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function n3(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),f=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(a)),m=r-f,u=a-l,A=o.h[l*o.N+f],c=o.h[l*o.N+f+1],s=o.h[(l+1)*o.N+f],d=o.h[(l+1)*o.N+f+1];return(A+(c-A)*m)*(1-u)+(s+(d-s)*m)*u}function lu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,f]of Object.entries(n.offsets)){let l=e.getObjectByName(a);if(!l)throw Error("Missing grounded landmark: "+a);let m=new t.Vector3(0,f,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();m.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(m)}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let f=a.material.name==="WEB_island_mat",l=a.matrixWorld.clone().invert(),m=a.geometry.attributes.position;for(let u=0;u<m.count;u++){if(r.fromBufferAttribute(m,u).applyMatrix4(a.matrixWorld),f)r.y=Ki(r.y,n);else{let A=n3(r.x,r.z,n);r.y+=Ki(A,n)-A}r.applyMatrix4(l),m.setXYZ(u,r.x,r.y,r.z)}m.needsUpdate=!0,f&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function fu(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,m,u,A,c,s){t.beginPath(),t.moveTo(l,m),t.lineTo(u,A),t.lineWidth=c,t.strokeStyle=s,t.stroke()}function a(l,m,u,A,c){let s=Math.hypot(u-l,A-m),d=(o()-.5)*c*.79;t.save(),t.translate(l,m),t.rotate(Math.atan2(A-m,u-l));let h=v=>d*4*v*(1-v),g=47+o()*24;for(let v of[-1,1]){let I=v<0?1.21:.85,E=c*(.84+.26*o()),x=p=>E*Math.pow(Math.sin(Math.PI*p),.69)*(1.19-.46*p);t.beginPath(),t.moveTo(0,0);for(let p=1;p<=20;p++){let i=p/20;t.lineTo(i*s,h(i)+v*x(i)*(p%2?.91+o()*.075:1))}t.quadraticCurveTo(s*.5,d*2,-1,0);let b=t.createLinearGradient(0,0,s,0),w=(p,i,y)=>"rgb("+g*I*p+","+g*I*i+","+g*I*y+")";b.addColorStop(0,w(1.34,1.96,1.05)),b.addColorStop(.56,w(1.9,2.36,1.09)),b.addColorStop(1,w(2.55,2.78,1.23)),t.fillStyle=b,t.fill(),t.save(),t.clip();for(let p=0;p<17;p++){let i=o()*.8,y=v*c*o()*.8;r(i*s,h(i)+y,(i+.25)*s,h(i+.25)+y+v*c*.4,.8+o()*5,p%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let p=1;p<5;p++){let i=p*.15;t.beginPath(),t.moveTo(i*s,h(i)),t.quadraticCurveTo((i+.073)*s,h(i)+v*x(i)*.65,(i+.26)*s,h(i+.26)+v*x(i+.26)),t.lineWidth=.93,t.strokeStyle=v>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(s*.5,d*2,s*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let m=(o()-.5)*29,u=l%3===0?2:3,A=c=>96+m*Math.sin((186-c)*.018);for(let c=186;c>83;c-=4)r(A(c),c,A(c-4),c-4,2.9,"#826533");for(let c=0;c<u;c++)for(let s of[-1,1]){let d=163-65*c/(u-1)-o()*16;a(A(d),d,96+s*(70+o()*14-10*c),d-18-o()*30-10*c,15+o()*8)}a(A(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let f=new vi(e);return f.anisotropy=2,f.flipY=!1,f.colorSpace=lo,f.userData.bled=!0,f}var vo=512,r3={oak:{ground:"92,79,70",tones:["52,42,36","72,60,52","92,79,70","116,101,89","134,117,103","106,95,92","120,95,72"],knots:[[104,98,15],[432,268,12],[72,384,10]],cracks:[[330,44,300],[390,118,190],[250,168,250],[110,282,240],[330,414,260]]},timber:{ground:"165,140,101",tones:["138,117,83","153,130,93","165,140,101","173,147,107","157,136,99","180,153,112","146,127,92"],knots:[],cracks:[],worn:46,bare:["212,168,121","198,156,112","224,184,138","118,96,68"]}},a3=[[150,150,330,7,15,.3],[560,90,250,2,4.5,.42],[1700,40,170,.6,1.5,.55]],Au=e=>e-vo*Math.round(e/vo);function s3(e,t){let{ground:n,tones:o,knots:r,cracks:a,worn:f=0,bare:l}=r3[t],m=756,u=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,A=(d,h)=>d+(h-d)*u(),c=(d,h)=>{let g=h;for(let[v,I,E]of r){let x=Au(d-v)/(E*3.4),b=Au(h-I);g+=Math.sign(b||1)*E*1.05*Math.exp(-x*x)*Math.exp(-Math.abs(b)/(E*1.7))}return g},s=(d,h,g)=>{for(let v of[-vo,0,vo])for(let I of[-vo,0,vo])if(!(d.every(([E,x])=>E+v<-20||x+I<-20)||d.every(([E])=>E+v>vo+20)||d.every(([,E])=>E+I>vo+20))){e.beginPath(),d.forEach(([E,x],b)=>e.lineTo(E+v,x+I-h(b)/2));for(let E=d.length-1;E>=0;E--)e.lineTo(d[E][0]+v,d[E][1]+I+h(E)/2*g);e.fill()}};e.fillStyle=`rgb(${n})`,e.fillRect(0,0,vo,vo);for(let[d,h,g,v,I,E]of a3)for(let x=0;x<d;x++){let b=u()*vo,w=u()*vo,p=A(h,g),i=A(v,I),y=(u()-.5)*5,B=9;e.fillStyle=`rgba(${o[Math.floor(u()*o.length)]},${(E*A(.55,1)).toFixed(2)})`,s(Array.from({length:B+1},(C,S)=>{let R=b+(S/B-.5)*p;return[R,c(R,w+y*(S/B-.5))]}),C=>i*Math.sin(Math.PI*(.06+.88*C/B))**.6,1)}for(let d=0;d<f;d++){let h=u()*vo,g=u()*vo,v=A(40,120),I=A(3,14);for(let E=0;E<26;E++){let x=u()+u()-1,b=u()+u()-1,w=A(10,62)*(1-.5*Math.abs(b)),p=A(.5,1.7),i=h+x*v,y=g+b*I;e.fillStyle=`rgba(${l[Math.floor(u()*l.length)]},${A(.35,.8).toFixed(2)})`,s(Array.from({length:6},(B,C)=>[i+(C/5-.5)*w,y+(u()-.5)*.7]),B=>p*Math.sin(Math.PI*(.08+.84*B/5)),1)}}for(let[d,h,g]of r)for(let v=5;v>0;v--)e.fillStyle=v>1?"rgba(52,41,35,.26)":"rgba(38,30,26,.6)",e.beginPath(),e.ellipse(d+v*.4,h,g*v*.22,g*v*.135,.06,0,7),e.fill();e.fillStyle="rgba(34,27,24,.86)";for(let[d,h,g]of a){let v=0,I=26,E=Array.from({length:I+1},(b,w)=>{let p=d+(w/I-.5)*g;return u()<.34&&(v+=(u()-.5)*3.4),[p,c(p,h+v+(w/I-.5)*9)]}),x=E.map((b,w)=>Math.max(.35,Math.sin(Math.PI*w/I)*A(.8,2.5)));s(E,b=>x[b],1)}}var V0={};function uu(e){if(V0[e])return V0[e];let t=document.createElement("canvas");t.width=t.height=vo,s3(t.getContext("2d"),e);let n=V0[e]=new vi(t);return n.name="painted "+e,n.wrapS=n.wrapT=ls,n.colorSpace=lo,n}var du=`

float crownWhole(vec3 p){
  float tower=smoothstep(11.7,12.9,p.y);
  return clamp(mix(.17*(p.x-30.7)+.06*(p.y-10.4),.24*(p.x-32.7)+.15*(p.y-13.7),tower)-.34*(1.-smoothstep(6.8,8.2,p.y)),-.70,.50);
}
vec3 paintedCrown(vec3 p,float side,float clump,float r){
  vec2 xy=vec2(p.x+.4*p.z,p.y);
  vec4 stroke=texture2D(uGardenBrush,vec2(dot(xy,vec2(.83,-.55))*.085,dot(xy,vec2(.55,.83))*.36));
  float lit=.66*clump+.18*side+crownWhole(p)-.01+.66*(stroke.r-.5)+.16*(r-.5);

  vec4 dab=texture2D(uGardenBrush,vec2(dot(xy,vec2(.94,.34))*.21+.37*clump,dot(xy,vec2(-.34,.94))*.33));
  float turned=smoothstep(.42,.72,dab.g+.14*(r-.5)+.10*clump),cool=(1.-smoothstep(27.2,30.4,p.x+.35*max(p.y-11.,0.)))*(1.-smoothstep(-.2,.6,side));
  vec3 belly=mix(vec3(.0125,.0165,.0065),mix(vec3(.046,.058,.022),vec3(.040,.076,.062),cool),turned);
  vec3 c=mix(belly,vec3(.092,.107,.028),smoothstep(-.52,-.08,lit));
  c=mix(c,vec3(.285,.295,.052),smoothstep(-.06,.26,lit));
  return mix(c,vec3(.505,.462,.068),smoothstep(.28,.78,lit));
}
`;var K0={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},Y0=new Map,bs=(e,t)=>!!(e.attributes[t]||e.userData.treeRows&&t in K0);function hu(e,t){let n=e.attributes[t],o=e.userData.treeRows;if(n)return n;if(!o||!(t in K0))return null;let r=K0[t],{rows:a,ids:f}=o,l=(m,u)=>a[f.getX(m)*20+r+u];return{count:f.count,getX:m=>l(m,0),getY:m=>l(m,1),getZ:m=>l(m,2)}}function mu(e,t,n){if(Y0.get(t)?.rows!==n){let r=Math.ceil(n.length/4/1024),a=new Float32Array(1024*r*4);a.set(n);let f=new Go(a,1024,r,Ro,Tr);f.magFilter=f.minFilter=_n,f.needsUpdate=!0,Y0.set(t,{rows:n,uniforms:{uTreeTab:{value:f},uTreeTabW:{value:1024}}})}e.userData.treeTable=t,e.userData.treeRows={rows:n,ids:e.attributes._tree_id}}var j0=e=>e.userData.treeRows?Y0.get(e.userData.treeTable).uniforms:null;var On=[29.507,1.114,-3.097],pu=6.75,J0=[.96,.94,.87],X0=e=>{let t=Math.min(1,Math.max(0,(e-5.2)/1.6));return 1-.62*t*t*(3-2*t)},i3=[["position",Uint16Array,4,8],["normal",Int8Array,4,4]];function gu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=([c,s])=>new Uint8Array(t,4+n+c,s),a={count:o.count,levels:[]};i3.forEach(([c,s,,d],h)=>{let g=new Uint8Array(o.count*d);e.decodeVertexBuffer(g,o.count,d,r(o.streams[h])),a[c]=new s(g.buffer)});for(let c of o.levels){let s=new Uint8Array(c[2]*2);e.decodeIndexBuffer(s,c[2],2,r(c)),a.levels.push({index:new Uint16Array(s.buffer),error:c[3]})}let[f,l]=o.box,m=a.position,u=new Float32Array(o.count*3),A=new Float32Array(o.count);for(let c=0;c<o.count;c++){for(let s=0;s<3;s++)u[c*3+s]=f[s]+m[c*4+s]/65535*l[s];A[c]=m[c*4+3]/65535}return{...a,position:u,sky:A}}function vu(e,t,n){let o=new et,r=new Float32Array(t.count*2),a=new Uint8Array(t.count*4);for(let A=0;A<t.count;A++){let[c,s,d]=[t.position[A*3],t.position[A*3+1],t.position[A*3+2]],h=.095*(s-1.1)+.85*Math.max(0,s-5);r[A*2]=.62*(c-h)-.74*(d-.12*Math.max(0,s-5)),r[A*2+1]=.16*s;for(let g=0;g<3;g++)a[A*4+g]=Math.min(255,Math.round(J0[g]*X0(s)*(.42+.62*t.sky[A])*255));a[A*4+3]=255}o.setAttribute("position",new we(t.position,3)),o.setAttribute("normal",new we(t.normal,4,!0)),o.setAttribute("uv",new we(r,2)),o.setAttribute("color",new we(a,4,!0)),o.setAttribute("_tree_id",new we(new Float32Array(t.count),1));let[f,l,m]=t.levels.map(A=>new we(A.index,1));o.setIndex(n?l:f),o.computeBoundingSphere(),o.boundingSphere.radius+=1;let u=new Ce(o,e.material);return u.name="The foot of the tree",u.customDepthMaterial=e.customDepthMaterial,u.castShadow=u.receiveShadow=!0,Object.assign(u.userData,{treeBark:!0,keepPainted:!0,lod:{near:n?l:f,far:m,on:"near"},castIndex:n?m:l}),u}var{sin:Bs,cos:Ji,min:$i,max:Xi,abs:tl,hypot:ol,PI:xu,exp:c3,log:c4,floor:Yi,round:Eu}=Math,nl=(e,t=0,n=1)=>$i(n,Xi(t,e)),Ta=(e,t,n)=>e+(t-e)*n,$0=1/2048,Z0=[8,12],yu=[.4,.6],l3=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Is=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],el=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Un=e=>{let t=ol(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};function bu(e,t){let n=new DataView(t).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=new Uint8Array(o.points*8),a=new Uint8Array(o.chains*8);e.decodeVertexBuffer(r,o.points,8,new Uint8Array(t,4+n,o.a)),e.decodeVertexBuffer(a,o.chains,8,new Uint8Array(t,4+n+o.a,o.b));let f=new Int16Array(r.buffer),l=new Uint16Array(a.buffer),m=[],u=0;for(let A=0;A<o.chains;A++){let c=[];for(let s=0;s<l[A*4];s++,u++)c.push([f[u*4]*$0+On[0]+1.5,f[u*4+1]*$0+On[1]+9,f[u*4+2]*$0+On[2],.001*c3(f[u*4+3]/4096)]);m.push({P:c,row:l[A*4+1],leafy:l[A*4+2]===1,lobe:l[A*4+3]})}return{lobes:o.lobes,rows:o.rows,chains:m}}var ji=Un([.84,.242,.485]);function f3(e,t,n,o){let r=l3(n*7919+17),a=e.P,f=a.length,l=a[f-1],m=Z0[0]+Yi(r()*(Z0[1]-Z0[0]+1)),u=Un([(l[0]-t[0])/t[3]**2,(l[1]-t[1])/t[4]**2,(l[2]-t[2])/t[5]**2]),A=r()*6.28;for(let c=0;c<m;c++){let s=c===m-1,d=s?1:Ta(.3,1,(c+.3+.5*r())/m),h=$i(d*(f-1),f-1.001),g=Yi(h),v=a[g],I=a[g+1],E=[0,1,2].map(R=>Ta(v[R],I[R],h-g)),x=Un([I[0]-v[0],I[1]-v[1],I[2]-v[2]]),b=Un(Is(x,tl(x[1])<.9?[0,1,0]:[1,0,0])),w=Is(b,x),p=A+c*2.39996,i=s?.15:Ta(1.15,.7,d),y=Un([0,1,2].map(R=>x[R]*.9+(b[R]*Ji(p)+w[R]*Bs(p))*i+u[R]*.55+(R===1?-.22:0)+(r()-.5)*.25)),B=[0,1,2].map(R=>u[R]*.62+ji[R]*.3+(R===1?.62:0)+(r()-.5)*.85),C=el(B,y),S=Un(B.map((R,k)=>R-y[k]*C));o({at:E,axis:y,normal:S,long:Ta(yu[0],yu[1],r())*(s?1.08:1),cell:Yi(r()*16),seed:r(),bend:Ta(.1,.42,r()),fold:Ta(.1,.34,r()),out:u})}}var A3=.58,wu=Un([ji[0],ji[1]+.75,ji[2]]),u3=(e,t)=>{let n=9;for(let o of t)n=$i(n,ol((e[0]-o[0])/o[3],(e[1]-o[1])/o[4],(e[2]-o[2])/o[5]));return nl((.9-n)/.34)},d3=(e,t,n)=>{let o=[(e[0]-t[0])/t[3],(e[1]-t[1])/t[4],(e[2]-t[2])/t[5]],r=n?[0,1,2].map(a=>(e[a]-n[a])/A3):[0,0,0];return nl(el(o,wu)*.52+el(r,wu)*.86,-1,1)},h3=[[0,14,13],[2,1,12],[4,3,11],[6,5,10],[7,8,9]],m3=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0];function p3({chains:e,lobes:t,rows:n},o=1){let r=[];e.forEach((d,h)=>{d.leafy&&f3(d,t[d.lobe],h,g=>{g.seed<=o&&r.push({...g,row:d.row,lobe:t[d.lobe]})})});let a=new Map;for(let d of r){let h=a.get(d.row)||[0,0,0,0];for(let g=0;g<3;g++)h[g]+=d.at[g];h[3]++,a.set(d.row,h)}for(let d of a.values())for(let h=0;h<3;h++)d[h]/=d[3];let f=r.length,l=new Float32Array(f*45),m=new Int8Array(f*60),u=new Uint16Array(f*30),A=new Uint16Array(f*15),c=new Uint32Array(f*48),s=new Float32Array((n.length+f)*20);return n.forEach((d,h)=>s.set(d,h*20)),r.forEach((d,h)=>{let{at:g,axis:v,normal:I,long:E,cell:x,bend:b,fold:w}=d,p=Is(v,I),i=n.length+h,y=i*20;s.set(n[d.row],y),s.set(g,y+12),s.set(v,y+15),s[y+18]=d.seed,s[y+19]=Xi(-1,d3(g,d.lobe,a.get(d.row))-.95*u3(g,t));let B=E*.46,C=x%4/4,S=Yi(x/4)/4;for(let R=0;R<5;R++){let k=R/4,z=b*k,M=Ji(z),T=Bs(z),D=B*(1-.12*k);for(let Q=0;Q<3;Q++){let N=h*15+h3[R][Q],F=Q-1,_=tl(F)*w;for(let L=0;L<3;L++)l[N*3+L]=g[L]+E*k*(v[L]*M-I[L]*T*.55)+p[L]*F*D*Ji(w)+I[L]*_*D*.8,m[N*4+L]=Eu(nl((I[L]*M+v[L]*T)*.92-p[L]*F*w,-1,1)*127);u[N*2]=(C+.004+.121*Q)*65535,u[N*2+1]=(S+.246-.242*k)*65535,A[N]=i}}for(let R=0;R<48;R++)c[h*48+R]=h*15+m3[R]}),{n:f,position:l,normal:m,uv:u,id:A,index:c,table:s}}function g3({chains:e},t=!1){let n=[],o=[],r=[],a=[],f=[],l=[],m=[],u=[],A=0;for(let c of e){let s=c.P[0][3],d=t?s>.1?9:s>.045?6:s>.016?4:3:s>.1?14:s>.045?9:s>.016?6:3,h=t&&c.leafy?[c.P[0],c.P.at(-1)]:c.P,g=h.length,v=null,I=0;for(let E=0;E<g;E++){let x=h[Xi(0,E-1)],b=h[$i(g-1,E+1)],w=Un([b[0]-x[0],b[1]-x[1],b[2]-x[2]]);v||(v=tl(w[1])<.9?[0,1,0]:[1,0,0]);let p=Un(Is(w,v)),i=Is(p,w);v=i,E&&(I+=ol(h[E][0]-h[E-1][0],h[E][1]-h[E-1][1],h[E][2]-h[E-1][2]));for(let y=0;y<=d;y++){let B=y/d*2*xu,C=Ji(B),S=Bs(B),R=h[E][3]*(s>.045?1+.07*Bs(3*B+I*1.7)+.05*Bs(5*B-I*2.3):1);for(let k=0;k<3;k++){let z=p[k]*C+i[k]*S;n.push(h[E][k]+z*R),o.push(Eu(z*127))}o.push(0),r.push(y/d*2*xu*Xi(.05,s)*.97,I*.16),a.push(c.row),f.push(h[E][3]),l.push(36+C*s,9.6+I*1.05+c.row*1.3,S*s)}if(E)for(let y=0;y<d;y++){let B=A+(E-1)*(d+1)+y,C=B+d+1,S=[B,B+1,C,C,B+1,C+1];m.push(...S),s>.02&&u.push(...S)}}A+=g*(d+1)}return{position:Float32Array.from(n),normal:Int8Array.from(o),uv:Float32Array.from(r),id:Uint16Array.from(a),girth:Float32Array.from(f),grain:Float32Array.from(l),near:Uint32Array.from(m),far:Uint32Array.from(u)}}function Bu(e,{keep:t,phone:n}){let o=p3(e,t),r=g3(e,n),a=new et,f=new et,l=(m,u,A,c,s=!1)=>m.setAttribute(u,new we(A,c,s));l(a,"position",r.position,3),l(a,"normal",r.normal,4,!0),l(a,"uv",r.uv,2),l(a,"_tree_id",r.id,1),l(a,"_girth",r.girth,1),l(a,"color",Uint8Array.from({length:r.girth.length*4},(m,u)=>u%4===3?255:J0[u%4]*255*X0(r.position[(u>>2)*3+1])),4,!0),l(a,"_grain",r.grain,3),a.setIndex(new we(r.near,1)),l(f,"position",o.position,3),l(f,"normal",o.normal,4,!0),l(f,"uv",o.uv,2,!0),l(f,"_tree_id",o.id,1),f.setIndex(new we(o.index,1));for(let m of[a,f])mu(m,"crown",o.table),m.computeBoundingBox(),m.computeBoundingSphere();return{wood:a,leaf:f,far:new we(r.far,1),box:new ct(new X(...On)).union(a.boundingBox).union(f.boundingBox),sprays:o.n}}var v3=`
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
`,qo={f:-1.21,r:-.865,halfF:.568,halfR:.824};function Iu(e,t,n,o){let r=hs({lod:!0}),{sin:a,cos:f,hypot:l}=Math,m=(F,_)=>t(e.x+F,e.z+_),u=[-1.435,-.37],A=[-.94,-.3],c=(F,_)=>m(F,_)+.024+.004*a(25*F+10*_)+.005*a(16*_-9*F)+.003*f(39*_+F);function s(F,_){let L=qo.f+qo.halfF*(2*_-1)+.03*(2*F-1)+.014*a(F*13+_*4),P=qo.r+qo.halfR*(2*F-1)-.03*(2*_-1)+.012*a(17*_+F*3);return ge(L,c(L,P),P)}let d=[];r.grid(24,36,(F,_)=>{let L=s(F,_),P=L.x,H=L.z,G=(U,J,q)=>Math.max(0,Math.min(1,(q-l(P-U,H-J))/(.39*q))),O=.48*G(...u,.29)+.54*G(...A,.117)+.47*G(n.kit.f,n.kit.r-.095,.37)+.6*G(-1.405,-.89,.187);r.point(L,16048049,(1-O)*(.91+.07*a(24*P+H*12)+.04*a(22*H-5*P))),d.push(F,_)});for(let F of[0,1])for(let _=0;_<49;_++){let L=s((_+.5)/49,F),P=(2*F-1)*(.043+.013*a(_*17));r.grid(2,1,(H,G)=>{let O=L.x+G*P,U=L.z+(H-.5)*.017+.01*a(_)*G;r.point(ge(O,c(O,U)-.012*G,U),_%3?14796439:12878945,1-.23*G)})}function h(F,_){let L=-.103+.62*F+.017*a(_*5.2+F*3),P=(_-.5)*4.14+.053*f(F*12),H=Math.max(0,Math.abs(P)-1.57),G=.008*a(25*F+_*4)+.004*f(53*F-_*9),O=.253+.117*L*L+G,U=.272+.148*L*L+G,J=a(Math.max(-1.57,Math.min(1.57,P)))*(O+.034*H),q=n.log.axisY+U*f(P)+L*Math.tan(n.log.pitch);return ge(J,q,L)}let g=[],v=r.grid(36,32,(F,_,L,P)=>{let H=Math.min(P,36-P),G=Math.min(L,32-L),O=H===2||G===2?16771253:H===4?14722638:G<2||H<2?3761253:5344144;r.point(h(F,_),O,.81+.18*f((_-.5)*4.14)+.096*a(F*25+4*_)+.048*f(F*76))});for(let F=0;F<=36;F++)for(let _=0;_<=32;_++)g[v+F*33+_]=[_/32-3,F/36];for(let F of[0,1])for(let _=0;_<30;_++){let L=h((_+.5)/30,F);r.grid(2,1,(P,H)=>{r.point(L.clone().add(ge(.008*H*f(_),-H*(.041+.01*a(_*5)),.012*(P-.5)+.008*a(_)*H)),_%3?15125917:8432293,.88-.2*H)})}let[I,E]=u,x=c(I,E),b=(m(I+.18,E)-m(I-.18,E))/.36,w=(m(I,E+.18)-m(I,E-.18))/.36;function p(F,_,L){let P=_*f(F),H=_*1.065*a(F);return ge(I+P,x+L+P*b+H*w,E+H)}r.grid(16,40,(F,_,L,P)=>{let H=Tt*F,G=.233*_*(1+.029*a(3*H)+.016*f(5*H)),O=.016+_*_*(.023+.019*a(2*H+.6)+.017*a(H*3));r.point(p(H,G,O),P===16?13080658:15779444,(P%2?.84:1)*(.88+.08*a(11*H)+.13*_)),g[r.mark().vertex-1]=[.233*_-9,1.2*F]});let i=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(i.length-1,36,(F,_,L,P)=>{let[H,G]=i[P],O=-Tt*F;!L&&P&&(y+=l(H-i[P-1][0],G-i[P-1][1]));let U=r.point(p(O,H*(1+.027*a(3*O)),G+.003*f(2*O)),P===1||P===2?9913399:15251816,.89+.085*a(O*19)+.08*f(O*5)+.1*_);P>2&&(g[U]=[y-8.7,1.2*F])});for(let F of[-1,1])r.grid(7,2,(_,L)=>{let P=2.53+F*L*.42;r.point(p(P,.115+.021*(_-.5)+.062*L,.061-.017*L+.009*a(5*L)),11227201,.9+.17*a(L*4))});let[B,C]=A,S=c(B,C)-.003,R=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(R.length-1,24,(F,_,L,P)=>{let[H,G]=R[P],O=-Tt*F;r.point(ge(B+H*f(O),S+G,C+H*a(O)),P>=7?9783584:P>=3&&P<=5?3431268:16773072,P<7?.94+.13*f(O)+.06*a(O):.72+.3*f(O))}),r.grid(12,7,(F,_)=>{let L=_*3.6-.24,P=F*Tt,H=.037+.009*f(P);r.point(ge(B+.009*a(P),S+.057+H*f(L),C+.054+H*a(L)),16771013,.86+.16*f(P))}),x3(r,n),y3(r,n.kit,c,g);let k=-1.405,z=-.89;w3(r,k,c(k,z)-.003,z);let M=r.finish("Tea on the fishing bank");M.position.set(e.x,0,e.z),M.castShadow=!0;let T=new Float32Array(M.geometry.attributes.position.count*2).fill(-1);T.set(d),g.forEach((F,_)=>T.set(F,2*_)),M.geometry.setAttribute("blanket",new we(T,2));let D=M.material;o(D);let Q=D.onBeforeCompile,N=D.customProgramCacheKey.bind(D);return D.onBeforeCompile=(F,_)=>{Q.call(D,F,_),F.uniforms.uTimber=Wo(),F.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),F.fragmentShader=`varying vec2 vBlanket;
`+Oo+v3+F.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},D.customProgramCacheKey=()=>N()+"-blanket",M}function x3(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=ge(r(t.up),o(t.up),0),f=ge(0,o(n.pitch),r(n.pitch));f.addScaledVector(a,-f.dot(a)).normalize();let l=a.clone().cross(f),m=ge(t.butt.f,t.butt.y,t.butt.r),u=s=>m.clone().addScaledVector(a,s);e.tube(m,u(t.handle+.045),.017,.012,9791547),e.tube(m,u(.23),.021,.02,6636586);for(let s of[.01,.215,.87,.925,.952])e.tube(u(s),u(s+.012),.022,.022,14265703);let A=t.hoop*.5,c=u(t.handle+A);e.grid(48,8,(s,d,h,g)=>{let v=Tt*d,I=Tt*s,E=A+.014*r(I),x=c.clone().addScaledVector(a,E*r(v)).addScaledVector(f,E*o(v)).addScaledVector(l,.014*o(I));e.point(x,g%4===0?15057795:10843200,.87+.21*o(I)+.08*r(3*I))});for(let s of[-1,1])for(let d=0;d<14;d++){let h=(d-6.5)/7,g=Math.sqrt(1-h*h);e.grid(16,1,(v,I)=>{let E=(2*I-1)*g,x=h+(v-.5)*.014,b=.218*(1-E*E-h*h),w=c.clone().addScaledVector(a,A*.7071*(E+x)).addScaledVector(f,A*.7071*(E-x)*s);w.y-=b,e.point(w,s===1?12098153:8874570,.94-.9*b)})}}function y3(e,t,n,o){let{sin:r,cos:a}=Math,f=t.yaw+.27,l=t.f+.012,m=t.r-.095,u=n(l,m),A=(v,I,E)=>{let x=v*a(f)-E*r(f),b=v*r(f)+E*a(f);return ge(l+x,u+I+x*Math.tan(t.tiltF)+b*Math.tan(t.tiltR),m+b)},c=0;function s(v,I,E,x,b,w,p,i=0){let y=[],B=[x,b,w],C=B.indexOf(Math.max(x,b,w)),S=p!==d&&++c;for(let R of[-.5,.5])for(let k of[-.5,.5])for(let z of[-.5,.5])y.push(A(v+R*x*a(i)-k*b*r(i),I+k*b*a(i)+R*x*r(i),E+z*w));for(let[R,k,z,M,T]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[R,k,z,M].map(D=>{let Q=e.point(y[D],p,T),N=[D&4?.5:-.5,D&2?.5:-.5,D&1?.5:-.5].map((F,_)=>F*B[_]);return S&&(o[Q]=[N[C]-20-c*.37%5,N[0]+N[1]+N[2]-N[C]+c*.119]),Q}))}let d=13542229,h=9852985,g=14064221;s(0,.078,0,.302,.16,.51,7357482),s(0,.164,0,.296,.013,.494,5321250);for(let v of[-1,1]){for(let I=0;I<3;I++)s(.15*v,.038+I*.07,0,.022,.068,.52,[9918519,11627583,11100219][I]);s(.15*v,.217,0,.025,.012,.524,g),s(0,.114,.255*v,.3,.212,.023,h),s(0,.217,.255*v,.3,.014,.025,g),s(.191,.362,v*.249,.041,.298,.028,g,-.23),s(-.163,.105,v*.218,.008,.193,.027,5850170);for(let I of[.038,.165])e.tube(A(-.166,I,v*.218),A(-.172,I,v*.218),.006,.006,d,6);s(.145,.22,.175*v,.038,.025,.056,d)}s(.202,.362,0,.024,.3,.518,h,-.23),s(.221,.508,0,.052,.02,.52,g,-.23),s(-.17,.169,0,.018,.061,.052,d),s(-.182,.173,0,.012,.023,.031,7755321),s(-.012,.2,.018,.276,.058,.013,g);for(let[v,I,E]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[x,b,w,p]of[[.171,.012,.059,g],[.183,.068,.048,E],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(A(v,x,I),A(v,x+b,I),w,w,p,12);for(let v=0;v<3;v++){let I=v*.075-.075;e.tube(A(I,.199,.056),A(I,.199,.216),.006,.006,g,5),e.tube(A(I,.199,.081),A(I,.199,.135),.009,.031,16178867),e.tube(A(I,.199,.135),A(I,.199,.173),.031,.008,v===1?14719551:12273200)}}function w3(e,t,n,o){let{sin:r,cos:a}=Math,f=15785138,l=3693920,m=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,f],[.139,.107,f],[.125,.172,f],[.096,.197,f],[.102,.201,l],[.101,.21,l],[.09,.216,f],[.062,.23,f],[0,.235,f]];e.grid(u.length-1,28,(A,c,s,d)=>{let[h,g,v]=u[d],I=-A*Tt;e.point(ge(t+h*a(I),n+g,o+h*r(I)),v,.91+.16*a(I)+.07*r(2*I))}),e.tube(ge(t,n+.228,o),ge(t,n+.256,o),.015,.019,m),e.blob(t,n+.261,o,.035,.015,.035,m),e.grid(12,12,(A,c)=>{let s=A*Tt,d=.052-.032*c+.006*c**12;e.point(ge(t-.091-.144*c+.69*d*r(s),n+.073+.13*c-.021*r(Tt*c)+.73*d*r(s),o+d*a(s)),c>.95?l:f,.92+.14*r(s))}),e.tube(ge(t-.235,n+.203,o),ge(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(A,c)=>{let s=Math.PI*c,d=Tt*A,h=c>.33&&c<.67,g=h?.017:.006;e.point(ge(t+a(d)*g,n+.15+(.209+g*r(d))*r(s),o+(.132+g*r(d))*a(s)),h?m:l,.91+.22*r(d))})}var fo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},tn={creel:{f:-.05,r:-(fo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},rl=(e,t,n)=>Math.max(t,Math.min(n,e));function Cu(e,t,n,o,r,a,f=.09){let l=Math.cos(o),m=Math.sin(o),u=[];for(let[g,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let I=g*a/2,E=v*r/2;u.push({lf:I,lr:E,g:e(t+I*l-E*m,n+I*m+E*l)})}let A=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),c=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),s=rl(Math.atan(A),-f,f),d=rl(Math.atan(c),-f,f),h=-1/0;for(let g of u)h=Math.max(h,g.g-(g.lf*Math.tan(s)+g.lr*Math.tan(d)));return{f:t,r:n,y:h,yaw:o,tiltF:s,tiltR:d}}function Su(e,t=.02){let n=fo.log,o={},r=(c,s)=>{let d=-1/0;for(let h=0;h<=8;h++){let g=c+(s-c)*h/8;d=Math.max(d,e(0,g))}return d},a=r(-n.len/2,0),f=r(0,n.len/2),l=a+n.axisUp-n.sink,m=f+n.axisUp-n.sink,u=Math.atan2(m-l,n.len/2),A=(l+m)/2;o.log={f:0,r:0,y:A-n.axisUp,pitch:u,axisY:A},o.seat={f:0,r:0,y:A+n.r},o.creel=Cu(e,tn.creel.f,tn.creel.r,tn.creel.yaw,fo.creel.w,fo.creel.d),o.kit=Cu(e,tn.kit.f,tn.kit.r,tn.kit.yaw,fo.kit.w,fo.kit.d);{let c=fo.net,s=-(n.len/2-c.hoop/2+.13),d=n.r+c.handleR,h=c.rests,g=Math.hypot(h,d),v=h,I=e(-v,s),E=A-I;for(let p=0;p<6;p++)v=Math.sqrt(Math.max(.01,g*g-E*E)),I=e(-v,s),E=A-I;let x=Math.atan2(E,v),b=Math.asin(rl(d/g,-1,1)),w=x+b;o.net={butt:{f:-v,r:s,y:I},up:w,toward:1,hoop:c.hoop,handle:c.handle,reach:h,contact:{f:-v+h*Math.cos(w),y:I+h*Math.sin(w)}}}{let c=fo.rod,s=.62,d={f:.35,r:s},h={f:1.4,r:s+.28},g=e(d.f,d.r),v=e(h.f,h.r),I={f:d.f-.05,r:d.r-.01,y:g+c.butt},E={f:h.f,r:h.r,y:v+c.rest},x=Math.hypot(E.f-I.f,E.r-I.r),b=E.y-I.y,w=Math.atan2(b,x),p=Math.atan2(E.r-I.r,E.f-I.f),i=Math.hypot(x,b)/c.len,y=C=>{let S=C*c.len,R=Math.max(0,C-i),k=.06*R*R/(1-i)**2;return{f:I.f+Math.cos(w)*Math.cos(p)*S,r:I.r+Math.cos(w)*Math.sin(p)*S,y:I.y+Math.sin(w)*S-k}};o.rod={butt:I,pitch:w,az:p,atRest:i,len:c.len,at:y,tip:y(1)},o.rests=[d,h].map((C,S)=>{let R=Math.hypot(C.f-I.f,C.r-I.r)/Math.cos(w)/c.len,k=y(R),z=S?v:g;return{f:k.f,r:k.r,g:z,u:R,h:k.y-z-(S?.0105:.0155)}});let B=o.rod.tip;o.float={f:B.f,r:B.r,y:B.y-c.hang},o.line={pts:[B,{f:B.f,r:B.r,y:o.float.y+.14}]}}return o}var{sin:yt,cos:ro,PI:Bo,min:Ss,max:Wr,abs:Ms}=Math,Vo=Bo*2,Bn=(e,t,n)=>new X(e,t,n),Cs=(e,t,n)=>e+(t-e)*n,Gr=(e,t,n)=>{let o=Ss(1,Wr(0,(n-e)/(t-e)));return o*o*(3-2*o)},Mu=0,Qu=1,Zi=3,al=4,E3=5,Ru=6,sl=7,xr=fo.log.len/2,b3=fo.log.r,B3=e=>-xr+.03+.014*yt(2*e+.6)+.008*yt(5*e+2),I3=e=>xr-.026+.01*yt(4*e)+.006*yt(9*e+1);function ku(e,t){let n=Wr(0,ro(t)),o=Wr(0,-ro(t)),r=Wr(0,e),a=Gr(2.35,2.05,Ms(t))*Gr(-.2,-.12,e)*Gr(.62,.56,e),f=1-.75*a,l=Wr(Gr(-.012,.012,B3(t)-e),Gr(-.012,.012,e-I3(t)));return b3+.01*r+.08*r*r+.014*n*Gr(-.45,-.1,e)+.024*o*o-.01*l-.009*a*Gr(.35,.9,Ms(t))+f*(.005*yt(3*t+1.3+e*2.1)+.003*yt(5*t-e*3.4)+(1-l)*.005*yt(t*23+2.2*yt(e*7+t*2))*(.4+.6*yt(e*11+t*5)**2))}var il={r:.24,rim:.375,lid:.05,stakes:28,rows:29},vr=e=>{let t=e/il.rim;return Cs(.176,.214,t)+.064*yt(Bo*Ss(1,t**.8))**.9-.006};function C3(e){let t=Ei(),n=e.log.pitch,o=Bn(0,yt(n),ro(n)),r=Bn(0,ro(n),-yt(n)),a=Bn(0,e.log.axisY,0),f=(x,b,w)=>{let p=a.clone().addScaledVector(o,x).addScaledVector(r,w*ro(b));return p.x+=w*yt(b),[p.x,p.y,p.z]},l=e.creel,m=Bn(ro(l.yaw),Math.tan(l.tiltF),yt(l.yaw)).normalize(),u=Bn(-yt(l.yaw),Math.tan(l.tiltR),ro(l.yaw)).normalize(),A=u.clone().cross(m).normalize(),c=m.clone().cross(A).normalize(),s=c.clone().cross(A),d=(x,b,w)=>{let p=Bn(l.f,l.y,l.r).addScaledVector(c,b*ro(x)).addScaledVector(A,w).addScaledVector(s,b*yt(x));return[p.x,p.y,p.z]},h=Math.atan2(-s.x*.85-s.z*-.3,-c.x*.85-c.z*-.3),g=x=>{let b=(S,R,k)=>{let z=t.count;return t.net(S,R,k),z};t.id=0,b(x?40:8,x?68:16,(S,R)=>{let k=Cs(-xr,xr,R),z=S*Vo-Bo;t.put(f(k,z,ku(k,z)),k,z,Mu)});for(let S of[-1,1])t.id=S<0?0:1,t.net(x?3:1,x?48:16,(R,k)=>{let z=R*Vo*-S-Bo,M=ku(S*xr,z)*k;t.put(f(S*(xr+.0012*(1-k)*yt(z*3)),z,M),M*yt(z),M*ro(z),Qu)});{let S=[-.34,2.36,.19],R=Bn(...f(-.42,2.36,.6)).sub(Bn(...f(...S))).normalize(),k=f(...S),z=x?16:6;t.id=2,t.turned(k,[R.x,R.y,R.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],Mu,z,M=>1+.05*yt(3*M+1)),t.id=3,t.turned(k,[R.x,R.y,R.z],[[.15,.036],[.1515,.018],[.151,2e-4]],Qu+.5,z)}let{rim:i,stakes:y,rows:B}=il;t.id=0,t.net(x?6:3,x?28:12,(S,R)=>{let k=Cs(.004,i,R);t.put(d(-S*Vo,vr(k)-.0085,k),S,R,x?E3:Zi+.5)});let C=S=>i+.01+il.lid*(1-(S/.222)**2);if(!x)t.net(3,12,(S,R)=>{let k=.226*(1-R);t.put(d(-S*Vo,k,C(k)),S,R,Zi+.5)});else{let S=(i-.016)/B,R=2,k=2,z=(D,Q,N,F,_,L)=>{t.id=D,t.net(R,F,(P,H)=>{let G=P*Vo,O=ro(Bo*(y*P+D)),U=(H-.5)*Bo,[J,q,W,V]=N,ee=L*O;t.put(d(-G,J(q)+(W?ee+.0052*ro(U):_*yt(U)*.5),q+(W?yt(U)*_*.56:0)+(W?0:ee+.005*ro(U))),P*J(q)*Vo,H,Zi+.49*(.5+.5*O))})};for(let D=0;D<B;D++)z(D,0,[vr,.01+S*(D+.5),1,0],y*k,S,.0042);for(let D=0;D<y;D++){let Q=-D/y*Vo;t.id=D,t.cord(Array.from({length:6},(N,F)=>{let _=.004+(i-.004)*F/5;return d(Q,vr(_),_)}),.004,al,4)}for(let[D,Q,N,F]of[[vr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(L,P)=>{let H=P/72*Vo,G=H*F+_*Vo/3;return d(-H,D+N*.72*ro(G),Q+N*.72*yt(G))}),N*.78,al,3);for(let D=0;D<12;D++){let Q=.216-D*.0172;t.id=60+D,t.net(2,y*k,(N,F)=>{let _=N*Vo,L=ro(Bo*(y*N+D)),P=(F-.5)*Bo,H=Wr(.002,Q+yt(P)*.0098);t.put(d(-_,H,C(Q)+.0034*L*Ss(1,Q/.06)+.0046*ro(P)+(Q-H)*.3),N*Q*Vo,F,Zi+.49*(.5+.5*L))})}for(let D=0;D<2;D++)t.id=80+D,t.cord(Array.from({length:33},(Q,N)=>{let F=N/32,_=.01+.056*yt(Bo*F)**.62,L=(F-.5)*.17,P=F*26+D*Bo,H=h+Bo/2,G=.0052*ro(P),O=C(Ms(L))-.008+_+.0052*yt(P);return d(H+Math.atan2(G,L),Math.hypot(L,G),O)}),.0052,al,5);let M=(D,Q,N,F)=>{t.id=F;let _=D.length-1,L=0,P=D.map(H=>Bn(...H));t.net(_,5,(H,G,O,U)=>{let J=P[Ss(_,U+1)].clone().sub(P[Wr(0,U-1)]).normalize(),q=Bn(l.f,l.y+.2,l.r),W=P[U].clone().sub(q);W.addScaledVector(J,-W.dot(J)).normalize();let V=J.clone().cross(W);!O&&U&&(L+=P[U].distanceTo(P[U-1]));let[ee,oe]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],ae=P[U].clone().addScaledVector(V,ee*Q).addScaledVector(W,oe);t.put([ae.x,ae.y,ae.z],L,ee,N)})},T=[];for(let D=0;D<=26;D++){let Q=Cs(-.222,.222,D/26);T.push(d(Q<0?h+Bo:h,Ms(Q),C(Ms(Q))+.0105))}for(let D of[-.017,0,.02,.045,.073,.099,.121]){let Q=i-D;T.push(d(h,vr(Ss(Q,i))+(D<.005?.015:.0118)+(D>.11?.003:0),Q))}M(T,.0135,Ru,0);{let D=i-.063,Q=vr(D)+.015,N=.0205/Q,F=[[-N,-.0125],[N,-.0125],[N,.0125],[-N,.0125],[-N,-.0125]];t.id=0,t.cord(F.map(([_,L])=>d(h+_,Q,D+L)),.0021,sl,6),t.cord([[-N*.1,.0125],[0,0],[N*.05,-.014]].map(([_,L])=>d(h+_,Q+.0022,D+L)),.0014,sl,5)}M(Array.from({length:41},(D,Q)=>{let N=Q/40,F=h+Cs(-1.62,1.5,N),_=i-.017-.225*yt(Bo*N)**.75-.018*N;return d(F,vr(_)+.011+.006*yt(Bo*N),_)}),.0125,Ru,1);for(let[D,Q]of[[h-1.62,i-.017],[h+1.5,i-.035]])t.id=1,t.cord(Array.from({length:17},(N,F)=>{let _=F/16*Vo;return d(D+ro(_)*.0165/.22,vr(Q)+.0125,Q+yt(_)*.0165)}),.0023,sl,6)}};g(!0);let v=t.index.length;g(!1);let I=t.mesh("","",null,"","").geometry,E=I.index.array;return{geometry:I,near:new we(E.slice(0,v),1),far:new we(E.slice(v),1)}}function Tu(e,t,n){let{geometry:o,near:r,far:a}=C3(t),f=new Et({side:ot,fog:!0});o.setIndex(r),f.name="log-and-creel",n(f);let l=f.onBeforeCompile,m=f.customProgramCacheKey.bind(f);f.onBeforeCompile=(A,c)=>{l.call(f,A,c),A.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),A.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+S3+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},f.customProgramCacheKey=()=>m()+"|log-and-creel";let u=new Ce(o,f);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var S3=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(xr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(xr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var M3=e=>.8*Math.min(1,5/Math.max(e,.1)),St={x:42.45,z:-12.6},In={x0:St.x-4.5,x1:St.x+9.5,z0:St.z-12,z1:St.z+12},Du=fo.log.len/2,on={f:.42,r:.32,w:.28},cl={f:2.6,r:.15,w:.45},Qs=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Q3=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${St.x.toFixed(3)}, ${St.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-Du).toFixed(3)}), vec2(0.0, ${Du.toFixed(3)})) - ${(fo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${Qs(tn.creel)}), dKit = length(q - ${Qs(tn.kit)});
  float dPath = stationSeg(q, vec2(${on.f}, 0.0), vec2(${cl.f}, ${cl.r})) - ${cl.w};
  vec2 rug = abs(q - ${Qs(qo)}) - vec2(${qo.halfF}, ${qo.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${on.f}, ${-on.r}), vec2(${on.f}, ${on.r})) - ${on.w},
              min(dRug,min(dCreel - ${(fo.creel.w/2+.02).toFixed(3)}, dKit - ${(fo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,ll=(e,t,n,o,r,a)=>{let f=r-n,l=a-o,m=Math.max(0,Math.min(1,((e-n)*f+(t-o)*l)/(f*f+l*l)));return Math.hypot(e-n-f*m,t-o-l*m)};function R3(e,t){let n=ll(e,t,on.f,-on.r,on.f,on.r)-on.w,o=ll(e,t,-.21,.55,2.3,-.09)-.18,r=ll(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var k3="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",zu="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",_u="// STATION_ROOT_SCALE";function Lu({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(b,w,p)=>new X(St.x+b,w,St.z+p),a=[],l=Math.ceil((In.x1-In.x0)/.5),m=Math.ceil((In.z1-In.z0)/.5),u=Array.from({length:l*m},()=>[]),A=(b,w)=>[Math.floor((b-In.x0)/.5),Math.floor((w-In.z0)/.5)];function c(b){let w=b.geometry.attributes.position,p=b.geometry.index;if(!w)return;b.updateWorldMatrix(!0,!1);let i=[new X,new X,new X],y=p?p.count:w.count;for(let B=0;B<y;B+=3){for(let N=0;N<3;N++)i[N].fromBufferAttribute(w,p?p.getX(B+N):B+N).applyMatrix4(b.matrixWorld);let C=Math.min(i[0].x,i[1].x,i[2].x),S=Math.max(i[0].x,i[1].x,i[2].x),R=Math.min(i[0].z,i[1].z,i[2].z),k=Math.max(i[0].z,i[1].z,i[2].z);if(S<In.x0||C>In.x1||k<In.z0||R>In.z1)continue;let z=a.length;a.push(i.map(N=>[N.x,N.y,N.z]));let[M,T]=A(C,R),[D,Q]=A(S,k);for(let N=Math.max(0,M);N<=Math.min(l-1,D);N++)for(let F=Math.max(0,T);F<=Math.min(m-1,Q);F++)u[F*l+N].push(z)}}function s(b,w,p=!1){let[i,y]=A(b,w);if(i<0||y<0||i>=l||y>=m)return p?n:null;let B=-1/0,C=1/0,S=n;for(let R of u[y*l+i]){let[k,z,M]=a[R],T=(z[2]-M[2])*(k[0]-M[0])+(M[0]-z[0])*(k[2]-M[2]);if(Math.abs(T)>1e-12){let D=((z[2]-M[2])*(b-M[0])+(M[0]-z[0])*(w-M[2]))/T,Q=((M[2]-k[2])*(b-M[0])+(k[0]-M[0])*(w-M[2]))/T,N=1-D-Q;D>=-1e-6&&Q>=-1e-6&&N>=-1e-6&&(B=Math.max(B,D*k[1]+Q*z[1]+N*M[1]))}if(p)for(let D of a[R]){let Q=(D[0]-b)**2+(D[2]-w)**2;Q<C&&(C=Q,S=D[1])}}return B>-1/0?B:p?S:null}let d=(b,w)=>s(b,w,!0),h=(b,w=16777215)=>{let p=new Et({map:b,color:w,side:ot,fog:!0});return t(p),p},g=(b,w)=>{let p=[],i=[],y=[],B=[],C=new X,S=new Aa;for(let M of w)M.updateMatrixWorld(!0),M.traverse(T=>{if(!T.isMesh)return;let{position:D,normal:Q,color:N}=T.geometry.attributes,F=p.length/3,_=T.material.color;S.getNormalMatrix(T.matrixWorld);for(let L=0;L<D.count;L++)p.push(...C.fromBufferAttribute(D,L).applyMatrix4(T.matrixWorld)),i.push(...C.fromBufferAttribute(Q,L).applyMatrix3(S).normalize()),y.push(_.r*(N?N.getX(L):1),_.g*(N?N.getY(L):1),_.b*(N?N.getZ(L):1));for(let L of T.geometry.index.array)B.push(F+L);T.geometry.dispose()});let R=new et;R.setIndex(B),R.setAttribute("position",new Ye(p,3)),R.setAttribute("normal",new Ye(i,3)),R.setAttribute("color",new Ye(y,3));let k=h(null);k.vertexColors=!0;let z=new Ce(R,k);return z.name=b,z},v=new Ot;v.name="fishing_station";async function I(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let b=Su((F,_)=>d(St.x+F,St.z+_),n);v.add(x.seat=Tu(St,b,t));let w=LA({material:F=>new Et({...F,fog:!0}),light:t});w.draw((F,_)=>{let L=b.rod.at(F);return _.set(St.x+L.f,L.y,St.z+L.r)});let p=new Ot,i=new Et({color:7230779}),y=b.rod.az,B=new X(-Math.sin(y),0,Math.cos(y));for(let F of b.rests){let _=r(F.f,F.g+F.h,F.r),L=new Ce(new xn(.011,.014,F.h+.1,6),i);L.position.copy(_).add(new X(0,-(F.h+.1)/2,0)),p.add(L);for(let P of[-1,1]){let H=new X(0,1,0).addScaledVector(B,P*.75).normalize(),G=new Ce(new xn(.006,.009,.07,5),i);G.position.copy(_).addScaledVector(H,.035),G.quaternion.setFromUnitVectors(new X(0,1,0),H),p.add(G)}}let C=new yA(new et().setFromPoints(b.line.pts.map(F=>r(F.f,F.y,F.r))),new xA({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=r(b.line.pts[0].f,b.line.pts[0].y,b.line.pts[0].r),R=new X;C.onBeforeRender=(F,_,L)=>{C.material.opacity=M3(R.setFromMatrixPosition(L.matrixWorld).distanceTo(S))};let k=new Ce(_A(12),new Et({color:16777215})),z=b.line.pts[1];k.scale.setScalar(b0),k.position.copy(r(z.f,z.y-zA*b0,z.r));let M=w.group.children[0];w.group.remove(M);let T=g("rod_fittings",[w.group,k]),D=g("rod_rests",[p]);for(let F of[M,T,D])F.castShadow=!0;M.frustumCulled=!0,v.add(M,T,D,C),x.resting=[M,T,C];let Q=[],N=[];for(let F of a){let _=F.map(L=>R3(L[0]-St.x,L[2]-St.z));if(!(Math.max(..._)<.01&&!F.some(L=>Math.abs(L[0]-St.x)<2.2&&Math.abs(L[2]-St.z)<2.1)))for(let L=0;L<3;L++)Q.push(F[L][0],F[L][1]+.012,F[L][2]),N.push(_[L])}if(Q.length){let F=new et;F.setAttribute("position",new Ye(Q,3)),F.setAttribute("aWorn",new Ye(N,1)),F.computeVertexNormals();let _=new Et({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let L=_.onBeforeCompile,P=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(G,O)=>{L.call(_,G,O),G.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),G.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+G.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${St.x},${St.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${Qs(qo)}) - vec2(${qo.halfF},${qo.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${Qs(tn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},_.customProgramCacheKey=()=>P()+"|worn";let H=new Ce(F,_);H.renderOrder=1,v.add(H)}return x.picnic=Iu(St,d,b,t),v.add(x.picnic),e.add(v),x.picnic.updateWorldMatrix(!0,!1),x.layout=b,console.info(`station: seat ${b.seat.y.toFixed(2)} m (${(b.seat.y-d(St.x,St.z)).toFixed(2)} over the turf), log pitched ${(b.log.pitch*57.3).toFixed(1)} deg, net at ${(b.net.up*57.3).toFixed(0)} deg, rod ${(b.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),b}function E(b,w=()=>null){let p=0,i=(B,C)=>{if(!B||B.userData.station)return;B.userData.station=!0;let S=B.onBeforeCompile,R=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S.call(B,k,z);for(let[M,T]of C){if(!k.vertexShader.includes(M)){console.warn("station: meadow anchor missing in",B.name||B.type,M);continue}k.vertexShader=k.vertexShader.replace(M,M+T)}k.vertexShader=Q3+k.vertexShader,C[0][0]===_u&&k.fragmentShader?.includes("vEntryRest")&&(k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${St.x}, ${St.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},B.customProgramCacheKey=()=>R()+"|station",B.needsUpdate=!0,p++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return b.traverse(B=>{if(!B.isMesh)return;let C=B.material?.name||"";if(/blade/i.test(C))for(let S of[B.material,w(B.material)])i(S,[[_u,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[k3," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(i(B.material,[[zu,y]]),i(B.customDepthMaterial,[[zu,y]]))}),p}let x={sampleGround:c,build:I,clearMeadow:E,ground:d,turfAt:s,group:v,layout:null,resting:[],SEAT:St,footprint:{...St,rug:qo,creel:tn.creel}};return x}var Fu=`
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
 float amplitude=min(.34,max(0.0,uFlutter)*.075)*gust;
 float flutter=sin(uWt*rate+phase)*.65+sin(uWt*(rate*1.731)+phase*.37)*.35;
 float twist=sin(uWt*(4.0+9.0*fract(seed*93.1))+phase*1.31)*.7
            +sin(uWt*19.3+phase*2.9)*.3;
 return leafAxisRotation(crossAxis,amplitude*flutter)*leafAxisRotation(vein,amplitude*.65*twist);
}
`;var{sin:Hu,cos:fl,tan:T3,abs:D3,min:ec,max:z3}=Math,Dt=(e,t,n)=>new X(e,t,n),Da=.3176,tc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),Nu=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),qn={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},yr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},qt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},Vn={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},_3=90,L3=dr;function Pu(e=Dt(1,1,1),t=!1,n=()=>qt.foot){let{piece:o,bolt:r,mesh:a}=ma(e,t,_3),f=Dt(1,0,0),l=Dt(0,fl(Da),-Hu(Da));tc.forEach((c,s)=>o(1+s,Dt(-c.l+.004*s,c.y,c.z),Dt(c.l-.003*s,c.y,c.z),Dt(0,0,1),c.w,c.t,{r:.014,rows:26,dark:(d,h,g,v)=>{let I=v>.3?s<2:v<-.3?s>0:!1,E=(h+c.t)/(2*c.t);return(I?1-.72*ec(1,E*1.8):1)*(h>0?.72:1)}})),Nu.forEach((c,s)=>o(4+s,Dt(-c.l,c.y,c.z),Dt(c.l,c.y,c.z),l,c.w,c.t,{r:.014,rows:s?26:46,dark:(d,h,g,v)=>v<-.3&&s<2?.62:v>.3&&s>0?.8:1}));for(let c of[-1,1]){let s=T3(Da),d=h=>Dt(c*qn.x,h,qn.z0-s*1.013*h);o(c>0?7:8,d(qn.y[0]),d(qn.y[1]),f,qn.w,qn.t,{rows:14,r:.013,dark:(h,g,v,I,E)=>((qn.y[0]+qn.y[1])/2+v*fl(Da)<-.1?.72:1)*(E<-.3||E>.3?1:.94)}),o(c>0?9:10,Dt(c*yr.x,yr.y,yr.z[0]),Dt(c*yr.x,yr.y,yr.z[1]),f,yr.w,yr.t,{rows:8,dark:()=>.62}),qt.z.forEach(([h,g],v)=>{let I=w=>Dt(c*qt.x,w,h+g*(qt.from-w)),E=()=>{let w=qt.foot;for(let p=0;p<4;p++)w=z3(qt.foot-.6,ec(qt.foot,n(c*qt.x,h+g*(qt.from-w))-.05));return w},x=E(),b=I(qt.top).distanceTo(I(x))/2;o(11+v*2+(c>0?0:1),I(qt.top),I(x),f,qt.w,qt.t,{rows:8,r:.013,dark:(w,p,i)=>.66+.34*ec(1,(i+b)/.1)})}),o(c>0?15:16,Dt(c*Vn.x,Vn.y,Vn.z[0]),Dt(c*Vn.x,Vn.y,Vn.z[1]),f,Vn.w,Vn.t,{rows:7,r:.01,caps:[0,0],dark:(h,g,v)=>.7+.3*ec(1,(.2875-D3(v)-.055)/.05)})}let m=0,u=Dt(0,Hu(Da),fl(Da));for(let c of[-1,1]){for(let[s,d]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of d)r(Dt(c*(.872+.006*L3(m)),tc[s].y+tc[s].t-4e-4,tc[s].z+h),Dt(0,1,0),m++);Nu.forEach((s,d)=>{for(let h of d<2?[-.055,.055]:[0])r(Dt(c*qn.x,s.y,s.z).addScaledVector(l,h).addScaledVector(u,s.t-4e-4),u,m++)});for(let s of[-.288])for(let[d,h]of qt.z)r(Dt(c*(qt.x+qt.w-4e-4),s,d+h*(qt.from-s)),Dt(c,0,0),m++);for(let s of[-.119,.426])r(Dt(c*(qt.x+qt.w-4e-4),Vn.y,s),Dt(c,0,0),m++)}let A=a();return A.computeBoundingSphere(),A.boundingBox=new ct(Dt(-1.081,-.841,-.567),Dt(1.08,.839,.564)).applyMatrix4(new je().makeScale(1/e.x,1/e.y,1/e.z)),A}var Gu=pa+`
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


float benchEdge(vec4 o,vec4 h){
  float id=floor(o.w+.5); if(id>16.5||h.w<.5)return 0.;
  float px=length(fwidth(o.xyz)),w=max(.0095,px*.62),top=id<3.5?h.y+o.z:id<6.5?h.x-o.y:9.,side=id<6.5?h.z-o.x:h.x-o.y;
  if(id>6.5&&id<8.5&&o.z<.02)side=9.;
  float broken=smoothstep(.30,.56,bnNoise(vec2(o.x*5.+id*7.,id*3.1+o.y*4.))),far=smoothstep(.004,.030,px);
  float v=id<6.5?w:min(w,h.x*.62);
  return max(1.-smoothstep(w*.45,w,top),.85*(1.-smoothstep(v*.45,v,side)))*mix(broken*(1.-smoothstep(.006,.019,min(max(h.x-abs(o.y),h.y-abs(o.z)),max(h.z-abs(o.x),min(h.x-abs(o.y),h.y-abs(o.z)))))),1.,far);
}
`;function Wu(e,t,n,o,r){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{uBenchSun:t,uBenchLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),a.vertexShader=`uniform mat4 uShMatrix; uniform vec3 uBenchSun; uniform float uBenchLive; attribute vec4 oak, oakHalf; varying vec3 vBenchNormal; varying vec4 vShCoord, vOak, vOakHalf;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBenchNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
      vOak=oak; vOakHalf=oakHalf;
      vec3 benchWorld=(modelMatrix*vec4(position,1.)).xyz;

      float skim=1.-clamp(dot(vBenchNormal,normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive))),0.,1.);
      vShCoord=uShMatrix*vec4(benchWorld+vBenchNormal*mix(.015,.055,skim),1.);`),a.fragmentShader=`uniform vec3 uBenchSun; uniform float uBenchLive; varying vec3 vBenchNormal; varying vec4 vOak, vOakHalf;
`+Gu+o+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uBenchSun,uBenchLive));
      float facing=sceneFacing(vBenchNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uBenchLive);
      float sunlight=facing*visibility;
      vec3 wood=benchOak(vOak,vOakHalf,vBenchNormal,smoothstep(.08,.78,sunlight));

      vec3 around=mix(vec3(.88,.96,.70),vec3(1.38,1.56,1.80),smoothstep(-.6,1.,vBenchNormal.y));
      outgoingLight=wood*mix(.60*around,vec3(1.48),pow(sunlight,1.12))*sceneShadowContrast(sunlight);
      outgoingLight=mix(outgoingLight,vec3(.46,.315,.175)*mix(.50,1.12,max(sunlight,.55*visibility)),.72*benchEdge(vOak,vOakHalf));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v759"}function oc(e,t,n){let{x:o,z:r,plate:a,arm:f,hood:l,glass:m,cage:u,foot:A,end:c}=t;e.userData.lantern=t;let s=e.onBeforeCompile,d=e.customProgramCacheKey.bind(e),h="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>d()+h,e.onBeforeCompile=(v,I)=>{s(v,I),v.uniforms.uGardenBrush=po(),v.vertexShader=`varying vec4 vLantern;
`+v.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${c}){
        float part=gl_VertexID<${f}?1.:gl_VertexID<${l}?2.:gl_VertexID<${m}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${A}?5.:6.;
        vec3 eye=cameraPosition-${n?"vSceneWorld":"gardenWorld"};
        vLantern=vec4(eye*mat3(modelMatrix),part);
        ${n?"vMill=position;":""}
      }
      #include <project_vertex>`),v.fragmentShader=`varying vec4 vLantern;
`+v.fragmentShader.replace("#include <opaque_fragment>",`
      if(vLantern.w>.5){
        vec3 p=${n?"vMill":"vPlank"}-vec3(${o.toFixed(5)},${n?"1.335":"1.645"},${r.toFixed(5)});
        const float height=${n?".215":".245"};
        float sun=${n?"sceneFacing(vSceneNormal,sceneKey)*sceneVisibility":"facing*visibility"};
        vec3 eye=normalize(vLantern.xyz);


        vec3 facet=cross(dFdx(p),dFdy(p));
        vec3 n=facet*inversesqrt(max(1e-25,dot(facet,facet))), ray=reflect(-eye,n);
        vec2 axis=n.xz*inversesqrt(max(dot(n.xz,n.xz),1e-6));
        float across=dot(p.xz,vec2(-axis.y,axis.x));

        float halfWidth=abs(dot(axis,p.xz))*${g};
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
      #include <opaque_fragment>`)}}var F3=[2.377,1.745,-8.098],H3=e=>e.toFixed(3),za=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${F3.map(H3).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:Or,sin:_a,cos:Ou,pow:Uu,max:Rs}=Math;function qu(e){let t=0;for(let n=0;n<e.count;n++){if(Or(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=mt.x[o<0?0:1],f=mt.z[r<0?0:1];Or(o-a)>.17||Or(r-f)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,f+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Vu(e,t,n){let f=[],l=[],m=[];function u(h,g,v,I,E){let x=h*e*.5,b=g*n*.5,w=Or(x),p=Or(b),i=.082,y=Rs(0,w-e*.5+i),B=Rs(0,p-n*.5+i),C=1-i/Rs(i,Math.sqrt(y*y+B*B)),S=Math.exp(-10*(x-.034)*(x-.034)),R=Uu(Rs(0,g),6),k=(L,P)=>Rs(0,1-Or(x-L)/P),z=R*(.023*k(-.49,.094)+.012*k(-.254,.042)+.027*k(.49,.061)+.009*k(.394,.092)),M=.0029*_a(17*x+7*b)+.002*_a(4*x-22*b+.7),T=Uu(Or(h),6),D=t*.5-I+M-.007*S-.003*R-z*E,Q=.0023*Ou(32*x+3*b)+.003*_a(12*x+7*b),N=x-h*(v+y*C)-h*T*(.006+.008*Ou(14*b)+.002*_a(19*b+D*74)),F=b-g*(v+B*C)-R*(.006+.01*S+Q+z*E*.69);f.push(N,D,F);let _=(.94+.027*_a(16*x+3*g)+.034*_a(3*x-8*b)+S*.106)*(1-.27*z/.024)*(1+.092*E);return l.push(.52*_,.437*_,.32*_),f.length/3-1}for(let h=0;h<=16;h++)for(let g=0;g<=36;g++){let v=u(2*g/36-1,2*h/16-1,.034,0,0);!g||!h||(g===1&&h===1||g===36&&h===16?m.push(v-37-1,v-1,v,v-37-1,v,v-37):m.push(v-37-1,v-1,v-37,v-37,v-1,v))}let A=[];for(let h=0;h<36;h++)A.push(h);for(let h=0;h<16;h++)A.push(h*37+36);for(let h=36;h>0;h--)A.push(592+h);for(let h=16;h>0;h--)A.push(h*37);let c=A;for(let[h,g,v]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let I=A.map(E=>u(2*(E%37)/36-1,2*Math.floor(E/37)/16-1,h,g,v));for(let E=0;E<I.length;E++){let x=(E+1)%I.length;m.push(c[E],c[x],I[E],c[x],I[x],I[E])}c=I}let s=u(0,0,0,t,0);for(let h=0;h<c.length;h++)m.push(c[h],c[(h+1)%c.length],s);let d=new et;return d.setAttribute("position",new Ye(f,3)),d.setAttribute("color",new Ye(l,3)),d.setIndex(m),d.computeVertexNormals(),d}function Ku(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=po(),o.vertexShader=`varying vec3 vStone;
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
      `)},e.customProgramCacheKey=()=>n()+"-limestone"}var Yu=`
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
}`;var N3=`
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
}`,P3=`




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
}`;function nc(e,t,n,o,r,a=null,f=!1){let l=f&&e.userData?.lantern;e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),f&&(m.uniforms.uTimber=Wo(),m.vertexShader=`varying vec3 vPlank;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),m.fragmentShader=`uniform mat4 modelMatrix;
`+za+Oo+Yu+P3+N3+`varying vec3 vPlank;
`+m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${l?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),f&&(m.uniforms.uGardenBrush=po()),a&&(m.uniforms.uSillFlowerDetail={value:a},m.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vSillUv=uv; vSillHeight=position.y;`),m.fragmentShader=`uniform sampler2D uSillFlowerDetail; varying vec2 vSillUv; varying float vSillHeight;
`+m.fragmentShader),m.vertexShader=m.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),m.vertexShader=`uniform mat4 uShMatrix; varying vec2 vGardenGround; varying vec3 vGardenNormal; varying vec4 vShCoord;
`+m.vertexShader.replace("#include <project_vertex>",`
      vGardenNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
      vec3 gardenWorld=(modelMatrix*vec4(transformed,1.)).xyz; vGardenGround=gardenWorld.xz;
      vShCoord=uShMatrix*vec4(gardenWorld+vGardenNormal*.025,1.);
      #include <project_vertex>`),m.fragmentShader=`uniform vec3 uGardenSun; uniform float uGardenLive; varying vec2 vGardenGround; varying vec3 vGardenNormal;
`+o+m.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 key=normalize(mix(vec3(.840,.242,.485),uGardenSun,uGardenLive));
      float facing=sceneFacing(vGardenNormal,key);
      shFaces=facing; float visibility=mix(1.,meadowShadow(),uGardenLive);
      outgoingLight=diffuseColor.rgb*(.72+.60*facing*visibility)*sceneShadowContrast(facing*visibility);
      ${f?"if(vPlank.z< -7.)outgoingLight+=diffuseColor.rgb*porchLight(vPlank,vGardenNormal*mat3(modelMatrix),1./gl_FragCoord.w)*1.7;":""}
      ${a?`

      vec3 detail=texture2D(uSillFlowerDetail,vSillUv).rgb;
      float value=max(detail.r,max(detail.g,detail.b));
      float pigmentDetail=.36+.86*smoothstep(.015,.72,value);
      float foliage=smoothstep(1.14,1.19,vSillHeight);
      outgoingLight*=mix(.96,pigmentDetail,foliage);`:""}
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+f,l&&oc(e,l,!1)}var G3=`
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
`;function ju(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=f=>{r(f),e.isMeshDepthMaterial||f1(f),Object.assign(f.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),f.vertexShader=G3+f.vertexShader,f.vertexShader=f.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),f.vertexShader=f.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),f.vertexShader=f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var W3=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp"],O3=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Ao=new Set(W3.filter(e=>!O3.has(e))),Ju=[...Ao].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var qr=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,Ur=16,nn={rect:{value:Array.from({length:Ur},()=>new wt(0,0,-1,-1))},no:{value:new Float32Array(Ur)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(Ur)},n:0},ks=[];function Xu(e,t=!1,n=-3.52,o=1.47){if(nn.n>=Ur)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,f={rect:null,wall:0,kind:t?1:0,no:nn.n++};a<r?(f.rect=[e.min.x,e.min.y,e.max.x,e.max.y],f.wall=e.min.z>n?0:1):(f.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],f.wall=e.min.x<o?2:3),ks.push(f),ks.sort((l,m)=>l.wall-m.wall||l.no-m.no),ks.forEach((l,m)=>{nn.rect.value[m].fromArray(l.rect),nn.kind.value[m]=l.kind,nn.no.value[m]=l.no}),nn.span.value.forEach((l,m)=>l.set(ks.filter(u=>u.wall<m).length,ks.filter(u=>u.wall<=m).length))}var $u=`uniform vec4 uHwOpen[${Ur}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${Ur}], uHwOpenKind[${Ur}];
`,Zu=`{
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
}`,ed=`{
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
}`,td=`{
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
}`,od=`{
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
}`,U3=`
vec3 oiledPlank(vec3 c,float mean,vec2 p,float id,float fine){
  float art=clamp(dot(c,vec3(.2126,.7152,.0722))/mean,.30,1.45), shift=17.*id;
  float sway=.010*sin(p.y*2.3+id*1.9)+.006*hwNoise(vec2(p.y*3.1,id*5.));
  float figure=hwNoise(vec2((p.x+sway)*46.+shift,p.y*.9+id*3.)), pores=hwNoise(vec2((p.x+sway)*620.+shift,p.y*9.)), wash=hwNoise(vec2(p.x*9.+shift,p.y*1.7+id));
  vec3 oak=mix(vec3(.300,.098,.022),vec3(.640,.270,.072),clamp(.62+.30*(figure-.5)+.26*(wash-.5)+.26*(hwNoise(vec2(id*7.3,2.1))-.5),0.,1.));
  oak*=1.-.12*fine*smoothstep(.62,.92,pores);
  return oak*1.4*mix(1.,art,.34);
}
`,q3=`{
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
}`;function nd(e,t){let n=new ke(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=Wo(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?za:"")+Oo+qr+U3+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+q3+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var rd=Ao.has("house");function ad(e,t,n,o,r,a,f=!1){let l=m=>new t.Color(...m.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=m=>{Object.assign(m.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:l(f?[103,106,98]:rd?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(f?[43,47,43]:rd?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(f?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),m.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),m.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+qr+r+m.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 n=normalize(vChimneyNormal);
   vec3 key=normalize(mix(vec3(.840,.242,.485),uChimneySun,uChimneyLive));
   float facing=smoothstep(-.025,.72,dot(n,key));
   shFaces=facing; float visibility=mix(1.,meadowShadow(),uChimneyLive);
   vec3 pigment=mix(vec3(1.),clamp(diffuseColor.rgb/uChimneyMedian,vec3(.48),vec3(1.48)),${f?".94":".22"});
   outgoingLight=mix(mix(uChimneyShade,uChimneyLit,.09),uChimneyLit,facing*visibility)*pigment*sceneShadowContrast(facing*visibility);

   outgoingLight*=mix(vec3(1.),vec3(1.75,2.0,2.65)*(.90+.16*n.y),smoothstep(.25,.8,dot(n.xz,vec2(-.765,-.644)))*(1.-facing*visibility)*uChimneyLive);
   ${f?"":od}
   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"weathered-chimney-v568-plain-"+f}var sd=`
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
`;var zo=.05,Kn=800,La=720,Fa=-12,Ts=-20,{smoothstep:id}=Ct;function rc(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function ac(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function cd(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(Kn*La*2);function r(u,A,c,s,d){let h=(u-Fa)/zo-.5,g=(A-Ts)/zo-.5;for(let v=Math.max(0,Math.ceil(g-11));v<=Math.min(La-1,g+11);v++)for(let I=Math.max(0,Math.ceil(h-11));I<=Math.min(Kn-1,h+11);I++){let E=(I-h)*zo,x=(v-g)*zo,b=E*c+x*s,w=x*c-E*s,p=1-b*b*20-w*w*64,i=1-b*b*3.45-w*w*5.4,y=2*(v*Kn+I);p>0&&(o[y]+=d*p*p),i>0&&(o[y+1]+=d*i*i)}}for(let[u,A]of e.entries()){let c=0,s=A.slice(1).map(([g,v],I)=>{let[E,x]=A[I],b=g-E,w=v-x,p=Math.hypot(b,w);return c+=p,{x:E,z:x,u:b/p,v:w/p,start:c-p,end:c}}),d=[132,48,138][u],h=[4.3,3.1,1.35][u];for(let g=0;g<d;g++){let v=g%9===0,I=(n()+n()+n()-1.5)*.78+(v?(g%2?1:-1)*1.13:0),E=6.283*n(),x=.51+.21*n(),b=g%2?1:-1,w=0,p=c-n()**2*h;for(let i=n()*x;i<p;i+=x+.11*(n()-.5)){for(;i>s[w].end;)w++;let y=s[w],B=i-y.start,C=u===1?0:1-id(i,.15,2.2),S=ac(i,u)+.3*C,R=I+.19*Math.sin(E+i*1.12)+.13*(n()-.5),k=rc(i,u)+S*R+b*(.068+.042*n()),z=y.x+B*y.u-k*y.v,M=y.z+B*y.v+k*y.u;r(z,M,y.u,y.v,(v?.72:1)*(1-id(i,p-.85,p))),b=-b}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-Ts)/zo);u<La;u++){let A=Ts+(u+.5)*zo;for(let c=Math.floor((9-Fa)/zo);c<(12-Fa)/zo;c++){let s=Fa+(c+.5)*zo,d=Y1(s,A);if(!d)continue;let h=2*(u*Kn+c);a[h]=Math.max(a[h],Math.round(255*.73*d)),a[h+1]=Math.max(a[h+1],Math.round(255*.84*Math.sqrt(d)))}}o=null;let f=new Go(a,Kn,La,gn);f.minFilter=f.magFilter=Vt,f.needsUpdate=!0;let l=new wt(Fa,Ts,zo*Kn,zo*La);function m(u,A,c=0){let s=(u-Fa)/zo-.5,d=(A-Ts)/zo-.5,h=Math.floor(s),g=Math.floor(d);if(h<0||g<0||h>=Kn-1||g>=La-1)return 0;let v=(g*Kn+h)*2+c,I=v+2*Kn;return((a[v]*(1-s+h)+a[v+2]*(s-h))*(1-d+g)+(a[I]*(1-s+h)+a[I+2]*(s-h))*(d-g))/255}return{texture:f,frame:l,sample:m}}var ld=Ao.has("ground"),fd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],Ad=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],ud=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function V3(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let l=7.839999999999999;for(let m of[fd,ud,Ad])for(let u=1;u<m.length;u++){let[A,c]=m[u-1],[s,d]=m[u],h=s-A,g=d-c,v=h*h+g*g,I=Math.max(0,Math.floor((Math.min(A,s)-2.8-n)/r)),E=Math.min(t-1,Math.ceil((Math.max(A,s)+2.8-n)/r)),x=Math.max(0,Math.floor((Math.min(c,d)-2.8-o)/a)),b=Math.min(t-1,Math.ceil((Math.max(c,d)+2.8-o)/a));for(let w=x;w<=b;w++){let p=o+w*a-c;for(let i=I;i<=E;i++){let y=n+i*r-A,B=Math.max(0,Math.min(1,(y*h+p*g)/v)),C=y-B*h,S=p-B*g,R=C*C+S*S;if(R>=l)continue;let k=(w*t+i)*4;e[k]=Math.max(e[k],Math.round(255*(1-Ha(1.6,2.8,Math.sqrt(R)))))}}}}var Ha=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function K3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Al(e,t,n,o=0,r=0){let{N:a,x0:f,z0:l,cw:m,ch:u}=e;function A(h,g,v,I){let E=new Int32Array(a),x=new Float64Array(a),b=Math.floor(h*v+I);for(let w=0;w<a;w++){let p=(h+w*g)*v+I,i=Math.floor(p),y=p-i;E[w]=i-b,x[w]=y*y*(3-2*y)}return{first:b,index:E,weight:x,n:E[a-1]+2}}let c=A(f,m,t,o),s=A(l,u,n,r),d=new Float64Array(c.n*s.n);for(let h=0;h<s.n;h++)for(let g=0;g<c.n;g++)d[g+h*c.n]=K3(c.first+g,s.first+h);return(h,g)=>{let v=c.index[h]+s.index[g]*c.n,I=c.weight[h],E=s.weight[g],x=d[v]*(1-I)+d[v+1]*I,b=d[v+c.n]*(1-I)+d[v+c.n+1]*I;return x*(1-E)+b*E}}function Y3({N:e,cw:t,ch:n,h:o},r,a,f){let l=(t+n)*.25,m=Math.max(t,n);for(let u=0,A=0;u<e;u++)for(let c=0;c<e;c++,A++){let s=f[A]-a[A],d=Math.abs(s),h=s-Math.sign(s)*Math.min(l,d*.5);if(d<2*m&&c>0&&c<e-1&&u>0&&u<e-1){let g=(o[A+1]-o[A-1])/(2*t),v=(o[A+e]-o[A-e])/(2*n),I=Math.sqrt(g*g+v*v);if(I>.001){let E=Math.max(-d,Math.min(d,(r-o[A])/I));h+=(E-h)*(1-Ha(m,2*m,d))}}f[A]=Math.max(-8,Math.min(8,h))}return f}function dd(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:f,ch:l,h:m}=e,u=Math.hypot(f,l),A=w=>{let p=new Float32Array(o*o);for(let i=0;i<o*o;i++)p[i]=w(i)?1e9:0;for(let i=0;i<o;i++)for(let y=0;y<o;y++){let B=i*o+y;if(!p[B])continue;let C=p[B];y>0&&(C=Math.min(C,p[B-1]+f)),i>0&&(C=Math.min(C,p[B-o]+l),y>0&&(C=Math.min(C,p[B-o-1]+u)),y<o-1&&(C=Math.min(C,p[B-o+1]+u))),p[B]=C}for(let i=o-1;i>=0;i--)for(let y=o-1;y>=0;y--){let B=i*o+y;if(!p[B])continue;let C=p[B];y<o-1&&(C=Math.min(C,p[B+1]+f)),i<o-1&&(C=Math.min(C,p[B+o]+l),y<o-1&&(C=Math.min(C,p[B+o+1]+u)),y>0&&(C=Math.min(C,p[B+o-1]+u))),p[B]=C}return p},c=A(w=>m[w]>t),s=A(w=>!(m[w]>t)),d=Y3(e,t,c,s),h=new Uint8Array(o*o*4);V3(h,e);let g=Al(e,.075,.15,1.3,2.1),v=Al(e,.17,.3,5,9),I=Ao.has("band")?Al(e,.3,.3):null;for(let w=0;w<o;w++)for(let p=0;p<o;p++){let i=w*o+p,y=r+p*f,B=a+w*l,C=Math.max(p-1,0),S=Math.min(p+1,o-1),R=Math.max(w-1,0),k=Math.min(w+1,o-1),z=(m[w*o+S]-m[w*o+C])/((S-C)*f),M=(m[k*o+p]-m[R*o+p])/((k-R)*l),T=Math.sqrt(z*z+1+M*M),D=(-z*.84+.242-M*.485)/T,Q=Math.min(Math.max(1+.85*(D/.242-1),.75),1.3),N=.62*(g(p,w)-.5)+.38*(v(p,w)-.5);if(N=Math.tanh(4*N)*.5,Q*=1+.3*N,I){let U=Math.hypot(15.3,5.4),J=((y-11.5)*15.3+(B- -7.7)*5.4)/(U*U),q=-5.4/U,W=15.3/U,V=(y-11.5)*q+(B- -7.7)*W+2.5*(I(p,w)-.5),ee=Ha(-1,1.5,V)*(1-Ha(4,14,V))*Ha(-.1,.1,J)*(1-Ha(.92,1.12,J));Q*=1-.52*ee}let F=Math.min(1,Math.max(0,.5+(Q-1)/.84));h[i*4+1]=Math.round(Math.min(c[i]/6,1)*255),h[i*4+2]=Math.round(F*255),h[i*4+3]=Math.round((.5+d[i]/16)*255)}let E=new Go(h,o,o,Ro,co);E.magFilter=Vt,E.minFilter=Vt,E.generateMipmaps=!1,E.wrapS=E.wrapT=ca,E.flipY=!1,E.needsUpdate=!0;let x=new wt(r-.5*f,a-.5*l,o*f,o*l),b=cd([sc,ic,cc]);return{tex:E,wear:b,uniforms:{uTurf:{value:null},uBedTile:yn.bed,uTread:{value:b.texture},uTreadFrame:{value:b.frame},uTreeFoot:{value:new ke(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new wt},uStoneHalf:{value:new ke},uHomeFrame:{value:new wt},uHomeHalf:{value:new ke},uGround:{value:E},uGroundBox:{value:x}}}}function ul(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],f=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let m=0;m<l;m++){let u=m/l,A=u*u,c=A*u;t.push([0,1].map(s=>.5*(2*r[s]+(-o[s]+a[s])*u+(2*o[s]-5*r[s]+4*a[s]-f[s])*A+(-o[s]+3*r[s]-3*a[s]+f[s])*c)))}}return t.push(e[e.length-1]),t}var dl=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),sc=ul(fd),ic=ul(ud),cc=ul(Ad),rw=dl(sc),aw=dl(ic),sw=dl(cc),wr=Ju,Yn=ur+`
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
`;var _o={half:55,near:200,far:700},hd={tan:.012,max:.5},lc=e=>e.toFixed(4),Ds="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",pd=`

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
 float shK=4096./uShSize.x,texM=${lc(2*_o.half)}/uShSize.x,rFar=${lc(hd.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${lc(_o.far-_o.near)}*${lc(hd.tan)}/texM;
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
`,xo=wr+ur+`
uniform sampler2D uShMap;
uniform vec2 uShSize;
uniform float uShOn;
uniform float uShLite;
varying vec4 vShCoord;
${pd}vec3 sceneShadeTint(float lit){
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
`,j3=`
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
`,J3=`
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
`,md="vec3(.97815,0.,.20791)",zs=`
#ifdef SHADE_AT_POINTS
${wr}
uniform sampler2D uShMap; uniform vec2 uShSize; uniform float uShOn, uShLite; varying float vShade;
${pd}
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
`;function Cn(e,t,n,o,{wind:r=!1,turf:a=!1,glass:f=!1,roof:l=!1,bark:m=!1,soft:u=!1,stiff:A=!1,skim:c=!1,trim:s=!1,leafy:d=!1,houseCentre:h=null,bank:g=null,ground:v=null}={}){let I=!!e.userData.glints,E=e.onBeforeCompile,x=e.customProgramCacheKey.bind(e);e.onBeforeCompile=b=>{E(b),(a||m||s)&&(b.uniforms.uGardenBrush=po()),l&&(b.uniforms.uLimeTile=yn.lime),b.vertexShader=b.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(b.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(b.uniforms.uHouseCentre={value:h},b.uniforms.uTimber=Wo()),a&&v&&Object.assign(b.uniforms,v.uniforms),a&&v&&g&&Object.assign(b.uniforms,{uSea:g.level,uBankTime:g.time});let w=c&&g;w&&Object.assign(b.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let p=a&&v&&!r;b.vertexShader=(p?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+Ds+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+b.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":c?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${A?"+uSceneSun*.9":""},1.);`}
   ${p?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(A||c)&&(b.vertexShader=`uniform vec3 uSceneSun;
`+b.vertexShader),m&&(b.vertexShader=`varying vec3 vWoodRest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifndef WOOD_REST
#define WOOD_REST position
#endif
 vWoodRest=WOOD_REST;`),b.fragmentShader=`varying vec3 vWoodRest;
`+j3+J3+b.fragmentShader);let i=a&&v?`uniform mat4 uShMatrix;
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
   ${m?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||m||d||I?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&v?"apronShadow(vSceneGround)":c?"timberShadow()":m||A?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&v?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&v&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
   ${m?`{ float f=sceneFacing(vSceneNormal,sceneKey)*sceneVisibility;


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
      if(laid<.93) {
        vec3 q=barkWay(p); float broad=.60*mossNoise(q*vec3(5.2,.55,5.2)+3.)+.40*mossNoise(q*vec3(12.,1.3,12.)+7.);
        float away=1.-smoothstep(-.10,.16,dot(normalize(vSceneNormal),normalize(vec3(.88,.12,.30)))+1.9*(broad-.5)-.20), roofed=smoothstep(6.1,8.0,p.y+1.6*(broad-.5));
        vec3 far=mix(vec3(1.16,1.10,1.02)*mix(.80,1.10,smoothstep(.34,.60,broad)),vec3(.43,.44,.50),away); far*=mix(vec3(1.),vec3(.50,.52,.50),roofed);
        outgoingLight*=mix(vec3(1.),far,1.-laid/.94);
      }
      #ifdef HAS_GIRTH
      laid*=smoothstep(.012,.035,vGirth);
      #endif
      if(laid>0.)outgoingLight=mix(outgoingLight,mix(barkPaint(p,sceneKey,length(fwidth(p)),light)*mix(vec3(1.),glaze,.80),vec3(.178,.158,.063),foot*.30),laid);
      if(intimate>.0) {
        float scale=1.-smoothstep(.005,.046,length(fwidth(p)));

        vec3 cut=p-vec3(29.70,5.36,-3.06), up=vec3(-.3600,.9253,.1200); float end=dot(cut,up);
        if(abs(end)<.30&&dot(cut,cut)<.16) {
          float ring=length(cut-end*up)+.012*(wood.r-.5), cap=smoothstep(.30,.62,dot(normalize(vSceneNormal),up))*(1.-smoothstep(.25,.32,ring))*smoothstep(-.24,-.16,end);
          float fibre=mossNoise(p*vec3(62.,9.,62.)); vec3 heart=mix(vec3(.300,.190,.112),vec3(.560,.395,.235),fibre)*(1.+.13*sin(250.*ring)*scale)*mix(1.,.66,smoothstep(.13,.24,ring));
          outgoingLight=mix(outgoingLight,heart,cap*intimate*.88);
        }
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

      float dyed=vCloth.w<2.5||vCloth.w>5.5&&vCloth.w<6.5?1.:0., turn=dot(toEye,${md})*sign(dot(sceneKey,${md}))*(1.-smoothstep(9.,18.,away))*step(1.5,vCloth.w);
      outgoingLight*=mix(vec3(1.),vec3(1.)+turn*mix(vec3(.11,.10,.08),vec3(.20,.27,.30),dyed),uSceneLive);
      float through=smoothstep(.02,.62,-dot(toEye,sceneKey))*(1.-smoothstep(16.,40.,away))*step(1.5,vCloth.w)*(1.-.42*(1.-smoothstep(.017,.026,vCloth.z)));
      outgoingLight*=mix(vec3(1.),mix(vec3(1.),vec3(2.05,1.90,1.62),through),uSceneLive); }`:d?`{
      float up=sceneFacing(vSceneNormal,sceneKey);
      vec3 sunlit=sceneSurfaceLight(up,1.)*sceneShadeTint(up);
      vec3 sunk=sceneTurfLight(sceneVisibility)*sceneTurfTint(sceneVisibility)/(sceneTurfLight(1.)*sceneTurfTint(1.));

      vec3 look=vSceneWorld-cameraPosition; float away=length(look), against=max(0.,dot(look/away,sceneKey));
      float through=against*against*against*sceneVisibility*(1.-smoothstep(9.,26.,away));
      outgoingLight*=mix(vec3(1.),sunlit*mix(vec3(1.),sunk,.86)*(1.+through*vec3(.46,.42,.22)),uSceneLive); }`:`outgoingLight *= mix(1.,${a?"sceneTurfLight(sceneVisibility)":"sceneSurfaceLight(sceneFacing(vSceneNormal,sceneKey),sceneVisibility)"},uSceneLive);
      outgoingLight *= mix(vec3(1.),${a?"sceneTurfTint(sceneVisibility)":"sceneShadeTint(sceneFacing(vSceneNormal,sceneKey)*sceneVisibility)"},uSceneLive);`}
   ${s?`{ vec3 tn=normalize(vSceneNormal);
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
    ${Ao.has("house")?ed:"outgoingLight*=1.-.22*roofFar*(1.-smoothstep(.0,.13,fract(v/.95)));"}

    ${td}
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
  `,C=f?"vec2 q = vGlassUv;":"#include <opaque_fragment>";b.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(s?Oo+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+Ii+qr+bi+TA:"")+`
`+xo+(a&&v?Yn:"")+(a&&v&&g?J1:"")+(w?sd:"")+i+y+b.fragmentShader.replace(C,B+C)},e.customProgramCacheKey=()=>x()+"-scene-light-v713-"+(l?"hw-":"")+(A?"stiff-":"")+(c?"skim-":"")+(d?"leafy-":"")+(I?"glints-":"")+[r,a,f,l,m,u,s,!!v,!!(a&&v&&g)].join("-"),e.needsUpdate=!0}function gd(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var vd=xo.slice(xo.indexOf("vec3 sceneTurfTint("),xo.indexOf("float sceneFacing("));var{sin:Na,cos:Pa,PI:hl,abs:xd,max:_s,sqrt:yd}=Math,X3=2*hl,$3=(e,t=.04)=>.5*(e+yd(e*e+t));function wd({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(f=>{let l=e[0]+f*1.62+.5*Na(e[1]+f*2),m=f?.16+.34*xd(Na(e[2]+f*1.7)):.93,u=yd(1-m*m);return[u*Pa(l),m,u*Na(l),(f?.84:.93)+.08*Na(e[1]*3+f*2.3)]}):[];return(f,l)=>{let m=Pa(l),u=Na(l),A=r?.86:.92,c=_s(0,m)**A,s=1+t[0]*.7*Pa(2*f+e[0])+.5*t[1]*Pa(3*f+e[1]+u)+(r?t[2]*.5*Pa(5*f+e[2]+2*u):0),d=c*Pa(f)*s+o[0]*.6*_s(0,u)*(1-_s(0,u)**3),h=Math.sign(u)*xd(u)**A,g=c*Na(f)*s+o[1]*.6*_s(0,u)*(1-_s(0,u)**3);for(let[v,I,E,x]of a){let b=$3(d*v+h*I+g*E-x)*.8;d-=v*b,h-=I*b,g-=E*b}return[d,h*(1+n*d*.55),g]}}function Ed(e,t,n,o,r,a,f=1){let l=(A,c,s)=>r(...e(A,c),s);for(let A=0;A<n;A++)for(let c=0;c<t;c++)l((c+A%2*.5)/t*X3,-.34+(hl/2+.34)*(A/n)**f,A);l(0,hl/2,n);for(let A=0;A+1<n;A++)for(let c=0;c<t;c++){let s=(c+1)%t,d=o+A*t;A%2?a.push(d+c,d+t+c,d+t+s,d+c,d+t+s,d+s):a.push(d+c,d+t+c,d+s,d+s,d+t+c,d+t+s)}let m=o+(n-1)*t,u=o+n*t;for(let A=0;A<t;A++)a.push(m+A,u,m+(A+1)%t)}var fc=`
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
`;var{abs:Ga,min:Jt,max:Vr,sqrt:bd}=Math,Sn={x:2.229,z:1.014,w:1.4,d:.62},Ac=Sn;function Io(e,t,n,o){let r=Vr(Ga(e)-n,0),a=Vr(Ga(t)-o,0);return bd(r*r+a*a)}function Z3(e,t){let{x:[n,o],z:[r,a]}=mt,f=Io(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),l=Io(e-Ac.x,t-Ac.z,Ac.w*.5+.045,Ac.d*.5+.048),m=Io(e-1.466,t+8.19,.94,.54),u=.048+Io(e-1.466,t+8.708,1.036,.298),A=Jt(Ga(e+1.921),Ga(e-5.838)),c=.074+Io(A,t-.927,.524,.208);return Jt(f,l,m,u,c)}function Wa(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,f=Jt(1,Io(r,a,1.04,.485)/.53);return Jt(0,.026-(t+o[13]))*(1-f*f*(3-2*f))}function Bd(e,t,n,o,r,a,f,l){if(t>=.6)return Wa(e,t,n,o);let m=r(e,n);if(m>=.25)return 0;let u=m-t,A=Jt(1,(.25-m)/.1),c=A*A*(3-2*A);if(a){let s=1-.54*c;for(let d=f;d<f+2;d++){let h=a.getX(d),g=a.getZ(d),v=a.getY(d);(h*l.x)**2+(g*l.z)**2>.11**2||a.setXYZ(d,h*s,v+Jt(0,-.016/l.y-v)*c,g*s)}}return(u-Vr(.012,Jt(.023,u)))*c}function Oa(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=Z3(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=Jt(r,.96*Vr(0,K1(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,f=t+19.78;r=Jt(r,Io(.849*a+.529*f,.529*a-.849*f,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,f=t+2.185,l=Ga(.788*a+.6157*f),m=Ga(.6157*a-.788*f);r=Jt(r,Io(l-.882,m-.338,.112,.111),.249+Io(l,m,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=Jt(r,Io(e-8.956,t+8.255,.109,.105),Io(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,f=t-o.z;r=Jt(r,Io(a,f,.27,.75),Io(a-o.rug.f,f-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),Io(a-o.creel.f,f-o.creel.r,.34,.34))}return r}function ml(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function Id(e,t,n,o,r){let a=e.attributes.position,f=e.attributes._height??e.attributes._height4,l=o?.tex?.image,m=o?.uniforms.uGroundBox.value,u=l?.data,A=l?.width,c=l?.height,s=t.x,d=t.z;return(h,g,v,I,E,x=0)=>{let b=Oa(h,v,n,r),w=1/0;if(u&&g<.6){let k=(h-m.x)*A/m.z-1,z=(v-m.y)*c/m.w-1,M=Math.floor(k),T=Math.floor(z),D=k-M,Q=z-T;if(M>=0&&M<A-1&&T>=0&&T<c-1){let N=4*(M+T*A)+3,F=N+4*A,_=u[N]+(u[N+4]-u[N])*D,L=u[F]+(u[F+4]-u[F])*D,P=8-(_+(L-_)*Q)*(16/255);if(P<2.3){if(P<.044)return 0;let H=qi(h,v),G=ml(h,v),O=.075+.403*H-(.6-.36*H)*G,U=P-O;if(U<.133)return 0;b=Jt(b,U*(.85+.15*Jt(1,U/.75))),w=.22+.205*G+.54*P}else b=Jt(b,P)}}if(b<.035)return 0;if(b>5.84||(b-.39)*x>.68)return 32767;let p=0,i=0;for(let k=I;k<I+E;k++){let z=a.getX(k)*s,M=a.getZ(k)*d;p=Vr(p,z*z+M*M),i=Vr(i,f.getX(k))}let y=bd(p),B=.367*i,C=b-.022,S=y+B,R=C<S?C/S:(C-B)/Vr(1e-4,y);return w<1/0&&(i>w&&(R=Jt(R,w/i)),i*Jt(1,R)<.115)||R<.081?0:Jt(32767,Math.floor(R*(32767/8)))}}var{smoothstep:Kr}=Ct,pl=[];for(let[e,t]of[sc,ic,cc].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],f=t[o][0]-r,l=t[o][1]-a,m=Math.hypot(f,l);pl.push({x:r,z:a,along:n,route:e,len:m,u:f/m,v:l/m}),n+=m}}function Sd(e,t){let n=t===1?1:Kr(e,1.14,2.4),o=t===0?Kr(e,13,16):t===1?Kr(e,14,16):Kr(e,10,12);return n*(1-o)}function ev(e,t){let n=2,o,r,a;for(let c of pl){let s=e-c.x,d=t-c.z;if(Math.abs(s)>2||Math.abs(d)>2)continue;let h=s*c.u+d*c.v,g=d*c.u-s*c.v,v=Math.max(0,Math.min(h,c.len)),I=(h-v)**2+g*g;I>=n||(n=I,o=c,r=v,a=g)}if(!o)return 0;let f=o.route,l=o.along+r,m=Math.abs((a<0?-1:1)*Math.sqrt(n)-rc(l,f))/ac(l,f),u=1-Kr(m,.22,1.13),A=Kr(m,.75,1.16)*(1-Kr(m,1.16,1.86));return Sd(l,f)*(-.072*u+A*(.023+.012*Math.sin(l*4.3)))}function tv(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,f=r.index.array,l=e.matrixWorld,m=new X(0,1,0).transformDirection(l),u=new X().setFromMatrixScale(l);if(m.y<.999)throw Error("Expected upright island");let A=new Float32Array(a.count*3),c=new Uint8Array(a.count),s=new X,d=new Map;for(let h=0;h<a.count;h++){if(s.fromBufferAttribute(a,h).applyMatrix4(l),s.y<.09&&s.y>-.04){let g=q1(n,s.x,s.y,s.z,o);g!==s.y&&(a.setY(h,a.getY(h)+(g-s.y)/u.y),s.y=g)}if(s.x>-12&&s.x<28&&s.z>-19&&s.z<16&&s.y>.14){let g=ev(s.x,s.z)+Wa(s.x,s.y,s.z,t);g!==0&&(a.setY(h,a.getY(h)+g/u.y),s.y+=g,c[h]=1)}n&&s.y<.17&&s.y>-.058&&(s.z>13&&s.z<18&&s.x>8&&s.x<14||s.z<-16&&s.z>-21&&s.x>-11&&s.x<-6)&&(c[h]=1),s.toArray(A,h*3)}a.needsUpdate=!0;for(let h=0;h<f.length;h+=3){if(!(c[f[h]]||c[f[h+1]]||c[f[h+2]]))continue;let g=3*f[h],v=3*f[h+1],I=3*f[h+2],E=A[g],x=A[g+2],b=A[v]-E,w=A[v+2]-x,p=A[I]-E,i=A[I+2]-x,y=b*i-w*p;if(Math.abs(y)<1e-7)continue;let B={i:g,j:v,l:I,x:E,z:x,u:b,v:w,a:p,b:i,det:y};for(let C=Math.floor(E+Math.min(0,b,p));C<=E+Math.max(0,b,p);C++)for(let S=Math.floor(x+Math.min(0,w,i));S<=x+Math.max(0,w,i);S++){let R=128*C+S;d.has(R)||d.set(R,[]),d.get(R).push(B)}}return(h,g)=>{for(let v of d.get(Math.floor(h)*128+Math.floor(g))||[]){let I=h-v.x,E=g-v.z,x=(I*v.b-E*v.a)/v.det,b=(E*v.u-I*v.v)/v.det;if(x>=-1e-5&&b>=-1e-5&&x+b<=1.00001){let w=A[v.i+1],p=A[v.j+1]-w,i=A[v.l+1]-w;return{y:w+x*p+b*i,sx:(p*v.b-i*v.v)/v.det,sz:(i*v.u-p*v.a)/v.det}}}}}function Cd([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function ov(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function Md(e,t,n,o){let r=tv(e,t,n,o),a=1366,f=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],m=[],u=[],A=[],c=[],s=new lt,d=0;function h(x,b,w,p,i,y,B,C=!1){let S=r(x,b);if(!S||Math.abs(S.sx)+Math.abs(S.sz)>.65)return;s.set(B);let R=Math.cos(i),k=Math.sin(i);for(let P=0,H=1+5*(w>.12?9:6);P<H;P++)f();let z=Math.imul(Math.round(x*991),73856093)^Math.imul(Math.round(b*991),19349663)|1,M=()=>(z=Math.imul(z,1664525)+1013904223>>>0)/4294967296,T=w>.12,D=T?22:w>=.049?13:7,Q=T?6:w>=.049?4:2,N=l.length/3,F=++d*.618034%1,_=wd({lobes:[M()*6.28,M()*6.28,M()*6.28],deep:[.05+.09*M(),.03+.05*M(),.04*M()],lean:(M()-.5)*.5,off:[(M()-.5)*.3,(M()-.5)*.3],big:T}),L=6.28*F;C&&(S.y+=ov((P,H)=>{let[G,O,U]=Cd(_(P,H),L),J=R*w*G-k*p*U,q=k*w*G+R*p*U,W=r(x+J,b+q);return W?W.y-(S.y+S.sx*J+S.sz*q+y*O):-1})),Ed(C?(P,H)=>Cd(_(P,H),L):_,D,Q,N,(P,H,G,O)=>{let U=R*w*P-k*p*G,J=k*w*P+R*p*G,q=S.y+S.sx*U+S.sz*J,W=O===0?r(x+U,b+J):null;l.push(x+U,W?Math.min(W.y,q)-.012-.05*w:q+y*H,b+J),m.push(s.r,s.g,s.b),A.push(C?-w:w),c.push(F,C?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(O/Q)**.62)):H)},u,C?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let x of pl){let b=f()*x.len,w=x.along+b,p=x.route;if(Sd(w,p)<.78||f()<.25)continue;let i=f()<.5?-1:1,y=rc(w,p)+i*ac(w,p)*(.62+f()*.51),B=x.x+x.u*b-x.v*y,C=x.z+x.v*b+x.u*y,S=Math.atan2(x.v,x.u),R=f()<.39?.122+f()*.1:.052+f()*.05;h(B,C,R*1.12,R*(.8+.26*f()),S+f()*2-1,.009+.055*R,g[Math.floor(f()*5)],!0)}let v=new et;v.setAttribute("position",new Ye(l,3)),v.setAttribute("color",new Ye(m,3)),v.setAttribute("girth",new Ye(A,1)),v.setAttribute("worn",new Ye(c,2)),v.setIndex(u),v.computeVertexNormals();let I=new Ce(v,new Et({vertexColors:!0,side:ot}));I.name="path_shale";let E=I.material;return E.customProgramCacheKey=()=>"worn-path-v761",E.onBeforeCompile=x=>{x.uniforms.uGardenBrush=po(),x.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),x.fragmentShader=ur+`varying vec3 vWorn,vWornAt,vWornN;
`+fc+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},I}function Qd(e,t,n,o,r){let a=[],f=[],l=[],m=[],u=[-1,1],A=2477,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;function s(d,h){let g=qi(d,h),v=ml(d,h);if(g>.46||c()+.92*g>1.13*v-.28||Oa(d,h,n,o)<.63)return;let I=e(d-.18,h)-e(d+.18,h),E=e(d,h-.18)-e(d,h+.18),x=Math.atan2(E,I),b=x+.8*(c()-.5),w=Math.cos(x),p=Math.sin(x),i=.62+.25*v+.36*c(),y=new lt(6260064),B=new lt(13752944).lerp(new lt(10009956),c());for(let C=0;C<4;C++){let S=b+(C-1.5)*.69+.46*(c()-.5),R=Math.cos(S),k=Math.sin(S),z=(c()-.5)*.11,M=.039+.043*(C%2),T=d-w*M-p*z,D=h-p*M+w*z,Q=e(T,D)-.017,N=i*(.094+.097*c()),F=i*(.154+.184*c()),_=i*(.009+.007*c()),L=(.95+.2*c())*N,P=Math.min(.57,Math.sqrt(2.2*L)),H=B.clone().multiplyScalar(.85+.32*c()),G=y.clone().lerp(H,.26),O=y.clone().lerp(H,.61),U=a.length/3,J=C%2?.6:-.6,q=(W,V,ee,oe,ae)=>{let te=ee+J*W*(1-ae)*.28;a.push(T+R*W-k*te,Q+V+J*ee,D+k*W+R*te);let $=ee<0?.89:1.06;f.push(oe.r*$,oe.g*$,oe.b),l.push(T,Q,D,ae*P)};for(let W of u)q(0,0,W*_*.12,y,0);for(let W of u)q(.23*F,.41*N,W*_*.89,G,.33);for(let W of u)q(.56*F,.755*N,W*_*.53,O,.66);q(F,L,0,H,1);for(let W=U;W<U+4;W+=2)m.push(W,W+2,W+1,W+1,W+2,W+3);m.push(U+4,U+6,U+5)}}if(r){let{N:d,x0:h,z0:g,cw:v,ch:I,h:E}=r,x=.0225;for(let b=0;b<d-1;b++)for(let w=0;w<d-1;w++){let p=w+d*b,i=E[p],y=E[p+1],B=E[p+d],C=h+(w+.5)*v,S=g+(b+.5)*I;i<x!=y<x&&s(C+v*(x-i)/(y-i),S),i<x!=B<x&&s(C,S+I*(x-i)/(B-i))}}return gl(a,f,l,m,t,"path_grass")}function gl(e,t,n,o,r,a,f=null){let l=new et;l.setAttribute("position",new Ye(e,3)),l.setAttribute("color",new Ye(t,3)),l.setAttribute("baseAndT",new Ye(n,4)),l.setIndex(o);let m=new Float32Array(e.length);for(let c=1;c<m.length;c+=3)m[c]=1;l.setAttribute("normal",new we(m,3));let u=new Et({side:ot,vertexColors:!0});u.customProgramCacheKey=()=>f?"verge-near":"verge",u.onBeforeCompile=c=>{c.fragmentShader&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
${f?`      transformed=mix(transformed,base,smoothstep(${f[0].toFixed(1)},${f[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let A=new Ce(l,u);return A.name=a,A}var{min:hc,max:nv,abs:Ua,sin:uc,cos:dc,sqrt:Rd,PI:kd}=Math,rv=.62;function Td(e,t){return Ua(e-Sn.x)<Sn.w/2+.2&&t>0||Ua(e-1.466)<1.16&&t<-7?0:t>0&&hc(Ua(e+1.921),Ua(e-5.838))<.62?.55:1}function Dd(e,t,n,o=!1){let r=[],a=[],f=[],l=[],m=new je().fromArray(n).invert(),u=4127,A=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,c=new X,s=new X,d=[new lt(6063680),new lt(10011234)],h=[new lt(7310652),new lt(11979872)],g=[new lt(9075524),new lt(15519882)];function v(i,y,B,C,S,R,k,z,[M,T],D){let Q=r.length/3,N=-S,F=C,_=.86+.28*A(),L=(G,O)=>{let U=z*G*G,J=k*O*(G<.01?.45:1),q=M.clone().lerp(T,G**1.2);r.push(i+C*U+N*J,y+R*G*(1-.13*G*z/R),B+S*U+F*J);let W=_*(O<0?.9:1.05)*(.78+.22*hc(1,G*2.4));a.push(q.r*W,q.g*W,q.b*W),f.push(i,y,B,G*D)},P=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[G,O]of P)L(G,-O),L(G,O);L(1,0);let H=Q+P.length*2-2;for(let G=Q;G<H;G+=2)l.push(G,G+2,G+1,G+1,G+2,G+3);l.push(H,H+2,H+1)}let{x:[I,E],z:[x,b]}=mt;for(let[i,y,B,C,S,R,k]of[[I,b,1,0,0,1,E-I],[I,x,1,0,0,-1,E-I],[I,x,0,1,-1,0,b-x],[E,x,0,1,1,0,b-x]])for(let z=-.04;z<k+.04;z+=.06+.085*A()){let M=.5+.5*uc(z*2.1+i*3+y)*dc(z*.83+y*2+1),T=.015+.1*A()*A(),D=i+B*z+S*T,Q=y+C*z+R*T,N=Td(D,Q),F=A()>.34+.8*M,_=A()<.13,L=A()<.1,P=A();if(!N)continue;c.set(D,0,Q).applyMatrix4(m);let H=e(c.x,c.z)+Wa(c.x,e(c.x,c.z),c.z,n)-.03,G=F?.1+.07*A():N*(.17+.28*M*(.45+.55*A())),O=o||F?3:_?4:5;for(let U=0;U<O;U++){let J=((U+.5)/O-.5)*kd*.92+(A()-.5)*.35,q=S*dc(J)+B*uc(J),W=R*dc(J)+C*uc(J);s.set(q,0,W).transformDirection(m);let V=L&&U===1,ee=G*(V?1.45:.62+.55*A())*(_?.62:1),oe=V?.0045:_?.03+.014*A():.014+.013*A();v(c.x+(A()-.5)*.05*s.z,H,c.z-(A()-.5)*.05*s.x,s.x,s.z,ee,oe*(o?_?.8:1.25:1),ee*(V?.22:_?.95:.34+.5*A()),V?g:P+.3*A()>.58?h:d,hc(.42,Rd(nv(.02,ee))*.62))}}for(let[i,y,B,C,S,R,k]of[[I,b,1,0,0,1,E-I],[I,x,1,0,0,-1,E-I],[I,x,0,1,-1,0,b-x],[E,x,0,1,1,0,b-x]]){let z=Math.round(k*(o?30:34));for(let M=0;M<z;M++){let T=-.5+(k+1)*A(),D=.1+rv*A(),Q=i+B*T+S*D,N=y+C*T+R*D,F=2*kd*A(),_=A(),L=A(),P=A();if(!Td(Q,N)||R>0&&Ua(Q-Sn.x)<Sn.w/2+.4+.5*D||R<0&&Ua(Q-1.466)<1.3)continue;c.set(Q,0,N).applyMatrix4(m);let H=e(c.x,c.z),G=H+Wa(c.x,H,c.z,n)-.03,O=(.13+.17*L)*(.7+.55*D);s.set(dc(F),0,uc(F)),v(c.x,G,c.z,s.x,s.z,O,(.015+.014*L)*(o?1.4:1),O*(.25+.45*P),_>.55?h:d,hc(.42,Rd(O)*.62))}}let w=gl(r,a,f,l,t,"wall_grass"),p=w.geometry.index;return w.userData.lod={near:p,far:new we(new p.array.constructor(0),1),on:"near"},w}var zd=`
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
`;var av=Ao.has("house"),_d={front:4.24,rear:4.28};function Ld(e,t,n,o,r,a,f){let l=u=>new t.Color(...u.map(A=>A/255)).convertSRGBToLinear(),m={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:f,uLimeTile:yn.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:nn.rect,uHwOpenSpan:nn.span,uHwOpenNo:nn.no,uHwOpenKind:nn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,m),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+Ii+bi+qr+$u+za+zd+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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

      ${Zu}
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
      ${av?`{


        float far=smoothstep(30.,55.,max(1./gl_FragCoord.w,60.));


        float zb=vPlasterLocal.z, fw=max(.021,fwidth(zb));
        float eaveEdge=mix(mix(${_d.rear},${_d.front},front),4.16,smoothstep(.055,.14,fw));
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var sv={z:.958,top:4.55},iv={z:.99,top:4.538};function Fd({v:e,tri:t,rod:n,grain:o,mark:r}){let a=Fn[0],f=(a.x[0]+a.x[1])/2,l=9794382,m=7096885,u=5850422,A=12161886,c=(v,I,E,x,b)=>{t(v,I,E,b),t(v,E,x,b)};function s(v,I,E,x,b,w,p,i,y,B,C=!1){let S=z=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,T])=>{let D=M*b/2,Q=T*w/2,N=v(I+D,E+Q,x+z);return N.uv=C?[Q+E,D+I+z,.8]:[D+I,Q+E+z,.8],N}),R=S(0),k=S(p);o(z=>z.uv),c(...k,i),c(...R.slice().reverse(),y);for(let z=0;z<4;z++){let M=(z+1)%4;c(R[z],R[M],k[M],k[z],z===2?B:y)}o(null)}function d(v,I){let E=-6.91+.558*I,x=4.218,b=.683*I,w=(R,k=0)=>{let z=.043-k;return[v(E-z,x+k,R),v(E+z,x+k,R),v(E+z,x+.144,R),v(E-z,x+.144,R)]},p=w(.01),i=w(.244),y=w(.25,.005);for(let R of[0,1,3]){let k=(R+1)%4;o(z=>[z.z+b,(R?z.y:z.x)+.59*b,.8]),c(p[R],p[k],i[k],i[R],m),c(i[R],i[k],y[k],y[R],l)}let B=.33*Math.sin(I*2.64);o(R=>{let k=R.x-f-E,z=k/.038+B;return[b+1.6*k,.37*b+.87*(R.y-x)-.016*z*z,.9]});let C=y[0],S=y[3];for(let R=1;R<=4;R++){let k=y[0].clone().lerp(y[1],R/4),z=y[3].clone().lerp(y[2],R/4);c(C,k,z,S,l),C=k,S=z}o(null)}function h(){let v=(p,i,y)=>e(f+p,i,a.hinge[1]+y),E={x:f+-1.11,z:a.hinge[1]+.235,plate:r()};s(v,-1.11,1.58,.031,.094,.224,.052,u,4470061,A),E.arm=r(),n(v(-1.11,1.65,.054),v(-1.11,1.7,.235),.015,u),n(v(-1.11,1.7,.235),v(-1.11,1.636,.235),.012,A);let x=(p,i,y)=>v(-1.11+y*Math.cos(p*Math.PI/3),i,.235+y*Math.sin(p*Math.PI/3)),b=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function w(p,i){for(let y=p;y<i;y++){let[B,C]=b[y],[S,R]=b[y+1];for(let k=0;k<6;k++)c(x(k,B,C),x(k,S,R),x(k+1,S,R),x(k+1,B,C),[u,A,k%2?16764800:16770722,u,7823428,A][y])}}E.hood=r(),w(3,6),E.glass=r(),w(2,3),E.cage=r();for(let p=0;p<6;p++)n(x(p,1.33,.095),x(p,1.556,.122),.007,u);E.foot=r(),w(0,2),E.end=r();for(let p=0;p<23;p++)d(v,p);return g(e,sv),E}function g(v,{z:I,top:E}){let x=-5.355,b=0;for(;x<8.285;){let w=Math.min(.36+.13*(.5+.5*Math.sin(b*2.39)),8.285-x),p=E+.006*Math.sin(b*1.73),i=.004*Math.sin(b*3.1+.6);s(v,x+w/2,(p+E-.08)/2,I-.03+i,w+.001,p-E+.08,.03,[10324588,10982517,9732452][b%3],8219731,11574396),x+=w,b++}s(v,1.465,E-.041,I-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>g((v,I,E)=>e(2.93-v,I,-7.025-E),iv)}}function Hd(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var jn={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},qa={v:.508,height:.056,run:.42};function Nd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let l=0;l<o.count;l+=3){let m=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=m.every(A=>(t.getX(A)<-4.95||t.getX(A)>7.87)&&t.getY(A)>4.3&&n.getY(A)>.74&&n.getY(A)<.775);m.forEach(A=>(u?r:a).add(A))}let f=0;for(let l of r)if(!a.has(l)){let m=t.getX(l),u=t.getY(l),A=t.getZ(l),c=u+.8167*Math.abs(A+3.5125)-8.057,s=Math.min(1,Math.max(0,m<0?-4.98-m:m-7.91)/.4);n.setXY(l,A*qa.run,qa.v+qa.height*Math.min(1,Math.max(0,s>.9?.5+c*3.2:s*.5))),f++}return{count:f,shared:r.size-f}}function Pd(e){let{position:t,uv:n}=e.attributes,o=e.index,r=s=>{let d=t.getX(s),h=t.getY(s),g=t.getZ(s);return(d<jn.x[0]||d>jn.x[1])&&h>jn.y[0]&&h<jn.y[1]&&g>jn.z[0]&&g<jn.z[1]},a=s=>t.getX(s)>7.89&&t.getY(s)>.004&&t.getY(s)<.09&&t.getZ(s)>-5.85&&t.getZ(s)<-4.57,f=s=>t.getX(s)>7.88&&t.getX(s)<7.915&&t.getZ(s)>.705&&t.getZ(s)<.74&&t.getY(s)>3.9&&t.getY(s)<4.74,l=new Set,m=new Set,u=0,A=0;for(let s=0;s<o.count;s+=3){let d=[o.getX(s),o.getX(s+1),o.getX(s+2)];if(d.every(a)){for(let g=1;g<3;g++)o.setX(s+g,d[0]);u++}if(d.every(f)){for(let g=1;g<3;g++)o.setX(s+g,d[0]);A++}let h=d.every(r)?l:m;d.forEach(g=>h.add(g))}let c=0;for(let s of l)if(!m.has(s)){let d=t.getX(s),h=t.getY(s),g=t.getZ(s);n.setXY(s,(d+g)*qa.run,qa.v+qa.height*(h-jn.y[0])/(jn.y[1]-jn.y[0])),c++}return{count:c,shared:l.size-c,planks:u,ribbons:A}}function Gd(e,t,n,o,r,a=[]){let f=(p,i,y)=>new e.Vector3(p,i,y),l=[],m=[],u=[],A=[],c=null,s,d=null;function h(p,i,y,B){let C=new e.Color(B),S=l.length/3;d?.all&&d.push(S,S+1,S+2);for(let R of[p,i,y]){R.formNormal&&A.push([l.length/3,R.formNormal]),l.push(R.x,R.y,R.z);let k=R.formTint||C;m.push(k.r,k.g,k.b),c?u.push(...c(R)):u.push(0,0,0)}}function g(p,i,y,B){let C=i.clone().sub(p).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?f(0,0,1):f(0,1,0)).normalize(),R=C.clone().cross(S),k=z=>S.clone().multiplyScalar(y*Math.cos(z*Math.PI/3)).addScaledVector(R,y*Math.sin(z*Math.PI/3));for(let z=0;z<6;z++){let M=k(z),T=k(z+1),D=p.clone().add(M),Q=i.clone().add(M),N=p.clone().add(T),F=i.clone().add(T);h(D,N,Q,B),h(N,F,Q,B),h(i,Q,F,B)}}function v(p,i){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(l,3)),y.setAttribute("color",new e.Float32BufferAttribute(m,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,R]of A)y.attributes.normal.setXYZ(S,R.x,R.y,R.z);A.length=0;let B=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(p===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),B.customProgramCacheKey=()=>"painted-sills",B.onBeforeCompile=S=>{S.uniforms.uTimber=Wo(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=Oo+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${s?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),p!==r&&(B.userData.glints=!0),n(B),p===r&&s&&oc(B,s,!0),p!==r){let S=B.onBeforeCompile,R=B.customProgramCacheKey.bind(B);B.onBeforeCompile=(k,z)=>{S(k,z),k.fragmentShader=k.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},B.customProgramCacheKey=()=>R()+"-lever-catch"}let C=new e.Mesh(y,B);return C.name=i,C.userData.doorHardware=p!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,p.add(C),d&&(C.userData.broad=d),d=null,l.length=m.length=u.length=0,C}for(let[p,i]of[o,t].entries()){if(!i)continue;let y=Fn[p],B=y.x[1]-y.x[0],C=y.y[1]-y.y[0];d=[];let S=(R,k,z)=>f(y.x[0]+B*R,y.y[1]-C*k,z);for(let R of[!1,!0]){let F=function(P,H){let G,O=[];P.forEach(([J,q,W,V,ee],oe)=>{let ae=P[Math.max(0,oe-1)],te=P[Math.min(P.length-1,oe+1)],$=Math.atan2(ae[0]-te[0],te[2]-ae[2]),Z=f(te[0]-ae[0],te[1]-ae[1],k*(te[2]-ae[2])),ie=(te[3]-ae[3])/Math.max(1e-4,Z.length());Z.normalize();let de=[],re=R?12947025:12883546;function he(Ae){let Se=Math.max(0,Math.cos(Ae-1.07));return new e.Color(re).multiplyScalar(ee*(.6+.31*Math.sin(Ae)+.66*Se**16+.26*Math.cos(3*Ae+.5)**8))}for(let Ae=0;Ae<H;Ae++){let Se=Ae*2*Math.PI/H,Be=V*Math.cos(Se),xe=V*Math.sin(Se),Te=f(Q.x+J+Be*Math.cos($),Q.y+q+xe,z+k*(W+Be*Math.sin($)));if(oe>=9){let Me=f(Math.cos(Se)*Math.cos($),Math.sin(Se),k*Math.cos(Se)*Math.sin($));Te.formNormal=Me.addScaledVector(Z,-Me.dot(Z)-ie).normalize(),Te.formTint=he(Se)}de.push(Te)}if(O.push([]),G)for(let Ae=0;Ae<H;Ae++){let Se=l.length/3;oe===1&&(O[0][Ae]=Se),O[oe][Ae]=Se+1;let Be=(Ae+1)%H,xe=oe>9?re:he((Ae+.5)*2*Math.PI/H);V>0&&h(G[Ae],de[Ae],de[Be],xe),h(G[Ae],de[Be],G[Be],xe)}G=de});let U=[1,9,13,15,17,20,P.length-1];for(let J=1;J<U.length;J++)for(let q=0;q<H;q+=6){let W=O[U[J-1]],V=O[U[J]],ee=(q+6)%H;d.push(W[q],V[q],V[ee],W[q],V[ee],W[ee])}},k=R?-y.side:y.side,z=R?y.inner:y.hinge[1],M=(P,H,G)=>S(P,H,z+k*G),T=R?9856308:10975296,D=R?4599331:6899249,Q=M(.823,.454,0),N=(P,H,G)=>{let[O,U]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][P%8];return f(Q.x+O*(.023-H),Q.y+U*(.074-H)-.009,z+k*G)};d.all=!0;for(let P=0;P<8;P++){let H=N(P,0,.001),G=N(P+1,0,.001),O=N(P,.003,.005),U=N(P+1,.003,.005);h(H,G,O,T),h(O,G,U,P<3?D:T),h(O,U,M(.823,.454,.005),D)}d.all=!1,F([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let P of[.454-.052/C,.454+.069/C])g(M(.823,P,0),M(.823,P,.008),.005,T),g(M(.82,P-6e-4,.0082),M(.826,P+6e-4,.0082),72e-5,D);let _=.454+.044/C;g(M(.823,_,.005),M(.823,_,.006),.0058,2431252),h(M(.823,_,.006),M(.818,_+.007,.006),M(.828,_+.007,.006),2431252),d.all=!0;let L=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let P=0;P<4;P++)g(L[P],L[(P+1)%4],.008,P<2?D:T);d.all=!1}d.all=!0;for(let R of[.17,.83]){let k=(M,T,D)=>S(M,R+T/C,y.hinge[1]+y.side*D),z=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<z.length;M++){let T=z[M],D=z[(M+1)%z.length];h(k(.063,0,.017),k(...T,.014),k(...D,.014),M<4?6047028:5455405),h(k(...T,0),k(...D,0),k(...D,.014),3155234),h(k(...T,0),k(...D,.014),k(...T,.014),M<4?9729101:3155234)}d.all=!1;for(let M of[.061,.137,.25]){g(k(M,0,.014),k(M,0,.019),.011,5322530),g(k(M,0,.019),k(M,0,.023),.009,11700563),g(k(M,0,.023),k(M,0,.024),.0068,14858102);let T=.0028*Math.sin(38*M);g(k(M-.004,-T,.0241),k(M+.004,T,.0241),96e-5,5255716)}d.all=!0,g(k(.018,-.059,.016),k(.018,.059,.016),.015,4469796)}v(i,y.id+"_lever")}let I=p=>{let i=p.geometry.boundingBox;return i.max.x-i.min.x<i.max.z-i.min.z?"gable":i.min.z>-3.52?"front":"rear"},E=0;function x(p,i,y,{door:B,pair:C,wall:S,underEave:R,sunk:k=0}){let z=i/2,M=y/2,T=B?.092:.066,D=[4601385,11045210,7760717,11835493,5589042];function Q(L,P,H,G,O,U,J,q=D){let W=O/2,V=Math.min(.011,W*.42),ee=[[-W,U],[-W,J-V],[-W+V,J],[W-V,J],[W,J-V],[W,U]],oe=++E*.381;function ae(Z){return ee.map(([ie,de])=>{let re=L?p(P+ie,H+Z,de):p(P+Z,H+ie,de);return re.boardUV=[Z+oe,ie+de*.46+oe*.37,1],re})}let te=ae((L?-1:1)*G/2),$=ae((L?1:-1)*G/2);c=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)h(te[Z],te[Z+1],$[Z],q[Z]),h($[Z],te[Z+1],$[Z+1],q[Z]),Z>0&&Z<5&&(h(te[0],te[Z],te[Z+1],6047541),h($[0],$[Z],$[Z+1],7559744));c=null}let N=[3615524,7821113,5325358,8874305,4272676],F=z+(B?.006:-.025),_=2*(F+T);for(let L of[-1,1]){let P=L*(F+T/2);Q(!0,P,0,y,T,-.028,.053-k),Q(!0,L*(F+.008),0,y,.016,.049,.067,N);for(let H of[M-.072,.082-M])g(p(P,H,.05),p(P,H,.058),.007,5193004)}if(R)S==="front"?(Q(!1,0,M+.028,_,.056,-.026,.065),E+=2,Q(!1,0,M+.064,_+.056,.022,.008,.094,N)):(E+=3,Q(!1,0,M+.069,_+.104,.022,.008,.118,N));else{if(Q(!1,0,M+.031,_,.062,-.026,.064),Q(!1,0,M+.069,_+.044,.018,-.019,.077,N),Q(!1,0,M+.095,_+.106,.034,-.025,B?.16:.108),C&&Q(!0,0,0,y,.082,-.012,.063),B||C)return;Q(!1,0,M+.117,_+.119,.013,.008,.116,N)}for(let L of[-M*.685,M*.67]){let P=F-.011;g(p(P,L-.042,.071),p(P,L+.042,.071),.012,5784622),g(p(P,L+.028,.071),p(P,L+.043,.071),.013,12095838)}if(S==="front"){Q(!1,0,-M-.026,_,.055,-.026,.053);return}Q(!1,0,-M-.063,_-.071,.072,-.032,.054,N),Q(!1,0,-M-.015,_+.102,.049,-.036,.157),Q(!1,0,-M-.047,_+.067,.017,.021,.135,N);for(let L of[-1,1]){let P=L*(z-.053),H=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],G=J=>H.map(([q,W])=>p(P+J*.025,q-M,W)),O=G(-1),U=G(1);for(let J=1;J<O.length;J++)h(O[J-1],U[J-1],O[J],5323305),h(U[J],U[J-1],O[J],6769974),J>1&&(h(O[0],O[J-1],O[J],5654063),h(U[0],U[J-1],U[J],8480330))}}let b=Fd({v:f,tri:h,rod:g,grain:p=>{c=p},mark:()=>l.length/3}),w={};for(let p of[...a].sort((i,y)=>I(i).localeCompare(I(y)))){let D=function(N,F,_,L,P){let H=_*.5,G=[[-L,-.003],[-L,P-.005],[-L*.65,P],[L*.65,P],[L,P-.005],[L,-.003]],O=G.map(([q,W])=>N?T(F+q,-H,W):T(-H,F+q,W)),U=G.map(([q,W])=>N?T(F+q,H,W):T(H,F+q,W)),J=N?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)h(O[q],O[q+1],U[q],J[q]),h(U[q],O[q+1],U[q+1],J[q])},i=I(p),y=w[i]??={start:l.length/3,count:0};if(!y.count&&(i==="front"&&o||i==="rear"&&t)){i==="front"?s=b.porch():b.rear();let N=Fn[i==="front"?0:1];x((F,_,L)=>f((N.x[0]+N.x[1])/2+N.side*F,(N.y[0]+N.y[1])/2+_,N.hinge[1]+N.side*L),N.x[1]-N.x[0],N.y[1]-N.y[0],{door:!0,sunk:i==="rear"?.035:0})}let B=p.geometry.boundingBox,C=B.getCenter(f()),S=B.getSize(f()),R=S.z>S.x,k=R?f(Math.sign(C.x-1.47),0,0):f(0,0,Math.sign(C.z+3.52)),z=f(0,1,0).cross(k),M=Math.max(S.x,S.z),T=(N,F,_)=>C.clone().addScaledVector(z,N).addScaledVector(k,_).setY(C.y+F);g(T(-.038,.005,.036),T(.022,.005,.036),.009,6705206),g(T(.018,.005,.036),T(.03,.028,.04),.01,11962696),D(!0,0,.94*S.y,.016*M,.026),D(!1,0,.91*M,.009*S.y,.02);for(let N of[-1,1])D(!0,N*.452*M,.94*S.y,.012*M,.022),D(!1,N*.462*S.y,.92*M,.008*S.y,.023);i==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&x((N,F,_)=>T(N-M*.5,F,_),2*M,S.y,{pair:!0}):x(T,M,S.y,{wall:i,underEave:!R&&C.y>2.4}),y.count=l.length/3-y.start}l.length&&(v(r,"window_beads").userData.sashRanges=w)}var{sin:Ls,cos:mc,PI:vl,max:Wd,sqrt:cv}=Math,pc=2*vl;function Ud(e){let t=[],n=e()*pc,o=(a,f,l)=>{let m=cv(1-f*f);t.push([m*mc(a),f,m*Ls(a),l])};o(n,.9+.08*e(),.66+.16*e());let r=5+(e()<.5?1:0);for(let a=0;a<r;a++)o(n+(a+.55*(e()-.5))/r*pc,-.06+.3*e(),.74+.24*e());for(let a=0;a<3;a++)o(n+.6+(a+.7*(e()-.5))/3*pc,.48+.24*e(),.78+.15*e());return t}function lv(e,t,n,o,r=12){let a=0,f=0,l=0;for(let[m,u,A,c]of e){let s=Wd(0,(m*t+u*n+A*o)/c);a+=s**r,s>f?(l=f,f=s):s>l&&(l=s)}return[a**(-1/r),Wd(0,1-(f-l)/f/.16)]}var Od=-.42;function qd(e,t,n,o,r,a){let f=(u,A,c)=>{let s=mc(A)*mc(u),d=Ls(A),h=mc(A)*Ls(u),[g,v]=lv(e,s,d,h),I=1+.018*Ls(9*s+5*d+e[0][3]*40)*Ls(7*h-8*d+e[1][3]*50);r(s*g*I,d*g*I,h*g*I,v,c)};for(let u=0;u<n;u++)for(let A=0;A<t;A++)f((A+u%2*.5)/t*pc,Od+(vl/2-Od)*u/n,u);f(0,vl/2,n);for(let u=0;u+1<n;u++)for(let A=0;A<t;A++){let c=(A+1)%t,s=o+u*t;u%2?a.push(s+A,s+t+A,s+t+c,s+A,s+t+c,s+c):a.push(s+A,s+t+A,s+c,s+c,s+t+A,s+t+c)}let l=o+(n-1)*t,m=o+n*t;for(let u=0;u<t;u++)a.push(l+u,m,l+(u+1)%t)}var Vd=`
vec3 cragPaint(vec3 p, vec3 n, vec3 m, float dry, float foot) {
  float id = m.x * 91., px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.006, .022, px), close = 1. - smoothstep(.0014, .0045, px); vec3 q = p + id;
  float cloud = wsNoise(q * vec3(3.1, 4.3, 3.1)), dab = wsNoise(q * vec3(11., 17., 11.) + 3.), fine = near > 0. ? wsNoise(q * 43.) : .5, grit = close > 0. ? wsNoise(q * 170.) : .5;

  vec3 c = mix(vec3(.345, .340, .330), vec3(.520, .485, .415), smoothstep(.30, .70, cloud * .7 + .3 * dab));
  c *= mix(.86, 1.10, smoothstep(.38, .62, dab + .25 * (fine - .5))) * (1. + near * .16 * (fine - .5) + close * .16 * (grit - .5)) * (.90 + .22 * fract(m.x * 5.3));

  vec3 lie = normalize(vec3(.34 * sin(id), 1., .34 * cos(id * 1.7))); float bed = dot(q, lie) * 8.5 + .9 * cloud + .35 * dab, line = abs(fract(bed) - .5), has = step(.52, wsHash(vec3(floor(bed), 3., 9.))), runs = smoothstep(.40, .60, wsNoise(vec3(q.xz * 2.7, floor(bed) * 7.)));
  float open_ = has * runs * (1. - smoothstep(.018, .055 + px * 9., line)) * (1. - smoothstep(.10, .5, px * 9.)); c = mix(c, vec3(.115, .110, .125), .78 * open_); c *= 1. + .16 * has * runs * smoothstep(.05, .08, line) * (1. - smoothstep(.10, .20, line));

  float worn_ = smoothstep(.45, .95, m.z + .5 * (dab - .5)) * smoothstep(-.35, .35, n.y); c = mix(c, vec3(.690, .640, .545), .58 * worn_ * (1. - open_));

  float spot = smoothstep(.70, .76 + px * 6., .62 * wsNoise(q * 15. + 40.) + .42 * wsNoise(q * 47. + 11.)) * smoothstep(.10, .25, dry); c = mix(c, vec3(.560, .575, .455), .55 * spot);

  float grows = n.y * 1.05 + .50 * (cloud - .5) + .42 * (dab - .5) + .16 * (fine - .5) + .10 * open_ - .20 * (1. - smoothstep(.10, .30, dry)), moss = smoothstep(.74, .80, grows) * smoothstep(.05, .13, dry) * smoothstep(.10, .20, m.y);
  c *= 1. - .34 * smoothstep(.62, .74, grows) * (1. - moss) * smoothstep(.10, .20, m.y) * smoothstep(.05, .13, dry);
  vec3 green = mix(vec3(.120, .165, .035), vec3(.330, .365, .070), smoothstep(.76, 1.06, grows + .22 * (fine - .5))); green *= 1. + .5 * near * (fine - .5) + .4 * close * (grit - .5);
  c = mix(c, green, moss);

  c = mix(c, vec3(.150, .165, .060), .50 * (1. - smoothstep(.02, .15 + .10 * dab, foot)) * smoothstep(.02, .10, dry));
  float wet = 1. - smoothstep(.012, .040 + .03 * (dab - .5), dry); c = mix(c, c * vec3(.46, .48, .52), wet);

  float sun = dot(n, vec3(.840, .242, .485)); c *= mix(vec3(.74, .77, .83), vec3(1.22, 1.12, .96), smoothstep(-.30, .62, sun + .22 * n.y)); c *= mix(.52, 1., smoothstep(-.01, .11, foot));
  return c;
}
`;var{sin:xl,cos:yl,PI:fv,hypot:wl,abs:El}=Math,gc=2*fv,Er=[10,-1],Va={near:320,far:520,last:46,big:92},Av=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Kd=9;function uv(e,t){if(Av.some(([r,a,f])=>wl(e-r,t-a)<f))return 0;let n=e-ut.centre[0],o=t-ut.centre[1];return El(n*ut.axis[0]+o*ut.axis[1])<3.4&&El(o*ut.axis[0]-n*ut.axis[1])<.95?0:1}function Yd(e,t,n=()=>!1,o=!1,r=null){let a=7610,f=()=>{a=a+1831565813|0;let p=Math.imul(a^a>>>15,1|a);return p=p+Math.imul(p^p>>>7,61|p)^p,((p^p>>>14)>>>0)/4294967296},l=[],m=[],u=[],A=[],c=[],s=[],d=(p,i)=>{let y=e(p,i);return y??null},h=0,g=0;function v(p,i,y,B,C=.72){let S=d(p,i),R=f()*.24,k=.66+.22*f(),z=.62+.3*f(),M=(h*.618034+.21)%1,T=Ud(f);if(S===null||S<t-.34||S>t+.3||n(p,i,y)||!uv(p,i)||s.some(([P,H,G])=>wl(p-P,i-H)<C*(y+G)))return!1;s.push([p,i,y]);let D=y>.16,Q=D?o?22:36:o?10:14,N=D?o?9:14:o?4:6,F=yl(B),_=xl(B),L=l.length/3;return qd(T,Q,N,L,(P,H,G,O)=>{let U=y*P,J=y*k*G,q=p+F*U-_*J,W=i+_*U+F*J,V=S-.1*y+y*z*(H+R*P*.5);l.push(q,V,W),m.push(y),u.push(M,O),A.push(V-(d(q,W)??S))},c),h++,D&&g++,!0}let I=p=>{let i=yl(p),y=xl(p),B=12,C=12;for(;C<60;){let S=d(Er[0]+i*C,Er[1]+y*C);if(S===null||S<t)break;B=C,C+=.4}if(C>=60)return null;for(let S=0;S<9;S++){let R=(B+C)/2,k=d(Er[0]+i*R,Er[1]+y*R);k!==null&&k>=t?B=R:C=R}return[Er[0]+i*B,Er[1]+y*B]},E=r?[-1,1].map(p=>Math.atan2(r.z+p*3.1-Er[1],r.x+1.4-Er[0])):[],x=p=>E.slice(0,2).some(i=>El(Math.atan2(xl(p-i),yl(p-i)))<.26);for(let p=0;p<Kd;p++){let i=(p+.5+.62*(f()-.5))/Kd*gc;(!r||!x(i))&&E.push(i)}for(let p of E){let i=I(p),y=I(p+.015);if(!i||!y)continue;let B=wl(y[0]-i[0],y[1]-i[1])||1,C=[(y[0]-i[0])/B,(y[1]-i[1])/B],S=[C[1],-C[0]],R=Math.atan2(C[1],C[0]),k=(T,D)=>[i[0]+C[0]*T+S[0]*D,i[1]+C[1]*T+S[1]*D],z=.46+.34*f(),M=f()<.5?-1:1;if(v(...k(0,.1+.16*f()),z,R+.7*(f()-.5))){v(...k(M*z*(1.12+.2*f()),.02+.3*f()),z*(.5+.16*f()),R+1.2*(f()-.5)),f()<.7&&v(...k(-M*z*(1.18+.25*f()),.28+.25*f()),z*(.3+.16*f()),f()*gc),f()<.55&&v(...k(M*z*(1.9+.3*f()),.3+.35*f()),z*(.24+.12*f()),f()*gc);for(let T=0,D=o?2:4;T<D;T++)v(...k((f()-.5)*z*3.4,.3+z*(.5+.7*f())),.045+.07*f(),f()*gc,.95)}}let b=new et;for(let[p,i,y]of[["position",l,3],["girth",m,1],["worn",u,2],["foot",A,1]])b.setAttribute(p,new Ye(i,y));b.setIndex(c),b.computeVertexNormals();let w=new Ce(b,new Et);return w.name="shore_stones",w.userData.stones=h,w.userData.boulders=g,w.userData.lain=s,dv(w.material,t),w}function dv(e,t){e.customProgramCacheKey=()=>"crag-v761",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth, foot; attribute vec2 worn; varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vCrag = vec4(worn.x, girth, worn.y, foot); vCragAt = position; vCragN = normal;
      { float away = distance(position, cameraPosition), last = mix(${(Va.far/Va.last).toFixed(2)}, ${(Va.far/Va.big).toFixed(2)}, smoothstep(.16, .30, girth)); transformed.y -= (girth * 1.1 + .03) * smoothstep(${Va.near}., ${Va.far}., away * max(1. / girth, last)); }`),n.fragmentShader=`varying vec4 vCrag; varying vec3 vCragAt, vCragN;
`+fc+Vd+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = cragPaint(vCragAt, normalize(vCragN), vCrag.xyz, vCragAt.y - (${t.toFixed(4)}), vCrag.w);`)}}function jd(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],f=new Int32Array(o.count);for(let x=0;x<o.count;x++){let b=[o.getX(x),o.getY(x),o.getZ(x)],w=b.map(p=>Math.round(p*1e4)).join();r.has(w)||(r.set(w,a.length),a.push(b)),f[x]=r.get(w)}let l=a.length,m=(x,b)=>x<b?x*l+b:b*l+x,u=new Map;for(let x=0;x<n.count;x+=3)for(let b=0;b<3;b++){let w=f[n.getX(x+b)],p=f[n.getX(x+(b+1)%3)];w!==p&&u.set(m(w,p),(u.get(m(w,p))||0)+1)}let A=[...u].filter(([,x])=>x===1).map(([x])=>[Math.floor(x/l),x%l]),c=[...new Set(A.flat())],s=new Map;for(let[x,b]of A){let w=a[x],p=a[b].map((B,C)=>B-w[C]),i=Math.hypot(...p);if(i<2*.004)continue;let y=[];for(let B of c){let C=[a[B][0]-w[0],a[B][1]-w[1],a[B][2]-w[2]],S=(C[0]*p[0]+C[1]*p[1]+C[2]*p[2])/i/i;S*i<.004||(1-S)*i<.004||Math.hypot(C[0]-S*p[0],C[1]-S*p[1],C[2]-S*p[2])<.001&&y.push(B)}y.length&&s.set(m(x,b),y)}if(!s.size)return 0;let d=[],h=[...f],g=[],v=x=>a[h[x]],I=x=>{for(let b=0;b<3;b++){let w=x[b],p=x[(b+1)%3],i=x[(b+2)%3],y=v(w),B=v(p),C=s.get(m(h[w],h[p]))||s.get(x.cut?.[b]);if(!C)continue;let S=B.map((_,L)=>_-y[L]),R=S[0]**2+S[1]**2+S[2]**2,k=_=>((a[_][0]-y[0])*S[0]+(a[_][1]-y[1])*S[1]+(a[_][2]-y[2])*S[2])/R,z=C.map(_=>[k(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,L)=>_[0]-L[0]);if(!z.length)continue;let[M,T]=z[z.length>>1],D=o.count+d.length,Q=x.cut?.[b]??m(h[w],h[p]);d.push([w,p,M]),h.push(T);let N=[w,D,i],F=[D,p,i];N.cut=[Q,void 0,x.cut?.[(b+2)%3]],F.cut=[Q,x.cut?.[(b+1)%3],void 0],I(N),I(F);return}g.push(x[0],x[1],x[2])};for(let x=0;x<n.count;x+=3)I([n.getX(x),n.getX(x+1),n.getX(x+2)]);let E=o.count+d.length;for(let[x,b]of Object.entries(e.attributes)){let w=b.itemSize,p=new t(new b.array.constructor(E*w),w,b.normalized);for(let i=0;i<o.count;i++)for(let y=0;y<w;y++)p.setComponent(i,y,b.getComponent(i,y));d.forEach(([i,y,B],C)=>{let S=o.count+C;for(let R=0;R<w;R++)p.setComponent(S,R,x==="position"?a[h[S]][R]:p.getComponent(i,R)*(1-B)+p.getComponent(y,R)*B)}),e.setAttribute(x,p)}return e.setIndex(new t(new(E>65535?Uint32Array:Uint16Array)(g),1)),d.length}function Jd(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(A,c)=>c),a=A=>{for(;r[A]!==A;)A=r[A]=r[r[A]];return A};for(let A=0;A<n.count;A++){let c=[n.getX(A),n.getY(A),n.getZ(A)].map(s=>Math.round(s*1e3)).join();o.has(c)?r[a(A)]=a(o.get(c)):o.set(c,A)}for(let A=0;A<t.count;A+=3){let c=a(t.getX(A));r[a(t.getX(A+1))]=c,r[a(t.getX(A+2))]=c}let f=new Map;for(let A=0;A<t.count;A+=3){let c=a(t.getX(A)),s=f.get(c)||f.set(c,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(c);s.n++;for(let d=0;d<3;d++){let h=t.getX(A+d);[n.getX(h),n.getY(h),n.getZ(h)].forEach((g,v)=>{s.lo[v]=Math.min(s.lo[v],g),s.hi[v]=Math.max(s.hi[v],g)})}}let l=A=>{let c=f.get(A),[s,d,h]=c.hi.map((g,v)=>g-c.lo[v]);return c.n<=24&&s<.4&&h<.4&&s>.1&&h>.1&&d>4},m=[];for(let A=0;A<t.count;A+=3)l(a(t.getX(A)))||m.push(t.getX(A),t.getX(A+1),t.getX(A+2));let u=(t.count-m.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(m),1)),u}var Xd={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var bl={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var vc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var br={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var me={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},pictures:{oak:"aged-oak",timber:"oil_EaveTimber"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};var xc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,$d=[],Zd=e=>{$d.push(e)},Xt=e=>{for(let t of $d)t(e);xc&&window.parent.postMessage({isola:"v1",...e},location.origin)},xv={opening:!1};function eh(e,t,n){return new Promise(o=>{let r=null,a=!1,f=()=>{clearTimeout(l),removeEventListener("message",m),o(r)},l=setTimeout(()=>{a||f()},2500);function m(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,xv.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),f()))}addEventListener("message",m),Xt({type:"hello",glb:e,build:t,bytes:n})})}function th(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new X),a=new Uint8Array(32),f=new X,l=new we(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let g=Math.round(31*o.getX(h));if(g<0||g>31)return null;o.getY(h)<.99&&(r[g].add(f.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),a[g]++)}if(a.some(h=>h!==8))return null;let m=new X(.006,0,.06),u=new Float32Array(32),A=new X,c=0,s=0,d=0;for(let h=0;h<r.length;h++){let g=Math.max(0,(h-2)/29),v=4*g*(1-g);r[h].multiplyScalar(1/a[h]).addScaledVector(m,Ct.smoothstep(g,.9,1)),h&&(f.subVectors(r[h],r[h-1]),u[h]=u[h-1]+f.length(),f.normalize(),A.addScaledVector(f,g-s),c+=f.y*(v-d)),s=g,d=v}if(Math.abs(c)<.01)return null;for(let h=0;h<o.count;h++){let g=Math.round(31*o.getX(h));l.setXYZ(h,Math.max(0,(g-2)/29),u[g],o.getY(h))}return t.setAttribute("cord",l),{eye:r[2],sag:A.divideScalar(c),tie:m}}var oh=`
  vLay=cord;
  float t=cord.x;
  vec3 shift=cross(spin,uEye-uBoatC)+vec3(0.,uBoatHeave,0.);
  if(t==0.) rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
  else {
    rB+=shift*(1.-t)+uTie*smoothstep(.9,1.,t);
    rB.y+=4.*t*(1.-t)*dot(uSag,shift);
  }
`,nh=`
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
`;var{sin:Ka,cos:yc,PI:Fs,abs:Ko,min:$t,max:_t,hypot:Hs,floor:Il,sign:yv}=Math,pt=(e,t,n)=>new X(e,t,n),rh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},wv=1,Ev=2,ah=3,bv=4,sh=5,Bv=6,ih=7,ch=8,lh=9,fh=10,Iv=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],Cv={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Ya=e=>e<=0?0:e>=12?13:e+.5,Sv=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],Ah=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),Ps=(e,t)=>{if(e<0){let o=Ps(0,t),r=Ps(1,t);return o.map((a,f)=>2*a-r[f])}if(e>12){let o=Ps(12,t),r=Ps(11,t);return o.map((a,f)=>2*a-r[f])}if(e===0||e===12){let o=Cv[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Iv[Ko(e-6)][t];return[Sv[e],n[0],n[1]]},Mv=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>Ps(o-1,t))),rn=(e,t)=>{let n=$t(12.99999,_t(0,t*13)),o=$t(11,_t(0,n<1.5?0:Il(n-.5))),r=Ya(o),a=Ya(o+1),f=a-r,l=(n-r)/f,m=Mv[e],u=(A,c)=>{let s=A?Ya(A)-Ya(A-1):1.5,d=A<12?Ya(A+1)-Ya(A):1.5,h=(m[A+1][c]-m[A][c])/s,g=(m[A+2][c]-m[A+1][c])/d;return(h*d+g*s)/(s+d)};return[0,1,2].map(A=>{let c=m[o+1][A],s=m[o+2][A],d=u(o,A)*f,h=u(o+1,A)*f,g=l*l,v=g*l;return(2*v-3*g+1)*c+(v-2*g+l)*d+(3*g-2*v)*s+(v-g)*h})},Qv=(e,t)=>e<0?rn(0,t).map((n,o)=>2*n-rn(1,t)[o]):e>6?rn(6,t).map((n,o)=>2*n-rn(5,t)[o]):rn(e,t),Jn=(e,t)=>{let n=$t(5,Il(t)),o=t-n,r=[-1,0,1,2].map(a=>Qv(n+a,e));return[0,1,2].map(a=>Ah(r[0][a],r[1][a],r[2][a],r[3][a],o))},Gs=(e,t)=>{let o=Jn(_t(0,e-.004),t),r=Jn($t(1,e+.004),t),a=Jn(e,_t(0,t-.05)),f=Jn(e,$t(6,t+.05)),l=pt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return pt(f[0]-a[0],f[2]-a[2],f[1]-a[1]).cross(l).normalize().multiplyScalar(-1)},Bl=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;rn(4,r)[0]<e?t=r:n=r}return(t+n)/2},Yr=.027,wc=(e,t,n=Yr)=>{let o=Jn(e,t),r=Gs(e,t);return pt(o[0]-r.x*n,o[2]-r.y*n,_t(.004,o[1]-r.z*n))},Ns=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;rn(6,r)[0]<e?t=r:n=r}return rn(6,(t+n)/2)},Co={x:.48,w:.05,y:.058,t:.0175};function uh(e=!1){let{put:t,index:n,mesh:o}=ma(pt(1,1,1),e,900),[r,a]=rh.c,[f,l]=rh.axis,m=(E,x)=>x?pt(E.x*f-E.z*l,E.y,E.x*l+E.z*f):pt(r+E.x*f-E.z*l,.02+E.y,a+E.x*l+E.z*f),u=(E,x,b,w,p)=>p?n.push(E,b,x,E,w,b):n.push(E,x,b,E,b,w),A=(E,x)=>E*20+x,c=(E,x,b=0)=>{let w=_t(0,$t(1,(Ns(_t(-1.2,$t(1.2,E)))[2]-x)/.2)),p=x<Co.y-.01?.3*_t(0,1-_t(0,Ko(Ko(E)-Co.x)-Co.w)/.07):0,i=.26*_t(0,$t(1,(Ko(E)-.8)/.25));return _t(.25,1-.38*w-p-i*(.4+.6*w))},s=e?26:46,d=.0062;for(let E of[1,-1])for(let x=0;x<6;x++)for(let b of[0,1]){let w=e?[0,.5,1]:[0,.33,.67,1],p=[],i=b?[...w.map(y=>[y,-Yr-d*.8*(1-y),0]),[1,-Yr-d*.8,1]]:[[0,-.001,1],[0,d-.0014,1],...w.map(y=>[y+(y?0:.02),d*(1-y),0])];for(let[y,B,C]of i){let S=[];for(let R=0;R<=s;R++){let k=R/s,z=k,M=$t(6,x+y),T=Jn(z,M),D=Gs(z,M),Q=$t(1,$t(z,1-z)*14),N=b?B:B*Q,F=pt(T[0]+D.x*N,T[2]+D.y*N,_t(b?.003:0,T[1]+D.z*N)),_=pt(0,1,0).addScaledVector(D,-D.y).normalize(),L=b?C?_.clone():D.clone().multiplyScalar(-1):C?_.clone().multiplyScalar(-1).addScaledVector(D,.35):D.clone();L.normalize(),F.z*=E,L.z*=E;let P=T[0],H=(y-.5)*2,G=Hs(...rn(x+1,z).map((O,U)=>O-rn(x,z)[U]))/2;S.push(t(m(F),m(L,1),[P,H*G,C?1:0,A(b?Ev:wv,x+(E<0?6:0))],[G,1,1.2,b?c(P,T[2])*(C?.62:1):C?.5:1]))}p.push(S)}for(let y=0;y+1<p.length;y++){if(!b&&y===1)continue;let B=b&&y===p.length-2?E>0:E>0!=!!b;for(let C=0;C<s;C++)u(p[y][C],p[y+1][C],p[y+1][C+1],p[y][C+1],B)}}function h(E,x,b,w,p,{r:i=.004,caps:y=[1,1],shade:B=()=>1,h:C=null}={}){let S=e?1:2,R=4*(S+1),k=[],z=[];for(let F=0;F<=x;F++)z.push(b(F/x));let M=0,T=z.map(([F,_],L)=>{let P=z[_t(0,L-1)][0],H=z[$t(x,L+1)][0],G=H.clone().sub(P).normalize(),O=_.clone().addScaledVector(G,-_.dot(G)).normalize();return[F,G,O,G.clone().cross(O)]}),D=z.reduce((F,_,L)=>F+(L?_[0].distanceTo(z[L-1][0]):0),0),Q=(F,_)=>{let[L,P,H,G]=T[F],[O,U]=C?C(F/x):[w,p],J=[],q=$t(i,O*.8,U*.8),W=_?q*.45:0;for(let V=0;V<4;V++)for(let ee=0;ee<=S;ee++){let oe=(V+ee/S)*Fs/2,ae=[1,-1,-1,1][V],te=[1,1,-1,-1][V],$=yc(oe),Z=Ka(oe),ie=ae*(O-q-W)+$*q,de=te*(U-q-W)+Z*q,re=L.clone().addScaledVector(H,ie).addScaledVector(G,de),he=H.clone().multiplyScalar($).addScaledVector(G,Z).addScaledVector(P,_*.8).normalize();J.push(t(m(re),m(he,1),[M-D/2,ie,de,E],[O,U,D/2,B(re,he)]))}return J},N=$t(.0035,D/x*.3);for(let F=0;F<=x;F++)if(F&&(M+=z[F][0].distanceTo(z[F-1][0])),F===0&&y[0])k.push(Q(0,-1)),T[0][0]=T[0][0].clone().addScaledVector(T[0][1],N),k.push(Q(0,0));else if(F===x&&y[1]){let _=T[x][0].clone();T[x][0]=_.clone().addScaledVector(T[x][1],-N),k.push(Q(x,0)),T[x][0]=_,k.push(Q(x,1))}else k.push(Q(F,0));for(let F=0;F+1<k.length;F++)for(let _=0;_<R;_++)u(k[F][_],k[F][(_+1)%R],k[F+1][(_+1)%R],k[F+1][_]);for(let F of[0,1])if(y[F]){let _=k[F?k.length-1:0],[L,P]=T[F?x:0],H=P.clone().multiplyScalar(F?1:-1),G=t(m(L),m(H,1),[(F?1:-1)*D/2,0,0,E],[w,p,D/2,B(L,H)]);for(let O=0;O<R;O++)F?n.push(G,_[O],_[(O+1)%R]):n.push(G,_[(O+1)%R],_[O])}}let g=pt(0,0,1),v=pt(0,1,0);{let E=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],x=E.length-1,b=i=>{let y=$t(x-1e-6,i*x),B=Il(y),C=y-B,S=k=>E[_t(0,$t(x,k))];return[0,1].map(k=>Ah(S(B-1)[k],S(B)[k],S(B+1)[k],S(B+2)[k],C))},w=i=>.026+.012*_t(0,$t(1,(Ko(i)-.8)/.3)),p=i=>{let y=b(_t(0,i-.01)),B=b($t(1,i+.01)),C=Hs(B[0]-y[0],B[1]-y[1]);return[-(B[1]-y[1])/C,(B[0]-y[0])/C]};h(A(ih,0),e?40:70,i=>{let y=b(i),B=p(i),C=w(y[0]);return[pt(y[0]+B[0]*C,y[1]+B[1]*C,0),g]},.0175,.03,{r:.006,h:i=>[.0175+.002*_t(0,Ko(i-.5)*2-.93)/.07,w(b(i)[0])]});for(let i of[1,-1])h(A(ih,i>0?1:2),9,y=>{let B=i>0?1:0,C=y*5.9+.05,S=Jn(B,C);return[pt(S[0]-i*(.04-.006*y),S[2]+.012*(1-y),0),g]},.023,.016,{r:.004,shade:y=>c(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((E,x)=>{let b=Bl(E);h(A(ah,x),e?18:30,w=>{let p=w*2-1,i=Ko(p)*5.88,y=wc(b,i,Yr+.0085);if(i<.9){let B=wc(b,.9,Yr+.0085);y.y=_t(y.y,B.y)}return y.z*=yv(p)||1,Ko(p)<.02&&(y.z=0),[y,pt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:w=>c(w.x,w.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([E,x],b)=>{let w=p=>-.0585+.078*p*p+.002*Ka(b*2.1);h(A(bv,b),e?6:12,p=>{let i=(p*2-1)*x;return[pt(i+.008*Ka(b*3),w(i),E*(1-.1*(i/x)**2)),g]},.048,.0065,{r:.0035,shade:(p,i)=>c(p.x,p.y+.03)*(i.y<-.3?.5:1)*(1-.22*_t(0,(Ko(p.z)-.2)/.06))})});for(let E of[1,-1])h(A(ah,E>0?10:11),e?10:18,x=>{let b=(x*2-1)*.74,w=Bl(b),p=3,i=6;for(let B=0;B<18;B++){let C=(p+i)/2;Jn(w,C)[2]<.029?p=C:i=C}let y=wc(w,p,Yr+.021);return y.y=.029,y.z*=E,[y,v]},.0125,.0065,{r:.003,shade:x=>c(x.x,x.y)});for(let E of[1,-1]){let x=Bl(E*Co.x),b=4,w=6;for(let i=0;i<18;i++){let y=(b+w)/2;Jn(x,y)[2]<Co.y?b=y:w=y}let p=wc(x,b,Yr+.004).z;h(A(ch,E>0?1:0),12,i=>[pt(E*Co.x,Co.y+.003*yc((i-.5)*Fs),(i*2-1)*p),pt(1,0,0)],Co.w,Co.t,{r:.006,shade:(i,y)=>(y.y<-.3?.42:1)*(1-.34*_t(0,(Ko(i.z)-.28)/.13))});for(let i of[1,-1]){let y=Ns(E*Co.x);h(A(ch,2+(E>0?2:0)+(i>0?1:0)),6,B=>{let C=B*Fs/2,S=y[2]-Co.y-.012;return[pt(E*Co.x,Co.y+Co.t+.004+S*(1-yc(C))*.92,i*(p-.004-.07*(1-Ka(C))+.01*B)),pt(1,0,0)]},.0095,.009,{r:.003,h:B=>[.0095,.007+.009*Ka(B*Fs)],shade:()=>.86})}}for(let E of[1,-1]){let x=(b,w,p)=>{let i=b,y=rn(6,i),B=Gs(i,5.9),C=Hs(B.x,B.z)||1,S=pt(B.x/C,0,B.z/C);return pt(y[0]+S.x*w,y[2]+p,_t(.012,y[1]+S.z*w)*E)};h(A(sh,E>0?0:1),e?30:54,b=>{let w=Gs(b,5.9),p=Hs(w.x,w.z)||1;return[x(b,-.0145,.0275),pt(w.x/p,.12,E*w.z/p)]},.0295,.0265,{r:.007,shade:(b,w)=>{let p=w.z*E<-.3;return w.y<-.4?.5:p?.74:1}}),h(A(Bv,E>0?0:1),e?30:54,b=>{let w=Gs(b,5.8),p=Hs(w.x,w.z)||1;return[x(b,.0065,-.0165),pt(0,1,0).addScaledVector(pt(w.x/p,0,E*w.z/p),-.12)]},.0125,.0085,{r:.006,shade:(b,w)=>w.y<-.4?.72:1})}for(let[E,x,b]of[[1,.945,1.225],[-1,.93,1.262]]){let w=e?5:9,p=e?4:8,i=C=>_t(.003,Ns(E*C)[1]-.03),y=(C,S)=>Ns(E*C)[2]+.03+.008*(1-S*S),B=[];for(let C=0;C<=w;C++){let S=x+(b-x)*C/w,R=[];for(let k=0;k<=p;k++){let z=k/p*2-1,M=C===0?.035*(1-z*z):.035*(1-z*z)*(1-C/w)**2;R.push(t(m(pt(E*(S+M),y(S,z),z*i(S))),m(pt(0,1,.06*z).normalize(),1),[E*(S+M),z*i(S),0,A(lh,E>0?0:1)],[i(S),1,1.3,1-.3*_t(0,Ko(z)-.72)/.28]))}B.push(R)}for(let C=0;C<w;C++)for(let S=0;S<p;S++)u(B[C][S],B[C][S+1],B[C+1][S+1],B[C+1][S],E<0);h(A(lh,E>0?2:3),e?6:12,C=>{let S=C*2-1;return[pt(E*(x+.035*(1-S*S)),y(x,S)-.01,S*(i(x)+.006)),v]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let E of[1,-1]){let b=Ns(.15),w=b[2]+.054,p=E*(b[1]-.016);h(A(sh,E>0?2:3),4,y=>[pt(.15+(y-.5)*.17,w+.0045,p),g],.023,.0085,{r:.005});let i=y=>{let B=(y-.5)*1.36*Fs;return pt(.15+.024*Ka(B)*(1+.1*Ko(y-.5)*2),w+.052-.03*yc(B),p)};h(A(fh,0),e?9:16,y=>[i(y),g],.0052,.0046,{r:.0044}),h(A(fh,1),2,y=>[pt(.15,w+.008+.016*y,p),g],.0064,.0064,{r:.006})}return o()}var dh=`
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
`;var gt={c:{value:new X(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function hh(e,t={value:.02}){gt.level=t,e.then(n=>{gt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let f of n.polygon){let l=f[0]-a[0],m=f[1]-a[1],u=l*l+m*m;u>o&&(o=u,r=[l,m])}gt.axis.value.set(r[0],r[1]).normalize(),gt.ready=!0}).catch(()=>{})}var ja=e=>2*Math.PI/e;function mh(e,t=gt.level.value){gt.heave.value=t-.02+.02*Math.sin(e*ja(4.3))+.008*Math.sin(e*ja(3.1)+1.3),gt.roll.value=.021*Math.sin(e*ja(4.7)+.7)+.009*Math.sin(e*ja(3.3)),gt.pitch.value=.012*Math.sin(e*ja(3.9)+2)+.005*Math.sin(e*ja(5)+.4)}function ph(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&th(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=f=>{a&&a.call(e,f),Object.assign(f.uniforms,{uBoatC:gt.c,uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch,uBoatInv:r}),o&&Object.assign(f.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(f.uniforms.uBoatSea=gt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";f.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      {
        vec3 wpB = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 rB = wpB - uBoatC;
        vec2 across=vec2(-uBoatAxis.y,uBoatAxis.x);
        vec3 spin=vec3(uBoatRoll*uBoatAxis+uBoatPitch*across,0.).xzy;
        ${o?oh:n?`
          rB+=(cross(spin,rB)+vec3(0.,uBoatHeave,0.))*(1.-smoothstep(.9,2.4,length(rB.xz)));`:`
          vHull.xy=vec2(dot(rB.xz,uBoatAxis),dot(rB.xz,across));
          vHull.w=rB.y; vOak=oak; vOakHalf=oakHalf;
          rB+=cross(spin,rB)+vec3(0.,uBoatHeave,0.);
          vHull.z=rB.y+uBoatC.y-uBoatSea;
          transformedNormal+=cross(mat3(viewMatrix)*spin,transformedNormal);`}
        transformed = (uBoatInv * vec4(rB + uBoatC, 1.0)).xyz;
      }`),f.fragmentShader=l+(n?"":pa+dh)+f.fragmentShader.replace("#include <opaque_fragment>",(o?nh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:Xn,cos:Ec,PI:Rv,abs:Ws,min:gh,max:vh}=Math,Mn=(e,t,n)=>new X(e,t,n),Cl=Rv*2,Zn={s:[-2.735,2.7],t:.446,top:.342,thick:.058},Qn={t:.335,w:.083,y:[.118,.283]},$n={t:.372,w:.078,y:[.34,.418]},Br={r:.086,top:.876,foot:-1.25},jr={r:.097,top:.868,tie:.735},Sl={s:.092,t:.052,foot:-1.15},Lo={s:.128,w:.04,y:[.04,.116],t:.7},xh=200,Ml=150,Ql=100,kv=()=>{let e=[],[t,n]=Zn.s,o=29,r=t,a=Array.from({length:o},(m,u)=>.15+.062*dr(u+3)),f=Array.from({length:o-1},(m,u)=>.007+.01*dr(u+71)),l=(n-t-f.reduce((m,u)=>m+u,0))/a.reduce((m,u)=>m+u,0);return a.forEach((m,u)=>{e.push({s:r+m*l/2,w:m*l/2,k:u}),r+=m*l+(f[u]||0)}),e};function yh(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=ma(Mn(1,1,1),e,xh),[f,l]=ut.centre,[m,u]=ut.axis,A=Mn(m,0,u),c=Mn(-u,0,m),s=Mn(0,1,0),d=(x,b,w)=>Mn(f+m*x-u*b,w,l+u*x+m*b),h=1;for(let x of[-1,1])t(h++,d(Zn.s[0]+.035,x*Qn.t,(Qn.y[0]+Qn.y[1])/2),d(Zn.s[1]-.04,x*Qn.t,(Qn.y[0]+Qn.y[1])/2),s,(Qn.y[1]-Qn.y[0])/2,Qn.w,{rows:14,r:.012,dark:(b,w)=>b>.02?.62:w*x>0?.8:.92});h=10;for(let{s:x,w:b,k:w}of kv()){let p=B=>dr(w*7+B)-.5,i=Zn.top-Zn.thick/2+.004*p(1),y=Zn.t;t(h++,d(x+.006*p(2),-y+.02*p(3),i+.003*p(4)),d(x-.006*p(2),y+.02*p(5),i-.003*p(4)),A,b,Zn.thick/2,{rows:9,r:.009,dark:(B,C,S,R)=>Ws(S)>y-.014?.5:(Ws(R)>.5?.5:1)*(C>0?.55:1)*(1-.3*vh(0,gh(1,(Ws(S)-.25)/.05)))})}h=50;for(let x of[-1,1]){let b=x<0?.42:-.36,w=($n.y[0]+$n.y[1])/2;for(let[p,i]of[[Zn.s[0]-.012,b-.004],[b+.004,Zn.s[1]+.012]]){let y=dr(h*3)-.5;t(h++,d(p,x*$n.t+.006*y,w),d(i,x*$n.t-.006*y,w+.003*y),c,$n.w,($n.y[1]-$n.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let B=Math.round((i-p)/.85);for(let C=0;C<B;C++)n(d(p+(i-p)*(C+.5)/B+.05*(dr(h*5+C)-.5),x*$n.t,$n.y[1]-6e-4),s,h*9+C-450)}}h=60;for(let x of[-1,1])for(let b of[-1,1])t(h++,d(x*ut.end[0],b*ut.end[1],Sl.foot),d(x*ut.end[0],b*ut.end[1],Qn.y[0]+.004),A,Sl.s,Sl.t,{rows:6,r:.012,dark:(w,p,i)=>i>.52?.62:1});for(let x of[-1,1])t(h++,d(x*Lo.s,-Lo.t-.012*x,(Lo.y[0]+Lo.y[1])/2),d(x*Lo.s,Lo.t-.01*x,(Lo.y[0]+Lo.y[1])/2),A,Lo.w,(Lo.y[1]-Lo.y[0])/2,{rows:9,r:.01,dark:(b,w,p)=>Ws(p)<.44?.52:1});let g=60;for(let x of[-1,1])for(let b of[-1,1])n(d(x*(Lo.s+Lo.w-4e-4),b*ut.middle,.078),A.clone().multiplyScalar(x),g++);h=Ql;let v=[[.01,-.006],[-.008,.01]];[-1,1].forEach((x,b)=>t(h++,d(0,x*ut.middle,Br.foot),d(v[b][0],x*ut.middle+v[b][1],Br.top-.02*b),A,Br.r,Br.r,{round:!0,taper:.045,rows:14,r:.014,dark:(w,p,i)=>{let y=(Br.foot+Br.top)/2+i;return y<.42&&y>.1&&p*x<0?.74:1}}));let[I,E]=ut.mooring;t(h++,d(I,E,Br.foot),d(I-.004,E+.006,jr.top),A,jr.r,jr.r,{round:!0,taper:.03,rows:14,r:.016,dark:(x,b,w)=>{let p=(Br.foot+jr.top)/2+w;return Ws(p-jr.tie+.03)<.075?.66:1}});{let b=e?40:76,w=e?5:8,p=jr.r*.985+.0135*.82,i=2.62,y=Math.atan2(.48-E,2.645-I),B=[],C=0,S=null,R=null;for(let M=0;M<=b;M++){let T=M/b,D=y-T*i*Cl,Q=Mn(I+Ec(D)*(p+.004*Xn(T*40)),E+Xn(D)*(p+.004*Xn(T*40)),jr.tie-.003-T*i*.0135*1.92+.004*Xn(D*2+1));B.push(Q)}{let M=B[b],T=y-i*Cl,D=Mn(Ec(T),Xn(T),0),Q=Mn(Xn(T),-Ec(T),0);for(let N=1;N<=10;N++){let F=N/10;B.push(M.clone().addScaledVector(D,.016*Xn(F*2.4)).addScaledVector(Q,.04*Xn(F*1.6)).add(Mn(0,0,-.19*F*(.45+.55*F))))}}let k=[];B.forEach((M,T)=>{let D=d(M.x,M.y,M.z),Q=B[gh(T+1,B.length-1)],N=B[vh(T-1,0)],F=d(Q.x,Q.y,Q.z).sub(d(N.x,N.y,N.z)).normalize(),_=Mn(0,0,0);R=(R||s.clone()).addScaledVector(F,-(R||s).dot(F)).normalize(),_.crossVectors(F,R),S&&(C+=D.distanceTo(S)),S=D;let L=T===B.length-1,P=T>B.length-3?1.22:1;for(let H=0;H<w;H++){let G=H/w*Cl,O=R.clone().multiplyScalar(Ec(G)).addScaledVector(_,Xn(G));k.push(o(D.clone().addScaledVector(O,.0135*(L?.55:P)),O,[C,G,0,Ml],[.0135,.0135,1,T<b?.86:1]))}});for(let M=0;M+1<B.length;M++)for(let T=0;T<w;T++){let D=k[M*w+T],Q=k[M*w+(T+1)%w],N=k[(M+1)*w+T],F=k[(M+1)*w+(T+1)%w];r.push(D,Q,N,Q,F,N)}let z=(B.length-1)*w;for(let M=1;M+1<w;M++)r.push(k[z],k[z+M+1],k[z+M])}return a()}var Tv=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${xh-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${Ml-.5}&&id<${Ml+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${Ql-.5}&&id<${Ql+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`;function wh(e,t){let n=e.onBeforeCompile;e.onBeforeCompile=o=>{n.call(e,o),o.uniforms.uPierSea=t,o.vertexShader=`attribute vec4 oak, oakHalf; varying vec4 vOak, vOakHalf;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vOak=oak; vOakHalf=oakHalf;`),o.fragmentShader=`uniform float uPierSea; varying vec4 vOak, vOakHalf;
`+H0+pa+Tv+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function Eh(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let f=1.538,l=.31,m=f+l,u=0;for(let A=0;A<o.count;A++){let c=o.getY(A)*a[5]+a[13];if(c>m||c<f-.002)continue;let s=o.getX(A)*a[0]+o.getZ(A)*a[8]+a[12],d=o.getX(A)*a[2]+o.getZ(A)*a[10]+a[14],h=f-t(s,d)+.045;if(!(h<=0||h>.61)){if(o.setY(A,o.getY(A)-h*(m-c)/(l*a[5])),r){let g=r.getX(A),v=r.getY(A)/(1+h/l),I=r.getZ(A),E=1/Math.max(1e-4,Math.sqrt(g*g+v*v+I*I));r.setXYZ(A,g*E,v*E,I*E)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function bh(e,t,n,o,r,a){let f=e.position,l=e._root3q,m=o.elements,u=f.array,A=l.array;if(!(u instanceof Int16Array&&f.normalized&&A instanceof Int16Array))return()=>null;let c=f.isInterleavedBufferAttribute?f.data.stride:f.itemSize,s=f.offset||0,d=n.x/32767,h=n.y/32767,g=n.z/32767,v=m[0]/32767,I=m[5]/32767,E=m[10]/32767,x=r<=2.04?[2.04]:[1,4,8];function b(w,p,i,y,B,C,S){for(let R=w;R<p;R++){let k=t[R],z=t[R+1];if(k===z)continue;let M=A[k*4+3]*(8/32767);if(!M)continue;let T=m[12]+A[k*4]*v,D=m[13]+A[k*4+1]*I,Q=m[14]+A[k*4+2]*E,N=(A[4*k]+32768>>11)*32+(A[4*k+2]+32768>>11),F=i[N];if(!F){F=new Float64Array(2+x.length*4);for(let J=0;J<F.length;J+=2)F[J]=1/0,F[J+1]=-1/0;i[N]=F,F.number=y.push(F)-1}S[R-w]=F.number,B[0]=Math.min(B[0],T),B[2]=Math.min(B[2],Q),C[0]=Math.max(C[0],T),C[2]=Math.max(C[2],Q);let _=0,L=0,P=0,H=0,G=0,O=0;for(let J=k*c+s,q=z*c+s;J<q;J+=c){let W=u[J],V=u[J+2];_=Math.min(_,W),L=Math.max(L,W),P=Math.min(P,V),H=Math.max(H,V);let ee=u[J+1];G=Math.min(G,ee),O=Math.max(O,ee)}let U=h*Math.min(1,M);F[0]=Math.min(F[0],D+G*U),F[1]=Math.max(F[1],D+O*U);for(let J=0;J<x.length;J++){let q=Math.min(M,x[J]),W=2+J*4;F[W]=Math.min(F[W],T+_*d*q),F[W+1]=Math.max(F[W+1],T+L*d*q),F[W+2]=Math.min(F[W+2],Q+P*g*q),F[W+3]=Math.max(F[W+3],Q+H*g*q)}}}return(w,p)=>{let i=[],y=x.map(()=>[]),B=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(p-w);b(w,p,[],i,B,C,S);for(let R of i)for(let k=0;k<x.length;k++){let z=new ct,M=2+k*4;z.min.set(R[M]-.39,R[0]-.19,R[M+2]-.39),z.max.set(R[M+1]+.39,R[1]+.02,R[M+3]+.39),y[k].push(z)}return{min:B,max:C,groups:y,knobs:a,tileOf:S}}}var Bh={path_shale:.08,path_grass:.07,rod_fittings:.08},Os=[],Rl=new Yt;function Ih(e){return Os.length=0,e.traverse(t=>{t.isMesh&&Bh[t.name]&&Os.push(t)}),Os}function Dv(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Rl.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),Rl.center.distanceTo(t)-Rl.radius>Bh[e.name]*n}function Ch(e,t,n,o=()=>null,r=()=>[],a=null,f=()=>null,l=()=>null){let m=new je,u=new no,A=[],c=new je,s=new no,d=new X,h=new ke,g=0,v=[];function I(y,B,C,S){let R=v[g-1]||={at:new je().makeScale(0,0,0),look:null,block:null,bank:null,n:0};return B&&R.look&&R.at.equals(y)&&R.block===C&&R.bank===S&&(!C||C.solid)||(R.n++,R.at.copy(y),R.look=B,R.block=C,R.bank=S),R.n}let E=Mi(new je);function x(){for(;A.length;)A.pop().isolaOccluded=!1}function b(y,B=!1){if(a)for(let C of a.bodies)C.mesh.isolaRanges=!B&&y>0&&C.shown?.[y-1]||null;for(let C of t)C.mesh.isolaRanges=y>0&&C.runs?.[y-1]?.live?C.runs[y-1]:null}let w=e.onBeforeRender,p=e.onAfterShadows,i=e.onAfterRender;return e.onBeforeRender=function(y,B,C){w.apply(this,arguments),g++;let S=n.bladeView!==!1&&!n.lodRangeOff&&C.isPerspectiveCamera&&!C.isArrayCamera;S&&u.setFromProjectionMatrix(m.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse));let R=S&&n.houseHides!==!1?o(C):null,k=S&&n.bankHides!==!1?l(C):null,z=k?R?{hides:Q=>k.hides(Q)||R.hides(Q)}:k:R,M=S&&a?f(C):null,T=I(m,S,R,k);for(let Q of t){let{mesh:N,c:F,width:_}=Q;if(!F.cells)continue;let L=(Q.runs||=[])[g-1]||={starts:new Int32Array(F.cells.first.length),counts:new Int32Array(F.cells.first.length),count:0,live:!1};if(L.live=!n.lodRangeOff,!L.live||!N.visible||N.isolaOccluded)continue;let P=F.cells.groups[_];(L.sight!==T||L.boxes!==P||L.culled!==N.frustumCulled||!WA(L.pass,Q.pass))&&(OA(Q,P,S&&N.frustumCulled?u:null,N.frustumCulled?z:null,L),L.sight=T,L.boxes=P,L.culled=N.frustumCulled,L.pass=Q.pass),!L.count&&S&&N.frustumCulled&&(N.isolaOccluded=!0,A.push(N))}let D=null;if(a)for(let Q of a.bodies){let{mesh:N}=Q,F=Q.shown||=[];S&&Q.frame&&Q.frame!==D&&(D=Q.frame,s.setFromProjectionMatrix(c.copy(Q.frame).invert().premultiply(m)),y?.getDrawingBufferSize&&n.roomLevels!==!1?(d.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q.frame),d.grain=qA.px/(.5*C.projectionMatrix.elements[5]*y.getDrawingBufferSize(h).y)):d.grain=0),S&&N.userData.early&&N.visible&&N.onBeforeRender(y,B,C);let _=S&&n.bodyRuns!==!1&&N.visible&&!N.isolaOccluded?a.pass(Q,g-1,Q.frame?s:u,Q.indoors?M:Q.house&&R?.solid?n.houseSelf===!1?null:R.self||null:R,Q.frame?d:null,M||R&&!R.solid?0:T):null;F[g-1]=_,_&&!_.count&&(N.isolaOccluded=!0,A.push(N))}if(S&&Os.length&&y?.getDrawingBufferSize&&n.faint!==!1){d.setFromMatrixPosition(C.matrixWorld);let Q=.5*Math.abs(C.projectionMatrix.elements[5])*(y.getRenderTarget()?.height||y.getDrawingBufferSize(h).y);for(let N of Os)N.visible&&!N.isolaOccluded&&Dv(N,d,Q)&&(N.isolaOccluded=!0,A.push(N))}if(R?.solid)for(let{mesh:Q,drift:N}of r())Q.visible&&!Q.isolaOccluded&&Q.geometry.boundingBox&&R.hides(E.local(Q,N))&&(Q.isolaOccluded=!0,A.push(Q));b(g,!0)},e.onAfterShadows=function(){x(),b(g),p&&p.apply(this,arguments)},e.onAfterRender=function(){i&&i.apply(this,arguments),g=Math.max(0,g-1),b(g)},()=>{x(),g=0,b(0)}}function bc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,f=new(n>65535?Uint32Array:Uint16Array)(n),l=[],m=(u,A)=>{for(let{bytes:c,size:s}of o)for(let d=0,h=u*s,g=A*s;d<s;d++)if(c[h+d]!==c[g+d])return!1;return!0};for(let u=0;u<n;u++){let A=2166136261;for(let{bytes:s,size:d}of o)for(let h=u*d,g=h+d;h<g;h++)A=Math.imul(A^s[h],16777619);let c=(A^A>>>15)&a;for(;r[c]>=0&&!m(u,l[r[c]]);)c=c+1&a;r[c]<0&&(r[c]=l.length,l.push(u)),f[u]=r[c]}if(l.length>n*.9)return e;for(let[u,A]of t){let c=new A.array.constructor(l.length*A.itemSize);l.forEach((s,d)=>c.set(A.array.subarray(s*A.itemSize,(s+1)*A.itemSize),d*A.itemSize)),e.setAttribute(u,new we(c,A.itemSize,A.normalized))}return e.setIndex(new we(f,1)),e}var Us=-3.52,Sh=.812,Bc=.28,zv=.015,{abs:_v,floor:Mh,max:Lv,min:Qh,round:Rh}=Math;function Fv(e){let t=mt.x[0]+.12,n=mt.x[1]-.12,o=Qh(Us-mt.z[0],mt.z[1]-Us)-.12,r=Rh((n-t)/Bc),a=Rh((o-.06)/Bc),f=new X,l=[],m=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[A,c]of e)for(let s=0;s<A.count;s++){f.fromBufferAttribute(A,s).applyMatrix4(c);let d=_v(f.z-Us),h=Mh((f.x-t)/Bc),g=Mh((d-.06)/Bc),v=f.y+Sh*d,I=u[f.z>Us?1:0];for(let E of[h,h+1])for(let x of[g,g+1])E>=0&&E<=r&&x>=0&&x<=a&&(I[x*(r+1)+E]=Qh(I[x*(r+1)+E],v))}return u.forEach((A,c)=>{let s=l.length/3,d=0;for(let h of A)h<1/0&&(d=Lv(d,h));if(d)for(let h=0;h<=a;h++)for(let g=0;g<=r;g++){let v=A[h*(r+1)+g],I=.06+(o-.06)*h/a;if(l.push(t+(n-t)*g/r,(v<1/0?v:d-.25)-Sh*I-zv,Us+(c?I:-I)),g&&h){let E=s+h*(r+1)+g;m.push(E,E-1,E-r-1,E-1,E-r-2,E-r-1)}}}),{pos:l,index:m}}function kh(e,t,n){let o=new je().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let A=u.material?.name,c=u.isMesh&&u.geometry.attributes.position;c&&(A===t.materials.roofPaint1||A===t.materials.roofPaint2)&&(c.array||c.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([c,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:f}=Fv(r);if(!f.length)return null;let l=new et;l.setAttribute("position",new Ye(a,3)),l.setAttribute("normal",new Ye(a.map((u,A)=>A%3===1?1:0),3)),l.setIndex(f);let m=new Ce(l,new Et({color:3809557,side:ot}));return m.name="The boards under the tiles",m.userData.houseWarp=m.userData.keepPainted=!0,n.add(m),m}var Hv=({planes:e},{min:t,max:n})=>!!e&&e.every(({normal:{x:o,y:r,z:a},constant:f})=>o*(o>0?t.x:n.x)+r*(r>0?t.y:n.y)+a*(a>0?t.z:n.z)+f>=1e-6),kl=128,_h=2400,Th=2;function Nv(e,t=_h){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Pv=new je;function Dh(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?Pv.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,f=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,m=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,A=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,c=[];for(let s=0;s<f;s+=kl*3){let d=new ct,{min:h,max:g}=d;for(let v=s,I=Math.min(f,s+kl*3);v<I;v++){let E=(t?t[v]:v)*m+u,x=l[E]*A,b=l[E+1]*A,w=l[E+2]*A,p=a[0]*x+a[4]*b+a[8]*w+a[12],i=a[1]*x+a[5]*b+a[9]*w+a[13],y=a[2]*x+a[6]*b+a[10]*w+a[14];p<h.x&&(h.x=p),p>g.x&&(g.x=p),i<h.y&&(h.y=i),i>g.y&&(g.y=i),y<h.z&&(h.z=y),y>g.z&&(g.z=y)}c.push(d.expandByScalar(n))}return c}function Lh(){let e=[],t=new WeakSet,n=[],o={};function r(c,s=.02,d=!1){if(t.has(c)||!Nv(c,d||c.userData.houseWarp?1:_h))return null;t.add(c),c.updateWorldMatrix(!0,!1);let h=c.geometry,g=new Map,v=c.matrixWorld.clone(),I=d?.isMatrix4?n.find(x=>x.equals(d))||n[n.push(d.clone())-1]:null;for(let x of new Set([h.index,c.userData.lod?.near,c.userData.lod?.far,...(c.userData.lod?.fine||[]).map(b=>b.index)])){if(x===void 0||x&&!x.array)continue;let b=Dh(c,x?x.array:null,s,void 0,I),w=new ct;for(let p of b)w.union(p),I&&(p.room=!0,p.slack=Math.max(0,s-.02));g.set(x||o,{boxes:b,all:w,bytes:x?x.array.BYTES_PER_ELEMENT:1,count:x?x.count:h.attributes.position.count})}let E={mesh:c,g:h,at:v,levels:g,runs:[],stray:s,indoors:!!d,frame:I,house:!!c.userData.houseWarp,own:c.onBeforeRender!==ua.prototype.onBeforeRender&&!c.userData.early,most:Math.max(...[...g.values()].map(x=>x.boxes.length))};return e.push(E),E}function a(c,s=null){let d=e.find(I=>I.mesh===c),h=c.userData.lod,g=c.geometry.attributes.position;if(!d||!h||!d.at.equals(c.matrixWorld))return;let v=s?{array:s,itemSize:3,count:s.length/3}:g;if(v.isInterleavedBufferAttribute?v.data.array:v.array){for(let I of[h.near,h.far,...(h.fine||[]).map(E=>E.index)])if(I?.array&&!d.levels.has(I)){let E=Dh(c,I.array,d.stray,v,d.frame),x=new ct;for(let b of E)x.union(b),d.frame&&(b.room=!0,b.slack=Math.max(0,d.stray-.02));d.levels.set(I,{boxes:E,all:x,bytes:I.array.BYTES_PER_ELEMENT,count:I.count}),E.length>d.most&&(d.most=E.length,d.runs.length=0)}}}function f(c,s,{whole:d,ranges:h,boxes:g,levels:v},I){let E=e.find(w=>w.mesh===c);if(!E||!E.frame||E.own||!E.levels.has(c.geometry.index))return!1;let x=[],b=new ct;for(let w=0;w<g.length;w+=6){let p=new ct;p.min.fromArray(g,w),p.max.fromArray(g,w+3),p.expandByScalar(E.stray),p.room=!0,p.slack=Math.max(0,E.stray-.02),x.push(p),b.union(p)}return E.levels.set(s,{boxes:x,all:b,bytes:s.array.BYTES_PER_ELEMENT,count:d,ranges:h,levels:v,errors:I}),x.length>E.most&&(E.most=x.length,E.runs.length=0),c.geometry.setIndex(s),c.geometry.setDrawRange(0,d),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function m(c,s,d,h,g=null,v=0){let{mesh:I,g:E,at:x}=c,b=I.geometry===E?c.levels.get(E.index||o):null;if(!b||!I.frustumCulled||!x.equals(I.matrixWorld))return null;let{count:w}=b,p=c.runs[s]||={starts:new Int32Array(c.most),counts:new Int32Array(c.most),count:0,drawn:0},i=Math.max(0,E.drawRange.start),y=Math.min(w,i+E.drawRange.count),B=g?g.grain:0;return v&&p.sight===v&&p.level===b&&p.block===h&&p.grain===B&&p.from===i&&p.upto===y?p.said:(p.sight=v,p.level=b,p.block=h,p.grain=B,p.from=i,p.upto=y,p.said=u(c,b,p,d,h,g,i,y))}function u(c,s,d,h,g,v,I,E){let{boxes:x,bytes:b}=s;if(d.count=d.drawn=0,!h.intersectsBox(s.all))return d;let w=Hv(h,s.all);if(g?.apart?.(s.all)&&(g=null),c.own)return x.some(C=>(w||h.intersectsBox(C))&&!(g&&g.hides(C)))?null:l;if(s.ranges){let{ranges:C,levels:S,errors:R}=s,k=0,z=-1;for(let M=0;M<x.length;M++){let T=x[M];if(!(w||h.intersectsBox(T))||g&&g.hides(T))continue;let D=0;if(v){let F=Math.max(T.min.x-v.x,0,v.x-T.max.x),_=Math.max(T.min.y-v.y,0,v.y-T.max.y),L=Math.max(T.min.z-v.z,0,v.z-T.max.z),P=Math.sqrt(F*F+_*_+L*L)*v.grain;for(;D<R.length&&R[D]<=P;)D++}let Q=C[(M*S+D)*2],N=C[(M*S+D)*2+1];N&&(Q===z?d.counts[k-1]+=N:(d.starts[k]=Q*b,d.counts[k++]=N),z=Q+N,d.drawn+=N)}return d.count=k,d}let p=kl*3,i=0,y=-Th-2,B=0;for(let C=Math.floor(I/p),S=Math.min(x.length,Math.ceil(E/p));C<S;C++){if(!(w||h.intersectsBox(x[C]))||g&&g.hides(x[C]))continue;let R=Math.max(I,C*p),k=Math.min(E,(C+1)*p);i&&C-y<=Th+1?d.counts[i-1]+=k-B:(d.starts[i]=R*b,d.counts[i++]=k-R),y=C,B=k}d.count=i;for(let C=0;C<i;C++)d.drawn+=d.counts[C];return d}return{add:r,boxesNow:c=>e.find(d=>d.mesh===c&&!d.frame)?.levels.get(c.geometry.index||o)?.boxes||null,has:c=>e.some(s=>s.mesh===c),levelsOf:a,graded:f,pass:m,bodies:e}}var zh={"Kitchen wildflowers":.6,path_shale:.3,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Ic(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(zh[e.name])return zh[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.22:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var Gv=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,Tl=new Map,Fh=(e,t)=>{e&&t&&e!==t&&Tl.set(e,t)};function Hh(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],f=e[r+1],l=e[r+2];t(a)+t(f)+t(l)>=0?(e[o++]=a,e[o++]=f,e[o++]=l):n.push(a,f,l)}return e.set(n,o),o}function Nh(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;t.userData.under=o,e.userData.early=!0,e.onBeforeRender=function(f,l,m,...u){r.call(this,f,l,m,...u),t.side=m.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...f){t.side=n,a.apply(this,f)}}function Ph(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,f=n.onBeforeRender;n.onBeforeRender=function(u,A,c,s){f.call(this,u,A,c,s),o.setFromMatrixPosition(c.matrixWorld),a.clear()};let l=u=>{let A=a.get(u);if(A===void 0){let c=u.boundingSphere||u.geometry.boundingSphere;A=c?Gv(o,r.copy(c.center).applyMatrix4(u.matrixWorld),c.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,Tl.has(u)&&(A=Math.max(A,l(Tl.get(u))*1.0001+.001)),a.set(u,A)}return A},m=(u,A)=>{if(u.groupOrder!==A.groupOrder)return u.groupOrder-A.groupOrder;if(u.renderOrder!==A.renderOrder)return u.renderOrder-A.renderOrder;let c=l(u.object),s=l(A.object);return c===s?u.material.id-A.material.id||u.id-A.id:c<s?-1:1};return t.setOpaqueSort(m),m}var{abs:Cc,atan2:Sc,ceil:Gh,cos:Dl,floor:qs,max:Ja,min:Wv,PI:zl,sin:_l,sqrt:Wh}=Math,Mc=(e,t)=>Wh(e*e+t*t),Fo=300,Ir=.5,Ov=84,Vs=Gh(Ov/Ir),Uv=.06,qv=.1,Ll=.06,Vv=0;function Oh(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:f,h:l}=e,m=new Float32Array(Fo*Vs),u=new Float32Array(Fo),A=NaN,c=0,s=0,d=0,h=2*zl/Fo,g=0,v=!0,I=0,E=(p,i)=>{let y=qs((p-o)/a-.5),B=qs((i-r)/f-.5);if(y<0||B<0||y>=n-1||B>=n-1)return-9;let C=B*n+y;return Wv(l[C],l[C+1],l[C+n],l[C+n+1])};function x(p){if(!(p.y<t-.2))return!1;if(Cc(p.x-A)+Cc(p.y-c)+Cc(p.z-s)<Ll)return!0;A=p.x,c=p.y,s=p.z,I=++Vv;let i=o+n*a,y=r+n*f;if(g=qs(Mc(Ja(o-A,0,A-i),Ja(r-s,0,s-y))/Ir)*Ir,v=g<4,d=-zl,h=2*zl/Fo,!v){let B=Sc((r+y)/2-s,(o+i)/2-A),C=Dl(B),S=_l(B),R=0;for(let k of[o-A,i-A])for(let z of[r-s,y-s])R=Ja(R,Cc(Sc(C*z-S*k,C*k+S*z)));d=B-R,h=2*R/(Fo-1)}for(let B=0;B<Fo;B++){let C=Dl(d+B*h),S=_l(d+B*h),R=-1/0,k=!0;u[B]=0;for(let z=0,M=B*Vs;z<Vs;z++,M++){let T=E(A+C*(g+(z+.5)*Ir),s+S*(g+(z+.5)*Ir));T<t+Uv?(R=-1/0,k=!1):(R=Ja(R,(T-qv-c)/(g+(z+1)*Ir)),k&&v&&(u[B]=g+(z+1)*Ir)),m[M]=R}}return!0}function b(p){return p.bank>>1!==I&&(p.bank=I*2+(w(p)?1:0)),(p.bank&1)===1}function w({min:p,max:i}){let y=Ja(p.x-A,0,A-i.x),B=Ja(p.z-s,0,s-i.z),C=Mc(y,B)-Ll,S=qs((C-g)/Ir)-2;if(S<0||S>=Vs)return!1;let R=(p.x+i.x)/2-A,k=(p.z+i.z)/2-s,z=Sc(k,R),M=Mc(i.x-p.x,i.z-p.z)/2,T=Mc(R,k);if(T<2*M)return!1;let D=M/Wh(T*T-M*M),Q=T+M,N=(i.y-c+Ll)/C,F=v?z-d:Sc(_l(z-d-h*Fo/2),Dl(z-d-h*Fo/2))+h*Fo/2,_=qs((F-D)/h)-1,L=Gh((F+D)/h)+1;if(!v&&(_<0||L>=Fo))return!1;for(let P=_;P<=L;P++){let H=(P%Fo+Fo)%Fo;if(!(m[H*Vs+S]>N)||u[H]&&Q>u[H]-1)return!1}return!0}return{from:x,hides:b}}var Uh=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Kv=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Yv=[7,4,9,9,4,11,4,0,11,11,0,13],Qc=[Uh,Kv,Yv];function qh(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Vh(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),f=new Float32Array(r);for(let s=0;s<r;s++){let d=s*48,h=o[d];for(let v=1;v<48;v++)if(o[d+v]!==h+Uh[v])return null;let g=Math.min(4095,Math.max(0,t(h)*4096|0));a[s]=g<<16|s}a.sort();for(let s=0;s<r;s++)f[s]=t(o[(a[s]&65535)*48]);let l=qh(f,n),m=l/48,u=[],A=0;for(let s of Qc)u.push(A),A+=m*s.length;let c=new o.constructor(A);for(let s=0;s<m;s++){let d=o[(a[s]&65535)*48];Qc.forEach((h,g)=>{for(let v=0;v<h.length;v++)c[u[g]+s*h.length+v]=d+h[v]})}return e.setIndex(new e.index.constructor(c,1)),{split:l,seeds:f,at:u}}function Fl(e,{split:t,seeds:n,at:o},r,a,f){let l=qh(n,r)/48,m=f?2:Math.min(2,Math.floor(a)),u=Qc[m].length,A=m<2&&l*48===t?Math.floor(l*(a-m)):0;e.setDrawRange(o[m]+A*u,(l-A)*u+(A?A*Qc[m+1].length:0))}function Kh(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let A=0;A<o;A++)r[A]=t(n[A*3]);let a=4096,f=new Uint32Array(a+1),l=A=>Math.min(a-1,Math.max(0,A*a|0));for(let A=0;A<o;A++)f[l(r[A])+1]++;for(let A=0;A<a;A++)f[A+1]+=f[A];let m=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let A=0;A<o;A++){let c=f[l(r[A])]++;m[c*3]=n[A*3],m[c*3+1]=n[A*3+1],m[c*3+2]=n[A*3+2],u[c]=r[A]}return e.setIndex(new we(m,1)),u}var Yh=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Xa=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function jh({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},f=null,l=null,m=e,u=n,A=null,c=0;function s(g,v,I=!1){let E=g.geometry.index.count;if(A=I?Vh(g.geometry,v,e):null,l=A?null:Kh(g.geometry,v),f=g,d(m,u),A){let x=null,b=g.geometry;g.onBeforeShadow=()=>{x={...b.drawRange},Fl(b,A,m,1,!0)},g.onAfterShadow=()=>{x&&b.setDrawRange(x.start,x.count),x=null}}console.info(`leaf cards: ${E/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/E*100).toFixed(0)} %`)}function d(g,v,I=!1){a.uLeafKeep.value=g,a.uLeafScale.value=v,A?Fl(f.geometry,A,g,c,I):f&&f.geometry.setDrawRange(0,Yh(l,g))}function h(g,v=0){if(c=r?Xa(10,17,g)+Xa(18,30,g):Xa(Math.max(10,.017*v),Math.max(18,.034*v),g)+Xa(Math.max(28,.049*v),Math.max(52,.096*v),g),r){let I=Xa(r.from,r.to,g);m=e+(r.keep-e)*I,u=Math.min(Math.sqrt(.76/m),n)}return m}return{uniforms:a,attach:s,update:h,main:()=>d(m,u),mirror:()=>d(Math.min(t,m*(t/e)),r?u:o,!0),keep:e}}function Jh({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(l,m){let u=Kh(l.geometry,m);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function f(l){for(let{o:m,seeds:u}of r){let A=m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld),c=Math.hypot(l.position.x-A.x,l.position.z-A.z)-m.geometry.boundingSphere.radius*m.getWorldScale(new X).x;m.geometry.setDrawRange(0,Yh(u,e+(t-e)*Xa(n,o,c)))}}return{attach:a,update:f}}var Xh=!1;function er(e){Xh||(Xh=!0,Xt({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function $h(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Zh(e){addEventListener("error",()=>{$h()&&er("The island could not load.")}),addEventListener("unhandledrejection",()=>{$h()&&er("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),er("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function em(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var zt={uniform:{value:new X(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},jv=zt.step.toFixed(2),Jv=10,Rc=8,Yo=36,an=12,om=e=>e!==0&&(e&1)===0,nm=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,rm=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function am(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let f=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(f>.05&&f<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(f+.02)/a.y);return f}function sm(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),f=a+3,l=a-6,m=a-3,u=0,A=0;for(let s=0;s<3;s++){let d=e[a+s]+e[f+s]-e[l+s]-e[m+s],h=e[f+s]-e[a+s];u+=d*d/4,A+=h*h}let c=Math.min(.8,.9*Math.sqrt(A)/Math.max(1,Math.sqrt(u)));for(let s=0;s<3;s++){let d=(e[a+s]+e[f+s])/2,h=d+c*(d-(e[l+s]+e[m+s])/2),g=.03*(e[f+s]-e[a+s]);e[a+s]=o(h-g),e[f+s]=o(h+g)}}}var Xv=.27,$v=.23,Hl=.22;function im(e,t,n,o){let r=0,a=[0,0,0,0];for(let f=n;f<o;){if(!om(t[f*4+3])){f++;continue}let l=f*3;f+=Rc;let m=0,u=0,A=!1,c=0,s=0,d=0,h=0,g=0,v=0;for(let w=0;w<4;w++){let p=l+w*6,i=e[p+3]-e[p],y=e[p+4]-e[p+1],B=e[p+5]-e[p+2],C=(e[p]+e[p+3])/2,S=(e[p+1]+e[p+4])/2,R=(e[p+2]+e[p+5])/2;a[w]=Math.sqrt(i*i+y*y+B*B),a[w]>u&&(u=a[w]),w&&(m+=Math.sqrt((C-h)**2+(S-g)**2+(R-v)**2),i*c+y*s+B*d<0&&(A=!0)),c=i,s=y,d=B,h=C,g=S,v=R}if(!m||!A&&u<=Xv*m&&a[3]<=Hl*1.6*u)continue;r++;let I=Math.min(1,$v*m/u),E=0,x=0,b=0;for(let w=0;w<4;w++){let p=l+w*6,i=(e[p+3]-e[p])*E+(e[p+4]-e[p+1])*x+(e[p+5]-e[p+2])*b<0?-1:1,y=i*.5*I*(w===3&&a[3]>Hl*u?Hl*u/a[3]:1);for(let B=0;B<3;B++){let C=(e[p+B]+e[p+B+3])/2,S=y*(e[p+B+3]-e[p+B]);e[p+B]=Math.round(C-S),e[p+B+3]=Math.round(C+S)}E=e[p+3]-e[p],x=e[p+4]-e[p+1],b=e[p+5]-e[p+2]}}return r}function Zv(e,t,n,o){let r=n.length/4,a=0,f=c=>{for(let s=0;s<r;)om(n[s*4+3])?((e[(s+6)*3+1]||e[(s+7)*3+1])&&c(s),s+=Rc):s++};f(()=>a++);let l=new Int16Array(a*Yo),m=new Uint8Array(a*an),u=new Float32Array(a),A=0;return f(c=>{let s=A*Yo,d=A*an;for(let h=c;h<c+Rc;h++)l[s++]=e[h*3],l[s++]=e[h*3+1],l[s++]=e[h*3+2],l[s++]=h-c&1?h-c===1?o[c]-32768:0:Math.round(t[h*4+3]*32767/255);for(let h=0;h<4;h++)l[s++]=n[c*4+h];for(let h=c;h<c+Rc;h+=2)for(let g=0;g<3;g++)m[d++]=t[h*4+g]+t[h*4+4+g]+1>>1;u[A++]=o[c]/65535}),{count:a,shape:l,tint:m,own:u}}var cm="swA swB swC swD swE swF swG swH".split(" "),lm=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${cm.join(", ")}, swT0, swT1, swT2;
  vec3 swPos, swTint; vec4 _height4; float _phase;
  #define position swPos


  void swardPoint() {
    float t = float(gl_VertexID >> 1) / float(SWARD), u = 1. - t, at = 3. * t, off = distance(cameraPosition.xz, uRootC.xz + uRootH.xz * _root3q.xz), far = sqrt(max(uSward.z, .01)) - ${jv}, away = smoothstep(.66 * far, far, off);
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
`,fm=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function ex(e,t,n,o){let r=s=>{let d=Math.sin(n*917.3+s*78.2)*43758.5;return d-Math.floor(d)},a=1.5*(r(1)-.5),f=Math.cos(a)*(.78+.18*r(2)),l=Math.sin(a)*(.78+.18*r(2)),m=6.2832*r(3),u=.08+.11*r(4),A=.74+.24*r(5);for(let s=t;s<t+32;s+=4){let d=e[s],h=e[s+2];e[s]=f*d+l*h,e[s+1]*=A,e[s+2]=f*h-l*d}e[t+15]=32767;let c=(s,d)=>{e[t+s]=Math.max(-32767,Math.min(32767,e[t+s]+d/o[s-32]))};c(32,u*Math.cos(m)),c(33,-.012),c(34,u*Math.sin(m))}function tx(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+an;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var Ks=3,sn=12,Ho=1.2,ox=.9,nx=(e,t)=>e*e+t*t<Ho*Ho?0:1+Math.min(sn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*sn/2)),tr=[2,3],rx=e=>e<tr[0]?0:e<tr[1]?1:2,tm=(e,t)=>e<0?0:e===0?Ho:e>tr.length?t:tr[e-1],ax=(e,t,n=Ho)=>[e,e+1].flatMap(o=>{let r=(o*2/sn-1)*Math.PI;return[n*Math.cos(Math.PI/sn),t/Math.cos(Math.PI/sn)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),sx=[[-Ho,-Ho],[-Ho,Ho],[Ho,-Ho],[Ho,Ho]];function ix(e,t,n,o,r,a,f,l=Ho){let m=t<0?sx:ax(t,r,l);return e.every(({normal:u,constant:A})=>m.some(([c,s])=>u.x*(n+c)+u.z*(o+s)+Math.max(u.y*a,u.y*f)+A>-ox))}function Am(e,t,{pairs:n=10,reach:o=zt.reach,thick:r=!1,points:a=!1,sync:f=!1}={}){zt.reach=o,zt.sync=f;let l=e.getContext(),m=new je,u=new no,A=new Map,c=new ke(1e6,1e6),s=null,d=null,h=0,g=[],v=[],I=[],E,x,b=!0,w=0,p=0,i=[];function y(z){let M=[],T=new we(new Float32Array(n*6),3);h=z;for(let Q=2;Q<n*2;Q+=2)M.push(Q-2,Q-1,Q,Q-1,Q+1,Q);E=new y0(new Int16Array(z*Yo),Yo),x=new y0(new Uint8Array(z*an),an);for(let Q of[E,x])Q.setUsage(fa);let D=new uA(M,1);return Array.from({length:sn+1},()=>Array.from({length:tr.length+1},()=>{let Q=new wi;return Q.setIndex(D),Q.setAttribute("position",T),Q.boundingSphere=new Yt,B(Q,0,0),Q}))}function B(z,M,T){let D=M*Yo,Q=M*an;z.instanceCount=T,z.userData.from=M,z.userData.filled=p,cm.forEach((N,F)=>z.setAttribute(N,new Ln(E,4,D+F*4,!0))),z.setAttribute("_root3q",new Ln(E,4,D+32,!0));for(let N=0;N<3;N++)z.setAttribute("swT"+N,new Ln(x,4,Q+N*4,!0))}function C(z){return d||(d=z.clone(),d.onBeforeCompile=z.onBeforeCompile,Object.hasOwn(z,"customProgramCacheKey")&&(d.customProgramCacheKey=z.customProgramCacheKey),d.defines={...z.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},d.name=(z.name||"blade")+" sward",d)}function S(z){let M=z.mesh.geometry,T=M.attributes,D=T.position.count,Q=[T.position,T.color,T._root3q,T._phase].map(H=>e.isolaAttributes.get(H)?.buffer);if(Q.some(H=>!H))return null;let N=[D*6,D*4,D*8,D*2],F=N.reduce((H,G)=>H+G),_=l.createBuffer(),L=0;l.bindBuffer(l.COPY_WRITE_BUFFER,_),l.bufferData(l.COPY_WRITE_BUFFER,F,l.STREAM_READ),Q.forEach((H,G)=>{l.bindBuffer(l.COPY_READ_BUFFER,H),l.copyBufferSubData(l.COPY_READ_BUFFER,l.COPY_WRITE_BUFFER,0,L,N[G]),L+=N[G]}),l.bindBuffer(l.COPY_READ_BUFFER,null),l.bindBuffer(l.COPY_WRITE_BUFFER,null);let P=zt.sync?null:l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),{buffer:_,wait:P,n:D,total:F,seen:w,blades:null}}function R(z){if(z.blades)return!0;if(z.wait){let D=l.clientWaitSync(z.wait,0,0);if(D!==l.ALREADY_SIGNALED&&D!==l.CONDITION_SATISFIED)return!1;l.deleteSync(z.wait)}let M=new ArrayBuffer(z.total),T=z.n;return l.bindBuffer(l.COPY_READ_BUFFER,z.buffer),l.getBufferSubData(l.COPY_READ_BUFFER,0,new Uint8Array(M)),l.bindBuffer(l.COPY_READ_BUFFER,null),l.deleteBuffer(z.buffer),z.buffer=z.wait=null,z.blades=Zv(new Int16Array(M,0,T*3),new Uint8Array(M,T*6,T*4),new Int16Array(M,T*10,T*4),new Uint16Array(M,T*18,T)),b=!0,!0}function k(z,M,T){let D=t.c.value,Q=t.h.value,N=[Q.x/32767,Q.y/32767,Q.z/32767],F=zt.reach*zt.reach,_=Math.ceil(zt.reach*3),L=Array.from({length:(sn+1)*_},()=>[]),P=0,H=0;if(T.forEach(({blades:O},U)=>{for(let J=0;J<O.count;J++){let q=J*Yo+32,W=D.x+N[0]*O.shape[q]-z,V=D.z+N[2]*O.shape[q+2]-M,ee=W*W+V*V;if(ee>=F)continue;let oe=Math.sqrt(ee);O.own[J]<=Math.max(Si(Math.max(0,oe-1)),Si(oe),Si(oe+1))+1e-4&&(L[nx(W,V)*_+Math.floor(oe*3)].push(U*65536+J),P+=r?2:1)}}),P>h){for(let O of i.flat())O.dispose();i=y(Math.ceil(P*1.35)),s.children.forEach((O,U)=>{O.geometry=i[U][0]})}let G=tr.length+1;p++,I=Array((sn+1)*G+1).fill(0),g=Array((sn+1)*G).fill(1e9),v=Array((sn+1)*G).fill(-1e9);for(let O=0;O<L.length;O++){let U=O%_,J=Math.floor(O/_)*G+rx((U+.5)/3);(U===0||U===tr[0]*3||U===tr[1]*3)&&(I[J]=H);for(let q of L[O]){let W=T[q>>>16].blades,V=q&65535,ee=D.y+N[1]*W.shape[V*Yo+33];ee<g[J]&&(g[J]=ee),ee>v[J]&&(v[J]=ee);for(let oe=0;oe<=+r;oe++)E.array.set(W.shape.subarray(V*Yo,(V+1)*Yo),H*Yo),x.array.set(W.tint.subarray(V*an,(V+1)*an),H*an),oe&&(ex(E.array,H*Yo,W.own[V],N),tx(x.array,H*an,W.own[V])),H++}}for(let[O,U]of[[E,Yo],[x,an]])O.clearUpdateRanges(),O.addUpdateRange(0,P*U),O.needsUpdate=!0;I[(sn+1)*G]=P,c.set(z,M),b=!1}return{get mesh(){return s},held:A,state:zt,material:C,update(z){let M=zt.uniform.value,T=Zo[0];if(!T?.near||!T.mesh.parent)return;if(!s){s=new Ot,s.name="near_sward",s.matrixAutoUpdate=!1,s.matrix.copy(T.mesh.matrix),T.mesh.parent.add(s),i=y(1024);for(let[O]of i){let U=new Ce(O,C(T.near));U.name="near_sward",U.renderOrder=-1,U.castShadow=U.frustumCulled=U.matrixAutoUpdate=!1,U.raycast=()=>{},U.layers.set(Ks),s.add(U)}s.updateMatrixWorld(!0)}d.clippingPlanes!==T.near.clippingPlanes&&(d.clippingPlanes=T.near.clippingPlanes,d.clipIntersection=T.near.clipIntersection,d.needsUpdate=!0),w++;let{x:D,y:Q,z:N}=z.position,F=zt.reach+zt.step,_=[],L=zt.on,P=!1;if(zt.on)for(let O of Zo){let{min:U,max:J}=O.c,q=Math.max(U[0]-D,0,D-J[0]),W=Math.max(U[1]-Q,0,Q-J[1]),V=Math.max(U[2]-N,0,N-J[2]);if(q*q+W*W+V*V>F*F)continue;P=!0;let ee=A.get(O);if(!ee){if(ee=S(O),!ee){L=!1;continue}A.set(O,ee)}ee.seen=w,R(ee)?_.push(ee):L=!1}let H=Math.hypot(D-c.x,N-c.y);if(L&&P&&(b||H>zt.step)){k(D,N,_);for(let[O,U]of A)A.size>Jv&&U.seen!==w&&U.blades&&A.delete(O)}let G=zt.on&&P&&Math.hypot(D-c.x,N-c.y)<1.2&&I.at(-1)>0;if(M.set(c.x,c.y,G?zt.reach*zt.reach:-1),s.visible=G,G){z.layers.enable(Ks),z.updateMatrixWorld(),u.setFromProjectionMatrix(m.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));let O=tr.length+1;s.children.forEach((U,J)=>{let q=-1,W=0;for(let ae=0,te=J*O;ae<O;ae++,te++)I[te+1]>I[te]&&(zt.whole||ix(u.planes,J-1,c.x,c.y,tm(ae+1,zt.reach),g[te]-.05,v[te],tm(ae,zt.reach)))&&(q<0&&(q=ae),W=ae);if(U.visible=q>=0,!U.visible)return;let V=i[J][q],ee=I[J*O+q],oe=I[J*O+W+1]-ee;(V.userData.from!==ee||V.userData.filled!==p)&&B(V,ee,oe),V.instanceCount=oe,U.geometry=V})}}}}var kc=8;function um({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:kc},()=>new wt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new wt(1,1,-1,-1)}},f=-1e9,l=NaN,m=NaN,u=()=>{for(let c of r)c.set(0,0,-1e4,0);f=-1e9};function A(c,s){if(a.uPartNow.value=s,Math.hypot(c.x-l,c.z-m)>2.5&&u(),l=c.x,m=c.z,c.y-e(c.x,c.z)>2.6)r[0].w=0;else{if(s-f>t&&r[0].w>0&&Math.hypot(c.x-r[1].x,c.z-r[1].y)>.05){for(let h=kc-1;h>1;h--)r[h].copy(r[h-1]);r[1].set(c.x,c.z,s,1),f=s}r[0].set(c.x,c.z,s,1)}let d=a.uPartBox.value;d.set(1e9,1e9,-1e9,-1e9);for(let h of r)h.w>0&&s-h.z<o&&(d.x=Math.min(d.x,h.x-n),d.y=Math.min(d.y,h.y-n),d.z=Math.max(d.z,h.x+n),d.w=Math.max(d.w,h.y+n))}return{uniforms:a,update:A,clear:u,on:a.uPartOn}}var Tc=(e=.7,t=1.5)=>`
uniform vec4 uPart[${kc}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${kc-1}; i++) {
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
`;var Pt=1,Dc=2.2,cx=e=>Math.pow(Dc/Math.max(e,Dc),1.45),lx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},dm={desk:1800,phone:1e3},fx=e=>lx[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(dm[e]*cx(a))}});function hm(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=As.toHalfFloat;for(let l=0,m=0;l<o;l++)for(let u=0;u<o;u++){let A=e.x+(u+.5)/o*e.z,c=e.y+(l+.5)/o*e.w,s=t(A,c);r[m++]=a(s),r[m++]=a(s>.02?Math.max(-.5,Math.min(1,n(A,c))):-.5)}let f=new Go(r,o,o,gn,Qo);return f.magFilter=f.minFilter=Vt,f.generateMipmaps=!1,f.needsUpdate=!0,f.name="turf-map",f}var Ax=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${Pt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${Dc.toFixed(1)}/max(d,${Dc.toFixed(1)}),1.45);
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
`,ux=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function dx(e,t,n,o,r,a){let f=n.at(-1).to,l=Math.floor((e.x-f)/Pt),m=Math.floor((e.x+f)/Pt),u=Math.floor((e.z-f)/Pt),A=Math.floor((e.z+f)/Pt),c=[];for(let s=l;s<=m;s++)for(let d=u;d<=A;d++){let h=s*Pt,g=d*Pt,v=o(h,g),I=r(h,g);if(I<v)continue;let E=Math.max(h-e.x,0,e.x-h-Pt),x=Math.max(g-e.z,0,e.z-g-Pt),b=Math.max(v-e.y,0,e.y-I),w=Math.hypot(E,b,x);w>=f||t&&!t.every(({normal:p,constant:i})=>p.x*(h+(p.x>0?Pt+.2:-.2))+p.y*(p.y>0?I+.35:v)+p.z*(g+(p.z>0?Pt+.2:-.2))+i>0)||c.push({x:h,z:g,d:w,level:n.findIndex(p=>w<p.to)})}c.sort((s,d)=>s.d-d.d);for(let s of c)a(s);return c.length}function mm(e,t,n,o){t.uTurf.value=n;let r=fx(e),a=new Ot,f=new je,l=new no,m=new ke;a.name="fine_turf";let u=new kt({side:ot,defines:{SHADE_AT_POINTS:1},vertexShader:wr+Yn+Tc()+zs+vd+Ax,fragmentShader:ux,uniforms:{...t,uMost:{value:dm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let A=n.image.width,c=As.fromHalfFloat,s=new Map,d=(w,p)=>Math.round(w/Pt)*4096+Math.round(p/Pt);{let w=n.image.data;for(let p=0;p<A;p++)for(let i=0;i<A;i++){let y=(p*A+i)*2,B=c(w[y]);if(c(w[y+1])<=0||B<.05)continue;let C=o.x+(i+.5)/A*o.z,S=o.y+(p+.5)/A*o.w,R=d(Math.floor(C/Pt)*Pt,Math.floor(S/Pt)*Pt),k=s.get(R);k?(k[0]=Math.min(k[0],B),k[1]=Math.max(k[1],B)):s.set(R,[B,B])}}let h=(w,p)=>s.get(d(w,p))?.[0]??1,g=(w,p)=>s.get(d(w,p))?.[1]??0,v=r.map(w=>{let p=new wi,i=[],y=[],B=Math.ceil(Math.PI*((w.to/Pt+1.5)**2-Math.max(0,w.from/Pt-1)**2));for(let R=0;R<w.pairs;R++){let k=R/(w.pairs-1);i.push(k,-1,0,k,1,0),R&&(y.push(R*2-2,R*2-1,R*2),R<w.pairs-1&&y.push(R*2-1,R*2+1,R*2))}p.setAttribute("position",new Ye(i,3)),p.setIndex(y);let C=new vA(new Float32Array(B*4),4,!1,w.blades);C.setUsage(fa),p.setAttribute("aSquare",C),p.instanceCount=0;let S=new Ce(p,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set(Ks),a.add(S),{m:S,g:p,squares:C,most:B,count:0,blades:w.blades}}),I=()=>{for(let w of v)w.m.visible=w.count>0,w.g.instanceCount=w.count*w.blades,w.count&&(w.squares.clearUpdateRanges(),w.squares.addUpdateRange(0,w.count*4),w.squares.needsUpdate=!0)},E=new Map,x=(w,p)=>{let i=d(w,p),y=E.get(i);return y||E.set(i,y=new ct(new X(w-.15,h(w,p)-.05,p-.15),new X(w+Pt+.15,g(w,p)+.5,p+Pt+.15))),y},b={group:a,levels:r,material:u,on:!0,squares:0,update(w,p){if(a.visible=b.on&&w.position.y<24,!!a.visible){w.layers.enable(Ks),w.updateMatrixWorld(),l.setFromProjectionMatrix(f.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),p.getDrawingBufferSize(m),u.uniforms.uPx.value=2/(w.projectionMatrix.elements[5]*m.y);for(let i of v)i.count=0;b.squares=dx(w.position,l.planes,r,h,g,({x:i,z:y,level:B})=>{let C=v[B];if(C.count>=C.most)return;let S=Math.sin(i*12.9898+y*78.233)*43758.5453;C.squares.array.set([i,y,S-Math.floor(S),C.blades],C.count++*4)}),I()}},cut(w){if(!(!w||!a.visible)){b.squares=0;for(let p of v){let i=p.squares.array,y=0;for(let B=0;B<p.count;B++){let C=B*4;w.hides(x(i[C],i[C+1]))||(y!==B&&i.copyWithin(y*4,C,C+4),y++)}p.count=y,b.squares+=y}I()}}};return b}var hx=2.823529411764706,mx=2,px=130,Nl=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function pm(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:f,root:l,phase:m,pos:u,hf:A,col:c}=e,s=new Uint32Array(r+1),d=new Map,h=new Map;for(let w=0;w<r;w++)s[w+1]=s[w]+a[w];let g=w=>f[w]*16+a[w],v=(w,p)=>(w+512)*1024+p+512,I=w=>[l[w*3]*1,l[w*3+2]*.68];for(let w=0;w<r;w++)if(m[w]<t){let[p,i]=I(w),y=v(Math.floor(p/256),Math.floor(i/256)),B=d.get(y);B||d.set(y,B=[]),B.push(w),B=h.get(g(w)),B||h.set(g(w),B=[]),B.push(w)}let E=new Float32Array(r);for(let w=0;w<r;w++)if(m[w]<t){let p=255;for(let i=s[w];i<s[w+1];i++)p=Math.min(p,A[i*4]);E[w]=p*hx}let x=(w,p,i)=>{let y=l[w*3+1]*.033,B=Math.floor(p/256),C=Math.floor(i/256),S=0,R=0;for(let k=B-1;k<=B+1;k++)for(let z=C-1;z<=C+1;z++)for(let M of d.get(v(k,z))||[]){if(E[M]>600)continue;let T=l[M*3]*1-p,D=l[M*3+2]*.68-i,Q=1/(T*T+D*D+900);S+=Q*(l[M*3+1]*.033-E[M]),R+=Q}return R?y-S/R:0},b=0;for(let w=0;w<r;w++){if(m[w]<t||m[w]>=o)continue;let[p,i]=I(w),y=Nl(n+w),B=Nl(n+w+1540483477),C=y*6.283185307179586,S=380+380*B,R=p+S*Math.cos(C),k=i+S*Math.sin(C),z=g(w),M=-1,T=1/0,D=Math.floor(R/256),Q=Math.floor(k/256),N=x(w,p,i);if(N>px)continue;for(let O=0;O<=3&&(O-1)*256<T;O++)for(let U=D-O;U<=D+O;U++)for(let J=Q-O;J<=Q+O;J++)if(Math.max(Math.abs(U-D),Math.abs(J-Q))===O)for(let q of d.get(v(U,J))||[]){if(g(q)!==z)continue;let W=Math.hypot(l[q*3]*1-R,l[q*3+2]*.68-k)+mx*Math.abs(E[q]-N);W<T&&(T=W,M=q)}if(M<0){let O=h.get(z);if(!O)continue;M=O[Math.floor(B*O.length)]}let F=(Nl(n+w+461845907)-.5)*.9,_=Math.cos(F),L=Math.sin(F),P=s[w]*4,H=s[M]*4,G=a[w]*4;for(let O=0;O<G;O+=4){let U=u[H+O],J=u[H+O+2];u[P+O]=Math.round(_*U+L*J),u[P+O+1]=u[H+O+1],u[P+O+2]=Math.round(_*J-L*U),A[P+O]=A[H+O],c[P+O]=c[H+O],c[P+O+1]=c[H+O+1],c[P+O+2]=c[H+O+2]}b++}return b}var Ol="ISOLA_meadow_codec",gx=843271497,Gl=11,zc=1<<Gl,gm=1<<23,_c=64,Wl=_c+88,vx=0,xx=1,yx=11,wx=12,Ex=13,bx=14,Bx=24,wm=32,Em=wm+128,bm=Em+64,Bm=bm+48,vm=Bm+8;var xm=e=>e>>>1^-(e&1),Ix=255/720,Im=8192,Ul=32768,Cx=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function Lc(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function Hc(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function Fc(e,t,n,o,r){let a=Hc(e,t,n,r),f=n-.5-a*o,l=n+.5-a*o,m=f>e[t]?f:e[t],u=l<e[t+1]?l:e[t+1];return m<u?(e[t]=m,e[t+1]=u,!0):(e[t]=f,e[t+1]=l,!1)}var Sx=(e,t)=>e>>t&1&&e>>t+1===0;function Pl(e,t,n,o,r,a,f){let l=new Float64Array(2),m=!1;for(let u=0;u<n;u++){if(Sx(f,u))continue;if(!m){Lc(l,0,e[(t+u)*4+o]),m=!0;continue}let A=e[(t+u)*4+o],c=Hc(l,0,A,a),s=Math.round(c*r+l[0]),d=Math.round(c*r+l[1]);if(A!==s&&(A!==d||d===s)||!Fc(l,0,A,r,a))return 0}return 1}function Mx(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function Qx(e,t,n,o){let{nb:r,cnt:a,pat:f,root:l}=n,m=0,u=0,A=0;for(let s=0;s<r;s++){let d=a[s]=e.res(vx,8,a[s]);f[s]=e.res(xx+(d<9?d:9),0,f[s]),m=l[s*3]=e.res(yx,m,l[s*3]),u=l[s*3+1]=e.res(wx,u,l[s*3+1]),A=l[s*3+2]=e.res(Ex,A,l[s*3+2])}let c=new Uint32Array(r+1);for(let s=0;s<r;s++)c[s+1]=c[s]+a[s];ym(e,n,o,c,!0),t&&ym(t,n,o,c,!1)}function ym(e,t,n,o,r){let{nb:a,cnt:f,pat:l,phase:m,pos:u,hf:A,col:c}=t,s=e.enc,d=n.w,h=n.cw,g=n.cs,v=[n.step[0],n.step[2],n.step[1]],I=v.map(C=>1/C),E=new Float64Array(24),x=new Float64Array(32),b=new Float64Array(6),w=new Float64Array(3),p=[];for(let C of Object.keys(d)){let S=new Float64Array(256);d[C].forEach((R,k)=>{R&&R.forEach((z,M)=>z.forEach((T,D)=>{S[(k*4+M)*8+D]=T}))}),p[C]=S}let i=128,y=128,B=128;for(let C=0;C<a;C++){if(m[C]<Im!==r)continue;let S=o[C],R=f[C],k=l[C],z=k===0&&R===8?0:1,M=p[k],T=h[k],D=e.res(bx+(R<9?R:9),3,s?Mx(A,S,R):0),Q=e.res(Bx+z,5,s?Pl(u,S,R,0,v[0],I[0],D)|Pl(u,S,R,1,v[1],I[1],D)<<1|Pl(u,S,R,2,v[2],I[2],D)<<2:0),N=0,F=0,_=0,L=!1;for(let G=0;G<R;G++){let O=(S+G)*4,U=D>>G&1,J=U&&D>>G+1===0,q=wm+(z*8+(G<7?G:7))*8;if(J)u[O]=e.res(q+6,-N,u[O]),u[O+2]=e.res(q+6,-_,u[O+2]),u[O+1]=e.res(q+6,-F,u[O+1]);else{if(G===0)w[0]=0,w[1]=0,w[2]=0;else if(M){let oe=E[0],ae=E[1],te=E[2],$=G*32;for(let Z=1;Z<G;Z++){let ie=x[Z*4],de=x[Z*4+1],re=x[Z*4+2],he=M[$+Z-1],Ae=M[$+8+Z-1];oe+=he*ie-Ae*re,te+=he*re+Ae*ie,ae+=M[$+16+Z-1]*de+M[$+24+Z-1]*x[Z*4+3]}w[0]=oe,w[1]=ae,w[2]=te}else w[0]=E[(G-1)*3],w[1]=E[(G-1)*3+1],w[2]=E[(G-1)*3+2];for(let oe=0;oe<3;oe++){let ae=O+oe;if(L&&Q>>oe&1){let te=v[oe],$=e.res(q+3+oe,Hc(b,oe*2,w[oe],I[oe]),s?Hc(b,oe*2,u[ae],I[oe]):0),Z=$*te+b[oe*2],ie=$*te+b[oe*2+1],de=Math.round(Z),re=Math.round(ie);if(de===re)u[ae]=de;else{let he=(de+.5-Z)/(ie-Z),Ae=he<0?0:he>=1?7:Math.floor(he*8);u[ae]=de+e.res(Bm+Ae,0,u[ae]-de)}}else u[ae]=e.res(q+oe,Math.round(w[oe]),u[ae])}}let W=u[O],V=u[O+1],ee=u[O+2];if(E[G*3]=W,E[G*3+1]=V,E[G*3+2]=ee,G){let oe=W-E[0],ae=ee-E[2];x[G*4]=oe,x[G*4+1]=V-E[1],x[G*4+2]=ae,x[G*4+3]=Math.sqrt(oe*oe+ae*ae)}U&&(N+=W,F+=V,_+=ee),!J&&(L?(Q&1&&Fc(b,0,W,v[0],I[0]),Q&2&&Fc(b,2,V,v[1],I[1]),Q&4&&Fc(b,4,ee,v[2],I[2])):(Lc(b,0,W),Lc(b,2,V),Lc(b,4,ee),L=!0))}let P=-1;for(let G=0;G<R;G++){let O=(S+G)*4,U=D>>G&1,J=Em+(z*8+(G<7?G:7))*4,q;if(U&&P>=0)q=e.res(J,P,A[O]);else{let W=-1,V=-1;for(let oe=G-1;oe>=0;oe--){let ae=A[(S+oe)*4];if(ae>0&&ae<255){W=oe;break}V<0&&(V=oe)}let ee=W>=0?1:2;if(W<0&&(W=V),W>=0){let oe=Math.round(A[(S+W)*4]+Ix*(E[G*3+1]-E[W*3+1]));oe=oe<0?0:oe>255?255:oe,q=e.res(J+ee,oe,A[O])}else q=e.res(J+3,0,A[O])}A[O]=q,U&&P<0&&(P=q)}let H=S*4;for(let G=0;G<R;G++){let O=(S+G)*4,U=z*8+(G<7?G:7),J=bm+U*3,q=T&&T[G],W,V,ee;if(G===0)W=y,V=i,ee=B;else if(q){let ie=c[H],de=c[H+1],re=c[H+2],he=q[0],Ae=q[1],Se=q[2];V=ie+he[G-1],W=de+Ae[G-1],ee=re+Se[G-1];for(let Be=1;Be<G;Be++){let xe=H+Be*4;V+=he[Be-1]*(c[xe]-ie),W+=Ae[Be-1]*(c[xe+1]-de),ee+=Se[Be-1]*(c[xe+2]-re)}}else V=c[O-4],W=c[O-3],ee=c[O-2];let oe=e.res(J+1,Math.round(W),c[O+1]),ae=oe-W,te=g[U],$=e.res(J,Math.round(V+te[0]*ae),c[O]),Z=e.res(J+2,Math.round(ee+te[1]*ae),c[O+2]);c[O]=$,c[O+1]=oe,c[O+2]=Z,G===0&&(i=$,y=oe,B=Z)}}}function Cm(e){let t=0,n=()=>{let f=0,l=0,m;do m=e[t++],f+=(m&127)*2**l,l+=7;while(m&128);return f},o=new Uint32Array(vm*Wl),r=new Uint8Array(vm*zc),a=n();for(let f=0;f<a;f++){let l=n(),m=n(),u=0,A=0;for(let c=0;c<m;c++){u+=n();let s=n();o[l*Wl+u]=s|A<<16,r.fill(u,l*zc+A,l*zc+A+s),A+=s}}return{fc:o,lut:r}}var Nc=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&zc-1,a=this.lut[t<<Gl|r],f=this.fc[t*Wl+a];if(o=(f&65535)*(o>>>Gl)+r-(f>>>16),o<gm){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<gm)}if(this.x=o,a<_c)return n+xm(a);let l=a-_c,m=l>>2;return n+xm(((4|l&3)<<m|this.raw(m))+_c-4)}};function Sm(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==gx)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function Rx(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function Mm(e,t,n,o,r,a=!1){let f=Rx(n.nb,n.nv);for(let l=0;l<n.nb;l++)f.phase[l]=Cx(n.b0+l);return Qx(new Nc(e,o.rans,o.bits),r?new Nc(e,r.rans,r.bits):null,f,t),a&&!r&&pm(f,Im,n.b0,a===!0?65536:a),kx(f)}var Qm={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function kx(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let f=0;f<t;f++)n[f*4]=e.root[f*3],n[f*4+1]=e.root[f*3+1],n[f*4+2]=e.root[f*3+2],o[f*2]=e.phase[f],r[f*4]=e.cnt[f],a[f*4]=e.pat[f];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function ql(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,f={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},l=null;if(n){let m=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:m.subarray(o.b,o.b+o.bRans),bits:m.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:f,b:l}}function Vl(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function Tx(e){let t={},n=[];for(let[o,[r,a,f]]of Object.entries(Qm)){let l=r*a,m=f==="b",u=new Uint8Array((m?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:m}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:f,dst:l,stride:m,blade:u}of n)l.set(new Uint8Array(r[f]),(u?a.b0:a.v0)*m)}}}var Rm=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function Dx(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=Sm(e),f=a.segments,l=Math.min(f.length,o),m=Tx(a),u=async()=>{let c=Cm(Vl(a,e));for(let[s,d]of f.entries()){await new Promise(v=>setTimeout(v,0));let{a:h,b:g}=ql(a,e,t,d);m.put(s,Mm(c,a.params,d,h,g,r))}return{header:a,views:m.views}};if(!n||l<1||typeof Worker>"u")return u();let A=[];try{await new Promise((c,s)=>{let d=0,h=0,g=v=>{if(d>=f.length)return;let I=d++,{a:E,b:x}=ql(a,e,t,f[I]),b={i:I,seg:f[I],params:a.params,twins:r,a:Rm(E),b:Rm(x)};v.tables||(b.tables=Vl(a,e).slice(),v.tables=!0),v.postMessage(b,[b.a.rans.buffer,b.a.bits.buffer,...b.b?[b.b.rans.buffer,b.b.bits.buffer]:[],...b.tables?[b.tables.buffer]:[]])};for(let v=0;v<l;v++){let I=new Worker(n,{type:"module"});I.onmessage=({data:E})=>{if(E.error){s(new Error("meadow worker: "+E.error));return}try{m.put(E.i,E.views)}catch(x){s(x);return}++h===f.length?c():g(I)},I.onerror=E=>s(E.error||new Error("meadow worker: "+(E.message||"failed to start"))),A.push(I),g(I)}})}catch(c){return console.warn("meadow: decoding on the main thread ("+c.message+")"),u()}finally{for(let c of A)c.terminate()}return{header:a,views:m.views}}var Pc=class{constructor(t,n){this.name=Ol,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[Ol];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return Dx(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function km(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),f=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let m=e.getX(l);r[l+1]=r[l]+m,a[l]=Math.round(t.getX(l)*65535),(!n||a[l]<32768||a[l]===65535)&&(f+=m)}return{fileStart:r,bph:a,capacity:f}}async function Tm(e,t,n,o,r=!1){let a=e.position,f=e.color,l=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!f?.normalized||!l?.normalized||a.itemSize!==3||f.itemSize!==3||l.itemSize!==4||a.data?.stride!==4||f.data?.stride!==4||a.offset||f.offset||l.isInterleavedBufferAttribute||a.count!==f.count||a.count!==l.count||!(a.array instanceof Int16Array&&f.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let m=a.array,u=f.array,A=l.array,c=t.length-1,s=t[c],d=r||s===a.count,h=d?m:new Int16Array(3*s),g=d?u:new Uint8Array(4*s);function v(I,E){let x=3*t[I],b=4*t[I];for(let w=I;w<E;w++){let p=4*t[w+1];for(let i=4*n[w];b<p;i+=4)h[x++]=m[i],h[x++]=m[i+1],h[x++]=m[i+2],g[b++]=u[i],g[b++]=u[i+1],g[b++]=u[i+2],g[b++]=A[i]}}for(let I=0;I<c;I+=8192)I&&await o(),v(I,Math.min(I+8192,c));return{position:new we(h.subarray(0,3*s),3,!0),paint(I,E,x){let b=new gA(g.subarray(4*E,4*x),4);I.setAttribute("color",new Ln(b,3,0,!0)),I.setAttribute("_height4",new Ln(b,1,3,!0))}}}var zx=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},_x=0,Dm=2,Lx=1,zm=2,Fx=0,Hx=1,Nx=10,Px=0,Fm=9,Hm=15,Nm=16,Pm=22,Gm=37,Wm=43,Om=76,Um=83,qm=97,Vm=100,Km=103,Ym=109,jm=165,Jm=166,Gx=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},Ys=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},a6=new Uint8Array([0]),yo=[171,75,84,88,32,50,48,187,13,10,26,10];function _m(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function Wx(e){let t=new Uint8Array(e.buffer,e.byteOffset,yo.length);if(t[0]!==yo[0]||t[1]!==yo[1]||t[2]!==yo[2]||t[3]!==yo[3]||t[4]!==yo[4]||t[5]!==yo[5]||t[6]!==yo[6]||t[7]!==yo[7]||t[8]!==yo[8]||t[9]!==yo[9]||t[10]!==yo[10]||t[11]!==yo[11])throw new Error("Missing KTX 2.0 identifier.");let n=new Gx,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new Ys(e,yo.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let f=r._nextUint32(),l=r._nextUint32(),m=r._nextUint32(),u=r._nextUint32(),A=r._nextUint64(),c=r._nextUint64(),s=new Ys(e,yo.length+o,3*a*8,!0);for(let D=0;D<a;D++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+s._nextUint64(),s._nextUint64()),uncompressedByteLength:s._nextUint64()});let d=new Ys(e,f,l,!0),h={vendorId:d._skip(4)._nextUint16(),descriptorType:d._nextUint16(),versionNumber:d._nextUint16(),descriptorBlockSize:d._nextUint16(),colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},g=(h.descriptorBlockSize/4-6)/4;for(let D=0;D<g;D++){let Q={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&Q.channelType?(Q.sampleLower=d._nextInt32(),Q.sampleUpper=d._nextInt32()):(Q.sampleLower=d._nextUint32(),Q.sampleUpper=d._nextUint32()),h.samples[D]=Q}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let v=new Ys(e,m,u,!0);for(;v._offset<u;){let D=v._nextUint32(),Q=v._scan(D),N=_m(Q),F=v._scan(D-Q.byteLength);n.keyValue[N]=N.match(/^ktx/i)?_m(F):F,v._offset%4&&v._skip(4-v._offset%4)}if(c<=0)return n;let I=new Ys(e,A,c,!0),E=I._nextUint16(),x=I._nextUint16(),b=I._nextUint32(),w=I._nextUint32(),p=I._nextUint32(),i=I._nextUint32(),y=[];for(let D=0;D<a;D++)y.push({imageFlags:I._nextUint32(),rgbSliceByteOffset:I._nextUint32(),rgbSliceByteLength:I._nextUint32(),alphaSliceByteOffset:I._nextUint32(),alphaSliceByteLength:I._nextUint32()});let B=A+I._offset,C=B+b,S=C+w,R=S+p,k=new Uint8Array(e.buffer,e.byteOffset+B,b),z=new Uint8Array(e.buffer,e.byteOffset+C,w),M=new Uint8Array(e.buffer,e.byteOffset+S,p),T=new Uint8Array(e.buffer,e.byteOffset+R,i);return n.globalData={endpointCount:E,selectorCount:x,imageDescs:y,endpointsData:k,selectorsData:z,tablesData:M,extendedData:T},n}var Kl,or,ef,Yl={env:{emscripten_notify_memory_growth:function(e){ef=new Uint8Array(or.exports.memory.buffer)}}},Ox=class{init(){return Kl||(Kl=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Lm).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Yl)).then(this._init):WebAssembly.instantiate(Buffer.from(Lm,"base64"),Yl).then(this._init),Kl)}_init(e){or=e.instance,Yl.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!or)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=or.exports.malloc(n);ef.set(e,o),t=t||Number(or.exports.ZSTD_findDecompressedSize(o,n));let r=or.exports.malloc(t),a=or.exports.ZSTD_decompress(r,t,o,n),f=ef.slice(r,r+a);return or.exports.free(o),or.exports.free(r),f}},Lm="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",jl=new WeakMap,Jl=0,Xl,Jr=class js extends IA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new zx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new yi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new yi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,f])=>{let l=js.BasisWorker.toString(),m=["/* constants */","let _EngineFormat = "+JSON.stringify(js.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(js.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(js.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([m])),this.transcoderBinary=f,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),u})}),Jl>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Jl++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new yi(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,f=>{if(jl.has(f))return jl.get(f).promise.then(n).catch(r);this._createTexture(f).then(l=>n?n(l):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:f,type:l,error:m,dfdFlags:u}=t;if(l==="error")return Promise.reject(m);let A;if(n.faceCount===6)A=new bA(o,f,co);else{let c=o[0].mipmaps;A=n.layerCount>1?new EA(c,r,a,n.layerCount,f,co):new v0(c,r,a,f,co)}return A.minFilter=o[0].mipmaps.length===1?Vt:di,A.magFilter=Vt,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Xm(n),A.premultiplyAlpha=!!(u&Lx),A}async _createTexture(t,n={}){let o=Wx(new Uint8Array(t));if(o.vkFormat!==Px)return qx(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(f=>this._createTextureFrom(f.data,o));return jl.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Jl--,this}};Jr.BasisFormat={ETC1S:0,UASTC_4x4:1};Jr.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};Jr.EngineFormat={RGBAFormat:Ro,RGBA_ASTC_4x4_Format:rA,RGBA_BPTC_Format:aA,RGBA_ETC2_EAC_Format:nA,RGBA_PVRTC_4BPPV1_Format:eA,RGBA_S3TC_DXT5_Format:$f,RGB_ETC1_Format:tA,RGB_ETC2_Format:oA,RGB_PVRTC_4BPPV1_Format:Zf,RGBA_S3TC_DXT1_Format:Xf};Jr.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(h){let g=h.data;switch(g.type){case"init":e=g.config,f(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:v,buffers:I,width:E,height:x,hasAlpha:b,format:w,dfdFlags:p}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:v,width:E,height:x,hasAlpha:b,format:w,dfdFlags:p},I)}catch(v){console.error(v),self.postMessage({type:"error",id:g.id,error:v.message})}});break}});function f(h){t=new Promise(g=>{n={wasmBinary:h,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(h){let g=new n.KTX2File(new Uint8Array(h));function v(){g.close(),g.delete()}if(!g.isValid())throw v(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let I=g.isUASTC()?a.UASTC_4x4:a.ETC1S,E=g.getWidth(),x=g.getHeight(),b=g.getLayers()||1,w=g.getLevels(),p=g.getFaces(),i=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:B,engineFormat:C}=c(I,E,x,i);if(!E||!x||!w)throw v(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw v(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],R=[];for(let k=0;k<p;k++){let z=[];for(let M=0;M<w;M++){let T=[],D,Q;for(let F=0;F<b;F++){let _=g.getImageLevelInfo(M,F,k);k===0&&M===0&&F===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(D=_.origWidth,Q=_.origHeight):(D=_.width,Q=_.height);let L=new Uint8Array(g.getImageTranscodedSizeInBytes(M,F,0,B));if(!g.transcodeImage(L,M,F,k,B,0,-1,-1))throw v(),new Error("THREE.KTX2Loader: .transcodeImage failed.");T.push(L)}let N=d(T);z.push({data:N,width:D,height:Q}),R.push(N.buffer)}S.push({mipmaps:z,width:E,height:x,format:C})}return v(),{faces:S,buffers:R,width:E,height:x,hasAlpha:i,format:C,dfdFlags:y}}let m=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=m.sort(function(h,g){return h.priorityETC1S-g.priorityETC1S}),A=m.sort(function(h,g){return h.priorityUASTC-g.priorityUASTC});function c(h,g,v,I){let E,x,b=h===a.ETC1S?u:A;for(let w=0;w<b.length;w++){let p=b[w];if(e[p.if]&&p.basisFormat.includes(h)&&!(I&&p.transcoderFormat.length<2)&&!(p.needsPowerOfTwo&&!(s(g)&&s(v))))return E=p.transcoderFormat[I?1:0],x=p.engineFormat[I?1:0],{transcoderFormat:E,engineFormat:x}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),E=r.RGBA32,x=o.RGBAFormat,{transcoderFormat:E,engineFormat:x}}function s(h){return h<=2?!0:(h&h-1)===0&&h!==0}function d(h){if(h.length===1)return h[0];let g=0;for(let E=0;E<h.length;E++){let x=h[E];g+=x.byteLength}let v=new Uint8Array(g),I=0;for(let E=0;E<h.length;E++){let x=h[E];v.set(x,I),I+=x.byteLength}return v}};var Ux=new Set([Ro,gn,la]),$l={[Ym]:Ro,[qm]:Ro,[Gm]:Ro,[Wm]:Ro,[Km]:gn,[Um]:gn,[Nm]:gn,[Pm]:gn,[Vm]:la,[Om]:la,[Hm]:la,[Fm]:la,[Jm]:m0,[jm]:m0},Zl={[Ym]:Tr,[qm]:Qo,[Gm]:co,[Wm]:co,[Km]:Tr,[Um]:Qo,[Nm]:co,[Pm]:co,[Vm]:Tr,[Om]:Qo,[Hm]:co,[Fm]:co,[Jm]:co,[jm]:co};async function qx(e){let{vkFormat:t}=e;if($l[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===Dm&&(Xl||(Xl=new Promise(async a=>{let f=new Ox;await f.init(),a(f)})),n=await Xl);let o=[];for(let a=0;a<e.levels.length;a++){let f=Math.max(1,e.pixelWidth>>a),l=Math.max(1,e.pixelHeight>>a),m=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],A;if(e.supercompressionScheme===_x)A=u.levelData;else if(e.supercompressionScheme===Dm)A=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let c;Zl[t]===Tr?c=new Float32Array(A.buffer,A.byteOffset,A.byteLength/Float32Array.BYTES_PER_ELEMENT):Zl[t]===Qo?c=new Uint16Array(A.buffer,A.byteOffset,A.byteLength/Uint16Array.BYTES_PER_ELEMENT):c=A,o.push({data:c,width:f,height:l,depth:m})}let r;if(Ux.has($l[t]))r=e.pixelDepth===0?new Go(o[0].data,e.pixelWidth,e.pixelHeight):new fA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new v0(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=Zl[t],r.format=$l[t],r.colorSpace=Xm(e),r.needsUpdate=!0,Promise.resolve(r)}function Xm(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===Hx?t.transferFunction===zm?lo:sA:t.colorPrimaries===Nx?t.transferFunction===zm?iA:cA:t.colorPrimaries===Fx?p0:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),p0)}var Cr=e=>+(e/1048576).toFixed(1),Gc="isola-visit";function $m(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function Vx(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,f=0;for(let m of Object.values(a.attributes)){let u=m.isInterleavedBufferAttribute?m.data:m;t.has(u)||(t.add(u),f+=(m.isInterleavedBufferAttribute?u.stride*u.count:m.count*m.itemSize)*$m(m))}a.index&&!t.has(a.index)&&(t.add(a.index),f+=a.index.count*$m(a.index)),n+=f;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+f}),{bytes:n,by:o}}function Kx(e,t=[]){let n=new Set,o=0,r=[],a=f=>{if(!f||!f.isTexture||f.isRenderTargetTexture||n.has(f)||!f.image)return;n.add(f);let l=f.image,m=l.width||0,u=l.height||0;if(!m||!u)return;let A=m*u*(f.isCompressedTexture?1:4)*(f.generateMipmaps||f.isCompressedTexture&&f.mipmaps&&f.mipmaps.length>1?4/3:1);o+=A,r.push({name:f.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:m,h:u,mb:Cr(A)})};e.traverse(f=>{let l=f.material?[].concat(f.material):[];for(let m of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(m[u]);if(m.uniforms)for(let u of Object.values(m.uniforms))a(u&&u.value)}});for(let f of t)a(f);return r.sort((f,l)=>l.mb-f.mb),{bytes:o,list:r}}function Zm(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let A=localStorage.getItem(Gc);(A==="loading"||A==="ready")&&(a="died while "+A),localStorage.setItem(Gc,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(Gc,"left")}catch{}});let f=null,l=-1e9,m=(A=!0)=>{let c=performance.now();(A||!f||c-l>1e4)&&(f={geo:Vx(n),tex:Kx(n,e.extraTextures||[])},l=c);let{geo:s,tex:d}=f,h=(e.targets?e.targets():[]).map(p=>({...p,mb:Cr(p.w*p.h*p.bpp)})),g=+h.reduce((p,i)=>p+i.mb,0).toFixed(1),v=o.slice().sort((p,i)=>p-i),I=v.length?{median:+v[v.length>>1].toFixed(1),p90:+v[Math.floor(v.length*.9)].toFixed(1),n:v.length}:null,E=performance.memory?Cr(performance.memory.usedJSHeapSize):null,x=e.load?e.load():{},b=p=>x[p]===void 0?null:Math.round(x[p]-x.t0),w=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[w.width,w.height],css:[innerWidth,innerHeight],geometryMB:Cr(s.bytes),geometryBy:Object.fromEntries(Object.entries(s.by).sort((p,i)=>i[1]-p[1]).slice(0,12).map(([p,i])=>[p,Cr(i)])),texturesMB:Cr(d.bytes),textures:d.list.slice(0,12),targetsMB:g,targets:h,totalMB:+(Cr(s.bytes)+Cr(d.bytes)+g+(E||0)).toFixed(0),heapMB:E,frame:I,programs:(t.info.programs||[]).length,load:{fetched:b("fetched"),parsed:b("parsed"),meadow:b("meadow"),visited:b("visited"),ready:b("ready"),meadowFetched:b("meadowFetched"),meadowReady:b("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>m(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let A=()=>{let c=m(!1),s=c.tier||{};u.textContent=[`${c.build}  ${s.memory?"phone tier":"desktop tier"}${s.touch?" touch":""}  dpr ${c.dpr}  ${c.canvas[0]}x${c.canvas[1]}`,`gpu  geo ${c.geometryMB} + tex ${c.texturesMB} + targets ${c.targetsMB}${c.heapMB!=null?" + heap "+c.heapMB:""} = ${c.totalMB} MB`,`frame ${c.frame?c.frame.median+" ms (p90 "+c.frame.p90+")":"-"}  programs ${c.programs}${s.applied&&s.applied.length?"  ladder "+JSON.stringify(s.applied):""}`,`load  fetch ${c.load.fetched}  parse ${c.load.parsed}  build ${c.load.visited}  ready ${c.load.ready} ms  meadow ${c.load.meadowReady} ms`,c.lastVisit?`last visit: ${c.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(A,1e3),setTimeout(A,100)}return{frame(A){A>0&&A<500&&(o.push(A),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(Gc,"ready")}catch{}},snapshot:m}}function ep({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(d){let g=d.geometry.attributes.position;d.updateWorldMatrix(!0,!1);let v=new X,I=new ct().setFromObject(d),E={N:112,x0:I.min.x,z0:I.min.z,cw:(I.max.x-I.min.x)/112,ch:(I.max.z-I.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let x=0;x<g.count;x++){v.fromBufferAttribute(g,x).applyMatrix4(d.matrixWorld);let b=Math.min(111,Math.max(0,Math.floor((v.x-E.x0)/E.cw))),p=Math.min(111,Math.max(0,Math.floor((v.z-E.z0)/E.ch)))*112+b;v.y>E.h[p]&&(E.h[p]=v.y)}for(let x=0;x<6;x++){let b=E.h.slice();for(let w=0;w<112;w++)for(let p=0;p<112;p++){let i=w*112+p;if(b[i]>-1e8)continue;let y=-1e9;for(let[B,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=p+B,R=w+C;if(S<0||R<0||S>=112||R>=112)continue;let k=b[R*112+S];k>y&&(y=k)}y>-1e8&&(E.h[i]=y)}}for(let x=0;x<12544;x++)E.h[x]<-1e8&&(E.h[x]=0);r.grid=E}function f(d,h){let g=r.grid;if(!g)return 0;let v=(d-g.x0)/g.cw-.5,I=(h-g.z0)/g.ch-.5;if(v<-1||I<-1||v>g.N||I>g.N)return 0;let E=Math.min(g.N-2,Math.max(0,Math.floor(v))),x=Math.min(g.N-2,Math.max(0,Math.floor(I))),b=Math.min(1,Math.max(0,v-E)),w=Math.min(1,Math.max(0,I-x)),p=g.h,i=g.N,y=p[x*i+E]*(1-b)+p[x*i+E+1]*b,B=p[(x+1)*i+E]*(1-b)+p[(x+1)*i+E+1]*b;return y*(1-w)+B*w}let l=new X,m=new X;function u(d,h,g){d.updateWorldMatrix(!0,!1),d.geometry.computeBoundingBox();let v=new X;d.matrixWorld.decompose(new X,new Kt,v);let I=d.geometry.boundingBox.clone();I.min.x-=h/v.x,I.max.x+=h/v.x,I.min.y-=h/v.y,I.max.y+=h/v.y,I.min.z-=h/v.z,I.max.z+=h/v.z,r.boxes.push({mat:d.matrixWorld.clone(),inv:d.matrixWorld.clone().invert(),bb:I,tag:g})}function A(d,h){d.updateWorldMatrix(!0,!1);let g=d.geometry.attributes.position,v=new X,I=[],E=0,x=0,b=-1e9;for(let k=0;k<g.count;k+=Math.max(1,Math.floor(g.count/2e3)))v.fromBufferAttribute(g,k).applyMatrix4(d.matrixWorld),I.push([v.x,v.z]),E+=v.x,x+=v.z,b=Math.max(b,v.y);E/=I.length,x/=I.length;let w=0,p=0,i=0;for(let[k,z]of I)w+=(k-E)**2,p+=(k-E)*(z-x),i+=(z-x)**2;let y=.5*Math.atan2(2*p,w-i),B=Math.cos(y),C=Math.sin(y),S=1e9,R=-1e9;for(let[k,z]of I){let M=(k-E)*B+(z-x)*C;S=Math.min(S,M),R=Math.max(R,M)}r.lines.push({ax:E+B*S,az:x+C*S,bx:E+B*R,bz:x+C*R,r:h,top:b+h})}function c(d,h){let g=d.dot(h);g<0&&d.addScaledVector(h,-g)}function s(d){let h=e.position;for(let I of r.boxes){if(l.copy(h).applyMatrix4(I.inv),!I.bb.containsPoint(l))continue;let E=[l.x-I.bb.min.x,I.bb.max.x-l.x,1/0,I.bb.max.y-l.y,l.z-I.bb.min.z,I.bb.max.z-l.z],x=0;for(let b=1;b<6;b++)E[b]<E[x]&&(x=b);x===0?l.x=I.bb.min.x:x===1?l.x=I.bb.max.x:x===3?l.y=I.bb.max.y:x===4?l.z=I.bb.min.z:l.z=I.bb.max.z,h.copy(l.applyMatrix4(I.mat)),d&&(m.set(x===0?-1:x===1?1:0,x===3?1:0,x===4?-1:x===5?1:0).transformDirection(I.mat),c(d,m))}for(let I of r.lines){if(h.y>I.top)continue;let E=I.bx-I.ax,x=I.bz-I.az,b=E*E+x*x||1,w=Math.min(1,Math.max(0,((h.x-I.ax)*E+(h.z-I.az)*x)/b)),p=h.x-(I.ax+w*E),i=h.z-(I.az+w*x),y=Math.hypot(p,i);if(y<I.r){let B=I.r/Math.max(y,1e-4);h.x=I.ax+w*E+p*B,h.z=I.az+w*x+i*B,d&&y>1e-4&&c(d,m.set(p/y,0,i/y))}}let g=r.trunk;if(g&&h.y<g.top){let I=h.x-g.x,E=h.z-g.z,x=Math.hypot(I,E);if(x<g.r){let b=g.r/Math.max(x,1e-4);h.x=g.x+I*b,h.z=g.z+E*b,d&&x>1e-4&&c(d,m.set(I/x,0,E/x))}}let v=Math.max(1.2,f(h.x,h.z)+r.eye);h.y<v&&(h.y=v,d&&d.y<0&&(d.y=0))}return{COLLIDE:r,groundY:f,registerBox:u,registerLine:A,buildGroundGrid:a,collideCamera:s}}function tp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:f,fov0:l,touchFirst:m,onHeroKey:u,groundY:A=null,locked:c=()=>!1}){let s=o,d=0,h={on:!0,vel:new X,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function g(){let Q=new X;e.getWorldDirection(Q),h.pitch=Math.asin(Ct.clamp(Q.y,-1,1)),h.yaw=Math.atan2(-Q.x,-Q.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let v={f:0,r:0},I=!1;function E(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),I=!0,s.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let x=Q=>{Q.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",Q=>{if(!(c()||!h.on||Q.button>1)&&(Q.pointerType==="touch"&&E(),!h.drag)){h.drag=!0,h.dragId=Q.pointerId,h.lastX=Q.clientX,h.lastY=Q.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(Q.pointerId)}catch{}}}),addEventListener("pointermove",Q=>{if(c()||!h.on||!h.drag||Q.pointerId!==h.dragId)return;let N=Q.pointerType==="touch"?.003:.0016,F=_=>Math.max(-150,Math.min(150,_));h.lookX-=F(Q.clientX-h.lastX)*N,h.lookY-=F(Q.clientY-h.lastY)*N,h.lastX=Q.clientX,h.lastY=Q.clientY}),addEventListener("pointerup",x),addEventListener("pointercancel",x),n.addEventListener("lostpointercapture",x),n.addEventListener("contextmenu",Q=>{Q.preventDefault(),h.drag&&x({pointerId:h.dragId})});let b=r.querySelector(".knob"),w={id:-1,cx:0,cy:0,R:40};function p(Q){let N=Q.clientX-w.cx,F=Q.clientY-w.cy,_=Math.hypot(N,F),L=Math.min(_/w.R,1),P=_>0?N/_:0,H=_>0?F/_:0,G=L<.12?0:(L-.12)/.88;v.r=P*G,v.f=-H*G,b.style.transform=`translate(${(P*L*w.R).toFixed(1)}px, ${(H*L*w.R).toFixed(1)}px)`}function i(Q){Q&&Q.pointerId!==w.id||(w.id=-1,v.f=v.r=0,r.classList.remove("live"),b.style.transform="")}r.addEventListener("pointerdown",Q=>{if(c()||w.id>=0)return;E();let N=r.getBoundingClientRect();w.cx=N.left+N.width/2,w.cy=N.top+N.height/2,w.id=Q.pointerId,r.classList.add("live");try{r.setPointerCapture(Q.pointerId)}catch{}p(Q),Q.preventDefault()}),r.addEventListener("pointermove",Q=>{Q.pointerId===w.id&&p(Q)}),r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i),r.addEventListener("lostpointercapture",i),m&&E();function y(Q){if(c())return;let F=Q>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!D()?1:1-Math.exp(-Q*14),_=h.lookX*F,L=h.lookY*F;h.lookX-=_,h.lookY-=L,h.yaw+=_,h.pitch=Ct.clamp(h.pitch+L,-1.25,1.25);let P=h.yaw,H=h.pitch,G=Math.cos(H),O=h.ground&&h.ground.update(e.position,Q),U=!!(O&&O.walk),J=U?k.set(-Math.sin(P),0,-Math.cos(P)):k.set(-Math.sin(P)*G,Math.sin(H),-Math.cos(P)*G),q=z.set(Math.cos(P),0,-Math.sin(P)),W=M.set(0,0,0);S.w&&W.add(J),S.s&&W.sub(J),S.d&&W.add(q),S.a&&W.sub(q),(v.f||v.r)&&W.addScaledVector(J,v.f).addScaledVector(q,v.r);let V=W.lengthSq()>0,ee=A?A(e.position.x,e.position.z):0,oe=ee>.15?1-Math.min(1,Math.max(0,(e.position.y-ee-6)/14)):0,ae=O?O.speed:18,te=ae+(Math.min(ae,9)-ae)*oe;if(V){let Z=W.length();W.multiplyScalar(te*Math.min(Z,1)/Z)}let $=V?4:6;if(V&&(d+=Q,d>=.65&&s.classList.add("used")),h.vel.lerp(W,1-Math.exp(-Q*$)),!V&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,Q),U)h.ground.constrain(e.position,h.vel,Q);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let Z=e.position.x-14.5,ie=e.position.z,de=Math.hypot(Z,ie);de>300&&(e.position.x=14.5+Z*300/de,e.position.z=ie*300/de)}h.roll=0,e.rotation.set(H,P,0,"YXZ"),U||f(h.vel),t.target.copy(e.position).addScaledVector(J,60)}let B=new Set(["w","a","s","d"]);function C(Q){return Q instanceof Element&&!!Q.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",Q=>{if(c()||Q.repeat||Q.isComposing||Q.metaKey||Q.ctrlKey||Q.altKey||C(Q.target))return;let N=Q.key.toLowerCase();if(N==="h"){h.ground?.guiding||u();return}B.has(N)&&(S[N]=!0,s.querySelector(`[data-key="${N}"]`).classList.add("held"),Q.preventDefault())}),addEventListener("keyup",Q=>{let N=Q.key.toLowerCase();B.has(N)&&(S[N]=!1,s.querySelector(`[data-key="${N}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function R(){for(let Q in S)S[Q]=!1;s.querySelectorAll(".held").forEach(Q=>Q.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),i()}addEventListener("blur",R),addEventListener("focusin",Q=>{C(Q.target)&&R()}),addEventListener("visibilitychange",()=>{document.hidden&&R()});let k=new X,z=new X,M=new X;function T(Q){if(c()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(k),k.y=0,k.lengthSq()<1e-6))return;k.normalize(),z.set(-k.z,0,k.x);let N=Math.max(t.getDistance(),8)*.2*Q;M.set(0,0,0),S.w&&M.addScaledVector(k,N),S.s&&M.addScaledVector(k,-N),S.d&&M.addScaledVector(z,N),S.a&&M.addScaledVector(z,-N),e.position.add(M),t.target.add(M);let F=t.target.x-14.5,_=t.target.z,L=Math.hypot(F,_);if(L>260){let P=260/L,H=new X(F*(P-1),0,_*(P-1));t.target.add(H),e.position.add(H)}}function D(){return S.w||S.a||S.s||S.d||!!(v.f||v.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:v,KEYS:S,syncFromCamera:g,fly:y,walk:T,releaseMovement:R,enableTouch:E,active:D,get touchActive(){return I}}}function op({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:f,light:l=!1,hooks:m={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let A=M=>Math.min(M,l?1:u?1.5:2),c=A(devicePixelRatio),s=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||c,c)):c,d=s(),h=u?2e6:42e5,g=M=>{let T=innerWidth*innerHeight*M*M;return T>h?M*Math.sqrt(h/T):M},v={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},I=1/0;function E(){e.setDrawingBufferSize(innerWidth,innerHeight,g(d)),f()}function x(M){d=M,E()}let b,w=!1;function p(){clearTimeout(b),w=!1,b=setTimeout(()=>{w=innerWidth>0&&innerHeight>0},100)}function i(){return w?(w=!1,E(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{c=A(devicePixelRatio),d=Math.min(s(),I),p(),y()},{once:!0})}y();function B(M){let T=[];if(M.dpr!==void 0){if(M.dpr>=d)return null;let D=I;I=M.dpr,x(Math.min(d,I)),T.push(()=>{I=D,x(Math.min(s(),I))})}if(M.mirror){let D=a();if(!D)return null;let Q=D.width;D.setSize(M.mirror,M.mirror),T.push(()=>D.setSize(Q,Q))}if(M.shadow){let D=r.shadow;r.shadow=Math.min(r.shadow||4096,M.shadow),T.push(()=>{r.shadow=D})}if(M.mirrorHalf){let D=r.mirrorHalf;r.mirrorHalf=!0,T.push(()=>{r.mirrorHalf=D})}if(M.shadowHold){let D=r.shadowHold;r.shadowHold=!0,T.push(()=>{r.shadowHold=D})}if(M.kuwHalf&&m.kuwHalf){let D=m.kuwHalf(!0);T.push(()=>m.kuwHalf(D))}if(M.samples!==void 0&&m.samples){let D=m.samples(M.samples);T.push(()=>m.samples(D))}if(M.bladeNear!==void 0&&m.bladeNear){let D=m.bladeNear(M.bladeNear);T.push(()=>m.bladeNear(D))}return v.applied.push(M),console.info("tier: "+JSON.stringify(M)+" (late frames)"),()=>{for(let D of T)D();v.applied.splice(v.applied.lastIndexOf(M),1),console.info("tier: back from "+JSON.stringify(M))}}let C=2e3,S=1e4;function R(M){return M.sort((T,D)=>T-D),M[Math.floor(M.length*.1)]}if(v.on&&typeof requestAnimationFrame=="function"){let M=[],T=0,D=performance.now(),Q=N=>{let F=N-D;D=N,F>0&&F<200&&(M.push(F),T+=F),T>=C&&M.length>=30&&(v.period=Math.min(v.period,R(M)),M.length=0,T=0),!v.readyAt&&performance.now()-v.t0<6e4&&requestAnimationFrame(Q)};requestAnimationFrame(N=>{D=N,requestAnimationFrame(Q)})}function k(M,T,D=20){if(M>=200||(v.dts.push(M),v.span+=M,v.span<C||v.dts.length<30))return;let Q=v.dts;v.dts=[],v.span=0,v.period=Math.min(v.period,R(Q));let N=Math.max(1.5*v.period,D),F=0;for(let L of Q)L>N&&F++;if(v.late=F/Q.length,v.late>.2){if(v.calm=0,T-v.lastDown<4e3&&v.lastStepUp<v.lastDown)return;for(;v.step<v.ladder.length;){let L=v.step++,P=B(v.ladder[L]);if(P){v.undo.push({i:L,undo:P}),v.lastDown=T;break}}return}v.calm=v.late<.02?v.calm+C:0;let _=v.undo[v.undo.length-1];v.calm<S||!_||(v.ups[_.i]||0)>=2||(v.undo.pop(),_.undo(),v.step=_.i,v.ups[_.i]=(v.ups[_.i]||0)+1,v.calm=0,v.lastStepUp=T)}return{memory:u,light:l,TIER:v,get dpr(){return d},fitDpr:g,applyDpr:x,tierApply:B,tierStep:k,wholeLadder:()=>{for(let M of v.ladder)B(M);v.step=v.ladder.length},requestResize:p,resizeForFrame:i,get resizePending(){return w}}}function tf(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function np(e){let n=new Uint8Array(131072),o=30263;function r(c,s){let d=new Float32Array(c*s);for(let h=0;h<d.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,d[h]=o/4294967296-.5;return(h,g)=>{let v=h*c/256,I=g*s/256,E=Math.floor(v),x=Math.floor(I),b=v-E,w=I-x,p=i=>d[i*c+E]*(1-b)+d[i*c+(E+1)%c]*b;return p(x)*(1-w)+p((x+1)%s)*w}}let a=r(256,256),f=r(108,132),l=r(36,95),m=r(21,18),u=c=>Math.min(255,Math.max(0,Math.round(127.5+255*c)));for(let c=0;c<256;c++)for(let s=0;s<256;s++){let d=2*(c*256+s),h=l(s,c);n[d]=u(.54*a(s,c)+.67*f(s,c)+.38*h),n[d+1]=u(1.08*m(s,c)+.46*h)}let A=new e.DataTexture(n,256,256,e.RGFormat);return A.wrapS=A.wrapT=e.RepeatWrapping,A.minFilter=A.magFilter=e.LinearFilter,A.needsUpdate=!0,A}function rp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Ar(2,2,{minFilter:Vt,magFilter:Vt,colorSpace:lo,samples:t});o.depthTexture=new gi(2,2),o.depthTexture.type=Jf;let r=new da,a=new hA(-1,1,1,-1,0,1),f=new kt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:np(Ve)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Ce(new vn(2,2),f));let l=n,m,u;function A(){let y=l?Vt:_n,B={type:Qo,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};m?.dispose(),u?.dispose(),m=new Ar(2,2,{...B,minFilter:_n,magFilter:_n}),u=new Ar(2,2,B)}A();let c=new kt({glslVersion:g0,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),s=new kt({glslVersion:g0,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:c.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),d=new da,h=new da;d.add(new Ce(new vn(2,2),c)),h.add(new Ce(new vn(2,2),s));let g=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function v(){let y=e.getPixelRatio(),B=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(B,C);let S=l?.5:1;m.setSize(Math.ceil(B*S),Math.ceil(C*S)),u.setSize(m.width,m.height),f.uniforms.tDepth.value=o.depthTexture,f.uniforms.uRes.value.set(B,C)}v();function I(y,B,C){f.uniforms.uNear.value=B.near,f.uniforms.uFar.value=B.far,e.setRenderTarget(o),e.render(y,B);let S=g&&!C.kuwLoop&&f.uniforms.uRadius.value===4&&f.uniforms.uMix.value>.001;if(S){let z=c.uniforms;z.tA.value=o.texture,z.uStep.value.set(1/o.width,0),e.setRenderTarget(m),e.render(d,a),s.uniforms.tA.value=m.texture,s.uniforms.uStep.value.set(0,1/m.height),e.setRenderTarget(u),e.render(h,a),f.uniforms.tBox.value=u.texture}let R=f.defines,k=f.uniforms.uCel.value>.001?1:0;(R.FAST!==+S||R.CEL!==k)&&(R.FAST=+S,R.CEL=k,f.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function E(y,B,C=null,S=[]){let R=e.getRenderTarget(),k=y.fog;try{e.setRenderTarget(o);let z=C?e.compileAsync(x(C),B,y):e.compileAsync(y,B),M=null;try{y.fog=null,M=S.length&&e.compileAsync(x(S),B,y)}finally{y.fog=k}let T=g&&Promise.all([d,h].map(Q=>e.compileAsync(Q,a)));e.setRenderTarget(null),f.defines.FAST=+g;let D=e.compileAsync(r,a);await Promise.all([z,M,T,D])}finally{e.setRenderTarget(R)}}let x=y=>({traverse:B=>y.forEach(B),traverseVisible(){}});function b(y,B,C){let S=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(x([y]),C,B)}finally{e.setRenderTarget(S)}}function w(y){o.samples!==y&&(o.samples=y,o.dispose())}function p(y){l!==!!y&&(l=!!y,A(),v())}return{material:f,resize:v,render:I,prepare:E,prepareOne:b,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:m.width,h:m.height,bpp:16}],setSamples:w,setKuwaharaHalf:p,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function Wc(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ap(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-Wc(8,32,a)*(1-Wc(.06,.16,(t.y-.02)/a))}function sp(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:f,height:l,data:m}=r,u=(t.x-a.x)*f/a.z-1,A=(t.z-a.y)*l/a.w-1;if(!(u>=-.5&&A>=-.5&&u<f-1&&A<l-1))return n;let c=Math.max(0,u),s=Math.max(0,A),d=Math.floor(c),h=Math.floor(s),g=c-d,v=s-h,I=4*(d+h*f)+3,E=I+4*f,x=m[I]+(m[I+4]-m[I])*g,b=m[E]+(m[E+4]-m[E])*g,w=8-(x+(b-x)*v)*(16/255),p=Wc(2.9,6.3,w)*(1-Wc(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*p}var Js=class e extends Ce{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new mi;let o=this,r=n.color!==void 0?new lt(n.color):new lt(8355711),a=n.textureWidth||512,f=n.textureHeight||512,l=n.clipBias||0,m=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,A=new pi,c=new X,s=new X,d=new X,h=new je,g=new X(0,0,-1),v=new wt,I=new X,E=new X,x=new wt,b=new je,w=new je,p=this.camera,i=new Ar(a,f,{samples:u,type:Qo}),y=new je;this.projectionInverse=y,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=di,i.depthTexture=new gi(a,f));let B=new kt({name:m.name!==void 0?m.name:"unspecified",uniforms:dA.clone(m.uniforms),fragmentShader:m.fragmentShader,vertexShader:m.vertexShader});B.uniforms.tDiffuse.value=i.texture,B.uniforms.color.value=r,B.uniforms.textureMatrix.value=b,this.material=B,this.onBeforeRender=function(C,S,R){if(o.holdAll&&!o.holdDirection||(s.setFromMatrixPosition(o.matrixWorld),d.setFromMatrixPosition(R.matrixWorld),h.extractRotation(o.matrixWorld),c.set(0,0,1),c.applyMatrix4(h),I.subVectors(s,d),I.dot(c)>0))return;if(I.reflect(c).negate(),I.add(s),h.extractRotation(R.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(d),E.subVectors(s,g),E.reflect(c).negate(),E.add(s),p.position.copy(I),o.holdAll){p.updateMatrixWorld(),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w),b.multiply(p.matrixWorldInverse),b.multiply(o.matrixWorld);return}if(p.up.set(0,1,0),p.up.applyMatrix4(h),p.up.reflect(c),p.lookAt(E),p.far=R.far,p.updateMatrixWorld(),p.projectionMatrix.copy(R.projectionMatrix),p.projectionMatrix.elements[8]*=-1,o.margin>1){let Q=p.projectionMatrix.elements,N=o.margin;Q[0]/=N,Q[5]/=N,Q[8]/=N,Q[9]/=N}{let Q=p.projectionMatrix.elements,N=Q[14]/(Q[10]-1),F=6e4;Q[10]=-(F+N)/(F-N),Q[14]=-2*F*N/(F-N)}w.copy(p.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(p.projectionMatrix),b.multiply(p.matrixWorldInverse),b.multiply(o.matrixWorld),A.setFromNormalAndCoplanarPoint(c,s),A.applyMatrix4(p.matrixWorldInverse),v.set(A.normal.x,A.normal.y,A.normal.z,A.constant);let k=p.projectionMatrix;if(x.x=(Math.sign(v.x)+k.elements[8])/k.elements[0],x.y=(Math.sign(v.y)+k.elements[9])/k.elements[5],x.z=-1,x.w=(1+k.elements[10])/k.elements[14],v.multiplyScalar(2/v.dot(x)),k.elements[2]=v.x,k.elements[6]=v.y,k.elements[10]=v.z+1-l,k.elements[14]=v.w,o.holdTexture)return;y.copy(k).invert(),o.visible=!1;let z=C.getRenderTarget(),M=C.xr.enabled,T=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(i),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,p),C.xr.enabled=M,C.shadowMap.autoUpdate=T,C.setRenderTarget(z);let D=R.viewport;D!==void 0&&C.state.viewport(D),o.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),o.material.dispose()}}};Js.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ip(e){let t=null,n=!1,o=!1,r=!1,a=0,f=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(f,t),a=l+(r?75:240)))},end(){n&&(e.endQuery(f),n=!1)}}}function cp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function lp({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:f,sun:l,dev:m=[],ground:u=null,mirror:{MIRROR:A,MIRROR_KEEP:c,LOD:s,knobs:d,applyBladeLod:h,skip:g=[],leaf:v=null,holdFrame:I=null,lods:E=null}}){let x=new Js(new xi(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});x.margin=o?1.12:1;{let T=e.getContext();!T.getExtension("EXT_color_buffer_float")&&!T.getExtension("EXT_color_buffer_half_float")&&(x.getRenderTarget().texture.type=co)}x.rotation.x=-Math.PI/2,x.position.set(14.5,.02,0);let b=x.material;b.uniforms.uTime=r,Object.assign(b.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),b.uniforms.uBoatPointCount={value:0},b.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new X)},b.uniforms.uBoatCenter={value:new ke},f.then(T=>{Yx(T).forEach((D,Q)=>b.uniforms.uBoatPlanes.value[Q].set(...D)),b.uniforms.uBoatCenter.value.set(...T.center),b.uniforms.uBoatPointCount.value=T.polygon.length}).catch(T=>console.error(T));let w=x.getRenderTarget(),p=ip(e.getContext()),i=-1/0;Object.assign(b.uniforms,{tMirrorDepth:{value:w.depthTexture},uMirrorProjInv:{value:x.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(w.width,w.height)},uSoft:{value:new ke(.008,1)}}),b.uniforms.uSun=l;let y=Array.from({length:6},()=>new wt(0,0,0,0));b.uniforms.uRip={value:y},b.uniforms.uGlitter={value:new wt(.1,1.05,.14,.78)},Object.assign(b.uniforms,{uBoatAxis:gt.axis,uBoatHeave:gt.heave,uBoatRoll:gt.roll,uBoatPitch:gt.pitch}),b.uniforms.uCamF={value:new ke(0,-1)},b.uniforms.uVfov={value:Ct.degToRad(t.fov)},b.uniforms.uCamPitch={value:0},u&&Object.assign(b.uniforms,u.uniforms,{uBedTile:yn.bed}),o&&(b.defines=Object.assign(b.defines||{},{CHEAP_WATER:""}));for(let T of m)b.defines=Object.assign(b.defines||{},{["WDEV_"+T.toUpperCase()]:""});x.updateMatrixWorld(!0),b.uniforms.uSeaWorldInverse={value:x.matrixWorld.clone().invert()},b.polygonOffset=!1,u&&(b.blending=Vf,b.blendSrcAlpha=Kf,b.blendDstAlpha=Yf),b.vertexShader=`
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
    }`,b.fragmentShader=`
    ${xo}
    ${u?`#define WATER_GROUND
`+Yn+DA:""}
    ${T1}
    ${N0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${Ds}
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
    }`;{let T=x.onBeforeRender,D=new no,Q=new je,N=[];x.drawMirror=function(..._){if(d.noMirror)return;let L=d.mirrorHoldMode!=="texture";x.holdAll=C&&L,x.holdDirection=d.mirrorHoldMode==="direction",x.holdTexture=C&&!L;let P=()=>{T.apply(this,_);let U=x.camera.projectionMatrix.elements;b.uniforms.uMirrorRad.value.set(U[0]/2,U[5]/2),b.uniforms.uMirrorSize.value.set(w.width,w.height)};if(C){(!x.holdAll||x.holdDirection)&&P();return}S.copy(t.matrixWorld),R.copy(t.projectionMatrix),i=performance.now(),E&&E.mirror(),A.value=1;let H=a.lite.value;H&&d.mirrorPlain!==!1&&(a.lite.value=2);let G=c.value;d.mirrorKeep===void 0&&(c.value=sp(u,t.position,G,o));let O=d.mirrorKeep===void 0?ap(u,t.position):0;h(t,c.value,s.value>=.5,d.lodRangeOff,!0,O),v&&v.mirror();for(let U of g)N.push(U.visible),U.visible=!1;try{P()}finally{A.value=0,a.lite.value=H,c.value=G;for(let U=g.length-1;U>=0;U--)g[U].visible=N.pop();v&&v.main(),E&&E.main(),h(t,1,s.value>=.5,d.lodRangeOff)}};let F=n.onAfterShadows;n.onAfterShadows=function(_,L,P){F&&F.apply(this,arguments),!(P!==t||!x.visible)&&(Q.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),D.setFromProjectionMatrix(Q),(!x.frustumCulled||D.intersectsObject(x))&&x.drawMirror(_,L,P))},x.onBeforeRender=function(_,L,P){P===t&&p.begin(performance.now())},x.onAfterRender=function(_,L,P){P===t&&p.end()}}x.renderOrder=1,n.add(x);let B=new X,C=!1,S=new je,R=new je,k=()=>d.mirrorHold!==void 0&&d.mirrorHold!==null?!!d.mirrorHold:(d.mirrorHalf!==void 0?d.mirrorHalf:o)&&!d.mirrorEveryFrame&&!!(I?I():(z++&1)===1),z=0;function M(T,D,Q=!1,N=null){let F=N?Math.hypot(T.position.x-N.x,T.position.z-N.z):1/0,_=Q?0:Ct.smoothstep(F,3.2,6.4);D.value=x.position.y=.02+_*(j1(b.uniforms.uTime.value)-.02),x.updateMatrixWorld(),b.uniforms.uSeaWorldInverse.value.copy(x.matrixWorld).invert(),T.updateWorldMatrix(!0,!1);let L=S.equals(T.matrixWorld)&&R.equals(T.projectionMatrix),P=p.update(L),H=performance.now()-i;d.mirrorHold!=null||d.mirrorEveryFrame||d.mirrorHalf===!1?C=k()&&(d.mirrorHold!=null||L):C=cp(L,P,H,o,k()),!(C&&d.mirrorHoldMode!=="texture")&&(T.getWorldDirection(B),x.material.uniforms.uCamPitch.value=Math.min(Math.max(-B.y,0),1),x.material.uniforms.uVfov.value=Ct.degToRad(T.fov),B.y=0,B.lengthSq()>1e-6&&(B.normalize(),x.material.uniforms.uCamF.value.set(B.x,B.z)))}return{mesh:x,updateCamera:M,ripples:y}}function Yx({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,f]=e[(r+1)%e.length],l=Math.hypot(a-n,f-o);if(!l)return[0,0,1];let m=(f-o)/l,u=(n-a)/l;return[m,u,m*(n-t[0])+u*(o-t[1])]})}var Oc=.008333333333333333,of=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function fp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function up(){return{remainder:0,trunk:fp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>fp(.53+.3*of(t),.3+.12*of(t+9),.95+.35*of(t+3),2.2))}}function Ap(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),f=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=a*t[l]-f*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function dp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=Oc;)Ap(e.trunk,n,null,Oc),e.branches.forEach((r,a)=>Ap(r,o[a],e.trunk.a,Oc)),e.remainder-=Oc}var Xs={centers:[[28.757,8.939,-3.422],[29.857,11.639,-3.172],[30.457,10.414,-3.072],[32.557,10.289,-3.572],[31.907,8.514,-2.247],[33.357,14.064,-2.997]],radii:[[1.988,1.188,1.964],[2.134,1.237,1.479],[1.746,1.601,3.128],[1.164,1.77,2.013],[2.328,.825,1.503],[1.988,2.037,1.164]],right:[1,0,0],depth:[0,0,1]};function hp({wind:e,collide:t}){let n={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:up(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(m){this.bbox?this.bbox.union(m):this.bbox=m.clone(),m=this.bbox,this.base=m.min.y,this.height=m.max.y-m.min.y,this.cx=(m.min.x+m.max.x)/2,this.cz=(m.min.z+m.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(m.max.x-m.min.x,m.max.z-m.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(m){let u=e();u.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let A=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let c=Array.from({length:6},(s,d)=>{let h=d*2.39996323;return u.at(this.cx+Math.cos(h)*this.uWidth.value*.3,this.base+this.height*(.42+d*.095),this.cz+Math.sin(h)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});dp(this.dynamics,m,A,c),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((s,d)=>s.fromArray(this.dynamics.branches[d].d))}},o={centers:{value:Xs.centers.map(m=>new X(m[0],m[1],m[2]))},radii:{value:Xs.radii.map(m=>new X(...m))},right:{value:new X(...Xs.right)},depth:{value:new X(...Xs.depth)}},r=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function a(m){if(m&&m.isCompressedTexture){m.userData.bled=!0;return}if(!m||!m.image||m.userData.bled)return;let u=performance.now(),A=m.image.width,c=m.image.height,s=document.createElement("canvas");s.width=A,s.height=c;let d=s.getContext("2d",{willReadFrequently:!0});d.drawImage(m.image,0,0);let h=d.getImageData(0,0,A,c),g=h.data,v=A*c,I=new Float32Array(v),E=0,x=0,b=0,w=0;for(let C=0;C<v;C++){let S=g[C*4],R=g[C*4+1],k=g[C*4+2],z=(Math.max(S,R,k)-Math.min(S,R,k))/255,M=Math.min(Math.max((z-.05)/.07,0),1),T=M*M*(3-2*M);I[C]=T,T>.95&&(E+=S,x+=R,b+=k,w++)}let p=E/Math.max(w,1),i=x/Math.max(w,1),y=b/Math.max(w,1),B=228;for(let C=0;C<v;C++){let S=I[C],R=C*4;if(S<.5)g[R]=p,g[R+1]=i,g[R+2]=y;else if(S<1)for(let k=0;k<3;k++)g[R+k]=Math.min(255,Math.max(0,(g[R+k]-(1-S)*B)/S));g[R+3]=Math.round(S*255)}d.putImageData(h,0,0),m.image=s,m.needsUpdate=!0,m.userData.bled=!0,console.info(`leaf atlas: ${w} leaf texels of ${v}, backdrop -> (${p|0},${i|0},${y|0}), ${(performance.now()-u).toFixed(0)} ms`)}return{Tree:n,TREE_VOLUME:o,LEAF_CUTOUT:r,BARK_DECL:`attribute float _girth; attribute vec3 _grain; varying float vGirth;
#define WOOD_REST (_girth > 0. ? _grain : position)
`,bleedLeafAtlas:a,BARK_GIRTH:`
 vGirth = _girth > 0. ? _girth : 1.;
`}}function mp({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let f=new Ot,l={base:new X(-.84,-.242,-.485).normalize(),light:null,t:.5};{let s=new SA("#ffedd2",.55);s.castShadow=!0,s.shadow.mapSize.set(4096,4096);let d=s.shadow.camera;d.left=-_o.half,d.right=_o.half,d.top=_o.half,d.bottom=-_o.half,d.near=_o.near,d.far=_o.far,s.shadow.bias=-8e-5,s.shadow.normalBias=.055;let h=new ua;h.position.set(8,2,0),f.add(h),s.target=h,f.add(s),f.add(new CA("#f4f2e8","#aeb492",.45)),l.light=s,m(.5)}function m(s){l.t=s;let d=(s-.5)*Math.PI*.85,h=l.base.clone().applyAxisAngle(new X(0,1,0),d);t.value.copy(h).negate(),l.light.position.copy(h.multiplyScalar(-420)).add(l.light.target.position)}function u(s){n.value=s?1:0,o.value=s?1:0,s?e.add(f):e.remove(f)}function A(){if(!l.light)return;let s=a.shadow||4096;if(s!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(s,s),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let d=4096/s;l.light.shadow.bias=-8e-5*d,l.light.shadow.normalBias=.055*d}}function c(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=f.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:f,placeSun:m,setLiveLight:u,updateShadowMapSize:A,updateShadowUniforms:c}}var Uc=e=>e.userData.castIndex||e.geometry.index;function pp({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),f=new Ot,l=new WeakSet,m=new WeakMap,u=[],A=[],c=[],s=[],d=[],h=[],g=null,v=!0,I=[],E=new Yt,x=new X,b=new je,w=new X,p=!0,i=null,y=2,B=.1,C=3;function S(G,O,U,J,q=!1){let W=G.geometry;if(!W||G.isInstancedMesh||G.isBatchedMesh||G.isSkinnedMesh||G.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;E.copy(W.boundingSphere).applyMatrix4(G.matrixWorld);let V=O.camera,ee=U*V.zoom/(V.right-V.left),oe=J*V.zoom/(V.top-V.bottom),ae=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,te=ae||q&&!G.customDepthMaterial?.52:y+B*E.radius,$,Z;if((ae||q)&&W.boundingBox&&!W.boundingBox.isEmpty()){b.multiplyMatrices(O.matrix,G.matrixWorld);let Ae=b.elements;W.boundingBox.getCenter(x).applyMatrix4(b),W.boundingBox.getSize(w).multiplyScalar(.5),$=(Math.abs(Ae[0])*w.x+Math.abs(Ae[4])*w.y+Math.abs(Ae[8])*w.z)*U+te*ee,Z=(Math.abs(Ae[1])*w.x+Math.abs(Ae[5])*w.y+Math.abs(Ae[9])*w.z)*J+te*oe}else x.copy(E.center).applyMatrix4(O.matrix),$=(E.radius+te)*ee,Z=(E.radius+te)*oe;let ie=Math.max(0,Math.floor(x.x*U-$)-C),de=Math.min(U,Math.ceil(x.x*U+$)+C),re=Math.max(0,Math.floor(x.y*J-Z)-C),he=Math.min(J,Math.ceil(x.y*J+Z)+C);return isFinite(ie+re+de+he)?de>ie&&he>re?[ie,re,de,he]:[0,0,0,0]:null}let R=G=>(G[2]-G[0])*(G[3]-G[1]);function k(G,O){G[0]=Math.min(G[0],O[0]),G[1]=Math.min(G[1],O[1]),G[2]=Math.max(G[2],O[2]),G[3]=Math.max(G[3],O[3])}function z(G,O){if(!I.length)return 0;if(I.length===1)return R(I[0])/(G*O);let U=I[0].slice(),J=0;for(let q of I)k(U,q),J+=R(q);return I.length>1&&R(U)<=J&&(I.length=1,I[0]=U,J=R(U)),J/(G*O)}let M={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},T=()=>{},D=G=>!!(G.userData.shadowDynamic||G.customDepthMaterial&&!G.userData.shadowStatic||G.isSkinnedMesh||G.morphTargetInfluences||l.has(G));function Q(G){u.length=A.length=s.length=d.length=0;let O=t.shadow;d.push(O.mapSize.x,O.mapSize.y);for(let U of O.matrix.elements)d.push(U);G.traverseVisible(U=>{if(!U.castShadow||!(U.isMesh||U.isLine||U.isPoints))return;let J=m.get(U);if(J&&!l.has(U)&&!U.matrixWorld.equals(J.matrix)&&l.add(U),D(U)){s.push(U);return}u.push(U);let q=U.geometry,W=Array.isArray(U.material)?U.material:[U.material];J&&J.index!==Uc(U)&&A.push(U),d.push(U,q,q.drawRange.start,q.drawRange.count,U.frustumCulled,U.customDepthMaterial);for(let V of W)d.push(V,V.visible,V.side,V.shadowSide,V.alphaTest,V.map,V.alphaMap)}),M.staticCasters=u.length,M.dynamicCasters=s.length}let N=G=>G.isMesh&&!G.isInstancedMesh&&!G.isBatchedMesh&&!Array.isArray(G.material)&&!G.material.displacementMap&&(!G.customDepthMaterial||G.customDepthMaterial.userData.warped);function F(G,O,U){let J=null;for(let q of A){let W=q.userData.lod,V=m.get(q).index,ee=Uc(q);if(!N(q)||!W||!W.far||!(V===W.far&&ee===W.near||V===W.near&&ee===W.far))return null;let oe=S(q,G,O,U,!0);if(!oe||!R(oe))return null;J?k(J,oe):J=oe}return J&&R(J)<.5*O*U?J:null}let _=()=>{if(d.length!==h.length)return!0;for(let G=0;G<d.length;G++)if(d[G]!==h[G])return!0;return!1},L=(G,O)=>{let U=new Ar(G,O,{minFilter:_n,magFilter:_n});return U.texture.name="sun.shadowCache",U},P=(G,O)=>{let U=e.info.render,J=U.triangles,q=U.calls;G(),O.tris=U.triangles-J,O.calls=U.calls-q};return o.render=function(G,O,U){let J=n.shadowCache===!1||this.type===Of;if(J&&g&&(g.dispose(),g=null,h.length=0),J||!this.enabled||!this.autoUpdate&&!this.needsUpdate||G.length!==1||G[0]!==t)return r.call(this,G,O,U);let q=t.shadow,W=q.mapSize.x,V=q.mapSize.y,ee=e.getRenderTarget(),oe=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(q.map||(q.map=L(W,V),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!g||g.width!==W||g.height!==V)&&(g&&g.dispose(),g=L(W,V),v=!0,M.reason="size"),Q(O),_()&&(v=!0,M.reason=M.reason||"casters"),v||A.length){let re=v||n.shadowPartial===!1?null:F(q,W,V);if(re){let[Ae,Se,Be,xe]=re;g.scissor.set(Ae,Se,Be-Ae,xe-Se),g.scissorTest=!0;for(let Te of u){let Me=N(Te)&&S(Te,q,W,V,!0);Me&&(Me[0]>=Be||Me[1]>=xe||Me[2]<=Ae||Me[3]<=Se)&&c.push(Te)}}let he=q.map;q.map=g;for(let Ae of s)Ae.castShadow=!1;for(let Ae of c)Ae.castShadow=!1;try{this.needsUpdate=!0,P(()=>r.call(this,G,O,U),M.build)}finally{for(let Ae of s)Ae.castShadow=!0;for(let Ae of c)Ae.castShadow=!0;c.length=0,q.map=he,g.scissorTest=!1}for(let Ae of u){let Se=m.get(Ae);Se?(Se.matrix.copy(Ae.matrixWorld),Se.index=Uc(Ae)):m.set(Ae,{matrix:Ae.matrixWorld.clone(),index:Uc(Ae)})}h.length=0;for(let Ae of d)h.push(Ae);v=!1,M.builds++,M.builtAt=performance.now(),M.lastReason=M.reason||"indices",M.reason="",re?I.push(re):p=!0}let te=p||n.shadowPartial===!1||q.map!==i?1:z(W,V),$=te>.5;i=q.map,M.copied=$?1:te,e.setRenderTarget(q.map);let Z=e.properties,ie=e.state;if(ie.setScissorTest(!1),ie.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(g).__webglFramebuffer),ie.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(q.map).__webglFramebuffer),$)a.blitFramebuffer(0,0,W,V,0,0,W,V,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let re of I)a.blitFramebuffer(re[0],re[1],re[2],re[3],re[0],re[1],re[2],re[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);ie.bindFramebuffer(a.READ_FRAMEBUFFER,null),ie.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),I.length=0,p=!1;for(let re of s){let he=S(re,q,W,V);if(!he){p=!0;break}R(he)&&I.push(he)}f.children=s;let de=e.clear;e.clear=T;try{this.needsUpdate=!0,P(()=>r.call(this,G,f,U),M.frame)}finally{e.clear=de,f.children=[]}e.setRenderTarget(ee,oe,ae),this.needsUpdate=!1},{stats:M,invalidate:(G="invalidate")=>{v=!0,M.reason=G},get cache(){return g}}}function gp(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],f=r[4]/o[5];if(!(-r[8]+a*o[8]+f*o[9]>Math.abs(a)+Math.abs(f)))return!1;let m=0;for(let A of n.uBranch.value)m=Math.max(m,A.length());let u=5+2*n.uTrunk.value.length()+4*m;return r[12]>n.bbox.max.x+u}var vp={type:"change"},nf={type:"start"},xp={type:"end"},qc=new hi,yp=new pi,Jx=Math.cos(70*Ct.DEG2RAD),Vc=class extends lA{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rr.ROTATE,MIDDLE:Rr.DOLLY,RIGHT:Rr.PAN},this.touches={ONE:kr.ROTATE,TWO:kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Y){Y.addEventListener("keydown",se),this._domElementKeyEvents=Y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",se),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(vp),o.update(),a=r.NONE},this.update=(function(){let Y=new X,pe=new Kt().setFromUnitVectors(t.up,new X(0,1,0)),Ee=pe.clone().invert(),Ge=new X,Re=new Kt,ft=new X,nt=2*Math.PI;return function(At=null){let st=o.object.position;Y.copy(st).sub(o.target),Y.applyQuaternion(pe),l.setFromVector3(Y),o.autoRotate&&a===r.NONE&&R(C(At)),o.enableDamping?(l.theta+=m.theta*o.dampingFactor,l.phi+=m.phi*o.dampingFactor):(l.theta+=m.theta,l.phi+=m.phi);let Mt=o.minAzimuthAngle,Ht=o.maxAzimuthAngle;isFinite(Mt)&&isFinite(Ht)&&(Mt<-Math.PI?Mt+=nt:Mt>Math.PI&&(Mt-=nt),Ht<-Math.PI?Ht+=nt:Ht>Math.PI&&(Ht-=nt),Mt<=Ht?l.theta=Math.max(Mt,Math.min(Ht,l.theta)):l.theta=l.theta>(Mt+Ht)/2?Math.max(Mt,l.theta):Math.min(Ht,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(A,o.dampingFactor):o.target.add(A),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let to=!1;if(o.zoomToCursor&&p||o.object.isOrthographicCamera)l.radius=F(l.radius);else{let fe=l.radius;l.radius=F(l.radius*u),to=fe!=l.radius}if(Y.setFromSpherical(l),Y.applyQuaternion(Ee),st.copy(o.target).add(Y),o.object.lookAt(o.target),o.enableDamping===!0?(m.theta*=1-o.dampingFactor,m.phi*=1-o.dampingFactor,A.multiplyScalar(1-o.dampingFactor)):(m.set(0,0,0),A.set(0,0,0)),o.zoomToCursor&&p){let fe=null;if(o.object.isPerspectiveCamera){let Ze=Y.length();fe=F(Ze*u);let K=Ze-fe;o.object.position.addScaledVector(b,K),o.object.updateMatrixWorld(),to=!!K}else if(o.object.isOrthographicCamera){let Ze=new X(w.x,w.y,0);Ze.unproject(o.object);let K=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),to=K!==o.object.zoom;let j=new X(w.x,w.y,0);j.unproject(o.object),o.object.position.sub(j).add(Ze),o.object.updateMatrixWorld(),fe=Y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(fe).add(o.object.position):(qc.origin.copy(o.object.position),qc.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(qc.direction))<Jx?t.lookAt(o.target):(yp.setFromNormalAndCoplanarPoint(o.object.up,o.target),qc.intersectPlane(yp,o.target))))}else if(o.object.isOrthographicCamera){let fe=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),fe!==o.object.zoom&&(o.object.updateProjectionMatrix(),to=!0)}return u=1,p=!1,to||Ge.distanceToSquared(o.object.position)>f||8*(1-Re.dot(o.object.quaternion))>f||ft.distanceToSquared(o.target)>f?(o.dispatchEvent(vp),Ge.copy(o.object.position),Re.copy(o.object.quaternion),ft.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",De),o.domElement.removeEventListener("pointerdown",de),o.domElement.removeEventListener("pointercancel",he),o.domElement.removeEventListener("wheel",Be),o.domElement.removeEventListener("pointermove",re),o.domElement.removeEventListener("pointerup",he),o.domElement.getRootNode().removeEventListener("keydown",Te,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",se),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,f=1e-6,l=new w0,m=new w0,u=1,A=new X,c=new ke,s=new ke,d=new ke,h=new ke,g=new ke,v=new ke,I=new ke,E=new ke,x=new ke,b=new X,w=new ke,p=!1,i=[],y={},B=!1;function C(Y){return Y!==null?2*Math.PI/60*o.autoRotateSpeed*Y:2*Math.PI/60/60*o.autoRotateSpeed}function S(Y){let pe=Math.abs(Y*.01);return Math.pow(.95,o.zoomSpeed*pe)}function R(Y){m.theta-=Y}function k(Y){m.phi-=Y}let z=(function(){let Y=new X;return function(Ee,Ge){Y.setFromMatrixColumn(Ge,0),Y.multiplyScalar(-Ee),A.add(Y)}})(),M=(function(){let Y=new X;return function(Ee,Ge){o.screenSpacePanning===!0?Y.setFromMatrixColumn(Ge,1):(Y.setFromMatrixColumn(Ge,0),Y.crossVectors(o.object.up,Y)),Y.multiplyScalar(Ee),A.add(Y)}})(),T=(function(){let Y=new X;return function(Ee,Ge){let Re=o.domElement;if(o.object.isPerspectiveCamera){let ft=o.object.position;Y.copy(ft).sub(o.target);let nt=Y.length();nt*=Math.tan(o.object.fov/2*Math.PI/180),z(2*Ee*nt/Re.clientHeight,o.object.matrix),M(2*Ge*nt/Re.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(z(Ee*(o.object.right-o.object.left)/o.object.zoom/Re.clientWidth,o.object.matrix),M(Ge*(o.object.top-o.object.bottom)/o.object.zoom/Re.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function D(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function Q(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function N(Y,pe){if(!o.zoomToCursor)return;p=!0;let Ee=o.domElement.getBoundingClientRect(),Ge=Y-Ee.left,Re=pe-Ee.top,ft=Ee.width,nt=Ee.height;w.x=Ge/ft*2-1,w.y=-(Re/nt)*2+1,b.set(w.x,w.y,1).unproject(o.object).sub(o.object.position).normalize()}function F(Y){return Math.max(o.minDistance,Math.min(o.maxDistance,Y))}function _(Y){c.set(Y.clientX,Y.clientY)}function L(Y){N(Y.clientX,Y.clientX),I.set(Y.clientX,Y.clientY)}function P(Y){h.set(Y.clientX,Y.clientY)}function H(Y){s.set(Y.clientX,Y.clientY),d.subVectors(s,c).multiplyScalar(o.rotateSpeed);let pe=o.domElement;R(2*Math.PI*d.x/pe.clientHeight),k(2*Math.PI*d.y/pe.clientHeight),c.copy(s),o.update()}function G(Y){E.set(Y.clientX,Y.clientY),x.subVectors(E,I),x.y>0?D(S(x.y)):x.y<0&&Q(S(x.y)),I.copy(E),o.update()}function O(Y){g.set(Y.clientX,Y.clientY),v.subVectors(g,h).multiplyScalar(o.panSpeed),T(v.x,v.y),h.copy(g),o.update()}function U(Y){N(Y.clientX,Y.clientY),Y.deltaY<0?Q(S(Y.deltaY)):Y.deltaY>0&&D(S(Y.deltaY)),o.update()}function J(Y){let pe=!1;switch(Y.code){case o.keys.UP:Y.ctrlKey||Y.metaKey||Y.shiftKey?k(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,o.keyPanSpeed),pe=!0;break;case o.keys.BOTTOM:Y.ctrlKey||Y.metaKey||Y.shiftKey?k(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(0,-o.keyPanSpeed),pe=!0;break;case o.keys.LEFT:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(o.keyPanSpeed,0),pe=!0;break;case o.keys.RIGHT:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):T(-o.keyPanSpeed,0),pe=!0;break}pe&&(Y.preventDefault(),o.update())}function q(Y){if(i.length===1)c.set(Y.pageX,Y.pageY);else{let pe=be(Y),Ee=.5*(Y.pageX+pe.x),Ge=.5*(Y.pageY+pe.y);c.set(Ee,Ge)}}function W(Y){if(i.length===1)h.set(Y.pageX,Y.pageY);else{let pe=be(Y),Ee=.5*(Y.pageX+pe.x),Ge=.5*(Y.pageY+pe.y);h.set(Ee,Ge)}}function V(Y){let pe=be(Y),Ee=Y.pageX-pe.x,Ge=Y.pageY-pe.y,Re=Math.sqrt(Ee*Ee+Ge*Ge);I.set(0,Re)}function ee(Y){o.enableZoom&&V(Y),o.enablePan&&W(Y)}function oe(Y){o.enableZoom&&V(Y),o.enableRotate&&q(Y)}function ae(Y){if(i.length==1)s.set(Y.pageX,Y.pageY);else{let Ee=be(Y),Ge=.5*(Y.pageX+Ee.x),Re=.5*(Y.pageY+Ee.y);s.set(Ge,Re)}d.subVectors(s,c).multiplyScalar(o.rotateSpeed);let pe=o.domElement;R(2*Math.PI*d.x/pe.clientHeight),k(2*Math.PI*d.y/pe.clientHeight),c.copy(s)}function te(Y){if(i.length===1)g.set(Y.pageX,Y.pageY);else{let pe=be(Y),Ee=.5*(Y.pageX+pe.x),Ge=.5*(Y.pageY+pe.y);g.set(Ee,Ge)}v.subVectors(g,h).multiplyScalar(o.panSpeed),T(v.x,v.y),h.copy(g)}function $(Y){let pe=be(Y),Ee=Y.pageX-pe.x,Ge=Y.pageY-pe.y,Re=Math.sqrt(Ee*Ee+Ge*Ge);E.set(0,Re),x.set(0,Math.pow(E.y/I.y,o.zoomSpeed)),D(x.y),I.copy(E);let ft=(Y.pageX+pe.x)*.5,nt=(Y.pageY+pe.y)*.5;N(ft,nt)}function Z(Y){o.enableZoom&&$(Y),o.enablePan&&te(Y)}function ie(Y){o.enableZoom&&$(Y),o.enableRotate&&ae(Y)}function de(Y){o.enabled!==!1&&(i.length===0&&(o.domElement.setPointerCapture(Y.pointerId),o.domElement.addEventListener("pointermove",re),o.domElement.addEventListener("pointerup",he)),!ye(Y)&&(_e(Y),Y.pointerType==="touch"?ce(Y):Ae(Y)))}function re(Y){o.enabled!==!1&&(Y.pointerType==="touch"?ve(Y):Se(Y))}function he(Y){switch(Pe(Y),i.length){case 0:o.domElement.releasePointerCapture(Y.pointerId),o.domElement.removeEventListener("pointermove",re),o.domElement.removeEventListener("pointerup",he),o.dispatchEvent(xp),a=r.NONE;break;case 1:let pe=i[0],Ee=y[pe];ce({pointerId:pe,pageX:Ee.x,pageY:Ee.y});break}}function Ae(Y){let pe;switch(Y.button){case 0:pe=o.mouseButtons.LEFT;break;case 1:pe=o.mouseButtons.MIDDLE;break;case 2:pe=o.mouseButtons.RIGHT;break;default:pe=-1}switch(pe){case Rr.DOLLY:if(o.enableZoom===!1)return;L(Y),a=r.DOLLY;break;case Rr.ROTATE:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enablePan===!1)return;P(Y),a=r.PAN}else{if(o.enableRotate===!1)return;_(Y),a=r.ROTATE}break;case Rr.PAN:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enableRotate===!1)return;_(Y),a=r.ROTATE}else{if(o.enablePan===!1)return;P(Y),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(nf)}function Se(Y){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;H(Y);break;case r.DOLLY:if(o.enableZoom===!1)return;G(Y);break;case r.PAN:if(o.enablePan===!1)return;O(Y);break}}function Be(Y){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(Y.preventDefault(),o.dispatchEvent(nf),U(xe(Y)),o.dispatchEvent(xp))}function xe(Y){let pe=Y.deltaMode,Ee={clientX:Y.clientX,clientY:Y.clientY,deltaY:Y.deltaY};switch(pe){case 1:Ee.deltaY*=16;break;case 2:Ee.deltaY*=100;break}return Y.ctrlKey&&!B&&(Ee.deltaY*=10),Ee}function Te(Y){Y.key==="Control"&&(B=!0,o.domElement.getRootNode().addEventListener("keyup",Me,{passive:!0,capture:!0}))}function Me(Y){Y.key==="Control"&&(B=!1,o.domElement.getRootNode().removeEventListener("keyup",Me,{passive:!0,capture:!0}))}function se(Y){o.enabled===!1||o.enablePan===!1||J(Y)}function ce(Y){switch(qe(Y),i.length){case 1:switch(o.touches.ONE){case kr.ROTATE:if(o.enableRotate===!1)return;q(Y),a=r.TOUCH_ROTATE;break;case kr.PAN:if(o.enablePan===!1)return;W(Y),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case kr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;ee(Y),a=r.TOUCH_DOLLY_PAN;break;case kr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;oe(Y),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(nf)}function ve(Y){switch(qe(Y),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(Y),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;te(Y),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(Y),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;ie(Y),o.update();break;default:a=r.NONE}}function De(Y){o.enabled!==!1&&Y.preventDefault()}function _e(Y){i.push(Y.pointerId)}function Pe(Y){delete y[Y.pointerId];for(let pe=0;pe<i.length;pe++)if(i[pe]==Y.pointerId){i.splice(pe,1);return}}function ye(Y){for(let pe=0;pe<i.length;pe++)if(i[pe]==Y.pointerId)return!0;return!1}function qe(Y){let pe=y[Y.pointerId];pe===void 0&&(pe=new ke,y[Y.pointerId]=pe),pe.set(Y.pageX,Y.pageY)}function be(Y){let pe=Y.pointerId===i[0]?i[1]:i[0];return y[pe]}o.domElement.addEventListener("contextmenu",De),o.domElement.addEventListener("pointerdown",de),o.domElement.addEventListener("pointercancel",he),o.domElement.addEventListener("wheel",Be,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",Te,{passive:!0,capture:!0}),this.update()}};var Xx=18/36;function Kc(e){return 2*Math.atan(Xx/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(Kc(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var rf=-.135;function $x(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(rf+t*(-.2068-rf))*n}var wp=.122,O6={w:3840,h:1600,ax:3840*(.5-rf),ay:1600*(.5+wp)};function Ep({canvas:e}){let t=new mi(Kc(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:wp};function o(){t.setViewOffset(innerWidth,innerHeight,$x(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new X(3,4.45,120),a=new X(8,4.45,0);t.position.copy(r);let f=new Vc(t,e);f.target.copy(a),f.enableDamping=!0,f.dampingFactor=.06,f.minDistance=6,f.maxDistance=320,f.maxPolarAngle=Math.PI*.495;let l=null,m=()=>{};function u(g){l=g.FLY,m=()=>g.syncFromCamera()}function A(g,v,I,E,x,b){return t.position.set(g,v,I),t.lookAt(E,x,b),m(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function c(g){if(l.on=g==="fly",l.on)f.update(),m(),f.enabled=!1;else{let I=new X;t.getWorldDirection(I),f.target.copy(t.position).addScaledVector(I,60),t.rotation.z=0,t.fov=l.fov0,o(),f.enabled=!0,f.update()}let v=document.getElementById("c-cam");v&&v.value!==g&&(v.value=g)}function s(){f.enabled=!1,t.position.copy(r),f.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=Kc(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,m();let g=document.getElementById("c-cam");g&&(g.value="fly")}let d=1.33;function h(){s(),t.position.lerpVectors(a,r,d),f.target.copy(a)}return{camera:t,controls:f,heroFov:Kc,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:d,LOOKAT:A,setCamMode:c,restoreHero:s,restoreDefault:h,bindFly:u}}var wo=.008333333333333333,Zx=wo*wo,af=Math.exp(-.7*wo),e5=28,$s=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let f=(u,A,c)=>{let s=Math.hypot(...[0,1,2].map(d=>o[u*3+d]-o[A*3+d]));a.push({a:u,b:A,length:s,compliance:c})};for(let u=0;u<n;u++)for(let A=0;A<t;A++){let c=u*t+A;A+1<t&&f(c,c+1,1e-8),u+1<n&&f(c,c+t,1e-8),A+1<t&&u+1<n&&(f(c,c+t+1,5e-8),f(c+1,c+t,5e-8)),A+2<t&&f(c,c+2,2e-4),u+2<n&&f(c,c+2*t,2e-4)}let l=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),m=l.length;this.ends=new Int32Array(m*2),this.length=new Float64Array(m),this.alpha=new Float64Array(m),this.lambda=new Float64Array(m),this.share=new Float64Array(m),this.give=new Float64Array(m*2),l.forEach((u,A)=>{this.give[A*2]=this.inv[u.a],this.give[A*2+1]=this.inv[u.b],this.ends[A*2]=u.a*3,this.ends[A*2+1]=u.b*3,this.length[A]=u.length,this.alpha[A]=u.compliance/Zx,this.share[A]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[A])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let A=r[0],c=1/0;for(let s of r){let d=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[s*3+h]));d<c&&(c=d,A=s)}this.tetherPin[u]=A*3,this.tetherLength[u]=c*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=wo;)this.substep(n,o),this.accumulator-=wo}substep(t,n){let{x:o,previous:r,velocity:a,inv:f,rest:l,nx:m,ny:u}=this,A=f.length;r.set(o),this.time+=wo;let c=this.time*2.6,s=this.time*4.3;for(let p=0,i=0,y=0;p<A;p++,++y===m&&(y=0,i++)){let B=p*3;if(!f[p]){o[B]=l[B],o[B+1]=l[B+1],o[B+2]=l[B+2],a[B]=a[B+1]=a[B+2]=0;continue}let C=y>0?B-3:B,S=y+1<m?B+3:B,R=i>0?B-3*m:B,k=i+1<u?B+3*m:B,z=r[S]-r[C],M=r[S+1]-r[C+1],T=r[S+2]-r[C+2],D=r[k]-r[R],Q=r[k+1]-r[R+1],N=r[k+2]-r[R+2],F=M*N-T*Q,_=T*D-z*N,L=z*Q-M*D,P=Math.sqrt(F*F+_*_+L*L)||1;F/=P,_/=P,L/=P;let H=t(r[B],r[B+1],r[B+2]),G=H[0],O=H[1],U=G-a[B],J=-a[B+1],q=O-a[B+2],W=U*F+J*_+q*L,V=Math.sqrt(G*G+O*O),ee=Math.max(0,Math.min(1,(3.5-V)/1.5)),oe=1+3*ee*ee*(3-2*ee),ae=l[B]*.72+l[B+2]*.61,te=ee*Math.min(1.3,V*1.35)*(.72*Math.sin(c+ae+l[B+1]*.65)+.28*Math.sin(s+ae*1.7-l[B+1]*1.2)),$=W+te,Z=Math.max(-28,Math.min(28,1.05*oe*$*Math.abs($))),ie=(.06+.18*Math.min(10,Math.sqrt(U*U+J*J+q*q)))*(1+1.8*ee);a[B]=(a[B]+(Z*F+ie*(U-W*F))*wo)*af,a[B+1]=(a[B+1]+(Z*_+ie*(J-W*_)-9.81)*wo)*af,a[B+2]=(a[B+2]+(Z*L+ie*(q-W*L))*wo)*af,o[B]+=a[B]*wo,o[B+1]+=a[B+1]*wo,o[B+2]+=a[B+2]*wo}let{ends:d,give:h,length:g,alpha:v,lambda:I,share:E,tetherPin:x,tetherLength:b}=this,w=g.length;I.fill(0);for(let p=0;p<e5;p++){for(let i=0;i<w;i++){let y=d[i*2],B=d[i*2+1],C=o[B]-o[y],S=o[B+1]-o[y+1],R=o[B+2]-o[y+2],k=Math.sqrt(C*C+S*S+R*R)||1e-9,z=(g[i]-k-v[i]*I[i])*E[i];I[i]+=z;let M=z/k,T=h[i*2]*M,D=h[i*2+1]*M;o[y]-=T*C,o[y+1]-=T*S,o[y+2]-=T*R,o[B]+=D*C,o[B+1]+=D*S,o[B+2]+=D*R}for(let i=0;i<A;i++)if(f[i]){let y=i*3,B=x[i],C=b[i],S=o[y]-l[B],R=o[y+1]-l[B+1],k=o[y+2]-l[B+2],z=S*S+R*R+k*k;if(z>C*C){let M=C/Math.sqrt(z);o[y]=l[B]+S*M,o[y+1]=l[B+1]+R*M,o[y+2]=l[B+2]+k*M}o[y+1]<n&&(o[y+1]=n)}}for(let p=0;p<A;p++)if(f[p]){let i=p*3;a[i]=(o[i]-r[i])/wo,a[i+1]=(o[i+1]-r[i+1])/wo,a[i+2]=(o[i+2]-r[i+2])/wo}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function bp(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),t5(e)}function t5(e){return(e.parent?e.parent.matrixWorld.clone().invert():new je).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new ct().setFromObject(e)}function Bp(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[f,l,m]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(c,s,d)=>e[c+d]-e[s+d],A=[0,1,2].map(c=>{let s=(c+1)%3,d=(c+2)%3;return u(m,l,s)*u(f,l,d)-u(m,l,d)*u(f,l,s)});for(let c of[f,l,m])for(let s=0;s<3;s++)r[c+s]+=A[s]}for(let a=0;a<r.length;a+=3){let f=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=f,r[a+1]*=f,r[a+2]*=f}for(let a=0;a<e.length/3;a++){let f=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),l=n.get(f);if(!l){n.set(f,[[a]]);continue}let m=l.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);m?m.push(a):l.push([a])}for(let a of n.values())for(let f of a)f.length>1&&o.push(f.length,...f);return Int32Array.from(o)}function Ip(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,f=n+1+t[n];for(let m=n+1;m<f;m++){let u=t[m]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=l,r*=l,a*=l;for(let m=n+1;m<f;m++){let u=t[m]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function o5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),f=new Float64Array(o.length);for(let l=0;l<o.length;l++){let m=n[l];o[l]=m.id,f[l]=m.blend,r.set(m.keys,l*4),a.set(m.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:f}})}var n5=1/30;function Cp(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),f=performance.now();for(;!a.next().done;)performance.now()-f<4||(await r(),f=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,f=Float32Array.from(a.array),l=a.count;o.updateWorldMatrix(!0,!1);for(let M=0;M<l;M++)f[M*3+1]=-a.getZ(M),f[M*3+2]=a.getY(M);let m=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(m),A=new e.Vector3(u.z,0,-u.x),c=M=>.208+.12*M*M,s=new Uint8Array(l),d=Int32Array.from({length:l},(M,T)=>T),h=M=>{for(;d[M]!==M;)d[M]=d[d[M]],M=d[M];return M},g=(M,T)=>{s[M]&&s[T]&&(d[h(M)]=h(T))},v=new Map;for(let M=0;M<l;M++){M%2048||(yield);let T=f[M*3],D=f[M*3+2];if(s[M]=Math.abs(T)<.858&&D<c(T)-.012,!s[M])continue;let Q=T>.704?1:0,N=Math.round(T*1e4),F=Math.round(f[M*3+1]*1e4),_=Math.round(D*1e4),L=Math.abs(N)<5e4&&Math.abs(F)<5e4&&Math.abs(_)<5e4?(((N+5e4)*100001+(F+5e4))*100001+(_+5e4))*2+Q:`${N},${F},${_},${Q}`;v.has(L)?g(M,v.get(L)):v.set(L,M)}let I=r.index?.array||Uint32Array.from({length:l},(M,T)=>T);for(let M=0;M<I.length;M+=3)for(let T=0;T<3;T++){!T&&!(M%6144)&&(yield);let D=I[M+T],Q=I[M+(T+1)%3];f[D*3]>.704==f[Q*3]>.704&&g(D,Q)}let E=new Map;for(let M=0;M<l;M++){if(M%4096||(yield),!s[M])continue;let T=h(M);E.has(T)||E.set(T,[]),E.get(T).push(M)}let x=[...E.values()].filter(M=>M.length>150),b=.004,w=.003,p=new Map,i=new Uint8Array(l),y=(M,T,D)=>Math.abs(M)<5e4&&Math.abs(T)<5e4&&Math.abs(D)<5e4?((M+5e4)*100001+(T+5e4))*100001+(D+5e4):`${M},${T},${D}`,B=0;for(let M=0;M<x.length;M++)for(let T of x[M]){B++%1024||(yield),i[T]=1;let D=y(Math.floor(f[T*3]/b),Math.floor(f[T*3+1]/b),Math.floor(f[T*3+2]/b));p.has(D)||p.set(D,[]),p.get(D).push({id:T,garment:M})}for(let M=0;M<l;M++)if(s[M]&&!i[M]){B++%384||(yield);let T=f[M*3],D=f[M*3+1],Q=f[M*3+2],N=Math.floor(T/b),F=Math.floor(D/b),_=Math.floor(Q/b),L=-1,P=w*w;for(let H=-1;H<=1;H++)for(let G=-1;G<=1;G++)for(let O=-1;O<=1;O++)for(let U of p.get(y(N+H,F+G,_+O))||[]){let J=U.id*3,q=T-f[J],W=D-f[J+1],V=Q-f[J+2],ee=q*q+W*W+V*V;ee<P&&(P=ee,L=U.garment)}L>=0&&x[L].push(M)}yield,bp(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(l).fill(-1);x.forEach((M,T)=>{for(let D of M)C[D]=T});let S=this.line=b1(r,M=>C[M]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let R=[];for(let M of x){let T=1/0,D=-1/0,Q=1/0;for(let U of M)T=Math.min(T,f[U*3]),D=Math.max(D,f[U*3]),Q=Math.min(Q,f[U*3+2]);let N=m.getMaxScaleOnAxis(),F=(D-T)*N,_=Math.max(5,Math.ceil(F/.09)+1),L=Math.max(5,Math.ceil((c((T+D)/2)-Q)*N/.09)+1),P=[],H=new e.Vector3;for(let U=0;U<L;U++)for(let J=0;J<_;J++){let q=T+(D-T)*J/(_-1),W=U/(L-1);H.set(q,0,c(q)+(Q-c(q))*W).applyMatrix4(m),P.push(...H.toArray())}let G=new $s({nx:_,ny:L,positions:P,pins:[0,_-1]}),O=[];for(let U of M){B++%1024||(yield);let J=f[U*3],q=f[U*3+2],W=Math.max(0,Math.min(_-1.00001,(J-T)/(D-T)*(_-1))),V=Math.max(0,Math.min(L-1.00001,(c(J)-q)/(c(J)-Q)*(L-1))),ee=Math.floor(W),oe=Math.floor(V),ae=W-ee,te=V-oe,$=[oe*_+ee,oe*_+ee+1,(oe+1)*_+ee,(oe+1)*_+ee+1],Z=[(1-ae)*(1-te),ae*(1-te),(1-ae)*te,ae*te],ie=(c(J)-q)*N,de=Math.min(1,Math.max(0,(ie-.03)/.09));O.push({id:U,keys:$,weights:Z,blend:de})}this.garments.push({patch:G,binding:O,normal:A}),R.push({ids:M,w:(D-T)*N,x:(T+D)/2,at:U=>[(f[U*3]-T)*N,(c(f[U*3])-f[U*3+2])*N]})}yield;let k=v1(l,R.sort((M,T)=>M.x-T.x),r.index?.array),z=R.map(M=>{let T=Math.ceil(M.w*100)+1,D=new Float64Array(T),Q=new Uint16Array(T);for(let N of M.ids)if(k[N*4+1]<900){let _=Math.min(T-1,Math.floor(k[N*4]/100));D[_]+=k[N*4+2],Q[_]++}return N=>{let F=N*100-.5,_=Math.floor(F),L=P=>{for(let H=0;H<9;H++)for(let G of[P-H,P+H])if(G>=0&&G<T&&Q[G])return D[G]/Q[G];return 0};return L(_)+(L(_+1)-L(_))*(F-_)}});for(let M of S.strays){let T=-1,D=null,Q=.1;R.forEach((N,F)=>{let _=N.at(M),L=Math.max(-_[0],_[0]-N.w,0);(L<Q||L===Q&&T>=0&&N.w<R[T].w)&&(Q=L,T=F,D=[Math.min(N.w,Math.max(0,_[0])),Math.max(0,_[1])])}),T>=0&&(k[M*4]=D[0]*1e4,k[M*4+1]=D[1]*1e4,k[M*4+2]=z[T](D[0]),k[M*4+3]=T+2)}r.setAttribute("aCloth",new e.BufferAttribute(k,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((M,T)=>M+T.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(A){console.warn("cloth worker unavailable, solving on the main thread",A);return}let a=this.mesh.geometry,f=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(A,c)=>c);r.onmessage=A=>{let c=A.data;if(c.type==="ready"){this.affected=c.affected,this.normal.array.set(c.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(c.type==="result"){let s=new Float32Array(c.data),d=s.length,h=this.from;if(!this.to)this.from=s.slice();else if(this.alpha===1)this.from=this.to;else{let I=this.from,E=this.to,x=this.alpha;for(let b=0;b<d;b++)I[b]+=(E[b]-I[b])*x;h=E}let g=performance.now(),v=this.lastResultAt?(g-this.lastResultAt)/1e3:0;this.lastResultAt=g,this.to=s,this.alpha=0,this.blendDt=Math.max(c.dt||0,Math.min(v,.25),.001),this.buffer=h?h.buffer:null,this.inFlight=!1,this.lastMaxStretch=c.maxStretch}},r.onerror=A=>{console.warn("cloth worker failed, solving on the main thread",A.message||A),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),m=o5(this),u=[f.buffer,l.buffer];for(let A of m)u.push(A.keys.buffer,A.weights.buffer,A.blend.buffer,A.ids.buffer);r.postMessage({type:"init",rest:l,index:f,garments:m,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,n5);let f=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(f&&this.ran>8)){let[l,m]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:m,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),f)return;let l=this.from,m=this.to,u=this.alpha,A=this.position.array,c=this.normal.array,s=this.affected;for(let d=0;d<s.length;d++){let h=s[d]*3,g=d*6;A[h]=l[g]+(m[g]-l[g])*u,A[h+1]=l[g+1]+(m[g+1]-l[g+1])*u,A[h+2]=l[g+2]+(m[g+2]-l[g+2])*u;let v=l[g+3]+(m[g+3]-l[g+3])*u,I=l[g+4]+(m[g+4]-l[g+4])*u,E=l[g+5]+(m[g+5]-l[g+5])*u,x=Math.sqrt(v*v+I*I+E*E)||1;c[h]=v/x,c[h+1]=I/x,c[h+2]=E/x}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:f,binding:l}of this.garments){f.step(o,t);for(let{id:m,keys:u,weights:A,blend:c}of l)for(let s=0;s<3;s++){let d=0;for(let h=0;h<4;h++)d+=(f.x[u[h]*3+s]-f.rest[u[h]*3+s])*A[h];r[m*3+s]=this.rest[m*3+s]+d*c,a[m*3+s]=this.restNormal[m*3+s]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),Ip(this.normal.array,this.joined||=Bp(this.rest,this.mesh.geometry.index.array))}}}function Sp({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new X(.9207,.3903,0)}},a=e;function f(E,x){let b=Math.sin(E*127.1+x*311.7)*43758.5453;return b-Math.floor(b)}let l=new Float64Array(256*6).fill(NaN);function m(E,x,b){l[E]=x,l[E+1]=b,l[E+2]=f(x,b),l[E+3]=f(x+1,b),l[E+4]=f(x,b+1),l[E+5]=f(x+1,b+1)}function u(E,x){let b=((x&15)*16+(E&15))*6;return(l[b]!==E||l[b+1]!==x)&&m(b,E,x),b+2}function A(E,x){let b=Math.floor(E),w=Math.floor(x),p=E-b,i=x-w;p=p*p*(3-2*p),i=i*i*(3-2*i);let y=u(b,w),B=l[y],C=l[y+1],S=l[y+2],R=l[y+3];return(B*(1-p)+C*p)*(1-i)+(S*(1-p)+R*p)*i}let c=As.toHalfFloat;function s(){let E=0,x=0;for(;E===0;)E=Math.random();for(;x===0;)x=Math.random();return Math.sqrt(-2*Math.log(E))*Math.cos(2*Math.PI*x)}let d={x:NaN,y:NaN,z:NaN},h={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(E){let b=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*E+b*Math.sqrt(E)*s(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*E,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(E,x,b,w){return d.x=E,d.y=x,d.z=b,this.atPoint(d,w)},atPoint({x:E,y:x,z:b},w){let p=this.dir,i=E*p.x+b*p.y-this.adv,y=-E*p.y+b*p.x,B=A(i*.04,y*.1),C=A(i*.17+7.3,y*.24-3.1),S=.45+1*B+.35*(C-.5),R=.55+.45*Math.min(Math.max((x-a+.4)/5,0),1),k=this.U*S*R,z=(C-.5)*.45,M=Math.cos(z),T=Math.sin(z);return w.x=k*(p.x*M-p.y*T),w.y=k*(p.x*T+p.y*M),w}},g={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(E){this.box=E;let x=this.W*this.H;this.d=new Float32Array(x*2),this.v=new Float32Array(x*2),this.w0=new Float32Array(x);for(let b=0;b<this.H;b++)for(let w=0;w<this.W;w++)this.w0[b*this.W+w]=2*Math.PI*(1.15+.09*(A(w*.11,b*.13)-.5));this.data=new Uint16Array(x*4),this.tex=new Go(this.data,this.W,this.H,Ro,Qo),this.tex.minFilter=this.tex.magFilter=Vt,this.tex.wrapS=this.tex.wrapT=ca,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(E.min.x,E.min.z),this.uSize.value.set(E.max.x-E.min.x,E.max.z-E.min.z)},step(E){if(!this.box)return;let{W:x,H:b,d:w,v:p,w0:i,data:y}=this,B=this.uSize.value.x/x,C=this.uSize.value.y/b,S=this.uMin.value.x,R=this.uMin.value.y,k=.38,z=.7,M=.16,T=3,D=h.dir.x,Q=h.dir.y,N=h.adv,F=h.U,_=.55+.45*Math.min(Math.max((a+.4-a+.4)/5,0),1),L=NaN,P=NaN,H=0,G=0,O=0,U=0,J=NaN,q=NaN,W=0,V=0,ee=0,oe=0;for(let ae=0;ae<b;ae++){let te=R+(ae+.5)*C,$=te*Q,Z=te*D;for(let ie=0;ie<x;ie++){let de=ae*x+ie,re=de*2,he=S+(ie+.5)*B,Ae=he*D+$-N,Se=-he*Q+Z,Be=Ae*.04,xe=Se*.1,Te=Math.floor(Be),Me=Math.floor(xe);if(Be-=Te,xe-=Me,Be=Be*Be*(3-2*Be),xe=xe*xe*(3-2*xe),Te!==L||Me!==P){L=Te,P=Me;let st=u(Te,Me);H=l[st],G=l[st+1],O=l[st+2],U=l[st+3]}let se=(H*(1-Be)+G*Be)*(1-xe)+(O*(1-Be)+U*Be)*xe;if(Be=Ae*.17+7.3,xe=Se*.24-3.1,Te=Math.floor(Be),Me=Math.floor(xe),Be-=Te,xe-=Me,Be=Be*Be*(3-2*Be),xe=xe*xe*(3-2*xe),Te!==J||Me!==q){J=Te,q=Me;let st=u(Te,Me);W=l[st],V=l[st+1],ee=l[st+2],oe=l[st+3]}let ce=(W*(1-Be)+V*Be)*(1-xe)+(ee*(1-Be)+oe*Be)*xe,ve=F*(.45+1*se+.35*(ce-.5))*_,De=(ce-.5)*.45,_e=Math.cos(De),Pe=Math.sin(De),ye=ve*(D*_e-Q*Pe),qe=ve*(D*Pe+Q*_e),be=Math.sqrt(ye*ye+qe*qe),Le=i[de],Y=ie>0?re-2:re,pe=ie<x-1?re+2:re,Ee=ae>0?re-2*x:re,Ge=ae<b-1?re+2*x:re,Re=w[Y]+w[pe]+w[Ee]+w[Ge]-4*w[re],ft=w[Y+1]+w[pe+1]+w[Ee+1]+w[Ge+1]-4*w[re+1],nt=z*be*ye-Le*Le*w[re]-2*k*Le*p[re]+T*Re,It=z*be*qe-Le*Le*w[re+1]-2*k*Le*p[re+1]+T*ft;p[re]+=nt*E,p[re+1]+=It*E,w[re]+=p[re]*E,w[re+1]+=p[re+1]*E;let At=Math.sqrt(w[re]*w[re]+w[re+1]*w[re+1]);At>M&&(w[re]*=M/At,w[re+1]*=M/At),y[de*4]=c(w[re]),y[de*4+1]=c(w[re+1]),y[de*4+2]=c(be)}}this.tex.needsUpdate=!0}},v=new ke,I=Cp(Ve,(E,x,b)=>(h.at(E,x,b,v),[v.x,v.y]),n?null:{url:t,dir:h.dir.toArray(),top:a,state:()=>[h.U,h.adv]});return{WIND:r,Wind:h,Grass:g,Cloth:I}}function Mp({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,f=0,l=0,m=0,u="loading",A=d=>{if(!Number.isFinite(d))return;f=Math.max(f,Math.min(1,d));let h=f===1?100:Math.min(99,Math.round(f*100));h!==a&&(a=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),r&&(r.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},c=d=>{Number.isFinite(d)&&(l=Math.max(l,d),A(l))},s=d=>{clearInterval(m),m=setInterval(()=>{if(f>=d-5e-4){clearInterval(m);return}A(Math.max(l,f+(d-f)*.08))},120)};return A(.02),e(d=>{if(d.type==="progress"&&d.total)c(.02+.43*Math.min(1,d.loaded/d.total));else if(d.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[d.stage];h&&typeof d.frac=="number"?(clearInterval(m),c(h[0]+(h[1]-h[0])*Math.min(1,d.frac))):h&&(c(h[0]),s(d.stage==="warming"?.855:h[1]))}else d.type==="ready"&&(clearInterval(m),c(1))}),addEventListener("message",d=>{d.origin!==location.origin||d.source!==window.parent||!d.data||u==="done"||d.data.isola==="progress"&&typeof d.data.f=="number"&&c(Math.min(.99,d.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(m),t())},get state(){return u}}}var r5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Qp=e=>Math.atan2(Math.sin(e),Math.cos(e)),Rp=1.9;function kp({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:f,enabled:l}){let m={eye:.62,yawOff:null,pitch:.035},u=()=>{if(m.yawOff!==null)return m.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},A=null,c=[],s="free",d=null,h=new MA,g=new ke,v=new X;function I(_){_.updateWorldMatrix(!0,!1);let L=_.geometry;L.boundingBox||L.computeBoundingBox();let P=L.boundingBox.clone(),H=L.attributes.position,G=-1/0,O=new X,U=(P.max.x-P.min.x)*.2,J=(P.min.z+P.max.z)/2;if(H&&H.array)for(let ee=0;ee<H.count;ee++)O.fromBufferAttribute(H,ee),Math.abs(O.x)<U&&O.z>J&&O.y>G&&(G=O.y);Number.isFinite(G)||(G=P.min.y+(P.max.y-P.min.y)*.4);let q=_.matrixWorld.clone(),W=new X(0,G,J+(P.max.z-J)*.15).applyMatrix4(q),V=new X().setFromMatrixColumn(q,2);V.y=0,V.normalize(),A={mat:q,inv:q.clone().invert(),bb:P,seat:W,fwd:V}}function E(_,L=0){_.updateWorldMatrix(!0,!1);let P=_.geometry;P.boundingBox||P.computeBoundingBox();let H=P.boundingBox.clone();L&&H.expandByScalar(-L),c.push({inv:_.matrixWorld.clone().invert(),bb:H})}let x=new X,b=new X,w=new ct,p=new hi,i=new X;function y(_,L,P,H,G){if(x.copy(P.origin).applyMatrix4(_),b.copy(P.direction).transformDirection(_),w.copy(L),H){let O=new X().setFromMatrixColumn(G,0).length(),U=new X().setFromMatrixColumn(G,1).length(),J=new X().setFromMatrixColumn(G,2).length();w.min.x-=H/O,w.max.x+=H/O,w.min.y-=H/U,w.max.y+=H/U,w.min.z-=H/J,w.max.z+=H/J}return p.set(x,b),p.intersectBox(w,i)?i.applyMatrix4(_.clone().invert()).distanceTo(P.origin):1/0}function B(_,L,P){if(!A||!l())return!1;let H=t.getBoundingClientRect();g.set((_-H.left)/H.width*2-1,-((L-H.top)/H.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(g,e);let G=h.ray,O=A.seat.distanceTo(G.origin),U=H.height/2/Math.tan(e.fov*Math.PI/360),J=Math.max(.05,(P?14:4)*O/U),q=y(A.inv,A.bb,G,J,A.mat);if(!Number.isFinite(q))return!1;for(let W of c)if(y(W.inv,W.bb,G,0,null)<q-.3)return!1;if(a()){let W=a(),V=G.origin.x-W.x,ee=G.origin.z-W.z,oe=G.direction.x,ae=G.direction.z,te=oe*oe+ae*ae,$=2*(V*oe+ee*ae),Z=V*V+ee*ee-.6*.6,ie=$*$-4*te*Z;if(te>1e-9&&ie>0){let de=(-$-Math.sqrt(ie))/(2*te);if(de>0&&de<q-.3&&G.origin.y+G.direction.y*de<W.top)return!1}}return!0}function C(){return{pos:A.seat.clone().add(v.set(0,m.eye,0)),yaw:Qp(Math.atan2(-A.fwd.x,-A.fwd.z)+u()),pitch:m.pitch}}function S(){let _=v.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),L=A.seat.clone().applyMatrix4(A.inv),P=_.clone().transformDirection(A.inv),H=new X;A.mat.decompose(new X,new Kt,H);let G=1/0;for(let J of["x","z"])Math.abs(P[J])>1e-6&&(G=Math.min(G,((P[J]>0?A.bb.max[J]+Rp/H[J]:A.bb.min[J]-Rp/H[J])-L[J])/P[J]));let O=L.addScaledVector(P,G).applyMatrix4(A.mat).addScaledVector(_,.35),U=a();if(U){let J=O.x-U.x,q=O.z-U.z,W=Math.hypot(J,q);if(W<U.r+.2){let V=(U.r+.2)/Math.max(W,.001);O.x=U.x+J*V,O.z=U.z+q*V}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function R(_,L,P){d={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:L,next:P,lift:P==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function k(_){if(!A||s==="in"||s==="seated")return;let L=C(),P=e.position.distanceTo(L.pos);s="in",f(!0),R(L,_?0:Math.min(4.2,1.5+P/45),"seated"),_&&M(0)}function z(){s!=="seated"&&s!=="in"||(s="out",f(!1),R(S(),1,"free"))}function M(_){if(s!=="free"){if((s==="seated"||s==="in")&&o()&&z(),n.vel.set(0,0,0),d){d.t+=_;let L=d.T>0?r5(d.t/d.T):1,P=d.from,H=d.to;e.position.lerpVectors(P.pos,H.pos,L),e.position.y+=d.lift*Math.sin(Math.PI*L),n.yaw=P.yaw+Qp(H.yaw-P.yaw)*L,n.pitch=P.pitch+(H.pitch-P.pitch)*L,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),L>=1&&(s=d.next,d=null);return}s==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let T=null,D=0,Q=0,N=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(T={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let L=T;if(T=null,!L||_.pointerId!==L.id)return;let P=_.pointerType!=="mouse",H=P?12:6;Math.hypot(_.clientX-L.x,_.clientY-L.y)>H||performance.now()-L.t>600||s==="free"&&B(_.clientX,_.clientY,P)&&k(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){N&&F(!1);return}let L=_.clientX,P=_.clientY,H=()=>{D=performance.now(),F(s==="free"&&B(L,P,!1))};clearTimeout(Q),performance.now()-D>60?H():Q=setTimeout(H,60)}),t.addEventListener("pointerleave",()=>F(!1));function F(_){_!==N&&(N=_,document.body.classList.toggle("over-bench",_))}return{addBench:I,addOccluder:E,tick:M,sit:k,stand:z,holds:()=>s!=="free",release(){s!=="free"&&(s="free",d=null,f(!1))},get state(){return s},get info(){return A&&{seat:A.seat.toArray(),fwd:A.fwd.toArray(),ground:r(A.seat.x,A.seat.z)}},LOOK:m}}function Tp(e,t){let n=e.matrixWorld.clone().invert(),o=new je,r=Mi(n),a=new no,f=new ct,l=new X,m=new X,u=[],A=new WeakMap;function c(v){if(!v.isPerspectiveCamera||v.isArrayCamera||!e.visible)return 0;v.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,v.matrixWorld),l.setFromMatrixPosition(o);let I=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!I||l.y<.2||l.y>3.2)return 0;let E=t.z[I>0?1:0];if(Math.abs(l.z-E)>5)return 0;o.multiply(v.projectionMatrixInverse);for(let x=0;x<4;x++)if(m.set(x&1?1:-1,x&2?1:-1,-1).applyMatrix4(o),(m.z-E)*I<.1||(m.sub(l),m.z*I>=0)||(m.multiplyScalar((E-.4*I-l.z)/m.z).add(l),!(m.x>t.x[0]+.6&&m.x<t.x[1]-.6&&m.y>-.35&&m.y<3.3)))return 0;return I}function s(v){v?.visible&&(v.visible=!1,u.push(v))}function d(v,I){if(!v.visible||v.castShadow||!v.geometry.boundingBox)return;let E=A.get(v);E||(v.updateWorldMatrix(!0,!1),E=v.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,v.matrixWorld)),A.set(v,E)),(I>0?E.max.z<t.z[1]-1.5:E.min.z>t.z[0]+1.5)&&s(v)}function h(v,I,E,x,b){let w=c(v);if(w){if(s(I),b){o.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let p=t.z[w>0?1:0],i=(y,B)=>{!y.visible||!y.geometry.boundingBox||(f.copy(r.local(y,B)),w>0?f.min.z=Math.max(f.min.z,p-.45):f.max.z=Math.min(f.max.z,p+.45),(f.isEmpty()||!a.intersectsBox(f))&&r.omit(y))};for(let{mesh:y,drift:B}of b)i(y,B);for(let y of E)i(y.mesh,1.05);for(let y of x)for(let B of y.meshes)i(B,1.05);return}for(let p of E)d(p.mesh,w);for(let p of x)for(let i of p.meshes)d(i,w)}}function g(){for(r.end();u.length;)u.pop().visible=!0}return{covered:c,begin:h,end:g}}var a5="6.0.21",s5="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function Dp(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var Hp=typeof window>"u";function i5(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var nr=(()=>{if(Hp)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),f=i5(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:f}})(),zp=34962;function c5(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",f=nr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(nr?.iOSVersion!==void 0&&nr.iOSVersion>=14)){let l=u5(e);if(l==="80162181255")f=f.filter(([,,m])=>m>=14);else{let m=f.filter(([,u])=>u===l);m.length&&(f=m)}}return f=A5(f,nr?.iOSVersion,!!nr?.isIpad),f.map(([l])=>`apple ${l} gpu`)}var l5=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function f5(e,t){let n=l5.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function A5(e,t,n){if(!t)return e;let o=f5(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function u5(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(zp,r),e.bufferData(zp,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let f=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,f),e.deleteProgram(o),e.deleteBuffer(r),f.join("")}function d5(e,t,n){return t==="apple gpu"?c5(e,t,n):[t]}function Zs(e){"@babel/helpers - typeof";return Zs=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Zs(e)}function h5(e,t){if(Zs(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Zs(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function m5(e){var t=h5(e,"string");return Zs(t)=="symbol"?t:t+""}function p5(e,t,n){return(t=m5(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var _p=class extends Error{constructor(...e){super(...e),p5(this,"name","OutdatedBenchmarksError")}};function g5(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var sf=[],Lp=[];function v5(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let f,l=0,m,u,A=0,c=0;for(;A<o;)Lp[A]=e.charCodeAt(a+A),sf[A]=++A;for(;c<r;)for(f=t.charCodeAt(a+c),m=c++,l=c,A=0;A<o;A++)u=f===Lp[A]?m:m+1,m=sf[A],l=sf[A]=m>l?u>l?l+1:u:u>m?m+1:u;return l}function x5(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function y5(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function w5(e){return e!=null}var Np=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${a5}/dist/benchmarks`}={})=>{let f={},l=!1;if(Hp)return{tier:0,type:"SSR"};let{isIpad:m=!!nr?.isIpad,isMobile:u=!!nr?.isMobile,screenSize:A=window.screen,loadBenchmarks:c=async p=>{let[i,...y]=await fetch(`${a}/${p}`).then(B=>B.json());if(parseInt(i.split(".")[0],10)<4)throw new _p("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:s}=n,d=p=>{let i=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of i)if(p.includes(y))return y};async function h(p){let i=d(p);if(!i)return;let y=`${u?"m":"d"}-${i}${m?"-ipad":""}.json`,B=f[y]=f[y]??c(y),C;try{C=await B}catch(P){if(P instanceof _p)throw P;l=!0;return}let S=g5(p),R=C.filter(([,P])=>P===S);R.length||(R=C.filter(([P])=>P.includes(p)));let k=R.length;if(k===0)return;let z=x5(p),[M,,,,T]=k>1?R.map(P=>[P,v5(z,P[2])]).sort(([,P],[,H])=>P-H)[0][0]:R[0],D=Number.MAX_VALUE,Q,{devicePixelRatio:N}=window,F=A.width*N*A.height*N;for(let P of T){let[H,G]=P,O=H*G,U=Math.abs(F-O);U<D&&(D=U,Q=P)}if(!Q)return;let[,,_,L]=Q;return[D,_,M,L]}let g=(p,i,y,B,C)=>({device:C,fps:B,gpu:y,isMobile:u,tier:p,type:i}),v,I="";if(s)s=Dp(s),v=[s];else{let p=o||y5(nr?.isSafari12,r);if(!p)return g(0,"WEBGL_UNSUPPORTED");let i=nr?.isFirefox?null:p.getExtension("WEBGL_debug_renderer_info");if(s=i?p.getParameter(i.UNMASKED_RENDERER_WEBGL):p.getParameter(p.RENDERER),!s)return g(1,"FALLBACK");I=s,s=Dp(s),v=d5(p,s,u)}if(!u&&s==="apple gpu")return g(Fp(60,t),"BENCHMARK","apple m-series",60);let E=(await Promise.all(v.map(h))).filter(w5).sort(([p=Number.MAX_VALUE,i],[y=Number.MAX_VALUE,B])=>p===y?i-B:p-y);if(!E.length){let p=s.replace(/,/g,""),i=s5.find(y=>p.includes(y));return i?g(0,"BLOCKLISTED",i):l?g(1,"BENCHMARK_FETCH_FAILED",`${s} (${I})`):g(1,"FALLBACK",`${s} (${I})`)}let[,x,b,w]=E[0];return x===-1?g(0,"BLOCKLISTED",b,x,w):g(Fp(x,u?e:t),"BENCHMARK",b,x,w)};function Fp(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var cf=5e4,Pp=e=>e.isInterleavedBufferAttribute?e.data:e,lf=e=>{let t=e.getWorldScale(new X);return Math.max(t.x,t.y,t.z)||1};function Gp(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(Pp(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(Pp(a)))&&o.push(r)}),o}function Wp(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:f=[],keep:l=new Set}){return new Promise((m,u)=>{let A;try{A=new Worker(n,{type:"module"})}catch(v){u(v);return}let c=[],s=performance.now(),d=0,h=(v,I,E,x)=>{let b=v.geometry,w=b.index,p=b.attributes.position;if(!w||!w.array||!p||b.groups.length)return;let i=p.count,y=new Float32Array(i*3);for(let C=0;C<i;C++)y[C*3]=p.getX(C),y[C*3+1]=p.getY(C),y[C*3+2]=p.getZ(C);let B=new Uint32Array(w.array);c.push({id:d,o:v,level:I,before:B.length/3,n:i}),A.postMessage({id:d++,index:B,positions:y,target:Math.max(3,Math.floor(B.length*E/3)*3),error:x/lf(v),lock:I==="near"},[B.buffer,y.buffer])};for(let v of e)h(v,"near",v.userData.lightenRatio||o,v.userData.lightenError||r),a&&h(v,"far",a.ratio,a.error);if(a)for(let v of f)h(v,"far",a.ratio,a.error);if(!c.length){A.terminate(),m([]);return}let g=new Map;A.onerror=v=>{A.terminate(),u(v.error||new Error(v.message))},A.onmessage=({data:{id:v,index:I}})=>{if(g.set(v,I),g.size<c.length)return;A.terminate();for(let b of t)b.geometry.dispose();let E=new Map;for(let b of c){let w=g.get(b.id),p=new we(b.n<=65536?new Uint16Array(w):w,1),i=b.o.userData.lod||(b.o.userData.lod={near:b.o.geometry.index,far:null,on:"near"});b.level==="near"?(b.o.geometry.setIndex(p),i.near=p):i.far=p;let y=E.get(b.o)||E.set(b.o,[b.o.name,b.before,b.before,b.before]).get(b.o);y[b.level==="near"?2:3]=w.length/3}for(let b of t)l.has(b.geometry)||ga(b,new Set);let x=[...E.values()];x.forEach(b=>b.push(Math.round(performance.now()-s))),m(x)}})}function Op(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:lf(t)}})}function Up(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,f)=>{let l;try{l=new Worker(t,{type:"module"})}catch(s){f(s);return}let m=performance.now(),u=new Map,A=[];for(let s of e)if(s.before=s.index.length/3,A.push({j:s,ratio:n,error:o}),r)for(let d of r.errors)A.push({j:s,ratio:0,error:d,fine:!0});let c=A.length;if(!c){l.terminate(),a([]);return}l.onerror=s=>{l.terminate(),f(s.error||new Error(s.message))},l.onmessage=({data:{id:s,index:d}})=>{let{j:h,error:g,fine:v}=A[s],I=new we(h.n<=65536?new Uint16Array(d):d,1),E=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),x=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(v?((E.fine||={})[g]=d.length/3,d.length<x.near.count/2&&((x.fine||=[]).push({error:g,index:I}),x.fine.sort((b,w)=>b.error-w.error))):(x.far=I,E[2]=d.length/3),--c===0){if(l.terminate(),r)for(let{o:w}of e){let{near:p,fine:i}=w.userData.lod;i&&b5(w,r.moving.includes(w)?i.at(-1).index:p)}let b=[...u.values()];b.forEach(w=>w.push(Math.round(performance.now()-m))),a(b)}},A.forEach(({j:s,ratio:d,error:h},g)=>{let v=A[g+1]?.j!==s,I=v?s.index:s.index.slice(),E=v?s.positions:s.positions.slice();l.postMessage({id:g,index:I,positions:E,target:Math.max(3,Math.floor(s.before*d)*3),error:h/s.scale,lock:!1},[I.buffer,E.buffer]),v&&(s.index=s.positions=null)})})}var E5=e=>{let t=e.getWorldScale(new X),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function ff(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let f=new Float32Array(o*a.itemSize);for(let l=0,m=0;l<o;l++)for(let u=0;u<a.itemSize;u++)f[m++]=a.getComponent(l,u);return f};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:lf(t),stretch:E5(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function Af(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let f=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||f.isInstancedBufferGeometry||Array.isArray(a.material)||!f.index||(a.userData.lod?.near||f.index).count<t*3||f.groups.length||f.morphAttributes.position||f.drawRange.start||f.drawRange.count!==1/0||a.onBeforeRender!==ua.prototype.onBeforeRender||o.get(f)>1||f.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(f.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===fa)||n(a)||r.push(a)}),r}function qp(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let f;try{f=new Worker(t,{type:"module"})}catch(c){a(c);return}let l=[],m=performance.now(),u=0,A=()=>{let{o:c,index:s,positions:d,attributes:h,scale:g,stretch:v}=e[u];f.postMessage({mesh:{index:s,positions:d,attributes:h,scale:g,stretch:v,errors:n,keep:c.userData.keepThin??.5}})};f.onerror=c=>{f.terminate(),a(c.error||new Error(c.message))},f.onmessage=({data:c})=>{let s=e[u],d=s.o.userData.lod||={near:s.o.geometry.index,far:null,on:"near"},h=d.near.count,g=[s.o.name,s.index.length/3,h/3];c.forEach((v,I)=>{v.length>h/1.5||(h=v.length,g.push(h/3),(d.fine||=[]).push({error:n[I],index:new we(s.n<=65536?new Uint16Array(v):v,1)}))}),l.push(g),o(s),s.index=s.positions=s.attributes=null,++u<e.length?A():(f.terminate(),l.ms=Math.round(performance.now()-m),r(l))},A()})}function b5(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function Xr({at:e=80,back:t=65}){let n=[],o=new X,r=new X;function a(s){s.geometry.boundingSphere||s.geometry.computeBoundingSphere(),n.push(s)}let f=!1;function l(s){f=!1;for(let d of n){let h=d.userData.lod;if(!h||!h.far)continue;o.copy(d.geometry.boundingSphere.center).applyMatrix4(d.matrixWorld),d.getWorldScale(r);let g=o.distanceTo(s.position)-d.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);h.on==="near"&&g>e?(d.geometry.setIndex(h.far),h.on="far",f=!0):h.on==="far"&&g<t&&(d.geometry.setIndex(h.near),h.on="near",f=!0)}}function m(s){return l(s),f}function u(){for(let s of n){let d=s.userData.lod;d&&d.far&&d.on==="near"&&s.geometry.setIndex(d.far)}}function A(){for(let s of n){let d=s.userData.lod;if(d&&d.far&&d.on==="near"){let h=d.drawn||d.near;s.geometry.index!==h&&s.geometry.setIndex(h)}}}function c(s,d,h=1/3){for(let g of n){let v=g.userData.lod;if(!v.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let I=o.distanceTo(s.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),E=v.on==="far"?v.far:v.near;for(let{error:x,index:b}of v.fine)b.count<E.count&&I>(v.drawn===b?.9:1)*x*d/h&&(E=b);v.drawn=E,g.geometry.index!==E&&g.geometry.setIndex(E)}}return{add:a,update:m,meshes:n,mirror:u,main:A,eye:c}}var lr=typeof WebAssembly=="object"&&E0.supported,ln=lr?E0:To;lr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var jo="v762",Sf="v399",r2,B5=new Promise(e=>{r2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var a2=Promise.resolve(Xd).then(k1),Xe=new URLSearchParams(location.search),Qr=matchMedia("(hover: none) and (pointer: coarse)").matches,dt={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0};window.KNOBS=dt;dt.slim=HA;var Ne=(()=>{try{return new mA({powerPreference:Qr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw er("This browser could not start WebGL 2 for the island."),e}})();Ne.debug.checkShaderErrors=ht;var{WORLD_URL:s2,GLB_URL:i2,GLB_ABS:pf,GLB_BYTES:Yp,MEADOW_URL:I5,MEADOW_ABS:c2,MEADOW_SOURCE:Mf,MEADOW_REST_URL:C5,MEADOW_REST_ABS:l2}=o1(Xe,ht,Qr&&lr);window.WORLD_URL=s2;Qr&&tf(Ne,4);kA(Ne,{size:Qr?512:1024});var f0=Mp({onReport:Zd,onEnd:()=>{fn.readyAt||(fn.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),xc?1800:300)}}),S5=performance.now(),f2=(async()=>{let e=xc?await eh(pf,jo,Yp):null;return Ri({url:i2,abs:pf,blob:e,size:Yp,cache:!s2&&!ht&&!e?"background":!1},(t,n)=>Xt({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),er("The island could not load."),null));Zh(Ne);Ne.shadowMap.enabled=!0;Ne.shadowMap.type=Wf;var ir=!Qr&&!Xe.get("tier")&&!Xe.has("capture")?await Np({glContext:Ne.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,Qf=!!(ir&&ir.type==="BENCHMARK"&&ir.tier<=1),M5=Qf||!lr;lr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");ir&&console.info(`gpu: ${ir.gpu||"?"} rank ${ir.tier} (${ir.type})${ir.fps?" (~"+ir.fps+" fps in the table)":""}${Qf?" - the light tier":""}`);var A2=!1,un=op({renderer:Ne,q:Xe,touchFirst:Qr,dev:ht,knobs:dt,mirrorTarget:()=>zn&&zn.getRenderTarget(),onDprChange:()=>{A2&&Po.resize()},light:M5,hooks:{samples:e=>{let t=Po.samples;return Po.setSamples(e),t},kuwHalf:e=>{let t=Po.kuwaharaHalf;return Po.setKuwaharaHalf(e),t},bladeNear:e=>{let t=c0.value;return c0.value=e,I0({near:e,far:Lf.value,from:ci.value.x,to:ci.value.y,feet:Ff.value}),t}}}),He=un.memory,fn=un.TIER;He&&tf(Ne,4);window.TIER=fn;window.applyDpr=un.applyDpr;Object.assign(Ne.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ne.setDrawingBufferSize(innerWidth,innerHeight,un.fitDpr(un.dpr));addEventListener("resize",un.requestResize);Ne.toneMapping=jf;Ne.outputColorSpace=lo;document.getElementById("app").appendChild(Ne.domElement);var Ue=new da;Xe.has("noorder")||Ph(Ve,Ne,Ue);var gf=null,So=Lh(),u2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ri?.from(e.position)?ri:null},Q5=Ch(Ue,Zo,dt,u2,()=>yf,So,e=>dt.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>gf?.from(e.position)?gf:null);Ue.background=new lt("#8b95ab");Ue.fog=new pA("#98a0b2",900,3400);var d2={value:null},A0={value:new X(.84,.242,.485).normalize()},Rf={value:1},na=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+jo)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(m,u)=>{let A=new Int16Array(t,u,m.count),c=new Float32Array(m.count);for(let s=0;s<m.count;s++)c[s]=A[s]/r.scale;return{N:m.N,x0:m.x0,z0:m.z0,cw:m.cw,ch:m.ch,h:c}},f=4+o,l=f+r.island.count*2;return{island:a(r.island,f),ground:a(r.ground,l),profile:r.profile}}).catch(e=>{throw er("The island could not load."),e});gf=Oh(na.island);var as={...na.profile,originalGround:na.ground},uo=ld?dd(na.island,.02,{trunk:On}):null,h2=as.offsets[me.nodes.house],Oe={state:"idle",pending:!1,door:null,load:()=>{}},ao={value:1};for(let e of Object.values(vc.views))for(let t of["eye","target"])e[t][1]+=h2;var oa=[],u0={value:new ds().load("./interior-warm.webp?v="+Sf)};He&&(u0.value.userData.halved=!0);oa.push(u0.value);u0.value.colorSpace=lo;var d0=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,R5=!He&&(!d0||ht||Xe.has("capture")),cr=L1({scene:Ue,build:Sf,phone:He&&!(ht&&Xe.get("phonesky")==="0"),visibleSun:A0,visibleSunOn:Rf,billow:R5,still:d0,halve:e=>{He?Qi(e,1024):ht&&Xe.get("sky")==="half"&&Qi(e,1024)}});oa.push(cr.panoTex);cr.billowTex&&oa.push(cr.billowTex);d2.value=cr.panoTex;window.SKY=cr;var m2=Ep({canvas:Ne.domElement}),{camera:ze,controls:kf,heroFov:p2,HORIZON:k5,applyHorizon:g2,LOOKAT:Tf,setCamMode:v2,restoreHero:Df,restoreDefault:x2}=m2,zf=e=>(...t)=>(ra.release(),e(...t));window.LOOKAT=zf(Tf);window.restoreHero=zf(Df);window.restoreDefault=zf(x2);var{COLLIDE:Dn,groundY:so,registerBox:jp,registerLine:T5,buildGroundGrid:D5,collideCamera:y2}=ep({camera:ze,grid:na.island}),s0=um({groundY:so});window.COLLIDE=Dn;window.groundY=so;var An=tp({camera:ze,controls:kf,groundY:so,locked:()=>Oe.pending,canvas:Ne.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{ra.holds()||y2(e)},fov0:p2(innerWidth/innerHeight),touchFirst:Qr,onHeroKey:()=>{ra.release(),Df()}});m2.bindFly(An);var{FLY:dn,MOVE:vf,fly:w2,walk:E2}=An;await new Promise(e=>setTimeout(e,0));var es=ru({scene:Ue,camera:ze,groundY:so,still:d0,lightTier:He,wind:()=>io.gust.value});window.LIFE=es;await new Promise(e=>setTimeout(e,0));var i0=iu({scene:Ue,camera:ze,groundY:so,obstacles:Dn,still:d0,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!Zt?.busy&&f0.state==="done"});window.SONGBIRD=i0;window.MOVE=vf;var ra=kp({camera:ze,canvas:Ne.domElement,FLY:dn,groundY:so,trunk:()=>Dn.trunk,moving:()=>An.KEYS.w||An.KEYS.a||An.KEYS.s||An.KEYS.d||!!(vf.f||vf.r),enabled:()=>f0.state==="done"&&dn.on&&!Oe.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=f0,window.SEAT=ra);var Za=[],ni=[],No=[],xf,yf=[],ri=null,Yc=null,Sr=Xr({at:38,back:32}),t0=Xr({at:54,back:51}),wf=Xr(He?{at:45,back:40}:{at:90,back:80}),Rn=He&&lr&&!Xe.has("fulldetail")?[]:null,ei=He&&lr&&!Xe.has("fulldetail"),ea=!He&&lr&&!(ht&&Xe.get("mirrorlod")==="0")?[]:null,z5=[.003,.01],Ef=ea?Xr({at:1/0,back:-1/0}):null,_f=He&&!Xe.has("fullmeadow"),Tn=[],zn=null,ai=null,b2=Ki(2.45,as),{WIND:io,Wind:ii,Grass:ho,Cloth:vt}=Sp({islandTop:b2,clothWorkerUrl:new URL("./cloth-worker.js?v="+jo,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:He?[96,48]:[160,80]}),{Tree:eo,TREE_VOLUME:jc,LEAF_CUTOUT:Jp,BARK_DECL:_5,BARK_GIRTH:L5,bleedLeafAtlas:F5}=hp({wind:()=>ii,collide:Dn}),H5=fetch("./crown.bin?v="+jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),N5=fetch("./tree-foot.bin?v="+jo).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null),P5={value:new lt(.269,.1863,.1262)},Xp=null,rr=null,ss=jh(He?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),Lf={value:He?.06:.25},ci={value:new ke(He?6:5,He?60:38)},c0={value:He?.24:1},B2={value:He?2.04:1e3},Ff={value:He?.3:0};I0({near:c0.value,far:Lf.value,from:ci.value.x,to:ci.value.y,feet:Ff.value});var o0=He?Jh({near:.6,far:.3,from:40,to:90}):null,ar=He?Xr({at:80,back:65}):null,n0=He?Xr({at:1/0,back:-1/0}):null,ti=null;window.CROWN=rr;var Mr={level:{value:.02}};hh(a2,Mr.level);var Jc=new ct,Ft=A0,Bt={map:{value:null},matrix:{value:new je},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:He&&!Xe.has("fulldetail")&&!(ht&&Xe.get("shlite")==="0")?1:0}},I2={value:0},l0={value:1},Hf={value:He?.35:.25},li={c:{value:new X},h:{value:new X(1,1,1)}},Nf=Am(Ne,li,{pairs:He?7:10,reach:He?4.2:5.4,points:He,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(zt.on=!1);var ts=null;ht&&(window.SWARD_AT=Nf);var cn={c:{value:new wt(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new wt(0,0,1,0)},hh:{value:new ke(0,0)}};function G5(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,f=r*n[0]+a*n[1],l=r*o[0]+a*o[1],m=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/m)),A=(x,b,w)=>{let p=Math.min(1,Math.max(0,(w-x)/(b-x)));return p*p*(3-2*p)},c=f/6.87,s=l/4.63,d=x=>Math.min(1.2,Math.max(-1.2,x)),h=-.16*(1-c*c)*A(.45,1,u)+.045*Math.sin(c*5.1+1.3)*A(.4,.62,u),g=.055*u*(.6+.4*Math.sin(c*2.3+.7))*d(s),v=.04*u*(.6+.4*Math.sin(s*2.9+2.1))*d(c),I=o[0]*g+n[0]*v+.018*Math.sin(e.y*1.7+f*.9)*u,E=o[1]*g+n[1]*v+.018*Math.sin(e.y*1.3+l*1.1)*u;return new X(I,h,E)}var W5={value:br.points.slice(0,-1).map((e,t)=>new wt(...e,...br.points[t+1]))},O5=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${Ds}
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
  const float ISLAND_TOP = ${b2.toFixed(2)};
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
`,$p=`varying float vBladeSide, vBladeNear, vBladeAlong, vGust; varying vec3 vBladeW;
`,U5=`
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
  #endif`,q5="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function $r(e,t,n=!1,o=[1,1,1],r=!1,a=!1,f=!1,l=null){let[m,u,A]=o.map(c=>c.toFixed(4));e.onBeforeCompile=c=>{(t==="blade"||t==="tree")&&(c.uniforms.uGardenBrush=po()),c.uniforms.uWt=io.t,t==="blade"&&(c.uniforms.uWindMean=io.spd,c.uniforms.uGustDir=io.gust,c.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+c.vertexShader),t==="tree"&&l&&Object.assign(c.uniforms,l),c.uniforms.uMirror=I2,c.uniforms.uLod=l0,c.uniforms.uLodFar=Lf,c.uniforms.uLodNear=c0,c.uniforms.uLodFeet=Ff,c.uniforms.uLodRamp=ci,c.uniforms.uWidenMax=B2,c.uniforms.uMirrorKeep=Hf,c.uniforms.uMirrorScale=NA,c.uniforms.uStepC=cn.c,c.uniforms.uStepHalf=cn.half,c.uniforms.uHouseC=cn.hc,c.uniforms.uHouseHalf=cn.hh,uo&&(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,uo.uniforms),c.vertexShader=wr+Yn+c.vertexShader,c.fragmentShader=wr+Yn+c.fragmentShader),t==="tree"&&(c.vertexShader=c.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(c.vertexShader=Fu+c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(c.vertexShader=cu+c.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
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
`+c.vertexShader),t==="blade"&&a&&f?(c.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+c.vertexShader,c.uniforms.uRootC=li.c,c.uniforms.uRootH=li.h,c.vertexShader=c.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),c.vertexShader=`#define SWARD_SCALE vec3(${m}, ${u}, ${A})
`+lm+c.vertexShader,c.uniforms.uSward=zt.uniform):t==="blade"&&a&&(c.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+c.vertexShader),c.uniforms.uGrassLean=ho.uLean,c.uniforms.uGrassFlut=ho.uFlut,c.uniforms.uGrassTex=ho.uTex,c.uniforms.uGrassMin=ho.uMin,c.uniforms.uGrassSize=ho.uSize,c.uniforms.uTrunk=eo.uTrunk,c.uniforms.uBranch=eo.uBranch,c.uniforms.uTreeBase=eo.uBase,c.uniforms.uTreeH=eo.uHeight,c.uniforms.uFlutter=eo.uFlutter,c.uniforms.uTreeC=eo.uCentre,c.uniforms.uTreeW=eo.uWidth,c.uniforms.uLeafScale=ss.uniforms.uLeafScale,c.uniforms.uShMatrix=Bt.matrix,c.uniforms.uShMap=Bt.map,c.uniforms.uShSize=Bt.size,c.uniforms.uShOn=Bt.on,c.uniforms.uShLite=Bt.lite,(t==="blade"||t==="petal")&&(Object.assign(c.uniforms,s0.uniforms),c.vertexShader=`#define HAS_PART
`+Tc()+c.vertexShader),t==="blade"&&(c.uniforms.uBladeSun=Ft,c.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+$p+zs+c.vertexShader,c.fragmentShader=$p+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+c.fragmentShader),t!=="tree"&&(c.uniforms.uRearEntry=W5,c.uniforms.uRearEntryBounds={value:new wt(Math.min(...br.points.map(s=>s[0]))-.6,Math.min(...br.points.map(s=>s[1]))-.6,Math.max(...br.points.map(s=>s[0]))+.6,Math.max(...br.points.map(s=>s[1]))+.6)},c.vertexShader=`uniform vec4 uRearEntry[8];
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
        ${t==="petal"&&uo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${s1}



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
         ${U5}
         ${q5}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),c.vertexShader=O5+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${m}, ${u}, ${A}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${m}, ${u}, ${A});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${m},${u},${A});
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
                 vec2 dsp = dspW / vec2(${m}, ${A});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${B0[0].toFixed(1)}, ${B0[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.x += fromRoot.x / ${m};
                 transformed.z += fromRoot.y / ${A};
                 #ifdef ROOT_REL
                 ${fm}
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
                 vec2 dsp = dspW / vec2(${m}, ${A});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function V5(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,m=a.count,u=[];for(let g=0;g<8;g++){let v=t[g],I=t[g+1];u.push(v&&I?[v[0],v[1],I[0],I[1]]:[0,0,0,0])}let A=(g,v,I)=>{let E=Math.min(Math.max((I-g)/(v-g),0),1);return E*E*(3-2*E)},c=1/n.y,s=performance.now(),d=a.array,h=r.array;for(let g=0;g<m;g++){let v=d[g*3],I=d[g*3+1],E=d[g*3+2],x=l[0]*v+l[4]*I+l[8]*E+l[12],b=l[2]*v+l[6]*I+l[10]*E+l[14],w=Math.min(Math.max(h[g],0),1),p=1e3;for(let[T,D,Q,N]of u){let F=Q-T,_=N-D,L=Math.min(Math.max(((x-T)*F+(b-D)*_)/Math.max(F*F+_*_,1e-5),0),1),P=x-(T+L*F),H=b-(D+L*_);p=Math.min(p,Math.hypot(P,H))}let i=1-A(.3,1.05,p),y=w*.72*.78*i;w*=1-.78*i;let B=x+1.75014,C=b+4.38657,S=B*.6436-C*.7654,R=-B*.7654-C*.6436,k=Math.max(Math.abs(S)-6.45,0),z=Math.max(Math.abs(R)-4.26,0),M=1-A(.25,2.4,Math.hypot(k,z));y+=w*.72*.43*M,w*=1-.43*M,d[g*3+1]=I-y*c,h[g]=w}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${m} verts in ${(performance.now()-s).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let f=o.attributes.color;if(f&&f.array instanceof Float32Array){let l=new Uint8Array(f.count*f.itemSize);for(let m=0;m<l.length;m++)l[m]=Math.round(Math.min(Math.max(f.array[m],0),1)*255);o.setAttribute("color",new we(l,f.itemSize,!0))}}function K5(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,f=new X,l=t.map(u=>{let A=new et;for(let[s,d]of Object.entries(o.attributes))A.setAttribute(s,d);A.setIndex(new we(a.subarray(u.start,u.start+u.count),1));let c=new ct;if(o.userData.meadowRepack&&u.min&&u.max)c.min.set(...u.min).divide(e.scale),c.max.set(...u.max).divide(e.scale);else for(let s=u.start;s<u.start+u.count;s++)c.expandByPoint(f.fromBufferAttribute(r,a[s]));return A.boundingBox=c,A.boundingSphere=c.getBoundingSphere(new Yt),A.userData=o.userData,A});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let m=[e];for(let u=1;u<l.length;u++){let A=new Ce(l[u],e.material);A.name=e.name+"_c"+u,A.userData=e.userData,A.castShadow=e.castShadow,A.receiveShadow=e.receiveShadow,e.parent.add(A),A.position.copy(e.position),A.quaternion.copy(e.quaternion),A.scale.copy(e.scale),Za.push(A),m.push(A)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),m}var fi=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));ln.useWorkers?.(fi);var bf=1,Y5=()=>{bf++===0&&ln.useWorkers?.(fi);let e=!0;return()=>{e&&--bf===0&&ln.useWorkers?.(0),e=!1}},C2=new MessageChannel,S2=[];C2.port1.onmessage=()=>S2.shift()();var sr=()=>new Promise(e=>{S2.push(e),C2.port2.postMessage(0)}),Bf=0,kn=async e=>{performance.now()-Bf<4||(e&&Xt(e),await sr(),Bf=performance.now())},Je={t0:S5};if(ht){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let f=performance.now();Je[o+"First"]||(Je[o+"First"]=f),Je[o+"N"]=(Je[o+"N"]||0)+1;let l=r.apply(this,a);return l&&l.then?l.then(m=>(Je[o+"Last"]=performance.now(),m)):l})};e(ln,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var os=new Bi().setMeshoptDecoder(ln),si=/island_world_phone/.test(i2)?new Jr().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ne):null;si&&(os.setKTX2Loader(si),si.init());var Gt=Xe.get("fish")!=="0"?Lu({scene:Ue,time:io.t,light:e=>Cn(e,Ft,Bt,ao)}):null;Gt&&No.push(Gt.group);var If=[],uf=[],Zt=null,r0=await f2;f2=null;Xt({type:"stage",stage:"decoding"});Je.fetched=performance.now();var j5=ht&&Xe.has("meadowrest")&&!Mf&&!_f,M2=()=>Promise.all([Ri({url:I5,abs:c2,cache:"background"},()=>{}),j5?Ri({url:C5,abs:l2,cache:"background"},()=>{}):null]);async function Zp([e,t],n){Je.meadowFetched=performance.now();let o={rest:t,twins:t?0:_f?Ul:65536,workerUrl:new URL("./meadow-worker.js?v="+jo,import.meta.url).href,workers:n},r=Mf?os:new Bi().register(a=>o.plugin=new Pc(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Je.meadowDecode=Math.round(o.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{o.rest=null}}var Xc,ns=r0&&M2();ns&&ns.catch(()=>{});r0&&os.parse(r0,"./",async e=>{r0=null,Je.parsed=performance.now(),!Mf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(Xc=ns.then(i=>Zp(i,1)),Xc.catch(()=>{}),ns=null),await B5,Xt({type:"stage",stage:"building",frac:0}),await sr();let t=e.scene;e=null,lu(t,Ve,as);let n=t.getObjectByName(me.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let i=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&i.push(y)});for(let y of i){let B=a.get(y.userData.lodOf)||{};B[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,B),y.removeFromParent()}i.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let f=i=>{let y=i;for(;y.parent;)y=y.parent;return y},l=async i=>{if(!i.isMesh)return;let y=i.geometry.userData&&i.geometry.userData.quant;if(y&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let q=performance.now();for(let[ee,oe]of Object.entries(y)){let ae=performance.now(),te=ee==="POSITION"?"position":ee==="TEXCOORD_0"?"uv":ee.startsWith("TEXCOORD_")?"uv"+ee.slice(9):ee.toLowerCase(),$=i.geometry.attributes[te];if(!$)continue;let Z=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(Z instanceof Int16Array))continue;let ie=$.itemSize,de=$.count,re=new Float32Array(de*ie),he=$.isInterleavedBufferAttribute?$.data.stride:ie,Ae=$.isInterleavedBufferAttribute?$.offset:0,Se=oe.c,Be=oe.h.map(xe=>xe/32767);for(let xe=0;xe<de;xe+=16384){xe&&await kn();let Te=Math.min(de,xe+16384);for(let Me=xe,se=Ae+xe*he;Me<Te;Me++,se+=he)for(let ce=0;ce<ie;ce++){let ve=Z[se+ce];re[Me*ie+ce]=Se[ce]+Be[ce]*(ve<-32767?-32767:ve)}}i.geometry.setAttribute(te,new we(re,ie)),ht&&(Je.dequantDetail=Je.dequantDetail||[]).push([i.name,ee,+(performance.now()-ae).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let W=i.material?.name;if(W===me.materials.houseRoofBoards&&qu(i.geometry.attributes.position),W===me.materials.houseRoofBoards&&(Pd(i.geometry),Nd(i.geometry)),(W===me.materials.houseRoofBoards||W===me.materials.houseRoofEdgeTrim||W?.startsWith(me.prefixes.housePlaster))&&Hd(i.geometry.attributes.position),W?.startsWith(me.prefixes.housePlaster)){let ee=Jd(i.geometry);ht&&ee&&(Je.posts=ee),jd(i.geometry,we)}let V=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),ht&&(Je.dequant=Je.dequant||[]).push([i.name,Math.round(performance.now()-q),"sphere",Math.round(performance.now()-V)])}if(i.material?.name?.endsWith(me.substrings.oil)){if(!rr){i.visible=!1;return}i.geometry=i.material.name.includes(me.substrings.leaf)?rr.leaf:rr.wood;for(let q=i;q&&q!==t;q=q.parent)q.position.set(0,0,0),q.quaternion.identity(),q.scale.set(1,1,1),q.updateMatrix();i.updateWorldMatrix(!0,!1)}if(i.name.includes(me.substrings.clothes)){let q=i.geometry.attributes.normal;if(q&&!(q.array instanceof Float32Array)){let W=new Float32Array(q.count*3);for(let V=0;V<q.count;V++)for(let ee=0;ee<3;ee++)W[V*3+ee]=q.getComponent(V,ee);i.geometry.setAttribute("normal",new we(W,3))}}if(i.name.includes(me.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let q=i.matrixWorld.elements,W=i.scale;i.geometry=Pu(W,He,(V,ee)=>so(q[0]*V/W.x+q[8]*ee/W.z+q[12],q[2]*V/W.x+q[10]*ee/W.z+q[14])-q[13])}i.name.includes(me.substrings.clothes)&&Eh(i,so),i.material?.name===me.materials.pier&&(i.geometry.dispose(),i.geometry=yh(He)),i.material?.name===me.materials.boat&&(i.geometry.dispose(),i.geometry=uh(He));let B=i.material,C=B&&(B.emissiveMap||B.map)||null;C&&(C.colorSpace=lo,i.userData.uniformPlaster=!!B?.name?.startsWith(me.prefixes.housePlaster),B?.name?.startsWith(me.prefixes.housePart)&&(C.anisotropy=Math.min(8,Ne.capabilities.getMaxAnisotropy()))),Ao.has("warp")&&B?.name?.startsWith(me.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),Jc.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let S=!!i.geometry.attributes.color,R=!!B?.name?.includes(me.substrings.bark),k=!!B?.name?.includes(me.substrings.leaf),z=!!B?.name?.endsWith(me.substrings.oil)&&(R||k);z&&k&&(C=fu());let M=Object.keys(me.pictures).find(q=>C?.name===me.pictures[q]);M&&(C=uu(M),C.anisotropy=Math.min(8,Ne.capabilities.getMaxAnisotropy()));let T=k,D=!T&&B&&B.name&&B.name.includes(me.substrings.petal);if(i.name===me.nodes.water){ai=lp({renderer:Ne,camera:ze,scene:Ue,memoryTier:He,time:io.t,shadow:Bt,boatWaterline:a2,sun:Ft,dev:ht&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:uo,mirror:{MIRROR:I2,MIRROR_KEEP:Hf,LOD:l0,knobs:dt,applyBladeLod:C0,skip:Tn,leaf:ss,holdFrame:()=>(Cf&1)===1,lods:ar||Ef}}),zn=ai.mesh,es.setRipples(ai.ripples),i.visible=!1,i.userData.replaced=!0;return}let Q=new Et({map:C,vertexColors:T||R?S:S&&!C,side:ot,fog:!0});Q.name=B?.name||"",B?.name===me.materials.pier&&wh(Q,Mr.level),B?.name===me.materials.housePaintRetint&&Q.color.setRGB(.86,.82,.76),B?.userData.tint&&Q.color.setRGB(...B.userData.tint),B?.name===me.materials.houseRearDoor&&Q.color.setRGB(4.5,2.9,1.9);let N=B?.name===me.materials.housePaintRetint||B?.name===me.materials.houseRearDoor;if((N||B?.name?.startsWith(me.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),Xu(i.geometry.boundingBox,N)),B?.name===me.materials.houseRearDoor){let q=i.geometry.attributes.uv;for(let W=0;W<q.count;W++)q.setX(W,1-q.getX(W));q.needsUpdate=!0}if(N&&nd(Q,Fn[B.name===me.materials.houseRearDoor?1:0]),(B?.name===me.materials.boat||B?.name===me.materials.rope)&&ph(Q,i,B.name===me.materials.rope),!C&&!S&&B&&Q.color.copy(B.emissive&&B.emissive.getHex()?B.emissive:B.color),(D||T)&&(i.renderOrder=1),T&&(i.userData.treeCards=!0),R&&(i.userData.treeBark=!0),T&&(Q.alphaTest=.5,Q.transparent=!1,C||console.warn("tree cards: no atlas texture in the GLB")),B?.name?.startsWith(me.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let q=M1(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(Q.polygonOffset=!0,Q.polygonOffsetFactor=1,Q.polygonOffsetUnits=0,i.renderOrder=.5),Q.onBeforeCompile=W=>{W.uniforms.uWindowSky=d2,W.uniforms.uSkyShift=cr.shift,W.uniforms.uSkyNear=cr.near,W.uniforms.uVisibleSun=A0,W.uniforms.uVisibleSunOn=Rf;let V=vc.materials[B.name]||{reflection:1,blur:1};W.uniforms.uGlazing={value:new ke(V.reflection,V.blur)},W.uniforms.uRoomPaint=u0,W.uniforms.uDrape={value:q},W.uniforms.uRoomSettings={value:new ke(V.interior||0,V.roomVariation||0)},W.uniforms.uBlindOpening={value:V.blindOpening||0},W.uniforms.uFrontDaylight={value:V.frontDaylight||0},W.uniforms.uRoomSun=Ft,W.uniforms.uFrontGlazing={value:V.frontGlazing||0},W.uniforms.uSideCurtains={value:V.sideCurtains||0},W.uniforms.uGlazingLift={value:V.lift||0},W.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),W.fragmentShader=Gi+_0+L0+R1+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
uniform sampler2D uWindowSky,uRoomPaint; uniform vec2 uGlazing,uRoomSettings; uniform float uDrape,uBlindOpening,uFrontDaylight,uFrontGlazing,uSideCurtains,uGlazingLift; uniform vec3 uRoomSun; varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+W.fragmentShader.replace("#include <opaque_fragment>",`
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
          ${Ao.has("house")?`{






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
            ${Q1}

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
          #include <opaque_fragment>`)},Q.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&Ld(Q,Ve,bl,Ft,Bt,xo,ao);let F=!!B?.name?.startsWith(me.prefixes.houseChimney),_=!!B?.name?.startsWith(me.prefixes.houseFlashing);(F||_)&&ad(Q,Ve,Ft,Bt,xo,ao,_);let L=i.name.includes(me.substrings.bench);L&&Wu(Q,Ft,Bt,xo,ao);let P=!!B?.name?.startsWith(me.prefixes.houseGarden);if(P&&nc(Q,Ft,Bt,xo,ao,null,B.name===me.materials.doorStep),B?.name?.startsWith(me.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=Q,i.userData.basic=Q,i.userData.oilTree=z,i.userData.keepPainted=P||L||F||_||i.userData.uniformPlaster||S&&!C||D||!z&&(R||k),Za.push(i),gd(i.name,B?.name)){if(i.castShadow=!(He&&(R||i.name.includes(me.substrings.clothes))),i.receiveShadow=!0,He&&(R||i.name.includes(me.substrings.clothes))&&Tn.push(i),He&&R&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),He&&i.name.includes(me.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(me.substrings.house)?(jp(i,Dn.pad,"house"),ra.addOccluder(i)):i.name.includes(me.substrings.bench)&&jp(i,1.9),i.name.includes(me.substrings.bench)){let q=new X(1,0,0).transformDirection(i.matrixWorld),W=new X(0,0,1).transformDirection(i.matrixWorld),V=i.geometry.boundingBox.getCenter(new X).applyMatrix4(i.matrixWorld),ee=i.geometry.attributes.position,oe=new X,ae=-1e9;for(let $=0;$<ee.count;$++)ae=Math.max(ae,oe.fromBufferAttribute(ee,$).applyMatrix4(i.matrixWorld).y);let te=new Map;for(let $=0;$<ee.count;$++){if(oe.fromBufferAttribute(ee,$).applyMatrix4(i.matrixWorld),oe.y<ae-.12)continue;let Z=oe.clone().sub(V).dot(q),ie=Math.round(Z/.05),de=te.get(ie);(!de||oe.y>de.y)&&te.set(ie,{a:ie*.05,y:oe.y,f:oe.clone().sub(V).dot(W)})}i0.setPerch({c:V,along:q,front:W,bins:[...te.values()].sort(($,Z)=>$.a-Z.a)})}else i.name.includes(me.substrings.clothes)&&T5(i,1.8);i.name.includes(me.substrings.bench)&&ra.addBench(i)}else i.receiveShadow=!0;if(z&&k&&(i.receiveShadow=!0),i.name===me.nodes.meadow||i.parent?.name===me.nodes.meadow){let st=function(fe,Ze){let K=1/0,j=1/0,ne=1/0,ue=-1/0,le=-1/0,Qe=-1/0;for(let Ie=fe*3;Ie<Ze*3;Ie+=3){let We=Y[Ie],at=Y[Ie+1],xt=Y[Ie+2];K=Math.min(K,We),j=Math.min(j,at),ne=Math.min(ne,xt),ue=Math.max(ue,We),le=Math.max(le,at),Qe=Math.max(Qe,xt)}return{min:[K,j,ne],max:[ue,le,Qe]}},q=f(i).getObjectByName(me.nodes.meadowTable),W=q&&(q.geometry||q.children[0]?.geometry);if(!W){console.warn("meadow repack: no WEB_meadow_table");return}let V=i.geometry,ee=V.userData||{};Xt({type:"stage",stage:"expanding"});let oe=ee.patterns||[],ae={root:W.attributes.position,col:W.attributes.color||null,ph:W.attributes._phase,cnt:W.attributes._count,pat:W.attributes._pattern},te=!!V.attributes.color,$=ae.root.count,Z=V.attributes.position.count,ie=performance.now();q.updateWorldMatrix(!0,!1);let de=(q.geometry?q:q.children[0]).matrixWorld,re=new X,he=Uint16Array.from({length:$},(fe,Ze)=>ae.pat.getX(Ze)),Ae=oe.map(fe=>fe.join()===Ci),Se=oe.map(fe=>fe.length/3),Be=oe.map(fe=>fe.join()===Ci?FA:fe),xe=Id(V,i.scale,o,uo,Gt?.footprint),Te=_f,{fileStart:Me,bph:se,capacity:ce}=await km(ae.cnt,ae.ph,Te,kn),ve=new Int16Array(ce*4),De=te?null:new Uint8Array(ce*3),_e=new Uint16Array(ce),Pe=0,ye=oe.map(fe=>rm(Math.max(...fe)+1,fe,Ci)),qe=[],be=[],Le=new Uint32Array($+1),Y=new Float32Array($*3);for(let fe=0;fe<$;fe++){(fe&16383)===0&&fe&&await kn({type:"stage",stage:"expanding",frac:.6*fe/$});let Ze=Math.round(ae.root.getX(fe)*32767),K=Math.round(ae.root.getY(fe)*32767),j=Math.round(ae.root.getZ(fe)*32767);re.set(Ze,K,j).divideScalar(32767).applyMatrix4(de),Y[fe*3]=re.x,Y[fe*3+1]=re.y,Y[fe*3+2]=re.z;let ne=Me[fe+1]-Me[fe],ue=se[fe];if(Le[fe]=Pe,se[fe]=ue===65535?0:ue,Te&&se[fe]>=Ul)continue;let le=xe(re.x,re.y,re.z,Me[fe],ne,se[fe]/65535),Qe=le?ne:Te?0:ne&1;if(!Qe)continue;let Ie=le?Bd(re.x,re.y,re.z,o,so,V.attributes.position,Me[fe],i.scale):0,We=K+Math.round(Ie*(32767/de.elements[5]));le&&ye[he[fe]]&&(qe.push(Pe),be.push(ne),am(V.attributes.position,Me[fe],ne,re.y,so(re.x,re.z),i.scale));let at=nm(le,ne===8&&Ae[he[fe]]);for(let xt=0;xt<Qe;xt++){let rt=(Pe+xt)*4;ve[rt]=Ze,ve[rt+1]=We,ve[rt+2]=j,ve[rt+3]=at,_e[Pe+xt]=ue}if(De){let xt=Math.round(ae.col.getX(fe)*255),rt=Math.round(ae.col.getY(fe)*255),Jo=Math.round(ae.col.getZ(fe)*255);for(let Wt=0;Wt<Qe;Wt++)De[(Pe+Wt)*3]=xt,De[(Pe+Wt)*3+1]=rt,De[(Pe+Wt)*3+2]=Jo}Pe+=Qe}Le[$]=Pe,Me[$]!==Z&&console.warn("meadow repack: vertex count mismatch",Me[$],Z);let pe=fe=>Le[fe+1]>Le[fe]&&ve[Le[fe]*4+3]!==0;{let fe=new X,Ze=new Kt,K=new X;de.decompose(fe,Ze,K),Math.abs(Ze.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),li.c.value.copy(fe),li.h.value.copy(K)}V.attributes._height&&!V.attributes._height4&&(V.setAttribute("_height4",V.attributes._height),V.deleteAttribute("_height"));let Ee={},Ge=fe=>{let Ze=fe.isInterleavedBufferAttribute?fe.data.array:fe.array,K=fe.itemSize,j=fe.isInterleavedBufferAttribute?fe.data.stride:K,ne=fe.isInterleavedBufferAttribute?fe.offset:0,ue=new Ze.constructor(Pe*K);for(let le=0;le<$;le++){let Qe=Le[le+1]-Le[le];if(!Qe)continue;let Ie=Le[le]*K,We=Me[le]*j+ne;for(let at=0;at<Qe;at++,Ie+=K,We+=j)for(let xt=0;xt<K;xt++)ue[Ie+xt]=Ze[We+xt]}return new we(ue,K,fe.normalized)},Re=await Tm(V.attributes,Le,Me,kn,!Te);if(Re){Ee.position=Re.position,sm(Re.position.array,qe,be);for(let fe=0;fe<$;fe+=32768)im(Re.position.array,ve,Le[fe],Le[Math.min($,fe+32768)]),await kn()}else for(let[fe,Ze]of Object.entries(V.attributes))Ee[fe]=Pe<Z?Ge(Ze):Ze;Te&&await kn(),Ee._root3q=new we(ve.subarray(0,Pe*4),4,!0),Ee._phase=new we(_e.subarray(0,Pe),1,!0),De&&(Ee.color=new we(De.subarray(0,Pe*3),3,!0));let ft=(fe,Ze,K)=>fe.isInterleavedBufferAttribute?new Ln(fe.data,fe.itemSize,fe.offset+Ze*fe.data.stride,fe.normalized):new we(fe.array.subarray(Ze*fe.itemSize,K*fe.itemSize),fe.itemSize,fe.normalized),nt=W.userData||{},It=bh(Ee,Le,i.scale,de,B2.value,dt),At=nt.bladeChunks&&nt.bladeChunks.length?nt.bladeChunks:[{bladeStart:0,bladeCount:$}],Mt=[];for(let fe=0;fe<At.length;fe++){let Ze=At[fe],K=Ze.bladeStart+Ze.bladeCount,{min:j,max:ne}=st(Ze.bladeStart,K),ue=Ze.max?[0,1,2].map(We=>Math.max(Ze.max[We]-ne[We],j[We]-Ze.min[We],0)):[1,1,1],le=Math.ceil(Ze.bladeCount/4),Qe=Te?Le:Me,Ie=Ze.bladeStart;for(;Ie<K;){let We=Ie,at=0;for(;We<K&&We-Ie<le;){let it=Qe[We+1]-Qe[We];if(at+it>65535)break;at+=it,We++}We===Ie&&(We=Ie+1);let xt=1048576,rt=It(Ie,We),{tileOf:Jo}=rt,Wt=new Float64Array(We-Ie),Eo=0,is=0,Ai=0;for(let it=Ie;it<We;it++)pe(it)&&(Wt[Eo++]=(Jo[it-Ie]*65536+se[it])*xt+(it-Ie),is+=Se[he[it]]||0,Ai+=Be[he[it]]?.length||0);Wt.subarray(0,Eo).sort();let Xo=new Uint16Array(is*3+Ai),$e=new Float32Array(Eo),Qt=new Uint32Array(Eo),oo=new Uint32Array(Eo),Nt=is*3,Lt=Le[Ie],hn=Le[We],Mo=0,mn=0,aa=Nt;rt.first=new Uint32Array(rt.groups[0].length+1).fill(Eo),delete rt.tileOf;for(let it=0;it<Eo;it++){let mo=Ie+Wt[it]%xt,fr=se[mo];for(;mn<=Jo[mo-Ie];)rt.first[mn++]=it;let sa=oe[he[mo]],cs=Le[mo]-Lt;for(let $o=0;$o<sa.length;$o++)Xo[Mo++]=cs+sa[$o];$e[it]=Math.fround(fr/65535),Qt[it]=Mo;let ia=Be[he[mo]];for(let $o=0;$o<ia.length;$o++)Xo[aa++]=cs+ia[$o];oo[it]=aa}let{min:ui,max:pn}=st(Ie,We);for(let it=0;it<3;it++)ui[it]-=ue[it],pn[it]+=ue[it];Mt.push({vA:Lt,vB:hn,index:Xo,min:ui,max:pn,lodR1:$e,lodEnd:Qt,slimEnd:oo,whole:Nt,cells:rt}),Ie=We}await kn({type:"stage",stage:"expanding",frac:.6+.4*(fe+1)/At.length})}q.removeFromParent(),W.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${Pe+" of "+Z+(Te?" verts (phone: half the blades)":" verts")}, ${oe.length} patterns, ${Mt.length} sub-chunks (uint16) expanded in ${(performance.now()-ie).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let Ht=new X;i.matrixWorld.decompose(new X,new Kt,Ht),Q.vertexColors=!0,Q.needsUpdate=!0,$r(Q,"blade",!0,Ht.toArray(),!0,!0,!0);let to=[];Mt.forEach((fe,Ze)=>{let K=new et;for(let[ue,le]of Object.entries(Ee))K.setAttribute(ue,ft(le,fe.vA,fe.vB));Re&&Re.paint(K,fe.vA,fe.vB),K.setIndex(new we(fe.index,1)),fe.index=null;let j=new ct;j.min.set(...fe.min).divide(i.scale),j.max.set(...fe.max).divide(i.scale),K.boundingBox=j,K.boundingSphere=j.getBoundingSphere(new Yt),K.userData=V.userData;let ne;Ze===0?(ne=i,i.geometry=K):(ne=new Ce(K,i.material),ne.name=i.name+"_c"+Ze,ne.userData=i.userData,ne.castShadow=i.castShadow,ne.receiveShadow=i.receiveShadow,i.parent.add(ne),ne.position.copy(i.position),ne.quaternion.copy(i.quaternion),ne.scale.copy(i.scale),Za.push(ne)),to.push(ne),Zo.push({mesh:ne,c:fe})}),V.dispose(),console.info(`blades: ${to.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:B?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===me.nodes.meadowTable||i.parent?.name===me.nodes.meadowTable){i.visible=!1;return}let H=(B?.name||"").startsWith(me.prefixes.housePart);if(S&&!C&&!P&&!H){i.updateWorldMatrix(!0,!1);let q=new X;i.matrixWorld.decompose(new X,new Kt,q),V5(i,br.points,q),$r(Q,"blade",!!i.geometry.attributes._height,q.toArray(),!!i.geometry.attributes._phase,!!i.geometry.attributes._root),i.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),K5(i),i.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(D){i.updateWorldMatrix(!0,!1);let q=new X;i.matrixWorld.decompose(new X,new Kt,q);let W=await a1(i,kn);if(W){if(Q.map=null,Q.transparent=!1,$r(Q,"petal",!0,q.toArray(),!1,!0),o0){let ee=i.geometry.attributes._flower_root;o0.attach(i,oe=>{let ae=Math.sin(ee.getX(oe)*12.9898+ee.getZ(oe)*78.233)*43758.5453;return ae-Math.floor(ae)})}i.castShadow=!1;let V=r1(i,W,!!o0);V&&(ni.push(V),Za.push(...V.meshes)),He&&Tn.push(i,...V?.meshes||[])}else Q.alphaTest=.5,Q.forceSinglePass=!0}else if(i.parent&&i.parent.name===me.nodes.island&&C&&!D){if(uo){let q=Md(i,o,na.island,Mr.level.value);Cn(q.material,Ft,Bt,ao,{leafy:!0}),Ue.add(q),No.push(q)}Gt&&Gt.sampleGround(i),Dn.grid||setTimeout(()=>{Dn.grid||D5(i)},1500)}else if(i.name===me.nodes.tree||R){eo.init(rr.box),If.push(i),Dn.trunk={x:On[0]+.2,z:On[2]+.03,r:2.1,top:eo.base+.55*eo.height};let q=j0(i.geometry);$r(Q,"tree",!1,[1,1,1],!1,!1,!1,q);let W=new us({depthPacking:fs,side:ot});$r(W,"tree",!1,[1,1,1],!1,!1,!1,q),W.customProgramCacheKey=()=>"wood-depth-v755";{let V=Q.onBeforeCompile;Q.onBeforeCompile=ee=>{V(ee),ee.uniforms.uBarkFlat=P5,ee.vertexShader=_5+ee.vertexShader.replace("#include <project_vertex>",L5+"#include <project_vertex>"),ee.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+ee.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`)}}i.customDepthMaterial=W}else if(T){If.push(i);let q=j0(i.geometry);$r(Q,"tree",bs(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),z&&k&&F5(C);let W=Q.onBeforeCompile;if(Q.onBeforeCompile=V=>{if(W&&W(V),z){V.uniforms.uOilSun=Ft,V.uniforms.uOilLive=ao,V.uniforms.uCanopyC=jc.centers,V.uniforms.uCanopyR=jc.radii,V.uniforms.uCanopyRight=jc.right,V.uniforms.uCanopyDepth=jc.depth;let ee=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,oe=He?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ae=`uniform vec3 uOilSun; uniform float uOilLive;
`+(oe&&oe+ee+zs),te=bs(i.geometry,"_leaf_seed");V.vertexShader=ae+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${bs(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${te?"_leaf_seed":"0.5"};
             vClump = treeRow(4).w;
             ${oe&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?crownThin(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),V.fragmentShader=xo+(oe&&oe+`varying float vShade;
`||ee)+du+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
            `+V.fragmentShader.replace("#include <map_fragment>",Jp).replace("#include <opaque_fragment>",`
              vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive));










              vec3 leafKey=normalize(sunDir+vec3(0.,.6,0.));

              float plate=smoothstep(30.,75.,length(cameraPosition-vOilPosition));
              vec3 through=normalize(vOilPosition-cameraPosition);
              float against=smoothstep(.30,.88,dot(through,sunDir));
              bool counts=plate<1.||against>0.;
              float facing=clamp(dot(normalize(vOilNormal),leafKey)*.5+.5,0.,1.);








              ${oe?"float shell=vCanopy.x;":"float shell=1.; if(counts)shell=pow(canopyTransmission(vOilPosition,sunDir),.7);"}
              float form=smoothstep(-0.55,0.65,vSunSide);
              float r1=fract(vLeafSeed*13.37), r2=fract(vLeafSeed*47.11+.31);

              float group=smoothstep(14.,56.,length(cameraPosition-vOilPosition));
              float score=mix(.40,.23,group)*facing+mix(.65,.78,group)*shell+mix(.18,.08,group)*(r1-.5);








              float own=1.; ${oe?"own=vShade;":"if(counts)own=meadowShadowFast();"}
              float thr=mix(0.66,0.33,form)+0.10*(1.0-own);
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


              float honey=smoothstep(-.42,.50,crownWhole(vLeafRest)+.22*vClump);
              float skylight=smoothstep(-.45,.72,vOilNormal.y);
              value=clamp(value*.87+.047*honey+.13*(paint.r-.52)-.10*(1.-skylight),0.,1.);
              value=clamp(value+nearLeaf*(.62*vClump+.05),0.,1.);
              vec3 shadeCol=mix(vec3(.020,.036,.018),vec3(.062,.084,.024),paint.r);
              vec3 midCol=mix(vec3(.108,.158,.040),vec3(.195,.256,.034),honey);
              vec3 litCol=mix(vec3(.300,.374,.058),vec3(.582,.509,.071),(.45*form+.55*honey)*(1.-.49*nearLeaf));
              vec3 col=mix(shadeCol,midCol,smoothstep(.02,.56,value));
              col=mix(col,litCol,smoothstep(.45,.98,value));
              col*=1.+(.17-.10*group)*(r2-.5)+.24*(paint.g-.5);
              col+=vec3(.19,.155,.045)*paint.b*(.18+value);
              col+=vec3(.32,.21,.09)*paint.a*smoothstep(.31,.75,value);
              col+=vec3(.156,.122,.048)*max(0.,brush-.88)*value;

              { float crestLit=nearLeaf*smoothstep(.52,.96,value), belly=nearLeaf*smoothstep(-.05,-.70,vClump)*(1.-smoothstep(.34,.80,value));
                col=mix(col,mix(vec3(.300,.372,.058),vec3(.462,.436,.070),clamp(.25*honey+.75*form*smoothstep(.1,.9,vClump),0.,1.))*(.74+.36*r1)*(.74+.48*paint.r),.72*crestLit); col*=mix(vec3(1.),vec3(.50,.58,.47),belly); }
              float backlit=pow(max(0.,dot(normalize(vOilPosition-cameraPosition),sunDir)),4.);
              float amber=nearLeaf*backlit*shell*(.22+.78*skyFace);
              col+=amber*vec3(.114,.080,.009);


              if(nearLeaf>0.){
                float skin=${oe?"vCanopy.z":"canopySkin(vOilPosition)"}, shaded=1.-smoothstep(.30,.75,value);
                col*=mix(1.,mix(.66,1.10,skin),nearLeaf*shaded);
                col+=nearLeaf*shaded*skin*skyFace*skyFace*(.3+1.4*r1)*vec3(.014,.030,.019);
                col+=nearLeaf*shaded*(1.-skyFace)*skin*(.2+.9*r2)*vec3(.024,.036,.005);
              }
              { float l=dot(col,vec3(.2126,.7152,.0722)); col=max(vec3(0.),mix(vec3(l),col,1.+.06*nearLeaf*(1.-value)))*mix(vec3(1.),vec3(1.03,1.03,.96),nearLeaf); }
              if(plate>0.)col=mix(col,paintedCrown(vLeafRest,vSunSide,vClump,r2),plate);


              if(against>0.){
                float thin=${oe?"vCanopy.y":"crownThin(vOilPosition,through)"};
                thin=clamp(smoothstep(-.10,1.02,thin)+.30*(spray-.5)+.42*(paint.r-.5)+.30*(r2-.5)+.36*vClump,0.,1.);
                vec3 glow=mix(vec3(.040,.098,.030),vec3(.125,.205,.034),smoothstep(.12,.56,thin)); glow=mix(glow,vec3(.262,.345,.046),smoothstep(.50,.98,thin))*(.58+.36*r1+.50*skyFace);
                col=mix(col,max(col,glow),against*smoothstep(.05,.45,thin)*(1.-.85*smoothstep(.22,.62,value)));
              }


              float edge=1.-smoothstep(.48,.91,diffuseColor.a);
              outgoingLight=col*mix(mix(brush,1.,.58*edge),1.,.55*group);
              outgoingLight+=nearLeaf*edge*lit*vec3(.042,.044,.008);
              #include <opaque_fragment>`)}V.fragmentShader=V.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef USE_COLOR
  totalEmissiveRadiance *= vColor.rgb;
#endif`)},z){let V=new us({depthPacking:fs,map:C,alphaTest:.5,side:ot});$r(V,"tree",bs(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let ee=V.onBeforeCompile;V.onBeforeCompile=oe=>{ee(oe),oe.fragmentShader=oe.fragmentShader.replace("#include <map_fragment>",Jp)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=V}Q.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${eo.height.toFixed(1)} m x ${eo.uWidth.value.toFixed(1)} m`)}else i.name.includes(me.substrings.clothes)&&(i.userData.shadowDynamic=!0,x1(Q),vt.pending=i);let G=S&&!C&&!P&&!(B?.name||"").startsWith(me.prefixes.housePart)||D,O=i.userData.uniformPlaster||F||_||L||P||T||G;O||Cn(Q,Ft,Bt,ao,{wind:i.name===me.nodes.tree||R,turf:i.parent?.name===me.nodes.island,glass:!!B?.name?.startsWith(me.prefixes.houseWindow),roof:B?.name===me.materials.roofPaint1||B?.name===me.materials.roofPaint2,bark:R,soft:i.name.includes(me.substrings.clothes),stiff:He&&i.name.includes(me.substrings.clothes),skim:B?.name===me.materials.boat||B?.name===me.materials.pier,trim:B?.name===me.materials.houseRoofEdgeTrim,houseCentre:new X(...bl.center),ground:i.parent?.name===me.nodes.island?uo:null,bank:{level:Mr.level,time:io.t}}),i.userData.keepPainted=!0,i.userData.shadowRole={material:B?.name,cast:i.castShadow,receive:i.receiveShadow,response:T?"translucent canopy":G?"meadow":O?"authored sun/fill":"shared sun/fill"};let U=i.geometry.userData.lod&&a.get(i.geometry.userData.lod.id),J=i.userData.uniformPlaster?"walls":B?.name===me.materials.roofPaint1?"roof":null;if(J){r[J]=i;let q=i.geometry.attributes.position;for(let W of new Set([i.geometry.index,U?.near,U?.far]))W?.array&&Hh(W.array,V=>q.getZ(V)+3.52)}Fh(r.roof,r.walls),B?.name===me.materials.ground&&Q.side===ot&&(Q.side=Uf,Q.shadowSide=ot,Nh(i,Q,Ve)),U&&ar?U.near?i.userData.lodPending={near:U.near,far:U.far||null}:U.far&&(i.userData.lod={near:i.geometry.index,far:U.far,on:"near"},ar.add(i)):Rn&&!U&&!G&&!T&&!D&&i.geometry.index&&i.geometry.index.count>=cf*3&&Rn.push(i),ea&&!G&&!T&&!D&&i.geometry.index&&i.geometry.index.count>=cf*3&&ea.push(i)},m=await H5;m&&await ln.ready,rr=m&&Bu(bu(ln,m),{keep:He?ss.keep:1,phone:He});let u=[];t.traverse(i=>{i.isMesh&&u.push(i)});let A=[],c=performance.now();for(let i=0;i<u.length;i++){let y=u[i];performance.now()-c>4&&(Xt({type:"stage",stage:"building",frac:i/u.length}),await sr(),c=performance.now()),Bf=performance.now();let B=performance.now();await l(y),ht&&A.push([y.name,Math.round(performance.now()-B)])}ht&&(Je.visits=A.sort((i,y)=>y[1]-i[1]).slice(0,8)),Je.visited=performance.now(),Ue.add(t),No.push(t),Oe.doors=(()=>{let i=t.getObjectByName(me.nodes.house);return i?Fn.map(y=>i.localToWorld(new X(...y.at))):[]})(),n&&(Oe.view=Tp(n,mt)),Oe.door=Oe.doors[0]||null;{let i=t.getObjectByName(me.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let y=i.matrixWorld.clone().invert(),B=new X;es.setKeepOut((C,S)=>(B.set(C,i.matrixWorld.elements[13],S).applyMatrix4(y),B.x>-5.3&&B.x<8.32&&B.z>-8.18&&B.z<1.16))}}let s,d=!1;Oe.prefetch=()=>{if(d||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;d=!0;let i=t1(ei);s=caches.open("isola-world").then(async y=>{if(await y.match(i))return null;let B=await fetch(i,{priority:"low"});if(!B.ok)return null;let C=0,S=ei?2667608:2463164,k=await(B.body&&typeof TransformStream=="function"?new Response(B.body.pipeThrough(new TransformStream({transform(z,M){C+=z.byteLength,Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress||0,.55*Math.min(C/S,1))),M.enqueue(z)}}))):B).blob();return k.size!==(ei?2667608:2463164)?null:(y.put(i,new Response(k)).catch(()=>{}),k)}).catch(()=>null),s.then(()=>setTimeout(()=>{s=null},15e3))},Oe.load=async()=>{if(Oe.state!=="idle"||Xe.has("nohouse"))return;Oe.state="loading",Oe.t0=performance.now();let i=Oe.T={};Oe.progress=0;let y=s;s=null;let B,C=os;try{if(B=Y5(),ei){let R=new Jr().setWorkerLimit(fi).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ne);C=new Bi().setMeshoptDecoder(ln).setKTX2Loader(R)}let{loadInterior:S}=await import("./interior-TBMC2ZYZ.js");await S({approaching:y,yieldTask:sr,THREE:Ve,scene:Ue,loader:C,phone:ei,still:So,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,onProgress:R=>{Oe.T===i&&Oe.state==="loading"&&(Oe.progress=Math.max(Oe.progress,R))},root:t,collide:Dn,memoryTier:He,marks:i,lookat:Tf,pose:Xe.get("interior"),renderer:Ne,camera:ze,fly:dn,clipAlso:[me.nodes.meadow,me.nodes.island],roof:{box:Jc,names:me}}),Oe.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-Oe.t0)} ms`),Oe.pending&&(Dr().show("100%",null),window.HOUSE_WALK.enter())}catch(S){Oe.state="failed",Dr().hide(),console.error("the house failed to load",S)}finally{Oe.pending&&(Oe.pending=!1,An.releaseMovement()),B?.(),C!==os&&C.ktx2Loader.dispose()}},(Xe.has("interior")||ht&&Xe.has("scroll"))&&Oe.load();let h=()=>{--bf===0&&ln.useWorkers?.(0),si&&si.dispose()},g=async()=>{let i=B=>Xt({type:"stage",stage:"warming",frac:B}),y;for(let B=0;B<2;B++)try{i(.035),y=await(Xc||(ns||M2()).then(C=>Zp(C,fi)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([ki(c2),ki(l2)])}finally{Xc=ns=null}if(h(),!y){em("The meadow could not load.");return}{i(.09);let B=y.scene;y=null,B.userData.terrainProfile!==as.version&&console.warn("meadow: terrain profile "+B.userData.terrainProfile+" vs the core's "+as.version);let C=[];B.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await kn(),await l(S);if(i(.19),Gt&&Gt.clearMeadow(B,PA),ga(B,new Set),Zo.length&&!Xe.has("capture")){B.updateMatrixWorld(!0);let S=Zo[0].mesh,R=[...GA(),Nf.material(S.material)].filter(k=>k!==S.material).map(k=>VA(S,k));await S0(Ve,Ne,Ue,B,R,"meadow",null,k=>i(.19+.19*k)).catch(k=>console.warn("meadow staging",k))}Ue.add(B),No.push(B),Je.meadowReady=performance.now(),n1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let i=null,y=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&(i=C),C.isMesh&&C.userData.treeCards&&(y=C)}),y&&rr){let C=hu(y.geometry,"_leaf_seed");ss.attach(y,S=>C.getX(S),!0)}i&&rr&&(i.userData.lod={near:i.geometry.index,far:rr.far,on:"near"},Sr.add(i));let B=i&&await N5;if(B&&(await ln.ready,Xp=vu(i,gu(ln,B),He)),i&&!i.castShadow){let C=I1(i.geometry.attributes.position,[31.38,pu+.5,-3.01],10.5);C&&(Ue.add(C),Tn.push(C))}}Je.twigs=performance.now(),await sr();let v=su(t,me);if(v){if(Ao.has("warp"))for(let i of v.spots)i.add(G5(i,Jc));i0.setRoof(v.spots,v.yaw)}t.traverse(i=>{i.isMesh&&i.material?.name===me.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=t.getObjectByName(me.nodes.house),y=null;if(t.traverse(B=>{B.isMesh&&B.material?.name===me.materials.doorStep&&(y=B)}),i){i.updateWorldMatrix(!0,!1);let B,C,S=[];i.traverse(L=>{L.material?.name?.startsWith(me.prefixes.houseWindow)&&L.geometry.attributes.position.count===4&&S.push(L),L.material?.name===me.materials.houseRearDoor&&(B=L),L.material?.name===me.materials.housePaintRetint&&(C=L)}),kh(t,me,i);let R=d1(),k=Yc=h1(),z=new Aa().setFromMatrix4(i.matrixWorld).invert();for(let L of[R,k])nc(L.material,Ft,Bt,xo,ao,null,L===k),L.userData.houseWarp=!0,L.castShadow=!0,L.userData.keepPainted=!0,i.add(L),Sr.add(L);R.geometry.boundingSphere.radius+=.09,R.customDepthMaterial=new us({depthPacking:fs,side:ot});for(let L of[R.material,R.customDepthMaterial])ju(L,ho,io.t,z);Gd(Ve,B,L=>Cn(L,Ft,Bt,ao),C,i,S),i.traverse(L=>{if(L.userData.doorHardware===void 0)return;bc(L.geometry);let{broad:P}=L.userData,H=L.geometry.index?.array;delete L.userData.broad,P&&H&&n0&&(L.userData.lod={near:L.geometry.index,far:null,on:"near",fine:[{error:.004,index:new we(Uint16Array.from(P,G=>H[G]),1)}]},n0.add(L))});let{w:M,d:T}=Sn,D=i.localToWorld(new X(Sn.x,0,Sn.z)),Q=new X(1,0,0).transformDirection(i.matrixWorld),N=new X(0,0,1).transformDirection(i.matrixWorld),F=new ke(Q.x,Q.z).normalize();cn.c.value.set(D.x,D.z,F.x,F.y),cn.half.value.set(M/2+.06,T/2+.06),uo&&(uo.uniforms.uStoneFrame.value.copy(cn.c.value),uo.uniforms.uStoneHalf.value.set(M/2,T/2));let _=i.localToWorld(new X((mt.x[0]+mt.x[1])/2,0,(mt.z[0]+mt.z[1])/2));if(cn.hc.value.set(_.x,_.z,F.x,F.y),cn.hh.value.set((mt.x[1]-mt.x[0])/2-.42,(mt.z[1]-mt.z[0])/2-.42),uo&&(uo.uniforms.uHomeFrame.value.copy(cn.hc.value),uo.uniforms.uHomeHalf.value.copy(cn.hh.value)),y){y.updateWorldMatrix(!0,!1);let L=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),P=i.matrixWorld.clone().invert().multiply(y.matrixWorld),H=L.attributes.position,G=new X,O=new X,U=[],J=-1e9,q=1e9;for(let V=0;V<H.count;V+=3){if([0,1,2].every(te=>(G.fromBufferAttribute(H,V+te).applyMatrix4(P),k0.old(G.x,G.y,G.z))))continue;let ee=0,oe=0;for(let te=0;te<3;te++)G.fromBufferAttribute(H,V+te).applyMatrix4(P),ee+=G.x/3,oe+=G.z/3;if(!(ee>1.3&&ee<3.16&&oe>.62&&oe<1.56)){U.push(V);continue}for(let te=0;te<3;te++)O.fromBufferAttribute(H,V+te).applyMatrix4(y.matrixWorld),J=Math.max(J,O.y),q=Math.min(q,O.y)}if(J>-1e8){let V=new et;for(let[$,Z]of Object.entries(L.attributes)){let ie=new Z.array.constructor(U.length*3*Z.itemSize);U.forEach((de,re)=>ie.set(Z.array.subarray(de*Z.itemSize,(de+3)*Z.itemSize),re*3*Z.itemSize)),V.setAttribute($,new we(ie,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=V,q-=.23;let ee=J-q,oe=Vu(M,ee,T);oe.applyMatrix4(new je().makeBasis(Q,new X(0,1,0),N).setPosition(D.x,q+ee/2,D.z)),oe.applyMatrix4(y.matrixWorld.clone().invert());let ae=y.material.clone();nc(ae,Ft,Bt,xo,ao),Ku(ae);let te=new Ce(oe,ae);te.name="IQ_door_step_stone",te.castShadow=y.castShadow,te.receiveShadow=y.receiveShadow,te.userData={...y.userData},te.position.copy(y.position),te.quaternion.copy(y.quaternion),te.scale.copy(y.scale),y.parent.add(te)}let W=Fn.find(V=>V.tint&&V.frame===me.materials.doorStep);if(W){let V=y.geometry.index?y.geometry.toNonIndexed():y.geometry,ee=V.attributes.position,oe=i.matrixWorld.clone().invert().multiply(y.matrixWorld),ae=new X,te=[],$=[];for(let Z=0;Z<ee.count;Z+=3){let ie=0,de=0,re=0,he=1e9;for(let Se=0;Se<3;Se++)ae.fromBufferAttribute(ee,Z+Se).applyMatrix4(oe),ie+=ae.x/3,de+=ae.y/3,re+=ae.z/3,he=Math.min(he,ae.y);(ie>W.x[0]-.08&&ie<W.x[1]+.08&&re>W.hinge[1]-.105&&re<W.hinge[1]+.035&&he>W.y[0]-.025&&de>W.y[0]+.01?$:te).push(Z)}if($.length){let Z=Ae=>{let Se=new et;for(let[Be,xe]of Object.entries(V.attributes)){let Te=new xe.array.constructor(Ae.length*3*xe.itemSize);Ae.forEach((Me,se)=>Te.set(xe.array.subarray(Me*xe.itemSize,(Me+3)*xe.itemSize),se*3*xe.itemSize)),Se.setAttribute(Be,new we(Te,xe.itemSize,xe.normalized))}return Se},ie=Z(te),de=Z($);for(let Ae of[ie,de])Ae.computeBoundingSphere(),Ae.computeBoundingBox();V!==y.geometry&&V.dispose(),y.geometry.dispose(),y.geometry=ie;let re=y.material.clone();re.onBeforeCompile=y.material.onBeforeCompile,re.customProgramCacheKey=y.material.customProgramCacheKey,re.color.multiply(new lt(...W.tint)),re.name=y.material.name+"_frame";let he=new Ce(de,re);he.name="IQ_rear_door_frame",he.castShadow=y.castShadow,he.receiveShadow=y.receiveShadow,he.userData={...y.userData},he.position.copy(y.position),he.quaternion.copy(y.quaternion),he.scale.copy(y.scale),y.parent.add(he),bc(de)}}bc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(Za.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=t.getObjectByName(me.nodes.island),y=new ct().setFromObject(i||t);ho.init(y)}if(window.S=Ue,window.RENDERER=Ne,window.CAM=ze,window.CTRL=kf,window.PHYS={Wind:ii,Grass:ho,Tree:eo,Cloth:vt,Part:s0},T2(!0),Je.halve0=performance.now(),He){let i=[];M0(Ue,y=>i.push(y),oa);for(let y of i)Qi(y,1024)&&await kn()}Je.halve=performance.now();let I=Rn&&Rn.length?Gp(Ue,Rn):[],E=ea&&ea.length?Op(ea):null,x=i=>!!i.material?.name?.includes(me.substrings.bark),b=i=>!!i.userData.sashRanges||(i.name===me.nodes.island||i.parent?.name===me.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===vt.mesh||i===vt.pending;if(ar&&lr&&!Xe.has("fulldetail")){ti=ff(Af(Ue,1500,b));for(let{o:i}of ti)(x(i)||i.name===me.nodes.island||i.parent?.name===me.nodes.island)&&(i.userData.keepThin=0)}xf=UA(Za,me),yf=[...xf,...ni.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],Yc&&(Yc.geometry.computeBoundingBox(),yf.push({mesh:Yc,drift:.35}));{let i=t.getObjectByName(me.nodes.house);i&&(i.updateWorldMatrix(!0,!1),ri=gs(i.matrixWorld))}Ue.traverse(i=>{let y=Ic(i,me);y&&So.add(i,y)});let w=ga(Ue,new Set([(vt.mesh||vt.pending)&&(vt.mesh||vt.pending).geometry,...I.map(i=>i.geometry)]));if(console.info(`memory: ${(w/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),Ao.has("warp")){let i=Jc,y={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},B=S=>{Object.assign(S.uniforms,y);let R=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${R?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let R=S.onBeforeCompile,k=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(z,M)=>{R&&R(z,M),B(z)},S.customProgramCacheKey=()=>k()+"-warp",S.needsUpdate=!0};Ue.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let R of Array.isArray(S.material)?S.material:[S.material])C(R);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new us({depthPacking:fs}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let p=Xp;if(p&&(Ue.add(p),No.push(p),So.add(p,1),Sr.add(p)),uo&&Ao.has("grass")){let i=Qd(so,ho,o,Gt?.footprint,na.island);if(Cn(i.material,Ft,Bt,ao,{leafy:!0}),Ue.add(i),No.push(i),So.add(i,Ic(i,me)),Xe.get("turf")!=="0"){let B=uo.uniforms.uGroundBox.value;ts=mm(He?"phone":"desk",{...uo.uniforms,...s0.uniforms,uGardenBrush:po(),uTurfSun:Ft,uWt:io.t,uWindMean:io.spd,uGustDir:io.gust,uGrassLean:ho.uLean,uGrassFlut:ho.uFlut,uGrassTex:ho.uTex,uGrassMin:ho.uMin,uGrassSize:ho.uSize,uShMatrix:Bt.matrix,uShMap:Bt.map,uShSize:Bt.size,uShOn:Bt.on,uShLite:Bt.lite},hm(B,so,(C,S)=>Oa(C,S,o,Gt?.footprint)),B),Ue.add(ts.group),No.push(ts.group),ht&&(window.TURF=ts)}let y=o&&Dd(so,ho,o,He);y&&(Cn(y.material,Ft,Bt,ao,{turf:!0}),Ue.add(y),No.push(y),wf.add(y),So.add(y,Ic(y,me)));{let B=Yd(so,Mr.level.value,(C,S,R)=>Oa(C,S,o,Gt?.footprint)<R,He,Gt?.SEAT);Cn(B.material,Ft,Bt,ao),Ue.add(B),No.push(B),So.add(B,.05),He&&Tn.push(B)}{let B=tu(so,{level:Mr.level,time:io.t},He);Cn(B.material,Ft,Bt,ao,{leafy:!0}),Ue.add(B),No.push(B),B.userData.lod={near:B.geometry.index,far:new we(new B.geometry.index.array.constructor(0),1),on:"near"},t0.add(B),Tn.push(B);let C=ou(so,{level:Mr.level},He);C.userData.lod={near:C.geometry.index,far:B.userData.lod.far,on:"near"},Ue.add(C),No.push(C),t0.add(C),Tn.push(C)}}(async()=>{Xt({type:"stage",stage:"warming"});let i=Promise.resolve(null);Gt&&(i=Gt.build().catch(T=>(console.error("station failed",T),null)));try{await g()}catch(T){console.error("meadow",T),er("The meadow could not load.");return}let y=await i;Gt&&y&&(Sr.add(Gt.picnic),Sr.add(Gt.seat)),await sr(),Sr.update(ze),wf.update(ze),t0.update(ze);let B=JA(Ve,Ue,ze,{hides:ri?.from(ze.position)?(T,D)=>!D.userData.houseWarp&&ri.hides(T):null,boxes:T=>So.boxesNow(T)});try{await Po.prepare(Ue,ze,B.now,XA(Ne,Ue,rs.light))}catch(T){console.warn("compileAsync",T)}Je.compiled=performance.now();let C=[];if(M0(Ue,T=>{!T.isDataTexture&&!T.isVideoTexture&&!T.isCubeTexture&&T.version&&T.image?.width&&T.image?.height&&T.image.complete!==!1&&C.push(T)}),await YA(Ne,C,T=>Xt({type:"stage",stage:"warming",frac:.415+.15*T})),Je.uploaded=performance.now(),Je.programs=await ZA(Ne,sr),Je.bindings=performance.now(),!Xe.has("capture")){let T=u.filter(D=>D.visible&&!D.isSkinnedMesh&&!D.geometry.userData.dynamic&&!Array.isArray(D.material)&&D.geometry.attributes.position?.count>=16e3);if(T.length){let D=Q=>Xt({type:"stage",stage:"warming",frac:.565+.185*Q});await S0(Ve,Ne,Ue,new Ot,T,"island",null,D).catch(Q=>console.warn("island staging",Q))}}Je.staged=performance.now(),Xt({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(T=>requestAnimationFrame(T));let S=performance.now();Pf(),Je.warm=[Math.round(performance.now()-S)],Xt({type:"stage",stage:"warming",frac:.94});let R=jA(Ne.getContext());if(vt.pending){let T=vt.pending;await vt.prepare(T,sr),vt.pending=null;let D=B1(N=>Cn(N,Ft,Bt,ao));if(await Po.prepare(Ue,ze,[D]),Ue.add(D),No.push(D),Sr.add(D),He&&(D.castShadow=!1,Tn.push(D)),!T.castShadow){let N=C1(vt);N&&(Ue.add(N),Tn.push(N))}let Q=T.userData.lodPending;if(Q&&ar){T.userData.lodPending=null;for(let N of["near","far"])Q[N]&&(Q[N]=vt.line.thin(Q[N]));T.userData.lod={near:Q.near,far:Q.far,on:"near"},T.geometry.setIndex(Q.near),ar.add(T)}}await R,Xt({type:"stage",stage:"warming",frac:1}),await sr(),Je.warmed=performance.now(),Q0(Ue,Ne,oa),setTimeout(()=>Q0(Ue,Ne,oa),15e3),Je.ready=performance.now(),setTimeout(()=>$A(Ne,B.later,T=>Po.prepareOne(T,Ue,ze)).then(T=>{Je.allPrograms=[T,performance.now()]},T=>console.warn("later shaders",T)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let T=document.querySelector("meta[name=rooms]")?.getAttribute("content");T&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:T,fetchPriority:"low"}))},4e3),Gt&&y&&import("./host-LUHVX6R7.js").then(({createSeat:T})=>{Zt=T({renderer:Ne,camera:ze,scene:Ue,station:Gt,sea:zn,pano:cr.panoTex,onChange:D=>{es.setQuiet(D),D||(ze.fov=dn.fov0,ze.updateProjectionMatrix(),An.releaseMovement(),An.syncFromCamera())}}),ht&&(window.FISHSEAT=Zt),Zt&&Xe.get("fish")==="seat"&&Zt.sit()}).catch(T=>console.warn("the fishing seat did not load",T)),Gt&&ht&&(window.STATION=Gt);let k=(T,D)=>Math.round(Je[D]-Je[T]);console.info(`load: fetch ${k("t0","fetched")} ms, parse ${k("fetched","parsed")} ms, build ${k("parsed","visited")} ms, finish ${k("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let z=document.getElementById("loading");if(z.style.opacity=0,setTimeout(()=>z.remove(),700),Xt({type:"ready"}),R2.ready(),ar&&!Xe.has("fulldetail")&&Ih(Ue),f0.ready(),ht&&Xe.get("off")){let T=new Set(Xe.get("off").split(","));if(T.has("post")&&k2(!1),T.has("mirror")&&(dt.noMirror=!0),T.has("shadow")&&(Ne.shadowMap.enabled=!1),T.has("meadow"))for(let{mesh:D}of Zo)D.visible=!1;T.has("tree")&&Ue.traverse(D=>{D.isMesh&&D.geometry.attributes._tree_id&&(D.visible=!1)}),T.has("water")&&zn&&(zn.visible=!1),console.info("off: "+[...T].join(", "))}if(os.loadAsync("./fish.glb?v="+Sf).then(T=>{let D=null;T.scene.traverse(Q=>{Q.isMesh&&!D&&(D=Q)}),D&&es.leap.setModel(D)}).catch(T=>console.warn("fish.glb did not load; no fish leaps",T)),E){for(let T of E)So.has(T.o)&&(T.corners=T.positions.slice());Je.lightenPending=!0,Up(E,{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,ratio:.04,error:.4,fine:{errors:z5,moving:ea.filter(T=>T.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||T===vt.mesh||T===vt.pending)}}).then(T=>{Je.mirrorFar=T;for(let D of E)D.o.userData.lod&&Ef.add(D.o),D.corners&&(So.levelsOf(D.o,D.corners),D.corners=null);console.info("mirror levels (desktop): "+T.map(D=>`${D[0]} ${D[1]} -> ${D[2]}`).join("; ")+` in ${T[0]?T[0][3]:0} ms`)},T=>console.warn("mirror levels failed; the mirror keeps every triangle",T)).finally(()=>{Je.lightenPending=!1})}let M=()=>{if(!ti)return;let T=Af(Ue,1500,Q=>b(Q)||ti.some(N=>N.o===Q)).filter(Q=>Q.geometry.attributes.position.array),D=vt.mesh?.userData.lod?[vt.mesh]:[];qp([...ti,...ff([...T,...D])],{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,each:Q=>{Q.o.userData.lod.fine&&n0.add(Q.o),So.has(Q.o)&&So.levelsOf(Q.o,Q.positions)}}).then(Q=>{Je.eyeLevels=Q,console.info("eye levels (phone): "+Q.map(N=>N.join(" ")).join("; ")+` in ${Q.ms} ms`)},Q=>console.warn("no eye levels; the near ones stay",Q))};if(Rn?.length||M(),Rn&&Rn.length){Je.lightenPending=!0;let T=(vt.mesh||vt.pending)&&(vt.mesh||vt.pending).geometry;Wp(Rn,I,{workerUrl:new URL("./simplify-worker.js?v="+jo,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([T])}).then(D=>{Je.lightened=D;for(let Q of Rn)Q.userData.lod&&(ar.add(Q),So.levelsOf(Q));console.info("lightened (phone): "+D.map(Q=>`${Q[0]} ${Q[1]} -> ${Q[2]} near / ${Q[3]} far tris`).join("; ")+` in ${D[0]?D[0][4]:0} ms`)},D=>{console.warn("lightening failed; the phone keeps every triangle",D),ga(Ue,new Set([(vt.mesh||vt.pending)&&(vt.mesh||vt.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),M()})}if(fn.readyAt||(fn.readyAt=performance.now()),He){let T=new no,D=new je,Q=new Yt;vt.seen=()=>{let N=vt.mesh;return!N||N.castShadow||!N.visible?!!N&&N.castShadow:(N.geometry.boundingSphere||N.geometry.computeBoundingSphere(),Q.copy(N.geometry.boundingSphere).applyMatrix4(N.matrixWorld),Q.radius+=1,D.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse),T.setFromProjectionMatrix(D),T.intersectsSphere(Q))}}Xe.get("tier")==="phone"&&un.wholeLadder()})()},e=>{ki(pf),console.error("island_world.glb failed to parse",e),er("The island could not load.")});var Q2=!0,Po=rp({renderer:Ne,samples:ht&&+Xe.get("msaa")||(He&&!Qf?4:2),halfKuwahara:!1});A2=!0;KA(Po.target);ht&&(window.POST=Po);var R2=Zm({renderer:Ne,scene:Ue,extraTextures:oa,build:jo,overlay:Xe.has("stats"),tier:()=>({memory:He,touch:document.body.classList.contains("touch"),applied:fn.applied,ladderOn:fn.on}),load:()=>Je,targets:()=>{let e=Ne.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...Po.targets()),zn){let n=zn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return rs.light&&rs.light.shadow.map&&t.push({name:"shadow",w:rs.light.shadow.mapSize.x,h:rs.light.shadow.mapSize.y,bpp:8}),a0.cache&&t.push({name:"shadow cache",w:a0.cache.width,h:a0.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(io.on=!1);x2();function k2(e){Q2=e}var{SUN:rs,placeSun:J5,setLiveLight:T2,updateShadowMapSize:X5,updateShadowUniforms:$5}=mp({scene:Ue,oilSun:Ft,plasterLive:ao,visibleSunOn:Rf,shadow:Bt,knobs:dt}),a0=pp({renderer:Ne,light:rs.light,knobs:dt});ht&&(window.SHADOW_CACHE=a0);{let e=Ne.shadowMap,t=e.render,n=eo,o=new ke,r=n.uBranch.value.map(()=>new ke);e.render=function(...a){if(!(He&&dt.shadowHold&&dt.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let f=n.uFlutter.value,l=[gt.heave.value,gt.roll.value,gt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((m,u)=>{r[u].copy(m),m.set(0,0)}),n.uFlutter.value=0,gt.heave.value=gt.roll.value=gt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((m,u)=>m.copy(r[u])),n.uFlutter.value=f,[gt.heave.value,gt.roll.value,gt.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:X,MathUtils:Ct,camera:ze,FLY:dn,setCamMode:v2,restoreHero:Df,LOOKAT:Tf,HOME_DROP:h2,postMat:Po.material,Wind:ii,WIND:io,placeSun:J5,HORIZON:k5,applyHorizon:g2,COLLIDE:Dn,groundY:so,windowVariants:vc,TERRAIN_PROFILE:as,setPainterly:k2,setLiveLight:T2,VISIBLE_SUN:A0,BUILD:jo})}var Z5=document.getElementById("fps"),df=0,hf=performance.now(),ta=performance.now(),Zr=0,oi=0,$a=Qr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{ta=performance.now()},{passive:!0});var e2=0,$c=performance.now(),mf=new X;function D2(){if(!Oe.door||Oe.state==="ready"||Oe.pending||Xe.has("nohouse"))return;ze.getWorldDirection(mf);let e=!1;for(let t of Oe.doors){let n=t.x-ze.position.x,o=t.z-ze.position.z,r=Math.hypot(n,o);r>30||Math.abs(ze.position.y-t.y)>3||(Oe.state==="idle"&&r<20&&Oe.prefetch(),r<4.5&&n*mf.x+o*mf.z>.35*r&&(e=!0))}Oe.byDoor=e,e?Dr().show(Oe.state==="failed"?"try again":QA.in,()=>{dn.on||v2("fly"),An.releaseMovement(),Oe.pending=!0,Dr().show("0%",null),Oe.state==="failed"&&(Oe.state="idle"),Oe.load()}):Dr().hide()}var Zc=e1(Ne.getContext()),t2={position:new X,rotation:new Kt,projection:new je,w:0,h:0,remember(){this.position.copy(ze.position),this.rotation.copy(ze.quaternion),this.projection.copy(ze.projectionMatrix),this.w=Ne.domElement.width,this.h=Ne.domElement.height},unchanged(){return this.w===Ne.domElement.width&&this.h===Ne.domElement.height&&this.position.distanceToSquared(ze.position)<1e-8&&1-Math.abs(this.rotation.dot(ze.quaternion))<1e-10&&this.projection.equals(ze.projectionMatrix)}};Ne.setAnimationLoop(e=>{if(!Je.ready)return;let t=window.SCROLL;if(t?.busy&&(ta=performance.now(),t.inside)){oi=Zr=0,$c=ta,t.frame(e);return}let n=Zc.ready(),o=performance.now(),r=Oe.pending&&Oe.state==="loading";if(r&&(Dr().show(Math.min(99,Math.round(100*Oe.progress))+"%",null),(!n||!un.resizePending)&&t2.unchanged()&&(Zc.slow||Oe.view?.covered(ze)))){oi=Zr=0,$c=o;return}An.active()&&(ta=o);let a=!(Zt&&Zt.busy)&&o-ta>($a?2e4:2e3),f=dt.dragFps!==!1&&o-ta<400,m=a&&window.HOUSE_WALK?.cat?.inAction()?$a?1e3/30:1e3/60:$a?1e3/20:1e3/30,u=r?1e3/12:a?m:$a&&!f?1e3/30:0;if(ht&&(window.__rest={idle:a,minInterval:u,sinceInput:Math.round(o-ta),touch:$a}),e>0||(e=o),u||(Zr=0),u){if(e<Zr-4)return;Zr=e-Zr>u?e+u:Zr+u}let A=performance.now(),c=oi?e-oi:A-$c;oi=e;let s=c/1e3,d=Math.min(s,a?1/15:1/30),h=Math.min(s,.1);fn.on&&fn.readyAt&&A-fn.readyAt>3e3&&!a&&!r&&un.tierStep(c,A,$a?40:20),fn.readyAt&&R2.frame(c),$c=A,io.on&&(e2+=d,ii.step(d),ho.step(d),eo.step(d),vt.step(d)),io.t.value=e2,cr.update(h),es.update(h),i0.update(h),n&&z2(),Zt&&Zt.busy?Zt.tick(h):(dn.on?w2(h):E2(h),D2(),ra.tick(h)),s0.update(ze.position,A/1e3),A-hf>=500&&(Z5.textContent=`${Math.round(df*1e3/(A-hf))} fps \xB7 wind ${ii.U.toFixed(1)} m/s`,df=0,hf=A),!dn.on&&!(Zt&&Zt.busy)&&(kf.update(),y2(null)),Zt&&Zt.near(ze.position),n&&(df++,Pf(e),t?.busy&&t.after(d),Oe.state==="loading"||Oe.state==="idle"&&Oe.byDoor?(t2.remember(),Zc.submitted()):Zc.clear())});var e0=!0,o2=-1,n2=0,Cf=0;function z2(){un.resizeForFrame()&&(ze.aspect=innerWidth/innerHeight,dn.fov0=p2(ze.aspect),Zt?.busy||(ze.fov=dn.fov0),g2())}function Pf(e=performance.now()){un.resizePending&&z2(),window.HOUSE_WALK?.cat?.advance(e),Cf++;let t=.5*Ne.domElement.height*Math.abs(ze.projectionMatrix.elements[5]),n=ss.update(Math.hypot(ze.position.x-eo.cx,ze.position.z-eo.cz),t);if(ss.main(),He){o0.update(ze);let l=ar.update(ze),m=performance.now();(dt.shadowHold&&dt.shadowEveryFrame!==!0?l||Math.abs(n-o2)>.05||m-n2>4e3:dt.shadowEveryFrame!==!1||(Cf&1)===1)&&(e0=!0,o2=n,n2=m),Ne.shadowMap.autoUpdate=!1,Ne.shadowMap.needsUpdate=e0,e0=!1}Sr.update(ze)&&(e0=!0),dt.eyeLevel!==!1&&(Ef||n0)?.eye(ze,t,dt.eyePx),wf.update(ze),t0.update(ze);for(let l of ni)l.update(ze);ai&&ai.updateCamera(ze,Mr.level,Zt?.busy,Zt&&Gt.SEAT),X5(),$5(),mh(io.t.value),l0.value=dt.lodOff?0:1,dt.mirrorKeep!==void 0&&(Hf.value=dt.mirrorKeep),C0(ze,1,l0.value>=.5,dt.lodRangeOff),Nf.update(ze),ts?.update(ze,Ne);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:Oe.byDoor)&&dt.doorView!==!1&&Oe.view,a=dt.roomView!==!1&&o?.windows,f=Zt?.seated&&!He&&Ne.shadowMap.autoUpdate&&dt.bankShadows!==!1&&gp(ze,Ft.value,eo);try{if(f)for(let m of If)m.castShadow&&(uf.push(m),m.castShadow=!1);let l=dt.sightLines===!1?null:xf;r&&r.begin(ze,zn,Zo,ni,l),a&&a.begin(ze,o.doors,Ne.shadowMap,No,zn,Zo,ni,dt.roomInMirror?null:Tn,dt.roomRanges!==!1,l,Oe.view,dt.storeys!==!1?o.storeys:null),dt.turfCut!==!1&&ts?.cut(u2(ze)),Q2?Po.render(Ue,ze,dt):Ne.render(Ue,ze)}finally{for(;uf.length;)uf.pop().castShadow=!0;Q5(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=Pf;ht&&(window.BODIES=So);window.STEP=e=>{dn.on?w2(e):E2(e),D2()};window.HOUSE=Oe;r2();
