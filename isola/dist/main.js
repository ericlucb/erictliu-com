import{A as e0,B as t0,C as $i,D as s1,E as i1,F as Zi,G as c1,H as l1,I as f1,J as o0,K as A1,L as Sr,M as Wa,N as Ua,O as ec,P as m1,Q as tc,T as p1,Y as g1,_ as v1,a as $n,aa as r0,b as wt,ba as x1,c as t1,ca as y1,d as $r,da as w1,ea as E1,fa as b1,g as xe,ga as B1,h as Mt,i as Zr,ia as qa,j as o1,ja as a0,ka as oc,l as tn,la as s0,ma as I1,n as on,na as C1,o as mo,oa as nc,p as Tn,pa as S1,qa as rc,t as ji,u as Dn,v as n1,w as Ji,x as r1,y as a1,z as fn}from"./chunk-HVKDXDQF.js";import{a as Xi,b as Zl,c as u1,d as n0,e as d1,f as h1}from"./chunk-HOPYS33Z.js";import{$ as _A,A as No,Ab as Yi,B as Fa,Ba as NA,Bb as Xn,C as kn,Ca as yt,Cb as $A,D as bA,Da as Wi,E as BA,Ea as Ui,F as IA,Fa as ho,Fb as ZA,G as CA,Ga as Po,H as SA,Hb as Oa,I as MA,Ia as PA,J as RA,Ja as qi,K as QA,Ka as Xr,Kb as Xl,L as Kl,La as Ut,Lb as e1,M as kA,Ma as GA,Mb as $l,Na as OA,Nb as Ke,Oa as Pa,Pa as WA,Qa as Jn,S as Jr,T as Br,U as Bo,Ua as To,V as TA,W as DA,Wa as UA,X as zA,Ya as qA,Z as Ha,Za as VA,_ as Yl,a as Kr,aa as Dt,b as Yr,ba as ke,bb as KA,c as dA,ca as Ir,cb as jl,d as hA,db as YA,e as mA,eb as jA,f as Vl,fa as vt,fb as Vi,g as nt,ga as Cr,gb as JA,h as pA,ha as LA,i as gA,ia as no,ib as Ki,j as vA,ja as j,jb as $t,k as xA,ka as dt,kb as Jl,l as yA,la as Vt,m as wA,ma as Oi,n as Os,na as et,o as Yn,ob as Ga,pa as Na,q as jn,qa as ct,sa as lt,t as Gt,ta as Ws,ua as Fe,v as Gi,va as FA,w as xo,wa as HA,x as EA,xa as Te,y as jr,ya as ot,z as Ho,za as Be,zb as XA}from"./chunk-URGGDP5H.js";import"./chunk-WOT6VMZA.js";function M1(e,t,n=!0){let o=e.geometry,r=o.attributes._flower_root,a=o.index;if(!r||!a)return null;let s=[],l=[],d=new Map,u=o.attributes.position,f=new j;for(let w=0;w<a.count;w+=3){let B=a.getX(w),v=Math.floor(r.getX(B)/12)*128+Math.floor(r.getZ(B)/12),E=d.get(v);E||(E={box:new dt,indices:[],ordinal:[],far:[],starts:[]},d.set(v,E));let b=t?.get(B);if(b){for(let x=0;x<b.length;x+=3)l.push(w),E.starts.push(w);E.far.push(...b),s.push(...b)}E.ordinal.push(w);for(let x=w;x<w+3;x++){let i=a.getX(x);E.box.expandByPoint(f.fromBufferAttribute(u,i)),E.indices.push(i)}}if(d.size<2)return null;let A=s.length?Uint32Array.from(l):null;A&&o.setIndex(new Fe(new a.array.constructor(s),1));let c=e.matrixWorld.getMaxScaleOnAxis(),m=[];for(let[w,B]of d){let v=new ot;for(let[I,C]of Object.entries(o.attributes))v.setAttribute(I,C);let E=B.indices.length,b=new a.array.constructor(E+B.far.length);b.set(B.indices),b.set(B.far,E),v.setIndex(new Fe(b,1)),v.setDrawRange(0,E),v.boundingBox=B.box,v.boundingSphere=B.box.getBoundingSphere(new Vt);let x=B.box.clone().applyMatrix4(e.matrixWorld).getSize(f);v.boundingSphere.radius=(x.length()*.5+.52)/c;let i=new Be(v,e.material);i.name=e.name+"_field_"+w,i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.updateMatrix(),i.matrixAutoUpdate=!1,i.customDepthMaterial=e.customDepthMaterial,i.castShadow=e.castShadow,i.receiveShadow=e.receiveShadow,i.renderOrder=e.renderOrder,i.userData=e.userData,e.parent.add(i);let y=B.box.clone().applyMatrix4(e.matrixWorld);m.push({mesh:i,ordinal:Uint32Array.from(B.ordinal),offset:E,region:y,far:B.starts.length?Uint32Array.from(B.starts):null,small:!1})}o.boundingSphere||o.computeBoundingSphere();let h=o.boundingSphere.clone().applyMatrix4(e.matrixWorld);function g(w,B){let v=0,E=w.length;for(;v<E;){let b=v+E>>>1;w[b]<B?v=b+1:E=b}return v*3}function p(w){let B=n?o.drawRange.count:1/0,v=w.position.distanceTo(h.center)>h.radius+21;e.visible=v,v&&A&&o.setDrawRange(0,g(A,B));for(let E of m){let{mesh:b,ordinal:x,offset:i,region:y,far:I}=E;if(v){E.small=!!I,b.visible=!1;continue}E.small=I&&y.distanceToPoint(w.position)>(n?E.small?10:13:E.small?15:19);let C=g(E.small?I:x,B);b.geometry.setDrawRange(E.small?i:0,C),b.visible=C!==0}}return{meshes:m.map(w=>w.mesh),update:p}}var Us=2*Math.PI,{sin:An,cos:Va}=Math,ea=e=>e-Math.floor(e),Ka=e=>Math.min(1,Math.max(0,e));function Sg(e){let t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a++)n[a]=t.charCodeAt(a);let o=new Float32Array(n.buffer),r=[];for(let a=0;a<o.length;a+=8)r.push({x:o[a],y:o[a+1],z:o[a+2],n:o[a+3],dx:o[a+4],h:o[a+5],dz:o[a+6],yellow:o[a+7]<0?void 0:o[a+7]>0});return r}async function R1(e,t){let n=e.geometry;if(!n.userData.plants)return!1;let o=new Map,r=Sg(n.userData.plants),a=new j,s=e.matrixWorld.clone().invert(),l=r.length*86,d=new Float32Array(l*3),u=new Float32Array(l*3),f=new Uint16Array(l*2),A=new Uint16Array(l),c=new Uint8Array(l),m=new Uint8Array(l),h=new Uint8Array(l),g=new Uint32Array(r.length*3*80),p=0,w=0,B=0;function v(b,x,i){g[w++]=b,g[w++]=x,g[w++]=i}for(let b of r){let oe=function(ne,ye,ue,Me,Y,le,Ie,_e){let Qe=p++;return a.set(ne,ye,ue).applyMatrix4(s),d[Qe*3]=a.x,d[Qe*3+1]=a.y,d[Qe*3+2]=a.z,u[Qe*3]=x,u[Qe*3+1]=i,u[Qe*3+2]=y,f[2*Qe]=Math.round(65535*Ka(le)),f[2*Qe+1]=Math.round(65535*Ka(Ie)),A[Qe]=Math.round(65535*Ka(Me)),c[Qe]=Y,h[Qe]=N,m[Qe]=Math.round(255*Ka(_e/1.5)),Qe},Z=function(ne,ye,ue,Me,Y){let le=oe(ne,ye,ue,Me,0,0,Y,.74);oe(ne,ye,ue,Me,0,1,Y,1.08),ee>=0&&(v(ee,ee+1,le),v(le,ee+1,le+1)),(Y===0||Y===.61||Y===.95||Y===1)&&$.push(le),ee=le},ve=function(ne,ye,ue,Me,Y,le,Ie,_e){let Qe=Va(ne),tt=An(ne),$e=ye*Qe-ue*tt,Ge=ye*tt+ue*Qe,At=$e*fe+Me*Ae;return oe(q+G*(R*At-L*Ge),W+G*(Me*fe-$e*Ae),V+G*(L*At+R*Ge),1,Y,le,Ie,_e)};B&&!(B%32)&&await t(),B++;let{x,y:i,z:y}=b,I=ea(An(21.92*x+43.17*y)*31415.926),C=ea(I*23.47),S=ea(I*137.16),T=ea(I*317.13)*Us,R=Va(T),L=An(T),M=An(1.13*x+.62*y)*An(.84*y-.45*x),Q=I<.1+.15*Math.max(0,M)?3:I>.96+.1*Math.min(0,M)?4:b.yellow??C>.5?2:1,k=Q===4,D=Q===2,F=Q===3,z=b.n&&b.h/b.n>.13&&b.h/b.n<.65,H=(z?b.h/b.n:.32+.1*C)*(.96+.28*(S-.42)+.068*M+(k?.19:D?-.04:F?-.08:0)),G=(.046+.018*C)*Ka(H*3.8+.14)*(k?.66:F?.77:D?.87:1),N=Math.round(255*Ka(H*2.45)),P=z?Math.min(.76,.57*H/Math.max(.001,Math.hypot(b.dx,b.dz)/b.n)):0,O=z?b.dx*P/b.n:.07*R,K=z?b.dz*P/b.n:.07*L,U=(k?.07:.022)+.012*C,q=x+O+R*U,W=i+H,V=y+K+L*U,te=p,ae=[],$=[];o.set(te,ae);let ee=-1;for(let ne of[0,.32,.61,.82]){let ye=ne*ne,ue=ne*(1.16-.16*ne),Me=k?.028*ye:U*ye,Y=x+O*ue+R*Me,le=i+ne*H,Ie=y+K*ue+L*Me;if(Z(Y,le,Ie,ye,ne),ne===0||ne>.7)continue;let _e=T+(ne<.5?2.56:-.42)+S*.8,Qe=Va(_e),tt=An(_e),$e=(ne<.5?.096:.072)*(.71+.49*C),Ge=(ut,rt,kt,_t)=>oe(Y+(Qe*ut-tt*rt)*$e,le+kt*$e,Ie+(tt*ut+Qe*rt)*$e,ye,6,.5+rt*1.98,ut,_t),At=Ge(0,0,0,.67),mt=Ge(.51,-.24,.37,.87),de=Ge(.52,0,.31,1.18),Ue=Ge(.55,.22,.4,.74),We=Ge(1,0,.73+S*.19,1.21);ae.push(At,mt,We,At,We,Ue),v(At,mt,de),v(At,de,Ue),v(mt,We,de),v(de,We,Ue)}k&&(Z(q-.073*R,W+.002,V-.073*L,.86,.91),Z(q-.046*R,W+.026,V-.046*L,.96,.95),Z(q-.022*R,W+.014,V-.022*L,.995,.98)),Z(q,W,V,1,1);for(let ne=1;ne<$.length;ne++){let ye=$[ne-1],ue=$[ne];ae.push(ye,ye+1,ue,ue,ye+1,ue+1)}let he=k?1.85+.28*C:.108+.5*ea(I*52.1),fe=Va(he),Ae=An(he),me=ve(0,0,0,-.145,7,.5,0,.68),Ce=p;for(let ne=0;ne<5;ne++)ve(ne*Us/5,.306,0,.066,7,ne/4,1,.89+.19*An(ne*3+T));for(let ne=0;ne<5;ne++)v(me,Ce+ne,Ce+(ne+1)%5);let De=k||D||F?5:8,Se=k?1.25:D?.71:F?.28:.31+.12*S,se=ve(0,0,0,0,Q,.5,0,.73),ge=[];for(let ne=0;ne<De;ne++){let ye=I*Us+Us*ne/De,ue=.91+.167*ea(I*27+9.13*ne),Me=(F?.335:k?.548:D?.5:.271)*ue,Y=Se*(.77+.47*ea(ne*4.31+17*I)),le=.99+.161*Va(ye+T-.45)+.103*An(ne*71.3+I),Ie=(mt,de,Ue,We)=>ve(ye,mt*ue,de*Me,Ue,Q,.5+.5*de,mt,We*le),_e=Ie(.43,-.89,.39*Y,.85),Qe=Ie(.45,.91,.42*Y,.98),tt=Ie(.748,-1,.8*Y+.09,1.12),$e=Ie(.787,.98,.82*Y+.073,.96),Ge=Ie(.96,-.491,Y+.032,1.18),At=Ie(1,.4,.906*Y,1.02);if(ge.push(tt,At),D||k){let mt=Ie(.591,0,.34*Y,.81);v(se,_e,mt),v(se,mt,Qe),v(_e,tt,mt),v(tt,Ge,mt),v(mt,Ge,At),v(mt,At,$e),v(mt,$e,Qe)}else v(se,_e,Qe),v(_e,tt,Ge),v(_e,Ge,Qe),v(Qe,Ge,At),v(Qe,At,$e)}for(let ne=0;ne<ge.length;ne++)ae.push(se,ge[ne],ge[(ne+1)%ge.length]);let re=ve(0,0,0,0,5,.5,.5,.48),ce=ve(0,0,0,k?.53:D?.302:.244,5,.5,.5,1.19),pe=p,Re=k?5:D?6:8,ze=k?.107:D?.163:.193+.022*C,He=k?.344:D?.192:.122;for(let ne=0;ne<Re;ne++){let ye=Us*ne/Re;ve(ye,ze,0,He+.025*(ne%2),5,.5+.5*Va(ye),.5+.5*An(ye),.89+.137*An(ye))}for(let ne=0;ne<Re;ne++){let ye=pe+ne,ue=pe+(ne+1)%Re;v(ce,ye,ue),v(re,ue,ye)}}if(p>l||w>g.length)throw Error("Flower field exceeded its bounds");let E=(b,x,i,y=!1)=>n.setAttribute(b,new Fe(x.subarray(0,p*i),i,y));return E("position",d,3),E("_flower_root",u,3),E("uv",f,2,!0),E("_flower_flex",A,1,!0),E("flowerForm",c,1),E("flowerWind",h,1,!0),E("flowerTone",m,1,!0),n.deleteAttribute("normal"),n.setIndex(new Fe(p<=65535?Uint16Array.from(g.subarray(0,w)):g.subarray(0,w),1)),n.computeBoundingBox(),n.computeBoundingSphere(),o}var Q1=`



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
`;var Mg=.35,Rg=.7,qs={top:7.75,fall:.812,ridge:-3.52};function Qg(e=0){let t=Mg+e,[n,o]=wt.x,[r,a]=wt.z,s=Math.SQRT1_2,l=Math.hypot(1,qs.fall),d=[[1,0,0,o-t],[-1,0,0,-n-t],[0,0,1,a-t],[0,0,-1,-r-t],[0,-1,0,-.05]];for(let u of[1,-1])for(let f of[1,-1]){let A=u>0?o-t:n+t,c=f>0?a-t:r+t;d.push([u*s,0,f*s,s*(u*A+f*c-Rg)])}for(let u of[1,-1])d.push([0,1/l,u*qs.fall/l,(qs.top-1.3*e+u*qs.fall*qs.ridge)/l]);return d}var kg=.55;function Vs(e,t=0){let n=t?null:Vs(e,kg),o=new Ir().setFromMatrix4(e),r=new j().setFromMatrixPosition(e),a=new j,s=Qg(t).map(([w,B,v,E])=>(a.set(w,B,v).applyMatrix3(o),[a.x,a.y,a.z,E+a.dot(r)])),l=s.length,d=new Float64Array(l),u=Float64Array.from(s.flat()),f=e.clone().invert(),A=0,c=0,m=0;function h(w){if(a.copy(w).applyMatrix4(f),a.x>wt.x[0]-.1&&a.x<wt.x[1]+.1&&a.z>wt.z[0]-.1&&a.z<wt.z[1]+.1)return!1;n?.from(w),A=w.x,c=w.y,m=w.z;for(let B=0;B<l;B++)d[B]=s[B][0]*A+s[B][1]*c+s[B][2]*m-s[B][3];return!0}function g(w,B,v){let E=0,b=1;for(let x=0,i=0;x<l;x++,i+=4){let y=d[x],I=u[i]*w+u[i+1]*B+u[i+2]*v-u[i+3];if(y>0){if(I>=0)return!1;let C=y/(y-I);C>E&&(E=C)}else if(I>0){let C=y/(y-I);C<b&&(b=C)}if(E>=b)return!1}return!0}function p({min:w,max:B}){if(!g((w.x+B.x)/2,(w.y+B.y)/2,(w.z+B.z)/2))return!1;for(let v=0;v<8;v++)if(!g(v&1?B.x:w.x,v&2?B.y:w.y,v&4?B.z:w.z))return!1;return!0}return{from:h,hides:p,through:g,solid:!0,self:n}}var{cos:ac,sin:Ya,abs:k1,PI:Tg}=Math,Zn=-1.921;function T1(e,t,n){function l(f,A,c,m,h,g,p=.004){let w=xe(...f),B=xe(...A).sub(w),v=B.length();B.normalize();let E=(k1(B.y)>.92?xe(0,0,1):xe(0,1,0)).cross(B).normalize(),b=B.clone().cross(E),x=c/2,i=m/2,y=p,I=[[-x,-i+y],[-x+y,-i],[x-y,-i],[x,-i+y],[x,i-y],[x-y,i],[-x+y,i],[-x,i-y]],C=Ya(8*g)*.246,S=ac(7*g)*.726,T=(L,M)=>{let[Q,k]=I[M%8],D=w.clone().addScaledVector(B,v*L).addScaledVector(E,Q).addScaledVector(b,k),F=D.z<.798?.63:1,z=.53+.29*(1+k/i)+.18*k1(Q)/x+.06*ac(g);return t(D,h,F*z,v*(L-.5)+C,S+.73*k+.64*Q,-42,g)},R=e.mark().vertex;for(let L=0;L<8;L++)T(0,L),T(1,L);for(let L=0;L<8;L++){let M=R+L*2,Q=R+(L+1)%8*2;e.face(M,Q,M+1,Q+1,!1),L>0&&L<7&&(e.face(R,Q,M,void 0,!1),e.face(R+1,M+1,Q+1,void 0,!1))}for(let L=0;L<16;L+=4){let M=R+L,Q=R+(L+4)%16;e.farFace(M,Q,M+1,Q+1)}e.farFace(R,R+12,R+4,R+8),e.farFace(R+1,R+5,R+13,R+9)}function d(f,A,c,m){e.grid(3,8,(h,g)=>{let p=Mt*h,w=m*(1-.93*g*g*g),B=xe(f+w*ac(p),A+w*Ya(p),c+m*(1.71*g-1.56*g*g)-.001);t(B,g===1?5650464:g>0?13215074:5390387,.95+.31*Ya(p))},!1)}let u=Zn;for(let f of[-1,1]){let A=u+f*.322;l([A,.239,.746],[A,.436,.746],.049,.093,6571570,2),l([A,.386,.738],[A,.386,1.062],.062,.034,7557691,5),l([A,.267,.77],[A,.379,.997],.041,.036,7557691,6),d(A,.252,.793,.007)}l([u-.482,.413,.888],[u+.482,.413,.888],.328,.028,7557691,4),l([u-.478,.504,.769],[u+.478,.504,.769],.031,.153,6571570,1);for(let f of[-1,1]){let A=u+f*.474;l([A,.497,.747],[A,.497,1.023],.036,.177,8476727,f+4),l([A,.59,.74],[A,.59,1.028],.058,.03,9727815,f+7)}l([u-.492,.459,1.038],[u+.492,.459,1.038],.038,.084,8476727,3),l([u-.492,.544,1.038],[u+.492,.544,1.038],.038,.084,8476727,6),l([u-.5,.421,1.042],[u+.5,.421,1.042],.049,.021,6767919,8),l([u-.512,.59,1.043],[u+.512,.59,1.043],.058,.03,9727815,7);for(let f of[-1,1])for(let A of[.461,.536])d(u+f*.466,A,1.057,.006);e.grid(5,21,(f,A)=>{let c=.562+.008*Ya(Tg*A)+.004*Ya(27*f+4*A)+.003*ac(28*A+f),m=xe(u+(f-.5)*.932,c,1.026-.247*A);t(m,n(4732704,6309936,A),.64+.18*Ya(13*f+6*A),2*f-1,A,-85,0)},[3,2])}var{cos:st,sin:Pe,abs:sc,PI:Io}=Math,Dg=[[11827510,16772045,16181980],[10957891,15956095,16762027],[8790839,14762551,16747628],[10170688,16751501,16766393]],i0=[{x:-.312,z:.924,seed:2,buds:[[-.465,.805,.94,-.587,.601,.456,.028,3]],heads:[[-.42,.753,1.036,-.568,.486,.829,.052,1,6,.41],[-.32,.856,.95,-.442,.668,.721,.049,2,7,.26],[-.247,.739,1.073,.13,.327,.95,.061,3,6,.22]],shoots:[[-.122,.686,.002],[-.061,.751,-.042],[-.095,.664,.122],[.075,.717,.055]]},{x:-.028,z:.877,seed:6,buds:[[.024,.78,1.037,.319,.77,.55,.024,0]],heads:[[-.206,.873,.916,-.88,.476,.577,.044,0,7,.26],[-.099,.931,.905,-.216,.656,.84,.059,0,8,.41],[.027,.822,.966,.57,.714,.68,.044,0,6,.47],[-.102,.803,1.046,.098,.391,.95,.056,0,7,.16]],shoots:[[-.101,.787,.055],[.072,.721,-.007],[.095,.661,.069],[-.06,.684,.149],[.038,.652,.136]]},{x:.281,z:.941,seed:9,buds:[[.104,.721,.996,-.409,.744,.47,.034,1],[.427,.752,.924,.561,.843,.219,.027,2]],heads:[[.246,.855,.943,.493,.472,.762,.051,3,6,.4],[.173,.778,1.111,.12,.323,.957,.062,2,7,.24],[.4,.753,1.054,.61,.459,.703,.054,1,6,.49]],shoots:[[-.107,.741,.03],[.067,.752,-.023],[.117,.701,-.015],[.036,.657,.049],[.142,.648,.078]]}],zg=[{x:-.314,z:.92,seed:5.28,buds:[[-.426,.734,1.057,-.676,.51,.726,.033,1]],heads:[[-.363,.828,.94,-.626,.673,.596,.058,0,7,.276],[-.249,.768,1.05,-.298,.474,.886,.049,0,7,.397]],shoots:[[-.091,.717,.044],[-.014,.728,-.04],[-.124,.652,.082],[.069,.658,.113]]},{x:-.032,z:.945,seed:4,buds:[[-.199,.835,.964,-.258,.864,.498,.026,3]],heads:[[-.133,.724,1.097,-.474,.36,.828,.047,1,6,.315],[-.067,.872,.935,-.214,.44,.84,.061,1,7,.376],[.064,.821,1.035,.089,.372,.96,.054,2,8,.23],[.18,.734,1.106,.667,.327,.92,.048,3,6,.42]],shoots:[[-.12,.691,.035],[-.031,.748,-.013],[.072,.752,-.032],[.116,.711,.092],[.033,.676,.095]]},{x:.285,z:.892,seed:8.19,buds:[[.434,.803,.954,.863,.569,.48,.032,0],[.178,.817,.976,-.298,.751,.621,.029,2]],heads:[[.247,.919,.887,-.146,.831,.704,.048,0,7,.29],[.293,.799,1.056,.238,.463,.94,.061,0,8,.31],[.405,.857,.942,.729,.541,.736,.05,0,7,.33]],shoots:[[-.077,.713,.09],[.04,.787,-.006],[.117,.717,.027],[.036,.699,.134],[.152,.634,.052]]}];function ja(e,t,n,o){return r=>{let a=1-r;return e.clone().multiplyScalar(a*a*a).addScaledVector(t,3*a*a*r).addScaledVector(n,3*a*r*r).addScaledVector(o,r*r*r)}}function D1(e,t=[]){let n=[],o=new ct,r=new ct,a=[{vertex:0,near:0,far:0}],s=(v,E,b)=>o.set(v).lerp(r.set(E),b),l=xe(0,0,0),d=0,u=0;function f(v,E,b=1,x=0,i=0,y=0,I=0){let C=e.point(l.set(v.x+d,v.y-u,v.z),E,b);return n.push(Math.round(127*x),Math.round(127*i),y,Math.round(125*Pe(I*19.3))),C}function A(v,E,b,x,i){let y,I,C;e.grid(x,4,(S,T,R)=>{if(!R){y=v(T);let k=v(T+.001).sub(v(T-.001)).normalize();I=k.clone().cross(xe(1,0,.47)).normalize(),C=k.cross(I)}let L=Mt*S,M=E+(b-E)*T,Q=y.clone().addScaledVector(I,M*st(L)).addScaledVector(C,M*Pe(L));f(Q,s(4608817,9349972,T),.86+.26*st(L+.5),2*S-1,T,0,i)},[1,x>7?4:3])}function c(v,E,b,x,i,y,I=!1){let C=st(E),S=Pe(E),T=.59*Pe(y*7),R=Pe(y*3.4)>.26,L=I?R?5276754:9675598:R?7379288:10990417,M=I?4:b>.105?7:5,Q=I?2:4;e.grid(M,Q,(k,D)=>{let F=2*k-1,z=sc(F),_=Pe(Io*(.005+.99*D)),H=.96+.046*Pe(D*27+y)+.043*Pe(D*35+F),G=I?1+.13*Pe(11*D+y)+.086*st(7*D):1,N=x*G*_**(I?.62:.86)*(.54+.97*D)*F*H,P=D*b,O=.218*b*Pe(y*4)*D*D,K=T+.53*Pe(y*6+.7)*D+.128*Pe(7*D+y),U=N*st(K)+O,q=i*D+b*(.26*Pe(D*Io*.97)-.095*D*D)+N*Pe(K)+x*_*(.163*z+.132*Pe(D*8+y)*F),W=v.clone().add(xe(C*P-S*U,q,S*P+C*U));W.z=Math.max(.818,W.z);let V=R?1129520:1327920,oe=(.192+.73*D)*(.93+.15*Pe(y)),te=.61+.28*D+.23*st(E),ae=(I?.98:1.06)*te*(1-.22*F+.14*z+.09*Pe(D*7+y))*(.58+.51*Math.min(1,Math.max(0,(W.y-.54)*6.9)));f(W,s(V,L,oe),ae,F,D,42,y)},[Q,Math.ceil(M/2)])}function m(v,E,b){let[x,i,y,I,C,S,T,R,L,M]=v,Q=M>1,k=xe(Zn+x,i,y),D=xe(I,C,S).normalize(),F=xe(0,1,0).cross(D).normalize(),z=D.clone().cross(F),_=W=>F.clone().multiplyScalar(st(W)).addScaledVector(z,Pe(W)),H=(W,V,oe)=>k.clone().addScaledVector(D,T*V).addScaledVector(_(W),T*oe),G=b*3.81,N=E.clone().lerp(k,.43).add(xe(.03*Pe(b),.024,-.019*st(b*4))),P=ja(E,N,H(0,-1.06,0),k);A(P,.0039,.0027,8,b);let O=Math.atan2(y-E.z,Zn+x-E.x);for(let W=0;W<(Q?1:3);W++){let V=.229+W*.176+.026*Pe(b),oe=.096+.021*st(b*7+W)-.017*W,te=O+(W%2?1:-1)*(1.14+.45*st(b+W));c(P(V),te,oe,oe*(.298-.022*W),.034-.005*W+.022*st(b*6+W),b+2.16*W)}for(let W=0;W<5;W++){let V=G+W*Mt/5,oe=_(V-Io/2);e.grid(4,2,(te,ae)=>{let $=2*te-1,ee=-.195+.255*ae+(Q?.56*ae*ae:-.082*ae*ae),Z=.036+(Q?.388:.516)*Pe(ae*1.78),he=H(V,ee,Z).addScaledVector(oe,T*.15*$*(.04+Pe(ae*Io)));f(he,s(3167288,9083457,ae),te===.5?1.14:.81,$,ae,0,V)},!1)}let[K,U,q]=Dg[R];for(let W=0;W<L;W++){let V=G+2.49*W,oe=G+W*Mt/L+.078*st(V*6),te=_(oe-Io/2),ae=_(oe),$=.973+.064*st(V*3),ee=(Q?.317:Pe(Io/L)*.99)*(.94+.14*Pe(V*7)),Z=M+.11*Pe(V*4)+.103*(W%2),he=.129*st(V*5);e.grid(Q?4:8,Q?4:8,(fe,Ae)=>{let ve=2*fe-1,me=sc(ve),Ce=ve*ve,De=ee*(.049+Pe(Io*(.009+.958*Ae))**.59)*(.61+.798*Ae),Se=Ae*Ae*Ae,se=.045*(1-me)**3,ge=.021*st(ve*6+V)+.011*Pe(ve*14+V*4)-se,re=.038+$*Ae+Se*(ge-.044*Ce),ce=.012+Ae*(.14+Z*Ae)+Se*(he+.063*Pe(ve*6+V)-.19)+Ce*De*(.33+.14*st(V))+.119*De*ve*(Pe(V*8)+.61)+.011*Ae*Pe(9*ve+V*3);Q&&(re=.032+.38*Pe(2.55*Ae),ce=.012+Ae*1.04-.079*Se*Ce);let pe=k.clone().addScaledVector(ae,T*re).addScaledVector(te,T*De*ve).addScaledVector(D,T*ce),Re=Ae<.5?s(K,U,Math.min(1,2.3*Ae)):s(U,q,2*Ae-1),ze=(.86+.052*Ae+.081*st(oe))*(.96+.129*ve+.087*st(2*Io*ve+V)*Ae-.172*me**4);f(pe,Re,ze,ve,Ae,85,V)},Q?[2,2]:[4,3])}if(Q){e.grid(3,8,(W,V)=>{let oe=H(W*Mt,.788+.279*V,.245*st(Io*.5*V));f(oe,s(K,U,V),.69+.26*V)},[2,3]);return}e.grid(4,12,(W,V)=>{let oe=W*Mt,te=H(oe,.026+.172*Pe(Io*.5*V),.186*st(Io*.5*V));f(te,s(9782044,R===0?16761134:16230950,V),.76+.42*V+.12*Pe(oe),2*W-1,V,127,G)},[3,2]);for(let W=0;W<15;W++){let V=G+W*Mt/15+.066*Pe(W*7),oe=.029+.008*st(V*8),te=H(V,.145+.044*Pe(V*7),.234+.035*st(V*7+G)),ae=H(V,.032,.14),$=_(V-Io/2),ee=te.clone().addScaledVector(D,T*.034),Z=te.clone().addScaledVector(D,-T*.034),he=f(ae.clone().addScaledVector($,-T*.013),11883814),fe=f(ae.clone().addScaledVector($,T*.013),11883814),Ae=f(te.clone().addScaledVector($,-T*.013),16766055),ve=f(te.clone().addScaledVector($,T*.013),16766055);e.face(he,fe,Ae,ve,!1);let me=f(ee,16772225,1.34),Ce=f(Z,12938258),De=W%3===1?16759848:16765510;for(let Se=0;Se<4;Se++)f(te.clone().addScaledVector(_(V+Se*Io/2),oe*T),De,.98+.14*Pe(V+Se));for(let Se=0;Se<4;Se++){let se=Ce+1+Se,ge=Ce+1+(Se+1)%4;e.face(se,ge,me,void 0,!1),e.face(ge,se,Ce,void 0,!1)}}}function h(v,E,b){let[x,i,y]=E,I=Math.atan2(y,x),C=xe(v.x+x,i,v.z+y),S=ja(v,v.clone().add(xe(.065*x,.104,.017)),C.clone().add(xe(-.36*x,.027,-.26*y)),C);A(S,.004,.0021,5,b);for(let T=0;T<6;T++){let R=T*2.4+b,L=T>>1,M=.387+.227*L+.037*(T%2),Q=.113+.023*st(R)-.009*L,k=.052-.011*L+.038*Pe(4*R),D=I+(T%2?1:-1)*(.765+.481*st(R)+.26*L)+.298*Pe(b);c(S(M),D,Q,Q*(.287+.059*st(3*R)),k,R)}c(C,I+.132*Pe(b),.097+.028*Pe(b*8),.03,.016+.027*st(b),b)}function g(v){for(let{x:b,z:x,seed:i,shoots:y,heads:I,buds:C}of v){a.push(e.mark());let S=xe(Zn+b,.541,x),T=ja(S,xe(S.x,.584,x+.011),xe(S.x-.025*Pe(i),.617,x),xe(S.x+.025*st(i),.655,x+.026));A(T,.0061,.0042,5,i);for(let R=0;R<y.length;R++){let L=i+R*.896,M=S.clone().add(xe(.043*st(L*3),0,.048*Pe(L)));h(M,y[R],L)}for(let R=0;R<C.length;R++)m([...C[R],5,1.18],T(.46+R*.16),i+2.35+R);for(let R=0;R<I.length;R++)m(I[R],T(.52+.148*R),i+.91*R)}for(let b=0;b<8;b++){let x=b*2.48+(v===i0?.9:1.8),i=xe(Zn-.397+.112*b,.548,.969+.019*Pe(x)),y=i.clone().add(xe(.026*st(x),.097+.025*Pe(x*23),.051)),I=ja(i,i.clone().add(xe(0,.059,.01)),y.clone().add(xe(.021,0,-.03)),y);A(I,.0029,.0023,4,x);for(let C=0;C<5;C++){let S=x+C*2.379;c(I(.641+.089*C),1.57+2.49*st(S),.096+.022*Pe(S),.032,.017+.013*st(S*3),S,!0)}}a.push(e.mark());let E=v===i0?[[-.351,.361,-.116,2.16],[-.274,.468,-.063,3.7],[-.444,.516,-.115,12.8],[-.104,.561,-.023,6.23],[.143,.551,-.069,8.4],[.322,.456,.08,4.3],[.419,.534,.13,4.85]]:[[-.384,.517,-.147,7.16],[-.315,.47,-.038,2.97],[-.096,.529,.093,16.8],[.24,.398,-.055,3.23],[.287,.34,.09,1.8],[.34,.481,.04,7.3],[.421,.414,.131,8.45]];for(let[b,x,i,y]of E){let I=xe(Zn+b,.548,.951),C=xe(I.x+.332*i,.623,1.094),S=ja(I,I.clone().add(xe(.014,.151,.061)),C.clone().add(xe(-.005,.046,0)),C),T=xe(I.x+i,x,1.104+.021*st(y)),R=ja(C,C.clone().add(xe(.017,.48*(x-.623),.021)),T.clone().add(xe(.035*Pe(y),.031,.013)),T);A(S,.003,.0026,6,y),A(R,.0026,.0013,6,y);for(let M=0;M<3;M++){let Q=y+2.4*M;c(S(.31+.189*M),1.57+Pe(Q),.094+.019*Pe(Q),.033,.006+.026*st(Q),Q)}let L=Math.ceil((.66-x)*29);for(let M=0;M<=L;M++){let Q=M/L,k=R(Q),D=y+3.71*M,F=(.054+.014*st(D))*(1-.32*Q),z=M===L?.21*Pe(D):(M%2?1:-1)*(.794+.35*Pe(D)),_=-.143+.63*st(D*3);e.grid(5,4,(H,G)=>{let N=2*H-1,P=N*.413*F*Pe(Io*(.005+.99*G))**.66*(1.36-.767*G),O=F*G-.29*sc(P),K=xe(k.x+Pe(z)*O+st(z)*P,k.y-st(z)*O+Pe(z)*P,k.z+.28*F*Pe(Io*G)+.24*sc(P)+_*P+.25*O),q=M>=L-2?10795347:st(D)>.49?7442767:6133577;f(K,s(1654311,q,.36+.63*G),.834-.197*N+.127*Pe(D*7),N,G,42,D)},[4,3])}}T1(e,f,s)}g(i0),d=5.838-Zn,u=.043,g(zg);let p=e.finish("Kitchen wildflowers"),w=p.geometry,B=new Int8Array(4*w.attributes.position.count);B.set(n,a[1].vertex*4);for(let v=0;v<t.length;v+=5)B.set([Math.round(127*t[v+1]),Math.round(127*Math.min(1,t[v+2])),t[v+3],Math.round(125*Pe(t[v+4]*19.3))],t[v]*4);return w.setAttribute("floret",new FA(B,4,!0)),_g(p,a,e.mark()),p}function _g(e,t,n){let o=e.geometry,r=o.attributes.position,a=xe(0,0,0),s=new et,l=new ho;for(let b=0;b<t.length;b++){let x=t[b],i=(t[b+1]??n).vertex;x.box=new dt;for(let y=x.vertex;y<i;y++)x.box.expandByPoint(a.fromBufferAttribute(r,y));x.box.expandByScalar(.195),x.wide=x.box.clone().expandByScalar(.15)}let d=null;e.onBeforeShadow=()=>{let b=e.userData.lod;b.near===o.index&&!o.drawRange.start&&o.drawRange.count===1/0&&(d=o.index,o.setIndex(b.far))},e.onAfterShadow=()=>{d&&o.setIndex(d),d=null};let{near:u,far:f}=e.userData.lod,A=t[1].near-t[1].far,c=new Fe(new u.array.constructor(f.count+A),1);c.array.set(u.array.subarray(0,t[1].near)),c.array.set(f.array.subarray(t[1].far),t[1].near);for(let b of[...t,n])b.mixed=b.far?b.far+A:0;let m=xe(Zn,.705,.924),h=xe(5.838,.662,.924),g=xe(0,0,0),p=!1,w=!1,B=null,v=xe(4.666,1.216,-8.097),E=(b,x)=>a.copy(b).applyMatrix4(e.matrixWorld).distanceToSquared(g)>x*x;e.onBeforeRender=(b,x,i)=>{if(o.drawRange.start||o.drawRange.count!==1/0||i.isArrayCamera||o.index!==u&&o.index!==f)return;let y=o.index===u?"near":"far";g.setFromMatrixPosition(i.matrixWorld),y==="near"&&E(m,6)&&E(h,6)&&(y=E(v,6)?"far":"mixed",o.setIndex(y==="far"?f:c),w=!0),s.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(e.matrixWorld),l.setFromProjectionMatrix(s);let I=0,C=t.length;B||=Vs(new et);let S=B.from(a.copy(g).applyMatrix4(s.copy(e.matrixWorld).invert())),T=L=>!l.intersectsBox(L.box)||S&&B.self.hides(L.wide);for(;I<C&&T(t[I]);)I++;for(;C>I+1&&T(t[C-1]);)C--;if(!I&&C===t.length)return;let R=(t[I]??n)[y];o.setDrawRange(R,(t[C]??n)[y]-R),p=!0},e.onAfterRender=()=>{w&&o.setIndex(u),w=!1,p&&o.setDrawRange(0,1/0),p=!1}}function z1(e){e.uniforms.uGardenBrush=mo(),e.uniforms.uTimber=tn(),e.vertexShader=`attribute vec4 floret; varying vec4 vFloret;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFloret=floret;`),e.fragmentShader=Tn+on+`varying vec4 vFloret;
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
    }`)}var{sin:Le,cos:Et,pow:_1,abs:Lg,PI:er}=Math,Ks={x:1.466,y:2.511,z:-8.026,pitch:.36};function F1([e,,t],n,o=null){let r=Zr({lod:!0}),a=[];[[-.19,2.44,1.52,.41,.23,-.56],[.78,2.17,1.22,.34,-.12,.44],[1.53,2.66,1.66,.43,.24,-.56],[2.44,2.04,1.27,.4,-.14,.55],[3.26,1.94,1.49,.34,.19,-.61],[4.13,2.55,1.63,.44,-.22,.48],[4.84,1.85,1.12,.29,.11,-.68],[5.43,2.21,1.3,.37,-.15,.5]].forEach(([d,u,f,A,c,m],h)=>{function g(v){let E=.135+u*v,b=c*(Le(5*v)*v+.24*Le(10*v));return xe(e+.156*(1-v)**5+E*Et(d)-b*Le(d),0,t+E*Le(d)+b*Et(d))}function p(v,E,b,x,i){r.grid(i?12:25,i?10:22,(y,I)=>{let C=2*y-1,S=v(I),T=Le(15*I+h*13)*Le(er*I),R=Le(12*y+.6*Le(5*I+h)+h)*(1-C*C),L=C*b*(1.12-I*.8)*(1+.07*T);S.x-=L*Le(E),S.z+=L*Et(E);let M=_1(1-I,i?1.7:5.2),Q=_1(Math.max(0,1-C*C),.92),k=x*(.8*M+.17*(1-I))+.04*T,D=Q*(k+.098)*(1+.055*R)-.086-.19*I**3;S.y=n(S.x,S.z)+D;let F=D<.084+.035*R+.041*T&&I>.29,z=.94+.084*R+.055*Le(49*y+h+3*I)+.083*T,_=o?F?14014367:16775662:F?9602121:8807239;r.point(S,_,z*(.72+.32*Q+.043*C)),a.push(.02+.067*h+y*b*.59+.009*Le(7*I+h),.05+.89*I-.017*R)})}p(g,d,A,f,!1);let w=g(.3+.047*Le(17*h)),B=d+m;h%2===0&&p(v=>w.clone().add(xe(Et(B)*1.29*v+c*Le(7*v)*v,0,Le(B)*1.29*v+.08*Le(5*v))),B,.178,.287,!0)});let l=r.finish("Exposed tree roots");return o&&(l.geometry.setAttribute("uv",new Te(a,2)),l.material.map=o),l}var Fg=[.12,.42,.68,.88,.99,1,.86,.4],Hg=[.1,.42,.74,.93,.97,.78,.46,.02];function H1(e,t,n,o,r,a,s,l,d,u=!1){let f=u?Fg:Hg,A=f.length-1;e.grid(A,4,(c,m,h,g)=>{let p=2*c-1,w=Math.abs(p),B=u?0:.05*Le(m*23+d)+.04*Le(m*37+p*2),v=f[g]*(1+B*w),E=m*m*m,b=u?m+E*(.05*w-.075*(1-w)**2+.02*Le(p*7+d)):m-.03*w*m,x=u?(.52*p*p*v+m*m)*.64+E*(.1*Le(p*4+d)-.16*w*w)+.06*Le(d*3)*p:(.3*w*v+m*m)*.64+.1*w*Le(m*15+d+p*2)*v,i=n.clone().addScaledVector(o,b).addScaledVector(r,p*v).addScaledVector(a,x);t(e.point(i,ic(s,l,m),(u?.98+.05*p:1.04-.09*p-.05*w)*(.78+.3*m)),p,m,u?85:42,d)},[4,u?5:4])}var Ng=new ct,Pg=new ct,ic=(e,t,n)=>Ng.set(e).lerp(Pg.set(t),Math.min(1,n*1.55)),L1=[[0,.05],[-.1,.4],[.16,.6],[.3,.46],[.4,.57],[.56,.4],[.8,.2],[1,.01]];function Gg(e,t,n,o,r,a,s,l,d,u){e.grid(L1.length-1,2,(f,A,c,m)=>{let[h,g]=L1[m],p=2*f-1,w=c===1?Math.max(0,h):h,B=.2*Le(er*Math.max(0,h))-.17*h*h,v=n.clone().addScaledVector(r,s*w).addScaledVector(o,s*g*p).addScaledVector(a,s*(B-.24*g*Math.abs(p)));t(e.point(v,ic(l,d,.18+.62*g*Math.abs(p)+.3*Math.max(0,h)),(c===1?1.26:.88+.14*p)*(.86+.12*Et(u*5))),p,Math.max(0,h),42,u)},[2,3])}function Og(e,t,n,o,r,a,s,l=5){let d=o.clone().normalize(),u=xe(0,1,0).cross(d).normalize(),f=d.clone().cross(u);for(let c=0;c<l;c++){let m=Mt*c/l+s,h=r*(l===5?.54:.31),g=u.clone().multiplyScalar(Et(m)).addScaledVector(f,Le(m)).multiplyScalar(r*(1+.13*Le(c*13+s))),p=f.clone().multiplyScalar(Et(m)*h).addScaledVector(u,-Le(m)*h);H1(e,t,n,g,p,d.clone().multiplyScalar(r*(.39+.26*Et(5*c+s))),...a,s+c*2.4,!0)}let A=(c,m,h)=>n.clone().addScaledVector(d,r*m).addScaledVector(u,r*h*Et(c)).addScaledVector(f,r*h*Le(c));e.grid(3,8,(c,m)=>{let h=c*Mt;t(e.point(A(h,.02+.17*Le(er*.5*m),.19*Et(er*.5*m)),ic(10115614,15905340,m),.78+.36*m+.1*Le(h)),2*c-1,m,127,s)},[2,3]);for(let c=0;c<11;c++){let m=c*Mt/11+s,h=.17+.05*Le(c*7),g=.27+.04*Et(c*5+s),p=e.point(A(m,h-.03,g-.045),14257954,.9),w=e.point(A(m-.13,h+.02,g),16764764,1),B=e.point(A(m+.13,h+.02,g),15773754,1),v=e.point(A(m,h+.05,g+.045),16770442,1.1);e.face(p,w,B,v,!1)}}function N1(){let e=Zr({lod:!0}),t=[],n=(s,l,d,u,f)=>t.push(s,l,d,u,f),o=[14268539,16773589],r=[12546915,15314325],a=1.09;e.grid(3,24,(s,l)=>{n(e.point(xe(3.71+1.91*s,a+.007*Le(er*l)+.0035*Le(41*s+4*l)+.003*Et(29*l+23*s),-8.178+.332*l),ic(4140828,5915949,l),.62+.17*Le(31*s+6*l)),2*s-1,l,-85,0)},[3,3]);for(let[s,l,d,u,f]of[[3.82,.11,-.043,1,[1,2.7]],[4.02,.19,-.036,3,[3,5.4,7.8,10.2]],[4.21,.152,.014,5,[5,7.4,6.41]],[4.45,.098,.058,7,[4.4]],[4.78,.094,-.056,9,[.2,1.38]],[5.03,.154,.012,11,[11,13.4,12.3]],[5.25,.201,.057,14,[14,16.4,18.1]],[5.46,.133,.057,15,[15,15.94]]]){let A=xe(s,1.137,-8.051+.034*Le(u)),c=xe(s,a-.004,A.z);for(let m=0;m<18;m++){let h=u+m*2.4,g=.095+.07*(.5+.5*Le(m*4+u)),p=xe(g*Le(h)+d*.5,l*(.48+.48*Et(m*3.7))+.055,g*Et(h)-.042),w=A.clone().addScaledVector(p,.31);e.tube(c,w,.0038,.0024,6844732,4,!1);let B=.029+.012*(.5+.5*Le(m*2.3+u));H1(e,n,w,p,xe(B*Et(h),.012*Le(m),-B*Le(h)),xe(.002,-.105,-.029),m%3?4807993:4875079,m%3?9281112:9218677,h)}for(let m of f){let h=A.clone().add(xe(d*.36+.055*Et(m),.141,-.06+.033*Le(m))),g=h.clone().add(xe(.073*Le(m)+d,l+.053*Et(4*m),-.084+.063*Et(m)));e.tube(c,h,.004,.003,7963731,5,!1),e.tube(h,g,.003,.002,9543773,5,!1),o1(e,h,m,.017,.054,.083,5598023,10200425,.019);let p=u===3||u===5||u===7||u===15;Og(e,n,g,xe(.72*Le(m),.61+.44*Le(3*m),-.87),.037+.011*Et(7*m),p?r:o,m,p?5:8)}}for(let[s,l,d,u]of[[5.23,.18,-.06,4],[5.36,.3,-.01,6],[5.5,.37,.075,7]]){let f=c=>xe(s+d*c+.024*Le(c*6+s*4),1.205+.035*Le(er*Math.min(1,c*5))-l*c,-8.185-.095*Math.min(1,c*5)-.012*Le(c*7+s*9)),A=f(0);e.tube(xe(s-.01,a-.004,-8.115),A,.0036,.0034,7039551,4,!1);for(let c=1;c<=u;c++){let m=c/u,h=f(m),g=c*2.4+s*31,p=c%2?1:-1;e.tube(A,h,.0034-.0016*m,.0032-.0018*m,7039551,4,!1);let w=(.066-.026*m)*(1+.16*Le(g)),B=p*(.62+.34*Le(g*1.7))*(1-.45*(c===u)),v=xe(Et(B),-Le(B),.16*Le(g*2.3)).normalize(),E=xe(.25*p*Et(g),.34+.16*Le(g*3),-1).normalize(),b=E.clone().cross(v).normalize();b.y>0&&b.negate();let x=h.clone().addScaledVector(v,p*(.026-.012*m)).add(xe(0,.006,-.012-.006*Le(g)));Gg(e,n,x,v,b,E,w,m>.8?6586943:c%2?2902581:4088640,m>.8?11846760:c%2?6061385:9415004,g),A=h}}return D1(e,t)}var c0={x:[3.966,5.366],old:(e,t,n)=>(e>3.92&&e<4.01||e>5.32&&e<5.41)&&t>.64&&t<.87&&n>-8.09&&n<-7.8};function P1(){let e=Zr({lod:!0}),t=5260085,n=8743241;function o(f,A,c,m,h,g,p,w=0){let B=[];for(let E of[-1,1])for(let b of[-1,1])for(let x of[-1,1]){let i=b*h*.5,y=x*g*.5;B.push(xe(f+E*m*.5,A+i*Et(w)-y*Le(w),c+y*Et(w)+i*Le(w)))}function v(E,b,x,i,y){let I=e.point(B[E],p,y),C=e.point(B[b],p,y);e.face(I,C,e.point(B[x],p,y),e.point(B[i],p,y))}v(0,2,4,6,1),v(1,5,3,7,.68),v(0,1,2,3,.61),v(4,6,5,7,.84),v(2,3,6,7,1.23),v(0,4,1,5,.45)}let r=[8685940,8292471,8555900,7898229,8884603];for(let f of[4.6655,-1.6345])for(let A of[-1,1]){let c=f+A*.857,m=2.815+.011*Le(6*c);for(let h=0;h<5;h++){let g=h*13+c,p=c+(h-2)*.099,w=m+.009*Et(g*4),B=1.277+.012*Le(g*7);o(p,w+B*.5,-7.854,.097,B,.061,r[(h+(A===1?2:0))%5]);for(let v=0;v<7;v++){let E=p+.043*Le(7*v+g),b=w+(v%2?1.276:0),x=(v%2?-1:1)*(.062+.057*Le(3*v+g)),i=-7.8856,y=e.point(xe(E-.008,b,i),11442037),I=e.point(xe(E+.006,b,i),11836280);e.face(y,I,e.point(xe(E+.003,b+x,i),9011560))}}for(let h of[.19,1.071]){let g=m+h;o(c,g,-7.901,.5,.079,.039,7633766),o(c,g+.038,-7.926,.5,.009,.009,10921346),o(c-A*.117,g,-7.926,.31,.028,.011,t),e.tube(xe(c-A*.267,g-.038,-7.92),xe(c-A*.267,g+.038,-7.92),.014,.014,t,7);for(let p of[0,.19])e.blob(c-A*p,g,-7.935,.01,.01,.005,10059869,0,4)}}let a=Ks.x;for(let f of[-1,1]){let A=a+.643*f;o(A,2.33,-7.837,.063,.394,.081,6902584),o(A,2.449,-8.046,.058,.062,.47,8020550,-Ks.pitch),o(A,2.321,-8.036,.064,.063,.428,n,.56)}for(let f=0;f<10;f++){let A=a+(f-4.5)*.165,c=.011*Et(f*1.35)-.016*Le(f*er/9);o(A,Ks.y+c*.4,Ks.z,.163,.044,.598+.016*Le(f*3),[8744275,9599835,9008734][f%3],-Ks.pitch)}o(a,2.373,-8.289,1.683,.079,.054,7757896),o(a,2.417,-8.302,1.695,.019,.058,10127725);for(let f of c0.x){o(f,.706,-7.806,.062,.3,.052,6046258),o(f,.836,-7.964,.056,.04,.3,6703670);let A=7,c=.021,m=[];for(let h=0;h<=A;h++){let g=h/A*er/2,p=.232,w=.594+p*Le(g),B=-7.826-.25*(1-Et(g)),v=xe(0,.25*Le(g),p*Et(g)).normalize(),E=.019+.007*Lg(2*h/A-1);m.push([-1,1].map(b=>[-1,1].map(x=>xe(f+x*c,w+b*E*v.y,B+b*E*v.z))))}for(let h=0;h<A;h++){let[g,p]=[m[h],m[h+1]],w=6440757,B=.62+.4*h/A,v=(E,b,x,i,y)=>e.face(e.point(E,w,y),e.point(b,w,y),e.point(x,w,y),e.point(i,w,y));v(g[0][0],g[0][1],p[0][0],p[0][1],1.25-B*.5),v(g[1][1],g[1][0],p[1][1],p[1][0],B),v(g[0][1],g[1][1],p[0][1],p[1][1],.88),v(g[1][0],g[0][0],p[1][0],p[0][0],.88)}}let s=2.377,l=-8.098,d={x:s,z:l,plate:e.mark().vertex};o(s,2.027,-7.824,.105,.239,.064,t),d.arm=e.mark().vertex,o(s,2.082,-7.962,.032,.034,.341,t),e.tube(xe(s,2.08,l),xe(s,1.961,l),.012,.012,t),d.hood=e.mark().vertex,e.tube(xe(s,1.89,l),xe(s,1.993,l),.167,.029,6969410,8),d.glass=e.mark().vertex,e.tube(xe(s,1.626,l),xe(s,1.895,l),.096,.126,14797206,8),d.cage=e.mark().vertex;for(let f=0;f<8;f++){let A=f*er/4;e.tube(xe(s+.096*Et(A),1.627,l+.096*Le(A)),xe(s+.126*Et(A),1.89,l+.126*Le(A)),.009,.009,t,5)}d.foot=e.mark().vertex,e.tube(xe(s,1.581,l),xe(s,1.645,l),.048,.119,t,8),d.end=e.mark().vertex;let u=e.finish("Weathered shutters, rain board and lantern");return u.material.userData.lantern=d,u}var cc=[{foot:[8.96,1.1,-8.255],lean:[-.06,-.0118],ground:1.14},{foot:[14.095,1.05,-7.168],lean:[.0605,.0143],ground:1.09}],G1=[3.215,3.375],Wg=.112;var zn=e=>e.toFixed(4),O1=({foot:e,lean:t})=>`vec2(${zn(e[0])}, ${zn(e[2])}) + vec2(${zn(t[0])}, ${zn(t[1])}) * (p.y - ${zn(e[1])})`,W1=`
float wRound(vec2 p, float n) { vec2 i = floor(p), u = p - i; u = u * u * (3. - 2. * u); float a = mod(i.x, n), b = mod(i.x + 1., n); return mix(mix(wHash(vec2(a, i.y)), wHash(vec2(b, i.y)), u.x), mix(wHash(vec2(a, i.y + 1.)), wHash(vec2(b, i.y + 1.)), u.x), u.y); }
vec3 linePosts(vec3 c, vec3 calm, vec3 p, float near) {
  float second = step(11.5, p.x); vec2 d = p.xz - (second > .5 ? ${O1(cc[1])} : ${O1(cc[0])}); float r = length(d), up = p.y - (second > .5 ? ${zn(cc[1].ground)} : ${zn(cc[0].ground)});
  vec3 dx = dFdx(p), dy = dFdy(p); float turn = atan(d.y, d.x) / 6.2831853, px = max(max(length(dx), length(dy)), .0001);
  if (r > ${zn(Wg)} || p.y > 3.62) return c;
  float round_ = turn + .5, inLash = step(${zn(G1[0])}, p.y) * step(p.y, ${zn(G1[1])}) * smoothstep(.081, .085, r);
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
`;var lc=1e-4,tr=48;function U1(e,t,n=[]){let o=new Int16Array(e*4);for(let s=0;s<e;s++)o[s*4+3]=1;let r=new Int8Array(e).fill(-1),a=new Uint32Array(e);return t.forEach(({ids:s},l)=>s.forEach((d,u)=>{r[d]=l,a[d]=u})),t.forEach(({ids:s,at:l},d)=>{let u=s.map(l),f=0,A=0;for(let[x,i]of u)f=Math.max(f,x),A=Math.max(A,i);let c=new Float32Array(tr).fill(-1),m=new Float32Array(tr).fill(9),h=new Float32Array(tr).fill(-9),g=(x,i)=>Math.min(tr-1,Math.max(0,Math.floor(x/i*tr))),p=(x,i)=>{let y=g(x,f),I=g(i,A);c[y]=Math.max(c[y],i),m[I]=Math.min(m[I],x),h[I]=Math.max(h[I],x)};for(let[x,i]of u)p(x,i);for(let x=0;x<n.length;x++){let i=n[x],y=n[x%3===2?x-2:x+1];if(i>y||r[i]!==d||r[y]!==d)continue;let[I,C]=u[a[i]],[S,T]=u[a[y]],R=Math.ceil(2*tr*Math.max(Math.abs(S-I)/f,Math.abs(T-C)/A));for(let L=1;L<R;L++)p(I+(S-I)*L/R,C+(T-C)*L/R)}let w=x=>x.map((i,y)=>{let I=[x[y-1],i,x[y+1]].filter(C=>C!==void 0&&Math.abs(C-i)<.03);return I.reduce((C,S)=>C+S,0)/I.length}),B=w(c),v=w(m),E=w(h),b=(x,i,y)=>{let I=Math.min(tr-1,Math.max(0,i/y*tr-.5)),C=Math.floor(I),S=Math.min(tr-1,C+1);return Math.abs(x[C]-x[S])>.05?x[g(i,y)]:x[C]+(x[S]-x[C])*(I-C)};u.forEach(([x,i],y)=>{let I=Math.max(0,Math.min(b(B,x,f)-i,x-b(v,i,A),b(E,i,A)-x)),C=s[y]*4;o[C]=x/lc,o[C+1]=i/lc,o[C+2]=I/lc,o[C+3]=d+2})}),o}var Ug=`
float wHash(vec2 p) { p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float wNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(wHash(i), wHash(i + vec2(1., 0.)), u.x), mix(wHash(i + vec2(0., 1.)), wHash(i + 1.), u.x), u.y); }
float wBand(float v, float at, float half_, float px) { return clamp((half_ - abs(v - at)) / max(px, .0002) + .5, 0., 1.) * min(1., 2. * half_ / max(px, .0002)); }
${W1}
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
`;function q1(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);return e.onBeforeCompile=(o,r)=>{t?.call(e,o,r),o.vertexShader=`attribute vec4 aCloth; attribute vec4 aDye; varying highp vec4 vCloth; varying vec4 vDye;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCloth = vec4(aCloth.w < 1.5 ? (modelMatrix * vec4(position, 1.)).xyz : aCloth.xyz * ${lc}, aCloth.w); vDye = vec4(aDye.rgb * aDye.rgb, aDye.a);
 if (dot(transformedNormal, transformedNormal) < 1e-8) transformedNormal = vec3(0., 1., 0.);`),o.fragmentShader=`varying highp vec4 vCloth; varying vec4 vDye;
`+Ug+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = washed(mix(vDye.rgb, diffuseColor.rgb, vDye.a), mix(vDye.rgb, diffuse * texture2D(map, vMapUv, 2.).rgb, vDye.a), vCloth);`)},e.customProgramCacheKey=()=>(n?n():"")+"-washing-posts",e}var{sin:ta,cos:Ja,PI:Y1,min:oa,max:na,abs:Xa,hypot:l0,asin:qg,floor:Vg}=Math,f0=Y1*2,$a=(e,t,n)=>{let o=oa(1,na(0,(n-e)/(t-e)));return o*o*(3-2*o)},ro={mid:[11.5311,-7.7061],along:[.97815,.20791],across:[.20791,-.97815],off:.002,r:.0056,end:2.655},Kg=[3.275,3.23,3.1825,3.1527,3.132,3.11,3.084,3.0591,3.0472,3.0364,3.025,3.0235,3.0233,3.027,3.0358,3.044,3.064,3.083,3.1056,3.132,3.166,3.219,3.277],fc=e=>{let t=oa(21.9999,na(0,(e+2.75)/.25)),n=Vg(t),o=t-n,r=u=>Kg[oa(22,na(0,u))],[a,s,l,d]=[r(n-1),r(n),r(n+1),r(n+2)];return s+.5*o*(l-a+o*(2*a-5*s+4*l-d+o*(3*(s-l)+d-a)))},Mr=[[.6,.57,.49],[.68,.62,.52]],A0=[[-2.43,.05,.03,[.609,.4,.052],[.6,.375,.048]],[-2.076,-.07,-.02,[.599,.405,.07],[.56,.35,.04]],[-1.765,.04,.05,...Mr],[-1.256,-.09,.02,...Mr],[-.844,.06,-.04,...Mr],[-.378,-.03,.03,...Mr],[-.187,.08,.02,...Mr],[.529,-.05,-.04,...Mr],[.859,.03,.04,[.349,.101,.094],[.539,.169,.141]],[1.162,-.08,-.02,[.389,.111,.109],[.557,.182,.148]],[1.467,.07,.03,...Mr],[2.023,.02,-.05,...Mr],[2.212,-.06,.03,[.68,.6,.47],[.8,.71,.55]]],or={head:.046,crotch:.0066,foot:-.07,r:.0086,nip:.0032},Yg=(e,t,n)=>{let o=e-ro.mid[0],r=n-ro.mid[1],a=o*ro.along[0]+r*ro.along[1];return[a,o*ro.across[0]+r*ro.across[1]-ro.off,t-fc(a)]},Ac=(e,t,n)=>[ro.mid[0]+e*ro.along[0]+(t+ro.off)*ro.across[0],n+fc(e),ro.mid[1]+e*ro.along[1]+(t+ro.off)*ro.across[1]];function j1(e,t){let n=e.attributes.position,o=n.count,r=new Uint8Array(o),a=new Uint8Array(o*4).fill(255),s=[];for(let l=0;l<o;l++){let[d,u,f]=Yg(n.getX(l),n.getY(l),n.getZ(l));if(Xa(d)>2.6||f<-.2||f>.075||Xa(u)>.11)continue;let A=A0[0];for(let v of A0)Xa(v[0]-d)<Xa(A[0]-d)&&(A=v);let c=Xa(d-A[0]),m=t(l),h=d>2.262||d<-2.475,g=(!m||h)&&l0(u,f)<(h?.024:.0175),p=!m&&c<.034&&f>.004;if(g||p){r[l]=1;let v=oa(1,.0028/na(1e-4,l0(u,f))),E=c<(h?.3:.17)?A[0]+Math.sign(d-A[0])*oa(c,.016):d;n.setXYZ(l,...Ac(E,u*v,f*v))}else{let v=(1-$a(.013,.062,c))*(1-$a(-.08,-.165,f));if(v>0){let E=na(-or.nip,oa(or.nip,u*.16));n.setXYZ(l,...Ac(d,u+(E-u)*v,f))}}!m&&c<(Xa(d)>2.45?.07:.3)&&s.push(l);let w=na((1-$a(.03,.046,c))*(1-$a(-.078,-.112,f)),r[l]?1:1-$a(.018,.03,l0(u,f)));if(w<=0||c>.3)continue;let B=A[u>0?3:4];for(let v=0;v<3;v++)a[l*4+v]=255*Math.sqrt(B[v]);a[l*4+3]=255*(1-w)}return e.setAttribute("aDye",new Fe(a,4,!0)),n.needsUpdate=!0,{strays:s,gone:r,thin:l=>{let d=l.array,u=[];for(let f=0;f<d.length;f+=3)r[d[f]]&&r[d[f+1]]&&r[d[f+2]]||u.push(d[f],d[f+1],d[f+2]);return new Fe(new d.constructor(u),1)}}}var V1=0,K1=1,jg=2,Jg=3;function Xg(){let e=ji(),t=or.r,n=s=>{let l=s?14:6;A0.forEach(([f,A,c],m)=>{e.id=m;let h=1+.05*ta(m*5.1),g=Ja(A),p=ta(A),w=Ja(c),B=ta(c);e.shift=([b,x,i])=>{let y=b*g-i*p,I=b*p+i*g;return Ac(f+y,x*w-I*B,x*B+I*w+fc(f)-fc(f+y))};let v=or.head*h,E=s?[[v,1e-4],[v-6e-4,.004],[v-.0024,.0073],[v-.0054,.0094],[v-.0086,.0098],[v-.0118,.0088],[v-.0142,.007],[v-.0162,.0064],[v-.0184,.0067],[v-.022,.008],[.019,t],[.015,t],[or.crotch,t]]:[[v,1e-4],[v-.004,.0088],[v-.01,.0096],[v-.016,.0064],[or.crotch,t]];e.net(E.length-1,l,(b,x,i,y)=>{let[I,C]=E[y],S=b*f0;e.put([C*Ja(S),C*ta(S),I],b,I,V1)}),s&&e.net(3,l,(b,x,i,y)=>{let I=b*f0,C=t+[2e-4,.001,.001,2e-4][y];e.put([C*Ja(I),C*ta(I),[.0108,.011,.0182,.0184][y]],b,y/3,jg)});for(let b of[-1,1]){let x=s?[0,.1,.3,.55,.78,.92,.975,1]:[0,.5,1],i=(y,I)=>{let C=or.crotch+(or.foot*h-or.crotch)*y,S=t*(1-.1*y)*(y>.9?Math.sqrt(na(.1,1-((y-.9)/.108)**2)):1),T=.004+.003*$a(.55,1,y),R=qg(oa(.94,.003/S)),L=R+(Y1-2*R)*I;return[S*Ja(L),b*(T+S*ta(L)-.003),C]};e.net(x.length-1,s?10:4,(y,I,C,S)=>e.put(i(x[S],y),.5+b*(.05+.4*y),i(x[S],y)[2],V1)),e.net(x.length-1,1,(y,I,C,S)=>e.put(i(x[S],y),y,i(x[S],y)[2],K1)),s&&e.net(1,10,(y,I)=>{let C=i(1,y),S=i(1,.5);e.put(I?[0,(C[1]+S[1])/2,C[2]-8e-4]:C,y,I,K1)})}}),e.shift=f=>f,e.id=20;let d=s?150:40,u=s?9:4;e.net(d,u,(f,A)=>{let c=ro.end*(2*A-1),m=f*f0;e.put(Ac(c,ro.r*Ja(m),ro.r*ta(m)),f,c,Jg)})};n(!0);let o=e.index.length;n(!1);let r=e.mesh("","",null,"","").geometry,a=r.index.array;return{geometry:r,near:new Fe(a.slice(0,o),1),far:new Fe(a.slice(o),1)}}var $g=`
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
`;function J1(e){let{geometry:t,near:n,far:o}=Xg(),r=new lt({side:nt,fog:!0});t.setIndex(n),t.computeBoundingSphere(),r.name="line-pegs",e(r);let a=r.onBeforeCompile,s=r.customProgramCacheKey.bind(r);r.onBeforeCompile=(d,u)=>{a.call(r,d,u),d.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vPeg; varying vec3 vPegAt;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPeg = vec4(made, own); vPegAt = position;`),d.fragmentShader=`varying vec4 vPeg; varying vec3 vPegAt;
`+$g+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = linePegs(vPegAt, vPeg);`)},r.customProgramCacheKey=()=>s()+"|line-pegs";let l=new Be(t,r);return l.name="The line and its pegs",l.castShadow=!0,l.receiveShadow=!1,l.userData.keepPainted=!0,l.userData.lod={near:n,far:o,on:"near"},l}var uc=.5,Rr=8;function Zg(e,t,n){let[o,r,a]=t,s=Array.from({length:Math.ceil((n-r)/uc)},()=>[]);for(let A=0;A<e.count;A++){let c=e.getY(A);if(c<=r||c>=n)continue;let m=e.getX(A),h=e.getZ(A);Math.hypot(m-o,h-a)<4&&s[Math.floor((c-r)/uc)]?.push(m,h)}let l=[],d=o,u=a,f=1;return s.forEach((A,c)=>{for(let m=0;m<4;m++){let h=[];for(let w=0;w<A.length;w+=2)Math.hypot(A[w]-d,A[w+1]-u)<f*1.45+.08&&h.push(A[w],A[w+1]);if(h.length<16)return;let g=w=>{let B=h.filter((v,E)=>E%2===w).sort((v,E)=>v-E);return(B[Math.floor(B.length*.03)]+B[Math.floor(B.length*.97)])/2};d=g(0),u=g(1);let p=[];for(let w=0;w<h.length;w+=2)p.push(Math.hypot(h[w]-d,h[w+1]-u));f=p.sort((w,B)=>w-B)[p.length>>1]}l.push([d,r+(c+.5)*uc,u,f])}),l}function X1(e,t,n){let o=Zg(e,t,n);if(o.length<4)return null;let[r,a]=[o[0],o[o.length-1]];o.unshift([r[0],r[1]-1,r[2],r[3]*1.15]),o.push([a[0],a[1]+uc,a[2],a[3]*.8]);let s=[],l=[];return o.forEach(([d,u,f,A],c)=>{for(let m=0;m<Rr;m++){let h=m/Rr*Math.PI*2;if(s.push(d+A*Math.cos(h),u,f+A*Math.sin(h)),!c)continue;let g=(c-1)*Rr+m,p=(c-1)*Rr+(m+1)%Rr;l.push(g,g+Rr,p,p,g+Rr,p+Rr)}}),Z1("Trunk shade",s,l)}function $1({garments:e,rest:t}){if(!e.length)return null;let n=[],o=[],r=new Set;for(let{patch:u,binding:f}of e){let{nx:A,ny:c}=u,m=n.length/3,h=new Set;for(let{id:g,keys:p,blend:w}of f)r.add(g),w>.3&&h.add(p[0]);n.push(...u.rest);for(let g=0;g<c-1;g++)for(let p=0;p<A-1;p++){let w=g*A+p;h.has(w)&&o.push(m+w,m+w+A,m+w+1,m+w+1,m+w+A,m+w+A+1)}}let a=t.length/3,s=[[],[]],l=1/0,d=-1/0;for(let u=0;u<a;u++)l=Math.min(l,t[u*3]),d=Math.max(d,t[u*3]);for(let u=0;u<a;u++){let f=t[u*3];!r.has(u)&&(f-l<.16||d-f<.16)&&s[f-l<.16?0:1].push(u)}for(let u of s){if(u.length<8)continue;let f=B=>{let v=u.map(E=>t[E*3+B]).sort((E,b)=>E-b);return[v[Math.floor(v.length*.05)],v[Math.floor(v.length*.95)],v[0],v[v.length-1]]},[A,c]=f(0),[,,m,h]=f(1),[g,p]=f(2),w=n.length/3;for(let B of[m,h])n.push(A,B,g,c,B,g,c,B,p,A,B,p);for(let B=0;B<4;B++){let v=(B+1)%4;o.push(w+B,w+B+4,w+v,w+v,w+B+4,w+v+4)}o.push(w+4,w+7,w+5,w+5,w+7,w+6)}return Z1("Laundry shade",n,o)}function Z1(e,t,n){let o=new ot;o.setAttribute("position",new Te(t,3)),o.setIndex(n);let r=new Be(o,new lt({colorWrite:!1,depthWrite:!1,side:nt}));return r.name=e,r.castShadow=!0,r.userData.shadowStatic=!0,r}function eu(e){return e.max.z-e.min.z>3?-1:e.max.z-e.min.z>e.max.x-e.min.x?3:e.max.y+e.min.y>4.9?1:e.min.z<-3.52?2:0}var tu=`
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
`;var ou=`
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
`;var Oo={};Oo.supported=!0;Oo.ready=Promise.resolve();function Go(e){if(!e)throw new Error("Assertion failed")}function dc(e){return(e&1)!==0?~(e>>>1):e>>>1}Oo.decodeVertexBuffer=(e,t,n,o,r)=>{Go(o[0]===160||o[0]===161);let a=o[0]&15,s=Math.min(8192/n&-16,256),l=new Uint8Array(s*n),d=a===0?n:n+n/4,u=o.length-d,f=o.slice(u,u+n),A=a===0?null:o.slice(u+n,u+d),c=1,m=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let g=0;g<t;g+=s){let p=Math.min(t-g,s),w=(p+15&-16)>>>4,B=(w+3&-4)>>>2,v=c;c+=a===0?0:n/4,l.fill(0);for(let E=0;E<n;E++){let b=E*p,x=a===0?0:o[v+(E>>>2)]>>>((E&3)<<1)&3;if(x===2)continue;if(x===3){l.set(o.subarray(c,c+p),b),c+=p;continue}let i=c;c+=B;for(let y=0;y<w;y++){let I=o[i+(y>>>2)]>>>((y&3)<<1)&3,C=m[a===0?0:x+1][I],S=b+(y<<4);if(C!==0)if(C===1){let T=c;c+=2;for(let R=0;R<16;R++){let L=R&7,M=o[T+(R>>>3)]>>>L&1;M===1&&(M=o[c++]),l[S+R]=M}}else if(C===2){let T=c;c+=4;for(let R=0;R<16;R++){let L=6-((R&3)<<1),M=o[T+(R>>>2)]>>>L&3;M===3&&(M=o[c++]),l[S+R]=M}}else if(C===4){let T=c;c+=8;for(let R=0;R<16;R++){let L=4-((R&1)<<2),M=o[T+(R>>>1)]>>>L&15;M===15&&(M=o[c++]),l[S+R]=M}}else l.set(o.subarray(c,c+16),S),c+=16}}for(let E=0;E<p;E++){let b=g+E;for(let x=0;x<n;x+=4){let i=a===0?0:A[x>>>2]&3;if(Go(i!==3),i===0)for(let y=x;y<x+4;y++){let I=dc(l[y*p+E]),C=f[y]+I&255,S=b*n+y;e[S]=f[y]=C}else if(i===1)for(let y=x;y<x+4;y+=2){let I=dc(l[y*p+E]+(l[(y+1)*p+E]<<8)),C=f[y]+(f[y+1]<<8);C=C+I&65535;let S=b*n+y;e[S]=f[y]=C&255,e[S+1]=f[y+1]=C>>>8}else if(i===2){let y=x,I=l[y*p+E]+(l[(y+1)*p+E]<<8)+(l[(y+2)*p+E]<<16)+(l[(y+3)*p+E]<<24),C=f[y]+(f[y+1]<<8)+(f[y+2]<<16)+(f[y+3]<<24),S=A[x>>>2]>>>4;C=C^(I>>>S|I<<32-S);let T=b*n+y;e[T]=f[y]=C&255,e[T+1]=f[y+1]=C>>>8&255,e[T+2]=f[y+2]=C>>>16&255,e[T+3]=f[y+3]=C>>>24}}}}let h=Math.max(d,a===0?32:24);if(Go(c==o.length-h),r==="OCTAHEDRAL"){Go(n===4||n===8);let g=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer),p=n===4?127:32767;for(let w=0;w<4*t;w+=4){let B=g[w+0],v=g[w+1],E=g[w+2];B/=E,v/=E;let b=1-Math.abs(B)-Math.abs(v),x=Math.max(-b,0);B-=B>=0?x:-x,v-=v>=0?x:-x;let i=p/Math.hypot(B,v,b);g[w+0]=Math.round(B*i),g[w+1]=Math.round(v*i),g[w+2]=Math.round(b*i)}}else if(r==="QUATERNION"){Go(n===8);let g=new Int16Array(e.buffer);for(let p=0;p<4*t;p+=4){let w=g[p+3],B=w&3,v=Math.SQRT1_2/(w|3),E=g[p+0]*v,b=g[p+1]*v,x=g[p+2]*v,i=Math.sqrt(Math.max(0,1-E**2-b**2-x**2));g[p+(B+1)%4]=Math.round(E*32767),g[p+(B+2)%4]=Math.round(b*32767),g[p+(B+3)%4]=Math.round(x*32767),g[p+(B+0)%4]=Math.round(i*32767)}}else if(r==="EXPONENTIAL"){Go((n&3)===0);let g=new Int32Array(e.buffer),p=new Float32Array(e.buffer);for(let w=0;w<n*t/4;w++){let B=g[w],v=B>>24,E=B<<8>>8;p[w]=2**v*E}}else if(r==="COLOR"){Go(n===4||n===8);let g=(1<<n*2)-1,p=n===4?new Uint8Array(e.buffer):new Uint16Array(e.buffer,0,t*4),w=n===4?new Int8Array(e.buffer):new Int16Array(e.buffer,0,t*4);for(let B=0;B<t*4;B+=4){let v=p[B+0],E=w[B+1],b=w[B+2],x=p[B+3],y=(1<<31-Math.clz32(x)+1)-1,I=v+E-b,C=v+b,S=v-E-b,T=x&y>>1;T=T<<1|T&1;let R=g/y;p[B+0]=Math.round(I*R),p[B+1]=Math.round(C*R),p[B+2]=Math.round(S*R),p[B+3]=Math.round(T*R)}}};function Kt(e,t){for(let n=e.length-1;n>0;n--)e[n]=e[n-1];e[0]=t}Oo.decodeIndexBuffer=(e,t,n,o)=>{Go(o[0]===225),Go(t%3===0),Go(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=t/3,s=1,l=s+a,d=o.length-16;function u(){let p=0;for(let w=0;;w+=7){let B=o[l++];if(p|=(B&127)<<w,B<128)return p}}let f=0,A=0,c=new Uint32Array(32),m=new Uint32Array(16);function h(p){return A+=dc(p)}let g=0;for(let p=0;p<a;p++){let w=o[s++],B=w>>>4,v=w&15;if(B<15){let E=c[(B<<1)+0],b=c[(B<<1)+1],x=-1;if(v===0)x=f++,Kt(m,x);else if(v<13)x=m[v];else if(v===13)x=--A,Kt(m,x);else if(v===14)x=++A,Kt(m,x);else if(v===15){let i=u();x=h(i),Kt(m,x)}Kt(c,b),Kt(c,x),Kt(c,x),Kt(c,E),r[g++]=E,r[g++]=b,r[g++]=x}else{let E=-1,b=-1,x=-1;if(v<14){let i=o[d+v],y=i>>>4,I=i&15;E=f++,y===0?b=f++:b=m[y-1],I===0?x=f++:x=m[I-1],Kt(m,E),y===0&&Kt(m,b),I===0&&Kt(m,x)}else{let i=o[l++];i===0&&(f=0);let y=i>>>4,I=i&15;v===14?E=f++:E=h(u()),y===0?b=f++:y===15?b=h(u()):b=m[y-1],I===0?x=f++:I===15?x=h(u()):x=m[I-1],Kt(m,E),(y===0||y===15)&&Kt(m,b),(I===0||I===15)&&Kt(m,x)}Kt(c,E),Kt(c,b),Kt(c,b),Kt(c,x),Kt(c,x),Kt(c,E),r[g++]=E,r[g++]=b,r[g++]=x}}};Oo.decodeIndexSequence=(e,t,n,o)=>{Go(o[0]===209),Go(n===2||n===4);let r;n===2?r=new Uint16Array(e.buffer):r=new Uint32Array(e.buffer);let a=1;function s(){let d=0;for(let u=0;;u+=7){let f=o[a++];if(d|=(f&127)<<u,f<128)return d}}let l=new Uint32Array(2);for(let d=0;d<t;d++){let u=s(),f=u&1,A=dc(u>>>1);r[d]=l[f]+=A}};Oo.decodeGltfBuffer=(e,t,n,o,r,a)=>{let s={ATTRIBUTES:Oo.decodeVertexBuffer,TRIANGLES:Oo.decodeIndexBuffer,INDICES:Oo.decodeIndexSequence};Go(s[r]!==void 0),s[r](e,t,n,o,a)};Oo.decodeGltfBufferAsync=(e,t,n,o,r)=>{let a=new Uint8Array(e*t);return Oo.decodeGltfBuffer(a,e,t,n,o,r),Promise.resolve(a)};function nu(e){let t=e?.polygon;if(!Array.isArray(t)||t.length<3||t.length>32||!t.every(n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))||!Array.isArray(e.center)||e.center.length!==2||!e.center.every(Number.isFinite))throw new Error("Invalid boat waterline");if(!e3(e.center,t)||t.some(n=>Math.hypot(n[0]-e.center[0],n[1]-e.center[1])>2))throw new Error("Boat waterline exceeds shader bounds or has invalid winding");return e}function e3(e,t){return t.every((n,o)=>{let r=t[(o+1)%t.length];return(r[0]-n[0])*(e[1]-n[1])-(r[1]-n[1])*(e[0]-n[0])>=-1e-7})}var ru=`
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
`;var hc=`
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
 float halo=.19*exp(-r*r/.0048)+.127*exp(-r*r/.00061)+.046*exp(-r*r/.033);
 float elev=sun.y-ray.y;


 float beside=dot(ray,normalize(vec3(sun.z,0.,-sun.x)))+.03*sin(ray.y*17.+shift*40.), low=smoothstep(-.10,.24,elev);
 float air=exp(-beside*beside/mix(.018,.115,low)-elev*elev/mix(.012,.085,step(0.,elev)))*(.90+.10*sin(ray.y*52.+3.*beside))*smoothstep(.0,.05,ray.y);
 vec3 ivory=vec3(1.,.938,.721)-smoothstep(.011,.019,r)*vec3(.025,.073,.133);
 vec3 wash=mix(sky,ivory,edge*clearSky);
 wash+=vec3(1.,.714,.40)*halo*clearSky*(1.-.79*edge);
 wash=mix(wash,mix(vec3(.98,.90,.70),vec3(1.,.80,.49),smoothstep(.05,.30,r)),(cameraPosition.y<0.?.025:.25+.13*exp(-r*r/.011))*air*(.16+.84*clearSky)*(1.-edge));
 return mix(sky,wash,uVisibleSunOn);
}
`;var Ys={source:"sky_panorama.jpg",rowsTopDown:{bankTop:594,plumTop:670,shelfTop:707,seaTop:744},rates:{shelf:0,plum:.3,bank:.6,towers:1},rateStops:[[.30957,0],[.3457,.3],[.39551,.6],[.44434,1]],billowPeak:3.0567,billowLayout:"RG = field 1, BA = field 2, (c / 255) * 2 - 1, times billowPeak = pano texels per unit amplitude (RMS 1)"};var o3=1.5,au=[378,137],su=[.85,.15],n3=2.35,r3=[31,47,71],mc=e=>e.toFixed(5),a3="float skyRate(float v){ float r = "+mc(Ys.rateStops[0][1])+`;
`+Ys.rateStops.slice(1).map(([e,t],n)=>{let[o]=Ys.rateStops[n];return` r = mix(r, ${mc(t)}, clamp((v - ${mc(o)}) / ${mc(e-o)}, 0.0, 1.0));`}).join(`
`)+`
 return r; }
`,u0=`uniform float uSkyShift, uSkyNear;
`+a3+`vec2 skySway(vec2 uv){ vec2 p = vec2(uv.x + uSkyShift * skyRate(uv.y), uv.y); float u = fract(p.x);
 float far = smoothstep(.5865, .6165, u) * (1. - smoothstep(.6165, .652, u));
 float tall = smoothstep(.395, .545, p.y) * (1. - smoothstep(.56, .90, p.y));
 float mid = (u - .5367) / .031, over = max(0., 1. - mid * mid), low = smoothstep(.325, .43, p.y) * (1. - smoothstep(.44, .62, p.y));
 float sink = smoothstep(.530, .549, u) * (1. - smoothstep(.549, .568, u)), rise = smoothstep(.505, .520, u) * (1. - smoothstep(.520, .537, u));
 p += uSkyNear * vec2(.0080 * over * over, low * (.048 * sink - .022 * rise));
 return p + far * vec2(-.0092, .062 * tall); }
vec3 cloudWash(vec3 c,float v){ float bank=smoothstep(.29,.35,v)*(1.-smoothstep(.64,.72,v)); float warm=smoothstep(-.045,.095,c.r-c.b); vec3 glaze=mix(vec3(.925,.948,1.016),vec3(1.042,1.018,.985),smoothstep(.16,.54,c.r)); return c*mix(vec3(1.),glaze,bank*warm); }
`,d0=`vec3 skyJoin(vec3 c, vec2 p){
  float u = fract(p.x), v = p.y;
  float left = (1. - smoothstep(.394, .420, u)) * smoothstep(.29, .40, u) * smoothstep(.36, .42, v) * mix(.6, 1., smoothstep(.48, .57, v)) * (1. - smoothstep(.61, .72, v));
  float right = smoothstep(.630, .654, u) * (1. - smoothstep(.65, .76, u)) * smoothstep(.30, .525, v) * clamp((.655 - v) / .11, 0., 1.);
  float air = smoothstep(.05, .25, c.b - c.r);
  return c * (1. - air * (left * vec3(.10, .19, .21) + right * vec3(.48, .33, .25)));
}
`,pc=[[0,1791374],[.42,2253467],[.8,2649766],[1,3833006]],iu=e=>`vec3(${[e>>16,e>>8&255,e&255].map(t=>t.toFixed(1)).join(",")})`,s3=`uniform sampler2D uAirTile; uniform float uAirDrift; uniform vec3 uVisibleSun; varying vec3 vDomeDirection;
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
  vec3 c = ${iu(pc[0][1])};
  ${pc.slice(1).map(([e,t],n)=>`c = mix(c, ${iu(t)}, clamp((t - ${pc[n][0].toFixed(2)}) / ${(e-pc[n][0]).toFixed(2)}, 0.0, 1.0));`).join(`
  `)}
  c = highSky(c);
  c = (c + fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  return pow(c * 0.9478672986 + 0.0521327014, vec3(2.4));
}
`,gc=[.16,.72];function cu({scene:e,build:t,phone:n=!1,halve:o,visibleSun:r,visibleSunOn:a,billow:s=!0,still:l=!1}){let d=new Be(new Ga(2900,48,32),new lt({side:Vl,fog:!1,depthWrite:!1}));d.material.defines={USE_UV:""};let u={value:0};d.material.onBeforeCompile=D=>{D.uniforms.uAirTile=Dn.air,D.uniforms.uAirDrift=u,D.uniforms.uVisibleSun=r,D.vertexShader=`varying vec3 vDomeDirection;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vDomeDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;`),D.fragmentShader=s3+i3+D.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = domeBlue(1.0 - vUv.y, gl_FragCoord.xy);`)},d.material.customProgramCacheKey=()=>"sky-dome",d.renderOrder=2,e.add(d);let f=new Xn().load((n?"./sky_panorama_phone.jpg?v=":"./sky_panorama.jpg?v=")+t,D=>{o&&!n&&o(D),y.visible=!0});n&&(f.userData.halved=!0),f.colorSpace=Bo,f.wrapS=Os;let A={value:0},c={value:0},m={value:new j},h=null;s&&(h=new Xn().load("./sky_billow.png?v="+t),h.wrapS=Os,h.wrapT=Yn,h.minFilter=Gt,h.generateMipmaps=!1);let g=2500,p=Math.tan(28.74*Math.PI/180),w=Math.tan(-12.196*Math.PI/180),B=g*.747*(p-w),v=D=>new lt({map:f,side:Vl,fog:!1,depthWrite:!1,transparent:D}),E=v(!0),b=v(!1);E.onBeforeCompile=b.onBeforeCompile=D=>{D.uniforms.uVisibleSun=r,D.uniforms.uVisibleSunOn=a,D.uniforms.uSkyShift=A,D.uniforms.uSkyNear=c,h&&(D.uniforms.uSkyBillow=m,D.uniforms.uSkyBillowMap={value:h}),D.vertexShader=`varying vec3 vSkyDirection;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSkyDirection=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;`),D.fragmentShader=hc+`varying vec3 vSkyDirection;
`+u0+d0+(h?`#define SKY_BILLOW
uniform vec3 uSkyBillow; uniform sampler2D uSkyBillowMap;
`:"")+D.fragmentShader,D.fragmentShader=D.fragmentShader.replace("#include <map_fragment>",`{ float hv = 0.717; float v = vMapUv.y;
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
         diffuseColor *= sampledDiffuseColor; }`),D.fragmentShader=D.fragmentShader.replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
       diffuseColor.a *= 1.0 - smoothstep(${gc[1]}, 0.985, vMapUv.y);
       diffuseColor.a *= smoothstep(0.02, ${gc[0].toFixed(2)}, vMapUv.y);   // bottom seam too`)};let x=new Be(new $t(g,g,B,96,3,!0),E),i=x.geometry,y=new Be(i.clone(),b);for(let D of[i,y.geometry]){let{position:F,uv:z}=D.attributes,_=97,H=[];[gc[1],gc[0]].forEach((G,N)=>{for(let P=(N+1)*_;P<(N+2)*_;P++)F.setY(P,(G-.5)*B),z.setY(P,G)});for(let G of D===i?[0,2]:[1])for(let N=0;N<_-1;N++){let P=G*_+N,O=P+_;H.push(P,O,P+1,O,O+1,P+1)}D.setIndex(H)}y.renderOrder=3,y.visible=!!f.version,x.add(y),x.position.y=g*.747*w+B/2,x.renderOrder=-2,x.onBeforeRender=y.onBeforeRender=(D,F,z)=>{let _=z.matrixWorld.elements;c.value=1-Dt.smoothstep(Math.hypot(_[12]-14,_[14]),45,100)},e.add(x);let I=d.geometry.index.array,C=d.geometry.parameters.widthSegments*6,S=13.5*C,T=I.slice(S,S+2*C);I.copyWithin(S,S+2*C),I.set(T.subarray(C),I.length-2*C),I.set(T.subarray(0,C),I.length-C),d.material.onBeforeRender=(D,F,z,_)=>{let H=z.matrixWorld.elements,G=0;if(f.version&&x.visible&&E.visible&&E.opacity===1&&x.layers.test(z.layers)&&z.isPerspectiveCamera&&z.near<5&&H[12]**2+H[14]**2<1e6&&H[13]>-100&&H[13]<500){let N=z.projectionMatrix.elements;G=H[13]<0||N[2]||N[6]?1:2}_.setDrawRange(0,_.index.count-C*G)};let R=0,L=Math.PI*2,M=n3*Ys.billowPeak/Math.sqrt(1.5);function Q(D){R=D;let F=su[0]*Math.sin(L*R/au[0])+su[1]*Math.sin(L*R/au[1]);A.value=o3/360*F,u.value=R/9e3,m.value.set(...r3.map(z=>M*Math.sin(L*R/z)))}function k(D){l||Q(R+D)}return{panoTex:f,billowTex:h,dome:d,band:x,mid:y,shift:A,near:c,update:k,setTime:Q,get t(){return R}}}var nr=.02,Za=9.8,lu=new j(.84,.24,.485).normalize(),c3=`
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
  }`,fu=`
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
  ${fu}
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
  ${fu}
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
  }`;function Au({scene:e,camera:t,rand:n=Math.random}){let o=($,ee)=>$+(ee-$)*n(),r=0,a=[0,1,2].map(()=>{let $={uPhase:{value:0},uAmp:{value:.05},uFlex:{value:0},uMap:{value:null},uSun:{value:lu},uSea:{value:nr},uWet:{value:1}},ee=new Be(new ot,new yt({uniforms:$,vertexShader:c3,fragmentShader:l3,side:nt,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,leap:null}}),s=a[0].mesh,l=!1;function d($){$.material.map&&($.material.map.colorSpace=Bo);for(let ee of a)ee.mesh.geometry=$.geometry,ee.u.uMap.value=$.material.map;l=!0}let u=new $t(1,1,1,48,8,!0),f=Array.from({length:6},()=>{let $={uAge:{value:0},uR0:{value:.1},uR1:{value:.3},uH:{value:.3},uSeed:{value:0},uOpacity:{value:1},uSun:{value:lu},uC:{value:new j}},ee=new Be(u,new yt({uniforms:$,vertexShader:f3,fragmentShader:A3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1}}),A=new Ki(.5,40).rotateX(-Math.PI/2),c=Array.from({length:6},()=>{let $={uAge:{value:0},uSeed:{value:0},uOpacity:{value:1},uC:{value:new j}},ee=new Be(A,new yt({uniforms:$,vertexShader:m3,fragmentShader:p3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,ee.renderOrder=-1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1,r:.5}}),m=new Po(1,1),h=Array.from({length:8},()=>{let $={uAge:{value:0},uOpacity:{value:.2}},ee=new Be(m,new yt({uniforms:$,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:h3,transparent:!0,depthWrite:!1,fog:!1}));return ee.visible=!1,ee.frustumCulled=!1,e.add(ee),{mesh:ee,u:$,t0:-1e9,life:1.3,p:new j,size:.4}}),g=160,p=new ot,w=new Float32Array(g*12),B=[];for(let $=0;$<g;$++){w.set([-1,-1,0,1,-1,0,1,1,0,-1,1,0],$*12);let ee=$*4;B.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}p.setAttribute("position",new Fe(w,3)),p.setIndex(B),p.userData.dynamic=!0;let v=new Fe(new Float32Array(g*12),3),E=new Fe(new Float32Array(g*12),3),b=new Fe(new Float32Array(g*4).fill(-1e9),1),x=new Fe(new Float32Array(g*4),1);p.setAttribute("aP0",v),p.setAttribute("aV0",E),p.setAttribute("aT0",b),p.setAttribute("aSize",x);let i={uT:{value:0},uPx:{value:.001},uSea:{value:nr}},y=new Be(p,new yt({uniforms:i,vertexShader:u3,fragmentShader:d3,transparent:!0,depthWrite:!1,side:nt,fog:!1}));y.frustumCulled=!1,y.visible=!1,e.add(y);let I=0,C=-1;function S($,ee,Z,he=r){let fe=I;I=(I+1)%g;for(let Ae=fe*4;Ae<fe*4+4;Ae++)v.setXYZ(Ae,$.x,$.y,$.z),E.setXYZ(Ae,ee.x,ee.y,ee.z),b.setX(Ae,he),x.setX(Ae,Z);v.needsUpdate=E.needsUpdate=b.needsUpdate=x.needsUpdate=!0,C=Math.max(C,he+1.7)}let T=null,R=0,L=[-1e9,-1e9,-1e9,-1e9];function M($){T=$}let Q=$=>$.reduce((ee,Z)=>r-Z.t0>Z.life?Z:r-ee.t0>r-Z.t0?ee:Z,$[0]),k=new j,D=new j;function F($,ee,Z,he,fe=0){let Ae=Z?1+.6*fe:.45,ve=Z?.8:.4,me=Q(f);me.t0=r,me.life=ve,me.mesh.position.set($,nr-.01,ee),me.mesh.visible=!0,me.u.uR0.value=Z?.08:.04,me.u.uR1.value=Z?.15*Ae:.08,me.u.uH.value=Z?o(.4,.52)*Ae:o(.22,.3),me.u.uSeed.value=n(),me.u.uC.value.set($,nr,ee);let Ce=Q(c);Ce.t0=r,Ce.life=Z?3.2:2,Ce.r=Z?.55*Ae:.3,Ce.mesh.position.set($,nr+.004,ee),Ce.mesh.visible=!0,Ce.u.uSeed.value=n(),Ce.u.uC.value.set($,nr,ee);let De=Math.round(Z?o(22,34)*Math.min(Ae,1.4):o(8,12)),Se=me.u.uR1.value;for(let se=0;se<De;se++){let ge=o(0,Math.PI*2),re=o(55,80)*Math.PI/180,ce=Z?o(1.5,3):o(1.1,2.2);k.set($+Math.cos(ge)*Se*.8,nr+o(.02,.12),ee+Math.sin(ge)*Se*.8),D.set(Math.cos(ge)*Math.cos(re)*ce+he.x*.15,Math.sin(re)*ce,Math.sin(ge)*Math.cos(re)*ce+he.z*.15),S(k,D,o(.015,.03),r+(Z?.06:0)+o(0,.05))}if(Z)for(let se=0;se<3;se++){let ge=Q(h);ge.t0=r+.05*se,ge.life=o(1,1.5),ge.size=o(.35,.6)*Ae,ge.p.set($+o(-.15,.15),nr+o(.1,.25),ee+o(-.15,.15)),ge.u.uOpacity.value=o(.05,.1)}if(T){let se=R;R=(R+1)%4,T[se].set($,ee,0,Z?1:.6),L[se]=r}}let z=new no,_=new no,H=new et,G=new j(0,1,0),N=new j(0,0,1),P=new j,O=new j,K=new j;function U($,ee,Z=o(0,Math.PI*2)){let he=l&&a.find(pe=>!pe.leap);if(!he)return!1;let fe=o(.5,.66),Ae=o(.4,.75),ve=.55*fe,me=Ae+ve,Ce=Math.sqrt(2*me/Za),De=2*Ce,Se=Za*Ce,se=o(1.7,2.6),ge=se/De,re=(Se-Math.sqrt(Se*Se-2*Za*ve))/Za,ce=n()<.55?o(.6,1):o(0,.3);return he.leap={t0:r,L:fe,dur:De,vy:Se,vh:ge,dir:new j(Math.cos(Z),0,Math.sin(Z)),x0:$,z0:ee,depth:ve,tOut:re,tIn:De-re,roll:(n()<.5?-1:1)*(.15+.75*ce),slap:ce,kick:n()<.5?-1:1,phase:o(0,6.28),crossed:0},he.mesh.scale.setScalar(fe),he.mesh.visible=!0,!0}let q=[];function W($){if(!l)return!1;let ee=r,Z=o(0,Math.PI*2),he=null;for(let fe of $){let Ae=fe===he;he=fe,Ae||(Z=o(0,Math.PI*2)),q.push({at:ee,x:fe.x+(Ae?o(-1.6,1.6):0),z:fe.z+(Ae?o(-1.6,1.6):0),a:Z+o(-.5,.5)}),ee+=Ae?o(.25,1.1):o(.4,2.2)}return!0}function V($,ee,Z){return Z.set($.x0+$.dir.x*$.vh*ee,nr-$.depth+$.vy*ee-.5*Za*ee*ee,$.z0+$.dir.z*$.vh*ee)}function oe($,ee){let Z=$.leap,he=r-Z.t0,fe=$.u;if(he>Z.dur+.25){$.leap=null,$.mesh.visible=!1;return}V(Z,he,$.mesh.position);let Ae=Math.max(0,he-.05);O.set(Z.dir.x*Z.vh,Z.vy-Za*Ae,Z.dir.z*Z.vh),H.lookAt(O,P,G),z.setFromRotationMatrix(H);let ve=Math.min(1,Math.max(0,(he-Z.tOut)/Math.max(Z.tIn-Z.tOut,.01)));z.multiply(_.setFromAxisAngle(N,Z.roll*(ve*ve*(3-2*ve)))),$.mesh.quaternion.copy(z);let me=he-Z.tOut,Ce=he<Z.tOut?1:Math.exp(-Math.max(0,me)/.12);Z.phase+=ee*(he<Z.tOut?8:5)*6.2832,fe.uPhase.value=Z.phase,fe.uAmp.value=.1*Ce+.012,fe.uFlex.value=Z.kick*.5*(.15*te(.55,.95,ve)-.1*Math.exp(-Math.max(0,me)/.1)*(he>Z.tOut?1:0)),me>0&&me<.22&&n()<Math.min(1,ee*50)&&($.mesh.localToWorld(K.set(0,0,-.42)),S(K,O.clone().multiplyScalar(.5).add(D.set(o(-.4,.4),o(-.2,.5),o(-.4,.4))),o(.025,.045))),Z.crossed===0&&he>=Z.tOut&&(Z.crossed=1,V(Z,Z.tOut,k),F(k.x,k.z,!1,O)),Z.crossed===1&&he>=Z.tIn&&(Z.crossed=2,V(Z,Z.tIn,k),F(k.x,k.z,!0,O,Z.slap))}function te($,ee,Z){let he=Math.min(1,Math.max(0,(Z-$)/(ee-$)));return he*he*(3-2*he)}function ae($){r+=$;for(let ee=q.length-1;ee>=0;ee--)if(r>=q[ee].at){let Z=q.splice(ee,1)[0];U(Z.x,Z.z,Z.a)}for(let ee of a)ee.leap&&oe(ee,$);for(let ee of f){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z)}for(let ee of c){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.scale.setScalar(2*ee.r*(.45+.55*(1-Math.pow(1-Math.min(1,Z*3),2)))))}for(let ee of h){let Z=(r-ee.t0)/ee.life;ee.mesh.visible=Z>=0&&Z<=1,ee.mesh.visible&&(ee.u.uAge.value=Z,ee.mesh.position.copy(ee.p).y+=.12*Z*ee.life,ee.mesh.quaternion.copy(t.quaternion),ee.mesh.scale.setScalar(ee.size*(.7+.6*Z)))}if(y.visible=r<C,i.uT.value=r,y.visible&&(i.uPx.value=2*Math.tan(t.fov*Math.PI/360)/(globalThis.innerHeight||720)),T)for(let ee=0;ee<4;ee++){let Z=r-L[ee];Z>4.5?T[ee].w=0:T[ee].z=Z}}return{fish:s,fishes:a.map($=>$.mesh),setModel:d,setRipples:M,start:U,school:W,update:ae,splash:F,parts:{crowns:f,foams:c,mists:h,drops:y},get active(){return q.length>0||a.some($=>$.leap)},get ready(){return l}}}var Nt={uniform:{value:new j(0,0,-1)},reach:5.4,step:.6,on:!0,sync:!1,whole:!1},g3=Nt.step.toFixed(2),v3=10,vc=8,nn=36,un=12,du=e=>e!==0&&(e&1)===0,hu=(e,t)=>e?t?Math.max(2,e&-2):e|1:0,mu=(e,t,n)=>(e===4||e===6)&&t.length===(e-2)*3&&n.startsWith(t.join()+",");function pu(e,t,n,o,r,a){if(e.getY(t+n-1)===e.getY(t)&&e.getX(t+n-1)===e.getX(t))return 0;let s=o+Math.min(e.getY(t),e.getY(t+1))*a.y-r;if(!(s>.05&&s<.8))return 0;for(let l=t;l<t+2;l++)e.setY(l,e.getY(l)-(s+.02)/a.y);return s}function gu(e,t,n){let o=r=>Math.max(-32767,Math.min(32767,Math.round(r)));for(let r=0;r<t.length;r++){let a=3*(t[r]+n[r]-2),s=a+3,l=a-6,d=a-3,u=0,f=0;for(let c=0;c<3;c++){let m=e[a+c]+e[s+c]-e[l+c]-e[d+c],h=e[s+c]-e[a+c];u+=m*m/4,f+=h*h}let A=Math.min(.8,.9*Math.sqrt(f)/Math.max(1,Math.sqrt(u)));for(let c=0;c<3;c++){let m=(e[a+c]+e[s+c])/2,h=m+A*(m-(e[l+c]+e[d+c])/2),g=.03*(e[s+c]-e[a+c]);e[a+c]=o(h-g),e[s+c]=o(h+g)}}}var x3=.27,y3=.23,h0=.22;function vu(e,t,n,o){let r=0,a=[0,0,0,0];for(let s=n;s<o;){if(!du(t[s*4+3])){s++;continue}let l=s*3;s+=vc;let d=0,u=0,f=!1,A=0,c=0,m=0,h=0,g=0,p=0;for(let b=0;b<4;b++){let x=l+b*6,i=e[x+3]-e[x],y=e[x+4]-e[x+1],I=e[x+5]-e[x+2],C=(e[x]+e[x+3])/2,S=(e[x+1]+e[x+4])/2,T=(e[x+2]+e[x+5])/2;a[b]=Math.sqrt(i*i+y*y+I*I),a[b]>u&&(u=a[b]),b&&(d+=Math.sqrt((C-h)**2+(S-g)**2+(T-p)**2),i*A+y*c+I*m<0&&(f=!0)),A=i,c=y,m=I,h=C,g=S,p=T}if(!d||!f&&u<=x3*d&&a[3]<=h0*1.6*u)continue;r++;let w=Math.min(1,y3*d/u),B=0,v=0,E=0;for(let b=0;b<4;b++){let x=l+b*6,i=(e[x+3]-e[x])*B+(e[x+4]-e[x+1])*v+(e[x+5]-e[x+2])*E<0?-1:1,y=i*.5*w*(b===3&&a[3]>h0*u?h0*u/a[3]:1);for(let I=0;I<3;I++){let C=(e[x+I]+e[x+I+3])/2,S=y*(e[x+I+3]-e[x+I]);e[x+I]=Math.round(C-S),e[x+I+3]=Math.round(C+S)}B=e[x+3]-e[x],v=e[x+4]-e[x+1],E=e[x+5]-e[x+2]}}return r}function w3(e,t,n,o){let r=n.length/4,a=0,s=A=>{for(let c=0;c<r;)du(n[c*4+3])?((e[(c+6)*3+1]||e[(c+7)*3+1])&&A(c),c+=vc):c++};s(()=>a++);let l=new Int16Array(a*nn),d=new Uint8Array(a*un),u=new Float32Array(a),f=0;return s(A=>{let c=f*nn,m=f*un;for(let h=A;h<A+vc;h++)l[c++]=e[h*3],l[c++]=e[h*3+1],l[c++]=e[h*3+2],l[c++]=h-A&1?h-A===1?o[A]-32768:0:Math.round(t[h*4+3]*32767/255);for(let h=0;h<4;h++)l[c++]=n[A*4+h];for(let h=A;h<A+vc;h+=2)for(let g=0;g<3;g++)d[m++]=t[h*4+g]+t[h*4+4+g]+1>>1;u[f++]=o[A]/65535}),{count:a,shape:l,tint:d,own:u}}var xu="swA swB swC swD swE swF swG swH".split(" "),yu=`
  uniform vec3 uSward;
  #ifdef SWARD
  uniform vec3 uRootC, uRootH; attribute vec4 _root3q;
  attribute vec4 ${xu.join(", ")}, swT0, swT1, swT2;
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
`,wu=`
  #ifdef BLADE_NEAR
  { vec2 off = _root - uSward.xy; bool here = dot(off, off) < uSward.z && mod(floor(_root3q.w * 32767. + .5), 2.) < .5 && uMirror < .5;
    #ifdef SWARD
    here = !here;
    #endif
    if (here) transformed.xyz = vec3(0., -1.0e4, 0.); }
  #endif
`;function E3(e,t,n,o){let r=c=>{let m=Math.sin(n*917.3+c*78.2)*43758.5;return m-Math.floor(m)},a=1.5*(r(1)-.5),s=Math.cos(a)*(.78+.18*r(2)),l=Math.sin(a)*(.78+.18*r(2)),d=6.2832*r(3),u=.08+.11*r(4),f=.74+.24*r(5);for(let c=t;c<t+32;c+=4){let m=e[c],h=e[c+2];e[c]=s*m+l*h,e[c+1]*=f,e[c+2]=s*h-l*m}e[t+15]=32767;let A=(c,m)=>{e[t+c]=Math.max(-32767,Math.min(32767,e[t+c]+m/o[c-32]))};A(32,u*Math.cos(d)),A(33,-.012),A(34,u*Math.sin(d))}function b3(e,t,n){let o=.8+.09*(n*13.7%1);for(let r=t;r<t+un;r++)e[r]=Math.round(e[r]*(r%3===(t+2)%3?Math.min(1,o+.07):o))}var ra=3,dn=12,Wo=1.2,B3=.9,I3=(e,t)=>e*e+t*t<Wo*Wo?0:1+Math.min(dn-1,Math.floor((Math.atan2(t,e)/Math.PI+1)*dn/2)),rr=[2,3],C3=e=>e<rr[0]?0:e<rr[1]?1:2,uu=(e,t)=>e<0?0:e===0?Wo:e>rr.length?t:rr[e-1],S3=(e,t,n=Wo)=>[e,e+1].flatMap(o=>{let r=(o*2/dn-1)*Math.PI;return[n*Math.cos(Math.PI/dn),t/Math.cos(Math.PI/dn)].map(a=>[a*Math.cos(r),a*Math.sin(r)])}),M3=[[-Wo,-Wo],[-Wo,Wo],[Wo,-Wo],[Wo,Wo]];function R3(e,t,n,o,r,a,s,l=Wo){let d=t<0?M3:S3(t,r,l);return e.every(({normal:u,constant:f})=>d.some(([A,c])=>u.x*(n+A)+u.z*(o+c)+Math.max(u.y*a,u.y*s)+f>-B3))}function Eu(e,t,{pairs:n=10,reach:o=Nt.reach,thick:r=!1,points:a=!1,sync:s=!1}={}){Nt.reach=o,Nt.sync=s;let l=e.getContext(),d=new et,u=new ho,f=new Map,A=new ke(1e6,1e6),c=null,m=null,h=0,g=[],p=[],w=[],B,v,E=!0,b=0,x=0,i=[];function y(L){let M=[],Q=new Fe(new Float32Array(n*6),3);h=L;for(let D=2;D<n*2;D+=2)M.push(D-2,D-1,D,D-1,D+1,D);B=new Xl(new Int16Array(L*nn),nn),v=new Xl(new Uint8Array(L*un),un);for(let D of[B,v])D.setUsage(Ha);let k=new HA(M,1);return Array.from({length:dn+1},()=>Array.from({length:rr.length+1},()=>{let D=new Oa;return D.setIndex(k),D.setAttribute("position",Q),D.boundingSphere=new Vt,I(D,0,0),D}))}function I(L,M,Q){let k=M*nn,D=M*un;L.instanceCount=Q,L.userData.from=M,L.userData.filled=x,xu.forEach((F,z)=>L.setAttribute(F,new Jn(B,4,k+z*4,!0))),L.setAttribute("_root3q",new Jn(B,4,k+32,!0));for(let F=0;F<3;F++)L.setAttribute("swT"+F,new Jn(v,4,D+F*4,!0))}function C(L){return m||(m=L.clone(),m.onBeforeCompile=L.onBeforeCompile,Object.hasOwn(L,"customProgramCacheKey")&&(m.customProgramCacheKey=L.customProgramCacheKey),m.defines={...L.defines,SWARD:n-1,...a?{SHADE_AT_POINTS:1}:{}},m.name=(L.name||"blade")+" sward",m)}function S(L){let M=L.mesh.geometry,Q=M.attributes,k=Q.position.count,D=[Q.position,Q.color,Q._root3q,Q._phase].map(N=>e.isolaAttributes.get(N)?.buffer);if(D.some(N=>!N))return null;let F=[k*6,k*4,k*8,k*2],z=F.reduce((N,P)=>N+P),_=l.createBuffer(),H=0;l.bindBuffer(l.COPY_WRITE_BUFFER,_),l.bufferData(l.COPY_WRITE_BUFFER,z,l.STREAM_READ),D.forEach((N,P)=>{l.bindBuffer(l.COPY_READ_BUFFER,N),l.copyBufferSubData(l.COPY_READ_BUFFER,l.COPY_WRITE_BUFFER,0,H,F[P]),H+=F[P]}),l.bindBuffer(l.COPY_READ_BUFFER,null),l.bindBuffer(l.COPY_WRITE_BUFFER,null);let G=Nt.sync?null:l.fenceSync(l.SYNC_GPU_COMMANDS_COMPLETE,0);return l.flush(),{buffer:_,wait:G,n:k,total:z,seen:b,blades:null}}function T(L){if(L.blades)return!0;if(L.wait){let k=l.clientWaitSync(L.wait,0,0);if(k!==l.ALREADY_SIGNALED&&k!==l.CONDITION_SATISFIED)return!1;l.deleteSync(L.wait)}let M=new ArrayBuffer(L.total),Q=L.n;return l.bindBuffer(l.COPY_READ_BUFFER,L.buffer),l.getBufferSubData(l.COPY_READ_BUFFER,0,new Uint8Array(M)),l.bindBuffer(l.COPY_READ_BUFFER,null),l.deleteBuffer(L.buffer),L.buffer=L.wait=null,L.blades=w3(new Int16Array(M,0,Q*3),new Uint8Array(M,Q*6,Q*4),new Int16Array(M,Q*10,Q*4),new Uint16Array(M,Q*18,Q)),E=!0,!0}function R(L,M,Q){let k=t.c.value,D=t.h.value,F=[D.x/32767,D.y/32767,D.z/32767],z=Nt.reach*Nt.reach,_=Math.ceil(Nt.reach*3),H=Array.from({length:(dn+1)*_},()=>[]),G=0,N=0;if(Q.forEach(({blades:O},K)=>{for(let U=0;U<O.count;U++){let q=U*nn+32,W=k.x+F[0]*O.shape[q]-L,V=k.z+F[2]*O.shape[q+2]-M,oe=W*W+V*V;if(oe>=z)continue;let te=Math.sqrt(oe);O.own[U]<=Math.max(Zi(Math.max(0,te-1)),Zi(te),Zi(te+1))+1e-4&&(H[I3(W,V)*_+Math.floor(te*3)].push(K*65536+U),G+=r?2:1)}}),G>h){for(let O of i.flat())O.dispose();i=y(Math.ceil(G*1.35)),c.children.forEach((O,K)=>{O.geometry=i[K][0]})}let P=rr.length+1;x++,w=Array((dn+1)*P+1).fill(0),g=Array((dn+1)*P).fill(1e9),p=Array((dn+1)*P).fill(-1e9);for(let O=0;O<H.length;O++){let K=O%_,U=Math.floor(O/_)*P+C3((K+.5)/3);(K===0||K===rr[0]*3||K===rr[1]*3)&&(w[U]=N);for(let q of H[O]){let W=Q[q>>>16].blades,V=q&65535,oe=k.y+F[1]*W.shape[V*nn+33];oe<g[U]&&(g[U]=oe),oe>p[U]&&(p[U]=oe);for(let te=0;te<=+r;te++)B.array.set(W.shape.subarray(V*nn,(V+1)*nn),N*nn),v.array.set(W.tint.subarray(V*un,(V+1)*un),N*un),te&&(E3(B.array,N*nn,W.own[V],F),b3(v.array,N*un,W.own[V])),N++}}for(let[O,K]of[[B,nn],[v,un]])O.clearUpdateRanges(),O.addUpdateRange(0,G*K),O.needsUpdate=!0;w[(dn+1)*P]=G,A.set(L,M),E=!1}return{get mesh(){return c},held:f,state:Nt,material:C,update(L){let M=Nt.uniform.value,Q=fn[0];if(!Q?.near||!Q.mesh.parent)return;if(!c){c=new Ut,c.name="near_sward",c.matrixAutoUpdate=!1,c.matrix.copy(Q.mesh.matrix),Q.mesh.parent.add(c),i=y(1024);for(let[O]of i){let K=new Be(O,C(Q.near));K.name="near_sward",K.renderOrder=-1,K.castShadow=K.frustumCulled=K.matrixAutoUpdate=!1,K.raycast=()=>{},K.layers.set(ra),c.add(K)}c.updateMatrixWorld(!0)}m.clippingPlanes!==Q.near.clippingPlanes&&(m.clippingPlanes=Q.near.clippingPlanes,m.clipIntersection=Q.near.clipIntersection,m.needsUpdate=!0),b++;let{x:k,y:D,z:F}=L.position,z=Nt.reach+Nt.step,_=[],H=Nt.on,G=!1;if(Nt.on)for(let O of fn){let{min:K,max:U}=O.c,q=Math.max(K[0]-k,0,k-U[0]),W=Math.max(K[1]-D,0,D-U[1]),V=Math.max(K[2]-F,0,F-U[2]);if(q*q+W*W+V*V>z*z)continue;G=!0;let oe=f.get(O);if(!oe){if(oe=S(O),!oe){H=!1;continue}f.set(O,oe)}oe.seen=b,T(oe)?_.push(oe):H=!1}let N=Math.hypot(k-A.x,F-A.y);if(H&&G&&(E||N>Nt.step)){R(k,F,_);for(let[O,K]of f)f.size>v3&&K.seen!==b&&K.blades&&f.delete(O)}let P=Nt.on&&G&&Math.hypot(k-A.x,F-A.y)<1.2&&w.at(-1)>0;if(M.set(A.x,A.y,P?Nt.reach*Nt.reach:-1),c.visible=P,P){L.layers.enable(ra),L.updateMatrixWorld(),u.setFromProjectionMatrix(d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));let O=rr.length+1;c.children.forEach((K,U)=>{let q=-1,W=0;for(let ae=0,$=U*O;ae<O;ae++,$++)w[$+1]>w[$]&&(Nt.whole||R3(u.planes,U-1,A.x,A.y,uu(ae+1,Nt.reach),g[$]-.05,p[$],uu(ae,Nt.reach)))&&(q<0&&(q=ae),W=ae);if(K.visible=q>=0,!K.visible)return;let V=i[U][q],oe=w[U*O+q],te=w[U*O+W+1]-oe;(V.userData.from!==oe||V.userData.filled!==x)&&I(V,oe,te),V.instanceCount=te,K.geometry=V})}}}}var Q3=34,es=21,bu=2.5,Bu=2.4,k3=es/bu+Bu;function Iu(e,t,n,o,r=0){let a=e.x-t.x*es*.45,s=e.z-t.y*es*.45,l=[];for(let d=0;d<=es+.01;d+=es/10)for(let u of[-1.3,0,1.3]){let f=a+t.x*d-t.y*u,A=s+t.y*d+t.x*u;if(o(f,A))return null;u===0&&l.push(Math.max(r,n(f,A)))}return l[0]<r+.2?null:{from:new ke(a,s),ground:new j(l[0],Math.max(l[4],l[5],l[6]),l[10])}}function T3(){let e=[],t=[];[[0,.1,0],[.25,.34,.05],[.55,.48,.13],[.82,.4,.24],[1,.2,.34]].forEach(([r,a,s],l)=>{for(let d of[-1,0,1])e.push(d*a,r-.5-(d===0&&l===4?.13:0),s+(d?.1:0)*r);if(l)for(let d of[0,1]){let u=l*3+d,f=u-3;t.push(f,f+1,u,f+1,u+1,u)}});let o=new Oa;return o.setAttribute("position",new Te(e,3)),o.setIndex(t),o.instanceCount=Q3,o}var D3=`
uniform vec2 uFrom, uWay; uniform vec3 uGround; uniform float uAge, uOwn; varying vec3 vPaint;
float lot(float a,float b){ return fract(sin(a*12.9898+b*78.233+uOwn*3.17)*43758.5453); }
void main(){
  float n=float(gl_InstanceID)+1., h1=lot(n,1.), h2=lot(n,2.), h3=lot(n,3.), h4=lot(n,4.);
  float age=uAge-${Bu.toFixed(1)}*h1*h1, s=${bu.toFixed(1)}*age, k=clamp(s/${es.toFixed(1)},0.,1.);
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
`;function Cu(e){let t={uFrom:{value:new ke},uWay:{value:new ke(1,0)},uGround:{value:new j},uAge:{value:0},uOwn:{value:0}},n=new yt({uniforms:t,side:nt,vertexShader:D3,fragmentShader:`varying vec3 vPaint;
void main(){ gl_FragColor=vec4(vPaint,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),o=new Be(T3(),n);o.name="petals on the wind",o.frustumCulled=o.castShadow=o.matrixAutoUpdate=o.visible=!1,o.layers.set(ra),o.raycast=()=>{},e.add(o);let r=null;return{mesh:o,get flying(){return r!==null},start(a,s,l,d){t.uFrom.value.copy(s.from),t.uGround.value.copy(s.ground),t.uWay.value.copy(l),t.uOwn.value=d,r=a},update(a){if(r===null)return;let s=a-r;if(s>k3){r=null,o.visible=!1;return}o.visible=!0,t.uAge.value=s}}}var{sin:ts,cos:js,PI:os,min:aa,max:sa,hypot:z3,abs:Ru}=Math,m0=2*os,_3=(e,t,n)=>e+(t-e)*n;var Do=6,ns=7,Su=[.9,1.02,1.08,1.04,.92,.66],L3=.088,Mu={full:[0,3,1,4,0,2,5,Do,Do,Do,Do,Do,ns,ns],light:[0,3,1,4,2,Do,Do,Do,ns,ns]},F3=[[0,.045],[.25,.25],[.5,.435],[.75,.58],[.91,.64],[.985,.61],[.99,.52],[.955,.4],[.915,.27],[.87,.135],[.815,.02],[.755,-.045],[.5,-.05],[.25,-.035],[0,-.03]],H3=[[0,.02],[.25,.065],[.5,.065],[.67,.02],[.755,-.09],[.768,-.23],[.725,-.375],[.635,-.5],[.505,-.59],[.355,-.62],[.215,-.575],[.105,-.45],[.045,-.29],[0,-.11]],N3=(e,t)=>{let n=e.length-1,o=aa(n-1e-6,sa(0,t*n)),r=Math.floor(o),a=o-r,s=l=>e[sa(0,aa(n,l))];return[0,1].map(l=>{let d=s(r-1)[l],u=s(r)[l],f=s(r+1)[l],A=s(r+2)[l];return .5*(2*u+(f-d)*a+(2*d-5*u+4*f-A)*a*a+(3*u-d-3*f+A)*a*a*a)})};function P3(e,t,n){let o=N3(t?H3:F3,n),r=(l,d)=>sa(0,1-Ru(n-l)/d),a=sa(0,aa(1,(o[0]-.35)/.3)),s=1;return e===1&&(s+=t?.13*r(.5,.09):.1*r(.34,.07)-.05*r(.46,.12)),e>=2&&e<=4&&(s+=a*(t?.022*js(n*m0*11)+(e===2?0:.1*r(.5,.06)):.016*js(n*m0*14)+.055*r(.41,.05)-.045*r(.56,.1))),e===5&&(s-=t?.05:.03*r(.4,.2)),[o[0]*s,o[1]*s]}function G3(e){let t={pos:[],nor:[],part:[],ink:[],index:[]},n={pos:[],nor:[],part:[],ink:[],index:[]},o=(s,l,d,u,f)=>(s.pos.push(...l),s.nor.push(...d),s.part.push(...u),s.ink.push(...f),s.pos.length/3-1);e.forEach((s,l)=>{let d=l*7%10/10,u=(A,c)=>A.forEach(([m,h,g,p,w],B)=>{let v=A[sa(0,B-1)],E=A[aa(A.length-1,B+1)],b=-(E[1]-v[1])/(Ru(E[0]-v[0])+1e-6);for(let x=0;x<c;x++){let i=x/c*m0,y=z3(1,b),I=o(t,[h*js(i),p+g*ts(i),m],[js(i)/y,ts(i)/y,b/y],[l,0,d,s],w);if(B){let C=I-c,S=I-x+(x+1)%c;t.index.push(C,S-c,I,S-c,S,I)}}}),f=(A,c,m)=>A.forEach((h,g)=>{let p=o(t,[h[0]-c,h[1],h[2]],[0,1,0],[l,0,d,s],m);o(t,[h[0]+c,h[1]+c,h[2]],[0,1,0],[l,0,d,s],m),g&&t.index.push(p-2,p-1,p,p-1,p+1,p)});if(s<6){let A=L3*Su[s],c=[[.3,.28,.24],[.22,.2,.1],[.05,.036,.03],[.105,.042,.022],[.15,.075,.03],[.15,.165,.26]][s],m=c.map(g=>g*.42),h=Su[s];u([[-.03,3e-4,3e-4,0,m],[-.0285,.0026,.0024,0,m],[-.024,.0033,.003,0,m],[-.0205,.0024,.0024,0,m],[-.016,.0044,.0044,4e-4,c],[-.008,.0054,.0052,6e-4,c],[-.001,.004,.004,0,c],[.004,.0032,.0031,0,m],[.014,.0036,.0034,-4e-4,m],[.026,.0026,.0025,-.0012,m],[.035,4e-4,4e-4,-.002,m]].map(([g,p,w,B,v])=>[g*h,p*h,w*h,B*h,v]),8);for(let g of[-1,1]){f([[g*.0014,.002,-.0275],[g*.007,.006,-.0385],[g*.012,.0085,-.048]].map(p=>p.map(w=>w*h)),42e-5*h,[.1,.075,.055]),f([[g*.0118,.0084,-.0476],[g*.013,.009,-.05]].map(p=>p.map(w=>w*h)),.0011*h,[.16,.1,.05]);for(let p of[-.016,-.009,-.003])f([[g*.003,-.003,p],[g*.009,-.004,p-.003],[g*.012,-.013,p-.001]].map(w=>w.map(B=>B*h)),4e-4*h,[.08,.06,.045])}for(let g of[-1,1])for(let p of[1,0]){let B=[.34,.72,1],v=p?5e-4:-.0085,E=o(t,[g*.0028*h,.0016,v*h],[0,1,0],[l,g*(1+p),0,s],[0,0,0]),b=B.map(x=>Array.from({length:27},(i,y)=>{let[I,C]=P3(s,p,y/26).map(T=>T*x),S=.055*ts(aa(1,I)*os)+(p?0:.01);return o(t,[g*(.0028*h+I*A),.0016+S*A,v*h-C*A],[-g*.16*js(aa(1,I)*os),1,0],[l,g*(1+p),x,s],[I,C,y/26])}));for(let x=0;x<26;x++){t.index.push(E,b[0][x],b[0][x+1]);for(let i of[0,1])t.index.push(b[i][x],b[i+1][x],b[i][x+1],b[i][x+1],b[i+1][x],b[i+1][x+1])}}}else if(s===Do){let A=[.016,.014,.013],c=[.62,.37,.03],m=[.72,.68,.58];u([[-.018,3e-4,3e-4,-.001,A],[-.0172,.0034,.0032,-.001,A],[-.0135,.0043,.0042,-6e-4,A],[-.0112,.004,.004,0,c],[-.0085,.0068,.0066,8e-4,c],[-.0062,.0077,.0075,.001,A],[-.001,.0076,.0074,8e-4,A],[.0015,.0066,.0064,4e-4,c],[.004,.008,.0076,2e-4,c],[.0058,.0085,.0081,0,A],[.011,.0084,.0079,-8e-4,A],[.0128,.0078,.0074,-.0012,m],[.0168,.0052,.005,-.0024,m],[.019,4e-4,4e-4,-.0032,m]],10);for(let h of[-1,1]){f([[h*.0012,.0016,-.0168],[h*.0036,.0052,-.0205],[h*.0052,.0034,-.0238]],45e-5,A),[-.008,-.004,.001].forEach((g,p)=>f([[h*.0045,-.004,g],[h*.0085,-.0075,g+.001+.002*p],[h*.0075,-.0125,g+.003+.003*p]],p===2?.0013:7e-4,p===2?[.42,.22,.02]:A));for(let g of[0,1])r(l,h,g,g?.0125:.0185,g?.0052:.0068,[h*.0052,.0062,g?-.001:-.004],s,.28)}}else{let A=[.1,.3,.06],c=[.02,.2,.52],m=[.012,.022,.03],h=[.03,.16,.12],g=[[-.033,4e-4,4e-4,0,h],[-.032,.0048,.0036,0,h],[-.0285,.0062,.0046,0,h],[-.025,.005,.004,0,h],[-.0238,.0022,.0022,0,m],[-.0215,.0046,.0048,2e-4,A],[-.014,.0062,.0068,8e-4,A],[-.007,.0052,.0056,4e-4,A],[-.003,.0034,.0034,0,m]];for(let p=0;p<=18;p++){let w=p/18;g.push([w*.078,_3(.0032,.0021,w**.6)*(1+.22*sa(0,w-.8)*5),.0024,-.0016*ts(w*os*.9)-.004*w*w,p%2?c:p%4?[.016,.11,.3]:m])}g.push([.08,3e-4,3e-4,-.004,m]),u(g,8);for(let p of[-1,1]){f([[p*.001,-.004,.078],[p*.0026,-.0042,.0865]],9e-4,m);for(let w of[0,1])r(l,p,w,.064,w?.0185:.015,[p*.003,.0062,w?-.005:-.015],s,w?-.1:.1)}}});function r(s,l,d,u,f,A,c,m){let h=c===Do?7:12,g=-1;for(let p=0;p<=h;p++){let w=p/h,B=f*(c===Do?ts(os*(.08+.88*w))**.7:aa(1,.22+3.2*w)**.7*(1-sa(0,(w-.72)/.28)**2.2)**.5*(d?1-.25*w:.78+.22*w)),v=-m*u*w,E=[.38,-.62].map(b=>o(n,[A[0]+l*w*u,A[1]+.04*u*ts(w*os),A[2]+v-b*B],[0,1,0],[s,l*(1+d),w,c],[w*u,b*B,b>0?0:1]));g>=0&&n.index.push(g,g+1,E[0],g+1,E[1],E[0]),g=E[0]}}let a=s=>{let l=new ot;for(let[d,u,f]of[["position",3,s.pos],["normal",3,s.nor],["part",4,s.part],["ink",3,s.ink]])l.setAttribute(d,new Te(f,u));return l.setIndex(s.index),l.boundingSphere=new Vt(new j,1e4),l};return{solid:a(t),clear:a(n)}}var O3=e=>`attribute vec4 part; attribute vec3 ink; uniform vec4 flyAt[${e}], flyHow[${e}]; uniform float flyClock; varying vec4 vPart; varying vec3 vInk, vFace, vAt;
vec3 about(vec3 v, vec3 lean, float yaw) { float s = sin(lean.x), c = cos(lean.x); v = vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); s = sin(lean.y); c = cos(lean.y); v = vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); s = sin(yaw); c = cos(yaw); return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x); }
void main() {
  int k = int(part.x + .5); vec4 a = flyAt[k], h = flyHow[k]; vec3 p = position, n = normal; vPart = part; vInk = ink;
  if (part.y != 0.) {
    float side = sign(part.y), hind = abs(part.y) - 1., up = h.z * (1. - .07 * hind), x = abs(p.x), root = .003, back = 0.;
    if (part.w > 5.5) { float bee = step(part.w, 6.5); up = mix(.10, .16 + mix(.34, .75, bee) * sin(flyClock * mix(47., 131., bee) + part.x * 2. + hind * mix(1.4, .4, bee)), h.z); back = bee * (1. - h.z) * 1.05; }
    float out_ = x - root, s = sin(back), c = cos(back), y0 = p.y, z = p.z; p.x = c * out_; p.z = z + s * out_; float t = sin(up), u = cos(up); x = p.x; p = vec3(side * (root + x * u - (y0 - .0016) * t), .0016 + x * t + (y0 - .0016) * u, p.z); x = abs(n.x) * sign(n.x * side); n = vec3(side * (x * u - n.y * t), x * t + n.y * u, n.z);
  }
  p = about(p * h.w, h.xyz, a.w) + a.xyz; vFace = about(n, h.xyz, a.w); vAt = p; vec4 e = viewMatrix * vec4(p, 1.); gl_Position = h.w < .01 ? vec4(2., 2., 2., 1.) : projectionMatrix * e;
}`,Qu=`const vec3 SUN = vec3(.840, .242, .485);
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
}`,U3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Qu}
${W3}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt), c; vec3 wide = fwidth(vInk); float thin = 0.;
  if (part_wing(vPart.y)) { float back = step(dot(n, look), 0.); c = wingPaint(vPart.w, vInk.xy, vPart.z, vInk.z, abs(vPart.y) - 1., back, max(wide.x, wide.y)); if (back > .5) n = -n; thin = vPart.w < 1.5 ? .85 : .40; }
  else { c = vInk; float nap = pow(1. - max(dot(n, look), 0.), 2.); c += (c * .8 + .012) * nap; if (vPart.w > 6.5) c += vec3(.05, .09, .10) * pow(max(dot(n, normalize(look + SUN)), 0.), 24.) * 4.; }
  gl_FragColor = vec4(c * daylight(n, thin), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`.replace("part_wing(vPart.y)","abs(vPart.y) > .5"),q3=`varying vec4 vPart; varying vec3 vInk, vFace, vAt; ${Qu}
void main() { vec3 n = normalize(vFace), look = normalize(cameraPosition - vAt); if (dot(n, look) < 0.) n = -n; float px = max(fwidth(vInk.x), fwidth(vInk.y)), t = vPart.z, bee = step(vPart.w, 6.5), x = vInk.x, y = vInk.y, hold = 1. - smoothstep(.0006, .0016, px);
  float lead = 1. - smoothstep(.03, .07, vInk.z), trail = smoothstep(.96, .99, vInk.z), rib = 1. - smoothstep(.00022, .00045 + px, abs(y - .0012 - .10 * x * (1. - bee))), rib2 = 1. - smoothstep(.0002, .0004 + px, abs(y + .0022 + .06 * x)), cell = 0.; vec2 g = vec2(x / .0031 + .5 * mod(floor(y / .0023), 2.), y / .0023), f = abs(fract(g) - .5); cell = smoothstep(.40, .47, max(f.x, f.y)) * hold * (1. - bee);
  float vein = clamp(max(max(lead, trail * .5), max(max(rib, rib2) * .8, cell * .55)), 0., 1.), mark = (1. - bee) * step(.80, t) * step(t, .875) * step(vInk.z, .24); vec3 film = mix(vec3(.60, .66, .62), vec3(.78, .60, .28), (1. - bee) * (.35 + .4 * t)), c = mix(film, vec3(.045, .036, .028), max(vein, mark)); float shine = pow(max(dot(n, normalize(look + SUN)), 0.), 22.) + .25 * pow(1. - max(dot(n, look), 0.), 3.);
  float a = clamp(mix(.16, .17, bee) + vein * mix(.50, .22, bee) + mark * .7 + shine * .55, 0., .92); gl_FragColor = vec4(c * daylight(n, .8) + shine * vec3(.9, .85, .7), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ku({scene:e,phone:t=!1}){let n=t?Mu.light:Mu.full,o=n.length,r=Array.from({length:o},()=>new vt),a=Array.from({length:o},()=>new vt),s={value:0},{solid:l,clear:d}=G3(n),u={flyAt:{value:r},flyHow:{value:a},flyClock:s},f=(g,p,w)=>{let B=new Be(g,new yt({uniforms:u,vertexShader:O3(o),fragmentShader:p,side:nt,fog:!1,...w}));return B.frustumCulled=!1,B.visible=!1,B.matrixAutoUpdate=!1,e.add(B),B},A=f(l,U3,{}),c=f(d,q3,{transparent:!0,depthWrite:!1});A.name="insects",c.name="insect_wings",c.renderOrder=3;let m=g=>n.flatMap((p,w)=>(g==="butterfly"?p<6:p===g)?[w]:[]);function h(g,p,w,B,v,E,b,x,i=1){r[g].set(p,w,B,v),a[g].set(E,b,x,i)}return{mesh:A,wings:c,roll:n,of:m,pose:h,at:r,how:a,clock:s,held:!1,away:g=>{a[g].w=0},show(){A.visible=a.some(g=>g.w>0),c.visible=n.some((g,p)=>g>=Do&&a[p].w>0)}}}var V3=e=>Math.min(1,Math.max(0,e));function rn(e){let t=V3(e);return t*t*(3-2*t)}function Tu(e,t,n,o,r=.02){let a=n-r;if(!e||a<-.05||a>.055)return n;let s=(t-e.x0)/e.cw-.5,l=(o-e.z0)/e.ch-.5,d=Math.floor(s),u=Math.floor(l),f=e.N;if(d<2||d>=f-3||u<2||u>=f-3)return n;let A=s-d,c=l-u,m=0;for(let g=0,p=d-2+f*(u-2);g<6;g++,p+=f){let w=g===0?1-c:g===1?4-3*c:g===2?6-2*c:g===3?4+2*c:g===4?1+3*c:c,B=e.h;m+=w*((1-A)*B[p]+(4-3*A)*B[p+1]+(6-2*A)*B[p+2]+(4+2*A)*B[p+3]+(1+3*A)*B[p+4]+A*B[p+5])}let h=m/256-n;return n+Math.max(-.011,Math.min(.011,h))*rn((.054-a)/.035)*rn((a+.05)/.031)*rn((.036-Math.abs(h))/.02)}function xc(e,t){let n=Math.sqrt(Math.min((e-10.75)**2+(t-15.08)**2,(e+8.9)**2+(t+18.1)**2)),o=.57*Math.sin(.63*e+.42*t)+.43*Math.sin(1.37*t-.89*e+1.6);return 1-rn((n-1.16)/1.81)*(1-.68*rn((o-.22)/.69))}function Du(e,t){let n=rn((t-13.55)/1.67),o=10.6-.29*rn((t-11.45)/2.75)+.06*n;return Math.abs(e-o)-(.27+.13*n)}function zu(e,t){return Math.max(11.85-t,t-15.66,Du(e,t))}function K3(e,t){let n=e<10.45?1.7:4.4,o=rn((t-12.2)/.9);return Du(e,t)+o*(.085*Math.sin(2.7*t+n)+.045*Math.sin(6.1*t+2.3*n))-.4*rn((t-14.05)/1.05)}function _u(e,t){return rn((t-11.65)/1.3)*rn((15.7-t)/.45)*(1-rn(K3(e,t)/.31))}function Lu(e){return .02+.0027*Math.sin(.89*e)+.00125*Math.sin(1.53*e+.52)+55e-5*Math.sin(.49*e+2.2)}var pt={centre:[-7.8418,-19.7945],axis:[.537,-.84358],end:[2.516,.335],middle:.576,mooring:[2.54,.562]},p0=`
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
`,g0=p0+`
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
`,Fu=`
${g0}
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
`;var{sin:Uo,cos:Qr,PI:x0,min:Y3,max:j3,abs:y0,hypot:Hu,sqrt:Pu}=Math,rs=2*x0,J3=(e,t,n)=>e+(t-e)*n,yc=[36,52],_n=.02,w0=[{at:[-14.6,-14.2],r:1.5,pads:7},{at:[23.2,20.6],r:1.3,pads:5}],X3=[[10.75,15.08,2.5],[-8.9,-18.1,2.4]],$3=(e,t)=>{let n=e-pt.centre[0],o=t-pt.centre[1];return y0(n*pt.axis[0]+o*pt.axis[1])<5.5&&y0(o*pt.axis[0]-n*pt.axis[1])<2.4},Nu=[-.72,-.17];function Gu(e){let t=5190,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=[];for(let r of w0){let a=[];for(let s=0;s<9e3&&a.length<r.pads;s++){let l=n()*rs,d=r.r*Pu(n()),u=r.at[0]+Qr(l)*d*1.25,f=r.at[1]+Uo(l)*d,A=n()*rs,c=n(),m=e(u,f);if(m==null||m<Nu[0]||m>Nu[1]||X3.some(([g,p,w])=>Hu(u-g,f-p)<w)||$3(u,f))continue;let h=.085+.085*c**1.3;a.some(g=>Hu(g[0]-u,g[2]-f)<.98*(g[3]+h))||a.push([u,m,f,h,A,c])}o.push(...a)}return{pads:o}}function Ou(e,{level:t,time:n},o=!1){let r=Gu(e).pads,a=[],s=[],l=[],d=[],u=o?16:22,f=(g,p,w)=>(a.push(...g),s.push(p[0],p[1]),l.push(...w),a.length/3-1);for(let[g,,p,w,B,v]of r){let E=v>.82?.02:.004,b=[0,.5,.86,1],x=a.length/3;b.forEach((i,y)=>{for(let I=0;I<=u;I++){let C=B+.2+(rs-.4)*I/u,S=1+.03*Uo(C*5+v*30)+.02*Uo(C*9),T=w*i*(y?S:0),R=y?1:0;f([g+Qr(C)*T*R,_n+.007+E*i**4*(1+.5*Uo(C*3+v*9))+.0025*i*i*Uo(C*4+v*20),p+Uo(C)*T*R],[g,p],[v*.9,(C-B)/rs,i])}});for(let i=0;i<b.length-1;i++)for(let y=0;y<u;y++){let I=x+i*(u+1)+y;i&&d.push(I,I+1,I+u+1),d.push(I+1,I+u+2,I+u+1)}}let A=r.filter((g,p)=>p%4===1&&g[5]<.8);A.forEach(([g,,p,w,B,v],E)=>{let b=B+3,x=g+Qr(b)*w*1.05,i=p+Uo(b)*w*1.05,y=.07+.02*(v*7.3%1),I=E%4===3?.55:1;if([[5,1,.16,.024,1],[7,.94,.42,.021,2],[6,.74,.78,.017,2],[5,.5,1.12,.012,2]].forEach(([S,T,R,L,M],Q)=>{for(let k=0;k<S;k++){let D=B+(k+Q*.37)/S*rs,F=y*T,z=J3(1.35,R,I),_=Qr(D),H=Uo(D),G=a.length/3;for(let N=0;N<=3;N++)for(let P=-1;P<=1;P++){let O=N/3,K=L/.024*.3*y*Uo(x0*Y3(1,.12+O*.8))**.8*(N===3?.1:1)*P,U=F*Uo(z)*O+F*.22*O*O-F*.16*(1-y0(P))*Uo(x0*O);f([x+_*(F*Qr(z)*O+.006)-H*K,_n+.012+.004*Q+U,i+H*(F*Qr(z)*O+.006)+_*K],[g,p],[M+v*.9,P,O])}for(let N=0;N<3;N++)for(let P=0;P<2;P++){let O=G+N*3+P;d.push(O,O+1,O+3,O+1,O+4,O+3)}}}),I===1)for(let S=0;S<14;S++){let T=S*2.4,R=.004+.016*Pu(S/14),L=Qr(T),M=Uo(T),Q=_n+.03+.014*(1-S/20),k=a.length/3;f([x+L*R*.5-M*.002,_n+.018,i+M*R*.5+L*.002],[g,p],[3,0,0]),f([x+L*R*.5+M*.002,_n+.018,i+M*R*.5-L*.002],[g,p],[3,0,0]),f([x+L*R*1.3,Q,i+M*R*1.3],[g,p],[3,0,1]),d.push(k,k+1,k+2)}});let c=new ot;c.setAttribute("position",new Te(a,3)),c.setAttribute("floats",new Te(s,2)),c.setAttribute("made",new Te(l,3)),c.setIndex(d),c.computeVertexNormals();{let g=c.attributes.normal;for(let p=0;p<g.count;p++)g.getY(p)<0&&g.setXYZ(p,-g.getX(p),-g.getY(p),-g.getZ(p))}let m=new lt({side:nt});m.name="water_lilies",m.customProgramCacheKey=()=>"water-lilies",m.onBeforeCompile=g=>{Object.assign(g.uniforms,{lilyLevel:t,lilyTime:n}),g.vertexShader=`attribute vec2 floats; attribute vec3 made; uniform float lilyLevel, lilyTime; varying vec3 vLily;
`+g.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position; vLily = made;
      { vec2 arm = position.xz - floats; float a = lilyTime * .62 + floats.x * 1.9 + floats.y * 1.3; transformed.y += lilyLevel - ${_n.toFixed(3)} + .0016 * sin(a * 1.7) + dot(arm, vec2(sin(a), cos(a * .83))) * .018; transformed.xz += .012 * vec2(sin(a * .57), cos(a * .43)); transformed = mix(transformed, vec3(floats.x, ${(_n-.05).toFixed(3)}, floats.y), smoothstep(${yc[0].toFixed(1)}, ${yc[1].toFixed(1)}, distance(cameraPosition.xz, floats))); }`),g.fragmentShader=`varying vec3 vLily;
`+g.fragmentShader.replace("#include <color_fragment>",Z3)};let h=new Be(c,m);return h.name="water_lilies",h.userData.pads=r.length,h.userData.flowers=A.length,c.computeBoundingSphere(),h}var v0={toward:[-.866,-.5],run:1.02};function Wu(e,{level:t},n=!1){let o=n?9:14,r=[],a=[],s=[];for(let[f,,A,c,m]of Gu(e).pads){let h=j3(.03,_n-e(f,A)),g=h*v0.run;for(let[p,w,B,v,E,b]of[[-.012,-.008,1.02,1.2,0,.34],[v0.toward[0]*g,v0.toward[1]*g,.84,1.1+.35*h,h/1.33,.52*Math.exp(-h*.9)]]){let x=r.length/3,i=f+p,y=A+w,I=(C,S,T)=>{r.push(i+Qr(S)*c*C,_n+.0035,y+Uo(S)*c*C),a.push(E,T)};I(0,0,b);for(let[C,S]of[[B*.82,b],[B*v,0]])for(let T=0;T<o;T++)I(C,m+T/o*rs,S);for(let C=0;C<o;C++){let S=x+1+C,T=x+1+(C+1)%o;s.push(x,T,S,S,T,S+o,T,T+o,S+o)}}}let l=new ot;l.setAttribute("position",new Te(r,3)),l.setAttribute("shade",new Te(a,2)),l.setIndex(s),l.computeBoundingSphere();let d=new yt({uniforms:{lilyLevel:t},transparent:!0,depthWrite:!1,fog:!1,side:nt,vertexShader:`attribute vec2 shade; uniform float lilyLevel; varying float vShade; void main() { vec3 p = position; p.y += lilyLevel - ${_n.toFixed(3)}; float far = distance(cameraPosition.xz, p.xz); vShade = shade.y * (1. - smoothstep(${(yc[0]*.7).toFixed(1)}, ${yc[0].toFixed(1)}, far)); p.xz += (cameraPosition.xz - p.xz) * shade.x / (shade.x + max(.05, cameraPosition.y - p.y)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float vShade; void main() { gl_FragColor = vec4(.010, .034, .040, vShade);
      #include <colorspace_fragment>
    }`}),u=new Be(l,d);return u.name="lily_shade",u.renderOrder=2,u}var Z3=`
{ float kind = floor(vLily.x + .0001), id = (vLily.x - kind) / .9; vec3 c;
  if (kind < .5) { float k = vLily.z, a = vLily.y * 6.28318, foot = fwidth(vLily.z), near = 1. - smoothstep(.05, .20, foot); float vein = abs(fract(vLily.y * 17. + .5) - .5) * 2.; vein = smoothstep(.16 + .10 * k, .02, vein) * smoothstep(.05, .3, k); float web = smoothstep(.30, .0, abs(fract(k * 7. + .25 * sin(a * 17.)) - .5)) * .3 * smoothstep(.2, .6, k);
    c = mix(vec3(.062, .170, .040), vec3(.185, .330, .070), fract(id * 7.31)); c = mix(c, vec3(.340, .390, .090), .55 * step(.86, fract(id * 13.7))); c *= .84 + .22 * k + .10 * sin(a * 3. + id * 20.); c = mix(c, c * 1.55 + .015, vein * .62 * near + web * near * .4); c = mix(c, vec3(.300, .110, .045), .70 * smoothstep(.90, 1., k + .03 * sin(a * 6. + id * 40.))); c = mix(c, vec3(.330, .245, .070), .6 * smoothstep(.55, .9, sin(a * 2. + id * 31.) * sin(k * 5. + id * 17.)));
    if (!gl_FrontFacing) c = mix(c, vec3(.260, .090, .060), .0); }
  else if (kind < 1.5) { c = mix(vec3(.360, .420, .190), vec3(.880, .760, .700), smoothstep(.05, .7, vLily.z)); }
  else if (kind < 2.5) { c = mix(vec3(.860, .610, .520), vec3(.960, .930, .850), smoothstep(.0, .55, vLily.z)); c *= .93 + .07 * sin(vLily.y * 14.) * (1. - smoothstep(.1, .4, fwidth(vLily.y))); c *= mix(.72, 1.06, smoothstep(.0, .5, vLily.z)); }
  else c = mix(vec3(.760, .370, .030), vec3(.980, .720, .110), vLily.z);
  diffuseColor.rgb = c; }
`;var Ln=.02,E0=new j(14,0,0),as={c:new j(31.3,11.5,-3.2),r:3.4,y0:8.5,y1:14.5};function Uu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var ss=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)};function wc(e,t={},{side:n=nt,blending:o=pA}={}){return new yt({uniforms:{uColor:{value:new ct},uColor2:{value:new ct},uAlpha:{value:1},uT:{value:0},...t},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 uColor, uColor2; uniform float uAlpha, uT; varying vec2 vUv;
      void main(){ vec2 p = vUv; float aa = fwidth(p.x) + fwidth(p.y); vec4 o = vec4(0.); ${e}
        o.a *= uAlpha; if (o.a < 0.02) discard; gl_FragColor = o;
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:n,blending:o,fog:!1})}function qu({scene:e,camera:t,groundY:n,still:o=!1,lightTier:r=!1,wind:a=null,seed:s=Math.random()*1e9|0}){let l=Uu(s),d=(X,J)=>X+(J-X)*l(),u=0,f=new j,A=new j;function c(X,J,ie=.7){t.getWorldDirection(f),f.y=0,f.lengthSq()<1e-6&&f.set(0,0,-1),f.normalize();let Ee=Math.atan2(f.x,f.z)+(l()-.5)*ie,be=d(X,J);return new j(t.position.x+Math.sin(Ee)*be,0,t.position.z+Math.cos(Ee)*be)}let m=ku({scene:e,phone:r}),h=m.of("butterfly").map(X=>({id:X,ph:l()*10,pos:new j,vel:new j,goal:null,rest:0,h:.85,yaw:l()*6.28,perch:null,sat:0,stay:0,open:1,shown:!1})),g=[],p={x0:-14,x1:38,z0:-20,z1:18},w=()=>!1;function B(X,J,ie){for(let Ee=0;Ee<30;Ee++){let be=X?new j(X.x+d(-ie,ie),0,X.z+d(-ie,ie)):new j(d(p.x0,p.x1),0,d(p.z0,p.z1));if(!(X&&Math.hypot(be.x-X.x,be.z-X.z)<J)&&n(be.x,be.z)>.25&&!w(be.x,be.z))return be}return null}let v=!1,E=!1,b=d(15,35);function x(X){let J=h[0],ie=X?new j(X.x,0,X.z):B(c(5,8,.3),0,1.5);return ie?(J.pos.set(ie.x,n(ie.x,ie.z)+J.h,ie.z),J.goal=B(ie,1,3),E=!0,!0):!1}let i=(X,J)=>(X[0]-J[0])**2+(X[1]-J[1])**2+(X[2]-J[2])**2;function y(X,J){let ie=g.filter(Ee=>Ee[3]>1&&!h.some(be=>be!==X&&be.perch&&i(be.perch,Ee)<.06));return ie.length?(X.perch=J||ie[Math.floor(l()*ie.length)],X.sat=0,X.stay=d(9,26),!0):!1}function I(X,J,ie,Ee){let be=X.perch,qe=A.set(be[0]-X.pos.x,0,be[2]-X.pos.z),Ze=qe.length(),Lt=be[1]+.012;if(X.sat){X.sat+=J,X.pos.lerp(A.set(be[0],Lt,be[2]),Math.min(1,J*5));let Tt=.16+1.3*ss(-.1,.75,Math.sin(ie*.55)+.35*Math.sin(ie*1.9));X.open+=(Tt-X.open)*Math.min(1,J*3.2),(X.sat>X.stay||t.position.distanceToSquared(X.pos)<.12)&&(X.perch=null,X.rest=0,X.goal=B(X.pos,2,6)||B()||X.goal,X.vel.set(0,0,.6))}else{let Tt=Math.min(1.1,.25+Ze*.9),Qo=Math.atan2(qe.z,qe.x)+Math.min(1,Ze)*(.8*Math.sin(ie*.9)+.5*Math.sin(ie*2.3));X.vel.lerp(A.set(Math.cos(Qo)*Tt,0,Math.sin(Qo)*Tt),Math.min(1,J*4)),Ze<.25?(X.pos.x+=(be[0]-X.pos.x)*Math.min(1,J*3.5),X.pos.z+=(be[2]-X.pos.z)*Math.min(1,J*3.5)):X.pos.addScaledVector(X.vel,J);let Ft=Lt+Math.min(.7,Ze*.6)+.06*Math.sin(ie*3.1)*Math.min(1,Ze);X.pos.y+=(Ft-X.pos.y)*Math.min(1,J*3),X.vel.lengthSq()>1e-4&&Ze>.12&&(X.yaw=Math.atan2(-X.vel.x,-X.vel.z)),X.open=.22+1.02*(.5+.5*Math.sin(ie*24)),Ze<.02&&Math.abs(Lt-X.pos.y)<.02&&(X.sat=.001)}m.pose(X.id,X.pos.x,X.pos.y,X.pos.z,X.yaw,.03*Math.sin(ie*1.3),X.sat?.22:.1,X.open,Ee)}let C=m.of(Do).map(X=>({id:X,from:null,to:null,t0:0,fly:1,hold:1,ph:l()*9,yaw:0}));function S(X){let J=X.to||g[Math.floor(l()*g.length)],ie=null;for(let Ee=0;Ee<14;Ee++){let be=g[Math.floor(l()*g.length)],qe=i(be,J);qe>.004&&!C.some(Ze=>Ze.to===be)&&(!ie||qe<i(ie,J)&&l()<.85)&&(ie=be)}X.from=J,X.to=ie||J,X.t0=u,X.fly=.7+Math.sqrt(i(X.from,X.to))/.85,X.hold=d(1.2,5)}function T(){if(!g.length||o&&!R){C.forEach(X=>m.away(X.id));return}for(let X of C){(!X.to||u-X.t0>X.fly+X.hold)&&S(X);let J=Math.min(1,(u-X.t0)/X.fly),ie=ss(0,1,J),Ee=Math.sin(J*Math.PI),be=u*1.7+X.ph,qe=[0,1,2].map(Tt=>X.to[Tt]-X.from[Tt]),Ze=J>=1,Lt=Ze?.9*Math.sin(be*.8):0;if(J<.85&&qe[0]*qe[0]+qe[2]*qe[2]>1e-4){let Tt=Math.atan2(-qe[0],-qe[2]);X.yaw+=Math.atan2(Math.sin(Tt-X.yaw),Math.cos(Tt-X.yaw))*.12}m.pose(X.id,X.from[0]+qe[0]*ie+.05*Ee*Math.sin(be*3.1),X.from[1]+qe[1]*ie+.012+Ee*(.07+.05*Math.sin(be*2.3)),X.from[2]+qe[2]*ie+.05*Ee*Math.cos(be*2.7),X.yaw+Lt,.1*Ee*Math.sin(be*3.1),Ze?.35+.08*Math.sin(be*4):-.12,Ze?0:1)}}let R=!1;function L(X){if(v||(v=!0,h.forEach(J=>{let ie=B();ie&&(J.pos.set(ie.x,n(ie.x,ie.z)+.85,ie.z),J.goal=B(ie,2,8))})),o&&!E){h.forEach(J=>m.away(J.id));return}if(!o&&u>=b){let J=h[Math.floor(l()*h.length)],ie=B(c(4,9,.5),0,1.5);ie&&(J.goal=ie),b=u+d(30,70)}h.forEach((J,ie)=>{if(!J.goal)return;let Ee=u+J.ph,be=!o||J===h[0]||J.stay>1e5?1:0;if(J.perch){I(J,X,Ee,be);return}let qe=A.set(J.goal.x-J.pos.x,0,J.goal.z-J.pos.z),Ze=qe.length();if(Ze<.6&&(J.rest+=X,J.rest>d(.5,3))){if(g.length&&l()<.3&&y(J))return;J.goal=l()<.75?B(J.pos,2,7)||J.goal:B()||J.goal,J.rest=0}let Lt=Math.atan2(qe.z,qe.x)+1.1*Math.sin(Ee*.9)+.6*Math.sin(Ee*2.3+ie),Tt=(Ze<.6?.35:1.1)*(.75+.35*Math.sin(Ee*3.1));if(J.vel.lerp(new j(Math.cos(Lt)*Tt,0,Math.sin(Lt)*Tt),Math.min(1,X*3)),w(J.pos.x,J.pos.z)){let Jt=B();Jt&&(J.pos.set(Jt.x,n(Jt.x,Jt.z)+J.h,Jt.z),J.goal=B(Jt,2,8)||Jt)}else w(J.pos.x+J.vel.x*X,J.pos.z+J.vel.z*X)?(J.vel.multiplyScalar(-.6),J.goal=B(J.pos,2,7)||B()||J.goal):J.pos.addScaledVector(J.vel,X);w(J.goal.x,J.goal.z)&&(J.goal=B(J.pos,2,7)||B()||J.goal);let Qo=Math.sin(Ee*24)*(Math.sin(Ee*.7+ie)>-.55?1:.12),Ft=n(J.pos.x,J.pos.z);!(Ft>.1)&&J.goal&&(J.goal=B(J.pos,0,4)||B()),J.pos.y+=(Math.max(Ft,.02)+J.h+.3*Math.sin(Ee*.8+ie)+.08*Qo-J.pos.y)*Math.min(1,X*4),J.vel.lengthSq()>1e-6&&(J.yaw=Math.atan2(-J.vel.x,-J.vel.z)),J.open=.22+1.02*(.5+.5*Qo),m.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.15*Math.sin(Ee*1.7),.12,J.open,be)})}let M=m.of(ns).map(X=>({id:X,pos:new j,yaw:0,from:new j,to:new j,t0:0,hold:0})),Q=null,k=d(8,18);function D(){t.getWorldDirection(f);let X=w0.filter(({at:[J,ie]})=>{let Ee=J-t.position.x,be=ie-t.position.z,qe=Math.hypot(Ee,be);return qe>2&&qe<24&&(Ee*f.x+be*f.z)/qe>.3});if(X.length){let{at:[J,ie]}=X[Math.floor(l()*X.length)];return new j(J,Ln,ie)}for(let J=0;J<24;J++){let ie=c(3,16,1.1),Ee=n(ie.x,ie.z);if(Ee>-.25&&Ee<.18)return ie.y=Math.max(Ee,Ln),ie}return null}function F(X){let J=X||D();if(!J)return!1;let ie=l()<.6?1:2;return Q={t0:u,dur:d(26,48),c:J,n:ie},M.forEach((Ee,be)=>{Ee.from.set(J.x+d(-1,1),J.y+d(.9,1.4),J.z+d(-1,1)),Ee.to.copy(Ee.from),Ee.t0=u,Ee.hold=d(.6,2),Ee.pos.copy(Ee.from),be>=ie&&m.away(Ee.id)}),!0}function z(){if(!Q){!o&&u>=k&&!F()&&(k=u+10);return}let X=u-Q.t0;if(X>Q.dur){Q=null,M.forEach(J=>m.away(J.id)),k=u+d(14,40);return}M.forEach((J,ie)=>{if(ie>=Q.n)return;let Ee=(u-J.t0)/.45;if(Ee>=1&&u-J.t0>.45+J.hold){J.from.copy(J.pos);let Lt=Q.c;J.to.set(Lt.x+d(-2.2,2.2),0,Lt.z+d(-2.2,2.2)),J.to.y=Math.max(n(J.to.x,J.to.z),Ln)+d(.85,1.5),X>Q.dur-2&&(J.to.y+=6),J.t0=u,J.hold=d(.5,2.2)}let be=ss(0,1,Math.min(1,Ee));J.pos.lerpVectors(J.from,J.to,be),J.pos.y+=.02*Math.sin(u*7+ie);let qe=J.to.clone().sub(J.from);if(qe.lengthSq()>1e-6){let Lt=Math.atan2(-qe.x,-qe.z);J.yaw+=Math.atan2(Math.sin(Lt-J.yaw),Math.cos(Lt-J.yaw))*.2}let Ze=Ee>0&&Ee<1?Math.sin(Ee*Math.PI):0;m.pose(J.id,J.pos.x,J.pos.y,J.pos.z,J.yaw,.12*Math.sin(u*2.1+ie)*(1-Ze),-.3*Ze,1,Math.max(0,Math.min(1,X/.8,(Q.dur-X)/.8)))})}let _=Au({scene:e,camera:t,rand:l}),H=d(4,7),G=new ho,N=new et,P=new j(10,Ln+.4,0),O=(X,J)=>{let ie=n(X,J);return ie===0||ie<-.2},K=[0,1,2,3,4,5,6,7].map(X=>[7*Math.cos(X*Math.PI/4),7*Math.sin(X*Math.PI/4)]),U=[10.75,15.08],q=X=>O(X.x,X.z)&&Math.hypot(X.x-U[0],X.z-U[1])>20&&K.every(([J,ie])=>n(X.x+J,X.z+ie)<.05),W=X=>[0,1,2,3,4,5,6,7].some(J=>{let ie=J*Math.PI/4;return[11,16,21].some(Ee=>n(X.x+Math.cos(ie)*Ee,X.z+Math.sin(ie)*Ee)>.05)});function V(){for(let X=0;X<80;X++){let J=new j(d(-40,62),Ln+.4,d(-38,48)),ie=J.distanceTo(t.position);if(G.containsPoint(J)&&ie>8&&ie<P.distanceTo(t.position)+4&&q(J)&&W(J))return J}for(let X=0;X<24;X++){let J=c(12,40,.8);if(q(J))return J}return null}function oe(X){t.updateMatrixWorld(),N.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),G.setFromProjectionMatrix(N);let J=X||V();if(!J)return!1;let ie=l()<.35?1:l()<.55?2:3,Ee=[J];for(let be=1;be<ie;be++)Ee.push(l()<.45?Ee[be-1]:V()||Ee[be-1]);return _.school(Ee)}let te=!1;function ae(X){if(te=X,X)for(let J of[..._.fishes,...Object.values(_.parts).flat().map(ie=>ie.mesh)])J&&(J.visible=!1)}function $(X){te||(_.update(X),!_.active&&!o&&u>=H&&(H=u+(oe()?d(12,22):2)))}let ee=`
    vec2 q = (p - .5) * 2.;
    float d = abs(q.x) / (.55 * (1. - q.y * q.y) + .001);
    o.a = (1. - smoothstep(1. - aa * 4., 1. + aa * 4., d)) * step(abs(q.y), .98);
    o.rgb = uColor * (.85 + .3 * (1. - abs(q.x))) * (1. - .25 * (1. - smoothstep(.0, .06, abs(q.x))));`,Z=Array.from({length:5},()=>{let X=wc(ee),J=new Be(new Po(.13,.21),X);return J.visible=!1,e.add(J),{l:J,m:X,st:null}}),he=d(4,10);function fe(X){let J=Z.find(qe=>!qe.st);if(!J)return;let ie=d(0,Math.PI*2),Ee=as.r*Math.sqrt(l()),be=X||new j(as.c.x+Math.cos(ie)*Ee,d(as.y0,as.y1),as.c.z+Math.sin(ie)*Ee);J.st={t0:u,p0:be.clone(),fall:d(.55,.85),sway:d(.25,.5),per:d(1.3,2.2),ph:d(0,6),spin:d(2,5),drift:new ke(d(.15,.45),d(-.15,.15)),landed:-1},J.m.uniforms.uColor.value.set(l()<.6?"#7d9a3c":l()<.5?"#b7a640":"#a7863a"),J.l.visible=!0,J.l.position.copy(be)}function Ae(){!o&&u>=he&&(t.position.distanceTo(as.c)<70&&fe(),he=u+d(6,16)),Z.forEach(X=>{let J=X.st;if(!J)return;let ie=u-J.t0;if(J.landed<0){let Ee=J.p0.y-J.fall*ie,be=J.p0.x+J.drift.x*ie+J.sway*Math.sin(ie*6.283/J.per+J.ph),qe=J.p0.z+J.drift.y*ie+J.sway*.6*Math.cos(ie*6.283/J.per+J.ph),Ze=n(be,qe)+.03;X.l.position.set(be,Math.max(Ee,Ze),qe),X.l.rotation.set(ie*J.spin,ie*J.spin*.7+J.ph,.9*Math.sin(ie*6.283/J.per+J.ph)),Ee<=Ze&&(J.landed=u,X.l.rotation.set(-Math.PI/2+d(-.3,.3),0,d(0,6)))}else{let Ee=(u-J.landed)/6;X.m.uniforms.uAlpha.value=1-ss(.5,1,Ee),Ee>1&&(X.st=null,X.l.visible=!1,X.m.uniforms.uAlpha.value=1)}})}let ve=1.45;function me(){let X=[],J=[],ie=[],Ee=[],be=[],qe=at=>new ct(at),Ze=qe("#f3f4f2"),Lt=qe("#a4adb5"),Tt=qe("#e9bd3c"),Qo=qe("#1c1c1c");function Ft(at,Wt,ko,oo){return X.push(at[0],at[1],at[2]),J.push(Wt.r,Wt.g,Wt.b),ie.push(ko),Ee.push(oo[0],oo[1],oo[2]),X.length/3-1}function uo(at,Wt,ko,oo,Xt,br,Qn=12,qr=10,Ol=0){let bg=X.length/3;for(let Vr=0;Vr<=qr;Vr++){let _a=Vr/qr*Math.PI,Kn=Math.cos(_a),La=Math.sin(_a);for(let Wl=0;Wl<=Qn;Wl++){let AA=Wl/Qn*Math.PI*2,Ul=La*Math.cos(AA),ql=La*Math.sin(AA),Bg=typeof br=="function"?br(Ul,ql,Kn):br,uA=1-Ol*Math.max(0,-Kn);Ft([Ul*oo*uA,Wt+ql*Xt*uA,at+Kn*ko],Bg,-9,[Ul/oo,ql/Xt,Kn/ko].map((Ig,Ky,Cg)=>Ig/Math.hypot(...Cg)))}}for(let Vr=0;Vr<qr;Vr++)for(let _a=0;_a<Qn;_a++){let Kn=bg+Vr*(Qn+1)+_a,La=Kn+Qn+1;be.push(Kn,La,Kn+1,Kn+1,La,La+1)}}uo(0,0,.26,.062,.06,(at,Wt)=>Wt>.35&&Math.abs(at)<.85?Lt:Ze,12,10,.45),uo(.265,.04,.06,.042,.045,(at,Wt,ko)=>ko>.2&&Wt>.25&&Math.abs(at)>.55&&Math.abs(at)<.85?Qo:Ze,8,6),uo(.345,.03,.05,.012,.016,Tt,6,5);{let at=X.length/3,Wt=[0,1,0];Ft([0,.012,-.18],Ze,-9,Wt),Ft([-.065,.006,-.33],Ze,-9,Wt),Ft([.065,.006,-.33],Ze,-9,Wt),Ft([0,.006,-.315],Ze,-9,Wt),be.push(at,at+1,at+3,at,at+3,at+2)}let Jt=ve/2,en=.36,Gl=at=>at<en?.06+.04*at/en:.1-.62*(at-en),Eg=at=>at<en?-.12+.005*at/en:-.115-.3*(at-en);for(let at of[1,-1]){let Wt=X.length/3,ko=14;for(let oo=0;oo<=ko;oo++){let Xt=.05+(Jt-.05)*oo/ko,br=Gl(Xt),Qn=Eg(Xt),qr=Math.max(0,(Xt-(Jt-.16))/.16),Ol=Qn+(br-Qn)*Math.pow(qr,1.5)*.92;Ft([at*Xt,.03,br],Ze,at*Xt,[0,1,0]),Ft([at*Xt,.03,Ol],Ze,at*Xt,[0,1,0])}for(let oo=0;oo<ko;oo++){let Xt=Wt+2*oo;be.push(Xt,Xt+1,Xt+2,Xt+1,Xt+3,Xt+2)}}for(let at=0;at<be.length;at+=3){let[Wt,ko,oo]=[be[at],be[at+1],be[at+2]];if(ie[Wt]===-9)continue;let Xt=X[ko*3]-X[Wt*3],br=X[ko*3+2]-X[Wt*3+2],Qn=X[oo*3]-X[Wt*3],qr=X[oo*3+2]-X[Wt*3+2];br*Qn-Xt*qr<0&&(be[at+1]=oo,be[at+2]=ko)}let Ur=new ot;return Ur.setAttribute("position",new Te(X,3)),Ur.setAttribute("color",new Te(J,3)),Ur.setAttribute("span",new Te(ie,1)),Ur.setAttribute("normal",new Te(Ee,3)),Ur.setIndex(be),Ur.boundingSphere=new Vt(new j,1),Ur}let Ce=`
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
    }`,De=`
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
    }`,Se=me(),se=5,ge=new yt({uniforms:{uArm:{value:.1},uHand:{value:-.1},uSun:{value:new j(.84,.24,.485).normalize()}},vertexShader:Ce,fragmentShader:De,side:nt,fog:!1}),re=new Ut;re.visible=!1,e.add(re);let ce=Array.from({length:se},()=>{let X=ge.clone(),J=new Be(Se,X);return J.frustumCulled=!1,re.add(J),{g:J,m:X,r:0,w:0,ph:0,y:0,beat:0,bout:-1e9,boutLen:0,flapPh:l()*6.28}}),pe=null,Re=d(6,12),ze=new j,He=new j,ne=new j,ye=new j,ue=new j,Me=new j,Y=new et,le=new j(0,1,0),Ie=new no,_e=new j(0,0,1);function Qe(){t.getWorldDirection(f),f.y=0,f.lengthSq()<1e-6&&f.set(0,0,-1),f.normalize();let X=E0.clone().sub(t.position).setY(0);X.lengthSq()<1&&X.copy(f),X.normalize();let J=new j(-X.z,0,X.x),ie=E0.clone().addScaledVector(X,d(80,110)).addScaledVector(J,d(-5,15)).setY(0),Ee=l()<.35,be=E0.clone().addScaledVector(J,Ee?d(2,16):d(24,34)).addScaledVector(X,d(-8,8)).setY(0),qe=2+Math.floor(l()*(se-2)),Ze=ie.distanceTo(be),Lt=J.clone().multiplyScalar(.12).addScaledVector(X,-1).normalize(),Tt=d(3.4,4.4),Qo=d(5,9);pe={t0:u,n:qe,from:ie,mid:be,L1:Ze,on:Lt,speed:Tt,hold:Qo,h0:d(12,16),h1:d(9,13),dur:Qo+3+(Ze+60)/Tt},ce.forEach((Ft,uo)=>{Ft.g.visible=uo<qe,Ft.r=d(5,10),Ft.w=(l()<.75?1:-1)*d(6.5,8.5)/Ft.r,Ft.ph=d(0,6.28),Ft.y=d(-2,2),Ft.bout=u+d(0,6),Ft.boutLen=d(1.6,3.2),Ft.off=[d(-6,6),d(-6,6)]}),re.visible=!0}function tt(X,J,ie){let Ee=J-pe.hold,be=.3*J+(Ee<=0?0:Ee<6?pe.speed*Ee*Ee/12:pe.speed*(Ee-3)),qe=be<pe.L1?pe.from.clone().lerp(pe.mid,be/pe.L1):pe.mid.clone().addScaledVector(pe.on,be-pe.L1),Ze=Math.min(1,be/pe.L1),Lt=pe.h0+(pe.h1-pe.h0)*Ze*Ze*(3-2*Ze),Tt=X.ph+X.w*J;return ie.set(qe.x+X.off[0]+X.r*Math.cos(Tt),Lt+X.y+.8*Math.sin(J*.4+X.ph),qe.z+X.off[1]+X.r*Math.sin(Tt))}function $e(){if(!pe)if(!o&&u>=Re)Qe();else return;let X=u-pe.t0;if(X>pe.dur){pe=null,re.visible=!1,Re=u+d(25,50);return}for(let J=0;J<pe.n;J++){let ie=ce[J];tt(ie,X,ie.g.position),tt(ie,X-.1,ze),tt(ie,X+.1,He),Me.subVectors(He,ze).multiplyScalar(5),ne.copy(He).add(ze).addScaledVector(ie.g.position,-2).multiplyScalar(100),Y.lookAt(Me,ue,le),ie.g.quaternion.setFromRotationMatrix(Y),ye.setFromMatrixColumn(Y,0),ie.g.quaternion.multiply(Ie.setFromAxisAngle(_e,-Math.atan2(ne.dot(ye),9.8))),ie.g.scale.setScalar(Math.min(1.5,Math.max(1,ie.g.position.distanceTo(t.position)/90))),u>ie.bout+ie.boutLen&&(ie.bout=u+d(3,9),ie.boutLen=d(1.4,3));let Ee=ss(ie.bout,ie.bout+.3,u)*(1-ss(ie.bout+ie.boutLen-.3,ie.bout+ie.boutLen,u)),be=(u-ie.bout)*2.6*6.283+ie.flapPh,qe=Math.sin(be);ie.m.uniforms.uArm.value=.13+.03*Math.sin(u*.7+J)+Ee*.48*qe,ie.m.uniforms.uHand.value=-.22+Ee*(.3*Math.sin(be-.7)-.05)}}let Ge=new Ut,At=new yt({uniforms:{uSun:{value:new j(.84,.24,.48).normalize()}},vertexShader:"varying vec3 vN, vV; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform vec3 uSun; varying vec3 vN, vV;
      void main(){ vec3 n = normalize(vN); float f = pow(1. - abs(dot(n, vV)), 2.);
        float spec = pow(max(dot(reflect(-uSun, n), vV), 0.), 40.);
        vec3 c = mix(vec3(.18, .36, .26), vec3(.55, .78, .62), f) + vec3(1., .97, .9) * spec * 1.4;
        gl_FragColor = vec4(c, .55 + .4 * f + spec);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1}),mt=new Be(new $t(.038,.04,.17,14,1,!1),At),de=new Be(new $t(.016,.038,.045,14,1,!0),At);de.position.y=.1075;let Ue=new Be(new $t(.015,.016,.05,12,1,!0),At);Ue.position.y=.155;let We=new Be(new $t(.0135,.0125,.03,10),new lt({color:"#9a7350"}));We.position.y=.185;let ut=new Be(new $t(.018,.018,.12,10),new lt({color:"#e8dcc0"}));ut.position.y=0;let rt=new Be(new $t(.0195,.0195,.008,10),new lt({color:"#a8423a"})),kt=new Ut;kt.add(ut,rt,mt,de,Ue,We),kt.rotation.z=Math.PI/2-.12,Ge.add(kt);let Ao=wc(`
    vec2 q = abs(p - .5) * 2.;
    float s = max(1. - smoothstep(.0, .08, q.y) * 1. - q.x, 0.) + max(1. - smoothstep(.0, .08, q.x) - q.y, 0.);
    o.a = clamp(s + (1. - smoothstep(.0, .35, length(q))) * .8, 0., 1.);
    o.rgb = vec3(1., .98, .9);`,{},{blending:gA}),it=new Be(new Po(.4,.4),Ao);it.visible=!1,Ge.scale.setScalar(2.6),e.add(Ge,it),Ge.visible=!1;let gt=0,Zo=`
    vec2 q = (p - .5) * 2.; float r = length(q * vec2(1., 2.6));
    float body = 1. - smoothstep(.30, .46, r);
    o.a = body * .34 * uAlpha; o.rgb = vec3(.10, .20, .17);`,jt=`
    vec2 q = (p - .5) * 2.; float r = length(q), an = atan(q.y, q.x);
    float rr = r + .006 * sin(an * 3. + uColor2.r * 30.) + .004 * sin(an * 5. - uColor2.r * 11.);
    float crest = exp(-pow((rr - .80) / .03, 2.)), trough = exp(-pow((rr - .73) / .04, 2.));
    o.a = (crest * .15 + trough * .12) * uAlpha * (1. - smoothstep(.92, 1., r));
    o.rgb = mix(vec3(.24, .31, .35), vec3(.86, .90, .92), crest / max(crest + trough, .001));`,go=[0,1].map(()=>{let X=wc(jt);X.uniforms.uColor2.value.setRGB(l(),0,0);let J=new Be(new Po(1,1).rotateX(-Math.PI/2),X);return J.visible=!1,e.add(J),{r:J,m:X}}),Gr=wc(Zo),vo=new Be(new Po(2.2,2.2).rotateX(-Math.PI/2),Gr);vo.visible=!1,e.add(vo);let Ro=null,Vn=0,Ls=d(5,10),Or=[-1e9,-1e9],Da=[new ke,new ke];function Fi(X){Ro=X,_.setRipples(X)}let Fs=new j(35,Ln,23);function Hs(X){if(o||(gt+=X),o&&!Ge.userData.shown){Ge.visible=!1,it.visible=!1,vo.visible=!1,go.forEach(uo=>{uo.r.visible=!1});return}let J=gt*.004,ie=Fs.x+2*Math.sin(J*6.283)+.6*Math.sin(J*17.1),Ee=Fs.z+1.2*Math.sin(J*12.566+.7)+.4*Math.cos(J*23.3),be=2*6.283*Math.cos(J*6.283),qe=1.2*12.566*Math.cos(J*12.566+.7);Ge.visible=!0;let Ze=2*Math.PI/5.2,Lt=2*Math.PI/2.3,Tt=2*Math.PI/3.7;if(Ge.position.set(ie,Ln+.005+.01*Math.sin(u*Ze)+.003*Math.sin(u*Lt+1),Ee),Ge.rotation.set(.012*Math.sin(u*Ze+1.4),Math.atan2(-qe,be)+.6*Math.sin(u*.05),.03*Math.sin(u*Tt+.5)),vo.visible=!0,vo.position.set(ie,Ln+.006,Ee),vo.rotation.y=Ge.rotation.y,Gr.uniforms.uAlpha.value=1,u>=Ls&&(Vn=1-Vn,Or[Vn]=u,Ls=u+d(7,14),Da[Vn].set(ie,Ee),Ro&&Ro[4+Vn].set(ie,Ee,.5,.25)),Ro)for(let uo of[0,1]){let Jt=u-Or[uo];Jt>4?Ro[4+uo].w=0:Ro[4+uo].z=.5+Jt}for(let uo of[0,1]){let Jt=u-Or[uo],en=go[uo];if(en.r.visible=Jt>=0&&Jt<4,en.r.visible){let Gl=.45+.42*Jt;en.r.position.set(Da[uo].x,Ln+.005,Da[uo].y),en.r.scale.setScalar(Gl/.8*2),en.m.uniforms.uAlpha.value=.6*Math.min(1,Jt*3)*(1-Jt/4)}}let Qo=Math.max(0,Math.sin(u*.9))**24,Ft=t.position.distanceTo(Ge.position);it.visible=Qo>.02&&Ft<160,it.visible&&(it.position.copy(Ge.position).y+=.13,it.quaternion.copy(t.quaternion),it.scale.setScalar((.6+.4*Qo)*Math.max(1,Ft/25)),Ao.uniforms.uAlpha.value=Qo)}let Rn=null,Hi=!1;function za(){let X=t.position,J=(!o||Hi)&&!te&&X.x>6&&X.x<39&&X.y<9&&Math.abs(X.z)<18;if(!Rn&&J){let ie=Uu(361),Ee=[];for(let qe=0;qe<(r?44:92);qe++){let Ze=12+17*ie(),Lt=15*ie()-8,Tt=n(Ze,Lt);Tt>.2&&Ee.push(Ze,Tt+.33,Lt)}if(!Ee.length)return;let be=new ot;be.setAttribute("position",new Te(Ee,3)),be.computeBoundingSphere(),be.boundingSphere.radius+=2.5,Rn=new KA(be,new yt({uniforms:{seconds:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`uniform float seconds; varying float light;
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
          }`})),Rn.name="meadow_seeds",e.add(Rn)}Rn&&(Rn.visible=J,Rn.material.uniforms.seconds.value=u)}let Ns=Cu(e),Wr=new ke,Ps=d(9,16);function Gs(X){let J=a?.();J&&Math.hypot(J.x,J.y)>.001?Wr.set(J.x,J.y).normalize():Wr.set(.8,.6);for(let ie=0;ie<8;ie++){let Ee=Iu(X??c(3.5,6.5,.7),Wr,n,w,Ln);if(Ee)return Ns.start(u,Ee,Wr,d(0,6)),!0;if(X)break}return!1}function xt(){if(!o&&u>=Ps){let X=t.position,J=!w(X.x,X.z)&&X.y<n(X.x,X.z)+7;Ps=u+(J&&Gs()?d(32,70):d(4,9))}Ns.update(u)}function Er(X){m.held||(m.clock.value=u%512,L(X),T(),z(),m.show())}function Pl(X){o||(u+=X),za(),Er(X),$(o?0:X),Ae(),xt(),$e(),Hs(X)}function Ni(X,J){X==="seeds"?(Hi=!0,za()):X==="butterflies"?x(J&&new j(...J)):X==="bees"?R=!0:X==="settle"?h.forEach((ie,Ee)=>{let be=g.filter(qe=>qe[3]>1)[Ee*9+3];be&&(E=!0,ie.goal=new j(...be),ie.pos.set(be[0],be[1]+.012,be[2]),ie.yaw=Ee*2.1,y(ie,be),ie.sat=.001,ie.stay=1e6,ie.pos.y=be[1])}):X==="dragonflies"?F(J&&new j(...J)):X==="fish"?oe(J&&new j(...J)):X==="leaf"?fe(J&&new j(...J)):X==="petals"?Gs(J&&new j(...J)):X==="flock"?Qe():X==="bottle"&&(Ge.userData.shown=!0,J&&(gt=J[0]*250))}function Pi(X){u+=X,za(),Er(X),$(X),Ae(),xt(),$e(),Hs(0)}return{update:Pl,show:Ni,step:Pi,setRipples:Fi,setQuiet:ae,setKeepOut(X){w=X},setPerches(X){g=X},insects:m,get t(){return u},leap:_,parts:{flies:h,darters:M,bees:C,fish:_.fish,leaves:Z,flock:re,bottle:Ge},get bottleAt(){return Ge.position.toArray().map(X=>+X.toFixed(2))}}}var hn={at:[-3.785,10.4,-1.965],puffs:44,rise:4.3,drift:7.5,near:44,far:72,life:17},ia=e=>e.toFixed(3),ev=`attribute vec2 how; uniform vec3 uFlow; uniform float uClock; varying vec2 vAt, vSun; varying vec3 vOwn;
void main() {
  float turn = uClock / ${ia(hn.life)} + how.x, p = fract(turn), born = floor(turn) * 7.31 + how.y * 13.7, s = (exp(2.1 * p) - 1.) / ${ia(Math.exp(2.1)-1)}, a = uClock - p * ${ia(hn.life)};

  vec2 way = uFlow.xy, across = vec2(-way.y, way.x);
  float up = ${ia(hn.rise)} * (1. - exp(-2.1 * s)) / ${ia(1-Math.exp(-2.1))} * mix(1.25, 1., min(uFlow.z, 1.4)), off = ${ia(hn.drift)} * uFlow.z * pow(s, 1.55), sway = s * (.62 * sin(a * .61) + .28 * sin(a * 1.13 + 1.7)), r = mix(.17, 1.02, pow(s, .74));
  vec3 c = vec3(${hn.at.map(ia).join(", ")}) + vec3(way.x, 0., way.y) * (off + .30 * sway) + vec3(across.x, 0., across.y) * sway + vec3(0., up + .30 * s * sin(a * .47 + .6), 0.);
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
}`;function ov(e=hn.puffs){let t=[],n=[],o=[];for(let a=0;a<e;a++){let s=a*4;t.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0);for(let l=0;l<4;l++)n.push(a/e,a*.618%1);o.push(s,s+1,s+2,s,s+2,s+3)}let r=new ot;return r.setAttribute("position",new Te(t,3)),r.setAttribute("how",new Te(n,2)),r.setIndex(o),r}function Vu({scene:e,camera:t,wind:n,still:o=!1}){let r={uFlow:{value:new j(.92,.39,1)},uClock:{value:40},uShow:{value:0}},a=new j(...hn.at),s=hn.life*300,l=new Be(ov(),new yt({uniforms:r,vertexShader:ev,fragmentShader:tv,transparent:!0,depthWrite:!1,fog:!1}));l.name="chimney smoke",l.frustumCulled=!1,l.renderOrder=2,l.visible=!1,e.add(l);let d=r.uFlow.value,u={mesh:l,still:o,update:A},f=1;return u;function A(c){let m=t.position.distanceTo(a),h=u.still?0:1-Math.min(1,Math.max(0,(m-hn.near)/(hn.far-hn.near)));if(l.visible=h>0,!l.visible)return;let g=n.gust.value,p=Math.hypot(g.x,g.y)||1;f+=(Math.min(1.6,n.on?n.spd.value/1.8:0)-f)*Math.min(1,c*.25),d.set(g.x/p,g.y/p,f),r.uClock.value+=c,r.uClock.value>s*2&&(r.uClock.value-=s),r.uShow.value=h*h*(3-2*h)}}function b0(e,t){if(!t)return!1;let{x:n,y:o,z:r}=e.position,a=t(n,r);return a>.04&&o-a>.8&&o-a<4.4}var Js=new j;function nv(e,t,n){let{x:o,y:r,z:a}=e;if(r<Math.max(.04,n(o,a))+.68)return!1;if(!t)return!0;let s=t.trunk;if(s&&Math.hypot(o-s.x,a-s.z)<(r>s.top-3?6.8:s.r+.35))return!1;for(let l of t.lines){let d=l.bx-l.ax,u=l.bz-l.az,f=Dt.clamp(((o-l.ax)*d+(a-l.az)*u)/(d*d+u*u||1),0,1);if(Math.hypot(o-l.ax-d*f,a-l.az-u*f)<l.r+.35)return!1}for(let{inv:l,bb:d}of t.boxes)if(Js.copy(e).applyMatrix4(l),Js.x>d.min.x&&Js.x<d.max.x&&Js.z>d.min.z&&Js.z<d.max.z)return!1;return!0}function Ku(e,t,n,o,r){if(!b0(e,t))return null;let a=e.position,s=e.getWorldDirection(new j);if(Math.abs(s.y)>.78)return null;let l=Dt.clamp(s.y*2.6,-.66,.52);s.setY(0).normalize();let d=new j(-s.z,0,s.x),u=[[-9,9,2.2],[-4,6,.82],[-1.4,4,.18],[.32,3.2,-.15],[2.45,1.7,.13],[3,-.4,.69],[1.7,-2.6,.94],[-1.6,-2.8,.51],[-3,.2,-.04],[-2.3,2.6,-.4],[.15,3.8,.03],[2.5,4.6,.88],[5.7,6.5,2.1],[13,15,4.6]],f=[[-8,.5,2.1],[-5,3.4,.85],...u.slice(2,12),[5.4,4.6,2.1],[9,1,3.8]],A=[[-6,8,1.7],[-2.3,5.2,.54],[0,3.3,-.08],[2.8,3.5,.21],[3.6,5,.91],[2.4,6.4,.69],[.15,5.6,-.4],[-2.8,5.2,.15],[-8,10,3.3]];for(let c of[u,f,A])for(let m of[o,-o]){let h=c.map(([E,b,x])=>a.clone().addScaledVector(s,b*r).addScaledVector(d,E*m*r).setY(a.y+l+x)),g=new JA(h),p=g.getLength(),w=Math.ceil(p/.22),B=!0,v=new j;for(let E=0;E<=w;E++)if(g.getPointAt(E/w,v),v.distanceTo(a)<2.25||!nv(v,n,t)){B=!1;break}if(B)return{curve:g,length:p,kind:c===A?"skim":"orbit"}}return null}function Yu(e,t){let n=[],o=[],r=new j,a=c=>.6436*(c.x+1.75)-.7654*(c.z+4.387),s=-1/0;if(e.traverse(c=>{if(!c.isMesh||!c.geometry.attributes.position?.array)return;let m=c.material?.name||"";if(m===t.materials.roofPaint1||m===t.materials.roofPaint2){c.updateWorldMatrix(!0,!1);let h=c.geometry.attributes.position,g=c.matrixWorld,p=g.elements,w=p[1]===0&&p[9]===0;if(n.push({p:h,world:g,upright:w}),w)for(let B=0;B<h.count;B++)s=Math.max(s,h.getY(B)*p[5]+p[13]);else for(let B=0;B<h.count;B++)s=Math.max(s,r.fromBufferAttribute(h,B).applyMatrix4(g).y)}else m.startsWith(t.prefixes.houseChimney)&&(c.updateWorldMatrix(!0,!1),o.push(a(new dt().setFromObject(c).getCenter(r))))}),!Number.isFinite(s))return null;let l=[],d=[],u=s-.08,f=1/0,A=-1/0;for(let{p:c,world:m,upright:h}of n){let g=m.elements;for(let p=0;p<c.count;p++){if(h&&c.getY(p)*g[5]+g[13]<=u||(r.fromBufferAttribute(c,p).applyMatrix4(m),r.y<=u))continue;let w=a(r);l.push({x:r.x,y:r.y,z:r.z,a:w}),f=Math.min(f,w),A=Math.max(A,w)}}for(let c=f+.8;c<=A-.8;c+=.3){if(o.some(p=>Math.abs(p-c)<1))continue;let m=new j,h=0,g=-1/0;for(let p of l)Math.abs(p.a-c)>=.06||(m.add(p),g=Math.max(g,p.y),h++);h&&d.push(m.divideScalar(h).setY(g))}return{spots:d,yaw:Math.atan2(.7654,.6436)}}var rv=new j(.84,.24,.485).normalize(),ca=1.9,Fn=(e,t,n)=>e+(t-e)*n,Rt=(e,t,n)=>{let o=Math.min(1,Math.max(0,(n-e)/(t-e)));return o*o*(3-2*o)},av=`varying vec3 vN, vL, vW; varying vec2 vUv;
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
  }`;function ar(e,t=0,n=e){return new yt({uniforms:{uKey:{value:rv},uCol:{value:new ct(e)},uCol2:{value:new ct(n)},uMode:{value:t},uBlink:{value:0}},vertexShader:av,fragmentShader:sv,side:nt})}function iv(){let e=[[0,-10,0,15],[9,-12,4,25],[16,-13,11,33],[23,-14,20,37],[29,-16,30,39],[35,-18,40,40],[41,-20,50,40],[47,-22,61,39],[53,-23,73,38],[59,-24,85,35],[65,-24,97,32],[72,-23,109,28],[79,-21,121,22],[88,-18,129,15],[97,-14,133,8],[106,-9,127,0],[113,-5,113,-5]],t=[0,.065,.22,.44,.68,.86,1,.86,.68,.44,.22,.065],n=[],o=[],r=[],a=t.length;for(let l=0;l<e.length-1;l++){let d=e[l],u=e[l+1],f=u[2]-d[2],A=u[3]-d[3],c=Math.hypot(f,A);for(let m of[0,.21,.54,.82,1]){let h=d[0]+m*(u[0]-d[0]),g=d[1]+m*(u[1]-d[1]),p=Math.sin(m*Math.PI),w=Rt(6,14,l),B=(1-p)*(.75+3.5*w),v=d[2]+m*f+B*A/c,E=d[3]+m*A-B*f/c,b=Math.min(1,(l+m)/2,(16-l-m)/1.5);for(let x=0;x<a;x++){let i=t[x],y=x<=a/2,I=Math.sin(Math.PI*i),C=(y?1:-1)*5.2*Math.sqrt(I)*(1-i)**2,S=4.4*I+C+p*(.58+w*.41)*i,T=3.2*Math.sin(h*.042)-.034*h,R=Rt(.82,1,i)*(.5-m)*(.04+.21*w),L=n.length/3;if(n.push((h+(v-h)*i+f*R)*.001,(T+b*S)*.001,(g+(E-g)*i+A*R)*.001),o.push(l+m,i),m>0){let M=x===a-1?L-x:L+1;r.push(L-a,M-a,L,L,M-a,M)}}}}let s=new ot;return s.setAttribute("position",new Te(n,3)),s.setAttribute("uv",new Te(o,2)),s.setIndex(r),s.computeVertexNormals(),s.boundingSphere=new Vt(new j,.16),s}var cv=`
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
  }`;function lv(){let e=new Po(1,1,16,5),t=e.attributes.position,n=e.attributes.uv;for(let o=0;o<t.count;o++){let r=2*n.getX(o)-1,a=n.getY(o),s=.051+.009*Math.abs(r)-.002*Math.cos(8*Math.PI*r);t.setXYZ(o,r*(.011+.011*a),.004*r*r-.003*a*(1-a),a*s)}return e.computeVertexNormals(),e}function fv(){let e=[],t=[],n=[];for(let r of[-1,1])for(let a=0;a<=20;a++){let s=a/20,l=Math.sqrt(1-(2*s-1)**2)*(1.22-.71*s);for(let d=0;d<=10;d++){let u=d/5-1,f=-.032+.105*s,A=u*l*.68+.21-.24*s,c=Math.max(.035*Math.sqrt(Math.max(0,1-(f/.062)**2)),.028-.021*s*s)+.0048*l*(1-u*u);e.push(r*c*Math.cos(A),c*Math.sin(A),f),t.push(s,d/10);let m=t.length/2-1;a&&d&&n.push(m-12,m-1,m,m-12,m,m-11)}}let o=new ot;return o.setAttribute("position",new Te(e,3)),o.setAttribute("uv",new Te(t,2)),o.setIndex(n),o.computeVertexNormals(),o}function ju({scene:e,camera:t,groundY:n,obstacles:o,visitsAllowed:r=()=>!0,still:a=!1,seed:s=Math.random()*1e9|0}){let l=s>>>0,d=()=>{l=l+1831565813>>>0;let re=l;return re=Math.imul(re^re>>>15,re|1),re^=re+Math.imul(re^re>>>7,re|61),((re^re>>>14)>>>0)/4294967296},u=(re,ce)=>re+(ce-re)*d(),f="#f4b410",A="#ffe39b",c=new Ut,m=new Ut,h=new Ut,g=new Ut;c.add(m);let p=new Be(new Ga(1,28,20),ar(f,1,A));p.scale.set(.034,.034,.062),m.add(p),m.position.set(0,.05,0),h.position.set(0,.028,-.048),m.add(h);let w=new Be(new Ga(1,24,18),ar(f,2));w.scale.set(.028,.027,.03),h.add(w);let B=new Be(new Jl(.0095,.02,16),ar("#e9ab88",6));B.rotation.x=-Math.PI/2,B.position.set(0,-.003,-.036),h.add(B);let v=[];for(let re of[-1,1]){let ce=new Be(new Ga(.0063,18,14),ar("#0b0908",5));ce.position.set(re*.0205,.004,-.0148),h.add(ce),v.push(ce)}let E=new Be(fv(),ar(f,7));m.add(E);let b=iv(),x=ar(f,3),i=new vt;x.uniforms.uPose={value:i},x.vertexShader=cv;let y=[-1,1].map(re=>{let ce=new Be(b,x);return ce.position.set(re*.016,.011,-.015),ce.scale.x=re,m.add(ce),ce});g.position.set(0,.008,.05),m.add(g),g.add(new Be(lv(),ar("#111",4)));let I=ar("#a98478"),C=new $t(.0013,.0022,1,6).translate(0,.5,0).rotateX(-Math.PI/2),S=ar("#2a2220"),T=[-1,1].map(re=>{let ce=new Be(new $t(.0024,.0028,.032,6),I);ce.position.set(re*.012,.016,.002),c.add(ce);for(let[pe,Re]of[[-.42,.017],[0,.02],[.42,.017],[Math.PI,.013]]){let ze=new Be(C,I);ze.scale.set(1,1,Re),ze.position.set(0,-.0145,0),ze.rotation.set(0,pe+re*.08,0,"YXZ");let He=new Be(new Jl(.0011,.004,5).rotateX(-Math.PI/2-.35),S);He.position.set(0,-2e-4,-1),He.scale.set(1,1,1/Re),ze.add(He),ce.add(ze)}return ce});c.scale.setScalar(ca),c.visible=!1,e.add(c);function R(re,ce,pe=0){let Re=ce*re,ze=Rt(-.28,.92,pe)*re;i.set(re,Re,(-.13-.46*pe-.17*ce)*re,ze);for(let He of y)He.visible=re>.002;E.scale.x=1-.32*Rt(.04,.61,re),E.visible=re<.65}let L=null,M=[],Q=0;function k(re){L={...re,p:re.c.clone()}}function D(re,ce){M=re.map(pe=>pe.clone().setY(pe.y+F)),Q=ce}let F=(.0022-.0015)*ca+3e-4;function z(re){let ce=L.bins.reduce((Re,ze)=>Math.abs(ze.a-re)<Math.abs(Re.a-re)?ze:Re,L.bins[0]),pe=Math.max(...L.bins.filter(Re=>Math.abs(Re.a-ce.a)<=.07).map(Re=>Re.y));return L.c.clone().addScaledVector(L.along,ce.a).addScaledVector(L.front,ce.f).setY(pe+F)}let _=()=>{let re=L.bins.map(ce=>ce.a);return[Math.min(...re)+.15,Math.max(...re)-.15]},H=0,G="away",N={},P=u(18,35),O=!1,K=new j,U=new j,q=(re,ce,pe,Re,ze)=>ze.set(0,0,0).addScaledVector(re,(1-Re)*(1-Re)).addScaledVector(ce,2*Re*(1-Re)).addScaledVector(pe,Re*Re),W=()=>Math.atan2(-L.front.x,-L.front.z);function V(re,ce,pe,Re,ze){let He=ce.clone().lerp(re,.45);He.y=Math.max(ce.y,re.y)+1,G="in",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:ze,from:re.clone(),ctrl:He,spot:ce,yaw:pe,where:Re,crouch:Re==="roof"?.22:0},c.visible=!0}function oe(){if(!L)return!1;let[re,ce]=_(),pe=z(u(re,ce)),Re=L.front.clone().applyAxisAngle(new j(0,1,0),u(-1.2,1.2)),ze=pe.clone().addScaledVector(Re,u(14,20));return ze.y+=u(3,6),V(ze,pe,W()+u(-.6,.6),"bench",u(2.6,3.4)),!0}function te(re,ce,pe){G="perch",N={t0:H,dur:pe==="roof"?u(120,240):u(9,16),spot:re.clone(),yaw:ce,where:pe,hop:null,nextAct:H+u(.4,1),look:0,lookTo:0,tailK:0,tilt:0,tiltTo:0}}function ae(){let re=M[Math.floor(d()*M.length)].clone();V(N.spot,re,Q+(d()<.5?0:Math.PI)+u(-.4,.4),"roof",u(2.4,3))}function $(){let re=N.spot.clone().sub(t.position).setY(0).normalize().applyAxisAngle(new j(0,1,0),u(-.8,.8)),ce=N.spot.clone().addScaledVector(re,u(24,32));ce.y+=u(5,9);let pe=N.spot.clone().lerp(ce,.35);pe.y=N.spot.y+.6,G="out",N={t0:H,fromYaw:N.yaw,look:N.look,tilt:N.tilt,dur:u(2.8,3.6),from:N.spot.clone(),ctrl:pe,to:ce,crouch:.22}}function ee(re){let ce=re/N.crouch;m.rotation.z=0;let Re=Math.atan2(N.from.x-N.ctrl.x,N.from.z-N.ctrl.z)-N.fromYaw;c.rotation.y=N.fromYaw+Math.atan2(Math.sin(Re),Math.cos(Re))*Rt(0,1,ce),c.position.copy(N.from);for(let ze of T)ze.visible=!0;c.position.y-=.02*Math.sin(ce*Math.PI),m.rotation.set(.42-.35*ce,0,0),h.rotation.set(-.38*(1-ce),N.look*(1-ce),N.tilt*(1-ce)),g.rotation.set(-.05+.1*ce,0,0),R(.55*ce,.65*ce)}function Z(re,ce,pe,Re){let ze=(re+.12)%.62,He=re*Math.PI*2*5/.62+.82,ne=Rt(0,.12,ze)*(1-Rt(.414,.55,ze)),ye=N.crouch?1-Rt(0,.065,re):0,ue=Re?Rt(.825,.91,ce):0,Me=Re?Rt(.94,1,ce):0,Y=(re-.825*N.dur)*30,le=Fn(Fn(Math.sin(He),.65,ye),.56+.43*Math.sin(Y),ue),Ie=Fn(Math.cos(He),.43*Math.cos(Y),ue)*(1-ye),_e=Fn(Fn(ne,.55,ye),1,ue)*(1-Me),Qe=G==="visit"?Rt(.18,.235,ce)*(1-Rt(.28,.335,ce)):0;R(Fn(_e,.94,Qe),Fn(le,.21,Qe),Ie*(1-Qe));let tt=.05*Math.sin(2*Math.PI*ze/.62-.78);if(c.position.y+=tt*(1-ue)*Rt(0,.1,re),pe.lengthSq()>1e-10&&(c.rotation.y=Math.atan2(-pe.x,-pe.z)),ue){let Ge=N.yaw-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(Ge),Math.cos(Ge))*Rt(.845,.984,ce)}let $e=Fn(.05-.13*(1-ne),.86-.44*Me,ue);m.rotation.set($e,0,0),g.rotation.set(Fn(.05,.33-.38*Me,ue),0,0),g.scale.x=1+.43*ue*(1-Me);for(let Ge of T)Ge.visible=Re&&ce>.902;h.rotation.set((-.65+.27*Me)*ue,0,0)}let he=7,fe=0,Ae=new j,ve=new j,me=new j;function Ce(){let re=Ku(t,n,o,d()<.5?1:-1,u(.93,1.13));return re?(G="visit",N={...re,t0:H,dur:re.length/u(4.7,5.7),dodge:0},c.visible=!0,!0):!1}function De(re,ce){let pe=Math.min(1,re/N.dur),Re=N.curve,ze=pe+.034*Math.sin(4*Math.PI*pe);Re.getPointAt(ze,c.position),Re.getPointAt(Math.max(0,ze-.018),Ae),Re.getPointAt(Math.min(1,ze+.018),ve),U.subVectors(ve,Ae).normalize(),Ae.subVectors(c.position,Ae).normalize(),ve.sub(c.position).normalize();let He=Dt.clamp(2.3*(Ae.z*ve.x-Ae.x*ve.z),-.8,.8),ne=Math.hypot(t.position.x-c.position.x,t.position.z-c.position.z),ye=(1-Rt(.9,2.3,ne))*Math.max(0,t.position.y+1.7-c.position.y);N.dodge+=(Math.min(2.6,ye)-N.dodge)*(1-Math.exp(-ce*9)),c.position.y+=N.dodge,Z(re,pe,U,!1);let ue=He*Rt(0,.08,pe)*(1-Rt(.88,1,pe));m.rotation.z=ue,m.rotation.x+=Math.asin(Dt.clamp(U.y,-.65,.65))*.81,g.rotation.y=.27*ue,g.scale.x=1+.42*Math.abs(ue);let Me=(1-Rt(3,6,ne))*Rt(0,.7,re);me.subVectors(t.position,c.position).normalize(),h.rotation.y=.76*Me*(U.z*me.x-U.x*me.z),h.rotation.z=-ue*.71,h.rotation.x=-.22*U.y+Me*.33*me.y,c.scale.setScalar(ca*Rt(0,.075,pe)*(1-Rt(.9,1,pe))),pe>=1&&(c.visible=!1,c.scale.setScalar(ca),G="away",P=H+u(8,17),he=H+u(50,90))}function Se(re){if(a||(H+=re),a&&!O){c.visible=!1;return}if(G==="away"){if(!a&&L&&H>=he&&H>=fe&&r()&&(fe=H+3,Ce())){De(0,0);return}!a&&H>=P&&!oe()&&(P=H+10);return}let ce=H-N.t0,pe=(ce+.13*Math.sin(.83*ce))%4.7,Re=G==="perch"?Rt(2.33,2.4,pe)*(1-Rt(2.4,2.51,pe)):0;w.material.uniforms.uBlink.value=Re;for(let ze of v)ze.scale.y=1-.85*Re;if(G==="visit"){De(ce,re);return}if(G==="in"){if(ce<N.crouch){ee(ce);return}let ze=Math.min(1,(ce-N.crouch)/N.dur),He=1-Math.pow(1-ze,1.6);q(N.from,N.ctrl,N.spot,He,K),q(N.from,N.ctrl,N.spot,Math.min(1,He+.02),U),U.sub(K),c.position.copy(K),Z(ce-N.crouch,ze,U,!0),ze>=1&&te(N.spot,N.yaw,N.where);return}if(G==="perch"){if(g.scale.x=1,T.forEach(ue=>{ue.visible=!0}),H>=N.nextAct){let ue=d();if(ue<.45)N.lookTo=u(-1,1);else if(ue<.62)N.tiltTo=u(-.45,.45);else if(ue<.85&&!N.hop)if(N.where==="bench"){let Me=N.spot.clone().sub(L.c).dot(L.along)+u(.1,.22)*(d()<.5?-1:1),[Y,le]=_();Me>Y&&Me<le&&(N.hop={t0:H,from:N.spot.clone(),to:z(Me),turn:d()<.3?Math.PI*(d()<.5?1:-1)*.5:0})}else N.hop={t0:H,from:N.spot.clone(),to:N.spot.clone(),turn:Math.PI*(d()<.5?1:-1)*u(.3,1)};else N.tailK=1;N.nextAct=H+u(.35,1.4)}N.look+=(N.lookTo-N.look)*Math.min(1,re*14),N.tilt+=(N.tiltTo-N.tilt)*Math.min(1,re*10),N.tailK=Math.max(0,N.tailK-re*5);let ze=0,He=0;if(N.hop){let ue=(H-N.hop.t0)/.24;ue>=1?(N.spot.copy(N.hop.to),N.yaw+=N.hop.turn,N.hop=null):(c.position.lerpVectors(N.hop.from,N.hop.to,ue),ze=.05*Math.sin(ue*Math.PI),He=.35*Math.sin(ue*Math.PI),c.rotation.y=N.yaw+N.hop.turn*ue)}if(N.hop||(c.position.copy(N.spot),c.rotation.y=N.yaw),c.position.y+=ze,m.position.y=.05+.003*Math.sin(H*2.2),R(He,.3*He),m.rotation.set(.42+.03*Math.sin(H*2.2),0,0),h.rotation.set(-.38+.05*Math.sin(H*1.3),N.look,N.tilt),g.rotation.set(-.05-.45*Math.sin(N.tailK*Math.PI),0,0),!N.hop){let ue=ce%8.4,Me=(tt,$e)=>1-Rt(0,$e,Math.abs(ue-tt)),Y=Me(1.28,.19)+.81*Me(1.69,.16),le=Rt(1.9,2.24,ue)*(1-Rt(3.23,3.61,ue)),Ie=Me(5.28,.45),_e=le*(1-Rt(3,14,t.position.distanceTo(N.spot)));me.subVectors(t.position,c.position).normalize();let Qe=Math.atan2(-me.x,-me.z)-N.yaw;m.rotation.x-=.91*Y,m.position.y-=.01*Y,h.rotation.x-=.36*Y,h.rotation.y=Fn(h.rotation.y,Dt.clamp(Math.atan2(Math.sin(Qe),Math.cos(Qe)),-1,1),_e),h.rotation.z+=.32*le,g.rotation.x-=.31*Y,m.rotation.z=.095*Ie*Math.sin(ue*41),Ie&&R(Ie*(.27+.095*Math.sin(ue*38)),.44)}let ne=t.position.distanceTo(N.spot)<(N.where==="roof"?9:3.2),ye=N.where==="roof"&&ce>14&&H>he&&r()&&b0(t,n);!a&&!N.hop&&(ce>N.dur||ne||ye)&&(N.where==="bench"&&M.length?ae():$());return}if(G==="out"){if(ce<N.crouch){ee(ce);return}let ze=Math.min(1,(ce-N.crouch)/N.dur),He=Math.pow(ze,1.3);q(N.from,N.ctrl,N.to,He,K),q(N.from,N.ctrl,N.to,Math.min(1,He+.02),U),U.sub(K),c.position.copy(K),Z(ce-N.crouch,ze,U,!1),c.scale.setScalar(ca*Math.min(1,(1-ze)*6)),ze>=1&&(G="away",c.visible=!1,c.scale.setScalar(ca),P=H+u(45,110),fe=H+5)}}function se(re="perch",ce=0){if(O=!0,c.visible=!0,c.scale.setScalar(ca),re==="visit")return Ce()?(N.t0=H-ce*N.dur,Se(0),!0):(c.visible=!1,G="away",!1);L&&(re==="in"?(oe(),N.t0=H-ce*N.dur):re==="roof"&&M.length?(te(M[Math.floor(M.length/2)],Q,"roof"),N.dur=1e9):re==="toroof"?(te(z(0),W()-.5,"bench"),ae(),N.t0=H-ce*(N.dur+N.crouch)):(te(z(0),W()-.5,"bench"),N.dur=1e9),Se(0))}function ge(re){H+=re,Se(0)}return{update:Se,show:se,step:ge,setPerch:k,setRoof:D,root:c,get state(){return G},get where(){return G==="away"?void 0:N.where||N.kind},get roofSpots(){return M}}}var Ju=`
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
`;function Ec(e,t){let[n,o]=t.transition,r=Math.max(0,Math.min(1,(e-n)/(o-n)));return e*(1-t.reduction*r*r*(3-2*r))}function Av(e,t,n){let o=n.originalGround,r=Math.max(0,Math.min(o.N-1,(e-o.x0)/o.cw-.5)),a=Math.max(0,Math.min(o.N-1,(t-o.z0)/o.ch-.5)),s=Math.min(o.N-2,Math.floor(r)),l=Math.min(o.N-2,Math.floor(a)),d=r-s,u=a-l,f=o.h[l*o.N+s],A=o.h[l*o.N+s+1],c=o.h[(l+1)*o.N+s],m=o.h[(l+1)*o.N+s+1];return(f+(A-f)*d)*(1-u)+(c+(m-c)*d)*u}function Xu(e,t,n){if(e.userData.terrainProfile===n.version){console.info("terrain: baked profile "+n.version);return}e.updateMatrixWorld(!0);for(let[a,s]of Object.entries(n.offsets)){let l=e.getObjectByName(a);if(!l)throw Error("Missing grounded landmark: "+a);let d=new t.Vector3(0,s,0);if(l.parent){let u=l.parent.matrixWorld.clone().invert();d.applyMatrix3(new t.Matrix3().setFromMatrix4(u))}l.position.add(d),a==="WEB_HM_tree_og"&&l.traverse(u=>{if(u.isMesh)for(let f of["_broot","_sroot","_leaf_pivot"]){let A=u.geometry.attributes[f];if(A){for(let c=0;c<A.count;c++)A.setY(c,A.getY(c)+s);A.needsUpdate=!0}}})}e.updateMatrixWorld(!0);let o=e.getObjectByName("WEB_island");if(!o)throw Error("Missing island");let r=new t.Vector3;o.traverse(a=>{if(!a.isMesh)return;let s=a.material.name==="WEB_island_mat",l=a.matrixWorld.clone().invert(),d=a.geometry.attributes.position;for(let u=0;u<d.count;u++){if(r.fromBufferAttribute(d,u).applyMatrix4(a.matrixWorld),s)r.y=Ec(r.y,n);else{let f=Av(r.x,r.z,n);r.y+=Ec(f,n)-f}r.applyMatrix4(l),d.setXYZ(u,r.x,r.y,r.z)}d.needsUpdate=!0,s&&a.geometry.computeVertexNormals(),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere()}),e.userData.terrainProfile=n.version}function $u(){let e=document.createElement("canvas");e.width=e.height=1152;let t=e.getContext("2d");t.scale(1.5,1.5);let n=366,o=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(l,d,u,f,A,c){t.beginPath(),t.moveTo(l,d),t.lineTo(u,f),t.lineWidth=A,t.strokeStyle=c,t.stroke()}function a(l,d,u,f,A){let c=Math.hypot(u-l,f-d),m=(o()-.5)*A*.79;t.save(),t.translate(l,d),t.rotate(Math.atan2(f-d,u-l));let h=p=>m*4*p*(1-p),g=47+o()*24;for(let p of[-1,1]){let w=p<0?1.21:.85,B=A*(.84+.26*o()),v=x=>B*Math.pow(Math.sin(Math.PI*x),.69)*(1.19-.46*x);t.beginPath(),t.moveTo(0,0);for(let x=1;x<=20;x++){let i=x/20;t.lineTo(i*c,h(i)+p*v(i)*(x%2?.91+o()*.075:1))}t.quadraticCurveTo(c*.5,m*2,-1,0);let E=t.createLinearGradient(0,0,c,0),b=(x,i,y)=>"rgb("+g*w*x+","+g*w*i+","+g*w*y+")";E.addColorStop(0,b(1.34,1.96,1.05)),E.addColorStop(.56,b(1.9,2.36,1.09)),E.addColorStop(1,b(2.55,2.78,1.23)),t.fillStyle=E,t.fill(),t.save(),t.clip();for(let x=0;x<17;x++){let i=o()*.8,y=p*A*o()*.8;r(i*c,h(i)+y,(i+.25)*c,h(i+.25)+y+p*A*.4,.8+o()*5,x%3?"rgba(43,76,58,.18)":"rgba(231,217,96,.4)")}for(let x=1;x<5;x++){let i=x*.15;t.beginPath(),t.moveTo(i*c,h(i)),t.quadraticCurveTo((i+.073)*c,h(i)+p*v(i)*.65,(i+.26)*c,h(i+.26)+p*v(i+.26)),t.lineWidth=.93,t.strokeStyle=p>0?"#9cb85699":"#e1df8899",t.stroke()}t.restore()}t.beginPath(),t.moveTo(-1,0),t.quadraticCurveTo(c*.5,m*2,c*.88,h(.88)),t.strokeStyle="#c6ca6b",t.lineWidth=1.65,t.stroke(),t.restore()}for(let l=0;l<16;l++){t.save(),t.translate(l%4*192,Math.floor(l/4)*192);let d=(o()-.5)*29,u=l%3===0?2:3,f=A=>96+d*Math.sin((186-A)*.018);for(let A=186;A>83;A-=4)r(f(A),A,f(A-4),A-4,2.9,"#826533");for(let A=0;A<u;A++)for(let c of[-1,1]){let m=163-65*A/(u-1)-o()*16;a(f(m),m,96+c*(70+o()*14-10*A),m-18-o()*30-10*A,15+o()*8)}a(f(87),87,67+o()*58,7+o()*9,18+o()*8),t.restore()}let s=new Vi(e);return s.anisotropy=2,s.flipY=!1,s.colorSpace=Bo,s.userData.bled=!0,s}var Zu=`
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
`;var{sin:is,cos:cs,PI:B0,abs:td,max:Xs,sqrt:od}=Math,uv=2*B0,I0=(e,t=.04)=>.5*(e+od(e*e+t));function bc({lobes:e,deep:t,lean:n=0,off:o,big:r}){let a=r?[0,1,2,3].map(s=>{let l=e[0]+s*1.62+.5*is(e[1]+s*2),d=s?.16+.34*td(is(e[2]+s*1.7)):.93,u=od(1-d*d);return[u*cs(l),d,u*is(l),(s?.84:.93)+.08*is(e[1]*3+s*2.3)]}):[];return(s,l)=>{let d=cs(l),u=is(l),f=r?.86:.92,A=Xs(0,d)**f,c=1+t[0]*.7*cs(2*s+e[0])+.5*t[1]*cs(3*s+e[1]+u)+(r?t[2]*.5*cs(5*s+e[2]+2*u):0),m=A*cs(s)*c+o[0]*.6*Xs(0,u)*(1-Xs(0,u)**3),h=Math.sign(u)*td(u)**f,g=A*is(s)*c+o[1]*.6*Xs(0,u)*(1-Xs(0,u)**3);for(let[p,w,B,v]of a){let E=I0(m*p+h*w+g*B-v)*.8;m-=p*E,h-=w*E,g-=B*E}return[m,h*(1+n*m*.55),g]}}function Bc(e,t,n,o,r,a,s=1){let l=(f,A,c)=>r(...e(f,A),c);for(let f=0;f<n;f++)for(let A=0;A<t;A++)l((A+f%2*.5)/t*uv,-.34+(B0/2+.34)*(f/n)**s,f);l(0,B0/2,n);for(let f=0;f+1<n;f++)for(let A=0;A<t;A++){let c=(A+1)%t,m=o+f*t;f%2?a.push(m+A,m+t+A,m+t+c,m+A,m+t+c,m+c):a.push(m+A,m+t+A,m+c,m+c,m+t+A,m+t+c)}let d=o+(n-1)*t,u=o+n*t;for(let f=0;f<t;f++)a.push(d+f,u,d+(f+1)%t)}var ls=`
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
`;var dv=(e,t,n)=>Math.max(t,Math.min(n,e)),Ic=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function nd(e,t,n,o,[r,a,s],l,d,u){let f=Math.max(r,s),A=f>.23?26:f>.1?16:8,c=f>.23?9:f>.1?6:4,m=[];for(let p=0;p<6;p++){let w=Mt*(p+.7*Ic(d,p))/5,B=p===5?.95:.08+.5*Ic(d,p+11),v=Math.sqrt(1-B*B);m.push([xe(v*Math.cos(w),B,v*Math.sin(w)),p===5?.76+.1*Ic(d,31):.74+.16*Ic(d,p+23)+.36*(B-.08)])}let h=xe(0,0,0);return{start:e.grid(c,A,(p,w)=>{let B=-p*Mt,v=-.52+w*(Math.PI/2+.52);h.set(Math.cos(v)*Math.cos(B),Math.sin(v),Math.cos(v)*Math.sin(B)),h.multiplyScalar(1+.045*Math.sin(2*B+d)+.03*Math.sin(3*B+2.3*d));for(let[b,x]of m)h.addScaledVector(b,-.86*I0(h.dot(b)-x,.024));let E=xe(t+h.x*r,n+h.y*a,o+h.z*s);e.point(E,l,.58+.42*dv(u(E)/(.05+.24*f),0,1))}),cols:A,rows:c}}function rd(e,t){let n=e.attributes.normal,o=xe(0,0,0),r=xe(0,0,0),a=s=>{o.set(0,0,0);for(let l of s)o.add(r.fromBufferAttribute(n,l));o.normalize();for(let l of s)n.setXYZ(l,o.x,o.y,o.z)};for(let{start:s,cols:l,rows:d}of t){for(let u=0;u<d;u++)a([s+u*(l+1),s+u*(l+1)+l]);a(Array.from({length:l+1},(u,f)=>s+d*(l+1)+f))}}var ad=Tn+`varying float vStone; uniform float bankTime;
`+ls,sd=e=>`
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
  }`;function cd(e,t,n,o,r){let a=Zr(),s=[],l=661,d=()=>(l=l*16807%2147483647)/2147483647,u=(p,w)=>t(e.x+p,e.z+w);function f(p,w,B){let v=u(p,w)-B*.18,E=[11377027,8685185,7240060,12431511,7895157,9668989],b=B*(.8+.6*d()),x=E[Math.floor(d()*6)];s.push(nd(a,p,v,w,[B*1.15,B*.76,b],x,s.length,i=>i.y-u(i.x,i.z)))}for(let p of[-1,1]){for(let w=0;w<72;w++){let B=p*(.54+d()**.65*4.3),v=1.55+d()*2.2-.07*B*B,E=(.045+d()**3*.42)*Math.min(1,Math.abs(B)*.68),b=u(v,B)-n;w%3===0&&b<.05&&b>-.22&&f(v,B,E)}l=p<0?1887925979:1140348009}for(let p=0;p<48;p++){let w=-1.5+d()*3.6,B=(d()-.5)*1.6,v=.024+d()*.052;(w>-.45||B>.06)&&w>1.6&&u(w,B)-n<.05&&f(w,B,v)}let A=a.finish("East bank");rd(A.geometry,s),A.position.set(e.x,0,e.z);let c=A.material;o(c);let m=c.onBeforeCompile,h=c.customProgramCacheKey.bind(c),g=new Float32Array(A.geometry.attributes.position.count);return s.forEach(({start:p,cols:w,rows:B},v)=>g.fill(-1-v/256,p,p+(B+1)*(w+1))),A.geometry.setAttribute("laid",new Fe(g,1)),c.onBeforeCompile=(p,w)=>{m.call(c,p,w),p.uniforms.bankTime=r,p.uniforms.uGardenBrush=mo(),p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);
      ${sd(n)}`),p.fragmentShader=ad+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`
      ${id}
      float haze=smoothstep(32.,78.,distance(cameraPosition,vSceneWorld));
      outgoingLight=mix(outgoingLight,min(outgoingLight,vStone>.5?vec3(.150,.134,.130):vec3(.32,.33,.19)),haze);
      #include <opaque_fragment>`),p.vertexShader=`attribute float laid; varying float vStone;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vStone=max(0.,-laid);
      `)},c.customProgramCacheKey=()=>h()+"-stones",A}var hv=`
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
`,an={f:-1.21,r:-.865,halfF:.568,halfR:.824};function ld(e,t,n,o){let r=Zr({lod:!0}),{sin:a,cos:s,hypot:l}=Math,d=(z,_)=>t(e.x+z,e.z+_),u=[-1.435,-.37],f=[-.94,-.3],A=(z,_)=>d(z,_)+.024+.004*a(25*z+10*_)+.005*a(16*_-9*z)+.003*s(39*_+z);function c(z,_){let H=an.f+an.halfF*(2*_-1)+.03*(2*z-1)+.014*a(z*13+_*4),G=an.r+an.halfR*(2*z-1)-.03*(2*_-1)+.012*a(17*_+z*3);return xe(H,A(H,G),G)}let m=[];r.grid(24,36,(z,_)=>{let H=c(z,_),G=H.x,N=H.z,P=(K,U,q)=>Math.max(0,Math.min(1,(q-l(G-K,N-U))/(.39*q))),O=.48*P(...u,.29)+.54*P(...f,.117)+.47*P(n.kit.f,n.kit.r-.095,.37)+.6*P(-1.405,-.89,.187);r.point(H,16048049,(1-O)*(.91+.07*a(24*G+N*12)+.04*a(22*N-5*G))),m.push(z,_)});for(let z of[0,1])for(let _=0;_<49;_++){let H=c((_+.5)/49,z),G=(2*z-1)*(.043+.013*a(_*17));r.grid(2,1,(N,P)=>{let O=H.x+P*G,K=H.z+(N-.5)*.017+.01*a(_)*P;r.point(xe(O,A(O,K)-.012*P,K),_%3?14796439:12878945,1-.23*P)})}function h(z,_){let H=-.103+.62*z+.017*a(_*5.2+z*3),G=(_-.5)*4.14+.053*s(z*12),N=Math.max(0,Math.abs(G)-1.57),P=.008*a(25*z+_*4)+.004*s(53*z-_*9),O=.253+.117*H*H+P,K=.272+.148*H*H+P,U=a(Math.max(-1.57,Math.min(1.57,G)))*(O+.034*N),q=n.log.axisY+K*s(G)+H*Math.tan(n.log.pitch);return xe(U,q,H)}let g=[],p=r.grid(36,32,(z,_,H,G)=>{let N=Math.min(G,36-G),P=Math.min(H,32-H),O=N===2||P===2?16771253:N===4?14722638:P<2||N<2?3761253:5344144;r.point(h(z,_),O,.81+.18*s((_-.5)*4.14)+.096*a(z*25+4*_)+.048*s(z*76))});for(let z=0;z<=36;z++)for(let _=0;_<=32;_++)g[p+z*33+_]=[_/32-3,z/36];for(let z of[0,1])for(let _=0;_<30;_++){let H=h((_+.5)/30,z);r.grid(2,1,(G,N)=>{r.point(H.clone().add(xe(.008*N*s(_),-N*(.041+.01*a(_*5)),.012*(G-.5)+.008*a(_)*N)),_%3?15125917:8432293,.88-.2*N)})}let[w,B]=u,v=A(w,B),E=(d(w+.18,B)-d(w-.18,B))/.36,b=(d(w,B+.18)-d(w,B-.18))/.36;function x(z,_,H){let G=_*s(z),N=_*1.065*a(z);return xe(w+G,v+H+G*E+N*b,B+N)}r.grid(16,40,(z,_,H,G)=>{let N=Mt*z,P=.233*_*(1+.029*a(3*N)+.016*s(5*N)),O=.016+_*_*(.023+.019*a(2*N+.6)+.017*a(N*3));r.point(x(N,P,O),G===16?13080658:15779444,(G%2?.84:1)*(.88+.08*a(11*N)+.13*_)),g[r.mark().vertex-1]=[.233*_-9,1.2*z]});let i=[[.119,.019],[.12,.032],[.116,.064],[.113,.09],[.106,.119],[.096,.138],[.073,.148],[.048,.145],[.022,.133],[0,.129]],y=0;r.grid(i.length-1,36,(z,_,H,G)=>{let[N,P]=i[G],O=-Mt*z;!H&&G&&(y+=l(N-i[G-1][0],P-i[G-1][1]));let K=r.point(x(O,N*(1+.027*a(3*O)),P+.003*s(2*O)),G===1||G===2?9913399:15251816,.89+.085*a(O*19)+.08*s(O*5)+.1*_);G>2&&(g[K]=[y-8.7,1.2*z])});for(let z of[-1,1])r.grid(7,2,(_,H)=>{let G=2.53+z*H*.42;r.point(x(G,.115+.021*(_-.5)+.062*H,.061-.017*H+.009*a(5*H)),11227201,.9+.17*a(H*4))});let[I,C]=f,S=A(I,C)-.003,T=[[.046,0],[.054,.009],[.06,.108],[.062,.111],[.061,.116],[.056,.116],[.055,.094],[.052,.091],[0,.091]];r.grid(T.length-1,24,(z,_,H,G)=>{let[N,P]=T[G],O=-Mt*z;r.point(xe(I+N*s(O),S+P,C+N*a(O)),G>=7?9783584:G>=3&&G<=5?3431268:16773072,G<7?.94+.13*s(O)+.06*a(O):.72+.3*s(O))}),r.grid(12,7,(z,_)=>{let H=_*3.6-.24,G=z*Mt,N=.037+.009*s(G);r.point(xe(I+.009*a(G),S+.057+N*s(H),C+.054+N*a(H)),16771013,.86+.16*s(G))}),mv(r,n),pv(r,n.kit,A,g);let R=-1.405,L=-.89;gv(r,R,A(R,L)-.003,L);let M=r.finish("Tea on the fishing bank");M.position.set(e.x,0,e.z),M.castShadow=!0;let Q=new Float32Array(M.geometry.attributes.position.count*2).fill(-1);Q.set(m),g.forEach((z,_)=>Q.set(z,2*_)),M.geometry.setAttribute("blanket",new Fe(Q,2));let k=M.material;o(k);let D=k.onBeforeCompile,F=k.customProgramCacheKey.bind(k);return k.onBeforeCompile=(z,_)=>{D.call(k,z,_),z.uniforms.uTimber=tn(),z.vertexShader=`attribute vec2 blanket; varying vec2 vBlanket;
`+z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vBlanket=blanket;`),z.fragmentShader=`varying vec2 vBlanket;
`+on+hv+z.fragmentShader.replace("#include <color_fragment>",`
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
      }`)},k.customProgramCacheKey=()=>F()+"-blanket",M}function mv(e,{net:t,log:n}){let{sin:o,cos:r}=Math,a=xe(r(t.up),o(t.up),0),s=xe(0,o(n.pitch),r(n.pitch));s.addScaledVector(a,-s.dot(a)).normalize();let l=a.clone().cross(s),d=xe(t.butt.f,t.butt.y,t.butt.r),u=c=>d.clone().addScaledVector(a,c);e.tube(d,u(t.handle+.045),.017,.012,9791547),e.tube(d,u(.23),.021,.02,6636586);for(let c of[.01,.215,.87,.925,.952])e.tube(u(c),u(c+.012),.022,.022,14265703);let f=t.hoop*.5,A=u(t.handle+f);e.grid(48,8,(c,m,h,g)=>{let p=Mt*m,w=Mt*c,B=f+.014*r(w),v=A.clone().addScaledVector(a,B*r(p)).addScaledVector(s,B*o(p)).addScaledVector(l,.014*o(w));e.point(v,g%4===0?15057795:10843200,.87+.21*o(w)+.08*r(3*w))});for(let c of[-1,1])for(let m=0;m<14;m++){let h=(m-6.5)/7,g=Math.sqrt(1-h*h);e.grid(16,1,(p,w)=>{let B=(2*w-1)*g,v=h+(p-.5)*.014,E=.218*(1-B*B-h*h),b=A.clone().addScaledVector(a,f*.7071*(B+v)).addScaledVector(s,f*.7071*(B-v)*c);b.y-=E,e.point(b,c===1?12098153:8874570,.94-.9*E)})}}function pv(e,t,n,o){let{sin:r,cos:a}=Math,s=t.yaw+.27,l=t.f+.012,d=t.r-.095,u=n(l,d),f=(p,w,B)=>{let v=p*a(s)-B*r(s),E=p*r(s)+B*a(s);return xe(l+v,u+w+v*Math.tan(t.tiltF)+E*Math.tan(t.tiltR),d+E)},A=0;function c(p,w,B,v,E,b,x,i=0){let y=[],I=[v,E,b],C=I.indexOf(Math.max(v,E,b)),S=x!==m&&++A;for(let T of[-.5,.5])for(let R of[-.5,.5])for(let L of[-.5,.5])y.push(f(p+T*v*a(i)-R*E*r(i),w+R*E*a(i)+T*v*r(i),B+L*b));for(let[T,R,L,M,Q]of[[0,1,2,3,.82],[4,6,5,7,1],[0,2,4,6,.86],[1,5,3,7,1.05],[2,3,6,7,1.19],[0,4,1,5,.64]])e.face(...[T,R,L,M].map(k=>{let D=e.point(y[k],x,Q),F=[k&4?.5:-.5,k&2?.5:-.5,k&1?.5:-.5].map((z,_)=>z*I[_]);return S&&(o[D]=[F[C]-20-A*.37%5,F[0]+F[1]+F[2]-F[C]+A*.119]),D}))}let m=13542229,h=9852985,g=14064221;c(0,.078,0,.302,.16,.51,7357482),c(0,.164,0,.296,.013,.494,5321250);for(let p of[-1,1]){for(let w=0;w<3;w++)c(.15*p,.038+w*.07,0,.022,.068,.52,[9918519,11627583,11100219][w]);c(.15*p,.217,0,.025,.012,.524,g),c(0,.114,.255*p,.3,.212,.023,h),c(0,.217,.255*p,.3,.014,.025,g),c(.191,.362,p*.249,.041,.298,.028,g,-.23),c(-.163,.105,p*.218,.008,.193,.027,5850170);for(let w of[.038,.165])e.tube(f(-.166,w,p*.218),f(-.172,w,p*.218),.006,.006,m,6);c(.145,.22,.175*p,.038,.025,.056,m)}c(.202,.362,0,.024,.3,.518,h,-.23),c(.221,.508,0,.052,.02,.52,g,-.23),c(-.17,.169,0,.018,.061,.052,m),c(-.182,.173,0,.012,.023,.031,7755321),c(-.012,.2,.018,.276,.058,.013,g);for(let[p,w,B]of[[-.05,-.15,6585974],[.064,-.077,11765842]])for(let[v,E,b,x]of[[.171,.012,.059,g],[.183,.068,.048,B],[.251,.01,.059,g],[.261,.002,.013,5714463]])e.tube(f(p,v,w),f(p,v+E,w),b,b,x,12);for(let p=0;p<3;p++){let w=p*.075-.075;e.tube(f(w,.199,.056),f(w,.199,.216),.006,.006,g,5),e.tube(f(w,.199,.081),f(w,.199,.135),.009,.031,16178867),e.tube(f(w,.199,.135),f(w,.199,.173),.031,.008,p===1?14719551:12273200)}}function gv(e,t,n,o){let{sin:r,cos:a}=Math,s=15785138,l=3693920,d=7619623,u=[[.09,0,l],[.117,.01,l],[.132,.036,s],[.139,.107,s],[.125,.172,s],[.096,.197,s],[.102,.201,l],[.101,.21,l],[.09,.216,s],[.062,.23,s],[0,.235,s]];e.grid(u.length-1,28,(f,A,c,m)=>{let[h,g,p]=u[m],w=-f*Mt;e.point(xe(t+h*a(w),n+g,o+h*r(w)),p,.91+.16*a(w)+.07*r(2*w))}),e.tube(xe(t,n+.228,o),xe(t,n+.256,o),.015,.019,d),e.blob(t,n+.261,o,.035,.015,.035,d),e.grid(12,12,(f,A)=>{let c=f*Mt,m=.052-.032*A+.006*A**12;e.point(xe(t-.091-.144*A+.69*m*r(c),n+.073+.13*A-.021*r(Mt*A)+.73*m*r(c),o+m*a(c)),A>.95?l:s,.92+.14*r(c))}),e.tube(xe(t-.235,n+.203,o),xe(t-.237,n+.205,o),.019,.019,3944484),e.grid(28,8,(f,A)=>{let c=Math.PI*A,m=Mt*f,h=A>.33&&A<.67,g=h?.017:.006;e.point(xe(t+a(m)*g,n+.15+(.209+g*r(m))*r(c),o+(.132+g*r(m))*a(c)),h?d:l,.91+.22*r(m))})}var yo={log:{len:1.44,r:.24,axisUp:.27,sink:.05},creel:{w:.5,d:.47},kit:{w:.62,d:.8},net:{hoop:.52,handle:.95,handleR:.014,rests:.62},rod:{len:2.6,butt:.12,rest:.62,hang:.32}},mn={creel:{f:-.05,r:-(yo.log.len/2+.4),yaw:.5},kit:{f:-1.05,r:-1.05,yaw:-.55}},C0=(e,t,n)=>Math.max(t,Math.min(n,e));function fd(e,t,n,o,r,a,s=.09){let l=Math.cos(o),d=Math.sin(o),u=[];for(let[g,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let w=g*a/2,B=p*r/2;u.push({lf:w,lr:B,g:e(t+w*l-B*d,n+w*d+B*l)})}let f=(u[1].g+u[2].g-(u[0].g+u[3].g))/(2*a),A=(u[2].g+u[3].g-(u[0].g+u[1].g))/(2*r),c=C0(Math.atan(f),-s,s),m=C0(Math.atan(A),-s,s),h=-1/0;for(let g of u)h=Math.max(h,g.g-(g.lf*Math.tan(c)+g.lr*Math.tan(m)));return{f:t,r:n,y:h,yaw:o,tiltF:c,tiltR:m}}function Ad(e,t=.02){let n=yo.log,o={},r=(A,c)=>{let m=-1/0;for(let h=0;h<=8;h++){let g=A+(c-A)*h/8;m=Math.max(m,e(0,g))}return m},a=r(-n.len/2,0),s=r(0,n.len/2),l=a+n.axisUp-n.sink,d=s+n.axisUp-n.sink,u=Math.atan2(d-l,n.len/2),f=(l+d)/2;o.log={f:0,r:0,y:f-n.axisUp,pitch:u,axisY:f},o.seat={f:0,r:0,y:f+n.r},o.creel=fd(e,mn.creel.f,mn.creel.r,mn.creel.yaw,yo.creel.w,yo.creel.d),o.kit=fd(e,mn.kit.f,mn.kit.r,mn.kit.yaw,yo.kit.w,yo.kit.d);{let A=yo.net,c=-(n.len/2-A.hoop/2+.13),m=n.r+A.handleR,h=A.rests,g=Math.hypot(h,m),p=h,w=e(-p,c),B=f-w;for(let x=0;x<6;x++)p=Math.sqrt(Math.max(.01,g*g-B*B)),w=e(-p,c),B=f-w;let v=Math.atan2(B,p),E=Math.asin(C0(m/g,-1,1)),b=v+E;o.net={butt:{f:-p,r:c,y:w},up:b,toward:1,hoop:A.hoop,handle:A.handle,reach:h,contact:{f:-p+h*Math.cos(b),y:w+h*Math.sin(b)}}}{let A=yo.rod,c=.62,m={f:.35,r:c},h={f:1.4,r:c+.28},g=e(m.f,m.r),p=e(h.f,h.r),w={f:m.f-.05,r:m.r-.01,y:g+A.butt},B={f:h.f,r:h.r,y:p+A.rest},v=Math.hypot(B.f-w.f,B.r-w.r),E=B.y-w.y,b=Math.atan2(E,v),x=Math.atan2(B.r-w.r,B.f-w.f),i=Math.hypot(v,E)/A.len,y=C=>{let S=C*A.len,T=Math.max(0,C-i),R=.06*T*T/(1-i)**2;return{f:w.f+Math.cos(b)*Math.cos(x)*S,r:w.r+Math.cos(b)*Math.sin(x)*S,y:w.y+Math.sin(b)*S-R}};o.rod={butt:w,pitch:b,az:x,atRest:i,len:A.len,at:y,tip:y(1)},o.rests=[m,h].map((C,S)=>{let T=Math.hypot(C.f-w.f,C.r-w.r)/Math.cos(b)/A.len,R=y(T),L=S?p:g;return{f:R.f,r:R.r,g:L,u:T,h:R.y-L-(S?.0105:.0155)}});let I=o.rod.tip;o.float={f:I.f,r:I.r,y:I.y-A.hang},o.line={pts:[I,{f:I.f,r:I.r,y:o.float.y+.14}]}}return o}var{sin:St,cos:po,PI:zo,min:Zs,max:fa,abs:ei}=Math,sn=zo*2,Hn=(e,t,n)=>new j(e,t,n),$s=(e,t,n)=>e+(t-e)*n,la=(e,t,n)=>{let o=Zs(1,fa(0,(n-e)/(t-e)));return o*o*(3-2*o)},ud=0,dd=1,Cc=3,S0=4,vv=5,hd=6,M0=7,Tr=yo.log.len/2,xv=yo.log.r,yv=e=>-Tr+.03+.014*St(2*e+.6)+.008*St(5*e+2),wv=e=>Tr-.026+.01*St(4*e)+.006*St(9*e+1);function md(e,t){let n=fa(0,po(t)),o=fa(0,-po(t)),r=fa(0,e),a=la(2.35,2.05,ei(t))*la(-.2,-.12,e)*la(.62,.56,e),s=1-.75*a,l=fa(la(-.012,.012,yv(t)-e),la(-.012,.012,e-wv(t)));return xv+.01*r+.08*r*r+.014*n*la(-.45,-.1,e)+.024*o*o-.01*l-.009*a*la(.35,.9,ei(t))+s*(.005*St(3*t+1.3+e*2.1)+.003*St(5*t-e*3.4)+(1-l)*.005*St(t*23+2.2*St(e*7+t*2))*(.4+.6*St(e*11+t*5)**2))}var R0={r:.24,rim:.375,lid:.05,stakes:28,rows:29},kr=e=>{let t=e/R0.rim;return $s(.176,.214,t)+.064*St(zo*Zs(1,t**.8))**.9-.006};function Ev(e){let t=ji(),n=e.log.pitch,o=Hn(0,St(n),po(n)),r=Hn(0,po(n),-St(n)),a=Hn(0,e.log.axisY,0),s=(v,E,b)=>{let x=a.clone().addScaledVector(o,v).addScaledVector(r,b*po(E));return x.x+=b*St(E),[x.x,x.y,x.z]},l=e.creel,d=Hn(po(l.yaw),Math.tan(l.tiltF),St(l.yaw)).normalize(),u=Hn(-St(l.yaw),Math.tan(l.tiltR),po(l.yaw)).normalize(),f=u.clone().cross(d).normalize(),A=d.clone().cross(f).normalize(),c=A.clone().cross(f),m=(v,E,b)=>{let x=Hn(l.f,l.y,l.r).addScaledVector(A,E*po(v)).addScaledVector(f,b).addScaledVector(c,E*St(v));return[x.x,x.y,x.z]},h=Math.atan2(-c.x*.85-c.z*-.3,-A.x*.85-A.z*-.3),g=v=>{let E=(S,T,R)=>{let L=t.count;return t.net(S,T,R),L};t.id=0,E(v?40:8,v?68:16,(S,T)=>{let R=$s(-Tr,Tr,T),L=S*sn-zo;t.put(s(R,L,md(R,L)),R,L,ud)});for(let S of[-1,1])t.id=S<0?0:1,t.net(v?3:1,v?48:16,(T,R)=>{let L=T*sn*-S-zo,M=md(S*Tr,L)*R;t.put(s(S*(Tr+.0012*(1-R)*St(L*3)),L,M),M*St(L),M*po(L),dd)});{let S=[-.34,2.36,.19],T=Hn(...s(-.42,2.36,.6)).sub(Hn(...s(...S))).normalize(),R=s(...S),L=v?16:6;t.id=2,t.turned(R,[T.x,T.y,T.z],[[0,.06],[.045,.05],[.07,.041],[.11,.037],[.15,.036]],ud,L,M=>1+.05*St(3*M+1)),t.id=3,t.turned(R,[T.x,T.y,T.z],[[.15,.036],[.1515,.018],[.151,2e-4]],dd+.5,L)}let{rim:i,stakes:y,rows:I}=R0;t.id=0,t.net(v?6:3,v?28:12,(S,T)=>{let R=$s(.004,i,T);t.put(m(-S*sn,kr(R)-.0085,R),S,T,v?vv:Cc+.5)});let C=S=>i+.01+R0.lid*(1-(S/.222)**2);if(!v)t.net(3,12,(S,T)=>{let R=.226*(1-T);t.put(m(-S*sn,R,C(R)),S,T,Cc+.5)});else{let S=(i-.016)/I,T=2,R=2,L=(k,D,F,z,_,H)=>{t.id=k,t.net(T,z,(G,N)=>{let P=G*sn,O=po(zo*(y*G+k)),K=(N-.5)*zo,[U,q,W,V]=F,oe=H*O;t.put(m(-P,U(q)+(W?oe+.0052*po(K):_*St(K)*.5),q+(W?St(K)*_*.56:0)+(W?0:oe+.005*po(K))),G*U(q)*sn,N,Cc+.49*(.5+.5*O))})};for(let k=0;k<I;k++)L(k,0,[kr,.01+S*(k+.5),1,0],y*R,S,.0042);for(let k=0;k<y;k++){let D=-k/y*sn;t.id=k,t.cord(Array.from({length:6},(F,z)=>{let _=.004+(i-.004)*z/5;return m(D,kr(_),_)}),.004,S0,4)}for(let[k,D,F,z]of[[kr(i)-.001,i+.001,.0068,15],[.224,i+.014,.0056,14]])for(let _=0;_<3;_++)t.id=40+_,t.cord(Array.from({length:73},(H,G)=>{let N=G/72*sn,P=N*z+_*sn/3;return m(-N,k+F*.72*po(P),D+F*.72*St(P))}),F*.78,S0,3);for(let k=0;k<12;k++){let D=.216-k*.0172;t.id=60+k,t.net(2,y*R,(F,z)=>{let _=F*sn,H=po(zo*(y*F+k)),G=(z-.5)*zo,N=fa(.002,D+St(G)*.0098);t.put(m(-_,N,C(D)+.0034*H*Zs(1,D/.06)+.0046*po(G)+(D-N)*.3),F*D*sn,z,Cc+.49*(.5+.5*H))})}for(let k=0;k<2;k++)t.id=80+k,t.cord(Array.from({length:33},(D,F)=>{let z=F/32,_=.01+.056*St(zo*z)**.62,H=(z-.5)*.17,G=z*26+k*zo,N=h+zo/2,P=.0052*po(G),O=C(ei(H))-.008+_+.0052*St(G);return m(N+Math.atan2(P,H),Math.hypot(H,P),O)}),.0052,S0,5);let M=(k,D,F,z)=>{t.id=z;let _=k.length-1,H=0,G=k.map(N=>Hn(...N));t.net(_,5,(N,P,O,K)=>{let U=G[Zs(_,K+1)].clone().sub(G[fa(0,K-1)]).normalize(),q=Hn(l.f,l.y+.2,l.r),W=G[K].clone().sub(q);W.addScaledVector(U,-W.dot(U)).normalize();let V=U.clone().cross(W);!O&&K&&(H+=G[K].distanceTo(G[K-1]));let[oe,te]=[[-1,-.0014],[-1,.0012],[-.55,.0022],[.55,.0022],[1,.0012],[1,-.0014]][O],ae=G[K].clone().addScaledVector(V,oe*D).addScaledVector(W,te);t.put([ae.x,ae.y,ae.z],H,oe,F)})},Q=[];for(let k=0;k<=26;k++){let D=$s(-.222,.222,k/26);Q.push(m(D<0?h+zo:h,ei(D),C(ei(D))+.0105))}for(let k of[-.017,0,.02,.045,.073,.099,.121]){let D=i-k;Q.push(m(h,kr(Zs(D,i))+(k<.005?.015:.0118)+(k>.11?.003:0),D))}M(Q,.0135,hd,0);{let k=i-.063,D=kr(k)+.015,F=.0205/D,z=[[-F,-.0125],[F,-.0125],[F,.0125],[-F,.0125],[-F,-.0125]];t.id=0,t.cord(z.map(([_,H])=>m(h+_,D,k+H)),.0021,M0,6),t.cord([[-F*.1,.0125],[0,0],[F*.05,-.014]].map(([_,H])=>m(h+_,D+.0022,k+H)),.0014,M0,5)}M(Array.from({length:41},(k,D)=>{let F=D/40,z=h+$s(-1.62,1.5,F),_=i-.017-.225*St(zo*F)**.75-.018*F;return m(z,kr(_)+.011+.006*St(zo*F),_)}),.0125,hd,1);for(let[k,D]of[[h-1.62,i-.017],[h+1.5,i-.035]])t.id=1,t.cord(Array.from({length:17},(F,z)=>{let _=z/16*sn;return m(k+po(_)*.0165/.22,kr(D)+.0125,D+St(_)*.0165)}),.0023,M0,6)}};g(!0);let p=t.index.length;g(!1);let w=t.mesh("","",null,"","").geometry,B=w.index.array;return{geometry:w,near:new Fe(B.slice(0,p),1),far:new Fe(B.slice(p),1)}}function pd(e,t,n){let{geometry:o,near:r,far:a}=Ev(t),s=new lt({side:nt,fog:!0});o.setIndex(r),s.name="log-and-creel",n(s);let l=s.onBeforeCompile,d=s.customProgramCacheKey.bind(s);s.onBeforeCompile=(f,A)=>{l.call(s,f,A),f.vertexShader=`attribute vec3 made; attribute float own; varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCamp = vec4(made, own); vCampAt = position; vCampN = normal;`),f.fragmentShader=`varying vec4 vCamp; varying vec3 vCampAt, vCampN;
`+bv+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb = campWood(vCampAt, normalize(vCampN + vec3(0., .0001, 0.)), vCamp);`)},s.customProgramCacheKey=()=>d()+"|log-and-creel";let u=new Be(o,s);return u.name="The log and the creel",u.position.set(e.x,0,e.z),u.castShadow=!0,u.receiveShadow=!1,u.userData.lod={near:r,far:a,on:"near"},u}var bv=`
float cwHash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float cwNoise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3. - 2. * u); return mix(mix(cwHash(i), cwHash(i + vec2(1., 0.)), u.x), mix(cwHash(i + vec2(0., 1.)), cwHash(i + 1.), u.x), u.y); }

float cwBark(vec2 q) { return .64 * cwNoise(q * vec2(2.3, 25.)) + .36 * cwNoise(q * vec2(5.2, 49.) + 11.); }
vec3 campWood(vec3 p, vec3 n, vec4 m) {
  float kind = floor(m.z + .001), part = m.z - kind, id = floor(m.w + .5), px = max(length(fwidth(p)), .00005), near = 1. - smoothstep(.0022, .0100, px); vec3 c;
  if (kind < .5) {
    float x = m.x, a = m.y, stub = step(1.5, id); if (stub > .5) { x = m.y + 3.; a = m.x * 1.2; } vec2 q = vec2(x, a * .245); float ragged = .030 * (cwNoise(q * vec2(26., 60.)) - .5);
    float to = -${(Tr-.03).toFixed(3)} + .014 * sin(2. * a + .6) + .008 * sin(5. * a + 2.), from_ = ${(Tr-.026).toFixed(3)} + .010 * sin(4. * a) + .006 * sin(9. * a + 1.), edge = max(to - x, x - from_) + ragged * .35; if (stub > .5) edge = -.2;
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
`;var Bv=e=>.8*Math.min(1,5/Math.max(e,.1)),Qt={x:42.45,z:-12.6},Nn={x0:Qt.x-4.5,x1:Qt.x+9.5,z0:Qt.z-12,z1:Qt.z+12},gd=yo.log.len/2,pn={f:.42,r:.32,w:.28},Q0={f:2.6,r:.15,w:.45},ti=e=>`vec2(${e.f.toFixed(3)}, ${e.r.toFixed(3)})`,Iv=`
float stationSeg(vec2 q, vec2 a, vec2 b) { vec2 ab = b - a; return length(q - a - ab * clamp(dot(q - a, ab) / dot(ab, ab), 0.0, 1.0)); }
vec4 stationDist(vec2 p) {
  vec2 q = p - vec2(${Qt.x.toFixed(3)}, ${Qt.z.toFixed(3)});



  if (dot(q,q) > 100.0) return vec4(1.0);
  float dLog = stationSeg(q, vec2(0.0, ${(-gd).toFixed(3)}), vec2(0.0, ${gd.toFixed(3)})) - ${(yo.log.r+.04).toFixed(3)};
  float dCreel = length(q - ${ti(mn.creel)}), dKit = length(q - ${ti(mn.kit)});
  float dPath = stationSeg(q, vec2(${pn.f}, 0.0), vec2(${Q0.f}, ${Q0.r})) - ${Q0.w};
  vec2 rug = abs(q - ${ti(an)}) - vec2(${an.halfF}, ${an.halfR});
  float dRug = max(rug.x,rug.y) - .05;
  float dWalk = stationSeg(q, vec2(-2.55,.32), vec2(-.08,.58)) - .24;
  float dCamp = min(min(dLog - 0.75, dPath), min(dCreel - 0.6, dKit - 0.8));
  dCamp = min(dCamp, min(dRug-.23, dWalk));
  return vec4(dLog, stationSeg(q, vec2(${pn.f}, ${-pn.r}), vec2(${pn.f}, ${pn.r})) - ${pn.w},
              min(dRug,min(dCreel - ${(yo.creel.w/2+.02).toFixed(3)}, dKit - ${(yo.kit.d/2+.02).toFixed(3)})), dCamp);
}
float stationTakes(vec2 p, float j) { vec4 d = stationDist(p); return (d.x < 0.0 || d.z < 0.0 || d.y < 0.2 * (j - 0.75)) ? 1.0 : 0.0; }
float stationTakesFlower(vec2 p, float j) { vec4 d = stationDist(p); return (stationTakes(p, j) > 0.5 || d.w < 0.35 * j) ? 1.0 : 0.0; }
float stationTread(vec2 p, float j) { vec4 d = stationDist(p); return mix(0.26 + 0.20 * j, 1.0, smoothstep(-0.1, 0.5, d.w + 0.2 * (j - 0.5))); }
`,k0=(e,t,n,o,r,a)=>{let s=r-n,l=a-o,d=Math.max(0,Math.min(1,((e-n)*s+(t-o)*l)/(s*s+l*l)));return Math.hypot(e-n-s*d,t-o-l*d)};function Cv(e,t){let n=k0(e,t,pn.f,-pn.r,pn.f,pn.r)-pn.w,o=k0(e,t,-.21,.55,2.3,-.09)-.18,r=k0(e,t,-2.8,.25,-.23,.63)-.12;return .65*(1-Math.max(0,Math.min(1,(Math.min(n,o,r)+.08)/.5)))}var Sv="if (r1 > keep) transformed.xyz = vec3(0.0, -1.0e4, 0.0);",vd="float seed=fract(sin(dot(rootXZ,vec2(12.9898,78.233)))*43758.5453);",xd="// STATION_ROOT_SCALE";function yd({scene:e,light:t,water:n=.02,time:o={value:0}}){let r=(E,b,x)=>new j(Qt.x+E,b,Qt.z+x),a=[],l=Math.ceil((Nn.x1-Nn.x0)/.5),d=Math.ceil((Nn.z1-Nn.z0)/.5),u=Array.from({length:l*d},()=>[]),f=(E,b)=>[Math.floor((E-Nn.x0)/.5),Math.floor((b-Nn.z0)/.5)];function A(E){let b=E.geometry.attributes.position,x=E.geometry.index;if(!b)return;E.updateWorldMatrix(!0,!1);let i=[new j,new j,new j],y=x?x.count:b.count;for(let I=0;I<y;I+=3){for(let F=0;F<3;F++)i[F].fromBufferAttribute(b,x?x.getX(I+F):I+F).applyMatrix4(E.matrixWorld);let C=Math.min(i[0].x,i[1].x,i[2].x),S=Math.max(i[0].x,i[1].x,i[2].x),T=Math.min(i[0].z,i[1].z,i[2].z),R=Math.max(i[0].z,i[1].z,i[2].z);if(S<Nn.x0||C>Nn.x1||R<Nn.z0||T>Nn.z1)continue;let L=a.length;a.push(i.map(F=>[F.x,F.y,F.z]));let[M,Q]=f(C,T),[k,D]=f(S,R);for(let F=Math.max(0,M);F<=Math.min(l-1,k);F++)for(let z=Math.max(0,Q);z<=Math.min(d-1,D);z++)u[z*l+F].push(L)}}function c(E,b,x=!1){let[i,y]=f(E,b);if(i<0||y<0||i>=l||y>=d)return x?n:null;let I=-1/0,C=1/0,S=n;for(let T of u[y*l+i]){let[R,L,M]=a[T],Q=(L[2]-M[2])*(R[0]-M[0])+(M[0]-L[0])*(R[2]-M[2]);if(Math.abs(Q)>1e-12){let k=((L[2]-M[2])*(E-M[0])+(M[0]-L[0])*(b-M[2]))/Q,D=((M[2]-R[2])*(E-M[0])+(R[0]-M[0])*(b-M[2]))/Q,F=1-k-D;k>=-1e-6&&D>=-1e-6&&F>=-1e-6&&(I=Math.max(I,k*R[1]+D*L[1]+F*M[1]))}if(x)for(let k of a[T]){let D=(k[0]-E)**2+(k[2]-b)**2;D<C&&(C=D,S=k[1])}}return I>-1/0?I:x?S:null}let m=(E,b)=>c(E,b,!0),h=(E,b=16777215)=>{let x=new lt({map:E,color:b,side:nt,fog:!0});return t(x),x},g=(E,b)=>{let x=[],i=[],y=[],I=[],C=new j,S=new Ir;for(let M of b)M.updateMatrixWorld(!0),M.traverse(Q=>{if(!Q.isMesh)return;let{position:k,normal:D,color:F}=Q.geometry.attributes,z=x.length/3,_=Q.material.color;S.getNormalMatrix(Q.matrixWorld);for(let H=0;H<k.count;H++)x.push(...C.fromBufferAttribute(k,H).applyMatrix4(Q.matrixWorld)),i.push(...C.fromBufferAttribute(D,H).applyMatrix3(S).normalize()),y.push(_.r*(F?F.getX(H):1),_.g*(F?F.getY(H):1),_.b*(F?F.getZ(H):1));for(let H of Q.geometry.index.array)I.push(z+H);Q.geometry.dispose()});let T=new ot;T.setIndex(I),T.setAttribute("position",new Te(x,3)),T.setAttribute("normal",new Te(i,3)),T.setAttribute("color",new Te(y,3));let R=h(null);R.vertexColors=!0;let L=new Be(T,R);return L.name=E,L},p=new Ut;p.name="fishing_station";async function w(){if(!a.length)return console.warn("station: no turf sampled round the seat"),null;let E=Ad((z,_)=>m(Qt.x+z,Qt.z+_),n);p.add(v.seat=pd(Qt,E,t));let b=h1({material:z=>new lt({...z,fog:!0}),light:t});b.draw((z,_)=>{let H=E.rod.at(z);return _.set(Qt.x+H.f,H.y,Qt.z+H.r)});let x=new Ut,i=new lt({color:7230779}),y=E.rod.az,I=new j(-Math.sin(y),0,Math.cos(y));for(let z of E.rests){let _=r(z.f,z.g+z.h,z.r),H=new Be(new $t(.011,.014,z.h+.1,6),i);H.position.copy(_).add(new j(0,-(z.h+.1)/2,0)),x.add(H);for(let G of[-1,1]){let N=new j(0,1,0).addScaledVector(I,G*.75).normalize(),P=new Be(new $t(.006,.009,.07,5),i);P.position.copy(_).addScaledVector(N,.035),P.quaternion.setFromUnitVectors(new j(0,1,0),N),x.add(P)}}let C=new VA(new ot().setFromPoints(E.line.pts.map(z=>r(z.f,z.y,z.r))),new qA({color:15920868,transparent:!0,opacity:.8,fog:!0})),S=r(E.line.pts[0].f,E.line.pts[0].y,E.line.pts[0].r),T=new j;C.onBeforeRender=(z,_,H)=>{C.material.opacity=Bv(T.setFromMatrixPosition(H.matrixWorld).distanceTo(S))};let R=new Be(d1(12),new lt({color:16777215})),L=E.line.pts[1];R.scale.setScalar(n0),R.position.copy(r(L.f,L.y-u1*n0,L.r));let M=b.group.children[0];b.group.remove(M);let Q=g("rod_fittings",[b.group,R]),k=g("rod_rests",[x]);for(let z of[M,Q,k])z.castShadow=!0;M.frustumCulled=!0,p.add(M,Q,k,C),v.resting=[M,Q,C];let D=[],F=[];for(let z of a){let _=z.map(H=>Cv(H[0]-Qt.x,H[2]-Qt.z));if(!(Math.max(..._)<.01&&!z.some(H=>Math.abs(H[0]-Qt.x)<2.2&&Math.abs(H[2]-Qt.z)<2.1)))for(let H=0;H<3;H++)D.push(z[H][0],z[H][1]+.012,z[H][2]),F.push(_[H])}if(D.length){let z=new ot;z.setAttribute("position",new Te(D,3)),z.setAttribute("aWorn",new Te(F,1)),z.computeVertexNormals();let _=new lt({color:13162854,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!0});t(_);let H=_.onBeforeCompile,G=_.customProgramCacheKey.bind(_);_.onBeforeCompile=(P,O)=>{H.call(_,P,O),P.vertexShader=`attribute float aWorn; varying float vWorn; varying vec2 vWornXZ;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWorn = aWorn; vWornXZ = position.xz;`),P.fragmentShader=`varying float vWorn; varying vec2 vWornXZ;
float wornN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5), c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + 1.0, vec2(127.1, 311.7))) * 43758.5); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
`+P.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            float wn = 0.6 * wornN(vWornXZ * 7.0) + 0.4 * wornN(vWornXZ * 19.0);
            vec2 q = vWornXZ - vec2(${Qt.x},${Qt.z});
            float fringe = 1.-smoothstep(1.14,2.04,length(q*vec2(.84,1.08))+.36*(wn-.5));
            float tread = smoothstep(0.,.52,vWorn-.55*(wn-.5));
            diffuseColor.a *= max(.39*fringe,.49*tread);
            diffuseColor.rgb *= mix(vec3(.65,1.,1.16),vec3(1.1,1.04,.84),tread);
            diffuseColor.rgb *= 0.9 + 0.2 * wn;

            float timber = length(vec2(q.x,max(0.,abs(q.y)-.59)));
            vec2 matEdge = max(abs(q-${ti(an)}) - vec2(${an.halfF},${an.halfR}),0.);
            float contact = max(1.-smoothstep(.08,.37,timber),1.-smoothstep(.16,.36,length(q-${ti(mn.creel)})));
            contact = max(contact,.62*(1.-smoothstep(0.,.096,length(matEdge))));
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.121,.211,.052),contact);
            diffuseColor.a = max(diffuseColor.a,.65*contact);`)},_.customProgramCacheKey=()=>G()+"|worn";let N=new Be(z,_);N.renderOrder=1,p.add(N)}return v.picnic=ld(Qt,m,E,t),p.add(cd(Qt,m,n,t,o),v.picnic),e.add(p),v.picnic.updateWorldMatrix(!0,!1),v.layout=E,console.info(`station: seat ${E.seat.y.toFixed(2)} m (${(E.seat.y-m(Qt.x,Qt.z)).toFixed(2)} over the turf), log pitched ${(E.log.pitch*57.3).toFixed(1)} deg, net at ${(E.net.up*57.3).toFixed(0)} deg, rod ${(E.rod.pitch*57.3).toFixed(0)} deg, ${a.length} turf triangles`),E}function B(E,b=()=>null){let x=0,i=(I,C)=>{if(!I||I.userData.station)return;I.userData.station=!0;let S=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(R,L)=>{S.call(I,R,L);for(let[M,Q]of C){if(!R.vertexShader.includes(M)){console.warn("station: meadow anchor missing in",I.name||I.type,M);continue}R.vertexShader=R.vertexShader.replace(M,M+Q)}R.vertexShader=Iv+R.vertexShader,C[0][0]===xd&&R.fragmentShader?.includes("vEntryRest")&&(R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 bankOffset = vEntryRest - vec2(${Qt.x}, ${Qt.z});
            float bankLight = 1.-smoothstep(1.6,5.6,dot(bankOffset,bankOffset));
            outgoingLight += vec3(.117,.166,.027)*bankLight*(1.-smoothstep(.06,.42,outgoingLight.g));
            #include <opaque_fragment>`))},I.customProgramCacheKey=()=>T()+"|station",I.needsUpdate=!0,x++},y=" if (stationTakesFlower(rootXZ, fract(seed * 3.7)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);";return E.traverse(I=>{if(!I.isMesh)return;let C=I.material?.name||"";if(/blade/i.test(C))for(let S of[I.material,b(I.material)])i(S,[[xd,`
#ifdef HAS_PHASE
 transformed *= stationTread(_root3.xz, fract(_phase * 13.7));
#else
 transformed *= stationTread(_root3.xz, 0.5);
#endif
`],[Sv," if (stationTakes(_root, fract(r1 * 7.31)) > 0.5) transformed.xyz = vec3(0.0, -1.0e4, 0.0);"]]);/petal/i.test(C)&&(i(I.material,[[vd,y]]),i(I.customDepthMaterial,[[vd,y]]))}),x}let v={sampleGround:A,build:w,clearMeadow:B,ground:m,turfAt:c,group:p,layout:null,resting:[],SEAT:Qt,footprint:{...Qt,rug:an,creel:mn.creel}};return v}var wd=`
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
`;var{sin:Ed,cos:T0,tan:Mv,abs:Rv,min:Sc,max:Qv}=Math,Pt=(e,t,n)=>new j(e,t,n),fs=.3176,Mc=[[.0149,.0735],[.1634,.0662],[.3711,.1197]].map(([e,t])=>({y:-.1575,z:e,w:t,t:.0605,l:1.0776})),bd=[{y:.673,z:-.39,w:.1425,t:.04},{y:.362,z:-.289,w:.1375,t:.039},{y:.106,z:-.208,w:.098,t:.0375}].map((e,t)=>({...e,l:1.063-.004*t})),sr={x:.8797,w:.065,t:.0665,z0:-.237,y:[-.296,.8125]},Dr={x:.858,w:.051,y:-.2602,t:.0423,z:[-.15,.47]},Zt={x:.8925,w:.057,t:.0605,top:-.226,foot:-.839,z:[[-.0075,-.373],[.313,.373]],from:-.3},ir={x:.8945,w:.0355,y:-.6145,t:.0585,z:[-.135,.44]},kv=90,Tv=Sr;function Bd(e=Pt(1,1,1),t=!1,n=()=>Zt.foot){let{piece:o,bolt:r,mesh:a}=Wa(e,t,kv),s=Pt(1,0,0),l=Pt(0,T0(fs),-Ed(fs));Mc.forEach((A,c)=>o(1+c,Pt(-A.l+.004*c,A.y,A.z),Pt(A.l-.003*c,A.y,A.z),Pt(0,0,1),A.w,A.t,{r:.014,rows:26,dark:(m,h,g,p)=>{let w=p>.3?c<2:p<-.3?c>0:!1,B=(h+A.t)/(2*A.t);return(w?1-.72*Sc(1,B*1.8):1)*(h>0?.72:1)}})),bd.forEach((A,c)=>o(4+c,Pt(-A.l,A.y,A.z),Pt(A.l,A.y,A.z),l,A.w,A.t,{r:.014,rows:c?26:46,dark:(m,h,g,p)=>p<-.3&&c<2?.62:p>.3&&c>0?.8:1}));for(let A of[-1,1]){let c=Mv(fs),m=h=>Pt(A*sr.x,h,sr.z0-c*1.013*h);o(A>0?7:8,m(sr.y[0]),m(sr.y[1]),s,sr.w,sr.t,{rows:14,r:.013,dark:(h,g,p,w,B)=>((sr.y[0]+sr.y[1])/2+p*T0(fs)<-.1?.72:1)*(B<-.3||B>.3?1:.94)}),o(A>0?9:10,Pt(A*Dr.x,Dr.y,Dr.z[0]),Pt(A*Dr.x,Dr.y,Dr.z[1]),s,Dr.w,Dr.t,{rows:8,dark:()=>.62}),Zt.z.forEach(([h,g],p)=>{let w=b=>Pt(A*Zt.x,b,h+g*(Zt.from-b)),B=()=>{let b=Zt.foot;for(let x=0;x<4;x++)b=Qv(Zt.foot-.6,Sc(Zt.foot,n(A*Zt.x,h+g*(Zt.from-b))-.05));return b},v=B(),E=w(Zt.top).distanceTo(w(v))/2;o(11+p*2+(A>0?0:1),w(Zt.top),w(v),s,Zt.w,Zt.t,{rows:8,r:.013,dark:(b,x,i)=>.66+.34*Sc(1,(i+E)/.1)})}),o(A>0?15:16,Pt(A*ir.x,ir.y,ir.z[0]),Pt(A*ir.x,ir.y,ir.z[1]),s,ir.w,ir.t,{rows:7,r:.01,caps:[0,0],dark:(h,g,p)=>.7+.3*Sc(1,(.2875-Rv(p)-.055)/.05)})}let d=0,u=Pt(0,Ed(fs),T0(fs));for(let A of[-1,1]){for(let[c,m]of[[0,[0]],[1,[0]],[2,[-.048,.046]]])for(let h of m)r(Pt(A*(.872+.006*Tv(d)),Mc[c].y+Mc[c].t-4e-4,Mc[c].z+h),Pt(0,1,0),d++);bd.forEach((c,m)=>{for(let h of m<2?[-.055,.055]:[0])r(Pt(A*sr.x,c.y,c.z).addScaledVector(l,h).addScaledVector(u,c.t-4e-4),u,d++)});for(let c of[-.288])for(let[m,h]of Zt.z)r(Pt(A*(Zt.x+Zt.w-4e-4),c,m+h*(Zt.from-c)),Pt(A,0,0),d++);for(let c of[-.119,.426])r(Pt(A*(Zt.x+Zt.w-4e-4),ir.y,c),Pt(A,0,0),d++)}let f=a();return f.computeBoundingSphere(),f.boundingBox=new dt(Pt(-1.081,-.841,-.567),Pt(1.08,.839,.564)).applyMatrix4(new et().makeScale(1/e.x,1/e.y,1/e.z)),f}var Id=Ua+`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"bench-oak-v480"}function Rc(e,t,n){let{x:o,z:r,plate:a,arm:s,hood:l,glass:d,cage:u,foot:f,end:A}=t;e.userData.lantern=t;let c=e.onBeforeCompile,m=e.customProgramCacheKey.bind(e),h="-lantern-v647-"+JSON.stringify(t),g=Math.tan(Math.PI/(n?6:8)).toFixed(7);e.customProgramCacheKey=()=>m()+h,e.onBeforeCompile=(p,w)=>{c(p,w),p.uniforms.uGardenBrush=mo(),p.vertexShader=`varying vec4 vLantern;
`+p.vertexShader.replace("#include <project_vertex>",`
      vLantern=vec4(0.);
      if(gl_VertexID>=${a} && gl_VertexID<${A}){
        float part=gl_VertexID<${s}?1.:gl_VertexID<${l}?2.:gl_VertexID<${d}?3.:
                   gl_VertexID<${u}?4.:gl_VertexID<${f}?5.:6.;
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
      #include <opaque_fragment>`)}}var Dv=[2.377,1.745,-8.098],zv=e=>e.toFixed(3),As=`
vec3 porchLight(vec3 p,vec3 n,float away){
  vec3 to=vec3(${Dv.map(zv).join(",")})-p; float r=length(to); if(r>3.2)return vec3(0.); to/=max(r,.05);
  float under=smoothstep(-.62,.10,to.y)*(1.-.45*smoothstep(.62,.98,to.y));
  float pool=(.35+.65*max(0.,dot(n,to)))/(1.+5.5*r*r)*(1.-smoothstep(1.4,3.2,r));
  return vec3(1.,.60,.235)*pool*under*(1.-smoothstep(34.,70.,away));
}
`;var{abs:Aa,sin:us,cos:Sd,pow:Md,max:oi}=Math;function Rd(e){let t=0;for(let n=0;n<e.count;n++){if(Aa(e.getY(n))>.002)continue;let o=e.getX(n),r=e.getZ(n),a=wt.x[o<0?0:1],s=wt.z[r<0?0:1];Aa(o-a)>.17||Aa(r-s)>.13||(e.setX(n,a+(o<0?.082:-.082)),e.setZ(n,s+(r<0?.082:-.082)),t++)}return t&&(e.needsUpdate=!0),t}function Qd(e,t,n){let s=[],l=[],d=[];function u(h,g,p,w,B){let v=h*e*.5,E=g*n*.5,b=Aa(v),x=Aa(E),i=.082,y=oi(0,b-e*.5+i),I=oi(0,x-n*.5+i),C=1-i/oi(i,Math.sqrt(y*y+I*I)),S=Math.exp(-10*(v-.034)*(v-.034)),T=Md(oi(0,g),6),R=(H,G)=>oi(0,1-Aa(v-H)/G),L=T*(.023*R(-.49,.094)+.012*R(-.254,.042)+.027*R(.49,.061)+.009*R(.394,.092)),M=.0029*us(17*v+7*E)+.002*us(4*v-22*E+.7),Q=Md(Aa(h),6),k=t*.5-w+M-.007*S-.003*T-L*B,D=.0023*Sd(32*v+3*E)+.003*us(12*v+7*E),F=v-h*(p+y*C)-h*Q*(.006+.008*Sd(14*E)+.002*us(19*E+k*74)),z=E-g*(p+I*C)-T*(.006+.01*S+D+L*B*.69);s.push(F,k,z);let _=(.94+.027*us(16*v+3*g)+.034*us(3*v-8*E)+S*.106)*(1-.27*L/.024)*(1+.092*B);return l.push(.52*_,.437*_,.32*_),s.length/3-1}for(let h=0;h<=16;h++)for(let g=0;g<=36;g++){let p=u(2*g/36-1,2*h/16-1,.034,0,0);!g||!h||(g===1&&h===1||g===36&&h===16?d.push(p-37-1,p-1,p,p-37-1,p,p-37):d.push(p-37-1,p-1,p-37,p-37,p-1,p))}let f=[];for(let h=0;h<36;h++)f.push(h);for(let h=0;h<16;h++)f.push(h*37+36);for(let h=36;h>0;h--)f.push(592+h);for(let h=16;h>0;h--)f.push(h*37);let A=f;for(let[h,g,p]of[[.012,.004,.42],[.003,.013,.94],[0,.029,.81],[-.003,.071,.17],[-.014,.153,0],[-.014,t,0]]){let w=f.map(B=>u(2*(B%37)/36-1,2*Math.floor(B/37)/16-1,h,g,p));for(let B=0;B<w.length;B++){let v=(B+1)%w.length;d.push(A[B],A[v],w[B],A[v],w[v],w[B])}A=w}let c=u(0,0,0,t,0);for(let h=0;h<A.length;h++)d.push(A[h],A[(h+1)%A.length],c);let m=new ot;return m.setAttribute("position",new Te(s,3)),m.setAttribute("color",new Te(l,3)),m.setIndex(d),m.computeVertexNormals(),m}function kd(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);e.map=null,e.vertexColors=!0,e.color.set(16777215),e.onBeforeCompile=o=>{t(o),o.uniforms.uGardenBrush=mo(),o.vertexShader=`varying vec3 vStone;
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
}`;function Qc(e,t,n,o,r,a=null,s=!1){let l=s&&e.userData?.lantern;e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uGardenSun:t,uGardenLive:r,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),s&&(d.uniforms.uTimber=tn(),d.vertexShader=`varying vec3 vPlank;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPlank=position;`),d.fragmentShader=`uniform mat4 modelMatrix;
`+As+on+Td+Lv+_v+`varying vec3 vPlank;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        if(vPlank.z< -7.766&&vPlank.z> -8.72&&abs(vPlank.x-1.466)<.951&&vPlank.y<.254){
          diffuseColor.rgb=stepOak(vPlank,diffuseColor.rgb);
        }else if(vPlank.z < -7.5 && vPlank.y>.26${l?" && vLantern.w<.5":""}){
          vec2 cut, along=rearGrain(vPlank,cut);
          #ifdef USE_MAP
          if(cut.x<.08&&!(abs(vPlank.x-1.466)<.75&&vPlank.y<2.40))diffuseColor.rgb=wornOak(diffuseColor.rgb,texture2D(map,vMapUv,3.1).rgb*diffuse,vMapUv,vPlank,vGardenNormal);
          else
          #endif
          diffuseColor.rgb=timberFinish(diffuseColor.rgb,along,cut.x)*cut.y;
        }`)),s&&(d.uniforms.uGardenBrush=mo()),a&&(d.uniforms.uSillFlowerDetail={value:a},d.vertexShader=`varying vec2 vSillUv; varying float vSillHeight;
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"garden-paint-v647-"+!!a+"-"+s,l&&Rc(e,l,!1)}var Fv=`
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
`;function Dd(e,t,n,o){let r=e.onBeforeCompile,a=e.customProgramCacheKey.bind(e);e.onBeforeCompile=s=>{r(s),e.isMeshDepthMaterial||z1(s),Object.assign(s.uniforms,{uSillField:t.uTex,uSillFieldMin:t.uMin,uSillFieldSize:t.uSize,uSillTime:n,uSillWorldToLocal:{value:o}}),s.vertexShader=Fv+s.vertexShader,s.vertexShader=s.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      float sillSlope=2.*sillFlex(position)/stemLength(position);
      if(position.z>1.076&&position.y<(position.x<0.?.611:.568))sillSlope*=-.5;
      objectNormal.y-=dot(objectNormal,sillBreeze(position))*sillSlope;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float sillWeight=sillFlex(position);
      transformed+=sillBreeze(position)*sillWeight*sillWeight;`)},e.customProgramCacheKey=()=>a()+"-sill-wind-v369g"}var Hv=["ground","patch","band","lawn","shallows","rows","grass","shade","shadow","soft","house","warp","tree"],Nv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookoff")||"").split(",").filter(Boolean):[]),Pv=new Set(typeof location<"u"?(new URLSearchParams(location.search).get("lookon")||"").split(",").filter(Boolean):[]),Gv=new Set(["tree"]),ao=new Set(Hv.filter(e=>!Nv.has(e)&&(!Gv.has(e)||Pv.has(e)))),zd=[...ao].map(e=>{let t="LOOK_"+e.toUpperCase();return`#ifndef ${t}
#define ${t}
#endif
`}).join("");var da=`
float hwHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float hwNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hwHash(i),hwHash(i+vec2(1.,0.)),f.x),mix(hwHash(i+vec2(0.,1.)),hwHash(i+vec2(1.)),f.x),f.y); }
float hwFbm(vec2 p){ return .55*hwNoise(p)+.30*hwNoise(p*2.07+vec2(7.1,3.3))+.15*hwNoise(p*4.13+vec2(1.7,9.2)); }


float hwNear(){
  float d=1./gl_FragCoord.w;
  return .104*(1.-smoothstep(60.,65.,d))+.77*(1.-smoothstep(9.,44.,d));
}
`,ua=16,gn={rect:{value:Array.from({length:ua},()=>new vt(0,0,-1,-1))},no:{value:new Float32Array(ua)},span:{value:Array.from({length:4},()=>new ke(0,0))},kind:{value:new Float32Array(ua)},n:0},ni=[];function _d(e,t=!1,n=-3.52,o=1.47){if(gn.n>=ua)return;let r=e.max.x-e.min.x,a=e.max.z-e.min.z,s={rect:null,wall:0,kind:t?1:0,no:gn.n++};a<r?(s.rect=[e.min.x,e.min.y,e.max.x,e.max.y],s.wall=e.min.z>n?0:1):(s.rect=[-e.max.z,e.min.y,-e.min.z,e.max.y],s.wall=e.min.x<o?2:3),ni.push(s),ni.sort((l,d)=>l.wall-d.wall||l.no-d.no),ni.forEach((l,d)=>{gn.rect.value[d].fromArray(l.rect),gn.kind.value[d]=l.kind,gn.no.value[d]=l.no}),gn.span.value.forEach((l,d)=>l.set(ni.filter(u=>u.wall<d).length,ni.filter(u=>u.wall<=d).length))}var Ld=`uniform vec4 uHwOpen[${ua}]; uniform vec2 uHwOpenSpan[4]; uniform float uHwOpenNo[${ua}], uHwOpenKind[${ua}];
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
}`;function Gd(e,t){let n=new ke(t.x[1]-t.x[0],t.side*(t.y[1]-t.y[0])),o=`
  if(vDoorEye.z*uDoorSize.y>0.)diffuseColor.rgb*=1.+3.4*porchLight(vec3(${t.x[0].toFixed(3)}+vMapUv.x*uDoorSize.x,${t.y[1].toFixed(3)}-vMapUv.y*abs(uDoorSize.y),-7.700),vec3(0.,0.,-1.),1./gl_FragCoord.w);`;e.onBeforeCompile=r=>{r.uniforms.uTimber=tn(),r.uniforms.uDoorSize={value:n},r.vertexShader=`varying vec3 vDoorEye;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 fromLeaf=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
      vDoorEye=vec3(dot(fromLeaf,normalize(modelMatrix[0].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[1].xyz)),
                    dot(fromLeaf,normalize(modelMatrix[2].xyz)));`),r.fragmentShader=`varying vec3 vDoorEye; uniform vec2 uDoorSize;
`+(t.side<0?As:"")+on+da+Ov+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Wv+(t.side<0?o:""))},e.customProgramCacheKey=()=>"door-light-v647-"+t.side}var Od=ao.has("house");function Wd(e,t,n,o,r,a,s=!1){let l=d=>new t.Color(...d.map(u=>u/255)).convertSRGBToLinear();e.onBeforeCompile=d=>{Object.assign(d.uniforms,{uChimneySun:n,uChimneyLive:a,uChimneyLit:{value:l(s?[103,106,98]:Od?[152,120,92]:[169,155,128])},uChimneyShade:{value:l(s?[43,47,43]:Od?[54,41,26]:[49,54,45])},uChimneyMedian:{value:l(s?[147,151,149]:[197,177,151])},uShMatrix:o.matrix,uShMap:o.map,uShSize:o.size,uShOn:o.on,uShLite:o.lite}),d.vertexShader=`uniform mat4 uShMatrix; varying vec4 vShCoord; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vec3 world=(modelMatrix*vec4(position,1.)).xyz;
   vChimneyLocal=position;
   vChimneyNormal=inverseTransformDirection(normalize(normalMatrix*normal),viewMatrix);
   vShCoord=uShMatrix*vec4(world+vChimneyNormal*.055,1.);`),d.fragmentShader=`uniform vec3 uChimneySun,uChimneyLit,uChimneyShade,uChimneyMedian; uniform float uChimneyLive; varying vec3 vChimneyNormal; varying vec3 vChimneyLocal;
`+da+r+d.fragmentShader.replace("#include <opaque_fragment>",`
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
`;var qo=.05,cr=800,ds=720,hs=-12,ri=-20,{smoothstep:qd}=Dt;function ai(e,t){return(t===2?.1:.16)*Math.sin(.38*e+t*2.1)+.05*Math.sin(e*1.05+.7)}function si(e,t){return t===1?.34+.07*Math.sin(e*.5+1):t===2?.68+.09*Math.sin(.45*e+2):.52+.1*Math.sin(.42*e+.4)}function Vd(e){let t=367,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,o=new Float32Array(cr*ds*2);function r(u,f,A,c,m){let h=(u-hs)/qo-.5,g=(f-ri)/qo-.5;for(let p=Math.max(0,Math.ceil(g-11));p<=Math.min(ds-1,g+11);p++)for(let w=Math.max(0,Math.ceil(h-11));w<=Math.min(cr-1,h+11);w++){let B=(w-h)*qo,v=(p-g)*qo,E=B*A+v*c,b=v*A-B*c,x=1-E*E*20-b*b*64,i=1-E*E*3.45-b*b*5.4,y=2*(p*cr+w);x>0&&(o[y]+=m*x*x),i>0&&(o[y+1]+=m*i*i)}}for(let[u,f]of e.entries()){let A=0,c=f.slice(1).map(([g,p],w)=>{let[B,v]=f[w],E=g-B,b=p-v,x=Math.hypot(E,b);return A+=x,{x:B,z:v,u:E/x,v:b/x,start:A-x,end:A}}),m=[132,48,138][u],h=[4.3,3.1,1.35][u];for(let g=0;g<m;g++){let p=g%9===0,w=(n()+n()+n()-1.5)*.78+(p?(g%2?1:-1)*1.13:0),B=6.283*n(),v=.51+.21*n(),E=g%2?1:-1,b=0,x=A-n()**2*h;for(let i=n()*v;i<x;i+=v+.11*(n()-.5)){for(;i>c[b].end;)b++;let y=c[b],I=i-y.start,C=u===1?0:1-qd(i,.15,2.2),S=si(i,u)+.3*C,T=w+.19*Math.sin(B+i*1.12)+.13*(n()-.5),R=ai(i,u)+S*T+E*(.068+.042*n()),L=y.x+I*y.u-R*y.v,M=y.z+I*y.v+R*y.u;r(L,M,y.u,y.v,(p?.72:1)*(1-qd(i,x-.85,x))),E=-E}}}let a=new Uint8Array(o.length);for(let u=0;u<o.length;u+=2)o[u+1]&&(a[u]=Math.round(255*(1-Math.exp(-.154*o[u]))),a[u+1]=Math.round(255*(1-Math.exp(-.027*o[u+1]))));for(let u=Math.floor((11-ri)/qo);u<ds;u++){let f=ri+(u+.5)*qo;for(let A=Math.floor((9-hs)/qo);A<(12-hs)/qo;A++){let c=hs+(A+.5)*qo,m=_u(c,f);if(!m)continue;let h=2*(u*cr+A);a[h]=Math.max(a[h],Math.round(255*.73*m)),a[h+1]=Math.max(a[h+1],Math.round(255*.84*Math.sqrt(m)))}}o=null;let s=new To(a,cr,ds,kn);s.minFilter=s.magFilter=Gt,s.needsUpdate=!0;let l=new vt(hs,ri,qo*cr,qo*ds);function d(u,f,A=0){let c=(u-hs)/qo-.5,m=(f-ri)/qo-.5,h=Math.floor(c),g=Math.floor(m);if(h<0||g<0||h>=cr-1||g>=ds-1)return 0;let p=(g*cr+h)*2+A,w=p+2*cr;return((a[p]*(1-c+h)+a[p+2]*(c-h))*(1-m+g)+(a[w]*(1-c+h)+a[w+2]*(c-h))*(m-g))/255}return{texture:s,frame:l,sample:d}}var Kd=ao.has("ground"),Yd=[[2.4,-1.85],[2.9,-1.45],[4.6,-.25],[6.6,1.15],[8.3,2.9],[9.5,5],[10.3,7.2],[10.6,9.6],[10.6,12],[10.5,14.8]],jd=[[-5.1,-7.15],[-5.7,-7.21],[-6.36,-8.2],[-7.32,-9.25],[-8.25,-10.2],[-8.98,-11.33],[-9.51,-12.54],[-9.77,-13.85],[-9.8,-15.24],[-9.51,-16.66],[-9.03,-17.85]],Jd=[[8.3,2.9],[12,2.4],[16.1,1.6],[20.4,.9],[24,-.8],[26,-1.8]];function Uv(e,{N:t,x0:n,z0:o,cw:r,ch:a}){let l=7.839999999999999;for(let d of[Yd,Jd,jd])for(let u=1;u<d.length;u++){let[f,A]=d[u-1],[c,m]=d[u],h=c-f,g=m-A,p=h*h+g*g,w=Math.max(0,Math.floor((Math.min(f,c)-2.8-n)/r)),B=Math.min(t-1,Math.ceil((Math.max(f,c)+2.8-n)/r)),v=Math.max(0,Math.floor((Math.min(A,m)-2.8-o)/a)),E=Math.min(t-1,Math.ceil((Math.max(A,m)+2.8-o)/a));for(let b=v;b<=E;b++){let x=o+b*a-A;for(let i=w;i<=B;i++){let y=n+i*r-f,I=Math.max(0,Math.min(1,(y*h+x*g)/p)),C=y-I*h,S=x-I*g,T=C*C+S*S;if(T>=l)continue;let R=(b*t+i)*4;e[R]=Math.max(e[R],Math.round(255*(1-ms(1.6,2.8,Math.sqrt(T)))))}}}}var ms=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function qv(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function D0(e,t,n,o=0,r=0){let{N:a,x0:s,z0:l,cw:d,ch:u}=e;function f(h,g,p,w){let B=new Int32Array(a),v=new Float64Array(a),E=Math.floor(h*p+w);for(let b=0;b<a;b++){let x=(h+b*g)*p+w,i=Math.floor(x),y=x-i;B[b]=i-E,v[b]=y*y*(3-2*y)}return{first:E,index:B,weight:v,n:B[a-1]+2}}let A=f(s,d,t,o),c=f(l,u,n,r),m=new Float64Array(A.n*c.n);for(let h=0;h<c.n;h++)for(let g=0;g<A.n;g++)m[g+h*A.n]=qv(A.first+g,c.first+h);return(h,g)=>{let p=A.index[h]+c.index[g]*A.n,w=A.weight[h],B=c.weight[g],v=m[p]*(1-w)+m[p+1]*w,E=m[p+A.n]*(1-w)+m[p+A.n+1]*w;return v*(1-B)+E*B}}function Vv({N:e,cw:t,ch:n,h:o},r,a,s){let l=(t+n)*.25,d=Math.max(t,n);for(let u=0,f=0;u<e;u++)for(let A=0;A<e;A++,f++){let c=s[f]-a[f],m=Math.abs(c),h=c-Math.sign(c)*Math.min(l,m*.5);if(m<2*d&&A>0&&A<e-1&&u>0&&u<e-1){let g=(o[f+1]-o[f-1])/(2*t),p=(o[f+e]-o[f-e])/(2*n),w=Math.sqrt(g*g+p*p);if(w>.001){let B=Math.max(-m,Math.min(m,(r-o[f])/w));h+=(B-h)*(1-ms(d,2*d,m))}}s[f]=Math.max(-8,Math.min(8,h))}return s}function Xd(e,t=.02,n={}){let{N:o,x0:r,z0:a,cw:s,ch:l,h:d}=e,u=Math.hypot(s,l),f=b=>{let x=new Float32Array(o*o);for(let i=0;i<o*o;i++)x[i]=b(i)?1e9:0;for(let i=0;i<o;i++)for(let y=0;y<o;y++){let I=i*o+y;if(!x[I])continue;let C=x[I];y>0&&(C=Math.min(C,x[I-1]+s)),i>0&&(C=Math.min(C,x[I-o]+l),y>0&&(C=Math.min(C,x[I-o-1]+u)),y<o-1&&(C=Math.min(C,x[I-o+1]+u))),x[I]=C}for(let i=o-1;i>=0;i--)for(let y=o-1;y>=0;y--){let I=i*o+y;if(!x[I])continue;let C=x[I];y<o-1&&(C=Math.min(C,x[I+1]+s)),i<o-1&&(C=Math.min(C,x[I+o]+l),y<o-1&&(C=Math.min(C,x[I+o+1]+u)),y>0&&(C=Math.min(C,x[I+o-1]+u))),x[I]=C}return x},A=f(b=>d[b]>t),c=f(b=>!(d[b]>t)),m=Vv(e,t,A,c),h=new Uint8Array(o*o*4);Uv(h,e);let g=D0(e,.075,.15,1.3,2.1),p=D0(e,.17,.3,5,9),w=ao.has("band")?D0(e,.3,.3):null;for(let b=0;b<o;b++)for(let x=0;x<o;x++){let i=b*o+x,y=r+x*s,I=a+b*l,C=Math.max(x-1,0),S=Math.min(x+1,o-1),T=Math.max(b-1,0),R=Math.min(b+1,o-1),L=(d[b*o+S]-d[b*o+C])/((S-C)*s),M=(d[R*o+x]-d[T*o+x])/((R-T)*l),Q=Math.sqrt(L*L+1+M*M),k=(-L*.84+.242-M*.485)/Q,D=Math.min(Math.max(1+.85*(k/.242-1),.75),1.3),F=.62*(g(x,b)-.5)+.38*(p(x,b)-.5);if(F=Math.tanh(4*F)*.5,D*=1+.3*F,w){let K=Math.hypot(15.3,5.4),U=((y-11.5)*15.3+(I- -7.7)*5.4)/(K*K),q=-5.4/K,W=15.3/K,V=(y-11.5)*q+(I- -7.7)*W+2.5*(w(x,b)-.5),oe=ms(-1,1.5,V)*(1-ms(4,14,V))*ms(-.1,.1,U)*(1-ms(.92,1.12,U));D*=1-.52*oe}let z=Math.min(1,Math.max(0,.5+(D-1)/.84));h[i*4+1]=Math.round(Math.min(A[i]/6,1)*255),h[i*4+2]=Math.round(z*255),h[i*4+3]=Math.round((.5+m[i]/16)*255)}let B=new To(h,o,o,No,xo);B.magFilter=Gt,B.minFilter=Gt,B.generateMipmaps=!1,B.wrapS=B.wrapT=Yn,B.flipY=!1,B.needsUpdate=!0;let v=new vt(r-.5*s,a-.5*l,o*s,o*l),E=Vd([kc,Tc,Dc]);return{tex:B,wear:E,uniforms:{uTurf:{value:null},uBedTile:Dn.bed,uTread:{value:E.texture},uTreadFrame:{value:E.frame},uTreeFoot:{value:new ke(n.trunk?.[0]??-1e3,n.trunk?.[2]??-1e3)},uStoneFrame:{value:new vt},uStoneHalf:{value:new ke},uHomeFrame:{value:new vt},uHomeHalf:{value:new ke},uGround:{value:B},uGroundBox:{value:v}}}}function z0(e){let t=[];for(let n=0;n+1<e.length;n++){let o=e[Math.max(n-1,0)],r=e[n],a=e[n+1],s=e[Math.min(n+2,e.length-1)],l=Math.max(1,Math.ceil(Math.hypot(a[0]-r[0],a[1]-r[1])/.8));for(let d=0;d<l;d++){let u=d/l,f=u*u,A=f*u;t.push([0,1].map(c=>.5*(2*r[c]+(-o[c]+a[c])*u+(2*o[c]-5*r[c]+4*a[c]-s[c])*f+(-o[c]+3*r[c]-3*a[c]+s[c])*A)))}}return t.push(e[e.length-1]),t}var _0=e=>e.slice(1).reduce((t,n,o)=>t+Math.hypot(n[0]-e[o][0],n[1]-e[o][1]),0),kc=z0(Yd),Tc=z0(Jd),Dc=z0(jd),eE=_0(kc),tE=_0(Tc),oE=_0(Dc),zr=zd,lr=Tn+`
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
`;var Vo={half:55,near:200,far:700},$d={tan:.012,max:.5},zc=e=>e.toFixed(4),ii="vec2 shadeWander(vec2 p){return .30*vec2(sin(p.x*1.7+1.9*sin(p.y*.83)),sin(p.y*1.9+1.7*sin(p.x*.71+2.)));}",eh=`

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
 float shK=4096./uShSize.x,texM=${zc(2*Vo.half)}/uShSize.x,rFar=${zc($d.max)}/texM;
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


  float w=mix(dmin,dz/n,.25)*${zc(Vo.far-Vo.near)}*${zc($d.tan)}/texM;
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
`,wo=zr+Tn+`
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
vec3 barkPaint(vec3 p, vec3 sun, float px, float lit) {
  float sway = mossNoise(p * vec3(1.9, .75, 1.9)); vec3 q = barkWay(p) + vec3(.09, 0., -.07) * (sway - .5);
  float near = 1. - smoothstep(.004, .020, px), hair = near > 0. ? mix(.5, mossNoise(q * vec3(76., 5.5, 76.) + 3.), near) : .5, soft = .013 + 6. * px;
  float face = barkFace(q), h = face + .07 * (hair - .5) + .10 * (sway - .5), cleft = 1. - smoothstep(.400 - soft, .400 + soft, h), plate = smoothstep(.560 - 2. * soft, .560 + 2. * soft, h);
  float crack = px > .032 ? 0. : (1. - smoothstep(.245 - 1.6 * soft, .245 + 1.6 * soft, mossNoise(q * vec3(24., .80, 24.) + 29.) + .10 * (hair - .5))) * (1. - smoothstep(.010, .032, px));
  vec3 c = mix(vec3(.238, .158, .104), vec3(.352, .246, .160), plate); c = mix(c, vec3(.112, .071, .055), max(cleft * .84, crack * .74));
  if (px < .030) { float lip = face - barkFace(q + vec3(sun.x, 0., sun.z) * .009); c *= 1. + clamp(1.7 * lip, -.16, .24) * (1. - smoothstep(.006, .030, px)) * (.45 + .55 * lit); }
  return c * mix(vec3(.94, .97, 1.07), vec3(1.06, 1.01, .93), smoothstep(.3, .7, sway)) * (1. + .15 * (hair - .5));
}
`,Zd="vec3(.97815,0.,.20791)",ci=`
#ifdef SHADE_AT_POINTS
${zr}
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
`;function vn(e,t,n,o,{wind:r=!1,turf:a=!1,glass:s=!1,roof:l=!1,bark:d=!1,soft:u=!1,stiff:f=!1,skim:A=!1,trim:c=!1,leafy:m=!1,houseCentre:h=null,bank:g=null,ground:p=null}={}){let w=!!e.userData.glints,B=e.onBeforeCompile,v=e.customProgramCacheKey.bind(e);e.onBeforeCompile=E=>{B(E),(a||d||c)&&(E.uniforms.uGardenBrush=mo()),l&&(E.uniforms.uLimeTile=Dn.lime),E.vertexShader=E.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1"),Object.assign(E.uniforms,{uSceneSun:t,uSceneLive:o,uShMatrix:n.matrix,uShMap:n.map,uShSize:n.size,uShOn:n.on,uShLite:n.lite}),c&&(E.uniforms.uHouseCentre={value:h},E.uniforms.uTimber=tn()),a&&p&&Object.assign(E.uniforms,p.uniforms),a&&p&&g&&Object.assign(E.uniforms,{uSea:g.level,uBankTime:g.time});let b=A&&g;b&&Object.assign(E.uniforms,{uSkimSea:g.level,uSkimTime:g.time});let x=a&&p&&!r;E.vertexShader=(x?`uniform vec4 uHomeFrame; uniform vec2 uHomeHalf, uTreeFoot;
`+ii+`
`:"")+`varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;
`+(l?`varying vec3 vRoofLocal, vSlopeNormal;
`:"")+(r?"":`uniform mat4 uShMatrix; varying vec4 vShCoord;
`)+E.vertexShader.replace("#include <project_vertex>",`${l?"vRoofLocal=position; vSlopeNormal=inverseTransformDirection(normalize(normalMatrix*vec3(0.,1.,position.z>-3.52?.886:-.886)),viewMatrix);":""}
   vSceneWorld=(modelMatrix*vec4(transformed,1.)).xyz;
   vSceneGround=vSceneWorld.xz;
   vSceneNormal=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
   ${r?"":`vShCoord=uShMatrix*vec4((modelMatrix*vec4(transformed,1.)).xyz+vSceneNormal*${l?".012":A?"mix(.025,.062,1.-clamp(dot(vSceneNormal,uSceneSun),0.,1.))":".025"}${f?"+uSceneSun*.9":""},1.);`}
   ${x?`{
     vec2 d=vSceneGround-uHomeFrame.xy, out_=max(abs(vec2(dot(d,uHomeFrame.zw),dot(d,vec2(-uHomeFrame.w,uHomeFrame.z))))-uHomeHalf,0.);
     vec2 w=shadeWander(vSceneGround)*smoothstep(.9,2.4,length(out_))*smoothstep(1.,3.,distance(vSceneGround,uTreeFoot));
     vShCoord+=uShMatrix*vec4(w.x,0.,w.y,0.); }`:""}
   #include <project_vertex>`),(f||A)&&(E.vertexShader=`uniform vec3 uSceneSun;
`+E.vertexShader),d&&(E.vertexShader=`varying vec3 vWoodRest;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWoodRest=position;`),E.fragmentShader=`varying vec3 vWoodRest;
`+Kv+Yv+E.fragmentShader);let i=a&&p?`uniform mat4 uShMatrix;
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
`:"",y=A?`uniform mat4 uShMatrix;
  float timberShadow(){
    if(uShOn<.5||shFaces<=0.)return 1.;
    vec3 c=vShCoord.xyz/vShCoord.w;
    if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z<0.||c.z>1.)return 1.;
    vec3 n=vSceneNormal,g=n.x*cross(uShMatrix[1].xyz,uShMatrix[2].xyz)+n.y*cross(uShMatrix[2].xyz,uShMatrix[0].xyz)+n.z*cross(uShMatrix[0].xyz,uShMatrix[1].xyz);
    vec2 slope=abs(g.z)>1e-9?clamp(-g.xy/g.z,-.6,.6):vec2(0.);
    return scenePcf(c,slope,1.6);
  }
`:"",I=`
   vec3 sceneKey=normalize(mix(vec3(.840,.242,.485),uSceneSun,uSceneLive));
   ${d?`{ vec3 skin=normalize(vSceneNormal),look=normalize(vSceneWorld-cameraPosition); if(dot(skin,look)>0.)skin=-skin;
     shFaces=max(sceneFacing(vSceneNormal,sceneKey),smoothstep(-.42,.12,dot(skin,sceneKey))*max(0.,dot(look,sceneKey))); }`:""}
   ${a||d||m||w?"":`shFaces=${l?"max(sceneFacing(vSlopeNormal,sceneKey),sceneFacing(vSceneNormal,sceneKey))":"sceneFacing(vSceneNormal,sceneKey)"};`}
   ${l?"shNear=1.;":""}
   float sceneVisibility=mix(1.,${a&&p?"apronShadow(vSceneGround)":A?"timberShadow()":d||f?"meadowShadowFast()":"meadowShadow()"},uSceneLive);
   ${a?"outgoingLight=sceneMeadowPigment(outgoingLight,vSceneGround);":""}
   ${a&&p?"outgoingLight=gardenContact(groundDirt(turfDepth(groundPaint(outgoingLight,vSceneGround),vSceneGround,dot(footTraffic(vSceneGround),vec2(.69,.31)),length(fwidth(vSceneGround))),vSceneGround,length(fwidth(vSceneGround))),vSceneGround);":""}
   ${a&&p&&g?"outgoingLight=paintBank(outgoingLight,vSceneWorld,length(fwidth(vSceneGround)));":""}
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
   ${c?`{ vec3 tn=normalize(vSceneNormal);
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
   ${b?"outgoingLight=waterLight(outgoingLight,vSceneWorld,normalize(vSceneNormal),sceneKey,smoothstep(-17.2,-18.6,vSceneWorld.z));":""}
  `,C=s?"vec2 q = vGlassUv;":"#include <opaque_fragment>";E.fragmentShader="uniform vec3 uSceneSun; uniform float uSceneLive; varying vec2 vSceneGround; varying vec3 vSceneNormal; varying vec3 vSceneWorld;"+(c?on+" uniform vec3 uHouseCentre;":"")+(l?" varying vec3 vRoofLocal, vSlopeNormal;"+ec+da+Ji+r1:"")+`
`+wo+(a&&p?lr:"")+(a&&p&&g?Fu:"")+(b?Ud:"")+i+y+E.fragmentShader.replace(C,I+C)},e.customProgramCacheKey=()=>v()+"-scene-light-v713-"+(l?"hw-":"")+(f?"stiff-":"")+(A?"skim-":"")+(m?"leafy-":"")+(w?"glints-":"")+[r,a,s,l,d,u,c,!!p,!!(a&&p&&g)].join("-"),e.needsUpdate=!0}function th(e,t=""){return/home|tree|bench|clothes/.test(e)||/^WEB_HM_(home|bench|clothes|shore)_/.test(t)||/^WEB_Illustrated(Bark|Leaf)/.test(t)||/^WEB_petal_/.test(t)}var oh=wo.slice(wo.indexOf("vec3 sceneTurfTint("),wo.indexOf("float sceneFacing("));var{abs:ps,min:so,max:ha,sqrt:nh}=Math,Pn={x:2.229,z:1.014,w:1.4,d:.62},_c=Pn;function _o(e,t,n,o){let r=ha(ps(e)-n,0),a=ha(ps(t)-o,0);return nh(r*r+a*a)}function jv(e,t){let{x:[n,o],z:[r,a]}=wt,s=_o(e-(n+o)*.5,t-(r+a)*.5,(o-n)*.5,(a-r)*.5),l=_o(e-_c.x,t-_c.z,_c.w*.5+.045,_c.d*.5+.048),d=_o(e-1.466,t+8.19,.94,.54),u=.048+_o(e-1.466,t+8.708,1.036,.298),f=so(ps(e+1.921),ps(e-5.838)),A=.074+_o(f,t-.927,.524,.208);return so(s,l,d,u,A)}function gs(e,t,n,o){if(!o||e<-9||e>-2||n<-11||n>-5)return 0;let r=o[0]*e+o[8]*n+o[12]-1.466,a=o[2]*e+o[10]*n+o[14]+8.38,s=so(1,_o(r,a,1.04,.485)/.53);return so(0,.026-(t+o[13]))*(1-s*s*(3-2*s))}function rh(e,t,n,o,r,a,s,l){if(t>=.6)return gs(e,t,n,o);let d=r(e,n);if(d>=.25)return 0;let u=d-t,f=so(1,(.25-d)/.1),A=f*f*(3-2*f);if(a){let c=1-.54*A;for(let m=s;m<s+2;m++){let h=a.getX(m),g=a.getZ(m),p=a.getY(m);(h*l.x)**2+(g*l.z)**2>.11**2||a.setXYZ(m,h*c,p+so(0,-.016/l.y-p)*A,g*c)}}return(u-ha(.012,so(.023,u)))*A}function vs(e,t,n,o){let r=1/0;if(n&&e>-16&&e<14&&t>-19&&t<14&&(r=jv(n[0]*e+n[8]*t+n[12],n[2]*e+n[10]*t+n[14])),t>6&&t<22&&e>4&&e<17&&(r=so(r,.96*ha(0,zu(e,t)))),t<-10&&e<0&&e>-17){let a=e+7.86,s=t+19.78;r=so(r,_o(.849*a+.529*s,.529*a-.849*s,.622,2.778))}if(e>18&&e<35&&t>-10&&t<6){let a=e-26.71,s=t+2.185,l=ps(.788*a+.6157*s),d=ps(.6157*a-.788*s);r=so(r,_o(l-.882,d-.338,.112,.111),.249+_o(l,d,.954,.37))}if(e>2&&e<21&&t>-15&&t<0&&(r=so(r,_o(e-8.956,t+8.255,.109,.105),_o(e-14.102,t+7.162,.109,.105))),o&&e>34){let a=e-o.x,s=t-o.z;r=so(r,_o(a,s,.27,.75),_o(a-o.rug.f,s-o.rug.r,o.rug.halfF+.03,o.rug.halfR+.03),_o(a-o.creel.f,s-o.creel.r,.34,.34))}return r}function L0(e,t){return .5+.31*Math.sin(2.32*e+2.83*t+.41*Math.sin(1.1*t-.3*e))+.19*Math.sin(4.17*e-5.16*t)}function ah(e,t,n,o,r){let a=e.attributes.position,s=e.attributes._height??e.attributes._height4,l=o?.tex?.image,d=o?.uniforms.uGroundBox.value,u=l?.data,f=l?.width,A=l?.height,c=t.x,m=t.z;return(h,g,p,w,B,v=0)=>{let E=vs(h,p,n,r),b=1/0;if(u&&g<.6){let R=(h-d.x)*f/d.z-1,L=(p-d.y)*A/d.w-1,M=Math.floor(R),Q=Math.floor(L),k=R-M,D=L-Q;if(M>=0&&M<f-1&&Q>=0&&Q<A-1){let F=4*(M+Q*f)+3,z=F+4*f,_=u[F]+(u[F+4]-u[F])*k,H=u[z]+(u[z+4]-u[z])*k,G=8-(_+(H-_)*D)*(16/255);if(G<2.3){if(G<.044)return 0;let N=xc(h,p),P=L0(h,p),O=.075+.403*N-(.6-.36*N)*P,K=G-O;if(K<.133)return 0;E=so(E,K*(.85+.15*so(1,K/.75))),b=.22+.205*P+.54*G}else E=so(E,G)}}if(E<.035)return 0;if(E>5.84||(E-.39)*v>.68)return 32767;let x=0,i=0;for(let R=w;R<w+B;R++){let L=a.getX(R)*c,M=a.getZ(R)*m;x=ha(x,L*L+M*M),i=ha(i,s.getX(R))}let y=nh(x),I=.367*i,C=E-.022,S=y+I,T=C<S?C/S:(C-I)/ha(1e-4,y);return b<1/0&&(i>b&&(T=so(T,b/i)),i*so(1,T)<.115)||T<.081?0:so(32767,Math.floor(T*(32767/8)))}}var{smoothstep:ma}=Dt,Lc=[];for(let[e,t]of[kc,Tc,Dc].entries()){let n=0;for(let o=1;o<t.length;o++){let[r,a]=t[o-1],s=t[o][0]-r,l=t[o][1]-a,d=Math.hypot(s,l);Lc.push({x:r,z:a,along:n,route:e,len:d,u:s/d,v:l/d}),n+=d}}function ih(e,t){let n=t===1?1:ma(e,1.14,2.4),o=t===0?ma(e,13,16):t===1?ma(e,14,16):ma(e,10,12);return n*(1-o)}function Jv(e,t){let n=2,o,r,a;for(let A of Lc){let c=e-A.x,m=t-A.z;if(Math.abs(c)>2||Math.abs(m)>2)continue;let h=c*A.u+m*A.v,g=m*A.u-c*A.v,p=Math.max(0,Math.min(h,A.len)),w=(h-p)**2+g*g;w>=n||(n=w,o=A,r=p,a=g)}if(!o)return 0;let s=o.route,l=o.along+r,d=Math.abs((a<0?-1:1)*Math.sqrt(n)-ai(l,s))/si(l,s),u=1-ma(d,.22,1.13),f=ma(d,.75,1.16)*(1-ma(d,1.16,1.86));return ih(l,s)*(-.072*u+f*(.023+.012*Math.sin(l*4.3)))}function Xv(e,t,n,o){e.updateWorldMatrix(!0,!1);let r=e.geometry,a=r.attributes.position,s=r.index.array,l=e.matrixWorld,d=new j(0,1,0).transformDirection(l),u=new j().setFromMatrixScale(l);if(d.y<.999)throw Error("Expected upright island");let f=new Float32Array(a.count*3),A=new Uint8Array(a.count),c=new j,m=new Map;for(let h=0;h<a.count;h++){if(c.fromBufferAttribute(a,h).applyMatrix4(l),c.y<.09&&c.y>-.04){let g=Tu(n,c.x,c.y,c.z,o);g!==c.y&&(a.setY(h,a.getY(h)+(g-c.y)/u.y),c.y=g)}if(c.x>-12&&c.x<28&&c.z>-19&&c.z<16&&c.y>.14){let g=Jv(c.x,c.z)+gs(c.x,c.y,c.z,t);g!==0&&(a.setY(h,a.getY(h)+g/u.y),c.y+=g,A[h]=1)}n&&c.y<.17&&c.y>-.058&&(c.z>13&&c.z<18&&c.x>8&&c.x<14||c.z<-16&&c.z>-21&&c.x>-11&&c.x<-6)&&(A[h]=1),c.toArray(f,h*3)}a.needsUpdate=!0;for(let h=0;h<s.length;h+=3){if(!(A[s[h]]||A[s[h+1]]||A[s[h+2]]))continue;let g=3*s[h],p=3*s[h+1],w=3*s[h+2],B=f[g],v=f[g+2],E=f[p]-B,b=f[p+2]-v,x=f[w]-B,i=f[w+2]-v,y=E*i-b*x;if(Math.abs(y)<1e-7)continue;let I={i:g,j:p,l:w,x:B,z:v,u:E,v:b,a:x,b:i,det:y};for(let C=Math.floor(B+Math.min(0,E,x));C<=B+Math.max(0,E,x);C++)for(let S=Math.floor(v+Math.min(0,b,i));S<=v+Math.max(0,b,i);S++){let T=128*C+S;m.has(T)||m.set(T,[]),m.get(T).push(I)}}return(h,g)=>{for(let p of m.get(Math.floor(h)*128+Math.floor(g))||[]){let w=h-p.x,B=g-p.z,v=(w*p.b-B*p.a)/p.det,E=(B*p.u-w*p.v)/p.det;if(v>=-1e-5&&E>=-1e-5&&v+E<=1.00001){let b=f[p.i+1],x=f[p.j+1]-b,i=f[p.l+1]-b;return{y:b+v*x+E*i,sx:(x*p.b-i*p.v)/p.det,sz:(i*p.u-x*p.a)/p.det}}}}}function sh([e,t,n],o){let r=Math.atan2(n,e),a=1+.075*Math.cos(3*r+o)+.035*Math.cos(5*r+2.3*o);return[e*a,t>0?t**.34*(1+.1*Math.sin(2.1*e+o)*Math.cos(1.7*n-o)):t,n*a]}function $v(e,t=.022){let n=0;for(let o of[.12,.35,.7])for(let r=0;r<16;r++)n=Math.max(n,e(r/16*2*Math.PI,o)+.007);return Math.min(t,n)}function ch(e,t,n,o){let r=Xv(e,t,n,o),a=1366,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],d=[],u=[],f=[],A=[],c=new ct,m=0;function h(y,I,C,S,T,R,L,M=!1){let Q=r(y,I);if(!Q||Math.abs(Q.sx)+Math.abs(Q.sz)>.65)return;c.set(L);let k=Math.cos(T),D=Math.sin(T);for(let U=0,q=1+5*(C>.12?9:6);U<q;U++)s();let F=Math.imul(Math.round(y*991),73856093)^Math.imul(Math.round(I*991),19349663)|1,z=()=>(F=Math.imul(F,1664525)+1013904223>>>0)/4294967296,_=C>.12,H=_?22:C>=.049?13:7,G=_?6:C>=.049?4:2,N=l.length/3,P=++m*.618034%1,O=bc({lobes:[z()*6.28,z()*6.28,z()*6.28],deep:[.05+.09*z(),.03+.05*z(),.04*z()],lean:(z()-.5)*.5,off:[(z()-.5)*.3,(z()-.5)*.3],big:_}),K=6.28*P;M&&(Q.y+=$v((U,q)=>{let[W,V,oe]=sh(O(U,q),K),te=k*C*W-D*S*oe,ae=D*C*W+k*S*oe,$=r(y+te,I+ae);return $?$.y-(Q.y+Q.sx*te+Q.sz*ae+R*V):-1})),Bc(M?(U,q)=>sh(O(U,q),K):O,H,G,N,(U,q,W,V)=>{let oe=k*C*U-D*S*W,te=D*C*U+k*S*W,ae=Q.y+Q.sx*oe+Q.sz*te,$=V===0?r(y+oe,I+te):null;l.push(y+oe,$?Math.min($.y,ae)-.012-.05*C:ae+R*q,I+te),d.push(c.r,c.g,c.b),f.push(M?-C:C),A.push(P,M?1-Math.max(0,Math.cos(-.34+(Math.PI/2+.34)*(V/G)**.62)):q)},u,M?.62:1)}let g=[11310198,12493958,12034437,9865077,14401427,11702640];for(let y of Lc){let I=s()*y.len,C=y.along+I,S=y.route;if(ih(C,S)<.78||s()<.25)continue;let T=s()<.5?-1:1,R=ai(C,S)+T*si(C,S)*(.62+s()*.51),L=y.x+y.u*I-y.v*R,M=y.z+y.v*I+y.u*R,Q=Math.atan2(y.v,y.u),k=s()<.39?.122+s()*.1:.052+s()*.05;h(L,M,k*1.12,k*(.8+.26*s()),Q+s()*2-1,.009+.055*k,g[Math.floor(s()*5)],!0)}let p=u.length,w=l.length/3,B=0;if(n){let C=function(S,T,R,L,M,Q){let k=Math.cos(R),D=Math.sin(R);for(let F=0;F<M;F++){let z=F?L*(.09+.49*s()**2):L,_=F?(s()-.5)*Q:0,H=F?(s()-.5)*(.34+.65*z):0,G=S+k*_-D*H,N=T+D*_+k*H,P=r(G,N);if(!P||P.y<o-.23*z||P.y>o+.04||I.some(([U,q,W])=>(G-U)**2+(N-q)**2<(.88*(z+W))**2))continue;I.push([G,N,z]);let O=.002+z*(.21+.24*s()),K=y[Math.floor(s()*y.length)];h(G,N,z,z*(.55+.33*s()),R+.9*(s()-.5),O,K)}};a=941;let y=[8552050,9073496,6643286,9535601,11244652,12692878],I=[];C(9.49,15.72,-.89,.108,18,1.37),C(10.1,15.43,-.76,.037,10,.79),C(11.73,14.64,.34,.065,13,1),C(12.45,15.28,.79,.15,17,1.32),C(12.01,15.11,.66,.048,8,.66),C(-9.76,-17.37,-.7,.106,12,.92),C(-8.09,-18.62,-.58,.096,13,1.17),a=409,B=u.length;for(let S of Lc){if(S.route===1)continue;let T=S.route===0?13.6:10.2,R=si(S.along,S.route);if(!(S.along<T))for(let L=0;L<2;L++){let M=s()*S.len,Q=L%2?1:-1,k=s()<.34,D=k?.085+.1*s():.026+.045*s(),F=ai(S.along+M,S.route)+Q*R*(.66+.42*s()),z=S.x+S.u*M-S.v*F,_=S.z+S.v*M+S.u*F,H=r(z,_);if(!(!H||H.y<o+.012||I.some(([G,N,P])=>(z-G)**2+(_-N)**2<(D+P)**2))){I.push([z,_,D]),h(z,_,D,D*(.55+.3*s()),s()*6,.01+.17*D,g[Math.floor(s()*5)]);for(let G=0;G<1+(k?1:0);G++){let N=6.28*s(),P=D*1.3+.22*s(),O=.01+.022*s();h(z+P*Math.cos(N),_+P*Math.sin(N),O,O*(.55+.4*s()),s()*5,.005+.3*O,g[Math.floor(s()*6)])}}}}}let v=new ot;v.setAttribute("position",new Te(l,3)),v.setAttribute("color",new Te(d,3)),v.setAttribute("girth",new Te(f,1)),v.setAttribute("worn",new Te(A,2)),v.setIndex(u),v.computeVertexNormals();let E=new Be(v,new lt({vertexColors:!0,side:nt}));E.name="path_shale",E.userData.shingleTriangles=(u.length-p)/3,E.userData.landingTriangles=B?(u.length-B)/3:0;let b=u.length>p;b&&(E.userData.early=!0,E.onBeforeRender=(y,I,C)=>{let{x:S,y:T,z:R}=C.position,L=(S-11)**2+(R-15)**2+T*T<36**2||(S+9)**2+(R+18)**2+T*T<36**2;v.setDrawRange(0,L?u.length:p)});let x=b?`
    if(gl_VertexID>=${w}){
      vec3 offset=position-cameraPosition;
      transformed.y-=.112*smoothstep(400.,1024.,dot(offset,offset));
    }`:"",i=E.material;return i.customProgramCacheKey=()=>"worn-path-"+w,i.onBeforeCompile=y=>{y.uniforms.uGardenBrush=mo(),y.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn,vWornAt,vWornN;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      ${x}
      vWorn=vec3(worn,girth);vWornAt=position;vWornN=normal;`),y.fragmentShader=Tn+`varying vec3 vWorn,vWornAt,vWornN;
`+ls+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec4 wash=texture2D(uGardenBrush,(vWornAt.xz+vWornAt.y*vec2(.83,.67))*1.8);
      vec3 rock=wornStone(diffuseColor.rgb,vWornAt,normalize(vWornN),cameraPosition,vWorn.z<0.?vec3(vWorn.x,.9,-vWorn.z):vWorn,${Number.isFinite(o)?o.toFixed(4):"-99."});

      float dust=(1.-smoothstep(-.02,.42,vWorn.y+.5*(wash.r-.5)))*smoothstep(.02,.07,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."}));
      if(vWorn.z<0.)dust=0.;
      rock=mix(rock,vec3(.52,.37,.19)*(.7+.5*wash.g),.62*dust);

      if(vWorn.z<0.){
        float in_=vWorn.y+.10*(wash.r-.5), seam=1.-smoothstep(.03,.16,in_), shoulder=smoothstep(.06,.42,in_);
        rock=mix(rock,vec3(.44,.335,.205)*(.72+.56*wash.g),.55)*mix(.86,1.,shoulder);
        rock=mix(rock,vec3(.150,.090,.040),.80*seam);
      }

      diffuseColor.rgb=mix(rock,rock*(vWorn.z<0.?vec3(1.58,1.36,1.08):vec3(1.42,1.30,1.10))+vec3(.030,.024,.014)*step(0.,vWorn.z),smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})));

      { float v=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),up=smoothstep(.10,.40,vWornAt.y-(${Number.isFinite(o)?o.toFixed(4):"-99."})),k=vWorn.z<0.?1.:clamp(.46/max(v,.02),1.,5.);
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(v)*vec3(1.16,1.,.76),.45)*k,.74*up); }`)},E}function lh(e,t,n,o,r){let a=[],s=[],l=[],d=[],u=[-1,1],f=2477,A=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;function c(m,h){let g=xc(m,h),p=L0(m,h);if(g>.46||A()+.92*g>1.13*p-.28||vs(m,h,n,o)<.63)return;let w=e(m-.18,h)-e(m+.18,h),B=e(m,h-.18)-e(m,h+.18),v=Math.atan2(B,w),E=v+.8*(A()-.5),b=Math.cos(v),x=Math.sin(v),i=.62+.25*p+.36*A(),y=new ct(6260064),I=new ct(13752944).lerp(new ct(10009956),A());for(let C=0;C<4;C++){let S=E+(C-1.5)*.69+.46*(A()-.5),T=Math.cos(S),R=Math.sin(S),L=(A()-.5)*.11,M=.039+.043*(C%2),Q=m-b*M-x*L,k=h-x*M+b*L,D=e(Q,k)-.017,F=i*(.094+.097*A()),z=i*(.154+.184*A()),_=i*(.009+.007*A()),H=(.95+.2*A())*F,G=Math.min(.57,Math.sqrt(2.2*H)),N=I.clone().multiplyScalar(.85+.32*A()),P=y.clone().lerp(N,.26),O=y.clone().lerp(N,.61),K=a.length/3,U=C%2?.6:-.6,q=(W,V,oe,te,ae)=>{let $=oe+U*W*(1-ae)*.28;a.push(Q+T*W-R*$,D+V+U*oe,k+R*W+T*$);let ee=oe<0?.89:1.06;s.push(te.r*ee,te.g*ee,te.b),l.push(Q,D,k,ae*G)};for(let W of u)q(0,0,W*_*.12,y,0);for(let W of u)q(.23*z,.41*F,W*_*.89,P,.33);for(let W of u)q(.56*z,.755*F,W*_*.53,O,.66);q(z,H,0,N,1);for(let W=K;W<K+4;W+=2)d.push(W,W+2,W+1,W+1,W+2,W+3);d.push(K+4,K+6,K+5)}}if(r){let{N:m,x0:h,z0:g,cw:p,ch:w,h:B}=r,v=.0225;for(let E=0;E<m-1;E++)for(let b=0;b<m-1;b++){let x=b+m*E,i=B[x],y=B[x+1],I=B[x+m],C=h+(b+.5)*p,S=g+(E+.5)*w;i<v!=y<v&&c(C+p*(v-i)/(y-i),S),i<v!=I<v&&c(C,S+w*(v-i)/(I-i))}}return F0(a,s,l,d,t,"path_grass")}function F0(e,t,n,o,r,a,s=null){let l=new ot;l.setAttribute("position",new Te(e,3)),l.setAttribute("color",new Te(t,3)),l.setAttribute("baseAndT",new Te(n,4)),l.setIndex(o);let d=new Float32Array(e.length);for(let A=1;A<d.length;A+=3)d[A]=1;l.setAttribute("normal",new Fe(d,3));let u=new lt({side:nt,vertexColors:!0});u.customProgramCacheKey=()=>s?"verge-near":"verge",u.onBeforeCompile=A=>{A.fragmentShader&&(A.fragmentShader=A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.5);`)),Object.assign(A.uniforms,{field:r.uTex,fieldMin:r.uMin,fieldSize:r.uSize,lean:r.uLean}),A.vertexShader=`attribute vec4 baseAndT;
      uniform sampler2D field;
      uniform vec2 fieldMin,fieldSize;
      uniform float lean;
    `+A.vertexShader.replace("#include <begin_vertex>",`
      vec3 base=baseAndT.xyz;
      float reach=baseAndT.w;

      vec2 bow=texture2D(field,(base.xz-fieldMin)/fieldSize).rg*lean;
      bow*=inversesqrt(1.+dot(bow,bow)/.032);
      vec3 transformed=position;
      transformed.xz+=bow*reach*reach;
${s?`      transformed=mix(transformed,base,smoothstep(${s[0].toFixed(1)},${s[1].toFixed(1)},distance(cameraPosition,base)));`:""}

    `)};let f=new Be(l,u);return f.name=a,f}var{min:Nc,max:Zv,abs:xs,sin:Fc,cos:Hc,sqrt:fh,PI:Ah}=Math,ex=.62;function uh(e,t){return xs(e-Pn.x)<Pn.w/2+.2&&t>0||xs(e-1.466)<1.16&&t<-7?0:t>0&&Nc(xs(e+1.921),xs(e-5.838))<.62?.55:1}function dh(e,t,n,o=!1){let r=[],a=[],s=[],l=[],d=new et().fromArray(n).invert(),u=4127,f=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,A=new j,c=new j,m=[new ct(6063680),new ct(10011234)],h=[new ct(7310652),new ct(11979872)],g=[new ct(9075524),new ct(15519882)];function p(i,y,I,C,S,T,R,L,[M,Q],k){let D=r.length/3,F=-S,z=C,_=.86+.28*f(),H=(P,O)=>{let K=L*P*P,U=R*O*(P<.01?.45:1),q=M.clone().lerp(Q,P**1.2);r.push(i+C*K+F*U,y+T*P*(1-.13*P*L/T),I+S*K+z*U);let W=_*(O<0?.9:1.05)*(.78+.22*Nc(1,P*2.4));a.push(q.r*W,q.g*W,q.b*W),s.push(i,y,I,P*k)},G=o?[[0,1],[.4,1],[.74,.6]]:[[0,1],[.22,.92],[.44,1],[.66,.78],[.84,.44]];for(let[P,O]of G)H(P,-O),H(P,O);H(1,0);let N=D+G.length*2-2;for(let P=D;P<N;P+=2)l.push(P,P+2,P+1,P+1,P+2,P+3);l.push(N,N+2,N+1)}let{x:[w,B],z:[v,E]}=wt;for(let[i,y,I,C,S,T,R]of[[w,E,1,0,0,1,B-w],[w,v,1,0,0,-1,B-w],[w,v,0,1,-1,0,E-v],[B,v,0,1,1,0,E-v]])for(let L=-.04;L<R+.04;L+=.06+.085*f()){let M=.5+.5*Fc(L*2.1+i*3+y)*Hc(L*.83+y*2+1),Q=.015+.1*f()*f(),k=i+I*L+S*Q,D=y+C*L+T*Q,F=uh(k,D),z=f()>.34+.8*M,_=f()<.13,H=f()<.1,G=f();if(!F)continue;A.set(k,0,D).applyMatrix4(d);let N=e(A.x,A.z)+gs(A.x,e(A.x,A.z),A.z,n)-.03,P=z?.1+.07*f():F*(.17+.28*M*(.45+.55*f())),O=o||z?3:_?4:5;for(let K=0;K<O;K++){let U=((K+.5)/O-.5)*Ah*.92+(f()-.5)*.35,q=S*Hc(U)+I*Fc(U),W=T*Hc(U)+C*Fc(U);c.set(q,0,W).transformDirection(d);let V=H&&K===1,oe=P*(V?1.45:.62+.55*f())*(_?.62:1),te=V?.0045:_?.03+.014*f():.014+.013*f();p(A.x+(f()-.5)*.05*c.z,N,A.z-(f()-.5)*.05*c.x,c.x,c.z,oe,te*(o?_?.8:1.25:1),oe*(V?.22:_?.95:.34+.5*f()),V?g:G+.3*f()>.58?h:m,Nc(.42,fh(Zv(.02,oe))*.62))}}for(let[i,y,I,C,S,T,R]of[[w,E,1,0,0,1,B-w],[w,v,1,0,0,-1,B-w],[w,v,0,1,-1,0,E-v],[B,v,0,1,1,0,E-v]]){let L=Math.round(R*(o?30:34));for(let M=0;M<L;M++){let Q=-.5+(R+1)*f(),k=.1+ex*f(),D=i+I*Q+S*k,F=y+C*Q+T*k,z=2*Ah*f(),_=f(),H=f(),G=f();if(!uh(D,F)||T>0&&xs(D-Pn.x)<Pn.w/2+.4+.5*k||T<0&&xs(D-1.466)<1.3)continue;A.set(D,0,F).applyMatrix4(d);let N=e(A.x,A.z),P=N+gs(A.x,N,A.z,n)-.03,O=(.13+.17*H)*(.7+.55*k);c.set(Hc(z),0,Fc(z)),p(A.x,P,A.z,c.x,c.z,O,(.015+.014*H)*(o?1.4:1),O*(.25+.45*G),_>.55?h:m,Nc(.42,fh(O)*.62))}}let b=F0(r,a,s,l,t,"wall_grass"),x=b.geometry.index;return b.userData.lod={near:x,far:new Fe(new x.array.constructor(0),1),on:"near"},b}var hh=1,mh=e=>e.toArray?e.toArray():e,tx=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Pc=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},ph=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],H0=(e,t)=>e[t].kids.reduce((n,o)=>e[o].r>e[n].r?o:n,e[t].kids[0]);function ox(e,t,n){return H0(e,t)===n?Math.min(e[t].r,e[n].r*1.25):e[n].r*1.08}function gh(e,t,n,o){let r=(l,d)=>Pc(tx(mh(e[d].p),mh(e[l].p))),a=r(t,n);if(o===0&&e[t].parent>=0&&H0(e,t)===n){let l=r(e[t].parent,t);a=Pc([a[0]+l[0],a[1]+l[1],a[2]+l[2]])}if(o===1&&e[n].kids.length){let l=r(n,H0(e,n));a=Pc([a[0]+l[0],a[1]+l[1],a[2]+l[2]])}let s=Pc(ph(a,Math.abs(a[1])<.95?[0,1,0]:[1,0,0]));return{t:a,u:s,w:ph(a,s)}}var vh=e=>{let t=Math.sin(e*12.9898+4.1)*43758.5453;return .05+.95*(t-Math.floor(t))},Gc=`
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
}`;function xh({grown:e,atlas:t,barkMap:n,leafCutout:o,domes:r,sun:a,shadow:s,shadowFrag:l,tree:d,time:u,paint:f,trunk:A,wind:c,sceneSun:m,sceneLive:h}){let{nodes:g,L:p}=e,w=new j(0,1,0),B=a.value.clone().normalize().lerp(new j(.92,.6,-.1).normalize(),.45).normalize(),v=(se,ge)=>{let re=se.clone().normalize(),ce=new j().crossVectors(Math.abs(re.y)<.95?w:new j(1,0,0),re).normalize(),pe=new j().crossVectors(re,ce),Re=new Map,ze=He=>Math.floor(He.dot(ce)/ge)*4096+Math.floor(He.dot(pe)/ge);for(let He of p){let ne=ze(He.c),ye=He.c.dot(re),ue=Re.get(ne);(ue===void 0||ye>ue)&&Re.set(ne,ye)}return He=>{let ne=0,ye=0,ue=Math.floor(He.dot(ce)/ge),Me=Math.floor(He.dot(pe)/ge);for(let Y=-1;Y<=1;Y++)for(let le=-1;le<=1;le++){let Ie=Re.get((ue+Y)*4096+Me+le);if(Ie!==void 0){let _e=Y||le?.5:1;ne+=Ie*_e,ye+=_e}}return ye?Math.max(0,ne/ye-He.dot(re)):0}},E=v(B,.35),b=v(new j(.1,1,.05),.45),x=r.map(se=>({c:new j(...se.c),r:new j(...se.r)})),i=se=>{let ge=-1e9,re=w.clone();for(let ce of x){let pe=se.clone().sub(ce.c).divide(ce.r),Re=1-pe.length();Re>ge&&(ge=Re,re=pe.divide(ce.r).normalize())}return re},y=se=>Object.assign(se.uniforms,{uSunG:{value:B},uTrunkSway:d.uTrunk,uTreeBase:d.uBase,uTreeHeight:d.uHeight,uGTime:u,uWindDir:{value:c.dir},uWindAdv:{get value(){return c.adv}},uRock:d.uFlutter,uPaintV:{value:f.tex},uPaintBox:{value:f.box},uShMatrix:s.matrix,uShMap:s.map,uShSize:s.size,uShOn:s.on,uShLite:s.lite}),I=[],C=[],S=[],T=[],R=[],L=[],M=[],Q=[],k=[];p.forEach((se,ge)=>{let re=new j().crossVectors(se.n,se.t).normalize(),ce=se.s*.4,pe=se.s*.55,Re=Math.exp(-.5*E(se.c)),ze=Math.exp(-.42*b(se.c)),He=i(se.c),ne=g[se.k].p,ye=vh(se.k),ue=se.cell%4/4,Me=(se.cell/4|0)/4,Y=.01,le=ge*4;for(let[Ie,_e,Qe,tt]of[[-1,-.15,0,0],[1,-.15,1,0],[1,1.85,1,1],[-1,1.85,0,1]])I.push(se.c.x+re.x*Ie*ce+se.t.x*_e*pe,se.c.y+re.y*Ie*ce+se.t.y*_e*pe,se.c.z+re.z*Ie*ce+se.t.z*_e*pe),C.push(ue+Y+Qe*(.25-2*Y),Me+Y+(1-tt)*(.25-2*Y)),S.push(Re,ze),T.push(se.c.x,se.c.y,se.c.z),R.push(se.seed),L.push(se.n.x,se.n.y,se.n.z),M.push(He.x,He.y,He.z),Q.push(ne.x,ne.y,ne.z,ye);k.push(le,le+1,le+2,le,le+2,le+3)});let D=new ot;D.setAttribute("position",new Te(I,3)),D.setAttribute("uv",new Te(C,2)),D.setAttribute("aLight",new Te(S,2)),D.setAttribute("aLeaf",new Te(T,3)),D.setAttribute("aSeed",new Te(R,1)),D.setAttribute("aLeafN",new Te(L,3)),D.setAttribute("aHull",new Te(M,3)),D.setAttribute("aClus",new Te(Q,4)),D.setIndex(k),D.computeBoundingSphere();let F=new lt({map:t,alphaTest:.5,side:nt});F.onBeforeCompile=se=>{y(se),se.vertexShader=`attribute vec2 aLight; attribute vec3 aLeaf; attribute float aSeed; attribute vec3 aLeafN; attribute vec3 aHull; attribute vec4 aClus;
      uniform vec3 uSunG; uniform mat4 uShMatrix; uniform sampler2D uPaintV; uniform vec4 uPaintBox;
      varying vec4 vShCoord; varying float vLit, vSky, vGlow, vUnder, vSeed, vPaint, vPW, vClus, vFar;
${Gc}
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
`+l+se.fragmentShader.replace("#include <map_fragment>",o).replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},F.customProgramCacheKey=()=>"grown-leaves-2";let z=new Be(D,F);z.name="GrownLeaves",z.castShadow=!0,z.renderOrder=1;let _=(se,ge)=>{let re=new Xr({depthPacking:Jr});return re.onBeforeCompile=ce=>{y(ce),ce.vertexShader=se(ce.vertexShader)},re.customProgramCacheKey=()=>ge,re};z.customDepthMaterial=_(se=>`attribute vec3 aLeaf; attribute float aSeed; attribute vec4 aClus;
${Gc}
`+se.replace("#include <project_vertex>",`
      { float h = clamp((aLeaf.y - uTreeBase) / max(uTreeHeight, 1.0), 0.0, 1.0);
        vec3 rel = transformed - aLeaf; float f = .10 * sin(uGTime * 3.1 + aSeed * 37.) * h;
        vec3 q = aLeaf + rel + vec3(0., f * rel.x, f * rel.z * .5);
        q = aClus.xyz + rockAbout(q - aClus.xyz, aClus.xyz, aClus.w);
        transformed = q + trunkShift(aLeaf.y); }
      #include <project_vertex>`),"grown-leaves-depth-v2");let H=[],G=[],N=[],P=[],O=[],K=[],U=[],q=[],W=new Float32Array(g.length);for(let se=1;se<g.length;se++)W[se]=W[g[se].parent]+g[se].p.distanceTo(g[g[se].parent].p);let V=A.uv.v0+A.uv.dv*(g[0].p.y-A.cutY),oe=A.uv.dv,te=A.uv.u0+.5,ae=new Int32Array(g.length).fill(-1);for(let se=e.hangFrom;se<g.length;se++){let ge=se;for(;ge>=e.hangFrom;)ge=g[ge].parent;ae[se]=ge}let $=(se,ge)=>[Math.exp(-.5*E(se)),Math.exp(-.42*b(se)),ge],ee=(se,ge,re,ce,pe,Re,ze)=>{let[He,ne]=$(se,re);for(let ye=0;ye<=ce;ye++){let ue=ye/ce*Math.PI*2,Me=[0,1,2].map(Y=>ge.u[Y]*Math.cos(ue)+ge.w[Y]*Math.sin(ue));ze.push(H.length/3),H.push(se.x+Me[0]*re,se.y+Me[1]*re,se.z+Me[2]*re),G.push(...Me),N.push(te+hh*ye/ce,pe),P.push(te+hh*ye/ce,pe),O.push(0),K.push(He,ne,re),U.push(...Re)}};for(let se=1;se<g.length;se++){let ge=g[se],re=ge.parent,ce=g[re];if(ge.p.distanceTo(ce.p)<1e-4)continue;let pe=ox(g,re,se),Re=Math.max(pe,ge.r),ze=Re>.15?16:Re>.08?12:Re>.03?6:4,He=[],ne=[],ye=ae[se]>=0?[g[ae[se]].p.x,g[ae[se]].p.y,g[ae[se]].p.z,vh(ae[se])]:[0,0,0,0];ee(ce.p,gh(g,re,se,0),pe,ze,V+oe*W[re],ye,He),ee(ge.p,gh(g,re,se,1),ge.kids.length?ge.r:ge.r*.12,ze,V+oe*W[se],ye,ne);for(let ue=0;ue<ze;ue++)q.push(He[ue],ne[ue],He[ue+1],He[ue+1],ne[ue],ne[ue+1])}let Z=e.junction,he=H.length/3;if(Z){let se=new j;for(let ge=0;ge<Z.count;ge++){se.fromArray(Z.P,ge*3);let[re,ce]=$(se,.25);H.push(Z.P[ge*3],Z.P[ge*3+1],Z.P[ge*3+2]),G.push(Z.N[ge*3],Z.N[ge*3+1],Z.N[ge*3+2]),N.push(Z.UV[ge*2],Z.UV[ge*2+1]),P.push(Z.UV2[ge*2],Z.UV2[ge*2+1]),O.push(Z.W[ge]),K.push(re,ce,.25),U.push(0,0,0,0)}for(let ge of Z.I)q.push(he+ge)}let fe=new ot;fe.setAttribute("position",new Te(H,3)),fe.setAttribute("normal",new Te(G,3)),fe.setAttribute("uv",new Te(N,2)),fe.setAttribute("aUv2",new Te(P,2)),fe.setAttribute("aBlend",new Te(O,1)),fe.setAttribute("aLight",new Te(K,3)),fe.setAttribute("aRock",new Te(U,4)),fe.setIndex(q),fe.computeBoundingSphere();let Ae=new lt({map:n||Object.assign(new To(new Uint8Array([140,110,80,255]),1,1),{needsUpdate:!0})});Ae.onBeforeCompile=se=>{y(se),Object.assign(se.uniforms,{uSceneSun:m,uSceneLive:h,uForkY:{value:g[0].p.y}}),se.vertexShader=`attribute vec3 aLight; attribute vec2 aUv2; attribute float aBlend; attribute vec4 aRock; uniform mat4 uShMatrix;
      varying vec4 vShCoord; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
${Gc}
`+se.vertexShader.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y);
        vNB = normalize(normal); vWB = P0; vSunB = aLight.x; vSkyB = aLight.y; vGirth = aLight.z; vUv2 = aUv2; vBlend = aBlend; vShCoord = uShMatrix * vec4(transformed, 1.); }
      #include <project_vertex>`),se.fragmentShader=`uniform vec3 uSunG, uSceneSun; uniform float uSceneLive, uForkY; varying float vSunB, vSkyB, vBlend, vGirth; varying vec3 vNB, vWB; varying vec2 vUv2;
`+l+se.fragmentShader.replace("#include <map_fragment>","vec3 barkTex = mix(texture2D(map, vMapUv).rgb, texture2D(map, vUv2).rgb, vBlend);").replace("#include <opaque_fragment>",`
      float shadow = meadowShadow();
      vec3 key = normalize(mix(vec3(.840, .242, .485), uSceneSun, uSceneLive));
      float fs = sceneFacing(vNB, key) * mix(1., shadow, uSceneLive);
      vec3 trunkLook = barkTex * vec3(.94, .94, .91) * mix(1., (.40 + .72 * fs) * sceneShadowContrast(fs), uSceneLive);
      float f = smoothstep(-.1, .7, dot(normalize(vNB), uSunG)) * vSunB * mix(1., shadow, .6);
      vec3 crownLook = (mix(vec3(.050, .044, .040), vec3(.30, .24, .17), f) + vec3(.02, .03, .045) * vSkyB)
                     * clamp(.95 + .30 * (dot(barkTex, vec3(.2126, .7152, .0722)) / .20 - 1.), .70, 1.25);
      outgoingLight = mix(trunkLook, crownLook, max(smoothstep(uForkY + .3, uForkY + 1.8, vWB.y), 1. - smoothstep(.04, .09, vGirth)));
      #include <opaque_fragment>`)},Ae.customProgramCacheKey=()=>"grown-bark-2";let ve=new Be(fe,Ae);ve.name="GrownBark",ve.castShadow=!0,ve.customDepthMaterial=_(se=>`attribute vec4 aRock;
${Gc}
`+se.replace("#include <project_vertex>",`
      { vec3 P0 = transformed;
        if (aRock.w > 0.) transformed = aRock.xyz + rockAbout(transformed - aRock.xyz, aRock.xyz, aRock.w);
        transformed += trunkShift(P0.y); }
      #include <project_vertex>`),"grown-bark-depth-v2");let me=new $t(.27,.42,1,10,1,!0),[Ce,De]=[new j(...A.base),g[0].p],Se=new Be(me,new lt({colorWrite:!1,depthWrite:!1}));Se.position.copy(Ce).lerp(De,.5),Se.scale.set(1,Ce.distanceTo(De),1),Se.quaternion.setFromUnitVectors(w,De.clone().sub(Ce).normalize()),Se.castShadow=!0,Se.name="GrownTrunkShadow";for(let se of[ve,z,Se])se.userData.shadowDynamic=!0;return console.info(`tree: grown, ${g.length} nodes (${g.length-e.hangFrom} hanging), ${p.length} leaves, ${q.length/3} bark triangles (${Z?Z.I.length/3:0} the fork's)`),[ve,z,Se]}var nx=843534932,rx=80,ax=20,sx=18,ix=18;function yh(e){let t=new DataView(e);if(t.getUint32(0,!0)!==nx)throw new Error("tree-grown.bin: not a grown tree (TRG2)");let n=t.getUint32(4,!0),o=t.getUint32(8,!0),r=[0,1,2].map(m=>t.getFloat32(12+m*4,!0)),a=m=>t.getFloat32(40+m*4,!0),s=t.getUint32(32,!0),l=t.getUint32(36,!0),d={cutY:t.getFloat32(24,!0),hangFrom:t.getUint32(28,!0),run:{u0:a(0),v0:a(1),dv:a(2)},treeBox:[[a(3),a(4),a(5)],[a(6),a(7),a(8)]],nodes:[],L:[],junction:null},{nodes:u,L:f}=d,A=rx;for(let m=0;m<n;m++,A+=ax){let h={p:new j(t.getFloat32(A,!0),t.getFloat32(A+4,!0),t.getFloat32(A+8,!0)),r:t.getFloat32(A+12,!0),parent:t.getInt32(A+16,!0),kids:[]};u.push(h),h.parent>=0&&u[h.parent].kids.push(m)}let c=m=>t.getInt8(A+m)/127;for(let m=0;m<o;m++,A+=sx)f.push({c:new j(r[0]+t.getInt16(A,!0)/1e3,r[1]+t.getInt16(A+2,!0)/1e3,r[2]+t.getInt16(A+4,!0)/1e3),n:new j(c(6),c(7),c(8)).normalize(),t:new j(c(9),c(10),c(11)).normalize(),s:.1+t.getUint8(A+12)/255*.4,cell:t.getUint8(A+13),seed:t.getUint8(A+14)/255,k:t.getUint16(A+16,!0)});if(s){let m=d.junction={count:s,P:new Float32Array(s*3),N:new Float32Array(s*3),UV:new Float32Array(s*2),UV2:new Float32Array(s*2),W:new Float32Array(s),I:new Uint16Array(l)};for(let h=0;h<s;h++,A+=ix){for(let g=0;g<3;g++)m.P[h*3+g]=r[g]+t.getInt16(A+g*2,!0)/1e3,m.N[h*3+g]=t.getInt8(A+6+g)/127;m.W[h]=t.getUint8(A+9)/255;for(let g=0;g<2;g++)m.UV[h*2+g]=t.getInt16(A+10+g*2,!0)/2048,m.UV2[h*2+g]=t.getInt16(A+14+g*2,!0)/2048}for(let h=0;h<l;h++,A+=2)m.I[h]=t.getUint16(A,!0)}return d.origin=r,d}var pa={x0:21.507,x1:37.507000000000005,y0:3.114,y1:21.114,trunk_base_world:[29.507,1.114,-3.097],painted_crown_extent_m:{dx:[-3.4000000000000004,6.9],dy:[4.3,15.2]},reference_trunk_base_px:[3013,1060],px_per_m:30.624,note:"V223: keep-probability of a leaf by its drawn (x, y) in the world; the painting crown relative to its own trunk base, placed on ours (scripts/crown_mask.py)"};var wh=`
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
`;var lx=ao.has("house"),Eh={front:4.24,rear:4.28};function bh(e,t,n,o,r,a,s){let l=u=>new t.Color(...u.map(f=>f/255)).convertSRGBToLinear(),d={uPlasterCenter:{value:new t.Vector3(...n.center)},uPlasterLit:{value:l(n.lit_srgb)},uFrontLit:{value:l(n.front_lit_srgb||n.lit_srgb)},uPlasterShade:{value:l(n.shade_srgb)},uRearShade:{value:l(n.rear_shade_srgb)},uPlasterMedian:{value:l(n.source_median_srgb)},uWearBounds:{value:new t.Vector4(...n.weathered_corners)},uSideTextureStrength:{value:n.side_texture_strength??.22},uGablePaint:{value:e.name.startsWith("WEB_HM_home_plaster_38")?1:0},uGableMedian:{value:l([127,128,110])},uPlasterSun:o,uPlasterLive:s,uLimeTile:Dn.lime,uShMatrix:r.matrix,uShMap:r.map,uShSize:r.size,uShOn:r.on,uShLite:r.lite,uHwOpen:gn.rect,uHwOpenSpan:gn.span,uHwOpenNo:gn.no,uHwOpenKind:gn.kind};e.onBeforeCompile=u=>{Object.assign(u.uniforms,d),u.vertexShader=`uniform mat4 uShMatrix; uniform vec4 uWearBounds; varying float vQuietSide; uniform vec3 uPlasterCenter; varying vec4 vShCoord;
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
`+ec+Ji+da+Ld+As+wh+a.replaceAll("vShCoord.xyz/vShCoord.w","plasterSh.xyz/plasterSh.w")+u.fragmentShader.replace("#include <opaque_fragment>",`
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
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"limewash-relief"}var fx={z:.958,top:4.55},Ax={z:.99,top:4.538};function Bh({v:e,tri:t,rod:n,grain:o,mark:r}){let a=$n[0],s=(a.x[0]+a.x[1])/2,l=9794382,d=7096885,u=5850422,f=12161886,A=(p,w,B,v,E)=>{t(p,w,B,E),t(p,B,v,E)};function c(p,w,B,v,E,b,x,i,y,I,C=!1){let S=L=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,Q])=>{let k=M*E/2,D=Q*b/2,F=p(w+k,B+D,v+L);return F.uv=C?[D+B,k+w+L,.8]:[k+w,D+B+L,.8],F}),T=S(0),R=S(x);o(L=>L.uv),A(...R,i),A(...T.slice().reverse(),y);for(let L=0;L<4;L++){let M=(L+1)%4;A(T[L],T[M],R[M],R[L],L===2?I:y)}o(null)}function m(p,w){let B=-6.91+.558*w,v=4.218,E=.683*w,b=(T,R=0)=>{let L=.043-R;return[p(B-L,v+R,T),p(B+L,v+R,T),p(B+L,v+.144,T),p(B-L,v+.144,T)]},x=b(.01),i=b(.244),y=b(.25,.005);for(let T of[0,1,3]){let R=(T+1)%4;o(L=>[L.z+E,(T?L.y:L.x)+.59*E,.8]),A(x[T],x[R],i[R],i[T],d),A(i[T],i[R],y[R],y[T],l)}let I=.33*Math.sin(w*2.64);o(T=>{let R=T.x-s-B,L=R/.038+I;return[E+1.6*R,.37*E+.87*(T.y-v)-.016*L*L,.9]});let C=y[0],S=y[3];for(let T=1;T<=4;T++){let R=y[0].clone().lerp(y[1],T/4),L=y[3].clone().lerp(y[2],T/4);A(C,R,L,S,l),C=R,S=L}o(null)}function h(){let p=(x,i,y)=>e(s+x,i,a.hinge[1]+y),B={x:s+-1.11,z:a.hinge[1]+.235,plate:r()};c(p,-1.11,1.58,.031,.094,.224,.052,u,4470061,f),B.arm=r(),n(p(-1.11,1.65,.054),p(-1.11,1.7,.235),.015,u),n(p(-1.11,1.7,.235),p(-1.11,1.636,.235),.012,f);let v=(x,i,y)=>p(-1.11+y*Math.cos(x*Math.PI/3),i,.235+y*Math.sin(x*Math.PI/3)),E=[[1.274,.005],[1.315,.083],[1.335,.094],[1.55,.115],[1.568,.141],[1.636,.034],[1.656,.023]];function b(x,i){for(let y=x;y<i;y++){let[I,C]=E[y],[S,T]=E[y+1];for(let R=0;R<6;R++)A(v(R,I,C),v(R,S,T),v(R+1,S,T),v(R+1,I,C),[u,f,R%2?16764800:16770722,u,7823428,f][y])}}B.hood=r(),b(3,6),B.glass=r(),b(2,3),B.cage=r();for(let x=0;x<6;x++)n(v(x,1.33,.095),v(x,1.556,.122),.007,u);B.foot=r(),b(0,2),B.end=r();for(let x=0;x<23;x++)m(p,x);return g(e,fx),B}function g(p,{z:w,top:B}){let v=-5.355,E=0;for(;v<8.285;){let b=Math.min(.36+.13*(.5+.5*Math.sin(E*2.39)),8.285-v),x=B+.006*Math.sin(E*1.73),i=.004*Math.sin(E*3.1+.6);c(p,v+b/2,(x+B-.08)/2,w-.03+i,b+.001,x-B+.08,.03,[10324588,10982517,9732452][E%3],8219731,11574396),v+=b,E++}c(p,1.465,B-.041,w-.1,13.2,.16,.012,3023128,3023128,3023128)}return{porch:h,rear:()=>g((p,w,B)=>e(2.93-p,w,-7.025-B),Ax)}}function Ih(e){for(let t=0;t<e.count;t++){let n=e.getZ(t),o=e.getY(t),r=Math.min(5.36-.8167*n,11.108+.8167*n)-.085;o>r&&o>4.3&&e.setY(t,r)}}var fr={y:[4.25,4.48],z:[-8.11,-7.76],x:[-4.89,7.82]},ys={v:.508,height:.056,run:.42};function Ch(e){let{position:t,uv:n}=e.attributes,o=e.index,r=new Set,a=new Set;for(let l=0;l<o.count;l+=3){let d=[o.getX(l),o.getX(l+1),o.getX(l+2)],u=d.every(f=>(t.getX(f)<-4.95||t.getX(f)>7.87)&&t.getY(f)>4.3&&n.getY(f)>.74&&n.getY(f)<.775);d.forEach(f=>(u?r:a).add(f))}let s=0;for(let l of r)if(!a.has(l)){let d=t.getX(l),u=t.getY(l),f=t.getZ(l),A=u+.8167*Math.abs(f+3.5125)-8.057,c=Math.min(1,Math.max(0,d<0?-4.98-d:d-7.91)/.4);n.setXY(l,f*ys.run,ys.v+ys.height*Math.min(1,Math.max(0,c>.9?.5+A*3.2:c*.5))),s++}return{count:s,shared:r.size-s}}function Sh(e){let{position:t,uv:n}=e.attributes,o=e.index,r=c=>{let m=t.getX(c),h=t.getY(c),g=t.getZ(c);return(m<fr.x[0]||m>fr.x[1])&&h>fr.y[0]&&h<fr.y[1]&&g>fr.z[0]&&g<fr.z[1]},a=c=>t.getX(c)>7.89&&t.getY(c)>.004&&t.getY(c)<.09&&t.getZ(c)>-5.85&&t.getZ(c)<-4.57,s=c=>t.getX(c)>7.88&&t.getX(c)<7.915&&t.getZ(c)>.705&&t.getZ(c)<.74&&t.getY(c)>3.9&&t.getY(c)<4.74,l=new Set,d=new Set,u=0,f=0;for(let c=0;c<o.count;c+=3){let m=[o.getX(c),o.getX(c+1),o.getX(c+2)];if(m.every(a)){for(let g=1;g<3;g++)o.setX(c+g,m[0]);u++}if(m.every(s)){for(let g=1;g<3;g++)o.setX(c+g,m[0]);f++}let h=m.every(r)?l:d;m.forEach(g=>h.add(g))}let A=0;for(let c of l)if(!d.has(c)){let m=t.getX(c),h=t.getY(c),g=t.getZ(c);n.setXY(c,(m+g)*ys.run,ys.v+ys.height*(h-fr.y[0])/(fr.y[1]-fr.y[0])),A++}return{count:A,shared:l.size-A,planks:u,ribbons:f}}function Mh(e,t,n,o,r,a=[]){let s=(x,i,y)=>new e.Vector3(x,i,y),l=[],d=[],u=[],f=[],A=null,c,m=null;function h(x,i,y,I){let C=new e.Color(I),S=l.length/3;m?.all&&m.push(S,S+1,S+2);for(let T of[x,i,y]){T.formNormal&&f.push([l.length/3,T.formNormal]),l.push(T.x,T.y,T.z);let R=T.formTint||C;d.push(R.r,R.g,R.b),A?u.push(...A(T)):u.push(0,0,0)}}function g(x,i,y,I){let C=i.clone().sub(x).normalize(),S=C.clone().cross(Math.abs(C.z)<.9?s(0,0,1):s(0,1,0)).normalize(),T=C.clone().cross(S),R=L=>S.clone().multiplyScalar(y*Math.cos(L*Math.PI/3)).addScaledVector(T,y*Math.sin(L*Math.PI/3));for(let L=0;L<6;L++){let M=R(L),Q=R(L+1),k=x.clone().add(M),D=i.clone().add(M),F=x.clone().add(Q),z=i.clone().add(Q);h(k,F,D,I),h(F,z,D,I),h(i,D,z,I)}}function p(x,i){let y=new e.BufferGeometry;y.setAttribute("position",new e.Float32BufferAttribute(l,3)),y.setAttribute("color",new e.Float32BufferAttribute(d,3)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere();for(let[S,T]of f)y.attributes.normal.setXYZ(S,T.x,T.y,T.z);f.length=0;let I=new e.MeshBasicMaterial({vertexColors:!0,side:e.DoubleSide});if(x===r&&(y.setAttribute("mill",new e.Float32BufferAttribute(u,3)),I.customProgramCacheKey=()=>"painted-sills",I.onBeforeCompile=S=>{S.uniforms.uTimber=tn(),S.vertexShader=`attribute vec3 mill; varying vec3 vMill;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMill=mill;`),S.fragmentShader=on+`varying vec3 vMill;
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          ${c?"if(vLantern.w<.5) ":""}diffuseColor.rgb=mix(diffuseColor.rgb,timberFinish(diffuseColor.rgb,vMill.xy,.68),vMill.z);`)}),x!==r&&(I.userData.glints=!0),n(I),x===r&&c&&Rc(I,c,!0),x!==r){let S=I.onBeforeCompile,T=I.customProgramCacheKey.bind(I);I.onBeforeCompile=(R,L)=>{S(R,L),R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`)},I.customProgramCacheKey=()=>T()+"-lever-catch"}let C=new e.Mesh(y,I);return C.name=i,C.userData.doorHardware=x!==r,C.userData.houseWarp=!0,C.userData.keepPainted=!0,C.receiveShadow=!0,x.add(C),m&&(C.userData.broad=m),m=null,l.length=d.length=u.length=0,C}for(let[x,i]of[o,t].entries()){if(!i)continue;let y=$n[x],I=y.x[1]-y.x[0],C=y.y[1]-y.y[0];m=[];let S=(T,R,L)=>s(y.x[0]+I*T,y.y[1]-C*R,L);for(let T of[!1,!0]){let z=function(G,N){let P,O=[];G.forEach(([U,q,W,V,oe],te)=>{let ae=G[Math.max(0,te-1)],$=G[Math.min(G.length-1,te+1)],ee=Math.atan2(ae[0]-$[0],$[2]-ae[2]),Z=s($[0]-ae[0],$[1]-ae[1],R*($[2]-ae[2])),he=($[3]-ae[3])/Math.max(1e-4,Z.length());Z.normalize();let fe=[],Ae=T?12947025:12883546;function ve(me){let Ce=Math.max(0,Math.cos(me-1.07));return new e.Color(Ae).multiplyScalar(oe*(.6+.31*Math.sin(me)+.66*Ce**16+.26*Math.cos(3*me+.5)**8))}for(let me=0;me<N;me++){let Ce=me*2*Math.PI/N,De=V*Math.cos(Ce),Se=V*Math.sin(Ce),se=s(D.x+U+De*Math.cos(ee),D.y+q+Se,L+R*(W+De*Math.sin(ee)));if(te>=9){let ge=s(Math.cos(Ce)*Math.cos(ee),Math.sin(Ce),R*Math.cos(Ce)*Math.sin(ee));se.formNormal=ge.addScaledVector(Z,-ge.dot(Z)-he).normalize(),se.formTint=ve(Ce)}fe.push(se)}if(O.push([]),P)for(let me=0;me<N;me++){let Ce=l.length/3;te===1&&(O[0][me]=Ce),O[te][me]=Ce+1;let De=(me+1)%N,Se=te>9?Ae:ve((me+.5)*2*Math.PI/N);V>0&&h(P[me],fe[me],fe[De],Se),h(P[me],fe[De],P[De],Se)}P=fe});let K=[1,9,13,15,17,20,G.length-1];for(let U=1;U<K.length;U++)for(let q=0;q<N;q+=6){let W=O[K[U-1]],V=O[K[U]],oe=(q+6)%N;m.push(W[q],V[q],V[oe],W[q],V[oe],W[oe])}},R=T?-y.side:y.side,L=T?y.inner:y.hinge[1],M=(G,N,P)=>S(G,N,L+R*P),Q=T?9856308:10975296,k=T?4599331:6899249,D=M(.823,.454,0),F=(G,N,P)=>{let[O,K]=[[-1,-.81],[-.68,-1],[.68,-1],[1,-.81],[1,.81],[.68,1],[-.68,1],[-1,.81]][G%8];return s(D.x+O*(.023-N),D.y+K*(.074-N)-.009,L+R*P)};m.all=!0;for(let G=0;G<8;G++){let N=F(G,0,.001),P=F(G+1,0,.001),O=F(G,.003,.005),K=F(G+1,.003,.005);h(N,P,O,Q),h(O,P,K,G<3?k:Q),h(O,K,M(.823,.454,.005),k)}m.all=!1,z([[0,0,0,.032,.32],[0,0,.006,.032,.37],[0,0,.009,.029,1.24],[0,0,.01,.026,.57],[0,0,.012,.025,1.15],[0,0,.014,.019,.68],[0,0,.017,.016,.45],[0,0,.021,.017,1.16],[0,0,.023,.013,.69],[0,0,.046,.012,.74],[-.003,0,.054,.012,.86],[-.009,.001,.061,.012,1],[-.018,.002,.064,.011,.87],[-.026,.003,.065,.013,1.22],[-.029,.003,.065,.013,.59],[-.034,.003,.065,.011,.86],[-.06,.001,.065,.012,1.08],[-.088,-.005,.065,.014,1],[-.106,-.007,.064,.014,.91],[-.117,-.006,.061,.013,.79],[-.124,-.004,.056,.011,1.1],[-.128,-.003,.05,.008,.79],[-.129,-.003,.046,0,.47]],24);for(let G of[.454-.052/C,.454+.069/C])g(M(.823,G,0),M(.823,G,.008),.005,Q),g(M(.82,G-6e-4,.0082),M(.826,G+6e-4,.0082),72e-5,k);let _=.454+.044/C;g(M(.823,_,.005),M(.823,_,.006),.0058,2431252),h(M(.823,_,.006),M(.818,_+.007,.006),M(.828,_+.007,.006),2431252),m.all=!0;let H=[M(.5,.151,.009),M(.555,.198,.009),M(.5,.245,.009),M(.445,.198,.009)];for(let G=0;G<4;G++)g(H[G],H[(G+1)%4],.008,G<2?k:Q);m.all=!1}m.all=!0;for(let T of[.17,.83]){let R=(M,Q,k)=>S(M,T+Q/C,y.hinge[1]+y.side*k),L=[[.011,-.034],[.083,-.034],[.235,-.014],[.253,-.024],[.284,0],[.253,.024],[.235,.014],[.083,.034],[.011,.034]];for(let M=0;M<L.length;M++){let Q=L[M],k=L[(M+1)%L.length];h(R(.063,0,.017),R(...Q,.014),R(...k,.014),M<4?6047028:5455405),h(R(...Q,0),R(...k,0),R(...k,.014),3155234),h(R(...Q,0),R(...k,.014),R(...Q,.014),M<4?9729101:3155234)}m.all=!1;for(let M of[.061,.137,.25]){g(R(M,0,.014),R(M,0,.019),.011,5322530),g(R(M,0,.019),R(M,0,.023),.009,11700563),g(R(M,0,.023),R(M,0,.024),.0068,14858102);let Q=.0028*Math.sin(38*M);g(R(M-.004,-Q,.0241),R(M+.004,Q,.0241),96e-5,5255716)}m.all=!0,g(R(.018,-.059,.016),R(.018,.059,.016),.015,4469796)}p(i,y.id+"_lever")}let w=x=>{let i=x.geometry.boundingBox;return i.max.x-i.min.x<i.max.z-i.min.z?"gable":i.min.z>-3.52?"front":"rear"},B=0;function v(x,i,y,{door:I,pair:C,wall:S,underEave:T,sunk:R=0}){let L=i/2,M=y/2,Q=I?.092:.066,k=[4601385,11045210,7760717,11835493,5589042];function D(H,G,N,P,O,K,U,q=k){let W=O/2,V=Math.min(.011,W*.42),oe=[[-W,K],[-W,U-V],[-W+V,U],[W-V,U],[W,U-V],[W,K]],te=++B*.381;function ae(Z){return oe.map(([he,fe])=>{let Ae=H?x(G+he,N+Z,fe):x(G+Z,N+he,fe);return Ae.boardUV=[Z+te,he+fe*.46+te*.37,1],Ae})}let $=ae((H?-1:1)*P/2),ee=ae((H?1:-1)*P/2);A=Z=>Z.boardUV;for(let Z=0;Z<5;Z++)h($[Z],$[Z+1],ee[Z],q[Z]),h(ee[Z],$[Z+1],ee[Z+1],q[Z]),Z>0&&Z<5&&(h($[0],$[Z],$[Z+1],6047541),h(ee[0],ee[Z],ee[Z+1],7559744));A=null}let F=[3615524,7821113,5325358,8874305,4272676],z=L+(I?.006:-.025),_=2*(z+Q);for(let H of[-1,1]){let G=H*(z+Q/2);D(!0,G,0,y,Q,-.028,.053-R),D(!0,H*(z+.008),0,y,.016,.049,.067,F);for(let N of[M-.072,.082-M])g(x(G,N,.05),x(G,N,.058),.007,5193004)}if(T)S==="front"?(D(!1,0,M+.028,_,.056,-.026,.065),B+=2,D(!1,0,M+.064,_+.056,.022,.008,.094,F)):(B+=3,D(!1,0,M+.069,_+.104,.022,.008,.118,F));else{if(D(!1,0,M+.031,_,.062,-.026,.064),D(!1,0,M+.069,_+.044,.018,-.019,.077,F),D(!1,0,M+.095,_+.106,.034,-.025,I?.16:.108),C&&D(!0,0,0,y,.082,-.012,.063),I||C)return;D(!1,0,M+.117,_+.119,.013,.008,.116,F)}for(let H of[-M*.685,M*.67]){let G=z-.011;g(x(G,H-.042,.071),x(G,H+.042,.071),.012,5784622),g(x(G,H+.028,.071),x(G,H+.043,.071),.013,12095838)}if(S==="front"){D(!1,0,-M-.026,_,.055,-.026,.053);return}D(!1,0,-M-.063,_-.071,.072,-.032,.054,F),D(!1,0,-M-.015,_+.102,.049,-.036,.157),D(!1,0,-M-.047,_+.067,.017,.021,.135,F);for(let H of[-1,1]){let G=H*(L-.053),N=[[-.055,.04],[-.055,.13],[-.082,.13],[-.11,.084],[-.178,.061],[-.178,-.016]],P=U=>N.map(([q,W])=>x(G+U*.025,q-M,W)),O=P(-1),K=P(1);for(let U=1;U<O.length;U++)h(O[U-1],K[U-1],O[U],5323305),h(K[U],K[U-1],O[U],6769974),U>1&&(h(O[0],O[U-1],O[U],5654063),h(K[0],K[U-1],K[U],8480330))}}let E=Bh({v:s,tri:h,rod:g,grain:x=>{A=x},mark:()=>l.length/3}),b={};for(let x of[...a].sort((i,y)=>w(i).localeCompare(w(y)))){let k=function(F,z,_,H,G){let N=_*.5,P=[[-H,-.003],[-H,G-.005],[-H*.65,G],[H*.65,G],[H,G-.005],[H,-.003]],O=P.map(([q,W])=>F?Q(z+q,-N,W):Q(-N,z+q,W)),K=P.map(([q,W])=>F?Q(z+q,N,W):Q(N,z+q,W)),U=F?[5850677,11963478,8875340,7689017,4732968]:[4732968,6900789,9466704,13609586,9598543];for(let q=0;q<5;q++)h(O[q],O[q+1],K[q],U[q]),h(K[q],O[q+1],K[q+1],U[q])},i=w(x),y=b[i]??={start:l.length/3,count:0};if(!y.count&&(i==="front"&&o||i==="rear"&&t)){i==="front"?c=E.porch():E.rear();let F=$n[i==="front"?0:1];v((z,_,H)=>s((F.x[0]+F.x[1])/2+F.side*z,(F.y[0]+F.y[1])/2+_,F.hinge[1]+F.side*H),F.x[1]-F.x[0],F.y[1]-F.y[0],{door:!0,sunk:i==="rear"?.035:0})}let I=x.geometry.boundingBox,C=I.getCenter(s()),S=I.getSize(s()),T=S.z>S.x,R=T?s(Math.sign(C.x-1.47),0,0):s(0,0,Math.sign(C.z+3.52)),L=s(0,1,0).cross(R),M=Math.max(S.x,S.z),Q=(F,z,_)=>C.clone().addScaledVector(L,F).addScaledVector(R,_).setY(C.y+z);g(Q(-.038,.005,.036),Q(.022,.005,.036),.009,6705206),g(Q(.018,.005,.036),Q(.03,.028,.04),.01,11962696),k(!0,0,.94*S.y,.016*M,.026),k(!1,0,.91*M,.009*S.y,.02);for(let F of[-1,1])k(!0,F*.452*M,.94*S.y,.012*M,.022),k(!1,F*.462*S.y,.92*M,.008*S.y,.023);i==="rear"&&C.y<2.4&&C.x>3?C.x<4.666&&v((F,z,_)=>Q(F-M*.5,z,_),2*M,S.y,{pair:!0}):v(Q,M,S.y,{wall:i,underEave:!T&&C.y>2.4}),y.count=l.length/3-y.start}l.length&&(p(r,"window_beads").userData.sashRanges=b)}var{sin:li,cos:N0,PI:ux,hypot:kh,abs:Rh,min:dx,max:Th,floor:Oc}=Math,ws=2*ux,Es=[10,-1],Wc={near:320,far:520,last:46},hx=[[10.75,15.08,3.3],[-8.9,-18.1,2.6]],Qh=[12890517,11904138,13812648,11117204,12558983,10724766,11776938,11575175],mx=[28,14,7],px=(e,t,n)=>{let o=dx(1,Th(0,(n-e)/(t-e)));return o*o*(3-2*o)};function gx(e,t){if(hx.some(([r,a,s])=>kh(e-r,t-a)<s))return 0;let n=e-pt.centre[0],o=t-pt.centre[1];return Rh(n*pt.axis[0]+o*pt.axis[1])<3.4&&Rh(o*pt.axis[0]-n*pt.axis[1])<.95?0:px(-.42,.55,.62*li(.41*e+.57*t+1.1)+.38*li(1.13*t-.74*e+2.3))}function Dh(e,t,n=()=>!1,o=!1,r=()=>!1){let a=4580,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=[],d=[],u=[],f=[],A=[],c=new Map,m=new ct,h=(i,y)=>Oc(i)*512+Oc(y),g=(i,y,I)=>{for(let C=-1;C<=1;C++)for(let S=-1;S<=1;S++)for(let[T,R,L]of c.get(h(i+C,y+S))||[])if(kh(i-T,y-R)<.86*(I+L))return!0;return!1},p=0,w=0,B=0;function v(i,y,I){let C=e(i,y);if(C==null||C<t-.055-.3*I||C>t+.075||n(i,y,I)||g(i,y,I))return!1;let S=h(i,y);c.has(S)||c.set(S,[]),c.get(S).push([i,y,I]);let T=I>.14,R=mx[T?0:I>.045?1:2]-(o&&I>.045?T?6:2:0),L=T?o?6:9:I>.045?3:2,M=s()*ws,Q=.6+.34*s(),k=I*(T?.36+.3*s():.34+.3*s()),D=[s()*ws,s()*ws,s()*ws],F=[.04+.08*s(),.03+.05*s(),.05*s()],z=(s()-.5)*.7,_=[(s()-.5)*.34,(s()-.5)*.34],H=N0(M),G=li(M),N=l.length/3,P=m.set(Qh[Oc(s()*Qh.length)]).multiplyScalar(.82+.3*s()).toArray(),O=(p+B)*.618034%1;return r(i,y,I)?(B++,!0):(Bc(bc({lobes:D,deep:F,lean:z,off:_,big:T}),R,L,N,(K,U,q)=>{let W=I*K,V=I*Q*q;l.push(i+H*W-G*V,C+k*U,y+G*W+H*V),d.push(...P),u.push(I),f.push(O,U)},A,T?1:.9),p++,I>.14&&w++,!0)}let E=null;for(let i=0;i<ws;){let y=N0(i),I=li(i),C=E===null?12:Th(12,E-3),S=C;for(;S<60;){let F=e(Es[0]+y*S,Es[1]+I*S);if(F==null||F<t)break;C=S,S+=.4}if(S>=60){i+=.02,E=null;continue}for(let F=0;F<7;F++){let z=(C+S)/2,_=e(Es[0]+y*z,Es[1]+I*z);_!=null&&_>=t?C=z:S=z}E=C;let T=Es[0]+y*C,R=Es[1]+I*C,L=gx(T,R),M=.3+.34*s();if(i+=M/C,s()>.72*L)continue;let Q=(F,z)=>[T-I*F+y*z,R+y*F+I*z],k=s();if(L>.3&&k<.12){let F=.15+.19*s()**1.5,z=Q(0,.1+.55*s());if(v(...z,F))for(let _=0;_<3;_++){let H=s()*ws,G=.03+.07*s()**2;v(z[0]+N0(H)*(F+G)*1.02,z[1]+li(H)*(F+G)*1.02,G)}}let D=Oc((o?.5:1)*(1+3.4*L));for(let F=0;F<D;F++)v(...Q((s()-.5)*.9,-.32+1.15*(s()+s())/2),(o?.03:.018)+.1*s()**2.4)}let b=new ot;for(let[i,y,I]of[["position",l,3],["color",d,3],["girth",u,1],["worn",f,2]])b.setAttribute(i,new Te(y,I));b.setIndex(A),b.computeVertexNormals();let x=new Be(b,new lt({vertexColors:!0}));return x.name="shore_stones",x.userData.stones=p,x.userData.boulders=w,vx(x.material,t),x}function vx(e,t){e.customProgramCacheKey=()=>"worn-stones",e.onBeforeCompile=n=>{n.vertexShader=`attribute float girth; attribute vec2 worn; varying vec3 vWorn, vWornAt, vWornN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vWorn = vec3(worn, girth); vWornAt = position; vWornN = normal;
      { float away = distance(position, cameraPosition); transformed.y -= (girth * .95 + .03) * smoothstep(${Wc.near}., ${Wc.far}., away * max(1. / girth, ${(Wc.far/Wc.last).toFixed(2)})); }`),n.fragmentShader=`varying vec3 vWorn, vWornAt, vWornN;
`+ls+n.fragmentShader.replace("#include <color_fragment>",`
      diffuseColor.rgb = wornStone(vColor.rgb, vWornAt, normalize(vWornN), cameraPosition, vWorn, ${t.toFixed(4)});`)}}function zh(e,t){let n=e.index,o=e.attributes.position;if(!n)return 0;let r=new Map,a=[],s=new Int32Array(o.count);for(let v=0;v<o.count;v++){let E=[o.getX(v),o.getY(v),o.getZ(v)],b=E.map(x=>Math.round(x*1e4)).join();r.has(b)||(r.set(b,a.length),a.push(E)),s[v]=r.get(b)}let l=a.length,d=(v,E)=>v<E?v*l+E:E*l+v,u=new Map;for(let v=0;v<n.count;v+=3)for(let E=0;E<3;E++){let b=s[n.getX(v+E)],x=s[n.getX(v+(E+1)%3)];b!==x&&u.set(d(b,x),(u.get(d(b,x))||0)+1)}let f=[...u].filter(([,v])=>v===1).map(([v])=>[Math.floor(v/l),v%l]),A=[...new Set(f.flat())],c=new Map;for(let[v,E]of f){let b=a[v],x=a[E].map((I,C)=>I-b[C]),i=Math.hypot(...x);if(i<2*.004)continue;let y=[];for(let I of A){let C=[a[I][0]-b[0],a[I][1]-b[1],a[I][2]-b[2]],S=(C[0]*x[0]+C[1]*x[1]+C[2]*x[2])/i/i;S*i<.004||(1-S)*i<.004||Math.hypot(C[0]-S*x[0],C[1]-S*x[1],C[2]-S*x[2])<.001&&y.push(I)}y.length&&c.set(d(v,E),y)}if(!c.size)return 0;let m=[],h=[...s],g=[],p=v=>a[h[v]],w=v=>{for(let E=0;E<3;E++){let b=v[E],x=v[(E+1)%3],i=v[(E+2)%3],y=p(b),I=p(x),C=c.get(d(h[b],h[x]))||c.get(v.cut?.[E]);if(!C)continue;let S=I.map((_,H)=>_-y[H]),T=S[0]**2+S[1]**2+S[2]**2,R=_=>((a[_][0]-y[0])*S[0]+(a[_][1]-y[1])*S[1]+(a[_][2]-y[2])*S[2])/T,L=C.map(_=>[R(_),_]).filter(([_])=>_>1e-4&&_<1-1e-4).sort((_,H)=>_[0]-H[0]);if(!L.length)continue;let[M,Q]=L[L.length>>1],k=o.count+m.length,D=v.cut?.[E]??d(h[b],h[x]);m.push([b,x,M]),h.push(Q);let F=[b,k,i],z=[k,x,i];F.cut=[D,void 0,v.cut?.[(E+2)%3]],z.cut=[D,v.cut?.[(E+1)%3],void 0],w(F),w(z);return}g.push(v[0],v[1],v[2])};for(let v=0;v<n.count;v+=3)w([n.getX(v),n.getX(v+1),n.getX(v+2)]);let B=o.count+m.length;for(let[v,E]of Object.entries(e.attributes)){let b=E.itemSize,x=new t(new E.array.constructor(B*b),b,E.normalized);for(let i=0;i<o.count;i++)for(let y=0;y<b;y++)x.setComponent(i,y,E.getComponent(i,y));m.forEach(([i,y,I],C)=>{let S=o.count+C;for(let T=0;T<b;T++)x.setComponent(S,T,v==="position"?a[h[S]][T]:x.getComponent(i,T)*(1-I)+x.getComponent(y,T)*I)}),e.setAttribute(v,x)}return e.setIndex(new t(new(B>65535?Uint32Array:Uint16Array)(g),1)),m.length}function _h(e){let t=e.index,n=e.attributes.position;if(!t)return 0;let o=new Map,r=Int32Array.from({length:n.count},(f,A)=>A),a=f=>{for(;r[f]!==f;)f=r[f]=r[r[f]];return f};for(let f=0;f<n.count;f++){let A=[n.getX(f),n.getY(f),n.getZ(f)].map(c=>Math.round(c*1e3)).join();o.has(A)?r[a(f)]=a(o.get(A)):o.set(A,f)}for(let f=0;f<t.count;f+=3){let A=a(t.getX(f));r[a(t.getX(f+1))]=A,r[a(t.getX(f+2))]=A}let s=new Map;for(let f=0;f<t.count;f+=3){let A=a(t.getX(f)),c=s.get(A)||s.set(A,{n:0,lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]}).get(A);c.n++;for(let m=0;m<3;m++){let h=t.getX(f+m);[n.getX(h),n.getY(h),n.getZ(h)].forEach((g,p)=>{c.lo[p]=Math.min(c.lo[p],g),c.hi[p]=Math.max(c.hi[p],g)})}}let l=f=>{let A=s.get(f),[c,m,h]=A.hi.map((g,p)=>g-A.lo[p]);return A.n<=24&&c<.4&&h<.4&&c>.1&&h>.1&&m>4},d=[];for(let f=0;f<t.count;f+=3)l(a(t.getX(f)))||d.push(t.getX(f),t.getX(f+1),t.getX(f+2));let u=(t.count-d.length)/3;return u&&e.setIndex(new t.constructor(new t.array.constructor(d),1)),u}var Lh={waterLevel:.02,polygon:[[-7.987894694399442,-22.549935341269553],[-7.9771248615490435,-22.70002537855673],[-7.956132778892359,-22.841797932956577],[-7.9154523742137695,-22.997999377431473],[-7.867172068752532,-23.131831141397704],[-7.828849046631001,-23.2164294842829],[-7.75160247476648,-23.35458339250706],[-7.641948295944461,-23.51343848504676],[-7.514208167223112,-23.64982440836896],[-7.336780399498208,-23.79168626844341],[-7.107035874805265,-23.949429633356683],[-7.078409245022858,-23.94180337429376],[-6.99611732992006,-23.680307416175722],[-6.972159842021256,-23.593489317509714],[-6.940715121485183,-23.44358450252468],[-6.92589407647665,-23.26455149443727],[-6.929736836264584,-23.168526754231056],[-6.942886506066648,-23.032273676371776],[-6.973367385879903,-22.868357359752338],[-7.001719549127445,-22.77114103295838],[-7.043137963754038,-22.65590984496234],[-7.0871245666938485,-22.557976906402487],[-7.173073877334716,-22.406881644748765],[-7.240863331073182,-22.306325083134613],[-7.3325329328049635,-22.195155241179748],[-7.388805444456387,-22.138347527698798],[-7.519572131189774,-22.02806122001669],[-7.8229065805350695,-21.796120778863962],[-7.845394800355291,-21.80435338801289],[-7.94134316677993,-22.177827766216243],[-7.9742718719461765,-22.335138472207138],[-7.987497899897865,-22.462030493944205]],center:[-7.456798273348511,-22.890403912711033]};var P0={center:[-1.7501424551010132,3.8930039405822754,-4.386573791503906],lit_srgb:[231,212,193],shade_srgb:[65,69,61],source_median_srgb:[241,236,227],changed_foot_faces:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940,4063,4067,4068,4072,4073,4077,4223,4224,4225,4226,4227,4229,4230,4231,4234,4235,4236,4414,4415,19439,19440,19441],weathered_corners:[-4.984452296074341,-.7439188854702072,7.915547703925659,7.7821],texture_source:"reference/textures/facade/whole-house-oil-v171.png",rear_shade_srgb:[124,119,103],front_lit_srgb:[222,190,165],side_texture_strength:.22};var Uc={materials:{WEB_HM_home_window_4:{reflection:.94,blur:1},WEB_HM_home_window_18:{reflection:1.02,blur:.92},WEB_HM_home_window_19:{reflection:.52,blur:1.25,interior:0},WEB_HM_home_window_20:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_21:{reflection:1.05,blur:.8,interior:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_22:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_23:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_24:{reflection:1.05,blur:1,frontGlazing:1,frontDaylight:0,interior:0,blindOpening:0,sideCurtains:0,roomVariation:0,lift:.6},WEB_HM_home_window_25:{reflection:.84,blur:1.45},WEB_HM_home_window_32:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_33:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_34:{reflection:1.05,blur:.8,interior:0,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:0},WEB_HM_home_window_35:{reflection:1.05,blur:.8,interior:.94,roomVariation:-.025,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1},WEB_HM_home_window_36:{reflection:1.05,blur:.8,interior:.94,roomVariation:.045,blindOpening:0,frontDaylight:1,frontGlazing:1,sideCurtains:1}},views:{original:{label:"Front upper left \u2014 closed curtains",eye:[1.3976149559020996,5.089506149291992,2.7602779865264893],target:[-.7384145855903625,5.089506149291992,.9640572667121887],fov:50},gathered:{label:"Front upper middle \u2014 closed curtains",eye:[4.105578891932964,5.188506126403809,-.45997825264930725],target:[1.969549410045147,5.188506126403809,-2.256199389696121],fov:50},closed:{label:"Front upper right \u2014 closed curtains",eye:[6.437035083770752,5.152506351470947,-3.2324986457824707],target:[4.3010053634643555,5.152506351470947,-5.028719902038574],fov:50},cafe:{label:"Front lower left \u2014 parted curtains",eye:[1.4343006610870361,3.1015024185180664,2.7166526317596436],target:[-.7017291188240051,3.1015024185180664,.9204317927360535],fov:50},swept:{label:"Front lower right \u2014 parted curtains",eye:[6.428346157073975,3.058502435684204,-3.2221665382385254],target:[4.292316436767578,3.058502435684204,-5.018387317657471],fov:50},roller:{label:"Rear upper left \u2014 roller",eye:[-8.710698127746582,5.148006439208984,-7.430671691894531],target:[-6.3545379638671875,5.148006439208984,-5.449339389801025],fov:50},roman:{label:"Rear upper right \u2014 roman",eye:[-5.94320011138916,5.148006439208984,-10.721724510192871],target:[-3.587040424346924,5.148006439208984,-8.740392684936523],fov:50},privacy:{label:"Small side window \u2014 privacy",eye:[-5.303554058074951,5.439507007598877,3.4764301776885986],target:[-4.0807085037231445,5.439507007598877,2.022246837615967],fov:50},attic:{label:"Attic window \u2014 centered",eye:[4.003900057220459,7.463011093139649,-11.229307524108886],target:[2.372250324630737,7.463011093139649,-9.288982740783691],fov:50}}};var _r={points:[[-5.089419841766357,-7.194624722003937],[-5.43648081715508,-7.290950428933904],[-5.748990816535627,-7.428363466648519],[-6.038466831910721,-7.593168058219567],[-6.316425855283091,-7.771668426718831],[-6.558851281868285,-8.02407998877454],[-6.7608025342595734,-8.366365001993307],[-6.978364302466784,-8.68938999367238],[-7.22227557895765,-8.97978026500778]],width:.48,door_shift_local_x:-.7634999960743412,moved_vertices:1336};var we={about:"The Blender names the viewer depends on, by the role each plays. main.js reads them as M.* and carries no name of its own; tests/world-manifest.test.mjs checks every entry against web/island_world.glb, so a rename in Blender fails a test instead of the look.",nodes:{island:"WEB_island",meadow:"WEB_meadow",meadowTable:"WEB_meadow_table",house:"WEB_HM_home",tree:"WEB_HM_tree_og",water:"WEB_water"},materials:{housePaintRetint:"WEB_HM_home_paint_8",houseRearDoor:"WEB_HM_home_paint_9",houseRoofBoards:"WEB_HM_home_paint_0",houseRoofEdgeTrim:"WEB_HM_home_paint_39",houseSillFlowers:"WEB_HM_home_garden_37",doorStep:"WEB_HM_home_garden_27",chimneyFlue:"WEB_HM_home_paint_17",pier:"WEB_HM_shore_paint_1",boat:"WEB_HM_shore_paint_0",rope:"WEB_HM_shore_paint_2",ground:"WEB_island_mat",roofPaint1:"WEB_HM_home_paint_1",roofPaint2:"WEB_HM_home_paint_2"},prefixes:{housePart:"WEB_HM_home_",houseWindow:"WEB_HM_home_window_",housePlaster:"WEB_HM_home_plaster_",houseGarden:"WEB_HM_home_garden_",houseFlashing:"WEB_HM_home_flashing_",houseChimney:"WEB_HM_home_chimney_",treeTable:"WEB_tree_table_"},substrings:{house:"home",bench:"HM_bench",clothes:"clothes",bark:"IllustratedBark",leaf:"IllustratedLeaf",oil:"_Oil",petal:"petal"},optional:{about:"roles a world file may lack, the viewer handling both: the shipped crown's leaf cards leave the core with blender/scripts/remove_old_crown.py (V288; the grown tree's atlas is then web/tree-leaf-atlas.*)",substrings:["leaf"]}};function G0(e){return e.updateWorldMatrix(!0,!1),e.geometry.applyMatrix4(e.matrixWorld),Fh(e)}function Fh(e){return(e.parent?e.parent.matrixWorld.clone().invert():new et).decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),new dt().setFromObject(e)}async function Hh(e,t){let n=e.geometry,{position:o,normal:r,tangent:a}=n.attributes;if(!o||Object.keys(n.morphAttributes).length)return G0(e);e.updateWorldMatrix(!0,!1);let s=e.matrixWorld,l=new Ir().getNormalMatrix(s),d=new j,u=new dt;for(let f=0;f<o.count;f++)f%8192||await t(),d.fromBufferAttribute(o,f).applyMatrix4(s),o.setXYZ(f,d.x,d.y,d.z),u.expandByPoint(d.fromBufferAttribute(o,f));o.needsUpdate=!0;for(let f of[r,a])if(f){for(let A=0;A<f.count;A++)A%8192||await t(),d.fromBufferAttribute(f,A),f===r?d.applyNormalMatrix(l):d.transformDirection(s),f.setXYZ(A,d.x,d.y,d.z);f.needsUpdate=!0}return n.boundingBox=u,n.boundingSphere=u.getBoundingSphere(new Vt),Fh(e)}var qc=new URLSearchParams(location.search).has("embed")&&window.parent!==window,Nh=[],Ph=e=>{Nh.push(e)},io=e=>{for(let t of Nh)t(e);qc&&window.parent.postMessage({isola:"v1",...e},location.origin)},Bx={opening:!1};function Gh(e,t,n){return new Promise(o=>{let r=null,a=!1,s=()=>{clearTimeout(l),removeEventListener("message",d),o(r)},l=setTimeout(()=>{a||s()},2500);function d(u){u.origin!==location.origin||!u.data||(u.data.isola==="ack"?(a=!0,Bx.opening=!!u.data.opening):u.data.isola==="go"&&(u.data.world instanceof Blob&&(r=u.data.world),s()))}addEventListener("message",d),io({type:"hello",glb:e,build:t,bytes:n})})}function Oh(e){let t=e.geometry,{position:n,uv:o}=t.attributes;if(o?.count!==288||n.count!==o.count)return null;let r=Array.from({length:32},()=>new j),a=new Uint8Array(32),s=new j,l=new Fe(new Float32Array(o.count*3),3);for(let h=0;h<o.count;h++){let g=Math.round(31*o.getX(h));if(g<0||g>31)return null;o.getY(h)<.99&&(r[g].add(s.fromBufferAttribute(n,h).applyMatrix4(e.matrixWorld)),a[g]++)}if(a.some(h=>h!==8))return null;let d=new j(.006,0,.06),u=new Float32Array(32),f=new j,A=0,c=0,m=0;for(let h=0;h<r.length;h++){let g=Math.max(0,(h-2)/29),p=4*g*(1-g);r[h].multiplyScalar(1/a[h]).addScaledVector(d,Dt.smoothstep(g,.9,1)),h&&(s.subVectors(r[h],r[h-1]),u[h]=u[h-1]+s.length(),s.normalize(),f.addScaledVector(s,g-c),A+=s.y*(p-m)),c=g,m=p}if(Math.abs(A)<.01)return null;for(let h=0;h<o.count;h++){let g=Math.round(31*o.getX(h));l.setXYZ(h,Math.max(0,(g-2)/29),u[g],o.getY(h))}return t.setAttribute("cord",l),{eye:r[2],sag:f.divideScalar(A),tie:d}}var Wh=`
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
`;var{sin:bs,cos:Vc,PI:fi,abs:cn,min:co,max:Ot,hypot:Ai,floor:W0,sign:Ix}=Math,bt=(e,t,n)=>new j(e,t,n),qh={c:[-7.45679827,-22.89040391],axis:[.3278029,-.94474613]},Cx=1,Sx=2,Vh=3,Mx=4,Kh=5,Rx=6,Yh=7,jh=8,Jh=9,Xh=10,Qx=[[[.026,-.117],[.125,-.1072],[.226,-.106],[.32,-.1045],[.402,-.074],[.464,-.012],[.4985,.1]],[[.026,-.117],[.123,-.1065],[.221,-.105],[.313,-.1015],[.3925,-.071],[.4535,-.011],[.4862,.1016]],[[.026,-.113],[.1175,-.102],[.21,-.099],[.2965,-.0905],[.3695,-.0555],[.424,.0035],[.458,.1075]],[[.025,-.1025],[.1075,-.09],[.192,-.0855],[.269,-.07],[.332,-.031],[.378,.0255],[.412,.118]],[[.025,-.087],[.0955,-.0715],[.1675,-.0595],[.231,-.034],[.2785,.0105],[.311,.067],[.346,.136]],[[.028,-.06],[.0775,-.0365],[.127,-.01],[.163,.027],[.19,.0675],[.214,.11],[.25,.1635]]],kx={1:[[.985,-.054],[1.046,-.024],[1.098,.016],[1.143,.064],[1.18,.118],[1.211,.18],[1.238,.262]],"-1":[[-1,-.054],[-1.062,-.026],[-1.114,.008],[-1.16,.05],[-1.202,.098],[-1.236,.15],[-1.274,.215]]},Bs=e=>e<=0?0:e>=12?13:e+.5,Tx=[-1,...Array.from({length:11},(e,t)=>(t-5)*.19),1],$h=(e,t,n,o,r)=>t+.5*r*(n-e+r*(2*e-5*t+4*n-o+r*(3*(t-n)+o-e))),di=(e,t)=>{if(e<0){let o=di(0,t),r=di(1,t);return o.map((a,s)=>2*a-r[s])}if(e>12){let o=di(12,t),r=di(11,t);return o.map((a,s)=>2*a-r[s])}if(e===0||e===12){let o=kx[e?1:-1][t];return[o[0],.0175,o[1]]}let n=Qx[cn(e-6)][t];return[Tx[e],n[0],n[1]]},Dx=Array.from({length:7},(e,t)=>Array.from({length:15},(n,o)=>di(o-1,t))),xn=(e,t)=>{let n=co(12.99999,Ot(0,t*13)),o=co(11,Ot(0,n<1.5?0:W0(n-.5))),r=Bs(o),a=Bs(o+1),s=a-r,l=(n-r)/s,d=Dx[e],u=(f,A)=>{let c=f?Bs(f)-Bs(f-1):1.5,m=f<12?Bs(f+1)-Bs(f):1.5,h=(d[f+1][A]-d[f][A])/c,g=(d[f+2][A]-d[f+1][A])/m;return(h*m+g*c)/(c+m)};return[0,1,2].map(f=>{let A=d[o+1][f],c=d[o+2][f],m=u(o,f)*s,h=u(o+1,f)*s,g=l*l,p=g*l;return(2*p-3*g+1)*A+(p-2*g+l)*m+(3*g-2*p)*c+(p-g)*h})},zx=(e,t)=>e<0?xn(0,t).map((n,o)=>2*n-xn(1,t)[o]):e>6?xn(6,t).map((n,o)=>2*n-xn(5,t)[o]):xn(e,t),Ar=(e,t)=>{let n=co(5,W0(t)),o=t-n,r=[-1,0,1,2].map(a=>zx(n+a,e));return[0,1,2].map(a=>$h(r[0][a],r[1][a],r[2][a],r[3][a],o))},hi=(e,t)=>{let o=Ar(Ot(0,e-.004),t),r=Ar(co(1,e+.004),t),a=Ar(e,Ot(0,t-.05)),s=Ar(e,co(6,t+.05)),l=bt(r[0]-o[0],r[2]-o[2],r[1]-o[1]);return bt(s[0]-a[0],s[2]-a[2],s[1]-a[1]).cross(l).normalize().multiplyScalar(-1)},O0=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;xn(4,r)[0]<e?t=r:n=r}return(t+n)/2},ga=.027,Kc=(e,t,n=ga)=>{let o=Ar(e,t),r=hi(e,t);return bt(o[0]-r.x*n,o[2]-r.y*n,Ot(.004,o[1]-r.z*n))},ui=e=>{let t=0,n=1;for(let o=0;o<24;o++){let r=(t+n)/2;xn(6,r)[0]<e?t=r:n=r}return xn(6,(t+n)/2)},Lo={x:.48,w:.05,y:.058,t:.0175};function Zh(e=!1){let{put:t,index:n,mesh:o}=Wa(bt(1,1,1),e,900),[r,a]=qh.c,[s,l]=qh.axis,d=(B,v)=>v?bt(B.x*s-B.z*l,B.y,B.x*l+B.z*s):bt(r+B.x*s-B.z*l,.02+B.y,a+B.x*l+B.z*s),u=(B,v,E,b,x)=>x?n.push(B,E,v,B,b,E):n.push(B,v,E,B,E,b),f=(B,v)=>B*20+v,A=(B,v,E=0)=>{let b=Ot(0,co(1,(ui(Ot(-1.2,co(1.2,B)))[2]-v)/.2)),x=v<Lo.y-.01?.3*Ot(0,1-Ot(0,cn(cn(B)-Lo.x)-Lo.w)/.07):0,i=.26*Ot(0,co(1,(cn(B)-.8)/.25));return Ot(.25,1-.38*b-x-i*(.4+.6*b))},c=e?26:46,m=.0062;for(let B of[1,-1])for(let v=0;v<6;v++)for(let E of[0,1]){let b=e?[0,.5,1]:[0,.33,.67,1],x=[],i=E?[...b.map(y=>[y,-ga-m*.8*(1-y),0]),[1,-ga-m*.8,1]]:[[0,-.001,1],[0,m-.0014,1],...b.map(y=>[y+(y?0:.02),m*(1-y),0])];for(let[y,I,C]of i){let S=[];for(let T=0;T<=c;T++){let R=T/c,L=R,M=co(6,v+y),Q=Ar(L,M),k=hi(L,M),D=co(1,co(L,1-L)*14),F=E?I:I*D,z=bt(Q[0]+k.x*F,Q[2]+k.y*F,Ot(E?.003:0,Q[1]+k.z*F)),_=bt(0,1,0).addScaledVector(k,-k.y).normalize(),H=E?C?_.clone():k.clone().multiplyScalar(-1):C?_.clone().multiplyScalar(-1).addScaledVector(k,.35):k.clone();H.normalize(),z.z*=B,H.z*=B;let G=Q[0],N=(y-.5)*2,P=Ai(...xn(v+1,L).map((O,K)=>O-xn(v,L)[K]))/2;S.push(t(d(z),d(H,1),[G,N*P,C?1:0,f(E?Sx:Cx,v+(B<0?6:0))],[P,1,1.2,E?A(G,Q[2])*(C?.62:1):C?.5:1]))}x.push(S)}for(let y=0;y+1<x.length;y++){if(!E&&y===1)continue;let I=E&&y===x.length-2?B>0:B>0!=!!E;for(let C=0;C<c;C++)u(x[y][C],x[y+1][C],x[y+1][C+1],x[y][C+1],I)}}function h(B,v,E,b,x,{r:i=.004,caps:y=[1,1],shade:I=()=>1,h:C=null}={}){let S=e?1:2,T=4*(S+1),R=[],L=[];for(let z=0;z<=v;z++)L.push(E(z/v));let M=0,Q=L.map(([z,_],H)=>{let G=L[Ot(0,H-1)][0],N=L[co(v,H+1)][0],P=N.clone().sub(G).normalize(),O=_.clone().addScaledVector(P,-_.dot(P)).normalize();return[z,P,O,P.clone().cross(O)]}),k=L.reduce((z,_,H)=>z+(H?_[0].distanceTo(L[H-1][0]):0),0),D=(z,_)=>{let[H,G,N,P]=Q[z],[O,K]=C?C(z/v):[b,x],U=[],q=co(i,O*.8,K*.8),W=_?q*.45:0;for(let V=0;V<4;V++)for(let oe=0;oe<=S;oe++){let te=(V+oe/S)*fi/2,ae=[1,-1,-1,1][V],$=[1,1,-1,-1][V],ee=Vc(te),Z=bs(te),he=ae*(O-q-W)+ee*q,fe=$*(K-q-W)+Z*q,Ae=H.clone().addScaledVector(N,he).addScaledVector(P,fe),ve=N.clone().multiplyScalar(ee).addScaledVector(P,Z).addScaledVector(G,_*.8).normalize();U.push(t(d(Ae),d(ve,1),[M-k/2,he,fe,B],[O,K,k/2,I(Ae,ve)]))}return U},F=co(.0035,k/v*.3);for(let z=0;z<=v;z++)if(z&&(M+=L[z][0].distanceTo(L[z-1][0])),z===0&&y[0])R.push(D(0,-1)),Q[0][0]=Q[0][0].clone().addScaledVector(Q[0][1],F),R.push(D(0,0));else if(z===v&&y[1]){let _=Q[v][0].clone();Q[v][0]=_.clone().addScaledVector(Q[v][1],-F),R.push(D(v,0)),Q[v][0]=_,R.push(D(v,1))}else R.push(D(z,0));for(let z=0;z+1<R.length;z++)for(let _=0;_<T;_++)u(R[z][_],R[z][(_+1)%T],R[z+1][(_+1)%T],R[z+1][_]);for(let z of[0,1])if(y[z]){let _=R[z?R.length-1:0],[H,G]=Q[z?v:0],N=G.clone().multiplyScalar(z?1:-1),P=t(d(H),d(N,1),[(z?1:-1)*k/2,0,0,B],[b,x,k/2,I(H,N)]);for(let O=0;O<T;O++)z?n.push(P,_[O],_[(O+1)%T]):n.push(P,_[(O+1)%T],_[O])}}let g=bt(0,0,1),p=bt(0,1,0);{let B=[[-1.293,.292],[-1.288,.24],[-1.27,.18],[-1.236,.092],[-1.18,.008],[-1.1,-.048],[-1,-.084],[-.86,-.112],[-.66,-.138],[-.44,-.158],[-.22,-.172],[0,-.178],[.22,-.172],[.44,-.158],[.66,-.138],[.84,-.114],[.96,-.092],[1.052,-.052],[1.128,.012],[1.194,.102],[1.24,.19],[1.272,.27],[1.29,.335],[1.3,.392]],v=B.length-1,E=i=>{let y=co(v-1e-6,i*v),I=W0(y),C=y-I,S=R=>B[Ot(0,co(v,R))];return[0,1].map(R=>$h(S(I-1)[R],S(I)[R],S(I+1)[R],S(I+2)[R],C))},b=i=>.026+.012*Ot(0,co(1,(cn(i)-.8)/.3)),x=i=>{let y=E(Ot(0,i-.01)),I=E(co(1,i+.01)),C=Ai(I[0]-y[0],I[1]-y[1]);return[-(I[1]-y[1])/C,(I[0]-y[0])/C]};h(f(Yh,0),e?40:70,i=>{let y=E(i),I=x(i),C=b(y[0]);return[bt(y[0]+I[0]*C,y[1]+I[1]*C,0),g]},.0175,.03,{r:.006,h:i=>[.0175+.002*Ot(0,cn(i-.5)*2-.93)/.07,b(E(i)[0])]});for(let i of[1,-1])h(f(Yh,i>0?1:2),9,y=>{let I=i>0?1:0,C=y*5.9+.05,S=Ar(I,C);return[bt(S[0]-i*(.04-.006*y),S[2]+.012*(1-y),0),g]},.023,.016,{r:.004,shade:y=>A(y.x,y.y)})}[-.855,-.665,-.475,-.285,-.095,.095,.285,.475,.665,.855].forEach((B,v)=>{let E=O0(B);h(f(Vh,v),e?18:30,b=>{let x=b*2-1,i=cn(x)*5.88,y=Kc(E,i,ga+.0085);if(i<.9){let I=Kc(E,.9,ga+.0085);y.y=Ot(y.y,I.y)}return y.z*=Ix(x)||1,cn(x)<.02&&(y.z=0),[y,bt(1,0,0)]},.0115,.0062,{r:.003,caps:[0,0],shade:b=>A(b.x,b.y)})}),[[0,.83],[.106,.7],[-.106,.69],[.212,.47],[-.212,.48]].forEach(([B,v],E)=>{let b=x=>-.0585+.078*x*x+.002*bs(E*2.1);h(f(Mx,E),e?6:12,x=>{let i=(x*2-1)*v;return[bt(i+.008*bs(E*3),b(i),B*(1-.1*(i/v)**2)),g]},.048,.0065,{r:.0035,shade:(x,i)=>A(x.x,x.y+.03)*(i.y<-.3?.5:1)*(1-.22*Ot(0,(cn(x.z)-.2)/.06))})});for(let B of[1,-1])h(f(Vh,B>0?10:11),e?10:18,v=>{let E=(v*2-1)*.74,b=O0(E),x=3,i=6;for(let I=0;I<18;I++){let C=(x+i)/2;Ar(b,C)[2]<.029?x=C:i=C}let y=Kc(b,x,ga+.021);return y.y=.029,y.z*=B,[y,p]},.0125,.0065,{r:.003,shade:v=>A(v.x,v.y)});for(let B of[1,-1]){let v=O0(B*Lo.x),E=4,b=6;for(let i=0;i<18;i++){let y=(E+b)/2;Ar(v,y)[2]<Lo.y?E=y:b=y}let x=Kc(v,E,ga+.004).z;h(f(jh,B>0?1:0),12,i=>[bt(B*Lo.x,Lo.y+.003*Vc((i-.5)*fi),(i*2-1)*x),bt(1,0,0)],Lo.w,Lo.t,{r:.006,shade:(i,y)=>(y.y<-.3?.42:1)*(1-.34*Ot(0,(cn(i.z)-.28)/.13))});for(let i of[1,-1]){let y=ui(B*Lo.x);h(f(jh,2+(B>0?2:0)+(i>0?1:0)),6,I=>{let C=I*fi/2,S=y[2]-Lo.y-.012;return[bt(B*Lo.x,Lo.y+Lo.t+.004+S*(1-Vc(C))*.92,i*(x-.004-.07*(1-bs(C))+.01*I)),bt(1,0,0)]},.0095,.009,{r:.003,h:I=>[.0095,.007+.009*bs(I*fi)],shade:()=>.86})}}for(let B of[1,-1]){let v=(E,b,x)=>{let i=E,y=xn(6,i),I=hi(i,5.9),C=Ai(I.x,I.z)||1,S=bt(I.x/C,0,I.z/C);return bt(y[0]+S.x*b,y[2]+x,Ot(.012,y[1]+S.z*b)*B)};h(f(Kh,B>0?0:1),e?30:54,E=>{let b=hi(E,5.9),x=Ai(b.x,b.z)||1;return[v(E,-.0145,.0275),bt(b.x/x,.12,B*b.z/x)]},.0295,.0265,{r:.007,shade:(E,b)=>{let x=b.z*B<-.3;return b.y<-.4?.5:x?.74:1}}),h(f(Rx,B>0?0:1),e?30:54,E=>{let b=hi(E,5.8),x=Ai(b.x,b.z)||1;return[v(E,.0065,-.0165),bt(0,1,0).addScaledVector(bt(b.x/x,0,B*b.z/x),-.12)]},.0125,.0085,{r:.006,shade:(E,b)=>b.y<-.4?.72:1})}for(let[B,v,E]of[[1,.945,1.225],[-1,.93,1.262]]){let b=e?5:9,x=e?4:8,i=C=>Ot(.003,ui(B*C)[1]-.03),y=(C,S)=>ui(B*C)[2]+.03+.008*(1-S*S),I=[];for(let C=0;C<=b;C++){let S=v+(E-v)*C/b,T=[];for(let R=0;R<=x;R++){let L=R/x*2-1,M=C===0?.035*(1-L*L):.035*(1-L*L)*(1-C/b)**2;T.push(t(d(bt(B*(S+M),y(S,L),L*i(S))),d(bt(0,1,.06*L).normalize(),1),[B*(S+M),L*i(S),0,f(Jh,B>0?0:1)],[i(S),1,1.3,1-.3*Ot(0,cn(L)-.72)/.28]))}I.push(T)}for(let C=0;C<b;C++)for(let S=0;S<x;S++)u(I[C][S],I[C][S+1],I[C+1][S+1],I[C+1][S],B<0);h(f(Jh,B>0?2:3),e?6:12,C=>{let S=C*2-1;return[bt(B*(v+.035*(1-S*S)),y(v,S)-.01,S*(i(v)+.006)),p]},.0125,.007,{r:.004,shade:(C,S)=>S.y<-.3?.5:.95})}for(let B of[1,-1]){let E=ui(.15),b=E[2]+.054,x=B*(E[1]-.016);h(f(Kh,B>0?2:3),4,y=>[bt(.15+(y-.5)*.17,b+.0045,x),g],.023,.0085,{r:.005});let i=y=>{let I=(y-.5)*1.36*fi;return bt(.15+.024*bs(I)*(1+.1*cn(y-.5)*2),b+.052-.03*Vc(I),x)};h(f(Xh,0),e?9:16,y=>[i(y),g],.0052,.0046,{r:.0044}),h(f(Xh,1),2,y=>[bt(.15,b+.008+.016*y,x),g],.0064,.0064,{r:.006})}return o()}var em=`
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
`;var Bt={c:{value:new j(0,.02,0)},axis:{value:new ke(1,0)},level:{value:.02},heave:{value:0},roll:{value:0},pitch:{value:0},ready:!1};function tm(e,t={value:.02}){Bt.level=t,e.then(n=>{Bt.c.value.set(n.center[0],.02,n.center[1]);let o=0,r=[1,0];for(let a of n.polygon)for(let s of n.polygon){let l=s[0]-a[0],d=s[1]-a[1],u=l*l+d*d;u>o&&(o=u,r=[l,d])}Bt.axis.value.set(r[0],r[1]).normalize(),Bt.ready=!0}).catch(()=>{})}var Is=e=>2*Math.PI/e;function om(e,t=Bt.level.value){Bt.heave.value=t-.02+.02*Math.sin(e*Is(4.3))+.008*Math.sin(e*Is(3.1)+1.3),Bt.roll.value=.021*Math.sin(e*Is(4.7)+.7)+.009*Math.sin(e*Is(3.3)),Bt.pitch.value=.012*Math.sin(e*Is(3.9)+2)+.005*Math.sin(e*Is(5)+.4)}function nm(e,t,n){t.updateWorldMatrix(!0,!1);let o=n&&Oh(t),r={value:t.matrixWorld.clone().invert()},a=e.onBeforeCompile;e.onBeforeCompile=s=>{a&&a.call(e,s),Object.assign(s.uniforms,{uBoatC:Bt.c,uBoatAxis:Bt.axis,uBoatHeave:Bt.heave,uBoatRoll:Bt.roll,uBoatPitch:Bt.pitch,uBoatInv:r}),o&&Object.assign(s.uniforms,{uEye:{value:o.eye},uSag:{value:o.sag},uTie:{value:o.tie}}),n||(s.uniforms.uBoatSea=Bt.level);let l=o?"varying vec3 vLay;":n?"":"varying vec4 vHull, vOak, vOakHalf;";s.vertexShader=l+(o?"attribute vec3 cord; uniform vec3 uEye,uSag,uTie;":n?"":"attribute vec4 oak, oakHalf; uniform float uBoatSea;")+`uniform vec3 uBoatC; uniform vec2 uBoatAxis; uniform float uBoatHeave, uBoatRoll, uBoatPitch; uniform mat4 uBoatInv;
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
      }`),s.fragmentShader=l+(n?"":Ua+em)+s.fragmentShader.replace("#include <opaque_fragment>",(o?Uh:n?"":"outgoingLight=boatPaint(vOak,vOakHalf,vHull);")+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"boat-"+(o?"mooring":n?"rope":"hull-v482")}var{sin:ur,cos:Yc,PI:_x,abs:mi,min:rm,max:am}=Math,Gn=(e,t,n)=>new j(e,t,n),U0=_x*2,hr={s:[-2.735,2.7],t:.446,top:.342,thick:.058},On={t:.335,w:.083,y:[.118,.283]},dr={t:.372,w:.078,y:[.34,.418]},Lr={r:.086,top:.876,foot:-1.25},va={r:.097,top:.868,tie:.735},q0={s:.092,t:.052,foot:-1.15},Ko={s:.128,w:.04,y:[.04,.116],t:.7},sm=200,V0=150,K0=100,Lx=()=>{let e=[],[t,n]=hr.s,o=29,r=t,a=Array.from({length:o},(d,u)=>.15+.062*Sr(u+3)),s=Array.from({length:o-1},(d,u)=>.007+.01*Sr(u+71)),l=(n-t-s.reduce((d,u)=>d+u,0))/a.reduce((d,u)=>d+u,0);return a.forEach((d,u)=>{e.push({s:r+d*l/2,w:d*l/2,k:u}),r+=d*l+(s[u]||0)}),e};function im(e=!1){let{piece:t,bolt:n,put:o,index:r,mesh:a}=Wa(Gn(1,1,1),e,sm),[s,l]=pt.centre,[d,u]=pt.axis,f=Gn(d,0,u),A=Gn(-u,0,d),c=Gn(0,1,0),m=(v,E,b)=>Gn(s+d*v-u*E,b,l+u*v+d*E),h=1;for(let v of[-1,1])t(h++,m(hr.s[0]+.035,v*On.t,(On.y[0]+On.y[1])/2),m(hr.s[1]-.04,v*On.t,(On.y[0]+On.y[1])/2),c,(On.y[1]-On.y[0])/2,On.w,{rows:14,r:.012,dark:(E,b)=>E>.02?.62:b*v>0?.8:.92});h=10;for(let{s:v,w:E,k:b}of Lx()){let x=I=>Sr(b*7+I)-.5,i=hr.top-hr.thick/2+.004*x(1),y=hr.t;t(h++,m(v+.006*x(2),-y+.02*x(3),i+.003*x(4)),m(v-.006*x(2),y+.02*x(5),i-.003*x(4)),f,E,hr.thick/2,{rows:9,r:.009,dark:(I,C,S,T)=>mi(S)>y-.014?.5:(mi(T)>.5?.5:1)*(C>0?.55:1)*(1-.3*am(0,rm(1,(mi(S)-.25)/.05)))})}h=50;for(let v of[-1,1]){let E=v<0?.42:-.36,b=(dr.y[0]+dr.y[1])/2;for(let[x,i]of[[hr.s[0]-.012,E-.004],[E+.004,hr.s[1]+.012]]){let y=Sr(h*3)-.5;t(h++,m(x,v*dr.t+.006*y,b),m(i,v*dr.t-.006*y,b+.003*y),A,dr.w,(dr.y[1]-dr.y[0])/2,{rows:16,r:.013,dark:(C,S)=>S>.01?.66:1});let I=Math.round((i-x)/.85);for(let C=0;C<I;C++)n(m(x+(i-x)*(C+.5)/I+.05*(Sr(h*5+C)-.5),v*dr.t,dr.y[1]-6e-4),c,h*9+C-450)}}h=60;for(let v of[-1,1])for(let E of[-1,1])t(h++,m(v*pt.end[0],E*pt.end[1],q0.foot),m(v*pt.end[0],E*pt.end[1],On.y[0]+.004),f,q0.s,q0.t,{rows:6,r:.012,dark:(b,x,i)=>i>.52?.62:1});for(let v of[-1,1])t(h++,m(v*Ko.s,-Ko.t-.012*v,(Ko.y[0]+Ko.y[1])/2),m(v*Ko.s,Ko.t-.01*v,(Ko.y[0]+Ko.y[1])/2),f,Ko.w,(Ko.y[1]-Ko.y[0])/2,{rows:9,r:.01,dark:(E,b,x)=>mi(x)<.44?.52:1});let g=60;for(let v of[-1,1])for(let E of[-1,1])n(m(v*(Ko.s+Ko.w-4e-4),E*pt.middle,.078),f.clone().multiplyScalar(v),g++);h=K0;let p=[[.01,-.006],[-.008,.01]];[-1,1].forEach((v,E)=>t(h++,m(0,v*pt.middle,Lr.foot),m(p[E][0],v*pt.middle+p[E][1],Lr.top-.02*E),f,Lr.r,Lr.r,{round:!0,taper:.045,rows:14,r:.014,dark:(b,x,i)=>{let y=(Lr.foot+Lr.top)/2+i;return y<.42&&y>.1&&x*v<0?.74:1}}));let[w,B]=pt.mooring;t(h++,m(w,B,Lr.foot),m(w-.004,B+.006,va.top),f,va.r,va.r,{round:!0,taper:.03,rows:14,r:.016,dark:(v,E,b)=>{let x=(Lr.foot+va.top)/2+b;return mi(x-va.tie+.03)<.075?.66:1}});{let E=e?40:76,b=e?5:8,x=va.r*.985+.0135*.82,i=2.62,y=Math.atan2(.48-B,2.645-w),I=[],C=0,S=null,T=null;for(let M=0;M<=E;M++){let Q=M/E,k=y-Q*i*U0,D=Gn(w+Yc(k)*(x+.004*ur(Q*40)),B+ur(k)*(x+.004*ur(Q*40)),va.tie-.003-Q*i*.0135*1.92+.004*ur(k*2+1));I.push(D)}{let M=I[E],Q=y-i*U0,k=Gn(Yc(Q),ur(Q),0),D=Gn(ur(Q),-Yc(Q),0);for(let F=1;F<=10;F++){let z=F/10;I.push(M.clone().addScaledVector(k,.016*ur(z*2.4)).addScaledVector(D,.04*ur(z*1.6)).add(Gn(0,0,-.19*z*(.45+.55*z))))}}let R=[];I.forEach((M,Q)=>{let k=m(M.x,M.y,M.z),D=I[rm(Q+1,I.length-1)],F=I[am(Q-1,0)],z=m(D.x,D.y,D.z).sub(m(F.x,F.y,F.z)).normalize(),_=Gn(0,0,0);T=(T||c.clone()).addScaledVector(z,-(T||c).dot(z)).normalize(),_.crossVectors(z,T),S&&(C+=k.distanceTo(S)),S=k;let H=Q===I.length-1,G=Q>I.length-3?1.22:1;for(let N=0;N<b;N++){let P=N/b*U0,O=T.clone().multiplyScalar(Yc(P)).addScaledVector(_,ur(P));R.push(o(k.clone().addScaledVector(O,.0135*(H?.55:G)),O,[C,P,0,V0],[.0135,.0135,1,Q<E?.86:1]))}});for(let M=0;M+1<I.length;M++)for(let Q=0;Q<b;Q++){let k=R[M*b+Q],D=R[M*b+(Q+1)%b],F=R[(M+1)*b+Q],z=R[(M+1)*b+(Q+1)%b];r.push(k,D,F,D,z,F)}let L=(I.length-1)*b;for(let M=1;M+1<b;M++)r.push(R[L],R[L+M+1],R[L+M])}return a()}var Fx=`
vec3 pierWood(vec4 o,vec4 h,vec3 n,vec3 at,float sea){
  float id=floor(o.w+.5),px=length(fwidth(o.xyz)),near=1.-smoothstep(.0012,.0060,px),shade=mix(.30,1.,smoothstep(.2,1.,h.w));
  if(id>${sm-.5}){
    float a=o.z,rust=smoothstep(.40,.68,bnNoise(vec2(cos(a),sin(a))*o.y*150.+id*7.)),rim=smoothstep(.0190,.0200,o.y)*(1.-smoothstep(.0205,.0225,o.y));
    vec3 c=mix(vec3(.088,.070,.054),vec3(.104,.062,.036),rust)*(1.20-.30*smoothstep(.0,.020,o.y)); return c*(1.-.66*rim);
  }
  if(id>${V0-.5}&&id<${V0+.5}){
    float lay=o.x*150.+o.y*3.,st=abs(sin(lay*.5)),fine=1.-smoothstep(.9,2.6,fwidth(lay));
    vec3 c=vec3(.150,.093,.045)*(.82+.36*bnNoise(vec2(o.x*31.,o.y*2.))); return c*mix(.80,.42+.72*sqrt(st),fine)*shade;
  }
  bool round_=id>${K0-.5}&&id<${K0+9.5}, plank=id>9.5&&id<49.5, kerb=id>49.5&&id<59.5;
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
`+p0+Ua+Fx+o.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=pierWood(vOak,vOakHalf,vSceneNormal,vSceneWorld,uPierSea);
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pier-v701"}function lm(e,t){let{geometry:n}=e,{position:o,normal:r}=n.attributes;e.updateWorldMatrix(!0,!1);let a=e.matrixWorld.elements;if(Math.abs(a[1])+Math.abs(a[9])+Math.abs(a[4])+Math.abs(a[6])>.001||a[5]<=0)return;let s=1.538,l=.31,d=s+l,u=0;for(let f=0;f<o.count;f++){let A=o.getY(f)*a[5]+a[13];if(A>d||A<s-.002)continue;let c=o.getX(f)*a[0]+o.getZ(f)*a[8]+a[12],m=o.getX(f)*a[2]+o.getZ(f)*a[10]+a[14],h=s-t(c,m)+.045;if(!(h<=0||h>.61)){if(o.setY(f,o.getY(f)-h*(d-A)/(l*a[5])),r){let g=r.getX(f),p=r.getY(f)/(1+h/l),w=r.getZ(f),B=1/Math.max(1e-4,Math.sqrt(g*g+p*p+w*w));r.setXYZ(f,g*B,p*B,w*B)}u++}}return u&&(o.needsUpdate=!0,r&&(r.needsUpdate=!0),n.boundingBox=null,n.computeBoundingSphere()),u}function fm(e,t,n,o,r,a){let s=e.position,l=e._root3q,d=o.elements,u=s.array,f=l.array;if(!(u instanceof Int16Array&&s.normalized&&f instanceof Int16Array))return()=>null;let A=s.isInterleavedBufferAttribute?s.data.stride:s.itemSize,c=s.offset||0,m=n.x/32767,h=n.y/32767,g=n.z/32767,p=d[0]/32767,w=d[5]/32767,B=d[10]/32767,v=r<=2.04?[2.04]:[1,4,8];function E(b,x,i,y,I,C,S){for(let T=b;T<x;T++){let R=t[T],L=t[T+1];if(R===L)continue;let M=f[R*4+3]*(8/32767);if(!M)continue;let Q=d[12]+f[R*4]*p,k=d[13]+f[R*4+1]*w,D=d[14]+f[R*4+2]*B,F=(f[4*R]+32768>>11)*32+(f[4*R+2]+32768>>11),z=i[F];if(!z){z=new Float64Array(2+v.length*4);for(let U=0;U<z.length;U+=2)z[U]=1/0,z[U+1]=-1/0;i[F]=z,z.number=y.push(z)-1}S[T-b]=z.number,I[0]=Math.min(I[0],Q),I[2]=Math.min(I[2],D),C[0]=Math.max(C[0],Q),C[2]=Math.max(C[2],D);let _=0,H=0,G=0,N=0,P=0,O=0;for(let U=R*A+c,q=L*A+c;U<q;U+=A){let W=u[U],V=u[U+2];_=Math.min(_,W),H=Math.max(H,W),G=Math.min(G,V),N=Math.max(N,V);let oe=u[U+1];P=Math.min(P,oe),O=Math.max(O,oe)}let K=h*Math.min(1,M);z[0]=Math.min(z[0],k+P*K),z[1]=Math.max(z[1],k+O*K);for(let U=0;U<v.length;U++){let q=Math.min(M,v[U]),W=2+U*4;z[W]=Math.min(z[W],Q+_*m*q),z[W+1]=Math.max(z[W+1],Q+H*m*q),z[W+2]=Math.min(z[W+2],D+G*g*q),z[W+3]=Math.max(z[W+3],D+N*g*q)}}}return(b,x)=>{let i=[],y=v.map(()=>[]),I=[1/0,0,1/0],C=[-1/0,0,-1/0],S=new Uint16Array(x-b);E(b,x,[],i,I,C,S);for(let T of i)for(let R=0;R<v.length;R++){let L=new dt,M=2+R*4;L.min.set(T[M]-.39,T[0]-.19,T[M+2]-.39),L.max.set(T[M+1]+.39,T[1]+.02,T[M+3]+.39),y[R].push(L)}return{min:I,max:C,groups:y,knobs:a,tileOf:S}}}var Am={path_shale:.08,path_grass:.07,rod_fittings:.08},pi=[],Y0=new Vt;function um(e){return pi.length=0,e.traverse(t=>{t.isMesh&&Am[t.name]&&pi.push(t)}),pi}function Hx(e,t,n){let o=e.geometry;return o.boundingSphere||o.computeBoundingSphere(),Y0.copy(o.boundingSphere).applyMatrix4(e.matrixWorld),Y0.center.distanceTo(t)-Y0.radius>Am[e.name]*n}function dm(e,t,n,o=()=>null,r=()=>[],a=null,s=()=>null,l=()=>null){let d=new et,u=new ho,f=[],A=new et,c=new ho,m=new j,h=new ke,g=0,p=tc(new et);function w(){for(;f.length;)f.pop().isolaOccluded=!1}function B(x,i=!1){if(a)for(let y of a.bodies)y.mesh.isolaRanges=!i&&x>0&&y.shown?.[x-1]||null;for(let y of t)y.mesh.isolaRanges=x>0&&y.runs?.[x-1]?.live?y.runs[x-1]:null}let v=e.onBeforeRender,E=e.onAfterShadows,b=e.onAfterRender;return e.onBeforeRender=function(x,i,y){v.apply(this,arguments),g++;let I=n.bladeView!==!1&&!n.lodRangeOff&&y.isPerspectiveCamera&&!y.isArrayCamera;I&&u.setFromProjectionMatrix(d.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let C=I&&n.houseHides!==!1?o(y):null,S=I&&n.bankHides!==!1?l(y):null,T=S?C?{hides:M=>S.hides(M)||C.hides(M)}:S:C,R=I&&a?s(y):null;for(let M of t){let{mesh:Q,c:k,width:D}=M;if(!k.cells)continue;let F=(M.runs||=[])[g-1]||={starts:new Int32Array(k.cells.first.length),counts:new Int32Array(k.cells.first.length),count:0,live:!1};F.live=!n.lodRangeOff,!(!F.live||!Q.visible||Q.isolaOccluded)&&(A1(M,k.cells.groups[D],I&&Q.frustumCulled?u:null,Q.frustumCulled?T:null,F),!F.count&&I&&Q.frustumCulled&&(Q.isolaOccluded=!0,f.push(Q)))}let L=null;if(a)for(let M of a.bodies){let{mesh:Q}=M,k=M.shown||=[];I&&M.frame&&M.frame!==L&&(L=M.frame,c.setFromProjectionMatrix(A.copy(M.frame).invert().premultiply(d)),x?.getDrawingBufferSize&&n.roomLevels!==!1?(m.setFromMatrixPosition(y.matrixWorld).applyMatrix4(M.frame),m.grain=p1.px/(.5*y.projectionMatrix.elements[5]*x.getDrawingBufferSize(h).y)):m.grain=0),I&&Q.userData.early&&Q.visible&&Q.onBeforeRender(x,i,y);let D=I&&n.bodyRuns!==!1&&Q.visible&&!Q.isolaOccluded?a.pass(M,g-1,M.frame?c:u,M.indoors?R:M.house&&C?.solid?n.houseSelf===!1?null:C.self||null:C,M.frame?m:null):null;k[g-1]=D,D&&!D.count&&!Q.children.length&&(Q.isolaOccluded=!0,f.push(Q))}if(I&&pi.length&&x?.getDrawingBufferSize&&n.faint!==!1){m.setFromMatrixPosition(y.matrixWorld);let M=.5*Math.abs(y.projectionMatrix.elements[5])*(x.getRenderTarget()?.height||x.getDrawingBufferSize(h).y);for(let Q of pi)Q.visible&&!Q.isolaOccluded&&Hx(Q,m,M)&&(Q.isolaOccluded=!0,f.push(Q))}if(C?.solid)for(let{mesh:M,drift:Q}of r())M.visible&&!M.isolaOccluded&&M.geometry.boundingBox&&C.hides(p.local(M,Q))&&(M.isolaOccluded=!0,f.push(M));B(g,!0)},e.onAfterShadows=function(){w(),B(g),E&&E.apply(this,arguments)},e.onAfterRender=function(){b&&b.apply(this,arguments),g=Math.max(0,g-1),B(g)},()=>{w(),g=0,B(0)}}function jc(e){let t=Object.entries(e.attributes),n=e.attributes.position?.count||0;if(e.index||n<6||e.groups.length||Object.keys(e.morphAttributes).length||t.some(([,u])=>u.isInterleavedBufferAttribute||u.isInstancedBufferAttribute||u.isGLBufferAttribute||!u.array||u.count!==n))return e;let o=t.map(([,u])=>({bytes:new Uint8Array(u.array.buffer,u.array.byteOffset,u.array.byteLength),size:u.itemSize*u.array.BYTES_PER_ELEMENT})),r=new Int32Array(2**Math.ceil(Math.log2(n*2))).fill(-1),a=r.length-1,s=new(n>65535?Uint32Array:Uint16Array)(n),l=[],d=(u,f)=>{for(let{bytes:A,size:c}of o)for(let m=0,h=u*c,g=f*c;m<c;m++)if(A[h+m]!==A[g+m])return!1;return!0};for(let u=0;u<n;u++){let f=2166136261;for(let{bytes:c,size:m}of o)for(let h=u*m,g=h+m;h<g;h++)f=Math.imul(f^c[h],16777619);let A=(f^f>>>15)&a;for(;r[A]>=0&&!d(u,l[r[A]]);)A=A+1&a;r[A]<0&&(r[A]=l.length,l.push(u)),s[u]=r[A]}if(l.length>n*.9)return e;for(let[u,f]of t){let A=new f.array.constructor(l.length*f.itemSize);l.forEach((c,m)=>A.set(f.array.subarray(c*f.itemSize,(c+1)*f.itemSize),m*f.itemSize)),e.setAttribute(u,new Fe(A,f.itemSize,f.normalized))}return e.setIndex(new Fe(s,1)),e}var gi=-3.52,hm=.812,Jc=.28,Nx=.015,{abs:Px,floor:mm,max:Gx,min:pm,round:gm}=Math;function Ox(e){let t=wt.x[0]+.12,n=wt.x[1]-.12,o=pm(gi-wt.z[0],wt.z[1]-gi)-.12,r=gm((n-t)/Jc),a=gm((o-.06)/Jc),s=new j,l=[],d=[],u=[0,1].map(()=>new Float32Array((r+1)*(a+1)).fill(1/0));for(let[f,A]of e)for(let c=0;c<f.count;c++){s.fromBufferAttribute(f,c).applyMatrix4(A);let m=Px(s.z-gi),h=mm((s.x-t)/Jc),g=mm((m-.06)/Jc),p=s.y+hm*m,w=u[s.z>gi?1:0];for(let B of[h,h+1])for(let v of[g,g+1])B>=0&&B<=r&&v>=0&&v<=a&&(w[v*(r+1)+B]=pm(w[v*(r+1)+B],p))}return u.forEach((f,A)=>{let c=l.length/3,m=0;for(let h of f)h<1/0&&(m=Gx(m,h));if(m)for(let h=0;h<=a;h++)for(let g=0;g<=r;g++){let p=f[h*(r+1)+g],w=.06+(o-.06)*h/a;if(l.push(t+(n-t)*g/r,(p<1/0?p:m-.25)-hm*w-Nx,gi+(A?w:-w)),g&&h){let B=c+h*(r+1)+g;d.push(B,B-1,B-r-1,B-1,B-r-2,B-r-1)}}}),{pos:l,index:d}}function vm(e,t,n){let o=new et().copy(n.matrixWorld).invert(),r=[];e.traverse(u=>{let f=u.material?.name,A=u.isMesh&&u.geometry.attributes.position;A&&(f===t.materials.roofPaint1||f===t.materials.roofPaint2)&&(A.array||A.data?.array)&&(u.updateWorldMatrix(!0,!1),r.push([A,o.clone().multiply(u.matrixWorld)]))});let{pos:a,index:s}=Ox(r);if(!s.length)return null;let l=new ot;l.setAttribute("position",new Te(a,3)),l.setAttribute("normal",new Te(a.map((u,f)=>f%3===1?1:0),3)),l.setIndex(s);let d=new Be(l,new lt({color:3809557,side:nt}));return d.name="The boards under the tiles",d.userData.houseWarp=d.userData.keepPainted=!0,n.add(d),d}var j0=128,Em=2400,xm=2;function Wx(e,t=Em){let n=e.geometry,o=n?.attributes.position,r=e.material;return!!(e.isMesh&&!e.isSkinnedMesh&&!e.isInstancedMesh&&!e.isBatchedMesh&&!n.isInstancedBufferGeometry&&e.frustumCulled&&!Array.isArray(r)&&!n.groups.length&&!n.morphAttributes.position&&!n.userData.dynamic&&!e.userData.dynamic&&o&&!o.isGLBufferAttribute&&(o.isInterleavedBufferAttribute?o.data.array:o.array)&&(!n.index||n.index.array)&&(n.index?n.index.count:o.count)>=t*3)}var Ux=new et;function ym(e,t,n,o=e.geometry.attributes.position,r=null){let a=(r?Ux.multiplyMatrices(r,e.matrixWorld):e.matrixWorld).elements,s=t?t.length:o.count,l=o.isInterleavedBufferAttribute?o.data.array:o.array,d=o.isInterleavedBufferAttribute?o.data.stride:o.itemSize,u=o.offset||0,f=o.normalized?l instanceof Int16Array?1/32767:l instanceof Uint16Array?1/65535:l instanceof Int8Array?1/127:1/255:1,A=[];for(let c=0;c<s;c+=j0*3){let m=new dt,{min:h,max:g}=m;for(let p=c,w=Math.min(s,c+j0*3);p<w;p++){let B=(t?t[p]:p)*d+u,v=l[B]*f,E=l[B+1]*f,b=l[B+2]*f,x=a[0]*v+a[4]*E+a[8]*b+a[12],i=a[1]*v+a[5]*E+a[9]*b+a[13],y=a[2]*v+a[6]*E+a[10]*b+a[14];x<h.x&&(h.x=x),x>g.x&&(g.x=x),i<h.y&&(h.y=i),i>g.y&&(g.y=i),y<h.z&&(h.z=y),y>g.z&&(g.z=y)}A.push(m.expandByScalar(n))}return A}function bm(){let e=[],t=new WeakSet,n=[],o={};function r(f,A=.02,c=!1){if(t.has(f)||!Wx(f,c?1:Em))return null;t.add(f),f.updateWorldMatrix(!0,!1);let m=f.geometry,h=new Map,g=f.matrixWorld.clone(),p=c?.isMatrix4?n.find(B=>B.equals(c))||n[n.push(c.clone())-1]:null;for(let B of new Set([m.index,f.userData.lod?.near,f.userData.lod?.far,...(f.userData.lod?.fine||[]).map(v=>v.index)])){if(B===void 0||B&&!B.array)continue;let v=ym(f,B?B.array:null,A,void 0,p),E=new dt;for(let b of v)E.union(b),p&&(b.room=!0,b.slack=Math.max(0,A-.02));h.set(B||o,{boxes:v,all:E,bytes:B?B.array.BYTES_PER_ELEMENT:1,count:B?B.count:m.attributes.position.count})}let w={mesh:f,g:m,at:g,levels:h,runs:[],stray:A,indoors:!!c,frame:p,house:!!f.userData.houseWarp,own:f.onBeforeRender!==Na.prototype.onBeforeRender&&!f.userData.early,most:Math.max(...[...h.values()].map(B=>B.boxes.length))};return e.push(w),w}function a(f,A=null){let c=e.find(p=>p.mesh===f),m=f.userData.lod,h=f.geometry.attributes.position;if(!c||!m||!c.at.equals(f.matrixWorld))return;let g=A?{array:A,itemSize:3,count:A.length/3}:h;if(g.isInterleavedBufferAttribute?g.data.array:g.array){for(let p of[m.near,m.far,...(m.fine||[]).map(w=>w.index)])if(p?.array&&!c.levels.has(p)){let w=ym(f,p.array,c.stray,g,c.frame),B=new dt;for(let v of w)B.union(v),c.frame&&(v.room=!0,v.slack=Math.max(0,c.stray-.02));c.levels.set(p,{boxes:w,all:B,bytes:p.array.BYTES_PER_ELEMENT,count:p.count}),w.length>c.most&&(c.most=w.length,c.runs.length=0)}}}function s(f,A,{whole:c,ranges:m,boxes:h,levels:g},p){let w=e.find(E=>E.mesh===f);if(!w||!w.frame||w.own||!w.levels.has(f.geometry.index))return!1;let B=[],v=new dt;for(let E=0;E<h.length;E+=6){let b=new dt;b.min.fromArray(h,E),b.max.fromArray(h,E+3),b.expandByScalar(w.stray),b.room=!0,b.slack=Math.max(0,w.stray-.02),B.push(b),v.union(b)}return w.levels.set(A,{boxes:B,all:v,bytes:A.array.BYTES_PER_ELEMENT,count:c,ranges:m,levels:g,errors:p}),B.length>w.most&&(w.most=B.length,w.runs.length=0),f.geometry.setIndex(A),f.geometry.setDrawRange(0,c),!0}let l={starts:new Int32Array(1),counts:new Int32Array(1),count:0,drawn:0};function d(f,A,c,m,h=null){let{mesh:g,g:p,at:w}=f,B=g.geometry===p?f.levels.get(p.index||o):null;if(!B||!g.frustumCulled||!w.equals(g.matrixWorld))return null;let{boxes:v,bytes:E,count:b}=B,x=f.runs[A]||={starts:new Int32Array(f.most),counts:new Int32Array(f.most),count:0,drawn:0};if(x.count=x.drawn=0,!c.intersectsBox(B.all))return x;if(f.own)return v.some(R=>c.intersectsBox(R)&&!(m&&m.hides(R)))?null:l;if(B.ranges){let{ranges:R,levels:L,errors:M}=B,Q=0,k=-1;for(let D=0;D<v.length;D++){let F=v[D];if(!c.intersectsBox(F)||m&&m.hides(F))continue;let z=0;if(h){let G=Math.max(F.min.x-h.x,0,h.x-F.max.x),N=Math.max(F.min.y-h.y,0,h.y-F.max.y),P=Math.max(F.min.z-h.z,0,h.z-F.max.z),O=Math.sqrt(G*G+N*N+P*P)*h.grain;for(;z<M.length&&M[z]<=O;)z++}let _=R[(D*L+z)*2],H=R[(D*L+z)*2+1];H&&(_===k?x.counts[Q-1]+=H:(x.starts[Q]=_*E,x.counts[Q++]=H),k=_+H,x.drawn+=H)}return x.count=Q,x}let i=Math.max(0,p.drawRange.start),y=Math.min(b,i+p.drawRange.count),I=j0*3,C=0,S=-xm-2,T=0;for(let R=Math.floor(i/I),L=Math.min(v.length,Math.ceil(y/I));R<L;R++){if(!c.intersectsBox(v[R])||m&&m.hides(v[R]))continue;let M=Math.max(i,R*I),Q=Math.min(y,(R+1)*I);C&&R-S<=xm+1?x.counts[C-1]+=Q-T:(x.starts[C]=M*E,x.counts[C++]=Q-M),S=R,T=Q}x.count=C;for(let R=0;R<C;R++)x.drawn+=x.counts[R];return x}return{add:r,boxesNow:f=>e.find(c=>c.mesh===f&&!c.frame)?.levels.get(f.geometry.index||o)?.boxes||null,has:f=>e.some(A=>A.mesh===f),levelsOf:a,graded:s,pass:d,bodies:e}}var wm={"Kitchen wildflowers":.6,path_shale:.3,"East bank":.05,"The log store":.05,"The garden tools":.05,"The boat gear":.05,path_grass:1,wall_grass:1,front_border:1};function Xc(e,t){if(!e.isMesh)return 0;if(e.name.startsWith("seedheads_")||e.name.startsWith("reedbed_"))return 1;if(wm[e.name])return wm[e.name];let n=e.material?.name||"";return e.userData.houseWarp?.32:n===t.materials.pier||n==="WEB_island_mat"?.15:0}var qx=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)+2*n,J0=new Map,Bm=(e,t)=>{e&&t&&e!==t&&J0.set(e,t)};function Im(e,t){let n=[],o=0;for(let r=0;r<e.length;r+=3){let a=e[r],s=e[r+1],l=e[r+2];t(a)+t(s)+t(l)>=0?(e[o++]=a,e[o++]=s,e[o++]=l):n.push(a,s,l)}return e.set(n,o),o}function Cm(e,t,{FrontSide:n,DoubleSide:o}){let r=e.onBeforeRender,a=e.onAfterRender;e.userData.early=!0,e.onBeforeRender=function(s,l,d,...u){r.call(this,s,l,d,...u),t.side=d.matrixWorld.elements[13]<0?o:n},e.onAfterRender=function(...s){t.side=n,a.apply(this,s)}}function Sm(e,t,n){let o=new e.Vector3,r=new e.Vector3,a=new Map,s=n.onBeforeRender;n.onBeforeRender=function(u,f,A,c){s.call(this,u,f,A,c),o.setFromMatrixPosition(A.matrixWorld),a.clear()};let l=u=>{let f=a.get(u);if(f===void 0){let A=u.boundingSphere||u.geometry.boundingSphere;f=A?qx(o,r.copy(A.center).applyMatrix4(u.matrixWorld),A.radius*u.matrixWorld.getMaxScaleOnAxis()):1/0,J0.has(u)&&(f=Math.max(f,l(J0.get(u))*1.0001+.001)),a.set(u,f)}return f},d=(u,f)=>{if(u.groupOrder!==f.groupOrder)return u.groupOrder-f.groupOrder;if(u.renderOrder!==f.renderOrder)return u.renderOrder-f.renderOrder;let A=l(u.object),c=l(f.object);return A===c?u.material.id-f.material.id||u.id-f.id:A<c?-1:1};return t.setOpaqueSort(d),d}var{abs:$c,atan2:Zc,ceil:Mm,cos:X0,floor:vi,max:Cs,min:Vx,PI:$0,sin:Z0,sqrt:Rm}=Math,el=(e,t)=>Rm(e*e+t*t),Yo=300,Fr=.5,Kx=84,xi=Mm(Kx/Fr),Yx=.06,jx=.1,ef=.06;function Qm(e,t=.02){let{N:n,x0:o,z0:r,cw:a,ch:s,h:l}=e,d=new Float32Array(Yo*xi),u=new Float32Array(Yo),f=NaN,A=0,c=0,m=0,h=2*$0/Yo,g=0,p=!0,w=(E,b)=>{let x=vi((E-o)/a-.5),i=vi((b-r)/s-.5);if(x<0||i<0||x>=n-1||i>=n-1)return-9;let y=i*n+x;return Vx(l[y],l[y+1],l[y+n],l[y+n+1])};function B(E){if(!(E.y<t-.2))return!1;if($c(E.x-f)+$c(E.y-A)+$c(E.z-c)<ef)return!0;f=E.x,A=E.y,c=E.z;let b=o+n*a,x=r+n*s;if(g=vi(el(Cs(o-f,0,f-b),Cs(r-c,0,c-x))/Fr)*Fr,p=g<4,m=-$0,h=2*$0/Yo,!p){let i=Zc((r+x)/2-c,(o+b)/2-f),y=X0(i),I=Z0(i),C=0;for(let S of[o-f,b-f])for(let T of[r-c,x-c])C=Cs(C,$c(Zc(y*T-I*S,y*S+I*T)));m=i-C,h=2*C/(Yo-1)}for(let i=0;i<Yo;i++){let y=X0(m+i*h),I=Z0(m+i*h),C=-1/0,S=!0;u[i]=0;for(let T=0,R=i*xi;T<xi;T++,R++){let L=w(f+y*(g+(T+.5)*Fr),c+I*(g+(T+.5)*Fr));L<t+Yx?(C=-1/0,S=!1):(C=Cs(C,(L-jx-A)/(g+(T+1)*Fr)),S&&p&&(u[i]=g+(T+1)*Fr)),d[R]=C}}return!0}function v({min:E,max:b}){let x=Cs(E.x-f,0,f-b.x),i=Cs(E.z-c,0,c-b.z),y=el(x,i)-ef,I=vi((y-g)/Fr)-2;if(I<0||I>=xi)return!1;let C=(E.x+b.x)/2-f,S=(E.z+b.z)/2-c,T=Zc(S,C),R=el(b.x-E.x,b.z-E.z)/2,L=el(C,S);if(L<2*R)return!1;let M=R/Rm(L*L-R*R),Q=L+R,k=(b.y-A+ef)/y,D=p?T-m:Zc(Z0(T-m-h*Yo/2),X0(T-m-h*Yo/2))+h*Yo/2,F=vi((D-M)/h)-1,z=Mm((D+M)/h)+1;if(!p&&(F<0||z>=Yo))return!1;for(let _=F;_<=z;_++){let H=(_%Yo+Yo)%Yo;if(!(d[H*xi+I]>k)||u[H]&&Q>u[H]-1)return!1}return!0}return{from:B,hides:v}}var km=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6,7,6,8,8,6,5,8,5,9,9,5,10,10,5,3,10,3,11,11,3,1,11,1,12,13,12,14,14,12,1,14,1,0],Jx=[7,6,9,9,6,10,6,4,10,10,4,11,4,2,11,11,2,12,2,0,12,12,0,13],Xx=[7,4,9,9,4,11,4,0,11,11,0,13],tl=[km,Jx,Xx];function Tm(e,t){let n=0,o=e.length*16;for(;n<o;){let r=n+o>>1;e[r>>4]>t?o=r:n=r+1}return n*3}function Dm(e,t,n){let o=e.index.array,r=o.length/48;if(!r||r>65536||!Number.isInteger(r))return null;let a=new Uint32Array(r),s=new Float32Array(r);for(let c=0;c<r;c++){let m=c*48,h=o[m];for(let p=1;p<48;p++)if(o[m+p]!==h+km[p])return null;let g=Math.min(4095,Math.max(0,t(h)*4096|0));a[c]=g<<16|c}a.sort();for(let c=0;c<r;c++)s[c]=t(o[(a[c]&65535)*48]);let l=Tm(s,n),d=l/48,u=[],f=0;for(let c of tl)u.push(f),f+=d*c.length;let A=new o.constructor(f);for(let c=0;c<d;c++){let m=o[(a[c]&65535)*48];tl.forEach((h,g)=>{for(let p=0;p<h.length;p++)A[u[g]+c*h.length+p]=m+h[p]})}return e.setIndex(new e.index.constructor(A,1)),{split:l,seeds:s,at:u}}function tf(e,{split:t,seeds:n,at:o},r,a,s){let l=Tm(n,r)/48,d=s?2:Math.min(2,Math.floor(a)),u=tl[d].length,f=d<2&&l*48===t?Math.floor(l*(a-d)):0;e.setDrawRange(o[d]+f*u,(l-f)*u+(f?f*tl[d+1].length:0))}function zm(e,t){let n=e.index.array,o=n.length/3,r=new Float32Array(o);for(let f=0;f<o;f++)r[f]=t(n[f*3]);let a=4096,s=new Uint32Array(a+1),l=f=>Math.min(a-1,Math.max(0,f*a|0));for(let f=0;f<o;f++)s[l(r[f])+1]++;for(let f=0;f<a;f++)s[f+1]+=s[f];let d=new(e.attributes.position.count>65535?Uint32Array:Uint16Array)(n.length),u=new Float32Array(o);for(let f=0;f<o;f++){let A=s[l(r[f])]++;d[A*3]=n[f*3],d[A*3+1]=n[f*3+1],d[A*3+2]=n[f*3+2],u[A]=r[f]}return e.setIndex(new Fe(d,1)),u}var _m=(e,t)=>{let n=0,o=e.length;for(;n<o;){let r=n+o>>1;e[r]>t?o=r:n=r+1}return n*3},Ss=(e,t,n)=>{let o=Math.min(Math.max((n-e)/(t-e),0),1);return o*o*(3-2*o)};function Lm({keep:e=.76,mirrorKeep:t=.76,scale:n=1,mirrorScale:o=1,far:r=null}){let a={uLeafKeep:{value:e},uLeafScale:{value:n}},s=null,l=null,d=e,u=n,f=null,A=0;function c(g,p,w=!1){let B=g.geometry.index.count;if(f=w?Dm(g.geometry,p,e):null,l=f?null:zm(g.geometry,p),s=g,m(d,u),f){let v=null,E=g.geometry;g.onBeforeShadow=()=>{v={...E.drawRange},tf(E,f,d,1,!0)},g.onAfterShadow=()=>{v&&E.setDrawRange(v.start,v.count),v=null}}console.info(`leaf cards: ${B/3} triangles sorted by seed; the main pass draws ${(g.geometry.drawRange.count/B*100).toFixed(0)} %`)}function m(g,p,w=!1){a.uLeafKeep.value=g,a.uLeafScale.value=p,f?tf(s.geometry,f,g,A,w):s&&s.geometry.setDrawRange(0,_m(l,g))}function h(g,p=0){if(A=r?Ss(10,17,g)+Ss(18,30,g):Ss(Math.max(10,.017*p),Math.max(18,.034*p),g)+Ss(Math.max(28,.049*p),Math.max(52,.096*p),g),r){let w=Ss(r.from,r.to,g);d=e+(r.keep-e)*w,u=Math.min(Math.sqrt(.76/d),n)}return d}return{uniforms:a,attach:c,update:h,main:()=>m(d,u),mirror:()=>m(Math.min(t,d*(t/e)),r?u:o,!0),keep:e}}function Fm({near:e=1,far:t=.3,from:n=40,to:o=90}){let r=[];function a(l,d){let u=zm(l.geometry,d);l.geometry.computeBoundingSphere(),r.push({o:l,seeds:u})}function s(l){for(let{o:d,seeds:u}of r){let f=d.geometry.boundingSphere.center.clone().applyMatrix4(d.matrixWorld),A=Math.hypot(l.position.x-f.x,l.position.z-f.z)-d.geometry.boundingSphere.radius*d.getWorldScale(new j).x;d.geometry.setDrawRange(0,_m(u,e+(t-e)*Ss(n,o,A)))}}return{attach:a,update:s}}var Hm=!1;function mr(e){Hm||(Hm=!0,io({type:"error",message:e}));let t=document.getElementById("loading");t||(t=document.createElement("div"),t.id="loading",document.body.appendChild(t)),t.style.opacity=1,t.classList.add("failed"),t.textContent=e+" ";let n=document.createElement("button");n.textContent="Try again",n.style.font="inherit",n.style.marginLeft="8px",n.addEventListener("click",()=>location.reload()),t.appendChild(n)}function Nm(){let e=document.getElementById("loading");return!!e&&e.isConnected&&e.style.opacity!=="0"}function Pm(e){addEventListener("error",()=>{Nm()&&mr("The island could not load.")}),addEventListener("unhandledrejection",()=>{Nm()&&mr("The island could not load.")}),e.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),mr("The graphics context was lost.")}),e.domElement.addEventListener("webglcontextrestored",()=>{location.reload()})}function Gm(e,t=6e3){let n=document.createElement("div");n.textContent=e,Object.assign(n.style,{position:"fixed",left:"50%",bottom:"18px",transform:"translateX(-50%)",color:"#efe9dc",font:"12px ui-monospace, Menlo, monospace",opacity:"0.85",pointerEvents:"none",textShadow:"0 1px 3px rgba(20,20,40,.7)",transition:"opacity .6s"}),document.body.appendChild(n),setTimeout(()=>{n.style.opacity="0",setTimeout(()=>n.remove(),700)},t)}var ol=8;function Om({groundY:e,every:t=.2,radius:n=.7,fade:o=1.5}){let r=Array.from({length:ol},()=>new vt(0,0,-1e4,0)),a={uPart:{value:r},uPartNow:{value:0},uPartOn:{value:1},uPartBox:{value:new vt(1,1,-1,-1)}},s=-1e9,l=NaN,d=NaN,u=()=>{for(let A of r)A.set(0,0,-1e4,0);s=-1e9};function f(A,c){if(a.uPartNow.value=c,Math.hypot(A.x-l,A.z-d)>2.5&&u(),l=A.x,d=A.z,A.y-e(A.x,A.z)>2.6)r[0].w=0;else{if(c-s>t&&r[0].w>0&&Math.hypot(A.x-r[1].x,A.z-r[1].y)>.05){for(let h=ol-1;h>1;h--)r[h].copy(r[h-1]);r[1].set(A.x,A.z,c,1),s=c}r[0].set(A.x,A.z,c,1)}let m=a.uPartBox.value;m.set(1e9,1e9,-1e9,-1e9);for(let h of r)h.w>0&&c-h.z<o&&(m.x=Math.min(m.x,h.x-n),m.y=Math.min(m.y,h.y-n),m.z=Math.max(m.z,h.x+n),m.w=Math.max(m.w,h.y+n))}return{uniforms:a,update:f,clear:u,on:a.uPartOn}}var nl=(e=.7,t=1.5)=>`
uniform vec4 uPart[${ol}]; uniform float uPartNow, uPartOn; uniform vec4 uPartBox;
vec2 partPush(vec2 xz) {
  if (uPartOn < .5 || any(lessThan(xz, uPartBox.xy)) || any(greaterThan(xz, uPartBox.zw))) return vec2(0.);
  vec2 push = vec2(0.); float best = 0.;
  for (int i = 0; i < ${ol-1}; i++) {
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
`;var qt=1,rl=2.2,$x=e=>Math.pow(rl/Math.max(e,rl),1.45),Zx={desk:[[2.4,6],[3.8,6],[6,5],[9,4],[13,4],[18,3],[26,3]],phone:[[2.4,4],[3.6,4],[5.2,3],[7.5,3],[10.5,2],[15,2]]},Wm={desk:1800,phone:1e3},e5=e=>Zx[e].map(([t,n],o,r)=>{let a=o?r[o-1][0]:0;return{to:t,pairs:n,from:a,blades:Math.ceil(Wm[e]*$x(a))}});function Um(e,t,n,o=320){let r=new Uint16Array(o*o*2),a=Ws.toHalfFloat;for(let l=0,d=0;l<o;l++)for(let u=0;u<o;u++){let f=e.x+(u+.5)/o*e.z,A=e.y+(l+.5)/o*e.w,c=t(f,A);r[d++]=a(c),r[d++]=a(c>.02?Math.max(-.5,Math.min(1,n(f,A))):-.5)}let s=new To(r,o,o,kn,Ho);return s.magFilter=s.minFilter=Gt,s.generateMipmaps=!1,s.needsUpdate=!0,s.name="turf-map",s}var t5=`
uniform float uMost, uReach, uPx;
uniform sampler2D uGrassTex; uniform vec2 uGrassMin, uGrassSize; uniform float uGrassLean, uGrassFlut, uWt, uWindMean; uniform vec3 uGustDir, uTurfSun;
uniform mat4 uShMatrix; attribute vec4 aSquare; varying vec3 vC; varying float vAcross;
uvec3 stir(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v; }
vec3 lots(ivec3 p){ return vec3(stir(uvec3(p+ivec3(40000))))*(1./4294967295.); }
void main(){
  float t=position.x, side=position.y; int n=gl_InstanceID%int(aSquare.w); float rank=(float(n)+.5)/uMost;
  gl_Position=vec4(2.,2.,2.,1.); vC=vec3(0.); vAcross=side;

  vec2 root=aSquare.xy+${qt.toFixed(1)}*fract(aSquare.z+(float(n)+1.)*vec2(.7548776662,.5698402910));
  vec3 h=lots(ivec3(n,ivec2(aSquare.xy)));
  ivec2 cell=ivec2(floor(root/.21)); vec3 tuft=lots(ivec3(cell,7)); vec2 from=root-(vec2(cell)+.25+.5*tuft.xy)*.21;
  root-=from*(.50-.25*h.x);
  vec2 off=root-cameraPosition.xz; vec4 soil=texture2D(uTurf,(root-uGroundBox.xy)/uGroundBox.zw);
  float d=length(vec3(off,cameraPosition.y-soil.r)), share=pow(${rl.toFixed(1)}/max(d,${rl.toFixed(1)}),1.45);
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
  at.xz+=normalize(mix(flat_,cross_,.45))*side*broad;
  gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);

  vec3 c=mix(vec3(.205,.375,.100),vec3(.330,.455,.125),.55*h.y+.45*tuft.y); c=mix(c,vec3(.52,.47,.20),step(.955,h.x)*.7);
  c=groundPaint(sceneMeadowPigment(c,root),root);
  float deep=smoothstep(.0,.62,t), thick=smoothstep(.10,.45,held)*(1.-.75*smoothstep(.35,.95,d/uReach));
  c*=mix(vec3(1.),mix(vec3(.20,.30,.33),vec3(1.60,1.50,1.10),deep),mix(.45,1.,thick)); c+=vec3(.100,.085,.016)*t*t*(.5+.5*h.y);
  vec3 sun=normalize(uTurfSun); float through=max(0.,dot(normalize(at-cameraPosition),sun));
  c*=1.+vec3(.62,.56,.06)*through*through*through*t;
  c*=1.+.16*t*dot(way,normalize(sun.xz)); c*=1.+gust*vec3(.62,.52,.30)*(.2+.8*t);
  vec4 s=uShMatrix*vec4(at,1.); float lit=pointShade(s.xyz/s.w);
  vC=c*sceneTurfLight(lit)*sceneTurfTint(lit);
}
`,o5=`
varying vec3 vC; varying float vAcross;
void main(){
  gl_FragColor=vec4(vC*(1.+.085*vAcross),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function n5(e,t,n,o,r,a){let s=n.at(-1).to,l=Math.floor((e.x-s)/qt),d=Math.floor((e.x+s)/qt),u=Math.floor((e.z-s)/qt),f=Math.floor((e.z+s)/qt),A=[];for(let c=l;c<=d;c++)for(let m=u;m<=f;m++){let h=c*qt,g=m*qt,p=o(h,g),w=r(h,g);if(w<p)continue;let B=Math.max(h-e.x,0,e.x-h-qt),v=Math.max(g-e.z,0,e.z-g-qt),E=Math.max(p-e.y,0,e.y-w),b=Math.hypot(B,E,v);b>=s||t&&!t.every(({normal:x,constant:i})=>x.x*(h+(x.x>0?qt+.2:-.2))+x.y*(x.y>0?w+.35:p)+x.z*(g+(x.z>0?qt+.2:-.2))+i>0)||A.push({x:h,z:g,d:b,level:n.findIndex(x=>b<x.to)})}A.sort((c,m)=>c.d-m.d);for(let c of A)a(c);return A.length}function qm(e,t,n,o){t.uTurf.value=n;let r=e5(e),a=new Ut,s=new et,l=new ho,d=new ke;a.name="fine_turf";let u=new yt({side:nt,defines:{SHADE_AT_POINTS:1},vertexShader:zr+lr+nl()+ci+oh+t5,fragmentShader:o5,uniforms:{...t,uMost:{value:Wm[e]},uReach:{value:r.at(-1).to},uPx:{value:.001}}});u.name="fine turf";let f=n.image.width,A=Ws.fromHalfFloat,c=new Map,m=(b,x)=>Math.round(b/qt)*4096+Math.round(x/qt);{let b=n.image.data;for(let x=0;x<f;x++)for(let i=0;i<f;i++){let y=(x*f+i)*2,I=A(b[y]);if(A(b[y+1])<=0||I<.05)continue;let C=o.x+(i+.5)/f*o.z,S=o.y+(x+.5)/f*o.w,T=m(Math.floor(C/qt)*qt,Math.floor(S/qt)*qt),R=c.get(T);R?(R[0]=Math.min(R[0],I),R[1]=Math.max(R[1],I)):c.set(T,[I,I])}}let h=(b,x)=>c.get(m(b,x))?.[0]??1,g=(b,x)=>c.get(m(b,x))?.[1]??0,p=r.map(b=>{let x=new Oa,i=[],y=[],I=Math.ceil(Math.PI*((b.to/qt+1.5)**2-Math.max(0,b.from/qt-1)**2));for(let T=0;T<b.pairs;T++){let R=T/(b.pairs-1);i.push(R,-1,0,R,1,0),T&&(y.push(T*2-2,T*2-1,T*2),T<b.pairs-1&&y.push(T*2-1,T*2+1,T*2))}x.setAttribute("position",new Te(i,3)),x.setIndex(y);let C=new UA(new Float32Array(I*4),4,!1,b.blades);C.setUsage(Ha),x.setAttribute("aSquare",C),x.instanceCount=0;let S=new Be(x,u);return S.name="fine_turf",S.frustumCulled=S.castShadow=S.matrixAutoUpdate=!1,S.raycast=()=>{},S.renderOrder=-1,S.layers.set(ra),a.add(S),{m:S,g:x,squares:C,most:I,count:0,blades:b.blades}}),w=()=>{for(let b of p)b.m.visible=b.count>0,b.g.instanceCount=b.count*b.blades,b.count&&(b.squares.clearUpdateRanges(),b.squares.addUpdateRange(0,b.count*4),b.squares.needsUpdate=!0)},B=new Map,v=(b,x)=>{let i=m(b,x),y=B.get(i);return y||B.set(i,y=new dt(new j(b-.15,h(b,x)-.05,x-.15),new j(b+qt+.15,g(b,x)+.5,x+qt+.15))),y},E={group:a,levels:r,material:u,on:!0,squares:0,update(b,x){if(a.visible=E.on&&b.position.y<24,!!a.visible){b.layers.enable(ra),b.updateMatrixWorld(),l.setFromProjectionMatrix(s.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),x.getDrawingBufferSize(d),u.uniforms.uPx.value=2/(b.projectionMatrix.elements[5]*d.y);for(let i of p)i.count=0;E.squares=n5(b.position,l.planes,r,h,g,({x:i,z:y,level:I})=>{let C=p[I];if(C.count>=C.most)return;let S=Math.sin(i*12.9898+y*78.233)*43758.5453;C.squares.array.set([i,y,S-Math.floor(S),C.blades],C.count++*4)}),w()}},cut(b){if(!(!b||!a.visible)){E.squares=0;for(let x of p){let i=x.squares.array,y=0;for(let I=0;I<x.count;I++){let C=I*4;b.hides(v(i[C],i[C+1]))||(y!==I&&i.copyWithin(y*4,C,C+4),y++)}x.count=y,E.squares+=y}w()}}};return E}var r5=2.823529411764706,a5=2,s5=130,of=e=>(e=Math.imul(e^e>>>15,739982445),e=Math.imul(e^e>>>12,695872825),((e^e>>>15)>>>0)/4294967296);function Vm(e,t,n=0,o=65536){let{nb:r,cnt:a,pat:s,root:l,phase:d,pos:u,hf:f,col:A}=e,c=new Uint32Array(r+1),m=new Map,h=new Map;for(let b=0;b<r;b++)c[b+1]=c[b]+a[b];let g=b=>s[b]*16+a[b],p=(b,x)=>(b+512)*1024+x+512,w=b=>[l[b*3]*1,l[b*3+2]*.68];for(let b=0;b<r;b++)if(d[b]<t){let[x,i]=w(b),y=p(Math.floor(x/256),Math.floor(i/256)),I=m.get(y);I||m.set(y,I=[]),I.push(b),I=h.get(g(b)),I||h.set(g(b),I=[]),I.push(b)}let B=new Float32Array(r);for(let b=0;b<r;b++)if(d[b]<t){let x=255;for(let i=c[b];i<c[b+1];i++)x=Math.min(x,f[i*4]);B[b]=x*r5}let v=(b,x,i)=>{let y=l[b*3+1]*.033,I=Math.floor(x/256),C=Math.floor(i/256),S=0,T=0;for(let R=I-1;R<=I+1;R++)for(let L=C-1;L<=C+1;L++)for(let M of m.get(p(R,L))||[]){if(B[M]>600)continue;let Q=l[M*3]*1-x,k=l[M*3+2]*.68-i,D=1/(Q*Q+k*k+900);S+=D*(l[M*3+1]*.033-B[M]),T+=D}return T?y-S/T:0},E=0;for(let b=0;b<r;b++){if(d[b]<t||d[b]>=o)continue;let[x,i]=w(b),y=of(n+b),I=of(n+b+1540483477),C=y*6.283185307179586,S=380+380*I,T=x+S*Math.cos(C),R=i+S*Math.sin(C),L=g(b),M=-1,Q=1/0,k=Math.floor(T/256),D=Math.floor(R/256),F=v(b,x,i);if(F>s5)continue;for(let O=0;O<=3&&(O-1)*256<Q;O++)for(let K=k-O;K<=k+O;K++)for(let U=D-O;U<=D+O;U++)if(Math.max(Math.abs(K-k),Math.abs(U-D))===O)for(let q of m.get(p(K,U))||[]){if(g(q)!==L)continue;let W=Math.hypot(l[q*3]*1-T,l[q*3+2]*.68-R)+a5*Math.abs(B[q]-F);W<Q&&(Q=W,M=q)}if(M<0){let O=h.get(L);if(!O)continue;M=O[Math.floor(I*O.length)]}let z=(of(n+b+461845907)-.5)*.9,_=Math.cos(z),H=Math.sin(z),G=c[b]*4,N=c[M]*4,P=a[b]*4;for(let O=0;O<P;O+=4){let K=u[N+O],U=u[N+O+2];u[G+O]=Math.round(_*K+H*U),u[G+O+1]=u[N+O+1],u[G+O+2]=Math.round(_*U-H*K),f[G+O]=f[N+O],A[G+O]=A[N+O],A[G+O+1]=A[N+O+1],A[G+O+2]=A[N+O+2]}E++}return E}var sf="ISOLA_meadow_codec",i5=843271497,rf=11,al=1<<rf,Km=1<<23,sl=64,af=sl+88,c5=0,l5=1,f5=11,A5=12,u5=13,d5=14,h5=24,Xm=32,$m=Xm+128,Zm=$m+64,ep=Zm+48,Ym=ep+8;var jm=e=>e>>>1^-(e&1),m5=255/720,tp=8192,cf=32768,p5=e=>{let t=Math.imul(e^e>>>16^1013904242,73244475);return t=Math.imul(t^t>>>15,739982445),t^=t>>>14,(t>>>8)%65535};function il(e,t,n){e[t]=n-.5,e[t+1]=n+.5}function ll(e,t,n,o){return Math.round((n-(e[t]+e[t+1])*.5)*o)}function cl(e,t,n,o,r){let a=ll(e,t,n,r),s=n-.5-a*o,l=n+.5-a*o,d=s>e[t]?s:e[t],u=l<e[t+1]?l:e[t+1];return d<u?(e[t]=d,e[t+1]=u,!0):(e[t]=s,e[t+1]=l,!1)}var g5=(e,t)=>e>>t&1&&e>>t+1===0;function nf(e,t,n,o,r,a,s){let l=new Float64Array(2),d=!1;for(let u=0;u<n;u++){if(g5(s,u))continue;if(!d){il(l,0,e[(t+u)*4+o]),d=!0;continue}let f=e[(t+u)*4+o],A=ll(l,0,f,a),c=Math.round(A*r+l[0]),m=Math.round(A*r+l[1]);if(f!==c&&(f!==m||m===c)||!cl(l,0,f,r,a))return 0}return 1}function v5(e,t,n){let o=255;for(let a=0;a<n;a++)e[(t+a)*4]<o&&(o=e[(t+a)*4]);let r=0;for(let a=0;a<n;a++)e[(t+a)*4]===o&&(r|=1<<a);return r}function x5(e,t,n,o){let{nb:r,cnt:a,pat:s,root:l}=n,d=0,u=0,f=0;for(let c=0;c<r;c++){let m=a[c]=e.res(c5,8,a[c]);s[c]=e.res(l5+(m<9?m:9),0,s[c]),d=l[c*3]=e.res(f5,d,l[c*3]),u=l[c*3+1]=e.res(A5,u,l[c*3+1]),f=l[c*3+2]=e.res(u5,f,l[c*3+2])}let A=new Uint32Array(r+1);for(let c=0;c<r;c++)A[c+1]=A[c]+a[c];Jm(e,n,o,A,!0),t&&Jm(t,n,o,A,!1)}function Jm(e,t,n,o,r){let{nb:a,cnt:s,pat:l,phase:d,pos:u,hf:f,col:A}=t,c=e.enc,m=n.w,h=n.cw,g=n.cs,p=[n.step[0],n.step[2],n.step[1]],w=p.map(C=>1/C),B=new Float64Array(24),v=new Float64Array(32),E=new Float64Array(6),b=new Float64Array(3),x=[];for(let C of Object.keys(m)){let S=new Float64Array(256);m[C].forEach((T,R)=>{T&&T.forEach((L,M)=>L.forEach((Q,k)=>{S[(R*4+M)*8+k]=Q}))}),x[C]=S}let i=128,y=128,I=128;for(let C=0;C<a;C++){if(d[C]<tp!==r)continue;let S=o[C],T=s[C],R=l[C],L=R===0&&T===8?0:1,M=x[R],Q=h[R],k=e.res(d5+(T<9?T:9),3,c?v5(f,S,T):0),D=e.res(h5+L,5,c?nf(u,S,T,0,p[0],w[0],k)|nf(u,S,T,1,p[1],w[1],k)<<1|nf(u,S,T,2,p[2],w[2],k)<<2:0),F=0,z=0,_=0,H=!1;for(let P=0;P<T;P++){let O=(S+P)*4,K=k>>P&1,U=K&&k>>P+1===0,q=Xm+(L*8+(P<7?P:7))*8;if(U)u[O]=e.res(q+6,-F,u[O]),u[O+2]=e.res(q+6,-_,u[O+2]),u[O+1]=e.res(q+6,-z,u[O+1]);else{if(P===0)b[0]=0,b[1]=0,b[2]=0;else if(M){let te=B[0],ae=B[1],$=B[2],ee=P*32;for(let Z=1;Z<P;Z++){let he=v[Z*4],fe=v[Z*4+1],Ae=v[Z*4+2],ve=M[ee+Z-1],me=M[ee+8+Z-1];te+=ve*he-me*Ae,$+=ve*Ae+me*he,ae+=M[ee+16+Z-1]*fe+M[ee+24+Z-1]*v[Z*4+3]}b[0]=te,b[1]=ae,b[2]=$}else b[0]=B[(P-1)*3],b[1]=B[(P-1)*3+1],b[2]=B[(P-1)*3+2];for(let te=0;te<3;te++){let ae=O+te;if(H&&D>>te&1){let $=p[te],ee=e.res(q+3+te,ll(E,te*2,b[te],w[te]),c?ll(E,te*2,u[ae],w[te]):0),Z=ee*$+E[te*2],he=ee*$+E[te*2+1],fe=Math.round(Z),Ae=Math.round(he);if(fe===Ae)u[ae]=fe;else{let ve=(fe+.5-Z)/(he-Z),me=ve<0?0:ve>=1?7:Math.floor(ve*8);u[ae]=fe+e.res(ep+me,0,u[ae]-fe)}}else u[ae]=e.res(q+te,Math.round(b[te]),u[ae])}}let W=u[O],V=u[O+1],oe=u[O+2];if(B[P*3]=W,B[P*3+1]=V,B[P*3+2]=oe,P){let te=W-B[0],ae=oe-B[2];v[P*4]=te,v[P*4+1]=V-B[1],v[P*4+2]=ae,v[P*4+3]=Math.sqrt(te*te+ae*ae)}K&&(F+=W,z+=V,_+=oe),!U&&(H?(D&1&&cl(E,0,W,p[0],w[0]),D&2&&cl(E,2,V,p[1],w[1]),D&4&&cl(E,4,oe,p[2],w[2])):(il(E,0,W),il(E,2,V),il(E,4,oe),H=!0))}let G=-1;for(let P=0;P<T;P++){let O=(S+P)*4,K=k>>P&1,U=$m+(L*8+(P<7?P:7))*4,q;if(K&&G>=0)q=e.res(U,G,f[O]);else{let W=-1,V=-1;for(let te=P-1;te>=0;te--){let ae=f[(S+te)*4];if(ae>0&&ae<255){W=te;break}V<0&&(V=te)}let oe=W>=0?1:2;if(W<0&&(W=V),W>=0){let te=Math.round(f[(S+W)*4]+m5*(B[P*3+1]-B[W*3+1]));te=te<0?0:te>255?255:te,q=e.res(U+oe,te,f[O])}else q=e.res(U+3,0,f[O])}f[O]=q,K&&G<0&&(G=q)}let N=S*4;for(let P=0;P<T;P++){let O=(S+P)*4,K=L*8+(P<7?P:7),U=Zm+K*3,q=Q&&Q[P],W,V,oe;if(P===0)W=y,V=i,oe=I;else if(q){let he=A[N],fe=A[N+1],Ae=A[N+2],ve=q[0],me=q[1],Ce=q[2];V=he+ve[P-1],W=fe+me[P-1],oe=Ae+Ce[P-1];for(let De=1;De<P;De++){let Se=N+De*4;V+=ve[De-1]*(A[Se]-he),W+=me[De-1]*(A[Se+1]-fe),oe+=Ce[De-1]*(A[Se+2]-Ae)}}else V=A[O-4],W=A[O-3],oe=A[O-2];let te=e.res(U+1,Math.round(W),A[O+1]),ae=te-W,$=g[K],ee=e.res(U,Math.round(V+$[0]*ae),A[O]),Z=e.res(U+2,Math.round(oe+$[1]*ae),A[O+2]);A[O]=ee,A[O+1]=te,A[O+2]=Z,P===0&&(i=ee,y=te,I=Z)}}}function op(e){let t=0,n=()=>{let s=0,l=0,d;do d=e[t++],s+=(d&127)*2**l,l+=7;while(d&128);return s},o=new Uint32Array(Ym*af),r=new Uint8Array(Ym*al),a=n();for(let s=0;s<a;s++){let l=n(),d=n(),u=0,f=0;for(let A=0;A<d;A++){u+=n();let c=n();o[l*af+u]=c|f<<16,r.fill(u,l*al+f,l*al+f+c),f+=c}}return{fc:o,lut:r}}var fl=class{constructor(t,n,o){this.enc=!1,this.fc=t.fc,this.lut=t.lut,this.buf=n,this.p=4,this.x=(n[0]|n[1]<<8|n[2]<<16|n[3]<<24)>>>0,this.bits=o,this.bp=0,this.acc=0,this.nacc=0}raw(t){for(;this.nacc<t;)this.acc|=(this.bits[this.bp++]|0)<<this.nacc,this.nacc+=8;let n=this.acc&(1<<t)-1;return this.acc>>>=t,this.nacc-=t,n}res(t,n){let o=this.x,r=o&al-1,a=this.lut[t<<rf|r],s=this.fc[t*af+a];if(o=(s&65535)*(o>>>rf)+r-(s>>>16),o<Km){let u=this.buf;do o=(o<<8|u[this.p++])>>>0;while(o<Km)}if(this.x=o,a<sl)return n+jm(a);let l=a-sl,d=l>>2;return n+jm(((4|l&3)<<d|this.raw(d))+sl-4)}};function np(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==i5)throw new Error("meadow codec: not a packed meadow (or an older one)");let o=n.getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+o)));return r.body=8+o,r}function y5(e,t){return{nb:e,nv:t,cnt:new Uint8Array(e),pat:new Uint8Array(e),root:new Int16Array(e*3),phase:new Uint16Array(e),pos:new Int16Array(t*4),hf:new Uint8Array(t*4),col:new Uint8Array(t*4)}}function rp(e,t,n,o,r,a=!1){let s=y5(n.nb,n.nv);for(let l=0;l<n.nb;l++)s.phase[l]=p5(n.b0+l);return x5(new fl(e,o.rans,o.bits),r?new fl(e,r.rans,r.bits):null,s,t),a&&!r&&Vm(s,tp,n.b0,a===!0?65536:a),w5(s)}var ap={position:[4,2,"v"],height:[4,1,"v"],color:[4,1,"v"],root:[4,2,"b"],phase:[2,2,"b"],count:[4,1,"b"],pattern:[4,1,"b"]};function w5(e){let{nb:t}=e,n=new Int16Array(t*4),o=new Uint16Array(t*2),r=new Uint8Array(t*4),a=new Uint8Array(t*4);for(let s=0;s<t;s++)n[s*4]=e.root[s*3],n[s*4+1]=e.root[s*3+1],n[s*4+2]=e.root[s*3+2],o[s*2]=e.phase[s],r[s*4]=e.cnt[s],a[s*4]=e.pat[s];return{position:e.pos.buffer,height:e.hf.buffer,color:e.col.buffer,root:n.buffer,phase:o.buffer,count:r.buffer,pattern:a.buffer}}function lf(e,t,n,o){let r=t instanceof Uint8Array?t:new Uint8Array(t),a=e.body+e.tablesLength+o.a,s={rans:r.subarray(a,a+o.aRans),bits:r.subarray(a+o.aRans,a+o.aRans+o.aBits)},l=null;if(n){let d=n instanceof Uint8Array?n:new Uint8Array(n);l={rans:d.subarray(o.b,o.b+o.bRans),bits:d.subarray(o.b+o.bRans,o.b+o.bRans+o.bBits)}}return{a:s,b:l}}function ff(e,t){return(t instanceof Uint8Array?t:new Uint8Array(t)).subarray(e.body,e.body+e.tablesLength)}function E5(e){let t={},n=[];for(let[o,[r,a,s]]of Object.entries(ap)){let l=r*a,d=s==="b",u=new Uint8Array((d?e.nb:e.nv)*l);n.push({name:o,dst:u,stride:l,blade:d}),t[o]=u.buffer}return{views:t,put(o,r){let a=e.segments[o];for(let{name:s,dst:l,stride:d,blade:u}of n)l.set(new Uint8Array(r[s]),(u?a.b0:a.v0)*d)}}}var sp=e=>e&&{rans:e.rans.slice(),bits:e.bits.slice()};async function b5(e,t,{workerUrl:n,workers:o=4,twins:r=!1}={}){let a=np(e),s=a.segments,l=Math.min(s.length,o),d=E5(a),u=async()=>{let A=op(ff(a,e));for(let[c,m]of s.entries()){await new Promise(p=>setTimeout(p,0));let{a:h,b:g}=lf(a,e,t,m);d.put(c,rp(A,a.params,m,h,g,r))}return{header:a,views:d.views}};if(!n||l<1||typeof Worker>"u")return u();let f=[];try{await new Promise((A,c)=>{let m=0,h=0,g=p=>{if(m>=s.length)return;let w=m++,{a:B,b:v}=lf(a,e,t,s[w]),E={i:w,seg:s[w],params:a.params,twins:r,a:sp(B),b:sp(v)};p.tables||(E.tables=ff(a,e).slice(),p.tables=!0),p.postMessage(E,[E.a.rans.buffer,E.a.bits.buffer,...E.b?[E.b.rans.buffer,E.b.bits.buffer]:[],...E.tables?[E.tables.buffer]:[]])};for(let p=0;p<l;p++){let w=new Worker(n,{type:"module"});w.onmessage=({data:B})=>{if(B.error){c(new Error("meadow worker: "+B.error));return}try{d.put(B.i,B.views)}catch(v){c(v);return}++h===s.length?A():g(w)},w.onerror=B=>c(B.error||new Error("meadow worker: "+(B.message||"failed to start"))),f.push(w),g(w)}})}catch(A){return console.warn("meadow: decoding on the main thread ("+A.message+")"),u()}finally{for(let A of f)A.terminate()}return{header:a,views:d.views}}var Al=class{constructor(t,n){this.name=sf,this.parser=t,this.opts=n,this.decoded=null,this.ms=0}loadBufferView(t){let n=this.parser.json.bufferViews[t].extensions?.[sf];return n?(this.decoded||(this.decoded=this.parser.getDependency("buffer",n.buffer).then(o=>{let r=performance.now();return b5(o,this.opts.rest,this.opts).then(a=>(this.ms=performance.now()-r,a))})),this.decoded.then(o=>o.views[n.stream])):null}};async function ip(e,t,n,o){let r=new Uint32Array(e.count+1),a=new Uint16Array(e.count),s=0;for(let l=0;l<e.count;l++){l&&!(l&16383)&&await o();let d=e.getX(l);r[l+1]=r[l]+d,a[l]=Math.round(t.getX(l)*65535),(!n||a[l]<32768||a[l]===65535)&&(s+=d)}return{fileStart:r,bph:a,capacity:s}}async function cp(e,t,n,o,r=!1){let a=e.position,s=e.color,l=e._height4;if(Object.keys(e).length!==3||!a?.normalized||!s?.normalized||!l?.normalized||a.itemSize!==3||s.itemSize!==3||l.itemSize!==4||a.data?.stride!==4||s.data?.stride!==4||a.offset||s.offset||l.isInterleavedBufferAttribute||a.count!==s.count||a.count!==l.count||!(a.array instanceof Int16Array&&s.array instanceof Uint8Array&&l.array instanceof Uint8Array))return null;let d=a.array,u=s.array,f=l.array,A=t.length-1,c=t[A],m=r||c===a.count,h=m?d:new Int16Array(3*c),g=m?u:new Uint8Array(4*c);function p(w,B){let v=3*t[w],E=4*t[w];for(let b=w;b<B;b++){let x=4*t[b+1];for(let i=4*n[b];E<x;i+=4)h[v++]=d[i],h[v++]=d[i+1],h[v++]=d[i+2],g[E++]=u[i],g[E++]=u[i+1],g[E++]=u[i+2],g[E++]=f[i]}}for(let w=0;w<A;w+=8192)w&&await o(),p(w,Math.min(w+8192,A));return{position:new Fe(h.subarray(0,3*c),3,!0),paint(w,B,v){let E=new WA(g.subarray(4*B,4*v),4);w.setAttribute("color",new Jn(E,3,0,!0)),w.setAttribute("_height4",new Jn(E,1,3,!0))}}}var B5=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:o,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=o,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let o=this._getIdleWorker();o!==-1?(this._initWorker(o),this.workerStatus|=1<<o,this.workersResolve[o]=n,this.workers[o].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},I5=0,lp=2,C5=1,fp=2,S5=0,M5=1,R5=10,Q5=0,dp=9,hp=15,mp=16,pp=22,gp=37,vp=43,xp=76,yp=83,wp=97,Ep=100,bp=103,Bp=109,Ip=165,Cp=166,k5=class{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}},yi=class{constructor(e,t,n,o){this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=o,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,o=0;for(;this._dataView.getUint8(this._offset)!==t&&o<e;)o++,this._offset++;return o<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,o)}},eb=new Uint8Array([0]),Co=[171,75,84,88,32,50,48,187,13,10,26,10];function Ap(e){return typeof TextDecoder<"u"?new TextDecoder().decode(e):Buffer.from(e).toString("utf8")}function T5(e){let t=new Uint8Array(e.buffer,e.byteOffset,Co.length);if(t[0]!==Co[0]||t[1]!==Co[1]||t[2]!==Co[2]||t[3]!==Co[3]||t[4]!==Co[4]||t[5]!==Co[5]||t[6]!==Co[6]||t[7]!==Co[7]||t[8]!==Co[8]||t[9]!==Co[9]||t[10]!==Co[10]||t[11]!==Co[11])throw new Error("Missing KTX 2.0 identifier.");let n=new k5,o=17*Uint32Array.BYTES_PER_ELEMENT,r=new yi(e,Co.length,o,!0);n.vkFormat=r._nextUint32(),n.typeSize=r._nextUint32(),n.pixelWidth=r._nextUint32(),n.pixelHeight=r._nextUint32(),n.pixelDepth=r._nextUint32(),n.layerCount=r._nextUint32(),n.faceCount=r._nextUint32();let a=r._nextUint32();n.supercompressionScheme=r._nextUint32();let s=r._nextUint32(),l=r._nextUint32(),d=r._nextUint32(),u=r._nextUint32(),f=r._nextUint64(),A=r._nextUint64(),c=new yi(e,Co.length+o,3*a*8,!0);for(let k=0;k<a;k++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+c._nextUint64(),c._nextUint64()),uncompressedByteLength:c._nextUint64()});let m=new yi(e,s,l,!0),h={vendorId:m._skip(4)._nextUint16(),descriptorType:m._nextUint16(),versionNumber:m._nextUint16(),descriptorBlockSize:m._nextUint16(),colorModel:m._nextUint8(),colorPrimaries:m._nextUint8(),transferFunction:m._nextUint8(),flags:m._nextUint8(),texelBlockDimension:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],bytesPlane:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],samples:[]},g=(h.descriptorBlockSize/4-6)/4;for(let k=0;k<g;k++){let D={bitOffset:m._nextUint16(),bitLength:m._nextUint8(),channelType:m._nextUint8(),samplePosition:[m._nextUint8(),m._nextUint8(),m._nextUint8(),m._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&D.channelType?(D.sampleLower=m._nextInt32(),D.sampleUpper=m._nextInt32()):(D.sampleLower=m._nextUint32(),D.sampleUpper=m._nextUint32()),h.samples[k]=D}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(h);let p=new yi(e,d,u,!0);for(;p._offset<u;){let k=p._nextUint32(),D=p._scan(k),F=Ap(D),z=p._scan(k-D.byteLength);n.keyValue[F]=F.match(/^ktx/i)?Ap(z):z,p._offset%4&&p._skip(4-p._offset%4)}if(A<=0)return n;let w=new yi(e,f,A,!0),B=w._nextUint16(),v=w._nextUint16(),E=w._nextUint32(),b=w._nextUint32(),x=w._nextUint32(),i=w._nextUint32(),y=[];for(let k=0;k<a;k++)y.push({imageFlags:w._nextUint32(),rgbSliceByteOffset:w._nextUint32(),rgbSliceByteLength:w._nextUint32(),alphaSliceByteOffset:w._nextUint32(),alphaSliceByteLength:w._nextUint32()});let I=f+w._offset,C=I+E,S=C+b,T=S+x,R=new Uint8Array(e.buffer,e.byteOffset+I,E),L=new Uint8Array(e.buffer,e.byteOffset+C,b),M=new Uint8Array(e.buffer,e.byteOffset+S,x),Q=new Uint8Array(e.buffer,e.byteOffset+T,i);return n.globalData={endpointCount:B,selectorCount:v,imageDescs:y,endpointsData:R,selectorsData:L,tablesData:M,extendedData:Q},n}var Af,pr,vf,uf={env:{emscripten_notify_memory_growth:function(e){vf=new Uint8Array(pr.exports.memory.buffer)}}},D5=class{init(){return Af||(Af=typeof fetch<"u"?fetch("data:application/wasm;base64,"+up).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,uf)).then(this._init):WebAssembly.instantiate(Buffer.from(up,"base64"),uf).then(this._init),Af)}_init(e){pr=e.instance,uf.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!pr)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,o=pr.exports.malloc(n);vf.set(e,o),t=t||Number(pr.exports.ZSTD_findDecompressedSize(o,n));let r=pr.exports.malloc(t),a=pr.exports.ZSTD_decompress(r,t,o,n),s=vf.slice(r,r+a);return pr.exports.free(o),pr.exports.free(r),s}},up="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",df=new WeakMap,hf=0,mf,xa=class wi extends XA{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new B5,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){let t=new Yi(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);let n=t.loadAsync("basis_transcoder.js"),o=new Yi(this.manager);o.setPath(this.transcoderPath),o.setResponseType("arraybuffer"),o.setWithCredentials(this.withCredentials);let r=o.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([n,r]).then(([a,s])=>{let l=wi.BasisWorker.toString(),d=["/* constants */","let _EngineFormat = "+JSON.stringify(wi.EngineFormat),"let _TranscoderFormat = "+JSON.stringify(wi.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(wi.BasisFormat),"/* basis_transcoder.js */",a,"/* worker */",l.substring(l.indexOf("{")+1,l.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([d])),this.transcoderBinary=s,this.workerPool.setWorkerCreator(()=>{let u=new Worker(this.workerSourceURL),f=this.transcoderBinary.slice(0);return u.postMessage({type:"init",config:this.workerConfig,transcoderBinary:f},[f]),u})}),hf>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),hf++}return this.transcoderPending}load(t,n,o,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new Yi(this.manager);a.setResponseType("arraybuffer"),a.setWithCredentials(this.withCredentials),a.load(t,s=>{if(df.has(s))return df.get(s).promise.then(n).catch(r);this._createTexture(s).then(l=>n?n(l):null).catch(r)},o,r)}_createTextureFrom(t,n){let{faces:o,width:r,height:a,format:s,type:l,error:d,dfdFlags:u}=t;if(l==="error")return Promise.reject(d);let f;if(n.faceCount===6)f=new jA(o,s,xo);else{let A=o[0].mipmaps;f=n.layerCount>1?new YA(A,r,a,n.layerCount,s,xo):new jl(A,r,a,s,xo)}return f.minFilter=o[0].mipmaps.length===1?Gt:Gi,f.magFilter=Gt,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=Sp(n),f.premultiplyAlpha=!!(u&C5),f}async _createTexture(t,n={}){let o=T5(new Uint8Array(t));if(o.vkFormat!==Q5)return _5(o);let r=n,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:r},[t])).then(s=>this._createTextureFrom(s.data,o));return df.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),hf--,this}};xa.BasisFormat={ETC1S:0,UASTC_4x4:1};xa.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16};xa.EngineFormat={RGBAFormat:No,RGBA_ASTC_4x4_Format:QA,RGBA_BPTC_Format:kA,RGBA_ETC2_EAC_Format:RA,RGBA_PVRTC_4BPPV1_Format:CA,RGBA_S3TC_DXT5_Format:BA,RGB_ETC1_Format:SA,RGB_ETC2_Format:MA,RGB_PVRTC_4BPPV1_Format:IA,RGBA_S3TC_DXT1_Format:bA};xa.BasisWorker=function(){let e,t,n,o=_EngineFormat,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(h){let g=h.data;switch(g.type){case"init":e=g.config,s(g.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:w,width:B,height:v,hasAlpha:E,format:b,dfdFlags:x}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,faces:p,width:B,height:v,hasAlpha:E,format:b,dfdFlags:x},w)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function s(h){t=new Promise(g=>{n={wasmBinary:h,onRuntimeInitialized:g},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(h){let g=new n.KTX2File(new Uint8Array(h));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let w=g.isUASTC()?a.UASTC_4x4:a.ETC1S,B=g.getWidth(),v=g.getHeight(),E=g.getLayers()||1,b=g.getLevels(),x=g.getFaces(),i=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:I,engineFormat:C}=A(w,B,v,i);if(!B||!v||!b)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let S=[],T=[];for(let R=0;R<x;R++){let L=[];for(let M=0;M<b;M++){let Q=[],k,D;for(let z=0;z<E;z++){let _=g.getImageLevelInfo(M,z,R);R===0&&M===0&&z===0&&(_.origWidth%4!==0||_.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(k=_.origWidth,D=_.origHeight):(k=_.width,D=_.height);let H=new Uint8Array(g.getImageTranscodedSizeInBytes(M,z,0,I));if(!g.transcodeImage(H,M,z,R,I,0,-1,-1))throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");Q.push(H)}let F=m(Q);L.push({data:F,width:k,height:D}),T.push(F.buffer)}S.push({mipmaps:L,width:B,height:v,format:C})}return p(),{faces:S,buffers:T,width:B,height:v,hasAlpha:i,format:C,dfdFlags:y}}let d=[{if:"astcSupported",basisFormat:[a.UASTC_4x4],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.BC1,r.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.ETC1],engineFormat:[o.RGB_ETC1_Format],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC_4x4],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0}],u=d.sort(function(h,g){return h.priorityETC1S-g.priorityETC1S}),f=d.sort(function(h,g){return h.priorityUASTC-g.priorityUASTC});function A(h,g,p,w){let B,v,E=h===a.ETC1S?u:f;for(let b=0;b<E.length;b++){let x=E[b];if(e[x.if]&&x.basisFormat.includes(h)&&!(w&&x.transcoderFormat.length<2)&&!(x.needsPowerOfTwo&&!(c(g)&&c(p))))return B=x.transcoderFormat[w?1:0],v=x.engineFormat[w?1:0],{transcoderFormat:B,engineFormat:v}}return console.warn("THREE.KTX2Loader: No suitable compressed texture format found. Decoding to RGBA32."),B=r.RGBA32,v=o.RGBAFormat,{transcoderFormat:B,engineFormat:v}}function c(h){return h<=2?!0:(h&h-1)===0&&h!==0}function m(h){if(h.length===1)return h[0];let g=0;for(let B=0;B<h.length;B++){let v=h[B];g+=v.byteLength}let p=new Uint8Array(g),w=0;for(let B=0;B<h.length;B++){let v=h[B];p.set(v,w),w+=v.byteLength}return p}};var z5=new Set([No,kn,Fa]),pf={[Bp]:No,[wp]:No,[gp]:No,[vp]:No,[bp]:kn,[yp]:kn,[mp]:kn,[pp]:kn,[Ep]:Fa,[xp]:Fa,[hp]:Fa,[dp]:Fa,[Cp]:Kl,[Ip]:Kl},gf={[Bp]:jr,[wp]:Ho,[gp]:xo,[vp]:xo,[bp]:jr,[yp]:Ho,[mp]:xo,[pp]:xo,[Ep]:jr,[xp]:Ho,[hp]:xo,[dp]:xo,[Cp]:xo,[Ip]:xo};async function _5(e){let{vkFormat:t}=e;if(pf[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let n;e.supercompressionScheme===lp&&(mf||(mf=new Promise(async a=>{let s=new D5;await s.init(),a(s)})),n=await mf);let o=[];for(let a=0;a<e.levels.length;a++){let s=Math.max(1,e.pixelWidth>>a),l=Math.max(1,e.pixelHeight>>a),d=e.pixelDepth?Math.max(1,e.pixelDepth>>a):0,u=e.levels[a],f;if(e.supercompressionScheme===I5)f=u.levelData;else if(e.supercompressionScheme===lp)f=n.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let A;gf[t]===jr?A=new Float32Array(f.buffer,f.byteOffset,f.byteLength/Float32Array.BYTES_PER_ELEMENT):gf[t]===Ho?A=new Uint16Array(f.buffer,f.byteOffset,f.byteLength/Uint16Array.BYTES_PER_ELEMENT):A=f,o.push({data:A,width:s,height:l,depth:d})}let r;if(z5.has(pf[t]))r=e.pixelDepth===0?new To(o[0].data,e.pixelWidth,e.pixelHeight):new LA(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");r=new jl(o,e.pixelWidth,e.pixelHeight)}return r.mipmaps=o,r.type=gf[t],r.format=pf[t],r.colorSpace=Sp(e),r.needsUpdate=!0,Promise.resolve(r)}function Sp(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===M5?t.transferFunction===fp?Bo:TA:t.colorPrimaries===R5?t.transferFunction===fp?DA:zA:t.colorPrimaries===S5?Br:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Br)}var Hr=e=>+(e/1048576).toFixed(1),ul="isola-visit";function Mp(e){let t=e.isInterleavedBufferAttribute?e.data:e;return t.array?t.array.BYTES_PER_ELEMENT:t.userData&&t.userData.bpe||(e.normalized?2:4)}function L5(e){let t=new Set,n=0,o={};return e.traverse(r=>{if(!r.isMesh||!r.geometry)return;let a=r.geometry,s=0;for(let d of Object.values(a.attributes)){let u=d.isInterleavedBufferAttribute?d.data:d;t.has(u)||(t.add(u),s+=(d.isInterleavedBufferAttribute?u.stride*u.count:d.count*d.itemSize)*Mp(d))}a.index&&!t.has(a.index)&&(t.add(a.index),s+=a.index.count*Mp(a.index)),n+=s;let l=r.name.replace(/_c\d+(_c\d+)?$/,"")||r.material&&r.material.name||"?";o[l]=(o[l]||0)+s}),{bytes:n,by:o}}function F5(e,t=[]){let n=new Set,o=0,r=[],a=s=>{if(!s||!s.isTexture||s.isRenderTargetTexture||n.has(s)||!s.image)return;n.add(s);let l=s.image,d=l.width||0,u=l.height||0;if(!d||!u)return;let f=d*u*(s.isCompressedTexture?1:4)*(s.generateMipmaps||s.isCompressedTexture&&s.mipmaps&&s.mipmaps.length>1?4/3:1);o+=f,r.push({name:s.name||(l.src||"").split("/").pop().replace(/\?.*$/,"")||"unnamed",w:d,h:u,mb:Hr(f)})};e.traverse(s=>{let l=s.material?[].concat(s.material):[];for(let d of l){for(let u of["map","alphaMap","emissiveMap","normalMap","roughnessMap"])a(d[u]);if(d.uniforms)for(let u of Object.values(d.uniforms))a(u&&u.value)}});for(let s of t)a(s);return r.sort((s,l)=>l.mb-s.mb),{bytes:o,list:r}}function Rp(e){let{renderer:t,scene:n}=e,o=[],r=!1,a=null;try{let f=localStorage.getItem(ul);(f==="loading"||f==="ready")&&(a="died while "+f),localStorage.setItem(ul,"loading")}catch{}addEventListener("pagehide",()=>{try{localStorage.setItem(ul,"left")}catch{}});let s=null,l=-1e9,d=(f=!0)=>{let A=performance.now();(f||!s||A-l>1e4)&&(s={geo:L5(n),tex:F5(n,e.extraTextures||[])},l=A);let{geo:c,tex:m}=s,h=(e.targets?e.targets():[]).map(x=>({...x,mb:Hr(x.w*x.h*x.bpp)})),g=+h.reduce((x,i)=>x+i.mb,0).toFixed(1),p=o.slice().sort((x,i)=>x-i),w=p.length?{median:+p[p.length>>1].toFixed(1),p90:+p[Math.floor(p.length*.9)].toFixed(1),n:p.length}:null,B=performance.memory?Hr(performance.memory.usedJSHeapSize):null,v=e.load?e.load():{},E=x=>v[x]===void 0?null:Math.round(v[x]-v.t0),b=t.domElement;return{build:e.build,ua:navigator.userAgent,tier:e.tier?e.tier():null,dpr:+t.getPixelRatio().toFixed(2),canvas:[b.width,b.height],css:[innerWidth,innerHeight],geometryMB:Hr(c.bytes),geometryBy:Object.fromEntries(Object.entries(c.by).sort((x,i)=>i[1]-x[1]).slice(0,12).map(([x,i])=>[x,Hr(i)])),texturesMB:Hr(m.bytes),textures:m.list.slice(0,12),targetsMB:g,targets:h,totalMB:+(Hr(c.bytes)+Hr(m.bytes)+g+(B||0)).toFixed(0),heapMB:B,frame:w,programs:(t.info.programs||[]).length,load:{fetched:E("fetched"),parsed:E("parsed"),meadow:E("meadow"),visited:E("visited"),ready:E("ready"),meadowFetched:E("meadowFetched"),meadowReady:E("meadowReady")},ready:r,lastVisit:a}};window.STATS=()=>d(!0);let u=null;if(e.overlay){u=document.createElement("pre"),u.id="stats",u.style.cssText="position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(8px + env(safe-area-inset-top,0px));z-index:50;margin:0;padding:6px 8px;font:11px/1.35 ui-monospace,Menlo,monospace;color:#f4efe3;background:rgba(20,22,36,.62);border-radius:6px;pointer-events:none;white-space:pre;",document.body.appendChild(u);let f=()=>{let A=d(!1),c=A.tier||{};u.textContent=[`${A.build}  ${c.memory?"phone tier":"desktop tier"}${c.touch?" touch":""}  dpr ${A.dpr}  ${A.canvas[0]}x${A.canvas[1]}`,`gpu  geo ${A.geometryMB} + tex ${A.texturesMB} + targets ${A.targetsMB}${A.heapMB!=null?" + heap "+A.heapMB:""} = ${A.totalMB} MB`,`frame ${A.frame?A.frame.median+" ms (p90 "+A.frame.p90+")":"-"}  programs ${A.programs}${c.applied&&c.applied.length?"  ladder "+JSON.stringify(c.applied):""}`,`load  fetch ${A.load.fetched}  parse ${A.load.parsed}  build ${A.load.visited}  ready ${A.load.ready} ms  meadow ${A.load.meadowReady} ms`,A.lastVisit?`last visit: ${A.lastVisit}`:""].filter(Boolean).join(`
`)};setInterval(f,1e3),setTimeout(f,100)}return{frame(f){f>0&&f<500&&(o.push(f),o.length>240&&o.shift())},ready(){r=!0;try{localStorage.setItem(ul,"ready")}catch{}},snapshot:d}}function Qp({camera:e,grid:t,eye:n=1.8,pad:o=1.3}){let r={grid:t,boxes:[],lines:[],trunk:null,eye:n,pad:o};function a(m){let g=m.geometry.attributes.position;m.updateWorldMatrix(!0,!1);let p=new j,w=new dt().setFromObject(m),B={N:112,x0:w.min.x,z0:w.min.z,cw:(w.max.x-w.min.x)/112,ch:(w.max.z-w.min.z)/112,h:new Float32Array(12544).fill(-1e9)};for(let v=0;v<g.count;v++){p.fromBufferAttribute(g,v).applyMatrix4(m.matrixWorld);let E=Math.min(111,Math.max(0,Math.floor((p.x-B.x0)/B.cw))),x=Math.min(111,Math.max(0,Math.floor((p.z-B.z0)/B.ch)))*112+E;p.y>B.h[x]&&(B.h[x]=p.y)}for(let v=0;v<6;v++){let E=B.h.slice();for(let b=0;b<112;b++)for(let x=0;x<112;x++){let i=b*112+x;if(E[i]>-1e8)continue;let y=-1e9;for(let[I,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let S=x+I,T=b+C;if(S<0||T<0||S>=112||T>=112)continue;let R=E[T*112+S];R>y&&(y=R)}y>-1e8&&(B.h[i]=y)}}for(let v=0;v<12544;v++)B.h[v]<-1e8&&(B.h[v]=0);r.grid=B}function s(m,h){let g=r.grid;if(!g)return 0;let p=(m-g.x0)/g.cw-.5,w=(h-g.z0)/g.ch-.5;if(p<-1||w<-1||p>g.N||w>g.N)return 0;let B=Math.min(g.N-2,Math.max(0,Math.floor(p))),v=Math.min(g.N-2,Math.max(0,Math.floor(w))),E=Math.min(1,Math.max(0,p-B)),b=Math.min(1,Math.max(0,w-v)),x=g.h,i=g.N,y=x[v*i+B]*(1-E)+x[v*i+B+1]*E,I=x[(v+1)*i+B]*(1-E)+x[(v+1)*i+B+1]*E;return y*(1-b)+I*b}let l=new j,d=new j;function u(m,h,g){m.updateWorldMatrix(!0,!1),m.geometry.computeBoundingBox();let p=new j;m.matrixWorld.decompose(new j,new no,p);let w=m.geometry.boundingBox.clone();w.min.x-=h/p.x,w.max.x+=h/p.x,w.min.y-=h/p.y,w.max.y+=h/p.y,w.min.z-=h/p.z,w.max.z+=h/p.z,r.boxes.push({mat:m.matrixWorld.clone(),inv:m.matrixWorld.clone().invert(),bb:w,tag:g})}function f(m,h){m.updateWorldMatrix(!0,!1);let g=m.geometry.attributes.position,p=new j,w=[],B=0,v=0,E=-1e9;for(let R=0;R<g.count;R+=Math.max(1,Math.floor(g.count/2e3)))p.fromBufferAttribute(g,R).applyMatrix4(m.matrixWorld),w.push([p.x,p.z]),B+=p.x,v+=p.z,E=Math.max(E,p.y);B/=w.length,v/=w.length;let b=0,x=0,i=0;for(let[R,L]of w)b+=(R-B)**2,x+=(R-B)*(L-v),i+=(L-v)**2;let y=.5*Math.atan2(2*x,b-i),I=Math.cos(y),C=Math.sin(y),S=1e9,T=-1e9;for(let[R,L]of w){let M=(R-B)*I+(L-v)*C;S=Math.min(S,M),T=Math.max(T,M)}r.lines.push({ax:B+I*S,az:v+C*S,bx:B+I*T,bz:v+C*T,r:h,top:E+h})}function A(m,h){let g=m.dot(h);g<0&&m.addScaledVector(h,-g)}function c(m){let h=e.position;for(let w of r.boxes){if(l.copy(h).applyMatrix4(w.inv),!w.bb.containsPoint(l))continue;let B=[l.x-w.bb.min.x,w.bb.max.x-l.x,1/0,w.bb.max.y-l.y,l.z-w.bb.min.z,w.bb.max.z-l.z],v=0;for(let E=1;E<6;E++)B[E]<B[v]&&(v=E);v===0?l.x=w.bb.min.x:v===1?l.x=w.bb.max.x:v===3?l.y=w.bb.max.y:v===4?l.z=w.bb.min.z:l.z=w.bb.max.z,h.copy(l.applyMatrix4(w.mat)),m&&(d.set(v===0?-1:v===1?1:0,v===3?1:0,v===4?-1:v===5?1:0).transformDirection(w.mat),A(m,d))}for(let w of r.lines){if(h.y>w.top)continue;let B=w.bx-w.ax,v=w.bz-w.az,E=B*B+v*v||1,b=Math.min(1,Math.max(0,((h.x-w.ax)*B+(h.z-w.az)*v)/E)),x=h.x-(w.ax+b*B),i=h.z-(w.az+b*v),y=Math.hypot(x,i);if(y<w.r){let I=w.r/Math.max(y,1e-4);h.x=w.ax+b*B+x*I,h.z=w.az+b*v+i*I,m&&y>1e-4&&A(m,d.set(x/y,0,i/y))}}let g=r.trunk;if(g&&h.y<g.top){let w=h.x-g.x,B=h.z-g.z,v=Math.hypot(w,B);if(v<g.r){let E=g.r/Math.max(v,1e-4);h.x=g.x+w*E,h.z=g.z+B*E,m&&v>1e-4&&A(m,d.set(w/v,0,B/v))}}let p=Math.max(1.2,s(h.x,h.z)+r.eye);h.y<p&&(h.y=p,m&&m.y<0&&(m.y=0))}return{COLLIDE:r,groundY:s,registerBox:u,registerLine:f,buildGroundGrid:a,collideCamera:c}}function kp({camera:e,controls:t,canvas:n,hud:o,stickEl:r,turnEl:a,collideCamera:s,fov0:l,touchFirst:d,onHeroKey:u,groundY:f=null,locked:A=()=>!1}){let c=o,m=0,h={on:!0,vel:new j,yaw:0,pitch:0,roll:0,lookX:0,lookY:0,drag:!1,lastX:0,lastY:0,fov0:l};function g(){let D=new j;e.getWorldDirection(D),h.pitch=Math.asin(Dt.clamp(D.y,-1,1)),h.yaw=Math.atan2(-D.x,-D.z),h.roll=0,h.vel.set(0,0,0),h.lookX=h.lookY=0}let p={f:0,r:0},w=!1;function B(){document.body.classList.contains("touch")||(document.body.classList.add("touch"),w=!0,c.setAttribute("aria-label","Drag to look around. Use the stick to move."))}let v=D=>{D.pointerId===h.dragId&&(h.drag=!1,document.body.classList.remove("dragging"))};n.addEventListener("pointerdown",D=>{if(!(A()||!h.on||D.button>1)&&(D.pointerType==="touch"&&B(),!h.drag)){h.drag=!0,h.dragId=D.pointerId,h.lastX=D.clientX,h.lastY=D.clientY,document.body.classList.add("dragging");try{n.setPointerCapture(D.pointerId)}catch{}}}),addEventListener("pointermove",D=>{if(A()||!h.on||!h.drag||D.pointerId!==h.dragId)return;let F=D.pointerType==="touch"?.003:.0016,z=_=>Math.max(-150,Math.min(150,_));h.lookX-=z(D.clientX-h.lastX)*F,h.lookY-=z(D.clientY-h.lastY)*F,h.lastX=D.clientX,h.lastY=D.clientY}),addEventListener("pointerup",v),addEventListener("pointercancel",v),n.addEventListener("lostpointercapture",v),n.addEventListener("contextmenu",D=>{D.preventDefault(),h.drag&&v({pointerId:h.dragId})});let E=r.querySelector(".knob"),b={id:-1,cx:0,cy:0,R:40};function x(D){let F=D.clientX-b.cx,z=D.clientY-b.cy,_=Math.hypot(F,z),H=Math.min(_/b.R,1),G=_>0?F/_:0,N=_>0?z/_:0,P=H<.12?0:(H-.12)/.88;p.r=G*P,p.f=-N*P,E.style.transform=`translate(${(G*H*b.R).toFixed(1)}px, ${(N*H*b.R).toFixed(1)}px)`}function i(D){D&&D.pointerId!==b.id||(b.id=-1,p.f=p.r=0,r.classList.remove("live"),E.style.transform="")}r.addEventListener("pointerdown",D=>{if(A()||b.id>=0)return;B();let F=r.getBoundingClientRect();b.cx=F.left+F.width/2,b.cy=F.top+F.height/2,b.id=D.pointerId,r.classList.add("live");try{r.setPointerCapture(D.pointerId)}catch{}x(D),D.preventDefault()}),r.addEventListener("pointermove",D=>{D.pointerId===b.id&&x(D)}),r.addEventListener("pointerup",i),r.addEventListener("pointercancel",i),r.addEventListener("lostpointercapture",i),d&&B();function y(D){if(A())return;let z=D>0&&Math.abs(h.lookX)+Math.abs(h.lookY)<1e-7&&!k()?1:1-Math.exp(-D*14),_=h.lookX*z,H=h.lookY*z;h.lookX-=_,h.lookY-=H,h.yaw+=_,h.pitch=Dt.clamp(h.pitch+H,-1.25,1.25);let G=h.yaw,N=h.pitch,P=Math.cos(N),O=h.ground&&h.ground.update(e.position,D),K=!!(O&&O.walk),U=K?R.set(-Math.sin(G),0,-Math.cos(G)):R.set(-Math.sin(G)*P,Math.sin(N),-Math.cos(G)*P),q=L.set(Math.cos(G),0,-Math.sin(G)),W=M.set(0,0,0);S.w&&W.add(U),S.s&&W.sub(U),S.d&&W.add(q),S.a&&W.sub(q),(p.f||p.r)&&W.addScaledVector(U,p.f).addScaledVector(q,p.r);let V=W.lengthSq()>0,oe=f?f(e.position.x,e.position.z):0,te=oe>.15?1-Math.min(1,Math.max(0,(e.position.y-oe-6)/14)):0,ae=O?O.speed:18,$=ae+(Math.min(ae,9)-ae)*te;if(V){let Z=W.length();W.multiplyScalar($*Math.min(Z,1)/Z)}let ee=V?4:6;if(V&&(m+=D,m>=.65&&c.classList.add("used")),h.vel.lerp(W,1-Math.exp(-D*ee)),!V&&h.vel.lengthSq()<1e-4&&h.vel.set(0,0,0),e.position.addScaledVector(h.vel,D),K)h.ground.constrain(e.position,h.vel,D);else{e.position.y<1.2&&(e.position.y=1.2,h.vel.y<0&&(h.vel.y=0));let Z=e.position.x-14.5,he=e.position.z,fe=Math.hypot(Z,he);fe>300&&(e.position.x=14.5+Z*300/fe,e.position.z=he*300/fe)}h.roll=0,e.rotation.set(N,G,0,"YXZ"),K||s(h.vel),t.target.copy(e.position).addScaledVector(U,60)}let I=new Set(["w","a","s","d"]);function C(D){return D instanceof Element&&!!D.closest('input, select, textarea, [contenteditable="true"]')}addEventListener("keydown",D=>{if(A()||D.repeat||D.isComposing||D.metaKey||D.ctrlKey||D.altKey||C(D.target))return;let F=D.key.toLowerCase();if(F==="h"){h.ground?.guiding||u();return}I.has(F)&&(S[F]=!0,c.querySelector(`[data-key="${F}"]`).classList.add("held"),D.preventDefault())}),addEventListener("keyup",D=>{let F=D.key.toLowerCase();I.has(F)&&(S[F]=!1,c.querySelector(`[data-key="${F}"]`).classList.remove("held"))});let S={w:!1,a:!1,s:!1,d:!1};function T(){for(let D in S)S[D]=!1;c.querySelectorAll(".held").forEach(D=>D.classList.remove("held")),h.drag=!1,document.body.classList.remove("dragging"),h.lookX=h.lookY=0,h.vel.set(0,0,0),i()}addEventListener("blur",T),addEventListener("focusin",D=>{C(D.target)&&T()}),addEventListener("visibilitychange",()=>{document.hidden&&T()});let R=new j,L=new j,M=new j;function Q(D){if(A()||!(S.w||S.a||S.s||S.d)||(e.getWorldDirection(R),R.y=0,R.lengthSq()<1e-6))return;R.normalize(),L.set(-R.z,0,R.x);let F=Math.max(t.getDistance(),8)*.2*D;M.set(0,0,0),S.w&&M.addScaledVector(R,F),S.s&&M.addScaledVector(R,-F),S.d&&M.addScaledVector(L,F),S.a&&M.addScaledVector(L,-F),e.position.add(M),t.target.add(M);let z=t.target.x-14.5,_=t.target.z,H=Math.hypot(z,_);if(H>260){let G=260/H,N=new j(z*(G-1),0,_*(G-1));t.target.add(N),e.position.add(N)}}function k(){return S.w||S.a||S.s||S.d||!!(p.f||p.r)||h.drag||h.vel.lengthSq()>1e-4||Math.abs(h.lookX)+Math.abs(h.lookY)>1e-4}return{FLY:h,MOVE:p,KEYS:S,syncFromCamera:g,fly:y,walk:Q,releaseMovement:T,enableTouch:B,active:k,get touchActive(){return w}}}function Tp({renderer:e,q:t,touchFirst:n,dev:o,knobs:r,mirrorTarget:a,onDprChange:s,light:l=!1,hooks:d={}}){let u=n||t.get("tier")==="phone"||l;u&&(r.shadow=2048),o&&t.get("shadow")&&(r.shadow=+t.get("shadow"));let f=M=>Math.min(M,l?1:u?1.5:2),A=f(devicePixelRatio),c=()=>t.get("dpr")?Math.max(.5,Math.min(+t.get("dpr")||A,A)):A,m=c(),h=u?2e6:42e5,g=M=>{let Q=innerWidth*innerHeight*M*M;return Q>h?M*Math.sqrt(h/Q):M},p={on:!t.has("capture")&&t.get("tier")!=="full"&&!t.get("dpr"),readyAt:0,t0:performance.now(),dts:[],span:0,period:1/0,late:0,calm:0,lastDown:0,lastStepUp:0,step:0,applied:[],undo:[],ups:[],ladder:u?[{dpr:1.25},{dpr:1},{kuwHalf:!0},{shadow:1024},{shadowHold:!0}]:[{dpr:1.5},{dpr:1.25},{mirror:256},{shadow:2048},{shadow:1024},{mirrorHalf:!0},{samples:0},{bladeNear:.5},{dpr:1}]},w=1/0;function B(){e.setDrawingBufferSize(innerWidth,innerHeight,g(m)),s()}function v(M){m=M,B()}let E,b=!1;function x(){clearTimeout(E),b=!1,E=setTimeout(()=>{b=innerWidth>0&&innerHeight>0},100)}function i(){return b?(b=!1,B(),!0):!1}function y(){typeof matchMedia=="function"&&matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change",()=>{A=f(devicePixelRatio),m=Math.min(c(),w),x(),y()},{once:!0})}y();function I(M){let Q=[];if(M.dpr!==void 0){if(M.dpr>=m)return null;let k=w;w=M.dpr,v(Math.min(m,w)),Q.push(()=>{w=k,v(Math.min(c(),w))})}if(M.mirror){let k=a();if(!k)return null;let D=k.width;k.setSize(M.mirror,M.mirror),Q.push(()=>k.setSize(D,D))}if(M.shadow){let k=r.shadow;r.shadow=Math.min(r.shadow||4096,M.shadow),Q.push(()=>{r.shadow=k})}if(M.mirrorHalf){let k=r.mirrorHalf;r.mirrorHalf=!0,Q.push(()=>{r.mirrorHalf=k})}if(M.shadowHold){let k=r.shadowHold;r.shadowHold=!0,Q.push(()=>{r.shadowHold=k})}if(M.kuwHalf&&d.kuwHalf){let k=d.kuwHalf(!0);Q.push(()=>d.kuwHalf(k))}if(M.samples!==void 0&&d.samples){let k=d.samples(M.samples);Q.push(()=>d.samples(k))}if(M.bladeNear!==void 0&&d.bladeNear){let k=d.bladeNear(M.bladeNear);Q.push(()=>d.bladeNear(k))}return p.applied.push(M),console.info("tier: "+JSON.stringify(M)+" (late frames)"),()=>{for(let k of Q)k();p.applied.splice(p.applied.lastIndexOf(M),1),console.info("tier: back from "+JSON.stringify(M))}}let C=2e3,S=1e4;function T(M){return M.sort((Q,k)=>Q-k),M[Math.floor(M.length*.1)]}if(p.on&&typeof requestAnimationFrame=="function"){let M=[],Q=0,k=performance.now(),D=F=>{let z=F-k;k=F,z>0&&z<200&&(M.push(z),Q+=z),Q>=C&&M.length>=30&&(p.period=Math.min(p.period,T(M)),M.length=0,Q=0),!p.readyAt&&performance.now()-p.t0<6e4&&requestAnimationFrame(D)};requestAnimationFrame(F=>{k=F,requestAnimationFrame(D)})}function R(M,Q,k=20){if(M>=200||(p.dts.push(M),p.span+=M,p.span<C||p.dts.length<30))return;let D=p.dts;p.dts=[],p.span=0,p.period=Math.min(p.period,T(D));let F=Math.max(1.5*p.period,k),z=0;for(let H of D)H>F&&z++;if(p.late=z/D.length,p.late>.2){if(p.calm=0,Q-p.lastDown<4e3&&p.lastStepUp<p.lastDown)return;for(;p.step<p.ladder.length;){let H=p.step++,G=I(p.ladder[H]);if(G){p.undo.push({i:H,undo:G}),p.lastDown=Q;break}}return}p.calm=p.late<.02?p.calm+C:0;let _=p.undo[p.undo.length-1];p.calm<S||!_||(p.ups[_.i]||0)>=2||(p.undo.pop(),_.undo(),p.step=_.i,p.ups[_.i]=(p.ups[_.i]||0)+1,p.calm=0,p.lastStepUp=Q)}return{memory:u,light:l,TIER:p,get dpr(){return m},fitDpr:g,applyDpr:v,tierApply:I,tierStep:R,wholeLadder:()=>{for(let M of p.ladder)I(M);p.step=p.ladder.length},requestResize:x,resizeForFrame:i,get resizePending(){return b}}}function xf(e,t){let n=e.capabilities.getMaxAnisotropy();e.capabilities.getMaxAnisotropy=()=>Math.min(t,n)}function Dp(e){let n=new Uint8Array(131072),o=30263;function r(A,c){let m=new Float32Array(A*c);for(let h=0;h<m.length;h++)o=Math.imul(o,1664525)+1013904223>>>0,m[h]=o/4294967296-.5;return(h,g)=>{let p=h*A/256,w=g*c/256,B=Math.floor(p),v=Math.floor(w),E=p-B,b=w-v,x=i=>m[i*A+B]*(1-E)+m[i*A+(B+1)%A]*E;return x(v)*(1-b)+x((v+1)%c)*b}}let a=r(256,256),s=r(108,132),l=r(36,95),d=r(21,18),u=A=>Math.min(255,Math.max(0,Math.round(127.5+255*A)));for(let A=0;A<256;A++)for(let c=0;c<256;c++){let m=2*(A*256+c),h=l(c,A);n[m]=u(.54*a(c,A)+.67*s(c,A)+.38*h),n[m+1]=u(1.08*d(c,A)+.46*h)}let f=new e.DataTexture(n,256,256,e.RGFormat);return f.wrapS=f.wrapT=e.RepeatWrapping,f.minFilter=f.magFilter=e.LinearFilter,f.needsUpdate=!0,f}function zp({renderer:e,samples:t,halfKuwahara:n=!1}){let o=new Cr(2,2,{minFilter:Gt,magFilter:Gt,colorSpace:Bo,samples:t});o.depthTexture=new qi(2,2),o.depthTexture.type=EA;let r=new Pa,a=new PA(-1,1,1,-1,0,1),s=new yt({defines:{FAST:1,CEL:0},uniforms:{tPaper:{value:Dp(Ke)},tDiffuse:{value:o.texture},tDepth:{value:o.depthTexture},tBox:{value:null},uRes:{value:new ke(2,2)},uRadius:{value:4},uGrain:{value:.04},uMix:{value:.12},uEdge:{value:.35},uSat:{value:1.1},uCel:{value:0},uSepia:{value:.1},uTime:{value:0},uNear:{value:.5},uFar:{value:6e3}},vertexShader:`varying vec2 vUv;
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
      }`});r.add(new Be(new Po(2,2),s));let l=n,d,u;function f(){let y=l?Gt:jn,I={type:Ho,minFilter:y,magFilter:y,depthBuffer:!1,generateMipmaps:!1};d?.dispose(),u?.dispose(),d=new Cr(2,2,{...I,minFilter:jn,magFilter:jn}),u=new Cr(2,2,I)}f();let A=new yt({glslVersion:Yl,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:`varying vec2 vUv;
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
      }`}),c=new yt({glslVersion:Yl,uniforms:{tA:{value:null},uStep:{value:new ke}},vertexShader:A.vertexShader,fragmentShader:`precision highp float;
      varying vec2 vUv;
      uniform sampler2D tA; uniform vec2 uStep;
      layout(location = 0) out vec4 oBox;
      void main(){
        vec4 row[5], sum = vec4(0.);
        for (int i = 0; i < 5; i++){ row[i] = texture2D(tA, vUv + float(i - 2) * uStep); sum += row[i]; }
        vec3 mean = sum.rgb * .2; float a = sum.a;
        for (int i = 0; i < 5; i++){ vec3 d = row[i].rgb - mean; a += dot(d, d); }
        oBox = vec4(mean, a * .2);
      }`}),m=new Pa,h=new Pa;m.add(new Be(new Po(2,2),A)),h.add(new Be(new Po(2,2),c));let g=(()=>{let y=e.getContext();return!!(y.getExtension("EXT_color_buffer_float")||y.getExtension("EXT_color_buffer_half_float"))})();g||console.warn("post: no float colour buffers - Kuwahara keeps the 100-tap loop");function p(){let y=e.getPixelRatio(),I=Math.floor(innerWidth*y),C=Math.floor(innerHeight*y);o.setSize(I,C);let S=l?.5:1;d.setSize(Math.ceil(I*S),Math.ceil(C*S)),u.setSize(d.width,d.height),s.uniforms.tDepth.value=o.depthTexture,s.uniforms.uRes.value.set(I,C)}p();function w(y,I,C){s.uniforms.uNear.value=I.near,s.uniforms.uFar.value=I.far,e.setRenderTarget(o),e.render(y,I);let S=g&&!C.kuwLoop&&s.uniforms.uRadius.value===4&&s.uniforms.uMix.value>.001;if(S){let L=A.uniforms;L.tA.value=o.texture,L.uStep.value.set(1/o.width,0),e.setRenderTarget(d),e.render(m,a),c.uniforms.tA.value=d.texture,c.uniforms.uStep.value.set(0,1/d.height),e.setRenderTarget(u),e.render(h,a),s.uniforms.tBox.value=u.texture}let T=s.defines,R=s.uniforms.uCel.value>.001?1:0;(T.FAST!==+S||T.CEL!==R)&&(T.FAST=+S,T.CEL=R,s.needsUpdate=!0),e.setRenderTarget(null),e.render(r,a)}async function B(y,I,C=null){let S=e.getRenderTarget();try{e.setRenderTarget(o);let T=C?e.compileAsync(v(C),I,y):e.compileAsync(y,I),R=g&&Promise.all([m,h].map(M=>e.compileAsync(M,a)));e.setRenderTarget(null),s.defines.FAST=+g;let L=e.compileAsync(r,a);await Promise.all([T,R,L])}finally{e.setRenderTarget(S)}}let v=y=>({traverse:I=>y.forEach(I),traverseVisible(){}});function E(y,I,C){let S=e.getRenderTarget();try{e.setRenderTarget(o),e.compile(v([y]),C,I)}finally{e.setRenderTarget(S)}}function b(y){o.samples!==y&&(o.samples=y,o.dispose())}function x(y){l!==!!y&&(l=!!y,f(),p())}return{material:s,resize:p,render:w,prepare:B,prepareOne:E,targets:()=>[{name:"painterly "+o.samples+"x",w:o.width,h:o.height,bpp:8*(o.samples+1)},{name:"kuwahara",w:d.width,h:d.height,bpp:16}],setSamples:b,setKuwaharaHalf:x,get kuwaharaHalf(){return l},get samples(){return o.samples},get target(){return o}}}function dl(e,t,n){let o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function _p(e,t){let n=e?.uniforms?.uGroundBox?.value;if(!n)return 0;let o=Math.max(n.x-t.x,0,t.x-n.x-n.z),r=Math.max(n.y-t.z,0,t.z-n.y-n.w),a=Math.hypot(o,r);return a<=8?1:1-dl(8,32,a)*(1-dl(.06,.16,(t.y-.02)/a))}function Lp(e,t,n,o){let r=e?.tex?.image,a=e?.uniforms?.uGroundBox?.value;if(!r?.data||!a||t.y>10||t.y<.5)return n;let{width:s,height:l,data:d}=r,u=(t.x-a.x)*s/a.z-1,f=(t.z-a.y)*l/a.w-1;if(!(u>=-.5&&f>=-.5&&u<s-1&&f<l-1))return n;let A=Math.max(0,u),c=Math.max(0,f),m=Math.floor(A),h=Math.floor(c),g=A-m,p=c-h,w=4*(m+h*s)+3,B=w+4*s,v=d[w]+(d[w+4]-d[w])*g,E=d[B]+(d[B+4]-d[B])*g,b=8-(v+(E-v)*p)*(16/255),x=dl(2.9,6.3,b)*(1-dl(5.5,10,t.y));return n+(Math.min(o?.085:.13,n)-n)*x}var Ei=class e extends Be{constructor(t,n={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Wi;let o=this,r=n.color!==void 0?new ct(n.color):new ct(8355711),a=n.textureWidth||512,s=n.textureHeight||512,l=n.clipBias||0,d=n.shader||e.ReflectorShader,u=n.multisample!==void 0?n.multisample:4,f=new Ui,A=new j,c=new j,m=new j,h=new et,g=new j(0,0,-1),p=new vt,w=new j,B=new j,v=new vt,E=new et,b=new et,x=this.camera,i=new Cr(a,s,{samples:u,type:Ho}),y=new et;this.projectionInverse=y,n.soft&&(i.texture.generateMipmaps=!0,i.texture.minFilter=Gi,i.depthTexture=new qi(a,s));let I=new yt({name:d.name!==void 0?d.name:"unspecified",uniforms:NA.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});I.uniforms.tDiffuse.value=i.texture,I.uniforms.color.value=r,I.uniforms.textureMatrix.value=E,this.material=I,this.onBeforeRender=function(C,S,T){if(o.holdAll&&!o.holdDirection||(c.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(T.matrixWorld),h.extractRotation(o.matrixWorld),A.set(0,0,1),A.applyMatrix4(h),w.subVectors(c,m),w.dot(A)>0))return;if(w.reflect(A).negate(),w.add(c),h.extractRotation(T.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),B.subVectors(c,g),B.reflect(A).negate(),B.add(c),x.position.copy(w),o.holdAll){x.updateMatrixWorld(),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(b),E.multiply(x.matrixWorldInverse),E.multiply(o.matrixWorld);return}if(x.up.set(0,1,0),x.up.applyMatrix4(h),x.up.reflect(A),x.lookAt(B),x.far=T.far,x.updateMatrixWorld(),x.projectionMatrix.copy(T.projectionMatrix),x.projectionMatrix.elements[8]*=-1,o.margin>1){let D=x.projectionMatrix.elements,F=o.margin;D[0]/=F,D[5]/=F,D[8]/=F,D[9]/=F}{let D=x.projectionMatrix.elements,F=D[14]/(D[10]-1),z=6e4;D[10]=-(z+F)/(z-F),D[14]=-2*z*F/(z-F)}b.copy(x.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(x.projectionMatrix),E.multiply(x.matrixWorldInverse),E.multiply(o.matrixWorld),f.setFromNormalAndCoplanarPoint(A,c),f.applyMatrix4(x.matrixWorldInverse),p.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let R=x.projectionMatrix;if(v.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14],p.multiplyScalar(2/p.dot(v)),R.elements[2]=p.x,R.elements[6]=p.y,R.elements[10]=p.z+1-l,R.elements[14]=p.w,o.holdTexture)return;y.copy(R).invert(),o.visible=!1;let L=C.getRenderTarget(),M=C.xr.enabled,Q=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(i),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,x),C.xr.enabled=M,C.shadowMap.autoUpdate=Q,C.setRenderTarget(L);let k=T.viewport;k!==void 0&&C.state.viewport(k),o.visible=!0},this.getRenderTarget=function(){return i},this.dispose=function(){i.dispose(),o.material.dispose()}}};Ei.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Fp(e){let t=null,n=!1,o=!1,r=!1,a=0,s=e.ANY_SAMPLES_PASSED_CONSERVATIVE;return{update(l){return l||(o=r=!1,a=0),t&&!n&&e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE)&&(r=o&&!e.getQueryParameter(t,e.QUERY_RESULT),e.deleteQuery(t),t=null),r},begin(l){t||l<a||!e.createQuery||e.isContextLost()||(t=e.createQuery(),t&&(o=n=!0,e.beginQuery(s,t),a=l+(r?75:240)))},end(){n&&(e.endQuery(s),n=!1)}}}function Hp(e,t,n,o,r=!1){return e&&n>=0&&n<(t?330:r?125:o?63:32)}function Np({renderer:e,camera:t,scene:n,memoryTier:o,time:r,shadow:a,boatWaterline:s,sun:l,dev:d=[],ground:u=null,mirror:{MIRROR:f,MIRROR_KEEP:A,LOD:c,knobs:m,applyBladeLod:h,skip:g=[],leaf:p=null,holdFrame:w=null,lods:B=null}}){let v=new Ei(new Ki(2620,72),{clipBias:0,textureWidth:512,textureHeight:512,color:16777215,soft:!0,multisample:o&&!(typeof location<"u"&&/[?&]mmsaa=4/.test(location.search))?0:4});v.margin=o?1.12:1;{let Q=e.getContext();!Q.getExtension("EXT_color_buffer_float")&&!Q.getExtension("EXT_color_buffer_half_float")&&(v.getRenderTarget().texture.type=xo)}v.rotation.x=-Math.PI/2,v.position.set(14.5,.02,0);let E=v.material;E.uniforms.uTime=r,Object.assign(E.uniforms,{uShMatrix:a.matrix,uShMap:a.map,uShSize:a.size,uShOn:a.on,uShLite:a.lite}),E.uniforms.uBoatPointCount={value:0},E.uniforms.uBoatPlanes={value:Array.from({length:32},()=>new j)},E.uniforms.uBoatCenter={value:new ke},s.then(Q=>{H5(Q).forEach((k,D)=>E.uniforms.uBoatPlanes.value[D].set(...k)),E.uniforms.uBoatCenter.value.set(...Q.center),E.uniforms.uBoatPointCount.value=Q.polygon.length}).catch(Q=>console.error(Q));let b=v.getRenderTarget(),x=Fp(e.getContext()),i=-1/0;Object.assign(E.uniforms,{tMirrorDepth:{value:b.depthTexture},uMirrorProjInv:{value:v.projectionInverse},uMirrorRad:{value:new ke(1,1)},uMirrorSize:{value:new ke(b.width,b.height)},uSoft:{value:new ke(.008,1)}}),E.uniforms.uSun=l;let y=Array.from({length:6},()=>new vt(0,0,0,0));E.uniforms.uRip={value:y},E.uniforms.uGlitter={value:new vt(.1,.35,.1,.6)},Object.assign(E.uniforms,{uBoatAxis:Bt.axis,uBoatHeave:Bt.heave,uBoatRoll:Bt.roll,uBoatPitch:Bt.pitch}),E.uniforms.uCamF={value:new ke(0,-1)},E.uniforms.uVfov={value:Dt.degToRad(t.fov)},E.uniforms.uCamPitch={value:0},u&&Object.assign(E.uniforms,u.uniforms,{uBedTile:Dn.bed}),o&&(E.defines=Object.assign(E.defines||{},{CHEAP_WATER:""}));for(let Q of d)E.defines=Object.assign(E.defines||{},{["WDEV_"+Q.toUpperCase()]:""});v.updateMatrixWorld(!0),E.uniforms.uSeaWorldInverse={value:v.matrixWorld.clone().invert()},E.polygonOffset=!1,u&&(E.blending=vA,E.blendSrcAlpha=xA,E.blendDstAlpha=yA),E.vertexShader=`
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
      radius+=vec2(1.52/${(2*Vo.half).toFixed(1)})+1.1/max(vec2(1.),uShSize);
      vWaterShadow=vec4(max(vec2(0.),centre-radius),min(vec2(1.),centre+radius));`:"vWaterShadow=vec4(0.,0.,1.,1.);"}
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,E.fragmentShader=`
    ${wo}
    ${u?`#define WATER_GROUND
`+lr+a1:""}
    ${ru}
    ${g0}
    uniform sampler2D tDiffuse;
    uniform sampler2D tMirrorDepth;
    uniform mat4 uShMatrix;
    ${ii}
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
          const float BOX = ${(2*Vo.half).toFixed(1)};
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
        vec3 fw = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        float ga = floor(atan(fw.z, fw.x) / 0.39269908 + 0.5) * 0.39269908;
        vec2 gn = vec2(cos(ga), sin(ga));
        vec2 g = vec2(dot(rel, vec2(-gn.y, gn.x)), dot(rel, gn));
        vec2 gPx = max(fwidth(g), vec2(1e-5));
        vec3 V = normalize(cameraPosition - vWorld), Ls = normalize(uSun);
        vec3 H = normalize(V + Ls);
        vec2 sl = H.xz / max(H.y, 1e-3);
        float pr = exp(-dot(sl, sl) / (2.0 * uGlitter.x * uGlitter.x)) * smoothstep(0.0, 0.08, Ls.y)
                 * litSun * (1.0 - smoothstep(1200.0, 2400.0, d));
        float glint = 0.0;
        if (pr > 0.003) {
          vec2 cs = exp2(ceil(log2(gPx * vec2(16.0, 4.0))));
          vec2 q = g / cs, id = floor(q) + vec2(0.0, 0.37 * log2(cs.y)), fr = fract(q) - 0.5;
          float h1 = hash(id + 1.7), h2 = hash(id.yx + 5.1), h3 = hash(id * 1.31 + 9.3);
          float ph = fract(uTime * (0.7 + 0.9 * h2) + h3);
          float flash = smoothstep(0.0, 0.10, ph) * (1.0 - smoothstep(0.14, 0.32, ph));
          vec2 dc = fr - (vec2(h2, h3) - 0.5) * 0.4;
          float h4 = hash(id * 0.71 + 23.1), sz = mix(0.55, 1.1, h4);
          float dab = 1.0 - smoothstep(0.10 * sz, 0.38 * sz, length(dc));
          glint = step(h1, pr * uGlitter.y) * flash * dab * mix(0.35, 1.0, h4 * h2);
        }
        col = mix(col, vec3(1.0, 0.95, 0.84), uGlitter.z * pr + uGlitter.w * glint);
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
    }`;{let Q=v.onBeforeRender,k=new ho,D=new et,F=[];v.drawMirror=function(..._){if(m.noMirror)return;let H=m.mirrorHoldMode!=="texture";v.holdAll=C&&H,v.holdDirection=m.mirrorHoldMode==="direction",v.holdTexture=C&&!H;let G=()=>{Q.apply(this,_);let K=v.camera.projectionMatrix.elements;E.uniforms.uMirrorRad.value.set(K[0]/2,K[5]/2),E.uniforms.uMirrorSize.value.set(b.width,b.height)};if(C){(!v.holdAll||v.holdDirection)&&G();return}S.copy(t.matrixWorld),T.copy(t.projectionMatrix),i=performance.now(),B&&B.mirror(),f.value=1;let N=a.lite.value;N&&m.mirrorPlain!==!1&&(a.lite.value=2);let P=A.value;m.mirrorKeep===void 0&&(A.value=Lp(u,t.position,P,o));let O=m.mirrorKeep===void 0?_p(u,t.position):0;h(t,A.value,c.value>=.5,m.lodRangeOff,!0,O),p&&p.mirror();for(let K of g)F.push(K.visible),K.visible=!1;try{G()}finally{f.value=0,a.lite.value=N,A.value=P;for(let K=g.length-1;K>=0;K--)g[K].visible=F.pop();p&&p.main(),B&&B.main(),h(t,1,c.value>=.5,m.lodRangeOff)}};let z=n.onAfterShadows;n.onAfterShadows=function(_,H,G){z&&z.apply(this,arguments),!(G!==t||!v.visible)&&(D.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k.setFromProjectionMatrix(D),(!v.frustumCulled||k.intersectsObject(v))&&v.drawMirror(_,H,G))},v.onBeforeRender=function(_,H,G){G===t&&x.begin(performance.now())},v.onAfterRender=function(_,H,G){G===t&&x.end()}}v.renderOrder=1,n.add(v);let I=new j,C=!1,S=new et,T=new et,R=()=>m.mirrorHold!==void 0&&m.mirrorHold!==null?!!m.mirrorHold:(m.mirrorHalf!==void 0?m.mirrorHalf:o)&&!m.mirrorEveryFrame&&!!(w?w():(L++&1)===1),L=0;function M(Q,k,D=!1,F=null){let z=F?Math.hypot(Q.position.x-F.x,Q.position.z-F.z):1/0,_=D?0:Dt.smoothstep(z,3.2,6.4);k.value=v.position.y=.02+_*(Lu(E.uniforms.uTime.value)-.02),v.updateMatrixWorld(),E.uniforms.uSeaWorldInverse.value.copy(v.matrixWorld).invert(),Q.updateWorldMatrix(!0,!1);let H=S.equals(Q.matrixWorld)&&T.equals(Q.projectionMatrix),G=x.update(H),N=performance.now()-i;m.mirrorHold!=null||m.mirrorEveryFrame||m.mirrorHalf===!1?C=R()&&(m.mirrorHold!=null||H):C=Hp(H,G,N,o,R()),!(C&&m.mirrorHoldMode!=="texture")&&(Q.getWorldDirection(I),v.material.uniforms.uCamPitch.value=Math.min(Math.max(-I.y,0),1),v.material.uniforms.uVfov.value=Dt.degToRad(Q.fov),I.y=0,I.lengthSq()>1e-6&&(I.normalize(),v.material.uniforms.uCamF.value.set(I.x,I.z)))}return{mesh:v,updateCamera:M,ripples:y}}function H5({polygon:e,center:t}){return e.map(([n,o],r)=>{let[a,s]=e[(r+1)%e.length],l=Math.hypot(a-n,s-o);if(!l)return[0,0,1];let d=(s-o)/l,u=(n-a)/l;return[d,u,d*(n-t[0])+u*(o-t[1])]})}var Pp=new Set(["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"]),yf={_broot:0,_bmeta:3,_sroot:6,_smeta:9,_leaf_pivot:12,_leaf_axis:15,_leaf_seed:18},jo=(e,t)=>!!(e.attributes[t]||e.attributes[t+"q"]||e.userData.treeRows&&t in yf);function wf(e,t){let n=e.attributes[t];if(n)return n;let o=e.userData.treeRows;if(o&&t in yf){let l=yf[t],d=o.rows,u=o.ids,f=(A,c)=>d[u.getX(A)*20+l+c];return{count:u.count,getX:A=>f(A,0),getY:A=>f(A,1),getZ:A=>f(A,2)}}let r=e.attributes[t+"q"],a=e.userData.quantGpu&&e.userData.quantGpu[t];if(!r||!a)return null;let s=(l,d)=>a.c[d]+a.h[d]*r.getComponent(l,d);return{count:r.count,getX:l=>s(l,0),getY:l=>s(l,1),getZ:l=>s(l,2)}}var hl=new Map;async function Gp(e,t,n){let o=e.userData.treeTable,r=e.attributes._tree_id;if(!o||!r)return;let a=hl.get(o);if(!a){let s=t.getObjectByName(o),l=s&&(s.geometry||s.children[0]?.geometry);if(!l){console.warn("tree table missing: "+o);return}let d=p=>{let w=p==="_BROOT"?"position":p.toLowerCase(),B=l.attributes[w]||l.attributes[w+"q"],v=l.userData.quant&&l.userData.quant[p==="_BROOT"?"POSITION":p]||l.userData.quantGpu&&l.userData.quantGpu[w],E=B.isInterleavedBufferAttribute?B.data.array:B.array,b=E instanceof Int16Array;return{count:B.count,n:B.itemSize,get:(x,i)=>b?v.c[i]+v.h[i]*B.getComponent(x,i):B.getComponent(x,i)}},u=["_BROOT","_BMETA","_SROOT","_SMETA","_LEAF_PIVOT","_LEAF_AXIS","_LEAF_SEED"].map(d),f=u[0].count,A=new Float32Array(f*20);for(let p=0;p<f;p++){n&&!(p%2048)&&await n();let w=p*20;for(let B of u)for(let v=0;v<B.n;v++)A[w++]=B.get(p,v)}let c=1024,m=Math.ceil(f*5/c),h=new Float32Array(c*m*4);h.set(A.subarray(0,Math.min(A.length,c*m*4)));let g=new To(h,c,m,No,jr);g.magFilter=g.minFilter=jn,g.needsUpdate=!0,a={rows:A,tex:g,n:f,uniforms:{uTreeTab:{value:g},uTreeTabW:{value:c}}},hl.set(o,a),s.visible=!1,s.removeFromParent(),console.info(`tree table ${o}: ${f} records, ${c}x${m} float texels`)}e.userData.treeRows={rows:a.rows,ids:r}}function Op(e,t){let n=e.userData.treeRows&&hl.get(e.userData.treeTable);if(!n||t.length!==n.n)return!1;let o=n.tex.image.data;for(let r=0;r<n.n;r++)n.rows[r*20+19]=t[r],r*20+19<o.length&&(o[r*20+19]=t[r]);return n.tex.needsUpdate=!0,!0}var ya=e=>e.userData.treeRows?e.userData.treeRows.rows:null;function Ef(e){if(e.userData.treeRows)return{__define:"TREE_TAB",...hl.get(e.userData.treeTable).uniforms};let t=e.userData.quantGpu;if(!t)return null;let n={},o={_broot:"Broot",_bmeta:"Bmeta",_sroot:"Sroot",_smeta:"Smeta",_leaf_pivot:"LeafPivot",_leaf_axis:"LeafAxis",_leaf_seed:"LeafSeed"};for(let[r,a]of Object.entries(o)){let s=t[r];s&&(n["u"+a+"C"]={value:s.c.length===1?s.c[0]:new j(...s.c)},n["u"+a+"H"]={value:s.h.length===1?s.h[0]:new j(...s.h)})}return{__define:"TREE_Q",...n}}var ml=.008333333333333333,bf=e=>{let t=Math.sin(e*127.1+37.7)*43758.5453;return t-Math.floor(t)};function Wp(e,t,n,o){return{d:[0,0],v:[0,0],a:[0,0],w:2*Math.PI*e,damping:t,drag:n,stiffening:o}}function qp(){return{remainder:0,trunk:Wp(.29,.38,.45,1.8),branches:Array.from({length:6},(e,t)=>Wp(.53+.3*bf(t),.3+.12*bf(t+9),.95+.35*bf(t+3),2.2))}}function Up(e,t,n,o){let r=Math.hypot(...t),a=e.drag*r/(1+r*r/36),s=e.w*e.w*(1+e.stiffening*(e.d[0]**2+e.d[1]**2));for(let l=0;l<2;l++)e.a[l]=a*t[l]-s*e.d[l]-2*e.damping*e.w*e.v[l]-.24*(n?.[l]||0),e.v[l]+=e.a[l]*o,e.d[l]+=e.v[l]*o}function Vp(e,t,n,o){if(!(!Number.isFinite(t)||t<=0))for(e.remainder+=Math.min(t,.1);e.remainder+1e-10>=ml;)Up(e.trunk,n,null,ml),e.branches.forEach((r,a)=>Up(r,o[a],e.trunk.a,ml)),e.remainder-=ml}var bi={centers:[[32.04795687668068,15.272394050647152,-2.9930031889886366],[34.04525666965455,13.5469589159488,-2.909783447090909],[30.50718275067227,12.511697835129787,-3.0572012755954545],[28.50988295769841,10.096088646552094,-3.140421017493182],[32.33328541853409,9.751001619612424,-2.9811146544318183],[31.534365501344546,7.737993962464345,-3.0144025511909094]],radii:[[1.4495844681818182,1.8945277778987915,2.2],[1.5729533590909088,1.3044289618319547,2.2],[3.1150644954545457,1.5218337888039473,2.9000000000000004],[2.251482259090909,1.925585610323362,2.9000000000000004],[2.8066422681818177,2.1740482697199246,2.9000000000000004],[.801897790909091,1.0870241348599623,1.2000000000000002]],right:[.999133,0,.04163],depth:[.04163,0,-.999133]};var Kp=`varying vec3 vSnag;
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
`;function jp({wind:e,collide:t,treeDrop:n,names:o,build:r}){let a=null,s={base:3,height:17,cx:24,cz:3,tmp:new ke,bbox:null,dynamics:qp(),uTrunk:{value:new ke},uBranch:{value:Array.from({length:6},()=>new ke)},uBase:{value:3},uHeight:{value:17},uFlutter:{value:0},uCentre:{value:new ke},uWidth:{value:12},init(w){this.bbox?this.bbox.union(w):this.bbox=w.clone(),w=this.bbox,this.base=w.min.y,this.height=w.max.y-w.min.y,this.cx=(w.min.x+w.max.x)/2,this.cz=(w.min.z+w.max.z)/2,this.uBase.value=this.base,this.uHeight.value=this.height,this.uCentre.value.set(this.cx,this.cz),this.uWidth.value=Math.max(w.max.x-w.min.x,w.max.z-w.min.z),t.trunk&&(t.trunk.top=this.base+.55*this.height)},step(w){let B=e();B.at(this.cx,this.base+this.height*.78,this.cz,this.tmp);let v=this.tmp.toArray();this.uFlutter.value=this.tmp.length();let E=Array.from({length:6},(b,x)=>{let i=x*2.39996323;return B.at(this.cx+Math.cos(i)*this.uWidth.value*.3,this.base+this.height*(.42+x*.095),this.cz+Math.sin(i)*this.uWidth.value*.3,this.tmp),this.tmp.toArray()});Vp(this.dynamics,w,v,E),this.uTrunk.value.fromArray(this.dynamics.trunk.d),this.uBranch.value.forEach((b,x)=>b.fromArray(this.dynamics.branches[x].d))}},l={centers:{value:bi.centers.map(w=>new j(w[0],w[1]+n,w[2]))},radii:{value:bi.radii.map(w=>new j(...w))},right:{value:new j(...bi.right)},depth:{value:new j(...bi.depth)}},d=`#include <map_fragment>
    float leafChroma = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))
                     - min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
    diffuseColor.a *= smoothstep(.026,.050,leafChroma);



    float leafFoot = fwidth(vMapUv.x) * 1254.0;
    diffuseColor.a *= clamp(1.0 + 0.6 * log2(max(leafFoot, 1.0)), 1.0, 3.0);`;function u(w){if(w&&w.isCompressedTexture){w.userData.bled=!0;return}if(!w||!w.image||w.userData.bled)return;let B=performance.now(),v=w.image.width,E=w.image.height,b=document.createElement("canvas");b.width=v,b.height=E;let x=b.getContext("2d",{willReadFrequently:!0});x.drawImage(w.image,0,0);let i=x.getImageData(0,0,v,E),y=i.data,I=v*E,C=new Float32Array(I),S=0,T=0,R=0,L=0;for(let F=0;F<I;F++){let z=y[F*4],_=y[F*4+1],H=y[F*4+2],G=(Math.max(z,_,H)-Math.min(z,_,H))/255,N=Math.min(Math.max((G-.05)/.07,0),1),P=N*N*(3-2*N);C[F]=P,P>.95&&(S+=z,T+=_,R+=H,L++)}let M=S/Math.max(L,1),Q=T/Math.max(L,1),k=R/Math.max(L,1),D=228;for(let F=0;F<I;F++){let z=C[F],_=F*4;if(z<.5)y[_]=M,y[_+1]=Q,y[_+2]=k;else if(z<1)for(let H=0;H<3;H++)y[_+H]=Math.min(255,Math.max(0,(y[_+H]-(1-z)*D)/z));y[_+3]=Math.round(z*255)}x.putImageData(i,0,0),w.image=b,w.needsUpdate=!0,w.userData.bled=!0,console.info(`leaf atlas: ${L} leaf texels of ${I}, backdrop -> (${M|0},${Q|0},${k|0}), ${(performance.now()-B).toFixed(0)} ms`)}let f={mask:{value:null},box:{value:new vt(0,0,1,1)}};{let w=pa;f.box.value.set(w.x0,w.y0,1/(w.x1-w.x0),1/(w.y1-w.y0)),a=new Promise((B,v)=>new Xn().load("./tree-crown-mask.png?v="+r,E=>{E.minFilter=Gt,E.magFilter=Gt,E.generateMipmaps=!1,E.wrapS=Yn,E.wrapT=Yn,E.colorSpace=Br,B(E)},void 0,v)).catch(B=>{console.warn("tree-crown-mask.png did not load; the crown keeps every leaf",B);let v=document.createElement("canvas");v.width=v.height=1;let E=v.getContext("2d");E.fillStyle="rgb(255,128,0)",E.fillRect(0,0,1,1);let b=new Vi(v);return b.colorSpace=Br,b})}let A=`uniform sampler2D uCrownMask; uniform vec4 uCrownBox; uniform float uLeafKeep; varying float vLightBias;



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
  `,c=`varying float vGirth; varying vec3 vSnag;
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
    transformed+=limbCurve(position+vec3(shift.x,0.,shift.y));`,g=`
    {
      vec3 drawn = _leaf_pivot; drawn.xz += crownSpread(drawn.xz, uTreeC);
      vec2 cm = clamp((drawn.xy - uCrownBox.xy) * uCrownBox.zw, 0.0, 1.0);



      vec4 cmask = texture2D(uCrownMask, cm);
      float crown = smoothstep(0.10, 0.35, cmask.r);
      vLightBias = cmask.g - 0.5;
      if (_leaf_seed > uLeafKeep * crown) transformed = vec3(0.0, -1.0e4, 0.0);
      transformed.xz+=drawn.xz-_leaf_pivot.xz;
      transformed+=limbCurve(drawn);
    }`;async function p(w,B,v,E=null,b=null){let x=null,i=null;if(w.traverse(ne=>{if(!ne.isMesh)return;let ye=ne.material?.name||"";ye.includes(o.bark)&&jo(ne.geometry,"_sroot")?x=ne:ye.includes(o.leaf)&&jo(ne.geometry,"_leaf_pivot")&&(i=ne)}),!x||!i||!f.mask.value||!v)return null;let y=ya(x.geometry),I=ya(i.geometry);if(!y||!I)return null;let C=performance.now(),S=f.mask.value.image,T=S.width,R=S.height,L=document.createElement("canvas");L.width=T,L.height=R;let M=L.getContext("2d",{willReadFrequently:!0});M.drawImage(S,0,0);let Q=M.getImageData(0,0,T,R).data,k=f.box.value,D=s.uCentre.value,F=ne=>Math.min(Math.max(ne,0),1),z=(ne,ye)=>{let ue=F((ne-k.x)*k.z),Me=F((ye-k.y)*k.w),Y=Math.min(T-1,Math.floor(ue*T)),le=Math.min(R-1,Math.floor((1-Me)*R));return Q[(le*T+Y)*4]/255},_=(ne,ye)=>{let ue=F((ne-k.x)*k.z)*T-.5,Me=(1-F((ye-k.y)*k.w))*R-.5,Y=Math.floor(ue),le=Math.floor(Me),Ie=ue-Y,_e=Me-le,Qe=(tt,$e)=>Q[(Math.min(R-1,Math.max(0,$e))*T+Math.min(T-1,Math.max(0,tt)))*4]/255;return(Qe(Y,le)*(1-Ie)+Qe(Y+1,le)*Ie)*(1-_e)+(Qe(Y,le+1)*(1-Ie)+Qe(Y+1,le+1)*Ie)*_e},H=(ne,ye,ue)=>{let Me=F((ue-ne)/(ye-ne));return Me*Me*(3-2*Me)},G=ne=>ne+(ne-D.x)*.18,N=(ne,ye)=>{let ue=ye-D.y,Me=1-H(-2,.5,ne-D.x);return ye+(ue*.18+ue*.35*Me)},P=.25,O=2,K=k.x-1,U=k.y-1,q=D.y-8,W=Math.ceil(18/P),V=Math.ceil(20/P),oe=Math.ceil(16/P),te=new Uint8Array(W*V*oe),ae=new Uint8Array(te.length),$=i.geometry.attributes._tree_id,ee=new Uint32Array(v.n1);for(let ne=0;ne<$.count;ne+=3)ee[$.getX(ne)]++;let Z=new Uint32Array(v.nu),he=0;for(let ne=0;ne<ee.length;ne++){if(b&&!(ne%2048)&&await b(),!ee[ne]||E&&E(ne))continue;let ye=ne*20,ue=I[ye+18];if(ue>B)continue;let Me=I[ye+12],Y=I[ye+13],le=G(Me);if(ue>B*H(.1,.35,z(le,Y)))continue;let Ie=v.unitOf1[ne],_e=N(Me,I[ye+14]);Ie===65535?he+=ee[ne]:Z[Ie]+=ee[ne];let Qe=Math.floor((le-K)/P),tt=Math.floor((Y-U)/P),$e=Math.floor((_e-q)/P);if(Qe>=0&&tt>=0&&$e>=0&&Qe<W&&tt<V&&$e<oe){let Ge=($e*V+tt)*W+Qe;if(ae[Ge])continue;ae[Ge]=1}for(let Ge=-O;Ge<=O;Ge++)for(let At=-O;At<=O;At++)for(let mt=-O;mt<=O;mt++){if(Ge*Ge+At*At+mt*mt>O*O+1)continue;let de=Qe+Ge,Ue=tt+At,We=$e+mt;de<0||Ue<0||We<0||de>=W||Ue>=V||We>=oe||(te[(We*V+Ue)*W+de]|=Ge*Ge+At*At+mt*mt<2?3:1)}}let fe=x.geometry.attributes.position,Ae=x.geometry.attributes._tree_id,ve=fe.count,me=new Float32Array(v.nu*3),Ce=new Int16Array(v.nu).fill(-1);for(let ne=0;ne<ve;ne++){let ye=Ae.getX(ne),ue=v.unitOf0[ye];ue===65535||v.girth[ye]<=Ce[ue]||(Ce[ue]=v.girth[ye],me[ue*3]=fe.getX(ne),me[ue*3+1]=fe.getY(ne),me[ue*3+2]=fe.getZ(ne))}let De=(ne,ye,ue,Me,Y)=>{let le=Math.abs(y[ne+6])>1;return Math.hypot(ue-(le?y[ne+6]:me[ye*3]),Me-(le?y[ne+7]:me[ye*3+1]),Y-(le?y[ne+8]:me[ye*3+2]))},Se=new Float32Array(ve),se=new Float32Array(v.nu),ge=new Uint32Array(v.nu),re=new Uint32Array(v.nu),ce=new Uint8Array(v.nu),pe=new Uint8Array(v.nu),Re=k.y+4.5;for(let ne=0;ne<ve;ne++){b&&ne%8192===0&&await b();let ye=Ae.getX(ne),ue=v.unitOf0[ye];if(ue===65535)continue;let Me=ye*20,Y=y[Me+11]>=.5;ge[ue]++,pe[ue]||(pe[ue]=1,Y&&y[Me+7]>Re&&_(y[Me+6],y[Me+7])<.4&&(ce[ue]=1));let le=fe.getX(ne),Ie=fe.getY(ne),_e=fe.getZ(ne);if(Ie<Re)continue;let Qe=G(le),tt=N(le,_e),$e=Math.floor((Qe-K)/P),Ge=Math.floor((Ie-U)/P),At=Math.floor((tt-q)/P),mt=$e>=0&&Ge>=0&&At>=0&&$e<W&&Ge<V&&At<oe,de=mt?te[(At*V+Ge)*W+$e]:0,Ue=!de,We=Se[ne]=De(Me,ue,le,Ie,_e);if(de>1&&We>se[ue]&&(se[ue]=We),z(Qe,Ie)<.45){re[ue]++;continue}Y&&Ue&&re[ue]++}let ze=new Float32Array(v.nu),He=new Uint32Array(v.nu).fill(4294967295);for(let ne=0;ne<v.n0;ne++)v.unitOf0[ne]!==65535&&(He[v.unitOf0[ne]]=ne*20);for(let ne=0;ne<v.nu;ne++){let ye=He[ne],ue=v.parent[ne]===65535?4294967295:He[v.parent[ne]];ye!==4294967295&&ue!==4294967295&&(ze[ne]=De(ue,v.parent[ne],y[ye+6],y[ye+7],y[ye+8]))}return{total:ge,out:re,rootOut:ce,far:Se,leafy:se,on:ze,drawn:Z,drawnNone:he,ms:Math.round(performance.now()-C)}}return{Tree:s,TREE_VOLUME:l,CROWN:f,LEAF_CUTOUT:d,LEAF_SHAPE_DECL:A,BARK_DECL:c,BARK_SHAPE:h,LEAF_SHAPE:g,bleedLeafAtlas:u,judgeTwigs:p,BARK_GIRTH:m,ready:()=>a.then(w=>{f.mask.value=w})}}var Jo={NONE:65535,ALL:1,CROSS:2,SECONDARY:4,THICK:8},pl=["all","cross","off"],Jp="cross",P5=1314017364,G5=288;function Xp(e){let t=new DataView(e);if(t.getUint32(0,!0)!==P5)throw new Error("tree-prune.bin: not a prune file");let n=t.getUint32(8,!0),o=t.getUint32(12,!0),r=t.getUint32(16,!0),a=[0,1,2].map(m=>t.getFloat32(20+4*m,!0)),s=[0,1].map(m=>Array.from({length:8},(h,g)=>{let p=32+m*128+g*16;return[t.getUint32(p,!0),t.getFloat32(p+4,!0),t.getFloat32(p+8,!0),t.getFloat32(p+12,!0)]})),l=G5,d=m=>{let h=new Uint16Array(e,l,m);return l+=2*m,h},u=d(n),f=d(o),A=d(r),c=new Uint8Array(e,l,r);return l+=r,{n0:n,n1:o,nu:r,flat:a,samples:s,unitOf0:u,unitOf1:f,parent:A,flags:c,girth:new Uint8Array(e,l,n)}}function $p(e,t,n){return!e||!t||!n||t.length!==e.n0*20||n.length!==e.n1*20?!1:[t,n].every((o,r)=>e.samples[r].every(([a,s,l,d])=>Math.abs(o[a*20+6]-s)<.002&&Math.abs(o[a*20+7]-l)<.002&&Math.abs(o[a*20+8]-d)<.002))}function O5(e,t,n,o=.5,r=5){let a=t==="all"?Jo.ALL:t==="cross"?Jo.CROSS:0,s=new Uint8Array(e.nu),l=u=>!!n&&(n.rootOut[u]||n.total[u]>0&&n.out[u]>o*n.total[u])&&(!n.drawn||n.drawn[u]<=r);for(let u=0;u<e.nu;u++)e.flags[u]&Jo.SECONDARY||(s[u]=e.flags[u]&a||l(u)?1:0);let d=new Uint8Array(e.nu);for(let u=0;u<e.nu;u++)!(e.flags[u]&Jo.SECONDARY)&&!s[u]&&e.parent[u]!==Jo.NONE&&(d[e.parent[u]]=1);for(let u=0;u<e.nu;u++)e.flags[u]&Jo.SECONDARY&&(s[u]=l(u)&&!d[u]?1:0);return s}function W5(e,t,n,o=.3,r=25){if(!t?.far)return n;for(let a=0;a<e.nu;a++){let s=e.parent[a];!n[a]&&s!==Jo.NONE&&t.drawn[a]<=r&&t.on[a]>t.leafy[s]+o&&(n[a]=1)}return n}function U5(e,t,n,o){if(!t?.far)return null;let{far:r,on:a}=t,s=Float32Array.from(t.leafy),l=new Uint8Array(r.length);for(let d=0;d<e.nu;d++){let u=e.parent[d];!n[d]&&u!==Jo.NONE&&t.leafy[d]>0&&a[d]>s[u]&&(s[u]=a[d])}for(let d=0;d<l.length;d++){let u=e.unitOf0[o[d]];u!==Jo.NONE&&r[d]>s[u]+.05&&(l[d]=1)}return l}function Bf(e,t,n,o,r=null){let a=e,s=new a.constructor(a.length),l=0,d=f=>{let A=n[t[f]];return A!==Jo.NONE&&o[A]===1},u=f=>r!==null&&r[a[f]]+r[a[f+1]]+r[a[f+2]]>0;for(let f=0;f<a.length;f+=3)!d(a[f])&&!d(a[f+1])&&!d(a[f+2])&&!u(f)&&(s[l++]=a[f],s[l++]=a[f+1],s[l++]=a[f+2]);return s.slice(0,l)}function Zp({data:e,bark:t,leaf:n,leafLod:o,leafRows:r,judge:a=()=>null,keepFull:s=!1}){let l=E=>{if(!E.isInterleavedBufferAttribute)return E.array;let b=new E.data.array.constructor(E.count);for(let x=0;x<E.count;x++)b[x]=E.getX(x);return b},d=l(t.geometry.attributes._tree_id),u=n?l(n.geometry.attributes._tree_id):null,f=t.userData.lod,A=t.geometry.index.constructor,c={near:(f?f.near:t.geometry.index).array,far:f&&f.far?f.far.array:null,leaf:n?n.geometry.index.array:null},m={bark:c.near.length/3,barkFar:c.far?c.far.length/3:0,leaf:c.leaf?c.leaf.length/3:0},h=null,g={},p=new Map,w=E=>p.has(E)?p.get(E):p.set(E,a(E)).get(E),B=E=>r[u[E]*20+18];if(s)for(let E of pl)w(E);function v(E){if(E===h||!c)return g;let b=performance.now();h=E;let x=w(E),i=W5(e,x,O5(e,E,x)),y=E==="all"?Jo.ALL:E==="cross"?Jo.CROSS:0,I=U5(e,x,i,d),C=new A(Bf(c.near,d,e.unitOf0,i,I),1),S=t.userData.lod;S?(S.near=C,c.far&&(S.far=new A(Bf(c.far,d,e.unitOf0,i,I),1)),t.geometry.setIndex(S.on==="far"&&S.far?S.far:S.near)):t.geometry.setIndex(C);let T=0;n&&(n.geometry.setIndex(new n.geometry.index.constructor(Bf(c.leaf,u,e.unitOf1,i),1)),T=n.geometry.index.count/3,o&&o.attach(n,B,!0));let R=p.get("off")||x,L=R?R.drawnNone:0,M=L;if(R)for(let z=0;z<e.nu;z++)L+=R.drawn[z],i[z]||(M+=R.drawn[z]);let Q=0,k=0,D=0,F=0;for(let z=0;z<e.nu;z++){if(e.flags[z]&Jo.SECONDARY){F+=i[z];continue}Q++,k+=i[z],i[z]&&!(e.flags[z]&y)&&D++}return Object.assign(g,{mode:E,shoots:Q,shootsDropped:k,judged:D,secondariesDropped:F,bark:[m.bark,C.count/3],barkFar:S&&c.far?[m.barkFar,S.far.count/3]:null,leaf:n?[m.leaf,T]:null,leavesDrawn:R?+(M/Math.max(L,1)).toFixed(3):null,ms:Math.round(performance.now()-b),judgeMs:x?x.ms:0}),s||(c=null),g}return{apply:v,get mode(){return h},out:g,stats:E=>p.get(E)||null}}function e2({scene:e,oilSun:t,plasterLive:n,visibleSunOn:o,shadow:r,knobs:a}){let s=new Ut,l={base:new j(-.84,-.242,-.485).normalize(),light:null,t:.5};{let c=new ZA("#ffedd2",.55);c.castShadow=!0,c.shadow.mapSize.set(4096,4096);let m=c.shadow.camera;m.left=-Vo.half,m.right=Vo.half,m.top=Vo.half,m.bottom=-Vo.half,m.near=Vo.near,m.far=Vo.far,c.shadow.bias=-8e-5,c.shadow.normalBias=.055;let h=new Na;h.position.set(8,2,0),s.add(h),c.target=h,s.add(c),s.add(new $A("#f4f2e8","#aeb492",.45)),l.light=c,d(.5)}function d(c){l.t=c;let m=(c-.5)*Math.PI*.85,h=l.base.clone().applyAxisAngle(new j(0,1,0),m);t.value.copy(h).negate(),l.light.position.copy(h.multiplyScalar(-420)).add(l.light.target.position)}function u(c){n.value=c?1:0,o.value=c?1:0,c?e.add(s):e.remove(s)}function f(){if(!l.light)return;let c=a.shadow||4096;if(c!==l.light.shadow.mapSize.x){l.light.shadow.mapSize.set(c,c),l.light.shadow.map&&(l.light.shadow.map.dispose(),l.light.shadow.map=null);let m=4096/c;l.light.shadow.bias=-8e-5*m,l.light.shadow.normalBias=.055*m}}function A(){l.light&&(l.light.shadow.map&&(r.map.value=l.light.shadow.map.texture,r.matrix.value.copy(l.light.shadow.matrix),r.size.value.copy(l.light.shadow.mapSize)),r.on.value=s.parent===e&&l.light.shadow.map?1:0)}return{SUN:l,sunRig:s,placeSun:d,setLiveLight:u,updateShadowMapSize:f,updateShadowUniforms:A}}var gl=e=>e.userData.castIndex||e.geometry.index;function t2({renderer:e,light:t,knobs:n}){let o=e.shadowMap,r=o.render,a=e.getContext(),s=new Ut,l=new WeakSet,d=new WeakMap,u=[],f=[],A=[],c=[],m=[],h=[],g=null,p=!0,w=[],B=new Vt,v=new j,E=new et,b=new j,x=!0,i=null,y=2,I=.1,C=3;function S(P,O,K,U,q=!1){let W=P.geometry;if(!W||P.isInstancedMesh||P.isBatchedMesh||P.isSkinnedMesh||P.morphTargetInfluences||(!W.boundingSphere&&W.attributes.position?.array&&W.computeBoundingSphere(),!W.boundingSphere||!isFinite(W.boundingSphere.radius)||!O.camera.isOrthographicCamera))return null;B.copy(W.boundingSphere).applyMatrix4(P.matrixWorld);let V=O.camera,oe=K*V.zoom/(V.right-V.left),te=U*V.zoom/(V.top-V.bottom),ae=W.attributes._flower_root&&W.attributes.flowerWind?.normalized,$=ae||q&&!P.customDepthMaterial?.52:y+I*B.radius,ee,Z;if((ae||q)&&W.boundingBox&&!W.boundingBox.isEmpty()){E.multiplyMatrices(O.matrix,P.matrixWorld);let me=E.elements;W.boundingBox.getCenter(v).applyMatrix4(E),W.boundingBox.getSize(b).multiplyScalar(.5),ee=(Math.abs(me[0])*b.x+Math.abs(me[4])*b.y+Math.abs(me[8])*b.z)*K+$*oe,Z=(Math.abs(me[1])*b.x+Math.abs(me[5])*b.y+Math.abs(me[9])*b.z)*U+$*te}else v.copy(B.center).applyMatrix4(O.matrix),ee=(B.radius+$)*oe,Z=(B.radius+$)*te;let he=Math.max(0,Math.floor(v.x*K-ee)-C),fe=Math.min(K,Math.ceil(v.x*K+ee)+C),Ae=Math.max(0,Math.floor(v.y*U-Z)-C),ve=Math.min(U,Math.ceil(v.y*U+Z)+C);return isFinite(he+Ae+fe+ve)?fe>he&&ve>Ae?[he,Ae,fe,ve]:[0,0,0,0]:null}let T=P=>(P[2]-P[0])*(P[3]-P[1]);function R(P,O){P[0]=Math.min(P[0],O[0]),P[1]=Math.min(P[1],O[1]),P[2]=Math.max(P[2],O[2]),P[3]=Math.max(P[3],O[3])}function L(P,O){if(!w.length)return 0;if(w.length===1)return T(w[0])/(P*O);let K=w[0].slice(),U=0;for(let q of w)R(K,q),U+=T(q);return w.length>1&&T(K)<=U&&(w.length=1,w[0]=K,U=T(K)),U/(P*O)}let M={builds:0,reason:"",staticCasters:0,dynamicCasters:0,build:{tris:0,calls:0},frame:{tris:0,calls:0}},Q=()=>{},k=P=>!!(P.userData.shadowDynamic||P.customDepthMaterial&&!P.userData.shadowStatic||P.isSkinnedMesh||P.morphTargetInfluences||l.has(P));function D(P){u.length=f.length=c.length=m.length=0;let O=t.shadow;m.push(O.mapSize.x,O.mapSize.y);for(let K of O.matrix.elements)m.push(K);P.traverseVisible(K=>{if(!K.castShadow||!(K.isMesh||K.isLine||K.isPoints))return;let U=d.get(K);if(U&&!l.has(K)&&!K.matrixWorld.equals(U.matrix)&&l.add(K),k(K)){c.push(K);return}u.push(K);let q=K.geometry,W=Array.isArray(K.material)?K.material:[K.material];U&&U.index!==gl(K)&&f.push(K),m.push(K,q,q.drawRange.start,q.drawRange.count,K.frustumCulled,K.customDepthMaterial);for(let V of W)m.push(V,V.visible,V.side,V.shadowSide,V.alphaTest,V.map,V.alphaMap)}),M.staticCasters=u.length,M.dynamicCasters=c.length}let F=P=>P.isMesh&&!P.isInstancedMesh&&!P.isBatchedMesh&&!Array.isArray(P.material)&&!P.material.displacementMap&&(!P.customDepthMaterial||P.customDepthMaterial.userData.warped);function z(P,O,K){let U=null;for(let q of f){let W=q.userData.lod,V=d.get(q).index,oe=gl(q);if(!F(q)||!W||!W.far||!(V===W.far&&oe===W.near||V===W.near&&oe===W.far))return null;let te=S(q,P,O,K,!0);if(!te||!T(te))return null;U?R(U,te):U=te}return U&&T(U)<.5*O*K?U:null}let _=()=>{if(m.length!==h.length)return!0;for(let P=0;P<m.length;P++)if(m[P]!==h[P])return!0;return!1},H=(P,O)=>{let K=new Cr(P,O,{minFilter:jn,magFilter:jn});return K.texture.name="sun.shadowCache",K},G=(P,O)=>{let K=e.info.render,U=K.triangles,q=K.calls;P(),O.tris=K.triangles-U,O.calls=K.calls-q};return o.render=function(P,O,K){let U=n.shadowCache===!1||this.type===hA;if(U&&g&&(g.dispose(),g=null,h.length=0),U||!this.enabled||!this.autoUpdate&&!this.needsUpdate||P.length!==1||P[0]!==t)return r.call(this,P,O,K);let q=t.shadow,W=q.mapSize.x,V=q.mapSize.y,oe=e.getRenderTarget(),te=e.getActiveCubeFace(),ae=e.getActiveMipmapLevel();if(q.map||(q.map=H(W,V),q.map.texture.name=t.name+".shadowMap",q.camera.updateProjectionMatrix()),q.updateMatrices(t),(!g||g.width!==W||g.height!==V)&&(g&&g.dispose(),g=H(W,V),p=!0,M.reason="size"),D(O),_()&&(p=!0,M.reason=M.reason||"casters"),p||f.length){let Ae=p||n.shadowPartial===!1?null:z(q,W,V);if(Ae){let[me,Ce,De,Se]=Ae;g.scissor.set(me,Ce,De-me,Se-Ce),g.scissorTest=!0;for(let se of u){let ge=F(se)&&S(se,q,W,V,!0);ge&&(ge[0]>=De||ge[1]>=Se||ge[2]<=me||ge[3]<=Ce)&&A.push(se)}}let ve=q.map;q.map=g;for(let me of c)me.castShadow=!1;for(let me of A)me.castShadow=!1;try{this.needsUpdate=!0,G(()=>r.call(this,P,O,K),M.build)}finally{for(let me of c)me.castShadow=!0;for(let me of A)me.castShadow=!0;A.length=0,q.map=ve,g.scissorTest=!1}for(let me of u){let Ce=d.get(me);Ce?(Ce.matrix.copy(me.matrixWorld),Ce.index=gl(me)):d.set(me,{matrix:me.matrixWorld.clone(),index:gl(me)})}h.length=0;for(let me of m)h.push(me);p=!1,M.builds++,M.builtAt=performance.now(),M.lastReason=M.reason||"indices",M.reason="",Ae?w.push(Ae):x=!0}let $=x||n.shadowPartial===!1||q.map!==i?1:L(W,V),ee=$>.5;i=q.map,M.copied=ee?1:$,e.setRenderTarget(q.map);let Z=e.properties,he=e.state;if(he.setScissorTest(!1),he.bindFramebuffer(a.READ_FRAMEBUFFER,Z.get(g).__webglFramebuffer),he.bindFramebuffer(a.DRAW_FRAMEBUFFER,Z.get(q.map).__webglFramebuffer),ee)a.blitFramebuffer(0,0,W,V,0,0,W,V,a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);else for(let Ae of w)a.blitFramebuffer(Ae[0],Ae[1],Ae[2],Ae[3],Ae[0],Ae[1],Ae[2],Ae[3],a.COLOR_BUFFER_BIT|a.DEPTH_BUFFER_BIT,a.NEAREST);he.bindFramebuffer(a.READ_FRAMEBUFFER,null),he.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),w.length=0,x=!1;for(let Ae of c){let ve=S(Ae,q,W,V);if(!ve){x=!0;break}T(ve)&&w.push(ve)}s.children=c;let fe=e.clear;e.clear=Q;try{this.needsUpdate=!0,G(()=>r.call(this,P,s,K),M.frame)}finally{e.clear=fe,s.children=[]}e.setRenderTarget(oe,te,ae),this.needsUpdate=!1},{stats:M,invalidate:(P="invalidate")=>{p=!0,M.reason=P},get cache(){return g}}}function o2(e,t,n){if(!n.bbox||t.x<=0||!e.isPerspectiveCamera)return!1;let o=e.projectionMatrix.elements;if(!(o[0]>0&&o[5]>0)||o[1]||o[4])return!1;e.updateWorldMatrix(!0,!1);let r=e.matrixWorld.elements,a=r[0]/o[0],s=r[4]/o[5];if(!(-r[8]+a*o[8]+s*o[9]>Math.abs(a)+Math.abs(s)))return!1;let d=0;for(let f of n.uBranch.value)d=Math.max(d,f.length());let u=5+2*n.uTrunk.value.length()+4*d;return r[12]>n.bbox.max.x+u}var n2={type:"change"},If={type:"start"},r2={type:"end"},vl=new Oi,a2=new Ui,q5=Math.cos(70*Dt.DEG2RAD),xl=class extends _A{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kr.ROTATE,MIDDLE:Kr.DOLLY,RIGHT:Kr.PAN},this.touches={ONE:Yr.ROTATE,TWO:Yr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return l.phi},this.getAzimuthalAngle=function(){return l.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Y){Y.addEventListener("keydown",re),this._domElementKeyEvents=Y},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",re),this._domElementKeyEvents=null},this.saveState=function(){o.target0.copy(o.target),o.position0.copy(o.object.position),o.zoom0=o.object.zoom},this.reset=function(){o.target.copy(o.target0),o.object.position.copy(o.position0),o.object.zoom=o.zoom0,o.object.updateProjectionMatrix(),o.dispatchEvent(n2),o.update(),a=r.NONE},this.update=(function(){let Y=new j,le=new no().setFromUnitVectors(t.up,new j(0,1,0)),Ie=le.clone().invert(),_e=new j,Qe=new no,tt=new j,$e=2*Math.PI;return function(At=null){let mt=o.object.position;Y.copy(mt).sub(o.target),Y.applyQuaternion(le),l.setFromVector3(Y),o.autoRotate&&a===r.NONE&&T(C(At)),o.enableDamping?(l.theta+=d.theta*o.dampingFactor,l.phi+=d.phi*o.dampingFactor):(l.theta+=d.theta,l.phi+=d.phi);let de=o.minAzimuthAngle,Ue=o.maxAzimuthAngle;isFinite(de)&&isFinite(Ue)&&(de<-Math.PI?de+=$e:de>Math.PI&&(de-=$e),Ue<-Math.PI?Ue+=$e:Ue>Math.PI&&(Ue-=$e),de<=Ue?l.theta=Math.max(de,Math.min(Ue,l.theta)):l.theta=l.theta>(de+Ue)/2?Math.max(de,l.theta):Math.min(Ue,l.theta)),l.phi=Math.max(o.minPolarAngle,Math.min(o.maxPolarAngle,l.phi)),l.makeSafe(),o.enableDamping===!0?o.target.addScaledVector(f,o.dampingFactor):o.target.add(f),o.target.sub(o.cursor),o.target.clampLength(o.minTargetRadius,o.maxTargetRadius),o.target.add(o.cursor);let We=!1;if(o.zoomToCursor&&x||o.object.isOrthographicCamera)l.radius=z(l.radius);else{let ut=l.radius;l.radius=z(l.radius*u),We=ut!=l.radius}if(Y.setFromSpherical(l),Y.applyQuaternion(Ie),mt.copy(o.target).add(Y),o.object.lookAt(o.target),o.enableDamping===!0?(d.theta*=1-o.dampingFactor,d.phi*=1-o.dampingFactor,f.multiplyScalar(1-o.dampingFactor)):(d.set(0,0,0),f.set(0,0,0)),o.zoomToCursor&&x){let ut=null;if(o.object.isPerspectiveCamera){let rt=Y.length();ut=z(rt*u);let kt=rt-ut;o.object.position.addScaledVector(E,kt),o.object.updateMatrixWorld(),We=!!kt}else if(o.object.isOrthographicCamera){let rt=new j(b.x,b.y,0);rt.unproject(o.object);let kt=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),o.object.updateProjectionMatrix(),We=kt!==o.object.zoom;let _t=new j(b.x,b.y,0);_t.unproject(o.object),o.object.position.sub(_t).add(rt),o.object.updateMatrixWorld(),ut=Y.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),o.zoomToCursor=!1;ut!==null&&(this.screenSpacePanning?o.target.set(0,0,-1).transformDirection(o.object.matrix).multiplyScalar(ut).add(o.object.position):(vl.origin.copy(o.object.position),vl.direction.set(0,0,-1).transformDirection(o.object.matrix),Math.abs(o.object.up.dot(vl.direction))<q5?t.lookAt(o.target):(a2.setFromNormalAndCoplanarPoint(o.object.up,o.target),vl.intersectPlane(a2,o.target))))}else if(o.object.isOrthographicCamera){let ut=o.object.zoom;o.object.zoom=Math.max(o.minZoom,Math.min(o.maxZoom,o.object.zoom/u)),ut!==o.object.zoom&&(o.object.updateProjectionMatrix(),We=!0)}return u=1,x=!1,We||_e.distanceToSquared(o.object.position)>s||8*(1-Qe.dot(o.object.quaternion))>s||tt.distanceToSquared(o.target)>s?(o.dispatchEvent(n2),_e.copy(o.object.position),Qe.copy(o.object.quaternion),tt.copy(o.target),!0):!1}})(),this.dispose=function(){o.domElement.removeEventListener("contextmenu",Re),o.domElement.removeEventListener("pointerdown",fe),o.domElement.removeEventListener("pointercancel",ve),o.domElement.removeEventListener("wheel",De),o.domElement.removeEventListener("pointermove",Ae),o.domElement.removeEventListener("pointerup",ve),o.domElement.getRootNode().removeEventListener("keydown",se,{capture:!0}),o._domElementKeyEvents!==null&&(o._domElementKeyEvents.removeEventListener("keydown",re),o._domElementKeyEvents=null)};let o=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},a=r.NONE,s=1e-6,l=new $l,d=new $l,u=1,f=new j,A=new ke,c=new ke,m=new ke,h=new ke,g=new ke,p=new ke,w=new ke,B=new ke,v=new ke,E=new j,b=new ke,x=!1,i=[],y={},I=!1;function C(Y){return Y!==null?2*Math.PI/60*o.autoRotateSpeed*Y:2*Math.PI/60/60*o.autoRotateSpeed}function S(Y){let le=Math.abs(Y*.01);return Math.pow(.95,o.zoomSpeed*le)}function T(Y){d.theta-=Y}function R(Y){d.phi-=Y}let L=(function(){let Y=new j;return function(Ie,_e){Y.setFromMatrixColumn(_e,0),Y.multiplyScalar(-Ie),f.add(Y)}})(),M=(function(){let Y=new j;return function(Ie,_e){o.screenSpacePanning===!0?Y.setFromMatrixColumn(_e,1):(Y.setFromMatrixColumn(_e,0),Y.crossVectors(o.object.up,Y)),Y.multiplyScalar(Ie),f.add(Y)}})(),Q=(function(){let Y=new j;return function(Ie,_e){let Qe=o.domElement;if(o.object.isPerspectiveCamera){let tt=o.object.position;Y.copy(tt).sub(o.target);let $e=Y.length();$e*=Math.tan(o.object.fov/2*Math.PI/180),L(2*Ie*$e/Qe.clientHeight,o.object.matrix),M(2*_e*$e/Qe.clientHeight,o.object.matrix)}else o.object.isOrthographicCamera?(L(Ie*(o.object.right-o.object.left)/o.object.zoom/Qe.clientWidth,o.object.matrix),M(_e*(o.object.top-o.object.bottom)/o.object.zoom/Qe.clientHeight,o.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),o.enablePan=!1)}})();function k(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u/=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function D(Y){o.object.isPerspectiveCamera||o.object.isOrthographicCamera?u*=Y:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),o.enableZoom=!1)}function F(Y,le){if(!o.zoomToCursor)return;x=!0;let Ie=o.domElement.getBoundingClientRect(),_e=Y-Ie.left,Qe=le-Ie.top,tt=Ie.width,$e=Ie.height;b.x=_e/tt*2-1,b.y=-(Qe/$e)*2+1,E.set(b.x,b.y,1).unproject(o.object).sub(o.object.position).normalize()}function z(Y){return Math.max(o.minDistance,Math.min(o.maxDistance,Y))}function _(Y){A.set(Y.clientX,Y.clientY)}function H(Y){F(Y.clientX,Y.clientX),w.set(Y.clientX,Y.clientY)}function G(Y){h.set(Y.clientX,Y.clientY)}function N(Y){c.set(Y.clientX,Y.clientY),m.subVectors(c,A).multiplyScalar(o.rotateSpeed);let le=o.domElement;T(2*Math.PI*m.x/le.clientHeight),R(2*Math.PI*m.y/le.clientHeight),A.copy(c),o.update()}function P(Y){B.set(Y.clientX,Y.clientY),v.subVectors(B,w),v.y>0?k(S(v.y)):v.y<0&&D(S(v.y)),w.copy(B),o.update()}function O(Y){g.set(Y.clientX,Y.clientY),p.subVectors(g,h).multiplyScalar(o.panSpeed),Q(p.x,p.y),h.copy(g),o.update()}function K(Y){F(Y.clientX,Y.clientY),Y.deltaY<0?D(S(Y.deltaY)):Y.deltaY>0&&k(S(Y.deltaY)),o.update()}function U(Y){let le=!1;switch(Y.code){case o.keys.UP:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,o.keyPanSpeed),le=!0;break;case o.keys.BOTTOM:Y.ctrlKey||Y.metaKey||Y.shiftKey?R(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(0,-o.keyPanSpeed),le=!0;break;case o.keys.LEFT:Y.ctrlKey||Y.metaKey||Y.shiftKey?T(2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(o.keyPanSpeed,0),le=!0;break;case o.keys.RIGHT:Y.ctrlKey||Y.metaKey||Y.shiftKey?T(-2*Math.PI*o.rotateSpeed/o.domElement.clientHeight):Q(-o.keyPanSpeed,0),le=!0;break}le&&(Y.preventDefault(),o.update())}function q(Y){if(i.length===1)A.set(Y.pageX,Y.pageY);else{let le=ue(Y),Ie=.5*(Y.pageX+le.x),_e=.5*(Y.pageY+le.y);A.set(Ie,_e)}}function W(Y){if(i.length===1)h.set(Y.pageX,Y.pageY);else{let le=ue(Y),Ie=.5*(Y.pageX+le.x),_e=.5*(Y.pageY+le.y);h.set(Ie,_e)}}function V(Y){let le=ue(Y),Ie=Y.pageX-le.x,_e=Y.pageY-le.y,Qe=Math.sqrt(Ie*Ie+_e*_e);w.set(0,Qe)}function oe(Y){o.enableZoom&&V(Y),o.enablePan&&W(Y)}function te(Y){o.enableZoom&&V(Y),o.enableRotate&&q(Y)}function ae(Y){if(i.length==1)c.set(Y.pageX,Y.pageY);else{let Ie=ue(Y),_e=.5*(Y.pageX+Ie.x),Qe=.5*(Y.pageY+Ie.y);c.set(_e,Qe)}m.subVectors(c,A).multiplyScalar(o.rotateSpeed);let le=o.domElement;T(2*Math.PI*m.x/le.clientHeight),R(2*Math.PI*m.y/le.clientHeight),A.copy(c)}function $(Y){if(i.length===1)g.set(Y.pageX,Y.pageY);else{let le=ue(Y),Ie=.5*(Y.pageX+le.x),_e=.5*(Y.pageY+le.y);g.set(Ie,_e)}p.subVectors(g,h).multiplyScalar(o.panSpeed),Q(p.x,p.y),h.copy(g)}function ee(Y){let le=ue(Y),Ie=Y.pageX-le.x,_e=Y.pageY-le.y,Qe=Math.sqrt(Ie*Ie+_e*_e);B.set(0,Qe),v.set(0,Math.pow(B.y/w.y,o.zoomSpeed)),k(v.y),w.copy(B);let tt=(Y.pageX+le.x)*.5,$e=(Y.pageY+le.y)*.5;F(tt,$e)}function Z(Y){o.enableZoom&&ee(Y),o.enablePan&&$(Y)}function he(Y){o.enableZoom&&ee(Y),o.enableRotate&&ae(Y)}function fe(Y){o.enabled!==!1&&(i.length===0&&(o.domElement.setPointerCapture(Y.pointerId),o.domElement.addEventListener("pointermove",Ae),o.domElement.addEventListener("pointerup",ve)),!ne(Y)&&(ze(Y),Y.pointerType==="touch"?ce(Y):me(Y)))}function Ae(Y){o.enabled!==!1&&(Y.pointerType==="touch"?pe(Y):Ce(Y))}function ve(Y){switch(He(Y),i.length){case 0:o.domElement.releasePointerCapture(Y.pointerId),o.domElement.removeEventListener("pointermove",Ae),o.domElement.removeEventListener("pointerup",ve),o.dispatchEvent(r2),a=r.NONE;break;case 1:let le=i[0],Ie=y[le];ce({pointerId:le,pageX:Ie.x,pageY:Ie.y});break}}function me(Y){let le;switch(Y.button){case 0:le=o.mouseButtons.LEFT;break;case 1:le=o.mouseButtons.MIDDLE;break;case 2:le=o.mouseButtons.RIGHT;break;default:le=-1}switch(le){case Kr.DOLLY:if(o.enableZoom===!1)return;H(Y),a=r.DOLLY;break;case Kr.ROTATE:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enablePan===!1)return;G(Y),a=r.PAN}else{if(o.enableRotate===!1)return;_(Y),a=r.ROTATE}break;case Kr.PAN:if(Y.ctrlKey||Y.metaKey||Y.shiftKey){if(o.enableRotate===!1)return;_(Y),a=r.ROTATE}else{if(o.enablePan===!1)return;G(Y),a=r.PAN}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(If)}function Ce(Y){switch(a){case r.ROTATE:if(o.enableRotate===!1)return;N(Y);break;case r.DOLLY:if(o.enableZoom===!1)return;P(Y);break;case r.PAN:if(o.enablePan===!1)return;O(Y);break}}function De(Y){o.enabled===!1||o.enableZoom===!1||a!==r.NONE||(Y.preventDefault(),o.dispatchEvent(If),K(Se(Y)),o.dispatchEvent(r2))}function Se(Y){let le=Y.deltaMode,Ie={clientX:Y.clientX,clientY:Y.clientY,deltaY:Y.deltaY};switch(le){case 1:Ie.deltaY*=16;break;case 2:Ie.deltaY*=100;break}return Y.ctrlKey&&!I&&(Ie.deltaY*=10),Ie}function se(Y){Y.key==="Control"&&(I=!0,o.domElement.getRootNode().addEventListener("keyup",ge,{passive:!0,capture:!0}))}function ge(Y){Y.key==="Control"&&(I=!1,o.domElement.getRootNode().removeEventListener("keyup",ge,{passive:!0,capture:!0}))}function re(Y){o.enabled===!1||o.enablePan===!1||U(Y)}function ce(Y){switch(ye(Y),i.length){case 1:switch(o.touches.ONE){case Yr.ROTATE:if(o.enableRotate===!1)return;q(Y),a=r.TOUCH_ROTATE;break;case Yr.PAN:if(o.enablePan===!1)return;W(Y),a=r.TOUCH_PAN;break;default:a=r.NONE}break;case 2:switch(o.touches.TWO){case Yr.DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;oe(Y),a=r.TOUCH_DOLLY_PAN;break;case Yr.DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;te(Y),a=r.TOUCH_DOLLY_ROTATE;break;default:a=r.NONE}break;default:a=r.NONE}a!==r.NONE&&o.dispatchEvent(If)}function pe(Y){switch(ye(Y),a){case r.TOUCH_ROTATE:if(o.enableRotate===!1)return;ae(Y),o.update();break;case r.TOUCH_PAN:if(o.enablePan===!1)return;$(Y),o.update();break;case r.TOUCH_DOLLY_PAN:if(o.enableZoom===!1&&o.enablePan===!1)return;Z(Y),o.update();break;case r.TOUCH_DOLLY_ROTATE:if(o.enableZoom===!1&&o.enableRotate===!1)return;he(Y),o.update();break;default:a=r.NONE}}function Re(Y){o.enabled!==!1&&Y.preventDefault()}function ze(Y){i.push(Y.pointerId)}function He(Y){delete y[Y.pointerId];for(let le=0;le<i.length;le++)if(i[le]==Y.pointerId){i.splice(le,1);return}}function ne(Y){for(let le=0;le<i.length;le++)if(i[le]==Y.pointerId)return!0;return!1}function ye(Y){let le=y[Y.pointerId];le===void 0&&(le=new ke,y[Y.pointerId]=le),le.set(Y.pageX,Y.pageY)}function ue(Y){let le=Y.pointerId===i[0]?i[1]:i[0];return y[le]}o.domElement.addEventListener("contextmenu",Re),o.domElement.addEventListener("pointerdown",fe),o.domElement.addEventListener("pointercancel",ve),o.domElement.addEventListener("wheel",De,{passive:!1}),o.domElement.getRootNode().addEventListener("keydown",se,{passive:!0,capture:!0}),this.update()}};var V5=18/36;function yl(e){return 2*Math.atan(V5/Math.min(Math.max(e,1),2.4))*180/Math.PI}console.assert(Math.abs(yl(2.4)-23.5366)<.001,"heroFov(2.4) must be the hero lens, 36 mm on 36 mm at 2.4:1");var Cf=-.135;function K5(e){let t=Math.min(Math.max((e-2.4)/1.1555555555555554,0),1),n=Math.min(Math.max((e-1)/.6,0),1);return(Cf+t*(-.2068-Cf))*n}var s2=.122,Ob={w:3840,h:1600,ax:3840*(.5-Cf),ay:1600*(.5+s2)};function i2({canvas:e}){let t=new Wi(yl(innerWidth/innerHeight),innerWidth/innerHeight,1.5,6e3),n={shift:s2};function o(){t.setViewOffset(innerWidth,innerHeight,K5(innerWidth/innerHeight)*innerWidth,-n.shift*innerHeight,innerWidth,innerHeight)}o();let r=new j(3,4.45,120),a=new j(8,4.45,0);t.position.copy(r);let s=new xl(t,e);s.target.copy(a),s.enableDamping=!0,s.dampingFactor=.06,s.minDistance=6,s.maxDistance=320,s.maxPolarAngle=Math.PI*.495;let l=null,d=()=>{};function u(g){l=g.FLY,d=()=>g.syncFromCamera()}function f(g,p,w,B,v,E){return t.position.set(g,p,w),t.lookAt(B,v,E),d(),{eye:t.position.toArray(),yaw:l.yaw,pitch:l.pitch}}function A(g){if(l.on=g==="fly",l.on)s.update(),d(),s.enabled=!1;else{let w=new j;t.getWorldDirection(w),s.target.copy(t.position).addScaledVector(w,60),t.rotation.z=0,t.fov=l.fov0,o(),s.enabled=!0,s.update()}let p=document.getElementById("c-cam");p&&p.value!==g&&(p.value=g)}function c(){s.enabled=!1,t.position.copy(r),s.target.copy(a),t.up.set(0,1,0),t.lookAt(a),t.rotation.z=0,t.aspect=innerWidth/innerHeight,t.fov=l.fov0=yl(t.aspect),o(),t.updateProjectionMatrix(),l.on=!0,d();let g=document.getElementById("c-cam");g&&(g.value="fly")}let m=1.33;function h(){c(),t.position.lerpVectors(a,r,m),s.target.copy(a)}return{camera:t,controls:s,heroFov:yl,HORIZON:n,applyHorizon:o,HERO_POS:r,HERO_TARGET:a,DEFAULT_PULLBACK:m,LOOKAT:f,setCamMode:A,restoreHero:c,restoreDefault:h,bindFly:u}}var So=.008333333333333333,Y5=So*So,Sf=Math.exp(-.7*So),j5=28,Bi=class{constructor({nx:t,ny:n,positions:o,pins:r}){this.nx=t,this.ny=n,this.rest=Float64Array.from(o),this.x=Float64Array.from(o),this.previous=Float64Array.from(o),this.velocity=new Float64Array(o.length),this.inv=new Float64Array(o.length/3).fill(1);for(let u of r)this.inv[u]=0;this.pins=r;let a=[];this.accumulator=0,this.time=0;let s=(u,f,A)=>{let c=Math.hypot(...[0,1,2].map(m=>o[u*3+m]-o[f*3+m]));a.push({a:u,b:f,length:c,compliance:A})};for(let u=0;u<n;u++)for(let f=0;f<t;f++){let A=u*t+f;f+1<t&&s(A,A+1,1e-8),u+1<n&&s(A,A+t,1e-8),f+1<t&&u+1<n&&(s(A,A+t+1,5e-8),s(A+1,A+t,5e-8)),f+2<t&&s(A,A+2,2e-4),u+2<n&&s(A,A+2*t,2e-4)}let l=a.filter(u=>this.inv[u.a]+this.inv[u.b]>0),d=l.length;this.ends=new Int32Array(d*2),this.length=new Float64Array(d),this.alpha=new Float64Array(d),this.lambda=new Float64Array(d),this.share=new Float64Array(d),this.give=new Float64Array(d*2),l.forEach((u,f)=>{this.give[f*2]=this.inv[u.a],this.give[f*2+1]=this.inv[u.b],this.ends[f*2]=u.a*3,this.ends[f*2+1]=u.b*3,this.length[f]=u.length,this.alpha[f]=u.compliance/Y5,this.share[f]=1/(this.inv[u.a]+this.inv[u.b]+this.alpha[f])}),this.taut=a.filter(u=>u.compliance<1e-6),this.tetherPin=new Int32Array(this.inv.length),this.tetherLength=new Float64Array(this.inv.length);for(let u=0;u<this.inv.length;u++){let f=r[0],A=1/0;for(let c of r){let m=Math.hypot(...[0,1,2].map(h=>o[u*3+h]-o[c*3+h]));m<A&&(A=m,f=c)}this.tetherPin[u]=f*3,this.tetherLength[u]=A*1.015}}step(t,n,o=-1/0){for(this.accumulator=Math.min(this.accumulator+Math.max(0,Math.min(t,.1)),.1);this.accumulator+1e-10>=So;)this.substep(n,o),this.accumulator-=So}substep(t,n){let{x:o,previous:r,velocity:a,inv:s,rest:l,nx:d,ny:u}=this,f=s.length;r.set(o),this.time+=So;let A=this.time*2.6,c=this.time*4.3;for(let x=0,i=0,y=0;x<f;x++,++y===d&&(y=0,i++)){let I=x*3;if(!s[x]){o[I]=l[I],o[I+1]=l[I+1],o[I+2]=l[I+2],a[I]=a[I+1]=a[I+2]=0;continue}let C=y>0?I-3:I,S=y+1<d?I+3:I,T=i>0?I-3*d:I,R=i+1<u?I+3*d:I,L=r[S]-r[C],M=r[S+1]-r[C+1],Q=r[S+2]-r[C+2],k=r[R]-r[T],D=r[R+1]-r[T+1],F=r[R+2]-r[T+2],z=M*F-Q*D,_=Q*k-L*F,H=L*D-M*k,G=Math.sqrt(z*z+_*_+H*H)||1;z/=G,_/=G,H/=G;let N=t(r[I],r[I+1],r[I+2]),P=N[0],O=N[1],K=P-a[I],U=-a[I+1],q=O-a[I+2],W=K*z+U*_+q*H,V=Math.sqrt(P*P+O*O),oe=Math.max(0,Math.min(1,(3.5-V)/1.5)),te=1+3*oe*oe*(3-2*oe),ae=l[I]*.72+l[I+2]*.61,$=oe*Math.min(1.3,V*1.35)*(.72*Math.sin(A+ae+l[I+1]*.65)+.28*Math.sin(c+ae*1.7-l[I+1]*1.2)),ee=W+$,Z=Math.max(-28,Math.min(28,1.05*te*ee*Math.abs(ee))),he=(.06+.18*Math.min(10,Math.sqrt(K*K+U*U+q*q)))*(1+1.8*oe);a[I]=(a[I]+(Z*z+he*(K-W*z))*So)*Sf,a[I+1]=(a[I+1]+(Z*_+he*(U-W*_)-9.81)*So)*Sf,a[I+2]=(a[I+2]+(Z*H+he*(q-W*H))*So)*Sf,o[I]+=a[I]*So,o[I+1]+=a[I+1]*So,o[I+2]+=a[I+2]*So}let{ends:m,give:h,length:g,alpha:p,lambda:w,share:B,tetherPin:v,tetherLength:E}=this,b=g.length;w.fill(0);for(let x=0;x<j5;x++){for(let i=0;i<b;i++){let y=m[i*2],I=m[i*2+1],C=o[I]-o[y],S=o[I+1]-o[y+1],T=o[I+2]-o[y+2],R=Math.sqrt(C*C+S*S+T*T)||1e-9,L=(g[i]-R-p[i]*w[i])*B[i];w[i]+=L;let M=L/R,Q=h[i*2]*M,k=h[i*2+1]*M;o[y]-=Q*C,o[y+1]-=Q*S,o[y+2]-=Q*T,o[I]+=k*C,o[I+1]+=k*S,o[I+2]+=k*T}for(let i=0;i<f;i++)if(s[i]){let y=i*3,I=v[i],C=E[i],S=o[y]-l[I],T=o[y+1]-l[I+1],R=o[y+2]-l[I+2],L=S*S+T*T+R*R;if(L>C*C){let M=C/Math.sqrt(L);o[y]=l[I]+S*M,o[y+1]=l[I+1]+T*M,o[y+2]=l[I+2]+R*M}o[y+1]<n&&(o[y+1]=n)}}for(let x=0;x<f;x++)if(s[x]){let i=x*3;a[i]=(o[i]-r[i])/So,a[i+1]=(o[i+1]-r[i+1])/So,a[i+2]=(o[i+2]-r[i+2])/So}}maxStretch(){return Math.max(...this.taut.map(t=>Math.hypot(...[0,1,2].map(n=>this.x[t.a*3+n]-this.x[t.b*3+n]))/t.length))}};function c2(e,t){let n=new Map,o=[],r=new Float64Array(e.length);for(let a=0;a<t.length;a+=3){let[s,l,d]=[t[a]*3,t[a+1]*3,t[a+2]*3],u=(A,c,m)=>e[A+m]-e[c+m],f=[0,1,2].map(A=>{let c=(A+1)%3,m=(A+2)%3;return u(d,l,c)*u(s,l,m)-u(d,l,m)*u(s,l,c)});for(let A of[s,l,d])for(let c=0;c<3;c++)r[A+c]+=f[c]}for(let a=0;a<r.length;a+=3){let s=1/(Math.hypot(r[a],r[a+1],r[a+2])||1);r[a]*=s,r[a+1]*=s,r[a+2]*=s}for(let a=0;a<e.length/3;a++){let s=Math.round(e[a*3]*2e4)+","+Math.round(e[a*3+1]*2e4)+","+Math.round(e[a*3+2]*2e4),l=n.get(s);if(!l){n.set(s,[[a]]);continue}let d=l.find(([u])=>r[u*3]*r[a*3]+r[u*3+1]*r[a*3+1]+r[u*3+2]*r[a*3+2]>.15);d?d.push(a):l.push([a])}for(let a of n.values())for(let s of a)s.length>1&&o.push(s.length,...s);return Int32Array.from(o)}function l2(e,t){for(let n=0;n<t.length;n+=t[n]+1){let o=0,r=0,a=0,s=n+1+t[n];for(let d=n+1;d<s;d++){let u=t[d]*3;o+=e[u],r+=e[u+1],a+=e[u+2]}let l=1/(Math.sqrt(o*o+r*r+a*a)||1);o*=l,r*=l,a*=l;for(let d=n+1;d<s;d++){let u=t[d]*3;e[u]=o,e[u+1]=r,e[u+2]=a}}}function J5(e){return e.garments.map(({patch:t,binding:n})=>{let o=new Int32Array(n.length),r=new Int32Array(4*o.length),a=new Float64Array(r.length),s=new Float64Array(o.length);for(let l=0;l<o.length;l++){let d=n[l];o[l]=d.id,s[l]=d.blend,r.set(d.keys,l*4),a.set(d.weights,l*4)}return{nx:t.nx,ny:t.ny,positions:Array.from(t.rest),pins:Array.from(t.pins),ids:o,keys:r,weights:a,blend:s}})}var X5=1/30;function f2(e,t,n=null){return{garments:[],mesh:null,worker:null,workerReady:!1,inFlight:!1,pendingDt:0,affected:null,buffer:null,cfg:null,lastMaxStretch:1,from:null,to:null,alpha:1,blendDt:0,lastResultAt:0,init(o){let r=this.bind(o);for(;!r.next().done;);},async prepare(o,r){let a=this.bind(o),s=performance.now();for(;!a.next().done;)performance.now()-s<4||(await r(),s=performance.now())},*bind(o){let r=o.geometry,a=r.attributes.position,s=Float32Array.from(a.array),l=a.count;o.updateWorldMatrix(!0,!1);for(let M=0;M<l;M++)s[M*3+1]=-a.getZ(M),s[M*3+2]=a.getY(M);let d=o.matrixWorld.clone().multiply(new e.Matrix4().makeRotationX(-Math.PI/2)),u=new e.Vector3(1,0,0).transformDirection(d),f=new e.Vector3(u.z,0,-u.x),A=M=>.208+.12*M*M,c=new Uint8Array(l),m=Int32Array.from({length:l},(M,Q)=>Q),h=M=>{for(;m[M]!==M;)m[M]=m[m[M]],M=m[M];return M},g=(M,Q)=>{c[M]&&c[Q]&&(m[h(M)]=h(Q))},p=new Map;for(let M=0;M<l;M++){M%2048||(yield);let Q=s[M*3],k=s[M*3+2];if(c[M]=Math.abs(Q)<.858&&k<A(Q)-.012,!c[M])continue;let D=Q>.704?1:0,F=Math.round(Q*1e4),z=Math.round(s[M*3+1]*1e4),_=Math.round(k*1e4),H=Math.abs(F)<5e4&&Math.abs(z)<5e4&&Math.abs(_)<5e4?(((F+5e4)*100001+(z+5e4))*100001+(_+5e4))*2+D:`${F},${z},${_},${D}`;p.has(H)?g(M,p.get(H)):p.set(H,M)}let w=r.index?.array||Uint32Array.from({length:l},(M,Q)=>Q);for(let M=0;M<w.length;M+=3)for(let Q=0;Q<3;Q++){!Q&&!(M%6144)&&(yield);let k=w[M+Q],D=w[M+(Q+1)%3];s[k*3]>.704==s[D*3]>.704&&g(k,D)}let B=new Map;for(let M=0;M<l;M++){if(M%4096||(yield),!c[M])continue;let Q=h(M);B.has(Q)||B.set(Q,[]),B.get(Q).push(M)}let v=[...B.values()].filter(M=>M.length>150),E=.004,b=.003,x=new Map,i=new Uint8Array(l),y=(M,Q,k)=>Math.abs(M)<5e4&&Math.abs(Q)<5e4&&Math.abs(k)<5e4?((M+5e4)*100001+(Q+5e4))*100001+(k+5e4):`${M},${Q},${k}`,I=0;for(let M=0;M<v.length;M++)for(let Q of v[M]){I++%1024||(yield),i[Q]=1;let k=y(Math.floor(s[Q*3]/E),Math.floor(s[Q*3+1]/E),Math.floor(s[Q*3+2]/E));x.has(k)||x.set(k,[]),x.get(k).push({id:Q,garment:M})}for(let M=0;M<l;M++)if(c[M]&&!i[M]){I++%384||(yield);let Q=s[M*3],k=s[M*3+1],D=s[M*3+2],F=Math.floor(Q/E),z=Math.floor(k/E),_=Math.floor(D/E),H=-1,G=b*b;for(let N=-1;N<=1;N++)for(let P=-1;P<=1;P++)for(let O=-1;O<=1;O++)for(let K of x.get(y(F+N,z+P,_+O))||[]){let U=K.id*3,q=Q-s[U],W=k-s[U+1],V=D-s[U+2],oe=q*q+W*W+V*V;oe<G&&(G=oe,H=K.garment)}H>=0&&v[H].push(M)}yield,G0(o),r.computeBoundingSphere(),o.boundingSphere=r.boundingSphere.clone(),o.boundingSphere.radius+=3,o.frustumCulled=!0;let C=new Int8Array(l).fill(-1);v.forEach((M,Q)=>{for(let k of M)C[k]=Q});let S=this.line=j1(r,M=>C[M]>=0);r.index&&r.setIndex(S.thin(r.index)),this.position=r.attributes.position,this.normal=r.attributes.normal,this.rest=Float32Array.from(this.position.array),this.restNormal=Float32Array.from(this.normal.array),this.garments=[];let T=[];for(let M of v){let Q=1/0,k=-1/0,D=1/0;for(let K of M)Q=Math.min(Q,s[K*3]),k=Math.max(k,s[K*3]),D=Math.min(D,s[K*3+2]);let F=d.getMaxScaleOnAxis(),z=(k-Q)*F,_=Math.max(5,Math.ceil(z/.09)+1),H=Math.max(5,Math.ceil((A((Q+k)/2)-D)*F/.09)+1),G=[],N=new e.Vector3;for(let K=0;K<H;K++)for(let U=0;U<_;U++){let q=Q+(k-Q)*U/(_-1),W=K/(H-1);N.set(q,0,A(q)+(D-A(q))*W).applyMatrix4(d),G.push(...N.toArray())}let P=new Bi({nx:_,ny:H,positions:G,pins:[0,_-1]}),O=[];for(let K of M){I++%1024||(yield);let U=s[K*3],q=s[K*3+2],W=Math.max(0,Math.min(_-1.00001,(U-Q)/(k-Q)*(_-1))),V=Math.max(0,Math.min(H-1.00001,(A(U)-q)/(A(U)-D)*(H-1))),oe=Math.floor(W),te=Math.floor(V),ae=W-oe,$=V-te,ee=[te*_+oe,te*_+oe+1,(te+1)*_+oe,(te+1)*_+oe+1],Z=[(1-ae)*(1-$),ae*(1-$),(1-ae)*$,ae*$],he=(A(U)-q)*F,fe=Math.min(1,Math.max(0,(he-.03)/.09));O.push({id:K,keys:ee,weights:Z,blend:fe})}this.garments.push({patch:P,binding:O,normal:f}),T.push({ids:M,w:(k-Q)*F,x:(Q+k)/2,at:K=>[(s[K*3]-Q)*F,(A(s[K*3])-s[K*3+2])*F]})}yield;let R=U1(l,T.sort((M,Q)=>M.x-Q.x),r.index?.array),L=T.map(M=>{let Q=Math.ceil(M.w*100)+1,k=new Float64Array(Q),D=new Uint16Array(Q);for(let F of M.ids)if(R[F*4+1]<900){let _=Math.min(Q-1,Math.floor(R[F*4]/100));k[_]+=R[F*4+2],D[_]++}return F=>{let z=F*100-.5,_=Math.floor(z),H=G=>{for(let N=0;N<9;N++)for(let P of[G-N,G+N])if(P>=0&&P<Q&&D[P])return k[P]/D[P];return 0};return H(_)+(H(_+1)-H(_))*(z-_)}});for(let M of S.strays){let Q=-1,k=null,D=.1;T.forEach((F,z)=>{let _=F.at(M),H=Math.max(-_[0],_[0]-F.w,0);(H<D||H===D&&Q>=0&&F.w<T[Q].w)&&(D=H,Q=z,k=[Math.min(F.w,Math.max(0,_[0])),Math.max(0,_[1])])}),Q>=0&&(R[M*4]=k[0]*1e4,R[M*4+1]=k[1]*1e4,R[M*4+2]=L[Q](k[0]),R[M*4+3]=Q+2)}r.setAttribute("aCloth",new e.BufferAttribute(R,4)),this.mesh=o,console.info("cloth rig:",this.garments.length,"connected textiles;",this.garments.reduce((M,Q)=>M+Q.binding.length,0),"bound vertices"),n&&typeof Worker<"u"&&this.startWorker(n)},startWorker(o){let r;try{r=new Worker(o.url,{type:"module"})}catch(f){console.warn("cloth worker unavailable, solving on the main thread",f);return}let a=this.mesh.geometry,s=a.index?Int32Array.from(a.index.array):Int32Array.from({length:this.position.count},(f,A)=>A);r.onmessage=f=>{let A=f.data;if(A.type==="ready"){this.affected=A.affected,this.normal.array.set(A.normals),this.normal.needsUpdate=!0,this.workerReady=!0;return}if(A.type==="result"){let c=new Float32Array(A.data),m=this.affected.length*6;if(!this.to)this.from=new Float32Array(m),this.to=new Float32Array(m),this.from.set(c);else{let p=this.from,w=this.to,B=this.alpha;for(let v=0;v<m;v++)p[v]+=(w[v]-p[v])*B}let h=performance.now(),g=this.lastResultAt?(h-this.lastResultAt)/1e3:0;this.lastResultAt=h,this.to.set(c),this.alpha=0,this.blendDt=Math.max(A.dt||0,Math.min(g,.25),.001),this.buffer=A.data,this.inFlight=!1,this.lastMaxStretch=A.maxStretch}},r.onerror=f=>{console.warn("cloth worker failed, solving on the main thread",f.message||f),this.worker=null,this.workerReady=!1,this.inFlight=!1};let l=Float32Array.from(this.rest),d=J5(this),u=[s.buffer,l.buffer];for(let f of d)u.push(f.keys.buffer,f.weights.buffer,f.blend.buffer,f.ids.buffer);r.postMessage({type:"init",rest:l,index:s,garments:d,dir:o.dir,top:o.top},u),this.worker=r,this.cfg=o},step(o){if(!this.mesh)return;if(this.worker){this.pendingDt=Math.min(this.pendingDt+o,X5);let s=!!this.seen&&!this.seen();if(this.workerReady&&!this.inFlight&&!(s&&this.ran>8)){let[l,d]=this.cfg.state(),u=this.buffer;this.buffer=null,this.worker.postMessage({type:"step",dt:this.pendingDt,U:l,adv:d,buffer:u},u?[u]:[]),this.ran=(this.ran||0)+this.pendingDt,this.pendingDt=0,this.inFlight=!0}if(this.to&&this.alpha<1){if(this.alpha=Math.min(1,this.alpha+o/this.blendDt),s)return;let l=this.from,d=this.to,u=this.alpha,f=this.position.array,A=this.normal.array,c=this.affected;for(let m=0;m<c.length;m++){let h=c[m]*3,g=m*6;f[h]=l[g]+(d[g]-l[g])*u,f[h+1]=l[g+1]+(d[g+1]-l[g+1])*u,f[h+2]=l[g+2]+(d[g+2]-l[g+2])*u;let p=l[g+3]+(d[g+3]-l[g+3])*u,w=l[g+4]+(d[g+4]-l[g+4])*u,B=l[g+5]+(d[g+5]-l[g+5])*u,v=Math.sqrt(p*p+w*w+B*B)||1;A[h]=p/v,A[h+1]=w/v,A[h+2]=B/v}this.position.needsUpdate=!0,this.normal.needsUpdate=!0}return}let r=this.position.array,a=this.normal.array;for(let{patch:s,binding:l}of this.garments){s.step(o,t);for(let{id:d,keys:u,weights:f,blend:A}of l)for(let c=0;c<3;c++){let m=0;for(let h=0;h<4;h++)m+=(s.x[u[h]*3+c]-s.rest[u[h]*3+c])*f[h];r[d*3+c]=this.rest[d*3+c]+m*A,a[d*3+c]=this.restNormal[d*3+c]}}this.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals(),l2(this.normal.array,this.joined||=c2(this.rest,this.mesh.geometry.index.array))}}}function A2({islandTop:e,clothWorkerUrl:t,syncCloth:n,field:o=[160,80]}){let r={t:{value:0},on:!0,spd:{value:1.8},gust:{value:new j(.9207,.3903,0)}},a=e;function s(w,B){let v=Math.sin(w*127.1+B*311.7)*43758.5453;return v-Math.floor(v)}let l=new Float64Array(256*6).fill(NaN);function d(w,B,v){l[w]=B,l[w+1]=v,l[w+2]=s(B,v),l[w+3]=s(B+1,v),l[w+4]=s(B,v+1),l[w+5]=s(B+1,v+1)}function u(w,B){let v=Math.floor(w),E=Math.floor(B),b=w-v,x=B-E;b=b*b*(3-2*b),x=x*x*(3-2*x);let i=((E&15)*16+(v&15))*6;(l[i]!==v||l[i+1]!==E)&&d(i,v,E);let y=l[i+2],I=l[i+3],C=l[i+4],S=l[i+5];return(y*(1-b)+I*b)*(1-x)+(C*(1-b)+S*b)*x}let f=Ws.toHalfFloat;function A(){let w=0,B=0;for(;w===0;)w=Math.random();for(;B===0;)B=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(2*Math.PI*B)}let c={x:NaN,y:NaN,z:NaN},m={dir:new ke(.92,.39).normalize(),mean:1.8,U:1.8,adv:0,step(w){let v=.42*Math.sqrt(Math.max(this.mean,.3)/3);this.U+=.18*(this.mean-this.U)*w+v*Math.sqrt(w)*A(),this.U=Math.max(0,Math.min(this.U,this.mean*1.6+.5)),this.adv+=this.U*.85*w,r.spd.value=this.U,r.gust.value.set(this.dir.x,this.dir.y,this.adv*1.7)},at(w,B,v,E){return c.x=w,c.y=B,c.z=v,this.atPoint(c,E)},atPoint({x:w,y:B,z:v},E){let b=this.dir,x=w*b.x+v*b.y-this.adv,i=-w*b.y+v*b.x,y=u(x*.04,i*.1),I=u(x*.17+7.3,i*.24-3.1),C=.45+1*y+.35*(I-.5),S=.55+.45*Math.min(Math.max((B-a+.4)/5,0),1),T=this.U*C*S,R=(I-.5)*.45,L=Math.cos(R),M=Math.sin(R);return E.x=T*(b.x*L-b.y*M),E.y=T*(b.x*M+b.y*L),E}},h={W:o[0],H:o[1],box:null,tex:null,d:null,v:null,w0:null,tmp:new ke,uMin:{value:new ke},uSize:{value:new ke(1,1)},uTex:{value:null},uLean:{value:10},uFlut:{value:.03},init(w){this.box=w;let B=this.W*this.H;this.d=new Float32Array(B*2),this.v=new Float32Array(B*2),this.w0=new Float32Array(B);for(let v=0;v<this.H;v++)for(let E=0;E<this.W;E++)this.w0[v*this.W+E]=2*Math.PI*(1.15+.09*(u(E*.11,v*.13)-.5));this.data=new Uint16Array(B*4),this.tex=new To(this.data,this.W,this.H,No,Ho),this.tex.minFilter=this.tex.magFilter=Gt,this.tex.wrapS=this.tex.wrapT=Yn,this.tex.needsUpdate=!0,this.uTex.value=this.tex,this.uMin.value.set(w.min.x,w.min.z),this.uSize.value.set(w.max.x-w.min.x,w.max.z-w.min.z)},step(w){if(!this.box)return;let{W:B,H:v,d:E,v:b,w0:x,data:i,tmp:y}=this,I=this.uSize.value.x/B,C=this.uSize.value.y/v,S=this.uMin.value.x,T=this.uMin.value.y,R=.38,L=.7,M=.16,Q=3;c.y=a+.4;for(let k=0;k<v;k++){c.z=T+(k+.5)*C;for(let D=0;D<B;D++){let F=k*B+D,z=F*2;c.x=S+(D+.5)*I,m.atPoint(c,y);let _=Math.sqrt(y.x*y.x+y.y*y.y),H=x[F],G=D>0?z-2:z,N=D<B-1?z+2:z,P=k>0?z-2*B:z,O=k<v-1?z+2*B:z,K=E[G]+E[N]+E[P]+E[O]-4*E[z],U=E[G+1]+E[N+1]+E[P+1]+E[O+1]-4*E[z+1],q=L*_*y.x-H*H*E[z]-2*R*H*b[z]+Q*K,W=L*_*y.y-H*H*E[z+1]-2*R*H*b[z+1]+Q*U;b[z]+=q*w,b[z+1]+=W*w,E[z]+=b[z]*w,E[z+1]+=b[z+1]*w;let V=Math.sqrt(E[z]*E[z]+E[z+1]*E[z+1]);V>M&&(E[z]*=M/V,E[z+1]*=M/V),i[F*4]=f(E[z]),i[F*4+1]=f(E[z+1]),i[F*4+2]=f(_)}}this.tex.needsUpdate=!0}},g=new ke,p=f2(Ke,(w,B,v)=>(m.at(w,B,v,g),[g.x,g.y]),n?null:{url:t,dir:m.dir.toArray(),top:a,state:()=>[m.U,m.adv]});return{WIND:r,Wind:m,Grass:h,Cloth:p}}function u2({onReport:e,onEnd:t}){let n=document.getElementById("loading"),o=n&&n.querySelector(".fill"),r=n&&n.querySelector(".pct"),a=-1,s=0,l=0,d=0,u="loading",f=m=>{if(!Number.isFinite(m))return;s=Math.max(s,Math.min(1,m));let h=s===1?100:Math.min(99,Math.round(s*100));h!==a&&(a=h,n?.report?.(h),o&&(o.style.transform="scaleX("+h/100+")"),r&&(r.textContent=h+"%"),n&&n.setAttribute("aria-valuenow",String(h)))},A=m=>{Number.isFinite(m)&&(l=Math.max(l,m),f(l))},c=m=>{clearInterval(d),d=setInterval(()=>{if(s>=m-5e-4){clearInterval(d);return}f(Math.max(l,s+(m-s)*.08))},120)};return f(.02),e(m=>{if(m.type==="progress"&&m.total)A(.02+.43*Math.min(1,m.loaded/m.total));else if(m.type==="stage"){let h={decoding:[.45,.6],building:[.6,.76],expanding:[.78,.803],warming:[.76,.99]}[m.stage];h&&typeof m.frac=="number"?(clearInterval(d),A(h[0]+(h[1]-h[0])*Math.min(1,m.frac))):h&&(A(h[0]),c(m.stage==="warming"?.855:h[1]))}else m.type==="ready"&&(clearInterval(d),A(1))}),addEventListener("message",m=>{m.origin!==location.origin||m.source!==window.parent||!m.data||u==="done"||m.data.isola==="progress"&&typeof m.data.f=="number"&&A(Math.min(.99,m.data.f))}),{ready(){u!=="done"&&(u="done",clearInterval(d),t())},get state(){return u}}}var $5=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),d2=e=>Math.atan2(Math.sin(e),Math.cos(e)),h2=1.9;function m2({camera:e,canvas:t,FLY:n,moving:o,groundY:r,trunk:a,onChange:s,enabled:l}){let d={eye:.62,yawOff:null,pitch:.035},u=()=>{if(d.yawOff!==null)return d.yawOff;let _=Math.min(1,Math.max(0,(innerWidth/innerHeight-1)/1.4));return-2.65+.3*_*_*(3-2*_)},f=null,A=[],c="free",m=null,h=new e1,g=new ke,p=new j;function w(_){_.updateWorldMatrix(!0,!1);let H=_.geometry;H.boundingBox||H.computeBoundingBox();let G=H.boundingBox.clone(),N=H.attributes.position,P=-1/0,O=new j,K=(G.max.x-G.min.x)*.2,U=(G.min.z+G.max.z)/2;if(N&&N.array)for(let oe=0;oe<N.count;oe++)O.fromBufferAttribute(N,oe),Math.abs(O.x)<K&&O.z>U&&O.y>P&&(P=O.y);Number.isFinite(P)||(P=G.min.y+(G.max.y-G.min.y)*.4);let q=_.matrixWorld.clone(),W=new j(0,P,U+(G.max.z-U)*.15).applyMatrix4(q),V=new j().setFromMatrixColumn(q,2);V.y=0,V.normalize(),f={mat:q,inv:q.clone().invert(),bb:G,seat:W,fwd:V}}function B(_,H=0){_.updateWorldMatrix(!0,!1);let G=_.geometry;G.boundingBox||G.computeBoundingBox();let N=G.boundingBox.clone();H&&N.expandByScalar(-H),A.push({inv:_.matrixWorld.clone().invert(),bb:N})}let v=new j,E=new j,b=new dt,x=new Oi,i=new j;function y(_,H,G,N,P){if(v.copy(G.origin).applyMatrix4(_),E.copy(G.direction).transformDirection(_),b.copy(H),N){let O=new j().setFromMatrixColumn(P,0).length(),K=new j().setFromMatrixColumn(P,1).length(),U=new j().setFromMatrixColumn(P,2).length();b.min.x-=N/O,b.max.x+=N/O,b.min.y-=N/K,b.max.y+=N/K,b.min.z-=N/U,b.max.z+=N/U}return x.set(v,E),x.intersectBox(b,i)?i.applyMatrix4(_.clone().invert()).distanceTo(G.origin):1/0}function I(_,H,G){if(!f||!l())return!1;let N=t.getBoundingClientRect();g.set((_-N.left)/N.width*2-1,-((H-N.top)/N.height)*2+1),e.updateMatrixWorld(),h.setFromCamera(g,e);let P=h.ray,O=f.seat.distanceTo(P.origin),K=N.height/2/Math.tan(e.fov*Math.PI/360),U=Math.max(.05,(G?14:4)*O/K),q=y(f.inv,f.bb,P,U,f.mat);if(!Number.isFinite(q))return!1;for(let W of A)if(y(W.inv,W.bb,P,0,null)<q-.3)return!1;if(a()){let W=a(),V=P.origin.x-W.x,oe=P.origin.z-W.z,te=P.direction.x,ae=P.direction.z,$=te*te+ae*ae,ee=2*(V*te+oe*ae),Z=V*V+oe*oe-.6*.6,he=ee*ee-4*$*Z;if($>1e-9&&he>0){let fe=(-ee-Math.sqrt(he))/(2*$);if(fe>0&&fe<q-.3&&P.origin.y+P.direction.y*fe<W.top)return!1}}return!0}function C(){return{pos:f.seat.clone().add(p.set(0,d.eye,0)),yaw:d2(Math.atan2(-f.fwd.x,-f.fwd.z)+u()),pitch:d.pitch}}function S(){let _=p.set(-Math.sin(n.yaw),0,-Math.cos(n.yaw)),H=f.seat.clone().applyMatrix4(f.inv),G=_.clone().transformDirection(f.inv),N=new j;f.mat.decompose(new j,new no,N);let P=1/0;for(let U of["x","z"])Math.abs(G[U])>1e-6&&(P=Math.min(P,((G[U]>0?f.bb.max[U]+h2/N[U]:f.bb.min[U]-h2/N[U])-H[U])/G[U]));let O=H.addScaledVector(G,P).applyMatrix4(f.mat).addScaledVector(_,.35),K=a();if(K){let U=O.x-K.x,q=O.z-K.z,W=Math.hypot(U,q);if(W<K.r+.2){let V=(K.r+.2)/Math.max(W,.001);O.x=K.x+U*V,O.z=K.z+q*V}}return O.y=Math.max(1.2,r(O.x,O.z)+1.8),{pos:O,yaw:n.yaw,pitch:Math.max(-.1,Math.min(.2,n.pitch))}}function T(_,H,G){m={from:{pos:e.position.clone(),yaw:n.yaw,pitch:n.pitch},to:_,t:0,T:H,next:G,lift:G==="seated"?Math.min(3,e.position.distanceTo(_.pos)*.06):0}}function R(_){if(!f||c==="in"||c==="seated")return;let H=C(),G=e.position.distanceTo(H.pos);c="in",s(!0),T(H,_?0:Math.min(4.2,1.5+G/45),"seated"),_&&M(0)}function L(){c!=="seated"&&c!=="in"||(c="out",s(!1),T(S(),1,"free"))}function M(_){if(c!=="free"){if((c==="seated"||c==="in")&&o()&&L(),n.vel.set(0,0,0),m){m.t+=_;let H=m.T>0?$5(m.t/m.T):1,G=m.from,N=m.to;e.position.lerpVectors(G.pos,N.pos,H),e.position.y+=m.lift*Math.sin(Math.PI*H),n.yaw=G.yaw+d2(N.yaw-G.yaw)*H,n.pitch=G.pitch+(N.pitch-G.pitch)*H,n.lookX=n.lookY=0,e.rotation.set(n.pitch,n.yaw,0,"YXZ"),H>=1&&(c=m.next,m=null);return}c==="seated"&&(e.position.copy(C().pos),n.pitch=Math.max(-.2,Math.min(.55,n.pitch)),e.rotation.set(n.pitch,n.yaw,0,"YXZ"))}}let Q=null,k=0,D=0,F=!1;t.addEventListener("pointerdown",_=>{_.isPrimary&&_.button===0&&(Q={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()})}),addEventListener("pointerup",_=>{let H=Q;if(Q=null,!H||_.pointerId!==H.id)return;let G=_.pointerType!=="mouse",N=G?12:6;Math.hypot(_.clientX-H.x,_.clientY-H.y)>N||performance.now()-H.t>600||c==="free"&&I(_.clientX,_.clientY,G)&&R(!1)}),t.addEventListener("pointermove",_=>{if(_.pointerType!=="mouse"||_.buttons){F&&z(!1);return}let H=_.clientX,G=_.clientY,N=()=>{k=performance.now(),z(c==="free"&&I(H,G,!1))};clearTimeout(D),performance.now()-k>60?N():D=setTimeout(N,60)}),t.addEventListener("pointerleave",()=>z(!1));function z(_){_!==F&&(F=_,document.body.classList.toggle("over-bench",_))}return{addBench:w,addOccluder:B,tick:M,sit:R,stand:L,holds:()=>c!=="free",release(){c!=="free"&&(c="free",m=null,s(!1))},get state(){return c},get info(){return f&&{seat:f.seat.toArray(),fwd:f.fwd.toArray(),ground:r(f.seat.x,f.seat.z)}},LOOK:d}}function p2(e,t){let n=e.matrixWorld.clone().invert(),o=new et,r=tc(n),a=new ho,s=new dt,l=new j,d=new j,u=[],f=new WeakMap;function A(p){if(!p.isPerspectiveCamera||p.isArrayCamera||!e.visible)return 0;p.updateWorldMatrix(!0,!1),o.multiplyMatrices(n,p.matrixWorld),l.setFromMatrixPosition(o);let w=l.z>t.z[1]?1:l.z<t.z[0]?-1:0;if(!w||l.y<.2||l.y>3.2)return 0;let B=t.z[w>0?1:0];if(Math.abs(l.z-B)>5)return 0;o.multiply(p.projectionMatrixInverse);for(let v=0;v<4;v++)if(d.set(v&1?1:-1,v&2?1:-1,-1).applyMatrix4(o),(d.z-B)*w<.1||(d.sub(l),d.z*w>=0)||(d.multiplyScalar((B-.4*w-l.z)/d.z).add(l),!(d.x>t.x[0]+.6&&d.x<t.x[1]-.6&&d.y>-.35&&d.y<3.3)))return 0;return w}function c(p){p?.visible&&(p.visible=!1,u.push(p))}function m(p,w){if(!p.visible||p.castShadow||!p.geometry.boundingBox)return;let B=f.get(p);B||(p.updateWorldMatrix(!0,!1),B=p.geometry.boundingBox.clone().applyMatrix4(o.multiplyMatrices(n,p.matrixWorld)),f.set(p,B)),(w>0?B.max.z<t.z[1]-1.5:B.min.z>t.z[0]+1.5)&&c(p)}function h(p,w,B,v,E){let b=A(p);if(b){if(c(w),E){o.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).multiply(e.matrixWorld),a.setFromProjectionMatrix(o);let x=t.z[b>0?1:0],i=(y,I)=>{!y.visible||!y.geometry.boundingBox||(s.copy(r.local(y,I)),b>0?s.min.z=Math.max(s.min.z,x-.45):s.max.z=Math.min(s.max.z,x+.45),(s.isEmpty()||!a.intersectsBox(s))&&r.omit(y))};for(let{mesh:y,drift:I}of E)i(y,I);for(let y of B)i(y.mesh,1.05);for(let y of v)for(let I of y.meshes)i(I,1.05);return}for(let x of B)m(x.mesh,b);for(let x of v)for(let i of x.meshes)m(i,b)}}function g(){for(r.end();u.length;)u.pop().visible=!0}return{covered:A,begin:h,end:g}}var Z5="6.0.21",ey="geforce 320m.geforce 8600.geforce 8600m gt.geforce 8800 gs.geforce 8800 gt.geforce 9400.geforce 9400m g.geforce 9400m.geforce 9600m gt.geforce 9600m.geforce fx go5200.geforce gt 120.geforce gt 130.geforce gt 330m.geforce gtx 285.swiftshader.intel g41.intel g45.intel gma 4500mhd.intel gma x3100.intel hd 3000.intel q45.legacy.mali-2.mali-3.mali-4.quadro fx 1500.quadro fx 4.quadro fx 5.radeon hd 2400.radeon hd 2600.radeon hd 4670.radeon hd 4850.radeon hd 4870.radeon hd 5670.radeon hd 5750.radeon hd 6290.radeon hd 6300.radeon hd 6310.radeon hd 6320.radeon hd 6490m.radeon hd 6630m.radeon hd 6750m.radeon hd 6770m.radeon hd 6970m.sgx 543.sgx543".split(".");function g2(e){return e=e.toLowerCase().replace(/.*angle ?\((.+)\)(?: on vulkan [0-9.]+)?$/i,"$1").replace(/\s(\d{1,2}gb|direct3d.+$)|\(r\)| \([^)]+\)$/g,"").replace(/(?:vulkan|opengl) \d+\.\d+(?:\.\d+)?(?: \((.*)\))?/,"$1"),e}var E2=typeof window>"u";function ty(e,t){if(!t)return;let n=/(?:iPhone|CPU) OS (\d+)[._ ;)]/.exec(e),o=/Version\/(\d+)/.exec(e),r=n?parseInt(n[1],10):void 0,a=o?parseInt(o[1],10):void 0;return r!==void 0&&a!==void 0?r>=7&&a>r?a:r:r??a}var gr=(()=>{if(E2)return;let{userAgent:e,platform:t,maxTouchPoints:n}=window.navigator,o=/(iphone|ipod|ipad)/i.test(e),r=t==="iPad"||t==="MacIntel"&&n>0,a=/android/i.test(e),s=ty(e,o||r);return{isIpad:r,isMobile:a||o||r,isSafari12:/Version\/12.+Safari/.test(e),isFirefox:/Firefox/.test(e),iOSVersion:s}})(),v2=34962;function oy(e,t,n){if(!n)return[t];let o="801621810",r="8016218135",a="80162181161",s=gr?.isIpad?[["a7",a,12],["a8",r,15],["a8x",r,15],["a9",r,15],["a9x",r,15],["a10",r,15],["a10x",r,15],["a12",o,15],["a12x",o,15],["a12z",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["m1",o,15],["m2",o,15],["m3",o,15],["m4",o,15],["m5",o,15]]:[["a7",a,12],["a8",r,12],["a9",r,15],["a10",r,15],["a11",o,15],["a12",o,15],["a13",o,15],["a14",o,15],["a15",o,15],["a16",o,15],["a17 pro",o,15],["a18",o,15],["a18 pro",o,15],["a19",o,15],["a19 pro",o,15]];if(!(gr?.iOSVersion!==void 0&&gr.iOSVersion>=14)){let l=sy(e);if(l==="80162181255")s=s.filter(([,,d])=>d>=14);else{let d=s.filter(([,u])=>u===l);d.length&&(s=d)}}return s=ay(s,gr?.iOSVersion,!!gr?.isIpad),s.map(([l])=>`apple ${l} gpu`)}var ny=[{minIOS:13,iphone:9,ipad:8},{minIOS:16,iphone:10,ipad:9},{minIOS:17,iphone:12,ipad:10},{minIOS:26,iphone:13,ipad:12}];function ry(e,t){let n=ny.findLast(o=>e>=o.minIOS);return n?t?n.ipad:n.iphone:0}function ay(e,t,n){if(!t)return e;let o=ry(t,n);return o?e.filter(([r])=>{if(r.startsWith("m"))return!0;let a=/^a(\d+)/.exec(r);return a?parseInt(a[1],10)>=o:!0}):e}function sy(e){let t=e.createShader(35633),n=e.createShader(35632),o=e.createProgram();if(!(n&&t&&o))return;e.shaderSource(t,`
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
  `),e.compileShader(t),e.compileShader(n),e.attachShader(o,t),e.attachShader(o,n),e.linkProgram(o),e.detachShader(o,t),e.detachShader(o,n),e.deleteShader(t),e.deleteShader(n),e.useProgram(o);let r=e.createBuffer();e.bindBuffer(v2,r),e.bufferData(v2,new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),35044);let a=e.getAttribLocation(o,"aPosition");e.vertexAttribPointer(a,3,5126,!1,0,0),e.enableVertexAttribArray(a),e.clearColor(1,1,1,1),e.clear(16384),e.viewport(0,0,1,1),e.drawArrays(4,0,3);let s=new Uint8Array(4);return e.readPixels(0,0,1,1,6408,5121,s),e.deleteProgram(o),e.deleteBuffer(r),s.join("")}function iy(e,t,n){return t==="apple gpu"?oy(e,t,n):[t]}function Ii(e){"@babel/helpers - typeof";return Ii=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Ii(e)}function cy(e,t){if(Ii(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var o=n.call(e,t||"default");if(Ii(o)!="object")return o;throw TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function ly(e){var t=cy(e,"string");return Ii(t)=="symbol"?t:t+""}function fy(e,t,n){return(t=ly(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var x2=class extends Error{constructor(...e){super(...e),fy(this,"name","OutdatedBenchmarksError")}};function Ay(e){return e=e.replace(/\([^)]+\)/,""),(e.match(/\d+/)||e.match(/(\W|^)([A-Za-z]{1,3})(\W|$)/g))?.join("").replace(/\W|amd/g,"")??""}var Mf=[],y2=[];function uy(e,t){if(e===t)return 0;let n=e;e.length>t.length&&(e=t,t=n);let o=e.length,r=t.length;for(;o>0&&e.charCodeAt(o-1)===t.charCodeAt(r-1);)o--,r--;let a=0;for(;a<o&&e.charCodeAt(a)===t.charCodeAt(a);)a++;if(o-=a,r-=a,o===0)return r;let s,l=0,d,u,f=0,A=0;for(;f<o;)y2[f]=e.charCodeAt(a+f),Mf[f]=++f;for(;A<r;)for(s=t.charCodeAt(a+A),d=A++,l=A,f=0;f<o;f++)u=s===y2[f]?d:d+1,d=Mf[f],l=Mf[f]=d>l?u>l?l+1:u:u>d?d+1:u;return l}function dy(e){return e.split(/[.,()[\]/\s]/g).sort().filter((t,n,o)=>n===0||t!==o[n-1]).join(" ")}function hy(e,t=!1){let n={alpha:!1,antialias:!1,depth:!1,failIfMajorPerformanceCaveat:t,powerPreference:"high-performance",stencil:!1};return e&&delete n.powerPreference,window.document.createElement("canvas").getContext("webgl",n)??void 0}function my(e){return e!=null}var b2=async({mobileTiers:e=[0,15,30,60],desktopTiers:t=[0,15,30,60],override:n={},glContext:o,failIfMajorPerformanceCaveat:r=!1,benchmarksURL:a=`https://unpkg.com/@pmndrs/detect-gpu@${Z5}/dist/benchmarks`}={})=>{let s={},l=!1;if(E2)return{tier:0,type:"SSR"};let{isIpad:d=!!gr?.isIpad,isMobile:u=!!gr?.isMobile,screenSize:f=window.screen,loadBenchmarks:A=async x=>{let[i,...y]=await fetch(`${a}/${x}`).then(I=>I.json());if(parseInt(i.split(".")[0],10)<4)throw new x2("Detect GPU benchmark data is out of date. Please update to version 4x");return y}}=n,{renderer:c}=n,m=x=>{let i=u?["adreno","apple","mali-t","mali","nvidia","powervr","samsung"]:["intel","apple","amd","radeon","nvidia","geforce","adreno"];for(let y of i)if(x.includes(y))return y};async function h(x){let i=m(x);if(!i)return;let y=`${u?"m":"d"}-${i}${d?"-ipad":""}.json`,I=s[y]=s[y]??A(y),C;try{C=await I}catch(G){if(G instanceof x2)throw G;l=!0;return}let S=Ay(x),T=C.filter(([,G])=>G===S);T.length||(T=C.filter(([G])=>G.includes(x)));let R=T.length;if(R===0)return;let L=dy(x),[M,,,,Q]=R>1?T.map(G=>[G,uy(L,G[2])]).sort(([,G],[,N])=>G-N)[0][0]:T[0],k=Number.MAX_VALUE,D,{devicePixelRatio:F}=window,z=f.width*F*f.height*F;for(let G of Q){let[N,P]=G,O=N*P,K=Math.abs(z-O);K<k&&(k=K,D=G)}if(!D)return;let[,,_,H]=D;return[k,_,M,H]}let g=(x,i,y,I,C)=>({device:C,fps:I,gpu:y,isMobile:u,tier:x,type:i}),p,w="";if(c)c=g2(c),p=[c];else{let x=o||hy(gr?.isSafari12,r);if(!x)return g(0,"WEBGL_UNSUPPORTED");let i=gr?.isFirefox?null:x.getExtension("WEBGL_debug_renderer_info");if(c=i?x.getParameter(i.UNMASKED_RENDERER_WEBGL):x.getParameter(x.RENDERER),!c)return g(1,"FALLBACK");w=c,c=g2(c),p=iy(x,c,u)}if(!u&&c==="apple gpu")return g(w2(60,t),"BENCHMARK","apple m-series",60);let B=(await Promise.all(p.map(h))).filter(my).sort(([x=Number.MAX_VALUE,i],[y=Number.MAX_VALUE,I])=>x===y?i-I:x-y);if(!B.length){let x=c.replace(/,/g,""),i=ey.find(y=>x.includes(y));return i?g(0,"BLOCKLISTED",i):l?g(1,"BENCHMARK_FETCH_FAILED",`${c} (${w})`):g(1,"FALLBACK",`${c} (${w})`)}let[,v,E,b]=B[0];return v===-1?g(0,"BLOCKLISTED",E,v,b):g(w2(v,u?e:t),"BENCHMARK",E,v,b)};function w2(e,t){for(let n=t.length-1;n>=0;n--)if(e>=t[n])return n;return 0}var Rf=5e4,B2=e=>e.isInterleavedBufferAttribute?e.data:e,Qf=e=>{let t=e.getWorldScale(new j);return Math.max(t.x,t.y,t.z)||1};function I2(e,t){let n=new Set;for(let r of t){for(let a of Object.values(r.geometry.attributes))n.add(B2(a));r.geometry.index&&n.add(r.geometry.index)}let o=[];return e.traverse(r=>{r.isMesh&&r.geometry&&Object.values(r.geometry.attributes).some(a=>n.has(B2(a)))&&o.push(r)}),o}function C2(e,t,{workerUrl:n,ratio:o=.2,error:r=.03,far:a=null,farOnly:s=[],keep:l=new Set}){return new Promise((d,u)=>{let f;try{f=new Worker(n,{type:"module"})}catch(p){u(p);return}let A=[],c=performance.now(),m=0,h=(p,w,B,v)=>{let E=p.geometry,b=E.index,x=E.attributes.position;if(!b||!b.array||!x||E.groups.length)return;let i=x.count,y=new Float32Array(i*3);for(let C=0;C<i;C++)y[C*3]=x.getX(C),y[C*3+1]=x.getY(C),y[C*3+2]=x.getZ(C);let I=new Uint32Array(b.array);A.push({id:m,o:p,level:w,before:I.length/3,n:i}),f.postMessage({id:m++,index:I,positions:y,target:Math.max(3,Math.floor(I.length*B/3)*3),error:v/Qf(p),lock:w==="near"},[I.buffer,y.buffer])};for(let p of e)h(p,"near",p.userData.lightenRatio||o,p.userData.lightenError||r),a&&h(p,"far",a.ratio,a.error);if(a)for(let p of s)h(p,"far",a.ratio,a.error);if(!A.length){f.terminate(),d([]);return}let g=new Map;f.onerror=p=>{f.terminate(),u(p.error||new Error(p.message))},f.onmessage=({data:{id:p,index:w}})=>{if(g.set(p,w),g.size<A.length)return;f.terminate();for(let E of t)E.geometry.dispose();let B=new Map;for(let E of A){let b=g.get(E.id),x=new Fe(E.n<=65536?new Uint16Array(b):b,1),i=E.o.userData.lod||(E.o.userData.lod={near:E.o.geometry.index,far:null,on:"near"});E.level==="near"?(E.o.geometry.setIndex(x),i.near=x):i.far=x;let y=B.get(E.o)||B.set(E.o,[E.o.name,E.before,E.before,E.before]).get(E.o);y[E.level==="near"?2:3]=b.length/3}for(let E of t)l.has(E.geometry)||qa(E,new Set);let v=[...B.values()];v.forEach(E=>E.push(Math.round(performance.now()-c))),d(v)}})}function S2(e){return e.filter(t=>t.geometry.index&&t.geometry.index.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry.attributes.position,o=n.count,r=new Float32Array(o*3);for(let a=0;a<o;a++)r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a);return{o:t,positions:r,index:new Uint32Array(t.geometry.index.array),n:o,scale:Qf(t)}})}function M2(e,{workerUrl:t,ratio:n=.04,error:o=.4,fine:r=null}){return new Promise((a,s)=>{let l;try{l=new Worker(t,{type:"module"})}catch(c){s(c);return}let d=performance.now(),u=new Map,f=[];for(let c of e)if(c.before=c.index.length/3,f.push({j:c,ratio:n,error:o}),r)for(let m of r.errors)f.push({j:c,ratio:0,error:m,fine:!0});let A=f.length;if(!A){l.terminate(),a([]);return}l.onerror=c=>{l.terminate(),s(c.error||new Error(c.message))},l.onmessage=({data:{id:c,index:m}})=>{let{j:h,error:g,fine:p}=f[c],w=new Fe(h.n<=65536?new Uint16Array(m):m,1),B=u.get(h)||u.set(h,[h.o.name,h.before,0]).get(h),v=h.o.userData.lod||(h.o.userData.lod={near:h.o.geometry.index,far:null,on:"near"});if(p?((B.fine||={})[g]=m.length/3,m.length<v.near.count/2&&((v.fine||=[]).push({error:g,index:w}),v.fine.sort((E,b)=>E.error-b.error))):(v.far=w,B[2]=m.length/3),--A===0){if(l.terminate(),r)for(let{o:b}of e){let{near:x,fine:i}=b.userData.lod;i&&gy(b,r.moving.includes(b)?i.at(-1).index:x)}let E=[...u.values()];E.forEach(b=>b.push(Math.round(performance.now()-d))),a(E)}},f.forEach(({j:c,ratio:m,error:h},g)=>{let p=f[g+1]?.j!==c,w=p?c.index:c.index.slice(),B=p?c.positions:c.positions.slice();l.postMessage({id:g,index:w,positions:B,target:Math.max(3,Math.floor(c.before*m)*3),error:h/c.scale,lock:!1},[w.buffer,B.buffer]),p&&(c.index=c.positions=null)})})}var py=e=>{let t=e.getWorldScale(new j),n=Math.max(t.x,t.y,t.z);return n/Math.min(t.x,t.y,t.z)<1.01?null:t.toArray().map(o=>o/n)};function kf(e){return e.filter(t=>(t.userData.lod?.near||t.geometry.index)?.array&&t.geometry.attributes.position&&!t.geometry.groups.length).map(t=>{let n=t.geometry,o=n.attributes.position.count,r=a=>{let s=new Float32Array(o*a.itemSize);for(let l=0,d=0;l<o;l++)for(let u=0;u<a.itemSize;u++)s[d++]=a.getComponent(l,u);return s};return{o:t,n:o,index:new Uint32Array((t.userData.lod?.near||n.index).array),positions:r(n.attributes.position),scale:Qf(t),stretch:py(t),attributes:Object.keys(n.attributes).filter(a=>a!=="position"&&!/^(_tree_id|_height|_phase|aDye|aCloth)$/.test(a)).map(a=>({name:a,size:n.attributes[a].itemSize,array:r(n.attributes[a])}))}})}function Tf(e,t=3e3,n=()=>!1){let o=new Map,r=[];return e.traverse(a=>{a.isMesh&&o.set(a.geometry,(o.get(a.geometry)||0)+1)}),e.traverse(a=>{let s=a.geometry;!a.isMesh||!a.frustumCulled||/grass/.test(a.name)||a.isSkinnedMesh||a.isInstancedMesh||a.isBatchedMesh||s.isInstancedBufferGeometry||Array.isArray(a.material)||!s.index||(a.userData.lod?.near||s.index).count<t*3||s.groups.length||s.morphAttributes.position||s.drawRange.start||s.drawRange.count!==1/0||a.onBeforeRender!==Na.prototype.onBeforeRender||o.get(s)>1||s.userData.dynamic||a.userData.dynamic||a.userData.lod?.fine||Object.values(s.attributes).some(l=>l.isInstancedBufferAttribute||l.usage===Ha)||n(a)||r.push(a)}),r}function R2(e,{workerUrl:t,errors:n=[.003,.006,.01,.02],each:o=()=>{}}){return new Promise((r,a)=>{if(!e.length){r([]);return}let s;try{s=new Worker(t,{type:"module"})}catch(A){a(A);return}let l=[],d=performance.now(),u=0,f=()=>{let{o:A,index:c,positions:m,attributes:h,scale:g,stretch:p}=e[u];s.postMessage({mesh:{index:c,positions:m,attributes:h,scale:g,stretch:p,errors:n,keep:A.userData.keepThin??.5}})};s.onerror=A=>{s.terminate(),a(A.error||new Error(A.message))},s.onmessage=({data:A})=>{let c=e[u],m=c.o.userData.lod||={near:c.o.geometry.index,far:null,on:"near"},h=m.near.count,g=[c.o.name,c.index.length/3,h/3];A.forEach((p,w)=>{p.length>h/1.5||(h=p.length,g.push(h/3),(m.fine||=[]).push({error:n[w],index:new Fe(c.n<=65536?new Uint16Array(p):p,1)}))}),l.push(g),o(c),c.index=c.positions=c.attributes=null,++u<e.length?f():(s.terminate(),l.ms=Math.round(performance.now()-d),r(l))},f()})}function gy(e,t){let n=null;e.userData.castIndex=t,e.onBeforeShadow=()=>{n=e.geometry.index,e.geometry.setIndex(t)},e.onAfterShadow=()=>{n&&e.geometry.setIndex(n),n=null}}function wa({at:e=80,back:t=65}){let n=[],o=new j,r=new j;function a(c){c.geometry.boundingSphere||c.geometry.computeBoundingSphere(),n.push(c)}let s=!1;function l(c){s=!1;for(let m of n){let h=m.userData.lod;if(!h||!h.far)continue;o.copy(m.geometry.boundingSphere.center).applyMatrix4(m.matrixWorld),m.getWorldScale(r);let g=o.distanceTo(c.position)-m.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z);h.on==="near"&&g>e?(m.geometry.setIndex(h.far),h.on="far",s=!0):h.on==="far"&&g<t&&(m.geometry.setIndex(h.near),h.on="near",s=!0)}}function d(c){return l(c),s}function u(){for(let c of n){let m=c.userData.lod;m&&m.far&&m.on==="near"&&c.geometry.setIndex(m.far)}}function f(){for(let c of n){let m=c.userData.lod;if(m&&m.far&&m.on==="near"){let h=m.drawn||m.near;c.geometry.index!==h&&c.geometry.setIndex(h)}}}function A(c,m,h=1/3){for(let g of n){let p=g.userData.lod;if(!p.fine)continue;o.copy(g.geometry.boundingSphere.center).applyMatrix4(g.matrixWorld),g.getWorldScale(r);let w=o.distanceTo(c.position)-g.geometry.boundingSphere.radius*Math.max(r.x,r.y,r.z),B=p.on==="far"?p.far:p.near;for(let{error:v,index:E}of p.fine)E.count<B.count&&w>(p.drawn===E?.9:1)*v*m/h&&(B=E);p.drawn=B,g.geometry.index!==B&&g.geometry.setIndex(B)}}return{add:a,update:d,meshes:n,mirror:u,main:f,eye:A}}var wr=typeof WebAssembly=="object"&&Zl.supported,Qa=wr?Zl:Oo;wr||console.warn("WebAssembly is unavailable here: the world decodes in plain JS (slower)");var Un="v740",bn="v399",U2,vy=new Promise(e=>{U2=e}),ht=new URLSearchParams(location.search).has("dev");ht&&document.body.classList.add("dev");var q2=Promise.resolve(Lh).then(nu),Xe=new URLSearchParams(location.search),Pr=matchMedia("(hover: none) and (pointer: coarse)").matches,ft={lodOff:!1,lodRangeOff:!1,mirrorKeep:void 0,kuwLoop:!1,shadow:0,noMirror:!1,mirrorEveryFrame:!1,shadowEveryFrame:void 0,shadowHold:!1,mirrorHold:void 0,mirrorHoldMode:"direction",shadowCache:!0,treePrune:pl.includes(Xe.get("treeprune"))?Xe.get("treeprune"):Jp};window.KNOBS=ft;ft.slim=i1;var Ve=(()=>{try{return new GA({powerPreference:Pr?"high-performance":"default",antialias:Xe.has("aa"),preserveDrawingBuffer:Xe.has("capture")})}catch(e){throw mr("This browser could not start WebGL 2 for the island."),e}})(),{WORLD_URL:V2,GLB_URL:K2,GLB_ABS:Pf,GLB_BYTES:T2,MEADOW_URL:xy,MEADOW_ABS:Y2,MEADOW_SOURCE:Xf,MEADOW_REST_URL:yy,MEADOW_REST_ABS:j2}=C1(Xe,ht,Pr&&wr);window.WORLD_URL=V2;Pr&&xf(Ve,4);n1(Ve,{size:Pr?512:1024});var Fl=u2({onReport:Ph,onEnd:()=>{In.readyAt||(In.readyAt=performance.now()),setTimeout(()=>document.body.classList.add("ready"),qc?1800:300)}}),wy=performance.now(),J2=(async()=>{let e=qc?await Gh(Pf,Un,T2):null;return nc({url:K2,abs:Pf,blob:e,size:T2,cache:!V2&&!ht&&!e?"background":!1},(t,n)=>io({type:"progress",loaded:t,total:n}))})().catch(e=>(console.error("island_world.glb failed to load",e),mr("The island could not load."),null));Pm(Ve);Ve.shadowMap.enabled=!0;Ve.shadowMap.type=dA;var xr=!Pr&&!Xe.get("tier")&&!Xe.has("capture")?await b2({glContext:Ve.getContext(),benchmarksURL:"./gpu-benchmarks"}).catch(()=>null):null,$f=!!(xr&&xr.type==="BENCHMARK"&&xr.tier<=1),Ey=$f||!wr;wr||console.info("no WebAssembly (the JavaScript optimizer is blocked here): the light tier");xr&&console.info(`gpu: ${xr.gpu||"?"} rank ${xr.tier} (${xr.type})${xr.fps?" (~"+xr.fps+" fps in the table)":""}${$f?" - the light tier":""}`);var X2=!1,Sn=Tp({renderer:Ve,q:Xe,touchFirst:Pr,dev:ht,knobs:ft,mirrorTarget:()=>qn&&qn.getRenderTarget(),onDprChange:()=>{X2&&ln.resize()},light:Ey,hooks:{samples:e=>{let t=ln.samples;return ln.setSamples(e),t},kuwHalf:e=>{let t=ln.kuwaharaHalf;return ln.setKuwaharaHalf(e),t},bladeNear:e=>{let t=_l.value;return _l.value=e,t0({near:e,far:sA.value,from:Di.value.x,to:Di.value.y,feet:iA.value}),t}}}),Oe=Sn.memory,In=Sn.TIER;Oe&&xf(Ve,4);window.TIER=In;window.applyDpr=Sn.applyDpr;Object.assign(Ve.domElement.style,{display:"block",width:"100%",height:"100%",objectFit:"cover"});Ve.setDrawingBufferSize(innerWidth,innerHeight,Sn.fitDpr(Sn.dpr));addEventListener("resize",Sn.requestResize);Ve.toneMapping=wA;Ve.outputColorSpace=Bo;document.getElementById("app").appendChild(Ve.domElement);var Ye=new Pa;Xe.has("noorder")||Sm(Ke,Ve,Ye);var Gf=null,Fo=bm(),$2=e=>{let t=window.HOUSE_WALK;return t?.ajar?t.windows?.glass(e)||null:ki?.from(e.position)?ki:null},by=dm(Ye,fn,ft,$2,()=>Uf,Fo,e=>ft.storeys!==!1&&window.HOUSE_WALK?.ajar&&window.HOUSE_WALK.storeys?.from(e)||null,e=>Gf?.from(e.position)?Gf:null);Ye.background=new ct("#8b95ab");Ye.fog=new OA("#98a0b2",900,3400);var Z2={value:null},Hl={value:new j(.84,.242,.485).normalize()},Zf={value:1},ka=await(window.GRIDS_FETCH||fetch("./world-grids.bin?v="+Un)).then(async e=>{if(!e.ok)throw new Error("world-grids.bin "+e.status);let t=await e.arrayBuffer(),o=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,o)).replace(/\0+$/,"")),a=(d,u)=>{let f=new Int16Array(t,u,d.count),A=new Float32Array(d.count);for(let c=0;c<d.count;c++)A[c]=f[c]/r.scale;return{N:d.N,x0:d.x0,z0:d.z0,cw:d.cw,ch:d.ch,h:A}},s=4+o,l=s+r.island.count*2;return{island:a(r.island,s),ground:a(r.ground,l),profile:r.profile}}).catch(e=>{throw mr("The island could not load."),e});Gf=Qm(ka.island);var Ma={...ka.profile,originalGround:ka.ground},Eo=Kd?Xd(ka.island,.02,{trunk:pa.trunk_base_world}):null,eg=Ma.offsets[we.nodes.house],je={state:"idle",pending:!1,door:null,load:()=>{}},eo={value:1};for(let e of Object.values(Uc.views))for(let t of["eye","target"])e[t][1]+=eg;var Ra=[],Nl={value:new Xn().load("./interior-warm.webp?v="+bn)};Oe&&(Nl.value.userData.halved=!0);Ra.push(Nl.value);Nl.value.colorSpace=Bo;var Li=Xe.has("capture")||matchMedia("(prefers-reduced-motion: reduce)").matches,By=!Oe&&(!Li||ht||Xe.has("capture")),yr=cu({scene:Ye,build:bn,phone:Oe&&!(ht&&Xe.get("phonesky")==="0"),visibleSun:Hl,visibleSunOn:Zf,billow:By,still:Li,halve:e=>{Oe?oc(e,1024):ht&&Xe.get("sky")==="half"&&oc(e,1024)}});Ra.push(yr.panoTex);yr.billowTex&&Ra.push(yr.billowTex);Z2.value=yr.panoTex;window.SKY=yr;var tg=i2({canvas:Ve.domElement}),{camera:Ne,controls:eA,heroFov:og,HORIZON:Iy,applyHorizon:ng,LOOKAT:tA,setCamMode:rg,restoreHero:oA,restoreDefault:ag}=tg,nA=e=>(...t)=>(Ta.release(),e(...t));window.LOOKAT=nA(tA);window.restoreHero=nA(oA);window.restoreDefault=nA(ag);var{COLLIDE:Mo,groundY:lo,registerBox:D2,registerLine:Cy,buildGroundGrid:Sy,collideCamera:sg}=Qp({camera:Ne,grid:ka.island}),Dl=Om({groundY:lo});window.COLLIDE=Mo;window.groundY=lo;var Cn=kp({camera:Ne,controls:eA,groundY:lo,locked:()=>je.pending,canvas:Ve.domElement,hud:document.getElementById("hud"),stickEl:document.getElementById("stick"),turnEl:document.getElementById("turn"),collideCamera:e=>{Ta.holds()||sg(e)},fov0:og(innerWidth/innerHeight),touchFirst:Pr,onHeroKey:()=>{Ta.release(),oA()}});tg.bindFly(Cn);var{FLY:Mn,MOVE:Of,fly:ig,walk:cg}=Cn;await new Promise(e=>setTimeout(e,0));var Qs=qu({scene:Ye,camera:Ne,groundY:lo,still:Li,lightTier:Oe,wind:()=>to.gust.value});window.LIFE=Qs;await new Promise(e=>setTimeout(e,0));var zl=ju({scene:Ye,camera:Ne,groundY:lo,obstacles:Mo,still:Li,visitsAllowed:()=>!window.HOUSE_WALK?.walking&&!fo?.busy&&Fl.state==="done"});window.SONGBIRD=zl;window.MOVE=Of;var Ta=m2({camera:Ne,canvas:Ve.domElement,FLY:Mn,groundY:lo,trunk:()=>Mo.trunk,moving:()=>Cn.KEYS.w||Cn.KEYS.a||Cn.KEYS.s||Cn.KEYS.d||!!(Of.f||Of.r),enabled:()=>Fl.state==="done"&&Mn.on&&!je.pending,onChange:e=>document.body.classList.toggle("seated",e)});ht&&(window.OPENING=Fl,window.SEAT=Ta);var ba=[],Qi=[],$o=[],Wf,Uf=[],ki=null,wl=null,Ba=wa({at:38,back:32}),Ml=wa({at:54,back:51}),qf=wa(Oe?{at:45,back:40}:{at:90,back:80}),Wn=Oe&&wr&&!Xe.has("fulldetail")?[]:null,Ci=Oe&&wr&&!Xe.has("fulldetail"),Ia=!Oe&&wr&&!(ht&&Xe.get("mirrorlod")==="0")?[]:null,My=[.003,.01],Vf=Ia?wa({at:1/0,back:-1/0}):null,rA=Oe&&!Xe.has("fullmeadow"),wn=[],qn=null,Ti=null,lg=Ec(2.45,Ma),{WIND:to,Wind:_s,Grass:bo,Cloth:It}=A2({islandTop:lg,clothWorkerUrl:new URL("./cloth-worker.js?v="+Un,import.meta.url).href,syncCloth:Xe.has("syncCloth"),field:Oe?[96,48]:[160,80]}),aA=Vu({scene:Ye,camera:Ne,wind:to,still:Li});Oe&&wn.push(aA.mesh);window.SMOKE=aA;var fg=jp({wind:()=>_s,collide:Mo,treeDrop:Ma.offsets[we.nodes.tree],names:we.substrings,build:bn});await fg.ready();var{Tree:zt,TREE_VOLUME:El,CROWN:Ca,LEAF_CUTOUT:Df,LEAF_SHAPE_DECL:zf,BARK_DECL:Ry,BARK_SHAPE:Qy,BARK_GIRTH:ky,LEAF_SHAPE:z2,bleedLeafAtlas:_2,judgeTwigs:Ty}=fg,Dy=fetch("./tree-prune.bin?v="+bn).then(e=>e.ok?e.arrayBuffer():null).then(e=>e?Xp(e):null).catch(e=>(console.warn("tree-prune.bin did not load; the crown keeps its pasted shoots",e),null)),L2={value:new ct(.269,.1863,.1262)},zs=null,En=Lm(Oe?{keep:.4,mirrorKeep:.3,scale:Math.sqrt(.76/.4),mirrorScale:Math.sqrt(.76/.4),far:{keep:.3,from:30,to:90}}:{keep:1,mirrorKeep:.76,scale:1.1,mirrorScale:1.1}),sA={value:Oe?.06:.25},Di={value:new ke(Oe?6:5,Oe?60:38)},_l={value:Oe?.24:1},Ag={value:Oe?2.04:1e3},iA={value:Oe?.3:0};t0({near:_l.value,far:sA.value,from:Di.value.x,to:Di.value.y,feet:iA.value});var Rl=Oe?Fm({near:.6,far:.3,from:40,to:90}):null,vr=Oe?wa({at:80,back:65}):null,Ql=Oe?wa({at:1/0,back:-1/0}):null,Si=null;window.CROWN=Ca;var Nr={level:{value:.02}};tm(q2,Nr.level);var bl=new dt,Ht=Hl,Ct={map:{value:null},matrix:{value:new et},size:{value:new ke(2048,2048)},on:{value:0},lite:{value:Oe&&!Xe.has("fulldetail")&&!(ht&&Xe.get("shlite")==="0")?1:0}},ug={value:0},Ll={value:1},cA={value:Oe?.35:.25},zi={c:{value:new j},h:{value:new j(1,1,1)}},lA=Eu(Ve,zi,{pairs:Oe?7:10,reach:Oe?4.2:5.4,points:Oe,sync:Xe.has("capture")});Xe.get("sward")==="0"&&(Nt.on=!1);var ks=null;ht&&(window.SWARD_AT=lA);var Bn={c:{value:new vt(0,0,1,0)},half:{value:new ke(0,0)},hc:{value:new vt(0,0,1,0)},hh:{value:new ke(0,0)}};function zy(e,t){let n=[.6436,-.7654],o=[-.7654,-.6436],r=e.x+1.75,a=e.z+4.387,s=r*n[0]+a*n[1],l=r*o[0]+a*o[1],d=t.max.y-t.min.y,u=Math.min(1,Math.max(0,(e.y-t.min.y)/d)),f=(v,E,b)=>{let x=Math.min(1,Math.max(0,(b-v)/(E-v)));return x*x*(3-2*x)},A=s/6.87,c=l/4.63,m=v=>Math.min(1.2,Math.max(-1.2,v)),h=-.16*(1-A*A)*f(.45,1,u)+.045*Math.sin(A*5.1+1.3)*f(.4,.62,u),g=.055*u*(.6+.4*Math.sin(A*2.3+.7))*m(c),p=.04*u*(.6+.4*Math.sin(c*2.9+2.1))*m(A),w=o[0]*g+n[0]*p+.018*Math.sin(e.y*1.7+s*.9)*u,B=o[1]*g+n[1]*p+.018*Math.sin(e.y*1.3+l*1.1)*u;return new j(w,h,B)}var _y={value:_r.points.slice(0,-1).map((e,t)=>new vt(...e,..._r.points[t+1]))},Ly=`
  varying vec2 vEntryRest;
  varying float vBladeH;

  uniform mat4 uShMatrix;
  varying vec4 vShCoord;
  ${ii}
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
`,Fy=`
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
  #endif`,Hy="diffuseColor.rgb *= 1. + vGust * vec3(.62, .52, .30) * (.30 + .70 * smoothstep(.10, .80, vBladeH));";function Ea(e,t,n=!1,o=[1,1,1],r=!1,a=!1,s=!1,l=null){let[d,u,f]=o.map(A=>A.toFixed(4));t==="tree"&&l&&(e.defines=Object.assign(e.defines||{},{[l.__define]:""})),e.onBeforeCompile=A=>{if((t==="blade"||t==="tree")&&(A.uniforms.uGardenBrush=mo()),A.uniforms.uWt=to.t,t==="blade"&&(A.uniforms.uWindMean=to.spd,A.uniforms.uGustDir=to.gust,A.vertexShader=`uniform float uWindMean; uniform vec3 uGustDir;
`+A.vertexShader),t==="tree"&&l)for(let[c,m]of Object.entries(l))c!=="__define"&&(A.uniforms[c]=m);A.uniforms.uMirror=ug,A.uniforms.uLod=Ll,A.uniforms.uLodFar=sA,A.uniforms.uLodNear=_l,A.uniforms.uLodFeet=iA,A.uniforms.uLodRamp=Di,A.uniforms.uWidenMax=Ag,A.uniforms.uMirrorKeep=cA,A.uniforms.uMirrorScale=c1,A.uniforms.uStepC=Bn.c,A.uniforms.uStepHalf=Bn.half,A.uniforms.uHouseC=Bn.hc,A.uniforms.uHouseHalf=Bn.hh,Eo&&(t==="blade"||t==="petal")&&(Object.assign(A.uniforms,Eo.uniforms),A.vertexShader=zr+lr+A.vertexShader,A.fragmentShader=zr+lr+A.fragmentShader),t==="tree"&&(A.vertexShader=A.vertexShader.replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 1")),t==="tree"&&n&&(A.vertexShader=wd+A.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 objectNormal=leafMotion()*objectNormal;`)),t==="tree"&&(A.vertexShader=Ju+A.vertexShader.replace("#include <defaultnormal_vertex>",`objectNormal=trunkRotation(treeAnchor(${n?"_leaf_pivot":"position"}).y)*branchRotation(_bmeta,.55)*branchRotation(_smeta,.85)*objectNormal;
#include <defaultnormal_vertex>`)),t==="blade"&&n&&(A.vertexShader=`#define HAS_HEIGHT
attribute float _height;
`+A.vertexShader),t==="petal"&&n&&(A.vertexShader=`#define HAS_FLOWER_FLEX
attribute float _flower_flex;
`+A.vertexShader),t==="petal"&&a&&(A.fragmentShader=`varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+A.fragmentShader.replace("#include <map_fragment>",""),A.vertexShader=`attribute float flowerForm, flowerWind, flowerTone; varying float vFlowerForm, vFlowerTone; varying vec2 vFlowerUV;
`+A.vertexShader,A.vertexShader=`#define HAS_FLOWER_ROOT
attribute vec3 _flower_root;
`+A.vertexShader),t==="blade"&&r&&(A.vertexShader=`#define HAS_PHASE
#ifndef SWARD
attribute float _phase;
#endif
`+A.vertexShader),t==="blade"&&a&&s?(A.vertexShader=`#define HAS_ROOT
#define ROOT_REL
#ifndef SWARD
attribute vec4 _root3q;
uniform vec3 uRootC, uRootH;
#endif
#define _root3 (uRootC + uRootH * _root3q.xyz)
#define _root (_root3.xz)
`+A.vertexShader,A.uniforms.uRootC=zi.c,A.uniforms.uRootH=zi.h,A.vertexShader=A.vertexShader.replace("attribute float _height;",`#ifndef SWARD
attribute vec4 _height4;
#endif
#define _height (_height4.x)`).replace("#include <color_vertex>",`#ifdef SWARD
 swardPoint();
 vColor = swTint;
#else
#include <color_vertex>
#endif`),A.vertexShader=`#define SWARD_SCALE vec3(${d}, ${u}, ${f})
`+yu+A.vertexShader,A.uniforms.uSward=Nt.uniform):t==="blade"&&a&&(A.vertexShader=`#define HAS_ROOT
attribute vec2 _root;
`+A.vertexShader),A.uniforms.uGrassLean=bo.uLean,A.uniforms.uGrassFlut=bo.uFlut,A.uniforms.uGrassTex=bo.uTex,A.uniforms.uGrassMin=bo.uMin,A.uniforms.uGrassSize=bo.uSize,A.uniforms.uTrunk=zt.uTrunk,A.uniforms.uBranch=zt.uBranch,A.uniforms.uTreeBase=zt.uBase,A.uniforms.uTreeH=zt.uHeight,A.uniforms.uFlutter=zt.uFlutter,A.uniforms.uTreeC=zt.uCentre,A.uniforms.uTreeW=zt.uWidth,A.uniforms.uLeafScale=En.uniforms.uLeafScale,A.uniforms.uShMatrix=Ct.matrix,A.uniforms.uShMap=Ct.map,A.uniforms.uShSize=Ct.size,A.uniforms.uShOn=Ct.on,A.uniforms.uShLite=Ct.lite,(t==="blade"||t==="petal")&&(Object.assign(A.uniforms,Dl.uniforms),A.vertexShader=`#define HAS_PART
`+nl()+A.vertexShader),t==="blade"&&(A.uniforms.uBladeSun=Ht,A.vertexShader=`#ifndef BLADE_FAR
#define BLADE_NEAR
#endif
`+F2+ci+A.vertexShader,A.fragmentShader=F2+`uniform vec3 uBladeSun;
#ifdef SHADE_AT_POINTS
varying float vShade;
#endif
`+A.fragmentShader),t!=="tree"&&(A.uniforms.uRearEntry=_y,A.uniforms.uRearEntryBounds={value:new vt(Math.min(..._r.points.map(c=>c[0]))-.6,Math.min(..._r.points.map(c=>c[1]))-.6,Math.max(..._r.points.map(c=>c[0]))+.6,Math.max(..._r.points.map(c=>c[1]))+.6)},A.vertexShader=`uniform vec4 uRearEntry[8];
`+A.vertexShader,A.fragmentShader=`uniform vec4 uRearEntry[8]; uniform vec4 uRearEntryBounds; varying vec2 vEntryRest; varying float vBladeH;
`+A.fragmentShader.replace("#include <alphatest_fragment>",`


        if(all(greaterThan(vEntryRest,uRearEntryBounds.xy)) && all(lessThan(vEntryRest,uRearEntryBounds.zw))) {
        float entryDistance=1000.0;
        for(int i=0;i<8;i++) {
          vec2 a=uRearEntry[i].xy,b=uRearEntry[i].zw,v=b-a;
          float t=clamp(dot(vEntryRest-a,v)/max(dot(v,v),.00001),0.0,1.0);
          entryDistance=min(entryDistance,length(vEntryRest-(a+t*v)));
        }
        ${t==="petal"?"if(entryDistance<.46) discard;":""}
        }
        ${t==="petal"&&Eo?`
        #ifdef LOOK_GROUND
        vec2 rootDelta=vEntryRest-uTreeFoot;
        if(dot(rootDelta,rootDelta)<2.62) discard;
        if(groundMask(vEntryRest).r>.004 && footTraffic(vEntryRest).g>.128) discard;
        #endif
        #ifdef LOOK_LAWN


        if(fract(sin(dot(floor(vEntryRest*8.),vec2(12.99,78.23)))*43758.55) < .64*smoothstep(45.,110.,length(cameraPosition.xz-vEntryRest))) discard;
        #endif
        `:""}
        ${t==="petal"?`${Q1}



        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.40,.23),.68*smoothstep(42.,110.,length(cameraPosition.xz-vEntryRest)));`:""}
        #include <alphatest_fragment>`),A.fragmentShader=wo+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
         ${Fy}
         ${Hy}
         `:""} {
#ifdef SHADE_AT_POINTS
 float msh = vShade;
#else
 float msh = meadowShadow();
#endif
 diffuseColor.rgb *= sceneTurfLight(msh) * sceneTurfTint(msh); }`)),A.vertexShader=Ly+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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

        vBladeAlong=length(transformed*vec3(${d}, ${u}, ${f}))*(1.+.78*(1.-hem));
        #endif
        #ifdef LOOK_GROUND
        transformed.y += footSink / ${u};
        #endif
        transformed += _root3 / vec3(${d}, ${u}, ${f});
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
                   transformed+=right*(sign(uv.x-.5)*halfWidth)/vec3(${d},${u},${f});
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
                 vec2 dsp = dspW / vec2(${d}, ${f});`:`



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
                   keep = mix(1.0, mix(uLodFeet, keep, smoothstep(${e0[0].toFixed(1)}, ${e0[1].toFixed(1)}, lodDist)), uLod);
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
                 transformed.z += fromRoot.y / ${f};
                 #ifdef ROOT_REL
                 ${wu}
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
                 vec2 dsp = dspW / vec2(${d}, ${f});`}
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
      }`)},(t==="blade"||t==="petal"&&a)&&(e.alphaToCoverage=!0),e.needsUpdate=!0}function Ny(e,t,n){let o=e.geometry,r=o.attributes._height,a=o.attributes.position;if(r&&!o.userData.bladeRestBaked){let l=e.matrixWorld.elements,d=a.count,u=[];for(let g=0;g<8;g++){let p=t[g],w=t[g+1];u.push(p&&w?[p[0],p[1],w[0],w[1]]:[0,0,0,0])}let f=(g,p,w)=>{let B=Math.min(Math.max((w-g)/(p-g),0),1);return B*B*(3-2*B)},A=1/n.y,c=performance.now(),m=a.array,h=r.array;for(let g=0;g<d;g++){let p=m[g*3],w=m[g*3+1],B=m[g*3+2],v=l[0]*p+l[4]*w+l[8]*B+l[12],E=l[2]*p+l[6]*w+l[10]*B+l[14],b=Math.min(Math.max(h[g],0),1),x=1e3;for(let[Q,k,D,F]of u){let z=D-Q,_=F-k,H=Math.min(Math.max(((v-Q)*z+(E-k)*_)/Math.max(z*z+_*_,1e-5),0),1),G=v-(Q+H*z),N=E-(k+H*_);x=Math.min(x,Math.hypot(G,N))}let i=1-f(.3,1.05,x),y=b*.72*.78*i;b*=1-.78*i;let I=v+1.75014,C=E+4.38657,S=I*.6436-C*.7654,T=-I*.7654-C*.6436,R=Math.max(Math.abs(S)-6.45,0),L=Math.max(Math.abs(T)-4.26,0),M=1-f(.25,2.4,Math.hypot(R,L));y+=b*.72*.43*M,b*=1-.43*M,m[g*3+1]=w-y*A,h[g]=b}a.needsUpdate=!0,r.needsUpdate=!0,o.userData.bladeRestBaked=!0,console.info(`blades: rest-pose corridor + foundation baked into ${d} verts in ${(performance.now()-c).toFixed(0)} ms`)}for(let l of["normal","uv","_flower_flex"])o.attributes[l]&&o.deleteAttribute(l);let s=o.attributes.color;if(s&&s.array instanceof Float32Array){let l=new Uint8Array(s.count*s.itemSize);for(let d=0;d<l.length;d++)l[d]=Math.round(Math.min(Math.max(s.array[d],0),1)*255);o.setAttribute("color",new Fe(l,s.itemSize,!0))}}function Py(e){let t=e.geometry.userData.bladeChunks,n=e.geometry.index;if(!t||t.length<2||!n)return[e];let o=e.geometry,r=o.attributes.position,a=n.array,s=new j,l=t.map(u=>{let f=new ot;for(let[c,m]of Object.entries(o.attributes))f.setAttribute(c,m);f.setIndex(new Fe(a.subarray(u.start,u.start+u.count),1));let A=new dt;if(o.userData.meadowRepack&&u.min&&u.max)A.min.set(...u.min).divide(e.scale),A.max.set(...u.max).divide(e.scale);else for(let c=u.start;c<u.start+u.count;c++)A.expandByPoint(s.fromBufferAttribute(r,a[c]));return f.boundingBox=A,f.boundingSphere=A.getBoundingSphere(new Vt),f.userData=o.userData,f});e.geometry=l[0],o.setIndex(null);for(let u of Object.keys(o.attributes))o.deleteAttribute(u);let d=[e];for(let u=1;u<l.length;u++){let f=new Be(l[u],e.material);f.name=e.name+"_c"+u,f.userData=e.userData,f.castShadow=e.castShadow,f.receiveShadow=e.receiveShadow,e.parent.add(f),f.position.copy(e.position),f.quaternion.copy(e.quaternion),f.scale.copy(e.scale),ba.push(f),d.push(f)}return console.info(`blades: split into ${l.length} frustum-culled chunks`),d}async function H2(e){let t=performance.now(),n=await Hh(e,Xo);return ht&&(Je.bake=Je.bake||[]).push([e.name,Math.round(performance.now()-t)]),n}var _i=Math.min(2,Math.max(1,Math.floor((navigator.hardwareConcurrency||4)/4)));Qa.useWorkers?.(_i);var Kf=1,Gy=()=>{Kf++===0&&Qa.useWorkers?.(_i);let e=!0;return()=>{e&&--Kf===0&&Qa.useWorkers?.(0),e=!1}},dg=new MessageChannel,hg=[];dg.port1.onmessage=()=>hg.shift()();var yn=()=>new Promise(e=>{hg.push(e),dg.port2.postMessage(0)}),Yf=0,Xo=async e=>{performance.now()-Yf<4||(e&&io(e),await yn(),Yf=performance.now())},Je={t0:wy};if(ht){let e=(t,n,o)=>{let r=t[n];r&&(t[n]=function(...a){let s=performance.now();Je[o+"First"]||(Je[o+"First"]=s),Je[o+"N"]=(Je[o+"N"]||0)+1;let l=r.apply(this,a);return l&&l.then?l.then(d=>(Je[o+"Last"]=performance.now(),d)):l})};e(Qa,"decodeGltfBufferAsync","meshopt"),e(window,"createImageBitmap","bitmap")}var Ts=new Xi().setMeshoptDecoder(Qa),Sa=/island_world_phone/.test(K2)?new xa().setWorkerLimit(_i).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ve):null;Sa&&(Ts.setKTX2Loader(Sa),Sa.init());var Yt=Xe.get("fish")!=="0"?yd({scene:Ye,time:to.t,light:e=>vn(e,Ht,Ct,eo)}):null;Yt&&$o.push(Yt.group);var jf=[],_f=[],fo=null,kl=await J2;J2=null;io({type:"stage",stage:"decoding"});Je.fetched=performance.now();var Oy=ht&&Xe.has("meadowrest")&&!Xf&&!rA,mg=()=>Promise.all([nc({url:xy,abs:Y2,cache:"background"},()=>{}),Oy?nc({url:yy,abs:j2,cache:"background"},()=>{}):null]);async function N2([e,t],n){Je.meadowFetched=performance.now();let o={rest:t,twins:t?0:rA?cf:65536,workerUrl:new URL("./meadow-worker.js?v="+Un,import.meta.url).href,workers:n},r=Xf?Ts:new Xi().register(a=>o.plugin=new Al(a,o));try{let a=await r.parseAsync(e,"./");return o.plugin&&(Je.meadowDecode=Math.round(o.plugin.ms)),Je.meadowParsed=performance.now(),a}finally{o.rest=null}}var Bl,Ds=kl&&mg();Ds&&Ds.catch(()=>{});kl&&Ts.parse(kl,"./",async e=>{kl=null,Je.parsed=performance.now(),!Xf&&typeof Worker<"u"&&navigator.hardwareConcurrency>=4&&(navigator.deviceMemory||4)>=4&&!Xe.has("interior")&&!navigator.connection?.saveData&&(Bl=Ds.then(i=>N2(i,1)),Bl.catch(()=>{}),Ds=null),await vy,io({type:"stage",stage:"building",frac:0}),await yn();let t=e.scene;e=null,Xu(t,Ke,Ma);let n=t.getObjectByName(we.nodes.house);n?.updateWorldMatrix(!0,!1);let o=n?.matrixWorld.clone().invert().elements,r={},a=new Map;{let i=[];t.traverse(y=>{y.isMesh&&y.userData.lodOf!==void 0&&i.push(y)});for(let y of i){let I=a.get(y.userData.lodOf)||{};I[y.userData.lodLevel]=y.geometry.index,a.set(y.userData.lodOf,I),y.removeFromParent()}i.length&&console.info(`phone levels: ${a.size} meshes baked in the file - no simplifier`)}let s=i=>{let y=i;for(;y.parent;)y=y.parent;return y},l=async i=>{if(!i.isMesh)return;let y=i.geometry.userData&&i.geometry.userData.quant;if(y&&!i.geometry.userData.dequantized){i.geometry.userData.dequantized=!0;let U=performance.now();for(let[V,oe]of Object.entries(y)){let te=performance.now(),ae=V==="POSITION"?"position":V==="TEXCOORD_0"?"uv":V.startsWith("TEXCOORD_")?"uv"+V.slice(9):V.toLowerCase(),$=i.geometry.attributes[ae];if(!$)continue;let ee=$.isInterleavedBufferAttribute?$.data.array:$.array;if(!(ee instanceof Int16Array))continue;if(Pp.has(V)){i.geometry.setAttribute(ae+"q",$),i.geometry.deleteAttribute(ae),(i.geometry.userData.quantGpu=i.geometry.userData.quantGpu||{})[ae]={c:oe.c.slice(),h:oe.h.slice()};continue}let Z=$.itemSize,he=$.count,fe=new Float32Array(he*Z),Ae=$.isInterleavedBufferAttribute?$.data.stride:Z,ve=$.isInterleavedBufferAttribute?$.offset:0,me=oe.c,Ce=oe.h.map(De=>De/32767);for(let De=0;De<he;De+=16384){De&&await Xo();let Se=Math.min(he,De+16384);for(let se=De,ge=ve+De*Ae;se<Se;se++,ge+=Ae)for(let re=0;re<Z;re++){let ce=ee[ge+re];fe[se*Z+re]=me[re]+Ce[re]*(ce<-32767?-32767:ce)}}i.geometry.setAttribute(ae,new Fe(fe,Z)),ht&&(Je.dequantDetail=Je.dequantDetail||[]).push([i.name,V,+(performance.now()-te).toFixed(1),$.isInterleavedBufferAttribute?"IL":"BA"])}let q=i.material?.name;if(q===we.materials.houseRoofBoards&&Rd(i.geometry.attributes.position),q===we.materials.houseRoofBoards&&(Sh(i.geometry),Ch(i.geometry)),(q===we.materials.houseRoofBoards||q===we.materials.houseRoofEdgeTrim||q?.startsWith(we.prefixes.housePlaster))&&Ih(i.geometry.attributes.position),q?.startsWith(we.prefixes.housePlaster)){let V=_h(i.geometry);ht&&V&&(Je.posts=V),zh(i.geometry,Fe)}let W=performance.now();i.geometry.boundingBox=null,i.geometry.boundingSphere=null,i.geometry.attributes._tree_id||i.geometry.computeBoundingSphere(),ht&&(Je.dequant=Je.dequant||[]).push([i.name,Math.round(performance.now()-U),"sphere",Math.round(performance.now()-W)])}if(i.geometry.attributes._tree_id&&await Gp(i.geometry,s(i),Xo),i.name.startsWith(we.prefixes.treeTable)){i.visible=!1;return}if(i.name.includes(we.substrings.clothes)){let U=i.geometry.attributes.normal;if(U&&!(U.array instanceof Float32Array)){let q=new Float32Array(U.count*3);for(let W=0;W<U.count;W++)for(let V=0;V<3;V++)q[W*3+V]=U.getComponent(W,V);i.geometry.setAttribute("normal",new Fe(q,3))}}if(i.name.includes(we.substrings.bench)){i.position.set(26.8,i.position.y,-2.3),i.updateWorldMatrix(!0,!1),i.geometry.dispose();let U=i.matrixWorld.elements,q=i.scale;i.geometry=Bd(q,Oe,(W,V)=>lo(U[0]*W/q.x+U[8]*V/q.z+U[12],U[2]*W/q.x+U[10]*V/q.z+U[14])-U[13])}i.name.includes(we.substrings.clothes)&&lm(i,lo),i.material?.name===we.materials.pier&&(i.geometry.dispose(),i.geometry=im(Oe)),i.material?.name===we.materials.boat&&(i.geometry.dispose(),i.geometry=Zh(Oe));let I=i.material,C=I&&(I.emissiveMap||I.map)||null;C&&(C.colorSpace=Bo,i.userData.uniformPlaster=!!I?.name?.startsWith(we.prefixes.housePlaster),I?.name?.startsWith(we.prefixes.housePart)&&(C.anisotropy=Math.min(8,Ve.capabilities.getMaxAnisotropy()))),ao.has("warp")&&I?.name?.startsWith(we.prefixes.housePart)&&(i.userData.houseWarp=!0,i.updateWorldMatrix(!0,!1),i.geometry.boundingBox||i.geometry.computeBoundingBox(),bl.union(i.geometry.boundingBox.clone().applyMatrix4(i.matrixWorld))),i.geometry.attributes.color_1&&(i.geometry.setAttribute("color",i.geometry.attributes.color_1),i.geometry.deleteAttribute("color_1"));let S=!!i.geometry.attributes.color,T=!!I?.name?.includes(we.substrings.bark),R=!!I?.name?.includes(we.substrings.leaf),L=!!I?.name?.endsWith(we.substrings.oil)&&(T||R);L&&R&&!ao.has("tree")&&(C=$u());let M=R,Q=!M&&I&&I.name&&I.name.includes(we.substrings.petal);if(i.name===we.nodes.water){Ti=Np({renderer:Ve,camera:Ne,scene:Ye,memoryTier:Oe,time:to.t,shadow:Ct,boatWaterline:q2,sun:Ht,dev:ht&&Xe.get("wdev")?Xe.get("wdev").split(","):[],ground:Eo,mirror:{MIRROR:ug,MIRROR_KEEP:cA,LOD:Ll,knobs:ft,applyBladeLod:o0,skip:wn,leaf:En,holdFrame:()=>(Jf&1)===1,lods:vr||Vf}}),qn=Ti.mesh,Qs.setRipples(Ti.ripples),i.visible=!1,i.userData.replaced=!0;return}let k=new lt({map:C,vertexColors:M||T?S:S&&!C,side:nt,fog:!0});k.name=I?.name||"",I?.name===we.materials.pier&&cm(k,Nr.level),I?.name===we.materials.housePaintRetint&&k.color.setRGB(.86,.82,.76),I?.userData.tint&&k.color.setRGB(...I.userData.tint),I?.name===we.materials.houseRearDoor&&k.color.setRGB(4.5,2.9,1.9);let D=I?.name===we.materials.housePaintRetint||I?.name===we.materials.houseRearDoor;if((D||I?.name?.startsWith(we.prefixes.houseWindow)&&i.geometry.attributes.position.count===4)&&(i.geometry.boundingBox||i.geometry.computeBoundingBox(),_d(i.geometry.boundingBox,D)),I?.name===we.materials.houseRearDoor){let U=i.geometry.attributes.uv;for(let q=0;q<U.count;q++)U.setX(q,1-U.getX(q));U.needsUpdate=!0}if(D&&Gd(k,$n[I.name===we.materials.houseRearDoor?1:0]),(I?.name===we.materials.boat||I?.name===we.materials.rope)&&nm(k,i,I.name===we.materials.rope),!C&&!S&&I&&k.color.copy(I.emissive&&I.emissive.getHex()?I.emissive:I.color),(Q||M)&&(i.renderOrder=1),M&&(i.userData.treeCards=!0),T&&(i.userData.treeBark=!0),M&&(k.alphaTest=.5,k.transparent=!1,S||console.warn("tree cards: no COLOR_0 in the GLB - the per-card tint is missing (re-run scripts/export_web.sh)"),C||console.warn("tree cards: no atlas texture in the GLB")),I?.name?.startsWith(we.prefixes.houseWindow)){i.geometry.boundingBox||i.geometry.computeBoundingBox();let U=eu(i.geometry.boundingBox);i.geometry.attributes.position.count>4&&(k.polygonOffset=!0,k.polygonOffsetFactor=1,k.polygonOffsetUnits=0,i.renderOrder=.5),k.onBeforeCompile=q=>{q.uniforms.uWindowSky=Z2,q.uniforms.uSkyShift=yr.shift,q.uniforms.uSkyNear=yr.near,q.uniforms.uVisibleSun=Hl,q.uniforms.uVisibleSunOn=Zf;let W=Uc.materials[I.name]||{reflection:1,blur:1};q.uniforms.uGlazing={value:new ke(W.reflection,W.blur)},q.uniforms.uRoomPaint=Nl,q.uniforms.uDrape={value:U},q.uniforms.uRoomSettings={value:new ke(W.interior||0,W.roomVariation||0)},q.uniforms.uBlindOpening={value:W.blindOpening||0},q.uniforms.uFrontDaylight={value:W.frontDaylight||0},q.uniforms.uRoomSun=Ht,q.uniforms.uFrontGlazing={value:W.frontGlazing||0},q.uniforms.uSideCurtains={value:W.sideCurtains||0},q.uniforms.uGlazingLift={value:W.lift||0},q.vertexShader=`varying vec3 vGlassWorld; varying vec3 vGlassNormal; varying vec2 vGlassUv;
`+q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          vGlassWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          vGlassNormal = inverseTransformDirection(normalize(normalMatrix * normal), viewMatrix);
          vGlassUv = uv;`),q.fragmentShader=hc+u0+d0+ou+`float wcNoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); float a=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453), b=fract(sin(dot(i+vec2(1.,0.),vec2(12.9898,78.233)))*43758.5453), c=fract(sin(dot(i+vec2(0.,1.),vec2(12.9898,78.233)))*43758.5453), d=fract(sin(dot(i+vec2(1.,1.),vec2(12.9898,78.233)))*43758.5453); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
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
            ${tu}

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
          #include <opaque_fragment>`)},k.customProgramCacheKey=()=>"painted-window-glass-v368b"}i.userData.uniformPlaster&&bh(k,Ke,P0,Ht,Ct,wo,eo);let F=!!I?.name?.startsWith(we.prefixes.houseChimney),z=!!I?.name?.startsWith(we.prefixes.houseFlashing);(F||z)&&Wd(k,Ke,Ht,Ct,wo,eo,z);let _=i.name.includes(we.substrings.bench);_&&Cd(k,Ht,Ct,wo,eo);let H=!!I?.name?.startsWith(we.prefixes.houseGarden);if(H&&Qc(k,Ht,Ct,wo,eo,null,I.name===we.materials.doorStep),I?.name?.startsWith(we.materials.houseSillFlowers)&&(i.visible=!1,i.userData.replaced=!0),i.material=k,i.userData.basic=k,i.userData.oilTree=L,i.userData.keepPainted=H||_||F||z||i.userData.uniformPlaster||S&&!C||Q||!L&&(T||R),ba.push(i),th(i.name,I?.name)){if(i.castShadow=!(Oe&&(T||i.name.includes(we.substrings.clothes))),i.receiveShadow=!0,Oe&&(T||i.name.includes(we.substrings.clothes))&&wn.push(i),Oe&&T&&(i.userData.lightenRatio=.1,i.userData.lightenError=.06),Oe&&i.name.includes(we.substrings.clothes)&&(i.userData.lightenRatio=.3),i.name.includes(we.substrings.house)?(D2(i,Mo.pad,"house"),Ta.addOccluder(i)):i.name.includes(we.substrings.bench)&&D2(i,1.9),i.name.includes(we.substrings.bench)){let U=new j(1,0,0).transformDirection(i.matrixWorld),q=new j(0,0,1).transformDirection(i.matrixWorld),W=i.geometry.boundingBox.getCenter(new j).applyMatrix4(i.matrixWorld),V=i.geometry.attributes.position,oe=new j,te=-1e9;for(let $=0;$<V.count;$++)te=Math.max(te,oe.fromBufferAttribute(V,$).applyMatrix4(i.matrixWorld).y);let ae=new Map;for(let $=0;$<V.count;$++){if(oe.fromBufferAttribute(V,$).applyMatrix4(i.matrixWorld),oe.y<te-.12)continue;let ee=oe.clone().sub(W).dot(U),Z=Math.round(ee/.05),he=ae.get(Z);(!he||oe.y>he.y)&&ae.set(Z,{a:Z*.05,y:oe.y,f:oe.clone().sub(W).dot(q)})}zl.setPerch({c:W,along:U,front:q,bins:[...ae.values()].sort(($,ee)=>$.a-ee.a)})}else i.name.includes(we.substrings.clothes)&&Cy(i,1.8);i.name.includes(we.substrings.bench)&&Ta.addBench(i)}else i.receiveShadow=!0;if(L&&R&&(i.receiveShadow=!0),i.name===we.nodes.meadow||i.parent?.name===we.nodes.meadow){let $e=function(de,Ue){let We=1/0,ut=1/0,rt=1/0,kt=-1/0,_t=-1/0,Ao=-1/0;for(let it=de*3;it<Ue*3;it+=3){let gt=ye[it],Zo=ye[it+1],jt=ye[it+2];We=Math.min(We,gt),ut=Math.min(ut,Zo),rt=Math.min(rt,jt),kt=Math.max(kt,gt),_t=Math.max(_t,Zo),Ao=Math.max(Ao,jt)}return{min:[We,ut,rt],max:[kt,_t,Ao]}},U=s(i).getObjectByName(we.nodes.meadowTable),q=U&&(U.geometry||U.children[0]?.geometry);if(!q){console.warn("meadow repack: no WEB_meadow_table");return}let W=i.geometry,V=W.userData||{};io({type:"stage",stage:"expanding"});let oe=V.patterns||[],te={root:q.attributes.position,col:q.attributes.color||null,ph:q.attributes._phase,cnt:q.attributes._count,pat:q.attributes._pattern},ae=!!W.attributes.color,$=te.root.count,ee=W.attributes.position.count,Z=performance.now();U.updateWorldMatrix(!0,!1);let he=(U.geometry?U:U.children[0]).matrixWorld,fe=new j,Ae=oe.map(de=>de.length/3),ve=oe.map(de=>de.join()===$i?s1:de),me=ah(W,i.scale,o,Eo,Yt?.footprint),Ce=rA,{fileStart:De,bph:Se,capacity:se}=await ip(te.cnt,te.ph,Ce,Xo),ge=new Int16Array(se*4),re=ae?null:new Uint8Array(se*3),ce=new Uint16Array(se),pe=0,Re=oe.map(de=>mu(Math.max(...de)+1,de,$i)),ze=[],He=[],ne=new Uint32Array($+1),ye=new Float32Array($*3);for(let de=0;de<$;de++){(de&16383)===0&&de&&await Xo({type:"stage",stage:"expanding",frac:.6*de/$});let Ue=Math.round(te.root.getX(de)*32767),We=Math.round(te.root.getY(de)*32767),ut=Math.round(te.root.getZ(de)*32767);fe.set(Ue,We,ut).divideScalar(32767).applyMatrix4(he),ye[de*3]=fe.x,ye[de*3+1]=fe.y,ye[de*3+2]=fe.z;let rt=De[de+1]-De[de],kt=Se[de];if(ne[de]=pe,Se[de]=kt===65535?0:kt,Ce&&Se[de]>=cf)continue;let _t=me(fe.x,fe.y,fe.z,De[de],rt,Se[de]/65535),Ao=_t?rt:Ce?0:rt&1;if(!Ao)continue;let it=_t?rh(fe.x,fe.y,fe.z,o,lo,W.attributes.position,De[de],i.scale):0,gt=We+Math.round(it*(32767/he.elements[5]));_t&&Re[te.pat.getX(de)]&&(ze.push(pe),He.push(rt),pu(W.attributes.position,De[de],rt,fe.y,lo(fe.x,fe.z),i.scale));let Zo=hu(_t,rt===8&&oe[te.pat.getX(de)]?.join()===$i);for(let jt=0;jt<Ao;jt++){let go=(pe+jt)*4;ge[go]=Ue,ge[go+1]=gt,ge[go+2]=ut,ge[go+3]=Zo,ce[pe+jt]=kt}if(re){let jt=Math.round(te.col.getX(de)*255),go=Math.round(te.col.getY(de)*255),Gr=Math.round(te.col.getZ(de)*255);for(let vo=0;vo<Ao;vo++)re[(pe+vo)*3]=jt,re[(pe+vo)*3+1]=go,re[(pe+vo)*3+2]=Gr}pe+=Ao}ne[$]=pe,De[$]!==ee&&console.warn("meadow repack: vertex count mismatch",De[$],ee);let ue=de=>ne[de+1]>ne[de]&&ge[ne[de]*4+3]!==0;{let de=new j,Ue=new no,We=new j;he.decompose(de,Ue,We),Math.abs(Ue.w)<.9999&&console.warn("meadow repack: the table node is rotated; roots will be off"),zi.c.value.copy(de),zi.h.value.copy(We)}W.attributes._height&&!W.attributes._height4&&(W.setAttribute("_height4",W.attributes._height),W.deleteAttribute("_height"));let Me={},Y=de=>{let Ue=de.isInterleavedBufferAttribute?de.data.array:de.array,We=de.itemSize,ut=de.isInterleavedBufferAttribute?de.data.stride:We,rt=de.isInterleavedBufferAttribute?de.offset:0,kt=new Ue.constructor(pe*We);for(let _t=0;_t<$;_t++){let Ao=ne[_t+1]-ne[_t];if(!Ao)continue;let it=ne[_t]*We,gt=De[_t]*ut+rt;for(let Zo=0;Zo<Ao;Zo++,it+=We,gt+=ut)for(let jt=0;jt<We;jt++)kt[it+jt]=Ue[gt+jt]}return new Fe(kt,We,de.normalized)},le=await cp(W.attributes,ne,De,Xo,!Ce);if(le){Me.position=le.position,gu(le.position.array,ze,He);for(let de=0;de<$;de+=32768)vu(le.position.array,ge,ne[de],ne[Math.min($,de+32768)]),await Xo()}else for(let[de,Ue]of Object.entries(W.attributes))Me[de]=pe<ee?Y(Ue):Ue;Ce&&await Xo(),Me._root3q=new Fe(ge.subarray(0,pe*4),4,!0),Me._phase=new Fe(ce.subarray(0,pe),1,!0),re&&(Me.color=new Fe(re.subarray(0,pe*3),3,!0));let Ie=(de,Ue,We)=>de.isInterleavedBufferAttribute?new Jn(de.data,de.itemSize,de.offset+Ue*de.data.stride,de.normalized):new Fe(de.array.subarray(Ue*de.itemSize,We*de.itemSize),de.itemSize,de.normalized),_e=q.userData||{},Qe=fm(Me,ne,i.scale,he,Ag.value,ft),tt=_e.bladeChunks&&_e.bladeChunks.length?_e.bladeChunks:[{bladeStart:0,bladeCount:$}],Ge=[];for(let de=0;de<tt.length;de++){let Ue=tt[de],We=Ue.bladeStart+Ue.bladeCount,{min:ut,max:rt}=$e(Ue.bladeStart,We),kt=Ue.max?[0,1,2].map(gt=>Math.max(Ue.max[gt]-rt[gt],ut[gt]-Ue.min[gt],0)):[1,1,1],_t=Math.ceil(Ue.bladeCount/4),Ao=Ce?ne:De,it=Ue.bladeStart;for(;it<We;){let gt=it,Zo=0;for(;gt<We&&gt-it<_t;){let xt=Ao[gt+1]-Ao[gt];if(Zo+xt>65535)break;Zo+=xt,gt++}gt===it&&(gt=it+1);let jt=1048576,go=Qe(it,gt),{tileOf:Gr}=go,vo=new Float64Array(gt-it),Ro=0,Vn=0,Ls=0;for(let xt=it;xt<gt;xt++)ue(xt)&&(vo[Ro++]=(Gr[xt-it]*65536+Se[xt])*jt+(xt-it),Vn+=Ae[te.pat.getX(xt)]||0,Ls+=ve[te.pat.getX(xt)]?.length||0);vo.subarray(0,Ro).sort();let Or=new Uint16Array(Vn*3+Ls),Da=new Float32Array(Ro),Fi=new Uint32Array(Ro),Fs=new Uint32Array(Ro),Hs=Vn*3,Rn=ne[it],Hi=ne[gt],za=0,Ns=0,Wr=Hs;go.first=new Uint32Array(go.groups[0].length+1).fill(Ro),delete go.tileOf;for(let xt=0;xt<Ro;xt++){let Er=it+vo[xt]%jt,Pl=Se[Er];for(;Ns<=Gr[Er-it];)go.first[Ns++]=xt;let Ni=oe[te.pat.getX(Er)],Pi=ne[Er]-Rn;for(let J=0;J<Ni.length;J++)Or[za++]=Pi+Ni[J];Da[xt]=Math.fround(Pl/65535),Fi[xt]=za;let X=ve[te.pat.getX(Er)];for(let J=0;J<X.length;J++)Or[Wr++]=Pi+X[J];Fs[xt]=Wr}let{min:Ps,max:Gs}=$e(it,gt);for(let xt=0;xt<3;xt++)Ps[xt]-=kt[xt],Gs[xt]+=kt[xt];Ge.push({vA:Rn,vB:Hi,index:Or,min:Ps,max:Gs,lodR1:Da,lodEnd:Fi,slimEnd:Fs,whole:Hs,cells:go}),it=gt}await Xo({type:"stage",stage:"expanding",frac:.6+.4*(de+1)/tt.length})}U.removeFromParent(),q.dispose(),Je.meadow=performance.now(),console.info(`meadow repack: ${$} blades, ${pe+" of "+ee+(Ce?" verts (phone: half the blades)":" verts")}, ${oe.length} patterns, ${Ge.length} sub-chunks (uint16) expanded in ${(performance.now()-Z).toFixed(0)} ms`),i.updateWorldMatrix(!0,!1);let At=new j;i.matrixWorld.decompose(new j,new no,At),k.vertexColors=!0,k.needsUpdate=!0,Ea(k,"blade",!0,At.toArray(),!0,!0,!0);let mt=[];Ge.forEach((de,Ue)=>{let We=new ot;for(let[kt,_t]of Object.entries(Me))We.setAttribute(kt,Ie(_t,de.vA,de.vB));le&&le.paint(We,de.vA,de.vB),We.setIndex(new Fe(de.index,1)),de.index=null;let ut=new dt;ut.min.set(...de.min).divide(i.scale),ut.max.set(...de.max).divide(i.scale),We.boundingBox=ut,We.boundingSphere=ut.getBoundingSphere(new Vt),We.userData=W.userData;let rt;Ue===0?(rt=i,i.geometry=We):(rt=new Be(We,i.material),rt.name=i.name+"_c"+Ue,rt.userData=i.userData,rt.castShadow=i.castShadow,rt.receiveShadow=i.receiveShadow,i.parent.add(rt),rt.position.copy(i.position),rt.quaternion.copy(i.quaternion),rt.scale.copy(i.scale),ba.push(rt)),mt.push(rt),fn.push({mesh:rt,c:de})}),W.dispose(),console.info(`blades: ${mt.length} frustum-culled sub-chunks`),i.userData.keepPainted=!0,i.userData.shadowRole={material:I?.name,cast:!1,receive:!0,response:"meadow"};return}if(i.name===we.nodes.meadowTable||i.parent?.name===we.nodes.meadowTable){i.visible=!1;return}let G=(I?.name||"").startsWith(we.prefixes.housePart);if(S&&!C&&!H&&!G){i.updateWorldMatrix(!0,!1);let U=new j;i.matrixWorld.decompose(new j,new no,U),Ny(i,_r.points,U),Ea(k,"blade",!!i.geometry.attributes._height,U.toArray(),!!i.geometry.attributes._phase,!!i.geometry.attributes._root),i.geometry.attributes._root||console.warn("meadow: no _root attribute - blade LOD inactive (run scripts/optimize_glb.sh)"),Py(i),i.geometry.attributes._phase||console.warn("meadow: no _phase attribute in the GLB - blades fall back to a patch-scale pseudo-random (re-export for per-blade wind)")}else if(Q){i.updateWorldMatrix(!0,!1);let U=new j;i.matrixWorld.decompose(new j,new no,U);let q=await R1(i,Xo);if(q){if(k.map=null,k.transparent=!1,Ea(k,"petal",!0,U.toArray(),!1,!0),Rl){let V=i.geometry.attributes._flower_root;Rl.attach(i,oe=>{let te=Math.sin(V.getX(oe)*12.9898+V.getZ(oe)*78.233)*43758.5453;return te-Math.floor(te)})}i.castShadow=!1;let W=M1(i,q,!!Rl);W&&(Qi.push(W),ba.push(...W.meshes)),Oe&&wn.push(i,...W?.meshes||[])}else k.alphaTest=.5,k.forceSinglePass=!0}else if(i.parent&&i.parent.name===we.nodes.island&&C&&!Q){if(Eo){let U=ch(i,o,ka.island,Nr.level.value);vn(U.material,Ht,Ct,eo,{leafy:!0}),Ye.add(U),$o.push(U)}Yt&&Yt.sampleGround(i),Mo.grid||setTimeout(()=>{Mo.grid||Sy(i)},1500)}else if(i.name===we.nodes.tree||T){let U=await H2(i);zt.init(U),jf.push(i);{let V=i.geometry.attributes.position,oe=U.min.y+.04*(U.max.y-U.min.y),te=0,ae=0,$=0;for(let ee=0;ee<V.count;ee++)V.getY(ee)<=oe&&(te+=V.getX(ee),ae+=V.getZ(ee),$++);Mo.trunk={x:$?te/$:zt.cx,z:$?ae/$:zt.cz,r:2.2,top:zt.base+.55*zt.height},console.log(`tree: root (${Mo.trunk.x.toFixed(2)}, ${Mo.trunk.z.toFixed(2)}) from ${$} verts, crown centre (${zt.cx.toFixed(2)}, ${zt.cz.toFixed(2)}), ${zt.height.toFixed(1)} m tall`)}let q=Ef(i.geometry);Ea(k,"tree",!1,[1,1,1],!1,!1,!1,q);let W=new Xr({depthPacking:Jr,side:nt});if(Ea(W,"tree",!1,[1,1,1],!1,!1,!1,q),W.customProgramCacheKey=()=>"wood-depth-v166",T&&jo(i.geometry,"_sroot")){let V=(oe,te)=>{let ae=oe.onBeforeCompile;oe.onBeforeCompile=$=>{ae&&ae($),$.uniforms.uCrownMask=Ca.mask,$.uniforms.uCrownBox=Ca.box,$.uniforms.uLeafKeep=En.uniforms.uLeafKeep,$.uniforms.uBarkFlat=L2,$.vertexShader=zf+Ry+$.vertexShader.replace("#include <project_vertex>",Qy+ky+"#include <project_vertex>"),te&&($.fragmentShader=`#define HAS_GIRTH
uniform vec3 uBarkFlat; varying float vGirth;
`+Kp+$.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = mix(uBarkFlat, diffuseColor.rgb, smoothstep(0.012, 0.035, vGirth));`+Yp))}};V(k,!0),V(W,!1),W.customProgramCacheKey=()=>"wood-depth-v346"}i.customDepthMaterial=W}else if(M){let U=await H2(i);zt.init(U),jf.push(i);let q=Ef(i.geometry);Ea(k,"tree",jo(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q),L&&R&&_2(C);let W=k.onBeforeCompile;if(k.onBeforeCompile=V=>{if(W&&W(V),L){V.uniforms.uOilSun=Ht,V.uniforms.uOilLive=eo,V.uniforms.uCanopyC=El.centers,V.uniforms.uCanopyR=El.radii,V.uniforms.uCanopyRight=El.right,V.uniforms.uCanopyDepth=El.depth;let oe=`uniform vec3 uCanopyC[6]; uniform vec3 uCanopyR[6];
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
            `,te=Oe?`#define SHADE_AT_POINTS
varying vec3 vCanopy;
`:"",ae=`uniform vec3 uOilSun; uniform float uOilLive;
`+(te&&te+oe+ci),$=jo(i.geometry,"_leaf_pivot")?z2:"";$&&(V.uniforms.uCrownMask=Ca.mask,V.uniforms.uCrownBox=Ca.box,V.uniforms.uLeafKeep=En.uniforms.uLeafKeep);let ee=jo(i.geometry,"_leaf_seed");V.vertexShader=ae+($?zf:"")+`varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump;
`+ed+V.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
 vOilNormal = inverseTransformDirection(normalize(transformedNormal), viewMatrix);`).replace("#include <project_vertex>",`${$}
             vLeafRest=position;
             vOilPosition = (modelMatrix * vec4(transformed,1.0)).xyz;




             vSunSide = dot(normalize(${jo(i.geometry,"_leaf_pivot")?"_leaf_pivot":"vOilPosition"} - vec3(uTreeC.x, uTreeBase + 0.72 * uTreeH, uTreeC.y)), normalize(normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)) + vec3(0.0, 0.8, 0.0)));
             vLeafSeed = ${ee?"_leaf_seed":"0.5"};
             vClump = crownClump(${jo(i.geometry,"_leaf_pivot")?"_leaf_pivot":"position"},normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)));
             ${te&&`{ vec3 sunDir=normalize(mix(vec3(.840,.242,.485),uOilSun,uOilLive)), through=normalize(vOilPosition-cameraPosition);
               vCanopy=vec3(0.,dot(through,sunDir)>.2?canopyTransmission(vOilPosition,through):0.,0.); vShade=1.;
               if(distance(vOilPosition,cameraPosition)<80.){ vCanopy.x=pow(canopyTransmission(vOilPosition,sunDir),.7); vCanopy.z=canopySkin(vOilPosition); vShade=pointShadeFast(vShCoord.xyz/vShCoord.w); }
             }`}
             #include <project_vertex>`),V.fragmentShader=wo+(te&&te+`varying float vShade;
`||oe)+Zu+`uniform vec3 uOilSun; uniform float uOilLive; varying vec3 vOilNormal, vLeafRest; varying vec3 vOilPosition; varying float vSunSide; varying float vLeafSeed, vClump; varying float vLightBias;
            `+V.fragmentShader.replace("#include <map_fragment>",Df).replace("#include <opaque_fragment>",`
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
#endif`)},L){let V=new Xr({depthPacking:Jr,map:C,alphaTest:.5,side:nt});Ea(V,"tree",jo(i.geometry,"_leaf_pivot"),[1,1,1],!1,!1,!1,q);let oe=V.onBeforeCompile;V.onBeforeCompile=te=>{oe(te),jo(i.geometry,"_leaf_pivot")&&(te.uniforms.uCrownMask=Ca.mask,te.uniforms.uCrownBox=Ca.box,te.uniforms.uLeafKeep=En.uniforms.uLeafKeep,te.vertexShader=zf+te.vertexShader.replace("#include <project_vertex>",z2+`
#include <project_vertex>`)),te.fragmentShader=te.fragmentShader.replace("#include <map_fragment>",Df)},V.customProgramCacheKey=()=>"leaf-depth-v223-"+i.name,i.customDepthMaterial=V}k.customProgramCacheKey=()=>"treecards-"+i.name,console.log(`tree cards: ${i.geometry.attributes.position.count} verts, tint ${S?"COLOR_0":"none"}, canopy ${zt.height.toFixed(1)} m x ${zt.uWidth.value.toFixed(1)} m`)}else i.name.includes(we.substrings.clothes)&&(i.userData.shadowDynamic=!0,q1(k),It.pending=i);let N=S&&!C&&!H&&!(I?.name||"").startsWith(we.prefixes.housePart)||Q,P=i.userData.uniformPlaster||F||z||_||H||M||N;P||vn(k,Ht,Ct,eo,{wind:i.name===we.nodes.tree||T,turf:i.parent?.name===we.nodes.island,glass:!!I?.name?.startsWith(we.prefixes.houseWindow),roof:I?.name===we.materials.roofPaint1||I?.name===we.materials.roofPaint2,bark:T,soft:i.name.includes(we.substrings.clothes),stiff:Oe&&i.name.includes(we.substrings.clothes),skim:I?.name===we.materials.boat||I?.name===we.materials.pier,trim:I?.name===we.materials.houseRoofEdgeTrim,houseCentre:new j(...P0.center),ground:i.parent?.name===we.nodes.island?Eo:null,bank:{level:Nr.level,time:to.t}}),i.userData.keepPainted=!0,i.userData.shadowRole={material:I?.name,cast:i.castShadow,receive:i.receiveShadow,response:M?"translucent canopy":N?"meadow":P?"authored sun/fill":"shared sun/fill"};let O=i.geometry.userData.lod&&a.get(i.geometry.userData.lod.id),K=i.userData.uniformPlaster?"walls":I?.name===we.materials.roofPaint1?"roof":null;if(K){r[K]=i;let U=i.geometry.attributes.position;for(let q of new Set([i.geometry.index,O?.near,O?.far]))q?.array&&Im(q.array,W=>U.getZ(W)+3.52)}Bm(r.roof,r.walls),I?.name===we.materials.ground&&k.side===nt&&(k.side=mA,k.shadowSide=nt,Cm(i,k,Ke)),O&&vr?O.near?i.userData.lodPending={near:O.near,far:O.far||null}:O.far&&(i.userData.lod={near:i.geometry.index,far:O.far,on:"near"},vr.add(i)):Wn&&!O&&!N&&!M&&!Q&&i.geometry.index&&i.geometry.index.count>=Rf*3&&Wn.push(i),Ia&&!N&&!M&&!Q&&i.geometry.index&&i.geometry.index.count>=Rf*3&&Ia.push(i)},d=[];t.traverse(i=>{i.isMesh&&d.push(i)});let u=[],f=performance.now();for(let i=0;i<d.length;i++){let y=d[i];performance.now()-f>4&&(io({type:"stage",stage:"building",frac:i/d.length}),await yn(),f=performance.now()),Yf=performance.now();let I=performance.now();await l(y),ht&&u.push([y.name,Math.round(performance.now()-I)])}ht&&(Je.visits=u.sort((i,y)=>y[1]-i[1]).slice(0,8)),Je.visited=performance.now(),Ye.add(t),$o.push(t),je.doors=(()=>{let i=t.getObjectByName(we.nodes.house);return i?$n.map(y=>i.localToWorld(new j(...y.at))):[]})(),n&&(je.view=p2(n,wt)),je.door=je.doors[0]||null;{let i=t.getObjectByName(we.nodes.house);if(i){i.updateWorldMatrix(!0,!1);let y=i.matrixWorld.clone().invert(),I=new j;Qs.setKeepOut((C,S)=>(I.set(C,i.matrixWorld.elements[13],S).applyMatrix4(y),I.x>-5.3&&I.x<8.32&&I.z>-8.18&&I.z<1.16))}}let A,c=!1;je.prefetch=()=>{if(c||Xe.has("capture")||!window.caches||document.hidden||navigator.connection?.saveData)return;c=!0;let i=I1(Ci);A=caches.open("isola-world").then(async y=>{if(await y.match(i))return null;let I=await fetch(i,{priority:"low"});if(!I.ok)return null;let C=0,S=Ci?2667928:2463484,R=await(I.body&&typeof TransformStream=="function"?new Response(I.body.pipeThrough(new TransformStream({transform(L,M){C+=L.byteLength,je.state==="loading"&&(je.progress=Math.max(je.progress||0,.55*Math.min(C/S,1))),M.enqueue(L)}}))):I).blob();return R.size!==(Ci?2667928:2463484)?null:(y.put(i,new Response(R)).catch(()=>{}),R)}).catch(()=>null),A.then(()=>setTimeout(()=>{A=null},15e3))},je.load=async()=>{if(je.state!=="idle"||Xe.has("nohouse"))return;je.state="loading",je.t0=performance.now();let i=je.T={};je.progress=0;let y=A;A=null;let I,C=Ts;try{if(I=Gy(),Ci){let T=new xa().setWorkerLimit(_i).setTranscoderPath(new URL("./basis/",location.href).href).detectSupport(Ve);C=new Xi().setMeshoptDecoder(Qa).setKTX2Loader(T)}let{loadInterior:S}=await import("./interior-S5XMIVHC.js");await S({approaching:y,yieldTask:yn,THREE:Ke,scene:Ye,loader:C,phone:Ci,still:Fo,levelsWorker:Xe.has("nolevels")?null:new URL("./simplify-worker.js?v="+Un,import.meta.url).href,onProgress:T=>{je.T===i&&je.state==="loading"&&(je.progress=Math.max(je.progress,T))},root:t,collide:Mo,memoryTier:Oe,marks:i,lookat:tA,pose:Xe.get("interior"),renderer:Ve,camera:Ne,fly:Mn,clipAlso:[we.nodes.meadow,we.nodes.island],roof:{box:bl,names:we}}),je.state="ready",window.INTERIOR_READY=!0,console.info(`house: in ${Math.round(performance.now()-je.t0)} ms`),je.pending&&($r().show("100%",null),window.HOUSE_WALK.enter())}catch(S){je.state="failed",$r().hide(),console.error("the house failed to load",S)}finally{je.pending&&(je.pending=!1,Cn.releaseMovement()),I?.(),C!==Ts&&C.ktx2Loader.dispose()}},Xe.has("interior")&&je.load();let m=()=>{--Kf===0&&Qa.useWorkers?.(0),Sa&&Sa.dispose()},h=async()=>{let i=I=>io({type:"stage",stage:"warming",frac:I}),y;for(let I=0;I<2;I++)try{i(.035),y=await(Bl||(Ds||mg()).then(C=>N2(C,_i)));break}catch(C){console.warn("meadow load",C),await Promise.allSettled([rc(Y2),rc(j2)])}finally{Bl=Ds=null}if(m(),!y){Gm("The meadow could not load.");return}{i(.09);let I=y.scene;y=null,I.userData.terrainProfile!==Ma.version&&console.warn("meadow: terrain profile "+I.userData.terrainProfile+" vs the core's "+Ma.version);let C=[];I.traverse(S=>{S.isMesh&&C.push(S)});for(let S of C)await Xo(),await l(S);if(i(.19),Yt&&Yt.clearMeadow(I,l1),qa(I,new Set),fn.length&&!Xe.has("capture")){I.updateMatrixWorld(!0);let S=fn[0].mesh,T=[...f1(),lA.material(S.material)].filter(R=>R!==S.material).map(R=>g1(S,R));await r0(Ke,Ve,Ye,I,T,"meadow",null,R=>i(.19+.19*R)).catch(R=>console.warn("meadow staging",R))}Ye.add(I),$o.push(I),Je.meadowReady=performance.now(),S1().then(S=>{S&&console.info(`cache: ${S} old world file${S>1?"s":""} removed`)})}};{let i=await Dy,y=null,I=null;if(t.traverse(C=>{C.isMesh&&C.userData.treeBark&&C.geometry.attributes._tree_id&&(y=C),C.isMesh&&C.userData.treeCards&&C.geometry.index&&jo(C.geometry,"_leaf_pivot")&&(I=C)}),y&&i&&$p(i,ya(y.geometry),I&&ya(I.geometry)))if(L2.value.setRGB(...i.flat),Op(y.geometry,Float32Array.from(i.girth,C=>C>=255?1:C/1e3)),y.geometry.userData.pruned===(Oe?"phone":"full")){if(Je.treePrune={mode:"baked"},I){let C=wf(I.geometry,"_leaf_seed");En.attach(I,S=>C.getX(S),!0)}}else{let C=R=>Ty(t,En.keep,i,R==="off"?null:L=>{let M=i.unitOf1[L];return M!==65535&&(i.flags[M]&(R==="all"?1:2))!==0},Xo),S=new Map;for(let R of ht?pl:[ft.treePrune])await yn(),S.set(R,await C(R));await yn(),zs=Zp({data:i,bark:y,leaf:I,leafLod:En,leafRows:I&&ya(I.geometry),judge:R=>S.get(R),keepFull:ht});let T=zs.apply(ft.treePrune);Je.treePrune=T,console.info(`crown (${T.mode}): ${T.shootsDropped} of ${T.shoots} shoots out (${T.judged} judged bare or outside), bark ${T.bark[0]} -> ${T.bark[1]} tris${T.barkFar?`, its far level ${T.barkFar[0]} -> ${T.barkFar[1]}`:""}, leaves ${T.leaf?T.leaf[0]+" -> "+T.leaf[1]:"-"} tris (drawn ${T.leavesDrawn}) in ${T.ms} ms`)}else if(y&&console.warn("tree-prune.bin does not fit this world file; the crown is drawn whole"),I){let C=wf(I.geometry,"_leaf_seed");En.attach(I,S=>C.getX(S))}if(ht&&(window.CROWN_PRUNE=zs),y&&!y.castShadow){let C=X1(y.geometry.attributes.position,pa.trunk_base_world,10.5);C&&(Ye.add(C),wn.push(C))}}Je.twigs=performance.now(),await yn();let g=Yu(t,we);if(g){if(ao.has("warp"))for(let i of g.spots)i.add(zy(i,bl));zl.setRoof(g.spots,g.yaw)}t.traverse(i=>{i.isMesh&&i.material?.name===we.materials.chimneyFlue&&i.material.color.setHex(1971729)});{let i=t.getObjectByName(we.nodes.house),y=null;if(t.traverse(I=>{I.isMesh&&I.material?.name===we.materials.doorStep&&(y=I)}),i){i.updateWorldMatrix(!0,!1);let I,C,S=[];i.traverse(H=>{H.material?.name?.startsWith(we.prefixes.houseWindow)&&H.geometry.attributes.position.count===4&&S.push(H),H.material?.name===we.materials.houseRearDoor&&(I=H),H.material?.name===we.materials.housePaintRetint&&(C=H)}),vm(t,we,i);let T=N1(),R=wl=P1(),L=new Ir().setFromMatrix4(i.matrixWorld).invert();for(let H of[T,R])Qc(H.material,Ht,Ct,wo,eo,null,H===R),H.userData.houseWarp=!0,H.castShadow=!0,H.userData.keepPainted=!0,i.add(H),Ba.add(H);T.geometry.boundingSphere.radius+=.09,T.customDepthMaterial=new Xr({depthPacking:Jr,side:nt});for(let H of[T.material,T.customDepthMaterial])Dd(H,bo,to.t,L);Mh(Ke,I,H=>vn(H,Ht,Ct,eo),C,i,S),i.traverse(H=>{if(H.userData.doorHardware===void 0)return;jc(H.geometry);let{broad:G}=H.userData,N=H.geometry.index?.array;delete H.userData.broad,G&&N&&Ql&&(H.userData.lod={near:H.geometry.index,far:null,on:"near",fine:[{error:.004,index:new Fe(Uint16Array.from(G,P=>N[P]),1)}]},Ql.add(H))});let{w:M,d:Q}=Pn,k=i.localToWorld(new j(Pn.x,0,Pn.z)),D=new j(1,0,0).transformDirection(i.matrixWorld),F=new j(0,0,1).transformDirection(i.matrixWorld),z=new ke(D.x,D.z).normalize();Bn.c.value.set(k.x,k.z,z.x,z.y),Bn.half.value.set(M/2+.06,Q/2+.06),Eo&&(Eo.uniforms.uStoneFrame.value.copy(Bn.c.value),Eo.uniforms.uStoneHalf.value.set(M/2,Q/2));let _=i.localToWorld(new j((wt.x[0]+wt.x[1])/2,0,(wt.z[0]+wt.z[1])/2));if(Bn.hc.value.set(_.x,_.z,z.x,z.y),Bn.hh.value.set((wt.x[1]-wt.x[0])/2-.42,(wt.z[1]-wt.z[0])/2-.42),Eo&&(Eo.uniforms.uHomeFrame.value.copy(Bn.hc.value),Eo.uniforms.uHomeHalf.value.copy(Bn.hh.value)),y){y.updateWorldMatrix(!0,!1);let H=y.geometry.index?y.geometry.toNonIndexed():y.geometry.clone(),G=i.matrixWorld.clone().invert().multiply(y.matrixWorld),N=H.attributes.position,P=new j,O=new j,K=[],U=-1e9,q=1e9;for(let V=0;V<N.count;V+=3){if([0,1,2].every($=>(P.fromBufferAttribute(N,V+$).applyMatrix4(G),c0.old(P.x,P.y,P.z))))continue;let oe=0,te=0;for(let $=0;$<3;$++)P.fromBufferAttribute(N,V+$).applyMatrix4(G),oe+=P.x/3,te+=P.z/3;if(!(oe>1.3&&oe<3.16&&te>.62&&te<1.56)){K.push(V);continue}for(let $=0;$<3;$++)O.fromBufferAttribute(N,V+$).applyMatrix4(y.matrixWorld),U=Math.max(U,O.y),q=Math.min(q,O.y)}if(U>-1e8){let V=new ot;for(let[ee,Z]of Object.entries(H.attributes)){let he=new Z.array.constructor(K.length*3*Z.itemSize);K.forEach((fe,Ae)=>he.set(Z.array.subarray(fe*Z.itemSize,(fe+3)*Z.itemSize),Ae*3*Z.itemSize)),V.setAttribute(ee,new Fe(he,Z.itemSize,Z.normalized))}y.geometry.dispose(),y.geometry=V,q-=.23;let oe=U-q,te=Qd(M,oe,Q);te.applyMatrix4(new et().makeBasis(D,new j(0,1,0),F).setPosition(k.x,q+oe/2,k.z)),te.applyMatrix4(y.matrixWorld.clone().invert());let ae=y.material.clone();Qc(ae,Ht,Ct,wo,eo),kd(ae);let $=new Be(te,ae);$.name="IQ_door_step_stone",$.castShadow=y.castShadow,$.receiveShadow=y.receiveShadow,$.userData={...y.userData},$.position.copy(y.position),$.quaternion.copy(y.quaternion),$.scale.copy(y.scale),y.parent.add($)}let W=$n.find(V=>V.tint&&V.frame===we.materials.doorStep);if(W){let V=y.geometry.index?y.geometry.toNonIndexed():y.geometry,oe=V.attributes.position,te=i.matrixWorld.clone().invert().multiply(y.matrixWorld),ae=new j,$=[],ee=[];for(let Z=0;Z<oe.count;Z+=3){let he=0,fe=0,Ae=0,ve=1e9;for(let Ce=0;Ce<3;Ce++)ae.fromBufferAttribute(oe,Z+Ce).applyMatrix4(te),he+=ae.x/3,fe+=ae.y/3,Ae+=ae.z/3,ve=Math.min(ve,ae.y);(he>W.x[0]-.08&&he<W.x[1]+.08&&Ae>W.hinge[1]-.105&&Ae<W.hinge[1]+.035&&ve>W.y[0]-.025&&fe>W.y[0]+.01?ee:$).push(Z)}if(ee.length){let Z=me=>{let Ce=new ot;for(let[De,Se]of Object.entries(V.attributes)){let se=new Se.array.constructor(me.length*3*Se.itemSize);me.forEach((ge,re)=>se.set(Se.array.subarray(ge*Se.itemSize,(ge+3)*Se.itemSize),re*3*Se.itemSize)),Ce.setAttribute(De,new Fe(se,Se.itemSize,Se.normalized))}return Ce},he=Z($),fe=Z(ee);for(let me of[he,fe])me.computeBoundingSphere(),me.computeBoundingBox();V!==y.geometry&&V.dispose(),y.geometry.dispose(),y.geometry=he;let Ae=y.material.clone();Ae.onBeforeCompile=y.material.onBeforeCompile,Ae.customProgramCacheKey=y.material.customProgramCacheKey,Ae.color.multiply(new ct(...W.tint)),Ae.name=y.material.name+"_frame";let ve=new Be(fe,Ae);ve.name="IQ_rear_door_frame",ve.castShadow=y.castShadow,ve.receiveShadow=y.receiveShadow,ve.userData={...y.userData},ve.position.copy(y.position),ve.quaternion.copy(y.quaternion),ve.scale.copy(y.scale),y.parent.add(ve),jc(fe)}}jc(y.geometry)}}}console.info("shadow-audit-v166 "+JSON.stringify(ba.map(i=>({name:i.name,...i.userData.shadowRole,movingDepth:!!i.customDepthMaterial}))));{let i=t.getObjectByName(we.nodes.island),y=new dt().setFromObject(i||t);bo.init(y)}if(window.S=Ye,window.RENDERER=Ve,window.CAM=Ne,window.CTRL=eA,window.PHYS={Wind:_s,Grass:bo,Tree:zt,Cloth:It,Part:Dl},xg(!0),Je.halve0=performance.now(),Oe){let i=[];a0(Ye,y=>i.push(y),Ra);for(let y of i)oc(y,1024)&&await Xo()}Je.halve=performance.now();let p=Wn&&Wn.length?I2(Ye,Wn):[],w=Ia&&Ia.length?S2(Ia):null,B=i=>!!i.material?.name?.includes(we.substrings.bark),v=i=>!!i.userData.sashRanges||(i.name===we.nodes.island||i.parent?.name===we.nodes.island)&&!i.userData.lod?.far||!!i.geometry.attributes._leaf_pivot||!!i.geometry.attributes._root3q||i===It.mesh||i===It.pending;if(vr&&wr&&!Xe.has("fulldetail")){Si=kf(Tf(Ye,1500,v));for(let{o:i}of Si)(B(i)||i.name===we.nodes.island||i.parent?.name===we.nodes.island)&&(i.userData.keepThin=0)}Wf=m1(ba,we),Uf=[...Wf,...Qi.flatMap(i=>i.meshes).map(i=>({mesh:i,drift:.95}))],wl&&(wl.geometry.computeBoundingBox(),Uf.push({mesh:wl,drift:.35}));{let i=t.getObjectByName(we.nodes.house);i&&(i.updateWorldMatrix(!0,!1),ki=Vs(i.matrixWorld))}Ye.traverse(i=>{let y=Xc(i,we);y&&Fo.add(i,y)});let E=qa(Ye,new Set([(It.mesh||It.pending)&&(It.mesh||It.pending).geometry,...p.map(i=>i.geometry)]));if(console.info(`memory: ${(E/1048576).toFixed(0)} MB of CPU geometry copies released after upload`),Je.release=performance.now(),ao.has("warp")){let i=bl,y={uHB0:{value:i.min.clone()},uHB1:{value:i.max.clone()}},I=S=>{Object.assign(S.uniforms,y);let T=/uniform mat4 uShMatrix/.test(S.vertexShader)&&/vShCoord\s*=/.test(S.vertexShader);S.vertexShader=`uniform vec3 uHB0, uHB1;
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
            transformed += inverse(mat3(modelMatrix)) * d;${T?`
            vShCoord += uShMatrix * vec4(d, 0.);   // (the lookup is affine in the point)
`:""} }
          #include <project_vertex>`)},C=S=>{if(S.userData.warped)return;S.userData.warped=!0;let T=S.onBeforeCompile,R=S.customProgramCacheKey.bind(S);S.onBeforeCompile=(L,M)=>{T&&T(L,M),I(L)},S.customProgramCacheKey=()=>R()+"-warp",S.needsUpdate=!0};Ye.traverse(S=>{if(!(!S.isMesh||!S.userData.houseWarp)){for(let T of Array.isArray(S.material)?S.material:[S.material])C(T);S.castShadow&&(S.customDepthMaterial?C(S.customDepthMaterial):(S.customDepthMaterial=new Xr({depthPacking:Jr}),C(S.customDepthMaterial),S.userData.shadowStatic=!0))}})}let b=ba.find(i=>i.userData.treeBark)?.material.map,x=F1(pa.trunk_base_world,lo,b);if(vn(x.material,Ht,Ct,eo,{bark:!0}),x.castShadow=!0,x.userData.shadowStatic=!0,Ye.add(x),$o.push(x),Fo.add(x,.05),Ba.add(x),Eo&&ao.has("grass")){let i=lh(lo,bo,o,Yt?.footprint,ka.island);if(vn(i.material,Ht,Ct,eo,{leafy:!0}),Ye.add(i),$o.push(i),Fo.add(i,Xc(i,we)),Xe.get("turf")!=="0"){let I=Eo.uniforms.uGroundBox.value;ks=qm(Oe?"phone":"desk",{...Eo.uniforms,...Dl.uniforms,uGardenBrush:mo(),uTurfSun:Ht,uWt:to.t,uWindMean:to.spd,uGustDir:to.gust,uGrassLean:bo.uLean,uGrassFlut:bo.uFlut,uGrassTex:bo.uTex,uGrassMin:bo.uMin,uGrassSize:bo.uSize,uShMatrix:Ct.matrix,uShMap:Ct.map,uShSize:Ct.size,uShOn:Ct.on,uShLite:Ct.lite},Um(I,lo,(C,S)=>vs(C,S,o,Yt?.footprint)),I),Ye.add(ks.group),$o.push(ks.group),ht&&(window.TURF=ks)}let y=o&&dh(lo,bo,o,Oe);y&&(vn(y.material,Ht,Ct,eo,{turf:!0}),Ye.add(y),$o.push(y),qf.add(y),Fo.add(y,Xc(y,we)));{let I=Dh(lo,Nr.level.value,(C,S,T)=>vs(C,S,o,Yt?.footprint)<T,Oe);vn(I.material,Ht,Ct,eo),Ye.add(I),$o.push(I),Fo.add(I,.05),Oe&&wn.push(I)}{let I=Ou(lo,{level:Nr.level,time:to.t},Oe);vn(I.material,Ht,Ct,eo,{leafy:!0}),Ye.add(I),$o.push(I),I.userData.lod={near:I.geometry.index,far:new Fe(new I.geometry.index.array.constructor(0),1),on:"near"},Ml.add(I),wn.push(I);let C=Wu(lo,{level:Nr.level},Oe);C.userData.lod={near:C.geometry.index,far:I.userData.lod.far,on:"near"},Ye.add(C),$o.push(C),Ml.add(C),wn.push(C)}}if(ao.has("tree")){let[i,y,I,C]=await Promise.all([fetch("./tree-grown.bin?v="+bn).then(k=>k.arrayBuffer()).then(yh),fetch("./tree-masses.json?v="+bn).then(k=>k.json()),fetch("./tree-paint-value.json?v="+bn).then(k=>k.json()),new Xn().loadAsync("./tree-paint-value.png?v="+bn)]);C.colorSpace=Br,C.minFilter=Gt,C.generateMipmaps=!1;let S=pa.trunk_base_world,T=i.cutY,R=null,L=null;if(Ye.traverse(k=>{if(k.userData.treeCards&&(R=R||k.material.map,k.visible=!1,k.castShadow=!1),k.userData.treeBark){L=L||k.material.map;let D=k.material,F=D.onBeforeCompile,z=D.customProgramCacheKey.bind(D);D.onBeforeCompile=(_,H)=>{F&&F(_,H),_.vertexShader=`varying float vCutY;
`+_.vertexShader.replace("#include <project_vertex>",`vCutY = (modelMatrix * vec4(transformed, 1.0)).y;
#include <project_vertex>`),_.fragmentShader=`varying float vCutY;
`+_.fragmentShader.replace("void main() {",`void main() {
 if (vCutY > `+T.toFixed(3)+") discard;")},D.customProgramCacheKey=()=>z()+"-cut",D.needsUpdate=!0,k.castShadow=!1}}),!R){R=Sa?await Sa.loadAsync("./tree-leaf-atlas.ktx2?v="+bn):await new Xn().loadAsync("./tree-leaf-atlas.webp?v="+bn),R.flipY=!1,R.colorSpace=Bo,R.wrapS=R.wrapT=Os,R.needsUpdate=!0,_2(R);let[k,D]=i.treeBox;zt.init(new dt(new j(...k),new j(...D))),Mo.trunk&&(Mo.trunk.x=S[0],Mo.trunk.z=S[2])}let M=I.base,Q={tex:C,box:new vt(M[0]+I.x0,M[1]+I.y0,1/(I.x1-I.x0),1/(I.y1-I.y0))};for(let k of xh({grown:i,atlas:R,barkMap:L,leafCutout:Df,domes:y.masses,sun:Ht,shadow:Ct,shadowFrag:wo,tree:zt,time:to.t,paint:Q,trunk:{cutY:T,uv:i.run,base:S},wind:_s,sceneSun:Ht,sceneLive:eo}))Ye.add(k)}(async()=>{io({type:"stage",stage:"warming"});let i=Promise.resolve(null);Yt&&(i=Yt.build().catch(Q=>(console.error("station failed",Q),null)));try{await h()}catch(Q){console.error("meadow",Q),mr("The meadow could not load.");return}let y=await i;Yt&&y&&(Ba.add(Yt.picnic),Ba.add(Yt.seat)),await yn(),Ba.update(Ne),qf.update(Ne),Ml.update(Ne);let I=w1(Ke,Ye,Ne,{hides:ki?.from(Ne.position)?Q=>ki.hides(Q):null,boxes:Q=>Fo.boxesNow(Q)});try{await ln.prepare(Ye,Ne,I.now)}catch(Q){console.warn("compileAsync",Q)}Je.compiled=performance.now();let C=[];if(a0(Ye,Q=>{!Q.isDataTexture&&!Q.isVideoTexture&&!Q.isCubeTexture&&Q.version&&Q.image?.width&&Q.image?.height&&Q.image.complete!==!1&&C.push(Q)}),await x1(Ve,C,Q=>io({type:"stage",stage:"warming",frac:.415+.15*Q})),Je.uploaded=performance.now(),Je.programs=await b1(Ve,yn),Je.bindings=performance.now(),!Xe.has("capture")){let Q=d.filter(k=>k.visible&&!k.isSkinnedMesh&&!k.geometry.userData.dynamic&&!Array.isArray(k.material)&&k.geometry.attributes.position?.count>=16e3);if(Q.length){let k=D=>io({type:"stage",stage:"warming",frac:.565+.185*D});await r0(Ke,Ve,Ye,new Ut,Q,"island",null,k).catch(D=>console.warn("island staging",D))}}Je.staged=performance.now(),io({type:"stage",stage:"warming",frac:.75}),document.hidden||await new Promise(Q=>requestAnimationFrame(Q));let S=performance.now();fA(),Je.warm=[Math.round(performance.now()-S)],io({type:"stage",stage:"warming",frac:.94});let T=y1(Ve.getContext());if(It.pending){let Q=It.pending;await It.prepare(Q,yn),It.pending=null;let k=J1(F=>vn(F,Ht,Ct,eo));if(Ye.add(k),$o.push(k),Ba.add(k),Oe&&(k.castShadow=!1,wn.push(k)),!Q.castShadow){let F=$1(It);F&&(Ye.add(F),wn.push(F))}let D=Q.userData.lodPending;if(D&&vr){Q.userData.lodPending=null;for(let F of["near","far"])D[F]&&(D[F]=It.line.thin(D[F]));Q.userData.lod={near:D.near,far:D.far,on:"near"},Q.geometry.setIndex(D.near),vr.add(Q)}}await T,io({type:"stage",stage:"warming",frac:1}),await yn(),Je.warmed=performance.now(),s0(Ye,Ve,Ra),setTimeout(()=>s0(Ye,Ve,Ra),15e3),Je.ready=performance.now(),setTimeout(()=>E1(Ve,I.later,Q=>ln.prepareOne(Q,Ye,Ne)).then(Q=>{Je.allPrograms=[Q,performance.now()]},Q=>console.warn("later shaders",Q)),250),!Xe.has("capture")&&!navigator.connection?.saveData&&setTimeout(()=>{let Q=document.querySelector("meta[name=rooms]")?.getAttribute("content");Q&&!Xe.has("src")&&document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",href:Q,fetchPriority:"low"}))},4e3),Yt&&y&&import("./host-MPY4BTQ4.js").then(({createSeat:Q})=>{fo=Q({renderer:Ve,camera:Ne,scene:Ye,station:Yt,sea:qn,pano:yr.panoTex,onChange:k=>{Qs.setQuiet(k),k||(Ne.fov=Mn.fov0,Ne.updateProjectionMatrix(),Cn.releaseMovement(),Cn.syncFromCamera())}}),ht&&(window.FISHSEAT=fo),fo&&Xe.get("fish")==="seat"&&fo.sit()}).catch(Q=>console.warn("the fishing seat did not load",Q)),Yt&&ht&&(window.STATION=Yt);let R=(Q,k)=>Math.round(Je[k]-Je[Q]);console.info(`load: fetch ${R("t0","fetched")} ms, parse ${R("fetched","parsed")} ms, build ${R("parsed","visited")} ms, finish ${R("visited","ready")} ms (warm-up included)`),window.T_LOAD=Je;let L=document.getElementById("loading");if(L.style.opacity=0,setTimeout(()=>L.remove(),700),io({type:"ready"}),gg.ready(),vr&&!Xe.has("fulldetail")&&um(Ye),Fl.ready(),ht&&Xe.get("off")){let Q=new Set(Xe.get("off").split(","));if(Q.has("post")&&vg(!1),Q.has("mirror")&&(ft.noMirror=!0),Q.has("shadow")&&(Ve.shadowMap.enabled=!1),Q.has("meadow"))for(let{mesh:k}of fn)k.visible=!1;Q.has("tree")&&Ye.traverse(k=>{k.isMesh&&k.geometry.attributes._tree_id&&(k.visible=!1)}),Q.has("water")&&qn&&(qn.visible=!1),console.info("off: "+[...Q].join(", "))}if(Ts.loadAsync("./fish.glb?v="+bn).then(Q=>{let k=null;Q.scene.traverse(D=>{D.isMesh&&!k&&(k=D)}),k&&Qs.leap.setModel(k)}).catch(Q=>console.warn("fish.glb did not load; no fish leaps",Q)),w){for(let Q of w)Fo.has(Q.o)&&(Q.corners=Q.positions.slice());Je.lightenPending=!0,M2(w,{workerUrl:new URL("./simplify-worker.js?v="+Un,import.meta.url).href,ratio:.04,error:.4,fine:{errors:My,moving:Ia.filter(Q=>Q.customDepthMaterial?.customProgramCacheKey?.()==="wood-depth-v346"||Q===It.mesh||Q===It.pending)}}).then(Q=>{Je.mirrorFar=Q;for(let k of w)k.o.userData.lod&&Vf.add(k.o),k.corners&&(Fo.levelsOf(k.o,k.corners),k.corners=null);console.info("mirror levels (desktop): "+Q.map(k=>`${k[0]} ${k[1]} -> ${k[2]}`).join("; ")+` in ${Q[0]?Q[0][3]:0} ms`)},Q=>console.warn("mirror levels failed; the mirror keeps every triangle",Q)).finally(()=>{Je.lightenPending=!1})}let M=()=>{if(!Si)return;let Q=Tf(Ye,1500,D=>v(D)||Si.some(F=>F.o===D)).filter(D=>D.geometry.attributes.position.array),k=It.mesh?.userData.lod?[It.mesh]:[];R2([...Si,...kf([...Q,...k])],{workerUrl:new URL("./simplify-worker.js?v="+Un,import.meta.url).href,each:D=>{D.o.userData.lod.fine&&Ql.add(D.o),Fo.has(D.o)&&Fo.levelsOf(D.o,D.positions)}}).then(D=>{Je.eyeLevels=D,console.info("eye levels (phone): "+D.map(F=>F.join(" ")).join("; ")+` in ${D.ms} ms`)},D=>console.warn("no eye levels; the near ones stay",D))};if(Wn?.length||M(),Wn&&Wn.length){Je.lightenPending=!0;let Q=(It.mesh||It.pending)&&(It.mesh||It.pending).geometry;C2(Wn,p,{workerUrl:new URL("./simplify-worker.js?v="+Un,import.meta.url).href,far:{ratio:.04,error:.4},keep:new Set([Q])}).then(k=>{Je.lightened=k;for(let D of Wn)D.userData.lod&&(vr.add(D),Fo.levelsOf(D));console.info("lightened (phone): "+k.map(D=>`${D[0]} ${D[1]} -> ${D[2]} near / ${D[3]} far tris`).join("; ")+` in ${k[0]?k[0][4]:0} ms`)},k=>{console.warn("lightening failed; the phone keeps every triangle",k),qa(Ye,new Set([(It.mesh||It.pending)&&(It.mesh||It.pending).geometry]))}).finally(()=>{Je.lightenPending=!1,Je.lighten=performance.now(),M()})}if(In.readyAt||(In.readyAt=performance.now()),Oe){let Q=new ho,k=new et,D=new Vt;It.seen=()=>{let F=It.mesh;return!F||F.castShadow||!F.visible?!!F&&F.castShadow:(F.geometry.boundingSphere||F.geometry.computeBoundingSphere(),D.copy(F.geometry.boundingSphere).applyMatrix4(F.matrixWorld),D.radius+=1,k.multiplyMatrices(Ne.projectionMatrix,Ne.matrixWorldInverse),Q.setFromProjectionMatrix(k),Q.intersectsSphere(D))}}Xe.get("tier")==="phone"&&Sn.wholeLadder()})()},e=>{rc(Pf),console.error("island_world.glb failed to parse",e),mr("The island could not load.")});var pg=!0,ln=zp({renderer:Ve,samples:ht&&+Xe.get("msaa")||(Oe&&!$f?4:2),halfKuwahara:!1});X2=!0;v1(ln.target);ht&&(window.POST=ln);var gg=Rp({renderer:Ve,scene:Ye,extraTextures:Ra,build:Un,overlay:Xe.has("stats"),tier:()=>({memory:Oe,touch:document.body.classList.contains("touch"),applied:In.applied,ladderOn:In.on}),load:()=>Je,targets:()=>{let e=Ve.domElement,t=[{name:"canvas",w:e.width,h:e.height,bpp:8}];if(t.push(...ln.targets()),qn){let n=qn.getRenderTarget();t.push({name:"mirror",w:n.width,h:n.height,bpp:8})}return Mi.light&&Mi.light.shadow.map&&t.push({name:"shadow",w:Mi.light.shadow.mapSize.x,h:Mi.light.shadow.mapSize.y,bpp:8}),Tl.cache&&t.push({name:"shadow cache",w:Tl.cache.width,h:Tl.cache.height,bpp:8}),t}});matchMedia("(prefers-reduced-motion: reduce)").matches&&(to.on=!1);ag();function vg(e){pg=e}var{SUN:Mi,placeSun:Wy,setLiveLight:xg,updateShadowMapSize:Uy,updateShadowUniforms:qy}=e2({scene:Ye,oilSun:Ht,plasterLive:eo,visibleSunOn:Zf,shadow:Ct,knobs:ft}),Tl=t2({renderer:Ve,light:Mi.light,knobs:ft});ht&&(window.SHADOW_CACHE=Tl);{let e=Ve.shadowMap,t=e.render,n=zt,o=new ke,r=n.uBranch.value.map(()=>new ke);e.render=function(...a){if(!(Oe&&ft.shadowHold&&ft.shadowEveryFrame!==!0)||!this.autoUpdate&&!this.needsUpdate)return t.apply(this,a);let s=n.uFlutter.value,l=[Bt.heave.value,Bt.roll.value,Bt.pitch.value];o.copy(n.uTrunk.value),n.uTrunk.value.set(0,0),n.uBranch.value.forEach((d,u)=>{r[u].copy(d),d.set(0,0)}),n.uFlutter.value=0,Bt.heave.value=Bt.roll.value=Bt.pitch.value=0;try{return t.apply(this,a)}finally{n.uTrunk.value.copy(o),n.uBranch.value.forEach((d,u)=>d.copy(r[u])),n.uFlutter.value=s,[Bt.heave.value,Bt.roll.value,Bt.pitch.value]=l}}}if(ht){let{installDevPanel:e}=await import("./dev-panel-STLPR57B.js");await e({Vector3:j,MathUtils:Dt,camera:Ne,FLY:Mn,setCamMode:rg,restoreHero:oA,LOOKAT:tA,HOME_DROP:eg,postMat:ln.material,Wind:_s,WIND:to,placeSun:Wy,HORIZON:Iy,applyHorizon:ng,COLLIDE:Mo,groundY:lo,windowVariants:Uc,TERRAIN_PROFILE:Ma,setPainterly:vg,setLiveLight:xg,VISIBLE_SUN:Hl,BUILD:Un})}var Vy=document.getElementById("fps"),Lf=0,Ff=performance.now(),Ri=performance.now(),Ms=0,Il=0,Rs=Pr;for(let e of["pointerdown","pointermove","touchstart","keydown","wheel"])addEventListener(e,()=>{Ri=performance.now()},{passive:!0});var P2=0,Hf=performance.now(),Nf=new j;function yg(){if(!je.door||je.state==="ready"||je.pending||Xe.has("nohouse"))return;Ne.getWorldDirection(Nf);let e=!1;for(let t of je.doors){let n=t.x-Ne.position.x,o=t.z-Ne.position.z,r=Math.hypot(n,o);r>30||Math.abs(Ne.position.y-t.y)>3||(je.state==="idle"&&r<20&&je.prefetch(),r<4.5&&n*Nf.x+o*Nf.z>.35*r&&(e=!0))}je.byDoor=e,e?$r().show(je.state==="failed"?"try again":t1.in,()=>{Mn.on||rg("fly"),Cn.releaseMovement(),je.pending=!0,$r().show("0%",null),je.state==="failed"&&(je.state="idle"),je.load()}):$r().hide()}var Cl=B1(Ve.getContext()),G2={position:new j,rotation:new no,projection:new et,w:0,h:0,remember(){this.position.copy(Ne.position),this.rotation.copy(Ne.quaternion),this.projection.copy(Ne.projectionMatrix),this.w=Ve.domElement.width,this.h=Ve.domElement.height},unchanged(){return this.w===Ve.domElement.width&&this.h===Ve.domElement.height&&this.position.distanceToSquared(Ne.position)<1e-8&&1-Math.abs(this.rotation.dot(Ne.quaternion))<1e-10&&this.projection.equals(Ne.projectionMatrix)}};Ve.setAnimationLoop(e=>{if(!Je.ready)return;let t=Cl.ready(),n=performance.now(),o=je.pending&&je.state==="loading";if(o&&($r().show(Math.min(99,Math.round(100*je.progress))+"%",null),(!t||!Sn.resizePending)&&G2.unchanged()&&(Cl.slow||je.view?.covered(Ne)))){Il=Ms=0,Hf=n;return}Cn.active()&&(Ri=n);let r=!(fo&&fo.busy)&&n-Ri>(Rs?2e4:2e3),a=ft.dragFps!==!1&&n-Ri<400,l=r&&window.HOUSE_WALK?.cat?.inAction()?Rs?1e3/30:1e3/60:Rs?1e3/20:1e3/30,d=o?1e3/12:r?l:Rs&&!a?1e3/30:0;if(ht&&(window.__rest={idle:r,minInterval:d,sinceInput:Math.round(n-Ri),touch:Rs}),e>0||(e=n),d||(Ms=0),d){if(e<Ms-4)return;Ms=e-Ms>d?e+d:Ms+d}let u=performance.now(),f=Il?e-Il:u-Hf;Il=e;let A=f/1e3,c=Math.min(A,r?1/15:1/30),m=Math.min(A,.1);In.on&&In.readyAt&&u-In.readyAt>3e3&&!r&&!o&&Sn.tierStep(f,u,Rs?40:20),In.readyAt&&gg.frame(f),Hf=u,to.on&&(P2+=c,_s.step(c),bo.step(c),zt.step(c),It.step(c)),to.t.value=P2,yr.update(m),Qs.update(m),aA.update(m),zl.update(m),t&&wg(),fo&&fo.busy?fo.tick(m):(Mn.on?ig(m):cg(m),yg(),Ta.tick(m)),Dl.update(Ne.position,u/1e3),u-Ff>=500&&(Vy.textContent=`${Math.round(Lf*1e3/(u-Ff))} fps \xB7 wind ${_s.U.toFixed(1)} m/s`,Lf=0,Ff=u),!Mn.on&&!(fo&&fo.busy)&&(eA.update(),sg(null)),fo&&fo.near(Ne.position),t&&(Lf++,fA(e),je.state==="loading"||je.state==="idle"&&je.byDoor?(G2.remember(),Cl.submitted()):Cl.clear())});var Sl=!0,O2=-1,W2=0,Jf=0;function wg(){Sn.resizeForFrame()&&(Ne.aspect=innerWidth/innerHeight,Mn.fov0=og(Ne.aspect),fo?.busy||(Ne.fov=Mn.fov0),ng())}function fA(e=performance.now()){Sn.resizePending&&wg(),window.HOUSE_WALK?.cat?.advance(e),zs&&ft.treePrune!==zs.mode&&zs.apply(ft.treePrune),Jf++;let t=.5*Ve.domElement.height*Math.abs(Ne.projectionMatrix.elements[5]),n=En.update(Math.hypot(Ne.position.x-zt.cx,Ne.position.z-zt.cz),t);if(En.main(),Oe){Rl.update(Ne);let l=vr.update(Ne),d=performance.now();(ft.shadowHold&&ft.shadowEveryFrame!==!0?l||Math.abs(n-O2)>.05||d-W2>4e3:ft.shadowEveryFrame!==!1||(Jf&1)===1)&&(Sl=!0,O2=n,W2=d),Ve.shadowMap.autoUpdate=!1,Ve.shadowMap.needsUpdate=Sl,Sl=!1}Ba.update(Ne)&&(Sl=!0),ft.eyeLevel!==!1&&(Vf||Ql)?.eye(Ne,t,ft.eyePx),qf.update(Ne),Ml.update(Ne);for(let l of Qi)l.update(Ne);Ti&&Ti.updateCamera(Ne,Nr.level,fo?.busy,fo&&Yt.SEAT),Uy(),qy(),om(to.t.value),Ll.value=ft.lodOff?0:1,ft.mirrorKeep!==void 0&&(cA.value=ft.mirrorKeep),o0(Ne,1,Ll.value>=.5,ft.lodRangeOff),lA.update(Ne),ks?.update(Ne,Ve);let o=window.HOUSE_WALK,r=(o?o.byClosedWall:je.byDoor)&&ft.doorView!==!1&&je.view,a=ft.roomView!==!1&&o?.windows,s=fo?.seated&&!Oe&&Ve.shadowMap.autoUpdate&&ft.bankShadows!==!1&&o2(Ne,Ht.value,zt);try{if(s)for(let d of jf)d.castShadow&&(_f.push(d),d.castShadow=!1);let l=ft.sightLines===!1?null:Wf;r&&r.begin(Ne,qn,fn,Qi,l),a&&a.begin(Ne,o.doors,Ve.shadowMap,$o,qn,fn,Qi,ft.roomInMirror?null:wn,ft.roomRanges!==!1,l,je.view,ft.storeys!==!1?o.storeys:null),ft.turfCut!==!1&&ks?.cut($2(Ne)),pg?ln.render(Ye,Ne,ft):Ve.render(Ye,Ne)}finally{for(;_f.length;)_f.pop().castShadow=!0;by(),a&&a.end(),r&&r.end()}}window.RENDER_ONCE=fA;ht&&(window.BODIES=Fo);window.STEP=e=>{Mn.on?ig(e):cg(e),yg()};window.HOUSE=je;U2();
